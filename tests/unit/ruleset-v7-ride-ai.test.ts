import { describe, expect, it } from "vitest";
import { chooseNormalCommandV7 } from "../../src/ai/v7";
import {
  RIDE_OPENING_PRIORITY_V7,
  RIDE_PRIORITY_V7,
  ridesV7,
  type RideLinkV7,
} from "../../src/ai/v7-ride";
import {
  viewForV7,
  type CommandV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
} from "../../src/engine/index";
import type { UnitId } from "../../src/engine/model/ids";
import {
  applyOkV7,
  seatIdV7,
  unitAtV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at, fieldV7, unexploreV7 } from "../fixtures/v7-revision20";

/**
 * The ride (`pulp_wars-kali.4`, docs/architecture/NORMAL_AI.md "The AI's
 * Knights ride"): a Normal seat's unit with Overrun plans its whole chain of
 * kills, begins it before any other unit hits, and leaves its center for it
 * when the center can spare it.
 *
 * Boards: open Grass, 11 x 11, two seats, capitals (8, 8) seat 0 (Humans, to
 * move) and (2, 8) seat 1.
 */

const PRIORITIES: readonly number[] = [
  RIDE_PRIORITY_V7,
  RIDE_OPENING_PRIORITY_V7,
];

function board(
  pieces: readonly GoblinPieceV7[],
  options: {
    readonly coins?: number;
    readonly factions?: readonly FactionIdV7[];
  } = {},
): GameStateV7 {
  return fieldV7(pieces, {
    factions: options.factions ?? ["ORIGINAL", "ORIGINAL"],
    coins: options.coins ?? 0,
    // No Monument on offer whose level would pay for a unit.
    techs: { 0: ["DRILL"] },
  });
}

const foe = (
  where: CoordV7,
  role: GoblinPieceV7["role"] = "MARKSMAN",
): GoblinPieceV7 => ({ seat: 1, role, at: where });
const own = (
  where: CoordV7,
  role: GoblinPieceV7["role"] = "KNIGHT",
  hp?: number,
): GoblinPieceV7 => ({
  seat: 0,
  role,
  at: where,
  ...(hp === undefined ? {} : { hp }),
});

/** Seat 0's best command and its priority. */
function first(state: GameStateV7): { command: CommandV7; priority: number } {
  const view = viewForV7(state, seatIdV7(state, 0));
  const decision = chooseNormalCommandV7(view);
  const best = decision.candidates[0];
  if (best === undefined) throw new Error("no candidate");
  return { command: best.command, priority: best.score.priority };
}

/** Seat 0's commands to its End Turn, each decided anew from its view. */
function turn(state: GameStateV7): {
  readonly commands: readonly CommandV7[];
  readonly priorities: readonly number[];
  readonly state: GameStateV7;
} {
  const seat = seatIdV7(state, 0);
  const commands: CommandV7[] = [];
  const priorities: number[] = [];
  let current = state;
  for (let step = 0; step < 60; step += 1) {
    const next = first(current);
    commands.push(next.command);
    priorities.push(next.priority);
    if (next.command.kind === "END_TURN") break;
    current = applyOkV7(current, seat, next.command).state;
  }
  return { commands, priorities, state: current };
}

const foes = (state: GameStateV7): number =>
  state.units.filter((unit) => unit.ownerId === seatIdV7(state, 1)).length;

// A bent line of six Marksmen: the rider has one way through them all.
const LINE = [at(5, 4), at(6, 4), at(7, 5), at(6, 6), at(5, 6), at(4, 6)];

