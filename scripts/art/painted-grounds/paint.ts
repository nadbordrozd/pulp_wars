/**
 * The painting kit of the painted grounds (bead pulp_wars-hqck,
 * docs/art/TEXTURED_GROUNDS.md): everything a ground of
 * scripts/art/painted-grounds.ts is made of, on a torus, so every texture
 * wraps.
 *
 * - **Noise** is gradient noise on a lattice whose period divides the
 *   texture, summed over octaves. Nothing is an ordered dither: where a
 *   pixel has to choose between two tones the choice is jittered by a hash
 *   of the pixel, so no row or column pattern can appear (the vertical
 *   lines of the old moss came from a 4 px ordered dither in its PixelLab
 *   field, which the quilt copied block by block).
 * - **Light** comes from the south-west and above (docs/art/ART_DIRECTION.md
 *   "Light"): a height field is shaded by its normal, so a face turned to
 *   the bottom left is lit and one turned to the top right is in shade, and
 *   a cast shadow falls up and to the right, short.
 */

export interface Raster {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8Array;
}

export type Rgb = readonly [number, number, number];

/** A scalar field over the torus. */
export interface Field {
  readonly size: number;
  readonly data: Float32Array;
}

export const modulo = (value: number, by: number): number =>
  ((value % by) + by) % by;

/** `modulo` for a whole number less than one `by` outside 0..by. */
export const wrap = (value: number, by: number): number =>
  value < 0 ? value + by : value >= by ? value - by : value;

export const clamp01 = (value: number): number =>
  Math.max(0, Math.min(1, value));

export function field(size: number): Field {
  return { size, data: new Float32Array(size * size) };
}

export const read = (f: Field, x: number, y: number): number =>
  f.data[
    modulo(Math.round(y), f.size) * f.size + modulo(Math.round(x), f.size)
  ] ?? 0;

/** A 32-bit hash of four integers. */
export function hash(a: number, b: number, c: number, d: number): number {
  let h =
    Math.imul(a | 0, 0x9e3779b1) ^
    Math.imul(b | 0, 0x85ebca6b) ^
    Math.imul(c | 0, 0xc2b2ae35) ^
    Math.imul(d | 0, 0x27d4eb2f);
  h ^= h >>> 15;
  h = Math.imul(h, 0x2c1b3c6d);
  h ^= h >>> 12;
  h = Math.imul(h, 0x297a2d39);
  h ^= h >>> 15;
  return h >>> 0;
}

/** A hash as a number in [0, 1). */
export const unit = (a: number, b: number, c: number, d: number): number =>
  hash(a, b, c, d) / 0x1_0000_0000;

/** A small seeded generator (mulberry32). */
export function generator(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 0x1_0000_0000;
  };
}

// ---------------------------------------------------------------- noise

const fade = (t: number): number => t * t * t * (t * (t * 6 - 15) + 10);

/** The gradients of a noise: a unit vector at each of its lattice points. */
interface Lattice {
  readonly period: number;
  readonly cos: Float64Array;
  readonly sin: Float64Array;
}

function lattice(period: number, seed: number): Lattice {
  if (!Number.isInteger(period))
    throw new Error(`a noise of ${period} lattice cells does not wrap`);
  const cos = new Float64Array(period * period);
  const sin = new Float64Array(period * period);
  for (let j = 0; j < period; j += 1)
    for (let i = 0; i < period; i += 1) {
      const angle = unit(seed, i, j, 0x6e) * Math.PI * 2;
      cos[j * period + i] = Math.cos(angle);
      sin[j * period + i] = Math.sin(angle);
    }
  return { period, cos, sin };
}

/**
 * Gradient noise of `period` lattice cells across the texture, about -1
 * to 1, wrapping with it.
 */
function gradientNoise(
  size: number,
  { period, cos, sin }: Lattice,
  x: number,
  y: number,
): number {
  const u = (x / size) * period;
  const v = (y / size) * period;
  const i0 = Math.floor(u);
  const j0 = Math.floor(v);
  const u0 = u - i0;
  const v0 = v - j0;
  const u1 = u - (i0 + 1);
  const v1 = v - (j0 + 1);
  const left = modulo(i0, period);
  const right = wrap(left + 1, period);
  const top = modulo(j0, period) * period;
  const bottom = wrap(top + period, period * period);
  const a = (cos[top + left] ?? 0) * u0 + (sin[top + left] ?? 0) * v0;
  const b = (cos[top + right] ?? 0) * u1 + (sin[top + right] ?? 0) * v0;
  const c = (cos[bottom + left] ?? 0) * u0 + (sin[bottom + left] ?? 0) * v1;
  const d = (cos[bottom + right] ?? 0) * u1 + (sin[bottom + right] ?? 0) * v1;
  const su = fade(u0);
  const sv = fade(v0);
  return (a + (b - a) * su + (c - a) * sv + (a - b - c + d) * su * sv) * 1.6;
}

