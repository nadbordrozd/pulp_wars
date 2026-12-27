import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";

/**
 * The faction portraits' visual review (bead pulp_wars-m2k3): every faction
 * in its ring, framed the same. It captures the new game screen at phone and
 * desktop widths (locked, starred and picked tribes; then developer mode
 * with the custom game's nine seats), its nine portraits as a sheet at
 * native and enlarged size, a sheet of every other place the emblem is drawn
 * (the page's own emblems, copied into those places' markup), the online
 * match history, a mission list with its briefing and the Gallery's head
 * row, and measures each picture against its ring. No match is started. The
 * browser is muted and the game's sound and music are off.
 *
 * Usage: tsx scripts/browser-faction-portraits-review-v7.ts
 *   http://localhost:6173/ [--output-dir=<dir>] [--label=<prefix>]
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
interface Clip {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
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
  (await mkdtemp(path.join(tmpdir(), "pulp-wars-portraits-review-")));
const label = option("label") === undefined ? "" : `${option("label")}-`;
await mkdir(output, { recursive: true });
const chrome =
  process.env.CHROME_PATH ??
  [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/mnt/c/Program Files/Google/Chrome/Application/chrome.exe",
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  ].find((candidate) => existsSync(candidate)) ??
  "google-chrome";
const port = 11_460 + (process.pid % 80);
const userData = await mkdtemp(path.join(tmpdir(), "pulp-wars-portraits-"));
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

/** Stars for some tribes, none for others; two of them locked. */
const STARS = {
  format: "pulp-wars-tribe-stars",
  version: 1,
  modes: {
    DOMINATION: Object.fromEntries(
      (
        [
          ["GOBLIN", 2, false],
          ["MARTIAN", 3, true],
          ["DWARF", 1, false],
        ] as const
      ).map(([faction, stars, glow]) => [
        faction,
        {
          stars,
          glow,
          bestRating: 1.5,
          firstAt: "2026-10-08T12:00:00.000Z",
          updatedAt: "2026-10-08T12:00:00.000Z",
        },
      ]),
    ),
    PERFECTION: {},
  },
};
const HISTORY_PAIRS = [
  ["ORIGINAL", "MARTIAN"],
  ["CULT", "GOBLIN"],
  ["UNDEAD", "DINOSAUR"],
  ["ICE_FOLK", "DWARF"],
  ["CANDY", "CULT"],
] as const;

