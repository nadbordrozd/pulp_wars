import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import {
  appendReplayCommandV7,
  applyCommandV7,
  canonicalHash,
  queryPlayerCommandsV7,
  viewForV7,
  type ReplayFileV7,
} from "../../src/engine/index";
import {
  createSaveEnvelopeV7,
  type SaveEnvelopeV7,
  type SavedStateV7,
} from "../../src/persistence/index";

/** The checked-in saves (`tests/fixtures/saves/README.md`). */
const SAVES = path.join(__dirname, "saves");

export const STORED_SAVES_V7: readonly string[] = readdirSync(SAVES)
  .filter((name) => name.endsWith(".json"))
  .sort();

export function storedSaveV7(name: string): string {
  return readFileSync(path.join(SAVES, name), "utf8").trim();
}

/** The parts of a stored save the tests change; the rest stays as it is. */
export interface StoredSaveV7 {
  rulesetId: string;
  setup: Record<string, unknown>;
  state: SavedStateV7 & { setup: Record<string, unknown> };
  start?: { state: unknown; rulesetChanges: unknown[] };
  acceptedCommands: unknown[];
  commandIndex: number;
  randomState: unknown;
  stateHash: string;
  savedAt: string;
  [key: string]: unknown;
}

/**
 * `source` as the game of another ruleset would have stored it: under that
 * id, its state changed by `edit`, and with the hash of what came out.
 */
export function savedUnderV7(
  source: string,
  rulesetId: string,
  edit: (state: SavedStateV7) => void = () => undefined,
): string {
  const save = JSON.parse(source) as StoredSaveV7;
  edit(save.state);
  save.rulesetId = rulesetId;
  save.state.rulesetId = rulesetId;
  save.state.setup.rulesetId = rulesetId;
  save.setup = structuredClone(save.state.setup);
  save.stateHash = canonicalHash(save.state);
  return JSON.stringify(save);
}

export function replayOf(save: SaveEnvelopeV7): ReplayFileV7 {
  return {
    format: "pulp-wars-replay",
    version: 7,
    setup: save.setup,
    ...(save.start === undefined ? {} : { start: save.start }),
    commands: save.acceptedCommands,
    checkpoints: [{ index: save.commandIndex, stateHash: save.stateHash }],
  };
}

/** The save after `count` more commands of whoever is to move. */
export function playedOn(save: SaveEnvelopeV7, count: number): SaveEnvelopeV7 {
  let state = save.state;
  let replay = replayOf(save);
  for (let index = 0; index < count; index += 1) {
    const actor = state.turnOrder[state.activeSeatIndex];
    if (actor === undefined) throw new Error("no active seat");
    const command = queryPlayerCommandsV7(viewForV7(state, actor))[0];
    if (command === undefined) throw new Error("nothing offered");
    const applied = applyCommandV7(state, actor, command);
    if (!applied.accepted) throw new Error(applied.error.code);
    state = applied.state;
    replay = appendReplayCommandV7(replay, command, state);
  }
  return createSaveEnvelopeV7({ state, replay }, "2026-12-30T12:00:00.000Z");
}
