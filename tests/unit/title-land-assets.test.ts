import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { titleLandProblems } from "../../scripts/art/title-land";
import { TITLE_LAND_PIECES_V7 } from "../../src/assets/title-land-manifest";

/** The title scene's pieces of the board's grounds (bead pulp_wars-3bfe). */
const ROOT = process.cwd();
const record = JSON.parse(
  readFileSync(path.join(ROOT, "src/assets/title-land-pieces.json"), "utf8"),
) as {
  directory: string;
  pieces: {
    id: string;
    source: string;
    x: number;
    y: number;
    width: number;
    height: number;
    wraps: boolean;
  }[];
};

describe("title land pieces", () => {
  it("hold exactly the pixels of the board's textures", async () => {
    for (const piece of record.pieces) {
      const read = (file: string) =>
        sharp(path.join(ROOT, "public", file)).ensureAlpha();
      const cut = await read(piece.source)
        .extract({
          left: piece.x,
          top: piece.y,
          width: piece.width,
          height: piece.height,
        })
        .raw()
        .toBuffer();
      const own = await read(`${record.directory}/${piece.id}.png`)
        .raw()
        .toBuffer();
      expect(own.equals(cut), piece.id).toBe(true);
      // A piece that wraps spans its texture's whole period.
      if (piece.wraps) {
        const { width } = await read(piece.source).metadata();
        expect(piece.x, piece.id).toBe(0);
        expect(piece.width, piece.id).toBe(width);
      }
    }
    expect(await titleLandProblems(ROOT)).toEqual([]);
  });

  it("are all in the manifest, and no other file is beside them", () => {
    expect(
      readdirSync(path.join(ROOT, "public", record.directory)).sort(),
    ).toEqual(record.pieces.map(({ id }) => `${id}.png`).sort());
    expect(Object.keys(TITLE_LAND_PIECES_V7).sort()).toEqual(
      record.pieces.map(({ id }) => id).sort(),
    );
  });
});
