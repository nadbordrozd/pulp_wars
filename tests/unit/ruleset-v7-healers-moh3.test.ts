// `pulp_wars-moh3` (7r158), the user: "human healers should heal the same
// amount as all healers which is I think 4. also 2 healers (captains) should
// be able to heal the same unit." docs/product/RULESET_7_CURRENT.md
// section 10. Small hand-built states; no match is played.
import { describe, expect, it } from "vitest";
import {
  SCRATCH_HEAL_PRIORITY_V7,
  WORTHWHILE_HEAL_HP_V7,
} from "../../src/ai/v7-healing";
import { SUGAR_TOSS_IDLE_PRIORITY_V7 } from "../../src/ai/v7-candy";
import { REPAIR_PRIORITY_V7 } from "../../src/ai/v7-dwarf";
import {
  FACTION_IDS_V7,
  HEALER_HEAL_V7,
  SUGAR_TOSS_HEAL_V7,
  applyCommandV7,
  effectiveRoleRuleV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type UnitRoleIdV7,
} from "../../src/engine/index";
import { dinosaurFieldV7, unitCandidatesV7 } from "../fixtures/v7-dinosaur-ai";
import { applyOkV7, unitAtV7 } from "../fixtures/v7-goblin-arena";

const at = (x: number, y: number): CoordV7 => ({ x, y });
/** Two healers, and one unit next to both. */
const FIRST = at(4, 3);
const SECOND = at(6, 3);
const HURT = at(5, 3);

type HealKind = "TEND_WOUNDED" | "SNOW_BALM" | "TOP_UP";
const HEALERS: readonly (readonly [FactionIdV7, string, HealKind])[] = [
  ["ORIGINAL", "Captain", "TEND_WOUNDED"],
  ["DINOSAUR", "Shaman", "TEND_WOUNDED"],
  ["DWARF", "Engineer", "TEND_WOUNDED"],
  ["ICE_FOLK", "Ice Witch", "SNOW_BALM"],
  ["CANDY", "Confectioner", "TOP_UP"],
];

const field = (
  faction: FactionIdV7,
  hp: number,
  role: UnitRoleIdV7 = "FIGHTER",
  healer: UnitRoleIdV7 = "CAPTAIN",
  extra: readonly { at: CoordV7; hp: number; role?: UnitRoleIdV7 }[] = [],
): GameStateV7 =>
  dinosaurFieldV7(
    [faction, "GOBLIN"],
    [
      { seat: 0, role: healer, at: FIRST },
      { seat: 0, role: healer, at: SECOND },
      { seat: 0, role, at: HURT, hp },
      ...extra.map((piece) => ({ seat: 0, role, ...piece })),
      { seat: 1, role: "FIGHTER" as const, at: at(1, 1) },
    ],
  );

const heal = (
  state: GameStateV7,
  kind: HealKind | "SUGAR_TOSS",
  from: CoordV7,
  target: CoordV7 = HURT,
): CommandV7 => {
  const unitId = unitAtV7(state, from).id;
  return kind === "TOP_UP" || kind === "SUGAR_TOSS"
    ? { kind, unitId, targetUnitId: unitAtV7(state, target).id }
    : { kind, unitId };
};
const play = (state: GameStateV7, command: CommandV7): GameStateV7 =>
  applyOkV7(state, state.humanPlayerId, command).state;
const offered = (state: GameStateV7, kind: CommandV7["kind"]) =>
  queryPlayerCommandsV7(viewForV7(state, state.humanPlayerId)).filter(
    (command) => command.kind === kind,
  );

describe("every healer heals 4", () => {
  it("is a list that names every healer of every faction", () => {
    const healing = ["TEND_WOUNDED", "SNOW_BALM", "TOP_UP"];
    const found = FACTION_IDS_V7.flatMap((faction) =>
      (["CAPTAIN", "MARKSMAN", "FIGHTER"] as const).flatMap((role) => {
        const rule = effectiveRoleRuleV7(role, faction);
        return rule.abilities
          .filter((ability) => healing.includes(ability))
          .map((ability) => `${faction} ${rule.label} ${ability}`);
      }),
    );
    expect(found.sort()).toEqual(
      HEALERS.map((healer) => healer.join(" ")).sort(),
    );
    expect(HEALER_HEAL_V7).toBe(4);
  });

  it.each(HEALERS)("the %s %s", (faction, _label, kind) => {
    const state = field(faction, 1);
    const after = play(state, heal(state, kind, FIRST));
    expect(unitAtV7(after, HURT).hp).toBe(5);
    // The healed unit still has its own turn.
    expect(unitAtV7(after, HURT).activation).toEqual(
      unitAtV7(state, HURT).activation,
    );
  });

  it("the Engineer, on a machine and on a Hammerer alike", () => {
    for (const role of ["FIGHTER", "SWORDSMAN", "MARKSMAN"] as const) {
      const state = field("DWARF", 1, role);
      const after = play(state, heal(state, "TEND_WOUNDED", FIRST));
      expect(unitAtV7(after, HURT).hp, role).toBe(5);
    }
  });
});

