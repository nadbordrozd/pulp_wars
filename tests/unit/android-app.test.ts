import {
  existsSync,
  mkdtempSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  ANDROID_APP_V7,
  ANDROID_APP_VERSION_V7,
} from "../../src/app/app-build-v7";
import {
  startAndroidShellV7,
  type AndroidAppPortV7,
} from "../../src/app/android-shell-v7";
import { backStepV7, type BackStateV7 } from "../../src/render/back-button-v7";
import { androidIconProblems } from "../../scripts/art/android-icons";
import {
  ANDROID_CONTENT_SECURITY_POLICY,
  androidBundleProblems,
  androidTextProblems,
  parseAndroidIdentity,
  readAndroidIdentity,
  WEB_ONLY_PAGES,
} from "../../scripts/build/android-app-plugin";
import capacitor from "../../capacitor.config";

/**
 * The Android app (bead pulp_wars-ckkt.1, docs/ANDROID.md): the Back
 * button's decision, the page's side of the shell, the build's checks and
 * the project's settings. The app's screens are in
 * tests/integration/android-app-dom.test.ts.
 */

const read = (file: string): string =>
  readFileSync(path.join(process.cwd(), file), "utf8");

describe("the Back button's decision", () => {
  const idle: BackStateV7 = {
    waitingForArt: false,
    victoryWave: false,
    listOpen: false,
    front: null,
    match: null,
  };
  const match = {
    phase: "ACTIVE",
    leaveQuestion: false,
    dialog: null,
    openOnBoard: false,
  } as const;

  it("goes one screen up from a front screen, and leaves the app on the main menu", () => {
    expect(backStepV7({ ...idle, front: "BELOW" })).toBe("FRONT_UP");
    expect(backStepV7({ ...idle, front: "TOP" })).toBe("LEAVE_APP");
    expect(backStepV7({ ...idle, front: "BELOW", listOpen: true })).toBe(
      "CLOSE_LIST",
    );
  });

  it("closes what is open in a match before it asks to leave", () => {
    const step = (change: Partial<NonNullable<BackStateV7["match"]>>) =>
      backStepV7({ ...idle, match: { ...match, ...change } });
    expect(step({ dialog: "CLOSABLE", openOnBoard: true })).toBe(
      "CLOSE_DIALOG",
    );
    expect(step({ openOnBoard: true })).toBe("CLOSE_ON_BOARD");
    expect(step({})).toBe("ASK_TO_LEAVE");
    expect(step({ leaveQuestion: true, dialog: "CLOSABLE" })).toBe(
      "KEEP_PLAYING",
    );
    // A reward cannot be closed, only answered.
    expect(step({ dialog: "MANDATORY", openOnBoard: true })).toBe(
      "ASK_TO_LEAVE",
    );
    expect(step({ phase: "COMPLETE", dialog: "RESULTS" })).toBe(
      "LEAVE_FINISHED_MATCH",
    );
    expect(step({ phase: "ERROR", dialog: "MANDATORY" })).toBe(
      "LEAVE_PAUSED_MATCH",
    );
  });

  it("shows the result at once during the victory wave, and waits for loading art", () => {
    expect(backStepV7({ ...idle, victoryWave: true, match })).toBe(
      "SKIP_VICTORY_WAVE",
    );
    expect(backStepV7({ ...idle, waitingForArt: true, front: "BELOW" })).toBe(
      "WAIT",
    );
  });
});

