/**
 * The Martian ground, regolith (bead pulp_wars-hqck): Border Marches'
 * regolith ground (a copy, docs/art/IMPORTED_FROM_BORDER_MARCHES.md),
 * recoloured to the board's Martian dust, its craters given the light of
 * the south-west sun, and a few rocks laid on it (paint.ts).
 *
 * 1. **Dust.** The copy's wind ripples, darker reaches, grit and small
 *    craters are kept; every pixel is mapped channel by channel round the
 *    copy's mean onto the board's (`out = target + (in - mean) * contrast`),
 *    as scripts/art/border-grounds.ts does.
 * 2. **Craters.** The copy's craters are lit evenly. Each is found (a dark
 *    patch of the dust, smoothed, of at least `craterArea` px) and shaded as
 *    a bowl under a south-west sun: the inner wall on the bottom-left side
 *    in shade (a crescent of cast shadow on the floor beside it), the inner
 *    wall on the top-right side lit; the outer rim lit on its bottom left
 *    and shaded on its top right.
 * 3. **Rocks.** The copy's larger pebbles are little bricks (read as tiny
 *    buildings at board size): each is painted over with the dust round it
 *    and a rounded rock laid in its place. A few more rocks are scattered.
 *    Every rock is a low dome with a ragged rim and at most two shallow
 *    facets, of a darker, browner red, lit at its bottom left, casting a
 *    short shadow up and to the right; the larger ones off the spot of a
 *    cell where a unit stands.
 */
import {
  castShadow,
  clamp01,
  field,
  generator,
  get,
  hash,
  hex,
  lambert,
  mix,
  modulo,
  put,
  ramp,
  scatter,
  stoneHeight,
  sunVector,
  unitSpotDistance,
  type Raster,
  type Rgb,
  type Spot,
} from "./paint";

export interface RegolithRecipe {
  readonly seed: number;
  /** The board's mean colour for the ground. */
  readonly target: string;
  /** The spread round it, a share of the copy's. */
  readonly contrast: number;
  /** Least area of a crater's dark floor, px. */
  readonly craterArea: number;
  /** How strongly a crater is shaded (a share of its colour). */
  readonly craterLight: number;
  /** Rock tones, dark to light. */
  readonly rock: readonly string[];
  readonly rocks: readonly {
    readonly perCell: number;
    readonly radius: readonly [number, number];
    readonly height: number;
    readonly clear: number;
  }[];
  readonly shadow: Rgb;
  /** The least size of a copy's pebble painted over and replaced, px. */
  readonly pebbleArea: number;
}

export const REGOLITH_RECIPE: RegolithRecipe = {
  seed: 0x3a75,
  target: "#b36a45",
  contrast: 1.15,
  craterArea: 90,
  craterLight: 0.2,
  rock: ["#723c2b", "#8a4b35", "#a25d40", "#ba704d", "#d08763", "#e09f7c"],
  rocks: [
    { perCell: 0.1, radius: [6, 8.5], height: 3.6, clear: 14 },
    { perCell: 0.35, radius: [3, 5], height: 2, clear: 6 },
  ],
  shadow: [0.72, 0.7, 0.78],
  pebbleArea: 5,
};

const luma = (r: number, g: number, b: number): number =>
  0.299 * r + 0.587 * g + 0.114 * b;

function meanOf(raster: Raster): Rgb {
  const sum = [0, 0, 0];
  const n = raster.width * raster.height;
  for (let i = 0; i < n; i += 1)
    for (let c = 0; c < 3; c += 1)
      sum[c] = (sum[c] ?? 0) + (raster.data[i * 4 + c] ?? 0);
  return [(sum[0] ?? 0) / n, (sum[1] ?? 0) / n, (sum[2] ?? 0) / n];
}

export interface Crater {
  readonly x: number;
  readonly y: number;
  readonly r: number;
}

