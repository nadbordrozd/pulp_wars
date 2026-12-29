import type { Ruleset7SaveRecovery } from "../app/v7-controller";

/**
 * "Save can't be loaded" (`pulp_wars-ckkt.2`, docs/ui/SCREEN_FLOW.md): why
 * the saved game cannot go on, and that nothing else is lost. The
 * controller's diagnostic stands under Details.
 */
export function saveRecoveryLinesV7(
  recovery: Ruleset7SaveRecovery,
  android: boolean,
): readonly string[] {
  if (recovery.kind === "STORAGE_ERROR")
    return ["This device didn't let the game read its saved game."];
  const why =
    recovery.reason === "NEWER_GAME"
      ? `This game was saved by a newer version of Pulp Wars. ${
          android ? "Update the app" : "Reload the page to get it"
        }, and the game goes on. Until then the save stays as it is.`
      : recovery.reason === "OLDER_RULES"
        ? "The rules have changed too much since this game was saved. It can't go on."
        : recovery.reason === "MISSION_CHANGED"
          ? recovery.diagnostic
          : recovery.kind === "CORRUPT"
            ? "This saved game is damaged and can't be opened."
            : "This saved game can't be opened by this version.";
  return [
    why,
    "Your campaign progress, stars and settings are kept, also when you delete the save.",
  ];
}
