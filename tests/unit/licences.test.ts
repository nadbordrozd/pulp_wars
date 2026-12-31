import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { androidTextProblems } from "../../scripts/build/android-app-plugin";
import {
  androidLibraries,
  LICENCES_ROOT,
  licenceProblems,
  packagesOfSource,
  renderLicences,
  shippedLicenceProblems,
  shippedPackages,
} from "../../scripts/licences/third-party-licences";
import { licenceParagraphsV7, loadLicencesV7 } from "../../src/licences/index";
import android from "../../src/licences/android-licences.json";

/**
 * The licence texts the game carries (bead pulp_wars-ckkt.6,
 * docs/LICENCES.md): whatever ships has one, word for word the installed
 * package's.
 */
describe("the licence texts", () => {
  it("cover everything that ships", () => {
    expect(shippedLicenceProblems()).toEqual([]);
    // The check looks where the things are.
    const shipped = [...shippedPackages().keys()];
    expect(shipped).toEqual(
      expect.arrayContaining([
        "@fontsource/bowlby-one",
        "@fontsource/public-sans",
        "@capacitor/android",
        "@capacitor/app",
        "@capacitor/core",
        "vite",
      ]),
    );
  });

  it("are the installed packages' own (npm run licences -- render)", async () => {
    for (const [file, content] of await renderLicences())
      expect(readFileSync(path.join(LICENCES_ROOT, file), "utf8"), file).toBe(
        content,
      );
  });

  it("are missed when a font, a package or an Android library is new", () => {
    expect(
      licenceProblems(
        new Map([
          ["@fontsource/new-face", "src/main.ts"],
          ["vite", "the build"],
        ]),
        ["androidx.core:core", "com.example:thing"],
        ["/x/UriMatcher.java", "/x/Borrowed.java"],
      ),
    ).toEqual([
      "@fontsource/new-face (from src/main.ts) has no licence text",
      "com.example:thing (Android) has no licence text",
      "/x/Borrowed.java in Capacitor has a licence of its own",
    ]);
  });

  it("cover the groups of the libraries Gradle adds by itself", () => {
    expect(
      licenceProblems(
        new Map(),
        [
          "androidx.compose.runtime:runtime-annotation-android",
          "com.google.guava:listenablefuture",
          "org.jetbrains:annotations",
          "org.jetbrains.kotlin:kotlin-stdlib",
          "org.jetbrains.kotlinx:kotlinx-serialization-core-jvm",
          "org.jspecify:jspecify",
        ],
        [],
      ),
    ).toEqual([]);
  });

  it("sees every way a package comes into the page", () => {
    expect(
      packagesOfSource(
        [
          'import "@fontsource/a/latin-400.css";',
          'import { x } from "one/deep/file";',
          "import {\n  y,\n} from 'two';",
          'const z = await import("three");',
          'export * from "four";',
          '@import url("@scope/five/x.css");',
          'import type { T } from "types-only";',
          'import { own } from "./own";',
        ].join("\n"),
      ).sort(),
    ).toEqual(["@fontsource/a", "@scope/five", "four", "one", "three", "two"]);
    expect(
      androidLibraries(
        'implementation "androidx.core:core:$v"\ntestImplementation "junit:junit:4"\n  implementation project(\':capacitor-android\')',
      ),
    ).toEqual(["androidx.core:core"]);
  });

  it("read as paragraphs, with every word kept", async () => {
    const words = (text: string): string =>
      text
        .replace(/^-{3,}$/gm, "")
        .replace(/\s+/g, " ")
        .trim();
    const all = [...(await loadLicencesV7()), ...android];
    expect(all).toHaveLength(8);
    for (const { name, text } of all) {
      const paragraphs = licenceParagraphsV7(text);
      expect(paragraphs.join(" "), name).toBe(words(text));
      expect(paragraphs.length, name).toBeGreaterThan(3);
    }
    expect(
      licenceParagraphsV7(
        "PREAMBLE\nThe goals\nof it.\n\n1) One\nmore\n* a\n* b",
      ),
    ).toEqual(["PREAMBLE", "The goals of it.", "1) One more", "* a", "* b"]);
  });

  it("pass the app's check for network names", () => {
    expect(androidTextProblems("licences.js", JSON.stringify(android))).toEqual(
      [],
    );
  });
});
