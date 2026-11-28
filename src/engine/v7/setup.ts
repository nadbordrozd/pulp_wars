import {
  DIFFICULTIES_V7,
  FACTION_IDS_V7,
  MAP_GENERATION_REVISION_V7,
  PLAYER_COLORS_V7,
  AI_HEAD_START_COINS_V7,
  RULESET_7_ID,
  type AiCountV7,
  type AiHeadStartCoinsV7,
  type AiHeadStartV7,
  type BoardSizeV7,
  type DifficultyV7,
  type FactionIdV7,
  type GameKindV7,
  type GameModeV7,
  type MatchSetupV7,
  type PlayerColorV7,
} from "./types";
import { hasExactKeysV7, isDenseArrayV7, isUint32V7 } from "./schema";
import { seatCountAllowedV7 } from "./map-scale";
import { setupDifficultyAllowedV7 } from "./difficulty";
import {
  missionDefinitionV7,
  missionHasCuriositiesV7,
  missionSeatFactionsV7,
} from "./missions/index";

const SETUP_KEYS_V7 = [
  "aiCount",
  "aiDifficulty",
  "aiMode",
  // Map curiosities (docs/product/RULESET_7_MAP_CURIOSITIES.md section 3).
  "curiosities",
  "factions",
  "height",
  "humanColor",
  "mapType",
  "mapGenerationRevision",
  "rulesetId",
  "seed",
  "width",
] as const;
/** The keys of a headless or test setup that allows mirror matches. */
const MIRROR_SETUP_KEYS_V7 = [
  ...SETUP_KEYS_V7,
  "allowDuplicateFactions",
] as const;
/** The keys of a `MISSION` setup (docs/product/CAMPAIGN.md section 2.4). */
const MISSION_SETUP_KEYS_V7 = [...SETUP_KEYS_V7, "mission"] as const;
/**
 * Score and modes (docs/product/RULESET_7_SCORE_AND_STARS.md section 4.3):
 * the optional `gameMode` key. A setup without it is a Domination setup made
 * before the modes and keeps that exact shape.
 */
const GAME_MODE_KEY_V7 = "gameMode";

/** The setup's keys without `gameMode`, and its mode (null when invalid). */
function splitGameModeV7(input: unknown): {
  readonly rest: unknown;
  readonly gameMode: GameModeV7 | undefined | null;
} {
  if (
    typeof input !== "object" ||
    input === null ||
    !Object.prototype.hasOwnProperty.call(input, GAME_MODE_KEY_V7)
  )
    return { rest: input, gameMode: undefined };
  const { gameMode, ...rest } = input as { readonly gameMode?: unknown };
  return {
    rest,
    gameMode:
      gameMode === "DOMINATION" || gameMode === "PERFECTION" ? gameMode : null,
  };
}

/**
 * Regular and custom games (`pulp_wars-2yc.103`): the optional `gameKind`
 * key, `REGULAR` or `CUSTOM`. A setup without it was made before the kinds
 * and keeps that exact shape (`gameKindOfV7` derives its kind).
 */
const GAME_KIND_KEY_V7 = "gameKind";

/** The setup's keys without `gameKind`, and its kind (null when invalid). */
function splitGameKindV7(input: unknown): {
  readonly rest: unknown;
  readonly gameKind: GameKindV7 | undefined | null;
} {
  if (
    typeof input !== "object" ||
    input === null ||
    !Object.prototype.hasOwnProperty.call(input, GAME_KIND_KEY_V7)
  )
    return { rest: input, gameKind: undefined };
  const { gameKind, ...rest } = input as { readonly gameKind?: unknown };
  return {
    rest,
    gameKind: gameKind === "REGULAR" || gameKind === "CUSTOM" ? gameKind : null,
  };
}

/**
 * AI head start (`pulp_wars-w49.39`): the optional `aiHeadStart` key, an
 * object with exactly the key `coins` (5, 10, or 20). A setup without it
 * has no head start and keeps that exact shape.
 */
const AI_HEAD_START_KEY_V7 = "aiHeadStart";

