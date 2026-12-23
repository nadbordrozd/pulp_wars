/**
 * The Cult bog and the Snow of bead pulp_wars-0ply
 * (docs/art/IMPORTED_FROM_BORDER_MARCHES.md, src/assets/border-grounds-manifest.ts):
 * two periodic ground textures of 12 x 12 board cells adapted in code from
 * the swamp and snow grounds of the user's sibling game Border Marches, with
 * a few of its own small swamp and winter pieces laid on them. No PixelLab
 * call is made.
 *
 *   npx tsx scripts/art/border-grounds.ts import <border-marches-root>
 *   npm run art:border-grounds -- bake
 *   npm run art:border-grounds -- check     # also in art:validate
 *
 * - `import` copies the source files byte for byte from Border Marches
 *   (read-only: nothing is written there) into `art/imports/border-marches/`
 *   and records their hashes and the Border Marches commit.
 * - `bake` derives the textures from those copies:
 *   1. **Colour.** Every pixel of the ground and of its pieces is mapped
 *      channel by channel round the source ground's mean colour onto the
 *      board's (`out = target + (in - mean) * contrast`), so the bog keeps
 *      the olive the Cult's units, wood and borders were tuned against
 *      (`#76805a`, the six tiles' mean) and the snow sits a step under the
 *      white of the Ice Folk units.
 *   2. **Pieces.** Pools, reeds and bog cotton (the bog), drifts, pebbles,
 *      tufts and ice (the snow) are laid over the torus by a seeded roll,
 *      so many of each a cell, none touching another, none over the middle
 *      of a cell where a unit stands, and none across the edge of the first
 *      cell, the swatch the interface shows alone. A piece may cross any
 *      other cell edge and the texture's wrap: the board samples the
 *      texture by map place, so the next cell continues it.
 *   3. **Write** the texture and its first cell (the swatch).
 * - `check` re-derives both and compares their pixels with the files, and
 *   the copies with their recorded hashes.
 */
