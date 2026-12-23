import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it, vi } from "vitest";
import record from "../../src/assets/chibi-mountain-ranges.json";
import { CHIBI_MOUNTAIN_ART_SET_V7 } from "../../src/assets/chibi-mountain-ranges-manifest";
import {
  createChibiMassifArtV7,
  type ChibiMassifArtV7,
  type MassifPlacementV7,
} from "../../src/render/canvas/chibi-massif-v7";
import {
  FACTION_GRASS_IDS_V7,
  NEUTRAL_GROUND_ID_V7,
} from "../../src/render/canvas/faction-grass-v7";
import {
  MOUNTAIN_FEET_ENABLED_V7,
  MOUNTAIN_FEET_V7,
  MOUNTAIN_FOOT_GROUND_COLOURS_V7,
  MOUNTAIN_FOOT_ROCK_V7,
  groundedMountainPixelsV7,
  mountainFeetEnabledV7,
  mountainFootDetailsV7,
  mountainFootGroundV7,
  mountainFootProfileV7,
  mountainFootTonesV7,
  mountainRockPixelV7,
  type MountainFootGroundV7,
  type MountainFootProfileV7,
} from "../../src/render/canvas/mountain-feet-v7";
import {
  CELL,
  covered,
  fakeRasters,
  ghostsOf,
  hide,
  paintBoard,
  paintsOn,
  terrainArt,
  terrainBoard,
} from "../fixtures/v7-terrain-board";

/**
 * Mountain feet (bead pulp_wars-ng3a, docs/art/COMPOSED_TERRAIN.md): the
 * massif pieces and the mined mountain grow out of the ground. A darkened
 * base is baked into each piece (no contact shadow, bead pulp_wars-3qrr); a
 * turf of the local ground, tufts, boulders and scree, placed by the piece's
 * cell, break the base line with no dark edge at its bottom; nothing
 * touches a Mine's timber or cart, nothing is drawn on fog, and
 * `?mountain-feet=0` brings the old look back.
 */

const ROCK_LIT = MOUNTAIN_FOOT_ROCK_V7.lit;
const BROWN = [0x6f, 0x49, 0x33] as const;
/** The darkest slate of a crease at a ridge's foot, from the real set. */
const SLATE = [0x36, 0x34, 0x37] as const;
const CREASE = [...SLATE, 255];

/**
 * A hand-built piece `width` wide whose footprint (the bottom 80 of
 * `height` rows) holds a rock triangle with its apex at the top and its
 * base on row `foot`; `brown` columns end in two brown (timber) pixels.
 */
function piece(
  width: number,
  height: number,
  foot: number,
  brown: readonly number[] = [],
): Uint8ClampedArray {
  const pixels = new Uint8ClampedArray(width * height * 4);
  const top = height - 80;
  const half = width / 2;
  for (let y = 10; y <= foot; y += 1) {
    const reach = ((y - 10) / (foot - 10)) * (half - 4);
    for (let x = 0; x < width; x += 1) {
      if (Math.abs(x + 0.5 - half) > reach) continue;
      const colour =
        brown.includes(x) && y >= foot - 1 ? BROWN : (ROCK_LIT as never);
      pixels.set([...colour, 255], ((top + y) * width + x) * 4);
    }
  }
  return pixels;
}

const pixelAt = (
  data: Uint8ClampedArray,
  width: number,
  x: number,
  y: number,
): number[] =>
  Array.from(data.subarray((y * width + x) * 4, (y * width + x) * 4 + 4));

async function decodePng(file: string): Promise<{
  width: number;
  height: number;
  data: Uint8ClampedArray;
}> {
  const { data, info } = await sharp(await readFile(file))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  return {
    width: info.width,
    height: info.height,
    data: new Uint8ClampedArray(data),
  };
}

const luma = (rgb: readonly number[]): number =>
  0.3 * (rgb[0] ?? 0) + 0.59 * (rgb[1] ?? 0) + 0.11 * (rgb[2] ?? 0);

describe("the switch", () => {
  it("is on by default and the query string overrides it", () => {
    expect(MOUNTAIN_FEET_ENABLED_V7).toBe(true);
    expect(mountainFeetEnabledV7("")).toBe(true);
    for (const off of ["0", "off", "false", " OFF "])
      expect(mountainFeetEnabledV7(`?art=chibi&mountain-feet=${off}`)).toBe(
        false,
      );
    expect(mountainFeetEnabledV7("?mountain-feet=1")).toBe(true);
    expect(mountainFeetEnabledV7("?mountain-feet=what")).toBe(true);
  });
});

