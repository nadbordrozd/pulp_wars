import { canonicalHash, canonicalJson } from "../replay/canonical";
import { deepFreeze } from "../model/freeze";
import { parseCommandV7, type CommandV7 } from "./commands";
import {
  applyCommandV7,
  createPlayableGameV7,
  isAcceptedStateCertificateV7,
} from "./reducer";
import {
  hasExactKeysV7,
  isDenseArrayV7,
  isNonNegativeSafeIntegerV7,
} from "./schema";
import { validateMatchSetupV7 } from "./setup";
import { parseGameStateV7 } from "./state-schema";
import {
  PRIOR_RULESET_7_IDS,
  RULESET_7_ID,
  type GameStateV7,
  type MatchSetupV7,
} from "./types";

export interface ReplayCheckpointV7 {
  /** The match's command index (`GameStateV7.commandIndex`). */
  readonly index: number;
  readonly stateHash: string;
}
/** The rules of a match changed under it, before its command `commandIndex + 1`. */
export interface RulesetChangeV7 {
  readonly fromRulesetId: string;
  readonly toRulesetId: string;
  readonly commandIndex: number;
}
/**
 * Where the log of a match that crossed a ruleset change begins
 * (`pulp_wars-ckkt.2`): the board as it was carried over to the current
 * rules. What was played before it cannot be replayed under these rules, so
 * its commands are not kept.
 */
export interface ReplayStartV7 {
  readonly state: GameStateV7;
  /** Every change so far, oldest first; the last one is where `state` is. */
  readonly rulesetChanges: readonly RulesetChangeV7[];
}
export interface ReplayFileV7 {
  readonly format: "pulp-wars-replay";
  readonly version: 7;
  readonly setup: MatchSetupV7;
  /** Absent for a match played under one ruleset: it starts at the setup. */
  readonly start?: ReplayStartV7;
  /** The commands since the start. */
  readonly commands: readonly CommandV7[];
  readonly checkpoints: readonly ReplayCheckpointV7[];
}
export type ReplayParseResultV7 =
  | { readonly kind: "VALID"; readonly replay: ReplayFileV7 }
  | { readonly kind: "INCOMPATIBLE_REPLAY" }
  | { readonly kind: "INVALID_REPLAY" };
export type ReplayErrorCodeV7 =
  | "INCOMPATIBLE_REPLAY"
  | "INVALID_REPLAY"
  | "CREATE_REJECTED"
  | "COMMAND_REJECTED"
  | "CHECKPOINT_MISMATCH";

export class ReplayErrorV7 extends Error {
  readonly code: ReplayErrorCodeV7;
  readonly index: number | null;
  constructor(code: ReplayErrorCodeV7, index: number | null = null) {
    super(index === null ? code : `${code} at command index ${index}`);
    this.name = "ReplayErrorV7";
    this.code = code;
    this.index = index;
  }
}

export interface ReplayRunResultV7 {
  readonly acceptedCommands: number;
  readonly state: GameStateV7;
  readonly stateHash: string;
}

interface AcceptedReplayBoundaryCertificateV7 {
  readonly state: GameStateV7;
  readonly stateHash: string;
}

const internalReplayCertificatesV7 = new WeakSet<ReplayFileV7>();
const acceptedReplayBoundaryCertificatesV7 = new WeakMap<
  ReplayFileV7,
  AcceptedReplayBoundaryCertificateV7
>();

/**
 * Returns the already-computed checkpoint hash only for the exact immutable
 * state/replay pair produced by appendReplayCommandV7. Structurally equal,
 * cloned, shallow-frozen, or mismatched external values never qualify.
 */
export function cachedAcceptedReplayStateHashV7(
  replay: ReplayFileV7,
  state: GameStateV7,
): string | null {
  const certificate = acceptedReplayBoundaryCertificatesV7.get(replay);
  return certificate?.state === state ? certificate.stateHash : null;
}

/** The command index the log of `replay` begins at: 0 without a `start`. */
export function replayStartIndexV7(replay: {
  readonly start?: ReplayStartV7;
}): number {
  return replay.start?.state.commandIndex ?? 0;
}

export function createReplayV7(input: unknown): ReplayFileV7 {
  // INVALID_SETUP, or DUPLICATE_FACTION (RULESET_7_UNIQUE_FACTIONS.md).
  const validated = validateMatchSetupV7(input);
  if (!validated.ok) throw new RangeError(validated.error.code);
  const setup = validated.setup;
  const replay = deepFreeze({
    format: "pulp-wars-replay",
    version: 7,
    setup,
    commands: [],
    checkpoints: [],
  } as const);
  internalReplayCertificatesV7.add(replay);
  return replay;
}