import { createHash } from "node:crypto";
import {
  copyFile,
  mkdir,
  readFile,
  readdir,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { encodePng, pixelSha256, readRaster, sha256 } from "./chibi/pipeline";

const ROOT = process.cwd();
export const BORDER_GROUNDS_RECORD = "scripts/art/border-grounds.json";
export const BORDER_GROUNDS_DIRECTORY =
  "public/assets/chibi/terrain/border-grounds";
const COPIES = "art/imports/border-marches";
const CELL = 80;
const COLUMNS = 12;
const SIZE = CELL * COLUMNS;
/** Where a unit stands in a cell: its feet, a little under the middle. */
const UNIT_SPOT = { x: 40, y: 46 } as const;

type Rgb = readonly [number, number, number];

interface Raster {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8Array;
}

/** A piece: a Border Marches file and how often it is picked. */
interface PieceRule {
  readonly file: string;
  readonly weight: number;
}

interface PieceLayer {
  readonly name: string;
  /** Pieces a cell, on average. */
  readonly perCell: number;
  /**
   * The least distance (px) from a piece's middle to the spot of a cell
   * where a unit stands (UNIT_SPOT), so no piece lies under a unit.
   */
  readonly clear: number;
  readonly pieces: readonly PieceRule[];
}

export interface BorderGroundRecipe {
  readonly id: "bog" | "snow";
  readonly ground: string;
  /** The board's mean colour for the ground. */
  readonly target: Rgb;
  /** The spread round it, a share of the source's. */
  readonly contrast: number;
  /** The pieces' spread round the ground's colour, a share of theirs. */
  readonly pieceContrast: number;
  /** The pieces' colours are pulled this share of the way to the ground's. */
  readonly pieceBlend: number;
  readonly seed: number;
  /** Laid in order: a later layer lies over an earlier one. */
  readonly layers: readonly PieceLayer[];
}

const SWAMP = "public/assets/terrain";

export const BORDER_GROUND_RECIPES: readonly BorderGroundRecipe[] = [
  {
    id: "bog",
    ground: `${SWAMP}/grounds/swamp.png`,
    target: [0x76, 0x80, 0x5a],
    contrast: 0.78,
    pieceContrast: 0.95,
    pieceBlend: 0.12,
    seed: 0xb06,
    layers: [
      {
        name: "pools",
        perCell: 0.22,
        clear: 24,
        pieces: [
          { file: `${SWAMP}/scenery/swamp/duckweed-pool.png`, weight: 1.2 },
          { file: `${SWAMP}/scenery/swamp/lily-pool.png`, weight: 1 },
        ],
      },
      {
        name: "flat",
        perCell: 0.3,
        clear: 18,
        pieces: [
          { file: `${SWAMP}/scenery/swamp/moss.png`, weight: 1 },
          { file: `${SWAMP}/scenery/swamp/marsh-grass.png`, weight: 1 },
          { file: `${SWAMP}/decorations/bog-bubbles-1.png`, weight: 0.7 },
          { file: `${SWAMP}/decorations/bog-bubbles-2.png`, weight: 0.7 },
          { file: `${SWAMP}/decorations/bog-cotton-1.png`, weight: 0.4 },
          { file: `${SWAMP}/decorations/bog-cotton-2.png`, weight: 0.4 },
        ],
      },
      {
        name: "reeds",
        perCell: 0.45,
        clear: 22,
        pieces: [
          { file: `${SWAMP}/decorations/cattails-1.png`, weight: 1 },
          { file: `${SWAMP}/decorations/cattails-2.png`, weight: 1 },
          { file: `${SWAMP}/decorations/swamp-reeds.png`, weight: 1.2 },
          { file: `${SWAMP}/scenery/swamp/low-sedge.png`, weight: 0.5 },
        ],
      },
    ],
  },
  {
    id: "snow",
    ground: `${SWAMP}/grounds/snow.png`,
    target: [0xc8, 0xd5, 0xe4],
    contrast: 0.95,
    pieceContrast: 0.8,
    pieceBlend: 0.15,
    seed: 0x5e0,
    layers: [
      {
        name: "drifts",
        perCell: 0.25,
        clear: 24,
        pieces: [
          { file: `${SWAMP}/scenery/snow/drifts.png`, weight: 1 },
          { file: `${SWAMP}/scenery/snow/ice-puddle.png`, weight: 0.6 },
          { file: `${SWAMP}/scenery/snow/pebbles.png`, weight: 0.8 },
        ],
      },
      {
        name: "small",
        perCell: 0.3,
        clear: 20,
        pieces: [
          { file: `${SWAMP}/scenery/snow/dry-tufts.png`, weight: 0.8 },
          { file: `${SWAMP}/doodads/snow/grass-a.png`, weight: 1 },
          { file: `${SWAMP}/doodads/snow/stones-a.png`, weight: 0.4 },
          { file: `${SWAMP}/doodads/snow/stones-b.png`, weight: 0.4 },
          { file: `${SWAMP}/decorations/snow-tufts-1.png`, weight: 0.8 },
          { file: `${SWAMP}/decorations/snow-tufts-2.png`, weight: 0.8 },
        ],
      },
    ],
  },
];

/** Every Border Marches file a recipe reads. */
function sourcesOf(recipe: BorderGroundRecipe): string[] {
  return [
    recipe.ground,
    ...recipe.layers.flatMap((layer) => layer.pieces.map((p) => p.file)),
  ];
}

const copyOf = (source: string): string => `${COPIES}/${source}`;

// --------------------------------------------------------------- derive

/** A small seeded generator (mulberry32). */
function generator(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 0x1_0000_0000;
  };
}

function meanOf(raster: Raster): Rgb {
  let r = 0;
  let g = 0;
  let b = 0;
  let n = 0;
  for (let o = 0; o < raster.data.length; o += 4) {
    if ((raster.data[o + 3] ?? 0) < 128) continue;
    r += raster.data[o] ?? 0;
    g += raster.data[o + 1] ?? 0;
    b += raster.data[o + 2] ?? 0;
    n += 1;
  }
  return [r / n, g / n, b / n];
}

const clamp = (value: number): number =>
  Math.max(0, Math.min(255, Math.round(value)));

/** The recipe's colour map, applied in place to opaque pixels. */
function mapColours(
  data: Uint8Array,
  mean: Rgb,
  target: Rgb,
  contrast: number,
  blend: number,
): void {
  for (let o = 0; o < data.length; o += 4) {
    if ((data[o + 3] ?? 0) === 0) continue;
    for (let c = 0; c < 3; c += 1) {
      const want = target[c] ?? 0;
      const mapped = want + ((data[o + c] ?? 0) - (mean[c] ?? 0)) * contrast;
      data[o + c] = clamp(mapped + (want - mapped) * blend);
    }
  }
}

