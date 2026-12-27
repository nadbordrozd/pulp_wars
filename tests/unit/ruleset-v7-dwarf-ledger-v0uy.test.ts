import { describe, expect, it } from "vitest";
import {
  ASSEMBLE_COST_V7,
  BLOOD_DEBT_FREE_UNIT_COINS_V7,
  TECHNOLOGY_IDS_V7,
  applyCommandV7,
  bloodDebtPriceV7,
  canonicalHash,
  parseGameStateV7,
  previewBombRunV7,
  previewTunnelV7,
  projectEventsV7,
  technologyDisplayNameV7,
  viewForV7,
  type BloodDebtV7,
  type CoordV7,
  type DomainEventV7,
  type GameStateV7,
  type PlayerViewV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import {
  EXHAUSTED_V7,
  bombV7,
  dwarfFieldV7,
  offeredOfV7,
  tunnelV7,
} from "../fixtures/v7-dwarf";
import {
  applyOkV7,
  endTurnUntilV7,
  seatIdV7,
  unitAtV7,
} from "../fixtures/v7-goblin-arena";
import { type IcePieceV7 } from "../fixtures/v7-ice-folk";
import { playV7 } from "../fixtures/v7-martian";
import {
  activeIdV7,
  at,
  attackV7,
  patchUnitV7,
  unexploreV7,
} from "../fixtures/v7-revision20";

// The Ledger (`pulp_wars-v0uy`, 7r155; docs/product/RULESET_7_CURRENT.md
// section 22.16). Every match here is a hand-built position of a few units:
// the Dwarf seat 0 against one or two hostile seats on the 11 x 11 field.

const FAR: IcePieceV7 = { seat: 1, role: "FIGHTER", at: at(1, 1) };
/** No Commerce (Compound Interest), and no Dive or Blasting Charges. */
const PLAIN = TECHNOLOGY_IDS_V7.filter(
  (tech) =>
    !["COMMERCE", "RAIDING", "CHIVALRY", "SIEGECRAFT", "EXPLOSIVES"].includes(
      tech,
    ),
);
const NO_INTEREST = { techs: { 0: PLAIN } } as const;

/** `state` with debts owed to seat `seat` (0) by the units on these tiles. */
function owing(
  state: GameStateV7,
  debts: readonly {
    readonly by: CoordV7;
    readonly coins: number;
    readonly seat?: number;
  }[],
): GameStateV7 {
  return checkedV7({
    ...state,
    bloodDebts: debts
      .map((debt): BloodDebtV7 => ({
        playerId: seatIdV7(state, debt.seat ?? 0),
        unitId: unitAtV7(state, debt.by).id,
        coins: debt.coins,
      }))
      .sort(
        (left, right) =>
          left.playerId - right.playerId || left.unitId - right.unitId,
      ),
  });
}

const coinsOf = (state: GameStateV7, seat: number): number =>
  state.players.find((player) => player.seat === seat)?.coins ?? NaN;

const ofKind = <K extends DomainEventV7["kind"]>(
  events: readonly DomainEventV7[],
  kind: K,
): readonly Extract<DomainEventV7, { kind: K }>[] =>
  events.filter(
    (event): event is Extract<DomainEventV7, { kind: K }> =>
      event.kind === kind,
  );

/** The seat-1 turn: the enemy acts on the field built for seat 0. */
const ENEMY_TURN = { ...NO_INTEREST, activeSeat: 1 } as const;

/** The preview of an attack with the Ledger emptied: the plain fight. */
function without(state: GameStateV7): GameStateV7 {
  const rest = { ...state };
  delete (rest as { bloodDebts?: unknown }).bloodDebts;
  return checkedV7(rest);
}

describe("rule 1: a killer is entered with the dead unit's price", () => {
  it("opens a debt on the unit whose attack kills, exact, and known to the Dwarves", () => {
    const state = dwarfFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(5, 3), hp: 1 },
        { seat: 1, role: "FIGHTER", at: at(5, 2) },
      ],
      ENEMY_TURN,
    );
    const killer = unitAtV7(state, at(5, 2));
    const victim = unitAtV7(state, at(5, 3));
    const run = attackV7(state, at(5, 2), at(5, 3));
    expect(run.combat.defenderDies).toBe(true);
    expect(run.state.bloodDebts).toEqual([
      { playerId: seatIdV7(state, 0), unitId: killer.id, coins: 2 },
    ]);
    expect(ofKind(run.events, "BLOOD_DEBT_OPENED")).toEqual([
      {
        kind: "BLOOD_DEBT_OPENED",
        playerId: seatIdV7(state, 0),
        unitId: killer.id,
        victimUnitId: victim.id,
        coins: 2,
        owed: 2,
      },
    ]);
    // The Dwarves see the debt, with what it is worth now; the debtor's
    // owner does not (`pulp_wars-nvoz`).
    expect(viewForV7(run.state, seatIdV7(state, 0)).bloodDebts).toEqual([
      {
        playerId: seatIdV7(state, 0),
        unitId: killer.id,
        coins: 2,
        bonus: 1,
      },
    ]);
    expect("bloodDebts" in viewForV7(run.state, seatIdV7(state, 1))).toBe(
      false,
    );
  });

  it("enters a unit that kills by retaliation", () => {
    const state = dwarfFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(5, 3), hp: 1 },
        { seat: 1, role: "FIGHTER", at: at(5, 2) },
      ],
      NO_INTEREST,
    );
    const run = attackV7(state, at(5, 3), at(5, 2));
    expect(run.combat.attackerDies).toBe(true);
    expect(run.state.bloodDebts).toEqual([
      {
        playerId: seatIdV7(state, 0),
        unitId: unitAtV7(state, at(5, 2)).id,
        coins: 2,
      },
    ]);
  });

  it("adds up several kills by one unit, a splash of two at once included", () => {
    const state = owing(
      dwarfFieldV7(
        [
          { seat: 0, role: "FIGHTER", at: at(5, 4), hp: 1 },
          { seat: 0, role: "MARKSMAN", at: at(6, 4), hp: 1 },
          { seat: 1, role: "CATAPULT", at: at(5, 2) },
        ],
        { ...ENEMY_TURN, factions: ["DWARF", "UNDEAD"] },
      ),
      [{ by: at(5, 2), coins: 5 }],
    );
    const run = attackV7(state, at(5, 2), at(5, 4));
    const dead = [at(5, 4), at(6, 4)].filter(
      (where) =>
        !run.state.units.some((unit) => unit.id === unitAtV7(state, where).id),
    );
    expect(dead).toHaveLength(2);
    // 5 already, a Hammerer (2) and a trained Gunner (3); one entry.
    expect(run.state.bloodDebts?.map((debt) => debt.coins)).toEqual([10]);
    expect(
      ofKind(run.events, "BLOOD_DEBT_OPENED").map((event) => event.owed),
    ).toEqual([7, 10]);
  });

  it("prices a unit by its printed price: 2 for an assembled Gunner, 10 for a free unit", () => {
    const state = dwarfFieldV7([
      { seat: 0, role: "MARKSMAN", at: at(4, 4) },
      { seat: 0, role: "JUGGERNAUT", at: at(6, 4) },
      { seat: 0, role: "KNIGHT", at: at(8, 4) },
      FAR,
    ]);
    const gunner = unitAtV7(state, at(4, 4));
    expect(bloodDebtPriceV7(state, gunner)).toBe(3);
    expect(bloodDebtPriceV7(state, { ...gunner, assembled: true })).toBe(
      ASSEMBLE_COST_V7,
    );
    expect(bloodDebtPriceV7(state, unitAtV7(state, at(6, 4)))).toBe(
      BLOOD_DEBT_FREE_UNIT_COINS_V7,
    );
    // Arms Industry (every technology) does not lower a Steam Tank's 9.
    expect(bloodDebtPriceV7(state, unitAtV7(state, at(8, 4)))).toBe(9);
  });

  it("marks the Gunner an Engineer assembles, and its killer owes 2", () => {
    const state = dwarfFieldV7([
      { seat: 0, role: "CAPTAIN", at: at(7, 7) },
      { seat: 1, role: "FIGHTER", at: at(6, 5) },
    ]);
    const assemble = offeredOfV7(state, at(7, 7), "ASSEMBLE").find(
      (command) =>
        command.kind === "ASSEMBLE" && command.to.x === 7 && command.to.y === 6,
    );
    if (assemble === undefined) throw new Error("no Assemble offered");
    const built = playV7(state, assemble).state;
    const gunner = unitAtV7(built, at(7, 6));
    expect(gunner.assembled).toBe(true);
    const theirs = endTurnUntilV7(built, seatIdV7(built, 1)).state;
    const enemy = patchUnitV7(theirs, gunner.at, { hp: 1 });
    const run = attackV7(enemy, at(6, 5), at(7, 6));
    expect(run.state.bloodDebts?.map((debt) => debt.coins)).toEqual([
      ASSEMBLE_COST_V7,
    ]);
  });

  it("opens nothing without a killer on the board: a dead exploder", () => {
    // A Goblin Rocketeer killed by a Hammerer blows it up: the exploder is
    // credited with the Hammerer but is dead.
    const state = dwarfFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(5, 3), hp: 1 },
        { seat: 0, role: "FIGHTER", at: at(5, 2) },
        { seat: 1, role: "MARKSMAN", at: at(5, 4), hp: 1 },
        FAR,
      ],
      { ...NO_INTEREST, factions: ["DWARF", "GOBLIN"] },
    );
    const run = attackV7(state, at(5, 3), at(5, 4));
    expect(run.combat.defenderDies).toBe(true);
    if (
      run.state.units.some((unit) => unit.id === unitAtV7(state, at(5, 3)).id)
    )
      throw new Error("the blast must kill the Hammerer");
    expect("bloodDebts" in run.state).toBe(false);
    expect(ofKind(run.events, "BLOOD_DEBT_OPENED")).toEqual([]);
  });
});

