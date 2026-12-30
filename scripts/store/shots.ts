import { marketingTake3StateV7 } from "../../tests/fixtures/v7-marketing-takes";
import type { GameStateV7 } from "../../src/engine/index";
import { pause, type Page, type Screen } from "./browser";
import {
  campaignWins,
  giants,
  kingdom,
  savedMatch,
  seaBattle,
  settledPlayer,
  tribeStars,
} from "./scenes";

/**
 * The screenshots: the app itself on the two screens, unretouched. Both
 * sizes are ones Google takes, and on both a pixel of a sprite is a whole
 * number of screen pixels: 3 on the phone, 2 on the tablet once zoomed in.
 */
const PHONE: Screen = { width: 432, height: 768, density: 4, touch: true };
const TABLET: Screen = { width: 1280, height: 720, density: 2, touch: true };

type Point = readonly [number, number];

/** Opens a match, drags the board and presses on a place, in CSS pixels. */
async function board(
  page: Page,
  screen: Screen,
  state: GameStateV7,
  drag: Point,
  tap?: Point,
): Promise<void> {
  await page.open(screen, { ...settledPlayer(), ...savedMatch(state) });
  await page.click('[data-action="resume"]');
  await page.until("document.querySelector('canvas.board-canvas-v7') !== null");
  await pause(2500);
  if (screen === TABLET) await page.click('[data-action="zoom-in"]');
  await page.drag(...drag);
  if (tap !== undefined) await page.tap(...tap);
}

/** Six finished campaigns unlock every tribe; the map shows some under way. */
const FINISHED = ["333323", "323232", "233213", "332231", "332323", "222213"];
const UNDER_WAY = ["333323", "323232", "2332", "332231", "233213", "22"];

async function menu(page: Page, screen: Screen, open?: string): Promise<void> {
  await page.open(screen, {
    ...settledPlayer(),
    ...campaignWins(open === "campaign" ? UNDER_WAY : FINISHED),
    ...tribeStars({
      ORIGINAL: 3,
      UNDEAD: 2,
      GOBLIN: 3,
      DINOSAUR: 2,
      MARTIAN: 1,
      DWARF: 2,
      CANDY: 1,
    }),
  });
  if (open !== undefined) await page.click(`[data-action="${open}"]`);
}

type Shoot = (page: Page) => Promise<void>;

const PHONE_SHOTS: Readonly<Record<string, Shoot>> = {
  battle: (page) => board(page, PHONE, kingdom(), [-300, 25], [156, 283]),
  giants: (page) => board(page, PHONE, giants(), [-120, 230], [156, 361]),
  city: (page) => board(page, PHONE, kingdom(), [0, 0], [216, 318]),
  sea: (page) => board(page, PHONE, seaBattle(), [-300, 270], [96, 288]),
  tribes: (page) => menu(page, PHONE, "new-game"),
  technology: async (page) => {
    await board(page, PHONE, kingdom(), [0, 0]);
    await page.click('[data-action="tech"]');
    await page.click('[data-action="tech-navigation"]');
  },
  campaign: (page) => menu(page, PHONE, "campaign"),
  menu: (page) => menu(page, PHONE),
};

const TABLET_SHOTS: Readonly<Record<string, Shoot>> = {
  battle: (page) =>
    board(page, TABLET, marketingTake3StateV7(), [-180, -60], [698, 347]),
  giants: (page) => board(page, TABLET, giants(), [0, 170], [520, 341]),
  city: (page) => board(page, TABLET, kingdom(), [0, 0], [519, 411]),
  sea: (page) => board(page, TABLET, seaBattle(), [-40, 220], [520, 303]),
  tribes: (page) => menu(page, TABLET, "new-game"),
  technology: async (page) => {
    await board(page, TABLET, kingdom(), [0, 0]);
    await page.click('[data-action="tech"]');
  },
  campaign: (page) => menu(page, TABLET, "campaign"),
  menu: (page) => menu(page, TABLET),
};

export const SHOTS = { phone: PHONE_SHOTS, tablet: TABLET_SHOTS };
