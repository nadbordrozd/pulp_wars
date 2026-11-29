import { isIceAtV7 } from "../engine/rules/ruleset-v7";
import type { PlayerId } from "../engine/model/ids";
import type {
  CoordV7,
  NavalRoleIdV7,
  TechnologyIdV7,
} from "../engine/v7/types";
import type { PlayerViewV7 } from "../engine/v7/view";

/**
 * The coast war (`pulp_wars-b4go`, docs/architecture/NORMAL_AI.md "The coast
 * war (Fjords)"): how the Normal AI uses the sea on a board that is one
 * landmass cut by inlets.
 *
 * The naval plan of every other map type is built round a sea crossing: it is
 * active for an overseas objective (or a shortcut, or a hostile ship in
 * sight), and while it is active the army play is off. A Fjords board is all
 * one landmass and the seat walks to everything, so its naval plan is a
 * second shape (`navalPlanWorkV7` builds it from the facts here): the army
 * play stays on, the navy is added to it, and the sea is used where it is
 * the better way.
 *
 * This module is the geometry and the decisions that need no policy state.
 * Everything reads the viewer's public view: explored tiles, cities on them,
 * visible units, and the seat's own Ports. An unexplored tile counts as land
 * that can be walked over (the map type is one landmass), so a walk is never
 * overstated by the fog and a shortcut is only claimed on what has been
 * seen. Nothing draws from the PRNG or depends on elapsed time.
 */

/**
 * Whether the coast war applies: the match's public map type is Fjords, the
 * one map type that is one landmass by construction and cut by the sea. A
 * geometric test alone would also fire in some positions of Lakes, Pangea,
 * and the authored missions, whose policy is left as it was; within a Fjords
 * match everything else is read from the board the seat has explored.
 */
export function coastWarMapV7(view: PlayerViewV7): boolean {
  return view.setup.mapType === "FJORDS";
}

/** The first round the seat may buy into the sea for anything but defence. */
export const COAST_FIRST_ROUND_V7 = 4;
/** From this round a one-city seat buys into the sea too. */
export const COAST_ONE_CITY_ROUND_V7 = 8;
/** The most warships a coast war asks for, and the most against a fleet. */
export const COAST_FLEET_MAXIMUM_V7 = 3;
export const COAST_DEFENSE_FLEET_MAXIMUM_V7 = 4;
/** Land units a coast war wants for each warship beyond the first. */
export const COAST_LAND_PER_SHIP_V7 = 3;
/** The own cities from which the Battleship's two technologies are bought. */
export const COAST_BATTLESHIP_CITIES_V7 = 3;
/** A hostile ship this close to an own city, Port, or unit afloat is defended against. */
export const COAST_DEFENSE_RADIUS_V7 = 5;
/**
 * A hostile land unit this close to an own center (on it or beside it) holds
 * the navy back: that city's defender is paid for first. A unit farther off
 * does not, since on these boards there is nearly always one about, and a
 * threatened city trains at its own, higher priority anyway.
 */
export const COAST_PRESSED_RADIUS_V7 = 1;
/** The range from which a siege ship bombards the shore. */
export const COAST_BOMBARD_RANGE_V7 = 3;

/**
 * Research the coast war needs now (Shorecraft, or Navigation for a crossing
 * over Deep Water): after the growth that adds population, before training.
 */
export const COAST_RESEARCH_PRIORITY_V7 = 1221;
/** The Battleship's technologies: after war training, before the top-up. */
export const COAST_LATER_RESEARCH_PRIORITY_V7 = 1150;
/** The coast war's Port: as its research. */
export const COAST_PORT_PRIORITY_V7 = 1220;
/**
 * A ship the fleet is short of: before a unit boards at the dock it needs,
 * the army's due research, and its land training (the fleet is small and
 * capped, so it costs the army little).
 */
