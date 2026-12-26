import type { CoordV7 } from "../engine/v7/types";
import type { PlayerViewV7 } from "../engine/v7/view";
import {
  coastCoordV7,
  coastIndexV7,
  coastStepsV7,
  type CoastGridV7,
} from "./v7-coast";

/**
 * Landfall (`pulp_wars-miwj`): the way over the water to every hostile city
 * at once.
 *
 * The overseas plan sailed all transports for one target city and landed
 * them on the one or two coast tiles nearest to it. The target followed what
 * was in sight (an empty center came first, a city a friend stood on was
 * passed over), so it changed nearly every other turn, and the transports
 * sailed to and fro: on Continents an allied unit that boarded was still
 * afloat seven turns later in 4 cases of 10, and came ashore in 3.
 *
 * Here every hostile city counts, and each water tile knows the quickest
 * rest of the trip from it: sail, land, and walk to the nearest of them.
 * Each transport follows that field and lands where landing is no slower
 * than sailing on. The field changes only when a city changes hands or the
 * known board does.
 */

/** Half-turns: a transport sails two tiles a turn, a unit walks one. */
export const LANDFALL_WALK_COST_V7 = 2;
/** Half-turns a landing may cost more than sailing on. */
export const LANDFALL_SLACK_V7 = 2;

/**
 * The half-turns left from each water tile: one for each tile sailed (more
 * over ice, `enter`), one to land, two for each tile walked from there.
 * `enter` is the cost of sailing onto a tile, 0 where no transport goes. -1
 * where no way is known. A bucket queue over small whole costs.
 */
export function landfallCostsV7(
  grid: CoastGridV7,
  walk: Int32Array,
  enter: Uint8Array,
): Int32Array {
  const { width, height } = grid;
  const size = width * height;
  const costs = new Int32Array(size).fill(-1);
  const buckets: number[][] = [];
  const offer = (index: number, cost: number): void => {
    const known = costs[index] as number;
    if (known !== -1 && known <= cost) return;
    costs[index] = cost;
    (buckets[cost] ??= []).push(index);
  };
  const around = (index: number, visit: (near: number) => void): void => {
    const x = index % width;
    const y = (index - x) / width;
    for (
      let ny = Math.max(0, y - 1);
      ny <= Math.min(height - 1, y + 1);
      ny += 1
    )
      for (
        let nx = Math.max(0, x - 1);
        nx <= Math.min(width - 1, x + 1);
        nx += 1
      )
        if (nx !== x || ny !== y) visit(ny * width + nx);
  };
  for (let index = 0; index < size; index += 1)
    if ((walk[index] as number) > 0 && grid.shoreLand[index] === 1)
      around(index, (near) => {
        if (enter[near] !== 0)
          offer(near, LANDFALL_WALK_COST_V7 * (walk[index] as number) + 1);
      });
  for (let cost = 0; cost < buckets.length; cost += 1)
    for (const index of buckets[cost] ?? []) {
      if (costs[index] !== cost) continue;
      around(index, (near) => {
        if (enter[near] !== 0) offer(near, cost + (enter[index] as number));
      });
    }
  return costs;
}

/** What `landfallV7` finds for a seat that must cross water to its enemy. */
export interface LandfallV7 {
  /** Steps on foot to the nearest hostile city; -1 without a known way. */
  readonly walk: Int32Array;
  /** The rest of the trip over the water the seat can sail today. */
  readonly today: Int32Array;
  /** The same with Deep Water, for what Navigation would open. */
  readonly later: Int32Array;
  /** Where the transports land (`landfallLandsV7`), in (y, x) order. */
  readonly landing: readonly CoordV7[];
}

/** Whether landing on `at` from `from` is no slower than sailing on. */
export function landfallLandsV7(
  grid: CoastGridV7,
  walk: Int32Array,
  sail: Int32Array,
  from: CoordV7,
  at: CoordV7,
): boolean {
  const steps = walk[coastIndexV7(grid, at)] as number;
  const rest = sail[coastIndexV7(grid, from)] as number;
  return (
    steps > 0 &&
    rest >= 0 &&
    LANDFALL_WALK_COST_V7 * steps + 1 <= rest + LANDFALL_SLACK_V7
  );
}

/**
 * The landfall of a seat, or null when an own city can walk to a hostile one
 * from every landmass it holds and no transport is afloat, or when no
 * hostile city is known.
 */
export function landfallV7(
  view: PlayerViewV7,
  grid: CoastGridV7,
  input: {
    readonly hostileCities: readonly CoordV7[];
    /** The own city centers (the own units without one). */
    readonly homes: readonly CoordV7[];
    /** The own transports, with the landings they are offered. */
    readonly transports: readonly CoordV7[];
    readonly offers: readonly {
      readonly from: CoordV7;
      readonly at: CoordV7;
    }[];
    /** Extra cost of sailing onto a tile of ice; undefined where closed. */
    readonly iceCost: (at: CoordV7) => number | undefined;
  },
): LandfallV7 | null {
  if (input.hostileCities.length === 0) return null;
  const goals = input.hostileCities.map((at) => coastIndexV7(grid, at));
  const walk = coastStepsV7(grid, goals, grid.shoreLand);
  if (
    input.transports.length === 0 &&
    input.homes.every((at) => (walk[coastIndexV7(grid, at)] as number) >= 0)
  )
    return null;
  const today = Uint8Array.from(grid.water);
  const later = Uint8Array.from(grid.anyWater);
  for (const ice of view.ice) {
    const cost = input.iceCost(ice.at);
    if (cost === undefined) continue;
    const index = coastIndexV7(grid, ice.at);
    later[index] = cost;
    today[index] = cost;
  }
  const sailToday = landfallCostsV7(grid, walk, today);
  const sailLater = landfallCostsV7(grid, walk, later);
  const landing = new Map<number, CoordV7>();
  for (const offer of input.offers)
    if (landfallLandsV7(grid, walk, sailToday, offer.from, offer.at))
      landing.set(coastIndexV7(grid, offer.at), offer.at);
  // Coast tiles beside a hostile city: what a transport out at sea makes for.
  for (let index = 0; index < walk.length; index += 1)
    if (walk[index] === 1 && grid.shoreLand[index] === 1) {
      const at = coastCoordV7(grid, index);
      const wet = [-1, 0, 1].some((dy) =>
        [-1, 0, 1].some((dx) => {
          const x = at.x + dx;
          const y = at.y + dy;
          return (
            x >= 0 &&
            y >= 0 &&
            x < grid.width &&
            y < grid.height &&
            later[y * grid.width + x] !== 0
          );
        }),
      );
      if (wet) landing.set(index, at);
    }
  return {
    walk,
    today: sailToday,
    later: sailLater,
    landing: [...landing.entries()]
      .sort((left, right) => left[0] - right[0])
      .map(([, at]) => at),
  };
}
