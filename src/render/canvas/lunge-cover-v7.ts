import type { CoordV7 } from "../../engine/index";

/**
 * Bead pulp_wars-hkgx: what a lunging unit stood over stays hidden.
 *
 * A unit standing on a resource (a game animal, fruit, Ore, a Treasure
 * chest) or a curiosity covers most or all of it. A melee lunge moves the
 * unit up to a fifth of a tile toward its target and back, which uncovered
 * the animal under it for a moment (its head over the attacker's helmet
 * on a lunge south). The draw order was right: the piece under the unit
 * was simply no longer covered.
 *
 * While a unit lunges, the pieces of its home tile it covers at rest are
 * drawn with its resting sprite cut out of them, so the tile looks exactly
 * as it does with the unit standing still. A unit walking off a tile is
 * leaving it, so a walk (or a slide, or a held unit) still uncovers it.
 */

/** A unit drawn off its home tile in a lunge, and that tile. */
export interface LungeHomeV7 {
  /** The unit's plan entry key (`unit:<id>`). */
  readonly unitKey: string;
  /** The tile it stands on at rest, which it lunges from and back to. */
  readonly home: CoordV7;
}

/** The plan entry kinds a unit standing on them covers (never ground). */
export const LUNGE_COVERED_KINDS_V7: ReadonlySet<string> = new Set([
  "RESOURCE",
  "TREASURE",
  "CURIOSITY",
]);

/** A unit's resting sprite: the image and where it is drawn at rest. */
export interface LungeCoverV7 {
  readonly image: CanvasImageSource;
  readonly rect: {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
  };
}

/**
 * Draws `image` into `rect` on `context` (under its transform, alpha,
 * smoothing and clip) with `cover`'s resting sprite cut out of it. The
 * piece is drawn on `layer`, a reused canvas the size of `context`'s,
 * under the same transform; the sprite's pixels are erased from it; the
 * layer is laid over the board. Returns false (and draws nothing) when it
 * cannot composite, so the caller draws the piece plainly.
 */
export function drawUnderLungeCoverV7(
  context: CanvasRenderingContext2D,
  layer: CanvasRenderingContext2D | null,
  image: CanvasImageSource,
  rect: LungeCoverV7["rect"],
  cover: LungeCoverV7,
): boolean {
  const target = (context as { readonly canvas?: HTMLCanvasElement }).canvas;
  if (
    layer === null ||
    target === undefined ||
    typeof context.getTransform !== "function" ||
    !(target.width > 0) ||
    !(target.height > 0)
  )
    return false;
  if (layer.canvas.width !== target.width) layer.canvas.width = target.width;
  if (layer.canvas.height !== target.height)
    layer.canvas.height = target.height;
  layer.save();
  layer.setTransform(1, 0, 0, 1, 0, 0);
  layer.globalCompositeOperation = "source-over";
  layer.globalAlpha = 1;
  layer.clearRect(0, 0, layer.canvas.width, layer.canvas.height);
  layer.setTransform(context.getTransform());
  layer.imageSmoothingEnabled = context.imageSmoothingEnabled;
  layer.drawImage(image, rect.x, rect.y, rect.width, rect.height);
  layer.globalCompositeOperation = "destination-out";
  layer.drawImage(
    cover.image,
    cover.rect.x,
    cover.rect.y,
    cover.rect.width,
    cover.rect.height,
  );
  layer.restore();
  context.save();
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.drawImage(layer.canvas, 0, 0);
  context.restore();
  return true;
}
