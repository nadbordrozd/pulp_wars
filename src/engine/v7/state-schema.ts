import { canonicalHash, canonicalJson } from "../replay/canonical";
import type { PlayerId, UnitId } from "../model/ids";
import {
  BARRICADE_CAP_V7,
  BARRICADE_HP_V7,
  MOTHERSHIP_BEAMS_PER_TURN_V7,
  FORCE_FIELD_SHIELD_V7,
  GINGERBREAD_MAN_VARIANT_V7,
  GROWTH_HP_V7,
  PROMOTION_HP_V7,
  PROMOTION_KILLS_V7,
  NEUTRAL_ROLE_RULES_V7,
  RAMPAGE_ATTACKS_V7,
  BOOM_POPULATION_V7,
  MONUMENT_POPULATION_V7,
  OFFERING_MINIMUM_LEVEL_V7,
  OFFERING_POPULATION_V7,
  BOARD_SUMMONED_ROLE_IDS_V7,
  CULT_SUMMONED_ROLE_RULES_V7,
  RITUAL_MINIMUM_CHANTERS_V7,
  TENTACLE_LIFETIME_V7,
  SUMMONED_MECHANICAL_ROLES_V7,
  summonedUnitRoleMechanicsV7,
  summonedUnitRoleRuleV7,
  unitIsUnstoppableV7,
  unitRoleMechanicsV7,
  unitRoleRuleV7,
  cityRewardCandidatesV7,
  cityRewardRecordMatchesLevelV7,
  dockPopulationV7,
  holePopulationV7,
  isFishingHoleImprovementV7,
  swimEntryV7,
  effectiveRoleRuleV7,
  eggMaxHpOptionsV7,
  factionHasFavourV7,
  FAVOUR_CAP_V7,
  factionTreeIdV7,
  gravesEnabledV7,
  growthStageForKillsV7,
  roleMechanicsV7,
  type RoleMechanicsV7,
  factionTreeV7,
} from "../rules/ruleset-v7";
import { ACHIEVEMENT_REQUIRED_TECH_V7 } from "./achievements";
import { isEggActivationV7 } from "./eggs";
import {
  ACHIEVEMENT_IDS_V7,
  BIOME_IDS_V7,
  CURIOSITY_KINDS_V7,
  FACTION_IDS_V7,
  MISSION_OUTCOME_CAUSES_V7,
  MISSION_WIN_CAUSES_V7,
  NEUTRAL_BREEDS_V7,
  IMPROVEMENT_IDS_V7,
  RESOURCE_IDS_V7,
  REWARD_IDS_V7,
  RITUAL_KINDS_V7,
  RULESET_7_ID,
  isHumanSeatV7,
  isHumanPlayerIdV7,
  type RitualKindV7,
  TECHNOLOGY_IDS_V7,
  TERRAIN_IDS_V7,
  UNIT_ROLE_IDS_V7,
  NEUTRAL_OWNER_ID_V7,
  isNavalRoleV7,
  isDaemonBreedV7,
  isNeutralOwnerV7,
  isWildBreedV7,
  type MonsterStateV7,
  type NeutralBreedV7,
  isAfloatFormV7,
  type BoardStateV7,
  type AchievementEntitlementV7,
  type AchievementIdV7,
  type BarricadeV7,
  type BittenStatusV7,
  type BurrowedEntryV7,
  type FrozenStatusV7,
  type CityRewardRecordV7,
  type CityStateV7,
  type HeldRewardUnitV7,
  type CandyStatusEntryV7,
  type CoordV7,
  type CrumbsV7,
  type CultStateV7,
  type CuriosityKindV7,
  type CuriosityV7,
  type SugarRushStatusV7,
  type EggStatusV7,
  type FactionIdV7,
  type GameStateV7,
  type GiantsStateV7,
  type IceTileV7,
  type ImprovementIdV7,
  type MatchOutcomeV7,
  type MatchSetupV7,
  type NinthUnitStateV7,
  type PendingChoiceV7,
  type PlagueStatusV7,
  type PlayerStateV7,
  type PopulationContributionSourceV7,
  type PopulationContributionV7,
  type RandomStateV7,
  type ResourceIdV7,
  type RewardIdV7,
  type ScoreLedgerEntryV7,
  type ShieldStatusV7,
  type TechnologyIdV7,
  type MindControlledStatusV7,
  type BloodDebtV7,
  type MothershipBeamsV7,
  type TileStateV7,
  type UnitActivationV7,
  type SummonedRoleIdV7,
  type UnitRoleIdV7,
  type UnitStateV7,
} from "./types";
import { PLAYER_COLORS_V7 } from "./types";
import { PLAGUE_DURATION_TURNS_V7 } from "./afflictions";
import {
  BIGFOOT_MINIMUM_WIDTH_V7,
  CURIOSITY_CENTER_DISTANCE_V7,
  GATES_MINIMUM_WIDTH_V7,
  GOLD_CLAIM_MINIMUM_WIDTH_V7,
  GOLD_CLAIM_TOTAL_V7,
  MONSTER_HOME_RADIUS_V7,
  MONSTER_MINIMUM_WIDTH_V7,
  MOON_GUN_MINIMUM_WIDTH_V7,
  SEA_SERPENT_AREA_RADIUS_V7,
  SEA_SERPENT_MINIMUM_WIDTH_V7,
  TESLA_MINIMUM_WIDTH_V7,
  bigfootHabitatV7,
  curiosityTerrainLegalV7,
  curiosityTilesV7,
  guardCampKindV7,
  isGuardBreedV7,
  setupHasCuriositiesV7,
  authoredCuriositiesV7,
} from "./curiosities";
import { ledgerValidV7 } from "./ledger";
import { missionDefinitionV7 } from "./missions/index";
import { parseMatchSetupV7 } from "./setup";
import { legacyScoreLedgerV7, scoreLedgerShapeValidV7 } from "./score";
import { spatialContributionAtV7 } from "./spatial-economy";
import {
  cooperativeAlliesV7,
  harbourPopulationForV7,
  rewardCandidatesForLevelV7,
  roadPopulationReaderV7,
  underTheIceForV7,
} from "./economy";
import {
  compareCoordsV7,
  hasExactKeysV7,
  isDenseArrayV7,
  isNonNegativeSafeIntegerV7,
  isPositiveSafeIntegerV7,
  isSafeIntegerV7,
  isUint32V7,
  parseCityIdV7,
  parseCoordV7,
  parseOrderedStringsV7,
  parsePlayerIdV7,
  parseStrictlyAscendingIdsV7,
  parseUnitIdV7,
  sameCoordV7,
} from "./schema";

const STATE_KEYS = [
  "activeSeatIndex",
  "barricades",
  "beamedThisTurn",
  "berserkThisTurn",
  "bitten",
  "board",
  "bombedThisTurn",
  "burrowed",
  "cities",
  "commandIndex",
  // The Martian strength pass (`pulp_wars-bxpj`, 7r145) retired `cooling`
  // and `mindControlCooldowns`.
  "crumbs",
  // The Cultists (docs/product/RULESET_7_CULTISTS.md section 3).
  "cult",
  "curiosities",
  "eggs",
  "feastedThisTurn",
  "frozen",
  "giants",
  "glazedThisTurn",
  "graves",
  "humanPlayerId",
  "huntedThisTurn",
  "ice",
  "monsters",
  "nextEntityId",
  "ninthUnit",
  "outcome",
  "pendingChoices",
  "plagued",
  "players",
  "populationContributions",
  "random",
  "round",
  "rulesetId",
  "schemaVersion",
  // Score and modes (docs/product/RULESET_7_SCORE_AND_STARS.md section 3.3).
  "scoreLedger",
  "setup",
  "shields",
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): the stored Snow.
  "snow",
  "splattedThisTurn",
  "stuck",
  "sugarRush",
  "surfacedThisTurn",
  "mindControlled",
  "terrorThisTurn",
  "toothache",
  "tossedThisTurn",
  "tractorUsedThisTurn",
  "treasureChests",
  "turnOrder",
  "units",
] as const;
/**
 * Score and modes (section 3.3): a state stored before the score has no
 * `scoreLedger`; it loads with the legacy ledger (`legacyScoreLedgerV7`).
 */
const STATE_KEYS_WITHOUT_LEDGER = STATE_KEYS.filter(
  (key) => key !== "scoreLedger",
);

const PREREQUISITE: Readonly<Partial<Record<TechnologyIdV7, TechnologyIdV7>>> =
  {
    FARMING: "GATHERING",
    MILLING: "FARMING",
    ADMINISTRATION: "GATHERING",
    PLANNING: "ADMINISTRATION",
    FORESTRY: "HUNTING",
    SAWMILLING: "FORESTRY",
    MARKSMANSHIP: "HUNTING",
    FIELDCRAFT: "MARKSMANSHIP",
    ROADS: "SCOUTING",
    COMMERCE: "ROADS",
    RAIDING: "SCOUTING",
    CHIVALRY: "RAIDING",
    ENGINEERING: "DRILL",
    METALLURGY: "ENGINEERING",
    FORTIFICATION: "DRILL",
    EXPLOSIVES: "FORTIFICATION",
    NAVIGATION: "SHORECRAFT",
    NAVAL_ENGINEERING: "NAVIGATION",
    // The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 2).
    SEAMANSHIP: "SHORECRAFT",
    SUBMERSIBLES: "SEAMANSHIP",
  };

export function parseGameStateV7(input: unknown): GameStateV7 | null {
  const storedLedger =
    typeof input === "object" &&
    input !== null &&
    Object.prototype.hasOwnProperty.call(input, "scoreLedger");
  // Mission waves (`pulp_wars-hmyk.35`): the optional held waves.
  const storedHeld =
    typeof input === "object" &&
    input !== null &&
    Object.prototype.hasOwnProperty.call(input, "heldWaves");
  // `pulp_wars-eg3k` (7r146): the optional Mothership beam counts.
  const storedBeams =
    typeof input === "object" &&
    input !== null &&
    Object.prototype.hasOwnProperty.call(input, "mothershipBeams");
  // The Ledger (`pulp_wars-v0uy`, 7r155): the optional blood debts.
  const storedDebts =
    typeof input === "object" &&
    input !== null &&
    Object.prototype.hasOwnProperty.call(input, "bloodDebts");
  const keys = storedLedger ? STATE_KEYS : STATE_KEYS_WITHOUT_LEDGER;
  if (
    !hasExactKeysV7(input, [
      ...keys,
      ...(storedHeld ? ["heldWaves"] : []),
      ...(storedBeams ? ["mothershipBeams"] : []),
      ...(storedDebts ? ["bloodDebts"] : []),
    ]) ||
    input.schemaVersion !== 7 ||
    input.rulesetId !== RULESET_7_ID
  )
    return null;
  const setup = parseMatchSetupV7(input.setup);
  const random = parseRandom(input.random);
  const humanPlayerId = parsePlayerIdV7(input.humanPlayerId);
  const board = setup === null ? null : parseBoard(input.board, setup.width);
  const players =
    setup === null ? null : parsePlayers(input.players, setup.factions);
  const cities = parseCities(input.cities);
  const storedContributions = parseContributions(input.populationContributions);
  // pulp_wars-d8xm: every Monument names its builder's faction.
  const contributions =
    storedContributions === null || players === null || cities === null
      ? null
      : monumentBuildersMigratedV7(storedContributions, cities, players);
  // The Mind Control revision (section 2.1): a unit's role rule resolves
  // through its kind, so the controlled list is read first.
  const mindControlled = parseMindControlled(input.mindControlled);
  // Map curiosities (section 6): a Shrine promotes without the kills.
  const shrinePromotions = setup !== null && setupHasCuriositiesV7(setup);
  // Map curiosities (section 10.2): the Monsters, read before the units so
  // that exactly the listed units may have the neutral owner.
  const monsters = setup === null ? null : parseMonsters(input.monsters, setup);
  const units =
    players === null || mindControlled === null || monsters === null
      ? null
      : parseUnits(
          input.units,
          players,
          mindControlled,
          shrinePromotions,
          new Map(monsters.map((entry) => [entry.unitId, entry.breed])),
        );
  const treasureChests = parseSortedCoords(input.treasureChests);
  const curiosities =
    setup === null || board === null || treasureChests === null
      ? null
      : parseCuriosities(input.curiosities, setup, board, treasureChests);
  // The frozen sea (naval branch section 8.3): the ice tiles.
  const ice = parseIce(input.ice);
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): the stored Snow.
  const snow = parseSortedCoords(input.snow);
  const graves = parseSortedCoords(input.graves);
  const plagued = parsePlagued(input.plagued);
  const bitten = parseBitten(input.bitten);
  const eggs = parseEggs(input.eggs);
  const shields = parseShields(input.shields);
  const frozen = parseFrozen(input.frozen);
  // The Dwarf revision (section 5.2): the burrowed units and the two
  // per-turn lists; the cross references are checked below.
  const burrowed =
    players === null || mindControlled === null
      ? null
      : parseBurrowed(
          input.burrowed,
          players,
          mindControlled,
          shrinePromotions,
        );
  const surfacedThisTurn = parseSortedUnitIds(input.surfacedThisTurn);
  const bombedThisTurn = parseSortedUnitIds(input.bombedThisTurn);
  // The Martian balance revision (`pulp_wars-1wy.3`): the per-turn lists of
  // beamed passengers and used free Tractor Beams.
  const beamedThisTurn = parseSortedUnitIds(input.beamedThisTurn);
  const tractorUsedThisTurn = parseSortedUnitIds(input.tractorUsedThisTurn);
  const mothershipBeams = storedBeams
    ? parseMothershipBeams(input.mothershipBeams)
    : undefined;
  const bloodDebts = storedDebts
    ? parseBloodDebts(input.bloodDebts)
    : undefined;
  // The Candy revision (docs/product/RULESET_7_CANDY.md section 13): the
  // four Candy lists; the cross references are checked below.
  const sugarRush = parseSugarRush(input.sugarRush);
  const crumbs = parseCrumbs(input.crumbs);
  const splattedThisTurn = parseSortedUnitIds(input.splattedThisTurn);
  const tossedThisTurn = parseSortedUnitIds(input.tossedThisTurn);
  // The Candy redesign (docs/product/RULESET_7_CANDY_REDESIGN.md section
  // 12): Stuck, Toothache, and the Glaze; the cross references are checked
  // below.
  const stuck = parseCandyStatusEntries(input.stuck);
  const toothache = parseCandyStatusEntries(input.toothache);
  const glazedThisTurn = parseSortedCoords(input.glazedThisTurn);
  // The Dinosaur pass, correction: the units hunted this turn (Pack Hunt).
  const huntedThisTurn = parseSortedUnitIds(input.huntedThisTurn);
  // Goblin explosions and Berserk (`pulp_wars-w49.35`): the Berserk units.
  const berserkThisTurn = parseSortedUnitIds(input.berserkThisTurn);
  // The Vampire and Banshee rework (`pulp_wars-ty6i`): Terror and Feast.
  const terrorThisTurn = parseSortedUnitIds(input.terrorThisTurn);
  const feastedThisTurn = parseSortedUnitIds(input.feastedThisTurn);
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the stored state of the new
  // units' mechanics; the cross references are checked below.
  const ninthUnit = parseNinthUnit(input.ninthUnit);
  // Dwarf crowd control (`pulp_wars-w49.33`): the Barricades; the cross
  // references are checked below.
  const barricades = parseBarricades(input.barricades);
  // The giants' signatures (docs/product/RULESET_7_GIANTS.md section 6.2):
  // the held victims, parsed like units; the cross references below.
  const giants =
    players === null || mindControlled === null
      ? null
      : parseGiants(input.giants, players, mindControlled, shrinePromotions);
  // The Cultists (docs/product/RULESET_7_CULTISTS.md section 3): Favour;
  // the cross references are checked below.
  const cult = parseCult(input.cult);
  // Score and modes (section 3.3): the score ledger; checked below.
  const storedScoreLedger = storedLedger
    ? parseScoreLedger(input.scoreLedger)
    : undefined;
  const choices = parseChoices(input.pendingChoices);
  const outcome = parseOutcome(input.outcome);
  const turnOrder = parsePlayerIdSequence(input.turnOrder);
  const heldWaves =
    storedHeld && setup !== null
      ? parseHeldWaves(input.heldWaves, setup)
      : undefined;
  if (
    setup === null ||
    random === null ||
    humanPlayerId === null ||
    board === null ||
    players === null ||
    cities === null ||
    contributions === null ||
    units === null ||
    treasureChests === null ||
    curiosities === null ||
    ice === null ||
    snow === null ||
    monsters === null ||
    graves === null ||
    plagued === null ||
    bitten === null ||
    eggs === null ||
    shields === null ||
    mindControlled === null ||
    frozen === null ||
    burrowed === null ||
    surfacedThisTurn === null ||
    bombedThisTurn === null ||
    beamedThisTurn === null ||
    tractorUsedThisTurn === null ||
    mothershipBeams === null ||
    bloodDebts === null ||
    sugarRush === null ||
    crumbs === null ||
    splattedThisTurn === null ||
    tossedThisTurn === null ||
    stuck === null ||
    toothache === null ||
    glazedThisTurn === null ||
    huntedThisTurn === null ||
    berserkThisTurn === null ||
    terrorThisTurn === null ||
    feastedThisTurn === null ||
    ninthUnit === null ||
    barricades === null ||
    giants === null ||
    cult === null ||
    storedScoreLedger === null ||
    heldWaves === null ||
    choices === null ||
    outcome === undefined ||
    turnOrder === null ||
    !isPositiveSafeIntegerV7(input.nextEntityId) ||
    !isNonNegativeSafeIntegerV7(input.commandIndex) ||
    !isPositiveSafeIntegerV7(input.round) ||
    !isNonNegativeSafeIntegerV7(input.activeSeatIndex) ||
    input.activeSeatIndex >= turnOrder.length
  )
    return null;
  const scoreLedger =
    storedScoreLedger ??
    legacyScoreLedgerV7({
      players,
      cities,
      board,
      units,
      burrowed,
      mindControlled,
    });
  if (
    canonicalJson(setup) !== canonicalJson(input.setup) ||
    !scoreLedgerShapeValidV7(scoreLedger, players) ||
    players[0]?.controller !== "HUMAN" ||
    players[0]?.id !== humanPlayerId ||
    players[0]?.color !== setup.humanColor ||
    // Online multiplayer (`pulp_wars-eqc6.1`): every human seat of the
    // setup (seat 0 alone without `humanSeats`) is `HUMAN`, every other `AI`.
    players.some(
      (player) =>
        player.controller !==
        (isHumanSeatV7(setup, player.seat) ? "HUMAN" : "AI"),
    ) ||
    !sameSet(
      turnOrder,
      players.map((player) => player.id),
    ) ||
    !validateCrossReferences({
      board,
      players,
      cities,
      contributions,
      units,
      treasureChests,
      monsters,
      graves,
      plagued,
      bitten,
      eggs,
      shields,
      mindControlled,
      frozen,
      burrowed,
      surfacedThisTurn,
      bombedThisTurn,
      beamedThisTurn,
      tractorUsedThisTurn,
      ...(mothershipBeams === undefined ? {} : { mothershipBeams }),
      ...(bloodDebts === undefined ? {} : { bloodDebts }),
      sugarRush,
      crumbs,
      splattedThisTurn,
      tossedThisTurn,
      stuck,
      toothache,
      glazedThisTurn,
      huntedThisTurn,
      berserkThisTurn,
      terrorThisTurn,
      feastedThisTurn,
      ninthUnit,
      barricades,
      giants,
      cult,
      curiosities,
      ice,
      snow,
      choices,
      outcome,
      humanPlayerId,
      activePlayerId: turnOrder[input.activeSeatIndex] as PlayerId,
      nextEntityId: input.nextEntityId,
      round: input.round,
      setup,
    })
  )
    return null;
  return {
    schemaVersion: 7,
    rulesetId: RULESET_7_ID,
    setup,
    random,
    humanPlayerId,
    nextEntityId: input.nextEntityId,
    commandIndex: input.commandIndex,
    round: input.round,
    activeSeatIndex: input.activeSeatIndex,
    turnOrder,
    board,
    players,
    cities,
    populationContributions: contributions,
    units,
    treasureChests,
    curiosities,
    ice,
    snow,
    monsters,
    graves,
    plagued,
    bitten,
    eggs,
    shields,
    mindControlled,
    frozen,
    burrowed,
    surfacedThisTurn,
    bombedThisTurn,
    beamedThisTurn,
    tractorUsedThisTurn,
    ...(mothershipBeams === undefined ? {} : { mothershipBeams }),
    ...(bloodDebts === undefined ? {} : { bloodDebts }),
    sugarRush,
    crumbs,
    splattedThisTurn,
    tossedThisTurn,
    stuck,
    toothache,
    glazedThisTurn,
    huntedThisTurn,
    berserkThisTurn,
    terrorThisTurn,
    feastedThisTurn,
    ninthUnit,
    barricades,
    giants,
    cult,
    scoreLedger,
    ...(heldWaves === undefined ? {} : { heldWaves }),
    pendingChoices: choices,
    outcome,
  };
}

