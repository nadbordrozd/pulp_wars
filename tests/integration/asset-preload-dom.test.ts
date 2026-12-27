// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  assetInventoryV7,
  assetPreloadUrlsV7,
  soundAssetUrlsV7,
} from "../../src/assets/asset-inventory-v7";
import type {
  AssetPreloadProgressV7,
  AssetPreloadResultV7,
  AssetPreloaderV7,
} from "../../src/app/asset-preloader-v7";
import {
  backgroundPreloadUrlsV7,
  bootstrapPreloadedRuleset7App,
  startAssetTiersV7,
  startPreloadUrlsV7,
  startSoundUrlsV7,
} from "../../src/app/v7-preload-boot";
import { FACTION_IDS_V7 } from "../../src/engine/index";
import { factionAssetUrlsV7 } from "../../src/assets/asset-inventory-v7";
import {
  AUDIO_SETTINGS_STORAGE_KEY_V1,
  DEFAULT_AUDIO_SETTINGS_V1,
  GameAudioV1,
  MUSIC_SETTINGS_STORAGE_KEY_V1,
  SOUND_ALL_CLIPS_V1,
  SOUND_DEFAULT_CLIPS_V1,
  SOUND_TITLE_THEME_ID_V1,
  STOCK_SOUND_PICKS_STORAGE_KEY_V1,
  playableSoundV1,
  soundCandidateUrlV1,
  soundCandidateV1,
  soundChoiceSetV1,
} from "../../src/audio/index";
import type {
  BoardHostCallbacksV7,
  BoardHostModelV7,
  BoardHostV7,
} from "../../src/render/canvas/board-host-v7";
import {
  lazyRasterLoadsV7,
  resetPreloadedRastersV7,
  storePreloadedRasterV7,
} from "../../src/render/canvas/preloaded-rasters-v7";
import type { ChibiRasterEnvironmentV7 } from "../../src/render/canvas/chibi-art-resolver-v7";
import { mountLoadingScreenV7 } from "../../src/render/dom/loading-screen-v7";
import { TitleSceneViewV7 } from "../../src/render/dom/title-scene-view-v7";
import { titleSceneAssetUrlsV7 } from "../../src/render/title-scene-v7";
import { DEV_MODE_STORAGE_KEY_V7 } from "../../src/campaign/dev-mode-v7";

/**
 * The start of the game behind the asset preloader (bead pulp_wars-2yc.6):
 * nothing of the app (front screen or match) is in the document before the
 * preload resolves, the loading screen is the title scene with a progress
 * bar over it (bead pulp_wars-502h), and a failed preload still starts the
 * game.
 */
class Host implements BoardHostV7 {
  model: BoardHostModelV7 | null = null;
  callbacks: BoardHostCallbacksV7 | null = null;
  mount(container: HTMLElement, callbacks: BoardHostCallbacksV7): void {
    this.callbacks = callbacks;
    const canvas = container.ownerDocument.createElement("canvas");
    canvas.className = "board-canvas-v7";
    container.replaceChildren(canvas);
  }
  update(model: BoardHostModelV7): void {
    this.model = model;
  }
  activate(): void {}
  resetInspectionCycle(): void {}
  zoom(): void {}
  focus(): void {}
  async presentBoundary(): Promise<void> {}
  finishPresentations(): void {}
  destroy(): void {}
}

/** A preloader whose preloads the test settles by hand. */
function manualPreloader(covered = false) {
  const requests: {
    readonly urls: readonly string[];
    readonly onProgress:
      ((progress: AssetPreloadProgressV7) => void) | undefined;
    /** Files asked to load alone first (the loading screen's scene). */
    readonly front: number;
    /** Asked for by something on screen: ahead of the background. */
    readonly urgent: boolean;
    readonly resolve: (result: AssetPreloadResultV7) => void;
    readonly reject: (error: Error) => void;
  }[] = [];
  const loaded = new Set<string>();
  const preloader: AssetPreloaderV7 = {
    covers: (urls) => covered || urls.every((url) => loaded.has(url)),
    preload: (urls, onProgress, options) =>
      new Promise((resolve, reject) => {
        requests.push({
          urls,
          onProgress,
          front: options?.front ?? 0,
          urgent: options?.urgent === true,
          resolve: (result) => {
            for (const url of urls) loaded.add(url);
            resolve(result);
          },
          reject,
        });
      }),
  };
  return { preloader, requests };
}

const result = (total: number): AssetPreloadResultV7 => ({
  total,
  loaded: total,
  failed: [],
  unfinished: 0,
});

/** One turn of the event loop; on a fake clock, without moving the clock. */
async function tick(): Promise<void> {
  if (vi.isFakeTimers()) await vi.advanceTimersByTimeAsync(0);
  else await new Promise((resolve) => setTimeout(resolve, 0));
}

async function flush(): Promise<void> {
  for (let index = 0; index < 5; index += 1) await tick();
}

async function waitUntil(predicate: () => boolean): Promise<void> {
  for (let index = 0; index < 200; index += 1) {
    if (predicate()) return;
    await tick();
  }
  throw new Error("Condition not reached");
}

const query = (selector: string): HTMLElement | null =>
  document.querySelector<HTMLElement>(selector);

function appShown(): boolean {
  return (
    query(".v7-front-screen") !== null ||
    query("[data-v7-setup]") !== null ||
    query("canvas") !== null ||
    query('[data-action="launch"]') !== null
  );
}

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  window.localStorage.clear();
  resetPreloadedRastersV7();
});
afterEach(() => resetPreloadedRastersV7());

