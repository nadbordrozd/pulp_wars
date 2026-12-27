import { chibiArtUrl } from "./chibi-art-manifest";
import record from "./title-land-pieces.json";

/**
 * The title scene's pieces of ground (bead pulp_wars-3bfe): lossless crops
 * of the board's Snow, regolith, frosting and jungle textures, cut by
 * scripts/art/title-land.ts from the rectangles of
 * src/assets/title-land-pieces.json. The main menu shows a strip or a patch
 * of each, so it loads 0.18 MB in place of the textures' 1.85 MB.
 */
export type TitleLandPieceIdV7 = "snow" | "regolith" | "frosting" | "jungle";

export interface TitleLandPieceV7 {
  readonly url: string;
  readonly width: number;
  readonly height: number;
  /** The piece spans its texture's period from west to east. */
  readonly wraps: boolean;
}

function piece(id: TitleLandPieceIdV7): TitleLandPieceV7 {
  const entry = record.pieces.find((candidate) => candidate.id === id);
  if (entry === undefined) throw new Error(`no title land piece ${id}`);
  return {
    url: chibiArtUrl(`${record.directory}/${id}.png`),
    width: entry.width,
    height: entry.height,
    wraps: entry.wraps,
  };
}

export const TITLE_LAND_PIECES_V7: Readonly<
  Record<TitleLandPieceIdV7, TitleLandPieceV7>
> = {
  snow: piece("snow"),
  regolith: piece("regolith"),
  frosting: piece("frosting"),
  jungle: piece("jungle"),
};
