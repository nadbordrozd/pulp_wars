import { describe, expect, it } from "vitest";
import {
  applyCommandV7,
  projectEventsV7,
  queryCombatPreviewV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type GameStateV7,
} from "../../src/engine/index";
import { buildBoardRenderPlanV7 } from "../../src/render/canvas/board-renderer-v7";
import { corePresentationPlanV7 } from "../../src/render/canvas/presentation-plan-v7";
import {
  candyBoundaryNoticeV7,
  candyHelpRulesV7,
  crumbsTileLinesV7,
} from "../../src/render/candy-presentation-v7";
import {
  bloodDebtChipV7,
  bloodDebtCombatNotesV7,
  dwarfBoundaryNoticeV7,
  dwarfHelpRulesV7,
} from "../../src/render/dwarf-presentation-v7";
import { feedbackPlanV7 } from "../../src/render/feedback-plan-v7";
import { ninthUnitHelpRulesV7 } from "../../src/render/ninth-unit-presentation-v7";
import { undeadBoundaryNoticeV7 } from "../../src/render/undead-presentation-v7";
import { glossaryEntryV7 } from "../../src/render/unit-glossary-v7";
import { CAMPAIGN_CHAPTERS_V7 } from "../../src/campaign/progress-v7";
import { candyFieldV7 } from "../fixtures/v7-candy";
import { DWARF_LEDGER_V7, dwarfLedgerFixtureV7 } from "../fixtures/v7-dwarf-ui";
import { seatIdV7, unitAtV7 } from "../fixtures/v7-goblin-arena";
import { EVERY_MARKER_V7, everyMarkerFieldV7 } from "../fixtures/v7-markers";
import { activeIdV7, at } from "../fixtures/v7-revision20";

// Hidden markers (`pulp_wars-nvoz`, 7r156): what each seat's board, tile
// lines, notices, and texts say. Hand-built positions; no match is played.

const board = (state: GameStateV7, seat: number, selected?: CoordV7) => {
  const view = viewForV7(state, seatIdV7(state, seat));
  const unitId = selected === undefined ? null : unitAtV7(state, selected).id;
  return buildBoardRenderPlanV7(
    view,
    unitId === null ? [] : queryPlayerCommandsV7(view),
    {
      selection: unitId === null ? null : { kind: "UNIT", unitId },
      selectedUnitId: unitId,
      selectedAchievement: null,
    },
  );
};

const play = (state: GameStateV7, command: CommandV7, seat: number) => {
  const applied = applyCommandV7(state, activeIdV7(state), command);
  if (!applied.accepted) throw new Error(applied.error.code);
  const viewer = seatIdV7(state, seat);
  return {
    before: viewForV7(state, viewer),
    after: viewForV7(applied.state, viewer),
    envelope: projectEventsV7(state, applied.state, viewer, applied.events),
  };
};

const moveTo = (state: GameStateV7, from: CoordV7, to: CoordV7): CommandV7 => {
  const unit = unitAtV7(state, from).id;
  const command = queryPlayerCommandsV7(
    viewForV7(state, activeIdV7(state)),
  ).find(
    (candidate) =>
      candidate.kind === "MOVE" &&
      candidate.unitId === unit &&
      candidate.path.at(-1)?.x === to.x &&
      candidate.path.at(-1)?.y === to.y,
  );
  if (command === undefined) throw new Error("no Move to the tile");
  return command;
};