describe("rule 2: every land unit of the seat hits a debtor harder", () => {
  const PIECES: readonly IcePieceV7[] = [
    { seat: 0, role: "FIGHTER", at: at(5, 3) },
    { seat: 1, role: "FIGHTER", at: at(5, 2) },
    { seat: 1, role: "FIGHTER", at: at(6, 2) },
  ];

  it("adds +1 Attack against the debtor alone, the same for one kill or many", () => {
    const base = dwarfFieldV7(PIECES, NO_INTEREST);
    const plain = attackV7(base, at(5, 3), at(5, 2));
    expect(plain.preview.bloodDebt).toBeUndefined();
    const damages = [2, 20].map((coins) => {
      const run = attackV7(
        owing(base, [{ by: at(5, 2), coins }]),
        at(5, 3),
        at(5, 2),
      );
      expect(run.preview.bloodDebt).toEqual({ attack: 1, coins });
      return run.combat.damageToDefender;
    });
    // Attack 2 -> 3 against Defense 2: 5 -> 8 damage (rounded half up).
    expect(plain.combat.damageToDefender).toBe(5);
    expect(damages).toEqual([8, 8]);
    // Its neighbour owes nothing and takes the plain blow.
    expect(
      attackV7(owing(base, [{ by: at(5, 2), coins: 2 }]), at(5, 3), at(6, 2))
        .combat.damageToDefender,
    ).toBe(5);
  });

  it("does not add it to retaliation", () => {
    const base = dwarfFieldV7(PIECES, ENEMY_TURN);
    const plain = attackV7(base, at(5, 2), at(5, 3));
    const indebted = attackV7(
      owing(base, [{ by: at(5, 2), coins: 4 }]),
      at(5, 2),
      at(5, 3),
    );
    expect(indebted.combat.damageToAttacker).toBe(
      plain.combat.damageToAttacker,
    );
    expect(indebted.combat.damageToAttacker).toBeGreaterThan(0);
  });

  it("adds 1 damage to a bomb, before the target's armour, previewed exactly", () => {
    const base = dwarfFieldV7(
      [
        { seat: 0, role: "RAIDER", at: at(5, 2) },
        { seat: 1, role: "FIGHTER", at: at(5, 4) },
      ],
      NO_INTEREST,
    );
    const damage = (state: GameStateV7): number => {
      const command = bombV7(state, at(5, 2), at(5, 4), at(5, 2));
      const preview = previewBombRunV7(
        viewForV7(state, activeIdV7(state)),
        command,
      );
      const event = ofKind(playV7(state, command).events, "UNIT_BOMBED")[0];
      expect(preview?.damage).toBe(event?.damage);
      return event?.damage ?? NaN;
    };
    expect(damage(base)).toBe(6);
    const debtor = owing(base, [{ by: at(5, 4), coins: 3 }]);
    expect(damage(debtor)).toBe(7);
    expect(
      previewBombRunV7(
        viewForV7(debtor, activeIdV7(debtor)),
        bombV7(debtor, at(5, 2), at(5, 4), at(5, 2)),
      )?.bloodDebt,
    ).toEqual({ bonus: 1, coins: 3 });
  });

  it("adds 1 damage to an eruption, and a kill by it collects", () => {
    const base = dwarfFieldV7(
      [
        { seat: 0, role: "GUARD", at: at(5, 2) },
        { seat: 1, role: "FIGHTER", at: at(6, 5), hp: 3 },
        { seat: 1, role: "FIGHTER", at: at(5, 5), hp: 3 },
      ],
      NO_INTEREST,
    );
    const state = owing(base, [{ by: at(6, 5), coins: 4 }]);
    const debtor = unitAtV7(state, at(6, 5));
    const other = unitAtV7(state, at(5, 5));
    const command = tunnelV7(state, at(5, 2), at(6, 4));
    const forecast = previewTunnelV7(
      viewForV7(state, activeIdV7(state)),
      command,
    );
    expect(
      forecast?.eruptionTargets.map((target) => [
        target.unitId,
        target.damage,
        target.dies,
      ]),
    ).toEqual(
      expect.arrayContaining([
        [debtor.id, 3, true],
        [other.id, 2, false],
      ]) as unknown,
    );
    const dug = playV7(state, command).state;
    // Hurt and busy in their own turn, so neither recovers.
    const hurt = { hp: 3, activation: EXHAUSTED_V7 };
    const enemy = [debtor, other].reduce(
      (turn, unit) => patchUnitV7(turn, unit.at, hurt),
      endTurnUntilV7(dug, seatIdV7(state, 1)).state,
    );
    const before = coinsOf(enemy, 0);
    const up = endTurnUntilV7(enemy, seatIdV7(state, 0));
    expect(up.state.units.some((unit) => unit.id === debtor.id)).toBe(false);
    expect(up.state.units.find((unit) => unit.id === other.id)?.hp).toBe(1);
    expect(ofKind(up.events, "BLOOD_DEBT_COLLECTED")).toEqual([
      {
        kind: "BLOOD_DEBT_COLLECTED",
        playerId: seatIdV7(state, 0),
        unitId: debtor.id,
        coins: 4,
      },
    ]);
    expect("bloodDebts" in up.state).toBe(false);
    expect(coinsOf(up.state, 0)).toBeGreaterThanOrEqual(before + 4);
  });
});

