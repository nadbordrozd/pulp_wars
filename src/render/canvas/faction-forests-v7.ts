import type { ChibiForestArtSetV7 } from "../../assets/chibi-forest-pieces-manifest";
import type { FactionIdV7 } from "../../engine/index";
import { forestHashV7 } from "./chibi-forest-packing-v7";
import {
  chibiForestCellsV7,
  createChibiForestArtV7,
  type ChibiForestArtV7,
  type ChibiForestCellV7,
  type ChibiForestClumpV7,
  type ChibiForestRasterEnvironmentV7,
} from "./chibi-forest-v7";
import {
  JUNGLE_FACTION_V7,
  jungleCanopyCellsV7,
  type JungleArtV7,
} from "./jungle-look-v7";
import {
  applyChibiFringeMaskV7,
  chibiFringeMaskV7,
  chibiFringeVariantV7,
} from "./chibi-terrain-fringe-v7";

/**
 * Faction forests (bead pulp_wars-2yc.2, docs/art/FACTION_FORESTS.md). The
 * user, 2026-10-05: "make per-faction forests the way there is per faction
 * grass." Inside a faction's territory a Forest cell is drawn with that
 * faction's own trees, and turns with the territory when a city changes
 * hands. Humans keep the default Forest. The Ice Folk have a tundra forest
 * (bead pulp_wars-2yc.38; the user, 2026-10-07: "ice folk forest needs to
 * be regenerated as a tundra forest instead of just modifying the default
 * forest"): snow-laden dwarf firs, birches and larches over the Snow their
 * territory is by rule. Until that bead their Forest was the default one
 * under the snow caps the board draws on every tree over Snow. The Cultists
 * have a lantern wood (bead pulp_wars-mch9.22): weeping willows in a dull
 * blue-green, a few with a small green lantern, on their heather moor.
 *
 * Everything here is presentation, in the live look of the CHIBI art set
 * only. To turn it off: set FACTION_FORESTS_ENABLED_V7 to false, or open
 * the game with `?faction-forests=0`.
 *
 * A faction's forest is a whole piece set of the composed forests
 * (COMPOSED_FORESTS.md): the same twenty piece shapes and seam clumps,
 * stamped from that faction's clumps, packed and drawn by the same code.
 * This module only decides which set a cell takes:
 *
 * - **Packing stops at a border.** The Forest cells of each faction (and
 *   the default Forest) are packed as a forest of their own, so no piece
 *   and no seam clump spans two territories, and the shade under the trees
 *   is cut back along the border as it is at the edge of a wood.
 * - **One art object.** The board draws through one ChibiForestArtV7. A
 *   piece's variant and a seam clump's index carry the set they belong to
 *   (`set x FACTION_FOREST_STRIDE_V7 + index`), and the art object hands
 *   each to its set. Set 0 is the default Forest.
 * - **The shade is the faction's.** The veil under the trees takes a dark
 *   tone of the faction's ground, not the default dark green.
 */

/** The master switch. False draws every Forest as before the bead. */
export const FACTION_FORESTS_ENABLED_V7 = true;

/** `?faction-forests=0` (or `off`, `false`) turns it off, `=1` on. */
export const FACTION_FORESTS_PARAMETER_V7 = "faction-forests";

export function factionForestsEnabledV7(search?: string): boolean {
  const query =
    search ??
    (globalThis as { location?: { search?: string } }).location?.search ??
    "";
  let value: string | null;
  try {
    value = new URLSearchParams(query).get(FACTION_FORESTS_PARAMETER_V7);
  } catch {
    value = null;
  }
  if (value === null) return FACTION_FORESTS_ENABLED_V7;
  const text = value.trim().toLowerCase();
  if (text === "0" || text === "off" || text === "false") return false;
  if (text === "1" || text === "on" || text === "true") return true;
  return FACTION_FORESTS_ENABLED_V7;
}

/** The factions with a forest of their own, in set order (set 1 onward). */
export const FACTION_FOREST_IDS_V7 = [
  "UNDEAD",
  "GOBLIN",
  "DINOSAUR",
  "MARTIAN",
  "DWARF",
  "CANDY",
  // After the six, so their set numbers stay what they were.
  "ICE_FOLK",
  // The lantern wood (bead pulp_wars-mch9.22), last for the same reason.
  "CULT",
] as const;

export type FactionForestIdV7 = (typeof FACTION_FOREST_IDS_V7)[number];

/** A variant or clump index of set `n` is `n x STRIDE + index`. */
export const FACTION_FOREST_STRIDE_V7 = 100;

/**
 * The shade under each faction's trees (RGBA, as the default `[22, 58, 38,
 * 32]`): a dark tone of the faction's ground, about an eighth opaque.
 */
