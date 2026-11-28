import { nextBounded, randomState } from "../random/random";
import type { CoordV7, RandomStateV7 } from "./types";

/**
 * Fjords (`pulp_wars-muq2`, `pulp-wars-poc-7r147`,
 * docs/product/RULESET_7_MAP_SCALE.md section 5.9): the land mask and the
 * shape checks of the Fjords map type. One landmass with sea all round it,
 * cut by long, bent, sometimes branching inlets that run in from the sea
 * toward the middle.
 *
 * The mask draws nothing from the match stream: its own Mulberry32 stream is
 * seeded from the topology draw of the corner tile (the draws every water map
 * already makes, one per tile), and the shore noise is built from the same
 * draws by the caller. Only integers and `Math.sqrt` decide a tile, so every
 * browser builds the same map.
 */

/** One domain of the capital grid, as its first and last column and row. */
export interface FjordDomainV7 {
  readonly x0: number;
  readonly x1: number;
  readonly y0: number;
  readonly y1: number;
}

export interface FjordsMaskV7 {
  /** The land tiles as `y,x` keys, exactly the asked land count. */
  readonly land: Set<string>;
  /** The water tiles each carved fjord took, in the order carved. */
  readonly fjords: readonly (readonly CoordV7[])[];
}

/**
 * The most seats for which every Fjords capital is guaranteed a Port site in
 * its starting territory (section 5.9): 4 on 11 x 11, 5 on 14, 6 on 16, and
 * every seat count on 20 and 25. With more seats on a small board the
 * capitals' spacing leaves too few coast tiles to choose from, so the capital
 * search only prefers them.
 */
export function fjordPortSeatsV7(width: number): number {
  return width <= 11 ? 4 : width <= 14 ? 5 : width <= 16 ? 6 : 9;
}

/** The fewest and most fjords a board of this width aims for. */
export function fjordCountRangeV7(width: number): readonly [number, number] {
  return width <= 11
    ? [2, 2]
    : width <= 14
      ? [3, 4]
      : width <= 16
        ? [4, 4]
        : width <= 20
          ? [5, 6]
          : [6, 8];
}

/**
 * The most fjords the seats' separating inlets may raise the count to. The
 * 11 x 11 board plans its two on its own ({@link carveSmall}).
 */
function fjordCountMaximumV7(width: number): number {
  return width <= 14 ? 5 : width <= 16 ? 6 : width <= 20 ? 8 : 9;
}

/**
 * The sail-or-walk measure (section 5.9): two land tiles beside one fjord
 * where the walk round its head is at least {@link FJORD_DETOUR_RATIO_V7}
 * times the trip across by sea and longer than it by at least
 * `fjordDetourGainV7(width)` steps.
 */
export const FJORD_DETOUR_RATIO_V7 = 2;

export function fjordDetourGainV7(width: number): number {
  return width <= 11 ? 4 : width <= 14 ? 5 : width <= 16 ? 6 : 7;
}

/** The fewest fjords of a board that must pass the sail-or-walk measure. */
export function fjordDetourMinimumV7(width: number): number {
  return width <= 11 ? 1 : width <= 16 ? 2 : width <= 20 ? 3 : 4;
}

/**
 * The 64 directions of the compass as integer vectors 1000 long, clockwise
 * on the board from east (`y` grows downward).
 */
const DIRECTIONS_V7: readonly (readonly [number, number])[] = [
  [1000, 0],
  [995, 98],
  [981, 195],
  [957, 290],
  [924, 383],
  [882, 471],
  [831, 556],
  [773, 634],
  [707, 707],
  [634, 773],
  [556, 831],
  [471, 882],
  [383, 924],
  [290, 957],
  [195, 981],
  [98, 995],
  [0, 1000],
  [-98, 995],
  [-195, 981],
  [-290, 957],
  [-383, 924],
  [-471, 882],
  [-556, 831],
  [-634, 773],
  [-707, 707],
  [-773, 634],
  [-831, 556],
  [-882, 471],
  [-924, 383],
  [-957, 290],
  [-981, 195],
  [-995, 98],
  [-1000, 0],
  [-995, -98],
  [-981, -195],
  [-957, -290],
  [-924, -383],
  [-882, -471],
  [-831, -556],
  [-773, -634],
  [-707, -707],
  [-634, -773],
  [-556, -831],
  [-471, -882],
  [-383, -924],
  [-290, -957],
  [-195, -981],
  [-98, -995],
  [0, -1000],
  [98, -995],
  [195, -981],
  [290, -957],
  [383, -924],
  [471, -882],
  [556, -831],
  [634, -773],
  [707, -707],
  [773, -634],
  [831, -556],
  [882, -471],
  [924, -383],
  [957, -290],
  [981, -195],
  [995, -98],
];
const TURN = DIRECTIONS_V7.length;
/** How far the shore noise pushes the outer coast, in half-widths. */
const COAST_NOISE_V7 = 0.45;
/** How much a tile's score drops for each land neighbour already grown. */
const COAST_COHESION_V7 = 0.05;
/** Two fjords keep this many land tiles between them away from the coast. */
const PENINSULA_MINIMUM_V7 = 3;
/** Parameter tries of one fjord before the board does without it. */
const FJORD_TRIES_V7 = 24;

