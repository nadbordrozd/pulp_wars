import { describe, expect, it } from "vitest";
import { inspectNormalTacticalFactsV7 } from "../../src/ai/v7";
import {
  viewForV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
} from "../../src/engine/index";
import { seatIdV7, type GoblinPieceV7 } from "../fixtures/v7-goblin-arena";
import {
  at,
  fieldV7,
  patchTileV7,
  unexploreV7,
} from "../fixtures/v7-revision20";

/**
 * `pulp_wars-g01v`: the Normal AI's early aggression, from hand-played text
 * games (the user, 2026-12-05: the AI loses because "it's not aggressive
 * enough, not expansionist enough in the early game").
 *
 * **A front next door.** With a known enemy city within eight land-route
 * steps of an own center, an army seat with more free capturers than a
 * wave (three) keeps the wave for the march and scouts with the rest (one
 * scout at least). In a hand-played Cooperative game an Undead seat four
 * tiles from the player's capital sent three of its four free units to
 * explore the land around its cities and marched on the capital with one,
 * for three rounds.
 *
 * Board (tests/fixtures/v7-revision20.ts, open Grass, no villages): seat 0
 * (the player) has its capital at (8, 8), seat 1 (the AI) at (2, 8); the
 * top three rows are unexplored for the AI, so its scouts have a frontier.
 * Round 1: the AI is in its opening and expands (one city), so before this
 * bead it sent two or three scouts. No match is played: each test reads
 * one plan.
 */

const HUMANS: readonly FactionIdV7[] = ["ORIGINAL", "ORIGINAL"];

/** The field without its villages (no errand draws a unit away). */
function bare(state: GameStateV7): GameStateV7 {
  let next = state;
  for (const tile of state.board.tiles)
    if (tile.site === "VILLAGE")
      next = patchTileV7(next, tile.at, { site: null });
  return next;
}

const FOG: readonly CoordV7[] = (() => {
  const fog: CoordV7[] = [];
  for (let y = 0; y <= 2; y += 1)
    for (let x = 0; x <= 10; x += 1) fog.push(at(x, y));
  return fog;
})();

function field(
  pieces: readonly GoblinPieceV7[],
  hidden: readonly CoordV7[] = FOG,
): GameStateV7 {
  return unexploreV7(
    bare(
      fieldV7(pieces, {
        factions: HUMANS,
        coins: 0,
        activeSeat: 1,
        techs: { 0: ["HUNTING"], 1: ["HUNTING"] },
      }),
    ),
    1,
    hidden,
  );
}

function jobs(state: GameStateV7): {
  readonly attack: number;
  readonly explore: number;
} {
  const facts = inspectNormalTacticalFactsV7(
    viewForV7(state, seatIdV7(state, 1)),
  );
  const count = (job: string) =>
    facts.campaign.assignments.filter((entry) => entry.job === job).length;
  return { attack: count("ATTACK"), explore: count("EXPLORE") };
}

const PLAYER: GoblinPieceV7 = { seat: 0, role: "FIGHTER", at: at(8, 8) };
const AI_FIGHTERS: readonly GoblinPieceV7[] = [
  { seat: 1, role: "FIGHTER", at: at(2, 7) },
  { seat: 1, role: "FIGHTER", at: at(3, 7) },
  { seat: 1, role: "FIGHTER", at: at(3, 9) },
  { seat: 1, role: "FIGHTER", at: at(1, 9) },
  { seat: 1, role: "FIGHTER", at: at(1, 7) },
];

describe("pulp_wars-g01v: a front next door", () => {
  it("with four free units it marches on the player's capital with three and scouts with one", () => {
    // Before: two scouts (an expanding seat's) and two marchers.
    expect(jobs(field([PLAYER, ...AI_FIGHTERS.slice(0, 4)]))).toEqual({
      attack: 3,
      explore: 1,
    });
  });

  it("with five and unexplored land around its city it marches with four and scouts with one", () => {
    // Rows 3 and 4 unexplored too: three stretches of frontier at home.
    const home: CoordV7[] = [...FOG];
    for (let y = 3; y <= 4; y += 1)
      for (let x = 0; x <= 10; x += 1) home.push(at(x, y));
    // Before: three scouts and two marchers. `pulp_wars-q23w`: the seat
    // outweighs the player (dominance) and knows his capital, so it keeps
    // one scout and marches with four (before that bead: three and two).
    // `pulp_wars-b0ax`: five Fighters against one (a third of their weight)
    // crush the player, so all five march (before that bead: four and one).
    expect(jobs(field([PLAYER, ...AI_FIGHTERS], home))).toEqual({
      attack: 5,
      explore: 0,
    });
  });

  it("with a wave or fewer, dominant, it scouts with one and marches with the rest", () => {
    // The opening's home frontier (`pulp_wars-w49.11`) kept two scouts;
    // `pulp_wars-q23w`: a dominant seat at war keeps one, and the other
    // two march (before that bead: one and two).
    expect(jobs(field([PLAYER, ...AI_FIGHTERS.slice(0, 3)]))).toEqual({
      attack: 2,
      explore: 1,
    });
  });

  it("before contact (no enemy city known) every scout goes as before", () => {
    const unknown: CoordV7[] = [...FOG];
    for (let y = 6; y <= 10; y += 1)
      for (let x = 6; x <= 10; x += 1) unknown.push(at(x, y));
    const plan = jobs(field([PLAYER, ...AI_FIGHTERS.slice(0, 4)], unknown));
    expect(plan.attack).toBe(0);
    expect(plan.explore).toBeGreaterThan(1);
  });
});
