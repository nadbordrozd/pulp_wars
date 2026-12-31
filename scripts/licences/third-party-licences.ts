import {
  existsSync,
  readFileSync,
  readdirSync,
  writeFileSync,
  type Dirent,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { format } from "prettier";
import type { LicenceV7 } from "../../src/licences/index";

/**
 * The licence texts the game carries (bead pulp_wars-ckkt.6,
 * docs/LICENCES.md), written from the installed packages, so a text is the
 * one of the version that ships:
 *
 *   npx tsx scripts/licences/third-party-licences.ts render
 *   npx tsx scripts/licences/third-party-licences.ts check
 *
 * `check` fails when a file is out of date and when something shipped has no
 * text: a package the page imports, a package of the Android project, an
 * Android library, or a file inside Capacitor with a licence of its own.
 * tests/unit/licences.test.ts runs the same check.
 */

export const LICENCES_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
export const SHARED_LICENCES_FILE = "src/licences/shared-licences.json";
export const ANDROID_LICENCES_FILE = "src/licences/android-licences.json";

const CAPACITOR_JAVA =
  "node_modules/@capacitor/android/capacitor/src/main/java/com/getcapacitor";

/** Dependencies of a shipped package that never reach the game's files. */
export const NOT_SHIPPED: Readonly<Record<string, string>> = {
  tslib: "@capacitor/core's built file has the helpers it needs inside",
};

interface LicenceSource {
  /** The npm packages the text covers. */
  readonly packages: readonly string[];
  /** Maven groups of Android libraries it covers; `androidx.` is a prefix. */
  readonly mavenGroups?: readonly string[];
  /** Files inside Capacitor's Java code it covers. */
  readonly capacitorFiles?: readonly string[];
  readonly name: string;
  readonly licence: string;
  readonly use: string;
  readonly notices?: readonly string[];
  readonly text: (read: (file: string) => string) => string;
}

const packageText =
  (name: string) =>
  (read: (file: string) => string): string =>
    read(`node_modules/${name}/LICENSE`);

/** In the web page and in the Android app. */
export const SHARED_LICENCE_SOURCES: readonly LicenceSource[] = [
  {
    packages: ["@fontsource/bowlby-one"],
    name: "Bowlby One",
    licence: "SIL Open Font License 1.1",
    use: "The typeface of the titles.",
    text: packageText("@fontsource/bowlby-one"),
  },
  {
    packages: ["@fontsource/public-sans"],
    name: "Public Sans",
    licence: "SIL Open Font License 1.1",
    use: "The typeface of everything else.",
    text: packageText("@fontsource/public-sans"),
  },
  {
    // The build tool puts two small functions that load files in the page.
    packages: ["vite"],
    name: "Vite",
    licence: "MIT License",
    use: "Small functions that load the game's files.",
    text: (read) => {
      const source = read("node_modules/vite/LICENSE.md");
      const start = source.indexOf("MIT License\n\nCopyright");
      const end = source.indexOf("\n# Licenses of bundled dependencies");
      if (start < 0 || end < start)
        throw new Error("vite/LICENSE.md no longer has its own licence first");
      return source.slice(start, end);
    },
  },
];

/** In the Android app only. */
export const ANDROID_LICENCE_SOURCES: readonly LicenceSource[] = [
  {
    packages: ["@capacitor/android", "@capacitor/core"],
    name: "Capacitor",
    licence: "MIT License",
    use: "Shows the game as an Android app.",
    text: (read) => {
      const text = packageText("@capacitor/android")(read);
      if (text !== packageText("@capacitor/core")(read))
        throw new Error("Capacitor's packages have different licences now");
      return text;
    },
  },
  {
    packages: ["@capacitor/app"],
    name: "Capacitor App plugin",
    licence: "MIT License",
    use: "Reports the Back button and the background.",
    text: packageText("@capacitor/app"),
  },
  {
    packages: [],
    // Every group of Gradle's list of the release build (docs/LICENCES.md).
    mavenGroups: [
      "androidx.",
      "com.google.guava",
      "org.jetbrains",
      "org.jetbrains.kotlin",
      "org.jetbrains.kotlinx",
      "org.jspecify",
    ],
    capacitorFiles: ["WebViewLocalServer.java", "UriMatcher.java"],
    name: "AndroidX, Kotlin and parts of Capacitor",
    licence: "Apache License 2.0",
    use: "Android's support libraries, the libraries they need, and the code that hands the game's files to the screen.",
    notices: [
      "AndroidX libraries: Copyright The Android Open Source Project",
      "Kotlin standard library, coroutines and serialization, JetBrains annotations: Copyright JetBrains s.r.o. and contributors",
      "ListenableFuture: Copyright The Guava Authors",
      "JSpecify annotations: Copyright The JSpecify Authors",
      "In Capacitor: Copyright 2015 Google Inc. All rights reserved.",
      "In Capacitor: Copyright (C) 2006 The Android Open Source Project",
    ],
    text: (read) => read("scripts/licences/texts/apache-2.0.txt"),
  },
  {
    packages: [],
    capacitorFiles: ["AndroidProtocolHandler.java"],
    name: "Chromium, in Capacitor",
    licence: "BSD 3-Clause License",
    use: "Reads the game's files from the app.",
    notices: ["Copyright 2012 The Chromium Authors. All rights reserved."],
    text: (read) => read("scripts/licences/texts/chromium-bsd-3-clause.txt"),
  },
  {
    packages: [],
    capacitorFiles: ["FileUtils.java"],
    name: "react-native-image-crop-picker, in Capacitor",
    licence: "MIT License",
    use: "Finds files on the device.",
    text: (read) => {
      const source = read(`${CAPACITOR_JAVA}/FileUtils.java`);
      const comment = source.slice(0, source.indexOf("*/"));
      const start = comment.indexOf("MIT License");
      if (start < 0) throw new Error("FileUtils.java has no licence any more");
      return comment.slice(start).replace(/^ \* ?/gm, "");
    },
  },
];

function files(folder: string, keep: (file: string) => boolean): string[] {
  return readdirSync(folder, { recursive: true, withFileTypes: true })
    .filter((entry: Dirent) => entry.isFile() && keep(entry.name))
    .map((entry) => path.join(entry.parentPath, entry.name))
    .sort();
}

/** The npm package of an import, or null for a file of the game's own. */
export function importedPackage(specifier: string): string | null {
  if (/^(?:[./]|node:|virtual:|data:|https?:)/.test(specifier)) return null;
  return specifier
    .split("/")
    .slice(0, specifier.startsWith("@") ? 2 : 1)
    .join("/");
}

/** Every npm package a source file brings into the page. */
export function packagesOfSource(source: string): string[] {
  const found = new Set<string>();
  const imports =
    /^\s*(?:import|export)\s(?!type\b)(?:[^"';]*?\bfrom\s*)?["']([^"']+)["']|\bimport\(\s*["']([^"']+)["']|@import\s+(?:url\()?["']?([^"')\s;]+)/gm;
  for (const match of source.matchAll(imports)) {
    const name = importedPackage(match[1] ?? match[2] ?? match[3] ?? "");
    if (name !== null && name !== "") found.add(name);
  }
  return [...found];
}

