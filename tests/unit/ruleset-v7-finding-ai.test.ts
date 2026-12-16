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
  CAMPAIGN_LEAD_BEYOND_RADIUS_V7,
  CAMPAIGN_REMOTE_DEPTH_V7,
} from "../../src/ai/v7-campaign";
import {
  viewForV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type MatchSetupV7,
  type TechnologyIdV7,
  type UnitId,
} from "../../src/engine/index";
import { seatIdV7, type GoblinPieceV7 } from "../fixtures/v7-goblin-arena";
import {
  navalArenaV7,
  navalUnitAtV7,
  patchNavalUnitV7,
  seatV7,
} from "../fixtures/v7-naval-branch";
import {
  at,
  fieldV7,
  patchTileV7,
  unexploreV7,
} from "../fixtures/v7-revision20";

/**
 * `pulp_wars-q23w`: the Normal AI finds the enemy fast. The user played
 * against allied AIs (Cooperative) and they were "too slow to attack me";
 * `pulp_wars-181t`'s matches showed that the seats knew none of the
 * player's cities before round 6 to 9.
 *
 * - Scouts read where the enemy was seen: a visible hostile unit whose seat
 *   has no known city is a lead, and the frontier beyond it (farther from
 *   every own and allied city than the lead) comes before the frontier at
 *   home, into the enemy's reach while the side outweighs the visible
 *   enemy (every mode).
 * - Cooperative: the allies share exploration (a rule since 7r150), so the
 *   first scout of a seat that knows no player city looks at the land far
 *   from every own and allied city first.
 * - A dominant seat at war keeps one scout; the rest march.
 *
 * Boards (tests/fixtures/v7-goblin-arena.ts, open Grass): three seats on
 * 14 x 14, capitals (2, 2) seat 0 (the player), (11, 11) seat 1 and
 * (11, 2) seat 2. Each test hides part of the board from the AI seats and
 * reads one decision's campaign jobs (`inspectNormalTacticalFactsV7`).
 * Easy and `CURRENT` (the rules before) keep the frontier at home first.
 */

const HUMANS3: readonly FactionIdV7[] = ["ORIGINAL", "ORIGINAL", "ORIGINAL"];

afterEach(() => {
  setArmyAggressionV7(ARMY_AGGRESSION_DEFAULT_V7);
});

const distance = (left: CoordV7, right: CoordV7): number =>
  Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));

function field(
  pieces: readonly GoblinPieceV7[],
  aiMode: MatchSetupV7["aiMode"],
): GameStateV7 {
  const techs: Record<number, readonly TechnologyIdV7[]> = {};
  HUMANS3.forEach((_faction, seat) => {
    techs[seat] = ["DRILL"];
  });
  let state = fieldV7(pieces, {
    factions: HUMANS3,
    aiMode,
    coins: 0,
    activeSeat: 1,
    techs,
  });
  for (const tile of state.board.tiles)
    if (tile.site === "VILLAGE")
      state = patchTileV7(state, tile.at, { site: null });
  return state;
}

/** Hides `hidden` from both AI seats (allies share exploration). */
function hide(state: GameStateV7, hidden: readonly CoordV7[]): GameStateV7 {
  return unexploreV7(unexploreV7(state, 1, hidden), 2, hidden);
}

const tiles = (keep: (at: CoordV7) => boolean): CoordV7[] => {
  const result: CoordV7[] = [];
  for (let y = 0; y < 14; y += 1)
    for (let x = 0; x < 14; x += 1) if (keep(at(x, y))) result.push(at(x, y));
  return result;
};

/** The player's corner (x + y at most 9) and a pocket by seat 1's home. */
const PLAYER_CORNER = tiles((where) => where.x + where.y <= 9);
const HOME_POCKET = tiles((where) => where.x >= 12 && where.y >= 12);

function easy(state: GameStateV7): GameStateV7 {
  return { ...state, setup: { ...state.setup, aiDifficulty: "EASY" } };
}

/** Seat `seat`'s campaign job for its unit on `from`. */
function jobOf(state: GameStateV7, seat: number, from: CoordV7) {
  const owner = seatIdV7(state, seat);
  const unit = state.units.find(
    (candidate) =>
      candidate.ownerId === owner &&
      candidate.at.x === from.x &&
      candidate.at.y === from.y,
  );
  if (unit === undefined) throw new Error("unit missing");
  const view = viewForV7(state, owner);
  return inspectNormalTacticalFactsV7(view).campaign.assignments.find(
    (assignment) => assignment.unitId === (unit.id as UnitId),
  );
}

/** The distance from `where` to the nearest AI (seat 1 or 2) capital. */
const fromFriends = (where: CoordV7): number =>
  Math.min(distance(where, at(11, 11)), distance(where, at(11, 2)));

