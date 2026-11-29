import { forestHashV7 } from "./chibi-forest-packing-v7";

/**
 * The jungle crowds of the Dinosaur territory (bead pulp_wars-i5xw,
 * docs/art/IMPORTED_FROM_BORDER_MARCHES.md): placement ported from the
 * user's sibling game Border Marches (its src/render/map/canopy.ts,
 * peaks.ts and scenery.ts), adapted to the board cells of Pulp Wars.
 *
 * - **The canopy** of a wood: small single trees on blue noise at world
 *   coordinates (one hashed candidate per 8 px square, kept when no valid
 *   candidate of higher priority stands inside its spacing ellipse), inside
 *   a wobbled outline over the Forest cells, thinning toward the outline,
 *   with a dark tint under the crowns that follows the outline.
 * - **The karst** of a range: a dense y-sorted crowd of limestone peaks,
 *   the biggest forms (great massifs, massifs) laid first deep inside the
 *   range, then summits, peaks and foothills toward its edge, and the holes
 *   left closed by the biggest form that fits.
 * - **The undergrowth** of open ground: flat patches and low clumps on a
 *   coarse grid, sparse, never on a cell with anything on it.
 *
 * Every sprite is a pure function of the cells round it, so a map always
 * draws the same jungle. Unlike Border Marches nothing stands outside the
 * cells of its own terrain: Forest, Mountain and open land stay apart (they
 * are rules terrain), and a crown or peak rises at most `cap` px over the
 * cell behind the wood or range (drawn as a band in the foreground).
 *
 * The board draws a crowd cell by cell: each cell's raster holds every
 * sprite over that cell, in base order, cut to the cell (`composeCrowdV7`),
 * so the cells tile without a seam whatever order they are drawn in.
 */

export const CROWD_CELL_V7 = 80;
const CELL = CROWD_CELL_V7;
const TURN = (2 * Math.PI) / (CELL * 3);

/** RGBA pixels, straight alpha. */
export interface CrowdRasterV7 {
  readonly width: number;
  readonly height: number;
  readonly data: Uint8ClampedArray;
}

export interface CrowdSpriteV7 {
  readonly key: string;
  readonly w: number;
  readonly h: number;
}

/** A sprite placed on the map, world px (cell x is x * 80). */
export interface PlacedSpriteV7 {
  readonly key: string;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  /** The foot, world px (the bottom of the sprite). */
  readonly baseX: number;
  readonly baseY: number;
}

/**
 * What one cell of a crowd draws (built lazily and cached by its owner):
 * `body` the 80 x 80 raster of the cell (after the Roads, under every unit
 * and building), `band` the `up` px over the cell behind it (in the
 * foreground, at this cell's turn; null when nothing rises there), and
 * `floor` the shade on its ground (ground pass; null for none).
 */
export interface CrowdCellV7 {
  readonly at: { readonly x: number; readonly y: number };
  readonly up: number;
  body(): CanvasImageSource | null;
  band(): CanvasImageSource | null;
  floor(): CanvasImageSource | null;
}

const byBase = (a: PlacedSpriteV7, b: PlacedSpriteV7): number =>
  a.baseY - b.baseY || a.baseX - b.baseX;

const cellKey = (x: number, y: number): string => `${x},${y}`;

/**
 * The cells of one crowd: `cells` are its own (Forest or Mountain cells of
 * the territory), `sparse` those of them with something standing on them
 * (a village, a resource of a range, a Treasure...), where sprites keep to
 * the back and the sides of the cell.
 */
export interface CrowdRegionV7 {
  readonly cells: ReadonlySet<string>;
  readonly sparse: ReadonlySet<string>;
  /** Cells with a glade (a resource in a wood): no trunk near the centre. */
  readonly glades?: ReadonlySet<string>;
}

const unit = (a: number, b: number, salt: number, seed: number): number =>
  forestHashV7(a, b, salt, seed) / 0x1_0000_0000;

/** A smooth value noise over world px with the given spacing, in [0, 1]. */
function noise(
  wx: number,
  wy: number,
  spacing: number,
  salt: number,
  seed: number,
): number {
  const fx = wx / spacing;
  const fy = wy / spacing;
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const tx = fx - x0;
  const ty = fy - y0;
  const ux = tx * tx * (3 - 2 * tx);
  const uy = ty * ty * (3 - 2 * ty);
  const v = (x: number, y: number): number => unit(x, y, salt, seed);
  const top = v(x0, y0) * (1 - ux) + v(x0 + 1, y0) * ux;
  const bottom = v(x0, y0 + 1) * (1 - ux) + v(x0 + 1, y0 + 1) * ux;
  return top * (1 - uy) + bottom * uy;
}

const has = (set: ReadonlySet<string>, wx: number, wy: number): boolean =>
  set.has(cellKey(Math.floor(wx / CELL), Math.floor(wy / CELL)));

/** The cells' bounding box, in cells. */
function bounds(cells: ReadonlySet<string>): {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
} {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (const at of cells) {
    const [x = 0, y = 0] = at.split(",").map(Number);
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  }
  return { x0, y0, x1, y1 };
}

/**
 * The top edge (world px) of the run of region cells in column `cx` that
 * holds row `cy`, or that lies just below it.
 */
function regionTop(cells: ReadonlySet<string>, cx: number, cy: number): number {
  let row: number;
  if (cells.has(cellKey(cx, cy))) row = cy;
  else if (cells.has(cellKey(cx, cy + 1))) return (cy + 1) * CELL;
  else return cy * CELL;
  while (cells.has(cellKey(cx, row - 1))) row -= 1;
  return row * CELL;
}