describe("the board", () => {
  it("draws each marker for its own faction only", () => {
    const state = everyMarkerFieldV7();
    const drawn = [0, 1, 2, 3].map((seat) => {
      const { entries } = board(state, seat);
      return [
        entries.filter((entry) => entry.kind === "GRAVE").length,
        entries.filter((entry) => entry.kind === "CRUMBS").length,
        entries.filter((entry) => entry.bloodDebt !== undefined).length,
      ];
    });
    expect(drawn).toEqual([
      [0, 0, 0],
      [2, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ]);
  });

  it("says nothing of them on a tile, a unit, or a Move of a Human", () => {
    const state = everyMarkerFieldV7();
    const view = viewForV7(state, seatIdV7(state, 0));
    expect(crumbsTileLinesV7(view, EVERY_MARKER_V7.crumbs)).toEqual([]);
    expect(
      bloodDebtChipV7(view, unitAtV7(state, EVERY_MARKER_V7.debtor).id),
    ).toBeNull();
    const plan = JSON.stringify(board(state, 0, EVERY_MARKER_V7.debtor));
    expect(plan).toContain('"family":"MOVE"');
    expect(plan).not.toMatch(/Grave|Crumbs|[Dd]ebt/);
  });
});

describe("the surprise is explained", () => {
  const bite = (hp?: number, shield?: number) =>
    candyFieldV7(
      [
        {
          seat: 1,
          role: shield === undefined ? "FIGHTER" : "CATAPULT",
          at: at(5, 2),
          ...(hp === undefined ? {} : { hp }),
          ...(shield === undefined ? {} : { shield }),
        },
        { seat: 0, role: "FIGHTER", at: at(8, 8) },
      ],
      {
        factions: ["CANDY", shield === undefined ? "ORIGINAL" : "MARTIAN"],
        activeSeat: 1,
        crumbs: [{ at: at(5, 3), role: "KNIGHT" }],
      },
    );

  it("a toast names the Crumbs that hurt a unit, killed it, or took its Shield", () => {
    for (const [state, name] of [
      [bite(), "Fighter"],
      [bite(2), "Fighter"],
      [bite(undefined, 3), "Tripod"],
    ] as const) {
      const run = play(state, moveTo(state, at(5, 2), at(5, 3)), 1);
      const notice = candyBoundaryNoticeV7(
        run.envelope.events,
        run.before,
        run.after,
      );
      expect(notice?.toast).toBe(true);
      expect(notice?.text).toMatch(
        new RegExp(`^${name} ate .*Crumbs; Peppermint Surprise: ${name} −\\d$`),
      );
      // The playback pops under the eater though no pile was ever drawn.
      expect(
        corePresentationPlanV7(run.before, run.envelope, run.after).some(
          (step) => step.kind === "CANDY" && step.effect === "PEPPERMINT",
        ),
      ).toBe(true);
      expect(() =>
        feedbackPlanV7(run.before, run.envelope, run.after),
      ).not.toThrow();
    }
  });

  it("says nothing of a Grave when a unit falls", () => {
    const state = candyFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(5, 3) },
        { seat: 1, role: "FIGHTER", at: at(5, 2), hp: 1 },
        { seat: 1, role: "FIGHTER", at: at(1, 1) },
      ],
      { factions: ["ORIGINAL", "UNDEAD"] },
    );
    const kill: CommandV7 = {
      kind: "ATTACK",
      unitId: unitAtV7(state, at(5, 3)).id,
      targetUnitId: unitAtV7(state, at(5, 2)).id,
    };
    const said = [0, 1].map((seat) => {
      const run = play(state, kill, seat);
      return {
        text:
          undeadBoundaryNoticeV7(run.envelope.events, run.before, run.after)
            ?.text ?? null,
        buried: corePresentationPlanV7(
          run.before,
          run.envelope,
          run.after,
        ).some((step) => step.kind === "SUPPORT" && step.effect === "GRAVE"),
      };
    });
    expect(said).toEqual([
      { text: null, buried: false },
      { text: "1 Grave left", buried: true },
    ]);
  });

  it("tells a debtor neither of its debt nor of the price of a kill", () => {
    const state = dwarfLedgerFixtureV7();
    const human = seatIdV7(state, 1);
    const ended = applyCommandV7(state, state.humanPlayerId, {
      kind: "END_TURN",
    });
    if (!ended.accepted) throw new Error(ended.error.code);
    const attacker = unitAtV7(ended.state, DWARF_LEDGER_V7.killer).id;
    const target = unitAtV7(ended.state, DWARF_LEDGER_V7.doomed).id;
    const view = viewForV7(ended.state, human);
    const preview = queryCombatPreviewV7(view, attacker, target);
    if (preview === null) throw new Error("no preview");
    expect(preview.defenderDies).toBe(true);
    expect(bloodDebtCombatNotesV7(view, preview)).toEqual([]);
    const run = play(
      ended.state,
      { kind: "ATTACK", unitId: attacker, targetUnitId: target },
      1,
    );
    expect(
      dwarfBoundaryNoticeV7(run.envelope.events, run.before, run.after)?.text ??
        "",
    ).not.toMatch(/debt/i);
  });
});

describe("the texts say who sees what", () => {
  it("in Help and in the glossary", () => {
    const candy = new Map(candyHelpRulesV7());
    expect(candy.get("Crumbs")).toContain("Only the Candy People see Crumbs");
    const dwarf = new Map(dwarfHelpRulesV7());
    expect(dwarf.get("The Ledger")).toContain("Only the Dwarves see who owes");
    expect(
      ninthUnitHelpRulesV7("UNDEAD")
        .map(([, rule]) => rule)
        .join(" "),
    ).toContain("only the Undead see Graves");
    for (const [entry, text] of [
      ["RAISE_DEAD", "Only the Undead see Graves."],
      ["DEVOUR", "Only the Undead see Graves."],
      ["RISE_AGAIN", "Only the Undead see Graves."],
      ["CRUMBS", "Only the Candy People see Crumbs."],
      ["LEDGER", "Only the Dwarves see who owes."],
    ] as const)
      expect(glossaryEntryV7(entry).text, entry).toContain(text);
  });

  it("and no campaign hint sends another faction to a Grave it cannot see", () => {
    const hints = CAMPAIGN_CHAPTERS_V7.filter(
      (chapter) => chapter.id !== "UNDEAD",
    ).flatMap((chapter) =>
      chapter.missions.flatMap((mission) => mission.hints),
    );
    expect(hints.length).toBeGreaterThan(10);
    for (const hint of hints) expect(hint).not.toMatch(/[Oo]n Graves?\b/);
  });
});
