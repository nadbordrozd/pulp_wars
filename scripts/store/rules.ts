import sharp from "sharp";

/**
 * What Google Play accepts, read on 30 December 2026 from
 * https://support.google.com/googleplay/android-developer/answer/9866151
 * and, for the icon,
 * https://developer.android.com/distribute/google-play/resources/icon-design-specifications
 */
interface Rule {
  /** Of the short side, of the long side. */
  readonly short: readonly [number, number];
  readonly long: readonly [number, number];
  /** The long side to the short side. */
  readonly ratio: number;
  readonly alpha: boolean;
  readonly bytes: number;
}

const MEBI = 1024 * 1024;
const SHOT = { ratio: 16 / 9, alpha: false, bytes: 8 * MEBI } as const;

export const RULES = {
  icon: {
    short: [512, 512],
    long: [512, 512],
    ratio: 1,
    alpha: true,
    bytes: MEBI,
  },
  feature: {
    short: [500, 500],
    long: [1024, 1024],
    ratio: 1024 / 500,
    alpha: false,
    // Google names no limit; the screenshots' stands in.
    bytes: 8 * MEBI,
  },
  // 320 is the least; games are shown larger from 1080 on.
  phone: { ...SHOT, short: [1080, 3840], long: [1080, 3840] },
  // 7-inch and 10-inch tablets at once.
  tablet: { ...SHOT, short: [1080, 3840], long: [1080, 3840] },
} as const satisfies Record<string, Rule>;

export type Kind = keyof typeof RULES;

/** What is wrong with a picture of a kind; nothing when it may go up. */
export async function faults(
  kind: Kind,
  picture: Buffer,
): Promise<readonly string[]> {
  const rule: Rule = RULES[kind];
  const { format, width, height, channels, depth, space, hasAlpha } =
    await sharp(picture).metadata();
  const [short, long] = [Math.min(width, height), Math.max(width, height)];
  const outside = (side: number, [least, most]: readonly [number, number]) =>
    side < least || side > most;
  const size = `${width} x ${height}`;
  const found: string[] = [];
  if (format !== "png") found.push(`is ${format}, not PNG`);
  if (outside(short, rule.short) || outside(long, rule.long))
    found.push(`${size} is not a size for it`);
  else if (Math.abs(long / short - rule.ratio) > 0.001)
    found.push(`${size} is not the right shape`);
  if (depth !== "uchar" || space !== "srgb" || channels !== (hasAlpha ? 4 : 3))
    found.push("is not in 8-bit sRGB colours");
  if (hasAlpha !== rule.alpha)
    found.push(hasAlpha ? "has an alpha channel" : "has no alpha channel");
  if (!(await sharp(picture).stats()).isOpaque)
    found.push("is see-through somewhere");
  if (picture.length > rule.bytes)
    found.push(`${picture.length} bytes are over ${rule.bytes}`);
  return found;
}
