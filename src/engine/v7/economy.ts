import type { CityId, PlayerId } from "../model/ids";
import {
  LAND_TRADE_INCOME_COINS_V7,
  MONUMENT_POPULATION_V7,
  cityRewardCandidatesV7,
  cityUnitCapacityForV7,
  dockPopulationV7,
  holePopulationV7,
  isFishingHoleImprovementV7,
  isIceAtV7,
  unitCapacitySlotsV7,
  technologyCapabilitiesV7,
  unitRoleMechanicsV7,
  cityBarracksV7,
  cityEconomicMiracleIncomeV7,
} from "../rules/ruleset-v7";
import { hasAcceptedStateCertificateV7 } from "./accepted-state-certificate";
import {
  resolveFountainHealingV7,
  resolveGoldClaimPayoutV7,
} from "./curiosities";
import type { DomainEventV7 } from "./events";
import { missionDefinitionV7 } from "./missions/index";
import { WINDMILL_HEAL_V7, windmillHealsUnitV7 } from "./recovery";
import { spatialContributionAtV7, tileKeyV7 } from "./spatial-economy";
import { allOwnedUnitsV7, type UnitListsV7 } from "./units";
import {
  cityOfferedPopulationV7,
  isAfloatFormV7,
  isHumanPlayerIdV7,
  isNeutralOwnerV7,
  type MatchSetupV7,
  type CityStateV7,
  type GameStateV7,
  type PlayerStateV7,
  type PopulationContributionV7,
  type RewardIdV7,
} from "./types";

export function isActivePortV7(
  state: Pick<
    GameStateV7,
    "board" | "cities" | "units" | "setup" | "humanPlayerId" | "ice"
  >,
  at: { readonly x: number; readonly y: number },
  ownerId: PlayerId,
): boolean {
  const tile = state.board.tiles[at.y * state.board.width + at.x];
  if (
    tile?.at.x !== at.x ||
    tile.at.y !== at.y ||
    (tile.improvement !== "PORT" && tile.improvement !== "SHIPYARD")
  )
    return false;
  const city = state.cities.find(
    (candidate) => candidate.id === tile.territoryCityId,
  );
  if (city?.ownerId !== ownerId) return false;
  // A dock is blockaded by a hostile unit afloat on it. Never an Egg
  // (revision 19). A dock iced over (`pulp_wars-jjzz`, 7r141) holds no unit
  // afloat, so it is never blockaded; it is shut instead
  // (`isDockShutV7`), which keeps its population.
  return !state.units.some(
    (unit) =>
      unit.hp > 0 &&
      unit.at.x === at.x &&
      unit.at.y === at.y &&
      unit.ownerId !== ownerId &&
      arePlayersHostileV7(state, unit.ownerId, ownerId) &&
      isAfloatFormV7(unit.form),
  );
}

/**
 * Freezes ice docks (`pulp_wars-jjzz`, 7r141; the user, 2026-11-16: "I want
 * the freezing effect to freeze water tiles even if they have a port on
 * them"): whether the Port or Shipyard on `at` is iced over. Such a dock is
 * **shut**: no ship is trained there, no unit embarks there, and it is no
 * node of its owner's connection network (no sea link ends there). It
 * keeps the population it gives, and works again once the ice is cracked.
 */
export function isDockShutV7(
  state: Pick<GameStateV7, "board" | "ice">,
  at: { readonly x: number; readonly y: number },
): boolean {
  if (state.ice.length === 0) return false;
  const tile = state.board.tiles[at.y * state.board.width + at.x];
  return (
    tile?.at.x === at.x &&
    tile.at.y === at.y &&
    (tile.improvement === "PORT" || tile.improvement === "SHIPYARD") &&
    isIceAtV7(state, at)
  );
}

/**
 * Freezes ice docks (`pulp_wars-jjzz`, 7r141): an active dock of `ownerId`
 * ({@link isActivePortV7}) that is not shut by ice ({@link isDockShutV7}):
 * a node of the owner's connection network and a sea-link endpoint.
 */
export function isOpenPortV7(
  state: Pick<
    GameStateV7,
    "board" | "cities" | "units" | "setup" | "humanPlayerId" | "ice"
  >,
  at: { readonly x: number; readonly y: number },
  ownerId: PlayerId,
): boolean {
  return isActivePortV7(state, at, ownerId) && !isDockShutV7(state, at);
}

/**
 * The Ice Folk sea beasts (`pulp_wars-lf1r`, 7r142): whether `ownerId` may
 * train a unit afloat on `at` (the tile rule of `TRAIN_NAVAL`): an open
 * dock of its own ({@link isOpenPortV7}: active and not shut by ice), and
 * for an Ice Folk seat also an active own Fishing Hole or Ice Fortress
 * ({@link isActiveFishingHoleV7}), the Ice Folk dock.
 */
export function isNavalTrainingTileV7(
  state: Pick<
    GameStateV7,
    "board" | "cities" | "players" | "units" | "setup" | "humanPlayerId" | "ice"
  >,
  at: { readonly x: number; readonly y: number },
  ownerId: PlayerId,
): boolean {
  return (
    isOpenPortV7(state, at, ownerId) ||
    isActiveFishingHoleV7(state, at, ownerId)
  );
}

/**
 * Fishing Hole links (`pulp_wars-vg5l`, 7r127): the Ice Folk build no dock,
 * so a Fishing Hole of an Ice Folk seat is the seat's dock for the
 * connection network (section 9.5). Another faction's seat that holds a
 * Fishing Hole (a captured one) gets no node from it.
 */
export function fishingHolesLinkV7(faction: PlayerStateV7["faction"]): boolean {
  return faction === "ICE_FOLK";
}

/**
 * Sea routes over ice only (`pulp_wars-dy2b`, 7r138; the user, 2026-11-08:
 * "trade routes over water should only go over ice. if there is no ice
 * connection there is no route"): whether a seat of `faction` links its
 * sea-link endpoints only along its own ice (the Ice Folk), with no length
 * limit, instead of through at most five steps of water (every other
 * faction, unchanged).
 */
export function seaLinksOverOwnIceV7(
  faction: PlayerStateV7["faction"],
): boolean {
  return faction === "ICE_FOLK";
}

/**
 * Sea routes over ice only (`pulp_wars-dy2b`, 7r138): the pairs of
 * `endpoints` (indexes into it, the lower first, in index order) that an
 * eight-way chain of tiles, every one of them `ownIce`, joins, the two
 * endpoints themselves excepted: an endpoint on open water (a captured
 * dock) links through the ice beside it, and two endpoints side by side
 * link directly. There is no length limit. Endpoints of one city are
 * paired too; the caller skips them. Units on the chain never matter. A
 * pure board function, shared by the engine (`seaLinksV7`), the view's
 * `naval.seaRoutes`, the public economic preview and the Normal AI.
 */
export function ownIceChainPairsV7(
  width: number,
  height: number,
  ownIce: ReadonlySet<number>,
  endpoints: readonly { readonly x: number; readonly y: number }[],
): readonly (readonly [number, number])[] {
  // The eight-way components of the own ice.
  const component = new Map<number, number>();
  let components = 0;
  for (const start of ownIce) {
    if (component.has(start)) continue;
    const label = components;
    components += 1;
    component.set(start, label);
    const queue = [start];
    for (let cursor = 0; cursor < queue.length; cursor += 1) {
      const index = queue[cursor] as number;
      const x = index % width;
      const y = (index - x) / width;
      for (let dy = -1; dy <= 1; dy += 1)
        for (let dx = -1; dx <= 1; dx += 1) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
          const near = ny * width + nx;
          if (!ownIce.has(near) || component.has(near)) continue;
          component.set(near, label);
          queue.push(near);
        }
    }
  }
  // The components each endpoint touches: its own tile's and its eight
  // neighbours'.
  const touched = endpoints.map((at) => {
    const labels = new Set<number>();
    for (let dy = -1; dy <= 1; dy += 1)
      for (let dx = -1; dx <= 1; dx += 1) {
        const nx = at.x + dx;
        const ny = at.y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const label = component.get(ny * width + nx);
        if (label !== undefined) labels.add(label);
      }
    return labels;
  });
  const pairs: (readonly [number, number])[] = [];
  for (let left = 0; left < endpoints.length; left += 1)
    for (let right = left + 1; right < endpoints.length; right += 1) {
      const a = endpoints[left];
      const b = endpoints[right];
      if (a === undefined || b === undefined) continue;
      const adjacent = Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y)) <= 1;
      const leftLabels = touched[left] ?? new Set<number>();
      if (
        adjacent ||
        [...(touched[right] ?? [])].some((label) => leftLabels.has(label))
      )
        pairs.push([left, right]);
    }
  return pairs;
}

/**
 * Sea routes over ice only (`pulp_wars-dy2b`, 7r138): the shortest chain
 * of `ownIce` tiles from the endpoint `from` to the endpoint `to`, both
 * ends included (the first eight-way step in board order breaks ties), or
 * null when no chain joins them ({@link ownIceChainPairsV7}).
 */
export function ownIceChainPathV7(
  width: number,
  height: number,
  ownIce: ReadonlySet<number>,
  from: { readonly x: number; readonly y: number },
  to: { readonly x: number; readonly y: number },
): readonly { readonly x: number; readonly y: number }[] | null {
  const start = from.y * width + from.x;
  const finish = to.y * width + to.x;
  const prior = new Map<number, number>([[start, -1]]);
  const queue = [start];
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const index = queue[cursor] as number;
    const x = index % width;
    const y = (index - x) / width;
    for (let dy = -1; dy <= 1; dy += 1)
      for (let dx = -1; dx <= 1; dx += 1) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const near = ny * width + nx;
        if (prior.has(near)) continue;
        if (near === finish) {
          prior.set(near, index);
          const path: { x: number; y: number }[] = [];
          for (let step = near; step !== -1; step = prior.get(step) ?? -1)
            path.push({ x: step % width, y: Math.floor(step / width) });
          return path.reverse();
        }
        if (!ownIce.has(near)) continue;
        prior.set(near, index);
        queue.push(near);
      }
  }
  return null;
}

