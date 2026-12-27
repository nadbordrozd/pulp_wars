import type { ArtSubjectV7 } from "../../assets/chibi-art-v7";
import {
  chibiDomImageV7,
  type ChibiDomBoxV7,
  type ChibiDomResolutionV7,
} from "./chibi-dom-art-v7";

/**
 * The picture in a faction emblem's ring (bead pulp_wars-m2k3,
 * docs/ui/STYLE.md "Faction emblems"): one rule for every place an emblem
 * is drawn. The ring is a round window on a square as wide as a portrait
 * master, so all nine portraits have the same pixel size; the bust is
 * centred, stands on the ring's bottom edge and is clipped by the circle.
 * The ring's size is the place's own (src/styles/v7.css); the picture is
 * set in shares of it and never needs a size of its own.
 */

/** The portrait masters' side, in master px. */
export const FACTION_EMBLEM_WINDOW_V7 = 48;

const EMBLEM_BOX: ChibiDomBoxV7 = {
  width: FACTION_EMBLEM_WINDOW_V7,
  height: FACTION_EMBLEM_WINDOW_V7,
};

/** A picture's place in the ring, in shares (0 to 1) of the ring's side. */
export interface FactionEmblemFramingV7 {
  readonly left: number;
  readonly top: number;
  readonly width: number;
  readonly height: number;
}

/**
 * Where a picture of this size stands. Both sides take the same scale, so
 * it is never stretched; a picture larger than a master widens the window,
 * so it always fits; and it starts on a whole master pixel.
 */
export function factionEmblemFramingV7(size: {
  readonly width: number;
  readonly height: number;
}): FactionEmblemFramingV7 {
  const side = Math.max(FACTION_EMBLEM_WINDOW_V7, size.width, size.height);
  return {
    left: Math.floor((side - size.width) / 2) / side,
    top: (side - size.height) / side,
    width: size.width / side,
    height: size.height / side,
  };
}

/** The round window: it fills its ring and clips what stands in it. */
export function factionEmblemWindowV7(
  documentRoot: Document,
  picture: HTMLElement,
): HTMLElement {
  const window = documentRoot.createElement("span");
  window.className = "v7-emblem-picture";
  window.append(picture);
  return window;
}

/** A faction's portrait in the round window, framed by the shared rule. */
export function factionEmblemPictureV7(
  documentRoot: Document,
  resolution: Exclude<ChibiDomResolutionV7, { readonly kind: "MISSING" }>,
  subject: ArtSubjectV7,
): HTMLElement {
  const image = chibiDomImageV7(documentRoot, resolution, EMBLEM_BOX, subject);
  const framing = factionEmblemFramingV7(
    resolution.kind === "READY" ? resolution : EMBLEM_BOX,
  );
  for (const side of ["left", "top", "width", "height"] as const)
    image.style[side] = `${Number((framing[side] * 100).toFixed(4))}%`;
  return factionEmblemWindowV7(documentRoot, image);
}
