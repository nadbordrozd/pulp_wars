/**
 * Offline review of the terrain looks of bead pulp_wars-0ply
 * (docs/art/IMPORTED_FROM_BORDER_MARCHES.md): the Cult peat bog, the Ice
 * Folk Snow and the Dinosaur jungle's small woods, drawn by the real board
 * renderer (drawBoardV7) with the real art objects into the software canvas
 * of the jungle review, no browser. Each scene is drawn before the bead
 * (`borderGrounds` and the jungle's `clumps` off) and after it, at 1:1 and
 * x2, with before | after side by side.
 *
 * Scenes:
 *
 * - **cult** / **ice**: a patch of the faction's land (8 x 8 cells inside
 *   Human land) with its capital, a village, a wood, Mountains, resources,
 *   a Road-free open stretch, units of the faction and two Human units.
 * - **cult-field** / **ice-field**: 16 x 16 cells of the faction's open
 *   land with a few units, where a repeat of the ground would show.
 * - **jungle**: Dinosaur land with woods of one, two and three cells (the
 *   lone-palm case), one with a resource and one with a unit in it.
 *
 * The software canvas paints images only: the territory border, highlights
 * and labels are not drawn, so a border line is added over the result.
 */
import path from "node:path";
import sharp from "sharp";
import type { ArtSubjectV7 } from "../../../src/assets/chibi-art-v7";
import { iceFolkSnowVariantV7 } from "../../../src/assets/chibi-direction-ice-folk-presentation";
import { CHIBI_FOREST_ART_SET_V7 } from "../../../src/assets/chibi-forest-pieces-manifest";
import { CHIBI_MOUNTAIN_ART_SET_V7 } from "../../../src/assets/chibi-mountain-ranges-manifest";
import { FACTION_FOREST_ART_SETS_V7 } from "../../../src/assets/faction-forest-pieces-manifest";
import { factionGrassTilesV7 } from "../../../src/assets/faction-grass-manifest";
import { SNOW_GROUND_V7 } from "../../../src/assets/border-grounds-manifest";
import {
  drawBoardV7,
  type BoardRenderPlanEntryV7,
} from "../../../src/render/canvas/board-renderer-v7";
import { createChibiArtResolverV7 } from "../../../src/render/canvas/chibi-art-resolver-v7";
import { createChibiForestArtV7 } from "../../../src/render/canvas/chibi-forest-v7";
import { chibiCameraZoom } from "../../../src/render/canvas/chibi-geometry-v7";
import { createChibiMassifArtV7 } from "../../../src/render/canvas/chibi-massif-v7";
import {
  createFactionForestArtV7,
  type FactionForestIdV7,
} from "../../../src/render/canvas/faction-forests-v7";
import {
  createFactionGrassArtV7,
  type FactionGrassIdV7,
} from "../../../src/render/canvas/faction-grass-v7";
import {
  SNOW_EDGE_EAST_V7,
  SNOW_EDGE_NORTH_V7,
  SNOW_EDGE_SOUTH_V7,
  SNOW_EDGE_WEST_V7,
} from "../../../src/render/canvas/ice-folk-board-plan-v7";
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

/** "g" Grass, "F" Forest, "M" Mountain, "w" Shallow Water. */
const SUBJECT: Readonly<Record<string, ArtSubjectV7>> = {
  g: "TERRAIN:GRASS",
  F: "TERRAIN:FOREST",
  M: "TERRAIN:MOUNTAIN",
  w: "TERRAIN:SHALLOW_WATER",
};
const ASSET: Readonly<Record<string, string>> = {
  g: "v7-terrain-grass-1",
  F: "v7-terrain-forest-1",
  M: "v7-terrain-mountain-1",
  w: "v7-terrain-shallow-water",
};

type Faction = "CULT" | "ICE_FOLK" | "DINOSAUR";

const COLOURS: Readonly<Record<Faction | "HUMAN", string>> = {
  CULT: "#8a5cc8",
  ICE_FOLK: "#37b1fa",
  DINOSAUR: "#3fae5a",
  HUMAN: "#f06762",
};

type Thing = readonly [
  kind: BoardRenderPlanEntryV7["kind"],
  x: number,
  y: number,
  subject: string,
  human?: boolean,
];

interface Scene {
  readonly name: string;
  readonly faction: Faction;
  readonly rows: readonly string[];
  readonly things: readonly Thing[];
}

const PATCH_ROWS = [
  "ggMMggFFgg",
  "gMMMggFFFg",
  "gMMMggFFFg",
  "ggMggggFFg",
  "ggggggggFg",
  "FFgggggggg",
  "FFFggggFFg",
  "FFFgggFFFg",
  "gFFgggFFMg",
  "gggggggggg",
] as const;