/** A sparse cell lets a foot stand only at its back or its sides. */
export const CROWD_SPARSE_V7 = {
  /** Rows from the cell's top edge a foot may stand in. */
  back: 30,
  /** Columns from either side a foot may stand in. */
  side: 16,
} as const;

const sparseFootOk = (wx: number, wy: number): boolean => {
  const lx = wx - Math.floor(wx / CELL) * CELL;
  const ly = wy - Math.floor(wy / CELL) * CELL;
  return (
    ly < CROWD_SPARSE_V7.back ||
    lx < CROWD_SPARSE_V7.side ||
    lx >= CELL - CROWD_SPARSE_V7.side
  );
};

/**
 * Whether a sprite rectangle obeys the rules shared by trees and peaks:
 * its foot and its sides at the foot on the region's cells, its top at
 * most `cap` px above the region's top in each column, and at most
 * `objectRise` px into a sparse cell it does not stand in.
 */
function fitsRegion(
  region: CrowdRegionV7,
  x: number,
  y: number,
  w: number,
  h: number,
  footInset: number,
  cap: number,
  objectRise: number,
): boolean {
  const baseY = y + h;
  const right = x + w - 1;
  const footY = baseY - 3;
  for (const fx of [
    x + 3,
    x + footInset,
    x + (w >> 1),
    right - footInset,
    right - 3,
  ])
    if (!has(region.cells, fx, footY)) return false;
  const footRow = Math.floor(footY / CELL);
  for (const fx of [x + 3, x + (w >> 1), right - 3]) {
    const col = Math.floor(fx / CELL);
    if (y < regionTop(region.cells, col, footRow) - cap) return false;
    // Into a sparse cell above the foot's own: only a little.
    const topRow = Math.floor(y / CELL);
    if (topRow < footRow && region.sparse.has(cellKey(col, topRow))) {
      const bottom = (topRow + 1) * CELL;
      if (bottom - y > objectRise) return false;
    }
  }
  return true;
}

// ------------------------------------------------------------------ canopy

export interface CanopySpeciesV7 {
  readonly name: string;
  readonly weight: number;
  readonly sprites: readonly CrowdSpriteV7[];
}

/** Border Marches' canopy constants, adapted (see the module comment). */
export const JUNGLE_CANOPY_V7 = {
  /** Candidate spacing, px. */
  grid: 8,
  /** Half-axes of the exclusion ellipse between trunks, px. */
  rx: 13,
  ry: 8,
  /** The jungle's spacing scale: below 1 packs crowns closer. */
  spacing: 0.9,
  /** Highest a crown rises above the top of the wood's northern cells. */
  cap: 30,
  /** Deepest a crown reaches into a cell with a feature on it, px. */
  objectRise: 18,
  /** The field's value on a cell that is not the wood's. */
  outside: -0.35,
  /** Where the forest field passes this, the canopy is always closed. */
  solid: 0.8,
  /** The region's offset south of the Forest cells, px. */
  shift: 12,
  wobble: [0.22, 0.12, 0.06],
  lobes: 0.26,
  bite: 0.55,
  biteLevel: 0.56,
  biteSpacing: CELL * 1.25,
  /** Depth (px) inside the outline over which the trees thin out. */
  edgeFade: 42,
  /** Share of trees kept right at the outline. */
  edgeKeep: 0.35,
  /** No trunk within this many px of a glade's centre. */
  gladeClear: 22,
  /** The tint under the canopy: rim depth, alphas, inset, lift. */
  tintRim: 8,
  tintAlpha: 0.48,
  tintRimAlpha: 0.22,
  tintInset: 14,
  tintLift: 20,
  /** The shade's colour (Border Marches' jungle forest shade). */
  tintRgb: [14, 46, 34],
} as const;

const SEED_CANOPY = 0xc4a0;

function forestField(region: CrowdRegionV7, wx: number, wy: number): number {
  const fx = (wx - CELL / 2) / CELL;
  const fy = (wy - CELL / 2) / CELL;
  const i0 = Math.floor(fx);
  const j0 = Math.floor(fy);
  const tx = fx - i0;
  const ty = fy - j0;
  const at = (i: number, j: number): number =>
    region.cells.has(cellKey(i, j)) ? 1 : JUNGLE_CANOPY_V7.outside;
  const a = at(i0, j0);
  const b = at(i0 + 1, j0);
  const c = at(i0, j0 + 1);
  const d = at(i0 + 1, j0 + 1);
  const top = a + (b - a) * tx;
  const bottom = c + (d - c) * tx;
  return top + (bottom - top) * ty;
}

function canopyWobble(wx: number, wy: number): number {
  const [a, b, c] = JUNGLE_CANOPY_V7.wobble;
  return (
    a * Math.sin(TURN * (1.3 * wx + 1.7 * wy) + 0.7) +
    b * Math.sin(TURN * (5 * wx - 4 * wy) + 2.3) +
    c * Math.sin(TURN * (11 * wy + 9 * wx) + 4.1) +
    JUNGLE_CANOPY_V7.lobes *
      (2 * noise(wx, wy, CELL * 0.7, 0x3b, SEED_CANOPY) - 1)
  );
}

function canopyBite(wx: number, wy: number, f: number): number {
  const { bite, biteLevel, biteSpacing } = JUNGLE_CANOPY_V7;
  const n = noise(wx, wy, biteSpacing, 0x3c, SEED_CANOPY);
  if (n <= biteLevel) return 0;
  const near = Math.max(0, Math.min(1, (0.9 - f) * 2.5));
  return (bite * near * (n - biteLevel)) / (1 - biteLevel);
}

