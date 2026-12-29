import { App } from "@capacitor/app";
import type { BootstrappedRuleset7App } from "./v7-bootstrap";

/**
 * The page's side of the Android app (bead pulp_wars-ckkt.1,
 * docs/ANDROID.md): the Back button, and going to the background and back.
 * Only the app's build imports it; the web page has none of it. All the
 * decisions are here and in `Ruleset7DomAppView.back`; the Java side is the
 * stock Capacitor activity.
 */

/** What the shell uses of Capacitor's App plugin. */
export interface AndroidAppPortV7 {
  onBackButton(listener: () => void): void;
  /** `true` when the app is on screen again, `false` when it left it. */
  onActiveChange(listener: (active: boolean) => void): void;
  /** Sends the app to the background, as Android's own Back does. */
  leave(): void;
}

/** What the shell uses of the running game. */
export interface AndroidShellTargetV7 {
  readonly controller: Pick<
    BootstrappedRuleset7App["controller"],
    "flushPersistence"
  >;
  readonly view: Pick<BootstrappedRuleset7App["view"], "back" | "setAppActive">;
}

export interface AndroidShellV7 {
  /** The game is on screen: Back and the background now reach it. */
  attach(app: AndroidShellTargetV7 | { destroy(): void }): void;
}

/** The game, not the notice of an unsupported address. */
function isGame(
  app: AndroidShellTargetV7 | { destroy(): void },
): app is AndroidShellTargetV7 {
  return "view" in app && "controller" in app;
}

function capacitorAppPortV7(): AndroidAppPortV7 {
  // The plugin answers with promises; a refused call changes nothing.
  const ignore = (): undefined => undefined;
  return {
    onBackButton: (listener) =>
      void App.addListener("backButton", listener).catch(ignore),
    onActiveChange: (listener) =>
      void App.addListener("appStateChange", ({ isActive }) =>
        listener(isActive),
      ).catch(ignore),
    leave: () => void App.minimizeApp().catch(ignore),
  };
}

export function startAndroidShellV7(
  port: AndroidAppPortV7 = capacitorAppPortV7(),
  browser: Pick<Window, "history" | "location"> = window,
): AndroidShellV7 {
  // The web page's testing switches are options in its address. The app's
  // address has none, and one that got there somehow is dropped before
  // anything reads it.
  if (browser.location.search !== "" || browser.location.hash !== "")
    browser.history.replaceState(null, "", browser.location.pathname);
  let target: AndroidShellTargetV7 | null = null;
  let active = true;
  port.onBackButton(() => {
    // Nothing is open while the game still loads.
    if (target === null || !target.view.back()) port.leave();
  });
  port.onActiveChange((next) => {
    active = next;
    if (target === null) return;
    // The page's own `visibilitychange` does both as well
    // (v7-bootstrap.ts, game-audio.ts); this is the activity's word for it.
    if (!next) target.controller.flushPersistence();
    target.view.setAppActive(next);
  });
  return {
    attach(next) {
      if (!isGame(next)) return;
      target = next;
      if (!active) next.view.setAppActive(false);
    },
  };
}
