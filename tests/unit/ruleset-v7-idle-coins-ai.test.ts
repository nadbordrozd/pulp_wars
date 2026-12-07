import { describe, expect, it } from "vitest";
import { chooseNormalCommandV7, inspectNormalArmyV7 } from "../../src/ai/v7";
import { ARMY_OPENING_ROUNDS_V7 } from "../../src/ai/v7-army";
import {
  viewForV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type PlayerViewV7,
  type ResourceIdV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import {
  goblinArenaV7,
  seatIdV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-6lw6`: no idle Coins at the unit limit in the opening
 * (`armyIdleOpeningGrowthV7`). In played games an opening seat at its unit
 * limit ended turns with its Coins idle because the one technology it
 * saved for cost a Coin or two more than it had: a Human seat ended round
 * 3 on 5 Coins saving for 6-Coin Marksmanship with Gathering at 5 and
 * Fruit on its land. Technology prices rise with every city the seat
 * takes, so the growth it can pay now is also the cheapest it will be. A
 * seat saving for a growth technology keeps saving for it.
 *
 * Boards (tests/fixtures/v7-goblin-arena.ts, two seats, 11 by 11, every
 * tile explored, open Grass, no villages): the seat's level-1 capital at
 * (8, 8) with its two Fighters homed there (its unit limit) unless
 * `homeless`, the Human seat's capital at (2, 8) and a Fighter far off.
 * Each test runs one decision.
 */

interface OptionsV7 {
  readonly faction?: FactionIdV7;
  readonly techs: readonly TechnologyIdV7[];
  readonly coins: number;
  readonly round?: number;
  readonly homeless?: boolean;
  readonly forests?: readonly CoordV7[];
  readonly resources?: readonly {
    readonly at: CoordV7;
    readonly resource: ResourceIdV7;
  }[];
}

function arena(options: OptionsV7): GameStateV7 {
  const pieces: readonly GoblinPieceV7[] = [
    { seat: 0, role: "FIGHTER", at: at(9, 9) },
    { seat: 0, role: "FIGHTER", at: at(9, 8) },
    { seat: 1, role: "FIGHTER", at: at(0, 0) },
  ];
  const base = goblinArenaV7(
    [options.faction ?? "ORIGINAL", "ORIGINAL"],
    pieces,
    { techs: { 0: options.techs, 1: [] }, coins: options.coins },
  );
  const owner = seatIdV7(base, 0);
  const capital = base.cities.find((city) => city.ownerId === owner);
  return checkedV7({
    ...base,
    round: options.round ?? 3,
    units: base.units.map((unit) => ({
      ...unit,
      homeCityId:
        unit.ownerId === owner && options.homeless !== true
          ? (capital?.id ?? null)
          : null,
    })),
    board: {
      ...base.board,
      tiles: base.board.tiles.map((tile) =>
        tile.site === "CAPITAL"
          ? tile
          : {
              ...tile,
              biome: "PLAINS" as const,
              terrain: options.forests?.some(
                (item) => item.x === tile.at.x && item.y === tile.at.y,
              )
                ? ("FOREST" as const)
                : ("GRASS" as const),
              resource:
                options.resources?.find(
                  (item) => item.at.x === tile.at.x && item.at.y === tile.at.y,
                )?.resource ?? null,
              improvement: null,
              road: false,
              fieldDefense: false,
              site: null,
            },
      ),
    },
  });
}

const viewOf = (state: GameStateV7): PlayerViewV7 =>
  viewForV7(state, seatIdV7(state, 0));

/** The seat's first Coins-spending command of the decision, or END_TURN. */
function spends(state: GameStateV7): string {
  const decision = chooseNormalCommandV7(viewOf(state));
  const spending = decision.candidates.find(
    (candidate) =>
      candidate.command.kind === "RESEARCH" ||
      candidate.command.kind === "TRAIN" ||
      candidate.command.kind === "END_TURN",
  )?.command;
  return spending?.kind === "RESEARCH"
    ? `RESEARCH ${spending.tech}`
    : (spending?.kind ?? "none");
}

// A Human seat at its unit limit owning Hunting, with Fruit by its capital
// and no Game: Marksmanship (its first unit, the Marksman) costs 6, and
// Gathering 5.
const fruit = [{ at: at(7, 8), resource: "FRUIT" as const }];

describe("pulp_wars-6lw6: no idle Coins at the unit limit in the opening", () => {
  it("buys the growth technology it can pay now instead of saving for a dearer unit's", () => {
    const state = arena({ techs: ["HUNTING"], coins: 5, resources: fruit });
    expect(inspectNormalArmyV7(viewOf(state)).research).toMatchObject({
      tech: "GATHERING",
      cost: 5,
      growth: true,
    });
    expect(spends(state)).toBe("RESEARCH GATHERING");
  });

  it("a seat saving for a dearer growth technology keeps saving for it in the opening", () => {
    // An Undead seat (growth first) with Forest by the capital: Forestry
    // (four Lumber Camps) at 6 Coins is its growth technology; two Fruit,
    // Gathering at 5, 5 Coins. Gathering in Forestry's place cost a
    // replayed Undead seat its Forestry and a city level by round 8.
    const state = arena({
      faction: "UNDEAD",
      techs: ["HUNTING"],
      coins: 5,
      forests: [at(9, 7), at(8, 7), at(7, 9), at(8, 9)],
      resources: [
        { at: at(7, 8), resource: "FRUIT" },
        { at: at(7, 7), resource: "FRUIT" },
      ],
    });
    expect(inspectNormalArmyV7(viewOf(state)).research).toMatchObject({
      tech: "FORESTRY",
      cost: 6,
      growth: true,
    });
    expect(spends(state)).toBe("END_TURN");
  });

  it("with the Coins for its unit's technology it buys that, as before", () => {
    const state = arena({ techs: ["HUNTING"], coins: 6, resources: fruit });
    expect(inspectNormalArmyV7(viewOf(state)).research).toMatchObject({
      tech: "MARKSMANSHIP",
      growth: false,
    });
    expect(spends(state)).toBe("RESEARCH MARKSMANSHIP");
  });

  it("after the opening it keeps saving for its unit's technology, as before", () => {
    const state = arena({
      techs: ["HUNTING"],
      coins: 5,
      resources: fruit,
      round: ARMY_OPENING_ROUNDS_V7 + 1,
    });
    expect(inspectNormalArmyV7(viewOf(state)).research?.tech).toBe(
      "MARKSMANSHIP",
    );
    expect(spends(state)).not.toBe("RESEARCH GATHERING");
  });

  it("below its unit limit it trains, as before", () => {
    const state = arena({
      techs: ["HUNTING"],
      coins: 5,
      resources: fruit,
      homeless: true,
    });
    expect(inspectNormalArmyV7(viewOf(state)).research?.tech).toBe(
      "MARKSMANSHIP",
    );
    expect(spends(state)).toBe("TRAIN");
  });

  it("with no growth on its land it keeps saving, as before", () => {
    const state = arena({ techs: ["HUNTING"], coins: 5 });
    expect(inspectNormalArmyV7(viewOf(state)).research?.tech).toBe(
      "MARKSMANSHIP",
    );
    expect(spends(state)).toBe("END_TURN");
  });
});
