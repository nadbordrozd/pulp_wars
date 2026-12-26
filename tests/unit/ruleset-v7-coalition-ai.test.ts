import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  chooseNormalTurnCommandV7,
  inspectNormalArmyV7,
  inspectNormalTacticalFactsV7,
} from "../../src/ai/v7";
import {
  viewForV7,
  type CommandV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import {
  applyOkV7,
  seatIdV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at, fieldV7, forestV7, patchTileV7 } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-9fug`: the Normal AI against a player whom several allied AI
 * seats fight (the user, 2026-12-05: five allied AIs "could have crushed me
 * from the beginning but didn't", and some cities did not level up).
 *
 * The coalition: an army seat weighs its allies' fighting units at a
 * position as its own (`armyAssaultV7`), counts them as company in its
 * "together" rules, marches on the player's city its allies already fight
 * at, and sets its wave out to join them (`campaignPlanForPolicyV7`).
 *
 * The economy: with no hostile land unit near an own center and an army
 * that is not thin, a Farm, a Mine, or a Lumber Camp (at most 3 Coins a
 * point of population) goes before training, and a war far from home no
 * longer stops a city level (`armySafeGrowthV7`); a city under real threat
 * still trains first.
 *
 * Boards (tests/fixtures/v7-goblin-arena.ts, every tile explored, open
 * Grass): three seats, capitals (2, 2) the player (seat 0), (11, 11) and
 * (11, 2) the allied AI seats 1 and 2; four seats, capitals (13, 4) the
 * player, (4, 4), (13, 13), and (4, 13). Two seats: capitals (8, 8) and
 * (2, 8). No match is played: each test runs one decision or one turn.
 */

const HUMANS3: readonly FactionIdV7[] = ["ORIGINAL", "ORIGINAL", "ORIGINAL"];
const HUMANS4: readonly FactionIdV7[] = [
  "ORIGINAL",
  "ORIGINAL",
  "ORIGINAL",
  "ORIGINAL",
];

/** The arena without its villages (no errand draws a unit away). */
function bare(state: GameStateV7): GameStateV7 {
  let next = state;
  for (const tile of state.board.tiles)
    if (tile.site === "VILLAGE")
      next = patchTileV7(next, tile.at, { site: null });
  return next;
}

/** A Cooperative field: the player is seat 0, the AI seats are allies. */
function coalition(
  pieces: readonly GoblinPieceV7[],
  factions: readonly FactionIdV7[] = HUMANS3,
  activeSeat = 1,
): GameStateV7 {
  const techs: Record<number, readonly TechnologyIdV7[]> = {};
  factions.forEach((_faction, seat) => {
    techs[seat] = ["DRILL"];
  });
  return bare(
    fieldV7(pieces, {
      factions,
      aiMode: "COOPERATIVE",
      coins: 0,
      activeSeat,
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

const distance = (left: CoordV7, right: CoordV7): number =>
  Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));

const armyOf = (state: GameStateV7, seat: number) =>
  inspectNormalArmyV7(viewForV7(state, seatIdV7(state, seat)));

/** The summed distance of a seat's land units to `to`. */
function spread(state: GameStateV7, seat: number, to: CoordV7): number {
  const owner = seatIdV7(state, seat);
  return state.units
    .filter((unit) => unit.ownerId === owner && unit.form === "LAND")
    .reduce((total, unit) => total + distance(unit.at, to), 0);
}

const PLAYER_CAPITAL = at(2, 2);

describe("pulp_wars-9fug: the coalition commits", () => {
  // Two Swordsmen of the player; three Fighters of each allied seat. One
  // seat alone (60 against 78, three units against two) has no position to
  // commit on; the two together (120, six against two) have.
  const front: readonly GoblinPieceV7[] = [
    { seat: 0, role: "SWORDSMAN", at: at(4, 4) },
    { seat: 0, role: "SWORDSMAN", at: at(5, 3) },
    { seat: 1, role: "FIGHTER", at: at(6, 6) },
    { seat: 1, role: "FIGHTER", at: at(7, 6) },
    { seat: 1, role: "FIGHTER", at: at(6, 7) },
  ];
  const allies: readonly GoblinPieceV7[] = [
    { seat: 2, role: "FIGHTER", at: at(7, 3) },
    { seat: 2, role: "FIGHTER", at: at(7, 2) },
    { seat: 2, role: "FIGHTER", at: at(7, 4) },
  ];

  it("weighs the allies' units at the position: one seat alone does not commit, the coalition does", () => {
    const alone = coalition(front);
    expect(armyOf(alone, 1).positions.map((entry) => entry.mode)).toEqual([
      "NONE",
    ]);
    const together = coalition([...front, ...allies]);
    const [position] = armyOf(together, 1).positions;
    expect(position?.mode).toBe("COMMIT");
    // Its own units only: the allies are weighed, never moved.
    expect(position?.ownIds).toHaveLength(3);
    expect(position?.near).toBe(120);
  });

  it("a superior allied army next to the player's units attacks and advances on the player's city", () => {
    const state = coalition([...front, ...allies]);
    const turn = policyTurn(state, 1);
    const human = seatIdV7(state, 0);
    const attacks = turn.commands.filter(
      (command): command is Extract<CommandV7, { kind: "ATTACK" }> =>
        command.kind === "ATTACK",
    );
    expect(attacks.length).toBeGreaterThan(0);
    for (const attack of attacks)
      expect(
        state.units.find((unit) => unit.id === attack.targetUnitId)?.ownerId,
      ).toBe(human);
    expect(spread(turn.state, 1, PLAYER_CAPITAL)).toBeLessThan(
      spread(state, 1, PLAYER_CAPITAL),
    );
  });

  it("the same seat without its allies beside it does not attack Swordsmen piecemeal", () => {
    const turn = policyTurn(coalition(front), 1);
    expect(turn.commands.some((command) => command.kind === "ATTACK")).toBe(
      false,
    );
  });

  it("closes in on a position that only the coalition outweighs", () => {
    // Three Swordsmen; four Fighters of each seat, three tiles off. Alone
    // each seat ended its turn where it stood.
    const state = coalition([
      { seat: 0, role: "SWORDSMAN", at: at(5, 5) },
      { seat: 0, role: "SWORDSMAN", at: at(6, 5) },
      { seat: 0, role: "SWORDSMAN", at: at(5, 6) },
      { seat: 1, role: "FIGHTER", at: at(8, 8) },
      { seat: 1, role: "FIGHTER", at: at(9, 8) },
      { seat: 1, role: "FIGHTER", at: at(8, 9) },
      { seat: 1, role: "FIGHTER", at: at(9, 9) },
      { seat: 2, role: "FIGHTER", at: at(8, 3) },
      { seat: 2, role: "FIGHTER", at: at(9, 3) },
      { seat: 2, role: "FIGHTER", at: at(9, 4) },
      { seat: 2, role: "FIGHTER", at: at(8, 4) },
    ]);
    for (const seat of [1, 2])
      expect(armyOf(state, seat).positions.map((entry) => entry.mode)).toEqual([
        "COMMIT",
      ]);
    const turn = policyTurn(state, 1);
    expect(
      turn.commands.filter((command) => command.kind === "MOVE"),
    ).not.toHaveLength(0);
    expect(spread(turn.state, 1, at(5, 5))).toBeLessThan(
      spread(state, 1, at(5, 5)),
    );
  });
});

describe("pulp_wars-9fug: allied seats share the enemy", () => {
  it("two allied AI seats both march on the player", () => {
    const state = coalition([
      { seat: 0, role: "FIGHTER", at: at(3, 4) },
      { seat: 1, role: "FIGHTER", at: at(9, 9) },
      { seat: 1, role: "FIGHTER", at: at(9, 10) },
      { seat: 2, role: "FIGHTER", at: at(9, 3) },
      { seat: 2, role: "FIGHTER", at: at(9, 4) },
    ]);
    const capital = state.cities.find(
      (city) => city.ownerId === seatIdV7(state, 0),
    );
    for (const seat of [1, 2]) {
      const campaign = inspectNormalTacticalFactsV7(
        viewForV7(state, seatIdV7(state, seat)),
      ).campaign;
      expect(campaign.atWar).toBe(true);
      expect(campaign.assignments.map((entry) => entry.job)).toEqual([
        "ATTACK",
        "ATTACK",
      ]);
      for (const assignment of campaign.assignments)
        expect(assignment.targetCityId).toBe(capital?.id);
    }
  });

  it("sets its wave out at once when its ally's units are already at the player's city", () => {
    // Seat 1 has one Fighter at home and a free slot: its wave waits for a
    // second unit, unless seat 2's units already stand at the city.
    const home: readonly GoblinPieceV7[] = [
      { seat: 1, role: "FIGHTER", at: at(10, 10) },
    ];
    const waveOf = (state: GameStateV7) =>
      inspectNormalTacticalFactsV7(viewForV7(state, seatIdV7(state, 1)))
        .campaign.targets;
    const [waiting] = waveOf(coalition(home));
    expect(waiting).toMatchObject({ home: 1, out: 0, needed: 2, push: false });
    const [joining] = waveOf(
      coalition([
        ...home,
        { seat: 2, role: "FIGHTER", at: at(4, 3) },
        { seat: 2, role: "FIGHTER", at: at(4, 4) },
      ]),
    );
    expect(joining).toMatchObject({ home: 1, out: 0, push: true });
  });

  it("marches on the player's city its ally already fights at, not the nearer one", () => {
    // Four seats; seat 3's capital (4, 13) is the player's second city and
    // seat 3 is out. Seat 1's six Fighters are five steps from the
    // player's undefended capital (13, 4) and from his city (4, 13), whose
    // two holders seat 2's Fighters are fighting. Before, seat 1 marched
    // on the capital and left its ally alone.
    let state = coalition(
      [
        { seat: 0, role: "FIGHTER", at: at(4, 12) },
        { seat: 0, role: "FIGHTER", at: at(5, 12) },
        { seat: 1, role: "FIGHTER", at: at(6, 7) },
        { seat: 1, role: "FIGHTER", at: at(7, 7) },
        { seat: 1, role: "FIGHTER", at: at(8, 7) },
        { seat: 1, role: "FIGHTER", at: at(6, 8) },
        { seat: 1, role: "FIGHTER", at: at(7, 8) },
        { seat: 1, role: "FIGHTER", at: at(8, 8) },
        { seat: 2, role: "FIGHTER", at: at(6, 10) },
        { seat: 2, role: "FIGHTER", at: at(7, 11) },
        { seat: 2, role: "FIGHTER", at: at(7, 12) },
      ],
      HUMANS4,
    );
    const human = seatIdV7(state, 0);
    const gone = seatIdV7(state, 3);
    state = checkedV7({
      ...state,
      players: state.players.map((player) =>
        player.id === gone
          ? { ...player, status: "ELIMINATED" as const }
          : player,
      ),
      cities: state.cities.map((city) =>
        city.ownerId === gone ? { ...city, ownerId: human } : city,
      ),
    });
    const fought = state.cities.find(
      (city) => city.at.x === 4 && city.at.y === 13,
    );
    const campaign = inspectNormalTacticalFactsV7(
      viewForV7(state, seatIdV7(state, 1)),
    ).campaign;
    expect(campaign.assignments).toHaveLength(6);
    for (const assignment of campaign.assignments)
      expect(assignment.job).toBe("ATTACK");
    // `pulp_wars-miwj`: before anyone has moved, the Fighter on (7, 7) is
    // shut in behind its friends, and its plan leads round them, here to
    // the other city. That Move ranks last (`ARMY_FLANK_PRIORITY_V7`), and
    // the plan is made again once they have gone: the turn's commands in
    // this scene are the same as before.
    const shutIn = state.units.find(
      (unit) => unit.at.x === 7 && unit.at.y === 7,
    );
    for (const assignment of campaign.assignments)
      if (assignment.unitId !== shutIn?.id)
        expect(assignment.targetCityId).toBe(fought?.id);
  });
});

describe("pulp_wars-9fug: cities grow", () => {
  const ECONOMY: readonly TechnologyIdV7[] = [
    "GATHERING",
    "HUNTING",
    "FORESTRY",
    "SAWMILLING",
    "MARKSMANSHIP",
    "DRILL",
  ];

  /**
   * Two seats: the AI is seat 0 (capital (8, 8), level 1, a Forest at
   * (7, 7) in its land), at war with seat 1 (its city is known), with 5
   * Coins and a free unit slot (its units have no home). Its Fighters
   * stand off at (5, 4) and (6, 3); the enemy Fighter stands at `enemy`.
   */
  function economy(
    enemy: CoordV7,
    options: {
      readonly own?: readonly CoordV7[];
      readonly coins?: number;
    } = {},
  ): GameStateV7 {
    const own = options.own ?? [at(5, 4), at(6, 3), at(10, 10)];
    let state = fieldV7(
      [
        ...own.map((where) => ({
          seat: 0,
          role: "FIGHTER" as const,
          at: where,
        })),
        { seat: 1, role: "FIGHTER", at: enemy },
      ],
      {
        factions: ["ORIGINAL", "ORIGINAL"],
        coins: options.coins ?? 5,
        techs: { 0: ECONOMY, 1: ["DRILL"] },
      },
    );
    state = forestV7(bare(state), at(7, 7));
    const self = seatIdV7(state, 0);
    return checkedV7({
      ...state,
      units: state.units.map((unit) =>
        unit.ownerId === self ? { ...unit, homeCityId: null } : unit,
      ),
    });
  }

  const decide = (state: GameStateV7, seat = 0): CommandV7 | null =>
    chooseNormalCommandV7(viewForV7(state, seatIdV7(state, seat))).command;

  it("an AI with spare Coins and a safe position spends them on growth before a unit", () => {
    // The enemy army is in the field (five tiles from the capital, beside
    // the seat's Fighters): before, every Coin went to units while the
    // city could train, and the Lumber Camp was no candidate at all.
    const state = economy(at(3, 5));
    const army = armyOf(state, 0);
    expect(army.war).toBe(true);
    expect(army.threatDistance).toBeGreaterThan(4);
    expect(decide(state)).toEqual({ kind: "BUILD_LUMBER_CAMP", at: at(7, 7) });
  });

  it("an AI under real threat still trains first", () => {
    // The enemy two tiles from the capital: the city trains.
    const state = economy(at(6, 6));
    expect(decide(state)?.kind).toBe("TRAIN");
    const turn = policyTurn(state, 0);
    const kinds = turn.commands.map((command) => command.kind);
    expect(kinds.indexOf("TRAIN")).toBeGreaterThanOrEqual(0);
    expect(kinds).not.toContain("BUILD_LUMBER_CAMP");
  });

  it("a thin army still trains first", () => {
    // One unit for one city: fewer than its cities and two more.
    const state = economy(at(3, 5), { own: [at(5, 4)] });
    expect(decide(state)?.kind).toBe("TRAIN");
  });

  it("a war far from home does not stop a city level", () => {
    // The capital at 1 of 2 population (a Fruit harvested); the Lumber
    // Camp levels it. With 4 Coins (the Marksman costs as much) the war
    // footing held it back before and the seat trained.
    let state = economy(at(3, 5), { coins: 6 });
    state = patchTileV7(state, at(9, 9), { resource: "FRUIT" });
    state = applyOkV7(state, seatIdV7(state, 0), {
      kind: "HARVEST_FRUIT",
      at: at(9, 9),
    }).state;
    expect(decide(state)).toEqual({ kind: "BUILD_LUMBER_CAMP", at: at(7, 7) });
  });

  it("an AI with a pending level-up reward takes it", () => {
    let state = economy(at(3, 5), { coins: 6 });
    state = patchTileV7(state, at(9, 9), { resource: "FRUIT" });
    const self = seatIdV7(state, 0);
    state = applyOkV7(state, self, {
      kind: "HARVEST_FRUIT",
      at: at(9, 9),
    }).state;
    state = applyOkV7(state, self, {
      kind: "BUILD_LUMBER_CAMP",
      at: at(7, 7),
    }).state;
    expect(state.pendingChoices).toHaveLength(1);
    const command = decide(state);
    expect(command?.kind).toBe("CHOOSE_CITY_REWARD");
    const turn = policyTurn(state, 0);
    expect(turn.commands[0]?.kind).toBe("CHOOSE_CITY_REWARD");
    const capital = turn.state.cities.find((city) => city.ownerId === self);
    expect(capital?.level).toBe(2);
    expect(capital?.rewards.map((reward) => reward.reachedLevel)).toEqual([2]);
  });
});
