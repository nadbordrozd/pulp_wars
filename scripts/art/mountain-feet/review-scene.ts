/**
 * Offline review of the mountain feet (beads pulp_wars-ng3a and
 * pulp_wars-hx14, docs/art/COMPOSED_TERRAIN.md): mountains drawn by the real
 * board renderer (drawBoardV7) with the real art objects on four grounds
 * (the default grass, Undead, the Dinosaur jungle and Snow), with the feet
 * off (before) and on (after), at 1:1 and x2. No browser: the software
 * canvas of the jungle review paints images only. Four scenes:
 *
 * - **patch**: a 2 x 3 massif, a lone low mountain, a low ridge, a column
 *   of singles with Ore at its foot, a Mine, a unit on the massif and one
 *   just below a foot (files `<ground>-*.png`).
 * - **massifs**: big and irregular massifs (3 x 3, 4 x 3, 4 x 4, an L, a
 *   T), mountains on every map edge, a Mine and Ore at a massif's foot.
 * - **pieces**: every piece of the set, low and tall, single and ridge,
 *   each variant once, and the mined mountain, standing alone on the
 *   ground (drawn by the massif drawing of the board, by piece).
 * - **map**: the most mountainous window of a generated map, its Grass,
 *   Forest, Mountains, Mines and water as the generator laid them.
 */
import path from "node:path";
import type { ArtSubjectV7 } from "../../../src/assets/chibi-art-v7";
import {
  TERRAIN_ART_KEYS_V7,
  terrainMapArtKeyV7,
} from "../../../src/assets/art-keys-v7";
import { iceFolkSnowVariantV7 } from "../../../src/assets/chibi-direction-ice-folk-presentation";
import { CHIBI_FOREST_ART_SET_V7 } from "../../../src/assets/chibi-forest-pieces-manifest";
import { CHIBI_MOUNTAIN_ART_SET_V7 } from "../../../src/assets/chibi-mountain-ranges-manifest";
import { FACTION_FOREST_ART_SETS_V7 } from "../../../src/assets/faction-forest-pieces-manifest";
import { FACTION_GRASS_TILES_V7 } from "../../../src/assets/faction-grass-manifest";
import {
  RULESET_7_ID,
  generateInitialMapV7,
  type MatchSetupV7,
} from "../../../src/engine/index";
import {
  drawBoardV7,
  type BoardRenderPlanEntryV7,
} from "../../../src/render/canvas/board-renderer-v7";
import { createChibiArtResolverV7 } from "../../../src/render/canvas/chibi-art-resolver-v7";
import { createChibiForestArtV7 } from "../../../src/render/canvas/chibi-forest-v7";
import { chibiCameraZoom } from "../../../src/render/canvas/chibi-geometry-v7";
import {
  createChibiMassifArtV7,
  drawChibiMassifBandV7,
  drawChibiMassifBodiesV7,
  drawChibiMassifMinedV7,
  type ChibiMassifArtV7,
  type MassifPlacementV7,
} from "../../../src/render/canvas/chibi-massif-v7";
import { createFactionForestArtV7 } from "../../../src/render/canvas/faction-forests-v7";
import { createFactionGrassArtV7 } from "../../../src/render/canvas/faction-grass-v7";
import type { FactionGrassIdV7 } from "../../../src/render/canvas/faction-grass-v7";
import { createIceFolkBoardArtV7 } from "../../../src/render/canvas/ice-folk-canvas-v7";
import { createJungleArtV7 } from "../../../src/render/canvas/jungle-look-v7";
import { LIVE_DIRECTION_ART_REGISTRY_V7 } from "../../../src/render/canvas/live-board-look-v7";
import type { MountainFootGroundV7 } from "../../../src/render/canvas/mountain-feet-v7";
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

/**
 * "g" Grass, "f" Forest, "M" Mountain, "m" Mined Mountain, "w" Shallow
 * Water, "d" Deep Water.
 */
