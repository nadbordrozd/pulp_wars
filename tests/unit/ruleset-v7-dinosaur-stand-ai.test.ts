import { describe, expect, it } from "vitest";
import { chooseNormalCommandV7 } from "../../src/ai/v7";
import {
  viewForV7,
  type CommandV7,
  type CoordV7,
  type GameStateV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import {
  applyOkV7,
  seatIdV7,
  unitAtV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at, fieldV7 } from "../fixtures/v7-revision20";

/**
 * The centers of a Dinosaur seat (`pulp_wars-kali.15`,
 * docs/architecture/NORMAL_AI.md "An Ankylosaurus stays on the center").
 *
 * Boards: open Grass, 11 x 11, two seats: Dinosaur seat 0 (to move) with its
 * capital (8, 8) at level 1, seat 1 with (2, 8). Nesting is known, so the
 * city can lay the Egg of an Ankylosaurus (5 Coins).
 */

const CAPITAL = at(8, 8);

const NESTING: readonly TechnologyIdV7[] = ["DRILL", "FORTIFICATION"];

const board = (pieces: readonly GoblinPieceV7[], coins: number): GameStateV7 =>
  fieldV7(pieces, {
    factions: ["DINOSAUR", "ORIGINAL"],
    coins,
    techs: { 0: NESTING, 1: ["DRILL"] },
  });

const own = (where: CoordV7, role: GoblinPieceV7["role"]): GoblinPieceV7 => ({
  seat: 0,
  role,
  at: where,
});
const foe = (where: CoordV7, role: GoblinPieceV7["role"]): GoblinPieceV7 => ({
  seat: 1,
  role,
  at: where,
});

/** The seat's commands to its End Turn, each decided anew from its view. */
function turn(
  state: GameStateV7,
  seat = 0,
): {
  readonly commands: readonly CommandV7[];
  readonly state: GameStateV7;
} {
  const commands: CommandV7[] = [];
  let current = state;
  for (let step = 0; step < 60; step += 1) {
    const best = chooseNormalCommandV7(
      viewForV7(current, seatIdV7(current, seat)),
    ).candidates[0];
    if (best === undefined) throw new Error("no candidate");
    commands.push(best.command);
    if (best.command.kind === "END_TURN") break;
    current = applyOkV7(current, seatIdV7(current, seat), best.command).state;
  }
  return { commands, state: current };
}

describe("pulp_wars-kali.15: an Ankylosaurus holds the center", () => {
  const RAID = [foe(at(5, 8), "KNIGHT"), foe(at(6, 7), "FIGHTER")];

  it("stays on it: the Egg its city could lay is no garrison", () => {
    const start = board([own(CAPITAL, "GUARD"), ...RAID], 6);
    const { commands, state } = turn(start);
    expect(commands.some((command) => command.kind === "TRAIN")).toBe(false);
    expect(unitAtV7(state, CAPITAL).role).toBe("GUARD");
  });

  it("takes the place of the Caveman on it", () => {
    const start = board(
      [own(CAPITAL, "FIGHTER"), own(at(9, 8), "GUARD"), ...RAID],
      6,
    );
    expect(unitAtV7(turn(start).state, CAPITAL).role).toBe("GUARD");
  });

  it("Easy seats play as they did", () => {
    // Seat 1, the AI, to move: its capital is (2, 8).
    const home = at(2, 8);
    const start = fieldV7(
      [
        { seat: 1, role: "GUARD", at: home },
        { seat: 0, role: "KNIGHT", at: at(5, 8) },
        { seat: 0, role: "FIGHTER", at: at(4, 7) },
      ],
      {
        factions: ["ORIGINAL", "DINOSAUR"],
        coins: 6,
        techs: { 0: ["DRILL"], 1: NESTING },
        activeSeat: 1,
      },
    );
    const easy: GameStateV7 = {
      ...start,
      setup: { ...start.setup, aiDifficulty: "EASY" },
    };
    expect(unitAtV7(turn(start, 1).state, home).role).toBe("GUARD");
    expect(unitAtV7(turn(easy, 1).state, home).role).toBe("FIGHTER");
  });
});