/** The setup's keys without `aiHeadStart`, and it (null when invalid). */
function splitAiHeadStartV7(input: unknown): {
  readonly rest: unknown;
  readonly aiHeadStart: AiHeadStartV7 | undefined | null;
} {
  if (
    typeof input !== "object" ||
    input === null ||
    !Object.prototype.hasOwnProperty.call(input, AI_HEAD_START_KEY_V7)
  )
    return { rest: input, aiHeadStart: undefined };
  const { aiHeadStart, ...rest } = input as { readonly aiHeadStart?: unknown };
  return {
    rest,
    aiHeadStart:
      hasExactKeysV7(aiHeadStart, ["coins"]) &&
      AI_HEAD_START_COINS_V7.includes(aiHeadStart.coins as AiHeadStartCoinsV7)
        ? { coins: aiHeadStart.coins as AiHeadStartCoinsV7 }
        : null,
  };
}

/**
 * Online multiplayer (`pulp_wars-eqc6.1`, 7r120): the optional `humanSeats`
 * key. A setup without it has one human seat (seat 0) and keeps that exact
 * shape.
 */
const HUMAN_SEATS_KEY_V7 = "humanSeats";

/**
 * The setup's keys without `humanSeats`, and the seats (null when the key
 * is present but not an ascending list of at least two whole seat numbers
 * starting at 0; the seat count is checked once the rest is valid).
 */
function splitHumanSeatsV7(input: unknown): {
  readonly rest: unknown;
  readonly humanSeats: readonly number[] | undefined | null;
} {
  if (
    typeof input !== "object" ||
    input === null ||
    !Object.prototype.hasOwnProperty.call(input, HUMAN_SEATS_KEY_V7)
  )
    return { rest: input, humanSeats: undefined };
  const { humanSeats, ...rest } = input as { readonly humanSeats?: unknown };
  if (
    !isDenseArrayV7(humanSeats) ||
    humanSeats.length < 2 ||
    humanSeats[0] !== 0 ||
    !humanSeats.every(
      (seat, index) =>
        typeof seat === "number" &&
        Number.isSafeInteger(seat) &&
        (index === 0 || seat > (humanSeats[index - 1] as number)),
    )
  )
    return { rest, humanSeats: null };
  return { rest, humanSeats: [...(humanSeats as readonly number[])] };
}

/**
 * Difficulty (`pulp_wars-2yc.69`): `aiDifficulty` is `NORMAL` or another
 * level of `DIFFICULTIES_V7` (`EASY` since `pulp_wars-q6cc`). The setup
 * without the other name (read as `NORMAL` by the shape checks), and the
 * name (null when invalid).
 */
function splitDifficultyV7(input: unknown): {
  readonly rest: unknown;
  readonly difficulty: DifficultyV7 | null;
} {
  if (typeof input !== "object" || input === null)
    return { rest: input, difficulty: "NORMAL" };
  const named = (input as { readonly aiDifficulty?: unknown }).aiDifficulty;
  if (named === "NORMAL" || named === undefined)
    return { rest: input, difficulty: "NORMAL" };
  return DIFFICULTIES_V7.includes(named as DifficultyV7)
    ? {
        rest: { ...input, aiDifficulty: "NORMAL" },
        difficulty: named as DifficultyV7,
      }
    : { rest: input, difficulty: null };
}

/**
 * Why a Ruleset 7 setup was refused. `DUPLICATE_FACTION`
 * (docs/product/RULESET_7_UNIQUE_FACTIONS.md): two seats chose the same
 * faction; `faction` is the first repeated faction in seat order and `seats`
 * every seat that chose it, ascending. `UNKNOWN_MISSION`
 * (docs/product/CAMPAIGN.md section 2.4): a well-formed `MISSION` setup
 * names a mission ID and revision that is not registered (an unknown ID, or
 * a revision other than the current one). Every other refusal is
 * `INVALID_SETUP`.
 */
export type MatchSetupErrorV7 =
  | {
      readonly code: "INVALID_SETUP";
      readonly params: Readonly<Record<string, never>>;
    }
  | {
      readonly code: "DUPLICATE_FACTION";
      readonly params: Readonly<{
        faction: FactionIdV7;
        seats: readonly number[];
      }>;
    }
  | {
      readonly code: "UNKNOWN_MISSION";
      readonly params: Readonly<{ id: string; revision: number }>;
    };