try {
  const c = await connect((await waitForTarget()).webSocketDebuggerUrl);
  c.onEvent((method, params) => {
    if (method === "Runtime.exceptionThrown")
      errors.push(JSON.stringify(params).slice(0, 600));
  });
  await c.send("Page.enable");
  await c.send("Runtime.enable");
  await setSize(c, 1280, 900);
  await open(c, base);
  await evaluate(
    c,
    `localStorage.clear();
     sessionStorage.clear();
     localStorage.setItem('pulpWars.audio.v1', JSON.stringify({ enabled: false, volume: 0 }));
     localStorage.setItem('pulpWars.music.v1', JSON.stringify({ enabled: false, volume: 0 }));
     localStorage.setItem('pulpWars.online.name.v1', 'Ada');
     localStorage.setItem('pulpWars.stars.v1', ${JSON.stringify(JSON.stringify(STARS))});`,
  );

  // The new game screen: locked and starred tribes, the Humans picked.
  await open(c, base);
  await newGame(c);
  for (const width of [375, 980, 1280]) {
    await setSize(c, width, width < 600 ? 812 : 900);
    await capture(c, `new-game-${width}`);
  }
  await setSize(c, 1280, 900);
  await pick(c, "MARTIAN");
  await capture(c, "tribes-locked", await rect(c, ".v7-tribe-grid", 8), 2);

  // Developer mode opens every tribe; the custom game shows nine seats.
  await open(c, withDev(base));
  await newGame(c);
  await pick(c, "CULT");
  const grid = await rect(c, ".v7-tribe-grid", 8);
  await capture(c, "tribes-native", grid, 1, 1);
  await capture(c, "tribes-enlarged", grid, 3, 1);
  const measures: Record<string, unknown> = {
    tribes: await measure(c, ".v7-tribe-card"),
  };
  await evaluate(
    c,
    `document.querySelector('[data-action="setup-advanced"]').click()`,
  );
  for (const [seats, opponents] of [
    ["three", "2"],
    ["nine", "8"],
  ] as const) {
    await evaluate(
      c,
      `(() => { const field = document.querySelector('#v7-ai-count'); field.value = '${opponents}'; field.dispatchEvent(new Event('change', { bubbles: true })); })()`,
    );
    for (const width of [375, 1280]) {
      await setSize(c, width, width < 600 ? 812 : 900);
      await evaluate(
        c,
        `document.querySelector('[data-v7-factions]').scrollIntoView({ block: 'end' })`,
      );
      await delay(300);
      await capture(
        c,
        `seats-${seats}-${width}`,
        await rect(c, "[data-v7-factions]", 8),
      );
    }
  }
  measures.seats = await measure(c, ".v7-setup-seat");

  // Every other place, as a sheet of the page's own emblems.
  await setSize(c, 1180, 1200);
  await evaluate(c, sitesSheet());
  await delay(300);
  await capture(c, "sites", await rect(c, "#portraits-sheet", 0));
  measures.sites = await measure(c, "#portraits-sheet .portraits-cell");

  // The match history: a list of small emblems, two a row.
  await open(c, base);
  await evaluate(c, historyPatch());
  await press(c, "play-online");
  await waitFor(c, `document.querySelector('.v7-online-history-row') !== null`);
  await setSize(c, 375, 812);
  await capture(c, "online-history-375");
  await capture(
    c,
    "online-history-enlarged",
    await rect(c, ".v7-online-history-list", 4),
    4,
    1,
  );
  measures.history = await measure(c, ".v7-online-history-factions");

  // A campaign's mission list and its first mission's briefing.
  await setSize(c, 375, 812);
  await open(c, withDev(base));
  await press(c, "campaign");
  await press(c, "campaign-open-humans");
  await capture(c, "missions-375");
  await evaluate(
    c,
    `document.querySelector('.v7-mission-sides').closest('[data-action]').click()`,
  );
  await waitFor(c, `document.querySelector('.v7-briefing-lead') !== null`);
  await evaluate(
    c,
    `document.querySelector('.v7-briefing-lead').scrollIntoView({ block: 'center' })`,
  );
  await capture(c, "briefing-375");

  // The Gallery's head row.
  await setSize(c, 1280, 900);
  await open(c, withDev(base));
  await press(c, "gallery");
  await waitFor(
    c,
    `document.querySelectorAll('.v7-gallery-faction img[data-chibi-asset-id]').length === 9`,
  );
  await delay(400);
  await capture(
    c,
    "gallery-head",
    await rect(c, ".v7-gallery-table thead", 0),
    1,
  );
  measures.gallery = await measure(c, ".v7-gallery-faction");

  await writeFile(
    path.join(output, `${label}measures.json`),
    `${JSON.stringify(measures, null, 2)}\n`,
  );
  console.log(JSON.stringify({ shots, errors }, null, 2));
  if (errors.length > 0) process.exitCode = 1;
  c.close();
} finally {
  browser.kill();
  await delay(300);
  await rm(userData, { recursive: true, force: true }).catch(() => undefined);
}

// ---------------------------------------------------------------------

function withDev(href: string): string {
  const url = new URL(href);
  url.searchParams.set("dev", "1");
  return url.href;
}

/**
 * An overlay of the page's own emblems in each place's markup: the tribe
 * grid's and the custom game's are copied and given the place's size.
 */