/**
 * Fractal noise: `octaves` layers from `period` lattice cells up, each
 * twice as fine and `gain` as strong. Normalised to 0..1 over the texture.
 */
export function noiseField(
  size: number,
  options: {
    readonly seed: number;
    readonly period: number;
    readonly octaves?: number;
    readonly gain?: number;
    /** Domain warp: px the lookup is pushed by a second noise. */
    readonly warp?: number;
    readonly warpPeriod?: number;
    /** Each octave as 1 - |n|: rounded humps with creases between. */
    readonly billow?: boolean;
  },
): Field {
  const out = field(size);
  const octaves = options.octaves ?? 3;
  const gain = options.gain ?? 0.5;
  const warp = options.warp ?? 0;
  const warpPeriod = options.warpPeriod ?? options.period;
  const layers = Array.from({ length: octaves }, (_, o) =>
    lattice(options.period * 2 ** o, options.seed + o * 17),
  );
  const warps =
    warp > 0
      ? ([
          lattice(warpPeriod, options.seed + 101),
          lattice(warpPeriod, options.seed + 202),
        ] as const)
      : null;
  let low = Infinity;
  let high = -Infinity;
  for (let y = 0; y < size; y += 1)
    for (let x = 0; x < size; x += 1) {
      let wx = x;
      let wy = y;
      if (warps !== null) {
        wx += warp * gradientNoise(size, warps[0], x, y);
        wy += warp * gradientNoise(size, warps[1], x, y);
      }
      let sum = 0;
      let amplitude = 1;
      for (const layer of layers) {
        const n = gradientNoise(size, layer, wx, wy);
        sum += amplitude * (options.billow === true ? 1 - Math.abs(n) : n);
        amplitude *= gain;
      }
      out.data[y * size + x] = sum;
      low = Math.min(low, sum);
      high = Math.max(high, sum);
    }
  for (let i = 0; i < out.data.length; i += 1)
    out.data[i] = ((out.data[i] ?? 0) - low) / (high - low);
  return out;
}

/** For each share, the value of `f` below which that share of it lies. */
export function quantiles<const T extends readonly number[]>(
  f: Field,
  shares: T,
): { [K in keyof T]: number } {
  const sorted = Float32Array.from(f.data).sort();
  return shares.map(
    (share) =>
      sorted[Math.min(sorted.length - 1, Math.floor(share * sorted.length))] ??
      0,
  ) as { [K in keyof T]: number };
}

// ---------------------------------------------------------------- light

/** Toward the sun: left and down the screen (south-west), and up. */
export function sunVector(elevation: number): Rgb {
  const x = -Math.SQRT1_2;
  const y = Math.SQRT1_2;
  const z = Math.tan(elevation);
  const length = Math.hypot(x, y, z);
  return [x / length, y / length, z / length];
}

/** How much a height field faces the sun, by pixel: -1 to 1. */
export function lambert(height: Field, sun: Rgb): Field {
  const out = field(height.size);
  const s = height.size;
  const { data } = height;
  for (let y = 0; y < s; y += 1) {
    const row = y * s;
    const above = wrap(y - 1, s) * s;
    const below = wrap(y + 1, s) * s;
    for (let x = 0; x < s; x += 1) {
      const dx =
        ((data[row + wrap(x + 1, s)] ?? 0) -
          (data[row + wrap(x - 1, s)] ?? 0)) /
        2;
      const dy = ((data[below + x] ?? 0) - (data[above + x] ?? 0)) / 2;
      const length = Math.hypot(dx, dy, 1);
      out.data[row + x] = (-dx * sun[0] - dy * sun[1] + sun[2]) / length;
    }
  }
  return out;
}

/**
 * Cast shadow: 1 where the sun is hidden by higher ground toward it (down
 * and to the left), else 0. `slope` is the sun's rise per px along the
 * ray; the higher it is, the shorter the shadows.
 */
