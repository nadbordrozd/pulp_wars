import {
  JUNGLE_SCENERY_V7,
  JUNGLE_TREES_V7,
  JUNGLE_TREE_WEIGHTS_V7,
  type JungleSceneryAssetV7,
  type JungleSpriteAssetV7,
  type JungleTreeAssetV7,
} from "../../assets/jungle-look-manifest";
import type { ChibiForestCellV7 } from "./chibi-forest-v7";
import { chibiForestRectV7 } from "./chibi-forest-v7";
import type { ChibiForestRasterEnvironmentV7 } from "./chibi-forest-v7";
import { chibiMasterScale, isWholeScale } from "./chibi-geometry-v7";
import type { CameraState } from "./geometry";
import {
  CROWD_CELL_V7,
  JUNGLE_CANOPY_V7,
  canopyTintV7,
  composeCrowdV7,
  placeJungleCanopyV7,
  placeJungleUndergrowthV7,
  spritesOverV7,
  type CanopySpeciesV7,
  type CrowdCellV7,
  type CrowdRasterV7,
  type CrowdRegionV7,
  type PlacedSpriteV7,
  type UndergrowthSpriteV7,
} from "./jungle-crowd-v7";

/**
 * The jungle look of the Dinosaur territory (bead pulp_wars-i5xw). The
 * user, 2026-11-29: "have a look in ../border_marches. I like the look of
 * the jungle terrain in that game. Copy it". Inside Dinosaur territory, in
 * the live look of the CHIBI art set:
 *
 * 1. the ground is Border Marches' jungle ground (faction-grass-manifest.ts);
 * 2. a Forest cell is a canopy of small palms, broadleaves and bananas;
 * 3. open Grass carries a sparse undergrowth of ferns, leaves, creepers,
 *    flowers, leaf litter, a lily puddle and a mossy log.
 *
 * Mountain cells keep the default mountains. Border Marches' karst was
 * tried on the Dinosaur Mountains and dropped (pulp_wars-8fm1): the user
 * found it weird for only one faction's mountains to differ.
 *
 * Placement is jungle-crowd-v7.ts. Presentation only: no rule, number,
 * save or identity changed. It follows the territory like the faction
 * forests and grounds (the plan members carry the territory's faction).
 *
 * To turn it off: set JUNGLE_LOOK_ENABLED_V7 to false, or open the game
 * with `?jungle=0`: the Dinosaur ground and forest are then the ones
 * before the bead. `?faction-forests=0` and `?faction-grass=0` turn off
 * each part with the rest of their kind.
 */

/** The master switch. False draws the Dinosaur territory as before. */
export const JUNGLE_LOOK_ENABLED_V7 = true;

/** `?jungle=0` (or `off`, `false`) turns it off, `=1` on. */
export const JUNGLE_LOOK_PARAMETER_V7 = "jungle";

/** The faction whose territory wears the jungle. */
export const JUNGLE_FACTION_V7 = "DINOSAUR" as const;

function queryFlag(
  parameter: string,
  fallback: boolean,
  search?: string,
): boolean {
  const query =
    search ??
    (globalThis as { location?: { search?: string } }).location?.search ??
    "";
  let value: string | null;
  try {
    value = new URLSearchParams(query).get(parameter);
  } catch {
    value = null;
  }
  if (value === null) return fallback;
  const text = value.trim().toLowerCase();
  if (text === "0" || text === "off" || text === "false") return false;
  if (text === "1" || text === "on" || text === "true") return true;
  return fallback;
}

export function jungleLookEnabledV7(search?: string): boolean {
  return queryFlag(JUNGLE_LOOK_PARAMETER_V7, JUNGLE_LOOK_ENABLED_V7, search);
}

// --------------------------------------------------------------------- art

/** A sprite of the look, toned as the board draws it. */
interface ToneRule {
  (pixels: Uint8ClampedArray, width: number, height: number): void;
}

/** Pixels darker than this (luma) are the outline. */
const OUTLINE_GREY = 40;
const luma = (r: number, g: number, b: number): number =>
  0.3 * r + 0.59 * g + 0.11 * b;

/**
 * The tone of the trees (Border Marches' canopy-paint.ts): calmer than
 * units, 24% toward grey and 14% toward the jungle's dark tone, the black
 * outline kept.
 */
