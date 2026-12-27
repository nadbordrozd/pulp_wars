/**
 * The Candy ground on the real board (bead pulp_wars-w88r,
 * docs/art/TEXTURED_GROUNDS.md): the app view and board host of the game in
 * headless Chrome over the hand-built states of
 * scripts/art/painted-grounds/board-review-scene.ts, once for each texture
 * given. A texture stands in for the baked frosting by answering the page's
 * request for it, so nothing in the game changes to show a candidate.
 *
 *   CHROME_PATH=... npm run art:painted-grounds-review -- <out-dir> \
 *     <name>=<texture.png> [<name>=<texture.png> ...]
 *
 * For each name: `<name>-board.png` (the usual zoom, a unit selected),
 * `<name>-far.png` (zoomed out) and `<name>-whole.png` (20 x 20 cells, all
 * Candy land). No match is played, no PixelLab call is made.
 */
import { spawn } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createServer } from "vite";

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

type Handler = (params: Record<string, unknown>) => void;

interface Connection {
  send(method: string, params?: Record<string, unknown>): Promise<unknown>;
  on(method: string, handler: Handler): void;
  close(): void;
}

async function connect(url: string): Promise<Connection> {
  const socket = new WebSocket(url);
  await new Promise<void>((resolve, reject) => {
    socket.addEventListener("open", () => resolve(), { once: true });
    socket.addEventListener("error", () => reject(new Error("CDP failed")), {
      once: true,
    });
  });
  let next = 1;
  const pending = new Map<
    number,
    { resolve(v: unknown): void; reject(e: Error): void }
  >();
  const handlers = new Map<string, Handler>();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(String(event.data)) as {
      id?: number;
      method?: string;
      params?: Record<string, unknown>;
      result?: unknown;
      error?: { message?: string };
    };
    if (message.id === undefined) {
      handlers.get(message.method ?? "")?.(message.params ?? {});
      return;
    }
    const request = pending.get(message.id);
    pending.delete(message.id);
    if (message.error !== undefined)
      request?.reject(new Error(message.error.message ?? "CDP error"));
    else request?.resolve(message.result);
  });
  return {
    send(method, params = {}) {
      const id = next;
      next += 1;
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject });
        socket.send(JSON.stringify({ id, method, params }));
      });
    },
    on: (method, handler) => void handlers.set(method, handler),
    close: () => socket.close(),
  };
}

async function evaluate<T>(page: Connection, expression: string): Promise<T> {
  const response = (await page.send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
  })) as {
    result?: { value?: T };
    exceptionDetails?: { exception?: { description?: string }; text?: string };
  };
  if (response.exceptionDetails !== undefined)
    throw new Error(
      response.exceptionDetails.exception?.description ??
        response.exceptionDetails.text ??
        "evaluate failed",
    );
  return response.result?.value as T;
}

async function waitFor(page: Connection, expression: string): Promise<void> {
  for (let attempt = 0; attempt < 600; attempt += 1) {
    if (
      await evaluate<boolean>(page, `Boolean(${expression})`).catch(() => false)
    )
      return;
    await delay(50);
  }
  throw new Error(`timed out waiting for ${expression}`);
}

/** Replaces the running app with the app view over a review state. */
const mount = (scene: "board" | "whole"): string => `(async () => {
  const engine = await import('/src/engine/index.ts');
  const scenes = await import('/scripts/art/painted-grounds/board-review-scene.ts');
  const { Ruleset7DomAppView } = await import('/src/render/dom/app-view-v7.ts');
  const { CanvasBoardHostV7 } = await import('/src/render/canvas/board-host-v7.ts');
  globalThis.__PULP_WARS_APP__?.destroy();
  const state = scenes.candyGroundSceneV7('${scene}');
  const ai = { active: false, fastForward: false, policySlices: 0, acceptedCommands: 0, lastSliceMilliseconds: 0, maximumSliceMilliseconds: 0 };
  const snapshot = () => {
    const view = engine.viewForV7(state, state.humanPlayerId);
    return { phase: 'ACTIVE', view, offeredCommands: engine.queryPlayerCommandsV7(view), savedAt: null, hasStoredSave: false, recovery: null, saveWarning: null, diagnostic: null, transitioning: false, ai };
  };
  const controller = {
    snapshot,
    subscribe(subscriber) { subscriber(snapshot()); return () => undefined; },
    subscribeAcceptedBoundary() { return () => undefined; },
    async dispatch() { return { accepted: false, reason: 'ENGINE_REJECTED', error: { code: 'FIXTURE', params: {} } }; },
    async launch() { throw new Error('fixture launch unavailable'); },
    async resume() { return true; },
    async returnToMenu() { return false; },
    async progressAiTurns() { return { ok: false, cancelled: true, acceptedCommands: 0, diagnostic: 'fixture' }; },
    async restart() { return { ok: false, code: 'CONTROLLER_DESTROYED', diagnostic: 'fixture' }; },
    async deleteStoredSave() { return false; },
    setFastForward() {},
    exportSafeLog() { return null; },
    exportDebugBundle() { return { ok: false, reason: 'NO_ACTIVE_MATCH' }; },
  };
  const boardHost = new CanvasBoardHostV7(document);
  const view = new Ruleset7DomAppView(document, document.querySelector('#app'), controller, { boardHost, settingsStorage: null });
  globalThis.review = { boardHost, view };
})()`;