interface Point {
  readonly x: number;
  readonly y: number;
}

interface Plan {
  /** The direction (in 64ths of a turn) of the mouth, and its play. */
  readonly angle: number;
  readonly play: number;
  /** Between two seats: carved first and longest. */
  readonly between: boolean;
}

const key = (at: CoordV7): string => `${at.y},${at.x}`;
const chebyshev = (a: CoordV7, b: CoordV7): number =>
  Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));

function direction(index: number): Point {
  const entry = DIRECTIONS_V7[((index % TURN) + TURN) % TURN] as readonly [
    number,
    number,
  ];
  return { x: entry[0] / 1000, y: entry[1] / 1000 };
}

/** The direction index nearest to a vector (the lowest index on a tie). */
function angleOf(x: number, y: number): number {
  let best = 0;
  let bestDot = Number.NEGATIVE_INFINITY;
  DIRECTIONS_V7.forEach(([dx, dy], index) => {
    const dot = dx * x + dy * y;
    if (dot > bestDot) {
      best = index;
      bestDot = dot;
    }
  });
  return best;
}

/** A small stream of its own: integers in `[low, high]` and coin flips. */
class Dice {
  #random: RandomStateV7;
  constructor(seed: number) {
    this.#random = randomState(seed);
  }
  int(low: number, high: number): number {
    if (high <= low) return low;
    const draw = nextBounded(this.#random, high - low + 1);
    this.#random = draw.random;
    return low + draw.value;
  }
  /** True with the chance `percent` in 100. */
  chance(percent: number): boolean {
    return this.int(0, 99) < percent;
  }
  /** A number in `[low, high]` in hundredths of the range. */
  between(low: number, high: number): number {
    return low + ((high - low) * this.int(0, 100)) / 100;
  }
}

/**
 * The mouths of the fjords: first one between every two neighbouring seats'
 * capital domains, so that neighbours stand on different peninsulas, then
 * the rest in the widest gaps left.
 */
function planFjords(
  width: number,
  domains: readonly FjordDomainV7[],
  dice: Dice,
): readonly Plan[] {
  const half = (width - 1) / 2;
  // Seven seats or more fill every side of the board: one inlet from each
  // side, which leaves the corner seats their land.
  if (domains.length >= 7)
    return [0, 1, 2, 3].map((side) => ({
      angle: (side * TURN) / 4,
      play: 3,
      between: true,
    }));
  const seats = [
    ...new Set(
      domains.flatMap((domain) => {
        const x = (domain.x0 + domain.x1) / 2 - half;
        const y = (domain.y0 + domain.y1) / 2 - half;
        // The centre domain of nine seats points nowhere.
        return Math.abs(x) < 1 && Math.abs(y) < 1 ? [] : [angleOf(x, y)];
      }),
    ),
  ].sort((a, b) => a - b);
  let separators: Plan[] = seats.map((angle, index) => {
    const next = seats[(index + 1) % seats.length] as number;
    const gap = (next - angle + TURN) % TURN || TURN;
    let middle = (angle + Math.floor(gap / 2)) % TURN;
    // Between two seats on opposite corners the halfway line runs into a
    // corner, which is open sea already: the inlet comes in from a side.
    if (gap === TURN / 2 && width <= 16 && middle % (TURN / 4) !== 0)
      middle = (middle + (dice.chance(50) ? TURN / 8 : TURN - TURN / 8)) % TURN;
    return {
      angle: middle,
      play: Math.max(1, Math.floor(gap / 8)),
      between: true,
    };
  });
  const [fewest, most] = fjordCountRangeV7(width);
  const count = Math.min(
    fjordCountMaximumV7(width),
    Math.max(dice.int(fewest, most), separators.length),
  );
  // Too many seats for the board: a random choice of the separators.
  while (separators.length > count) {
    const drop = dice.int(0, separators.length - 1);
    separators = separators.filter((_, index) => index !== drop);
  }
  const plans = [...separators];
  while (plans.length < count) {
    const angles = plans.map((plan) => plan.angle).sort((a, b) => a - b);
    let widest: { from: number; gap: number }[] = [{ from: 0, gap: TURN }];
    if (angles.length > 0) {
      widest = [];
      let best = -1;
      angles.forEach((angle, index) => {
        const next = angles[(index + 1) % angles.length] as number;
        const gap = (next - angle + TURN) % TURN || TURN;
        if (gap > best) {
          best = gap;
          widest = [];
        }
        if (gap === best) widest.push({ from: angle, gap });
      });
    }
    const pick = widest[dice.int(0, widest.length - 1)] as {
      from: number;
      gap: number;
    };
    plans.push({
      angle:
        (pick.from + Math.round(pick.gap * dice.between(0.38, 0.62))) % TURN,
      play: Math.max(1, Math.floor(pick.gap / 8)),
      between: false,
    });
  }
  return plans;
}

/** The tiles from `a` to `b` in orthogonal steps, `b` included. */
function steps(a: CoordV7, b: CoordV7): CoordV7[] {
  const dx = Math.abs(b.x - a.x);
  const dy = Math.abs(b.y - a.y);
  const sx = Math.sign(b.x - a.x);
  const sy = Math.sign(b.y - a.y);
  const path: CoordV7[] = [];
  let x = a.x;
  let y = a.y;
  for (let ix = 0, iy = 0; ix < dx || iy < dy;) {
    if (iy >= dy || (ix < dx && (1 + 2 * ix) * dy < (1 + 2 * iy) * dx)) {
      x += sx;
      ix += 1;
    } else {
      y += sy;
      iy += 1;
    }
    path.push({ x, y });
  }
  return path;
}

/**
 * The brush positions (top-left tiles of a `size` square centred on the
 * line) along a polyline, in orthogonal steps, so that the water carved by
 * any two neighbouring positions overlaps on a full side: never narrower
 * than the brush, and no diagonal gap.
 */
function brushLine(points: readonly Point[], size: number): CoordV7[] {
  const shift = (size - 2) / 2;
  const corner = (point: Point): CoordV7 => ({
    x: Math.floor(point.x - shift),
    y: Math.floor(point.y - shift),
  });
  const line: CoordV7[] = [corner(points[0] as Point)];
  for (const point of points.slice(1))
    line.push(...steps(line.at(-1) as CoordV7, corner(point)));
  return line;
}

/** One step of an inlet: the water a brush position takes. */
interface Stamp {
  readonly at: CoordV7;
  readonly size: number;
}

function stampCells(width: number, stamp: Stamp): CoordV7[] {
  const cells: CoordV7[] = [];
  for (let dy = 0; dy < stamp.size; dy += 1)
    for (let dx = 0; dx < stamp.size; dx += 1) {
      const x = stamp.at.x + dx;
      const y = stamp.at.y + dy;
      if (x >= 0 && y >= 0 && x < width && y < width) cells.push({ x, y });
    }
  return cells;
}

/**
 * Whether new water keeps the middle of the board whole and keeps a
 * peninsula of {@link PENINSULA_MINIMUM_V7} tiles from every other fjord
 * where both run through the body of the land.
 */
function waterFits(
  width: number,
  cells: readonly CoordV7[],
  others: readonly (readonly CoordV7[])[],
): boolean {
  const half = (width - 1) / 2;
  // On the smallest board only the middle tile itself is kept.
  const core = width <= 11 ? 0 : Math.max(1, width * 0.09);
  const inner = (at: CoordV7): boolean =>
    Math.max(Math.abs(at.x - half), Math.abs(at.y - half)) <= half * 0.68;
  for (const at of cells) {
    if (Math.max(Math.abs(at.x - half), Math.abs(at.y - half)) <= core)
      return false;
    const atInner = inner(at);
    for (const other of others)
      for (const near of other) {
        const gap = chebyshev(at, near) - 1;
        if (gap < PENINSULA_MINIMUM_V7 && (atInner || inner(near)))
          return false;
      }
  }
  return true;
}

interface Carve {
  readonly cells: CoordV7[];
  /** The brush positions taken, mouth first: where a branch may leave. */
  readonly line: CoordV7[];
  /** How far (Chebyshev) the head stands from the middle of the board. */
  readonly reach: number;
}

/**
 * Carves along `stamps` from the mouth for as long as the water fits: an
 * inlet that would run into another stops short of it.
 */
function carveWhileFits(
  width: number,
  stamps: readonly Stamp[],
  others: readonly (readonly CoordV7[])[],
): Carve {
  const half = (width - 1) / 2;
  const cells = new Map<string, CoordV7>();
  const line: CoordV7[] = [];
  let reach = half;
  for (const stamp of stamps) {
    const fresh = stampCells(width, stamp).filter((at) => !cells.has(key(at)));
    if (!waterFits(width, fresh, others)) break;
    for (const at of fresh) {
      cells.set(key(at), at);
      reach = Math.min(
        reach,
        Math.max(Math.abs(at.x - half), Math.abs(at.y - half)),
      );
    }
    line.push(stamp.at);
  }
  return { cells: [...cells.values()], line, reach };
}

/**
 * One try of a fjord from the coast at `plan` toward the middle: the stamps
 * of its whole course, mouth first.
 */
function fjordStamps(
  width: number,
  plan: Plan,
  swirl: number,
  crowded: boolean,
  dice: Dice,
): readonly Stamp[] {
  const half = (width - 1) / 2;
  const mouthAngle = plan.angle + dice.int(-plan.play, plan.play);
  const out = direction(mouthAngle);
  const reach = half / Math.max(Math.abs(out.x), Math.abs(out.y));
  const start = { x: half + out.x * reach, y: half + out.y * reach };
  // The head stands well past half way in, off the line to the middle.
  const headAngle = mouthAngle + swirl + dice.int(-4, 4);
  const head = direction(headAngle);
  // With five or more inlets between seats they stop a little sooner, so
  // that all of them fit and every seat keeps a coast.
  const radius = crowded
    ? dice.between(Math.max(3, half * 0.46), Math.max(3.5, half * 0.6))
    : plan.between
      ? dice.between(Math.max(2.2, half * 0.28), Math.max(2.7, half * 0.44))
      : dice.between(Math.max(2.4, half * 0.36), Math.max(3, half * 0.52));
  const end = { x: half + head.x * radius, y: half + head.y * radius };
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const length = Math.sqrt(dx * dx + dy * dy);
  const bends = dice.int(1, 2);
  const side = dice.chance(50) ? 1 : -1;
  const points: Point[] = [start];
  for (let bend = 1; bend <= bends; bend += 1) {
    const along = bend / (bends + 1) + dice.between(-0.09, 0.09);
    const off =
      length * dice.between(0.1, 0.25) * (bend % 2 === 1 ? side : -side);
    const clamp = (value: number): number =>
      Math.min(width - 2, Math.max(1, value));
    points.push({
      x: clamp(start.x + dx * along - (dy / length) * off),
      y: clamp(start.y + dy * along + (dx / length) * off),
    });
  }
  points.push(end);
  const stamps: Stamp[] = [];
  // Some fjords open wide: three tiles across over the outer stretch. Only
  // where they run near a row or a column: a wide diagonal would be a bay.
  if (
    Math.min(Math.abs(dx), Math.abs(dy)) * 2 <
      Math.max(Math.abs(dx), Math.abs(dy)) &&
    dice.chance(width <= 16 ? 30 : 45)
  ) {
    const wide = brushLine(points, 3);
    const narrow = brushLine(points, 2);
    const share = dice.between(0.25, 0.55);
    const split = Math.ceil(wide.length * share);
    for (const at of wide.slice(0, split)) stamps.push({ at, size: 3 });
    // The narrow course takes over where the wide one leaves off.
    const from = Math.min(
      narrow.length - 1,
      Math.floor((narrow.length * split) / wide.length),
    );
    for (const at of narrow.slice(Math.max(0, from - 1)))
      stamps.push({ at, size: 2 });
  } else for (const at of brushLine(points, 2)) stamps.push({ at, size: 2 });
  return stamps;
}

/**
 * The inlets of the smallest board, where there is room for no slant and
 * no third: two straight inlets, two tiles wide, in from two opposite sides,
 * each up to six tiles in from the edge (the second stops short of the
 * first), either perhaps stepping a tile aside near its mouth. Each leaves
 * three rows of land or more beside it.
 */
function carveSmall(
  width: number,
  dice: Dice,
): readonly (readonly CoordV7[])[] {
  const upright = dice.chance(50);
  const first = dice.chance(50) ? 1 : -1;
  const fjords: CoordV7[][] = [];
  for (const end of [first, -first]) {
    let lateral = dice.int(4, width - 6);
    const depth = dice.int(4, 6);
    const jogAt = dice.chance(40) ? 2 : -1;
    const stamps: Stamp[] = [];
    const push = (step: number): void => {
      // The top-left tile of a brush `step` tiles in from the side.
      const deep = end === 1 ? step : width - 2 - step;
      stamps.push({
        at: upright ? { x: lateral, y: deep } : { x: deep, y: lateral },
        size: 2,
      });
    };
    for (let step = 0; step < depth; step += 1) {
      push(step);
      if (step === jogAt) {
        lateral += lateral === 4 ? 1 : -1;
        push(step);
      }
    }
    const carve = carveWhileFits(width, stamps, fjords);
    if (carve.cells.length > 0) fjords.push(carve.cells);
  }
  return fjords;
}

/** One try of a side arm leaving a fjord part of the way in. */
function branchStamps(
  width: number,
  line: readonly CoordV7[],
  dice: Dice,
): readonly Stamp[] {
  const from = Math.floor(line.length * dice.between(0.3, 0.68));
  const at = line[from] as CoordV7;
  const before = line[Math.max(0, from - 3)] as CoordV7;
  const after = line[Math.min(line.length - 1, from + 3)] as CoordV7;
  const heading = angleOf(after.x - before.x, after.y - before.y);
  const turn = dice.int(11, 16) * (dice.chance(50) ? 1 : -1);
  const arm = direction(heading + turn);
  const length = dice.between(3, Math.max(3.5, width * 0.27));
  const origin = { x: at.x + 0.5, y: at.y + 0.5 };
  const middle = direction(heading + turn - dice.int(-6, 6));
  const points = [
    origin,
    {
      x: origin.x + arm.x * length * 0.55,
      y: origin.y + arm.y * length * 0.55,
    },
    {
      x: origin.x + arm.x * length * 0.55 + middle.x * length * 0.45,
      y: origin.y + arm.y * length * 0.55 + middle.y * length * 0.45,
    },
  ];
  const stamps: Stamp[] = [];
  for (const position of brushLine(points, 2)) {
    // An arm stops short of the coast, so it never cuts its headland off.
    if (
      position.x < 3 ||
      position.y < 3 ||
      position.x > width - 5 ||
      position.y > width - 5
    )
      break;
    stamps.push({ at: position, size: 2 });
  }
  return stamps;
}

function carveAll(
  width: number,
  domains: readonly FjordDomainV7[],
  dice: Dice,
): readonly (readonly CoordV7[])[] {
  if (width <= 11) return carveSmall(width, dice);
  const half = (width - 1) / 2;
  const plans = [...planFjords(width, domains, dice)];
  // Carved in a random order, so no side always gets the long one; the
  // inlets between two seats first.
  for (let index = plans.length - 1; index > 0; index -= 1) {
    const other = dice.int(0, index);
    const swap = plans[index] as Plan;
    plans[index] = plans[other] as Plan;
    plans[other] = swap;
  }
  plans.sort((a, b) => Number(b.between) - Number(a.between));
  // On some boards every fjord leans the same way round.
  const swirl = dice.chance(40)
    ? dice.int(3, 7) * (dice.chance(50) ? 1 : -1)
    : 0;
  const crowded = plans.filter((plan) => plan.between).length >= 5;
  const fjords: CoordV7[][] = [];
  const lines: (readonly CoordV7[])[] = [];
  // The head of an inlet must reach this near the middle.
  const deepest = Math.max(2.5, half * 0.62);
  for (const plan of plans) {
    // The deepest of a few courses, the first that goes all the way to half
    // way in or further.
    let best: Carve | null = null;
    for (let attempt = 0; attempt < FJORD_TRIES_V7; attempt += 1) {
      const carve = carveWhileFits(
        width,
        fjordStamps(width, plan, swirl, crowded, dice),
        fjords,
      );
      if (carve.reach > deepest) continue;
      if (best === null || carve.reach < best.reach) best = carve;
      if (attempt >= 5) break;
    }
    if (best === null) continue;
    fjords.push(best.cells);
    lines.push(best.line);
  }
  fjords.forEach((fjord, index) => {
    if (!dice.chance(width <= 14 ? 40 : 60)) return;
    const others = fjords.filter((_, other) => other !== index);
    for (let attempt = 0; attempt < 8; attempt += 1) {
      const carve = carveWhileFits(
        width,
        branchStamps(width, lines[index] ?? [], dice),
        others,
      );
      const taken = new Set(fjord.map(key));
      const fresh = carve.cells.filter((at) => !taken.has(key(at)));
      if (fresh.length < 4) continue;
      fjord.push(...fresh);
      break;
    }
  });
  return fjords;
}

const STEPS4: readonly (readonly [number, number])[] = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];

