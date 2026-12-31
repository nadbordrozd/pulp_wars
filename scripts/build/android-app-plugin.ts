import { readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { HtmlTagDescriptor, Plugin } from "vite";
import type * as AndroidSounds from "./android-sounds.ts";

/**
 * The Android app's build of the page (bead pulp_wars-ckkt.1,
 * docs/ANDROID.md): `vite build --mode android` writes the files the app
 * carries in its package. What differs from the web build is here, in
 * vite.config.ts and in src/app/app-build-v7.ts.
 */

export const ANDROID_BUILD_MODE = "android";
/** Its own folder: the web build's `dist` is never touched. */
export const ANDROID_OUT_DIR = "dist-android";
export const ANDROID_IDENTITY_FILE = "android/app-identity.json";
/** Shown instead of the game on a phone whose WebView is too old. */
export const ANDROID_OLD_WEBVIEW_PAGE = "old-webview.html";
/** Pages of public/ that belong to the web site: the app links to them. */
export const WEB_ONLY_PAGES: readonly string[] = ["privacy.html"];
/** The oldest Chrome the bundle is compiled for (Vite's default target). */
export const ANDROID_MIN_WEBVIEW = 111;

/** The app's id, name and version: the one place they are written. */
export interface AndroidIdentity {
  readonly applicationId: string;
  readonly appName: string;
  readonly versionName: string;
  readonly versionCode: number;
}

export function parseAndroidIdentity(source: string): AndroidIdentity {
  const value = JSON.parse(source) as Record<string, unknown>;
  const { applicationId, appName, versionName, versionCode } = value;
  if (
    typeof applicationId !== "string" ||
    !/^[a-z][a-z0-9_]*(?:\.[a-z][a-z0-9_]*)+$/.test(applicationId)
  )
    throw new Error(`${ANDROID_IDENTITY_FILE}: applicationId is not valid`);
  if (typeof appName !== "string" || appName.trim() === "")
    throw new Error(`${ANDROID_IDENTITY_FILE}: appName is missing`);
  if (typeof versionName !== "string" || !/^\d+\.\d+\.\d+$/.test(versionName))
    throw new Error(`${ANDROID_IDENTITY_FILE}: versionName is not x.y.z`);
  if (
    typeof versionCode !== "number" ||
    !Number.isInteger(versionCode) ||
    versionCode < 1 ||
    // Google Play's own limit.
    versionCode > 2_100_000_000
  )
    throw new Error(
      `${ANDROID_IDENTITY_FILE}: versionCode is not a whole number from 1 to 2100000000`,
    );
  return { applicationId, appName, versionName, versionCode };
}

export function readAndroidIdentity(root = process.cwd()): AndroidIdentity {
  return parseAndroidIdentity(
    readFileSync(path.join(root, ANDROID_IDENTITY_FILE), "utf8"),
  );
}

/**
 * What the page may load: its own files and the pictures and sounds it makes
 * itself. The WebView then refuses any other address, whatever the code asks.
 */
export const ANDROID_CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "media-src 'self' data: blob:",
  "connect-src 'self' data: blob:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "frame-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
].join("; ");

/**
 * Names that belong to the web page's network features (docs/ANALYTICS.md,
 * docs/LEADERBOARD.md, docs/MULTIPLAYER.md) or to its testing tools. None
 * may be in the app's files.
 */
export const ANDROID_FORBIDDEN_TEXT: readonly string[] = [
  "googletagmanager",
  "google-analytics",
  "googleapis",
  "firestore",
  "firebase",
  "identitytoolkit",
  "securetoken",
  "gtag",
  "G-3BEWEP1Y27",
  "sendBeacon",
  "serviceWorker.register",
  "__PULP_WARS_APP__",
  "export-debug-with-spoilers",
  "export-safe-log",
  "gallery-sound-picks-copy",
];

/** Addresses the files may name: opened in the browser app, or XML names. */
export const ANDROID_ALLOWED_ADDRESSES: readonly string[] = [
  "http://www.w3.org/",
  // About: "More games by Nadbor", a link the player taps.
  "https://nadbordrozd.github.io/projects/",
  // About: "Privacy policy".
  "https://nadbordrozd.github.io/pulp_wars/privacy.html",
  // Named in the licence texts (src/licences/), as plain words, not links.
  "http://scripts.sil.org/OFL",
  "http://www.apache.org/licenses/",
  "https://github.com/uswds/public-sans",
  "https://ionic.io",
];

