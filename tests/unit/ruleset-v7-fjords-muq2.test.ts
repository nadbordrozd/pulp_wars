import { describe, expect, it } from "vitest";
import { chooseNormalCommandV7 } from "../../src/ai/v7";
import {
  BOARD_SIZES_V7,
  REGULAR_MAP_CYCLE_V7,
  RULESET_7_ID,
  applyCommandV7,
  buildMissionStateV7,
  canonicalMapRandomHashV7,
  fjordDetourGainV7,
  fjordDetourMinimumV7,
  fjordPortSeatsV7,
  generateInitialMapV7,
  generateInitialMapWithVillageCountV7,
  landTileCountV7,
  maxSeatsV7,
  pangeaCoastRingV7,
  regularBoardSizeV7,
  settlementCountV7,
  validateMatchSetupV7,
  viewForV7,
  wildReserveMapTypeV7,
  type AiCountV7,
  type BoardSizeV7,
  type CoordV7,
  type GameStateV7,
  type GeneratedMapV7,
  type MatchSetupV7,
} from "../../src/engine/index";
import {
  ONLINE_DEFAULT_MAP_TYPE_V7,
  defaultOnlineOptionsV7,
} from "../../src/online/match";
import { nextQuickMapTypeV7 } from "../../src/render/quick-start-v7";
import { SETUP_DEFAULT_MAP_TYPE_V7 } from "../../src/render/setup-options-v7";
import { navalArenaSetupV7 } from "../fixtures/v7-naval-branch";

/**
 * Fjords (`pulp_wars-muq2`, `pulp-wars-poc-7r147`,
 * docs/product/RULESET_7_MAP_SCALE.md section 5.9): one landmass cut by deep
 * sea inlets, the default map of a new game. Every test here generates maps
 * or asks the Normal AI for the moves of one hand-built turn; none plays a
 * match.
 */

const FACTIONS = [
  "ORIGINAL",
  "UNDEAD",
  "GOBLIN",
  "DINOSAUR",
  "MARTIAN",
  "ICE_FOLK",
  "DWARF",
  "CANDY",
  "CULT",
] as const;

function setup(width: BoardSizeV7, seats: number, seed: number): MatchSetupV7 {
  return {
    rulesetId: RULESET_7_ID,
    seed,
    width,
    height: width,
    aiCount: (seats - 1) as AiCountV7,
    aiDifficulty: "NORMAL",
    aiMode: "RIVAL",
    humanColor: "CORAL",
    factions: FACTIONS.slice(0, seats),
    mapType: "FJORDS",
    mapGenerationRevision: "REGIONAL_BIOMES_NAVAL_V4",
    curiosities: true,
  };
}

const cache = new Map<string, GeneratedMapV7>();
function generated(
  width: BoardSizeV7,
  seats: number,
  seed: number,
): GeneratedMapV7 {
  const id = `${width}/${seats}/${seed}`;
  const known = cache.get(id);
  if (known !== undefined) return known;
  const result = generateInitialMapV7(setup(width, seats, seed));
  if (!result.ok) throw new Error(`${id}: ${JSON.stringify(result.error)}`);
  cache.set(id, result.map);
  return result.map;
}

/** Two to four players on every size, and each size's most players. */
const BOARDS: readonly (readonly [BoardSizeV7, number])[] = [
  [11, 2],
  [11, 4],
  [11, 6],
  [14, 2],
  [14, 3],
  [14, 7],
  [16, 2],
  [16, 4],
  [16, 8],
  [20, 2],
  [20, 9],
  [25, 2],
  [25, 4],
];

const neighbours = (
  width: number,
  index: number,
  diagonal = true,
): number[] => {
  const x = index % width;
  const y = Math.floor(index / width);
  const result: number[] = [];
  for (let dy = -1; dy <= 1; dy += 1)
    for (let dx = -1; dx <= 1; dx += 1) {
      if ((dx === 0 && dy === 0) || (!diagonal && dx !== 0 && dy !== 0))
        continue;
      if (x + dx < 0 || y + dy < 0 || x + dx >= width || y + dy >= width)
        continue;
      result.push((y + dy) * width + x + dx);
    }
  return result;
};

