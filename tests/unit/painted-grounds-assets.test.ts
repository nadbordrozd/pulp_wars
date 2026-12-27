import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import {
  factionGrassTilesV7,
  FACTION_GRASS_TILES_V7,
} from "../../src/assets/faction-grass-manifest";
import {
  PAINTED_GROUND_URLS_V7,
  PAINTED_GROUNDS_V7,
  paintedGroundsEnabledV7,
} from "../../src/assets/painted-grounds-manifest";
import {
  PAINTED_GROUNDS_DIRECTORY,
  PAINTED_GROUNDS_RECORD,
  REGOLITH_SOURCE,
  paintedGroundsProblems,
  type PaintedGroundsRecord,
} from "../../scripts/art/painted-grounds";

/**
 * The painted grounds of bead pulp_wars-hqck (docs/art/TEXTURED_GROUNDS.md):
 * the Dwarf moss-covered stones, the Martian regolith and the Candy
 * frosting, each one texture of 12 x 12 cells baked in code.
 */

const ROOT = process.cwd();

const fileOf = (url: string): string =>
  `public/${url.replace(/^.*?assets\//, "assets/")}`;

async function record(): Promise<PaintedGroundsRecord> {
  return JSON.parse(
    await readFile(path.join(ROOT, PAINTED_GROUNDS_RECORD), "utf8"),
  ) as PaintedGroundsRecord;
}

