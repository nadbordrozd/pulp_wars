/**
 * Offline review of the painted grounds of bead pulp_wars-hqck
 * (docs/art/TEXTURED_GROUNDS.md): the Dwarf moss-covered stones, the
 * Martian regolith and the Candy frosting, drawn by the real board renderer
 * (drawBoardV7) with the real art objects into the software canvas of the
 * jungle review, no browser. Each scene is drawn before the bead
 * (`paintedGrounds` off) and after it, written as before | after sheets:
 * `<scene>-compare.png` at 1:1 and `<scene>-compare-x2.png`, the middle of
 * the scene enlarged x2; for the fields also `<scene>-squint.png` (a third
 * of the size, blurred), where a periodic artifact or a lattice would show.
 * TERRAIN_LOOKS_2_SIDES=1 also writes each side alone, at 1:1 and x2.
 *
 * Scenes:
 *
 * - **dwarf** / **martian** / **candy**: a patch of the faction's land
 *   (8 x 8 cells inside Human land) with its capital, a village, a wood,
 *   Mountains, resources, units of the faction and two Human units.
 * - **dwarf-field** / **martian-field** / **candy-field**: 12 x 12 cells of
 *   the faction's open land with a few units.
 * - **neighbours**: neutral Grass, Dwarf, Martian, Candy and Ice Folk land
 *   side by side, with units on each, where the borders and the values of
 *   the grounds beside each other show.
 *
 * The software canvas paints images only: the territory border is added
 * over the result.
 */
import path from "node:path";
import sharp, { type Sharp } from "sharp";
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

/** "g" Grass, "F" Forest, "M" Mountain. */
const SUBJECT: Readonly<Record<string, ArtSubjectV7>> = {
  g: "TERRAIN:GRASS",
  F: "TERRAIN:FOREST",
  M: "TERRAIN:MOUNTAIN",
};
const ASSET: Readonly<Record<string, string>> = {
  g: "v7-terrain-grass-1",
  F: "v7-terrain-forest-1",
  M: "v7-terrain-mountain-1",
};

type Faction = "DWARF" | "MARTIAN" | "CANDY" | "ICE_FOLK" | "HUMAN";

const COLOURS: Readonly<Record<Faction, string>> = {
  DWARF: "#2db885",
  MARTIAN: "#e83aae",
  CANDY: "#ffb8d8",
  ICE_FOLK: "#10b8ff",
  HUMAN: "#f06762",
};
const OWNER: Readonly<Record<Faction, number>> = {
  HUMAN: 1,
  DWARF: 2,
  MARTIAN: 3,
  CANDY: 4,
  ICE_FOLK: 5,
};

type Thing = readonly [
  kind: BoardRenderPlanEntryV7["kind"],
  x: number,
  y: number,
  subject: string,
  owner: Faction,
];

interface Scene {
  readonly name: string;
  readonly rows: readonly string[];
  /** The owner of each cell, by row: a letter of `LETTER`. */
  readonly owners: readonly string[];
  readonly things: readonly Thing[];
}

const LETTER: Readonly<Record<string, Faction>> = {
  h: "HUMAN",
  d: "DWARF",
  m: "MARTIAN",
  c: "CANDY",
  i: "ICE_FOLK",
};
const letterOf = (faction: Faction): string =>
  Object.keys(LETTER).find((k) => LETTER[k] === faction) ?? "h";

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

const UNITS: Readonly<Record<"DWARF" | "MARTIAN" | "CANDY", string[]>> = {
  DWARF: [
    "UNIT:DWARF:FIGHTER",
    "UNIT:DWARF:KNIGHT",
    "UNIT:DWARF:GUARD",
    "UNIT:DWARF:MARKSMAN",
    "UNIT:DWARF:RAIDER",
    "UNIT:DWARF:CAPTAIN",
  ],
  MARTIAN: [
    "UNIT:MARTIAN:FIGHTER",
    "UNIT:MARTIAN:KNIGHT",
    "UNIT:MARTIAN:GUARD",
    "UNIT:MARTIAN:MARKSMAN",
    "UNIT:MARTIAN:RAIDER",
    "UNIT:MARTIAN:CAPTAIN",
  ],
  CANDY: [
    "UNIT:CANDY:FIGHTER",
    "UNIT:CANDY:KNIGHT",
    "UNIT:CANDY:GUARD",
    "UNIT:CANDY:MARKSMAN",
    "UNIT:CANDY:RAIDER",
    "UNIT:CANDY:CAPTAIN",
  ],
};