interface Placed {
  readonly piece: Raster;
  readonly x: number;
  readonly y: number;
  readonly layer: number;
}

const modulo = (value: number, by: number): number => ((value % by) + by) % by;

/** The opaque bounds of a piece. */
function boundsOf(piece: Raster): {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
} {
  let x0 = piece.width;
  let y0 = piece.height;
  let x1 = -1;
  let y1 = -1;
  for (let y = 0; y < piece.height; y += 1)
    for (let x = 0; x < piece.width; x += 1)
      if ((piece.data[(y * piece.width + x) * 4 + 3] ?? 0) > 0) {
        x0 = Math.min(x0, x);
        y0 = Math.min(y0, y);
        x1 = Math.max(x1, x);
        y1 = Math.max(y1, y);
      }
  return { x0, y0, x1, y1 };
}

/** Whether two rectangles on the torus come within `gap` px. */
function near(
  a: { x: number; y: number; w: number; h: number },
  b: { x: number; y: number; w: number; h: number },
  gap: number,
): boolean {
  const axis = (p: number, pw: number, q: number, qw: number): boolean => {
    const d = modulo(q - p, SIZE);
    // q's start after p's, or before it on the torus.
    return d < pw + gap || SIZE - d < qw + gap;
  };
  return axis(a.x, a.w, b.x, b.w) && axis(a.y, a.h, b.y, b.h);
}

export async function deriveBorderGround(
  root: string,
  recipe: BorderGroundRecipe,
): Promise<{ texture: Raster; swatch: Raster }> {
  const ground = await readRaster(path.join(root, copyOf(recipe.ground)));
  if (ground.width !== SIZE || ground.height !== SIZE)
    throw new Error(`${recipe.ground} is not ${SIZE} x ${SIZE}`);
  const mean = meanOf(ground);
  const texture: Raster = {
    width: SIZE,
    height: SIZE,
    data: new Uint8Array(ground.data),
  };
  mapColours(texture.data, mean, recipe.target, recipe.contrast, 0);
  const random = generator(recipe.seed);
  const placed: { x: number; y: number; w: number; h: number }[] = [];
  const draws: Placed[] = [];
  for (const [layerIndex, layer] of recipe.layers.entries()) {
    const pieces: { raster: Raster; weight: number }[] = [];
    for (const rule of layer.pieces) {
      const raw = await readRaster(path.join(root, copyOf(rule.file)));
      const data = new Uint8Array(raw.data);
      mapColours(
        data,
        mean,
        recipe.target,
        recipe.pieceContrast,
        recipe.pieceBlend,
      );
      pieces.push({
        raster: { width: raw.width, height: raw.height, data },
        weight: rule.weight,
      });
    }
    const total = pieces.reduce((sum, p) => sum + p.weight, 0);
    const wanted = Math.round(layer.perCell * COLUMNS * COLUMNS);
    let laid = 0;
    for (
      let attempt = 0;
      attempt < wanted * 60 && laid < wanted;
      attempt += 1
    ) {
      let roll = random() * total;
      const pick =
        pieces.find((p) => (roll -= p.weight) < 0) ?? pieces[pieces.length - 1];
      const x = Math.floor(random() * SIZE);
      const y = Math.floor(random() * SIZE);
      if (pick === undefined) break;
      const piece = pick.raster;
      const b = boundsOf(piece);
      const box = {
        x: x + b.x0,
        y: y + b.y0,
        w: b.x1 - b.x0 + 1,
        h: b.y1 - b.y0 + 1,
      };
      // Its middle not near where a unit stands in any cell. A disc, not
      // a box, so the pieces do not line up in rows between the units.
      const mx = modulo(box.x + box.w / 2, CELL) - UNIT_SPOT.x;
      const my = modulo(box.y + box.h / 2, CELL) - UNIT_SPOT.y;
      const dx = Math.min(Math.abs(mx), CELL - Math.abs(mx));
      const dy = Math.min(Math.abs(my), CELL - Math.abs(my));
      if (Math.hypot(dx, dy) < layer.clear) continue;
      // Whole inside the first cell, or clear of it (also across the wrap).
      const inFirst =
        box.x >= 2 &&
        box.y >= 2 &&
        box.x + box.w <= CELL - 2 &&
        box.y + box.h <= CELL - 2;
      if (!inFirst && near(box, { x: 0, y: 0, w: CELL, h: CELL }, 0)) continue;
      if (placed.some((other) => near(box, other, 4))) continue;
      placed.push(box);
      draws.push({ piece, x, y, layer: layerIndex });
      laid += 1;
    }
  }
  // Each layer over the earlier ones; inside a layer, by the foot.
  draws.sort(
    (a, b) =>
      a.layer - b.layer || a.y + a.piece.height - (b.y + b.piece.height),
  );
  for (const { piece, x, y } of draws)
    for (let py = 0; py < piece.height; py += 1)
      for (let px = 0; px < piece.width; px += 1) {
        const s = (py * piece.width + px) * 4;
        const a = (piece.data[s + 3] ?? 0) / 255;
        if (a === 0) continue;
        const o = (modulo(y + py, SIZE) * SIZE + modulo(x + px, SIZE)) * 4;
        for (let c = 0; c < 3; c += 1)
          texture.data[o + c] = clamp(
            (piece.data[s + c] ?? 0) * a + (texture.data[o + c] ?? 0) * (1 - a),
          );
        texture.data[o + 3] = 255;
      }
  const swatch: Raster = {
    width: CELL,
    height: CELL,
    data: new Uint8Array(CELL * CELL * 4),
  };
  for (let y = 0; y < CELL; y += 1)
    swatch.data.set(
      texture.data.subarray(y * SIZE * 4, (y * SIZE + CELL) * 4),
      y * CELL * 4,
    );
  return { texture, swatch };
}

