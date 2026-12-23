import { describe, expect, it, vi } from "vitest";
import {
  BORDER_GROUNDS_ENABLED_V7,
  borderGroundsEnabledV7,
} from "../../src/assets/border-grounds-manifest";
import {
  ICE_FOLK_PALETTE_V7,
  iceFolkSnowGroundTileV7,
} from "../../src/assets/chibi-direction-ice-folk-presentation";
import { JUNGLE_TREES_V7 } from "../../src/assets/jungle-look-manifest";
import type { ChibiRasterEnvironmentV7 } from "../../src/render/canvas/chibi-art-resolver-v7";
import {
  SNOW_EDGE_NORTH_V7,
  SNOW_EDGE_WEST_V7,
} from "../../src/render/canvas/ice-folk-board-plan-v7";
import { createIceFolkBoardArtV7 } from "../../src/render/canvas/ice-folk-canvas-v7";
import {
  JUNGLE_CLUMP_V7,
  placeJungleCanopyV7,
  type CrowdRegionV7,
} from "../../src/render/canvas/jungle-crowd-v7";

/**
 * Bead pulp_wars-0ply: the Snow drawn from a textured snow ground, and the
 * jungle's small woods filled to clumps (never one lone palm). The bog is
 * a faction ground like the jungle's (faction-grass-render-v7.test.ts).
 */

const CELL = 80;

/** A texture of `columns` x `rows` cells, each cell one flat colour. */
function texture(columns: number, rows: number) {
  const width = columns * CELL;
  const height = rows * CELL;
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y += 1)
    for (let x = 0; x < width; x += 1) {
      const o = (y * width + x) * 4;
      data[o] = Math.floor(x / CELL) * 10;
      data[o + 1] = Math.floor(y / CELL) * 10;
      data[o + 2] = 200;
      data[o + 3] = 255;
    }
  return { width, height, data };
}

const pixel = (
  raster: { readonly width: number; readonly data: ArrayLike<number> },
  x: number,
  y: number,
): number[] =>
  [0, 1, 2, 3].map((c) => raster.data[(y * raster.width + x) * 4 + c] ?? 0);

const NO_EDGES = { north: false, east: false, south: false, west: false };

describe("the textured Snow", () => {
  it("is the texture's cell at the place, opaque, with no cut between Snow cells", () => {
    const ground = texture(3, 2);
    const tile = iceFolkSnowGroundTileV7(NO_EDGES, 0, ground, { x: 2, y: 1 });
    expect(tile.width).toBe(CELL);
    for (const [x, y] of [
      [0, 0],
      [79, 79],
      [40, 40],
    ] as const)
      expect(pixel(tile, x, y)).toEqual([20, 10, 200, 255]);
  });

  it("ends on the wash's ragged cut, with its rim, at an exposed edge", () => {
    const ground = texture(1, 1);
    const tile = iceFolkSnowGroundTileV7(
      { ...NO_EDGES, north: true },
      1,
      ground,
      { x: 0, y: 0 },
    );
    // Cut 2 to 5 px inside the north edge: clear above, opaque below.
    for (let x = 0; x < CELL; x += 1) {
      expect(pixel(tile, x, 0)[3], `x ${x}`).toBe(0);
      expect(pixel(tile, x, 10)).toEqual([0, 0, 200, 255]);
      // The rim: the first opaque row of the column leans to snowRim.
      let y = 0;
      while ((pixel(tile, x, y)[3] ?? 0) === 0) y += 1;
      expect(y).toBeGreaterThanOrEqual(2);
      expect(y).toBeLessThanOrEqual(6);
      const rim = pixel(tile, x, y);
      const target = Number.parseInt(
        ICE_FOLK_PALETTE_V7.snowRim.slice(1, 3),
        16,
      );
      expect(Math.abs((rim[0] ?? 0) - target)).toBeLessThan(target);
    }
    // The other edges are not cut.
    expect(pixel(tile, 0, 79)[3]).toBe(255);
    expect(pixel(tile, 79, 40)[3]).toBe(255);
  });

  function environment(settleNow: boolean) {
    const ground = texture(12, 12);
    const loads: string[] = [];
    let settle: ((ok: boolean) => void) | null = null;
    const env: ChibiRasterEnvironmentV7 = {
      loadImage(url, done) {
        loads.push(url);
        if (settleNow) done(true);
        else settle = done;
        return { url } as unknown as CanvasImageSource;
      },
      readPixels(_image, width, height) {
        expect([width, height]).toEqual([960, 960]);
        return new Uint8ClampedArray(ground.data);
      },
      createSurface(pixels, width, height) {
        return { pixels, width, height } as unknown as CanvasImageSource;
      },
    };
    return { env, loads, settle: (ok: boolean) => settle?.(ok) };
  }

  const pixelsOf = (image: CanvasImageSource | null) =>
    image as unknown as { width: number; pixels: Uint8ClampedArray };

  it("draws the wash until the texture loads, then the texture by map place", () => {
    const { env, loads, settle } = environment(false);
    const redraw = vi.fn();
    const art = createIceFolkBoardArtV7(env, {
      snowGround: { url: "snow.png", columns: 12, rows: 12 },
      redraw,
    });
    const wash = art.snowTile(0, 0, { x: 3, y: 4 });
    expect(loads).toEqual(["snow.png"]);
    expect(art.snowTextured?.()).toBe(false);
    // The wash: translucent.
    expect(pixelsOf(wash).pixels[3]).toBeLessThan(255);
    settle(true);
    expect(redraw).toHaveBeenCalledTimes(1);
    expect(art.snowTextured?.()).toBe(true);
    const cell = pixelsOf(art.snowTile(0, 0, { x: 3, y: 4 }));
    expect([...cell.pixels.slice(0, 4)]).toEqual([30, 40, 200, 255]);
    // Sampled modulo the period, and cached by place.
    expect(art.snowTile(0, 2, { x: 15, y: 16 })).toBe(
      art.snowTile(0, 0, { x: 3, y: 4 }),
    );
    expect(art.snowTile(0, 0, { x: 4, y: 4 })).not.toBe(
      art.snowTile(0, 0, { x: 3, y: 4 }),
    );
    // A cut cell is its own surface, still sampled by place.
    const cut = pixelsOf(
      art.snowTile(SNOW_EDGE_NORTH_V7 | SNOW_EDGE_WEST_V7, 1, { x: 3, y: 4 }),
    );
    expect(cut.pixels[3]).toBe(0);
    expect([
      ...cut.pixels.slice((40 * 80 + 40) * 4, (40 * 80 + 40) * 4 + 4),
    ]).toEqual([30, 40, 200, 255]);
    expect(loads).toHaveLength(1);
  });

  it("settles at once in a synchronous environment, and keeps the wash without a ground or on a failed load", () => {
    const now = environment(true);
    const art = createIceFolkBoardArtV7(now.env, {
      snowGround: { url: "snow.png", columns: 12, rows: 12 },
    });
    expect(pixelsOf(art.snowTile(0, 0, { x: 0, y: 0 })).pixels[3]).toBe(255);
    const plain = createIceFolkBoardArtV7(environment(true).env);
    expect(plain.snowTextured?.()).toBe(false);
    expect(pixelsOf(plain.snowTile(0, 0)).pixels[3]).toBeLessThan(255);
    const broken = environment(false);
    const failed = createIceFolkBoardArtV7(broken.env, {
      snowGround: { url: "snow.png", columns: 12, rows: 12 },
    });
    failed.snowTile(0, 0);
    broken.settle(false);
    expect(failed.snowTextured?.()).toBe(false);
    expect(pixelsOf(failed.snowTile(0, 0)).pixels[3]).toBeLessThan(255);
  });

  it("is switched by ?border-grounds", () => {
    expect(BORDER_GROUNDS_ENABLED_V7).toBe(true);
    expect(borderGroundsEnabledV7("")).toBe(true);
    expect(borderGroundsEnabledV7("?border-grounds=0")).toBe(false);
    expect(borderGroundsEnabledV7("?border-grounds=off")).toBe(false);
    expect(borderGroundsEnabledV7("?border-grounds=1")).toBe(true);
  });
});