/**
 * Grows the land round the middle of the board, off the edge ring and the
 * carved water, to exactly `count` tiles: a rounded square body with a noisy
 * outer coast, no tile that is not part of some 2 x 2 block of land, and no
 * enclosed water. Null when the carved board has no room for it.
 */
function growBody(
  width: number,
  count: number,
  water: ReadonlySet<number>,
  noise: ReadonlyMap<string, number>,
): Uint8Array | null {
  const size = width * width;
  const half = (width - 1) / 2;
  const score = new Float64Array(size);
  const open = new Uint8Array(size);
  for (let index = 0; index < size; index += 1) {
    const x = index % width;
    const y = (index - x) / width;
    const nx = (x - half) / half;
    const ny = (y - half) / half;
    // Between a disc and a rounded square, pushed in and out by the noise.
    // Between a disc and a rounded square, pushed in and out by the noise.
    score[index] =
      (Math.sqrt(Math.sqrt(nx * nx * nx * nx + ny * ny * ny * ny)) +
        Math.sqrt(nx * nx + ny * ny)) /
        2 +
      COAST_NOISE_V7 * (noise.get(`${y},${x}`) ?? 0);
    open[index] =
      x > 0 && y > 0 && x < width - 1 && y < width - 1 && !water.has(index)
        ? 1
        : 0;
  }
  const land = new Uint8Array(size);
  const neighbours = (index: number): number[] => {
    const x = index % width;
    const y = (index - x) / width;
    const result: number[] = [];
    for (const [dx, dy] of STEPS4) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx >= 0 && ny >= 0 && nx < width && ny < width)
        result.push(ny * width + nx);
    }
    return result;
  };
  /** Whether `index` is a corner of a 2 x 2 block of land (itself counted). */
  const squared = (index: number): boolean => {
    const x = index % width;
    const y = (index - x) / width;
    for (let top = y - 1; top <= y; top += 1)
      for (let left = x - 1; left <= x; left += 1) {
        if (top < 0 || left < 0 || top + 1 >= width || left + 1 >= width)
          continue;
        const square = [
          top * width + left,
          top * width + left + 1,
          (top + 1) * width + left,
          (top + 1) * width + left + 1,
        ];
        if (square.every((tile) => tile === index || land[tile] === 1))
          return true;
      }
    return false;
  };
  const banned = new Uint8Array(size);
  let held = 0;
  const add = (index: number): void => {
    land[index] = 1;
    held += 1;
  };
  const drop = (index: number): void => {
    land[index] = 0;
    held -= 1;
  };
  // The middle 2 x 2 starts the landmass. The smallest board starts with its
  // whole open interior instead (its middle tile is never carved) and gives
  // up its corners below, so that its inlets keep their banks.
  const middle = Math.floor(half);
  if (width <= 11) {
    for (let index = 0; index < size; index += 1)
      if (open[index] === 1) add(index);
  } else
    for (const index of [
      middle * width + middle,
      middle * width + middle + 1,
      (middle + 1) * width + middle,
      (middle + 1) * width + middle + 1,
    ]) {
      if (open[index] !== 1) return null;
      add(index);
    }
  /**
   * Adds the missing tiles of the best 2 x 2 block that touches the land, at
   * most `room` of them, so that no step leaves a one-wide spur; false when
   * no block fits.
   */
  const grow = (room: number): boolean => {
    let best: readonly number[] = [];
    let bestScore = Number.POSITIVE_INFINITY;
    for (let top = 0; top < width - 1; top += 1)
      for (let left = 0; left < width - 1; left += 1) {
        const corner = top * width + left;
        const block = [corner, corner + 1, corner + width, corner + width + 1];
        const missing = block.filter((index) => land[index] !== 1);
        if (
          missing.length === 0 ||
          missing.length > room ||
          missing.some((index) => open[index] !== 1 || banned[index] === 1)
        )
          continue;
        // Tiles of the block on the land, or beside it.
        let touching = 4 - missing.length;
        for (const index of missing)
          touching += neighbours(index).filter(
            (near) => land[near] === 1,
          ).length;
        if (touching === 0) continue;
        const value =
          missing.reduce((sum, index) => sum + (score[index] as number), 0) /
            missing.length -
          (COAST_COHESION_V7 * touching) / missing.length;
        if (value < bestScore) {
          best = missing;
          bestScore = value;
        }
      }
    for (const index of best) add(index);
    return best.length > 0;
  };
  /** The tiles four-connected to `from` among those `inside` holds. */
  const flood = (
    from: readonly number[],
    inside: (index: number) => boolean,
  ): Uint8Array => {
    const seen = new Uint8Array(size);
    const queue = from.filter(inside);
    for (const index of queue) seen[index] = 1;
    for (let cursor = 0; cursor < queue.length; cursor += 1)
      for (const near of neighbours(queue[cursor] as number))
        if (seen[near] !== 1 && inside(near)) {
          seen[near] = 1;
          queue.push(near);
        }
    return seen;
  };
  const ring = Array.from({ length: size }, (_, index) => index).filter(
    (index) => {
      const x = index % width;
      const y = (index - x) / width;
      return x === 0 || y === 0 || x === width - 1 || y === width - 1;
    },
  );
  for (let round = 0; round < 12; round += 1) {
    while (held < count) if (!grow(count - held)) break;
    let changed = false;
    // Spurs left behind by a removal.
    for (let again = true; again;) {
      again = false;
      for (let index = 0; index < size; index += 1)
        if (land[index] === 1 && !squared(index)) {
          drop(index);
          banned[index] = 1;
          again = true;
          changed = true;
        }
    }
    const start = middle * width + middle;
    if (land[start] !== 1) return null;
    const joined = flood([start], (index) => land[index] === 1);
    for (let index = 0; index < size; index += 1)
      if (land[index] === 1 && joined[index] !== 1) {
        drop(index);
        changed = true;
      }
    // Enclosed water becomes land.
    const sea = flood(ring, (index) => land[index] !== 1);
    for (let index = 0; index < size; index += 1)
      if (land[index] !== 1 && sea[index] !== 1) {
        if (open[index] !== 1) return null;
        add(index);
        changed = true;
      }
    // Too much land after the filling: the outermost coast gives it up.
    while (held > count) {
      let worst = -1;
      for (let index = 0; index < size; index += 1) {
        if (land[index] !== 1) continue;
        if (!neighbours(index).some((near) => land[near] !== 1)) continue;
        if (worst >= 0 && (score[index] as number) <= (score[worst] as number))
          continue;
        land[index] = 0;
        const rest = flood([start], (tile) => land[tile] === 1);
        const whole = rest.reduce((sum, value) => sum + value, 0) === held - 1;
        const solid = neighbours(index).every(
          (near) => land[near] !== 1 || squared(near),
        );
        land[index] = 1;
        if (whole && solid) worst = index;
      }
      if (worst < 0) return null;
      drop(worst);
      banned[worst] = 1;
      changed = true;
    }
    if (!changed && held === count) return land;
  }
  return null;
}

