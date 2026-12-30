import {
  RULESET_7_ID,
  authorizeOmniscientArtifactV7,
  packageOmniscientArtifactV7,
  replayStartIndexV7,
  type CommandV7,
  type GameStateV7,
  type OmniscientArtifactV7,
  type PlayerId,
  type ReplayFileV7,
  type RulesetChangeV7,
} from "../engine/index";
import { createSaveEnvelopeV7, type SaveEnvelopeV7 } from "../persistence/v7";
import { PACKAGE_VERSION_V7 } from "./package-version-v7";

export const RULESET7_DEBUG_BUNDLE_FORMAT =
  "pulp-wars-ruleset7-debug-bundle" as const;
export const RULESET7_DEBUG_BUNDLE_VERSION = 1 as const;

/**
 * A presentation failure the game survived (bead pulp_wars-2yc.96), as
 * `src/render/presentation-guard-v7.ts` remembers it: no game state, only
 * the error, where it happened, the playback step and the last few command
 * and event kinds.
 */
export interface Ruleset7PresentationFailureV7 {
  readonly at: string;
  readonly where: string;
  readonly step: string | null;
  readonly name: string;
  readonly message: string;
  readonly stack: string | null;
  readonly recent: readonly string[];
  readonly count: number;
}

/**
 * An AI command that was on offer and that the reducer refused
 * (`pulp_wars-h8v2`): a bug the match survived. Replaying the bundle up to
 * `commandIndex` gives the position.
 */
export interface Ruleset7AiRefusalV7 {
  readonly round: number;
  readonly commandIndex: number;
  readonly playerId: PlayerId;
  readonly command: CommandV7;
  readonly code: string;
}

/**
 * What an export can be replayed from (`pulp_wars-ckkt.2`). In a match that
 * crossed a ruleset change the commands before the last one are gone: they
 * were played under other rules, and the log begins at `replay.start`.
 */
export interface Ruleset7ReplayHistoryV7 {
  /** 0, or the command index of the last change of rules. */
  readonly replayableFromCommandIndex: number;
  /** Oldest first; empty in a match of one ruleset. */
  readonly rulesetChanges: readonly RulesetChangeV7[];
}

export function replayHistoryV7(
  replay: ReplayFileV7 | null,
): Ruleset7ReplayHistoryV7 {
  return {
    replayableFromCommandIndex:
      replay === null ? 0 : replayStartIndexV7(replay),
    rulesetChanges: replay?.start?.rulesetChanges ?? [],
  };
}

export type Ruleset7DiagnosticPhase =
  "EMPTY" | "RESUMABLE" | "ACTIVE" | "COMPLETE" | "RECOVERY" | "ERROR";

export interface Ruleset7DebugPayloadV1 {
  readonly format: typeof RULESET7_DEBUG_BUNDLE_FORMAT;
  readonly version: typeof RULESET7_DEBUG_BUNDLE_VERSION;
  readonly exportedAt: string;
  readonly warning: "INCLUDES_HIDDEN_MAP_AND_UNITS";
  readonly build: {
    readonly application: "pulp-wars";
    readonly packageVersion: string;
  };
  readonly schemas: {
    readonly rulesetId: typeof RULESET_7_ID;
    readonly gameState: 7;
    readonly command: 7;
    readonly canonicalEvent: 7;
    readonly playerEvent: 7;
    readonly save: 7;
    readonly replay: 7;
  };
  readonly controller: {
    readonly phase: Ruleset7DiagnosticPhase;
    readonly diagnostic: string | null;
    readonly transitioning: boolean;
  };
  readonly history: Ruleset7ReplayHistoryV7;
  /** The last few presentation failures survived this session. */
  readonly presentationFailures: readonly Ruleset7PresentationFailureV7[];
  /** The last few AI commands the reducer refused this session. */
  readonly aiRefusals: readonly Ruleset7AiRefusalV7[];
  readonly context: {
    readonly commandIndex: number;
    readonly activeSeatIndex: number;
    readonly activePlayerId: number;
    readonly humanPlayerId: number;
    readonly pendingChoiceKinds: readonly string[];
    readonly outcomeKind: string | null;
  };
  readonly reproduction: {
    readonly save: SaveEnvelopeV7;
    readonly replay: ReplayFileV7;
  };
}