export const toneJungleTreeV7: ToneRule = (px) => {
  const dark = [18, 52, 40] as const;
  for (let o = 0; o < px.length; o += 4) {
    if ((px[o + 3] ?? 0) === 0) continue;
    const r = px[o] ?? 0;
    const g = px[o + 1] ?? 0;
    const b = px[o + 2] ?? 0;
    const grey = luma(r, g, b);
    if (grey < OUTLINE_GREY) continue;
    const tone = (c: number, d: number): number => {
      const flat = c + (grey - c) * 0.24;
      return flat + (d - flat) * 0.14;
    };
    px[o] = tone(r, dark[0]);
    px[o + 1] = tone(g, dark[1]);
    px[o + 2] = tone(b, dark[2]);
  }
};

const JUNGLE_HUE = [101, 162, 90] as const;

/**
 * The tone of the undergrowth (Border Marches' scenery-paint.ts): its
 * outline a dark tone of the ground, its colours pulled part of the way to
 * the ground's, so it never reads as a thing to take.
 */
export function toneJungleSceneryV7(
  px: Uint8ClampedArray,
  layer: "patch" | "clump",
): void {
  const tone =
    layer === "clump"
      ? { desaturate: 0.08, blend: 0.22, line: 0.48 }
      : { desaturate: 0, blend: 0.08, line: 0.52 };
  for (let o = 0; o < px.length; o += 4) {
    if ((px[o + 3] ?? 0) === 0) continue;
    const grey = luma(px[o] ?? 0, px[o + 1] ?? 0, px[o + 2] ?? 0);
    for (let c = 0; c < 3; c += 1) {
      const base = JUNGLE_HUE[c] ?? 0;
      if (grey < 46) {
        px[o + c] = base * tone.line;
        continue;
      }
      const value = px[o + c] ?? 0;
      const flat = value + (grey - value) * tone.desaturate;
      px[o + c] = flat + (base - flat) * tone.blend;
    }
  }
}

export interface JungleArtV7 {
  readonly environment: ChibiForestRasterEnvironmentV7;
  /** Every sprite, toned, by key. */
  readonly images: ReadonlyMap<string, CrowdRasterV7>;
  readonly species: readonly CanopySpeciesV7[];
  readonly undergrowth: readonly UndergrowthSpriteV7[];
  /**
   * Bead pulp_wars-0ply: every Forest cell of the canopy holds a clump of
   * trees, never one lone palm (placeJungleCanopyV7's `clumps`).
   */
  readonly clumps: boolean;
}

/**
 * Loads and tones the sprites of the look. Null while they load, and for
 * good when a load or a pixel readback fails: the Dinosaur Forest cells
 * are then drawn as the default ones, and no undergrowth.
 */
export function createJungleArtV7(input: {
  readonly environment: ChibiForestRasterEnvironmentV7;
  readonly redraw: () => void;
  readonly trees?: readonly JungleTreeAssetV7[];
  readonly scenery?: readonly JungleSceneryAssetV7[];
  /** False places the canopy as before bead pulp_wars-0ply. */
  readonly clumps?: boolean;
}): { resolve(): JungleArtV7 | null } {
  const { environment } = input;
  const trees = input.trees ?? JUNGLE_TREES_V7;
  const scenery = input.scenery ?? JUNGLE_SCENERY_V7;
  const all: readonly JungleSpriteAssetV7[] = [...trees, ...scenery];
  let state: "IDLE" | "LOADING" | "FAILED" | "READY" = "IDLE";
  let art: JungleArtV7 | null = null;
  const loaded = new Map<string, CanvasImageSource>();
  let pending = 0;
  let failed = false;

  const build = (): JungleArtV7 | null => {
    const images = new Map<string, CrowdRasterV7>();
    const read = (
      asset: JungleSpriteAssetV7,
      tone: (px: Uint8ClampedArray) => void,
    ): boolean => {
      const image = loaded.get(asset.url);
      if (image === undefined) return false;
      const pixels = environment.readPixels(image, asset.width, asset.height);
      if (pixels === null) return false;
      const data = new Uint8ClampedArray(pixels);
      tone(data);
      images.set(asset.key, { width: asset.width, height: asset.height, data });
      return true;
    };
    for (const tree of trees)
      if (!read(tree, (px) => toneJungleTreeV7(px, tree.width, tree.height)))
        return null;
    for (const piece of scenery)
      if (!read(piece, (px) => toneJungleSceneryV7(px, piece.layer)))
        return null;
    const species = (
      Object.entries(JUNGLE_TREE_WEIGHTS_V7) as [
        JungleTreeAssetV7["species"],
        number,
      ][]
    ).map(([name, weight]) => ({
      name,
      weight,
      sprites: trees
        .filter((tree) => tree.species === name)
        .map((tree) => ({ key: tree.key, w: tree.width, h: tree.height })),
    }));
    return {
      environment,
      images,
      species,
      clumps: input.clumps ?? true,
      undergrowth: scenery.map((piece) => ({
        key: piece.key,
        w: piece.width,
        h: piece.height,
        layer: piece.layer,
        weight: piece.weight,
      })),
    };
  };

  const finish = (): void => {
    if (state !== "LOADING") return;
    if (failed) state = "FAILED";
    else if (pending === 0) {
      art = build();
      state = art === null ? "FAILED" : "READY";
    }
  };

  return {
    resolve() {
      if (state === "IDLE") {
        state = "LOADING";
        const urls = [...new Set(all.map((asset) => asset.url))];
        pending = urls.length;
        if (pending === 0) failed = true;
        let starting = true;
        for (const url of urls) {
          const image = environment.loadImage(url, (ok) => {
            if (ok) pending -= 1;
            else failed = true;
            if (starting) return;
            finish();
            if (state !== "LOADING") input.redraw();
          });
          loaded.set(url, image);
        }
        starting = false;
        finish();
      }
      return state === "READY" ? art : null;
    },
  };
}