export function appendReplayCommandV7(
  replayInput: unknown,
  commandInput: unknown,
  stateInput: unknown,
): ReplayFileV7 {
  const certifiedReplay = internalReplayCertificatesV7.has(
    replayInput as ReplayFileV7,
  )
    ? (replayInput as ReplayFileV7)
    : null;
  const parsedReplay =
    certifiedReplay === null ? parseReplayFileV7(replayInput) : null;
  const command = parseCommandV7(commandInput);
  const state = isAcceptedStateCertificateV7(stateInput as GameStateV7)
    ? (stateInput as GameStateV7)
    : parseGameStateV7(stateInput);
  const replay =
    certifiedReplay ??
    (parsedReplay?.kind === "VALID" ? parsedReplay.replay : null);
  if (
    replay === null ||
    !command.ok ||
    state === null ||
    state.commandIndex !==
      replayStartIndexV7(replay) + replay.commands.length + 1 ||
    canonicalJson(state.setup) !== canonicalJson(replay.setup)
  )
    throw new RangeError("INVALID_REPLAY");
  const stateHash = canonicalHash(state);
  const nextReplay = deepFreeze({
    ...replay,
    commands: [...replay.commands, command.value],
    checkpoints: [
      ...replay.checkpoints,
      { index: state.commandIndex, stateHash },
    ],
  });
  internalReplayCertificatesV7.add(nextReplay);
  acceptedReplayBoundaryCertificatesV7.set(nextReplay, { state, stateHash });
  return nextReplay;
}

export function parseReplayFileV7(input: unknown): ReplayParseResultV7 {
  if (hasFormatVersion(input, "pulp-wars-replay") && isPreV7(input.version))
    return { kind: "INCOMPATIBLE_REPLAY" };
  if (
    hasFormatVersion(input, "pulp-wars-replay") &&
    input.version === 7 &&
    PRIOR_RULESET_7_IDS.some((rulesetId) => hasRulesetSetup(input, rulesetId))
  )
    return { kind: "INCOMPATIBLE_REPLAY" };
  const started = isObject(input) && Object.hasOwn(input, "start");
  if (
    !hasExactKeysV7(input, [
      "checkpoints",
      "commands",
      "format",
      "setup",
      ...(started ? ["start"] : []),
      "version",
    ]) ||
    input.format !== "pulp-wars-replay" ||
    input.version !== 7 ||
    !isDenseArrayV7(input.commands) ||
    !isDenseArrayV7(input.checkpoints)
  )
    return { kind: "INVALID_REPLAY" };
  const validated = validateMatchSetupV7(input.setup);
  // docs/product/CAMPAIGN.md section 2.4: a replay of a mission revision
  // that is no longer registered cannot be rebuilt; it is incompatible.
  if (!validated.ok && validated.error.code === "UNKNOWN_MISSION")
    return { kind: "INCOMPATIBLE_REPLAY" };
  if (!validated.ok) return { kind: "INVALID_REPLAY" };
  const setup = validated.setup;
  const start = started ? parseReplayStartV7(input.start, setup) : undefined;
  if (start === null) return { kind: "INVALID_REPLAY" };
  const commands: CommandV7[] = [];
  for (const item of input.commands) {
    const parsed = parseCommandV7(item);
    if (!parsed.ok) return { kind: "INVALID_REPLAY" };
    commands.push(parsed.value);
  }
  const checkpoints: ReplayCheckpointV7[] = [];
  const first = start?.state.commandIndex ?? 0;
  let prior = first - 1;
  for (const item of input.checkpoints) {
    if (
      !hasExactKeysV7(item, ["index", "stateHash"]) ||
      !isNonNegativeSafeIntegerV7(item.index) ||
      item.index > first + commands.length ||
      item.index <= prior ||
      typeof item.stateHash !== "string" ||
      !/^[0-9a-f]{64}$/.test(item.stateHash)
    )
      return { kind: "INVALID_REPLAY" };
    checkpoints.push({ index: item.index, stateHash: item.stateHash });
    prior = item.index;
  }
  return {
    kind: "VALID",
    replay: {
      format: "pulp-wars-replay",
      version: 7,
      setup,
      ...(start === undefined ? {} : { start }),
      commands,
      checkpoints,
    },
  };
}

/** A log's `start`, checked in full, or null. */
export function parseReplayStartV7(
  input: unknown,
  setup: MatchSetupV7,
): ReplayStartV7 | null {
  if (!hasExactKeysV7(input, ["rulesetChanges", "state"])) return null;
  const state = parseGameStateV7(input.state);
  const rulesetChanges = parseRulesetChangesV7(input.rulesetChanges);
  const last = rulesetChanges?.at(-1);
  if (
    state === null ||
    rulesetChanges === null ||
    last === undefined ||
    last.toRulesetId !== RULESET_7_ID ||
    last.commandIndex !== state.commandIndex ||
    canonicalJson(state.setup) !== canonicalJson(setup)
  )
    return null;
  return { state, rulesetChanges };
}

