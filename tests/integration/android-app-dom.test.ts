// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { bootstrapRuleset7App } from "../../src/app/index";
import { DEV_MODE_STORAGE_KEY_V7 } from "../../src/campaign/dev-mode-v7";
import { initialV7 } from "../fixtures/v7-builders";
import {
  FixtureController,
  RecordingBoardHost,
  mount as mountMatch,
} from "../fixtures/v7-dom-rig";
import {
  requiredButton,
  settle,
  waitUntil,
} from "./ruleset7-campaign-dom.shared";

/**
 * The Android app's screens (bead pulp_wars-ckkt.1, docs/ANDROID.md): the
 * Back button closes one thing at a time and asks before it leaves a match,
 * and nothing of the web page's network features or testing tools is
 * offered. No match is played.
 */
vi.mock("../../src/app/app-build-v7", () => ({
  ANDROID_APP_V7: true,
  ANDROID_APP_VERSION_V7: "9.8.7",
}));

// The build's own constant, which src/licences/index.ts reads itself.
vi.hoisted(() => {
  Object.assign(globalThis, { __PULP_WARS_ANDROID_APP__: true });
});

let app: { destroy(): void } | null = null;
const requests = vi.fn(() => Promise.reject(new Error("no network")));

function mountApp(): ReturnType<typeof bootstrapRuleset7App> {
  const started = bootstrapRuleset7App(document, {
    boardHost: new RecordingBoardHost(),
    randomSeed: () => 7,
    randomDraw: () => 0,
  });
  app = started;
  return started;
}

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  window.localStorage.clear();
  requests.mockClear();
  vi.stubGlobal("fetch", requests);
});

afterEach(() => {
  app?.destroy();
  app = null;
  vi.unstubAllGlobals();
  window.history.replaceState(null, "", "/");
});

const press = (action: string): void =>
  requiredButton(`[data-action="${action}"]`).click();
const shown = (selector: string): boolean =>
  document.querySelector(selector) !== null;
const QUESTION = '[data-v7-region="leave-confirm"]';

describe("the Android app's front screens", () => {
  it("offers neither the leaderboard, online play, statistics nor developer mode", async () => {
    window.localStorage.setItem(DEV_MODE_STORAGE_KEY_V7, "1");
    window.history.replaceState(null, "", "/?dev=1");
    mountApp();
    await settle();
    const menu = [
      ...document.querySelectorAll<HTMLElement>(".v7-main-menu button"),
    ].map((item) => item.dataset.action);
    expect(menu).toEqual([
      "tutorial",
      "new-game",
      "campaign",
      "front-settings",
      "about",
    ]);
    for (let tap = 0; tap < 7; tap += 1)
      document.querySelector<HTMLElement>(".v7-brand h1")?.click();
    for (const key of "pulpwars")
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true }),
      );
    await settle();
    expect(shown('[data-v7-region="dev-tag"]')).toBe(false);
    expect(shown('[data-v7-region="consent-banner"]')).toBe(false);
    press("front-settings");
    await settle();
    expect(shown('[data-action="developer-mode"]')).toBe(false);
    expect(document.body.textContent).not.toContain("statistics");
    expect(requests).not.toHaveBeenCalled();
  });

  it("names its version in About", async () => {
    mountApp();
    await settle();
    press("about");
    await settle();
    expect(document.body.textContent).toContain("Version 9.8.7");
  });

  it("opens the privacy policy's web address outside the app, as the other link", async () => {
    mountApp();
    await settle();
    press("about");
    await settle();
    for (const [action, href] of [
      ["about-more-games", "https://nadbordrozd.github.io/projects/"],
      ["about-privacy", "https://nadbordrozd.github.io/pulp_wars/privacy.html"],
    ]) {
      const link = document.querySelector<HTMLAnchorElement>(
        `[data-action="${action}"]`,
      );
      expect(link?.getAttribute("href"), action).toBe(href);
      expect(link?.target, action).toBe("_blank");
      expect(link?.rel, action).toBe("noopener");
    }
    expect(requests).not.toHaveBeenCalled();
  });

  it("has the texts of the app's own libraries too, offline, and Back returns to About", async () => {
    const { view } = mountApp();
    await settle();
    press("about");
    press("licences");
    await waitUntil(() => shown("#v7-licences"));
    const names = [...document.querySelectorAll(".v7-licence strong")].map(
      (name) => name.textContent,
    );
    expect(names).toContain("Bowlby One");
    expect(names).toContain("Capacitor");
    expect(names).toContain("AndroidX, Kotlin and parts of Capacitor");
    expect(requests).not.toHaveBeenCalled();
    expect(view.back()).toBe(true);
    await settle();
    expect(shown("#v7-about")).toBe(true);
    expect(view.back()).toBe(true);
    await settle();
    expect(shown(".v7-main-menu")).toBe(true);
  });

  it("Back goes one screen up, and leaves the app only on the main menu", async () => {
    const { view } = mountApp();
    await settle();
    expect(view.back()).toBe(false);
    for (const page of ["front-settings", "about", "new-game", "campaign"]) {
      press(page);
      await settle();
      expect(shown(".v7-main-menu"), page).toBe(false);
      expect(view.back(), page).toBe(true);
      await settle();
      expect(shown(".v7-main-menu"), page).toBe(true);
    }
    // Briefing, mission list, campaign map, menu.
    press("campaign");
    await settle();
    press("campaign-open-humans");
    await settle();
    press("mission-human_1");
    await settle();
    expect(shown('[data-action="campaign-start"]')).toBe(true);
    expect(view.back()).toBe(true);
    await settle();
    expect(shown('[data-action="campaign-start"]')).toBe(false);
    expect(shown('[data-action="mission-human_1"]')).toBe(true);
    expect(view.back()).toBe(true);
    await settle();
    expect(shown('[data-action="campaign-open-humans"]')).toBe(true);
    expect(view.back()).toBe(true);
    await settle();
    expect(shown(".v7-main-menu")).toBe(true);
    expect(view.back()).toBe(false);
  });
});