/** The craters of a dust texture: dark smoothed patches, on the torus. */
export function findCraters(source: Raster, least: number): Crater[] {
  const S = source.width;
  const L = new Float32Array(S * S);
  for (let i = 0; i < S * S; i += 1)
    L[i] = luma(
      source.data[i * 4] ?? 0,
      source.data[i * 4 + 1] ?? 0,
      source.data[i * 4 + 2] ?? 0,
    );
  // Rocks and pebbles are much darker than any dust or crater floor
  // (luma under `ROCK`): they are left out, so a clump of them is no
  // crater. The rest is smoothed over 5 x 5.
  const ROCK = 56;
  const B = new Float32Array(S * S);
  for (let y = 0; y < S; y += 1)
    for (let x = 0; x < S; x += 1) {
      let sum = 0;
      let n = 0;
      for (let j = -2; j <= 2; j += 1)
        for (let i = -2; i <= 2; i += 1) {
          const v = L[modulo(y + j, S) * S + modulo(x + i, S)] ?? 0;
          if (v < ROCK) continue;
          sum += v;
          n += 1;
        }
      B[y * S + x] = n > 0 ? sum / n : 255;
    }
  // A crater is darker than the dust round it: compare with a wide blur.
  const W = new Float32Array(S * S);
  const wide = 9;
  const rows = new Float32Array(S * S);
  for (let y = 0; y < S; y += 1)
    for (let x = 0; x < S; x += 1) {
      let sum = 0;
      for (let i = -wide; i <= wide; i += 1)
        sum += B[y * S + modulo(x + i, S)] ?? 0;
      rows[y * S + x] = sum / (2 * wide + 1);
    }
  for (let y = 0; y < S; y += 1)
    for (let x = 0; x < S; x += 1) {
      let sum = 0;
      for (let j = -wide; j <= wide; j += 1)
        sum += rows[modulo(y + j, S) * S + x] ?? 0;
      W[y * S + x] = sum / (2 * wide + 1);
    }
  const isDark = (at: number): boolean => (B[at] ?? 0) < (W[at] ?? 0) - 7;
  const seen = new Uint8Array(S * S);
  const craters: Crater[] = [];
  for (let start = 0; start < S * S; start += 1) {
    if (seen[start] === 1 || !isDark(start)) continue;
    const stack = [start];
    seen[start] = 1;
    let area = 0;
    let darkest = 255;
    // Sum of offsets from the start, unwrapped, for the centre.
    let sx = 0;
    let sy = 0;
    const x0 = start % S;
    const y0 = Math.floor(start / S);
    const offset = new Map<number, [number, number]>([[start, [0, 0]]]);
    while (stack.length > 0) {
      const at = stack.pop() ?? 0;
      const [ox, oy] = offset.get(at) ?? [0, 0];
      area += 1;
      darkest = Math.min(darkest, L[at] ?? 255);
      sx += ox;
      sy += oy;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const) {
        const nx = modulo(x0 + ox + dx, S);
        const ny = modulo(y0 + oy + dy, S);
        const next = ny * S + nx;
        if (seen[next] === 1 || !isDark(next)) continue;
        seen[next] = 1;
        offset.set(next, [ox + dx, oy + dy]);
        stack.push(next);
      }
    }
    if (area < least || area > 900) continue;
    const x = modulo(x0 + sx / area, S);
    const y = modulo(y0 + sy / area, S);
    const r = Math.sqrt(area / Math.PI);
    // A crater has a raised, paler rim; a clump of pebbles has none.
    let rim = 0;
    let n = 0;
    for (let a = 0; a < 48; a += 1)
      for (const k of [1.5, 2.5, 3.5]) {
        const at =
          modulo(
            Math.round(y + Math.sin((a / 48) * Math.PI * 2) * (r + k)),
            S,
          ) *
            S +
          modulo(Math.round(x + Math.cos((a / 48) * Math.PI * 2) * (r + k)), S);
        rim += (L[at] ?? 0) - (W[at] ?? 0);
        n += 1;
      }
    if (rim / n < 1.5) continue;
    craters.push({ x, y, r: r + 2 });
  }
  return craters;
}

/**
 * The copy's larger pebbles: clumps of very dark pixels (luma under 56) of
 * at least `least` px, on the torus; each with its centre and the distance
 * of its farthest pixel.
 */
