/**
 * How a saved match gets from one ruleset to the next (`pulp_wars-ckkt.2`,
 * docs/architecture/SAVES.md).
 *
 * Every bump of `RULESET_7_ID` adds one step at the end of
 * {@link RULESET_STEPS_V7}, or players lose the match they are in the middle
 * of; `tests/unit/ruleset-steps-v7.test.ts` fails until it is there.
 */

/** A stored `GameStateV7` of an earlier ruleset, as JSON: nothing is typed. */
export type SavedStateV7 = Record<string, unknown>;

export type RulesetStepV7 = {
  readonly from: string;
  readonly to: string;
} & (
  | {
      /** Every state of `from` is a legal state of `to` as it stands. */
      readonly change: "STATE_UNCHANGED";
    }
  | {
      /** A field, a kind or a stored number changed: `migrate` rewrites it. */
      readonly change: "STATE_CHANGED";
      /**
       * Gets the stored state to itself, so it may change it in place, and
       * returns the state `to` expects. The ruleset ids are rewritten for
       * it. Throwing means that this match cannot go on.
       */
      readonly migrate: (state: SavedStateV7) => SavedStateV7;
    }
  | {
      /** No match can go on. The player is told; nothing is deleted. */
      readonly change: "INCOMPATIBLE";
    }
);

/**
 * The first ruleset whose saves are carried over; what was saved before it
 * has always been refused.
 */
export const FIRST_CARRIED_RULESET_V7 = "pulp-wars-poc-7r157";

/** 7r158: a unit no longer notes that it was healed this turn. */
function withoutHealedFlagsV7(state: SavedStateV7): SavedStateV7 {
  delete state.tossedThisTurn;
  const { units, giants, burrowed } = state as unknown as {
    units: SavedStateV7[];
    giants: { swallowed: { unit: SavedStateV7 }[] };
    burrowed: { unit: SavedStateV7 }[];
  };
  const offTheBoard = [...giants.swallowed, ...burrowed];
  for (const unit of [...units, ...offTheBoard.map((held) => held.unit)])
    delete (unit.activation as SavedStateV7).tendedThisTurn;
  return state;
}

/** One step per ruleset, oldest first. Steps are never edited or removed. */
export const RULESET_STEPS_V7: readonly RulesetStepV7[] = Object.freeze([
  {
    // `pulp_wars-moh3`: several healers may heal one unit in a turn, so
    // nothing notes any longer who was healed.
    from: "pulp-wars-poc-7r157",
    to: "pulp-wars-poc-7r158",
    change: "STATE_CHANGED",
    migrate: withoutHealedFlagsV7,
  },
]);

/** The steps from ruleset `from` to `to`, or null when a step is missing. */
export function rulesetRouteV7(
  from: string,
  to: string,
  steps: readonly RulesetStepV7[],
): readonly RulesetStepV7[] | null {
  const route: RulesetStepV7[] = [];
  let at = from;
  while (at !== to) {
    const step = steps.find((candidate) => candidate.from === at);
    if (step === undefined || route.includes(step)) return null;
    route.push(step);
    at = step.to;
  }
  return route;
}