/**
 * Fishing Hole links (`pulp_wars-vg5l`, 7r127): whether the Fishing Hole on
 * `at` is an **active** node of `ownerId`'s connection network: the tile is
 * a Fishing Hole in the territory of a city `ownerId` owns, `ownerId` is an
 * Ice Folk seat ({@link fishingHolesLinkV7}), and no living hostile unit
 * stands on it (a Frozen one included), as a blockade breaks a dock.
 */
export function isActiveFishingHoleV7(
  state: Pick<
    GameStateV7,
    "board" | "cities" | "players" | "units" | "setup" | "humanPlayerId"
  >,
  at: { readonly x: number; readonly y: number },
  ownerId: PlayerId,
): boolean {
  const tile = state.board.tiles[at.y * state.board.width + at.x];
  if (
    tile?.at.x !== at.x ||
    tile.at.y !== at.y ||
    // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): an Ice Fortress
    // is a Fishing Hole here.
    !isFishingHoleImprovementV7(tile.improvement)
  )
    return false;
  const owner = state.players.find((player) => player.id === ownerId);
  if (owner === undefined || !fishingHolesLinkV7(owner.faction)) return false;
  const city = state.cities.find(
    (candidate) => candidate.id === tile.territoryCityId,
  );
  return (
    city?.ownerId === ownerId && !isTileEnemyOccupiedV7(state, ownerId, at)
  );
}

/**
 * The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 5.4): the
 * Harbours population of the docks of `ownerId`: its `harbourPopulation`
 * capability, read through its own tree (never a raw technology test).
 */
export function harbourPopulationForV7(
  players: readonly Pick<PlayerStateV7, "id" | "faction" | "researchedTechs">[],
  ownerId: PlayerId,
): number {
  const owner = players.find((player) => player.id === ownerId);
  return owner === undefined
    ? 0
    : technologyCapabilitiesV7(owner.researchedTechs, owner.faction)
        .harbourPopulation;
}

/**
 * The naval branch rebuilt (`pulp_wars-tzk6`, 7r137,
 * docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.4): whether
 * `ownerId` has Under the Ice (its Fishing Holes and Ice Fortresses give
 * `UNDER_THE_ICE_POPULATION_V7` more), read through its own tree.
 */
export function underTheIceForV7(
  players: readonly Pick<PlayerStateV7, "id" | "faction" | "researchedTechs">[],
  ownerId: PlayerId,
): boolean {
  const owner = players.find((player) => player.id === ownerId);
  return (
    owner !== undefined &&
    technologyCapabilitiesV7(owner.researchedTechs, owner.faction).underTheIce
  );
}

export interface CityGrowthResultV7 {
  readonly city: CityStateV7;
  readonly reachedLevels: readonly number[];
}
export interface CityEconomyChangeV7 {
  readonly cityId: CityId;
  readonly before: CityStateV7;
  readonly after: CityStateV7;
  readonly marketBefore: number;
  readonly marketAfter: number;
  readonly reachedLevels: readonly number[];
}
export interface LiveEconomyResultV7 {
  readonly cities: readonly CityStateV7[];
  readonly populationContributions: readonly PopulationContributionV7[];
  readonly changes: readonly CityEconomyChangeV7[];
}

export function growthSpentV7(level: number): number {
  if (!Number.isSafeInteger(level) || level < 1)
    throw new RangeError("INTEGER_OVERFLOW");
  const result = (BigInt(level) * BigInt(level + 1)) / 2n - 1n;
  if (result > BigInt(Number.MAX_SAFE_INTEGER))
    throw new RangeError("INTEGER_OVERFLOW");
  return Number(result);
}

export function cityUnitCapacityV7(
  state: Pick<GameStateV7, "board" | "players">,
  city: Pick<CityStateV7, "id" | "level" | "ownerId"> &
    Partial<Pick<CityStateV7, "rewards">>,
): number {
  const owner = state.players.find((player) => player.id === city.ownerId);
  // Revision 17 Warrens: the current owner's faction bonus (Goblins +1).
  const result =
    owner === undefined
      ? city.level + 1 + cityBarracksV7(city)
      : cityUnitCapacityForV7(
          city.level,
          owner.researchedTechs,
          owner.faction,
          cityBarracksV7(city),
        );
  if (!Number.isSafeInteger(result)) throw new RangeError("INTEGER_OVERFLOW");
  return result;
}

/**
 * Revision 19 section 5.1: the used capacity slots of a city: the sum of the
 * slots of every unit homed to it, Eggs included, each resolved through its
 * owner's registration. Every role of a Human, Undead, or Goblin seat uses
 * one slot, so there the sum equals the unit count. The Dwarf revision
 * (section 5.5): a burrowed unit keeps its slot (an all-units reader).
 */
export function assignedUnitCountV7(
  state: Pick<GameStateV7, "units" | "players" | "mindControlled"> &
    Partial<Pick<UnitListsV7<GameStateV7["units"][number]>, "burrowed">> &
    Partial<Pick<GameStateV7, "giants">>,
  cityId: CityId,
): number {
  let used = 0;
  for (const unit of allOwnedUnitsV7(state))
    if (unit.hp > 0 && unit.homeCityId === cityId)
      used += unitCapacitySlotsV7(state, unit);
  // The giants' signatures (RULESET_7_GIANTS.md section 6.2): a held victim
  // still counts for its home city's unit limit (and for nothing else).
  for (const entry of state.giants?.swallowed ?? [])
    if (entry.unit.hp > 0 && entry.unit.homeCityId === cityId)
      used += unitCapacitySlotsV7(state, entry.unit);
  return used;
}

/**
 * The rewards a city is offered for a reached level, in reward-ID order.
 *
 * The reward ladder rework (`pulp_wars-zypi`), for every faction: level 2
 * Stockpile (4 Coins) or Militia; level 3 Scouts (`SURVEY`: the radius-3
 * reveal and the faction's free `RAIDER`-role unit) or Walls; level 4
 * Boom (+3 permanent population) or the Economic Miracle (+1 income Coin
 * a turn); level `REWARD_UNIT_LEVEL_V7` (5) and every later level the
 * faction's giant (`JUGGERNAUT`) or the Treasury (10 Coins), with no
 * once-per-city limit. Barracks and `TREASURY_6` are no longer offered.
 * (Before: level 2 Survey or Stockpile, 3 Walls or Militia, 4 Boom,
 * `TREASURY_6`, or Barracks, 5+ the Treasury or Barracks and the giant
 * once per city.)
 */
export function rewardCandidatesForLevelV7(
  level: number,
): readonly RewardIdV7[] {
  const candidates = cityRewardCandidatesV7(level);
  if (candidates === null) throw new RangeError("INVALID_REWARD_LEVEL");
  return candidates as readonly RewardIdV7[];
}

export function resolveCityGrowthV7(
  city: CityStateV7,
  permanentPopulation: number,
  economicPopulation: number,
): CityGrowthResultV7 {
  if (
    !Number.isSafeInteger(permanentPopulation) ||
    permanentPopulation < 0 ||
    !Number.isSafeInteger(economicPopulation) ||
    economicPopulation < 0
  )
    throw new RangeError("INTEGER_OVERFLOW");
  // The Cultists (docs/product/RULESET_7_CULTISTS.md section 5.3): what
  // the city gave up in Offerings is gone from its population for good.
  const total =
    permanentPopulation + economicPopulation - cityOfferedPopulationV7(city);
  if (!Number.isSafeInteger(total)) throw new RangeError("INTEGER_OVERFLOW");
  let level = city.level;
  let spent = growthSpentV7(level);
  const reachedLevels: number[] = [];
  while (total - spent >= level + 1) {
    level += 1;
    if (!Number.isSafeInteger(level)) throw new RangeError("INTEGER_OVERFLOW");
    spent = growthSpentV7(level);
    reachedLevels.push(level);
  }
  const population = total - spent;
  if (!Number.isSafeInteger(population))
    throw new RangeError("INTEGER_OVERFLOW");
  return {
    city: {
      ...city,
      level,
      permanentPopulation,
      economicPopulation,
      population,
    },
    reachedLevels,
  };
}

export function arePlayersAlliedV7(
  state: Pick<GameStateV7, "setup" | "humanPlayerId">,
  left: PlayerId,
  right: PlayerId,
): boolean {
  return cooperativeAlliesV7(state.setup, state.humanPlayerId, left, right);
}

/**
 * THE Cooperative alliance rule (current rules section 3), shared by the
 * canonical relationship helpers and every public copy (movement, queries,
 * the Normal AI): two different seats are allies exactly in a Cooperative
 * match when neither is the human (nor a human seat of an online match's
 * `humanSeats`, `pulp_wars-eqc6.1`). Map curiosities (section 8.1): the
 * neutral owner is never allied to anyone, in either mode.
 *
 * Mission teams (`pulp_wars-v642.1`, `pulp-wars-poc-7r82`;
 * docs/product/CAMPAIGN.md section 10.2): in a match whose mission names
 * `teams`, two different seats are allies exactly when their team numbers
 * are equal, whatever the mode and whichever is the human. The first
 * argument is the setup (the mode alone still means a match without teams).
 */