function patch(faction: "DWARF" | "MARTIAN" | "CANDY"): Scene {
  const f = faction;
  const units = UNITS[f];
  const l = letterOf(f);
  return {
    name: f.toLowerCase(),
    rows: PATCH_ROWS,
    owners: PATCH_ROWS.map((_, y) =>
      [...PATCH_ROWS[0]]
        .map((__, x) => (x >= 1 && y >= 1 && x <= 8 && y <= 8 ? l : "h"))
        .join(""),
    ),
    things: [
      ["CITY", 4, 4, `CITY:${f}:2`, f],
      ["SITE", 5, 6, "SITE:VILLAGE", f],
      ["RESOURCE", 7, 2, "RESOURCE:FRUIT", f],
      ["RESOURCE", 1, 6, "RESOURCE:GAME", f],
      ["RESOURCE", 2, 2, "RESOURCE:ORE", f],
      ["RESOURCE", 6, 4, "RESOURCE:FERTILE_GROUND", f],
      ["UNIT", 5, 5, units[0] ?? "", f],
      ["UNIT", 3, 6, units[1] ?? "", f],
      ["UNIT", 3, 2, units[2] ?? "", f],
      ["UNIT", 6, 3, units[3] ?? "", f],
      ["UNIT", 2, 4, units[4] ?? "", f],
      ["UNIT", 7, 7, units[5] ?? "", f],
      ["UNIT", 4, 7, "UNIT:FIGHTER", "HUMAN"],
      ["UNIT", 6, 0, "UNIT:FIGHTER", "HUMAN"],
    ],
  };
}

function field(faction: "DWARF" | "MARTIAN" | "CANDY"): Scene {
  const rows = Array.from({ length: 12 }, () => "g".repeat(12));
  const l = letterOf(faction);
  const things: Thing[] = UNITS[faction]
    .slice(0, 4)
    .map((subject, index): Thing => [
      "UNIT",
      2 + ((index * 5) % 9),
      2 + ((index * 7) % 8),
      subject,
      faction,
    ]);
  return {
    name: `${faction.toLowerCase()}-field`,
    rows,
    owners: rows.map((row) => l.repeat(row.length)),
    things,
  };
}

/** Five lands side by side: neutral (Human), Dwarf, Martian, Candy, Ice. */
const NEIGHBOURS: Scene = (() => {
  const columns = "hhhdddmmmccciii";
  const rows = Array.from({ length: 7 }, () => "g".repeat(columns.length));
  rows[1] = "ggggFgggggFgggg";
  rows[5] = "gggggMggggggFgg";
  const things: Thing[] = [];
  for (const [index, faction] of (
    ["HUMAN", "DWARF", "MARTIAN", "CANDY", "ICE_FOLK"] as const
  ).entries()) {
    const x = index * 3 + 1;
    const subject =
      faction === "HUMAN"
        ? "UNIT:FIGHTER"
        : faction === "ICE_FOLK"
          ? "UNIT:ICE_FOLK:FIGHTER"
          : `UNIT:${faction}:FIGHTER`;
    things.push(["UNIT", x, 3, subject, faction]);
    things.push([
      "UNIT",
      x + 1,
      4,
      subject.replace("FIGHTER", "KNIGHT"),
      faction,
    ]);
  }
  return {
    name: "neighbours",
    rows,
    owners: rows.map(() => columns),
    things,
  };
})();

export const SCENES: readonly Scene[] = [
  patch("DWARF"),
  patch("MARTIAN"),
  patch("CANDY"),
  field("DWARF"),
  field("MARTIAN"),
  field("CANDY"),
  NEIGHBOURS,
];

function ownerAt(scene: Scene, x: number, y: number): Faction | undefined {
  const letter = scene.owners[y]?.[x];
  return letter === undefined ? undefined : LETTER[letter];
}

