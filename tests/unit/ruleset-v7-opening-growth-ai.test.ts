import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  chooseNormalTurnCommandV7,
  inspectNormalArmyV7,
  inspectNormalTacticalFactsV7,
} from "../../src/ai/v7";
import {
  ARMY_OPENING_LEVEL_PRIORITY_V7,
  ARMY_OPENING_RAIDERS_V7,
  ARMY_OPENING_ROUNDS_V7,
  setArmyAggressionV7,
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
  type ResourceIdV7,
  type TechnologyIdV7,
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
 * `pulp_wars-phcc`: growth in the opening (`armyOpeningGrowthV7`). The user
 * found the allied AIs "not aggressive enough, not expansionist enough in
 * the early game", with cities that did not level up. In his five-AI game a
 * Dinosaur seat ended rounds 8 and 10 on 6 Coins with three level-1 cities
 * and free unit slots, saving for Fortification and then Farming, while a
 * lone Raider three tiles from one of its cities kept it on the war
 * footing; a Martian seat bought the root of Industry with the 5 Coins of
 * a Farm that would have levelled its capital, and later trained a Grunt
 * where that Farm was held back by the war footing.
 *
 * Through round `ARMY_OPENING_ROUNDS_V7`, an army seat that is not under
 * attack (no hostile land unit at the gates of a city, at most
 * `ARMY_OPENING_RAIDERS_V7` near its centers and units) keeps no Coins for
 * a technology it cannot buy this turn, lets the war footing hold none of
 * its growth, and with no city threatened buys a city level-up before its
 * research. After the opening, or under attack, the older rules hold.
 *
 * Boards (tests/fixtures/v7-goblin-arena.ts, two seats, 11 by 11, every
 * tile explored, open Grass, no villages): the seat's capital at (8, 8),
 * the Human seat's at (2, 8); `second` adds a level-1 city of the seat at
 * (8, 3). No match is played: each test runs one decision or one turn.
 */

const ROUND = 8;
const LATE = ARMY_OPENING_ROUNDS_V7 + 1;

interface ArenaOptionsV7 {
  readonly faction?: FactionIdV7;
  readonly techs: readonly TechnologyIdV7[];
  readonly coins: number;
  readonly round?: number;
  readonly second?: boolean;
  /**
   * Every unit slot filled: the seat's first two units are the capital's,
   * the next two the second city's (otherwise every unit is homeless).
   */
  readonly full?: boolean;
  readonly resources?: readonly {
    readonly at: CoordV7;
    readonly resource: ResourceIdV7;
  }[];
}

/**
 * The arena: the pieces' units homeless (every slot of a city is free),
 * the villages gone, and the given resources.
 */
function arena(
  pieces: readonly GoblinPieceV7[],
  options: ArenaOptionsV7,
): GameStateV7 {
  const base = goblinArenaV7(
    [options.faction ?? "ORIGINAL", "ORIGINAL"],
    pieces,
    {
      techs: { 0: options.techs, 1: [] },
      coins: options.coins,
    },
  );
  const owner = seatIdV7(base, 0);
  const second: CityStateV7 | null =
    options.second === true
      ? {
          id: cityId(base.nextEntityId),
          ownerId: owner,
          at: at(8, 3),
          level: 1,
          permanentPopulation: 0,
          economicPopulation: 0,
          population: 0,
          isCapital: false,
          expanded: false,
          landGrantUsed: false,
          cityActionAvailable: true,
          rewards: [],
        }
      : null;
  const near = (left: CoordV7, right: CoordV7) =>
    Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y)) <= 1;
  return checkedV7({
    ...base,
    round: options.round ?? ROUND,
    nextEntityId: base.nextEntityId + (second === null ? 0 : 1),
    cities: second === null ? base.cities : [...base.cities, second],
    units: base.units.map((unit) => {
      const index = base.units
        .filter((item) => item.ownerId === owner)
        .indexOf(unit);
      const capital = base.cities.find((city) => city.ownerId === owner);
      return {
        ...unit,
        homeCityId:
          options.full !== true || index < 0
            ? null
            : index < 2
              ? (capital?.id ?? null)
              : (second?.id ?? null),
      };
    }),
    board: {
      ...base.board,
      tiles: base.board.tiles.map((tile) => {
        const resource =
          options.resources?.find(
            (item) => item.at.x === tile.at.x && item.at.y === tile.at.y,
          )?.resource ?? null;
        if (second !== null && near(second.at, tile.at))
          return {
            ...tile,
            biome: "PLAINS" as const,
            terrain: "GRASS" as const,
            resource,
            improvement: null,
            site:
              tile.at.x === second.at.x && tile.at.y === second.at.y
                ? ("CITY" as const)
                : null,
            territoryCityId: second.id,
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
    command.kind === "TRAIN" ||
    command.kind === "RESEARCH" ||
    command.kind === "HARVEST_FRUIT" ||
    command.kind === "BUILD_FARM"
      ? [command.kind]
      : [],
  );

/** Easy's and the missions' play: the army rules of a Normal seat off. */
function withoutArmyRules<T>(run: () => T): T {
  const previous = setArmyAggressionV7("CURRENT");
  try {
    return run();
  } finally {
    setArmyAggressionV7(previous);
  }
}

describe("pulp_wars-phcc: growth in the opening", () => {
  it("names its thresholds", () => {
    expect(ARMY_OPENING_ROUNDS_V7).toBe(15);
    expect(ARMY_OPENING_RAIDERS_V7).toBe(1);
    // Above the due research bought before a capture (1341).
    expect(ARMY_OPENING_LEVEL_PRIORITY_V7).toBe(1342);
  });

  // Two cities with free slots, Fruit by the second, a technology it
  // cannot pay this turn, and one Human Raider three tiles from the second
  // city: the seat is at war and on the war footing.
  const raided = (
    round: number,
    raiders: readonly CoordV7[] = [at(5, 3)],
  ): GameStateV7 =>
    arena(
      [
        { seat: 0, role: "FIGHTER", at: at(9, 9) },
        { seat: 0, role: "FIGHTER", at: at(9, 7) },
        { seat: 0, role: "FIGHTER", at: at(9, 2) },
        ...raiders.map((where) => ({
          seat: 1,
          role: "RAIDER" as const,
          at: where,
        })),
      ],
      {
        techs: ["GATHERING", "HUNTING", "DRILL"],
        coins: 7,
        round,
        second: true,
        resources: [{ at: at(7, 2), resource: "FRUIT" }],
      },
    );

  it("a lone Raider by a city is a raid: the seat fills its free slots and takes its harvest instead of keeping the Coins", () => {
    const state = raided(ROUND);
    const army = inspectNormalArmyV7(viewOf(state));
    expect(army).toMatchObject({ war: true, pressed: true });
    expect(army.research?.cost).toBeGreaterThan(coinsOf(state));
    const turn = policyTurn(state);
    expect(purchases(turn.commands)).toEqual([
      "TRAIN",
      "TRAIN",
      "HARVEST_FRUIT",
    ]);
    expect(coinsOf(turn.state)).toBeLessThan(2);
  });

  it("after the opening the same seat keeps the Coins for the technology, as before", () => {
    // One unit at the threatened city, then the price less one turn's
    // income is kept: the other city trains nothing and the Fruit waits.
    const turn = policyTurn(raided(LATE));
    expect(purchases(turn.commands)).toEqual(["TRAIN"]);
    expect(coinsOf(turn.state)).toBeGreaterThan(2);
  });

  it("two enemy units in contact are a war: the research clock keeps its Coins in the opening too", () => {
    const state = raided(ROUND, [at(5, 3), at(5, 2)]);
    const turn = policyTurn(state);
    expect(purchases(turn.commands)).toEqual(["TRAIN"]);
    expect(coinsOf(turn.state)).toBeGreaterThan(2);
  });

  // A level-1 capital and a second level-1 city, Farming owned, Fertile
  // Ground by the capital (a Farm, 5 Coins, takes it to level 2), the root
  // of Industry due: the Martian seat of the user's free-for-all in round 6.
  const farmer = (
    round: number,
    options: {
      readonly enemy?: CoordV7;
      readonly coins?: number;
      readonly full?: boolean;
    } = {},
  ): GameStateV7 =>
    arena(
      [
        { seat: 0, role: "FIGHTER", at: at(9, 9) },
        { seat: 0, role: "FIGHTER", at: at(9, 8) },
        { seat: 0, role: "FIGHTER", at: at(8, 9) },
        ...(options.full === true
          ? [{ seat: 0, role: "FIGHTER" as const, at: at(8, 4) }]
          : []),
        { seat: 1, role: "FIGHTER", at: options.enemy ?? at(0, 0) },
      ],
      {
        faction: "MARTIAN",
        techs: ["GATHERING", "FARMING"],
        coins: options.coins ?? 6,
        round,
        second: true,
        full: options.full === true,
        resources: [{ at: at(9, 7), resource: "FERTILE_GROUND" }],
      },
    );

  it("buys the Farm that levels its capital before the technology it can pay", () => {
    // Every unit slot filled, 6 Coins: the Farm or the root.
    const state = farmer(6, { full: true });
    expect(inspectNormalArmyV7(viewOf(state)).research).toMatchObject({
      tech: "DRILL",
      cost: 6,
      due: true,
    });
    const decision = chooseNormalCommandV7(viewOf(state));
    expect(decision.command).toMatchObject({ kind: "BUILD_FARM" });
    expect(decision.candidates[0]?.score.priority).toBe(
      ARMY_OPENING_LEVEL_PRIORITY_V7,
    );
    const turn = policyTurn(state);
    expect(purchases(turn.commands)[0]).toBe("BUILD_FARM");
    expect(purchases(turn.commands)).not.toContain("RESEARCH");
    expect(
      turn.state.cities.find(
        (city) => city.isCapital && city.ownerId === seatIdV7(state, 0),
      )?.level,
    ).toBe(2);
    // After the opening the technology came first until `pulp_wars-e7wu`;
    // still so with the army rules off (Easy, missions).
    const late = viewOf(farmer(LATE, { full: true }));
    expect(chooseNormalCommandV7(late).command).toMatchObject({
      kind: "BUILD_FARM",
    });
    expect(withoutArmyRules(() => chooseNormalCommandV7(late).command)).toEqual(
      { kind: "RESEARCH", tech: "DRILL" },
    );
  });

  it("a lone Fighter three tiles off does not stop the level-up: the war footing holds no growth in the opening", () => {
    // Free unit slots and 5 Coins (the root at 6 is out of reach). The
    // Fighter cannot reach the center this turn (no city is threatened),
    // but it is within three tiles: the seat is pressed.
    const state = farmer(ROUND, { enemy: at(5, 8), coins: 5 });
    expect(inspectNormalArmyV7(viewOf(state))).toMatchObject({
      pressed: true,
      war: true,
    });
    expect(inspectNormalTacticalFactsV7(viewOf(state)).threats).toEqual([]);
    expect(purchases(policyTurn(state).commands)[0]).toBe("BUILD_FARM");
    // After the opening the same since `pulp_wars-e7wu`. With the army
    // rules off (Easy, missions), as before: the war footing holds the
    // Farm, the Coins kept for the root hold the Grunt, and the 5 Coins sit
    // idle.
    const war = farmer(LATE, { enemy: at(5, 8), coins: 5 });
    expect(purchases(policyTurn(war).commands)[0]).toBe("BUILD_FARM");
    const late = withoutArmyRules(() => policyTurn(war));
    expect(purchases(late.commands)).toEqual([]);
    expect(coinsOf(late.state)).toBe(5);
  });

  it("an enemy at the gates is an attack: the seat trains first, but for a level it can pay", () => {
    // `pulp_wars-e7wu`: the Farm that levels the capital for 5 Coins (its
    // reward is worth 4) comes first; with the army rules off (Easy,
    // missions) the unit, as before.
    const start = farmer(ROUND, { enemy: at(6, 8), coins: 5 });
    expect(purchases(policyTurn(start).commands)[0]).toBe("BUILD_FARM");
    const turn = withoutArmyRules(() => policyTurn(start));
    expect(purchases(turn.commands)[0]).toBe("TRAIN");
    expect(purchases(turn.commands)).not.toContain("BUILD_FARM");
  });

  it("keeps the Coins for a growth technology in the opening: saving for growth is growth", () => {
    // A Martian seat with its three Grunts, the Industry root and its
    // defender owned, Fertile Ground by the capital and 4 Coins: Farming
    // (economy first) is its growth technology. Lifting these Coins too, a
    // replayed Dinosaur seat filled its slots, stood at its unit limit and
    // bought Farming four rounds later than before.
    const state = arena(
      [
        { seat: 0, role: "FIGHTER", at: at(9, 9) },
        { seat: 0, role: "FIGHTER", at: at(9, 8) },
        { seat: 0, role: "FIGHTER", at: at(8, 9) },
        { seat: 1, role: "FIGHTER", at: at(0, 0) },
      ],
      {
        faction: "MARTIAN",
        techs: ["GATHERING", "DRILL", "FORTIFICATION"],
        coins: 4,
        resources: [{ at: at(9, 7), resource: "FERTILE_GROUND" }],
      },
    );
    expect(inspectNormalArmyV7(viewOf(state)).research).toMatchObject({
      tech: "FARMING",
      growth: true,
    });
    const turn = policyTurn(state);
    expect(purchases(turn.commands)).toEqual([]);
    expect(coinsOf(turn.state)).toBe(4);
  });

  it("saves for no technology it cannot buy this turn in the opening", () => {
    // 3 Coins and the root at 6: within two turns of income the plan
    // saves for it after the opening; in the opening there is no plan.
    expect(
      inspectNormalTacticalFactsV7(
        viewOf(farmer(LATE, { coins: 3, full: true })),
      ).savings,
    ).toMatchObject({ tech: "DRILL", affordable: false });
    expect(
      inspectNormalTacticalFactsV7(viewOf(farmer(6, { coins: 3, full: true })))
        .savings,
    ).toBeNull();
  });
});
