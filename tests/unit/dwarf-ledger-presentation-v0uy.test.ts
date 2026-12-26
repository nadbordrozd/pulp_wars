import { describe, expect, it } from "vitest";
import {
  applyCommandV7,
  projectEventsV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type GameStateV7,
} from "../../src/engine/index";
import {
  BLOOD_DEBT_PALETTE_V7,
  drawBloodDebtBadgeV7,
  drawBloodDebtStudsV7,
} from "../../src/render/canvas/dwarf-canvas-v7";
import { buildBoardRenderPlanV7 } from "../../src/render/canvas/board-renderer-v7";
import { corePresentationPlanV7 } from "../../src/render/canvas/presentation-plan-v7";
import {
  DWARF_HELP_RULES_V7,
  bloodDebtChipV7,
  dwarfBoundaryNoticeV7,
} from "../../src/render/dwarf-presentation-v7";
import { feedbackPlanV7 } from "../../src/render/feedback-plan-v7";
import {
  glossaryEntryV7,
  roleGlossaryV7,
} from "../../src/render/unit-glossary-v7";
import { DWARF_LEDGER_V7, dwarfLedgerFixtureV7 } from "../fixtures/v7-dwarf-ui";
import { seatIdV7, unitAtV7 } from "../fixtures/v7-goblin-arena";

// The Ledger's presentation (`pulp_wars-v0uy`, 7r155): the coin on the
// debtor, the studs on the attack that collects, the preview's words, the
// notice and the coins that rise. Hand-built positions; no match is played.

const AT = DWARF_LEDGER_V7;

function planOf(state: GameStateV7, selected: CoordV7, extra = {}) {
  const view = viewForV7(state, state.humanPlayerId);
  const unitId = unitAtV7(state, selected).id;
  return buildBoardRenderPlanV7(view, queryPlayerCommandsV7(view), {
    selection: { kind: "UNIT", unitId },
    selectedUnitId: unitId,
    selectedAchievement: null,
    ...extra,
  });
}

function attackTargets(state: GameStateV7, from: CoordV7) {
  return new Map(
    planOf(state, from)
      .targets.filter((target) => target.family === "ATTACK")
      .map((target) => [`${target.at.x},${target.at.y}`, target] as const),
  );
}

/** The command played by seat 0, as the viewer of `viewerSeat` sees it. */
function play(state: GameStateV7, command: CommandV7, viewerSeat = 0) {
  const applied = applyCommandV7(state, state.humanPlayerId, command);
  if (!applied.accepted) throw new Error(applied.error.code);
  const viewer = seatIdV7(state, viewerSeat);
  return {
    before: viewForV7(state, viewer),
    after: viewForV7(applied.state, viewer),
    events: projectEventsV7(state, applied.state, viewer, applied.events),
  };
}

const attack = (state: GameStateV7, from: CoordV7, to: CoordV7): CommandV7 => ({
  kind: "ATTACK",
  unitId: unitAtV7(state, from).id,
  targetUnitId: unitAtV7(state, to).id,
});

describe("the board", () => {
  it("puts the debt on every debtor and on nobody else, for both players", () => {
    const state = dwarfLedgerFixtureV7();
    for (const seat of [0, 1]) {
      const view = viewForV7(state, seatIdV7(state, seat));
      const badges = buildBoardRenderPlanV7(view, [], {
        selection: null,
        selectedUnitId: null,
        selectedAchievement: null,
      })
        .entries.filter((entry) => entry.bloodDebt !== undefined)
        .map((entry) => [entry.at, entry.bloodDebt]);
      expect(badges).toHaveLength(3);
      expect(badges).toEqual(
        expect.arrayContaining([
          [AT.debtor, 5],
          [AT.bombDebtor, 12],
          [AT.guardDebtor, 2],
        ]) as unknown,
      );
    }
  });

  it("studs the attack mark of a debtor, and says the bonus and the Coins", () => {
    const targets = attackTargets(dwarfLedgerFixtureV7(), AT.hammerer);
    const debtor = targets.get(`${AT.debtor.x},${AT.debtor.y}`);
    const clean = targets.get(`${AT.clean.x},${AT.clean.y}`);
    expect(debtor?.collectsDebt).toBe(true);
    expect(debtor?.previewNote).toContain("Blood debt +1 · Collects 5 Coins");
    expect(debtor?.semanticLabel).toContain("Collects 5 Coins");
    expect(clean?.collectsDebt).toBeUndefined();
    expect(clean?.previewNote ?? "").not.toContain("Blood debt");
  });

  it("does not promise Coins for a debtor that lives", () => {
    const debtor = attackTargets(dwarfLedgerFixtureV7(), AT.tank).get(
      `${AT.guardDebtor.x},${AT.guardDebtor.y}`,
    );
    expect(debtor?.collectsDebt).toBe(true);
    expect(debtor?.previewNote).toContain("Blood debt +1");
    expect(debtor?.previewNote).not.toContain("Collects");
  });

  it("marks the debtor among a Bomb Run's targets", () => {
    const state = dwarfLedgerFixtureV7();
    const target = planOf(state, AT.gyrocopter, {
      dwarfPick: {
        kind: "BOMB_RUN",
        unitId: unitAtV7(state, AT.gyrocopter).id,
        targetUnitId: null,
      },
    }).targets.find(
      (entry) =>
        entry.family === "BOMB_TARGET" &&
        entry.at.x === AT.bombDebtor.x &&
        entry.at.y === AT.bombDebtor.y,
    );
    expect(target?.collectsDebt).toBe(true);
    expect(target?.previewLabel).toBe("Bomb −7 · Kills · +12 Coins");
  });

  it("draws the number on a gold coin, and gold studs on four corners", () => {
    const log: unknown[][] = [];
    const context = new Proxy(
      {},
      {
        get: (target, key) =>
          key in target
            ? (Reflect.get(target, key) as unknown)
            : (...args: unknown[]) => log.push([String(key), ...args]),
        set: (target, key, value) => {
          log.push([String(key), value]);
          return Reflect.set(target, key, value);
        },
      },
    ) as CanvasRenderingContext2D;
    drawBloodDebtBadgeV7(context, 100, 100, 1, {
      chibi: true,
      slot: 0,
      coins: 12,
    });
    expect(
      log.some((entry) => entry[0] === "fillText" && entry[1] === "12"),
    ).toBe(true);
    expect(log).toContainEqual(["fillStyle", BLOOD_DEBT_PALETTE_V7.coin]);
    log.length = 0;
    drawBloodDebtStudsV7(context, 100, 100, 128, 1);
    expect(log.filter((entry) => entry[0] === "arc")).toHaveLength(4);
  });
});

