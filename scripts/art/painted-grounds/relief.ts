/**
 * Icing with a thickness (bead pulp_wars-w88r), on the kit of paint.ts:
 * folds that follow a bending flow, the depth inside a patch for its thick
 * rounded edge, and light cut into a few flat tones.
 */
import {
  clamp01,
  field,
  hex,
  lambert,
  modulo,
  noiseField,
  read,
  unit,
  type Field,
  type Rgb,
} from "./paint";

/** A direction at every pixel, as unit vectors. */
export interface Flow {
  readonly x: Field;
  readonly y: Field;
}

/** Bilinear lookup on the torus. */
function sample(f: Field, x: number, y: number): number {
  const s = f.size;
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const u = x - x0;
  const v = y - y0;
  const at = (i: number, j: number): number =>
    f.data[modulo(j, s) * s + modulo(i, s)] ?? 0;
  return (
    (at(x0, y0) * (1 - u) + at(x0 + 1, y0) * u) * (1 - v) +
    (at(x0, y0 + 1) * (1 - u) + at(x0 + 1, y0 + 1) * u) * v
  );
}

/**
 * The direction of a spread paste: along the level lines of a slow noise,
 * opened by `twist` radians and pulled toward one `heading` by `drift`. At
 * 0 it only turns in loops; from about 1 it runs on and bends, without a
 * whirl.
 */
export function stirredFlow(
  size: number,
  options: {
    readonly seed: number;
    readonly period: number;
    readonly twist: number;
    readonly drift: number;
    readonly heading: number;
  },
): Flow {
  const potential = noiseField(size, {
    seed: options.seed,
    period: options.period,
    octaves: 2,
    gain: 0.35,
  });
  const x = field(size);
  const y = field(size);
  const cos = Math.cos(options.twist);
  const sin = Math.sin(options.twist);
  // The usual slope of the potential: about 1.6 of its range a lattice cell.
  const scale = size / options.period / 1.6;
  for (let j = 0; j < size; j += 1)
    for (let i = 0; i < size; i += 1) {
      const gx =
        ((read(potential, i + 2, j) - read(potential, i - 2, j)) / 4) * scale;
      const gy =
        ((read(potential, i, j + 2) - read(potential, i, j - 2)) / 4) * scale;
      const vx =
        -gy * cos - gx * sin + options.drift * Math.cos(options.heading);
      const vy =
        gx * cos - gy * sin + options.drift * Math.sin(options.heading);
      const length = Math.hypot(vx, vy) || 1;
      x.data[j * size + i] = vx / length;
      y.data[j * size + i] = vy / length;
    }
  return { x, y };
}

/**
 * How far the ground falls toward the north-east at each pixel of a soft
 * field, 1 straight away from the sun, -1 straight toward it.
 */
export function fallsFromSun(source: Field, soften: number): Field {
  const s = source.size;
  const soft = blur(blur(source, soften), soften);
  const out = field(s);
  for (let y = 0; y < s; y += 1)
    for (let x = 0; x < s; x += 1) {
      const gx = read(soft, x + 1, y) - read(soft, x - 1, y);
      const gy = read(soft, x, y + 1) - read(soft, x, y - 1);
      const length = Math.hypot(gx, gy) || 1;
      out.data[y * s + x] = ((gy - gx) * Math.SQRT1_2) / length;
    }
  return out;
}

/** Mean 0, spread 1. */
function standardise(f: Field): Field {
  let mean = 0;
  for (const v of f.data) mean += v;
  mean /= f.data.length;
  let spread = 0;
  for (const v of f.data) spread += (v - mean) ** 2;
  spread = Math.sqrt(spread / f.data.length) || 1;
  const out = field(f.size);
  for (let i = 0; i < out.data.length; i += 1)
    out.data[i] = ((f.data[i] ?? 0) - mean) / spread;
  return out;
}

/**
 * Folds: `source` averaged `length` px both ways along the flow, so its
 * blobs become long folds that follow it. Mean 0, spread 1.
 */