/**
 * The land mask of a Fjords board with exactly `count` land tiles. `domains`
 * are the seats' capital domains: a fjord runs in between every two
 * neighbours. `noise` is the shore noise per `y,x` key. When the carved water
 * leaves no room for such a landmass, the last inlets are given up one at a
 * time; null when none is left (the candidate is then rejected).
 */
export function fjordsMaskV7(
  width: number,
  count: number,
  domains: readonly FjordDomainV7[],
  seed: number,
  noise: ReadonlyMap<string, number>,
): FjordsMaskV7 | null {
  const carved = carveAll(width, domains, new Dice(seed));
  for (let kept = carved.length; kept > 0; kept -= 1) {
    const fjords = carved.slice(0, kept);
    const body = growBody(
      width,
      count,
      new Set(
        fjords.flatMap((fjord) => fjord.map((at) => at.y * width + at.x)),
      ),
      noise,
    );
    if (body === null) continue;
    const land = new Set<string>();
    body.forEach((value, index) => {
      if (value === 1)
        land.add(key({ x: index % width, y: Math.floor(index / width) }));
    });
    return { land, fjords };
  }
  return null;
}

/** Eight-way steps from `from` over the tiles `inside` accepts. */
function distances(
  width: number,
  from: readonly number[],
  inside: Uint8Array,
): Int16Array {
  const result = new Int16Array(width * width).fill(-1);
  const queue: number[] = [];
  for (const index of from) {
    result[index] = 0;
    queue.push(index);
  }
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const index = queue[cursor] as number;
    const x = index % width;
    const y = (index - x) / width;
    const next = (result[index] as number) + 1;
    for (let dy = -1; dy <= 1; dy += 1)
      for (let dx = -1; dx <= 1; dx += 1) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= width) continue;
        const near = ny * width + nx;
        if (result[near] !== -1 || inside[near] !== 1) continue;
        result[near] = next;
        queue.push(near);
      }
  }
  return result;
}