describe("the ground a foot stands on", () => {
  it("is Snow over everything, else the faction's ground, else the default", () => {
    expect(mountainFootGroundV7({})).toBe("NEUTRAL");
    expect(mountainFootGroundV7({ factionGrass: "UNDEAD" })).toBe("UNDEAD");
    expect(
      mountainFootGroundV7({
        factionGrass: "DINOSAUR",
        snow: { edges: 0, variant: 1 },
      }),
    ).toBe("SNOW");
  });

  it("has a colour for every ground, and tones that step from shade to light", () => {
    const grounds: MountainFootGroundV7[] = [
      NEUTRAL_GROUND_ID_V7,
      ...FACTION_GRASS_IDS_V7,
      "SNOW",
    ];
    expect(Object.keys(MOUNTAIN_FOOT_GROUND_COLOURS_V7).sort()).toEqual(
      [...grounds].sort(),
    );
    for (const ground of grounds) {
      const tones = mountainFootTonesV7(ground);
      expect(luma(tones.shade), ground).toBeLessThan(luma(tones.mid));
      expect(luma(tones.mid), ground).toBeLessThan(luma(tones.light));
    }
  });

  it("matches the mean colour of the ground files the board draws", async () => {
    const files: Partial<Record<MountainFootGroundV7, string>> = {
      NEUTRAL: "faction-grass/world/chibi-neutral-ground.png",
      UNDEAD: "faction-grass/world/chibi-undead-ground.png",
      DINOSAUR: "jungle/ground/jungle.png",
      DWARF: "faction-grass/world/chibi-dwarf-ground.png",
      GOBLIN: "faction-grass/world/chibi-goblin-ground.png",
      MARTIAN: "faction-grass/world/chibi-martian-ground.png",
      CANDY: "faction-grass/chibi-candy-grass-1.png",
      CULT: "border-grounds/bog.png",
      SNOW: "border-grounds/snow.png",
    };
    for (const [ground, file] of Object.entries(files)) {
      const image = await decodePng(
        path.join("public/assets/chibi/terrain", file),
      );
      const mean = [0, 0, 0];
      const count = image.width * image.height;
      for (let i = 0; i < count; i += 1)
        for (let c = 0; c < 3; c += 1)
          mean[c] = (mean[c] ?? 0) + (image.data[i * 4 + c] ?? 0) / count;
      const table =
        MOUNTAIN_FOOT_GROUND_COLOURS_V7[ground as MountainFootGroundV7];
      for (let c = 0; c < 3; c += 1)
        expect(
          Math.abs((mean[c] ?? 0) - (table[c] ?? 0)),
          `${ground} channel ${c}`,
        ).toBeLessThanOrEqual(12);
    }
  });
});