describe("Ruleset 7 start behind the asset preloader", () => {
  it("shows only the loading screen until the preload resolves, then the game; the match draws after it", async () => {
    const { preloader, requests } = manualPreloader();
    const host = new Host();
    // The loading screen is silent: no AudioContext exists while the art
    // loads. Once the game is up one is opened without a gesture (bead
    // pulp_wars-2yc.107); it plays only if the browser allows it.
    let audioContexts = 0;
    Reflect.set(window, "AudioContext", function AudioContext() {
      audioContexts += 1;
    });
    const starting = bootstrapPreloadedRuleset7App(document, {
      preloader,
      loadingScreenDelayMs: 0,
      storage: null,
      boardHost: host,
      randomSeed: () => 7,
      randomDraw: () => 0,
      // The sound files arrive at once (the bar counts them too).
      fetchSound: () => Promise.resolve(),
    });
    await flush();
    expect(audioContexts).toBe(0);
    // Only the FRONT tier of the live look is asked for before the title
    // (pulp_wars-2yc.42): the loading screen's scene first, then the
    // shared art, each file once. No faction's own art yet.
    expect(requests).toHaveLength(1);
    expect(requests[0]?.urls).toEqual(startPreloadUrlsV7("LIVE"));
    expect(requests[0]?.urls).toEqual(startAssetTiersV7("LIVE").front);
    expect(requests[0]?.urls.length).toBeLessThan(
      assetInventoryV7("LIVE").length / 2,
    );
    const scene = titleSceneAssetUrlsV7();
    expect(requests[0]?.urls.slice(0, scene.length)).toEqual(scene);
    // The scene's files load alone before the rest (pulp_wars-2yc.11).
    expect(requests[0]?.front).toBe(scene.length);
    expect(new Set(scene).size).toBe(scene.length);
    const background = backgroundPreloadUrlsV7("LIVE");
    expect(background.length).toBeGreaterThan(300);
    for (const url of background) expect(requests[0]?.urls).not.toContain(url);

    // The labelled bar on its plate over the backdrop, and nothing of the
    // app; the scene waits for its rasters.
    const loading = query("[data-v7-loading]");
    expect(loading).not.toBeNull();
    expect(loading?.dataset.scene).toBe("waiting");
    expect(loading?.querySelector(".v7-title-scene")).toBeNull();
    expect(loading?.querySelector("svg[aria-hidden='true']")).not.toBeNull();
    const bar = query('[role="progressbar"]');
    const labelId = bar?.getAttribute("aria-labelledby");
    expect(labelId).toBeTruthy();
    expect(document.getElementById(labelId ?? "")?.textContent).toBe("Loading");
    expect(bar?.getAttribute("aria-valuenow")).toBe("0");
    expect(appShown()).toBe(false);
    expect(host.model).toBeNull();

    // The bar counts the start's sound files (the title theme and one clip
    // a sound) beside the art; they are asked for once the scene is in.
    const sounds = 1 + soundAssetUrlsV7().length;
    const half = String(Math.floor((335 / (670 + sounds)) * 100));
    requests[0]?.onProgress?.({ settled: 335, total: 670 });
    expect(bar?.getAttribute("aria-valuenow")).toBe(half);
    expect(bar?.querySelector<HTMLElement>("span")?.style.width).toBe(
      `${half}%`,
    );
    // The bar never runs backwards.
    requests[0]?.onProgress?.({ settled: 100, total: 670 });
    expect(bar?.getAttribute("aria-valuenow")).toBe(half);
    await flush();
    expect(appShown()).toBe(false);

    requests[0]?.resolve(result(670));
    const app = await starting;
    expect(query("[data-v7-loading]")).toBeNull();
    expect(query("[data-v7-setup]")).not.toBeNull();
    expect(app.preload).toMatchObject({
      look: "LIVE",
      total: 670,
      loaded: 670,
    });
    expect(app.lazyAssetLoads()).toEqual(lazyRasterLoadsV7());
    expect(audioContexts).toBe(1);
    Reflect.deleteProperty(window, "AudioContext");

    // With the title up, the factions' art loads in the background: every
    // file the title did not wait for, behind nothing urgent.
    await waitUntil(() => requests.length === 2);
    expect(requests[1]?.urls).toEqual(background);
    expect(requests[1]?.urgent).toBe(false);
    expect(app.assetsSettled()).toBe(false);
    requests[1]?.resolve(result(background.length));
    await app.background;
    expect(app.assetsSettled()).toBe(true);

    // The match is drawn by the app mounted after the preload; its
    // factions' art is in, so it is drawn at once.
    expect(host.model).toBeNull();
    query('[data-action="launch"]')?.click();
    await waitUntil(() => app.controller.snapshot().phase === "ACTIVE");
    await waitUntil(() => host.model !== null);
    expect(host.model?.visualDirection).toBeDefined();
    expect(query("canvas.board-canvas-v7")).not.toBeNull();
    expect(requests).toHaveLength(2);
    expect(query("[data-v7-art-wait]")).toBeNull();
    app.destroy();
  });

  it("does not flash the loading screen when the art is already cached", async () => {
    const { preloader, requests } = manualPreloader();
    const starting = bootstrapPreloadedRuleset7App(document, {
      preloader,
      storage: null,
      boardHost: new Host(),
    });
    await flush();
    expect(query("[data-v7-loading]")).toBeNull();
    expect(appShown()).toBe(false);
    requests[0]?.resolve(result(670));
    const app = await starting;
    expect(query("[data-v7-loading]")).toBeNull();
    expect(query("[data-v7-setup]")).not.toBeNull();
    // The delayed loading screen never replaces the mounted game.
    await new Promise((resolve) => setTimeout(resolve, 200));
    expect(query("[data-v7-loading]")).toBeNull();
    expect(query("[data-v7-setup]")).not.toBeNull();
    app.destroy();
  });

  it("starts the game when the preload fails", async () => {
    const { preloader, requests } = manualPreloader();
    const starting = bootstrapPreloadedRuleset7App(document, {
      preloader,
      loadingScreenDelayMs: 0,
      storage: null,
      boardHost: new Host(),
    });
    await flush();
    requests[0]?.reject(new Error("offline"));
    const app = await starting;
    expect(query("[data-v7-loading]")).toBeNull();
    expect(query("[data-v7-setup]")).not.toBeNull();
    expect(app.preload).toMatchObject({ total: 0, loaded: 0 });
    app.destroy();
  });

  it("shows the scene once the preloader holds its rasters, with the stored motion, also for a browser that had opted out to the legacy art", async () => {
    window.localStorage.setItem(
      "pulpWars.settings.v1",
      JSON.stringify({
        format: "pulp-wars-settings",
        version: 1,
        settings: {
          uiScale: 1,
          motion: "REDUCED",
          animationSpeed: "NORMAL",
          highContrast: false,
        },
      }),
    );
    const { preloader, requests } = manualPreloader();
    const held = new Set<string>();
    const covering: AssetPreloaderV7 = {
      covers: (urls) => urls.every((url) => held.has(url)),
      preload: (urls, onProgress) => preloader.preload(urls, onProgress),
    };
    const starting = bootstrapPreloadedRuleset7App(document, {
      preloader: covering,
      loadingScreenDelayMs: 0,
      storage: null,
      boardHost: new Host(),
    });
    await flush();
    const loading = query("[data-v7-loading]");
    expect(query(".v7-app-shell")?.dataset.motion).toBe("reduced");
    expect(loading?.dataset.scene).toBe("waiting");
    const scene = titleSceneAssetUrlsV7();
    // All but one of the scene's files: still the plain backdrop.
    for (const url of scene.slice(1)) held.add(url);
    requests[0]?.onProgress?.({ settled: scene.length - 1, total: 900 });
    expect(loading?.querySelector(".v7-title-scene")).toBeNull();
    held.add(scene[0] ?? "");
    requests[0]?.onProgress?.({ settled: scene.length, total: 900 });
    expect(loading?.dataset.scene).toBe("ready");
    expect(loading?.querySelector(".v7-title-scene")).not.toBeNull();
    requests[0]?.resolve(result(900));
    const app = await starting;
    expect(query("[data-v7-loading]")).toBeNull();
    app.destroy();

    // The retired opt-out (bead pulp_wars-67q.13): a stored LEGACY choice
    // and `?art=legacy` get the default start, scene and all, and the stale
    // choice is cleared.
    document.body.innerHTML = '<div id="app"></div>';
    window.localStorage.setItem("pulpWars.ruleset7.artSet.v1", "LEGACY");
    window.history.replaceState(null, "", "/?art=legacy");
    const stale = manualPreloader();
    const second = bootstrapPreloadedRuleset7App(document, {
      preloader: stale.preloader,
      loadingScreenDelayMs: 0,
      storage: null,
      boardHost: new Host(),
    });
    await flush();
    expect(query("[data-v7-loading]")?.dataset.scene).toBe("waiting");
    expect(stale.requests[0]?.urls).toEqual(startPreloadUrlsV7("LIVE"));
    expect(
      stale.requests[0]?.urls.some((url) => url.includes("assets/pixellab/")),
    ).toBe(false);
    expect(
      window.localStorage.getItem("pulpWars.ruleset7.artSet.v1"),
    ).toBeNull();
    stale.requests[0]?.resolve(result(1));
    const staleApp = await second;
    expect(staleApp.preload.look).toBe("LIVE");
    staleApp.destroy();
    window.history.replaceState(null, "", "/");
  });

  it("preloads the look in use: the live look, or the classic look when it is stored", async () => {
    const live = manualPreloader();
    const first = bootstrapPreloadedRuleset7App(document, {
      preloader: live.preloader,
      storage: null,
      boardHost: new Host(),
    });
    await flush();
    expect(live.requests[0]?.urls).toEqual(startPreloadUrlsV7("LIVE"));
    live.requests[0]?.resolve(result(1));
    (await first).destroy();

    document.body.innerHTML = '<div id="app"></div>';
    window.localStorage.setItem(
      "pulpWars.ruleset7.boardClassicLook.v1",
      '{"classic":true}',
    );
    const classic = manualPreloader();
    const second = bootstrapPreloadedRuleset7App(document, {
      preloader: classic.preloader,
      storage: null,
      boardHost: new Host(),
    });
    await flush();
    // The classic look's FRONT tier after the scene, which its title
    // screen draws with the direction's art; its factions' art after the
    // title. Together: the scene and the classic look's inventory.
    expect(classic.requests[0]?.urls).toEqual(startPreloadUrlsV7("CLASSIC"));
    classic.requests[0]?.resolve(result(1));
    const classicApp = await second;
    await waitUntil(() => classic.requests.length === 2);
    expect(classic.requests[1]?.urls).toEqual(
      backgroundPreloadUrlsV7("CLASSIC"),
    );
    expect(
      new Set([
        ...(classic.requests[0]?.urls ?? []),
        ...(classic.requests[1]?.urls ?? []),
      ]),
    ).toEqual(
      new Set([...titleSceneAssetUrlsV7(), ...assetPreloadUrlsV7("CLASSIC")]),
    );
    classicApp.destroy();
  });

  it("preloads the other look before the Classic look option switches to it", async () => {
    window.localStorage.setItem(
      "pulpWars.ruleset7.boardClassicLook.v1",
      '{"classic":true}',
    );
    const { preloader, requests } = manualPreloader();
    const host = new Host();
    const starting = bootstrapPreloadedRuleset7App(document, {
      preloader,
      storage: null,
      boardHost: host,
      randomSeed: () => 7,
      randomDraw: () => 0,
    });
    await flush();
    requests[0]?.resolve(result(1));
    const app = await starting;
    // The classic look's factions are in before the match is launched.
    await waitUntil(() => requests.length === 2);
    requests[1]?.resolve(result(1));
    await app.background;
    query('[data-action="launch"]')?.click();
    await waitUntil(() => app.controller.snapshot().phase === "ACTIVE");
    await waitUntil(() => host.model !== null);
    expect(host.model !== null && "visualDirection" in host.model).toBe(false);

    if (query('[data-action="settings"]') === null)
      query('[data-action="compact-menu"]')?.click();
    query('[data-action="settings"]')?.click();
    const toggle = document.querySelector<HTMLInputElement>("#v7-classic-look");
    expect(toggle?.checked).toBe(true);
    toggle?.click();
    // The live look's own art is not loaded yet: the board keeps the
    // classic look until it is. The whole look, every faction, and ahead
    // of anything the background still has queued.
    expect(requests).toHaveLength(3);
    expect(requests[2]?.urls).toEqual(assetPreloadUrlsV7("LIVE"));
    expect(requests[2]?.urgent).toBe(true);
    await flush();
    expect(host.model !== null && "visualDirection" in host.model).toBe(false);
    requests[2]?.resolve(result(1));
    await waitUntil(
      () => host.model !== null && "visualDirection" in host.model,
    );
    expect(
      document.querySelector<HTMLInputElement>("#v7-classic-look")?.checked,
    ).toBe(false);

    // Back to the classic look: it was loaded at the start, no wait.
    document.querySelector<HTMLInputElement>("#v7-classic-look")?.click();
    expect(requests).toHaveLength(3);
    expect(host.model !== null && "visualDirection" in host.model).toBe(false);
    app.destroy();
  });

  it("loads the classic look's own rasters when a page started in the live look switches to it", async () => {
    const { preloader, requests } = manualPreloader();
    const host = new Host();
    const starting = bootstrapPreloadedRuleset7App(document, {
      preloader,
      storage: null,
      boardHost: host,
      randomSeed: () => 7,
      randomDraw: () => 0,
    });
    await flush();
    requests[0]?.resolve(result(1));
    const app = await starting;
    await waitUntil(() => requests.length === 2);
    requests[1]?.resolve(result(1));
    await app.background;
    query('[data-action="launch"]')?.click();
    await waitUntil(() => host.model !== null);
    expect(host.model !== null && "visualDirection" in host.model).toBe(true);

    if (query('[data-action="settings"]') === null)
      query('[data-action="compact-menu"]')?.click();
    query('[data-action="settings"]')?.click();
    document.querySelector<HTMLInputElement>("#v7-classic-look")?.click();
    // The live look did not preload the default rasters it never draws
    // (pulp_wars-2yc.42): the board keeps the live look until they are in.
    expect(requests).toHaveLength(3);
    expect(requests[2]?.urls).toEqual(assetPreloadUrlsV7("CLASSIC"));
    const loaded = new Set([
      ...(requests[0]?.urls ?? []),
      ...(requests[1]?.urls ?? []),
    ]);
    const missing = (requests[2]?.urls ?? []).filter((url) => !loaded.has(url));
    expect(missing.length).toBeGreaterThan(80);
    expect(missing.length).toBeLessThan(200);
    await flush();
    expect(host.model !== null && "visualDirection" in host.model).toBe(true);
    requests[2]?.resolve(result(missing.length));
    await waitUntil(
      () => host.model !== null && !("visualDirection" in host.model),
    );
    // The board of the classic look needs no wait of its own: its
    // factions came with the look.
    expect(requests).toHaveLength(3);
    expect(query("[data-v7-art-wait]")).toBeNull();
    app.destroy();
  });
});

