import { describe, expect, it } from "vitest";
import {
  applyCommandV7,
  missionArrivalTileV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CommandV7,
  type GameStateV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import { cultFieldV7, withHorrorV7, withTentacleV7 } from "../fixtures/v7-cult";
import { dwarfFieldV7, withBurrowedV7 } from "../fixtures/v7-dwarf";
import {
  HOLE_LINK_CAPITAL_HOLE_V7,
  HOLE_LINK_CAPITAL_V7,
  holeLinkSecondCityV7,
  holeLinkSecondHoleV7,
  holeLinkWorldV7,
} from "../fixtures/v7-fishing-hole-links";
import { withFishingHolesV7 } from "../fixtures/v7-frozen-sea";
import { sameV7, seatIdV7, unitAtV7 } from "../fixtures/v7-goblin-arena";
import { martianFieldV7, playV7 } from "../fixtures/v7-martian";
import { navalUnitAtV7 } from "../fixtures/v7-naval-branch";
import {
  activeIdV7,
  at,
  kindsV7,
  patchTileV7,
} from "../fixtures/v7-revision20";

/**
 * `pulp_wars-h8v2` (and `pulp_wars-tt17`): what the public query offers, the
 * reducer accepts. Each case is one the AI bench, the faction tournament or
 * the offered-command hunt refused, on a small hand-built state; no match is
 * played. The Port under a Walrus is in ruleset-v7-allied-march-ai.test.ts,
 * the AI's safety net in ai-refusal-net-h8v2.test.ts.
 */

const offered = (state: GameStateV7): readonly CommandV7[] =>
  queryPlayerCommandsV7(viewForV7(state, activeIdV7(state)));

/** Every offered command the reducer refuses. */
const refusedOffers = (state: GameStateV7): readonly CommandV7[] =>
  offered(state).filter(
    (command) => !applyCommandV7(state, activeIdV7(state), command).accepted,
  );

describe("a summoned unit on a Shrine (MAP_CURIOSITIES.md section 6)", () => {
  const SHRINE = at(7, 2);

  it("ends its Move there unpromoted, and the Shrine stands", () => {
    const field = withHorrorV7(
      cultFieldV7([{ seat: 0, role: "FIGHTER", at: at(8, 7) }]),
      0,
      at(6, 2),
      { role: "IMP" },
    );
    const state = checkedV7({
      ...field,
      setup: { ...field.setup, curiosities: true },
      curiosities: [{ kind: "SHRINE", at: SHRINE }],
    });
    const imp = unitAtV7(state, at(6, 2));
    const move = offered(state).find(
      (command) =>
        command.kind === "MOVE" &&
        command.unitId === imp.id &&
        command.path.length === 1 &&
        command.path.some((step) => sameV7(step, SHRINE)),
    );
    if (move === undefined) throw new Error("the Move is not offered");
    const moved = playV7(state, move);
    expect(kindsV7(moved.events)).not.toContain("SHRINE_CLAIMED");
    expect(unitAtV7(moved.state, SHRINE)).toMatchObject({
      id: imp.id,
      veteran: false,
    });
    expect(moved.state.curiosities).toEqual(state.curiosities);
  });
});

describe("a Bomb Run's landings (RULESET_7_DWARVES.md)", () => {
  it("are all accepted, over broken ground, mounds, Barricades and roads", () => {
    let state = dwarfFieldV7([
      { seat: 0, role: "RAIDER", at: at(5, 3) },
      { seat: 0, role: "GUARD", at: at(6, 4) },
      { seat: 0, role: "FIGHTER", at: at(4, 2) },
      { seat: 1, role: "FIGHTER", at: at(6, 3) },
      { seat: 1, role: "GUARD", at: at(5, 2) },
      { seat: 1, role: "KNIGHT", at: at(3, 4) },
    ]);
    state = withBurrowedV7(state, [{ at: at(6, 4) }]);
    state = patchTileV7(state, at(7, 3), {
      terrain: "MOUNTAIN",
      biome: "HIGHLANDS",
    });
    state = patchTileV7(state, at(4, 4), { terrain: "FOREST" });
    state = patchTileV7(state, at(5, 4), { road: true });
    state = patchTileV7(state, at(4, 3), {
      terrain: "SHALLOW_WATER",
      biome: null,
    });
    const runs = offered(state).filter(
      (command) => command.kind === "BOMB_RUN",
    );
    expect(runs.length).toBeGreaterThan(10);
    expect(refusedOffers(state)).toEqual([]);
  });
});

describe("End Turn with two Tentacles beside one unit (RULESET_7_CULTISTS.md section 9.3)", () => {
  it("is accepted: one of them holds it", () => {
    const callers = cultFieldV7([
      { seat: 0, role: "CAPTAIN", at: at(5, 2) },
      { seat: 0, role: "CAPTAIN", at: at(8, 2) },
      { seat: 1, role: "GUARD", at: at(6, 5) },
    ]);
    let state = withTentacleV7(
      withTentacleV7(callers, at(5, 2), at(5, 4)),
      at(8, 2),
      at(7, 4),
    );
    const guard = unitAtV7(state, at(6, 5)).id;
    // Round the table, so the neutral turn (the slaps) is played.
    for (let turn = 0; turn < 2; turn += 1)
      state = playV7(state, { kind: "END_TURN" }).state;
    expect(
      state.cult.tentacles.filter((entry) => entry.grabbedUnitId === guard),
    ).toHaveLength(1);
  });
});

describe("ice that grows a city (RULESET_7_CURRENT.md section 21)", () => {
  it("a Cold Snap that completes a sea link opens the rewards it earned", () => {
    const witchAt = at(4, 2);
    const state = withFishingHolesV7(
      holeLinkWorldV7({
        iceLane: true,
        gaps: [at(4, 1)],
        extraUnits: [{ seat: 0, role: "CAPTAIN", at: witchAt }],
      }),
      [HOLE_LINK_CAPITAL_HOLE_V7, holeLinkSecondHoleV7()],
    );
    const snapped = playV7(state, {
      kind: "COLD_SNAP",
      unitId: navalUnitAtV7(state, witchAt).id,
    });
    const linked = snapped.state.cities.filter((city) =>
      [HOLE_LINK_CAPITAL_V7, holeLinkSecondCityV7()].some((where) =>
        sameV7(where, city.at),
      ),
    );
    expect(linked.map((city) => city.level)).toEqual([2, 2]);
    // One choice at a time, the first city's first.
    expect(snapped.state.pendingChoices).toMatchObject([
      { kind: "CITY_REWARD", cityId: linked[0]?.id, reachedLevel: 2 },
    ]);
  });
});

describe("a Brain disbanded while its thrall is in a dock (current rules section 5.4)", () => {
  it("reads the blockade again: the released unit no longer blocks its own Port", () => {
    // Seat 1's Port on (3, 9) with its own Guard in the boat, under the
    // control of seat 0's Brain: a blockade until the Brain is gone.
    const PORT = at(3, 9);
    const base = martianFieldV7(
      [
        { seat: 0, role: "CAPTAIN", at: at(5, 7) },
        {
          seat: 1,
          role: "GUARD",
          at: PORT,
          form: "EMBARKED",
          controlledBy: at(5, 7),
        },
      ],
      { water: [PORT] },
    );
    const owner = base.board.tiles.find((tile) => sameV7(tile.at, PORT));
    const cityId = owner?.territoryCityId;
    if (cityId === null || cityId === undefined) throw new Error("no city");
    const state = checkedV7({
      ...base,
      nextEntityId: base.nextEntityId + 1,
      board: {
        ...base.board,
        tiles: base.board.tiles.map((tile) =>
          sameV7(tile.at, PORT)
            ? { ...tile, improvement: "PORT" as const }
            : tile,
        ),
      },
      populationContributions: [
        ...base.populationContributions,
        {
          id: base.nextEntityId,
          cityId,
          category: "LIVE" as const,
          amount: 0,
          source: {
            kind: "IMPROVEMENT" as const,
            improvement: "PORT" as const,
            at: PORT,
          },
        },
      ],
    });
    const brain = unitAtV7(state, at(5, 7)).id;
    const released = playV7(state, { kind: "DISBAND", unitId: brain });
    expect(kindsV7(released.events)).toContain("CITY_ECONOMY_CHANGED");
    expect(unitAtV7(released.state, PORT).ownerId).toBe(seatIdV7(state, 1));
  });
});

describe("a mound fills its tile (RULESET_7_DWARVES.md section 5.3)", () => {
  const MARKET = at(9, 9);

  it("no unit is hired onto it", () => {
    const market = patchTileV7(
      dwarfFieldV7([{ seat: 0, role: "GUARD", at: MARKET }]),
      MARKET,
      { improvement: "MARKET" },
    );
    const state = withBurrowedV7(market, [{ at: MARKET }]);
    const city = state.cities.find((item) => sameV7(item.at, at(8, 8)));
    expect(offered(state).filter((command) => command.kind === "HIRE")).toEqual(
      [],
    );
    const hire = {
      kind: "HIRE",
      cityId: city?.id,
      at: MARKET,
      role: "FIGHTER",
    };
    expect(
      applyCommandV7(state, activeIdV7(state), hire as CommandV7),
    ).toMatchObject({
      accepted: false,
      error: { code: "CITY_SPAWN_OCCUPIED" },
    });
  });

  it("no mission wave arrives on it", () => {
    const where = at(5, 2);
    const open = dwarfFieldV7([{ seat: 0, role: "GUARD", at: where }]);
    const state = withBurrowedV7(open, [{ at: where }]);
    const tile = missionArrivalTileV7(
      state,
      seatIdV7(state, 0),
      { role: "FIGHTER", at: where },
      "FORCED",
    );
    expect(tile).not.toBeNull();
    expect(tile).not.toEqual(where);
  });
});
