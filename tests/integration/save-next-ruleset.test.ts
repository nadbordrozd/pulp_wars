// @vitest-environment jsdom

// The next ruleset change, tried out (`pulp_wars-ckkt.2`): the whole engine
// is one id further, with one number changed (the Snow Balm heals 4 instead of
// 3), and the player comes back to matches that the game stored before.
// tests/unit/save-carry-over-v7.test.ts has the steps in detail.
import { beforeEach, describe, expect, it, vi } from "vitest";
import type * as TypesModule from "../../src/engine/v7/types";
import type * as RulesModule from "../../src/engine/rules/ruleset-v7";
import type * as StepsModule from "../../src/persistence/ruleset-steps-v7";

const raised = vi.hoisted(() => ({ from: "", to: "" }));

vi.mock("../../src/engine/v7/types", async (original) => {
  const types = await original<typeof TypesModule>();
  const revision = Number(/7r(\d+)$/.exec(types.RULESET_7_ID)?.[1]);
  raised.from = types.RULESET_7_ID;
  raised.to = `pulp-wars-poc-7r${revision + 1}`;
  return {
    ...types,
    RULESET_7_ID: raised.to,
    PRIOR_RULESET_7_IDS: [...types.PRIOR_RULESET_7_IDS, types.RULESET_7_ID],
  };
});
vi.mock("../../src/engine/rules/ruleset-v7", async (original) => ({
  ...(await original<typeof RulesModule>()),
  SNOW_BALM_HEAL_V7: 4,
}));
vi.mock("../../src/persistence/ruleset-steps-v7", async (original) => {
  const steps = await original<typeof StepsModule>();
  return {
    ...steps,
    RULESET_STEPS_V7: [
      ...steps.RULESET_STEPS_V7,
      {
        get from() {
          return raised.from;
        },
        get to() {
          return raised.to;
        },
        change: "STATE_UNCHANGED",
      },
    ],
  };
});

import { bootstrapRuleset7App } from "../../src/app/index";
import {
  RULESET_7_ID,
  runReplayV7,
  type ReplayFileV7,
} from "../../src/engine/index";
import {
  LAST_RULESET_SAVE_STORAGE_KEY_V7,
  SAVE_STORAGE_KEY_V7,
  parseSaveV7,
  type SaveEnvelopeV7,
} from "../../src/persistence/index";
import { savedUnderV7, storedSaveV7 } from "../fixtures/v7-older-save";
import { requiredButton, waitUntil } from "../fixtures/v7-dom-rig";

const LAST_ID = "pulp-wars-poc-" + ["7r", 157].join("");
/** Things a player keeps, whatever becomes of the match. */
const KEPT = {
  "pulpWars.stars.v1": "stars",
  "pulpWars.campaign.v2": "campaign",
  "pulpWars.settings.v1": "settings",
  "pulpWars.ruleset7.tutorial.v1": "tutorial",
};

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  window.localStorage.clear();
  for (const [key, value] of Object.entries(KEPT))
    window.localStorage.setItem(key, value);
});

const app = () =>
  bootstrapRuleset7App(document, {
    storage: window.localStorage,
    settingsStorage: null,
  });
const text = () => document.querySelector(".v7-front-shell")?.textContent ?? "";
const expectKept = () => {
  for (const [key, value] of Object.entries(KEPT))
    expect(window.localStorage.getItem(key), key).toBe(value);
};

/** A Fighter with 1 HP beside the Ice Witch, on the human's turn. */
function woundedBesideWitch(): string {
  return savedUnderV7(
    storedSaveV7("7r157-skirmish-b.json"),
    LAST_ID,
    (state) => {
      const fighter = (state.units as { id: number }[]).find(
        (unit) => unit.id === 2,
      );
      Object.assign(fighter ?? {}, { at: { x: 1, y: 8 }, hp: 1 });
    },
  );
}