/**
 * Mission waves (`pulp_wars-hmyk.35`): a stored `heldWaves` is a non-empty,
 * strictly ascending list of wave indices of the setup's mission (the key
 * is absent when no wave is held).
 */
function parseHeldWaves(
  input: unknown,
  setup: MatchSetupV7,
): readonly number[] | null {
  const mission =
    setup.mapType === "MISSION" && setup.mission !== undefined
      ? missionDefinitionV7(setup.mission)
      : null;
  const count = mission?.reinforcements?.length ?? 0;
  if (
    !Array.isArray(input) ||
    !isDenseArrayV7(input) ||
    input.length === 0 ||
    !input.every(
      (index, at): boolean =>
        isNonNegativeSafeIntegerV7(index) &&
        index < count &&
        (at === 0 || (input[at - 1] as number) < index),
    )
  )
    return null;
  return input as readonly number[];
}

export function canonicalGameStateJsonV7(input: unknown): string {
  const state = parseGameStateV7(input);
  if (state === null) throw new TypeError("Invalid ruleset-7 game state");
  return canonicalJson(state);
}

export function canonicalGameStateHashV7(input: unknown): string {
  const state = parseGameStateV7(input);
  if (state === null) throw new TypeError("Invalid ruleset-7 game state");
  return canonicalHash(state);
}

function parseRandom(input: unknown): RandomStateV7 | null {
  return hasExactKeysV7(input, ["algorithm", "version", "state"]) &&
    input.algorithm === "MULBERRY32" &&
    input.version === 1 &&
    isUint32V7(input.state)
    ? { algorithm: "MULBERRY32", version: 1, state: input.state }
    : null;
}

function parseBoard(
  input: unknown,
  size: BoardStateV7["width"],
): BoardStateV7 | null {
  if (
    !hasExactKeysV7(input, ["width", "height", "tiles"]) ||
    input.width !== size ||
    input.height !== size ||
    !isDenseArrayV7(input.tiles) ||
    input.tiles.length !== size * size
  )
    return null;
  const tiles: TileStateV7[] = [];
  for (let index = 0; index < input.tiles.length; index += 1) {
    const tile = parseTile(input.tiles[index]);
    if (
      tile === null ||
      tile.at.x !== index % size ||
      tile.at.y !== Math.floor(index / size)
    )
      return null;
    tiles.push(tile);
  }
  return { width: size, height: size, tiles };
}

function parseTile(input: unknown): TileStateV7 | null {
  if (
    !hasExactKeysV7(input, [
      "at",
      "biome",
      "improvement",
      "fieldDefense",
      "resource",
      "road",
      "site",
      "terrain",
      "territoryCityId",
    ]) ||
    !(
      input.biome === null ||
      BIOME_IDS_V7.includes(input.biome as Exclude<TileStateV7["biome"], null>)
    ) ||
    !TERRAIN_IDS_V7.includes(input.terrain as TileStateV7["terrain"]) ||
    (input.resource !== null &&
      !RESOURCE_IDS_V7.includes(input.resource as ResourceIdV7)) ||
    (input.improvement !== null &&
      !IMPROVEMENT_IDS_V7.includes(input.improvement as ImprovementIdV7)) ||
    typeof input.road !== "boolean" ||
    typeof input.fieldDefense !== "boolean" ||
    (input.site !== null &&
      input.site !== "CAPITAL" &&
      input.site !== "VILLAGE" &&
      input.site !== "CITY")
  )
    return null;
  const at = parseCoordV7(input.at);
  const territory =
    input.territoryCityId === null
      ? null
      : parseCityIdV7(input.territoryCityId);
  if (at === null || (input.territoryCityId !== null && territory === null))
    return null;
  const terrain = input.terrain as TileStateV7["terrain"];
  const resource = input.resource as TileStateV7["resource"];
  const improvement = input.improvement as TileStateV7["improvement"];
  if (
    !resourceUnderImprovementAllowed(resource, improvement) ||
    (terrain === "SHALLOW_WATER" || terrain === "DEEP_WATER") !==
      (input.biome === null) ||
    !resourceMatchesTerrain(resource, terrain) ||
    !basicImprovementMatchesTerrain(improvement, terrain) ||
    // The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.6): an
    // Ice Folk building may stand on ice (`iceValid` checks the ice).
    (input.biome === null &&
      (input.road || input.fieldDefense || input.site !== null)) ||
    (input.site !== null &&
      (terrain !== "GRASS" ||
        resource !== null ||
        improvement !== null ||
        input.road)) ||
    // The Rift (RULESET_7_RIFT.md section 3): land with nothing on it.
    (terrain === "RIFT" &&
      (resource !== null ||
        improvement !== null ||
        input.road ||
        input.fieldDefense ||
        input.site !== null))
  )
    return null;
  return {
    at,
    biome: input.biome as TileStateV7["biome"],
    terrain,
    resource,
    improvement,
    road: input.road,
    fieldDefense: input.fieldDefense,
    site: input.site as TileStateV7["site"],
    territoryCityId: territory,
  };
}

function parsePlayers(
  input: unknown,
  factions: readonly FactionIdV7[],
): readonly PlayerStateV7[] | null {
  if (!isDenseArrayV7(input) || input.length !== factions.length) return null;
  const players: PlayerStateV7[] = [];
  for (let index = 0; index < input.length; index += 1) {
    const player = parsePlayer(input[index]);
    if (
      player === null ||
      player.seat !== index ||
      player.faction !== factions[index] ||
      (players.at(-1)?.id ?? 0) >= player.id
    )
      return null;
    players.push(player);
  }
  return players;
}

function parsePlayer(input: unknown): PlayerStateV7 | null {
  if (
    !hasExactKeysV7(input, [
      "coins",
      "color",
      "controller",
      "achievementEntitlements",
      "explored",
      "faction",
      "factionTreeId",
      "id",
      "originalCapitalCityId",
      "researchedTechs",
      "seat",
      "spoilsClaimedCityIds",
      "status",
    ]) ||
    !isNonNegativeSafeIntegerV7(input.seat) ||
    (input.controller !== "HUMAN" && input.controller !== "AI") ||
    !isColor(input.color) ||
    !FACTION_IDS_V7.includes(input.faction as FactionIdV7) ||
    input.factionTreeId !== factionTreeIdV7(input.faction as FactionIdV7) ||
    (input.status !== "ACTIVE" && input.status !== "ELIMINATED") ||
    !isNonNegativeSafeIntegerV7(input.coins)
  )
    return null;
  const id = parsePlayerIdV7(input.id);
  const originalCapitalCityId = parseCityIdV7(input.originalCapitalCityId);
  const researched = parseOrderedStringsV7(
    input.researchedTechs,
    TECHNOLOGY_IDS_V7,
  );
  // A faction's starting technologies need no prerequisite (the Cult's
  // Leadership is known without Gathering, `pulp_wars-vt9k`, 7r157); every
  // other technology was researched, so its prerequisite is owned.
  const { startingTechIds } = factionTreeV7(input.faction as FactionIdV7);
  const explored = parseSortedCoords(input.explored);
  const spoils = parseStrictlyAscendingIdsV7(
    input.spoilsClaimedCityIds,
    parseCityIdV7,
  );
  const achievementEntitlements = parseAchievementEntitlements(
    input.achievementEntitlements,
  );
  if (
    id === null ||
    originalCapitalCityId === null ||
    researched === null ||
    explored === null ||
    spoils === null ||
    achievementEntitlements === null ||
    achievementEntitlements.some((entitlement) => {
      // Revision 21: an achievement without an enabling technology (`null`)
      // may be unlocked whatever is researched.
      const required = ACHIEVEMENT_REQUIRED_TECH_V7[entitlement.achievement];
      return (
        entitlement.unlocked &&
        required !== null &&
        !researched.includes(required)
      );
    }) ||
    researched.some((tech) => {
      const required = PREREQUISITE[tech];
      return (
        required !== undefined &&
        !researched.includes(required) &&
        !startingTechIds.includes(tech)
      );
    })
  )
    return null;
  return {
    id,
    seat: input.seat,
    controller: input.controller,
    color: input.color,
    faction: input.faction as FactionIdV7,
    factionTreeId: factionTreeIdV7(input.faction as FactionIdV7),
    status: input.status,
    coins: input.coins,
    researchedTechs: researched,
    explored,
    spoilsClaimedCityIds: spoils,
    achievementEntitlements,
    originalCapitalCityId,
  };
}

function parseAchievementEntitlements(
  input: unknown,
): readonly AchievementEntitlementV7[] | null {
  if (!isDenseArrayV7(input) || input.length !== ACHIEVEMENT_IDS_V7.length)
    return null;
  const values: AchievementEntitlementV7[] = [];
  for (let index = 0; index < input.length; index += 1) {
    const candidate = input[index];
    if (
      !hasExactKeysV7(candidate, ["achievement", "spent", "unlocked"]) ||
      candidate.achievement !== ACHIEVEMENT_IDS_V7[index] ||
      typeof candidate.unlocked !== "boolean" ||
      typeof candidate.spent !== "boolean" ||
      (candidate.spent && !candidate.unlocked)
    )
      return null;
    values.push({
      achievement: candidate.achievement as AchievementIdV7,
      unlocked: candidate.unlocked,
      spent: candidate.spent,
    });
  }
  return values;
}

function parseCities(input: unknown): readonly CityStateV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const cities: CityStateV7[] = [];
  for (const candidate of input) {
    const city = parseCity(candidate);
    if (city === null || (cities.at(-1)?.id ?? 0) >= city.id) return null;
    cities.push(city);
  }
  return cities;
}

function parseCity(input: unknown): CityStateV7 | null {
  // The giants' signatures (RULESET_7_GIANTS.md section 6.7): `wallsRazed`
  // is present only as `true`, and only in a city that took the Walls.
  const razed =
    typeof input === "object" &&
    input !== null &&
    Object.hasOwn(input, "wallsRazed");
  // The Cultists (RULESET_7_CULTISTS.md section 5.3): `offeredPopulation` is
  // present only as a positive multiple of an Offering's population, and
  // only in a city of the level that may make one.
  const offered =
    typeof input === "object" &&
    input !== null &&
    Object.hasOwn(input, "offeredPopulation");
  // Reward placement (`pulp_wars-spue`, 7r111, RULESET_7_CURRENT.md section
  // 4.6): `heldRewardUnits` is present only when not empty.
  const held =
    typeof input === "object" &&
    input !== null &&
    Object.hasOwn(input, "heldRewardUnits");
  if (
    !hasExactKeysV7(input, [
      "at",
      "cityActionAvailable",
      "economicPopulation",
      "expanded",
      "landGrantUsed",
      "id",
      "isCapital",
      "level",
      "ownerId",
      "permanentPopulation",
      "population",
      "rewards",
      ...(razed ? ["wallsRazed"] : []),
      ...(offered ? ["offeredPopulation"] : []),
      ...(held ? ["heldRewardUnits"] : []),
    ]) ||
    (razed && input.wallsRazed !== true) ||
    (offered &&
      (!isPositiveSafeIntegerV7(input.offeredPopulation) ||
        input.offeredPopulation % OFFERING_POPULATION_V7 !== 0 ||
        !isPositiveSafeIntegerV7(input.level) ||
        input.level < OFFERING_MINIMUM_LEVEL_V7)) ||
    !isPositiveSafeIntegerV7(input.level) ||
    !isNonNegativeSafeIntegerV7(input.permanentPopulation) ||
    !isNonNegativeSafeIntegerV7(input.economicPopulation) ||
    !isSafeIntegerV7(input.population) ||
    typeof input.isCapital !== "boolean" ||
    typeof input.expanded !== "boolean" ||
    typeof input.landGrantUsed !== "boolean" ||
    typeof input.cityActionAvailable !== "boolean"
  )
    return null;
  const id = parseCityIdV7(input.id);
  const owner = parsePlayerIdV7(input.ownerId);
  const at = parseCoordV7(input.at);
  const rewards = parseRewards(input.rewards);
  const spent = growthSpent(input.level);
  const offeredPopulation = offered ? (input.offeredPopulation as number) : 0;
  const heldRewardUnits =
    held && rewards !== null
      ? parseHeldRewardUnits(input.heldRewardUnits, rewards)
      : null;
  if (
    (held && heldRewardUnits === null) ||
    id === null ||
    owner === null ||
    at === null ||
    rewards === null ||
    spent === null ||
    (razed && !rewards.some((record) => record.reward === "WALLS")) ||
    input.population !==
      input.permanentPopulation +
        input.economicPopulation -
        spent -
        offeredPopulation ||
    input.population >= input.level + 1
  )
    return null;
  return {
    id,
    ownerId: owner,
    at,
    level: input.level,
    permanentPopulation: input.permanentPopulation,
    economicPopulation: input.economicPopulation,
    population: input.population,
    isCapital: input.isCapital,
    expanded: input.expanded,
    landGrantUsed: input.landGrantUsed,
    cityActionAvailable: input.cityActionAvailable,
    rewards,
    ...(razed ? { wallsRazed: true as const } : {}),
    ...(offered ? { offeredPopulation } : {}),
    ...(heldRewardUnits !== null ? { heldRewardUnits } : {}),
  };
}

/**
 * Reward placement (section 4.6): a city's held reward units, not empty,
 * by `reachedLevel`; each is the unit of a reward the city took at that
 * level (the Militia's `FIGHTER`, at most two; the Scouts' `RAIDER`; the
 * giant's `JUGGERNAUT`).
 */
function parseHeldRewardUnits(
  input: unknown,
  rewards: readonly CityRewardRecordV7[],
): readonly HeldRewardUnitV7[] | null {
  if (!isDenseArrayV7(input) || input.length === 0) return null;
  const values: HeldRewardUnitV7[] = [];
  for (const candidate of input) {
    if (
      !hasExactKeysV7(candidate, ["reachedLevel", "role"]) ||
      !isPositiveSafeIntegerV7(candidate.reachedLevel)
    )
      return null;
    const level = candidate.reachedLevel;
    const reward = rewards.find((record) => record.reachedLevel === level);
    const role =
      reward?.reward === "MILITIA"
        ? "FIGHTER"
        : reward?.reward === "SURVEY"
          ? "RAIDER"
          : reward?.reward === "JUGGERNAUT"
            ? "JUGGERNAUT"
            : null;
    const earlier = values.filter((item) => item.reachedLevel === level).length;
    if (
      role === null ||
      candidate.role !== role ||
      (values.at(-1)?.reachedLevel ?? 0) > level ||
      earlier >= (role === "FIGHTER" ? 2 : 1)
    )
      return null;
    values.push({ reachedLevel: level, role });
  }
  return values;
}

function parseRewards(input: unknown): readonly CityRewardRecordV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: CityRewardRecordV7[] = [];
  let prior = 1;
  for (const candidate of input) {
    if (
      !hasExactKeysV7(candidate, ["reachedLevel", "reward"]) ||
      !isPositiveSafeIntegerV7(candidate.reachedLevel) ||
      candidate.reachedLevel !== prior + 1 ||
      !REWARD_IDS_V7.includes(candidate.reward as RewardIdV7) ||
      !rewardMatchesLevel(
        candidate.reward as RewardIdV7,
        candidate.reachedLevel,
      )
    )
      return null;
    values.push({
      reachedLevel: candidate.reachedLevel,
      reward: candidate.reward as RewardIdV7,
    });
    prior = candidate.reachedLevel;
  }
  return values;
}

/**
 * A Monument source as a stored state may hold it: without its builder's
 * faction when the state was written by hand or before the field existed
 * (pulp_wars-d8xm migrates it, `monumentBuildersMigratedV7`).
 */
type StoredContributionSourceV7 =
  | Exclude<PopulationContributionSourceV7, { kind: "MONUMENT" }>
  | (Omit<
      Extract<PopulationContributionSourceV7, { kind: "MONUMENT" }>,
      "builderFaction"
    > & { readonly builderFaction?: FactionIdV7 });

type StoredContributionV7 = Omit<PopulationContributionV7, "source"> & {
  readonly source: StoredContributionSourceV7;
};

/**
 * The builder of every Monument (pulp_wars-d8xm, the user 2026-10-25: a
 * Monument's look is fixed by the faction that built it for the rest of the
 * match). A stored Monument without `builderFaction` is read as built by
 * its current owner's faction; when that faction has no seat left that spent
 * the achievement (the cross-reference check below allows no more
 * Monuments of an achievement and faction than such seats), the first seat
 * in player order whose faction still has one. Deterministic, in
 * contribution order; a Monument whose city is unknown is left to the
 * cross-reference check (null).
 */
function monumentBuildersMigratedV7(
  contributions: readonly StoredContributionV7[],
  cities: readonly CityStateV7[],
  players: readonly PlayerStateV7[],
): readonly PopulationContributionV7[] | null {
  const slot = (achievement: AchievementIdV7, faction: FactionIdV7) =>
    `${achievement}:${faction}`;
  const spare = new Map<string, number>();
  for (const player of players)
    for (const entitlement of player.achievementEntitlements)
      if (entitlement.spent) {
        const at = slot(entitlement.achievement, player.faction);
        spare.set(at, (spare.get(at) ?? 0) + 1);
      }
  for (const { source } of contributions)
    if (source.kind === "MONUMENT" && source.builderFaction !== undefined) {
      const at = slot(source.achievement, source.builderFaction);
      spare.set(at, (spare.get(at) ?? 0) - 1);
    }
  const migrated: PopulationContributionV7[] = [];
  for (const contribution of contributions) {
    const { source } = contribution;
    if (source.kind !== "MONUMENT" || source.builderFaction !== undefined) {
      migrated.push(contribution as PopulationContributionV7);
      continue;
    }
    const ownerId = cities.find(
      (city) => city.id === contribution.cityId,
    )?.ownerId;
    const owner = players.find((player) => player.id === ownerId);
    if (owner === undefined) return null;
    const funded = (faction: FactionIdV7) =>
      (spare.get(slot(source.achievement, faction)) ?? 0) > 0;
    const builderFaction = funded(owner.faction)
      ? owner.faction
      : (players.find((player) => funded(player.faction))?.faction ??
        owner.faction);
    const at = slot(source.achievement, builderFaction);
    spare.set(at, (spare.get(at) ?? 0) - 1);
    migrated.push({ ...contribution, source: { ...source, builderFaction } });
  }
  return migrated;
}

function parseContributions(
  input: unknown,
): readonly StoredContributionV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: StoredContributionV7[] = [];
  for (const candidate of input) {
    if (
      !hasExactKeysV7(candidate, [
        "amount",
        "category",
        "cityId",
        "id",
        "source",
      ]) ||
      !isPositiveSafeIntegerV7(candidate.id) ||
      !isNonNegativeSafeIntegerV7(candidate.amount) ||
      (candidate.category !== "PERMANENT" && candidate.category !== "LIVE")
    )
      return null;
    const city = parseCityIdV7(candidate.cityId);
    const source = parseContributionSource(candidate.source);
    if (
      city === null ||
      source === null ||
      (candidate.category === "PERMANENT") !==
        (source.kind === "RESOURCE_ACTION" || source.kind === "CITY_REWARD") ||
      (candidate.category === "PERMANENT" &&
        candidate.amount !==
          (source.kind === "CITY_REWARD" ? BOOM_POPULATION_V7 : 1)) ||
      (source.kind === "MONUMENT" &&
        candidate.amount !== MONUMENT_POPULATION_V7) ||
      (source.kind === "IMPROVEMENT" && source.improvement === "MARKET") ||
      (values.at(-1)?.id ?? 0) >= candidate.id
    )
      return null;
    values.push({
      id: candidate.id,
      cityId: city,
      category: candidate.category,
      amount: candidate.amount,
      source,
    });
  }
  return values;
}

