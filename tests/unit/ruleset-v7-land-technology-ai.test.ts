import { describe, expect, it } from "vitest";
import { inspectNormalArmyV7 } from "../../src/ai/v7";
import {
  ARMY_OPENING_ROUNDS_V7,
  setArmyAggressionV7,
} from "../../src/ai/v7-army";
import {
  landGrowthV7,
  type GrowthRulesV7,
  type GrowthTileV7,
} from "../../src/ai/v7-growth";
import {
  TECHNOLOGY_IDS_V7,
  cityId,
  viewForV7,
  type CoordV7,
  type FactionIdV7,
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
 * `pulp_wars-kali.22`: the next technology is the one that lets the cities
 * grow for the fewest Coins (docs/architecture/NORMAL_AI.md, "The technology
 * the land asks for"). Hand-built positions; no match is played.
 */

const RULES: GrowthRulesV7 = {
  fruit: { technology: "GATHERING", cost: 2, population: 1 },
  game: { technology: "HUNTING", cost: 2, population: 1 },
  fish: { technology: "SHORECRAFT", cost: 2, population: 1 },
  farm: { technology: "FARMING", cost: 5, population: 2 },
  camp: { technology: "FORESTRY", cost: 3, population: 1 },
  mine: { technology: "ENGINEERING", cost: 5, population: 2 },
  hole: { technology: "SHORECRAFT", cost: 3, population: 1 },
  mills: [
    {
      improvement: "SAWMILL",
      technology: "SAWMILLING",
      cost: 5,
      cap: 8,
      fedBy: new Map([["LUMBER_CAMP", "LUMBER_CAMP"]]),
      byFamily: false,
    },
    {
      improvement: "WORKSHOP",
      technology: "DRILL",
      cost: 4,
      cap: 4,
      fedBy: new Map([
        ["FARM", "FARM"],
        ["LUMBER_CAMP", "LUMBER_CAMP"],
        ["MINE", "MINE"],
      ]),
      byFamily: true,
    },
  ],
};

const tile = (
  x: number,
  y: number,
  over: Partial<GrowthTileV7> = {},
): GrowthTileV7 => ({
  x,
  y,
  cityId: cityId(1),
  terrain: "GRASS",
  resource: null,
  improvement: null,
  closed: false,
  ownIce: false,
  ...over,
});
const grow = (tiles: readonly GrowthTileV7[], ...owned: readonly string[]) =>
  landGrowthV7(tiles, RULES, new Set(owned));

describe("pulp_wars-kali.22: the people the land can still give", () => {
  it("counts harvests and buildings of the technologies owned only", () => {
    const land = [
      tile(0, 0, { resource: "FRUIT" }),
      tile(1, 0, { resource: "FERTILE_GROUND" }),
      tile(2, 0, { terrain: "FOREST", resource: "GAME" }),
      tile(3, 0, { terrain: "MOUNTAIN", resource: "ORE" }),
      tile(4, 0, { terrain: "SHALLOW_WATER", resource: "FISH" }),
      tile(5, 0, { terrain: "DEEP_WATER", ownIce: true }),
    ];
    expect(grow(land)).toEqual({ people: 0, coins: 0 });
    expect(grow(land, "GATHERING")).toEqual({ people: 1, coins: 2 });
    expect(grow(land, "FARMING")).toEqual({ people: 2, coins: 5 });
    // The Game is hunted, then the Lumber Camp stands on its Forest.
    expect(grow(land, "HUNTING", "FORESTRY")).toEqual({ people: 2, coins: 5 });
    expect(grow(land, "ENGINEERING")).toEqual({ people: 2, coins: 5 });
    expect(grow(land, "SHORECRAFT")).toEqual({ people: 2, coins: 5 });
  });

  it("gives a Workshop 1 and 1 for every kind beside it", () => {
    const land = [
      tile(0, 0, { improvement: "FARM" }),
      tile(1, 0, { improvement: "FARM" }),
      tile(2, 0, { improvement: "LUMBER_CAMP" }),
      tile(1, 1),
    ];
    expect(grow(land, "DRILL")).toEqual({ people: 3, coins: 4 });
    // One Workshop a city.
    expect(
      grow([...land, tile(0, 1, { improvement: "WORKSHOP" })], "DRILL"),
    ).toEqual({ people: 0, coins: 0 });
    // And none on a village, a center, or a treasure.
    expect(
      grow([...land.slice(0, 3), tile(1, 1, { closed: true })], "DRILL"),
    ).toEqual({ people: 0, coins: 0 });
  });

  it("counts for a mill what is still to be built, in any own city", () => {
    const forest = (x: number, y: number, city = 1): GrowthTileV7 =>
      tile(x, y, { terrain: "FOREST", cityId: cityId(city) });
    const land = [forest(0, 0), forest(1, 0), forest(2, 0, 2), tile(1, 1)];
    expect(grow(land, "FORESTRY")).toEqual({ people: 3, coins: 9 });
    expect(grow(land, "FORESTRY", "SAWMILLING")).toEqual({
      people: 6,
      coins: 14,
    });
  });

  it("puts a mill on a Forest only where it gives more than the Camp", () => {
    const forest = (x: number, y: number): GrowthTileV7 =>
      tile(x, y, { terrain: "FOREST" });
    // The middle one of three feeds from two: 2 people for the 1 lost.
    expect(
      grow(
        [forest(0, 0), forest(1, 0), forest(2, 0)],
        "FORESTRY",
        "SAWMILLING",
      ),
    ).toEqual({ people: 4, coins: 11 });
    expect(
      grow([forest(0, 0), forest(1, 0)], "FORESTRY", "SAWMILLING"),
    ).toEqual({ people: 2, coins: 6 });
  });
});

const techs = (...ids: readonly TechnologyIdV7[]): readonly TechnologyIdV7[] =>
  TECHNOLOGY_IDS_V7.filter((tech) => ids.includes(tech));

/** Seat 0's capital at (8, 8), a Human seat's at (2, 8), after the opening. */
function scene(
  owned: readonly TechnologyIdV7[],
  land: readonly (readonly [
    CoordV7,
    Partial<GameStateV7["board"]["tiles"][number]>,
  ])[],
  pieces: readonly GoblinPieceV7[] = [
    { seat: 0, role: "FIGHTER", at: at(9, 9) },
    { seat: 1, role: "FIGHTER", at: at(5, 7) },
  ],
  faction: FactionIdV7 = "ORIGINAL",
): GameStateV7 {
  let state = fieldV7(pieces, {
    factions: [faction, "ORIGINAL"],
    techs: { 0: owned },
    coins: 0,
  });
  for (const [where, over] of land) state = patchTileV7(state, where, over);
  return checkedV7({ ...state, round: ARMY_OPENING_ROUNDS_V7 + 1 });
}

/** Seat 0's only city. */
function capitalOf(state: GameStateV7): GameStateV7["cities"][number] {
  const own = seatIdV7(state, 0);
  const capital = state.cities.find((city) => city.ownerId === own);
  if (capital === undefined) throw new Error("seat 0 has no city");
  return capital;
}

/** Another city of seat 0 at (8, 3), with the 3 by 3 round it its land. */
function withSecondCity(state: GameStateV7): GameStateV7 {
  const id = cityId(state.nextEntityId);
  const capital = capitalOf(state);
  return {
    ...state,
    nextEntityId: state.nextEntityId + 1,
    cities: [
      ...state.cities,
      { ...capital, id, at: at(8, 3), isCapital: false },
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
  };
}

const next = (state: GameStateV7) =>
  inspectNormalArmyV7(viewForV7(state, seatIdV7(state, 0))).research;

describe("pulp_wars-kali.22: the technology the land asks for", () => {
  const forest = { terrain: "FOREST", biome: "WOODLAND" } as const;

  it("the Workshop's technology comes before the first unit's", () => {
    const owned = techs("GATHERING", "HUNTING", "FARMING", "FORESTRY");
    let built = scene(owned, [
      [at(7, 7), { resource: "FERTILE_GROUND" }],
      [at(8, 7), forest],
    ]);
    const own = seatIdV7(built, 0);
    const capital = capitalOf(built).id;
    built = {
      ...built,
      players: built.players.map((player) => ({ ...player, coins: 8 })),
    };
    for (const command of [
      { kind: "BUILD_LUMBER_CAMP", at: at(8, 7) },
      { kind: "BUILD_FARM", at: at(7, 7) },
      {
        kind: "CHOOSE_CITY_REWARD",
        cityId: capital,
        reachedLevel: 2,
        reward: "STOCKPILE",
      },
    ] as const)
      built = applyOkV7(built, own, command).state;
    expect(next(built)).toMatchObject({ tech: "DRILL", growth: false });
    // With nothing beside which it could stand it is the army's turn.
    const bare = next(scene(owned, []));
    expect(bare).not.toBeNull();
    expect(bare?.tech).not.toBe("DRILL");
    // Easy and missions keep their order.
    const previous = setArmyAggressionV7("CURRENT");
    try {
      expect(next(built)?.tech).toBe(bare?.tech);
    } finally {
      setArmyAggressionV7(previous);
    }
  });

  it("is the one that costs least a head, the way to it included", () => {
    const owned = techs("GATHERING", "HUNTING");
    const wood = [at(7, 7), at(8, 7), at(9, 7), at(7, 8)];
    const field = [at(7, 9), at(8, 9)];
    // Four Lumber Camps against two Farms: 6 and 12 Coins, 6 and 10.
    const both = scene(owned, [
      ...wood.map((where) => [where, forest] as const),
      ...field.map((where) => [where, { resource: "FERTILE_GROUND" }] as const),
    ]);
    expect(next(both)?.tech).toBe("FARMING");
  });

  it.each([
    ["GOBLIN", ["MARKSMANSHIP"], "MARKSMANSHIP"],
    ["ICE_FOLK", ["SCOUTING"], "SCOUTING"],
    ["DINOSAUR", ["DRILL", "FORTIFICATION"], "DRILL"],
    ["DWARF", ["DRILL", "FORTIFICATION"], "DRILL"],
  ] as const)(
    "waits for the first technology of the %s order",
    (faction, chain, first) => {
      // The Fruit is growth it can buy now: without it the land would have
      // waited for a technology, which goes first (`pulp_wars-e7wu`).
      const land = [
        ...[at(7, 7), at(8, 7), at(9, 7), at(7, 8)].map(
          (where) => [where, forest] as const,
        ),
        [at(7, 9), { resource: "FRUIT" }] as const,
      ];
      const seat = (...more: readonly TechnologyIdV7[]) => {
        const owned = techs("GATHERING", "HUNTING", ...more);
        const state = scene(owned, land, undefined, faction);
        const players = state.players.map((player) => ({
          ...player,
          coins: 10,
        }));
        return next({ ...state, players });
      };
      expect(seat()?.tech).toBe(first);
      expect(seat(...chain)?.tech).toBe("FORESTRY");
    },
  );

  it("asks for nothing the land would pay too dearly", () => {
    // One Forest: 6 Coins of Forestry and 3 of the Camp for one head.
    const owned = techs("GATHERING", "HUNTING");
    const with1 = scene(owned, [[at(7, 7), forest]]);
    expect(next(with1)?.tech).toBe(next(scene(owned, []))?.tech);
  });

  it("with the land used up, two cities that can take a grant ask for it", () => {
    const owned = techs("GATHERING", "HUNTING", "ADMINISTRATION");
    const start = scene(owned, []);
    const own = seatIdV7(start, 0);
    const levels = (
      level: number,
      granted: boolean,
      coins = 10,
    ): GameStateV7 => ({
      ...withSecondCity(start),
      players: start.players.map((player) => ({ ...player, coins })),
      cities: withSecondCity(start).cities.map((city) =>
        city.ownerId === own
          ? { ...city, level, landGrantUsed: granted }
          : city,
      ),
    });
    expect(next(levels(3, false))).toMatchObject({
      tech: "PLANNING",
      growth: false,
    });
    // Dearer than the army's (10 Coins, not 8), it waits for its price and
    // holds nothing up until then.
    expect(next(levels(3, false, 9))?.tech).toBe("MARKSMANSHIP");
    expect(next(levels(2, false))?.tech).not.toBe("PLANNING");
    expect(next(levels(3, true))?.tech).not.toBe("PLANNING");
    // A city alone is too few.
    expect(
      next({
        ...start,
        players: start.players.map((player) => ({ ...player, coins: 10 })),
        cities: start.cities.map((city) => ({ ...city, level: 3 })),
      })?.tech,
    ).not.toBe("PLANNING");
  });
});
