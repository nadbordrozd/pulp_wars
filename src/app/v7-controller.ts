import {
  NORMAL_AI_MAX_ACCEPTED_COMMANDS_PER_TURN_V7,
  NormalPolicyWorkV7,
  chooseNormalTurnCommandV7,
  scaleDecisionViewV7,
  type NormalAiDecisionV7,
} from "../ai/index";
import {
  appendReplayCommandV7,
  applyCommandV7,
  canonicalHash,
  canonicalJson,
  createInitialMapStateV7,
  createPlayableGameV7,
  createReplayV7,
  createSafeLiveLogV7,
  missionStatusV7,
  projectEventsV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CommandV7,
  type FactionIdV7,
  type GameStateV7,
  type MatchSetupV7,
  type PlayerId,
  type PlayerEventEnvelopeV7,
  type PlayerViewV7,
  type ReplayFileV7,
  type RulesetChangeV7,
  type RuleErrorV7,
} from "../engine/index";
import { factionsNewlyUnlockedV7 } from "../campaign/faction-locks-v7";
import {
  campaignMissionOpenNormallyV7,
  campaignMissionV7,
  campaignNewlyOpenedV7,
  type CampaignCompletedV7,
} from "../campaign/progress-v7";
import {
  BrowserPersistenceV7,
  CampaignProgressStoreV7,
  TribeStarsStoreV7,
  campaignCompletionsV7,
  emptyTribeStarsV7,
  tribeStarResultV7,
  type BrowserSaveLoadResultV7,
  type TribeStarRecordV7,
  type TribeStarResultV7,
  type TribeStarsV7,
  type PersistenceScheduler,
  type SaveEnvelopeV7,
  type SaveRefusalV7,
  type SaveReplayVerificationV7,
  type StorageAdapter,
} from "../persistence/index";
import {
  SAVED_HISTORY_MISMATCH_WARNING_V7,
  type SavedHistoryCheckV7,
  type SavedHistoryVerificationRunV7,
  type SavedHistoryVerifierV7,
} from "./save-history-v7";
import {
  createRuleset7DebugBundle,
  replayHistoryV7,
  ruleset7DebugBundleFilename,
  ruleset7SafeLogFilename,
  type Ruleset7AiRefusalV7,
  type Ruleset7DebugBundleV1,
  type Ruleset7PresentationFailureV7,
} from "./v7-debug-export";

export type Ruleset7BrowserPhase =
  "EMPTY" | "RESUMABLE" | "ACTIVE" | "COMPLETE" | "RECOVERY" | "ERROR";

export interface Ruleset7SaveRecovery {
  readonly kind: "CORRUPT" | "INCOMPATIBLE" | "STORAGE_ERROR";
  readonly diagnostic: string;
  readonly reason?: SaveRefusalV7;
}

export interface Ruleset7AiPresentationState {
  readonly active: boolean;
  readonly fastForward: boolean;
  readonly policySlices: number;
  readonly acceptedCommands: number;
  readonly lastSliceMilliseconds: number;
  readonly maximumSliceMilliseconds: number;
}

/** Public browser state: no canonical state, replay, hashes, or AI-seat view. */
export interface Ruleset7BrowserSnapshot {
  readonly phase: Ruleset7BrowserPhase;
  readonly view: PlayerViewV7 | null;
  readonly offeredCommands: readonly CommandV7[];
  readonly savedAt: string | null;
  readonly hasStoredSave: boolean;
  readonly recovery: Ruleset7SaveRecovery | null;
  /**
   * The changes of rules this match went through, oldest first
   * (`pulp_wars-ckkt.2`). Absent in a match of one ruleset.
   */
  readonly rulesetChanges?: readonly RulesetChangeV7[];
  readonly saveWarning: string | null;
  readonly diagnostic: string | null;
  readonly transitioning: boolean;
  readonly ai: Ruleset7AiPresentationState;
}

/**
 * Campaign progress as the campaign screens read it (`pulp_wars-68k.5`,
 * docs/product/CAMPAIGN.md section 4). `completed` is the stored
 * completions; open missions and campaigns are derived from it.
 */
export interface Ruleset7CampaignProgressV7 {
  readonly status: "OK" | "UNREADABLE";
  readonly completed: CampaignCompletedV7;
  /** The last mission win this controller recorded. */
  readonly lastWin: {
    readonly missionId: string;
    readonly firstWin: boolean;
    /** Campaigns the win opened on the campaign map (`pulp_wars-hmyk.3`). */
    readonly opened?: readonly string[];
    /**
     * Factions the win unlocked for a new game's pick (`pulp_wars-5xki`):
     * the debrief's "New faction unlocked" line.
     */
    readonly factions?: readonly FactionIdV7[];
  } | null;
  /** Why progress could not be read or written, for the details view. */
  readonly diagnostic: string | null;
  /**
   * The mission whose latest win this controller could not record
   * (`pulp_wars-6o5t`): unreadable progress or a storage that refused the
   * write. The Victory dialog says so instead of passing over it. Null
   * once a win is recorded or progress is reset; absent in old ports.
   */
  readonly unsavedWin?: string | null;
}

/**
 * Tribe stars as the new-game screen and the end of a match read them
 * (docs/product/RULESET_7_SCORE_AND_STARS.md sections 6 to 8). `records`
 * is empty unless the status is OK.
 */
export interface Ruleset7TribeStarsV7 {
  /**
   * OK; UNREADABLE when the stored records cannot be parsed (nothing is
   * recorded until they are reset); UNAVAILABLE when storage refuses access.
   */
  readonly status: "OK" | "UNREADABLE" | "UNAVAILABLE";
  readonly records: TribeStarsV7["modes"];
  /**
   * The grade this controller last recorded for the current match, with the
   * record before it; null before a recordable win and after a new match.
   */
  readonly lastAward: {
    readonly result: TribeStarResultV7;
    readonly before: TribeStarRecordV7 | null;
    /** True when the stars, the glow, or the best rating went up. */
    readonly improved: boolean;
    /** False when the records could not be read or written. */
    readonly saved: boolean;
  } | null;
  /** Why the records could not be read or written, for a details view. */
  readonly diagnostic: string | null;
}

export interface Ruleset7AcceptedBoundary {
  readonly actor: "HUMAN" | "AI";
  readonly beforeView: PlayerViewV7;
  readonly afterView: PlayerViewV7;
  readonly playerEvents: PlayerEventEnvelopeV7;
}

export type Ruleset7LaunchResult =
  | {
      readonly ok: true;
      readonly view: PlayerViewV7;
      readonly playerEvents: PlayerEventEnvelopeV7;
    }
  | {
      readonly ok: false;
      readonly code:
        | "CONTROLLER_DESTROYED"
        | "INVALID_SETUP"
        // docs/product/RULESET_7_UNIQUE_FACTIONS.md: two seats chose the
        // same faction.
        | "DUPLICATE_FACTION"
        | "PRESERVED_SAVE_REQUIRES_DELETE"
        | "STORED_MATCH_REQUIRES_REPLACE";
      readonly diagnostic: string;
    };

