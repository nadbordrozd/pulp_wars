import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  chooseNormalTurnCommandV7,
} from "../../src/ai/v7";
import {
  CULT_IMP_VILLAGE_RADIUS_V7,
  CULT_SUMMON_CLASS_V7,
} from "../../src/ai/v7-cult-channel";
import {
  CULT_BASELINE_V1_TREE,
  CULT_STARTING_FAVOUR_V7,
  CULT_SUMMONED_ROLE_RULES_V7,
  IMP_CONTROL_V7,
  RULESET_7_ID,
  createPlayableGameV7,
  favourOfV7,
  previewSummonV7,
  queryAiReadyCommandsV7,
  queryPlayerCommandsV7,
  researchedBeyondStartV7,
  summonedUnitRoleRuleV7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type DomainEventV7,
  type GameStateV7,
  type PlayerId,
  type UnitId,
  type UnitStateV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import {
  cultFieldV7,
  withFavourV7,
  withFogV7,
  withHorrorV7,
  withoutVillagesV7,
  withRitualV7,
} from "../fixtures/v7-cult";
import {
  applyOkV7,
  endTurnUntilV7,
  goblinSetupV7,
  seatIdV7,
  unitAtV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at, kindsV7 } from "../fixtures/v7-revision20";

/**
 * The Cult buff (`pulp_wars-k1li`, ruleset 7r152;
 * docs/product/RULESET_7_CURRENT.md section 26 and
 * docs/product/RULESET_7_CULTISTS.md section 23.7):
 *
 * 1. A Cult seat starts with Leadership (and its prerequisite Gathering)
 *    and 4 Favour (1 since the early trim, `pulp_wars-ze7t`, 7r154); its
 *    first research is still free.
 * 2. Star-fall lands at the end of the Cult's own turn; the Great
 *    Summoning still completes at its next Start Turn.
 * 3. The Imp has 8 HP and Control 0 (no strand), and it captures.
 * 4. The trickle: 1 Favour for each own Summoner that is not disrupted,
 *    channelling or not.
 * 5. The Normal AI summons an Imp for a free village and sends it there.
 *
 * Every state is built by hand on the two-seat 11 x 11 field of
 * `cultFieldV7` (seat 0 the Cult, to move; seat 1 Human; villages (5, 5),
 * (8, 5), (5, 8)), except the start, which is a fresh playable setup. No
 * match is played.
 */

const cultId = (state: GameStateV7): PlayerId => seatIdV7(state, 0);
const idAt = (state: GameStateV7, where: CoordV7): UnitId =>
  unitAtV7(state, where).id;
const gap = (left: CoordV7, right: CoordV7): number =>
  Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));
const same = (left: CoordV7 | undefined, right: CoordV7): boolean =>
  left !== undefined && left.x === right.x && left.y === right.y;

const eventsOf = <K extends DomainEventV7["kind"]>(
  events: readonly DomainEventV7[],
  kind: K,
): Extract<DomainEventV7, { kind: K }>[] =>
  events.filter(
    (event): event is Extract<DomainEventV7, { kind: K }> =>
      event.kind === kind,
  );

const own = (
  role: GoblinPieceV7["role"],
  where: CoordV7,
  extra: Partial<GoblinPieceV7> = {},
): GoblinPieceV7 => ({ seat: 0, role, at: where, ...extra });
const foe = (role: GoblinPieceV7["role"], where: CoordV7): GoblinPieceV7 => ({
  seat: 1,
  role,
  at: where,
});

/** The Cult's commands as its view offers them. */
const offered = (state: GameStateV7): readonly CommandV7[] =>
  queryPlayerCommandsV7(viewForV7(state, cultId(state)));

/** The unit on `where` began its turn there: it may capture. */
const eligible = (state: GameStateV7, where: CoordV7): GameStateV7 =>
  checkedV7({
    ...state,
    units: state.units.map((unit) =>
      same(unit.at, where) ? { ...unit, captureEligible: true } : unit,
    ),
  });

/** A unit that can do nothing more this turn. */
const SPENT: Partial<UnitStateV7["activation"]> = {
  moved: true,
  attacked: true,
  attacksUsed: 1,
  recovered: true,
  captured: true,
  handled: true,
  specialActed: true,
};

describe("the Cult buff: the identity", () => {
  it("is ruleset 7r152", () => {
    expect(RULESET_7_ID).toBe("pulp-wars-poc-7r154");
  });
});

