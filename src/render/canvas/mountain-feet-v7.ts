import { forestHashV7 } from "./chibi-forest-packing-v7";
import type { GroundIdV7 } from "./faction-grass-v7";

/**
 * Mountain feet (bead pulp_wars-ng3a, docs/art/COMPOSED_TERRAIN.md): the
 * massif pieces and the mined mountain grow out of the ground instead of
 * sitting on it like stickers. Everything is drawn at render time from the
 * pieces' own pixels, in pixel art (stepped tones, no blur):
 *
 * 1. **Contact shadow.** The ground just under each foot is darkened in two
 *    stepped tones, ragged, a row longer on the east (shaded) side. It is
 *    baked into the piece's body raster, under the rock, as translucent
 *    dark pixels, so it darkens whatever ground lies there.
 * 2. **Heavy base.** The bottom rows of rock darken in steps towards the
 *    ground (ambient occlusion where rock meets earth).
 * 3. **Turf and foothills** (per placed piece, by its cell and the ground of
 *    each of its cells): the ground runs up over the lowest rock rows as a
 *    ragged turf with grass blades in the ground's own shade, mid and light
 *    tones (a snow drift on Snow), and a deterministic scatter of tufts,
 *    boulders and scree overlaps the base line, so the line is broken.
 *
 * Nothing is drawn beyond the piece's own footprint, the details stay clear
 * of a Mine's timber, tunnel and ore cart, and everything is drawn in the
 * body pass, under every unit, building and marker. `?mountain-feet=0`
 * draws the mountains as before.
 */

/** The master switch. False draws the mountains exactly as before. */
export const MOUNTAIN_FEET_ENABLED_V7 = true;

/** `?mountain-feet=0` (or `off`, `false`) turns it off, `=1` on. */
export const MOUNTAIN_FEET_PARAMETER_V7 = "mountain-feet";

/** Whether mountain feet are drawn: the switch, unless the query overrides. */
export function mountainFeetEnabledV7(search?: string): boolean {
  const query =
    search ??
    (globalThis as { location?: { search?: string } }).location?.search ??
    "";
  let value: string | null;
  try {
    value = new URLSearchParams(query).get(MOUNTAIN_FEET_PARAMETER_V7);
  } catch {
    value = null;
  }
  if (value === null) return MOUNTAIN_FEET_ENABLED_V7;
  const text = value.trim().toLowerCase();
  if (text === "0" || text === "off" || text === "false") return false;
  if (text === "1" || text === "on" || text === "true") return true;
  return MOUNTAIN_FEET_ENABLED_V7;
}

// ----------------------------------------------------------------- grounds

/** The ground a foot stands on: a faction's, the default, or Snow. */
export type MountainFootGroundV7 = GroundIdV7 | "SNOW";

/**
 * The mean colour of each ground as the board draws it, measured from the
 * ground files (the Dinosaur ground is the jungle floor; the Snow is the
 * Ice Folk overlay's). The foothill tufts are toned from it.
 */
export const MOUNTAIN_FOOT_GROUND_COLOURS_V7: Readonly<
  Record<MountainFootGroundV7, readonly [number, number, number]>
> = {
  NEUTRAL: [0x8b, 0xb9, 0x5e],
  CANDY: [0xa5, 0xda, 0xbd],
  GOBLIN: [0xcc, 0xb8, 0x6f],
  DWARF: [0x84, 0x92, 0x70],
  DINOSAUR: [0x65, 0xa2, 0x5a],
  MARTIAN: [0xb3, 0x6a, 0x45],
  CULT: [0x75, 0x80, 0x5a],
  UNDEAD: [0x79, 0x72, 0x6b],
  // The Snow overlay's wash over the default ground, as drawn.
  SNOW: [0xba, 0xd5, 0xa3],
};

/** Fresh snow: the drifts' light (the Ice Folk palette's snow). */
const SNOW_WHITE: readonly [number, number, number] = [0xf5, 0xf8, 0xfc];

