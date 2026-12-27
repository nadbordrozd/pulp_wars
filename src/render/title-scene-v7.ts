import type { FactionIdV7 } from "../engine/index";
import {
  chibiAssetUrlsV7,
  liveFallbackOnlyAssetV7,
} from "../assets/asset-inventory-v7";
import { CHIBI_ART_ASSETS_V7 } from "../assets/chibi-art-manifest";
import type { ArtSubjectV7 } from "../assets/chibi-art-v7";
import { chibiDirectionArtAssetsV7 } from "../assets/chibi-direction-art-manifest";
import {
  CHIBI_FOREST_ART_SET_V7,
  type ChibiForestArtSetV7,
} from "../assets/chibi-forest-pieces-manifest";
import { CHIBI_MOUNTAIN_ART_SET_V7 } from "../assets/chibi-mountain-ranges-manifest";
import { FACTION_FOREST_ART_SETS_V7 } from "../assets/faction-forest-pieces-manifest";
import { factionGrassTilesV7 } from "../assets/faction-grass-manifest";
import {
  JUNGLE_SCENERY_V7,
  JUNGLE_TREES_V7,
} from "../assets/jungle-look-manifest";
import { TITLE_LAND_PIECES_V7 } from "../assets/title-land-manifest";

/**
 * The title scene (beads pulp_wars-2yc.4, pulp_wars-3bfe): the front line.
 * Two camps face each other over a strip of trampled ground, the green side
 * at the west (grass, icing under the Candy golem, jungle under the
 * dinosaurs) and the grey side at the east (graveyard ground, regolith
 * under the Martians, a bay with a galleon where there is room); a city
 * stands behind each, and the frost giant watches from the snow of the
 * range at the back.
 *
 * This module is the pure part. For a stage in art pixels it says where
 * every piece stands and which land lies where; title-land-v7.ts paints the
 * lands from the board's own textures and the view
 * (dom/title-scene-view-v7.ts) draws the rest with the live look's art.
 * Everything is the game's own current art: no picture is made for it.
 *
 * The composition is laid out round the main menu: `menu` is the rectangle
 * its buttons cover. On a wide screen the scene is east of it; on an upright
 * one (`upright`) the cities and giants stand beside it and the front rank
 * under it. A piece that would not stand whole in the room that is left is
 * left out. Without a menu (the loading screen) the whole width is used.
 */