describe("the dock chip, the notice and the coins", () => {
  it("says Owes 5 to its owner and to the Dwarves", () => {
    const state = dwarfLedgerFixtureV7();
    const debtor = unitAtV7(state, AT.debtor).id;
    const mine = bloodDebtChipV7(viewForV7(state, seatIdV7(state, 0)), debtor);
    const theirs = bloodDebtChipV7(
      viewForV7(state, seatIdV7(state, 1)),
      debtor,
    );
    expect(mine).toEqual({
      label: "Owes 5",
      text: "Blood debt: it killed yours. Your units attack it with +1 Attack, and killing it collects 5 Coins",
    });
    expect(theirs?.label).toBe("Owes 5");
    expect(theirs?.text).toContain("Blood debt to the Dwarves");
    expect(
      bloodDebtChipV7(
        viewForV7(state, seatIdV7(state, 0)),
        unitAtV7(state, AT.clean).id,
      ),
    ).toBeNull();
  });

  it("collects with a notice, and coins that rise where the debtor fell", () => {
    const state = dwarfLedgerFixtureV7();
    const run = play(state, attack(state, AT.hammerer, AT.debtor));
    const notice = dwarfBoundaryNoticeV7(
      run.events.events,
      run.before,
      run.after,
    );
    expect(notice?.text).toBe("Debt collected: +5 Coins");
    expect(notice?.toast).toBe(true);
    expect(feedbackPlanV7(run.before, run.events, run.after).coins).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ cause: "DEBT", amount: 5, at: AT.debtor }),
      ]) as unknown,
    );
    expect(
      corePresentationPlanV7(run.before, run.events, run.after).some(
        (step) =>
          step.kind === "SUPPORT" &&
          step.effect === "BOUNTY" &&
          step.actor.at.x === AT.debtor.x &&
          step.actor.at.y === AT.debtor.y,
      ),
    ).toBe(true);
    // The debtor's owner hears nothing of the Dwarves' purse.
    const theirs = play(state, attack(state, AT.hammerer, AT.debtor), 1);
    expect(
      dwarfBoundaryNoticeV7(theirs.events.events, theirs.before, theirs.after)
        ?.text ?? "",
    ).not.toContain("Debt collected");
  });

  it("announces a debt opened to both players", () => {
    const state = dwarfLedgerFixtureV7();
    const said = [0, 1].map((seat) => {
      const run = play(state, attack(state, AT.doomed, AT.killer), seat);
      return dwarfBoundaryNoticeV7(run.events.events, run.before, run.after);
    });
    expect(said.map((notice) => notice?.text)).toEqual([
      "Blood debt: that Fighter owes you 2",
      "Blood debt: your Fighter owes the Dwarves 2",
    ]);
    expect(said.map((notice) => notice?.toast)).toEqual([true, true]);
  });
});

describe("the texts", () => {
  it("lead with the Ledger in Help and on every Dwarf land unit", () => {
    expect(DWARF_HELP_RULES_V7[0]?.[0]).toBe("The Ledger");
    for (const role of [
      "FIGHTER",
      "MARKSMAN",
      "GUARD",
      "RAIDER",
      "CAPTAIN",
      "CATAPULT",
      "SWORDSMAN",
      "KNIGHT",
      "JUGGERNAUT",
    ] as const)
      expect(roleGlossaryV7(role, "DWARF")[0]?.name, role).toBe("The Ledger");
    expect(
      roleGlossaryV7("BATTLESHIP", "DWARF").map((entry) => entry.name),
    ).not.toContain("The Ledger");
    expect(
      roleGlossaryV7("FIGHTER", "ORIGINAL").map((entry) => entry.name),
    ).not.toContain("The Ledger");
    expect(glossaryEntryV7("STATUS_BLOOD_DEBT").name).toBe("Blood debt");
  });
});