function parseContributionSource(
  input: unknown,
): StoredContributionSourceV7 | null {
  if (
    hasExactKeysV7(input, ["action", "at", "kind"]) &&
    input.kind === "RESOURCE_ACTION" &&
    (input.action === "HARVEST_FRUIT" ||
      input.action === "HUNT_GAME" ||
      input.action === "HARVEST_FISH" ||
      // Tuning 1 (7r46): the permanent population of a Blast Mountain.
      input.action === "BLAST_MOUNTAIN")
  ) {
    const at = parseCoordV7(input.at);
    return at === null
      ? null
      : { kind: "RESOURCE_ACTION", action: input.action, at };
  }
  // The builder's faction (bead pulp_wars-eu3r.3) is present on every
  // Monument a `BUILD_MONUMENT` places; a state written by hand or before
  // it may have none, and is migrated (monumentBuildersMigratedV7).
  const builder =
    typeof input === "object" &&
    input !== null &&
    Object.hasOwn(input, "builderFaction");
  if (
    hasExactKeysV7(input, [
      "achievement",
      "at",
      "kind",
      ...(builder ? ["builderFaction"] : []),
    ]) &&
    input.kind === "MONUMENT" &&
    ACHIEVEMENT_IDS_V7.includes(input.achievement as never) &&
    (!builder || FACTION_IDS_V7.includes(input.builderFaction as FactionIdV7))
  ) {
    const at = parseCoordV7(input.at);
    return at === null
      ? null
      : {
          kind: "MONUMENT",
          achievement: input.achievement as AchievementIdV7,
          at,
          ...(builder
            ? { builderFaction: input.builderFaction as FactionIdV7 }
            : {}),
        };
  }
  if (
    hasExactKeysV7(input, ["at", "improvement", "kind"]) &&
    input.kind === "IMPROVEMENT" &&
    IMPROVEMENT_IDS_V7.includes(input.improvement as ImprovementIdV7) &&
    input.improvement !== "MONUMENT"
  ) {
    const at = parseCoordV7(input.at);
    return at === null
      ? null
      : {
          kind: "IMPROVEMENT",
          improvement: input.improvement as ImprovementIdV7,
          at,
        };
  }
  if (
    hasExactKeysV7(input, ["at", "kind", "reachedLevel", "reward"]) &&
    input.kind === "CITY_REWARD" &&
    input.reward === "BOOM" &&
    input.reachedLevel === 4
  ) {
    const at = parseCoordV7(input.at);
    return at === null
      ? null
      : { kind: "CITY_REWARD", reward: "BOOM", reachedLevel: 4, at };
  }
  return null;
}

function parseUnits(
  input: unknown,
  players: readonly PlayerStateV7[],
  mindControlled: readonly MindControlledStatusV7[],
  shrinePromotions: boolean,
  neutralUnitIds: ReadonlyMap<number, NeutralBreedV7>,
): readonly UnitStateV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: UnitStateV7[] = [];
  for (const candidate of input) {
    const unit = parseUnit(
      candidate,
      players,
      mindControlled,
      shrinePromotions,
      neutralUnitIds,
    );
    if (unit === null || (values.at(-1)?.id ?? 0) >= unit.id) return null;
    values.push(unit);
  }
  return values;
}

/**
 * One unit. `shrinePromotions` (map curiosities,
 * docs/product/RULESET_7_MAP_CURIOSITIES.md section 6): in a match whose
 * board can carry a Shrine, a veteran may have fewer than
 * `PROMOTION_KILLS_V7` kills (the Shrine promotes without them). Tuning 5
 * (`pulp_wars-w49.4`) removed Drill, the other promotion without kills.
 * `neutralUnitIds` (section 10.2): the units listed in `monsters`, exactly
 * the ones that have the neutral owner, with their breeds.
 */
function parseUnit(
  input: unknown,
  players: readonly PlayerStateV7[],
  mindControlled: readonly MindControlledStatusV7[],
  shrinePromotions: boolean,
  neutralUnitIds: ReadonlyMap<number, NeutralBreedV7>,
): UnitStateV7 | null {
  if (
    typeof input === "object" &&
    input !== null &&
    (input as { readonly ownerId?: unknown }).ownerId === NEUTRAL_OWNER_ID_V7
  )
    return parseNeutralUnit(input, neutralUnitIds);
  // The giants' signatures (Break Off, the user's change of 2026-10-09): a
  // Gingerbread Man carries `variant: "GINGERBREAD_MAN"`; no other unit has
  // the key. It is checked below: a land or embarked Candy `FIGHTER`.
  const variant =
    typeof input === "object" &&
    input !== null &&
    Object.hasOwn(input, "variant");
  // The Cultists (`pulp_wars-mch9.5`, RULESET_7_CULTISTS.md section 21.3):
  // a summoned unit carries `summoned`; no other unit has the key. It is
  // checked below: a land-form unit of a Cult seat with its summoned role's
  // mechanical role and maximum HP, no home city, never a veteran, never
  // mind-controlled.
  const summoned =
    typeof input === "object" &&
    input !== null &&
    Object.hasOwn(input, "summoned");
  // The Ledger (`pulp_wars-v0uy`, 7r155): a Clockwork Gunner an Engineer
  // assembled carries `assembled`; no other unit has the key. It is checked
  // below: a Dwarf `MARKSMAN`.
  const assembled =
    typeof input === "object" &&
    input !== null &&
    Object.hasOwn(input, "assembled");
  if (
    !hasExactKeysV7(input, [
      "activation",
      "at",
      "captureEligible",
      "homeCityId",
      "hp",
      "id",
      "kills",
      "maxHp",
      "ownerId",
      "role",
      "form",
      "veteran",
      ...(assembled ? ["assembled"] : []),
      ...(variant ? ["variant"] : []),
      ...(summoned ? ["summoned"] : []),
    ]) ||
    (variant && input.variant !== GINGERBREAD_MAN_VARIANT_V7) ||
    (assembled && (input.assembled !== true || variant || summoned)) ||
    (summoned &&
      (variant ||
        !BOARD_SUMMONED_ROLE_IDS_V7.includes(
          input.summoned as SummonedRoleIdV7,
        ))) ||
    !UNIT_ROLE_IDS_V7.includes(input.role as UnitRoleIdV7) ||
    !isPositiveSafeIntegerV7(input.hp) ||
    !isPositiveSafeIntegerV7(input.maxHp) ||
    input.hp > input.maxHp ||
    !isNonNegativeSafeIntegerV7(input.kills) ||
    typeof input.veteran !== "boolean" ||
    typeof input.captureEligible !== "boolean" ||
    (input.form !== "LAND" &&
      input.form !== "EMBARKED" &&
      input.form !== "NAVAL" &&
      input.form !== "EGG")
  )
    return null;
  const id = parseUnitIdV7(input.id);
  const owner = parsePlayerIdV7(input.ownerId);
  const home =
    input.homeCityId === null ? null : parseCityIdV7(input.homeCityId);
  const at = parseCoordV7(input.at);
  const activation = parseActivation(input.activation);
  const role = input.role as UnitRoleIdV7;
  // Revision 13: every role rule resolves through the owner's faction. The
  // Mind Control revision (section 2): through the unit's kind, the faction
  // of its original owner while it is controlled.
  if (players.every((player) => player.id !== owner)) return null;
  const kindOwner =
    mindControlled.find((entry) => entry.unitId === id)?.originalOwnerId ??
    owner;
  const faction = players.find((player) => player.id === kindOwner)?.faction;
  if (faction === undefined) return null;
  const summonedRole = summoned
    ? (input.summoned as SummonedRoleIdV7)
    : undefined;
  // Bolder abilities (`pulp_wars-w49.42`, 7r99): a daemon may be
  // mind-controlled; its kind (its original owner's faction) has Favour.
  if (
    summonedRole !== undefined &&
    (!factionHasFavourV7(faction) ||
      role !== SUMMONED_MECHANICAL_ROLES_V7[summonedRole] ||
      input.form !== "LAND" ||
      input.homeCityId !== null ||
      input.veteran)
  )
    return null;
  const rule =
    summonedRole === undefined
      ? effectiveRoleRuleV7(role, faction)
      : summonedUnitRoleRuleV7(summonedRole);
  // The Candy redesign (RULESET_7_CANDY_REDESIGN.md section 6.1): the Rush
  // perks are gone, so only the role abilities grant Overrun and Escape.
  const overrun = rule.abilities.includes("OVERRUN");
  // Revision 19 section 6.1: an Egg is an egg-laid role of a Dinosaur seat
  // with 6 or 10 maximum HP, no kills, no Promotion, no capture eligibility,
  // and the exhausted activation at all times. Its tile, home city, and
  // countdown are checked with the cross references.
  if (
    variant &&
    (role !== "FIGHTER" ||
      faction !== "CANDY" ||
      (input.form !== "LAND" && input.form !== "EMBARKED"))
  )
    return null;
  if (assembled && (role !== "MARKSMAN" || faction !== "DWARF")) return null;
  if (input.form === "EGG") {
    if (
      id === null ||
      owner === null ||
      home === null ||
      at === null ||
      activation === null ||
      roleMechanicsV7(role, faction).hatchTurns === null ||
      !eggMaxHpOptionsV7(faction).includes(input.maxHp) ||
      input.kills !== 0 ||
      input.veteran ||
      input.captureEligible ||
      !isEggActivationV7(activation)
    )
      return null;
    return {
      id,
      ownerId: owner,
      homeCityId: home,
      role,
      form: "EGG",
      at,
      hp: input.hp,
      maxHp: input.maxHp,
      kills: 0,
      veteran: false,
      captureEligible: false,
      activation,
    };
  }
  if (
    id === null ||
    owner === null ||
    (input.homeCityId !== null && home === null) ||
    at === null ||
    activation === null ||
    // Revision 19 Grow: a growing role is never veteran and its maximum HP
    // follows its kills; every other unit keeps the Promotion rule.
    (rule.abilities.includes("GROW")
      ? input.veteran ||
        input.maxHp !==
          rule.maxHp + GROWTH_HP_V7 * growthStageForKillsV7(input.kills)
      : input.maxHp !== rule.maxHp + (input.veteran ? PROMOTION_HP_V7 : 0)) ||
    (input.veteran && !shrinePromotions && input.kills < PROMOTION_KILLS_V7) ||
    (input.captureEligible && !rule.abilities.includes("CAPTURE")) ||
    // The Dwarf revision section 7.3: an unmoved Clockwork Gunner fires
    // twice. The Vampire and Banshee rework (`pulp_wars-ty6i`): a Feast
    // allows a second attack.
    // The Cultists (`pulp_wars-mch9.7`): the Herald's Ravage (a summoned
    // unit's mechanics are its own registration's).
    (!overrun &&
      activation.attacksUsed >
        Math.max(
          summonedRole === undefined
            ? roleMechanicsV7(role, faction).unmovedShots
            : summonedUnitRoleMechanicsV7(summonedRole).ravageAttacks,
          rule.abilities.includes("FEAST") ? 2 : 1,
        )) ||
    (activation.overrunActive &&
      (!overrun || !activation.attacked || activation.handled)) ||
    (activation.escapeAvailable &&
      (!rule.abilities.includes("ESCAPE") ||
        input.form !== "LAND" ||
        // Tuning 4: after an attack, or after a Pillage (a special action).
        (!activation.attacked && !activation.specialActed) ||
        activation.handled)) ||
    activation.attacked !== activation.attacksUsed > 0 ||
    isNavalRoleV7(role) !== (input.form === "NAVAL")
  )
    return null;
  return {
    id,
    ownerId: owner,
    homeCityId: home,
    role,
    form: input.form as UnitStateV7["form"],
    at,
    hp: input.hp,
    maxHp: input.maxHp,
    kills: input.kills,
    veteran: input.veteran,
    captureEligible: input.captureEligible,
    activation,
    ...(variant ? { variant: GINGERBREAD_MAN_VARIANT_V7 } : {}),
    ...(summonedRole === undefined ? {} : { summoned: summonedRole }),
    ...(assembled ? { assembled: true as const } : {}),
  };
}

/**
 * Map curiosities (sections 8.1 and 10.2; round 2, section 32.2): a neutral
 * unit listed in `monsters`: its breed's role and maximum HP (the neutral
 * registration), land form, no home city, never veteran or
 * capture-eligible, and at most one attack and no Overrun or Escape in its
 * activation. The Cultists (`pulp_wars-mch9.6`, RULESET_7_CULTISTS.md
 * section 6.4): an Unbound daemon and (`pulp_wars-mch9.8`, section 9.3) a
 * Tentacle, and no other neutral unit, carry `summoned`, which equals their
 * breed; a daemon may have made as many attacks as its rampage has
 * (`RAMPAGE_ATTACKS_V7`).
 */
function parseNeutralUnit(
  input: unknown,
  neutralUnitIds: ReadonlyMap<number, NeutralBreedV7>,
): UnitStateV7 | null {
  const summoned =
    typeof input === "object" &&
    input !== null &&
    Object.hasOwn(input, "summoned");
  if (
    !hasExactKeysV7(input, [
      "activation",
      "at",
      "captureEligible",
      "homeCityId",
      "hp",
      "id",
      "kills",
      "maxHp",
      "ownerId",
      "role",
      "form",
      "veteran",
      ...(summoned ? ["summoned"] : []),
    ]) ||
    input.ownerId !== NEUTRAL_OWNER_ID_V7 ||
    (input.form !== "LAND" && input.form !== "NAVAL") ||
    input.homeCityId !== null ||
    !isPositiveSafeIntegerV7(input.hp) ||
    !isPositiveSafeIntegerV7(input.maxHp) ||
    input.hp > input.maxHp ||
    !isNonNegativeSafeIntegerV7(input.kills) ||
    input.veteran !== false ||
    input.captureEligible !== false
  )
    return null;
  const id = parseUnitIdV7(input.id);
  const at = parseCoordV7(input.at);
  const activation = parseActivation(input.activation);
  const breed = id === null ? undefined : neutralUnitIds.get(id);
  const rule = breed === undefined ? undefined : NEUTRAL_ROLE_RULES_V7[breed];
  const daemon = breed !== undefined && isDaemonBreedV7(breed) ? breed : null;
  const wild: SummonedRoleIdV7 | null =
    daemon ?? (breed === "TENTACLE" ? breed : null);
  // Map curiosities round 3, bead B (section 10.2): the Sea Serpent is in
  // `NAVAL` form, every other neutral unit in `LAND` form.
  const form: UnitStateV7["form"] = breed === "SEA_SERPENT" ? "NAVAL" : "LAND";
  if (
    id === null ||
    rule === undefined ||
    input.form !== form ||
    input.role !== rule.role ||
    input.maxHp !== rule.maxHp ||
    at === null ||
    activation === null ||
    (wild === null ? summoned : input.summoned !== wild) ||
    activation.attacksUsed >
      (daemon === null ? 1 : RAMPAGE_ATTACKS_V7[daemon]) ||
    activation.attacked !== activation.attacksUsed > 0 ||
    activation.overrunActive ||
    activation.escapeAvailable
  )
    return null;
  return {
    id,
    ownerId: NEUTRAL_OWNER_ID_V7,
    homeCityId: null,
    role: rule.role,
    form,
    at,
    hp: input.hp,
    maxHp: input.maxHp,
    kills: input.kills,
    veteran: false,
    captureEligible: false,
    activation,
    ...(wild === null ? {} : { summoned: wild }),
  };
}

/**
 * Map curiosities (section 10.2; round 2, section 32.2): the `monsters`
 * list, strictly ascending by `unitId`, each with its breed, its home, and
 * a strictly ascending `provokedBy`. It is empty unless the setup's
 * `curiosities` is true on a generated board of width 16 or more; at most
 * one Giant Spider and one Bigfoot, and no Bigfoot below width 20. The
 * cross references check the units and the camps.
 *
 * The Cultists (`pulp_wars-mch9.6`, RULESET_7_CULTISTS.md section 6.4): an
 * Unbound daemon's entry (breed `HORROR` or `HERALD`) may be on any board;
 * it, and no other entry, has `unbound` (the seat that summoned it and
 * whether it is Furious) and its `provokedBy` is empty. A Tentacle's entry
 * (`pulp_wars-mch9.8`, section 9.3) may be on any board too, with an empty
 * `provokedBy` and no `unbound`.
 */
function parseMonsters(
  input: unknown,
  setup: MatchSetupV7,
): readonly MonsterStateV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  // Mission curiosities (E1, `pulp_wars-hmyk.14`): an authored board's
  // neutral units keep no board width.
  const authored = authoredCuriositiesV7(setup);
  const curiosityBoard =
    setupHasCuriositiesV7(setup) &&
    (authored || setup.width >= MONSTER_MINIMUM_WIDTH_V7);
  const values: MonsterStateV7[] = [];
  for (const candidate of input) {
    const loose =
      typeof candidate === "object" &&
      candidate !== null &&
      Object.hasOwn(candidate, "unbound");
    if (
      !hasExactKeysV7(candidate, [
        "breed",
        "home",
        "provokedBy",
        "unitId",
        ...(loose ? ["unbound"] : []),
      ])
    )
      return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    const home = parseCoordV7(candidate.home);
    const breed = NEUTRAL_BREEDS_V7.includes(candidate.breed as NeutralBreedV7)
      ? (candidate.breed as NeutralBreedV7)
      : null;
    const provokedBy = parseStrictlyAscendingIdsV7(
      candidate.provokedBy,
      parseUnitIdV7,
    );
    const daemon = breed !== null && isDaemonBreedV7(breed);
    let unbound: MonsterStateV7["unbound"];
    if (loose) {
      const record: unknown = candidate.unbound;
      if (!hasExactKeysV7(record, ["furious", "summonerPlayerId"])) return null;
      const summonerPlayerId = parsePlayerIdV7(record.summonerPlayerId);
      if (summonerPlayerId === null || typeof record.furious !== "boolean")
        return null;
      unbound = { summonerPlayerId, furious: record.furious };
    }
    if (
      daemon !== loose ||
      (breed !== null && isWildBreedV7(breed)
        ? provokedBy?.length !== 0
        : !curiosityBoard) ||
      unitId === null ||
      home === null ||
      breed === null ||
      provokedBy === null ||
      provokedBy.includes(unitId) ||
      (breed === "BIGFOOT" &&
        !authored &&
        setup.width < BIGFOOT_MINIMUM_WIDTH_V7) ||
      // Round 3, bead B (section 10.2): a Serpent is never on Dry Land or
      // below width 16 (a mission's anywhere its board has room).
      (breed === "SEA_SERPENT" &&
        ((!authored && setup.width < SEA_SERPENT_MINIMUM_WIDTH_V7) ||
          setup.mapType === "DRY_LAND")) ||
      ((breed === "GIANT_SPIDER" ||
        breed === "BIGFOOT" ||
        breed === "SEA_SERPENT") &&
        values.some((entry) => entry.breed === breed)) ||
      (values.length > 0 && (values.at(-1) as MonsterStateV7).unitId >= unitId)
    )
      return null;
    values.push({
      unitId,
      breed,
      home,
      provokedBy,
      ...(unbound === undefined ? {} : { unbound }),
    });
  }
  return values;
}

function parseActivation(input: unknown): UnitActivationV7 | null {
  if (
    !hasExactKeysV7(input, [
      "attacked",
      "attacksUsed",
      "captured",
      "escapeAvailable",
      "handled",
      "inspired",
      "moved",
      "movedPathLength",
      "overrunActive",
      "recovered",
      "specialActed",
      "tendedThisTurn",
    ]) ||
    !isNonNegativeSafeIntegerV7(input.movedPathLength) ||
    !isNonNegativeSafeIntegerV7(input.attacksUsed) ||
    ![
      input.attacked,
      input.captured,
      input.handled,
      input.inspired,
      input.moved,
      input.recovered,
      input.specialActed,
      input.tendedThisTurn,
      input.overrunActive,
      input.escapeAvailable,
    ].every((value) => typeof value === "boolean") ||
    (!input.moved && input.movedPathLength !== 0)
  )
    return null;
  return {
    moved: input.moved as boolean,
    movedPathLength: input.movedPathLength,
    attacked: input.attacked as boolean,
    attacksUsed: input.attacksUsed,
    tendedThisTurn: input.tendedThisTurn as boolean,
    inspired: input.inspired as boolean,
    overrunActive: input.overrunActive as boolean,
    escapeAvailable: input.escapeAvailable as boolean,
    recovered: input.recovered as boolean,
    captured: input.captured as boolean,
    handled: input.handled as boolean,
    specialActed: input.specialActed as boolean,
  };
}

function parseChoices(input: unknown): readonly PendingChoiceV7[] | null {
  if (!isDenseArrayV7(input) || input.length > 1) return null;
  const values: PendingChoiceV7[] = [];
  for (const candidate of input) {
    if (
      !hasExactKeysV7(candidate, [
        "candidates",
        "cityId",
        "kind",
        "reachedLevel",
      ]) ||
      candidate.kind !== "CITY_REWARD" ||
      !isPositiveSafeIntegerV7(candidate.reachedLevel)
    )
      return null;
    const city = parseCityIdV7(candidate.cityId);
    const rewards = parseOrderedStringsV7(candidate.candidates, REWARD_IDS_V7);
    if (
      city === null ||
      rewards === null ||
      !candidateRewardsMatchLevel(rewards, candidate.reachedLevel)
    )
      return null;
    values.push({
      kind: "CITY_REWARD",
      cityId: city,
      reachedLevel: candidate.reachedLevel,
      candidates: rewards,
    });
  }
  return values;
}