describe("pulp_wars-q23w: scouts read where the enemy was seen", () => {
  // Seat 1's scout on (9, 9); a player Fighter seen on (6, 6), at the edge
  // of the player's hidden corner; a pocket of unexplored land at home.
  const LEAD = at(6, 6);
  const SCOUT = at(9, 9);
  const board = (aiMode: MatchSetupV7["aiMode"]) =>
    hide(
      field(
        [
          { seat: 1, role: "FIGHTER", at: SCOUT },
          { seat: 0, role: "FIGHTER", at: LEAD },
        ],
        aiMode,
      ),
      [...PLAYER_CORNER, ...HOME_POCKET],
    );

  for (const aiMode of ["COOPERATIVE", "RIVAL"] as const)
    it(`${aiMode}: the scout looks beyond the seen unit before home`, () => {
      const job = jobOf(board(aiMode), 1, SCOUT);
      expect(job?.job).toBe("EXPLORE");
      if (job === undefined) return;
      expect(distance(job.at, LEAD)).toBeLessThanOrEqual(
        CAMPAIGN_LEAD_BEYOND_RADIUS_V7,
      );
      // Beyond: farther from every own and allied city than the lead (in
      // a Rival match seat 2 is no ally).
      const depth = (where: CoordV7): number =>
        aiMode === "RIVAL" ? distance(where, at(11, 11)) : fromFriends(where);
      expect(depth(job.at)).toBeGreaterThan(depth(LEAD));
    });

  it("before (CURRENT) and on Easy the scout looks at home first", () => {
    setArmyAggressionV7("CURRENT");
    const before = jobOf(board("COOPERATIVE"), 1, SCOUT);
    expect(before?.job).toBe("EXPLORE");
    expect(distance(before?.at ?? LEAD, at(11, 11))).toBeLessThanOrEqual(4);
    setArmyAggressionV7(ARMY_AGGRESSION_DEFAULT_V7);
    const gentle = jobOf(easy(board("COOPERATIVE")), 1, SCOUT);
    expect(gentle?.job).toBe("EXPLORE");
    expect(distance(gentle?.at ?? LEAD, at(11, 11))).toBeLessThanOrEqual(4);
  });
});

describe("pulp_wars-q23w: Cooperative scouts look far from the allies", () => {
  // Nothing of the player is seen. Seat 1's only unit scouts first.
  const SCOUT = at(10, 10);
  const board = () =>
    hide(field([{ seat: 1, role: "FIGHTER", at: SCOUT }], "COOPERATIVE"), [
      ...PLAYER_CORNER,
      ...HOME_POCKET,
    ]);

  it("the first scout takes remote frontier, away from every allied city", () => {
    const job = jobOf(board(), 1, SCOUT);
    expect(job?.job).toBe("EXPLORE");
    expect(fromFriends(job?.at ?? SCOUT)).toBeGreaterThanOrEqual(
      CAMPAIGN_REMOTE_DEPTH_V7,
    );
  });

  it("before (CURRENT) and on Easy it looks at home first", () => {
    setArmyAggressionV7("CURRENT");
    const before = jobOf(board(), 1, SCOUT);
    expect(distance(before?.at ?? SCOUT, at(11, 11))).toBeLessThanOrEqual(4);
    setArmyAggressionV7(ARMY_AGGRESSION_DEFAULT_V7);
    const gentle = jobOf(easy(board()), 1, SCOUT);
    expect(distance(gentle?.at ?? SCOUT, at(11, 11))).toBeLessThanOrEqual(4);
  });
});

describe("pulp_wars-q23w: a dominant seat at war keeps one scout", () => {
  // The player's capital is known and he has no unit: seat 1's five
  // Fighters outweigh him (dominance). Land is still unexplored at home
  // and in the far corner.
  const FIGHTERS = [at(9, 9), at(10, 9), at(9, 10), at(10, 12), at(12, 10)];
  const board = () =>
    hide(
      field(
        FIGHTERS.map((where) => ({
          seat: 1,
          role: "FIGHTER" as const,
          at: where,
        })),
        "COOPERATIVE",
      ),
      [
        ...HOME_POCKET,
        ...tiles((where) => where.x <= 1 && where.y >= 8),
        ...tiles((where) => where.x >= 6 && where.x <= 8 && where.y <= 1),
      ],
    );
  const explorers = (state: GameStateV7): number => {
    const view = viewForV7(state, seatIdV7(state, 1));
    return inspectNormalTacticalFactsV7(view).campaign.assignments.filter(
      (assignment) => assignment.job === "EXPLORE",
    ).length;
  };

  it("one scout explores and the rest march; before, more scouted", () => {
    // `pulp_wars-b0ax`: the player has no unit, so the five Fighters crush
    // him and none scouts (`ruleset-v7-crush-ai.test.ts`); the rule here
    // is read with the crush off.
    expect(explorers(board())).toBe(0);
    setArmyAggressionV7({
      ...ARMY_AGGRESSION_LEVELS_V7.HIGH,
      crushPercent: Number.POSITIVE_INFINITY,
    });
    expect(explorers(board())).toBe(1);
    setArmyAggressionV7("CURRENT");
    expect(explorers(board())).toBeGreaterThan(1);
  });
});

