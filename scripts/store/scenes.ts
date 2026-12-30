import {
  AUDIO_SETTINGS_STORAGE_KEY_V1,
  MUSIC_SETTINGS_STORAGE_KEY_V1,
} from "../../src/audio/audio-settings";
import { CAMPAIGNS_V7 } from "../../src/campaign/campaigns";
import {
  MAP_GENERATION_REVISION_V7,
  PRIOR_RULESET_7_IDS,
  RULESET_7_ID,
  TECHNOLOGY_IDS_V7,
  canonicalHash,
  parseGameStateV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type ImprovementIdV7,
  type MatchSetupV7,
  type RewardIdV7,
  type TechnologyIdV7,
  type UnitRoleIdV7,
} from "../../src/engine/index";
import { buildMissionStateV7 } from "../../src/engine/v7/missions/build";
import {
  CAMPAIGN_PROGRESS_FORMAT_V7,
  CAMPAIGN_PROGRESS_STORAGE_KEY_V7,
  SAVE_STORAGE_KEY_V7,
  parseCampaignProgressV7,
  parseSaveV7,
} from "../../src/persistence/index";
import {
  TRIBE_STARS_FORMAT_V7,
  TRIBE_STARS_STORAGE_KEY_V7,
  parseTribeStarsV7,
} from "../../src/persistence/tribe-stars-v7";
import {
  FIRST_STEPS_STORAGE_KEY_V7,
  serializeFirstStepsProgressV7,
  setFirstStepsEnabledV7,
} from "../../src/render/first-steps-v7";

type Storage = Readonly<Record<string, string>>;

const SAVED_AT = "2026-12-29T12:00:00.000Z";

/** A player past the first games: no hints, no sound. */
export function settledPlayer(): Storage {
  const silent = JSON.stringify({ enabled: false, volume: 0 });
  return {
    [AUDIO_SETTINGS_STORAGE_KEY_V1]: silent,
    [MUSIC_SETTINGS_STORAGE_KEY_V1]: silent,
    [FIRST_STEPS_STORAGE_KEY_V7]: serializeFirstStepsProgressV7(
      setFirstStepsEnabledV7(false),
    ),
  };
}

const CAMPAIGN_IDS = CAMPAIGNS_V7.map(({ id }) => id);

/**
 * Campaign progress, and with it every tribe unlocked: the stars of each
 * campaign's won missions, one digit a mission, in the campaigns' order.
 */
export function campaignWins(stars: readonly string[]): Storage {
  const progress = JSON.stringify({
    format: CAMPAIGN_PROGRESS_FORMAT_V7,
    version: 2,
    campaigns: Object.fromEntries(
      stars.map((digits, order) => [
        CAMPAIGN_IDS[order],
        {
          completed: Object.fromEntries(
            [...digits].map((digit, index) => [
              CAMPAIGNS_V7[order]?.chapter?.missions[index]?.missionId,
              {
                firstWonAt: SAVED_AT,
                bestRounds: 11 + index,
                stars: Number(digit),
              },
            ]),
          ),
        },
      ]),
    ),
  });
  const read = parseCampaignProgressV7(progress);
  if (read.kind !== "VALID") throw new Error(read.diagnostic);
  return { [CAMPAIGN_PROGRESS_STORAGE_KEY_V7]: progress };
}

/** The best stars of some tribes in quick matches. */
export function tribeStars(
  stars: Partial<Record<FactionIdV7, 1 | 2 | 3>>,
): Storage {
  const records = JSON.stringify({
    format: TRIBE_STARS_FORMAT_V7,
    version: 1,
    modes: {
      DOMINATION: Object.fromEntries(
        Object.entries(stars).map(([faction, count]) => [
          faction,
          {
            stars: count,
            glow: false,
            bestRating: 60,
            firstAt: SAVED_AT,
            updatedAt: SAVED_AT,
          },
        ]),
      ),
    },
  });
  const read = parseTribeStarsV7(records);
  if (read.kind !== "VALID") throw new Error(read.diagnostic);
  return { [TRIBE_STARS_STORAGE_KEY_V7]: records };
}

/**
 * A hand-built board as the game's own saved match, opened with Continue.
 * It is written as a match carried over from the ruleset before, because
 * such a save starts at a board and not at a setup (docs/architecture/
 * SAVES.md), and the game's loader checks it here as it will there.
 */