export const FACTION_FOREST_FLOOR_V7: Readonly<
  Record<FactionForestIdV7, readonly [number, number, number, number]>
> = {
  // A dark soot shadow on the burnt ground (bead pulp_wars-2yc.48).
  UNDEAD: [38, 33, 32, 36],
  // A dark straw shadow on the savannah (bead pulp_wars-2yc.48).
  GOBLIN: [80, 66, 24, 34],
  DINOSAUR: [12, 48, 34, 36],
  MARTIAN: [78, 40, 26, 34],
  // A dark moss shadow on the mossy stones (bead pulp_wars-2yc.48).
  DWARF: [40, 52, 34, 36],
  CANDY: [36, 96, 84, 30],
  // A cold blue-slate shadow on the Snow.
  ICE_FOLK: [44, 66, 92, 30],
  // A dark moss shadow on the peat bog (bead pulp_wars-2yc.48).
  CULT: [34, 44, 30, 36],
};

/**
 * The forests whose trees are drawn with snow on them (the tundra forest):
 * the board draws no snow caps over their rasters, where it caps every
 * other tree that stands on Snow.
 */
export const FACTION_FOREST_SNOW_LADEN_V7: readonly FactionForestIdV7[] = [
  "ICE_FOLK",
];

export function factionForestIdV7(
  faction: FactionIdV7 | null | undefined,
): FactionForestIdV7 | null {
  return faction !== null &&
    faction !== undefined &&
    (FACTION_FOREST_IDS_V7 as readonly string[]).includes(faction)
    ? (faction as FactionForestIdV7)
    : null;
}

/**
 * The plan member of a terrain entry: `factionForest` on a Forest cell
 * inside the territory of a faction with a forest of its own, nothing
 * otherwise (and nothing at all with the switch off).
 */
export function factionForestPlanMemberV7(
  terrain: string,
  faction: FactionIdV7 | null | undefined,
): { readonly factionForest?: FactionForestIdV7 } {
  if (!FACTION_FORESTS_ENABLED_V7 || terrain !== "FOREST") return {};
  const id = factionForestIdV7(faction);
  return id === null ? {} : { factionForest: id };
}

// ------------------------------------------------------------------- cells

/** What the cells computation reads of a board plan entry. */
export interface FactionForestEntryV7 {
  readonly kind: string;
  readonly at: { readonly x: number; readonly y: number };
  readonly artSubject?: string;
  readonly factionForest?: FactionForestIdV7;
}

/** The variant counts and clump count of a set, or null while it loads. */
export type FactionForestCountsV7 = (
  set: number,
) => (Pick<ChibiForestArtV7, "variants"> & { readonly clumps: number }) | null;

/**
 * The forest role of every Forest cell, each faction's cells packed as a
 * forest of their own (set 1 onward) beside the default Forest (set 0). A
 * set that is not ready yet is drawn as the default Forest. Returns the
 * cells and, by "x,y", the set of every cell that is not set 0.
 */
