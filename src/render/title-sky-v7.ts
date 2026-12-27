/**
 * The sky of the title scene (bead pulp_wars-3bfe), drawn by code: flat
 * bands of blue that meet in a row or two of dither, clouds in three flat
 * tones, and the board's own mountains in a haze as the far range.
 */

type Rgb = readonly [number, number, number];

/** The sky's flat tones from the top down to the horizon. */
const SKY: readonly Rgb[] = [
  [47, 95, 168],
  [66, 122, 190],
  [92, 152, 211],
  [122, 181, 226],
  [160, 208, 237],
  [204, 232, 240],
];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

export function skyPixelsV7(width: number, height: number): Uint8ClampedArray {
  const pixels = new Uint8ClampedArray(width * height * 4);
  const last = SKY.length - 1;
  for (let y = 0; y < height; y += 1)
    for (let x = 0; x < width; x += 1) {
      // Flat bands; two rows of dither where one meets the next.
      const depth = Math.pow(y / height, 0.85) * SKY.length;
      const near = depth - Math.floor(depth);
      const step = (BAYER[(y % 4) * 4 + (x % 4)] ?? 0) / 16;
      const spread = 0.16;
      const up = near > 1 - spread && (near - (1 - spread)) / spread > step;
      const tone = SKY[Math.min(last, Math.floor(depth) + (up ? 1 : 0))];
      if (tone !== undefined) pixels.set([...tone, 255], (y * width + x) * 4);
    }
  return pixels;
}

/** Clouds as rows of overlapping puffs: x, y, radius in px, on a flat foot. */
const CLOUDS: readonly {
  readonly width: number;
  readonly height: number;
  readonly puffs: readonly (readonly [number, number, number])[];
}[] = [
  {
    width: 96,
    height: 34,
    puffs: [
      [13, 27, 9],
      [28, 20, 14],
      [47, 17, 17],
      [66, 22, 13],
      [82, 28, 9],
    ],
  },
  {
    width: 62,
    height: 22,
    puffs: [
      [10, 18, 7],
      [25, 12, 12],
      [41, 14, 10],
      [53, 18, 6],
    ],
  },
  {
    width: 126,
    height: 40,
    puffs: [
      [12, 34, 9],
      [30, 27, 14],
      [52, 19, 19],
      [76, 24, 16],
      [96, 29, 13],
      [114, 35, 8],
    ],
  },
  {
    width: 40,
    height: 14,
    puffs: [
      [9, 11, 6],
      [20, 7, 7],
      [31, 11, 6],
    ],
  },
];

export const CLOUD_SIZES_V7 = CLOUDS.map(({ width, height }) => ({
  width,
  height,
}));

/** A cumulus with a flat foot in three flat tones, lit from the left. */
export function cloudPixelsV7(kind: number): Uint8ClampedArray {
  const cloud = CLOUDS[kind % CLOUDS.length];
  if (cloud === undefined) return new Uint8ClampedArray(0);
  const { width, height, puffs } = cloud;
  const pixels = new Uint8ClampedArray(width * height * 4);
  const inside = (x: number, y: number): boolean =>
    y < height &&
    puffs.some(
      ([px, py, r]) =>
        Math.hypot(x + 0.5 - px, y + 0.5 - py) < r ||
        // The puff goes straight down to the foot.
        (y >= py && Math.abs(x + 0.5 - px) < r - 1 && y < height),
    );
  for (let y = 0; y < height; y += 1)
    for (let x = 0; x < width; x += 1) {
      if (!inside(x, y)) continue;
      const edge = Math.max(2, Math.round(height / 9));
      const foot = height - y;
      const tone =
        foot <= edge || !inside(x + edge, y + 1)
          ? [170, 201, 229]
          : foot <= edge * 2.4 || !inside(x + edge * 2, y + edge)
            ? [217, 232, 243]
            : [255, 252, 242];
      pixels.set(
        [...(tone as [number, number, number]), 255],
        (y * width + x) * 4,
      );
    }
  return pixels;
}

/** How far the land's skyline rises over its first row at a column, px. */
export function skylineV7(x: number): number {
  return Math.round(
    11 +
      5 * Math.sin(x / 37 + 0.6) +
      3 * Math.sin(x / 15.3 + 2) +
      1.4 * Math.sin(x / 5.7),
  );
}

/** The board's massif in the haze of distance: few tones, near the sky. */
export function farRangeV7(
  source: Uint8ClampedArray,
  haze: number,
): Uint8ClampedArray {
  const pixels = new Uint8ClampedArray(source.length);
  for (let i = 0; i < source.length; i += 4) {
    if ((source[i + 3] ?? 0) < 128) continue;
    const luma =
      0.3 * (source[i] ?? 0) +
      0.59 * (source[i + 1] ?? 0) +
      0.11 * (source[i + 2] ?? 0);
    const tone = luma > 170 ? 236 : luma > 105 ? 150 : 92;
    const mix = (cold: number, sky: number): number =>
      Math.round(cold * (1 - haze) + sky * haze);
    pixels.set(
      [
        mix(tone * 0.8, 160),
        mix(tone * 0.92, 204),
        mix(Math.min(255, tone * 1.15), 234),
        255,
      ],
      i,
    );
  }
  return pixels;
}
