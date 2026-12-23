import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import {
  BORDER_GROUND_URLS_V7,
  BOG_GROUND_V7,
  SNOW_GROUND_V7,
} from "../../src/assets/border-grounds-manifest";
import {
  BORDER_GROUNDS_DIRECTORY,
  BORDER_GROUNDS_RECORD,
  BORDER_GROUND_RECIPES,
  borderGroundsProblems,
  type BorderGroundsRecord,
} from "../../scripts/art/border-grounds";

/**
 * The Cult bog and the Snow of bead pulp_wars-0ply
 * (docs/art/IMPORTED_FROM_BORDER_MARCHES.md): adapted in code from Border
 * Marches' swamp and snow grounds, whose copies lie in the repository.
 */

const ROOT = process.cwd();

const fileOf = (url: string): string =>
  `public/${url.replace(/^.*?assets\//, "assets/")}`;

async function record(): Promise<BorderGroundsRecord> {
  return JSON.parse(
    await readFile(path.join(ROOT, BORDER_GROUNDS_RECORD), "utf8"),
  ) as BorderGroundsRecord;
}

async function meanOf(file: string): Promise<{
  rgb: number[];
  luma: number;
  opaque: boolean;
  width: number;
  height: number;
}> {
  const { data, info } = await sharp(path.join(ROOT, file))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const rgb = [0, 0, 0];
  let opaque = true;
  const count = info.width * info.height;
  for (let i = 0; i < count; i += 1) {
    for (let c = 0; c < 3; c += 1)
      rgb[c] = (rgb[c] ?? 0) + (data[i * 4 + c] ?? 0);
    if ((data[i * 4 + 3] ?? 0) !== 255) opaque = false;
  }
  const [r = 0, g = 0, b = 0] = rgb.map((v) => v / count);
  return {
    rgb: [r, g, b],
    luma: (0.299 * r + 0.587 * g + 0.114 * b) / 255,
    opaque,
    width: info.width,
    height: info.height,
  };
}

describe("the grounds adapted from Border Marches", () => {
  it("derive from their recorded copies, and nothing else lies in their folder", async () => {
    expect(await borderGroundsProblems(ROOT)).toEqual([]);
  });

  it("are the manifest's files: two textures of 12 x 12 cells and their swatches", async () => {
    const { outputs } = await record();
    expect(new Set(BORDER_GROUND_URLS_V7.map(fileOf))).toEqual(
      new Set(outputs.map((output) => output.path)),
    );
    for (const ground of [BOG_GROUND_V7, SNOW_GROUND_V7]) {
      expect(ground.columns).toBe(12);
      expect(ground.rows).toBe(12);
      const texture = await meanOf(fileOf(ground.url));
      expect([texture.width, texture.height]).toEqual([960, 960]);
      expect(texture.opaque).toBe(true);
      const swatch = await meanOf(fileOf(ground.swatchUrl));
      expect([swatch.width, swatch.height]).toEqual([80, 80]);
    }
    for (const output of outputs)
      expect(output.path.startsWith(`${BORDER_GROUNDS_DIRECTORY}/`)).toBe(true);
  });

  it("copy every source file byte for byte, at a recorded Border Marches commit", async () => {
    const { copies, commit } = await record();
    expect(commit).toMatch(/^[0-9a-f]{40}$/);
    const sources = new Set(
      BORDER_GROUND_RECIPES.flatMap((recipe) => [
        recipe.ground,
        ...recipe.layers.flatMap((layer) => layer.pieces.map((p) => p.file)),
      ]),
    );
    expect(new Set(copies.map((copy) => copy.source))).toEqual(sources);
    for (const copy of copies)
      expect(copy.copy).toBe(`art/imports/border-marches/${copy.source}`);
  });

  it("keep the bog the olive the Cult was tuned against, and the snow under the white of the units", async () => {
    // The six bog tiles' mean is #76805a (docs/art/FACTION_GRASS.md): the
    // rank, the spill, the forest bake and the foothills stay as they were.
    const bog = await meanOf(fileOf(BOG_GROUND_V7.url));
    for (const [c, value] of [0x76, 0x80, 0x5a].entries())
      expect(Math.abs((bog.rgb[c] ?? 0) - value), `bog ${c}`).toBeLessThan(4);
    // A pale blue-grey snow a step under the units' white (#f5f8fc).
    const snow = await meanOf(fileOf(SNOW_GROUND_V7.url));
    expect(snow.luma).toBeGreaterThan(0.75);
    expect(snow.luma).toBeLessThan(0.88);
    expect(snow.rgb[2]).toBeGreaterThan(snow.rgb[0] ?? 0);
  });
});
