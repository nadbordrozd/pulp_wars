import { describe, expect, it } from "vitest";
import {
  alliedTerritoryClosedV7,
  applyCommandV7,
  cooperativeSharingMatchV7,
  displacementDestinationLegalV7,
  createPlayableGameV7,
  missionByIdV7,
  missionMatchSetupV7,
  reachablePlayerMovementPathsV7,
  sharedExplorationStateV7,
  sharesExplorationV7,
  viewForV7,
  type CoordV7,
  type GameStateV7,
  type MatchSetupV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import {
  READY_V7,
  applyOkV7,
  seatIdV7,
  unitAtV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at, fieldV7, unexploreV7 } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-vfb0` (`pulp-wars-poc-7r150`; current rules section 3): in a
 * Cooperative match without mission teams the allied AI seats share
 * exploration (and so sight), and their units may move through and stop in
 * an ally's territory, never on an ally's city center. Rival matches and
 * mission matches with teams are unchanged; the human never shares.
 *
 * Board (tests/fixtures/v7-goblin-arena.ts, three seats on 14 x 14, open
 * Grass): seat 0 the human, capital (2, 2); seat 1 an AI, capital (11, 11);
 * seat 2 an AI, capital (11, 2), its territory x 10..12, y 1..3. Every tile
 * starts explored for every seat; the tests hide what they need. No match
 * is played.
 */

const HUMANS3 = ["ORIGINAL", "ORIGINAL", "ORIGINAL"] as const;
const ALLY_CAPITAL = at(11, 2);
const ALLY_TERRITORY = at(10, 3);

function arena(
  pieces: readonly GoblinPieceV7[],
  aiMode: MatchSetupV7["aiMode"] = "COOPERATIVE",
  activeSeat = 1,
): GameStateV7 {
  return fieldV7(pieces, { factions: HUMANS3, aiMode, activeSeat });
}

const has = (state: GameStateV7, seat: number, where: CoordV7): boolean =>
  state.players
    .find((player) => player.seat === seat)
    ?.explored.some((tile) => tile.x === where.x && tile.y === where.y) ===
  true;

const viewHas = (state: GameStateV7, seat: number, where: CoordV7): boolean =>
  viewForV7(state, seatIdV7(state, seat)).board.tiles.some(
    (tile) => tile.at.x === where.x && tile.at.y === where.y && tile.explored,
  );

/** The tiles with x <= 6 and y >= 9: the south-west corner. */
function southWest(state: GameStateV7): readonly CoordV7[] {
  return state.board.tiles
    .map((tile) => tile.at)
    .filter((where) => where.x <= 6 && where.y >= 9);
}

function hideFromAll(state: GameStateV7, hidden: readonly CoordV7[]) {
  return unexploreV7(
    unexploreV7(unexploreV7(state, 0, hidden), 1, hidden),
    2,
    hidden,
  );
}

function move(state: GameStateV7, from: CoordV7, path: readonly CoordV7[]) {
  const unit = unitAtV7(state, from);
  return applyCommandV7(state, unit.ownerId, {
    kind: "MOVE",
    unitId: unit.id,
    path: [...path],
  });
}

describe("pulp_wars-vfb0: the sharing match", () => {
  it("is exactly a Cooperative match without mission teams", () => {
    expect(cooperativeSharingMatchV7("COOPERATIVE")).toBe(true);
    expect(cooperativeSharingMatchV7("RIVAL")).toBe(false);
    const coop = arena([]);
    expect(cooperativeSharingMatchV7(coop.setup)).toBe(true);
    const [human, left, right] = [0, 1, 2].map((seat) => seatIdV7(coop, seat));
    if (human === undefined || left === undefined || right === undefined)
      throw new Error("fixture");
    expect(
      sharesExplorationV7(coop.setup, coop.humanPlayerId, left, right),
    ).toBe(true);
    expect(
      sharesExplorationV7(coop.setup, coop.humanPlayerId, human, left),
    ).toBe(false);
    const rival = arena([], "RIVAL");
    expect(cooperativeSharingMatchV7(rival.setup)).toBe(false);
    expect(
      sharesExplorationV7(rival.setup, rival.humanPlayerId, left, right),
    ).toBe(false);
    // An ally's land is open, its center closed; nothing is closed in Rival.
    expect(
      alliedTerritoryClosedV7(
        coop.setup,
        coop.humanPlayerId,
        left,
        right,
        false,
      ),
    ).toBe(false);
    expect(
      alliedTerritoryClosedV7(
        coop.setup,
        coop.humanPlayerId,
        left,
        right,
        true,
      ),
    ).toBe(true);
    expect(
      alliedTerritoryClosedV7(
        rival.setup,
        rival.humanPlayerId,
        left,
        right,
        true,
      ),
    ).toBe(false);
  });
});

describe("pulp_wars-vfb0: Cooperative allies share exploration", () => {
  it("shares a tile one ally reveals with every ally, never the human", () => {
    const start = arena([{ seat: 1, role: "FIGHTER", at: at(8, 11) }]);
    const state = hideFromAll(start, southWest(start));
    expect(has(state, 1, at(6, 11))).toBe(false);
    const moved = move(state, at(8, 11), [at(7, 11)]);
    if (!moved.accepted) throw new Error(moved.error.code);
    // Seat 1's Fighter (sight 1) reveals the column x = 6 around (7, 11).
    for (const where of [at(6, 10), at(6, 11), at(6, 12)]) {
      expect(has(moved.state, 1, where)).toBe(true);
      expect(has(moved.state, 2, where)).toBe(true);
      expect(viewHas(moved.state, 2, where)).toBe(true);
      expect(has(moved.state, 0, where)).toBe(false);
      expect(viewHas(moved.state, 0, where)).toBe(false);
    }
    const ally = moved.state.players.find((player) => player.seat === 2);
    const mover = moved.state.players.find((player) => player.seat === 1);
    expect(ally?.explored).toEqual(mover?.explored);
  });

  it("unions the allies' earlier exploration in both directions", () => {
    const base = arena([]);
    const onlyTwo = at(0, 13);
    const onlyOne = at(13, 0);
    const hiddenFromHuman = at(6, 6);
    const state = unexploreV7(
      unexploreV7(unexploreV7(base, 1, [onlyTwo]), 2, [onlyOne]),
      0,
      [hiddenFromHuman],
    );
    expect(has(state, 1, onlyTwo)).toBe(false);
    expect(has(state, 2, onlyOne)).toBe(false);
    // The view of a hand-built state is already shared.
    expect(viewHas(state, 1, onlyTwo)).toBe(true);
    expect(viewHas(state, 2, onlyOne)).toBe(true);
    expect(viewHas(state, 0, hiddenFromHuman)).toBe(false);
    // And every accepted command shares it in the state.
    const ended = applyOkV7(state, seatIdV7(state, 1), { kind: "END_TURN" });
    expect(has(ended.state, 1, onlyTwo)).toBe(true);
    expect(has(ended.state, 2, onlyOne)).toBe(true);
    expect(has(ended.state, 0, hiddenFromHuman)).toBe(false);
    // A state already shared is returned as it is.
    expect(sharedExplorationStateV7(ended.state)).toBe(ended.state);
  });

  it("shares sight: an ally sees and may strike what another ally sees", () => {
    const pieces: readonly GoblinPieceV7[] = [
      { seat: 0, role: "SWORDSMAN", at: at(1, 12) },
      { seat: 1, role: "FIGHTER", at: at(2, 12) },
    ];
    const state = unexploreV7(arena(pieces), 1, [at(1, 12)]);
    const target = unitAtV7(state, at(1, 12));
    expect(has(state, 1, at(1, 12))).toBe(false);
    expect(
      viewForV7(state, seatIdV7(state, 1)).units.some(
        (unit) => unit.id === target.id,
      ),
    ).toBe(true);
    const attacker = unitAtV7(state, at(2, 12));
    const result = applyCommandV7(state, attacker.ownerId, {
      kind: "ATTACK",
      unitId: attacker.id,
      targetUnitId: target.id,
    });
    expect(result.accepted).toBe(true);
  });

  it("the first state of a Cooperative match is shared", () => {
    const created = createPlayableGameV7({
      ...arena([]).setup,
      seed: 9,
    });
    if (!created.ok) throw new Error(created.error.code);
    const ais = created.state.players.filter(
      (player) => player.id !== created.state.humanPlayerId,
    );
    expect(ais.length).toBe(2);
    expect(ais[0]?.explored).toEqual(ais[1]?.explored);
    const human = created.state.players.find(
      (player) => player.id === created.state.humanPlayerId,
    );
    expect(human?.explored.length).toBeLessThan(ais[0]?.explored.length ?? 0);
  });
});

describe("pulp_wars-vfb0: Cooperative allies cross each other's land", () => {
  it("moves into and stops in an ally's territory", () => {
    const state = arena([{ seat: 1, role: "FIGHTER", at: at(9, 4) }]);
    const result = move(state, at(9, 4), [ALLY_TERRITORY]);
    if (!result.accepted) throw new Error(JSON.stringify(result.error));
    expect(unitAtV7(result.state, ALLY_TERRITORY).ownerId).toBe(
      seatIdV7(state, 1),
    );
    // The public query offers the tile too.
    const view = viewForV7(state, seatIdV7(state, 1));
    const unit = view.units.find((item) => item.at.x === 9 && item.at.y === 4);
    if (unit === undefined) throw new Error("fixture");
    expect(
      reachablePlayerMovementPathsV7(view, unit).some(
        (path) =>
          path.destination.x === ALLY_TERRITORY.x &&
          path.destination.y === ALLY_TERRITORY.y,
      ),
    ).toBe(true);
  });

  it("moves through an ally's territory and out", () => {
    const state = arena([{ seat: 1, role: "KNIGHT", at: at(9, 2) }]);
    const result = move(state, at(9, 2), [ALLY_TERRITORY, at(10, 4)]);
    if (!result.accepted) throw new Error(JSON.stringify(result.error));
    expect(unitAtV7(result.state, at(10, 4)).role).toBe("KNIGHT");
  });

  it("never stands on an ally's city center, so never captures it", () => {
    const state = arena([{ seat: 1, role: "FIGHTER", at: at(11, 3) }]);
    const result = move(state, at(11, 3), [ALLY_CAPITAL]);
    expect(result.accepted).toBe(false);
    if (result.accepted) return;
    expect(result.error).toEqual({
      code: "MOVEMENT_ILLEGAL",
      params: { reason: "ALLY_TERRITORY_FORBIDDEN" },
    });
    expect(result.state).toBe(state);
    const view = viewForV7(state, seatIdV7(state, 1));
    const unit = view.units.find((item) => item.at.x === 11 && item.at.y === 3);
    if (unit === undefined) throw new Error("fixture");
    const destinations = reachablePlayerMovementPathsV7(view, unit).map(
      (path) => `${path.destination.x},${path.destination.y}`,
    );
    expect(destinations).not.toContain("11,2");
    expect(destinations).toContain("10,2");
    // A unit put on the center by hand still may not capture it.
    const placed = arena([
      {
        seat: 1,
        role: "FIGHTER",
        at: ALLY_CAPITAL,
        captureEligible: true,
      },
    ]);
    const captor = unitAtV7(placed, ALLY_CAPITAL);
    const capture = applyCommandV7(placed, captor.ownerId, {
      kind: "CAPTURE",
      unitId: captor.id,
    });
    expect(capture.accepted).toBe(false);
    if (!capture.accepted) expect(capture.error.code).toBe("TARGET_ALLIED");
  });

  it("may be pushed or placed where it may stop, never on a center", () => {
    const state = arena([{ seat: 1, role: "FIGHTER", at: at(9, 4) }]);
    const unit = unitAtV7(state, at(9, 4));
    expect(displacementDestinationLegalV7(state, unit, ALLY_TERRITORY)).toBe(
      true,
    );
    expect(displacementDestinationLegalV7(state, unit, ALLY_CAPITAL)).toBe(
      false,
    );
    const rival = arena([{ seat: 1, role: "FIGHTER", at: at(9, 4) }], "RIVAL");
    // Rival: the territory is hostile, and open to a push as before.
    expect(
      displacementDestinationLegalV7(
        rival,
        unitAtV7(rival, at(9, 4)),
        ALLY_TERRITORY,
      ),
    ).toBe(true);
  });

  it("still never builds in an ally's territory", () => {
    const state = arena([{ seat: 1, role: "FIGHTER", at: ALLY_TERRITORY }]);
    const result = applyCommandV7(state, seatIdV7(state, 1), {
      kind: "BUILD_ROAD",
      at: ALLY_TERRITORY,
    });
    expect(result.accepted).toBe(false);
    // The same Road on the seat's own land is built.
    const own = applyCommandV7(state, seatIdV7(state, 1), {
      kind: "BUILD_ROAD",
      at: at(10, 10),
    });
    expect(own.accepted).toBe(true);
  });

  it("an unexplored ally tile carries no block in a sharing match", () => {
    const state = unexploreV7(unexploreV7(arena([]), 1, [ALLY_TERRITORY]), 2, [
      ALLY_TERRITORY,
    ]);
    const tile = viewForV7(state, seatIdV7(state, 1)).board.tiles.find(
      (item) =>
        item.at.x === ALLY_TERRITORY.x && item.at.y === ALLY_TERRITORY.y,
    );
    expect(tile).toEqual({ at: ALLY_TERRITORY, explored: false });
  });
});

describe("pulp_wars-vfb0: Rival matches are unchanged", () => {
  it("shares no exploration", () => {
    const start = arena([{ seat: 1, role: "FIGHTER", at: at(8, 11) }], "RIVAL");
    const state = hideFromAll(start, southWest(start));
    const moved = move(state, at(8, 11), [at(7, 11)]);
    if (!moved.accepted) throw new Error(moved.error.code);
    expect(has(moved.state, 1, at(6, 11))).toBe(true);
    expect(has(moved.state, 2, at(6, 11))).toBe(false);
    expect(viewHas(moved.state, 2, at(6, 11))).toBe(false);
    expect(sharedExplorationStateV7(state)).toBe(state);
  });

  it("shares no sight", () => {
    const pieces: readonly GoblinPieceV7[] = [
      { seat: 0, role: "SWORDSMAN", at: at(1, 12) },
      { seat: 1, role: "FIGHTER", at: at(2, 12) },
    ];
    const state = unexploreV7(arena(pieces, "RIVAL"), 1, [at(1, 12)]);
    const target = unitAtV7(state, at(1, 12));
    const attacker = unitAtV7(state, at(2, 12));
    const result = applyCommandV7(state, attacker.ownerId, {
      kind: "ATTACK",
      unitId: attacker.id,
      targetUnitId: target.id,
    });
    expect(result.accepted).toBe(false);
    if (!result.accepted) expect(result.error.code).toBe("TARGET_NOT_FOUND");
  });
});

describe("pulp_wars-vfb0: mission teams keep the closed alliance", () => {
  // DINOSAUR_2: teams [0, 1, 1], so seats 1 and 2 are allies.
  const mission = missionByIdV7("DINOSAUR_2");
  if (mission === null) throw new Error("mission missing");
  const setup = missionMatchSetupV7(mission);
  if (setup === null) throw new Error("setup missing");
  const created = createPlayableGameV7(setup);
  if (!created.ok) throw new Error(created.error.code);
  const initial = created.state;

  it("is not a sharing match and shares no exploration", () => {
    expect(cooperativeSharingMatchV7(initial.setup)).toBe(false);
    const [left, right] = [1, 2].map((seat) => seatIdV7(initial, seat));
    if (left === undefined || right === undefined) throw new Error("fixture");
    expect(
      sharesExplorationV7(initial.setup, initial.humanPlayerId, left, right),
    ).toBe(false);
    const differing = initial.players
      .filter((player) => player.seat !== 0)
      .map((player) => player.explored.length);
    expect(new Set(differing).size).toBeGreaterThan(1);
    expect(sharedExplorationStateV7(initial)).toBe(initial);
  });

  it("keeps an ally's territory closed", () => {
    const allyId = seatIdV7(initial, 2);
    const moverId = seatIdV7(initial, 1);
    const allyCities = new Set(
      initial.cities
        .filter((city) => city.ownerId === allyId)
        .map((city) => city.id),
    );
    const tileAt = (where: CoordV7) =>
      initial.board.tiles[where.y * initial.board.width + where.x];
    const open = (where: CoordV7): boolean => {
      const tile = tileAt(where);
      return (
        tile !== undefined &&
        tile.site === null &&
        (tile.terrain === "GRASS" || tile.terrain === "FOREST") &&
        !initial.units.some(
          (unit) => unit.at.x === where.x && unit.at.y === where.y,
        ) &&
        !initial.treasureChests.some(
          (chest) => chest.x === where.x && chest.y === where.y,
        )
      );
    };
    // An open Grass tile of the ally's territory beside an open Grass tile
    // outside every territory.
    let pair: { readonly inside: CoordV7; readonly outside: CoordV7 } | null =
      null;
    for (const tile of initial.board.tiles) {
      if (pair !== null) break;
      if (
        tile.territoryCityId === null ||
        !allyCities.has(tile.territoryCityId) ||
        !open(tile.at)
      )
        continue;
      for (const [dx, dy] of [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
      ] as const) {
        const outside = { x: tile.at.x + dx, y: tile.at.y + dy };
        const neighbour = tileAt(outside);
        if (
          outside.x >= 0 &&
          outside.y >= 0 &&
          outside.x < initial.board.width &&
          outside.y < initial.board.height &&
          neighbour !== undefined &&
          (neighbour.territoryCityId === null ||
            !allyCities.has(neighbour.territoryCityId)) &&
          open(outside)
        ) {
          pair = { inside: tile.at, outside };
          break;
        }
      }
    }
    if (pair === null) throw new Error("fixture: no border pair");
    const mover = initial.units.find(
      (unit) => unit.ownerId === moverId && unit.form === "LAND",
    );
    if (mover === undefined) throw new Error("fixture: no mover");
    const all = initial.board.tiles.map((tile) => tile.at);
    const state = checkedV7({
      ...initial,
      activeSeatIndex: initial.turnOrder.indexOf(moverId),
      players: initial.players.map((player) => ({
        ...player,
        explored: all,
      })),
      units: initial.units.map((unit) =>
        unit.id === mover.id
          ? { ...unit, at: pair.outside, activation: READY_V7 }
          : unit,
      ),
    });
    const result = applyCommandV7(state, moverId, {
      kind: "MOVE",
      unitId: mover.id,
      path: [pair.inside],
    });
    expect(result.accepted).toBe(false);
    if (!result.accepted)
      expect(result.error).toEqual({
        code: "MOVEMENT_ILLEGAL",
        params: { reason: "ALLY_TERRITORY_FORBIDDEN" },
      });
    const view = viewForV7(state, moverId);
    const unit = view.units.find((item) => item.id === mover.id);
    if (unit === undefined) throw new Error("fixture");
    expect(
      reachablePlayerMovementPathsV7(view, unit).some(
        (path) =>
          path.destination.x === pair.inside.x &&
          path.destination.y === pair.inside.y,
      ),
    ).toBe(false);
  });
});