export type Ruleset7DebugBundleV1 =
  OmniscientArtifactV7<Ruleset7DebugPayloadV1>;

export interface Ruleset7DebugBundleInput {
  readonly state: GameStateV7;
  readonly replay: ReplayFileV7;
  readonly phase: Ruleset7DiagnosticPhase;
  readonly diagnostic: string | null;
  readonly transitioning: boolean;
  readonly exportedAt: string;
  readonly acknowledgeHiddenInformation: true;
  readonly presentationFailures?: readonly Ruleset7PresentationFailureV7[];
  readonly aiRefusals?: readonly Ruleset7AiRefusalV7[];
}

/** The sole browser-facing authority path for raw v7 reproduction data. */
export function createRuleset7DebugBundle(
  input: Ruleset7DebugBundleInput,
): Ruleset7DebugBundleV1 {
  const access = authorizeOmniscientArtifactV7({
    purpose: "DEBUG_WITH_SPOILERS",
    acknowledgeHiddenInformation: input.acknowledgeHiddenInformation,
  });
  const activePlayerId = input.state.turnOrder[input.state.activeSeatIndex];
  if (activePlayerId === undefined) throw new RangeError("INVALID_STATE");
  return packageOmniscientArtifactV7(access, "DEBUG_WITH_SPOILERS", {
    format: RULESET7_DEBUG_BUNDLE_FORMAT,
    version: RULESET7_DEBUG_BUNDLE_VERSION,
    exportedAt: input.exportedAt,
    warning: "INCLUDES_HIDDEN_MAP_AND_UNITS",
    build: {
      application: "pulp-wars",
      packageVersion: PACKAGE_VERSION_V7,
    },
    schemas: {
      rulesetId: RULESET_7_ID,
      gameState: 7,
      command: 7,
      canonicalEvent: 7,
      playerEvent: 7,
      save: 7,
      replay: 7,
    },
    controller: {
      phase: input.phase,
      diagnostic: input.diagnostic,
      transitioning: input.transitioning,
    },
    history: replayHistoryV7(input.replay),
    presentationFailures: (input.presentationFailures ?? []).map((failure) => ({
      ...failure,
      recent: [...failure.recent],
    })),
    aiRefusals: (input.aiRefusals ?? []).map((refusal) => ({ ...refusal })),
    context: {
      commandIndex: input.state.commandIndex,
      activeSeatIndex: input.state.activeSeatIndex,
      activePlayerId,
      humanPlayerId: input.state.humanPlayerId,
      pendingChoiceKinds: input.state.pendingChoices.map(
        (choice) => choice.kind,
      ),
      outcomeKind: input.state.outcome?.kind ?? null,
    },
    reproduction: {
      save: createSaveEnvelopeV7(
        { state: input.state, replay: input.replay },
        input.exportedAt,
      ),
      replay: {
        ...input.replay,
        commands: [...input.replay.commands],
        checkpoints: [...input.replay.checkpoints],
      },
    },
  });
}

export function ruleset7DebugBundleFilename(
  exportedAt: string,
  stateHash: string,
): string {
  const timestamp = exportedAt.replaceAll(/[-:.]/g, "");
  return `pulp-wars-ruleset7-debug-with-spoilers-${timestamp}-${stateHash.slice(0, 12)}.json`;
}

export function ruleset7SafeLogFilename(exportedAt: string): string {
  const timestamp = exportedAt.replaceAll(/[-:.]/g, "");
  return `pulp-wars-ruleset7-safe-log-${timestamp}.json`;
}