describe("rule 3: whoever kills the debtor collects the whole debt", () => {
  it("pays the seat for a kill by attack and strikes the entry out", () => {
    const state = owing(
      dwarfFieldV7(
        [
          { seat: 0, role: "FIGHTER", at: at(5, 3) },
          { seat: 1, role: "FIGHTER", at: at(5, 2), hp: 6 },
        ],
        NO_INTEREST,
      ),
      [{ by: at(5, 2), coins: 5 }],
    );
    const run = attackV7(state, at(5, 3), at(5, 2));
    expect(run.preview.defenderDies).toBe(true);
    expect(coinsOf(run.state, 0)).toBe(coinsOf(state, 0) + 5);
    expect("bloodDebts" in run.state).toBe(false);
    // Owner only, like Plunder.
    const collected = (seat: number): number =>
      projectEventsV7(
        state,
        run.state,
        seatIdV7(state, seat),
        run.events,
      ).events.filter((event) => event.kind === "BLOOD_DEBT_COLLECTED").length;
    expect([collected(0), collected(1)]).toEqual([1, 0]);
  });

  it("pays in the enemy's own turn when the debtor dies on a Dwarf's guard", () => {
    const state = owing(
      dwarfFieldV7(
        [
          { seat: 0, role: "FIGHTER", at: at(5, 3) },
          { seat: 1, role: "FIGHTER", at: at(5, 2), hp: 1 },
        ],
        ENEMY_TURN,
      ),
      [{ by: at(5, 2), coins: 8 }],
    );
    expect(activeIdV7(state)).toBe(seatIdV7(state, 1));
    const run = attackV7(state, at(5, 2), at(5, 3));
    expect(run.combat.attackerDies).toBe(true);
    expect(coinsOf(run.state, 0)).toBe(coinsOf(state, 0) + 8);
    expect("bloodDebts" in run.state).toBe(false);
  });

  it("collects by a bomb", () => {
    const state = owing(
      dwarfFieldV7(
        [
          { seat: 0, role: "RAIDER", at: at(5, 2) },
          { seat: 1, role: "FIGHTER", at: at(5, 4), hp: 7 },
          FAR,
        ],
        NO_INTEREST,
      ),
      [{ by: at(5, 4), coins: 3 }],
    );
    const run = playV7(state, bombV7(state, at(5, 2), at(5, 4), at(5, 2)));
    expect(ofKind(run.events, "BLOOD_DEBT_COLLECTED")).toHaveLength(1);
    expect(coinsOf(run.state, 0)).toBe(coinsOf(state, 0) + 3);
  });
});

