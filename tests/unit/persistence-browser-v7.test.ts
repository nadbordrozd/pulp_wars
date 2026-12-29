import { describe, expect, it } from "vitest";
import {
  RULESET_7_ID,
  createPlayableGameV7,
  createReplayV7,
  type MatchSetupV7,
} from "../../src/engine/index";
import {
  BrowserPersistenceV7,
  LAST_RULESET_SAVE_STORAGE_KEY_V7,
  OBSOLETE_SAVE_STORAGE_KEYS_V7,
  RETIRED_RULESET_SAVE_STORAGE_KEYS_V7,
  SAVE_STORAGE_KEY_V7,
  createSaveEnvelopeV7,
  cleanupObsoleteRuleset7Saves,
  clearRetiredRulesetSavesV7,
  type PersistenceScheduler,
  type StorageAdapter,
} from "../../src/persistence/index";

const OLD_V7_KEY = "pulpWars.save.v7.current";
/** The autosave key Ruleset 6 and the legacy game shared; both are retired. */
const SAVE_STORAGE_KEY = RETIRED_RULESET_SAVE_STORAGE_KEYS_V7[0];

describe("Ruleset 7 browser persistence", () => {
  it("reads, writes, and deletes only the revision-10 key", () => {
    const oldV7 = "old-v7-bytes";
    const v6 = "v6-bytes";
    const storage = new MemoryStorage([
      [OLD_V7_KEY, oldV7],
      [SAVE_STORAGE_KEY, v6],
    ]);
    const repository = new BrowserPersistenceV7(storage, {
      now: () => "2026-09-08T12:00:00.000Z",
    });
    expect(repository.loadSave()).toEqual({ kind: "NONE" });
    const input = saveInput();
    repository.queueSave(input);
    expect(repository.flushSave()).toEqual({ ok: true });
    expect(storage.getItem(SAVE_STORAGE_KEY_V7)).not.toBeNull();
    expect(storage.getItem(OLD_V7_KEY)).toBe(oldV7);
    expect(storage.getItem(SAVE_STORAGE_KEY)).toBe(v6);

    expect(repository.deleteSave()).toEqual({ ok: true });
    expect(storage.getItem(SAVE_STORAGE_KEY_V7)).toBeNull();
    expect(storage.getItem(OLD_V7_KEY)).toBe(oldV7);
    expect(storage.getItem(SAVE_STORAGE_KEY)).toBe(v6);
  });

  it("removes exactly the obsolete v7 keys and preserves current, v6, settings, and unrelated data", () => {
    const preserved = [
      [SAVE_STORAGE_KEY_V7, "r15"],
      [SAVE_STORAGE_KEY, "v6"],
      ["pulpWars.settings.v1", "settings"],
      ["other", "unrelated"],
    ] as const;
    const storage = new MemoryStorage([
      ["pulpWars.save.v7.current", "r1"],
      ["pulpWars.save.v7r2.current", "r2"],
      ["pulpWars.save.v7r3.current", "r3"],
      ["pulpWars.save.v7r4.current", "r4"],
      ["pulpWars.save.v7r5.current", "r5"],
      ["pulpWars.save.v7r6.current", "r6"],
      ["pulpWars.save.v7r7.current", "r7"],
      ["pulpWars.save.v7r8.current", "r8"],
      ["pulpWars.save.v7r9.current", "r9"],
      ["pulpWars.save.v7r10.current", "r10"],
      ["pulpWars.save.v7r11.current", "r11"],
      ["pulpWars.save.v7r12.current", "r12"],
      ["pulpWars.save.v7r13.current", "r13"],
      ["pulpWars.save.v7r14.current", "r14"],
      ["pulpWars.save.v7r15.current", "r15"],
      ["pulpWars.save.v7r16.current", "r16"],
      ["pulpWars.save.v7r17.current", "r17"],
      ["pulpWars.save.v7r18.current", "r18"],
      ["pulpWars.save.v7r19.current", "r19"],
      ["pulpWars.save.v7r20.current", "r20"],
      ["pulpWars.save.v7r21.current", "r21"],
      ["pulpWars.save.v7r22.current", "r22"],
      ["pulpWars.save.v7r23.current", "r23"],
      ["pulpWars.save.v7r24.current", "r24"],
      ["pulpWars.save.v7r25.current", "r25"],
      ["pulpWars.save.v7r26.current", "r26"],
      ["pulpWars.save.v7r27.current", "r27"],
      ["pulpWars.save.v7r28.current", "r28"],
      ["pulpWars.save.v7r29.current", "r29"],
      ["pulpWars.save.v7r30.current", "r30"],
      ["pulpWars.save.v7r31.current", "r31"],
      ["pulpWars.save.v7r32.current", "r32"],
      ["pulpWars.save.v7r33.current", "r33"],
      ["pulpWars.save.v7r34.current", "r34"],
      ["pulpWars.save.v7r35.current", "r35"],
      ["pulpWars.save.v7r36.current", "r36"],
      ["pulpWars.save.v7r37.current", "r37"],
      ["pulpWars.save.v7r38.current", "r38"],
      ["pulpWars.save.v7r39.current", "r39"],
      ["pulpWars.save.v7r40.current", "r40"],
      ["pulpWars.save.v7r41.current", "r41"],
      ["pulpWars.save.v7r42.current", "r42"],
      ["pulpWars.save.v7r43.current", "r43"],
      ["pulpWars.save.v7r44.current", "r44"],
      ["pulpWars.save.v7r45.current", "r45"],
      ["pulpWars.save.v7r46.current", "r46"],
      ["pulpWars.save.v7r47.current", "r47"],
      ["pulpWars.save.v7r48.current", "r48"],
      ["pulpWars.save.v7r49.current", "r49"],
      ["pulpWars.save.v7r50.current", "r50"],
      ["pulpWars.save.v7r51.current", "r51"],
      ["pulpWars.save.v7r52.current", "r52"],
      ["pulpWars.save.v7r53.current", "r53"],
      ["pulpWars.save.v7r54.current", "r54"],
      ["pulpWars.save.v7r55.current", "r55"],
      ["pulpWars.save.v7r56.current", "r56"],
      ["pulpWars.save.v7r57.current", "r57"],
      ["pulpWars.save.v7r58.current", "r58"],
      ["pulpWars.save.v7r59.current", "r59"],
      ["pulpWars.save.v7r60.current", "r60"],
      ["pulpWars.save.v7r61.current", "r61"],
      ["pulpWars.save.v7r62.current", "r62"],
      ["pulpWars.save.v7r63.current", "r63"],
      ["pulpWars.save.v7r64.current", "r64"],
      ["pulpWars.save.v7r65.current", "r65"],
      ["pulpWars.save.v7r66.current", "r66"],
      ["pulpWars.save.v7r67.current", "r67"],
      ["pulpWars.save.v7r68.current", "r68"],
      ["pulpWars.save.v7r69.current", "r69"],
      ["pulpWars.save.v7r70.current", "r70"],
      ["pulpWars.save.v7r71.current", "r71"],
      ["pulpWars.save.v7r72.current", "r72"],
      ["pulpWars.save.v7r73.current", "r73"],
      ["pulpWars.save.v7r74.current", "r74"],
      ["pulpWars.save.v7r75.current", "r75"],
      ["pulpWars.save.v7r76.current", "r76"],
      ["pulpWars.save.v7r77.current", "r77"],
      ["pulpWars.save.v7r78.current", "r78"],
      ["pulpWars.save.v7r79.current", "r79"],
      ["pulpWars.save.v7r80.current", "r80"],
      ["pulpWars.save.v7r81.current", "r81"],
      ["pulpWars.save.v7r82.current", "r82"],
      ["pulpWars.save.v7r83.current", "r83"],
      ["pulpWars.save.v7r84.current", "r84"],
      ["pulpWars.save.v7r85.current", "r85"],
      ["pulpWars.save.v7r86.current", "r86"],
      ["pulpWars.save.v7r87.current", "r87"],
      ["pulpWars.save.v7r88.current", "r88"],
      ["pulpWars.save.v7r89.current", "r89"],
      ["pulpWars.save.v7r90.current", "r90"],
      ["pulpWars.save.v7r91.current", "r91"],
      ["pulpWars.save.v7r92.current", "r92"],
      ["pulpWars.save.v7r93.current", "r93"],
      ["pulpWars.save.v7r94.current", "r94"],
      ["pulpWars.save.v7r95.current", "r95"],
      ["pulpWars.save.v7r96.current", "r96"],
      ["pulpWars.save.v7r97.current", "r97"],
      ["pulpWars.save.v7r98.current", "r98"],
      ["pulpWars.save.v7r99.current", "r99"],
      ["pulpWars.save.v7r100.current", "r100"],
      ["pulpWars.save.v7r101.current", "r101"],
      ["pulpWars.save.v7r102.current", "r102"],
      ["pulpWars.save.v7r103.current", "r103"],
      ["pulpWars.save.v7r104.current", "r104"],
      ["pulpWars.save.v7r105.current", "r105"],
      ["pulpWars.save.v7r106.current", "r106"],
      ["pulpWars.save.v7r107.current", "r107"],
      ["pulpWars.save.v7r108.current", "r108"],
      ["pulpWars.save.v7r109.current", "r109"],
      ["pulpWars.save.v7r110.current", "r110"],
      ["pulpWars.save.v7r111.current", "r111"],
      ["pulpWars.save.v7r112.current", "r112"],
      ["pulpWars.save.v7r113.current", "r113"],
      ["pulpWars.save.v7r114.current", "r114"],
      ["pulpWars.save.v7r115.current", "r115"],
      ["pulpWars.save.v7r116.current", "r116"],
      ["pulpWars.save.v7r117.current", "r117"],
      ["pulpWars.save.v7r118.current", "r118"],
      ["pulpWars.save.v7r119.current", "r119"],
      ["pulpWars.save.v7r120.current", "r120"],
      ["pulpWars.save.v7r121.current", "r121"],
      ["pulpWars.save.v7r122.current", "r122"],
      ["pulpWars.save.v7r123.current", "r123"],
      ["pulpWars.save.v7r124.current", "r124"],
      ["pulpWars.save.v7r125.current", "r125"],
      ["pulpWars.save.v7r126.current", "r126"],
      ["pulpWars.save.v7r127.current", "r127"],
      ["pulpWars.save.v7r128.current", "r128"],
      ["pulpWars.save.v7r129.current", "r129"],
      ["pulpWars.save.v7r130.current", "r130"],
      ["pulpWars.save.v7r131.current", "r131"],
      ["pulpWars.save.v7r132.current", "r132"],
      ["pulpWars.save.v7r133.current", "r133"],
      ["pulpWars.save.v7r134.current", "r134"],
      ["pulpWars.save.v7r135.current", "r135"],
      ["pulpWars.save.v7r136.current", "r136"],
      ["pulpWars.save.v7r137.current", "r137"],
      ["pulpWars.save.v7r138.current", "r138"],
      ["pulpWars.save.v7r139.current", "r139"],
      ["pulpWars.save.v7r140.current", "r140"],
      ["pulpWars.save.v7r141.current", "r141"],
      ["pulpWars.save.v7r142.current", "r142"],
      ["pulpWars.save.v7r143.current", "r143"],
      ["pulpWars.save.v7r144.current", "r144"],
      ["pulpWars.save.v7r145.current", "r145"],
      ["pulpWars.save.v7r146.current", "r146"],
      ["pulpWars.save.v7r147.current", "r147"],
      ["pulpWars.save.v7r148.current", "r148"],
      ["pulpWars.save.v7r149.current", "r149"],
      ["pulpWars.save.v7r150.current", "r150"],
      ["pulpWars.save.v7r151.current", "r151"],
      ["pulpWars.save.v7r152.current", "r152"],
      ["pulpWars.save.v7r153.current", "r153"],
      ["pulpWars.save.v7r154.current", "r154"],
      ["pulpWars.save.v7r155.current", "r155"],
      ["pulpWars.save.v7r156.current", "r156"],
      ...preserved,
    ]);
    expect(OBSOLETE_SAVE_STORAGE_KEYS_V7).toEqual([
      "pulpWars.save.v7.current",
      "pulpWars.save.v7r2.current",
      "pulpWars.save.v7r3.current",
      "pulpWars.save.v7r4.current",
      "pulpWars.save.v7r5.current",
      "pulpWars.save.v7r6.current",
      "pulpWars.save.v7r7.current",
      "pulpWars.save.v7r8.current",
      "pulpWars.save.v7r9.current",
      "pulpWars.save.v7r10.current",
      "pulpWars.save.v7r11.current",
      "pulpWars.save.v7r12.current",
      "pulpWars.save.v7r13.current",
      "pulpWars.save.v7r14.current",
      "pulpWars.save.v7r15.current",
      "pulpWars.save.v7r16.current",
      "pulpWars.save.v7r17.current",
      "pulpWars.save.v7r18.current",
      "pulpWars.save.v7r19.current",
      "pulpWars.save.v7r20.current",
      "pulpWars.save.v7r21.current",
      "pulpWars.save.v7r22.current",
      "pulpWars.save.v7r23.current",
      "pulpWars.save.v7r24.current",
      "pulpWars.save.v7r25.current",
      "pulpWars.save.v7r26.current",
      "pulpWars.save.v7r27.current",
      "pulpWars.save.v7r28.current",
      "pulpWars.save.v7r29.current",
      "pulpWars.save.v7r30.current",
      "pulpWars.save.v7r31.current",
      "pulpWars.save.v7r32.current",
      "pulpWars.save.v7r33.current",
      "pulpWars.save.v7r34.current",
      "pulpWars.save.v7r35.current",
      "pulpWars.save.v7r36.current",
      "pulpWars.save.v7r37.current",
      "pulpWars.save.v7r38.current",
      "pulpWars.save.v7r39.current",
      "pulpWars.save.v7r40.current",
      "pulpWars.save.v7r41.current",
      "pulpWars.save.v7r42.current",
      "pulpWars.save.v7r43.current",
      "pulpWars.save.v7r44.current",
      "pulpWars.save.v7r45.current",
      "pulpWars.save.v7r46.current",
      "pulpWars.save.v7r47.current",
      "pulpWars.save.v7r48.current",
      "pulpWars.save.v7r49.current",
      "pulpWars.save.v7r50.current",
      "pulpWars.save.v7r51.current",
      "pulpWars.save.v7r52.current",
      "pulpWars.save.v7r53.current",
      "pulpWars.save.v7r54.current",
      "pulpWars.save.v7r55.current",
      "pulpWars.save.v7r56.current",
      "pulpWars.save.v7r57.current",
      "pulpWars.save.v7r58.current",
      "pulpWars.save.v7r59.current",
      "pulpWars.save.v7r60.current",
      "pulpWars.save.v7r61.current",
      "pulpWars.save.v7r62.current",
      "pulpWars.save.v7r63.current",
      "pulpWars.save.v7r64.current",
      "pulpWars.save.v7r65.current",
      "pulpWars.save.v7r66.current",
      "pulpWars.save.v7r67.current",
      "pulpWars.save.v7r68.current",
      "pulpWars.save.v7r69.current",
      "pulpWars.save.v7r70.current",
      "pulpWars.save.v7r71.current",
      "pulpWars.save.v7r72.current",
      "pulpWars.save.v7r73.current",
      "pulpWars.save.v7r74.current",
      "pulpWars.save.v7r75.current",
      "pulpWars.save.v7r76.current",
      "pulpWars.save.v7r77.current",
      "pulpWars.save.v7r78.current",
      "pulpWars.save.v7r79.current",
      "pulpWars.save.v7r80.current",
      "pulpWars.save.v7r81.current",
      "pulpWars.save.v7r82.current",
      "pulpWars.save.v7r83.current",
      "pulpWars.save.v7r84.current",
      "pulpWars.save.v7r85.current",
      "pulpWars.save.v7r86.current",
      "pulpWars.save.v7r87.current",
      "pulpWars.save.v7r88.current",
      "pulpWars.save.v7r89.current",
      "pulpWars.save.v7r90.current",
      "pulpWars.save.v7r91.current",
      "pulpWars.save.v7r92.current",
      "pulpWars.save.v7r93.current",
      "pulpWars.save.v7r94.current",
      "pulpWars.save.v7r95.current",
      "pulpWars.save.v7r96.current",
      "pulpWars.save.v7r97.current",
      "pulpWars.save.v7r98.current",
      "pulpWars.save.v7r99.current",
      "pulpWars.save.v7r100.current",
      "pulpWars.save.v7r101.current",
      "pulpWars.save.v7r102.current",
      "pulpWars.save.v7r103.current",
      "pulpWars.save.v7r104.current",
      "pulpWars.save.v7r105.current",
      "pulpWars.save.v7r106.current",
      "pulpWars.save.v7r107.current",
      "pulpWars.save.v7r108.current",
      "pulpWars.save.v7r109.current",
      "pulpWars.save.v7r110.current",
      "pulpWars.save.v7r111.current",
      "pulpWars.save.v7r112.current",
      "pulpWars.save.v7r113.current",
      "pulpWars.save.v7r114.current",
      "pulpWars.save.v7r115.current",
      "pulpWars.save.v7r116.current",
      "pulpWars.save.v7r117.current",
      "pulpWars.save.v7r118.current",
      "pulpWars.save.v7r119.current",
      "pulpWars.save.v7r120.current",
      "pulpWars.save.v7r121.current",
      "pulpWars.save.v7r122.current",
      "pulpWars.save.v7r123.current",
      "pulpWars.save.v7r124.current",
      "pulpWars.save.v7r125.current",
      "pulpWars.save.v7r126.current",
      "pulpWars.save.v7r127.current",
      "pulpWars.save.v7r128.current",
      "pulpWars.save.v7r129.current",
      "pulpWars.save.v7r130.current",
      "pulpWars.save.v7r131.current",
      "pulpWars.save.v7r132.current",
      "pulpWars.save.v7r133.current",
      "pulpWars.save.v7r134.current",
      "pulpWars.save.v7r135.current",
      "pulpWars.save.v7r136.current",
      "pulpWars.save.v7r137.current",
      "pulpWars.save.v7r138.current",
      "pulpWars.save.v7r139.current",
      "pulpWars.save.v7r140.current",
      "pulpWars.save.v7r141.current",
      "pulpWars.save.v7r142.current",
      "pulpWars.save.v7r143.current",
      "pulpWars.save.v7r144.current",
      "pulpWars.save.v7r145.current",
      "pulpWars.save.v7r146.current",
      "pulpWars.save.v7r147.current",
      "pulpWars.save.v7r148.current",
      "pulpWars.save.v7r149.current",
      "pulpWars.save.v7r150.current",
      "pulpWars.save.v7r151.current",
      "pulpWars.save.v7r152.current",
      "pulpWars.save.v7r153.current",
      "pulpWars.save.v7r154.current",
      "pulpWars.save.v7r155.current",
      "pulpWars.save.v7r156.current",
    ]);
    expect(cleanupObsoleteRuleset7Saves(storage)).toEqual({
      removedKeys: OBSOLETE_SAVE_STORAGE_KEYS_V7,
      removedCount: 156,
      warning: null,
    });
    for (const [key, value] of preserved)
      expect(storage.getItem(key)).toBe(value);
    expect(cleanupObsoleteRuleset7Saves(storage)).toEqual({
      removedKeys: [],
      removedCount: 0,
      warning: null,
    });
  });

  it("clears a retired prototype's saved game quietly and touches nothing else (pulp_wars-lky5)", () => {
    expect(RETIRED_RULESET_SAVE_STORAGE_KEYS_V7).toEqual([
      "pulpWars.save.current",
    ]);
    const storage = new MemoryStorage([
      [SAVE_STORAGE_KEY, "a Ruleset 6 or legacy save"],
      [SAVE_STORAGE_KEY_V7, "current"],
      [OLD_V7_KEY, "old v7"],
      ["pulpWars.settings.v1", "settings"],
      ["other", "unrelated"],
    ]);
    expect(clearRetiredRulesetSavesV7(storage)).toBeUndefined();
    expect([...storage.values.keys()]).toEqual([
      SAVE_STORAGE_KEY_V7,
      OLD_V7_KEY,
      "pulpWars.settings.v1",
      "other",
    ]);
    // Only the retired key is looked at.
    expect(storage.readKeys).toEqual([SAVE_STORAGE_KEY]);
    // Nothing stored, no storage, a storage that refuses: all quiet.
    expect(() => clearRetiredRulesetSavesV7(storage)).not.toThrow();
    expect(() => clearRetiredRulesetSavesV7(null)).not.toThrow();
    expect(() =>
      clearRetiredRulesetSavesV7(new ThrowingStorage("read")),
    ).not.toThrow();
    const refused = new SelectiveFailureStorage(
      new Map([[SAVE_STORAGE_KEY, "kept by a refusing storage"]]),
      new Set(),
      new Set([SAVE_STORAGE_KEY]),
    );
    expect(() => clearRetiredRulesetSavesV7(refused)).not.toThrow();
    expect(refused.values.has(SAVE_STORAGE_KEY)).toBe(true);
  });

  it("reports partial read/remove failures without claiming false success", () => {
    const readFailure = new SelectiveFailureStorage(
      new Map([
        ["pulpWars.save.v7.current", "r1"],
        ["pulpWars.save.v7r2.current", "r2"],
      ]),
      new Set(["pulpWars.save.v7.current"]),
      new Set(),
    );
    expect(cleanupObsoleteRuleset7Saves(readFailure)).toMatchObject({
      removedKeys: ["pulpWars.save.v7r2.current"],
      removedCount: 1,
      warning: expect.stringContaining("cleanup was incomplete"),
    });
    expect(readFailure.values.has("pulpWars.save.v7.current")).toBe(true);
    expect(readFailure.values.has("pulpWars.save.v7r2.current")).toBe(false);

    const removeFailure = new SelectiveFailureStorage(
      new Map([
        ["pulpWars.save.v7.current", "r1"],
        ["pulpWars.save.v7r2.current", "r2"],
      ]),
      new Set(),
      new Set(["pulpWars.save.v7r2.current"]),
    );
    expect(cleanupObsoleteRuleset7Saves(removeFailure)).toMatchObject({
      removedKeys: ["pulpWars.save.v7.current"],
      removedCount: 1,
      warning: expect.stringContaining("cleanup was incomplete"),
    });
    expect(removeFailure.values.has("pulpWars.save.v7.current")).toBe(false);
    expect(removeFailure.values.has("pulpWars.save.v7r2.current")).toBe(true);
  });

  it("preserves incompatible r1 bytes and never consults the old development key", () => {
    const input = saveInput();
    const current = createSaveEnvelopeV7(input, "2026-09-08T12:00:00.000Z");
    const r1 = JSON.stringify({
      ...current,
      rulesetId: "pulp-wars-poc-7",
      setup: { ...current.setup, rulesetId: "pulp-wars-poc-7" },
    });
    const storage = new MemoryStorage([
      [SAVE_STORAGE_KEY_V7, r1],
      [OLD_V7_KEY, "unparsed old development bytes"],
      [SAVE_STORAGE_KEY, "untouched v6 bytes"],
    ]);
    const repository = new BrowserPersistenceV7(storage);
    expect(repository.loadSave()).toMatchObject({ kind: "INCOMPATIBLE" });
    expect(storage.readKeys).toEqual([
      SAVE_STORAGE_KEY_V7,
      LAST_RULESET_SAVE_STORAGE_KEY_V7,
    ]);
    expect(storage.getItem(SAVE_STORAGE_KEY_V7)).toBe(r1);
    expect(storage.getItem(OLD_V7_KEY)).toBe("unparsed old development bytes");
    expect(storage.getItem(SAVE_STORAGE_KEY)).toBe("untouched v6 bytes");
  });

  it("coalesces writes and cancels a stale scheduled callback", () => {
    const storage = new MemoryStorage();
    const scheduled = scheduledTasks();
    const repository = new BrowserPersistenceV7(storage, {
      now: () => "2026-09-08T12:00:00.000Z",
      schedule: scheduled.schedule,
    });
    repository.queueSave(saveInput());
    repository.queueSave(saveInput());
    expect(scheduled.active()).toHaveLength(1);
    repository.discardPendingSave();
    expect(scheduled.active()).toHaveLength(0);
    scheduled.runAllIncludingCancelled();
    expect(storage.getItem(SAVE_STORAGE_KEY_V7)).toBeNull();
  });

  it("surfaces storage failures without throwing", () => {
    const readFailure = new BrowserPersistenceV7(new ThrowingStorage("read"));
    expect(readFailure.loadSave()).toMatchObject({ kind: "STORAGE_ERROR" });

    const writeFailure = new BrowserPersistenceV7(
      new ThrowingStorage("write"),
      { now: () => "2026-09-08T12:00:00.000Z" },
    );
    writeFailure.queueSave(saveInput());
    expect(writeFailure.flushSave()).toMatchObject({ ok: false });

    const deleteFailure = new BrowserPersistenceV7(
      new ThrowingStorage("delete"),
    );
    expect(deleteFailure.deleteSave()).toMatchObject({ ok: false });
  });
});

