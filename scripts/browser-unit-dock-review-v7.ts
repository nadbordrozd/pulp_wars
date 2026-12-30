import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import {
  UNIT_DOCK_AT_V7,
  UNIT_DOCK_CASES_V7,
} from "../tests/fixtures/v7-unit-docks";
import { ruleset7FixtureMountExpressionV7 } from "./browser-undead-fixture-v7";
import { openBrowser, pause } from "./store/browser";

/**
 * The dock of every unit of the nine factions on phones (bead
 * pulp_wars-36cf, docs/ui/PHONE_REVIEW.md): each unit is selected on its own
 * small board (`tests/fixtures/v7-unit-docks.ts`; no match is played) at 360,
 * 375, 390 and 432 px, and the run fails when a name or an action's label is
 * cut, a button is under 44 px, out of view or partly under something else,
 * or the name touches the Promotion pips. It prints the tallest docks and
 * writes every measure to `docks.json`.
 *
 * Usage: npm run review:ruleset7-unit-docks -- http://localhost:6173/
 *   --output-dir=<dir> [--only=CANDY,...] [--widths=360,432]
 *   [--shots=CANDY-JUGGERNAUT-FIELD,...] [--report-only]
 */
const option = (name: string): string | undefined =>
  process.argv
    .find((argument) => argument.startsWith(`--${name}=`))
    ?.slice(name.length + 3);
const address = process.argv.find((argument) => argument.startsWith("http"));
const folder = option("output-dir");
if (address === undefined || folder === undefined)
  throw new Error("Give the dev server's address and --output-dir=<dir>");
const only = option("only")?.split(",");
const shots = option("shots")?.split(",") ?? [];
const widths = (option("widths") ?? "360,375,390,432").split(",").map(Number);
const HEIGHT: Readonly<Record<number, number>> = {
  360: 640,
  375: 667,
  390: 844,
  432: 768,
  844: 390,
};

interface Dock {
  readonly title: string;
  readonly height: number;
  readonly actions: readonly string[];
  readonly faults: readonly string[];
}

/** Run in the page: what the open dock shows and what is wrong with it. */
const MEASURE = `(() => {
  const dock = document.querySelector('.v7-selection-dock');
  if (dock === null) return null;
  const faults = [];
  const box = (node) => node.getBoundingClientRect();
  const words = (node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    return range.getBoundingClientRect();
  };
  const title = dock.querySelector('h2');
  const close = dock.querySelector('.close-button');
  const cut = (node) => {
    const text = words(node);
    const own = box(node);
    return node.scrollWidth > node.clientWidth + 1 || text.right > own.right + 1 || text.left < own.left - 1;
  };
  if (cut(title)) faults.push('name cut');
  const pips = Array.from(dock.querySelectorAll('.v7-promotion-pip'));
  if (pips.length > 0) {
    const gap = Math.min(...pips.map((pip) => box(pip).left)) - words(title).right;
    if (gap < 4) faults.push('name ' + gap.toFixed(1) + ' px from its pips');
  }
  const labels = [];
  for (const button of dock.querySelectorAll('.v7-context-action, .close-button')) {
    const label = button.querySelector('.v7-action-label');
    const name = label?.textContent ?? button.getAttribute('aria-label');
    if (button !== close) labels.push(name);
    if (label !== null && cut(label)) faults.push(name + ': label cut');
    const at = box(button);
    if (at.width < 44 || at.height < 44) faults.push(name + ': ' + Math.round(at.width) + ' x ' + Math.round(at.height) + ' px');
    if (label !== null && (words(label).right > at.right || words(label).left < at.left)) faults.push(name + ': label out of its button');
    const points = [[at.left + 3, at.top + 3], [at.right - 3, at.top + 3], [at.left + 3, at.bottom - 3], [at.right - 3, at.bottom - 3], [(at.left + at.right) / 2, (at.top + at.bottom) / 2]];
    const covered = points.filter(([x, y]) => !button.contains(document.elementFromPoint(x, y))).length;
    if (covered > 0) faults.push(name + ': ' + covered + ' of 5 points covered or out of view');
  }
  if (document.documentElement.scrollWidth > window.innerWidth) faults.push('page scrolls sideways');
  if (dock.scrollHeight > dock.clientHeight + 1) faults.push('dock scrolls');
  if (dock.scrollWidth > dock.clientWidth + 1) faults.push('dock scrolls sideways');
  return { title: title.textContent, height: Math.round(box(dock).height), actions: labels, faults };
})()`;

const mount = ruleset7FixtureMountExpressionV7({
  module: "/tests/fixtures/v7-unit-docks.ts",
  fixture: "unitDockFixtureV7",
  global: "__UNIT_DOCK_REVIEW__",
  extras: "",
});

await mkdir(folder, { recursive: true });
const page = await openBrowser(address);
const docks: Record<string, Dock> = {};
let broken = 0;
try {
  for (const width of widths) {
    await page.open(
      {
        width,
        height: HEIGHT[width] ?? 844,
        density: 2,
        touch: width < 1000,
      },
      {},
    );
    for (const { name, place } of UNIT_DOCK_CASES_V7) {
      if (only?.some((start) => name.startsWith(start)) === false) continue;
      await page.read(`globalThis.__UNIT_DOCK__ = ${JSON.stringify(name)}`);
      await page.read(mount);
      await page.until(`globalThis.__UNIT_DOCK_REVIEW__ !== undefined`);
      // A tap while the view still draws itself can be lost, so the unit is
      // tapped until its dock is open.
      let dock: Dock | null = null;
      for (let tap = 0; dock === null && tap < 5; tap += 1) {
        await page.read(
          `globalThis.__UNIT_DOCK_REVIEW__.boardHost.activate(${JSON.stringify(UNIT_DOCK_AT_V7[place])})`,
        );
        dock = (await page.read(
          `(async () => { await document.fonts.ready; for (let wait = 0; wait < 60; wait += 1) { await new Promise(requestAnimationFrame); const dock = ${MEASURE}; if (dock !== null) return dock; } return null; })()`,
        )) as Dock | null;
      }
      if (dock === null) throw new Error(`${name}: its dock does not open`);
      docks[`${name}-${width}`] = dock;
      broken += dock.faults.length === 0 ? 0 : 1;
      if (shots.includes(name)) {
        await pause(1200);
        await writeFile(
          path.join(folder, `${name}-${width}.png`),
          await page.picture(),
        );
      }
    }
    const heights = Object.entries(docks)
      .filter(([key]) => key.endsWith(`-${width}`))
      .sort(([, left], [, right]) => right.height - left.height);
    const faulty = heights.filter(([, dock]) => dock.faults.length > 0);
    console.log(
      `${width} px: ${heights.length} docks, ${faulty.length} with faults`,
    );
    for (const [key, dock] of [...faulty, ...heights.slice(0, 5)].slice(0, 12))
      console.log(
        `  ${key} "${dock.title}" ${dock.height} px [${dock.actions.join(", ")}] ${dock.faults.join("; ")}`,
      );
  }
} finally {
  await page.close();
}
await writeFile(
  path.join(folder, "docks.json"),
  `${JSON.stringify(docks, null, 1)}\n`,
);
for (const error of page.errors) console.error(`The page threw ${error}`);
if (
  (broken > 0 || page.errors.length > 0) &&
  !process.argv.includes("--report-only")
)
  process.exitCode = 1;