describe("pulp_wars-kali.4: a Knight rides its whole chain", () => {
  it("kills the whole line in one turn, one step after the other", () => {
    const start = board([own(at(3, 3)), ...LINE.map((where) => foe(where))]);
    const knight = unitAtV7(start, at(3, 3)).id;
    const played = turn(start);
    expect(foes(played.state)).toBe(0);
    // The ride is not dropped for anything else half way: the Move, then six
    // hits, all of them the Knight's, all as steps of the ride.
    const ride = played.commands.slice(0, LINE.length + 1);
    expect(ride.map((command) => command.kind)).toEqual([
      "MOVE",
      ...LINE.map(() => "ATTACK"),
    ]);
    for (const command of ride)
      expect("unitId" in command && command.unitId).toBe(knight);
    expect(
      played.priorities
        .slice(0, ride.length)
        .every((priority) => PRIORITIES.includes(priority)),
    ).toBe(true);
  });

  it("other units leave the first link to the rider", () => {
    // Two Fighters and a Catapult could hit the line at once.
    const start = board([
      own(at(3, 3)),
      own(at(4, 4), "FIGHTER"),
      own(at(4, 5), "FIGHTER"),
      own(at(3, 5), "CATAPULT"),
      ...LINE.map((where) => foe(where)),
    ]);
    const knight = unitAtV7(start, at(3, 3)).id;
    const played = turn(start);
    const hits = played.commands.filter((command) => command.kind === "ATTACK");
    expect(hits.length).toBe(LINE.length);
    expect(hits.every((command) => command.unitId === knight)).toBe(true);
    expect(foes(played.state)).toBe(0);
  });

  it("another unit first opens the way the rider cannot", () => {
    // A Guard holds the middle of the row: the Knight does not kill it, and
    // two Marksmen before it are no ride. The Catapult weakens it first.
    const row = [
      foe(at(5, 4)),
      foe(at(5, 5)),
      { seat: 1, role: "GUARD" as const, at: at(5, 6) },
      foe(at(5, 7)),
      foe(at(5, 8)),
    ];
    const start = board([own(at(3, 3)), own(at(3, 6), "CATAPULT"), ...row]);
    const opening = first(start);
    expect(opening.priority).toBe(RIDE_OPENING_PRIORITY_V7);
    expect(opening.command).toMatchObject({
      kind: "ATTACK",
      unitId: unitAtV7(start, at(3, 6)).id,
      targetUnitId: unitAtV7(start, at(5, 6)).id,
    });
    const played = turn(start);
    expect(foes(played.state)).toBe(0);
  });

  it("the same view gives the same step, and the ride goes on in the dark", () => {
    // The end of the line lies in the dark: the ride grows as it comes in
    // sight, and no step is refused.
    const start = unexploreV7(
      board([own(at(3, 3)), ...LINE.map((where) => foe(where))]),
      0,
      [at(4, 6), at(5, 6), at(4, 7), at(5, 7), at(6, 7), at(3, 7)],
    );
    expect(first(start)).toEqual(first(start));
    expect(foes(turn(start).state)).toBe(0);
  });

  it("Easy knows no ride", () => {
    const start = fieldV7(
      [
        { seat: 1, role: "KNIGHT", at: at(3, 3) },
        ...LINE.map((where) => ({
          seat: 0,
          role: "MARKSMAN" as const,
          at: where,
        })),
      ],
      { factions: ["ORIGINAL", "ORIGINAL"], coins: 0, activeSeat: 1 },
    );
    const best = (state: GameStateV7) =>
      chooseNormalCommandV7(viewForV7(state, seatIdV7(state, 1))).candidates;
    expect(PRIORITIES).toContain(best(start)[0]?.score.priority);
    const easy: GameStateV7 = {
      ...start,
      setup: { ...start.setup, aiDifficulty: "EASY" },
    };
    for (const candidate of best(easy))
      expect(PRIORITIES).not.toContain(candidate.score.priority);
  });
});

describe("pulp_wars-kali.4: the garrison and the ride", () => {
  const near = [at(7, 6), at(6, 5), at(6, 4)];
  // Out of the ride's way, and in reach of the center.
  const raider = foe(at(9, 5), "RAIDER");

  it("rides when the ride kills all that threatens the center", () => {
    const start = board([own(at(8, 8)), ...near.map((where) => foe(where))]);
    expect(PRIORITIES).toContain(first(start).priority);
    expect(foes(turn(start).state)).toBe(0);
  });

  it("stays when another enemy threatens it and nobody can step in", () => {
    const start = board([
      own(at(8, 8)),
      raider,
      ...near.map((where) => foe(where)),
    ]);
    const knight = unitAtV7(start, at(8, 8)).id;
    const played = turn(start);
    for (const priority of played.priorities)
      expect(PRIORITIES).not.toContain(priority);
    expect(played.state.units.find((unit) => unit.id === knight)?.at).toEqual(
      at(8, 8),
    );
  });

  it("rides when the city can train a garrison in its place", () => {
    const start = board(
      [own(at(8, 8)), raider, ...near.map((where) => foe(where))],
      { coins: 4 },
    );
    expect(PRIORITIES).toContain(first(start).priority);
    const end = turn(start).state;
    expect(foes(end)).toBe(1);
    expect(unitAtV7(end, at(8, 8)).ownerId).toBe(seatIdV7(end, 0));
  });

  it("rides when another unit steps onto the center", () => {
    const start = board([
      own(at(8, 8)),
      own(at(9, 9), "FIGHTER"),
      raider,
      ...near.map((where) => foe(where)),
    ]);
    expect(PRIORITIES).toContain(first(start).priority);
    const end = turn(start).state;
    expect(foes(end)).toBeLessThanOrEqual(1);
    expect(unitAtV7(end, at(8, 8)).role).toBe("FIGHTER");
  });

  it("a ride that decides the battle leaves the center bare", () => {
    const crowd = [at(5, 4), at(5, 5), at(4, 4), at(4, 5)];
    const start = board([
      own(at(8, 8)),
      raider,
      ...near.map((where) => foe(where)),
      ...crowd.map((where) => foe(where)),
    ]);
    expect(PRIORITIES).toContain(first(start).priority);
    expect(foes(turn(start).state)).toBe(1);
  });
});