describe("the foot profile", () => {
  it("finds each column's lowest rock and which columns take foothills", () => {
    const pixels = piece(80, 104, 70);
    const profile = mountainFootProfileV7(pixels, 80, 104);
    expect(profile.width).toBe(80);
    // The triangle's base row is the lowest paint of its middle columns.
    expect(profile.lowest[40]).toBe(70);
    expect(profile.foot[40]).toBe(true);
    // Columns with no paint have no foot.
    expect(profile.lowest[0]).toBe(-1);
    expect(profile.foot[0]).toBe(false);
  });

  it("takes a column whose rock ends high in the footprint as a foot", () => {
    // Bead pulp_wars-hx14: a tall ridge's flank ends up to 59 rows over the
    // cell's bottom, and that edge is as bare a foot as any other.
    const pixels = piece(80, 104, 25);
    const profile = mountainFootProfileV7(pixels, 80, 104);
    expect(profile.lowest[40]).toBe(25);
    for (let x = 0; x < 80; x += 1)
      expect(profile.foot[x], `column ${x}`).toBe(
        (profile.lowest[x] ?? -1) >= 0,
      );
    expect(profile.foot.filter(Boolean).length).toBeGreaterThan(60);
  });

  it("takes a massif piece's dark crease at the foot as a foot, with its neighbours", () => {
    // Bead pulp_wars-hx14: the slate of a crease between two peaks is too
    // dark to count as rock; on a massif piece it cleared seven or eight
    // columns either side of it as if it were a Mine's timber.
    const pixels = piece(80, 104, 70);
    const top = 104 - 80;
    for (let y = 66; y <= 70; y += 1)
      pixels.set(CREASE, ((top + y) * 80 + 40) * 4);
    expect(mountainRockPixelV7(...SLATE)).toBe(false);
    const profile = mountainFootProfileV7(pixels, 80, 104);
    for (let x = 0; x < 80; x += 1)
      expect(profile.foot[x], `column ${x}`).toBe(
        (profile.lowest[x] ?? -1) >= 0,
      );
    // Only a Mine keeps such a column and its neighbours clear.
    const mine = mountainFootProfileV7(pixels, 80, 104, { mine: true });
    expect(mine.foot[40]).toBe(false);
    expect(mine.foot[40 + MOUNTAIN_FEET_V7.keepClear]).toBe(false);
  });

  it("keeps a Mine's timber and cart clear, with a margin", () => {
    const profile = mountainFootProfileV7(piece(80, 104, 70, [40]), 80, 104, {
      mine: true,
    });
    const { keepClear } = MOUNTAIN_FEET_V7;
    for (let x = 40 - keepClear; x <= 40 + keepClear; x += 1)
      expect(profile.foot[x], `column ${x}`).toBe(false);
    expect(profile.foot[40 - keepClear - 1]).toBe(true);
    expect(profile.foot[40 + keepClear + 1]).toBe(true);
  });

  it("tells rock from timber, ore and the tunnel", () => {
    expect(mountainRockPixelV7(0x9d, 0x9c, 0x92)).toBe(true);
    expect(mountainRockPixelV7(0x5c, 0x5a, 0x64)).toBe(true);
    expect(mountainRockPixelV7(0x4e, 0x44, 0x46)).toBe(true);
    expect(mountainRockPixelV7(...BROWN)).toBe(false);
    expect(mountainRockPixelV7(5, 5, 5)).toBe(false);
    expect(mountainRockPixelV7(176, 138, 104)).toBe(false);
  });

  it("keeps the real mined mountain's entrance and cart clear", async () => {
    const mine = await decodePng(record.mines[0]?.path ?? "missing-mine.png");
    const profile = mountainFootProfileV7(mine.data, mine.width, mine.height, {
      mine: true,
    });
    // Timber posts at columns 27..34, the cart at 36..51 (master pixels).
    for (let x = 27; x <= 51; x += 1)
      expect(profile.foot[x], `column ${x}`).toBe(false);
    // The rock either side still takes its turf.
    expect(profile.foot.slice(4, 20).some(Boolean)).toBe(true);
    expect(profile.foot.slice(56, 76).some(Boolean)).toBe(true);
  });
});

describe("the grounded body", () => {
  const width = 80;
  const height = 104;
  const top = height - 80;
  const foot = 70;
  const source = piece(width, height, foot, [20]);
  const grounded = groundedMountainPixelsV7(source, width, height);
  const { occlusion } = MOUNTAIN_FEET_V7;

  it("darkens the lowest rock rows in steps and leaves the rest alone", () => {
    expect(pixelAt(grounded, width, 40, top + foot)).toEqual([
      ...ROCK_LIT.map((c) => Math.round(c * (occlusion[0] ?? 1))),
      255,
    ]);
    expect(pixelAt(grounded, width, 40, top + foot - 1)).toEqual([
      ...ROCK_LIT.map((c) => Math.round(c * (occlusion[1] ?? 1))),
      255,
    ]);
    const above = top + foot - occlusion.length;
    for (let y = 0; y <= above; y += 1)
      for (let x = 0; x < width; x += 1)
        expect(pixelAt(grounded, width, x, y)).toEqual(
          pixelAt(source, width, x, y),
        );
  });

  it("never touches a pixel that is not rock", () => {
    // Column 20 ends in timber: those pixels keep their colour.
    const y =
      top + (mountainFootProfileV7(source, width, height).lowest[20] ?? 0);
    expect(pixelAt(grounded, width, 20, y)).toEqual([...BROWN, 255]);
  });

  it("casts no contact shadow: the clear pixels around the foot stay clear", () => {
    // Bead pulp_wars-3qrr: a dark band under the turf made the mountains
    // float, so nothing is drawn on the ground under or beside the foot.
    for (let y = 0; y < height; y += 1)
      for (let x = 0; x < width; x += 1)
        if (pixelAt(source, width, x, y)[3] === 0)
          expect(pixelAt(grounded, width, x, y), `${x},${y}`).toEqual([
            0, 0, 0, 0,
          ]);
    expect(pixelAt(grounded, width, 40, top + foot + 1)).toEqual([0, 0, 0, 0]);
    // Only rock pixels change, and only by darkening.
    for (let y = top; y < height; y += 1)
      for (let x = 0; x < width; x += 1) {
        const before = pixelAt(source, width, x, y);
        const after = pixelAt(grounded, width, x, y);
        expect(after[3]).toBe(before[3]);
        expect(luma(after)).toBeLessThanOrEqual(luma(before));
      }
  });
});

