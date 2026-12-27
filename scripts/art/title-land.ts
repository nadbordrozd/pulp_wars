/**
 * The title scene's pieces of ground (bead pulp_wars-3bfe,
 * src/assets/title-land-manifest.ts): the main menu shows only a strip of
 * the board's Snow and a patch each of its regolith, frosting and jungle
 * floor, so it loads those parts of the 960 x 960 textures and not the
 * textures (1.9 MB). Each piece is a lossless crop: its pixels equal the
 * board's.
 *
 *   npm run art:title-land -- bake
 *   npm run art:title-land -- check     # also in art:validate
 *
 * `src/assets/title-land-pieces.json` names each piece's texture and
 * rectangle. Bake again after a texture changed: `check` fails until then.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pixelSha256, readRaster } from "./chibi/pipeline";
import sharp, { type Sharp } from "sharp";

const ROOT = process.cwd();
const RECORD = "src/assets/title-land-pieces.json";

interface PieceRecord {
  readonly id: string;
  readonly source: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

interface Raster {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8Array;
}

async function readRecord(
  root: string,
): Promise<{ directory: string; pieces: readonly PieceRecord[] }> {
  return JSON.parse(await readFile(path.join(root, RECORD), "utf8")) as {
    directory: string;
    pieces: readonly PieceRecord[];
  };
}

/** The piece's rectangle of its texture. */
async function cropOf(root: string, piece: PieceRecord): Promise<Raster> {
  const texture = await readRaster(path.join(root, "public", piece.source));
  const { x, y, width, height } = piece;
  if (x + width > texture.width || y + height > texture.height)
    throw new Error(`title land: ${piece.id} reaches outside its texture`);
  const data = new Uint8Array(width * height * 4);
  for (let row = 0; row < height; row += 1) {
    const from = ((y + row) * texture.width + x) * 4;
    data.set(texture.data.subarray(from, from + width * 4), row * width * 4);
  }
  return { width, height, data };
}

/** The smallest PNG that holds exactly these pixels. */
async function encodeLossless(raster: Raster): Promise<Buffer> {
  const image = (): Sharp =>
    sharp(Buffer.from(raster.data), {
      raw: { width: raster.width, height: raster.height, channels: 4 },
    });
  const options = [
    image().removeAlpha().png({ compressionLevel: 9, palette: false }),
    image()
      .removeAlpha()
      .png({ compressionLevel: 9, palette: false, adaptiveFiltering: true }),
    image().png({
      compressionLevel: 9,
      palette: true,
      quality: 100,
      dither: 0,
      effort: 10,
    }),
  ];
  let best: Buffer | null = null;
  for (const option of options) {
    const bytes = await option.toBuffer();
    if (pixelSha256(await readRaster(bytes)) !== pixelSha256(raster)) continue;
    if (best === null || bytes.length < best.length) best = bytes;
  }
  if (best === null) throw new Error("title land: no lossless encoding");
  return best;
}

async function bake(root: string): Promise<void> {
  const { directory, pieces } = await readRecord(root);
  const folder = path.join(root, "public", directory);
  await mkdir(folder, { recursive: true });
  for (const piece of pieces) {
    const bytes = await encodeLossless(await cropOf(root, piece));
    await writeFile(path.join(folder, `${piece.id}.png`), bytes);
    process.stdout.write(`${piece.id}: ${bytes.length} bytes\n`);
  }
}

/** What is wrong with the pieces, or nothing. */
export async function titleLandProblems(root: string): Promise<string[]> {
  const problems: string[] = [];
  const { directory, pieces } = await readRecord(root);
  for (const piece of pieces) {
    const file = `public/${directory}/${piece.id}.png`;
    const bytes = await readFile(path.join(root, file)).catch(() => null);
    if (bytes === null) {
      problems.push(`title land: ${file} is missing`);
      continue;
    }
    const [read, wanted] = [await readRaster(bytes), await cropOf(root, piece)];
    if (pixelSha256(read) !== pixelSha256(wanted))
      problems.push(
        `title land: ${file} differs from ${piece.source} (bake again)`,
      );
  }
  return problems;
}

async function main(): Promise<void> {
  const [command] = process.argv.slice(2);
  if (command === "bake") await bake(ROOT);
  else if (command === "check") {
    const problems = await titleLandProblems(ROOT);
    for (const problem of problems) process.stderr.write(`${problem}\n`);
    if (problems.length > 0) process.exitCode = 1;
    else process.stdout.write("title land: ok\n");
  } else throw new Error("usage: title-land.ts bake | check");
}

if (process.argv[1]?.endsWith("title-land.ts") === true)
  main().catch((error: unknown) => {
    process.stderr.write(
      `${String(error instanceof Error ? error.stack : error)}\n`,
    );
    process.exitCode = 1;
  });
