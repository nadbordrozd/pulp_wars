import type { MapTypeV7 } from "../engine/index";
import type { StorageAdapter } from "../persistence/index";
import {
  nextQuickMapTypeV7,
  QUICK_DEFAULT_DIFFICULTY_V7,
  QUICK_DIFFICULTIES_V7,
  QUICK_MAP_CYCLE_V7,
  type QuickDifficultyV7,
} from "../render/quick-start-v7";

/**
 * Quick start (bead `pulp_wars-2yc.54`): what the new-game screen remembers
 * per browser, like the game mode. Client preferences under their own keys;
 * they never enter a save or a replay. Blocked storage reads as nothing
 * stored and a failed write returns false.
 */
export const QUICK_DIFFICULTY_STORAGE_KEY_V7 =
  "pulpWars.ruleset7.quickStart.difficulty.v1";
/**
 * The map type of the last quick-cycle game started (Fjords, Lakes,
 * Pangea), in single player or online (`pulp_wars-8l9z`): both start their
 * next game on the map after it.
 */
export const QUICK_LAST_MAP_STORAGE_KEY_V7 =
  "pulpWars.ruleset7.quickStart.lastMap.v1";

/** A missing or unknown value is the default difficulty (Normal). */
export function loadQuickDifficultyPreferenceV7(
  storage: StorageAdapter | null,
): QuickDifficultyV7 {
  try {
    const stored = storage?.getItem(QUICK_DIFFICULTY_STORAGE_KEY_V7);
    return (
      QUICK_DIFFICULTIES_V7.find((level) => level === stored) ??
      QUICK_DEFAULT_DIFFICULTY_V7
    );
  } catch {
    return QUICK_DEFAULT_DIFFICULTY_V7;
  }
}

export function storeQuickDifficultyPreferenceV7(
  storage: StorageAdapter | null,
  difficulty: QuickDifficultyV7,
): boolean {
  try {
    storage?.setItem(QUICK_DIFFICULTY_STORAGE_KEY_V7, difficulty);
    return true;
  } catch {
    return false;
  }
}

/** The last quick-cycle map started, or null (none, unknown, blocked). */
export function loadQuickLastMapPreferenceV7(
  storage: StorageAdapter | null,
): MapTypeV7 | null {
  try {
    const stored = storage?.getItem(QUICK_LAST_MAP_STORAGE_KEY_V7);
    return QUICK_MAP_CYCLE_V7.find((mapType) => mapType === stored) ?? null;
  } catch {
    return null;
  }
}

export function storeQuickLastMapPreferenceV7(
  storage: StorageAdapter | null,
  mapType: MapTypeV7,
): boolean {
  try {
    storage?.setItem(QUICK_LAST_MAP_STORAGE_KEY_V7, mapType);
    return true;
  } catch {
    return false;
  }
}

/**
 * The map a new game defaults to (`pulp_wars-8l9z`): the next of the cycle
 * after the last one started here, single player or online; Fjords first.
 */
export function nextCycleMapPreferenceV7(
  storage: StorageAdapter | null,
): MapTypeV7 {
  return nextQuickMapTypeV7(loadQuickLastMapPreferenceV7(storage));
}

/**
 * A game started on `mapType` (`pulp_wars-8l9z`): a map of the cycle is
 * remembered as the last one; any other map leaves the cycle where it is.
 * Returns whether it was a map of the cycle.
 */
export function noteCycleMapStartedV7(
  storage: StorageAdapter | null,
  mapType: MapTypeV7,
): boolean {
  if (!QUICK_MAP_CYCLE_V7.includes(mapType)) return false;
  storeQuickLastMapPreferenceV7(storage, mapType);
  return true;
}

/**
 * Easy mode (`pulp_wars-q6cc`): the campaign briefing's difficulty, Normal
 * or Easy, remembered per browser like the quick start's. A client
 * preference under its own key; the launched mission setup carries the
 * choice (`aiDifficulty`), so Retry mission keeps it.
 */
export const CAMPAIGN_DIFFICULTIES_V7 = Object.freeze([
  "NORMAL",
  "EASY",
] as const);
export type CampaignDifficultyV7 = (typeof CAMPAIGN_DIFFICULTIES_V7)[number];
export const CAMPAIGN_DIFFICULTY_STORAGE_KEY_V7 =
  "pulpWars.campaign.difficulty.v1";

/** A missing or unknown value is Normal. */
export function loadCampaignDifficultyPreferenceV7(
  storage: StorageAdapter | null,
): CampaignDifficultyV7 {
  try {
    const stored = storage?.getItem(CAMPAIGN_DIFFICULTY_STORAGE_KEY_V7);
    return (
      CAMPAIGN_DIFFICULTIES_V7.find((level) => level === stored) ?? "NORMAL"
    );
  } catch {
    return "NORMAL";
  }
}

export function storeCampaignDifficultyPreferenceV7(
  storage: StorageAdapter | null,
  difficulty: CampaignDifficultyV7,
): boolean {
  try {
    storage?.setItem(CAMPAIGN_DIFFICULTY_STORAGE_KEY_V7, difficulty);
    return true;
  } catch {
    return false;
  }
}