describe("rule 4: when a debt lapses, and when it follows the unit", () => {
  const THREE = {
    factions: ["DWARF", "ORIGINAL", "ORIGINAL"],
    ...NO_INTEREST,
  } as const;

  it("collects by the splash of an attack on another unit", () => {
    const state = owing(
      dwarfFieldV7(
        [
          { seat: 0, role: "BATTLESHIP", form: "NAVAL", at: at(5, 2) },
          { seat: 1, role: "GUARD", at: at(5, 4) },
          { seat: 1, role: "FIGHTER", at: at(6, 4), hp: 1 },
          FAR,
        ],
        { ...NO_INTEREST, water: [at(5, 2)] },
      ),
      [{ by: at(6, 4), coins: 6 }],
    );
    const debtor = unitAtV7(state, at(6, 4));
    const run = attackV7(state, at(5, 2), at(5, 4));
    // The target owes nothing and lives; the splash beside it collects.
    expect(run.combat.defenderDies).toBe(false);
    expect(
      ofKind(run.events, "UNIT_DIED").map((event) => event.unitId),
    ).toEqual([debtor.id]);
    expect(ofKind(run.events, "BLOOD_DEBT_COLLECTED")).toMatchObject([
      { playerId: seatIdV7(state, 0), unitId: debtor.id, coins: 6 },
    ]);
    expect(coinsOf(run.state, 0)).toBe(coinsOf(state, 0) + 6);
    expect("bloodDebts" in run.state).toBe(false);
  });

  it("lapses without a Coin when another seat kills the debtor", () => {
    let state = dwarfFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(9, 9) },
        { seat: 1, role: "FIGHTER", at: at(5, 3), hp: 1 },
        { seat: 2, role: "FIGHTER", at: at(5, 2) },
      ],
      THREE,
    );
    state = owing(endTurnUntilV7(state, seatIdV7(state, 2)).state, [
      { by: at(5, 3), coins: 6 },
    ]);
    const run = attackV7(state, at(5, 2), at(5, 3));
    expect(run.combat.defenderDies).toBe(true);
    expect("bloodDebts" in run.state).toBe(false);
    expect(coinsOf(run.state, 0)).toBe(coinsOf(state, 0));
    expect(ofKind(run.events, "BLOOD_DEBT_COLLECTED")).toEqual([]);
  });

  it("follows a debtor another hostile seat mind-controls", () => {
    let state = dwarfFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(9, 9) },
        { seat: 1, role: "CAPTAIN", at: at(5, 2) },
        { seat: 2, role: "FIGHTER", at: at(5, 3), hp: 2 },
        { seat: 2, role: "FIGHTER", at: at(1, 1) },
      ],
      { ...THREE, activeSeat: 1, factions: ["DWARF", "MARTIAN", "ORIGINAL"] },
    );
    state = owing(state, [{ by: at(5, 3), coins: 6 }]);
    const debtor = unitAtV7(state, at(5, 3));
    const command = offeredOfV7(state, at(5, 2), "MIND_CONTROL").find(
      (candidate) =>
        candidate.kind === "MIND_CONTROL" &&
        candidate.targetUnitId === debtor.id,
    );
    if (command === undefined) throw new Error("no Mind Control offered");
    const after = playV7(state, command).state;
    expect(after.units.find((unit) => unit.id === debtor.id)?.ownerId).toBe(
      seatIdV7(state, 1),
    );
    expect(after.bloodDebts).toEqual(state.bloodDebts);
  });

  it("leaves a unit that rises from the debtor clean", () => {
    const state = owing(
      dwarfFieldV7(
        [
          { seat: 0, role: "FIGHTER", at: at(9, 9) },
          { seat: 1, role: "GUARD", at: at(5, 2) },
          { seat: 2, role: "FIGHTER", at: at(5, 3), hp: 1 },
        ],
        {
          ...ENEMY_TURN,
          factions: ["DWARF", "UNDEAD", "ORIGINAL"],
        },
      ),
      [{ by: at(5, 3), coins: 6 }],
    );
    const run = attackV7(state, at(5, 2), at(5, 3));
    expect(run.combat.defenderDies).toBe(true);
    expect(unitAtV7(run.state, at(5, 3)).ownerId).toBe(seatIdV7(state, 1));
    expect("bloodDebts" in run.state).toBe(false);
  });

  it("lapses with its seat: capturing the Dwarves' last city closes the Ledger", () => {
    const state = owing(
      dwarfFieldV7(
        [
          {
            seat: 1,
            role: "FIGHTER",
            at: at(2, 2),
            captureEligible: true,
          },
          { seat: 2, role: "FIGHTER", at: at(11, 5) },
        ],
        { ...ENEMY_TURN, factions: ["DWARF", "ORIGINAL", "ORIGINAL"] },
      ),
      [
        { by: at(2, 2), coins: 6 },
        { by: at(11, 5), coins: 2 },
      ],
    );
    const capture = offeredOfV7(state, at(2, 2), "CAPTURE")[0];
    if (capture === undefined) throw new Error("no Capture offered");
    const after = playV7(state, capture).state;
    expect(after.players[0]?.status).toBe("ELIMINATED");
    expect("bloodDebts" in after).toBe(false);
  });

  it("lapses without a Coin when killing the Brain brings the debtor home", () => {
    // A Hammerer the Martians control killed a Dwarf, so it owes its own
    // seat; the Brain's death gives it back.
    const base = dwarfFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(5, 3) },
        { seat: 1, role: "CAPTAIN", at: at(5, 2), hp: 1, shield: 0 },
        { seat: 0, role: "FIGHTER", at: at(6, 2), controlledBy: at(5, 2) },
        FAR,
      ],
      { ...NO_INTEREST, factions: ["DWARF", "MARTIAN"] },
    );
    const state = owing(base, [{ by: at(6, 2), coins: 3 }]);
    const debtor = unitAtV7(state, at(6, 2));
    expect(debtor.ownerId).toBe(seatIdV7(state, 1));
    const run = attackV7(state, at(5, 3), at(5, 2));
    expect(run.combat.defenderDies).toBe(true);
    expect(ofKind(run.events, "UNIT_RELEASED")).toMatchObject([
      { unitId: debtor.id, toPlayerId: seatIdV7(state, 0) },
    ]);
    expect(unitAtV7(run.state, at(6, 2)).ownerId).toBe(seatIdV7(state, 0));
    expect("bloodDebts" in run.state).toBe(false);
    expect(ofKind(run.events, "BLOOD_DEBT_COLLECTED")).toEqual([]);
    expect(coinsOf(run.state, 0)).toBe(coinsOf(state, 0));
  });

  it("refuses a stored debt that is malformed or owed by the seat's own unit", () => {
    const base = owing(
      dwarfFieldV7(
        [
          { seat: 0, role: "FIGHTER", at: at(9, 9) },
          { seat: 1, role: "FIGHTER", at: at(5, 3) },
        ],
        NO_INTEREST,
      ),
      [{ by: at(5, 3), coins: 6 }],
    );
    // A stored debt must be owed by a hostile unit that exists.
    const debtor = unitAtV7(base, at(5, 3));
    const turned = {
      ...base,
      units: base.units.map((unit) =>
        unit.id === debtor.id
          ? { ...unit, ownerId: seatIdV7(base, 0), homeCityId: null }
          : unit,
      ),
    };
    expect(parseGameStateV7(turned)).toBeNull();
    const debt = base.bloodDebts?.[0] as BloodDebtV7;
    for (const bad of [
      [],
      [{ ...debt, coins: 0 }],
      [{ ...debt, unitId: 9999 }],
      [{ ...debt, playerId: seatIdV7(base, 1) }],
      [debt, debt],
      [{ ...debt, extra: 1 }],
    ])
      expect(parseGameStateV7({ ...base, bloodDebts: bad })).toBeNull();
  });
});

