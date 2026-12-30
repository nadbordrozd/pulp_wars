/**
 * The Android app's icon and splash (bead pulp_wars-ckkt.1,
 * docs/ANDROID.md): the favicon's goblin, drawn from its two checked-in
 * masters (art/favicon/, scripts/art/favicon.ts). Nothing is generated.
 *
 *   npx tsx scripts/art/android-icons.ts bake
 *   npx tsx scripts/art/android-icons.ts check
 *   npx tsx scripts/art/android-icons.ts sheet <out.png>
 *
 * Every pixel of a master becomes a square of whole pixels: no blur, no
 * half steps. Android has five screen densities at 1, 1.5, 2, 3 and 4
 * pixels to the dp, so 1.5 has no even factor of its own: there the 32 px
 * take, the one the small tab icon uses, stands in.
 *
 * `bake` writes the files into android/app/src/main/res, `check` derives
 * them again and fails when one differs (tests/unit/android-icon-assets
 * runs it), and `sheet` draws all of them as launchers cut them.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import sharp, { type OverlayOptions } from "sharp";
import { encodePng, readRaster } from "./chibi/pipeline";
import type { RgbaRaster } from "./chibi/owner-mask";

export const ANDROID_RES = "android/app/src/main/res";
const MASTERS = {
  large: "art/favicon/goblin-head-48-a-0.png",
  small: "art/favicon/goblin-head-32-g-0.png",
} as const;
type Take = keyof typeof MASTERS;

/** The adaptive icon's layers are 108 dp; launchers may cut to 66 dp. */
const LAYER_DP = 108;
const LAYER_SAFE_DP = 66;
/** The splash's icon is 288 dp; Android 12 cuts it to a circle of 192 dp. */
const SPLASH_DP = 288;
const SPLASH_SAFE_DP = 192;
const LEGACY_DP = 48;

interface Fit {
  readonly take: Take;
  readonly factor: number;
}
interface Density {
  readonly name: string;
  readonly scale: number;
  readonly layer: Fit;
  readonly legacy: Fit;
  readonly splash: Fit;
}
const fit = (take: Take, factor: number): Fit => ({ take, factor });

export const ANDROID_ICON_DENSITIES: readonly Density[] = [
  {
    name: "mdpi",
    scale: 1,
    layer: fit("large", 1),
    legacy: fit("small", 1),
    splash: fit("large", 3),
  },
  {
    name: "hdpi",
    scale: 1.5,
    layer: fit("small", 2),
    legacy: fit("large", 1),
    splash: fit("large", 5),
  },
  {
    name: "xhdpi",
    scale: 2,
    layer: fit("large", 2),
    legacy: fit("small", 2),
    splash: fit("large", 6),
  },
  {
    name: "xxhdpi",
    scale: 3,
    layer: fit("large", 3),
    legacy: fit("large", 2),
    splash: fit("large", 9),
  },
  {
    name: "xxxhdpi",
    scale: 4,
    layer: fit("large", 4),
    legacy: fit("large", 3),
    splash: fit("large", 12),
  },
];

type Rgba = readonly [number, number, number, number];
interface Raster extends RgbaRaster {
  readonly data: Uint8Array;
}

function pixel(raster: RgbaRaster, x: number, y: number): Rgba {
  const at = (y * raster.width + x) * 4;
  return [...raster.data.subarray(at, at + 4)] as unknown as Rgba;
}

/** The middle of the drawn head. */
function headMiddle(head: RgbaRaster): {
  readonly x: number;
  readonly y: number;
} {
  let [left, right, top, bottom] = [head.width, 0, head.height, 0];
  for (let y = 0; y < head.height; y += 1)
    for (let x = 0; x < head.width; x += 1)
      if (pixel(head, x, y)[3] > 0) {
        left = Math.min(left, x);
        right = Math.max(right, x + 1);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y + 1);
      }
  return { x: (left + right) / 2, y: (top + bottom) / 2 };
}

/** `head` enlarged by a whole factor, centred on a square of `size`. */
function place(
  head: RgbaRaster,
  size: number,
  factor: number,
  background: Rgba = [0, 0, 0, 0],
): Raster {
  const middle = headMiddle(head);
  const left = Math.round(size / 2 - middle.x * factor);
  const top = Math.round(size / 2 - middle.y * factor);
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y += 1)
    for (let x = 0; x < size; x += 1) {
      const sx = Math.floor((x - left) / factor);
      const sy = Math.floor((y - top) / factor);
      const inside = sx >= 0 && sy >= 0 && sx < head.width && sy < head.height;
      const source = inside ? pixel(head, sx, sy) : background;
      data.set(source[3] === 0 ? background : source, (y * size + x) * 4);
    }
  return { width: size, height: size, data };
}

/**
 * The one-colour icon (Android 13's themed icons use only its alpha): the
 * light parts of the head are solid, its black lines and dark shadows open.
 */