export function savedMatch(state: GameStateV7): Storage {
  const { commandIndex } = state;
  const save = JSON.stringify({
    format: "pulp-wars-save",
    version: 7,
    rulesetId: RULESET_7_ID,
    setup: state.setup,
    state,
    randomState: state.random,
    start: {
      state,
      rulesetChanges: [
        {
          fromRulesetId: PRIOR_RULESET_7_IDS.at(-1),
          toRulesetId: RULESET_7_ID,
          commandIndex,
        },
      ],
    },
    acceptedCommands: [],
    commandIndex,
    stateHash: canonicalHash(state),
    savedAt: SAVED_AT,
  });
  const read = parseSaveV7(save);
  if (read.kind !== "VALID") throw new Error(read.diagnostic);
  return { [SAVE_STORAGE_KEY_V7]: save };
}

// ------------------------------------------------------------- the boards

/** `[what, x, y]`, and for a unit the HP it has lost. */
type Placed<What> = readonly [What, number, number, number?];

interface Seat {
  readonly faction: FactionIdV7;
  readonly coins: number;
  /** The capital first: `[x, y, level]`; a capital holds 5 x 5 tiles. */
  readonly cities: readonly (readonly [number, number, number])[];
  readonly units: readonly Placed<UnitRoleIdV7>[];
  readonly without?: readonly TechnologyIdV7[];
}

interface Board {
  readonly mapType: MatchSetupV7["mapType"];
  readonly round: number;
  /** One letter a tile, see `LEGEND`. */
  readonly land: readonly string[];
  readonly buildings: readonly Placed<ImprovementIdV7>[];
  readonly roads: readonly (readonly [number, number])[];
  readonly villages: readonly (readonly [number, number])[];
  /** What the player has seen, as squares: `[x, y, radius]`. */
  readonly seen: readonly (readonly [number, number, number])[];
  readonly seats: readonly Seat[];
}

const REWARDS: readonly RewardIdV7[] = [
  "STOCKPILE",
  "WALLS",
  "BOOM",
  "JUGGERNAUT",
  "TREASURY",
];

const at = ([x, y]: readonly [number, number, ...unknown[]]): CoordV7 => ({
  x,
  y,
});

/** Terrain and resource in the letters of a mission's two layers. */
const LEGEND: Readonly<Record<string, string>> = {
  ".": "..", // Grass
  e: ".e", // Fertile Ground
  r: ".r", // Fruit
  f: "f.", // Forest
  g: "fg", // Forest with Game
  "^": "^.", // Mountain
  o: "^o", // Mountain with Ore
  "~": "~.", // Water
  s: "~s", // Water with Fish
  p: "~p", // Water with Pearls
};

/** The ground a building stands on; the others need bare Grass. */
const GROUND: Partial<Record<ImprovementIdV7, string>> = {
  FARM: "e",
  LUMBER_CAMP: "f",
  MINE: "o",
  PORT: "~",
  SHIPYARD: "~",
};

/** The mission's layers, with the ground ready under cities and buildings. */
function layers(board: Board): { terrain: string[]; resources: string[] } {
  const ground = new Map<string, string>();
  for (const [building, x, y] of board.buildings)
    ground.set(`${x},${y}`, GROUND[building] ?? ".");
  const towns = [...board.villages, ...board.seats.flatMap((s) => s.cities)];
  for (const [x, y] of towns) ground.set(`${x},${y}`, ".");
  const layer = (index: number): string[] =>
    board.land.map((row, y) =>
      [...row]
        .map((tile, x) => LEGEND[ground.get(`${x},${y}`) ?? tile]?.[index])
        .join(""),
    );
  return { terrain: layer(0), resources: layer(1) };
}

/** The index of the city closest to a tile. */
function nearest(cities: Seat["cities"], x: number, y: number): number {
  const away = cities.map(([cx, cy]) => Math.hypot(cx - x, cy - y));
  return away.indexOf(Math.min(...away));
}

/**
 * A board as a state of a match against the AI. The game's own mission
 * builder makes it and checks every tile, unit and city; then it gets a
 * turn number and wounds and has to pass the state schema.
 */
