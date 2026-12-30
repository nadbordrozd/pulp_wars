/**
 * Every picture of the Play Store listing (docs/store/README.md): the icon,
 * two feature graphics, the screenshots and one sheet of them all.
 *
 *   npm run store:pictures -- <folder> [name ...]
 *
 * It draws from the checked-in art and the app's own build, checks each file
 * against Google's rules and fails when one breaks them. Names like `icon`,
 * `phone` or `tablet-3-city` make only the files that begin so.
 */
import {
  mkdir,
  readFile,
  readdir,
  realpath,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { openBrowser, pause, type Page } from "./browser";
import { coverFeature, titleSceneFeature } from "./feature";
import { storeIcon } from "./icon";
import { RULES, faults, type Kind } from "./rules";
import { contactSheet } from "./sheet";
import { SHOTS } from "./shots";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));

interface Picture {
  readonly name: string;
  readonly kind: Kind;
  readonly make: (page: Page) => Promise<Buffer>;
}

const PICTURES: readonly Picture[] = [
  { name: "icon-512", kind: "icon", make: () => storeIcon(ROOT) },
  { name: "feature-a-title-scene", kind: "feature", make: titleSceneFeature },
  { name: "feature-b-cover", kind: "feature", make: coverFeature },
  ...(["phone", "tablet"] as const).flatMap((kind) =>
    Object.entries(SHOTS[kind]).map(([what, shoot], index) => ({
      name: `${kind}-${index + 1}-${what}`,
      kind,
      make: async (page: Page) => {
        await shoot(page);
        await pause(1500);
        return page.picture();
      },
    })),
  ),
];

/** The folder to write to: given, and never in the repository. */
async function outputFolder(given: string | undefined): Promise<string> {
  if (given === undefined)
    throw new Error("Usage: npm run store:pictures -- <folder> [name ...]");
  const folder = path.resolve(process.env.INIT_CWD ?? process.cwd(), given);
  const inside = path.relative(await realpath(ROOT), folder);
  if (!inside.startsWith("..") && !path.isAbsolute(inside))
    throw new Error("Choose a folder outside the repository");
  await mkdir(folder, { recursive: true });
  return folder;
}

/** Only the icon has an alpha channel. */
const finish = (kind: Kind, picture: Buffer): Promise<Buffer> => {
  const image = sharp(picture);
  return (RULES[kind].alpha ? image.ensureAlpha() : image.removeAlpha())
    .png({ compressionLevel: 9 })
    .toBuffer();
};

const [given, ...names] = process.argv.slice(2);
const folder = await outputFolder(given);
const page = await openBrowser(path.join(ROOT, "dist-android"));
let broken = 0;
try {
  for (const { name, kind, make } of PICTURES) {
    if (names.length > 0 && !names.some((start) => name.startsWith(start)))
      continue;
    const picture = await finish(kind, await make(page));
    const wrong = await faults(kind, picture);
    broken += wrong.length;
    await writeFile(path.join(folder, `${name}.png`), picture);
    const { width, height } = await sharp(picture).metadata();
    console.log(
      `${name}.png: ${width} x ${height}, ${Math.ceil(picture.length / 1024)} KB, ${
        wrong.length === 0 ? "within Google's rules" : wrong.join("; ")
      }`,
    );
  }
  for (const error of page.errors) console.error(`The page threw ${error}`);
  broken += page.errors.length;
} finally {
  await page.close();
}

const made = new Set(await readdir(folder));
if (PICTURES.every(({ name }) => made.has(`${name}.png`))) {
  const files = await Promise.all(
    PICTURES.map(async ({ name, kind }) => ({
      name,
      kind,
      picture: await readFile(path.join(folder, `${name}.png`)),
    })),
  );
  await writeFile(
    path.join(folder, "contact-sheet.png"),
    await contactSheet(files),
  );
  console.log("contact-sheet.png: every picture, for looking at only");
}
if (broken > 0) process.exitCode = 1;