export function castShadow(height: Field, slope: number, reach = 24): Field {
  const out = field(height.size);
  const s = height.size;
  const step = Math.SQRT1_2;
  // The column and the row each step of the ray meets, by where it starts.
  const columns = new Int32Array((reach + 1) * s);
  const rows = new Int32Array((reach + 1) * s);
  for (let k = 1; k <= reach; k += 1)
    for (let i = 0; i < s; i += 1) {
      const along = k * step;
      // Toward the sun: x down, y up the screen's south (y grows down).
      columns[k * s + i] = modulo(Math.round(i - along), s);
      rows[k * s + i] = modulo(Math.round(i + along), s) * s;
    }
  for (let y = 0; y < s; y += 1)
    for (let x = 0; x < s; x += 1) {
      const h0 = height.data[y * s + x] ?? 0;
      for (let k = 1; k <= reach; k += 1) {
        const o = (rows[k * s + y] ?? 0) + (columns[k * s + x] ?? 0);
        if ((height.data[o] ?? 0) > h0 + k * slope) {
          out.data[y * s + x] = 1;
          break;
        }
      }
    }
  return out;
}

// ---------------------------------------------------------------- colour

export function hex(colour: string): Rgb {
  return [1, 3, 5].map((at) =>
    Number.parseInt(colour.slice(at, at + 2), 16),
  ) as unknown as Rgb;
}

export const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

/**
 * A tone of a ramp (dark to light) for a value in 0..1. The step is
 * jittered by `jitter` of a step from a hash of the pixel, so the edge
 * between two tones is a ragged scatter, never a regular pattern.
 */
export function ramp(
  tones: readonly Rgb[],
  value: number,
  jitter: number,
  seed: number,
  x: number,
  y: number,
): Rgb {
  const n = tones.length;
  const j = (unit(seed, x, y, 0x7a) - 0.5) * jitter;
  const index = Math.max(0, Math.min(n - 1, Math.floor(value * n + j)));
  return tones[index] ?? [0, 0, 0];
}

export function canvas(size: number): Raster {
  const data = new Uint8Array(size * size * 4);
  for (let i = 3; i < data.length; i += 4) data[i] = 255;
  return { width: size, height: size, data };
}

export function put(raster: Raster, x: number, y: number, rgb: Rgb): void {
  const o = offset(raster, x, y);
  raster.data[o] = Math.max(0, Math.min(255, Math.round(rgb[0])));
  raster.data[o + 1] = Math.max(0, Math.min(255, Math.round(rgb[1])));
  raster.data[o + 2] = Math.max(0, Math.min(255, Math.round(rgb[2])));
  raster.data[o + 3] = 255;
}

/** The byte offset of pixel (x, y), rounded to a whole pixel, on the torus. */
function offset(raster: Raster, x: number, y: number): number {
  return (
    (modulo(Math.round(y), raster.height) * raster.width +
      modulo(Math.round(x), raster.width)) *
    4
  );
}

export function get(raster: Raster, x: number, y: number): Rgb {
  const o = offset(raster, x, y);
  return [
    raster.data[o] ?? 0,
    raster.data[o + 1] ?? 0,
    raster.data[o + 2] ?? 0,
  ];
}

/** Shift the mean colour of a texture to `target`, keeping its spread. */
export function settleMean(raster: Raster, target: Rgb): void {
  const sum = [0, 0, 0];
  const n = raster.width * raster.height;
  for (let i = 0; i < n; i += 1)
    for (let c = 0; c < 3; c += 1)
      sum[c] = (sum[c] ?? 0) + (raster.data[i * 4 + c] ?? 0);
  const shift = [0, 1, 2].map((c) => (target[c] ?? 0) - (sum[c] ?? 0) / n);
  for (let i = 0; i < n; i += 1)
    for (let c = 0; c < 3; c += 1) {
      const o = i * 4 + c;
      raster.data[o] = Math.max(
        0,
        Math.min(255, Math.round((raster.data[o] ?? 0) + (shift[c] ?? 0))),
      );
    }
}

// ---------------------------------------------------------------- placing

export interface Spot {
  readonly x: number;
  readonly y: number;
  readonly r: number;
}

/** Torus distance. */
export function torusDistance(
  size: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): number {
  const dx = Math.abs(ax - bx);
  const dy = Math.abs(ay - by);
  return Math.hypot(Math.min(dx, size - dx), Math.min(dy, size - dy));
}

/**
 * Darts on the torus: `count` spots of radius from `radius()`, each at
 * least `gap` px from every other's edge, accepted with probability
 * `accept(x, y)`.
 */
export function scatter(
  size: number,
  random: () => number,
  count: number,
  radius: () => number,
  gap: number,
  accept: (x: number, y: number, r: number) => boolean,
  avoid: readonly Spot[] = [],
): Spot[] {
  const out: Spot[] = [];
  for (
    let attempt = 0;
    attempt < count * 200 && out.length < count;
    attempt += 1
  ) {
    const r = radius();
    const x = random() * size;
    const y = random() * size;
    if (!accept(x, y, r)) continue;
    if (
      [...avoid, ...out].some(
        (other) =>
          torusDistance(size, x, y, other.x, other.y) < r + other.r + gap,
      )
    )
      continue;
    out.push({ x, y, r });
  }
  return out;
}

