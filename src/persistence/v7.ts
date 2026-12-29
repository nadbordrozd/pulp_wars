import {
  PRIOR_RULESET_7_IDS,
  RULESET_7_ID,
  SAVE_STORAGE_KEY_V7,
  cachedAcceptedReplayStateHashV7,
  canonicalHash,
  canonicalJson,
  hasExactKeysV7,
  isDenseArrayV7,
  missionByIdV7,
  parseCommandV7,
  parseGameStateV7,
  parseMatchSetupV7,
  parseReplayFileV7,
  parseRulesetChangesV7,
  replayStartIndexV7,
  runReplayV7,
  validateMatchSetupV7,
  type CommandV7,
  type GameStateV7,
  type MatchSetupV7,
  type RandomStateV7,
  type ReplayFileV7,
  type ReplayStartV7,
} from "../engine/index";
import {
  RULESET_STEPS_V7,
  rulesetRouteV7,
  type RulesetStepV7,
  type SavedStateV7,
} from "./ruleset-steps-v7";

export { SAVE_STORAGE_KEY_V7 };
export const MAX_SAVE_BYTES_V7 = 1_572_864;
/**
 * The diagnostic of a mission save whose `(id, revision)` is no longer
 * registered (docs/product/CAMPAIGN.md section 2.4); the save-recovery
 * screen shows it with the usual Delete action.
 */
export const STALE_MISSION_DIAGNOSTIC_V7 =
  "This mission was updated since the game was saved. Start it again from the campaign.";
/**
 * The diagnostic of a mission save whose mission is no longer in the game
 * at any revision (the retired prologue's `FRONTIER_*`, `pulp_wars-hmyk.22`).
 */
export const REMOVED_MISSION_DIAGNOSTIC_V7 =
  "This mission is no longer in the game. Delete the save and pick a campaign.";

export interface SaveEnvelopeV7 {
  readonly format: "pulp-wars-save";
  readonly version: 7;
  readonly rulesetId: typeof RULESET_7_ID;
  readonly setup: MatchSetupV7;
  readonly state: GameStateV7;
  readonly randomState: RandomStateV7;
  /**
   * Only in a match that crossed a ruleset change (`pulp_wars-ckkt.2`): the
   * board `acceptedCommands` begin at, instead of the setup's first one.
   */
  readonly start?: ReplayStartV7;
  readonly acceptedCommands: readonly CommandV7[];
  readonly commandIndex: number;
  readonly stateHash: string;
  readonly savedAt: string;
}
export interface SaveInputV7 {
  readonly state: GameStateV7;
  readonly replay: ReplayFileV7;
}
/**
 * Why a save that is not damaged cannot go on: it is of rules that no step
 * leads on from, of a newer game than this one, or of a mission that changed.
 */
export type SaveRefusalV7 = "OLDER_RULES" | "NEWER_GAME" | "MISSION_CHANGED";
export type SaveLoadResultV7 =
  | { readonly kind: "VALID"; readonly save: SaveEnvelopeV7 }
  | {
      readonly kind: "CORRUPT" | "INCOMPATIBLE";
      readonly diagnostic: string;
      readonly reason?: SaveRefusalV7;
    };

export function createSaveEnvelopeV7(
  input: SaveInputV7,
  savedAt: string,
): SaveEnvelopeV7 {
  const stateInput = input.state;
  const replayInput = input.replay;
  const cachedStateHash = cachedAcceptedReplayStateHashV7(
    replayInput,
    stateInput,
  );
  const state =
    cachedStateHash === null ? parseGameStateV7(stateInput) : stateInput;
  const parsedReplay =
    cachedStateHash === null ? parseReplayFileV7(replayInput) : null;
  const replay =
    cachedStateHash === null
      ? parsedReplay?.kind === "VALID"
        ? parsedReplay.replay
        : null
      : replayInput;
  if (
    state === null ||
    replay === null ||
    replayStartIndexV7(replay) + replay.commands.length !==
      state.commandIndex ||
    canonicalJson(replay.setup) !== canonicalJson(state.setup) ||
    !iso(savedAt)
  )
    throw new RangeError("Invalid ruleset-7 save input");
  return {
    format: "pulp-wars-save",
    version: 7,
    rulesetId: RULESET_7_ID,
    setup: state.setup,
    state,
    randomState: state.random,
    ...(replay.start === undefined ? {} : { start: replay.start }),
    acceptedCommands: [...replay.commands],
    commandIndex: state.commandIndex,
    stateHash: cachedStateHash ?? canonicalHash(state),
    savedAt,
  };
}

