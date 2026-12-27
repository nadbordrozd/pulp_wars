/**
 * The Candy ground, mint icing with a thickness (bead pulp_wars-w88r,
 * docs/art/TEXTURED_GROUNDS.md), painted from one height field lit from the
 * south-west (paint.ts, relief.ts). It took the place of the airbrushed
 * frosting of bead pulp_wars-hqck, which the user found flat.
 *
 * 1. **Spread icing.** A layer of mint icing with long soft folds about as
 *    broad as a unit's foot, drawn out along a flow that bends slowly over
 *    the texture and runs on from one to the next; in groups, with wide
 *    quiet reaches between them. Each fold leans to the north-east, so its
 *    lit side is broad and its far side a crisp line.
 * 2. **A second coat.** Smears of a slightly lighter mint lie on it. Their
 *    edge is thick, crisp and casts a short shadow only where it faces away
 *    from the sun (the top right); along the flow, at the ends and toward
 *    the sun it thins out and melts into the coat under it, so no smear is
 *    outlined all round.
 * 3. **Flat tones.** The light is cut into five tones a coat, close
 *    together, the edges between them crisp and a little ragged.
 * 4. **Sprinkles.** A few, in loose spills, two pixels thick with a lit end;
 *    none where a unit stands.
 */
import {
  canvas,
  castShadow,
  clamp01,
  field,
  generator,
  get,
  hex,
  mix,
  noiseField,
  put,
  quantile,
  read,
  scatter,
  settleMean,
  sunVector,
  unitSpotDistance,
  type Field,
  type Raster,
  type Rgb,
} from "./paint";
import {
  blur,
  distanceInside,
  fallsFromSun,
  foldsAlong,
  leanOver,
  parsed,
  relativeLight,
  smooth,
  stirredFlow,
  toneOf,
  type Flow,
  type Tones,
} from "./relief";

/** The folds of a coat of icing. */
export interface FoldRecipe {
  /** Noise cells across the texture: size / grain is a fold's breadth. */
  readonly grain: number;
  /** How far a fold is drawn out each way along the flow, px. */
  readonly length: number;
  /** Height, px. */
  readonly lift: number;
  /** How far a fold leans to the north-east, px per px of height. */
  readonly lean: number;
  /** The share of the ground with hardly a fold, and with full ones. */
  readonly quiet: number;
  readonly full: number;
  /** What is left of the folds in the quiet reaches, 0 to 1. */
  readonly rest: number;
}

export interface FrostingRecipe {
  readonly size: number;
  readonly seed: number;
  /** The texture's mean colour on the board. */
  readonly target: string;
  readonly flow: {
    readonly period: number;
    readonly twist: number;
    readonly drift: number;
    readonly heading: number;
  };
  readonly under: Tones & { readonly folds: FoldRecipe };
  readonly coat: Tones & {
    readonly folds: FoldRecipe;
    /** The share of the ground it covers. */
    readonly share: number;
    readonly grain: number;
    readonly length: number;
    /** Its height over the coat under it, px. */
    readonly thickness: number;
    /** The breadth of its edge where that faces away from the sun, px. */
    readonly edge: number;
    /** Everywhere else it thins out over this far, px. */
    readonly melt: number;
    /** How squarely an edge must face away from the sun (0 to 1) to begin
     * to be crisp, and to be so entirely. */
    readonly crisp: readonly [number, number];
  };
  /** How far a slow field moves the light over a few cells. */
  readonly drift: number;
  /** The shadow colour multiplier. */
  readonly shadow: Rgb;
  readonly sprinkles: {
    readonly perCell: number;
    readonly colours: readonly string[];
    /** Least distance from the spot where a unit stands, px. */
    readonly clear: number;
  };
}

/** Light above which each next tone starts. */
const CUTS = [-0.3, -0.1, 0.09, 0.2] as const;

