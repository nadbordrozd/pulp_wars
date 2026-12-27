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