export function foldsAlong(
  source: Field,
  flow: Flow,
  length: number,
  step = 2,
): Field {
  const s = source.size;
  const out = field(s);
  const steps = Math.max(1, Math.round(length / step));
  for (let y = 0; y < s; y += 1)
    for (let x = 0; x < s; x += 1) {
      let sum = read(source, x, y);
      let weight = 1;
      for (const way of [1, -1]) {
        let px = x;
        let py = y;
        for (let k = 1; k <= steps; k += 1) {
          const vx = read(flow.x, px, py);
          const vy = read(flow.y, px, py);
          px += way * vx * step;
          py += way * vy * step;
          const w = 0.5 + 0.5 * Math.cos((Math.PI * k) / (steps + 1));
          sum += w * read(source, px, py);
          weight += w;
        }
      }
      out.data[y * s + x] = sum / weight;
    }
  return standardise(out);
}

/**
 * Leans the folds over: each point is moved by `lean` px per unit of
 * height toward (dx, dy), so the faces on that side steepen into a lip and
 * the ones behind run out long, as icing does where a knife let go.
 */
export function leanOver(
  height: Field,
  lean: number,
  dx: number,
  dy: number,
): Field {
  const s = height.size;
  const out = field(s);
  for (let y = 0; y < s; y += 1)
    for (let x = 0; x < s; x += 1) {
      let h = height.data[y * s + x] ?? 0;
      for (let k = 0; k < 3; k += 1)
        h = (h + sample(height, x - dx * lean * h, y - dy * lean * h)) / 2;
      out.data[y * s + x] = h;
    }
  return out;
}

/** A box blur of radius r on the torus, rows then columns. */
export function blur(source: Field, r: number): Field {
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

export interface Tones {
  /** Dark to light. */
  readonly tones: readonly string[];
  /** The light (Lambert, less that of level ground) at which each next
   * tone starts: one fewer than the tones. */
  readonly cuts: readonly number[];
}

/** The flat tone for a light value, its edge ragged by `jitter`. */
export function toneOf(
  palette: { readonly tones: readonly Rgb[]; readonly cuts: readonly number[] },
  light: number,
  jitter: number,
  seed: number,
  x: number,
  y: number,
): Rgb {
  const v = light + (unit(seed, x, y, 0x31) - 0.5) * jitter;
  let i = 0;
  while (i < palette.cuts.length && v >= (palette.cuts[i] ?? Infinity)) i += 1;
  return palette.tones[i] ?? [0, 0, 0];
}

export const parsed = (
  t: Tones,
): { readonly tones: readonly Rgb[]; readonly cuts: readonly number[] } => ({
  tones: t.tones.map(hex),
  cuts: t.cuts,
});

/** The light on a height field less the light on level ground. */
export function relativeLight(height: Field, sun: Rgb): Field {
  const light = lambert(height, sun);
  for (let i = 0; i < light.data.length; i += 1)
    light.data[i] = (light.data[i] ?? 0) - sun[2];
  return light;
}

export const smooth = (edge0: number, edge1: number, v: number): number => {
  const t = clamp01((v - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

/**
 * Distance in px to the nearest pixel where `inside` is not `value`, up to
 * `reach` (exact Euclidean: along the rows, then over the
 * rows within reach).
 */
export function distanceInside(
  size: number,
  inside: (o: number) => boolean,
  reach: number,
): Field {
  const out = field(size);
  const big = reach * reach;
  const rows = new Float32Array(size * size);
  // Along rows.
  for (let y = 0; y < size; y += 1) {
    let since = reach;
    for (let x = -reach; x < size; x += 1) {
      since = inside(y * size + modulo(x, size))
        ? Math.min(reach, since + 1)
        : 0;
      if (x >= 0) rows[y * size + x] = since;
    }
    since = reach;
    for (let x = size + reach; x >= 0; x -= 1) {
      since = inside(y * size + modulo(x, size))
        ? Math.min(reach, since + 1)
        : 0;
      if (x < size)
        rows[y * size + x] = Math.min(rows[y * size + x] ?? 0, since);
    }
  }
  for (let y = 0; y < size; y += 1)
    for (let x = 0; x < size; x += 1) {
      let best = big;
      for (let j = -reach; j <= reach; j += 1) {
        const r = rows[modulo(y + j, size) * size + x] ?? 0;
        best = Math.min(best, r * r + j * j);
      }
      out.data[y * size + x] = Math.sqrt(best);
    }
  return out;
}
