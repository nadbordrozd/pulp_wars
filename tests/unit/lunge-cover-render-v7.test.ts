import { describe, expect, it, vi } from "vitest";
import {
  drawBoardV7,
  type BoardRenderPlanEntryV7,
} from "../../src/render/canvas/board-renderer-v7";
import {
  compareBoardPlanEntriesV7,
  placeMovedUnitsV7,
} from "../../src/render/canvas/moving-unit-order-v7";
import { readyBoardArtV7 } from "../fixtures/v7-board-art";

/**
 * Bead pulp_wars-hkgx: a unit standing on a game animal covers it; its
 * melee lunge moved it off the animal, which showed (its head over the
 * attacker's helmet on a lunge south). While a unit lunges, the resource,
 * Treasure or curiosity of its home tile is drawn with its resting sprite
 * cut out, and a curiosity's corner badge stays over it.
 */

interface Drawn {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  /** The layer's composite operation when it was drawn there. */
  readonly composite?: string;
}

const HOME = { x: 1, y: 1 };

const terrain = (x: number, y: number): BoardRenderPlanEntryV7 => ({
  key: `terrain:${x},${y}`,
  kind: "TERRAIN",
  layer: 1,
  at: { x, y },
  assetId: "v7-terrain-grass-1",
  artSubject: "TERRAIN:GRASS",
});

const game: BoardRenderPlanEntryV7 = {
  key: `resource:${HOME.x},${HOME.y}`,
  kind: "RESOURCE",
  layer: 3,
  at: HOME,
  assetId: "v7-resource-game",
  artSubject: "RESOURCE:GAME",
};

const well: BoardRenderPlanEntryV7 = {
  key: `curiosity:WISHING_WELL:${HOME.x},${HOME.y}`,
  kind: "CURIOSITY",
  layer: 4,
  at: HOME,
  artSubject: "CURIOSITY:WISHING_WELL",
  curiosity: "WISHING_WELL",
  label: "Wishing Well",
};

const attacker = (at: { x: number; y: number }): BoardRenderPlanEntryV7 => ({
  key: "unit:1",
  kind: "UNIT",
  layer: 5,
  at,
  assetId: "unit-original-fighter",
  artSubject: "UNIT:FIGHTER",
});

function recorder(
  name: string,
  drawn: Drawn[],
  extra: Record<PropertyKey, unknown>,
): CanvasRenderingContext2D {
  const state: Record<PropertyKey, unknown> = {
    globalCompositeOperation: "source-over",
    ...extra,
  };
  return new Proxy(state, {
    get: (object, key) => {
      if (key === "drawImage")
        return (image: { readonly id?: string }, ...args: number[]) => {
          const [x = 0, y = 0, width = 0, height = 0] =
            args.length >= 8 ? args.slice(4) : args;
          if (image?.id !== undefined)
            drawn.push({
              id: image.id,
              x,
              y,
              width,
              height,
              ...(name === "layer"
                ? { composite: String(object.globalCompositeOperation) }
                : {}),
            });
        };
      if (key === "measureText")
        return (text: string) => ({ width: text.length * 6 });
      if (key === "getTransform") return () => ({ a: 1, b: 0, c: 0, d: 1 });
      if (key in object) return object[key];
      return vi.fn();
    },
    set: (object, key, value) => {
      object[key] = value;
      return true;
    },
  }) as unknown as CanvasRenderingContext2D;
}

/**
 * Draws the attacker lunging `amount` of a tile toward `direction` from
 * its home on `piece`, in the host's frame order; `lunging` passes its
 * home tile as the host does during a lunge.
 */