function match(id: string, board: Board): GameStateV7 {
  const size = board.land.length as 16;
  const setup: MatchSetupV7 = {
    rulesetId: RULESET_7_ID,
    seed: 5,
    width: size,
    height: size,
    aiCount: board.seats.length - 1,
    aiDifficulty: "NORMAL",
    aiMode: "RIVAL",
    humanColor: "CORAL",
    factions: board.seats.map(({ faction }) => faction),
    mapType: board.mapType,
    mapGenerationRevision: MAP_GENERATION_REVISION_V7,
    curiosities: false,
  };
  const built = buildMissionStateV7(
    {
      id,
      revision: 1,
      hidden: true,
      size,
      seed: 5,
      ...layers(board),
      biome: "PLAINS",
      villages: board.villages.map(at),
      roads: board.roads.map(at),
      improvements: board.buildings.map(([improvement, x, y]) => ({
        improvement,
        at: { x, y },
      })),
      graves: [],
      aiMode: "RIVAL",
      seats: board.seats.map(
        ({ faction, coins, cities, units, without }, seat) => ({
          faction,
          coins,
          technologies: TECHNOLOGY_IDS_V7.filter(
            (technology) => without?.includes(technology) !== true,
          ),
          cities: cities.map(([x, y, level], index) => ({
            at: { x, y },
            level,
            rewards: REWARDS.slice(0, level - 1),
            ...(index === 0 ? { landGrant: true as const } : {}),
          })),
          units: units.map(([role, x, y]) => ({
            role,
            at: { x, y },
            home: nearest(cities, x, y),
          })),
          reveal: {
            radius: 2,
            rects: (seat === 0 ? board.seen : []).map(([x, y, radius]) => ({
              x0: Math.max(0, x - radius),
              y0: Math.max(0, y - radius),
              x1: Math.min(size - 1, x + radius),
              y1: Math.min(size - 1, y + radius),
            })),
          },
        }),
      ),
      forbiddenTechnologies: [],
      objective: { kind: "DOMINATION" },
    },
    setup,
  );
  const on = (place: CoordV7, x: number, y: number): boolean =>
    place.x === x && place.y === y;
  const state = parseGameStateV7({
    ...built,
    round: board.round,
    // Nothing trained or built yet this turn.
    cities: built.cities.map((city) => ({
      ...city,
      cityActionAvailable: city.ownerId === built.humanPlayerId,
    })),
    units: built.units.map((unit) => {
      const lost = board.seats
        .flatMap(({ units }) => units)
        .find(([, x, y]) => on(unit.at, x, y))?.[3];
      return { ...unit, hp: unit.hp - (lost ?? 0) };
    }),
  });
  if (state === null) throw new Error(`${id} is not a legal state`);
  return state;
}