/**
 * A board waits for its factions' art (bead pulp_wars-2yc.42): the title
 * no longer does, so a match or the Gallery opened before the background
 * has finished is held behind the loading plate, and is drawn whole.
 */
describe("Ruleset 7 board entry and the factions' art", () => {
  const bar = (): HTMLElement | null =>
    query("[data-v7-art-wait] [role='progressbar']");

  it("holds a new game's board until its factions are in, behind the plate, and plays no turn meanwhile", async () => {
    const { preloader, requests } = manualPreloader();
    const host = new Host();
    const starting = bootstrapPreloadedRuleset7App(document, {
      preloader,
      loadingScreenDelayMs: 0,
      storage: null,
      boardHost: host,
      randomSeed: () => 7,
      randomDraw: () => 0,
    });
    await flush();
    requests[0]?.resolve(result(1));
    const app = await starting;
    await waitUntil(() => requests.length === 2);
    // The background is still loading. A new game, Humans against the
    // Undead by default:
    query('[data-action="new-game"]')?.click();
    query('[data-action="launch"]')?.click();
    await waitUntil(() => app.controller.snapshot().phase === "ACTIVE");
    await waitUntil(() => requests.length === 3);
    const setup = query("[data-v7-setup]");
    expect(setup).not.toBeNull();
    const factions =
      app.controller.snapshot().view?.players.map((player) => player.faction) ??
      [];
    expect(factions).toEqual(["ORIGINAL", "UNDEAD"]);
    // Exactly those factions' tiers, ahead of the background's queue.
    const tiers = startAssetTiersV7("LIVE");
    expect(requests[2]?.urls).toEqual(tiers.factions.UNDEAD);
    expect(requests[2]?.urls).toEqual(factionAssetUrlsV7(tiers, factions));
    expect(requests[2]?.urgent).toBe(true);
    // No board: the screen that asked stays where it was, out of reach.
    expect(host.model).toBeNull();
    expect(query("canvas.board-canvas-v7")).toBeNull();
    expect(query("[data-v7-setup]")).toBe(setup);
    expect(setup?.closest("[inert]")).not.toBeNull();
    // A wait this short shows no plate yet; a longer one does.
    expect(query("[data-v7-art-wait]")).toBeNull();
    await waitUntil(() => query("[data-v7-art-wait]") !== null);
    expect(query("[data-v7-art-wait]")?.closest("[inert]")).toBeNull();
    expect(
      query("[data-v7-art-wait]")?.closest(".v7-app-shell"),
    ).not.toBeNull();
    expect(query("[data-v7-setup]")).toBe(setup);
    const label = bar()?.getAttribute("aria-labelledby") ?? "";
    expect(document.getElementById(label)?.textContent).toBe("Loading");
    expect(bar()?.getAttribute("aria-valuenow")).toBe("0");
    requests[2]?.onProgress?.({ settled: 18, total: 72 });
    expect(bar()?.getAttribute("aria-valuenow")).toBe("25");
    // Keys do nothing behind the plate, and a redraw keeps the hold.
    document.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );
    await flush();
    expect(requests).toHaveLength(3);
    expect(host.model).toBeNull();
    expect(app.controller.snapshot().view?.commandIndex).toBe(0);

    requests[2]?.resolve(result(72));
    await waitUntil(() => host.model !== null);
    expect(query("[data-v7-art-wait]")).toBeNull();
    expect(query("[inert]")).toBeNull();
    expect(query("canvas.board-canvas-v7")).not.toBeNull();
    expect(host.model?.visualDirection).toBeDefined();
    app.destroy();
  });

  it("draws the screens before a match from the FRONT tier alone, and a match from its factions' tiers", async () => {
    // A preloader that fills the page's store, as the browser's does.
    const { preloader, requests } = manualPreloader();
    const settle = (index: number): void => {
      const request = requests[index];
      if (request === undefined) throw new Error(`No preload ${index}`);
      for (const url of request.urls)
        storePreloadedRasterV7(url, document.createElement("img"));
      request.resolve(result(request.urls.length));
    };
    const host = new Host();
    const starting = bootstrapPreloadedRuleset7App(document, {
      preloader,
      loadingScreenDelayMs: 0,
      storage: null,
      boardHost: host,
      randomSeed: () => 7,
      randomDraw: () => 0,
    });
    await flush();
    settle(0);
    const app = await starting;
    await waitUntil(() => requests.length === 2);
    // No faction's own art is in. The menu, the new-game screen with its
    // tribe picker and seats, the campaign and the settings ask for none.
    for (const page of ["new-game", "campaign", "front-settings"]) {
      query(`[data-action="${page}"]`)?.click();
      await flush();
      expect(
        query(".v7-faction-emblem img") ?? query(".v7-front-page"),
      ).not.toBeNull();
      query('[data-action="front-back"]')?.click();
      await flush();
    }
    expect(app.lazyAssetLoads()).toEqual([]);
    // A match against the Undead: with their tier in, its interface (the
    // HUD, the docks, the leaderboard) asks for nothing more.
    query('[data-action="new-game"]')?.click();
    query('[data-action="launch"]')?.click();
    await waitUntil(() => requests.length === 3);
    settle(2);
    await waitUntil(() => host.model !== null);
    await flush();
    expect(app.lazyAssetLoads()).toEqual([]);
    app.destroy();
  });

  it("opens the Gallery when every faction's art is in", async () => {
    // The Gallery is listed in developer mode only (pulp_wars-5xki).
    window.localStorage.setItem(DEV_MODE_STORAGE_KEY_V7, "1");
    const { preloader, requests } = manualPreloader();
    const starting = bootstrapPreloadedRuleset7App(document, {
      preloader,
      loadingScreenDelayMs: 0,
      storage: null,
      boardHost: new Host(),
      galleryDemoHost: () => new Host(),
      randomSeed: () => 7,
      randomDraw: () => 0,
    });
    await flush();
    requests[0]?.resolve(result(1));
    const app = await starting;
    await waitUntil(() => requests.length === 2);
    query('[data-action="gallery"]')?.click();
    await waitUntil(() => requests.length === 3);
    expect(requests[2]?.urls).toEqual(
      factionAssetUrlsV7(startAssetTiersV7("LIVE"), FACTION_IDS_V7),
    );
    expect(new Set(requests[2]?.urls)).toEqual(
      new Set(backgroundPreloadUrlsV7("LIVE")),
    );
    expect(requests[2]?.urgent).toBe(true);
    expect(query('[data-phase="gallery"]')).toBeNull();
    expect(query(".v7-main-menu")?.closest("[inert]")).not.toBeNull();
    // A second click while it waits asks for nothing more.
    query('[data-action="gallery"]')?.click();
    expect(requests).toHaveLength(3);
    requests[2]?.resolve(result(1));
    await waitUntil(() => query('[data-phase="gallery"]') !== null);
    expect(query("[data-v7-art-wait]")).toBeNull();
    app.destroy();
  });

  it("does not wait when the art is loaded", async () => {
    // Everything in the store (a return visit): no request, no plate.
    const warm = manualPreloader(true);
    const host = new Host();
    const first = bootstrapPreloadedRuleset7App(document, {
      preloader: warm.preloader,
      loadingScreenDelayMs: 0,
      storage: null,
      boardHost: host,
      randomSeed: () => 7,
      randomDraw: () => 0,
    });
    await flush();
    warm.requests[0]?.resolve(result(0));
    const app = await first;
    await app.background;
    expect(warm.requests).toHaveLength(1);
    query('[data-action="launch"]')?.click();
    await waitUntil(() => host.model !== null);
    expect(warm.requests).toHaveLength(1);
    expect(query("[data-v7-art-wait]")).toBeNull();
    app.destroy();
  });

  it("holds a resumed game's board the same way", async () => {
    // A first visit leaves a saved game against the Undead.
    const warm = manualPreloader(true);
    const first = bootstrapPreloadedRuleset7App(document, {
      preloader: warm.preloader,
      loadingScreenDelayMs: 0,
      storage: window.localStorage,
      boardHost: new Host(),
      randomSeed: () => 7,
      randomDraw: () => 0,
    });
    await flush();
    warm.requests[0]?.resolve(result(0));
    const before = await first;
    query('[data-action="launch"]')?.click();
    await waitUntil(() => before.controller.snapshot().phase === "ACTIVE");
    before.destroy();

    // The next visit: the title is up, the factions' art is not in yet.
    document.body.innerHTML = '<div id="app"></div>';
    const { preloader, requests } = manualPreloader();
    const host = new Host();
    const starting = bootstrapPreloadedRuleset7App(document, {
      preloader,
      loadingScreenDelayMs: 0,
      storage: window.localStorage,
      boardHost: host,
      randomSeed: () => 7,
      randomDraw: () => 0,
    });
    await flush();
    requests[0]?.resolve(result(1));
    const app = await starting;
    expect(app.controller.snapshot().phase).toBe("RESUMABLE");
    await waitUntil(() => requests.length === 2);
    query('[data-action="resume"]')?.click();
    await waitUntil(() => requests.length === 3);
    expect(requests[2]?.urls).toEqual(
      startAssetTiersV7("LIVE").factions.UNDEAD,
    );
    expect(requests[2]?.urgent).toBe(true);
    await flush();
    expect(app.controller.snapshot().phase).toBe("ACTIVE");
    expect(host.model).toBeNull();
    expect(query(".v7-main-menu")?.closest("[inert]")).not.toBeNull();
    requests[2]?.resolve(result(1));
    await waitUntil(() => host.model !== null);
    expect(query("[inert]")).toBeNull();
    app.destroy();
  });

  it("draws the board all the same when the wait fails", async () => {
    const { preloader, requests } = manualPreloader();
    const host = new Host();
    const starting = bootstrapPreloadedRuleset7App(document, {
      preloader,
      loadingScreenDelayMs: 0,
      storage: null,
      boardHost: host,
      randomSeed: () => 7,
      randomDraw: () => 0,
    });
    await flush();
    requests[0]?.resolve(result(1));
    const app = await starting;
    await waitUntil(() => requests.length === 2);
    query('[data-action="launch"]')?.click();
    await waitUntil(() => requests.length === 3);
    expect(host.model).toBeNull();
    requests[2]?.reject(new Error("offline"));
    await waitUntil(() => host.model !== null);
    expect(query("[data-v7-art-wait]")).toBeNull();
    app.destroy();
  });
});