describe("the foothills", () => {
  const width = 160;
  const pixels = piece(width, 128, 72);
  const profile = mountainFootProfileV7(pixels, width, 128);
  const rows = MOUNTAIN_FEET_V7.detailRows;
  const offset = 80 - rows;
  const grounds: MountainFootGroundV7[] = ["NEUTRAL", "UNDEAD"];
  const details = mountainFootDetailsV7(profile, { x: 3, y: 5 }, grounds);

  const painted = (data: Uint8ClampedArray): [number, number, number[]][] => {
    const out: [number, number, number[]][] = [];
    for (let row = 0; row < rows; row += 1)
      for (let x = 0; x < width; x += 1) {
        const px = pixelAt(data, width, x, row);
        if ((px[3] ?? 0) > 0) out.push([x, row + offset, px]);
      }
    return out;
  };

  it("are a raster as wide as the piece over the bottom of its footprint", () => {
    expect(details.length).toBe(width * rows * 4);
    expect(painted(details).length).toBeGreaterThan(100);
  });

  it("are the same for the same cell, and differ from cell to cell", () => {
    expect(mountainFootDetailsV7(profile, { x: 3, y: 5 }, grounds)).toEqual(
      details,
    );
    expect(mountainFootDetailsV7(profile, { x: 4, y: 5 }, grounds)).not.toEqual(
      details,
    );
  });

  it("are opaque pixel art, only on foot columns, near the foot", () => {
    const maxTurf =
      MOUNTAIN_FEET_V7.turfBase +
      MOUNTAIN_FEET_V7.turfClumpExtra +
      MOUNTAIN_FEET_V7.bladeExtra[1];
    for (const [x, y, px] of painted(details)) {
      expect(px[3]).toBe(255);
      expect(profile.foot[x], `column ${x}`).toBe(true);
      const low = profile.lowest[x] ?? 0;
      expect(y).toBeGreaterThanOrEqual(low - maxTurf);
      expect(y).toBeLessThanOrEqual(low + 8);
    }
  });

  it("take the tones of the ground under each column, or the rock's", () => {
    const allowed = (ground: MountainFootGroundV7): Set<string> => {
      const tones = mountainFootTonesV7(ground);
      return new Set(
        [
          tones.shade,
          tones.mid,
          tones.light,
          MOUNTAIN_FOOT_GROUND_COLOURS_V7[ground],
          ...Object.values(MOUNTAIN_FOOT_ROCK_V7),
        ].map((rgb) => rgb.join(",")),
      );
    };
    const west = allowed("NEUTRAL");
    const east = allowed("UNDEAD");
    for (const [x, , px] of painted(details))
      expect(
        (x < CELL ? west : east).has(px.slice(0, 3).join(",")),
        `column ${x}: ${px.join(",")}`,
      ).toBe(true);
    // Both grounds are really used.
    const colours = new Set(
      painted(details).map(([, , px]) => px.slice(0, 3).join(",")),
    );
    expect([...colours].some((c) => west.has(c) && !east.has(c))).toBe(true);
    expect([...colours].some((c) => east.has(c) && !west.has(c))).toBe(true);
  });

  it("pile white drifts on Snow", () => {
    const snow = mountainFootDetailsV7(profile, { x: 3, y: 5 }, [
      "SNOW",
      "SNOW",
    ]);
    const white = mountainFootTonesV7("SNOW").light.join(",");
    expect(
      painted(snow).filter(([, , px]) => px.slice(0, 3).join(",") === white)
        .length,
    ).toBeGreaterThan(20);
  });

  it("have no dark edge at the bottom, where the turf meets the ground", () => {
    // Bead pulp_wars-3qrr: shade pixels at the turf's foot read as a shadow
    // under it, so every column's lowest ground-toned pixel is mid or light.
    const cases: [{ x: number; y: number }, MountainFootGroundV7[]][] = [
      [{ x: 3, y: 5 }, grounds],
      [{ x: 8, y: 2 }, ["DINOSAUR", "NEUTRAL"]],
      [{ x: 3, y: 5 }, ["SNOW", "SNOW"]],
      [{ x: 11, y: 7 }, ["SNOW", "UNDEAD"]],
    ];
    for (const [at, cells] of cases) {
      const data = mountainFootDetailsV7(profile, at, cells);
      let columns = 0;
      for (let x = 0; x < width; x += 1) {
        let lowest: number[] | undefined;
        for (let row = rows - 1; row >= 0 && lowest === undefined; row -= 1) {
          const px = pixelAt(data, width, x, row);
          if ((px[3] ?? 0) > 0) lowest = px;
        }
        if (lowest === undefined) continue;
        columns += 1;
        const shade = mountainFootTonesV7(
          cells[Math.min(cells.length - 1, Math.floor(x / CELL))] ?? "NEUTRAL",
        ).shade;
        expect(
          lowest.slice(0, 3),
          `${cells.join("/")} column ${x}`,
        ).not.toEqual([...shade]);
      }
      expect(columns).toBeGreaterThan(60);
    }
  });

  it("leave a Mine's timber and cart alone", () => {
    const mine = piece(80, 104, 72, [38, 39, 40, 41]);
    const mineProfile: MountainFootProfileV7 = mountainFootProfileV7(
      mine,
      80,
      104,
      { mine: true },
    );
    const mineDetails = mountainFootDetailsV7(mineProfile, { x: 0, y: 0 }, [
      "NEUTRAL",
    ]);
    for (let row = 0; row < rows; row += 1)
      for (let x = 38 - MOUNTAIN_FEET_V7.keepClear; x <= 41 + 3; x += 1)
        expect(pixelAt(mineDetails, 80, x, row)[3], `${x},${row}`).toBe(0);
  });
});