describe("several healers may heal the same unit in a turn", () => {
  it.each(HEALERS)("two of the %s %s", (faction, _label, kind) => {
    const state = field(faction, 1);
    const once = play(state, heal(state, kind, FIRST));
    // Each pays with its own action: the first is done, the second is not.
    expect(offered(once, kind)).toEqual([heal(once, kind, SECOND)]);
    const twice = play(once, heal(once, kind, SECOND));
    expect(unitAtV7(twice, HURT).hp).toBe(9);
    expect(offered(twice, kind)).toEqual([]);
  });

  it.each(HEALERS)(
    "never above the maximum, and a full unit is no target: the %s %s",
    (faction, _label, kind) => {
      const { maxHp } = effectiveRoleRuleV7("FIGHTER", faction);
      const state = field(faction, maxHp - 3);
      const once = play(state, heal(state, kind, FIRST));
      expect(unitAtV7(once, HURT).hp).toBe(maxHp);
      expect(offered(once, kind)).toEqual([]);
      const again = applyCommandV7(
        once,
        once.humanPlayerId,
        heal(once, kind, SECOND),
      );
      expect(again).toMatchObject({ accepted: false });
      expect(again.state).toBe(once);
    },
  );

  it("the Gumball Gunner's Sugar Toss too, which stays at 2", () => {
    expect(SUGAR_TOSS_HEAL_V7).toBe(2);
    const state = field("CANDY", 1, "FIGHTER", "MARKSMAN");
    const once = play(state, heal(state, "SUGAR_TOSS", FIRST));
    expect(unitAtV7(once, HURT).hp).toBe(3);
    const twice = play(once, heal(once, "SUGAR_TOSS", SECOND));
    expect(unitAtV7(twice, HURT).hp).toBe(5);
  });
});

describe("the Normal AI's heals", () => {
  const score = (state: GameStateV7, from: CoordV7, kind: HealKind) =>
    unitCandidatesV7(state, from, kind)[0]?.score;

  it.each(HEALERS)(
    "stacks on a badly hurt unit and values a scratch last: the %s %s",
    (faction, _label, kind) => {
      const state = field(faction, 1);
      const first = score(state, FIRST, kind);
      const once = play(state, heal(state, kind, FIRST));
      const second = score(once, SECOND, kind);
      // The unit misses 4 or more after the first heal: worth as much again.
      expect(second?.immediateValue).toBe(first?.immediateValue);
      expect(second?.priority).toBe(first?.priority);
      expect(first?.priority).toBeGreaterThan(SCRATCH_HEAL_PRIORITY_V7);

      const { maxHp } = effectiveRoleRuleV7("FIGHTER", faction);
      const nearlyFull = field(faction, maxHp - WORTHWHILE_HEAL_HP_V7 + 1);
      const scratch = score(nearlyFull, FIRST, kind);
      expect(scratch?.priority).toBe(SCRATCH_HEAL_PRIORITY_V7);
      expect(scratch?.immediateValue).toBeLessThan(first?.immediateValue ?? 0);
    },
  );

  it("counts a Hammerer's 4 HP like a machine's in a Repair", () => {
    expect(
      score(field("DWARF", 5), FIRST, "TEND_WOUNDED")?.priority,
    ).toBeGreaterThanOrEqual(REPAIR_PRIORITY_V7);
  });

  it("Tops Up the unit that misses most, also right after another did", () => {
    const state = field("CANDY", 1, "GUARD", "CAPTAIN", [
      { at: at(5, 4), hp: 15 },
    ]);
    const best = unitCandidatesV7(state, FIRST, "TOP_UP")[0];
    expect(best?.command).toEqual(heal(state, "TOP_UP", FIRST));
    expect(best?.score.priority).toBe(SUGAR_TOSS_IDLE_PRIORITY_V7);
    const once = play(state, heal(state, "TOP_UP", FIRST));
    expect(unitCandidatesV7(once, SECOND, "TOP_UP")[0]?.command).toEqual(
      heal(once, "TOP_UP", SECOND),
    );
  });
});