/** Candy against the Ice Folk and the Cult: three giants in one place. */
export const giants = (): GameStateV7 =>
  match("STORE_GIANTS", {
    mapType: "PANGEA",
    round: 21,
    land: [
      "~~~~~~~~~~~~~~~~",
      "~~~oof....oo~~~~",
      "~~f..^r^g..ef~~~",
      "~g..g.....o..g~~",
      "~..o....f....^.~",
      "~.g...o....g.e.~",
      "~o...f.....^.f.~",
      "~e..........f..~",
      "~g..o.e.f......~",
      "~..ef......g.o.~",
      "~.g...eo.r...g.~",
      "~..e.g....g...~~",
      "~o.f..e..o..g.~~",
      "~~.rf..g...^.~~~",
      "~~~f..^e..f.~~~~",
      "~~~~~~~~~~~~~~~~",
    ],
    buildings: [
      ["FARM", 3, 9],
      ["FARM", 3, 11],
      ["FARM", 6, 12],
      ["FARM", 6, 10],
      ["MINE", 4, 8],
      ["MINE", 7, 10],
      ["WINDMILL", 5, 11],
    ],
    roads: [
      [5, 9],
      [4, 9],
    ],
    villages: [
      [2, 7],
      [12, 5],
    ],
    seen: [
      [5, 7, 4],
      [8, 5, 4],
      [11, 8, 3],
      [3, 12, 2],
      [8, 12, 2],
    ],
    seats: [
      {
        faction: "CANDY",
        coins: 38,
        cities: [[5, 10, 5]],
        units: [
          ["JUGGERNAUT", 6, 7, 9],
          ["SWORDSMAN", 7, 8, 4],
          ["GUARD", 5, 7, 5],
          ["MARKSMAN", 5, 8],
          ["CATAPULT", 6, 9],
          ["KNIGHT", 8, 9, 3],
          ["RAIDER", 9, 10],
          ["CAPTAIN", 7, 9],
          ["FIGHTER", 5, 10],
          ["FIGHTER", 3, 7, 4],
        ],
      },
      {
        faction: "ICE_FOLK",
        coins: 11,
        cities: [[8, 3, 5]],
        units: [
          ["JUGGERNAUT", 8, 6, 12],
          ["KNIGHT", 9, 5, 5],
          ["SWORDSMAN", 7, 6, 8],
          ["GUARD", 5, 6, 6],
          ["CATAPULT", 8, 5],
          ["CAPTAIN", 7, 4],
          ["MARKSMAN", 6, 5],
          ["RAIDER", 4, 5],
          ["FIGHTER", 8, 3],
        ],
      },
      {
        faction: "CULT",
        coins: 9,
        cities: [[12, 9, 4]],
        units: [
          ["JUGGERNAUT", 9, 8, 14],
          ["GUARD", 12, 9],
          ["MARKSMAN", 11, 8],
          ["FIGHTER", 10, 9, 3],
          ["FIGHTER", 10, 11],
          ["CAPTAIN", 11, 10],
          ["CATAPULT", 12, 7],
          ["RAIDER", 10, 7],
        ],
      },
    ],
  });

/** Ships of the Humans, the Dinosaurs and the Martians round one islet. */
export const seaBattle = (): GameStateV7 =>
  match("STORE_SEA", {
    mapType: "ARCHIPELAGO",
    round: 24,
    land: [
      "~~~~~~~~~~~~~~~~",
      "~~gr~~~~~~~o.g~~",
      "~oe.g~~~~~~..eo~",
      "~.re~~~~~~sg..~~",
      "~~.~~~~~~~~~.~~~",
      "~~~~~~~~s~~~~~~~",
      "~~~~~~~f.p~~~~~~",
      "~~~~~~~.^~~~~~~~",
      "~~~~~~~~~~~~sg~~",
      "~~~~~~~~~~~~.eo~",
      "~~ge~~~~~~~~...~",
      "~.e.gs~~~~~~~g.~",
      "~oer.~~~~~~~~~~~",
      "~g..~~~~~~~~~~~~",
      "~~.s~~~~~~~~~~~~",
      "~~~~~~~~~~~~~~~~",
    ],
    buildings: [
      ["FARM", 3, 10],
      ["FARM", 2, 11],
      ["FARM", 2, 12],
      ["LUMBER_CAMP", 4, 11],
      ["PORT", 4, 10],
      ["SHIPYARD", 5, 12],
      ["PORT", 11, 9],
      ["PORT", 10, 2],
    ],
    roads: [],
    villages: [[2, 2]],
    seen: [
      [7, 8, 4],
      [10, 6, 4],
      [5, 4, 3],
      [12, 9, 3],
      [12, 3, 2],
      [3, 2, 2],
      [7, 12, 2],
    ],
    seats: [
      {
        faction: "ORIGINAL",
        coins: 31,
        cities: [[3, 11, 5]],
        units: [
          ["BATTLESHIP", 7, 8, 6],
          ["BATTLESHIP", 6, 6, 11],
          ["PATROL_BOAT", 6, 9],
          ["PATROL_BOAT", 8, 10, 3],
          ["PATROL_BOAT", 5, 7],
          ["SUBMARINE", 9, 6, 4],
          ["CATAPULT", 7, 7],
          ["KNIGHT", 4, 12],
          ["JUGGERNAUT", 3, 10],
          ["FIGHTER", 3, 11],
        ],
      },
      {
        faction: "DINOSAUR",
        coins: 7,
        cities: [[12, 2, 4]],
        units: [
          ["BATTLESHIP", 8, 4, 9],
          ["PATROL_BOAT", 7, 5],
          ["PATROL_BOAT", 6, 4, 3],
          ["PATROL_BOAT", 10, 3],
          ["SUBMARINE", 9, 5, 5],
          ["SUBMARINE", 11, 5],
          ["JUGGERNAUT", 11, 2],
          ["FIGHTER", 12, 2],
          ["CAPTAIN", 12, 3],
        ],
      },
      {
        faction: "MARTIAN",
        coins: 12,
        cities: [[13, 10, 4]],
        units: [
          ["BATTLESHIP", 9, 8, 9],
          ["PATROL_BOAT", 10, 7],
          ["PATROL_BOAT", 9, 10, 4],
          ["PATROL_BOAT", 11, 8],
          ["JUGGERNAUT", 12, 9],
          ["GUARD", 13, 10],
          ["CATAPULT", 13, 9],
        ],
      },
    ],
  });