export function cooperativeAlliesV7(
  setup:
    | MatchSetupV7["aiMode"]
    | Pick<MatchSetupV7, "aiMode" | "mission" | "humanSeats">,
  humanPlayerId: number,
  left: number,
  right: number,
): boolean {
  if (
    left === right ||
    isNeutralOwnerV7(left as PlayerId) ||
    isNeutralOwnerV7(right as PlayerId)
  )
    return false;
  if (typeof setup !== "string" && setup.mission !== undefined) {
    const teams = missionTeamsV7(setup.mission);
    // A seat's player ID is its seat number plus 1.
    if (teams !== null) return teams[left - 1] === teams[right - 1];
  }
  return (
    (typeof setup === "string" ? setup : setup.aiMode) === "COOPERATIVE" &&
    left !== humanPlayerId &&
    right !== humanPlayerId &&
    // Online multiplayer (`pulp_wars-eqc6.1`): no human seat is an ally.
    (typeof setup === "string" ||
      (!isHumanPlayerIdV7(setup, left) && !isHumanPlayerIdV7(setup, right)))
  );
}

/**
 * Cooperative sharing (`pulp_wars-vfb0`, `pulp-wars-poc-7r150`; current
 * rules section 3): a match whose allies share exploration and sight and
 * may cross each other's territory. Exactly a Cooperative match whose
 * mission (if any) names no `teams`; a mission with teams keeps the closed
 * alliance (its campaigns are tuned for it), and Rival has no allies.
 */
export function cooperativeSharingMatchV7(
  setup:
    | MatchSetupV7["aiMode"]
    | Pick<MatchSetupV7, "aiMode" | "mission" | "humanSeats">,
): boolean {
  if (typeof setup === "string") return setup === "COOPERATIVE";
  if (setup.mission !== undefined && missionTeamsV7(setup.mission) !== null)
    return false;
  return setup.aiMode === "COOPERATIVE";
}

/**
 * Whether `left` and `right` share exploration and sight: different seats
 * allied by the Cooperative rule in a sharing match (both AI seats; the
 * human never shares).
 */
export function sharesExplorationV7(
  setup:
    | MatchSetupV7["aiMode"]
    | Pick<MatchSetupV7, "aiMode" | "mission" | "humanSeats">,
  humanPlayerId: number,
  left: number,
  right: number,
): boolean {
  return (
    cooperativeSharingMatchV7(setup) &&
    cooperativeAlliesV7(setup, humanPlayerId, left, right)
  );
}

/**
 * THE allied-territory rule for every unit that enters, lands on, or is
 * placed or displaced onto a tile (Move, landing, Beam Down, the Tractor
 * Beam, Push and the other displacements, Toss, Break Off, Re-bake, tunnel,
 * reward and treasure placement): whether the tile of `territoryOwner`'s
 * territory is closed to a unit of `mover`. Allied territory is closed in a
 * match with mission teams; in a sharing match (`cooperativeSharingMatchV7`)
 * only an ally's settlement center is (`center`: the tile holds a site), so
 * a unit never stands on an ally's city. Own and hostile territory are
 * never closed by this rule.
 */
export function alliedTerritoryClosedV7(
  setup:
    | MatchSetupV7["aiMode"]
    | Pick<MatchSetupV7, "aiMode" | "mission" | "humanSeats">,
  humanPlayerId: number,
  mover: number,
  territoryOwner: number,
  center: boolean,
): boolean {
  return (
    cooperativeAlliesV7(setup, humanPlayerId, mover, territoryOwner) &&
    (center || !cooperativeSharingMatchV7(setup))
  );
}

/**
 * `alliedTerritoryClosedV7` for a board tile of the canonical state: the
 * tile lies in the territory of a city whose owner is allied to `mover`,
 * and that territory is closed to `mover`'s units.
 */
export function alliedTileClosedV7(
  state: Pick<GameStateV7, "setup" | "humanPlayerId" | "cities">,
  mover: PlayerId,
  tile: {
    readonly territoryCityId: CityId | null;
    readonly site: unknown;
  },
): boolean {
  if (tile.territoryCityId === null) return false;
  const owner = state.cities.find(
    (city) => city.id === tile.territoryCityId,
  )?.ownerId;
  return (
    owner !== undefined &&
    alliedTerritoryClosedV7(
      state.setup,
      state.humanPlayerId,
      mover,
      owner,
      tile.site !== null,
    )
  );
}

const MISSION_TEAMS_BY_REF_V7 = new WeakMap<object, readonly number[] | null>();
/** The teams of a setup's mission, or null (no teams: the mode rule). */
function missionTeamsV7(
  ref: NonNullable<MatchSetupV7["mission"]>,
): readonly number[] | null {
  const cached = MISSION_TEAMS_BY_REF_V7.get(ref);
  if (cached !== undefined) return cached;
  const teams = missionDefinitionV7(ref)?.teams ?? null;
  MISSION_TEAMS_BY_REF_V7.set(ref, teams);
  return teams;
}
export function arePlayersHostileV7(
  state: Pick<GameStateV7, "setup" | "humanPlayerId">,
  left: PlayerId,
  right: PlayerId,
): boolean {
  return left !== right && !arePlayersAlliedV7(state, left, right);
}
export function isCityBesiegedV7(
  state: Pick<GameStateV7, "cities" | "units" | "setup" | "humanPlayerId">,
  city: CityStateV7,
): boolean {
  return state.units.some(
    (unit) =>
      unit.hp > 0 &&
      unit.at.x === city.at.x &&
      unit.at.y === city.at.y &&
      // The Cultists (RULESET_7_CULTISTS.md section 6.4): a neutral unit
      // never besieges (a daemon Unbound while it stood on a center).
      !isNeutralOwnerV7(unit.ownerId) &&
      arePlayersHostileV7(state, unit.ownerId, city.ownerId),
  );
}

/**
 * Siege rules (`pulp_wars-0pgd`, `pulp-wars-poc-7r80`; RULESET_7_CURRENT.md
 * section 8.1): whether a unit hostile to `playerId` stands on `at`. No tile
 * command but Blast Mountain (a building, a Monument, a Port, a Road, a
 * resource or Forest action, Redevelop) targets such a tile, in a besieged
 * city or not. A neutral unit counts (it is hostile to every player); an
 * ally's unit does not.
 */
export function isTileEnemyOccupiedV7(
  state: Pick<GameStateV7, "units" | "setup" | "humanPlayerId">,
  playerId: PlayerId,
  at: { readonly x: number; readonly y: number },
): boolean {
  return state.units.some(
    (unit) =>
      unit.hp > 0 &&
      unit.at.x === at.x &&
      unit.at.y === at.y &&
      arePlayersHostileV7(state, unit.ownerId, playerId),
  );
}

/**
 * Revision 16 (economy deflation): the level term of city income is capped at
 * 4 (revision 14 E2 capped it at 5); levels 5+ still grant rewards, capacity,
 * and Juggernauts.
 */
export const CITY_LEVEL_INCOME_CAP_V7 = 4;

/** The level term of a city's income. */
export function cityLevelIncomeV7(level: number): number {
  return Math.min(level, CITY_LEVEL_INCOME_CAP_V7);
}

/**
 * Revision 16 (economy deflation): one Market pays at most 3 Coins (revision
 * 14 E2: 4). Commerce does not double it (revision 14).
 */
export const MARKET_INCOME_CAP_V7 = 3;

/** One Market pays `min(3, 1 + distinct adjacent families)` Coins. */
export function marketCoinsV7(marketIncome: number): number {
  return Math.min(MARKET_INCOME_CAP_V7, marketIncome);
}

export function marketIncomeForCityV7(
  state: NetworkStateV7,
  city: CityStateV7,
): number {
  let total = 0;
  for (const tile of state.board.tiles)
    if (tile.territoryCityId === city.id && tile.improvement === "MARKET") {
      const evaluation = spatialContributionAtV7(state, tile.at, "MARKET");
      total += marketCoinsV7(evaluation.marketIncome);
      if (!Number.isSafeInteger(total))
        throw new RangeError("INTEGER_OVERFLOW");
    }
  return total;
}

/**
 * {@link marketIncomeForCityV7} for any number of cities of one state that
 * does not change while the reader is used (`pulp_wars-2yc.79`): the
 * Markets are grouped by territory once, in board order, so every city's
 * total sums the same Markets in the same order.
 */
export function marketIncomeReaderV7(
  state: NetworkStateV7,
): (city: Pick<CityStateV7, "id">) => number {
  let marketsByCity: Map<
    CityStateV7["id"] | null,
    GameStateV7["board"]["tiles"][number][]
  > | null = null;
  return (city) => {
    if (marketsByCity === null) {
      marketsByCity = new Map();
      for (const tile of state.board.tiles)
        if (tile.improvement === "MARKET") {
          const list = marketsByCity.get(tile.territoryCityId);
          if (list === undefined)
            marketsByCity.set(tile.territoryCityId, [tile]);
          else list.push(tile);
        }
    }
    let total = 0;
    for (const tile of marketsByCity.get(city.id) ?? []) {
      const evaluation = spatialContributionAtV7(state, tile.at, "MARKET");
      total += marketCoinsV7(evaluation.marketIncome);
      if (!Number.isSafeInteger(total))
        throw new RangeError("INTEGER_OVERFLOW");
    }
    return total;
  };
}

