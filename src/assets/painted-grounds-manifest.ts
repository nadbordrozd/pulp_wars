import type { BorderGroundV7 } from "./border-grounds-manifest";
import { chibiArtUrl } from "./chibi-art-manifest";

/**
 * The painted grounds of bead pulp_wars-hqck (docs/art/TEXTURED_GROUNDS.md).
 * The user, 2026-12-23: "improve the mossy stones terrain and the regolith
 * and frosting. [...] The problem with this terrain is not that it lacks
 * variety but that it just looks weird. frosting is flat and out of place.
 * regolith has shadows pointing the wrong direction. mossy stones shows
 * some vertical lines artifact when you squint."
 *
 * Three periodic textures of 12 x 12 board cells, baked by
 * scripts/art/painted-grounds.ts and lit from the south-west, sampled by a
 * cell's place on the map like every textured ground
 * (faction-grass-manifest.ts):
 *
 * - **moss**: the Dwarves' moss-covered stones, in place of the quilt of
 *   bead pulp_wars-2yc.48 (whose ordered dither read as vertical lines);
 * - **regolith**: the Martians' dust, Border Marches' regolith recoloured,
 *   its craters relit and rounded rocks laid on it, in place of the regolith
 *   whose rocks were lit from the top;
 * - **frosting**: the Candy ground, mint icing spread in two coats with
 *   long soft folds and a few sprinkles (bead pulp_wars-w88r, in place
 *   of a softly airbrushed buttercream), in place of its six flat tiles.
 *
 * To turn them off: set PAINTED_GROUNDS_ENABLED_V7 to false, or open the
 * game with `?painted-grounds=0`: the board then draws those three grounds
 * as before the bead.
 */

/** The master switch. False draws the three grounds as before. */
export const PAINTED_GROUNDS_ENABLED_V7 = true;

/** `?painted-grounds=0` (or `off`, `false`) turns it off, `=1` on. */
export const PAINTED_GROUNDS_PARAMETER_V7 = "painted-grounds";

export function paintedGroundsEnabledV7(search?: string): boolean {
  const query =
    search ??
    (globalThis as { location?: { search?: string } }).location?.search ??
    "";
  let value: string | null;
  try {
    value = new URLSearchParams(query).get(PAINTED_GROUNDS_PARAMETER_V7);
  } catch {
    value = null;
  }
  if (value === null) return PAINTED_GROUNDS_ENABLED_V7;
  const text = value.trim().toLowerCase();
  if (text === "0" || text === "off" || text === "false") return false;
  if (text === "1" || text === "on" || text === "true") return true;
  return PAINTED_GROUNDS_ENABLED_V7;
}

const DIRECTORY = "assets/chibi/terrain/painted-grounds";
const ground = (name: string): BorderGroundV7 => ({
  url: chibiArtUrl(`${DIRECTORY}/${name}.png`),
  swatchUrl: chibiArtUrl(`${DIRECTORY}/${name}-swatch.png`),
  columns: 12,
  rows: 12,
});

/** The Dwarves' moss-covered stones. */
export const MOSS_GROUND_V7: BorderGroundV7 = ground("moss");

/** The Martians' regolith. */
export const REGOLITH_GROUND_V7: BorderGroundV7 = ground("regolith");

/** The Candy frosting. */
export const FROSTING_GROUND_V7: BorderGroundV7 = ground("frosting");

/** The faction whose ground each one is. */
export const PAINTED_GROUNDS_V7 = {
  DWARF: MOSS_GROUND_V7,
  MARTIAN: REGOLITH_GROUND_V7,
  CANDY: FROSTING_GROUND_V7,
} as const satisfies Readonly<Record<string, BorderGroundV7>>;

/** Every file of the three grounds, for the asset inventory. */
export const PAINTED_GROUND_URLS_V7: readonly string[] = [
  MOSS_GROUND_V7,
  REGOLITH_GROUND_V7,
  FROSTING_GROUND_V7,
].flatMap((g) => [g.url, g.swatchUrl]);