describe("rule 5: Compound Interest", () => {
  it("is the Dwarf Commerce, and makes the bonus +2 and every debt 2 Coins richer", () => {
    expect(technologyDisplayNameV7("COMMERCE", "DWARF")).toBe(
      "Compound Interest",
    );
    const state = owing(
      dwarfFieldV7([
        { seat: 0, role: "FIGHTER", at: at(5, 3) },
        { seat: 1, role: "FIGHTER", at: at(5, 2), hp: 9 },
      ]),
      [{ by: at(5, 2), coins: 5 }],
    );
    expect(
      viewForV7(state, seatIdV7(state, 0)).bloodDebts?.map((debt) => [
        debt.bonus,
        debt.coins,
      ]),
    ).toEqual([[2, 7]]);
    const run = attackV7(state, at(5, 3), at(5, 2));
    expect(run.preview.bloodDebt).toEqual({ attack: 2, coins: 7 });
    expect(run.combat.defenderDies).toBe(true);
    expect(coinsOf(run.state, 0)).toBe(coinsOf(state, 0) + 7);
  });

  it("adds 2 to the bomb as well", () => {
    const state = owing(
      dwarfFieldV7([
        { seat: 0, role: "RAIDER", at: at(5, 2) },
        { seat: 1, role: "GUARD", at: at(5, 4) },
      ]),
      [{ by: at(5, 4), coins: 5 }],
    );
    // Dive 7, and 2 more.
    expect(
      previewBombRunV7(
        viewForV7(state, activeIdV7(state)),
        bombV7(state, at(5, 2), at(5, 4), at(5, 2)),
      )?.damage,
    ).toBe(9);
  });
});

