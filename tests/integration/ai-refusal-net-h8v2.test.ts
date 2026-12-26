import { afterEach, describe, expect, it, vi } from "vitest";
import {
  Ruleset7BrowserController,
  type Ruleset7PolicyWork,
} from "../../src/app/index";
import {
  RULESET_7_ID,
  queryPlayerCommandsV7,
  type CommandV7,
  type MatchSetupV7,
  type PlayerViewV7,
} from "../../src/engine/index";
import type * as ReducerModule from "../../src/engine/v7/reducer";
import { decisionV7 } from "./ruleset7-browser-controller.shared";

/**
 * The AI's safety net (`pulp_wars-h8v2`): offered means accepted, but should
 * the reducer refuse an AI command all the same, the seat takes its next
 * choice, at worst End Turn, and the match goes on. The reducer here refuses
 * the kinds in `refused` as if its result broke a state invariant; the
 * policy is a stub, so no match is played.
 */
const refused = vi.hoisted(() => new Set<string>());

vi.mock("../../src/engine/v7/reducer", async (importOriginal) => {
  const original = await importOriginal<typeof ReducerModule>();
  return {
    ...original,
    applyCommandV7: (
      ...input: Parameters<typeof original.applyCommandV7>
    ): ReturnType<typeof original.applyCommandV7> =>
      refused.has(input[2].kind)
        ? {
            accepted: false,
            state: input[0],
            events: [],
            error: { code: "INVALID_STATE", params: {} },
          }
        : original.applyCommandV7(...input),
  };
});

const live: Ruleset7BrowserController[] = [];

afterEach(() => {
  refused.clear();
  for (const controller of live.splice(0)) controller.destroy();
});

/** A decision that would Wait with a unit, then research, then end the turn. */
function work(view: PlayerViewV7): Ruleset7PolicyWork {
  const offered = queryPlayerCommandsV7(view);
  const choices = (["WAIT", "RESEARCH", "END_TURN"] as const).flatMap(
    (kind) => offered.find((command) => command.kind === kind) ?? [],
  );
  const first = decisionV7(choices[0] as CommandV7);
  return {
    runSlice: () => ({
      ...first,
      candidates: choices.flatMap((command) => decisionV7(command).candidates),
    }),
  };
}

/** Launched with the AI seat to move (seed 2), its turn run. */
async function aiTurn() {
  const controller = new Ruleset7BrowserController({
    createAiPolicyWork: work,
    diagnosticNow: () => "2026-12-26T00:00:00.000Z",
  });
  live.push(controller);
  const launched = await controller.launch(SETUP);
  if (!launched.ok) throw new Error(launched.diagnostic);
  const progress = await controller.progressAiTurns();
  const bundle = controller.exportDebugBundle({
    acknowledgeHiddenInformation: true,
  });
  if (!bundle.ok) throw new Error(bundle.reason);
  return { controller, progress, payload: bundle.bundle.payload };
}

const SETUP: MatchSetupV7 = {
  rulesetId: RULESET_7_ID,
  seed: 2,
  width: 11,
  height: 11,
  aiCount: 1,
  aiDifficulty: "NORMAL",
  aiMode: "RIVAL",
  humanColor: "CORAL",
  factions: ["ORIGINAL", "UNDEAD"],
  mapType: "DRY_LAND",
  mapGenerationRevision: "REGIONAL_BIOMES_NAVAL_V4",
  curiosities: false,
};

describe("an AI command the reducer refuses", () => {
  it("is dropped for the turn and recorded, and the seat takes its next choice", async () => {
    refused.add("WAIT");
    const { controller, progress, payload } = await aiTurn();
    expect(progress.ok).toBe(true);
    expect(controller.snapshot()).toMatchObject({
      phase: "ACTIVE",
      diagnostic: null,
    });
    const played = payload.reproduction.replay.commands.map(({ kind }) => kind);
    expect(played).not.toContain("WAIT");
    expect(played.at(-1)).toBe("END_TURN");
    // Every refused Wait once, with where to find it; nothing else.
    expect(payload.aiRefusals.length).toBeGreaterThan(0);
    expect(payload.aiRefusals[0]).toMatchObject({
      round: 1,
      commandIndex: 0,
      playerId: 2,
      command: { kind: "WAIT" },
      code: "INVALID_STATE",
    });
    const keys = payload.aiRefusals.map(({ command }) =>
      JSON.stringify(command),
    );
    expect(new Set(keys).size).toBe(keys.length);
    // It names a unit the player may not see: the safe log leaves it out.
    expect(controller.exportSafeLog()?.source).not.toContain("aiRefusals");
  });

  it("falls back to End Turn when nothing else is left", async () => {
    refused.add("WAIT").add("RESEARCH");
    const { progress, payload } = await aiTurn();
    expect(progress.ok).toBe(true);
    expect(
      payload.reproduction.replay.commands.map(({ kind }) => kind),
    ).toEqual(["END_TURN"]);
  });

  it("still fails the match when it is the End Turn", async () => {
    refused.add("END_TURN");
    const { controller, progress, payload } = await aiTurn();
    expect(progress).toMatchObject({
      ok: false,
      diagnostic: "Normal AI command rejected: INVALID_STATE.",
    });
    expect(controller.snapshot().phase).toBe("ERROR");
    expect(payload.aiRefusals.at(-1)?.command.kind).toBe("END_TURN");
  });
});
