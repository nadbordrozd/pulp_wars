/**
 * Which build this is (bead pulp_wars-ckkt.1, docs/ANDROID.md): the web page
 * of https://nadbordrozd.github.io/pulp_wars/, or the Android app, which
 * carries the same game inside its package and never uses the network.
 *
 * `vite build --mode android` sets both names below (vite.config.ts), so
 * these are constants the bundler folds: whatever stands behind
 * `!ANDROID_APP_V7` is not in the app's files at all, and whatever stands
 * behind `ANDROID_APP_V7` is not in the web page's. Everywhere else (the
 * development server, the tests, the scripts run with tsx) this is the web
 * page. A test of the app's screens mocks this module.
 */
// Also in src/vite-env.d.ts, which the engine's type check does not read.
declare const __PULP_WARS_ANDROID_APP__: boolean | undefined;
declare const __PULP_WARS_ANDROID_VERSION__: string | undefined;

/** True only in the Android app's build. */
export const ANDROID_APP_V7: boolean =
  typeof __PULP_WARS_ANDROID_APP__ === "boolean" && __PULP_WARS_ANDROID_APP__;

/** The app's version name ("1.0.0"); empty on the web page. */
export const ANDROID_APP_VERSION_V7: string =
  typeof __PULP_WARS_ANDROID_VERSION__ === "string"
    ? __PULP_WARS_ANDROID_VERSION__
    : "";