export function recomputeLiveEconomyV7(
  beforeState: GameStateV7,
  finalGraph: Pick<GameStateV7, "board" | "cities"> &
    Partial<Pick<GameStateV7, "units">>,
  contributions: readonly PopulationContributionV7[],
): LiveEconomyResultV7 {
  const graphState: GameStateV7 = {
    ...beforeState,
    board: finalGraph.board,
    cities: finalGraph.cities,
    units: finalGraph.units ?? beforeState.units,
  };
  const populationContributions = contributions.map((contribution) => {
    if (contribution.category === "PERMANENT") return contribution;
    const tile =
      finalGraph.board.tiles[
        contribution.source.at.y * finalGraph.board.width +
          contribution.source.at.x
      ];
    if (tile?.territoryCityId === null || tile?.territoryCityId === undefined)
      throw new RangeError("INVALID_STATE");
    if (contribution.source.kind === "MONUMENT") {
      if (tile.improvement !== "MONUMENT")
        throw new RangeError("INVALID_STATE");
      return {
        ...contribution,
        cityId: tile.territoryCityId,
        amount: MONUMENT_POPULATION_V7,
      };
    }
    if (
      contribution.source.kind !== "IMPROVEMENT" ||
      tile.at.x !== contribution.source.at.x ||
      tile.at.y !== contribution.source.at.y ||
      tile.improvement !== contribution.source.improvement ||
      tile.improvement === "MARKET" ||
      tile.improvement === "MONUMENT"
    )
      throw new RangeError("INVALID_STATE");
    const city = finalGraph.cities.find(
      (candidate) => candidate.id === tile.territoryCityId,
    );
    if (city === undefined) throw new RangeError("INVALID_STATE");
    return {
      ...contribution,
      cityId: tile.territoryCityId,
      amount:
        tile.improvement === "PORT" || tile.improvement === "SHIPYARD"
          ? isActivePortV7(
              {
                ...beforeState,
                board: finalGraph.board,
                cities: finalGraph.cities,
                units: finalGraph.units ?? beforeState.units,
              },
              tile.at,
              city.ownerId,
            )
            ? // The naval branch section 5.4: Harbours adds 1 to every
              // active dock of an owner with the capability.
              dockPopulationV7(
                tile.improvement,
                harbourPopulationForV7(beforeState.players, city.ownerId),
              )
            : 0
          : // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): a Fishing
            // Hole gives 1 and an Ice Fortress 2, each 1 more with Under
            // the Ice.
            tile.improvement === "FISHING_HOLE" ||
              tile.improvement === "ICE_FORTRESS"
            ? holePopulationV7(
                tile.improvement,
                underTheIceForV7(beforeState.players, city.ownerId),
              )
            : spatialContributionAtV7(finalGraph, tile.at, tile.improvement)
                .population,
    };
  });
  const changes: CityEconomyChangeV7[] = [];
  const cities: CityStateV7[] = [];
  const afterStateForMarkets = graphState;
  // `pulp_wars-2yc.79`: nothing below changes either state, so each owner's
  // network and each state's Markets are read once for every city.
  const roadPopulation = roadPopulationReaderV7(graphState);
  const marketsBefore = marketIncomeReaderV7(beforeState);
  const marketsAfter = marketIncomeReaderV7(afterStateForMarkets);
  for (const city of [...finalGraph.cities].sort((a, b) => a.id - b.id)) {
    let permanent = 0;
    let live = 0;
    for (const contribution of populationContributions)
      if (contribution.cityId === city.id) {
        if (contribution.category === "PERMANENT")
          permanent += contribution.amount;
        else live += contribution.amount;
        if (!Number.isSafeInteger(permanent) || !Number.isSafeInteger(live))
          throw new RangeError("INTEGER_OVERFLOW");
      }
    live += roadPopulation(city);
    if (!Number.isSafeInteger(live)) throw new RangeError("INTEGER_OVERFLOW");
    const growth = resolveCityGrowthV7(city, permanent, live);
    cities.push(growth.city);
    const before = beforeState.cities.find((item) => item.id === city.id);
    if (before === undefined) continue;
    const marketBefore = marketsBefore(before);
    const marketAfter = marketsAfter(growth.city);
    if (
      before.economicPopulation !== growth.city.economicPopulation ||
      before.population !== growth.city.population ||
      marketBefore !== marketAfter
    )
      changes.push({
        cityId: city.id,
        before,
        after: growth.city,
        marketBefore,
        marketAfter,
        reachedLevels: growth.reachedLevels,
      });
  }
  return { cities, populationContributions, changes };
}

/**
 * The Cultists (`pulp_wars-mch9.7`, docs/product/RULESET_7_CULTISTS.md
 * section 8.6): whether a Herald's Proclaim has Cowed the city: it pays no
 * income at its owner's Start Turn (like a besieged city) and has no city
 * action, until its owner's turn ends.
 */
export function cityIsCowedV7(
  state: {
    readonly cult?: {
      readonly cowed?: readonly { readonly cityId: CityId }[];
    };
  },
  cityId: CityId,
): boolean {
  const cowed = state.cult?.cowed;
  return (
    cowed !== undefined &&
    cowed.length > 0 &&
    cowed.some((entry) => entry.cityId === cityId)
  );
}

export function cityIncomeV7(state: GameStateV7, city: CityStateV7): number {
  if (isCityBesiegedV7(state, city)) return 0;
  // The Cultists (section 8.6): a Cowed city hides in its cellars.
  if (cityIsCowedV7(state, city.id)) return 0;
  const base =
    cityLevelIncomeV7(city.level) +
    (city.isCapital ? 1 : 0) +
    // `pulp_wars-zypi`: +1 for each Economic Miracle reward of the city.
    cityEconomicMiracleIncomeV7(city) +
    // Tuning 1 (7r46): Commerce pays 2 Coins per connected city.
    (landTradeCityIdsV7(state, city.ownerId).has(city.id)
      ? LAND_TRADE_INCOME_COINS_V7
      : 0);
  const result = Math.max(
    1,
    base + marketIncomeForCityV7(state, city) + Math.min(0, city.population),
  );
  if (!Number.isSafeInteger(result)) throw new RangeError("INTEGER_OVERFLOW");
  return result;
}

type NetworkStateV7 = Pick<
  GameStateV7,
  "board" | "cities" | "players" | "units" | "setup" | "humanPlayerId" | "ice"
>;
const SEA_TRADE_CACHE = new WeakMap<
  object,
  Map<PlayerId, ReadonlySet<CityId>>
>();
const COMBINED_NETWORK_CACHE = new WeakMap<
  object,
  Map<PlayerId, ReadonlySet<CityId>>
>();
/**
 * Tuning 3 (`pulp_wars-w49.3`): the owner's cities that a Road links to at
 * least one other city of the same owner (every city of a Road component
 * that holds two or more of them).
 */
const LAND_LINKED_CACHE = new WeakMap<
  object,
  Map<PlayerId, ReadonlySet<CityId>>
>();
/**
 * `pulp-wars-poc-7r76` (`pulp_wars-5ti.12`): one sea link of the owner's
 * connection network, between two active docks of different own cities
 * (or Fishing Holes of an Ice Folk seat, `pulp_wars-vg5l`).
 */
export interface SeaLinkV7 {
  readonly from: { readonly x: number; readonly y: number };
  readonly to: { readonly x: number; readonly y: number };
  readonly fromCityId: CityId;
  readonly toCityId: CityId;
}
const SEA_LINK_CACHE = new WeakMap<
  object,
  Map<PlayerId, readonly SeaLinkV7[]>
>();
/** Every node of the owner's network: usable Roads, city centers, docks. */
const NETWORK_NODE_CACHE = new WeakMap<
  object,
  Map<PlayerId, ReadonlyMap<string, number>>
>();
const COMBINED_ROAD_CACHE = new WeakMap<
  object,
  Map<PlayerId, ReadonlySet<string>>
>();
/**
 * The facts the cached network of an uncertified state was computed from
 * ({@link networkFactsV7}); `null` for a certified state, whose facts cannot
 * change.
 */
const NETWORK_CACHE_SIGNATURE = new WeakMap<
  object,
  Map<PlayerId, NetworkFactsV7 | null>
>();

const SEA_ROUTE_GEOMETRY_CACHE_LIMIT = 16;
interface SeaRouteGeometryV7 {
  readonly reachablePortIndexes: readonly (readonly number[])[];
}
const SEA_ROUTE_GEOMETRY_CACHE = new Map<string, SeaRouteGeometryV7>();
let seaRouteGeometryHits = 0;
let seaRouteGeometryMisses = 0;
let seaRouteGeometryBuilds = 0;
let seaRouteGeometrySkipped = 0;

export interface SeaRouteGeometryCacheDiagnosticsV7 {
  readonly capacity: number;
  readonly entries: number;
  readonly hits: number;
  readonly misses: number;
  readonly builds: number;
  readonly skipped: number;
}

/** Deterministic counters used by the checked-in geometry benchmark. */
export function seaRouteGeometryCacheDiagnosticsV7(): SeaRouteGeometryCacheDiagnosticsV7 {
  return {
    capacity: SEA_ROUTE_GEOMETRY_CACHE_LIMIT,
    entries: SEA_ROUTE_GEOMETRY_CACHE.size,
    hits: seaRouteGeometryHits,
    misses: seaRouteGeometryMisses,
    builds: seaRouteGeometryBuilds,
    skipped: seaRouteGeometrySkipped,
  };
}

/** Clears only derived geometry and its counters, never authoritative state. */
export function resetSeaRouteGeometryCacheV7(): void {
  SEA_ROUTE_GEOMETRY_CACHE.clear();
  seaRouteGeometryHits = 0;
  seaRouteGeometryMisses = 0;
  seaRouteGeometryBuilds = 0;
  seaRouteGeometrySkipped = 0;
}

