import {
  JUNGLE_PEAKS_V7,
  JUNGLE_SCENERY_V7,
  JUNGLE_TREES_V7,
  JUNGLE_TREE_WEIGHTS_V7,
  type JunglePeakAssetV7,
  type JungleSceneryAssetV7,
  type JungleSpriteAssetV7,
  type JungleTreeAssetV7,
} from "../../assets/jungle-look-manifest";
import type { FactionIdV7 } from "../../engine/index";
import type { ChibiForestCellV7 } from "./chibi-forest-v7";
import { chibiForestRectV7 } from "./chibi-forest-v7";
import type { ChibiForestRasterEnvironmentV7 } from "./chibi-forest-v7";
import { chibiMasterScale, isWholeScale } from "./chibi-geometry-v7";
import {
  chibiMassifCellsV7,
  type ChibiMassifArtV7,
  type ChibiMassifCellV7,
} from "./chibi-massif-v7";
import type { CameraState } from "./geometry";
import {
  CROWD_CELL_V7,
  JUNGLE_CANOPY_V7,
  JUNGLE_KARST_V7,
  canopyTintV7,
  composeCrowdV7,
  karstUnderV7,
  placeJungleCanopyV7,
  placeJungleKarstV7,
  placeJungleUndergrowthV7,
  spritesOverV7,
  type CanopySpeciesV7,
  type CrowdCellV7,
  type CrowdRasterV7,
  type CrowdRegionV7,
  type KarstSpriteV7,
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
 *    flowers, leaf litter, a lily puddle and a mossy log;
 * 4. a Mountain cell is a crowd of moss-capped limestone karst peaks.
 *
 * Placement is jungle-crowd-v7.ts. Presentation only: no rule, number,
 * save or identity changed. It follows the territory like the faction
 * forests and grounds (the plan members carry the territory's faction).
 *
 * To turn it off: set JUNGLE_LOOK_ENABLED_V7 to false, or open the game
 * with `?jungle=0`: the Dinosaur ground, forest and mountains are then the
 * ones before the bead. `?faction-forests=0`, `?faction-grass=0` and
 * `?faction-mountains=0` turn off each part with the rest of their kind.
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

// --------------------------------------------------------------- mountains

/**
 * Faction mountains: a Mountain cell inside the territory of a faction with
 * mountains of its own is drawn as that faction's range. Only the Dinosaurs
 * have one (the karst). `?faction-mountains=0` turns it off.
 */
export const FACTION_MOUNTAINS_ENABLED_V7 = true;
export const FACTION_MOUNTAINS_PARAMETER_V7 = "faction-mountains";

export function factionMountainsEnabledV7(search?: string): boolean {
  return queryFlag(
    FACTION_MOUNTAINS_PARAMETER_V7,
    FACTION_MOUNTAINS_ENABLED_V7,
    search,
  );
}

export type FactionMountainIdV7 = typeof JUNGLE_FACTION_V7;

/**
 * The plan member of a terrain entry: `factionMountain` on a Mountain cell
 * inside Dinosaur territory, nothing otherwise.
 */
export function factionMountainPlanMemberV7(
  terrain: string,
  faction: FactionIdV7 | null | undefined,
): { readonly factionMountain?: FactionMountainIdV7 } {
  if (!FACTION_MOUNTAINS_ENABLED_V7 || terrain !== "MOUNTAIN") return {};
  return faction === JUNGLE_FACTION_V7
    ? { factionMountain: JUNGLE_FACTION_V7 }
    : {};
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

const PEAK_LINE = [48, 60, 44] as const;
const PEAK_UNDER = JUNGLE_KARST_V7.underRgb;
const JUNGLE_HUE = [101, 162, 90] as const;

/**
 * Removes the outline from the lower part of a massif's silhouette, so its
 * foot runs into the ground (Border Marches' peak-paint.ts `openFoot`).
 */
function openFoot(px: Uint8ClampedArray, w: number, h: number): void {
  const top = Math.floor(h * (1 - 0.45));
  const alpha = (x: number, y: number): number =>
    x < 0 || y < 0 || x >= w || y >= h ? 0 : (px[(y * w + x) * 4 + 3] ?? 0);
  const grey = (o: number): number =>
    luma(px[o] ?? 0, px[o + 1] ?? 0, px[o + 2] ?? 0);
  const edge = new Uint8Array(w * h);
  for (let pass = 0; pass < 2; pass += 1) {
    const fixes: [number, number][] = [];
    for (let y = top; y < h; y += 1)
      for (let x = 0; x < w; x += 1) {
        const o = (y * w + x) * 4;
        if (alpha(x, y) === 0 || grey(o) >= OUTLINE_GREY) continue;
        const outside =
          alpha(x - 1, y) === 0 ||
          alpha(x + 1, y) === 0 ||
          alpha(x, y + 1) === 0 ||
          alpha(x, y - 1) === 0 ||
          y === h - 1 ||
          edge[y * w + x - 1] === 1 ||
          edge[y * w + x + 1] === 1 ||
          (y + 1 < h && edge[(y + 1) * w + x] === 1) ||
          (y > top && edge[(y - 1) * w + x] === 1);
        if (!outside) continue;
        for (const [dx, dy] of [
          [0, -1],
          [-1, -1],
          [1, -1],
          [-1, 0],
          [1, 0],
          [0, -2],
          [0, 1],
          [-1, 1],
          [1, 1],
          [0, 2],
        ] as const) {
          const sx = x + dx;
          const sy = y + dy;
          if (alpha(sx, sy) === 0) continue;
          const so = (sy * w + sx) * 4;
          if (grey(so) < OUTLINE_GREY) continue;
          fixes.push([o, so]);
          break;
        }
      }
    for (const [o, so] of fixes) {
      px[o] = px[so] ?? 0;
      px[o + 1] = px[so + 1] ?? 0;
      px[o + 2] = px[so + 2] ?? 0;
      edge[o / 4] = 1;
    }
  }
}

/**
 * The tone of the karst (Border Marches' peak-paint.ts, the jungle family):
 * the moss lifted toward the jungle floor's green and the pale limestone a
 * little, then 18% toward grey and 26% toward the rock's dark line, the
 * outline turned to that line. A massif keeps more colour and loses the
 * outline along its foot.
 */
export function toneJungleKarstV7(
  px: Uint8ClampedArray,
  w: number,
  h: number,
  big: boolean,
): void {
  if (big) openFoot(px, w, h);
  const soft = big ? 0.4 : 0;
  const line = [0, 1, 2].map(
    (c) =>
      (PEAK_LINE[c] ?? 0) + ((PEAK_UNDER[c] ?? 0) - (PEAK_LINE[c] ?? 0)) * soft,
  ) as [number, number, number];
  const desaturate = big ? 0.08 : 0.18;
  const darken = big ? 0 : 0.26;
  const lift = big
    ? undefined
    : { gain: 1.3, share: 0.55, rest: { gain: 1.02, share: 0.32 } };
  const hueGrey = luma(JUNGLE_HUE[0], JUNGLE_HUE[1], JUNGLE_HUE[2]);
  for (let o = 0; o < px.length; o += 4) {
    if ((px[o + 3] ?? 0) === 0) continue;
    let r = px[o] ?? 0;
    let g = px[o + 1] ?? 0;
    let b = px[o + 2] ?? 0;
    let grey = luma(r, g, b);
    const step =
      lift === undefined || grey < OUTLINE_GREY
        ? undefined
        : g > r + 8 && g > b + 8
          ? lift
          : lift.rest;
    if (step !== undefined) {
      const lit = Math.min(255, grey * step.gain);
      const k = lit / hueGrey;
      r = Math.min(255, r * step.gain);
      g = Math.min(255, g * step.gain);
      b = Math.min(255, b * step.gain);
      r += (JUNGLE_HUE[0] * k - r) * step.share;
      g += (JUNGLE_HUE[1] * k - g) * step.share;
      b += (JUNGLE_HUE[2] * k - b) * step.share;
      grey = luma(r, g, b);
    }
    if (grey < OUTLINE_GREY) {
      px[o] = line[0];
      px[o + 1] = line[1];
      px[o + 2] = line[2];
      continue;
    }
    const tone = (c: number, d: number): number => {
      const flat = c + (grey - c) * desaturate;
      return flat + (d - flat) * darken;
    };
    px[o] = tone(r, line[0]);
    px[o + 1] = tone(g, line[1]);
    px[o + 2] = tone(b, line[2]);
  }
}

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
  readonly peaks: readonly KarstSpriteV7[];
  readonly undergrowth: readonly UndergrowthSpriteV7[];
}

/**
 * Loads and tones the sprites of the look. Null while they load, and for
 * good when a load or a pixel readback fails: the Dinosaur Forest and
 * Mountain cells are then drawn as the default ones, and no undergrowth.
 */
export function createJungleArtV7(input: {
  readonly environment: ChibiForestRasterEnvironmentV7;
  readonly redraw: () => void;
  readonly trees?: readonly JungleTreeAssetV7[];
  readonly peaks?: readonly JunglePeakAssetV7[];
  readonly scenery?: readonly JungleSceneryAssetV7[];
}): { resolve(): JungleArtV7 | null } {
  const { environment } = input;
  const trees = input.trees ?? JUNGLE_TREES_V7;
  const peaks = input.peaks ?? JUNGLE_PEAKS_V7;
  const scenery = input.scenery ?? JUNGLE_SCENERY_V7;
  const all: readonly JungleSpriteAssetV7[] = [...trees, ...peaks, ...scenery];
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
    for (const peak of peaks)
      if (
        !read(peak, (px) =>
          toneJungleKarstV7(
            px,
            peak.width,
            peak.height,
            peak.tier === "massif" || peak.tier === "great",
          ),
        )
      )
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
      peaks: peaks.map((peak) => ({
        key: peak.key,
        w: peak.width,
        h: peak.height,
        tier: peak.tier,
      })),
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
  readonly factionMountain?: string;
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
  under:
    | ((
        wx: number,
        wy: number,
      ) => readonly [number, number, number, number] | null)
    | undefined,
  floor: ((wx: number, wy: number) => number) | undefined,
  floorRgb: readonly [number, number, number],
): CrowdCellV7 {
  const C = CROWD_CELL_V7;
  let body: CanvasImageSource | null | undefined;
  let band: CanvasImageSource | null | undefined;
  let shade: CanvasImageSource | null | undefined;
  const surface = (
    rect: { x: number; y: number; width: number; height: number },
    paint?: (
      wx: number,
      wy: number,
    ) => readonly [number, number, number, number] | null,
  ): CanvasImageSource | null => {
    const over = spritesOverV7(sprites, rect);
    if (over.length === 0 && paint === undefined) return null;
    return art.environment.createSurface(
      composeCrowdV7(rect, over, art.images, paint),
      rect.width,
      rect.height,
    );
  };
  return {
    at,
    up,
    body() {
      if (body === undefined)
        body = surface(
          { x: at.x * C, y: at.y * C, width: C, height: C },
          under,
        );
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

/** The region of a faction's crowd among a plan's entries. */
function regionOf(
  entries: readonly JunglePlanEntryV7[],
  member: (entry: JunglePlanEntryV7) => boolean,
  subject: string,
  sparseKinds: ReadonlySet<string>,
): CrowdRegionV7 & { readonly glades: ReadonlySet<string> } {
  const cells = new Set<string>();
  for (const entry of entries)
    if (
      entry.kind === "TERRAIN" &&
      entry.artSubject === subject &&
      member(entry)
    )
      cells.add(key(entry.at.x, entry.at.y));
  const sparse = new Set<string>();
  const glades = new Set<string>();
  for (const entry of entries) {
    const at = key(entry.at.x, entry.at.y);
    if (!cells.has(at)) continue;
    if (sparseKinds.has(entry.kind)) sparse.add(at);
    else if (entry.kind === "RESOURCE") glades.add(at);
  }
  return { cells, sparse, glades };
}

const canopyCache = new WeakMap<
  JungleArtV7,
  PlacementCache<ReadonlyMap<string, ChibiForestCellV7>>
>();
const karstCache = new WeakMap<
  JungleArtV7,
  PlacementCache<ReadonlyMap<string, ChibiMassifCellV7>>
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
  const region = regionOf(
    entries,
    (entry) => entry.factionForest === JUNGLE_FACTION_V7,
    "TERRAIN:FOREST",
    FEATURE_KINDS,
  );
  if (region.cells.size === 0) return new Map();
  return cacheOf(canopyCache, art).get(
    signatureOf(region.cells, region.sparse, region.glades),
    () => {
      const near = nearCells(placeJungleCanopyV7(region, art.species));
      const result = new Map<string, ChibiForestCellV7>();
      for (const at of region.cells) {
        const [x = 0, y = 0] = at.split(",").map(Number);
        const crowd = crowdCell(
          art,
          { x, y },
          near(x, y),
          JUNGLE_CANOPY_V7.cap,
          !region.cells.has(key(x, y - 1)),
          undefined,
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

/** The karst cells of the Dinosaur Mountains among `entries`, by "x,y". */
export function jungleKarstCellsV7(
  art: JungleArtV7,
  entries: readonly JunglePlanEntryV7[],
): ReadonlyMap<string, ChibiMassifCellV7> {
  const region = regionOf(
    entries,
    (entry) => entry.factionMountain === JUNGLE_FACTION_V7,
    "TERRAIN:MOUNTAIN",
    new Set([...FEATURE_KINDS, "RESOURCE"]),
  );
  if (region.cells.size === 0) return new Map();
  return cacheOf(karstCache, art).get(
    signatureOf(region.cells, region.sparse),
    () => {
      const near = nearCells(placeJungleKarstV7(region, art.peaks));
      const [r, g, b] = JUNGLE_KARST_V7.underRgb;
      const result = new Map<string, ChibiMassifCellV7>();
      for (const at of region.cells) {
        const [x = 0, y = 0] = at.split(",").map(Number);
        const crowd = crowdCell(
          art,
          { x, y },
          near(x, y),
          JUNGLE_KARST_V7.cap,
          !region.cells.has(key(x, y - 1)),
          (wx, wy) => {
            const alpha = karstUnderV7(region, (wx >> 1) << 1, (wy >> 1) << 1);
            return alpha <= 0 ? null : [r, g, b, Math.round(alpha * 255)];
          },
          undefined,
          [0, 0, 0],
        );
        result.set(at, { mined: null, bodies: [], band: null, crowd });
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
        crowdCell(
          art,
          { x, y },
          over,
          0,
          false,
          undefined,
          undefined,
          [0, 0, 0],
        ),
      );
    }
    return result;
  });
}

// ------------------------------------------------------- faction mountains

const MOUNTAIN_COMPOSITE = Symbol("faction mountains");

interface CompositeMassifArt extends ChibiMassifArtV7 {
  readonly [MOUNTAIN_COMPOSITE]: {
    cells(
      entries: readonly JunglePlanEntryV7[],
      live: boolean,
    ): ReadonlyMap<string, ChibiMassifCellV7>;
  };
}

/**
 * The massif art of the board with the faction ranges behind it (the
 * Dinosaur karst). `resolve` is null until the default massifs are ready,
 * exactly as the default art is; the karst is drawn once the jungle art is
 * ready, and until then (and for good if it fails) the default massifs.
 * Packing stops at a border: the default massifs never take a Dinosaur
 * Mountain, nor the karst a cell of another territory.
 */
export function createFactionMountainArtV7(input: {
  readonly base: { resolve(): ChibiMassifArtV7 | null };
  readonly jungle: { resolve(): JungleArtV7 | null };
}): { resolve(): ChibiMassifArtV7 | null } {
  let built: { base: ChibiMassifArtV7; art: CompositeMassifArt } | null = null;
  const build = (base: ChibiMassifArtV7): CompositeMassifArt => {
    const byEntries = new WeakMap<
      object,
      {
        readonly ready: boolean;
        readonly cells: ReadonlyMap<string, ChibiMassifCellV7>;
      }
    >();
    return {
      counts: base.counts,
      minedCount: base.minedCount,
      body: (piece) => base.body(piece),
      band: (piece, column) => base.band(piece, column),
      mined: (index) => base.mined(index),
      [MOUNTAIN_COMPOSITE]: {
        cells(entries, live) {
          const jungle = live ? input.jungle.resolve() : null;
          const ready = jungle !== null;
          const cached = byEntries.get(entries);
          if (cached?.ready === ready) return cached.cells;
          const own = (entry: JunglePlanEntryV7): boolean =>
            ready &&
            entry.kind === "TERRAIN" &&
            entry.artSubject === "TERRAIN:MOUNTAIN" &&
            entry.factionMountain === JUNGLE_FACTION_V7;
          const cells = new Map(
            chibiMassifCellsV7(
              entries.filter((entry) => !own(entry)),
              base.counts,
              base.minedCount,
            ),
          );
          if (jungle !== null)
            for (const [at, cell] of jungleKarstCellsV7(jungle, entries))
              cells.set(at, cell);
          byEntries.set(entries, { ready, cells });
          return cells;
        },
      },
    };
  };
  return {
    resolve() {
      const base = input.base.resolve();
      if (base === null) return null;
      if (built?.base !== base) built = { base, art: build(base) };
      return built.art;
    },
  };
}

/**
 * The massif cells of a plan when `art` is the faction mountains' art
 * object, or null when it is any other (the board then packs as it always
 * did). `live` is false in the classic look: every Mountain is the default.
 */
export function factionMountainCellsOfV7(
  entries: readonly JunglePlanEntryV7[],
  art: ChibiMassifArtV7,
  live: boolean,
): ReadonlyMap<string, ChibiMassifCellV7> | null {
  const composite = (art as Partial<CompositeMassifArt>)[MOUNTAIN_COMPOSITE];
  return composite === undefined ? null : composite.cells(entries, live);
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