describe("the jungle's small woods", () => {
  const species = (["broadleaf", "palm", "banana"] as const).map((name) => ({
    name,
    weight: name === "broadleaf" ? 3 : name === "palm" ? 2.4 : 1,
    sprites: JUNGLE_TREES_V7.filter((t) => t.species === name).map((t) => ({
      key: t.key,
      w: t.width,
      h: t.height,
    })),
  }));
  const region = (
    cells: readonly string[],
    sparse: readonly string[] = [],
    glades: readonly string[] = [],
  ): CrowdRegionV7 => ({
    cells: new Set(cells),
    sparse: new Set(sparse),
    glades: new Set(glades),
  });
  const footCell = (t: { baseX: number; baseY: number }): string =>
    `${Math.floor(t.baseX / CELL)},${Math.floor((t.baseY - 1) / CELL)}`;

  it("fill every Forest cell to a clump, never one lone palm", () => {
    // Lone cells, a pair and the thin end of a wood.
    const cells = ["1,1", "5,1", "8,4", "8,5", "1,7", "2,7", "3,7", "3,8"];
    const before = placeJungleCanopyV7(region(cells), species);
    const after = placeJungleCanopyV7(region(cells), species, {
      clumps: true,
    });
    // Before the bead a lone cell held a tree or two.
    expect(before.filter((t) => footCell(t) === "1,1").length).toBeLessThan(
      JUNGLE_CLUMP_V7.least,
    );
    for (const at of cells) {
      const own = after.filter((t) => footCell(t) === at);
      expect(own.length, at).toBeGreaterThanOrEqual(JUNGLE_CLUMP_V7.least);
      expect(
        own.some((t) => !t.key.startsWith("tree:palm")),
        `${at} has a leafy tree`,
      ).toBe(true);
    }
    // Only added to: every tree of the canopy stays, the list sorted by foot.
    for (const tree of before) expect(after).toContainEqual(tree);
    for (let i = 1; i < after.length; i += 1)
      expect(after[i - 1]?.baseY ?? 0).toBeLessThanOrEqual(
        after[i]?.baseY ?? 0,
      );
    // Deterministic.
    expect(
      placeJungleCanopyV7(region(cells), species, { clumps: true }),
    ).toEqual(after);
  });

  it("keep the canopy's rules: feet and sides on the wood, a glade's middle and a feature's front clear", () => {
    const cells = ["4,4", "6,4"];
    const trees = placeJungleCanopyV7(
      region(cells, ["6,4"], ["4,4"]),
      species,
      {
        clumps: true,
      },
    );
    for (const t of trees) {
      const at = footCell(t);
      expect(cells).toContain(at);
      // Sides on the cell: nothing stands out of a lone cell.
      const [cx = 0] = at.split(",").map(Number);
      expect(t.x + 3).toBeGreaterThanOrEqual(cx * CELL);
      expect(t.x + t.w - 4).toBeLessThan((cx + 1) * CELL);
      if (at === "4,4")
        expect(Math.hypot(t.baseX - 360, t.baseY - 360)).toBeGreaterThanOrEqual(
          22,
        );
      if (at === "6,4") {
        const lx = t.baseX - 480;
        const ly = t.baseY - 1 - 320;
        expect(ly < 30 || lx < 16 || lx >= 64).toBe(true);
      }
    }
  });
});