describe("pulp_wars-kali.4: other riders, other enemies", () => {
  it("shooters open a line that no single unit could ride through", () => {
    // A Guard between two Swordsmen: the Knight kills none of them fresh.
    const line = [
      foe(at(5, 1), "SWORDSMAN"),
      foe(at(5, 2), "GUARD"),
      foe(at(5, 3), "SWORDSMAN"),
    ];
    const start = board([
      own(at(8, 3)),
      own(at(8, 2), "CATAPULT"),
      own(at(7, 1), "MARKSMAN"),
      own(at(7, 3), "MARKSMAN"),
      own(at(6, 1), "FIGHTER"),
      own(at(6, 3), "FIGHTER"),
      ...line,
    ]);
    const knight = unitAtV7(start, at(8, 3)).id;
    const played = turn(start);
    expect(foes(played.state)).toBe(0);
    const kills = played.commands.filter(
      (command) => command.kind === "ATTACK" && command.unitId === knight,
    );
    expect(kills.length).toBeGreaterThanOrEqual(2);
  });

  it("a Vampire feasts: two kills, then no more", () => {
    const start = board(
      [own(at(3, 3)), ...LINE.map((where) => ({ ...foe(where), hp: 5 }))],
      { factions: ["UNDEAD", "ORIGINAL"] },
    );
    const vampire = unitAtV7(start, at(3, 3)).id;
    const played = turn(start);
    const kills = played.commands.filter(
      (command) => command.kind === "ATTACK" && command.unitId === vampire,
    );
    expect(PRIORITIES).toContain(first(start).priority);
    expect(kills.length).toBe(2);
    expect(foes(played.state)).toBe(LINE.length - 2);
  });

  it("an Idol Bearer it has killed no longer holds the rider in awe", () => {
    // Beside a standing Idol Bearer only the Bearer can be hit.
    const line = [at(5, 5), at(5, 4), at(5, 3), at(5, 2)];
    const start = board(
      [
        own(at(4, 7)),
        foe(at(5, 5), "GUARD"),
        ...line.slice(1).map((where) => foe(where, "CAPTAIN")),
      ],
      { factions: ["ORIGINAL", "CULT"] },
    );
    const state: GameStateV7 = {
      ...start,
      units: start.units.map((unit) =>
        unit.ownerId === seatIdV7(start, 1) ? { ...unit, hp: 5 } : unit,
      ),
    };
    expect(PRIORITIES).toContain(first(state).priority);
    expect(foes(turn(state).state)).toBe(0);
  });
});

describe("pulp_wars-kali.4: a poor ride is none", () => {
  it("one kill in the enemy's reach is no ride", () => {
    const start = board([
      own(at(3, 3)),
      foe(at(6, 5), "FIGHTER"),
      foe(at(8, 6), "KNIGHT"),
      foe(at(8, 7), "KNIGHT"),
    ]);
    expect(PRIORITIES).not.toContain(first(start).priority);
  });

  it("three cheap kills do not pay for a Tyrannosaurus sure to die", () => {
    const cheap = [at(5, 4), at(5, 5), at(5, 6)];
    const guards = [at(7, 5), at(7, 6), at(7, 7), at(6, 8), at(5, 8)];
    const pieces = (hp: number): GoblinPieceV7[] => [
      own(at(4, 3), "KNIGHT", hp),
      ...cheap.map((where) => foe(where, "FIGHTER")),
      ...guards.map((where) => foe(where, "SWORDSMAN")),
    ];
    const factions: readonly FactionIdV7[] = ["DINOSAUR", "ORIGINAL"];
    expect(PRIORITIES).not.toContain(
      first(board(pieces(3), { factions })).priority,
    );
  });
});

describe("ridesV7: the search", () => {
  const link = (targetId: number, value = 2): RideLinkV7 => ({
    targetId: targetId as UnitId,
    end: String(targetId),
    value,
    toll: 0,
    last: false,
    also: [],
  });

  it("finds the way through a whole crowd", () => {
    // Twenty-five enemies in a square of five by five.
    const beside = (tile: number): RideLinkV7[] => {
      const x = tile % 5;
      const y = Math.floor(tile / 5);
      const found: RideLinkV7[] = [];
      for (let dy = -1; dy <= 1; dy += 1)
        for (let dx = -1; dx <= 1; dx += 1)
          if (
            (dx !== 0 || dy !== 0) &&
            x + dx >= 0 &&
            x + dx < 5 &&
            y + dy >= 0 &&
            y + dy < 5
          )
            found.push(link(tile + dx + 5 * dy));
      return found;
    };
    const best = ridesV7(
      [{ links: [link(0)], command: () => "begin" }],
      (tile) => beside(Number(tile)),
      10,
    )[0];
    expect(best?.kills).toBe(25);
    expect(new Set(best?.targets).size).toBe(25);
  });

  it("ends where a blast kills the rider or it does not advance", () => {
    const chain = new Map<string, RideLinkV7[]>([
      ["1", [{ ...link(2), toll: 6, also: [9 as UnitId] }]],
      ["2", [{ ...link(3), toll: 6 }]],
      ["3", [link(4)]],
    ]);
    const rides = ridesV7(
      [{ links: [link(1)], command: () => "begin" }],
      (tile) => chain.get(tile) ?? [],
      10,
    );
    expect(rides[0]).toMatchObject({ kills: 4, hp: -2, end: "3" });
    expect(rides.some((ride) => ride.end === "4")).toBe(false);
  });
});
