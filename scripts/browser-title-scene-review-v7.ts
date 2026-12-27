import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";

/**
 * The title scene's visual review (bead pulp_wars-3bfe): the main menu at
 * the common sizes, a screen opened from it, and the loading screen, each
 * as a picture and all on one sheet. With `--measure` it takes no picture
 * and says how long the scene's first drawing and its idle frames take, at
 * `--slowdown` times the CPU's time. No match is started. The browser is muted and the
 * game's sound and music are off.
 *
 * Usage: tsx scripts/browser-title-scene-review-v7.ts
 *   http://localhost:6173/ [--output-dir=<dir>] [--label=<prefix>]
 *   [--sizes=375x812,980x1120] [--screens=menu,setup,loading] [--density=1]
 *   [--dev] [--measure [--slowdown=4]]
 * `CHROME_PATH` names the browser (the macOS Chrome by default).
 */

interface DebugTarget {
  readonly type: string;
  readonly webSocketDebuggerUrl: string;
}
interface ProtocolMessage {
  readonly id?: number;
  readonly method?: string;
  readonly params?: unknown;
  readonly result?: unknown;
  readonly error?: { readonly message?: string };
}
interface Connection {
  send(method: string, params?: object): Promise<unknown>;
  onEvent(listener: (method: string, params: unknown) => void): void;
  close(): void;
}

const args = process.argv.slice(2);
const base = args.find((argument) => !argument.startsWith("--"));
if (base === undefined) throw new Error("Pass the dev server's address.");
const option = (name: string): string | undefined =>
  args
    .find((argument) => argument.startsWith(`--${name}=`))
    ?.slice(name.length + 3);
const output =
  option("output-dir") ??
  (await mkdtemp(path.join(tmpdir(), "pulp-wars-title-review-")));
const label = option("label") === undefined ? "" : `${option("label")}-`;
const sizes = (
  option("sizes") ?? "375x812,768x1024,980x1120,1280x800,1440x900,1920x1080"
)
  .split(",")
  .map((text) => text.split("x").map(Number) as [number, number]);
const screens = (option("screens") ?? "menu").split(",");
const density = Number(option("density") ?? 1);
/** The sheet's longest side, px. */
const SHEET = 1980;
await mkdir(output, { recursive: true });
const chrome =
  process.env.CHROME_PATH ??
  [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  ].find((candidate) => existsSync(candidate)) ??
  "google-chrome";
