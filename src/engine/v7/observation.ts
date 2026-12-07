import type { PlayerId } from "../model/ids";
import {
  arePlayersAlliedV7,
  cooperativeSharingMatchV7,
  sharesExplorationV7,
} from "./economy";
import type { CoordV7, GameStateV7, UnitStateV7 } from "./types";

/**
 * Cooperative sharing (`pulp_wars-vfb0`, `pulp-wars-poc-7r150`; current
 * rules section 3): in a sharing match (`cooperativeSharingMatchV7`: a
 * Cooperative match without mission teams) every active AI seat's
 * `explored` is the union of all of theirs, so a tile one ally explored is
 * explored for each, its earlier exploration included. Sight is exploration
 * in Ruleset 7 (a unit or city on an explored tile is visible), so the
 * allies also see whatever any of them sees. The reducer applies this to
 * the state it is given and to every state it accepts (and to the first
 * state of a match), and the view to any state it projects that the
 * reducer did not certify, so the rules, the view, and the Normal AI read
 * the same explored tiles. Returns `state` itself when nothing changes
 * (every other match, and a state already shared).
 */
export function sharedExplorationStateV7(state: GameStateV7): GameStateV7 {
  if (!cooperativeSharingMatchV7(state.setup)) return state;
  // Every pair of AI seats is allied in such a match, so the sharing seats
  // form one group.
  const sharing = state.players.filter(
    (player) =>
      player.status === "ACTIVE" &&
      state.players.some(
        (other) =>
          other.id !== player.id &&
          other.status === "ACTIVE" &&
          sharesExplorationV7(
            state.setup,
            state.humanPlayerId,
            player.id,
            other.id,
          ),
      ),
  );
  if (sharing.length < 2) return state;
  const byKey = new Map<number, CoordV7>();
  for (const player of sharing)
    for (const at of player.explored) byKey.set(at.y * 65536 + at.x, at);
  // Each seat's strictly ascending set is a subset of the union, so equal
  // sizes mean equal sets.
  if (sharing.every((player) => player.explored.length === byKey.size))
    return state;
  const union = [...byKey.keys()]
    .sort((left, right) => left - right)
    .map((at) => byKey.get(at) as CoordV7);
  const ids = new Set(sharing.map((player) => player.id));
  return {
    ...state,
    players: state.players.map((player) =>
      ids.has(player.id) && player.explored.length !== union.length
        ? { ...player, explored: union }
        : player,
    ),
  };
}

/**
 * The players whose pieces and cities contribute detector coverage to a
 * viewer. Cooperative AI allies share detector geometry; in a sharing match
 * they share fog too (`sharedExplorationStateV7`).
 */
export function detectionSidePlayerIdsV7(
  state: GameStateV7,
  viewerId: PlayerId,
): readonly PlayerId[] {
  return state.players
    .filter(
      (player) =>
        player.status === "ACTIVE" &&
        (player.id === viewerId ||
          arePlayersAlliedV7(state, viewerId, player.id)),
    )
    .map((player) => player.id);
}

/** True when ordinary unit/city detector geometry covers a coordinate. */
export function detectionCoversCoordV7(
  state: GameStateV7,
  viewerId: PlayerId,
  at: CoordV7,
): boolean {
  const side = new Set(detectionSidePlayerIdsV7(state, viewerId));
  return (
    state.cities.some(
      (city) => side.has(city.ownerId) && chebyshev(city.at, at) <= 1,
    ) ||
    state.units.some(
      (unit) =>
        unit.hp > 0 &&
        // Revision 19: an Egg has Sight 0 and detects nothing.
        unit.form !== "EGG" &&
        side.has(unit.ownerId) &&
        chebyshev(unit.at, at) <=
          (unit.form === "LAND" && unit.role === "RAIDER" ? 2 : 1),
    )
  );
}

/**
 * Viewer-relative unit visibility. Detection and explicit reveals expose the
 * entity and coordinate only; they deliberately do not mutate exploration.
 */
export function isUnitVisibleToPlayerV7(
  state: GameStateV7,
  viewerId: PlayerId,
  unit: UnitStateV7,
): boolean {
  const viewer = state.players.find((player) => player.id === viewerId);
  if (viewer === undefined) throw new RangeError("Unknown viewer");
  if (unit.ownerId === viewerId) return true;
  const explored = viewer.explored.some((at) => same(at, unit.at));
  return explored;
}

export function visibleUnitIdsV7(
  state: GameStateV7,
  viewerId: PlayerId,
): ReadonlySet<number> {
  return new Set(
    state.units
      .filter((unit) => isUnitVisibleToPlayerV7(state, viewerId, unit))
      .map((unit) => unit.id),
  );
}

export function withUnitAtForObservationV7(
  state: GameStateV7,
  unitId: number,
  at: CoordV7,
): GameStateV7 {
  return {
    ...state,
    units: state.units.map((unit) =>
      unit.id === unitId ? { ...unit, at } : unit,
    ),
  };
}

const same = (left: CoordV7, right: CoordV7) =>
  left.x === right.x && left.y === right.y;
const chebyshev = (left: CoordV7, right: CoordV7) =>
  Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));