export type MatchSetupValidationV7 =
  | { readonly ok: true; readonly setup: MatchSetupV7 }
  | { readonly ok: false; readonly error: MatchSetupErrorV7 };

/**
 * The first faction two or more seats share, in seat order, with every seat
 * that chose it; null when every seat plays a different faction.
 */
export function duplicateFactionV7(
  factions: readonly FactionIdV7[],
): { readonly faction: FactionIdV7; readonly seats: readonly number[] } | null {
  for (let seat = 0; seat < factions.length; seat += 1) {
    const faction = factions[seat];
    if (faction === undefined || factions.indexOf(faction) !== seat) continue;
    const seats = factions.flatMap((other, index) =>
      other === faction ? [index] : [],
    );
    if (seats.length > 1) return { faction, seats };
  }
  return null;
}

/**
 * The unique-factions rule (docs/product/RULESET_7_UNIQUE_FACTIONS.md): a
 * deterministic assignment in which every seat plays a different faction.
 * Seats keep their preferred faction in seat order; a seat whose preference
 * is missing or already taken by an earlier seat gets the first untaken
 * faction in registration order ({@link FACTION_IDS_V7}). With no
 * preferences the seats play Human, Undead, Goblin, and Dinosaur.
 */
export function distinctFactionsV7(
  seatCount: number,
  preferred: readonly (FactionIdV7 | undefined)[] = [],
): readonly FactionIdV7[] {
  if (
    !Number.isSafeInteger(seatCount) ||
    seatCount < 1 ||
    seatCount > FACTION_IDS_V7.length
  )
    throw new RangeError("seatCount must be between 1 and the faction count");
  const assigned: FactionIdV7[] = [];
  for (let seat = 0; seat < seatCount; seat += 1) {
    const wanted = preferred[seat];
    const faction =
      wanted !== undefined && !assigned.includes(wanted)
        ? wanted
        : FACTION_IDS_V7.find((candidate) => !assigned.includes(candidate));
    if (faction === undefined) throw new RangeError("no untaken faction");
    assigned.push(faction);
  }
  return assigned;
}

/**
 * Headless and test support only: the same setup marked to allow two or
 * more seats to play the same faction (mirror matches such as the balance
 * matrix's Human v Human). The browser never builds such a setup and refuses
 * to launch or resume one (docs/architecture/HEADLESS_SIMULATION.md).
 */
export function allowDuplicateFactionsV7(setup: MatchSetupV7): MatchSetupV7 {
  return { ...setup, allowDuplicateFactions: true };
}

/**
 * Validates a Ruleset 7 setup. Besides the shape and the board, seat, and
 * map constraints (docs/product/RULESET_7_MAP_SCALE.md section 3.3: 1 to
 * `F - 1` AI seats, `F` the number of factions, and no more seats than the
 * width holds for the map type, `seatCountAllowedV7`; the mirror flag never
 * lifts either bound), every seat must play a different faction
 * (`DUPLICATE_FACTION`) unless the setup carries the headless and test only
 * `allowDuplicateFactions: true`. A `MISSION` setup carries exactly one
 * extra key, `mission: { id, revision }`, and never `allowDuplicateFactions`;
 * the pair must be registered (`UNKNOWN_MISSION`) and every other field must
 * match the definition (docs/product/CAMPAIGN.md section 2.4). The required
 * `curiosities` boolean (docs/product/RULESET_7_MAP_CURIOSITIES.md section
 * 3) is free on a generated map and the Showcase (which never has any) and,
 * on a mission, whether its definition places curiosities (E1,
 * `pulp_wars-hmyk.14`). The optional `gameMode`
 * (docs/product/RULESET_7_SCORE_AND_STARS.md section 4.3) is `DOMINATION`
 * or `PERFECTION`, and never `PERFECTION` on the Showcase or a mission; a
 * setup without it is a Domination setup and is returned without the key.
 * The optional `aiHeadStart` (`pulp_wars-w49.39`) is `{ coins }` with 5, 10,
 * or 20, and never on the Showcase or a mission; a setup without it has no
 * head start and is returned without the key. `aiDifficulty`
 * (`pulp_wars-2yc.69`) is `NORMAL`, `EASY` on any setup without a head
 * start (`pulp_wars-q6cc`: a mission and the Showcase included), or `HARD`,
 * `HARDER`, or `BRUTAL` only on a generated map with exactly that level's
 * head start on the board (`setupDifficultyAllowedV7`). The optional `gameKind`
 * (`pulp_wars-2yc.103`) is `REGULAR` or `CUSTOM`, never on a mission and
 * `REGULAR` only on a generated map without the mirror flag; a setup
 * without it is returned without the key. The optional `humanSeats`
 * (`pulp_wars-eqc6.1`, online multiplayer) is an ascending list of at
 * least two seats starting with 0, each a seat of the setup, only on a
 * generated map without the mirror flag and never with `gameKind`
 * `REGULAR`; a setup without it is returned without the key.
 */