const port = 11_560 + (process.pid % 80);
const userData = await mkdtemp(path.join(tmpdir(), "pulp-wars-title-"));
const browser = spawn(
  chrome,
  [
    "--headless=new",
    "--mute-audio",
    "--disable-gpu",
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${userData}`,
    "--window-size=1280,900",
    "about:blank",
  ],
  { stdio: "ignore" },
);
const errors: string[] = [];
const shots: string[] = [];

try {
  const c = await connect((await waitForTarget()).webSocketDebuggerUrl);
  c.onEvent((method, params) => {
    if (method === "Runtime.exceptionThrown")
      errors.push(JSON.stringify(params).slice(0, 600));
  });
  await c.send("Page.enable");
  await c.send("Runtime.enable");
  await open(c, base, 1280, 900);
  await evaluate(
    c,
    `localStorage.clear();
     localStorage.setItem('pulpWars.audio.v1', JSON.stringify({ enabled: false, volume: 0 }));
     localStorage.setItem('pulpWars.music.v1', JSON.stringify({ enabled: false, volume: 0 }));`,
  );
  const address = new URL(base);
  if (args.includes("--dev")) address.searchParams.set("dev", "1");
  if (args.includes("--measure")) await measure(c, address.href);
  for (const screen of args.includes("--measure") ? [] : screens) {
    const row: { file: string; width: number; height: number }[] = [];
    for (const [width, height] of sizes) {
      await open(c, address.href, width, height);
      if (screen === "loading") await showLoading(c);
      else if (screen !== "menu")
        await evaluate(
          c,
          `document.querySelector('[data-action="${screen === "setup" ? "new-game" : screen}"]').click()`,
        );
      await delay(500);
      const response = (await c.send("Page.captureScreenshot", {
        format: "png",
      })) as { readonly data?: string };
      if (response.data === undefined) throw new Error("No screenshot data");
      const file = path.join(
        output,
        `${label}${screen}-${width}x${height}.png`,
      );
      await writeFile(file, Buffer.from(response.data, "base64"));
      shots.push(file);
      row.push({ file, width, height });
    }
    await sheet(row, path.join(output, `${label}${screen}-sheet.png`));
  }
  console.log(JSON.stringify({ shots, errors }, null, 2));
  if (errors.length > 0) process.exitCode = 1;
  c.close();
} finally {
  browser.kill();
  await delay(300);
  await rm(userData, { recursive: true, force: true }).catch(() => undefined);
}

// ---------------------------------------------------------------------

/** The first drawing with every file in, and the idle frames, in ms. */
async function measure(connection: Connection, url: string): Promise<void> {
  for (const [width, height] of sizes) {
    await open(connection, url, width, height);
    await connection.send("Emulation.setCPUThrottlingRate", {
      rate: Number(option("slowdown") ?? 1),
    });
    const result = await evaluate(
      connection,
      `(async () => {
        const { TitleSceneViewV7 } = await import('/src/render/dom/title-scene-view-v7.ts');
        const { browserChibiRasterEnvironmentV7 } = await import('/src/render/canvas/chibi-art-resolver-v7.ts');
        const menu = document.querySelector('.v7-main-menu').getBoundingClientRect();
        document.querySelector('.v7-title-scene').remove();
        const median = (list) => list.sort((a, b) => a - b)[Math.floor(list.length / 2)];
        // Reading a pixel back waits for the canvas to be painted, which the
        // browser would otherwise do later and off the clock.
        const painted = (scene) =>
          scene.root.querySelector('canvas').getContext('2d').getImageData(0, 0, 1, 1);
        const first = [];
        let view;
        for (let turn = 0; turn < 5; turn += 1) {
          view?.destroy();
          view = new TitleSceneViewV7(document, {
            environment: browserChibiRasterEnvironmentV7(document),
            motion: 'REDUCED',
            menu: () => menu,
          });
          document.querySelector('.v7-title').append(view.root);
          const from = performance.now();
          view.start();
          await new Promise((done) => queueMicrotask(done));
          painted(view);
          first.push(performance.now() - from);
          if (view.root.dataset.state !== 'ready') throw new Error('not whole at once');
        }
        // The idle frames, pumped by hand: one tick of the scene each.
        const real = window.requestAnimationFrame;
        let next = null;
        window.requestAnimationFrame = (callback) => {
          next = callback;
          return 1;
        };
        view.setMotion('FULL');
        await new Promise((done) => queueMicrotask(done));
        const ticks = 300;
        const from = performance.now();
        for (let tick = 1; tick <= ticks; tick += 1) {
          next(tick * 100 + 1);
          painted(view);
        }
        const frameMs = (performance.now() - from) / ticks;
        window.requestAnimationFrame = real;
        view.destroy();
        const round = (value) => Math.round(value * 100) / 100;
        return { firstMs: round(median(first)), frameMs: round(frameMs) };
      })()`,
    );
    console.log(JSON.stringify({ width, height, ...(result as object) }));
  }
}

/** The pictures in rows, their tops level, at one shrink factor. */
async function sheet(
  row: readonly { file: string; width: number; height: number }[],
  file: string,
): Promise<void> {
  const gap = 16;
  // Upright pictures in one row and wide ones in the next, so six sizes
  // keep a readable scale.
  const upright = row.filter(({ width, height }) => height > width);
  const landscape = row.filter(({ width, height }) => height <= width);
  const rows = [upright, landscape].filter((line) => line.length > 0);
  const single = row.length <= 3 ? [row] : rows;
  const factor = Math.min(
    1,
    ...single.map(
      (line) =>
        (SHEET - gap * (line.length + 1)) /
        line.reduce((sum, { width }) => sum + width, 0),
    ),
    (SHEET - gap * (single.length + 1)) /
      single.reduce(
        (sum, line) => sum + Math.max(...line.map(({ height }) => height)),
        0,
      ),
  );
  const parts = [];
  let top = gap;
  let right = 0;
  for (const line of single) {
    let left = gap;
    for (const shot of line) {
      const width = Math.round(shot.width * factor);
      parts.push({
        input: await sharp(shot.file).resize({ width }).png().toBuffer(),
        left,
        top,
      });
      left += width + gap;
    }
    right = Math.max(right, left);
    top +=
      Math.ceil(Math.max(...line.map(({ height }) => height)) * factor) + gap;
  }
  await sharp({
    create: { width: right, height: top, channels: 3, background: "#777" },
  })
    .composite(parts)
    .png()
    .toFile(file);
  shots.push(file);
}

/** The loading screen's own markup over the scene, half way. */
async function showLoading(connection: Connection): Promise<void> {
  await evaluate(
    connection,
    `import('/src/render/dom/loading-screen-v7.ts').then(async (screen) => {
      const { browserChibiRasterEnvironmentV7 } = await import('/src/render/canvas/chibi-art-resolver-v7.ts');
      const shown = screen.mountLoadingScreenV7(document, document.querySelector('#app'), {
        motion: 'REDUCED',
        scene: { environment: browserChibiRasterEnvironmentV7(document), ready: () => true },
      });
      shown.update({ settled: 42, total: 100 });
    })`,
  );
  await delay(600);
}

async function open(
  connection: Connection,
  url: string,
  width: number,
  height: number,
): Promise<void> {
  await connection.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: density,
    mobile: width < 600,
  });
  await evaluate(connection, `globalThis.__TITLE_PRIOR__ = true`).catch(
    () => undefined,
  );
  await connection.send("Page.navigate", { url });
  await waitFor(
    connection,
    `globalThis.__TITLE_PRIOR__ !== true && document.querySelector('[data-action="new-game"]') !== null && document.querySelector('.v7-title-scene')?.dataset.state === 'ready'`,
    300,
  );
}

async function evaluate(
  connection: Connection,
  expression: string,
): Promise<unknown> {
  const response = (await connection.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  })) as {
    readonly result?: { readonly value?: unknown };
    readonly exceptionDetails?: unknown;
  };
  if (response.exceptionDetails !== undefined)
    throw new Error(JSON.stringify(response.exceptionDetails).slice(0, 800));
  return response.result?.value;
}

async function waitFor(
  connection: Connection,
  expression: string,
  attempts = 150,
): Promise<void> {
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      if ((await evaluate(connection, expression)) === true) return;
    } catch {
      // The page may be navigating.
    }
    await delay(100);
  }
  throw new Error(`Timed out waiting for ${expression}`);
}

async function waitForTarget(): Promise<DebugTarget> {
  for (let attempt = 0; attempt < 150; attempt += 1) {
    try {
      const response = await fetch(`http://localhost:${port}/json/list`);
      if (response.ok) {
        const targets = (await response.json()) as readonly DebugTarget[];
        const page = targets.find((candidate) => candidate.type === "page");
        if (page !== undefined) return page;
      }
    } catch {
      // Chrome is still starting.
    }
    await delay(100);
  }
  throw new Error("Chrome debugging target did not become ready");
}

