import type { UnitId } from "../engine/model/ids";

/**
 * The ride (`pulp_wars-kali.4`, docs/architecture/NORMAL_AI.md "The AI's
 * Knights ride"): the search for the richest chain of kills of a unit with
 * Overrun (a Knight, a Scrap Buggy, a Tyrannosaurus), which attacks again
 * after every kill it advances from, or with Feast (a Vampire), which
 * attacks once more after its first.
 *
 * The search knows nothing of the game: it gets the kills on offer from each
 * tile (`links`) and walks them. What a kill does is read once per tile and
 * target by the caller (`ridePlanV7` in `v7.ts`) with the public preview.
 */

/** Kills from which a ride is worth the unit's turn before any other hit. */
export const RIDE_KILLS_V7 = 2;
/**
 * The next step of a ride: just above the step onto a center (1290), above every ordinary hit (1240, and 1280 for the
 * kill of a threat), below the relief of an own center and the blow that
 * empties a hostile one for a capture (1343 and up).
 */
export const RIDE_PRIORITY_V7 = 1292;
/** The hit of another unit that a ride needs first. */
export const RIDE_OPENING_PRIORITY_V7 = 1293;
/** The share of its price a rider that ends in lethal reach is taken to lose. */
export const RIDE_LOSS_PERCENT_V7 = 65;
/** Tiles the search visits for one rider, and for one start of it. */
export const RIDE_NODES_V7 = 2400;
export const RIDE_NODES_A_START_V7 = 300;
/** Ends of rides whose danger is weighed: the richest ones. */
export const RIDE_ENDS_V7 = 5;
/** Enemies a rider cannot kill that are tried as opened by another unit. */
export const RIDE_OPENINGS_V7 = 3;
/** The Coins an opening hit has to add to the ride. */
export const RIDE_OPENING_GAIN_V7 = 2;
/** A ride worth this many Coins empties a center nobody else can hold. */
export const RIDE_LEAVES_CENTER_VALUE_V7 = 20;

/** One kill on offer from a tile. */
export interface RideLinkV7 {
  readonly targetId: UnitId;
  /** The tile the rider stands on after the kill. */
  readonly end: string;
  /** Coins: the enemies that die, less the own units a blast kills. */
  readonly value: number;
  /** HP the kill costs the rider (a death blast). */
  readonly toll: number;
  /** The rider does not ride on (it did not advance). */
  readonly last: boolean;
  /** Other enemies the kill's blast kills. */
  readonly also: readonly UnitId[];
}

/** A tile the rider can begin from: where it stands, or a Move away. */
export interface RideStartV7<Command> {
  readonly links: readonly RideLinkV7[];
  /** The rider's first command when it begins with `link`. */
  readonly command: (link: RideLinkV7) => Command;
}

export interface RideV7<Command> {
  readonly command: Command;
  /** The targets in their order; `kills` counts the blasts' victims too. */
  readonly targets: readonly UnitId[];
  readonly dead: ReadonlySet<UnitId>;
  readonly kills: number;
  readonly value: number;
  readonly end: string;
  /** The rider's HP at the end; none left when a blast kills it. */
  readonly hp: number;
}

/**
 * The richest ride to each tile where one can end, in a fixed order (the
 * richest first, then more kills, then the first found). The next kill
 * tried is the one with the fewest kills after it, which finds a long way
 * through a crowd early, so a small number of tiles is enough.
 */
export function ridesV7<Command>(
  starts: readonly RideStartV7<Command>[],
  linksFrom: (tile: string, dead: ReadonlySet<UnitId>) => readonly RideLinkV7[],
  hp: number,
): RideV7<Command>[] {
  const best = new Map<string, RideV7<Command>>();
  const share = Math.min(
    RIDE_NODES_A_START_V7,
    Math.ceil(RIDE_NODES_V7 / Math.max(1, starts.length)),
  );
  for (const start of starts) {
    let nodes = share;
    const dead = new Set<UnitId>();
    const targets: UnitId[] = [];
    let first: Command | null = null;
    const walk = (
      links: readonly RideLinkV7[],
      value: number,
      left: number,
    ): void => {
      const open = links.filter((link) => !dead.has(link.targetId));
      const ordered =
        open.length < 2
          ? open
          : open
              .map((link) => ({
                link,
                onward: link.last
                  ? 0
                  : linksFrom(link.end, dead).filter(
                      (next) =>
                        next.targetId !== link.targetId &&
                        !dead.has(next.targetId),
                    ).length,
              }))
              .sort(
                (a, b) =>
                  Number(a.onward === 0) - Number(b.onward === 0) ||
                  a.onward - b.onward ||
                  b.link.value - a.link.value ||
                  a.link.targetId - b.link.targetId,
              )
              .map((item) => item.link);
      for (const link of ordered) {
        if (nodes <= 0) return;
        nodes -= 1;
        if (targets.length === 0) first = start.command(link);
        const victims = [link.targetId, ...link.also].filter(
          (id) => !dead.has(id),
        );
        for (const id of victims) dead.add(id);
        targets.push(link.targetId);
        const total = value + link.value;
        const after = left - link.toll;
        const known = best.get(link.end);
        if (
          known === undefined ||
          total > known.value ||
          (total === known.value && dead.size > known.kills)
        )
          best.set(link.end, {
            command: first as Command,
            targets: [...targets],
            dead: new Set(dead),
            kills: dead.size,
            value: total,
            end: link.end,
            hp: after,
          });
        if (!link.last && after > 0)
          walk(linksFrom(link.end, dead), total, after);
        targets.pop();
        for (const id of victims) dead.delete(id);
      }
    };
    walk(start.links, 0, hp);
  }
  return [...best.values()].sort(
    (a, b) => b.value - a.value || b.kills - a.kills,
  );
}
