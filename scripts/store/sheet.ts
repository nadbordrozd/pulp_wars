import sharp, { type OverlayOptions } from "sharp";
import type { Kind } from "./rules";

export interface SheetFile {
  readonly name: string;
  readonly kind: Kind;
  readonly picture: Buffer;
}

const WIDTH = 2400;
const GAP = 24;
const LABEL = 34;

/** The icon as Google cuts it: corners of 30 percent. */
export function rounded(icon: Buffer, side: number): Promise<Buffer> {
  const mask = `<svg width="${side}" height="${side}"><rect width="${side}" height="${side}" rx="${side * 0.3}"/></svg>`;
  return sharp(icon)
    .resize(side, side)
    .composite([{ input: Buffer.from(mask), blend: "dest-in" }])
    .png()
    .toBuffer();
}

const label = (text: string): Buffer =>
  Buffer.from(
    `<svg width="620" height="${LABEL}"><text x="0" y="24" font-family="Helvetica, Arial, sans-serif" font-size="22" fill="#1a1410">${text}</text></svg>`,
  );

/** All pictures on one sheet, smaller, each with its name. */
export async function contactSheet(
  files: readonly SheetFile[],
): Promise<Buffer> {
  const layers: OverlayOptions[] = [];
  const put = (input: Buffer, left: number, top: number, name = ""): void => {
    layers.push({ input, left, top });
    if (name !== "")
      layers.push({ input: label(name), left, top: top - LABEL });
  };
  const of = (kind: Kind) => files.filter((file) => file.kind === kind);
  let top = GAP + LABEL;
  const [icon] = of("icon");
  if (icon !== undefined) {
    put(await sharp(icon.picture).resize(400).toBuffer(), GAP, top, icon.name);
    put(await rounded(icon.picture, 192), 450, top, "as Google cuts it");
    put(await rounded(icon.picture, 48), 450, top + 260, "at 48 px");
  }
  for (const [index, { name, picture }] of of("feature").entries()) {
    const small = await sharp(picture).resize(820).toBuffer();
    put(small, 700 + index * (820 + GAP), top, name);
  }
  top += 400 + GAP + LABEL;
  for (const [kind, columns] of [
    ["phone", 8],
    ["tablet", 4],
  ] as const) {
    const width = Math.floor((WIDTH - GAP * (columns + 1)) / columns);
    const height = Math.round(
      kind === "phone" ? (width * 16) / 9 : (width * 9) / 16,
    );
    for (const [index, { name, picture }] of of(kind).entries())
      put(
        await sharp(picture).resize(width, height).toBuffer(),
        GAP + (index % columns) * (width + GAP),
        top + Math.floor(index / columns) * (height + GAP + LABEL),
        name,
      );
    top += Math.ceil(of(kind).length / columns) * (height + GAP + LABEL);
  }
  return sharp({
    create: {
      width: WIDTH,
      height: top - LABEL,
      channels: 3,
      background: "#f7efd8",
    },
  })
    .composite(layers)
    .png()
    .toBuffer();
}
