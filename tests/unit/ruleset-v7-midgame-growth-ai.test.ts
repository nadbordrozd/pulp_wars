import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  chooseNormalTurnCommandV7,
  inspectNormalArmyV7,
} from "../../src/ai/v7";
import {
  ARMY_CLOCKED_TECHNOLOGIES_V7,
  ARMY_OPENING_ROUNDS_V7,
  setArmyAggressionV7,
} from "../../src/ai/v7-army";
import {
  bestLevelPlanV7,
  levelPlansV7,
  type GrowthOfferV7,
} from "../../src/ai/v7-growth";
import {
  TECHNOLOGY_IDS_V7,
  cityId,
  viewForV7,
  type CityId,
  type CommandV7,
  type CoordV7,
  type GameStateV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import {
  applyOkV7,
  seatIdV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at, fieldV7, patchTileV7 } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-e7wu`: cities that keep growing in the middle game
 * (docs/architecture/NORMAL_AI.md, "Economies that grow at war").
 *
 * Two-seat field (tests/fixtures/v7-revision20.ts), after the opening: the
 * seat under test has its capital at (8, 8) and a level-1 city at (8, 3);
 * the Human seat's capital is at (2, 8).
 * Each test plays one turn or reads one decision; no match is played.
 */

const LATE = ARMY_OPENING_ROUNDS_V7 + 1;

const techs = (...ids: readonly TechnologyIdV7[]): readonly TechnologyIdV7[] =>
  TECHNOLOGY_IDS_V7.filter((tech) => ids.includes(tech));

/**
 * The enemy in the field, three tiles from the capital: the seat is at war,
 * pressed (its capital can train), and outmatched at home.
 */
const WAR: readonly GoblinPieceV7[] = [
  { seat: 0, role: "FIGHTER", at: at(9, 9) },
  { seat: 1, role: "SWORDSMAN", at: at(5, 7) },
  { seat: 1, role: "SWORDSMAN", at: at(4, 9) },
];

interface SceneOptionsV7 {
  readonly techs: readonly TechnologyIdV7[];
  readonly coins: number;
  readonly fruit?: readonly CoordV7[];
  readonly fields?: readonly CoordV7[];
  readonly forests?: readonly CoordV7[];
}

/** A level-1 city of seat 0 at (8, 3), the 3 by 3 round it its land. */
function withVillage(state: GameStateV7): GameStateV7 {
  const id = cityId(state.nextEntityId);
  return checkedV7({
    ...state,
    nextEntityId: state.nextEntityId + 1,
    cities: [
      ...state.cities,
      {
        id,
        ownerId: seatIdV7(state, 0),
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
      },
    ],
    board: {
      ...state.board,
      tiles: state.board.tiles.map((tile) =>
        Math.abs(tile.at.x - 8) <= 1 && Math.abs(tile.at.y - 3) <= 1
          ? {
              ...tile,
              site: tile.at.x === 8 && tile.at.y === 3 ? "CITY" : null,
              territoryCityId: id,
            }
          : tile,
      ),
    },
  });
}

function scene(
  pieces: readonly GoblinPieceV7[],
  options: SceneOptionsV7,
): GameStateV7 {
  let state = fieldV7(pieces, {
    factions: ["ORIGINAL", "ORIGINAL"],
    techs: { 0: options.techs },
    coins: 0,
  });
  for (const tile of state.board.tiles)
    if (tile.site === "VILLAGE")
      state = patchTileV7(state, tile.at, { site: null });
  for (const where of options.fruit ?? [])
    state = patchTileV7(state, where, { resource: "FRUIT" });
  for (const where of options.fields ?? [])
    state = patchTileV7(state, where, { resource: "FERTILE_GROUND" });
  for (const where of options.forests ?? [])
    state = patchTileV7(state, where, { terrain: "FOREST", biome: "WOODLAND" });
  state = withVillage(state);
  const own = seatIdV7(state, 0);
  return checkedV7({
    ...state,
    round: LATE,
    // Homeless units fill no unit slot: the capital can train.
    units: state.units.map((unit) =>
      unit.ownerId === own ? { ...unit, homeCityId: null } : unit,
    ),
    players: state.players.map((player) =>
      player.seat === 0 ? { ...player, coins: options.coins } : player,
    ),
  });
}

const viewOf = (state: GameStateV7) => viewForV7(state, seatIdV7(state, 0));

/** What seat 0 buys in its turn with the Normal policy, in order. */
function purchases(start: GameStateV7): readonly string[] {
  const actor = seatIdV7(start, 0);
  const bought: string[] = [];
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
    if (command.kind === "END_TURN") return bought;
    if (command.kind === "RESEARCH") bought.push(command.tech);
    else if (!["MOVE", "ATTACK"].includes(command.kind))
      bought.push(command.kind);
    state = applyOkV7(state, actor, command).state;
  }
  throw new Error("the turn did not end");
}

function withoutArmyRules<T>(run: () => T): T {
  const previous = setArmyAggressionV7("CURRENT");
  try {
    return run();
  } finally {
    setArmyAggressionV7(previous);
  }
}

describe("pulp_wars-e7wu: the way to a city's next level", () => {
  const city = (value: number): CityId => cityId(value);
  const offer = (
    command: string,
    where: number,
    cost: number,
    delta: number,
  ): GrowthOfferV7<string> => ({ command, cityId: city(where), cost, delta });

  it("adds up purchases until the level is reached", () => {
    const [plan] = levelPlansV7(
      [{ id: city(1), level: 1, missing: 2 }],
      [offer("farm", 1, 5, 2), offer("fruit", 1, 2, 1), offer("game", 1, 2, 1)],
    );
    expect(plan).toEqual({ cityId: 1, level: 2, cost: 4, next: "fruit" });
  });

  it("takes the cheapest last step", () => {
    const [plan] = levelPlansV7(
      [{ id: city(1), level: 2, missing: 1 }],
      [offer("farm", 1, 5, 2), offer("camp", 1, 3, 1)],
    );
    expect(plan).toMatchObject({ cost: 3, next: "camp" });
  });

  it("has no plan for a level the offers do not reach", () => {
    expect(
      levelPlansV7(
        [{ id: city(1), level: 3, missing: 4 }],
        [offer("farm", 1, 5, 2), offer("other city", 2, 1, 9)],
      ),
    ).toEqual([]);
  });

  it("picks the level that costs least after its reward, within the Coins", () => {
    const plans = levelPlansV7(
      [
        { id: city(1), level: 2, missing: 2 },
        { id: city(2), level: 1, missing: 2 },
        { id: city(3), level: 4, missing: 5 },
      ],
      [
        offer("third", 1, 5, 2),
        offer("second", 2, 5, 2),
        offer("giant", 3, 12, 5),
      ],
    );
    // 5 less the Stockpile's 4, 5 less the fast unit's 3, 12 less 10.
    expect(bestLevelPlanV7(plans, 20)?.next).toBe("second");
    expect(bestLevelPlanV7(plans, 4)).toBeNull();
  });
});

describe("pulp_wars-e7wu: a seat at war grows its cities", () => {
  const FRUIT = [at(9, 3), at(9, 2)];

  it("two harvests that make a city level come before the units", () => {
    const start = scene(WAR, {
      techs: techs("GATHERING"),
      coins: 4,
      fruit: FRUIT,
    });
    const army = inspectNormalArmyV7(viewOf(start));
    expect(army.pressed).toBe(true);
    expect(army.outmatched).toBe(true);
    const bought = purchases(start);
    expect(bought.slice(0, 3)).toEqual([
      "HARVEST_FRUIT",
      "HARVEST_FRUIT",
      "CHOOSE_CITY_REWARD",
    ]);
    // The rule before held them back (still so with the army rules off).
    expect(withoutArmyRules(() => purchases(start))).not.toContain(
      "HARVEST_FRUIT",
    );
  });

  it("without the Coins for the level the units come first", () => {
    const start = scene(WAR, {
      techs: techs("GATHERING"),
      coins: 3,
      fruit: FRUIT,
    });
    expect(purchases(start)[0]).toBe("TRAIN");
  });

  it("growth on offer comes before the next army technology", () => {
    // Level 2 needs 2 population; one Fruit alone makes no level.
    const start = scene(WAR, {
      techs: techs("GATHERING", "DRILL"),
      coins: 30,
      fruit: [at(9, 3)],
    });
    const bought = purchases(start);
    const research = bought.findIndex((item) =>
      (TECHNOLOGY_IDS_V7 as readonly string[]).includes(item),
    );
    expect(bought).toContain("HARVEST_FRUIT");
    expect(research).toBeGreaterThan(bought.indexOf("HARVEST_FRUIT"));
  });
});

describe("pulp_wars-e7wu: technology for the land the seat owns", () => {
  const FORESTS = [at(9, 8), at(9, 7), at(7, 7), at(7, 9)];

  it("four Forests and no other growth: Forestry is next, at war too", () => {
    const wooded = scene(WAR, {
      techs: techs("GATHERING", "HUNTING"),
      coins: 0,
      forests: FORESTS,
    });
    expect(inspectNormalArmyV7(viewOf(wooded)).research).toMatchObject({
      tech: "FORESTRY",
      growth: true,
    });
    // Too little land, or growth still on offer: the army's technology.
    const bare = scene(WAR, {
      techs: techs("GATHERING", "HUNTING"),
      coins: 0,
      forests: FORESTS.slice(0, 3),
    });
    expect(inspectNormalArmyV7(viewOf(bare)).research?.growth).toBe(false);
    const fruit = scene(WAR, {
      techs: techs("GATHERING", "HUNTING"),
      coins: 0,
      forests: FORESTS,
      fruit: [at(8, 9)],
    });
    expect(inspectNormalArmyV7(viewOf(fruit)).research?.growth).toBe(false);
    expect(
      withoutArmyRules(
        () => inspectNormalArmyV7(viewOf(wooded)).research?.growth,
      ),
    ).toBe(false);
  });

  it("a Forest that can hold a Lumber Camp is not cleared for a Coin", () => {
    const kinds = (state: GameStateV7): readonly CommandV7["kind"][] =>
      chooseNormalCommandV7(viewOf(state)).candidates.flatMap((item) =>
        (item.tuple[0] ?? -1) >= 0 ? [item.command.kind] : [],
      );
    const start = scene(WAR, {
      techs: techs("GATHERING", "HUNTING", "FORESTRY"),
      coins: 2,
      forests: FORESTS,
    });
    expect(kinds(start)).not.toContain("CLEAR_FOREST");
    expect(withoutArmyRules(() => kinds(start))).toContain("CLEAR_FOREST");
  });
});

describe("pulp_wars-kali.3: units before the army's later technologies", () => {
  /** At war three tiles from the capital, and stronger there. */
  const STRONG: readonly GoblinPieceV7[] = [
    { seat: 0, role: "SWORDSMAN", at: at(7, 7) },
    { seat: 0, role: "SWORDSMAN", at: at(7, 9) },
    { seat: 0, role: "SWORDSMAN", at: at(9, 9) },
    { seat: 1, role: "SWORDSMAN", at: at(5, 7) },
  ];
  const isTechnology = (item: string): boolean =>
    (TECHNOLOGY_IDS_V7 as readonly string[]).includes(item);
  /** Whether the seat's first decision considers a technology at all. */
  const considersResearch = (state: GameStateV7): boolean =>
    chooseNormalCommandV7(viewOf(state)).candidates.some(
      (item) => item.command.kind === "RESEARCH" && (item.tuple[0] ?? -1) >= 0,
    );
  const strong = (
    owned: readonly TechnologyIdV7[],
    coins: number,
  ): GameStateV7 => scene(STRONG, { techs: owned, coins });

  it("the first unit technology comes on the clock, the next after the units", () => {
    // No unit technology yet: Marksmanship is due and comes first.
    const first = strong(techs("GATHERING", "HUNTING"), 14);
    expect(inspectNormalArmyV7(viewOf(first))).toMatchObject({
      war: true,
      outmatched: false,
      research: { tech: "MARKSMANSHIP", due: true },
    });
    expect(purchases(first)[0]).toBe("MARKSMANSHIP");
    // With it the next one waits until the cities have trained, and the
    // seat keeps no Coins for it.
    const later = strong(techs("GATHERING", "HUNTING", "MARKSMANSHIP"), 14);
    const army = inspectNormalArmyV7(viewOf(later));
    expect(army).toMatchObject({ outmatched: false, researchFloor: 0 });
    expect(ARMY_CLOCKED_TECHNOLOGIES_V7).toBe(1);
    const bought = purchases(later);
    expect(bought.slice(0, 2)).toEqual(["TRAIN", "TRAIN"]);
    expect(bought.slice(2).filter(isTechnology)).toEqual(["DRILL"]);
    expect(withoutArmyRules(() => purchases(later))[0]).toBe("DRILL");
  });

  it("at war a technology waits only while it would cost the units their Coins", () => {
    const owned = techs("GATHERING", "HUNTING", "MARKSMANSHIP");
    // Two cities can train a Marksman, 4 Coins; Drill costs 6.
    const start = strong(owned, 0);
    expect(inspectNormalArmyV7(viewOf(start)).research).toMatchObject({
      tech: "DRILL",
      cost: 6,
    });
    const enough = Array.from({ length: 30 }, (_, coins) => coins).find(
      (coins) => considersResearch(strong(owned, coins)),
    );
    expect(enough).toBe(2 * 4 + 6);
  });

  it("so a rich seat at war buys technology in the turn it trains", () => {
    const bought = purchases(
      strong(techs("GATHERING", "HUNTING", "MARKSMANSHIP"), 60),
    );
    expect(bought.filter((item) => item === "TRAIN")).toHaveLength(2);
    expect(bought.filter(isTechnology).length).toBeGreaterThanOrEqual(4);
  });
});