// ------------------------------------------------------------------- cells

/** What the cell builders read of a plan entry. */
export interface JunglePlanEntryV7 {
  readonly kind: string;
  readonly at: { readonly x: number; readonly y: number };
  readonly artSubject?: string;
  readonly factionForest?: string;
  readonly factionGrass?: string;
  readonly ghost?: boolean;
}

const key = (x: number, y: number): string => `${x},${y}`;

/** Entry kinds that put a feature on a cell. */
const FEATURE_KINDS: ReadonlySet<string> = new Set([
  "IMPROVEMENT",
  "SITE",
  "CITY",
  "TREASURE",
  "CURIOSITY",
  "GRAVE",
  "FIELD_DEFENSE",
  "BARRICADE",
]);

/** A cache of the last few placements by the cells they were made from. */
class PlacementCache<T> {
  readonly #entries = new Map<string, T>();
  get(signature: string, make: () => T): T {
    const known = this.#entries.get(signature);
    if (known !== undefined) return known;
    const made = make();
    this.#entries.set(signature, made);
    if (this.#entries.size > 6) {
      const oldest = this.#entries.keys().next().value;
      if (oldest !== undefined) this.#entries.delete(oldest);
    }
    return made;
  }
}

const signatureOf = (...sets: ReadonlySet<string>[]): string =>
  sets.map((set) => [...set].sort().join(";")).join("|");

/**
 * The sprites over each cell and the cell above it (whose rectangle holds
 * the cell's band), in base order: a cell composes from these alone.
 */
function nearCells(
  sprites: readonly PlacedSpriteV7[],
): (x: number, y: number) => readonly PlacedSpriteV7[] {
  const C = CROWD_CELL_V7;
  const buckets = new Map<string, PlacedSpriteV7[]>();
  for (const sprite of sprites)
    for (
      let cy = Math.floor(sprite.y / C);
      cy <= Math.floor((sprite.y + sprite.h - 1) / C);
      cy += 1
    )
      for (
        let cx = Math.floor(sprite.x / C);
        cx <= Math.floor((sprite.x + sprite.w - 1) / C);
        cx += 1
      ) {
        const list = buckets.get(key(cx, cy));
        if (list === undefined) buckets.set(key(cx, cy), [sprite]);
        else list.push(sprite);
      }
  return (x, y) => {
    const own = buckets.get(key(x, y)) ?? [];
    const above = buckets.get(key(x, y - 1)) ?? [];
    if (above.length === 0) return own;
    return [...new Set([...own, ...above])].sort(
      (a, b) => a.baseY - b.baseY || a.baseX - b.baseX,
    );
  };
}