describe("the Cult buff: the start (section 26.2)", () => {
  // 4 Favour until the early trim (`pulp_wars-ze7t`, 7r154): 1 since.
  it("starts a Cult seat with Leadership and 1 Favour, its first research still free", () => {
    expect(CULT_BASELINE_V1_TREE.startingTechIds).toEqual([
      "GATHERING",
      "ADMINISTRATION",
    ]);
    expect(CULT_STARTING_FAVOUR_V7).toBe(1);
    const created = createPlayableGameV7(goblinSetupV7(["CULT", "ORIGINAL"]));
    if (!created.ok) throw new Error(created.error.code);
    let state = created.state;
    const cult = state.players.find((player) => player.faction === "CULT");
    if (cult === undefined) throw new Error("no Cult seat");
    expect(cult.researchedTechs).toEqual(["GATHERING", "ADMINISTRATION"]);
    expect(favourOfV7(state, cult.id)).toBe(1);
    // Its starting technologies do not use up the free opener.
    expect(researchedBeyondStartV7("CULT", cult.researchedTechs)).toBe(0);
    if (state.turnOrder[state.activeSeatIndex] !== cult.id)
      state = endTurnUntilV7(state, cult.id).state;
    const research = queryPlayerCommandsV7(viewForV7(state, cult.id)).find(
      (command) => command.kind === "RESEARCH",
    );
    if (research === undefined) throw new Error("no research offered");
    const coins = (current: GameStateV7): number =>
      current.players.find((player) => player.id === cult.id)?.coins ?? -1;
    const after = applyOkV7(state, cult.id, research).state;
    expect(coins(after)).toBe(coins(state));
  });
});

describe("the Cult buff: Star-fall at End Turn (section 26.8)", () => {
  const GAZER = at(5, 2);
  const STAR = at(5, 6);

  it("lands as the Cult ends its turn, before TURN_ENDED, with nothing left over", () => {
    const state = withRitualV7(
      cultFieldV7([
        own("CATAPULT", GAZER),
        own("FIGHTER", at(4, 2)),
        foe("KNIGHT", STAR),
      ]),
      "STARFALL",
      GAZER,
      [at(4, 2)],
      STAR,
    );
    const knight = idAt(state, STAR);
    const before =
      state.units.find((unit) => unit.id === knight)?.hp ?? Number.NaN;
    const ended = applyOkV7(state, cultId(state), { kind: "END_TURN" });
    const kinds = kindsV7(ended.events);
    const fell = kinds.indexOf("STAR_FELL");
    expect(fell).toBeGreaterThanOrEqual(0);
    expect(fell).toBeLessThan(kinds.indexOf("TURN_ENDED"));
    expect(eventsOf(ended.events, "STAR_FELL")).toMatchObject([
      { chanters: 1, damage: 9 },
    ]);
    expect(ended.state.cult.rituals).toEqual([]);
    expect(ended.state.units.find((unit) => unit.id === knight)?.hp).toBe(
      before - 9,
    );
    // The Human's turn begins with no star over it.
    expect(ended.state.turnOrder[ended.state.activeSeatIndex]).toBe(
      seatIdV7(state, 1),
    );
  });

  it("leaves a Great Summoning under way to the Cult's next Start Turn", () => {
    const SUMMONER = at(5, 2);
    const MARK = at(5, 3);
    const TRIO = [at(4, 1), at(5, 1), at(6, 1)] as const;
    const state = withFavourV7(
      cultFieldV7([
        own("CAPTAIN", SUMMONER),
        ...TRIO.map((where) => own("FIGHTER", where)),
      ]),
      0,
      18,
    );
    const begun = applyOkV7(state, cultId(state), {
      kind: "BEGIN_RITUAL",
      ritual: "GREAT_SUMMONING",
      unitId: idAt(state, SUMMONER),
      at: MARK,
    }).state;
    const ended = applyOkV7(begun, cultId(state), { kind: "END_TURN" });
    expect(kindsV7(ended.events)).not.toContain("HERALD_ARRIVED");
    expect(ended.state.cult.rituals).toHaveLength(1);
    const next = endTurnUntilV7(ended.state, cultId(state));
    expect(kindsV7(next.events)).toContain("HERALD_ARRIVED");
    expect(next.state.cult.rituals).toEqual([]);
  });
});

