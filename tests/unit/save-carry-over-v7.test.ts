// A match goes on after a ruleset change (`pulp_wars-ckkt.2`,
// docs/architecture/SAVES.md). The steps are tested with rulesets that never
// existed, before the current one; tests/integration/save-next-ruleset.test.ts
// raises the real id. No match is played.
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  RULESET_7_ID,
  canonicalHash,
  parseReplayFileV7,
  runReplayV7,
} from "../../src/engine/index";
import {
  BrowserPersistenceV7,
  LAST_RULESET_SAVE_STORAGE_KEY_V7,
  OBSOLETE_SAVE_STORAGE_KEYS_V7,
  SAVE_STORAGE_KEY_V7,
  parseSaveV7,
  serializeSaveV7,
  verifySaveReplayV7,
  type RulesetStepV7,
  type SaveEnvelopeV7,
  type StorageAdapter,
} from "../../src/persistence/index";
import { saveRecoveryLinesV7 } from "../../src/render/save-recovery-presentation-v7";
import {
  playedOn,
  replayOf,
  savedUnderV7,
  storedSaveV7,
  type StoredSaveV7,
} from "../fixtures/v7-older-save";

/** Two rulesets that never existed, before the current one. */
const OLD = "pulp-wars-test-1";
const MIDDLE = "pulp-wars-test-2";
const unchanged = (from: string, to: string): RulesetStepV7 => ({
  from,
  to,
  change: "STATE_UNCHANGED",
});

const CURRENT = currentSource("7r157-skirmish-a.json");

/** A checked-in save under the current ruleset, whatever that is by now. */
function currentSource(name: string): string {
  const loaded = parseSaveV7(storedSaveV7(name), { replay: "DEFER" });
  if (loaded.kind !== "VALID") throw new Error(loaded.diagnostic);
  const rest: Partial<SaveEnvelopeV7> = { ...loaded.save };
  delete (rest as { start?: unknown }).start;
  // A log of the right length; what it says does not matter to the steps.
  return JSON.stringify({
    ...rest,
    acceptedCommands: Array.from({ length: loaded.save.commandIndex }, () => ({
      kind: "END_TURN",
    })),
  });
}

function carried(
  source: string,
  steps: readonly RulesetStepV7[],
): SaveEnvelopeV7 {
  const loaded = parseSaveV7(source, { steps });
  if (loaded.kind !== "VALID") throw new Error(loaded.diagnostic);
  return loaded.save;
}

class MemoryStorage implements StorageAdapter {
  readonly values = new Map<string, string>();
  readonly writes: string[] = [];
  full = false;
  constructor(entries: readonly (readonly [string, string])[] = []) {
    for (const [key, value] of entries) this.values.set(key, value);
  }
  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    if (this.full) throw new Error("QuotaExceededError");
    this.writes.push(key);
    this.values.set(key, value);
  }
  removeItem(key: string): void {
    this.values.delete(key);
  }
}

