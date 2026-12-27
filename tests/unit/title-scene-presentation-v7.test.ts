import { statSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { assetInventoryV7 } from "../../src/assets/asset-inventory-v7";
import { CHIBI_ART_ASSETS_V7 } from "../../src/assets/chibi-art-manifest";
import { chibiDirectionArtAssetsV7 } from "../../src/assets/chibi-direction-art-manifest";
import { OFFERED_FACTION_IDS_V7 } from "../../src/engine/index";
import { resolveChibiWithFallbackV7 } from "../../src/render/canvas/chibi-art-resolver-v7";
import { factionColourV7 } from "../../src/render/canvas/faction-colours-v7";
import { createGalleryArtV7 } from "../../src/render/canvas/gallery-sprite-v7";
import {
  SETTLEMENT_SHADOW_TABLE_V7,
  settlementShadowEllipsesV7,
} from "../../src/render/canvas/settlement-shadow-v7";
import {
  titleIdleLiftV7,
  titleSceneHorizonCssV7,
  titleSceneScaleV7,
  titleSceneStageV7,
} from "../../src/render/dom/title-scene-view-v7";
import {
  TITLE_SURF_FRAMES_V7,
  titleLandAtV7,
  titleLandPixelsV7,
  titleSurfBoxV7,
  titleSurfPixelsV7,
} from "../../src/render/title-land-v7";
import {
  TITLE_CAST_V7,
  titleSceneAssetUrlsV7,
  titleSceneRasterUrlsV7,
  titleSceneSubjectsV7,
  titleSceneV7,
  type TitleRectV7,
  type TitleSceneV7,
} from "../../src/render/title-scene-v7";
import {
  CLOUD_SIZES_V7,
  cloudPixelsV7,
  skyPixelsV7,
} from "../../src/render/title-sky-v7";

const ROOT = process.cwd();
function must<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) throw new Error("missing");
  return value;
}
const fileOf = (url: string): string =>
  path.join(
    ROOT,
    "public",
    must(url.slice(url.indexOf("assets/")).split("?")[0]),
  );

/** The menu's buttons at the common sizes, as Chrome lays them out. */
const SCREENS: readonly {
  readonly width: number;
  readonly height: number;
  readonly density: number;
  readonly menu: TitleRectV7;
}[] = (
  [
    [375, 812, 1, 35, 136, 340, 608],
    [375, 812, 3, 35, 136, 340, 608],
    [390, 844, 3, 37, 141, 353, 625],
    [768, 1024, 1, 199, 180, 569, 750],
    [980, 1120, 1, 290, 182, 690, 796],
    [844, 390, 2, 34, 62, 392, 420],
    [1280, 800, 1, 51, 285, 411, 746],
    [1440, 900, 1, 57, 332, 452, 844],
    [1920, 1080, 1, 57, 424, 517, 1019],
    [2560, 1440, 1, 57, 700, 597, 1379],
  ] as const
).map(([width, height, density, left, top, right, bottom]) => ({
  width,
  height,
  density,
  menu: { left, top, right, bottom },
}));

const shown = (index: number): TitleSceneV7 => {
  const { width, height, density, menu } = must(SCREENS[index]);
  return titleSceneV7(titleSceneStageV7(width, height, density, menu).stage);
};
const factionsOf = (scene: TitleSceneV7): string[] =>
  [...new Set(scene.pieces.map(({ faction }) => faction))].sort();

