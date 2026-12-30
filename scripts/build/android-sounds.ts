import { existsSync, readdirSync, rmSync, statSync } from "node:fs";
import path from "node:path";
import { playableSoundFileUrlsV1 } from "../../src/audio/playable-sound.ts";

/**
 * The sounds of the Android app (bead pulp_wars-j1p1, docs/ANDROID.md). Most
 * clips of `public/assets/audio` are alternatives that only the Gallery
 * plays, and the app has no Gallery. The list of the clips it needs is the
 * audio's own (`playableSoundFileUrlsV1`), never written by hand.
 */

export const ANDROID_SOUND_FOLDER = "assets/audio";

/** The files the app may ask for, by their path in its folder. */
export function androidSoundFiles(): readonly string[] {
  // The app serves its files at "/".
  return playableSoundFileUrlsV1()
    .map((url) => url.replace(/^\//, ""))
    .sort();
}

export interface AndroidSoundsLeftOut {
  readonly kept: number;
  readonly removed: number;
  readonly removedBytes: number;
}

/** Deletes the sound files of a built app that it never asks for. */
export function leaveOutUnplayedSounds(
  outDir: string,
  needed: readonly string[] = androidSoundFiles(),
): AndroidSoundsLeftOut {
  const folder = path.join(outDir, ANDROID_SOUND_FOLDER);
  const keep = new Set(needed);
  let kept = 0;
  let removed = 0;
  let removedBytes = 0;
  if (existsSync(folder))
    for (const entry of readdirSync(folder, {
      recursive: true,
      withFileTypes: true,
    })) {
      if (!entry.isFile()) continue;
      const file = path.join(entry.parentPath, entry.name);
      if (keep.has(path.relative(outDir, file).split(path.sep).join("/"))) {
        kept += 1;
        continue;
      }
      removed += 1;
      removedBytes += statSync(file).size;
      rmSync(file);
    }
  return { kept, removed, removedBytes };
}

/** The needed sound files that a built app does not have. */
export function androidSoundProblems(
  outDir: string,
  needed: readonly string[] = androidSoundFiles(),
): string[] {
  return needed
    .filter((file) => !existsSync(path.join(outDir, file)))
    .map((file) => `${file} is missing, and the app plays it`);
}
