import { describe, expect, it } from "vitest";
import {
  NEUTRAL_OWNER_ID_V7,
  applyCommandV7,
  buildMissionStateV7,
  missionByIdV7,
  missionMatchSetupV7,
  parseGameStateV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type PlayerId,
  type UnitRoleIdV7,
} from "../../src/engine/index";
import { curiosityRefusesTileActionV7 } from "../../src/engine/v7/curiosities";
import { checkedV7 } from "../fixtures/v7-builders";
import { cultFieldV7, withHorrorV7, withTentacleV7 } from "../fixtures/v7-cult";
import { applyOkV7, seatIdV7, unitAtV7 } from "../fixtures/v7-goblin-arena";
import { playV7 } from "../fixtures/v7-martian";
import {
  NAVAL_TECHS_V7,
  acceptV7,
  navalArenaV7,
  navalUnitAtV7,
  navalUnitV7,
  patchNavalUnitV7,
  rejectV7,
  seatV7,
} from "../fixtures/v7-naval-branch";
import { at } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-4k1j`: the crash soak (1280 headless AI matches, 7r150) ended
 * nine games with an AI command the engine refused as `INVALID_STATE`:
 * the command was legal, but its result broke a state invariant, so the
 * reducer's own validation threw it out. Each case is pinned here on a
 * small hand-built state; no match is played.
 */

function need<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) throw new Error("missing");
  return value;
}

describe("Board: a prize loses the marks of its old side (RULESET_7_CURRENT.md section 14.2)", () => {
  const BOARDER: CoordV7 = { x: 5, y: 4 };
  const TARGET: CoordV7 = { x: 5, y: 5 };

  /** Seat 0's Patrol Boat next to seat 1's ship at 3 HP: it may board. */
  function scene(
    factions: readonly [FactionIdV7, FactionIdV7],
    targetRole: UnitRoleIdV7 = "PATROL_BOAT",
  ) {
    const base = navalArenaV7({
      factions,
      technologies: [NAVAL_TECHS_V7, NAVAL_TECHS_V7],
      units: [
        { seat: 0, role: "PATROL_BOAT", at: BOARDER },
        { seat: 1, role: targetRole, at: TARGET },
      ],
    });
    const boarderId = navalUnitAtV7(base, BOARDER).id;
    const targetId = navalUnitAtV7(base, TARGET).id;
    return {
      state: patchNavalUnitV7(base, targetId, { hp: 3 }),
      boarderId,
      targetId,
    };
  }

  const boardCommand = (fixture: {
    readonly boarderId: number;
    readonly targetId: number;
  }): CommandV7 => ({
    kind: "ATTACK",
    unitId: fixture.boarderId as never,
    targetUnitId: fixture.targetId as never,
  });

  it("is hunted no more once it is the hunter's own ship (seeds 517266, 874166, 910557)", () => {
    const fixture = scene(["DINOSAUR", "ORIGINAL"]);
    // A hatched dinosaur hit it earlier this turn: Pack Hunt applies to it.
    const hunted = checkedV7({
      ...fixture.state,
      huntedThisTurn: [fixture.targetId as never],
    });
    const result = acceptV7(hunted, 0, boardCommand(fixture));
    expect(result.events.map((event) => event.kind)).toContain("SHIP_BOARDED");
    expect(navalUnitV7(result.state, fixture.targetId).ownerId).toBe(
      seatV7(hunted, 0).id,
    );
    expect(result.state.huntedThisTurn).toEqual([]);
    expect(parseGameStateV7(JSON.parse(JSON.stringify(result.state)))).toEqual(
      result.state,
    );
  });

  it("keeps a hunted mark on another seat's unit", () => {
    const fixture = scene(["DINOSAUR", "ORIGINAL"]);
    const other = navalArenaV7({
      factions: ["DINOSAUR", "ORIGINAL"],
      technologies: [NAVAL_TECHS_V7, NAVAL_TECHS_V7],
      units: [
        { seat: 0, role: "PATROL_BOAT", at: BOARDER },
        { seat: 1, role: "PATROL_BOAT", at: TARGET },
        { seat: 1, role: "PATROL_BOAT", at: { x: 6, y: 6 } },
      ],
    });
    const bystander = navalUnitAtV7(other, { x: 6, y: 6 }).id;
    const hunted = checkedV7({
      ...patchNavalUnitV7(other, fixture.targetId, { hp: 3 }),
      huntedThisTurn: [fixture.targetId as never, bystander].sort(
        (left, right) => left - right,
      ),
    });
    const result = acceptV7(hunted, 0, boardCommand(fixture));
    expect(result.state.huntedThisTurn).toEqual([bystander]);
  });

  it("loses Sugar Rush when its new kind is not Candy (seeds 424877, 455536)", () => {
    const fixture = scene(["ORIGINAL", "CANDY"], "SUBMARINE");
    const rushed = checkedV7({
      ...fixture.state,
      sugarRush: [{ unitId: fixture.targetId as never, phase: "CRASHED" }],
    });
    const result = acceptV7(rushed, 0, boardCommand(fixture));
    expect(result.events.map((event) => event.kind)).toContain("SHIP_BOARDED");
    expect(navalUnitV7(result.state, fixture.targetId).ownerId).toBe(
      seatV7(rushed, 0).id,
    );
    expect(result.state.sugarRush).toEqual([]);
    expect(parseGameStateV7(JSON.parse(JSON.stringify(result.state)))).toEqual(
      result.state,
    );
  });
});

describe("Capture: an eliminated Cult seat's bitten daemon is Unbound clean (RULESET_7_CULTISTS.md section 13.1)", () => {
  it("drops the bite of a daemon the elimination lets loose (mission UNDEAD_6)", () => {
    // The Cult (seat 0) capital (8, 8); an Undead Fighter stands on it,
    // ready to capture, and has bitten the Cult's bound Horror.
    const field = withHorrorV7(
      cultFieldV7(
        [{ seat: 1, role: "FIGHTER", at: at(8, 8), captureEligible: true }],
        { factions: ["CULT", "UNDEAD"], activeSeat: 1 },
      ),
      0,
      at(5, 2),
    );
    const undeadId: PlayerId = seatIdV7(field, 1);
    const biter = unitAtV7(field, at(8, 8));
    const horror = unitAtV7(field, at(5, 2));
    const state = checkedV7({
      ...field,
      bitten: [
        { unitId: horror.id, biterPlayerId: undeadId, biterUnitId: biter.id },
      ],
    });
    const result = applyOkV7(state, undeadId, {
      kind: "CAPTURE",
      unitId: biter.id,
    });
    expect(result.events.map((event) => event.kind)).toContain(
      "PLAYER_ELIMINATED",
    );
    expect(
      need(result.state.units.find((unit) => unit.id === horror.id)).ownerId,
    ).toBe(NEUTRAL_OWNER_ID_V7);
    expect(result.state.bitten).toEqual([]);
    expect(parseGameStateV7(JSON.parse(JSON.stringify(result.state)))).toEqual(
      result.state,
    );
  });
});

describe("Grab: one Tentacle holds a unit at a time (RULESET_7_CULTISTS.md section 9.3)", () => {
  it("lets the Tentacle that slapped it last hold it, and the other let go (seed 432807)", () => {
    // Two Summoners; the first one's Tentacle on (5, 4) holds the Fighter
    // on (6, 5). The second calls one up on (7, 4), beside the Fighter.
    const field = withTentacleV7(
      cultFieldV7([
        { seat: 0, role: "CAPTAIN", at: at(5, 2) },
        { seat: 0, role: "CAPTAIN", at: at(8, 2) },
        { seat: 1, role: "FIGHTER", at: at(6, 5) },
      ]),
      at(5, 2),
      at(5, 4),
      { grabbed: at(6, 5) },
    );
    const fighter = unitAtV7(field, at(6, 5)).id;
    const first = unitAtV7(field, at(5, 4)).id;
    const risen = playV7(field, {
      kind: "TENTACLE",
      unitId: unitAtV7(field, at(8, 2)).id,
      at: at(7, 4),
    });
    const second = unitAtV7(risen.state, at(7, 4)).id;
    expect(
      risen.events
        .filter((event) => event.kind === "UNIT_GRABBED")
        .map((event) => event.unitId),
    ).toEqual([second]);
    expect(
      risen.state.cult.tentacles.map((entry) => [
        entry.unitId,
        entry.grabbedUnitId,
      ]),
    ).toEqual([
      [first, null],
      [second, fighter],
    ]);
  });
});

describe("A mission's curiosity in territory takes no building (MAP_CURIOSITIES.md section 4.3, CAMPAIGN.md section 10.9)", () => {
  /** TEST_CURIOSITIES at its start, seat 0 entitled to a Muster Monument. */
  function curiosityGrounds(): GameStateV7 {
    const mission = need(missionByIdV7("TEST_CURIOSITIES"));
    const built = buildMissionStateV7(
      mission,
      need(missionMatchSetupV7(mission)),
    );
    return checkedV7({
      ...built,
      players: built.players.map((player) =>
        player.seat === 0
          ? {
              ...player,
              achievementEntitlements: player.achievementEntitlements.map(
                (entry) =>
                  entry.achievement === "MUSTER"
                    ? { ...entry, unlocked: true }
                    : entry,
              ),
            }
          : player,
      ),
    });
  }
  // The Gate on (3, 2) lies in the territory of seat 0's city (2, 3).
  const GATE: CoordV7 = { x: 3, y: 2 };

  it("refuses a Monument on it as an invalid tile and never offers one there (mission TEST_CURIOSITIES)", () => {
    const state = curiosityGrounds();
    const tile = need(
      state.board.tiles.find(
        (item) => item.at.x === GATE.x && item.at.y === GATE.y,
      ),
    );
    expect(tile.territoryCityId).not.toBeNull();
    expect(state.curiosities.some((item) => item.kind === "GATE")).toBe(true);
    expect(
      rejectV7(state, 0, {
        kind: "BUILD_MONUMENT",
        achievement: "MUSTER",
        at: GATE,
      }),
    ).toEqual({ code: "INVALID_TILE", params: { action: "BUILD_MONUMENT" } });
    const offered = queryPlayerCommandsV7(
      viewForV7(state, seatV7(state, 0).id),
    ).filter((command) => command.kind === "BUILD_MONUMENT");
    expect(offered.length).toBeGreaterThan(0);
    expect(
      offered.some(
        (command) =>
          command.kind === "BUILD_MONUMENT" &&
          command.at.x === GATE.x &&
          command.at.y === GATE.y,
      ),
    ).toBe(false);
    // Elsewhere in the same city the Monument stands.
    const elsewhere = need(offered[0]);
    expect(applyCommandV7(state, seatV7(state, 0).id, elsewhere).accepted).toBe(
      true,
    );
  });

  it("refuses building, Fertile Ground, and Forest on a Grass-only kind, and nothing off a curiosity", () => {
    const curiosities = [
      { kind: "MOON_GUN" as const, at: { x: 4, y: 4 } },
      { kind: "GATE" as const, at: { x: 3, y: 2 } },
    ];
    expect(
      curiosityRefusesTileActionV7(curiosities, { x: 4, y: 4 }, "BUILD"),
    ).toBe(true);
    expect(
      curiosityRefusesTileActionV7(
        curiosities,
        { x: 4, y: 4 },
        "CULTIVATE_FOREST",
      ),
    ).toBe(true);
    expect(
      curiosityRefusesTileActionV7(
        curiosities,
        { x: 4, y: 4 },
        "REPLANT_FOREST",
      ),
    ).toBe(true);
    // A Gate may stand on Forest.
    expect(
      curiosityRefusesTileActionV7(
        curiosities,
        { x: 3, y: 2 },
        "REPLANT_FOREST",
      ),
    ).toBe(false);
    expect(
      curiosityRefusesTileActionV7(curiosities, { x: 5, y: 5 }, "BUILD"),
    ).toBe(false);
  });
});
