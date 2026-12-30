/**
 * The unit card on a phone (bead `pulp_wars-36cf`, docs/ui/SCREEN_FLOW.md
 * "Compact unit card") is one bar while the unit's actions fit beside its
 * name. When they do not, they take a row of their own, so no label is cut
 * and no button lies under the close button; the status chips then stand
 * beside the name, or on a row too when they are too wide for that. The
 * widths depend on the name, the labels and the screen, so they are
 * measured; on a desktop both wrap by themselves and never overflow. Without
 * a layout (a test's document) the card stays one bar.
 */
export function fitUnitDockV7(dock: HTMLElement): void {
  delete dock.dataset.actionsRow;
  delete dock.dataset.chipsRow;
  if (dock.dataset.selectionKind !== "unit") return;
  if (!overflows(dock.querySelector(":scope > .v7-context-actions"))) return;
  dock.dataset.actionsRow = "below";
  if (overflows(dock.querySelector(".v7-unit-status-cues")))
    dock.dataset.chipsRow = "below";
}

const overflows = (row: Element | null): boolean =>
  row !== null && row.scrollWidth > row.clientWidth;