describe("the Cult buff: the Imp (section 26.1)", () => {
  it("has 8 HP and Control 0, and captures", () => {
    expect(CULT_SUMMONED_ROLE_RULES_V7.IMP).toMatchObject({
      maxHp: 8,
      control: 0,
    });
    expect(IMP_CONTROL_V7).toBe(0);
    expect(summonedUnitRoleRuleV7("IMP").abilities).toContain("CAPTURE");
  });

  it("is summoned with no strand, stays bound at the check, and is never channelled", () => {
    const SUMMONER = at(7, 3);
    const state = withFavourV7(cultFieldV7([own("CAPTAIN", SUMMONER)]), 0, 2);
    const view = viewForV7(state, cultId(state));
    expect(
      previewSummonV7(view, idAt(state, SUMMONER), "IMP", null, at(7, 4))
        ?.strands,
    ).toBe(0);
    const summoned = applyOkV7(state, cultId(state), {
      kind: "SUMMON",
      unitId: idAt(state, SUMMONER),
      daemon: "IMP",
      at: at(7, 4),
    });
    expect(kindsV7(summoned.events)).not.toContain("STRAND_FORMED");
    expect(summoned.state.cult.strands).toEqual([]);
    const imp = idAt(summoned.state, at(7, 4));
    // Next turn nobody can channel it.
    const next = endTurnUntilV7(
      applyOkV7(summoned.state, cultId(state), { kind: "END_TURN" }).state,
      cultId(state),
    );
    expect(kindsV7(next.events)).not.toContain("DAEMON_UNBOUND");
    expect(next.state.units.find((unit) => unit.id === imp)?.ownerId).toBe(
      cultId(state),
    );
    expect(
      offered(next.state).some(
        (command) => command.kind === "CHANNEL" && command.daemonUnitId === imp,
      ),
    ).toBe(false);
  });

  it("takes a village it stands on", () => {
    const VILLAGE = at(5, 5);
    const state = eligible(
      withHorrorV7(cultFieldV7([]), 0, VILLAGE, { role: "IMP" }),
      VILLAGE,
    );
    const imp = idAt(state, VILLAGE);
    const capture = offered(state).find(
      (command) => command.kind === "CAPTURE" && command.unitId === imp,
    );
    expect(capture).toBeDefined();
    if (capture === undefined) return;
    const taken = applyOkV7(state, cultId(state), capture);
    expect(kindsV7(taken.events)).toContain("CITY_CAPTURED");
    expect(
      taken.state.cities.find((city) => same(city.at, VILLAGE))?.ownerId,
    ).toBe(cultId(state));
  });
});

describe("the Cult buff: the trickle (section 26.5)", () => {
  const SUMMONER = at(7, 3);
  const trickleOf = (state: GameStateV7): number => {
    const round = endTurnUntilV7(
      applyOkV7(state, cultId(state), { kind: "END_TURN" }).state,
      cultId(state),
    );
    return eventsOf(round.events, "FAVOUR_GAINED")
      .filter((event) => event.source === "TRICKLE")
      .reduce((sum, event) => sum + event.amount, 0);
  };

  it("pays 1 for a Summoner that channels nothing", () => {
    expect(trickleOf(cultFieldV7([own("CAPTAIN", SUMMONER)]))).toBe(1);
    expect(
      trickleOf(
        cultFieldV7([own("CAPTAIN", SUMMONER), own("CAPTAIN", at(9, 3))]),
      ),
    ).toBe(2);
    // An Initiate pays nothing.
    expect(trickleOf(cultFieldV7([own("FIGHTER", SUMMONER)]))).toBe(0);
  });

  it("pays nothing for a Frozen or a Plagued Summoner", () => {
    const plain = cultFieldV7([own("CAPTAIN", SUMMONER)], {
      factions: ["CULT", "ICE_FOLK"],
    });
    const frozen = checkedV7({
      ...plain,
      frozen: [{ unitId: idAt(plain, SUMMONER), turnsLeft: 2 }],
    });
    expect(trickleOf(frozen)).toBe(0);
    const undead = cultFieldV7(
      [own("CAPTAIN", SUMMONER), foe("CATAPULT", at(1, 1))],
      { factions: ["CULT", "UNDEAD"] },
    );
    const plagued = checkedV7({
      ...undead,
      plagued: [
        {
          unitId: idAt(undead, SUMMONER),
          sourceUnitId: idAt(undead, at(1, 1)),
          turnsRemaining: 3,
        },
      ],
    });
    expect(trickleOf(plagued)).toBe(0);
    expect(trickleOf(undead)).toBe(1);
  });
});

