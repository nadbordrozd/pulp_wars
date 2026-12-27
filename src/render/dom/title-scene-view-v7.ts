import type { ArtSubjectV7 } from "../../assets/chibi-art-v7";
import { chibiAnchorV7 } from "../../assets/chibi-art-v7";
import type { FactionIdV7 } from "../../engine/index";
import {
  resolveChibiWithFallbackV7,
  type ChibiBoardArtV7,
  type ChibiRasterEnvironmentV7,
} from "../canvas/chibi-art-resolver-v7";
import { coastSandEnabledV7 } from "../canvas/coast-sand-v7";
import { factionColourV7 } from "../canvas/faction-colours-v7";
import {
  GALLERY_TILE_BOX_V7,
  createGalleryArtV7,
  galleryUnitShadowV7,
} from "../canvas/gallery-sprite-v7";
import {
  groundedMountainPixelsV7,
  mountainFeetEnabledV7,
  mountainFootDetailsV7,
  mountainFootProfileV7,
} from "../canvas/mountain-feet-v7";
import {
  drawSettlementShadowV7,
  settlementShadowEnabledV7,
  settlementShadowPlainV7,
} from "../canvas/settlement-shadow-v7";
import { DIRECTED_GROUND_SHADOW_COLOUR_V7 } from "../canvas/visual-direction-v7";
import { waterBlendStyleV7 } from "../canvas/water-blend-v7";
import {
  TITLE_SURF_FRAMES_V7,
  titleLandPixelsV7,
  titleSurfBoxV7,
  titleSurfPixelsV7,
  type TitleTextureV7,
} from "../title-land-v7";
import {
  TITLE_FAR_RANGE_V7,
  TITLE_LAND_TEXTURES_V7,
  titleSceneV7,
  type TitleLandIdV7,
  type TitlePieceV7,
  type TitleRectV7,
  type TitleSceneV7,
  type TitleSceneryV7,
  type TitleStageV7,
} from "../title-scene-v7";
import {
  CLOUD_SIZES_V7,
  cloudPixelsV7,
  farRangeV7,
  skyPixelsV7,
} from "../title-sky-v7";

/**
 * The title scene's canvas (beads pulp_wars-2yc.4, pulp_wars-3bfe): draws
 * the layout of src/render/title-scene-v7.ts with the live look's art chain
 * (the one the board host and the Gallery use).
 *
 * The canvas holds one pixel per art pixel and CSS scales it by a whole
 * number of screen pixels, so a frame costs the same on every density. The
 * land (grounds, bay, mountains and woods) is painted once per size and
 * kept; the sky, the clouds, the surf, the cities and the units are drawn
 * over and under it. With full motion the clouds drift, the surf washes in
 * four steps, the flyers hover and the units bob by one art pixel, at ten
 * frames a second; with reduced motion it is a still picture and no frame
 * is requested. It makes no sound and takes no input.
 */
export type TitleSceneStateV7 = "EMPTY" | "LOADING" | "READY";

/** Frames a second of the idle motion: pixel art moves in steps. */
const TICKS_PER_SECOND = 10;

/** The screens whose menu stands in the middle (v7.css, "A phone"). */
export function titleSceneUprightV7(width: number, height: number): boolean {
  return width <= 699 || (height > width && width <= 1000);
}

/**
 * CSS pixels per art pixel for a canvas of this CSS size: always a whole
 * number of device pixels. Two on a tablet or a laptop and more on a large
 * screen, so the picture stays about 700 to 1000 art pixels wide; on a
 * phone the largest that still stands four whole units side by side, and
 * under the menu (`menuBottom`, CSS px) where one is shown.
 */