function parseOutcome(input: unknown): MatchOutcomeV7 | null | undefined {
  if (input === null) return null;
  // Mission objectives (`pulp_wars-v642.1`): a result a mission's objective
  // decided carries its `cause`, a win for a Victory and a loss for a
  // Defeat; it is never a score result.
  if (
    typeof input === "object" &&
    Object.prototype.hasOwnProperty.call(input, "cause")
  ) {
    const { cause, ...rest } = input as { readonly cause?: unknown };
    const base = parseOutcome(rest);
    const known = MISSION_OUTCOME_CAUSES_V7.find((item) => item === cause);
    if (
      known === undefined ||
      base === null ||
      base === undefined ||
      base.kind === "HEADLESS_VICTORY" ||
      base.decidedBy !== undefined ||
      MISSION_WIN_CAUSES_V7.includes(known) !== (base.kind === "VICTORY")
    )
      return undefined;
    return { ...base, cause: known };
  }
  // Score and modes (section 4.2): a Perfection result decided by the score
  // carries `decidedBy: "SCORE"` and the final ranking.
  if (
    typeof input === "object" &&
    Object.prototype.hasOwnProperty.call(input, "decidedBy")
  ) {
    const { decidedBy, ranking, ...rest } = input as {
      readonly decidedBy?: unknown;
      readonly ranking?: unknown;
    };
    const base = parseOutcome(rest);
    const order = parsePlayerIdSequence(ranking);
    if (
      decidedBy !== "SCORE" ||
      order === null ||
      base === null ||
      base === undefined ||
      base.kind === "HEADLESS_VICTORY"
    )
      return undefined;
    return { ...base, decidedBy: "SCORE", ranking: order };
  }
  if (
    hasExactKeysV7(input, ["kind", "winnerId"]) &&
    (input.kind === "VICTORY" || input.kind === "HEADLESS_VICTORY")
  ) {
    const winner = parsePlayerIdV7(input.winnerId);
    return winner === null ? undefined : { kind: input.kind, winnerId: winner };
  }
  if (
    hasExactKeysV7(input, ["defeatedByPlayerId", "humanId", "kind"]) &&
    input.kind === "DEFEAT"
  ) {
    const human = parsePlayerIdV7(input.humanId);
    const by = parsePlayerIdV7(input.defeatedByPlayerId);
    return human === null || by === null
      ? undefined
      : { kind: "DEFEAT", humanId: human, defeatedByPlayerId: by };
  }
  return undefined;
}

/**
 * Revision 14 Plague entries, strictly ascending by unit ID; revision 15 adds
 * `turnsRemaining`, an integer from 1 to 3.
 */
function parsePlagued(input: unknown): readonly PlagueStatusV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: PlagueStatusV7[] = [];
  for (const candidate of input) {
    if (
      !hasExactKeysV7(candidate, ["sourceUnitId", "turnsRemaining", "unitId"])
    )
      return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    const sourceUnitId = parseUnitIdV7(candidate.sourceUnitId);
    const turnsRemaining = candidate.turnsRemaining;
    if (
      unitId === null ||
      sourceUnitId === null ||
      unitId === sourceUnitId ||
      typeof turnsRemaining !== "number" ||
      !Number.isInteger(turnsRemaining) ||
      turnsRemaining < 1 ||
      turnsRemaining > PLAGUE_DURATION_TURNS_V7 ||
      (values.length > 0 && (values.at(-1) as PlagueStatusV7).unitId >= unitId)
    )
      return null;
    values.push({ unitId, sourceUnitId, turnsRemaining });
  }
  return values;
}

/** Revision 14 Bitten entries, strictly ascending by unit ID. */
function parseBitten(input: unknown): readonly BittenStatusV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: BittenStatusV7[] = [];
  for (const candidate of input) {
    if (!hasExactKeysV7(candidate, ["biterPlayerId", "biterUnitId", "unitId"]))
      return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    const biterPlayerId = parsePlayerIdV7(candidate.biterPlayerId);
    const biterUnitId = parseUnitIdV7(candidate.biterUnitId);
    if (
      unitId === null ||
      biterPlayerId === null ||
      biterUnitId === null ||
      unitId === biterUnitId ||
      (values.length > 0 && (values.at(-1) as BittenStatusV7).unitId >= unitId)
    )
      return null;
    values.push({ unitId, biterPlayerId, biterUnitId });
  }
  return values;
}

/**
 * Revision 19 `eggs` entries: `{ unitId, turnsRemaining, laidThisTurn }`
 * sorted by unit ID, with a countdown of 1 to 4 Start Turns (revision 20:
 * the T-Rex hatches in 4).
 */
function parseEggs(input: unknown): readonly EggStatusV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: EggStatusV7[] = [];
  for (const candidate of input) {
    if (
      !hasExactKeysV7(candidate, ["laidThisTurn", "turnsRemaining", "unitId"])
    )
      return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    if (
      unitId === null ||
      !isPositiveSafeIntegerV7(candidate.turnsRemaining) ||
      candidate.turnsRemaining > 4 ||
      typeof candidate.laidThisTurn !== "boolean" ||
      (values.length > 0 && (values.at(-1) as EggStatusV7).unitId >= unitId)
    )
      return null;
    values.push({
      unitId,
      turnsRemaining: candidate.turnsRemaining,
      laidThisTurn: candidate.laidThisTurn,
    });
  }
  return values;
}

/**
 * The Martian revision `shields` entries: `{ unitId, shield }` sorted by
 * unit ID with a positive integer Shield; the per-unit maximum is checked
 * with the cross references.
 */
function parseShields(input: unknown): readonly ShieldStatusV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: ShieldStatusV7[] = [];
  for (const candidate of input) {
    if (!hasExactKeysV7(candidate, ["shield", "unitId"])) return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    if (
      unitId === null ||
      !isPositiveSafeIntegerV7(candidate.shield) ||
      (values.length > 0 && (values.at(-1) as ShieldStatusV7).unitId >= unitId)
    )
      return null;
    values.push({ unitId, shield: candidate.shield });
  }
  return values;
}

/**
 * The Mind Control revision (section 2.1) `mindControlled` entries, sorted
 * by unit ID without duplicates.
 */
function parseMindControlled(
  input: unknown,
): readonly MindControlledStatusV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: MindControlledStatusV7[] = [];
  for (const candidate of input) {
    if (
      !hasExactKeysV7(candidate, ["brainUnitId", "originalOwnerId", "unitId"])
    )
      return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    const brainUnitId = parseUnitIdV7(candidate.brainUnitId);
    const originalOwnerId = parsePlayerIdV7(candidate.originalOwnerId);
    if (
      unitId === null ||
      brainUnitId === null ||
      originalOwnerId === null ||
      unitId === brainUnitId ||
      (values.length > 0 &&
        (values.at(-1) as MindControlledStatusV7).unitId >= unitId)
    )
      return null;
    values.push({ unitId, brainUnitId, originalOwnerId });
  }
  return values;
}

/**
 * Ice Folk Freeze (`pulp_wars-w49.37`): the `frozen` entries (section 21.2),
 * sorted by unit ID, `turnsLeft` 1 or 2. The unit checks are cross
 * references.
 */
function parseFrozen(input: unknown): readonly FrozenStatusV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: FrozenStatusV7[] = [];
  for (const candidate of input) {
    if (!hasExactKeysV7(candidate, ["turnsLeft", "unitId"])) return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    const turnsLeft = candidate.turnsLeft;
    if (
      unitId === null ||
      (turnsLeft !== 1 && turnsLeft !== 2) ||
      (values.length > 0 && (values.at(-1) as FrozenStatusV7).unitId >= unitId)
    )
      return null;
    values.push({ unitId, turnsLeft });
  }
  return values;
}

/**
 * The Dwarf revision (section 5.2): the burrowed entries, strictly ascending
 * by `unit.id`; each unit parses like a unit on the board under its owner's
 * registration. The cross references are checked separately.
 */
function parseBurrowed(
  input: unknown,
  players: readonly PlayerStateV7[],
  mindControlled: readonly MindControlledStatusV7[],
  shrinePromotions: boolean,
): readonly BurrowedEntryV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: BurrowedEntryV7[] = [];
  for (const candidate of input) {
    if (!hasExactKeysV7(candidate, ["moleUnitId", "unit"])) return null;
    const unit = parseUnit(
      candidate.unit,
      players,
      mindControlled,
      shrinePromotions,
      new Map(),
    );
    const moleUnitId =
      candidate.moleUnitId === null
        ? null
        : parseUnitIdV7(candidate.moleUnitId);
    if (
      unit === null ||
      (candidate.moleUnitId !== null && moleUnitId === null) ||
      (values.length > 0 &&
        (values.at(-1) as BurrowedEntryV7).unit.id >= unit.id)
    )
      return null;
    values.push({ unit, moleUnitId });
  }
  return values;
}

/** Strictly ascending unit IDs (the Dwarf revision's per-turn lists). */
/**
 * The Candy revision (section 5.3): the `sugarRush` entries, strictly
 * ascending by `unitId` (so no unit has two).
 */
function parseSugarRush(input: unknown): readonly SugarRushStatusV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: SugarRushStatusV7[] = [];
  for (const candidate of input) {
    if (!hasExactKeysV7(candidate, ["phase", "unitId"])) return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    const phase = candidate.phase;
    if (
      unitId === null ||
      (phase !== "RUSHED" && phase !== "CRASHED") ||
      (values.length > 0 &&
        (values.at(-1) as SugarRushStatusV7).unitId >= unitId)
    )
      return null;
    values.push({ unitId, phase });
  }
  return values;
}

/**
 * The Candy revision (section 6.1): the Crumbs, strictly ascending by
 * (y, x) (so no tile holds two), each with a role, an owner, and 1 to 3
 * turns left. The cross references are checked separately.
 */
function parseCrumbs(input: unknown): readonly CrumbsV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: CrumbsV7[] = [];
  for (const candidate of input) {
    if (!hasExactKeysV7(candidate, ["at", "ownerId", "role", "turnsLeft"]))
      return null;
    const at = parseCoordV7(candidate.at);
    const ownerId = parsePlayerIdV7(candidate.ownerId);
    const turnsLeft = candidate.turnsLeft;
    if (
      at === null ||
      ownerId === null ||
      !UNIT_ROLE_IDS_V7.includes(candidate.role as UnitRoleIdV7) ||
      (turnsLeft !== 1 && turnsLeft !== 2 && turnsLeft !== 3) ||
      (values.length > 0 &&
        compareCoordsV7((values.at(-1) as CrumbsV7).at, at) >= 0)
    )
      return null;
    values.push({
      at,
      role: candidate.role as UnitRoleIdV7,
      ownerId,
      turnsLeft,
    });
  }
  return values;
}

/**
 * Score and modes (section 3.3): the shape of `scoreLedger`; the order and
 * the cross references are `scoreLedgerShapeValidV7`.
 */
function parseScoreLedger(
  input: unknown,
): readonly ScoreLedgerEntryV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const entries: ScoreLedgerEntryV7[] = [];
  for (const candidate of input) {
    if (
      !hasExactKeysV7(candidate, [
        "eliminatedAt",
        "eliminatedBy",
        "flawless",
        "hpLost",
        "killValue",
        "lossValue",
        "peakScore",
        "playerId",
        "round30",
      ]) ||
      !isNonNegativeSafeIntegerV7(candidate.killValue) ||
      !isNonNegativeSafeIntegerV7(candidate.lossValue) ||
      !isNonNegativeSafeIntegerV7(candidate.hpLost) ||
      !isNonNegativeSafeIntegerV7(candidate.peakScore) ||
      typeof candidate.flawless !== "boolean" ||
      (candidate.eliminatedAt !== null &&
        !isNonNegativeSafeIntegerV7(candidate.eliminatedAt))
    )
      return null;
    const playerId = parsePlayerIdV7(candidate.playerId);
    const eliminatedBy =
      candidate.eliminatedBy === null
        ? null
        : parsePlayerIdV7(candidate.eliminatedBy);
    if (
      playerId === null ||
      (candidate.eliminatedBy !== null && eliminatedBy === null)
    )
      return null;
    let round30: ScoreLedgerEntryV7["round30"] = null;
    if (candidate.round30 !== null) {
      if (
        !hasExactKeysV7(candidate.round30, ["peakScore", "score"]) ||
        !isNonNegativeSafeIntegerV7(candidate.round30.score) ||
        !isNonNegativeSafeIntegerV7(candidate.round30.peakScore)
      )
        return null;
      round30 = {
        score: candidate.round30.score,
        peakScore: candidate.round30.peakScore,
      };
    }
    entries.push({
      playerId,
      killValue: candidate.killValue,
      lossValue: candidate.lossValue,
      hpLost: candidate.hpLost,
      flawless: candidate.flawless,
      eliminatedBy,
      eliminatedAt: candidate.eliminatedAt as number | null,
      peakScore: candidate.peakScore,
      round30,
    });
  }
  return entries;
}

/**
 * The Candy redesign (section 6.2): the `stuck` or `toothache` entries,
 * strictly ascending by `unitId` (so no unit has two), each with `endsLeft`
 * 1 or 2. The cross references are checked separately.
 */
function parseCandyStatusEntries(
  input: unknown,
): readonly CandyStatusEntryV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: CandyStatusEntryV7[] = [];
  for (const candidate of input) {
    if (!hasExactKeysV7(candidate, ["endsLeft", "unitId"])) return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    const endsLeft = candidate.endsLeft;
    if (
      unitId === null ||
      (endsLeft !== 1 && endsLeft !== 2) ||
      (values.length > 0 &&
        (values.at(-1) as CandyStatusEntryV7).unitId >= unitId)
    )
      return null;
    values.push({ unitId, endsLeft });
  }
  return values;
}

/**
 * The ninth unit (`pulp_wars-w49.17`, 7r55): the shape of `ninthUnit`: the
 * marked Graves sorted by (y, x) and the two sorted unit-ID lists. (Dwarf
 * crowd control, `pulp_wars-w49.33`: Three Hammers and its struck pairs are
 * gone.)
 */
function parseNinthUnit(input: unknown): NinthUnitStateV7 | null {
  if (
    !hasExactKeysV7(input, ["crackedThisTurn", "risenWights", "wightGraves"]) ||
    !isDenseArrayV7(input.wightGraves)
  )
    return null;
  const risenWights = parseSortedUnitIds(input.risenWights);
  const crackedThisTurn = parseSortedUnitIds(input.crackedThisTurn);
  if (risenWights === null || crackedThisTurn === null) return null;
  const wightGraves: NinthUnitStateV7["wightGraves"][number][] = [];
  for (const candidate of input.wightGraves) {
    if (!hasExactKeysV7(candidate, ["at", "ownerId"])) return null;
    const at = parseCoordV7(candidate.at);
    const ownerId = parsePlayerIdV7(candidate.ownerId);
    const prior = wightGraves.at(-1);
    if (
      at === null ||
      ownerId === null ||
      (prior !== undefined && compareCoordsV7(prior.at, at) >= 0)
    )
      return null;
    wightGraves.push({ at, ownerId });
  }
  return { wightGraves, risenWights, crackedThisTurn };
}

/**
 * Dwarf crowd control (`pulp_wars-w49.33`): the Barricades, strictly
 * ascending by (y, x) (so no tile holds two), each with an owner and 1 to
 * `BARRICADE_HP_V7` HP. The cross references are checked separately.
 */
function parseBarricades(input: unknown): readonly BarricadeV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: BarricadeV7[] = [];
  for (const candidate of input) {
    if (!hasExactKeysV7(candidate, ["at", "hp", "ownerId"])) return null;
    const at = parseCoordV7(candidate.at);
    const ownerId = parsePlayerIdV7(candidate.ownerId);
    const hp = candidate.hp;
    const prior = values.at(-1);
    if (
      at === null ||
      ownerId === null ||
      !isPositiveSafeIntegerV7(hp) ||
      hp > BARRICADE_HP_V7 ||
      (prior !== undefined && compareCoordsV7(prior.at, at) >= 0)
    )
      return null;
    values.push({ at, ownerId, hp });
  }
  return values;
}

/**
 * Dwarf crowd control (`pulp_wars-w49.33`): the Barricades exist only in a
 * match with a Dwarf seat; each belongs to a player of the match (it stays
 * when its owner is eliminated) and stands on a land tile that is not a
 * Rift or a settlement site, with no unit, mound, treasure chest, or
 * curiosity; no player has more than `BARRICADE_CAP_V7`.
 */
function barricadesValid(
  value: CrossInput,
  playerById: ReadonlyMap<PlayerStateV7["id"], PlayerStateV7>,
): boolean {
  const { barricades } = value;
  if (barricades.length === 0) return true;
  if (!value.setup.factions.includes("DWARF")) return false;
  const counts = new Map<PlayerStateV7["id"], number>();
  for (const entry of barricades) {
    const tile = tileAt(value.board, entry.at);
    const count = (counts.get(entry.ownerId) ?? 0) + 1;
    counts.set(entry.ownerId, count);
    if (
      tile === undefined ||
      tile.biome === null ||
      tile.terrain === "RIFT" ||
      tile.site !== null ||
      !playerById.has(entry.ownerId) ||
      count > BARRICADE_CAP_V7 ||
      value.units.some((unit) => sameCoordV7(unit.at, entry.at)) ||
      value.burrowed.some((item) => sameCoordV7(item.unit.at, entry.at)) ||
      value.treasureChests.some((chest) => sameCoordV7(chest, entry.at)) ||
      value.curiosities.some((curiosity) => sameCoordV7(curiosity.at, entry.at))
    )
      return false;
  }
  return true;
}

/**
 * The ninth unit: the cross references of `ninthUnit`. A marked Grave lies
 * on a Grave and belongs to an Undead seat that is in the game; a risen
 * Wight is a unit on the board whose role rises again under its kind; a
 * Cracked unit is a unit on the board that is not a neutral Monster.
 */
function ninthUnitValid(
  value: CrossInput,
  playerById: ReadonlyMap<PlayerStateV7["id"], PlayerStateV7>,
  kindOf: (unit: UnitStateV7) => FactionIdV7 | undefined,
): boolean {
  const { wightGraves, risenWights, crackedThisTurn } = value.ninthUnit;
  if (
    wightGraves.length === 0 &&
    risenWights.length === 0 &&
    crackedThisTurn.length === 0
  )
    return true;
  const unitById = new Map(value.units.map((unit) => [unit.id, unit]));
  for (const entry of wightGraves) {
    const owner = playerById.get(entry.ownerId);
    if (
      owner === undefined ||
      owner.status !== "ACTIVE" ||
      roleMechanicsV7("SWORDSMAN", owner.faction).riseAgainHp === null ||
      !value.graves.some((grave) => sameCoordV7(grave, entry.at))
    )
      return false;
  }
  for (const unitId of risenWights) {
    const unit = unitById.get(unitId);
    const kind = unit === undefined ? undefined : kindOf(unit);
    if (
      unit === undefined ||
      unit.hp <= 0 ||
      kind === undefined ||
      roleMechanicsV7(unit.role, kind).riseAgainHp === null
    )
      return false;
  }
  for (const unitId of crackedThisTurn) {
    const unit = unitById.get(unitId);
    if (unit === undefined || unit.hp <= 0 || isNeutralOwnerV7(unit.ownerId))
      return false;
  }
  return true;
}

/**
 * The Cultists (docs/product/RULESET_7_CULTISTS.md sections 3, 6.2, 8.1, and
 * 8.4): the shape of `cult`: the Favour entries, strictly ascending by
 * player, each a positive whole number; the strands, strictly ascending by
 * cultist; and the grips, strictly ascending by Thing, no cultist gripped
 * twice. The cross references are checked by `cultValid`. (The raised
 * idols went with the Cult redesign, `pulp_wars-mch9.33`.)
 */
