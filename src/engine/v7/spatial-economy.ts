import type { CityId, PlayerId } from "../model/ids";
import { MONUMENT_POPULATION_V7 } from "../rules/ruleset-v7";
import type { CoordV7, ImprovementIdV7 } from "./types";

export const ECONOMIC_FAMILY_ORDER_V7 = Object.freeze([
  "AGRICULTURE",
  "TIMBER",
  "METAL",
] as const);
export type EconomicFamilyV7 = (typeof ECONOMIC_FAMILY_ORDER_V7)[number];
export const OPPOSITE_PAIR_AXIS_ORDER_V7 = Object.freeze([
  "NORTH_SOUTH",
  "EAST_WEST",
  "NORTHEAST_SOUTHWEST",
  "NORTHWEST_SOUTHEAST",
] as const);
export type OppositePairAxisV7 = (typeof OPPOSITE_PAIR_AXIS_ORDER_V7)[number];

export interface SpatialContributionV7 {
  readonly population: number;
  readonly marketIncome: number;
  readonly capacity: number;
  readonly contributingTiles: readonly CoordV7[];
  readonly distinctTypes: readonly ImprovementIdV7[];
  readonly distinctFamilies: readonly EconomicFamilyV7[];
  readonly oppositePairAxes: readonly OppositePairAxisV7[];
  readonly capitalRoadConnected: boolean;
  readonly placementCount: number;
}

export interface EconomyGraphTileV7 {
  readonly at: CoordV7;
  readonly improvement: ImprovementIdV7 | null;
  readonly road: boolean;
  readonly territoryCityId: CityId | null;
}
export interface EconomyGraphCityV7 {
  readonly id: CityId;
  readonly ownerId: PlayerId;
  readonly at: CoordV7;
  readonly isCapital: boolean;
}

interface SpatialPlacementSupportV7 {
  readonly contributingTiles: readonly EconomyGraphTileV7[];
  readonly distinctTypes: readonly ImprovementIdV7[];
  readonly distinctFamilies: readonly EconomicFamilyV7[];
  readonly placementCount: number;
}
export interface EconomyGraphV7 {
  readonly board: {
    readonly width: number;
    readonly height: number;
    readonly tiles: readonly EconomyGraphTileV7[];
  };
  readonly cities: readonly EconomyGraphCityV7[];
  /**
   * The graph this one was made from by replacing the tile `at` alone (the
   * same cities): farther than one tile from it every contribution is that
   * graph's own, already worked out.
   */
  readonly changedFrom?:
    { readonly graph: EconomyGraphV7; readonly at: CoordV7 } | undefined;
}

interface EconomyGraphIndexV7 {
  readonly cityById: ReadonlyMap<CityId, EconomyGraphCityV7>;
  readonly roadKeysByOwner: Map<PlayerId, ReadonlySet<string>>;
  /** By improvement, then by tile index. */
  readonly contributions: Map<
    ImprovementIdV7,
    Map<number, SpatialContributionV7>
  >;
}

const ECONOMY_GRAPH_INDEXES_V7 = new WeakMap<
  EconomyGraphV7,
  EconomyGraphIndexV7
>();

/** Graphs made from one another share their city list, and so its index. */
const ECONOMY_CITY_INDEXES_V7 = new WeakMap<
  readonly EconomyGraphCityV7[],
  ReadonlyMap<CityId, EconomyGraphCityV7>
>();

export function economyCityByIdV7<T extends EconomyGraphCityV7>(
  cities: readonly T[],
): ReadonlyMap<CityId, T> {
  let index = ECONOMY_CITY_INDEXES_V7.get(cities);
  if (index === undefined) {
    index = new Map(cities.map((city) => [city.id, city]));
    ECONOMY_CITY_INDEXES_V7.set(cities, index);
  }
  return index as ReadonlyMap<CityId, T>;
}

function economyGraphIndexV7(graph: EconomyGraphV7): EconomyGraphIndexV7 {
  const cached = ECONOMY_GRAPH_INDEXES_V7.get(graph);
  if (cached !== undefined) return cached;
  const index: EconomyGraphIndexV7 = {
    cityById: economyCityByIdV7(graph.cities),
    roadKeysByOwner: new Map(),
    contributions: new Map(),
  };
  ECONOMY_GRAPH_INDEXES_V7.set(graph, index);
  return index;
}
const BASIC = ["FARM", "LUMBER_CAMP", "MINE"] as const;
const PROCESSORS = ["WINDMILL", "SAWMILL", "FORGE"] as const;
/**
 * The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.6): the
 * Fishing Hole counts as a Farm wherever a mill, a Workshop, or a Market
 * counts Farms; it is the Farm type and the agriculture family. The naval
 * branch rebuilt (`pulp_wars-tzk6`, 7r137): so is the Ice Fortress built on
 * one.
 */