function setup(): MatchSetupV7 {
  return {
    rulesetId: RULESET_7_ID,
    seed: 42,
    width: 11,
    height: 11,
    aiCount: 1,
    aiDifficulty: "NORMAL",
    aiMode: "RIVAL",
    humanColor: "CORAL",
    factions: ["ORIGINAL", "ORIGINAL"],
    // pulp_wars-w5j.1: a Human mirror through the test only option.
    allowDuplicateFactions: true,
    mapType: "DRY_LAND",
    mapGenerationRevision: "REGIONAL_BIOMES_NAVAL_V4",
    curiosities: false,
  };
}

function saveInput() {
  const matchSetup = setup();
  const created = createPlayableGameV7(matchSetup);
  if (!created.ok) throw new Error(created.error.code);
  return { state: created.state, replay: createReplayV7(matchSetup) };
}

class MemoryStorage implements StorageAdapter {
  readonly values: Map<string, string>;
  readonly readKeys: string[] = [];

  constructor(entries: readonly (readonly [string, string])[] = []) {
    this.values = new Map(entries);
  }

  getItem(key: string): string | null {
    this.readKeys.push(key);
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

class ThrowingStorage implements StorageAdapter {
  constructor(readonly operation: "read" | "write" | "delete") {}

  getItem(): string | null {
    if (this.operation === "read") throw new Error("read unavailable");
    return null;
  }

  setItem(): void {
    if (this.operation === "write") throw new Error("write unavailable");
  }

  removeItem(): void {
    if (this.operation === "delete") throw new Error("delete unavailable");
  }
}

class SelectiveFailureStorage implements StorageAdapter {
  constructor(
    readonly values: Map<string, string>,
    readonly readFailures: ReadonlySet<string>,
    readonly removeFailures: ReadonlySet<string>,
  ) {}
  getItem(key: string): string | null {
    if (this.readFailures.has(key)) throw new Error("read unavailable");
    return this.values.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }
  removeItem(key: string): void {
    if (this.removeFailures.has(key)) throw new Error("remove unavailable");
    this.values.delete(key);
  }
}

function scheduledTasks(): {
  readonly schedule: PersistenceScheduler;
  active(): readonly (() => void)[];
  runAllIncludingCancelled(): void;
} {
  const entries: { readonly task: () => void; cancelled: boolean }[] = [];
  return {
    schedule(task) {
      const entry = { task, cancelled: false };
      entries.push(entry);
      return () => {
        entry.cancelled = true;
      };
    },
    active: () =>
      entries.filter((entry) => !entry.cancelled).map((entry) => entry.task),
    runAllIncludingCancelled: () => {
      for (const entry of entries) entry.task();
    },
  };
}