/** Steps from any of `from` over the tiles `passable` accepts. */
function stepsFrom(
  width: number,
  from: readonly number[],
  passable: (index: number) => boolean,
  diagonal = true,
): Map<number, number> {
  const steps = new Map(from.map((index) => [index, 0]));
  const queue = [...from];
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const index = queue[cursor] as number;
    for (const near of neighbours(width, index, diagonal))
      if (!steps.has(near) && passable(near)) {
        steps.set(near, (steps.get(index) as number) + 1);
        queue.push(near);
      }
  }
  return steps;
}

const isLand = (map: GeneratedMapV7, index: number): boolean =>
  map.board.tiles[index]?.biome !== null;

/**
 * The sail-or-walk measure of one inlet: whether two land tiles beside its
 * water are at least twice as far on foot as by boarding, sailing, and
 * landing, and `gain` steps or more further.
 */
function inletSavesTheWalk(
  map: GeneratedMapV7,
  inlet: readonly CoordV7[],
): boolean {
  const width = map.board.width;
  const land = (index: number): boolean => isLand(map, index);
  const water = (index: number): boolean => !isLand(map, index);
  const banks = new Set(
    inlet.flatMap((at) => neighbours(width, at.y * width + at.x).filter(land)),
  );
  for (const from of banks) {
    const walk = stepsFrom(width, [from], land);
    const sail = stepsFrom(width, neighbours(width, from).filter(water), water);
    for (const to of banks) {
      const across = Math.min(
        ...neighbours(width, to)
          .filter(water)
          .map((index) => (sail.get(index) ?? Number.POSITIVE_INFINITY) + 2),
      );
      const walked = walk.get(to) ?? 0;
      if (walked >= 2 * across && walked - across >= fjordDetourGainV7(width))
        return true;
    }
  }
  return false;
}

describe("Fjords: the default map", () => {
  it("is the default of the setup, online play, and the quick cycle", () => {
    expect(RULESET_7_ID).toBe("pulp-wars-poc-7r153");
    expect(SETUP_DEFAULT_MAP_TYPE_V7).toBe("FJORDS");
    expect(ONLINE_DEFAULT_MAP_TYPE_V7).toBe("FJORDS");
    expect(defaultOnlineOptionsV7(1).mapType).toBe("FJORDS");
    expect(REGULAR_MAP_CYCLE_V7).toEqual(["FJORDS", "LAKES", "PANGEA"]);
    expect(nextQuickMapTypeV7(null)).toBe("FJORDS");
    expect(nextQuickMapTypeV7("PANGEA")).toBe("FJORDS");
    // A browser that remembers Continents starts the new cycle.
    expect(nextQuickMapTypeV7("CONTINENTS")).toBe("FJORDS");
  });

  it("gives one opponent 14 x 14 on the quick path, by opponent count", () => {
    // 11 x 11 has room for two straight inlets only, so a one-opponent game
    // starts on 14 x 14 (it stays selectable under Custom game).
    expect(
      [1, 2, 3, 4, 5, 6, 7, 8].map((opponents) =>
        regularBoardSizeV7("FJORDS", opponents),
      ),
    ).toEqual([14, 14, 16, 20, 20, 20, 20, 20]);
    expect(validateMatchSetupV7(setup(11, 2, 1)).ok).toBe(true);
  });

  it("holds its land, settlements, and seats by width", () => {
    expect(
      BOARD_SIZES_V7.map((width) => landTileCountV7(width, "FJORDS")),
    ).toEqual([56, 105, 138, 216, 337]);
    expect(
      BOARD_SIZES_V7.map((width) => settlementCountV7(width, "FJORDS")),
    ).toEqual([5, 9, 12, 18, 28]);
    expect(BOARD_SIZES_V7.map((width) => maxSeatsV7(width, "FJORDS"))).toEqual([
      6, 7, 8, 9, 9,
    ]);
    expect(wildReserveMapTypeV7("FJORDS")).toBe(true);
    expect(validateMatchSetupV7(setup(11, 7, 1)).ok).toBe(false);
    expect(validateMatchSetupV7(setup(14, 8, 1)).ok).toBe(false);
    expect(validateMatchSetupV7(setup(16, 9, 1)).ok).toBe(false);
  });

  it("is refused by the generators before it", () => {
    expect(
      generateInitialMapWithVillageCountV7(
        setup(16, 2, 1),
        10,
        "SPREAD_VILLAGES_CURIOSITIES",
      ),
    ).toEqual({ ok: false, error: { code: "INVALID_SETUP", params: {} } });
  });
});

