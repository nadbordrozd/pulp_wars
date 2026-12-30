import { spawn } from "node:child_process";
import { readFile } from "node:fs/promises";
import { mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { tmpdir } from "node:os";
import path from "node:path";
import process from "node:process";

/**
 * The app's own build (`dist-android`) in a muted headless Chrome, for the
 * store pictures. The files are served from this process and only on this
 * computer; everything stops with `close`. The unit dock review opens a
 * running dev server the same way, by its address.
 */

export interface Size {
  readonly width: number;
  readonly height: number;
}

export interface Screen extends Size {
  /** Device pixels to a CSS pixel; a whole number keeps the pixel art even. */
  readonly density: number;
  readonly touch: boolean;
}

export interface Page {
  /** Opens the app on `screen` with this in its storage and nothing else. */
  open(
    screen: Screen,
    storage: Readonly<Record<string, string>>,
  ): Promise<void>;
  /** Pictures whose address holds one of these are not found from now on. */
  without(names: readonly string[]): Promise<void>;
  /** The value of an expression in the page. */
  read(expression: string): Promise<unknown>;
  /** Waits until an expression in the page is true. */
  until(expression: string): Promise<void>;
  /** Clicks the element a CSS selector finds. */
  click(selector: string): Promise<void>;
  /** A press at a point, in CSS pixels. */
  tap(x: number, y: number): Promise<void>;
  /** Drags the board by a distance, in CSS pixels. */
  drag(dx: number, dy: number): Promise<void>;
  /** The screen as a PNG, or its top drawn `scale` times as large. */
  picture(scale?: number, part?: Size): Promise<Buffer>;
  /** What the page threw so far. */
  readonly errors: readonly string[];
  close(): Promise<void>;
}

const TYPES: Readonly<Record<string, string>> = {
  ".css": "text/css",
  ".html": "text/html",
  ".js": "text/javascript",
  ".json": "application/json",
  ".mp3": "audio/mpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const CHROME =
  process.env.CHROME_PATH ??
  (process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "google-chrome");

export const pause = (milliseconds: number): Promise<void> =>
  new Promise((done) => setTimeout(done, milliseconds));

/** `source` is a folder to serve, or the `http` address of a dev server. */
export async function openBrowser(source: string): Promise<Page> {
  const served = !source.startsWith("http");
  const root = path.resolve(source);
  const server = createServer((request, response) => {
    const { pathname } = new URL(request.url ?? "/", "http://localhost");
    const file = path.join(
      root,
      pathname === "/" ? "index.html" : decodeURIComponent(pathname),
    );
    if (!file.startsWith(root + path.sep)) {
      response.writeHead(404).end();
      return;
    }
    readFile(file).then(
      (body) => {
        const type = TYPES[path.extname(file)] ?? "application/octet-stream";
        response.writeHead(200, { "content-type": type }).end(body);
      },
      () => response.writeHead(404).end(),
    );
  });
  if (served)
    await new Promise<void>((done) => server.listen(0, "localhost", done));
  const address = served
    ? `http://localhost:${(server.address() as AddressInfo).port}/`
    : new URL("/", source).href;
  const profile = await mkdtemp(path.join(tmpdir(), "pulp-wars-store-"));
  const chrome = spawn(
    CHROME,
    [
      "--headless=new",
      "--mute-audio",
      "--hide-scrollbars",
      "--no-first-run",
      "--no-default-browser-check",
      "--force-color-profile=srgb",
      "--remote-debugging-port=0",
      `--user-data-dir=${profile}`,
      "about:blank",
    ],
    { stdio: "ignore" },
  );
  const close = async (): Promise<void> => {
    const gone = new Promise((done) => chrome.once("exit", done));
    if (chrome.exitCode === null && chrome.kill()) await gone;
    server.closeAllConnections();
    server.close();
    await rm(profile, { recursive: true, force: true, maxRetries: 5 });
  };
  try {
    return await connect(address, await debuggerAddress(profile), close);
  } catch (error) {
    await close();
    throw error;
  }
}

/** Chrome writes the port it chose into its profile. */
async function debuggerAddress(profile: string): Promise<string> {
  for (let attempt = 0; attempt < 150; attempt += 1) {
    try {
      const [port] = (
        await readFile(path.join(profile, "DevToolsActivePort"), "utf8")
      ).split("\n");
      const targets = (await (
        await fetch(`http://localhost:${port}/json/list`)
      ).json()) as readonly { type: string; webSocketDebuggerUrl: string }[];
      const page = targets.find(({ type }) => type === "page");
      if (page !== undefined) return page.webSocketDebuggerUrl;
    } catch {
      // Chrome is still starting.
    }
    await pause(100);
  }
  throw new Error("Chrome did not start");
}

async function connect(
  address: string,
  debuggerUrl: string,
  close: () => Promise<void>,
): Promise<Page> {
  const socket = new WebSocket(debuggerUrl);
  await new Promise<void>((done, fail) => {
    socket.addEventListener("open", () => done(), { once: true });
    socket.addEventListener("error", () => fail(new Error("No debugger")), {
      once: true,
    });
  });
  const errors: string[] = [];
  const waiting = new Map<number, (message: Reply) => void>();
  let last = 0;
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(String(event.data)) as Reply;
    if (message.id !== undefined) waiting.get(message.id)?.(message);
    else if (message.method === "Runtime.exceptionThrown")
      errors.push(JSON.stringify(message.params).slice(0, 600));
  });
  const send = (method: string, params: object = {}): Promise<unknown> =>
    new Promise((done, fail) => {
      last += 1;
      waiting.set(last, ({ result, error }) => {
        if (error === undefined) done(result);
        else fail(new Error(`${method}: ${error.message}`));
      });
      socket.send(JSON.stringify({ id: last, method, params }));
    });
  const read = async (expression: string): Promise<unknown> => {
    const reply = (await send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    })) as { result?: { value?: unknown }; exceptionDetails?: unknown };
    if (reply.exceptionDetails !== undefined)
      throw new Error(JSON.stringify(reply.exceptionDetails).slice(0, 600));
    return reply.result?.value;
  };
  const until = async (expression: string): Promise<void> => {
    for (let attempt = 0; attempt < 300; attempt += 1) {
      // The page may be on its way to the next address.
      if ((await read(expression).catch(() => false)) === true) return;
      await pause(100);
    }
    throw new Error(`Waited in vain for ${expression}`);
  };
  const mouse = (type: string, x: number, y: number, buttons: number) =>
    send("Input.dispatchMouseEvent", {
      type,
      x,
      y,
      button: "left",
      buttons,
      clickCount: 1,
    });
  let size: Size = { width: 0, height: 0 };
  await send("Page.enable");
  await send("Network.enable");
  await send("Runtime.enable");
  return {
    errors,
    read,
    until,
    close: async () => {
      socket.close();
      await close();
    },
    async without(names) {
      await send("Network.setBlockedURLs", {
        urls: names.map((name) => `*${name}*`),
      });
    },
    async open(screen, storage) {
      size = screen;
      await send("Emulation.setDeviceMetricsOverride", {
        width: screen.width,
        height: screen.height,
        deviceScaleFactor: screen.density,
        mobile: screen.touch,
      });
      await send("Emulation.setTouchEmulationEnabled", {
        enabled: screen.touch,
      });
      // The storage is filled from a file of the same address that runs
      // nothing, so the game reads it at its start and cannot overwrite it.
      await send("Page.navigate", { url: `${address}old-webview.html` });
      await until(
        `location.pathname === '/old-webview.html' && document.readyState === 'complete'`,
      );
      await read(
        `localStorage.clear(); for (const [key, value] of Object.entries(${JSON.stringify(storage)})) localStorage.setItem(key, value);`,
      );
      await send("Page.navigate", { url: address });
      await until(
        `document.querySelector('.v7-title-scene')?.dataset.state === 'ready'`,
      );
    },
    async click(selector) {
      const found = JSON.stringify(selector);
      await until(`document.querySelector(${found}) !== null`);
      await read(`document.querySelector(${found}).click()`);
      await pause(500);
    },
    async tap(x, y) {
      await mouse("mousePressed", x, y, 1);
      await mouse("mouseReleased", x, y, 0);
      await pause(900);
    },
    async drag(dx, dy) {
      // From the middle, in strokes that stay on the board.
      const strokes = Math.max(
        1,
        Math.ceil(Math.abs(dx) / (size.width * 0.35)),
        Math.ceil(Math.abs(dy) / (size.height * 0.2)),
      );
      const [x, y] = [size.width / 2, size.height * 0.45];
      for (let stroke = 0; stroke < strokes; stroke += 1) {
        await mouse("mousePressed", x, y, 1);
        for (let step = 1; step <= 10; step += 1)
          await mouse(
            "mouseMoved",
            x + (dx / strokes) * (step / 10),
            y + (dy / strokes) * (step / 10),
            1,
          );
        await mouse("mouseReleased", x + dx / strokes, y + dy / strokes, 0);
        await pause(400);
      }
    },
    async picture(scale, part = size) {
      const { data } = (await send("Page.captureScreenshot", {
        format: "png",
        ...(scale === undefined
          ? {}
          : {
              clip: {
                x: 0,
                y: 0,
                width: part.width,
                height: part.height,
                scale,
              },
            }),
      })) as { data: string };
      return Buffer.from(data, "base64");
    },
  };
}

interface Reply {
  readonly id?: number;
  readonly method?: string;
  readonly params?: unknown;
  readonly result?: unknown;
  readonly error?: { readonly message: string };
}