/** The foot ground of a Mountain cell: Snow over a faction's ground. */
export function mountainFootGroundV7(entry: {
  readonly factionGrass?: GroundIdV7;
  readonly snow?: unknown;
}): MountainFootGroundV7 {
  if (entry.snow !== undefined && entry.snow !== null) return "SNOW";
  return entry.factionGrass ?? "NEUTRAL";
}

type Rgb = readonly [number, number, number];

/** Shade, mid and light of a ground, for the tufts at a foot. */
export function mountainFootTonesV7(ground: MountainFootGroundV7): {
  readonly shade: Rgb;
  readonly mid: Rgb;
  readonly light: Rgb;
} {
  const base = MOUNTAIN_FOOT_GROUND_COLOURS_V7[ground];
  const scale = (factors: Rgb): Rgb =>
    [0, 1, 2].map((c) =>
      Math.round((base[c] ?? 0) * (factors[c] ?? 1)),
    ) as unknown as Rgb;
  const towards = (to: Rgb, share: number): Rgb =>
    [0, 1, 2].map((c) =>
      Math.round((base[c] ?? 0) + ((to[c] ?? 0) - (base[c] ?? 0)) * share),
    ) as unknown as Rgb;
  // A drift on Snow is white, shaded blue-grey.
  if (ground === "SNOW")
    return {
      shade: [0xa4, 0xb4, 0xc4],
      mid: [0xd6, 0xe0, 0xe8],
      light: SNOW_WHITE,
    };
  // Shade is cooler than the ground (sky light in the shadow).
  return {
    shade: scale([0.6, 0.66, 0.76]),
    mid: scale([0.8, 0.84, 0.88]),
    light: towards([255, 255, 240], 0.18),
  };
}

// ------------------------------------------------------------------ profile

/** The look's numbers, in master pixels. */
export const MOUNTAIN_FEET_V7 = {
  /**
   * The details raster: this many bottom rows of a footprint, room for the
   * tallest blade over the highest foot.
   */
  detailRows: 44,
  /** A column is a foot (turf, tufts) when its rock ends this low. */
  footReach: 30,
  /** Rock pixels at the bottom of a column, darkened bottom up. */
  occlusion: [0.62, 0.7, 0.8, 0.9] as readonly number[],
  /** The contact shadow: colour, and the alpha of its two steps. */
  shadowColour: [26, 30, 42] as Rgb,
  shadowInner: 0.44,
  shadowOuter: 0.22,
  /** Rows of each step under a foot (the outer one ragged by one row). */
  innerRows: 3,
  outerRows: 3,
  /** The turf over the foot: rows, in clumps of this many columns. */
  turfBase: 4,
  turfClump: 3,
  turfClumpExtra: 3,
  /** Grass blades: per 100 columns, and their extra height range. */
  bladeShare: 35,
  bladeExtra: [2, 5] as readonly [number, number],
  /** A Mine's timber, tunnel and cart keep this many columns clear. */
  keepClear: 3,
} as const;

/**
 * The rock of the restyled set (docs/art/COMPOSED_TERRAIN.md): its slate
 * outline, its two flat greys and a highlight, for the boulders and scree.
 */
export const MOUNTAIN_FOOT_ROCK_V7 = {
  outline: [0x4e, 0x44, 0x46] as Rgb,
  shade: [0x5c, 0x5a, 0x64] as Rgb,
  lit: [0x9d, 0x9c, 0x92] as Rgb,
  highlight: [0xbd, 0xbb, 0xae] as Rgb,
};

/** A rock pixel: the grey rock or its slate outline, not timber or ore. */
export function mountainRockPixelV7(r: number, g: number, b: number): boolean {
  const chroma = Math.max(r, g, b) - Math.min(r, g, b);
  const luma = 0.3 * r + 0.59 * g + 0.11 * b;
  return chroma <= 24 && luma >= 60;
}

