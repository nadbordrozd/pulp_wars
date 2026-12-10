import { describe, expect, it } from "vitest";
import {
  RULESET_7_ID,
  PRIOR_RULESET_7_IDS,
  SAVE_STORAGE_KEY_V7,
  applyCommandV7,
  cityIncomeV7,
  marketCoinsV7,
  parseEventV7,
  parseGameStateV7,
  previewEconomicV7,
  queryPlayerCommandsV7,
  spatialContributionAtV7,
  viewForV7,
  type CityStateV7,
  type CommandV7,
  type CoordV7,
  type EconomyGraphV7,
  type FactionIdV7,
  type GameStateV7,
  type ImprovementIdV7,
} from "../../src/engine/index";
import { OBSOLETE_SAVE_STORAGE_KEYS_V7 } from "../../src/persistence/browser-v7";
import {
  applyOkV7,
  sameV7,
  seatIdV7,
  unitAtV7,
} from "../fixtures/v7-goblin-arena";
import { at, fieldV7, patchTileV7 } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-9c3n` (`pulp-wars-poc-7r151`; current rules sections 8.3 and
 * 9.4; the user, 2026-12-10: "buildings that count other adjacent
 * buildings should not pay attention to city boundaries"). A Market, like
 * the Windmill, Sawmill, Forge, and Workshop since 7r54, counts every
 * contributor of its owner on the eight tiles around it, whichever of the
 * owner's cities' land either stands on, and one contributor counts for
 * every Market next to it. From 7r46 to 7r150 each contributor counted for
 * one Market only (its own city's if that one was adjacent), so a Farm
 * beside two cities' Markets fed only its own city's. Another owner's
 * contributor never counts.
 */

describe("pulp_wars-9c3n: identity", () => {
  it("is 7r151, with 7r150 the last prior identity and an obsolete save key", () => {
    expect(RULESET_7_ID).toBe("pulp-wars-poc-7r152");
    expect(PRIOR_RULESET_7_IDS.at(-2)).toBe("pulp-wars-poc-7r150");
    expect(SAVE_STORAGE_KEY_V7).toBe("pulpWars.save.v7r152.current");
    expect(OBSOLETE_SAVE_STORAGE_KEYS_V7.at(-2)).toBe(
      "pulpWars.save.v7r150.current",
    );
  });
});

describe("pulp_wars-9c3n: the one count on a hand-built graph", () => {
  /**
   * A 6 by 3 strip: city 1 owns x 0-1, city 2 x 2-3, city 3 x 4-5.
   * `owners` names each city's player (1 is the subject).
   */
  const graph = (
    improvements: Readonly<Record<string, ImprovementIdV7>>,
    owners: readonly [number, number, number] = [1, 1, 1],
  ): EconomyGraphV7 => ({
    board: {
      width: 6,
      height: 3,
      tiles: Array.from({ length: 18 }, (_, index) => {
        const x = index % 6;
        const y = Math.floor(index / 6);
        return {
          at: { x, y },
          improvement: improvements[`${x},${y}`] ?? null,
          road: false,
          territoryCityId: (Math.floor(x / 2) + 1) as never,
        };
      }),
    },
    cities: owners.map((ownerId, index) => ({
      id: (index + 1) as never,
      ownerId: ownerId as never,
      at: { x: index * 2, y: 0 },
      isCapital: index === 0,
    })),
  });
  const output = (
    value: EconomyGraphV7,
    x: number,
    y: number,
    improvement: ImprovementIdV7,
  ) => spatialContributionAtV7(value, { x, y }, improvement);

  it("a Farm between two own cities' Markets feeds both", () => {
    // The Farm (2, 1) is city 2's; the Markets are city 1's (1, 1) and
    // city 2's (3, 1).
    const value = graph({ "1,1": "MARKET", "2,1": "FARM", "3,1": "MARKET" });
    for (const x of [1, 3])
      expect(output(value, x, 1, "MARKET")).toMatchObject({
        marketIncome: 2,
        distinctFamilies: ["AGRICULTURE"],
        contributingTiles: [{ x: 2, y: 1 }],
        placementCount: 1,
      });
  });

  it("a contributor feeds the Markets of other own cities even when its own city's Market is next to it", () => {
    // City 2's Lumber Camp (2, 1) touches city 1's Market (1, 0); city 2's
    // Mine (3, 1) touches city 3's Market (4, 2).
    const value = graph({
      "1,0": "MARKET",
      "2,1": "LUMBER_CAMP",
      "3,1": "MINE",
      "4,2": "MARKET",
    });
    expect(output(value, 1, 0, "MARKET")).toMatchObject({
      marketIncome: 2,
      distinctFamilies: ["TIMBER"],
    });
    // City 3's Market counts city 2's Mine.
    expect(output(value, 4, 2, "MARKET")).toMatchObject({
      marketIncome: 2,
      distinctFamilies: ["METAL"],
    });
    // A Market of city 2 touching both takes nothing away from either
    // (until 7r150 it took both, and the other two paid 1).
    const three = graph({
      "1,0": "MARKET",
      "2,1": "LUMBER_CAMP",
      "3,1": "MINE",
      "3,0": "MARKET",
      "4,2": "MARKET",
    });
    expect(output(three, 1, 0, "MARKET").marketIncome).toBe(2);
    expect(output(three, 4, 2, "MARKET").marketIncome).toBe(2);
    expect(output(three, 3, 0, "MARKET")).toMatchObject({
      marketIncome: 3,
      distinctFamilies: ["TIMBER", "METAL"],
    });
  });

  it("a mill on another own city's land counts too: the Forge and the Windmill (already the rule)", () => {
    const value = graph({
      "1,1": "FORGE",
      "2,0": "MINE",
      "2,1": "MINE",
      "2,2": "MINE",
      "3,1": "FORGE",
    });
    expect(output(value, 1, 1, "FORGE").population).toBe(3);
    expect(output(value, 3, 1, "FORGE").population).toBe(3);
    // An Ice Folk Fishing Hole is a Farm for the Windmill and the Market.
    const farms = graph({
      "1,1": "WINDMILL",
      "2,1": "FISHING_HOLE",
      "2,2": "FARM",
      "3,2": "MARKET",
    });
    expect(output(farms, 1, 1, "WINDMILL").population).toBe(2);
    expect(output(farms, 3, 2, "MARKET").distinctFamilies).toEqual([
      "AGRICULTURE",
    ]);
  });

  it("another owner's contributor never counts, for a Market or a mill", () => {
    // City 2 (x 2-3) belongs to player 2 in `foreign`, to the subject in
    // `own`.
    const market = {
      "1,1": "MARKET",
      "2,0": "MINE",
      "2,1": "FARM",
      "2,2": "LUMBER_CAMP",
    } as const;
    expect(output(graph(market, [1, 2, 1]), 1, 1, "MARKET")).toMatchObject({
      marketIncome: 1,
      distinctFamilies: [],
      contributingTiles: [],
      placementCount: 0,
    });
    const full = output(graph(market), 1, 1, "MARKET");
    expect(full).toMatchObject({
      marketIncome: 4,
      distinctFamilies: ["AGRICULTURE", "TIMBER", "METAL"],
    });
    // It pays the cap, 3 Coins.
    expect(marketCoinsV7(full.marketIncome)).toBe(3);
    const forge = { "1,1": "FORGE", "2,1": "MINE" } as const;
    expect(output(graph(forge, [1, 2, 1]), 1, 1, "FORGE").population).toBe(0);
    expect(output(graph(forge), 1, 1, "FORGE").population).toBe(1);
    const windmill = { "1,1": "WINDMILL", "2,1": "FARM" } as const;
    expect(
      output(graph(windmill, [1, 2, 1]), 1, 1, "WINDMILL").population,
    ).toBe(0);
    expect(output(graph(windmill), 1, 1, "WINDMILL").population).toBe(1);
  });
});

/**
 * The four-seat field (tests/fixtures/v7-revision20.ts, 16 by 16): seat 0's
 * capital is on (13, 4) with territory x 12-14, y 3-5; the village on
 * (10, 4), captured, holds x 9-11, y 3-5, so the two touch along x 11 | 12.
 */
describe("pulp_wars-9c3n: in a match, the engine, the offer, the preview, and the view agree", () => {
  const FOUR: readonly FactionIdV7[] = [
    "ORIGINAL",
    "UNDEAD",
    "GOBLIN",
    "DINOSAUR",
  ];
  const CAPITAL = at(13, 4);
  const VILLAGE = at(10, 4);
  /** The village's Farm, next to both Markets. */
  const FARM = at(11, 3);
  const VILLAGE_MARKET = at(11, 4);
  const CAPITAL_MARKET = at(12, 4);

  const cityAt = (state: GameStateV7, where: CoordV7): CityStateV7 => {
    const city = state.cities.find((item) => sameV7(item.at, where));
    if (city === undefined) throw new Error("no city there");
    return city;
  };
  const applied = (state: GameStateV7, command: CommandV7): GameStateV7 => {
    const result = applyOkV7(state, seatIdV7(state, 0), command);
    for (const event of result.events)
      expect(parseEventV7(event).ok, event.kind).toBe(true);
    expect(parseGameStateV7(JSON.parse(JSON.stringify(result.state)))).toEqual(
      result.state,
    );
    let current = result.state;
    for (;;) {
      const choice = current.pendingChoices[0];
      if (choice === undefined) return current;
      current = applyOkV7(current, seatIdV7(current, 0), {
        kind: "CHOOSE_CITY_REWARD",
        cityId: choice.cityId,
        reachedLevel: choice.reachedLevel,
        reward: choice.reachedLevel === 2 ? "STOCKPILE" : "WALLS",
      }).state;
    }
  };
  /** Seat 0 owns its capital and the village, with the village's Farm. */
  const farmed = (): GameStateV7 => {
    let state = fieldV7(
      [{ seat: 0, role: "FIGHTER", at: VILLAGE, captureEligible: true }],
      { factions: FOUR },
    );
    const fighter = unitAtV7(state, VILLAGE);
    state = applyOkV7(state, fighter.ownerId, {
      kind: "CAPTURE",
      unitId: fighter.id,
    }).state;
    state = patchTileV7(state, FARM, { resource: "FERTILE_GROUND" });
    return applied(state, { kind: "BUILD_FARM", at: FARM });
  };
  const marketLevels = (state: GameStateV7) =>
    viewForV7(state, seatIdV7(state, 0))
      .improvementValues.filter((value) => value.improvement === "MARKET")
      .map((value) => ({ at: value.at, level: value.level }));

  it("offers, previews, and builds the capital's Market on the village's Farm, and both Markets pay 2", () => {
    const start = farmed();
    const human = seatIdV7(start, 0);
    const village = cityAt(start, VILLAGE);
    const capital = cityAt(start, CAPITAL);
    expect(
      start.board.tiles.find((tile) => sameV7(tile.at, FARM)),
    ).toMatchObject({ improvement: "FARM", territoryCityId: village.id });
    const one = applied(start, { kind: "BUILD_MARKET", at: VILLAGE_MARKET });
    expect(marketLevels(one)).toEqual([{ at: VILLAGE_MARKET, level: 2 }]);
    // The capital's Market: its only neighbour is the village's Farm, which
    // fed only the village's Market until 7r150 (no offer then).
    const second = { kind: "BUILD_MARKET", at: CAPITAL_MARKET } as const;
    const view = viewForV7(one, human);
    expect(queryPlayerCommandsV7(view)).toContainEqual(second);
    const preview = previewEconomicV7(view, second);
    if (!preview.ok) throw new Error("the capital's Market is previewed");
    expect(preview.preview).toMatchObject({
      distinctFamilies: ["AGRICULTURE"],
      contributingTiles: [FARM],
    });
    // The capital gains the Market's 2 Coins; the village's stays.
    expect(preview.preview.coinIncomeDeltaByCity).toEqual([
      { cityId: capital.id, delta: 2 },
    ]);
    expect(
      preview.preview.outputTransitions.filter(
        (transition) => !sameV7(transition.at, CAPITAL_MARKET),
      ),
    ).toEqual([]);
    const capitalIncomeBefore = cityIncomeV7(one, cityAt(one, CAPITAL));
    const villageIncomeBefore = cityIncomeV7(one, cityAt(one, VILLAGE));
    const two = applied(one, second);
    expect(marketLevels(two)).toEqual([
      { at: VILLAGE_MARKET, level: 2 },
      { at: CAPITAL_MARKET, level: 2 },
    ]);
    expect(cityIncomeV7(two, cityAt(two, CAPITAL))).toBe(
      capitalIncomeBefore + 2,
    );
    expect(cityIncomeV7(two, cityAt(two, VILLAGE))).toBe(villageIncomeBefore);
  });

  it("still refuses a Market with no building of the player next to it", () => {
    const state = farmed();
    const human = seatIdV7(state, 0);
    const lonely = { kind: "BUILD_MARKET", at: at(14, 4) } as const;
    expect(queryPlayerCommandsV7(viewForV7(state, human))).not.toContainEqual(
      lonely,
    );
    expect(applyCommandV7(state, human, lonely).accepted).toBe(false);
  });
});