function parseCult(input: unknown): CultStateV7 | null {
  if (
    !hasExactKeysV7(input, [
      "cowed",
      "favour",
      "frogs",
      "grips",
      "hexCooldowns",
      "rituals",
      "strands",
      "tentacles",
    ]) ||
    !isDenseArrayV7(input.hexCooldowns) ||
    !isDenseArrayV7(input.tentacles) ||
    !isDenseArrayV7(input.favour) ||
    !isDenseArrayV7(input.strands) ||
    !isDenseArrayV7(input.grips) ||
    !isDenseArrayV7(input.rituals) ||
    !isDenseArrayV7(input.cowed)
  )
    return null;
  const favour: CultStateV7["favour"][number][] = [];
  for (const candidate of input.favour) {
    if (!hasExactKeysV7(candidate, ["favour", "playerId"])) return null;
    const playerId = parsePlayerIdV7(candidate.playerId);
    const prior = favour.at(-1);
    if (
      playerId === null ||
      !isPositiveSafeIntegerV7(candidate.favour) ||
      // The Cult redesign (`pulp_wars-mch9.32`): never above the cap.
      candidate.favour > FAVOUR_CAP_V7 ||
      (prior !== undefined && prior.playerId >= playerId)
    )
      return null;
    favour.push({ playerId, favour: candidate.favour });
  }
  const strands: CultStateV7["strands"][number][] = [];
  for (const candidate of input.strands) {
    if (!hasExactKeysV7(candidate, ["cultistUnitId", "daemonUnitId"]))
      return null;
    const cultistUnitId = parseUnitIdV7(candidate.cultistUnitId);
    const daemonUnitId = parseUnitIdV7(candidate.daemonUnitId);
    const prior = strands.at(-1);
    if (
      cultistUnitId === null ||
      daemonUnitId === null ||
      cultistUnitId === daemonUnitId ||
      (prior !== undefined && prior.cultistUnitId >= cultistUnitId)
    )
      return null;
    strands.push({ cultistUnitId, daemonUnitId });
  }
  const grips: CultStateV7["grips"][number][] = [];
  for (const candidate of input.grips) {
    if (!hasExactKeysV7(candidate, ["cultistUnitId", "thingUnitId"]))
      return null;
    const thingUnitId = parseUnitIdV7(candidate.thingUnitId);
    const cultistUnitId = parseUnitIdV7(candidate.cultistUnitId);
    const prior = grips.at(-1);
    if (
      thingUnitId === null ||
      cultistUnitId === null ||
      thingUnitId === cultistUnitId ||
      (prior !== undefined && prior.thingUnitId >= thingUnitId) ||
      grips.some((grip) => grip.cultistUnitId === cultistUnitId)
    )
      return null;
    grips.push({ thingUnitId, cultistUnitId });
  }
  // `pulp_wars-mch9.7` (section 7.1): the rituals, strictly ascending by
  // leader; the chanters strictly ascending, never the leader, at most the
  // eight around it; no unit in two rituals.
  const rituals: CultStateV7["rituals"][number][] = [];
  const participants = new Set<UnitId>();
  for (const candidate of input.rituals) {
    if (
      !hasExactKeysV7(candidate, [
        "at",
        "chanterUnitIds",
        "kind",
        "leaderUnitId",
        "playerId",
      ]) ||
      !RITUAL_KINDS_V7.includes(candidate.kind as RitualKindV7) ||
      !isDenseArrayV7(candidate.chanterUnitIds) ||
      candidate.chanterUnitIds.length > 8
    )
      return null;
    const playerId = parsePlayerIdV7(candidate.playerId);
    const leaderUnitId = parseUnitIdV7(candidate.leaderUnitId);
    const at = parseCoordV7(candidate.at);
    const prior = rituals.at(-1);
    if (
      playerId === null ||
      leaderUnitId === null ||
      at === null ||
      participants.has(leaderUnitId) ||
      (prior !== undefined && prior.leaderUnitId >= leaderUnitId)
    )
      return null;
    participants.add(leaderUnitId);
    const chanterUnitIds: UnitId[] = [];
    for (const chanter of candidate.chanterUnitIds) {
      const unitId = parseUnitIdV7(chanter);
      const before = chanterUnitIds.at(-1);
      if (
        unitId === null ||
        participants.has(unitId) ||
        (before !== undefined && before >= unitId)
      )
        return null;
      participants.add(unitId);
      chanterUnitIds.push(unitId);
    }
    rituals.push({
      kind: candidate.kind as RitualKindV7,
      playerId,
      leaderUnitId,
      chanterUnitIds,
      at,
    });
  }
  // Section 8.6: the Cowed cities, strictly ascending by city.
  const cowed: CultStateV7["cowed"][number][] = [];
  for (const candidate of input.cowed) {
    if (!hasExactKeysV7(candidate, ["cityId", "endsLeft"])) return null;
    const cityId = parseCityIdV7(candidate.cityId);
    const prior = cowed.at(-1);
    if (
      cityId === null ||
      candidate.endsLeft !== 1 ||
      (prior !== undefined && prior.cityId >= cityId)
    )
      return null;
    cowed.push({ cityId, endsLeft: candidate.endsLeft });
  }
  // `pulp_wars-mch9.8` (sections 9.1, 9.2, and 9.3): the frogs, strictly
  // ascending; the hex cooldowns and the Tentacles, strictly ascending by
  // unit. (Pick Me!'s taunts retired with the Chosen, `pulp_wars-mch9.31`.)
  const frogs = parseStrictlyAscendingIdsV7(input.frogs, parseUnitIdV7);
  if (frogs === null) return null;
  const hexCooldowns: CultStateV7["hexCooldowns"][number][] = [];
  for (const candidate of input.hexCooldowns) {
    if (!hasExactKeysV7(candidate, ["turnsRemaining", "unitId"])) return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    const prior = hexCooldowns.at(-1);
    if (
      unitId === null ||
      (candidate.turnsRemaining !== 1 && candidate.turnsRemaining !== 2) ||
      (prior !== undefined && prior.unitId >= unitId)
    )
      return null;
    hexCooldowns.push({ unitId, turnsRemaining: candidate.turnsRemaining });
  }
  const tentacles: CultStateV7["tentacles"][number][] = [];
  for (const candidate of input.tentacles) {
    if (
      !hasExactKeysV7(candidate, [
        "callerUnitId",
        "grabbedUnitId",
        "turnsLeft",
        "unitId",
      ])
    )
      return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    const callerUnitId = parseUnitIdV7(candidate.callerUnitId);
    const grabbedUnitId =
      candidate.grabbedUnitId === null
        ? null
        : parseUnitIdV7(candidate.grabbedUnitId);
    const prior = tentacles.at(-1);
    if (
      unitId === null ||
      callerUnitId === null ||
      callerUnitId === unitId ||
      (candidate.grabbedUnitId !== null && grabbedUnitId === null) ||
      grabbedUnitId === unitId ||
      (candidate.turnsLeft !== 1 &&
        candidate.turnsLeft !== 2 &&
        candidate.turnsLeft !== TENTACLE_LIFETIME_V7) ||
      tentacles.some((entry) => entry.callerUnitId === callerUnitId) ||
      (prior !== undefined && prior.unitId >= unitId)
    )
      return null;
    tentacles.push({
      unitId,
      callerUnitId,
      turnsLeft: candidate.turnsLeft as 1 | 2 | 3,
      grabbedUnitId,
    });
  }
  return {
    favour,
    strands,
    grips,
    rituals,
    cowed,
    frogs,
    hexCooldowns,
    tentacles,
  };
}

/**
 * The Cultists: the cross references of `cult`. Section 3: every Favour
 * entry is of a Cult seat that is still in the match (an eliminated seat's
 * Favour is gone). Section 6.2: every strand is held by a land-form robed
 * cultist on the board that is not mind-controlled, to a summoned unit on
 * the board that has a Control, both of the same Cult seat (or, section
 * 6.5, the daemon is Unbound: a strand toward binding it). Section 8.4:
 * every grip is of a land-form unit with Anchor on a cultist that holds a
 * strand, of the same seat, next to it. Section 7.1
 * (`pulp_wars-mch9.7`): every ritual is of an active Cult seat, its leader
 * and chanters are land-form robed cultists of that seat on the board, the
 * chanters next to the leader and at least as many as the rite needs; a
 * Star-fall is led by a unit with Star-fall and marks a tile on the board,
 * a Great Summoning by a unit with Summon and marks a tile next to it;
 * and no participant holds a strand (both spend the primary action).
 * Section 8.6: every Cowed city is a city on the board. Sections 9 and 8.2
 * (`pulp_wars-mch9.8`): every frog, hex cooldown, and taunt is of a unit of
 * a player on the board; the Tentacle entries are exactly the neutral units
 * of the breed `TENTACLE`, one each; a held unit is a unit of a player on
 * one of the eight tiles around its Tentacle, held by one Tentacle.
 */
function cultValid(
  value: CrossInput,
  playerById: ReadonlyMap<PlayerStateV7["id"], PlayerStateV7>,
): boolean {
  if (
    !value.cult.favour.every((entry) => {
      const player = playerById.get(entry.playerId);
      return (
        player !== undefined &&
        player.status === "ACTIVE" &&
        factionHasFavourV7(player.faction)
      );
    })
  )
    return false;
  if (
    !value.cult.cowed.every((entry) =>
      value.cities.some((city) => city.id === entry.cityId),
    )
  )
    return false;
  if (!tricksValid(value)) return false;
  if (
    value.cult.strands.length === 0 &&
    value.cult.grips.length === 0 &&
    value.cult.rituals.length === 0
  )
    return true;
  const roster = {
    players: value.players,
    mindControlled: value.mindControlled,
  };
  const unitById = new Map(value.units.map((unit) => [unit.id, unit]));
  for (const ritual of value.cult.rituals) {
    const seat = playerById.get(ritual.playerId);
    const leader = unitById.get(ritual.leaderUnitId);
    const robed = (unit: UnitStateV7 | undefined): unit is UnitStateV7 =>
      unit !== undefined &&
      unit.hp > 0 &&
      unit.ownerId === ritual.playerId &&
      unit.form === "LAND" &&
      unitRoleMechanicsV7(roster, unit).robed &&
      !value.cult.strands.some((strand) => strand.cultistUnitId === unit.id);
    if (
      seat === undefined ||
      seat.status !== "ACTIVE" ||
      !factionHasFavourV7(seat.faction) ||
      !robed(leader) ||
      !unitRoleRuleV7(roster, leader).abilities.includes(
        ritual.kind === "STARFALL" ? "STARFALL" : "SUMMON",
      ) ||
      ritual.chanterUnitIds.length < RITUAL_MINIMUM_CHANTERS_V7[ritual.kind] ||
      ritual.at.x >= value.board.width ||
      ritual.at.y >= value.board.height ||
      (ritual.kind === "GREAT_SUMMONING" &&
        Math.max(
          Math.abs(ritual.at.x - leader.at.x),
          Math.abs(ritual.at.y - leader.at.y),
        ) !== 1)
    )
      return false;
    for (const unitId of ritual.chanterUnitIds) {
      const chanter = unitById.get(unitId);
      if (
        !robed(chanter) ||
        Math.max(
          Math.abs(chanter.at.x - leader.at.x),
          Math.abs(chanter.at.y - leader.at.y),
        ) !== 1
      )
        return false;
    }
  }
  const cultSeat = (ownerId: PlayerStateV7["id"]): boolean => {
    const player = playerById.get(ownerId);
    return player !== undefined && factionHasFavourV7(player.faction);
  };
  for (const strand of value.cult.strands) {
    const cultist = unitById.get(strand.cultistUnitId);
    const daemon = unitById.get(strand.daemonUnitId);
    if (
      cultist === undefined ||
      daemon === undefined ||
      cultist.form !== "LAND" ||
      // Section 6.5: a strand toward the binding of an Unbound daemon.
      (cultist.ownerId !== daemon.ownerId &&
        !isNeutralOwnerV7(daemon.ownerId)) ||
      !cultSeat(cultist.ownerId) ||
      daemon.summoned === undefined ||
      CULT_SUMMONED_ROLE_RULES_V7[daemon.summoned].control === null ||
      !unitRoleRuleV7(roster, cultist).abilities.includes("CHANNEL")
    )
      return false;
  }
  for (const grip of value.cult.grips) {
    const thing = unitById.get(grip.thingUnitId);
    const cultist = unitById.get(grip.cultistUnitId);
    if (
      thing === undefined ||
      cultist === undefined ||
      thing.form !== "LAND" ||
      thing.ownerId !== cultist.ownerId ||
      Math.max(
        Math.abs(thing.at.x - cultist.at.x),
        Math.abs(thing.at.y - cultist.at.y),
      ) !== 1 ||
      !unitRoleRuleV7(roster, thing).abilities.includes("ANCHOR") ||
      !value.cult.strands.some((strand) => strand.cultistUnitId === cultist.id)
    )
      return false;
  }
  return true;
}

/**
 * The Cultists (`pulp_wars-mch9.8`, RULESET_7_CULTISTS.md sections 9.1 to
 * 9.3): the cross references of the trick lists (see
 * {@link cultValid}).
 */
function tricksValid(value: CrossInput): boolean {
  const { frogs, hexCooldowns, tentacles } = value.cult;
  const wild = value.monsters.filter((entry) => entry.breed === "TENTACLE");
  if (
    frogs.length === 0 &&
    hexCooldowns.length === 0 &&
    tentacles.length === 0 &&
    wild.length === 0
  )
    return true;
  const unitById = new Map(
    value.units.filter((unit) => unit.hp > 0).map((unit) => [unit.id, unit]),
  );
  const ofPlayer = (unitId: UnitId): boolean => {
    const unit = unitById.get(unitId);
    return unit !== undefined && !isNeutralOwnerV7(unit.ownerId);
  };
  if (
    !frogs.every(ofPlayer) ||
    !hexCooldowns.every((entry) => ofPlayer(entry.unitId)) ||
    tentacles.length !== wild.length
  )
    return false;
  const held = new Set<UnitId>();
  for (const entry of tentacles) {
    const tentacle = unitById.get(entry.unitId);
    if (
      tentacle === undefined ||
      !isNeutralOwnerV7(tentacle.ownerId) ||
      tentacle.summoned !== "TENTACLE"
    )
      return false;
    if (entry.grabbedUnitId === null) continue;
    const unit = unitById.get(entry.grabbedUnitId);
    if (
      unit === undefined ||
      isNeutralOwnerV7(unit.ownerId) ||
      held.has(unit.id) ||
      Math.max(
        Math.abs(unit.at.x - tentacle.at.x),
        Math.abs(unit.at.y - tentacle.at.y),
      ) !== 1
    )
      return false;
    held.add(unit.id);
  }
  return true;
}

/**
 * The giants' signatures (docs/product/RULESET_7_GIANTS.md section 6.2):
 * the shape of `giants`: the held victims, strictly ascending by holder,
 * each a unit that parses like a unit on the board under its owner's
 * registration. The cross references are checked by `giantsValid`.
 */
function parseGiants(
  input: unknown,
  players: readonly PlayerStateV7[],
  mindControlled: readonly MindControlledStatusV7[],
  shrinePromotions: boolean,
): GiantsStateV7 | null {
  if (!hasExactKeysV7(input, ["swallowed"]) || !isDenseArrayV7(input.swallowed))
    return null;
  const swallowed: GiantsStateV7["swallowed"][number][] = [];
  for (const candidate of input.swallowed) {
    if (!hasExactKeysV7(candidate, ["holderUnitId", "unit"])) return null;
    const holderUnitId = parseUnitIdV7(candidate.holderUnitId);
    const unit = parseUnit(
      candidate.unit,
      players,
      mindControlled,
      shrinePromotions,
      new Map(),
    );
    const prior = swallowed.at(-1);
    if (
      holderUnitId === null ||
      unit === null ||
      unit.id === holderUnitId ||
      (prior !== undefined && prior.holderUnitId >= holderUnitId)
    )
      return null;
    swallowed.push({ holderUnitId, unit });
  }
  return { swallowed };
}

/**
 * The giants' signatures (section 6.2, Saves): the cross references of
 * `giants.swallowed`. Every entry is in a match with an Undead seat; its
 * holder is a living land-form unit on the board whose role, under its
 * kind, has `SWALLOW` (and is not controlled); the victim is in no other
 * list, is owned by an active player other than the holder's, is a
 * one-slot land unit that the Swallow legality admits (not an Egg, not a
 * giant, not a construct, not Rock Hard, not mind-controlled), has 1 to its
 * maximum HP, stands on its holder's tile, has the exhausted activation, is
 * not capture-eligible, and is homed (if at all) to a city of its owner.
 */
function giantsValid(
  value: CrossInput,
  playerById: ReadonlyMap<PlayerStateV7["id"], PlayerStateV7>,
  kindOf: (unit: UnitStateV7) => FactionIdV7 | undefined,
): boolean {
  const { swallowed } = value.giants;
  if (swallowed.length === 0) return true;
  if (!value.setup.factions.includes("UNDEAD")) return false;
  const unitById = new Map(value.units.map((unit) => [unit.id, unit]));
  const cityById = new Map(value.cities.map((city) => [city.id, city]));
  const controlled = new Set(value.mindControlled.map((entry) => entry.unitId));
  for (const entry of swallowed) {
    const holder = unitById.get(entry.holderUnitId);
    const holderKind = holder === undefined ? undefined : kindOf(holder);
    const victim = entry.unit;
    const victimOwner = playerById.get(victim.ownerId);
    // A held victim is never mind-controlled (checked below): its kind is
    // its owner's faction.
    const victimKind = kindOf(victim);
    if (
      holder === undefined ||
      holderKind === undefined ||
      holder.hp <= 0 ||
      holder.form !== "LAND" ||
      !effectiveRoleRuleV7(holder.role, holderKind).abilities.includes(
        "SWALLOW",
      ) ||
      controlled.has(holder.id) ||
      victimOwner === undefined ||
      victimKind === undefined ||
      victimOwner.status !== "ACTIVE" ||
      victim.ownerId === holder.ownerId ||
      victim.form !== "LAND" ||
      victim.role === "JUGGERNAUT" ||
      roleMechanicsV7(victim.role, victimKind).capacitySlots !== 1 ||
      roleMechanicsV7(victim.role, victimKind).construct ||
      roleMechanicsV7(victim.role, victimKind).immovable ||
      controlled.has(victim.id) ||
      unitById.has(victim.id) ||
      value.burrowed.some((burrowed) => burrowed.unit.id === victim.id) ||
      victim.at.x !== holder.at.x ||
      victim.at.y !== holder.at.y ||
      victim.captureEligible ||
      !isExhaustedActivationV7(victim.activation) ||
      (victim.homeCityId !== null &&
        cityById.get(victim.homeCityId)?.ownerId !== victim.ownerId)
    )
      return false;
  }
  return true;
}

/** The exhausted activation (a held victim's, a landed unit's). */
function isExhaustedActivationV7(activation: UnitActivationV7): boolean {
  return (
    activation.moved &&
    activation.movedPathLength === 0 &&
    activation.attacked &&
    activation.attacksUsed === 1 &&
    !activation.tendedThisTurn &&
    !activation.inspired &&
    !activation.overrunActive &&
    !activation.escapeAvailable &&
    activation.recovered &&
    activation.captured &&
    activation.handled &&
    activation.specialActed
  );
}

function parseSortedUnitIds(input: unknown): readonly UnitId[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: UnitId[] = [];
  for (const candidate of input) {
    const id = parseUnitIdV7(candidate);
    if (id === null || (values.length > 0 && (values.at(-1) as UnitId) >= id))
      return null;
    values.push(id);
  }
  return values;
}

function parseSortedCoords(input: unknown): readonly CoordV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: CoordV7[] = [];
  for (const candidate of input) {
    const at = parseCoordV7(candidate);
    if (
      at === null ||
      (values.length > 0 && compareCoordsV7(values.at(-1) as CoordV7, at) >= 0)
    )
      return null;
    values.push(at);
  }
  return values;
}

/**
 * The naval branch, the frozen sea
 * (docs/product/RULESET_7_NAVAL_BRANCH.md section 8.3): the ice list,
 * strictly ascending by (y, x) (so no tile holds two). The frozen sea
 * redesign (RULESET_7_ICE_REDESIGN.md section 2.3): no countdown
 * (`turnsLeft` is refused). The naval branch rebuilt (`pulp_wars-tzk6`,
 * 7r137): each entry is `{ at, ownerId }` (`cracked` is refused). The
 * tiles and owners are checked with the cross references (`iceValid`).
 */
function parseIce(input: unknown): readonly IceTileV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: IceTileV7[] = [];
  for (const candidate of input) {
    if (!hasExactKeysV7(candidate, ["at", "ownerId"])) return null;
    const at = parseCoordV7(candidate.at);
    const ownerId = parsePlayerIdV7(candidate.ownerId);
    if (
      at === null ||
      ownerId === null ||
      (values.length > 0 &&
        compareCoordsV7((values.at(-1) as IceTileV7).at, at) >= 0)
    )
      return null;
    values.push({ at, ownerId });
  }
  return values;
}