/** A crowd cell whose rasters are composed on first use. */
function crowdCell(
  art: JungleArtV7,
  at: { readonly x: number; readonly y: number },
  sprites: readonly PlacedSpriteV7[],
  up: number,
  bandOn: boolean,
  floor: ((wx: number, wy: number) => number) | undefined,
  floorRgb: readonly [number, number, number],
): CrowdCellV7 {
  const C = CROWD_CELL_V7;
  let body: CanvasImageSource | null | undefined;
  let band: CanvasImageSource | null | undefined;
  let shade: CanvasImageSource | null | undefined;
  const surface = (rect: {
    x: number;
    y: number;
    width: number;
    height: number;
  }): CanvasImageSource | null => {
    const over = spritesOverV7(sprites, rect);
    if (over.length === 0) return null;
    return art.environment.createSurface(
      composeCrowdV7(rect, over, art.images),
      rect.width,
      rect.height,
    );
  };
  return {
    at,
    up,
    body() {
      if (body === undefined)
        body = surface({ x: at.x * C, y: at.y * C, width: C, height: C });
      return body;
    },
    band() {
      if (band === undefined)
        band = bandOn
          ? surface({ x: at.x * C, y: at.y * C - up, width: C, height: up })
          : null;
      return band;
    },
    floor() {
      if (shade !== undefined) return shade;
      if (floor === undefined) return (shade = null);
      const data = new Uint8ClampedArray(C * C * 4);
      let any = false;
      for (let y = 0; y < C; y += 1)
        for (let x = 0; x < C; x += 1) {
          const alpha = floor(at.x * C + x, at.y * C + y);
          if (alpha <= 0) continue;
          any = true;
          data.set(
            [floorRgb[0], floorRgb[1], floorRgb[2], Math.round(alpha * 255)],
            (y * C + x) * 4,
          );
        }
      shade = any ? art.environment.createSurface(data, C, C) : null;
      return shade;
    },
  };
}

/** The region of the Dinosaur Forest among a plan's entries. */
function canopyRegionOf(
  entries: readonly JunglePlanEntryV7[],
): CrowdRegionV7 & { readonly glades: ReadonlySet<string> } {
  const cells = new Set<string>();
  for (const entry of entries)
    if (
      entry.kind === "TERRAIN" &&
      entry.artSubject === "TERRAIN:FOREST" &&
      entry.factionForest === JUNGLE_FACTION_V7
    )
      cells.add(key(entry.at.x, entry.at.y));
  const sparse = new Set<string>();
  const glades = new Set<string>();
  for (const entry of entries) {
    const at = key(entry.at.x, entry.at.y);
    if (!cells.has(at)) continue;
    if (FEATURE_KINDS.has(entry.kind)) sparse.add(at);
    else if (entry.kind === "RESOURCE") glades.add(at);
  }
  return { cells, sparse, glades };
}

const canopyCache = new WeakMap<
  JungleArtV7,
  PlacementCache<ReadonlyMap<string, ChibiForestCellV7>>
>();
const undergrowthCache = new WeakMap<
  JungleArtV7,
  PlacementCache<ReadonlyMap<string, CrowdCellV7>>
>();

function cacheOf<T>(
  map: WeakMap<JungleArtV7, PlacementCache<T>>,
  art: JungleArtV7,
): PlacementCache<T> {
  let cache = map.get(art);
  if (cache === undefined) {
    cache = new PlacementCache<T>();
    map.set(art, cache);
  }
  return cache;
}

/**
 * The jungle canopy cells of the Dinosaur Forest among `entries` (the
 * plan's entries and its ghosts), by "x,y". A resource opens a glade as in
 * every wood; a cell with a feature keeps its trees to the back and sides.
 */
export function jungleCanopyCellsV7(
  art: JungleArtV7,
  entries: readonly JunglePlanEntryV7[],
): ReadonlyMap<string, ChibiForestCellV7> {
  const region = canopyRegionOf(entries);
  if (region.cells.size === 0) return new Map();
  return cacheOf(canopyCache, art).get(
    signatureOf(region.cells, region.sparse, region.glades),
    () => {
      const near = nearCells(
        placeJungleCanopyV7(region, art.species, { clumps: art.clumps }),
      );
      const result = new Map<string, ChibiForestCellV7>();
      for (const at of region.cells) {
        const [x = 0, y = 0] = at.split(",").map(Number);
        const crowd = crowdCell(
          art,
          { x, y },
          near(x, y),
          JUNGLE_CANOPY_V7.cap,
          !region.cells.has(key(x, y - 1)),
          (wx, wy) => canopyTintV7(region, wx, wy),
          JUNGLE_CANOPY_V7.tintRgb,
        );
        result.set(at, {
          clearing: false,
          glade: region.glades.has(at),
          edges: 0,
          eastSeam: null,
          northSeam: null,
          bodies: [],
          bands: [],
          crowd,
        });
      }
      return result;
    },
  );
}