export function factionForestCellsV7(
  entries: readonly FactionForestEntryV7[],
  counts: FactionForestCountsV7,
  /**
   * Sets drawn as a crowd rather than pieces (the Dinosaur jungle canopy,
   * bead pulp_wars-i5xw): their cells, from the entries the set sees.
   */
  crowds?: ReadonlyMap<
    number,
    (
      entries: readonly FactionForestEntryV7[],
    ) => ReadonlyMap<string, ChibiForestCellV7>
  >,
): {
  readonly cells: ReadonlyMap<string, ChibiForestCellV7>;
  readonly sets: ReadonlyMap<string, number>;
} {
  const setOf = (entry: FactionForestEntryV7): number => {
    if (entry.factionForest === undefined) return 0;
    const set = FACTION_FOREST_IDS_V7.indexOf(entry.factionForest) + 1;
    return counts(set) === null ? 0 : set;
  };
  const used = new Set<number>([0]);
  const forestSet = new Map<FactionForestEntryV7, number>();
  for (const entry of entries)
    if (entry.kind === "TERRAIN" && entry.artSubject === "TERRAIN:FOREST") {
      const set = setOf(entry);
      forestSet.set(entry, set);
      used.add(set);
    }
  const cells = new Map<string, ChibiForestCellV7>();
  const sets = new Map<string, number>();
  for (const set of [...used].sort((a, b) => a - b)) {
    const own = counts(set);
    if (own === null) continue;
    // The other sets' Forest is not Forest to this one: no piece, no seam
    // clump and no shade crosses the border.
    const visible =
      used.size === 1
        ? entries
        : entries.filter((entry) => {
            const other = forestSet.get(entry);
            return other === undefined || other === set;
          });
    const crowd = crowds?.get(set);
    if (crowd !== undefined) {
      for (const [at, cell] of crowd(visible)) {
        cells.set(at, cell);
        sets.set(at, set);
      }
      continue;
    }
    const packed = chibiForestCellsV7(visible, own.variants, own.clumps);
    const shift = set * FACTION_FOREST_STRIDE_V7;
    for (const [at, cell] of packed) {
      if (set === 0) {
        cells.set(at, cell);
        continue;
      }
      sets.set(at, set);
      if (cell.clearing && own.variants["1x1"] > 0) {
        // A clearing (a Treasure, a curiosity, a Grave, a Field Defense, a
        // building on the Forest) of a faction's forest wears the faction's
        // trees too: one single piece of its set, no seam clump and no
        // glade. Bead pulp_wars-2yc.28: it kept the default clump, so the
        // wood did not change skin under whatever stood on it.
        const [x = 0, y = 0] = at.split(",").map(Number);
        const piece = {
          shape: "1x1" as const,
          x,
          y,
          variant: (forestHashV7(x, y, 7, 0x3d) % own.variants["1x1"]) + shift,
        };
        cells.set(at, {
          ...cell,
          clearing: false,
          glade: false,
          eastSeam: null,
          northSeam: null,
          bodies: [piece],
          bands: [{ piece, column: 0, columns: 1, row: 0 }],
        });
        continue;
      }
      const moved = new Map<object, ChibiForestCellV7["bodies"][number]>();
      const move = (
        piece: ChibiForestCellV7["bodies"][number],
      ): ChibiForestCellV7["bodies"][number] => {
        let other = moved.get(piece);
        if (other === undefined) {
          other = { ...piece, variant: piece.variant + shift };
          moved.set(piece, other);
        }
        return other;
      };
      cells.set(at, {
        ...cell,
        eastSeam: cell.eastSeam === null ? null : cell.eastSeam + shift,
        northSeam: cell.northSeam === null ? null : cell.northSeam + shift,
        bodies: cell.bodies.map(move),
        bands: cell.bands.map((band) => ({ ...band, piece: move(band.piece) })),
      });
    }
  }
  return { cells, sets };
}

// --------------------------------------------------------------------- art

const CELL = 80;
const COMPOSITE = Symbol("faction forests");

interface CompositeForestArt extends ChibiForestArtV7 {
  readonly [COMPOSITE]: {
    cells(
      entries: readonly FactionForestEntryV7[],
      live: boolean,
    ): ReadonlyMap<string, ChibiForestCellV7>;
  };
}

/**
 * The forest art of the board with the faction sets behind it. `resolve`
 * is null until the default set is ready, exactly as the default art is.
 * A faction's set is loaded when a plan first shows that faction's Forest,
 * and its cells are drawn as the default Forest until it is ready (and for
 * good if it fails to load).
 */