export type Ruleset7DispatchResult =
  | {
      readonly accepted: true;
      readonly beforeView: PlayerViewV7;
      readonly afterView: PlayerViewV7;
      readonly playerEvents: PlayerEventEnvelopeV7;
    }
  | {
      readonly accepted: false;
      readonly reason:
        | "CONTROLLER_DESTROYED"
        | "NO_ACTIVE_MATCH"
        | "NOT_HUMAN_TURN"
        | "NOT_OFFERED"
        | "ENGINE_REJECTED";
      readonly error?: RuleErrorV7;
    };

export type Ruleset7AiProgressResult =
  | {
      readonly ok: true;
      readonly acceptedCommands: number;
      readonly playerEventBatches: readonly PlayerEventEnvelopeV7[];
      readonly view: PlayerViewV7;
      readonly policySlices: number;
      readonly maximumSliceMilliseconds: number;
    }
  | {
      readonly ok: false;
      readonly cancelled: boolean;
      readonly acceptedCommands: number;
      readonly diagnostic: string;
    };

export interface Ruleset7SafeLogExportResult {
  readonly ok: true;
  readonly filename: string;
  readonly source: string;
}

export type Ruleset7DebugExportResult =
  | {
      readonly ok: true;
      readonly bundle: Ruleset7DebugBundleV1;
      readonly filename: string;
      readonly source: string;
    }
  | { readonly ok: false; readonly reason: "NO_ACTIVE_MATCH" };

/** A host callback is cancellable so replaced matches cannot resume stale work. */
export type Ruleset7AiProgressScheduler = (
  resume: () => void,
) => (() => void) | undefined;

/**
 * Calm playback (bead pulp_wars-2yc.59): asked before the AI starts on its
 * next command. A promise holds the AI until it settles (the board has
 * caught up); null lets the AI go on at once. Fast Forward never asks.
 */
export type Ruleset7AiPacingGateV7 = () => PromiseLike<void> | null;

export interface Ruleset7PolicyWork {
  runSlice(maxMilliseconds: number): NormalAiDecisionV7 | null;
}

export interface Ruleset7BrowserControllerOptions {
  readonly storage?: StorageAdapter | null;
  readonly persistenceNow?: () => string;
  readonly persistenceScheduler?: PersistenceScheduler;
  readonly createAiPolicyWork?: (
    view: PlayerViewV7,
    acceptedCommandsThisTurn: number,
  ) => Ruleset7PolicyWork;
  readonly aiProgressScheduler?: Ruleset7AiProgressScheduler;
  readonly policySliceMilliseconds?: number;
  readonly policyReadClock?: () => number;
  readonly diagnosticNow?: () => string;
  readonly initialSaveWarning?: string | null;
  /**
   * Checks a resumed save's command log off the main thread (bead
   * pulp_wars-2yc.95); the browser bootstrap passes the Web Worker one.
   * Absent or null, the history stays `UNCHECKED`.
   */
  readonly savedHistoryVerifier?: SavedHistoryVerifierV7 | null;
  /**
   * Bead pulp_wars-2yc.96: told what a snapshot or boundary subscriber
   * threw (the controller still swallows it); the browser passes the
   * presentation guard's report, so the player sees the failure notice.
   */
  readonly onSubscriberFailure?: (where: string, error: unknown) => void;
  /**
   * Developer mode at start-up (`pulp_wars-5xki`): a completed mission
   * save resumed in developer mode records no win either.
   */
  readonly developerMode?: boolean;
}

type SnapshotSubscriberV7 = (snapshot: Ruleset7BrowserSnapshot) => void;
type AcceptedBoundarySubscriberV7 = (
  boundary: Ruleset7AcceptedBoundary,
) => void;

interface AiRunV7 {
  readonly generation: number;
  readonly resolve: (result: Ruleset7AiProgressResult) => void;
  readonly playerEventBatches: PlayerEventEnvelopeV7[];
  acceptedCommands: number;
  acceptedThisTurn: number;
  /** What the reducer refused this turn; the seat no longer picks it. */
  refusedThisTurn: CommandV7[];
  currentAiId: number | null;
  policyView: PlayerViewV7 | null;
  policyWork: Ruleset7PolicyWork | null;
  policySlices: number;
  maximumSliceMilliseconds: number;
  cancelScheduled: (() => void) | null;
}

/** How many refused AI commands the debug export keeps. */
const AI_REFUSALS_KEPT_V7 = 20;

const defaultAiProgressSchedulerV7: Ruleset7AiProgressScheduler = (resume) => {
  const timer = setTimeout(resume, 0);
  return () => clearTimeout(timer);
};

const defaultReadClockV7 = (): number =>
  globalThis.performance?.now() ?? Date.now();

/**
 * DOM-free Ruleset-7 browser boundary. Authority stays in native #private
 * fields; every ordinary callback is projected for the stored human viewer.
 */