// --------------------------------------------------------------- record

export interface BorderGroundsRecord {
  readonly source: string;
  readonly commit: string;
  readonly copies: readonly {
    readonly source: string;
    readonly copy: string;
    readonly sha256: string;
  }[];
  readonly outputs: readonly {
    readonly recipe: string;
    readonly path: string;
    readonly width: number;
    readonly height: number;
    readonly sha256: string;
    readonly pixelSha256: string;
  }[];
}

const outputsOf = (
  recipe: BorderGroundRecipe,
): { texture: string; swatch: string } => ({
  texture: `${BORDER_GROUNDS_DIRECTORY}/${recipe.id}.png`,
  swatch: `${BORDER_GROUNDS_DIRECTORY}/${recipe.id}-swatch.png`,
});

async function readRecord(root: string): Promise<BorderGroundsRecord> {
  return JSON.parse(
    await readFile(path.join(root, BORDER_GROUNDS_RECORD), "utf8"),
  ) as BorderGroundsRecord;
}

async function importSources(from: string): Promise<void> {
  const commit = execFileSync("git", ["-C", from, "rev-parse", "HEAD"], {
    encoding: "utf8",
  }).trim();
  const copies: BorderGroundsRecord["copies"][number][] = [];
  const all = [...new Set(BORDER_GROUND_RECIPES.flatMap(sourcesOf))].sort();
  for (const source of all) {
    const target = path.join(ROOT, copyOf(source));
    await mkdir(path.dirname(target), { recursive: true });
    await copyFile(path.join(from, source), target);
    copies.push({
      source,
      copy: copyOf(source),
      sha256: sha256(await readFile(target)),
    });
  }
  let outputs: BorderGroundsRecord["outputs"] = [];
  try {
    outputs = (await readRecord(ROOT)).outputs;
  } catch {
    // No record yet.
  }
  const record: BorderGroundsRecord = {
    source: "/Users/nadbor/projects/border_marches",
    commit,
    copies,
    outputs,
  };
  await writeFile(
    path.join(ROOT, BORDER_GROUNDS_RECORD),
    `${JSON.stringify(record, null, 2)}\n`,
  );
  process.stdout.write(`copied ${copies.length} files at ${commit}\n`);
}

async function bake(): Promise<void> {
  const record = await readRecord(ROOT);
  const outputs: BorderGroundsRecord["outputs"][number][] = [];
  await mkdir(path.join(ROOT, BORDER_GROUNDS_DIRECTORY), { recursive: true });
  for (const recipe of BORDER_GROUND_RECIPES) {
    const { texture, swatch } = await deriveBorderGround(ROOT, recipe);
    const files = outputsOf(recipe);
    for (const [file, raster] of [
      [files.texture, texture],
      [files.swatch, swatch],
    ] as const) {
      const png = await encodePng(raster);
      await writeFile(path.join(ROOT, file), png);
      outputs.push({
        recipe: recipe.id,
        path: file,
        width: raster.width,
        height: raster.height,
        sha256: sha256(png),
        pixelSha256: pixelSha256(raster),
      });
      process.stdout.write(`${file}\n`);
    }
  }
  await writeFile(
    path.join(ROOT, BORDER_GROUNDS_RECORD),
    `${JSON.stringify({ ...record, outputs }, null, 2)}\n`,
  );
}