/**
 * The frozen sea (section 8.3) cross references: the list is empty in a
 * match without an Ice Folk seat; every entry lies on a water tile of the
 * board and is owned by a player of the match; no unit of the Ice Folk kind
 * is embarked, and an Ice Folk seat's units afloat are its own sea beasts
 * (`pulp_wars-lf1r`, 7r142; no Ice Folk unit was afloat before). The
 * frozen sea redesign
 * (RULESET_7_ICE_REDESIGN.md section 2.6): a building on water stands on
 * ice, except a Port or Shipyard on open Shallow Water. The naval branch
 * rebuilt (`pulp_wars-tzk6`, 7r137): no dock stands on ice. Freezes ice
 * docks (`pulp_wars-jjzz`, 7r141): a dock may be iced over again (shut;
 * no unit afloat stands on ice, so none is in it).
 */
/**
 * The one Freeze effect (`pulp_wars-xv0t`, 7r133,
 * docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.2): the stored Snow
 * (already strictly ascending by (y, x)) is empty in a match without an Ice
 * Folk seat, and every entry lies on a land tile of the board that is not a
 * Rift and is no player's territory (stored Snow melts in any territory).
 */
function snowValid(value: CrossInput): boolean {
  if (value.snow.length === 0) return true;
  if (!value.setup.factions.includes("ICE_FOLK")) return false;
  return value.snow.every((at) => {
    const tile = tileAt(value.board, at);
    return (
      tile !== undefined &&
      tile.biome !== null &&
      tile.terrain !== "RIFT" &&
      tile.territoryCityId === null
    );
  });
}

function iceValid(
  value: CrossInput,
  playerById: ReadonlyMap<PlayerStateV7["id"], PlayerStateV7>,
  kindOf: (unit: UnitStateV7) => FactionIdV7 | undefined,
): boolean {
  const iceKeys = new Set(value.ice.map((entry) => key(entry.at)));
  for (const tile of value.board.tiles)
    if (
      tile.biome === null &&
      tile.improvement !== null &&
      !iceKeys.has(key(tile.at)) &&
      !(
        (tile.improvement === "PORT" || tile.improvement === "SHIPYARD") &&
        tile.terrain === "SHALLOW_WATER"
      )
    )
      return false;
  if (!value.setup.factions.includes("ICE_FOLK")) return value.ice.length === 0;
  for (const entry of value.ice) {
    const tile = tileAt(value.board, entry.at);
    const owner = playerById.get(entry.ownerId);
    if (
      tile === undefined ||
      tile.biome !== null ||
      (tile.terrain !== "SHALLOW_WATER" && tile.terrain !== "DEEP_WATER") ||
      owner === undefined
    )
      return false;
  }
  for (const unit of [
    ...value.units,
    ...value.burrowed.map((entry) => entry.unit),
  ]) {
    if (isNeutralOwnerV7(unit.ownerId)) continue;
    // The Ice Folk sea beasts (`pulp_wars-lf1r`, 7r142): a unit of the Ice
    // Folk kind may be in `NAVAL` form (a sea beast) but never embarks, and
    // an Ice Folk seat's units afloat are its own sea beasts (it never
    // boards a ship).
    if (unit.form === "EMBARKED" && kindOf(unit) === "ICE_FOLK") return false;
    if (
      unit.form === "NAVAL" &&
      playerById.get(unit.ownerId)?.faction === "ICE_FOLK" &&
      kindOf(unit) !== "ICE_FOLK"
    )
      return false;
  }
  return true;
}

/**
 * Map curiosities (docs/product/RULESET_7_MAP_CURIOSITIES.md section 10.2;
 * round 2, section 32.2): the curiosity list, strictly ascending by (y, x)
 * (so no tile holds two). It is empty unless the setup's `curiosities` is
 * true on a generated map; every entry stands on its kind's terrain, on no
 * settlement site, treasure chest, resource, improvement, or Rift, 3 or
 * more from every settlement center (section 4.3 rules 2 and 3), and off
 * the board's edge ring. Round 2: a gate names its partner, and the gates
 * are exactly one pair (or none) on a board of width 20 or more; the Well
 * lists the seats that tossed, strictly ascending; no Downed Saucer with a
 * Martian seat, no Graveyard with an Undead seat, and at most one camp.
 * Mission curiosities (E1, `pulp_wars-hmyk.14`): on a mission board (whose
 * setup's `curiosities` is true when its definition places any) neither the
 * distance to the centres nor a board width applies.
 */
function parseCuriosities(
  input: unknown,
  setup: MatchSetupV7,
  board: BoardStateV7,
  treasureChests: readonly CoordV7[],
): readonly CuriosityV7[] | null {
  if (!isDenseArrayV7(input)) return null;
  if (input.length > 0 && !setupHasCuriositiesV7(setup)) return null;
  // Mission curiosities (E1, `pulp_wars-hmyk.14`): a hand-placed tile keeps
  // its kind's tile rules but not the generator's distance to the centres
  // or the board widths.
  const authored = authoredCuriositiesV7(setup);
  const centers = board.tiles
    .filter((tile) => tile.site !== null)
    .map((tile) => tile.at);
  const values: CuriosityV7[] = [];
  for (const candidate of input) {
    if (
      typeof candidate !== "object" ||
      candidate === null ||
      !CURIOSITY_KINDS_V7.includes(
        (candidate as { readonly kind?: unknown }).kind as CuriosityKindV7,
      )
    )
      return null;
    const kind = (candidate as { readonly kind: CuriosityKindV7 }).kind;
    if (
      !hasExactKeysV7(
        candidate,
        kind === "GATE"
          ? ["at", "kind", "partner"]
          : kind === "WISHING_WELL"
            ? ["at", "kind", "tossedBy"]
            : kind === "MOON_GUN"
              ? ["at", "kind", "lastFired"]
              : kind === "GOLD_CLAIM"
                ? ["at", "kind", "left", "ownerId"]
                : kind === "LOST_EXPEDITION"
                  ? ["at", "foundBy", "kind"]
                  : ["at", "kind"],
      )
    )
      return null;
    const at = parseCoordV7(candidate.at);
    if (
      at === null ||
      at.x < 1 ||
      at.y < 1 ||
      at.x > board.width - 2 ||
      at.y > board.height - 2 ||
      (values.length > 0 &&
        compareCoordsV7((values.at(-1) as CuriosityV7).at, at) >= 0)
    )
      return null;
    const tile = board.tiles[at.y * board.width + at.x];
    if (
      tile === undefined ||
      tile.site !== null ||
      tile.resource !== null ||
      tile.improvement !== null ||
      tile.terrain === "RIFT" ||
      !curiosityTerrainLegalV7(kind, tile.terrain) ||
      treasureChests.some((chest) => sameCoordV7(chest, at)) ||
      (!authored &&
        centers.some(
          (center) =>
            Math.max(Math.abs(center.x - at.x), Math.abs(center.y - at.y)) <
            CURIOSITY_CENTER_DISTANCE_V7,
        )) ||
      (kind === "DOWNED_SAUCER" && setup.factions.includes("MARTIAN")) ||
      (kind === "GRAVEYARD" && setup.factions.includes("UNDEAD")) ||
      (!authored &&
        // Round 3 (`pulp_wars-737.20`, section 3.1): the board widths.
        ((kind === "GATE" && setup.width < GATES_MINIMUM_WIDTH_V7) ||
          (kind === "TESLA_TOWER" && setup.width < TESLA_MINIMUM_WIDTH_V7) ||
          (kind === "MOON_GUN" && setup.width < MOON_GUN_MINIMUM_WIDTH_V7) ||
          (kind === "GOLD_CLAIM" && setup.width < GOLD_CLAIM_MINIMUM_WIDTH_V7)))
    )
      return null;
    if (kind === "MOON_GUN") {
      // Round 3 (section 5.3): the player-turn of the Gun's last shot.
      const lastFired: unknown = candidate.lastFired;
      if (lastFired === null) values.push({ kind, at, lastFired: null });
      else {
        if (!hasExactKeysV7(lastFired, ["playerId", "round"])) return null;
        const playerId = parsePlayerIdV7(lastFired.playerId);
        if (
          playerId === null ||
          !isSafeIntegerV7(lastFired.round) ||
          (lastFired.round as number) < 1
        )
          return null;
        values.push({
          kind,
          at,
          lastFired: { round: lastFired.round as number, playerId },
        });
      }
    } else if (kind === "GOLD_CLAIM") {
      // Round 3 (section 6.3): 0 to 30 Coins left; a played-out Claim has
      // no owner.
      const ownerId =
        candidate.ownerId === null ? null : parsePlayerIdV7(candidate.ownerId);
      if (
        (candidate.ownerId !== null && ownerId === null) ||
        !isSafeIntegerV7(candidate.left) ||
        (candidate.left as number) < 0 ||
        (candidate.left as number) > GOLD_CLAIM_TOTAL_V7 ||
        (candidate.left === 0 && ownerId !== null)
      )
        return null;
      values.push({ kind, at, ownerId, left: candidate.left as number });
    } else if (kind === "LOST_EXPEDITION") {
      // Round 3 (section 7.3).
      const foundBy =
        candidate.foundBy === null ? null : parsePlayerIdV7(candidate.foundBy);
      if (candidate.foundBy !== null && foundBy === null) return null;
      values.push({ kind, at, foundBy });
    } else if (kind === "GATE") {
      const partner = parseCoordV7(candidate.partner);
      if (partner === null || sameCoordV7(partner, at)) return null;
      values.push({ kind, at, partner });
    } else if (kind === "WISHING_WELL") {
      const tossedBy = parseStrictlyAscendingIdsV7(
        candidate.tossedBy,
        parsePlayerIdV7,
      );
      if (tossedBy === null) return null;
      values.push({ kind, at, tossedBy });
    } else values.push({ kind, at });
  }
  const gates = values.filter((value) => value.kind === "GATE");
  if (
    (gates.length !== 0 && gates.length !== 2) ||
    gates.some(
      (gate) =>
        !gates.some(
          (other) =>
            other !== gate &&
            sameCoordV7(other.at, gate.partner) &&
            sameCoordV7(other.partner, gate.at),
        ),
    ) ||
    values.filter(
      (value) => value.kind === "DOWNED_SAUCER" || value.kind === "GRAVEYARD",
    ).length > 1 ||
    values.filter((value) => value.kind === "WISHING_WELL").length > 1 ||
    // Round 3 (section 10.2): at most one of each new kind.
    (
      ["TESLA_TOWER", "MOON_GUN", "GOLD_CLAIM", "LOST_EXPEDITION"] as const
    ).some((kind) => values.filter((value) => value.kind === kind).length > 1)
  )
    return null;
  return values;
}

function parsePlayerIdSequence(
  input: unknown,
): readonly NonNullable<ReturnType<typeof parsePlayerIdV7>>[] | null {
  if (!isDenseArrayV7(input)) return null;
  const values: NonNullable<ReturnType<typeof parsePlayerIdV7>>[] = [];
  for (const candidate of input) {
    const id = parsePlayerIdV7(candidate);
    if (id === null || values.includes(id)) return null;
    values.push(id);
  }
  return values;
}

interface CrossInput {
  board: BoardStateV7;
  players: readonly PlayerStateV7[];
  cities: readonly CityStateV7[];
  contributions: readonly PopulationContributionV7[];
  units: readonly UnitStateV7[];
  treasureChests: readonly CoordV7[];
  monsters: readonly MonsterStateV7[];
  graves: readonly CoordV7[];
  plagued: readonly PlagueStatusV7[];
  bitten: readonly BittenStatusV7[];
  eggs: readonly EggStatusV7[];
  shields: readonly ShieldStatusV7[];
  mindControlled: readonly MindControlledStatusV7[];
  frozen: readonly FrozenStatusV7[];
  burrowed: readonly BurrowedEntryV7[];
  surfacedThisTurn: readonly UnitId[];
  bombedThisTurn: readonly UnitId[];
  beamedThisTurn: readonly UnitId[];
  tractorUsedThisTurn: readonly UnitId[];
  mothershipBeams?: readonly MothershipBeamsV7[];
  bloodDebts?: readonly BloodDebtV7[];
  sugarRush: readonly SugarRushStatusV7[];
  crumbs: readonly CrumbsV7[];
  splattedThisTurn: readonly UnitId[];
  tossedThisTurn: readonly UnitId[];
  stuck: readonly CandyStatusEntryV7[];
  toothache: readonly CandyStatusEntryV7[];
  glazedThisTurn: readonly CoordV7[];
  huntedThisTurn: readonly UnitId[];
  berserkThisTurn: readonly UnitId[];
  terrorThisTurn: readonly UnitId[];
  feastedThisTurn: readonly UnitId[];
  ninthUnit: NinthUnitStateV7;
  barricades: readonly BarricadeV7[];
  giants: GiantsStateV7;
  cult: CultStateV7;
  curiosities: readonly CuriosityV7[];
  ice: readonly IceTileV7[];
  snow: readonly CoordV7[];
  choices: readonly PendingChoiceV7[];
  outcome: MatchOutcomeV7 | null;
  humanPlayerId: PlayerStateV7["id"];
  activePlayerId: PlayerStateV7["id"];
  nextEntityId: number;
  round: number;
  setup: MatchSetupV7;
}