/**
 * How deep a world point lies inside the wood's outline, in field units
 * (about px / 80 near an edge): positive inside, negative outside, -1 off
 * the wood's cells.
 */
export function canopyDepthV7(
  region: CrowdRegionV7,
  wx: number,
  wy: number,
): number {
  if (!has(region.cells, wx, wy)) return -1;
  const f = forestField(region, wx, wy - JUNGLE_CANOPY_V7.shift);
  const raw = f + canopyWobble(wx, wy) - canopyBite(wx, wy, f) - 0.5;
  return Math.max(raw, f - JUNGLE_CANOPY_V7.solid);
}

/** The alpha of the shade under the canopy at a world point. */
export function canopyTintV7(
  region: CrowdRegionV7,
  wx: number,
  wy: number,
): number {
  const { tintInset, tintRim, tintAlpha, tintRimAlpha, tintLift } =
    JUNGLE_CANOPY_V7;
  if (!has(region.cells, wx, wy)) return 0;
  const depth = canopyDepthV7(region, wx + 0.5, wy + 0.5 + tintLift);
  if (depth <= 0) return 0;
  const px = depth * CELL;
  if (px < tintInset) return 0;
  const jitter = (forestHashV7(wx >> 1, wy >> 1, 0x7c, 0x26) % 3) - 1;
  return px < tintInset + tintRim + jitter * 2 ? tintRimAlpha : tintAlpha;
}

function pickSpecies(
  list: readonly CanopySpeciesV7[],
  bx: number,
  by: number,
  roll: number,
): CanopySpeciesV7 | undefined {
  let total = 0;
  const scores = list.map((species, k) => {
    const s =
      species.weight *
      (0.25 + 1.5 * noise(bx, by, CELL * 1.7, 0x51 + k, SEED_CANOPY));
    total += s;
    return s;
  });
  let r = roll * total;
  for (const [k, species] of list.entries()) {
    r -= scores[k] ?? 0;
    if (r < 0) return species;
  }
  return list[list.length - 1];
}

function fitTree(
  region: CrowdRegionV7,
  sprite: CrowdSpriteV7,
  bx: number,
  by: number,
): PlacedSpriteV7 | null {
  const x = Math.round(bx - sprite.w / 2);
  const baseY = Math.round(by);
  const y = baseY - sprite.h;
  if (
    !fitsRegion(
      region,
      x,
      y,
      sprite.w,
      sprite.h,
      2,
      JUNGLE_CANOPY_V7.cap,
      JUNGLE_CANOPY_V7.objectRise,
    )
  )
    return null;
  return {
    key: sprite.key,
    x,
    y,
    w: sprite.w,
    h: sprite.h,
    baseX: Math.round(bx),
    baseY,
  };
}

/** Whether a foot may stand at a point of a sparse or glade cell. */
function footAllowed(region: CrowdRegionV7, bx: number, by: number): boolean {
  const cx = Math.floor(bx / CELL);
  const cy = Math.floor((by - 1) / CELL);
  const at = cellKey(cx, cy);
  if (region.sparse.has(at) && !sparseFootOk(bx, by - 1)) return false;
  if (region.glades?.has(at) === true) {
    const d = Math.hypot(bx - (cx + 0.5) * CELL, by - (cy + 0.5) * CELL);
    if (d < JUNGLE_CANOPY_V7.gladeClear) return false;
  }
  return true;
}

/** Every tree of a wood, sorted by base (north to south). */
export function placeJungleCanopyV7(
  region: CrowdRegionV7,
  species: readonly CanopySpeciesV7[],
): PlacedSpriteV7[] {
  if (region.cells.size === 0 || species.length === 0) return [];
  const G = JUNGLE_CANOPY_V7.grid;
  const box = bounds(region.cells);
  const gi0 = Math.floor((box.x0 * CELL) / G) - 2;
  const gj0 = Math.floor((box.y0 * CELL) / G) - 2;
  const gi1 = Math.ceil(((box.x1 + 1) * CELL) / G) + 2;
  const gj1 = Math.ceil(((box.y1 + 1) * CELL) / G) + 2;
  interface Candidate {
    readonly bx: number;
    readonly by: number;
    readonly priority: number;
    readonly tree: PlacedSpriteV7;
    readonly keep: number;
  }
  const memo = new Map<number, Candidate | null>();
  const stride = gi1 - gi0 + 8;
  const candidate = (gi: number, gj: number): Candidate | null => {
    const k = (gj - gj0 + 4) * stride + (gi - gi0 + 4);
    const known = memo.get(k);
    if (known !== undefined) return known;
    let found: Candidate | null = null;
    const bx = (gi + unit(gi, gj, 1, SEED_CANOPY)) * G;
    const by = (gj + unit(gi, gj, 2, SEED_CANOPY)) * G;
    const depth = canopyDepthV7(region, Math.round(bx), Math.round(by) - 1);
    if (depth > 0 && footAllowed(region, Math.round(bx), Math.round(by))) {
      const kind = pickSpecies(species, bx, by, unit(gi, gj, 3, SEED_CANOPY));
      if (kind !== undefined && kind.sprites.length > 0) {
        const pick =
          kind.sprites[
            Math.floor(unit(gi, gj, 4, SEED_CANOPY) * kind.sprites.length)
          ];
        const shortest = [...kind.sprites].sort((a, b) => a.h - b.h)[0];
        const narrowest = [...kind.sprites].sort((a, b) => a.w - b.w)[0];
        let tree: PlacedSpriteV7 | null = null;
        for (const sprite of [pick, shortest, narrowest]) {
          if (sprite === undefined) continue;
          tree = fitTree(region, sprite, bx, by);
          if (tree !== null) break;
        }
        if (tree !== null) {
          const inside = depth * CELL;
          const { edgeKeep, edgeFade } = JUNGLE_CANOPY_V7;
          found = {
            bx,
            by,
            priority: unit(gi, gj, 5, SEED_CANOPY),
            tree,
            keep: Math.min(1, edgeKeep + ((1 - edgeKeep) * inside) / edgeFade),
          };
        }
      }
    }
    memo.set(k, found);
    return found;
  };
  const { rx, ry, spacing } = JUNGLE_CANOPY_V7;
  const reachI = Math.ceil((rx * spacing) / G) + 1;
  const reachJ = Math.ceil((ry * spacing) / G) + 1;
  const out: PlacedSpriteV7[] = [];
  for (let gj = gj0; gj <= gj1; gj += 1)
    for (let gi = gi0; gi <= gi1; gi += 1) {
      const own = candidate(gi, gj);
      if (own === null) continue;
      let beaten = false;
      for (let dj = -reachJ; dj <= reachJ && !beaten; dj += 1)
        for (let di = -reachI; di <= reachI; di += 1) {
          if (di === 0 && dj === 0) continue;
          const other = candidate(gi + di, gj + dj);
          if (other === null || other.priority <= own.priority) continue;
          const ex = (other.bx - own.bx) / (rx * spacing);
          const ey = (other.by - own.by) / (ry * spacing);
          if (ex * ex + ey * ey < 1) {
            beaten = true;
            break;
          }
        }
      if (!beaten && unit(gi, gj, 6, SEED_CANOPY) < own.keep)
        out.push(own.tree);
    }
  return out.sort(byBase);
}