describe("the real set", () => {
  it("gives every piece and the Mine a turf, and keeps paint in the footprint", async () => {
    for (const entry of [...record.pieces, ...record.mines]) {
      const image = await decodePng(entry.path);
      const profile = mountainFootProfileV7(
        image.data,
        image.width,
        image.height,
        { mine: record.mines.some((mine) => mine.id === entry.id) },
      );
      expect(profile.foot.filter(Boolean).length, entry.id).toBeGreaterThan(10);
      const grounded = groundedMountainPixelsV7(
        image.data,
        image.width,
        image.height,
        profile,
      );
      // Above the footprint nothing changes (the bands and peaks).
      const top = image.height - 80;
      expect(grounded.subarray(0, top * image.width * 4), entry.id).toEqual(
        image.data.subarray(0, top * image.width * 4),
      );
    }
  });
});

describe("every foot of the real set", () => {
  // Bead pulp_wars-hx14 (the user: "the mountain base now looks ok EXCEPT
  // for some bigger mountain sprites"): the tall ridges' slanted flanks
  // (ending 21 to 49 rows down the footprint) and the columns either side
  // of a dark crease at the foot of seven ridges had no turf.
  it("gives every column of every massif piece its turf, wherever its rock ends", async () => {
    for (const entry of record.pieces) {
      const image = await decodePng(entry.path);
      const profile = mountainFootProfileV7(
        image.data,
        image.width,
        image.height,
      );
      const details = mountainFootDetailsV7(profile, { x: 5, y: 3 }, [
        "NEUTRAL",
        "NEUTRAL",
      ]);
      const rows = MOUNTAIN_FEET_V7.detailRows;
      const offset = 80 - rows;
      for (let x = 0; x < image.width; x += 1) {
        const low = profile.lowest[x] ?? -1;
        if (low < 0) continue;
        expect(profile.foot[x], `${entry.id} column ${x}`).toBe(true);
        // The turf covers the rock's lowest pixel of the column.
        const row = low - offset;
        expect(row, `${entry.id} column ${x}`).toBeGreaterThanOrEqual(0);
        expect(
          pixelAt(details, image.width, x, row)[3],
          `${entry.id} column ${x} row ${low}`,
        ).toBe(255);
      }
    }
  });
});