const TEXT_FILE = /\.(?:js|mjs|css|html|json|svg)$/;

/** What is wrong with one built file's text; empty when nothing is. */
export function androidTextProblems(file: string, source: string): string[] {
  const lower = source.toLowerCase();
  const problems = ANDROID_FORBIDDEN_TEXT.filter((text) =>
    lower.includes(text.toLowerCase()),
  ).map((text) => `${file} names "${text}"`);
  for (const [address] of source.matchAll(
    /\b(?:https?|wss?):\/\/[\w.-]+[^\s"'`)\\]*/g,
  ))
    if (!ANDROID_ALLOWED_ADDRESSES.some((known) => address.startsWith(known)))
      problems.push(`${file} names the address ${address}`);
  return problems;
}

/** Every problem of the built app: files that must not be there, or text. */
export function androidBundleProblems(outDir: string): string[] {
  const problems: string[] = [];
  const files = readdirSync(outDir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      path.relative(outDir, path.join(entry.parentPath, entry.name)),
    )
    .sort();
  if (!files.includes("index.html")) problems.push("index.html is missing");
  for (const file of files) {
    if (file === "sw.js" || file === "asset-manifest.json")
      problems.push(`${file} belongs to the web page's asset cache`);
    if (WEB_ONLY_PAGES.includes(file))
      problems.push(`${file} belongs to the web site`);
    if (TEXT_FILE.test(file))
      problems.push(
        ...androidTextProblems(
          file,
          readFileSync(path.join(outDir, file), "utf8"),
        ),
      );
  }
  return problems;
}

function oldWebViewPage(appName: string): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${appName}</title>
    <style>
      html { background: #171923; color: #f7fafc; font: 18px/1.5 sans-serif; }
      body { max-width: 30rem; margin: 20vh auto 0; padding: 0 1.5rem; }
    </style>
  </head>
  <body>
    <h1>${appName} needs a newer Android System WebView</h1>
    <p>Open Google Play, update "Android System WebView" (and Chrome), then start the game again. Your saved game stays on this device.</p>
  </body>
</html>
`;
}

export function androidAppPlugin(identity: AndroidIdentity): Plugin {
  let root = process.cwd();
  let outDir = ANDROID_OUT_DIR;
  let written = false;
  return {
    name: "pulp-wars-android-app",
    apply: "build",
    configResolved(config) {
      root = config.root;
      outDir = path.resolve(root, config.build.outDir);
    },
    transformIndexHtml(): HtmlTagDescriptor[] {
      return [
        {
          tag: "meta",
          attrs: {
            "http-equiv": "Content-Security-Policy",
            content: ANDROID_CONTENT_SECURITY_POLICY,
          },
          injectTo: "head-prepend",
        },
      ];
    },
    writeBundle() {
      written = true;
    },
    async closeBundle() {
      // Nothing to check when the build failed: its own error stands.
      if (!written) return;
      writeFileSync(
        path.join(outDir, ANDROID_OLD_WEBVIEW_PAGE),
        oldWebViewPage(identity.appName),
      );
      for (const page of WEB_ONLY_PAGES)
        rmSync(path.join(outDir, page), { force: true });
      const problems = androidBundleProblems(outDir);
      if (problems.length > 0)
        this.error(
          `the Android app must be offline and without testing tools:\n${problems.join("\n")}`,
        );
      // Loaded here, not with vite.config.ts: it reads the game's own code.
      const { runnerImport } = await import("vite");
      const { module: sounds } = await runnerImport<typeof AndroidSounds>(
        path.resolve(root, "scripts/build/android-sounds.ts"),
        { root, logLevel: "error" },
      );
      const leftOut = sounds.leaveOutUnplayedSounds(outDir);
      const silent = sounds.androidSoundProblems(outDir);
      if (silent.length > 0)
        this.error(`the Android app lacks sounds:\n${silent.join("\n")}`);
      this.info(
        `Android app sounds: ${leftOut.kept} kept, ${leftOut.removed} that only the Gallery plays left out (${(leftOut.removedBytes / 1e6).toFixed(1)} MB)`,
      );
      this.info(
        `Android app files: ${identity.appName} ${identity.versionName} (${identity.versionCode}), no network names`,
      );
    },
  };
}