function validateCrossReferences(value: CrossInput): boolean {
  const {
    board,
    players,
    cities,
    contributions,
    units,
    treasureChests,
    graves,
    plagued,
    bitten,
    eggs,
    shields,
    mindControlled,
    frozen,
    burrowed,
    surfacedThisTurn,
    bombedThisTurn,
    choices,
    outcome,
  } = value;
  const playerById = new Map(players.map((player) => [player.id, player]));
  const cityById = new Map(cities.map((city) => [city.id, city]));
  // The Mind Control revision (section 2): a unit's kind is the faction of
  // its original owner while it is controlled, else its owner's.
  const controlledById = new Map(
    mindControlled.map((entry) => [entry.unitId, entry]),
  );
  const kindOf = (unit: UnitStateV7): FactionIdV7 | undefined =>
    playerById.get(controlledById.get(unit.id)?.originalOwnerId ?? unit.ownerId)
      ?.faction;
  // The Dwarf revision section 5.2: unit IDs are unique across `units` and
  // `burrowed`, and the next entity ID is above all of them (all-units).
  const burrowedUnits = burrowed.map((entry) => entry.unit);
  // The giants' signatures (section 6.2): a held victim keeps its ID.
  const swallowedUnits = value.giants.swallowed.map((entry) => entry.unit);
  const iceKeys = new Set(value.ice.map((entry) => key(entry.at)));
  const entityIds = [
    ...cities.map((item) => item.id),
    ...contributions.map((item) => item.id),
    ...units.map((item) => item.id),
    ...burrowedUnits.map((item) => item.id),
    ...swallowedUnits.map((item) => item.id),
  ];
  if (
    new Set(entityIds).size !== entityIds.length ||
    Math.max(0, ...entityIds) >= value.nextEntityId
  )
    return false;
  if (
    players.some((player) =>
      player.spoilsClaimedCityIds.some((id) => !cityById.has(id)),
    ) ||
    cities.some((city) => !playerById.has(city.ownerId)) ||
    [...units, ...burrowedUnits].some(
      (unit) =>
        (!playerById.has(unit.ownerId) &&
          !(
            isNeutralOwnerV7(unit.ownerId) &&
            units.includes(unit) &&
            value.monsters.some((entry) => entry.unitId === unit.id)
          )) ||
        (unit.homeCityId !== null &&
          cityById.get(unit.homeCityId)?.ownerId !== unit.ownerId),
    ) ||
    !monstersValid(
      board,
      units,
      value.monsters,
      value.curiosities,
      iceKeys,
      playerById,
    ) ||
    // Round 2 (section 32.2): only seats toss at the Well.
    value.curiosities.some(
      (curiosity) =>
        curiosity.kind === "WISHING_WELL" &&
        curiosity.tossedBy.some((id) => !playerById.has(id)),
    ) ||
    // Round 3 (section 10.2): the Gun's firer is a seat and its shot is no
    // later than the current round; a Claim's owner and the Expedition's
    // finder are seats still in the game (an eliminated owner's Claim is
    // unowned and an eliminated finder's notes are gone).
    value.curiosities.some(
      (curiosity) =>
        (curiosity.kind === "MOON_GUN" &&
          curiosity.lastFired !== null &&
          (!playerById.has(curiosity.lastFired.playerId) ||
            curiosity.lastFired.round > value.round)) ||
        (curiosity.kind === "GOLD_CLAIM" &&
          curiosity.ownerId !== null &&
          playerById.get(curiosity.ownerId)?.status !== "ACTIVE") ||
        (curiosity.kind === "LOST_EXPEDITION" &&
          curiosity.foundBy !== null &&
          playerById.get(curiosity.foundBy)?.status !== "ACTIVE"),
    ) ||
    board.tiles.some(
      (tile) =>
        tile.territoryCityId !== null && !cityById.has(tile.territoryCityId),
    )
  )
    return false;
  if (
    new Set(cities.map((city) => key(city.at))).size !== cities.length ||
    new Set(players.map((player) => player.color)).size !== players.length
  )
    return false;
  if (
    players.some(
      (player) =>
        player.status === "ELIMINATED" &&
        (cities.some((city) => city.ownerId === player.id) ||
          units.some((unit) => unit.ownerId === player.id) ||
          burrowedUnits.some((unit) => unit.ownerId === player.id) ||
          swallowedUnits.some((unit) => unit.ownerId === player.id)),
    )
  )
    return false;
  if (
    ![
      ...players.flatMap((player) => player.explored),
      ...cities.map((city) => city.at),
      ...units.map((unit) => unit.at),
      ...contributions.map((item) => item.source.at),
      ...treasureChests,
    ].every((at) => onBoard(board, at))
  )
    return false;
  if (new Set(units.map((unit) => key(unit.at))).size !== units.length)
    return false;
  for (const unit of units) {
    // Map curiosities: a Monster's tile is checked by `monstersValid`.
    if (isNeutralOwnerV7(unit.ownerId)) continue;
    const tile = tileAt(board, unit.at);
    const owner = playerById.get(unit.ownerId);
    const kind = kindOf(unit);
    if (
      tile === undefined ||
      owner === undefined ||
      kind === undefined ||
      // Revision 19: an Egg stands on land like a land-form unit; only naval
      // and embarked units are afloat.
      // The frozen sea (naval branch section 8.3): a land-form unit may
      // stand on an ice tile (water with an ice entry); an Egg never does.
      // Flyers over water (`pulp_wars-7pi5`, `7r116`): a land-form flyer
      // may stand on any water tile (it is in the air, never afloat).
      // Ice Folk freeze rework (`pulp_wars-s55m.1`): no unit afloat is ever
      // on ice (there is no Icebound).
      // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): a land-form
      // swimmer (the Walrus) may stand on open water that is no dock. Deep
      // Water needs Navigation to enter, not to stand on: a Walrus a Brain
      // swam out to Deep Water and then released to an owner without Pack
      // Ice stays there and may swim back to Shallow Water. The Ice Folk sea
      // beasts (`pulp_wars-lf1r`, 7r142): an Ice Folk unit afloat may stand
      // on ice.
      (isAfloatFormV7(unit.form)
        ? tile.biome !== null ||
          (iceKeys.has(key(unit.at)) && kind !== "ICE_FOLK")
        : tile.biome === null &&
          !(
            unit.form === "LAND" &&
            (iceKeys.has(key(unit.at)) ||
              roleMechanicsV7(unit.role, kind).movementMode === "FLY" ||
              (roleMechanicsV7(unit.role, kind).swims && swimEntryV7(tile)))
          )) ||
      (isAfloatFormV7(unit.form) &&
        tile.terrain === "DEEP_WATER" &&
        !owner.researchedTechs.includes("NAVIGATION")) ||
      // The Rift (RULESET_7_RIFT.md section 4): only a land-form flyer.
      (tile.terrain === "RIFT" &&
        (unit.form !== "LAND" ||
          roleMechanicsV7(unit.role, kind).movementMode !== "FLY"))
    )
      return false;
  }
  for (const city of cities) {
    const center = tileAt(board, city.at);
    if (
      center === undefined ||
      center.territoryCityId !== city.id ||
      center.site === null ||
      city.isCapital !== (center.site === "CAPITAL")
    )
      return false;
    if (
      city.rewards.some((reward) => reward.reachedLevel > city.level) ||
      city.expanded
    )
      return false;
  }
  for (const player of players) {
    if (
      player.status === "ACTIVE" &&
      !cities.some((city) => city.ownerId === player.id)
    )
      return false;
    const originalCapital = cityById.get(player.originalCapitalCityId);
    if (
      originalCapital === undefined ||
      !originalCapital.isCapital ||
      player.originalCapitalCityId !== player.seat * 2 + 1
    )
      return false;
  }
  if (
    new Set(players.map((player) => player.originalCapitalCityId)).size !==
    players.length
  )
    return false;
  const firstUnrewarded = [...cities]
    .filter((city) => city.ownerId === value.activePlayerId)
    .sort((left, right) => left.id - right.id)
    .flatMap((city) => {
      for (let level = 2; level <= city.level; level += 1)
        if (!city.rewards.some((reward) => reward.reachedLevel === level))
          return [{ city, level }];
      return [];
    })[0];
  if (firstUnrewarded === undefined) {
    if (choices.length !== 0) return false;
  } else {
    const choice = choices[0];
    if (
      choice === undefined ||
      choice.cityId !== firstUnrewarded.city.id ||
      choice.reachedLevel !== firstUnrewarded.level ||
      choice.candidates.join() !==
        rewardCandidatesForLevelV7(firstUnrewarded.level).join()
    )
      return false;
  }
  if (
    !populationLedgerValid(
      board,
      players,
      cities,
      units,
      contributions,
      value.setup,
      value.humanPlayerId,
      value.ice,
    )
  )
    return false;
  for (const achievement of ACHIEVEMENT_IDS_V7) {
    const monuments = contributions.filter(
      (contribution) =>
        contribution.source.kind === "MONUMENT" &&
        contribution.source.achievement === achievement,
    ).length;
    const funded = players.filter(
      (player) =>
        player.achievementEntitlements.find(
          (entitlement) => entitlement.achievement === achievement,
        )?.spent === true,
    ).length;
    if (monuments > funded) return false;
  }
  // A builder's faction (pulp_wars-eu3r.3) names a seat that spent the
  // achievement: no more Monuments of an achievement and faction than seats
  // of that faction that spent it.
  const builtByFaction = new Map<string, number>();
  for (const { source } of contributions)
    if (source.kind === "MONUMENT") {
      const slot = `${source.achievement}:${source.builderFaction}`;
      builtByFaction.set(slot, (builtByFaction.get(slot) ?? 0) + 1);
    }
  for (const [slot, built] of builtByFaction) {
    const funders = players.filter((player) =>
      player.achievementEntitlements.some(
        (entitlement) =>
          entitlement.spent &&
          `${entitlement.achievement}:${player.faction}` === slot,
      ),
    ).length;
    if (built > funders) return false;
  }
  if (
    choices.some((choice) => {
      const city = cityById.get(choice.cityId);
      return (
        city === undefined ||
        playerById.get(city.ownerId)?.status !== "ACTIVE" ||
        choice.reachedLevel > city.level
      );
    })
  )
    return false;
  for (const chest of treasureChests) {
    const tile = tileAt(board, chest);
    if (
      tile === undefined ||
      tile.biome === null ||
      tile.terrain === "MOUNTAIN" ||
      tile.terrain === "RIFT" ||
      tile.site !== null ||
      tile.resource !== null ||
      tile.improvement !== null ||
      units.some((unit) => sameCoordV7(unit.at, chest))
    )
      return false;
  }
  // Revision 13 Graves exist only in matches with an Undead seat and only on
  // land tiles that are not settlement sites or treasure chests.
  if (graves.length > 0 && !gravesEnabledV7(value.setup)) return false;
  for (const grave of graves) {
    const tile = tileAt(board, grave);
    if (
      tile === undefined ||
      tile.biome === null ||
      tile.terrain === "RIFT" ||
      tile.site !== null ||
      treasureChests.some((chest) => sameCoordV7(chest, grave))
    )
      return false;
  }
  // Revision 14 afflictions exist only in matches with an Undead seat, only
  // on living units on the board, with a living source Lich and an active
  // Undead biter player.
  if (
    (plagued.length > 0 || bitten.length > 0) &&
    !gravesEnabledV7(value.setup)
  )
    return false;
  // The Dwarf revision section 5.2: status entries stay on burrowed units.
  const unitById = new Map(
    [...units, ...burrowedUnits].map((unit) => [unit.id, unit]),
  );
  if (
    !burrowedValid(
      board,
      playerById,
      kindOf,
      units,
      burrowed,
      treasureChests,
      value.setup,
    ) ||
    !turnListsValid(
      kindOf,
      units,
      surfacedThisTurn,
      bombedThisTurn,
      value.activePlayerId,
      value.setup,
    ) ||
    !martianTurnListsValid(
      kindOf,
      units,
      value.beamedThisTurn,
      value.tractorUsedThisTurn,
      value.mothershipBeams ?? [],
      value.activePlayerId,
      value.setup,
    ) ||
    !ledgerValidV7(value) ||
    !candyListsValid(value, playerById, kindOf) ||
    !ninthUnitValid(value, playerById, kindOf) ||
    !barricadesValid(value, playerById) ||
    !giantsValid(value, playerById, kindOf) ||
    !cultValid(value, playerById) ||
    !iceValid(value, playerById, kindOf) ||
    !snowValid(value) ||
    // The Dinosaur pass, correction: `huntedThisTurn` is empty in a match
    // without a Dinosaur seat, and names units on the board that do not
    // belong to the active seat.
    (value.huntedThisTurn.length > 0 &&
      (!value.setup.factions.includes("DINOSAUR") ||
        value.huntedThisTurn.some((unitId) => {
          const unit = units.find((item) => item.id === unitId);
          return (
            unit === undefined ||
            unit.hp <= 0 ||
            unit.ownerId === value.activePlayerId
          );
        }))) ||
    // Goblin explosions and Berserk (`pulp_wars-w49.35`): `berserkThisTurn`
    // is empty in a match without a Goblin seat, and names units on the
    // board that belong to the active seat.
    (value.berserkThisTurn.length > 0 &&
      (!value.setup.factions.includes("GOBLIN") ||
        value.berserkThisTurn.some((unitId) => {
          const unit = units.find((item) => item.id === unitId);
          return (
            unit === undefined ||
            unit.hp <= 0 ||
            unit.ownerId !== value.activePlayerId
          );
        }))) ||
    // The Vampire and Banshee rework (`pulp_wars-ty6i`): `terrorThisTurn`
    // and `feastedThisTurn` are empty in a match without an Undead seat.
    // Terror names units on the board that are neither the active seat's
    // nor neutral; Feast names land-form units of the active seat whose
    // role (under their kind) has Feast and that have attacked.
    ((value.terrorThisTurn.length > 0 || value.feastedThisTurn.length > 0) &&
      !value.setup.factions.includes("UNDEAD")) ||
    value.terrorThisTurn.some((unitId) => {
      const unit = units.find((item) => item.id === unitId);
      return (
        unit === undefined ||
        unit.hp <= 0 ||
        unit.ownerId === value.activePlayerId ||
        isNeutralOwnerV7(unit.ownerId)
      );
    }) ||
    value.feastedThisTurn.some((unitId) => {
      const unit = units.find((item) => item.id === unitId);
      const kind = unit === undefined ? undefined : kindOf(unit);
      return (
        unit === undefined ||
        kind === undefined ||
        unit.hp <= 0 ||
        unit.ownerId !== value.activePlayerId ||
        unit.form !== "LAND" ||
        !unit.activation.attacked ||
        !effectiveRoleRuleV7(unit.role, kind).abilities.includes("FEAST")
      );
    })
  )
    return false;
  // Revision 19: an Egg takes no status, so it is never plagued or bitten.
  // The Dwarf revision section 2.3: the per-unit living test (a construct is
  // never plagued or bitten).
  // Map curiosities (section 8.6): a Monster takes no status.
  // Full-strength risings (`pulp_wars-1uof`, 7r139): a daemon may be
  // plagued or bitten, the Unstoppable Herald never.
  const living = (unit: UnitStateV7 | undefined): boolean =>
    unit !== undefined &&
    unit.hp > 0 &&
    !isNeutralOwnerV7(unit.ownerId) &&
    unit.form !== "EGG" &&
    kindOf(unit) !== "UNDEAD" &&
    !unitIsUnstoppableV7(unit) &&
    !roleMechanicsV7(unit.role, kindOf(unit) ?? "ORIGINAL").construct;
  for (const entry of plagued) {
    const source = unitById.get(entry.sourceUnitId);
    const sourceFaction = source === undefined ? undefined : kindOf(source);
    if (
      !living(unitById.get(entry.unitId)) ||
      source === undefined ||
      source.hp <= 0 ||
      sourceFaction !== "UNDEAD" ||
      !effectiveRoleRuleV7(source.role, sourceFaction).abilities.includes(
        "PLAGUE",
      )
    )
      return false;
  }
  for (const entry of bitten) {
    const biter = playerById.get(entry.biterPlayerId);
    if (
      !living(unitById.get(entry.unitId)) ||
      biter === undefined ||
      biter.status !== "ACTIVE" ||
      biter.faction !== "UNDEAD" ||
      entry.biterUnitId >= value.nextEntityId
    )
      return false;
  }
  // Revision 19 Eggs (section 6.1): one entry per unit of form `EGG` and
  // none otherwise, and only in a match with a Dinosaur seat. Each Egg's
  // countdown is at most its role's hatch time, its home city exists and is
  // its owner's, and it stands on a land tile of that city's territory next
  // to the city center.
  if (
    eggs.length !== units.filter((unit) => unit.form === "EGG").length ||
    (eggs.length > 0 && !value.setup.factions.includes("DINOSAUR"))
  )
    return false;
  for (const entry of eggs) {
    const egg = unitById.get(entry.unitId);
    if (egg === undefined || egg.form !== "EGG") return false;
    const faction = kindOf(egg);
    const home =
      egg.homeCityId === null ? undefined : cityById.get(egg.homeCityId);
    const tile = tileAt(board, egg.at);
    if (
      faction === undefined ||
      entry.turnsRemaining >
        (roleMechanicsV7(egg.role, faction).hatchTurns ?? 0) ||
      home === undefined ||
      home.ownerId !== egg.ownerId ||
      tile === undefined ||
      tile.biome === null ||
      tile.territoryCityId !== home.id ||
      Math.max(
        Math.abs(egg.at.x - home.at.x),
        Math.abs(egg.at.y - home.at.y),
      ) !== 1
    )
      return false;
  }
  // The Martian revision side lists (sections 5.1, 6.2, and 8.2). Every
  // entry needs a role that only the Martian registration has, so all of
  // them are empty in a match without a Martian seat.
  // The Mind Control revision (section 2.1): each controlled unit is a
  // living unit that is not an Egg, on the board or burrowed, with no home,
  // owned by a Martian seat other than its original owner; its Brain is a
  // living unit on the board of the same owner, not itself controlled,
  // whose role under its kind has Mind Control. Bolder abilities
  // (`pulp_wars-w49.42`, 7r99): any kind role, size, and form but an Egg (a
  // giant, a two-slot unit, a construct, a daemon, a ship); since
  // `pulp_wars-ev6q` (7r129) any number per Brain (1 to 3 before).
  if (mindControlled.length > 0 && !value.setup.factions.includes("MARTIAN"))
    return false;
  for (const entry of mindControlled) {
    const unit = unitById.get(entry.unitId);
    const brain = units.find((candidate) => candidate.id === entry.brainUnitId);
    const kind = unit === undefined ? undefined : kindOf(unit);
    const brainKind = brain === undefined ? undefined : kindOf(brain);
    if (
      unit === undefined ||
      kind === undefined ||
      unit.hp <= 0 ||
      unit.form === "EGG" ||
      unit.homeCityId !== null ||
      entry.originalOwnerId === unit.ownerId ||
      !playerById.has(entry.originalOwnerId) ||
      playerById.get(unit.ownerId)?.faction !== "MARTIAN" ||
      brain === undefined ||
      brainKind === undefined ||
      brain.hp <= 0 ||
      brain.ownerId !== unit.ownerId ||
      controlledById.has(brain.id) ||
      !effectiveRoleRuleV7(brain.role, brainKind).abilities.includes(
        "MIND_CONTROL",
      )
    )
      return false;
  }
  for (const entry of shields) {
    const unit = unitById.get(entry.unitId);
    const faction = unit === undefined ? undefined : kindOf(unit);
    if (unit === undefined || unit.hp <= 0 || faction === undefined)
      return false;
    const maximum = roleMechanicsV7(unit.role, faction).shield;
    if (
      maximum === 0 ||
      entry.shield > Math.max(maximum, FORCE_FIELD_SHIELD_V7)
    )
      return false;
  }
  // Ice Folk Freeze (section 21.2): every Frozen entry needs a living unit
  // that is not an Egg (ships and embarked units freeze like anyone since
  // `pulp_wars-s55m.1`), and only a match with an Ice Folk seat has entries.
  if (frozen.length > 0 && !value.setup.factions.includes("ICE_FOLK"))
    return false;
  for (const entry of frozen) {
    const unit = unitById.get(entry.unitId);
    if (
      unit === undefined ||
      unit.hp <= 0 ||
      isNeutralOwnerV7(unit.ownerId) ||
      unit.form === "EGG"
    )
      return false;
  }
  if (outcome !== null) {
    if (outcome.kind === "DEFEAT") {
      if (
        outcome.humanId !== value.humanPlayerId ||
        !playerById.has(outcome.defeatedByPlayerId)
      )
        return false;
    } else if (!playerById.has(outcome.winnerId)) return false;
    // Score and modes (section 4.2): the ranking names every player once,
    // the winner (or the human's defeater) first.
    if (outcome.kind !== "HEADLESS_VICTORY" && outcome.ranking !== undefined) {
      const first =
        outcome.kind === "VICTORY"
          ? outcome.winnerId
          : outcome.defeatedByPlayerId;
      if (
        outcome.ranking[0] !== first ||
        // Online multiplayer (`pulp_wars-eqc6.1`): a Victory exactly when
        // a human seat ranks first (the human, without `humanSeats`).
        (outcome.kind === "VICTORY") !==
          (first === value.humanPlayerId ||
            isHumanPlayerIdV7(value.setup, first)) ||
        !sameSet(
          outcome.ranking,
          players.map((player) => player.id),
        )
      )
        return false;
    }
  }
  return true;
}

/**
 * Map curiosities (section 10.2; round 2, section 32.2): every `monsters`
 * entry has a unit on the board with the neutral owner, every neutral unit
 * has an entry, and every `provokedBy` ID is a unit on the board that is
 * not neutral. Each neutral unit stands where its breed may (the occupancy
 * and chest tests are the ordinary unit checks): the Spider on a tile of
 * its area (Grass, Forest, or Mountain, 3 or more from every settlement
 * center, not a site); a guard on such a tile of its camp's area, never the
 * centre, with its `home` a camp centre of its kind (a Grunt, Ray Gunner,
 * or Shield Projector: a Downed Saucer; a Zombie: a Graveyard); Bigfoot on
 * its habitat. A camp never shares the board with a Spider. An Unbound
 * daemon (the Cultists, section 6.4) stands on land or ice, and its
 * summoner is a Cult seat of the match.
 */
function monstersValid(
  board: BoardStateV7,
  units: readonly UnitStateV7[],
  monsters: readonly MonsterStateV7[],
  curiosities: readonly CuriosityV7[],
  iceKeys: ReadonlySet<string>,
  playerById: ReadonlyMap<PlayerStateV7["id"], PlayerStateV7>,
): boolean {
  const neutral = units.filter((unit) => isNeutralOwnerV7(unit.ownerId));
  if (neutral.length !== monsters.length) return false;
  const centers = board.tiles.filter((tile) => tile.site !== null);
  const camp = curiosities.some(
    (curiosity) =>
      curiosity.kind === "DOWNED_SAUCER" || curiosity.kind === "GRAVEYARD",
  );
  if (monsters.some((entry) => entry.breed === "GIANT_SPIDER") && camp)
    return false;
  // Round 3, bead B (section 10.2): the Sea Serpent is the board's one
  // danger: never with a Spider or a camp.
  if (
    monsters.some((entry) => entry.breed === "SEA_SERPENT") &&
    (camp || monsters.some((entry) => entry.breed === "GIANT_SPIDER"))
  )
    return false;
  for (const entry of monsters) {
    const unit = neutral.find((candidate) => candidate.id === entry.unitId);
    const tile = unit === undefined ? undefined : tileAt(board, unit.at);
    if (
      unit === undefined ||
      tile === undefined ||
      tileAt(board, entry.home) === undefined ||
      entry.provokedBy.some(
        (id) =>
          !units.some(
            (candidate) =>
              candidate.id === id && !isNeutralOwnerV7(candidate.ownerId),
          ),
      )
    )
      return false;
    // The Cultists (RULESET_7_CULTISTS.md section 6.4): an Unbound daemon
    // stands wherever it broke loose or rampaged to: on land (a center
    // included, until its first move) or on ice. Its summoner is a Cult
    // seat of the match (it may be out of it by now).
    if (isDaemonBreedV7(entry.breed)) {
      const summoner =
        entry.unbound === undefined
          ? undefined
          : playerById.get(entry.unbound.summonerPlayerId);
      if (
        summoner === undefined ||
        !factionHasFavourV7(summoner.faction) ||
        unit.summoned !== entry.breed ||
        !(
          tile.terrain === "GRASS" ||
          tile.terrain === "FOREST" ||
          tile.terrain === "MOUNTAIN" ||
          iceKeys.has(key(unit.at))
        )
      )
        return false;
      continue;
    }
    // The Cultists (section 9.3, `pulp_wars-mch9.8`): a Tentacle is rooted
    // where it rose: any land or water tile but a Rift, never a settlement
    // center. (`cultValid` checks its `cult.tentacles` entry.)
    if (entry.breed === "TENTACLE") {
      if (
        unit.summoned !== "TENTACLE" ||
        tile.site !== null ||
        tile.terrain === "RIFT"
      )
        return false;
      continue;
    }
    // Round 3, bead B (section 8.3): the Sea Serpent stands on open water
    // (no ice, no dock) within 3 of home, 3 or more from every centre.
    if (entry.breed === "SEA_SERPENT") {
      if (
        tile.site !== null ||
        (tile.terrain !== "SHALLOW_WATER" && tile.terrain !== "DEEP_WATER") ||
        tile.improvement === "PORT" ||
        tile.improvement === "SHIPYARD" ||
        iceKeys.has(key(unit.at)) ||
        Math.max(
          Math.abs(unit.at.x - entry.home.x),
          Math.abs(unit.at.y - entry.home.y),
        ) > SEA_SERPENT_AREA_RADIUS_V7 ||
        centers.some(
          (center) =>
            Math.max(
              Math.abs(center.at.x - unit.at.x),
              Math.abs(center.at.y - unit.at.y),
            ) < CURIOSITY_CENTER_DISTANCE_V7,
        )
      )
        return false;
      continue;
    }
    if (entry.breed === "BIGFOOT") {
      if (
        !bigfootHabitatV7(
          board,
          entry.home,
          centers.map((center) => center.at),
          curiosityTilesV7({ curiosities, monsters }),
        ).some((at) => at.x === unit.at.x && at.y === unit.at.y)
      )
        return false;
      continue;
    }
    if (
      tile.site !== null ||
      (tile.terrain !== "GRASS" &&
        tile.terrain !== "FOREST" &&
        tile.terrain !== "MOUNTAIN") ||
      Math.max(
        Math.abs(unit.at.x - entry.home.x),
        Math.abs(unit.at.y - entry.home.y),
      ) > MONSTER_HOME_RADIUS_V7 ||
      centers.some(
        (center) =>
          Math.max(
            Math.abs(center.at.x - unit.at.x),
            Math.abs(center.at.y - unit.at.y),
          ) < CURIOSITY_CENTER_DISTANCE_V7,
      )
    )
      return false;
    if (isGuardBreedV7(entry.breed)) {
      const camp = guardCampKindV7(entry.breed);
      if (
        (unit.at.x === entry.home.x && unit.at.y === entry.home.y) ||
        !curiosities.some(
          (curiosity) =>
            curiosity.kind === camp &&
            curiosity.at.x === entry.home.x &&
            curiosity.at.y === entry.home.y,
        )
      )
        return false;
    }
  }
  return true;
}

/**
 * The Dwarf revision (section 5.2) state parsing of the burrowed list: only
 * in a match with a Dwarf seat; every unit of the Dwarf kind (the Mind
 * Control revision: a controlled Mole burrows for its controller); a Mole
 * entry (role
 * with `TUNNEL`, no Mole ID) or a rider entry (role with `RIDES_TUNNEL`, the
 * ID of a burrowed Mole of the same owner on a tile next to its own, one
 * rider per Mole); land form; every mound tile on the board, land, not a
 * Rift, not a settlement site, with no unit and no treasure chest, and not
 * shared by another entry.
 */