// ------------------------------------------------------------------ drawing

function feetArt(): {
  resolve(): ChibiMassifArtV7 | null;
  readonly calls: [
    MassifPlacementV7,
    readonly MountainFootGroundV7[],
    number | undefined,
  ][];
} {
  const base = createChibiMassifArtV7({
    environment: fakeRasters("massif"),
    redraw: vi.fn(),
    set: CHIBI_MOUNTAIN_ART_SET_V7,
    feet: true,
  });
  const calls: [
    MassifPlacementV7,
    readonly MountainFootGroundV7[],
    number | undefined,
  ][] = [];
  return {
    calls,
    resolve() {
      const art = base.resolve();
      if (art === null || art.foot === undefined) return art;
      const foot = art.foot.bind(art);
      return {
        ...art,
        foot(piece, grounds, mined) {
          calls.push([piece, grounds, mined]);
          const image = foot(piece, grounds, mined);
          if (image !== null) footImages.add(image as object);
          return image;
        },
      };
    },
  };
}

/**
 * The foothill rasters the art handed out. The raster is as tall as a
 * footprint (bead pulp_wars-hx14), like a low piece's body, so it is told
 * apart by identity, not by size.
 */
const footImages = new WeakSet<object>();
const isFoot = (image: object): boolean => footImages.has(image);