export const COAST_TRAINING_PRIORITY_V7 = 1302;
/** A warship leaves an own Port that units are waiting to board at. */
export const COAST_CLEAR_DOCK_PRIORITY_V7 = 831;

const NEIGHBOURS: readonly (readonly [number, number])[] = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [-1, 0],
  [1, 0],
  [-1, 1],
  [0, 1],
  [1, 1],
];

/** The board of one decision as flat grids. */
export interface CoastGridV7 {
  readonly width: number;
  readonly height: number;
  /** Land a ground unit may walk over: explored passable land, or unexplored. */
  readonly walkable: Uint8Array;
  /** Explored land a transport may land on (walkable and seen). */
  readonly shoreLand: Uint8Array;
  /** Explored open water the seat can sail today. */
  readonly water: Uint8Array;
  /** The same with Deep Water, for what Navigation would open. */
  readonly anyWater: Uint8Array;
}

export function coastIndexV7(grid: CoastGridV7, at: CoordV7): number {
  return at.y * grid.width + at.x;
}

export function coastCoordV7(grid: CoastGridV7, index: number): CoordV7 {
  return { x: index % grid.width, y: Math.floor(index / grid.width) };
}

/** Calls `visit` with every neighbour of `index`, in (y, x) order. */
function eachNeighbour(
  grid: CoastGridV7,
  index: number,
  visit: (next: number) => void,
): void {
  const x = index % grid.width;
  const y = (index - x) / grid.width;
  for (const [dx, dy] of NEIGHBOURS) {
    const nx = x + dx;
    const ny = y + dy;
    if (nx >= 0 && ny >= 0 && nx < grid.width && ny < grid.height)
      visit(ny * grid.width + nx);
  }
}

export function coastGridV7(
  view: PlayerViewV7,
  isAllied: (ownerId: PlayerId) => boolean,
): CoastGridV7 {
  const { width, height } = view.board;
  const size = width * height;
  const walkable = new Uint8Array(size);
  const shoreLand = new Uint8Array(size);
  const water = new Uint8Array(size);
  const anyWater = new Uint8Array(size);
  const engineering = view.viewer.researchedTechs.includes("ENGINEERING");
  const navigation = view.viewer.researchedTechs.includes("NAVIGATION");
  for (const tile of view.board.tiles) {
    const index = tile.at.y * width + tile.at.x;
    if (!tile.explored) {
      walkable[index] = 1;
      continue;
    }
    const closed =
      tile.territoryOwnerId !== null &&
      tile.territoryOwnerId !== view.viewer.id &&
      isAllied(tile.territoryOwnerId);
    if (closed) continue;
    if (tile.biome !== null) {
      if (
        tile.terrain !== "RIFT" &&
        (tile.terrain !== "MOUNTAIN" || engineering)
      ) {
        walkable[index] = 1;
        shoreLand[index] = 1;
      }
      continue;
    }
    // Ice is ground, not water: no ship or transport is routed over it.
    if (view.ice.length > 0 && isIceAtV7(view, tile.at)) continue;
    anyWater[index] = 1;
    if (navigation || tile.terrain === "SHALLOW_WATER") water[index] = 1;
  }
  return { width, height, walkable, shoreLand, water, anyWater };
}

/** Breadth-first steps from `sources` over `passable`; -1 where unreached. */
export function coastStepsV7(
  grid: CoastGridV7,
  sources: readonly number[],
  passable: Uint8Array,
): Int32Array {
  const steps = new Int32Array(grid.width * grid.height).fill(-1);
  const queue: number[] = [];
  for (const source of sources)
    if (steps[source] === -1) {
      steps[source] = 0;
      queue.push(source);
    }
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const index = queue[cursor] as number;
    const next = (steps[index] as number) + 1;
    eachNeighbour(grid, index, (near) => {
      if (passable[near] === 1 && steps[near] === -1) {
        steps[near] = next;
        queue.push(near);
      }
    });
  }
  return steps;
}

