/**
 * Offline review of the mountain feet (bead pulp_wars-ng3a,
 * docs/art/COMPOSED_TERRAIN.md): a patch of mountains drawn by the real
 * board renderer (drawBoardV7) with the real art objects on four grounds
 * (the default grass, Undead, the Dinosaur jungle and Snow), with the feet
 * off (before) and on (after), at 1:1 and x2. The patch holds a 2 x 3
 * massif, a lone low mountain, a low ridge, a column of singles with Ore at
 * its foot, a Mine, a unit on the massif and one just below a foot. No
 * browser: the software canvas of the jungle review paints images only.
 */
import path from "node:path";
import type { ArtSubjectV7 } from "../../../src/assets/chibi-art-v7";
import { iceFolkSnowVariantV7 } from "../../../src/assets/chibi-direction-ice-folk-presentation";
import { CHIBI_FOREST_ART_SET_V7 } from "../../../src/assets/chibi-forest-pieces-manifest";
import { CHIBI_MOUNTAIN_ART_SET_V7 } from "../../../src/assets/chibi-mountain-ranges-manifest";
import { FACTION_FOREST_ART_SETS_V7 } from "../../../src/assets/faction-forest-pieces-manifest";
import { FACTION_GRASS_TILES_V7 } from "../../../src/assets/faction-grass-manifest";
import {
  drawBoardV7,
  type BoardRenderPlanEntryV7,
} from "../../../src/render/canvas/board-renderer-v7";
import { createChibiArtResolverV7 } from "../../../src/render/canvas/chibi-art-resolver-v7";
import { createChibiForestArtV7 } from "../../../src/render/canvas/chibi-forest-v7";
import { chibiCameraZoom } from "../../../src/render/canvas/chibi-geometry-v7";
import { createChibiMassifArtV7 } from "../../../src/render/canvas/chibi-massif-v7";
import { createFactionForestArtV7 } from "../../../src/render/canvas/faction-forests-v7";
import { createFactionGrassArtV7 } from "../../../src/render/canvas/faction-grass-v7";
import type { FactionGrassIdV7 } from "../../../src/render/canvas/faction-grass-v7";
import { createIceFolkBoardArtV7 } from "../../../src/render/canvas/ice-folk-canvas-v7";
import { createJungleArtV7 } from "../../../src/render/canvas/jungle-look-v7";
import { LIVE_DIRECTION_ART_REGISTRY_V7 } from "../../../src/render/canvas/live-board-look-v7";
import {
  LIVE_DIRECTION_V7,
  createDirectedChibiArtV7,
} from "../../../src/render/canvas/visual-direction-v7";
import {
  environment,
  settleScene,
  softwareContext,
  writePng,
  type Raster,
} from "../jungle-look/review-scene";

const CELL = 80;

/** "g" Grass, "M" Mountain, "m" Mined Mountain. */
const ROWS = [
  "gggggggggg",
  "gMMgggggMg",
  "gMMggMggMg",
  "gMMgggggMg",
  "ggggmgMMgg",
  "gggggggggg",
] as const;
const WIDTH = ROWS[0].length;
const HEIGHT = ROWS.length;

const SUBJECT: Readonly<Record<string, ArtSubjectV7>> = {
  g: "TERRAIN:GRASS",
  M: "TERRAIN:MOUNTAIN",
  m: "TERRAIN:MINED_MOUNTAIN",
};
const ASSET: Readonly<Record<string, string>> = {
  g: "v7-terrain-grass-1",
  M: "v7-terrain-mountain-1",
  m: "v7-terrain-mined-mountain-1",
};

export interface FeetGround {
  readonly name: string;
  readonly faction?: FactionGrassIdV7;
  readonly snow?: boolean;
}

export const GROUNDS: readonly FeetGround[] = [
  { name: "grass" },
  { name: "undead", faction: "UNDEAD" },
  { name: "dinosaur", faction: "DINOSAUR" },
  { name: "snow", snow: true },
];

const OWNER = "#3f8fd8";

