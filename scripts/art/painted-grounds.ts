/**
 * The painted grounds of bead pulp_wars-hqck (docs/art/TEXTURED_GROUNDS.md,
 * src/assets/painted-grounds-manifest.ts): the Dwarf moss-covered stones,
 * the Martian regolith and the Candy frosting, each one periodic texture of
 * 12 x 12 board cells lit from the south-west. No PixelLab call is made.
 *
 *   npx tsx scripts/art/painted-grounds.ts import <border-marches-root>
 *   npm run art:painted-grounds -- bake
 *   npm run art:painted-grounds -- check     # also in art:validate
 *
 * - The moss and the frosting are painted in code from height fields
 *   (scripts/art/painted-grounds/moss.ts, frosting.ts).
 * - The regolith is Border Marches' regolith ground, recoloured, its
 *   craters relit and a few rocks laid on it (regolith.ts). `import` copies
 *   that one file byte for byte (read-only: nothing is written there) into
 *   `art/imports/border-marches/` and records its hash and the commit.
 * - `bake` writes each texture and its first cell (the swatch the
 *   interface shows alone) and records their hashes; `check` re-derives
 *   them and compares, and the copy with its recorded hash.
 */
import {
  copyFile,
  mkdir,
  readFile,
  readdir,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import { encodePng, pixelSha256, readRaster, sha256 } from "./chibi/pipeline";
import { FROSTING_RECIPE, paintFrosting } from "./painted-grounds/frosting";
import { MOSS_RECIPE, paintMoss } from "./painted-grounds/moss";
import type { Raster } from "./painted-grounds/paint";
import { REGOLITH_RECIPE, paintRegolith } from "./painted-grounds/regolith";

const ROOT = process.cwd();
export const PAINTED_GROUNDS_RECORD = "scripts/art/painted-grounds.json";
export const PAINTED_GROUNDS_DIRECTORY =
  "public/assets/chibi/terrain/painted-grounds";
const COPIES = "art/imports/border-marches";
const CELL = 80;
/** Every texture is 12 x 12 cells. */
export const PAINTED_GROUND_SIZE = 960;

/** The Border Marches file the regolith is made from. */
export const REGOLITH_SOURCE = "public/assets/terrain/grounds/regolith.png";
const copyOf = (source: string): string => `${COPIES}/${source}`;

export type PaintedGroundId = "moss" | "regolith" | "frosting";
export const PAINTED_GROUND_IDS: readonly PaintedGroundId[] = [
  "moss",
  "regolith",
  "frosting",
];

export async function derivePaintedGround(
  root: string,
  id: PaintedGroundId,
): Promise<{ texture: Raster; swatch: Raster }> {
  let texture: Raster;
  if (id === "moss") texture = paintMoss(MOSS_RECIPE);
  else if (id === "frosting") texture = paintFrosting(FROSTING_RECIPE);
  else {
    const source = await readRaster(path.join(root, copyOf(REGOLITH_SOURCE)));
    texture = paintRegolith(source, REGOLITH_RECIPE);
  }
  if (
    texture.width !== PAINTED_GROUND_SIZE ||
    texture.height !== PAINTED_GROUND_SIZE
  )
    throw new Error(`${id} is not ${PAINTED_GROUND_SIZE} px square`);
  const swatch: Raster = {
    width: CELL,
    height: CELL,
    data: new Uint8Array(CELL * CELL * 4),
  };
  for (let y = 0; y < CELL; y += 1)
    swatch.data.set(
      texture.data.subarray(
        y * texture.width * 4,
        (y * texture.width + CELL) * 4,
      ),
      y * CELL * 4,
    );
  return { texture, swatch };
}

// --------------------------------------------------------------- record

export interface PaintedGroundsRecord {
  readonly source: string;
  readonly commit: string;
  readonly copies: readonly {
    readonly source: string;
    readonly copy: string;
    readonly sha256: string;
  }[];
  readonly outputs: readonly {
    readonly ground: string;
    readonly path: string;
    readonly width: number;
    readonly height: number;
    readonly sha256: string;
    readonly pixelSha256: string;
  }[];
}

export const paintedGroundFiles = (
  id: PaintedGroundId,
): { texture: string; swatch: string } => ({
  texture: `${PAINTED_GROUNDS_DIRECTORY}/${id}.png`,
  swatch: `${PAINTED_GROUNDS_DIRECTORY}/${id}-swatch.png`,
});

async function readRecord(root: string): Promise<PaintedGroundsRecord> {
  return JSON.parse(
    await readFile(path.join(root, PAINTED_GROUNDS_RECORD), "utf8"),
  ) as PaintedGroundsRecord;
}

async function writeRecord(record: PaintedGroundsRecord): Promise<void> {
  await writeFile(
    path.join(ROOT, PAINTED_GROUNDS_RECORD),
    `${JSON.stringify(record, null, 2)}\n`,
  );
}

/**
 * The commit of a checkout, read from its `.git` files: nothing is run in
 * the other repository.
 */
async function headCommit(from: string): Promise<string> {
  const git = path.join(from, ".git");
  const head = (await readFile(path.join(git, "HEAD"), "utf8")).trim();
  if (!head.startsWith("ref: ")) return head;
  const ref = head.slice(5);
  const loose = await readFile(path.join(git, ref), "utf8").catch(() => null);
  if (loose !== null) return loose.trim();
  const packed = await readFile(path.join(git, "packed-refs"), "utf8");
  const line = packed.split("\n").find((l) => l.endsWith(` ${ref}`));
  if (line === undefined) throw new Error(`no commit for ${ref} in ${from}`);
  return line.split(" ")[0] ?? "";
}

async function importSource(from: string): Promise<void> {
  const commit = await headCommit(from);
  const target = path.join(ROOT, copyOf(REGOLITH_SOURCE));
  await mkdir(path.dirname(target), { recursive: true });
  await copyFile(path.join(from, REGOLITH_SOURCE), target);
  let outputs: PaintedGroundsRecord["outputs"] = [];
  try {
    outputs = (await readRecord(ROOT)).outputs;
  } catch {
    // No record yet.
  }
  await writeRecord({
    source: "/Users/nadbor/projects/border_marches",
    commit,
    copies: [
      {
        source: REGOLITH_SOURCE,
        copy: copyOf(REGOLITH_SOURCE),
        sha256: sha256(await readFile(target)),
      },
    ],
    outputs,
  });
  process.stdout.write(`copied ${REGOLITH_SOURCE} at ${commit}\n`);
}

async function bake(only?: string): Promise<void> {
  const record = await readRecord(ROOT);
  const outputs = record.outputs.filter(
    (output) => only !== undefined && output.ground !== only,
  );
  await mkdir(path.join(ROOT, PAINTED_GROUNDS_DIRECTORY), { recursive: true });
  for (const id of PAINTED_GROUND_IDS) {
    if (only !== undefined && id !== only) continue;
    const { texture, swatch } = await derivePaintedGround(ROOT, id);
    const files = paintedGroundFiles(id);
    for (const [file, raster] of [
      [files.texture, texture],
      [files.swatch, swatch],
    ] as const) {
      const png = await encodePng(raster);
      await writeFile(path.join(ROOT, file), png);
      outputs.push({
        ground: id,
        path: file,
        width: raster.width,
        height: raster.height,
        sha256: sha256(png),
        pixelSha256: pixelSha256(raster),
      });
      process.stdout.write(`${file}\n`);
    }
  }
  outputs.sort((a, b) => a.path.localeCompare(b.path));
  await writeRecord({ ...record, outputs });
}

async function listPngs(root: string, directory: string): Promise<string[]> {
  const entries = await readdir(path.join(root, directory)).catch(() => []);
  return entries
    .filter((name) => name.endsWith(".png"))
    .map((name) => `${directory}/${name}`);
}

/** Problems of the painted grounds (art:validate): none when all is well. */
export async function paintedGroundsProblems(root: string): Promise<string[]> {
  const problems: string[] = [];
  let record: PaintedGroundsRecord;
  try {
    record = await readRecord(root);
  } catch (error) {
    return [
      `painted grounds: ${PAINTED_GROUNDS_RECORD} is unreadable: ${error instanceof Error ? error.message : String(error)}`,
    ];
  }
  const copy = record.copies.find((c) => c.source === REGOLITH_SOURCE);
  if (copy === undefined || record.copies.length !== 1)
    problems.push(
      `painted grounds: ${PAINTED_GROUNDS_RECORD} must record exactly the copy of ${REGOLITH_SOURCE}`,
    );
  else {
    const bytes = await readFile(path.join(root, copy.copy)).catch(() => null);
    if (bytes === null)
      problems.push(`painted grounds: ${copy.copy} is missing`);
    else if (sha256(bytes) !== copy.sha256)
      problems.push(
        `painted grounds: ${copy.copy} is not the file copied from Border Marches`,
      );
  }
  const listed = new Set(record.outputs.map((output) => output.path));
  for (const file of await listPngs(root, PAINTED_GROUNDS_DIRECTORY))
    if (!listed.has(file))
      problems.push(
        `painted grounds: ${file} is not in ${PAINTED_GROUNDS_RECORD}`,
      );
  if (problems.length > 0) return problems;
  for (const id of PAINTED_GROUND_IDS) {
    const { texture, swatch } = await derivePaintedGround(root, id);
    const files = paintedGroundFiles(id);
    for (const [file, raster] of [
      [files.texture, texture],
      [files.swatch, swatch],
    ] as const) {
      const output = record.outputs.find((o) => o.path === file);
      if (output === undefined) {
        problems.push(`painted grounds: ${file} is not recorded`);
        continue;
      }
      if (pixelSha256(raster) !== output.pixelSha256)
        problems.push(
          `painted grounds: ${file} no longer derives from its recipe (bake again)`,
        );
      const bytes = await readFile(path.join(root, file)).catch(() => null);
      if (bytes === null) problems.push(`painted grounds: ${file} is missing`);
      else {
        if (sha256(bytes) !== output.sha256)
          problems.push(`painted grounds: ${file} is not the baked file`);
        const read = await readRaster(bytes);
        if (pixelSha256(read) !== output.pixelSha256)
          problems.push(
            `painted grounds: ${file} does not hold the derived pixels`,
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
      throw new Error("usage: painted-grounds.ts import <border-marches-root>");
    await importSource(path.resolve(argument));
  } else if (command === "bake") await bake(argument);
  else if (command === "check") {
    const problems = await paintedGroundsProblems(ROOT);
    for (const problem of problems) process.stderr.write(`${problem}\n`);
    if (problems.length > 0) process.exitCode = 1;
    else process.stdout.write("painted grounds: ok\n");
  } else
    throw new Error(
      "usage: painted-grounds.ts import <border-marches-root> | bake [ground] | check",
    );
}

if (process.argv[1]?.endsWith("painted-grounds.ts") === true)
  main().catch((error: unknown) => {
    process.stderr.write(
      `${String(error instanceof Error ? error.stack : error)}\n`,
    );
    process.exitCode = 1;
  });