/**
 * The cost of the rest of the trip from each water tile to the goal `walk`
 * leads to: a step for each water tile sailed, one to land, and the walk
 * from the landing tile. -1 where no such way is known. A bucket queue over
 * small whole costs.
 */
export function coastSailCostsV7(
  grid: CoastGridV7,
  walk: Int32Array,
  water: Uint8Array,
): Int32Array {
  const size = grid.width * grid.height;
  const costs = new Int32Array(size).fill(-1);
  const buckets: number[][] = [];
  const offer = (index: number, cost: number): void => {
    const known = costs[index] as number;
    if (known !== -1 && known <= cost) return;
    costs[index] = cost;
    (buckets[cost] ??= []).push(index);
  };
  for (let index = 0; index < size; index += 1) {
    if (water[index] !== 1) continue;
    eachNeighbour(grid, index, (near) => {
      const steps = walk[near] as number;
      if (grid.shoreLand[near] === 1 && steps >= 0) offer(index, steps + 1);
    });
  }
  for (let cost = 0; cost < buckets.length; cost += 1) {
    const bucket = buckets[cost];
    if (bucket === undefined) continue;
    for (const index of bucket) {
      if (costs[index] !== cost) continue;
      eachNeighbour(grid, index, (near) => {
        if (water[near] === 1) offer(near, cost + 1);
      });
    }
  }
  return costs;
}

/**
 * The land steps to board at the Port on `port`: 0 on the Port, 1 on the
 * land beside it, and the walk round to that land from farther off. A unit
 * across an inlet from a Port is not next to it, however near it looks.
 */
export function coastPortStepsV7(grid: CoastGridV7, port: CoordV7): Int32Array {
  return coastStepsV7(grid, [coastIndexV7(grid, port)], grid.walkable);
}

/** The keys of the policy (`y,x`) for the tiles `costs` reaches. */
export function coastMapByKeyV7(
  grid: CoastGridV7,
  costs: Int32Array,
): Map<string, number> {
  const result = new Map<string, number>();
  for (let index = 0; index < costs.length; index += 1) {
    const cost = costs[index] as number;
    if (cost < 0) continue;
    const x = index % grid.width;
    result.set(`${String((index - x) / grid.width)},${String(x)}`, cost);
  }
  return result;
}

/** One objective a ferry might serve. */
export interface CoastObjectiveV7 {
  readonly at: CoordV7;
  readonly city: boolean;
  /** 0 first: a city an own siege ship has in reach, or whose centre is empty. */
  readonly siegeRank: number;
}

/** What the sea saves on the way to one objective, from the own cities. */
export interface CoastRouteV7 {
  readonly objective: CoastObjectiveV7;
  /** The shortest walk from an own city; null when none is known. */
  readonly walk: number | null;
  /** The shortest way through an own Port or Port site; null without one. */
  readonly sea: number | null;
  readonly walkSteps: Int32Array;
}

export function coastRouteV7(
  grid: CoastGridV7,
  objective: CoastObjectiveV7,
  /** Steps over land from the own cities (`coastStepsV7`). */
  homeSteps: Int32Array,
  ports: readonly CoordV7[],
  water: Uint8Array,
): CoastRouteV7 {
  const walkSteps = coastStepsV7(
    grid,
    [coastIndexV7(grid, objective.at)],
    grid.walkable,
  );
  const fromHome = homeSteps[coastIndexV7(grid, objective.at)] as number;
  const walk = fromHome < 0 ? null : fromHome;
  let sea: number | null = null;
  if (ports.length > 0) {
    const sail = coastSailCostsV7(grid, walkSteps, water);
    for (const port of ports) {
      const index = coastIndexV7(grid, port);
      const cost = sail[index] as number;
      const reach = coastStepsToWaterV7(grid, homeSteps, index);
      if (cost < 0 || reach === null) continue;
      if (sea === null || reach + cost < sea) sea = reach + cost;
    }
  }
  return { objective, walk, sea, walkSteps };
}