export function combinedNetworkCityIdsV7(
  state: NetworkStateV7,
  playerId: PlayerId,
): ReadonlySet<CityId> {
  seaTradeCityIdsV7(state, playerId);
  return COMBINED_NETWORK_CACHE.get(state)?.get(playerId) ?? new Set<CityId>();
}

/** The capital-rooted connection network, independent from trade income. */
export function landConnectedCityIdsV7(
  state: NetworkStateV7,
  playerId: PlayerId,
): ReadonlySet<CityId> {
  seaTradeCityIdsV7(state, playerId);
  return COMBINED_NETWORK_CACHE.get(state)?.get(playerId) ?? new Set<CityId>();
}

export function roadPopulationForCityV7(
  state: NetworkStateV7,
  city: Pick<CityStateV7, "id" | "ownerId">,
): number {
  const player = state.players.find(
    (candidate) => candidate.id === city.ownerId,
  );
  if (player === undefined) return 0;
  return roadPopulationInNetworkV7(
    player,
    landConnectedCityIdsV7(state, city.ownerId),
    city,
  );
}

/**
 * {@link roadPopulationForCityV7} for any number of cities of one state that
 * does not change while the reader is used (`pulp_wars-2yc.79`): each
 * owner's connection network is looked up once.
 */
export function roadPopulationReaderV7(
  state: NetworkStateV7,
): (city: Pick<CityStateV7, "id" | "ownerId">) => number {
  const connectedByOwner = new Map<PlayerId, ReadonlySet<CityId>>();
  return (city) => {
    const player = state.players.find(
      (candidate) => candidate.id === city.ownerId,
    );
    if (player === undefined) return 0;
    let connected = connectedByOwner.get(city.ownerId);
    if (connected === undefined) {
      connected = landConnectedCityIdsV7(state, city.ownerId);
      connectedByOwner.set(city.ownerId, connected);
    }
    return roadPopulationInNetworkV7(player, connected, city);
  };
}

function roadPopulationInNetworkV7(
  player: Pick<GameStateV7["players"][number], "originalCapitalCityId">,
  connected: ReadonlySet<CityId>,
  city: Pick<CityStateV7, "id">,
): number {
  if (!connected.has(player.originalCapitalCityId)) return 0;
  const connectedOtherCities = [...connected].filter(
    (cityId) => cityId !== player.originalCapitalCityId,
  );
  return city.id === player.originalCapitalCityId
    ? connectedOtherCities.length
    : Number(connectedOtherCities.includes(city.id));
}

/**
 * Commerce-only income recipients from the Roads land graph. Tuning 3
 * (`pulp_wars-w49.3`): every city of the player that a Road links to at
 * least one other city of the player, the first capital included. (Before,
 * only the cities linked to the first capital, never the capital itself,
 * and none while it was lost.) Road population keeps its capital root
 * ({@link roadPopulationForCityV7}).
 */
export function landTradeCityIdsV7(
  state: NetworkStateV7,
  playerId: PlayerId,
): ReadonlySet<CityId> {
  seaTradeCityIdsV7(state, playerId);
  const player = state.players.find((candidate) => candidate.id === playerId);
  // Revision 17: land trade is the Commerce capability of the owner's tree
  // (Goblin Commerce grants Plunder instead).
  if (
    player === undefined ||
    technologyCapabilitiesV7(player.researchedTechs, player.faction)
      .landTradeIncomeCoins === 0
  )
    return new Set();
  return LAND_LINKED_CACHE.get(state)?.get(playerId) ?? new Set<CityId>();
}

export function combinedNetworkRoadKeysV7(
  state: NetworkStateV7,
  playerId: PlayerId,
): ReadonlySet<string> {
  seaTradeCityIdsV7(state, playerId);
  return COMBINED_ROAD_CACHE.get(state)?.get(playerId) ?? new Set<string>();
}

/**
 * The sea links that count in the owner's connection network: every pair
 * of active docks of two different own cities joined by at most five
 * eight-way steps of water the owner may sail (Shallow Water, and Deep
 * Water with Navigation), explored or not, in board order of their docks.
 * An active Fishing Hole of an Ice Folk seat is such an endpoint too
 * (`pulp_wars-vg5l`, 7r127), to another hole or to a dock. Sea routes over
 * ice only (`pulp_wars-dy2b`, 7r138): an Ice Folk seat's endpoints are
 * linked only by an unbroken eight-way chain of its own ice, of any length
 * ({@link ownIceChainPairsV7}); open water, another seat's ice or land
 * breaks it.
 */
export function seaLinksV7(
  state: NetworkStateV7,
  playerId: PlayerId,
): readonly SeaLinkV7[] {
  seaTradeCityIdsV7(state, playerId);
  return SEA_LINK_CACHE.get(state)?.get(playerId) ?? [];
}

/**
 * Every node of the owner's connection network, as `"y,x"` keys: usable
 * Road tiles (with Roads), every own city center, and every own active Port
 * or Shipyard, and (an Ice Folk seat, `pulp_wars-vg5l`) every own active
 * Fishing Hole. The eight-way joins between them, the join of each Fishing
 * Hole to its city's center, and {@link seaLinksV7} are the network's
 * edges. The value is the number of the node's **land** component (no sea
 * link): a dock with the number of its city's center is joined to it by
 * land, and a Fishing Hole always has it.
 */
export function networkNodeComponentsV7(
  state: NetworkStateV7,
  playerId: PlayerId,
): ReadonlyMap<string, number> {
  seaTradeCityIdsV7(state, playerId);
  return (
    NETWORK_NODE_CACHE.get(state)?.get(playerId) ?? new Map<string, number>()
  );
}

/**
 * Computes and caches the owner's connection network (Roads, city centers,
 * docks and sea links; `pulp-wars-poc-7r76`). Its own result, the cities
 * paid the former sea-trade Coin, is always empty since that identity.
 */
