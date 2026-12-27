import type { UnitId } from "../engine/model/ids";

/**
 * The relief (`pulp_wars-kali.6`, docs/architecture/NORMAL_AI.md "An enemy on
 * an own center dies first"): the cheapest set of hits that kills the enemy
 * standing on an own city center this turn.
 *
 * The search knows nothing of the game: it gets every hit an own unit can
 * make on the besieger, read once with the public preview (`reliefPlanV7` in
 * `v7.ts`), estimates what the later hits of a set do to the wounded target,
 * and returns the sets that should kill it, the cheapest first. The caller
 * plays a set through with exact previews before it believes it.
 */

/** The next step of a relief: before everything but a mandatory choice. */
export const RELIEF_PRIORITY_V7 = 4100;
/** Own units in reach of one besieger that are considered, the best first. */
export const RELIEF_UNITS_V7 = 12;
/** Tiles tried for one of them. */
export const RELIEF_TILES_V7 = 3;
/** The tiles in range a unit's hit is previewed from. */
export const RELIEF_PREVIEWS_V7 = 8;
/** Hits in one set. */
export const RELIEF_HITS_V7 = 9;
/** Nodes of one search, and the sets it returns. */
export const RELIEF_NODES_V7 = 6000;
export const RELIEF_SETS_V7 = 8;
/** Besieged centers planned together, the dearest first. */
export const RELIEF_CENTERS_V7 = 3;
/** Damage a hit gains, about, for each point of Attack its helpers add. */
export const RELIEF_HELP_V7 = 3;
/** Coins a unit's turn is worth: the fewer units, the better. */
export const RELIEF_HIT_COST_V7 = 1;
/**
 * A Move before the hit costs a little, so the unit that has made its Move
 * is the cheaper one from then on and the plan does not change its mind.
 */
export const RELIEF_MOVE_COST_V7 = 0.25;
/** Coins off for a last blow that puts its unit on the center. */
export const RELIEF_HOLDS_VALUE_V7 = 2;
/** Coins for a target that is only pushed off the center, and lives. */
export const RELIEF_PUSH_COST_V7 = 4;
/** Coins a city level is worth when a relief leaves another center open. */
export const RELIEF_LEVEL_COST_V7 = 5;

/** One hit on offer: from where the unit stands, or after one Move. */
export interface ReliefHitV7 {
  readonly unitId: UnitId;
  /** The tile it hits from; no other unit of the set may stand there. */
  readonly tile: string;
  /** HP and Shield it takes off the unhurt target. */
  readonly damage: number;
  /** The same against a target without Defense: what it nears as it dies. */
  readonly most: number;
  /** Coins: the HP the answer takes, a center left, the unit's turn. */
  readonly cost: number;
  /** What the unit loses to the answer (no answer: 0). */
  readonly answer: number;
  /** The last blow puts the unit on the center. */
  readonly advances: boolean;
  /** Whatever its HP, the target is off the center after this hit. */
  readonly removes: boolean;
  /**
   * The help it gives the other hits of its set (all Moves come first): a
   * Goblin that walks up beside the target (Gang Up), a dinosaur (Pack Hunt).
   */
  readonly helps: number;
  /** Damage it gains, about, for each point of help, and how many count. */
  readonly gang: number;
  readonly gangLimit: number;
}

export interface ReliefSetV7<Hit extends ReliefHitV7> {
  /** In the order they are to be made: the last one kills. */
  readonly hits: readonly Hit[];
  readonly cost: number;
}

/** What `hit` does to the target when `left` of its `hp` remain. */
export function reliefDamageV7(
  hit: Pick<ReliefHitV7, "damage" | "most">,
  hp: number,
  left: number,
): number {
  if (hit.damage <= 0 || hit.most <= hit.damage) return hit.damage;
  return hit.most / (1 + ((hit.most / hit.damage - 1) * left) / hp);
}

/**
 * The sets of hits that should kill a target of `hp`, the cheapest first
 * (then fewer hits, then the first found). Hits that draw no answer come
 * first and the one that would suffer most comes last, because the blow that
 * kills is not answered.
 */