function patch(faction: "CULT" | "ICE_FOLK", units: string[]): Scene {
  const f = faction;
  return {
    name: f === "CULT" ? "cult" : "ice",
    faction,
    rows: PATCH_ROWS,
    things: [
      ["CITY", 4, 4, `CITY:${f}:2`],
      ["SITE", 5, 6, "SITE:VILLAGE"],
      ["RESOURCE", 7, 2, "RESOURCE:FRUIT"],
      ["RESOURCE", 1, 6, "RESOURCE:GAME"],
      ["RESOURCE", 2, 2, "RESOURCE:ORE"],
      ["RESOURCE", 6, 4, "RESOURCE:FERTILE_GROUND"],
      ["UNIT", 5, 5, units[0] ?? ""],
      ["UNIT", 3, 6, units[1] ?? ""],
      ["UNIT", 3, 2, units[2] ?? ""],
      ["UNIT", 6, 3, units[3] ?? ""],
      ["UNIT", 2, 4, units[4] ?? ""],
      ["UNIT", 7, 7, units[5] ?? ""],
      ["UNIT", 4, 7, "UNIT:FIGHTER", true],
      ["UNIT", 6, 0, "UNIT:FIGHTER", true],
    ],
  };
}

function field(faction: "CULT" | "ICE_FOLK", units: string[]): Scene {
  const rows = Array.from({ length: 16 }, () => "g".repeat(16));
  const things: Thing[] = units.map((subject, index): Thing => [
    "UNIT",
    3 + ((index * 5) % 11),
    3 + ((index * 7) % 10),
    subject,
  ]);
  things.push(["UNIT", 12, 12, "UNIT:FIGHTER", true]);
  return {
    name: faction === "CULT" ? "cult-field" : "ice-field",
    faction,
    rows,
    things,
  };
}

const CULT_UNITS = [
  "UNIT:CULT:FIGHTER",
  "UNIT:CULT:HORROR",
  "UNIT:CULT:FROG",
  "UNIT:CULT:MARKSMAN",
  "UNIT:CULT:IMP",
  "UNIT:CULT:RAIDER",
];
const ICE_UNITS = [
  "UNIT:ICE_FOLK:FIGHTER",
  "UNIT:ICE_FOLK:KNIGHT",
  "UNIT:ICE_FOLK:GUARD",
  "UNIT:ICE_FOLK:MARKSMAN",
  "UNIT:ICE_FOLK:RAIDER",
  "UNIT:ICE_FOLK:CAPTAIN",
];

const JUNGLE: Scene = {
  name: "jungle",
  faction: "DINOSAUR",
  rows: [
    "gggggggggg",
    "gFggFgggFg",
    "ggggggFggg",
    "gFFggggggg",
    "gggggFggFg",
    "gFgggFggFg",
    "ggggggggFg",
    "gFggFFgggg",
    "ggggFggFgg",
    "gggggggggg",
  ],
  things: [
    ["RESOURCE", 6, 2, "RESOURCE:GAME"],
    ["UNIT", 8, 6, "UNIT:DINOSAUR:RAIDER"],
    ["UNIT", 3, 5, "UNIT:DINOSAUR:FIGHTER"],
    ["UNIT", 6, 6, "UNIT:FIGHTER", true],
  ],
};

export const SCENES: readonly Scene[] = [
  patch("CULT", CULT_UNITS),
  patch("ICE_FOLK", ICE_UNITS),
  field("CULT", CULT_UNITS.slice(0, 4)),
  field("ICE_FOLK", ICE_UNITS.slice(0, 4)),
  JUNGLE,
];

function entries(scene: Scene): BoardRenderPlanEntryV7[] {
  const size = scene.rows.length;
  const width = scene.rows[0]?.length ?? 0;
  const inside = (x: number, y: number): boolean =>
    x >= 1 && y >= 1 && x <= width - 2 && y <= size - 2;
  const land = (x: number, y: number): boolean => {
    const mark = scene.rows[y]?.[x];
    return mark !== undefined && mark !== "w";
  };
  const snowy = (x: number, y: number): boolean =>
    scene.faction === "ICE_FOLK" && inside(x, y) && land(x, y);
  const out: BoardRenderPlanEntryV7[] = [];
  scene.rows.forEach((row, y) =>
    [...row].forEach((mark, x) => {
      const own = inside(x, y);
      const grass: FactionGrassIdV7 | undefined =
        own && scene.faction !== "ICE_FOLK" && land(x, y)
          ? scene.faction
          : undefined;
      let edges = 0;
      for (const [bit, dx, dy] of [
        [SNOW_EDGE_NORTH_V7, 0, -1],
        [SNOW_EDGE_EAST_V7, 1, 0],
        [SNOW_EDGE_SOUTH_V7, 0, 1],
        [SNOW_EDGE_WEST_V7, -1, 0],
      ] as const)
        if (!snowy(x + dx, y + dy)) edges |= bit;
      out.push({
        key: `terrain:${x},${y}`,
        kind: "TERRAIN",
        layer: 1,
        at: { x, y },
        assetId: ASSET[mark] as string,
        artSubject: SUBJECT[mark] as ArtSubjectV7,
        ...(grass === undefined ? {} : { factionGrass: grass }),
        ...(own && mark === "F"
          ? { factionForest: scene.faction as FactionForestIdV7 }
          : {}),
        ...(snowy(x, y)
          ? { snow: { edges, variant: iceFolkSnowVariantV7({ x, y }) } }
          : {}),
        ownerId: own ? 1 : 2,
        ownerColor: own ? COLOURS[scene.faction] : COLOURS.HUMAN,
      });
    }),
  );
  let unit = 0;
  for (const [kind, x, y, subject, human] of scene.things) {
    const owner = human === true ? 2 : 1;
    const colour = human === true ? COLOURS.HUMAN : COLOURS[scene.faction];
    out.push({
      key:
        kind === "UNIT"
          ? `unit:${(unit += 1)}`
          : kind === "CITY"
            ? "city:1"
            : `${kind.toLowerCase()}:${x},${y}`,
      kind,
      layer: kind === "UNIT" ? 5 : kind === "RESOURCE" ? 3 : 4,
      at: { x, y },
      assetId: subject.toLowerCase(),
      artSubject: subject as ArtSubjectV7,
      ...(kind === "UNIT" || kind === "CITY"
        ? { ownerColor: colour, ownerId: owner }
        : {}),
      ...(kind === "CITY" ? { value: 2, population: 1 } : {}),
    });
  }
  return out.sort(
    (a, b) => a.at.y - b.at.y || a.layer - b.layer || a.at.x - b.at.x,
  );
}