export function seaTradeCityIdsV7(
  state: NetworkStateV7,
  playerId: PlayerId,
): ReadonlySet<CityId> {
  const certified = hasAcceptedStateCertificateV7(state as GameStateV7);
  let byOwner = SEA_TRADE_CACHE.get(state);
  if (byOwner === undefined) {
    byOwner = new Map();
    SEA_TRADE_CACHE.set(state, byOwner);
  }
  const prior = byOwner.get(playerId);
  // `pulp_wars-2yc.79`: the cached network is reused while the facts it was
  // computed from are unchanged, compared in place (no string is built);
  // the facts are recorded only when the network is computed again.
  const priorFacts = NETWORK_CACHE_SIGNATURE.get(state)?.get(playerId);
  if (
    prior !== undefined &&
    priorFacts !== undefined &&
    (certified
      ? priorFacts === null
      : priorFacts !== null && networkFactsMatchV7(state, playerId, priorFacts))
  )
    return prior;
  const signature = certified ? null : networkFactsV7(state, playerId);
  const player = state.players.find((candidate) => candidate.id === playerId);
  if (player === undefined) {
    const empty = new Set<CityId>();
    byOwner.set(playerId, empty);
    let combinedByOwner = COMBINED_NETWORK_CACHE.get(state);
    if (combinedByOwner === undefined) {
      combinedByOwner = new Map();
      COMBINED_NETWORK_CACHE.set(state, combinedByOwner);
    }
    combinedByOwner.set(playerId, empty);
    let roadsByOwner = COMBINED_ROAD_CACHE.get(state);
    if (roadsByOwner === undefined) {
      roadsByOwner = new Map();
      COMBINED_ROAD_CACHE.set(state, roadsByOwner);
    }
    roadsByOwner.set(playerId, new Set());
    setLandLinkedV7(state, playerId, empty);
    setNetworkCacheSignatureV7(state, playerId, signature);
    return empty;
  }
  const navigation = player.researchedTechs.includes("NAVIGATION");
  // Sea routes over ice only (`pulp_wars-dy2b`, 7r138): an Ice Folk seat's
  // endpoints link only along its own ice, with no length limit, so its
  // endpoints need no Pack Ice (it is needed to make deep ice, not to use
  // it).
  const overIce = seaLinksOverOwnIceV7(player.faction);
  // `pulp-wars-poc-7r76` (`pulp_wars-5ti.12`): a sea link needs only the
  // technology that builds Ports (Shorecraft); Navigation adds Deep Water to
  // the water a route may cross. Exploration is no longer a condition: the
  // link gives stored population, which must not change when fog lifts.
  const shorecraft = technologyCapabilitiesV7(
    player.researchedTechs,
    player.faction,
  ).seaLink;
  // Fishing Hole links (`pulp_wars-vg5l`, 7r127): an Ice Folk seat's
  // Fishing Holes are sea-link endpoints like its docks (a captured one).
  const holeLinks = fishingHolesLinkV7(player.faction);
  const portCandidates = shorecraft
    ? state.board.tiles.filter(
        (tile) =>
          (tile.improvement === "PORT" ||
            tile.improvement === "SHIPYARD" ||
            (holeLinks && isFishingHoleImprovementV7(tile.improvement))) &&
          tile.biome === null &&
          (tile.terrain !== "DEEP_WATER" || navigation || overIce),
      )
    : [];
  const seaLinks: SeaLinkV7[] = [];
  const geometry = overIce
    ? ownIceGeometryV7(state, playerId, portCandidates)
    : seaRouteGeometryV7(state, navigation, portCandidates);
  if (geometry !== null) {
    const active = new Set<number>();
    portCandidates.forEach((port, index) => {
      if (
        isFishingHoleImprovementV7(port.improvement)
          ? isActiveFishingHoleV7(state, port.at, playerId)
          : // Freezes ice docks (`pulp_wars-jjzz`, 7r141): a shut dock
            // ends no sea link.
            isOpenPortV7(state, port.at, playerId)
      )
        active.add(index);
    });
    for (
      let leftIndex = 0;
      leftIndex < geometry.reachablePortIndexes.length;
      leftIndex += 1
    ) {
      if (!active.has(leftIndex)) continue;
      const left = portCandidates[leftIndex];
      if (left?.territoryCityId === null || left === undefined) continue;
      for (const rightIndex of [
        ...(geometry.reachablePortIndexes[leftIndex] ?? []),
      ].sort((a, b) => a - b)) {
        if (!active.has(rightIndex)) continue;
        const right = portCandidates[rightIndex];
        if (right?.territoryCityId === null || right === undefined) continue;
        // Docks of one city join by Road or by standing side by side, never
        // by a sea link (as sea trade never counted same-city docks).
        if (left.territoryCityId === right.territoryCityId) continue;
        seaLinks.push({
          from: left.at,
          to: right.at,
          fromCityId: left.territoryCityId,
          toCityId: right.territoryCityId,
        });
      }
    }
  }
  let seaLinksByOwner = SEA_LINK_CACHE.get(state);
  if (seaLinksByOwner === undefined) {
    seaLinksByOwner = new Map();
    SEA_LINK_CACHE.set(state, seaLinksByOwner);
  }
  seaLinksByOwner.set(playerId, seaLinks);
  const ownedCityAt = new Map(
    state.cities
      .filter((city) => city.ownerId === playerId)
      .map((city) => [coordKey(city.at), city.id] as const),
  );
  const roadKeys = new Set(
    state.board.tiles
      .filter(
        (tile) =>
          tile.road &&
          player.researchedTechs.includes("ROADS") &&
          (tile.territoryCityId === null ||
            state.cities.some(
              (city) =>
                city.id === tile.territoryCityId && city.ownerId === playerId,
            )),
      )
      .map((tile) => coordKey(tile.at)),
  );
  // 7r76: every own city center and every own active Port or Shipyard is a
  // node as if a Road lay on it, with or without the Roads technology (not
  // one shut by ice, `pulp_wars-jjzz`, 7r141).
  for (const key of ownedCityAt.keys()) roadKeys.add(key);
  for (const tile of state.board.tiles)
    if (
      (tile.improvement === "PORT" || tile.improvement === "SHIPYARD") &&
      isOpenPortV7(state, tile.at, playerId)
    )
      roadKeys.add(coordKey(tile.at));
  // Fishing Hole links (`pulp_wars-vg5l`, 7r127): an active Fishing Hole of
  // an Ice Folk seat is a node joined to the center of the city whose
  // territory holds it, with no Road between them (and to its eight
  // neighbours, as every node).
  const holeJoins = new Map<
    string,
    { readonly x: number; readonly y: number }[]
  >();
  const join = (
    from: { readonly x: number; readonly y: number },
    to: { readonly x: number; readonly y: number },
  ): void => {
    const joins = holeJoins.get(coordKey(from)) ?? [];
    joins.push(to);
    holeJoins.set(coordKey(from), joins);
  };
  if (holeLinks)
    for (const tile of state.board.tiles) {
      if (
        !isFishingHoleImprovementV7(tile.improvement) ||
        !isActiveFishingHoleV7(state, tile.at, playerId)
      )
        continue;
      const center = state.cities.find(
        (city) => city.id === tile.territoryCityId,
      )?.at;
      if (center === undefined) continue;
      roadKeys.add(coordKey(tile.at));
      join(tile.at, center);
      join(center, tile.at);
    }
  const roadLeft = new Set(roadKeys);
  const landComponents: {
    readonly keys: ReadonlySet<string>;
    readonly cityIds: ReadonlySet<CityId>;
  }[] = [];
  while (roadLeft.size > 0) {
    const first = roadLeft.values().next().value as string;
    const [y, x] = first.split(",").map(Number);
    if (x === undefined || y === undefined)
      throw new RangeError("INVALID_STATE");
    const roadQueue = [{ x, y }];
    const cityIds = new Set<CityId>();
    const componentKeys = new Set<string>();
    roadLeft.delete(first);
    for (let index = 0; index < roadQueue.length; index += 1) {
      const at = roadQueue[index];
      if (at === undefined) throw new RangeError("INVALID_STATE");
      componentKeys.add(coordKey(at));
      const cityId = ownedCityAt.get(coordKey(at));
      if (cityId !== undefined) cityIds.add(cityId);
      for (let dy = -1; dy <= 1; dy += 1)
        for (let dx = -1; dx <= 1; dx += 1) {
          if (dx === 0 && dy === 0) continue;
          const near = { x: at.x + dx, y: at.y + dy };
          if (roadLeft.delete(coordKey(near))) roadQueue.push(near);
        }
      for (const near of holeJoins.get(coordKey(at)) ?? [])
        if (roadLeft.delete(coordKey(near))) roadQueue.push(near);
    }
    landComponents.push({ keys: componentKeys, cityIds });
  }
  // The land components (eight-way joins only) merged over the sea links.
  const landComponentOf = new Map<string, number>();
  landComponents.forEach((component, index) => {
    for (const at of component.keys) landComponentOf.set(at, index);
  });
  const merged = landComponents.map((_, index) => index);
  const rootOf = (index: number): number => {
    let root = index;
    while (merged[root] !== root) root = merged[root] ?? root;
    return root;
  };
  for (const link of seaLinks) {
    const left = landComponentOf.get(coordKey(link.from));
    const right = landComponentOf.get(coordKey(link.to));
    if (left === undefined || right === undefined) continue;
    const [low, high] = [rootOf(left), rootOf(right)].sort((a, b) => a - b);
    if (low !== undefined && high !== undefined) merged[high] = low;
  }
  const roadComponents: {
    readonly keys: ReadonlySet<string>;
    readonly cityIds: ReadonlySet<CityId>;
  }[] = [];
  const mergedAt = new Map<
    number,
    { keys: Set<string>; cityIds: Set<CityId> }
  >();
  landComponents.forEach((component, index) => {
    const root = rootOf(index);
    let target = mergedAt.get(root);
    if (target === undefined) {
      target = { keys: new Set(), cityIds: new Set() };
      mergedAt.set(root, target);
      roadComponents.push(target);
    }
    for (const at of component.keys) target.keys.add(at);
    for (const cityId of component.cityIds) target.cityIds.add(cityId);
  });
  const linked = new Set<CityId>();
  for (const component of roadComponents)
    if (component.cityIds.size >= 2)
      for (const cityId of component.cityIds) linked.add(cityId);
  setLandLinkedV7(state, playerId, linked);
  const originalCapital = state.cities.find(
    (city) =>
      city.id === player.originalCapitalCityId && city.ownerId === playerId,
  );
  const connected = new Set<CityId>();
  if (originalCapital !== undefined)
    for (const component of roadComponents)
      if (component.cityIds.has(originalCapital.id))
        for (const cityId of component.cityIds) connected.add(cityId);
  // 7r76: the separate sea-trade Coin is gone; the link is the benefit.
  const eligible: ReadonlySet<CityId> = new Set<CityId>();
  let combinedByOwner = COMBINED_NETWORK_CACHE.get(state);
  if (combinedByOwner === undefined) {
    combinedByOwner = new Map();
    COMBINED_NETWORK_CACHE.set(state, combinedByOwner);
  }
  combinedByOwner.set(playerId, connected);
  const connectedRoadKeys = new Set<string>();
  for (const component of roadComponents)
    if ([...component.cityIds].some((cityId) => connected.has(cityId)))
      for (const at of component.keys) connectedRoadKeys.add(at);
  let roadsByOwner = COMBINED_ROAD_CACHE.get(state);
  if (roadsByOwner === undefined) {
    roadsByOwner = new Map();
    COMBINED_ROAD_CACHE.set(state, roadsByOwner);
  }
  roadsByOwner.set(playerId, connectedRoadKeys);
  let nodesByOwner = NETWORK_NODE_CACHE.get(state);
  if (nodesByOwner === undefined) {
    nodesByOwner = new Map();
    NETWORK_NODE_CACHE.set(state, nodesByOwner);
  }
  nodesByOwner.set(playerId, landComponentOf);
  byOwner.set(playerId, eligible);
  setNetworkCacheSignatureV7(state, playerId, signature);
  return eligible;
}

function setLandLinkedV7(
  state: NetworkStateV7,
  playerId: PlayerId,
  linked: ReadonlySet<CityId>,
): void {
  let byOwner = LAND_LINKED_CACHE.get(state);
  if (byOwner === undefined) {
    byOwner = new Map();
    LAND_LINKED_CACHE.set(state, byOwner);
  }
  byOwner.set(playerId, linked);
}

function setNetworkCacheSignatureV7(
  state: NetworkStateV7,
  playerId: PlayerId,
  signature: NetworkFactsV7 | null,
): void {
  let byOwner = NETWORK_CACHE_SIGNATURE.get(state);
  if (byOwner === undefined) {
    byOwner = new Map();
    NETWORK_CACHE_SIGNATURE.set(state, byOwner);
  }
  byOwner.set(playerId, signature);
}