function burrowedValid(
  board: BoardStateV7,
  playerById: ReadonlyMap<PlayerStateV7["id"], PlayerStateV7>,
  kindOf: (unit: UnitStateV7) => FactionIdV7 | undefined,
  units: readonly UnitStateV7[],
  burrowed: readonly BurrowedEntryV7[],
  treasureChests: readonly CoordV7[],
  setup: MatchSetupV7,
): boolean {
  if (burrowed.length === 0) return true;
  if (!setup.factions.includes("DWARF")) return false;
  const byId = new Map(burrowed.map((entry) => [entry.unit.id, entry]));
  const tiles = new Set<string>();
  const ridden = new Set<number>();
  for (const entry of burrowed) {
    const unit = entry.unit;
    const owner = playerById.get(unit.ownerId);
    const tile = tileAt(board, unit.at);
    if (
      owner === undefined ||
      kindOf(unit) !== "DWARF" ||
      unit.form !== "LAND" ||
      units.some((other) => other.id === unit.id) ||
      tile === undefined ||
      tile.biome === null ||
      tile.terrain === "RIFT" ||
      tile.site !== null ||
      units.some((other) => sameCoordV7(other.at, unit.at)) ||
      treasureChests.some((chest) => sameCoordV7(chest, unit.at)) ||
      tiles.has(key(unit.at))
    )
      return false;
    tiles.add(key(unit.at));
    const mechanics = roleMechanicsV7(unit.role, "DWARF");
    if (entry.moleUnitId === null) {
      if (mechanics.tunnelRange === 0) return false;
      continue;
    }
    const mole = byId.get(entry.moleUnitId);
    if (
      !mechanics.ridesTunnel ||
      mole === undefined ||
      mole.moleUnitId !== null ||
      mole.unit.ownerId !== unit.ownerId ||
      Math.max(
        Math.abs(mole.unit.at.x - unit.at.x),
        Math.abs(mole.unit.at.y - unit.at.y),
      ) !== 1 ||
      ridden.has(entry.moleUnitId)
    )
      return false;
    ridden.add(entry.moleUnitId);
  }
  return true;
}

/**
 * The Dwarf revision (sections 5.4 and 6.3): `surfacedThisTurn` lists only
 * units on the board of the Dwarf kind owned by the active player;
 * `bombedThisTurn` lists only units on the board, and only in a match with
 * a Dwarf seat. The Mind Control revision (section 5.3): a controlled Mole
 * surfaces, and a controlled Gyrocopter bombs, for its controller, so the
 * active player need not be a Dwarf seat.
 */
function turnListsValid(
  kindOf: (unit: UnitStateV7) => FactionIdV7 | undefined,
  units: readonly UnitStateV7[],
  surfacedThisTurn: readonly UnitId[],
  bombedThisTurn: readonly UnitId[],
  activePlayerId: PlayerStateV7["id"],
  setup: MatchSetupV7,
): boolean {
  if (surfacedThisTurn.length === 0 && bombedThisTurn.length === 0) return true;
  if (!setup.factions.includes("DWARF")) return false;
  const unitById = new Map(units.map((unit) => [unit.id, unit]));
  return (
    surfacedThisTurn.every((unitId) => {
      const unit = unitById.get(unitId);
      return (
        unit !== undefined &&
        unit.ownerId === activePlayerId &&
        kindOf(unit) === "DWARF"
      );
    }) && bombedThisTurn.every((unitId) => unitById.has(unitId))
  );
}

/**
 * The Martian balance revision (`pulp_wars-1wy.3`): `beamedThisTurn` lists
 * only units on the board owned by the active player (a controlled unit
 * included); `tractorUsedThisTurn` lists only units on the board owned by
 * the active player whose role, under its kind, has the Heavy Tractor Beam
 * (in land form when it pulled; before `7r116` it may have self-launched since).
 * `pulp_wars-eg3k` (7r146): `mothershipBeams` lists only units on the board
 * owned by the active player whose role, under its kind, has the
 * `mothershipBeam` mechanic. All are empty in a match without a Martian
 * seat.
 */
function martianTurnListsValid(
  kindOf: (unit: UnitStateV7) => FactionIdV7 | undefined,
  units: readonly UnitStateV7[],
  beamedThisTurn: readonly UnitId[],
  tractorUsedThisTurn: readonly UnitId[],
  mothershipBeams: readonly MothershipBeamsV7[],
  activePlayerId: PlayerStateV7["id"],
  setup: MatchSetupV7,
): boolean {
  if (
    beamedThisTurn.length === 0 &&
    tractorUsedThisTurn.length === 0 &&
    mothershipBeams.length === 0
  )
    return true;
  if (!setup.factions.includes("MARTIAN")) return false;
  const unitById = new Map(units.map((unit) => [unit.id, unit]));
  const mechanicsOf = (unit: UnitStateV7): RoleMechanicsV7 | undefined => {
    const kind = kindOf(unit);
    return kind === undefined ? undefined : roleMechanicsV7(unit.role, kind);
  };
  return (
    beamedThisTurn.every(
      (unitId) => unitById.get(unitId)?.ownerId === activePlayerId,
    ) &&
    tractorUsedThisTurn.every((unitId) => {
      const unit = unitById.get(unitId);
      // No form test: an older state may hold a Mothership that pulled and
      // then self-launched on water in the same turn (before `7r116`).
      return (
        unit !== undefined &&
        unit.ownerId === activePlayerId &&
        mechanicsOf(unit)?.heavyTractorBeam === true
      );
    }) &&
    mothershipBeams.every((entry) => {
      const unit = unitById.get(entry.unitId);
      return (
        unit !== undefined &&
        unit.ownerId === activePlayerId &&
        mechanicsOf(unit)?.mothershipBeam === true
      );
    })
  );
}

/**
 * The Ledger (`pulp_wars-v0uy`, 7r155): a stored `bloodDebts` is a non-empty
 * list of whole prices; its order and its references are checked by
 * `ledgerValidV7`.
 */
function parseBloodDebts(input: unknown): readonly BloodDebtV7[] | null {
  if (!isDenseArrayV7(input) || input.length === 0) return null;
  const entries: BloodDebtV7[] = [];
  for (const candidate of input) {
    if (!hasExactKeysV7(candidate, ["coins", "playerId", "unitId"]))
      return null;
    const playerId = parsePlayerIdV7(candidate.playerId);
    const unitId = parseUnitIdV7(candidate.unitId);
    if (
      playerId === null ||
      unitId === null ||
      !isPositiveSafeIntegerV7(candidate.coins)
    )
      return null;
    entries.push({ playerId, unitId, coins: candidate.coins });
  }
  return entries;
}

/**
 * `pulp_wars-eg3k` (7r146): a stored `mothershipBeams` is a non-empty list
 * sorted by strictly ascending `unitId`, each `beams` 1 to
 * `MOTHERSHIP_BEAMS_PER_TURN_V7` (the key is absent when no Mothership has
 * beamed this turn).
 */
function parseMothershipBeams(
  input: unknown,
): readonly MothershipBeamsV7[] | null {
  if (!isDenseArrayV7(input) || input.length === 0) return null;
  const entries: MothershipBeamsV7[] = [];
  for (const candidate of input) {
    if (!hasExactKeysV7(candidate, ["beams", "unitId"])) return null;
    const unitId = parseUnitIdV7(candidate.unitId);
    const beams = candidate.beams;
    const last = entries.at(-1);
    if (
      unitId === null ||
      !isPositiveSafeIntegerV7(beams) ||
      beams > MOTHERSHIP_BEAMS_PER_TURN_V7 ||
      (last !== undefined && last.unitId >= unitId)
    )
      return null;
    entries.push({ unitId, beams });
  }
  return entries;
}

/**
 * The Candy revision (docs/product/RULESET_7_CANDY.md section 13): the
 * Candy lists are empty in a match without a Candy seat. A `sugarRush` entry
 * names a unit on the board of kind `CANDY` in land, embarked, or (themed
 * naval branches, `pulp_wars-5ti.21`) naval form; a
 * `splattedThisTurn` entry a unit on the board that is not a neutral
 * Monster; a `tossedThisTurn` entry a unit on the board in land form; a
 * `crumbs` entry lies on a land tile that is not a Rift, a chest tile, or a
 * curiosity tile (the Candy redesign: a settlement site holds Crumbs), is
 * owned by an active Candy seat, and has a role that leaves Crumbs under the
 * Candy registration. The Candy redesign (section 6.2): a `stuck` or
 * `toothache` entry names a unit on the board that is not an Egg and not a
 * neutral Monster; a `glazedThisTurn` tile is a land tile.
 */
function candyListsValid(
  value: CrossInput,
  playerById: ReadonlyMap<PlayerStateV7["id"], PlayerStateV7>,
  kindOf: (unit: UnitStateV7) => FactionIdV7 | undefined,
): boolean {
  const {
    sugarRush,
    crumbs,
    splattedThisTurn,
    tossedThisTurn,
    stuck,
    toothache,
    glazedThisTurn,
  } = value;
  if (
    sugarRush.length === 0 &&
    crumbs.length === 0 &&
    splattedThisTurn.length === 0 &&
    tossedThisTurn.length === 0 &&
    stuck.length === 0 &&
    toothache.length === 0 &&
    glazedThisTurn.length === 0
  )
    return true;
  if (!value.setup.factions.includes("CANDY")) return false;
  const unitById = new Map(value.units.map((unit) => [unit.id, unit]));
  for (const entry of sugarRush) {
    const unit = unitById.get(entry.unitId);
    if (
      unit === undefined ||
      unit.hp <= 0 ||
      isNeutralOwnerV7(unit.ownerId) ||
      kindOf(unit) !== "CANDY" ||
      // Themed naval branches (`pulp_wars-5ti.21`): a Candy ship Rushes
      // afloat with Sugar Sails.
      (unit.form !== "LAND" &&
        unit.form !== "EMBARKED" &&
        unit.form !== "NAVAL")
    )
      return false;
  }
  for (const unitId of splattedThisTurn) {
    const unit = unitById.get(unitId);
    if (unit === undefined || unit.hp <= 0 || isNeutralOwnerV7(unit.ownerId))
      return false;
  }
  for (const unitId of tossedThisTurn) {
    const unit = unitById.get(unitId);
    if (unit === undefined || unit.hp <= 0 || unit.form !== "LAND")
      return false;
  }
  for (const entry of [...stuck, ...toothache]) {
    const unit = unitById.get(entry.unitId);
    if (
      unit === undefined ||
      unit.hp <= 0 ||
      unit.form === "EGG" ||
      isNeutralOwnerV7(unit.ownerId)
    )
      return false;
  }
  for (const at of glazedThisTurn) {
    const tile = tileAt(value.board, at);
    if (tile === undefined || tile.biome === null) return false;
  }
  for (const entry of crumbs) {
    const tile = tileAt(value.board, entry.at);
    const owner = playerById.get(entry.ownerId);
    if (
      tile === undefined ||
      tile.biome === null ||
      tile.terrain === "RIFT" ||
      value.treasureChests.some((chest) => sameCoordV7(chest, entry.at)) ||
      value.curiosities.some((curiosity) =>
        sameCoordV7(curiosity.at, entry.at),
      ) ||
      owner === undefined ||
      owner.status !== "ACTIVE" ||
      owner.faction !== "CANDY" ||
      !roleMechanicsV7(entry.role, "CANDY").leavesCrumbs
    )
      return false;
  }
  return true;
}

function populationLedgerValid(
  board: BoardStateV7,
  players: readonly PlayerStateV7[],
  cities: readonly CityStateV7[],
  units: readonly UnitStateV7[],
  contributions: readonly PopulationContributionV7[],
  setup: MatchSetupV7,
  humanPlayerId: PlayerStateV7["id"],
  ice: readonly IceTileV7[],
): boolean {
  const roadGraph = {
    board,
    cities,
    players,
    units,
    setup,
    humanPlayerId,
    ice,
  };
  const cityById = new Map(cities.map((city) => [city.id, city]));
  const liveByCoord = new Map<string, PopulationContributionV7>();
  const permanent = new Set<string>();
  for (const contribution of contributions) {
    const city = cityById.get(contribution.cityId);
    if (city === undefined) return false;
    if (contribution.category === "LIVE") {
      if (
        (contribution.source.kind !== "IMPROVEMENT" &&
          contribution.source.kind !== "MONUMENT") ||
        liveByCoord.has(key(contribution.source.at))
      )
        return false;
      const tile = tileAt(board, contribution.source.at);
      if (
        tile?.territoryCityId !== city.id ||
        (contribution.source.kind === "IMPROVEMENT"
          ? tile.improvement !== contribution.source.improvement ||
            (tile.improvement === "PORT" || tile.improvement === "SHIPYARD"
              ? contribution.amount !==
                (units.some(
                  (unit) =>
                    unit.hp > 0 &&
                    // A dock (always on open water since the naval branch
                    // rebuilt, `pulp_wars-tzk6`, 7r137) is blockaded by a
                    // unit afloat.
                    isAfloatFormV7(unit.form) &&
                    sameCoordV7(unit.at, tile.at) &&
                    unit.ownerId !== city.ownerId &&
                    !cooperativeAlliesV7(
                      setup,
                      humanPlayerId,
                      unit.ownerId,
                      city.ownerId,
                    ),
                )
                  ? 0
                  : // The naval branch section 5.4: Harbours.
                    dockPopulationV7(
                      tile.improvement,
                      harbourPopulationForV7(players, city.ownerId),
                    ))
              : // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): a
                // Fishing Hole or an Ice Fortress, 1 more with its owner's
                // Under the Ice.
                isFishingHoleImprovementV7(tile.improvement)
                ? contribution.amount !==
                  holePopulationV7(
                    tile.improvement,
                    underTheIceForV7(players, city.ownerId),
                  )
                : contribution.amount !== liveValue(board, cities, tile))
          : tile.improvement !== "MONUMENT" ||
            contribution.amount !== MONUMENT_POPULATION_V7)
      )
        return false;
      liveByCoord.set(key(tile.at), contribution);
    } else {
      const sourceKey = key(contribution.source.at);
      if (permanent.has(sourceKey)) return false;
      permanent.add(sourceKey);
      if (contribution.source.kind === "CITY_REWARD") {
        if (
          !sameCoordV7(contribution.source.at, city.at) ||
          !city.rewards.some(
            (reward) => reward.reachedLevel === 4 && reward.reward === "BOOM",
          )
        )
          return false;
      } else if (
        tileAt(board, contribution.source.at)?.territoryCityId !== city.id
      )
        return false;
    }
  }
  // `pulp_wars-2yc.79`: the graph is not changed below, so each owner's
  // network is read once for every city.
  const roadPopulation = roadPopulationReaderV7(roadGraph);
  for (const city of cities) {
    const entries = contributions.filter((entry) => entry.cityId === city.id);
    const permanentTotal = entries
      .filter((entry) => entry.category === "PERMANENT")
      .reduce((sum, entry) => sum + entry.amount, 0);
    const storedLiveTotal = entries
      .filter((entry) => entry.category === "LIVE")
      .reduce((sum, entry) => sum + entry.amount, 0);
    const liveTotal = storedLiveTotal + roadPopulation(city);
    if (
      !Number.isSafeInteger(permanentTotal) ||
      !Number.isSafeInteger(liveTotal) ||
      permanentTotal !== city.permanentPopulation ||
      liveTotal !== city.economicPopulation
    )
      return false;
  }
  for (const tile of board.tiles) {
    if (
      tile.improvement !== null &&
      tile.improvement !== "MARKET" &&
      !liveByCoord.has(key(tile.at))
    )
      return false;
  }
  const advanced = new Set<string>();
  for (const tile of board.tiles) {
    if (
      tile.territoryCityId === null ||
      tile.improvement === null ||
      // Any number of Monuments per city (pulp_wars-d8xm; one until 7r114).
      [
        "FARM",
        "LUMBER_CAMP",
        "MINE",
        "PORT",
        "FISHING_HOLE",
        "MONUMENT",
      ].includes(tile.improvement)
    )
      continue;
    const item = `${tile.territoryCityId}:${tile.improvement}`;
    if (advanced.has(item)) return false;
    advanced.add(item);
  }
  return players.length > 0;
}

function liveValue(
  board: BoardStateV7,
  cities: readonly CityStateV7[],
  tile: TileStateV7,
): number {
  return tile.improvement === null
    ? 0
    : tile.improvement === "PORT" || tile.improvement === "SHIPYARD"
      ? tile.improvement === "SHIPYARD"
        ? 2
        : 1
      : spatialContributionAtV7({ board, cities }, tile.at, tile.improvement)
          .population;
}

// The reward ladder rework (`pulp_wars-zypi`): a record may be a reward
// of the current ladder or of the one before it (it keeps its effect); a
// pending choice lists the current candidates.
function rewardMatchesLevel(reward: RewardIdV7, level: number): boolean {
  return cityRewardRecordMatchesLevelV7(reward, level);
}

function candidateRewardsMatchLevel(
  rewards: readonly RewardIdV7[],
  level: number,
): boolean {
  return cityRewardCandidatesV7(level)?.join() === rewards.join();
}

function growthSpent(level: number): number | null {
  const result = (level * (level + 1)) / 2 - 1;
  return Number.isSafeInteger(result) ? result : null;
}
function tileAt(board: BoardStateV7, at: CoordV7): TileStateV7 | undefined {
  return onBoard(board, at)
    ? board.tiles[at.y * board.width + at.x]
    : undefined;
}
function onBoard(board: BoardStateV7, at: CoordV7): boolean {
  return at.x >= 0 && at.y >= 0 && at.x < board.width && at.y < board.height;
}
function key(at: CoordV7): string {
  return `${at.y},${at.x}`;
}
function sameSet(left: readonly number[], right: readonly number[]): boolean {
  return (
    left.length === right.length &&
    new Set(left).size === left.length &&
    left.every((item) => right.includes(item))
  );
}
function isColor(input: unknown): input is PlayerStateV7["color"] {
  return PLAYER_COLORS_V7.includes(input as PlayerStateV7["color"]);
}
/**
 * Revision 12: an improvement never removes the resource beneath it. A Farm
 * always stands on Fertile Ground and a Mine on Ore; a Port or Shipyard may
 * share Fish or Pearls; a Lumber Camp only stands on bare Forest (Game is
 * always visible and blocks it); any other building or Monument may stand on
 * masked Fertile Ground placed before its owner had Gathering.
 */
function resourceUnderImprovementAllowed(
  resource: TileStateV7["resource"],
  improvement: TileStateV7["improvement"],
): boolean {
  switch (improvement) {
    case null:
      return true;
    case "FARM":
      return resource === "FERTILE_GROUND";
    case "MINE":
      return resource === "ORE";
    case "PORT":
    case "SHIPYARD":
      return resource === null || resource === "FISH" || resource === "PEARLS";
    case "LUMBER_CAMP":
      return resource === null;
    default:
      // The frozen sea redesign (section 2.6): a building on ice may keep a
      // resource its builder could not see (Fish or Pearls, on water only).
      return (
        resource === null ||
        resource === "FERTILE_GROUND" ||
        resource === "FISH" ||
        resource === "PEARLS"
      );
  }
}
function resourceMatchesTerrain(
  resource: TileStateV7["resource"],
  terrain: TileStateV7["terrain"],
): boolean {
  return (
    resource === null ||
    (resource === "FRUIT" || resource === "FERTILE_GROUND"
      ? terrain === "GRASS"
      : resource === "GAME"
        ? terrain === "FOREST"
        : resource === "ORE"
          ? terrain === "MOUNTAIN"
          : resource === "FISH"
            ? terrain === "SHALLOW_WATER"
            : terrain === "SHALLOW_WATER" || terrain === "DEEP_WATER")
  );
}
function basicImprovementMatchesTerrain(
  improvement: TileStateV7["improvement"],
  terrain: TileStateV7["terrain"],
): boolean {
  return improvement === "FARM"
    ? terrain === "GRASS"
    : improvement === "LUMBER_CAMP"
      ? terrain === "FOREST"
      : improvement === "MINE"
        ? terrain === "MOUNTAIN"
        : // The frozen sea redesign (section 2.6): a Fishing Hole (and the
          // Ice Fortress on one, `pulp_wars-tzk6`, 7r137) stands only on
          // ice (`iceValid`), a dock only on open water.
          improvement === "PORT" ||
            improvement === "SHIPYARD" ||
            improvement === "FISHING_HOLE" ||
            improvement === "ICE_FORTRESS"
          ? terrain === "SHALLOW_WATER" || terrain === "DEEP_WATER"
          : true;
}