export function titleSceneScaleV7(
  width: number,
  height: number,
  density = 1,
  menuBottom: number | null = null,
): number {
  const dpr = Math.max(1, density);
  const whole = (scale: number): number =>
    Math.max(1, Math.round(scale * dpr)) / dpr;
  if (width <= 699) {
    const rows = height - (menuBottom ?? 0);
    for (let steps = Math.round(2 * dpr); steps > dpr; steps -= 1) {
      const scale = steps / dpr;
      // Without a menu both ranks and the cities stand on the screen.
      const columns = menuBottom === null ? 280 : dpr === 1 ? 180 : 212;
      if (width / scale >= columns && rows / scale >= 90) return scale;
    }
    return whole(1);
  }
  if (height < 500) return whole(1);
  const scale = Math.max(2, Math.round(width / 800));
  return whole(Math.max(1, Math.min(scale, Math.floor(height / 340))));
}

/** The stage the scene is laid out on, in art pixels. */
export function titleSceneStageV7(
  width: number,
  height: number,
  density: number,
  menu: TitleRectV7 | null,
): { readonly stage: TitleStageV7; readonly scale: number } {
  const scale = titleSceneScaleV7(
    width,
    height,
    density,
    menu === null ? null : menu.bottom,
  );
  return {
    scale,
    stage: {
      width: Math.ceil(width / scale),
      height: Math.ceil(height / scale),
      menu:
        menu === null
          ? null
          : {
              left: menu.left / scale,
              top: menu.top / scale,
              right: menu.right / scale,
              bottom: menu.bottom / scale,
            },
      upright: titleSceneUprightV7(width, height),
    },
  };
}

/**
 * CSS pixels from the top to where the ground of a scene of this CSS size
 * starts: the horizon of the loading screen's plain backdrop.
 */
export function titleSceneHorizonCssV7(
  width: number,
  height: number,
  density = 1,
): number {
  const { stage, scale } = titleSceneStageV7(width, height, density, null);
  return titleSceneV7(stage).horizon * scale;
}

interface RasterV7 {
  settled: boolean;
  ready: boolean;
  image: CanvasImageSource | null;
}

interface StandingV7 {
  readonly piece: TitlePieceV7;
  readonly image: CanvasImageSource;
  readonly width: number;
  readonly height: number;
  readonly id: string;
  readonly shadow: {
    readonly x: number;
    readonly y: number;
    readonly radiusX: number;
    readonly radiusY: number;
  } | null;
}

/** A scene and what is kept of its picture. */
interface StageStateV7 {
  readonly key: string;
  readonly scale: number;
  readonly scene: TitleSceneV7;
  sky: CanvasImageSource | null;
  land: CanvasImageSource | null;
  readonly surf: (CanvasImageSource | null)[];
  scenery: {
    readonly item: TitleSceneryV7;
    readonly image: CanvasImageSource;
  }[];
  pieces: readonly StandingV7[];
  /** Every raster has settled: nothing is asked for again. */
  whole: boolean;
}

export class TitleSceneViewV7 {
  readonly root: HTMLElement;
  readonly #document: Document;
  readonly #canvas: HTMLCanvasElement;
  readonly #environment: ChibiRasterEnvironmentV7;
  readonly #art: ChibiBoardArtV7;
  readonly #rasters = new Map<string, RasterV7>();
  /** Surfaces made once: clouds, the far range, mountains with their feet. */
  readonly #surfaces = new Map<string, CanvasImageSource>();
  readonly #textures = new Map<string, TitleTextureV7>();
  #stage: StageStateV7 | null = null;
  #motion: "FULL" | "REDUCED";
  #running = false;
  #frame: number | null = null;
  #lastTick = -1;
  #redrawQueued = false;
  #observer: ResizeObserver | null = null;
  #destroyed = false;
  readonly #menu: () => TitleRectV7 | null;