export interface TitleRectV7 {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

export interface TitleStageV7 {
  readonly width: number;
  readonly height: number;
  readonly menu: TitleRectV7 | null;
  /** The menu stands in the middle of an upright screen. */
  readonly upright: boolean;
}

export type TitlePieceKindV7 = "CITY" | "UNIT" | "FLYER" | "SHIP";

/** A registered raster, its canvas' top left at (`x`, `y`). */
export interface TitlePieceV7 {
  readonly subject: ArtSubjectV7;
  readonly faction: FactionIdV7;
  readonly kind: TitlePieceKindV7;
  readonly x: number;
  readonly y: number;
  /** Its opaque pixels in the scene. */
  readonly box: TitleRectV7;
  /** Where its idle cycle starts, 0 to 1. */
  readonly phase: number;
}

/** A tree, a mountain or a plant: a manifest's raster as it is. */
export interface TitleSceneryV7 {
  readonly url: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** Which ground its foot grows out of, for a mountain. */
  readonly mountain: boolean;
}

export type TitleLandIdV7 =
  "GRASS" | "GRAVE" | "SNOW" | "ICING" | "JUNGLE" | "REGOLITH";

/** A round patch of land; the painter roughens its edge. */
export interface TitlePatchV7 {
  readonly land: TitleLandIdV7;
  readonly cx: number;
  readonly cy: number;
  readonly rx: number;
  readonly ry: number;
}

export interface TitleSceneV7 {
  readonly width: number;
  readonly height: number;
  /** The row where the land starts, under the far range. */
  readonly horizon: number;
  /** The column of the front line: grass west of it, graves east. */
  readonly front: number;
  /** The snow's depth below the horizon, and its bulge under the giant. */
  readonly snow: {
    readonly depth: number;
    readonly bulge: { readonly cx: number; readonly depth: number } | null;
  };
  readonly patches: readonly TitlePatchV7[];
  readonly bay: Omit<TitlePatchV7, "land"> | null;
  /** Back to front, all behind the pieces. */
  readonly scenery: readonly TitleSceneryV7[];
  /** Back to front. */
  readonly pieces: readonly TitlePieceV7[];
}

// ------------------------------------------------------------------ the cast

interface CastV7 {
  readonly subject: ArtSubjectV7;
  readonly faction: FactionIdV7;
  readonly size: readonly [number, number];
  /** Its opaque pixels: left, top, right, bottom of its canvas. */
  readonly box: readonly [number, number, number, number];
}

/**
 * Everyone the scene can show, with the measured box of its raster
 * (title-scene-presentation-v7.test.ts measures them again). The west looks
 * east and the east looks west or straight ahead: sprites are never
 * mirrored, so the casting does it.
 */
export const TITLE_CAST_V7 = {
  king: {
    subject: "UNIT:JUGGERNAUT",
    faction: "ORIGINAL",
    size: [88, 104],
    box: [2, 9, 78, 95],
  },
  knight: {
    subject: "UNIT:KNIGHT",
    faction: "ORIGINAL",
    size: [72, 88],
    box: [5, 4, 66, 83],
  },
  swordsman: {
    subject: "UNIT:FIGHTER",
    faction: "ORIGINAL",
    size: [56, 80],
    box: [3, 3, 56, 75],
  },
  galleon: {
    subject: "UNIT:BATTLESHIP",
    faction: "ORIGINAL",
    size: [88, 96],
    box: [14, 6, 84, 85],
  },
  castle: {
    subject: "CITY:3",
    faction: "ORIGINAL",
    size: [96, 88],
    box: [3, 15, 93, 85],
  },
  golem: {
    subject: "UNIT:CANDY:JUGGERNAUT",
    faction: "CANDY",
    size: [88, 104],
    box: [4, 1, 84, 103],
  },
  brontosaurus: {
    subject: "UNIT:DINOSAUR:JUGGERNAUT",
    faction: "DINOSAUR",
    size: [88, 104],
    box: [1, 15, 86, 98],
  },
  tRex: {
    subject: "UNIT:DINOSAUR:KNIGHT",
    faction: "DINOSAUR",
    size: [72, 88],
    box: [5, 3, 65, 83],
  },
  hammerer: {
    subject: "UNIT:DWARF:FIGHTER",
    faction: "DWARF",
    size: [56, 80],
    box: [4, 12, 55, 76],
  },
  gyrocopter: {
    subject: "UNIT:DWARF:RAIDER",
    faction: "DWARF",
    size: [72, 88],
    box: [1, 5, 67, 70],
  },
  frostGiant: {
    subject: "UNIT:ICE_FOLK:JUGGERNAUT",
    faction: "ICE_FOLK",
    size: [88, 104],
    box: [4, 7, 84, 99],
  },
  abomination: {
    subject: "UNIT:UNDEAD:JUGGERNAUT",
    faction: "UNDEAD",
    size: [88, 104],
    box: [2, 11, 84, 96],
  },
  skeleton: {
    subject: "UNIT:UNDEAD:FIGHTER",
    faction: "UNDEAD",
    size: [56, 80],
    box: [3, 1, 54, 79],
  },
  crypt: {
    subject: "CITY:UNDEAD:3",
    faction: "UNDEAD",
    size: [96, 88],
    box: [2, 15, 93, 85],
  },
  herald: {
    subject: "UNIT:CULT:HERALD",
    faction: "CULT",
    size: [88, 104],
    box: [18, 4, 71, 101],
  },
  initiate: {
    subject: "UNIT:CULT:FIGHTER",
    faction: "CULT",
    size: [56, 80],
    box: [3, 18, 53, 77],
  },
  troll: {
    subject: "UNIT:GOBLIN:JUGGERNAUT",
    faction: "GOBLIN",
    size: [88, 104],
    box: [3, 5, 79, 98],
  },
  goblin: {
    subject: "UNIT:GOBLIN:FIGHTER",
    faction: "GOBLIN",
    size: [56, 80],
    box: [0, 8, 56, 73],
  },
  brain: {
    subject: "UNIT:MARTIAN:CAPTAIN",
    faction: "MARTIAN",
    size: [56, 80],
    box: [2, 5, 54, 74],
  },
  projector: {
    subject: "UNIT:MARTIAN:GUARD",
    faction: "MARTIAN",
    size: [56, 80],
    box: [1, 3, 55, 76],
  },
  saucer: {
    subject: "UNIT:MARTIAN:RAIDER",
    faction: "MARTIAN",
    size: [72, 88],
    box: [4, 16, 67, 72],
  },
} as const satisfies Readonly<Record<string, CastV7>>;

export type TitleCastIdV7 = keyof typeof TITLE_CAST_V7;

const wide = (id: TitleCastIdV7): number =>
  TITLE_CAST_V7[id].box[2] - TITLE_CAST_V7[id].box[0];
const tall = (id: TitleCastIdV7): number =>
  TITLE_CAST_V7[id].box[3] - TITLE_CAST_V7[id].box[1];

/** `id` with its opaque pixels centred on `cx` and its feet on `feet`. */
function stand(
  id: TitleCastIdV7,
  cx: number,
  feet: number,
  kind: TitlePieceKindV7 = "UNIT",
): TitlePieceV7 {
  const { subject, faction, box } = TITLE_CAST_V7[id];
  const x = Math.round(cx - (box[0] + box[2]) / 2);
  const y = Math.round(feet - box[3]);
  return {
    subject,
    faction,
    kind,
    x,
    y,
    box: {
      left: x + box[0],
      top: y + box[1],
      right: x + box[2],
      bottom: y + box[3],
    },
    phase: (((x * 0.37 + y * 0.11) % 1) + 1) % 1,
  };
}

/**
 * A rank from the front line outwards: as many of `order` as fit between
 * `from` and `to` (either way round), in the order they stand, with the
 * room that is left shared out between them.
 */
function rank(
  order: readonly TitleCastIdV7[],
  from: number,
  to: number,
  feet: number,
  overlap = 0,
): TitlePieceV7[] {
  const room = Math.abs(to - from);
  const way = Math.sign(to - from);
  const taken: TitleCastIdV7[] = [];
  let used = 0;
  for (const id of order) {
    const more = wide(id) - (taken.length > 0 ? overlap : 0);
    if (used + more > room) continue;
    taken.push(id);
    used += more;
  }
  const gap =
    taken.length > 1
      ? Math.min(16, (room - used) / (taken.length - 1)) - overlap
      : 0;
  let at = from;
  return taken.map((id) => {
    const piece = stand(id, at + (way * wide(id)) / 2, feet);
    at += way * (wide(id) + gap);
    return piece;
  });
}

// --------------------------------------------------------------- the scenery

interface PlantV7 {
  readonly url: string;
  readonly width: number;
  readonly height: number;
}

const mountain = (
  columns: number,
  tallOne: boolean,
  variant: number,
): PlantV7 => {
  const found = CHIBI_MOUNTAIN_ART_SET_V7.pieces.find(
    (piece) =>
      piece.columns === columns &&
      piece.tall === tallOne &&
      piece.variant === variant,
  );
  if (found === undefined) throw new Error("no such mountain");
  return found;
};

/** The range at the horizon, west to east, repeated over a wide picture. */
const RANGE: readonly PlantV7[] = [
  mountain(2, false, 4),
  mountain(1, false, 6),
  mountain(2, false, 0),
  mountain(1, false, 2),
  mountain(2, false, 5),
  mountain(1, false, 7),
];

/** The far range, hazy, behind the land. */
export const TITLE_FAR_RANGE_V7: readonly PlantV7[] = [
  mountain(2, true, 0),
  mountain(1, true, 2),
  mountain(2, true, 3),
  mountain(1, true, 0),
  mountain(2, true, 4),
];

const wood = (
  set: ChibiForestArtSetV7,
  shape: "1x1" | "2x1",
  variant: number,
): PlantV7 => {
  const found = set.pieces.find(
    (piece) => piece.shape === shape && piece.variant === variant,
  );
  if (found === undefined) throw new Error("no such wood");
  return found;
};
const jungle = (key: string): PlantV7 => {
  const found = [...JUNGLE_TREES_V7, ...JUNGLE_SCENERY_V7].find(
    (piece) => piece.key === key,
  );
  if (found === undefined) throw new Error("no such jungle plant");
  return found;
};

const PLANTS = {
  greenA: wood(CHIBI_FOREST_ART_SET_V7, "2x1", 1),
  greenB: wood(CHIBI_FOREST_ART_SET_V7, "1x1", 2),
  snowA: wood(FACTION_FOREST_ART_SETS_V7.ICE_FOLK, "2x1", 2),
  snowB: wood(FACTION_FOREST_ART_SETS_V7.ICE_FOLK, "1x1", 0),
  snowC: wood(FACTION_FOREST_ART_SETS_V7.ICE_FOLK, "1x1", 2),
  deadA: wood(FACTION_FOREST_ART_SETS_V7.UNDEAD, "1x1", 0),
  deadB: wood(FACTION_FOREST_ART_SETS_V7.UNDEAD, "1x1", 2),
  broadleaf: jungle("tree:broadleaf-1"),
  palm: jungle("tree:palm-6"),
  banana: jungle("tree:banana-1"),
  leaves: jungle("scenery:big-leaves"),
  blossoms: jungle("scenery:red-blossoms"),
  fern: jungle("doodads:fern-a"),
} as const satisfies Readonly<Record<string, PlantV7>>;

/** Rows of a wood's or a mountain's canvas under its foot. */
const FOOT_MARGIN = 4;

/** A plant with its foot at (`cx`, `foot`). */
function plant(id: keyof typeof PLANTS, cx: number, foot: number) {
  const { url, width, height } = PLANTS[id];
  const margin = width === height || height < 100 ? 1 : FOOT_MARGIN;
  return {
    url,
    width,
    height,
    x: Math.round(cx - width / 2),
    y: Math.round(foot - height + margin),
    mountain: false,
  } satisfies TitleSceneryV7;
}

/** The snowy range along the horizon, with woods in its gaps. */
function range(
  width: number,
  horizon: number,
  depth: number,
  keep: { readonly from: number; readonly to: number } | null,
): TitleSceneryV7[] {
  const out: TitleSceneryV7[] = [];
  const trees: TitleSceneryV7[] = [];
  let x = -46;
  for (let index = 0; x < width; index += 1) {
    const piece = RANGE[index % RANGE.length];
    if (piece === undefined) break;
    out.push({
      url: piece.url,
      width: piece.width,
      height: piece.height,
      x,
      y: horizon + 48 + ((index * 7) % 3) * 5 - piece.height,
      mountain: true,
    });
    x += piece.width - 4;
    // Snowy woods stand over the snow's edge, clear of the giant.
    const at = x + 6;
    const id = (["snowB", "snowA", "snowC"] as const)[index % 3] ?? "snowB";
    const half = PLANTS[id].width / 2;
    if (index % 5 === 3) continue;
    if (keep === null || at + half <= keep.from || at - half >= keep.to)
      trees.push(plant(id, at, horizon + depth + 8 + ((index * 5) % 4) * 4));
  }
  return [...out, ...trees.sort((a, b) => a.y + a.height - b.y - b.height)];
}

// ------------------------------------------------------------ the two layouts

/** Under the front rank's feet. */
const FOOT = 9;
/** From the front rank's feet up to the feet of the rank behind. */
const RANK = 76;

/** The menu at the west edge, or no menu: the land is east of it. */
function wideScene(stage: TitleStageV7): TitleSceneV7 {
  const { width: W, height: H, menu } = stage;
  const x0 = menu === null ? 6 : Math.min(menu.right + 10, W - 130);
  const free = W - x0;
  const front = H - FOOT;
  const back = front - RANK;
  const horizon = Math.round(
    Math.min(
      back - 150,
      // On an upright loading screen the range starts under the plate.
      H > W ? H * 0.315 : Math.max(H * 0.29, Math.min(H * 0.31, 170)),
    ),
  );
  const depth = 62;
  const bayWidth =
    free >= 400 ? Math.round(Math.min(150, Math.max(82, free * 0.2))) : 0;
  const x1 = W - Math.max(4, bayWidth + 2);
  const mid = Math.round(x0 + (x1 - x0) * (bayWidth > 0 ? 0.545 : 0.5));

  const pieces: TitlePieceV7[] = [
    ...rank(["king", "golem", "brontosaurus"], mid - 22, x0, back, 2),
    ...rank(
      ["abomination", "herald", "troll"],
      mid + 22,
      Math.min(W - 3, x1 + 8),
      back,
      2,
    ),
    ...rank(
      free >= 640
        ? ["knight", "swordsman", "hammerer", "tRex"]
        : ["knight", "hammerer", "tRex"],
      mid - 18,
      x0 - 2,
      front,
      3,
    ),
    ...rank(
      W - 6 - mid >= 300
        ? ["skeleton", "initiate", "goblin", "projector", "brain"]
        : W - 6 - mid >= 232
          ? ["skeleton", "initiate", "goblin", "brain"]
          : ["initiate", "goblin", "brain"],
      mid + 18,
      W - 5,
      front,
      3,
    ),
  ];
  const heads = back - tall("golem");
  const town = Math.min(horizon + 165, Math.max(horizon + 104, heads + 4));
  const roomy = free >= 260;
  const castle = stand(
    "castle",
    (x0 + mid - (roomy ? 44 : 8)) / 2,
    town,
    "CITY",
  );
  const crypt = stand(
    "crypt",
    (mid + (roomy ? 44 : 8) + x1) / 2,
    town - 2,
    "CITY",
  );
  for (const city of [castle, crypt])
    if (city.box.left >= x0 - 2 && city.box.right <= W) pieces.push(city);
  const giant =
    castle.box.right + 2 <= mid - wide("frostGiant") / 2 + 14
      ? stand("frostGiant", mid, horizon + 90)
      : null;
  if (giant !== null) pieces.push(giant);
  const sky = Math.max(78, horizon - 44);
  const flyers = Math.max(mid - 8, W * 0.61);
  if (menu === null) {
    // The loading screen's plate is in the middle of the sky (v7.css).
    const over = Math.max(72, H * 0.17 - 4);
    pieces.push(stand("gyrocopter", Math.max(36, W * 0.13), over, "FLYER"));
    pieces.push(stand("saucer", Math.min(W - 34, W * 0.87), over + 3, "FLYER"));
  } else if (free >= 300) {
    pieces.push(stand("gyrocopter", flyers, sky, "FLYER"));
    pieces.push(stand("saucer", (flyers + W) / 2 + 26, sky + 8, "FLYER"));
  } else if (free >= 150) pieces.push(stand("saucer", W - 44, sky, "FLYER"));
  const bayTop = horizon + 64;
  const bayFoot = back + 14;
  const bay =
    bayWidth === 0
      ? null
      : {
          cx: W + 14,
          cy: (bayTop + bayFoot) / 2,
          rx: bayWidth + 14,
          ry: (bayFoot - bayTop) / 2,
        };
  if (bay !== null)
    pieces.push(
      stand("galleon", W - wide("galleon") / 2 - 5, bay.cy + 38, "SHIP"),
    );

  const patches = groundUnder(pieces, stage, front);
  const giantBox = giant?.box ?? null;
  const scenery = [
    ...range(
      W,
      horizon,
      depth,
      giantBox === null
        ? null
        : { from: giantBox.left - 4, to: giantBox.right + 4 },
    ),
    plant("greenA", castle.box.left - 62, town - 8),
    plant("greenB", castle.box.right + 18, town - 14),
    plant("deadA", crypt.box.right - 8, town - 24),
    ...(bay === null ? [plant("deadB", W - 30, town + 4)] : []),
    ...(x0 > 120
      ? [
          plant("greenA", x0 - 150, town + 64),
          plant("greenB", x0 - 30, town + 34),
        ]
      : []),
    ...jungleRound(pieces, H),
  ];
  return {
    width: W,
    height: H,
    horizon,
    front: mid,
    snow: {
      depth,
      bulge: giant === null ? null : { cx: mid, depth: 98 },
    },
    patches,
    bay,
    scenery,
    pieces: sorted(pieces),
  };
}

/** The menu in the middle: beside it and under it. */
function uprightScene(stage: TitleStageV7, menu: TitleRectV7): TitleSceneV7 {
  const { width: W, height: H } = stage;
  const horizon = Math.round(H * 0.25);
  const depth = 62;
  const mid = Math.round(W / 2);
  const front = H - FOOT;
  const under = menu.bottom + 8;
  const strip = Math.min(menu.left - 8, W - menu.right - 12);
  const pieces: TitlePieceV7[] = [];
  let bay: TitleSceneV7["bay"] = null;
  const scenery: TitleSceneryV7[] = [];
  let giant: TitlePieceV7 | null = null;
  if (strip >= 84) {
    const west = strip / 2 + 1;
    const east = W - strip / 2 - 1;
    const flanks = Math.min(front - RANK, menu.bottom + 74);
    // From the top: the snow, the cities, the giants of the two camps.
    giant = stand("frostGiant", west, horizon + 84);
    pieces.push(giant);
    pieces.push(stand("castle", Math.max(47, west), horizon + 172, "CITY"));
    pieces.push(stand("crypt", Math.min(W - 47, east), horizon + 104, "CITY"));
    pieces.push(stand("golem", Math.max(42, west - 14), flanks));
    pieces.push(stand("abomination", Math.min(W - 43, east + 14), flanks - 2));
    const ship = (horizon + 104 + flanks - tall("abomination")) / 2;
    bay = { cx: W + 16, cy: ship, rx: Math.min(strip - 2, 104) + 16, ry: 52 };
    pieces.push(
      stand("galleon", W - wide("galleon") / 2 - 4, ship + 36, "SHIP"),
    );
    const sky = Math.max(72, horizon - 58);
    pieces.push(stand("gyrocopter", Math.max(35, west - 6), sky, "FLYER"));
    pieces.push(stand("saucer", Math.min(W - 34, east + 8), sky + 4, "FLYER"));
    // Two giants stand in the front rank where the screen has room.
    const roomy = W >= 450 && front - under >= tall("herald");
    pieces.push(
      ...rank(
        [roomy ? "king" : "knight", "hammerer", "tRex"],
        mid - 20,
        2,
        front,
        2,
      ),
      ...rank(
        roomy
          ? ["skeleton", "herald", "goblin", "brain"]
          : ["initiate", "goblin", "brain"],
        mid + 20,
        W - 2,
        front,
        2,
      ),
    );
    scenery.push(
      plant("deadA", W - strip + 2, horizon + 92),
      plant("greenB", strip - 6, horizon + 166),
    );
  } else if (front - under >= 62) {
    // A phone: four whole units under the last button, every other one a
    // step back, so the rank is not a row of pegs.
    const room = front - under;
    const order: readonly TitleCastIdV7[] =
      W >= 210 && room >= 80
        ? ["hammerer", "knight", "initiate", "goblin"]
        : ["hammerer", "swordsman", "initiate", "brain"];
    const step = Math.min(14, Math.max(0, room - 80));
    const from = 1 + wide(order[0] ?? "hammerer") / 2;
    const to = W - 1 - wide(order[3] ?? "brain") / 2;
    order.forEach((id, index) => {
      const lean = index === 1 ? -3 : index === 2 ? 3 : 0;
      pieces.push(
        stand(
          id,
          from + ((to - from) * index) / 3 + (W >= 210 ? lean : 0),
          front - (index % 2 === 0 ? step : 0),
        ),
      );
    });
  }
  return {
    width: W,
    height: H,
    horizon,
    front: mid,
    snow: {
      depth,
      bulge:
        giant === null
          ? null
          : { cx: (giant.box.left + giant.box.right) / 2, depth: 94 },
    },
    patches: groundUnder(pieces, stage, front),
    bay,
    scenery: [
      ...range(
        W,
        horizon,
        depth,
        giant === null
          ? null
          : { from: giant.box.left + 10, to: giant.box.right - 10 },
      ),
      ...scenery,
      ...jungleRound(pieces, H),
    ],
    pieces: sorted(pieces),
  };
}

const sorted = (pieces: readonly TitlePieceV7[]): TitlePieceV7[] =>
  [...pieces].sort(
    (a, b) =>
      Number(a.kind === "FLYER") - Number(b.kind === "FLYER") ||
      a.box.bottom - b.box.bottom,
  );

/** The patches that put the Candy, Dinosaur and Martian units on their own. */
function groundUnder(
  pieces: readonly TitlePieceV7[],
  stage: TitleStageV7,
  front: number,
): TitlePatchV7[] {
  const of = (faction: FactionIdV7): readonly TitlePieceV7[] =>
    pieces.filter((p) => p.faction === faction && p.kind === "UNIT");
  const patches: TitlePatchV7[] = [];
  const centre = (box: TitleRectV7): number => (box.left + box.right) / 2;
  const martians = of("MARTIAN");
  if (martians.length > 0) {
    // Beside a centred menu, and on a phone, it stays under the Martian at
    // the edge: the giant behind stands on the graves.
    const narrow = stage.width < 300 || (stage.upright && stage.menu !== null);
    const west = Math.min(...martians.map(({ box }) => box.left));
    patches.push({
      land: "REGOLITH",
      cx: stage.width + 20,
      cy: front - (narrow ? 4 : 24),
      rx: stage.width + 20 - west + (narrow ? 16 : 34),
      ry: narrow ? 72 : 96,
    });
  }
  const [golem] = of("CANDY");
  if (golem !== undefined)
    patches.push({
      land: "ICING",
      cx: centre(golem.box),
      cy: golem.box.bottom - 10,
      rx: 58,
      ry: 38,
    });
  const saurians = of("DINOSAUR");
  if (saurians.length > 0) {
    const east = Math.max(
      ...saurians.map(({ box }) => (box.bottom === front ? box.right : 0)),
    );
    const far = saurians.find(({ box }) => box.bottom !== front);
    const west = Math.min(...saurians.map(({ box }) => box.left));
    patches.push({
      land: "JUNGLE",
      cx: (west + east) / 2 - 46,
      cy: front - (far === undefined ? 14 : 44),
      rx: (east - west) / 2 + 58,
      ry: far === undefined ? 44 : 82,
    });
  }
  return patches;
}

/** Leaves and trees at the west side of the dinosaurs. */
function jungleRound(
  pieces: readonly TitlePieceV7[],
  height: number,
): TitleSceneryV7[] {
  const saurians = pieces.filter(
    (piece) => piece.faction === "DINOSAUR" && piece.kind === "UNIT",
  );
  if (saurians.length === 0) return [];
  const west = Math.min(...saurians.map(({ box }) => box.left));
  const foot = height - FOOT;
  if (west < 40) return [];
  return [
    plant("palm", west - 46, foot - 58),
    plant("broadleaf", west - 78, foot - 34),
    plant("banana", west - 24, foot - 30),
    plant("blossoms", west - 58, foot - 2),
    plant("leaves", west - 104, foot + 2),
    plant("fern", west - 14, foot + 2),
  ];
}

export function titleSceneV7(stage: TitleStageV7): TitleSceneV7 {
  const { menu } = stage;
  const scene =
    stage.upright && menu !== null
      ? uprightScene(stage, menu)
      : wideScene(stage);
  if (menu === null) return scene;
  // A taller menu (a saved game, developer mode) can reach into the ranks:
  // whoever it would half hide is left out.
  return {
    ...scene,
    pieces: scene.pieces.filter(
      ({ box }) =>
        box.right <= menu.left ||
        box.left >= menu.right ||
        box.bottom <= menu.top ||
        box.top >= menu.bottom,
    ),
  };
}

// ------------------------------------------------------------------- the art

/** The board texture or the piece of one that each land is painted with. */
export interface TitleLandTextureV7 {
  readonly url: string;
  readonly width: number;
  readonly height: number;
  /** Repeats seamlessly from west to east, and from north to south. */
  readonly wrapsX: boolean;
  readonly wrapsY: boolean;
}

const wholeGround = (id: "NEUTRAL" | "UNDEAD"): TitleLandTextureV7 => {
  const tile = factionGrassTilesV7({
    jungle: false,
    borderGrounds: false,
    paintedGrounds: false,
  }).find((candidate) => candidate.id === id && candidate.world !== undefined);
  if (tile?.world === undefined) throw new Error("no ground texture");
  return {
    url: tile.url,
    width: tile.world.columns * 80,
    height: tile.world.rows * 80,
    wrapsX: true,
    wrapsY: true,
  };
};
const groundPiece = (
  id: keyof typeof TITLE_LAND_PIECES_V7,
): TitleLandTextureV7 => {
  const { url, width, height, wraps } = TITLE_LAND_PIECES_V7[id];
  return { url, width, height, wrapsX: wraps, wrapsY: false };
};

export const TITLE_LAND_TEXTURES_V7: Readonly<
  Record<TitleLandIdV7, TitleLandTextureV7>
> = {
  GRASS: wholeGround("NEUTRAL"),
  GRAVE: wholeGround("UNDEAD"),
  SNOW: groundPiece("snow"),
  ICING: groundPiece("frosting"),
  JUNGLE: groundPiece("jungle"),
  REGOLITH: groundPiece("regolith"),
};

/** Every raster the scene draws as it is (for the preload inventory). */
export function titleSceneRasterUrlsV7(): string[] {
  return [
    ...new Set(
      [
        ...Object.values(TITLE_LAND_TEXTURES_V7),
        ...RANGE,
        ...TITLE_FAR_RANGE_V7,
        ...Object.values(PLANTS),
      ].map(({ url }) => url),
    ),
  ];
}

/** Every art subject the scene can ask for, at any size. */
export function titleSceneSubjectsV7(): ArtSubjectV7[] {
  return [
    "TERRAIN:SHALLOW_WATER",
    "TERRAIN:DEEP_WATER",
    ...Object.values(TITLE_CAST_V7).map(({ subject }) => subject),
  ];
}

/**
 * Every file the scene can draw, at any size (bead pulp_wars-502h): its
 * lands, woods and mountains, and the master of each registered raster of a
 * subject it asks for, in the default registry and the direction's, less the
 * default rasters that only stand in for a failed direction raster
 * (`liveFallbackOnlyAssetV7`: the scene is the live look's art in every
 * look). The scene is drawn at art resolution and scaled by whole pixels,
 * so it never asks for a denser master. The loading screen shows the scene,
 * so the game's start preloads these first (src/app/v7-preload-boot.ts).
 */
export function titleSceneAssetUrlsV7(): string[] {
  const subjects = new Set<string>(titleSceneSubjectsV7());
  return [
    ...new Set([
      ...[
        ...CHIBI_ART_ASSETS_V7.filter(
          (asset) => !liveFallbackOnlyAssetV7(asset),
        ),
        ...chibiDirectionArtAssetsV7(),
      ]
        .filter((asset) => subjects.has(asset.subject))
        .flatMap((asset) => {
          const dense = new Set(Object.values(asset.densityUrls ?? {}));
          return chibiAssetUrlsV7(asset).filter((url) => !dense.has(url));
        }),
      ...titleSceneRasterUrlsV7(),
    ]),
  ];
}
