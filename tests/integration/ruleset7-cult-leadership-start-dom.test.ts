// @vitest-environment jsdom

import { beforeEach, describe, expect, it } from "vitest";
import {
  createPlayableGameV7,
  type GameStateV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import {
  requiredButton,
  requiredElement,
  rig,
  waitUntil,
} from "../fixtures/v7-dom-rig";
import { endTurnUntilV7, goblinSetupV7 } from "../fixtures/v7-goblin-arena";

/**
 * The technology screen of a new Cult seat (`pulp_wars-vt9k`, 7r157): it
 * knows Leadership and not Gathering, so an owned badge stands behind one
 * that is still on offer.
 */

function cultMatch(): GameStateV7 {
  const created = createPlayableGameV7(goblinSetupV7(["CULT", "ORIGINAL"]));
  if (!created.ok) throw new Error(created.error.code);
  const human = created.state.humanPlayerId;
  return created.state.turnOrder[created.state.activeSeatIndex] === human
    ? created.state
    : endTurnUntilV7(created.state, human).state;
}

const badge = (tech: TechnologyIdV7): HTMLButtonElement =>
  requiredButton(`tech-${tech.toLowerCase()}`);
const line = (child: TechnologyIdV7): string | undefined =>
  requiredElement<SVGElement>(`.v7-tech-edges [data-child-tech="${child}"]`)
    .dataset.state;
const detail = (tech: TechnologyIdV7): string => {
  badge(tech).click();
  return requiredElement<HTMLElement>(".v7-tech-detail").textContent;
};

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
});

describe("the Cult's technology screen at the start", () => {
  it("shows Leadership known from the start and Gathering plainly on offer", async () => {
    const { app, controller } = rig(cultMatch());
    requiredButton("tech").click();
    expect(badge("ADMINISTRATION").className).toContain("state-owned");
    expect(badge("ADMINISTRATION").getAttribute("aria-label")).toBe(
      "Leadership, researched",
    );
    expect(badge("GATHERING").className).toContain("state-available");
    expect(badge("GATHERING").getAttribute("aria-label")).toBe(
      "Settlement branch. Gathering, free",
    );
    expect(badge("PLANNING").className).toContain("state-available");
    expect(badge("FARMING").className).toContain("state-blocked");
    expect(line("GATHERING")).toBe("available");
    expect(line("ADMINISTRATION")).toBe("unwalked");
    expect(line("PLANNING")).toBe("available");
    expect(line("FARMING")).toBe("locked");

    expect(detail("ADMINISTRATION")).toContain("Known from the start");
    expect(detail("FARMING")).toContain("Requires Gathering");
    const gathering = detail("GATHERING");
    expect(gathering).toContain("Free: your first technology costs nothing");
    expect(gathering).not.toContain("Known from the start");

    requiredButton("research-gathering").click();
    await waitUntil(() => controller.accepted.length === 1);
    expect(controller.accepted).toEqual([
      { kind: "RESEARCH", tech: "GATHERING" },
    ]);
    await waitUntil(() => line("ADMINISTRATION") === "owned");
    expect(detail("GATHERING")).toContain("Researched");
    app.destroy();
  });
});
