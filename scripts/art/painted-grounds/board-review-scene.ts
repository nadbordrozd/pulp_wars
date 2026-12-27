/**
 * Hand-built states for the board review of the Candy ground (bead
 * pulp_wars-w88r, scripts/art/painted-grounds-review.ts). Loaded in the
 * browser through the Vite dev server; nothing here is part of the game
 * build and no match is played.
 *
 * `board`: 14 x 14. Candy land (x 3 to 8, y 2 to 10) with its units,
 * buildings, wood, mountains, resources and roads; Grass to the west and
 * north, Ice Folk snow to the north-east (x 9 on, y 2 to 6), Dwarf moss to the
 * south-west, fog to the south-east.
 *
 * `whole`: 20 x 20, all of its land Candy's, for a repeat in the ground.
 */
import {
  RULESET_7_ID,
  buildMissionStateV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type ImprovementIdV7,
  type MissionDefinitionV7,
  type UnitRoleIdV7,
} from "../../../src/engine/index";

const BOARD = [
  "..............",
  "..f...........",
  "...^^...ff....",
  "...^^...f.....",
  "......f.......",
  "..f...........",
  "...f......^...",
  "...ff.........",
  "...f...^......",
  ".......^......",
  "..............",
  "..............",
  "..............",
  "~~~~~~~~~~~~~~",
] as const;
const BOARD_RESOURCES = [
  "..............",
  "..............",
  "....o...g.....",
  "..............",
  ".....r........",
  "..............",
  "......e.......",
  "..............",
  "...g..........",
  ".......o......",
  "..............",
  "..............",
  "..............",
  "..............",
] as const;

type Placed = readonly [role: UnitRoleIdV7, x: number, y: number];

const BOARD_UNITS: readonly Placed[] = [
  ["FIGHTER", 5, 5],
  ["KNIGHT", 7, 5],
  ["GUARD", 4, 5],
  ["MARKSMAN", 6, 7],
  ["RAIDER", 8, 6],
  ["CAPTAIN", 5, 9],
  ["CATAPULT", 7, 3],
  ["JUGGERNAUT", 5, 7],
];
const BOARD_BUILDINGS: readonly (readonly [ImprovementIdV7, number, number])[] =
  [
    ["FARM", 6, 6],
    ["WINDMILL", 7, 7],
    ["LUMBER_CAMP", 3, 7],
    ["MINE", 4, 2],
    ["FORGE", 5, 3],
    ["MARKET", 7, 6],
  ];
const BOARD_ROADS: readonly (readonly [number, number])[] = [
  [6, 5],
  [7, 5],
  [8, 5],
  [9, 5],
  [5, 6],
  [5, 7],
  [5, 8],
  [5, 9],
];

const land = (size: number): string[] =>
  Array.from({ length: size }, () => ".".repeat(size));

function build(mission: MissionDefinitionV7): GameStateV7 {
  const factions = mission.seats.map((seat) => seat.faction as FactionIdV7);
  return buildMissionStateV7(mission, {
    rulesetId: RULESET_7_ID,
    seed: 1,
    width: mission.size,
    height: mission.size,
    aiCount: factions.length - 1,
    aiDifficulty: "NORMAL",
    aiMode: "RIVAL",
    humanColor: "CORAL",
    factions,
    mapType: "CONTINENTS",
    mapGenerationRevision: "REGIONAL_BIOMES_NAVAL_V4",
    curiosities: false,
  });
}

const seat = (
  faction: FactionIdV7,
  city: CoordV7,
  units: readonly Placed[],
): MissionDefinitionV7["seats"][number] => ({
  faction,
  coins: 20,
  technologies: [],
  cities: [{ at: city, level: 1, rewards: [] }],
  units: units.map(([role, x, y]) => ({ role, at: { x, y } })),
  reveal: { radius: 0 },
});