describe("Fjords: the generated board", () => {
  it("is one landmass with sea all round it and every settlement on it", () => {
    for (const [width, seats] of BOARDS) {
      const map = generated(width, seats, 1);
      const label = `${width}/${seats}`;
      const tiles = map.board.tiles;
      const land = tiles.flatMap((_, index) =>
        isLand(map, index) ? [index] : [],
      );
      const water = tiles.flatMap((_, index) =>
        isLand(map, index) ? [] : [index],
      );
      expect(land.length, label).toBe(landTileCountV7(width, "FJORDS"));
      for (const [own, wanted] of [
        [land, true],
        [water, false],
      ] as const)
        expect(
          stepsFrom(
            width,
            own.slice(0, 1),
            (index) => isLand(map, index) === wanted,
            false,
          ).size,
          label,
        ).toBe(own.length);
      // No land on the edge, and Shorecraft ships sail all round and in.
      expect(pangeaCoastRingV7(map.board), label).toBe(true);
      expect(map.capitals, label).toHaveLength(seats);
      for (const at of [...map.capitals, ...map.villages])
        expect(isLand(map, at.y * width + at.x), label).toBe(true);
    }
  });

  it("gives every capital a Port site in its ring, up to the seats it promises", () => {
    for (const [width, seats] of BOARDS) {
      if (seats > fjordPortSeatsV7(width)) continue;
      const map = generated(width, seats, 1);
      for (const capital of map.capitals)
        expect(
          neighbours(width, capital.y * width + capital.x).some(
            (index) => map.board.tiles[index]?.terrain === "SHALLOW_WATER",
          ),
          `${width}/${seats} at ${capital.x},${capital.y}`,
        ).toBe(true);
    }
  });

  it("cuts inlets two or more tiles wide that no unit can hop across", () => {
    for (const [width, seats] of BOARDS) {
      const map = generated(width, seats, 1);
      const inlets = map.fjords ?? [];
      expect(inlets.length).toBeGreaterThanOrEqual(1);
      const water = (x: number, y: number): boolean =>
        x < 0 ||
        y < 0 ||
        x >= width ||
        y >= width ||
        !isLand(map, y * width + x);
      // Every inlet tile is water in a 2 x 2 block of water.
      for (const at of inlets.flat()) {
        expect(water(at.x, at.y)).toBe(true);
        expect(
          [-1, 0].some((dy) =>
            [-1, 0].some((dx) =>
              [0, 1].every((a) =>
                [0, 1].every((b) => water(at.x + dx + a, at.y + dy + b)),
              ),
            ),
          ),
          `${width}/${seats} thin at ${at.x},${at.y}`,
        ).toBe(true);
      }
      // No two land tiles touch corner to corner across water.
      for (let y = 0; y + 1 < width; y += 1)
        for (let x = 0; x + 1 < width; x += 1)
          expect(
            water(x, y) === water(x + 1, y + 1) &&
              water(x + 1, y) === water(x, y + 1) &&
              water(x, y) !== water(x + 1, y),
            `${width}/${seats} corner at ${x},${y}`,
          ).toBe(false);
    }
  });

  it("is far shorter to sail across than to walk round", () => {
    for (const [width, seats] of BOARDS)
      for (const seed of seats === 2 && width <= 16 ? [1, 2] : [1]) {
        const map = generated(width, seats, seed);
        const passing = (map.fjords ?? []).filter((inlet) =>
          inletSavesTheWalk(map, inlet),
        );
        expect(
          passing.length,
          `${width}/${seats} seed ${seed}`,
        ).toBeGreaterThanOrEqual(fjordDetourMinimumV7(width));
      }
  });

  it("is the same for the same seed and differs between seeds", () => {
    const first = generateInitialMapV7(setup(16, 2, 7));
    const again = generateInitialMapV7(setup(16, 2, 7));
    expect(again).toEqual(first);
    const shapes = new Set(
      [1, 2, 3].map((seed) =>
        generated(16, 2, seed)
          .board.tiles.map((tile) => (tile.biome === null ? "~" : "."))
          .join(""),
      ),
    );
    expect(shapes.size).toBe(3);
    expect(canonicalMapRandomHashV7(generated(16, 2, 1))).toBe(
      "f434c2997b9de5199def47bdcd9e5a3cad5dd4df3c7b7b2ded828014b270afee",
    );
    expect(canonicalMapRandomHashV7(generated(25, 4, 1))).toBe(
      "e4a00ad3b6a2935937e73b0acda0831abf0b87a8d97190a9679027931e04fcf4",
    );
  });
});

