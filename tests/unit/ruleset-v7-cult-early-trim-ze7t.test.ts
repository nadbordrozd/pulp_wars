import { describe, expect, it } from "vitest";
import {
  CULT_STARTING_FAVOUR_V7,
  HORROR_FAVOUR_COST_V7,
  IMP_FAVOUR_COST_V7,
  PRIOR_RULESET_7_IDS,
  RULESET_7_ID,
  SAVE_STORAGE_KEY_V7,
  SUMMONER_TRICKLE_FAVOUR_V7,
  createPlayableGameV7,
  favourOfV7,
  queryPlayerCommandsV7,
  startingFavourV7,
  viewForV7,
  type CommandV7,
  type GameStateV7,
  type PlayerId,
} from "../../src/engine/index";
import { OBSOLETE_SAVE_STORAGE_KEYS_V7 } from "../../src/persistence/index";
import { cultFieldV7, withFavourV7 } from "../fixtures/v7-cult";
import {
  applyOkV7,
  endTurnUntilV7,
  goblinSetupV7,
  seatIdV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at } from "../fixtures/v7-revision20";

/**
 * The early trim (`pulp_wars-ze7t`, ruleset 7r154;
 * docs/product/RULESET_7_CURRENT.md section 26.2 and
 * docs/product/RULESET_7_CULTISTS.md section 23.9): a Cult seat starts with
 * 1 Favour (4 since the Cult buff, `pulp_wars-k1li`). With the trickle, a
 * Summoner trained in round 1 can summon an Imp on its first turn but no
 * Horror before round 4 (it summoned one in round 2 at 4). Leadership at the
 * start, the trickle, the Imp, Star-fall, and the strands are unchanged.
 *
 * Every state is built by hand on the two-seat 11 x 11 field of
 * `cultFieldV7` (seat 0 the Cult, to move; seat 1 Human), except the start,
 * which is a fresh playable setup. No match is played.
 */

const cultId = (state: GameStateV7): PlayerId => seatIdV7(state, 0);
const own = (role: GoblinPieceV7["role"], x: number, y: number) =>
  ({ seat: 0, role, at: at(x, y) }) satisfies GoblinPieceV7;

/** The summons the Cult's view offers, by daemon. */
const summons = (state: GameStateV7): readonly string[] => [
  ...new Set(
    queryPlayerCommandsV7(viewForV7(state, cultId(state)))
      .filter(
        (command): command is Extract<CommandV7, { kind: "SUMMON" }> =>
          command.kind === "SUMMON",
      )
      .map((command) => command.daemon),
  ),
];

/** The Cult's next Start Turn: it ends its turn and the Human plays. */
const nextTurn = (state: GameStateV7): GameStateV7 =>
  endTurnUntilV7(
    applyOkV7(state, cultId(state), { kind: "END_TURN" }).state,
    cultId(state),
  ).state;

describe("the early trim: the identity", () => {
  it("is ruleset 7r154, after 7r153", () => {
    expect(RULESET_7_ID).toBe("pulp-wars-poc-7r154");
    expect(PRIOR_RULESET_7_IDS.at(-1)).toBe("pulp-wars-poc-7r153");
    expect(PRIOR_RULESET_7_IDS).not.toContain(RULESET_7_ID);
    expect(SAVE_STORAGE_KEY_V7).toBe("pulpWars.save.v7r154.current");
    expect(OBSOLETE_SAVE_STORAGE_KEYS_V7.at(-1)).toBe(
      "pulpWars.save.v7r153.current",
    );
  });
});

describe("the early trim: the starting Favour (section 26.2)", () => {
  it("starts a Cult seat with 1 Favour and every other seat with none", () => {
    expect(CULT_STARTING_FAVOUR_V7).toBe(1);
    expect(startingFavourV7("CULT")).toBe(1);
    expect(startingFavourV7("ORIGINAL")).toBe(0);
    const created = createPlayableGameV7(goblinSetupV7(["CULT", "ORIGINAL"]));
    if (!created.ok) throw new Error(created.error.code);
    expect(favourOfV7(created.state, seatIdV7(created.state, 0))).toBe(1);
    expect(favourOfV7(created.state, seatIdV7(created.state, 1))).toBe(0);
  });

  it("buys an Imp on the first Summoner's first turn but no Horror before its third", () => {
    // A Summoner trained in round 1 (it cannot act then), an Initiate beside
    // it to help a Horror, and the starting Favour.
    const start = withFavourV7(
      cultFieldV7([own("CAPTAIN", 5, 2), own("FIGHTER", 6, 2)]),
      0,
      CULT_STARTING_FAVOUR_V7,
    );
    // Round 2: the start and one trickle, an Imp's price, short of a
    // Horror's.
    const second = nextTurn(start);
    expect(favourOfV7(second, cultId(second))).toBe(
      CULT_STARTING_FAVOUR_V7 + SUMMONER_TRICKLE_FAVOUR_V7,
    );
    expect(favourOfV7(second, cultId(second))).toBe(IMP_FAVOUR_COST_V7);
    expect(summons(second)).toEqual(["IMP"]);
    // Round 3, nothing spent: 3, still short of a Horror.
    const third = nextTurn(second);
    expect(favourOfV7(third, cultId(third))).toBe(3);
    expect(summons(third)).toEqual(["IMP"]);
    // Round 4: the Horror's 4.
    const fourth = nextTurn(third);
    expect(favourOfV7(fourth, cultId(fourth))).toBe(HORROR_FAVOUR_COST_V7);
    expect(summons(fourth)).toEqual(expect.arrayContaining(["IMP", "HORROR"]));
  });

  it("would have bought a Horror in round 2 at the buff's 4", () => {
    const buff = withFavourV7(
      cultFieldV7([own("CAPTAIN", 5, 2), own("FIGHTER", 6, 2)]),
      0,
      4,
    );
    const second = nextTurn(buff);
    expect(favourOfV7(second, cultId(second))).toBe(5);
    expect(summons(second)).toEqual(expect.arrayContaining(["HORROR"]));
  });
});
