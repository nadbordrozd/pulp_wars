import { describe, expect, it } from "vitest";
import { chooseNormalCommandV7, inspectNormalStandV7 } from "../../src/ai/v7";
import {
  STAND_FALLS_V7,
  STAND_NOBODY_V7,
  STAND_PRIORITY_V7,
  standChoiceV7,
  type StandOfferV7,
} from "../../src/ai/v7-stand";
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
  sameV7,
  seatIdV7,
  unitAtV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at, fieldV7, withoutTechsV7 } from "../fixtures/v7-revision20";

/**
 * The stand (`pulp_wars-kali.10`, docs/architecture/NORMAL_AI.md "A garrison
 * that holds"): a Normal seat trains onto a threatened own center the unit
 * that the visible enemies can hurt the least, when they could kill the one
 * that is there or the one the city would train by itself.
 *
 * Boards: open Grass, 11 x 11, two seats: seat 0 (to move) with its capital
 * (8, 8) at level 1, seat 1 with (2, 8).
 */

const CAPITAL = at(8, 8);

function board(
  pieces: readonly GoblinPieceV7[],
  options: {
    readonly faction?: FactionIdV7;
    readonly coins: number;
    readonly techs?: readonly TechnologyIdV7[];
  },
): GameStateV7 {
  return fieldV7(pieces, {
    factions: [options.faction ?? "ORIGINAL", "ORIGINAL"],
    coins: options.coins,
    techs: { 0: options.techs ?? ["DRILL", "FORTIFICATION"], 1: ["DRILL"] },
  });
}

const foe = (
  where: CoordV7,
  role: GoblinPieceV7["role"] = "FIGHTER",
): GoblinPieceV7 => ({ seat: 1, role, at: where });
const own = (
  where: CoordV7,
  role: GoblinPieceV7["role"] = "FIGHTER",
  hp?: number,
): GoblinPieceV7 => ({
  seat: 0,
  role,
  at: where,
  ...(hp === undefined ? {} : { hp }),
});

const plan = (state: GameStateV7) =>
  inspectNormalStandV7(viewForV7(state, seatIdV7(state, 0)));

/** Seat 0's commands to its End Turn, each decided anew from its view. */
function turn(state: GameStateV7): {
  readonly commands: readonly CommandV7[];
  readonly priorities: readonly number[];
  readonly state: GameStateV7;
} {
  const commands: CommandV7[] = [];
  const priorities: number[] = [];
  let current = state;
  for (let step = 0; step < 60; step += 1) {
    const best = chooseNormalCommandV7(viewForV7(current, seatIdV7(current, 0)))
      .candidates[0];
    if (best === undefined) throw new Error("no candidate");
    commands.push(best.command);
    priorities.push(best.score.priority);
    if (best.command.kind === "END_TURN") break;
    current = applyOkV7(current, seatIdV7(current, 0), best.command).state;
  }
  return { commands, priorities, state: current };
}

/** Three enemies in reach of the capital: enough for a Fighter of 12 HP. */
const RAID = [foe(at(5, 8), "KNIGHT"), foe(at(5, 7)), foe(at(6, 6))];

describe("pulp_wars-kali.10: a garrison that would fall makes room", () => {
  it("a Goblin steps off the center and an Orc Brute takes it", () => {
    const start = board([own(CAPITAL), foe(at(6, 8)), foe(at(6, 7))], {
      faction: "GOBLIN",
      coins: 8,
    });
    const planned = plan(start);
    expect(planned?.role).toBe("GUARD");
    expect(planned?.now).toBeGreaterThanOrEqual(1);
    expect(planned?.danger).toBeLessThan(1);
    const played = turn(start);
    expect(played.commands.slice(0, 2).map((command) => command.kind)).toEqual([
      "MOVE",
      "TRAIN",
    ]);
    expect(played.priorities[0]).toBe(STAND_PRIORITY_V7);
    expect(unitAtV7(played.state, CAPITAL).role).toBe("GUARD");
    // The Goblin stands beside it: two defenders in place of one.
    const goblin = played.state.units.find(
      (unit) => unit.id === unitAtV7(start, CAPITAL).id,
    );
    expect(goblin === undefined || sameV7(goblin.at, CAPITAL)).toBe(false);
  });

  it("a badly wounded Fighter makes room for a whole one", () => {
    const start = board([own(CAPITAL, "FIGHTER", 3), foe(at(6, 8))], {
      coins: 2,
      techs: ["DRILL"],
    });
    const played = turn(start);
    const holder = unitAtV7(played.state, CAPITAL);
    expect(holder.role).toBe("FIGHTER");
    expect(holder.hp).toBe(holder.maxHp);
  });

  it("a garrison that holds stays, and so does one with no better to come", () => {
    // Two Fighters cannot kill a third in one turn.
    expect(
      plan(board([own(CAPITAL), foe(at(6, 8)), foe(at(6, 7))], { coins: 3 })),
    ).toBeNull();
    // The Raid can, and would kill the next Fighter as well.
    expect(plan(board([own(CAPITAL), ...RAID], { coins: 3 }))?.role).toBe(
      "GUARD",
    );
    expect(plan(board([own(CAPITAL), ...RAID], { coins: 2 }))).toBeNull();
    expect(plan(board([own(CAPITAL), ...RAID], { coins: 1 }))).toBeNull();
  });
});

