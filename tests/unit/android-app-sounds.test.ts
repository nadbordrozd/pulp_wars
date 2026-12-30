import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { installFakeAudioContext } from "../fixtures/fake-audio-context";

/**
 * The sounds of the Android app (bead pulp_wars-j1p1, docs/ANDROID.md): its
 * build keeps what the game can ask for and nothing else. The list is made
 * where the build makes it (not the app), and held against what the app's
 * own code asks for: at the start, from the audio device, with every sound
 * played, every theme, and picks another build left in the storage.
 */

type Build = "APP" | "WEB";

async function load(build: Build) {
  vi.resetModules();
  vi.doMock("../../src/app/app-build-v7", () => ({
    ANDROID_APP_V7: build === "APP",
    ANDROID_APP_VERSION_V7: build === "APP" ? "9.8.7" : "",
  }));
  return {
    audio: await import("../../src/audio/index"),
    boot: await import("../../src/app/v7-preload-boot"),
    engine: await import("../../src/engine/index"),
    sounds: await import("../../scripts/build/android-sounds"),
  };
}

const PUBLIC = path.join(process.cwd(), "public");
const withoutSlash = (url: string): string => url.replace(/^\//, "");
const sorted = (files: Iterable<string>): string[] => [...files].sort();

const temporary: string[] = [];
function folder(): string {
  const made = mkdtempSync(path.join(tmpdir(), "pulp-wars-sounds-"));
  temporary.push(made);
  return made;
}

afterEach(() => {
  vi.doUnmock("../../src/app/app-build-v7");
  for (const made of temporary.splice(0)) rmSync(made, { recursive: true });
});

/** Every file the game asks for: at its start, and from the device. */
async function requested(
  build: Build,
  pick: "NONE" | "OTHERS",
): Promise<string[]> {
  const web = await load("WEB");
  // A pick of every sound's alternatives in turn, as a browser stores them.
  const rounds =
    pick === "NONE"
      ? [{}]
      : [0, 1, 2, 3, 4, 5].map((at) =>
          Object.fromEntries(
            web.audio.SOUND_CHOICE_SETS_V1.map((set) => [
              set.id,
              (set.candidates[at] ?? set.candidates[0])?.n,
            ]),
          ),
        );
  const { audio, boot, engine } = await load(build);
  const urls = new Set<string>();
  for (const picks of rounds) {
    audio.clearSoundFilesV1();
    const stored = new Map([
      [audio.STOCK_SOUND_PICKS_STORAGE_KEY_V1, JSON.stringify(picks)],
    ]);
    const storage = {
      getItem: (key: string) => stored.get(key) ?? null,
      setItem: (key: string, value: string) => void stored.set(key, value),
      removeItem: (key: string) => void stored.delete(key),
    };
    const start = boot.startSoundUrlsV7(
      audio.loadAudioSettingsV1(storage),
      true,
      audio.loadStockSoundPicksV1(storage),
    );
    for (const url of [...start.music, ...start.clips]) urls.add(url);

    const browser = {
      fetch: (url: string) => {
        urls.add(url);
        return Promise.resolve({
          ok: true,
          status: 200,
          arrayBuffer: () => Promise.resolve(new ArrayBuffer(4)),
        });
      },
    } as unknown as Window & typeof globalThis;
    installFakeAudioContext(browser, { decode: () => 1 });
    const game = new audio.GameAudioV1({
      storage,
      output: audio.createWebAudioOutputV1(browser),
    });
    game.unlock();
    for (const id of audio.SOUND_IDS_V1) game.play(id);
    // The menus, and the match and the New game preview of every faction.
    for (const scene of [
      { kind: "MENU" } as const,
      { kind: "SETUP", preview: null } as const,
      ...engine.FACTION_IDS_V7.flatMap((faction) => [
        { kind: "SETUP", preview: faction } as const,
        { kind: "MATCH", viewer: faction } as const,
      ]),
    ]) {
      game.setMusic(audio.themeForSceneV1(scene));
      for (let turn = 0; turn < 20; turn += 1) await Promise.resolve();
    }
    game.destroy();
  }
  return sorted([...urls].map(withoutSlash));
}

describe("the sounds of the Android app", () => {
  it("are exactly the files the app asks for, and all are in the repository", async () => {
    // The build runs in Node, where nothing says "app".
    const { sounds } = await load("WEB");
    const kept = sounds.androidSoundFiles();
    expect(kept.length).toBeGreaterThan(0);
    expect(await requested("APP", "NONE")).toEqual(kept);
    expect(sounds.androidSoundProblems(PUBLIC, kept)).toEqual([]);
  });

  it("stay the same whatever picks the storage holds", async () => {
    const { sounds } = await load("WEB");
    const kept = sounds.androidSoundFiles();
    expect(await requested("APP", "OTHERS")).toEqual(kept);
    // The same storage makes the web page ask for clips the app lacks.
    const web = await requested("WEB", "OTHERS");
    expect(web.filter((file) => !kept.includes(file))).not.toEqual([]);
  });

  it("offer no alternative in the app, and all of them on the web page", async () => {
    const web = (await load("WEB")).audio;
    const app = (await load("APP")).audio;
    expect(app.SOUND_ALL_CLIPS_V1.map(({ file }) => file)).toEqual(
      web.SOUND_DEFAULT_CLIPS_V1.map(({ file }) => file),
    );
    expect(sorted(web.SOUND_ALL_CLIPS_V1.map(({ file }) => file))).toEqual(
      sorted(
        readdirSync(path.join(PUBLIC, "assets/audio")).filter((file) =>
          file.endsWith(".m4a"),
        ),
      ),
    );
  });

  it("are kept by the build, which deletes the others and names a missing one", async () => {
    const { sounds } = await load("WEB");
    const out = folder();
    mkdirSync(path.join(out, "assets/audio/themes"), { recursive: true });
    const files = [
      "assets/audio/a-1.m4a",
      "assets/audio/a-2.m4a",
      "assets/audio/themes/t.m4a",
      "assets/audio/themes/u.m4a",
      "assets/a-2.m4a",
    ];
    for (const file of files) writeFileSync(path.join(out, file), "1234");
    const needed = [
      "assets/audio/a-1.m4a",
      "assets/audio/gone.m4a",
      "assets/audio/themes/t.m4a",
    ];
    expect(sounds.leaveOutUnplayedSounds(out, needed)).toEqual({
      kept: 2,
      removed: 2,
      removedBytes: 8,
    });
    expect(files.filter((file) => existsSync(path.join(out, file)))).toEqual([
      "assets/audio/a-1.m4a",
      "assets/audio/themes/t.m4a",
      "assets/a-2.m4a",
    ]);
    expect(sounds.androidSoundProblems(out, needed)).toEqual([
      "assets/audio/gone.m4a is missing, and the app plays it",
    ]);
  });

  it("are counted right in docs/LICENCES.md", async () => {
    const { audio } = await load("WEB");
    const licences = readFileSync("docs/LICENCES.md", "utf8");
    for (const [origin, link] of [
      ["ELEVENLABS", "audio/ELEVENLABS_SFX.md"],
      ["STOCK", "audio/STOCK_SOUND_CHOICES.md"],
    ] as const) {
      const all = audio.SOUND_ALL_CLIPS_V1.filter((c) => c.origin === origin);
      const app = audio.SOUND_DEFAULT_CLIPS_V1.filter(
        (c) => c.origin === origin,
      );
      expect(licences).toContain(
        `| ${all.length} sound clips, ${app.length} of them in the app ([list](${link}))`,
      );
    }
  });
});
