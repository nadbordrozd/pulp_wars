/**
 * Offline review of the Dinosaur jungle look (bead pulp_wars-i5xw): a patch
 * of Dinosaur territory drawn by the real board renderer (drawBoardV7) with
 * the real art objects (ground, forests, massifs, the jungle look, the
 * chibi resolver and the live direction) into a software canvas, no
 * browser. Loaded through a Vite server by ../jungle-look-review.ts, since
 * the manifests build their URLs from Vite's import.meta.env.
 *
 * The software canvas paints images only (drawImage with its clip, alpha
 * and transform): the renderer's vector strokes and fills (the territory
 * border, highlights, labels, HP pips) are not drawn, so this scene adds a
 * territory border line and a move highlight of its own over the result,
 * drawn like the board's. Everything else is the game's own drawing.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import type { ArtSubjectV7 } from "../../../src/assets/chibi-art-v7";
import { CHIBI_FOREST_ART_SET_V7 } from "../../../src/assets/chibi-forest-pieces-manifest";
import { CHIBI_MOUNTAIN_ART_SET_V7 } from "../../../src/assets/chibi-mountain-ranges-manifest";
import { FACTION_FOREST_ART_SETS_V7 } from "../../../src/assets/faction-forest-pieces-manifest";
import {
  FACTION_GRASS_TILES_BEFORE_JUNGLE_V7,
  FACTION_GRASS_TILES_V7,
} from "../../../src/assets/faction-grass-manifest";
import {
  JUNGLE_PEAKS_V7,
  JUNGLE_SCENERY_V7,
  JUNGLE_TREES_V7,
  JUNGLE_GROUND_V7,
} from "../../../src/assets/jungle-look-manifest";
import {
  drawBoardV7,
  type BoardRenderPlanEntryV7,
} from "../../../src/render/canvas/board-renderer-v7";
import { createChibiArtResolverV7 } from "../../../src/render/canvas/chibi-art-resolver-v7";
import {
  createChibiForestArtV7,
  type ChibiForestRasterEnvironmentV7,
} from "../../../src/render/canvas/chibi-forest-v7";
import { chibiCameraZoom } from "../../../src/render/canvas/chibi-geometry-v7";
import { createChibiMassifArtV7 } from "../../../src/render/canvas/chibi-massif-v7";
import { createFactionForestArtV7 } from "../../../src/render/canvas/faction-forests-v7";
import { createFactionGrassArtV7 } from "../../../src/render/canvas/faction-grass-v7";
import {
  createFactionMountainArtV7,
  createJungleArtV7,
} from "../../../src/render/canvas/jungle-look-v7";
import { LIVE_DIRECTION_ART_REGISTRY_V7 } from "../../../src/render/canvas/live-board-look-v7";
import {
  LIVE_DIRECTION_V7,
  createDirectedChibiArtV7,
} from "../../../src/render/canvas/visual-direction-v7";

const ROOT = process.cwd();
const CELL = 80;

interface Raster {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8ClampedArray;
}

// ---------------------------------------------------------------- rasters

/** Decoded files by URL; a URL asked for and not known yet is noted. */
const decoded = new Map<string, Raster>();
const wanted = new Set<string>();

