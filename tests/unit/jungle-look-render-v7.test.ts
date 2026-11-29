import { describe, expect, it, vi } from "vitest";
import { viewForV7 } from "../../src/engine/index";
import { CHIBI_FOREST_ART_SET_V7 } from "../../src/assets/chibi-forest-pieces-manifest";
import { FACTION_FOREST_ART_SETS_V7 } from "../../src/assets/faction-forest-pieces-manifest";
import {
  JUNGLE_SCENERY_V7,
  JUNGLE_TREES_V7,
} from "../../src/assets/jungle-look-manifest";
import {
  createChibiForestArtV7,
  type ChibiForestRasterEnvironmentV7,
} from "../../src/render/canvas/chibi-forest-v7";
import { buildBoardRenderPlanV7 } from "../../src/render/canvas/board-renderer-v7";
import { chibiMassifCellsV7 } from "../../src/render/canvas/chibi-massif-v7";
import {
  createFactionForestArtV7,
  factionForestCellsOfV7,
} from "../../src/render/canvas/faction-forests-v7";
import {
  CROWD_SPARSE_V7,
  JUNGLE_CANOPY_V7,
  composeCrowdV7,
  placeJungleCanopyV7,
  placeJungleUndergrowthV7,
  type CrowdRegionV7,
  type PlacedSpriteV7,
} from "../../src/render/canvas/jungle-crowd-v7";
import {
  createJungleArtV7,
  jungleLookEnabledV7,
  jungleUndergrowthCellsV7,
  toneJungleTreeV7,
  type JungleArtV7,
  type JunglePlanEntryV7,
} from "../../src/render/canvas/jungle-look-v7";
import { exploredAllV7, initialV7 } from "../fixtures/v7-builders";

/**
 * The jungle look of the Dinosaur territory (bead pulp_wars-i5xw): Border
 * Marches' canopy and undergrowth placed on Pulp Wars cells, and wired into
 * the faction forests. The karst on the Mountains was dropped
 * (pulp_wars-8fm1): the Dinosaur Mountains are the default ones.
 */

const CELL = 80;
const key = (x: number, y: number): string => `${x},${y}`;

function region(
  cells: readonly [number, number][],
  sparse: readonly [number, number][] = [],
  glades: readonly [number, number][] = [],
): CrowdRegionV7 {
  return {
    cells: new Set(cells.map(([x, y]) => key(x, y))),
    sparse: new Set(sparse.map(([x, y]) => key(x, y))),
    glades: new Set(glades.map(([x, y]) => key(x, y))),
  };
}

function block(
  x0: number,
  y0: number,
  w: number,
  h: number,
): [number, number][] {
  const out: [number, number][] = [];
  for (let y = y0; y < y0 + h; y += 1)
    for (let x = x0; x < x0 + w; x += 1) out.push([x, y]);
  return out;
}

const SPECIES = [
  {
    name: "broadleaf",
    weight: 3,
    sprites: JUNGLE_TREES_V7.filter((t) => t.species === "broadleaf").map(
      (t) => ({ key: t.key, w: t.width, h: t.height }),
    ),
  },
  {
    name: "palm",
    weight: 2.4,
    sprites: JUNGLE_TREES_V7.filter((t) => t.species === "palm").map((t) => ({
      key: t.key,
      w: t.width,
      h: t.height,
    })),
  },
];
const cellOf = (wx: number, wy: number): string =>
  key(Math.floor(wx / CELL), Math.floor(wy / CELL));

/** Every sprite stands on its region and stays inside it but for the cap. */
function expectInside(
  sprites: readonly PlacedSpriteV7[],
  area: CrowdRegionV7,
  cap: number,
): void {
  for (const s of sprites) {
    const footY = s.baseY - 3;
    for (const fx of [s.x + 3, s.baseX, s.x + s.w - 4])
      expect(area.cells.has(cellOf(fx, footY)), `${s.key} foot`).toBe(true);
    // The top: inside the region, or at most `cap` px over the cell behind.
    for (const fx of [s.x + 3, s.x + (s.w >> 1), s.x + s.w - 4]) {
      if (area.cells.has(cellOf(fx, s.y))) continue;
      const below = Math.floor(s.y / CELL) + 1;
      expect(
        area.cells.has(key(Math.floor(fx / CELL), below)),
        `${s.key} top`,
      ).toBe(true);
      expect(below * CELL - s.y).toBeLessThanOrEqual(cap);
    }
  }
}

