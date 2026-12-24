/**
 * The Candy ground, frosting (bead pulp_wars-hqck): mint buttercream spread
 * with a palette knife, painted from a height field lit from the south-west
 * (paint.ts). Calm, like the Snow of bead pulp_wars-0ply.
 *
 * 1. **Swirls.** About thirty long, broad knife strokes (arcs that open into
 *    swirls), each a low rounded swell of icing fading in and out at its
 *    ends, laid one over another and blended into what lies under them;
 *    the field is then softened, so a ridge is a gradient across many
 *    pixels, never a hard line. Lit from the south-west in mint tones close
 *    together, mixed continuously: a trough is a slightly deeper mint, a
 *    lit slope a cream-mint.
 * 2. **Gloss.** Where a broad slope faces the sun squarely the icing shines
 *    a little, fading in and out.
 * 3. **Sprinkles.** A few short sprinkles two pixels thick in pink, yellow,
 *    white, lilac and blue, each lit at its lower-left end with a soft
 *    shadow up and to the right, and a few sugar crystals.
 */
import {
  canvas,
  clamp01,
  field,
  generator,
  get,
  hex,
  lambert,
  mix,
  modulo,
  noiseField,
  put,
  read,
  scatter,
  settleMean,
  sunVector,
  unitSpotDistance,
  type Field,
  type Raster,
  type Rgb,
} from "./paint";

export interface FrostingRecipe {
  readonly size: number;
  readonly seed: number;
  readonly target: string;
  /** Frosting tones, deep to light, mixed continuously. */
  readonly tones: readonly string[];
  /** The gloss. */
  readonly sheen: string;
  /** Knife strokes over the whole texture. */
  readonly strokes: number;
  /** Ridge height, px. */
  readonly ridgeHeight: number;
  /** How far the light moves the tone (a share of the ramp per unit). */
  readonly contrast: number;
  readonly sprinkles: {
    readonly perCell: number;
    readonly colours: readonly string[];
  };
  readonly crystals: number;
}

export const FROSTING_RECIPE: FrostingRecipe = {
  size: 960,
  seed: 0xca4d,
  target: "#a5dabd",
  tones: ["#8fcaac", "#99d2b4", "#a3d9bc", "#addfc3", "#b9e6cb", "#c8edd5"],
  sheen: "#d6f2dc",
  strokes: 32,
  ridgeHeight: 5,
  contrast: 2.6,
  sprinkles: {
    perCell: 5,
    colours: ["#f57fa8", "#f7d34f", "#fffaf2", "#b98ef0", "#79c2f2"],
  },
  crystals: 2,
};