export class Ruleset7BrowserController {
  readonly #subscribers = new Set<SnapshotSubscriberV7>();
  readonly #acceptedBoundarySubscribers =
    new Set<AcceptedBoundarySubscriberV7>();
  readonly #persistence: BrowserPersistenceV7 | null;
  readonly #createAiPolicyWork: (
    view: PlayerViewV7,
    acceptedCommandsThisTurn: number,
  ) => Ruleset7PolicyWork;
  readonly #aiProgressScheduler: Ruleset7AiProgressScheduler;
  readonly #policySliceMilliseconds: number;
  readonly #readClock: () => number;
  readonly #diagnosticNow: () => string;
  readonly #onSubscriberFailure:
    ((where: string, error: unknown) => void) | null;
  readonly #campaign: CampaignProgressStoreV7;
  #campaignLastWin: Ruleset7CampaignProgressV7["lastWin"] = null;
  /** Developer mode: mission wins are not recorded (`pulp_wars-5xki`). */
  #developerMode = false;
  #campaignDiagnostic: string | null = null;
  #campaignUnsavedWin: string | null = null;
  readonly #tribeStars: TribeStarsStoreV7;
  #tribeStarsLastAward: Ruleset7TribeStarsV7["lastAward"] = null;
  #tribeStarsDiagnostic: string | null = null;
  #match: GameStateV7 | null = null;
  #replay: ReplayFileV7 | null = null;
  #humanViewCache: PlayerViewV7 | null = null;
  #safeEventBatches: PlayerEventEnvelopeV7[] = [];
  /** The last AI commands the reducer refused in this match. */
  #aiRefusals: readonly Ruleset7AiRefusalV7[] = [];
  #phase: Ruleset7BrowserPhase = "EMPTY";
  #savedAt: string | null = null;
  #storedSavePresent = false;
  #recovery: Ruleset7SaveRecovery | null = null;
  #saveWarning: string | null = null;
  readonly #savedHistoryVerifier: SavedHistoryVerifierV7 | null;
  #savedHistory: SavedHistoryCheckV7 = { status: "NONE", diagnostic: null };
  #savedHistoryRun: SavedHistoryVerificationRunV7 | null = null;
  #diagnostic: string | null = null;
  #transitioning = false;
  #transitionTail: Promise<void> = Promise.resolve();
  #destroyed = false;
  #generation = 0;
  #activeAi: AiRunV7 | null = null;
  #fastForward = false;
  #aiPacingGate: Ruleset7AiPacingGateV7 | null = null;
  /** Lets an AI held by the pacing gate go on (Fast Forward). */
  #aiPacingResume: (() => void) | null = null;
  #lastAiAcceptedCommands = 0;
  #lastPolicySlices = 0;
  #lastSliceMilliseconds = 0;
  #maximumSliceMilliseconds = 0;

  constructor(options: Ruleset7BrowserControllerOptions = {}) {
    this.#developerMode = options.developerMode === true;
    this.#saveWarning = options.initialSaveWarning ?? null;
    this.#savedHistoryVerifier = options.savedHistoryVerifier ?? null;
    this.#readClock = options.policyReadClock ?? defaultReadClockV7;
    this.#policySliceMilliseconds = options.policySliceMilliseconds ?? 4;
    if (
      !Number.isFinite(this.#policySliceMilliseconds) ||
      this.#policySliceMilliseconds <= 0
    ) {
      throw new RangeError("policySliceMilliseconds must be positive");
    }
    this.#createAiPolicyWork =
      options.createAiPolicyWork ??
      ((view) => new NormalPolicyWorkV7(view, this.#readClock));
    this.#aiProgressScheduler =
      options.aiProgressScheduler ?? defaultAiProgressSchedulerV7;
    this.#diagnosticNow =
      options.diagnosticNow ?? (() => new Date().toISOString());
    this.#onSubscriberFailure = options.onSubscriberFailure ?? null;
    this.#persistence =
      options.storage === undefined || options.storage === null
        ? null
        : new BrowserPersistenceV7(options.storage, {
            ...(options.persistenceNow === undefined
              ? {}
              : { now: options.persistenceNow }),
            ...(options.persistenceScheduler === undefined
              ? {}
              : { schedule: options.persistenceScheduler }),
            onAsyncFailure: (diagnostic) => {
              this.#saveWarning = diagnostic;
              this.#emit();
            },
          });
    this.#campaign = new CampaignProgressStoreV7(options.storage ?? null, {
      ...(options.persistenceNow === undefined
        ? {}
        : { now: options.persistenceNow }),
    });
    this.#tribeStars = new TribeStarsStoreV7(options.storage ?? null, {
      ...(options.persistenceNow === undefined
        ? {}
        : { now: options.persistenceNow }),
    });
    const loaded = this.#persistence?.loadSave();
    if (loaded !== undefined) this.#loadInitialSave(loaded);
  }

  /** Where the resumed save's command-log check stands (bead 2yc.95). */
  savedHistoryCheck(): SavedHistoryCheckV7 {
    return this.#savedHistory;
  }

  /** Tribe stars for the new-game screen and the end of a match. */
  tribeStars(): Ruleset7TribeStarsV7 {
    const loaded = this.#tribeStars.load();
    return freezeBrowserValueV7({
      status:
        loaded.kind === "VALID"
          ? ("OK" as const)
          : loaded.kind === "UNREADABLE"
            ? ("UNREADABLE" as const)
            : ("UNAVAILABLE" as const),
      records:
        loaded.kind === "VALID"
          ? loaded.stars.modes
          : emptyTribeStarsV7().modes,
      lastAward: this.#tribeStarsLastAward,
      diagnostic:
        loaded.kind === "VALID"
          ? this.#tribeStarsDiagnostic
          : loaded.diagnostic,
    });
  }

  /** Erases every tribe's stars (Settings, and the unreadable recovery). */
  resetTribeStars(): boolean {
    if (this.#destroyed) return false;
    const result = this.#tribeStars.reset();
    if (!result.ok) {
      this.#tribeStarsDiagnostic = result.diagnostic;
      return false;
    }
    this.#tribeStarsDiagnostic = null;
    return true;
  }

  /** Campaign progress for the campaign screens; never throws. */
  campaignProgress(): Ruleset7CampaignProgressV7 {
    const loaded = this.#campaign.load();
    return freezeBrowserValueV7({
      status:
        loaded.kind === "VALID" ? ("OK" as const) : ("UNREADABLE" as const),
      completed:
        loaded.kind === "VALID"
          ? campaignCompletionsV7(loaded.progress)
          : Object.freeze({}),
      lastWin: this.#campaignLastWin,
      diagnostic:
        loaded.kind === "VALID" ? this.#campaignDiagnostic : loaded.diagnostic,
      unsavedWin: this.#campaignUnsavedWin,
    });
  }

  /**
   * Developer mode (`pulp_wars-5xki`, docs/product/CAMPAIGN.md section
   * 25.1): while it is on, a mission win is recorded only when the mission
   * is open in the normal game too (`pulp_wars-6o5t`), so testing never
   * shortcuts the campaign graph or the faction locks.
   */
  setDeveloperMode(on: boolean): void {
    this.#developerMode = on;
  }

  /** Erases campaign progress (Reset, and the unreadable recovery). */
  resetCampaignProgress(): boolean {
    if (this.#destroyed) return false;
    const result = this.#campaign.reset();
    if (!result.ok) {
      this.#campaignDiagnostic = result.diagnostic;
      return false;
    }
    this.#campaignLastWin = null;
    this.#campaignDiagnostic = null;
    this.#campaignUnsavedWin = null;
    return true;
  }

  subscribe(subscriber: SnapshotSubscriberV7): () => void {
    this.#subscribers.add(subscriber);
    subscriber(this.snapshot());
    return () => this.#subscribers.delete(subscriber);
  }

  subscribeAcceptedBoundary(
    subscriber: AcceptedBoundarySubscriberV7,
  ): () => void {
    if (this.#destroyed) return () => {};
    this.#acceptedBoundarySubscribers.add(subscriber);
    return () => this.#acceptedBoundarySubscribers.delete(subscriber);
  }

  snapshot(): Ruleset7BrowserSnapshot {
    const view = this.#humanView();
    const activePlayerId =
      view === null ? undefined : view.turnOrder[view.activeSeatIndex];
    const offeredCommands =
      view === null ||
      this.#phase !== "ACTIVE" ||
      activePlayerId !== view.humanPlayerId
        ? []
        : queryPlayerCommandsV7(view);
    return freezeBrowserValueV7({
      phase: this.#phase,
      view,
      offeredCommands,
      savedAt: this.#savedAt,
      hasStoredSave: this.#storedSavePresent,
      recovery: this.#recovery,
      ...(this.#replay?.start === undefined
        ? {}
        : { rulesetChanges: this.#replay.start.rulesetChanges }),
      saveWarning:
        this.#saveWarning ??
        (this.#savedHistory.status === "MISMATCH"
          ? SAVED_HISTORY_MISMATCH_WARNING_V7
          : null),
      diagnostic: this.#diagnostic,
      transitioning: this.#transitioning,
      ai: {
        active: this.#activeAi !== null,
        fastForward: this.#fastForward,
        policySlices: this.#activeAi?.policySlices ?? this.#lastPolicySlices,
        acceptedCommands:
          this.#activeAi?.acceptedCommands ?? this.#lastAiAcceptedCommands,
        lastSliceMilliseconds: this.#lastSliceMilliseconds,
        maximumSliceMilliseconds:
          this.#activeAi?.maximumSliceMilliseconds ??
          this.#maximumSliceMilliseconds,
      },
    });
  }

  launch(
    setup: MatchSetupV7,
    options: { readonly replaceStoredMatch?: boolean } = {},
  ): Promise<Ruleset7LaunchResult> {
    if (options.replaceStoredMatch === true) this.#cancelAiWork();
    return this.#serialize(async () => {
      if (this.#destroyed) return launchFailureV7("CONTROLLER_DESTROYED");
      if (this.#recovery !== null)
        return launchFailureV7("PRESERVED_SAVE_REQUIRES_DELETE");
      if (
        (this.#match !== null || this.#storedSavePresent) &&
        options.replaceStoredMatch !== true
      ) {
        return launchFailureV7("STORED_MATCH_REQUIRES_REPLACE");
      }
      // The headless and test only mirror option never reaches the browser
      // (docs/architecture/HEADLESS_SIMULATION.md).
      if (Object.prototype.hasOwnProperty.call(setup, "allowDuplicateFactions"))
        return launchFailureV7("INVALID_SETUP");
      const raw = createInitialMapStateV7(setup);
      const created = createPlayableGameV7(setup);
      if (!raw.ok)
        return launchFailureV7(
          raw.error.code === "DUPLICATE_FACTION"
            ? "DUPLICATE_FACTION"
            : "INVALID_SETUP",
        );
      if (!created.ok) return launchFailureV7("INVALID_SETUP");
      if (
        canonicalJson(raw.state.setup) !== canonicalJson(created.state.setup) ||
        canonicalJson(raw.state.random) !== canonicalJson(created.state.random)
      ) {
        return launchFailureV7("INVALID_SETUP");
      }
      this.#persistence?.discardPendingSave();
      this.#installCreatedMatch(created.state);
      const playerEvents = projectEventsV7(
        raw.state,
        created.state,
        created.state.humanPlayerId,
        created.events,
      );
      this.#safeEventBatches = [playerEvents];
      this.#persistCurrent(true);
      this.#emit();
      return {
        ok: true,
        view: viewForV7(created.state, created.state.humanPlayerId),
        playerEvents,
      };
    });
  }

  resume(): Promise<boolean> {
    this.#cancelAiWork();
    return this.#serialize(async () => {
      if (this.#destroyed || this.#match === null) return false;
      this.#phase = this.#match.outcome === null ? "ACTIVE" : "COMPLETE";
      this.#diagnostic = null;
      this.#emit();
      return true;
    });
  }

  returnToMenu(): Promise<boolean> {
    this.#cancelAiWork();
    return this.#serialize(async () => {
      if (
        this.#destroyed ||
        this.#match === null ||
        this.#replay === null ||
        this.#phase !== "ACTIVE"
      )
        return false;
      const queued = this.#persistCurrent(false);
      if (!queued || !this.flushPersistence()) return false;
      this.#phase = "RESUMABLE";
      this.#diagnostic = null;
      this.#fastForward = false;
      this.#emit();
      return true;
    });
  }

  dispatch(command: CommandV7): Promise<Ruleset7DispatchResult> {
    return this.#serialize(async () => {
      if (this.#destroyed)
        return { accepted: false, reason: "CONTROLLER_DESTROYED" };
      const match = this.#match;
      if (match === null || this.#phase !== "ACTIVE")
        return { accepted: false, reason: "NO_ACTIVE_MATCH" };
      const actorId = match.turnOrder[match.activeSeatIndex];
      if (actorId !== match.humanPlayerId)
        return { accepted: false, reason: "NOT_HUMAN_TURN" };
      // The serialized controller replaces this projection at every accepted
      // boundary, load, and launch. Reuse the exact view offered to the UI.
      const view =
        this.#humanViewCache ?? viewForV7(match, match.humanPlayerId);
      if (!commandIsOfferedV7(view, command))
        return { accepted: false, reason: "NOT_OFFERED" };
      const result = this.#applyBoundary(actorId, command);
      if (!result.accepted) return result;
      this.#emit();
      return result;
    });
  }

  progressAiTurns(): Promise<Ruleset7AiProgressResult> {
    const requestedGeneration = this.#generation;
    return this.#serialize(async () => {
      if (requestedGeneration !== this.#generation)
        return aiFailureV7(0, true, "superseded before it started");
      if (this.#destroyed) return aiFailureV7(0, true, "destroyed");
      if (this.#match === null || this.#phase !== "ACTIVE")
        return aiFailureV7(0, false, "no active match");
      const actorId = this.#match.turnOrder[this.#match.activeSeatIndex];
      if (actorId === undefined)
        return aiFailureV7(0, false, "active player is missing");
      if (actorId === this.#match.humanPlayerId) {
        return {
          ok: true,
          acceptedCommands: 0,
          playerEventBatches: [],
          view:
            this.#humanViewCache ??
            viewForV7(this.#match, this.#match.humanPlayerId),
          policySlices: 0,
          maximumSliceMilliseconds: 0,
        };
      }
      return new Promise<Ruleset7AiProgressResult>((resolve) => {
        const acceptedThisTurn = commandsSinceLastEndTurnV7(this.#replay);
        const run: AiRunV7 = {
          generation: this.#generation,
          resolve,
          playerEventBatches: [],
          acceptedCommands: 0,
          acceptedThisTurn,
          refusedThisTurn: [],
          currentAiId: actorId,
          policyView: null,
          policyWork: null,
          policySlices: 0,
          maximumSliceMilliseconds: 0,
          cancelScheduled: null,
        };
        this.#activeAi = run;
        this.#resetAiMeasurements();
        this.#emit();
        this.#scheduleAiCallback(run);
      });
    });
  }

  restart(): Promise<Ruleset7LaunchResult> {
    this.#cancelAiWork();
    return this.#serialize(async () => {
      if (this.#destroyed) return launchFailureV7("CONTROLLER_DESTROYED");
      if (this.#match === null) return launchFailureV7("INVALID_SETUP");
      const setup = this.#match.setup;
      const raw = createInitialMapStateV7(setup);
      const created = createPlayableGameV7(setup);
      if (!raw.ok || !created.ok) return launchFailureV7("INVALID_SETUP");
      this.#persistence?.discardPendingSave();
      this.#installCreatedMatch(created.state);
      const playerEvents = projectEventsV7(
        raw.state,
        created.state,
        created.state.humanPlayerId,
        created.events,
      );
      this.#safeEventBatches = [playerEvents];
      this.#persistCurrent(true);
      this.#emit();
      return {
        ok: true,
        view: viewForV7(created.state, created.state.humanPlayerId),
        playerEvents,
      };
    });
  }

  deleteStoredSave(): Promise<boolean> {
    this.#cancelAiWork();
    return this.#serialize(async () => {
      if (this.#destroyed) return false;
      const result = this.#persistence?.deleteSave() ?? { ok: true as const };
      if (!result.ok) {
        this.#saveWarning = result.diagnostic;
        this.#emit();
        return false;
      }
      this.#stopSavedHistoryCheck();
      this.#aiRefusals = [];
      this.#match = null;
      this.#replay = null;
      this.#humanViewCache = null;
      this.#safeEventBatches = [];
      this.#phase = "EMPTY";
      this.#savedAt = null;
      this.#storedSavePresent = false;
      this.#recovery = null;
      this.#saveWarning = null;
      this.#diagnostic = null;
      this.#emit();
      return true;
    });
  }

  /**
   * Review tooling (the browser bug hunt, bead pulp_wars-2yc.93): the
   * command the Normal AI would play for the human seat now, from the
   * human's own view; null when the human cannot act. The game never calls
   * it.
   */
  normalCommandForReview(commandsThisTurn: number): CommandV7 | null {
    const snapshot = this.snapshot();
    if (snapshot.view === null || snapshot.offeredCommands.length === 0)
      return null;
    return chooseNormalTurnCommandV7(snapshot.view, commandsThisTurn);
  }

  setFastForward(active: boolean): void {
    if (this.#destroyed || this.#fastForward === active) return;
    this.#fastForward = active;
    if (active) this.#aiPacingResume?.();
    this.#emit();
  }

  /**
   * Calm playback (bead pulp_wars-2yc.59): the view that plays accepted
   * boundaries holds the AI back while the board is behind, so the AI does
   * not run ahead of what the player sees. Null (the default, and every
   * headless use) never waits.
   */
  setAiPacingGate(gate: Ruleset7AiPacingGateV7 | null): void {
    this.#aiPacingGate = gate;
    if (gate === null) this.#aiPacingResume?.();
  }

  /**
   * The player-safe log; `presentationFailures` (bead pulp_wars-2yc.96)
   * are the failures the interface survived this session.
   */
  exportSafeLog(
    input: {
      readonly presentationFailures?: readonly Ruleset7PresentationFailureV7[];
    } = {},
  ): Ruleset7SafeLogExportResult | null {
    const view = this.#humanView();
    if (view === null) return null;
    const exportedAt = this.#diagnosticNow();
    return freezeBrowserValueV7({
      ok: true,
      filename: ruleset7SafeLogFilename(exportedAt),
      source: JSON.stringify(
        {
          format: "pulp-wars-ruleset7-safe-live-log",
          version: 1,
          exportedAt,
          rulesetId: view.rulesetId,
          history: replayHistoryV7(this.#replay),
          log: createSafeLiveLogV7(view, [...this.#safeEventBatches]),
          diagnostics: {
            phase: this.#phase,
            transitioning: this.#transitioning,
            saveWarning: this.#saveWarning,
            controllerDiagnostic: this.#diagnostic,
            savedHistory: this.#savedHistory,
            presentationFailures: input.presentationFailures ?? [],
          },
        },
        null,
        2,
      ),
    });
  }

  exportDebugBundle(input: {
    readonly acknowledgeHiddenInformation: true;
    readonly presentationFailures?: readonly Ruleset7PresentationFailureV7[];
  }): Ruleset7DebugExportResult {
    if (this.#match === null || this.#replay === null)
      return { ok: false, reason: "NO_ACTIVE_MATCH" };
    const exportedAt = this.#diagnosticNow();
    const stateHash = canonicalHash(this.#match);
    const bundle = createRuleset7DebugBundle({
      state: this.#match,
      replay: this.#replay,
      phase: this.#phase,
      diagnostic: this.#diagnostic,
      transitioning: this.#transitioning,
      exportedAt,
      acknowledgeHiddenInformation: input.acknowledgeHiddenInformation,
      aiRefusals: this.#aiRefusals,
      ...(input.presentationFailures === undefined
        ? {}
        : { presentationFailures: input.presentationFailures }),
    });
    return freezeBrowserValueV7({
      ok: true,
      bundle,
      filename: ruleset7DebugBundleFilename(exportedAt, stateHash),
      source: JSON.stringify(bundle, null, 2),
    });
  }

  flushPersistence(): boolean {
    const result = this.#persistence?.flushSave();
    if (result?.ok === false) {
      this.#saveWarning = result.diagnostic;
      this.#emit();
      return false;
    }
    return true;
  }

  destroy(): void {
    if (this.#destroyed) return;
    this.flushPersistence();
    this.#destroyed = true;
    this.#stopSavedHistoryCheck();
    this.#cancelAiWork();
    this.#persistence?.destroy();
    this.#subscribers.clear();
    this.#acceptedBoundarySubscribers.clear();
  }

  #loadInitialSave(loaded: BrowserSaveLoadResultV7): void {
    if (loaded.kind === "NONE") return;
    this.#storedSavePresent = true;
    if (loaded.kind !== "VALID") {
      this.#phase = "RECOVERY";
      this.#recovery = {
        kind: loaded.kind,
        diagnostic: loaded.diagnostic,
        ...(loaded.reason === undefined ? {} : { reason: loaded.reason }),
      };
      return;
    }
    // The headless and test only mirror option never reaches the browser
    // (docs/product/RULESET_7_UNIQUE_FACTIONS.md): the browser never writes
    // such a save and refuses to resume one.
    if (loaded.save.setup.allowDuplicateFactions !== undefined) {
      this.#phase = "RECOVERY";
      this.#recovery = {
        kind: "CORRUPT",
        diagnostic:
          "Saved match repeats a faction; every player must play a different faction.",
      };
      return;
    }
    try {
      const replay = replayFromSaveV7(loaded.save);
      // The stored state passed the full schema, invariant and hash checks;
      // the command log was not replayed (bead pulp_wars-2yc.95): the
      // saved-history check replays it off the main thread below.
      this.#aiRefusals = [];
      this.#match = loaded.save.state;
      this.#replay = replay;
      this.#humanViewCache = viewForV7(
        loaded.save.state,
        loaded.save.state.humanPlayerId,
      );
      this.#savedAt = loaded.save.savedAt;
      this.#phase =
        loaded.save.state.outcome === null ? "RESUMABLE" : "COMPLETE";
      // A completed mission save records its win again (idempotent), so a
      // tab closed during the Victory dialog loses nothing; so do the
      // tribe stars of a completed match.
      this.#recordCampaignOutcome(loaded.save.state);
      this.#recordTribeStars(loaded.save.state);
      this.#startSavedHistoryCheck(loaded.save);
    } catch (error) {
      this.#phase = "RECOVERY";
      this.#recovery = {
        kind: "CORRUPT",
        diagnostic: `Saved match failed deterministic replay validation: ${safeDiagnosticV7(error)}`,
      };
    }
  }

  /**
   * Replays a resumed save's command log through the verifier (a Web
   * Worker in the browser) and records the verdict; a mismatch adds a save
   * warning, play goes on from the stored state.
   */
  #startSavedHistoryCheck(save: SaveEnvelopeV7): void {
    this.#stopSavedHistoryCheck();
    const verifier = this.#savedHistoryVerifier;
    if (verifier === null) {
      this.#savedHistory = { status: "UNCHECKED", diagnostic: null };
      return;
    }
    let run: SavedHistoryVerificationRunV7;
    try {
      run = verifier(save);
    } catch (error) {
      this.#savedHistory = {
        status: "UNCHECKED",
        diagnostic: safeDiagnosticV7(error),
      };
      return;
    }
    this.#savedHistory = { status: "PENDING", diagnostic: null };
    this.#savedHistoryRun = run;
    void run.result.then(
      (verdict) => this.#finishSavedHistoryCheck(run, verdict),
      () => this.#finishSavedHistoryCheck(run, null),
    );
  }

  #finishSavedHistoryCheck(
    run: SavedHistoryVerificationRunV7,
    verdict: SaveReplayVerificationV7 | null,
  ): void {
    if (this.#destroyed || this.#savedHistoryRun !== run) return;
    this.#savedHistoryRun = null;
    this.#savedHistory =
      verdict === null
        ? { status: "UNCHECKED", diagnostic: null }
        : verdict.ok
          ? { status: "VERIFIED", diagnostic: null }
          : { status: "MISMATCH", diagnostic: verdict.diagnostic };
    if (verdict !== null && !verdict.ok) this.#emit();
  }

  #stopSavedHistoryCheck(): void {
    const run = this.#savedHistoryRun;
    this.#savedHistoryRun = null;
    this.#savedHistory = { status: "NONE", diagnostic: null };
    run?.cancel();
  }

  #installCreatedMatch(state: GameStateV7): void {
    this.#stopSavedHistoryCheck();
    this.#tribeStarsLastAward = null;
    this.#aiRefusals = [];
    this.#match = state;
    this.#replay = createReplayV7(state.setup);
    this.#humanViewCache = viewForV7(state, state.humanPlayerId);
    this.#phase = state.outcome === null ? "ACTIVE" : "COMPLETE";
    this.#savedAt = null;
    this.#recovery = null;
    this.#saveWarning = null;
    this.#diagnostic = null;
    this.#fastForward = false;
    this.#resetAiMeasurements();
  }

  #applyBoundary(
    actorId: PlayerId,
    command: CommandV7,
  ): Ruleset7DispatchResult {
    const match = this.#match;
    const replay = this.#replay;
    if (match === null || replay === null)
      return { accepted: false, reason: "NO_ACTIVE_MATCH" };
    const applied = applyCommandV7(match, actorId, command);
    if (!applied.accepted)
      return {
        accepted: false,
        reason: "ENGINE_REJECTED",
        error: applied.error,
      };
    let nextReplay: ReplayFileV7;
    try {
      nextReplay = appendReplayCommandV7(replay, command, applied.state);
    } catch (error) {
      this.#phase = "ERROR";
      this.#diagnostic = `Replay log update failed: ${safeDiagnosticV7(error)}`;
      return {
        accepted: false,
        reason: "ENGINE_REJECTED",
        error: { code: "INVALID_STATE", params: {} },
      };
    }
    const humanId = match.humanPlayerId;
    const beforeView = this.#humanViewCache ?? viewForV7(match, humanId);
    const afterView = viewForV7(applied.state, humanId);
    const playerEvents = projectEventsV7(
      match,
      applied.state,
      humanId,
      applied.events,
    );
    this.#match = applied.state;
    this.#replay = nextReplay;
    this.#humanViewCache = afterView;
    this.#safeEventBatches = [...this.#safeEventBatches, playerEvents];
    if (applied.state.outcome !== null) {
      this.#phase = "COMPLETE";
      // Recorded before any subscriber or the Victory dialog sees it.
      this.#recordCampaignOutcome(applied.state);
      this.#recordTribeStars(applied.state);
    }
    this.#persistCurrent(
      command.kind === "END_TURN" || applied.state.outcome !== null,
    );
    const result = freezeBrowserValueV7({
      accepted: true as const,
      beforeView,
      afterView,
      playerEvents,
    });
    const boundary = freezeBrowserValueV7({
      actor: actorId === humanId ? ("HUMAN" as const) : ("AI" as const),
      beforeView,
      afterView,
      playerEvents,
    });
    for (const subscriber of this.#acceptedBoundarySubscribers) {
      try {
        subscriber(boundary);
      } catch (error) {
        // Presentation observers cannot reject or perturb an accepted boundary.
        this.#reportSubscriberFailure("a boundary subscriber", error);
      }
    }
    return result;
  }

  #scheduleAiCallback(run: AiRunV7): void {
    if (!this.#isCurrentRun(run)) return;
    // Calm playback (bead pulp_wars-2yc.59): before the next command, the
    // AI waits while the board is behind. The wait ends once, when the gate
    // settles (or rejects), Fast Forward starts, or the gate is removed; a
    // cancelled run stays stopped.
    const gate = this.#aiPacingGate;
    if (run.policyWork === null && !this.#fastForward && gate !== null) {
      let wait: PromiseLike<void> | null;
      try {
        wait = gate();
      } catch {
        // A failing gate never stops the AI.
        wait = null;
      }
      if (wait !== null) {
        let settled = false;
        const release = (): void => {
          settled = true;
          if (this.#aiPacingResume === resume) this.#aiPacingResume = null;
        };
        const resume = (): void => {
          if (settled) return;
          release();
          run.cancelScheduled = null;
          this.#scheduleAiProgress(run);
        };
        run.cancelScheduled = release;
        this.#aiPacingResume = resume;
        wait.then(resume, resume);
        return;
      }
    }
    this.#scheduleAiProgress(run);
  }

  #scheduleAiProgress(run: AiRunV7): void {
    if (!this.#isCurrentRun(run)) return;
    try {
      const cancel = this.#aiProgressScheduler(() => {
        run.cancelScheduled = null;
        this.#runAiCallback(run);
      });
      run.cancelScheduled = typeof cancel === "function" ? cancel : null;
    } catch (error) {
      this.#failAiRun(run, safeDiagnosticV7(error));
    }
  }

  #runAiCallback(run: AiRunV7): void {
    if (!this.#isCurrentRun(run)) return;
    const started = this.#readClock();
    try {
      const match = this.#match;
      if (match === null || match.outcome !== null) {
        this.#finishAiRun(run);
        return;
      }
      const actorId = match.turnOrder[match.activeSeatIndex];
      if (actorId === undefined)
        throw new Error("The active player is missing.");
      if (actorId === match.humanPlayerId) {
        this.#fastForward = false;
        this.#finishAiRun(run);
        return;
      }
      if (actorId !== run.currentAiId) {
        run.currentAiId = actorId;
        run.acceptedThisTurn = 0;
        run.refusedThisTurn = [];
        run.policyView = null;
        run.policyWork = null;
      }
      if (run.acceptedThisTurn >= NORMAL_AI_MAX_ACCEPTED_COMMANDS_PER_TURN_V7) {
        throw new Error("AI exceeded its 128-command turn budget.");
      }
      if (run.policyWork === null) {
        const aiView = viewForV7(match, actorId);
        run.policyView = aiView;
        run.policyWork = this.#createAiPolicyWork(aiView, run.acceptedThisTurn);
      }
      const decision = run.policyWork.runSlice(this.#policySliceMilliseconds);
      run.policySlices += 1;
      if (!this.#isCurrentRun(run)) return;
      if (decision === null) {
        this.#emit();
        this.#recordSlice(run, started);
        this.#scheduleAiCallback(run);
        return;
      }
      const aiView = run.policyView;
      if (aiView === null) throw new Error("AI policy view is missing.");
      const result = this.#applyAiDecision(run, actorId, aiView, decision);
      run.acceptedCommands += 1;
      run.acceptedThisTurn += 1;
      run.playerEventBatches.push(result.playerEvents);
      run.policyView = null;
      run.policyWork = null;
      this.#emit();
      this.#recordSlice(run, started);
      if (this.#match?.outcome !== null) this.#finishAiRun(run);
      else this.#scheduleAiCallback(run);
    } catch (error) {
      this.#recordSlice(run, started);
      this.#failAiRun(run, safeDiagnosticV7(error));
    }
  }

  /**
   * Applies the seat's best command. Offered means accepted, so a refusal is
   * a bug, but not the player's problem (`pulp_wars-h8v2`): it is recorded
   * for the debug export and the seat takes its next choice, at worst End
   * Turn. A refused End Turn leaves nothing to fall back on and still fails
   * the run.
   */
  #applyAiDecision(
    run: AiRunV7,
    actorId: PlayerId,
    aiView: PlayerViewV7,
    decision: NormalAiDecisionV7,
  ): Extract<Ruleset7DispatchResult, { readonly accepted: true }> {
    for (;;) {
      const command = chooseNormalTurnCommandV7(
        aiView,
        run.acceptedThisTurn,
        NORMAL_AI_MAX_ACCEPTED_COMMANDS_PER_TURN_V7,
        decision,
        run.refusedThisTurn,
      );
      // The scale mode (`pulp_wars-z6za`): a large seat's decision offers a
      // subset of the view's commands; the check reads that subset rather
      // than enumerate the whole view again (the reducer still validates).
      // The End Turn after a refusal need not be in it.
      if (
        command === null ||
        (!commandIsOfferedV7(
          scaleDecisionViewV7(decision) ?? aiView,
          command,
        ) &&
          !(run.refusedThisTurn.length > 0 && command.kind === "END_TURN"))
      )
        throw new Error("Normal AI produced no exact public command.");
      const result = this.#applyBoundary(actorId, command);
      if (result.accepted) return result;
      const code =
        result.reason === "ENGINE_REJECTED"
          ? (result.error?.code ?? "UNKNOWN")
          : result.reason;
      if (result.reason === "ENGINE_REJECTED")
        this.#recordAiRefusal(actorId, command, code);
      if (
        result.reason !== "ENGINE_REJECTED" ||
        // The replay log failed, not the command.
        this.#phase === "ERROR" ||
        command.kind === "END_TURN"
      )
        throw new Error(`Normal AI command rejected: ${code}.`);
      run.refusedThisTurn.push(command);
    }
  }

  #recordAiRefusal(playerId: PlayerId, command: CommandV7, code: string): void {
    const match = this.#match;
    if (match === null) return;
    this.#aiRefusals = [
      ...this.#aiRefusals,
      {
        round: match.round,
        commandIndex: match.commandIndex,
        playerId,
        command,
        code,
      },
    ].slice(-AI_REFUSALS_KEPT_V7);
  }

  #recordSlice(run: AiRunV7, started: number): void {
    const elapsed = Math.max(0, this.#readClock() - started);
    this.#lastSliceMilliseconds = elapsed;
    run.maximumSliceMilliseconds = Math.max(
      run.maximumSliceMilliseconds,
      elapsed,
    );
    this.#maximumSliceMilliseconds = Math.max(
      this.#maximumSliceMilliseconds,
      elapsed,
    );
  }

  #finishAiRun(run: AiRunV7): void {
    if (!this.#isCurrentRun(run) || this.#match === null) return;
    this.#activeAi = null;
    this.#lastAiAcceptedCommands = run.acceptedCommands;
    this.#lastPolicySlices = run.policySlices;
    this.#maximumSliceMilliseconds = run.maximumSliceMilliseconds;
    this.#emit();
    run.resolve({
      ok: true,
      acceptedCommands: run.acceptedCommands,
      playerEventBatches: Object.freeze([...run.playerEventBatches]),
      view:
        this.#humanViewCache ??
        viewForV7(this.#match, this.#match.humanPlayerId),
      policySlices: run.policySlices,
      maximumSliceMilliseconds: run.maximumSliceMilliseconds,
    });
  }

  #failAiRun(run: AiRunV7, diagnostic: string): void {
    if (!this.#isCurrentRun(run)) return;
    this.#activeAi = null;
    this.#phase = "ERROR";
    this.#diagnostic = diagnostic;
    this.#lastAiAcceptedCommands = run.acceptedCommands;
    this.#lastPolicySlices = run.policySlices;
    this.#maximumSliceMilliseconds = run.maximumSliceMilliseconds;
    this.flushPersistence();
    this.#emit();
    run.resolve({
      ok: false,
      cancelled: false,
      acceptedCommands: run.acceptedCommands,
      diagnostic,
    });
  }

  #isCurrentRun(run: AiRunV7): boolean {
    return (
      !this.#destroyed &&
      this.#activeAi === run &&
      run.generation === this.#generation
    );
  }

  #cancelAiWork(): void {
    this.#generation += 1;
    const run = this.#activeAi;
    if (run === null) return;
    run.cancelScheduled?.();
    run.cancelScheduled = null;
    this.#activeAi = null;
    this.#lastAiAcceptedCommands = run.acceptedCommands;
    this.#lastPolicySlices = run.policySlices;
    run.resolve({
      ok: false,
      cancelled: true,
      acceptedCommands: run.acceptedCommands,
      diagnostic:
        "Ruleset 7 AI progression was cancelled by match lifecycle replacement.",
    });
  }

  /**
   * Records the human's win of a chapter mission (CAMPAIGN.md section 4.1).
   * Skirmishes, hidden fixture missions and defeats record nothing. In
   * developer mode (section 25.1, `pulp_wars-6o5t`) a win is recorded only
   * when the mission is open in the normal game too; a win of a mission
   * only developer mode opened is not, and `lastWin` is cleared so the
   * Victory dialog says so.
   */
  #recordCampaignOutcome(state: GameStateV7): void {
    const outcome = state.outcome;
    const missionId = state.setup.mission?.id;
    if (
      outcome?.kind !== "VICTORY" ||
      outcome.winnerId !== state.humanPlayerId ||
      state.setup.mapType !== "MISSION" ||
      missionId === undefined
    )
      return;
    const found = campaignMissionV7(missionId);
    if (found === null) return;
    if (this.#developerMode) {
      const loaded = this.#campaign.load();
      if (
        loaded.kind === "VALID" &&
        !campaignMissionOpenNormallyV7(
          missionId,
          campaignCompletionsV7(loaded.progress),
        )
      ) {
        this.#campaignLastWin = null;
        return;
      }
    }
    const stars = Math.min(3, Math.max(1, missionStatusV7(state)?.stars ?? 1));
    const recorded = this.#campaign.recordWin(
      found.campaign.id,
      missionId,
      state.round,
      stars as 1 | 2 | 3,
      // Easy mode (`pulp_wars-q6cc`): the card says the mission was won on
      // Easy while every win was.
      state.setup.aiDifficulty === "EASY",
    );
    if (!recorded.ok) {
      this.#campaignDiagnostic = recorded.diagnostic;
      this.#campaignUnsavedWin = missionId;
      this.#campaignLastWin = null;
      return;
    }
    this.#campaignDiagnostic = null;
    this.#campaignUnsavedWin = null;
    const before = campaignCompletionsV7(recorded.before);
    const after = campaignCompletionsV7(recorded.progress);
    this.#campaignLastWin = {
      missionId,
      firstWin: recorded.firstWin,
      opened: campaignNewlyOpenedV7(before, after),
      factions: factionsNewlyUnlockedV7(before, after),
    };
  }

  /**
   * Records the human's win in the tribe stars (section 6), never lowering
   * a record. The Showcase, missions, mirror setups, and defeats record
   * nothing. Idempotent, so a completed save resumed records again.
   */
  #recordTribeStars(state: GameStateV7): void {
    this.#tribeStarsLastAward = null;
    let result: TribeStarResultV7 | null;
    try {
      result = tribeStarResultV7(state);
    } catch (error) {
      this.#tribeStarsDiagnostic = `Tribe stars could not be graded: ${safeDiagnosticV7(error)}`;
      return;
    }
    if (result === null) return;
    const recorded = this.#tribeStars.record(result);
    if (!recorded.ok) {
      this.#tribeStarsDiagnostic = recorded.diagnostic;
      this.#tribeStarsLastAward = {
        result,
        before: null,
        improved: false,
        saved: false,
      };
      return;
    }
    this.#tribeStarsDiagnostic = null;
    this.#tribeStarsLastAward = {
      result,
      before: recorded.before,
      improved: recorded.improved,
      saved: true,
    };
  }

  #persistCurrent(immediate: boolean): boolean {
    if (
      this.#persistence === null ||
      this.#match === null ||
      this.#replay === null
    ) {
      return true;
    }
    try {
      this.#savedAt = this.#persistence.queueSave({
        state: this.#match,
        replay: this.#replay,
      });
      this.#storedSavePresent = true;
      this.#saveWarning = null;
      if (immediate) return this.flushPersistence();
      return true;
    } catch (error) {
      this.#saveWarning = `Autosave preparation failed: ${safeDiagnosticV7(error)}`;
      return false;
    }
  }

  #humanView(): PlayerViewV7 | null {
    return this.#humanViewCache;
  }

  #resetAiMeasurements(): void {
    this.#lastAiAcceptedCommands = 0;
    this.#lastPolicySlices = 0;
    this.#lastSliceMilliseconds = 0;
    this.#maximumSliceMilliseconds = 0;
  }

  #serialize<T>(operation: () => Promise<T>): Promise<T> {
    const result = this.#transitionTail.then(async () => {
      this.#transitioning = true;
      this.#emit();
      try {
        return await operation();
      } finally {
        this.#transitioning = false;
        this.#emit();
      }
    });
    this.#transitionTail = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  #reportSubscriberFailure(where: string, error: unknown): void {
    try {
      this.#onSubscriberFailure?.(where, error);
    } catch {
      // Reporting never disturbs the controller.
    }
  }

  #emit(): void {
    if (this.#subscribers.size === 0) return;
    const snapshot = this.snapshot();
    for (const subscriber of this.#subscribers) {
      try {
        subscriber(snapshot);
      } catch (error) {
        this.#reportSubscriberFailure("a game update subscriber", error);
        // Bead pulp_wars-2yc.93: a subscriber that throws (a render) never
        // rejects an accepted command, never keeps the snapshot from the
        // subscribers after it, and never leaves the controller busy.
      }
    }
  }
}