describe("the jungle canopy", () => {
  it("crowds a wood's cells with trees, deterministically, sorted by foot", () => {
    const wood = region(block(2, 3, 4, 3));
    const trees = placeJungleCanopyV7(wood, SPECIES);
    expect(trees.length).toBeGreaterThan(4 * 3 * 5);
    expect(placeJungleCanopyV7(wood, SPECIES)).toEqual(trees);
    for (let i = 1; i < trees.length; i += 1)
      expect(trees[i - 1]?.baseY ?? 0).toBeLessThanOrEqual(
        trees[i]?.baseY ?? 0,
      );
    expectInside(trees, wood, JUNGLE_CANOPY_V7.cap);
    // Every cell of a wood this size carries trees.
    for (const at of wood.cells)
      expect(
        trees.some((t) => cellOf(t.baseX, t.baseY - 1) === at),
        at,
      ).toBe(true);
    // Palms and broadleaves both.
    expect(new Set(trees.map((t) => t.key.split("-")[0]))).toEqual(
      new Set(["tree:broadleaf", "tree:palm"]),
    );
  });

  it("keeps a lone Forest cell a small wood", () => {
    const wood = region([[5, 5]]);
    const trees = placeJungleCanopyV7(wood, SPECIES);
    expect(trees.length).toBeGreaterThanOrEqual(2);
    expectInside(trees, wood, JUNGLE_CANOPY_V7.cap);
  });

  it("keeps the trunks of a cell with a feature to its back and sides, and off a glade", () => {
    const wood = region(block(0, 0, 3, 3), [[1, 1]], [[1, 2]]);
    const trees = placeJungleCanopyV7(wood, SPECIES);
    for (const t of trees) {
      const at = cellOf(t.baseX, t.baseY - 1);
      const lx = t.baseX - Math.floor(t.baseX / CELL) * CELL;
      const ly = t.baseY - 1 - Math.floor((t.baseY - 1) / CELL) * CELL;
      if (at === "1,1")
        expect(
          ly < CROWD_SPARSE_V7.back ||
            lx < CROWD_SPARSE_V7.side ||
            lx >= CELL - CROWD_SPARSE_V7.side,
        ).toBe(true);
      if (at === "1,2")
        expect(Math.hypot(t.baseX - 120, t.baseY - 200)).toBeGreaterThanOrEqual(
          JUNGLE_CANOPY_V7.gladeClear - 1,
        );
    }
  });
});

describe("the jungle undergrowth", () => {
  const PIECES = JUNGLE_SCENERY_V7.map((s) => ({
    key: s.key,
    w: s.width,
    h: s.height,
    layer: s.layer,
    weight: s.weight,
  }));

  it("lies sparse and wholly on open cells, clumps off the middle", () => {
    const open = new Set(block(0, 0, 10, 10).map(([x, y]) => key(x, y)));
    open.delete(key(4, 4));
    const bare = new Set([key(6, 6)]);
    const pieces = placeJungleUndergrowthV7(open, bare, PIECES);
    expect(pieces.length).toBeGreaterThan(5);
    // Sparse: well under one piece a cell.
    expect(pieces.length).toBeLessThan(open.size * 0.7);
    for (const p of pieces) {
      for (const [x, y] of [
        [p.x, p.y],
        [p.x + p.w - 1, p.y],
        [p.x, p.y + p.h - 1],
        [p.x + p.w - 1, p.y + p.h - 1],
      ] as const)
        expect(open.has(cellOf(x, y)), p.key).toBe(true);
      const clump = PIECES.find((s) => s.key === p.key)?.layer === "clump";
      if (clump) {
        expect(cellOf(p.baseX, p.baseY - 3)).not.toBe(key(6, 6));
        expect(
          Math.abs(p.baseX - Math.floor(p.baseX / CELL) * CELL - CELL / 2),
        ).toBeGreaterThanOrEqual(16);
      }
    }
  });
});

