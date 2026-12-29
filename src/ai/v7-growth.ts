import type { CityId } from "../engine/model/ids";

/**
 * City levels in the middle game (`pulp_wars-e7wu`): which city a seat can
 * take to its next level with the Coins it has, and with which purchases.
 *
 * A level is the best buy in the game: +1 Coin a turn (to level 4), a unit
 * slot, and a reward worth most of its price at once. The policy weighed
 * one purchase at a time, so two Fruit that make a level looked like two
 * small harvests, and a seat at war bought neither.
 */
export interface GrowthOfferV7<Command> {
  readonly command: Command;
  readonly cityId: CityId;
  readonly cost: number;
  /** Population the purchase adds to the city. */
  readonly delta: number;
}

export interface GrowthCityV7 {
  readonly id: CityId;
  readonly level: number;
  /** Population still missing to the next level. */
  readonly missing: number;
}

export interface LevelPlanV7<Command> {
  readonly cityId: CityId;
  /** The level the city reaches. */
  readonly level: number;
  /** What the purchases still to make cost together. */
  readonly cost: number;
  /** The purchase to make now. */
  readonly next: Command;
}

/**
 * What the reward of a level is worth in Coins (RULESET_7_CURRENT.md
 * section 4.8): the Stockpile's 4 or a free Fighter; a free fast unit; one
 * more Coin a turn; the Treasury's 10 or the giant.
 */
export function levelRewardWorthV7(level: number): number {
  return level <= 2 ? 4 : level <= 4 ? 3 : 10;
}

/**
 * The cheapest way to one more level in each city: purchases in the order of
 * their price a point until the level is reached, the last one the cheapest
 * that completes it. Null for a city whose offers do not reach it.
 */
export function levelPlansV7<Command>(
  cities: readonly GrowthCityV7[],
  offers: readonly GrowthOfferV7<Command>[],
): readonly LevelPlanV7<Command>[] {
  const plans: LevelPlanV7<Command>[] = [];
  for (const city of cities) {
    const mine = offers
      .filter((offer) => offer.cityId === city.id && offer.delta > 0)
      .sort(
        (left, right) =>
          left.cost * right.delta - right.cost * left.delta ||
          right.delta - left.delta,
      );
    let missing = city.missing;
    let cost = 0;
    let next: Command | null = null;
    for (const [index, offer] of mine.entries()) {
      // One purchase that completes the level may be cheaper than the next
      // in the order (a 3-Coin Lumber Camp for the last point, not a Farm).
      let last: GrowthOfferV7<Command> | null = null;
      for (const other of mine.slice(index))
        if (other.delta >= missing && (last === null || other.cost < last.cost))
          last = other;
      const chosen = last !== null && last.cost <= offer.cost ? last : offer;
      next ??= chosen.command;
      cost += chosen.cost;
      missing -= chosen.delta;
      if (missing <= 0) break;
    }
    if (next !== null && missing <= 0)
      plans.push({ cityId: city.id, level: city.level + 1, cost, next });
  }
  return plans;
}

/** The plan that costs least once its reward is counted; ties by city. */
export function bestLevelPlanV7<Command>(
  plans: readonly LevelPlanV7<Command>[],
  coins: number,
): LevelPlanV7<Command> | null {
  let best: LevelPlanV7<Command> | null = null;
  for (const plan of plans) {
    if (plan.cost > coins) continue;
    const net = plan.cost - levelRewardWorthV7(plan.level);
    if (
      best === null ||
      net < best.cost - levelRewardWorthV7(best.level) ||
      (net === best.cost - levelRewardWorthV7(best.level) &&
        plan.cityId < best.cityId)
    )
      best = plan;
  }
  return best;
}

/**
 * What the land of a seat's cities can still give (`pulp_wars-kali.22`): the
 * people that a set of technologies opens over all of them, and what the
 * buildings for them cost. An estimate: every tile is used once, and each
 * city's mills take the best free site beside what stands or will stand.
 */
export interface GrowthTileV7 {
  readonly x: number;
  readonly y: number;
  readonly cityId: CityId;
  readonly terrain: string;
  /** As the seat sees it: hidden Ore and Fertile Ground are null. */
  readonly resource: string | null;
  readonly improvement: string | null;
  /** A center, a village, or a treasure: nothing is built here. */
  readonly closed: boolean;
  /** An Ice Folk seat's own ice, where its Fishing Holes go. */
  readonly ownIce: boolean;
}

export interface LandGrowthV7 {
  readonly people: number;
  readonly coins: number;
}

