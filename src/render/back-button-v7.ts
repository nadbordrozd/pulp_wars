/**
 * What the Android Back button does (bead pulp_wars-ckkt.1,
 * docs/ANDROID.md "The Back button"): it closes what is on top, one thing a
 * press; in a match with nothing open it asks before leaving; on a front
 * screen it goes one screen up; on the main menu it leaves the app.
 *
 * The decision is this pure function; the app view fills in the state and
 * carries the step out (`Ruleset7DomAppView.back`).
 */
export type BackStepV7 =
  /** A board waits for its art: nothing to close, nothing to leave. */
  | "WAIT"
  /** The victory wave plays: the Victory dialog comes at once. */
  | "SKIP_VICTORY_WAVE"
  /** An open list of a picker (New game's choices) closes. */
  | "CLOSE_LIST"
  /** One screen up from a front screen (a briefing, a mission list, ...). */
  | "FRONT_UP"
  /** The main menu: the app goes to the background. */
  | "LEAVE_APP"
  /** The "Save & quit?" question is answered with "Keep playing". */
  | "KEEP_PLAYING"
  /** The dialog on top closes. */
  | "CLOSE_DIALOG"
  /** The match is over: back to the main menu, as its own button does. */
  | "LEAVE_FINISHED_MATCH"
  /** "Game paused" after an error: back to the main menu. */
  | "LEAVE_PAUSED_MATCH"
  /** The match menu, a chooser, an aiming step or the selection closes. */
  | "CLOSE_ON_BOARD"
  /** Nothing is open: "Save & quit?" */
  | "ASK_TO_LEAVE";

export interface BackStateV7 {
  /** The loading plate is over the screen. */
  readonly waitingForArt: boolean;
  /** The board plays the victory wave before the Victory dialog. */
  readonly victoryWave: boolean;
  /** A picker's list is open. */
  readonly listOpen: boolean;
  /**
   * The front screen on show, or null in a match: `TOP` is the main menu
   * and the "Save can't be loaded" screen, which stands in for it.
   */
  readonly front: "TOP" | "BELOW" | null;
  readonly match: {
    readonly phase: "ACTIVE" | "COMPLETE" | "ERROR";
    /** The "Save & quit?" question is up. */
    readonly leaveQuestion: boolean;
    /**
     * The dialog on top: one the player may close, one that must be
     * answered (a city's reward), or the end of the match.
     */
    readonly dialog: "CLOSABLE" | "MANDATORY" | "RESULTS" | null;
    /** The match menu, a chooser, an aiming step or a selection. */
    readonly openOnBoard: boolean;
  } | null;
}

export function backStepV7(state: BackStateV7): BackStepV7 {
  if (state.victoryWave) return "SKIP_VICTORY_WAVE";
  if (state.waitingForArt) return "WAIT";
  if (state.listOpen) return "CLOSE_LIST";
  const { match } = state;
  if (match === null) return state.front === "BELOW" ? "FRONT_UP" : "LEAVE_APP";
  if (match.leaveQuestion) return "KEEP_PLAYING";
  if (match.dialog === "CLOSABLE") return "CLOSE_DIALOG";
  if (match.phase === "ERROR") return "LEAVE_PAUSED_MATCH";
  if (match.phase === "COMPLETE") return "LEAVE_FINISHED_MATCH";
  // A city's reward cannot be closed, only answered; the player may still
  // leave, and finds it again on return.
  if (match.dialog === "MANDATORY") return "ASK_TO_LEAVE";
  return match.openOnBoard ? "CLOSE_ON_BOARD" : "ASK_TO_LEAVE";
}
