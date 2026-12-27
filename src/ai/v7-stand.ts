/**
 * The stand (`pulp_wars-kali.10`, docs/architecture/NORMAL_AI.md "A garrison
 * that holds"): which unit a city trains onto its center when the visible
 * enemies could kill the one that is there, or the one it would get.
 *
 * The choice knows nothing of the game: `standPlanV7` in `v7.ts` reads for
 * every unit on offer how much damage the visible enemies can do to it on
 * the center in one turn, as a share of its HP (`danger`: 1 and it can fall).
 */

/**
 * The next step of a stand: just before a threatened city's training (1260)
 * and the Field Defense of a threatened garrison (1265), so that this does
 * not take the Coins; after the kills of the units that threaten it (1280).
 */
export const STAND_PRIORITY_V7 = 1266;
/** A garrison in this danger can be killed next turn. */
export const STAND_FALLS_V7 = 1;
/** A better one is in at most this share of the danger. */
export const STAND_GAIN_V7 = 0.75;
/** The danger of an empty center whose city would train nobody. */
export const STAND_NOBODY_V7 = 2;

export interface StandOfferV7<Role> {
  readonly role: Role;
  /** Visible damage in one turn for each HP of the unit. */
  readonly danger: number;
  readonly cost: number;
}

/**
 * The unit in the least danger (then the cheapest, then the first), when that
 * is clearly less than the danger `now` of the garrison there is or comes.
 */
export function standChoiceV7<Role>(
  now: number,
  offers: readonly StandOfferV7<Role>[],
): StandOfferV7<Role> | null {
  if (now < STAND_FALLS_V7) return null;
  let best: StandOfferV7<Role> | null = null;
  for (const offer of offers) {
    if (offer.danger > STAND_GAIN_V7 * now) continue;
    if (
      best === null ||
      offer.danger < best.danger ||
      (offer.danger === best.danger && offer.cost < best.cost)
    )
      best = offer;
  }
  return best;
}