describe("Back in a match", () => {
  it("closes a sheet, then the menu, then asks; Back again keeps playing", async () => {
    const view = mountMatch(
      new FixtureController(initialV7()),
      new RecordingBoardHost(),
    );
    app = view;
    await settle();
    press("compact-menu");
    await settle();
    press("settings");
    await settle();
    expect(shown('[aria-modal="true"]')).toBe(true);
    // None of the testing tools of a web match.
    for (const action of ["export-safe-log", "export-debug-with-spoilers"])
      expect(shown(`[data-action="${action}"]`), action).toBe(false);
    expect(shown(".v7-developer-tools")).toBe(false);
    expect(view.back()).toBe(true);
    await settle();
    expect(shown('[aria-modal="true"]')).toBe(false);
    press("compact-menu");
    await settle();
    expect(
      requiredButton('[data-action="compact-menu"]').getAttribute(
        "aria-expanded",
      ),
    ).toBe("true");
    expect(view.back()).toBe(true);
    await settle();
    expect(
      requiredButton('[data-action="compact-menu"]').getAttribute(
        "aria-expanded",
      ),
    ).toBe("false");
    expect(shown(QUESTION)).toBe(false);
    expect(view.back()).toBe(true);
    await settle();
    expect(document.querySelector(QUESTION)?.textContent).toContain(
      "Save & quit?",
    );
    expect((document.activeElement as HTMLElement).dataset.action).toBe(
      "leave-confirm-stay",
    );
    expect(view.back()).toBe(true);
    await settle();
    expect(shown(QUESTION)).toBe(false);
  });

  it("leaves with Save & quit, and Continue brings the match back", async () => {
    const { controller, view } = mountApp();
    await settle();
    press("campaign");
    await settle();
    press("campaign-open-humans");
    await settle();
    press("mission-human_1");
    await settle();
    press("campaign-start");
    await waitUntil(
      () =>
        controller.snapshot().phase === "ACTIVE" &&
        !controller.snapshot().transitioning,
    );
    // Notices and the selection close first, one press each.
    for (let presses = 0; presses < 6 && !shown(QUESTION); presses += 1) {
      expect(view.back()).toBe(true);
      await settle();
    }
    expect(shown(QUESTION)).toBe(true);
    press("leave-confirm");
    await waitUntil(() => shown(".v7-main-menu"));
    expect(controller.snapshot().hasStoredSave).toBe(true);
    expect(shown('[data-action="resume"]')).toBe(true);
    expect(requests).not.toHaveBeenCalled();
  });
});
