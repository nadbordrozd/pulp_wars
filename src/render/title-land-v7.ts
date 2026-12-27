import { COAST_SAND_V7, coastPixelV7 } from "./canvas/coast-sand-v7";
import {
  FACTION_GRASS_SPILL_V7,
  factionGrassReachV7,
  factionGrassSpeckV7,
} from "./canvas/faction-grass-v7";
import { forestHashV7 } from "./canvas/chibi-forest-packing-v7";
import { MOUNTAIN_FOOT_GROUND_COLOURS_V7 } from "./canvas/mountain-feet-v7";
import {
  waterDepthShareV7,
  type WaterBlendStyleV7,
} from "./canvas/water-blend-v7";
import {
  TITLE_LAND_TEXTURES_V7,
  type TitleLandIdV7,
  type TitleSceneV7,
} from "./title-scene-v7";
import { skylineV7 } from "./title-sky-v7";

/**
 * Paints the title scene's land, pixel by pixel, from the board's ground
 * textures (bead pulp_wars-3bfe). The board lays its grounds out in cells;
 * the title scene has round lands, so it takes the board's rules for a
 * border instead of its cells: a ground runs over the next one in 2 px
 * blocks by the board's own waves and specks (faction-grass-v7.ts), the bay
 * has the board's sand and surf (coast-sand-v7.ts) and its shelf of
 * half-deep water (water-blend-v7.ts). The snow gets the same ragged edge.
 */
export interface TitleTextureV7 {
  readonly pixels: Uint8ClampedArray;
  readonly width: number;
  readonly height: number;
  readonly wrapsX?: boolean;
  readonly wrapsY?: boolean;
}

export interface TitleLandInputV7 {
  /** A land without its texture is painted in its mean colour. */
  readonly textures: Readonly<Partial<Record<TitleLandIdV7, TitleTextureV7>>>;
  readonly shallow: TitleTextureV7 | null;
  readonly deep: TitleTextureV7 | null;
  /** Off with the board's coast (`?coast-sand=0`). */
  readonly coastSand: boolean;
  readonly waterBlend: WaterBlendStyleV7;
}

type Rgb = readonly [number, number, number];

const MEAN: Readonly<Record<TitleLandIdV7, Rgb>> = {
  GRASS: MOUNTAIN_FOOT_GROUND_COLOURS_V7.NEUTRAL,
  GRAVE: MOUNTAIN_FOOT_GROUND_COLOURS_V7.UNDEAD,
  SNOW: MOUNTAIN_FOOT_GROUND_COLOURS_V7.SNOW,
  ICING: MOUNTAIN_FOOT_GROUND_COLOURS_V7.CANDY,
  JUNGLE: MOUNTAIN_FOOT_GROUND_COLOURS_V7.DINOSAUR,
  REGOLITH: MOUNTAIN_FOOT_GROUND_COLOURS_V7.MARTIAN,
};
const SHALLOW_MEAN: Rgb = [0x8f, 0xd6, 0xe0];
const DEEP_MEAN: Rgb = [0x3f, 0x7f, 0xb4];
/** The scuffed earth of the front line. */
const EARTH: Rgb = [0x7a, 0x62, 0x47];
/** Half the width of the trampled strip, px. */
export const TITLE_TRAMPLED_V7 = 34;

/** A slow bend, so no border is a straight line or a plain ellipse. */
const bend = (x: number, y: number): number =>
  7 * Math.sin(x / 23 + y / 31 + 0.8) +
  5 * Math.sin(y / 13 - x / 41 + 2.4) +
  3 * Math.sin(x / 9.5 + y / 12 + 4.1);

/** A pixel's place in a texture: repeated, or mirrored where it ends. */
const wrap = (value: number, size: number, wraps: boolean): number => {
  const period = wraps ? size : size * 2;
  const at = ((value % period) + period) % period;
  return at < size ? at : period - 1 - at;
};

/** How far inside a round land a point is, px (negative outside). */
function insideV7(
  patch: {
    readonly cx: number;
    readonly cy: number;
    readonly rx: number;
    readonly ry: number;
  },
  x: number,
  y: number,
): number {
  const nx = (x - patch.cx) / patch.rx;
  const ny = (y - patch.cy) / patch.ry;
  const reach = Math.hypot(nx, ny);
  if (reach === 0) return Math.min(patch.rx, patch.ry);
  // The distance along the gradient of the ellipse.
  const slope = Math.hypot(nx / patch.rx, ny / patch.ry) / reach;
  return Math.max(-999, (1 - reach) / slope);
}