const CONTRIBUTORS = [
  "FARM",
  "LUMBER_CAMP",
  "MINE",
  "FISHING_HOLE",
  "ICE_FORTRESS",
] as const;
function basicTypeOfV7(
  improvement: ImprovementIdV7 | null,
): ImprovementIdV7 | null {
  return improvement === "FISHING_HOLE" || improvement === "ICE_FORTRESS"
    ? "FARM"
    : improvement;
}

export function spatialContributionAtV7(
  graph: EconomyGraphV7,
  at: CoordV7,
  improvement: ImprovementIdV7,
): SpatialContributionV7 {
  const source = graph.changedFrom;
  if (
    source !== undefined &&
    (Math.abs(source.at.x - at.x) > 1 || Math.abs(source.at.y - at.y) > 1)
  )
    return spatialContributionAtV7(source.graph, at, improvement);
  const index = economyGraphIndexV7(graph);
  if (tileAtV7(graph.board, at) === undefined)
    return calculateSpatialContributionAtV7(graph, at, improvement);
  let byTile = index.contributions.get(improvement);
  if (byTile === undefined) {
    byTile = new Map();
    index.contributions.set(improvement, byTile);
  }
  const cacheKey = at.y * graph.board.width + at.x;
  const cached = byTile.get(cacheKey);
  if (cached !== undefined) return cached;
  const contribution = calculateSpatialContributionAtV7(graph, at, improvement);
  byTile.set(cacheKey, contribution);
  return contribution;
}

function calculateSpatialContributionAtV7(
  graph: EconomyGraphV7,
  at: CoordV7,
  improvement: ImprovementIdV7,
): SpatialContributionV7 {
  const center = tileAtV7(graph.board, at);
  const city =
    center?.territoryCityId === null || center?.territoryCityId === undefined
      ? undefined
      : economyGraphIndexV7(graph).cityById.get(center.territoryCityId);
  if (center === undefined || city === undefined) return result({});
  if (improvement === "FARM") return fixed(2, at, improvement);
  if (improvement === "LUMBER_CAMP") return fixed(1, at, improvement);
  if (improvement === "FISHING_HOLE") return fixed(1, at, improvement);
  // The live economy adds Under the Ice to both (`holePopulationV7`).
  if (improvement === "ICE_FORTRESS") return fixed(2, at, improvement);
  if (improvement === "MINE") return fixed(2, at, improvement);
  if (improvement === "MONUMENT")
    return fixed(MONUMENT_POPULATION_V7, at, improvement);
  if (
    improvement === "WINDMILL" ||
    improvement === "SAWMILL" ||
    improvement === "FORGE"
  ) {
    const support = spatialPlacementSupportV7(
      graph,
      at,
      improvement,
      economyGraphIndexV7(graph).cityById,
    );
    const cap = improvement === "FORGE" ? 6 : 8;
    return result({
      population: Math.min(cap, support.placementCount),
      contributingTiles: support.contributingTiles.map((tile) => tile.at),
      distinctTypes: support.distinctTypes,
      placementCount: support.placementCount,
    });
  }
  if (improvement === "WORKSHOP") {
    const support = spatialPlacementSupportV7(
      graph,
      at,
      improvement,
      economyGraphIndexV7(graph).cityById,
    );
    return result({
      population:
        support.distinctTypes.length === 0
          ? 0
          : 1 + support.distinctTypes.length,
      contributingTiles: support.contributingTiles.map((tile) => tile.at),
      distinctTypes: support.distinctTypes,
      placementCount: support.placementCount,
    });
  }
  if (improvement === "MARKET") {
    const support = spatialPlacementSupportV7(
      graph,
      at,
      improvement,
      economyGraphIndexV7(graph).cityById,
    );
    return result({
      marketIncome: 1 + support.distinctFamilies.length,
      contributingTiles: support.contributingTiles.map((tile) => tile.at),
      distinctTypes: support.distinctTypes,
      distinctFamilies: support.distinctFamilies,
      capitalRoadConnected: false,
      placementCount: support.placementCount,
    });
  }
  return result({});
}

/**
 * Shared bounded placement minimum for spatial buildings. The supplied city
 * index makes the work proportional only to the fixed eight-cell neighborhood.
 */
export function spatialPlacementCountV7(
  graph: EconomyGraphV7,
  at: CoordV7,
  improvement: ImprovementIdV7,
  cityById: ReadonlyMap<CityId, EconomyGraphCityV7>,
): number {
  return spatialPlacementSupportV7(graph, at, improvement, cityById)
    .placementCount;
}