describe("composing a crowd cell", () => {
  it("draws sprites in order, cut to the rectangle", () => {
    const red = {
      width: 2,
      height: 2,
      data: new Uint8ClampedArray(16).fill(255),
    };
    for (let i = 1; i < 16; i += 4) red.data[i] = 0;
    const images = new Map([["red", red]]);
    const pixels = composeCrowdV7(
      { x: 80, y: 0, width: 2, height: 2 },
      [{ key: "red", x: 81, y: 0, w: 2, h: 2, baseX: 82, baseY: 2 }],
      images,
    );
    // Left column: nothing; right column: the sprite.
    expect([...pixels.subarray(0, 4)]).toEqual([0, 0, 0, 0]);
    expect([...pixels.subarray(4, 8)]).toEqual([255, 0, 255, 255]);
  });
});

// ------------------------------------------------------------ wiring

function rasters(): ChibiForestRasterEnvironmentV7 & { urls: string[] } {
  const urls: string[] = [];
  return {
    urls,
    loadImage(url, settle) {
      urls.push(url);
      settle(true);
      return { url } as unknown as CanvasImageSource;
    },
    readPixels: (_image, width, height) =>
      new Uint8ClampedArray(width * height * 4).fill(200),
    createSurface: (pixels, width, height) =>
      ({ pixels, width, height }) as unknown as CanvasImageSource,
  };
}

function jungleArt(): {
  env: ReturnType<typeof rasters>;
  art: { resolve(): JungleArtV7 | null };
} {
  const env = rasters();
  return { env, art: createJungleArtV7({ environment: env, redraw: vi.fn() }) };
}

function terrain(
  x: number,
  y: number,
  mark: "F" | "g",
  dino: boolean,
): JunglePlanEntryV7 & {
  readonly key: string;
  readonly layer: number;
  readonly factionForest?: "DINOSAUR";
} {
  return {
    key: `terrain:${x},${y}`,
    kind: "TERRAIN",
    layer: 1,
    at: { x, y },
    artSubject: mark === "F" ? "TERRAIN:FOREST" : "TERRAIN:GRASS",
    ...(dino ? { factionGrass: "DINOSAUR" } : {}),
    ...(dino && mark === "F" ? { factionForest: "DINOSAUR" as const } : {}),
  };
}

describe("the jungle in the faction forests", () => {
  const entries = [
    ...[0, 1, 2, 3].map((x) => terrain(x, 0, "F", x >= 2)),
    ...[0, 1, 2, 3].map((x) => terrain(x, 1, "F", x >= 2)),
  ];

  it("draws the Dinosaur Forest as a canopy and the Human one as pieces, apart", () => {
    const { env, art: jungle } = jungleArt();
    const forest = createFactionForestArtV7({
      environment: env,
      redraw: vi.fn(),
      base: createChibiForestArtV7({
        environment: env,
        redraw: vi.fn(),
        set: CHIBI_FOREST_ART_SET_V7,
      }),
      sets: FACTION_FOREST_ART_SETS_V7,
      jungle,
    }).resolve();
    if (forest === null) throw new Error("forest art not ready");
    const cells = factionForestCellsOfV7(entries, forest, true);
    for (const x of [2, 3])
      for (const y of [0, 1]) {
        const cell = cells?.get(key(x, y));
        expect(cell?.crowd, key(x, y)).toBeDefined();
        expect(cell?.bodies).toEqual([]);
        expect(cell?.crowd?.body()).not.toBeNull();
        // A band only where nothing of the wood lies behind.
        expect(cell?.crowd?.band() === null).toBe(y === 1);
      }
    for (const x of [0, 1])
      expect(cells?.get(key(x, 0))?.crowd).toBeUndefined();
    // The Dinosaur pieces never load.
    expect(
      env.urls.some((url) =>
        FACTION_FOREST_ART_SETS_V7.DINOSAUR.pieces.some((p) => p.url === url),
      ),
    ).toBe(false);
    // The classic look draws every Forest as the default.
    const classic = factionForestCellsOfV7(entries, forest, false);
    expect(classic?.get(key(2, 0))?.crowd).toBeUndefined();
  });

  it("draws the Dinosaur pieces without the jungle (`?jungle=0`)", () => {
    const env = rasters();
    const forest = createFactionForestArtV7({
      environment: env,
      redraw: vi.fn(),
      base: createChibiForestArtV7({
        environment: env,
        redraw: vi.fn(),
        set: CHIBI_FOREST_ART_SET_V7,
      }),
      sets: FACTION_FOREST_ART_SETS_V7,
    }).resolve();
    if (forest === null) throw new Error("forest art not ready");
    const cells = factionForestCellsOfV7(entries, forest, true);
    expect(cells?.get(key(2, 0))?.crowd).toBeUndefined();
    expect(cells?.get(key(2, 1))?.bodies.length ?? 0).toBeGreaterThan(0);
  });
});