// ------------------------------------------------------------------- karst

export type KarstTierV7 = "foothill" | "peak" | "summit" | "massif" | "great";

export interface KarstSpriteV7 extends CrowdSpriteV7 {
  readonly tier: KarstTierV7;
}

const isBigTier = (tier: KarstTierV7): boolean =>
  tier === "massif" || tier === "great";

/** Border Marches' range constants, adapted (see the module comment). */
export const JUNGLE_KARST_V7 = {
  grid: 12,
  /** Highest a peak rises above the top of the range's northern cells. */
  cap: 36,
  objectRise: 14,
  shift: 10,
  wobble: [0.16, 0.09, 0.05],
  lobes: 0.2,
  /** The field's value on a cell that is not the range's. */
  outside: 0,
  solid: 0.8,
  xGap: 0.5,
  yGap: 0.32,
  fillerSpacing: 1.4,
  holeGrid: 8,
  repeatPx: 150,
  repeatMinPx: 64,
  edgeDepth: 0.2,
  underInset: 0.24,
  massifDepth: 0.1,
  massifFootStep: 12,
  massifYGap: 0.5,
  greatDepth: 0.15,
  chunkyFillerSpacing: 1.8,
  chunkyFootSpacing: 1.3,
  /** The jungle karst needs a little more air than the green mountains. */
  spacing: 1.08,
  /** The underlay between the peaks: the ground pulled to this tone. */
  underRgb: [104, 108, 88],
  underMix: 0.6,
} as const;

const SEED_KARST = 0x9e4b;

const TIER_RANK: Readonly<Record<KarstTierV7, number>> = {
  great: 4,
  massif: 3,
  summit: 2,
  peak: 1,
  foothill: 0,
};

function rockField(region: CrowdRegionV7, wx: number, wy: number): number {
  const fx = (wx - CELL / 2) / CELL;
  const fy = (wy - CELL / 2) / CELL;
  const i0 = Math.floor(fx);
  const j0 = Math.floor(fy);
  const tx = fx - i0;
  const ty = fy - j0;
  const at = (i: number, j: number): number => {
    const k = cellKey(i, j);
    return region.cells.has(k) && !region.sparse.has(k)
      ? 1
      : JUNGLE_KARST_V7.outside;
  };
  const a = at(i0, j0);
  const b = at(i0 + 1, j0);
  const c = at(i0, j0 + 1);
  const d = at(i0 + 1, j0 + 1);
  const top = a + (b - a) * tx;
  const bottom = c + (d - c) * tx;
  return top + (bottom - top) * ty;
}

function karstWobble(wx: number, wy: number): number {
  const [a, b, c] = JUNGLE_KARST_V7.wobble;
  return (
    a * Math.sin(TURN * (1.1 * wx + 1.9 * wy) + 1.3) +
    b * Math.sin(TURN * (4 * wx - 5 * wy) + 0.4) +
    c * Math.sin(TURN * (9 * wy + 11 * wx) + 3.1) +
    JUNGLE_KARST_V7.lobes *
      (2 * noise(wx, wy, CELL * 0.8, 0x4d, SEED_KARST) - 1)
  );
}

/** How deep a world point lies inside the range, field units; -1 off it. */
export function karstDepthV7(
  region: CrowdRegionV7,
  wx: number,
  wy: number,
): number {
  if (!has(region.cells, wx, wy)) return -1;
  const f = rockField(region, wx, wy - JUNGLE_KARST_V7.shift);
  const raw = f + karstWobble(wx, wy) - 0.5;
  return Math.max(raw, f - JUNGLE_KARST_V7.solid);
}