/** The longest walk-or-sail detour across one fjord of a board. */
export interface FjordDetourV7 {
  /** Eight-way steps over land between the two banks. */
  readonly walk: number;
  /** Boarding, sailing, and landing between the same two banks. */
  readonly sail: number;
}

/**
 * The sail-or-walk measure of one fjord (section 5.9): over every pair of
 * land tiles beside its water, the pair whose walk is longest compared with
 * the trip by sea (most steps saved, then the longest walk) among those at
 * least `ratio` times the sail; null when no pair is. `land` holds 1 on each
 * land tile, by `y * width + x`.
 */
export function fjordDetourV7(
  width: number,
  land: Uint8Array,
  fjord: readonly CoordV7[],
  ratio: number = FJORD_DETOUR_RATIO_V7,
): FjordDetourV7 | null {
  const size = width * width;
  const water = Uint8Array.from(land, (value) => (value === 1 ? 0 : 1));
  const around = (index: number, wanted: Uint8Array): number[] => {
    const x = index % width;
    const y = (index - x) / width;
    const result: number[] = [];
    for (let dy = -1; dy <= 1; dy += 1)
      for (let dx = -1; dx <= 1; dx += 1) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= width) continue;
        const near = ny * width + nx;
        if (near !== index && wanted[near] === 1) result.push(near);
      }
    return result;
  };
  const banks = new Set<number>();
  for (const at of fjord) {
    const index = at.y * width + at.x;
    if (index < size && water[index] === 1)
      for (const near of around(index, land)) banks.add(near);
  }
  const ordered = [...banks].sort((a, b) => a - b);
  let best: FjordDetourV7 | null = null;
  for (const from of ordered) {
    const walk = distances(width, [from], land);
    const sail = distances(width, around(from, water), water);
    for (const to of ordered) {
      if (to <= from) continue;
      const walked = walk[to] as number;
      if (walked < 0) continue;
      let sailed = Number.POSITIVE_INFINITY;
      for (const near of around(to, water))
        if ((sail[near] as number) >= 0)
          sailed = Math.min(sailed, (sail[near] as number) + 2);
      if (walked < ratio * sailed) continue;
      if (
        best === null ||
        walked - sailed > best.walk - best.sail ||
        (walked - sailed === best.walk - best.sail && walked > best.walk)
      )
        best = { walk: walked, sail: sailed };
    }
  }
  return best;
}

