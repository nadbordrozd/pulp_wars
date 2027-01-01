// @vitest-environment jsdom

import { readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { placeToastV7 } from "../../src/render/dom/toast-place-v7";
import { martianFieldV7 } from "../fixtures/v7-martian";
import { requiredButton, requiredElement, rig } from "../fixtures/v7-dom-rig";
import { at } from "../fixtures/v7-revision20";

/**
 * Bead pulp_wars-ckkt.8: on a phone the toast hangs under the HUD's lowest
 * row, so it never covers End Turn or the coach's line. A test's document has
 * no layout, so the rows' places are given here.
 */

const PHONES = [
  { width: 390, height: 844 },
  { width: 320, height: 720 },
  { width: 844, height: 390 },
] as const;
const DESKTOP = { width: 1440, height: 900 } as const;

/** Answers the phone query's two halves for a screen of this size. */
function screen(size: { readonly width: number; readonly height: number }) {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: (query: string) => ({
      matches: [...query.matchAll(/max-(width|height): (\d+)px/gu)].some(
        ([, side, limit]) =>
          size[side as "width" | "height"] <= Number(limit ?? 0),
      ),
      addEventListener() {},
      removeEventListener() {},
    }),
  });
}

function box(node: Element, top: number, bottom: number): void {
  node.getBoundingClientRect = () => new DOMRect(0, top, 100, bottom - top);
}

/** A match whose HUD has its rows at these bottoms. */
function match(rows: readonly number[], mainTop = 0): HTMLElement {
  document.body.innerHTML = `<main>
    <header data-v7-region="hud">${rows.map(() => "<div></div>").join("")}</header>
    <p class="v7-toast" data-v7-region="toast">Need 13 more Coins.</p>
  </main>`;
  const main = requiredElement<HTMLElement>("main");
  box(main, mainTop, 844);
  // The HUD's own box ends below its rows by its padding.
  box(requiredElement("header"), 0, Math.max(0, ...rows) + 22);
  [...requiredElement("header").children].forEach((row, index) =>
    box(row, 0, rows[index] ?? 0),
  );
  return main;
}

const toastTop = (): string =>
  requiredElement<HTMLElement>('[data-v7-region="toast"]').style.top;

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  window.localStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
  Reflect.deleteProperty(window, "matchMedia");
});

describe("the toast's place", () => {
  it("is just under the HUD's lowest row at every phone size", () => {
    for (const phone of PHONES) {
      screen(phone);
      // The chips, the buttons with End Turn, and the coach's line.
      placeToastV7(match([50, 104, 158]));
      expect(toastTop()).toBe("166px");
      placeToastV7(match([50, 104]));
      expect(toastTop()).toBe("112px");
    }
  });

  it("counts from the match's own top", () => {
    screen(PHONES[0]);
    placeToastV7(match([150], 40));
    expect(toastTop()).toBe("118px");
  });

  it("is the stylesheet's on a desktop, also after a phone-sized window", () => {
    screen(PHONES[0]);
    const main = match([104]);
    placeToastV7(main);
    expect(toastTop()).toBe("112px");
    screen(DESKTOP);
    placeToastV7(main);
    expect(toastTop()).toBe("");
  });

  it("is the stylesheet's without a layout or a HUD", () => {
    screen(PHONES[0]);
    placeToastV7(match([0]));
    expect(toastTop()).toBe("");
    placeToastV7(match([]));
    expect(toastTop()).toBe("");
  });

  it("is set with a unit's dock open, kept when it closes, and follows a turned screen", () => {
    screen(PHONES[0]);
    let lowest = 104;
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
      function (this: Element) {
        return this.parentElement?.matches('[data-v7-region="hud"]') === true
          ? new DOMRect(0, 0, 300, lowest)
          : new DOMRect();
      },
    );
    const where = at(2, 2);
    const run = rig(
      martianFieldV7([
        { seat: 0, role: "KNIGHT", at: where },
        { seat: 0, role: "FIGHTER", at: at(2, 1) },
      ]),
    );
    run.host.callbacks?.onSelection({
      kind: "UNIT",
      unitId: run.unitAt(where).id,
    });
    requiredButton("martian-beam-down").click();
    requiredButton("pick-info").click();
    expect(document.querySelector(".v7-selection-dock")).not.toBeNull();
    expect(toastTop()).toBe("112px");
    lowest = 158;
    run.host.callbacks?.onSelection(null);
    expect(document.querySelector(".v7-selection-dock")).toBeNull();
    expect(toastTop()).toBe("166px");
    lowest = 54;
    screen(PHONES[2]);
    window.dispatchEvent(new Event("resize"));
    expect(toastTop()).toBe("62px");
    run.app.destroy();
  });
});

describe("the toast's box on a phone", () => {
  const css = readFileSync("src/styles/v7.css", "utf8");
  const block =
    /@media \(max-width: 800px\), \(max-height: 500px\) \{\n {2}\.v7-match-root > \.v7-toast \{[\s\S]*?\n\}/u.exec(
      css,
    )?.[0] ?? "";

  it("uses the screen's width between its cutouts", () => {
    expect(block).toContain("right: max(1rem, env(safe-area-inset-right));");
    expect(block).toContain("left: max(1rem, env(safe-area-inset-left));");
    expect(block).toContain("width: fit-content;");
  });

  it("lies under the open match menu, which stays under the scrim", () => {
    const layer = (rule: string): number =>
      Number(/z-index: (\d+);/u.exec(rule)?.[1]);
    const menu = layer(
      /\.v7-match-hud:has\(\.v7-hud-menu\) \{[^}]*\}/u.exec(block)?.[0] ?? "",
    );
    const toast = layer(/\n\.v7-toast \{[^}]*\}/u.exec(css)?.[0] ?? "");
    const scrim = layer(/\n\.v7-scrim \{[^}]*\}/u.exec(css)?.[0] ?? "");
    expect(menu).toBeGreaterThan(toast);
    expect(menu).toBeLessThan(scrim);
  });
});