const bayInside = (
  bay: NonNullable<TitleSceneV7["bay"]>,
  x: number,
  y: number,
): number => insideV7(bay, x, y) + 0.7 * bend(x + 60, y + 20);

/** The snow's depth under the horizon at a column. */
const snowDepth = (scene: TitleSceneV7, x: number): number => {
  const { depth, bulge } = scene.snow;
  if (bulge === null) return depth;
  const off = (x - bulge.cx) / 62;
  return depth + (bulge.depth - depth) * Math.exp(-(off ** 4));
};

/** The land at a 2 px block, before the bay. */
export function titleLandAtV7(
  scene: TitleSceneV7,
  bx: number,
  by: number,
): TitleLandIdV7 {
  const spill = factionGrassReachV7(bx, by) - FACTION_GRASS_SPILL_V7.width;
  const wobble = spill + bend(bx, by);
  const speck = factionGrassSpeckV7(bx, by)
    ? FACTION_GRASS_SPILL_V7.speckReach
    : 0;
  if (by - scene.horizon < snowDepth(scene, bx) + wobble * 0.8 + speck)
    return "SNOW";
  for (let index = scene.patches.length - 1; index >= 0; index -= 1) {
    const patch = scene.patches[index];
    if (patch === undefined) continue;
    if (insideV7(patch, bx, by) + wobble + speck > 0) return patch.land;
  }
  const line =
    scene.front +
    16 * Math.sin((by - scene.horizon) / 47 + 0.9) +
    7 * Math.sin((by - scene.horizon) / 19);
  return bx + wobble + speck < line ? "GRASS" : "GRAVE";
}

/** The land as RGBA, clear above the skyline. */
export function titleLandPixelsV7(
  scene: TitleSceneV7,
  input: TitleLandInputV7,
): Uint8ClampedArray {
  const { width, height, horizon, bay } = scene;
  const out = new Uint8ClampedArray(width * height * 4);
  const block = FACTION_GRASS_SPILL_V7.block;
  // The pieces of ground are anchored where their lands lie.
  const originX: Partial<Record<TitleLandIdV7, number>> = {};
  const originY: Partial<Record<TitleLandIdV7, number>> = {
    SNOW: horizon - 28,
  };
  for (const patch of scene.patches) {
    const texture = TITLE_LAND_TEXTURES_V7[patch.land];
    originX[patch.land] = Math.min(
      Math.round(patch.cx - texture.width / 2),
      width - texture.width,
    );
    originY[patch.land] = Math.min(
      Math.round(patch.cy - texture.height / 2),
      height - texture.height,
    );
  }
  const sample = (
    texture: TitleTextureV7,
    x: number,
    y: number,
    at: number,
  ): void => {
    const from =
      (wrap(y, texture.height, texture.wrapsY ?? true) * texture.width +
        wrap(x, texture.width, texture.wrapsX ?? true)) *
      4;
    out[at] = texture.pixels[from] ?? 0;
    out[at + 1] = texture.pixels[from + 1] ?? 0;
    out[at + 2] = texture.pixels[from + 2] ?? 0;
    out[at + 3] = 255;
  };
  const flat = (colour: Rgb, at: number): void => {
    out[at] = colour[0];
    out[at + 1] = colour[1];
    out[at + 2] = colour[2];
    out[at + 3] = 255;
  };
  const tint = (at: number, colour: Rgb, share: number): void => {
    for (let c = 0; c < 3; c += 1)
      out[at + c] = Math.round(
        (out[at + c] ?? 0) * (1 - share) + (colour[c] ?? 0) * share,
      );
  };
  const skyline = Array.from(
    { length: width },
    (_, x) => horizon - skylineV7(x),
  );
  const top = Math.max(0, Math.min(...skyline));
  const columns = Math.ceil(width / block);
  // The lands of the row of blocks above, for the snow's lip.
  let above: TitleLandIdV7[] = [];
  for (let by = Math.floor(top / block) * block; by < height; by += block) {
    const row: TitleLandIdV7[] = [];
    const cy = by + block / 2;
    for (let column = 0; column < columns; column += 1) {
      const bx = column * block;
      const cx = bx + block / 2;
      const land = titleLandAtV7(scene, cx, cy);
      row.push(land);
      const texture = input.textures[land];
      const ox = originX[land] ?? 0;
      const oy = originY[land] ?? horizon;
      // The front line: earth shows through in short scuffs.
      let earth = 0;
      if (land === "GRASS" || land === "GRAVE") {
        const off =
          Math.abs(cx - scene.front - 5 * Math.sin(cy / 15)) /
          TITLE_TRAMPLED_V7;
        if (off < 1) {
          const patch =
            Math.sin(cx / 5.3 + cy / 11) + Math.sin(cy / 3.7 - cx / 9.1);
          const roll = (forestHashV7(cx, cy, 11, 0x31) % 100) / 100;
          if (patch * 0.3 + roll * 0.6 > off * 0.85 - 0.12)
            earth = roll > 0.5 ? 0.78 : 0.58;
        }
      }
      const lip = land !== "SNOW" && above[column] === "SNOW";
      for (let y = by; y < Math.min(height, by + block); y += 1)
        for (let x = bx; x < Math.min(width, bx + block); x += 1) {
          if (y < (skyline[x] ?? 0)) continue;
          const at = (y * width + x) * 4;
          if (texture === undefined) flat(MEAN[land], at);
          else sample(texture, x - ox, y - oy, at);
          if (earth > 0) tint(at, EARTH, earth);
          // The snow lies on the ground: a thin shade under its edge.
          if (lip) tint(at, [0x5b, 0x6c, 0x86], 0.45);
        }
    }
    above = row;
  }
  if (bay === null) return out;
  // The bay, over whatever land it is in.
  const x0 = Math.max(0, Math.floor(bay.cx - bay.rx - 24));
  const y0 = Math.max(horizon, Math.floor(bay.cy - bay.ry - 24));
  const y1 = Math.min(height, Math.ceil(bay.cy + bay.ry + 24));
  for (let y = y0; y < y1; y += 1)
    for (let x = x0; x < width; x += 1) {
      const inside = bayInside(bay, x + 0.5, y + 0.5);
      const at = (y * width + x) * 4;
      if (inside <= 0) {
        const sand = input.coastSand
          ? coastPixelV7("SAND", -inside, x + 0.5, y + 0.5)
          : null;
        if (sand !== null) flat([sand[0], sand[1], sand[2]], at);
        continue;
      }
      if (input.shallow === null) flat(SHALLOW_MEAN, at);
      else sample(input.shallow, x, y, at);
      const shore = 34 - inside;
      const depth =
        input.waterBlend === "OFF"
          ? shore < 0
            ? 1
            : 0
          : waterDepthShareV7(input.waterBlend, shore, x + 0.5, y + 0.5);
      if (depth > 0) {
        const from =
          input.deep === null
            ? -1
            : ((y % input.deep.height) * input.deep.width +
                (x % input.deep.width)) *
              4;
        tint(
          at,
          input.deep === null
            ? DEEP_MEAN
            : [
                input.deep.pixels[from] ?? 0,
                input.deep.pixels[from + 1] ?? 0,
                input.deep.pixels[from + 2] ?? 0,
              ],
          depth,
        );
      }
    }
  return out;
}