describe("Fjords: the Normal AI on foot", () => {
  // An inlet from the north splits the land as far as row 6; the village to
  // take is on the far bank.
  const TERRAIN = [
    "~~~~~~~~~~~",
    "~....~~...~",
    "~....~~...~",
    "~....~~...~",
    "~....~~...~",
    "~....~~...~",
    "~....~~...~",
    "~.........~",
    "~.........~",
    "~.........~",
    "~~~~~~~~~~~",
  ];
  const CAPITALS = [
    { x: 2, y: 8 },
    { x: 8, y: 8 },
  ] as const;
  const VILLAGE = { x: 7, y: 2 } as const;

  function arena(at: CoordV7): GameStateV7 {
    const match = navalArenaSetupV7(["ORIGINAL", "UNDEAD"]);
    const seat = (index: 0 | 1) => ({
      faction: match.factions[index] as "ORIGINAL" | "UNDEAD",
      coins: 0,
      technologies: [],
      cities: [{ at: CAPITALS[index], level: 1, rewards: [] }],
      units: [{ role: "FIGHTER" as const, at: index === 0 ? at : CAPITALS[1] }],
      reveal: { radius: 0, rects: [{ x0: 0, y0: 0, x1: 10, y1: 10 }] },
    });
    return buildMissionStateV7(
      {
        id: "FJORD_ARENA",
        revision: 1,
        hidden: true,
        size: 11,
        seed: 1,
        terrain: TERRAIN,
        resources: TERRAIN.map(() => ".".repeat(11)),
        biome: "PLAINS",
        villages: [VILLAGE],
        improvements: [],
        aiMode: "RIVAL",
        seats: [seat(0), seat(1)],
        forbiddenTechnologies: [],
        objective: { kind: "DOMINATION" },
      },
      match,
    );
  }

  it("walks round the head of an inlet instead of waiting on its bank", () => {
    const walk = stepsFrom(
      11,
      [VILLAGE.y * 11 + VILLAGE.x],
      (index) => TERRAIN[Math.floor(index / 11)]?.[index % 11] === ".",
    );
    const away = (at: CoordV7): number => walk.get(at.y * 11 + at.x) as number;
    for (const start of [
      { x: 4, y: 3 },
      { x: 4, y: 6 },
    ]) {
      let state = arena(start);
      const actor = state.turnOrder[state.activeSeatIndex];
      const unit = state.units.find((item) => item.ownerId === actor);
      if (actor === undefined || unit === undefined)
        throw new Error("the arena has no unit to move");
      let moved: CoordV7 | null = null;
      for (let step = 0; step < 8 && moved === null; step += 1) {
        const command = chooseNormalCommandV7(viewForV7(state, actor)).command;
        if (command === null || command.kind === "END_TURN") break;
        const result = applyCommandV7(state, actor, command);
        if (!result.accepted) throw new Error(result.error.code);
        state = result.state;
        if (command.kind === "MOVE" && command.unitId === unit.id)
          moved = command.path.at(-1) ?? null;
      }
      if (moved === null) throw new Error(`no move from ${start.x},${start.y}`);
      expect(away(moved)).toBeLessThan(away(start));
    }
  });
});