  constructor(
    documentRoot: Document,
    options: {
      readonly environment: ChibiRasterEnvironmentV7;
      readonly motion: "FULL" | "REDUCED";
      /**
       * The rectangle the menu's buttons cover, in CSS pixels of the scene
       * (null: none); the pieces keep clear of it.
       */
      readonly menu?: () => TitleRectV7 | null;
    },
  ) {
    this.#document = documentRoot;
    this.#environment = options.environment;
    this.#motion = options.motion;
    this.#menu = options.menu ?? (() => null);
    this.root = documentRoot.createElement("div");
    this.root.className = "v7-title-scene";
    this.root.setAttribute("aria-hidden", "true");
    this.root.dataset.state = "empty";
    this.#canvas = documentRoot.createElement("canvas");
    this.root.append(this.#canvas);
    this.#art = createGalleryArtV7(options.environment, () =>
      this.#queueRedraw(),
    );
    const Observer = documentRoot.defaultView?.ResizeObserver;
    if (Observer !== undefined) {
      this.#observer = new Observer(() => this.#queueRedraw());
      this.#observer.observe(this.root);
    }
  }

  setMotion(motion: "FULL" | "REDUCED"): void {
    if (this.#motion === motion) return;
    this.#motion = motion;
    this.#lastTick = -1;
    if (this.#running) this.#schedule();
    this.#queueRedraw();
  }

  /** The scene is on screen: draw it and, with full motion, animate it. */
  start(): void {
    if (this.#destroyed) return;
    this.#running = true;
    this.#queueRedraw();
    this.#schedule();
  }

  /** The scene left the screen: no frame is requested until `start`. */
  stop(): void {
    this.#running = false;
    const browser = this.#document.defaultView;
    if (this.#frame !== null) browser?.cancelAnimationFrame?.(this.#frame);
    this.#frame = null;
  }

  destroy(): void {
    this.stop();
    this.#destroyed = true;
    this.#observer?.disconnect();
    this.root.remove();
  }

  #schedule(): void {
    const browser = this.#document.defaultView;
    if (
      !this.#running ||
      this.#motion !== "FULL" ||
      this.#frame !== null ||
      browser === null ||
      typeof browser.requestAnimationFrame !== "function"
    )
      return;
    this.#frame = browser.requestAnimationFrame((now) => {
      this.#frame = null;
      if (!this.#running || this.#motion !== "FULL") return;
      const tick = Math.floor((now / 1000) * TICKS_PER_SECOND);
      if (tick !== this.#lastTick && this.root.isConnected) {
        this.#lastTick = tick;
        this.#draw(tick / TICKS_PER_SECOND);
      }
      this.#schedule();
    });
  }

  #queueRedraw(): void {
    if (this.#redrawQueued || this.#destroyed) return;
    this.#redrawQueued = true;
    queueMicrotask(() => {
      this.#redrawQueued = false;
      if (this.#destroyed || !this.#running) return;
      this.#draw(
        this.#motion === "FULL" && this.#lastTick >= 0
          ? this.#lastTick / TICKS_PER_SECOND
          : 0,
      );
    });
  }

  #raster(url: string): RasterV7 {
    let record = this.#rasters.get(url);
    if (record === undefined) {
      const created: RasterV7 = { settled: false, ready: false, image: null };
      record = created;
      this.#rasters.set(url, created);
      let returned = false;
      created.image = this.#environment.loadImage(url, (ok) => {
        created.settled = true;
        created.ready = ok;
        // A synchronous settle (a preloaded raster) needs no redraw.
        if (returned) this.#queueRedraw();
      });
      returned = true;
    }
    return record;
  }

  #surface(
    key: string,
    width: number,
    height: number,
    pixels: () => Uint8ClampedArray | null,
  ): CanvasImageSource | null {
    const known = this.#surfaces.get(key);
    if (known !== undefined) return known;
    const drawn = pixels();
    const made =
      drawn === null
        ? null
        : this.#environment.createSurface(drawn, width, height);
    if (made !== null) this.#surfaces.set(key, made);
    return made;
  }

  /** The stage as it is now, kept while neither the size nor the menu moves. */
  #current(): StageStateV7 | null {
    const rect = this.root.getBoundingClientRect();
    const width = Math.round(rect.width);
    const height = Math.round(rect.height);
    if (width <= 0 || height <= 0) return null;
    const density = this.#document.defaultView?.devicePixelRatio ?? 1;
    const menu = this.#menu();
    const { stage, scale } = titleSceneStageV7(width, height, density, menu);
    const key = JSON.stringify([stage, scale]);
    if (this.#stage?.key !== key)
      this.#stage = {
        key,
        scale,
        scene: titleSceneV7(stage),
        sky: null,
        land: null,
        surf: [],
        scenery: [],
        pieces: [],
        whole: false,
      };
    return this.#stage;
  }

  /** Reads a texture's pixels; null while it loads or when it cannot be. */
  #texture(
    key: string,
    image: CanvasImageSource,
    size: Omit<TitleTextureV7, "pixels">,
  ): TitleTextureV7 | null {
    const known = this.#textures.get(key);
    if (known !== undefined) return known;
    const pixels = this.#environment.readPixels(image, size.width, size.height);
    if (pixels === null) return null;
    const texture = { ...size, pixels };
    this.#textures.set(key, texture);
    return texture;
  }

  #resolve(subject: ArtSubjectV7, faction: FactionIdV7 | null) {
    return resolveChibiWithFallbackV7(this.#art, {
      subject,
      at: { x: 0, y: 0 },
      ownerColor: faction === null ? undefined : factionColourV7(faction),
      deviceScale: 1,
    }).resolution;
  }

  /** Paints the land once all its textures have settled. */
  #paintLand(state: StageStateV7): void {
    const { scene } = state;
    const lands = Object.entries(TITLE_LAND_TEXTURES_V7) as [
      TitleLandIdV7,
      (typeof TITLE_LAND_TEXTURES_V7)[TitleLandIdV7],
    ][];
    const records = lands.map(([, { url }]) => this.#raster(url));
    const shallow = this.#resolve("TERRAIN:SHALLOW_WATER", null);
    const deep = this.#resolve("TERRAIN:DEEP_WATER", null);
    if (
      records.some(({ settled }) => !settled) ||
      shallow.kind === "LOADING" ||
      deep.kind === "LOADING"
    )
      return;
    const textures: Partial<Record<TitleLandIdV7, TitleTextureV7>> = {};
    lands.forEach(([id, { url, ...size }], index) => {
      const record = records[index];
      if (record?.ready !== true || record.image === null) return;
      const texture = this.#texture(url, record.image, size);
      if (texture !== null) textures[id] = texture;
    });
    const cell = { width: 80, height: 80 };
    const pixels = titleLandPixelsV7(scene, {
      textures,
      shallow:
        shallow.kind === "READY"
          ? this.#texture("water:shallow", shallow.image, cell)
          : null,
      deep:
        deep.kind === "READY"
          ? this.#texture("water:deep", deep.image, cell)
          : null,
      coastSand: coastSandEnabledV7(),
      waterBlend: waterBlendStyleV7(),
    });
    state.land = this.#environment.createSurface(
      pixels,
      scene.width,
      scene.height,
    );
    // The textures are needed again only when the size changes; the browser
    // keeps their files, so their pixels are not held.
    this.#textures.clear();
    const box = titleSurfBoxV7(scene);
    state.surf.length = 0;
    if (box !== null && coastSandEnabledV7())
      for (let frame = 0; frame < TITLE_SURF_FRAMES_V7; frame += 1)
        state.surf.push(
          this.#environment.createSurface(
            titleSurfPixelsV7(scene, box, frame),
            box.width,
            box.height,
          ),
        );
  }

  /** A tree as it is; a mountain with the feet the board gives it. */
  #sceneryImage(item: TitleSceneryV7): CanvasImageSource | null {
    const record = this.#raster(item.url);
    const { image } = record;
    if (!record.ready || image === null) return null;
    if (!item.mountain || !mountainFeetEnabledV7()) return image;
    const { width, height } = item;
    return (
      this.#surface(`mountain:${item.url}`, width, height, () => {
        const read = this.#environment.readPixels(image, width, height);
        if (read === null) return null;
        const profile = mountainFootProfileV7(read, width, height);
        const pixels = groundedMountainPixelsV7(read, width, height, profile);
        const feet = mountainFootDetailsV7(profile, { x: 1, y: 0 }, ["SNOW"]);
        const offset = (height - feet.length / 4 / width) * width * 4;
        for (let index = 0; index < feet.length; index += 4)
          if ((feet[index + 3] ?? 0) > 0)
            pixels.set(feet.subarray(index, index + 4), offset + index);
        return pixels;
      }) ?? image
    );
  }

  /** Asks for every raster of the scene and keeps what has arrived. */
  #gather(state: StageStateV7): {
    readonly ready: number;
    readonly all: number;
  } {
    const { scene } = state;
    const far = TITLE_FAR_RANGE_V7.map(({ url }) => this.#raster(url));
    const plants = scene.scenery.map((item) => this.#raster(item.url));
    if (state.land === null) this.#paintLand(state);
    if (plants.every(({ settled }) => settled) && state.scenery.length === 0)
      state.scenery = scene.scenery.flatMap((item) => {
        const image = this.#sceneryImage(item);
        return image === null ? [] : [{ item, image }];
      });
    let waiting = 0;
    state.pieces = scene.pieces.flatMap((piece): StandingV7[] => {
      const resolution = this.#resolve(piece.subject, piece.faction);
      if (resolution.kind === "LOADING") waiting += 1;
      if (resolution.kind !== "READY") return [];
      const { asset, image } = resolution;
      const shadow =
        piece.kind === "UNIT"
          ? galleryUnitShadowV7(piece.subject, asset)
          : null;
      const anchor = chibiAnchorV7(asset);
      return [
        {
          piece,
          image,
          width: asset.width,
          height: asset.height,
          id: asset.id,
          shadow:
            shadow === null
              ? null
              : {
                  ...shadow,
                  x:
                    piece.x +
                    anchor.x +
                    shadow.x -
                    GALLERY_TILE_BOX_V7.cellCentreX,
                  y:
                    piece.y +
                    anchor.y +
                    shadow.y -
                    GALLERY_TILE_BOX_V7.cellCentreY,
                },
        },
      ];
    });
    const settled = [...far, ...plants].filter((r) => r.settled).length;
    state.whole =
      waiting === 0 &&
      settled === far.length + plants.length &&
      state.land !== null;
    return {
      ready: state.pieces.length + settled + Number(state.land !== null),
      all: scene.pieces.length + far.length + plants.length + 1,
    };
  }

  #draw(seconds: number): void {
    const state = this.#current();
    if (state === null) return;
    // Everything is resolved first: a context is asked for only with
    // something to draw (a DOM without canvas support draws nothing).
    if (!state.whole) {
      const { ready } = this.#gather(state);
      const phase: TitleSceneStateV7 =
        ready === 0 ? "EMPTY" : state.whole ? "READY" : "LOADING";
      this.root.dataset.state = phase.toLowerCase();
      if (ready === 0) return;
    }
    let context: CanvasRenderingContext2D | null | undefined;
    try {
      context = this.#canvas.getContext("2d");
    } catch {
      context = null;
    }
    // A DOM without canvas support may hand back nothing at all.
    if (context === null || context === undefined) return;
    const { scene, scale } = state;
    const { width, height } = scene;
    if (this.#canvas.width !== width) this.#canvas.width = width;
    if (this.#canvas.height !== height) this.#canvas.height = height;
    this.#canvas.style.width = `${width * scale}px`;
    this.#canvas.style.height = `${height * scale}px`;
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.imageSmoothingEnabled = false;
    this.#sky(context, state, seconds);
    if (state.land !== null) context.drawImage(state.land, 0, 0);
    const surfBox = titleSurfBoxV7(scene);
    const surf =
      state.surf[Math.floor(seconds * 1.25) % Math.max(1, state.surf.length)];
    if (surfBox !== null && surf !== undefined && surf !== null)
      context.drawImage(surf, surfBox.x, surfBox.y);
    for (const { item, image } of state.scenery)
      context.drawImage(image, item.x, item.y);
    for (const standing of state.pieces)
      this.#piece(context, standing, seconds);
  }

  /** The sky, the clouds drifting over it and the far range before them. */
  #sky(
    context: CanvasRenderingContext2D,
    state: StageStateV7,
    seconds: number,
  ): void {
    const { width, horizon } = state.scene;
    const rows = horizon + 8;
    state.sky ??= this.#environment.createSurface(
      skyPixelsV7(width, rows),
      width,
      rows,
    );
    if (state.sky !== null) context.drawImage(state.sky, 0, 0);
    const count = Math.max(3, Math.round(width / 110));
    for (let index = 0; index < count; index += 1) {
      const kind = index % CLOUD_SIZES_V7.length;
      const size = CLOUD_SIZES_V7[kind];
      if (size === undefined) continue;
      const image = this.#surface(
        `cloud:${kind}`,
        size.width,
        size.height,
        () => cloudPixelsV7(kind),
      );
      if (image === null) continue;
      // They wrap round the picture; a larger cloud is nearer and faster.
      const lane = width + size.width * 2;
      const speed = 1.5 + (size.height / 34) * 2.5;
      const start = ((index * 0.618 + 0.09) % 1) * lane;
      const x = ((start + seconds * speed) % lane) - size.width;
      const y = 4 + ((index * 0.37 + 0.12) % 1) * Math.max(10, horizon - 84);
      context.drawImage(image, Math.round(x), Math.round(y));
    }
    // Two hazes of the board's own mountains.
    const range = TITLE_FAR_RANGE_V7;
    for (const { first, lift, haze, step } of [
      { first: -50, lift: 92, haze: 0.78, step: 14 },
      { first: -20, lift: 72, haze: 0.58, step: 4 },
    ]) {
      let x = first;
      for (let index = 0; x < width; index += 1) {
        const piece = range[(index * 2 + (step === 4 ? 1 : 0)) % range.length];
        if (piece === undefined) break;
        const record = this.#raster(piece.url);
        const { image } = record;
        const hazy =
          !record.ready || image === null
            ? null
            : this.#surface(
                `far:${haze}:${piece.url}`,
                piece.width,
                piece.height,
                () => {
                  const read = this.#environment.readPixels(
                    image,
                    piece.width,
                    piece.height,
                  );
                  return read === null ? null : farRangeV7(read, haze);
                },
              );
        if (hazy !== null) context.drawImage(hazy, x, horizon - lift);
        x += piece.width - step;
      }
    }
  }

  #piece(
    context: CanvasRenderingContext2D,
    { piece, image, width, height, id, shadow }: StandingV7,
    seconds: number,
  ): void {
    const { x, y, kind, phase } = piece;
    // A city stands on the board's settlement shadow, fitted to its own
    // raster, the sun at the bottom left (bead pulp_wars-2yc.41).
    if (kind === "CITY" && settlementShadowEnabledV7())
      drawSettlementShadowV7(
        context,
        { kind: "CITY" },
        { x, y, width, height },
        1,
        settlementShadowPlainV7() ? undefined : id,
      );
    if (shadow !== null) {
      context.beginPath();
      context.ellipse(
        shadow.x,
        shadow.y,
        shadow.radiusX,
        shadow.radiusY,
        0,
        0,
        Math.PI * 2,
      );
      context.fillStyle = DIRECTED_GROUND_SHADOW_COLOUR_V7;
      context.fill();
    }
    context.drawImage(
      image,
      x,
      y + titleIdleLiftV7(kind, phase, seconds),
      width,
      height,
    );
  }
}

/** The idle motion, in whole art pixels: 0 in the still picture's cities. */
export function titleIdleLiftV7(
  kind: TitlePieceV7["kind"],
  phase: number,
  seconds: number,
): number {
  const wave = (period: number): number =>
    Math.sin((seconds / period + phase) * Math.PI * 2);
  if (kind === "CITY") return 0;
  // A flyer hovers; a unit rises by a pixel for part of its cycle.
  if (kind === "FLYER") return Math.round(2 * wave(3.4)) + 0;
  return wave(kind === "SHIP" ? 3.2 : 2) > 0.35 ? -1 : 0;
}