async function read(file: string): Promise<{
  data: Buffer;
  width: number;
  height: number;
}> {
  const { data, info } = await sharp(path.join(ROOT, file))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

const lumaAt = (data: Buffer, i: number): number =>
  0.299 * (data[i * 4] ?? 0) +
  0.587 * (data[i * 4 + 1] ?? 0) +
  0.114 * (data[i * 4 + 2] ?? 0);

describe("the painted grounds", () => {
  it("derive from their recipes and recorded copy, and nothing else lies in their folder", async () => {
    expect(await paintedGroundsProblems(ROOT)).toEqual([]);
  });

  it("are the manifest's files: three opaque textures of 12 x 12 cells and their swatches", async () => {
    const { outputs, copies, commit } = await record();
    expect(new Set(PAINTED_GROUND_URLS_V7.map(fileOf))).toEqual(
      new Set(outputs.map((output) => output.path)),
    );
    for (const output of outputs)
      expect(output.path.startsWith(`${PAINTED_GROUNDS_DIRECTORY}/`)).toBe(
        true,
      );
    for (const ground of Object.values(PAINTED_GROUNDS_V7)) {
      expect([ground.columns, ground.rows]).toEqual([12, 12]);
      const texture = await read(fileOf(ground.url));
      expect([texture.width, texture.height]).toEqual([960, 960]);
      for (let i = 3; i < texture.data.length; i += 4)
        if (texture.data[i] !== 255)
          throw new Error(`${ground.url} is not opaque`);
      const swatch = await read(fileOf(ground.swatchUrl));
      expect([swatch.width, swatch.height]).toEqual([80, 80]);
      // The swatch is the texture's first cell.
      for (let y = 0; y < 80; y += 1)
        for (let x = 0; x < 80; x += 1)
          for (let c = 0; c < 4; c += 1)
            if (
              swatch.data[(y * 80 + x) * 4 + c] !==
              texture.data[(y * 960 + x) * 4 + c]
            )
              throw new Error(`${ground.swatchUrl} is not the first cell`);
    }
    // The regolith's source, copied byte for byte from Border Marches.
    expect(commit).toMatch(/^[0-9a-f]{40}$/);
    expect(copies.map((copy) => [copy.source, copy.copy])).toEqual([
      [REGOLITH_SOURCE, `art/imports/border-marches/${REGOLITH_SOURCE}`],
    ]);
  });

  it("keep each ground's mean colour, so the territories keep their values and rank", async () => {
    // The old means (docs/art/FACTION_GRASS.md): Dwarf #849270, Martian
    // #b36a45, Candy #a5dabd.
    for (const [faction, mean] of [
      ["DWARF", [0x84, 0x92, 0x70]],
      ["MARTIAN", [0xb3, 0x6a, 0x45]],
      ["CANDY", [0xa5, 0xda, 0xbd]],
    ] as const) {
      const { data, width, height } = await read(
        fileOf(PAINTED_GROUNDS_V7[faction].url),
      );
      const sum = [0, 0, 0];
      for (let i = 0; i < width * height; i += 1)
        for (let c = 0; c < 3; c += 1)
          sum[c] = (sum[c] ?? 0) + (data[i * 4 + c] ?? 0);
      for (const [c, value] of mean.entries())
        expect(
          Math.abs((sum[c] ?? 0) / (width * height) - value),
          `${faction} ${c}`,
        ).toBeLessThan(3);
    }
  });

  it("carry no dot lattice in the moss (the old quilt's vertical lines)", async () => {
    // The old Dwarf quilt copied an ordered dither of dot columns: a pixel
    // matched the one four rows down better than the one three rows down
    // (and eight better than seven). The painted moss falls off smoothly.
    const { data, width, height } = await read(
      fileOf(PAINTED_GROUNDS_V7.DWARF.url),
    );
    const luma = Float64Array.from({ length: width * height }, (_, i) =>
      lumaAt(data, i),
    );
    let mean = 0;
    for (const v of luma) mean += v;
    mean /= luma.length;
    const correlation = (dx: number, dy: number): number => {
      let sum = 0;
      let norm = 0;
      for (let y = 0; y < height; y += 1)
        for (let x = 0; x < width; x += 1) {
          const a = (luma[y * width + x] ?? 0) - mean;
          const b =
            (luma[((y + dy) % height) * width + ((x + dx) % width)] ?? 0) -
            mean;
          sum += a * b;
          norm += a * a;
        }
      return sum / norm;
    };
    for (const [dx, dy] of [
      [0, 1],
      [1, 0],
    ] as const) {
      let last = 1;
      for (let k = 1; k <= 8; k += 1) {
        const next = correlation(dx * k, dy * k);
        expect(next, `${dx * k},${dy * k}`).toBeLessThan(last);
        last = next;
      }
    }
  });

  it("keep the Candy icing from being a flat sheet (bead pulp_wars-w88r)", async () => {
    // The frosting before it was airbrushed: 0.9% of its pixels stepped
    // away from the next one, and 37 of its 144 cells were all but one
    // tone. The icing has 9.1% and none; the Snow 13.7% and none.
    const { data, width, height } = await read(
      fileOf(PAINTED_GROUNDS_V7.CANDY.url),
    );
    const luma = Float64Array.from({ length: width * height }, (_, i) =>
      lumaAt(data, i),
    );
    const spread = (values: readonly number[]): number => {
      const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
      return Math.sqrt(
        values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length,
      );
    };
    // Blocks of the picture, `side` px wide.
    const blocks = (side: number): number[][] => {
      const out: number[][] = [];
      for (let y = 0; y < height; y += side)
        for (let x = 0; x < width; x += side) {
          const block: number[] = [];
          for (let j = 0; j < side; j += 1)
            for (let i = 0; i < side; i += 1)
              block.push(luma[(y + j) * width + x + i] ?? 0);
          out.push(block);
        }
      return out;
    };

    // Crisp edges between flat tones.
    let steps = 0;
    for (let y = 0; y < height; y += 1)
      for (let x = 0; x < width; x += 1)
        if (
          Math.abs(
            (luma[y * width + x] ?? 0) -
              (luma[y * width + ((x + 1) % width)] ?? 0),
          ) >= 6
        )
          steps += 1;
    expect(steps / luma.length).toBeGreaterThan(0.07);
    // Some relief in every cell a player looks at.
    expect(Math.min(...blocks(80).map(spread))).toBeGreaterThan(4);
    // Squinted (8 x 8 px to one) it still has relief, but stays about as
    // quiet as the Snow (7.7).
    const squint = spread(
      blocks(8).map((block) => block.reduce((sum, v) => sum + v, 0) / 64),
    );
    expect(squint).toBeGreaterThan(7);
    expect(squint).toBeLessThan(9.5);
  });

  it("stand in for the old Dwarf, Martian and Candy grounds, and turn off", () => {
    for (const faction of ["DWARF", "MARTIAN", "CANDY"] as const) {
      const tiles = FACTION_GRASS_TILES_V7.filter((t) => t.id === faction);
      expect(tiles).toHaveLength(1);
      expect(tiles[0]?.url).toBe(PAINTED_GROUNDS_V7[faction].url);
      expect(tiles[0]?.world?.swatchUrl).toBe(
        PAINTED_GROUNDS_V7[faction].swatchUrl,
      );
      const before = factionGrassTilesV7({
        jungle: true,
        borderGrounds: true,
        paintedGrounds: false,
      }).filter((t) => t.id === faction);
      expect(before.length).toBeGreaterThan(0);
      expect(
        before.some((t) => t.url === PAINTED_GROUNDS_V7[faction].url),
      ).toBe(false);
    }
    expect(paintedGroundsEnabledV7("")).toBe(true);
    expect(paintedGroundsEnabledV7("?painted-grounds=0")).toBe(false);
    expect(paintedGroundsEnabledV7("?painted-grounds=off")).toBe(false);
    expect(paintedGroundsEnabledV7("?painted-grounds=false")).toBe(false);
    expect(paintedGroundsEnabledV7("?painted-grounds=1")).toBe(true);
    expect(paintedGroundsEnabledV7("?painted-grounds=bogus")).toBe(true);
  });
});