describe("the Dinosaur Mountains", () => {
  it("are the default massifs: no faction member, packed like any other", () => {
    const state = exploredAllV7(initialV7(1516));
    const live = viewForV7(state, state.humanPlayerId);
    // Every explored Grass of the opponent's territory is Mountain.
    const view = {
      ...live,
      board: {
        ...live.board,
        tiles: live.board.tiles.map((tile) =>
          tile.explored &&
          tile.terrain === "GRASS" &&
          tile.territoryOwnerId !== null &&
          tile.territoryOwnerId !== live.viewer.id &&
          tile.site === null
            ? { ...tile, terrain: "MOUNTAIN" as const, improvement: null }
            : tile,
        ),
      },
      players: live.players.map((player) => ({
        ...player,
        faction:
          player.id === live.viewer.id
            ? ("ORIGINAL" as const)
            : ("DINOSAUR" as const),
      })),
    };
    const plan = buildBoardRenderPlanV7(view, [], {
      selection: null,
      selectedUnitId: null,
      selectedAchievement: null,
    });
    const dinosaur = plan.entries.filter(
      (entry) =>
        entry.kind === "TERRAIN" &&
        entry.artSubject === "TERRAIN:MOUNTAIN" &&
        entry.ownerId !== null &&
        entry.ownerId !== undefined &&
        entry.ownerId !== live.viewer.id,
    );
    expect(dinosaur.length).toBeGreaterThan(0);
    for (const entry of plan.entries)
      expect(Object.keys(entry)).not.toContain("factionMountain");
    const cells = chibiMassifCellsV7(
      plan.entries,
      { low1: 8, low2: 8, tall1: 6, tall2: 6 },
      1,
    );
    for (const entry of dinosaur) {
      const cell = cells.get(key(entry.at.x, entry.at.y));
      expect(cell, entry.key).toBeDefined();
      expect(cell).not.toHaveProperty("crowd");
    }
  });
});

describe("the jungle undergrowth cells", () => {
  it("are the open Dinosaur Grass cells with pieces on them", () => {
    const { art } = jungleArt();
    const ready = art.resolve();
    if (ready === null) throw new Error("jungle art not ready");
    const entries: JunglePlanEntryV7[] = [];
    for (let y = 0; y < 8; y += 1)
      for (let x = 0; x < 8; x += 1) entries.push(terrain(x, y, "g", x < 6));
    entries.push({ kind: "RESOURCE", at: { x: 2, y: 2 } });
    entries.push({ kind: "ROAD", at: { x: 3, y: 3 } });
    const cells = jungleUndergrowthCellsV7(ready, entries);
    expect(cells.size).toBeGreaterThan(0);
    for (const at of cells.keys()) {
      const [x = 0] = at.split(",").map(Number);
      expect(x).toBeLessThan(6);
      expect(at).not.toBe("2,2");
      expect(at).not.toBe("3,3");
    }
    // The same plan entries give the same cells.
    expect(jungleUndergrowthCellsV7(ready, entries)).toBe(cells);
  });
});

describe("the jungle switches and plan members", () => {
  it("reads `?jungle`", () => {
    expect(jungleLookEnabledV7("")).toBe(true);
    expect(jungleLookEnabledV7("?jungle=0")).toBe(false);
    expect(jungleLookEnabledV7("?jungle=off")).toBe(false);
    expect(jungleLookEnabledV7("?jungle=1")).toBe(true);
  });

  it("loads only the trees and the undergrowth: no karst", () => {
    const { env, art } = jungleArt();
    expect(art.resolve()).not.toBeNull();
    expect(new Set(env.urls)).toEqual(
      new Set([...JUNGLE_TREES_V7, ...JUNGLE_SCENERY_V7].map((a) => a.url)),
    );
  });

  it("tones a tree toward the jungle's dark and keeps its outline", () => {
    const px = new Uint8ClampedArray([10, 10, 10, 255, 200, 220, 90, 255]);
    toneJungleTreeV7(px, 2, 1);
    expect([...px.subarray(0, 4)]).toEqual([10, 10, 10, 255]);
    expect(px[5] ?? 0).toBeLessThan(220);
  });
});