/** Frames of the surf's slow wash. */
export const TITLE_SURF_FRAMES_V7 = 4;

export interface TitleSurfV7 {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/** Where the bay's surf lies in the scene, or null without a bay. */
export function titleSurfBoxV7(scene: TitleSceneV7): TitleSurfV7 | null {
  const { bay } = scene;
  if (bay === null) return null;
  const x = Math.max(0, Math.floor(bay.cx - bay.rx - 24));
  const y = Math.max(scene.horizon, Math.floor(bay.cy - bay.ry - 24));
  return {
    x,
    y,
    width: scene.width - x,
    height: Math.min(scene.height, Math.ceil(bay.cy + bay.ry + 24)) - y,
  };
}

/**
 * The board's surf along the bay's shore. The still picture is frame 0; in
 * the others the foam runs up to the sand and back.
 */
export function titleSurfPixelsV7(
  scene: TitleSceneV7,
  box: TitleSurfV7,
  frame: number,
): Uint8ClampedArray {
  const pixels = new Uint8ClampedArray(box.width * box.height * 4);
  const { bay } = scene;
  if (bay === null) return pixels;
  const drift = [0, 0.8, 1.5, 0.8][frame % TITLE_SURF_FRAMES_V7] ?? 0;
  const calm = COAST_SAND_V7.foamBand[0] - 1.6;
  for (let y = 0; y < box.height; y += 1)
    for (let x = 0; x < box.width; x += 1) {
      const wx = box.x + x + 0.5;
      const wy = box.y + y + 0.5;
      const inside = bayInside(bay, wx, wy);
      if (inside <= 0 || inside > 9) continue;
      const colour = coastPixelV7(
        "SURF",
        inside > calm ? Math.max(calm, inside + drift) : inside,
        wx,
        wy,
      );
      if (colour !== null) pixels.set(colour, (y * box.width + x) * 4);
    }
  return pixels;
}