describe("loading screen", () => {
  const environment: ChibiRasterEnvironmentV7 = {
    loadImage: (_url, settle) => {
      settle(true);
      return {} as CanvasImageSource;
    },
    readPixels: () => null,
    createSurface: () => null,
  };

  it("is a labelled progress bar on a plate and leaves the root empty when it goes", () => {
    const root = query("#app");
    if (root === null) throw new Error("#app missing");
    const screen = mountLoadingScreenV7(document, root);
    expect(root.querySelectorAll("svg")).toHaveLength(1);
    expect(root.querySelectorAll('[role="progressbar"]')).toHaveLength(1);
    expect(query(".v7-loading-plate [role='progressbar']")).not.toBeNull();
    // Without a scene the plain backdrop stays.
    expect(query("[data-v7-loading]")?.dataset.scene).toBe("none");
    expect(query(".v7-loading-label")?.textContent).toBe("Loading");
    // The percentage repeats the bar's value and is hidden from it.
    const percent = query(".v7-loading-percent");
    expect(percent?.getAttribute("aria-hidden")).toBe("true");
    expect(percent?.textContent).toBe("0%");
    screen.update({ settled: 21, total: 50 });
    expect(percent?.textContent).toBe("42%");
    screen.update({ settled: 0, total: 0 });
    expect(
      root.querySelector('[role="progressbar"]')?.getAttribute("aria-valuenow"),
    ).toBe("100");
    expect(percent?.textContent).toBe("100%");
    screen.destroy();
    expect(root.childElementCount).toBe(0);
  });

  it("shows the title scene whole once its rasters are in, never before", () => {
    const root = query("#app");
    if (root === null) throw new Error("#app missing");
    let ready = false;
    let asked = 0;
    const screen = mountLoadingScreenV7(document, root, {
      motion: "REDUCED",
      scene: {
        environment,
        ready: () => {
          asked += 1;
          return ready;
        },
      },
    });
    const main = query("[data-v7-loading]");
    expect(main?.dataset.scene).toBe("waiting");
    expect(query(".v7-title-scene")).toBeNull();
    expect(query(".v7-app-shell")?.dataset.motion).toBe("reduced");
    screen.update({ settled: 5, total: 900 });
    expect(query(".v7-title-scene")).toBeNull();
    ready = true;
    screen.update({ settled: 90, total: 900 });
    expect(main?.dataset.scene).toBe("ready");
    const scene = query(".v7-title-scene");
    // Behind the plate, hidden from assistive technology.
    expect(main?.firstElementChild).toBe(scene);
    expect(scene?.getAttribute("aria-hidden")).toBe("true");
    // Asked no more once it is shown.
    const before = asked;
    screen.update({ settled: 500, total: 900 });
    expect(asked).toBe(before);
    expect(root.querySelectorAll(".v7-title-scene")).toHaveLength(1);
    screen.destroy();
    expect(root.childElementCount).toBe(0);
  });

  it("asks for no frame under reduced motion, and for one with full motion", () => {
    const frames = vi.spyOn(window, "requestAnimationFrame");
    for (const motion of ["REDUCED", "FULL"] as const) {
      frames.mockClear();
      const view = new TitleSceneViewV7(document, { environment, motion });
      document.body.append(view.root);
      view.start();
      expect(frames.mock.calls.length > 0, motion).toBe(motion === "FULL");
      view.destroy();
    }
    frames.mockRestore();
  });

  it("starts with the scene when it is already in", () => {
    const root = query("#app");
    if (root === null) throw new Error("#app missing");
    const screen = mountLoadingScreenV7(document, root, {
      scene: { environment, ready: () => true },
    });
    expect(query("[data-v7-loading]")?.dataset.scene).toBe("ready");
    expect(query(".v7-app-shell")?.dataset.motion).toBe("full");
    screen.destroy();
  });
});