/** One or more changes in order, each from where the last one led; or null. */
export function parseRulesetChangesV7(
  input: unknown,
): readonly RulesetChangeV7[] | null {
  if (!isDenseArrayV7(input) || input.length === 0) return null;
  const changes: RulesetChangeV7[] = [];
  for (const item of input) {
    const prior = changes.at(-1);
    if (
      !hasExactKeysV7(item, ["commandIndex", "fromRulesetId", "toRulesetId"]) ||
      typeof item.fromRulesetId !== "string" ||
      typeof item.toRulesetId !== "string" ||
      !isNonNegativeSafeIntegerV7(item.commandIndex) ||
      (prior !== undefined &&
        (item.fromRulesetId !== prior.toRulesetId ||
          item.commandIndex < prior.commandIndex))
    )
      return null;
    changes.push({
      fromRulesetId: item.fromRulesetId,
      toRulesetId: item.toRulesetId,
      commandIndex: item.commandIndex,
    });
  }
  return changes;
}

export function parseReplayJsonV7(source: string): ReplayParseResultV7 {
  try {
    return parseReplayFileV7(JSON.parse(source) as unknown);
  } catch {
    return { kind: "INVALID_REPLAY" };
  }
}

export function runReplayV7(input: unknown): ReplayRunResultV7 {
  const parsed = parseReplayFileV7(input);
  if (parsed.kind === "INCOMPATIBLE_REPLAY")
    throw new ReplayErrorV7("INCOMPATIBLE_REPLAY");
  if (parsed.kind !== "VALID") throw new ReplayErrorV7("INVALID_REPLAY");
  // Replay begins at the canonical playable boundary: raw setup gives every
  // seat five Coins, then exactly one command-index-zero Start Turn awards the
  // first active seat's income. Hydration never runs that boundary again.
  // A match that crossed a ruleset change begins at the board carried over.
  const start = parsed.replay.start;
  const created =
    start === undefined
      ? createPlayableGameV7(parsed.replay.setup)
      : ({ ok: true, state: start.state } as const);
  if (!created.ok) throw new ReplayErrorV7("CREATE_REJECTED");
  const first = replayStartIndexV7(parsed.replay);
  // A state is hashed only where a checkpoint names it, and the last one
  // (bead pulp_wars-2yc.95): the hash of every intermediate state was about
  // a third of a long replay and nothing read it.
  const checkpoints = new Map(
    parsed.replay.checkpoints.map((item) => [item.index, item.stateHash]),
  );
  let state = created.state;
  /** The hash of `state` once computed, else null. */
  let hash: string | null = null;
  const checkpoint = checkpoints.get(first);
  if (checkpoint !== undefined) {
    hash = canonicalHash(state);
    if (checkpoint !== hash)
      throw new ReplayErrorV7("CHECKPOINT_MISMATCH", first);
  }
  for (let index = 0; index < parsed.replay.commands.length; index += 1) {
    const command = parsed.replay.commands[index];
    if (command === undefined) throw new ReplayErrorV7("INVALID_REPLAY");
    const actor = state.turnOrder[state.activeSeatIndex];
    if (actor === undefined)
      throw new ReplayErrorV7("COMMAND_REJECTED", first + index + 1);
    const result = applyCommandV7(state, actor, command);
    if (!result.accepted)
      throw new ReplayErrorV7("COMMAND_REJECTED", first + index + 1);
    state = result.state;
    hash = null;
    const expected = checkpoints.get(first + index + 1);
    if (expected !== undefined) {
      hash = canonicalHash(state);
      if (expected !== hash)
        throw new ReplayErrorV7("CHECKPOINT_MISMATCH", first + index + 1);
    }
  }
  return {
    acceptedCommands: parsed.replay.commands.length,
    state,
    stateHash: hash ?? canonicalHash(state),
  };
}

function isObject(input: unknown): input is Record<string, unknown> {
  return typeof input === "object" && input !== null && !Array.isArray(input);
}
function hasFormatVersion(
  input: unknown,
  format: string,
): input is { format: string; version: unknown } {
  return (
    typeof input === "object" &&
    input !== null &&
    !Array.isArray(input) &&
    (input as Record<string, unknown>).format === format &&
    Object.hasOwn(input, "version")
  );
}
function hasRulesetSetup(
  input: { format: string; version: unknown },
  rulesetId: string,
): boolean {
  const setup = (input as Record<string, unknown>).setup;
  return (
    typeof setup === "object" &&
    setup !== null &&
    !Array.isArray(setup) &&
    (setup as Record<string, unknown>).rulesetId === rulesetId
  );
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