function fileOf(url: string): string {
  return path.join(ROOT, "public", decodeURIComponent(url.replace(/^\//, "")));
}

async function decode(url: string): Promise<Raster | null> {
  try {
    const { data, info } = await sharp(await readFile(fileOf(url)))
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    return {
      width: info.width,
      height: info.height,
      data: new Uint8ClampedArray(data),
    };
  } catch {
    return null;
  }
}

/** A raster environment over the decoded files: settles at once or never. */
function environment(): ChibiForestRasterEnvironmentV7 {
  return {
    loadImage(url, settle) {
      const known = decoded.get(url);
      if (known === undefined) {
        wanted.add(url);
        return { width: 0, height: 0, data: new Uint8ClampedArray() } as never;
      }
      settle(true);
      return known as never;
    },
    readPixels(image, width, height) {
      const source = image as unknown as Raster;
      if (source.data === undefined) return null;
      const out = new Uint8ClampedArray(width * height * 4);
      for (let y = 0; y < Math.min(height, source.height); y += 1)
        for (let x = 0; x < Math.min(width, source.width); x += 1)
          out.set(
            source.data.subarray(
              (y * source.width + x) * 4,
              (y * source.width + x) * 4 + 4,
            ),
            (y * width + x) * 4,
          );
      return out;
    },
    createSurface(pixels, width, height) {
      return { width, height, data: pixels } as never;
    },
  };
}

// ----------------------------------------------------------------- canvas

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * A software 2D context that paints images (nearest neighbour) and keeps
 * the state they need; every other call is a no-op.
 */
function softwareContext(target: Raster): CanvasRenderingContext2D {
  interface State {
    alpha: number;
    a: number;
    d: number;
    e: number;
    f: number;
    clip: Box[] | null;
  }
  let state: State = { alpha: 1, a: 1, d: 1, e: 0, f: 0, clip: null };
  const stack: State[] = [];
  let path: Box[] = [];
  const inClip = (x: number, y: number): boolean =>
    state.clip === null ||
    state.clip.some(
      (r) => x >= r.x && y >= r.y && x < r.x + r.width && y < r.y + r.height,
    );
  const toDevice = (x: number, y: number): [number, number] => [
    state.a * x + state.e,
    state.d * y + state.f,
  ];
  const draw = (
    image: Raster,
    sx: number,
    sy: number,
    sw: number,
    sh: number,
    dx: number,
    dy: number,
    dw: number,
    dh: number,
  ): void => {
    if (image.data === undefined || image.width === 0 || dw === 0 || dh === 0)
      return;
    const [x0, y0] = toDevice(dx, dy);
    const [x1, y1] = toDevice(dx + dw, dy + dh);
    const left = Math.round(Math.min(x0, x1));
    const right = Math.round(Math.max(x0, x1));
    const top = Math.round(Math.min(y0, y1));
    const bottom = Math.round(Math.max(y0, y1));
    for (let y = Math.max(0, top); y < Math.min(target.height, bottom); y += 1)
      for (
        let x = Math.max(0, left);
        x < Math.min(target.width, right);
        x += 1
      ) {
        if (!inClip(x + 0.5, y + 0.5)) continue;
        const u = Math.floor(sx + ((x + 0.5 - left) / (right - left)) * sw);
        const v = Math.floor(sy + ((y + 0.5 - top) / (bottom - top)) * sh);
        if (u < 0 || v < 0 || u >= image.width || v >= image.height) continue;
        const s = (v * image.width + u) * 4;
        const sa = ((image.data[s + 3] ?? 0) / 255) * state.alpha;
        if (sa <= 0) continue;
        const o = (y * target.width + x) * 4;
        const da = (target.data[o + 3] ?? 0) / 255;
        const oa = sa + da * (1 - sa);
        for (let c = 0; c < 3; c += 1)
          target.data[o + c] =
            ((image.data[s + c] ?? 0) * sa +
              (target.data[o + c] ?? 0) * da * (1 - sa)) /
            oa;
        target.data[o + 3] = Math.round(oa * 255);
      }
  };
  const gradient = { addColorStop: () => undefined };
  const handlers: Record<string, (...args: never[]) => unknown> = {
    save: () => void stack.push({ ...state, clip: state.clip }),
    restore: () => void (state = stack.pop() ?? state),
    beginPath: () => void (path = []),
    rect: ((x: number, y: number, w: number, h: number) => {
      const [x0, y0] = toDevice(x, y);
      const [x1, y1] = toDevice(x + w, y + h);
      path.push({
        x: Math.min(x0, x1),
        y: Math.min(y0, y1),
        width: Math.abs(x1 - x0),
        height: Math.abs(y1 - y0),
      });
    }) as never,
    clip: () => void (state.clip = [...path]),
    translate: ((x: number, y: number) => {
      state.e += state.a * x;
      state.f += state.d * y;
    }) as never,
    scale: ((x: number, y: number) => {
      state.a *= x;
      state.d *= y;
    }) as never,
    setTransform: ((
      a: number,
      _b: number,
      _c: number,
      d: number,
      e: number,
      f: number,
    ) => {
      state.a = a ?? 1;
      state.d = d ?? 1;
      state.e = e ?? 0;
      state.f = f ?? 0;
    }) as never,
    resetTransform: () => {
      state.a = 1;
      state.d = 1;
      state.e = 0;
      state.f = 0;
    },
    drawImage: ((...args: unknown[]) => {
      const image = args[0] as Raster;
      const n = args.slice(1) as number[];
      if (n.length === 2)
        draw(
          image,
          0,
          0,
          image.width,
          image.height,
          n[0] ?? 0,
          n[1] ?? 0,
          image.width,
          image.height,
        );
      else if (n.length === 4)
        draw(
          image,
          0,
          0,
          image.width,
          image.height,
          n[0] ?? 0,
          n[1] ?? 0,
          n[2] ?? 0,
          n[3] ?? 0,
        );
      else
        draw(
          image,
          n[0] ?? 0,
          n[1] ?? 0,
          n[2] ?? 0,
          n[3] ?? 0,
          n[4] ?? 0,
          n[5] ?? 0,
          n[6] ?? 0,
          n[7] ?? 0,
        );
    }) as never,
    measureText: () => ({
      width: 0,
      actualBoundingBoxAscent: 0,
      actualBoundingBoxDescent: 0,
    }),
    createLinearGradient: () => gradient,
    createRadialGradient: () => gradient,
    createPattern: () => null,
    getTransform: () => ({
      a: state.a,
      b: 0,
      c: 0,
      d: state.d,
      e: state.e,
      f: state.f,
    }),
    getLineDash: () => [],
    isPointInPath: () => false,
  };
  const props = new Map<PropertyKey, unknown>([["globalAlpha", 1]]);
  return new Proxy(
    {},
    {
      get(_target, key) {
        if (key === "canvas")
          return { width: target.width, height: target.height };
        if (key === "globalAlpha") return state.alpha;
        if (typeof key === "string" && key in handlers) return handlers[key];
        if (props.has(key)) return props.get(key);
        return () => undefined;
      },
      set(_target, key, value) {
        if (key === "globalAlpha") state.alpha = Number(value);
        else props.set(key, value);
        return true;
      },
    },
  ) as CanvasRenderingContext2D;
}

// ------------------------------------------------------------------- scene

/**
 * The patch: Dinosaur territory on the 8 x 8 cells inside a ring of Human
 * land. "g" Grass, "F" Forest, "M" Mountain.
 */
const ROWS = [
  "ggMMggFFgg",
  "gMMMggFFFg",
  "gMMMggFFFg",
  "ggMggggFFg",
  "ggggggggFg",
  "FFgggggggg",
  "FFFggggFFg",
  "FFFgggFFFg",
  "gFFgggFFMg",
  "gggggggggg",
] as const;
const SIZE = ROWS.length;
const inside = (x: number, y: number): boolean =>
  x >= 1 && y >= 1 && x <= SIZE - 2 && y <= SIZE - 2;

const SUBJECT: Readonly<Record<string, ArtSubjectV7>> = {
  g: "TERRAIN:GRASS",
  F: "TERRAIN:FOREST",
  M: "TERRAIN:MOUNTAIN",
};
const ASSET: Readonly<Record<string, string>> = {
  g: "v7-terrain-grass-1",
  F: "v7-terrain-forest-1",
  M: "v7-terrain-mountain-1",
};

const DINO = "#3fae5a";
const HUMAN = "#f06762";

function entries(jungle: boolean): BoardRenderPlanEntryV7[] {
  const out: BoardRenderPlanEntryV7[] = [];
  ROWS.forEach((row, y) =>
    [...row].forEach((mark, x) => {
      const dino = inside(x, y);
      out.push({
        key: `terrain:${x},${y}`,
        kind: "TERRAIN",
        layer: 1,
        at: { x, y },
        assetId: ASSET[mark] as string,
        artSubject: SUBJECT[mark] as ArtSubjectV7,
        ...(dino ? { factionGrass: "DINOSAUR" as const } : {}),
        ...(dino && mark === "F" ? { factionForest: "DINOSAUR" as const } : {}),
        ...(dino && mark === "M" && jungle
          ? { factionMountain: "DINOSAUR" as const }
          : {}),
        ownerId: dino ? 1 : 2,
        ownerColor: dino ? DINO : HUMAN,
      });
    }),
  );
  const thing = (
    kind: BoardRenderPlanEntryV7["kind"],
    x: number,
    y: number,
    subject: string,
    extra: Partial<BoardRenderPlanEntryV7> = {},
  ): void =>
    void out.push({
      key: `${kind.toLowerCase()}:${x},${y}`,
      kind,
      layer: kind === "UNIT" ? 5 : kind === "RESOURCE" ? 3 : 4,
      at: { x, y },
      assetId: subject.toLowerCase(),
      artSubject: subject as ArtSubjectV7,
      ...extra,
    });
  thing("CITY", 4, 4, "CITY:DINOSAUR:2", {
    key: "city:1",
    ownerColor: DINO,
    ownerId: 1,
    value: 2,
    population: 1,
  });
  thing("SITE", 5, 6, "SITE:VILLAGE");
  thing("RESOURCE", 7, 2, "RESOURCE:FRUIT");
  thing("RESOURCE", 1, 6, "RESOURCE:GAME");
  thing("RESOURCE", 2, 2, "RESOURCE:ORE");
  thing("RESOURCE", 6, 4, "RESOURCE:FERTILE_GROUND");
  thing("UNIT", 5, 5, "UNIT:DINOSAUR:FIGHTER", {
    key: "unit:1",
    ownerColor: DINO,
    ownerId: 1,
  });
  thing("UNIT", 7, 7, "UNIT:DINOSAUR:RAIDER", {
    key: "unit:2",
    ownerColor: DINO,
    ownerId: 1,
  });
  thing("UNIT", 3, 1, "UNIT:DINOSAUR:MARKSMAN", {
    key: "unit:3",
    ownerColor: DINO,
    ownerId: 1,
  });
  thing("UNIT", 2, 8, "UNIT:FIGHTER", {
    key: "unit:4",
    ownerColor: HUMAN,
    ownerId: 2,
  });
  thing("UNIT", 6, 0, "UNIT:FIGHTER", {
    key: "unit:5",
    ownerColor: HUMAN,
    ownerId: 2,
  });
  return out.sort(
    (a, b) => a.at.y - b.at.y || a.layer - b.layer || a.at.x - b.at.x,
  );
}

function drawOnce(jungle: boolean): Raster {
  const target: Raster = {
    width: SIZE * CELL,
    height: SIZE * CELL,
    data: new Uint8ClampedArray(SIZE * CELL * SIZE * CELL * 4),
  };
  const env = environment();
  const redraw = (): void => undefined;
  const base = createChibiArtResolverV7({ environment: env, redraw });
  const art = createDirectedChibiArtV7({
    base,
    direction: LIVE_DIRECTION_V7,
    environment: env,
    samples: createChibiArtResolverV7({
      environment: env,
      registry: LIVE_DIRECTION_ART_REGISTRY_V7,
      redraw,
    }),
  });
  const jungleArt = jungle
    ? createJungleArtV7({ environment: env, redraw })
    : undefined;
  const forestBase = createChibiForestArtV7({
    environment: env,
    redraw,
    set: CHIBI_FOREST_ART_SET_V7,
  });
  const forest = createFactionForestArtV7({
    environment: env,
    redraw,
    base: forestBase,
    sets: FACTION_FOREST_ART_SETS_V7,
    ...(jungleArt === undefined ? {} : { jungle: jungleArt }),
  });
  const massifs = createChibiMassifArtV7({
    environment: env,
    redraw,
    set: CHIBI_MOUNTAIN_ART_SET_V7,
  });
  const mountains =
    jungleArt === undefined
      ? massifs
      : createFactionMountainArtV7({ base: massifs, jungle: jungleArt });
  const grass = createFactionGrassArtV7({
    environment: env,
    redraw,
    tiles: jungle
      ? FACTION_GRASS_TILES_V7
      : FACTION_GRASS_TILES_BEFORE_JUNGLE_V7,
  });
  const plan = { version: 7 as const, entries: entries(jungle), targets: [] };
  const context = softwareContext(target);
  // Two frames: the first starts every load the scene needs.
  for (let frame = 0; frame < 3; frame += 1) {
    target.data.fill(0);
    drawBoardV7({
      context,
      viewport: { width: target.width, height: target.height },
      devicePixelRatio: 1,
      camera: {
        offsetX: CELL / 2,
        offsetY: CELL / 2,
        zoom: chibiCameraZoom(1),
      },
      plan,
      chibiArt: art,
      direction: { spec: LIVE_DIRECTION_V7, art },
      forestArt: forest,
      mountainArt: mountains,
      factionGrassArt: grass,
      ...(jungleArt === undefined ? {} : { jungleArt }),
    } as Parameters<typeof drawBoardV7>[0]);
  }
  return target;
}

/** Draws the scene, decoding every file it asks for, until none is new. */
async function drawScene(jungle: boolean): Promise<Raster> {
  for (let pass = 0; pass < 8; pass += 1) {
    wanted.clear();
    const raster = drawOnce(jungle);
    const missing = [...wanted].filter((url) => !decoded.has(url));
    if (missing.length === 0) return raster;
    for (const url of missing) {
      const image = await decode(url);
      decoded.set(
        url,
        image ?? { width: 0, height: 0, data: new Uint8ClampedArray() },
      );
    }
  }
  return drawOnce(jungle);
}

/** The territory border and a move highlight, like the board's. */
function overlay(raster: Raster): void {
  const put = (x: number, y: number, rgb: readonly number[]): void => {
    if (x < 0 || y < 0 || x >= raster.width || y >= raster.height) return;
    raster.data.set(
      [rgb[0] ?? 0, rgb[1] ?? 0, rgb[2] ?? 0, 255],
      (y * raster.width + x) * 4,
    );
  };
  const lo = CELL;
  const hi = (SIZE - 1) * CELL;
  for (let t = lo; t < hi; t += 1)
    for (let k = -1; k <= 1; k += 1) {
      const colour = k === 0 ? [90, 230, 120] : [20, 70, 36];
      put(t, lo + k, colour);
      put(t, hi + k, colour);
      put(lo + k, t, colour);
      put(hi + k, t, colour);
    }
  // A move highlight on the cell east of the fighter (6, 5).
  for (const [cx, cy] of [
    [6, 5],
    [5, 4],
  ] as const) {
    const x0 = cx * CELL + 4;
    const y0 = cy * CELL + 4;
    for (let t = 0; t < CELL - 8; t += 1) {
      const dash = Math.floor(t / 6) % 2 === 0;
      if (!dash) continue;
      for (const [x, y] of [
        [x0 + t, y0],
        [x0 + t, y0 + CELL - 9],
        [x0, y0 + t],
        [x0 + CELL - 9, y0 + t],
      ] as const) {
        put(x, y, [95, 224, 207]);
        put(x + 1, y + 1, [29, 90, 88]);
      }
    }
  }
}

async function writePng(
  raster: Raster,
  file: string,
  scale = 1,
): Promise<void> {
  const flat = Buffer.from(raster.data);
  let image = sharp(flat, {
    raw: { width: raster.width, height: raster.height, channels: 4 },
  });
  if (scale !== 1)
    image = sharp(
      await image
        .resize(raster.width * scale, raster.height * scale, {
          kernel: "nearest",
        })
        .png()
        .toBuffer(),
    );
  await image.flatten({ background: "#20262a" }).png().toFile(file);
}

/** The copied sprites as they are, on the jungle ground, 1:1 and x2. */
async function contactSheet(out: string): Promise<void> {
  const sprites = [
    ...JUNGLE_TREES_V7,
    ...JUNGLE_PEAKS_V7,
    ...JUNGLE_SCENERY_V7,
  ];
  const ground = await decode(JUNGLE_GROUND_V7.url);
  const pad = 8;
  const rows: (typeof sprites)[] = [];
  let row: typeof sprites = [];
  let width = pad;
  for (const sprite of sprites) {
    if (width + sprite.width + pad > 1100) {
      rows.push(row);
      row = [];
      width = pad;
    }
    row.push(sprite);
    width += sprite.width + pad;
  }
  if (row.length > 0) rows.push(row);
  const heights = rows.map((r) => Math.max(...r.map((s) => s.height)) + pad);
  const sheet: Raster = {
    width: 1100,
    height: heights.reduce((a, b) => a + b, pad),
    data: new Uint8ClampedArray(
      1100 * heights.reduce((a, b) => a + b, pad) * 4,
    ),
  };
  for (let y = 0; y < sheet.height; y += 1)
    for (let x = 0; x < sheet.width; x += 1)
      if (ground !== null) {
        const s = ((y % ground.height) * ground.width + (x % ground.width)) * 4;
        sheet.data.set(
          ground.data.subarray(s, s + 4),
          (y * sheet.width + x) * 4,
        );
      }
  let top = pad;
  for (const [index, list] of rows.entries()) {
    let left = pad;
    const h = (heights[index] ?? 0) - pad;
    for (const sprite of list) {
      const image = await decode(sprite.url);
      if (image === null) continue;
      const y0 = top + h - image.height;
      for (let y = 0; y < image.height; y += 1)
        for (let x = 0; x < image.width; x += 1) {
          const s = (y * image.width + x) * 4;
          if ((image.data[s + 3] ?? 0) === 0) continue;
          sheet.data.set(
            image.data.subarray(s, s + 4),
            ((y0 + y) * sheet.width + left + x) * 4,
          );
        }
      left += sprite.width + pad;
    }
    top += heights[index] ?? 0;
  }
  await writePng(sheet, path.join(out, "contact-sheet.png"));
  await writePng(sheet, path.join(out, "contact-sheet-x2.png"), 2);
}

export async function renderJungleReview(out: string): Promise<string[]> {
  const files: string[] = [];
  for (const [name, jungle] of [
    ["before", false],
    ["after", true],
  ] as const) {
    const raster = await drawScene(jungle);
    overlay(raster);
    const one = path.join(out, `patch-${name}.png`);
    const two = path.join(out, `patch-${name}-x2.png`);
    await writePng(raster, one);
    await writePng(raster, two, 2);
    files.push(one, two);
  }
  await contactSheet(out);
  files.push(
    path.join(out, "contact-sheet.png"),
    path.join(out, "contact-sheet-x2.png"),
  );
  return files;
}