function entries(ground: FeetGround): BoardRenderPlanEntryV7[] {
  const out: BoardRenderPlanEntryV7[] = [];
  ROWS.forEach((row, y) =>
    [...row].forEach((mark, x) => {
      out.push({
        key: `terrain:${x},${y}`,
        kind: "TERRAIN",
        layer: 1,
        at: { x, y },
        assetId: ASSET[mark] as string,
        artSubject: SUBJECT[mark] as ArtSubjectV7,
        ...(ground.faction === undefined
          ? {}
          : { factionGrass: ground.faction }),
        ...(ground.snow === true
          ? { snow: { edges: 0, variant: iceFolkSnowVariantV7({ x, y }) } }
          : {}),
        ownerId: 1,
        ownerColor: OWNER,
      });
    }),
  );
  const thing = (
    kind: BoardRenderPlanEntryV7["kind"],
    x: number,
    y: number,
    subject: string,
    extra: Partial<BoardRenderPlanEntryV7> = {},
  ): void =>
    void out.push({
      key: `${kind.toLowerCase()}:${x},${y}`,
      kind,
      layer: kind === "UNIT" ? 5 : kind === "RESOURCE" ? 3 : 4,
      at: { x, y },
      assetId: subject.toLowerCase(),
      artSubject: subject as ArtSubjectV7,
      ...extra,
    });
  thing("RESOURCE", 8, 3, "RESOURCE:ORE");
  thing("UNIT", 2, 3, "UNIT:FIGHTER", {
    key: "unit:1",
    ownerColor: OWNER,
    ownerId: 1,
  });
  thing("UNIT", 5, 3, "UNIT:FIGHTER", {
    key: "unit:2",
    ownerColor: OWNER,
    ownerId: 1,
  });
  return out.sort(
    (a, b) => a.at.y - b.at.y || a.layer - b.layer || a.at.x - b.at.x,
  );
}

function drawOnce(ground: FeetGround, feet: boolean): Raster {
  const target: Raster = {
    width: WIDTH * CELL,
    height: HEIGHT * CELL,
    data: new Uint8ClampedArray(WIDTH * CELL * HEIGHT * CELL * 4),
  };
  const env = environment();
  const redraw = (): void => undefined;
  const base = createChibiArtResolverV7({ environment: env, redraw });
  const art = createDirectedChibiArtV7({
    base,
    direction: LIVE_DIRECTION_V7,
    environment: env,
    samples: createChibiArtResolverV7({
      environment: env,
      registry: LIVE_DIRECTION_ART_REGISTRY_V7,
      redraw,
    }),
  });
  const jungleArt = createJungleArtV7({ environment: env, redraw });
  const forest = createFactionForestArtV7({
    environment: env,
    redraw,
    base: createChibiForestArtV7({
      environment: env,
      redraw,
      set: CHIBI_FOREST_ART_SET_V7,
    }),
    sets: FACTION_FOREST_ART_SETS_V7,
    jungle: jungleArt,
  });
  const mountains = createChibiMassifArtV7({
    environment: env,
    redraw,
    set: CHIBI_MOUNTAIN_ART_SET_V7,
    feet,
  });
  const grass = createFactionGrassArtV7({
    environment: env,
    redraw,
    tiles: FACTION_GRASS_TILES_V7,
  });
  const iceFolkArt = createIceFolkBoardArtV7(env as never);
  const plan = { version: 7 as const, entries: entries(ground), targets: [] };
  const context = softwareContext(target);
  for (let frame = 0; frame < 3; frame += 1) {
    target.data.fill(0);
    drawBoardV7({
      context,
      viewport: { width: target.width, height: target.height },
      devicePixelRatio: 1,
      camera: {
        offsetX: CELL / 2,
        offsetY: CELL / 2,
        zoom: chibiCameraZoom(1),
      },
      plan,
      chibiArt: art,
      direction: { spec: LIVE_DIRECTION_V7, art },
      forestArt: forest,
      mountainArt: mountains,
      factionGrassArt: grass,
      jungleArt,
      iceFolkArt,
    } as Parameters<typeof drawBoardV7>[0]);
  }
  return target;
}

/** Stacks rasters side by side with a gap. */
function beside(left: Raster, right: Raster, gap = 8): Raster {
  const width = left.width + gap + right.width;
  const height = Math.max(left.height, right.height);
  const out: Raster = {
    width,
    height,
    data: new Uint8ClampedArray(width * height * 4),
  };
  for (const [source, x0] of [
    [left, 0],
    [right, left.width + gap],
  ] as const)
    for (let y = 0; y < source.height; y += 1)
      out.data.set(
        source.data.subarray(y * source.width * 4, (y + 1) * source.width * 4),
        (y * width + x0) * 4,
      );
  return out;
}

export async function renderMountainFeetReview(out: string): Promise<string[]> {
  const files: string[] = [];
  for (const ground of GROUNDS) {
    const before = await settleScene(() => drawOnce(ground, false));
    const after = await settleScene(() => drawOnce(ground, true));
    for (const [name, raster] of [
      ["before", before],
      ["after", after],
    ] as const) {
      const one = path.join(out, `${ground.name}-${name}.png`);
      const two = path.join(out, `${ground.name}-${name}-x2.png`);
      await writePng(raster, one);
      await writePng(raster, two, 2);
      files.push(one, two);
    }
    // Before | after, side by side.
    const pair = beside(before, after);
    const compare = path.join(out, `${ground.name}-compare.png`);
    const compareTwo = path.join(out, `${ground.name}-compare-x2.png`);
    await writePng(pair, compare);
    await writePng(pair, compareTwo, 2);
    files.push(compare, compareTwo);
  }
  return files;
}
