import { pause, type Page } from "./browser";
import { settledPlayer } from "./scenes";

/**
 * The feature graphic (1024 x 500), in two compositions. Both are drawn by
 * the app's own page at half size and taken twice as large, so an art pixel
 * is a square of two and the logo, which is text, stays sharp. Its words are
 * the only ones.
 */
const HALF = { width: 512, height: 250, density: 1, touch: false };

/** What both leave out of the main menu: the buttons and the shade. */
const BARE = `
  .v7-title ~ *, .v7-main-menu { display: none !important; }
  .v7-front-screen::before, .v7-front-screen::after { display: none !important; }
  .v7-brand h1 { position: fixed; margin: 0; white-space: nowrap; line-height: 1; }
`;

async function style(page: Page, css: string): Promise<void> {
  await page.read(`{
    const style = document.createElement('style');
    style.textContent = ${JSON.stringify(BARE + css)};
    document.head.append(style);
    dispatchEvent(new Event('resize'));
  }`);
}

/** The title scene without its front rank, whose heads would be cut off. */
const FRONT_RANK = [
  "t-rex",
  "hammerer",
  "knight",
  "skeleton",
  "initiate",
  "goblin-goblin",
  "brain",
  "fighter",
  "captain",
].map((name) => `${name}.png`);

export async function titleSceneFeature(page: Page): Promise<Buffer> {
  await page.without(FRONT_RANK);
  await page.open({ ...HALF, height: 320 }, settledPlayer());
  await style(
    page,
    `.v7-brand h1 { left: 120px; top: 32px; font-size: 40px !important; }`,
  );
  await pause(1500);
  const picture = await page.picture(2, HALF);
  await page.without([]);
  return picture;
}

/** A giant of each faction: the sprite, its middle and its feet. */
const GIANTS: readonly (readonly [string, number, number])[] = [
  ["ice-folk-frost-giant", 126, 190],
  ["undead-abomination", 214, 190],
  ["martian-colossus", 306, 190],
  ["dwarf-brass-titan", 392, 190],
  ["dinosaur-brontosaurus", 66, 238],
  ["juggernaut", 168, 238],
  ["candy-rock-candy-golem", 256, 238],
  ["goblin-troll", 352, 238],
  ["cult-thing", 450, 238],
];

/** A magazine cover: the nine giants before red rays. */
export async function coverFeature(page: Page): Promise<Buffer> {
  await page.open(HALF, settledPlayer());
  await style(
    page,
    `.v7-title-scene { display: none; }
     .v7-brand h1 { left: 88px; top: 32px; font-size: 50px !important; }
     .cover, .cover * { position: fixed; image-rendering: pixelated; }
     .cover { inset: 0; z-index: -1; }`,
  );
  await page.read(`(async () => {
    const cover = document.createElement('div');
    cover.className = 'cover';
    const rays = document.createElement('canvas');
    [rays.width, rays.height] = [${HALF.width}, ${HALF.height}];
    const paint = rays.getContext('2d');
    for (let y = 0; y < rays.height; y += 1)
      for (let x = 0; x < rays.width; x += 1) {
        const turn = Math.atan2(y - 210.5, x - 255.5) / Math.PI;
        const ground = 214 + Math.round(3 * Math.sin(x / 17) + 2 * Math.sin(x / 7));
        paint.fillStyle = y === ground || y === ground + 1 ? '#1a1410'
          : y > ground ? (y > ground + 14 ? '#33101a' : '#4a1420')
          : Math.floor((turn + 2) * 15) % 2 === 0 ? '#c4261c' : '#96180f';
        paint.fillRect(x, y, 1, 1);
      }
    rays.style.inset = '0';
    cover.append(rays);
    document.querySelector('.v7-brand').append(cover);
    for (const [name, middle, feet] of ${JSON.stringify(GIANTS)}) {
      const giant = new Image();
      giant.src = 'assets/chibi/units/chibi-direction-' + name + '.png';
      await giant.decode();
      giant.style.left = middle - giant.width / 2 + 'px';
      giant.style.top = feet - giant.height + 'px';
      cover.append(giant);
    }
  })()`);
  await pause(300);
  return page.picture(2);
}
