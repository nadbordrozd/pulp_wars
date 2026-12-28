import { describe, expect, it } from "vitest";
import { chooseNormalCommandV7 } from "../../src/ai/v7";
import {
  viewForV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import { sameV7, seatIdV7 } from "../fixtures/v7-goblin-arena";
import {
  at,
  fieldV7,
  mountainV7,
  unexploreV7,
} from "../fixtures/v7-revision20";

/**
 * A giant sooner, where it can walk to the enemy (`pulp_wars-kali.20`,
 * docs/architecture/NORMAL_AI.md): at level 4 a Normal army seat takes the
 * Population Boom, also when that does not reach level 5 at once, if a
 * hostile center or land unit it knows can be reached on foot from the city.
 * Otherwise it takes the Economic Miracle.
 *
 * Board: open Grass, 11 x 11, two seats: seat 1 (an AI, to move) with its
 * capital (2, 8), seat 0 with (8, 8). The column x = 5 parts them.
 */

const CAPITAL = at(2, 8);
const COLUMN: readonly CoordV7[] = Array.from({ length: 11 }, (_, y) =>
  at(5, y),
);
/** The people a city has taken in by the time it reaches level 4. */
const TO_LEVEL_FOUR = 9;

interface LevelFourOptions {
  readonly faction?: FactionIdV7;
  readonly techs?: readonly TechnologyIdV7[];
  readonly water?: readonly CoordV7[];
  /** Where seat 0's second Fighter stands. */
  readonly raider?: CoordV7;
  /** A change of the board before the city grows. */
  readonly change?: (state: GameStateV7) => GameStateV7;
}

/** Seat 1's capital has just reached level 4 with `population` people. */
function levelFour(
  population: number,
  {
    faction = "ORIGINAL",
    techs = [],
    water,
    raider,
    change = (state) => state,
  }: LevelFourOptions = {},
): GameStateV7 {
  const field = fieldV7(
    [
      { seat: 1, role: "FIGHTER", at: CAPITAL },
      { seat: 0, role: "FIGHTER", at: at(8, 8) },
      ...(raider === undefined
        ? []
        : [{ seat: 0, role: "FIGHTER" as const, at: raider }]),
    ],
    {
      factions: ["ORIGINAL", faction],
      activeSeat: 1,
      coins: 0,
      techs: { 0: ["DRILL"], 1: ["DRILL", ...techs] },
      ...(water === undefined ? {} : { water }),
    },
  );
  const start = change(field);
  const capital = start.cities.find((city) => sameV7(city.at, CAPITAL));
  if (capital === undefined) throw new Error("no capital");
  return {
    ...start,
    cities: start.cities.map((city) =>
      city.id === capital.id
        ? {
            ...city,
            level: 4,
            population,
            economicPopulation:
              TO_LEVEL_FOUR + population - city.permanentPopulation,
            rewards: [
              { reachedLevel: 2, reward: "STOCKPILE" as const },
              { reachedLevel: 3, reward: "WALLS" as const },
            ],
          }
        : city,
    ),
    pendingChoices: [
      {
        kind: "CITY_REWARD",
        cityId: capital.id,
        reachedLevel: 4,
        candidates: ["BOOM", "ECONOMIC_MIRACLE"],
      },
    ],
  };
}

const reward = (state: GameStateV7) => {
  const command = chooseNormalCommandV7(
    viewForV7(state, seatIdV7(state, 1)),
  ).command;
  return command?.kind === "CHOOSE_CITY_REWARD" ? command.reward : null;
};

const easy = (state: GameStateV7): GameStateV7 => ({
  ...state,
  setup: { ...state.setup, aiDifficulty: "EASY" },
});

/** The two villages of the column are water, the rest of it Mountains. */
const RIDGE = {
  water: COLUMN.filter(({ y }) => y === 5 || y === 8),
  change: (state: GameStateV7): GameStateV7 =>
    COLUMN.filter(({ y }) => y !== 5 && y !== 8).reduce(
      (next, where) => mountainV7(next, where),
      state,
    ),
};

describe("pulp_wars-kali.20: the level 4 reward", () => {
  it.each(["ORIGINAL", "GOBLIN", "UNDEAD", "CANDY"] as const)(
    "a Normal %s seat takes the Boom, far from level 5, with an enemy a walk away",
    (faction) => {
      expect(reward(levelFour(0, { faction }))).toBe("BOOM");
    },
  );

  it("takes the Miracle when water lies between the city and the enemy", () => {
    expect(reward(levelFour(0, { water: COLUMN }))).toBe("ECONOMIC_MIRACLE");
    // One dry tile is a way.
    expect(reward(levelFour(0, { water: COLUMN.slice(1) }))).toBe("BOOM");
    // An enemy who has come ashore can be walked to.
    expect(reward(levelFour(0, { water: COLUMN, raider: at(3, 3) }))).toBe(
      "BOOM",
    );
  });

  it("takes the Miracle behind Mountains it has no Engineering for", () => {
    expect(reward(levelFour(0, RIDGE))).toBe("ECONOMIC_MIRACLE");
    expect(reward(levelFour(0, { ...RIDGE, techs: ["ENGINEERING"] }))).toBe(
      "BOOM",
    );
  });

  it("does not count a way through land it has not seen", () => {
    const hide = (state: GameStateV7) => unexploreV7(state, 1, COLUMN);
    expect(reward(levelFour(0, { change: hide }))).toBe("ECONOMIC_MIRACLE");
  });

  it("takes the Boom behind the water too when it reaches level 5 at once", () => {
    expect(reward(levelFour(2, { water: COLUMN }))).toBe("BOOM");
  });

  it("leaves an Easy seat its Miracle", () => {
    expect(reward(easy(levelFour(0)))).toBe("ECONOMIC_MIRACLE");
    expect(reward(easy(levelFour(2)))).toBe("BOOM");
  });
});