export function validateMatchSetupV7(input: unknown): MatchSetupValidationV7 {
  // Online multiplayer (`pulp_wars-eqc6.1`, 7r120): `humanSeats` is
  // optional; with it, the seats are within the setup's seats, the map is
  // generated, and the setup is never a mirror or a Regular game.
  const { rest, humanSeats } = splitHumanSeatsV7(input);
  if (humanSeats === null)
    return { ok: false, error: { code: "INVALID_SETUP", params: {} } };
  const result = validateSetupWithoutHumanSeatsV7(rest);
  if (!result.ok || humanSeats === undefined) return result;
  const setup = result.setup;
  if (
    setup.mapType === "SHOWCASE" ||
    setup.mapType === "MISSION" ||
    setup.allowDuplicateFactions === true ||
    setup.gameKind === "REGULAR" ||
    humanSeats.some((seat) => seat > setup.aiCount)
  )
    return { ok: false, error: { code: "INVALID_SETUP", params: {} } };
  return { ok: true, setup: { ...setup, humanSeats } };
}

function validateSetupWithoutHumanSeatsV7(
  input: unknown,
): MatchSetupValidationV7 {
  // Regular and custom games (`pulp_wars-2yc.103`): `gameKind` is optional,
  // never on a `MISSION` setup, and `REGULAR` only on a generated map
  // without the mirror flag.
  const { rest: withoutKind, gameKind } = splitGameKindV7(input);
  // Score and modes (section 4.3): `gameMode` is optional; a `SHOWCASE` or
  // `MISSION` setup is never `PERFECTION`.
  const { rest: withoutMode, gameMode } = splitGameModeV7(withoutKind);
  // AI head start (`pulp_wars-w49.39`): `aiHeadStart` is optional and never
  // on a `SHOWCASE` or `MISSION` setup, which fix their own start.
  const { rest: withoutHeadStart, aiHeadStart } =
    splitAiHeadStartV7(withoutMode);
  // Difficulty (`pulp_wars-2yc.69`): a harder name is checked against the
  // head start once the rest of the setup is valid.
  const { rest, difficulty } = splitDifficultyV7(withoutHeadStart);
  if (
    gameKind === null ||
    gameMode === null ||
    aiHeadStart === null ||
    difficulty === null
  )
    return { ok: false, error: { code: "INVALID_SETUP", params: {} } };
  const result = validateSetupWithoutModeV7(rest);
  if (!result.ok) return result;
  if (
    gameKind !== undefined &&
    (result.setup.mapType === "MISSION" ||
      (gameKind === "REGULAR" &&
        (result.setup.mapType === "SHOWCASE" ||
          result.setup.allowDuplicateFactions === true)))
  )
    return { ok: false, error: { code: "INVALID_SETUP", params: {} } };
  if (
    !setupDifficultyAllowedV7(
      {
        ...result.setup,
        ...(aiHeadStart === undefined ? {} : { aiHeadStart }),
      },
      difficulty,
    )
  )
    return { ok: false, error: { code: "INVALID_SETUP", params: {} } };
  if (
    gameMode === undefined &&
    aiHeadStart === undefined &&
    difficulty === "NORMAL" &&
    gameKind === undefined
  )
    return result;
  const fixed =
    result.setup.mapType === "SHOWCASE" || result.setup.mapType === "MISSION";
  if (fixed && (gameMode === "PERFECTION" || aiHeadStart !== undefined))
    return { ok: false, error: { code: "INVALID_SETUP", params: {} } };
  return {
    ok: true,
    setup: {
      ...result.setup,
      aiDifficulty: difficulty,
      ...(gameMode === undefined ? {} : { gameMode }),
      ...(aiHeadStart === undefined ? {} : { aiHeadStart }),
      ...(gameKind === undefined ? {} : { gameKind }),
    },
  };
}

