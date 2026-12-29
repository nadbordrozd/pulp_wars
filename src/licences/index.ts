import { ANDROID_APP_V7 } from "../app/app-build-v7";

// Also in src/vite-env.d.ts, which the scripts' type checks do not read.
declare const __PULP_WARS_ANDROID_APP__: boolean | undefined;

/**
 * The licence texts that must come with the game (bead pulp_wars-ckkt.6,
 * docs/LICENCES.md). The two JSON files are written by
 * `scripts/licences/third-party-licences.ts` from the packages themselves;
 * they are chunks of their own, fetched when About > Licences is opened.
 */
export interface LicenceV7 {
  /** What it covers, as the list shows it. */
  readonly name: string;
  /** The licence's name. */
  readonly licence: string;
  /** What of it is in the game. */
  readonly use: string;
  /** Copyright lines that stand beside a text shared by several works. */
  readonly notices: readonly string[];
  /** The licence, word for word. */
  readonly text: string;
}

/**
 * The app's own texts. The build's constant itself, not `ANDROID_APP_V7`,
 * keeps their file out of the web page (src/app/app-build-v7.ts).
 */
const loadAppLicences =
  typeof __PULP_WARS_ANDROID_APP__ === "boolean" && !__PULP_WARS_ANDROID_APP__
    ? null
    : () => import("./android-licences.json");

/** The texts of this build: the Android app carries more of others' code. */
export async function loadLicencesV7(): Promise<readonly LicenceV7[]> {
  const shared = await import("./shared-licences.json");
  if (!ANDROID_APP_V7 || loadAppLicences === null) return shared.default;
  const app = await loadAppLicences();
  return [...shared.default, ...app.default];
}

/**
 * A licence's paragraphs. The texts are wrapped by hand for a wide page, so
 * a phone would show every second line broken: the lines of a paragraph are
 * joined, and only blank lines, rules of dashes, list items and short
 * headings in capitals begin a new one. No word is changed.
 */
export function licenceParagraphsV7(text: string): readonly string[] {
  const paragraphs: string[] = [];
  let open = false;
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    if (line === "" || /^-{3,}$/.test(line)) {
      open = false;
      continue;
    }
    const last = paragraphs.length - 1;
    if (open && !/^(?:\*|\(?[a-z0-9]{1,2}[.)]) /.test(line))
      paragraphs[last] = `${paragraphs[last]} ${line}`;
    else paragraphs.push(line);
    open = !(line.length < 40 && /^[A-Z][A-Z &]+$/.test(line));
  }
  return paragraphs;
}