/** Where a piece's rock meets the ground, column by column. */
export interface MountainFootProfileV7 {
  readonly width: number;
  /** The footprint row of each column's lowest paint, or -1. */
  readonly lowest: readonly number[];
  /**
   * Whether the column is a foot that takes foothills: its lowest paint is
   * within `footReach` of the bottom, is rock (not a Mine's timber, tunnel
   * or cart), and no such Mine column lies within `keepClear`.
   */
  readonly foot: readonly boolean[];
}

/**
 * The foot of a piece: `pixels` is its whole image (`width` x `height`),
 * whose footprint is the bottom 80 rows.
 */
export function mountainFootProfileV7(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
): MountainFootProfileV7 {
  const top = height - 80;
  const lowest: number[] = [];
  const rocky: boolean[] = [];
  for (let x = 0; x < width; x += 1) {
    let low = -1;
    for (let y = 79; y >= 0; y -= 1)
      if ((pixels[((top + y) * width + x) * 4 + 3] ?? 0) > 0) {
        low = y;
        break;
      }
    lowest.push(low);
    let rock = low >= 0;
    // The lowest four painted pixels must all be rock.
    for (let y = low, seen = 0; rock && y >= 0 && seen < 4; y -= 1) {
      const o = ((top + y) * width + x) * 4;
      if ((pixels[o + 3] ?? 0) === 0) continue;
      seen += 1;
      if (
        !mountainRockPixelV7(
          pixels[o] ?? 0,
          pixels[o + 1] ?? 0,
          pixels[o + 2] ?? 0,
        )
      )
        rock = false;
    }
    rocky.push(rock);
  }
  const { footReach, keepClear } = MOUNTAIN_FEET_V7;
  const foot = lowest.map((low, x) => {
    if (low < 80 - footReach) return false;
    for (let k = -keepClear; k <= keepClear; k += 1) {
      const other = x + k;
      if (other < 0 || other >= width) continue;
      if ((lowest[other] ?? -1) >= 0 && rocky[other] !== true) return false;
    }
    return true;
  });
  return { width, lowest, foot };
}

// ------------------------------------------------------------------ the body

/**
 * A piece's image with its foot grounded: the bottom rock rows darkened in
 * steps, and the stepped contact shadow on the clear pixels under and
 * beside the foot. Only pixels inside the footprint change; rock above the
 * foot and every pixel of a Mine that is not rock stay as they are.
 */
export function groundedMountainPixelsV7(
  pixels: Uint8ClampedArray,
  width: number,
  height: number,
  profile: MountainFootProfileV7 = mountainFootProfileV7(pixels, width, height),
): Uint8ClampedArray {
  const out = new Uint8ClampedArray(pixels);
  const top = height - 80;
  const {
    occlusion,
    shadowColour,
    shadowInner,
    shadowOuter,
    innerRows,
    outerRows,
  } = MOUNTAIN_FEET_V7;
  const at = (x: number, y: number): number => ((top + y) * width + x) * 4;
  // 1. Occlusion: the lowest rock pixels of each column, bottom up.
  for (let x = 0; x < width; x += 1) {
    const low = profile.lowest[x] ?? -1;
    if (low < 0) continue;
    for (let step = 0; step < occlusion.length; step += 1) {
      const y = low - step;
      if (y < 0) break;
      const o = at(x, y);
      if ((out[o + 3] ?? 0) === 0) break;
      if (!mountainRockPixelV7(out[o] ?? 0, out[o + 1] ?? 0, out[o + 2] ?? 0))
        continue;
      const factor = occlusion[step] ?? 1;
      for (let c = 0; c < 3; c += 1)
        out[o + c] = Math.round((out[o + c] ?? 0) * factor);
    }
  }
  // 2. The contact shadow under each column's lowest paint: two stepped
  //    tones, the outer one ragged and a row longer on the east third (the
  //    shaded side). Only clear pixels take it.
  const shade = (x: number, y: number, alpha: number): void => {
    if (y < 0 || y >= 80) return;
    const o = at(x, y);
    if ((out[o + 3] ?? 0) !== 0) return;
    out[o] = shadowColour[0];
    out[o + 1] = shadowColour[1];
    out[o + 2] = shadowColour[2];
    out[o + 3] = Math.round(alpha * 255);
  };
  for (let x = 0; x < width; x += 1) {
    const from = profile.lowest[x] ?? -1;
    if (from < 0) continue;
    const east = x >= (width * 2) / 3 ? 1 : 0;
    const ragged = forestHashV7(x, from, 7, 0x6f) % 2;
    const outer = outerRows + east + ragged - 1;
    for (let k = 1; k <= innerRows; k += 1) shade(x, from + k, shadowInner);
    for (let k = 1; k <= outer; k += 1)
      shade(x, from + innerRows + k, shadowOuter);
  }
  return out;
}