function validateSetupWithoutModeV7(input: unknown): MatchSetupValidationV7 {
  const invalid = {
    ok: false,
    error: { code: "INVALID_SETUP", params: {} },
  } as const;
  if (
    typeof input === "object" &&
    input !== null &&
    (input as { readonly mapType?: unknown }).mapType === "MISSION"
  )
    return validateMissionSetupV7(input);
  const mirror =
    typeof input === "object" &&
    input !== null &&
    Object.prototype.hasOwnProperty.call(input, "allowDuplicateFactions");
  if (!hasExactKeysV7(input, mirror ? MIRROR_SETUP_KEYS_V7 : SETUP_KEYS_V7))
    return invalid;
  if (
    (mirror && input.allowDuplicateFactions !== true) ||
    input.rulesetId !== RULESET_7_ID ||
    input.mapGenerationRevision !== MAP_GENERATION_REVISION_V7 ||
    !isMapType(input.mapType) ||
    !isUint32V7(input.seed) ||
    !isBoardSize(input.width) ||
    input.height !== input.width ||
    !isAiCount(input.aiCount) ||
    // Map scale section 3.3: at most as many seats as there are factions
    // and as the width holds for the map type (`P(w, type)`); the Showcase
    // (revision 18 section 5.1) is exactly 16 x 16 with two to four seats.
    !seatCountAllowedV7(input.width, input.mapType, input.aiCount + 1) ||
    input.aiDifficulty !== "NORMAL" ||
    (input.aiMode !== "RIVAL" && input.aiMode !== "COOPERATIVE") ||
    !isColor(input.humanColor) ||
    typeof input.curiosities !== "boolean" ||
    !isDenseArrayV7(input.factions) ||
    input.factions.length !== input.aiCount + 1 ||
    !input.factions.every((faction) =>
      FACTION_IDS_V7.includes(faction as FactionIdV7),
    )
  )
    return invalid;
  const factions = [...input.factions] as readonly FactionIdV7[];
  const duplicate = mirror ? null : duplicateFactionV7(factions);
  if (duplicate !== null)
    return {
      ok: false,
      error: {
        code: "DUPLICATE_FACTION",
        params: { faction: duplicate.faction, seats: duplicate.seats },
      },
    };
  return {
    ok: true,
    setup: {
      rulesetId: RULESET_7_ID,
      seed: input.seed,
      width: input.width,
      height: input.width,
      aiCount: input.aiCount,
      aiDifficulty: "NORMAL",
      aiMode: input.aiMode,
      humanColor: input.humanColor,
      factions,
      mapType: input.mapType,
      mapGenerationRevision: MAP_GENERATION_REVISION_V7,
      curiosities: input.curiosities,
      ...(mirror ? { allowDuplicateFactions: true as const } : {}),
    },
  };
}

/**
 * A `MISSION` setup (docs/product/CAMPAIGN.md section 2.4): the ordinary
 * shape plus `mission`, a registered `(id, revision)`, with `width`,
 * `height`, `aiCount`, `aiMode`, `seed`, and `factions` equal to the
 * definition's (seat 0 inside its choice where it has one). The human color
 * is free; `allowDuplicateFactions` is refused (an unknown key).
 */