/** The state with each cell's owner by `owner`, and what the viewer sees. */
function settle(
  state: GameStateV7,
  owner: (at: CoordV7) => number | null,
  seen: (at: CoordV7) => boolean,
  buildings: typeof BOARD_BUILDINGS,
  roads: typeof BOARD_ROADS,
): GameStateV7 {
  const cityOf = (at: CoordV7): GameStateV7["cities"][number]["id"] | null => {
    const index = owner(at);
    if (index === null) return null;
    const player = state.players[index];
    return state.cities.find((city) => city.ownerId === player?.id)?.id ?? null;
  };
  const same = (x: number, y: number, at: CoordV7): boolean =>
    x === at.x && y === at.y;
  return {
    ...state,
    players: state.players.map((player) =>
      player.id === state.humanPlayerId
        ? {
            ...player,
            explored: state.board.tiles.map((t) => t.at).filter(seen),
          }
        : player,
    ),
    board: {
      ...state.board,
      tiles: state.board.tiles.map((tile) => ({
        ...tile,
        territoryCityId: cityOf(tile.at),
        improvement:
          buildings.find(([, x, y]) => same(x, y, tile.at))?.[0] ??
          tile.improvement,
        road: tile.road || roads.some(([x, y]) => same(x, y, tile.at)),
      })),
    },
  };
}

function board(): GameStateV7 {
  const state = build({
    id: "CANDY_GROUND_REVIEW",
    revision: 1,
    hidden: true,
    size: 14,
    seed: 1,
    terrain: [...BOARD],
    resources: [...BOARD_RESOURCES],
    biome: "PLAINS",
    villages: [{ x: 7, y: 10 }],
    aiMode: "RIVAL",
    seats: [
      seat("CANDY", { x: 5, y: 5 }, BOARD_UNITS.slice(1)),
      seat("ICE_FOLK", { x: 11, y: 4 }, [
        ["FIGHTER", 9, 4],
        ["GUARD", 10, 3],
      ]),
      seat("DWARF", { x: 1, y: 9 }, [["FIGHTER", 2, 8]]),
      seat("ORIGINAL", { x: 1, y: 3 }, [
        ["FIGHTER", 2, 4],
        ["KNIGHT", 8, 8],
      ]),
    ],
    forbiddenTechnologies: [],
    objective: { kind: "DOMINATION" },
  });
  return settle(
    state,
    ({ x, y }) =>
      x >= 3 && x <= 8 && y >= 2 && y <= 10
        ? 0
        : x >= 9 && y >= 2 && y <= 6
          ? 1
          : x <= 2 && y >= 7 && y <= 11
            ? 2
            : x <= 2 && y >= 2 && y <= 4
              ? 3
              : null,
    ({ x, y }) => !(x >= 9 && y >= 7) && !(x >= 7 && y >= 10) && y <= 11,
    BOARD_BUILDINGS,
    BOARD_ROADS,
  );
}

function whole(): GameStateV7 {
  const size = 20;
  const rows = land(size).map((row, y) =>
    [...row]
      .map((_, x) => {
        const v = (Math.imul(x * 73 + y * 151 + 7, 0x9e3779b1) >>> 0) % 100;
        return v < 9 ? "f" : v < 13 ? "^" : ".";
      })
      .join(""),
  );
  const clear = (x: number, y: number): void => {
    const row = rows[y] ?? "";
    rows[y] = `${row.slice(0, x)}.${row.slice(x + 1)}`;
  };
  const units: Placed[] = (
    [
      ["FIGHTER", 5, 4],
      ["KNIGHT", 9, 7],
      ["GUARD", 13, 5],
      ["MARKSMAN", 7, 12],
      ["RAIDER", 15, 10],
      ["CAPTAIN", 11, 14],
      ["JUGGERNAUT", 4, 16],
    ] as const
  ).map((u) => u);
  for (const [, x, y] of units) clear(x, y);
  clear(9, 9);
  clear(18, 18);
  rows[size - 1] = "~".repeat(size);
  const state = build({
    id: "CANDY_GROUND_REVIEW",
    revision: 1,
    hidden: true,
    size: 20,
    seed: 1,
    terrain: rows,
    resources: land(size),
    biome: "PLAINS",
    villages: [],
    aiMode: "RIVAL",
    seats: [
      seat("CANDY", { x: 9, y: 9 }, units),
      seat("ORIGINAL", { x: 18, y: 18 }, [["FIGHTER", 18, 18]]),
    ],
    forbiddenTechnologies: [],
    objective: { kind: "DOMINATION" },
  });
  return settle(
    state,
    () => 0,
    () => true,
    [],
    [],
  );
}

export const candyGroundSceneV7 = (name: "board" | "whole"): GameStateV7 =>
  name === "board" ? board() : whole();