async function listPngs(root: string, directory: string): Promise<string[]> {
  const entries = await readdir(path.join(root, directory)).catch(() => []);
  return entries
    .filter((name) => name.endsWith(".png"))
    .map((name) => `${directory}/${name}`);
}

/** Problems of the two grounds (art:validate): none when all is in order. */
export async function borderGroundsProblems(root: string): Promise<string[]> {
  const problems: string[] = [];
  let record: BorderGroundsRecord;
  try {
    record = await readRecord(root);
  } catch (error) {
    return [
      `border grounds: ${BORDER_GROUNDS_RECORD} is unreadable: ${error instanceof Error ? error.message : String(error)}`,
    ];
  }
  const wanted = new Set(BORDER_GROUND_RECIPES.flatMap(sourcesOf));
  const used = new Set(wanted);
  for (const copy of record.copies) {
    if (!used.has(copy.source))
      problems.push(`border grounds: ${copy.copy} is used by no recipe`);
    wanted.delete(copy.source);
    const bytes = await readFile(path.join(root, copy.copy)).catch(() => null);
    if (bytes === null)
      problems.push(`border grounds: ${copy.copy} is missing`);
    else if (createHash("sha256").update(bytes).digest("hex") !== copy.sha256)
      problems.push(
        `border grounds: ${copy.copy} is not the file copied from Border Marches`,
      );
  }
  for (const source of wanted)
    problems.push(`border grounds: ${source} has no recorded copy`);
  const listed = new Set(record.outputs.map((output) => output.path));
  for (const file of await listPngs(root, BORDER_GROUNDS_DIRECTORY))
    if (!listed.has(file))
      problems.push(
        `border grounds: ${file} is not in ${BORDER_GROUNDS_RECORD}`,
      );
  if (problems.length > 0) return problems;
  for (const recipe of BORDER_GROUND_RECIPES) {
    const { texture, swatch } = await deriveBorderGround(root, recipe);
    const files = outputsOf(recipe);
    for (const [file, raster] of [
      [files.texture, texture],
      [files.swatch, swatch],
    ] as const) {
      const output = record.outputs.find((o) => o.path === file);
      if (output === undefined) {
        problems.push(`border grounds: ${file} is not recorded`);
        continue;
      }
      if (pixelSha256(raster) !== output.pixelSha256)
        problems.push(
          `border grounds: ${file} no longer derives from its recipe (bake again)`,
        );
      const bytes = await readFile(path.join(root, file)).catch(() => null);
      if (bytes === null) problems.push(`border grounds: ${file} is missing`);
      else {
        if (sha256(bytes) !== output.sha256)
          problems.push(`border grounds: ${file} is not the baked file`);
        const read = await readRaster(bytes);
        if (pixelSha256(read) !== output.pixelSha256)
          problems.push(
            `border grounds: ${file} does not hold the derived pixels`,
          );
      }
    }
  }
  return problems;
}

async function main(): Promise<void> {
  const [command, argument] = process.argv.slice(2);
  if (command === "import") {
    if (argument === undefined)
      throw new Error("usage: border-grounds.ts import <border-marches-root>");
    await importSources(path.resolve(argument));
  } else if (command === "bake") await bake();
  else if (command === "check") {
    const problems = await borderGroundsProblems(ROOT);
    for (const problem of problems) process.stderr.write(`${problem}\n`);
    if (problems.length > 0) process.exitCode = 1;
    else process.stdout.write("border grounds: ok\n");
  } else
    throw new Error(
      "usage: border-grounds.ts import <border-marches-root> | bake | check",
    );
}

if (process.argv[1]?.endsWith("border-grounds.ts") === true)
  main().catch((error: unknown) => {
    process.stderr.write(
      `${String(error instanceof Error ? error.stack : error)}\n`,
    );
    process.exitCode = 1;
  });