function replayFromSaveV7(save: SaveEnvelopeV7): ReplayFileV7 {
  return {
    format: "pulp-wars-replay",
    version: 7,
    setup: save.setup,
    ...(save.start === undefined ? {} : { start: save.start }),
    commands: [...save.acceptedCommands],
    checkpoints:
      save.commandIndex === 0
        ? []
        : [{ index: save.commandIndex, stateHash: save.stateHash }],
  };
}

/** Whether `command` is exactly one of the commands `view` offers. */
export function commandIsOfferedV7(
  view: PlayerViewV7,
  command: CommandV7,
): boolean {
  let encoded: string;
  let kind: CommandV7["kind"];
  try {
    if (command === null || typeof command !== "object") return false;
    kind = command.kind;
    encoded = canonicalJson(command);
  } catch {
    return false;
  }
  return queryPlayerCommandsV7(view).some(
    (candidate) =>
      candidate.kind === kind &&
      (candidate === command && Object.isFrozen(candidate)
        ? true
        : canonicalJson(candidate) === encoded),
  );
}

function commandsSinceLastEndTurnV7(replay: ReplayFileV7 | null): number {
  if (replay === null) return 0;
  let accepted = 0;
  for (let index = replay.commands.length - 1; index >= 0; index -= 1) {
    const command = replay.commands[index];
    if (command?.kind === "END_TURN") break;
    accepted += 1;
  }
  return accepted;
}