function entries(scene: Scene): BoardRenderPlanEntryV7[] {
  const out: BoardRenderPlanEntryV7[] = [];
  const snowy = (x: number, y: number): boolean =>
    ownerAt(scene, x, y) === "ICE_FOLK";
  scene.rows.forEach((row, y) =>
    [...row].forEach((mark, x) => {
      const owner = ownerAt(scene, x, y) ?? "HUMAN";
      const grass: FactionGrassIdV7 | undefined =
        owner === "DWARF" || owner === "MARTIAN" || owner === "CANDY"
          ? owner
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
        ...(grass !== undefined && mark === "F"
          ? { factionForest: grass as FactionForestIdV7 }
          : {}),
        ...(snowy(x, y)
          ? { snow: { edges, variant: iceFolkSnowVariantV7({ x, y }) } }
          : {}),
        ownerId: OWNER[owner],
        ownerColor: COLOURS[owner],
      });
    }),
  );
  let unit = 0;
  for (const [kind, x, y, subject, owner] of scene.things) {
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
        ? { ownerColor: COLOURS[owner], ownerId: OWNER[owner] }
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
  });
  const grass = createFactionGrassArtV7({
    environment: env,
    redraw,
    tiles: factionGrassTilesV7({
      jungle: true,
      borderGrounds: true,
      paintedGrounds: after,
    }),
  });
  const iceFolkArt = createIceFolkBoardArtV7(env as never, {
    snowGround: SNOW_GROUND_V7,
    redraw,
  });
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

/** Each territory's border, like the board's, where owners differ. */
function borders(raster: Raster, scene: Scene): void {
  const put = (x: number, y: number, rgb: readonly number[]): void => {
    if (x < 0 || y < 0 || x >= raster.width || y >= raster.height) return;
    raster.data.set(
      [rgb[0] ?? 0, rgb[1] ?? 0, rgb[2] ?? 0, 255],
      (y * raster.width + x) * 4,
    );
  };
  const rgbOf = (hex: string): number[] =>
    [1, 3, 5].map((i) => Number.parseInt(hex.slice(i, i + 2), 16));
  scene.rows.forEach((row, y) =>
    [...row].forEach((_, x) => {
      const own = ownerAt(scene, x, y);
      if (own === undefined || own === "HUMAN") return;
      const lit = rgbOf(COLOURS[own]);
      const dark = lit.map((c) => Math.round(c * 0.35));
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const) {
        const other = ownerAt(scene, x + dx, y + dy);
        if (other === own || other === undefined) continue;
        // The edge of this cell toward the other one, 3 px wide inside.
        for (let t = 0; t < CELL; t += 1)
          for (let k = 0; k < 3; k += 1) {
            const colour = k === 1 ? lit : dark;
            const px =
              dx === 0
                ? x * CELL + t
                : dx > 0
                  ? (x + 1) * CELL - 1 - k
                  : x * CELL + k;
            const py =
              dy === 0
                ? y * CELL + t
                : dy > 0
                  ? (y + 1) * CELL - 1 - k
                  : y * CELL + k;
            put(px, py, colour);
          }
      }
    }),
  );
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

const toPng = (raster: Raster): Sharp =>
  sharp(Buffer.from(raster.data), {
    raw: { width: raster.width, height: raster.height, channels: 4 },
  });

/** A third of the size, blurred: what squinting at the board shows. */
async function squint(raster: Raster, file: string): Promise<void> {
  await toPng(raster)
    .resize(Math.round(raster.width / 3), Math.round(raster.height / 3), {
      kernel: "lanczos3",
    })
    .blur(1)
    .png()
    .toFile(file);
}

export async function renderTerrainLooks2Review(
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
      borders(raster, scene);
      pair.push(raster);
      // Each side alone only on request: the sheets below hold both.
      if (process.env.TERRAIN_LOOKS_2_SIDES === "1") {
        const one = path.join(out, `${scene.name}-${side}.png`);
        const two = path.join(out, `${scene.name}-${side}-x2.png`);
        await writePng(raster, one);
        await writePng(raster, two, 2);
        files.push(one, two);
      }
    }
    const [before, after] = pair as [Raster, Raster];
    const compare = path.join(out, `${scene.name}-compare.png`);
    await writePng(beside(before, after), compare);
    files.push(compare);
    if (scene.name.endsWith("-field")) {
      const blur = path.join(out, `${scene.name}-squint.png`);
      await squint(beside(before, after, 32), blur);
      files.push(blur);
    }
    // The middle of the scene, enlarged: before beside after.
    const crop = Math.min(before.width, before.height, 400);
    const cut = async (raster: Raster): Promise<Buffer> =>
      toPng(raster)
        .extract({
          left: Math.max(0, (raster.width - crop) >> 1),
          top: Math.max(0, (raster.height - crop) >> 1),
          width: crop,
          height: crop,
        })
        .resize(crop * 2, crop * 2, { kernel: "nearest" })
        .png()
        .toBuffer();
    const zoom = path.join(out, `${scene.name}-compare-x2.png`);
    await sharp({
      create: {
        width: crop * 4 + 8,
        height: crop * 2,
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