function fitPeak(
  region: CrowdRegionV7,
  sprite: KarstSpriteV7,
  bx: number,
  by: number,
): PlacedSpriteV7 | null {
  const x = Math.round(bx - sprite.w / 2);
  const baseY = Math.round(by);
  const y = baseY - sprite.h;
  const right = x + sprite.w - 1;
  const inset = Math.max(4, Math.round(sprite.w * 0.14));
  if (
    !fitsRegion(
      region,
      x,
      y,
      sprite.w,
      sprite.h,
      inset,
      JUNGLE_KARST_V7.cap,
      JUNGLE_KARST_V7.objectRise,
    )
  )
    return null;
  const footY = baseY - 3;
  // A sparse cell takes a foothill or a peak at its back or sides only.
  const footCell = cellKey(Math.floor(bx / CELL), Math.floor(footY / CELL));
  if (region.sparse.has(footCell)) {
    if (sprite.tier !== "foothill" && sprite.tier !== "peak") return null;
    if (!sparseFootOk(bx, footY)) return null;
  }
  // A massif stands wholly inside its range, its whole foot on rock.
  if (isBigTier(sprite.tier)) {
    const step = JUNGLE_KARST_V7.massifFootStep;
    for (let fx = x + inset; fx <= right - inset + step - 1; fx += step) {
      const px = Math.min(fx, right - inset);
      const k = cellKey(Math.floor(px / CELL), Math.floor(footY / CELL));
      if (!region.cells.has(k) || region.sparse.has(k)) return null;
      if (karstDepthV7(region, px, footY) < 0) return null;
    }
  }
  return {
    key: sprite.key,
    x,
    y,
    w: sprite.w,
    h: sprite.h,
    baseX: Math.round(bx),
    baseY,
  };
}

function tierAt(inland: number, depth: number, roll: number): KarstTierV7 {
  if (depth < JUNGLE_KARST_V7.edgeDepth) return "foothill";
  // Border Marches' chunky ranges (the jungle has great massifs).
  if (inland <= 1)
    return roll < 0.3 ? "foothill" : roll < 0.78 ? "peak" : "summit";
  if (inland === 2)
    return roll < 0.06 ? "foothill" : roll < 0.5 ? "peak" : "summit";
  return roll < 0.03 ? "foothill" : roll < 0.3 ? "peak" : "summit";
}

const TIERS_FROM: Readonly<Record<KarstTierV7, readonly KarstTierV7[]>> = {
  great: ["great"],
  massif: ["massif"],
  summit: ["summit", "peak", "foothill"],
  peak: ["peak", "foothill"],
  foothill: ["foothill"],
};

const NEIGHBOURS_8 = [
  [0, -1],
  [0, 1],
  [-1, 0],
  [1, 0],
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1],
] as const;

/** Cells to the range's edge (1 = an edge cell), by "x,y". */
function inlandOf(region: CrowdRegionV7): Map<string, number> {
  const rock = (k: string): boolean =>
    region.cells.has(k) && !region.sparse.has(k);
  const inland = new Map<string, number>();
  let ring: [number, number][] = [];
  for (const at of region.cells) {
    if (!rock(at)) continue;
    const [x = 0, y = 0] = at.split(",").map(Number);
    if (NEIGHBOURS_8.some(([dx, dy]) => !rock(cellKey(x + dx, y + dy)))) {
      inland.set(at, 1);
      ring.push([x, y]);
    }
  }
  for (let depth = 2; ring.length > 0 && depth < 200; depth += 1) {
    const next: [number, number][] = [];
    for (const [x, y] of ring)
      for (const [dx, dy] of NEIGHBOURS_8) {
        const k = cellKey(x + dx, y + dy);
        if (rock(k) && !inland.has(k)) {
          inland.set(k, depth);
          next.push([x + dx, y + dy]);
        }
      }
    ring = next;
  }
  return inland;
}

/** Whether a peak's body (roughly a blunt triangle) covers a world point. */
function bodyCovers(
  peak: PlacedSpriteV7,
  big: boolean,
  wx: number,
  wy: number,
): boolean {
  if (wy < peak.y || wy >= peak.baseY) return false;
  const t = (wy - peak.y) / peak.h;
  const half = big
    ? (peak.w / 2) * (0.3 + 0.6 * t)
    : (peak.w / 2) * (0.25 + 0.65 * t);
  return Math.abs(wx - (peak.x + peak.w / 2)) <= half;
}