describe("pulp_wars-q23w: the decision stays deterministic", () => {
  it("the same view gives the same command", () => {
    const state = hide(
      field(
        [
          { seat: 1, role: "FIGHTER", at: at(9, 9) },
          { seat: 0, role: "FIGHTER", at: at(6, 6) },
        ],
        "COOPERATIVE",
      ),
      PLAYER_CORNER,
    );
    const view = viewForV7(state, seatIdV7(state, 1));
    expect(chooseNormalCommandV7(view).command).toEqual(
      chooseNormalCommandV7(view).command,
    );
  });
});

describe("pulp_wars-q23w: an embarked unit lands beside a hostile city", () => {
  // The authored strait (tests/fixtures/v7-naval-branch.ts): rows 0 to 2
  // and 8 to 10 land, 3 and 7 Shallow, 4 to 6 Deep; seat 0 (the AI here)
  // has its capital on (5, 2), seat 1 its capital on (5, 8) with a Fighter
  // on it. The arena is a mission board; it is played here as a Lakes
  // match (the rule is off in missions). Seat 0's cargo floats on (4, 7)
  // beside the coast tile (4, 8) next to the capital; a second transport
  // on (3, 5) can still come closer, so the planned landing waits for it.
  // Seat 1 plays the Undead (the arena's default).
  const board = (defenderHp: number, held = false): GameStateV7 => {
    let state = navalArenaV7({
      units: [
        { seat: 0, role: "FIGHTER", at: at(3, 1) },
        { seat: 0, role: "FIGHTER", at: at(2, 1) },
        ...(held
          ? [
              { seat: 1 as const, role: "FIGHTER" as const, at: at(6, 9) },
              { seat: 1 as const, role: "FIGHTER" as const, at: at(6, 10) },
            ]
          : []),
      ],
    });
    state = patchNavalUnitV7(state, navalUnitAtV7(state, at(3, 1)).id, {
      at: at(4, 7),
      form: "EMBARKED",
    });
    state = patchNavalUnitV7(state, navalUnitAtV7(state, at(2, 1)).id, {
      at: at(3, 5),
      form: "EMBARKED",
    });
    state = patchNavalUnitV7(state, navalUnitAtV7(state, at(5, 8)).id, {
      hp: defenderHp,
    });
    return { ...state, setup: { ...state.setup, mapType: "LAKES" } };
  };
  const landing = (state: GameStateV7) => {
    const view = viewForV7(state, seatV7(state, 0).id);
    const cargo = navalUnitAtV7(state, at(4, 7)).id;
    return chooseNormalCommandV7(view).candidates.filter(
      (candidate) =>
        candidate.command.kind === "DISEMBARK" &&
        candidate.command.unitId === cargo,
    );
  };

  it("lands at once against a beaten defender; before, it waited", () => {
    const won = landing(board(3));
    expect(
      won.some(
        (candidate) =>
          candidate.command.kind === "DISEMBARK" &&
          distance(candidate.command.at, at(5, 8)) <= 1 &&
          candidate.score.priority >= 1335,
      ),
    ).toBe(true);
    setArmyAggressionV7("CURRENT");
    expect(landing(board(3))).toEqual([]);
  });

  it("stays afloat when the fight there is not favourable", () => {
    // Two more of seat 1's units stand by the capital, out of reach of the
    // water: three against one.
    expect(landing(board(3, true))).toEqual([]);
  });

  it("a transport one tile off steps in to land the same turn", () => {
    // The cargo on (4, 6) is one tile from the water beside the coast:
    // Move 1, then land (landing costs one of the two movement points).
    const state = (() => {
      const base = board(3);
      return patchNavalUnitV7(base, navalUnitAtV7(base, at(4, 7)).id, {
        at: at(4, 6),
      });
    })();
    const steps = (from: GameStateV7) => {
      const view = viewForV7(from, seatV7(from, 0).id);
      const cargo = navalUnitAtV7(from, at(4, 6)).id;
      return chooseNormalCommandV7(view).candidates.filter(
        (candidate) =>
          candidate.command.kind === "MOVE" &&
          candidate.command.unitId === cargo &&
          candidate.command.path.length === 1 &&
          candidate.score.priority >= 1330,
      );
    };
    expect(steps(state).length).toBeGreaterThan(0);
    setArmyAggressionV7("CURRENT");
    expect(steps(state)).toEqual([]);
  });
});