/** The front line (beads pulp_wars-2yc.4, pulp_wars-3bfe). */
describe("title scene", () => {
  it("shows all nine factions from a tablet up, and four whole units on a phone", () => {
    for (const [index, screen] of SCREENS.entries()) {
      const scene = shown(index);
      if (screen.width >= 700)
        expect(factionsOf(scene), `${screen.width}`).toEqual(
          [...OFFERED_FACTION_IDS_V7].sort(),
        );
      else expect(scene.pieces.length, `${screen.width}`).toBe(4);
      // No piece twice.
      const subjects = scene.pieces.map(({ subject }) => subject);
      expect(new Set(subjects).size).toBe(subjects.length);
    }
  });

  it("keeps every piece whole: on the picture and clear of the menu", () => {
    for (const { width, height, density, menu } of SCREENS) {
      const { stage } = titleSceneStageV7(width, height, density, menu);
      const scene = titleSceneV7(stage);
      const covered = must(stage.menu);
      for (const { subject, box } of scene.pieces) {
        const name = `${width}: ${subject}`;
        expect(box.left, name).toBeGreaterThanOrEqual(0);
        expect(box.right, name).toBeLessThanOrEqual(stage.width);
        expect(box.top, name).toBeGreaterThanOrEqual(0);
        expect(box.bottom, name).toBeLessThanOrEqual(stage.height);
        expect(
          box.right <= covered.left ||
            box.left >= covered.right ||
            box.bottom <= covered.top ||
            box.top >= covered.bottom,
          name,
        ).toBe(true);
      }
    }
  });

  it("leaves out whoever a taller menu would half hide", () => {
    // A saved game and developer mode add two buttons.
    for (const { width, height, density, menu } of SCREENS) {
      const taller = { ...menu, bottom: Math.min(height, menu.bottom + 170) };
      const { stage } = titleSceneStageV7(width, height, density, taller);
      const covered = must(stage.menu);
      for (const { box, subject } of titleSceneV7(stage).pieces)
        expect(
          box.right > covered.left &&
            box.left < covered.right &&
            box.bottom > covered.top &&
            box.top < covered.bottom,
          `${width}: ${subject}`,
        ).toBe(false);
    }
  });

  it("covers nobody's face or legs: a piece in front hides a sliver at most", () => {
    for (const [index, { width }] of SCREENS.entries()) {
      const { pieces } = shown(index);
      pieces.forEach((back, at) => {
        for (const near of pieces.slice(at + 1)) {
          const across =
            Math.min(back.box.right, near.box.right) -
            Math.max(back.box.left, near.box.left);
          const down =
            Math.min(back.box.bottom, near.box.bottom) -
            Math.max(back.box.top, near.box.top);
          if (across <= 0 || down <= 0) continue;
          expect(
            Math.min(across, down),
            `${width}: ${near.subject} over ${back.subject}`,
          ).toBeLessThanOrEqual(back.kind === "CITY" ? 24 : 12);
        }
      });
    }
  });

  it("leaves the front line open between the camps", () => {
    const west = new Set(["ORIGINAL", "CANDY", "DINOSAUR", "DWARF"]);
    for (const [index, { width }] of SCREENS.entries()) {
      if (width < 700) continue;
      const { pieces, front } = shown(index);
      for (const { kind, faction, box, subject } of pieces) {
        if (kind !== "UNIT" || faction === "ICE_FOLK") continue;
        if (west.has(faction))
          expect(box.right, `${width}: ${subject}`).toBeLessThanOrEqual(
            front - 16,
          );
        else
          expect(box.left, `${width}: ${subject}`).toBeGreaterThanOrEqual(
            front + 16,
          );
      }
    }
  });

  it("stands everyone on fitting ground", () => {
    const home: Readonly<Record<string, readonly string[]>> = {
      "UNIT:JUGGERNAUT": ["GRASS"],
      "UNIT:KNIGHT": ["GRASS"],
      "UNIT:CANDY:JUGGERNAUT": ["ICING"],
      "UNIT:DINOSAUR:KNIGHT": ["JUNGLE"],
      "UNIT:DINOSAUR:JUGGERNAUT": ["JUNGLE"],
      "UNIT:ICE_FOLK:JUGGERNAUT": ["SNOW"],
      "UNIT:UNDEAD:FIGHTER": ["GRAVE"],
      "UNIT:UNDEAD:JUGGERNAUT": ["GRAVE"],
      "UNIT:CULT:FIGHTER": ["GRAVE"],
      "UNIT:CULT:HERALD": ["GRAVE"],
      "UNIT:MARTIAN:CAPTAIN": ["REGOLITH"],
      "UNIT:MARTIAN:GUARD": ["REGOLITH"],
      "CITY:3": ["GRASS"],
      "CITY:UNDEAD:3": ["GRAVE"],
    };
    for (const [index, { width }] of SCREENS.entries()) {
      const scene = shown(index);
      for (const { subject, box } of scene.pieces) {
        const lands = home[subject];
        if (lands === undefined) continue;
        expect(lands, `${width}: ${subject}`).toContain(
          titleLandAtV7(scene, (box.left + box.right) / 2, box.bottom - 5),
        );
      }
    }
  });

  it("has the bay and its galleon from a tablet up, the ship afloat", () => {
    for (const [index, { width }] of SCREENS.entries()) {
      const { bay, pieces } = shown(index);
      const ship = pieces.find(({ kind }) => kind === "SHIP");
      if (width < 700) {
        expect(bay).toBeNull();
        expect(ship).toBeUndefined();
        continue;
      }
      const { cx, cy, rx, ry } = must(bay);
      const { box } = must(ship);
      const x = (box.left + box.right) / 2;
      const y = box.bottom - 6;
      expect(Math.hypot((x - cx) / rx, (y - cy) / ry), `${width}`).toBeLessThan(
        1,
      );
    }
  });

  it("uses the whole width, with the sky's middle free, on the loading screen", () => {
    for (const [width, height, density] of [
      [375, 812, 3],
      [412, 915, 3],
      [768, 1024, 1],
      [980, 1120, 1],
      [1440, 900, 1],
      [1920, 1080, 1],
    ] as const) {
      const { stage, scale } = titleSceneStageV7(width, height, density, null);
      const scene = titleSceneV7(stage);
      const units = scene.pieces.filter(({ kind }) => kind === "UNIT");
      expect(units.length, `${width}`).toBeGreaterThanOrEqual(7);
      expect(Math.min(...units.map(({ box }) => box.left))).toBeLessThan(
        stage.width * 0.2,
      );
      // The plate: 17% down, at most 22 em wide, about 6 em high.
      const em = Math.min(24, Math.max(16, height * 0.016 + 3.2));
      const half = Math.min(22 * em, width - 32) / 2;
      const top = height * 0.17;
      for (const { box, subject } of scene.pieces)
        expect(
          box.right * scale <= width / 2 - half ||
            box.left * scale >= width / 2 + half ||
            box.bottom * scale <= top ||
            box.top * scale >= top + em * 5.2,
          `${width}: ${subject}`,
        ).toBe(true);
    }
  });

  it("is the same picture every time (no randomness)", () => {
    expect(shown(7)).toEqual(shown(7));
  });

  it("stays drawable at any size", () => {
    for (const [width, height] of [
      [200, 130],
      [320, 480],
      [699, 500],
      [700, 499],
      [1080, 1920],
      [3840, 2160],
      [5120, 1440],
    ] as const) {
      const { stage, scale } = titleSceneStageV7(width, height, 1, null);
      const scene = titleSceneV7(stage);
      expect(scale).toBeGreaterThanOrEqual(1);
      for (const { x, y } of [...scene.pieces, ...scene.scenery]) {
        expect(Number.isInteger(x), `${width}`).toBe(true);
        expect(Number.isInteger(y), `${width}`).toBe(true);
      }
    }
  });

  it("scales by a whole number of device pixels", () => {
    expect(titleSceneScaleV7(1280, 800)).toBe(2);
    expect(titleSceneScaleV7(1440, 900)).toBe(2);
    expect(titleSceneScaleV7(1920, 1080)).toBe(2);
    expect(titleSceneScaleV7(2560, 1440)).toBe(3);
    expect(titleSceneScaleV7(768, 1024)).toBe(2);
    expect(titleSceneScaleV7(844, 390)).toBe(1);
    for (const [width, height, menu] of [
      [375, 812, 608],
      [390, 844, 625],
      [412, 915, 675],
      [360, 640, 600],
      [1440, 900, 844],
    ] as const)
      for (const density of [1, 1.5, 2, 3]) {
        const scale = titleSceneScaleV7(width, height, density, menu);
        const device = scale * density;
        expect(Math.abs(device - Math.round(device))).toBeLessThan(1e-9);
        expect(scale).toBeGreaterThanOrEqual(1);
        expect(scale).toBeLessThanOrEqual(2);
      }
  });

  it("puts the loading backdrop's horizon where the scene's land starts", () => {
    const { stage, scale } = titleSceneStageV7(1440, 900, 1, null);
    expect(titleSceneHorizonCssV7(1440, 900)).toBe(
      titleSceneV7(stage).horizon * scale,
    );
  });

  it("moves by whole pixels, and a city not at all", () => {
    for (const kind of ["CITY", "UNIT", "FLYER", "SHIP"] as const) {
      const lifts = new Set(
        Array.from({ length: 80 }, (_, tick) =>
          titleIdleLiftV7(kind, 0.3, tick / 10),
        ),
      );
      for (const lift of lifts) expect(Number.isInteger(lift)).toBe(true);
      expect(lifts.size).toBe(kind === "CITY" ? 1 : kind === "FLYER" ? 5 : 2);
    }
  });
});