/** Every peak of a range, sorted by base (north to south). */
export function placeJungleKarstV7(
  region: CrowdRegionV7,
  sprites: readonly KarstSpriteV7[],
): PlacedSpriteV7[] {
  if (region.cells.size === 0 || sprites.length === 0) return [];
  const K = JUNGLE_KARST_V7;
  const G = K.grid;
  const tierOf = new Map(sprites.map((s) => [s.key, s.tier]));
  const big = (p: PlacedSpriteV7): boolean =>
    isBigTier(tierOf.get(p.key) ?? "peak");
  const lists = new Map<KarstTierV7, KarstSpriteV7[]>();
  for (const s of sprites) lists.set(s.tier, [...(lists.get(s.tier) ?? []), s]);
  const listOf = (tier: KarstTierV7): readonly KarstSpriteV7[] =>
    lists.get(tier) ?? [];
  const inland = inlandOf(region);
  const box = bounds(region.cells);
  interface Candidate {
    readonly bx: number;
    readonly by: number;
    readonly gi: number;
    readonly gj: number;
    readonly tier: KarstTierV7;
    readonly priority: number;
  }
  const order: Candidate[] = [];
  const gi0 = Math.floor((box.x0 * CELL) / G);
  const gj0 = Math.floor((box.y0 * CELL) / G);
  const gi1 = Math.ceil(((box.x1 + 1) * CELL) / G);
  const gj1 = Math.ceil(((box.y1 + 1) * CELL) / G);
  for (let gj = gj0; gj <= gj1; gj += 1)
    for (let gi = gi0; gi <= gi1; gi += 1) {
      const bx = (gi + unit(gi, gj, 1, SEED_KARST)) * G;
      const by = (gj + unit(gi, gj, 2, SEED_KARST)) * G;
      const at = cellKey(Math.floor(bx / CELL), Math.floor((by - 1) / CELL));
      if (!region.cells.has(at)) continue;
      const depth = karstDepthV7(region, bx, by - 1);
      if (depth <= 0 && !region.sparse.has(at)) continue;
      const tier = region.sparse.has(at)
        ? unit(gi, gj, 4, SEED_KARST) < 0.5
          ? "foothill"
          : "peak"
        : tierAt(inland.get(at) ?? 0, depth, unit(gi, gj, 4, SEED_KARST));
      const base = { bx, by, gi, gj };
      for (const [bigTier, salt, need] of [
        ["great", 7, K.greatDepth],
        ["massif", 6, K.massifDepth],
      ] as const)
        if (
          !region.sparse.has(at) &&
          listOf(bigTier).length > 0 &&
          depth >= need
        )
          order.push({
            ...base,
            tier: bigTier,
            priority: TIER_RANK[bigTier] + unit(gi, gj, salt, SEED_KARST),
          });
      order.push({
        ...base,
        tier,
        priority: TIER_RANK[tier] + unit(gi, gj, 5, SEED_KARST),
      });
    }
  order.sort((a, b) => b.priority - a.priority || a.gj - b.gj || a.gi - b.gi);
  const kept: PlacedSpriteV7[] = [];
  const BIN = K.repeatPx;
  const bins = new Map<string, PlacedSpriteV7[]>();
  const binKey = (x: number, y: number): string =>
    `${Math.floor(x / BIN)},${Math.floor(y / BIN)}`;
  const around = (x: number, y: number): PlacedSpriteV7[] => {
    const out: PlacedSpriteV7[] = [];
    const bx = Math.floor(x / BIN);
    const by = Math.floor(y / BIN);
    for (let dy = -1; dy <= 1; dy += 1)
      for (let dx = -1; dx <= 1; dx += 1)
        out.push(...(bins.get(`${bx + dx},${by + dy}`) ?? []));
    return out;
  };
  const keep = (peak: PlacedSpriteV7): void => {
    kept.push(peak);
    const k = binKey(peak.baseX, peak.baseY);
    bins.set(k, [...(bins.get(k) ?? []), peak]);
  };
  const crowds = (
    nearby: readonly PlacedSpriteV7[],
    bx: number,
    by: number,
    w: number,
    h: number,
    massif: boolean,
    k: number,
  ): boolean =>
    nearby.some((o) => {
      const yGap = massif || big(o) ? K.massifYGap : K.yGap;
      const rx = (k * K.xGap * (o.w + w)) / 2;
      const ry = (k * yGap * (o.h + h)) / 2;
      const ex = (o.baseX - bx) / rx;
      const ey = (o.baseY - by) / ry;
      return ex * ex + ey * ey < 1;
    });
  for (const c of order) {
    const options: KarstSpriteV7[] = [];
    TIERS_FROM[c.tier].forEach((tier, t) => {
      const list = listOf(tier);
      const start = Math.floor(
        unit(c.gi, c.gj, 11 + t, SEED_KARST) * list.length,
      );
      for (let k = 0; k < list.length; k += 1) {
        const sprite = list[(start + k) % list.length];
        if (sprite !== undefined) options.push(sprite);
      }
    });
    if (options.length === 0) continue;
    const nearby = around(c.bx, c.by);
    const minW = Math.min(...options.map((s) => s.w));
    const minH = Math.min(...options.map((s) => s.h));
    if (
      crowds(
        nearby,
        Math.round(c.bx),
        Math.round(c.by),
        minW,
        minH,
        isBigTier(c.tier),
        K.spacing,
      )
    )
      continue;
    let chosen: PlacedSpriteV7 | null = null;
    let chosenTier: KarstTierV7 = "foothill";
    let farthest = -1;
    for (const sprite of options) {
      const peak = fitPeak(region, sprite, c.bx, c.by);
      if (peak === null) continue;
      let nearest: number = K.repeatPx;
      for (const o of nearby)
        if (o.key === peak.key)
          nearest = Math.min(
            nearest,
            Math.hypot(o.baseX - peak.baseX, o.baseY - peak.baseY),
          );
      if (nearest > farthest) {
        farthest = nearest;
        chosen = peak;
        chosenTier = sprite.tier;
      }
      if (nearest >= K.repeatPx) break;
    }
    const minGap = c.tier === "great" ? K.repeatPx : K.repeatMinPx;
    if (chosen === null || farthest < minGap) continue;
    const at = cellKey(Math.floor(c.bx / CELL), Math.floor((c.by - 1) / CELL));
    const filler = chosenTier === "foothill" && (inland.get(at) ?? 0) >= 2;
    const footK = chosenTier === "foothill" ? K.chunkyFootSpacing : 1;
    const k = K.spacing * (filler ? K.chunkyFillerSpacing : footK);
    if (
      crowds(
        nearby,
        chosen.baseX,
        chosen.baseY,
        chosen.w,
        chosen.h,
        big(chosen),
        k,
      )
    )
      continue;
    keep(chosen);
  }
  // Holes: a point inside the range no body covers gets the biggest form
  // whose body covers it.
  const holeOrder: readonly (readonly [KarstTierV7, number])[] = [
    ["great", 24],
    ["massif", 23],
    ["summit", 25],
    ["peak", 22],
    ["foothill", 21],
  ];
  const H = K.holeGrid;
  for (let wy = box.y0 * CELL; wy < (box.y1 + 1) * CELL; wy += H)
    for (let wx = box.x0 * CELL; wx < (box.x1 + 1) * CELL; wx += H) {
      const at = cellKey(Math.floor(wx / CELL), Math.floor(wy / CELL));
      if (!region.cells.has(at) || region.sparse.has(at)) continue;
      if (karstDepthV7(region, wx, wy) < K.underInset) continue;
      const nearby = around(wx, wy);
      if (nearby.some((p) => bodyCovers(p, big(p), wx, wy))) continue;
      const list: KarstSpriteV7[] = [];
      for (const [tier, salt] of holeOrder) {
        const tiers = listOf(tier);
        const s0 = Math.floor(unit(wx, wy, salt, SEED_KARST) * tiers.length);
        list.push(...tiers.slice(s0), ...tiers.slice(0, s0));
      }
      for (const sprite of list) {
        const foot = wy + Math.round(sprite.h * 0.45);
        const peak = fitPeak(region, sprite, wx, foot);
        if (peak === null || !bodyCovers(peak, isBigTier(sprite.tier), wx, wy))
          continue;
        const gap = isBigTier(sprite.tier) ? K.repeatPx : K.repeatMinPx;
        if (
          nearby.some(
            (o) =>
              o.key === peak.key &&
              Math.hypot(o.baseX - peak.baseX, o.baseY - peak.baseY) < gap,
          )
        )
          continue;
        keep(peak);
        break;
      }
    }
  return kept.sort(byBase);
}