function sitesSheet(): string {
  return `(() => {
    const shell = document.querySelector('.v7-app-shell');
    const factions = Array.from(document.querySelectorAll('.v7-tribe-card'), (card) => card.dataset.faction);
    const source = (faction, size) => {
      const at = size === 'normal' ? '.v7-tribe-card' : '.v7-setup-seat';
      const copy = document.querySelector(at + '[data-faction="' + faction + '"] > .v7-faction-emblem').cloneNode(true);
      if (size === 'normal') delete copy.dataset.size;
      else copy.dataset.size = size;
      return copy;
    };
    const sites = [
      ['Briefing: you lead', 'normal', ['v7-briefing-lead-emblem']],
      ['Briefing: opponent', 'normal', ['v7-briefing-opponent']],
      ['Technology hub', 'normal', ['v7-tech-centre']],
      ['Mission list', 'small', ['v7-mission-sides']],
      ['Public leaderboard', 'small', ['v7-public-board-row']],
      ['Wave banner', 'small', ['v7-wave-banner']],
      ['Elimination', 'small', ['v7-wave-banner'], 'elimination'],
      ['Results', 'small', ['v7-result-seat']],
      ['Unlock notice', 'small', ['v7-unlock-notice']],
      ['Online seat', 'small', ['v7-online-seat']],
      ['Online started', 'small', ['v7-online-started']],
      ['Turn strip', 'tiny', ['v7-turn-chip']],
      ['Online match row', 'tiny', ['v7-leaderboard-name']],
    ];
    const sheet = document.createElement('div');
    sheet.id = 'portraits-sheet';
    sheet.style.cssText = 'position:fixed;inset:0 auto auto 0;z-index:9999;display:grid;gap:6px;padding:12px;background:var(--pw-surface)';
    for (const [name, size, classes, kind] of sites) {
      const row = document.createElement('div');
      row.style.cssText = 'display:grid;grid-template-columns:170px repeat(9,104px);align-items:center';
      row.append(name);
      for (const faction of factions) {
        const cell = document.createElement('div');
        cell.className = 'portraits-cell';
        cell.dataset.site = name;
        cell.style.cssText = 'display:grid;place-items:center;min-height:64px';
        const site = document.createElement('div');
        site.className = classes.join(' ');
        if (kind) site.dataset.kind = kind;
        site.style.setProperty('--player', 'var(--pw-line)');
        site.style.setProperty('--tech-faction', 'var(--pw-line)');
        site.style.cssText += ';position:static;transform:none;animation:none;opacity:1;min-width:0;min-height:0;grid-template-columns:auto' + (classes[0] === 'v7-tech-centre' ? '' : ';width:auto');
        site.append(source(faction, size));
        cell.append(site);
        row.append(cell);
      }
      sheet.append(row);
    }
    shell.append(sheet);
  })()`;
}

/** The match history as Play online reads it, for whichever player id. */
function historyPatch(): string {
  const entries = HISTORY_PAIRS.map(([faction, opponentFaction], index) => ({
    code: "ABCDEFGHJKLMN".slice(index, index + 5),
    uid: "review",
    seat: 0,
    startedAt: `2026-12-2${5 - index}T12:00:00.000Z`,
    updatedAt: `2026-12-2${5 - index}T12:00:00.000Z`,
    opponent: "Bob",
    faction,
    opponentFaction,
    aiSeats: 1,
    mapType: "CONTINENTS",
    width: 14,
    gameMode: "DOMINATION",
    turns: 12 + index,
    result: index % 2 === 0 ? "WON" : "LOST",
    score: 900 + index,
  }));
  return `(() => {
    const read = Storage.prototype.getItem;
    Storage.prototype.getItem = function (key) {
      return key.startsWith('pulpWars.online.history.v1') ? ${JSON.stringify(JSON.stringify(entries))} : read.call(this, key);
    };
  })()`;
}