describe("a match saved under older rules", () => {
  it("goes on as it stood when no state changed", () => {
    const source = savedUnderV7(CURRENT, OLD);
    const before = JSON.parse(source) as StoredSaveV7;
    const save = carried(source, [unchanged(OLD, RULESET_7_ID)]);
    expect(save.rulesetId).toBe(RULESET_7_ID);
    expect(save.setup.rulesetId).toBe(RULESET_7_ID);
    expect(save.state).toEqual({
      ...before.state,
      rulesetId: RULESET_7_ID,
      setup: { ...before.setup, rulesetId: RULESET_7_ID },
    });
    expect(save.stateHash).toBe(canonicalHash(save.state));
    expect(save.savedAt).toBe(before.savedAt);
    // The old commands are gone: the log begins where the rules changed.
    expect(save.acceptedCommands).toEqual([]);
    expect(save.start).toEqual({
      state: save.state,
      rulesetChanges: [
        {
          fromRulesetId: OLD,
          toRulesetId: RULESET_7_ID,
          commandIndex: before.commandIndex,
        },
      ],
    });
  });

  it("goes through every step in order, and through its function", () => {
    // `graves` was called `tombs`, and a list `fads` existed.
    const old = savedUnderV7(CURRENT, OLD, (state) => {
      state.tombs = state.graves;
      delete state.graves;
      state.fads = [];
    });
    const seen: unknown[] = [];
    const save = carried(old, [
      {
        from: MIDDLE,
        to: RULESET_7_ID,
        change: "STATE_CHANGED",
        migrate: ({ tombs, ...state }) => {
          seen.push(state.rulesetId);
          return { ...state, graves: tombs };
        },
      },
      {
        from: OLD,
        to: MIDDLE,
        change: "STATE_CHANGED",
        migrate: (state) => {
          seen.push(state.rulesetId);
          delete state.fads;
          return state;
        },
      },
    ]);
    expect(seen).toEqual([OLD, MIDDLE]);
    const now = JSON.parse(CURRENT) as StoredSaveV7;
    expect(save.state).toEqual(now.state);
    expect(save.state.graves.length).toBeGreaterThan(0);
    // One change for the player, however many rulesets lie between.
    expect(save.start?.rulesetChanges).toHaveLength(1);
  });

  it("can be replayed, saved and opened again from where the rules changed", () => {
    const save = carried(savedUnderV7(CURRENT, OLD), [
      unchanged(OLD, RULESET_7_ID),
    ]);
    const next = playedOn(save, 3);
    expect(next.commandIndex).toBe(save.commandIndex + 3);
    expect(next.acceptedCommands).toHaveLength(3);
    expect(next.start).toEqual(save.start);
    expect(verifySaveReplayV7(next)).toEqual({ ok: true });
    expect(runReplayV7(replayOf(next)).stateHash).toBe(next.stateHash);
    const text = serializeSaveV7(next);
    expect(JSON.parse(text)).toEqual(JSON.parse(JSON.stringify(next)));
    expect(parseSaveV7(text)).toEqual({ kind: "VALID", save: next });
    // The start is part of what is checked.
    const other = JSON.parse(text) as StoredSaveV7;
    other.acceptedCommands.pop();
    expect(parseSaveV7(JSON.stringify(other))).toMatchObject({
      kind: "CORRUPT",
    });
    const moved = JSON.parse(text) as StoredSaveV7;
    if (moved.start === undefined) throw new Error("no start");
    (moved.start.state as { round: number }).round += 1;
    expect(parseSaveV7(JSON.stringify(moved))).toMatchObject({
      kind: "CORRUPT",
    });
  });

  it("remembers every change when the rules change again", () => {
    const first = playedOn(
      carried(savedUnderV7(CURRENT, OLD), [unchanged(OLD, RULESET_7_ID)]),
      2,
    );
    // The same save as the game of MIDDLE would have stored it.
    const stored = JSON.parse(
      savedUnderV7(serializeSaveV7(first), MIDDLE),
    ) as StoredSaveV7;
    if (stored.start === undefined) throw new Error("no start");
    stored.start.rulesetChanges = [
      {
        fromRulesetId: OLD,
        toRulesetId: MIDDLE,
        commandIndex: first.commandIndex - 2,
      },
    ];
    const again = carried(JSON.stringify(stored), [
      unchanged(MIDDLE, RULESET_7_ID),
    ]);
    expect(again.start?.rulesetChanges).toEqual([
      {
        fromRulesetId: OLD,
        toRulesetId: MIDDLE,
        commandIndex: first.commandIndex - 2,
      },
      {
        fromRulesetId: MIDDLE,
        toRulesetId: RULESET_7_ID,
        commandIndex: first.commandIndex,
      },
    ]);
    expect(again.start?.state).toEqual(again.state);
    expect(again.acceptedCommands).toEqual([]);
  });

  it("is refused in plain words when a step says so, fails, or does not fit", () => {
    const old = savedUnderV7(CURRENT, OLD);
    const step = (
      migrate: (state: Record<string, unknown>) => Record<string, unknown>,
    ): RulesetStepV7 => ({
      from: OLD,
      to: RULESET_7_ID,
      change: "STATE_CHANGED",
      migrate,
    });
    const cases: readonly (readonly RulesetStepV7[])[] = [
      [{ from: OLD, to: RULESET_7_ID, change: "INCOMPATIBLE" }],
      [
        step(() => {
          throw new Error("no such unit");
        }),
      ],
      [step(() => null as unknown as Record<string, unknown>)],
      [step((state) => ({ ...state, extra: 1 }))],
      [step((state) => ({ ...state, round: 0 }))],
      // The place in the match is not a step's to change.
      [step((state) => ({ ...state, commandIndex: 1 }))],
    ];
    for (const steps of cases)
      expect(parseSaveV7(old, { steps })).toMatchObject({
        kind: "INCOMPATIBLE",
        reason: "OLDER_RULES",
      });
    // A ruleset no step leads on from.
    const prior = savedUnderV7(CURRENT, "pulp-wars-poc-7r81");
    expect(parseSaveV7(prior)).toMatchObject({ reason: "OLDER_RULES" });
    // Steps in a circle end.
    expect(
      parseSaveV7(old, {
        steps: [unchanged(OLD, MIDDLE), unchanged(MIDDLE, OLD)],
      }).kind,
    ).toBe("INCOMPATIBLE");
  });

  it("is refused when it is damaged, before any step runs", () => {
    const steps: readonly RulesetStepV7[] = [
      {
        from: OLD,
        to: RULESET_7_ID,
        change: "STATE_CHANGED",
        migrate: () => {
          throw new Error("must not run");
        },
      },
    ];
    const damage: readonly ((save: StoredSaveV7) => void)[] = [
      (save) => (save.state.round = 9),
      (save) => (save.stateHash = "0".repeat(64)),
      (save) => (save.randomState = { algorithm: "MULBERRY32" }),
      (save) => (save.setup = { ...save.setup, seed: 1 }),
      (save) => (save.commandIndex += 1),
      (save) => (save.savedAt = "yesterday"),
      (save) => (save.extra = true),
      (save) => (save.start = { state: {}, rulesetChanges: [] }),
      (save) => {
        save.state = null as unknown as StoredSaveV7["state"];
      },
      (save) => {
        save.acceptedCommands = {} as unknown as unknown[];
      },
    ];
    for (const change of damage) {
      const save = JSON.parse(savedUnderV7(CURRENT, OLD)) as StoredSaveV7;
      change(save);
      const loaded = parseSaveV7(JSON.stringify(save), { steps });
      expect(loaded.kind, change.toString()).toBe("CORRUPT");
    }
  });

  it("tells a save of a newer game from a foreign one", () => {
    const newer = savedUnderV7(CURRENT, "pulp-wars-poc-7r99999");
    expect(parseSaveV7(newer)).toMatchObject({
      kind: "INCOMPATIBLE",
      reason: "NEWER_GAME",
    });
    // Its shape may be one this game has never seen.
    expect(
      parseSaveV7(
        JSON.stringify({
          format: "pulp-wars-save",
          version: 7,
          rulesetId: "pulp-wars-poc-7r99999",
          board: [],
        }),
      ),
    ).toMatchObject({ reason: "NEWER_GAME" });
    expect(
      parseSaveV7(JSON.stringify({ format: "pulp-wars-save", version: 8 })),
    ).toMatchObject({ reason: "NEWER_GAME" });
    for (const foreign of [
      savedUnderV7(CURRENT, "someone-elses-rules"),
      JSON.stringify({ format: "pulp-wars-save", version: 7, rulesetId: 3 }),
      JSON.stringify({ format: "other", version: 7 }),
      "[]",
      "{",
    ]) {
      const loaded = parseSaveV7(foreign);
      expect(["CORRUPT", "INCOMPATIBLE"]).toContain(loaded.kind);
      expect(loaded).not.toHaveProperty("reason");
    }
  });

  it("is stored as its board twice, without the commands from before", () => {
    const save = carried(savedUnderV7(CURRENT, OLD), [
      unchanged(OLD, RULESET_7_ID),
    ]);
    const board = JSON.stringify(save.state).length;
    expect(serializeSaveV7(save).length).toBeLessThan(board * 2 + 5_000);
  });
});