describe("the Cult buff: the Normal AI's Imps take villages (section 26.16)", () => {
  /** A Cult scene, no enemy in sight (nothing west of x = 5 explored). */
  const scene = (pieces: readonly GoblinPieceV7[], favour = 2): GameStateV7 => {
    const state = withFavourV7(
      cultFieldV7([...pieces, foe("FIGHTER", at(2, 8))], { coins: 0 }),
      0,
      favour,
    );
    return withFogV7(
      {
        ...state,
        round: 12,
        players: state.players.map((player) => ({
          ...player,
          achievementEntitlements: player.achievementEntitlements.map(
            (entry) => (entry.unlocked ? { ...entry, spent: true } : entry),
          ),
        })),
      },
      0,
      (where) => where.x >= 5,
    );
  };

  /** The Cult plays its one turn with the Normal policy. */
  function policyTurn(start: GameStateV7): readonly CommandV7[] {
    const actor = cultId(start);
    const commands: CommandV7[] = [];
    let state = start;
    for (let accepted = 0; accepted < 128; accepted += 1) {
      const view = viewForV7(state, actor);
      const chosen = chooseNormalCommandV7(view);
      const command = chooseNormalTurnCommandV7(view, accepted, 128, chosen);
      if (command === null) throw new Error("no command");
      if (command.kind === "END_TURN") return commands;
      expect(
        queryAiReadyCommandsV7(view).some(
          (item) => JSON.stringify(item.command) === JSON.stringify(command),
        ),
        command.kind,
      ).toBe(true);
      commands.push(command);
      state = applyOkV7(state, actor, command).state;
    }
    throw new Error("the turn did not end");
  }

  it("summons an Imp toward a free village near its Summoner, with no enemy in sight", () => {
    expect(CULT_IMP_VILLAGE_RADIUS_V7).toBe(6);
    expect(CULT_SUMMON_CLASS_V7.IMP_VILLAGE).toBeGreaterThan(
      CULT_SUMMON_CLASS_V7.IMP,
    );
    const SUMMONER = at(8, 3);
    const summons = policyTurn(scene([own("CAPTAIN", SUMMONER)])).filter(
      (command) => command.kind === "SUMMON",
    );
    expect(summons).toHaveLength(1);
    const summon = summons[0];
    expect(summon).toMatchObject({ daemon: "IMP" });
    expect(summon !== undefined && "helperUnitId" in summon).toBe(false);
    // On the summon tile nearest a village: beside the one on (8, 5).
    if (summon?.kind === "SUMMON") expect(gap(summon.at, at(8, 5))).toBe(1);
    // Sanity (the mutation): with no village, and no enemy in sight, it
    // summons no Imp.
    expect(
      policyTurn(withoutVillagesV7(scene([own("CAPTAIN", SUMMONER)]))).filter(
        (command) => command.kind === "SUMMON",
      ),
    ).toEqual([]);
  });

  it("summons no second Imp for one village", () => {
    const state = withHorrorV7(
      scene([own("CAPTAIN", at(8, 2))], 4),
      0,
      at(10, 0),
      { role: "IMP", activation: SPENT },
    );
    // One Imp already; three free villages within 6 of the Summoner: two
    // more Imps are wanted, one a turn (one Summoner).
    expect(
      policyTurn(state).filter((command) => command.kind === "SUMMON"),
    ).toHaveLength(1);
    // With an Imp for each of the three villages, none.
    const three = [at(10, 1), at(9, 0)].reduce(
      (current, where) =>
        withHorrorV7(current, 0, where, { role: "IMP", activation: SPENT }),
      state,
    );
    expect(
      policyTurn(three).filter((command) => command.kind === "SUMMON"),
    ).toEqual([]);
  });

  it("walks an Imp onto a free village, and takes the village it stands on", () => {
    const walker = withHorrorV7(scene([]), 0, at(8, 3), { role: "IMP" });
    const imp = idAt(walker, at(8, 3));
    const moves = policyTurn(walker).filter(
      (command) => command.kind === "MOVE" && command.unitId === imp,
    );
    // It ends its Move on one of the free villages (5, 5) and (8, 5).
    expect(
      moves.some(
        (command) =>
          command.kind === "MOVE" &&
          [at(5, 5), at(8, 5)].some((village) =>
            same(command.path.at(-1), village),
          ),
      ),
    ).toBe(true);
    // An Imp that began its turn on a village takes it.
    const taker = eligible(
      withHorrorV7(scene([]), 0, at(8, 5), { role: "IMP" }),
      at(8, 5),
    );
    expect(policyTurn(taker)).toContainEqual({
      kind: "CAPTURE",
      unitId: idAt(taker, at(8, 5)),
    });
  });
});
