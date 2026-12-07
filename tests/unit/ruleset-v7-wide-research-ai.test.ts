import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  chooseNormalTurnCommandV7,
  inspectNormalArmyV7,
} from "../../src/ai/v7";
import {
  ARMY_FIRST_OF_KIND_PRIORITY_V7,
  ARMY_OPENING_ROUNDS_V7,
  ARMY_WIDE_RESEARCH_CITIES_V7,
  ARMY_WIDE_RESEARCH_PRIORITY_V7,
  ARMY_WIDE_RESEARCH_ROUNDS_V7,
} from "../../src/ai/v7-army";
import {
  cityId,
  viewForV7,
  type CityStateV7,
  type CommandV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type PlayerViewV7,
  type TechnologyIdV7,
  type UnitRoleIdV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import {
  applyOkV7,
  goblinArenaV7,
  seatIdV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-1yv7`: a wide seat keeps researching. Technology prices rise
 * with every city, and in the opening a seat not under attack kept no
 * Coins for a technology it could not buy that turn (`pulp_wars-phcc`), so
 * in the five-AI game of `pulp_wars-6lw6` a Goblin seat with six cities
 * owned two technologies in round 8, and at round 10 every AI army was its
 * basic unit. Now, in the opening, a seat with
 * `ARMY_WIDE_RESEARCH_CITIES_V7` cities and an army that is not thin runs a
 * research clock of `ARMY_WIDE_RESEARCH_ROUNDS_V7` rounds a technology
 * (`armyWideResearchClockDueV7`): it keeps the price less one turn's
 * income, buys the technology before a city level-up and a capture, and
 * trains the first unit of each kind it unlocks before more growth.
 *
 * Boards (tests/fixtures/v7-goblin-arena.ts, two seats, 11 by 11, every
 * tile explored, open Grass, no villages): the seat's level-1 capital at
 * (8, 8) and level-1 cities at (8, 3) and (4, 3) (`cities`: how many of
 * them it owns), the Human seat's capital at (2, 8) and a Fighter of it in
 * the far corner. Every unit of the seat is homeless, so every slot is
 * free. No match is played: each test runs one decision or one turn.
 */

const ROUND = 8;

interface ArenaOptionsV7 {
  readonly faction?: FactionIdV7;
  readonly techs: readonly TechnologyIdV7[];
  readonly coins: number;
  readonly round?: number;
  /** The seat's cities, 1 to 3. */
  readonly cities?: number;
  /** The seat's Fighters (by its cities). */
  readonly fighters?: number;
  /** Other units of the seat. */
  readonly extra?: readonly {
    readonly role: UnitRoleIdV7;
    readonly at: CoordV7;
  }[];
  /** Fruit tiles. */
  readonly fruit?: readonly CoordV7[];
}

const FIGHTER_TILES: readonly CoordV7[] = [
  at(9, 9),
  at(9, 7),
  at(9, 2),
  at(7, 2),
  at(5, 2),
  at(3, 2),
  at(9, 4),
  at(5, 4),
];

function arena(options: ArenaOptionsV7): GameStateV7 {
  const pieces: GoblinPieceV7[] = [
    ...FIGHTER_TILES.slice(0, options.fighters ?? 6).map((where) => ({
      seat: 0,
      role: "FIGHTER" as const,
      at: where,
    })),
    ...(options.extra ?? []).map((item) => ({
      seat: 0,
      role: item.role,
      at: item.at,
    })),
    { seat: 1, role: "FIGHTER", at: at(0, 10) },
  ];
  const base = goblinArenaV7(
    [options.faction ?? "ORIGINAL", "ORIGINAL"],
    pieces,
    { techs: { 0: options.techs, 1: [] }, coins: options.coins },
  );
  const owner = seatIdV7(base, 0);
  const centers = [at(8, 3), at(4, 3)].slice(
    0,
    Math.max(0, (options.cities ?? 3) - 1),
  );
  const added: CityStateV7[] = centers.map((center, index) => ({
    id: cityId(base.nextEntityId + index),
    ownerId: owner,
    at: center,
    level: 1,
    permanentPopulation: 0,
    economicPopulation: 0,
    population: 0,
    isCapital: false,
    expanded: false,
    landGrantUsed: false,
    cityActionAvailable: true,
    rewards: [],
  }));
  const near = (left: CoordV7, right: CoordV7) =>
    Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y)) <= 1;
  return checkedV7({
    ...base,
    round: options.round ?? ROUND,
    nextEntityId: base.nextEntityId + added.length,
    cities: [...base.cities, ...added],
    units: base.units.map((unit) => ({ ...unit, homeCityId: null })),
    board: {
      ...base.board,
      tiles: base.board.tiles.map((tile) => {
        const resource = options.fruit?.some(
          (item) => item.x === tile.at.x && item.y === tile.at.y,
        )
          ? ("FRUIT" as const)
          : null;
        const city = added.find((item) => near(item.at, tile.at));
        if (city !== undefined)
          return {
            ...tile,
            biome: "PLAINS" as const,
            terrain: "GRASS" as const,
            resource,
            improvement: null,
            road: false,
            fieldDefense: false,
            site:
              tile.at.x === city.at.x && tile.at.y === city.at.y
                ? ("CITY" as const)
                : null,
            territoryCityId: city.id,
          };
        return tile.site === "CAPITAL"
          ? tile
          : {
              ...tile,
              biome: "PLAINS" as const,
              terrain: "GRASS" as const,
              resource,
              improvement: null,
              road: false,
              fieldDefense: false,
              site: null,
            };
      }),
    },
  });
}

function viewOf(state: GameStateV7): PlayerViewV7 {
  return viewForV7(state, seatIdV7(state, 0));
}

/** Seat 0 plays its turn with the Normal policy. */
function policyTurn(start: GameStateV7): {
  readonly commands: readonly CommandV7[];
  readonly state: GameStateV7;
} {
  const actor = seatIdV7(start, 0);
  const commands: CommandV7[] = [];
  let state = start;
  for (let accepted = 0; accepted < 128; accepted += 1) {
    const view = viewForV7(state, actor);
    const command = chooseNormalTurnCommandV7(
      view,
      accepted,
      128,
      chooseNormalCommandV7(view),
    );
    if (command === null) throw new Error("no command");
    commands.push(command);
    if (command.kind === "END_TURN") return { commands, state };
    state = applyOkV7(state, actor, command).state;
  }
  throw new Error("the turn did not end");
}

const coinsOf = (state: GameStateV7): number =>
  state.players.find((player) => player.seat === 0)?.coins ?? 0;

/** The Coins-spending commands of a turn, in order. */
const purchases = (commands: readonly CommandV7[]): readonly string[] =>
  commands.flatMap((command) =>
    command.kind === "TRAIN"
      ? [`TRAIN ${command.role}`]
      : command.kind === "RESEARCH"
        ? [`RESEARCH ${command.tech}`]
        : [],
  );

// A Human seat owning Gathering and Hunting: its next technology is
// Marksmanship (the Marksman, the first unit of its order), 6 Coins and 2
// more for each city beyond the first.
const OPENER: readonly TechnologyIdV7[] = ["GATHERING", "HUNTING"];

describe("pulp_wars-1yv7: a wide seat keeps researching", () => {
  it("names its thresholds", () => {
    expect(ARMY_WIDE_RESEARCH_CITIES_V7).toBe(3);
    expect(ARMY_WIDE_RESEARCH_ROUNDS_V7).toBe(2);
    // Above a city level-up in the opening (1342) and a capture (1340).
    expect(ARMY_WIDE_RESEARCH_PRIORITY_V7).toBe(1343);
    // Above the due research (1219) and cheap growth (1218).
    expect(ARMY_FIRST_OF_KIND_PRIORITY_V7).toBe(1220);
  });

  it("a seat of three cities short of its technology keeps the Coins for it instead of training Fighters", () => {
    const state = arena({ techs: OPENER, coins: 8 });
    const army = inspectNormalArmyV7(viewOf(state));
    expect(army.research).toMatchObject({ tech: "MARKSMANSHIP", cost: 10 });
    expect(army.wideResearchClock).toBe(true);
    expect(army.researchFloor).toBeGreaterThan(0);
    // It keeps the price less one turn's income: 10 less 4.
    expect(army.researchFloor).toBe(6);
    const turn = policyTurn(state);
    // (Before, phcc kept no Coins for a technology it could not buy that
    // turn, and it trained a Fighter in each of its three cities.)
    expect(purchases(turn.commands)).toEqual(["TRAIN FIGHTER"]);
    expect(coinsOf(turn.state)).toBe(6);
  });

  it("with the price in hand it buys the technology first", () => {
    const turn = policyTurn(arena({ techs: OPENER, coins: 12 }));
    expect(purchases(turn.commands)[0]).toBe("RESEARCH MARKSMANSHIP");
  });

  it("two cities, a thin army, a clock that is not due, or the end of the opening: it trains as before", () => {
    const twoCities: ArenaOptionsV7 = { techs: OPENER, coins: 8, cities: 2 };
    const cases: readonly ArenaOptionsV7[] = [
      twoCities,
      // Three cities and four land units: thin (fewer than its cities and
      // two more).
      { techs: OPENER, coins: 8, fighters: 4 },
      // Four technologies, three toward the tempo, in round 5: due in
      // round 6.
      {
        techs: [...OPENER, "SCOUTING"],
        coins: 8,
        round: 5,
      },
      { techs: OPENER, coins: 8, round: ARMY_OPENING_ROUNDS_V7 + 1 },
    ];
    for (const options of cases) {
      const state = arena(options);
      expect(inspectNormalArmyV7(viewOf(state)).wideResearchClock).toBe(false);
    }
    // Two cities: it fills its slots.
    const two = policyTurn(arena(twoCities));
    expect(purchases(two.commands)).toContain("TRAIN FIGHTER");
  });

  it("trains the first unit of a kind it has unlocked before buying the next technology", () => {
    // Marksmanship owned, no Marksman fielded, 12 Coins (Drill, the next
    // step, costs 7): the clock waits and the Marksman comes first.
    const state = arena({ techs: [...OPENER, "MARKSMANSHIP"], coins: 12 });
    expect(inspectNormalArmyV7(viewOf(state)).wideResearchClock).toBe(false);
    const turn = policyTurn(state);
    expect(purchases(turn.commands)[0]).toBe("TRAIN MARKSMAN");
  });

  it("the first unit of a kind goes before cheap growth", () => {
    // 4 Coins, the Marksman's price, and one Fruit by the city at (8, 3) (a
    // 2-Coin harvest at 1218 that does not level the city). Before, the
    // harvest came first and the Marksman was not affordable after it.
    const state = arena({
      techs: [...OPENER, "MARKSMANSHIP"],
      coins: 4,
      fruit: [at(7, 4)],
    });
    const turn = policyTurn(state);
    expect(purchases(turn.commands)).toEqual(["TRAIN MARKSMAN"]);
    expect(
      turn.commands.some((command) => command.kind === "HARVEST_FRUIT"),
    ).toBe(false);
  });

  it("with a Marksman fielded the clock runs again", () => {
    const state = arena({
      techs: [...OPENER, "MARKSMANSHIP"],
      coins: 4,
      extra: [{ role: "MARKSMAN", at: at(7, 9) }],
    });
    const army = inspectNormalArmyV7(viewOf(state));
    expect(army.wideResearchClock).toBe(true);
    expect(army.research?.tech).toBe("DRILL");
  });
});