/** Kinds that keep a Grass cell from taking undergrowth. */
const BUSY_KINDS: ReadonlySet<string> = new Set([
  ...FEATURE_KINDS,
  "RESOURCE",
  "ROAD",
  "ROAD_JOIN",
  "CRUMBS",
  "CULT_MARK",
]);

/**
 * The undergrowth cells of the open Dinosaur Grass among `entries`, by
 * "x,y": a Grass cell with nothing on it. A cell beside a city or a
 * village takes flat pieces only.
 */
export function jungleUndergrowthCellsV7(
  art: JungleArtV7,
  entries: readonly JunglePlanEntryV7[],
): ReadonlyMap<string, CrowdCellV7> {
  const known = undergrowthByEntries.get(entries);
  if (known?.art === art) return known.cells;
  const cells = undergrowthCells(art, entries);
  undergrowthByEntries.set(entries, { art, cells });
  return cells;
}

const undergrowthByEntries = new WeakMap<
  object,
  {
    readonly art: JungleArtV7;
    readonly cells: ReadonlyMap<string, CrowdCellV7>;
  }
>();

function undergrowthCells(
  art: JungleArtV7,
  entries: readonly JunglePlanEntryV7[],
): ReadonlyMap<string, CrowdCellV7> {
  const open = new Set<string>();
  for (const entry of entries)
    if (
      entry.kind === "TERRAIN" &&
      entry.ghost !== true &&
      entry.artSubject === "TERRAIN:GRASS" &&
      entry.factionGrass === JUNGLE_FACTION_V7
    )
      open.add(key(entry.at.x, entry.at.y));
  if (open.size === 0) return new Map();
  const bare = new Set<string>();
  for (const entry of entries) {
    if (BUSY_KINDS.has(entry.kind)) open.delete(key(entry.at.x, entry.at.y));
    if (
      entry.kind === "CITY" ||
      (entry.kind === "SITE" && entry.artSubject === "SITE:VILLAGE")
    )
      for (let dy = -1; dy <= 1; dy += 1)
        for (let dx = -1; dx <= 1; dx += 1)
          bare.add(key(entry.at.x + dx, entry.at.y + dy));
  }
  if (open.size === 0) return new Map();
  return cacheOf(undergrowthCache, art).get(signatureOf(open, bare), () => {
    // Patches first, then clumps by foot: a cell keeps that order.
    const pieces = placeJungleUndergrowthV7(open, bare, art.undergrowth);
    const result = new Map<string, CrowdCellV7>();
    for (const at of open) {
      const [x = 0, y = 0] = at.split(",").map(Number);
      const rect = {
        x: x * CROWD_CELL_V7,
        y: y * CROWD_CELL_V7,
        width: CROWD_CELL_V7,
        height: CROWD_CELL_V7,
      };
      const over = spritesOverV7(pieces, rect);
      if (over.length === 0) continue;
      result.set(
        at,
        crowdCell(art, { x, y }, over, 0, false, undefined, [0, 0, 0]),
      );
    }
    return result;
  });
}

// ----------------------------------------------------------------- drawing

export interface JungleFrameV7 {
  readonly camera: CameraState;
  readonly devicePixelRatio: number;
  readonly sceneAlpha: number;
}

/** The undergrowth of a terrain entry's cell (ground pass, over its ground). */
export function drawJungleUndergrowthV7(
  context: CanvasRenderingContext2D,
  frame: JungleFrameV7,
  cells: ReadonlyMap<string, CrowdCellV7> | null,
  at: { readonly x: number; readonly y: number },
): void {
  if (cells === null) return;
  const image = cells.get(key(at.x, at.y))?.body() ?? null;
  if (image === null) return;
  const rect = chibiForestRectV7(frame, at, {
    x: 0,
    y: 0,
    width: CROWD_CELL_V7,
    height: CROWD_CELL_V7,
  });
  context.save();
  context.globalAlpha = frame.sceneAlpha;
  context.imageSmoothingEnabled = !isWholeScale(
    chibiMasterScale(frame.camera) * frame.devicePixelRatio,
  );
  context.drawImage(image, rect.x, rect.y, rect.width, rect.height);
  context.restore();
}