export function reliefSetsV7<Hit extends ReliefHitV7>(
  hits: readonly Hit[],
  hp: number,
): readonly ReliefSetV7<Hit>[] {
  const byUnit = new Map<UnitId, Hit[]>();
  for (const hit of hits) {
    const known = byUnit.get(hit.unitId);
    if (known === undefined) byUnit.set(hit.unitId, [hit]);
    else known.push(hit);
  }
  const units = [...byUnit.values()]
    .map((options) =>
      options
        .sort(
          (a, b) =>
            Number(b.removes) - Number(a.removes) ||
            b.damage - a.damage ||
            a.cost - b.cost,
        )
        .slice(0, RELIEF_TILES_V7),
    )
    .sort(
      (a, b) =>
        Number(b[0]?.removes) - Number(a[0]?.removes) ||
        (b[0]?.damage ?? 0) - (a[0]?.damage ?? 0) ||
        (a[0]?.unitId ?? 0) - (b[0]?.unitId ?? 0),
    )
    .slice(0, RELIEF_UNITS_V7)
    .sort(
      (a, b) =>
        (a[0]?.answer ?? 0) - (b[0]?.answer ?? 0) ||
        Number(a[0]?.advances) - Number(b[0]?.advances) ||
        (a[0]?.unitId ?? 0) - (b[0]?.unitId ?? 0),
    );
  const found: ReliefSetV7<Hit>[] = [];
  const chosen: Hit[] = [];
  const worst = (): number =>
    found.length < RELIEF_SETS_V7
      ? Number.POSITIVE_INFINITY
      : (found.at(-1)?.cost ?? 0);
  const add = (cost: number): void => {
    // The same units from other tiles are no other set: the cheaper stays.
    const twin = found.findIndex(
      (set) =>
        set.hits.length === chosen.length &&
        set.hits.every((hit, index) => hit.unitId === chosen[index]?.unitId),
    );
    if (twin >= 0) {
      if ((found[twin]?.cost ?? 0) <= cost) return;
      found.splice(twin, 1);
    }
    const at = found.findIndex(
      (set) =>
        set.cost > cost ||
        (set.cost === cost && set.hits.length > chosen.length),
    );
    found.splice(at < 0 ? found.length : at, 0, { hits: [...chosen], cost });
    if (found.length > RELIEF_SETS_V7) found.pop();
  };
  // Help comes from the whole set, so it is assumed first and then asked for.
  const most = hits.some((hit) => hit.gang > 0)
    ? Math.min(
        3,
        units.reduce(
          (sum, options) =>
            sum + Math.max(0, ...options.map((hit) => hit.helps)),
          0,
        ),
      )
    : 0;
  for (let help = 0; help <= most; help += 1) {
    let nodes = RELIEF_NODES_V7;
    const walk = (
      from: number,
      left: number,
      cost: number,
      helped: number,
    ): void => {
      for (let index = from; index < units.length; index += 1)
        for (const hit of units[index] ?? []) {
          if (nodes <= 0) return;
          nodes -= 1;
          if (chosen.some((other) => other.tile === hit.tile)) continue;
          const dealt =
            reliefDamageV7(hit, hp, left) +
            hit.gang * Math.min(hit.gangLimit, Math.max(0, help - hit.helps));
          const kills = hit.removes || dealt + 0.5 >= left;
          // The blow that kills is not answered.
          const total =
            cost +
            hit.cost -
            (kills ? hit.answer : 0) -
            (kills && hit.advances ? RELIEF_HOLDS_VALUE_V7 : 0);
          if (total >= worst()) continue;
          chosen.push(hit);
          if (kills) {
            if (helped + hit.helps >= help) add(total);
          } else if (chosen.length < RELIEF_HITS_V7)
            walk(
              index + 1,
              left - Math.max(1, Math.round(dealt)),
              total,
              helped + hit.helps,
            );
          chosen.pop();
        }
    };
    walk(0, hp, 0, 0);
  }
  return found;
}
