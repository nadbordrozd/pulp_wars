// @vitest-environment jsdom

import { describe, expect, it } from "vitest";
import type { Ruleset7BrowserSnapshot } from "../../src/app/index";
import { DEV_MODE_STORAGE_KEY_V7 } from "../../src/campaign/dev-mode-v7";
import { FACTION_IDS_V7 } from "../../src/engine/index";
import type { StorageAdapter } from "../../src/persistence/index";
import type { BoardHostV7 } from "../../src/render/canvas/board-host-v7";
import {
  Ruleset7DomAppView,
  type Ruleset7ControllerPortV7,
} from "../../src/render/dom/app-view-v7";
import type { ChibiDomEnvironmentV7 } from "../../src/render/dom/chibi-dom-art-v7";

/**
 * The faction emblems of the front screens (bead pulp_wars-m2k3): whatever
 * the shape of a faction's portrait, its picture is placed in the ring by
 * the shared rule, in the tribe grid, the custom game's seats and the
 * Gallery alike.
 */

/** Painted sizes by portrait: tall, wide, small, and a full master. */
const SHAPES: Readonly<Record<string, readonly [number, number]>> = {
  "martian-grunt": [20, 48],
  "cult-initiate": [41, 48],
  "goblin-goblin": [48, 12],
  "dwarf-hammerer": [10, 10],
};
const shapeOf = (url: string): readonly [number, number] =>
  Object.entries(SHAPES).find(([name]) => url.includes(name))?.[1] ?? [48, 48];

function environment(failing = "\u0000"): ChibiDomEnvironmentV7 {
  return {
    loadImage(url, settle) {
      settle(!url.includes(failing));
      return { url } as unknown as CanvasImageSource;
    },
    readPixels(image, width, height) {
      const source = image as unknown as { url?: string };
      const [paintedWidth, paintedHeight] = shapeOf(source.url ?? "");
      const pixels = new Uint8ClampedArray(width * height * 4);
      for (let y = 0; y < Math.min(height, paintedHeight); y += 1)
        for (let x = 0; x < Math.min(width, paintedWidth); x += 1)
          pixels.set([20, 30, 40, 255], (y * width + x) * 4);
      return pixels;
    },
    createSurface: (pixels, width, height) =>
      ({ pixels, width, height }) as unknown as CanvasImageSource,
    encode: () => "data:image/test",
  };
}

function mount(env = environment()): void {
  document.body.innerHTML = '<div id="app"></div>';
  const root = document.querySelector<HTMLElement>("#app");
  if (root === null) throw new Error("#app missing");
  const values = new Map([[DEV_MODE_STORAGE_KEY_V7, "1"]]);
  const settingsStorage: StorageAdapter = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => void values.set(key, value),
    removeItem: (key) => void values.delete(key),
  };
  const boardHost: BoardHostV7 = {
    mount: () => undefined,
    update: () => undefined,
    activate: () => undefined,
    zoom: () => undefined,
    focus: () => undefined,
    destroy: () => undefined,
  };
  const snapshot = {
    phase: "EMPTY",
    view: null,
    offeredCommands: [],
    savedAt: null,
    hasStoredSave: false,
    recovery: null,
    saveWarning: null,
    diagnostic: null,
    transitioning: false,
    ai: {
      active: false,
      fastForward: false,
      policySlices: 0,
      acceptedCommands: 0,
      lastSliceMilliseconds: 0,
      maximumSliceMilliseconds: 0,
    },
  } as Ruleset7BrowserSnapshot;
  const port = {
    snapshot: () => snapshot,
    subscribe: (listener: (value: Ruleset7BrowserSnapshot) => void) => {
      listener(snapshot);
      return () => undefined;
    },
    subscribeAcceptedBoundary: () => () => undefined,
  } as unknown as Ruleset7ControllerPortV7;
  new Ruleset7DomAppView(document, root, port, {
    boardHost,
    settingsStorage,
    chibiDomEnvironment: env,
  });
}

function click(action: string): void {
  const node = document.querySelector<HTMLElement>(`[data-action="${action}"]`);
  if (node === null) throw new Error(`No ${action}`);
  node.click();
}

const emblems = (cells: string): HTMLElement[] => [
  ...document.querySelectorAll<HTMLElement>(`${cells} > .v7-faction-emblem`),
];

function expectFramed(emblem: HTMLElement): void {
  const picture = emblem.querySelector<HTMLElement>(".v7-emblem-picture");
  const image = picture?.querySelector("img");
  const faction = emblem.dataset.faction ?? "";
  if (image == null) throw new Error(`${faction} has no picture`);
  const share = (side: "left" | "top" | "width" | "height"): number => {
    expect(image.style[side], `${faction} ${side}`).toMatch(/^[\d.]+%$/);
    return Number.parseFloat(image.style[side]);
  };
  const [width, height] = shapeOf(image.dataset.chibiAssetId ?? "");
  expect(share("width"), faction).toBeCloseTo((width / 48) * 100, 3);
  expect(share("height"), faction).toBeCloseTo((height / 48) * 100, 3);
  expect(share("top") + share("height"), faction).toBeCloseTo(100, 3);
  expect(share("left"), faction).toBeCloseTo(
    (Math.floor((48 - width) / 2) / 48) * 100,
    3,
  );
}

describe("faction emblems on the front screens", () => {
  it("frames all nine portraits alike in the tribe grid, the seats and the Gallery", () => {
    mount();
    for (const [cells, faction] of [
      [".v7-tribe-card", "MARTIAN"],
      [".v7-setup-seat", null],
    ] as const) {
      const found = emblems(cells);
      expect(found.length).toBeGreaterThan(1);
      found.forEach(expectFramed);
      if (faction !== null)
        expect(found.map((emblem) => emblem.dataset.faction)).toEqual([
          ...FACTION_IDS_V7,
        ]);
    }
    click("gallery");
    const heads = emblems(".v7-gallery-faction");
    expect(heads.map((emblem) => emblem.dataset.faction)).toEqual([
      ...FACTION_IDS_V7,
    ]);
    heads.forEach(expectFramed);
  });

  it("keeps a stand-in in the round window too", () => {
    mount(environment("portrait"));
    const found = emblems(".v7-tribe-card");
    expect(found).toHaveLength(9);
    for (const emblem of found) {
      const window = emblem.querySelector(".v7-emblem-picture");
      expect(window?.querySelector(".v7-art-frame")).not.toBeNull();
      // Its badge stands outside the window, so the circle never cuts it.
      expect(window?.querySelector("svg")).toBeNull();
    }
  });
});
