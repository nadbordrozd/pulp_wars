// @vitest-environment jsdom

import { readFileSync } from "node:fs";
import { beforeEach, describe, expect, it } from "vitest";
import { queryPlayerCommandsV7, viewForV7 } from "../../src/engine/index";
import { fitUnitDockV7 } from "../../src/render/dom/unit-dock-fit-v7";
import { UNIT_DOCK_CASES_V7, unitDockStateV7 } from "../fixtures/v7-unit-docks";

/**
 * Bead pulp_wars-36cf: on a phone a unit's actions are never cut off. They
 * stand beside its name while they fit, and take a row of their own when
 * they do not. A test's document has no layout, so the widths are given
 * here; `npm run review:ruleset7-unit-docks` measures the real ones.
 */

function dock(
  widths: { readonly actions: number; readonly chips?: number },
  kind = "unit",
): HTMLElement {
  document.body.innerHTML = `<aside class="v7-selection-dock" data-selection-kind="${kind}">
    <div class="v7-identity"><div class="v7-unit-status-cues"></div></div>
    <div class="v7-context-actions"></div>
  </aside>`;
  const row = (selector: string, content: number): void => {
    const node = document.querySelector(selector) as HTMLElement;
    Object.defineProperty(node, "clientWidth", { value: 150 });
    Object.defineProperty(node, "scrollWidth", { value: content });
  };
  row(".v7-context-actions", widths.actions);
  row(".v7-unit-status-cues", widths.chips ?? 0);
  return document.querySelector(".v7-selection-dock") as HTMLElement;
}

beforeEach(() => {
  document.body.innerHTML = "";
});

describe("the unit card on a phone", () => {
  it("stays one bar while the actions fit beside the name", () => {
    const card = dock({ actions: 150, chips: 400 });
    fitUnitDockV7(card);
    expect(card.dataset.actionsRow).toBeUndefined();
    expect(card.dataset.chipsRow).toBeUndefined();
  });

  it("puts actions that do not fit on a row of their own", () => {
    const card = dock({ actions: 151 });
    fitUnitDockV7(card);
    expect(card.dataset.actionsRow).toBe("below");
    expect(card.dataset.chipsRow).toBeUndefined();
  });

  it("gives chips too wide for the name's row one as well", () => {
    const card = dock({ actions: 300, chips: 200 });
    fitUnitDockV7(card);
    expect(card.dataset.chipsRow).toBe("below");
  });

  it("leaves a city's card alone", () => {
    const card = dock({ actions: 300 }, "city");
    fitUnitDockV7(card);
    expect(card.dataset.actionsRow).toBeUndefined();
  });

  it("never cuts a label with an ellipsis", () => {
    const css = readFileSync("src/styles/v7.css", "utf8");
    const rules = css.match(/[^{}]*\.v7-action-label[^{}]*\{[^}]*\}/gu) ?? [];
    expect(rules.length).toBeGreaterThan(0);
    for (const rule of rules) expect(rule).not.toMatch(/ellipsis/u);
  });
});

/**
 * Bead pulp_wars-ckkt.9: nothing in a phone's dock is cut or drawn over
 * something else. The layout itself is measured by the phone review (its
 * `*-aim` and `city-dock-blocked` scenes); these hold the rules it rests on.
 */
describe("the dock of a phone", () => {
  const css = readFileSync("src/styles/v7.css", "utf8");
  /** The declarations of every rule with `selector` under `query`. */
  const rules = (query: string, selector: RegExp): readonly string[] =>
    css
      .split(/\n(?=@media )/u)
      .filter((block) => block.startsWith(`@media ${query} {`))
      .flatMap((block) => [
        ...block
          .slice(0, block.indexOf("\n}\n"))
          .replaceAll(/\/\*[\s\S]*?\*\//gu, "")
          .matchAll(/([^{};]+)\{([^{}]*)\}/gu),
      ])
      .filter((match) => selector.test((match[1] ?? "").replace(/\s+/gu, " ")))
      .map((match) => match[2] ?? "");
  const LANDSCAPE = "(min-width: 801px) and (max-height: 500px)";
  const PHONE = "(max-width: 800px), (max-height: 500px)";

  it("sets an aiming panel beside the unit's head on a phone on its side", () => {
    const panel = rules(
      LANDSCAPE,
      /\[data-card="compact"\]\[data-selection-kind="unit"\] > \.v7-kaboom-preview $/u,
    );
    expect(panel).toHaveLength(1);
    // Both, in one rule as strong as the one that gives a legend a row of
    // its own: a row without a column laid the panel over the portrait.
    expect(panel[0]).toMatch(/grid-row: 1 \/ span 2;/u);
    expect(panel[0]).toMatch(/grid-column: 3;/u);
    expect(rules(LANDSCAPE, /^\s*\.v7-selection-dock $/u)[0]).toMatch(
      /overflow-y: auto;/u,
    );
  });

  it("puts an armed Kaboom! in the place of the unit's actions", () => {
    expect(
      rules(PHONE, /:has\( > \[data-v7-kaboom\] \) > \.v7-context-actions $/u),
    ).toEqual([expect.stringMatching(/display: none;/u)]);
  });

  it("wraps a city's long fact and shows a phone its short words", () => {
    expect(rules(PHONE, /\.v7-city-stats > \.v7-chip $/u)[0]).toMatch(
      /width: fit-content;\s+max-width: 100%;/u,
    );
    expect(rules(PHONE, /\[data-phone-text\]::before $/u)[0]).toMatch(
      /content: attr\(data-phone-text\);/u,
    );
  });
});

describe("the docks the phone review measures", () => {
  it("offers the unit of every case, with actions of its own", () => {
    expect(UNIT_DOCK_CASES_V7.length).toBeGreaterThan(200);
    const case_ = UNIT_DOCK_CASES_V7.find(
      ({ name }) => name === "ORIGINAL-BATTLESHIP-WATER",
    );
    if (case_ === undefined) throw new Error("The Battleship is missing");
    const state = unitDockStateV7(case_);
    const ship = state.units.find(({ role }) => role === "BATTLESHIP");
    expect(ship?.form).toBe("NAVAL");
    const commands = queryPlayerCommandsV7(
      viewForV7(state, state.humanPlayerId),
    );
    expect(
      commands.some(
        (command) => "unitId" in command && command.unitId === ship?.id,
      ),
    ).toBe(true);
  });
});