describe("the step from 7r157 to 7r158 (pulp_wars-moh3)", () => {
  interface Stored {
    readonly id: number;
    readonly at: unknown;
    activation: Record<string, unknown>;
  }
  /** The three places a stored state has units in. */
  const everyUnit = (state: Record<string, unknown>) => ({
    units: state.units as Stored[],
    swallowed: (state.giants as { swallowed: { unit: Stored }[] }).swallowed,
    burrowed: state.burrowed as { unit: Stored }[],
  });

  it("takes the healing flags off every unit, also a swallowed and a burrowed one", () => {
    // A real save of the 7r157 game. Its Dwarf Mole is under the ground, a
    // Mecha was healed this turn and a Gumdrop tossed to; the Abomination 107
    // now holds the Fighter 138, and both units off the board were healed too.
    const source = savedUnderV7(
      storedSaveV7("7r157-skirmish-a.json"),
      ["pulp-wars-poc-7r", 157].join(""),
      (state) => {
        const { units, swallowed, burrowed } = everyUnit(state);
        const holder = units.find((unit) => unit.id === 107);
        const index = units.findIndex((unit) => unit.id === 138);
        const [victim] = units.splice(index, 1);
        const [mole] = burrowed;
        if (!holder || !victim || !mole) throw new Error("another save");
        mole.unit.activation.tendedThisTurn = true;
        swallowed.push({
          holderUnitId: holder.id,
          unit: {
            ...victim,
            at: holder.at,
            activation: { ...mole.unit.activation },
          },
        } as { unit: Stored });
      },
    );
    const before = JSON.parse(source) as StoredSaveV7;
    expect(before.state.tossedThisTurn).toHaveLength(1);
    expect(source.match(/"tendedThisTurn":true/g)).toHaveLength(3);

    const loaded = parseSaveV7(source);
    if (loaded.kind !== "VALID") throw new Error(loaded.diagnostic);
    const { save } = loaded;
    // Nothing else changed.
    const wanted = structuredClone(before.state);
    delete wanted.tossedThisTurn;
    const { units, swallowed, burrowed } = everyUnit(wanted);
    for (const unit of [
      ...units,
      ...[...swallowed, ...burrowed].map((entry) => entry.unit),
    ])
      delete unit.activation.tendedThisTurn;
    wanted.rulesetId = RULESET_7_ID;
    wanted.setup.rulesetId = RULESET_7_ID;
    expect(save.state).toEqual(wanted);
    expect(save.state.giants.swallowed).toHaveLength(1);
    expect(save.state.burrowed).toHaveLength(1);

    const next = playedOn(save, 1);
    expect(parseSaveV7(serializeSaveV7(next))).toEqual({
      kind: "VALID",
      save: next,
    });
  });
});