// ---------------------------------------------------------------- foothills

/**
 * Detail stamps, bottom row last. Tufts: d shade, m mid, l light (of the
 * ground). Rocks: o outline, s shade, r lit, h highlight.
 */
const TUFTS: readonly (readonly string[])[] = [
  ["..l..", "l.m.l", "m.m.m", "dmdmd", ".ddd."],
  [".l..", ".m.l", "lmmd", "dddd"],
  ["...l...", ".l.m..l", ".m.m.lm", "lmdmdmd", "dmdmdmd", ".ddddd."],
  ["l..", "m.l", "mlm", "dmd"],
];
const DRIFTS: readonly (readonly string[])[] = [
  ["..lll..", ".llllm.", "lllmmmd", ".mmddd."],
  [".ll.", "llmm", "mmdd"],
  ["...ll...", ".llllmm.", "lllmmmmd", ".ddddd.."],
];
const ROCKS: readonly (readonly string[])[] = [
  [".hr.", "hrrs", "srso"],
  ["..hr..", ".hrrs.", "hrrsss", ".soso."],
  [".hs", "rso"],
];
const PEBBLES: readonly (readonly string[])[] = [["hs"], ["rs"], [".h", "rs"]];

/**
 * The foothills of a piece placed with its west cell at (`x`, `y`): a raster
 * as wide as the piece and `detailRows` tall, drawn over the bottom rows of
 * its footprint after the rock. `grounds` gives the ground of each of its
 * cells, west first. A pure function of its arguments: the same piece on
 * the same cell always draws the same foothills.
 */