function spatialPlacementSupportV7(
  graph: EconomyGraphV7,
  at: CoordV7,
  improvement: ImprovementIdV7,
  cityById: ReadonlyMap<CityId, EconomyGraphCityV7>,
): SpatialPlacementSupportV7 {
  const center = tileAtV7(graph.board, at);
  const city =
    center?.territoryCityId === null || center?.territoryCityId === undefined
      ? undefined
      : cityById.get(center.territoryCityId);
  if (center === undefined || city === undefined)
    return {
      contributingTiles: [],
      distinctTypes: [],
      distinctFamilies: [],
      placementCount: 0,
    };
  if (
    improvement === "WINDMILL" ||
    improvement === "SAWMILL" ||
    improvement === "FORGE"
  ) {
    const type =
      improvement === "WINDMILL"
        ? "FARM"
        : improvement === "SAWMILL"
          ? "LUMBER_CAMP"
          : "MINE";
    // The economy rejig (`pulp_wars-w49.16`, 7r54): a mill counts every
    // contributor of its owner next to it, whichever of the owner's cities'
    // land it stands on, and one contributor counts for every such mill.
    const contributors = friendlyAdjacent(
      graph,
      at,
      city.ownerId,
      type === "FARM" ? ["FARM", "FISHING_HOLE", "ICE_FORTRESS"] : [type],
      cityById,
    );
    return {
      contributingTiles: contributors,
      distinctTypes: contributors.length === 0 ? [] : [type],
      distinctFamilies: [],
      placementCount: contributors.length,
    };
  }
  if (improvement === "WORKSHOP") {
    // The economy rejig (7r54): a Workshop counts the kinds on any of its
    // owner's cities' land (its own city's only before).
    const contributors = friendlyAdjacent(
      graph,
      at,
      city.ownerId,
      CONTRIBUTORS,
      cityById,
    );
    const types = orderedTypes(contributors, BASIC);
    return {
      contributingTiles: contributors,
      distinctTypes: types,
      distinctFamilies: [],
      placementCount: types.length,
    };
  }
  if (improvement === "MARKET") {
    // `pulp_wars-9c3n` (7r151): like the mills, a Market counts every
    // contributor of its owner next to it, whichever of the owner's cities'
    // land either stands on, and one contributor counts for every Market
    // next to it (tuning 1's "one Market per contributor", `7r46` to
    // `7r150`, is gone).
    const contributors = friendlyAdjacent(
      graph,
      at,
      city.ownerId,
      [...CONTRIBUTORS, ...PROCESSORS],
      cityById,
    );
    const families = ECONOMIC_FAMILY_ORDER_V7.filter((family) =>
      contributors.some((tile) => familyFor(tile.improvement) === family),
    );
    return {
      contributingTiles: contributors,
      distinctTypes: orderedTypes(contributors, [...BASIC, ...PROCESSORS]),
      distinctFamilies: families,
      placementCount: families.length,
    };
  }
  return {
    contributingTiles: [],
    distinctTypes: [],
    distinctFamilies: [],
    placementCount: 0,
  };
}

export function capitalConnectedRoadKeysV7(
  graph: EconomyGraphV7,
  playerId: PlayerId,
): ReadonlySet<string> {
  const index = economyGraphIndexV7(graph);
  const cached = index.roadKeysByOwner.get(playerId);
  if (cached !== undefined) return cached;
  const roadKeys = new Set(
    graph.board.tiles
      .filter(
        (tile) => tile.road && tileOwner(tile, index.cityById) === playerId,
      )
      .map((tile) => key(tile.at)),
  );
  const capitals = graph.cities.filter(
    (city) => city.ownerId === playerId && city.isCapital,
  );
  for (const city of graph.cities)
    if (
      city.ownerId === playerId &&
      tileAtV7(graph.board, city.at) !== undefined
    )
      roadKeys.add(key(city.at));
  const connected = new Set<string>();
  const queue: CoordV7[] = capitals.map((capital) => capital.at);
  for (let queueIndex = 0; queueIndex < queue.length; queueIndex += 1) {
    const at = queue[queueIndex];
    if (at === undefined || !roadKeys.has(key(at)) || connected.has(key(at)))
      continue;
    connected.add(key(at));
    for (const [dx, dy] of ROAD_NEIGHBORS) {
      const next = { x: at.x + dx, y: at.y + dy };
      if (roadKeys.has(key(next)) && !connected.has(key(next)))
        queue.push(next);
    }
  }
  index.roadKeysByOwner.set(playerId, connected);
  return connected;
}

export function isCapitalConnectedRoadV7(
  graph: EconomyGraphV7,
  at: CoordV7,
  playerId: PlayerId,
): boolean {
  return capitalConnectedRoadKeysV7(graph, playerId).has(key(at));
}