describe("the page's side of the shell", () => {
  function shell(address = { search: "", hash: "", pathname: "/" }) {
    const log: string[] = [];
    let back = (): void => undefined;
    let change = (active: boolean): void => void active;
    const port: AndroidAppPortV7 = {
      onBackButton: (listener) => (back = listener),
      onActiveChange: (listener) => (change = listener),
      leave: () => log.push("leave"),
    };
    const started = startAndroidShellV7(port, {
      location: address,
      history: {
        replaceState: (_state: unknown, _title: string, url: string) =>
          log.push(`address ${url}`),
      },
    } as unknown as Window);
    const game = (handled: boolean) => ({
      controller: { flushPersistence: () => log.push("save") },
      view: {
        back: () => handled,
        setAppActive: (active: boolean) => log.push(`active ${active}`),
      },
    });
    return {
      log,
      started,
      game,
      back: () => back(),
      change: (active: boolean) => change(active),
    };
  }

  it("gives Back to the game, and leaves when the game has nothing to close", () => {
    const { log, started, game, back } = shell();
    back();
    expect(log).toEqual(["leave"]);
    started.attach(game(true) as never);
    back();
    expect(log).toEqual(["leave"]);
    started.attach(game(false) as never);
    back();
    expect(log).toEqual(["leave", "leave"]);
  });

  it("saves and falls silent in the background, and comes back", () => {
    const { log, started, game, change } = shell();
    started.attach(game(true) as never);
    change(false);
    change(true);
    expect(log).toEqual(["save", "active false", "active true"]);
  });

  it("starts silent when the app left the screen while the game loaded", () => {
    const { log, started, game, change } = shell();
    change(false);
    started.attach(game(true) as never);
    expect(log).toEqual(["active false"]);
  });

  it("drops the web page's testing options from the address", () => {
    expect(shell().log).toEqual([]);
    expect(shell({ search: "?dev=1", hash: "#x", pathname: "/" }).log).toEqual([
      "address /",
    ]);
  });
});

describe("the app's build", () => {
  it("is a separate build: tests and the web page are not the app", () => {
    expect(ANDROID_APP_V7).toBe(false);
    expect(ANDROID_APP_VERSION_V7).toBe("");
  });

  it("refuses files that name a server, a testing tool or an unknown address", () => {
    for (const text of [
      'load("https://www.googletagmanager.com/gtag/js")',
      "x=`firestore.googleapis.com`",
      '"https://identitytoolkit.googleapis.com/v1"',
      '"https://securetoken.googleapis.com/v1/token"',
      "navigator.serviceWorker.register('/sw.js')",
      "globalThis.__PULP_WARS_APP__",
      'fetch("https://example.com/a")',
      'new WebSocket("wss://example.com")',
    ])
      expect(androidTextProblems("a.js", text), text).not.toEqual([]);
    expect(
      androidTextProblems(
        "a.js",
        'ns="http://www.w3.org/2000/svg";href="https://nadbordrozd.github.io/projects/"',
      ),
    ).toEqual([]);
  });

  it("refuses the web page's asset cache, and a build without a page", () => {
    const folder = mkdtempSync(path.join(tmpdir(), "pulp-wars-android-"));
    mkdirSync(path.join(folder, "assets"));
    writeFileSync(path.join(folder, "sw.js"), "");
    writeFileSync(path.join(folder, "assets/a.js"), "gtag()");
    expect(androidBundleProblems(folder)).toEqual([
      "index.html is missing",
      'assets/a.js names "gtag"',
      "sw.js belongs to the web page's asset cache",
    ]);
  });

  it("leaves out the web site's privacy policy; the app may only name its address", () => {
    const folder = mkdtempSync(path.join(tmpdir(), "pulp-wars-android-"));
    writeFileSync(path.join(folder, "index.html"), "<html></html>");
    expect(androidBundleProblems(folder)).toEqual([]);
    writeFileSync(path.join(folder, "privacy.html"), "<html></html>");
    expect(androidBundleProblems(folder)).toEqual([
      "privacy.html belongs to the web site",
    ]);
    // It is one of the files Vite copies, so the build has to take it out.
    expect(WEB_ONLY_PAGES).toEqual(["privacy.html"]);
    expect(existsSync("public/privacy.html")).toBe(true);
    const site = "https://nadbordrozd.github.io/pulp_wars/";
    expect(androidTextProblems("a.js", `"${site}privacy.html"`)).toEqual([]);
    expect(androidTextProblems("a.js", `"${site}"`)).not.toEqual([]);
  });

  it("lets the page load nothing but its own files", () => {
    expect(ANDROID_CONTENT_SECURITY_POLICY).not.toMatch(/https?:|\*/);
    expect(ANDROID_CONTENT_SECURITY_POLICY).toContain("default-src 'self'");
  });

  it("reads one id, name and version, and refuses what Google Play would", () => {
    const identity = readAndroidIdentity();
    expect(capacitor.appId).toBe(identity.applicationId);
    expect(capacitor.appName).toBe(identity.appName);
    const with_ = (change: object) =>
      JSON.stringify({ ...identity, ...change });
    expect(parseAndroidIdentity(with_({}))).toEqual(identity);
    for (const change of [
      { applicationId: "pulpwars" },
      { applicationId: "io.github.pulp-wars" },
      { appName: " " },
      { versionName: "1.0" },
      { versionCode: 0 },
      { versionCode: 1.5 },
      { versionCode: "1" },
    ])
      expect(
        () => parseAndroidIdentity(with_(change)),
        JSON.stringify(change),
      ).toThrow();
  });
});

