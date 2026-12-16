import { afterEach, describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  inspectNormalTacticalFactsV7,
} from "../../src/ai/v7";
import {
  ARMY_AGGRESSION_DEFAULT_V7,
  ARMY_AGGRESSION_LEVELS_V7,
  setArmyAggressionV7,
} from "../../src/ai/v7-army";
import {
  viewForV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type MatchSetupV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import { seatIdV7, type GoblinPieceV7 } from "../fixtures/v7-goblin-arena";
import { at, fieldV7, unexploreV7 } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-b0ax`: once a weak foe's city is known, the side takes it
 * fast. A Normal seat whose side (own and allied fighting units) outweighs
 * every known hostile seat by `crushPercent` (300 at `HIGH`) crushes them:
 * its campaign rushes with every free unit at once (no village, chest, or
 * scouting job) and prefers the crushed city the whole side stands
 * closest to, and its opening's "villages first" hold is lifted.
 *
 * Boards (tests/fixtures/v7-goblin-arena.ts, open Grass, its villages
 * kept): three seats on 14 x 14, capitals (2, 2) seat 0 (the player),
 * (11, 11) seat 1 and (11, 2) seat 2, Cooperative (seats 1 and 2 allied
 * against the player). A pocket at seat 1's home is unexplored, so the
 * plan has scouting work. Easy and `CURRENT` (the rules before) keep the
 * old plan.
 */

const HUMANS3: readonly FactionIdV7[] = ["ORIGINAL", "ORIGINAL", "ORIGINAL"];

afterEach(() => {
  setArmyAggressionV7(ARMY_AGGRESSION_DEFAULT_V7);
});

function board(
  pieces: readonly GoblinPieceV7[],
  aiMode: MatchSetupV7["aiMode"] = "COOPERATIVE",
): GameStateV7 {
  const techs: Record<number, readonly TechnologyIdV7[]> = {};
  HUMANS3.forEach((_faction, seat) => {
    techs[seat] = ["DRILL"];
  });
  const state = fieldV7(pieces, {
    factions: HUMANS3,
    aiMode,
    coins: 0,
    activeSeat: 1,
    techs,
  });
  const pocket: CoordV7[] = [];
  for (let y = 12; y < 14; y += 1)
    for (let x = 12; x < 14; x += 1) pocket.push(at(x, y));
  return unexploreV7(unexploreV7(state, 1, pocket), 2, pocket);
}

const easy = (state: GameStateV7): GameStateV7 => ({
  ...state,
  setup: { ...state.setup, aiDifficulty: "EASY" },
});

/** Seat 1's campaign jobs, by job. */
function jobs(state: GameStateV7): Record<string, number> {
  const view = viewForV7(state, seatIdV7(state, 1));
  const result: Record<string, number> = {};
  for (const assignment of inspectNormalTacticalFactsV7(view).campaign
    .assignments)
    result[assignment.job] = (result[assignment.job] ?? 0) + 1;
  return result;
}

/** Seat `seat`'s ATTACK targets (city centers). */
function attackTargets(state: GameStateV7, seat: number): string[] {
  const view = viewForV7(state, seatIdV7(state, seat));
  return inspectNormalTacticalFactsV7(view)
    .campaign.assignments.filter((assignment) => assignment.job === "ATTACK")
    .map((assignment) => `${assignment.at.x},${assignment.at.y}`);
}

// Seat 1's five Fighters; the player has no unit and one known city.
const FIGHTERS = [at(9, 9), at(10, 9), at(9, 10), at(10, 12), at(12, 10)];
const crushing = (): GameStateV7 =>
  board(
    FIGHTERS.map((where) => ({
      seat: 1,
      role: "FIGHTER" as const,
      at: where,
    })),
  );

describe("pulp_wars-b0ax: a crushing side assaults the city at once", () => {
  it("every free unit marches on the player's city: no village, no scout", () => {
    const now = jobs(crushing());
    expect(now).toEqual({ ATTACK: FIGHTERS.length });
    expect(new Set(attackTargets(crushing(), 1))).toEqual(new Set(["2,2"]));
  });

  it("before (CURRENT) and on Easy some units take villages or scout", () => {
    setArmyAggressionV7("CURRENT");
    const before = jobs(crushing());
    expect((before.VILLAGE ?? 0) + (before.EXPLORE ?? 0)).toBeGreaterThan(0);
    setArmyAggressionV7(ARMY_AGGRESSION_DEFAULT_V7);
    const gentle = jobs(easy(crushing()));
    expect((gentle.VILLAGE ?? 0) + (gentle.EXPLORE ?? 0)).toBeGreaterThan(0);
  });

  it("with the crush off (HIGH without it) the dominant plan scouts", () => {
    setArmyAggressionV7({
      ...ARMY_AGGRESSION_LEVELS_V7.HIGH,
      crushPercent: Number.POSITIVE_INFINITY,
    });
    const off = jobs(crushing());
    expect((off.VILLAGE ?? 0) + (off.EXPLORE ?? 0)).toBeGreaterThan(0);
  });

  it("a side that does not crush the player keeps its errands", () => {
    // Four player Fighters by his capital: five against four is no crush.
    const state = board([
      ...FIGHTERS.map((where) => ({
        seat: 1,
        role: "FIGHTER" as const,
        at: where,
      })),
      ...[at(3, 3), at(2, 3), at(3, 2), at(1, 3)].map((where) => ({
        seat: 0,
        role: "FIGHTER" as const,
        at: where,
      })),
    ]);
    const held = jobs(state);
    expect((held.VILLAGE ?? 0) + (held.EXPLORE ?? 0)).toBeGreaterThan(0);
  });

  it("the allies of the crushing side pick the same city", () => {
    // Seat 2's Fighters too: both seats assault the player's capital.
    const state = board([
      ...FIGHTERS.map((where) => ({
        seat: 1,
        role: "FIGHTER" as const,
        at: where,
      })),
      { seat: 2, role: "FIGHTER", at: at(9, 3) },
      { seat: 2, role: "FIGHTER", at: at(10, 4) },
    ]);
    expect(new Set(attackTargets(state, 1))).toEqual(new Set(["2,2"]));
    expect(new Set(attackTargets(state, 2))).toEqual(new Set(["2,2"]));
  });

  it("the opening's villages-first hold is lifted while crushing", () => {
    // A player Fighter on (4, 4); seat 1's Fighter on (7, 7), outside its
    // land, with four more at home. Free villages lie near seat 1's
    // capital, so in the opening "villages first" holds every Move into
    // the enemy's reach outside the seat's land; a crushing side walks in.
    const state = board([
      { seat: 1, role: "FIGHTER", at: at(7, 7) },
      ...FIGHTERS.slice(1).map((where) => ({
        seat: 1,
        role: "FIGHTER" as const,
        at: where,
      })),
      { seat: 0, role: "FIGHTER", at: at(4, 4) },
    ]);
    const into = (from: GameStateV7): number => {
      const owner = seatIdV7(from, 1);
      const unit = from.units.find(
        (candidate) =>
          candidate.ownerId === owner &&
          candidate.at.x === 7 &&
          candidate.at.y === 7,
      );
      return chooseNormalCommandV7(viewForV7(from, owner)).candidates.filter(
        (candidate) =>
          candidate.command.kind === "MOVE" &&
          candidate.command.unitId === unit?.id &&
          Math.max(
            Math.abs((candidate.command.path.at(-1)?.x ?? 9) - 4),
            Math.abs((candidate.command.path.at(-1)?.y ?? 9) - 4),
          ) <= 2,
      ).length;
    };
    expect(state.round).toBeLessThanOrEqual(10);
    expect(into(state)).toBeGreaterThan(0);
    setArmyAggressionV7({
      ...ARMY_AGGRESSION_LEVELS_V7.HIGH,
      crushPercent: Number.POSITIVE_INFINITY,
    });
    expect(into(state)).toBe(0);
  });

  it("the decision stays deterministic", () => {
    const view = viewForV7(crushing(), seatIdV7(crushing(), 1));
    expect(chooseNormalCommandV7(view).command).toEqual(
      chooseNormalCommandV7(view).command,
    );
  });
});