function launchFailureV7(
  code: Extract<Ruleset7LaunchResult, { readonly ok: false }>["code"],
): Extract<Ruleset7LaunchResult, { readonly ok: false }> {
  const diagnostic =
    code === "CONTROLLER_DESTROYED"
      ? "The Ruleset 7 browser controller was destroyed."
      : code === "PRESERVED_SAVE_REQUIRES_DELETE"
        ? "The preserved incompatible or corrupt Ruleset 7 save must be explicitly deleted before starting a new match."
        : code === "STORED_MATCH_REQUIRES_REPLACE"
          ? "Starting a new Ruleset 7 match requires explicit replacement of this route's stored match."
          : code === "DUPLICATE_FACTION"
            ? "Every player must play a different faction."
            : "Ruleset 7 match generation rejected the setup.";
  return { ok: false, code, diagnostic };
}

function aiFailureV7(
  acceptedCommands: number,
  cancelled: boolean,
  reason: string,
): Extract<Ruleset7AiProgressResult, { readonly ok: false }> {
  return {
    ok: false,
    cancelled,
    acceptedCommands,
    diagnostic: `Ruleset 7 AI progression stopped: ${reason}.`,
  };
}

function safeDiagnosticV7(error: unknown): string {
  return error instanceof Error ? error.message : "Unknown controller error";
}

const deeplyFrozenBrowserValuesV7 = new WeakSet<object>();

function freezeBrowserValueV7<T>(value: T): T {
  if (typeof value !== "object" || value === null) return value;
  if (deeplyFrozenBrowserValuesV7.has(value)) return value;
  for (const child of Object.values(value)) freezeBrowserValueV7(child);
  const frozen = Object.isFrozen(value) ? value : Object.freeze(value);
  deeplyFrozenBrowserValuesV7.add(frozen);
  return frozen;
}
