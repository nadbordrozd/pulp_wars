import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  inspectNormalArmyV7,
  scoreCommandV7,
} from "../../src/ai/v7";
import {
  viewForV7,
  type CommandV7,
  type CoordV7,
  type GameStateV7,
  type PlayerViewV7,
} from "../../src/engine/index";
import {
  goblinArenaV7,
  unitAtV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";

/**
 * `pulp_wars-1yv7`: a Kaboom does not trade healthy own units for a nearly
 * dead or cheaper enemy (`goblinKaboomTradeRefusedV7`). In the five-AI game
 * of `pulp_wars-6lw6` (round 8) a full Goblin beside a Human Fighter with 2
 * HP left blew up, and the blast killed another full Goblin of its own: two
 * Goblins for a Fighter another Goblin could have finished. A blast with
 * one kill and no other enemy in it is refused when it kills own units and
 * the enemy (at its full value) is worth less than the units lost, or when
 * another own unit finishes the enemy with its ordinary attack. Several
 * enemies, or an enemy worth more than the units lost, still get the
 * blast.
 *
 * Boards (tests/fixtures/v7-goblin-arena.ts, a Goblin seat against a Human
 * seat, 11 by 11, every tile explored, every technology researched): one
 * decision each.
 */

const at = (x: number, y: number): CoordV7 => ({ x, y });

function arena(pieces: readonly GoblinPieceV7[]): {
  readonly state: GameStateV7;
  readonly view: PlayerViewV7;
} {
  const state = goblinArenaV7(["GOBLIN", "ORIGINAL"], pieces);
  const actor = state.turnOrder[state.activeSeatIndex];
  if (actor === undefined) throw new Error("active player missing");
  return { state, view: viewForV7(state, actor) };
}

const kaboomOf = (state: GameStateV7, where: CoordV7): CommandV7 => ({
  kind: "KABOOM",
  unitId: unitAtV7(state, where).id,
});

// The exploder at (4, 2) and a full Goblin of its own beside it at (3, 1):
// the blast (every tile around the exploder) kills both Goblins.
const EXPLODER = at(4, 2);
const NEIGHBOUR: GoblinPieceV7 = { seat: 0, role: "FIGHTER", at: at(3, 1) };

describe("pulp_wars-1yv7: a Kaboom does not trade healthy own units for a nearly dead enemy", () => {
  it("leaves a 2-HP Fighter to the Goblin that can finish it with an attack", () => {
    const { state, view } = arena([
      { seat: 0, role: "FIGHTER", at: EXPLODER },
      NEIGHBOUR,
      // Out of the blast, beside the Fighter.
      { seat: 0, role: "FIGHTER", at: at(5, 4) },
      { seat: 1, role: "FIGHTER", at: at(4, 3), hp: 2 },
    ]);
    expect(inspectNormalArmyV7(view).army).toBe(true);
    expect(scoreCommandV7(view, kaboomOf(state, EXPLODER)).priority).toBe(-1);
    const decision = chooseNormalCommandV7(view);
    expect(
      decision.candidates.some(
        (candidate) => candidate.command.kind === "KABOOM",
      ),
    ).toBe(false);
    const finisher = unitAtV7(state, at(5, 4)).id;
    expect(
      decision.candidates.find(
        (candidate) =>
          "unitId" in candidate.command &&
          candidate.command.unitId === finisher,
      )?.command,
    ).toEqual({
      kind: "ATTACK",
      unitId: finisher,
      targetUnitId: unitAtV7(state, at(4, 3)).id,
    });
  });

  it("does not spend two full Goblins on one Fighter, finisher or not", () => {
    const { state, view } = arena([
      { seat: 0, role: "FIGHTER", at: EXPLODER },
      NEIGHBOUR,
      { seat: 1, role: "FIGHTER", at: at(4, 3), hp: 2 },
    ]);
    expect(scoreCommandV7(view, kaboomOf(state, EXPLODER)).priority).toBe(-1);
  });

  it("a blast into two enemies that kills both still goes, own Goblin and all", () => {
    const { state, view } = arena([
      { seat: 0, role: "FIGHTER", at: EXPLODER },
      NEIGHBOUR,
      { seat: 0, role: "FIGHTER", at: at(5, 4) },
      { seat: 1, role: "FIGHTER", at: at(4, 3), hp: 2 },
      { seat: 1, role: "MARKSMAN", at: at(5, 3), hp: 3 },
    ]);
    expect(scoreCommandV7(view, kaboomOf(state, EXPLODER)).priority).toBe(1181);
  });

  it("a lone Goblin still trades itself for a wounded Knight no other unit can finish", () => {
    // A Knight (9 Coins) with 3 HP, no own unit in the blast.
    const { state, view } = arena([
      { seat: 0, role: "FIGHTER", at: EXPLODER },
      { seat: 1, role: "KNIGHT", at: at(4, 3), hp: 3 },
    ]);
    expect(scoreCommandV7(view, kaboomOf(state, EXPLODER)).priority).toBe(1178);
  });

  it("but not when another Goblin finishes the Knight with its attack", () => {
    // The Knight with 1 HP: the Goblin at (5, 4) kills it and lives.
    const { state, view } = arena([
      { seat: 0, role: "FIGHTER", at: EXPLODER },
      { seat: 0, role: "FIGHTER", at: at(5, 4) },
      { seat: 1, role: "KNIGHT", at: at(4, 3), hp: 1 },
    ]);
    expect(scoreCommandV7(view, kaboomOf(state, EXPLODER)).priority).toBe(-1);
  });
});