export function mountainFootDetailsV7(
  profile: MountainFootProfileV7,
  at: { readonly x: number; readonly y: number },
  grounds: readonly MountainFootGroundV7[],
): Uint8ClampedArray {
  const { width } = profile;
  const rows = MOUNTAIN_FEET_V7.detailRows;
  const offset = 80 - rows;
  const out = new Uint8ClampedArray(width * rows * 4);
  const groundOf = (x: number): MountainFootGroundV7 =>
    grounds[Math.min(grounds.length - 1, Math.floor(x / 80))] ?? "NEUTRAL";
  const put = (x: number, y: number, colour: Rgb): void => {
    const row = y - offset;
    if (x < 0 || x >= width || row < 0 || row >= rows) return;
    const o = (row * width + x) * 4;
    out[o] = colour[0];
    out[o + 1] = colour[1];
    out[o + 2] = colour[2];
    out[o + 3] = 255;
  };
  const hash = (x: number, salt: number): number =>
    forestHashV7(at.x * 97 + x, at.y, salt, 0x7a);
  const footAt = (x: number): number =>
    profile.foot[x] === true ? (profile.lowest[x] ?? -1) : -1;

  // 1. The turf: the ground runs up over the lowest rock rows with a ragged,
  //    bladed top (a drift with a rounded one on Snow), so the rock grows
  //    out of the ground instead of ending on it.
  const { turfBase, turfClump, turfClumpExtra, bladeShare, bladeExtra } =
    MOUNTAIN_FEET_V7;
  for (let x = 0; x < width; x += 1) {
    const low = footAt(x);
    if (low < 0) continue;
    const ground = groundOf(x);
    const snow = ground === "SNOW";
    const tones = mountainFootTonesV7(ground);
    const base = MOUNTAIN_FOOT_GROUND_COLOURS_V7[ground];
    const clump = snow ? turfClump + 2 : turfClump;
    let height =
      turfBase +
      (hash(Math.floor((x + at.x * 7) / clump), 5) % (turfClumpExtra + 1));
    const blade = !snow && hash(x, 6) % 100 < bladeShare;
    if (blade)
      height +=
        bladeExtra[0] + (hash(x, 7) % (bladeExtra[1] - bladeExtra[0] + 1));
    // The turf starts a row under the rock, on the ground itself.
    const bottom = low + 1;
    for (let k = 0; k < height; k += 1) {
      const y = bottom - k;
      const tip = k === height - 1;
      // Scattered darker blades, not a regular dither.
      const shaded = hash(x * 131 + y, 8) % 100 < 34;
      const colour: Rgb = snow
        ? tip
          ? tones.light
          : k <= 1 && shaded
            ? tones.shade
            : tones.mid
        : tip
          ? blade
            ? tones.light
            : (base as Rgb)
          : shaded
            ? tones.shade
            : tones.mid;
      put(x, y, colour);
    }
  }

  // 2. Tufts, rocks and scree along the foot, west to east.
  const rock: Readonly<Record<string, Rgb>> = {
    o: MOUNTAIN_FOOT_ROCK_V7.outline,
    s: MOUNTAIN_FOOT_ROCK_V7.shade,
    r: MOUNTAIN_FOOT_ROCK_V7.lit,
    h: MOUNTAIN_FOOT_ROCK_V7.highlight,
  };
  /** A stamp; a tuft takes the tones of the ground under each column. */
  const stamp = (
    pattern: readonly string[],
    left: number,
    bottom: number,
    tuft: boolean,
  ): void => {
    pattern.forEach((line, index) => {
      const y = bottom - (pattern.length - 1 - index);
      [...line].forEach((mark, dx) => {
        let colour: Rgb | undefined;
        if (tuft) {
          const tones = mountainFootTonesV7(groundOf(left + dx));
          colour =
            mark === "d"
              ? tones.shade
              : mark === "m"
                ? tones.mid
                : mark === "l"
                  ? tones.light
                  : undefined;
        } else colour = rock[mark];
        if (colour !== undefined) put(left + dx, y, colour);
      });
    });
  };
  let x = hash(0, 1) % 5;
  while (x < width) {
    if (footAt(x) < 0) {
      x += 1;
      continue;
    }
    const roll = hash(x, 2) % 100;
    const choice = hash(x, 3);
    const ground = groundOf(x);
    const kind =
      roll < 52 ? "TUFT" : roll < 72 ? "PEBBLE" : roll < 86 ? "ROCK" : "NONE";
    const list =
      kind === "TUFT"
        ? ground === "SNOW"
          ? DRIFTS
          : TUFTS
        : kind === "ROCK"
          ? ROCKS
          : PEBBLES;
    const pattern = list[choice % list.length] ?? [];
    const span = Math.max(...pattern.map((line) => line.length), 1);
    // Every column under the stamp must be a foot (never a Mine's cart).
    let fits = kind !== "NONE";
    let base = -1;
    for (let k = 0; k < span && fits; k += 1) {
      const low = footAt(x + k);
      if (low < 0) fits = false;
      else base = Math.max(base, low);
    }
    if (fits) {
      // Tufts and rocks sit in front of the foot, their tops over the rock;
      // a pebble lies a few rows out on the ground (scree).
      const drop =
        kind === "PEBBLE" ? 2 + (choice % 4) : 1 + ((choice >>> 4) % 2);
      stamp(pattern, x, base + drop, kind === "TUFT");
    }
    x += span + 2 + (hash(x, 4) % 6);
  }
  return out;
}
