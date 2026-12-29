// Every ruleset change says what becomes of the matches in progress
// (`pulp_wars-ckkt.2`, docs/architecture/SAVES.md). This is the test a
// ruleset bump meets first; it stands alone so that nothing hides its words.
import { describe, expect, it } from "vitest";
import {
  PRIOR_RULESET_7_IDS,
  RULESET_7_ID,
  canonicalHash,
  missionDefinitionV7,
} from "../../src/engine/index";
import {
  FIRST_CARRIED_RULESET_V7,
  LAST_RULESET_SAVE_STORAGE_KEY_V7,
  OBSOLETE_SAVE_STORAGE_KEYS_V7,
  RULESET_STEPS_V7,
  SAVE_STORAGE_KEY_V7,
  parseSaveV7,
  serializeSaveV7,
} from "../../src/persistence/index";
import {
  STORED_SAVES_V7,
  playedOn,
  storedSaveV7,
  type StoredSaveV7,
} from "../fixtures/v7-older-save";

describe("the steps from ruleset to ruleset", () => {
  it("has a step for every ruleset change since saves are carried over", () => {
    const ids: readonly string[] = [...PRIOR_RULESET_7_IDS, RULESET_7_ID];
    const first = ids.indexOf(FIRST_CARRIED_RULESET_V7);
    expect(first).toBeGreaterThanOrEqual(0);
    const carriedIds = ids.slice(first);
    const wanted = carriedIds
      .slice(1)
      .map((to, index) => `${carriedIds[index]} -> ${to}`);
    const present = RULESET_STEPS_V7.map(
      (step) => `${step.from} -> ${step.to}`,
    );
    const missing = wanted.filter((step) => !present.includes(step));
    expect(
      missing,
      `RULESET_7_ID was raised without saying what becomes of the matches players are in the middle of. Add one entry at the end of RULESET_STEPS_V7 in src/persistence/ruleset-steps-v7.ts for: ${missing.join(", ")}. If every stored state is still legal as it is (only numbers of the rules changed), that is { from, to, change: "STATE_UNCHANGED" }. If a field, a kind or a unit's maximum HP changed, use "STATE_CHANGED" with a migrate function. See docs/architecture/SAVES.md, "When the ruleset id goes up".`,
    ).toEqual([]);
    expect(present).toEqual(wanted);
  });

  it("keeps the first carried ruleset and the last ruleset's key as they were", () => {
    // Written so that a search and replace of the id in a bump misses them.
    const last = ["7r", 157].join("");
    expect(FIRST_CARRIED_RULESET_V7).toBe(`pulp-wars-poc-${last}`);
    expect(LAST_RULESET_SAVE_STORAGE_KEY_V7).toBe(
      `pulpWars.save.v${last}.current`,
    );
    expect(SAVE_STORAGE_KEY_V7).not.toMatch(/7r\d/);
    expect(OBSOLETE_SAVE_STORAGE_KEYS_V7 as readonly string[]).not.toContain(
      LAST_RULESET_SAVE_STORAGE_KEY_V7,
    );
    expect(OBSOLETE_SAVE_STORAGE_KEYS_V7 as readonly string[]).not.toContain(
      SAVE_STORAGE_KEY_V7,
    );
  });

  it.each(STORED_SAVES_V7)("opens %s and lets the match go on", (name) => {
    const source = storedSaveV7(name);
    const stored = JSON.parse(source) as StoredSaveV7;
    const writtenBy = /^(7r\d+)-/.exec(name)?.[1];
    expect(
      stored.rulesetId,
      "tests/fixtures/saves is never changed by a ruleset bump",
    ).toBe(`pulp-wars-poc-${writtenBy}`);
    expect(canonicalHash(stored.state)).toBe(stored.stateHash);

    const loaded = parseSaveV7(source, { replay: "DEFER" });
    const mission = stored.setup.mission as
      { readonly id: string; readonly revision: number } | undefined;
    if (mission !== undefined && missionDefinitionV7(mission) === null) {
      // The mission itself was revised since: refused as ever.
      expect(loaded).toMatchObject({ reason: "MISSION_CHANGED" });
      return;
    }
    if (loaded.kind !== "VALID")
      throw new Error(
        `The step from this ruleset does not fit a real save: ${loaded.diagnostic}`,
      );
    expect(loaded.save.commandIndex).toBe(stored.commandIndex);
    expect(loaded.save.state.board).toEqual(stored.state.board);
    expect(loaded.save.savedAt).toBe(stored.savedAt);
    const next = playedOn(loaded.save, 1);
    expect(next.commandIndex).toBe(stored.commandIndex + 1);
    expect(parseSaveV7(serializeSaveV7(next), { replay: "DEFER" })).toEqual({
      kind: "VALID",
      save: next,
    });
  });
});