/**
 * The facts an owner's connection network is computed from, as a flat list
 * of values (`pulp_wars-2yc.79`; formerly one joined string of the same
 * fields): the board size, the mode and human seat, the owner's first
 * capital, technologies and explored tiles, every tile's place, biome,
 * terrain, improvement, Road and territory, every city's id, owner and
 * place, and every unit's owner, place, hit points and form, and every ice
 * entry (an Ice Folk owner's since `pulp_wars-dy2b`, 7r138; every owner's
 * since `pulp_wars-jjzz`, 7r141, as ice shuts a dock). List lengths
 * delimit the lists; a missing owner reads `"~"` for both of its lists.
 * {@link networkFactsV7} writes the list and {@link networkFactsMatchV7}
 * compares a state with one in place; the two read the same fields in the
 * same order.
 */
type NetworkFactsV7 = readonly (string | number)[];

function networkFactsV7(
  state: NetworkStateV7,
  playerId: PlayerId,
): NetworkFactsV7 {
  const player = state.players.find((candidate) => candidate.id === playerId);
  const tiles = state.board.tiles;
  const facts: (string | number)[] = [
    state.board.width,
    state.board.height,
    state.setup.aiMode,
    state.humanPlayerId,
    player?.originalCapitalCityId ?? "~",
  ];
  if (player === undefined) facts.push("~", "~");
  else {
    facts.push(player.researchedTechs.length, ...player.researchedTechs);
    facts.push(player.explored.length);
    for (const at of player.explored) facts.push(at.y, at.x);
  }
  facts.push(tiles.length);
  for (const tile of tiles)
    facts.push(
      tile.at.y,
      tile.at.x,
      tile.biome ?? "~",
      tile.terrain,
      tile.improvement ?? "~",
      Number(tile.road),
      tile.territoryCityId ?? "~",
    );
  facts.push(state.cities.length);
  for (const city of state.cities)
    facts.push(city.id, city.ownerId, city.at.y, city.at.x);
  facts.push(state.units.length);
  for (const unit of state.units)
    facts.push(unit.ownerId, unit.at.y, unit.at.x, unit.hp, unit.form);
  // Sea routes over ice only (`pulp_wars-dy2b`, 7r138): an Ice Folk seat's
  // links follow its own ice. Freezes ice docks (`pulp_wars-jjzz`, 7r141):
  // ice over a dock shuts it, so every seat's network reads the ice.
  facts.push(state.ice.length);
  for (const entry of state.ice)
    facts.push(entry.at.y, entry.at.x, entry.ownerId);
  return facts;
}

function networkFactsMatchV7(
  state: NetworkStateV7,
  playerId: PlayerId,
  facts: NetworkFactsV7,
): boolean {
  const player = state.players.find((candidate) => candidate.id === playerId);
  if (
    facts[0] !== state.board.width ||
    facts[1] !== state.board.height ||
    facts[2] !== state.setup.aiMode ||
    facts[3] !== state.humanPlayerId ||
    facts[4] !== (player?.originalCapitalCityId ?? "~")
  )
    return false;
  let index = 5;
  if (player === undefined) {
    if (facts[5] !== "~" || facts[6] !== "~") return false;
    index = 7;
  } else {
    const technologies = player.researchedTechs;
    if (facts[index++] !== technologies.length) return false;
    for (const technology of technologies)
      if (facts[index++] !== technology) return false;
    if (facts[index++] !== player.explored.length) return false;
    for (const at of player.explored)
      if (facts[index++] !== at.y || facts[index++] !== at.x) return false;
  }
  const tiles = state.board.tiles;
  if (facts[index++] !== tiles.length) return false;
  for (const tile of tiles)
    if (
      facts[index++] !== tile.at.y ||
      facts[index++] !== tile.at.x ||
      facts[index++] !== (tile.biome ?? "~") ||
      facts[index++] !== tile.terrain ||
      facts[index++] !== (tile.improvement ?? "~") ||
      facts[index++] !== Number(tile.road) ||
      facts[index++] !== (tile.territoryCityId ?? "~")
    )
      return false;
  if (facts[index++] !== state.cities.length) return false;
  for (const city of state.cities)
    if (
      facts[index++] !== city.id ||
      facts[index++] !== city.ownerId ||
      facts[index++] !== city.at.y ||
      facts[index++] !== city.at.x
    )
      return false;
  if (facts[index++] !== state.units.length) return false;
  for (const unit of state.units)
    if (
      facts[index++] !== unit.ownerId ||
      facts[index++] !== unit.at.y ||
      facts[index++] !== unit.at.x ||
      facts[index++] !== unit.hp ||
      facts[index++] !== unit.form
    )
      return false;
  if (facts[index++] !== state.ice.length) return false;
  for (const entry of state.ice)
    if (
      facts[index++] !== entry.at.y ||
      facts[index++] !== entry.at.x ||
      facts[index++] !== entry.ownerId
    )
      return false;
  return index === facts.length;
}

/**
 * Sea routes over ice only (`pulp_wars-dy2b`, 7r138): the endpoints of an
 * Ice Folk seat joined by a chain of its own ice
 * ({@link ownIceChainPairsV7}), in the shape of {@link seaRouteGeometryV7}
 * (each endpoint's later partners). Not cached across states: the ice
 * changes in the middle of a turn.
 */
function ownIceGeometryV7(
  state: NetworkStateV7,
  playerId: PlayerId,
  ports: readonly GameStateV7["board"]["tiles"][number][],
): SeaRouteGeometryV7 | null {
  if (ports.length < 2) return null;
  const width = state.board.width;
  const ownIce = new Set<number>();
  for (const entry of state.ice)
    if (entry.ownerId === playerId) ownIce.add(entry.at.y * width + entry.at.x);
  const reachablePortIndexes: number[][] = ports.map(() => []);
  for (const [left, right] of ownIceChainPairsV7(
    width,
    state.board.height,
    ownIce,
    ports.map((port) => port.at),
  ))
    reachablePortIndexes[left]?.push(right);
  return { reachablePortIndexes };
}

function seaRouteGeometryV7(
  state: NetworkStateV7,
  navigation: boolean,
  ports: readonly GameStateV7["board"]["tiles"][number][],
): SeaRouteGeometryV7 | null {
  if (ports.length < 2) {
    seaRouteGeometrySkipped += 1;
    return null;
  }
  const water = new Set<string>();
  for (const tile of state.board.tiles)
    if (tile.biome === null && (tile.terrain !== "DEEP_WATER" || navigation))
      water.add(coordKey(tile.at));
  const key = `${state.board.width}x${state.board.height}|n:${Number(navigation)}|w:${[...water].join(";")}|p:${ports.map((port) => coordKey(port.at)).join(";")}`;
  const cached = SEA_ROUTE_GEOMETRY_CACHE.get(key);
  if (cached !== undefined) {
    SEA_ROUTE_GEOMETRY_CACHE.delete(key);
    SEA_ROUTE_GEOMETRY_CACHE.set(key, cached);
    seaRouteGeometryHits += 1;
    return cached;
  }
  seaRouteGeometryMisses += 1;
  seaRouteGeometryBuilds += 1;
  const portIndexesByKey = new Map<string, number[]>();
  ports.forEach((port, index) => {
    const indexes = portIndexesByKey.get(coordKey(port.at)) ?? [];
    indexes.push(index);
    portIndexesByKey.set(coordKey(port.at), indexes);
  });
  const reachablePortIndexes: number[][] = ports.map(() => []);
  for (let leftIndex = 0; leftIndex < ports.length; leftIndex += 1) {
    const left = ports[leftIndex];
    if (left === undefined) continue;
    const seen = new Set([coordKey(left.at)]);
    const queue = [{ at: left.at, distance: 0 }];
    for (let index = 0; index < queue.length; index += 1) {
      const current = queue[index];
      if (current === undefined || current.distance >= 5) continue;
      for (const near of neighbors8(
        state.board.width,
        state.board.height,
        current.at,
      )) {
        const nearKey = coordKey(near);
        if (!water.has(nearKey) || seen.has(nearKey)) continue;
        seen.add(nearKey);
        queue.push({ at: near, distance: current.distance + 1 });
        for (const rightIndex of portIndexesByKey.get(nearKey) ?? [])
          if (rightIndex > leftIndex)
            reachablePortIndexes[leftIndex]?.push(rightIndex);
      }
    }
  }
  const geometry = { reachablePortIndexes };
  SEA_ROUTE_GEOMETRY_CACHE.set(key, geometry);
  if (SEA_ROUTE_GEOMETRY_CACHE.size > SEA_ROUTE_GEOMETRY_CACHE_LIMIT) {
    const oldest = SEA_ROUTE_GEOMETRY_CACHE.keys().next().value;
    if (oldest !== undefined) SEA_ROUTE_GEOMETRY_CACHE.delete(oldest);
  }
  return geometry;
}

function coordKey(at: { readonly x: number; readonly y: number }): string {
  return tileKeyV7(at);
}

function neighbors8(
  width: number,
  height: number,
  at: { readonly x: number; readonly y: number },
): readonly { readonly x: number; readonly y: number }[] {
  const result: { x: number; y: number }[] = [];
  for (let y = at.y - 1; y <= at.y + 1; y += 1)
    for (let x = at.x - 1; x <= at.x + 1; x += 1)
      if (
        (x !== at.x || y !== at.y) &&
        x >= 0 &&
        y >= 0 &&
        x < width &&
        y < height
      )
        result.push({ x, y });
  return result;
}

