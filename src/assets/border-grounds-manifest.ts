import { chibiArtUrl } from "./chibi-art-manifest";

/**
 * The grounds of bead pulp_wars-0ply (docs/art/IMPORTED_FROM_BORDER_MARCHES.md).
 * The user, 2026-12-23: "I don't like the look of the bog terrain. make it
 * nicer. you can copy from the border marches game in the same directory.
 * [...] ditto for the snowy terrain."
 *
 * Two periodic textures of 12 x 12 board cells, adapted from the swamp and
 * snow grounds of the user's sibling game Border Marches by
 * scripts/art/border-grounds.ts (palette-matched to this board, with a few
 * of its own pools, reeds and drifts laid on them) and sampled by a cell's
 * place on the map like every textured ground:
 *
 * - **the bog**: the Cult's ground (faction-grass-manifest.ts), in place of
 *   the six peat tiles of bead pulp_wars-2yc.48;
 * - **the snow**: what the Snow overlay lays on a Snow cell
 *   (ice-folk-canvas-v7.ts), in place of the white wash over the Grass.
 *
 * To turn both off: set BORDER_GROUNDS_ENABLED_V7 to false, or open the
 * game with `?border-grounds=0`: the board then draws the bog tiles and the
 * wash as before the bead.
 */

/** The master switch. False draws the bog and the Snow as before. */
export const BORDER_GROUNDS_ENABLED_V7 = true;

/** `?border-grounds=0` (or `off`, `false`) turns it off, `=1` on. */
export const BORDER_GROUNDS_PARAMETER_V7 = "border-grounds";

export function borderGroundsEnabledV7(search?: string): boolean {
  const query =
    search ??
    (globalThis as { location?: { search?: string } }).location?.search ??
    "";
  let value: string | null;
  try {
    value = new URLSearchParams(query).get(BORDER_GROUNDS_PARAMETER_V7);
  } catch {
    value = null;
  }
  if (value === null) return BORDER_GROUNDS_ENABLED_V7;
  const text = value.trim().toLowerCase();
  if (text === "0" || text === "off" || text === "false") return false;
  if (text === "1" || text === "on" || text === "true") return true;
  return BORDER_GROUNDS_ENABLED_V7;
}

/** A textured ground: the texture and its first cell (for the interface). */
export interface BorderGroundV7 {
  readonly url: string;
  readonly swatchUrl: string;
  readonly columns: number;
  readonly rows: number;
}

const DIRECTORY = "assets/chibi/terrain/border-grounds";
const ground = (name: string): BorderGroundV7 => ({
  url: chibiArtUrl(`${DIRECTORY}/${name}.png`),
  swatchUrl: chibiArtUrl(`${DIRECTORY}/${name}-swatch.png`),
  columns: 12,
  rows: 12,
});

/** The Cult's peat bog. */
export const BOG_GROUND_V7: BorderGroundV7 = ground("bog");

/** The Snow overlay's ground. */
export const SNOW_GROUND_V7: BorderGroundV7 = ground("snow");

/** Every file of the two grounds, for the asset inventory. */
export const BORDER_GROUND_URLS_V7: readonly string[] = [
  BOG_GROUND_V7,
  SNOW_GROUND_V7,
].flatMap((g) => [g.url, g.swatchUrl]);