/** Whether enough fjords of a board save enough by sea (section 5.9). */
export function fjordDetoursPassV7(
  width: number,
  land: Uint8Array,
  fjords: readonly (readonly CoordV7[])[],
): boolean {
  const gain = fjordDetourGainV7(width);
  let passing = 0;
  for (const fjord of fjords) {
    const detour = fjordDetourV7(width, land, fjord);
    if (detour !== null && detour.walk - detour.sail >= gain) passing += 1;
    if (passing >= fjordDetourMinimumV7(width)) return true;
  }
  return false;
}

/**
 * The land is wide enough to fight on (section 5.9): the centres of the
 * 3 x 3 blocks of land form one eight-connected set (so a way two or more
 * tiles wide joins every part of it), and every tile of `required` lies in
 * or right beside one of those blocks.
 */
export function fjordLandIsBroadV7(
  width: number,
  land: Uint8Array,
  required: readonly CoordV7[],
): boolean {
  const size = width * width;
  const centres = new Uint8Array(size);
  const covered = new Uint8Array(size);
  let first = -1;
  let count = 0;
  for (let y = 1; y < width - 1; y += 1)
    for (let x = 1; x < width - 1; x += 1) {
      const block: number[] = [];
      for (let dy = -1; dy <= 1; dy += 1)
        for (let dx = -1; dx <= 1; dx += 1)
          block.push((y + dy) * width + x + dx);
      if (!block.every((index) => land[index] === 1)) continue;
      const index = y * width + x;
      centres[index] = 1;
      if (first < 0) first = index;
      count += 1;
      for (const tile of block) covered[tile] = 1;
    }
  if (first < 0) return false;
  const reached = distances(width, [first], centres);
  if (reached.reduce((sum, value) => sum + (value >= 0 ? 1 : 0), 0) !== count)
    return false;
  return required.every((at) => {
    for (let dy = -1; dy <= 1; dy += 1)
      for (let dx = -1; dx <= 1; dx += 1) {
        const x = at.x + dx;
        const y = at.y + dy;
        if (x >= 0 && y >= 0 && x < width && y < width)
          if (covered[y * width + x] === 1) return true;
      }
    return false;
  });
}