describe("the Android project", () => {
  it("has the icon and the splash the script derives from the goblin", async () => {
    expect(await androidIconProblems(process.cwd())).toEqual([]);
  });

  it("asks for no permission and no cleartext traffic", () => {
    const manifest = read("android/app/src/main/AndroidManifest.xml");
    const permissions = [...manifest.matchAll(/<uses-permission[^>]*>/g)];
    expect(permissions).toHaveLength(2);
    for (const [permission] of permissions)
      expect(permission).toContain('tools:node="remove"');
    expect(manifest).toContain('android:usesCleartextTraffic="false"');
    expect(manifest).not.toContain("android:screenOrientation");
  });

  it("switches off what WebView and AppCompat would send by themselves", () => {
    const manifest = read("android/app/src/main/AndroidManifest.xml").replace(
      /<!--[\s\S]*?-->/g,
      "",
    );
    const application = /<application[\s\S]*<\/application>/.exec(
      manifest,
    )?.[0];
    // Directly in the application, where WebView reads it.
    expect(
      application?.replace(/<(activity|provider)[\s\S]*?<\/\1>/g, ""),
    ).toMatch(
      /<meta-data\s+android:name="android\.webkit\.WebView\.MetricsOptOut"\s+android:value="true"\s*\/>/,
    );
    const startup = /<provider[\s\S]*?<\/provider>/.exec(manifest)?.[0];
    expect(startup).toContain(
      'android:name="androidx.startup.InitializationProvider"',
    );
    // The provider's other start-up work stays.
    expect(startup).toContain('tools:node="merge"');
    expect(startup).toMatch(
      /<meta-data\s+android:name="androidx\.emoji2\.text\.EmojiCompatInitializer"\s+tools:node="remove"\s*\/>/,
    );
  });

  it("keeps the page's address, where every save is", () => {
    expect(capacitor.server).toMatchObject({
      androidScheme: "https",
      hostname: "localhost",
    });
    expect(capacitor.server?.url).toBeUndefined();
  });

  it("writes the id and the version nowhere else, and no signing secret", () => {
    const gradle = read("android/app/build.gradle");
    const { applicationId } = readAndroidIdentity();
    for (const file of [
      "android/app/build.gradle",
      "android/app/src/main/AndroidManifest.xml",
      "android/app/src/main/java/pulpwars/shell/MainActivity.java",
      "capacitor.config.ts",
      "package.json",
    ])
      expect(read(file), file).not.toContain(applicationId);
    expect(gradle).toContain("versionCode = identity.versionCode");
    expect(gradle).not.toMatch(/(?:storePassword|keyPassword)\s*=\s*['"]/);
    expect(read("android/variables.gradle")).toMatch(/targetSdkVersion = 36\b/);
  });
});