describe("the title scene's land", () => {
  const scene = shown(7);
  const flat = {
    textures: {},
    shallow: null,
    deep: null,
    coastSand: true,
    waterBlend: "SHELF",
  } as const;
  const colours = (pixels: Uint8ClampedArray): Set<string> => {
    const seen = new Set<string>();
    for (let at = 0; at < pixels.length; at += 4)
      if ((pixels[at + 3] ?? 0) > 0)
        seen.add(`${pixels[at]},${pixels[at + 1]},${pixels[at + 2]}`);
    return seen;
  };

  it("has no straight border: no edge between two lands runs over 24 px", () => {
    const block = 2;
    const columns = scene.width / block;
    const rows = Math.floor(scene.height / block);
    const land = (x: number, y: number): string =>
      titleLandAtV7(scene, x * block + 1, y * block + 1);
    let longest = 0;
    const run = (length: number, edge: boolean): number => {
      const next = edge ? length + block : 0;
      longest = Math.max(longest, next);
      return next;
    };
    for (let y = Math.ceil(scene.horizon / block); y < rows - 1; y += 1) {
      let length = 0;
      for (let x = 0; x < columns; x += 1)
        length = run(length, land(x, y) !== land(x, y + 1));
    }
    for (let x = 0; x < columns - 1; x += 1) {
      let length = 0;
      for (let y = Math.ceil(scene.horizon / block); y < rows; y += 1)
        length = run(length, land(x, y) !== land(x + 1, y));
    }
    expect(longest).toBeLessThanOrEqual(24);
  });

  it("covers everything under the skyline and nothing above it", () => {
    const pixels = titleLandPixelsV7(scene, flat);
    for (let x = 0; x < scene.width; x += 7) {
      expect(pixels[x * 4 + 3]).toBe(0);
      for (let y = scene.horizon; y < scene.height; y += 9)
        expect(pixels[(y * scene.width + x) * 4 + 3]).toBe(255);
    }
  });

  it("has the board's sand and surf, off with the board's (?coast-sand=0)", () => {
    const sand = "228,210,156";
    expect(colours(titleLandPixelsV7(scene, flat)).has(sand)).toBe(true);
    expect(
      colours(titleLandPixelsV7(scene, { ...flat, coastSand: false })).has(
        sand,
      ),
    ).toBe(false);
    // Without the water's blend the bay is still painted.
    expect(
      titleLandPixelsV7(scene, { ...flat, waterBlend: "OFF" }).length,
    ).toBe(scene.width * scene.height * 4);
    const box = must(titleSurfBoxV7(scene));
    const frames = Array.from({ length: TITLE_SURF_FRAMES_V7 }, (_, frame) =>
      titleSurfPixelsV7(scene, box, frame),
    );
    for (const frame of frames)
      expect(frame.some((value) => value > 0)).toBe(true);
    expect(frames[1]).not.toEqual(frames[0]);
    expect(titleSurfBoxV7(shown(0))).toBeNull();
  });

  it("draws the sky and its clouds in a few flat tones", () => {
    expect(colours(skyPixelsV7(120, 140)).size).toBe(6);
    CLOUD_SIZES_V7.forEach(({ width, height }, kind) => {
      const cloud = cloudPixelsV7(kind);
      expect(cloud).toHaveLength(width * height * 4);
      expect(colours(cloud).size).toBe(3);
    });
  });
});

