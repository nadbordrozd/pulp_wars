/**
 * The Dwarf ground, moss-covered stones (bead pulp_wars-hqck): a bed of
 * moss with grey stones half sunk in it, lit from the south-west
 * (paint.ts).
 *
 * 1. **Moss.** Velvet at board size: flat tones in soft, ragged patches (a
 *    warped noise cut into a ramp of a few greens, the edge between two
 *    tones a scatter, never an ordered dither), over a slow swell that
 *    shades it a little; two slow fields drift it between a yellower and a
 *    greyer green and a lighter and a darker reach, a few cells across.
 *    A few pale flecks are the tips of the moss.
 * 2. **Stones.** Ragged, faceted stones of four sizes, a few with a smaller
 *    stone or two against them, thicker in some reaches; sunk into the moss
 *    so it laps their foot (the moss round a stone a little darker), and the
 *    large ones off the spot of a cell where a unit stands. Each is lit on
 *    its bottom-left faces and shaded on its top-right ones, its top-right
 *    edge its darkest tone; moss grows over the tops of some, from the
 *    north.
 * 3. **Shade.** The swell and the stones cast a short shadow up and to the
 *    right.
 */
import {
  canvas,
  castShadow,
  clamp01,
  field,
  generator,
  hash,
  hex,
  lambert,
  mix,
  modulo,
  noiseField,
  put,
  ramp,
  read,
  scatterMany,
  settleMean,
  stoneHeight,
  sunVector,
  torusDistance,
  unit,
  unitSpotDistance,
  type Raster,
  type Rgb,
  type Spot,
} from "./paint";

export interface MossRecipe {
  readonly size: number;
  readonly seed: number;
  /** The texture's mean colour on the board. */
  readonly target: string;
  /** Moss tones, dark to light: a yellower moss and a greyer one. */
  readonly mossWarm: readonly string[];
  readonly mossCool: readonly string[];
  /** Stone tones, dark to light. */
  readonly stone: readonly string[];
  /** The patches of the moss: noise lattice cells across the texture. */
  readonly patchPeriod: number;
  /** How far the patches move the tone (a share of the ramp). */
  readonly patchContrast: number;
  /** Pale flecks per 1000 px². */
  readonly flecks: number;
  /** Stones per board cell, by size. */
  readonly stones: readonly {
    readonly perCell: number;
    readonly radius: readonly [number, number];
    /** Height of the largest, px. */
    readonly height: number;
    /** Least distance of its rim from the spot where a unit stands, px. */
    readonly clear: number;
    /** The chance it has a smaller stone or two against it. */
    readonly satellites: number;
  }[];
  /** How much of a stone's top the moss covers, about (0 to 1). */
  readonly mossOnStone: number;
  /** The shadow colour multiplier. */
  readonly shadow: Rgb;
}

export const MOSS_RECIPE: MossRecipe = {
  size: 960,
  seed: 0xd3a1,
  target: "#849270",
  mossWarm: ["#5a6b45", "#677a4e", "#748857", "#81955f", "#90a369", "#9fb174"],
  mossCool: ["#5b6650", "#67725a", "#737f64", "#808b6d", "#8d9878", "#9aa483"],
  stone: ["#6a6b64", "#808078", "#95958b", "#a8a89d", "#b8b7ab"],
  patchPeriod: 40,
  patchContrast: 0.28,
  flecks: 2.5,
  stones: [
    {
      perCell: 0.5,
      radius: [9.5, 14.5],
      height: 7,
      clear: 12,
      satellites: 0.6,
    },
    { perCell: 1.2, radius: [5.5, 9], height: 4.8, clear: 8, satellites: 0.4 },
    { perCell: 2, radius: [2.6, 5], height: 3.2, clear: 0, satellites: 0.15 },
    { perCell: 1.2, radius: [1.4, 2.4], height: 2, clear: 0, satellites: 0 },
  ],
  mossOnStone: 0.4,
  shadow: [0.74, 0.78, 0.84],
};