function monochrome(head: RgbaRaster): Raster {
  const data = new Uint8Array(head.data.length);
  for (let at = 0; at < data.length; at += 4) {
    const [red = 0, green = 0, blue = 0, alpha = 0] = head.data.subarray(
      at,
      at + 4,
    );
    const light = 0.299 * red + 0.587 * green + 0.114 * blue;
    data.set(
      alpha > 0 && light >= 62 ? [255, 255, 255, 255] : [0, 0, 0, 0],
      at,
    );
  }
  return { width: head.width, height: head.height, data };
}

/** Cuts a square to its circle, with hard pixel edges. */
function round(square: Raster): Raster {
  const data = new Uint8Array(square.data);
  const middle = square.width / 2;
  for (let y = 0; y < square.height; y += 1)
    for (let x = 0; x < square.width; x += 1)
      if (Math.hypot(x + 0.5 - middle, y + 0.5 - middle) > middle)
        data.fill(
          0,
          (y * square.width + x) * 4,
          (y * square.width + x) * 4 + 4,
        );
  return { ...square, data };
}

const XML = '<?xml version="1.0" encoding="utf-8"?>\n';
const NOTE = "<!-- Written by scripts/art/android-icons.ts. -->\n";
const ADAPTIVE = `${XML}${NOTE}<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
    <monochrome android:drawable="@mipmap/ic_launcher_monochrome" />
</adaptive-icon>
`;