const smooth = (edge0: number, edge1: number, v: number): number => {
  const t = clamp01((v - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

/** A box blur of radius r on the torus, rows then columns. */
function blur(source: Field, r: number): Field {
  const S = source.size;
  const across = field(S);
  for (let y = 0; y < S; y += 1) {
    let sum = 0;
    for (let i = -r; i <= r; i += 1) sum += read(source, i, y);
    for (let x = 0; x < S; x += 1) {
      across.data[y * S + x] = sum / (2 * r + 1);
      sum += read(source, x + r + 1, y) - read(source, x - r, y);
    }
  }
  const out = field(S);
  for (let x = 0; x < S; x += 1) {
    let sum = 0;
    for (let j = -r; j <= r; j += 1) sum += read(across, x, j);
    for (let y = 0; y < S; y += 1) {
      out.data[y * S + x] = sum / (2 * r + 1);
      sum += read(across, x, y + r + 1) - read(across, x, y - r);
    }
  }
  return out;
}

/** The tones mixed continuously at 0..1. */
function blend(tones: readonly Rgb[], t: number): Rgb {
  const at = clamp01(t) * (tones.length - 1);
  const i = Math.min(tones.length - 2, Math.floor(at));
  return mix(tones[i] ?? [0, 0, 0], tones[i + 1] ?? [0, 0, 0], at - i);
}

export function paintFrosting(recipe: FrostingRecipe): Raster {
  const S = recipe.size;
  const random = generator(recipe.seed);
  const sun = sunVector((48 * Math.PI) / 180);
  const swell = noiseField(S, { seed: recipe.seed + 3, period: 6, octaves: 2 });
  const tone = noiseField(S, { seed: recipe.seed + 4, period: 3, octaves: 2 });

  // ---- knife strokes: long, broad arcs of icing, each a low rounded
  // swell, laid one over another.
  const height = field(S);
  for (let i = 0; i < height.data.length; i += 1)
    height.data[i] = (swell.data[i] ?? 0) * 4;
  for (let n = 0; n < recipe.strokes; n += 1) {
    const cx = random() * S;
    const cy = random() * S;
    const R = 130 + random() * 130;
    const width = Math.min(R * 0.55, 60 + random() * 50);
    const start = random() * Math.PI * 2;
    const span = (1.3 + random() * 1.1) * (random() < 0.5 ? 1 : -1);
    // A swirl, not a circle: the radius grows along the stroke.
    const spiral = (random() - 0.2) * 0.9;
    const lift = recipe.ridgeHeight * (0.6 + random() * 0.6);
    const box = Math.ceil(R * (1 + Math.abs(spiral)) + width * 0.4);
    for (let j = -box; j <= box; j += 1)
      for (let i = -box; i <= box; i += 1) {
        let angle = Math.atan2(j, i) - start;
        if (span < 0) angle = -angle;
        angle = modulo(angle, Math.PI * 2);
        const along = angle / Math.abs(span);
        if (along > 1) continue;
        const radius = R * (1 + spiral * (along - 0.5));
        const u = (Math.hypot(i, j) - (radius - width)) / width;
        if (u < 0 || u > 1.3) continue;
        // Across: one rounded swell of icing, highest a little outside
        // the middle; along: it fades in and out at its ends.
        const profile = Math.exp(-(((u - 0.6) / 0.38) ** 2));
        const ends = smooth(0, 0.18, along) * smooth(1, 0.75, along);
        const o =
          modulo(Math.floor(cy + j), S) * S + modulo(Math.floor(cx + i), S);
        const level = (swell.data[o] ?? 0) * 4;
        const h = level + lift * profile;
        // Each stroke blends into the icing under it, never cuts it.
        const cover = 0.75 * smooth(0, 0.35, u) * smooth(1.3, 0.9, u) * ends;
        const was = height.data[o] ?? 0;
        height.data[o] = was + (h - was) * cover;
      }
  }
  // Softened: a ridge is a gradient, never a hard line.
  const soft = blur(blur(height, 3), 3);
  const light = lambert(soft, sun);
  let flat = 0;
  for (let i = 0; i < light.data.length; i += 1) flat += light.data[i] ?? 0;
  flat /= light.data.length;
  // The direction halfway between the sun and the eye, for the gloss.
  const hx = sun[0];
  const hy = sun[1];
  const hz = sun[2] + 1;
  const hl = Math.hypot(hx, hy, hz);

  const tones = recipe.tones.map(hex);
  const sheen = hex(recipe.sheen);
  const out = canvas(S);
  for (let y = 0; y < S; y += 1)
    for (let x = 0; x < S; x += 1) {
      const o = y * S + x;
      const l = (light.data[o] ?? 0) - flat;
      const t =
        0.5 + l * recipe.contrast * 2 + ((tone.data[o] ?? 0) - 0.5) * 0.2;
      let colour = blend(tones, t);
      const dx = (read(soft, x + 1, y) - read(soft, x - 1, y)) / 2;
      const dy = (read(soft, x, y + 1) - read(soft, x, y - 1)) / 2;
      const spec = (-dx * hx - dy * hy + hz) / (Math.hypot(dx, dy, 1) * hl);
      colour = mix(colour, sheen, 0.4 * smooth(0.985, 0.996, spec));
      put(out, x, y, colour);
    }

  // ---- sprinkles
  const cells = (S / 80) * (S / 80);
  const colours = recipe.sprinkles.colours.map(hex);
  const spots = scatter(
    S,
    random,
    Math.round(recipe.sprinkles.perCell * cells),
    () => 3,
    5,
    (x, y) => unitSpotDistance(x, y) > 10 || random() < 0.3,
  );
  // Each sprinkle is two pixels thick, so it still reads where the board
  // draws a cell smaller than 80 px.
  const directions = [
    [1, 0, 0, 1],
    [1, 1, 1, 0],
    [0, 1, 1, 0],
    [1, -1, 1, 0],
  ] as const;
  for (const spot of spots) {
    const base = colours[Math.floor(random() * colours.length)] ?? [
      255, 255, 255,
    ];
    const [dx, dy, tx, ty] = directions[
      Math.floor(random() * directions.length)
    ] ?? [1, 0, 0, 1];
    const length = 3 + Math.floor(random() * 2);
    const x0 = Math.round(spot.x);
    const y0 = Math.round(spot.y);
    const body: [number, number, number][] = [];
    for (let k = 0; k < length; k += 1)
      for (let w = 0; w < 2; w += 1)
        body.push([x0 + dx * k + tx * w, y0 + dy * k + ty * w, k]);
    // The shadow first, one pixel up and to the right of the sprinkle.
    for (const [x, y] of body) {
      const under = get(out, x + 1, y - 1);
      put(out, x + 1, y - 1, [
        under[0] * 0.9,
        under[1] * 0.92,
        under[2] * 0.92,
      ]);
    }
    // The end nearer the sun (down and to the left) is lit, the far one
    // shaded; a sprinkle lying across the light is plain.
    const toward = dy - dx;
    for (const [x, y, k] of body) {
      const end = k === 0 ? -1 : k === length - 1 ? 1 : 0;
      const lit = toward === 0 ? 0 : end * Math.sign(toward);
      const c: Rgb =
        lit > 0
          ? mix(base, [255, 255, 255], 0.45)
          : lit < 0
            ? [base[0] * 0.9, base[1] * 0.88, base[2] * 0.9]
            : base;
      put(out, x, y, c);
    }
  }
  // ---- sugar crystals: single bright pixels with a dimmer one beside
  for (const spot of scatter(
    S,
    random,
    Math.round(recipe.crystals * cells),
    () => 1,
    3,
    () => true,
  )) {
    const x = Math.round(spot.x);
    const y = Math.round(spot.y);
    put(out, x, y, [250, 255, 252]);
    const under = get(out, x + 1, y - 1);
    put(out, x + 1, y - 1, [under[0] * 0.9, under[1] * 0.92, under[2] * 0.92]);
  }
  settleMean(out, hex(recipe.target));
  return out;
}