export function findPebbles(source: Raster, least: number): Crater[] {
  const S = source.width;
  const dark = new Uint8Array(S * S);
  for (let i = 0; i < S * S; i += 1)
    dark[i] =
      luma(
        source.data[i * 4] ?? 0,
        source.data[i * 4 + 1] ?? 0,
        source.data[i * 4 + 2] ?? 0,
      ) < 56
        ? 1
        : 0;
  const seen = new Uint8Array(S * S);
  const pebbles: Crater[] = [];
  for (let start = 0; start < S * S; start += 1) {
    if (dark[start] !== 1 || seen[start] === 1) continue;
    const x0 = start % S;
    const y0 = Math.floor(start / S);
    // Offsets from the first pixel, so a clump across the seam stays whole.
    const points: [number, number][] = [];
    const stack: [number, number][] = [[0, 0]];
    seen[start] = 1;
    while (stack.length > 0) {
      const [dx, dy] = stack.pop() ?? [0, 0];
      points.push([dx, dy]);
      for (let j = -1; j <= 1; j += 1)
        for (let i = -1; i <= 1; i += 1) {
          const o = modulo(y0 + dy + j, S) * S + modulo(x0 + dx + i, S);
          if (dark[o] !== 1 || seen[o] === 1) continue;
          seen[o] = 1;
          stack.push([dx + i, dy + j]);
        }
    }
    if (points.length < least) continue;
    let mx = 0;
    let my = 0;
    for (const [dx, dy] of points) {
      mx += dx;
      my += dy;
    }
    mx /= points.length;
    my /= points.length;
    let r = 0;
    for (const [dx, dy] of points)
      r = Math.max(r, Math.hypot(dx - mx, dy - my));
    pebbles.push({ x: modulo(x0 + mx, S), y: modulo(y0 + my, S), r });
  }
  return pebbles;
}