export function paintMoss(recipe: MossRecipe): Raster {
  const S = recipe.size;
  const random = generator(recipe.seed);
  const sun = sunVector((50 * Math.PI) / 180);
  const cells = (S / 80) * (S / 80);

  // ---- slow fields
  const reach = noiseField(S, { seed: recipe.seed + 1, period: 4, octaves: 2 });
  const hue = noiseField(S, { seed: recipe.seed + 2, period: 3, octaves: 2 });
  const gather = noiseField(S, {
    seed: recipe.seed + 3,
    period: 5,
    octaves: 2,
  });
  const swell = noiseField(S, {
    seed: recipe.seed + 4,
    period: 16,
    octaves: 3,
  });
  const growth = noiseField(S, {
    seed: recipe.seed + 5,
    period: 48,
    octaves: 2,
    warp: 5,
    warpPeriod: 24,
  });
  // The moss's own patches.
  const patches = noiseField(S, {
    seed: recipe.seed + 6,
    period: recipe.patchPeriod,
    octaves: 3,
    gain: 0.45,
    warp: 6,
    warpPeriod: Math.round(recipe.patchPeriod / 2),
  });

  const base = field(S);
  for (let i = 0; i < base.data.length; i += 1)
    base.data[i] = (swell.data[i] ?? 0) * 1.6;
  const height = field(S);
  height.data.set(base.data);

  // ---- stones: large, middling and small ones, a few with a smaller
  // stone or two against them, and loose pebbles; thicker in some reaches.
  const stones: { spot: Spot; height: number }[] = [];
  const free = (x: number, y: number, r: number): boolean =>
    !stones.some(
      (s) => torusDistance(S, x, y, s.spot.x, s.spot.y) < s.spot.r + r + 1.2,
    );
  for (const kind of recipe.stones) {
    const spots = scatterMany(
      S,
      random,
      Math.round(kind.perCell * cells),
      () => kind.radius[0] + random() * (kind.radius[1] - kind.radius[0]),
      kind.radius[1],
      2,
      (x, y, r) =>
        random() < 0.25 + 1.1 * read(gather, x, y) ** 2 &&
        (kind.clear === 0 || unitSpotDistance(x, y) > kind.clear + r) &&
        free(x, y, r),
    );
    for (const spot of spots) {
      stones.push({
        spot,
        height: kind.height * (spot.r / kind.radius[1]) ** 0.5,
      });
      // A smaller stone or two against it.
      const satellites =
        random() < kind.satellites ? 1 + Math.floor(random() * 2) : 0;
      for (let k = 0, laid = 0; k < 12 && laid < satellites; k += 1) {
        const r = 1.8 + random() * spot.r * 0.4;
        const angle = random() * Math.PI * 2;
        const distance = spot.r + r + 0.5 + random() * 2;
        const x = modulo(spot.x + Math.cos(angle) * distance, S);
        const y = modulo(spot.y + Math.sin(angle) * distance, S);
        if (r > 3.5 && unitSpotDistance(x, y) < r + 10) continue;
        if (!free(x, y, r)) continue;
        stones.push({ spot: { x, y, r }, height: 1.4 + r * 0.6 });
        laid += 1;
      }
    }
  }

  const stoneId = new Int32Array(S * S).fill(-1);
  const stoneTop = new Float32Array(S * S);
  const stoneNorth = new Float32Array(S * S);
  for (const [id, { spot, height: tall }] of stones.entries()) {
    const stone = stoneHeight(hash(recipe.seed, id, 0x51, 0), spot.r, {
      squash: 0.45,
      height: tall * (0.8 + random() * 0.4),
      facets: 4 + Math.floor(random() * 3),
      ragged: 0.32,
      flat: 0.5 + random() * 0.45,
    });
    const side = stone.half * 2 + 1;
    const cx = Math.round(spot.x);
    const cy = Math.round(spot.y);
    // Sunk into the moss: the moss laps its foot.
    const sink = 0.3 + random() * 0.6;
    for (let j = -stone.half; j <= stone.half; j += 1)
      for (let i = -stone.half; i <= stone.half; i += 1) {
        const h = stone.data[(j + stone.half) * side + (i + stone.half)] ?? 0;
        if (h <= sink + 0.15) continue;
        const o = modulo(cy + j, S) * S + modulo(cx + i, S);
        const top = (base.data[o] ?? 0) + h - sink;
        if (top > (height.data[o] ?? 0)) {
          height.data[o] = top;
          stoneId[o] = id;
          stoneTop[o] = h / tall;
          stoneNorth[o] = -j / Math.max(1, spot.r);
        }
      }
  }

  // ---- light
  const light = lambert(height, sun);
  const shade = castShadow(height, 0.8, 16);
  let flat = 0;
  for (let i = 0; i < light.data.length; i += 1) flat += light.data[i] ?? 0;
  flat /= light.data.length;

  const warm = recipe.mossWarm.map(hex);
  const cool = recipe.mossCool.map(hex);
  const grey = recipe.stone.map(hex);
  const out = canvas(S);
  for (let y = 0; y < S; y += 1)
    for (let x = 0; x < S; x += 1) {
      const o = y * S + x;
      const l = (light.data[o] ?? 0) - flat;
      const r = (reach.data[o] ?? 0) - 0.5;
      const sid = stoneId[o] ?? -1;
      // Moss over a stone's top, from its north side.
      const mossy =
        sid >= 0 &&
        (growth.data[o] ?? 0) * 0.9 +
          (stoneTop[o] ?? 0) * 0.25 +
          (stoneNorth[o] ?? 0) * 0.3 >
          1.1 - recipe.mossOnStone;
      let colour: Rgb;
      if (sid >= 0 && !mossy) {
        // The stone's top-right edge is its darkest tone, like an outline
        // in shade.
        const edge = [
          [1, 0],
          [0, -1],
          [1, -1],
        ].some(
          ([dx = 0, dy = 0]) =>
            (stoneId[modulo(y + dy, S) * S + modulo(x + dx, S)] ?? -1) !== sid,
        );
        const t = clamp01(0.52 + l * 2.4 + r * 0.15);
        colour = edge
          ? (grey[0] ?? [0, 0, 0])
          : ramp(grey, t, 0.25, recipe.seed + 9, x, y);
      } else {
        // Moss: flat tones in patches, a little shaded by the swell; the
        // moss on a stone is lit like the stone, a tone lighter.
        const p = ((patches.data[o] ?? 0) - 0.5) * recipe.patchContrast * 2;
        const t = clamp01(
          0.583 +
            p +
            r * 0.3 +
            l * (sid >= 0 ? 2.4 : 1.2) +
            (sid >= 0 ? 0.12 : 0),
        );
        const yellow = ramp(warm, t, 0.3, recipe.seed + 7, x, y);
        const greyer = ramp(cool, t, 0.3, recipe.seed + 7, x, y);
        // The moss drifts slowly between a greyer and a yellower green.
        colour = mix(greyer, yellow, clamp01((read(hue, x, y) - 0.25) / 0.5));
        // The pale tips of the moss.
        if (sid < 0 && unit(recipe.seed, x, y, 0x66) < recipe.flecks / 1000)
          colour = mix(colour, warm[warm.length - 1] ?? colour, 0.7);
      }
      // The moss against a stone's foot is a little darker.
      if (
        sid < 0 &&
        [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ].some(
          ([dx = 0, dy = 0]) =>
            (stoneId[modulo(y + dy, S) * S + modulo(x + dx, S)] ?? -1) >= 0,
        )
      )
        colour = [colour[0] * 0.86, colour[1] * 0.87, colour[2] * 0.88];
      if ((shade.data[o] ?? 0) > 0)
        colour = [
          colour[0] * recipe.shadow[0],
          colour[1] * recipe.shadow[1],
          colour[2] * recipe.shadow[2],
        ];
      put(out, x, y, colour);
    }
  settleMean(out, hex(recipe.target));
  return out;
}
