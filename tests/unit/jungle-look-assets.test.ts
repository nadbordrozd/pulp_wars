import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  JUNGLE_GROUND_V7,
  JUNGLE_LOOK_URLS_V7,
  JUNGLE_PEAKS_V7,
  JUNGLE_SCENERY_V7,
  JUNGLE_TREES_V7,
} from "../../src/assets/jungle-look-manifest";
import {
  JUNGLE_LOOK_RECORD,
  jungleLookProblems,
  type JungleImportRecord,
} from "../../scripts/art/jungle-look";

/**
 * The jungle look's files (bead pulp_wars-i5xw): copied from Border
 * Marches byte for byte (docs/art/IMPORTED_FROM_BORDER_MARCHES.md).
 */

const ROOT = process.cwd();

async function record(): Promise<JungleImportRecord> {
  return JSON.parse(
    await readFile(path.join(ROOT, JUNGLE_LOOK_RECORD), "utf8"),
  ) as JungleImportRecord;
}

const fileOf = (url: string): string =>
  `public/${url.replace(/^.*?assets\//, "assets/")}`;

describe("the jungle look's imported files", () => {
  it("are each the recorded copy, and nothing else lies in their folder", async () => {
    expect(await jungleLookProblems(ROOT)).toEqual([]);
  });

  it("are every raster of the manifest, at the manifest's sizes", async () => {
    const { files } = await record();
    const recorded = new Map(files.map((file) => [file.destination, file]));
    expect(new Set(JUNGLE_LOOK_URLS_V7.map(fileOf))).toEqual(
      new Set(recorded.keys()),
    );
    for (const sprite of [
      ...JUNGLE_TREES_V7,
      ...JUNGLE_PEAKS_V7,
      ...JUNGLE_SCENERY_V7,
    ]) {
      const file = recorded.get(fileOf(sprite.url));
      expect([file?.width, file?.height], sprite.key).toEqual([
        sprite.width,
        sprite.height,
      ]);
    }
    const ground = recorded.get(fileOf(JUNGLE_GROUND_V7.url));
    expect([ground?.width, ground?.height]).toEqual([
      JUNGLE_GROUND_V7.columns * 80,
      JUNGLE_GROUND_V7.rows * 80,
    ]);
  });

  it("come from Border Marches' jungle and keep its names", async () => {
    const { files, source } = await record();
    expect(source).toContain("border_marches");
    for (const file of files) {
      expect(file.source).toMatch(
        /^public\/assets\/terrain\/(grounds|trees\/jungle|peaks\/jungle|scenery\/jungle|doodads\/jungle)\//,
      );
      expect(path.basename(file.destination)).toBe(path.basename(file.source));
      expect(file.sha256).toMatch(/^[0-9a-f]{64}$/);
    }
  });
});