/** Each picture's box against its ring's, in CSS px. */
async function measure(
  connection: Connection,
  cells: string,
): Promise<unknown> {
  return evaluate(
    connection,
    `Array.from(document.querySelectorAll(${JSON.stringify(cells)})).flatMap((cell) =>
      Array.from(cell.querySelectorAll('.v7-faction-emblem, .v7-gallery-emblem'), (ring) => {
        const image = ring.querySelector('img');
        const outer = ring.getBoundingClientRect();
        const inner = image?.getBoundingClientRect();
        const clip = image?.closest('.v7-emblem-picture');
        const round = (value) => Math.round(value * 100) / 100;
        return {
          site: cell.dataset.site ?? cell.className,
          faction: ring.dataset.faction ?? cell.dataset.faction,
          ring: [round(outer.width), round(outer.height)],
          picture: inner && [round(inner.width), round(inner.height)],
          at: inner && [round(inner.left - outer.left), round(inner.top - outer.top)],
          natural: image && [image.naturalWidth, image.naturalHeight],
          rendering: image && getComputedStyle(image).imageRendering,
          clipped: clip ? getComputedStyle(clip).overflow : getComputedStyle(ring).overflow,
        };
      }))`,
  );
}

async function open(connection: Connection, url: string): Promise<void> {
  await evaluate(connection, `globalThis.__PORTRAITS_PRIOR__ = true`).catch(
    () => undefined,
  );
  await connection.send("Page.navigate", { url });
  await waitFor(
    connection,
    `globalThis.__PORTRAITS_PRIOR__ !== true && document.querySelector('[data-action="new-game"]') !== null`,
  );
  await delay(400);
}

async function newGame(connection: Connection): Promise<void> {
  await press(connection, "new-game");
  await waitFor(
    connection,
    `document.querySelectorAll('.v7-tribe-card .v7-faction-emblem img[data-chibi-asset-id]').length === 9`,
  );
  await delay(400);
}

async function pick(connection: Connection, faction: string): Promise<void> {
  await evaluate(
    connection,
    `(() => { const card = document.querySelector('.v7-tribe-card[data-faction="${faction}"]'); card.click(); card.blur(); })()`,
  );
  await delay(200);
}

async function press(connection: Connection, action: string): Promise<void> {
  const pressed = await evaluate(
    connection,
    `(() => { const node = document.querySelector('[data-action="${action}"]'); if (!node || node.disabled) return false; node.click(); return true; })()`,
  );
  if (pressed !== true) throw new Error(`Could not press ${action}`);
  await delay(200);
}

async function rect(
  connection: Connection,
  selector: string,
  margin: number,
): Promise<Clip> {
  return (await evaluate(
    connection,
    `(() => { const box = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return { x: Math.max(0, box.left + scrollX - ${margin}), y: Math.max(0, box.top + scrollY - ${margin}), width: box.width + ${2 * margin}, height: box.height + ${2 * margin} }; })()`,
  )) as Clip;
}

async function setSize(
  connection: Connection,
  width: number,
  height: number,
  scale = 2,
): Promise<void> {
  await connection.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: scale,
    mobile: width < 600,
  });
  await delay(300);
}

/**
 * The screen, or a part of it. `enlarge` repeats the rendered pixels and
 * `density` sets the device pixel ratio the part is rendered at (2 unless
 * given).
 */
async function capture(
  connection: Connection,
  name: string,
  clip?: Clip,
  enlarge = 1,
  density = 2,
): Promise<void> {
  const size = (await evaluate(
    connection,
    `({ width: innerWidth, height: innerHeight })`,
  )) as { readonly width: number; readonly height: number };
  if (density !== 2)
    await setSize(connection, size.width, size.height, density);
  await delay(200);
  const response = (await connection.send("Page.captureScreenshot", {
    format: "png",
    ...(clip === undefined ? {} : { clip: { ...clip, scale: 1 } }),
  })) as { readonly data?: string };
  if (response.data === undefined) throw new Error("No screenshot data");
  let image: Buffer = Buffer.from(response.data, "base64");
  if (enlarge > 1) {
    const { width = 0 } = await sharp(image).metadata();
    image = await sharp(image)
      .resize({ width: width * enlarge, kernel: "nearest" })
      .png()
      .toBuffer();
  }
  const file = path.join(output, `${label}${name}.png`);
  await writeFile(file, image);
  shots.push(file);
  if (density !== 2) await setSize(connection, size.width, size.height);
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