describe("a match in progress when the ruleset goes up", () => {
  it("is offered on the menu and goes on under the new rules", async () => {
    const before = woundedBesideWitch();
    window.localStorage.setItem(LAST_RULESET_SAVE_STORAGE_KEY_V7, before);
    const first = app();
    const { controller } = first;
    const index = (JSON.parse(before) as SaveEnvelopeV7).commandIndex;
    const changes = [
      {
        fromRulesetId: LAST_ID,
        toRulesetId: RULESET_7_ID,
        commandIndex: index,
      },
    ];
    expect(controller.snapshot()).toMatchObject({
      phase: "RESUMABLE",
      recovery: null,
      saveWarning: null,
      rulesetChanges: changes,
    });
    expect(text()).toContain("The rules have changed since.");
    expect(window.localStorage.getItem(LAST_RULESET_SAVE_STORAGE_KEY_V7)).toBe(
      before,
    );
    expect(window.localStorage.getItem(SAVE_STORAGE_KEY_V7)).toBeNull();

    expect(await controller.resume()).toBe(true);
    const balm = controller
      .snapshot()
      .offeredCommands.find((command) => command.kind === "SNOW_BALM");
    if (balm === undefined) throw new Error("no Snow Balm offered");
    expect(await controller.dispatch(balm)).toMatchObject({ accepted: true });
    // 1 HP and the new 4, not the old 3.
    expect(
      controller.snapshot().view?.units.find((unit) => unit.id === 2)?.hp,
    ).toBe(5);

    // Both exports say what the match went through.
    const history = {
      replayableFromCommandIndex: index,
      rulesetChanges: changes,
    };
    expect(
      JSON.parse(controller.exportSafeLog()?.source ?? "null"),
    ).toMatchObject({ rulesetId: RULESET_7_ID, history });
    const debug = controller.exportDebugBundle({
      acknowledgeHiddenInformation: true,
    });
    if (!debug.ok) throw new Error(debug.reason);
    expect(debug.bundle.payload.history).toEqual(history);
    const replay = (
      JSON.parse(debug.source) as {
        payload: { reproduction: { replay: ReplayFileV7 } };
      }
    ).payload.reproduction.replay;
    expect(replay.commands).toHaveLength(1);
    expect(runReplayV7(replay)).toMatchObject({ acceptedCommands: 1 });

    // Stored under the new rules, and only then is the old save gone.
    expect(controller.flushPersistence()).toBe(true);
    first.destroy();
    expect(
      window.localStorage.getItem(LAST_RULESET_SAVE_STORAGE_KEY_V7),
    ).toBeNull();
    const now = window.localStorage.getItem(SAVE_STORAGE_KEY_V7) ?? "";
    const loaded = parseSaveV7(now);
    if (loaded.kind !== "VALID") throw new Error(loaded.diagnostic);
    expect(loaded.save.commandIndex).toBe(index + 1);
    expectKept();

    // The menu says it until a move is made.
    document.body.innerHTML = '<div id="app"></div>';
    const again = app();
    expect(again.controller.snapshot()).toMatchObject({ phase: "RESUMABLE" });
    expect(text()).not.toContain("The rules have changed since.");
    again.destroy();
  });

  it("is a campaign mission too", async () => {
    window.localStorage.setItem(
      LAST_RULESET_SAVE_STORAGE_KEY_V7,
      storedSaveV7("7r157-mission.json"),
    );
    const { controller, destroy } = app();
    expect(controller.snapshot()).toMatchObject({ phase: "RESUMABLE" });
    expect(text()).toMatch(/Mission 2 · .* · Turn 4/);
    expect(await controller.resume()).toBe(true);
    const command = controller.snapshot().offeredCommands[0];
    if (command === undefined) throw new Error("nothing offered");
    expect(await controller.dispatch(command)).toMatchObject({
      accepted: true,
    });
    destroy();
    expect(
      parseSaveV7(window.localStorage.getItem(SAVE_STORAGE_KEY_V7) ?? "").kind,
    ).toBe("VALID");
  });
});

describe("a match that cannot go on", () => {
  const cases = [
    {
      what: "of rules that are too old",
      source: () => savedUnderV7(woundedBesideWitch(), "pulp-wars-poc-7r81"),
      says: "The rules have changed too much since this game was saved.",
    },
    {
      what: "of a newer game",
      source: () => savedUnderV7(woundedBesideWitch(), "pulp-wars-poc-7r99999"),
      says: "This game was saved by a newer version of Pulp Wars.",
    },
    {
      what: "that is damaged",
      source: () => woundedBesideWitch().replace('"round":3', '"round":4'),
      says: "This saved game is damaged",
    },
    {
      what: "of a mission that was changed",
      source: () =>
        savedUnderV7(storedSaveV7("7r157-mission.json"), LAST_ID, (state) => {
          (state.setup as { mission: { revision: number } }).mission.revision =
            99;
        }),
      says: "This mission was updated since the game was saved.",
    },
  ];
  it.each(cases)("$what is explained, kept, and deletable", async (item) => {
    const source = item.source();
    window.localStorage.setItem(SAVE_STORAGE_KEY_V7, source);
    const shown = app();
    expect(shown.controller.snapshot().phase).toBe("RECOVERY");
    expect(text()).toContain(item.says);
    expect(text()).toContain(
      "Your campaign progress, stars and settings are kept",
    );
    shown.controller.flushPersistence();
    expect(window.localStorage.getItem(SAVE_STORAGE_KEY_V7)).toBe(source);
    requiredButton("delete-save").click();
    await waitUntil(() => shown.controller.snapshot().phase === "EMPTY");
    expect(window.localStorage.getItem(SAVE_STORAGE_KEY_V7)).toBeNull();
    expectKept();
    shown.destroy();
  });
});