/**
 * The sound of the start (bead pulp_wars-2yc.107, docs/ui/SOUND.md "How a
 * clip is played"): the title theme and one clip a sound load with the art
 * behind the loading screen, once its scene is in, counted in its bar. The
 * screen waits for them no longer than the hold; a sound file never keeps
 * the game from starting. Before it (beads pulp_wars-2yc.20 and .42) the
 * clips were asked for only once the app was mounted and the theme only
 * when the first gesture wanted it, so the music started late.
 */
describe("Ruleset 7 start and its sound", () => {
  const titleTheme = (): string => {
    const source = playableSoundV1(SOUND_TITLE_THEME_ID_V1)?.source;
    if (source?.kind !== "FILE") throw new Error("no title theme file");
    return source.url;
  };

  /** A preloader whose scene the test lets in by hand. */
  function scenePreloader() {
    const manual = manualPreloader();
    const scene = new Set(titleSceneAssetUrlsV7());
    let sceneIn = false;
    const preloader: AssetPreloaderV7 = {
      ...manual.preloader,
      covers: (urls) =>
        (sceneIn && urls.every((url) => scene.has(url))) ||
        manual.preloader.covers(urls),
    };
    return {
      preloader,
      requests: manual.requests,
      letSceneIn: () => {
        sceneIn = true;
      },
    };
  }

  /** Sound fetches the test settles by hand. */
  function manualSound() {
    const asked: string[] = [];
    const settle = new Map<string, (ok: boolean) => void>();
    return {
      asked,
      fetchSound: (url: string) =>
        new Promise<void>((resolve, reject) => {
          asked.push(url);
          settle.set(url, (ok) =>
            ok ? resolve() : reject(new Error("offline")),
          );
        }),
      settle: (url: string, ok = true) => settle.get(url)?.(ok),
      settleAll: () => {
        for (const done of settle.values()) done(true);
      },
    };
  }

  const startOptions = {
    loadingScreenDelayMs: 0,
    storage: null,
    get boardHost() {
      return new Host();
    },
    randomSeed: () => 7,
    randomDraw: () => 0,
  };

  it("loads the title theme and the clips once the scene is in, counts them in the bar, and starts the game when they are in", async () => {
    const { preloader, requests, letSceneIn } = scenePreloader();
    const sound = manualSound();
    const start = vi.spyOn(GameAudioV1.prototype, "startWhenAllowed");
    const starting = bootstrapPreloadedRuleset7App(document, {
      ...startOptions,
      preloader,
      fetchSound: sound.fetchSound,
    });
    await flush();
    // The scene's art has the link first: no sound file is asked for yet.
    expect(sound.asked).toEqual([]);
    const clips = soundAssetUrlsV7();
    const files = [titleTheme(), ...clips];
    const bar = query('[role="progressbar"]');
    requests[0]?.onProgress?.({ settled: 0, total: 100 });
    expect(sound.asked).toEqual([]);
    // The scene is in: the theme first, then one clip a sound, all at once.
    letSceneIn();
    requests[0]?.onProgress?.({ settled: 50, total: 100 });
    expect(sound.asked).toEqual(files);
    // One bar for the art and the sound.
    const total = 100 + files.length;
    expect(bar?.getAttribute("aria-valuenow")).toBe(
      String(Math.floor((50 / total) * 100)),
    );
    sound.settle(titleTheme());
    await flush();
    expect(bar?.getAttribute("aria-valuenow")).toBe(
      String(Math.floor((51 / total) * 100)),
    );
    // The art is in; the screen waits for the sound.
    requests[0]?.resolve(result(100));
    await flush();
    // (The loading screen draws its scene by now, so its canvas is there.)
    expect(query("[data-v7-setup]")).toBeNull();
    expect(query("[data-v7-loading]")).not.toBeNull();
    // A file that fails counts as done: the synthesised sound plays.
    sound.settle(clips[0] ?? "", false);
    sound.settleAll();
    const app = await starting;
    expect(appShown()).toBe(true);
    expect(query("[data-v7-loading]")).toBeNull();
    // Each file was asked for once, and the music is started right away.
    expect(sound.asked).toEqual(files);
    expect(start).toHaveBeenCalledTimes(1);
    start.mockRestore();
    app.destroy();
  });

  it("starts the game without the sound once the hold is over", async () => {
    vi.useFakeTimers();
    try {
      const { preloader, requests } = scenePreloader();
      const sound = manualSound();
      const start = vi.spyOn(GameAudioV1.prototype, "startWhenAllowed");
      let started = false;
      const starting = bootstrapPreloadedRuleset7App(document, {
        ...startOptions,
        preloader,
        soundHoldMs: 20,
        fetchSound: sound.fetchSound,
      }).then((app) => {
        started = true;
        return app;
      });
      await flush();
      requests[0]?.resolve(result(1));
      await flush();
      // A scene that never reported in leaves the sound to the end of
      // the art: it is asked for then, and nothing of it arrives.
      expect(sound.asked[0]).toBe(titleTheme());
      await vi.advanceTimersByTimeAsync(19);
      expect(started).toBe(false);
      await vi.advanceTimersByTimeAsync(1);
      const app = await starting;
      expect(appShown()).toBe(true);
      // The music is asked to start all the same: it plays when its file
      // is in.
      expect(start).toHaveBeenCalledTimes(1);
      start.mockRestore();
      app.destroy();
    } finally {
      vi.useRealTimers();
    }
  });

  it("asks for one clip a sound: its default, or the one this browser picked", async () => {
    const urlOf = (id: string, n: number): string => {
      const clip = soundCandidateV1(id, n);
      if (clip === null) throw new Error(`${id} #${n}`);
      return soundCandidateUrlV1(clip);
    };
    const start = async (): Promise<readonly string[]> => {
      const { preloader, requests } = manualPreloader();
      const asked: string[] = [];
      const starting = bootstrapPreloadedRuleset7App(document, {
        ...startOptions,
        preloader,
        fetchSound: (url) => {
          asked.push(url);
          return Promise.resolve();
        },
      });
      await flush();
      requests[0]?.resolve({ total: 0, loaded: 0, failed: [], unfinished: 0 });
      (await starting).destroy();
      document.body.innerHTML = '<div id="app"></div>';
      expect(asked[0]).toBe(titleTheme());
      return asked.slice(1);
    };
    // The default of a sound: an ElevenLabs take (bead pulp_wars-2yc.51).
    const byDefault = (id: string): string =>
      urlOf(id, soundChoiceSetV1(id)?.default ?? -1);
    const train = soundChoiceSetV1("unit.train")?.candidates[0]?.n ?? -1;
    // Without a pick: the defaults, and no alternative.
    const defaults = await start();
    expect(defaults).toEqual(
      SOUND_DEFAULT_CLIPS_V1.map((clip) => soundCandidateUrlV1(clip)),
    );
    expect(defaults.length).toBeLessThan(SOUND_ALL_CLIPS_V1.length);
    expect(defaults).toContain(byDefault("impact.hit"));
    expect(defaults).not.toContain(urlOf("impact.hit", 1));
    expect(defaults).not.toContain(urlOf("impact.hit", 2));
    expect(defaults).not.toContain(urlOf("unit.train", train));
    // With stored picks: the picked recordings instead.
    window.localStorage.setItem(
      STOCK_SOUND_PICKS_STORAGE_KEY_V1,
      JSON.stringify({
        "impact.hit": 2,
        "unit.train": train,
        "impact.heavy": 0,
        "impact.ice": 99,
      }),
    );
    const picked = await start();
    expect(picked).toContain(urlOf("impact.hit", 2));
    expect(picked).not.toContain(byDefault("impact.hit"));
    expect(picked).toContain(urlOf("unit.train", train));
    expect(picked).not.toContain(byDefault("impact.heavy"));
    // A pick of a recording that does not exist is no pick.
    expect(picked).toContain(byDefault("impact.ice"));
    expect(picked.length).toBe(defaults.length);
  });

  it("loads only the sound the stored preference plays", () => {
    const on = DEFAULT_AUDIO_SETTINGS_V1;
    const clips = soundAssetUrlsV7();
    expect(startSoundUrlsV7(on)).toEqual({ music: [titleTheme()], clips });
    // Music off, or at zero: no theme. Sound off: no clip.
    expect(startSoundUrlsV7({ ...on, musicEnabled: false }).music).toEqual([]);
    expect(startSoundUrlsV7({ ...on, musicVolume: 0 }).music).toEqual([]);
    expect(startSoundUrlsV7({ ...on, enabled: false })).toEqual({
      music: [titleTheme()],
      clips: [],
    });
    // ?stock-sounds=0 keeps the theme and drops the clips with a stand-in.
    expect(startSoundUrlsV7(on, false)).toEqual({
      music: [titleTheme()],
      clips: soundAssetUrlsV7(false),
    });
  });

  it("asks for nothing, and opens no device, with Sound and Music both off", async () => {
    window.localStorage.setItem(
      AUDIO_SETTINGS_STORAGE_KEY_V1,
      JSON.stringify({ enabled: false, volume: 70 }),
    );
    window.localStorage.setItem(
      MUSIC_SETTINGS_STORAGE_KEY_V1,
      JSON.stringify({ enabled: false, volume: 70 }),
    );
    let audioContexts = 0;
    Reflect.set(window, "AudioContext", function AudioContext() {
      audioContexts += 1;
    });
    try {
      const { preloader, requests } = manualPreloader();
      const asked: string[] = [];
      const starting = bootstrapPreloadedRuleset7App(document, {
        ...startOptions,
        preloader,
        fetchSound: (url) => {
          asked.push(url);
          return Promise.resolve();
        },
      });
      await flush();
      requests[0]?.resolve(result(1));
      const app = await starting;
      expect(asked).toEqual([]);
      expect(audioContexts).toBe(0);
      app.destroy();
    } finally {
      Reflect.deleteProperty(window, "AudioContext");
    }
  });

  it("starts the game when asking for the sound fails", async () => {
    const { preloader, requests } = manualPreloader();
    const starting = bootstrapPreloadedRuleset7App(document, {
      ...startOptions,
      preloader,
      fetchSound: () => {
        throw new Error("no network");
      },
    });
    await flush();
    requests[0]?.resolve({ total: 0, loaded: 0, failed: [], unfinished: 0 });
    const app = await starting;
    expect(appShown()).toBe(true);
    app.destroy();
  });

  it("asks for the theme and no clip with ?stock-sounds=0", async () => {
    window.history.replaceState(null, "", "?stock-sounds=0");
    try {
      const { preloader, requests } = manualPreloader();
      const asked: string[] = [];
      const starting = bootstrapPreloadedRuleset7App(document, {
        ...startOptions,
        preloader,
        fetchSound: (url) => {
          asked.push(url);
          return Promise.resolve();
        },
      });
      await flush();
      requests[0]?.resolve({ total: 0, loaded: 0, failed: [], unfinished: 0 });
      const app = await starting;
      expect(asked).toEqual([titleTheme()]);
      expect(soundAssetUrlsV7(false)).toEqual([]);
      app.destroy();
    } finally {
      window.history.replaceState(null, "", window.location.pathname);
    }
  });
});