function frame(
  piece: BoardRenderPlanEntryV7,
  direction: { readonly x: number; readonly y: number },
  amount: number,
  lunging = true,
) {
  const board: Drawn[] = [];
  const layer: Drawn[] = [];
  const layerContext = recorder("layer", layer, {
    canvas: { id: "LUNGE_LAYER", width: 0, height: 0 },
  });
  const getLayer = vi.fn(() => layerContext);
  const entries: BoardRenderPlanEntryV7[] = [];
  for (let y = 0; y < 3; y += 1)
    for (let x = 0; x < 3; x += 1) entries.push(terrain(x, y));
  entries.push(piece, attacker(HOME), {
    ...attacker({ x: HOME.x + direction.x, y: HOME.y + direction.y }),
    key: "unit:2",
    artSubject: "UNIT:GOBLIN:GUARD",
  });
  entries.sort(compareBoardPlanEntriesV7);
  const moved = entries.map((entry) =>
    entry.key === "unit:1"
      ? attacker({
          x: HOME.x + direction.x * amount,
          y: HOME.y + direction.y * amount,
        })
      : entry,
  );
  drawBoardV7({
    context: recorder("board", board, {
      canvas: { width: 600, height: 600 },
    }),
    viewport: { width: 600, height: 600 },
    devicePixelRatio: 1,
    camera: { offsetX: 150, offsetY: 150, zoom: 1 },
    plan: {
      version: 7,
      entries: placeMovedUnitsV7(moved, new Set(["unit:1"])),
      targets: [],
    },
    chibiArt: readyBoardArtV7(),
    ...(lunging
      ? {
          lungeHomes: [{ unitKey: "unit:1", home: HOME }],
          lungeLayer: getLayer,
        }
      : {}),
  });
  return { board, layer, getLayer };
}

const SOUTH = { x: 0, y: 1 };
const NORTH = { x: 0, y: -1 };
const EAST = { x: 1, y: 0 };

describe("A lunging unit's home tile", () => {
  it("draws the resource plainly with no lunge and at lunge 0", () => {
    const still = frame(game, SOUTH, 0, false);
    const atZero = frame(game, SOUTH, 0);
    for (const drawn of [still, atZero]) {
      const resource = drawn.board.findIndex(
        (item) => item.id === "RESOURCE:GAME",
      );
      const unit = drawn.board.findIndex((item) => item.id === "UNIT:FIGHTER");
      expect(resource).toBeGreaterThanOrEqual(0);
      expect(resource).toBeLessThan(unit);
    }
    // At lunge 0 (the unit back on its tile) nothing is cut: the board is
    // drawn exactly as with the unit standing still.
    expect(atZero.board).toEqual(still.board);
    expect(atZero.layer).toEqual([]);
    expect(atZero.getLayer).not.toHaveBeenCalled();
  });

  it.each([
    ["south", SOUTH],
    ["north", NORTH],
    ["east", EAST],
  ])(
    "keeps the game animal covered while the unit lunges %s",
    (_name, direction) => {
      const resting = frame(game, direction, 0, false).board.find(
        (item) => item.id === "UNIT:FIGHTER",
      );
      const plainResource = frame(game, direction, 0, false).board.find(
        (item) => item.id === "RESOURCE:GAME",
      );
      for (const amount of [0.1, 0.22]) {
        const { board, layer, getLayer } = frame(game, direction, amount);
        expect(getLayer).toHaveBeenCalled();
        // The animal is not drawn straight onto the board...
        expect(board.some((item) => item.id === "RESOURCE:GAME")).toBe(false);
        // ...but on the layer, where the resting sprite is cut out of it.
        expect(layer).toEqual([
          { ...plainResource, composite: "source-over" },
          { ...resting, composite: "destination-out" },
        ]);
        // The layer goes on the board before the lunging unit, which is
        // drawn off its resting place.
        const laid = board.findIndex((item) => item.id === "LUNGE_LAYER");
        const unit = board.findIndex((item) => item.id === "UNIT:FIGHTER");
        expect(laid).toBeGreaterThanOrEqual(0);
        expect(laid).toBeLessThan(unit);
        expect(board[unit]).not.toEqual(resting);
      }
    },
  );

  it("keeps a Wishing Well's corner badge over the lunging unit", () => {
    const badgeAfterUnit = (drawn: Drawn[]): boolean => {
      const unit = drawn.findIndex((item) => item.id === "UNIT:FIGHTER");
      return drawn
        .slice(unit + 1)
        .some((item) => item.id === "CURIOSITY:WISHING_WELL");
    };
    // The unit standing on the Well wears its badge.
    expect(badgeAfterUnit(frame(well, SOUTH, 0, false).board)).toBe(true);
    // While it lunges, its home tile still counts as stood on, and the
    // Well itself is cut out under it.
    const lunge = frame(well, SOUTH, 0.22);
    expect(badgeAfterUnit(lunge.board)).toBe(true);
    expect(lunge.layer.map((item) => item.id)).toEqual([
      "CURIOSITY:WISHING_WELL",
      "UNIT:FIGHTER",
    ]);
    // Without the lunge's home (a walk, a slide) the tile is left.
    expect(badgeAfterUnit(frame(well, SOUTH, 0.22, false).board)).toBe(false);
  });
});
