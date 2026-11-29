/**
 * The integrity check of the jungle look's imported files (bead
 * pulp_wars-i5xw, docs/art/IMPORTED_FROM_BORDER_MARCHES.md): every PNG
 * copied from Border Marches is listed in `jungle-look.json` with its size
 * and sha256, and is byte for byte that file; no PNG lies in the look's
 * folder unlisted. Part of `npm run art:validate`.
 */
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const JUNGLE_LOOK_DIRECTORY = "public/assets/chibi/terrain/jungle";
export const JUNGLE_LOOK_RECORD = "scripts/art/jungle-look.json";

export interface JungleImportRecord {
  readonly source: string;
  readonly commit: string;
  readonly files: readonly {
    readonly source: string;
    readonly destination: string;
    readonly width: number;
    readonly height: number;
    readonly sha256: string;
  }[];
}

async function listPngs(root: string, directory: string): Promise<string[]> {
  const found: string[] = [];
  const entries = await readdir(path.join(root, directory), {
    withFileTypes: true,
  }).catch(() => []);
  for (const entry of entries) {
    const child = `${directory}/${entry.name}`;
    if (entry.isDirectory()) found.push(...(await listPngs(root, child)));
    else if (entry.name.endsWith(".png")) found.push(child);
  }
  return found;
}

export async function jungleLookProblems(root: string): Promise<string[]> {
  const problems: string[] = [];
  let record: JungleImportRecord;
  try {
    record = JSON.parse(
      await readFile(path.join(root, JUNGLE_LOOK_RECORD), "utf8"),
    ) as JungleImportRecord;
  } catch (error) {
    return [
      `jungle look: ${JUNGLE_LOOK_RECORD} is unreadable: ${error instanceof Error ? error.message : String(error)}`,
    ];
  }
  const listed = new Set(record.files.map((file) => file.destination));
  for (const file of await listPngs(root, JUNGLE_LOOK_DIRECTORY))
    if (!listed.has(file))
      problems.push(`jungle look: ${file} is not in ${JUNGLE_LOOK_RECORD}`);
  for (const file of record.files) {
    const bytes = await readFile(path.join(root, file.destination)).catch(
      () => null,
    );
    if (bytes === null) {
      problems.push(`jungle look: ${file.destination} is missing`);
      continue;
    }
    const sha = createHash("sha256").update(bytes).digest("hex");
    if (sha !== file.sha256)
      problems.push(
        `jungle look: ${file.destination} is not the file copied from Border Marches (sha256 ${sha})`,
      );
    const meta = await sharp(bytes).metadata();
    if (meta.width !== file.width || meta.height !== file.height)
      problems.push(
        `jungle look: ${file.destination} is ${meta.width}x${meta.height}, recorded ${file.width}x${file.height}`,
      );
  }
  return problems;
}