/** What one use of a tile needs, costs, and gives. */
export interface GrowthActionRuleV7 {
  readonly technology: string;
  readonly cost: number;
  readonly population: number;
}

export interface GrowthMillRuleV7 {
  readonly improvement: string;
  readonly technology: string;
  readonly cost: number;
  readonly cap: number;
  /** What feeds it, each kind with its family. */
  readonly fedBy: ReadonlyMap<string, string>;
  /** A Workshop gives 1 and 1 a family, the others 1 a building. */
  readonly byFamily: boolean;
}

export interface GrowthRulesV7 {
  readonly fruit: GrowthActionRuleV7;
  readonly game: GrowthActionRuleV7;
  readonly fish: GrowthActionRuleV7;
  readonly farm: GrowthActionRuleV7;
  readonly camp: GrowthActionRuleV7;
  readonly mine: GrowthActionRuleV7;
  readonly hole: GrowthActionRuleV7;
  readonly mills: readonly GrowthMillRuleV7[];
}

export function landGrowthV7(
  tiles: readonly GrowthTileV7[],
  rules: GrowthRulesV7,
  owned: ReadonlySet<string>,
): LandGrowthV7 {
  let people = 0;
  let coins = 0;
  const buy = (rule: GrowthActionRuleV7): boolean => {
    if (!owned.has(rule.technology)) return false;
    people += rule.population;
    coins += rule.cost;
    return true;
  };
  // What stands on each tile, or will.
  const standing = new Map<number, string>();
  const keyOf = (x: number, y: number): number => y * 1024 + x;
  const campKeys = new Set<number>();
  for (const tile of tiles) {
    const key = keyOf(tile.x, tile.y);
    if (tile.improvement !== null) {
      standing.set(key, tile.improvement);
      continue;
    }
    if (tile.closed) continue;
    if (tile.terrain === "GRASS") {
      if (tile.resource === "FRUIT") buy(rules.fruit);
      else if (tile.resource === "FERTILE_GROUND" && buy(rules.farm))
        standing.set(key, "FARM");
    } else if (tile.terrain === "FOREST") {
      if (tile.resource === "GAME") buy(rules.game);
      if (buy(rules.camp)) {
        standing.set(key, "LUMBER_CAMP");
        campKeys.add(key);
      }
    } else if (tile.terrain === "MOUNTAIN") {
      if (tile.resource === "ORE" && buy(rules.mine)) standing.set(key, "MINE");
    } else {
      if (tile.resource === "FISH") buy(rules.fish);
      if (tile.ownIce && buy(rules.hole)) standing.set(key, "FISHING_HOLE");
    }
  }
  const byCity = new Map<CityId, GrowthTileV7[]>();
  for (const tile of tiles) {
    const list = byCity.get(tile.cityId);
    if (list === undefined) byCity.set(tile.cityId, [tile]);
    else list.push(tile);
  }
  for (const land of byCity.values())
    for (const mill of rules.mills) {
      if (
        !owned.has(mill.technology) ||
        land.some((tile) => tile.improvement === mill.improvement)
      )
        continue;
      let bestKey = -1;
      let bestGain = 0;
      let bestNet = 0;
      for (const tile of land) {
        const key = keyOf(tile.x, tile.y);
        const camp = campKeys.has(key);
        if (
          tile.closed ||
          tile.improvement !== null ||
          (standing.has(key) && !camp) ||
          (tile.terrain !== "GRASS" &&
            (tile.terrain !== "FOREST" || !owned.has(rules.camp.technology)))
        )
          continue;
        let count = 0;
        const families = new Set<string>();
        for (let dy = -1; dy <= 1; dy += 1)
          for (let dx = -1; dx <= 1; dx += 1) {
            if (dx === 0 && dy === 0) continue;
            const near = standing.get(keyOf(tile.x + dx, tile.y + dy));
            const family =
              near === undefined ? undefined : mill.fedBy.get(near);
            if (family === undefined) continue;
            count += 1;
            families.add(family);
          }
        if (count === 0) continue;
        const gain = Math.min(
          mill.cap,
          mill.byFamily ? 1 + families.size : count,
        );
        const net = gain - Number(camp);
        if (net > bestNet) {
          bestKey = key;
          bestGain = gain;
          bestNet = net;
        }
      }
      if (bestKey < 0) continue;
      if (campKeys.delete(bestKey)) {
        people -= rules.camp.population;
        coins -= rules.camp.cost;
      }
      people += bestGain;
      coins += mill.cost;
      standing.set(bestKey, mill.improvement);
    }
  return { people, coins };
}