describe("a replay file that starts at a board", () => {
  const save = carried(savedUnderV7(CURRENT, OLD), [
    unchanged(OLD, RULESET_7_ID),
  ]);

  it("is refused when its start does not belong to it", () => {
    const replay = replayOf(playedOn(save, 1));
    const { start } = replay;
    if (start === undefined) throw new Error("no start");
    expect(parseReplayFileV7(replay)).toMatchObject({ kind: "VALID" });
    const [change] = start.rulesetChanges;
    if (change === undefined) throw new Error("no change");
    for (const broken of [
      { ...start, rulesetChanges: [] },
      { ...start, extra: 1 },
      { ...start, state: null },
      { ...start, rulesetChanges: [{ ...change, toRulesetId: OLD }] },
      { ...start, rulesetChanges: [{ ...change, commandIndex: 0 }] },
      { ...start, rulesetChanges: [change, { ...change, fromRulesetId: OLD }] },
    ])
      expect(parseReplayFileV7({ ...replay, start: broken }).kind).toBe(
        "INVALID_REPLAY",
      );
    expect(
      parseReplayFileV7({ ...replay, setup: { ...replay.setup, seed: 77 } })
        .kind,
    ).toBe("INVALID_REPLAY");
    expect(
      parseReplayFileV7({
        ...replay,
        checkpoints: [{ index: 0, stateHash: "0".repeat(64) }],
      }).kind,
    ).toBe("INVALID_REPLAY");
  });
});