export function playerIncomeV7(
  state: GameStateV7,
  playerId: PlayerId,
): {
  readonly totalCoins: number;
  readonly cities: readonly {
    readonly cityId: CityId;
    readonly coins: number;
  }[];
} {
  const cities = state.cities
    .filter((city) => city.ownerId === playerId)
    .sort((a, b) => a.id - b.id)
    .map((city) => ({ cityId: city.id, coins: cityIncomeV7(state, city) }));
  const totalCoins = cities.reduce((sum, entry) => sum + entry.coins, 0);
  if (!Number.isSafeInteger(totalCoins))
    throw new RangeError("INTEGER_OVERFLOW");
  return { totalCoins, cities };
}

export function unitOccupiesCapturableSiteV7(
  state: Pick<GameStateV7, "board" | "cities" | "setup" | "humanPlayerId">,
  unit: GameStateV7["units"][number],
): boolean {
  if (unit.hp <= 0) return false;
  const city = state.cities.find(
    (item) => item.at.x === unit.at.x && item.at.y === unit.at.y,
  );
  if (city !== undefined)
    return arePlayersHostileV7(state, unit.ownerId, city.ownerId);
  const tile = state.board.tiles[unit.at.y * state.board.width + unit.at.x];
  return (
    tile?.at.x === unit.at.x &&
    tile.at.y === unit.at.y &&
    tile.site === "VILLAGE"
  );
}

export function startTurnEconomyV7(
  state: GameStateV7,
  player: PlayerStateV7,
  resetActivation = true,
  /**
   * Revision 14: Start Turn Plague, resolved after the reset and before
   * Windmill healing (its events follow `TURN_STARTED`).
   */
  beforeHealing?: (state: GameStateV7) => {
    readonly state: GameStateV7;
    readonly events: readonly DomainEventV7[];
  },
  /**
   * The giants' signatures (docs/product/RULESET_7_GIANTS.md section 6.2):
   * the Abomination's digest, right after Troll regeneration and before
   * income.
   */
  afterRegeneration?: (state: GameStateV7) => {
    readonly state: GameStateV7;
    readonly events: readonly DomainEventV7[];
  },
): { readonly state: GameStateV7; readonly events: readonly DomainEventV7[] } {
  const reset: GameStateV7 = {
    ...state,
    // The Cultists (section 8.6): a Cowed city has no city action this
    // turn (no training, laying, Land Grant, or Offering).
    cities: state.cities.map((city) =>
      city.ownerId === player.id
        ? { ...city, cityActionAvailable: !cityIsCowedV7(state, city.id) }
        : city,
    ),
    // Revision 19 section 6.2: Start Turn leaves an Egg's activation
    // exhausted.
    units: state.units.map((unit) =>
      resetActivation &&
      unit.ownerId === player.id &&
      unit.hp > 0 &&
      unit.form !== "EGG"
        ? {
            ...unit,
            captureEligible: unitOccupiesCapturableSiteV7(state, unit),
            activation: {
              moved: false,
              movedPathLength: 0,
              attacked: false,
              attacksUsed: 0 as const,
              tendedThisTurn: false,
              inspired: false,
              overrunActive: false,
              escapeAvailable: false,
              recovered: false,
              captured: false,
              handled: false,
              specialActed: false,
            },
          }
        : unit,
    ),
  };
  const afflicted =
    beforeHealing === undefined
      ? { state: reset, events: [] }
      : beforeHealing(reset);
  const healing = resolveWindmillHealingV7(afflicted.state, player.id);
  // Map curiosities (RULESET_7_MAP_CURIOSITIES.md section 5): the Fountain
  // of Youth heals after the Windmills and before Troll regeneration.
  const fountain = resolveFountainHealingV7(healing.state, player.id);
  const regenerated = resolveRegenerationV7(fountain.state, player.id);
  const digested =
    afterRegeneration === undefined
      ? { state: regenerated.state, events: [] }
      : afterRegeneration(regenerated.state);
  const regeneration = {
    state: digested.state,
    events: [...regenerated.events, ...digested.events],
  };
  const income = playerIncomeV7(regeneration.state, player.id);
  // Revision 17: Plunder from a Start Turn chain may already have changed the
  // player's Coins, so income adds to the state's Coins, not the argument's.
  const current = regeneration.state.players.find(
    (item) => item.id === player.id,
  );
  if (current === undefined) throw new RangeError("INVALID_STATE");
  const coins = current.coins + income.totalCoins;
  if (!Number.isSafeInteger(coins)) throw new RangeError("INTEGER_OVERFLOW");
  // Map curiosities round 3 (`pulp_wars-737.20`, section 6.2): each Gold
  // Claim the player owns pays right after the income.
  const claims = resolveGoldClaimPayoutV7(
    {
      ...regeneration.state,
      players: regeneration.state.players.map((item) =>
        item.id === player.id ? { ...item, coins } : item,
      ),
    },
    player.id,
  );
  return {
    state: claims.state,
    events: [
      { kind: "TURN_STARTED", playerId: player.id, coins },
      ...afflicted.events,
      ...healing.events,
      ...fountain.events,
      ...regeneration.events,
      {
        kind: "INCOME_AWARDED",
        playerId: player.id,
        totalCoins: income.totalCoins,
        cities: income.cities,
      },
      ...claims.events,
    ],
  };
}

/**
 * Revision 17 Troll regeneration (section 7.2): after Windmill healing and
 * before income, every unit of the player whose role regenerates (the Goblin
 * Troll) heals `min(amount, maxHp - hp)` in any form and on any tile. It
 * cures nothing; one event lists the units that healed, in unit-ID order.
 */
function resolveRegenerationV7(
  state: GameStateV7,
  playerId: PlayerId,
): {
  readonly state: GameStateV7;
  readonly events: readonly Extract<
    DomainEventV7,
    { readonly kind: "UNITS_REGENERATED" }
  >[];
} {
  // Revision 19 section 6.2: an Egg never heals.
  const results = state.units
    .filter(
      (unit) => unit.ownerId === playerId && unit.hp > 0 && unit.form !== "EGG",
    )
    .sort((left, right) => left.id - right.id)
    .flatMap((unit) => {
      const amount = Math.min(
        unitRoleMechanicsV7(state, unit).regeneration,
        unit.maxHp - unit.hp,
      );
      return amount > 0
        ? [{ unitId: unit.id, amount, hpAfter: unit.hp + amount }]
        : [];
    });
  if (results.length === 0) return { state, events: [] };
  const healed = new Map(results.map((entry) => [entry.unitId, entry]));
  return {
    state: {
      ...state,
      units: state.units.map((unit) => {
        const entry = healed.get(unit.id);
        return entry === undefined ? unit : { ...unit, hp: entry.hpAfter };
      }),
    },
    events: [{ kind: "UNITS_REGENERATED", playerId, results }],
  };
}

function resolveWindmillHealingV7(
  state: GameStateV7,
  playerId: PlayerId,
): {
  readonly state: GameStateV7;
  readonly events: readonly Extract<
    DomainEventV7,
    { readonly kind: "WINDMILL_HEALING_RESOLVED" }
  >[];
} {
  const sources = state.board.tiles
    .flatMap((tile) => {
      if (tile.improvement !== "WINDMILL" || tile.territoryCityId === null)
        return [];
      const city = state.cities.find(
        (candidate) =>
          candidate.id === tile.territoryCityId &&
          candidate.ownerId === playerId,
      );
      return city === undefined ? [] : [{ at: tile.at, cityId: city.id }];
    })
    .sort((left, right) => left.at.y - right.at.y || left.at.x - right.at.x);
  const assigned = new Set<number>();
  const events: Extract<
    DomainEventV7,
    { readonly kind: "WINDMILL_HEALING_RESOLVED" }
  >[] = [];
  const amounts = new Map<number, number>();
  for (const source of sources) {
    const results = state.units
      .filter(
        (unit) =>
          unit.ownerId === playerId &&
          // Every faction's Windmill heals its owner's units, a Dwarf
          // construct too (`pulp_wars-a7eb`, 7r118); never an Egg or a
          // daemon.
          windmillHealsUnitV7(unit) &&
          !assigned.has(unit.id) &&
          Math.max(
            Math.abs(unit.at.x - source.at.x),
            Math.abs(unit.at.y - source.at.y),
          ) === 1,
      )
      .sort((left, right) => left.id - right.id)
      .map((unit) => {
        const amount = Math.min(WINDMILL_HEAL_V7, unit.maxHp - unit.hp);
        assigned.add(unit.id);
        amounts.set(unit.id, amount);
        return { unitId: unit.id, amount, hpAfter: unit.hp + amount };
      });
    if (results.length > 0)
      events.push({
        kind: "WINDMILL_HEALING_RESOLVED",
        playerId,
        cityId: source.cityId,
        at: source.at,
        results,
      });
  }
  if (amounts.size === 0) return { state, events };
  return {
    state: {
      ...state,
      units: state.units.map((unit) => {
        const amount = amounts.get(unit.id);
        return amount === undefined ? unit : { ...unit, hp: unit.hp + amount };
      }),
    },
    events,
  };
}

export function economyEventsV7(
  changes: readonly CityEconomyChangeV7[],
): readonly DomainEventV7[] {
  return changes.map((change) => ({
    kind: "CITY_ECONOMY_CHANGED",
    cityId: change.cityId,
    economicBefore: change.before.economicPopulation,
    economicAfter: change.after.economicPopulation,
    populationBefore: change.before.population,
    populationAfter: change.after.population,
    marketBefore: change.marketBefore,
    marketAfter: change.marketAfter,
  }));
}
export function growthEventsV7(
  changes: readonly CityEconomyChangeV7[],
): readonly DomainEventV7[] {
  return changes.flatMap((change) =>
    change.reachedLevels.map((level): DomainEventV7 => ({
      kind: "CITY_LEVELED_UP",
      cityId: change.cityId,
      level,
    })),
  );
}
