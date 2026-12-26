import type { CoordV7 } from "../engine/v7/types";

/**
 * The ways on foot (`pulp_wars-3s1c`): what lies between a unit and the
 * enemy it is measured against.
 *
 * The army rules measured every distance in a straight line. On a map with
 * lakes and Mountains that counted a unit across the water as "coming" to a
 * battle it could not walk to, pulled it to the shore, and forbade it the
 * way round (which begins by walking away). In the user's game against four
 * allies two of them stood 11 and 8 units strong for about six rounds,
 * partly for this reason.
 *
 * Everything here is read from the public view, and an unexplored tile
 * counts as open, so only known water and Mountains are in the way.
 */

/** What stands on a tile, as far as a walker is concerned. */
export const WAY_CLOSED_V7 = 0;
export const WAY_OPEN_V7 = 1;
export const WAY_MOUNTAIN_V7 = 2;
export const WAY_ICE_V7 = 4;
export const WAY_SHALLOW_V7 = 8;

export interface WayBoardV7 {
  readonly width: number;
  readonly height: number;
  /** One of the `WAY_*` kinds for every tile. */
  readonly kinds: Uint8Array;
}

/**
 * The steps on foot from every tile to the nearest of `goals`, over the
 * kinds of `mask`; -1 where no way leads there. A goal itself may be of any
 * kind: a unit stands on it.
 */
export function wayStepsV7(
  board: WayBoardV7,
  goals: readonly CoordV7[],
  mask: number,
): Int16Array {
  const { width, height, kinds } = board;
  const steps = new Int16Array(width * height).fill(-1);
  const queue = new Int32Array(width * height);
  let tail = 0;
  for (const goal of goals) {
    const index = goal.y * width + goal.x;
    if (steps[index] === 0) continue;
    steps[index] = 0;
    queue[tail] = index;
    tail += 1;
  }
  for (let head = 0; head < tail; head += 1) {
    const current = queue[head] as number;
    const next = (steps[current] as number) + 1;
    const x = current % width;
    const y = (current - x) / width;
    for (
      let ny = Math.max(0, y - 1);
      ny <= Math.min(height - 1, y + 1);
      ny += 1
    )
      for (
        let nx = Math.max(0, x - 1);
        nx <= Math.min(width - 1, x + 1);
        nx += 1
      ) {
        const index = ny * width + nx;
        if (steps[index] !== -1 || ((kinds[index] as number) & mask) === 0)
          continue;
        steps[index] = next;
        queue[tail] = index;
        tail += 1;
      }
  }
  return steps;
}

/**
 * Whether the straight walk from `from` to `to` (diagonally, then along the
 * row or column) is open: then no search is needed, the way is the straight
 * line. The end itself may be of any kind.
 */
export function wayStraightV7(
  board: WayBoardV7,
  from: CoordV7,
  to: CoordV7,
  mask: number,
): boolean {
  let { x, y } = from;
  for (;;) {
    x += Math.sign(to.x - x);
    y += Math.sign(to.y - y);
    if (x === to.x && y === to.y) return true;
    if (((board.kinds[y * board.width + x] as number) & mask) === 0)
      return false;
  }
}

/**
 * A way is a real detour, and its end no part of the same battle, when it
 * is this many steps longer than the straight line.
 */
export const WAY_DETOUR_STEPS_V7 = 3;

/**
 * Engineering opens a Mountain way for a unit whose way on foot is this
 * many steps longer than the one over the Mountains.
 */
export const WAY_MOUNTAIN_GAIN_STEPS_V7 = 5;

/** The fewest units the Mountains must hold up before Engineering is due. */
export const WAY_HELD_UP_UNITS_V7 = 3;

/**
 * Whether the Mountains hold a unit up: it has a way over them to an enemy
 * city, and either no way round, or one `WAY_MOUNTAIN_GAIN_STEPS_V7` longer,
 * or it stands in a queue: every step nearer on foot is taken by a friendly
 * unit, and a step over the Mountains that is no longer is free.
 */
export function mountainsHoldUpV7(input: {
  readonly board: WayBoardV7;
  readonly at: CoordV7;
  /** Steps to the nearest enemy city on foot, and over the Mountains. */
  readonly onFoot: Int16Array;
  readonly overMountains: Int16Array;
  /** Tiles a friendly unit stands on. */
  readonly taken: ReadonlySet<number>;
}): boolean {
  const { board, at, onFoot, overMountains, taken } = input;
  const { width, height } = board;
  const here = at.y * width + at.x;
  const foot = onFoot[here] as number;
  const over = overMountains[here] as number;
  if (over < 0) return false;
  if (foot < 0 || foot >= over + WAY_MOUNTAIN_GAIN_STEPS_V7) return true;
  // Beside the city there is no queue, only a siege.
  if (foot <= 2) return false;
  let freeOver = false;
  for (let dy = -1; dy <= 1; dy += 1)
    for (let dx = -1; dx <= 1; dx += 1) {
      const x = at.x + dx;
      const y = at.y + dy;
      if ((dx === 0 && dy === 0) || x < 0 || y < 0 || x >= width || y >= height)
        continue;
      const index = y * width + x;
      if (taken.has(index)) continue;
      const next = onFoot[index] as number;
      if (next >= 0 && next < foot) return false;
      const nextOver = overMountains[index] as number;
      if (nextOver >= 0 && nextOver < foot) freeOver = true;
    }
  return freeOver;
}