describe("drawing the feet", () => {
  it("draws nothing new without the switch", () => {
    expect(terrainArt().mountain.resolve()?.foot).toBeUndefined();
    const board = terrainBoard(["MM", "MM"]);
    const paints = paintBoard(board);
    const mountain = feetArt();
    const withFeet = paintBoard(board, { art: { ...terrainArt(), mountain } });
    // The switch adds exactly one foothill raster per piece.
    expect(mountain.calls.length).toBeGreaterThan(0);
    expect(withFeet.filter((paint) => isFoot(paint.image)).length).toBe(
      mountain.calls.length,
    );
    expect(withFeet.length - paints.length).toBe(mountain.calls.length);
  });

  it("draws a piece's foothills over the bottom of its footprint, after its rock", () => {
    const mountain = feetArt();
    const paints = paintBoard(terrainBoard(["ggg", "gMM", "ggg"]), {
      art: { ...terrainArt(), mountain },
    });
    const index = paints.findIndex((paint) => isFoot(paint.image));
    expect(index).toBeGreaterThan(0);
    const foot = paints[index];
    // The ridge's body was drawn just before it.
    expect(paints[index - 1]?.image).toMatchObject({
      of: "massif",
      width: 160,
    });
    expect(foot?.to).toEqual({
      x: CELL,
      y: 2 * CELL - MOUNTAIN_FEET_V7.detailRows,
      width: 2 * CELL,
      height: MOUNTAIN_FEET_V7.detailRows,
    });
    expect(
      mountain.calls.map(([piece, ground]) => [piece.x, piece.y, ground]),
    ).toEqual([[1, 1, ["NEUTRAL", "NEUTRAL"]]]);
  });

  it("tones a piece's foothills to its cells' grounds, Snow first", () => {
    const mountain = feetArt();
    const entries = terrainBoard(["gggg", "gMMg", "gggg"], "UNDEAD").map(
      (entry) =>
        entry.at.x === 2 && entry.at.y === 1
          ? { ...entry, snow: { edges: 0, variant: 0 } }
          : entry,
    );
    paintBoard(entries, { art: { ...terrainArt(), mountain } });
    expect(mountain.calls.map(([, ground]) => ground)).toEqual([
      ["UNDEAD", "SNOW"],
    ]);
  });

  it("draws a Mine's foothills too", () => {
    const mountain = feetArt();
    const entries = terrainBoard(["ggg", "gMg", "ggg"]).map((entry) =>
      entry.at.x === 1 && entry.at.y === 1
        ? { ...entry, artSubject: "TERRAIN:MINED_MOUNTAIN" as const }
        : entry,
    );
    // The fixture's art has no Mine raster: lend it the Mountain's layers,
    // which is all the board needs to draw the mined mountain of the set.
    const base = terrainArt();
    const chibi = {
      resolve: (request: Parameters<typeof base.chibi.resolve>[0]) =>
        base.chibi.resolve(
          request.subject === "TERRAIN:MINED_MOUNTAIN"
            ? { ...request, subject: "TERRAIN:MOUNTAIN" }
            : request,
        ),
    };
    const paints = paintBoard(entries, { art: { ...base, chibi, mountain } });
    expect(mountain.calls).toEqual([
      [{ x: 1, y: 1, columns: 1, tall: false, variant: 0 }, ["NEUTRAL"], 0],
    ]);
    // After the Mine's own body (one cell), over the bottom of its cell.
    const index = paints.findIndex((paint) => isFoot(paint.image));
    expect(paints[index - 1]?.to).toEqual({
      x: CELL,
      y: CELL,
      width: CELL,
      height: CELL,
    });
    expect(paints[index]?.to).toEqual({
      x: CELL,
      y: 2 * CELL - MOUNTAIN_FEET_V7.detailRows,
      width: CELL,
      height: MOUNTAIN_FEET_V7.detailRows,
    });
  });

  it("keeps clear only round a Mine's timber, never round a massif piece's crease", () => {
    // Bead pulp_wars-hx14: the art builds the massif pieces' feet without
    // the Mine's guard, and the Mine's with it.
    const top = 104 - 80;
    const creased = piece(80, 104, 70);
    for (let y = 66; y <= 70; y += 1)
      creased.set(CREASE, ((top + y) * 80 + 40) * 4);
    const timbered = piece(80, 104, 70, [40]);
    const pixels: Record<string, Uint8ClampedArray> = {
      "/low.png": creased,
      "/mine.png": timbered,
    };
    const surfaces: Uint8ClampedArray[] = [];
    const art = createChibiMassifArtV7({
      environment: {
        loadImage(url, settle) {
          settle(true);
          return { url } as unknown as CanvasImageSource;
        },
        readPixels: (image) =>
          pixels[(image as unknown as { url: string }).url] ?? null,
        createSurface(data, width, height) {
          surfaces.push(data);
          return { data, width, height } as unknown as CanvasImageSource;
        },
      },
      redraw: vi.fn(),
      set: {
        pieces: [
          {
            id: "low",
            columns: 1,
            tall: false,
            variant: 0,
            width: 80,
            height: 104,
            url: "/low.png",
          },
        ],
        mined: [{ id: "mine", url: "/mine.png" }],
      },
      feet: true,
    }).resolve();
    expect(art?.foot).toBeDefined();
    const at = { x: 2, y: 2, columns: 1 as const, tall: false, variant: 0 };
    const raster = (mined?: number): Uint8ClampedArray =>
      (
        art?.foot?.(at, ["NEUTRAL"], mined) as unknown as {
          data: Uint8ClampedArray;
        }
      ).data;
    const offset = 80 - MOUNTAIN_FEET_V7.detailRows;
    const painted = (data: Uint8ClampedArray, x: number): boolean => {
      for (let row = 0; row < MOUNTAIN_FEET_V7.detailRows; row += 1)
        if ((pixelAt(data, 80, x, row)[3] ?? 0) > 0) return true;
      return false;
    };
    const low = raster();
    for (let x = 40 - 4; x <= 40 + 4; x += 1)
      expect(painted(low, x), `massif column ${x}`).toBe(true);
    expect(pixelAt(low, 80, 40, 70 - offset)[3]).toBe(255);
    const mine = raster(0);
    for (
      let x = 40 - MOUNTAIN_FEET_V7.keepClear;
      x <= 40 + MOUNTAIN_FEET_V7.keepClear;
      x += 1
    )
      expect(painted(mine, x), `mine column ${x}`).toBe(false);
  });

  it("never paints foothills on an unexplored cell", () => {
    const rows = ["gggg", "gMMg", "gggg"];
    const hidden = ["....", "..?.", "...."];
    const mountain = feetArt();
    const paints = paintBoard(terrainBoard(hide(rows, hidden)), {
      art: { ...terrainArt(), mountain },
      ghosts: ghostsOf(rows, hidden),
    });
    const feet = paints.filter((paint) => isFoot(paint.image));
    expect(feet.length).toBeGreaterThan(0);
    for (const paint of feet) {
      expect(paintsOn(paint, 2, 1)).toBe(false);
      expect(covered(paint).length).toBeGreaterThan(0);
    }
    expect(feet.some((paint) => paintsOn(paint, 1, 1))).toBe(true);
  });
});
