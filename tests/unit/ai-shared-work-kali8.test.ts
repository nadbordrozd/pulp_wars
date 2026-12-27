import { describe, expect, it } from "vitest";
import {
  reachablePlayerMovementPathsV7,
  spatialContributionAtV7,
  validatePlayerMovementPathV7,
  viewForV7,
  type CoordV7,
  type EconomyGraphV7,
  type ImprovementIdV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import { unitAtV7 } from "../fixtures/v7-goblin-arena";
import { at, fieldV7 } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-kali.8`: work the Normal AI's queries share instead of doing it
 * again. Each shortcut must give what the full computation gives.
 */
describe("pulp_wars-kali.8: a graph with one tile replaced", () => {
  const SIDE = 5;
  const BUILDINGS: readonly (ImprovementIdV7 | null)[] = [
    "FARM",
    "MARKET",
    "MINE",
    "WINDMILL",
    null,
    "LUMBER_CAMP",
    "WORKSHOP",
  ];
  const base: EconomyGraphV7 = {
    board: {
      width: SIDE,
      height: SIDE,
      tiles: Array.from({ length: SIDE * SIDE }, (_, index) => ({
        at: { x: index % SIDE, y: Math.floor(index / SIDE) },
        improvement: BUILDINGS[index % BUILDINGS.length] ?? null,
        road: false,
        territoryCityId: (index % SIDE < 3 ? 1 : 2) as never,
      })),
    },
    cities: [1, 2].map((id) => ({
      id: id as never,
      ownerId: 1 as never,
      at: { x: id, y: 0 },
      isCapital: id === 1,
    })) as never,
  };
  const replaced = (
    graph: EconomyGraphV7,
    where: CoordV7,
    improvement: ImprovementIdV7 | null,
  ): EconomyGraphV7 => ({
    ...graph,
    board: {
      ...graph.board,
      tiles: graph.board.tiles.map((tile) =>
        tile.at.x === where.x && tile.at.y === where.y
          ? { ...tile, improvement }
          : tile,
      ),
    },
  });
  const all = (graph: EconomyGraphV7) =>
    graph.board.tiles.map((tile) =>
      tile.improvement === null
        ? null
        : spatialContributionAtV7(graph, tile.at, tile.improvement),
    );

  it("answers every tile as the same graph made on its own, also after a second change", () => {
    all(base);
    let changed = 0;
    for (const { at: where } of base.board.tiles)
      for (const improvement of [null, "FARM", "MARKET", "FORGE"] as const) {
        const plain = replaced(base, where, improvement);
        const linked = { ...plain, changedFrom: { graph: base, at: where } };
        expect(all(linked)).toEqual(all(plain));
        if (JSON.stringify(all(plain)) !== JSON.stringify(all(base)))
          changed += 1;
        const next = { x: (where.x + 1) % SIDE, y: where.y };
        const plainTwice = replaced(plain, next, "SAWMILL");
        expect(
          all({ ...plainTwice, changedFrom: { graph: linked, at: next } }),
        ).toEqual(all(plainTwice));
      }
    expect(changed).toBeGreaterThan(50);
  });
});

describe("pulp_wars-kali.8: a Move search that extends its paths", () => {
  it("finds what checking every whole path finds: destinations and their least cost", () => {
    const open = fieldV7(
      [
        { seat: 0, role: "RAIDER", at: at(5, 5) },
        { seat: 0, role: "FIGHTER", at: at(6, 5) },
        { seat: 1, role: "FIGHTER", at: at(3, 4) },
      ],
      { factions: ["ORIGINAL", "ORIGINAL"] },
    );
    // Terrain that stops, a Road that is cheaper, and a hostile zone.
    const state = checkedV7({
      ...open,
      board: {
        ...open.board,
        tiles: open.board.tiles.map((tile) =>
          tile.site !== null || tile.biome === null
            ? tile
            : tile.at.x === 5 && tile.at.y === 6
              ? {
                  ...tile,
                  terrain: "FOREST" as const,
                  biome: "WOODLAND" as const,
                }
              : tile.at.y === 5 && tile.at.x >= 4 && tile.at.x <= 8
                ? { ...tile, road: true }
                : tile,
        ),
      },
    });
    const mover = unitAtV7(state, at(5, 5));
    const view = viewForV7(state, mover.ownerId);
    const unit = view.units.find((candidate) => candidate.id === mover.id);
    if (unit === undefined) throw new Error("no mover");
    const least = new Map<string, number>();
    const walk = (path: readonly CoordV7[], from: CoordV7): void => {
      for (let y = from.y - 1; y <= from.y + 1; y += 1)
        for (let x = from.x - 1; x <= from.x + 1; x += 1) {
          if (x === from.x && y === from.y) continue;
          const next = [...path, { x, y }];
          const result = validatePlayerMovementPathV7(view, unit, next);
          if (result.legal && result.interruption === null) {
            const known = least.get(`${x},${y}`);
            if (known === undefined || result.spentPoints2 < known)
              least.set(`${x},${y}`, result.spentPoints2);
          }
          if (next.length < 4) walk(next, { x, y });
        }
    };
    walk([], unit.at);
    // The start tile is never a destination.
    least.delete(`${unit.at.x},${unit.at.y}`);
    const found = reachablePlayerMovementPathsV7(view, unit);
    expect(found.length).toBeGreaterThan(15);
    for (const path of found) {
      expect(validatePlayerMovementPathV7(view, unit, path.path)).toMatchObject(
        { legal: true, spentPoints2: path.spentPoints2 },
      );
      expect(path.spentPoints2).toBe(
        least.get(`${path.destination.x},${path.destination.y}`),
      );
    }
    expect(found.length).toBe(least.size);
  });
});