/**
 * Darts on the torus as `scatter`, with a bucket grid so thousands of
 * small spots can be laid (every radius at most `maxRadius`).
 */
export function scatterMany(
  size: number,
  random: () => number,
  count: number,
  radius: () => number,
  maxRadius: number,
  gap: number,
  accept: (x: number, y: number, r: number) => boolean = () => true,
): Spot[] {
  const bucket = Math.max(4, Math.ceil(2 * maxRadius + Math.max(0, gap)));
  const across = Math.max(1, Math.floor(size / bucket));
  const width = size / across;
  const grid: Spot[][] = Array.from({ length: across * across }, () => []);
  const out: Spot[] = [];
  for (
    let attempt = 0;
    attempt < count * 40 && out.length < count;
    attempt += 1
  ) {
    const r = radius();
    const x = random() * size;
    const y = random() * size;
    if (!accept(x, y, r)) continue;
    const bx = Math.floor(x / width);
    const by = Math.floor(y / width);
    let clash = false;
    for (let j = -1; j <= 1 && !clash; j += 1)
      for (let i = -1; i <= 1 && !clash; i += 1)
        for (const other of grid[
          modulo(by + j, across) * across + modulo(bx + i, across)
        ] ?? [])
          if (torusDistance(size, x, y, other.x, other.y) < r + other.r + gap) {
            clash = true;
            break;
          }
    if (clash) continue;
    const spot = { x, y, r };
    out.push(spot);
    grid[modulo(by, across) * across + modulo(bx, across)]?.push(spot);
  }
  return out;
}

/** Where a unit stands in a cell: its feet, a little under the middle. */
export const UNIT_SPOT = { x: 40, y: 46 } as const;

/** Distance from (x, y) to the unit spot of its cell. */
export function unitSpotDistance(x: number, y: number, cell = 80): number {
  const mx = modulo(x, cell) - UNIT_SPOT.x;
  const my = modulo(y, cell) - UNIT_SPOT.y;
  const dx = Math.min(Math.abs(mx), cell - Math.abs(mx));
  const dy = Math.min(Math.abs(my), cell - Math.abs(my));
  return Math.hypot(dx, dy);
}

/**
 * A stone or a rock as a height field over its box: an ellipse with a
 * ragged rim (a few low harmonics), a rounded top and a few flat facets.
 * Returns heights in px (0 outside) on a (2R+1)^2 grid round its middle.
 */
export function stoneHeight(
  seed: number,
  radius: number,
  options: {
    readonly squash: number;
    readonly height: number;
    readonly facets: number;
    readonly ragged: number;
    /** 0 a dome, 1 a flat top. */
    readonly flat: number;
  },
): { readonly half: number; readonly data: Float32Array } {
  const random = generator(seed);
  const half = Math.ceil(radius * 1.3) + 1;
  const side = half * 2 + 1;
  const data = new Float32Array(side * side);
  const angle = random() * Math.PI;
  const squash = 1 - random() * options.squash;
  const harmonics = [2, 3, 5].map((k) => ({
    k,
    a: (random() - 0.5) * options.ragged * (k === 2 ? 1 : 0.6),
    p: random() * Math.PI * 2,
  }));
  const facets = Array.from({ length: options.facets }, () => {
    const t = random() * Math.PI * 2;
    return { nx: Math.cos(t), ny: Math.sin(t), off: 0.35 + random() * 0.35 };
  });
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  for (let j = -half; j <= half; j += 1)
    for (let i = -half; i <= half; i += 1) {
      const u = (i * cos + j * sin) / radius;
      const v = (-i * sin + j * cos) / (radius * squash);
      const theta = Math.atan2(v, u);
      let rim = 1;
      for (const h of harmonics) rim += h.a * Math.cos(h.k * theta + h.p);
      const d = Math.hypot(u, v) / rim;
      if (d >= 1) continue;
      const dome = Math.pow(1 - Math.pow(d, 2 + options.flat * 4), 0.5);
      let h = dome;
      for (const f of facets) {
        // A plane falling away from the middle toward the facet's side.
        const plane = 1.15 - (u * f.nx + v * f.ny - f.off + 0.35) * 1.1;
        h = Math.min(h, plane);
      }
      data[(j + half) * side + (i + half)] = Math.max(0.02, h) * options.height;
    }
  return { half, data };
}