/** The underlay's alpha at a world point: inside the range, inset. */
export function karstUnderV7(
  region: CrowdRegionV7,
  wx: number,
  wy: number,
): number {
  const at = cellKey(Math.floor(wx / CELL), Math.floor(wy / CELL));
  if (!region.cells.has(at) || region.sparse.has(at)) return 0;
  return karstDepthV7(region, wx + 1, wy + 1) < JUNGLE_KARST_V7.underInset
    ? 0
    : JUNGLE_KARST_V7.underMix;
}

// -------------------------------------------------------------- undergrowth

export interface UndergrowthSpriteV7 extends CrowdSpriteV7 {
  readonly layer: "patch" | "clump";
  readonly weight: number;
}

/** Border Marches' scenery constants, made sparse for the board. */
export const JUNGLE_UNDERGROWTH_V7 = {
  grid: {
    patch: { x: 76, y: 56 },
    clump: { x: 44, y: 40 },
  },
  /** Chance a candidate is kept, before the noise field. */
  share: { patch: 0.25, clump: 0.15 },
  clumpGap: 60,
  repeatGap: 230,
  repeatShare: 0.15,
  /** A clump's foot keeps this far from its cell's middle column, px. */
  offCentre: 16,
  inset: { patch: 0.22, clump: 0.12 },
} as const;

const SEED_UNDER = 0x5ce4;

/**
 * The undergrowth of the open cells `open`, patches first, then clumps by
 * foot. `bare` cells take no clump (beside a city or a village). Every
 * piece lies wholly on open cells.
 */