function friendlyAdjacent<T extends ImprovementIdV7>(
  graph: EconomyGraphV7,
  at: CoordV7,
  ownerId: PlayerId,
  allowed: readonly T[],
  cityById: ReadonlyMap<CityId, EconomyGraphCityV7>,
): readonly EconomyGraphTileV7[] {
  return adjacentTilesV7(graph.board, at).filter(
    (tile) =>
      tile.improvement !== null &&
      allowed.includes(tile.improvement as T) &&
      tileOwner(tile, cityById) === ownerId,
  );
}
function orderedTypes<T extends ImprovementIdV7>(
  tiles: readonly EconomyGraphTileV7[],
  order: readonly T[],
): readonly T[] {
  return order.filter((type) =>
    tiles.some((tile) => basicTypeOfV7(tile.improvement) === type),
  );
}
function familyFor(value: ImprovementIdV7 | null): EconomicFamilyV7 | null {
  if (
    value === "FARM" ||
    value === "FISHING_HOLE" ||
    value === "ICE_FORTRESS" ||
    value === "WINDMILL"
  )
    return "AGRICULTURE";
  if (value === "LUMBER_CAMP" || value === "SAWMILL") return "TIMBER";
  if (value === "MINE" || value === "FORGE") return "METAL";
  return null;
}
function tileOwner(
  tile: EconomyGraphTileV7,
  cityById: ReadonlyMap<CityId, EconomyGraphCityV7>,
): PlayerId | null {
  return tile.territoryCityId === null
    ? null
    : (cityById.get(tile.territoryCityId)?.ownerId ?? null);
}
type EconomyBoardV7<T extends EconomyGraphTileV7 = EconomyGraphTileV7> = {
  readonly width: number;
  readonly height: number;
  readonly tiles: readonly T[];
};

export function adjacentTilesV7<T extends EconomyGraphTileV7>(
  board: EconomyBoardV7<T>,
  at: CoordV7,
): readonly T[] {
  // Row by row, so already in the order of `compareCoords`.
  const values: T[] = [];
  const { width, height, tiles } = board;
  for (let y = at.y - 1; y <= at.y + 1; y += 1) {
    if (y < 0 || y >= height) continue;
    for (let x = at.x - 1; x <= at.x + 1; x += 1) {
      if (x < 0 || x >= width || (x === at.x && y === at.y)) continue;
      const tile = tiles[y * width + x];
      if (tile !== undefined && tile.at.x === x && tile.at.y === y)
        values.push(tile);
    }
  }
  return values;
}
/**
 * The text key of a tile, `y,x`. The AI and the public queries look tiles up
 * by it hundreds of thousands of times a decision, so the keys of every board
 * size are made once: a `Map` or `Set` then compares one known string object
 * and need not join, hash, and compare a new one each time.
 */
const TILE_KEY_SIDE_V7 = 64;
const TILE_KEYS_V7: readonly string[] = Array.from(
  { length: TILE_KEY_SIDE_V7 * TILE_KEY_SIDE_V7 },
  (_, index) =>
    `${Math.floor(index / TILE_KEY_SIDE_V7)},${index % TILE_KEY_SIDE_V7}`,
);

export function tileKeyV7(at: {
  readonly x: number;
  readonly y: number;
}): string {
  const { x, y } = at;
  return (
    (x >= 0 && x < TILE_KEY_SIDE_V7 && y >= 0 && y < TILE_KEY_SIDE_V7
      ? TILE_KEYS_V7[y * TILE_KEY_SIDE_V7 + x]
      : undefined) ?? `${y},${x}`
  );
}
export function tileAtV7<T extends EconomyGraphTileV7>(
  board: EconomyBoardV7<T>,
  at: CoordV7,
): T | undefined {
  if (at.x < 0 || at.y < 0 || at.x >= board.width || at.y >= board.height)
    return undefined;
  const tile = board.tiles[at.y * board.width + at.x];
  return tile?.at.x === at.x && tile.at.y === at.y ? tile : undefined;
}
function fixed(
  population: number,
  at: CoordV7,
  improvement: ImprovementIdV7,
): SpatialContributionV7 {
  return result({
    population,
    contributingTiles: [at],
    distinctTypes: [improvement],
    placementCount: 1,
  });
}
function result(input: Partial<SpatialContributionV7>): SpatialContributionV7 {
  return {
    population: input.population ?? 0,
    marketIncome: input.marketIncome ?? 0,
    capacity: input.capacity ?? 0,
    contributingTiles: [...(input.contributingTiles ?? [])].sort(compareCoords),
    distinctTypes: input.distinctTypes ?? [],
    distinctFamilies: input.distinctFamilies ?? [],
    oppositePairAxes: input.oppositePairAxes ?? [],
    capitalRoadConnected: input.capitalRoadConnected ?? false,
    placementCount: input.placementCount ?? 0,
  };
}
const CARDINAL = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
] as const;
const key = tileKeyV7;
const compareCoords = (left: CoordV7, right: CoordV7): number =>
  left.y - right.y || left.x - right.x;

const ROAD_NEIGHBORS = [
  ...CARDINAL,
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1],
] as const;