const SUBJECT: Readonly<Record<string, ArtSubjectV7>> = {
  g: "TERRAIN:GRASS",
  f: "TERRAIN:FOREST",
  M: "TERRAIN:MOUNTAIN",
  m: "TERRAIN:MINED_MOUNTAIN",
  w: "TERRAIN:SHALLOW_WATER",
  d: "TERRAIN:DEEP_WATER",
};
const ASSET: Readonly<Record<string, string>> = {
  g: terrainMapArtKeyV7("GRASS", 1),
  f: terrainMapArtKeyV7("FOREST", 1),
  M: terrainMapArtKeyV7("MOUNTAIN", 1),
  m: terrainMapArtKeyV7("MOUNTAIN", 1, true),
  w: TERRAIN_ART_KEYS_V7.SHALLOW_WATER,
  d: TERRAIN_ART_KEYS_V7.DEEP_WATER,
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

type Thing = readonly [
  kind: BoardRenderPlanEntryV7["kind"],
  x: number,
  y: number,
  subject: string,
];

interface FeetScene {
  /** The file prefix; the first scene keeps the old names. */
  readonly prefix: string;
  readonly rows: readonly string[];
  readonly things?: readonly Thing[];
  /** Every piece of the set, drawn by piece over the ground. */
  readonly pieces?: boolean;
}

const PATCH: FeetScene = {
  prefix: "",
  rows: [
    "gggggggggg",
    "gMMgggggMg",
    "gMMggMggMg",
    "gMMgggggMg",
    "ggggmgMMgg",
    "gggggggggg",
  ],
  things: [
    ["RESOURCE", 8, 3, "RESOURCE:ORE"],
    ["UNIT", 2, 3, "UNIT:FIGHTER"],
    ["UNIT", 5, 3, "UNIT:FIGHTER"],
  ],
};

const MASSIFS: FeetScene = {
  prefix: "massifs-",
  rows: [
    "MMgggggggggMMM",
    "MMggMMMggggMMM",
    "gggMMMMggMMMgM",
    "gggMMMMggMMMgg",
    "ggggMMMggMMMgg",
    "gMgggggggggggg",
    "gMggMMMMgMgMgg",
    "gMMgMMMMgMMMgg",
    "ggggMMMMggMggg",
    "gMMMMMMMggggmM",
    "MMggggggggggMM",
  ],
  things: [
    ["RESOURCE", 5, 4, "RESOURCE:ORE"],
    ["UNIT", 6, 7, "UNIT:FIGHTER"],
  ],
};

/** Each piece of the set on its own, a cell apart, rows two cells apart. */
function piecePlacements(art: ChibiMassifArtV7): {
  readonly pieces: MassifPlacementV7[];
  readonly mines: { x: number; y: number; index: number }[];
} {
  const pieces: MassifPlacementV7[] = [];
  const kinds: [1 | 2, boolean, number][] = [
    [1, false, art.counts.low1],
    [2, false, art.counts.low2],
    [1, true, art.counts.tall1],
    [2, true, art.counts.tall2],
  ];
  let y = 1;
  for (const [columns, tall, count] of kinds) {
    let x = 1;
    for (let variant = 0; variant < count; variant += 1) {
      if (x + columns > PIECES_WIDTH - 1) {
        x = 1;
        y += 2;
      }
      pieces.push({ x, y, columns, tall, variant });
      x += columns + 1;
    }
    y += 2;
  }
  const mines = Array.from({ length: art.minedCount }, (_, index) => ({
    x: 1 + 2 * index,
    y,
    index,
  }));
  return { pieces, mines };
}

const PIECES_WIDTH = 14;
const PIECES: FeetScene = {
  prefix: "pieces-",
  rows: Array.from({ length: 17 }, () => "g".repeat(PIECES_WIDTH)),
  pieces: true,
};

/** The most mountainous 14 x 10 window of a few generated maps. */
function mapScene(): FeetScene {
  const width = 14;
  const height = 10;
  let best: { rows: string[]; count: number } = { rows: [], count: -1 };
  for (const [seed, mapType] of [
    [7, "PANGEA"],
    [11, "PANGEA"],
    [19, "DRY_LAND"],
    [23, "CONTINENTS"],
    [31, "DRY_LAND"],
    [42, "PANGEA"],
  ] as const) {
    const setup: MatchSetupV7 = {
      rulesetId: RULESET_7_ID,
      seed,
      width: 20,
      height: 20,
      aiCount: 1,
      aiDifficulty: "NORMAL",
      aiMode: "RIVAL",
      humanColor: "CORAL",
      factions: ["ORIGINAL", "GOBLIN"],
      mapType,
      mapGenerationRevision: "REGIONAL_BIOMES_NAVAL_V4",
      curiosities: false,
    } as MatchSetupV7;
    const generated = generateInitialMapV7(setup);
    if (!generated.ok) continue;
    const board = generated.map.board;
    const mark = new Map<string, string>();
    for (const tile of board.tiles)
      mark.set(
        `${tile.at.x},${tile.at.y}`,
        tile.terrain === "MOUNTAIN"
          ? tile.improvement === "MINE"
            ? "m"
            : "M"
          : tile.terrain === "FOREST"
            ? "f"
            : tile.terrain === "SHALLOW_WATER"
              ? "w"
              : tile.terrain === "DEEP_WATER"
                ? "d"
                : "g",
      );
    for (let y0 = 0; y0 + height <= board.height; y0 += 1)
      for (let x0 = 0; x0 + width <= board.width; x0 += 1) {
        const rows: string[] = [];
        let count = 0;
        for (let y = y0; y < y0 + height; y += 1) {
          let row = "";
          for (let x = x0; x < x0 + width; x += 1) {
            const m = mark.get(`${x},${y}`) ?? "g";
            if (m === "M" || m === "m") count += 1;
            row += m;
          }
          rows.push(row);
        }
        if (count > best.count) best = { rows, count };
      }
  }
  return { prefix: "map-", rows: best.rows };
}

function entries(
  scene: FeetScene,
  ground: FeetGround,
): BoardRenderPlanEntryV7[] {
  const out: BoardRenderPlanEntryV7[] = [];
  scene.rows.forEach((row, y) =>
    [...row].forEach((mark, x) => {
      const land = mark !== "w" && mark !== "d";
      out.push({
        key: `terrain:${x},${y}`,
        kind: "TERRAIN",
        layer: 1,
        at: { x, y },
        assetId: ASSET[mark] as string,
        artSubject: SUBJECT[mark] as ArtSubjectV7,
        ...(ground.faction === undefined || !land
          ? {}
          : { factionGrass: ground.faction }),
        ...(ground.snow === true && land
          ? { snow: { edges: 0, variant: iceFolkSnowVariantV7({ x, y }) } }
          : {}),
        ownerId: 1,
        ownerColor: OWNER,
      });
    }),
  );
  for (const [kind, x, y, subject] of scene.things ?? [])
    out.push({
      key:
        kind === "UNIT" ? `unit:${x},${y}` : `${kind.toLowerCase()}:${x},${y}`,
      kind,
      layer: kind === "UNIT" ? 5 : kind === "RESOURCE" ? 3 : 4,
      at: { x, y },
      assetId: subject.toLowerCase(),
      artSubject: subject as ArtSubjectV7,
      ...(kind === "UNIT" ? { ownerColor: OWNER, ownerId: 1 } : {}),
    });
  return out.sort(
    (a, b) => a.at.y - b.at.y || a.layer - b.layer || a.at.x - b.at.x,
  );
}

function drawOnce(scene: FeetScene, ground: FeetGround, feet: boolean): Raster {
  const width = (scene.rows[0]?.length ?? 0) * CELL;
  const height = scene.rows.length * CELL;
  const target: Raster = {
    width,
    height,
    data: new Uint8ClampedArray(width * height * 4),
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
  const plan = {
    version: 7 as const,
    entries: entries(scene, ground),
    targets: [],
  };
  const context = softwareContext(target);
  const camera = {
    offsetX: CELL / 2,
    offsetY: CELL / 2,
    zoom: chibiCameraZoom(1),
  };
  for (let frame = 0; frame < 3; frame += 1) {
    target.data.fill(0);
    drawBoardV7({
      context,
      viewport: { width: target.width, height: target.height },
      devicePixelRatio: 1,
      camera,
      plan,
      chibiArt: art,
      direction: { spec: LIVE_DIRECTION_V7, art },
      forestArt: forest,
      mountainArt: mountains,
      factionGrassArt: grass,
      jungleArt,
      iceFolkArt,
    } as Parameters<typeof drawBoardV7>[0]);
    const massif = mountains.resolve();
    if (scene.pieces === true && massif !== null) {
      const footGround: MountainFootGroundV7 =
        ground.snow === true ? "SNOW" : (ground.faction ?? "NEUTRAL");
      const groundAt = (): MountainFootGroundV7 => footGround;
      const drawFrame = { camera, devicePixelRatio: 1, sceneAlpha: 1 };
      const { pieces, mines } = piecePlacements(massif);
      for (const piece of pieces) {
        drawChibiMassifBodiesV7(
          context,
          drawFrame,
          massif,
          { mined: null, bodies: [piece], band: null },
          null,
          groundAt,
        );
        if (!piece.tall)
          for (let column = 0; column < piece.columns; column += 1)
            drawChibiMassifBandV7(
              context,
              drawFrame,
              massif,
              { x: piece.x + column, y: piece.y },
              { mined: null, bodies: [], band: { piece, column } },
              null,
            );
      }
      for (const mine of mines)
        for (const part of ["BODY", "BAND"] as const)
          drawChibiMassifMinedV7(
            context,
            drawFrame,
            massif,
            mine,
            mine.index,
            part,
            null,
            (image) => image,
            groundAt,
          );
    }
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
  for (const scene of [PATCH, MASSIFS, PIECES, mapScene()])
    for (const ground of GROUNDS) {
      const name = `${scene.prefix}${ground.name}`;
      const before = await settleScene(() => drawOnce(scene, ground, false));
      const after = await settleScene(() => drawOnce(scene, ground, true));
      for (const [side, raster] of [
        ["before", before],
        ["after", after],
      ] as const) {
        const one = path.join(out, `${name}-${side}.png`);
        const two = path.join(out, `${name}-${side}-x2.png`);
        await writePng(raster, one);
        await writePng(raster, two, 2);
        files.push(one, two);
      }
      // Before | after, side by side.
      const pair = beside(before, after);
      const compare = path.join(out, `${name}-compare.png`);
      const compareTwo = path.join(out, `${name}-compare-x2.png`);
      await writePng(pair, compare);
      await writePng(pair, compareTwo, 2);
      files.push(compare, compareTwo);
    }
  return files;
}