/** The look before the bead (false) or after it (true). */
function drawOnce(scene: Scene, after: boolean): Raster {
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
  const jungleArt = createJungleArtV7({
    environment: env,
    redraw,
    clumps: after,
  });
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
  });
  const grass = createFactionGrassArtV7({
    environment: env,
    redraw,
    tiles: factionGrassTilesV7({ jungle: true, borderGrounds: after }),
  });
  const iceFolkArt = createIceFolkBoardArtV7(
    env as never,
    after ? { snowGround: SNOW_GROUND_V7, redraw } : {},
  );
  const plan = { version: 7 as const, entries: entries(scene), targets: [] };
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

/** The territory border, like the board's. */
function border(raster: Raster, scene: Scene): void {
  const put = (x: number, y: number, rgb: readonly number[]): void => {
    if (x < 0 || y < 0 || x >= raster.width || y >= raster.height) return;
    raster.data.set(
      [rgb[0] ?? 0, rgb[1] ?? 0, rgb[2] ?? 0, 255],
      (y * raster.width + x) * 4,
    );
  };
  const hex = COLOURS[scene.faction];
  const lit = [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  const dark = lit.map((c) => Math.round(c * 0.35));
  const x0 = CELL;
  const y0 = CELL;
  const x1 = raster.width - CELL;
  const y1 = raster.height - CELL;
  for (let k = -1; k <= 1; k += 1) {
    const colour = k === 0 ? lit : dark;
    for (let t = x0; t < x1; t += 1) {
      put(t, y0 + k, colour);
      put(t, y1 + k, colour);
    }
    for (let t = y0; t < y1; t += 1) {
      put(x0 + k, t, colour);
      put(x1 + k, t, colour);
    }
  }
}

/** Before | after side by side with a gap. */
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

export async function renderTerrainLooksReview(
  out: string,
  only?: string,
): Promise<string[]> {
  const files: string[] = [];
  for (const scene of SCENES) {
    if (only !== undefined && !scene.name.startsWith(only)) continue;
    const pair: Raster[] = [];
    for (const [side, after] of [
      ["before", false],
      ["after", true],
    ] as const) {
      const raster = await settleScene(() => drawOnce(scene, after));
      border(raster, scene);
      pair.push(raster);
      const one = path.join(out, `${scene.name}-${side}.png`);
      const two = path.join(out, `${scene.name}-${side}-x2.png`);
      await writePng(raster, one);
      await writePng(raster, two, 2);
      files.push(one, two);
    }
    const [before, after] = pair as [Raster, Raster];
    const compare = path.join(out, `${scene.name}-compare.png`);
    await writePng(beside(before, after), compare);
    files.push(compare);
    // The middle of the scene, enlarged: before above after.
    const crop = Math.min(before.width, 400);
    const cut = async (raster: Raster): Promise<Buffer> =>
      sharp(Buffer.from(raster.data), {
        raw: { width: raster.width, height: raster.height, channels: 4 },
      })
        .extract({
          left: Math.max(0, (raster.width - crop) >> 1),
          top: Math.max(0, (raster.height - crop) >> 1),
          width: crop,
          height: Math.min(crop, raster.height),
        })
        .resize(crop * 2, Math.min(crop, raster.height) * 2, {
          kernel: "nearest",
        })
        .png()
        .toBuffer();
    const zoom = path.join(out, `${scene.name}-compare-x2.png`);
    const h = Math.min(crop, before.height) * 2;
    await sharp({
      create: {
        width: crop * 4 + 8,
        height: h,
        channels: 4,
        background: "#20262a",
      },
    })
      .composite([
        { input: await cut(before), left: 0, top: 0 },
        { input: await cut(after), left: crop * 2 + 8, top: 0 },
      ])
      .flatten({ background: "#20262a" })
      .png()
      .toFile(zoom);
    files.push(zoom);
  }
  return files;
}