/** A Human realm at work, and the Goblins at its border. */
export const kingdom = (): GameStateV7 =>
  match("STORE_KINGDOM", {
    mapType: "PANGEA",
    round: 17,
    land: [
      "~~~~~~~~~~~~~~~~",
      "~~~g.oo..g.gf~~~",
      "~~g..oo.g..fg.~~",
      "~gg.e.o..g.o..g~",
      "~.g..g.....g.e.~",
      "~og.eg..o......~",
      "~o..e...o..o..~~",
      "~g..e..g.....g~~",
      "~gf.e..gf....gg~",
      "~~g..g......o..~",
      "~~~...o.e.g.oo.~",
      "~~.gfoo.e..r.g.~",
      "~~.g.o...g...gf~",
      "~~~gf..gf...o~~~",
      "~~~~..gf....~~~~",
      "~~~~~~~~~~~~~~~~",
    ],
    buildings: [
      ["FARM", 4, 6],
      ["FARM", 4, 7],
      ["FARM", 4, 8],
      ["WINDMILL", 5, 7],
      ["LUMBER_CAMP", 5, 5],
      ["LUMBER_CAMP", 7, 8],
      ["LUMBER_CAMP", 7, 7],
      ["SAWMILL", 8, 8],
      ["MINE", 7, 5],
      ["MINE", 8, 6],
      ["FORGE", 8, 7],
      ["MARKET", 5, 6],
      ["FARM", 9, 5],
      ["LUMBER_CAMP", 9, 3],
      ["MINE", 11, 3],
      ["FARM", 8, 10],
      ["FARM", 8, 11],
      ["LUMBER_CAMP", 9, 12],
    ],
    roads: [
      [7, 6],
      [8, 5],
      [9, 4],
      [6, 8],
      [7, 9],
      [8, 9],
      [9, 10],
    ],
    villages: [[3, 12]],
    seen: [
      [6, 7, 5],
      [10, 4, 3],
      [9, 11, 3],
      [12, 9, 3],
      [3, 11, 2],
    ],
    seats: [
      {
        faction: "ORIGINAL",
        coins: 46,
        without: [
          "PLANNING",
          "FIELDCRAFT",
          "COMMERCE",
          "EXPLOSIVES",
          "NAVIGATION",
          "NAVAL_ENGINEERING",
          "SUBMERSIBLES",
        ],
        cities: [
          [6, 7, 6],
          [10, 4, 4],
          [9, 11, 4],
        ],
        units: [
          ["FIGHTER", 6, 8],
          ["KNIGHT", 10, 6],
          ["JUGGERNAUT", 11, 8, 12],
          ["SWORDSMAN", 10, 8, 4],
          ["GUARD", 9, 11],
          ["MARKSMAN", 10, 10],
          ["CATAPULT", 9, 8],
          ["CAPTAIN", 9, 9],
          ["RAIDER", 11, 5],
          ["MARKSMAN", 10, 4],
        ],
      },
      {
        faction: "GOBLIN",
        coins: 8,
        cities: [[13, 7, 4]],
        units: [
          ["JUGGERNAUT", 12, 8, 15],
          ["FIGHTER", 12, 9, 2],
          ["FIGHTER", 11, 10],
          ["FIGHTER", 12, 10, 1],
          ["SWORDSMAN", 11, 6, 6],
          ["GUARD", 13, 7],
          ["RAIDER", 12, 4],
          ["MARKSMAN", 13, 8],
          ["CAPTAIN", 13, 6],
          ["CATAPULT", 13, 10],
        ],
      },
    ],
  });
