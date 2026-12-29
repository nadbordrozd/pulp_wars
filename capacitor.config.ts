import { readFileSync } from "node:fs";
import type { CapacitorConfig } from "@capacitor/cli";

/**
 * The Android app (bead pulp_wars-ckkt.1, docs/ANDROID.md). The app's id and
 * name are written once, in android/app-identity.json, which the Gradle
 * build reads too.
 */
const identity = JSON.parse(
  readFileSync("android/app-identity.json", "utf8"),
) as { readonly applicationId: string; readonly appName: string };

const config: CapacitorConfig = {
  appId: identity.applicationId,
  appName: identity.appName,
  webDir: "dist-android",
  // The only plugin: the Back button, and going to the background.
  includePlugins: ["@capacitor/app"],
  server: {
    // The page's address inside the app. The player's saves, stars and
    // campaign progress belong to it: changing either loses them all.
    androidScheme: "https",
    hostname: "localhost",
    // What the WebView shows when it is too old for the game's code.
    errorPath: "old-webview.html",
  },
  android: {
    // The page's own background (index.html, src/styles/main.css), so
    // nothing flashes before it is drawn.
    backgroundColor: "#171923",
    // Vite's default target; scripts/build/android-app-plugin.ts.
    minWebViewVersion: 111,
  },
  plugins: {
    SystemBars: {
      // The game is laid out between the system bars and beside a cutout;
      // the bars lie over the app's dark background with light icons.
      insetsHandling: "native",
      style: "DARK",
    },
  },
};

export default config;