export function createFactionForestArtV7(input: {
  readonly environment: ChibiForestRasterEnvironmentV7;
  readonly redraw: () => void;
  readonly base: { resolve(): ChibiForestArtV7 | null };
  readonly sets: Readonly<Record<FactionForestIdV7, ChibiForestArtSetV7>>;
  /**
   * The jungle look (bead pulp_wars-i5xw): with it the Dinosaur Forest is
   * a canopy of single trees, not the Dinosaur pieces, which then never
   * load. Until it is ready (and for good if it fails) the Dinosaur Forest
   * is drawn as the default one.
   */
  readonly jungle?: { resolve(): JungleArtV7 | null };
}): { resolve(): ChibiForestArtV7 | null } {
  const { environment, jungle } = input;
  const jungleSet = FACTION_FOREST_IDS_V7.indexOf(JUNGLE_FACTION_V7) + 1;
  const loaders = FACTION_FOREST_IDS_V7.map((id) =>
    createChibiForestArtV7({
      environment,
      redraw: input.redraw,
      set: input.sets[id],
    }),
  );
  let built: { base: ChibiForestArtV7; art: CompositeForestArt } | null = null;

  const build = (base: ChibiForestArtV7): CompositeForestArt => {
    /** Set number to its art: 0 the default, null while a set loads. */
    const artOf = (set: number): ChibiForestArtV7 | null =>
      set === 0 ? base : (loaders[set - 1]?.resolve() ?? null);
    const split = (index: number): readonly [number, number] => [
      Math.floor(index / FACTION_FOREST_STRIDE_V7),
      index % FACTION_FOREST_STRIDE_V7,
    ];
    // Seam clumps by composite index: a sparse list, filled as sets load.
    const clumps: ChibiForestClumpV7[] = [...base.clumps];
    const filled = new Set<number>([0]);
    const fill = (set: number): void => {
      if (filled.has(set)) return;
      const art = artOf(set);
      if (art === null) return;
      filled.add(set);
      for (const [index, clump] of art.clumps.entries()) {
        clumps[set * FACTION_FOREST_STRIDE_V7 + index] = clump;
        if (ladenSet.includes(set)) laden.add(clump.image as object);
      }
    };
    // The tundra forest carries its own snow: its rasters are remembered
    // so the board draws no snow caps over them.
    const ladenSet = FACTION_FOREST_SNOW_LADEN_V7.map(
      (id) => FACTION_FOREST_IDS_V7.indexOf(id) + 1,
    );
    const laden = new WeakSet<object>();
    const floors = new Map<string, CanvasImageSource | null>();
    let sets: ReadonlyMap<string, number> = new Map();
    const cellsByEntries = new WeakMap<
      object,
      {
        readonly ready: number;
        readonly live: boolean;
        readonly cells: ReadonlyMap<string, ChibiForestCellV7>;
        readonly sets: ReadonlyMap<string, number>;
      }
    >();
    return {
      variants: base.variants,
      clumps,
      body(shape, variant) {
        const [set, own] = split(variant);
        const parts = artOf(set)?.body(shape, own) ?? [];
        if (ladenSet.includes(set))
          for (const part of parts) laden.add(part.image as object);
        return parts;
      },
      band(shape, variant, column, row) {
        const [set, own] = split(variant);
        const image = artOf(set)?.band(shape, own, column, row) ?? null;
        if (image !== null && ladenSet.includes(set))
          laden.add(image as object);
        return image;
      },
      glade: (ground) => base.glade(ground),
      snowLaden: (image) => laden.has(image as object),
      floor(at, edges) {
        const set = sets.get(`${at.x},${at.y}`) ?? 0;
        const id = FACTION_FOREST_IDS_V7[set - 1];
        if (id === undefined) return base.floor(at, edges);
        const variant = edges === 0 ? 0 : chibiFringeVariantV7(at);
        const key = `${set}:${variant}:${edges}`;
        const cached = floors.get(key);
        if (cached !== undefined) return cached;
        const plain = new Uint8ClampedArray(CELL * CELL * 4);
        for (let i = 0; i < plain.length; i += 4)
          plain.set(FACTION_FOREST_FLOOR_V7[id], i);
        const surface = environment.createSurface(
          edges === 0
            ? plain
            : applyChibiFringeMaskV7(
                plain,
                chibiFringeMaskV7(variant, edges, CELL),
              ),
          CELL,
          CELL,
        );
        floors.set(key, surface);
        return surface;
      },
      [COMPOSITE]: {
        cells(entries, live) {
          // How many sets are ready: a plan is packed again when one lands.
          let ready = 0;
          // The jungle canopy stands in for the Dinosaur set.
          const jungleArt = live ? (jungle?.resolve() ?? null) : null;
          const readyOf = (set: number): boolean =>
            jungle !== undefined && set === jungleSet
              ? jungleArt !== null
              : artOf(set) !== null;
          const counts: FactionForestCountsV7 = (set) => {
            if (set !== 0 && !live) return null;
            if (jungle !== undefined && set === jungleSet)
              return jungleArt === null
                ? null
                : { variants: base.variants, clumps: 0 };
            const art = artOf(set);
            if (art === null) return null;
            fill(set);
            return { variants: art.variants, clumps: art.clumps.length };
          };
          if (live)
            for (const entry of entries)
              if (entry.factionForest !== undefined) {
                const set =
                  FACTION_FOREST_IDS_V7.indexOf(entry.factionForest) + 1;
                if (readyOf(set)) ready |= 1 << set;
              }
          const cached = cellsByEntries.get(entries);
          if (cached?.ready === ready && cached.live === live) {
            sets = cached.sets;
            return cached.cells;
          }
          const packed = factionForestCellsV7(
            entries,
            counts,
            jungleArt === null
              ? undefined
              : new Map([
                  [
                    jungleSet,
                    (visible: readonly FactionForestEntryV7[]) =>
                      jungleCanopyCellsV7(jungleArt, visible),
                  ],
                ]),
          );
          cellsByEntries.set(entries, { ready, live, ...packed });
          sets = packed.sets;
          return packed.cells;
        },
      },
    };
  };

  return {
    resolve() {
      const base = input.base.resolve();
      if (base === null) return null;
      if (built?.base !== base) built = { base, art: build(base) };
      return built.art;
    },
  };
}

/**
 * The forest cells of a plan when `art` is the faction forests' art object,
 * or null when it is any other (the board then packs as it always did).
 * `live` is false in the classic look: every Forest is the default one.
 */
export function factionForestCellsOfV7(
  entries: readonly FactionForestEntryV7[],
  art: ChibiForestArtV7,
  live: boolean,
): ReadonlyMap<string, ChibiForestCellV7> | null {
  const composite = (art as Partial<CompositeForestArt>)[COMPOSITE];
  return composite === undefined ? null : composite.cells(entries, live);
}
