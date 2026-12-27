import {
  bloodDebtTermsV7,
  crumbsBiteV7,
  type GameStateV7,
  type PlayerViewV7,
} from "../../src/engine/index";
import { checkedV7 } from "./v7-builders";
import { candyFieldV7 } from "./v7-candy";
import { seatIdV7, unitAtV7 } from "./v7-goblin-arena";
import { at } from "./v7-revision20";

/**
 * `view` with every Grave, Crumbs and blood debt of `state` put back, as if
 * its seat knew them all (hidden markers, `pulp_wars-nvoz`). Only for the
 * rules and AI values that stay live between two seats of one faction (a
 * headless mirror match), where `viewForV7` itself shows them.
 */
export function withAllMarkersV7(
  state: GameStateV7,
  view: PlayerViewV7,
): PlayerViewV7 {
  return {
    ...view,
    graves: state.graves,
    ninthUnit: {
      ...view.ninthUnit,
      wightGraves: state.ninthUnit.wightGraves,
    },
    crumbs: state.crumbs.map((entry) => ({
      ...entry,
      bite: crumbsBiteV7(state, entry.ownerId),
    })),
    ...(state.bloodDebts === undefined
      ? {}
      : {
          bloodDebts: state.bloodDebts.map((debt) => ({
            ...debt,
            ...bloodDebtTermsV7(state, debt),
          })),
        }),
  };
}

/** Where each marker of {@link everyMarkerFieldV7} lies. */
export const EVERY_MARKER_V7 = {
  grave: at(7, 5),
  wightGrave: at(8, 5),
  crumbs: at(7, 7),
  debtor: at(6, 6),
} as const;

/** Human, Undead, Candy, Dwarf: every marker lies on the board at once. */
export function everyMarkerFieldV7(
  aiMode: "RIVAL" | "COOPERATIVE" = "RIVAL",
): GameStateV7 {
  const state = candyFieldV7(
    [
      { seat: 0, role: "FIGHTER", at: EVERY_MARKER_V7.debtor },
      { seat: 1, role: "FIGHTER", at: at(9, 9) },
      { seat: 2, role: "FIGHTER", at: at(10, 9) },
      { seat: 3, role: "FIGHTER", at: at(9, 6) },
    ],
    {
      factions: ["ORIGINAL", "UNDEAD", "CANDY", "DWARF"],
      aiMode,
      crumbs: [{ at: EVERY_MARKER_V7.crumbs, role: "KNIGHT", seat: 2 }],
    },
  );
  return checkedV7({
    ...state,
    graves: [EVERY_MARKER_V7.grave, EVERY_MARKER_V7.wightGrave],
    ninthUnit: {
      ...state.ninthUnit,
      wightGraves: [
        { at: EVERY_MARKER_V7.wightGrave, ownerId: seatIdV7(state, 1) },
      ],
    },
    bloodDebts: [
      {
        playerId: seatIdV7(state, 3),
        unitId: unitAtV7(state, EVERY_MARKER_V7.debtor).id,
        coins: 5,
      },
    ],
  });
}