describe("pulp_wars-kali.10: an empty center gets the unit that holds", () => {
  it("a Dwarf seat trains the unit that holds, not what its army is short of", () => {
    const start = fieldV7(
      [
        own(at(9, 9)),
        own(at(10, 9)),
        foe(at(4, 8), "KNIGHT"),
        foe(at(5, 6), "KNIGHT"),
      ],
      {
        factions: ["DWARF", "ORIGINAL"],
        coins: 9,
        techs: {
          0: withoutTechsV7("DWARF", "SCOUTING"),
          1: withoutTechsV7("ORIGINAL", "SCOUTING"),
        },
      },
    );
    const planned = plan(start);
    expect(planned?.step.kind).toBe("TRAIN");
    expect(planned?.now).toBeGreaterThanOrEqual(1);
    expect(planned?.danger).toBeLessThan(1);
    const played = turn(start);
    expect(played.commands[0]).toEqual(planned?.step);
    expect(unitAtV7(played.state, CAPITAL).role).toBe(planned?.role);
    // The new garrison is spent: nothing sends it off again this turn.
    expect(plan(played.state)).toBeNull();
  });
});

describe("pulp_wars-kali.10: who plans a stand", () => {
  it("the same view gives the same plan; Easy has none", () => {
    // Seat 1, the AI, to move: its capital is (2, 8).
    const start = fieldV7(
      [
        { seat: 1, role: "FIGHTER", at: at(2, 8), hp: 3 },
        { seat: 0, role: "FIGHTER", at: at(4, 8) },
      ],
      { factions: ["ORIGINAL", "ORIGINAL"], coins: 8, activeSeat: 1 },
    );
    const planOf = (state: GameStateV7) =>
      inspectNormalStandV7(viewForV7(state, seatIdV7(state, 1)));
    expect(planOf(start)).not.toBeNull();
    expect(planOf(start)).toEqual(planOf(start));
    expect(
      planOf({ ...start, setup: { ...start.setup, aiDifficulty: "EASY" } }),
    ).toBeNull();
  });

  it("the choice: the least danger, and clearly less than now", () => {
    const offer = (
      role: string,
      danger: number,
      cost: number,
    ): StandOfferV7<string> => ({ role, danger, cost });
    const offers = [
      offer("fighter", 1.2, 2),
      offer("guard", 0.6, 4),
      offer("tank", 0.6, 9),
    ];
    expect(standChoiceV7(1.2, offers)?.role).toBe("guard");
    // It holds as it is.
    expect(standChoiceV7(STAND_FALLS_V7 - 0.01, offers)).toBeNull();
    // Hardly better is not better.
    expect(standChoiceV7(1.2, [offer("fighter", 1.1, 2)])).toBeNull();
    // A unit that may fall still beats one that is hit three times over.
    expect(standChoiceV7(3, [offer("fighter", 1.5, 2)])?.role).toBe("fighter");
    // Into an empty center that nobody would get, not a hopeless one.
    expect(
      standChoiceV7(STAND_NOBODY_V7, [offer("fighter", 1.6, 2)]),
    ).toBeNull();
    expect(standChoiceV7(1.2, [])).toBeNull();
  });
});