const startTextV7 = new WeakMap<ReplayStartV7, string>();

/**
 * The text the browser stores: `JSON.stringify(save)`, but a `start`, which
 * never changes while a match is played, is written out only once.
 */
export function serializeSaveV7(save: SaveEnvelopeV7): string {
  const { start, ...rest } = save;
  if (start === undefined) return JSON.stringify(save);
  let text = startTextV7.get(start);
  if (text === undefined) {
    text = JSON.stringify(start);
    startTextV7.set(start, text);
  }
  return `${JSON.stringify(rest).slice(0, -1)},"start":${text}}`;
}

/**
 * How `parseSaveV7` treats the command log (bead `pulp_wars-2yc.95`):
 *
 * - `VERIFY` (the default; every tool, test and headless reader): the log is
 *   replayed from the setup and must rebuild exactly the stored state.
 * - `DEFER` (the browser's resume): the log is parsed but not replayed. The
 *   stored state still passes the full state schema and its invariants, the
 *   hash, the setup and PRNG checks; the caller checks the history
 *   afterwards with `verifySaveReplayV7`, off the main thread. Replaying a
 *   long game took 1 to 25 s on a desktop (more on a phone), all of it
 *   before the first frame.
 */
export type SaveReplayCheckV7 = "VERIFY" | "DEFER";

export interface ParseSaveOptionsV7 {
  readonly replay?: SaveReplayCheckV7;
  /** The steps between rulesets; the game's own unless a test says so. */
  readonly steps?: readonly RulesetStepV7[];
}

export type SaveReplayVerificationV7 =
  { readonly ok: true } | { readonly ok: false; readonly diagnostic: string };

/**
 * Pure v7 loader; it touches no storage. A save of an earlier ruleset comes
 * back as a save of this one when the steps lead here and its state then
 * passes the same full check as any other
 * ({@link RULESET_STEPS_V7}, docs/architecture/SAVES.md).
 */
export function parseSaveV7(
  source: string,
  options: ParseSaveOptionsV7 = {},
): SaveLoadResultV7 {
  if (new TextEncoder().encode(source).byteLength > MAX_SAVE_BYTES_V7)
    return corrupt("Saved match exceeds the size limit.");
  let input: unknown;
  try {
    input = JSON.parse(source) as unknown;
  } catch {
    return corrupt("Saved match is not valid JSON.");
  }
  if (!record(input)) return corrupt("Saved match envelope is invalid.");
  if (input.format === "pulp-wars-save" && isPreV7(input.version))
    return {
      kind: "INCOMPATIBLE",
      diagnostic: `This ruleset-${String(input.version)} saved match is incompatible with ruleset 7 and was preserved unchanged.`,
    };
  if (
    input.format === "pulp-wars-save" &&
    typeof input.version === "number" &&
    input.version > 7
  )
    return newerGame(`save version ${input.version}`);
  if (input.format !== "pulp-wars-save" || input.version !== 7)
    return {
      kind: "INCOMPATIBLE",
      diagnostic: "This saved match uses an unsupported format or version.",
    };
  if (input.rulesetId !== RULESET_7_ID)
    return carryOver(input, options.steps ?? RULESET_STEPS_V7);
  if (!hasSaveKeys(input)) return corrupt("Saved match fields are invalid.");
  const refusedMission = missionRefusal(input.setup);
  if (refusedMission !== null) return refusedMission;
  const setup = parseMatchSetupV7(input.setup);
  const state = parseGameStateV7(input.state);
  const commands = parseCommands(input.acceptedCommands);
  if (
    setup === null ||
    state === null ||
    commands === null ||
    !Number.isSafeInteger(input.commandIndex) ||
    (input.commandIndex as number) < 0 ||
    input.commandIndex !== state.commandIndex ||
    typeof input.stateHash !== "string" ||
    !/^[0-9a-f]{64}$/.test(input.stateHash) ||
    typeof input.savedAt !== "string" ||
    !iso(input.savedAt) ||
    canonicalJson(setup) !== canonicalJson(state.setup) ||
    safeCanonical(input.randomState) !== canonicalJson(state.random) ||
    input.stateHash !== canonicalHash(state)
  )
    return corrupt(
      "Saved match schema or deterministic integrity validation failed.",
    );
  const replay = {
    format: "pulp-wars-replay",
    version: 7,
    setup,
    ...(input.start === undefined ? {} : { start: input.start }),
    commands,
    checkpoints: [{ index: input.commandIndex, stateHash: input.stateHash }],
  } as const;
  const parsedReplay = parseReplayFileV7(replay);
  if (
    parsedReplay.kind !== "VALID" ||
    replayStartIndexV7(parsedReplay.replay) + commands.length !==
      state.commandIndex
  )
    return corrupt("Saved command log is invalid.");
  const { start } = parsedReplay.replay;
  const save: SaveEnvelopeV7 = {
    format: "pulp-wars-save",
    version: 7,
    rulesetId: RULESET_7_ID,
    setup,
    state,
    randomState: state.random,
    ...(start === undefined ? {} : { start }),
    acceptedCommands: commands,
    commandIndex: state.commandIndex,
    // Equal to canonicalHash(state): checked above.
    stateHash: input.stateHash,
    savedAt: input.savedAt,
  };
  if ((options.replay ?? "VERIFY") === "VERIFY") {
    const verified = verifySaveReplayV7(save);
    if (!verified.ok) return corrupt(verified.diagnostic);
  }
  return { kind: "VALID", save };
}