/** The land steps of `steps` to the water tile `index`: one past the land beside it. */
export function coastStepsToWaterV7(
  grid: CoastGridV7,
  steps: Int32Array,
  index: number,
): number | null {
  let best: number | null = null;
  eachNeighbour(grid, index, (near) => {
    const known = steps[near] as number;
    if (known >= 0 && (best === null || known + 1 < best)) best = known + 1;
  });
  return best;
}

/** Whether the way by sea beats the walk by more than `margin` steps. */
export function coastShortcutV7(route: CoastRouteV7, margin: number): boolean {
  return (
    route.sea !== null &&
    (route.walk === null || route.sea + margin < route.walk)
  );
}

/**
 * The objective the transports serve: of those the sea is a shortcut to, a
 * hostile city before a village, a city under the seat's guns or standing
 * empty first, then the one nearest by sea, then board order. Null when the
 * walk is as good everywhere.
 */
export function coastFerryRouteV7(
  routes: readonly CoastRouteV7[],
  margin: number,
): CoastRouteV7 | null {
  return (
    routes
      .filter((route) => coastShortcutV7(route, margin))
      .sort(
        (left, right) =>
          Number(right.objective.city) - Number(left.objective.city) ||
          left.objective.siegeRank - right.objective.siegeRank ||
          (left.sea as number) - (right.sea as number) ||
          left.objective.at.y - right.objective.at.y ||
          left.objective.at.x - right.objective.at.x,
      )[0] ?? null
  );
}

/**
 * The water tiles from which a ship strikes the shore: `beside` (next to a
 * target, where a short-ranged ship fights) and `standOff` (two or three
 * tiles away, where a siege ship fires), among the water `reached` covers.
 */
export function coastBombardTilesV7(
  grid: CoastGridV7,
  targets: readonly CoordV7[],
  reached: Int32Array,
): {
  readonly beside: readonly CoordV7[];
  readonly standOff: readonly CoordV7[];
} {
  const beside = new Set<number>();
  const standOff = new Set<number>();
  for (const target of targets)
    for (let dy = -COAST_BOMBARD_RANGE_V7; dy <= COAST_BOMBARD_RANGE_V7; dy++)
      for (
        let dx = -COAST_BOMBARD_RANGE_V7;
        dx <= COAST_BOMBARD_RANGE_V7;
        dx++
      ) {
        const x = target.x + dx;
        const y = target.y + dy;
        if (x < 0 || y < 0 || x >= grid.width || y >= grid.height) continue;
        const index = y * grid.width + x;
        if ((reached[index] as number) < 0) continue;
        const range = Math.max(Math.abs(dx), Math.abs(dy));
        if (range === 1) beside.add(index);
        else if (range > 1) standOff.add(index);
      }
  const coords = (set: ReadonlySet<number>): CoordV7[] =>
    [...set]
      .sort((left, right) => left - right)
      .map((index) => coastCoordV7(grid, index));
  return { beside: coords(beside), standOff: coords(standOff) };
}

/** Whether the seat buys into the sea now. */
export function coastDueV7(input: {
  readonly round: number;
  readonly cities: number;
  /** A hostile city is known, or a hostile unit afloat is visible. */
  readonly contact: boolean;
  /** The sea is a shortcut to an objective. */
  readonly ferry: boolean;
  /** A hostile city or unit stands in reach of a ship of the seat's. */
  readonly shore: boolean;
  /** A visible hostile warship is near the seat's coast or ships. */
  readonly defend: boolean;
}): boolean {
  if (input.defend) return true;
  return (
    (input.ferry || (input.shore && input.contact)) &&
    input.round >= COAST_FIRST_ROUND_V7 &&
    (input.cities >= 2 || input.round >= COAST_ONE_CITY_ROUND_V7)
  );
}

/** The technology the coast war asks for, or null. */
export interface CoastResearchV7 {
  readonly tech: TechnologyIdV7;
  /** Needed before the seat can use the sea at all. */
  readonly urgent: boolean;
}