describe("the title scene's art", () => {
  const art = (asked: Set<string>) =>
    createGalleryArtV7(
      {
        loadImage(url, settle) {
          asked.add(url);
          settle(true);
          return { url } as unknown as CanvasImageSource;
        },
        readPixels: (_image, width, height) =>
          new Uint8ClampedArray(width * height * 4).fill(255),
        createSurface: (pixels, width, height) =>
          ({ pixels, width, height }) as unknown as CanvasImageSource,
      },
      () => undefined,
    );

  it("measures the cast as its rasters are", async () => {
    const chain = art(new Set());
    for (const [name, cast] of Object.entries(TITLE_CAST_V7)) {
      const { resolution } = resolveChibiWithFallbackV7(chain, {
        subject: cast.subject,
        at: { x: 0, y: 0 },
        deviceScale: 1,
      });
      if (resolution.kind !== "READY") throw new Error(name);
      const { asset } = resolution;
      expect([asset.width, asset.height], name).toEqual(cast.size);
      const { data, info } = await sharp(fileOf(asset.url))
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      const box = [info.width, info.height, 0, 0] as [
        number,
        number,
        number,
        number,
      ];
      for (let y = 0; y < info.height; y += 1)
        for (let x = 0; x < info.width; x += 1)
          if ((data[(y * info.width + x) * 4 + 3] ?? 0) > 40) {
            box[0] = Math.min(box[0], x);
            box[1] = Math.min(box[1], y);
            box[2] = Math.max(box[2], x + 1);
            box[3] = Math.max(box[3], y + 1);
          }
      expect(box, name).toEqual(cast.box);
    }
  });

  it("uses only art the preloader loads, read from the manifests", () => {
    const preloaded = new Set(
      assetInventoryV7("LIVE").map((entry) => entry.url),
    );
    for (const url of titleSceneAssetUrlsV7())
      expect(preloaded.has(url), url).toBe(true);
    const registered = new Set(
      [...CHIBI_ART_ASSETS_V7, ...chibiDirectionArtAssetsV7()].map(
        (asset) => asset.subject,
      ),
    );
    for (const subject of titleSceneSubjectsV7())
      expect(registered.has(subject), subject).toBe(true);
    const rasters = new Set(titleSceneRasterUrlsV7());
    for (const [index] of SCREENS.entries())
      for (const { url } of shown(index).scenery)
        expect(rasters.has(url), url).toBe(true);
  });

  /**
   * The loading screen (bead pulp_wars-502h) shows the scene once the start
   * has preloaded `titleSceneAssetUrlsV7()`: every file the scene's art
   * chain asks for must be in that list, or the scene would be drawn with a
   * piece missing and fetched a second time.
   */
  it("lists every file its art chain asks for, and no more than 600 KB", () => {
    const listed = titleSceneAssetUrlsV7();
    expect(new Set(listed).size).toBe(listed.length);
    const asked = new Set<string>();
    const chain = art(asked);
    // Twice: a raster that settles may lead to a further file.
    for (let pass = 0; pass < 2; pass += 1) {
      for (const { subject, faction } of Object.values(TITLE_CAST_V7))
        expect(
          resolveChibiWithFallbackV7(chain, {
            subject,
            at: { x: 0, y: 0 },
            ownerColor: factionColourV7(faction),
            deviceScale: 1,
          }).resolution.kind,
          subject,
        ).toBe("READY");
      for (const subject of [
        "TERRAIN:SHALLOW_WATER",
        "TERRAIN:DEEP_WATER",
      ] as const)
        resolveChibiWithFallbackV7(chain, {
          subject,
          at: { x: 0, y: 0 },
          deviceScale: 1,
        });
    }
    expect(asked.size).toBeGreaterThan(20);
    for (const url of asked) expect(listed, url).toContain(url);
    const bytes = listed.reduce(
      (sum, url) => sum + statSync(fileOf(url)).size,
      0,
    );
    expect(bytes).toBeLessThanOrEqual(600_000);
  });

  it("stands both cities on the board's fitted settlement shadow", () => {
    // Bead pulp_wars-2yc.41: the units had a ground shadow, the city none.
    const chain = art(new Set());
    const cities = shown(7).pieces.filter(({ kind }) => kind === "CITY");
    expect(cities.map(({ subject }) => subject).sort()).toEqual([
      "CITY:3",
      "CITY:UNDEAD:3",
    ]);
    for (const { subject } of cities) {
      const { resolution } = resolveChibiWithFallbackV7(chain, {
        subject,
        at: { x: 0, y: 0 },
        deviceScale: 1,
      });
      if (resolution.kind !== "READY") throw new Error("no city raster");
      const { asset } = resolution;
      expect(SETTLEMENT_SHADOW_TABLE_V7[asset.id], asset.id).toBeDefined();
      const sprite = {
        x: 100,
        y: 50,
        width: asset.width,
        height: asset.height,
      };
      const [cast, contact] = settlementShadowEllipsesV7(sprite, asset.id);
      if (cast === undefined || contact === undefined)
        throw new Error("no shadow");
      // Cast up and to the right: the sun is at the bottom left.
      expect(cast.centreX).toBeGreaterThan(contact.centreX);
      expect(cast.centreY).toBeLessThan(contact.centreY);
    }
  });
});