export function paintRegolith(source: Raster, recipe: RegolithRecipe): Raster {
  const S = source.width;
  const random = generator(recipe.seed);
  const target = hex(recipe.target);
  const mean = meanOf(source);
  const out: Raster = {
    width: S,
    height: S,
    data: new Uint8Array(source.data),
  };
  // ---- dust: the copy recoloured
  for (let i = 0; i < S * S; i += 1)
    for (let c = 0; c < 3; c += 1) {
      const o = i * 4 + c;
      out.data[o] = Math.max(
        0,
        Math.min(
          255,
          Math.round(
            (target[c] ?? 0) +
              ((source.data[o] ?? 0) - (mean[c] ?? 0)) * recipe.contrast,
          ),
        ),
      );
    }
  for (let i = 3; i < out.data.length; i += 4) out.data[i] = 255;

  // ---- craters: a bowl lit from the south-west
  const craters = findCraters(source, recipe.craterArea);
  for (const crater of craters) {
    const reach = Math.ceil(crater.r * 1.6);
    const cx = Math.round(crater.x);
    const cy = Math.round(crater.y);
    for (let j = -reach; j <= reach; j += 1)
      for (let i = -reach; i <= reach; i += 1) {
        const d = Math.hypot(i, j) / crater.r;
        if (d > 1.6) continue;
        // Toward the top right (north-east) +1, the bottom left -1.
        const ne = (i - j) / (Math.SQRT2 * Math.max(1e-6, Math.hypot(i, j)));
        let k: number;
        if (d <= 1) {
          // Inside: the far (north-east) wall faces the sun.
          const wall = Math.pow(d, 1.5);
          k = recipe.craterLight * ne * wall;
          // The near wall's shadow falls on the floor beside it.
          if (ne < -0.2 && d > 0.45) k -= recipe.craterLight * 0.6;
        } else {
          // The rim outside: its bottom-left slope lit.
          const fall = 1 - (d - 1) / 0.6;
          k = -recipe.craterLight * 0.6 * ne * fall;
        }
        const x = cx + i;
        const y = cy + j;
        const rgb = get(out, x, y);
        put(out, x, y, [
          rgb[0] * (1 + k),
          rgb[1] * (1 + k * 1.1),
          rgb[2] * (1 + k * 1.1),
        ]);
      }
  }

  // ---- the copy's larger pebbles: small bricks, lit like boxes. Each is
  // painted over with the dust round it, and a rounded rock laid there.
  const pebbles = findPebbles(source, recipe.pebbleArea);
  for (const pebble of pebbles) {
    const cx = Math.round(pebble.x);
    const cy = Math.round(pebble.y);
    const cover = pebble.r + 3;
    // Whole pixels only: the loops run over integers.
    const reach = Math.ceil(cover) + 3;
    const ring = [0, 0, 0];
    let n = 0;
    for (let j = -reach; j <= reach; j += 1)
      for (let i = -reach; i <= reach; i += 1) {
        const d = Math.hypot(i, j);
        if (d <= cover + 1 || d > cover + 3) continue;
        const rgb = get(out, cx + i, cy + j);
        for (let c = 0; c < 3; c += 1) ring[c] = (ring[c] ?? 0) + (rgb[c] ?? 0);
        n += 1;
      }
    const fill: Rgb = [
      (ring[0] ?? 0) / n,
      (ring[1] ?? 0) / n,
      (ring[2] ?? 0) / n,
    ];
    for (let j = -reach; j <= reach; j += 1)
      for (let i = -reach; i <= reach; i += 1) {
        const d = Math.hypot(i, j);
        if (d > cover + 1) continue;
        // The patch fades into the dust over its last two pixels.
        const k = clamp01((cover + 1 - d) / 2);
        put(out, cx + i, cy + j, mix(get(out, cx + i, cy + j), fill, k));
      }
  }

  // ---- rocks
  const height = field(S);
  const rockId = new Int32Array(S * S).fill(-1);
  const cells = (S / 80) * (S / 80);
  const avoid = [
    ...craters.map((c) => ({ x: c.x, y: c.y, r: c.r * 1.6 })),
    ...pebbles.map((p) => ({ x: p.x, y: p.y, r: p.r + 2 })),
  ];
  let id = 0;
  const lay = (spot: Spot, tall: number): void => {
    const rock = stoneHeight(hash(recipe.seed, id, 0x52, 0), spot.r, {
      // Rounded and irregular: a dome with a ragged rim and at most two
      // shallow facets (flat tops and more facets read as tiny boxes).
      squash: 0.35,
      height: tall * (0.8 + random() * 0.4),
      facets: Math.floor(random() * 3),
      ragged: 0.42,
      flat: 0.05 + random() * 0.2,
    });
    const side = rock.half * 2 + 1;
    for (let j = -rock.half; j <= rock.half; j += 1)
      for (let i = -rock.half; i <= rock.half; i += 1) {
        const h = rock.data[(j + rock.half) * side + (i + rock.half)] ?? 0;
        if (h <= 0.15) continue;
        const o =
          modulo(Math.round(spot.y) + j, S) * S +
          modulo(Math.round(spot.x) + i, S);
        if (h > (height.data[o] ?? 0)) {
          height.data[o] = h;
          rockId[o] = id;
        }
      }
    id += 1;
  };
  for (const pebble of pebbles)
    lay({ ...pebble, r: Math.max(2.2, pebble.r + 0.8) }, 0.5 * (pebble.r + 1));
  for (const kind of recipe.rocks) {
    for (const spot of scatter(
      S,
      random,
      Math.round(kind.perCell * cells),
      () => kind.radius[0] + random() * (kind.radius[1] - kind.radius[0]),
      6,
      (x, y, r) => kind.clear === 0 || unitSpotDistance(x, y) > kind.clear + r,
      avoid,
    )) {
      avoid.push(spot);
      lay(spot, kind.height);
    }
  }
  const sun = sunVector((50 * Math.PI) / 180);
  const light = lambert(height, sun);
  const shade = castShadow(height, 0.6, 14);
  const tones = recipe.rock.map(hex);
  for (let y = 0; y < S; y += 1)
    for (let x = 0; x < S; x += 1) {
      const o = y * S + x;
      if ((rockId[o] ?? -1) >= 0) {
        const t = clamp01(0.55 + ((light.data[o] ?? 0) - sun[2]) * 1.7);
        put(out, x, y, ramp(tones, t, 0.4, recipe.seed + 3, x, y));
      } else if ((shade.data[o] ?? 0) > 0) {
        const rgb = get(out, x, y);
        put(out, x, y, [
          rgb[0] * recipe.shadow[0],
          rgb[1] * recipe.shadow[1],
          rgb[2] * recipe.shadow[2],
        ]);
      }
    }
  return out;
}
