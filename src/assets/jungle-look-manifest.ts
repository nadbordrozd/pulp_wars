import { chibiArtUrl } from "./chibi-art-manifest";

/**
 * The jungle look of the Dinosaur territory (bead pulp_wars-i5xw,
 * docs/art/IMPORTED_FROM_BORDER_MARCHES.md): the jungle terrain of the
 * user's sibling game Border Marches, copied file for file. Border Marches
 * draws on the same 80 px cell, so every sprite is drawn 1:1, never scaled
 * or mirrored (the sun is at the bottom left).
 *
 * - The **ground**: one periodic texture of 12 x 12 cells, sampled by a
 *   cell's place on the map like every textured ground.
 * - The **trees** of the canopy: broadleaves, palms and bananas, crowded on
 *   the Forest cells by blue noise (src/render/canvas/jungle-crowd-v7.ts).
 * - The **undergrowth**: ferns, big leaves, creepers, flowers, leaf
 *   litter, a lily puddle, a mossy log, red blossoms and a few small
 *   pieces, sparse on the open Grass.
 */

const DIRECTORY = "assets/chibi/terrain/jungle";

export interface JungleSpriteAssetV7 {
  /** Unique within the look, e.g. `tree:palm-3`. */
  readonly key: string;
  readonly url: string;
  readonly width: number;
  readonly height: number;
}

export interface JungleTreeAssetV7 extends JungleSpriteAssetV7 {
  readonly species: "broadleaf" | "palm" | "banana";
}

/** A flat piece lies on the ground; a clump stands on its foot. */
export type JungleSceneryLayerV7 = "patch" | "clump";

export interface JungleSceneryAssetV7 extends JungleSpriteAssetV7 {
  readonly layer: JungleSceneryLayerV7;
  /** How often it is picked among its layer's pieces. */
  readonly weight: number;
}

const url = (folder: string, file: string): string =>
  chibiArtUrl(`${DIRECTORY}/${folder}/${file}.png`);

/** The ground texture and its first cell (the swatch the interface shows). */
export const JUNGLE_GROUND_V7 = {
  url: url("ground", "jungle"),
  swatchUrl: url("ground", "jungle-swatch"),
  columns: 12,
  rows: 12,
} as const;

const TREE_ROWS: readonly (readonly [
  JungleTreeAssetV7["species"],
  number,
  number,
  number,
])[] = [
  ["banana", 1, 60, 58],
  ["banana", 2, 59, 60],
  ["banana", 3, 58, 59],
  ["banana", 4, 55, 57],
  ["broadleaf", 1, 56, 59],
  ["broadleaf", 2, 55, 59],
  ["broadleaf", 3, 55, 59],
  ["broadleaf", 4, 55, 59],
  ["broadleaf", 5, 46, 62],
  ["broadleaf", 6, 44, 62],
  ["broadleaf", 7, 45, 62],
  ["broadleaf", 8, 52, 61],
  ["broadleaf", 9, 61, 47],
  ["broadleaf", 10, 61, 47],
  ["broadleaf", 11, 61, 47],
  ["broadleaf", 12, 61, 48],
  ["palm", 1, 30, 47],
  ["palm", 2, 33, 47],
  ["palm", 3, 35, 47],
  ["palm", 4, 33, 47],
  ["palm", 5, 36, 47],
  ["palm", 6, 37, 50],
  ["palm", 7, 36, 48],
  ["palm", 8, 37, 52],
];

export const JUNGLE_TREES_V7: readonly JungleTreeAssetV7[] = TREE_ROWS.map(
  ([species, index, width, height]) => ({
    key: `tree:${species}-${index}`,
    url: url("trees", `${species}-${index}`),
    width,
    height,
    species,
  }),
);

/** How common each species is in a wood (Border Marches' jungle mix). */
export const JUNGLE_TREE_WEIGHTS_V7: Readonly<
  Record<JungleTreeAssetV7["species"], number>
> = { broadleaf: 3, palm: 2.4, banana: 1 };

const SCENERY_ROWS: readonly (readonly [
  string,
  string,
  JungleSceneryLayerV7,
  number,
  number,
  number,
])[] = [
  // Border Marches' jungle scenery, with its weights.
  ["scenery", "broad-leaves", "clump", 62, 42, 1],
  ["scenery", "big-leaves", "clump", 60, 50, 1],
  ["scenery", "curly-ferns", "clump", 53, 53, 1],
  ["scenery", "mossy-log", "clump", 57, 47, 0.25],
  ["scenery", "red-blossoms", "clump", 56, 44, 0.8],
  ["scenery", "creepers", "patch", 128, 37, 1.3],
  ["scenery", "flowers", "patch", 114, 32, 1.2],
  ["scenery", "lily-puddle", "patch", 96, 29, 0.2],
  ["scenery", "leaf-litter", "patch", 123, 28, 0.8],
  // Its smaller jungle doodads, as low clumps.
  ["doodads", "fern-a", "clump", 37, 38, 0.8],
  ["doodads", "leaves-a", "clump", 38, 35, 0.8],
  ["doodads", "boulder-a", "clump", 34, 31, 0.4],
  ["doodads", "log-a", "clump", 37, 30, 0.3],
];

export const JUNGLE_SCENERY_V7: readonly JungleSceneryAssetV7[] =
  SCENERY_ROWS.map(([folder, name, layer, width, height, weight]) => ({
    key: `${folder}:${name}`,
    url: url(folder, name),
    width,
    height,
    layer,
    weight,
  }));

/** Every raster of the look, for the preload inventory. */
export const JUNGLE_LOOK_URLS_V7: readonly string[] = [
  JUNGLE_GROUND_V7.url,
  JUNGLE_GROUND_V7.swatchUrl,
  ...JUNGLE_TREES_V7.map((asset) => asset.url),
  ...JUNGLE_SCENERY_V7.map((asset) => asset.url),
];