export const FROSTING_RECIPE: FrostingRecipe = {
  size: 960,
  seed: 45,
  target: "#a5dabd",
  flow: { period: 5, twist: 0.3, drift: 1.15, heading: 0.35 },
  under: {
    tones: ["#79bb9b", "#8dcaab", "#9cd5b7", "#abdfc3", "#c1edd4"],
    cuts: CUTS,
    folds: {
      grain: 72,
      length: 56,
      lift: 2,
      lean: 0.8,
      quiet: 0.42,
      full: 0.88,
      rest: 0.2,
    },
  },
  coat: {
    tones: ["#82c2a2", "#9ad4b6", "#aee1c6", "#c0ecd4", "#e0faea"],
    cuts: CUTS,
    share: 0.48,
    grain: 17,
    length: 60,
    thickness: 3.8,
    edge: 4.5,
    melt: 20,
    crisp: [0.3, 0.85],
    folds: {
      grain: 64,
      length: 52,
      lift: 1.8,
      lean: 0.8,
      quiet: 0.42,
      full: 0.88,
      rest: 0.2,
    },
  },
  drift: 0.08,
  shadow: [0.8, 0.86, 0.87],
  sprinkles: {
    perCell: 1.2,
    colours: ["#f57fa8", "#f7d34f", "#fffaf2", "#b98ef0", "#79c2f2"],
    clear: 22,
  },
};

function foldHeight(
  size: number,
  seed: number,
  folds: FoldRecipe,
  flow: Flow,
): Field {
  const long = foldsAlong(
    noiseField(size, { seed, period: folds.grain, octaves: 2, gain: 0.3 }),
    flow,
    folds.length,
  );
  const reach = noiseField(size, { seed: seed + 5, period: 7, octaves: 2 });
  const low = quantile(reach, folds.quiet);
  const high = quantile(reach, folds.full);
  const height = field(size);
  for (let i = 0; i < height.data.length; i += 1)
    height.data[i] =
      Math.tanh((long.data[i] ?? 0) * 0.8) *
      folds.lift *
      (folds.rest + (1 - folds.rest) * smooth(low, high, reach.data[i] ?? 0));
  return leanOver(height, folds.lean, 0.7, -0.7);
}

export function paintFrosting(recipe: FrostingRecipe): Raster {
  const S = recipe.size;
  const flow = stirredFlow(S, { seed: recipe.seed, ...recipe.flow });
  const { under, coat } = recipe;

  // ---- the coat underneath
  const height = foldHeight(S, recipe.seed + 20, under.folds, flow);

  // ---- the second coat, level over the folds under it
  const lie = foldsAlong(
    noiseField(S, {
      seed: recipe.seed + 50,
      period: coat.grain,
      octaves: 3,
      gain: 0.4,
      warp: 8,
      warpPeriod: coat.grain * 2,
    }),
    flow,
    coat.length,
  );
  const cut = quantile(lie, 1 - coat.share);
  const covered = (o: number): boolean => (lie.data[o] ?? 0) > cut;
  const reach = Math.ceil(Math.max(coat.edge, coat.melt)) + 1;
  const depth = distanceInside(S, covered, reach);
  // Crisp only where the edge faces away from the sun; it fades out along
  // the flow and at the ends of a smear, so none is outlined all round.
  const facing = fallsFromSun(lie, 3);
  for (let i = 0; i < facing.data.length; i += 1)
    facing.data[i] = smooth(...coat.crisp, facing.data[i] ?? 0);
  const crisp = blur(facing, 4);
  const top = foldHeight(S, recipe.seed + 60, coat.folds, flow);
  const level = blur(height, 4);
  // How much of the second coat's colour a pixel has, in flat steps.
  const share = field(S);
  for (let i = 0; i < height.data.length; i += 1) {
    if (!covered(i)) continue;
    const d = depth.data[i] ?? 0;
    const c = crisp.data[i] ?? 0;
    const t = clamp01(d / coat.edge);
    const steep = Math.sqrt(1 - (1 - t) ** 2);
    const wedge = smooth(0, coat.melt, d);
    const cover = c * steep + (1 - c) * wedge;
    height.data[i] =
      (height.data[i] ?? 0) * (1 - cover) +
      (level.data[i] ?? 0) * cover +
      coat.thickness * cover +
      (top.data[i] ?? 0) * (c * t + (1 - c) * wedge);
    share.data[i] = c > 0.5 ? 1 : wedge;
  }

  // ---- light. The lip of an edge steps with the pixels: eased over one
  // pixel each way, so it is a line and not a row of beads.
  const eased = blur(height, 1);
  const light = relativeLight(eased, sunVector((48 * Math.PI) / 180));
  const shade = castShadow(eased, 0.95, 16);
  const slow = noiseField(S, { seed: recipe.seed + 11, period: 4, octaves: 2 });
  // The coats' tones, and the flat steps between them where one melts.
  const ends = [parsed(under).tones, parsed(coat).tones] as const;
  const ramps = [0, 1, 2, 3].map((step) => ({
    cuts: under.cuts,
    tones: ends[0].map((tone, k) => mix(tone, ends[1][k] ?? tone, step / 3)),
  }));
  const rampOf = (coated: number): Parameters<typeof toneOf>[0] =>
    ramps[Math.round(coated * 3)] ?? parsed(under);
  const out = canvas(S);
  for (let y = 0; y < S; y += 1)
    for (let x = 0; x < S; x += 1) {
      const i = y * S + x;
      const l =
        (light.data[i] ?? 0) + ((slow.data[i] ?? 0) - 0.5) * recipe.drift;
      const tone = toneOf(
        rampOf(share.data[i] ?? 0),
        l,
        0.016,
        recipe.seed,
        x,
        y,
      );
      // A face turned from the sun is dark already: no shadow twice.
      put(
        out,
        x,
        y,
        (shade.data[i] ?? 0) > 0 && l > -0.24
          ? shaded(tone, recipe.shadow)
          : tone,
      );
    }
  layDownSprinkles(out, recipe);
  settleMean(out, hex(recipe.target));
  return out;
}