describe("where the match is stored", () => {
  const NOW = "2026-12-31T12:00:00.000Z";
  const repository = (storage: StorageAdapter) =>
    new BrowserPersistenceV7(storage, {
      now: () => NOW,
      schedule: () => () => undefined,
    });
  const saveAgain = (browser: BrowserPersistenceV7, save: SaveEnvelopeV7) => {
    browser.queueSave({ state: save.state, replay: replayOf(save) });
    return browser.flushSave();
  };
  /** What a device with the 7r157 game holds. */
  const stored = storedSaveV7("7r157-skirmish-a.json");

  it("reads the match of the last ruleset's key and moves it with the next save", () => {
    const storage = new MemoryStorage([
      [LAST_RULESET_SAVE_STORAGE_KEY_V7, stored],
    ]);
    const browser = repository(storage);
    const loaded = browser.loadSave();
    if (loaded.kind !== "VALID") throw new Error(loaded.kind);
    // Opening it changes nothing yet.
    expect(storage.writes).toEqual([]);
    expect(storage.getItem(LAST_RULESET_SAVE_STORAGE_KEY_V7)).toBe(stored);

    // A write that fails leaves the old save where it is.
    storage.full = true;
    expect(saveAgain(browser, loaded.save)).toMatchObject({ ok: false });
    expect(storage.getItem(LAST_RULESET_SAVE_STORAGE_KEY_V7)).toBe(stored);
    expect(storage.getItem(SAVE_STORAGE_KEY_V7)).toBeNull();
    storage.full = false;
    expect(browser.flushSave()).toEqual({ ok: true });
    expect([...storage.values.keys()]).toEqual([SAVE_STORAGE_KEY_V7]);
    expect(repository(storage).loadSave()).toMatchObject({
      kind: "VALID",
      save: { stateHash: loaded.save.stateHash, savedAt: NOW },
    });
  });

  it("goes on with the match played last when an old tab saved after the move", () => {
    const later = JSON.parse(stored) as StoredSaveV7;
    later.savedAt = "2027-01-01T00:00:00.000Z";
    const current = JSON.parse(CURRENT) as StoredSaveV7;
    current.savedAt = NOW;
    const storage = new MemoryStorage([
      [SAVE_STORAGE_KEY_V7, JSON.stringify(current)],
      [LAST_RULESET_SAVE_STORAGE_KEY_V7, stored],
    ]);
    expect(repository(storage).loadSave()).toMatchObject({
      save: { savedAt: NOW },
    });
    storage.setItem(LAST_RULESET_SAVE_STORAGE_KEY_V7, JSON.stringify(later));
    expect(repository(storage).loadSave()).toMatchObject({
      save: { savedAt: later.savedAt },
    });
    storage.setItem(LAST_RULESET_SAVE_STORAGE_KEY_V7, "{ damaged");
    expect(repository(storage).loadSave()).toMatchObject({
      save: { savedAt: NOW },
    });
  });

  it("reports a newer game's save and touches nothing", () => {
    const newer = savedUnderV7(CURRENT, "pulp-wars-poc-7r99999");
    const storage = new MemoryStorage([
      [SAVE_STORAGE_KEY_V7, newer],
      [LAST_RULESET_SAVE_STORAGE_KEY_V7, stored],
    ]);
    expect(repository(storage).loadSave()).toMatchObject({
      kind: "INCOMPATIBLE",
      reason: "NEWER_GAME",
    });
    expect(storage.writes).toEqual([]);
    expect(storage.getItem(SAVE_STORAGE_KEY_V7)).toBe(newer);
    expect(storage.getItem(LAST_RULESET_SAVE_STORAGE_KEY_V7)).toBe(stored);
  });

  it("deletes the match under both keys", () => {
    const storage = new MemoryStorage([
      [SAVE_STORAGE_KEY_V7, CURRENT],
      [LAST_RULESET_SAVE_STORAGE_KEY_V7, stored],
      ["pulpWars.stars.v1", "stars"],
    ]);
    expect(repository(storage).deleteSave()).toEqual({ ok: true });
    expect([...storage.values.keys()]).toEqual(["pulpWars.stars.v1"]);
  });
});

describe("the words for a save that can't be loaded", () => {
  it("send the player to the update the platform has", () => {
    const lines = (android: boolean) =>
      saveRecoveryLinesV7(
        { kind: "INCOMPATIBLE", reason: "NEWER_GAME", diagnostic: "" },
        android,
      ).join(" ");
    expect(lines(true)).toContain("Update the app");
    expect(lines(false)).toContain("Reload the page");
  });
});

describe("everything else a player keeps", () => {
  it("is stored under keys that name no ruleset", () => {
    const keys = new Set<string>();
    const root = path.resolve(__dirname, "../../src");
    for (const entry of readdirSync(root, { recursive: true })) {
      const file = path.join(root, String(entry));
      if (!file.endsWith(".ts")) continue;
      for (const found of readFileSync(file, "utf8").matchAll(
        /["'`](pulpWars\.[^"'`]*)["'`]/g,
      ))
        if (found[1] !== undefined) keys.add(found[1]);
    }
    for (const known of [
      SAVE_STORAGE_KEY_V7,
      "pulpWars.stars.v1",
      "pulpWars.campaign.v2",
      "pulpWars.settings.v1",
      "pulpWars.audio.v1",
      "pulpWars.music.v1",
      "pulpWars.ruleset7.tutorial.v1",
    ])
      expect(keys).toContain(known);
    const formerSaves: readonly string[] = [
      ...OBSOLETE_SAVE_STORAGE_KEYS_V7,
      LAST_RULESET_SAVE_STORAGE_KEY_V7,
    ];
    // A `${…}` in a key could be the ruleset.
    expect(
      [...keys].filter(
        (key) => /7r\d|\$\{/.test(key) && !formerSaves.includes(key),
      ),
    ).toEqual([]);
  });
});