async function connect(webSocketUrl: string): Promise<Connection> {
  const socket = new WebSocket(webSocketUrl);
  await new Promise<void>((resolve, reject) => {
    socket.addEventListener("open", () => resolve(), { once: true });
    socket.addEventListener("error", () => reject(new Error("CDP failed")), {
      once: true,
    });
  });
  let nextId = 1;
  const pending = new Map<
    number,
    { resolve(value: unknown): void; reject(error: Error): void }
  >();
  const listeners = new Set<(method: string, params: unknown) => void>();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(String(event.data)) as ProtocolMessage;
    if (message.id !== undefined) {
      const request = pending.get(message.id);
      if (request === undefined) return;
      pending.delete(message.id);
      if (message.error !== undefined)
        request.reject(new Error(message.error.message ?? "CDP failed"));
      else request.resolve(message.result);
    } else if (message.method !== undefined)
      for (const listener of listeners)
        listener(message.method, message.params);
  });
  return {
    send(method, params = {}) {
      const id = nextId;
      nextId += 1;
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => {
          pending.delete(id);
          reject(new Error(`${method} timed out`));
        }, 30_000);
        pending.set(id, {
          resolve: (value) => {
            clearTimeout(timer);
            resolve(value);
          },
          reject: (error) => {
            clearTimeout(timer);
            reject(error);
          },
        });
        socket.send(JSON.stringify({ id, method, params }));
      });
    },
    onEvent(listener) {
      listeners.add(listener);
    },
    close: () => socket.close(),
  };
}

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}