describe("rule 6: the Dwarves' own, and never more than they see", () => {
  it("leaves a hidden debtor's entry and its opening out of a view", () => {
    const base = dwarfFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(9, 9) },
        { seat: 0, role: "FIGHTER", at: at(3, 1), hp: 1 },
        { seat: 1, role: "FIGHTER", at: at(2, 1) },
      ],
      NO_INTEREST,
    );
    const state = owing(base, [{ by: at(2, 1), coins: 6 }]);
    const mine = seatIdV7(state, 0);
    const theirs = seatIdV7(state, 1);
    expect(viewForV7(state, mine).bloodDebts).toHaveLength(1);
    const dark = unexploreV7(
      checkedV7({
        ...state,
        units: state.units.filter(
          (unit) => unit.id !== unitAtV7(state, at(3, 1)).id,
        ),
      }),
      0,
      [at(2, 1)],
    );
    const view: PlayerViewV7 = viewForV7(dark, mine);
    expect(
      view.units.some((unit) => unit.id === dark.bloodDebts?.[0]?.unitId),
    ).toBe(false);
    expect("bloodDebts" in view).toBe(false);
    // Nor does the debtor's own seat know of it (`pulp_wars-nvoz`).
    expect("bloodDebts" in viewForV7(dark, theirs)).toBe(false);
    expect(dark.bloodDebts).toHaveLength(1);
  });
});