/**
 * Replays a parsed save's command log from its setup and checks that it
 * rebuilds exactly the stored state (the log's last checkpoint is the
 * stored state hash). `parseSaveV7` runs it unless told to `DEFER`; the
 * browser runs it in a worker after a resume (`src/app/save-history-v7.ts`).
 */
export function verifySaveReplayV7(
  save: SaveEnvelopeV7,
): SaveReplayVerificationV7 {
  let reconstructed: ReturnType<typeof runReplayV7>;
  try {
    reconstructed = runReplayV7({
      format: "pulp-wars-replay",
      version: 7,
      setup: save.setup,
      ...(save.start === undefined ? {} : { start: save.start }),
      commands: save.acceptedCommands,
      checkpoints: [{ index: save.commandIndex, stateHash: save.stateHash }],
    });
  } catch {
    return { ok: false, diagnostic: "Saved command replay validation failed." };
  }
  if (canonicalJson(reconstructed.state) !== canonicalJson(save.state))
    return {
      ok: false,
      diagnostic: "Saved state does not match replay reconstruction.",
    };
  return { ok: true };
}

const SAVE_KEYS = [
  "acceptedCommands",
  "commandIndex",
  "format",
  "randomState",
  "rulesetId",
  "savedAt",
  "setup",
  "state",
  "stateHash",
  "version",
] as const;

function hasSaveKeys(input: Record<string, unknown>): boolean {
  return hasExactKeysV7(
    input,
    Object.hasOwn(input, "start") ? [...SAVE_KEYS, "start"] : SAVE_KEYS,
  );
}

/**
 * docs/product/CAMPAIGN.md section 2.4: a mission save whose mission was
 * revised (or removed) since it was saved is incompatible, not corrupt.
 */
function missionRefusal(setup: unknown): SaveLoadResultV7 | null {
  const check = validateMatchSetupV7(setup);
  if (check.ok || check.error.code !== "UNKNOWN_MISSION") return null;
  return {
    kind: "INCOMPATIBLE",
    reason: "MISSION_CHANGED",
    diagnostic:
      missionByIdV7(check.error.params.id) === null
        ? REMOVED_MISSION_DIAGNOSTIC_V7
        : STALE_MISSION_DIAGNOSTIC_V7,
  };
}

/**
 * A save of another ruleset (`pulp_wars-ckkt.2`). What is carried over is
 * the board, not the commands: replayed under changed rules they lead
 * elsewhere. The save is checked against its own hash as it was written,
 * its state goes through the steps, and the result has to pass
 * `parseGameStateV7` like any state. The match then has a new `start`.
 */
