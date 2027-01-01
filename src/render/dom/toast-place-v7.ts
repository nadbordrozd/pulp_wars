/** A phone, upright or on its side: the widths of the compact unit card. */
const PHONE_MEDIA_V7 = "(max-width: 800px), (max-height: 500px)";

/**
 * A phone's toast (bead `pulp_wars-ckkt.8`) hangs just under the HUD's lowest
 * row, so it never lies over End Turn, the other buttons or the coach's line.
 * How many rows the HUD takes depends on the width, the faction's chips and
 * the mode, so they are measured; the cutout is in them already. On a wide
 * screen, and without a layout (a test's document), the stylesheet's place
 * stands.
 */
export function placeToastV7(main: HTMLElement): void {
  const toast = main.querySelector<HTMLElement>(
    ':scope > [data-v7-region="toast"]',
  );
  const hud = main.querySelector<HTMLElement>(
    ':scope > [data-v7-region="hud"]',
  );
  if (toast === null || hud === null) return;
  toast.style.top = "";
  const view = main.ownerDocument.defaultView;
  if (view?.matchMedia?.(PHONE_MEDIA_V7).matches !== true) return;
  // The HUD's own box has padding under its rows; the coach's line can hang
  // below that box. So its rows count, not the box.
  const bottom =
    Math.max(
      ...[...hud.children].map((row) => row.getBoundingClientRect().bottom),
    ) - main.getBoundingClientRect().top;
  if (Number.isFinite(bottom) && bottom > 0)
    toast.style.top = `${Math.round(bottom + 8)}px`;
}