export function placeJungleUndergrowthV7(
  open: ReadonlySet<string>,
  bare: ReadonlySet<string>,
  sprites: readonly UndergrowthSpriteV7[],
): PlacedSpriteV7[] {
  if (open.size === 0) return [];
  const U = JUNGLE_UNDERGROWTH_V7;
  const box = bounds(open);
  const out: PlacedSpriteV7[] = [];
  for (const layer of ["patch", "clump"] as const) {
    const pool = sprites.filter((s) => s.layer === layer);
    if (pool.length === 0) continue;
    const grid = U.grid[layer];
    const salt = layer === "patch" ? 100 : 200;
    const gi0 = Math.floor((box.x0 * CELL) / grid.x);
    const gj0 = Math.floor((box.y0 * CELL) / grid.y);
    const gi1 = Math.ceil(((box.x1 + 1) * CELL) / grid.x);
    const gj1 = Math.ceil(((box.y1 + 1) * CELL) / grid.y);
    const placed: [PlacedSpriteV7, number, number][] = [];
    for (let gj = gj0; gj <= gj1; gj += 1)
      for (let gi = gi0; gi <= gi1; gi += 1) {
        const bx = Math.round(
          (gi + unit(gi, gj, salt + 1, SEED_UNDER)) * grid.x,
        );
        const by = Math.round(
          (gj + unit(gi, gj, salt + 2, SEED_UNDER)) * grid.y,
        );
        const at = cellKey(
          Math.floor(bx / CELL),
          Math.floor((layer === "clump" ? by - 1 : by) / CELL),
        );
        if (!open.has(at)) continue;
        if (layer === "clump" && bare.has(at)) continue;
        const n = noise(bx, by, CELL * 3.4, salt + 7, SEED_UNDER);
        if (
          unit(gi, gj, salt + 3, SEED_UNDER) >=
          U.share[layer] * (0.75 + 0.5 * n)
        )
          continue;
        if (
          layer === "clump" &&
          Math.abs(bx - Math.floor(bx / CELL) * CELL - CELL / 2) < U.offCentre
        )
          continue;
        const used = new Set<string>();
        let crowded = false;
        for (const [piece, ox, oy] of placed) {
          const d2 = (ox - bx) ** 2 + (oy - by) ** 2;
          if (layer === "clump" && d2 < U.clumpGap ** 2) crowded = true;
          if (d2 < U.repeatGap ** 2) used.add(piece.key);
        }
        if (crowded) continue;
        const weight = (s: UndergrowthSpriteV7): number =>
          s.weight * (used.has(s.key) ? U.repeatShare : 1);
        const total = pool.reduce((sum, s) => sum + weight(s), 0);
        let roll = unit(gi, gj, salt + 4, SEED_UNDER) * total;
        let start = pool.findIndex((s) => (roll -= weight(s)) < 0);
        if (start < 0) start = 0;
        for (let k = 0; k < Math.min(3, pool.length); k += 1) {
          const sprite = pool[(start + k) % pool.length];
          if (sprite === undefined) continue;
          const x = Math.round(bx - sprite.w / 2);
          const y =
            layer === "clump" ? by - sprite.h + 2 : by - (sprite.h >> 1);
          const side = Math.round(sprite.w * U.inset[layer]);
          // The whole piece on open cells (its ragged sides may overhang).
          const x0 = x + side;
          const x1 = x + sprite.w - 1 - side;
          const y0 = y + 2;
          const y1 = y + sprite.h - 3;
          let clear = true;
          for (
            let cy = Math.floor(y0 / CELL);
            cy <= Math.floor(y1 / CELL);
            cy += 1
          )
            for (
              let cx = Math.floor(x0 / CELL);
              cx <= Math.floor(x1 / CELL);
              cx += 1
            )
              if (!open.has(cellKey(cx, cy))) clear = false;
          // Nothing of a piece may be cut by a cell that is not open.
          for (const [px, py] of [
            [x, y],
            [x + sprite.w - 1, y],
            [x, y + sprite.h - 1],
            [x + sprite.w - 1, y + sprite.h - 1],
          ] as const)
            if (!has(open, px, py)) clear = false;
          if (!clear) continue;
          const piece: PlacedSpriteV7 = {
            key: sprite.key,
            x,
            y,
            w: sprite.w,
            h: sprite.h,
            baseX: bx,
            baseY: y + sprite.h,
          };
          placed.push([piece, bx, by]);
          out.push(piece);
          break;
        }
      }
  }
  // Patches lie under clumps; clumps by their foot.
  const patches = out.filter((p) =>
    sprites.some((s) => s.key === p.key && s.layer === "patch"),
  );
  const clumps = out.filter((p) => !patches.includes(p)).sort(byBase);
  return [...patches, ...clumps];
}

// --------------------------------------------------------------- rasters

/** `src` over `dst` at pixel offset `o` (straight alpha). */
function over(
  dst: Uint8ClampedArray,
  o: number,
  r: number,
  g: number,
  b: number,
  a: number,
): void {
  if (a <= 0) return;
  const da = (dst[o + 3] ?? 0) / 255;
  const sa = a / 255;
  const oa = sa + da * (1 - sa);
  dst[o] = (r * sa + (dst[o] ?? 0) * da * (1 - sa)) / oa;
  dst[o + 1] = (g * sa + (dst[o + 1] ?? 0) * da * (1 - sa)) / oa;
  dst[o + 2] = (b * sa + (dst[o + 2] ?? 0) * da * (1 - sa)) / oa;
  dst[o + 3] = Math.round(oa * 255);
}

/**
 * The pixels of a rectangle of the map (world px) with `sprites` drawn in
 * order over `under` (an RGBA paint of the rectangle's own, or nothing),
 * cut to the rectangle. Sprites missing from `images` are skipped.
 */
export function composeCrowdV7(
  rect: {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
  },
  sprites: readonly PlacedSpriteV7[],
  images: ReadonlyMap<string, CrowdRasterV7>,
  under?: (
    wx: number,
    wy: number,
  ) => readonly [number, number, number, number] | null,
): Uint8ClampedArray {
  const { width, height } = rect;
  const out = new Uint8ClampedArray(width * height * 4);
  if (under !== undefined)
    for (let y = 0; y < height; y += 1)
      for (let x = 0; x < width; x += 1) {
        const paint = under(rect.x + x, rect.y + y);
        if (paint !== null) out.set(paint, (y * width + x) * 4);
      }
  for (const sprite of sprites) {
    const image = images.get(sprite.key);
    if (image === undefined) continue;
    const x0 = Math.max(sprite.x, rect.x);
    const y0 = Math.max(sprite.y, rect.y);
    const x1 = Math.min(sprite.x + image.width, rect.x + width);
    const y1 = Math.min(sprite.y + image.height, rect.y + height);
    for (let wy = y0; wy < y1; wy += 1)
      for (let wx = x0; wx < x1; wx += 1) {
        const s = ((wy - sprite.y) * image.width + (wx - sprite.x)) * 4;
        const a = image.data[s + 3] ?? 0;
        if (a === 0) continue;
        over(
          out,
          ((wy - rect.y) * width + (wx - rect.x)) * 4,
          image.data[s] ?? 0,
          image.data[s + 1] ?? 0,
          image.data[s + 2] ?? 0,
          a,
        );
      }
  }
  return out;
}

/** The sprites of a sorted list that overlap a rectangle, in order. */
export function spritesOverV7(
  sprites: readonly PlacedSpriteV7[],
  rect: {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
  },
): PlacedSpriteV7[] {
  return sprites.filter(
    (s) =>
      s.x < rect.x + rect.width &&
      s.x + s.w > rect.x &&
      s.y < rect.y + rect.height &&
      s.y + s.h > rect.y,
  );
}