/**
 * Shorecraft first (the Port and the Patrol Boat); Navigation at once when
 * the only way over is by Deep Water; and, for a seat with three cities and
 * a warship already afloat, the two technologies of the Battleship, the ship
 * that bombards the shore. Seamanship and Submersibles stay the naval
 * branch's (`navalBranchResearchV7`).
 */
export function coastResearchV7(input: {
  readonly researched: readonly TechnologyIdV7[];
  readonly due: boolean;
  readonly deepRequired: boolean;
  readonly openPort: boolean;
  readonly ships: number;
  readonly cities: number;
}): CoastResearchV7 | null {
  const has = (tech: TechnologyIdV7): boolean =>
    input.researched.includes(tech);
  if (!input.due) return null;
  if (!has("SHORECRAFT")) return { tech: "SHORECRAFT", urgent: true };
  if (input.deepRequired && !has("NAVIGATION"))
    return { tech: "NAVIGATION", urgent: true };
  if (
    !input.openPort ||
    input.ships < 1 ||
    input.cities < COAST_BATTLESHIP_CITIES_V7
  )
    return null;
  if (!has("NAVIGATION")) return { tech: "NAVIGATION", urgent: false };
  if (!has("NAVAL_ENGINEERING"))
    return { tech: "NAVAL_ENGINEERING", urgent: false };
  return null;
}

/**
 * The warships a coast war keeps: none before contact or without an army,
 * one to escort a crossing, one for every three land units (three at most)
 * where the shore can be struck, and against a hostile fleet one more than
 * it has (four at most).
 */
export function coastFleetWantedV7(input: {
  readonly due: boolean;
  readonly contact: boolean;
  readonly shore: boolean;
  /** Own units in land form (no Eggs). */
  readonly landUnits: number;
  /** Visible hostile warships near the seat's coast or ships. */
  readonly hostileNear: number;
}): number {
  if (!input.due) return 0;
  const defense =
    input.hostileNear === 0
      ? 0
      : Math.min(COAST_DEFENSE_FLEET_MAXIMUM_V7, input.hostileNear + 1);
  if (!input.contact || input.landUnits < 2) return defense;
  const offense = input.shore
    ? Math.max(
        1,
        Math.min(
          COAST_FLEET_MAXIMUM_V7,
          Math.floor(input.landUnits / COAST_LAND_PER_SHIP_V7),
        ),
      )
    : 1;
  return Math.max(offense, defense);
}

/**
 * The ship a city of a coast war builds of those it is offered, or null when
 * the fleet is full. With the Battleship researched and a shore to strike,
 * half of a fleet of two or more (rounded down) are Battleships: after the
 * first ship their places are kept for them, so a seat that cannot pay for
 * one yet waits instead of filling the fleet with Patrol Boats.
 */
export function coastShipWantedV7(input: {
  readonly fleetWanted: number;
  readonly patrolBoats: number;
  readonly battleships: number;
  readonly submarines: number;
  readonly battleshipKnown: boolean;
  readonly shore: boolean;
  readonly offered: (role: NavalRoleIdV7) => boolean;
}): NavalRoleIdV7 | null {
  const ships = input.patrolBoats + input.battleships + input.submarines;
  if (ships >= input.fleetWanted) return null;
  const places =
    input.battleshipKnown && input.shore && input.fleetWanted >= 2
      ? Math.floor(input.fleetWanted / 2)
      : 0;
  if (input.battleships < places && ships > 0 && input.offered("BATTLESHIP"))
    return "BATTLESHIP";
  const open = input.fleetWanted - Math.max(places, input.battleships);
  if (ships - input.battleships < Math.max(1, open))
    return input.offered("PATROL_BOAT")
      ? "PATROL_BOAT"
      : input.offered("BATTLESHIP")
        ? "BATTLESHIP"
        : null;
  return null;
}