async function screenshot(page: Connection, file: string): Promise<void> {
  const result = (await page.send("Page.captureScreenshot", {
    format: "png",
  })) as { data: string };
  await writeFile(file, Buffer.from(result.data, "base64"));
  process.stdout.write(`${file}\n`);
}

async function main(): Promise<void> {
  const [target, ...given] = process.argv.slice(2);
  const chrome =
    process.env.CHROME_PATH ??
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
  if (target === undefined || given.length === 0)
    throw new Error("usage: <out-dir> <name>=<texture.png> ...");
  const out = path.resolve(target);
  await mkdir(out, { recursive: true });
  const server = await createServer({
    root: process.cwd(),
    server: { port: 6841, hmr: false },
    logLevel: "error",
  });
  await server.listen();
  const base = server.resolvedUrls?.local[0] ?? "http://localhost:6841/";
  const profile = await mkdtemp(path.join(tmpdir(), "pulp-wars-ground-"));
  const port = 11_400 + (process.pid % 80);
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
      `--user-data-dir=${profile}`,
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  try {
    let url: string | undefined;
    for (let attempt = 0; attempt < 150 && url === undefined; attempt += 1) {
      try {
        const targets = (await (
          await fetch(`http://localhost:${port}/json/list`)
        ).json()) as { type: string; webSocketDebuggerUrl: string }[];
        url = targets.find((t) => t.type === "page")?.webSocketDebuggerUrl;
      } catch {
        // Chrome is still starting.
      }
      if (url === undefined) await delay(100);
    }
    if (url === undefined) throw new Error("Chrome did not start");
    const page = await connect(url);
    let texture = "";
    page.on("Fetch.requestPaused", (params) => {
      void page.send("Fetch.fulfillRequest", {
        requestId: params.requestId,
        responseCode: 200,
        responseHeaders: [
          { name: "Content-Type", value: "image/png" },
          { name: "Cache-Control", value: "no-store" },
        ],
        body: texture,
      });
    });
    await page.send("Page.enable");
    await page.send("Runtime.enable");
    await page.send("Network.enable");
    await page.send("Network.setCacheDisabled", { cacheDisabled: true });
    await page.send("Fetch.enable", {
      patterns: [{ urlPattern: "*painted-grounds/frosting.png*" }],
    });
    for (const pair of given) {
      const cut = pair.indexOf("=");
      const name = pair.slice(0, cut);
      texture = (await readFile(pair.slice(cut + 1))).toString("base64");
      for (const scene of ["board", "whole"] as const) {
        const size = scene === "board" ? [1240, 1000] : [1500, 1500];
        await page.send("Emulation.setDeviceMetricsOverride", {
          width: size[0],
          height: size[1],
          deviceScaleFactor: 1,
          mobile: false,
        });
        await evaluate(page, `globalThis.__OLD__ = true`);
        await page.send("Page.navigate", { url: base });
        await waitFor(
          page,
          `globalThis.__OLD__ !== true && document.readyState === 'complete' && globalThis.__PULP_WARS_APP__ !== undefined`,
        );
        await evaluate(page, mount(scene));
        await waitFor(
          page,
          `document.querySelector('canvas.board-canvas-v7') !== null`,
        );
        await delay(2_000);
        if (scene === "board") {
          await evaluate(
            page,
            `review.boardHost.resetInspectionCycle(); review.boardHost.activate({ x: 7, y: 5 })`,
          );
          await delay(1_200);
          await screenshot(page, path.join(out, `${name}-far.png`));
          await evaluate(page, `review.boardHost.zoom('IN')`);
          await delay(900);
          await screenshot(page, path.join(out, `${name}-board.png`));
        } else {
          for (let step = 0; step < 8; step += 1)
            await evaluate(page, `review.boardHost.zoom('OUT')`);
          await delay(1_200);
          await screenshot(page, path.join(out, `${name}-whole.png`));
        }
      }
    }
    page.close();
  } finally {
    browser.kill();
    await server.close();
    await delay(300);
    await rm(profile, { recursive: true, force: true }).catch(() => undefined);
  }
}

main().catch((error: unknown) => {
  process.stderr.write(
    `${String(error instanceof Error ? error.stack : error)}\n`,
  );
  process.exitCode = 1;
});