export async function plateColour(root: string): Promise<string> {
  const recipes = JSON.parse(
    await readFile(path.join(root, "scripts/art/favicon/recipes.json"), "utf8"),
  ) as { favicon: { appleTouch: { background: string } } };
  const colour = recipes.favicon.appleTouch.background;
  if (!/^#[0-9a-f]{6}$/i.test(colour)) throw new Error("Bad plate colour");
  return colour;
}

/** Every file, by its path under `res`. */
export async function androidIconFiles(
  root: string,
): Promise<ReadonlyMap<string, Buffer>> {
  const heads = {
    large: await readRaster(path.join(root, MASTERS.large)),
    small: await readRaster(path.join(root, MASTERS.small)),
  };
  const colour = await plateColour(root);
  const plate: Rgba = [
    Number.parseInt(colour.slice(1, 3), 16),
    Number.parseInt(colour.slice(3, 5), 16),
    Number.parseInt(colour.slice(5, 7), 16),
    255,
  ];
  const files = new Map<string, Buffer>();
  files.set(
    "values/ic_launcher_background.xml",
    Buffer.from(
      `${XML}${NOTE}<resources>\n    <!-- The home-screen icon's plate (scripts/art/favicon/recipes.json). -->\n    <color name="ic_launcher_background">${colour}</color>\n</resources>\n`,
    ),
  );
  for (const name of ["ic_launcher", "ic_launcher_round"])
    files.set(`mipmap-anydpi-v26/${name}.xml`, Buffer.from(ADAPTIVE));
  for (const density of ANDROID_ICON_DENSITIES) {
    const { name, scale, layer, legacy, splash } = density;
    const head = heads[layer.take];
    const mipmap = `mipmap-${name}`;
    files.set(
      `${mipmap}/ic_launcher_foreground.png`,
      await encodePng(place(head, LAYER_DP * scale, layer.factor)),
    );
    files.set(
      `${mipmap}/ic_launcher_monochrome.png`,
      await encodePng(monochrome(place(head, LAYER_DP * scale, layer.factor))),
    );
    const square = place(
      heads[legacy.take],
      LEGACY_DP * scale,
      legacy.factor,
      plate,
    );
    files.set(`${mipmap}/ic_launcher.png`, await encodePng(square));
    files.set(
      `${mipmap}/ic_launcher_round.png`,
      await encodePng(round(square)),
    );
    files.set(
      `drawable-${name}/splash_icon.png`,
      await encodePng(
        place(heads[splash.take], SPLASH_DP * scale, splash.factor),
      ),
    );
  }
  return files;
}

/** How far the drawing reaches from the middle, in pixels. */
function reach(raster: RgbaRaster): number {
  const middle = raster.width / 2;
  let far = 0;
  for (let y = 0; y < raster.height; y += 1)
    for (let x = 0; x < raster.width; x += 1)
      if (pixel(raster, x, y)[3] > 0)
        for (const [dx, dy] of [
          [0, 0],
          [1, 0],
          [0, 1],
          [1, 1],
        ] as const)
          far = Math.max(far, Math.hypot(x + dx - middle, y + dy - middle));
  return far;
}

/** Files that differ from their derivation, or leave the safe circle. */
export async function androidIconProblems(root: string): Promise<string[]> {
  const problems: string[] = [];
  for (const [file, bytes] of await androidIconFiles(root)) {
    const target = `${ANDROID_RES}/${file}`;
    let stored: Buffer;
    try {
      stored = await readFile(path.join(root, target));
    } catch {
      problems.push(`${target} is missing`);
      continue;
    }
    if (!file.endsWith(".png")) {
      if (!stored.equals(bytes)) problems.push(`${target} is out of date`);
      continue;
    }
    const [now, wanted] = [await readRaster(stored), await readRaster(bytes)];
    if (
      now.width !== wanted.width ||
      Buffer.compare(Buffer.from(now.data), Buffer.from(wanted.data)) !== 0
    )
      problems.push(`${target} is out of date`);
    const density = ANDROID_ICON_DENSITIES.find((entry) =>
      file.includes(`-${entry.name}/`),
    );
    const safe = file.includes("foreground")
      ? LAYER_SAFE_DP
      : file.includes("monochrome")
        ? LAYER_SAFE_DP
        : file.includes("splash")
          ? SPLASH_SAFE_DP
          : null;
    if (density !== undefined && safe !== null) {
      const allowed = (safe * density.scale) / 2;
      if (reach(wanted) > allowed)
        problems.push(
          `${target} reaches ${reach(wanted).toFixed(1)} px from the middle; the safe circle ends at ${allowed}`,
        );
    }
  }
  return problems;
}

/**
 * The review sheet: per density the icon as a circle and as a rounded
 * square (the 72 dp a launcher shows), the themed icon light and dark, the
 * full layer with the safe circle, the older icons and the splash.
 */
async function sheet(root: string, out: string): Promise<void> {
  const files = await androidIconFiles(root);
  const colour = await plateColour(root);
  const parts: OverlayOptions[] = [];
  const width = 2120;
  let top = 20;
  const file = (name: string): Buffer => {
    const found = files.get(name);
    if (found === undefined) throw new Error(`No ${name}`);
    return found;
  };
  const cut = async (
    layer: Buffer,
    size: number,
    background: string,
    shape: string,
    tint?: string,
  ): Promise<Buffer> => {
    const view = Math.round((size * 72) / 108);
    const inset = Math.round((size - view) / 2);
    let ink = layer;
    if (tint !== undefined)
      ink = await sharp({
        create: { width: size, height: size, channels: 4, background: tint },
      })
        .composite([{ input: layer, blend: "dest-in" }])
        .png()
        .toBuffer();
    const whole = await sharp({
      create: { width: size, height: size, channels: 4, background },
    })
      .composite([{ input: ink }])
      .png()
      .toBuffer();
    const mask = Buffer.from(
      `<svg width="${view}" height="${view}"><rect width="${view}" height="${view}" rx="${shape === "circle" ? view / 2 : view * 0.28}"/></svg>`,
    );
    return sharp(whole)
      .extract({ left: inset, top: inset, width: view, height: view })
      .composite([{ input: mask, blend: "dest-in" }])
      .png()
      .toBuffer();
  };
  for (const { name, scale } of ANDROID_ICON_DENSITIES) {
    const size = LAYER_DP * scale;
    const layer = file(`mipmap-${name}/ic_launcher_foreground.png`);
    const mono = file(`mipmap-${name}/ic_launcher_monochrome.png`);
    const safe = Buffer.from(
      `<svg width="${size}" height="${size}"><circle cx="${size / 2}" cy="${size / 2}" r="${(size * 33) / 108}" fill="none" stroke="#d00"/></svg>`,
    );
    const row = [
      await cut(layer, size, colour, "circle"),
      await cut(layer, size, colour, "squircle"),
      await cut(mono, size, "#d6e3ff", "circle", "#1b3a6b"),
      await cut(mono, size, "#1f2d44", "circle", "#c9d9ff"),
      await sharp({
        create: { width: size, height: size, channels: 4, background: colour },
      })
        .composite([{ input: layer }, { input: safe }])
        .png()
        .toBuffer(),
      file(`mipmap-${name}/ic_launcher.png`),
      file(`mipmap-${name}/ic_launcher_round.png`),
    ];
    let left = 20;
    for (const input of row) {
      parts.push({ input, left, top });
      left += ((await sharp(input).metadata()).width ?? 0) + 16;
    }
    top += size + 20;
  }
  // The splash of an ordinary phone (360 x 640 dp at xhdpi).
  const splash = file("drawable-xhdpi/splash_icon.png");
  parts.push({
    input: await sharp({
      create: { width: 720, height: 1280, channels: 4, background: "#171923" },
    })
      .composite([{ input: splash }])
      .png()
      .toBuffer(),
    left: 20,
    top,
  });
  await mkdir(path.dirname(path.resolve(out)), { recursive: true });
  await sharp({
    create: {
      width,
      height: top + 1300,
      channels: 4,
      background: "#8a8f98",
    },
  })
    .composite(parts)
    .png()
    .toFile(out);
}

async function main(): Promise<void> {
  const [command, out] = process.argv.slice(2);
  const root = process.cwd();
  if (command === "bake") {
    for (const [file, bytes] of await androidIconFiles(root)) {
      const target = path.join(root, ANDROID_RES, file);
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, bytes);
    }
  }
  if (command === "bake" || command === "check") {
    const problems = await androidIconProblems(root);
    for (const problem of problems) console.error(problem);
    if (problems.length > 0) process.exitCode = 1;
    else console.log("Android icon and splash: up to date");
  } else if (command === "sheet" && out !== undefined) await sheet(root, out);
  else
    throw new Error("Usage: android-icons.ts bake | check | sheet <out.png>");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
