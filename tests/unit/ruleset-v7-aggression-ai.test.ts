import { afterEach, describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  chooseNormalTurnCommandV7,
  inspectNormalArmyV7,
} from "../../src/ai/v7";
import {
  ARMY_AGGRESSION_DEFAULT_V7,
  ARMY_AGGRESSION_LEVELS_V7,
  armyAggressionAcceptsV7,
  armyAggressionV7,
  setArmyAggressionV7,
} from "../../src/ai/v7-army";
import {
  viewForV7,
  type CommandV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import {
  applyOkV7,
  seatIdV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at, fieldV7, patchTileV7 } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-181t`: the Normal AI's aggression (the user, 2026-12-15: "the
 * AI is not aggressive enough ... attacking a stronger unit when you'll
 * take damage and not kill it outright often doesn't make sense. but if
 * your unit has lots of hp or you have the numbers then it does make sense
 * to do it esp if you're trying to capture a city").
 *
 * An attack that does not kill and that the exchange filter refuses (it
 * deals no more than 0.8 of what it takes) is taken when the attacker has
 * HP to spare, when the side's units that can hit the target this turn
 * (own and allied) kill it together, and on easier bars against the
 * garrison of a hostile city; a seat whose side outweighs a known hostile
 * seat (dominance) commits sooner and marches in smaller waves.
 *
 * Boards (tests/fixtures/v7-goblin-arena.ts, open Grass, every tile
 * explored): three seats, capitals (2, 2) the player (seat 0), (11, 11)
 * and (11, 2) the allied AI seats 1 and 2 of a Cooperative match. Open
 * Grass previews (Human units): a Fighter (12 HP) on a Guard (17) deals 4
 * and takes 8, on a Swordsman (15) 4 and 6; a Guard on a Fighter deals 3
 * and takes 5. No match is played: each test runs one decision or one turn.
 */

const HUMANS3: readonly FactionIdV7[] = ["ORIGINAL", "ORIGINAL", "ORIGINAL"];

afterEach(() => {
  setArmyAggressionV7(ARMY_AGGRESSION_DEFAULT_V7);
});

/** The arena without its villages (no errand draws a unit away). */
function bare(state: GameStateV7): GameStateV7 {
  let next = state;
  for (const tile of state.board.tiles)
    if (tile.site === "VILLAGE")
      next = patchTileV7(next, tile.at, { site: null });
  return next;
}

/** A Cooperative field: the player is seat 0, the AI seats are allies. */
function coalition(pieces: readonly GoblinPieceV7[]): GameStateV7 {
  const techs: Record<number, readonly TechnologyIdV7[]> = {};
  HUMANS3.forEach((_faction, seat) => {
    techs[seat] = ["DRILL"];
  });
  return bare(
    fieldV7(pieces, {
      factions: HUMANS3,
      aiMode: "COOPERATIVE",
      coins: 0,
      activeSeat: 1,
      techs,
    }),
  );
}

/** Seat `seat` plays its turn with the Normal policy. */
function policyTurn(
  start: GameStateV7,
  seat: number,
): { readonly commands: readonly CommandV7[]; readonly state: GameStateV7 } {
  const actor = seatIdV7(start, seat);
  const commands: CommandV7[] = [];
  let state = start;
  for (let accepted = 0; accepted < 128; accepted += 1) {
    const view = viewForV7(state, actor);
    const command = chooseNormalTurnCommandV7(
      view,
      accepted,
      128,
      chooseNormalCommandV7(view),
    );
    if (command === null) throw new Error("no command");
    commands.push(command);
    if (command.kind === "END_TURN") return { commands, state };
    state = applyOkV7(state, actor, command).state;
  }
  throw new Error("the turn did not end");
}

/** The attacks of a turn on units of seat 0 (the player). */
function attacksOnPlayer(
  start: GameStateV7,
  seat = 1,
): readonly Extract<CommandV7, { kind: "ATTACK" }>[] {
  const human = seatIdV7(start, 0);
  return policyTurn(start, seat).commands.filter(
    (command): command is Extract<CommandV7, { kind: "ATTACK" }> =>
      command.kind === "ATTACK" &&
      start.units.find((unit) => unit.id === command.targetUnitId)?.ownerId ===
        human,
  );
}

const distance = (left: CoordV7, right: CoordV7): number =>
  Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));

/** The summed distance of a seat's land units to `to`. */
function spread(state: GameStateV7, seat: number, to: CoordV7): number {
  const owner = seatIdV7(state, seat);
  return state.units
    .filter((unit) => unit.ownerId === owner && unit.form === "LAND")
    .reduce((total, unit) => total + distance(unit.at, to), 0);
}

const PLAYER_CAPITAL = at(2, 2);

describe("pulp_wars-181t: the aggression rule (armyAggressionAcceptsV7)", () => {
  const moderate = ARMY_AGGRESSION_LEVELS_V7.MODERATE;
  const lone = {
    gang: 0,
    city: false,
  };

  it("plays the high level by default", () => {
    expect(ARMY_AGGRESSION_DEFAULT_V7).toBe("HIGH");
    expect(armyAggressionV7().id).toBe("HIGH");
  });

  it("refuses a lone chip on a stronger unit that hurts the attacker badly", () => {
    // A Fighter on a Guard: 4 dealt, 8 taken, 4 of 12 HP left.
    expect(
      armyAggressionAcceptsV7(
        {
          ...lone,
          dealt: 4,
          taken: 8,
          attackerHp: 12,
          attackerMaxHp: 12,
          targetHp: 17,
        },
        moderate,
      ),
    ).toBe(false);
  });

  it("takes the exchange when the attacker keeps plenty of HP", () => {
    // A Guard on a Fighter: 3 dealt, 5 taken, 12 of 17 HP left (70%).
    expect(
      armyAggressionAcceptsV7(
        {
          ...lone,
          dealt: 3,
          taken: 5,
          attackerHp: 17,
          attackerMaxHp: 17,
          targetHp: 12,
        },
        moderate,
      ),
    ).toBe(true);
    // A wounded Guard (9 HP) keeps 4 of 17: no.
    expect(
      armyAggressionAcceptsV7(
        {
          ...lone,
          dealt: 3,
          taken: 5,
          attackerHp: 9,
          attackerMaxHp: 17,
          targetHp: 12,
        },
        moderate,
      ),
    ).toBe(false);
  });

  it("takes it when this turn's hitters kill the target together", () => {
    const fighterOnSwordsman = {
      dealt: 4,
      taken: 6,
      attackerHp: 12,
      attackerMaxHp: 12,
      targetHp: 15,
      city: false,
    };
    expect(
      armyAggressionAcceptsV7({ ...fighterOnSwordsman, gang: 8 }, moderate),
    ).toBe(false);
    expect(
      armyAggressionAcceptsV7({ ...fighterOnSwordsman, gang: 12 }, moderate),
    ).toBe(true);
  });

  it("lowers both bars against the garrison of a hostile city", () => {
    const fighterOnGarrison = {
      dealt: 4,
      taken: 6,
      attackerHp: 12,
      attackerMaxHp: 12,
      targetHp: 15,
      gang: 8,
    };
    expect(
      armyAggressionAcceptsV7(
        { ...fighterOnGarrison, city: false, attackerHp: 11 },
        moderate,
      ),
    ).toBe(false);
    // 12 of 15 HP together is 80%, above the city's 75%.
    expect(
      armyAggressionAcceptsV7(
        { ...fighterOnGarrison, city: true, attackerHp: 11 },
        moderate,
      ),
    ).toBe(true);
  });

  it("never takes an attack that kills the attacker without a kill, and the current level takes nothing", () => {
    expect(
      armyAggressionAcceptsV7(
        {
          dealt: 4,
          taken: 12,
          attackerHp: 12,
          attackerMaxHp: 12,
          targetHp: 15,
          gang: 30,
          city: true,
        },
        ARMY_AGGRESSION_LEVELS_V7.HIGH,
      ),
    ).toBe(false);
    expect(
      armyAggressionAcceptsV7(
        {
          dealt: 3,
          taken: 5,
          attackerHp: 17,
          attackerMaxHp: 17,
          targetHp: 12,
          gang: 30,
          city: true,
        },
        ARMY_AGGRESSION_LEVELS_V7.CURRENT,
      ),
    ).toBe(false);
  });

  it("orders the levels: high takes more than moderate", () => {
    // A Fighter on a Swordsman with 8 more in reach: 12 of 15 (80%) clears
    // the high level's 75% but not the moderate level's 100%. Alone (half
    // its HP left) neither level takes it.
    const fighterOnSwordsman = {
      dealt: 4,
      taken: 6,
      attackerHp: 12,
      attackerMaxHp: 12,
      targetHp: 15,
      gang: 8,
      city: false,
    };
    expect(
      armyAggressionAcceptsV7(
        { ...fighterOnSwordsman, gang: 0 },
        ARMY_AGGRESSION_LEVELS_V7.HIGH,
      ),
    ).toBe(false);
    expect(armyAggressionAcceptsV7(fighterOnSwordsman, moderate)).toBe(false);
    expect(
      armyAggressionAcceptsV7(
        fighterOnSwordsman,
        ARMY_AGGRESSION_LEVELS_V7.HIGH,
      ),
    ).toBe(true);
  });
});

describe("pulp_wars-181t: attacks on the board", () => {
  it("at the default level a lone Fighter that would keep only half its HP does not chip at a Swordsman", () => {
    // 4 dealt, 6 taken, 6 of 12 HP left: under the 60% bar ("lots of HP").
    const state = coalition([
      { seat: 0, role: "SWORDSMAN", at: at(6, 6) },
      { seat: 1, role: "FIGHTER", at: at(7, 7) },
    ]);
    expect(attacksOnPlayer(state)).toEqual([]);
  });

  it("a lone Fighter does not chip at a Guard", () => {
    const state = coalition([
      { seat: 0, role: "GUARD", at: at(6, 6) },
      { seat: 1, role: "FIGHTER", at: at(7, 7) },
    ]);
    expect(attacksOnPlayer(state)).toEqual([]);
  });

  it("at the default level a healthy Guard takes the exchange with a Fighter; the current level does not", () => {
    // 3 dealt, 5 taken, 12 of 17 HP left (70%): plenty of HP.
    const pieces: readonly GoblinPieceV7[] = [
      { seat: 0, role: "FIGHTER", at: at(6, 6) },
      { seat: 1, role: "GUARD", at: at(7, 7) },
    ];
    expect(attacksOnPlayer(coalition(pieces)).length).toBeGreaterThan(0);
    setArmyAggressionV7("CURRENT");
    expect(attacksOnPlayer(coalition(pieces))).toEqual([]);
  });

  it("four Fighters gang up on a Swordsman and kill it; at the moderate level two do not chip at it", () => {
    setArmyAggressionV7("MODERATE");
    const swordsman: GoblinPieceV7 = {
      seat: 0,
      role: "SWORDSMAN",
      at: at(6, 6),
    };
    const two: readonly GoblinPieceV7[] = [
      { seat: 1, role: "FIGHTER", at: at(7, 7) },
      { seat: 1, role: "FIGHTER", at: at(7, 6) },
    ];
    expect(attacksOnPlayer(coalition([swordsman, ...two]))).toEqual([]);
    const four = coalition([
      swordsman,
      ...two,
      { seat: 1, role: "FIGHTER", at: at(6, 7) },
      { seat: 1, role: "FIGHTER", at: at(5, 7) },
    ]);
    const turn = policyTurn(four, 1);
    const target = four.units.find((unit) => unit.role === "SWORDSMAN");
    expect(
      turn.commands.filter((command) => command.kind === "ATTACK").length,
    ).toBeGreaterThan(1);
    expect(turn.state.units.some((unit) => unit.id === target?.id)).toBe(false);
  });

  it("counts the allies' units beside the target in a Cooperative match", () => {
    setArmyAggressionV7("MODERATE");
    const pieces: readonly GoblinPieceV7[] = [
      { seat: 0, role: "SWORDSMAN", at: at(6, 6) },
      { seat: 1, role: "FIGHTER", at: at(7, 7) },
      { seat: 1, role: "FIGHTER", at: at(7, 6) },
    ];
    expect(attacksOnPlayer(coalition(pieces))).toEqual([]);
    const allied = coalition([
      ...pieces,
      { seat: 2, role: "FIGHTER", at: at(5, 6) },
      { seat: 2, role: "FIGHTER", at: at(5, 5) },
    ]);
    expect(attacksOnPlayer(allied).length).toBeGreaterThan(0);
  });

  it("pushes on the garrison of a hostile city on easier bars", () => {
    // The player's Swordsman on his capital (2, 2) and a Fighter beside it:
    // the Fighter keeps half its HP, above the city's bar (40%) and below
    // the field's (60%).
    const pieces: readonly GoblinPieceV7[] = [
      { seat: 0, role: "SWORDSMAN", at: PLAYER_CAPITAL },
      { seat: 1, role: "FIGHTER", at: at(3, 3) },
    ];
    setArmyAggressionV7("CURRENT");
    expect(attacksOnPlayer(coalition(pieces))).toEqual([]);
    setArmyAggressionV7("MODERATE");
    expect(attacksOnPlayer(coalition(pieces)).length).toBeGreaterThan(0);
    // The same Fighter beside a Swordsman in the field: no chip.
    const field = coalition([
      { seat: 0, role: "SWORDSMAN", at: at(6, 6) },
      { seat: 1, role: "FIGHTER", at: at(7, 7) },
    ]);
    expect(attacksOnPlayer(field)).toEqual([]);
  });
});

describe("pulp_wars-181t: dominance and the advance", () => {
  const army = (state: GameStateV7, seat: number) =>
    inspectNormalArmyV7(viewForV7(state, seatIdV7(state, seat)));

  it("a side that outweighs a known weak seat is dominant; against an army it is not", () => {
    const weak = coalition([
      { seat: 1, role: "FIGHTER", at: at(9, 9) },
      { seat: 1, role: "FIGHTER", at: at(10, 9) },
      { seat: 2, role: "FIGHTER", at: at(10, 3) },
    ]);
    expect(army(weak, 1).dominant).toBe(true);
    const strong = coalition([
      { seat: 0, role: "SWORDSMAN", at: at(3, 3) },
      { seat: 0, role: "SWORDSMAN", at: at(3, 4) },
      { seat: 0, role: "GUARD", at: at(4, 3) },
      { seat: 1, role: "FIGHTER", at: at(9, 9) },
      { seat: 1, role: "FIGHTER", at: at(10, 9) },
      { seat: 2, role: "FIGHTER", at: at(10, 3) },
    ]);
    expect(army(strong, 1).dominant).toBe(false);
    setArmyAggressionV7("CURRENT");
    expect(army(weak, 1).dominant).toBe(false);
  });

  it("a dominant side commits on a position it outweighs by less than the usual margin", () => {
    // Two Swordsmen of the player (78); two Knights of seat 1 beside them
    // (98, 126%) and four allied Fighters far off (the side: 178, 228%).
    const state = coalition([
      { seat: 0, role: "SWORDSMAN", at: at(5, 5) },
      { seat: 0, role: "SWORDSMAN", at: at(5, 6) },
      { seat: 1, role: "KNIGHT", at: at(6, 7) },
      { seat: 1, role: "KNIGHT", at: at(8, 7) },
      { seat: 2, role: "FIGHTER", at: at(13, 13) },
      { seat: 2, role: "FIGHTER", at: at(12, 13) },
      { seat: 2, role: "FIGHTER", at: at(13, 12) },
      { seat: 2, role: "FIGHTER", at: at(13, 11) },
    ]);
    setArmyAggressionV7("CURRENT");
    expect(army(state, 1).positions.map((entry) => entry.mode)).toEqual([
      "STAGE",
    ]);
    setArmyAggressionV7("MODERATE");
    expect(army(state, 1).dominant).toBe(true);
    // 126% of the position is past the dominant 120% (150% x 80%).
    expect(army(state, 1).positions.map((entry) => entry.mode)).toEqual([
      "COMMIT",
    ]);
  });

  it("a dominant seat walks up to the weak player's unit from six tiles instead of marching past it", () => {
    // The player's Swordsman (3, 12), six tiles from seat 1's two
    // Swordsmen, past the usual approach radius (5) and inside the
    // dominant one (8); the side outweighs the player 3 to 1.
    const swordsman = at(3, 12);
    const state = coalition([
      { seat: 0, role: "SWORDSMAN", at: swordsman },
      { seat: 1, role: "SWORDSMAN", at: at(9, 6) },
      { seat: 1, role: "SWORDSMAN", at: at(10, 6) },
      { seat: 2, role: "FIGHTER", at: at(11, 3) },
    ]);
    setArmyAggressionV7("CURRENT");
    const marched = policyTurn(state, 1).state;
    setArmyAggressionV7("MODERATE");
    expect(army(state, 1).dominant).toBe(true);
    const approached = policyTurn(state, 1).state;
    expect(spread(approached, 1, swordsman)).toBeLessThan(
      spread(marched, 1, swordsman),
    );
  });
});
