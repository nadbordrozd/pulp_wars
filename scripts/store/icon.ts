import path from "node:path";
import sharp from "sharp";
import { plateColour } from "../art/android-icons";
import { RULES } from "./rules";

const MASTER = "art/favicon/goblin-head-48-a-0.png";
/** Pixels to a pixel of the master: its head then fills the plate. */
const FACTOR = 9;

/**
 * The app icon's goblin on its plate. Google rounds the corners and adds the
 * shadow itself, so the plate is a full square.
 */
export async function storeIcon(root: string): Promise<Buffer> {
  const { data, info } = await sharp(path.join(root, MASTER))
    .trim()
    .png()
    .toBuffer({ resolveWithObject: true });
  const head = await sharp(data)
    .resize(info.width * FACTOR, info.height * FACTOR, { kernel: "nearest" })
    .toBuffer();
  const [side] = RULES.icon.short;
  return sharp({
    create: {
      width: side,
      height: side,
      channels: 4,
      background: await plateColour(root),
    },
  })
    .composite([{ input: head }])
    .png({ compressionLevel: 9 })
    .toBuffer();
}
