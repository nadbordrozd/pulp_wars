import { readFileSync } from "node:fs";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { portraitSubjectV7 } from "../../src/assets/chibi-ui-art-v7";
import { FACTION_IDS_V7 } from "../../src/engine/index";
import { LIVE_DIRECTION_ART_REGISTRY_V7 } from "../../src/render/canvas/live-board-look-v7";
import { paintedBoundsV7 } from "../../src/render/dom/chibi-dom-art-v7";
import {
  FACTION_EMBLEM_WINDOW_V7,
  factionEmblemFramingV7,
} from "../../src/render/dom/faction-emblem-v7";

/**
 * Every faction portrait sits in its ring, framed the same (bead
 * pulp_wars-m2k3, docs/ui/STYLE.md "Faction emblems").
 */
const css = readFileSync("src/styles/v7.css", "utf8").replace(
  /\/\*[\s\S]*?\*\//g,
  "",
);

function expectFramed(size: { width: number; height: number }): void {
  const framing = factionEmblemFramingV7(size);
  const name = `${size.width} x ${size.height}`;
  // Inside the ring's square, which the circle clips.
  expect(framing.left, name).toBeGreaterThanOrEqual(0);
  expect(framing.top, name).toBeGreaterThanOrEqual(0);
  expect(framing.left + framing.width, name).toBeLessThanOrEqual(1 + 1e-9);
  // It stands on the ring's bottom edge.
  expect(framing.top + framing.height, name).toBeCloseTo(1, 9);
  // Never stretched.
  expect(framing.width / framing.height, name).toBeCloseTo(
    size.width / size.height,
    9,
  );
  // Centred, to the whole master pixel.
  const pixel = framing.width / size.width;
  const right = 1 - framing.left - framing.width;
  expect(Math.abs(right - framing.left), name).toBeLessThanOrEqual(
    pixel + 1e-9,
  );
  const start = framing.left / pixel;
  expect(start, name).toBeCloseTo(Math.round(start), 6);
}

describe("faction emblem framing", () => {
  it("contains a picture of any shape without stretching it", () => {
    for (const width of [1, 7, 24, 38, 41, 48, 49, 64, 130])
      for (const height of [1, 9, 24, 38, 44, 48, 51, 96, 131])
        expectFramed({ width, height });
  });

  it("draws all nine portraits at one pixel size, faces at one height", async () => {
    expect(FACTION_IDS_V7).toHaveLength(9);
    for (const faction of FACTION_IDS_V7) {
      const [asset] = LIVE_DIRECTION_ART_REGISTRY_V7.variants(
        portraitSubjectV7("FIGHTER", faction),
      );
      if (asset === undefined) throw new Error(`${faction} has no portrait`);
      const { data, info } = await sharp(
        `public/${asset.url.slice(asset.url.indexOf("assets/"))}`,
      )
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      const bounds = paintedBoundsV7(
        new Uint8ClampedArray(data),
        info.width,
        info.height,
      );
      if (bounds === null) throw new Error(`${faction} is empty`);
      expectFramed(bounds);
      const framing = factionEmblemFramingV7(bounds);
      // 1:1 in the 48 px ring: whole pixels, the same size for every one.
      expect(framing.width * FACTION_EMBLEM_WINDOW_V7, faction).toBeCloseTo(
        bounds.width,
        9,
      );
      expect(framing.top * FACTION_EMBLEM_WINDOW_V7, faction).toBeCloseTo(
        FACTION_EMBLEM_WINDOW_V7 - bounds.height,
        9,
      );
      // The bust fills the ring: its head ends in the ring's top fifth or so.
      expect(framing.top, faction).toBeLessThanOrEqual(0.21);
      expect(framing.width, faction).toBeGreaterThanOrEqual(0.75);
    }
  });

  it("clips the picture by the ring, in one shared rule", () => {
    const rule = (selector: string): string => {
      const start = css.indexOf(`\n${selector} {`);
      if (start < 0) throw new Error(`Missing ${selector}`);
      return css.slice(start, css.indexOf("}", start));
    };
    const window = rule(".v7-emblem-picture");
    expect(window).toContain("overflow: hidden");
    expect(window).toContain("border-radius: 50%");
    expect(window).toMatch(/\n\s*width: 100%;\n\s*height: 100%;/);
    // A place sets its ring; no place reaches the picture in it.
    const reaching = css
      .split("}")
      .map((part) => (part.split("{").at(-2) ?? "").trim())
      .filter((selector) =>
        /(faction-emblem|emblem-picture)\S*\s*>?\s*\S*(img|art-frame)/.test(
          selector,
        ),
      );
    expect(reaching).toEqual([
      ".v7-faction-emblem .v7-emblem-picture > .v7-art-frame",
      ".v7-emblem-picture > .v7-art-frame.v7-chibi-art",
    ]);
    // And every ring is a circle: its sides are set alike.
    const rings = [
      ...css.matchAll(/([^{}]*\.v7-faction-emblem[^{}\s]*)\s*\{([^{}]*)\}/g),
    ];
    expect(rings.length).toBeGreaterThan(5);
    for (const [, selector = "", body = ""] of rings)
      expect(
        /\bwidth: ([^;]+);/.exec(body)?.[1],
        `${selector.trim()} is not round`,
      ).toBe(/\bheight: ([^;]+);/.exec(body)?.[1]);
  });
});