describe("rule 6: an unseen killer", () => {
  it("opens its debt without telling the seat it cannot see it", () => {
    const state = unexploreV7(
      dwarfFieldV7(
        [
          { seat: 0, role: "FIGHTER", at: at(9, 9) },
          { seat: 0, role: "FIGHTER", at: at(5, 4), hp: 1 },
          { seat: 1, role: "CATAPULT", at: at(5, 1) },
        ],
        ENEMY_TURN,
      ),
      0,
      [at(5, 1)],
    );
    const run = attackV7(state, at(5, 1), at(5, 4));
    expect(run.state.bloodDebts).toHaveLength(1);
    const told = (seat: number): number =>
      projectEventsV7(
        state,
        run.state,
        seatIdV7(state, seat),
        run.events,
      ).events.filter((event) => event.kind === "BLOOD_DEBT_OPENED").length;
    // Not the Dwarves, who cannot see the killer, nor its owner, who is no
    // Dwarf (`pulp_wars-nvoz`).
    expect([told(0), told(1)]).toEqual([0, 0]);
    expect("bloodDebts" in viewForV7(run.state, seatIdV7(state, 0))).toBe(
      false,
    );
  });
});

describe("the stored state", () => {
  it("round-trips, hashes the Ledger, and replays to the same hash", () => {
    const state = dwarfFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(5, 3), hp: 1 },
        { seat: 1, role: "FIGHTER", at: at(5, 2) },
      ],
      ENEMY_TURN,
    );
    const command = {
      kind: "ATTACK",
      unitId: unitAtV7(state, at(5, 2)).id,
      targetUnitId: unitAtV7(state, at(5, 3)).id,
    } as const;
    const once = applyOkV7(state, activeIdV7(state), command).state;
    const again = applyOkV7(state, activeIdV7(state), command).state;
    expect(canonicalHash(once)).toBe(canonicalHash(again));
    expect(canonicalHash(once)).not.toBe(canonicalHash(without(once)));
    const stored: unknown = JSON.parse(JSON.stringify(once));
    expect(parseGameStateV7(stored)).toEqual(once);
  });

  it("does not exist in a match without a Dwarf seat", () => {
    const state = dwarfFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(5, 3) },
        { seat: 1, role: "FIGHTER", at: at(5, 2), hp: 1 },
      ],
      { factions: ["ORIGINAL", "GOBLIN"] },
    );
    const run = attackV7(state, at(5, 3), at(5, 2));
    expect(run.combat.defenderDies).toBe(true);
    expect("bloodDebts" in run.state).toBe(false);
    expect("bloodDebts" in viewForV7(run.state, activeIdV7(state))).toBe(false);
    expect("bloodDebt" in run.preview).toBe(false);
    expect(
      run.events.filter((event) => event.kind.startsWith("BLOOD_DEBT")),
    ).toEqual([]);
    // Nor for a Dwarf seat before its first loss.
    const quiet = dwarfFieldV7([
      { seat: 0, role: "FIGHTER", at: at(5, 3) },
      FAR,
    ]);
    expect("bloodDebts" in quiet).toBe(false);
    expect("bloodDebts" in viewForV7(quiet, activeIdV7(quiet))).toBe(false);
    expect(
      applyCommandV7(quiet, activeIdV7(quiet), { kind: "END_TURN" }),
    ).toMatchObject({ accepted: true });
  });
});