function validateMissionSetupV7(input: unknown): MatchSetupValidationV7 {
  const invalid = {
    ok: false,
    error: { code: "INVALID_SETUP", params: {} },
  } as const;
  if (
    !hasExactKeysV7(input, MISSION_SETUP_KEYS_V7) ||
    !hasExactKeysV7(input.mission, ["id", "revision"]) ||
    typeof input.mission.id !== "string" ||
    input.mission.id.length === 0 ||
    typeof input.mission.revision !== "number" ||
    !Number.isSafeInteger(input.mission.revision) ||
    input.mission.revision < 1 ||
    input.rulesetId !== RULESET_7_ID ||
    input.mapGenerationRevision !== MAP_GENERATION_REVISION_V7 ||
    !isUint32V7(input.seed) ||
    !isBoardSize(input.width) ||
    input.height !== input.width ||
    !isAiCount(input.aiCount) ||
    // A mission has two to four seats (docs/product/CAMPAIGN.md).
    input.aiCount > 3 ||
    input.aiDifficulty !== "NORMAL" ||
    (input.aiMode !== "RIVAL" && input.aiMode !== "COOPERATIVE") ||
    !isColor(input.humanColor) ||
    typeof input.curiosities !== "boolean" ||
    !isDenseArrayV7(input.factions) ||
    !input.factions.every((faction) =>
      FACTION_IDS_V7.includes(faction as FactionIdV7),
    )
  )
    return invalid;
  const ref = { id: input.mission.id, revision: input.mission.revision };
  const mission = missionDefinitionV7(ref);
  if (mission === null)
    return { ok: false, error: { code: "UNKNOWN_MISSION", params: ref } };
  const factions = [...input.factions] as readonly FactionIdV7[];
  if (
    input.width !== mission.size ||
    input.aiCount !== mission.seats.length - 1 ||
    input.aiMode !== mission.aiMode ||
    input.seed !== mission.seed ||
    // Map curiosities (RULESET_7_MAP_CURIOSITIES.md section 3): an authored
    // board has only the curiosities its definition places (E1,
    // `pulp_wars-hmyk.14`), so the key says whether it places any.
    input.curiosities !== missionHasCuriositiesV7(mission) ||
    factions.length !== mission.seats.length ||
    mission.seats.some(
      (seat, index) =>
        !missionSeatFactionsV7(seat).includes(factions[index] as FactionIdV7),
    )
  )
    return invalid;
  // A mirror fixture (`mission.mirror`, hidden) repeats a faction.
  const duplicate =
    mission.mirror === true ? null : duplicateFactionV7(factions);
  if (duplicate !== null)
    return {
      ok: false,
      error: {
        code: "DUPLICATE_FACTION",
        params: { faction: duplicate.faction, seats: duplicate.seats },
      },
    };
  return {
    ok: true,
    setup: {
      rulesetId: RULESET_7_ID,
      seed: input.seed,
      width: input.width,
      height: input.width,
      aiCount: input.aiCount,
      aiDifficulty: "NORMAL",
      aiMode: input.aiMode,
      humanColor: input.humanColor,
      factions,
      mapType: "MISSION",
      mapGenerationRevision: MAP_GENERATION_REVISION_V7,
      mission: ref,
      curiosities: input.curiosities,
    },
  };
}

/** The validated setup, or null for any refusal ({@link validateMatchSetupV7}). */
export function parseMatchSetupV7(input: unknown): MatchSetupV7 | null {
  const result = validateMatchSetupV7(input);
  return result.ok ? result.setup : null;
}

function isMapType(input: unknown): input is MatchSetupV7["mapType"] {
  return (
    input === "DRY_LAND" ||
    input === "PANGEA" ||
    input === "FJORDS" ||
    input === "CONTINENTS" ||
    input === "ARCHIPELAGO" ||
    input === "LAKES" ||
    input === "SHOWCASE"
  );
}

function isBoardSize(input: unknown): input is BoardSizeV7 {
  return (
    input === 11 || input === 14 || input === 16 || input === 20 || input === 25
  );
}

function isAiCount(input: unknown): input is AiCountV7 {
  return (
    typeof input === "number" &&
    Number.isSafeInteger(input) &&
    input >= 1 &&
    input <= FACTION_IDS_V7.length - 1
  );
}

function isColor(input: unknown): input is PlayerColorV7 {
  return PLAYER_COLORS_V7.includes(input as PlayerColorV7);
}