/** The npm packages that ship, each with who brings it in. */
export function shippedPackages(root = LICENCES_ROOT): Map<string, string> {
  const shipped = new Map<string, string>([["vite", "the build"]]);
  for (const file of files(path.join(root, "src"), (name) =>
    /\.(?:ts|css)$/.test(name),
  ))
    for (const name of packagesOfSource(readFileSync(file, "utf8")))
      if (!shipped.has(name)) shipped.set(name, path.relative(root, file));
  const gradle = readFileSync(
    path.join(root, "android/capacitor.settings.gradle"),
    "utf8",
  );
  for (const [, name = ""] of gradle.matchAll(
    /node_modules\/((?:@[^/']+\/)?[^/']+)/g,
  ))
    if (!shipped.has(name)) shipped.set(name, "android/");
  // What those packages need themselves; the build tool's own do not ship.
  for (const [name] of shipped) {
    if (name === "vite") continue;
    const meta = JSON.parse(
      readFileSync(
        path.join(root, "node_modules", name, "package.json"),
        "utf8",
      ),
    ) as {
      dependencies?: Record<string, string>;
      peerDependencies?: Record<string, string>;
    };
    for (const needed of Object.keys({
      ...meta.dependencies,
      ...meta.peerDependencies,
    }))
      if (!(needed in NOT_SHIPPED) && !shipped.has(needed))
        shipped.set(needed, name);
  }
  return shipped;
}

/** The Android libraries the app and Capacitor's modules name. */
export function androidLibraries(gradle: string): string[] {
  return [
    ...gradle.matchAll(
      /^\s*(?:implementation|api|runtimeOnly)\s*\(?\s*["']([\w.-]+:[\w.-]+)/gm,
    ),
  ].map((match) => match[1] ?? "");
}

const covers = (group: string, sources: readonly LicenceSource[]): boolean =>
  sources.some((source) =>
    source.mavenGroups?.some((known) =>
      known.endsWith(".") ? group.startsWith(known) : group === known,
    ),
  );

/** What ships without a licence text; empty when nothing does. */
export function licenceProblems(
  shipped: ReadonlyMap<string, string>,
  libraries: readonly string[],
  capacitorFiles: readonly string[],
  sources: readonly LicenceSource[] = [
    ...SHARED_LICENCE_SOURCES,
    ...ANDROID_LICENCE_SOURCES,
  ],
): string[] {
  const packages = new Set(sources.flatMap((source) => source.packages));
  const known = new Set(
    sources.flatMap((source) => source.capacitorFiles ?? []),
  );
  return [
    ...[...shipped]
      .filter(([name]) => !packages.has(name))
      .map(([name, from]) => `${name} (from ${from}) has no licence text`),
    ...libraries
      // Capacitor's own module, when it is not taken from npm.
      .filter((library) => !library.startsWith("com.capacitorjs:"))
      .filter((library) => !covers(library.split(":")[0] ?? "", sources))
      .map((library) => `${library} (Android) has no licence text`),
    ...capacitorFiles
      .filter((file) => !known.has(path.basename(file)))
      .map((file) => `${file} in Capacitor has a licence of its own`),
  ];
}

/** The same for this checkout. */
export function shippedLicenceProblems(root = LICENCES_ROOT): string[] {
  const read = (file: string): string =>
    readFileSync(path.join(root, file), "utf8");
  const libraries = [
    "android/app/build.gradle",
    "node_modules/@capacitor/android/capacitor/build.gradle",
    "node_modules/@capacitor/app/android/build.gradle",
  ].flatMap((file) => androidLibraries(read(file)));
  const java = ["@capacitor/android/capacitor", "@capacitor/app/android"]
    .map((folder) => path.join(root, "node_modules", folder, "src/main"))
    .flatMap((folder) => files(folder, (name) => /\.(?:java|kt)$/.test(name)))
    .filter((file) =>
      /copyright|licensed under/i.test(readFileSync(file, "utf8")),
    );
  return licenceProblems(shippedPackages(root), libraries, java);
}

async function render(
  sources: readonly LicenceSource[],
  root: string,
): Promise<string> {
  const read = (file: string): string =>
    readFileSync(path.join(root, file), "utf8");
  const entries: LicenceV7[] = sources.map((source) => ({
    name: source.name,
    licence: source.licence,
    use: source.use,
    notices: source.notices ?? [],
    text: source
      .text(read)
      .split("\n")
      .map((line) => line.trimEnd())
      .join("\n")
      .trim(),
  }));
  return format(JSON.stringify(entries), { parser: "json" });
}

/** The two generated files, by path. */
export async function renderLicences(
  root = LICENCES_ROOT,
): Promise<ReadonlyMap<string, string>> {
  return new Map([
    [SHARED_LICENCES_FILE, await render(SHARED_LICENCE_SOURCES, root)],
    [ANDROID_LICENCES_FILE, await render(ANDROID_LICENCE_SOURCES, root)],
  ]);
}

async function main(command: string | undefined): Promise<number> {
  if (command !== "render" && command !== "check") {
    process.stderr.write("Usage: third-party-licences.ts <render|check>\n");
    return 2;
  }
  const problems = shippedLicenceProblems();
  for (const [file, content] of await renderLicences()) {
    const target = path.join(LICENCES_ROOT, file);
    if (existsSync(target) && readFileSync(target, "utf8") === content)
      continue;
    if (command === "render") {
      writeFileSync(target, content);
      process.stdout.write(`${file}: written\n`);
    } else problems.push(`${file} is out of date: run it with render`);
  }
  for (const problem of problems) process.stderr.write(`${problem}\n`);
  if (problems.length === 0)
    process.stdout.write("Everything that ships has its licence text.\n");
  return problems.length === 0 ? 0 : 1;
}

if (
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  process.exitCode = await main(process.argv[2]);
