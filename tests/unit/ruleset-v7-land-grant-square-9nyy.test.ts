import { describe, expect, it } from "vitest";
import { publicAfflictionsV7, publicTendValueV7 } from "../../src/ai/v7-undead";
import {
  applyCommandV7,
  parseEventV7,
  parseGameStateV7,
  projectEventsV7,
  publicLandGrantPriceV7,
  queryLandGrantPreviewV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type GameStateV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import { cityOfV7, rewardStateV7 } from "../fixtures/v7-dinosaur-arena";
import {
  applyOkV7,
  goblinArenaV7,
  seatIdV7,
  unitAtV7,
} from "../fixtures/v7-goblin-arena";
import { at, patchUnitV7, unexploreV7 } from "../fixtures/v7-revision20";

// `pulp_wars-9nyy` (7r148; the user, 2026-11-29: "when purchasing land
// grant, it should always get the whole square 5x5 unless another player
// already owns it and it should explore the tiles if they aren't explored
// yet"), and the Shaman's Tend Wounded of 4.

const key = (where: CoordV7): string => `${where.y},${where.x}`;
const ordered = (tiles: readonly CoordV7[]): CoordV7[] =>
  [...tiles].sort((a, b) => a.y - b.y || a.x - b.x);

/** A level-3+ Human city with Planning, its city action ready. */
function grantState(coins = 100): GameStateV7 {
  const fixture = rewardStateV7("JUGGERNAUT", "ORIGINAL");
  const chosen = applyOkV7(fixture.state, seatIdV7(fixture.state, 0), {
    ...fixture.command,
    reward: "TREASURY",
  }).state;
  return withCoins(chosen, coins);
}
function withCoins(state: GameStateV7, coins: number): GameStateV7 {
  return checkedV7({
    ...state,
    players: state.players.map((player) =>
      player.seat === 0 ? { ...player, coins } : player,
    ),
  });
}
const square = (state: GameStateV7): readonly CoordV7[] => {
  const city = cityOfV7(state, 0);
  return state.board.tiles
    .filter(
      (tile) =>
        Math.abs(tile.at.x - city.at.x) <= 2 &&
        Math.abs(tile.at.y - city.at.y) <= 2,
    )
    .map((tile) => tile.at);
};
const neutral = (state: GameStateV7): readonly CoordV7[] => {
  const keys = new Set(square(state).map(key));
  return state.board.tiles
    .filter((tile) => tile.territoryCityId === null && keys.has(key(tile.at)))
    .map((tile) => tile.at);
};
/** Gives `tiles` to the other seat's city, unseen by seat 0. */
function heldByRival(
  state: GameStateV7,
  tiles: readonly CoordV7[],
): GameStateV7 {
  const rival = cityOfV7(state, 1).id;
  const keys = new Set(tiles.map(key));
  return checkedV7({
    ...state,
    board: {
      ...state.board,
      tiles: state.board.tiles.map((tile) =>
        keys.has(key(tile.at)) ? { ...tile, territoryCityId: rival } : tile,
      ),
    },
  });
}
const grantCommand = (state: GameStateV7) => ({
  kind: "LAND_GRANT" as const,
  cityId: cityOfV7(state, 0).id,
});
const viewOf = (state: GameStateV7) => viewForV7(state, seatIdV7(state, 0));
const granted = (state: GameStateV7) =>
  applyOkV7(state, seatIdV7(state, 0), grantCommand(state));
const ownerOf = (state: GameStateV7, where: CoordV7) =>
  state.board.tiles.find((tile) => key(tile.at) === key(where))
    ?.territoryCityId;
const coins = (state: GameStateV7): number =>
  state.players.find((player) => player.id === seatIdV7(state, 0))?.coins ?? -1;

describe("Land Grant takes the whole 5x5 and explores it", () => {
  it("claims and reveals unexplored tiles, with an 'up to' price only while some are unexplored", () => {
    const open = grantState();
    const free = neutral(open);
    expect(free.length).toBeGreaterThan(4);
    expect(
      queryLandGrantPreviewV7(viewOf(open), cityOfV7(open, 0).id),
    ).toMatchObject({ cost: free.length, unexplored: 0 });

    const hidden = free.slice(0, 4);
    const state = unexploreV7(open, 0, hidden);
    const preview = queryLandGrantPreviewV7(
      viewOf(state),
      cityOfV7(state, 0).id,
    );
    expect(preview).toMatchObject({ cost: free.length, unexplored: 4 });
    expect(preview?.tiles).toEqual(ordered(free));

    const result = granted(state);
    const [first, second] = result.events;
    expect(first).toMatchObject({
      kind: "LAND_GRANTED",
      cost: free.length,
      tiles: ordered(free),
    });
    expect(second).toEqual({
      kind: "TILES_REVEALED",
      playerId: seatIdV7(state, 0),
      tiles: ordered(hidden),
    });
    expect(coins(result.state)).toBe(coins(state) - free.length);
    for (const where of free)
      expect(ownerOf(result.state, where)).toBe(cityOfV7(state, 0).id);
    for (const where of square(state))
      expect(
        viewOf(result.state).board.tiles.find(
          (tile) => key(tile.at) === key(where),
        )?.explored,
      ).toBe(true);
  });

  it("never leaks a hidden owner: the price counts the unexplored tiles, the charge only the claimed ones", () => {
    const base = grantState();
    const free = neutral(base);
    const theirs = free.slice(0, 2);
    const empty = free.slice(2, 3);
    const hidden = [...theirs, ...empty];
    const state = unexploreV7(heldByRival(base, theirs), 0, hidden);
    // The same view whoever holds the hidden tiles: the same price.
    const preview = queryLandGrantPreviewV7(
      viewOf(state),
      cityOfV7(state, 0).id,
    );
    expect(preview).toEqual(
      queryLandGrantPreviewV7(
        viewOf(unexploreV7(base, 0, hidden)),
        cityOfV7(base, 0).id,
      ),
    );
    expect(preview?.cost).toBe(free.length);

    const result = granted(state);
    const event = result.events[0];
    expect(event).toMatchObject({
      kind: "LAND_GRANTED",
      cost: free.length - 2,
      tiles: ordered(free.slice(2)),
    });
    expect(parseEventV7(event).ok).toBe(true);
    expect(coins(result.state)).toBe(coins(state) - (free.length - 2));
    // Theirs stays theirs, and is revealed all the same.
    for (const where of theirs)
      expect(ownerOf(result.state, where)).toBe(cityOfV7(state, 1).id);
    expect(result.events[1]).toMatchObject({
      kind: "TILES_REVEALED",
      tiles: ordered(hidden),
    });
    expect(
      projectEventsV7(
        state,
        result.state,
        seatIdV7(state, 1),
        result.events,
      ).events.map((projected) => projected.kind),
    ).not.toContain("LAND_GRANTED");
  });

  it("asks for the price shown, not the smaller hidden charge", () => {
    const base = grantState();
    const free = neutral(base);
    const theirs = free.slice(0, 3);
    const state = withCoins(
      unexploreV7(heldByRival(base, theirs), 0, theirs),
      free.length - 1,
    );
    const command = grantCommand(state);
    expect(queryPlayerCommandsV7(viewOf(state))).not.toContainEqual(command);
    expect(publicLandGrantPriceV7(viewOf(state), command.cityId)).toMatchObject(
      { cost: free.length, unexplored: 3 },
    );
    expect(applyCommandV7(state, seatIdV7(state, 0), command)).toMatchObject({
      accepted: false,
      error: { code: "INSUFFICIENT_COINS", params: { cost: free.length } },
    });
  });

  it("accepts a grant that turns out to claim nothing: it explores and charges 0", () => {
    const base = grantState();
    const free = neutral(base);
    const state = unexploreV7(heldByRival(base, free), 0, free);
    const command: CommandV7 = grantCommand(state);
    expect(queryPlayerCommandsV7(viewOf(state))).toContainEqual(command);
    const result = granted(state);
    expect(result.events[0]).toMatchObject({
      kind: "LAND_GRANTED",
      cost: 0,
      tiles: [],
    });
    expect(parseEventV7(result.events[0]).ok).toBe(true);
    expect(result.events[1]).toMatchObject({
      kind: "TILES_REVEALED",
      tiles: ordered(free),
    });
    expect(coins(result.state)).toBe(coins(state));
    expect(cityOfV7(result.state, 0)).toMatchObject({
      landGrantUsed: true,
      cityActionAvailable: false,
    });
    expect(parseGameStateV7(result.state)).not.toBeNull();
  });

  it("is not offered once every tile of the square is known to be owned", () => {
    const base = grantState();
    const state = heldByRival(base, neutral(base));
    const command = grantCommand(state);
    expect(queryPlayerCommandsV7(viewOf(state))).not.toContainEqual(command);
    expect(publicLandGrantPriceV7(viewOf(state), command.cityId)).toBeNull();
    expect(applyCommandV7(state, seatIdV7(state, 0), command)).toMatchObject({
      accepted: false,
      error: { code: "INVALID_TILE" },
    });
  });
});

describe("every healer heals 4 (the AI's value)", () => {
  const tendValue = (faction: "DINOSAUR" | "ORIGINAL") => {
    const arena = goblinArenaV7(
      [faction, faction === "DINOSAUR" ? "ORIGINAL" : "UNDEAD"],
      [
        { seat: 0, role: "CAPTAIN", at: at(5, 3) },
        { seat: 0, role: "FIGHTER", at: at(6, 3) },
        { seat: 1, role: "FIGHTER", at: at(1, 1) },
      ],
    );
    const state = patchUnitV7(arena, at(6, 3), { hp: 3 });
    const view = viewOf(state);
    const captain = view.units.find(
      (unit) => unit.id === unitAtV7(state, at(5, 3)).id,
    );
    if (captain === undefined) throw new Error("no Captain");
    return publicTendValueV7(view, publicAfflictionsV7(view), captain).heal;
  };

  // A Captain's was 2 until `pulp_wars-moh3` (7r158).
  it("values a Shaman's Tend on a Caveman and a Captain's at 4", () => {
    expect(tendValue("DINOSAUR")).toBe(4);
    expect(tendValue("ORIGINAL")).toBe(4);
  });
});