const shaded = (c: Rgb, shadow: Rgb): Rgb => [
  c[0] * shadow[0],
  c[1] * shadow[1],
  c[2] * shadow[2],
];

function layDownSprinkles(out: Raster, recipe: FrostingRecipe): void {
  const S = recipe.size;
  const { perCell, colours, clear } = recipe.sprinkles;
  const random = generator(recipe.seed);
  const paints = colours.map(hex);
  // In loose spills, not an even confetti.
  const spill = noiseField(S, {
    seed: recipe.seed + 70,
    period: 8,
    octaves: 2,
  });
  const spots = scatter(
    S,
    random,
    Math.round(perCell * (S / 80) ** 2),
    () => 3,
    2,
    (x, y) => read(spill, x, y) > 0.55 && unitSpotDistance(x, y) > clear,
  );
  // Along (dx, dy), two pixels thick toward (tx, ty).
  const directions = [
    [1, 0, 0, 1],
    [1, 1, 1, 0],
    [0, 1, 1, 0],
    [1, -1, 1, 0],
  ] as const;
  for (const spot of spots) {
    const base = paints[Math.floor(random() * paints.length)] ?? [
      255, 255, 255,
    ];
    const [dx, dy, tx, ty] = directions[
      Math.floor(random() * directions.length)
    ] ?? [1, 0, 0, 1];
    const body: [number, number, number][] = [];
    for (let k = 0; k < 4; k += 1)
      for (let w = 0; w < 2; w += 1)
        body.push([
          Math.round(spot.x) + dx * k + tx * w,
          Math.round(spot.y) + dy * k + ty * w,
          k,
        ]);
    for (const [x, y] of body)
      put(out, x + 1, y - 1, shaded(get(out, x + 1, y - 1), recipe.shadow));
    // The end nearer the sun (down and to the left) is lit, the far one
    // shaded; a sprinkle lying across the light is plain.
    const toward = Math.sign(dy - dx);
    for (const [x, y, k] of body) {
      const end = k === 0 ? -1 : k === 3 ? 1 : 0;
      const lit = end * toward;
      put(
        out,
        x,
        y,
        lit > 0
          ? mix(base, [255, 255, 255], 0.45)
          : lit < 0
            ? mix(base, [90, 40, 70], 0.18)
            : base,
      );
    }
  }
}