function carryOver(
  input: Record<string, unknown>,
  steps: readonly RulesetStepV7[],
): SaveLoadResultV7 {
  const from = input.rulesetId;
  if (typeof from !== "string") return corrupt("Saved match has no ruleset.");
  const route = rulesetRouteV7(from, RULESET_7_ID, steps);
  if (route === null) {
    const revision = revisionOf(from);
    if (revision !== null && revision > (revisionOf(RULESET_7_ID) ?? 0))
      return newerGame(from);
    return (PRIOR_RULESET_7_IDS as readonly string[]).includes(from)
      ? olderRules(from)
      : {
          kind: "INCOMPATIBLE",
          diagnostic: "Saved match rules are incompatible.",
        };
  }
  const { state: stored, start, commandIndex } = input;
  const earlier = record(start) ? start.rulesetChanges : undefined;
  const changes = parseRulesetChangesV7([
    ...(Array.isArray(earlier) ? (earlier as unknown[]) : []),
    { fromRulesetId: from, toRulesetId: RULESET_7_ID, commandIndex },
  ]);
  if (
    !hasSaveKeys(input) ||
    !record(stored) ||
    !record(stored.setup) ||
    stored.rulesetId !== from ||
    stored.commandIndex !== commandIndex ||
    !isDenseArrayV7(input.acceptedCommands) ||
    (start !== undefined && parseRulesetChangesV7(earlier) === null) ||
    changes === null ||
    typeof input.savedAt !== "string" ||
    !iso(input.savedAt) ||
    !sameCanonical(input.setup, stored.setup) ||
    !sameCanonical(input.randomState, stored.random) ||
    typeof input.stateHash !== "string" ||
    input.stateHash !== safeHash(stored)
  )
    return corrupt(
      "Saved match schema or deterministic integrity validation failed.",
    );
  let moved: SavedStateV7 = stored;
  for (const step of route) {
    if (step.change === "INCOMPATIBLE") return olderRules(from);
    if (step.change === "STATE_CHANGED")
      try {
        moved = step.migrate(moved);
      } catch (error) {
        return olderRules(
          from,
          `the step to ${step.to} failed: ${error instanceof Error ? error.message : String(error)}`,
        );
      }
    if (!record(moved) || !record(moved.setup))
      return olderRules(from, `the step to ${step.to} gave no state`);
    moved.rulesetId = step.to;
    moved.setup.rulesetId = step.to;
  }
  const refusedMission = missionRefusal(moved.setup);
  if (refusedMission !== null) return refusedMission;
  const state = parseGameStateV7(moved);
  if (state === null || state.commandIndex !== commandIndex)
    return olderRules(from, "its board is not a legal one under these rules");
  return {
    kind: "VALID",
    save: {
      format: "pulp-wars-save",
      version: 7,
      rulesetId: RULESET_7_ID,
      setup: state.setup,
      state,
      randomState: state.random,
      start: { state, rulesetChanges: changes },
      acceptedCommands: [],
      commandIndex: state.commandIndex,
      stateHash: canonicalHash(state),
      savedAt: input.savedAt,
    },
  };
}

function revisionOf(rulesetId: string): number | null {
  const found = /^pulp-wars-poc-7r(\d+)$/.exec(rulesetId);
  return found === null ? null : Number(found[1]);
}
function newerGame(what: string): SaveLoadResultV7 {
  return {
    kind: "INCOMPATIBLE",
    reason: "NEWER_GAME",
    diagnostic: `Saved by a newer game (${what}); this one plays ${RULESET_7_ID}. The save was left as it is.`,
  };
}
function olderRules(from: string, why?: string): SaveLoadResultV7 {
  return {
    kind: "INCOMPATIBLE",
    reason: "OLDER_RULES",
    diagnostic: `Saved match rules are incompatible: saved under ${from}, and this game plays ${RULESET_7_ID}${why === undefined ? "" : `; ${why}`}. The save was left as it is.`,
  };
}
function sameCanonical(left: unknown, right: unknown): boolean {
  const text = safeCanonical(left);
  return text !== null && text === safeCanonical(right);
}
function safeHash(input: unknown): string | null {
  try {
    return canonicalHash(input);
  } catch {
    return null;
  }
}

function parseCommands(input: unknown): readonly CommandV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const commands: CommandV7[] = [];
  for (const item of input) {
    const parsed = parseCommandV7(item);
    if (!parsed.ok) return null;
    commands.push(parsed.value);
  }
  return commands;
}
function record(input: unknown): input is Record<string, unknown> {
  return typeof input === "object" && input !== null && !Array.isArray(input);
}
function safeCanonical(input: unknown): string | null {
  try {
    return canonicalJson(input);
  } catch {
    return null;
  }
}
function iso(value: string): boolean {
  const time = Date.parse(value);
  return Number.isFinite(time) && new Date(time).toISOString() === value;
}
function isPreV7(input: unknown): boolean {
  return (
    input === 1 ||
    input === 2 ||
    input === 3 ||
    input === 4 ||
    input === 5 ||
    input === 6
  );
}
function corrupt(diagnostic: string): SaveLoadResultV7 {
  return { kind: "CORRUPT", diagnostic };
}
