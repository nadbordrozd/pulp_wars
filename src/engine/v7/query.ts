import type { CityId, PlayerId, UnitId } from "../model/ids";
import {
  ASSEMBLE_COST_V7,
  OFFERING_FAVOUR_V7,
  OFFERING_POPULATION_V7,
  BARRICADE_CAP_V7,
  BARRICADE_COST_V7,
  BARRICADE_HP_V7,
  BREAK_OFF_UNITS_V7,
  DIGEST_DAMAGE_V7,
  NEUTRAL_KIND_V7,
  NEUTRAL_ROLE_RULES_V7,
  BASIC_ECONOMIC_ACTIONS_V7,
  BOMB_RANGE_V7,
  SPATIAL_ECONOMIC_ACTIONS_V7,
  TECHNOLOGY_BRANCH_IDS_V7,
  EMBARKED_LANDING_MAX_SPENT_V7,
  effectiveRoleRuleV7,
  embarkedMovementSpentV7,
  factionRulesV7,
  factionTreeV7,
  technologyCapabilitiesV7,
  EGG_DEFENSE2_V7,
  FROG_DEFENSE2_V7,
  HEX_COOLDOWN_TURNS_V7,
  TENTACLE_LIFETIME_V7,
  TENTACLE_RANGE_V7,
  MOTHERSHIP_BEAM_RANGE_V7,
  PROMOTION_KILLS_V7,
  RAMPAGE_ATTACKS_V7,
  SUGAR_RUSH_MOVE_BONUS_V7,
  REBAKE_OVER_CAPACITY_V7,
  rebakeHpV7,
  rebakePriceV7,
  armouredDamageV7,
  unitIsBlastProofV7,
  ramBonus2V7,
  attackIsRamV7,
  attackIsTorpedoV7,
  attackIsWhirlV7,
  boardedPrizeHpV7,
  boardSeaBeastBlockedV7,
  dockPopulationV7,
  holePopulationV7,
  isFishingHoleImprovementV7,
  ICE_FORTRESS_COST_V7,
  ICE_FORTRESS_FORTIFICATION_LEVELS_V7,
  HARPOON_ATTACK2_V7,
  unitIsSubmergedV7,
  isIceAtV7,
  swimmerOnTileV7,
  DROWNED_CREW_HP_V7,
  drownedCrewOfV7,
  drownedCrewRaisesV7,
  coverBonusV7,
  terrainGivesCoverV7,
  attackIgnoresCityWallsV7,
  attackPlaguesV7,
  attackIsChargeV7,
  canEnterTerrainV7,
  chargeRunUpAttack2V7,
  flyerMayStandOnSiteV7,
  factionUnlocksRoleV7,
  isEggLaidRoleV7,
  isMindControlledV7,
  seaTunnelPassableV7,
  seatRoleMechanicsV7,
  seatRoleRuleV7,
  unitCapabilitiesV7,
  unitCapacitySlotsV7,
  unitFactionV7,
  unitFliesV7,
  unitGrowsV7,
  unitIsMountainBornV7,
  unitIsFrozenV7,
  STAMPEDE_DAMAGE_V7,
  STAMPEDE_RANGE_V7,
  TUNNEL_MIN_RANGE_V7,
  unitMayEnterMountainV7,
  primaryActionBlockedAfterMoveV7,
  kaboomFormBlockV7,
  kaboomReadyV7,
  unitMovementModeV7,
  unitIsSummonedV7,
  unitIsUnstoppableV7,
  CULT_SUMMONED_ROLE_RULES_V7,
  STARFALL_MAXIMUM_RANGE_V7,
  starfallDamageV7,
  unitRoleMechanicsV7,
  isRangedRoleRuleV7,
  unitRoleRuleV7,
  unitTakesCoverV7,
  cityUnitCapacityForV7,
  isRallyTargetV7,
  isResourceRevealedV7,
  platedCapAppliesV7,
  playerTechnologyResearchCostV7,
  researchedBeyondStartV7,
  technologyResearchCostV7,
  BLAST_MOUNTAIN_POPULATION_V7,
  LAND_TRADE_INCOME_COINS_V7,
  MONUMENT_POPULATION_V7,
  landGrantCostV7,
  type BasicEconomicCommandKindV7,
  type EffectiveRoleRuleV7,
  type MovementModeV7,
  type SpatialEconomicCommandKindV7,
  type TechnologyBranchIdV7,
  type TechnologyCapabilitiesV7,
  type TechnologyUnlockV7,
  hireCostV7,
  HIRE_EXTRA_CAPACITY_V7,
  BLAST_MOUNTAIN_COST_V7,
  cityBarracksV7,
  cityEconomicMiracleIncomeV7,
  FIELD_DEFENSE_FORTIFICATION_LEVELS_V7,
  GATHER_PEARLS_V7,
  unitKindWalksIceV7,
  unitWalksOnIceV7,
} from "../rules/ruleset-v7";
import {
  attackGrantsEscapeV7,
  attackIsBouncedV7,
  bounceDestinationV7,
  candyActionRejectionV7,
  crumbsAtV7,
  overrunKindV7,
  peppermintHitV7,
  standsByOwnCenterV7,
  sugarRushAttack2V7,
  sugarRushPhaseV7,
  sugarRushRejectionV7,
  sugarTossAmountV7,
  sugarTossTargetRejectionV7,
  unitEatsCrumbsV7,
  unitIsCrashedV7,
  unitIsSplattedV7,
  withSugarRushV7,
} from "./candy";
import {
  attack2AfterToothacheV7,
  candyExchangeStatusesV7,
  rebakePlacementCandidatesV7,
  rebakeSourcesV7,
  ricochetEntryV7,
  thumpEntriesV7,
  topUpAmountV7,
  topUpTargetRejectionV7,
  unitHasToothacheV7,
  unitIsAfflictedForTopUpV7,
  unitIsStuckV7,
  unitThumpDamageV7,
} from "./candy-abilities";
import { commandTextV7, compareCommandsV7, type CommandV7 } from "./commands";
import {
  alliedTerritoryClosedV7,
  arePlayersAlliedV7,
  arePlayersHostileV7,
  assignedUnitCountV7,
  cityIsCowedV7,
  cityLevelIncomeV7,
  cityUnitCapacityV7,
  cooperativeAlliesV7,
  fishingHolesLinkV7,
  ownIceChainPairsV7,
  seaLinksOverOwnIceV7,
  marketCoinsV7,
  rewardCandidatesForLevelV7,
} from "./economy";
import { forbiddenTechnologiesV7 } from "./forbidden-technologies";
import { raiseDeadGravesV7, raisedSkeletonHpV7 } from "./graves";
import { applyCommandV7 } from "./reducer";
import {
  afflictionCombatEffectsV7,
  unitIsConstructV7,
  unitTakesStatusV7,
} from "./afflictions";
import { eruptionResultsV7, tunnelReachV7 } from "./dwarf-reducer";
import {
  attackAllowanceV7,
  attackIsUnflinchingV7,
  attackKnocksBackV7,
  cannonIgnoresFortificationV7,
  knockbackDestinationV7,
  publicUnitIsDugInV7,
  roleRetaliatesV7,
  twinShotReadyV7,
} from "./dwarf";
import {
  blastAreaV7,
  blastSetterV7,
  isExplodingUnitV7,
  resolveExplosionChainV7,
  type BlastUnitV7,
  type ExplosionCauseV7,
} from "./explosions";
import {
  INFECT_RISING_HP_V7,
  wholeZombiesV7,
  zombieRisingHpV7,
} from "./infect";
import {
  attackFeastsV7,
  feastHealV7,
  feastReadyV7,
  unitIsTerrifiedV7,
  wailTerrifiedIdsV7,
} from "./vampire-banshee";
import { boardTargetBlockV7 } from "./naval-branch";
import {
  advanceSiteAllowedV7,
  attackFortificationV7,
  attackHasAcidV7,
  attackHasPierceV7,
  attackSplatAppliesV7,
  noRetaliationReasonV7,
  attackBreachesV7,
  calculateCombatPreviewV7,
  retaliationDamageV7,
  collateralEntryV7,
  gangUpBonusV7,
  packHuntAttack2V7,
  openWaterAtV7,
  ramShoveTileOpenV7,
  sweepEntryV7,
  attackIsSnowballV7,
  tractorBeamTargetTechnologyV7,
  undeadCombatEffectsV7,
  type CombatOptionsV7,
} from "./combat";
import {
  attackMaximumRangeV7,
  attackHarpoonsV7,
  attackShattersV7,
  unitAvoidsForeignSitesV7,
  blizzardHalvedDamageV7,
  blizzardProtectsV7,
  canBeFrozenV7,
  attackFrostBreathV7,
  freezeChangesUnitV7,
  frozenUnitNamedV7,
  hiddenBlizzardPossibleV7,
  isFrozenV7,
  isIceFolkLandUnitV7,
  matchHasIceFolkV7,
  snowBalmResultsV7,
  attackBreathesFrostV7,
  sweepFlankTilesV7,
  unitOwnerIsIceFolkV7,
  type SnowBalmResultV7,
} from "./ice-folk";
import {
  freezeChangesAnythingV7,
  freezeRingTilesV7,
  freezeSquareTilesV7,
  freezeTilesV7,
  iceAtV7,
  iceBuildableV7,
  unitCracksIceV7,
  type FreezeSetV7,
  type FreezeTileFactsV7,
} from "./ice";
import {
  absorbHitV7,
  forceFieldHoldsV7,
  beamDownCarrierReadyV7,
  beamDownDestinationLegalV7,
  beamDownPassengerLegalV7,
  beamDownIsMothershipsV7,
  mothershipBeamDestinationLegalV7,
  mothershipBeamPassengerLegalV7,
  mothershipBeamReadyV7,
  mothershipBeamsUsedV7,
  controlledByBrainV7,
  mindControlTargetBlockV7,
  pierceTileV7,
  rayPowerV7,
  shieldOfV7,
  tractorBeamActorReadyV7,
  tractorBeamPathV7,
  tractorBeamRuleV7,
  tractorBeamStepLegalV7,
  tractorBeamTargetBlockV7,
  unitHeldByCityWallsV7,
  type PlacementTileFactsV7,
  type TractorBeamRuleV7,
} from "./martian";
import {
  healRejectionV7,
  recoverEligibleV7,
  recoveryGainV7,
  type RecoveryFactsV7,
} from "./recovery";
import {
  attackCracksV7,
  attackIsFrostbittenV7,
  crackedDefense2V7,
  shockFieldDamageV7,
  unitDefense2AtDistanceV7,
  unitIsCrackedV7,
  unitIsImmovableV7,
} from "./ninth-unit";
import {
  barricadeAttackerRejectionV7,
  barricadeCapReachedV7,
  barricadeDamageV7,
  barricadeRepairsV7,
  barricadeTileFactsLegalV7,
  standingBarricadesV7,
} from "./dwarf-crowd-control";
import { noRisingAtV7, riftAtV7 } from "./rift";
import {
  CLEAR_FOREST_COINS_V7,
  consumedResourcePopulationV7,
  generalBuildingFitsTerrainV7,
  lumberCampResourceFitsV7,
  resourceConsumedByBuildingV7,
  resourceUnderImprovementV7,
  type ConsumableResourceV7,
} from "./building-placement";
import { grownHpV7 } from "./growth";
import {
  bloodDebtPreviewV7,
  publicBloodDebtV7,
  type BloodDebtTermsV7,
} from "./ledger";
import {
  attackCrushDamageV7,
  attackSiegeHammerV7,
  breakOffActorRejectionV7,
  breakOffTileLegalV7,
  crushBehindTileV7,
  crushStateV7,
  defenderCrushableV7,
  fixedSignatureHitV7,
  giantSignatureV7,
  glacialSmashThresholdV7,
  breakOffTrooperHpV7,
  ringTilesV7,
  siegeHammerRazedCityV7,
  stompEffectRejectionV7,
  stompRejectionV7,
  stompResultsV7,
  attackSwallowsV7,
  swallowedByV7,
  tossActorRejectionV7,
  tossCandidateTilesV7,
  tossDestinationLegalV7,
  tossPassengerLegalV7,
  type GiantTileFactsV7,
} from "./giants";
import {
  favourForfeitedV7,
  favourOfV7,
  offeringRejectionV7,
  sacrificeFavourV7,
  sacrificeRejectionV7,
  seizeFavourV7,
  seizeHolderV7,
  seizeRejectionV7,
} from "./cult";
import {
  anchorRejectionV7,
  booDestinationV7,
  booRejectionV7,
  booVictimsV7,
  bindingStrandsV7,
  channelRejectionV7,
  daemonControlV7,
  daemonRoleV7,
  holdingStrandsV7,
  impBroodV7,
  summonHelperLegalV7,
  summonRejectionV7,
} from "./cult-channel";
import {
  attackRibbitV7,
  pamphletsApplyV7,
  switcherooRejectionV7,
  tentacleRejectionV7,
  tentacleSlapTargetV7,
  trickRefusalV7,
  unitIsFrogV7,
} from "./cult-hexes";
import { impSwarmsV7 } from "./cult-imp";
import { draggingMassV7, massOnDoorstepV7 } from "./cult-mass";
import {
  deepOfferingFavourV7,
  deepOfferingGainV7,
  draggingKrakenV7,
  krakensOfV7,
} from "./naval-cult";
import {
  awestruckBearersV7,
  awestruckRefusingAttackV7,
  idolShieldsV7,
  idolStandsV7,
} from "./cult-warden";
import {
  rampagePlanV7,
  rampageTargetableV7,
  rampageTerrainV7,
  unboundEntryV7,
  unitIsUnboundV7,
  type RampageBoardV7,
  type RampageStepV7,
} from "./cult-unbound";
import {
  attacksLeftV7,
  beginChantersV7,
  beginRitualRejectionV7,
  chantsLeftByCommandV7,
  joinChantRejectionV7,
  pendingStarfallOfV7,
  proclaimRejectionV7,
  ritualFavourCostV7,
  ritualLeaderAbilityV7,
  starfallAreaV7,
  starfallResultsV7,
  summoningMarkOutcomeV7,
  unitChantsV7,
  type RitualTileFactsV7,
} from "./cult-rituals";
import { laidEggHpV7, laidEggTurnsV7, publicNestTilesV7 } from "./eggs";
import {
  stampedeActorRejectionV7,
  stampedeLineV7,
  stampedePathLegalV7,
  stampedeTilesV7,
  type StampedeTileFactsV7,
} from "./stampede";
import type {
  CombatPreviewV7,
  CombatSplashEntryV7,
  DomainEventV7,
} from "./events";
import {
  publicUnitLaunchesV7,
  playerMoveReachesNowV7,
  reachablePlayerMovementPathsV7,
  unitOverstridesV7,
} from "./movement";
import {
  adjacentTilesV7,
  economyCityByIdV7,
  spatialContributionAtV7,
  spatialPlacementCountV7,
  tileAtV7,
  tileKeyV7,
  type EconomyGraphV7,
  type EconomicFamilyV7,
  type OppositePairAxisV7,
} from "./spatial-economy";
import {
  COMMAND_KIND_ORDER_V7,
  ACHIEVEMENT_IDS_V7,
  NAVAL_ROLE_IDS_V7,
  REWARD_IDS_V7,
  RITUAL_KINDS_V7,
  TECHNOLOGY_IDS_V7,
  UNIT_ROLE_IDS_V7,
  cityOfferedPopulationV7,
  isAfloatFormV7,
  isNavalRoleV7,
  isDaemonBreedV7,
  isWildBreedV7,
  isNeutralOwnerV7,
  type BoardStateV7,
  type CoordV7,
  type FactionIdV7,
  type FactionTreeIdV7,
  type NeutralBreedV7,
  type AchievementEntitlementV7,
  type AchievementIdV7,
  type GameStateV7,
  type ImprovementIdV7,
  type RitualKindV7,
  type TechnologyIdV7,
  type TerrainIdV7,
  type SummonDaemonV7,
  type SummonedRoleIdV7,
  type RewardIdV7,
  type UnitRoleIdV7,
  type UnitStateV7,
} from "./types";
import { publicUnitStatsV7, type PublicUnitStatsV7 } from "./unit-stats";
import { rewardArrivalV7, rewardUnitRoleV7 } from "./reward-arrival";
import {
  allOwnedUnitsV7,
  barricadeAtV7,
  barricadesOfV7,
  moundAtV7,
  publicUnitHasTerrainCoverV7,
  tileOccupiedV7,
} from "./units";
import {
  BIGFOOT_ALERT_RADIUS_V7,
  BIGFOOT_CURIOSITY_DISTANCE_V7,
  BIGFOOT_HABITAT_RADIUS_V7,
  CURIOSITY_CENTER_DISTANCE_V7,
  MONSTER_HOME_RADIUS_V7,
  SEA_SERPENT_AREA_RADIUS_V7,
  SEA_SERPENT_MOVE_V7,
  curiosityRefusesTileActionV7,
  gateAtV7,
  gateDisplacementTileV7,
  monsterAreaV7,
  moonGunAtV7,
  moonGunLoadedV7,
  moonGunTargetsV7,
  researchPriceWithNotesV7,
  TESLA_CHAIN_DAMAGES_V7,
  teslaTowerAtV7,
  zapChainChancesV7,
  zapChainNeighboursV7,
  zapHitV7,
  zapReachesV7,
} from "./curiosities";
import {
  viewForV7,
  type PlayerTileViewV7,
  type PlayerViewV7,
  type PublicRitualV7,
  type PublicUnitV7,
} from "./view";
import {
  WAIL_RADIUS_V7,
  publicWailLeavesGraveV7,
  publicWailTargetsV7,
  type WailPreviewV7,
} from "./wail";

export type PublicTechnologyStateV7 =
  "OWNED" | "AVAILABLE" | "BLOCKED" | "DISABLED";
export interface PublicTechnologyNodeV7 {
  readonly id: TechnologyIdV7;
  readonly branch: TechnologyBranchIdV7;
  readonly tier: 1 | 2 | 3;
  readonly prerequisites: readonly TechnologyIdV7[];
  readonly missingPrerequisites: readonly TechnologyIdV7[];
  readonly state: PublicTechnologyStateV7;
  readonly cost: number;
  readonly affordable: boolean;
  readonly effects: readonly TechnologyUnlockV7[];
  readonly unlockedRoleRules: readonly EffectiveRoleRuleV7[];
}
export interface PublicTechnologyTreeV7 {
  readonly id: FactionTreeIdV7;
  readonly faction: FactionIdV7;
  readonly ownedCityCount: number;
  readonly branches: typeof TECHNOLOGY_BRANCH_IDS_V7;
  readonly nodes: readonly PublicTechnologyNodeV7[];
  readonly roleBindings: Readonly<Record<UnitRoleIdV7, EffectiveRoleRuleV7>>;
}

export function queryTechnologyTreeV7(
  input: GameStateV7 | PlayerViewV7,
  viewerId?: PlayerId,
): PublicTechnologyTreeV7 {
  const view = asView(input, viewerId);
  const player = view.viewer;
  const ownedCityCount = view.cities.filter(
    (city) => city.ownerId === player.id,
  ).length;
  if (ownedCityCount < 1) throw new RangeError("Technology requires a city");
  const owned = new Set(player.researchedTechs);
  // Revision 13: the tree, unlock effects, and role labels are the viewer's
  // own faction registration.
  const tree = factionTreeV7(player.faction);
  // Forbidden technologies (docs/product/CAMPAIGN.md section 2.3): the Dry
  // Land Naval branch and a mission's list are DISABLED, never offered.
  const forbidden = forbiddenTechnologiesV7(view.setup, player.seat);
  return {
    id: tree.id,
    faction: tree.faction,
    ownedCityCount,
    branches: TECHNOLOGY_BRANCH_IDS_V7,
    nodes: tree.nodes.map((node) => {
      const missingPrerequisites = node.prerequisites.filter(
        (tech) => !owned.has(tech),
      );
      const nodeState: PublicTechnologyStateV7 =
        forbidden.has(node.id) && !owned.has(node.id)
          ? "DISABLED"
          : owned.has(node.id)
            ? "OWNED"
            : missingPrerequisites.length === 0
              ? "AVAILABLE"
              : "BLOCKED";
      // The free opener applies only to researchable offers; a forbidden
      // (Dry Land Naval or mission) node keeps its ordinary cost.
      // Map curiosities round 3 (`pulp_wars-737.20`, section 7.2): every
      // offer above 0 is free while the viewer holds the Lost Expedition's
      // notes.
      const cost =
        nodeState === "DISABLED"
          ? technologyResearchCostV7(node.tier, ownedCityCount)
          : researchPriceWithNotesV7(
              view.curiosities,
              player.id,
              playerTechnologyResearchCostV7(
                node.tier,
                // The Cult buff (`pulp_wars-k1li`): starting technologies
                // keep the free opener.
                researchedBeyondStartV7(player.faction, player.researchedTechs),
                ownedCityCount,
              ),
            );
      return {
        id: node.id,
        branch: node.branch,
        tier: node.tier,
        prerequisites: node.prerequisites,
        missingPrerequisites,
        state: nodeState,
        cost,
        affordable: nodeState === "AVAILABLE" && player.coins >= cost,
        effects: node.unlocks,
        unlockedRoleRules: node.unlockedRoles.map(
          (roleId) => tree.roleRules[roleId],
        ),
      };
    }),
    roleBindings: tree.roleRules,
  };
}

export function queryTechnologyCapabilitiesV7(
  input: GameStateV7 | PlayerViewV7,
  viewerId?: PlayerId,
): TechnologyCapabilitiesV7 {
  const viewer = asView(input, viewerId).viewer;
  return technologyCapabilitiesV7(viewer.researchedTechs, viewer.faction);
}

const BASIC_KINDS = Object.keys(
  BASIC_ECONOMIC_ACTIONS_V7,
) as BasicEconomicCommandKindV7[];
const SPATIAL_KINDS = Object.keys(
  SPATIAL_ECONOMIC_ACTIONS_V7,
) as SpatialEconomicCommandKindV7[];
const TILE_KINDS = [
  ...BASIC_KINDS,
  ...SPATIAL_KINDS,
  "GATHER_PEARLS",
  "BUILD_PORT",
  "BUILD_SHIPYARD",
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137).
  "BUILD_ICE_FORTRESS",
  "CLEAR_FOREST",
  "REPLANT_FOREST",
  "CULTIVATE_FOREST",
  "BLAST_MOUNTAIN",
  "BUILD_ROAD",
  "REDEVELOP",
] as const;
/** The tile commands that may target land outside the viewer's cities. */
const FOREIGN_TILE_KINDS_V7 = ["BLAST_MOUNTAIN", "BUILD_ROAD"] as const;
/**
 * The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.6): the tile
 * commands an Ice Folk seat may give on its own ice (besides the dock and
 * harvest commands every water tile allows).
 */
const ICE_TILE_KINDS_V7: ReadonlySet<string> = new Set([
  "BUILD_FISHING_HOLE",
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): on a Fishing Hole.
  "BUILD_ICE_FORTRESS",
  ...SPATIAL_KINDS,
]);
const COMMAND_CACHE = new WeakMap<PlayerViewV7, readonly CommandV7[]>();

/** PlayerView-only enumeration for the implemented v7 slice. */
export function queryPlayerCommandsV7(
  input: GameStateV7 | PlayerViewV7,
  viewerId?: PlayerId,
): readonly CommandV7[] {
  const view = asView(input, viewerId);
  const cached = COMMAND_CACHE.get(view);
  if (cached !== undefined) return cached;
  const work = createPublicCommandWorkV7(view);
  return requiredPublicCommandWorkResultV7(
    work.advance(Number.MAX_SAFE_INTEGER),
  );
}

export interface PublicCommandWorkProgressV7 {
  readonly done: boolean;
  readonly operations: number;
  readonly commands: readonly CommandV7[] | null;
}
export interface PublicCommandWorkV7 {
  advance(maxOperations: number): PublicCommandWorkProgressV7;
}

export interface PublicCommandWorkOptionsV7 {
  /**
   * The AI scale mode (`pulp_wars-z6za`, `src/ai/v7-scale.ts`): every
   * offered command except those enumerated per unit (the tile, city,
   * research, and End Turn commands, or the pending reward choice). The
   * scale mode adds the commands of the units it considers with
   * `queryOfferedUnitCommandsV7`. This partial list is never cached as the
   * view's commands.
   */
  readonly withoutUnits?: boolean;
}

/** Resumable exact command enumeration; one operation handles one tile, city, or unit. */
export function createPublicCommandWorkV7(
  view: PlayerViewV7,
  options: PublicCommandWorkOptionsV7 = {},
): PublicCommandWorkV7 {
  return new IncrementalPublicCommandWorkV7(
    view,
    options.withoutUnits === true,
  );
}

/**
 * The AI scale mode (`pulp_wars-z6za`): the commands full enumeration offers
 * for one unit, in the order it lists them before sorting.
 */
export function queryOfferedUnitCommandsV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
): readonly CommandV7[] {
  if (!publicCommandOfferingAllowedV7(view)) return [];
  const candidates: CommandV7[] = [];
  appendOfferedUnitCommandsV7(view, unit, candidates);
  return candidates;
}

/**
 * The AI scale mode (`pulp_wars-z6za`): a new view object with the same
 * public facts as `view` whose offered commands (`queryPlayerCommandsV7`,
 * and every preview that checks an offer) are exactly `commands`: a subset
 * of the view's offered commands, in `compareCommandsV7` order. The scale
 * mode decides on it, so the units it leaves out are offered nothing.
 * `view` itself and its own offered commands are untouched.
 */
export function restrictPublicCommandsV7(
  view: PlayerViewV7,
  commands: readonly CommandV7[],
): PlayerViewV7 {
  const restricted: PlayerViewV7 = { ...view };
  store(restricted, commands);
  return restricted;
}

class IncrementalPublicCommandWorkV7 implements PublicCommandWorkV7 {
  private readonly candidates: CommandV7[] = [];
  private unlocked: ReadonlySet<CommandV7["kind"]> = new Set();
  private phase: "TILES" | "CITIES" | "UNITS" | "DONE" = "TILES";
  private index = 0;
  private commands: readonly CommandV7[] | null = null;

  constructor(
    private readonly view: PlayerViewV7,
    private readonly withoutUnits = false,
  ) {
    const cached = withoutUnits ? undefined : COMMAND_CACHE.get(view);
    if (cached !== undefined) {
      this.commands = cached;
      this.phase = "DONE";
      return;
    }
    const player = view.viewer;
    if (
      view.outcome !== null ||
      player.status !== "ACTIVE" ||
      view.turnOrder[view.activeSeatIndex] !== player.id
    ) {
      this.finish([]);
      return;
    }
    const head = view.pendingChoices[0];
    if (head !== undefined) {
      this.finish(
        head.candidates.map((reward): CommandV7 => ({
          kind: "CHOOSE_CITY_REWARD",
          cityId: head.cityId,
          reachedLevel: head.reachedLevel,
          reward,
        })),
      );
      return;
    }
    this.unlocked = new Set(queryTechnologyCapabilitiesV7(view).commands);
    for (const node of queryTechnologyTreeV7(view).nodes)
      if (node.state === "AVAILABLE" && node.affordable)
        this.candidates.push({ kind: "RESEARCH", tech: node.id });
  }

  advance(maxOperations: number): PublicCommandWorkProgressV7 {
    if (!Number.isSafeInteger(maxOperations) || maxOperations <= 0)
      throw new RangeError("maxOperations must be a positive safe integer");
    let operations = 0;
    while (operations < maxOperations && this.phase !== "DONE") {
      if (this.phase === "TILES") {
        const tile = this.view.board.tiles[this.index];
        if (tile === undefined) {
          this.phase = "CITIES";
          this.index = 0;
          continue;
        }
        appendPublicTileCommandsV7(
          this.view,
          tile,
          this.unlocked,
          this.candidates,
        );
      } else if (this.phase === "CITIES") {
        const city = this.view.cities[this.index];
        if (city === undefined) {
          this.phase = "UNITS";
          this.index = 0;
          continue;
        }
        appendPublicCityCommandsV7(this.view, city, this.candidates);
      } else {
        const unit = this.withoutUnits
          ? undefined
          : this.view.units[this.index];
        if (unit === undefined) {
          this.candidates.push({ kind: "END_TURN" });
          this.finish(this.candidates);
          continue;
        }
        appendOfferedUnitCommandsV7(this.view, unit, this.candidates);
      }
      this.index += 1;
      operations += 1;
    }
    return {
      done: this.phase === "DONE",
      operations,
      commands: this.commands,
    };
  }

  private finish(commands: readonly CommandV7[]): void {
    const sorted = [...commands].sort(compareCommandsV7);
    this.commands = this.withoutUnits ? sorted : store(this.view, sorted);
    this.phase = "DONE";
  }
}

function requiredPublicCommandWorkResultV7(
  progress: PublicCommandWorkProgressV7,
): readonly CommandV7[] {
  if (!progress.done || progress.commands === null)
    throw new RangeError("Public command work did not drain");
  return progress.commands;
}

function appendPublicTileCommandsV7(
  view: PlayerViewV7,
  tile: PlayerTileViewV7,
  unlocked: ReadonlySet<CommandV7["kind"]>,
  candidates: CommandV7[],
): void {
  if (!tile.explored) return;
  const monumentCity =
    tile.territoryCityId === null
      ? undefined
      : economyCityByIdV7(view.cities).get(tile.territoryCityId);
  // Outside the viewer's cities only a Road and a blast can be legal.
  const kinds =
    monumentCity?.ownerId === view.viewer.id
      ? TILE_KINDS
      : FOREIGN_TILE_KINDS_V7;
  for (const kind of kinds)
    if (
      unlocked.has(kind) &&
      publicTileCommandLegal(view, tile, kind, unlocked, monumentCity)
    )
      candidates.push({ kind, at: tile.at } as CommandV7);
  if (
    monumentCity?.ownerId === view.viewer.id &&
    // Siege rules (`pulp_wars-0pgd`, 7r80): a siege does not block it; a
    // hostile unit on the tile does.
    !publicTileEnemyOccupiedV7(view, tile.at) &&
    // Any number of Monuments per city (pulp_wars-d8xm): a fogged tile of
    // the city's footprint no longer matters (it might have held the
    // city's one Monument until 7r114).
    !view.pendingChoices.some((choice) => choice.cityId === monumentCity.id) &&
    // The frozen sea redesign (section 2.6): or the Ice Folk seat's own ice.
    (tile.biome !== null ||
      iceBuildableV7(
        view.viewer.faction,
        view.viewer.id,
        iceAtV7(view, tile.at),
      )) &&
    tile.terrain !== "RIFT" &&
    // Building placement (`pulp_wars-h0xx`, 7r106): the general building
    // rule (no Mountain; a Forest with Forestry; no land resource blocks).
    publicGeneralBuildingTileV7(view, tile) &&
    !view.treasureChests.some((chest) => same(chest, tile.at)) &&
    // `pulp_wars-4k1j`: nor on a mission's curiosity in territory.
    !curiosityRefusesTileActionV7(view.curiosities, tile.at, "BUILD") &&
    tile.site === null &&
    // Any number of Monuments per city (pulp_wars-d8xm).
    tile.improvement === null
  )
    for (const entitlement of view.viewer.achievementEntitlements)
      if (entitlement.unlocked && !entitlement.spent)
        candidates.push({
          kind: "BUILD_MONUMENT",
          achievement: entitlement.achievement,
          at: tile.at,
        });
}

/**
 * Tuning 3 (`pulp_wars-w49.3`): the `HIRE` offers of an own, unbesieged
 * city: with Commerce, each empty Market tile of the city, each land role
 * the viewer can train and pay at `hireCostV7`, while the city holds at
 * most `HIRE_EXTRA_CAPACITY_V7` units above its capacity afterwards. The
 * city action is not needed.
 */
function appendPublicHireCommandsV7(
  view: PlayerViewV7,
  city: PlayerViewV7["cities"][number],
  candidates: CommandV7[],
): void {
  const player = view.viewer;
  if (
    !technologyCapabilitiesV7(
      player.researchedTechs,
      player.faction,
    ).commands.includes("HIRE") ||
    view.pendingChoices.some((choice) => choice.cityId === city.id)
  )
    return;
  const markets = view.board.tiles.filter(
    (tile) =>
      tile.explored &&
      tile.improvement === "MARKET" &&
      tile.territoryCityId === city.id &&
      !publicTileOccupiedV7(view, tile.at),
  );
  if (markets.length === 0) return;
  const capacity =
    cityUnitCapacityForV7(
      city.level,
      player.researchedTechs,
      player.faction,
      cityBarracksV7(city),
    ) + HIRE_EXTRA_CAPACITY_V7;
  const assigned =
    allOwnedUnitsV7(view, player.id)
      .filter((unit) => unit.homeCityId === city.id)
      .reduce((sum, unit) => sum + unitCapacitySlotsV7(view, unit), 0) +
    publicSwallowedSlotsV7(view, city.id);
  for (const role of UNIT_ROLE_IDS_V7) {
    const cost = publicHireCostV7(view, city.id, role);
    if (
      cost !== null &&
      cost <= player.coins &&
      assigned + seatRoleMechanicsV7(view, player.id, role).capacitySlots <=
        capacity
    )
      for (const market of markets)
        candidates.push({ kind: "HIRE", cityId: city.id, at: market.at, role });
  }
}

/**
 * Tuning 3: what hiring `role` costs the viewer in its city `cityId`
 * (`hireCostV7` of the training price there, the Forge discount first), or
 * null for a role it cannot hire (a ship, an egg-laid or reward-only role,
 * or one whose technology it lacks). Public information of the viewer.
 */
export function publicHireCostV7(
  view: PlayerViewV7,
  cityId: CityId,
  role: UnitRoleIdV7,
): number | null {
  const player = view.viewer;
  const rule = effectiveRoleRuleV7(role, player.faction);
  // The Dinosaur pass (`pulp_wars-w49.15`, 7r53): an egg-laid role is
  // hired too (the dinosaur arrives hatched).
  if (
    isNavalRoleV7(role) ||
    rule.cost === null ||
    (rule.technology !== null &&
      !player.researchedTechs.includes(rule.technology))
  )
    return null;
  const forgeDiscount = view.improvementValues.some((value) => {
    if (value.improvement !== "FORGE" || value.level <= 0) return false;
    const tile = tileAtView(view, value.at);
    return tile?.explored === true && tile.territoryCityId === cityId;
  });
  return hireCostV7(Math.max(1, rule.cost - (forgeDiscount ? 1 : 0)));
}

function appendPublicCityCommandsV7(
  view: PlayerViewV7,
  city: PlayerViewV7["cities"][number],
  candidates: CommandV7[],
): void {
  const player = view.viewer;
  if (city.ownerId !== player.id || publicCityBesieged(view, city.at)) return;
  appendPublicHireCommandsV7(view, city, candidates);
  if (city.cityActionAvailable !== true) return;
  // The Cultists (docs/product/RULESET_7_CULTISTS.md section 5.3): the
  // Offering, offered exactly when the reducer accepts it (the shared
  // legality predicate; the city is the viewer's and not besieged here).
  if (
    offeringRejectionV7(
      player,
      city,
      false,
      view.pendingChoices.some((choice) => choice.cityId === city.id),
    ) === null
  )
    candidates.push({ kind: "OFFERING", cityId: city.id });
  const centerBlocked = view.units.some((unit) => same(unit.at, city.at));
  const capacity = cityUnitCapacityForV7(
    city.level,
    player.researchedTechs,
    player.faction,
    cityBarracksV7(city),
  );
  // Revision 19 section 5.1: used slots are a sum (own units are always
  // visible to their owner, with their home city). The Dwarf revision: own
  // burrowed units keep their slots (every own mound is explored).
  const assigned =
    allOwnedUnitsV7(view, player.id)
      .filter((unit) => unit.homeCityId === city.id)
      .reduce((sum, unit) => sum + unitCapacitySlotsV7(view, unit), 0) +
    publicSwallowedSlotsV7(view, city.id);
  // A role-level read: the unit to train is the seat's own role.
  const fits = (role: UnitRoleIdV7): boolean =>
    assigned + seatRoleMechanicsV7(view, player.id, role).capacitySlots <=
    capacity;
  if (
    player.researchedTechs.includes("PLANNING") &&
    city.level >= 3 &&
    !city.landGrantUsed &&
    !view.pendingChoices.some((choice) => choice.cityId === city.id) &&
    // An explored cell is neutral only when it has no public territory owner:
    // the view hides the city ID of territory whose city center is still
    // unexplored, but always shows that territory's owner. The price counts
    // every cell not known to be owned, so no offer depends on hidden ones
    // (`landGrantMayClaimV7`).
    publicLandGrantTilesV7(view, city).length > 0 &&
    player.coins >= landGrantCostV7(publicLandGrantTilesV7(view, city).length)
  )
    candidates.push({ kind: "LAND_GRANT", cityId: city.id });
  const forgeDiscount = view.improvementValues.some(
    (value) =>
      value.improvement === "FORGE" &&
      value.level > 0 &&
      (() => {
        const tile = tileAtView(view, value.at);
        return tile?.explored === true && tile.territoryCityId === city.id;
      })(),
  );
  // Revision 19 section 6.3: an egg-laid role is never trained. Its owner
  // lays it on a nest tile of the city; laying does not need an empty center.
  const nestTiles = UNIT_ROLE_IDS_V7.some((role) =>
    isEggLaidRoleV7(role, player.faction),
  )
    ? publicNestTilesV7(view, city)
    : [];
  for (const role of UNIT_ROLE_IDS_V7) {
    const rule = effectiveRoleRuleV7(role, player.faction);
    if (isEggLaidRoleV7(role, player.faction)) {
      if (
        fits(role) &&
        rule.cost !== null &&
        Math.max(1, rule.cost - (forgeDiscount ? 1 : 0)) <= player.coins &&
        (rule.technology === null ||
          player.researchedTechs.includes(rule.technology))
      )
        for (const at of nestTiles)
          candidates.push({ kind: "LAY_EGG", cityId: city.id, role, at });
      continue;
    }
    if (
      !centerBlocked &&
      fits(role) &&
      !isNavalRoleV7(role) &&
      rule.cost !== null &&
      // The Forge discount never lowers a cost below 1 (revision 17: the
      // 1-Coin Goblin stays at 1), exactly as the reducer charges it.
      Math.max(1, rule.cost - (forgeDiscount ? 1 : 0)) <= player.coins &&
      (rule.technology === null ||
        player.researchedTechs.includes(rule.technology))
    )
      candidates.push({ kind: "TRAIN", cityId: city.id, role });
  }
  // The Ice Folk sea beasts (`pulp_wars-lf1r`, 7r142): an Ice Folk seat
  // trains them at its active Fishing Holes and Ice Fortresses too.
  const holes = publicActiveFishingHoleKeysV7(view);
  // The city's free docks and holes, found once and only for a role the
  // city may train at all.
  let docks: readonly Extract<PlayerTileViewV7, { explored: true }>[] | null =
    null;
  const freeDocks = (): Extract<PlayerTileViewV7, { explored: true }>[] => {
    const free: Extract<PlayerTileViewV7, { explored: true }>[] = [];
    for (const port of view.board.tiles)
      if (
        port.explored &&
        port.territoryCityId === city.id &&
        ((publicActiveOwnedPort(view, port, player.id) &&
          // The frozen sea redesign (section 2.6): never at a dock on ice.
          !isIceAtV7(view, port.at)) ||
          holes.has(coordKeyV7(port.at))) &&
        !view.units.some((unit) => same(unit.at, port.at))
      )
        free.push(port);
    return free;
  };
  for (const role of NAVAL_ROLE_IDS_V7) {
    const rule = effectiveRoleRuleV7(role, player.faction);
    if (
      fits(role) &&
      rule.cost !== null &&
      // The frozen sea (naval branch section 8.11): a tree that unlocks no
      // ship is never offered one.
      factionUnlocksRoleV7(player.faction, role) &&
      (rule.technology === null ||
        player.researchedTechs.includes(rule.technology))
    )
      for (const port of (docks ??= freeDocks()))
        if (
          // A Shipyard, and an Ice Fortress (`pulp_wars-lf1r`), take 2 off.
          Math.max(
            1,
            rule.cost -
              (port.improvement === "SHIPYARD" ||
              port.improvement === "ICE_FORTRESS"
                ? 2
                : 0),
          ) <= player.coins
        )
          candidates.push({
            kind: "TRAIN_NAVAL",
            cityId: city.id,
            at: port.at,
            role,
          });
  }
}

/**
 * Public landing tiles for an own embarked unit standing at `from`: adjacent,
 * explored land, enterable (Mountain needs Engineering), outside formal
 * allied territory, and with no visible occupant.
 */
function publicLandingTilesV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
  from: CoordV7,
): PlayerTileViewV7[] {
  const player = view.viewer;
  // The Martian revision: the landing tile goes through the shared
  // `canEnterTerrainV7` with the unit's land-form movement mode, and a
  // flyer never lands on a settlement center it does not own.
  const movementMode = unitMovementModeV7(view, unit);
  return adjacentPublicTiles(view, from).filter(
    (tile) =>
      tile.explored &&
      canEnterTerrainV7({
        terrain: tile.terrain,
        movementMode,
        afloat: false,
        engineering: player.researchedTechs.includes("ENGINEERING"),
        navigation: player.researchedTechs.includes("NAVIGATION"),
        // The Ice Folk revision section 7.1: the unit lands in land form.
        mountainBorn: unitIsMountainBornV7(view, {
          id: unit.id,
          ownerId: unit.ownerId,
          role: unit.role,
        }),
        // The frozen sea: a transport may land on adjacent ice, only with
        // a walker or a unit of the Ice Folk kind since `pulp_wars-y242`
        // (7r132; no Ice Folk unit embarks, so a walker in practice).
        ice: isIceAtV7(view, tile.at),
        iceFolk: unitKindWalksIceV7(view, unit),
      }) &&
      // Nor does a surfaced Dwarf rider (a Sabretooth was refused too until
      // any unit could capture).
      (!unitAvoidsForeignSitesV7(view, {
        id: unit.id,
        ownerId: unit.ownerId,
        role: unit.role,
      }) ||
        flyerMayStandOnSiteV7(
          tile.site,
          view.cities.find((city) => same(city.at, tile.at))?.ownerId ?? null,
          unit.ownerId,
        )) &&
      // Cooperative sharing (`pulp_wars-vfb0`, 7r150): the Move's rule.
      !publicAlliedTileClosed(view, player.id, tile) &&
      // The Dwarf revision section 5.3: the occupancy predicate.
      !publicTileOccupiedV7(view, tile.at, unit.id),
  );
}

export interface PublicLandingAfterMoveV7 {
  /** The land cell the unit would land on. */
  readonly at: CoordV7;
  /** The one-cell Move to the intermediate water cell. */
  readonly move: Extract<CommandV7, { kind: "MOVE" }>;
  /** The landing sent after the Move reaches that cell. */
  readonly disembark: Extract<CommandV7, { kind: "DISEMBARK" }>;
}

export interface PublicLandingPreviewV7 {
  readonly unitId: UnitId;
  /** Offered `DISEMBARK` cells ("Land now"), in `(y, x)` order. */
  readonly direct: readonly CoordV7[];
  /** Cells reached by one water step then landing, in `(y, x)` order. */
  readonly afterMove: readonly PublicLandingAfterMoveV7[];
}

/**
 * Revision 16 landing preview (section 5.4) for an own embarked unit. Direct
 * cells are the offered `DISEMBARK` targets. While the unit has not moved,
 * `afterMove` adds each other legal landing cell adjacent to an offered
 * one-cell Move destination; its intermediate water cell is the first such
 * destination in `(y, x)` order. Null for any other unit.
 */
export function queryLandingPreviewV7(
  view: PlayerViewV7,
  unitId: UnitId,
  commands: readonly CommandV7[] = queryPlayerCommandsV7(view),
): PublicLandingPreviewV7 | null {
  const unit = view.units.find((candidate) => candidate.id === unitId);
  if (
    unit === undefined ||
    unit.ownerId !== view.viewer.id ||
    unit.form !== "EMBARKED"
  )
    return null;
  const byCoord = (left: CoordV7, right: CoordV7) =>
    left.y - right.y || left.x - right.x;
  const direct = commands
    .flatMap((command) =>
      command.kind === "DISEMBARK" && command.unitId === unitId
        ? [command.at]
        : [],
    )
    .sort(byCoord);
  const afterMove = new Map<string, PublicLandingAfterMoveV7>();
  // A one-cell Move spends one point; landing then spends the other.
  if (!unit.activation.moved) {
    const moves = commands
      .flatMap((command) =>
        command.kind === "MOVE" &&
        command.unitId === unitId &&
        command.path.length === 1
          ? [command]
          : [],
      )
      .sort((left, right) =>
        byCoord(left.path[0] as CoordV7, right.path[0] as CoordV7),
      );
    const directKeys = new Set(direct.map((at) => `${at.x},${at.y}`));
    for (const move of moves) {
      const via = move.path[0] as CoordV7;
      for (const tile of publicLandingTilesV7(view, unit, via)) {
        const key = `${tile.at.x},${tile.at.y}`;
        if (directKeys.has(key) || afterMove.has(key)) continue;
        afterMove.set(key, {
          at: tile.at,
          move,
          disembark: { kind: "DISEMBARK", unitId, at: tile.at },
        });
      }
    }
  }
  return {
    unitId,
    direct,
    afterMove: [...afterMove.values()].sort((left, right) =>
      byCoord(left.at, right.at),
    ),
  };
}

/**
 * The unit commands of `unit`. Ice Folk Freeze (`pulp_wars-w49.37`, section
 * 21.3): every command that names an own Frozen unit (other than Promote,
 * Disband, and Wait), or tosses or carries one, is withheld, exactly as
 * the reducer refuses it (`UNIT_FROZEN`). The Cultists (`pulp_wars-mch9.8`,
 * RULESET_7_CULTISTS.md section 9.1): so is every command of an own frog
 * but its hop (`UNIT_FROGGED`), and (the Cult redesign,
 * `pulp_wars-mch9.33`) an `ATTACK` at anybody but an Idol Bearer beside an
 * awestruck attacker (`ATTACK_AWESTRUCK`).
 */
function appendOfferedUnitCommandsV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
  candidates: CommandV7[],
): void {
  const start = candidates.length;
  appendPublicUnitCommandsV7(view, unit, candidates);
  if (candidates.length === start) return;
  // A retained view captured before Ice Folk Freeze has no `frozen` list,
  // and one captured before the Cult's tricks has no trick lists.
  const lookup: {
    readonly frozen?: readonly unknown[];
    readonly cult?: {
      readonly frogs?: readonly unknown[];
    };
  } = view;
  const frozen = (lookup.frozen?.length ?? 0) > 0;
  // Awestruck needs a standing hostile idol beside the unit (read only
  // when the unit has an attack on offer).
  const tricks =
    (lookup.cult?.frogs?.length ?? 0) > 0 ||
    (candidates.slice(start).some((command) => command.kind === "ATTACK") &&
      awestruckBearersV7(view, view.units, unit).length > 0);
  if (!frozen && !tricks) return;
  const kept = candidates
    .splice(start)
    .filter(
      (command) =>
        (!frozen ||
          frozenUnitNamedV7(view, view.viewer.id, command) === null) &&
        (!tricks || trickRefusalV7(view, view.viewer.id, command) === null),
    );
  candidates.push(...kept);
}

function appendPublicUnitCommandsV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
  candidates: CommandV7[],
): void {
  const player = view.viewer;
  if (unit.ownerId !== player.id) return;
  // Revision 19 section 6.2: an Egg accepts no unit command except Disband
  // (with Administration, on any turn).
  if (unit.form === "EGG") {
    if (player.researchedTechs.includes("ADMINISTRATION"))
      candidates.push({ kind: "DISBAND", unitId: unit.id });
    return;
  }
  const overrun = unit.activation.overrunActive;
  if (
    !overrun &&
    unit.form === "EMBARKED" &&
    !unit.activation.handled &&
    // Revision 16: landing needs one of the two embarked points left.
    embarkedMovementSpentV7(unit.activation) <= EMBARKED_LANDING_MAX_SPENT_V7
  )
    for (const tile of publicLandingTilesV7(view, unit, unit.at))
      candidates.push({ kind: "DISEMBARK", unitId: unit.id, at: tile.at });
  if (
    unit.activation.escapeAvailable ||
    (!overrun && !unit.activation.moved && !primaryUsedForQuery(unit))
  )
    for (const reachable of reachablePlayerMovementPathsV7(view, unit))
      candidates.push({ kind: "MOVE", unitId: unit.id, path: reachable.path });
  const rule = unitRoleRuleV7(view, unit);
  // The Candy revision section 5.3: a Crashed unit has no primary action
  // (it may still Move, Wait, Promote, Disband, embark, and land).
  const crashed = unitIsCrashedV7(view, unit.id);
  const primaryReady =
    !crashed &&
    !primaryUsedForQuery(unit) &&
    !primaryActionBlockedAfterMoveV7(view, unit);
  // The Dwarf revision section 7.3: an unmoved Clockwork Gunner's second
  // shot.
  const attackReady =
    unit.form !== "EMBARKED" &&
    !crashed &&
    (primaryReady ||
      unit.activation.overrunActive ||
      twinShotReadyV7(view, unit) ||
      // The Vampire and Banshee rework (`pulp_wars-ty6i`): the Feast attack.
      feastReadyV7(view, unit));
  // The Candy revision: Sugar Rush, Re-bake, and Sugar Toss, each offered
  // exactly when the reducer accepts it (the shared legality predicates).
  // Themed naval branches (`pulp_wars-5ti.21`): a ship with the viewer's
  // Sugar Sails too.
  if (sugarRushRejectionV7(view, unit, view.viewer.researchedTechs) === null)
    candidates.push({ kind: "SUGAR_RUSH", unitId: unit.id });
  if (candyActionRejectionV7(view, unit, "REBAKE") === null)
    for (const option of publicRebakeFactsV7(view, unit)?.options ?? [])
      candidates.push({
        kind: "REBAKE",
        unitId: unit.id,
        from: option.from,
        at: option.at,
      });
  // The Candy redesign (RULESET_7_CANDY_REDESIGN.md section 8.2): Top-Up.
  if (candyActionRejectionV7(view, unit, "TOP_UP") === null)
    for (const target of publicTopUpTargetsV7(view, unit))
      candidates.push({
        kind: "TOP_UP",
        unitId: unit.id,
        targetUnitId: target.id,
      });
  if (candyActionRejectionV7(view, unit, "SUGAR_TOSS") === null)
    for (const target of publicSugarTossTargetsV7(view, unit))
      candidates.push({
        kind: "SUGAR_TOSS",
        unitId: unit.id,
        targetUnitId: target.id,
      });
  // The giants' signatures (docs/product/RULESET_7_GIANTS.md section 6).
  appendPublicGiantCommandsV7(view, unit, candidates);
  // The Cultists (docs/product/RULESET_7_CULTISTS.md section 5).
  appendPublicCultCommandsV7(view, unit, candidates);
  // The Ice Folk revision section 7.2: a Yeti on a Mountain reaches 2.
  const attackRange = publicAttackMaximumRangeV7(view, unit);
  // The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md sections 5.2
  // and 5.3): a torpedo is offered only at units afloat, and no attack on a
  // submerged Submarine from 2 or more tiles.
  const torpedo = attackIsTorpedoV7(view, unit);
  for (const target of view.units) {
    const distance = chebyshev(unit.at, target.at);
    if (
      attackReady &&
      rule.abilities.includes("ATTACK") &&
      publicHostile(view, player.id, target.ownerId) &&
      distance >= rule.minimumRange &&
      distance <= attackRange &&
      (!torpedo || isAfloatFormV7(target.form)) &&
      (distance <= 1 || !unitIsSubmergedV7(view, target))
    )
      candidates.push({
        kind: "ATTACK",
        unitId: unit.id,
        targetUnitId: target.id,
      });
  }
  // (The naval branch section 4.2: a Board is the ship's `ATTACK` on a ship
  // it may board since `pulp_wars-3u8d`, 7r131; `previewBoardV7`.)
  // The Martian revision: Beam Down (a carrier, after its Move too), Mind
  // Control, and the Tractor Beam, each offered exactly for its legal
  // targets. `pulp_wars-1wy.3`: the carrier and puller readiness are the
  // reducer's own predicates; the Heavy Tractor Beam is offered after the
  // Mothership's Move and after its primary action, once a turn.
  if (unit.form === "LAND") {
    // `pulp_wars-eg3k` (7r146): a Mothership's Beam Down, one passenger a
    // beam, up to three beams a turn, onto any tile within its reach.
    const mothership =
      rule.abilities.includes("BEAM_DOWN") &&
      beamDownIsMothershipsV7(view, unit);
    if (
      rule.abilities.includes("BEAM_DOWN") &&
      (mothership
        ? mothershipBeamReadyV7(
            view,
            unit,
            mothershipBeamsUsedV7(view.mothershipBeams, unit.id),
          )
        : beamDownCarrierReadyV7(view, unit))
    )
      for (const passenger of publicBeamDownPassengersV7(view, unit))
        for (const to of publicBeamDownDestinationsV7(view, unit, passenger))
          candidates.push({
            kind: "BEAM_DOWN",
            unitId: unit.id,
            passengerUnitId: passenger.id,
            to,
          });
    if (
      !overrun &&
      !primaryUsedForQuery(unit) &&
      !primaryActionBlockedAfterMoveV7(view, unit) &&
      rule.abilities.includes("MIND_CONTROL")
    )
      for (const target of publicMindControlTargetsV7(view, unit))
        candidates.push({
          kind: "MIND_CONTROL",
          unitId: unit.id,
          targetUnitId: target.id,
        });
    const tractor = tractorBeamRuleV7(view, unit);
    if (
      tractor !== null &&
      tractorBeamActorReadyV7(view, unit, tractor, view.tractorUsedThisTurn)
    )
      for (const target of publicTractorBeamTargetsV7(view, unit, tractor))
        candidates.push({
          kind: "TRACTOR_BEAM",
          unitId: unit.id,
          targetUnitId: target.id,
        });
  }
  // The Ice Folk revision: the Ice Witch's Cold Snap, and (Ice Folk
  // Freeze, `pulp_wars-w49.37`) the unmoved Mammoth's Stampede (every open
  // path end). No pointless actions (`pulp_wars-zir6`): the one Freeze
  // effect (`pulp_wars-xv0t`, 7r133) offers a Cold Snap only when it
  // changes something (a unit Frozen or a tile frozen). (The Sled's Bolas,
  // the Witch's Frost Bolt, and every role's `FREEZE` retired with it.)
  if (!overrun && primaryReady && unit.form === "LAND") {
    if (
      rule.abilities.includes("COLD_SNAP") &&
      freezeChangesAnythingV7(publicRingFreezeV7(view, unit, unit.at))
    )
      candidates.push({ kind: "COLD_SNAP", unitId: unit.id });
    // The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): her Snow Balm, only
    // when it heals or thaws an own unit around her.
    if (
      rule.abilities.includes("SNOW_BALM") &&
      unit.ownerId === view.viewer.id &&
      snowBalmResultsV7(view, view.viewer.id, unit).length > 0
    )
      candidates.push({ kind: "SNOW_BALM", unitId: unit.id });
    if (stampedeActorRejectionV7(view, unit) === null)
      for (const at of publicStampedeTargetsV7(view, unit))
        candidates.push({ kind: "STAMPEDE", unitId: unit.id, at });
  }
  // The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.9): Crack
  // Ice, for every tile around the unit it may crack, in (y, x) order.
  if (!overrun && primaryReady)
    for (const at of publicCrackIceTargetsV7(view, unit))
      candidates.push({ kind: "CRACK_ICE", unitId: unit.id, at });
  // The Dwarf revision: the Steam Mole's Tunnel, the Gyrocopter's bombing
  // run, and the Engineer's Assemble, each offered exactly when legal.
  if (!overrun && unit.form === "LAND") {
    if (
      rule.abilities.includes("TUNNEL") &&
      !unit.activation.moved &&
      !primaryUsedForQuery(unit) &&
      !view.surfacedThisTurn.includes(unit.id)
    )
      candidates.push(...publicTunnelCommandsV7(view, unit));
    if (
      rule.abilities.includes("BOMB_RUN") &&
      !unit.activation.moved &&
      !primaryUsedForQuery(unit) &&
      !unitIsFrozenV7(view, unit)
    ) {
      // `pulp_wars-0c5f` (7r149): the landings are measured from the
      // target's tile, so each target has its own.
      for (const target of publicBombTargetsV7(view, unit))
        for (const to of publicBombLandingsV7(view, unit, target.at))
          candidates.push({
            kind: "BOMB_RUN",
            unitId: unit.id,
            targetUnitId: target.id,
            to,
          });
    }
    if (rule.abilities.includes("ASSEMBLE") && primaryReady)
      for (const to of publicAssembleTilesV7(view, unit))
        candidates.push({ kind: "ASSEMBLE", unitId: unit.id, to });
    // Dwarf crowd control (`pulp_wars-w49.33`): the Engineer's Barricade
    // (below the cap, with the Coins), offered exactly when legal. (The
    // Whirligig's Whirl is its `ATTACK` since `pulp_wars-befg`.)
    if (rule.abilities.includes("BARRICADE") && primaryReady)
      for (const to of publicBarricadeTilesV7(view, unit))
        candidates.push({ kind: "BUILD_BARRICADE", unitId: unit.id, to });
  }
  // Dwarf crowd control: an attack on every hostile Barricade in range on
  // an explored tile, by any unit that could make an ordinary attack now.
  const barricades = barricadesOfV7(view);
  if (
    barricades.length > 0 &&
    barricadeAttackerRejectionV7(view, unit, primaryUsedForQuery(unit)) === null
  )
    for (const barricade of barricades) {
      const distance = chebyshev(unit.at, barricade.at);
      if (
        publicHostile(view, player.id, barricade.ownerId) &&
        distance >= rule.minimumRange &&
        distance <= attackRange
      )
        candidates.push({
          kind: "ATTACK_BARRICADE",
          unitId: unit.id,
          at: { x: barricade.at.x, y: barricade.at.y },
        });
    }
  // Revision 19 Hatch: every adjacent own Egg laid on an earlier turn.
  if (
    !overrun &&
    primaryReady &&
    unit.form === "LAND" &&
    rule.abilities.includes("HATCH")
  )
    for (const egg of publicHatchTargetsV7(view, unit))
      candidates.push({ kind: "HATCH", unitId: unit.id, eggUnitId: egg.id });
  // Revision 13 Wail: offered exactly when at least one visible target exists.
  if (
    !overrun &&
    primaryReady &&
    unit.form === "LAND" &&
    rule.abilities.includes("WAIL") &&
    publicWailTargetsV7(view, unit).length > 0
  )
    candidates.push({ kind: "WAIL", unitId: unit.id });
  // Revision 17 Kaboom: any goblin-crewed land-form unit that has not used a
  // primary action, after a Move too, with or without a unit in the area.
  // The Goblin pass (7r50): Crash, a Scrap Buggy also after its attacks.
  if (
    kaboomReadyV7(
      unit.activation,
      unitRoleMechanicsV7(view, unit).kaboomAfterAttack,
    ) &&
    !unitIsFrozenV7(view, unit) &&
    rule.abilities.includes("KABOOM") &&
    // Themed naval branches (`pulp_wars-5ti.16`): in land form, or a Fire
    // Raft afloat with Powder Kegs (the reducer's own predicate).
    kaboomFormBlockV7(view, unit, view.viewer.researchedTechs) === null
  )
    candidates.push({ kind: "KABOOM", unitId: unit.id });
  if (
    !overrun &&
    primaryReady &&
    unit.form === "LAND" &&
    rule.abilities.includes("RALLY") &&
    view.units.some((target) => isRallyTargetV7(view, unit, target))
  )
    candidates.push({ kind: "RALLY", unitId: unit.id });
  if (
    !overrun &&
    primaryReady &&
    unit.form === "LAND" &&
    rule.abilities.includes("TEND_WOUNDED") &&
    (publicTendTargetsV7(view, unit).length > 0 ||
      // Dwarf crowd control: an Engineer's Repair of an own Barricade.
      barricadeRepairsV7(view, barricadesOfV7(view), unit).length > 0)
  )
    candidates.push({ kind: "TEND_WOUNDED", unitId: unit.id });
  // Revision 13 Grave actions (sections 6.2 and 6.3), offered exactly when
  // legal from the viewer's known Graves and visible units.
  if (
    !overrun &&
    primaryReady &&
    unit.form === "LAND" &&
    rule.abilities.includes("RAISE_DEAD") &&
    raiseDeadGravesV7(
      view.graves,
      allOwnedUnitsV7(view),
      unit.at,
      barricadesOfV7(view),
    ).length > 0
  )
    candidates.push({ kind: "RAISE_DEAD", unitId: unit.id });
  if (
    !overrun &&
    primaryReady &&
    unit.form === "LAND" &&
    rule.abilities.includes("DEVOUR") &&
    view.graves.some((grave) => same(grave, unit.at))
  )
    candidates.push({ kind: "DEVOUR", unitId: unit.id });
  if (overrun) return;
  // Map curiosities round 2 (section 30.1): a toss at the Wishing Well,
  // offered exactly when the reducer accepts it.
  if (
    primaryReady &&
    unit.form === "LAND" &&
    // The Cultists (section 13.1): a daemon never tosses a Coin.
    !unitIsSummonedV7(unit) &&
    view.curiosities.some(
      (curiosity) =>
        curiosity.kind === "WISHING_WELL" &&
        same(curiosity.at, unit.at) &&
        !curiosity.tossedBy.includes(player.id),
    ) &&
    player.coins >= 1
  )
    candidates.push({ kind: "TOSS_COIN", unitId: unit.id });
  // Map curiosities round 3 (`pulp_wars-737.20`, sections 4.1 and 5.1): a
  // zap from the Tesla Tower (every legal target) and a shot of the Moon Gun
  // (every legal landing tile), offered exactly when the reducer accepts it.
  if (primaryReady && unit.form === "LAND" && view.curiosities.length > 0) {
    if (teslaTowerAtV7(view.curiosities, unit.at) !== null)
      for (const target of publicZapTargetsV7(view, unit))
        candidates.push({
          kind: "ZAP",
          unitId: unit.id,
          targetUnitId: target.id,
        });
    const gun = moonGunAtV7(view.curiosities, unit.at);
    if (gun !== null && moonGunLoadedV7(gun, view.round, player.id))
      for (const at of moonGunTargetsV7(
        view,
        unit,
        view.viewer.researchedTechs,
        gun.at,
        (tile) => publicKnownTileV7(view, tile),
        // `pulp_wars-3u8d` (7r131): never a tile its Move reaches now.
        playerMoveReachesNowV7(view, unit),
      ))
        candidates.push({ kind: "FIRE_MOON_GUN", unitId: unit.id, at });
  }
  // (Section 10: `RECOVER` retired with `pulp_wars-3u8d`, 7r131. A unit
  // recovers idle at End Turn, by the same predicate and amount.) The Heal
  // button (`pulp_wars-6y2r`, 7r143): `HEAL` heals it now by that amount
  // and ends its turn, offered exactly when the reducer accepts it (the
  // shared `healRejectionV7`).
  if (
    healRejectionV7({
      facts: publicRecoveryFactsV7(view, unit),
      crashed,
      // A retained view captured before the Cult has no `cult` record.
      chanting: unitChantsV7(
        (view as { readonly cult?: PlayerViewV7["cult"] }).cult?.rituals ?? [],
        unit.id,
      ),
    }) === null
  )
    candidates.push({ kind: "HEAL", unitId: unit.id });
  // The Cultists (`pulp_wars-mch9.8`, section 8.7): Pamphlets, an Initiate
  // captures a neutral village in the turn it walked onto it.
  if (
    !crashed &&
    (!unit.activation.moved || publicPamphletsReadyV7(view, unit)) &&
    !primaryUsedForQuery(unit) &&
    unit.captureEligible &&
    publicCaptureTarget(view, unit.at)
  )
    candidates.push({ kind: "CAPTURE", unitId: unit.id });
  // Revision 19: a Dinosaur unit grows instead and is never promoted. The
  // Mind Control revision: a controlled unit is promoted like any own unit
  // but never Disbands; the Martian revision: a flyer cannot Pillage.
  const controlled = isMindControlledV7(view, unit.id);
  if (
    unit.form !== "EMBARKED" &&
    unit.kills >= PROMOTION_KILLS_V7 &&
    !unit.veteran &&
    !unitGrowsV7(view, unit) &&
    // The Cultists (section 4.2): a summoned unit is never promoted.
    !unitIsSummonedV7(unit)
  )
    candidates.push({ kind: "PROMOTE", unitId: unit.id });
  const tile = tileAtView(view, unit.at);
  if (
    player.researchedTechs.includes("RAIDING") &&
    unit.form === "LAND" &&
    unit.role !== "JUGGERNAUT" &&
    !unitFliesV7(view, unit) &&
    !crashed &&
    !primaryUsedForQuery(unit) &&
    !unitIsFrozenV7(view, unit) &&
    tile?.explored === true &&
    tile.improvement !== null &&
    tile.territoryOwnerId !== null &&
    publicHostile(view, player.id, tile.territoryOwnerId)
  )
    candidates.push({ kind: "PILLAGE", unitId: unit.id });
  // Revision 14: plagued and bitten units cannot Disband.
  if (
    player.researchedTechs.includes("ADMINISTRATION") &&
    !primaryUsedForQuery(unit) &&
    unit.form === "LAND" &&
    unit.role !== "JUGGERNAUT" &&
    // The Cultists (section 4.2): a summoned unit is never disbanded (it
    // has no printed cost, like a reward giant).
    !unitIsSummonedV7(unit) &&
    !controlled &&
    !view.plagued.some((entry) => entry.unitId === unit.id) &&
    !view.bitten.some((entry) => entry.unitId === unit.id)
  )
    candidates.push({ kind: "DISBAND", unitId: unit.id });
  // The Martian pass, correction: Disband on a controlled unit is Release.
  if (controlled && unit.form === "LAND")
    candidates.push({ kind: "DISBAND", unitId: unit.id });
  if (
    !unit.activation.moved &&
    !primaryUsedForQuery(unit) &&
    unit.form === "LAND" &&
    // Revision 17: the Goblin Goblin cannot build Field Defense.
    unitRoleMechanicsV7(view, unit).buildsFieldDefense &&
    player.researchedTechs.includes("FORTIFICATION") &&
    tile?.explored === true &&
    tile.biome !== null &&
    tile.terrain !== "RIFT" &&
    tile.territoryOwnerId === player.id &&
    !tile.fieldDefense &&
    player.coins >= 3
  )
    candidates.push({ kind: "BUILD_FIELD_DEFENSE", unitId: unit.id });
  if (!unit.activation.handled)
    candidates.push({ kind: "WAIT", unitId: unit.id });
}

/**
 * The Cultists (docs/product/RULESET_7_CULTISTS.md sections 5.1 and 5.2): a
 * Summoner's Sacrifice and Seize, each offered for every victim the reducer
 * accepts (the shared legality predicates of src/engine/v7/cult.ts). Every
 * unit on an explored tile is visible, HP and afflictions are public, and
 * the holder is an own unit, so the offer is exact.
 */
function appendPublicCultCommandsV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
  candidates: CommandV7[],
): void {
  if (unit.ownerId !== view.viewer.id) return;
  const abilities = unitRoleRuleV7(view, unit).abilities;
  if (abilities.includes("SACRIFICE"))
    for (const victim of view.units)
      if (sacrificeRejectionV7(view, unit, victim) === null)
        candidates.push({
          kind: "SACRIFICE",
          unitId: unit.id,
          victimUnitId: victim.id,
        });
  if (abilities.includes("SEIZE"))
    for (const victim of view.units)
      if (seizeRejectionV7(view, view.units, unit, victim) === null)
        candidates.push({
          kind: "SEIZE",
          unitId: unit.id,
          victimUnitId: victim.id,
        });
  // The channel (`pulp_wars-mch9.5`, sections 6.1, 6.2, 8.1, 8.4, and 8.5),
  // each offered exactly when the reducer accepts it (the shared legality
  // predicates of src/engine/v7/cult-channel.ts): Favour and the strands of
  // own cultists are in the view, and every unit beside an own unit is
  // visible.
  // The Cult redesign (`pulp_wars-mch9.36`, section 7.1): an Imp on each
  // tile with no helper, and a Horror on each tile with each helper;
  // (`pulp_wars-mch9.37`) a Gibbering Mass too with Gibbering Masses,
  // through the Summoner's own tree (`summonMass`).
  if (abilities.includes("SUMMON")) {
    const favour = favourOfV7(view, view.viewer.id);
    const facts = publicGiantTileFactsV7(view);
    const tiles = ringTilesV7(view.board.width, view.board.height, unit.at);
    const summonMass = unitCapabilitiesV7(
      view,
      unit,
      view.viewer.researchedTechs,
    ).summonMass;
    for (const at of tiles)
      if (
        summonRejectionV7(
          view,
          facts,
          favour,
          unit,
          "IMP",
          undefined,
          at,
          summonMass,
        ) === null
      )
        candidates.push({ kind: "SUMMON", unitId: unit.id, daemon: "IMP", at });
    for (const helper of view.units)
      if (summonHelperLegalV7(view, unit, helper))
        for (const daemon of ["HORROR", "MASS"] as const)
          for (const at of tiles)
            if (
              summonRejectionV7(
                view,
                facts,
                favour,
                unit,
                daemon,
                helper,
                at,
                summonMass,
              ) === null
            )
              candidates.push({
                kind: "SUMMON",
                unitId: unit.id,
                daemon,
                helperUnitId: helper.id,
                at,
              });
  }
  // Section 6.5: an Unbound daemon the viewer sees is a target too ("Bind
  // again"), unless it is Furious.
  if (abilities.includes("CHANNEL"))
    for (const daemon of view.units)
      if (
        (daemon.ownerId === unit.ownerId || unitIsUnboundV7(daemon)) &&
        channelRejectionV7(view, unit, daemon) === null
      )
        candidates.push({
          kind: "CHANNEL",
          unitId: unit.id,
          daemonUnitId: daemon.id,
        });
  if (abilities.includes("ANCHOR"))
    for (const cultist of view.units)
      if (
        cultist.ownerId === unit.ownerId &&
        anchorRejectionV7(view, unit, cultist) === null
      )
        candidates.push({
          kind: "ANCHOR",
          unitId: unit.id,
          cultistUnitId: cultist.id,
        });
  if (
    abilities.includes("BOO") &&
    booRejectionV7(view, view.units, unit) === null
  )
    candidates.push({ kind: "BOO", unitId: unit.id });
  // Rituals and the Herald (`pulp_wars-mch9.7`, sections 7 and 8.6), each
  // offered exactly when the reducer accepts it (the shared legality
  // predicates of src/engine/v7/cult-rituals.ts): the chanters are own
  // units, Favour and the technologies are the viewer's, and a mark is a
  // tile the viewer has explored.
  for (const ritual of RITUAL_KINDS_V7) {
    if (!abilities.includes(ritualLeaderAbilityV7(ritual))) continue;
    const seat = publicRitualSeatV7(view);
    const facts = publicRitualTileFactsV7(view);
    const reach = ritual === "STARFALL" ? STARFALL_MAXIMUM_RANGE_V7 : 1;
    marks: for (let y = unit.at.y - reach; y <= unit.at.y + reach; y += 1)
      for (let x = unit.at.x - reach; x <= unit.at.x + reach; x += 1) {
        if (x < 0 || y < 0 || x >= view.board.width || y >= view.board.height)
          continue;
        const rejection = beginRitualRejectionV7(
          view,
          facts,
          seat,
          view.units,
          unit,
          ritual,
          { x, y },
        );
        if (rejection === null)
          candidates.push({
            kind: "BEGIN_RITUAL",
            ritual,
            unitId: unit.id,
            at: { x, y },
          });
        // Every other reason holds for every tile.
        else if (
          rejection.code !== "RITUAL_NOT_LEGAL" ||
          rejection.reason !== "TILE"
        )
          break marks;
      }
  }
  // Join the chant (the Cult redesign, `pulp_wars-mch9.34`, section 8.2),
  // offered exactly when the reducer accepts it: the viewer's own rituals
  // and their Stargazers are in the view.
  if (abilities.includes("JOIN_CHANT"))
    for (const ritual of view.cult.rituals) {
      if (
        ritual.kind !== "STARFALL" ||
        ritual.playerId !== unit.ownerId ||
        ritual.leaderUnitId === null
      )
        continue;
      const leaderUnitId = ritual.leaderUnitId;
      const leader = view.units.find((other) => other.id === leaderUnitId);
      if (joinChantRejectionV7(view, view.cult.rituals, unit, leader) === null)
        candidates.push({
          kind: "JOIN_CHANT",
          unitId: unit.id,
          leaderUnitId,
        });
    }
  if (abilities.includes("PROCLAIM"))
    for (const city of view.cities)
      if (proclaimRejectionV7(view, unit, city) === null)
        candidates.push({
          kind: "PROCLAIM",
          unitId: unit.id,
          cityId: city.id,
        });
  // Hexes and tricks (`pulp_wars-mch9.8`, sections 9.1 to 9.3), each
  // offered exactly when the reducer accepts it (the shared legality
  // predicates of src/engine/v7/cult-hexes.ts): the frogs, cooldowns,
  // and Tentacles of visible units are in the view, a target is a
  // visible unit, a tile is one the viewer has explored, and a swap reads
  // the viewer's own Engineering and Navigation.
  // (Ribbit is the Hexer's attack since `pulp_wars-n5fa`, 7r130: no
  // command of its own.)
  if (abilities.includes("SWITCHEROO")) {
    const seat = publicSwitcherooSeatV7(view, unit);
    const facts = publicGiantTileFactsV7(view);
    for (const target of view.units)
      if (
        switcherooRejectionV7(
          view,
          facts,
          seat.unlocked,
          seat.technology,
          unit,
          target,
        ) === null
      )
        candidates.push({
          kind: "SWITCHEROO",
          unitId: unit.id,
          targetUnitId: target.id,
        });
  }
  if (abilities.includes("TENTACLE")) {
    const facts = publicGiantTileFactsV7(view);
    // The Cult redesign (`pulp_wars-mch9.31`): Tentacles, through the unit's
    // own tree (a mind-controlled Summoner has no Tentacle anyway).
    const unlocked = unitCapabilitiesV7(
      view,
      unit,
      view.viewer.researchedTechs,
    ).tentacles;
    tiles: for (
      let y = unit.at.y - TENTACLE_RANGE_V7;
      y <= unit.at.y + TENTACLE_RANGE_V7;
      y += 1
    )
      for (
        let x = unit.at.x - TENTACLE_RANGE_V7;
        x <= unit.at.x + TENTACLE_RANGE_V7;
        x += 1
      ) {
        if (x < 0 || y < 0 || x >= view.board.width || y >= view.board.height)
          continue;
        const rejection = tentacleRejectionV7(view, facts, unlocked, unit, {
          x,
          y,
        });
        if (rejection === null)
          candidates.push({ kind: "TENTACLE", unitId: unit.id, at: { x, y } });
        // Every other reason holds for every tile.
        else if (
          rejection.code !== "TENTACLE_NOT_LEGAL" ||
          rejection.reason !== "TILE"
        )
          break tiles;
      }
  }
}

/**
 * The Cultists (section 9.2): what a swap of the viewer's Familiar `unit`
 * reads of its seat: Familiars (the viewer's research through the unit's
 * own tree: a mind-controlled Familiar swaps for its controller) and the
 * viewer's Engineering and Navigation.
 */
function publicSwitcherooSeatV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
): {
  readonly unlocked: boolean;
  readonly technology: {
    readonly engineering: boolean;
    readonly navigation: boolean;
  };
} {
  const researched = view.viewer.researchedTechs;
  return {
    unlocked: unitCapabilitiesV7(view, unit, researched).switcheroo,
    technology: {
      engineering: researched.includes("ENGINEERING"),
      navigation: researched.includes("NAVIGATION"),
    },
  };
}

/**
 * The Cultists (section 8.7): whether Pamphlets lets the viewer's unit
 * capture after its Move: it has Pamphlets and stands on a village center
 * nobody owns.
 */
function publicPamphletsReadyV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
): boolean {
  const tile = tileAtView(view, unit.at);
  return (
    tile?.explored === true &&
    tile.territoryOwnerId === null &&
    pamphletsApplyV7(view, unit, tile.site)
  );
}

/** The Cultists (section 7): the viewer's Favour and The Stars Are Right. */
function publicRitualSeatV7(view: PlayerViewV7): {
  readonly favour: number;
  readonly greatSummoning: boolean;
} {
  return {
    favour: favourOfV7(view, view.viewer.id),
    greatSummoning: technologyCapabilitiesV7(
      view.viewer.researchedTechs,
      view.viewer.faction,
    ).greatSummoning,
  };
}

/**
 * The Cultists (section 7): the tile facts of a ritual in a view (every
 * unit, mound, and Barricade on an explored tile is visible).
 */
function publicRitualTileFactsV7(view: PlayerViewV7): RitualTileFactsV7 {
  return {
    ...publicGiantTileFactsV7(view),
    obstacle: (at) =>
      moundAtV7(view, at) !== undefined ||
      barricadeAtV7(view, at) !== undefined,
  };
}

/**
 * The giants' signatures (docs/product/RULESET_7_GIANTS.md section 6.2): the
 * slots the viewer's own held victims take in its city `cityId` (a victim
 * still counts for its home city's unit limit; the viewer knows its own).
 */
function publicSwallowedSlotsV7(view: PlayerViewV7, cityId: CityId): number {
  let used = 0;
  for (const entry of view.giants.swallowed)
    if (
      entry.unit.ownerId === view.viewer.id &&
      entry.unit.homeCityId === cityId
    )
      used += unitCapacitySlotsV7(view, entry.unit);
  return used;
}

/**
 * The giants' signatures (section 6): the tile facts of the viewer's
 * placement rules (Goblin Toss and Break Off). Every unit and mound on an
 * explored tile is visible, so the offer equals the reducer's legality.
 */
function publicGiantTileFactsV7(view: PlayerViewV7): GiantTileFactsV7 {
  return {
    tile: (at) => {
      const tile = tileAtView(view, at);
      return tile?.explored === true
        ? {
            terrain: tile.terrain,
            biome: tile.biome,
            site: tile.site,
            fieldDefense: tile.fieldDefense,
            territoryOwnerId: tile.territoryOwnerId,
          }
        : undefined;
    },
    occupied: (at) => publicTileOccupiedV7(view, at),
    chest: (at) => view.treasureChests.some((chest) => same(chest, at)),
    curiosity: (at) => view.curiosities.some((item) => same(item.at, at)),
    ice: (at) => isIceAtV7(view, at),
    allied: (left, right, center = false) =>
      alliedTerritoryClosedV7(
        view.setup,
        view.humanPlayerId,
        left,
        right,
        center,
      ),
  };
}

/**
 * The giants' signatures (section 6): Goblin Toss, Thunder Stomp, and
 * Break Off, each offered exactly when the reducer accepts it (the shared
 * legality predicates of src/engine/v7/giants.ts). The Swallow is the
 * Abomination's `ATTACK` since `pulp_wars-3u8d` (7r131): no command here.
 */
function appendPublicGiantCommandsV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
  candidates: CommandV7[],
): void {
  const signature = giantSignatureV7(view, unit);
  if (signature === null || unit.ownerId !== view.viewer.id) return;
  if (signature === "SWALLOW") return;
  if (signature === "TOSS") {
    if (tossActorRejectionV7(view, unit) !== null) return;
    const facts = publicGiantTileFactsV7(view);
    const tiles = tossCandidateTilesV7(
      view.board.width,
      view.board.height,
      unit.at,
      unitRoleMechanicsV7(view, unit).tossRange,
    ).filter((at) =>
      tossDestinationLegalV7(
        view,
        facts,
        unit,
        view.viewer.researchedTechs,
        at,
      ),
    );
    for (const passenger of view.units)
      if (tossPassengerLegalV7(view, unit, passenger))
        for (const at of tiles)
          candidates.push({
            kind: "TOSS",
            unitId: unit.id,
            passengerUnitId: passenger.id,
            at,
          });
    return;
  }
  if (signature === "STOMP") {
    if (
      stompRejectionV7(view, unit) === null &&
      stompEffectRejectionV7(
        stompResultsV7(view, view.shields, view.units, unit),
        publicStompFieldDefensesV7(view, unit),
      ) === null
    )
      candidates.push({ kind: "STOMP", unitId: unit.id });
    return;
  }
  if (signature === "BREAK_OFF") {
    const home = view.cities.find((city) => city.id === unit.homeCityId);
    if (breakOffActorRejectionV7(view, unit, home?.ownerId ?? null) !== null)
      return;
    if (home === undefined) return;
    // Every pair of legal tiles, in (y, x) order (the user's change of
    // 2026-10-09: two Gingerbread Men; no slot is needed).
    const facts = publicGiantTileFactsV7(view);
    const tiles = ringTilesV7(
      view.board.width,
      view.board.height,
      unit.at,
    ).filter((at) =>
      breakOffTileLegalV7(view, facts, unit, view.viewer.researchedTechs, at),
    );
    for (let first = 0; first < tiles.length; first += 1)
      for (let second = first + 1; second < tiles.length; second += 1) {
        const left = tiles[first];
        const right = tiles[second];
        if (left !== undefined && right !== undefined)
          candidates.push({
            kind: "BREAK_OFF",
            unitId: unit.id,
            tiles: [left, right],
          });
      }
  }
}

/** A unit's movement mode and Mountain-born, through its kind. */
/**
 * The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 4.2): the
 * visible hostile ships an own ship boards now by attacking them
 * (`pulp_wars-3u8d`, 7r131), in view order: exactly the targets the
 * reducer's `canonicalAttackBoardsV7` admits (the actor rows 2 to 4, then the shared
 * `boardTargetBlockV7`). Every unit on an explored tile is visible, and HP
 * and maximum HP are public, so the offer is exact.
 */
function publicBoardTargetsV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
): PlayerViewV7["units"] {
  if (
    unit.ownerId !== view.viewer.id ||
    unit.form !== "NAVAL" ||
    !unitCapabilitiesV7(view, unit, view.viewer.researchedTechs).boarding ||
    unit.activation.overrunActive ||
    primaryUsedForQuery(unit) ||
    primaryActionBlockedAfterMoveV7(view, unit)
  )
    return [];
  const navigation = view.viewer.researchedTechs.includes("NAVIGATION");
  return view.units.filter((target) => {
    if (!publicHostile(view, view.viewer.id, target.ownerId)) return false;
    // Row 10: a prize on Deep Water needs the viewer's Navigation (a visible
    // unit stands on an explored tile).
    const tile = tileAtView(view, target.at);
    return (
      boardTargetBlockV7(
        unit,
        target,
        tile?.explored === true ? tile.terrain : undefined,
        navigation,
        boardSeaBeastBlockedV7(view, view.viewer.id, target),
      ) === null
    );
  });
}

/**
 * The one Freeze effect (`pulp_wars-xv0t`, 7r133,
 * docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.1): what a freeze by
 * the viewer reads of one tile, from the public view. A freeze reads only
 * the explored tiles around the unit, the ice and the Snow on explored
 * tiles are public, and its targets are the units the viewer sees, so it
 * equals the reducer's facts.
 */
function publicFreezeTileFactsV7(
  view: PlayerViewV7,
): (target: CoordV7) => FreezeTileFactsV7 | undefined {
  return (target) => {
    const tile = tileAtView(view, target);
    if (tile === undefined) return undefined;
    if (!tile.explored)
      return {
        explored: false,
        terrain: "GRASS",
        land: true,
        territory: false,
        ownDock: false,
        snow: false,
        ice: null,
        occupied: false,
        freezes: [],
      };
    const occupants = view.units.filter(
      (candidate) => candidate.hp > 0 && same(candidate.at, target),
    );
    const entry = iceAtV7(view, target);
    return {
      explored: true,
      terrain: tile.terrain,
      land: tile.biome !== null,
      territory: tile.territoryCityId !== null,
      // Freezes ice docks (`pulp_wars-jjzz`, 7r141): the viewer's own dock
      // is never iced.
      ownDock:
        (tile.improvement === "PORT" || tile.improvement === "SHIPYARD") &&
        tile.territoryOwnerId === view.viewer.id,
      snow: tile.snow === true,
      ice:
        entry === undefined ? null : { own: entry.ownerId === view.viewer.id },
      occupied: occupants.length > 0,
      freezes: occupants
        .filter(
          (occupant) =>
            canBeFrozenV7(view, view.viewer.id, occupant) &&
            freezeChangesUnitV7(view, view.frozen, occupant),
        )
        .map((occupant) => occupant.id)
        .sort((left, right) => left - right),
    };
  };
}

/**
 * The one Freeze effect: the freeze of the ring around `center` by the
 * viewer's unit `unit` (a Cold Snap from where the Witch stands, or a Cold
 * Wake from a Move's end), from the public view: the units the viewer sees
 * and the explored tiles. The viewer's research through the unit's kind's
 * tree decides the water it ices.
 */
function publicRingFreezeV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
  center: CoordV7,
): FreezeSetV7 {
  return freezeTilesV7({
    tiles: freezeRingTilesV7(center),
    freezeWater: unitCapabilitiesV7(view, unit, view.viewer.researchedTechs)
      .freezeWater,
    tileAt: publicFreezeTileFactsV7(view),
  });
}

/**
 * The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.9): the `at`
 * of every `CRACK_ICE` the viewer's unit may make now, in (y, x) order:
 * each of the eight tiles around it that is explored ice not of an ally of
 * the viewer, with no visible unit on it and no improvement on it but a
 * dock (an iced-over dock, whoever's, since freezes ice docks,
 * `pulp_wars-jjzz`, 7r141; the viewer's or an ally's from
 * `pulp_wars-s55m.1`, though none was iced then). The actor
 * rows: a unit of any kind but the Ice Folk, in land, naval, or embarked
 * form. The caller has checked that the unit may use a primary action (and
 * the generic Frozen filter drops a Frozen unit).
 */
function publicCrackIceTargetsV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
): readonly CoordV7[] {
  if (
    view.ice.length === 0 ||
    unit.ownerId !== view.viewer.id ||
    !unitCracksIceV7(view, unit)
  )
    return [];
  return adjacentPublicTiles(view, unit.at)
    .filter((tile) => {
      if (!tile.explored) return false;
      if (
        tile.improvement !== null &&
        tile.improvement !== "PORT" &&
        tile.improvement !== "SHIPYARD"
      )
        return false;
      const entry = iceAtV7(view, tile.at);
      return (
        entry !== undefined &&
        (entry.ownerId === view.viewer.id ||
          !publicAllied(view, view.viewer.id, entry.ownerId)) &&
        !view.units.some((other) => other.hp > 0 && same(other.at, tile.at))
      );
    })
    .map((tile) => tile.at);
}

/**
 * The frozen sea redesign (section 2.9): the exact result of an offered
 * `CRACK_ICE`: the ice on `at` breaks (one Crack breaks any ice since the
 * naval branch rebuilt, `pulp_wars-tzk6`, 7r137, which retired thick ice
 * and `broken`).
 */
export interface CrackIcePreviewV7 {
  readonly unitId: UnitId;
  readonly at: CoordV7;
}

/**
 * The frozen sea redesign (section 2.9): the preview of `CRACK_ICE` by the
 * viewer's unit `unitId` on `at`, or null unless that command is offered.
 */
export function previewCrackIceV7(
  view: PlayerViewV7,
  unitId: UnitId,
  at: CoordV7,
): CrackIcePreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "CRACK_ICE" &&
        command.unitId === unitId &&
        same(command.at, at),
    )
  )
    return null;
  const entry = iceAtV7(view, at);
  if (entry === undefined) return null;
  return { unitId, at: { x: at.x, y: at.y } };
}

/**
 * The naval branch (section 4.2): the exact result of a Board (an offered
 * `ATTACK` that boards since `pulp_wars-3u8d`, 7r131). The prize keeps its
 * ID, role, maximum HP, kills, and tile, belongs to the viewer afterwards,
 * and has `hpAfter` HP.
 */
export interface BoardPreviewV7 {
  readonly unitId: UnitId;
  readonly targetUnitId: UnitId;
  readonly fromPlayerId: PlayerId;
  readonly hpAfter: number;
}

/**
 * One tile, one meaning (`pulp_wars-3u8d`, 7r131): whether an `ATTACK` of
 * the viewer's unit `unitId` on `targetUnitId` would board that ship
 * (`publicBoardTargetsV7`, the reducer's own rule on the view). It does not
 * ask whether the attack is offered; `previewBoardV7` does.
 */
export function queryAttackBoardsV7(
  view: PlayerViewV7,
  unitId: UnitId,
  targetUnitId: UnitId,
): boolean {
  const unit = view.units.find((candidate) => candidate.id === unitId);
  return (
    unit !== undefined &&
    unit.form === "NAVAL" &&
    publicBoardTargetsV7(view, unit).some(
      (candidate) => candidate.id === targetUnitId,
    )
  );
}

/**
 * One tile, one meaning (`pulp_wars-3u8d`, 7r131): whether an `ATTACK` of
 * the viewer's unit `unitId` on `targetUnitId` would swallow it
 * (`attackSwallowsV7`, the reducer's own rule on the view). It does not ask
 * whether the attack is offered; `previewSwallowV7` does.
 */
export function queryAttackSwallowsV7(
  view: PlayerViewV7,
  unitId: UnitId,
  targetUnitId: UnitId,
): boolean {
  const unit = view.units.find((candidate) => candidate.id === unitId);
  const target = view.units.find((candidate) => candidate.id === targetUnitId);
  return (
    unit !== undefined &&
    target !== undefined &&
    unit.ownerId === view.viewer.id &&
    attackSwallowsV7(view, view.giants.swallowed, unit, target)
  );
}

/**
 * The naval branch (section 4.2): the preview of the Board of the viewer's
 * ship `unitId` on `targetUnitId`, or null unless its `ATTACK` on that ship
 * is offered and boards it (`publicBoardTargetsV7`, the reducer's own rule
 * on the view).
 */
export function previewBoardV7(
  view: PlayerViewV7,
  unitId: UnitId,
  targetUnitId: UnitId,
): BoardPreviewV7 | null {
  const target = view.units.find((candidate) => candidate.id === targetUnitId);
  if (
    target === undefined ||
    !queryAttackBoardsV7(view, unitId, targetUnitId) ||
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "ATTACK" &&
        command.unitId === unitId &&
        command.targetUnitId === targetUnitId,
    )
  )
    return null;
  return {
    unitId,
    targetUnitId,
    fromPlayerId: target.ownerId,
    // Themed naval branches (`pulp_wars-5ti.16`): the prize takes the
    // viewer's own role maximum.
    hpAfter: boardedPrizeHpV7(view.viewer.faction, target).hp,
  };
}

function unitMobilityV7(
  view: PlayerViewV7,
  unit: Pick<PublicUnitV7, "id" | "ownerId" | "role">,
): { readonly movementMode: MovementModeV7; readonly mountainBorn: boolean } {
  return {
    movementMode: unitMovementModeV7(view, unit),
    mountainBorn: unitIsMountainBornV7(view, unit),
  };
}

/**
 * The Dwarf revision section 5.1: whether `at` is a tunnel tile for a unit
 * with `mobility` (its movement mode and Mountain-born, resolved by the
 * caller: a unit's through its kind, a Gunner to assemble through the
 * seat) in the viewer's view (exact: every unit and mound on an explored
 * tile is visible, and the unit is the viewer's own).
 */
function publicTunnelTileV7(
  view: PlayerViewV7,
  mobility: {
    readonly movementMode: MovementModeV7;
    readonly mountainBorn: boolean;
  },
  at: CoordV7,
): boolean {
  const tile = tileAtView(view, at);
  return (
    tile?.explored === true &&
    tile.biome !== null &&
    tile.terrain !== "RIFT" &&
    tile.site === null &&
    // Map curiosities round 2 (section 28.2): never a gate.
    gateAtV7(view.curiosities, at) === null &&
    canEnterTerrainV7({
      terrain: tile.terrain,
      movementMode: mobility.movementMode,
      afloat: false,
      engineering: view.viewer.researchedTechs.includes("ENGINEERING"),
      navigation: false,
      mountainBorn: mobility.mountainBorn,
      ice: false,
      iceFolk: false,
    }) &&
    !publicTileOccupiedV7(view, at) &&
    !view.treasureChests.some((chest) => same(chest, at)) &&
    // Cooperative sharing (`pulp_wars-vfb0`, 7r150): the Move's rule.
    !publicAlliedTileClosed(view, view.viewer.id, tile)
  );
}

/**
 * The Dwarf revision section 5.1: every legal `TUNNEL` of an own ready Mole
 * (to a tile 2 or 3 tiles away since `pulp_wars-ev6q`, 7r129), one per
 * destination and rider tile plus the rider-less entry (the Beam
 * Down precedent), in `compareCommandsV7` order.
 */
function publicTunnelCommandsV7(
  view: PlayerViewV7,
  mole: PublicUnitV7,
): readonly CommandV7[] {
  const range = unitRoleMechanicsV7(view, mole).tunnelRange;
  // Themed naval branches (`pulp_wars-5ti.20`): with Sea Tunnels the steps
  // may pass under explored Shallow Water that is not ice, as the reducer.
  const seaTunnels = unitCapabilitiesV7(
    view,
    mole,
    view.viewer.researchedTechs,
  ).seaTunnels;
  const reach = tunnelReachV7(
    view.board,
    (at) => {
      const tile = tileAtView(view, at);
      return (
        tile?.explored === true &&
        seaTunnelPassableV7({
          seaTunnels,
          land: tile.biome !== null,
          terrain: tile.terrain,
          ice: isIceAtV7(view, at),
        })
      );
    },
    mole.at,
    range,
  );
  // The Mind Control revision section 5.3: a controlled Mole tunnels alone
  // (and a controlled unit never rides: its role rule drops RIDES_TUNNEL).
  const riders = view.units
    .filter(
      (rider) =>
        rider.id !== mole.id &&
        !isMindControlledV7(view, mole.id) &&
        rider.ownerId === mole.ownerId &&
        rider.hp > 0 &&
        rider.form === "LAND" &&
        unitRoleRuleV7(view, rider).abilities.includes("RIDES_TUNNEL") &&
        chebyshev(rider.at, mole.at) === 1 &&
        !rider.activation.moved &&
        !rider.activation.overrunActive &&
        !primaryUsedForQuery(rider) &&
        !view.surfacedThisTurn.includes(rider.id),
    )
    .sort((left, right) => left.id - right.id);
  const commands: CommandV7[] = [];
  for (const to of [...reach.values()].sort(
    (left, right) => left.y - right.y || left.x - right.x,
  )) {
    // `pulp_wars-ev6q` (7r129): a Tunnel goes 2 or 3 tiles; the tile next
    // door is only ever a Move (or an Attack).
    if (chebyshev(mole.at, to) < TUNNEL_MIN_RANGE_V7) continue;
    if (!publicTunnelTileV7(view, unitMobilityV7(view, mole), to)) continue;
    commands.push({ kind: "TUNNEL", unitId: mole.id, to, rider: null });
    for (const rider of riders)
      for (const tile of adjacentPublicTiles(view, to))
        if (publicTunnelTileV7(view, unitMobilityV7(view, rider), tile.at))
          commands.push({
            kind: "TUNNEL",
            unitId: mole.id,
            to,
            rider: { unitId: rider.id, to: tile.at },
          });
  }
  return commands;
}

/**
 * The Dwarf revision section 6.2 rows 6 to 8: the targets of an own ready
 * Gyrocopter: visible hostile units within `BOMB_RANGE_V7`, in unit-ID
 * order. `pulp_wars-0c5f` (7r149): a unit bombed already this turn is a
 * target again (the per-target limit kept a second Gyrocopter from
 * finishing it off).
 */
function publicBombTargetsV7(
  view: PlayerViewV7,
  gyro: PublicUnitV7,
): readonly PublicUnitV7[] {
  return view.units
    .filter(
      (target) =>
        target.hp > 0 &&
        target.id !== gyro.id &&
        publicHostile(view, gyro.ownerId, target.ownerId) &&
        chebyshev(target.at, gyro.at) <= BOMB_RANGE_V7,
    )
    .sort((left, right) => left.id - right.id);
}

/**
 * The Dwarf revision section 6.2 row 10: the landings of a bombing run on
 * the target standing on `from`, in (y, x) order: the Gyrocopter's own
 * tile (it flies over the target and back) and every tile a Move of it
 * could end on if it started from the target's tile, explored and without
 * a treasure chest (the Gyrocopter pass, `pulp_wars-w49.44`; measured from
 * the target since `pulp_wars-0c5f`, 7r149, from the Gyrocopter's start
 * before). The target's own tile is never a landing, even when the bomb
 * kills.
 */
function publicBombLandingsV7(
  view: PlayerViewV7,
  gyro: PublicUnitV7,
  from: CoordV7,
): readonly CoordV7[] {
  return [
    { x: gyro.at.x, y: gyro.at.y },
    ...reachablePlayerMovementPathsV7(view, { ...gyro, at: from })
      .map((path) => path.destination)
      .filter((at) => {
        const tile = tileAtView(view, at);
        return (
          !same(at, gyro.at) &&
          !same(at, from) &&
          tile?.explored === true &&
          !view.treasureChests.some((chest) => same(chest, at))
        );
      }),
  ].sort((left, right) => left.y - right.y || left.x - right.x);
}

/**
 * The Dwarf revision section 9.2: the legal Assemble tiles of an own ready
 * Engineer (Marksmanship, a home city of the viewer with a free slot, the
 * Coins), in (y, x) order; empty when any condition but the tile fails.
 */
function publicAssembleTilesV7(
  view: PlayerViewV7,
  engineer: PublicUnitV7,
): readonly CoordV7[] {
  const facts = publicAssembleFactsV7(view, engineer);
  if (facts === null || facts.unavailableReason !== null) return [];
  return facts.tiles;
}

/** The Dwarf revision section 9.2: the public facts of an Assemble. */
function publicAssembleFactsV7(
  view: PlayerViewV7,
  engineer: PublicUnitV7,
): {
  readonly cityId: CityId | null;
  readonly cost: number;
  readonly usedSlots: number;
  readonly capacity: number;
  readonly tiles: readonly CoordV7[];
  readonly unavailableReason:
    | "TECH_REQUIRED"
    | "NO_HOME"
    | "CITY_CAPACITY_FULL"
    | "INSUFFICIENT_COINS"
    | "INVALID_TILE"
    | null;
} | null {
  if (engineer.ownerId !== view.viewer.id) return null;
  const player = view.viewer;
  const home = view.cities.find(
    (city) => city.id === engineer.homeCityId && city.ownerId === player.id,
  );
  // The Gunner is not built yet: a role-level read of the viewer's seat.
  const gunner = seatRoleMechanicsV7(view, player.id, "MARKSMAN");
  const gunnerMobility = {
    movementMode: gunner.movementMode,
    mountainBorn: gunner.mountainBorn,
  };
  const tiles = adjacentPublicTiles(view, engineer.at)
    .filter((tile) => publicTunnelTileV7(view, gunnerMobility, tile.at))
    .map((tile) => tile.at)
    .sort((left, right) => left.y - right.y || left.x - right.x);
  const capacity =
    home === undefined
      ? 0
      : cityUnitCapacityForV7(
          home.level,
          player.researchedTechs,
          player.faction,
          cityBarracksV7(home),
        );
  const usedSlots =
    home === undefined
      ? 0
      : allOwnedUnitsV7(view, player.id)
          .filter((unit) => unit.homeCityId === home.id)
          .reduce((sum, unit) => sum + unitCapacitySlotsV7(view, unit), 0) +
        publicSwallowedSlotsV7(view, home.id);
  const forge =
    home !== undefined &&
    view.improvementValues.some((value) => {
      if (value.improvement !== "FORGE" || value.level <= 0) return false;
      const tile = tileAtView(view, value.at);
      return tile?.explored === true && tile.territoryCityId === home.id;
    });
  const cost = Math.max(1, ASSEMBLE_COST_V7 - (forge ? 1 : 0));
  const slots = gunner.capacitySlots;
  return {
    cityId: home?.id ?? null,
    cost,
    usedSlots,
    capacity,
    tiles,
    unavailableReason: !technologyCapabilitiesV7(
      player.researchedTechs,
      player.faction,
    ).assemble
      ? "TECH_REQUIRED"
      : home === undefined
        ? "NO_HOME"
        : usedSlots + slots > capacity
          ? "CITY_CAPACITY_FULL"
          : player.coins < cost
            ? "INSUFFICIENT_COINS"
            : tiles.length === 0
              ? "INVALID_TILE"
              : null,
  };
}

/** The Dwarf revision (section 14): the preview of an offered Tunnel. */
export interface TunnelPreviewV7 {
  readonly unitId: UnitId;
  readonly to: CoordV7;
  readonly riderUnitId: UnitId | null;
  readonly riderTo: CoordV7 | null;
  /** The viewer's eruption (2, or 3 with Blasting Charges). */
  readonly eruptionDamage: number;
  /**
   * The eruption is a forecast on the current board: the targets may move
   * before the Mole surfaces at its owner's next Start Turn.
   */
  readonly projected: true;
  /** The visible hostile ground units around `to`, in (y, x, id) order. */
  readonly eruptionTargets: readonly CombatSplashEntryV7[];
  /** The explored tiles whose Field Defense the surfacing undermines. */
  readonly undermines: readonly CoordV7[];
}

/**
 * The Dwarf revision (section 14): null unless that `TUNNEL` is offered;
 * the eruption as if it happened on the current board (`projected`).
 */
export function previewTunnelV7(
  view: PlayerViewV7,
  command: Extract<CommandV7, { kind: "TUNNEL" }>,
): TunnelPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (candidate) =>
        candidate.kind === "TUNNEL" && sameTunnelV7(candidate, command),
    )
  )
    return null;
  // The Mind Control revision section 5.2: the eruption damage is the
  // Mole's unit-level unlock.
  const mole = view.units.find((unit) => unit.id === command.unitId);
  if (mole === undefined) return null;
  const eruptionDamage = unitCapabilitiesV7(
    view,
    mole,
    view.viewer.researchedTechs,
  ).eruptionDamage;
  const undermines: CoordV7[] = [];
  for (let y = command.to.y - 1; y <= command.to.y + 1; y += 1)
    for (let x = command.to.x - 1; x <= command.to.x + 1; x += 1) {
      const tile = tileAtView(view, { x, y });
      if (tile?.explored === true && tile.fieldDefense)
        undermines.push({ x, y });
    }
  return {
    unitId: command.unitId,
    to: command.to,
    riderUnitId: command.rider?.unitId ?? null,
    riderTo: command.rider?.to ?? null,
    eruptionDamage,
    projected: true,
    eruptionTargets: eruptionResultsV7(
      view,
      view.viewer.id,
      command.to,
      eruptionDamage,
      view.units,
      (unitId) => shieldOfV7(view.shields, unitId),
      (unitId) => publicBloodDebtV7(view, view.viewer.id, unitId)?.bonus ?? 0,
    ),
    undermines,
  };
}

function sameTunnelV7(
  left: Extract<CommandV7, { kind: "TUNNEL" }>,
  right: Extract<CommandV7, { kind: "TUNNEL" }>,
): boolean {
  return (
    left.unitId === right.unitId &&
    same(left.to, right.to) &&
    (left.rider === null
      ? right.rider === null
      : right.rider !== null &&
        left.rider.unitId === right.rider.unitId &&
        same(left.rider.to, right.rider.to))
  );
}

/** The Dwarf revision (section 14): the preview of an offered bombing run. */
export interface BombRunPreviewV7 {
  readonly unitId: UnitId;
  readonly targetUnitId: UnitId;
  readonly to: CoordV7;
  /** HP damage of the bomb (exact: fixed damage on a visible target). */
  readonly damage: number;
  /** What the target's Shield absorbs. */
  readonly shieldDamage: number;
  readonly kills: boolean;
  /**
   * The Ledger (`pulp_wars-v0uy`, 7r155): the target owes the viewer a blood
   * debt: `bonus` is in `damage`, and the viewer collects `coins` if it
   * dies. Absent otherwise.
   */
  readonly bloodDebt?: BloodDebtTermsV7;
  /** The death blasts of a killed exploding target (the Gyrocopter beside). */
  readonly blast: readonly ExplosionPreviewV7[];
  /**
   * An estimate of the damage the visible enemies could deal the Gyrocopter
   * at `to` on their next turn: the sum, over every visible hostile unit
   * whose threatened tiles (`queryThreatenedTilesV7`) include `to`, of one
   * full-strength hit on it (a Gyrocopter enemy: its public bomb), capped
   * at the Gyrocopter's HP.
   */
  readonly landingThreat: number;
}

/** The Dwarf revision (section 14): null unless that `BOMB_RUN` is offered. */
/**
 * Map curiosities round 3 (section 4.1 row 4): the units a zap from the
 * Tower under `unit` may hit: visible units hostile to the viewer within 2
 * of it, a submerged Submarine only next to it, in unit-ID order.
 */
function publicZapTargetsV7(
  view: PlayerViewV7,
  unit: PublicUnitV7,
): readonly PublicUnitV7[] {
  return view.units
    .filter(
      (target) =>
        target.hp > 0 &&
        publicHostile(view, view.viewer.id, target.ownerId) &&
        publicExploredV7(view, target.at) &&
        zapReachesV7(unit.at, target.at, unitIsSubmergedV7(view, target)),
    )
    .sort((left, right) => left.id - right.id);
}

/** Whether the viewer has explored `at`. */
function publicExploredV7(view: PlayerViewV7, at: CoordV7): boolean {
  return publicKnownTileV7(view, at) !== undefined;
}

/** The tile on `at` when the viewer has explored it. */
function publicKnownTileV7(
  view: PlayerViewV7,
  at: CoordV7,
): Extract<PlayerTileViewV7, { readonly explored: true }> | undefined {
  if (at.x < 0 || at.y < 0 || at.x >= view.board.width) return undefined;
  const tile = view.board.tiles[at.y * view.board.width + at.x];
  return tile?.explored === true ? tile : undefined;
}

/** Map curiosities round 3 (section 10.4): one target of a zap. */
export interface ZapTargetPreviewV7 {
  readonly targetUnitId: UnitId;
  /** HP damage of the first hit; `shieldDamage` is what its Shield absorbs. */
  readonly damage: number;
  readonly shieldDamage: number;
  readonly hpAfter: number;
  readonly kills: boolean;
  /**
   * The chain lightning (`pulp_wars-737.22`): the raw damage of the jumps
   * (8, 4, 2, 1; each jump is a random draw, so no exact numbers), the
   * visible units the first jump may hit (every unit next to the target, of
   * any owner, the zapper included; unit-ID order), and whether a jump may
   * reach a unit of the viewer's side (its own or an ally's, the zapper
   * included) through the visible units.
   */
  readonly chain: {
    readonly damages: readonly number[];
    readonly next: readonly UnitId[];
    readonly mayHitOwn: boolean;
  };
}

/** Map curiosities round 3 (section 10.4): every legal zap of a unit. */
export interface ZapPreviewV7 {
  readonly unitId: UnitId;
  /** The Tower the unit stands on. */
  readonly tower: CoordV7;
  /** In target-ID order. */
  readonly targets: readonly ZapTargetPreviewV7[];
  /**
   * Always true: every modifier the first hit reads is public. The chain's
   * jumps are random and are not previewed as numbers.
   */
  readonly exact: true;
}

/**
 * Map curiosities round 3 (section 10.4): for a unit that may zap now,
 * every legal target with its first hit's damage, Shield damage, HP after,
 * and whether it dies (exact), and its chain lightning: the jumps' damage,
 * the units the first jump may hit, and whether the viewer's side may be
 * hit (`pulp_wars-737.22`); null when the unit may not zap.
 */
export function previewZapV7(
  view: PlayerViewV7,
  unitId: UnitId,
): ZapPreviewV7 | null {
  const unit = view.units.find((candidate) => candidate.id === unitId);
  if (unit === undefined) return null;
  const visible = view.units.filter((candidate) => candidate.hp > 0);
  const ownSide = (ownerId: PlayerId): boolean =>
    ownerId === view.viewer.id || publicAllied(view, ownerId, view.viewer.id);
  const targets = queryPlayerCommandsV7(view).flatMap((command) => {
    if (command.kind !== "ZAP" || command.unitId !== unitId) return [];
    const target = view.units.find(
      (candidate) => candidate.id === command.targetUnitId,
    );
    if (target === undefined) return [];
    const hit = zapHitV7(
      view,
      publicWitchesV7(view),
      unit.at,
      target,
      shieldOfV7(view.shields, target.id),
    );
    const reach = zapChainChancesV7(visible, target);
    return [
      {
        targetUnitId: target.id,
        damage: hit.damage,
        shieldDamage: hit.shieldDamage,
        hpAfter: hit.hpAfter,
        kills: hit.dies,
        chain: {
          damages: TESLA_CHAIN_DAMAGES_V7,
          next: zapChainNeighboursV7(
            visible,
            target.at,
            new Set([target.id]),
          ).map((candidate) => candidate.id),
          mayHitOwn: visible.some(
            (candidate) =>
              reach.has(candidate.id) && ownSide(candidate.ownerId),
          ),
        },
      },
    ];
  });
  if (targets.length === 0) return null;
  return { unitId, tower: unit.at, targets, exact: true };
}

/**
 * The chain lightning (`pulp_wars-737.22`): one unit a zap's jumps may hit,
 * with each jump's chance of hitting it and the hit it would take then.
 */
export interface ZapChainOddsV7 {
  readonly unitId: UnitId;
  readonly ownerId: PlayerId;
  /** Jumps 1 to 4 (index 0 to 3); `chance` 0 when that jump cannot hit it. */
  readonly jumps: readonly {
    readonly chance: number;
    readonly damage: number;
    readonly shieldDamage: number;
    readonly kills: boolean;
  }[];
}

/**
 * The chain lightning (`pulp_wars-737.22`): for the zap of `unitId` on
 * `targetUnitId` (a target `previewZapV7` offers), every visible unit its
 * jumps may hit, with the chance of each jump hitting it (every neighbour
 * of a jump equally likely, exact over every path through the visible
 * units) and that jump's hit on it; in unit-ID order. Empty when the zap is
 * not offered. Units hidden from the viewer are not counted, so these are
 * the viewer's odds, not the match's.
 */
export function previewZapChainOddsV7(
  view: PlayerViewV7,
  unitId: UnitId,
  targetUnitId: UnitId,
): readonly ZapChainOddsV7[] {
  const offered = queryPlayerCommandsV7(view).some(
    (command) =>
      command.kind === "ZAP" &&
      command.unitId === unitId &&
      command.targetUnitId === targetUnitId,
  );
  const target = view.units.find((candidate) => candidate.id === targetUnitId);
  if (!offered || target === undefined) return [];
  const visible = view.units.filter((candidate) => candidate.hp > 0);
  const witches = publicWitchesV7(view);
  const chances = zapChainChancesV7(visible, target);
  return visible
    .filter((candidate) => chances.has(candidate.id))
    .sort((left, right) => left.id - right.id)
    .map((candidate) => ({
      unitId: candidate.id,
      ownerId: candidate.ownerId,
      jumps: TESLA_CHAIN_DAMAGES_V7.map((damage, index) => {
        // A jump comes from next to the unit, so the Blizzard never halves
        // it; the tile it came from only matters for that.
        const hit = zapHitV7(
          view,
          witches,
          candidate.at,
          candidate,
          shieldOfV7(view.shields, candidate.id),
          damage,
        );
        return {
          chance: chances.get(candidate.id)?.[index] ?? 0,
          damage: hit.damage,
          shieldDamage: hit.shieldDamage,
          kills: hit.dies,
        };
      }),
    }));
}

/** Map curiosities round 3 (section 10.4): the Moon Gun under a unit. */
export interface MoonGunPreviewV7 {
  readonly unitId: UnitId;
  /** The Gun the unit stands on. */
  readonly gun: CoordV7;
  /** Whether the Gun may fire in the viewer's turn (it has not fired). */
  readonly loaded: boolean;
  /** Every legal landing tile, in (y, x) order (empty when it may not fire). */
  readonly targets: readonly CoordV7[];
}

/**
 * Map curiosities round 3 (section 10.4): for the viewer's unit standing on
 * a Moon Gun, whether the Gun is loaded and every tile it may be fired to
 * now (exactly the offered `FIRE_MOON_GUN` commands); null when the unit is
 * not the viewer's or not on a Gun.
 */
export function previewMoonGunV7(
  view: PlayerViewV7,
  unitId: UnitId,
): MoonGunPreviewV7 | null {
  const unit = view.units.find((candidate) => candidate.id === unitId);
  if (unit === undefined || unit.ownerId !== view.viewer.id) return null;
  const gun = moonGunAtV7(view.curiosities, unit.at);
  if (gun === null || unit.form !== "LAND") return null;
  return {
    unitId,
    gun: gun.at,
    loaded: moonGunLoadedV7(gun, view.round, view.viewer.id),
    targets: queryPlayerCommandsV7(view).flatMap((command) =>
      command.kind === "FIRE_MOON_GUN" && command.unitId === unitId
        ? [command.at]
        : [],
    ),
  };
}

/**
 * Map curiosities round 3 (sections 5.1 and 11): the tiles the Moon Gun on
 * `gunAt` could fire the viewer's unit `unitId` to once it stands there
 * (rows 5 to 8 of section 5.1, as the board stands; whether the Gun is
 * loaded and the unit may act are not asked, and nor are the tiles it
 * could walk to once there, which it cannot, having moved), in (y, x)
 * order. Empty when
 * there is no explored Gun on `gunAt` or the unit is not the viewer's land
 * unit. The Normal AI's Moon Gun errand reads it.
 */
export function queryMoonGunLandingsV7(
  view: PlayerViewV7,
  unitId: UnitId,
  gunAt: CoordV7,
): readonly CoordV7[] {
  const unit = view.units.find((candidate) => candidate.id === unitId);
  if (
    unit === undefined ||
    unit.ownerId !== view.viewer.id ||
    unit.form !== "LAND" ||
    moonGunAtV7(view.curiosities, gunAt) === null
  )
    return [];
  return moonGunTargetsV7(
    view,
    unit,
    view.viewer.researchedTechs,
    gunAt,
    (tile) => publicKnownTileV7(view, tile),
    () => false,
  ).filter((tile) => !same(tile, unit.at));
}

/**
 * Map curiosities round 3 (section 10.4): what an offered `MOVE` of the
 * viewer's unit does at a round-3 curiosity it ends on: `STAKE` when it
 * would stake the Gold Claim there (not played out, not the viewer's or an
 * ally's), `FIND` when it would find the unfound Lost Expedition there;
 * null otherwise. A Move ends in land form on these land tiles.
 */
export function queryCuriosityMoveEffectV7(
  view: PlayerViewV7,
  command: Extract<CommandV7, { readonly kind: "MOVE" }>,
): "STAKE" | "FIND" | null {
  const end = command.path.at(-1);
  if (end === undefined || view.curiosities.length === 0) return null;
  const unit = view.units.find((candidate) => candidate.id === command.unitId);
  if (unit === undefined || unit.ownerId !== view.viewer.id) return null;
  if (same(end, unit.at)) return null;
  const curiosity = view.curiosities.find((entry) => same(entry.at, end));
  if (curiosity?.kind === "GOLD_CLAIM")
    return curiosity.left > 0 &&
      curiosity.ownerId !== view.viewer.id &&
      (curiosity.ownerId === null ||
        publicHostile(view, view.viewer.id, curiosity.ownerId))
      ? "STAKE"
      : null;
  if (curiosity?.kind === "LOST_EXPEDITION")
    return curiosity.foundBy === null ? "FIND" : null;
  return null;
}

export function previewBombRunV7(
  view: PlayerViewV7,
  command: Extract<CommandV7, { kind: "BOMB_RUN" }>,
): BombRunPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (candidate) =>
        candidate.kind === "BOMB_RUN" &&
        candidate.unitId === command.unitId &&
        candidate.targetUnitId === command.targetUnitId &&
        same(candidate.to, command.to),
    )
  )
    return null;
  const gyro = view.units.find((unit) => unit.id === command.unitId);
  const target = view.units.find((unit) => unit.id === command.targetUnitId);
  if (gyro === undefined || target === undefined) return null;
  // The Mind Control revision section 5.2: the Gyrocopter's unit-level
  // unlock.
  const bombDamage = unitCapabilitiesV7(
    view,
    gyro,
    view.viewer.researchedTechs,
  ).bombDamage;
  // The Ledger (`pulp_wars-v0uy`): the bonus against a debtor.
  const debt = publicBloodDebtV7(view, gyro.ownerId, target.id);
  const hit = absorbHitV7(
    shieldOfV7(view.shields, target.id),
    target.hp,
    armouredDamageV7(view, target, bombDamage + (debt?.bonus ?? 0)),
  );
  const kills = hit.hpDamage >= target.hp;
  let blast: readonly ExplosionPreviewV7[] = [];
  if (kills && isExplodingUnitV7(view, target)) {
    const sim = createPublicChainSimulationV7(view);
    const units = view.units
      .filter((unit) => unit.id !== target.id)
      .map((unit) =>
        unit.id === gyro.id
          ? { ...sim.blastUnit(unit), at: command.to }
          : sim.blastUnit(unit),
      );
    const rising = sim.rise(sim.blastUnit(target));
    if (rising !== null) units.push(rising);
    blast = sim.run(
      sim.collapse(units),
      [{ unit: { ...sim.blastUnit(target), hp: 0 }, cause: "DEATH" }],
      false,
      [],
      new Map([[target.id, hit.shieldDamage]]),
    ).explosions;
  }
  return {
    unitId: gyro.id,
    targetUnitId: target.id,
    to: command.to,
    damage: hit.hpDamage,
    shieldDamage: hit.shieldDamage,
    kills,
    ...(debt === null ? {} : { bloodDebt: debt }),
    blast,
    landingThreat: publicLandingThreatV7(view, gyro, command.to),
  };
}

/**
 * The Gyrocopter pass (`pulp_wars-w49.44`): the threatened tiles of each
 * unit of a view, kept while the view lives, because a run now offers
 * every tile of the Gyrocopter's Move as a landing and each is previewed.
 */
const LANDING_THREAT_CACHE = new WeakMap<
  PlayerViewV7,
  Map<UnitId, ReadonlySet<string>>
>();

function threatenedTileKeysV7(
  view: PlayerViewV7,
  unitId: UnitId,
): ReadonlySet<string> {
  let byUnit = LANDING_THREAT_CACHE.get(view);
  if (byUnit === undefined) {
    byUnit = new Map();
    LANDING_THREAT_CACHE.set(view, byUnit);
  }
  let keys = byUnit.get(unitId);
  if (keys === undefined) {
    keys = new Set(
      queryThreatenedTilesV7(view, unitId).map((tile) => `${tile.x},${tile.y}`),
    );
    byUnit.set(unitId, keys);
  }
  return keys;
}

/** See {@link BombRunPreviewV7.landingThreat}. */
function publicLandingThreatV7(
  view: PlayerViewV7,
  gyro: PublicUnitV7,
  at: CoordV7,
): number {
  const gyroRule = unitRoleRuleV7(view, gyro);
  const atKey = `${at.x},${at.y}`;
  let total = 0;
  for (const enemy of view.units) {
    if (
      enemy.hp <= 0 ||
      enemy.form === "EGG" ||
      !publicHostile(view, gyro.ownerId, enemy.ownerId) ||
      !threatenedTileKeysV7(view, enemy.id).has(atKey)
    )
      continue;
    const rule = unitRoleRuleV7(view, enemy);
    if (rule.abilities.includes("BOMB_RUN")) {
      const stats = view.unitStats.find((entry) => entry.unitId === enemy.id);
      total += stats?.dwarf?.bombDamage ?? 0;
      continue;
    }
    if (!rule.abilities.includes("ATTACK") || rule.attack2 <= 0) continue;
    const attack = BigInt(rule.attack2) * BigInt(enemy.hp);
    const attackDenominator = 2n * BigInt(enemy.maxHp);
    const defense = BigInt(gyroRule.defense2) * BigInt(gyro.hp);
    const defenseDenominator = 2n * BigInt(gyro.maxHp);
    const attackOnCommon = attack * defenseDenominator;
    const totalForce = attackOnCommon + defense * attackDenominator;
    if (totalForce <= 0n) continue;
    total += roundHalfUpPublic(
      attackOnCommon * BigInt(rule.attack2) * 9n,
      totalForce * 4n,
    );
  }
  return Math.min(total, gyro.hp);
}

/** The Dwarf revision (section 14): the preview of an Engineer's Assemble. */
export interface AssemblePreviewV7 {
  readonly unitId: UnitId;
  readonly cost: number;
  readonly cityId: CityId;
  readonly usedSlots: number;
  readonly capacity: number;
  /** The offered tiles in (y, x) order. */
  readonly tiles: readonly CoordV7[];
}

/** The Dwarf revision (section 14): null unless `ASSEMBLE` is offered. */
export function previewAssembleV7(
  view: PlayerViewV7,
  unitId: UnitId,
): AssemblePreviewV7 | null {
  const tiles = queryPlayerCommandsV7(view).flatMap((command) =>
    command.kind === "ASSEMBLE" && command.unitId === unitId
      ? [command.to]
      : [],
  );
  const engineer = view.units.find((unit) => unit.id === unitId);
  if (tiles.length === 0 || engineer === undefined) return null;
  const facts = publicAssembleFactsV7(view, engineer);
  if (facts === null || facts.cityId === null) return null;
  return {
    unitId,
    cost: facts.cost,
    cityId: facts.cityId,
    usedSlots: facts.usedSlots,
    capacity: facts.capacity,
    tiles,
  };
}

/**
 * The Dwarf revision (section 16.1): why an own Engineer cannot Assemble
 * now (for the UI's disabled reason), or null when it can; null for any
 * other unit.
 */
export function queryAssembleUnavailableReasonV7(
  view: PlayerViewV7,
  unitId: UnitId,
):
  | "TECH_REQUIRED"
  | "NO_HOME"
  | "CITY_CAPACITY_FULL"
  | "INSUFFICIENT_COINS"
  | "INVALID_TILE"
  | null {
  const engineer = view.units.find((unit) => unit.id === unitId);
  if (
    engineer === undefined ||
    !unitRoleRuleV7(view, engineer).abilities.includes("ASSEMBLE")
  )
    return null;
  return publicAssembleFactsV7(view, engineer)?.unavailableReason ?? null;
}

// ------------------------------------------- Dwarf crowd control ---

/**
 * Dwarf crowd control (`pulp_wars-w49.33`; `pulp_wars-befg`): the units an
 * own Whirligig's attack (a Whirl) hits, in (y, x, id) order: every unit in
 * the view within 1 of it, own, allied, and hostile (exactly the reducer's
 * targets: every tile next to an own unit is explored, so each hostile
 * unit there is visible to the Whirligig's owner).
 */
function publicWhirlTargetsV7(
  view: PlayerViewV7,
  whirligig: PublicUnitV7,
): readonly PublicUnitV7[] {
  return view.units
    .filter(
      (unit) =>
        unit.hp > 0 &&
        unit.id !== whirligig.id &&
        chebyshev(unit.at, whirligig.at) <= 1,
    )
    .sort(
      (left, right) =>
        left.at.y - right.at.y || left.at.x - right.at.x || left.id - right.id,
    );
}

/** One unit a Whirl hits (`pulp_wars-befg`). */
export interface WhirlHitV7 extends CombatSplashEntryV7 {
  /** The unit is the viewer's own or an ally's (friendly fire). */
  readonly friendly: boolean;
}

/** Dwarf crowd control: the preview of a Whirligig's attack (a Whirl). */
export interface WhirlPreviewV7 {
  readonly unitId: UnitId;
  readonly at: CoordV7;
  /**
   * Every unit hit in (y, x, id) order, friend and foe, with the ordinary
   * attack's damage on it (`damage` is HP damage, `shieldDamage` what its
   * Shield absorbs).
   */
  readonly targets: readonly WhirlHitV7[];
  /** The hostile units it kills (the Whirligig's kills). */
  readonly kills: number;
  /** The own and allied units it hits, and those it kills. */
  readonly friendlyHits: number;
  readonly friendlyKills: number;
  /**
   * False only when the public combat preview of a target is not exact (a
   * hidden Witch's Blizzard may change its cover), as for an `ATTACK`.
   */
  readonly exact: boolean;
}

/**
 * Dwarf crowd control (`pulp_wars-befg`): null unless `unitId` is an own
 * Whirligig with an `ATTACK` offered; otherwise every unit its attack
 * hits (whichever enemy next to it is the target), each from the public
 * combat preview, so the preview equals the resolution (nothing strikes
 * back).
 */
export function previewWhirlV7(
  view: PlayerViewV7,
  unitId: UnitId,
): WhirlPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "ATTACK" && command.unitId === unitId,
    )
  )
    return null;
  return whirlAttackPreviewV7(view, unitId);
}

/**
 * `pulp_wars-befg`: {@link previewWhirlV7} for a caller that already holds
 * an offered `ATTACK` of `unitId` (the board's attack targets, the Normal
 * AI's scoring), without listing the commands again: null unless `unitId`
 * is an own land-form Whirligig.
 */
export function whirlAttackPreviewV7(
  view: PlayerViewV7,
  unitId: UnitId,
): WhirlPreviewV7 | null {
  const whirligig = view.units.find(
    (unit) => unit.id === unitId && unit.ownerId === view.viewer.id,
  );
  if (whirligig === undefined || !attackIsWhirlV7(view, whirligig)) return null;
  let exact = true;
  const targets: WhirlHitV7[] = [];
  for (const target of publicWhirlTargetsV7(view, whirligig)) {
    const friendly = !publicHostile(view, whirligig.ownerId, target.ownerId);
    const hit = publicCombatPreview(view, whirligig.id, target.id, {
      ignoreShatter: true,
      whirlHit: true,
    });
    if (hit === null) {
      exact = false;
      continue;
    }
    if (hit.hiddenBlizzardPossible) exact = false;
    targets.push({
      unitId: target.id,
      at: { x: target.at.x, y: target.at.y },
      damage: hit.damageToDefender,
      dies: hit.damageToDefender >= target.hp,
      shieldDamage: hit.defenderShieldDamage,
      friendly,
    });
  }
  return {
    unitId,
    at: { x: whirligig.at.x, y: whirligig.at.y },
    targets,
    kills: targets.filter((entry) => entry.dies && !entry.friendly).length,
    friendlyHits: targets.filter((entry) => entry.friendly).length,
    friendlyKills: targets.filter((entry) => entry.dies && entry.friendly)
      .length,
    exact,
  };
}

/**
 * Dwarf crowd control: the legal Barricade tiles of an own ready Engineer
 * in (y, x) order (empty below the Coins or at the cap). Every tile around
 * an own unit is explored, and every unit, mound, and Barricade on an
 * explored tile is in the view, so the tiles are the reducer's.
 */
function publicBarricadeTilesV7(
  view: PlayerViewV7,
  engineer: PublicUnitV7,
): readonly CoordV7[] {
  if (
    engineer.ownerId !== view.viewer.id ||
    engineer.form !== "LAND" ||
    barricadeCapReachedV7(view, view.viewer.id) ||
    view.viewer.coins < BARRICADE_COST_V7
  )
    return [];
  return adjacentPublicTiles(view, engineer.at)
    .filter((tile) =>
      barricadeTileFactsLegalV7(
        {
          explored: tile.explored,
          land: tile.explored && tile.biome !== null,
          rift: tile.explored && tile.terrain === "RIFT",
          site: tile.explored && tile.site !== null,
          occupied: publicTileOccupiedV7(view, tile.at),
          chest: view.treasureChests.some((chest) => same(chest, tile.at)),
          curiosity: view.curiosities.some((entry) => same(entry.at, tile.at)),
        },
        chebyshev(engineer.at, tile.at),
      ),
    )
    .map((tile) => tile.at)
    .sort((left, right) => left.y - right.y || left.x - right.x);
}

/** Dwarf crowd control: the preview of an Engineer's Barricade. */
export interface BuildBarricadePreviewV7 {
  readonly unitId: UnitId;
  readonly cost: number;
  readonly hp: number;
  /** The viewer's standing Barricades and the cap. */
  readonly standing: number;
  readonly cap: number;
  /** The offered tiles in (y, x) order. */
  readonly tiles: readonly CoordV7[];
}

/** Dwarf crowd control: null unless `BUILD_BARRICADE` is offered. */
export function previewBuildBarricadeV7(
  view: PlayerViewV7,
  unitId: UnitId,
): BuildBarricadePreviewV7 | null {
  const tiles = queryPlayerCommandsV7(view).flatMap((command) =>
    command.kind === "BUILD_BARRICADE" && command.unitId === unitId
      ? [command.to]
      : [],
  );
  if (tiles.length === 0) return null;
  return {
    unitId,
    cost: BARRICADE_COST_V7,
    hp: BARRICADE_HP_V7,
    standing: standingBarricadesV7(view, view.viewer.id),
    cap: BARRICADE_CAP_V7,
    tiles,
  };
}

/**
 * Dwarf crowd control: why an own Engineer cannot build a Barricade now
 * (for the UI's disabled reason), or null when it can; null for any other
 * unit.
 */
export function queryBarricadeUnavailableReasonV7(
  view: PlayerViewV7,
  unitId: UnitId,
):
  | "ALREADY_ACTED"
  | "EMBARKED"
  | "CAP"
  | "INSUFFICIENT_COINS"
  | "INVALID_TILE"
  | null {
  const engineer = view.units.find((unit) => unit.id === unitId);
  if (
    engineer === undefined ||
    engineer.ownerId !== view.viewer.id ||
    !unitRoleRuleV7(view, engineer).abilities.includes("BARRICADE")
  )
    return null;
  if (
    engineer.activation.overrunActive ||
    primaryUsedForQuery(engineer) ||
    primaryActionBlockedAfterMoveV7(view, engineer)
  )
    return "ALREADY_ACTED";
  if (engineer.form !== "LAND") return "EMBARKED";
  if (barricadeCapReachedV7(view, view.viewer.id)) return "CAP";
  if (view.viewer.coins < BARRICADE_COST_V7) return "INSUFFICIENT_COINS";
  return publicBarricadeTilesV7(view, engineer).length === 0
    ? "INVALID_TILE"
    : null;
}

/** Dwarf crowd control: the preview of an attack on a Barricade. */
export interface AttackBarricadePreviewV7 {
  readonly unitId: UnitId;
  readonly at: CoordV7;
  readonly ownerId: PlayerId;
  readonly damage: number;
  readonly hpAfter: number;
  readonly destroys: boolean;
}

/**
 * Dwarf crowd control: null unless that `ATTACK_BARRICADE` is offered; the
 * exact damage (the attacker's public HP and role Attack, the Barricade's
 * public HP).
 */
export function previewAttackBarricadeV7(
  view: PlayerViewV7,
  command: Extract<CommandV7, { kind: "ATTACK_BARRICADE" }>,
): AttackBarricadePreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (candidate) =>
        candidate.kind === "ATTACK_BARRICADE" &&
        candidate.unitId === command.unitId &&
        same(candidate.at, command.at),
    )
  )
    return null;
  const attacker = view.units.find((unit) => unit.id === command.unitId);
  const barricade = barricadeAtV7(view, command.at);
  if (attacker === undefined || barricade === undefined) return null;
  const damage = barricadeDamageV7({
    attack2: unitRoleRuleV7(view, attacker).attack2,
    attackerHp: attacker.hp,
    attackerMaxHp: attacker.maxHp,
    unflinching:
      attacker.form === "LAND" &&
      unitRoleMechanicsV7(view, attacker).unflinchingAttack,
    barricadeHp: barricade.hp,
  });
  return {
    unitId: attacker.id,
    at: { x: barricade.at.x, y: barricade.at.y },
    ownerId: barricade.ownerId,
    damage,
    hpAfter: barricade.hp - damage,
    destroys: damage >= barricade.hp,
  };
}

// ------------------------------------------------- The Candy revision ---

/**
 * One Re-bake a Confectioner may make now (section 6.4, as the Candy
 * redesign, docs/product/RULESET_7_CANDY_REDESIGN.md section 8.1, changed
 * it): the Crumbs it scoops on `from` and the tile `at` next to it where
 * the copy appears.
 */
export interface RebakeOptionV7 {
  readonly from: CoordV7;
  readonly at: CoordV7;
  readonly role: UnitRoleIdV7;
  readonly cost: number;
  readonly hp: number;
}

/**
 * The Candy redesign (section 8.1, absorbing the "why not" query of
 * `pulp_wars-jdb.9`): the first reason the viewer's Confectioner cannot
 * Re-bake now, in the order of the legality table: Crashed, its action
 * spent (or a sluggish Move), embarked, no home city, no own Crumbs within
 * 2, no free tile next to it for any of them, the home city one over its
 * capacity already, or the Coins. `NOT_YOUR_TURN` when no command is
 * offered at all (another seat's turn, a pending reward, the match over).
 */
export type RebakeBlockerV7 =
  | "NOT_YOUR_TURN"
  | "CRASHED"
  | "ACTED"
  | "EMBARKED"
  | "NO_HOME"
  | "NO_CRUMBS"
  | "TILE"
  | "CITY_CAPACITY_FULL"
  | "INSUFFICIENT_COINS";

/**
 * The Candy revision (docs/product/RULESET_7_CANDY.md section 6.4, rows 6 to
 * 10), as the Candy redesign (section 8.1) changed them: the public facts
 * of a Re-bake by the viewer's ready Confectioner: its home city with its
 * slots, every legal (Crumbs, placement) pair in (from, at) (y, x) order,
 * and the first row that failed when there is none. Null without a home
 * city the viewer owns. Own Crumbs lie on explored tiles, every tile around
 * an own unit is explored, and units, mounds, Barricades, chests, and
 * curiosities on explored tiles are in the view, so the facts equal the
 * reducer's.
 */
function publicRebakeFactsV7(
  view: PlayerViewV7,
  confectioner: PublicUnitV7,
): {
  readonly cityId: CityId;
  readonly usedSlots: number;
  readonly capacity: number;
  readonly options: readonly RebakeOptionV7[];
  readonly blocker: RebakeBlockerV7 | null;
} | null {
  const player = view.viewer;
  if (confectioner.ownerId !== player.id) return null;
  const home = view.cities.find(
    (city) => city.id === confectioner.homeCityId && city.ownerId === player.id,
  );
  if (home === undefined) return null;
  const capacity = cityUnitCapacityForV7(
    home.level,
    player.researchedTechs,
    player.faction,
    cityBarracksV7(home),
  );
  const usedSlots =
    allOwnedUnitsV7(view, player.id)
      .filter((unit) => unit.homeCityId === home.id)
      .reduce((sum, unit) => sum + unitCapacitySlotsV7(view, unit), 0) +
    publicSwallowedSlotsV7(view, home.id);
  const sources = rebakeSourcesV7(view.crumbs, player.id, confectioner.at);
  const options: RebakeOptionV7[] = [];
  let anyTile = false;
  let anyRoom = false;
  for (const crumbs of sources) {
    const cost = rebakePriceV7(crumbs.role);
    if (cost === null) continue;
    // The unit is not built yet: a role-level read of the viewer's seat.
    const mechanics = seatRoleMechanicsV7(view, player.id, crumbs.role);
    for (const at of rebakePlacementCandidatesV7(view.board, confectioner.at)) {
      const tile = tileAtView(view, at);
      if (
        tile?.explored !== true ||
        publicTileOccupiedV7(view, at) ||
        view.treasureChests.some((chest) => same(chest, at)) ||
        view.curiosities.some((curiosity) => same(curiosity.at, at)) ||
        !canEnterTerrainV7({
          terrain: tile.terrain,
          movementMode: mechanics.movementMode,
          afloat: false,
          engineering: player.researchedTechs.includes("ENGINEERING"),
          navigation: player.researchedTechs.includes("NAVIGATION"),
          mountainBorn: mechanics.mountainBorn,
          ice: false,
          iceFolk: false,
        }) ||
        // Cooperative sharing (`pulp_wars-vfb0`, 7r150): the Move's rule.
        publicAlliedTileClosed(view, player.id, tile)
      )
        continue;
      anyTile = true;
      if (
        usedSlots + mechanics.capacitySlots >
        capacity + REBAKE_OVER_CAPACITY_V7
      )
        continue;
      anyRoom = true;
      if (player.coins < cost) continue;
      options.push({
        from: { x: crumbs.at.x, y: crumbs.at.y },
        at,
        role: crumbs.role,
        cost,
        hp: rebakeHpV7(crumbs.role),
      });
    }
  }
  return {
    cityId: home.id,
    usedSlots,
    capacity,
    options,
    blocker:
      options.length > 0
        ? null
        : sources.length === 0
          ? "NO_CRUMBS"
          : !anyTile
            ? "TILE"
            : !anyRoom
              ? "CITY_CAPACITY_FULL"
              : "INSUFFICIENT_COINS",
  };
}

/** The Candy revision (section 13): the preview of a Confectioner's Re-bake. */
export interface RebakePreviewV7 {
  readonly unitId: UnitId;
  readonly cityId: CityId;
  readonly usedSlots: number;
  readonly capacity: number;
  /**
   * The Candy redesign (section 8.1): the most units the home city may hold
   * through a Re-bake (`capacity + REBAKE_OVER_CAPACITY_V7`).
   */
  readonly rebakeCapacity: number;
  /**
   * The offered (Crumbs, placement) pairs in (from, at) (y, x) order, each
   * with its price and HP.
   */
  readonly options: readonly RebakeOptionV7[];
}

/** The Candy revision (section 13): null unless a `REBAKE` is offered. */
export function previewRebakeV7(
  view: PlayerViewV7,
  unitId: UnitId,
): RebakePreviewV7 | null {
  const offered = queryPlayerCommandsV7(view).flatMap((command) =>
    command.kind === "REBAKE" && command.unitId === unitId ? [command] : [],
  );
  const confectioner = view.units.find((unit) => unit.id === unitId);
  if (offered.length === 0 || confectioner === undefined) return null;
  const facts = publicRebakeFactsV7(view, confectioner);
  if (facts === null) return null;
  return {
    unitId,
    cityId: facts.cityId,
    usedSlots: facts.usedSlots,
    capacity: facts.capacity,
    rebakeCapacity: facts.capacity + REBAKE_OVER_CAPACITY_V7,
    options: facts.options.filter((option) =>
      offered.some(
        (command) =>
          same(command.from, option.from) && same(command.at, option.at),
      ),
    ),
  };
}

/**
 * The Candy redesign (section 8.1; the "why not" query of
 * `pulp_wars-jdb.9`): why the viewer's own Confectioner `unitId` has no
 * offered `REBAKE`, or null when it has one or is not an own unit whose
 * role has `REBAKE`.
 */
export function queryRebakeBlockerV7(
  view: PlayerViewV7,
  unitId: UnitId,
): RebakeBlockerV7 | null {
  const unit = view.units.find(
    (candidate) =>
      candidate.id === unitId && candidate.ownerId === view.viewer.id,
  );
  if (
    unit === undefined ||
    !unitRoleRuleV7(view, unit).abilities.includes("REBAKE")
  )
    return null;
  if (
    queryPlayerCommandsV7(view).some(
      (command) => command.kind === "REBAKE" && command.unitId === unitId,
    )
  )
    return null;
  if (!publicCommandOfferingAllowedV7(view)) return "NOT_YOUR_TURN";
  switch (candyActionRejectionV7(view, unit, "REBAKE")) {
    case "ROLE":
      return null;
    case "CRASHED":
      return "CRASHED";
    case "ACTED":
      return "ACTED";
    case "EMBARKED":
      return "EMBARKED";
    case null:
      break;
  }
  return publicRebakeFactsV7(view, unit)?.blocker ?? "NO_HOME";
}

/**
 * The Candy redesign (section 8.2, rows 6 to 8): the legal Top-Up targets of
 * the viewer's ready Confectioner, in unit-ID order (own units are always
 * visible, and their statuses are public, so the list equals the
 * reducer's).
 */
function publicTopUpTargetsV7(
  view: PlayerViewV7,
  confectioner: PublicUnitV7,
): readonly PublicUnitV7[] {
  return view.units
    .filter(
      (target) =>
        topUpTargetRejectionV7(
          view,
          confectioner,
          target,
          unitIsAfflictedForTopUpV7(view, target.id),
        ) === null,
    )
    .sort((left, right) => left.id - right.id);
}

/** The Candy redesign (section 8.2): the preview of a Confectioner's Top-Up. */
export interface TopUpPreviewV7 {
  readonly unitId: UnitId;
  /** The offered targets in unit-ID order, each with what it gets. */
  readonly targets: readonly {
    readonly unitId: UnitId;
    readonly crashEnded: boolean;
    readonly amount: number;
    readonly hpAfter: number;
    readonly cured: boolean;
  }[];
}

/** The Candy redesign (section 8.2): null unless a `TOP_UP` is offered. */
export function previewTopUpV7(
  view: PlayerViewV7,
  unitId: UnitId,
): TopUpPreviewV7 | null {
  const offered = queryPlayerCommandsV7(view).flatMap((command) =>
    command.kind === "TOP_UP" && command.unitId === unitId
      ? [command.targetUnitId]
      : [],
  );
  if (offered.length === 0) return null;
  return {
    unitId,
    targets: offered.flatMap((targetUnitId) => {
      const target = view.units.find((unit) => unit.id === targetUnitId);
      if (target === undefined) return [];
      const amount = topUpAmountV7(target);
      return [
        {
          unitId: target.id,
          crashEnded: unitIsCrashedV7(view, target.id),
          amount,
          hpAfter: target.hp + amount,
          cured:
            unitIsAfflictedForTopUpV7(view, target.id) ||
            unitIsStuckV7(view, target.id) ||
            unitHasToothacheV7(view, target.id),
        },
      ];
    }),
  };
}

/**
 * The Candy revision (section 9, rows 6 to 10): the legal Sugar Toss targets
 * of the viewer's ready Gunner, in unit-ID order (own units are always
 * visible, so the list equals the reducer's).
 */
function publicSugarTossTargetsV7(
  view: PlayerViewV7,
  gunner: PublicUnitV7,
): readonly PublicUnitV7[] {
  return view.units
    .filter(
      (target) =>
        sugarTossTargetRejectionV7(gunner, target, view.tossedThisTurn) ===
        null,
    )
    .sort((left, right) => left.id - right.id);
}

/** The Candy revision (section 13): the preview of a Gunner's Sugar Toss. */
export interface SugarTossPreviewV7 {
  readonly unitId: UnitId;
  /** The offered targets in unit-ID order, each with its heal. */
  readonly targets: readonly {
    readonly unitId: UnitId;
    readonly amount: number;
    readonly hpAfter: number;
  }[];
}

/** The Candy revision (section 13): null unless a `SUGAR_TOSS` is offered. */
export function previewSugarTossV7(
  view: PlayerViewV7,
  unitId: UnitId,
): SugarTossPreviewV7 | null {
  const offered = queryPlayerCommandsV7(view).flatMap((command) =>
    command.kind === "SUGAR_TOSS" && command.unitId === unitId
      ? [command.targetUnitId]
      : [],
  );
  if (offered.length === 0) return null;
  return {
    unitId,
    targets: offered.flatMap((targetUnitId) => {
      const target = view.units.find((unit) => unit.id === targetUnitId);
      if (target === undefined) return [];
      const amount = sugarTossAmountV7(target);
      return [{ unitId: target.id, amount, hpAfter: target.hp + amount }];
    }),
  };
}

/** The Candy revision (section 13): the preview of a Sugar Rush. */
export interface SugarRushPreviewV7 {
  readonly unitId: UnitId;
  /** The Rushed Move (the role's Move plus 1). */
  readonly move: number;
  /** The destinations of the unit's Move if it Rushes, in (y, x) order. */
  readonly destinations: readonly CoordV7[];
  /** Those it cannot reach without the Rush. */
  readonly newDestinations: readonly CoordV7[];
  /**
   * Home Sweet Home would spare the unit where it stands now (the viewer
   * has the capability and the unit is on or next to an own city center).
   */
  readonly homeSweetHome: boolean;
}

/**
 * The Candy revision (section 13): null unless `SUGAR_RUSH` is offered for
 * the unit; the movement query with the Rushed budget.
 */
export function previewSugarRushV7(
  view: PlayerViewV7,
  unitId: UnitId,
): SugarRushPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "SUGAR_RUSH" && command.unitId === unitId,
    )
  )
    return null;
  const unit = view.units.find((candidate) => candidate.id === unitId);
  if (unit === undefined) return null;
  const plain = reachablePlayerMovementPathsV7(view, unit).map(
    (path) => path.destination,
  );
  const destinations = reachablePlayerMovementPathsV7(
    viewWithRushV7(view, unitId),
    unit,
  ).map((path) => path.destination);
  return {
    unitId,
    move: unitRoleRuleV7(view, unit).move + SUGAR_RUSH_MOVE_BONUS_V7,
    destinations,
    newDestinations: destinations.filter(
      (at) => !plain.some((known) => same(known, at)),
    ),
    homeSweetHome: publicHomeSweetHomeSparesV7(view, unit),
  };
}

/** `view` with `unitId` Rushed (for the Rushed movement query). */
function viewWithRushV7(view: PlayerViewV7, unitId: UnitId): PlayerViewV7 {
  return sugarRushPhaseV7(view, unitId) === "RUSHED"
    ? view
    : { ...view, sugarRush: withSugarRushV7(view.sugarRush, unitId, "RUSHED") };
}

/**
 * The Candy revision (section 5.3) from a public view: whether Home Sweet
 * Home would spare the visible unit where it stands: its owner's capability
 * is public in its `candy` stats block, and so are the city centers the
 * viewer has explored.
 */
function publicHomeSweetHomeSparesV7(
  view: PlayerViewV7,
  unit: PublicUnitV7,
): boolean {
  return (
    view.unitStats.find((stats) => stats.unitId === unit.id)?.candy
      ?.homeSweetHome === true && standsByOwnCenterV7(view.cities, unit)
  );
}

/** The Candy revision (section 13): the preview of eating Crumbs. */
export interface CrumbsEatPreviewV7 {
  readonly at: CoordV7;
  readonly ownerId: PlayerId;
  readonly role: UnitRoleIdV7;
  /** HP the Peppermint Surprise takes (0 without it). */
  readonly damage: number;
  readonly shieldDamage: number;
  readonly dies: boolean;
}

/**
 * The Candy revision (section 13): null unless a `MOVE` or a `DISEMBARK` of
 * the viewer's unit to `to` is offered and would eat Crumbs there; else the
 * exact Peppermint Surprise (the Crumbs' public `bite`).
 */
export function previewCrumbsEatV7(
  view: PlayerViewV7,
  unitId: UnitId,
  to: CoordV7,
): CrumbsEatPreviewV7 | null {
  const crumbs = crumbsAtV7(view, to);
  const unit = view.units.find(
    (candidate) =>
      candidate.id === unitId && candidate.ownerId === view.viewer.id,
  );
  if (crumbs === undefined || unit === undefined) return null;
  const tile = tileAtView(view, to);
  // A Move that ends by embarking leaves the unit afloat; Crumbs lie on
  // land, so the unit is in land form after an offered Move or landing.
  if (tile?.explored !== true || tile.biome === null) return null;
  if (
    !unitEatsCrumbsV7(
      view,
      { ...unit, form: "LAND" },
      crumbs.ownerId,
      (left, right) => publicHostile(view, left, right),
    ) ||
    !queryPlayerCommandsV7(view).some(
      (command) =>
        (command.kind === "MOVE" &&
          command.unitId === unitId &&
          same(command.path.at(-1) ?? { x: -1, y: -1 }, to)) ||
        (command.kind === "DISEMBARK" &&
          command.unitId === unitId &&
          same(command.at, to)),
    )
  )
    return null;
  const hit = peppermintHitV7(
    view,
    { ...unit, form: "LAND" },
    shieldOfV7(view.shields, unit.id),
    crumbs.bite,
  );
  return {
    at: crumbs.at,
    ownerId: crumbs.ownerId,
    role: crumbs.role,
    damage: hit.damage,
    shieldDamage: hit.shieldDamage,
    dies: hit.dies,
  };
}

/**
 * Revision 19 Hatch targets of an own Shaman, from the public view: the own
 * Eggs on the eight tiles around it that were not laid this turn, in unit-ID
 * order. Own units and their countdowns are always visible.
 */
function publicHatchTargetsV7(
  view: PlayerViewV7,
  shaman: PlayerViewV7["units"][number],
): readonly PlayerViewV7["units"][number][] {
  return view.units
    .filter(
      (egg) =>
        egg.hp > 0 &&
        egg.ownerId === shaman.ownerId &&
        egg.form === "EGG" &&
        chebyshev(egg.at, shaman.at) === 1 &&
        view.eggs.some(
          (entry) => entry.unitId === egg.id && !entry.laidThisTurn,
        ),
    )
    .sort((left, right) => left.id - right.id);
}

/**
 * The Martian revision section 8.1 row 6 (`pulp_wars-1wy.3`): the passengers
 * an own carrier may beam, in unit-ID order: the reducer's own test
 * (`beamDownPassengerLegalV7`): other own living land-form one-slot
 * non-flying units, not beamed this turn, standing on or next to the center
 * of an own city or within `BEAM_DOWN_PICKUP_RANGE_V7` of the carrier. Own
 * units, own cities, and the own entries of `beamedThisTurn` are always
 * visible to their owner. `pulp_wars-eg3k` (7r146): a Mothership's only
 * from within `BEAM_DOWN_PICKUP_RANGE_V7` (`mothershipBeamPassengerLegalV7`).
 */
function publicBeamDownPassengersV7(
  view: PlayerViewV7,
  saucer: PlayerViewV7["units"][number],
): readonly PlayerViewV7["units"][number][] {
  if (beamDownIsMothershipsV7(view, saucer))
    return view.units
      .filter((unit) =>
        mothershipBeamPassengerLegalV7(view, saucer, unit, view.beamedThisTurn),
      )
      .sort((left, right) => left.id - right.id);
  const centers = view.cities
    .filter((city) => city.ownerId === saucer.ownerId)
    .map((city) => city.at);
  return view.units
    .filter((unit) =>
      beamDownPassengerLegalV7(
        view,
        saucer,
        unit,
        centers,
        view.beamedThisTurn,
      ),
    )
    .sort((left, right) => left.id - right.id);
}

const PUBLIC_UNIT_TILES = new WeakMap<
  PlayerViewV7["units"],
  ReadonlySet<string>
>();

/**
 * `tileOccupiedV7` for a view, whose unit list never changes: most tiles
 * asked about hold no unit, and one set of the units' tiles answers that.
 */
function publicTileOccupiedV7(
  view: PlayerViewV7,
  at: CoordV7,
  exceptUnitId?: UnitId,
): boolean {
  let tiles = PUBLIC_UNIT_TILES.get(view.units);
  if (tiles === undefined) {
    tiles = new Set(view.units.map((unit) => coordKeyV7(unit.at)));
    PUBLIC_UNIT_TILES.set(view.units, tiles);
  }
  return tiles.has(coordKeyV7(at))
    ? tileOccupiedV7(view, at, exceptUnitId)
    : moundAtV7(view, at) !== undefined ||
        barricadeAtV7(view, at) !== undefined;
}

/**
 * The placement facts of a public tile for a Beam Down or a pull, or
 * undefined off the board. `alliedTo` is the player whose alliance with the
 * tile's territory owner blocks the placement; `exceptUnitId` is the moved
 * unit. An unexplored tile reports `explored: false`, which fails every
 * placement.
 */
function publicPlacementFactsV7(
  view: PlayerViewV7,
  at: CoordV7,
  alliedTo: PlayerId,
  exceptUnitId?: UnitId,
): PlacementTileFactsV7 | undefined {
  const tile = tileAtView(view, at);
  if (tile === undefined) return undefined;
  if (!tile.explored)
    return {
      explored: false,
      site: null,
      terrain: "GRASS",
      ice: false,
      occupied: false,
      chest: false,
      alliedTerritory: false,
    };
  return {
    explored: true,
    site: tile.site,
    terrain: tile.terrain,
    ice: isIceAtV7(view, at),
    // The Dwarf revision section 5.3: the occupancy predicate.
    occupied: publicTileOccupiedV7(view, at, exceptUnitId),
    chest: view.treasureChests.some((chest) => same(chest, at)),
    // Cooperative sharing (`pulp_wars-vfb0`, 7r150): the Move's rule.
    alliedTerritory: publicAlliedTileClosed(view, alliedTo, tile),
  };
}

/**
 * Section 8.1 row 7: the legal Beam Down tiles of `passenger` around the
 * carrier, in (y, x) order, by the reducer's own test
 * (`beamDownDestinationLegalV7`): land, with no unit and no treasure chest,
 * not a settlement site, not in territory allied to the actor, and
 * enterable by the passenger. Every tile around an own carrier is explored.
 * `pulp_wars-eg3k` (7r146): a Mothership's are the explored tiles within
 * `MOTHERSHIP_BEAM_RANGE_V7` that pass the same tile rule
 * (`mothershipBeamDestinationLegalV7`).
 */
function publicBeamDownDestinationsV7(
  view: PlayerViewV7,
  saucer: PlayerViewV7["units"][number],
  passenger: PlayerViewV7["units"][number],
): readonly CoordV7[] {
  const player = view.viewer;
  const technology = {
    engineering: player.researchedTechs.includes("ENGINEERING"),
    navigation: player.researchedTechs.includes("NAVIGATION"),
  };
  if (beamDownIsMothershipsV7(view, saucer)) {
    const reach = MOTHERSHIP_BEAM_RANGE_V7;
    const tiles: CoordV7[] = [];
    for (let y = saucer.at.y - reach; y <= saucer.at.y + reach; y += 1)
      for (let x = saucer.at.x - reach; x <= saucer.at.x + reach; x += 1) {
        const at = { x, y };
        if (
          mothershipBeamDestinationLegalV7(
            view,
            saucer,
            passenger,
            technology,
            at,
            publicPlacementFactsV7(view, at, player.id),
          )
        )
          tiles.push(at);
      }
    // Rows, then columns: (y, x) order.
    return tiles;
  }
  return adjacentPublicTiles(view, saucer.at)
    .filter((tile) =>
      beamDownDestinationLegalV7(
        view,
        saucer,
        passenger,
        technology,
        tile.at,
        publicPlacementFactsV7(view, tile.at, player.id),
      ),
    )
    .map((tile) => tile.at)
    .sort((left, right) => left.y - right.y || left.x - right.x);
}

/**
 * The Mind Control revision (section 3): the legal Mind Control targets of
 * an own Brain that is ready (land form, no primary action used; since
 * `pulp_wars-ev6q`, 7r129, it holds any number of units, and since the
 * Martian strength pass, `pulp_wars-bxpj`, 7r145, it has no cooldown): every
 * visible hostile unit that `mindControlTargetBlockV7` (the
 * reducer's own per-target check) accepts: since bolder abilities
 * (`pulp_wars-w49.42`, 7r99) any adjacent one that is not an Egg, a
 * neutral unit, or already controlled, at any HP, size, or form (afloat on
 * Deep Water only with the viewer's Navigation).
 */
function publicMindControlTargetsV7(
  view: PlayerViewV7,
  brain: PlayerViewV7["units"][number],
): readonly PlayerViewV7["units"][number][] {
  return view.units
    .filter((target) => {
      const tile = tileAtView(view, target.at);
      return (
        target.hp > 0 &&
        publicHostile(view, brain.ownerId, target.ownerId) &&
        tile?.explored === true &&
        // The per-target conditions the reducer enforces, shared with it.
        mindControlTargetBlockV7(
          view,
          brain,
          target,
          tile,
          view.viewer.researchedTechs.includes("NAVIGATION"),
        ) === null
      );
    })
    .sort((left, right) => left.id - right.id);
}

/**
 * Section 8.4 (`pulp_wars-1wy.3`): the tiles an own puller's Tractor Beam
 * would pull `target` across (the last is where it ends), or null when the
 * pull is illegal. It is the reducer's own rule on the view: the target is
 * visible, own or hostile, within the rule's reach, not an Egg, a
 * `JUGGERNAUT`-role unit, or a two-slot unit (`tractorBeamTargetBlockV7`),
 * and each step passes the Push conditions, is explored by the actor, and
 * holds no treasure chest (`tractorBeamStepLegalV7`, `tractorBeamPathV7`).
 * Every unit on an explored tile is visible, so the path is exact.
 */
function publicTractorBeamPathV7(
  view: PlayerViewV7,
  mothership: PlayerViewV7["units"][number],
  target: PlayerViewV7["units"][number],
  rule: TractorBeamRuleV7,
): readonly CoordV7[] | null {
  if (
    target.hp <= 0 ||
    publicAllied(view, mothership.ownerId, target.ownerId) ||
    tractorBeamTargetBlockV7(
      view,
      rule,
      mothership,
      target,
      unitHeldByCityWallsV7(view.cities, target),
    ) !== null
  )
    return null;
  // The technology the pull assumes for the target is read once, from the
  // tile it stands on before the pull.
  const technology = tractorBeamTargetTechnologyV7(
    target.ownerId === view.viewer.id,
    view.viewer.researchedTechs,
    (() => {
      const from = tileAtView(view, target.at);
      return from?.explored === true ? from.terrain : undefined;
    })(),
  );
  const path = tractorBeamPathV7(rule, mothership.at, target.at, (step) =>
    tractorBeamStepLegalV7(
      view,
      target,
      technology,
      publicPlacementFactsV7(view, step, target.ownerId, target.id),
    ),
  );
  return path.length === 0 ? null : path;
}

/**
 * The tiles a Tractor Beam by own unit `unitId` on `targetUnitId` would
 * cross (the last is where the target ends), from the view alone, or null
 * when the unit has no Tractor Beam or the target is illegal. It does not
 * test whether the puller may still act this turn: for a `TRACTOR_BEAM`
 * that `queryPlayerCommandsV7` offers it is the path of
 * `previewTractorBeamV7` without the full command query.
 */
export function queryTractorBeamPathV7(
  view: PlayerViewV7,
  unitId: UnitId,
  targetUnitId: UnitId,
): readonly CoordV7[] | null {
  const puller = view.units.find((unit) => unit.id === unitId);
  const target = view.units.find((unit) => unit.id === targetUnitId);
  if (
    puller === undefined ||
    target === undefined ||
    puller.ownerId !== view.viewer.id ||
    puller.id === target.id
  )
    return null;
  const rule = tractorBeamRuleV7(view, puller);
  return rule === null
    ? null
    : publicTractorBeamPathV7(view, puller, target, rule);
}

/** The legal Tractor Beam targets of an own puller, in unit-ID order. */
function publicTractorBeamTargetsV7(
  view: PlayerViewV7,
  mothership: PlayerViewV7["units"][number],
  rule: TractorBeamRuleV7,
): readonly PlayerViewV7["units"][number][] {
  return view.units
    .filter(
      (target) =>
        target.id !== mothership.id &&
        publicTractorBeamPathV7(view, mothership, target, rule) !== null,
    )
    .sort((left, right) => left.id - right.id);
}

/** The Martian revision section 11: the preview of an offered Beam Down. */
export interface BeamDownPreviewV7 {
  readonly unitId: UnitId;
  readonly passengerUnitId: UnitId;
  /** The passenger's tile now. */
  readonly from: CoordV7;
  /** The legal destination tiles in (y, x) order. */
  readonly destinations: readonly CoordV7[];
  /** The destinations whose Field Defense the landing would destroy. */
  readonly fieldDefenseDestroyed: readonly CoordV7[];
}

/**
 * Null unless a `BEAM_DOWN` with that Saucer and passenger is offered;
 * otherwise exact (every tile around an own Saucer is explored).
 */
export function previewBeamDownV7(
  view: PlayerViewV7,
  unitId: UnitId,
  passengerUnitId: UnitId,
): BeamDownPreviewV7 | null {
  const destinations = queryPlayerCommandsV7(view).flatMap((command) =>
    command.kind === "BEAM_DOWN" &&
    command.unitId === unitId &&
    command.passengerUnitId === passengerUnitId
      ? [command.to]
      : [],
  );
  const passenger = view.units.find((unit) => unit.id === passengerUnitId);
  if (destinations.length === 0 || passenger === undefined) return null;
  return {
    unitId,
    passengerUnitId,
    from: passenger.at,
    destinations,
    fieldDefenseDestroyed: destinations.filter((at) => {
      const tile = tileAtView(view, at);
      return (
        tile?.explored === true &&
        tile.fieldDefense &&
        tile.territoryOwnerId !== null &&
        publicHostile(view, view.viewer.id, tile.territoryOwnerId)
      );
    }),
  };
}

/**
 * The Mind Control revision (sections 3 and 6): the preview of an offered
 * Mind Control. The target keeps its ID, kind, role, HP, and tile; it goes
 * back to `originalOwnerId` if the Brain is lost.
 */
export interface MindControlPreviewV7 {
  readonly unitId: UnitId;
  readonly targetUnitId: UnitId;
  /** The target's tile, where it stays. */
  readonly at: CoordV7;
  /** The target's owner now: its owner again when it is released. */
  readonly originalOwnerId: PlayerId;
  readonly role: UnitRoleIdV7;
  /** The target's kind (`unitFactionV7`), which it keeps. */
  readonly faction: FactionIdV7;
  readonly hp: number;
  readonly maxHp: number;
  /** The units the Brain controls afterwards (no limit since 7r129). */
  readonly controlledAfter: number;
  /**
   * Visible units released because the target is their Brain (duplicate
   * Martian seats only).
   */
  readonly releasedUnitIds: readonly UnitId[];
}

/** Null unless that `MIND_CONTROL` is offered; otherwise exact. */
export function previewMindControlV7(
  view: PlayerViewV7,
  unitId: UnitId,
  targetUnitId: UnitId,
): MindControlPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "MIND_CONTROL" &&
        command.unitId === unitId &&
        command.targetUnitId === targetUnitId,
    )
  )
    return null;
  const target = view.units.find((unit) => unit.id === targetUnitId);
  if (target === undefined) return null;
  // Map curiosities (section 8.6): the neutral Monster is never a target.
  const faction = unitFactionV7(view, target);
  if (faction === NEUTRAL_KIND_V7) return null;
  return {
    unitId,
    targetUnitId,
    at: target.at,
    originalOwnerId: target.ownerId,
    role: target.role,
    faction,
    hp: target.hp,
    maxHp: target.maxHp,
    controlledAfter:
      controlledByBrainV7(view.mindControlled, unitId).length + 1,
    releasedUnitIds: controlledByBrainV7(view.mindControlled, targetUnitId),
  };
}

/** The Martian revision section 11: the preview of an offered Tractor Beam. */
export interface TractorBeamPreviewV7 {
  readonly unitId: UnitId;
  readonly targetUnitId: UnitId;
  readonly from: CoordV7;
  /** The tile the target ends on (the last tile of `path`). */
  readonly to: CoordV7;
  /**
   * The tiles the target crosses, in order: one, or two for a Heavy Tractor
   * Beam (`pulp_wars-1wy.3`). Equals `UNIT_PULLED.path`.
   */
  readonly path: readonly CoordV7[];
  /** Fortification levels the target has on `from` and not on `to`. */
  readonly fortificationLost: number;
  /** The city whose center the pull empties of a unit not besieging it. */
  readonly emptiesCenterOfCityId: CityId | null;
  /** The city whose siege the pull lifts (the target besieges it). */
  readonly liftsSiegeOfCityId: CityId | null;
}

/** Null unless that `TRACTOR_BEAM` is offered; otherwise exact. */
export function previewTractorBeamV7(
  view: PlayerViewV7,
  unitId: UnitId,
  targetUnitId: UnitId,
): TractorBeamPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "TRACTOR_BEAM" &&
        command.unitId === unitId &&
        command.targetUnitId === targetUnitId,
    )
  )
    return null;
  const mothership = view.units.find((unit) => unit.id === unitId);
  const target = view.units.find((unit) => unit.id === targetUnitId);
  if (mothership === undefined || target === undefined) return null;
  const rule = tractorBeamRuleV7(view, mothership);
  if (rule === null) return null;
  const path = publicTractorBeamPathV7(view, mothership, target, rule);
  const to = path?.at(-1);
  if (path === null || to === undefined) return null;
  const fortification = (at: CoordV7): number => {
    const tile = tileAtView(view, at);
    return unitTakesCoverV7(view, target) &&
      tile?.explored === true &&
      tile.territoryOwnerId === target.ownerId
      ? (tile.fortificationLevel ?? 0)
      : 0;
  };
  const city = view.cities.find((candidate) => same(candidate.at, target.at));
  const besieges =
    city !== undefined && publicHostile(view, target.ownerId, city.ownerId);
  return {
    unitId,
    targetUnitId,
    from: target.at,
    to,
    path,
    fortificationLost: Math.max(
      0,
      fortification(target.at) - fortification(to),
    ),
    emptiesCenterOfCityId: city !== undefined && !besieges ? city.id : null,
    liftsSiegeOfCityId: city !== undefined && besieges ? city.id : null,
  };
}

function publicTendTargetsV7(
  view: PlayerViewV7,
  captain: PlayerViewV7["units"][number],
): readonly PlayerViewV7["units"][number][] {
  const plagued = new Set(view.plagued.map((entry) => entry.unitId));
  const bitten = new Set(view.bitten.map((entry) => entry.unitId));
  return view.units
    .filter(
      (target) =>
        target.ownerId === captain.ownerId &&
        target.form === "LAND" &&
        target.id !== captain.id &&
        (target.hp < target.maxHp ||
          plagued.has(target.id) ||
          bitten.has(target.id) ||
          // Ice Folk Freeze (`pulp_wars-w49.37`): Tend Wounded thaws.
          isFrozenV7(view.frozen, target.id) ||
          // The Cultists (`pulp_wars-mch9.8`): and cures a frog.
          unitIsFrogV7(view, target)) &&
        !target.activation.tendedThisTurn &&
        chebyshev(captain.at, target.at) === 1,
    )
    .sort((left, right) => left.id - right.id);
}

/** Revision 14 Tend Wounded preview: heals and cures, in unit-ID order. */
export interface TendWoundedPreviewV7 {
  readonly results: readonly {
    readonly unitId: UnitId;
    readonly amount: number;
    readonly hpAfter: number;
    readonly curedPlague: boolean;
    readonly curedBitten: boolean;
    /** Ice Folk Freeze (`pulp_wars-w49.37`): the target was Frozen and thaws. */
    readonly curedFrozen: boolean;
    /**
     * The Cultists (`pulp_wars-mch9.8`): the target is a frog and is cured
     * (the key is present only then, as in `WOUNDED_TENDED`).
     */
    readonly curedFrog?: true;
  }[];
  /**
   * Dwarf crowd control (`pulp_wars-w49.33`): an Engineer's Repair of the
   * damaged own Barricades next to it, in (y, x) order (empty otherwise).
   */
  readonly barricades: readonly {
    readonly at: CoordV7;
    readonly amount: number;
    readonly hpAfter: number;
  }[];
}

/**
 * Exact Tend Wounded preview: null unless the command is offered. Every
 * target is an own unit, so the preview equals the resolution.
 */
export function previewTendWoundedV7(
  view: PlayerViewV7,
  unitId: UnitId,
): TendWoundedPreviewV7 | null;
export function previewTendWoundedV7(
  state: GameStateV7,
  viewerId: PlayerId,
  unitId: UnitId,
): TendWoundedPreviewV7 | null;
export function previewTendWoundedV7(
  input: GameStateV7 | PlayerViewV7,
  viewerOrUnit: PlayerId | UnitId,
  maybeUnit?: UnitId,
): TendWoundedPreviewV7 | null {
  const view =
    maybeUnit === undefined
      ? (input as PlayerViewV7)
      : asView(input, viewerOrUnit as PlayerId);
  const unitId = maybeUnit ?? (viewerOrUnit as UnitId);
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "TEND_WOUNDED" && command.unitId === unitId,
    )
  )
    return null;
  const captain = view.units.find((unit) => unit.id === unitId);
  if (captain === undefined) return null;
  const plagued = new Set(view.plagued.map((entry) => entry.unitId));
  const bitten = new Set(view.bitten.map((entry) => entry.unitId));
  // The Dwarf revision section 9.1: an Engineer's Repair heals a machine
  // by its `repairMachineHeal` (4), as the reducer does; a Shaman heals
  // every target its `tendHeal` (4); otherwise 2.
  const machineHeal = unitRoleMechanicsV7(view, captain).repairMachineHeal;
  const tendHeal = unitRoleMechanicsV7(view, captain).tendHeal;
  return {
    results: publicTendTargetsV7(view, captain).map((target) => {
      const amount = Math.min(
        machineHeal !== null &&
          unitRoleMechanicsV7(view, target).repairsAsMachine
          ? machineHeal
          : (tendHeal ?? 2),
        target.maxHp - target.hp,
      );
      return {
        unitId: target.id,
        amount,
        hpAfter: target.hp + amount,
        curedPlague: plagued.has(target.id),
        curedBitten: bitten.has(target.id),
        curedFrozen: isFrozenV7(view.frozen, target.id),
        ...(unitIsFrogV7(view, target) ? { curedFrog: true as const } : {}),
      };
    }),
    barricades: barricadeRepairsV7(view, barricadesOfV7(view), captain),
  };
}

/**
 * The Ice Folk revision section 11: the preview of an offered Cold Snap.
 * The one Freeze effect (`pulp_wars-xv0t`, 7r133): the whole freeze of her
 * ring (section 3.1).
 */
export interface ColdSnapPreviewV7 {
  readonly unitId: UnitId;
  /** The units the cast Freezes (none Frozen already), in unit-ID order. */
  readonly targets: readonly { readonly unitId: UnitId }[];
  /**
   * The water tiles that become the viewer's ice (made, taken from another
   * seat, or a crack mended; with Rime, Deep Water with Pack Ice), in
   * (y, x) order.
   */
  readonly tiles: readonly CoordV7[];
  /** The open neutral land tiles that become Snow, in (y, x) order. */
  readonly snow: readonly CoordV7[];
}

/** Null unless that `COLD_SNAP` is offered; otherwise exact (visible targets). */
export function previewColdSnapV7(
  view: PlayerViewV7,
  unitId: UnitId,
): ColdSnapPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "COLD_SNAP" && command.unitId === unitId,
    )
  )
    return null;
  const witch = view.units.find((unit) => unit.id === unitId);
  if (witch === undefined) return null;
  const freeze = publicRingFreezeV7(view, witch, witch.at);
  return {
    unitId,
    targets: freeze.units.map((target) => ({ unitId: target })),
    tiles: freeze.tiles,
    snow: freeze.snow,
  };
}

/**
 * The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): the exact result of an
 * offered `SNOW_BALM`: each own unit around the Witch it heals (the HP
 * restored, up to `SNOW_BALM_HEAL_V7`) or thaws, in unit-ID order.
 */
export interface SnowBalmPreviewV7 {
  readonly unitId: UnitId;
  readonly results: readonly SnowBalmResultV7[];
}

/** Null unless that `SNOW_BALM` is offered; otherwise exact (own units). */
export function previewSnowBalmV7(
  view: PlayerViewV7,
  unitId: UnitId,
): SnowBalmPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "SNOW_BALM" && command.unitId === unitId,
    )
  )
    return null;
  const witch = view.units.find((unit) => unit.id === unitId);
  if (witch === undefined) return null;
  return {
    unitId,
    results: snowBalmResultsV7(view, view.viewer.id, witch),
  };
}

/**
 * The one Freeze effect (`pulp_wars-xv0t`, 7r133): what the Cold Wake of
 * the viewer's own Walrus or Frost Giant would freeze if its Move ended on
 * `at` (the ring around `at`, as the view knows it now). The board draws it
 * while a Move destination is hovered, and the Normal AI scores Moves by
 * it. A Move may reveal units or tiles the view does not know of yet, so
 * the result can Freeze more than this says; it never Freezes less.
 */
export interface ColdWakePreviewV7 {
  readonly unitId: UnitId;
  readonly at: CoordV7;
  /** The units the wake would Freeze, in unit-ID order. */
  readonly targets: readonly UnitId[];
  /** The water tiles that would become the viewer's ice, in (y, x) order. */
  readonly tiles: readonly CoordV7[];
  /** The open neutral land tiles that would become Snow, in (y, x) order. */
  readonly snow: readonly CoordV7[];
}

/**
 * The Cold Wake preview of the viewer's own land-form unit `unitId` ending
 * a Move on `at`, or null for a unit without a Cold Wake.
 */
export function previewColdWakeV7(
  view: PlayerViewV7,
  unitId: UnitId,
  at: CoordV7,
): ColdWakePreviewV7 | null {
  const unit = view.units.find(
    (candidate) => candidate.id === unitId && candidate.hp > 0,
  );
  if (
    unit === undefined ||
    unit.ownerId !== view.viewer.id ||
    unit.form !== "LAND" ||
    !unitRoleRuleV7(view, unit).abilities.includes("COLD_WAKE")
  )
    return null;
  const freeze = publicRingFreezeV7(view, unit, at);
  return {
    unitId,
    at: { x: at.x, y: at.y },
    targets: freeze.units,
    tiles: freeze.tiles,
    snow: freeze.snow,
  };
}

/**
 * The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): what the Frost Breath
 * of the viewer's own Frost Wyrm attacking `targetUnitId` would freeze: the
 * 3x3 square round the target, read after the exchange's deaths (a target
 * the hit kills, or a Wyrm the strike back kills, no longer holds its
 * tile), by the one Freeze rule: the hostile units it Freezes (the target
 * too if it lives), the water it ices and the neutral land it snows. From
 * the public view, so it equals the result (a unit the viewer cannot see is
 * neither Frozen in the result nor here).
 */
export interface FrostBreathPreviewV7 {
  readonly unitId: UnitId;
  readonly targetUnitId: UnitId;
  /** The target's tile, the centre of the square. */
  readonly at: CoordV7;
  /** The units the breath Freezes, in unit-ID order. */
  readonly targets: readonly UnitId[];
  /** The water tiles that become the viewer's ice, in (y, x) order. */
  readonly tiles: readonly CoordV7[];
  /** The open neutral land tiles that become Snow, in (y, x) order. */
  readonly snow: readonly CoordV7[];
}

/**
 * The Frost Breath preview of an offered `ATTACK` by the viewer's own Frost
 * Wyrm, or null (another unit, no such attack). `combat` is that attack's
 * combat preview when the caller has it already.
 */
export function previewFrostBreathV7(
  view: PlayerViewV7,
  attackerId: UnitId,
  targetUnitId: UnitId,
  combat?: CombatPreviewV7 | null,
): FrostBreathPreviewV7 | null {
  const attacker = view.units.find(
    (unit) => unit.id === attackerId && unit.hp > 0,
  );
  const target = view.units.find(
    (unit) => unit.id === targetUnitId && unit.hp > 0,
  );
  if (
    attacker === undefined ||
    target === undefined ||
    attacker.ownerId !== view.viewer.id ||
    !attackBreathesFrostV7(view, attacker)
  )
    return null;
  const preview =
    combat === undefined
      ? queryCombatPreviewV7(view, attackerId, targetUnitId)
      : combat;
  if (preview === null) return null;
  const dead = new Set<UnitId>([
    ...(preview.defenderDies ? [target.id] : []),
    ...(preview.attackerDies ? [attacker.id] : []),
    ...preview.splash
      .filter((entry) => entry.dies)
      .map((entry) => entry.unitId),
  ]);
  const after: PlayerViewV7 =
    dead.size === 0
      ? view
      : { ...view, units: view.units.filter((unit) => !dead.has(unit.id)) };
  const freeze = freezeTilesV7({
    tiles: freezeSquareTilesV7(target.at),
    freezeWater: unitCapabilitiesV7(view, attacker, view.viewer.researchedTechs)
      .freezeWater,
    tileAt: publicFreezeTileFactsV7(after),
  });
  return {
    unitId: attackerId,
    targetUnitId,
    at: { x: target.at.x, y: target.at.y },
    targets: freeze.units,
    tiles: freeze.tiles,
    snow: freeze.snow,
  };
}

/**
 * Ice Folk Freeze (`pulp_wars-w49.37`, section 21.18): the `at` of every
 * offered Stampede of an own unmoved Mammoth: each tile 2 or 3 tiles away
 * (`pulp_wars-57lq`, 7r128: never an adjacent one) in the eight
 * directions whose path is open as the viewer knows it, in (y, x) order.
 */
function publicStampedeTargetsV7(
  view: PlayerViewV7,
  mammoth: PlayerViewV7["units"][number],
): readonly CoordV7[] {
  const facts = publicStampedeFactsV7(view);
  const targets: CoordV7[] = [];
  for (let dy = -STAMPEDE_RANGE_V7; dy <= STAMPEDE_RANGE_V7; dy += 1)
    for (let dx = -STAMPEDE_RANGE_V7; dx <= STAMPEDE_RANGE_V7; dx += 1) {
      const at = { x: mammoth.at.x + dx, y: mammoth.at.y + dy };
      if (
        stampedeLineV7(mammoth.at, at) !== null &&
        stampedePathLegalV7(
          view,
          facts,
          mammoth,
          view.viewer.researchedTechs,
          at,
        )
      )
        targets.push(at);
    }
  return targets.sort((left, right) => left.y - right.y || left.x - right.x);
}

/** The public path facts of the viewer (explored tiles, visible units). */
function publicStampedeFactsV7(view: PlayerViewV7): StampedeTileFactsV7 {
  return {
    tile: (at) => {
      const tile = tileAtView(view, at);
      return tile === undefined || !tile.explored ? undefined : tile;
    },
    ice: (at) => isIceAtV7(view, at),
    chest: (at) => view.treasureChests.some((chest) => same(chest, at)),
    structure: (at) =>
      moundAtV7(view, at) !== undefined ||
      barricadeAtV7(view, at) !== undefined,
    friendly: (at) =>
      view.units.some(
        (unit) =>
          same(unit.at, at) &&
          !publicHostile(view, view.viewer.id, unit.ownerId),
      ),
  };
}

/**
 * Ice Folk Freeze (section 21.18): the preview of an offered Stampede, as
 * the viewer knows it: the tiles up to `at`, and each visible hostile unit
 * on them with the fixed hit it would take. The shoves and the stop are
 * resolved on the canonical state (a unit that cannot be shoved stops the
 * Mammoth before it), so the preview lists the hits of an unobstructed
 * charge.
 */
export interface StampedePreviewV7 {
  readonly unitId: UnitId;
  readonly at: CoordV7;
  readonly path: readonly CoordV7[];
  readonly hits: readonly CombatSplashEntryV7[];
}

/** Null unless that `STAMPEDE` is offered. */
export function previewStampedeV7(
  view: PlayerViewV7,
  unitId: UnitId,
  at: CoordV7,
): StampedePreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "STAMPEDE" &&
        command.unitId === unitId &&
        same(command.at, at),
    )
  )
    return null;
  const mammoth = view.units.find((unit) => unit.id === unitId);
  const line = mammoth === undefined ? null : stampedeLineV7(mammoth.at, at);
  if (mammoth === undefined || line === null) return null;
  const path = stampedeTilesV7(mammoth.at, line);
  const hits: CombatSplashEntryV7[] = [];
  for (const step of path)
    for (const unit of view.units)
      if (
        same(unit.at, step) &&
        publicHostile(view, view.viewer.id, unit.ownerId)
      )
        hits.push(
          fixedSignatureHitV7(
            view,
            unit,
            shieldOfV7(view.shields, unit.id),
            STAMPEDE_DAMAGE_V7,
          ),
        );
  return { unitId, at: { x: at.x, y: at.y }, path, hits };
}

/**
 * The giants' signatures (docs/product/RULESET_7_GIANTS.md section 8): the
 * preview of a Swallow (an offered `ATTACK` that swallows since
 * `pulp_wars-3u8d`, 7r131): the victim and how many of the Abomination's
 * Start Turns digest it (`DIGEST_DAMAGE_V7` each).
 */
export interface SwallowPreviewV7 {
  readonly unitId: UnitId;
  readonly targetUnitId: UnitId;
  readonly targetOwnerId: PlayerId;
  readonly role: UnitRoleIdV7;
  readonly hp: number;
  /** The digest that kills it (it rises as a Zombie then). */
  readonly digestedAfterTurns: number;
}

/**
 * Section 6.2: null unless the `ATTACK` of `unitId` on `targetUnitId` is
 * offered and swallows (`attackSwallowsV7`, the reducer's own rule on the
 * view: the Abomination's own stomach is always known, and the target is a
 * visible unit beside it); equals the result.
 */
export function previewSwallowV7(
  view: PlayerViewV7,
  unitId: UnitId,
  targetUnitId: UnitId,
): SwallowPreviewV7 | null {
  const target = view.units.find((candidate) => candidate.id === targetUnitId);
  if (
    target === undefined ||
    !queryAttackSwallowsV7(view, unitId, targetUnitId) ||
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "ATTACK" &&
        command.unitId === unitId &&
        command.targetUnitId === targetUnitId,
    )
  )
    return null;
  return {
    unitId,
    targetUnitId,
    targetOwnerId: target.ownerId,
    role: target.role,
    hp: target.hp,
    digestedAfterTurns: Math.ceil(target.hp / DIGEST_DAMAGE_V7),
  };
}

/**
 * The Cultists (docs/product/RULESET_7_CULTISTS.md sections 5.1 and 5.2):
 * the preview of an offered Sacrifice or Seizure: the victim, what it pays,
 * and the Favour the viewer has afterwards. A Seizure is a kill credited to
 * the Summoner and names the robed cultist that holds the victim down.
 */
export interface SacrificePreviewV7 {
  readonly unitId: UnitId;
  readonly victimUnitId: UnitId;
  readonly victimOwnerId: PlayerId;
  readonly role: UnitRoleIdV7;
  readonly at: CoordV7;
  /** The Favour gained: the victim's value. */
  readonly favour: number;
  /**
   * The Cult redesign (`pulp_wars-mch9.32`): the part of `favour` lost
   * above the cap of 30, and the Favour the viewer has afterwards (never
   * above the cap).
   */
  readonly forfeited: number;
  readonly favourAfter: number;
}
export interface SeizePreviewV7 extends SacrificePreviewV7 {
  /** The own robed cultist next to the victim that holds it down. */
  readonly holderUnitId: UnitId;
}

/** Section 5.1: null unless that `SACRIFICE` is offered; equals the result. */
export function previewSacrificeV7(
  view: PlayerViewV7,
  unitId: UnitId,
  victimUnitId: UnitId,
): SacrificePreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "SACRIFICE" &&
        command.unitId === unitId &&
        command.victimUnitId === victimUnitId,
    )
  )
    return null;
  const victim = view.units.find((unit) => unit.id === victimUnitId);
  if (victim === undefined) return null;
  const favour = sacrificeFavourV7(view, victim);
  return {
    unitId,
    victimUnitId,
    victimOwnerId: victim.ownerId,
    role: victim.role,
    at: { x: victim.at.x, y: victim.at.y },
    favour,
    ...favourGainPreviewV7(view, favour),
  };
}

/** Section 5.2: null unless that `SEIZE` is offered; equals the result. */
export function previewSeizeV7(
  view: PlayerViewV7,
  unitId: UnitId,
  victimUnitId: UnitId,
): SeizePreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "SEIZE" &&
        command.unitId === unitId &&
        command.victimUnitId === victimUnitId,
    )
  )
    return null;
  const summoner = view.units.find((unit) => unit.id === unitId);
  const victim = view.units.find((unit) => unit.id === victimUnitId);
  const holder =
    summoner === undefined || victim === undefined
      ? undefined
      : seizeHolderV7(view, view.units, summoner, victim);
  if (victim === undefined || holder === undefined) return null;
  const favour = seizeFavourV7(view, victim);
  return {
    unitId,
    victimUnitId,
    victimOwnerId: victim.ownerId,
    role: victim.role,
    at: { x: victim.at.x, y: victim.at.y },
    favour,
    ...favourGainPreviewV7(view, favour),
    holderUnitId: holder.id,
  };
}

/**
 * The Cultists (section 5.3): the preview of an offered Offering: the
 * population the city gives up and has afterwards, and the Favour.
 */
export interface OfferingPreviewV7 {
  readonly cityId: CityId;
  /** `OFFERING_POPULATION_V7`. */
  readonly population: number;
  readonly populationAfter: number;
  /** `OFFERING_FAVOUR_V7`. */
  readonly favour: number;
  /** The part of it lost above the cap (`pulp_wars-mch9.32`). */
  readonly forfeited: number;
  readonly favourAfter: number;
}

/** Section 5.3: null unless that `OFFERING` is offered; equals the result. */
export function previewOfferingV7(
  view: PlayerViewV7,
  cityId: CityId,
): OfferingPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "OFFERING" && command.cityId === cityId,
    )
  )
    return null;
  const city = view.cities.find((candidate) => candidate.id === cityId);
  if (city === undefined) return null;
  return {
    cityId,
    population: OFFERING_POPULATION_V7,
    populationAfter: city.population - OFFERING_POPULATION_V7,
    favour: OFFERING_FAVOUR_V7,
    ...favourGainPreviewV7(view, OFFERING_FAVOUR_V7),
  };
}

/**
 * The Cult redesign (`pulp_wars-mch9.32`, section 6): what a gain of
 * `amount` Favour leaves the viewer with (never above `FAVOUR_CAP_V7`) and
 * the part of it that is lost above the cap.
 */
function favourGainPreviewV7(
  view: PlayerViewV7,
  amount: number,
): { readonly forfeited: number; readonly favourAfter: number } {
  const favour = favourOfV7(view, view.viewer.id);
  const forfeited = favourForfeitedV7(favour, amount);
  return { forfeited, favourAfter: favour + amount - forfeited };
}

/**
 * The Cultists (`pulp_wars-mch9.5`, section 6.1): the preview of an offered
 * Summon: what it costs, the daemon that arrives, and the strands it starts
 * with against its Control. The Cult redesign (`pulp_wars-mch9.36`, section
 * 7.1): an Imp (no helper: `helperUnitId` null, one strand) or a Horror.
 */
export interface SummonPreviewV7 {
  readonly unitId: UnitId;
  readonly helperUnitId: UnitId | null;
  readonly at: CoordV7;
  readonly role: SummonDaemonV7;
  /** The daemon's Hit Points (full). */
  readonly hp: number;
  /** The Favour spent. */
  readonly favour: number;
  readonly favourAfter: number;
  readonly control: number;
  /** The strands the summoning leaves on it (one for each summoner). */
  readonly strands: number;
  /**
   * `pulp_wars-awg0` (7r153): a Gibbering Mass summoned on `at` stands on
   * its Doorstep as the board stands (on or beside an own city center, or
   * beside an own Idol Bearer whose idol stands: `massOnDoorstepV7`), so it
   * needs no strand there. False for an Imp and a Horror, and for a Mass
   * off its Doorstep, which needs a strand at every check.
   */
  readonly doorstep: boolean;
}

/**
 * Section 6.1: null unless that `SUMMON` of `daemon` (with `helperUnitId`,
 * null for an Imp) is offered; equals the result.
 */
export function previewSummonV7(
  view: PlayerViewV7,
  unitId: UnitId,
  daemon: SummonDaemonV7,
  helperUnitId: UnitId | null,
  at: CoordV7,
): SummonPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "SUMMON" &&
        command.unitId === unitId &&
        command.daemon === daemon &&
        (command.helperUnitId ?? null) === helperUnitId &&
        same(command.at, at),
    )
  )
    return null;
  const registration = CULT_SUMMONED_ROLE_RULES_V7[daemon];
  const favour = registration.favourCost ?? 0;
  const doorstep =
    daemon === "MASS" &&
    // The Mass as it would stand on `at` (no unit yet: no ID).
    massOnDoorstepV7(view, view.cities, view.units, {
      id: -1 as UnitId,
      ownerId: view.viewer.id,
      role: "GUARD",
      form: "LAND",
      at,
      hp: registration.maxHp,
      summoned: "MASS",
    });
  return {
    unitId,
    helperUnitId,
    at: { x: at.x, y: at.y },
    role: daemon,
    hp: registration.maxHp,
    favour,
    favourAfter: favourOfV7(view, view.viewer.id) - favour,
    control: registration.control ?? 0,
    // The Cult buff (`pulp_wars-k1li`): an Imp (Control 0) forms no strand.
    strands:
      (registration.control ?? 0) === 0 ? 0 : helperUnitId === null ? 1 : 2,
    doorstep,
  };
}

/**
 * The Cultists (section 6.2): the preview of an offered Channel: the
 * daemon's Control and its holding strands as the board stands, before and
 * after this strand, and whether it would stay bound if its seat's Start
 * Turn check ran on this board. (Strands can still break before the check.)
 * Section 6.5, for an Unbound daemon: the strands are the viewer's strands
 * on it this turn, and `binds` says this strand binds it at once.
 */
export interface ChannelPreviewV7 {
  readonly unitId: UnitId;
  readonly daemonUnitId: UnitId;
  readonly role: SummonedRoleIdV7;
  readonly control: number;
  readonly strandsBefore: number;
  readonly strandsAfter: number;
  /** `strandsAfter >= control`. */
  readonly holds: boolean;
  /** The daemon is Unbound and this strand brings the viewer's to its Control. */
  readonly binds: boolean;
  /**
   * The Cult redesign (`pulp_wars-mch9.36`, section 7.3): for an own bound
   * Imp, the other own Imps its Brood would hold with this strand as the
   * board stands (at most two, in unit-ID order); empty otherwise (a bind
   * takes one Imp per Channel).
   */
  readonly brood: readonly UnitId[];
}

/**
 * Sections 6.2 and 6.5: the strands that count for the visible daemon
 * `daemon` on `lookup`: a bound daemon's holding strands, or the viewer's
 * strands on an Unbound one.
 */
function publicDaemonStrandsV7(
  view: PlayerViewV7,
  lookup: Parameters<typeof holdingStrandsV7>[0],
  daemon: PublicUnitV7,
): number {
  return unitIsUnboundV7(daemon)
    ? bindingStrandsV7(lookup, view.units, daemon, view.viewer.id)
    : holdingStrandsV7(lookup, view.units, daemon);
}

/** Section 6.2: null unless that `CHANNEL` is offered; equals the result. */
export function previewChannelV7(
  view: PlayerViewV7,
  unitId: UnitId,
  daemonUnitId: UnitId,
): ChannelPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "CHANNEL" &&
        command.unitId === unitId &&
        command.daemonUnitId === daemonUnitId,
    )
  )
    return null;
  const daemon = view.units.find((unit) => unit.id === daemonUnitId);
  if (daemon?.summoned === undefined) return null;
  const control = daemonControlV7(daemon);
  const strandsBefore = publicDaemonStrandsV7(view, view, daemon);
  const after = {
    ...view,
    cult: {
      ...view.cult,
      strands: [
        ...view.cult.strands.filter(
          (strand) => strand.cultistUnitId !== unitId,
        ),
        { cultistUnitId: unitId, daemonUnitId },
      ],
    },
  };
  const strandsAfter = publicDaemonStrandsV7(view, after, daemon);
  // Brood (`pulp_wars-mch9.36`): the Imps this Imp's strand would hold.
  const brood: UnitId[] = [];
  if (daemon.summoned === "IMP" && !unitIsUnboundV7(daemon))
    for (const [heldId, lenderId] of impBroodV7(
      after,
      view.units,
      daemon.ownerId,
    ))
      if (lenderId === daemonUnitId) brood.push(heldId);
  return {
    unitId,
    daemonUnitId,
    role: daemon.summoned,
    control,
    strandsBefore,
    strandsAfter,
    holds: strandsAfter >= control,
    binds: unitIsUnboundV7(daemon) && strandsAfter >= control,
    brood: brood.sort((left, right) => left - right),
  };
}

/**
 * The Cultists (section 8.4): the preview of an offered Anchor: the daemon
 * the gripped cultist channels, and its holding strands before and after
 * the grip (the cultist's strand counts three while the grip holds).
 */
export interface AnchorPreviewV7 {
  readonly unitId: UnitId;
  readonly cultistUnitId: UnitId;
  readonly daemonUnitId: UnitId;
  readonly control: number;
  readonly strandsBefore: number;
  readonly strandsAfter: number;
  readonly holds: boolean;
  /** Section 6.5: the daemon is Unbound and this grip binds it at once. */
  readonly binds: boolean;
}

/** Section 8.4: null unless that `ANCHOR` is offered; equals the result. */
export function previewAnchorV7(
  view: PlayerViewV7,
  unitId: UnitId,
  cultistUnitId: UnitId,
): AnchorPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "ANCHOR" &&
        command.unitId === unitId &&
        command.cultistUnitId === cultistUnitId,
    )
  )
    return null;
  const daemonUnitId = view.cult.strands.find(
    (strand) => strand.cultistUnitId === cultistUnitId,
  )?.daemonUnitId;
  const daemon = view.units.find((unit) => unit.id === daemonUnitId);
  if (daemon === undefined) return null;
  const control = daemonControlV7(daemon);
  const strandsAfter = publicDaemonStrandsV7(
    view,
    {
      ...view,
      cult: {
        ...view.cult,
        grips: [...view.cult.grips, { thingUnitId: unitId, cultistUnitId }],
      },
    },
    daemon,
  );
  return {
    unitId,
    cultistUnitId,
    daemonUnitId: daemon.id,
    control,
    strandsBefore: publicDaemonStrandsV7(view, view, daemon),
    strandsAfter,
    holds: strandsAfter >= control,
    binds: unitIsUnboundV7(daemon) && strandsAfter >= control,
  };
}

/**
 * The Cultists (section 6.4, "Public"; `pulp_wars-mch9.6`): the rampage of
 * a visible daemon as the board stands. For an Unbound daemon it is what
 * its next rampage does; for a bound one it is what it would do "if it
 * broke now" (the eye mark of a daemon short of its Control). It reads only
 * the view, so `exact` is false when a tile near enough to hold a nearer
 * unit, or to change its path, is unexplored. Nothing in it is random.
 */
export interface RampagePreviewV7 {
  readonly unitId: UnitId;
  readonly role: SummonedRoleIdV7;
  /** True for an Unbound daemon, false for a bound one. */
  readonly unbound: boolean;
  /**
   * The seat a tie between targets goes to: an Unbound daemon's summoner; a
   * bound daemon's own seat.
   */
  readonly summonerPlayerId: PlayerId;
  /** Section 6.5: nobody may channel it for the rest of this turn. */
  readonly furious: boolean;
  readonly control: number;
  /**
   * A bound daemon's holding strands; for an Unbound one the viewer's
   * strands on it this turn (it is bound when they reach `control`).
   */
  readonly strands: number;
  /** A bound daemon with fewer holding strands than its Control. */
  readonly short: boolean;
  /** The eye mark: the unit it goes for, or null when it sees nobody. */
  readonly targetUnitId: UnitId | null;
  /**
   * The Cult redesign (`pulp_wars-mch9.35`, RULESET_7_CULT_REDESIGN.md
   * section 9.2): the step of the target rule that chose it: 1, a robed
   * cultist within 2; 2, anyone in reach (Move + 1) who is not a summon;
   * 3, a summon in reach; 4, the walk toward the nearest unit beyond it.
   * Null with no target.
   */
  readonly step: RampageStepV7 | null;
  /** The tiles it steps through (empty when it stays). */
  readonly path: readonly CoordV7[];
  /** Whether it ends next to its target and attacks it. */
  readonly attacks: boolean;
  /** How many attacks its rampage has (the Herald two). */
  readonly attackCount: number;
  readonly exact: boolean;
}

/** Section 6.4: the rampage board a viewer knows (see `rampageBoardV7`). */
function publicRampageBoardV7(
  view: PlayerViewV7,
  daemonId: UnitId,
): RampageBoardV7 {
  return {
    width: view.board.width,
    height: view.board.height,
    tile: (at) => {
      const tile = tileAtView(view, at);
      if (tile === undefined) return "BLOCKED";
      if (!tile.explored) return "UNKNOWN";
      return rampageTerrainV7(tile.terrain) &&
        !isIceAtV7(view, at) &&
        tile.site === null &&
        !publicTileOccupiedV7(view, at, daemonId) &&
        !view.treasureChests.some((chest) => same(chest, at)) &&
        !view.curiosities.some((curiosity) => same(curiosity.at, at))
        ? "FREE"
        : "BLOCKED";
    },
  };
}

/**
 * The Cult redesign: whether the public channel entry of the bound daemon
 * `unitId` says it is held at the check without strands of its own: an Imp
 * a neighbour's Brood holds (`broodOf`, `pulp_wars-mch9.36`) or a
 * Gibbering Mass on its Doorstep (`doorstep`, `pulp_wars-mch9.37`). Such a
 * daemon is not short of its Control.
 */
export function publicDaemonHeldV7(
  view: Pick<PlayerViewV7, "cult">,
  unitId: UnitId,
): boolean {
  const entry = view.cult.daemons.find((daemon) => daemon.unitId === unitId);
  return entry?.broodOf !== undefined || entry?.doorstep === true;
}

/**
 * The Cult redesign (`pulp_wars-mch9.37`, section 7.4), Drag: the visible
 * Gibbering Mass that drags the visible unit `unitId` as the board stands
 * (a Move the unit begins now covers one tile), or null. Every unit beside
 * an own unit is visible, so it is exact for the viewer's own units.
 */
export function publicDraggingMassV7(
  view: PlayerViewV7,
  unitId: UnitId,
): UnitId | null {
  const unit = view.units.find(
    (candidate) => candidate.id === unitId && candidate.hp > 0,
  );
  return unit === undefined
    ? null
    : (draggingMassV7(view, view.units, unit)?.id ?? null);
}

/**
 * Themed naval branches, the Kraken (`pulp_wars-5ti.22`,
 * docs/product/RULESET_7_NAVAL_FACTIONS.md section 9.3 K2): the visible
 * Kraken that drags the visible unit `unitId` afloat as the board stands (a
 * Move the unit begins now covers one tile), or null. Every unit beside an
 * own unit is visible and the ice on explored tiles is public, so it is
 * exact for the viewer's own units.
 */
export function publicDraggingKrakenV7(
  view: PlayerViewV7,
  unitId: UnitId,
): UnitId | null {
  const unit = view.units.find(
    (candidate) => candidate.id === unitId && candidate.hp > 0,
  );
  if (unit === undefined) return null;
  return (
    draggingKrakenV7(view, krakensOfV7(view, view.units), unit, (at) =>
      isIceAtV7(view, at),
    )?.id ?? null
  );
}

/**
 * The Kraken's Drag ring (section 9.3 K2): the visible Krakens that drag
 * now (living, afloat, not on the public ice).
 */
export function publicDraggingKrakensV7(
  view: PlayerViewV7,
): readonly PublicUnitV7[] {
  return krakensOfV7(view, view.units).filter(
    (kraken) => !isIceAtV7(view, kraken.at),
  );
}

/** One side's Offering to the Deep in an attack preview. */
export interface DeepOfferingPreviewV7 {
  /** The seat that would gain the Favour (the killer's owner). */
  readonly playerId: PlayerId;
  /** The killer: the attacker, or the defender by its retaliation. */
  readonly killer: "ATTACKER" | "DEFENDER";
  readonly favour: number;
  /** The part the cap of 30 would forfeit. */
  readonly forfeited: number;
}

/**
 * Themed naval branches, Offerings to the Deep (`pulp_wars-5ti.22`,
 * section 9.3 K1): the Favour the kills of the public combat `preview`
 * would pay, the attacker's kill first. The viewer's own ship reads the
 * viewer's research; another seat's Offerings to the Deep is private, so it
 * is assumed for its ship (as a hostile Ram is). Empty when nobody would
 * gain (every match without a Cult ship).
 */
export function previewDeepOfferingsV7(
  view: PlayerViewV7,
  preview: Pick<
    CombatPreviewV7,
    "attackerId" | "targetUnitId" | "defenderDies" | "attackerDies"
  >,
): readonly DeepOfferingPreviewV7[] {
  if (!preview.defenderDies && !preview.attackerDies) return [];
  const attacker = view.units.find((unit) => unit.id === preview.attackerId);
  const defender = view.units.find((unit) => unit.id === preview.targetUnitId);
  if (attacker === undefined || defender === undefined) return [];
  const sides: DeepOfferingPreviewV7[] = [];
  const add = (
    killer: PublicUnitV7,
    victim: PublicUnitV7,
    side: DeepOfferingPreviewV7["killer"],
  ): void => {
    if (killer.form !== "NAVAL") return;
    const research =
      killer.ownerId === view.viewer.id
        ? view.viewer.researchedTechs
        : ASSUMED_DEEP_OFFERINGS_RESEARCH_V7;
    const amount = deepOfferingFavourV7(view, killer, victim, research);
    if (amount <= 0) return;
    sides.push({
      playerId: killer.ownerId,
      killer: side,
      ...deepOfferingGainV7(view.cult, killer.ownerId, amount),
    });
  };
  if (preview.defenderDies) add(attacker, defender, "ATTACKER");
  if (preview.attackerDies) add(defender, attacker, "DEFENDER");
  return sides;
}

/** Another seat's naval research assumed for its Offering (private). */
const ASSUMED_DEEP_OFFERINGS_RESEARCH_V7: readonly TechnologyIdV7[] =
  Object.freeze(["SHORECRAFT", "SEAMANSHIP"]);

/**
 * Section 6.4: the preview of the visible daemon `unitId` (bound or
 * Unbound), or null for any other unit.
 */
export function previewRampageV7(
  view: PlayerViewV7,
  unitId: UnitId,
): RampagePreviewV7 | null {
  const daemon = view.units.find((unit) => unit.id === unitId && unit.hp > 0);
  const role = daemon === undefined ? null : daemonRoleV7(daemon);
  if (
    daemon === undefined ||
    (role !== "HORROR" &&
      role !== "HERALD" &&
      role !== "IMP" &&
      role !== "MASS")
  )
    return null;
  const unbound = unitIsUnboundV7(daemon);
  const entry = unbound ? unboundEntryV7(view, unitId) : undefined;
  if (unbound && entry?.unbound === undefined) return null;
  const summonerPlayerId = entry?.unbound?.summonerPlayerId ?? daemon.ownerId;
  const control = daemonControlV7(daemon);
  const strands = publicDaemonStrandsV7(view, view, daemon);
  const move = NEUTRAL_ROLE_RULES_V7[role].move;
  const plan = rampagePlanV7(
    publicRampageBoardV7(view, unitId),
    view,
    view.units,
    daemon,
    move,
    summonerPlayerId,
  );
  // A hidden unit nearer than the target, or a hidden tile on the way,
  // could change the choice.
  const radius =
    plan.target === null
      ? Math.max(view.board.width, view.board.height)
      : Math.max(chebyshev(plan.target.at, daemon.at), move + 1);
  return {
    unitId,
    role,
    unbound,
    summonerPlayerId,
    furious: entry?.unbound?.furious === true,
    control,
    strands,
    // Brood (`pulp_wars-mch9.36`): an Imp a neighbour's strand holds is
    // not short (the public channel entry names its lender); nor is a
    // Gibbering Mass on its Doorstep (`pulp_wars-mch9.37`).
    short:
      !unbound &&
      strands < control &&
      publicDaemonHeldV7(view, unitId) === false,
    targetUnitId: plan.target?.id ?? null,
    step: plan.step,
    path: plan.path,
    attacks: plan.attacks,
    attackCount: RAMPAGE_ATTACKS_V7[role],
    exact: view.board.tiles.every(
      (tile) => tile.explored || chebyshev(tile.at, daemon.at) > radius,
    ),
  };
}

/**
 * The Cultists (`pulp_wars-mch9.7`, section 7.4): what a star on `at` does
 * as the viewer's board stands: its damage (6, plus 3 for each chanter), its
 * area (the marked tile and the eight around it), the hit on every unit the
 * viewer sees there (friend and foe; fixed damage, after Armoured, Plated,
 * and a Shield), and the Field Defense and Barricades it destroys. `exact`
 * is false when a tile of the area is unexplored (a unit the viewer does
 * not see may stand there). The units may move before it lands.
 */
export interface StarfallForecastV7 {
  readonly at: CoordV7;
  readonly chanters: number;
  readonly damage: number;
  readonly area: readonly CoordV7[];
  readonly results: readonly (CombatSplashEntryV7 & {
    readonly ownerId: PlayerId;
  })[];
  readonly fieldDefenses: readonly CoordV7[];
  readonly barricades: readonly CoordV7[];
  readonly exact: boolean;
}

/**
 * The Cultists (section 7.3): what the Great Summoning does on its mark as
 * the viewer's board stands: the Herald `ARRIVES` on a free mark; the unit
 * on it is consumed (`CONSUMES`, for `favour`; `hostile` for a broken
 * enemy) and the Herald arrives; or the arrival is `BLOCKED` (by `unitId`,
 * or, with `unitId` null, because the Herald cannot stand there any more).
 * `strands` are the strands the Herald starts with (the leader's and every
 * chanter's, less a chanter that is consumed) against its `control`.
 */
export interface SummoningForecastV7 {
  readonly at: CoordV7;
  readonly outcome: "ARRIVES" | "CONSUMES" | "BLOCKED";
  readonly unitId: UnitId | null;
  readonly hostile: boolean;
  readonly favour: number;
  readonly control: number;
  readonly strands: number;
}

/**
 * The Cultists (section 7.1): the preview of an offered `BEGIN_RITUAL`: the
 * chanters that join (for the Great Summoning every own robed cultist
 * beside the leader that has not used a primary action; for a Star-fall
 * nobody, since the Cult redesign, `pulp_wars-mch9.34`), the Favour it
 * costs, and the forecast of its rite as the board stands.
 */
export interface BeginRitualPreviewV7 {
  readonly ritual: RitualKindV7;
  readonly unitId: UnitId;
  readonly at: CoordV7;
  readonly chanterUnitIds: readonly UnitId[];
  /** The Favour spent now (the Great Summoning's 20; a star's 0). */
  readonly favour: number;
  readonly favourAfter: number;
  readonly starfall: StarfallForecastV7 | null;
  readonly summoning: SummoningForecastV7 | null;
}

function publicStarfallForecastV7(
  view: PlayerViewV7,
  at: CoordV7,
  chanters: number,
): StarfallForecastV7 {
  const damage = starfallDamageV7(chanters);
  const area = starfallAreaV7(view.board.width, view.board.height, at);
  return {
    at: { x: at.x, y: at.y },
    chanters,
    damage,
    area,
    results: starfallResultsV7(view, view.shields, view.units, at, damage).map(
      (entry) => ({
        ...entry,
        ownerId:
          view.units.find((unit) => unit.id === entry.unitId)?.ownerId ??
          view.viewer.id,
      }),
    ),
    fieldDefenses: area.filter((tile) => {
      const known = tileAtView(view, tile);
      return known?.explored === true && known.fieldDefense;
    }),
    barricades: area.filter((tile) => barricadeAtV7(view, tile) !== undefined),
    exact: area.every((tile) => tileAtView(view, tile)?.explored === true),
  };
}

function publicSummoningForecastV7(
  view: PlayerViewV7,
  playerId: PlayerId,
  at: CoordV7,
  chanterUnitIds: readonly UnitId[],
): SummoningForecastV7 {
  const outcome = summoningMarkOutcomeV7(
    view,
    publicRitualTileFactsV7(view),
    view.units,
    playerId,
    at,
  );
  const control = CULT_SUMMONED_ROLE_RULES_V7.HERALD.control ?? 0;
  const base = { at: { x: at.x, y: at.y }, control };
  if (outcome.kind === "BLOCKED")
    return {
      ...base,
      outcome: "BLOCKED",
      unitId: outcome.unit?.id ?? null,
      hostile: false,
      favour: 0,
      strands: 0,
    };
  if (outcome.kind === "FREE")
    return {
      ...base,
      outcome: "ARRIVES",
      unitId: null,
      hostile: false,
      favour: 0,
      strands: 1 + chanterUnitIds.length,
    };
  return {
    ...base,
    outcome: "CONSUMES",
    unitId: outcome.victim.id,
    hostile: outcome.hostile,
    favour: outcome.favour,
    strands:
      1 +
      chanterUnitIds.filter((unitId) => unitId !== outcome.victim.id).length,
  };
}

/** Section 7.1: null unless that `BEGIN_RITUAL` is offered. */
export function previewBeginRitualV7(
  view: PlayerViewV7,
  unitId: UnitId,
  ritual: RitualKindV7,
  at: CoordV7,
): BeginRitualPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "BEGIN_RITUAL" &&
        command.ritual === ritual &&
        command.unitId === unitId &&
        same(command.at, at),
    )
  )
    return null;
  const leader = view.units.find((unit) => unit.id === unitId);
  if (leader === undefined) return null;
  const chanterUnitIds = beginChantersV7(view, view.units, leader, ritual).map(
    (unit) => unit.id,
  );
  const favour = ritualFavourCostV7(ritual);
  return {
    ritual,
    unitId,
    at: { x: at.x, y: at.y },
    chanterUnitIds,
    favour,
    favourAfter: favourOfV7(view, view.viewer.id) - favour,
    starfall:
      ritual === "STARFALL"
        ? publicStarfallForecastV7(view, at, chanterUnitIds.length)
        : null,
    summoning:
      ritual === "GREAT_SUMMONING"
        ? publicSummoningForecastV7(view, view.viewer.id, at, chanterUnitIds)
        : null,
  };
}

/**
 * The Cultists (section 7.1, "Public"): the forecast of a ritual under way
 * (an entry of `view.cult.rituals`) as the viewer's board stands: where the
 * star lands and whom it hits, or what the Great Summoning does on its
 * mark. Both forecasts are null when the viewer has not explored the mark.
 * For a Great Summoning the strands count the chanters the viewer sees.
 */
export interface RitualPreviewV7 {
  readonly ritual: PublicRitualV7;
  readonly starfall: StarfallForecastV7 | null;
  readonly summoning: SummoningForecastV7 | null;
}

/** Section 7.1: the forecast of the ritual `ritual` of `view.cult.rituals`. */
export function previewRitualV7(
  view: PlayerViewV7,
  ritual: PublicRitualV7,
): RitualPreviewV7 {
  return {
    ritual,
    starfall:
      ritual.kind === "STARFALL" && ritual.at !== null
        ? publicStarfallForecastV7(view, ritual.at, ritual.chanters)
        : null,
    summoning:
      ritual.kind === "GREAT_SUMMONING" && ritual.at !== null
        ? publicSummoningForecastV7(
            view,
            ritual.playerId,
            ritual.at,
            ritual.chanterUnitIds,
          )
        : null,
  };
}

/**
 * The Cult redesign (`pulp_wars-mch9.34`, RULESET_7_CULT_REDESIGN.md
 * section 8.2): the preview of an offered `JOIN_CHANT`: the pending star
 * as the board stands before the join (`before`) and after it (`after`,
 * with one chanter more: 3 more damage on every unit of the nine tiles),
 * and the units the star newly kills (`newlyKills`: on the board now,
 * killed after the join and not before, friend and foe, sorted by unit).
 * The forecasts are null when the viewer has not explored the mark (never
 * for its own star).
 */
export interface JoinChantPreviewV7 {
  readonly unitId: UnitId;
  readonly leaderUnitId: UnitId;
  readonly chantersBefore: number;
  readonly chantersAfter: number;
  readonly damageBefore: number;
  readonly damageAfter: number;
  readonly before: StarfallForecastV7 | null;
  readonly after: StarfallForecastV7 | null;
  readonly newlyKills: readonly UnitId[];
}

/** Section 8.2: null unless that `JOIN_CHANT` is offered. */
export function previewJoinChantV7(
  view: PlayerViewV7,
  unitId: UnitId,
  leaderUnitId: UnitId,
): JoinChantPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "JOIN_CHANT" &&
        command.unitId === unitId &&
        command.leaderUnitId === leaderUnitId,
    )
  )
    return null;
  const ritual = pendingStarfallOfV7(
    view.cult.rituals,
    view.viewer.id,
    leaderUnitId,
  );
  if (ritual === undefined) return null;
  const chantersBefore = ritual.chanters;
  const chantersAfter = chantersBefore + 1;
  const before =
    ritual.at === null
      ? null
      : publicStarfallForecastV7(view, ritual.at, chantersBefore);
  const after =
    ritual.at === null
      ? null
      : publicStarfallForecastV7(view, ritual.at, chantersAfter);
  const diedBefore = new Set(
    (before?.results ?? [])
      .filter((entry) => entry.dies)
      .map((entry) => entry.unitId),
  );
  return {
    unitId,
    leaderUnitId,
    chantersBefore,
    chantersAfter,
    damageBefore: starfallDamageV7(chantersBefore),
    damageAfter: starfallDamageV7(chantersAfter),
    before,
    after,
    newlyKills: (after?.results ?? [])
      .filter((entry) => entry.dies && !diedBefore.has(entry.unitId))
      .map((entry) => entry.unitId)
      .sort((left, right) => left - right),
  };
}

/**
 * The Cultists (section 8.6): the preview of an offered Proclaim: the city
 * it Cows (no income at its owner's next Start Turn and no city action
 * until that turn ends) and the attacks the Herald has left afterwards.
 */
export interface ProclaimPreviewV7 {
  readonly unitId: UnitId;
  readonly cityId: CityId;
  readonly cityOwnerId: PlayerId;
  readonly at: CoordV7;
  readonly attacksLeftAfter: number;
}

/** Section 8.6: null unless that `PROCLAIM` is offered. */
export function previewProclaimV7(
  view: PlayerViewV7,
  unitId: UnitId,
  cityId: CityId,
): ProclaimPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "PROCLAIM" &&
        command.unitId === unitId &&
        command.cityId === cityId,
    )
  )
    return null;
  const herald = view.units.find((unit) => unit.id === unitId);
  const city = view.cities.find((candidate) => candidate.id === cityId);
  if (herald === undefined || city === undefined) return null;
  return {
    unitId,
    cityId,
    cityOwnerId: city.ownerId,
    at: { x: city.at.x, y: city.at.y },
    attacksLeftAfter: attacksLeftV7(view, herald) - 1,
  };
}

/**
 * The Cultists (section 9.2): the preview of an offered Switcheroo: where
 * each unit lands, and what the viewer sees the swap break (a moved
 * channeller is disrupted; a unit a Tentacle held is free).
 */
export interface SwitcherooPreviewV7 {
  readonly unitId: UnitId;
  readonly targetUnitId: UnitId;
  readonly targetOwnerId: PlayerId;
  /** Where the Familiar stands now and the target lands. */
  readonly from: CoordV7;
  /** Where the target stands now and the Familiar lands. */
  readonly to: CoordV7;
  /** The target holds a strand the viewer sees, which the swap breaks. */
  readonly targetHoldsStrand: boolean;
  /** The target is in a ritual the viewer sees, which it leaves. */
  readonly targetInRitual: boolean;
  /** A Tentacle the viewer sees holds the target; the swap frees it. */
  readonly targetGrabbed: boolean;
  readonly cooldownTurns: number;
}

/** Section 9.2: null unless that `SWITCHEROO` is offered. */
export function previewSwitcherooV7(
  view: PlayerViewV7,
  unitId: UnitId,
  targetUnitId: UnitId,
): SwitcherooPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "SWITCHEROO" &&
        command.unitId === unitId &&
        command.targetUnitId === targetUnitId,
    )
  )
    return null;
  const familiar = view.units.find((unit) => unit.id === unitId);
  const target = view.units.find((unit) => unit.id === targetUnitId);
  if (familiar === undefined || target === undefined) return null;
  return {
    unitId,
    targetUnitId,
    targetOwnerId: target.ownerId,
    from: { x: familiar.at.x, y: familiar.at.y },
    to: { x: target.at.x, y: target.at.y },
    targetHoldsStrand: view.cult.strands.some(
      (strand) => strand.cultistUnitId === target.id,
    ),
    targetInRitual: view.cult.rituals.some(
      (ritual) =>
        ritual.leaderUnitId === target.id ||
        ritual.chanterUnitIds.includes(target.id),
    ),
    targetGrabbed: view.cult.tentacles.some(
      (entry) => entry.grabbedUnitId === target.id,
    ),
    cooldownTurns: HEX_COOLDOWN_TURNS_V7,
  };
}

/**
 * The Cultists (section 9.3): the preview of an offered Tentacle: the unit
 * it slaps at once (the visible unit of a player beside the tile with the
 * fewest Hit Points, ties to the lowest ID), which it then holds if both
 * survive, and the neutral turns it stays. `exact` is false when a tile
 * beside it is unexplored: a hidden unit there could be the one it slaps.
 */
export interface TentaclePreviewV7 {
  readonly unitId: UnitId;
  readonly at: CoordV7;
  readonly slapTargetUnitId: UnitId | null;
  /** `TENTACLE_LIFETIME_V7`. */
  readonly neutralTurns: number;
  readonly exact: boolean;
}

/** Section 9.3: null unless that `TENTACLE` is offered. */
export function previewTentacleV7(
  view: PlayerViewV7,
  unitId: UnitId,
  at: CoordV7,
): TentaclePreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "TENTACLE" &&
        command.unitId === unitId &&
        same(command.at, at),
    )
  )
    return null;
  return {
    unitId,
    at: { x: at.x, y: at.y },
    slapTargetUnitId: tentacleSlapTargetV7(view.units, at)?.id ?? null,
    neutralTurns: TENTACLE_LIFETIME_V7,
    exact: adjacentPublicTiles(view, at).every((tile) => tile.explored),
  };
}

/**
 * The Cult redesign (`pulp_wars-mch9.33`, docs/product/RULESET_7_CULT_REDESIGN.md
 * section 8.1): what a visible Idol Bearer's lasting aura does now. `stands`
 * is whether its idol stands (no status of the disruption rule); while it
 * does, the own units beside it (`shieldedUnitIds`, never the bearer) take
 * half from shots of two or more tiles, and the hostile units beside it
 * (`awestruckUnitIds`) may attack only an Idol Bearer they stand beside.
 * Both lists are empty while the idol is down.
 */
export interface WardenPreviewV7 {
  readonly unitId: UnitId;
  readonly stands: boolean;
  readonly shieldedUnitIds: readonly UnitId[];
  readonly awestruckUnitIds: readonly UnitId[];
}

/** Section 8.1: null unless `unitId` is a visible Idol Bearer. */
export function previewWardenV7(
  view: PlayerViewV7,
  unitId: UnitId,
): WardenPreviewV7 | null {
  const bearer = view.units.find((unit) => unit.id === unitId && unit.hp > 0);
  if (
    bearer === undefined ||
    !unitRoleRuleV7(view, bearer).abilities.includes("BEHOLD")
  )
    return null;
  const stands = idolStandsV7(view, bearer);
  const beside = stands
    ? view.units.filter(
        (unit) =>
          unit.id !== bearer.id &&
          unit.hp > 0 &&
          chebyshev(unit.at, bearer.at) === 1,
      )
    : [];
  return {
    unitId,
    stands,
    shieldedUnitIds: beside
      .filter((unit) => unit.ownerId === bearer.ownerId)
      .map((unit) => unit.id)
      .sort((left, right) => left - right),
    awestruckUnitIds: beside
      .filter(
        (unit) =>
          !isNeutralOwnerV7(unit.ownerId) &&
          publicHostile(view, unit.ownerId, bearer.ownerId),
      )
      .map((unit) => unit.id)
      .sort((left, right) => left - right),
  };
}

/**
 * The Cult redesign (`pulp_wars-mch9.33`, section 8.1), Awestruck: the Idol
 * Bearers whose standing idol binds the visible unit `unitId` now (it may
 * `ATTACK` only one of them), in unit-ID order; empty when it is free.
 * (Pick Me!'s `publicBindingTauntsV7`, the retired Chosen's, was its
 * forerunner.)
 */
export function publicAwestruckBearersV7(
  view: PlayerViewV7,
  unitId: UnitId,
): readonly UnitId[] {
  const unit = view.units.find(
    (candidate) => candidate.id === unitId && candidate.hp > 0,
  );
  if (unit === undefined) return [];
  return awestruckBearersV7(view, view.units, unit).map((bearer) => bearer.id);
}

/**
 * The Cultists (section 8.5): the preview of an offered Boo!: every unit it
 * reaches, in the order they jump, with where each lands. A jump is exact
 * except where another player's private technology decides it (a hostile
 * unit scared onto a Mountain) or the tile behind is unexplored: `UNKNOWN`,
 * which the preview counts as staying for the units after it.
 */
export interface BooPreviewEntryV7 {
  readonly unitId: UnitId;
  readonly ownerId: PlayerId;
  readonly from: CoordV7;
  readonly outcome: "JUMPS" | "STAYS" | "UNKNOWN";
  /** The tile one step directly away from the Horror. */
  readonly to: CoordV7;
  /** It holds a strand the viewer sees, which a jump breaks. */
  readonly holdsStrand: boolean;
}
export interface BooPreviewV7 {
  readonly unitId: UnitId;
  readonly results: readonly BooPreviewEntryV7[];
}

/** Section 8.5: null unless that `BOO` is offered. */
export function previewBooV7(
  view: PlayerViewV7,
  unitId: UnitId,
): BooPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "BOO" && command.unitId === unitId,
    )
  )
    return null;
  const horror = view.units.find((unit) => unit.id === unitId);
  if (horror === undefined) return null;
  let units = view.units;
  const results: BooPreviewEntryV7[] = [];
  for (const victim of booVictimsV7(view, view.units, horror)) {
    const to = booDestinationV7(horror.at, victim.at);
    const outcome = publicBooJumpV7(
      units === view.units ? view : { ...view, units },
      victim,
      to,
    );
    results.push({
      unitId: victim.id,
      ownerId: victim.ownerId,
      from: { x: victim.at.x, y: victim.at.y },
      outcome,
      to,
      holdsStrand: view.cult.strands.some(
        (strand) => strand.cultistUnitId === victim.id,
      ),
    });
    if (outcome === "JUMPS")
      units = units.map((unit) =>
        unit.id === victim.id ? { ...unit, at: to } : unit,
      );
  }
  return { unitId, results };
}

/**
 * The Cultists (section 8.5): the public mirror of the Push conditions
 * (`displacementDestinationLegalV7`) for a land-form unit a Boo! scares
 * onto `to`: on the board, not a settlement site, land or ice, enterable by
 * the unit, empty, and not in territory allied to it. Every unit and mound
 * on an explored tile is visible.
 */
function publicBooJumpV7(
  view: PlayerViewV7,
  victim: PlayerViewV7["units"][number],
  to: CoordV7,
): BooPreviewEntryV7["outcome"] {
  if (unitIsImmovableV7(view, victim)) return "STAYS";
  const tile = tileAtView(view, to);
  if (tile === undefined) return "STAYS";
  if (!tile.explored) return "UNKNOWN";
  // `pulp_wars-y242` (7r132): ice is ground only for a unit that walks on
  // it.
  const ice = isIceAtV7(view, to) && unitWalksOnIceV7(view, victim);
  if (
    tile.site !== null ||
    (tile.biome === null && !ice) ||
    publicTileOccupiedV7(view, to, victim.id) ||
    publicAlliedTileClosed(view, victim.ownerId, tile)
  )
    return "STAYS";
  if (
    tile.terrain === "RIFT" &&
    !canEnterTerrainV7({
      terrain: tile.terrain,
      movementMode: unitMovementModeV7(view, victim),
      afloat: false,
      engineering: false,
      navigation: false,
      mountainBorn: false,
      ice: false,
      iceFolk: false,
    })
  )
    return "STAYS";
  if (tile.terrain === "MOUNTAIN") {
    if (
      !unitMayEnterMountainV7(view, victim, false) &&
      victim.ownerId !== view.viewer.id
    )
      return "UNKNOWN";
    if (
      !unitMayEnterMountainV7(
        view,
        victim,
        view.viewer.researchedTechs.includes("ENGINEERING"),
      )
    )
      return "STAYS";
  }
  return "JUMPS";
}

/** Section 6.3: the preview of an offered Goblin Toss. */
export interface TossPreviewV7 {
  readonly unitId: UnitId;
  readonly passengerUnitId: UnitId;
  readonly from: CoordV7;
  readonly to: CoordV7;
  /** A hostile Field Defense on the landing tile is destroyed. */
  readonly fieldDefenseDestroyed: boolean;
  /** The Goblin may still Kaboom or attack after landing. */
  readonly passengerMayAct: boolean;
}

/** Section 6.3: null unless that `TOSS` is offered; equals the result. */
export function previewTossV7(
  view: PlayerViewV7,
  unitId: UnitId,
  passengerUnitId: UnitId,
  to: CoordV7,
): TossPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "TOSS" &&
        command.unitId === unitId &&
        command.passengerUnitId === passengerUnitId &&
        same(command.at, to),
    )
  )
    return null;
  const passenger = view.units.find((unit) => unit.id === passengerUnitId);
  const tile = tileAtView(view, to);
  if (passenger === undefined || tile?.explored !== true) return null;
  const thrown = {
    ...passenger,
    at: to,
    activation: { ...passenger.activation, moved: true },
  };
  return {
    unitId,
    passengerUnitId,
    from: passenger.at,
    to,
    fieldDefenseDestroyed:
      tile.fieldDefense &&
      tile.territoryOwnerId !== null &&
      tile.territoryOwnerId !== view.viewer.id &&
      publicHostile(view, view.viewer.id, tile.territoryOwnerId),
    passengerMayAct:
      !unitIsCrashedV7(view, passenger.id) &&
      !primaryUsedForQuery(thrown) &&
      !primaryActionBlockedAfterMoveV7(view, thrown),
  };
}

/** Section 6.4: the preview of an offered Thunder Stomp (exact). */
export interface StompPreviewV7 {
  readonly unitId: UnitId;
  readonly results: readonly CombatSplashEntryV7[];
  readonly fieldDefenses: readonly CoordV7[];
}

/** Section 6.4: null unless `STOMP` is offered for the unit. */
export function previewStompV7(
  view: PlayerViewV7,
  unitId: UnitId,
): StompPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "STOMP" && command.unitId === unitId,
    )
  )
    return null;
  const unit = view.units.find((candidate) => candidate.id === unitId);
  if (unit === undefined) return null;
  return {
    unitId,
    results: stompResultsV7(view, view.shields, view.units, unit),
    fieldDefenses: publicStompFieldDefensesV7(view, unit),
  };
}

/**
 * Section 6.4: the explored tiles around `unit` with Field Defense, in
 * (y, x): what its Stomp would smash.
 */
export function publicStompFieldDefensesV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
): readonly CoordV7[] {
  return ringTilesV7(view.board.width, view.board.height, unit.at).filter(
    (at) => {
      const tile = tileAtView(view, at);
      return tile?.explored === true && tile.fieldDefense;
    },
  );
}

/** Section 6.8: the preview of an offered Break Off. */
export interface BreakOffPreviewV7 {
  readonly unitId: UnitId;
  readonly cityId: CityId;
  /** The Giant's HP after it spends `BREAK_OFF_HP_V7`. */
  readonly hpAfter: number;
  /** Each new Gingerbread Man's HP (a Toffee Trooper's maximum). */
  readonly trooperHp: number;
  /** How many Gingerbread Men one Break Off makes (`BREAK_OFF_UNITS_V7`). */
  readonly count: number;
  /** Every tile some offered pair uses, in (y, x) order. */
  readonly tiles: readonly CoordV7[];
}

/** Section 6.8: null unless a `BREAK_OFF` is offered for the unit. */
export function previewBreakOffV7(
  view: PlayerViewV7,
  unitId: UnitId,
): BreakOffPreviewV7 | null {
  const used = queryPlayerCommandsV7(view).flatMap((command) =>
    command.kind === "BREAK_OFF" && command.unitId === unitId
      ? command.tiles
      : [],
  );
  const unit = view.units.find((candidate) => candidate.id === unitId);
  if (used.length === 0 || unit === undefined || unit.homeCityId === null)
    return null;
  const tiles = [
    ...new Map(used.map((at) => [`${at.x},${at.y}`, at])).values(),
  ].sort((left, right) => left.y - right.y || left.x - right.x);
  return {
    unitId,
    cityId: unit.homeCityId,
    hpAfter: unit.hp - unitRoleMechanicsV7(view, unit).breakOffHp,
    trooperHp: breakOffTrooperHpV7(view, view.viewer.id),
    count: BREAK_OFF_UNITS_V7,
    tiles,
  };
}

/**
 * Section 6.5: the trample of an offered Overstride `MOVE` of the viewer's
 * Colossus along `path`: each hostile ground unit or Egg on a tile the path
 * passes (entered and left) takes the fixed trample damage, in path order.
 * Exact: a Move never passes an unexplored tile, and every unit on an
 * explored tile is visible. Null unless the `MOVE` is offered; empty for a
 * unit without Overstride.
 */
export function previewTrampleV7(
  view: PlayerViewV7,
  unitId: UnitId,
  path: readonly CoordV7[],
): readonly CombatSplashEntryV7[] | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "MOVE" &&
        command.unitId === unitId &&
        command.path.length === path.length &&
        command.path.every((at, index) => {
          const step = path[index];
          return step !== undefined && same(at, step);
        }),
    )
  )
    return null;
  const unit = view.units.find((candidate) => candidate.id === unitId);
  if (unit === undefined || !unitOverstridesV7(view, unit)) return [];
  const damage = unitRoleMechanicsV7(view, unit).trampleDamage;
  const results: CombatSplashEntryV7[] = [];
  for (const at of path.slice(0, -1)) {
    const victim = view.units.find(
      (candidate) =>
        candidate.hp > 0 &&
        candidate.id !== unit.id &&
        same(candidate.at, at) &&
        (candidate.form === "LAND" || candidate.form === "EGG") &&
        !unitFliesV7(view, candidate) &&
        publicHostile(view, unit.ownerId, candidate.ownerId),
    );
    if (
      victim === undefined ||
      results.some((entry) => entry.unitId === victim.id)
    )
      continue;
    results.push(
      fixedSignatureHitV7(
        view,
        victim,
        shieldOfV7(view.shields, victim.id),
        damage,
      ),
    );
  }
  return results;
}

function publicActiveOwnedPort(
  view: PlayerViewV7,
  tile: PlayerTileViewV7,
  ownerId: PlayerId,
): boolean {
  // The public copy of `isActivePortV7`: a dock is blockaded by a hostile
  // unit afloat on it. (A dock on ice, an Ice Harbour, was blockaded by a
  // hostile land-form unit until `pulp_wars-tzk6`, 7r137; a dock iced over
  // since `pulp_wars-jjzz`, 7r141, is never blockaded but shut, which
  // keeps its population.)
  return (
    tile.explored &&
    (tile.improvement === "PORT" || tile.improvement === "SHIPYARD") &&
    tile.territoryOwnerId === ownerId &&
    !view.units.some(
      (unit) =>
        same(unit.at, tile.at) &&
        isAfloatFormV7(unit.form) &&
        publicHostile(view, ownerId, unit.ownerId),
    )
  );
}

/**
 * Whether a Land Grant may claim this tile, as far as the viewer knows
 * (`pulp_wars-9nyy`, 7r148): an explored tile with no public territory
 * owner, or an unexplored one that is not publicly an ally's. The reducer's
 * legality and price count exactly these tiles.
 */
export function landGrantMayClaimV7(
  tile: PlayerViewV7["board"]["tiles"][number],
): boolean {
  return tile.explored
    ? tile.territoryCityId === null && tile.territoryOwnerId === null
    : tile.diplomaticBlock !== "ALLIED_TERRITORY";
}

/**
 * The tiles of a city's 5 x 5 footprint a Land Grant may claim as far as
 * the viewer knows ({@link landGrantMayClaimV7}), which its price counts.
 */
function publicLandGrantTilesV7(
  view: PlayerViewV7,
  city: { readonly at: CoordV7 },
): readonly CoordV7[] {
  return view.board.tiles
    .filter(
      (tile) =>
        Math.abs(tile.at.x - city.at.x) <= 2 &&
        Math.abs(tile.at.y - city.at.y) <= 2 &&
        landGrantMayClaimV7(tile),
    )
    .map((tile) => tile.at);
}

/** The preview of the Land Grant of `city`, or null with no tile to claim. */
function landGrantPreviewOfV7(
  view: PlayerViewV7,
  city: { readonly id: CityId; readonly at: CoordV7 },
): LandGrantPreviewV7 | null {
  const tiles = [...publicLandGrantTilesV7(view, city)].sort(
    (left, right) => left.y - right.y || left.x - right.x,
  );
  if (tiles.length === 0) return null;
  const explored = new Set(
    view.board.tiles
      .filter((tile) => tile.explored)
      .map((tile) => `${tile.at.x},${tile.at.y}`),
  );
  return {
    cityId: city.id,
    cost: landGrantCostV7(tiles.length),
    tiles,
    unexplored: tiles.filter((at) => !explored.has(`${at.x},${at.y}`)).length,
  };
}

/** The exact public preview of an offered `LAND_GRANT` (tuning 1, 7r46). */
export interface LandGrantPreviewV7 {
  readonly cityId: CityId;
  /**
   * The price shown, 1 Coin per tile of `tiles`: the most the grant charges
   * (exact when `unexplored` is 0). The buyer must hold it.
   */
  readonly cost: number;
  /**
   * The tiles the grant may claim as far as the buyer knows, in (y, x)
   * order.
   */
  readonly tiles: readonly CoordV7[];
  /**
   * How many of `tiles` are unexplored: another player may own them, and
   * then the grant claims and charges less ("up to").
   */
  readonly unexplored: number;
}

/**
 * The price and the tiles of a Land Grant the public command query offers
 * for `cityId`, or null when it is not offered. The grant also explores the
 * whole 5 x 5.
 */
export function queryLandGrantPreviewV7(
  view: PlayerViewV7,
  cityId: CityId,
): LandGrantPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "LAND_GRANT" && command.cityId === cityId,
    )
  )
    return null;
  const city = view.cities.find((candidate) => candidate.id === cityId);
  return city === undefined ? null : landGrantPreviewOfV7(view, city);
}

/**
 * Tuning 4 (`pulp_wars-w49.3`): the price and tiles of the Land Grant
 * `cityId` could take, whether or not the viewer can pay for it now (so the
 * offer stays visible while it is too dear), or null when the city has none
 * (no Planning, below level 3, already used, or no tile it may claim).
 */
export function publicLandGrantPriceV7(
  view: PlayerViewV7,
  cityId: CityId,
): LandGrantPreviewV7 | null {
  const city = view.cities.find((candidate) => candidate.id === cityId);
  if (
    city === undefined ||
    city.ownerId !== view.viewer.id ||
    !view.viewer.researchedTechs.includes("PLANNING") ||
    city.level < 3 ||
    city.landGrantUsed
  )
    return null;
  return landGrantPreviewOfV7(view, city);
}

export interface MonumentPreviewV7 {
  readonly achievement: AchievementIdV7;
  readonly entitlement: AchievementEntitlementV7;
  readonly at: CoordV7;
  readonly cityId: CityId;
  /**
   * The Monuments the city already has (pulp_wars-d8xm: any number per
   * city; until `7r114` a city had at most one, and this preview carried
   * `cityHasMonument: false` and `onePerCityAvailable: true`).
   */
  readonly cityMonuments: number;
  readonly populationAdded: 3;
  readonly levelsReached: readonly number[];
  readonly rewardWork: readonly Extract<
    DomainEventV7,
    {
      kind: "CITY_REWARD_AUTOMATICALLY_GRANTED" | "CITY_REWARD_QUEUED";
    }
  >[];
  readonly lostEmptyTile: true;
  readonly complete: true;
}

export type MonumentPreviewResultV7 =
  | { readonly ok: true; readonly preview: MonumentPreviewV7 }
  | { readonly ok: false; readonly error: "NOT_OFFERED" };

export function previewMonumentV7(
  input: GameStateV7 | PlayerViewV7,
  viewerOrCommand: PlayerId | Extract<CommandV7, { kind: "BUILD_MONUMENT" }>,
  maybeCommand?: Extract<CommandV7, { kind: "BUILD_MONUMENT" }>,
): MonumentPreviewResultV7 {
  const view =
    maybeCommand === undefined
      ? (input as PlayerViewV7)
      : asView(input, viewerOrCommand as PlayerId);
  const command =
    maybeCommand ??
    (viewerOrCommand as Extract<CommandV7, { kind: "BUILD_MONUMENT" }>);
  const offered = queryPlayerCommandsV7(view).some(
    (candidate) =>
      candidate.kind === "BUILD_MONUMENT" &&
      candidate.achievement === command.achievement &&
      same(candidate.at, command.at),
  );
  if (!offered) return { ok: false, error: "NOT_OFFERED" };
  const tile = tileAtView(view, command.at);
  const entitlement = view.viewer.achievementEntitlements.find(
    (item) => item.achievement === command.achievement,
  );
  if (
    tile?.explored !== true ||
    tile.territoryCityId === null ||
    entitlement === undefined
  )
    return { ok: false, error: "NOT_OFFERED" };
  const city = view.cities.find(
    (candidate) => candidate.id === tile.territoryCityId,
  );
  if (city === undefined) return { ok: false, error: "NOT_OFFERED" };
  const levelsReached: number[] = [];
  // The Cultists: what the city gave up in Offerings does not come back.
  const total =
    city.permanentPopulation +
    city.economicPopulation +
    MONUMENT_POPULATION_V7 -
    cityOfferedPopulationV7(city);
  if (!Number.isSafeInteger(total)) return { ok: false, error: "NOT_OFFERED" };
  let level = city.level;
  while (total - growthSpentForPreview(level) >= level + 1) {
    level += 1;
    levelsReached.push(level);
  }
  const rewardWork: Extract<
    DomainEventV7,
    { kind: "CITY_REWARD_AUTOMATICALLY_GRANTED" | "CITY_REWARD_QUEUED" }
  >[] = [];
  for (const reachedLevel of levelsReached) {
    rewardWork.push({
      kind: "CITY_REWARD_QUEUED",
      cityId: city.id,
      reachedLevel,
      candidates: rewardCandidatesForLevelV7(reachedLevel),
    });
    break;
  }
  return {
    ok: true,
    preview: {
      achievement: command.achievement,
      entitlement,
      at: command.at,
      cityId: tile.territoryCityId,
      cityMonuments: view.board.tiles.filter(
        (candidate) =>
          candidate.explored &&
          candidate.territoryCityId === city.id &&
          candidate.improvement === "MONUMENT",
      ).length,
      populationAdded: MONUMENT_POPULATION_V7,
      levelsReached,
      rewardWork,
      lostEmptyTile: true,
      complete: true,
    },
  };
}

function growthSpentForPreview(level: number): number {
  const result = (level * (level + 1)) / 2 - 1;
  if (!Number.isSafeInteger(result)) throw new RangeError("INTEGER_OVERFLOW");
  return result;
}

/**
 * Observation-safe exact preview for an offered Wail (revision 13 section
 * 6.6). Every Wail target is visible to its actor, so the preview equals the
 * resolution and cannot name a hidden unit.
 */
export function previewWailV7(
  view: PlayerViewV7,
  unitId: UnitId,
): WailPreviewV7 | null;
export function previewWailV7(
  state: GameStateV7,
  viewerId: PlayerId,
  unitId: UnitId,
): WailPreviewV7 | null;
export function previewWailV7(
  input: GameStateV7 | PlayerViewV7,
  viewerOrUnit: PlayerId | UnitId,
  maybeUnit?: UnitId,
): WailPreviewV7 | null {
  const view =
    maybeUnit === undefined
      ? (input as PlayerViewV7)
      : asView(input, viewerOrUnit as PlayerId);
  const unitId = maybeUnit ?? (viewerOrUnit as UnitId);
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "WAIL" && command.unitId === unitId,
    )
  )
    return null;
  const banshee = view.units.find((unit) => unit.id === unitId);
  if (banshee === undefined) return null;
  const targets = publicWailTargetsV7(view, banshee);
  const terrified = wailTerrifiedIdsV7(view, banshee, targets, (targetId) =>
    view.units.find((unit) => unit.id === targetId),
  );
  return {
    unitId,
    at: banshee.at,
    attack2: unitRoleRuleV7(view, banshee).attack2,
    targets: targets.map((target) => {
      const unit = view.units.find(
        (candidate) => candidate.id === target.unitId,
      );
      // Revision 14: a bitten land-form victim rises instead of a Grave.
      const bittenRises =
        target.dies &&
        unit !== undefined &&
        unit.form === "LAND" &&
        // The Rift (RULESET_7_RIFT.md section 4): nothing rises on a Rift.
        !noRisingAtV7(view.board, unit.at) &&
        view.bitten.some((entry) => entry.unitId === target.unitId);
      return {
        ...target,
        leavesGrave:
          target.dies &&
          !bittenRises &&
          unit !== undefined &&
          publicWailLeavesGraveV7(view, unit),
        bittenRises,
        // The Vampire and Banshee rework (`pulp_wars-ty6i`): Terror.
        terror: terrified.includes(target.unitId),
      };
    }),
  };
}

/**
 * The public combat preview: the canonical preview shape plus, exactly when
 * the target is a visible Monster (map curiosities section 10.4),
 * `monsterRetaliates`: whether the attacker, where it stands after this
 * attack, will be in the Monster's reach on its next turn (false when
 * either dies).
 */
export type PublicCombatPreviewV7 = CombatPreviewV7 & {
  readonly monsterRetaliates?: boolean;
};

/**
 * Map curiosities (docs/product/RULESET_7_MAP_CURIOSITIES.md section 10.4;
 * round 2, section 32.5): the public facts of a visible neutral unit.
 */
export interface MonsterPreviewV7 {
  readonly unitId: UnitId;
  /** Round 2: the unit's breed. */
  readonly breed: NeutralBreedV7;
  /** Its lair, its camp centre, or Bigfoot's home. */
  readonly home: CoordV7;
  /**
   * Where it may ever stand, as far as the viewer has explored it: the
   * Spider's area (the explored tiles within 2 of home of a terrain it may
   * stand on, not a settlement site, and 3 or more from every known
   * settlement center, whoever stands there now); a guard's camp area
   * (the same, never the centre); Bigfoot's habitat (explored Forest within
   * 4 of home, 3 or more from every known centre and curiosity tile).
   */
  readonly area: readonly CoordV7[];
  /**
   * The tiles where a unit provokes it: the Spider's neighbours; a saucer
   * guard's camp perimeter (within 2 of the saucer) plus the tiles next to
   * each visible guard of the camp; a Zombie's reach; Bigfoot's tiles within
   * 3 (standing there makes it flee).
   */
  readonly provokeTiles: readonly CoordV7[];
  /**
   * Every tile it could attack on its next turn after at most one step (an
   * unexplored tile of its area counts as a possible step); empty for
   * Bigfoot.
   */
  readonly reachTiles: readonly CoordV7[];
  /** The visible provokers now (for Bigfoot: the units that make it flee). */
  readonly provokers: readonly UnitId[];
  /** The weakest visible provoker in reach (lowest HP, then ID), or null. */
  readonly likelyTarget: UnitId | null;
  /**
   * False when an unexplored tile lies within 1 + its range of it (2 for
   * the Spider) or, for Bigfoot, within 3: a hidden unit there could change
   * its choice.
   */
  readonly exact: boolean;
}

/**
 * Map curiosities (section 10.4; round 2, section 32.5): the preview of the
 * visible neutral unit `unitId`, or null when the viewer cannot see it. It
 * reads only the public view; its target choice mirrors the neutral turn
 * (sections 8.4 and 25.4) over the visible provokers.
 */
export function previewMonsterV7(
  view: PlayerViewV7,
  unitId: UnitId,
): MonsterPreviewV7 | null {
  const entry = view.monsters.find((candidate) => candidate.unitId === unitId);
  const monster = view.units.find((unit) => unit.id === unitId && unit.hp > 0);
  if (entry === undefined || monster === undefined) return null;
  const breed = entry.breed;
  // The Cultists (RULESET_7_CULTISTS.md section 6.4): an Unbound daemon has
  // no lair and no provokers. Its preview is its rampage
  // (`previewRampageV7`): `reachTiles`, and `provokeTiles` with them, are
  // every tile it could strike in its next rampage (within its Move + 1);
  // `provokers` the visible units there that it may go for; `likelyTarget`
  // the unit it attacks as the board stands.
  if (isDaemonBreedV7(breed)) {
    const rampage = previewRampageV7(view, unitId);
    if (rampage === null) return null;
    const reach = NEUTRAL_ROLE_RULES_V7[breed].move + 1;
    const reachTiles: CoordV7[] = [];
    for (let y = monster.at.y - reach; y <= monster.at.y + reach; y += 1)
      for (let x = monster.at.x - reach; x <= monster.at.x + reach; x += 1)
        if (
          x >= 0 &&
          y >= 0 &&
          x < view.board.width &&
          y < view.board.height &&
          !(x === monster.at.x && y === monster.at.y)
        )
          reachTiles.push({ x, y });
    return {
      unitId,
      breed,
      home: entry.home,
      area: [],
      provokeTiles: reachTiles,
      reachTiles,
      provokers: view.units
        .filter(
          (unit) =>
            unit.id !== monster.id &&
            rampageTargetableV7(unit) &&
            chebyshev(unit.at, monster.at) <= reach,
        )
        .map((unit) => unit.id),
      likelyTarget: rampage.attacks ? rampage.targetUnitId : null,
      exact: rampage.exact,
    };
  }
  // The Cultists (`pulp_wars-mch9.8`, section 9.3): a Tentacle is rooted,
  // has no lair and no provokers. It slaps whoever is weakest beside it:
  // `reachTiles`, and `provokeTiles` with them, are the eight tiles around
  // it; `provokers` the visible units of a player there; `likelyTarget` the
  // one it slaps as the board stands.
  if (breed === "TENTACLE") {
    const ring = adjacentPublicTiles(view, monster.at);
    return {
      unitId,
      breed,
      home: entry.home,
      area: [],
      provokeTiles: ring.map((tile) => tile.at),
      reachTiles: ring.map((tile) => tile.at),
      provokers: view.units
        .filter(
          (unit) =>
            unit.hp > 0 &&
            !isNeutralOwnerV7(unit.ownerId) &&
            chebyshev(unit.at, monster.at) === 1,
        )
        .map((unit) => unit.id),
      likelyTarget: tentacleSlapTargetV7(view.units, monster.at)?.id ?? null,
      exact: ring.every((tile) => tile.explored),
    };
  }
  // Map curiosities round 3, bead B (`pulp_wars-737.21`, section 10.4).
  if (breed === "SEA_SERPENT") return previewSeaSerpentV7(view, monster, entry);
  const onBoard = (at: CoordV7): boolean =>
    at.x >= 0 &&
    at.y >= 0 &&
    at.x < view.board.width &&
    at.y < view.board.height;
  const centers = view.board.tiles.filter(
    (tile) => tile.explored && tile.site !== null,
  );
  const within = (center: CoordV7, radius: number): CoordV7[] => {
    const result: CoordV7[] = [];
    for (let y = center.y - radius; y <= center.y + radius; y += 1)
      for (let x = center.x - radius; x <= center.x + radius; x += 1) {
        const at = { x, y };
        if (onBoard(at)) result.push(at);
      }
    return result;
  };
  const neighbours = (at: CoordV7): CoordV7[] =>
    within(at, 1).filter((near) => !same(near, at));
  const curiosityTiles = [
    ...view.curiosities.map((curiosity) => curiosity.at),
    ...view.monsters
      .filter(
        (other) =>
          other.breed === "GIANT_SPIDER" || other.breed === "SEA_SERPENT",
      )
      .map((other) => other.home),
  ];
  // Whether the unit may stand on `at` by terrain and position: true,
  // false, or null when the tile is unexplored.
  const standableTerrain = (at: CoordV7): boolean | null => {
    if (!onBoard(at)) return false;
    if (breed === "BIGFOOT") {
      if (chebyshev(at, entry.home) > BIGFOOT_HABITAT_RADIUS_V7) return false;
      const tile = tileAtView(view, at);
      if (tile?.explored !== true) return null;
      return (
        tile.terrain === "FOREST" &&
        !centers.some((center) => chebyshev(center.at, at) < 3) &&
        !curiosityTiles.some(
          (other) => chebyshev(other, at) < BIGFOOT_CURIOSITY_DISTANCE_V7,
        )
      );
    }
    if (
      chebyshev(at, entry.home) > MONSTER_HOME_RADIUS_V7 ||
      (breed !== "GIANT_SPIDER" && same(at, entry.home))
    )
      return false;
    const tile = tileAtView(view, at);
    if (tile?.explored !== true) return null;
    return (
      tile.site === null &&
      (tile.terrain === "GRASS" ||
        tile.terrain === "FOREST" ||
        tile.terrain === "MOUNTAIN") &&
      !centers.some((center) => chebyshev(center.at, at) < 3)
    );
  };
  const areaSource =
    breed === "BIGFOOT"
      ? within(entry.home, BIGFOOT_HABITAT_RADIUS_V7)
      : monsterAreaV7(view.board, entry.home);
  const area = areaSource.filter((at) => standableTerrain(at) === true);
  // A known step: standable and free of visible units, mounds, and chests.
  // An unexplored tile of the area may be a step too.
  const steps = neighbours(monster.at).filter((at) => {
    const standable = standableTerrain(at);
    if (standable === null) return true;
    return (
      standable &&
      !publicTileOccupiedV7(view, at) &&
      !view.treasureChests.some((chest) => same(chest, at))
    );
  });
  const hostile = view.units.filter(
    (unit) =>
      unit.hp > 0 && unit.id !== monster.id && !isNeutralOwnerV7(unit.ownerId),
  );
  if (breed === "BIGFOOT") {
    const provokeTiles = within(monster.at, BIGFOOT_ALERT_RADIUS_V7).filter(
      (at) => !same(at, monster.at),
    );
    return {
      unitId,
      breed,
      home: entry.home,
      area,
      provokeTiles,
      reachTiles: [],
      provokers: hostile
        .filter(
          (unit) => chebyshev(unit.at, monster.at) <= BIGFOOT_ALERT_RADIUS_V7,
        )
        .map((unit) => unit.id),
      likelyTarget: null,
      exact: view.board.tiles.every(
        (tile) =>
          tile.explored ||
          chebyshev(tile.at, monster.at) > BIGFOOT_ALERT_RADIUS_V7,
      ),
    };
  }
  const rule = unitRoleRuleV7(view, monster);
  const inRange = (from: CoordV7, at: CoordV7): boolean => {
    const distance = chebyshev(from, at);
    return distance >= rule.minimumRange && distance <= rule.range;
  };
  const origins = [monster.at, ...steps];
  const reach = new Map<string, CoordV7>();
  for (const origin of origins)
    for (const at of within(origin, rule.range))
      if (!same(at, monster.at) && inRange(origin, at))
        reach.set(tileKeyV7(at), at);
  const reachTiles = [...reach.values()].sort(
    (left, right) => left.y - right.y || left.x - right.x,
  );
  // Section 25.4: a saucer's provocation (the perimeter, next to a guard of
  // the camp, or a hurt to one of them); a Graveyard's (every unit).
  const campGuards =
    breed === "GIANT_SPIDER"
      ? []
      : view.monsters.filter(
          (other) =>
            other.breed !== "GIANT_SPIDER" &&
            other.breed !== "BIGFOOT" &&
            !isDaemonBreedV7(other.breed) &&
            same(other.home, entry.home),
        );
  const campGuardUnits = view.units.filter((unit) =>
    campGuards.some((other) => other.unitId === unit.id),
  );
  const graveyard = breed === "ZOMBIE";
  const provokeKeys = new Map<string, CoordV7>();
  if (breed === "GIANT_SPIDER")
    for (const at of neighbours(monster.at))
      provokeKeys.set(curiosityKeyV7(at), at);
  else if (graveyard)
    for (const at of reachTiles) provokeKeys.set(curiosityKeyV7(at), at);
  else {
    for (const at of within(entry.home, MONSTER_HOME_RADIUS_V7))
      provokeKeys.set(curiosityKeyV7(at), at);
    for (const guard of campGuardUnits)
      for (const at of neighbours(guard.at))
        provokeKeys.set(curiosityKeyV7(at), at);
  }
  const provokeTiles = [...provokeKeys.values()].sort(
    (left, right) => left.y - right.y || left.x - right.x,
  );
  const provokers = hostile.filter((unit) =>
    breed === "GIANT_SPIDER"
      ? chebyshev(unit.at, monster.at) === 1 ||
        entry.provokedBy.includes(unit.id)
      : graveyard ||
        chebyshev(unit.at, entry.home) <= MONSTER_HOME_RADIUS_V7 ||
        campGuardUnits.some((guard) => chebyshev(guard.at, unit.at) === 1) ||
        campGuards.some((other) => other.provokedBy.includes(unit.id)),
  );
  // Naval branch section 5.2: a submerged Submarine is hit only from next
  // to it.
  const reachable = (unit: PublicUnitV7): boolean =>
    origins.some(
      (origin) =>
        inRange(origin, unit.at) &&
        (chebyshev(origin, unit.at) <= 1 || !unitIsSubmergedV7(view, unit)),
    );
  const likely = provokers
    .filter(reachable)
    .sort((left, right) => left.hp - right.hp || left.id - right.id)[0];
  const exactRadius = breed === "GIANT_SPIDER" ? 2 : 1 + rule.range;
  const exact = view.board.tiles.every(
    (tile) => tile.explored || chebyshev(tile.at, monster.at) > exactRadius,
  );
  return {
    unitId,
    breed,
    home: entry.home,
    area,
    provokeTiles,
    reachTiles,
    provokers: provokers.map((unit) => unit.id),
    likelyTarget: likely?.id ?? null,
    exact,
  };
}

/**
 * Map curiosities round 3, bead B (`pulp_wars-737.21`,
 * RULESET_7_CURIOSITIES_ROUND_3.md section 10.4): the public preview of the
 * visible Sea Serpent. `area` is its standable water as explored (within 3
 * of home, open water, no dock, 3 or more from every known centre, whoever
 * stands there now); `provokeTiles` the tiles next to it; `reachTiles`
 * every tile next to a tile it can reach in 0 to 2 steps (an unexplored
 * tile of its area counts as a possible step; it passes no visible unit);
 * `provokers` the visible units next to it or in its `provokedBy`;
 * `likelyTarget` the weakest of them in its reach (the neutral turn's
 * choice); `exact` false when an unexplored tile lies within 3 of it.
 */
function previewSeaSerpentV7(
  view: PlayerViewV7,
  monster: PublicUnitV7,
  entry: PlayerViewV7["monsters"][number],
): MonsterPreviewV7 {
  const onBoard = (at: CoordV7): boolean =>
    at.x >= 0 &&
    at.y >= 0 &&
    at.x < view.board.width &&
    at.y < view.board.height;
  const centers = view.board.tiles.filter(
    (tile) => tile.explored && tile.site !== null,
  );
  // True, false, or null when the tile is unexplored.
  const standableTerrain = (at: CoordV7): boolean | null => {
    if (!onBoard(at) || chebyshev(at, entry.home) > SEA_SERPENT_AREA_RADIUS_V7)
      return false;
    const tile = tileAtView(view, at);
    if (tile?.explored !== true) return null;
    return (
      tile.site === null &&
      (tile.terrain === "SHALLOW_WATER" || tile.terrain === "DEEP_WATER") &&
      tile.improvement !== "PORT" &&
      tile.improvement !== "SHIPYARD" &&
      !isIceAtV7(view, at) &&
      !centers.some(
        (center) => chebyshev(center.at, at) < CURIOSITY_CENTER_DISTANCE_V7,
      )
    );
  };
  const area: CoordV7[] = [];
  for (
    let y = entry.home.y - SEA_SERPENT_AREA_RADIUS_V7;
    y <= entry.home.y + SEA_SERPENT_AREA_RADIUS_V7;
    y += 1
  )
    for (
      let x = entry.home.x - SEA_SERPENT_AREA_RADIUS_V7;
      x <= entry.home.x + SEA_SERPENT_AREA_RADIUS_V7;
      x += 1
    )
      if (standableTerrain({ x, y }) === true) area.push({ x, y });
  const stepTo = (at: CoordV7): boolean => {
    const standable = standableTerrain(at);
    if (standable === null) return true;
    return (
      standable &&
      !publicTileOccupiedV7(view, at, monster.id) &&
      !view.treasureChests.some((chest) => same(chest, at))
    );
  };
  const keyOf = tileKeyV7;
  const reached = new Map<string, CoordV7>([[keyOf(monster.at), monster.at]]);
  let frontier: CoordV7[] = [monster.at];
  for (let step = 0; step < SEA_SERPENT_MOVE_V7; step += 1) {
    const next: CoordV7[] = [];
    for (const from of frontier)
      for (let dy = -1; dy <= 1; dy += 1)
        for (let dx = -1; dx <= 1; dx += 1) {
          if (dx === 0 && dy === 0) continue;
          const at = { x: from.x + dx, y: from.y + dy };
          if (reached.has(keyOf(at)) || !stepTo(at)) continue;
          reached.set(keyOf(at), at);
          next.push(at);
        }
    frontier = next;
  }
  const origins = [...reached.values()];
  const reach = new Map<string, CoordV7>();
  for (const origin of origins)
    for (let dy = -1; dy <= 1; dy += 1)
      for (let dx = -1; dx <= 1; dx += 1) {
        const at = { x: origin.x + dx, y: origin.y + dy };
        if ((dx === 0 && dy === 0) || !onBoard(at) || same(at, monster.at))
          continue;
        reach.set(keyOf(at), at);
      }
  const reachTiles = [...reach.values()].sort(
    (left, right) => left.y - right.y || left.x - right.x,
  );
  const provokeTiles = adjacentPublicTiles(view, monster.at).map(
    (tile) => tile.at,
  );
  const provokers = view.units.filter(
    (unit) =>
      unit.hp > 0 &&
      unit.id !== monster.id &&
      !isNeutralOwnerV7(unit.ownerId) &&
      (chebyshev(unit.at, monster.at) === 1 ||
        entry.provokedBy.includes(unit.id)),
  );
  const likely = provokers
    .filter((unit) =>
      origins.some((origin) => chebyshev(origin, unit.at) === 1),
    )
    .sort((left, right) => left.hp - right.hp || left.id - right.id)[0];
  return {
    unitId: monster.id,
    breed: "SEA_SERPENT",
    home: entry.home,
    area,
    provokeTiles,
    reachTiles,
    provokers: provokers.map((unit) => unit.id),
    likelyTarget: likely?.id ?? null,
    exact: view.board.tiles.every(
      (tile) =>
        tile.explored ||
        chebyshev(tile.at, monster.at) > SEA_SERPENT_AREA_RADIUS_V7,
    ),
  };
}

/**
 * Map curiosities round 2 (section 32.5): what stepping the own unit
 * `unitId` onto the visible gate `gateAt` would do: `exit` (its partner),
 * `displaces` (the visible occupant of the exit, or null), `displaceTo` (the
 * tile that occupant is shoved to by section 28.3, or null), and `blocked`
 * (the exit is occupied with no free tile around it). Null when `gateAt` is
 * not a gate the viewer knows or the unit is not the viewer's. The partner
 * is explored with its gate, so the occupant is always visible.
 */
export interface GatePreviewV7 {
  readonly gate: CoordV7;
  readonly exit: CoordV7;
  readonly displaces: UnitId | null;
  readonly displaceTo: CoordV7 | null;
  readonly blocked: boolean;
  /**
   * False only when a foreign occupant's private Engineering could change
   * `displaceTo` (a Mountain earlier in the clockwise order).
   */
  readonly exact: boolean;
}

export function previewGateV7(
  view: PlayerViewV7,
  unitId: UnitId,
  gateAt: CoordV7,
): GatePreviewV7 | null {
  const unit = view.units.find(
    (candidate) => candidate.id === unitId && candidate.hp > 0,
  );
  const gate = gateAtV7(view.curiosities, gateAt);
  if (unit === undefined || unit.ownerId !== view.viewer.id || gate === null)
    return null;
  const exit = gate.partner;
  const occupant = view.units.find(
    (candidate) =>
      candidate.id !== unit.id && candidate.hp > 0 && same(candidate.at, exit),
  );
  if (occupant === undefined)
    return {
      gate: gate.at,
      exit,
      displaces: null,
      displaceTo: null,
      blocked: false,
      exact: true,
    };
  // The Cultists (`pulp_wars-mch9.7`, RULESET_7_CULTISTS.md section 4.2):
  // no gate shoves the Herald (Unstoppable); the traversal is blocked.
  if (unitIsUnstoppableV7(occupant))
    return {
      gate: gate.at,
      exit,
      displaces: occupant.id,
      displaceTo: null,
      blocked: true,
      exact: true,
    };
  // The occupant's terrain rule: a foreign seat's Engineering is private,
  // so the tile is computed with and without it (`exact` false when they
  // differ; `displaceTo` then assumes none).
  const own = occupant.ownerId === view.viewer.id;
  const ownTechs = own ? view.viewer.researchedTechs : [];
  const movementMode = unitMovementModeV7(view, occupant);
  const mountainBorn = unitIsMountainBornV7(view, occupant);
  const tileFor = (engineering: boolean): CoordV7 | null =>
    gateDisplacementTileV7(
      {
        // The whole view, so the occupancy predicate sees every list it
        // reads (units, mounds, and any later blocker such as a Barricade).
        ...view,
        board: {
          width: view.board.width,
          height: view.board.height,
          tiles: view.board.tiles as unknown as BoardStateV7["tiles"],
        },
      },
      exit,
      occupant.id,
      (at) => {
        const tile = tileAtView(view, at);
        return (
          tile?.explored === true &&
          canEnterTerrainV7({
            terrain: tile.terrain,
            movementMode,
            afloat: false,
            engineering,
            navigation: ownTechs.includes("NAVIGATION"),
            mountainBorn,
            ice: isIceAtV7(view, at),
            iceFolk: unitKindWalksIceV7(view, occupant),
          })
        );
      },
    );
  const displaceTo = tileFor(
    own && unitCapabilitiesV7(view, occupant, ownTechs).mountainMovement,
  );
  const withEngineering = own ? displaceTo : tileFor(true);
  return {
    gate: gate.at,
    exit,
    displaces: occupant.id,
    displaceTo,
    blocked: displaceTo === null,
    exact:
      (displaceTo === null) === (withEngineering === null) &&
      (displaceTo === null ||
        withEngineering === null ||
        same(displaceTo, withEngineering)),
  };
}

/**
 * Reward arrival (`pulp_wars-sa3h`; `pulp_wars-spue`, `pulp_wars-rzqf`;
 * RULESET_7_CURRENT.md section 4.6): the public preview of the unit a city
 * reward grants: its role, where it appears (`at`: the center when no unit
 * stands on it or when it pushes that unit off; else the nearest free tile
 * of the city's territory, then within two tiles of the center; null when
 * there is no such tile and the unit is held until one is free), and the
 * unit it pushes off the center (`pushedUnitId`, to `pushTo`), friend or
 * foe, or null. A foreign occupant's technology is private, so its push
 * tile is computed as if it had neither Engineering nor Navigation; `exact`
 * is false when its Engineering would change the arrival (a Mountain
 * earlier in the order). For a Militia of two units it is the first unit's
 * arrival.
 */
export interface RewardArrivalPreviewV7 {
  readonly cityId: CityId;
  readonly reward: RewardIdV7;
  readonly role: UnitRoleIdV7;
  readonly at: CoordV7 | null;
  readonly pushedUnitId: UnitId | null;
  readonly pushTo: CoordV7 | null;
  readonly exact: boolean;
}

/**
 * The reward-arrival preview of `reward` for the viewer's own city
 * `cityId`; null for a reward that grants no unit or a city that is not the
 * viewer's. It does not ask whether the reward is on offer.
 */
export function previewRewardArrivalV7(
  view: PlayerViewV7,
  cityId: CityId,
  reward: RewardIdV7,
): RewardArrivalPreviewV7 | null {
  const viewer = view.viewer;
  const city = view.cities.find(
    (candidate) => candidate.id === cityId && candidate.ownerId === viewer.id,
  );
  const role = rewardUnitRoleV7(reward, viewer.faction);
  if (city === undefined || role === null) return null;
  const mechanics = seatRoleMechanicsV7(view, viewer.id, role);
  // The reward cell predicate (`rewardCellLegalV7`) on the view.
  const mayStand = (at: CoordV7): boolean => {
    const tile = tileAtView(view, at);
    if (tile?.explored !== true || tile.biome === null || tile.site !== null)
      return false;
    if (view.treasureChests.some((chest) => same(chest, at))) return false;
    if (
      !canEnterTerrainV7({
        terrain: tile.terrain,
        movementMode: mechanics.movementMode,
        afloat: false,
        engineering: viewer.researchedTechs.includes("ENGINEERING"),
        navigation: viewer.researchedTechs.includes("NAVIGATION"),
        mountainBorn: mechanics.mountainBorn,
        ice: false,
        iceFolk: false,
      })
    )
      return false;
    // Cooperative sharing (`pulp_wars-vfb0`, 7r150): the Move's rule.
    if (publicAlliedTileClosed(view, viewer.id, tile)) return false;
    return !publicTileOccupiedV7(view, at);
  };
  const occupant = view.units.find(
    (unit) => unit.hp > 0 && same(unit.at, city.at),
  );
  // The push predicate (`rewardPushLegalV7`, the Push conditions) on the
  // view.
  const own = occupant?.ownerId === viewer.id;
  const occupantMayStand =
    (engineering: boolean) =>
    (at: CoordV7): boolean => {
      if (
        occupant === undefined ||
        occupant.form === "EGG" ||
        isNeutralOwnerV7(occupant.ownerId) ||
        unitIsImmovableV7(view, occupant) ||
        unitIsUnstoppableV7(occupant)
      )
        return false;
      const tile = tileAtView(view, at);
      if (tile?.explored !== true || tile.site !== null) return false;
      if (view.treasureChests.some((chest) => same(chest, at))) return false;
      if (
        !canEnterTerrainV7({
          terrain: tile.terrain,
          movementMode: unitMovementModeV7(view, occupant),
          afloat: isAfloatFormV7(occupant.form),
          ice: isIceAtV7(view, at),
          iceFolk: unitKindWalksIceV7(view, occupant),
          engineering,
          navigation: own && viewer.researchedTechs.includes("NAVIGATION"),
          mountainBorn: unitIsMountainBornV7(view, occupant),
        })
      )
        return false;
      if (publicAlliedTileClosed(view, occupant.ownerId, tile)) return false;
      return !publicTileOccupiedV7(view, at, occupant.id);
    };
  const arrivalFor = (engineering: boolean) =>
    rewardArrivalV7({
      center: city.at,
      occupant: occupant ?? null,
      pushes: true,
      tiles: view.board.tiles.map((tile) => tile.at),
      occupantMayStand: occupantMayStand(engineering),
      mayStand,
      cityTerritory: (at) => {
        const tile = tileAtView(view, at);
        return tile?.explored === true && tile.territoryCityId === city.id;
      },
    });
  const arrival = arrivalFor(
    own && viewer.researchedTechs.includes("ENGINEERING"),
  );
  const withEngineering = own ? arrival : arrivalFor(true);
  const sameAt = (left: CoordV7 | null, right: CoordV7 | null): boolean =>
    left === null || right === null ? left === right : same(left, right);
  return {
    cityId,
    reward,
    role,
    at: arrival.at,
    pushedUnitId: arrival.pushedUnitId,
    pushTo: arrival.pushTo,
    exact:
      sameAt(arrival.at, withEngineering.at) &&
      sameAt(arrival.pushTo, withEngineering.pushTo),
  };
}

/**
 * Map curiosities round 2 (section 32.5): the movement query's gate marks:
 * every offered `MOVE` destination of the own unit `unitId` that is a gate,
 * with its exit and its gate preview, in (y, x) order of the gates.
 */
export function queryGateDestinationsV7(
  view: PlayerViewV7,
  unitId: UnitId,
): readonly GatePreviewV7[] {
  if (!view.curiosities.some((curiosity) => curiosity.kind === "GATE"))
    return [];
  const destinations = new Map<string, CoordV7>();
  for (const command of queryPlayerCommandsV7(view))
    if (command.kind === "MOVE" && command.unitId === unitId) {
      const at = command.path.at(-1);
      if (at !== undefined && gateAtV7(view.curiosities, at) !== null)
        destinations.set(curiosityKeyV7(at), at);
    }
  return [...destinations.values()]
    .sort((left, right) => left.y - right.y || left.x - right.x)
    .flatMap((at) => {
      const preview = previewGateV7(view, unitId, at);
      return preview === null ? [] : [preview];
    });
}

/**
 * Observation-safe exact preview for an offered attack. The Ice Folk
 * revision: `options.assumeTargetChilled` evaluates the attack as if the
 * target had a Chill entry (section 11).
 */
export function queryCombatPreviewV7(
  view: PlayerViewV7,
  attackerId: UnitId,
  targetUnitId: UnitId,
  options?: CombatOptionsV7,
): PublicCombatPreviewV7 | null;
export function queryCombatPreviewV7(
  state: GameStateV7,
  viewerId: PlayerId,
  attackerId: UnitId,
  targetUnitId: UnitId,
  options?: CombatOptionsV7,
): PublicCombatPreviewV7 | null;
export function queryCombatPreviewV7(
  input: GameStateV7 | PlayerViewV7,
  viewerOrAttacker: PlayerId | UnitId,
  attackerOrTarget: UnitId,
  maybeTarget?: UnitId | CombatOptionsV7,
  maybeOptions?: CombatOptionsV7,
): PublicCombatPreviewV7 | null {
  const stateForm = typeof maybeTarget === "number";
  const view = stateForm
    ? asView(input, viewerOrAttacker as PlayerId)
    : (input as PlayerViewV7);
  const attackerId = stateForm
    ? attackerOrTarget
    : (viewerOrAttacker as UnitId);
  const targetUnitId = stateForm ? (maybeTarget as UnitId) : attackerOrTarget;
  const options = stateForm
    ? (maybeOptions ?? {})
    : ((maybeTarget as CombatOptionsV7 | undefined) ?? {});
  if (!publicCommandOfferingAllowedV7(view)) return null;
  const preview = publicCombatPreview(view, attackerId, targetUnitId, options);
  // Map curiosities (section 10.4): an attack on a visible Monster says
  // whether the attacker will be in its reach on its next turn.
  if (
    preview === null ||
    !view.monsters.some((entry) => entry.unitId === targetUnitId)
  )
    return preview;
  const attacker = view.units.find((unit) => unit.id === attackerId);
  // Round 2 (section 32.5): a guard answers through any guard of its camp
  // (the attack makes the attacker a provoker of the camp); Bigfoot never.
  const entry = view.monsters.find((other) => other.unitId === targetUnitId);
  const answering =
    entry === undefined || entry.breed === "BIGFOOT"
      ? []
      : // The Cultists (`pulp_wars-mch9.6`): an Unbound daemon answers
        // alone, like the Spider (its reach is its next rampage's).
        // (`pulp_wars-mch9.8`: and so does a Tentacle.)
        // Round 3, bead B (section 10.4): the Sea Serpent answers alone.
        entry.breed === "GIANT_SPIDER" ||
          entry.breed === "SEA_SERPENT" ||
          isWildBreedV7(entry.breed)
        ? [entry]
        : view.monsters.filter(
            (other) =>
              other.breed !== "GIANT_SPIDER" &&
              other.breed !== "BIGFOOT" &&
              !isWildBreedV7(other.breed) &&
              same(other.home, entry.home),
          );
  const reach = answering.flatMap(
    (other) => previewMonsterV7(view, other.unitId)?.reachTiles ?? [],
  );
  return {
    ...preview,
    monsterRetaliates:
      attacker !== undefined &&
      !preview.defenderDies &&
      !preview.attackerDies &&
      reach.some((at) => same(at, attacker.at)),
  };
}

/**
 * Revision 17 public explosion preview entry. `unitId` is null for a Zombie
 * that rises during the previewed command (its ID does not exist yet).
 * `friendly` means owned by the viewer or an ally.
 */
export interface ExplosionPreviewResultV7 {
  readonly unitId: UnitId | null;
  readonly ownerId: PlayerId;
  readonly at: CoordV7;
  /** HP damage. */
  readonly damage: number;
  readonly dies: boolean;
  readonly friendly: boolean;
  /** The Martian revision: what the victim's Shield absorbs of the blast. */
  readonly shieldDamage: number;
}

/** One previewed explosion of a chain, in resolution order. */
export interface ExplosionPreviewV7 {
  readonly unitId: UnitId;
  readonly ownerId: PlayerId;
  readonly role: UnitRoleIdV7;
  readonly at: CoordV7;
  readonly cause: ExplosionCauseV7;
  readonly wave: number;
  readonly damage: number;
  readonly results: readonly ExplosionPreviewResultV7[];
  readonly fieldDefenseDestroyed: readonly CoordV7[];
}

/**
 * Totals over every previewed explosion relative to the viewer (friendly is
 * own or allied; the Kaboom unit itself is never a result). `plunderCoins`
 * is the viewer's Plunder from its own units' blasts (0 without Plunder).
 */
export interface ExplosionPreviewTotalsV7 {
  readonly hostileDamage: number;
  readonly hostileKills: number;
  readonly friendlyDamage: number;
  readonly friendlyKills: number;
  readonly plunderCoins: number;
}

export interface ExplosionChainPreviewV7 {
  readonly explosions: readonly ExplosionPreviewV7[];
  readonly totals: ExplosionPreviewTotalsV7;
  readonly friendlyFire: boolean;
  /**
   * True when a previewed blast area (or, for an attack, the splash ring
   * or an unknown Push destination the chain depends on) includes a cell the
   * viewer has not explored; otherwise the preview equals the resolution.
   */
  readonly touchesUnexplored: boolean;
}

export interface KaboomPreviewV7 extends ExplosionChainPreviewV7 {
  readonly unitId: UnitId;
  readonly at: CoordV7;
}

export interface AttackExplosionsPreviewV7 extends ExplosionChainPreviewV7 {
  readonly attackerId: UnitId;
  readonly targetUnitId: UnitId;
}

/**
 * Revision 17 section 9 Kaboom preview: null unless `KABOOM` is offered;
 * otherwise the chain the Kaboom sets off, computed from the viewer's visible
 * units only. The first blast is always exact (its owner explored the whole
 * area); with `touchesUnexplored: false` the whole preview is exact.
 */
export function previewKaboomV7(
  view: PlayerViewV7,
  unitId: UnitId,
): KaboomPreviewV7 | null;
export function previewKaboomV7(
  state: GameStateV7,
  viewerId: PlayerId,
  unitId: UnitId,
): KaboomPreviewV7 | null;
export function previewKaboomV7(
  input: GameStateV7 | PlayerViewV7,
  viewerOrUnit: PlayerId | UnitId,
  maybeUnit?: UnitId,
): KaboomPreviewV7 | null {
  const view =
    maybeUnit === undefined
      ? (input as PlayerViewV7)
      : asView(input, viewerOrUnit as PlayerId);
  const unitId = maybeUnit ?? (viewerOrUnit as UnitId);
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "KABOOM" && command.unitId === unitId,
    )
  )
    return null;
  const exploder = view.units.find((unit) => unit.id === unitId);
  if (exploder === undefined) return null;
  const simulation = createPublicChainSimulationV7(view);
  const units = view.units
    .filter((unit) => unit.id !== exploder.id)
    .map(simulation.blastUnit);
  // Death first, then the bang: a Bitten Kaboom unit rises on its tile.
  const rising = simulation.rise(simulation.blastUnit(exploder));
  if (rising !== null) units.push(rising);
  return {
    unitId,
    at: exploder.at,
    ...simulation.run(units, [
      { unit: simulation.blastUnit(exploder), cause: "KABOOM" },
    ]),
  };
}

/** Tuning 3: the previewed explosion of an offered Blast Mountain. */
export interface BlastMountainPreviewV7 extends ExplosionChainPreviewV7 {
  readonly at: CoordV7;
  /**
   * Tuning 5 (`pulp_wars-w49.4`): the viewer's unit that sets the charge
   * and is not hit (`blastSetterV7`), or null.
   */
  readonly setterUnitId: UnitId | null;
}

/**
 * Tuning 3 (`pulp_wars-w49.3`): the explosion an offered `BLAST_MOUNTAIN` on
 * `at` would set off, computed from the viewer's visible units like a
 * Kaboom preview: every unit on the tile and around it takes
 * `BLAST_MOUNTAIN_DAMAGE_V7`, and exploding units it kills chain on. Null
 * when the command is not offered. The explosion's `unitId` is the charge's
 * provisional ID (0); the resolution allocates a fresh one.
 */
export function previewBlastMountainV7(
  view: PlayerViewV7,
  at: CoordV7,
): BlastMountainPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === "BLAST_MOUNTAIN" && same(command.at, at),
    )
  )
    return null;
  const simulation = createPublicChainSimulationV7(view);
  const units = view.units.map(simulation.blastUnit);
  // The viewer's own units are always visible, so the setter is exact.
  const setter = blastSetterV7(units, view.viewer.id, at);
  return {
    at,
    setterUnitId: setter?.id ?? null,
    ...simulation.run(units, [
      {
        unit: {
          id: 0 as UnitId,
          ownerId: view.viewer.id,
          role: "FIGHTER",
          form: "LAND",
          at,
          hp: 0,
        },
        cause: "BLAST",
        spared: setter?.id,
      },
    ]),
  };
}

/**
 * Revision 17 section 9: the death blasts an offered attack would set off
 * (the exploding units among the defender, the splash victims, and the
 * attacker, after the attack's deaths, risings, advance, and Push), or an
 * empty chain; null when the attack is not offered. Public information only.
 */
export function previewAttackExplosionsV7(
  view: PlayerViewV7,
  attackerId: UnitId,
  targetUnitId: UnitId,
): AttackExplosionsPreviewV7 | null;
export function previewAttackExplosionsV7(
  state: GameStateV7,
  viewerId: PlayerId,
  attackerId: UnitId,
  targetUnitId: UnitId,
): AttackExplosionsPreviewV7 | null;
export function previewAttackExplosionsV7(
  input: GameStateV7 | PlayerViewV7,
  viewerOrAttacker: PlayerId | UnitId,
  attackerOrTarget: UnitId,
  maybeTarget?: UnitId,
): AttackExplosionsPreviewV7 | null {
  const view =
    maybeTarget === undefined
      ? (input as PlayerViewV7)
      : asView(input, viewerOrAttacker as PlayerId);
  const attackerId =
    maybeTarget === undefined ? (viewerOrAttacker as UnitId) : attackerOrTarget;
  const targetUnitId = maybeTarget ?? attackerOrTarget;
  if (!publicCommandOfferingAllowedV7(view)) return null;
  const preview = publicCombatPreviewCore(view, attackerId, targetUnitId);
  if (preview === null) return null;
  const chain = publicAttackChainV7(view, preview);
  return { attackerId, targetUnitId, ...chain.preview };
}

/**
 * Full-strength risings (`pulp_wars-1uof`, 7r139): the HP the viewer's Raise
 * Dead Skeletons rise with: 5, or whole with Grave Rites (its own tree and
 * research).
 */
export function viewerRaisedSkeletonHpV7(view: PlayerViewV7): number {
  return raisedSkeletonHpV7(
    technologyCapabilitiesV7(view.viewer.researchedTechs, view.viewer.faction)
      .wholeSkeletons,
    effectiveRoleRuleV7("FIGHTER", view.viewer.faction).maxHp,
  );
}

/**
 * Full-strength risings (`pulp_wars-1uof`, 7r139): the HP a new Zombie of
 * `ownerId` rises with as far as the viewer knows: the viewer's own (12, or
 * whole with Pestilence); another seat's research is hidden, so its base
 * {@link INFECT_RISING_HP_V7} (12). The Normal AI's values read it.
 */
export function knownZombieRisingHpV7(
  view: PlayerViewV7,
  ownerId: PlayerId,
): number {
  return ownerId === view.viewer.id
    ? zombieRisingHpV7(
        wholeZombiesV7([view.viewer], ownerId),
        seatRoleRuleV7(view, ownerId, "GUARD").maxHp,
      )
    : INFECT_RISING_HP_V7;
}

/** Revision 13 Raise Dead preview: the Graves that rise, in (y, x) order. */
export interface RaiseDeadPreviewV7 {
  readonly graves: readonly CoordV7[];
  /**
   * Full-strength risings (`pulp_wars-1uof`, 7r139): the HP each Skeleton
   * rises with (5, or its whole 10 with Grave Rites).
   */
  readonly hp: number;
}

/**
 * Observation-safe exact Raise Dead preview (section 6.2): null unless the
 * command is offered. A raiser's neighbours are always explored by its
 * owner, so the preview equals the resolution.
 */
export function previewRaiseDeadV7(
  view: PlayerViewV7,
  unitId: UnitId,
): RaiseDeadPreviewV7 | null;
export function previewRaiseDeadV7(
  state: GameStateV7,
  viewerId: PlayerId,
  unitId: UnitId,
): RaiseDeadPreviewV7 | null;
export function previewRaiseDeadV7(
  input: GameStateV7 | PlayerViewV7,
  viewerOrUnit: PlayerId | UnitId,
  maybeUnit?: UnitId,
): RaiseDeadPreviewV7 | null {
  const view =
    maybeUnit === undefined
      ? (input as PlayerViewV7)
      : asView(input, viewerOrUnit as PlayerId);
  const unitId = maybeUnit ?? (viewerOrUnit as UnitId);
  const unit = offeredGraveActor(view, "RAISE_DEAD", unitId);
  return unit === null
    ? null
    : {
        graves: raiseDeadGravesV7(
          view.graves,
          allOwnedUnitsV7(view),
          unit.at,
          barricadesOfV7(view),
        ),
        // The raiser is the viewer: its own technologies decide.
        hp: viewerRaisedSkeletonHpV7(view),
      };
}

/** Revision 13 Devour preview; `amount` may be 0. */
export interface DevourPreviewV7 {
  readonly at: CoordV7;
  readonly amount: number;
  readonly hpAfter: number;
}

/**
 * Exact Devour preview (section 6.3): null unless the command is offered. The
 * Ghoul and its tile are its owner's, so the preview equals the resolution.
 */
export function previewDevourV7(
  view: PlayerViewV7,
  unitId: UnitId,
): DevourPreviewV7 | null;
export function previewDevourV7(
  state: GameStateV7,
  viewerId: PlayerId,
  unitId: UnitId,
): DevourPreviewV7 | null;
export function previewDevourV7(
  input: GameStateV7 | PlayerViewV7,
  viewerOrUnit: PlayerId | UnitId,
  maybeUnit?: UnitId,
): DevourPreviewV7 | null {
  const view =
    maybeUnit === undefined
      ? (input as PlayerViewV7)
      : asView(input, viewerOrUnit as PlayerId);
  const unitId = maybeUnit ?? (viewerOrUnit as UnitId);
  const unit = offeredGraveActor(view, "DEVOUR", unitId);
  return unit === null
    ? null
    : { at: unit.at, amount: unit.maxHp - unit.hp, hpAfter: unit.maxHp };
}

function offeredGraveActor(
  view: PlayerViewV7,
  kind: "RAISE_DEAD" | "DEVOUR",
  unitId: UnitId,
): PlayerViewV7["units"][number] | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) => command.kind === kind && command.unitId === unitId,
    )
  )
    return null;
  return view.units.find((unit) => unit.id === unitId) ?? null;
}

/** Revision 19 section 10: the laying preview of one role in one city. */
export interface LayEggPreviewV7 {
  readonly cityId: CityId;
  readonly role: UnitRoleIdV7;
  /** Printed cost minus the Arms Industry discount (minimum 1). */
  readonly cost: number;
  readonly slots: number;
  readonly usedSlots: number;
  readonly capacity: number;
  /** HP of the Egg (6, or 10 with Nesting). */
  readonly hp: number;
  /** Owner Start Turns until the Egg hatches. */
  readonly turnsToHatch: number;
  /** The legal nest tiles in (y, x) order. */
  readonly nestTiles: readonly CoordV7[];
  /** The rejection that applies with any tile, or null. */
  readonly unavailableReason:
    | "CITY_ACTION_SPENT"
    | "CITY_BESIEGED"
    | "CITY_REWARD_PENDING"
    | "TECH_REQUIRED"
    | "INVALID_TILE"
    | "CITY_CAPACITY_FULL"
    | "INSUFFICIENT_COINS"
    | null;
}

/**
 * Revision 19 `LAY_EGG` preview (section 10) for the viewer's own city and
 * an egg-laid role of the viewer's registration; null otherwise. The
 * unavailable reason follows the legality order of section 6.3. It is the
 * hatch-timing preview for a new Egg.
 */
export function previewLayEggV7(
  view: PlayerViewV7,
  cityId: CityId,
  role: UnitRoleIdV7,
): LayEggPreviewV7 | null {
  const player = view.viewer;
  const city = view.cities.find(
    (candidate) => candidate.id === cityId && candidate.ownerId === player.id,
  );
  const turnsToHatch = laidEggTurnsV7(
    role,
    player.researchedTechs,
    player.faction,
  );
  const rule = effectiveRoleRuleV7(role, player.faction);
  if (city === undefined || turnsToHatch === null || rule.cost === null)
    return null;
  const forgeDiscount = view.improvementValues.some((value) => {
    if (value.improvement !== "FORGE" || value.level <= 0) return false;
    const tile = tileAtView(view, value.at);
    return tile?.explored === true && tile.territoryCityId === city.id;
  });
  const cost = Math.max(1, rule.cost - (forgeDiscount ? 1 : 0));
  const slots = seatRoleMechanicsV7(view, player.id, role).capacitySlots;
  const usedSlots =
    allOwnedUnitsV7(view, player.id)
      .filter((unit) => unit.homeCityId === city.id)
      .reduce((sum, unit) => sum + unitCapacitySlotsV7(view, unit), 0) +
    publicSwallowedSlotsV7(view, city.id);
  const capacity = cityUnitCapacityForV7(
    city.level,
    player.researchedTechs,
    player.faction,
    cityBarracksV7(city),
  );
  const nestTiles = publicNestTilesV7(view, city);
  return {
    cityId,
    role,
    cost,
    slots,
    usedSlots,
    capacity,
    hp: laidEggHpV7(player.researchedTechs, player.faction),
    turnsToHatch,
    nestTiles,
    unavailableReason:
      city.cityActionAvailable !== true
        ? "CITY_ACTION_SPENT"
        : publicCityBesieged(view, city.at)
          ? "CITY_BESIEGED"
          : view.pendingChoices.some((choice) => choice.cityId === city.id)
            ? "CITY_REWARD_PENDING"
            : rule.technology !== null &&
                !player.researchedTechs.includes(rule.technology)
              ? "TECH_REQUIRED"
              : nestTiles.length === 0
                ? "INVALID_TILE"
                : usedSlots + slots > capacity
                  ? "CITY_CAPACITY_FULL"
                  : player.coins < cost
                    ? "INSUFFICIENT_COINS"
                    : null,
  };
}

/** Revision 19 section 10: the preview of an offered Shaman Hatch. */
export interface HatchPreviewV7 {
  readonly unitId: UnitId;
  readonly eggUnitId: UnitId;
  /** The role of the unit that appears (exhausted for this turn). */
  readonly role: UnitRoleIdV7;
  readonly at: CoordV7;
  /** The hatchling's HP: its role's full HP. */
  readonly hp: number;
  /** The Egg's remaining countdown, which the Hatch saves. */
  readonly turnsSaved: number;
}

/** Revision 19: null unless `HATCH` is offered; it equals the resolution. */
export function previewHatchV7(
  view: PlayerViewV7,
  unitId: UnitId,
  eggUnitId: UnitId,
): HatchPreviewV7 | null {
  if (
    !queryPlayerCommandsV7(view).some(
      (command) =>
        command.kind === "HATCH" &&
        command.unitId === unitId &&
        command.eggUnitId === eggUnitId,
    )
  )
    return null;
  const egg = view.units.find((unit) => unit.id === eggUnitId);
  const entry = view.eggs.find((candidate) => candidate.unitId === eggUnitId);
  if (egg === undefined || entry === undefined) return null;
  return {
    unitId,
    eggUnitId,
    role: egg.role,
    at: egg.at,
    hp: unitRoleRuleV7(view, egg).maxHp,
    turnsSaved: entry.turnsRemaining,
  };
}

/**
 * Canonical combat estimate. Revision 20: `plannedPathLength` is the run-up
 * of an attack after a planned Move of that many tiles (Charge!); without it
 * the unit's current `movedPathLength` applies.
 */
export function estimateCombatV7(
  state: GameStateV7,
  attackerId: UnitId,
  targetUnitId: UnitId,
  plannedPathLength?: number,
  options: CombatOptionsV7 = {},
): CombatPreviewV7 | null {
  const attacker = state.units.find(
    (unit) => unit.id === attackerId && unit.hp > 0,
  );
  const target = state.units.find(
    (unit) => unit.id === targetUnitId && unit.hp > 0,
  );
  if (attacker === undefined || target === undefined) return null;
  const rule = unitRoleRuleV7(state, attacker);
  const distance = Math.max(
    Math.abs(attacker.at.x - target.at.x),
    Math.abs(attacker.at.y - target.at.y),
  );
  // Revision 19: an Egg never attacks (it may be the target).
  if (
    attacker.form === "EMBARKED" ||
    attacker.form === "EGG" ||
    !rule.abilities.includes("ATTACK") ||
    distance < rule.minimumRange ||
    distance >
      attackMaximumRangeV7(
        state,
        attacker,
        tileAtV7(state.board, attacker.at),
      ) ||
    // The naval branch (sections 5.2 and 5.3): a torpedo targets only
    // units afloat, and a submerged Submarine is attacked only from an
    // adjacent tile.
    (attackIsTorpedoV7(state, attacker) && !isAfloatFormV7(target.form)) ||
    (distance > 1 && unitIsSubmergedV7(state, target))
  )
    return null;
  return calculateCombatPreviewV7(
    state,
    attackerId,
    targetUnitId,
    plannedPathLength,
    options,
  );
}

export function queryUnitStatsV7(
  input: GameStateV7 | PlayerViewV7,
  unitId: UnitId,
  viewerId?: PlayerId,
): PublicUnitStatsV7 | null {
  if ("leaderboard" in input)
    return input.unitStats.find((stats) => stats.unitId === unitId) ?? null;
  if (viewerId !== undefined) {
    const view = viewForV7(input, viewerId);
    return view.unitStats.find((stats) => stats.unitId === unitId) ?? null;
  }
  const unit = input.units.find(
    (candidate) => candidate.id === unitId && candidate.hp > 0,
  );
  return unit === undefined ? null : publicUnitStatsV7(input, unit);
}

export type PublicSelectionV7 =
  | {
      readonly kind: "UNIT";
      readonly unit: PlayerViewV7["units"][number];
      readonly stats: PublicUnitStatsV7;
    }
  | { readonly kind: "CITY"; readonly city: PlayerViewV7["cities"][number] }
  | { readonly kind: "TILE"; readonly tile: PlayerTileViewV7 };

/** Selection lookup cannot name an entity omitted from PlayerView. */
export function queryPublicSelectionV7(
  view: PlayerViewV7,
  at: CoordV7,
): PublicSelectionV7 {
  const unit = view.units.find((candidate) => same(candidate.at, at));
  if (unit !== undefined) {
    const stats = view.unitStats.find((entry) => entry.unitId === unit.id);
    if (stats === undefined) throw new RangeError("Visible unit stats missing");
    return { kind: "UNIT", unit, stats };
  }
  const city = view.cities.find((candidate) => same(candidate.at, at));
  if (city !== undefined) return { kind: "CITY", city };
  const tile = tileAtView(view, at);
  if (tile === undefined) throw new RangeError("Tile missing");
  return { kind: "TILE", tile };
}

export interface AiReadyCommandV7 {
  readonly command: CommandV7;
  readonly tuple: readonly [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ];
}

/**
 * Observation-safe deterministic candidate substrate. The policy bead fills
 * the first six scores; this boundary freezes only public tie-break fields.
 */
export function queryAiReadyCommandsV7(
  view: PlayerViewV7,
): readonly AiReadyCommandV7[] {
  // `pulp_wars-mch9.61`: a join spends no action, so a joiner is still
  // offered its other orders (each takes it out of the chant); the Normal
  // AI never gives one, so it keeps every cultist it puts into a chant.
  const commands = queryPlayerCommandsV7(view);
  const ready =
    view.cult.rituals.length === 0
      ? commands
      : commands.filter(
          (command) =>
            chantsLeftByCommandV7(view.cult.rituals, view.viewer.id, command)
              .length === 0,
        );
  return ready.map((command) => {
    const target = publicCommandTarget(view, command);
    const primary =
      "unitId" in command
        ? command.unitId
        : "cityId" in command
          ? command.cityId
          : 0;
    const content =
      command.kind === "RESEARCH"
        ? TECHNOLOGY_IDS_V7.indexOf(command.tech)
        : command.kind === "TRAIN" ||
            command.kind === "LAY_EGG" ||
            command.kind === "HIRE"
          ? UNIT_ROLE_IDS_V7.indexOf(command.role)
          : command.kind === "CHOOSE_CITY_REWARD"
            ? REWARD_IDS_V7.indexOf(command.reward)
            : command.kind === "BUILD_MONUMENT"
              ? ACHIEVEMENT_IDS_V7.indexOf(command.achievement)
              : "targetUnitId" in command
                ? command.targetUnitId
                : command.kind === "HATCH"
                  ? command.eggUnitId
                  : command.kind === "BEAM_DOWN" || command.kind === "TOSS"
                    ? command.passengerUnitId
                    : 0;
    return {
      command,
      tuple: [
        0,
        0,
        0,
        0,
        0,
        0,
        -COMMAND_KIND_ORDER_V7.indexOf(command.kind),
        -target.y,
        -target.x,
        -primary,
        -content,
      ],
    };
  });
}

/** Geometry-safe threat envelope for movement plus attack range. */
export function queryThreatenedTilesV7(
  input: GameStateV7 | PlayerViewV7,
  unitId: UnitId,
  viewerId?: PlayerId,
): readonly CoordV7[] {
  const view =
    "leaderboard" in input
      ? input
      : viewForV7(input, viewerId ?? input.humanPlayerId);
  const unit = view.units.find(
    (candidate) => candidate.id === unitId && candidate.hp > 0,
  );
  // The Dwarf revision section 14: a mound's eruption ring and surfacing
  // reach (Move 1 and an attack): the tiles within 2 of its tile.
  const mound = view.burrowed.find((entry) => entry.unit.id === unitId);
  if (unit === undefined && mound !== undefined)
    return tilesWithinV7(view, mound.unit.at, 1, 2);
  // Revision 19 section 6.2: an Egg threatens nothing.
  if (unit === undefined || unit.form === "EGG") return [];
  // Map curiosities (section 10.4): a Monster threatens exactly its
  // provoke tiles (a unit there is attacked unless something weaker is in
  // reach); standing in its reach without provoking it is safe.
  // Round 2 (section 32.5): a guard threatens its provoke tiles within its
  // reach; Bigfoot threatens nothing.
  if (isNeutralOwnerV7(unit.ownerId)) {
    const preview = previewMonsterV7(view, unit.id);
    if (preview === null || preview.breed === "BIGFOOT") return [];
    // Round 3, bead B (section 10.4): the Sea Serpent, like the Spider.
    if (preview.breed === "GIANT_SPIDER" || preview.breed === "SEA_SERPENT")
      return preview.provokeTiles;
    return preview.provokeTiles.filter((at) =>
      preview.reachTiles.some((tile) => same(tile, at)),
    );
  }
  // Ice Folk Freeze (`pulp_wars-w49.37`): a Frozen unit cannot move or act
  // on its owner's next turn, so it threatens nothing.
  if (unitIsFrozenV7(view, unit)) return [];
  const rule = unitRoleRuleV7(view, unit);
  // The Candy revision section 13: a Crashed unit has no attack reach, nor
  // has a Rushed one (it will be Crashed on its next turn) unless Home Sweet
  // Home spares it where it stands; every other Candy unit that could Rush
  // threatens its Rushed reach (Move + 1).
  const rushPhase = sugarRushPhaseV7(view, unit.id);
  if (
    rushPhase === "CRASHED" ||
    (rushPhase === "RUSHED" && !publicHomeSweetHomeSparesV7(view, unit))
  )
    return [];
  // Themed naval branches (`pulp_wars-5ti.21`): a Candy ship too, with
  // Sugar Sails (the viewer's own research for its own ship; another
  // seat's is private and assumed, as the Ram is).
  const reachView =
    rule.abilities.includes("SUGAR_RUSH") &&
    (unit.form === "LAND" ||
      (unit.form === "NAVAL" &&
        (unit.ownerId !== view.viewer.id ||
          unitCapabilitiesV7(view, unit, view.viewer.researchedTechs)
            .sugarSails)))
      ? viewWithRushV7(view, unit.id)
      : view;
  // The Dwarf revision section 14: a Gyrocopter's bombing reach (no
  // ordinary attack): every tile within 2 of its tile.
  if (
    unit.form === "LAND" &&
    rule.abilities.includes("BOMB_RUN") &&
    !rule.abilities.includes("ATTACK")
  )
    return tilesWithinV7(view, unit.at, 1, BOMB_RANGE_V7);
  // Revision 13: a Banshee threatens Chebyshev 1-2 around each reachable tile.
  const wail = rule.abilities.includes("WAIL");
  // Revision 17: a goblin-crewed land unit may Kaboom after moving, so it
  // also threatens every tile within Chebyshev 1 of a tile it can reach.
  const kaboom = unit.form === "LAND" && rule.abilities.includes("KABOOM");
  // `pulp_wars-0ao.15`: landing ends the activation, so an embarked unit has
  // no same-turn Kaboom reach from its landing cells.
  if (!rule.abilities.includes("ATTACK") && !wail) return [];
  const minimumRange = kaboom ? 0 : wail ? 1 : rule.minimumRange;
  const maximumRange = wail ? WAIL_RADIUS_V7 : rule.range;
  // The Martian revision: a land-form walker that ends a Move on water
  // self-launches and cannot attack from there, so its water destinations
  // are not attack origins (a flyer stays in the air, `pulp_wars-7pi5`). Themed naval branches (`pulp_wars-5ti.19`): nor
  // are a Hover Pods foot unit's (its launch tiles).
  const machine = publicUnitLaunchesV7(view, unit);
  // The Ice Folk revision section 11: the reach includes Glide on known
  // Snow and ice, Mountain-born paths, and Prowl (the public movement query), and a
  // Yeti reaches 2 from every Mountain origin (Rockfall).
  const origins = [
    unit.at,
    ...reachablePlayerMovementPathsV7(reachView, unit)
      .map((path) => path.destination)
      .filter((at) => {
        if (!machine) return true;
        const tile = tileAtView(view, at);
        // The frozen sea: a machine that ends on ice stands there.
        return (
          tile?.explored !== true || tile.biome !== null || isIceAtV7(view, at)
        );
      }),
  ];
  const rangeFrom = (origin: CoordV7): number => {
    if (wail) return maximumRange;
    const tile = tileAtView(view, origin);
    return attackMaximumRangeV7(
      view,
      unit,
      tile?.explored === true ? tile : undefined,
    );
  };
  // The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md sections 5.2
  // and 5.3): a Submarine threatens only units afloat, so never an explored
  // land tile; and an attack reaches a tile that holds a visible submerged
  // Submarine of another owner only from an adjacent tile (a Wail is not an
  // attack and keeps its reach).
  const torpedo = attackIsTorpedoV7(view, unit);
  const submergedKeys = wail
    ? new Set<string>()
    : new Set(
        view.units
          .filter(
            (candidate) =>
              candidate.hp > 0 &&
              candidate.ownerId !== unit.ownerId &&
              unitIsSubmergedV7(view, candidate),
          )
          .map((candidate) => tileKeyV7(candidate.at)),
      );
  const direct = view.board.tiles
    .filter(
      (tile) =>
        !torpedo ||
        !tile.explored ||
        tile.terrain === "SHALLOW_WATER" ||
        tile.terrain === "DEEP_WATER",
    )
    .map((tile) => tile.at)
    .filter((at) => {
      const cap = submergedKeys.has(tileKeyV7(at)) ? 1 : Infinity;
      return origins.some((origin) => {
        const distance = Math.max(
          Math.abs(origin.x - at.x),
          Math.abs(origin.y - at.y),
        );
        return (
          distance >= minimumRange &&
          distance <= Math.min(cap, rangeFrom(origin))
        );
      });
    });
  return [...new Map(direct.map((at) => [tileKeyV7(at), at])).values()].sort(
    (a, b) => a.y - b.y || a.x - b.x,
  );
}

/** The board tiles at Chebyshev distance `minimum` to `maximum`, in (y, x). */
function tilesWithinV7(
  view: PlayerViewV7,
  center: CoordV7,
  minimum: number,
  maximum: number,
): readonly CoordV7[] {
  return view.board.tiles
    .map((tile) => tile.at)
    .filter((at) => {
      const distance = chebyshev(at, center);
      return distance >= minimum && distance <= maximum;
    })
    .sort((left, right) => left.y - right.y || left.x - right.x);
}

function primaryUsedForQuery(unit: Pick<UnitStateV7, "activation">): boolean {
  return (
    unit.activation.attacked ||
    unit.activation.recovered ||
    unit.activation.captured ||
    unit.activation.specialActed
  );
}

export interface CityValueDeltaV7 {
  readonly cityId: CityId;
  readonly delta: number;
}
export interface EconomicPreviewV7 {
  readonly at: CoordV7;
  readonly cost: number;
  /**
   * The Coins the action pays at once (`pulp_wars-5ti.14`): Gather Pearls
   * `GATHER_PEARLS_V7.coinsReceived` (10), Clear Forest 1, a building that
   * clears a Forest 1 (`pulp_wars-h0xx`, 7r106), otherwise 0.
   */
  readonly coinsReceived: number;
  /**
   * Building placement (`pulp_wars-h0xx`, 7r106): true when the build stands
   * on a Forest and clears it (as Clear Forest does) on its way.
   */
  readonly clearsForest: boolean;
  /**
   * The visible resource the build uses up (Fruit, Fertile Ground, or Game
   * on land, Fish or Pearls on ice, under a building that does not keep it;
   * 7r106), or null.
   */
  readonly resourceConsumed: ConsumableResourceV7 | null;
  readonly ownerCityId: CityId | null;
  readonly populationDeltaByCity: readonly CityValueDeltaV7[];
  readonly coinIncomeDeltaByCity: readonly CityValueDeltaV7[];
  readonly resultingContribution: number;
  readonly outputTransitions: readonly EconomicOutputTransitionV7[];
  readonly resourceRestored:
    "FERTILE_GROUND" | "ORE" | "UNKNOWN_RESOURCE" | null;
  readonly levelsReached: readonly number[];
  readonly distinctTypes: readonly ImprovementIdV7[];
  readonly distinctFamilies: readonly EconomicFamilyV7[];
  readonly contributingTiles: readonly CoordV7[];
  readonly oppositePairAxes: readonly OppositePairAxisV7[];
  readonly capitalRoadConnected: boolean;
  readonly buildingLimitReached: false;
  readonly complete: true;
}
export interface EconomicOutputTransitionV7 {
  readonly at: CoordV7;
  readonly improvement: ImprovementIdV7;
  readonly measure: "POPULATION" | "COIN_INCOME";
  readonly before: number;
  readonly after: number;
  readonly change: "CREATED" | "REMOVED" | "OUTAGE" | "RESUMED" | "CHANGED";
}
export type EconomicPreviewResultV7 =
  | { readonly ok: true; readonly preview: EconomicPreviewV7 }
  | { readonly ok: false; readonly error: "NOT_OFFERED" };

export function previewEconomicV7(
  view: PlayerViewV7,
  command: CommandV7,
): EconomicPreviewResultV7;
export function previewEconomicV7(
  state: GameStateV7,
  viewerId: PlayerId,
  command: CommandV7,
): EconomicPreviewResultV7;
export function previewEconomicV7(
  input: GameStateV7 | PlayerViewV7,
  viewerOrCommand: PlayerId | CommandV7,
  maybeCommand?: CommandV7,
): EconomicPreviewResultV7 {
  const view =
    maybeCommand === undefined
      ? (input as PlayerViewV7)
      : asView(input, viewerOrCommand as PlayerId);
  const command = maybeCommand ?? (viewerOrCommand as CommandV7);
  if (!("at" in command) || !TILE_KINDS.includes(command.kind as never))
    return NO_ECONOMIC_PREVIEW_V7;
  let cachedForView = PUBLIC_ECONOMIC_PREVIEWS.get(view);
  if (cachedForView === undefined) {
    cachedForView = new Map();
    PUBLIC_ECONOMIC_PREVIEWS.set(view, cachedForView);
  }
  const cacheKey = commandTextV7(command);
  const cached = cachedForView.get(cacheKey);
  if (cached !== undefined) return cached;
  if (
    queryPlayerCommandsV7(view).some(
      (candidate) =>
        candidate.kind === command.kind &&
        "at" in candidate &&
        same(candidate.at, command.at),
    )
  ) {
    const reuseKey = publicEconomicPreviewFactKeyV7(view);
    const reused = PUBLIC_ECONOMIC_PREVIEW_REUSE.get(reuseKey)?.get(cacheKey);
    if (reused !== undefined) {
      const result = cloneEconomicPreviewResultV7(reused);
      cachedForView.set(cacheKey, result);
      return result;
    }
  }
  const result = calculatePublicEconomicPreviewV7(view, command);
  cachedForView.set(cacheKey, result);
  if (result.ok) {
    const reuseKey = publicEconomicPreviewFactKeyV7(view);
    let byCommand = PUBLIC_ECONOMIC_PREVIEW_REUSE.get(reuseKey);
    if (byCommand === undefined) {
      byCommand = new Map();
      PUBLIC_ECONOMIC_PREVIEW_REUSE.set(reuseKey, byCommand);
      if (PUBLIC_ECONOMIC_PREVIEW_REUSE.size > PUBLIC_PLANNING_REUSE_LIMIT) {
        const oldest = PUBLIC_ECONOMIC_PREVIEW_REUSE.keys().next().value;
        if (oldest !== undefined) PUBLIC_ECONOMIC_PREVIEW_REUSE.delete(oldest);
      }
    }
    byCommand.set(cacheKey, cloneEconomicPreviewResultV7(result));
    if (byCommand.size > PUBLIC_ECONOMIC_PREVIEWS_PER_KEY_V7) {
      const oldest = byCommand.keys().next().value;
      if (oldest !== undefined) byCommand.delete(oldest);
    }
  }
  return result;
}

const NO_ECONOMIC_PREVIEW_V7: EconomicPreviewResultV7 = Object.freeze({
  ok: false,
  error: "NOT_OFFERED",
});

function cloneEconomicPreviewResultV7(
  value: EconomicPreviewResultV7,
): EconomicPreviewResultV7 {
  return JSON.parse(JSON.stringify(value)) as EconomicPreviewResultV7;
}

function calculatePublicEconomicPreviewV7(
  view: PlayerViewV7,
  command: CommandV7,
): EconomicPreviewResultV7 {
  if (!("at" in command) || !TILE_KINDS.includes(command.kind as never))
    return { ok: false, error: "NOT_OFFERED" };
  const offered = queryPlayerCommandsV7(view).some(
    (candidate) =>
      candidate.kind === command.kind &&
      "at" in candidate &&
      same(candidate.at, command.at),
  );
  if (!offered || !publicEconomicPreviewExact(view, command))
    return { ok: false, error: "NOT_OFFERED" };
  const tile = tileAtView(view, command.at);
  const neutralRoad =
    command.kind === "BUILD_ROAD" &&
    tile?.explored === true &&
    tile.territoryCityId === null &&
    tile.territoryOwnerId === null;
  // Tuning 4 (`pulp_wars-w49.3`): a Blast Mountain outside the viewer's
  // territory has an exact preview too: its price and no city change.
  const foreignBlast =
    command.kind === "BLAST_MOUNTAIN" &&
    tile?.explored === true &&
    tile.territoryOwnerId !== view.viewer.id;
  if (
    tile?.explored !== true ||
    (tile.territoryCityId === null && !neutralRoad && !foreignBlast)
  )
    return { ok: false, error: "NOT_OFFERED" };
  const city = foreignBlast
    ? undefined
    : view.cities.find((candidate) => candidate.id === tile.territoryCityId);
  if (city === undefined && !neutralRoad && !foreignBlast)
    return { ok: false, error: "NOT_OFFERED" };
  const beforeGraph = publicEconomyGraph(view);
  const basic =
    BASIC_ECONOMIC_ACTIONS_V7[command.kind as BasicEconomicCommandKindV7];
  const spatial =
    SPATIAL_ECONOMIC_ACTIONS_V7[command.kind as SpatialEconomicCommandKindV7];
  const improvement =
    command.kind === "BUILD_PORT"
      ? ("PORT" as const)
      : command.kind === "BUILD_SHIPYARD"
        ? ("SHIPYARD" as const)
        : command.kind === "BUILD_ICE_FORTRESS"
          ? ("ICE_FORTRESS" as const)
          : (basic?.improvement ?? spatial?.improvement ?? null);
  const cost =
    basic?.cost ??
    spatial?.cost ??
    (command.kind === "GATHER_PEARLS"
      ? GATHER_PEARLS_V7.cost
      : command.kind === "BUILD_PORT"
        ? 4
        : command.kind === "BUILD_SHIPYARD" ||
            command.kind === "BUILD_ICE_FORTRESS"
          ? 5
          : command.kind === "BUILD_ROAD"
            ? 2
            : command.kind === "REPLANT_FOREST"
              ? 4
              : command.kind === "CULTIVATE_FOREST"
                ? 4
                : command.kind === "BLAST_MOUNTAIN"
                  ? 3
                  : 0);
  const afterGraph = graphAfterTileCommandV7(view, beforeGraph, command, tile);
  if (afterGraph === null) return { ok: false, error: "NOT_OFFERED" };
  const evaluation =
    improvement !== null && improvement !== "PORT" && improvement !== "SHIPYARD"
      ? spatialContributionAtV7(afterGraph, command.at, improvement)
      : null;
  try {
    const populationDeltaByCity: CityValueDeltaV7[] = [];
    const coinIncomeDeltaByCity: CityValueDeltaV7[] = [];
    const levelsReached: number[] = [];
    const changesLiveGraph = economicCommandChangesLiveGraphV7(command.kind);
    if (
      changesLiveGraph &&
      (publicGraphNavalConnectivityV7(beforeGraph).ambiguous ||
        publicGraphNavalConnectivityV7(afterGraph).ambiguous)
    )
      throw new RangeError("PUBLIC_GRAPH_AMBIGUOUS");
    for (const candidate of view.cities
      .filter((value) => value.ownerId === view.viewer.id)
      .sort((left, right) => left.id - right.id)) {
      // Tuning 1 (7r46): a Blast gives its city permanent population.
      const permanentDelta =
        candidate.id !== city?.id
          ? 0
          : basic?.populationCategory === "PERMANENT"
            ? basic.population
            : command.kind === "BLAST_MOUNTAIN"
              ? BLAST_MOUNTAIN_POPULATION_V7
              : 0;
      const liveDelta = changesLiveGraph
        ? liveTotalForCityV7(afterGraph, candidate.id) -
          liveTotalForCityV7(beforeGraph, candidate.id)
        : 0;
      const delta = permanentDelta + liveDelta;
      const growth = resolvePublicCityGrowthV7(
        candidate,
        candidate.permanentPopulation + permanentDelta,
        candidate.economicPopulation + liveDelta,
      );
      const incomeDelta = changesLiveGraph
        ? publicCityIncomeV7(
            view,
            growth.city,
            marketForCityV7(afterGraph, candidate.id),
            Number(
              publicGraphNavalConnectivityV7(afterGraph).landTrade.has(
                candidate.id,
              ),
            ) * LAND_TRADE_INCOME_COINS_V7,
          ) -
          publicCityIncomeV7(
            view,
            candidate,
            marketForCityV7(beforeGraph, candidate.id),
            Number(
              publicGraphNavalConnectivityV7(beforeGraph).landTrade.has(
                candidate.id,
              ),
            ) * LAND_TRADE_INCOME_COINS_V7,
          )
        : exactIncomeDeltaWithUnchangedMarketV7(view, candidate, growth.city);
      if (incomeDelta === null) throw new RangeError("PUBLIC_GRAPH_AMBIGUOUS");
      if (delta !== 0)
        populationDeltaByCity.push({ cityId: candidate.id, delta });
      if (incomeDelta !== 0)
        coinIncomeDeltaByCity.push({
          cityId: candidate.id,
          delta: incomeDelta,
        });
      levelsReached.push(...growth.reachedLevels);
    }
    // Building placement (`pulp_wars-h0xx`, 7r106): a building on a Forest
    // clears it on its way and is paid what Clear Forest pays.
    const clearsForest =
      improvement !== null &&
      command.kind !== "CLEAR_FOREST" &&
      tile.terrain === "FOREST" &&
      improvement !== "LUMBER_CAMP";
    const immediateCoins =
      command.kind === "CLEAR_FOREST" || clearsForest
        ? CLEAR_FOREST_COINS_V7
        : command.kind === "GATHER_PEARLS"
          ? GATHER_PEARLS_V7.coinsReceived
          : 0;
    const coinsAfterAutomaticRewards =
      BigInt(view.viewer.coins) - BigInt(cost) + BigInt(immediateCoins);
    if (coinsAfterAutomaticRewards > BigInt(Number.MAX_SAFE_INTEGER))
      throw new RangeError("INTEGER_OVERFLOW");
    return {
      ok: true,
      preview: {
        at: command.at,
        cost,
        coinsReceived: immediateCoins,
        clearsForest,
        resourceConsumed:
          improvement === null
            ? null
            : resourceConsumedByBuildingV7(improvement, tile.resource),
        ownerCityId: foreignBlast ? null : tile.territoryCityId,
        populationDeltaByCity,
        coinIncomeDeltaByCity,
        resultingContribution:
          command.kind === "BUILD_PORT"
            ? // The naval branch section 5.4: 2 with the viewer's Harbours.
              publicDockPopulationV7(afterGraph, "PORT")
            : (evaluation?.population ??
              basic?.population ??
              (command.kind === "BLAST_MOUNTAIN" && !foreignBlast
                ? BLAST_MOUNTAIN_POPULATION_V7
                : 0)),
        outputTransitions: economicOutputTransitionsV7(
          view,
          beforeGraph,
          afterGraph,
          command.at,
        ),
        resourceRestored:
          command.kind === "REDEVELOP"
            ? publicRestoredResourceV7(view, tile.terrain, tile.improvement)
            : null,
        levelsReached,
        distinctTypes:
          evaluation?.distinctTypes ??
          (improvement === null ? [] : [improvement]),
        distinctFamilies: evaluation?.distinctFamilies ?? [],
        contributingTiles:
          evaluation?.contributingTiles ??
          (basic !== undefined ? [command.at] : []),
        oppositePairAxes: evaluation?.oppositePairAxes ?? [],
        capitalRoadConnected:
          (improvement === "MARKET" || command.kind === "BUILD_ROAD") &&
          publicGraphNeighborCoordsV7(afterGraph, command.at).some((at) =>
            publicGraphNavalConnectivityV7(afterGraph).roadKeys.has(
              coordKeyV7(at),
            ),
          ),
        buildingLimitReached: false,
        complete: true,
      },
    };
  } catch {
    return { ok: false, error: "NOT_OFFERED" };
  }
}

function publicEconomicPreviewExact(
  view: PlayerViewV7,
  command: Extract<CommandV7, { at: CoordV7 }>,
): boolean {
  const tile = tileAtView(view, command.at);
  const neutralRoad =
    command.kind === "BUILD_ROAD" &&
    tile?.explored === true &&
    tile.territoryCityId === null &&
    tile.territoryOwnerId === null;
  // Tuning 4: a Blast Mountain outside the viewer's territory changes none
  // of its cities, so its preview (the price) is always exact.
  if (
    tile?.explored === true &&
    command.kind === "BLAST_MOUNTAIN" &&
    tile.territoryOwnerId !== view.viewer.id
  )
    return true;
  if (
    tile?.explored !== true ||
    (tile.territoryCityId === null && !neutralRoad)
  )
    return false;
  if (neutralRoad && !view.board.tiles.every((candidate) => candidate.explored))
    return false;
  const city = view.cities.find(
    (candidate) => candidate.id === tile.territoryCityId,
  );
  if (city === undefined && !neutralRoad) return false;
  // A changed improvement can affect adjacent same-owner processors and other
  // adjacent same-owner buildings across city borders. Every
  // tile in every owned city footprint must therefore be public before a
  // canonical reducer result can be reported as an exact public preview.
  const changesImprovementGraph =
    command.kind === "REDEVELOP" ||
    command.kind === "BUILD_ROAD" ||
    command.kind === "BUILD_FARM" ||
    command.kind === "BUILD_LUMBER_CAMP" ||
    // The frozen sea redesign (`pulp_wars-5ti.26`): the Fishing Hole is a
    // contributor like the Lumber Camp (and the Ice Fortress on it,
    // `pulp_wars-tzk6`, 7r137).
    command.kind === "BUILD_FISHING_HOLE" ||
    command.kind === "BUILD_ICE_FORTRESS" ||
    command.kind === "BUILD_MINE" ||
    command.kind in SPATIAL_ECONOMIC_ACTIONS_V7;
  const ownedCities = view.cities.filter(
    (candidate) => candidate.ownerId === view.viewer.id,
  );
  const publicOwnedCityCount = view.leaderboard.find(
    (entry) => entry.isViewer,
  )?.cityCount;
  if (
    changesImprovementGraph &&
    (publicOwnedCityCount !== ownedCities.length ||
      ownedCities.some(
        (candidate) => !publicCityDevelopmentFootprintKnown(view, candidate),
      ))
  )
    return false;

  return true;
}

function economicCommandChangesLiveGraphV7(kind: CommandV7["kind"]): boolean {
  return (
    kind === "BUILD_FARM" ||
    kind === "BUILD_LUMBER_CAMP" ||
    // The frozen sea redesign (`pulp_wars-5ti.26`): the Fishing Hole's +1
    // live population (the preview reported none before, while the build
    // gave it).
    kind === "BUILD_FISHING_HOLE" ||
    kind === "BUILD_MINE" ||
    kind === "BUILD_PORT" ||
    kind === "BUILD_SHIPYARD" ||
    // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137).
    kind === "BUILD_ICE_FORTRESS" ||
    kind === "BUILD_ROAD" ||
    kind === "REDEVELOP" ||
    kind === "CULTIVATE_FOREST" ||
    kind === "BLAST_MOUNTAIN" ||
    kind in SPATIAL_ECONOMIC_ACTIONS_V7
  );
}

type PublicEconomyGraphTileV7 = EconomyGraphV7["board"]["tiles"][number] & {
  readonly explored: boolean;
  readonly terrain:
    Extract<PlayerTileViewV7, { explored: true }>["terrain"] | null;
  readonly resource:
    Extract<PlayerTileViewV7, { explored: true }>["resource"] | null;
  readonly site: "CAPITAL" | "VILLAGE" | "CITY" | null;
  readonly territoryOwnerId: PlayerId | null;
};
type PublicEconomyGraphV7 = {
  readonly board: {
    readonly width: number;
    readonly height: number;
    readonly tiles: readonly PublicEconomyGraphTileV7[];
  };
  readonly cities: PlayerViewV7["cities"];
  readonly ownerId: PlayerId;
  readonly originalCapitalCityId: CityId;
  readonly researchedTechs: PlayerViewV7["viewer"]["researchedTechs"];
  /** Revision 17: the viewer's faction resolves its technology capabilities. */
  readonly faction: PlayerViewV7["viewer"]["faction"];
  readonly activePortKeys: ReadonlySet<string>;
  /**
   * Fishing Hole links (`pulp_wars-vg5l`, 7r127): the viewer's active
   * Fishing Holes (an Ice Folk viewer's, in own territory, no visible
   * hostile unit on them), nodes of its connection network.
   */
  readonly activeFishingHoleKeys: ReadonlySet<string>;
  /**
   * Sea routes over ice only (`pulp_wars-dy2b`, 7r138): the viewer's own
   * ice (public on explored tiles), along which an Ice Folk viewer's sea
   * links run; empty for every other faction.
   */
  readonly ownIceKeys: ReadonlySet<string>;
  /**
   * Freezes ice docks (`pulp_wars-jjzz`, 7r141): the viewer's docks iced
   * over (the ice is public on explored tiles), which are shut: no node of
   * its network and no sea-link endpoint, though they keep their
   * population.
   */
  readonly shutDockKeys: ReadonlySet<string>;
  readonly resolvedPendingCityIds: ReadonlySet<CityId>;
  readonly remainingMonumentEntitlements: number;
  /** Exact predecessor when this graph mutation cannot alter trade connectivity. */
  readonly connectivitySource?: PublicEconomyGraphV7 | undefined;
  /** See `EconomyGraphV7`: the graph and the one tile that was replaced. */
  readonly changedFrom?:
    { readonly graph: PublicEconomyGraphV7; readonly at: CoordV7 } | undefined;
};

const PUBLIC_ECONOMY_GRAPHS = new WeakMap<PlayerViewV7, PublicEconomyGraphV7>();
const PUBLIC_ECONOMIC_PREVIEWS = new WeakMap<
  PlayerViewV7,
  Map<string, EconomicPreviewResultV7>
>();
const PUBLIC_SPATIAL_SCORES = new WeakMap<PlayerViewV7, Map<string, number>>();
const PUBLIC_SPATIAL_BASELINES = new WeakMap<PlayerViewV7, number>();
const PUBLIC_REDEVELOPMENT_CHANGES = new WeakMap<
  PlayerViewV7,
  Map<string, boolean>
>();
const PUBLIC_PLANNED_IMPROVEMENTS = new WeakMap<
  PlayerViewV7,
  Map<string, PublicPlannedImprovementV7 | null>
>();
const PUBLIC_ECONOMIC_POTENTIALS = new WeakMap<
  PlayerViewV7,
  readonly PublicEconomicPotentialV7[]
>();
const PUBLIC_PLANNING_FACT_KEYS = new WeakMap<PlayerViewV7, string>();
const PUBLIC_ECONOMIC_PREVIEW_FACT_KEYS = new WeakMap<PlayerViewV7, string>();
const PUBLIC_PLANNING_REUSE_LIMIT = 24;
/**
 * Previews kept per stable-fact key. `pulp_wars-z6za`: 64 until a large
 * seat offered more tile commands than that (15 cities offer 100 to 200),
 * so every decision of its turn computed most previews again; a reused
 * preview is the same result, so the size changes only the time.
 */
const PUBLIC_ECONOMIC_PREVIEWS_PER_KEY_V7 = 512;
interface PublicPlanningReuseEntryV7 {
  readonly potentials: readonly PublicEconomicPotentialV7[];
  readonly scores: ReadonlyMap<string, number>;
  readonly redevelopmentChanges: ReadonlyMap<string, boolean>;
}
const PUBLIC_PLANNING_REUSE = new Map<string, PublicPlanningReuseEntryV7>();
const PUBLIC_ECONOMIC_PREVIEW_REUSE = new Map<
  string,
  Map<string, EconomicPreviewResultV7>
>();
const PUBLIC_CITY_BESIEGED = new WeakMap<PlayerViewV7, Map<string, boolean>>();
const PUBLIC_ENEMY_OCCUPIED_TILES = new WeakMap<PlayerViewV7, Set<string>>();
const PUBLIC_CITY_DEVELOPMENT_FOOTPRINT_KNOWN = new WeakMap<
  PlayerViewV7,
  Map<CityId, boolean>
>();
const PUBLIC_GRAPH_NAVAL_CONNECTIVITY = new WeakMap<
  PublicEconomyGraphV7,
  {
    readonly network: ReadonlySet<CityId>;
    readonly landTrade: ReadonlySet<CityId>;
    readonly roadKeys: ReadonlySet<string>;
    /** `pulp_wars-5ti.12`: a sea link may run through unexplored tiles. */
    readonly ambiguous: boolean;
  }
>();

/**
 * Collision-free structural key for every public fact read by economic graph,
 * placement, spatial-score, and preview calculations. Dynamic unit details
 * are deliberately reduced to the two facts those calculations observe:
 * hostile city occupation and hostile naval occupation. No authority state is
 * available at this boundary.
 */
function publicPlanningFactKeyV7(view: PlayerViewV7): string {
  const existing = PUBLIC_PLANNING_FACT_KEYS.get(view);
  if (existing !== undefined) return existing;
  const work = createPublicPlanningFactKeyWorkV7(view);
  for (;;) {
    const progress = work.next();
    if (progress.done) return progress.value;
  }
}

function* createPublicPlanningFactKeyWorkV7(
  view: PlayerViewV7,
): Generator<void, string> {
  // One line a tile instead of an object: this text is made every decision.
  // None of these values contains a "|".
  let tiles = "";
  for (const tile of view.board.tiles) {
    // Concealed tile fields are deliberately discarded at the public boundary.
    tiles += tile.explored
      ? `${tile.at.x},${tile.at.y}|${tile.terrain}|${tile.resource}|${tile.improvement}|${tile.road}|${tile.site}|${tile.territoryCityId}|${tile.territoryOwnerId}\n`
      : `${tile.at.x},${tile.at.y}\n`;
    yield;
  }
  const cities: unknown[] = [];
  const ownedCityKeys = new Set<string>();
  for (const city of view.cities) {
    cities.push({
      id: city.id,
      ownerId: city.ownerId,
      at: city.at,
      level: city.level,
      permanentPopulation: city.permanentPopulation,
      economicPopulation: city.economicPopulation,
      population: city.population,
      expanded: city.expanded,
      landGrantUsed: city.landGrantUsed,
      isCapital: city.isCapital,
    });
    if (city.ownerId === view.viewer.id) ownedCityKeys.add(coordKeyV7(city.at));
    yield;
  }
  const besiegingUnits: unknown[] = [];
  const hostileNavalUnits: unknown[] = [];
  for (const unit of view.units) {
    if (
      unit.hp > 0 &&
      publicHostile(view, view.viewer.id, unit.ownerId) &&
      ownedCityKeys.has(coordKeyV7(unit.at))
    )
      besiegingUnits.push([unit.ownerId, unit.at.x, unit.at.y]);
    if (
      isAfloatFormV7(unit.form) &&
      publicHostile(view, view.viewer.id, unit.ownerId)
    )
      hostileNavalUnits.push([unit.ownerId, unit.form, unit.at.x, unit.at.y]);
    yield;
  }
  const key = `${tiles}${JSON.stringify({
    setupAiMode: view.setup.aiMode,
    humanPlayerId: view.humanPlayerId,
    board: {
      width: view.board.width,
      height: view.board.height,
    },
    cities,
    viewer: {
      id: view.viewer.id,
      originalCapitalCityId: view.viewer.originalCapitalCityId,
      researchedTechs: view.viewer.researchedTechs,
      faction: view.viewer.faction,
      achievementEntitlements: view.viewer.achievementEntitlements,
    },
    pendingChoices: view.pendingChoices,
    treasureChests: view.treasureChests,
    viewerCityCount: view.leaderboard.find((entry) => entry.isViewer)
      ?.cityCount,
    naval: {
      ownedPorts: view.naval.ownedPorts,
    },
    // Sea routes over ice only (`pulp_wars-dy2b`, 7r138).
    ownIce: [...publicOwnIceKeysV7(view)],
    besiegingUnits,
    hostileNavalUnits,
  })}`;
  PUBLIC_PLANNING_FACT_KEYS.set(view, key);
  return key;
}

function publicEconomicPreviewFactKeyV7(view: PlayerViewV7): string {
  const cached = PUBLIC_ECONOMIC_PREVIEW_FACT_KEYS.get(view);
  if (cached !== undefined) return cached;
  const key = `${publicPlanningFactKeyV7(view)}${JSON.stringify({
    coins: view.viewer.coins,
    cities: view.cities,
    improvementValues: view.improvementValues,
    landTradeCityIds: view.naval.landTradeCityIds,
  })}`;
  PUBLIC_ECONOMIC_PREVIEW_FACT_KEYS.set(view, key);
  return key;
}

function planningReuseEntryV7(
  key: string,
): PublicPlanningReuseEntryV7 | undefined {
  const entry = PUBLIC_PLANNING_REUSE.get(key);
  if (entry !== undefined) {
    PUBLIC_PLANNING_REUSE.delete(key);
    PUBLIC_PLANNING_REUSE.set(key, entry);
  }
  return entry;
}

function retainPlanningReuseEntryV7(
  key: string,
  entry: PublicPlanningReuseEntryV7,
): void {
  PUBLIC_PLANNING_REUSE.delete(key);
  PUBLIC_PLANNING_REUSE.set(key, entry);
  if (PUBLIC_PLANNING_REUSE.size > PUBLIC_PLANNING_REUSE_LIMIT) {
    const oldest = PUBLIC_PLANNING_REUSE.keys().next().value;
    if (oldest !== undefined) PUBLIC_PLANNING_REUSE.delete(oldest);
  }
}

function publicEconomyGraph(view: PlayerViewV7): PublicEconomyGraphV7 {
  const cached = PUBLIC_ECONOMY_GRAPHS.get(view);
  if (cached !== undefined) return cached;
  const graph: PublicEconomyGraphV7 = {
    board: {
      width: view.board.width,
      height: view.board.height,
      tiles: view.board.tiles.map((tile): PublicEconomyGraphTileV7 =>
        tile.explored
          ? {
              at: tile.at,
              explored: true,
              terrain: tile.terrain,
              resource: tile.resource,
              improvement: tile.improvement,
              road: tile.road,
              site: tile.site,
              territoryCityId: tile.territoryCityId,
              territoryOwnerId: tile.territoryOwnerId,
            }
          : {
              at: tile.at,
              explored: false,
              terrain: null,
              resource: null,
              improvement: null,
              road: false,
              site: null,
              territoryCityId: null,
              territoryOwnerId: null,
            },
      ),
    },
    cities: view.cities,
    ownerId: view.viewer.id,
    originalCapitalCityId: view.viewer.originalCapitalCityId,
    researchedTechs: view.viewer.researchedTechs,
    faction: view.viewer.faction,
    activePortKeys: new Set(
      view.naval.ownedPorts
        .filter((port) => port.status === "ACTIVE")
        .map((port) => coordKeyV7(port.at)),
    ),
    activeFishingHoleKeys: publicActiveFishingHoleKeysV7(view),
    ownIceKeys: publicOwnIceKeysV7(view),
    shutDockKeys: new Set(
      view.naval.ownedPorts
        .filter((port) => isIceAtV7(view, port.at))
        .map((port) => coordKeyV7(port.at)),
    ),
    resolvedPendingCityIds: new Set(),
    remainingMonumentEntitlements: view.viewer.achievementEntitlements.filter(
      (entitlement) => entitlement.unlocked && !entitlement.spent,
    ).length,
  };
  PUBLIC_ECONOMY_GRAPHS.set(view, graph);
  return graph;
}

/**
 * Fishing Hole links (`pulp_wars-vg5l`, 7r127): the public copy of
 * `isActiveFishingHoleV7`. Own territory is explored and in sight, so a
 * hostile unit on an own hole is in the view.
 */
function publicActiveFishingHoleKeysV7(
  view: PlayerViewV7,
): ReadonlySet<string> {
  if (!fishingHolesLinkV7(view.viewer.faction)) return new Set();
  const ownedIds = new Set(
    view.cities
      .filter((city) => city.ownerId === view.viewer.id)
      .map((city) => city.id),
  );
  return new Set(
    view.board.tiles
      .filter(
        (tile) =>
          tile.explored &&
          isFishingHoleImprovementV7(tile.improvement) &&
          tile.territoryCityId !== null &&
          ownedIds.has(tile.territoryCityId) &&
          !publicTileEnemyOccupiedV7(view, tile.at),
      )
      .map((tile) => coordKeyV7(tile.at)),
  );
}

/**
 * Sea routes over ice only (`pulp_wars-dy2b`, 7r138): the viewer's own ice
 * in its view, when its sea links run along it (an Ice Folk viewer).
 */
function publicOwnIceKeysV7(view: PlayerViewV7): ReadonlySet<string> {
  if (!seaLinksOverOwnIceV7(view.viewer.faction)) return new Set();
  return new Set(
    view.ice
      .filter((entry) => entry.ownerId === view.viewer.id)
      .map((entry) => coordKeyV7(entry.at)),
  );
}

/**
 * Sea routes over ice only (`pulp_wars-dy2b`, 7r138): the link population
 * (section 9.3) the viewer's cities gain in all when the water tiles `at`
 * become its own ice (a freeze that fills a gap in an ice chain between two
 * Fishing Holes), on the public economic graph; 0 for a viewer whose links
 * do not run along ice. The Normal AI values a freeze by it.
 */
export function publicIceLinkPopulationGainV7(
  view: PlayerViewV7,
  at: readonly CoordV7[],
): number {
  if (!seaLinksOverOwnIceV7(view.viewer.faction)) return 0;
  const graph = publicEconomyGraph(view);
  const added = at
    .map((tile) => coordKeyV7(tile))
    .filter((tile) => !graph.ownIceKeys.has(tile));
  if (added.length === 0) return 0;
  // (A freeze never ices the viewer's own dock, `pulp_wars-jjzz`, 7r141,
  // so no dock of the graph is shut by it.)
  const frozen: PublicEconomyGraphV7 = {
    ...graph,
    ownIceKeys: new Set([...graph.ownIceKeys, ...added]),
    connectivitySource: undefined,
  };
  const total = (candidate: PublicEconomyGraphV7): number =>
    candidate.cities
      .filter((city) => city.ownerId === candidate.ownerId)
      .reduce(
        (sum, city) => sum + linkPopulationForCityV7(candidate, city.id),
        0,
      );
  return total(frozen) - total(graph);
}

function replacePublicGraphTileV7(
  graph: PublicEconomyGraphV7,
  at: CoordV7,
  replacement: Partial<PublicEconomyGraphTileV7>,
): PublicEconomyGraphV7 {
  // Parsed boards, and therefore PlayerView boards, are canonical row-major
  // arrays; spatial-economy and the rest of the engine share this invariant.
  const index = at.y * graph.board.width + at.x;
  const current = graph.board.tiles[index];
  if (current === undefined || !same(current.at, at)) return graph;
  const tiles = graph.board.tiles.slice();
  tiles[index] = { ...current, ...replacement, at: current.at };
  return {
    ...graph,
    board: {
      ...graph.board,
      tiles,
    },
    connectivitySource: graph,
    changedFrom: { graph, at: current.at },
  };
}

/**
 * Building placement (`pulp_wars-h0xx`, 7r106): what a general building
 * (spatial or Monument) changes on its public graph tile. A Forest it stands
 * on is cleared to Grass, and a land resource under it is used up (on ice,
 * where a building needs a tile without one, there is none).
 */
function publicBuiltTileV7(
  tile: PublicEconomyGraphTileV7,
  improvement: ImprovementIdV7,
): Partial<PublicEconomyGraphTileV7> {
  return {
    improvement,
    terrain: tile.terrain === "FOREST" ? "GRASS" : tile.terrain,
    resource: resourceUnderImprovementV7(improvement, tile.resource),
  };
}

function graphAfterTileCommandV7(
  view: PlayerViewV7,
  graph: PublicEconomyGraphV7,
  command: Extract<CommandV7, { at: CoordV7 }>,
  tile = tileAtV7(graph.board, command.at),
): PublicEconomyGraphV7 | null {
  if (tile === undefined || !tile.explored) return null;
  const basic =
    BASIC_ECONOMIC_ACTIONS_V7[command.kind as BasicEconomicCommandKindV7];
  const spatial =
    SPATIAL_ECONOMIC_ACTIONS_V7[command.kind as SpatialEconomicCommandKindV7];
  // Fishing Hole links (`pulp_wars-vg5l`, 7r127): an Ice Folk seat's new
  // Fishing Hole is a node of its network (no hostile unit stands where it
  // may be built).
  if (
    command.kind === "BUILD_FISHING_HOLE" &&
    fishingHolesLinkV7(view.viewer.faction)
  )
    return {
      ...replacePublicGraphTileV7(graph, command.at, {
        resource: projectedResourceAfterMutationV7(view, tile.terrain, null),
        improvement: "FISHING_HOLE",
      }),
      activeFishingHoleKeys: new Set([
        ...graph.activeFishingHoleKeys,
        coordKeyV7(command.at),
      ]),
      connectivitySource: undefined,
    };
  if (basic !== undefined)
    return replacePublicGraphTileV7(graph, command.at, {
      resource: projectedResourceAfterMutationV7(view, tile.terrain, null),
      improvement:
        command.kind === "HARVEST_FISH" &&
        (tile.improvement === "PORT" || tile.improvement === "SHIPYARD")
          ? tile.improvement
          : basic.improvement,
    });
  if (command.kind === "GATHER_PEARLS")
    return replacePublicGraphTileV7(graph, command.at, { resource: null });
  if (command.kind === "BUILD_PORT") {
    const next = replacePublicGraphTileV7(graph, command.at, {
      improvement: "PORT",
    });
    const blockaded = view.units.some(
      (unit) =>
        isAfloatFormV7(unit.form) &&
        same(unit.at, command.at) &&
        publicHostile(view, view.viewer.id, unit.ownerId),
    );
    return {
      ...next,
      activePortKeys: blockaded
        ? graph.activePortKeys
        : new Set([...graph.activePortKeys, coordKeyV7(command.at)]),
      connectivitySource: blockaded ? graph : undefined,
    };
  }
  if (command.kind === "BUILD_SHIPYARD")
    return replacePublicGraphTileV7(graph, command.at, {
      improvement: "SHIPYARD",
    });
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): the Fortress keeps
  // the hole's place in the network.
  if (command.kind === "BUILD_ICE_FORTRESS")
    return replacePublicGraphTileV7(graph, command.at, {
      improvement: "ICE_FORTRESS",
    });
  if (spatial !== undefined)
    return replacePublicGraphTileV7(
      graph,
      command.at,
      publicBuiltTileV7(tile, spatial.improvement),
    );
  if (command.kind === "CLEAR_FOREST")
    return replacePublicGraphTileV7(graph, command.at, {
      terrain: "GRASS",
      resource: projectedResourceAfterMutationV7(view, "GRASS", null),
    });
  if (command.kind === "REPLANT_FOREST")
    return replacePublicGraphTileV7(graph, command.at, {
      terrain: "FOREST",
      resource: projectedResourceAfterMutationV7(view, "FOREST", null),
    });
  if (command.kind === "CULTIVATE_FOREST")
    return replacePublicGraphTileV7(graph, command.at, {
      terrain: "GRASS",
      resource: projectedResourceAfterMutationV7(
        view,
        "GRASS",
        "FERTILE_GROUND",
      ),
    });
  if (command.kind === "BLAST_MOUNTAIN")
    return replacePublicGraphTileV7(graph, command.at, {
      terrain: "GRASS",
      resource: null,
    });
  if (command.kind === "BUILD_ROAD")
    return {
      ...replacePublicGraphTileV7(graph, command.at, { road: true }),
      connectivitySource: undefined,
    };
  if (command.kind === "REDEVELOP") {
    const next = replacePublicGraphTileV7(graph, command.at, {
      improvement: null,
      resource:
        tile.improvement === "PORT" || tile.improvement === "SHIPYARD"
          ? tile.resource
          : publicRestoredResourceV7(view, tile.terrain, tile.improvement),
    });
    if (
      isFishingHoleImprovementV7(tile.improvement) &&
      graph.activeFishingHoleKeys.has(coordKeyV7(command.at))
    ) {
      const activeFishingHoleKeys = new Set(graph.activeFishingHoleKeys);
      activeFishingHoleKeys.delete(coordKeyV7(command.at));
      return { ...next, activeFishingHoleKeys, connectivitySource: undefined };
    }
    if (tile.improvement !== "PORT" && tile.improvement !== "SHIPYARD")
      return next;
    const activePortKeys = new Set(graph.activePortKeys);
    activePortKeys.delete(coordKeyV7(command.at));
    return { ...next, activePortKeys, connectivitySource: undefined };
  }
  return null;
}

/**
 * The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 5.4): the
 * population of an active dock of the graph's owner (the viewer), with its
 * own Harbours capability; the shared `dockPopulationV7`.
 */
function publicDockPopulationV7(
  graph: PublicEconomyGraphV7,
  improvement: "PORT" | "SHIPYARD",
): number {
  return dockPopulationV7(
    improvement,
    technologyCapabilitiesV7(graph.researchedTechs, graph.faction)
      .harbourPopulation,
  );
}

const IMPROVED_TILES_BY_CITY = new WeakMap<
  PublicEconomyGraphV7,
  ReadonlyMap<CityId, readonly PublicEconomyGraphTileV7[]>
>();

/** The improved tiles of one city's land, in board order. */
function improvedTilesOfCityV7(
  graph: PublicEconomyGraphV7,
  cityId: CityId,
): readonly PublicEconomyGraphTileV7[] {
  let byCity = IMPROVED_TILES_BY_CITY.get(graph);
  if (byCity === undefined) {
    const index = new Map<CityId, PublicEconomyGraphTileV7[]>();
    for (const tile of graph.board.tiles) {
      if (tile.improvement === null || tile.territoryCityId === null) continue;
      const tiles = index.get(tile.territoryCityId);
      if (tiles === undefined) index.set(tile.territoryCityId, [tile]);
      else tiles.push(tile);
    }
    byCity = index;
    IMPROVED_TILES_BY_CITY.set(graph, byCity);
  }
  return byCity.get(cityId) ?? [];
}

function liveTotalForCityV7(
  graph: PublicEconomyGraphV7,
  cityId: CityId,
): number {
  const improvementPopulation = improvedTilesOfCityV7(graph, cityId).reduce(
    (total, tile) => {
      const improvement = tile.improvement;
      if (improvement === null) return total;
      const value =
        total +
        (improvement === "PORT" || improvement === "SHIPYARD"
          ? graph.activePortKeys.has(coordKeyV7(tile.at))
            ? publicDockPopulationV7(graph, improvement)
            : 0
          : // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): a Fishing
            // Hole or an Ice Fortress, 1 more with the viewer's Under the
            // Ice.
            isFishingHoleImprovementV7(improvement)
            ? holePopulationV7(
                improvement,
                technologyCapabilitiesV7(graph.researchedTechs, graph.faction)
                  .underTheIce,
              )
            : spatialContributionAtV7(graph, tile.at, improvement).population);
      if (!Number.isSafeInteger(value))
        throw new RangeError("INTEGER_OVERFLOW");
      return value;
    },
    0,
  );
  const total = improvementPopulation + linkPopulationForCityV7(graph, cityId);
  if (!Number.isSafeInteger(total)) throw new RangeError("INTEGER_OVERFLOW");
  return total;
}

/**
 * Section 9.3 on the public graph: +1 for a city of the capital's network,
 * and +1 to the original capital for each such city (the engine's
 * `roadPopulationReaderV7`).
 */
function linkPopulationForCityV7(
  graph: PublicEconomyGraphV7,
  cityId: CityId,
): number {
  const connectivity = publicGraphNavalConnectivityV7(graph);
  const connectedOtherCities = [...connectivity.network].filter(
    (candidate) => candidate !== graph.originalCapitalCityId,
  );
  return cityId === graph.originalCapitalCityId
    ? connectedOtherCities.length
    : Number(connectedOtherCities.includes(cityId));
}

/**
 * Bead pulp_wars-5ti.29: the viewer's live population of one own city as
 * the public economic preview counts it (docks, live improvements, and the
 * link population), so a test can hold it to the engine's stored
 * `economicPopulation`.
 */
export function publicLiveTotalForCityV7(
  view: PlayerViewV7,
  cityId: CityId,
): number {
  return liveTotalForCityV7(publicEconomyGraph(view), cityId);
}

/**
 * Bead pulp_wars-5ti.29: the link population (section 9.3) of one of the
 * viewer's cities as the public economic preview counts it.
 */
export function publicLinkPopulationForCityV7(
  view: PlayerViewV7,
  cityId: CityId,
): number {
  return linkPopulationForCityV7(publicEconomyGraph(view), cityId);
}

function marketForCityV7(graph: PublicEconomyGraphV7, cityId: CityId): number {
  return improvedTilesOfCityV7(graph, cityId)
    .filter((tile) => tile.improvement === "MARKET")
    .reduce((total, tile) => {
      const evaluation = spatialContributionAtV7(graph, tile.at, "MARKET");
      const value = total + marketCoinsV7(evaluation.marketIncome);
      if (!Number.isSafeInteger(value))
        throw new RangeError("INTEGER_OVERFLOW");
      return value;
    }, 0);
}

function publicGraphNavalConnectivityV7(graph: PublicEconomyGraphV7): {
  readonly network: ReadonlySet<CityId>;
  readonly landTrade: ReadonlySet<CityId>;
  readonly roadKeys: ReadonlySet<string>;
  /** `pulp_wars-5ti.12`: a sea link may run through unexplored tiles. */
  readonly ambiguous: boolean;
} {
  const cached = PUBLIC_GRAPH_NAVAL_CONNECTIVITY.get(graph);
  if (cached !== undefined) return cached;
  if (graph.connectivitySource !== undefined) {
    const inherited = publicGraphNavalConnectivityV7(graph.connectivitySource);
    PUBLIC_GRAPH_NAVAL_CONNECTIVITY.set(graph, inherited);
    return inherited;
  }
  const ownedCities = graph.cities.filter(
    (city) => city.ownerId === graph.ownerId,
  );
  const ownedIds = new Set(ownedCities.map((city) => city.id));
  const legalWater = new Set(
    graph.board.tiles
      .filter(
        (tile) =>
          tile.explored &&
          tile.terrain !== null &&
          (tile.terrain === "SHALLOW_WATER" ||
            (tile.terrain === "DEEP_WATER" &&
              graph.researchedTechs.includes("NAVIGATION"))),
      )
      .map((tile) => coordKeyV7(tile.at)),
  );
  // Sea routes over ice only (`pulp_wars-dy2b`, 7r138): an Ice Folk
  // viewer's endpoints link along its own ice, with no length limit and no
  // Pack Ice needed to use deep ice.
  const overIce = seaLinksOverOwnIceV7(graph.faction);
  // `pulp-wars-poc-7r76` (`pulp_wars-5ti.12`): a sea link needs only the
  // technology that builds Ports; the engine's rule is `seaLinksV7`.
  const ports = technologyCapabilitiesV7(graph.researchedTechs, graph.faction)
    .seaLink
    ? graph.board.tiles.filter(
        (tile) =>
          (((tile.improvement === "PORT" || tile.improvement === "SHIPYARD") &&
            graph.activePortKeys.has(coordKeyV7(tile.at)) &&
            // Freezes ice docks (`pulp_wars-jjzz`, 7r141): a shut dock ends
            // no sea link.
            !graph.shutDockKeys.has(coordKeyV7(tile.at))) ||
            // Fishing Hole links (`pulp_wars-vg5l`, 7r127).
            (isFishingHoleImprovementV7(tile.improvement) &&
              graph.activeFishingHoleKeys.has(coordKeyV7(tile.at)))) &&
          tile.territoryCityId !== null &&
          ownedIds.has(tile.territoryCityId) &&
          (legalWater.has(coordKeyV7(tile.at)) ||
            (overIce &&
              tile.explored &&
              (tile.terrain === "SHALLOW_WATER" ||
                tile.terrain === "DEEP_WATER"))),
      )
    : [];
  const seaEdges: (readonly [string, string])[] = [];
  const edges = new Map<CityId, Set<CityId>>();
  const connect = (
    target: Map<CityId, Set<CityId>>,
    left: CityId,
    right: CityId,
  ) => {
    const values = target.get(left) ?? new Set<CityId>();
    values.add(right);
    target.set(left, values);
  };
  const portsByCoordinate = new Map(
    ports.map((port) => [coordKeyV7(port.at), port] as const),
  );
  // 7r76: a sea link counts through water the viewer has not explored, so
  // two docks within five steps over unexplored tiles may or may not be
  // linked; the public graph cannot tell, and says so (`ambiguous`).
  const maybeWater = new Set(legalWater);
  for (const tile of graph.board.tiles)
    if (!tile.explored) maybeWater.add(coordKeyV7(tile.at));
  let possibleLinks = 0;
  if (overIce) {
    // The own ice is public on explored tiles, so the chain is known.
    const width = graph.board.width;
    const ownIce = new Set<number>();
    for (const at of graph.ownIceKeys) {
      const [y, x] = at.split(",").map(Number);
      if (x !== undefined && y !== undefined) ownIce.add(y * width + x);
    }
    for (const [left, right] of ownIceChainPairsV7(
      width,
      graph.board.height,
      ownIce,
      ports.map((port) => port.at),
    )) {
      const from = ports[left];
      const to = ports[right];
      if (
        from === undefined ||
        to === undefined ||
        from.territoryCityId === to.territoryCityId
      )
        continue;
      seaEdges.push([coordKeyV7(from.at), coordKeyV7(to.at)]);
      seaEdges.push([coordKeyV7(to.at), coordKeyV7(from.at)]);
    }
  }
  if (!overIce && maybeWater.size > legalWater.size)
    for (const from of ports) {
      const queue = [from.at];
      const distance = new Map<string, number>([[coordKeyV7(from.at), 0]]);
      for (let cursor = 0; cursor < queue.length; cursor += 1) {
        const current = queue[cursor];
        if (current === undefined) break;
        const currentDistance = distance.get(coordKeyV7(current)) ?? 0;
        const destination = portsByCoordinate.get(coordKeyV7(current));
        if (
          destination !== undefined &&
          destination.territoryCityId !== from.territoryCityId
        )
          possibleLinks += 1;
        if (currentDistance >= 5) continue;
        for (const near of publicGraphNeighborCoordsV7(graph, current)) {
          const nearKey = coordKeyV7(near);
          if (maybeWater.has(nearKey) && !distance.has(nearKey)) {
            distance.set(nearKey, currentDistance + 1);
            queue.push(near);
          }
        }
      }
    }
  for (const from of overIce ? [] : ports) {
    const fromCityId = from.territoryCityId;
    if (fromCityId === null) continue;
    const queue = [from.at];
    const distance = new Map<string, number>([[coordKeyV7(from.at), 0]]);
    for (let cursor = 0; cursor < queue.length; cursor += 1) {
      const current = queue[cursor];
      if (current === undefined) break;
      const currentDistance = distance.get(coordKeyV7(current));
      if (currentDistance === undefined) continue;
      const destination = portsByCoordinate.get(coordKeyV7(current));
      const destinationCityId = destination?.territoryCityId ?? null;
      if (destinationCityId !== null && destinationCityId !== fromCityId)
        seaEdges.push([coordKeyV7(from.at), coordKeyV7(current)]);
      if (currentDistance >= 5) continue;
      for (const near of publicGraphNeighborCoordsV7(graph, current)) {
        const nearKey = coordKeyV7(near);
        if (legalWater.has(nearKey) && !distance.has(nearKey)) {
          distance.set(nearKey, currentDistance + 1);
          queue.push(near);
        }
      }
    }
  }
  const cityAt = new Map(
    ownedCities.map((city) => [coordKeyV7(city.at), city.id] as const),
  );
  // A Road is usable on a neutral or own-territory tile (section 9.1). The
  // view hides the city ID of territory whose city center is still unexplored
  // but always shows its owner, so a tile is neutral only when both are null.
  const roads = new Set(
    graph.board.tiles
      .filter(
        (tile) =>
          tile.road &&
          graph.researchedTechs.includes("ROADS") &&
          (tile.territoryCityId === null
            ? tile.territoryOwnerId === null
            : ownedIds.has(tile.territoryCityId)),
      )
      .map((tile) => coordKeyV7(tile.at)),
  );
  const ambiguous =
    !overIce &&
    maybeWater.size > legalWater.size &&
    possibleLinks !== seaEdges.length;
  // 7r76: every own city center and every own active Port or Shipyard is a
  // node as if a Road lay on it, with or without the Roads technology (not
  // one shut by ice, `pulp_wars-jjzz`, 7r141).
  for (const at of cityAt.keys()) roads.add(at);
  for (const tile of graph.board.tiles)
    if (
      (tile.improvement === "PORT" || tile.improvement === "SHIPYARD") &&
      tile.territoryCityId !== null &&
      ownedIds.has(tile.territoryCityId) &&
      graph.activePortKeys.has(coordKeyV7(tile.at)) &&
      !graph.shutDockKeys.has(coordKeyV7(tile.at))
    )
      roads.add(coordKeyV7(tile.at));
  // Fishing Hole links (`pulp_wars-vg5l`, 7r127): an active Fishing Hole is
  // a node joined to its city's center with no Road between them.
  const holeJoins: (readonly [string, string])[] = [];
  const centerOf = new Map(
    ownedCities.map((city) => [city.id, coordKeyV7(city.at)] as const),
  );
  for (const tile of graph.board.tiles) {
    if (
      !isFishingHoleImprovementV7(tile.improvement) ||
      tile.territoryCityId === null ||
      !graph.activeFishingHoleKeys.has(coordKeyV7(tile.at))
    )
      continue;
    const center = centerOf.get(tile.territoryCityId);
    if (center === undefined) continue;
    roads.add(coordKeyV7(tile.at));
    holeJoins.push([center, coordKeyV7(tile.at)]);
  }
  const roadComponents: {
    readonly keys: ReadonlySet<string>;
    readonly cityIds: readonly CityId[];
  }[] = [];
  // Land components joined in eight directions, then merged over sea links.
  const landComponents = publicGraphComponentsV7(graph, roads).map(
    (component) => new Set(component),
  );
  const componentOf = new Map<string, Set<string>>();
  for (const component of landComponents)
    for (const at of component) componentOf.set(at, component);
  for (const [left, right] of [...holeJoins, ...seaEdges]) {
    const from = componentOf.get(left);
    const to = componentOf.get(right);
    if (from === undefined || to === undefined || from === to) continue;
    for (const at of to) {
      from.add(at);
      componentOf.set(at, from);
    }
  }
  for (const component of new Set(componentOf.values())) {
    const cityIds = [...component]
      .map((at) => cityAt.get(at))
      .filter((id): id is CityId => id !== undefined);
    for (const left of cityIds)
      for (const right of cityIds)
        if (left !== right) connect(edges, left, right);
    roadComponents.push({ keys: component, cityIds });
  }
  const originalCapital = ownedCities.find(
    (city) => city.id === graph.originalCapitalCityId,
  );
  const roots = originalCapital === undefined ? [] : [originalCapital.id];
  const network = new Set<CityId>(roots);
  const queue = [...roots];
  for (let index = 0; index < queue.length; index += 1) {
    const cityId = queue[index];
    if (cityId === undefined) break;
    for (const next of edges.get(cityId) ?? [])
      if (!network.has(next)) {
        network.add(next);
        queue.push(next);
      }
  }
  // Revision 17: land trade is a technology capability of the viewer's tree.
  const landTrade =
    technologyCapabilitiesV7(graph.researchedTechs, graph.faction)
      .landTradeIncomeCoins > 0
      ? // Tuning 3 (`pulp_wars-w49.3`): every own city of a Road component
        // that holds two or more of them, the first capital included.
        new Set(
          roadComponents.flatMap((component) =>
            new Set(component.cityIds).size >= 2 ? component.cityIds : [],
          ),
        )
      : new Set<CityId>();
  const roadKeys = new Set<string>();
  for (const component of roadComponents)
    if (component.cityIds.some((cityId) => network.has(cityId)))
      for (const at of component.keys) roadKeys.add(at);
  const result = { network, landTrade, roadKeys, ambiguous };
  PUBLIC_GRAPH_NAVAL_CONNECTIVITY.set(graph, result);
  return result;
}

function publicGraphNeighborCoordsV7(
  graph: PublicEconomyGraphV7,
  at: CoordV7,
): readonly CoordV7[] {
  const result: CoordV7[] = [];
  for (let y = at.y - 1; y <= at.y + 1; y += 1)
    for (let x = at.x - 1; x <= at.x + 1; x += 1)
      if (
        (x !== at.x || y !== at.y) &&
        x >= 0 &&
        y >= 0 &&
        x < graph.board.width &&
        y < graph.board.height
      )
        result.push({ x, y });
  return result;
}

function publicGraphComponentsV7(
  graph: PublicEconomyGraphV7,
  available: ReadonlySet<string>,
): readonly ReadonlySet<string>[] {
  const left = new Set(available);
  const result: Set<string>[] = [];
  while (left.size > 0) {
    const first = left.values().next().value as string;
    const [y, x] = first.split(",").map(Number);
    if (x === undefined || y === undefined)
      throw new RangeError("INVALID_STATE");
    const queue = [{ x, y }];
    const component = new Set<string>();
    left.delete(first);
    for (let index = 0; index < queue.length; index += 1) {
      const at = queue[index];
      if (at === undefined) break;
      component.add(coordKeyV7(at));
      for (let dy = -1; dy <= 1; dy += 1)
        for (let dx = -1; dx <= 1; dx += 1) {
          if (dx === 0 && dy === 0) continue;
          const near = { x: at.x + dx, y: at.y + dy };
          if (
            near.x >= 0 &&
            near.y >= 0 &&
            near.x < graph.board.width &&
            near.y < graph.board.height &&
            left.delete(coordKeyV7(near))
          )
            queue.push(near);
        }
    }
    result.push(component);
  }
  return result;
}

function resolvePublicCityGrowthV7(
  city: PlayerViewV7["cities"][number],
  permanentPopulation: number,
  economicPopulation: number,
) {
  // The Cultists (RULESET_7_CULTISTS.md section 5.3): what the city gave
  // up in Offerings (public) is gone from its population, as in
  // `resolveCityGrowthV7`.
  const total =
    permanentPopulation + economicPopulation - cityOfferedPopulationV7(city);
  if (
    !Number.isSafeInteger(permanentPopulation) ||
    permanentPopulation < 0 ||
    !Number.isSafeInteger(economicPopulation) ||
    economicPopulation < 0 ||
    !Number.isSafeInteger(total)
  )
    throw new RangeError("INTEGER_OVERFLOW");
  let level = city.level;
  const reachedLevels: number[] = [];
  while (total - growthSpentForPreview(level) >= level + 1) {
    level += 1;
    if (!Number.isSafeInteger(level)) throw new RangeError("INTEGER_OVERFLOW");
    reachedLevels.push(level);
  }
  const population = total - growthSpentForPreview(level);
  if (!Number.isSafeInteger(population))
    throw new RangeError("INTEGER_OVERFLOW");
  return {
    city: {
      ...city,
      level,
      permanentPopulation,
      economicPopulation,
      population,
    },
    reachedLevels,
  };
}

function publicCityIncomeV7(
  view: PlayerViewV7,
  city: PlayerViewV7["cities"][number],
  market: number,
  tradeBonuses = Number(view.naval.landTradeCityIds.includes(city.id)) *
    LAND_TRADE_INCOME_COINS_V7,
): number {
  // The Cultists (RULESET_7_CULTISTS.md section 8.6): nor does a Cowed city.
  if (publicCityBesieged(view, city.at) || cityIsCowedV7(view, city.id))
    return 0;
  const result = Math.max(
    1,
    cityLevelIncomeV7(city.level) +
      (city.isCapital ? 1 : 0) +
      // `pulp_wars-zypi`: the city's Economic Miracle rewards.
      cityEconomicMiracleIncomeV7(city) +
      tradeBonuses +
      market +
      Math.min(0, city.population),
  );
  if (!Number.isSafeInteger(result)) throw new RangeError("INTEGER_OVERFLOW");
  return result;
}

function exactIncomeDeltaWithUnchangedMarketV7(
  view: PlayerViewV7,
  before: PlayerViewV7["cities"][number],
  after: PlayerViewV7["cities"][number],
): number | null {
  if (before.level === after.level && before.population === after.population)
    return 0;
  const knownMarket = exactVisibleMarketIncomeV7(view, before.id);
  if (knownMarket !== null)
    return (
      publicCityIncomeV7(view, after, knownMarket) -
      publicCityIncomeV7(view, before, knownMarket)
    );
  const possible = new Set<number>();
  for (let market = 0; market <= 8; market += 1)
    possible.add(
      publicCityIncomeV7(view, after, market) -
        publicCityIncomeV7(view, before, market),
    );
  const only = [...possible][0];
  return possible.size === 1 && only !== undefined ? only : null;
}

function exactVisibleMarketIncomeV7(
  view: PlayerViewV7,
  cityId: CityId,
): number | null {
  const city = view.cities.find((candidate) => candidate.id === cityId);
  if (city === undefined) return null;
  const market = view.improvementValues.find((value) => {
    if (value.improvement !== "MARKET" || value.measure !== "COIN_INCOME")
      return false;
    const tile = tileAtView(view, value.at);
    return tile?.explored === true && tile.territoryCityId === cityId;
  });
  if (market !== undefined) return market.level;
  if (publicPlanningGraphExact(view))
    return marketForCityV7(publicEconomyGraph(view), cityId);
  return publicCityDevelopmentFootprintKnown(view, city) ? 0 : null;
}

function publicRestoredResourceV7(
  view: PlayerViewV7,
  terrain: PublicEconomyGraphTileV7["terrain"],
  improvement: ImprovementIdV7 | null,
): EconomicPreviewV7["resourceRestored"] {
  const restored =
    improvement === "FARM"
      ? "FERTILE_GROUND"
      : improvement === "MINE"
        ? "ORE"
        : null;
  return projectedResourceAfterMutationV7(view, terrain, restored);
}

function projectedResourceAfterMutationV7(
  view: PlayerViewV7,
  terrain: PublicEconomyGraphTileV7["terrain"],
  resource: "FERTILE_GROUND" | "ORE" | null,
): EconomicPreviewV7["resourceRestored"] {
  if (terrain === null) return null;
  if (
    resource !== null &&
    !isResourceRevealedV7(resource, view.viewer.researchedTechs)
  )
    return null;
  if (terrain === "FOREST") return resource;
  return resource;
}

function economicOutputTransitionsV7(
  view: PlayerViewV7,
  before: PublicEconomyGraphV7,
  after: PublicEconomyGraphV7,
  /** The one tile that differs: an output reads only the tiles around it. */
  changedAt: CoordV7,
): readonly EconomicOutputTransitionV7[] {
  const outputAt = (graph: PublicEconomyGraphV7, at: CoordV7) => {
    const tile = tileAtV7(graph.board, at);
    if (
      tile?.improvement === null ||
      tile?.improvement === undefined ||
      tile.territoryOwnerId !== view.viewer.id
    )
      return null;
    const evaluation = spatialContributionAtV7(
      graph,
      tile.at,
      tile.improvement,
    );
    return {
      improvement: tile.improvement,
      measure:
        tile.improvement === "MARKET"
          ? ("COIN_INCOME" as const)
          : ("POPULATION" as const),
      value:
        tile.improvement === "MARKET"
          ? marketCoinsV7(evaluation.marketIncome)
          : evaluation.population,
    };
  };
  const changed = tileAtV7(before.board, changedAt);
  if (changed === undefined) return [];
  return [changed, ...adjacentTilesV7(before.board, changedAt)]
    .map((tile) => {
      const prior = outputAt(before, tile.at);
      const next = outputAt(after, tile.at);
      if (
        prior?.improvement === next?.improvement &&
        prior?.measure === next?.measure &&
        prior?.value === next?.value
      )
        return null;
      const improvement = next?.improvement ?? prior?.improvement;
      const measure = next?.measure ?? prior?.measure;
      if (improvement === undefined || measure === undefined) return null;
      const beforeValue = prior?.value ?? 0;
      const afterValue = next?.value ?? 0;
      return {
        at: tile.at,
        improvement,
        measure,
        before: beforeValue,
        after: afterValue,
        change:
          prior === null
            ? ("CREATED" as const)
            : next === null
              ? ("REMOVED" as const)
              : beforeValue > 0 && afterValue === 0
                ? ("OUTAGE" as const)
                : beforeValue === 0 && afterValue > 0
                  ? ("RESUMED" as const)
                  : ("CHANGED" as const),
      };
    })
    .filter((value) => value !== null)
    .sort((left, right) => left.at.y - right.at.y || left.at.x - right.at.x);
}

const ECONOMIC_POTENTIAL_KINDS_V7 = [
  // The frozen sea redesign (`pulp_wars-5ti.26`): the Fishing Hole is
  // planned too; only an Ice Folk seat has a place for one
  // (`appendPublicPlacementsForTileV7`) and a potential of it
  // (`publicEconomicPotentialKindsV7`), so every other seat's planning is
  // unchanged.
  ...(Object.keys(BASIC_ECONOMIC_ACTIONS_V7) as BasicEconomicCommandKindV7[]),
  ...(Object.keys(
    SPATIAL_ECONOMIC_ACTIONS_V7,
  ) as SpatialEconomicCommandKindV7[]),
  "BUILD_MONUMENT",
  "CLEAR_FOREST",
  "REPLANT_FOREST",
  "BUILD_ROAD",
  "REDEVELOP",
] as const;
type PublicEconomicPotentialKindV7 =
  (typeof ECONOMIC_POTENTIAL_KINDS_V7)[number];
const NON_ICE_ECONOMIC_POTENTIAL_KINDS_V7: readonly PublicEconomicPotentialKindV7[] =
  ECONOMIC_POTENTIAL_KINDS_V7.filter((kind) => kind !== "BUILD_FISHING_HOLE");

/** The potentials a viewer is told of: the Fishing Hole for an Ice Folk seat only. */
function publicEconomicPotentialKindsV7(
  view: PlayerViewV7,
): readonly PublicEconomicPotentialKindV7[] {
  return view.viewer.faction === "ICE_FOLK"
    ? ECONOMIC_POTENTIAL_KINDS_V7
    : NON_ICE_ECONOMIC_POTENTIAL_KINDS_V7;
}
interface PublicPlacementV7 {
  readonly cityId: CityId;
  readonly at: CoordV7;
  readonly kind: PublicEconomicPotentialKindV7;
}
export interface PublicEconomicPotentialV7 {
  readonly command: PublicEconomicPotentialKindV7;
  readonly targets: number;
  readonly bestSpatialScore: number;
}

export interface PublicSpatialPlanScoreV7 {
  readonly command: CommandV7;
  readonly score: number;
}
export interface PublicPlanningWorkResultV7 {
  readonly potentials: readonly PublicEconomicPotentialV7[];
  readonly scores: readonly PublicSpatialPlanScoreV7[];
}
export interface PublicPlanningWorkProgressV7 {
  readonly done: boolean;
  readonly operations: number;
  readonly result: PublicPlanningWorkResultV7 | null;
}
export interface PublicPlanningWorkV7 {
  advance(maxOperations: number): PublicPlanningWorkProgressV7;
}

/** Known legal public placement potential with only Coin/technology gates removed. */
export function queryPublicEconomicPotentialsV7(
  view: PlayerViewV7,
): readonly PublicEconomicPotentialV7[] {
  const cached = PUBLIC_ECONOMIC_POTENTIALS.get(view);
  if (cached !== undefined) return cached;
  const graph = publicEconomyGraph(view);
  const placements = publicPlanningGraphExact(view)
    ? enumeratePublicPlacementsIgnoringGatesV7(view, graph)
    : [];
  const result = publicEconomicPotentialKindsV7(view).map((command) => {
    const matching = placements.filter(
      (placement) => placement.kind === command,
    );
    return {
      command,
      targets: matching.length,
      bestSpatialScore: matching.reduce(
        (best, placement) =>
          Math.max(best, scorePublicPlacementV7(view, graph, placement)),
        0,
      ),
    };
  });
  PUBLIC_ECONOMIC_POTENTIALS.set(view, result);
  return result;
}

/**
 * Incremental form of public economic-potential preparation and spatial
 * scoring. Each operation evaluates at most one board tile or one placement;
 * callers choose the integer operation budget and wall time never affects the
 * result.
 */
export interface PublicPlanningWorkOptionsV7 {
  /**
   * The AI scale mode (`pulp_wars-z6za`) asked for a cheaper plan that
   * re-scored only what stands near a candidate. Every plan does so now
   * (`pulp_wars-3s1c`, `PLACEMENT_SCORE_REACH_V7`) and the scores are the
   * same; only the kept results of the two stay apart.
   */
  readonly local?: boolean;
}

export function createPublicPlanningWorkV7(
  view: PlayerViewV7,
  candidates: readonly CommandV7[],
  options: PublicPlanningWorkOptionsV7 = {},
): PublicPlanningWorkV7 {
  return new IncrementalPublicPlanningWorkV7(
    view,
    candidates,
    options.local === true,
  );
}

/** Only what stands this close to a placement can change its score. */
const PLACEMENT_SCORE_REACH_V7 = 2;

/** Deterministic one-step per-city public spatial reservation score. */
export function scorePublicSpatialPlanV7(
  view: PlayerViewV7,
  candidate: CommandV7,
): number {
  let cachedForView = PUBLIC_SPATIAL_SCORES.get(view);
  if (cachedForView === undefined) {
    cachedForView = new Map();
    PUBLIC_SPATIAL_SCORES.set(view, cachedForView);
  }
  const cacheKey = commandTextV7(candidate);
  const cached = cachedForView.get(cacheKey);
  if (cached !== undefined) return cached;
  if (!publicPlanningGraphExact(view)) {
    cachedForView.set(cacheKey, 0);
    return 0;
  }
  const before = publicEconomyGraph(view);
  const after = graphAfterPublicCandidateV7(view, before, candidate);
  const result =
    after === null
      ? 0
      : bestPublicNextPlacementTotalV7(view, after) -
        publicSpatialBaselineV7(view, before);
  cachedForView.set(cacheKey, result);
  return result;
}

/** Whether the public one-step spatial plan replaces an improvement with a different result. */
export function queryPublicRedevelopmentChangesImprovementV7(
  view: PlayerViewV7,
  candidate: { readonly kind: "REDEVELOP"; readonly at: CoordV7 },
): boolean {
  const key = commandTextV7(candidate);
  const cached = PUBLIC_REDEVELOPMENT_CHANGES.get(view)?.get(key);
  if (cached !== undefined) return cached;
  if (!publicPlanningGraphExact(view)) return false;
  const before = publicEconomyGraph(view);
  const after = graphAfterPublicCandidateV7(view, before, candidate);
  if (after === null) return false;
  const replacement = enumeratePublicPlacementsIgnoringGatesV7(view, after)
    .filter(
      (placement) =>
        same(placement.at, candidate.at) &&
        publicPlacementImprovementV7(placement) !== null,
    )
    .map((placement) => ({
      placement,
      score: scorePublicPlacementV7(view, after, placement),
    }))
    .sort(
      (left, right) =>
        right.score - left.score ||
        comparePublicPlacementV7(left.placement, right.placement),
    )[0];
  return redevelopmentChangesImprovementV7(
    view,
    before,
    after,
    candidate,
    replacement?.score !== undefined && replacement.score > 0
      ? replacement.placement
      : undefined,
  );
}

/** The public one-step plan's best improvement placement at one target. */
export interface PublicPlannedImprovementV7 {
  /** The command that would build it (Coin and technology gates ignored). */
  readonly kind: CommandV7["kind"];
  readonly improvement: ImprovementIdV7;
  readonly score: number;
}

/**
 * pulp_wars-9s0.9: the improvement the public one-step plan would place at
 * `at`, under the same gate-ignoring placement enumeration and score as
 * `scorePublicSpatialPlanV7`. `CURRENT` reads the board as it is (an empty
 * target); `AFTER_REDEVELOP` first removes the target's improvement, exactly
 * as a Redevelop candidate is planned. Null when the plan is not exact or no
 * improvement placement there scores above zero. Roads and terrain changes
 * are not improvements and are never returned.
 */
export function queryPublicPlannedImprovementV7(
  view: PlayerViewV7,
  at: CoordV7,
  mode: "CURRENT" | "AFTER_REDEVELOP",
): PublicPlannedImprovementV7 | null {
  let cachedForView = PUBLIC_PLANNED_IMPROVEMENTS.get(view);
  if (cachedForView === undefined) {
    cachedForView = new Map();
    PUBLIC_PLANNED_IMPROVEMENTS.set(view, cachedForView);
  }
  const key = `${mode}:${coordKeyV7(at)}`;
  const cached = cachedForView.get(key);
  if (cached !== undefined) return cached;
  const result = plannedImprovementAtV7(view, at, mode);
  cachedForView.set(key, result);
  return result;
}

function plannedImprovementAtV7(
  view: PlayerViewV7,
  at: CoordV7,
  mode: "CURRENT" | "AFTER_REDEVELOP",
): PublicPlannedImprovementV7 | null {
  if (!publicPlanningGraphExact(view)) return null;
  const before = publicEconomyGraph(view);
  const graph =
    mode === "AFTER_REDEVELOP"
      ? graphAfterPublicCandidateV7(view, before, { kind: "REDEVELOP", at })
      : before;
  if (graph === null) return null;
  const tile = graph.board.tiles.find((candidate) => same(candidate.at, at));
  if (tile === undefined) return null;
  const enumeration = createPublicPlacementEnumerationV7(view, graph);
  appendPublicPlacementsForTileV7(enumeration, tile);
  const best = enumeration.placements
    .filter(
      (placement) =>
        same(placement.at, at) &&
        publicPlacementImprovementV7(placement) !== null,
    )
    .map((placement) => ({
      placement,
      score: scorePublicPlacementV7(view, graph, placement),
    }))
    .sort(
      (left, right) =>
        right.score - left.score ||
        comparePublicPlacementV7(left.placement, right.placement),
    )[0];
  if (best === undefined || best.score <= 0) return null;
  const improvement = publicPlacementImprovementV7(best.placement);
  if (improvement === null) return null;
  return { kind: best.placement.kind, improvement, score: best.score };
}

export interface PublicRedevelopmentChangePossibilityV7 {
  readonly candidate: {
    readonly kind: "REDEVELOP";
    readonly at: CoordV7;
  };
  /**
   * False is a proof that the existing exact redevelopment query is false.
   * True is conservative and means the exact planner must decide.
   */
  readonly mayChangeImprovement: boolean;
}

export interface PublicRedevelopmentPossibilityWorkProgressV7 {
  readonly done: boolean;
  readonly operations: number;
  readonly result: readonly PublicRedevelopmentChangePossibilityV7[] | null;
}

export interface PublicRedevelopmentPossibilityWorkV7 {
  /** Exact maximum number of bounded work units this instance can consume. */
  readonly operationCeiling: number;
  advance(maxOperations: number): PublicRedevelopmentPossibilityWorkProgressV7;
}

/**
 * Creates a public-only, resumable necessary-condition filter for Redevelop.
 * One operation consumes at most one public record or one candidate; candidate
 * evaluation checks a fixed number of placement kinds and adjacent cells.
 */
export function createPublicRedevelopmentPossibilityWorkV7(
  view: PlayerViewV7,
  candidates: readonly {
    readonly kind: "REDEVELOP";
    readonly at: CoordV7;
  }[],
): PublicRedevelopmentPossibilityWorkV7 {
  return new IncrementalPublicRedevelopmentPossibilityWorkV7(view, candidates);
}

class IncrementalPublicRedevelopmentPossibilityWorkV7 implements PublicRedevelopmentPossibilityWorkV7 {
  readonly operationCeiling: number;
  private phase:
    | "TILES"
    | "UNITS"
    | "CHOICES"
    | "TREASURES"
    | "ENTITLEMENTS"
    | "LEADERBOARD"
    | "CITIES"
    | "CANDIDATES"
    | "DONE" = "TILES";
  private index = 0;
  private graph: PublicEconomyGraphV7 | null = null;
  private readonly graphTiles: PublicEconomyGraphTileV7[] = [];
  private readonly unexploredKeys = new Set<string>();
  private readonly hostileUnitKeys = new Set<string>();
  private readonly pendingCityIds = new Set<CityId>();
  private readonly treasureKeys = new Set<string>();
  private readonly cityImprovementKeys = new Set<string>();
  private readonly developmentAllowedCityIds = new Set<CityId>();
  private readonly cityById = new Map<
    CityId,
    PublicEconomyGraphV7["cities"][number]
  >();
  private remainingMonumentEntitlements = 0;
  private publicOwnedCityCount: number | null = null;
  private ownedCityCount = 0;
  private footprintExact = true;
  private readonly values: PublicRedevelopmentChangePossibilityV7[] = [];
  private completed: readonly PublicRedevelopmentChangePossibilityV7[] | null =
    null;

  constructor(
    private readonly view: PlayerViewV7,
    private readonly candidates: readonly {
      readonly kind: "REDEVELOP";
      readonly at: CoordV7;
    }[],
  ) {
    this.operationCeiling =
      view.board.tiles.length +
      view.units.length +
      view.pendingChoices.length +
      view.treasureChests.length +
      view.viewer.achievementEntitlements.length +
      view.leaderboard.length +
      view.cities.length +
      candidates.length;
  }

  advance(maxOperations: number): PublicRedevelopmentPossibilityWorkProgressV7 {
    if (!Number.isSafeInteger(maxOperations) || maxOperations <= 0)
      throw new RangeError("maxOperations must be a positive safe integer");
    let operations = 0;
    while (operations < maxOperations && this.phase !== "DONE") {
      if (this.advanceOne()) operations += 1;
    }
    return {
      done: this.phase === "DONE",
      operations,
      result: this.completed,
    };
  }

  private advanceOne(): boolean {
    if (this.phase === "TILES") {
      const tile = this.view.board.tiles[this.index];
      if (tile === undefined) {
        this.phase = "UNITS";
        this.index = 0;
        return false;
      }
      const graphTile: PublicEconomyGraphTileV7 = tile.explored
        ? {
            at: tile.at,
            explored: true,
            terrain: tile.terrain,
            resource: tile.resource,
            improvement: tile.improvement,
            road: tile.road,
            site: tile.site,
            territoryCityId: tile.territoryCityId,
            territoryOwnerId: tile.territoryOwnerId,
          }
        : {
            at: tile.at,
            explored: false,
            terrain: null,
            resource: null,
            improvement: null,
            road: false,
            site: null,
            territoryCityId: null,
            territoryOwnerId: null,
          };
      this.graphTiles.push(graphTile);
      if (!tile.explored) this.unexploredKeys.add(coordKeyV7(tile.at));
      if (graphTile.territoryCityId !== null && graphTile.improvement !== null)
        this.cityImprovementKeys.add(
          `${graphTile.territoryCityId}:${graphTile.improvement}`,
        );
      this.index += 1;
      return true;
    }
    if (this.phase === "UNITS") {
      const unit = this.view.units[this.index];
      if (unit === undefined) {
        this.phase = "CHOICES";
        this.index = 0;
        return false;
      }
      if (
        unit.hp > 0 &&
        publicHostile(this.view, this.view.viewer.id, unit.ownerId)
      )
        this.hostileUnitKeys.add(coordKeyV7(unit.at));
      this.index += 1;
      return true;
    }
    if (this.phase === "CHOICES") {
      const choice = this.view.pendingChoices[this.index];
      if (choice === undefined) {
        this.phase = "TREASURES";
        this.index = 0;
        return false;
      }
      this.pendingCityIds.add(choice.cityId);
      this.index += 1;
      return true;
    }
    if (this.phase === "TREASURES") {
      const treasure = this.view.treasureChests[this.index];
      if (treasure === undefined) {
        this.phase = "ENTITLEMENTS";
        this.index = 0;
        return false;
      }
      this.treasureKeys.add(coordKeyV7(treasure));
      this.index += 1;
      return true;
    }
    if (this.phase === "ENTITLEMENTS") {
      const entitlement = this.view.viewer.achievementEntitlements[this.index];
      if (entitlement === undefined) {
        this.phase = "LEADERBOARD";
        this.index = 0;
        return false;
      }
      if (entitlement.unlocked && !entitlement.spent)
        this.remainingMonumentEntitlements += 1;
      this.index += 1;
      return true;
    }
    if (this.phase === "LEADERBOARD") {
      const entry = this.view.leaderboard[this.index];
      if (entry === undefined) {
        this.phase = "CITIES";
        this.index = 0;
        return false;
      }
      if (entry.isViewer) this.publicOwnedCityCount = entry.cityCount;
      this.index += 1;
      return true;
    }
    if (this.phase === "CITIES") {
      const city = this.view.cities[this.index];
      if (city === undefined) {
        this.graph = {
          board: {
            width: this.view.board.width,
            height: this.view.board.height,
            tiles: this.graphTiles,
          },
          cities: this.view.cities,
          ownerId: this.view.viewer.id,
          originalCapitalCityId: this.view.viewer.originalCapitalCityId,
          researchedTechs: this.view.viewer.researchedTechs,
          faction: this.view.viewer.faction,
          activePortKeys: new Set(),
          activeFishingHoleKeys: new Set(),
          ownIceKeys: new Set(),
          shutDockKeys: new Set(),
          resolvedPendingCityIds: new Set(),
          remainingMonumentEntitlements: this.remainingMonumentEntitlements,
        };
        this.phase = "CANDIDATES";
        this.index = 0;
        return false;
      }
      this.cityById.set(city.id, city);
      if (city.ownerId === this.view.viewer.id) {
        this.ownedCityCount += 1;
        const radius = city.expanded || city.landGrantUsed ? 2 : 1;
        for (let y = city.at.y - radius; y <= city.at.y + radius; y += 1)
          for (let x = city.at.x - radius; x <= city.at.x + radius; x += 1)
            if (
              x >= 0 &&
              y >= 0 &&
              x < this.view.board.width &&
              y < this.view.board.height &&
              this.unexploredKeys.has(coordKeyV7({ x, y }))
            )
              this.footprintExact = false;
        if (
          !this.hostileUnitKeys.has(coordKeyV7(city.at)) &&
          !this.pendingCityIds.has(city.id)
        )
          this.developmentAllowedCityIds.add(city.id);
      }
      this.index += 1;
      return true;
    }
    if (this.phase === "CANDIDATES") {
      const candidate = this.candidates[this.index];
      if (candidate === undefined) {
        this.completed = this.values;
        this.phase = "DONE";
        return false;
      }
      this.values.push({
        candidate,
        mayChangeImprovement: this.mayChangeImprovement(candidate),
      });
      this.index += 1;
      return true;
    }
    return false;
  }

  private mayChangeImprovement(candidate: {
    readonly kind: "REDEVELOP";
    readonly at: CoordV7;
  }): boolean {
    const graph = this.graph;
    if (
      graph === null ||
      !this.footprintExact ||
      this.publicOwnedCityCount !== this.ownedCityCount
    )
      return true;
    const index = candidate.at.y * graph.board.width + candidate.at.x;
    const tile = graph.board.tiles[index];
    if (
      tile === undefined ||
      !same(tile.at, candidate.at) ||
      !tile.explored ||
      (tile.improvement !== "FARM" &&
        tile.improvement !== "LUMBER_CAMP" &&
        tile.improvement !== "MINE")
    )
      return true;
    const current = tile.improvement;
    const afterTile: PublicEconomyGraphTileV7 = {
      ...tile,
      improvement: null,
      resource: publicRestoredResourceV7(
        this.view,
        tile.terrain,
        tile.improvement,
      ),
    };
    const enumeration: PublicPlacementEnumerationV7 = {
      view: this.view,
      graph,
      placements: [],
      placementsByCity: new Map(),
      entitlementsAvailable: this.remainingMonumentEntitlements > 0,
      treasureKeys: this.treasureKeys,
      cityImprovementKeys: this.cityImprovementKeys,
      developmentAllowedCityIds: this.developmentAllowedCityIds,
      cityById: this.cityById,
    };
    appendPublicPlacementsForTileV7(enumeration, afterTile);
    const replacements = enumeration.placements
      .map(publicPlacementImprovementV7)
      .filter((improvement) => improvement !== null);
    // A valid same-basic rebuild has a strictly positive exact placement
    // score: Farm/Mine restore two fixed population and Camp restores one,
    // while every affected adjacent processor or Market term is monotone and
    // the score has no cost term. If no same rebuild exists, the exact query's
    // undefined-replacement edge returns true, so this proof must also do so.
    // Placement adjacency excludes its center, making the original graph's
    // neighbors equivalent to the graph after removing this target.
    return (
      !replacements.includes(current) ||
      replacements.some((improvement) => improvement !== current)
    );
  }
}

function publicPlanningGraphExact(view: PlayerViewV7): boolean {
  const ownedCities = view.cities.filter(
    (city) => city.ownerId === view.viewer.id,
  );
  return (
    view.leaderboard.find((entry) => entry.isViewer)?.cityCount ===
      ownedCities.length &&
    ownedCities.every((city) => publicCityDevelopmentFootprintKnown(view, city))
  );
}

function publicSpatialBaselineV7(
  view: PlayerViewV7,
  graph: PublicEconomyGraphV7,
): number {
  const cached = PUBLIC_SPATIAL_BASELINES.get(view);
  if (cached !== undefined) return cached;
  const score = bestPublicNextPlacementTotalV7(view, graph);
  PUBLIC_SPATIAL_BASELINES.set(view, score);
  return score;
}

function graphAfterPublicCandidateV7(
  view: PlayerViewV7,
  graph: PublicEconomyGraphV7,
  candidate: CommandV7,
): PublicEconomyGraphV7 | null {
  if (candidate.kind === "CHOOSE_CITY_REWARD") {
    const city = view.cities.find(
      (value) =>
        value.id === candidate.cityId && value.ownerId === view.viewer.id,
    );
    if (city === undefined) return null;
    const resolvedPendingCityIds = new Set(graph.resolvedPendingCityIds);
    resolvedPendingCityIds.add(city.id);
    return { ...graph, resolvedPendingCityIds };
  }
  if (candidate.kind === "BUILD_MONUMENT") {
    const tile = graph.board.tiles.find((value) =>
      same(value.at, candidate.at),
    );
    if (
      tile?.explored !== true ||
      // Building placement (`pulp_wars-h0xx`, 7r106).
      !publicGraphGeneralBuildingTileV7(view, tile)
    )
      return null;
    return {
      ...replacePublicGraphTileV7(
        graph,
        candidate.at,
        publicBuiltTileV7(tile, "MONUMENT"),
      ),
      remainingMonumentEntitlements: Math.max(
        0,
        graph.remainingMonumentEntitlements - 1,
      ),
    };
  }
  if (!("at" in candidate)) return null;
  return graphAfterTileCommandV7(view, graph, candidate);
}

function bestPublicNextPlacementTotalV7(
  view: PlayerViewV7,
  graph: PublicEconomyGraphV7,
): number {
  const placements = enumeratePublicPlacementsIgnoringGatesV7(view, graph);
  const reservedTargets = new Set<string>();
  let remainingMonumentEntitlements = graph.remainingMonumentEntitlements;
  let total = 0;
  for (const city of graph.cities
    .filter((value) => value.ownerId === view.viewer.id)
    .sort((left, right) => left.id - right.id)) {
    const best = placements
      .filter(
        (placement) =>
          placement.cityId === city.id &&
          (placement.kind !== "BUILD_MONUMENT" ||
            remainingMonumentEntitlements > 0) &&
          !reservedTargets.has(coordKeyV7(placement.at)),
      )
      .map((placement) => ({
        placement,
        score: scorePublicPlacementV7(view, graph, placement),
      }))
      .sort(
        (left, right) =>
          right.score - left.score ||
          potentialKindOrdinalV7(left.placement.kind) -
            potentialKindOrdinalV7(right.placement.kind) ||
          left.placement.at.y - right.placement.at.y ||
          left.placement.at.x - right.placement.at.x,
      )[0];
    if (best !== undefined && best.score > 0) {
      total += best.score;
      if (!Number.isSafeInteger(total))
        throw new RangeError("INTEGER_OVERFLOW");
      reservedTargets.add(coordKeyV7(best.placement.at));
      if (best.placement.kind === "BUILD_MONUMENT")
        remainingMonumentEntitlements -= 1;
    }
  }
  return total;
}

function redevelopmentChangesImprovementV7(
  view: PlayerViewV7,
  before: PublicEconomyGraphV7,
  after: PublicEconomyGraphV7,
  candidate: { readonly kind: "REDEVELOP"; readonly at: CoordV7 },
  replacement: PublicPlacementV7 | undefined,
): boolean {
  const current = before.board.tiles.find((tile) =>
    same(tile.at, candidate.at),
  )?.improvement;
  if (current === undefined || current === null) return false;
  if (replacement === undefined) return true;
  const replaced = graphAfterPublicCandidateV7(view, after, {
    kind: replacement.kind,
    at: replacement.at,
  } as CommandV7);
  const next = replaced?.board.tiles.find((tile) =>
    same(tile.at, candidate.at),
  )?.improvement;
  return next !== current;
}

function publicPlacementImprovementV7(
  placement: PublicPlacementV7,
): ImprovementIdV7 | null {
  if (placement.kind === "BUILD_MONUMENT") return "MONUMENT";
  return (
    BASIC_ECONOMIC_ACTIONS_V7[placement.kind as BasicEconomicCommandKindV7]
      ?.improvement ??
    SPATIAL_ECONOMIC_ACTIONS_V7[placement.kind as SpatialEconomicCommandKindV7]
      ?.improvement ??
    null
  );
}

/**
 * Building placement (`pulp_wars-h0xx`, 7r106) on a public graph tile, as
 * the planner reads it: on land the general building rule (Grass, or Forest
 * with Forestry; never a Mountain; no resource blocks), on water (the
 * viewer's own ice, the only water with buildings) any tile.
 */
function publicGraphGeneralBuildingTileV7(
  view: PlayerViewV7,
  tile: PublicEconomyGraphTileV7,
): boolean {
  if (tile.terrain === "SHALLOW_WATER" || tile.terrain === "DEEP_WATER")
    return true;
  return generalBuildingFitsTerrainV7(
    tile.terrain,
    view.viewer.researchedTechs,
  );
}

function enumeratePublicPlacementsIgnoringGatesV7(
  view: PlayerViewV7,
  graph: PublicEconomyGraphV7,
): readonly PublicPlacementV7[] {
  const enumeration = createPublicPlacementEnumerationV7(view, graph);
  for (const tile of graph.board.tiles) {
    appendPublicPlacementsForTileV7(enumeration, tile);
  }
  return enumeration.placements;
}

interface PublicPlacementEnumerationV7 {
  readonly view: PlayerViewV7;
  readonly graph: PublicEconomyGraphV7;
  readonly placements: PublicPlacementV7[];
  readonly placementsByCity: Map<CityId, PublicPlacementV7[]>;
  readonly entitlementsAvailable: boolean;
  readonly treasureKeys: ReadonlySet<string>;
  readonly cityImprovementKeys: ReadonlySet<string>;
  readonly developmentAllowedCityIds?: ReadonlySet<CityId>;
  readonly cityById: ReadonlyMap<
    CityId,
    PublicEconomyGraphV7["cities"][number]
  >;
}

function createPublicPlacementEnumerationV7(
  view: PlayerViewV7,
  graph: PublicEconomyGraphV7,
  /** The enumeration of the same view's base graph (`pulp_wars-3s1c`). */
  base?: PublicPlacementEnumerationV7,
): PublicPlacementEnumerationV7 {
  const changedAt = graph.changedFrom?.at;
  // A candidate that leaves its tile's building as it was (a Road, a
  // harvest) leaves the buildings of every city as they were.
  const sameBuildings =
    base !== undefined &&
    (graph.board.tiles === base.graph.board.tiles ||
      (changedAt !== undefined &&
        graph.changedFrom?.graph === base.graph &&
        tileAtV7(graph.board, changedAt)?.improvement ===
          tileAtV7(base.graph.board, changedAt)?.improvement));
  let cityImprovementKeys = base?.cityImprovementKeys;
  if (cityImprovementKeys === undefined || !sameBuildings) {
    const keys = new Set<string>();
    for (const tile of graph.board.tiles)
      if (tile.territoryCityId !== null && tile.improvement !== null)
        keys.add(`${tile.territoryCityId}:${tile.improvement}`);
    cityImprovementKeys = keys;
  }
  return {
    view,
    graph,
    placements: [],
    placementsByCity: new Map(),
    entitlementsAvailable: graph.remainingMonumentEntitlements > 0,
    treasureKeys:
      base?.treasureKeys ?? new Set(view.treasureChests.map(coordKeyV7)),
    cityImprovementKeys,
    cityById: economyCityByIdV7(graph.cities),
  };
}

/**
 * The one tile (null: none) and the city a candidate of the planner changes
 * (`pulp_wars-3s1c`).
 */
interface PublicPlacementReuseV7 {
  readonly at: CoordV7 | null;
  readonly cityId: CityId | null;
}

const chebyshevV7 = (left: CoordV7, right: CoordV7): number =>
  Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));

function appendPlacementsV7(
  enumeration: PublicPlacementEnumerationV7,
  placements: readonly PublicPlacementV7[],
): void {
  const first = placements[0];
  if (first === undefined) return;
  let ofCity = enumeration.placementsByCity.get(first.cityId);
  if (ofCity === undefined) {
    ofCity = [];
    enumeration.placementsByCity.set(first.cityId, ofCity);
  }
  for (const placement of placements) {
    enumeration.placements.push(placement);
    ofCity.push(placement);
  }
}

function appendPublicPlacementsForTileV7(
  enumeration: PublicPlacementEnumerationV7,
  tile: PublicEconomyGraphTileV7,
): void {
  const {
    view,
    graph,
    placements,
    entitlementsAvailable,
    treasureKeys,
    cityImprovementKeys,
    developmentAllowedCityIds,
  } = enumeration;
  const beforeLength = placements.length;
  // The Rift (RULESET_7_RIFT.md section 3): nothing is built on a Rift.
  if (tile.terrain === "RIFT") return;
  if (
    tile.explored &&
    tile.territoryOwnerId === null &&
    tile.territoryCityId === null &&
    tile.terrain !== null &&
    tile.site === null &&
    !tile.road
  ) {
    const capitalId = view.viewer.originalCapitalCityId;
    const placement = {
      cityId: capitalId,
      at: tile.at,
      kind: "BUILD_ROAD",
    } as const;
    placements.push(placement);
    let capitalPlacements = enumeration.placementsByCity.get(capitalId);
    if (capitalPlacements === undefined) {
      capitalPlacements = [];
      enumeration.placementsByCity.set(capitalId, capitalPlacements);
    }
    capitalPlacements.push(placement);
    return;
  }
  if (
    !tile.explored ||
    tile.territoryOwnerId !== view.viewer.id ||
    tile.territoryCityId === null ||
    !(
      developmentAllowedCityIds?.has(tile.territoryCityId) ??
      publicCityAllowsDevelopmentV7(view, graph, tile.territoryCityId)
    )
  )
    return;
  {
    for (const kind of Object.keys(
      BASIC_ECONOMIC_ACTIONS_V7,
    ) as BasicEconomicCommandKindV7[]) {
      const rule = BASIC_ECONOMIC_ACTIONS_V7[kind];
      if (
        tile.site === null &&
        // The frozen sea redesign (`pulp_wars-5ti.26`, section 2.6): the
        // Fishing Hole's terrain is nominal. An Ice Folk seat cuts one in
        // its own ice, Shallow or Deep, and with the gates ignored (Rime
        // and Pack Ice make or take the ice) in any water of its territory.
        (kind === "BUILD_FISHING_HOLE"
          ? view.viewer.faction === "ICE_FOLK" &&
            (tile.terrain === "SHALLOW_WATER" || tile.terrain === "DEEP_WATER")
          : tile.terrain === rule.terrain) &&
        // 7r106: Game does not block a Lumber Camp, nor Fish or Pearls a
        // Fishing Hole; each uses its resource up.
        (kind === "BUILD_LUMBER_CAMP"
          ? lumberCampResourceFitsV7(tile.resource)
          : kind === "BUILD_FISHING_HOLE" || tile.resource === rule.resource) &&
        tile.improvement === null &&
        !treasureKeys.has(coordKeyV7(tile.at))
      )
        placements.push({ cityId: tile.territoryCityId, at: tile.at, kind });
    }
    for (const kind of Object.keys(
      SPATIAL_ECONOMIC_ACTIONS_V7,
    ) as SpatialEconomicCommandKindV7[]) {
      const rule = SPATIAL_ECONOMIC_ACTIONS_V7[kind];
      if (
        // Building placement (`pulp_wars-h0xx`, 7r106).
        !publicGraphGeneralBuildingTileV7(view, tile) ||
        tile.site !== null ||
        tile.improvement !== null ||
        treasureKeys.has(coordKeyV7(tile.at)) ||
        cityImprovementKeys.has(`${tile.territoryCityId}:${rule.improvement}`)
      )
        continue;
      if (
        spatialPlacementCountV7(
          graph,
          tile.at,
          rule.improvement,
          enumeration.cityById,
        ) >= rule.placementMinimum
      )
        placements.push({ cityId: tile.territoryCityId, at: tile.at, kind });
    }
    if (
      entitlementsAvailable &&
      publicGraphGeneralBuildingTileV7(view, tile) &&
      tile.site === null &&
      tile.improvement === null &&
      // Any number of Monuments per city (pulp_wars-d8xm).
      !treasureKeys.has(coordKeyV7(tile.at))
    )
      placements.push({
        cityId: tile.territoryCityId,
        at: tile.at,
        kind: "BUILD_MONUMENT",
      });
    if (
      tile.site === null &&
      tile.resource === null &&
      tile.improvement === null &&
      tile.terrain === "FOREST"
    )
      placements.push({
        cityId: tile.territoryCityId,
        at: tile.at,
        kind: "CLEAR_FOREST",
      });
    if (
      tile.site === null &&
      tile.resource === null &&
      tile.improvement === null &&
      tile.terrain === "GRASS"
    )
      placements.push({
        cityId: tile.territoryCityId,
        at: tile.at,
        kind: "REPLANT_FOREST",
      });
    if (tile.site === null && !tile.road)
      placements.push({
        cityId: tile.territoryCityId,
        at: tile.at,
        kind: "BUILD_ROAD",
      });
    if (tile.improvement !== null)
      placements.push({
        cityId: tile.territoryCityId,
        at: tile.at,
        kind: "REDEVELOP",
      });
  }
  if (placements.length > beforeLength) {
    let cityPlacements = enumeration.placementsByCity.get(tile.territoryCityId);
    if (cityPlacements === undefined) {
      cityPlacements = [];
      enumeration.placementsByCity.set(tile.territoryCityId, cityPlacements);
    }
    cityPlacements.push(...placements.slice(beforeLength));
  }
}

/** The score of a placement where it is known without scoring it again. */
type KnownPlacementScoreV7 = (
  placement: PublicPlacementV7,
) => number | undefined;

interface IncrementalBestSelectionV7 {
  readonly graph: PublicEconomyGraphV7;
  readonly placementsByCity: ReadonlyMap<CityId, readonly PublicPlacementV7[]>;
  readonly knownScore: KnownPlacementScoreV7;
  readonly cities: readonly PublicEconomyGraphV7["cities"][number][];
  readonly reservedTargets: Set<string>;
  readonly bestByTarget: Map<
    string,
    { readonly placement: PublicPlacementV7; readonly score: number }
  >;
  cityIndex: number;
  placementIndex: number;
  remainingMonumentEntitlements: number;
  total: number;
  best: {
    readonly placement: PublicPlacementV7;
    readonly score: number;
  } | null;
}

function createIncrementalBestSelectionV7(
  view: PlayerViewV7,
  graph: PublicEconomyGraphV7,
  placementsByCity: ReadonlyMap<CityId, readonly PublicPlacementV7[]>,
  knownScore: KnownPlacementScoreV7,
): IncrementalBestSelectionV7 {
  return {
    graph,
    placementsByCity,
    knownScore,
    cities: graph.cities
      .filter((city) => city.ownerId === view.viewer.id)
      .sort((left, right) => left.id - right.id),
    reservedTargets: new Set(),
    bestByTarget: new Map(),
    cityIndex: 0,
    placementIndex: 0,
    remainingMonumentEntitlements: graph.remainingMonumentEntitlements,
    total: 0,
    best: null,
  };
}

function advanceIncrementalBestSelectionV7(
  view: PlayerViewV7,
  selection: IncrementalBestSelectionV7,
): boolean {
  while (selection.cityIndex < selection.cities.length) {
    const city = selection.cities[selection.cityIndex];
    if (city === undefined) break;
    const placements = selection.placementsByCity.get(city.id) ?? [];
    const placement = placements[selection.placementIndex];
    if (placement !== undefined) {
      selection.placementIndex += 1;
      const score =
        selection.knownScore(placement) ??
        scorePublicPlacementV7(view, selection.graph, placement);
      if (publicPlacementImprovementV7(placement) !== null) {
        const targetKey = coordKeyV7(placement.at);
        const targetBest = selection.bestByTarget.get(targetKey);
        if (
          targetBest === undefined ||
          score > targetBest.score ||
          (score === targetBest.score &&
            comparePublicPlacementV7(placement, targetBest.placement) < 0)
        )
          selection.bestByTarget.set(targetKey, { placement, score });
      }
      if (
        (placement.kind === "BUILD_MONUMENT" &&
          selection.remainingMonumentEntitlements <= 0) ||
        selection.reservedTargets.has(coordKeyV7(placement.at))
      )
        return true;
      if (
        selection.best === null ||
        score > selection.best.score ||
        (score === selection.best.score &&
          comparePublicPlacementV7(placement, selection.best.placement) < 0)
      )
        selection.best = { placement, score };
      return true;
    }
    if (selection.best !== null && selection.best.score > 0) {
      selection.total += selection.best.score;
      if (!Number.isSafeInteger(selection.total))
        throw new RangeError("INTEGER_OVERFLOW");
      selection.reservedTargets.add(coordKeyV7(selection.best.placement.at));
      if (selection.best.placement.kind === "BUILD_MONUMENT")
        selection.remainingMonumentEntitlements -= 1;
    }
    selection.cityIndex += 1;
    selection.placementIndex = 0;
    selection.best = null;
  }
  return false;
}

function comparePublicPlacementV7(
  left: PublicPlacementV7,
  right: PublicPlacementV7,
): number {
  return (
    potentialKindOrdinalV7(left.kind) - potentialKindOrdinalV7(right.kind) ||
    left.at.y - right.at.y ||
    left.at.x - right.at.x
  );
}

class IncrementalPublicPlanningWorkV7 implements PublicPlanningWorkV7 {
  private readonly graph: PublicEconomyGraphV7;
  private readonly factKeyWork: Generator<void, string>;
  private factKey: string | null = null;
  private reuseEntry: PublicPlanningReuseEntryV7 | null = null;
  private readonly candidates: readonly CommandV7[];
  private readonly exact: boolean;
  private phase:
    | "REUSE_FACT_SCAN"
    | "REUSE_RECONSTRUCTION"
    | "BASE_ENUMERATION"
    | "BASE_SCORING"
    | "BASE_SELECTION"
    | "CANDIDATE_START"
    | "CANDIDATE_ENUMERATION"
    | "CANDIDATE_SELECTION"
    | "DONE" = "REUSE_FACT_SCAN";
  private enumeration: PublicPlacementEnumerationV7;
  private tileIndex = 0;
  private placementIndex = 0;
  private candidateIndex = 0;
  private selection: IncrementalBestSelectionV7 | null = null;
  private readonly baseScores = new Map<PublicPlacementV7, number>();
  private readonly baseByTile: PublicPlacementV7[][] = [];
  private baseEnumeration: PublicPlacementEnumerationV7 | null = null;
  private reuse: PublicPlacementReuseV7 | null = null;
  private readonly potentialStats = new Map<
    PublicEconomicPotentialKindV7,
    { targets: number; bestSpatialScore: number }
  >();
  private readonly scores: PublicSpatialPlanScoreV7[] = [];
  private baseline = 0;
  private completed: PublicPlanningWorkResultV7 | null = null;

  constructor(
    private readonly view: PlayerViewV7,
    candidates: readonly CommandV7[],
    private readonly local = false,
  ) {
    this.candidates = [...candidates];
    this.graph = publicEconomyGraph(view);
    this.factKeyWork = createPublicPlanningFactKeyWorkV7(view);
    this.exact = publicPlanningGraphExact(view);
    this.enumeration = createPublicPlacementEnumerationV7(view, this.graph);
    for (const kind of ECONOMIC_POTENTIAL_KINDS_V7)
      this.potentialStats.set(kind, { targets: 0, bestSpatialScore: 0 });
  }

  advance(maxOperations: number): PublicPlanningWorkProgressV7 {
    if (!Number.isSafeInteger(maxOperations) || maxOperations <= 0)
      throw new RangeError("maxOperations must be a positive safe integer");
    let operations = 0;
    while (operations < maxOperations && this.phase !== "DONE") {
      if (this.advanceOne()) operations += 1;
    }
    return {
      done: this.phase === "DONE",
      operations,
      result: this.completed,
    };
  }

  private advanceOne(): boolean {
    if (this.phase === "REUSE_FACT_SCAN") {
      const progress = this.factKeyWork.next();
      if (!progress.done) return true;
      // The local plan's results never stand in for the exact plan's.
      this.factKey = this.local ? `LOCAL|${progress.value}` : progress.value;
      this.reuseEntry = planningReuseEntryV7(this.factKey) ?? null;
      this.phase =
        this.reuseEntry === null
          ? this.exact
            ? "BASE_ENUMERATION"
            : "CANDIDATE_START"
          : "REUSE_RECONSTRUCTION";
      return true;
    }
    if (this.phase === "REUSE_RECONSTRUCTION") {
      const candidate = this.candidates[this.candidateIndex];
      if (candidate === undefined) {
        this.finishReuse();
        return false;
      }
      const cacheKey = commandTextV7(candidate);
      const reusedScore = this.reuseEntry?.scores.get(cacheKey);
      if (
        reusedScore === undefined &&
        publicPlanningCandidateMayAffectGraphV7(candidate)
      ) {
        this.reuseEntry = null;
        this.scores.length = 0;
        this.candidateIndex = 0;
        PUBLIC_SPATIAL_SCORES.delete(this.view);
        this.phase = this.exact ? "BASE_ENUMERATION" : "CANDIDATE_START";
        return true;
      }
      this.recordCandidateScore(candidate, reusedScore ?? 0);
      this.candidateIndex += 1;
      return true;
    }
    if (this.phase === "BASE_ENUMERATION") {
      const tile = this.graph.board.tiles[this.tileIndex];
      if (tile !== undefined) {
        const from = this.enumeration.placements.length;
        appendPublicPlacementsForTileV7(this.enumeration, tile);
        this.baseByTile[this.tileIndex] =
          this.enumeration.placements.slice(from);
        this.tileIndex += 1;
        return true;
      }
      this.baseEnumeration = this.enumeration;
      this.phase = "BASE_SCORING";
      this.placementIndex = 0;
      return false;
    }
    if (this.phase === "BASE_SCORING") {
      const placement = this.enumeration.placements[this.placementIndex];
      if (placement !== undefined) {
        const score = scorePublicPlacementV7(this.view, this.graph, placement);
        this.baseScores.set(placement, score);
        const stats = this.potentialStats.get(placement.kind);
        if (stats !== undefined) {
          stats.targets += 1;
          stats.bestSpatialScore = Math.max(stats.bestSpatialScore, score);
        }
        this.placementIndex += 1;
        return true;
      }
      this.selection = createIncrementalBestSelectionV7(
        this.view,
        this.graph,
        this.enumeration.placementsByCity,
        (placement) => this.baseScores.get(placement),
      );
      this.phase = "BASE_SELECTION";
      return false;
    }
    if (this.phase === "BASE_SELECTION") {
      if (
        this.selection !== null &&
        advanceIncrementalBestSelectionV7(this.view, this.selection)
      )
        return true;
      this.baseline = this.selection?.total ?? 0;
      PUBLIC_SPATIAL_BASELINES.set(this.view, this.baseline);
      this.selection = null;
      this.phase = "CANDIDATE_START";
      return false;
    }
    if (this.phase === "CANDIDATE_START") {
      const candidate = this.candidates[this.candidateIndex];
      if (candidate === undefined) {
        this.finish();
        return false;
      }
      const after = this.exact
        ? graphAfterPublicCandidateV7(this.view, this.graph, candidate)
        : null;
      if (after === null) {
        this.recordCandidateScore(candidate, 0);
        this.candidateIndex += 1;
        return true;
      }
      this.enumeration = createPublicPlacementEnumerationV7(
        this.view,
        after,
        this.baseEnumeration ?? undefined,
      );
      this.reuse = this.reuseAfter(candidate);
      this.tileIndex = 0;
      this.phase = "CANDIDATE_ENUMERATION";
      return true;
    }
    if (this.phase === "CANDIDATE_ENUMERATION") {
      const tile = this.enumeration.graph.board.tiles[this.tileIndex];
      if (tile !== undefined) {
        const reused =
          this.enumeration.entitlementsAvailable ===
          this.baseEnumeration?.entitlementsAvailable
            ? this.reusedPlacements(tile)
            : undefined;
        if (reused === undefined)
          appendPublicPlacementsForTileV7(this.enumeration, tile);
        else appendPlacementsV7(this.enumeration, reused);
        this.tileIndex += 1;
        return true;
      }
      this.selection = createIncrementalBestSelectionV7(
        this.view,
        this.enumeration.graph,
        this.enumeration.placementsByCity,
        (placement) => this.unchangedScore(placement),
      );
      this.phase = "CANDIDATE_SELECTION";
      return false;
    }
    if (this.phase === "CANDIDATE_SELECTION") {
      if (
        this.selection !== null &&
        advanceIncrementalBestSelectionV7(this.view, this.selection)
      )
        return true;
      const candidate = this.candidates[this.candidateIndex];
      if (candidate !== undefined) {
        this.recordCandidateScore(
          candidate,
          (this.selection?.total ?? 0) - this.baseline,
        );
        if (candidate.kind === "REDEVELOP" && this.selection !== null) {
          let cached = PUBLIC_REDEVELOPMENT_CHANGES.get(this.view);
          if (cached === undefined) {
            cached = new Map();
            PUBLIC_REDEVELOPMENT_CHANGES.set(this.view, cached);
          }
          const best = this.selection.bestByTarget.get(
            coordKeyV7(candidate.at),
          );
          cached.set(
            commandTextV7(candidate),
            redevelopmentChangesImprovementV7(
              this.view,
              this.graph,
              this.selection.graph,
              { kind: "REDEVELOP", at: candidate.at },
              best !== undefined && best.score > 0 ? best.placement : undefined,
            ),
          );
        }
      }
      this.selection = null;
      this.candidateIndex += 1;
      this.phase = "CANDIDATE_START";
      return false;
    }
    return false;
  }

  private reuseAfter(candidate: CommandV7): PublicPlacementReuseV7 | null {
    if (this.baseEnumeration === null) return null;
    const at = "at" in candidate ? candidate.at : null;
    return {
      at,
      cityId:
        at !== null
          ? (tileAtV7(this.graph.board, at)?.territoryCityId ?? null)
          : "cityId" in candidate
            ? candidate.cityId
            : null,
    };
  }

  /**
   * The base placements of `tile` when the candidate cannot have changed
   * them: whether a building fits reads the eight tiles around it, and the
   * buildings and the pending choice of its own city.
   */
  private reusedPlacements(
    tile: PublicEconomyGraphTileV7,
  ): readonly PublicPlacementV7[] | undefined {
    const reuse = this.reuse;
    if (
      reuse === null ||
      (reuse.at !== null && chebyshevV7(tile.at, reuse.at) <= 1) ||
      (tile.territoryCityId !== null && tile.territoryCityId === reuse.cityId)
    )
      return undefined;
    return this.baseByTile[this.tileIndex];
  }

  /**
   * The base score of a placement the candidate cannot have changed. A score
   * is a difference between the totals before and after the placement: it
   * reads the buildings next to the placement's tile, each of which reads
   * the eight tiles around it, so nothing farther than
   * `PLACEMENT_SCORE_REACH_V7` from it counts.
   */
  private unchangedScore(placement: PublicPlacementV7): number | undefined {
    const reuse = this.reuse;
    if (
      reuse === null ||
      (reuse.at !== null &&
        chebyshevV7(placement.at, reuse.at) <= PLACEMENT_SCORE_REACH_V7)
    )
      return undefined;
    const known = this.baseScores.get(placement);
    if (known !== undefined) return known;
    // Made anew for the candidate's own city: the same placement by its kind.
    const { width } = this.graph.board;
    const before = this.baseByTile[
      placement.at.y * width + placement.at.x
    ]?.find((entry) => entry.kind === placement.kind);
    return before === undefined ? undefined : this.baseScores.get(before);
  }

  private recordCandidateScore(command: CommandV7, score: number): void {
    this.scores.push({ command, score });
    let cached = PUBLIC_SPATIAL_SCORES.get(this.view);
    if (cached === undefined) {
      cached = new Map();
      PUBLIC_SPATIAL_SCORES.set(this.view, cached);
    }
    cached.set(commandTextV7(command), score);
  }

  private finish(): void {
    const potentials = publicEconomicPotentialKindsV7(this.view).map(
      (command) => ({
        command,
        ...(this.potentialStats.get(command) ?? {
          targets: 0,
          bestSpatialScore: 0,
        }),
      }),
    );
    PUBLIC_ECONOMIC_POTENTIALS.set(this.view, potentials);
    this.completed = { potentials, scores: this.scores };
    if (this.factKey === null)
      throw new RangeError("Public planning fact scan did not complete");
    retainPlanningReuseEntryV7(this.factKey, {
      potentials: potentials.map((potential) => ({ ...potential })),
      scores: new Map(
        this.scores.map(({ command, score }) => [
          commandTextV7(command),
          score,
        ]),
      ),
      redevelopmentChanges: new Map(
        PUBLIC_REDEVELOPMENT_CHANGES.get(this.view) ?? [],
      ),
    });
    this.phase = "DONE";
  }

  private finishReuse(): void {
    const reused = this.reuseEntry;
    if (reused === null)
      throw new RangeError("Public planning reuse entry was lost");
    const potentials = reused.potentials.map((potential) => ({ ...potential }));
    PUBLIC_ECONOMIC_POTENTIALS.set(this.view, potentials);
    PUBLIC_REDEVELOPMENT_CHANGES.set(
      this.view,
      new Map(reused.redevelopmentChanges),
    );
    this.completed = { potentials, scores: this.scores };
    this.phase = "DONE";
  }
}

function publicPlanningCandidateMayAffectGraphV7(
  candidate: CommandV7,
): boolean {
  return (
    candidate.kind === "CHOOSE_CITY_REWARD" ||
    candidate.kind === "GATHER_PEARLS" ||
    candidate.kind === "BUILD_PORT" ||
    candidate.kind === "BUILD_SHIPYARD" ||
    candidate.kind === "BUILD_ICE_FORTRESS" ||
    candidate.kind === "CULTIVATE_FOREST" ||
    candidate.kind === "BLAST_MOUNTAIN" ||
    ECONOMIC_POTENTIAL_KINDS_V7.includes(candidate.kind as never)
  );
}

function scorePublicPlacementV7(
  view: PlayerViewV7,
  graph: PublicEconomyGraphV7,
  placement: PublicPlacementV7,
): number {
  const tile = tileAtV7(graph.board, placement.at);
  if (tile === undefined) return 0;
  const basic =
    BASIC_ECONOMIC_ACTIONS_V7[placement.kind as BasicEconomicCommandKindV7];
  const spatial =
    SPATIAL_ECONOMIC_ACTIONS_V7[placement.kind as SpatialEconomicCommandKindV7];
  const after =
    placement.kind === "BUILD_MONUMENT"
      ? replacePublicGraphTileV7(
          graph,
          placement.at,
          publicBuiltTileV7(tile, "MONUMENT"),
        )
      : graphAfterTileCommandV7(
          view,
          graph,
          {
            kind: placement.kind as Exclude<
              PublicEconomicPotentialKindV7,
              "BUILD_MONUMENT"
            >,
            at: placement.at,
          } as Extract<CommandV7, { at: CoordV7 }>,
          tile,
        );
  if (after === null) return 0;
  const change = publicGraphChangeAfterSingleTileV7(
    graph,
    after,
    view.viewer.id,
    placement.at,
  );
  const permanentPopulation =
    basic?.populationCategory === "PERMANENT" ? basic.population : 0;
  const populationDelta = permanentPopulation + change.population;
  const recurringCoinDelta = change.recurringCoins;
  const improvement =
    placement.kind === "BUILD_MONUMENT"
      ? "MONUMENT"
      : (basic?.improvement ?? spatial?.improvement ?? null);
  const evaluation =
    improvement === null
      ? null
      : spatialContributionAtV7(after, placement.at, improvement);
  return (
    8 * populationDelta +
    18 * recurringCoinDelta +
    2 * (evaluation?.contributingTiles.length ?? 0) +
    3 *
      Math.max(
        evaluation?.distinctTypes.length ?? 0,
        evaluation?.distinctFamilies.length ?? 0,
      ) +
    4 * (evaluation?.oppositePairAxes.length ?? 0) +
    (placement.kind === "BUILD_ROAD" && recurringCoinDelta > 0 ? 4 : 0) -
    // Building placement (`pulp_wars-h0xx`, 7r106): a building over a
    // resource uses it up, giving up what it would have given
    // (`consumedResourcePopulationV7`).
    8 * placementConsumedPopulationV7(improvement, tile.resource)
  );
}

/** The population a building gives up by using its tile's resource up (7r106). */
function placementConsumedPopulationV7(
  improvement: ImprovementIdV7 | null,
  resource: PublicEconomyGraphTileV7["resource"],
): number {
  if (improvement === null) return 0;
  return consumedResourcePopulationV7(
    resourceConsumedByBuildingV7(improvement, resource),
  );
}

const GRAPH_DEPENDENT_IMPROVEMENTS_V7: ReadonlySet<ImprovementIdV7> = new Set([
  "WINDMILL",
  "SAWMILL",
  "FORGE",
  "WORKSHOP",
  "MARKET",
]);

const graphDependentTileV7 = (
  tile: PublicEconomyGraphTileV7 | undefined,
  x: number,
  y: number,
): boolean =>
  tile !== undefined &&
  tile.at.x === x &&
  tile.at.y === y &&
  tile.improvement !== null &&
  GRAPH_DEPENDENT_IMPROVEMENTS_V7.has(tile.improvement);

/**
 * What a one-tile change adds to the owner's improvement population and
 * Market income. A placement's score is this difference, so the totals
 * themselves are never needed.
 */
function publicGraphChangeAfterSingleTileV7(
  before: PublicEconomyGraphV7,
  after: PublicEconomyGraphV7,
  ownerId: PlayerId,
  changedAt: CoordV7,
): { readonly population: number; readonly recurringCoins: number } {
  // The change contains only improvement population and Market income, not
  // road population or trade sets. Every graph-dependent improvement reads
  // only its eight neighbors, so a one-tile mutation has no distant outputs.
  const width = before.board.width;
  let population = 0;
  let recurringCoins = 0;
  for (let y = changedAt.y - 1; y <= changedAt.y + 1; y += 1)
    for (let x = changedAt.x - 1; x <= changedAt.x + 1; x += 1) {
      const beforeTile = before.board.tiles[y * width + x];
      const afterTile = after.board.tiles[y * width + x];
      if (
        !(x === changedAt.x && y === changedAt.y) &&
        !graphDependentTileV7(beforeTile, x, y) &&
        !graphDependentTileV7(afterTile, x, y)
      )
        continue;
      if (beforeTile === undefined || afterTile === undefined) continue;
      const prior = publicTileGraphOutputV7(before, beforeTile, ownerId);
      const next = publicTileGraphOutputV7(after, afterTile, ownerId);
      population += next.population - prior.population;
      recurringCoins += next.recurringCoins - prior.recurringCoins;
      if (
        !Number.isSafeInteger(population) ||
        !Number.isSafeInteger(recurringCoins)
      )
        throw new RangeError("INTEGER_OVERFLOW");
    }
  return { population, recurringCoins };
}

function publicTileGraphOutputV7(
  graph: PublicEconomyGraphV7,
  tile: PublicEconomyGraphTileV7,
  ownerId: PlayerId,
): { readonly population: number; readonly recurringCoins: number } {
  if (
    tile.improvement === null ||
    tile.territoryCityId === null ||
    economyCityByIdV7(graph.cities).get(tile.territoryCityId)?.ownerId !==
      ownerId
  )
    return { population: 0, recurringCoins: 0 };
  const contribution = spatialContributionAtV7(
    graph,
    tile.at,
    tile.improvement,
  );
  return {
    population:
      tile.improvement === "PORT" || tile.improvement === "SHIPYARD"
        ? Number(graph.activePortKeys.has(coordKeyV7(tile.at))) *
          publicDockPopulationV7(graph, tile.improvement)
        : contribution.population,
    recurringCoins:
      tile.improvement === "MARKET"
        ? marketCoinsV7(contribution.marketIncome)
        : contribution.marketIncome,
  };
}

function publicCityAllowsDevelopmentV7(
  view: PlayerViewV7,
  graph: PublicEconomyGraphV7,
  cityId: CityId,
): boolean {
  const city = view.cities.find((candidate) => candidate.id === cityId);
  // Siege rules (`pulp_wars-0pgd`, 7r80): a besieged city develops. A
  // hostile unit on a tile blocks only this turn's command
  // (`publicTileCommandLegal`), not the plan for the tile.
  return (
    city?.ownerId === view.viewer.id &&
    (!view.pendingChoices.some((choice) => choice.cityId === city.id) ||
      graph.resolvedPendingCityIds.has(city.id))
  );
}

function potentialKindOrdinalV7(kind: PublicEconomicPotentialKindV7): number {
  return ECONOMIC_POTENTIAL_KINDS_V7.indexOf(kind);
}

function coordKeyV7(at: CoordV7): string {
  return tileKeyV7(at);
}

export function previewCityCapacityV7(
  state: GameStateV7,
  cityId: CityId,
): {
  readonly cityId: CityId;
  readonly capacity: number;
  readonly assigned: number;
  readonly available: number;
  readonly overCapacity: number;
  /**
   * Revision 19: the capacity slots of each role the city's owner can
   * produce (a role with a cost in its registration), in role order.
   */
  readonly roleSlots: readonly {
    readonly role: UnitRoleIdV7;
    readonly slots: number;
  }[];
} | null {
  const city = state.cities.find((item) => item.id === cityId);
  if (city === undefined) return null;
  const capacity = cityUnitCapacityV7(state, city);
  // Revision 19 section 5.1: `assigned` is the used-slot sum.
  const assigned = assignedUnitCountV7(state, cityId);
  return {
    cityId,
    capacity,
    assigned,
    available: Math.max(0, capacity - assigned),
    overCapacity: Math.max(0, assigned - capacity),
    roleSlots: UNIT_ROLE_IDS_V7.filter(
      (role) => seatRoleRuleV7(state, city.ownerId, role).cost !== null,
    ).map((role) => ({
      role,
      slots: seatRoleMechanicsV7(state, city.ownerId, role).capacitySlots,
    })),
  };
}

export function previewDisbandV7(
  state: GameStateV7,
  viewerId: PlayerId,
  unitId: UnitId,
): {
  readonly unitId: UnitId;
  readonly refund: number;
  readonly homeCityId: CityId | null;
  readonly complete: true;
} | null {
  const unit = state.units.find((item) => item.id === unitId);
  if (unit === undefined || unit.ownerId !== viewerId) return null;
  const result = applyCommandV7(state, viewerId, { kind: "DISBAND", unitId });
  if (!result.accepted) return null;
  const event = result.events.find((item) => item.kind === "UNIT_DISBANDED");
  return event?.kind === "UNIT_DISBANDED"
    ? {
        unitId,
        refund: event.coinDelta,
        homeCityId: unit.homeCityId,
        complete: true,
      }
    : null;
}
export function previewPillageV7(
  state: GameStateV7,
  viewerId: PlayerId,
  unitId: UnitId,
): {
  readonly unitId: UnitId;
  readonly at: CoordV7;
  readonly cityId: CityId;
  readonly improvement: ImprovementIdV7;
  readonly coinDelta: 1;
  readonly resourceRestored:
    "FERTILE_GROUND" | "ORE" | "UNKNOWN_RESOURCE" | null;
  readonly complete: true;
} | null {
  const result = applyCommandV7(state, viewerId, { kind: "PILLAGE", unitId });
  if (!result.accepted) return null;
  const event = result.events.find(
    (item) => item.kind === "IMPROVEMENT_PILLAGED",
  );
  const afterTile =
    event?.kind === "IMPROVEMENT_PILLAGED"
      ? viewForV7(result.state, viewerId).board.tiles[
          event.at.y * result.state.board.width + event.at.x
        ]
      : undefined;
  return event?.kind === "IMPROVEMENT_PILLAGED"
    ? {
        unitId,
        at: event.at,
        cityId: event.cityId,
        improvement: event.improvement,
        coinDelta: 1,
        resourceRestored:
          afterTile?.explored === true
            ? projectedRestoredResource(afterTile.resource)
            : null,
        complete: true,
      }
    : null;
}
export function previewCaptureSpoilsV7(
  state: GameStateV7,
  viewerId: PlayerId,
  unitId: UnitId,
): {
  readonly unitId: UnitId;
  readonly cityId: CityId;
  readonly coins: 0 | 2;
  readonly firstHostileCapture: boolean;
  readonly complete: true;
} | null {
  const result = applyCommandV7(state, viewerId, { kind: "CAPTURE", unitId });
  if (!result.accepted) return null;
  const capture = result.events.find((item) => item.kind === "CITY_CAPTURED");
  if (capture?.kind !== "CITY_CAPTURED") return null;
  const spoils = result.events.some((item) => item.kind === "SPOILS_AWARDED");
  return {
    unitId,
    cityId: capture.cityId,
    coins: spoils ? 2 : 0,
    firstHostileCapture: capture.from !== null && spoils,
    complete: true,
  };
}

function store(
  view: PlayerViewV7,
  commands: readonly CommandV7[],
): readonly CommandV7[] {
  COMMAND_CACHE.set(view, commands);
  return commands;
}

function publicCommandOfferingAllowedV7(view: PlayerViewV7): boolean {
  if (
    view.outcome !== null ||
    view.viewer.status !== "ACTIVE" ||
    view.turnOrder[view.activeSeatIndex] !== view.viewer.id ||
    view.pendingChoices.length > 0
  )
    return false;
  return true;
}

function asView(
  input: GameStateV7 | PlayerViewV7,
  viewerId?: PlayerId,
): PlayerViewV7 {
  if ("leaderboard" in input) return input;
  if (viewerId === undefined)
    throw new RangeError("A viewer is required for authoritative state");
  return viewForV7(input, viewerId);
}

/**
 * Section 10: the Recover facts of one of the viewer's own units, from the
 * `PlayerView` alone. Own units stand on explored tiles, so the public
 * territory owner is exact (Restless is a body rule of the unit's kind, the
 * Mind Control revision), and Deep Winter is the viewer's own research.
 */
function publicRecoveryFactsV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
): RecoveryFactsV7 {
  const tile = tileAtView(view, unit.at);
  const inOwnTerritory =
    tile?.explored === true && tile.territoryOwnerId === unit.ownerId;
  return {
    form: unit.form,
    hp: unit.hp,
    maxHp: unit.maxHp,
    activation: unit.activation,
    // A daemon never heals (`pulp_wars-1uof`, 7r139: no construct now).
    construct: unitIsConstructV7(view, unit) || unitIsSummonedV7(unit),
    restless: factionRulesV7(unitFactionV7(view, unit)).restless,
    inOwnTerritory,
    byOwnActivePort:
      unit.form === "NAVAL" &&
      [tile, ...adjacentPublicTiles(view, unit.at)].some(
        (candidate) =>
          candidate !== undefined &&
          ((publicActiveOwnedPort(view, candidate, unit.ownerId) &&
            // The frozen sea redesign (section 2.6): nothing recovers on a
            // dock on ice.
            !(candidate === tile && isIceAtV7(view, unit.at))) ||
            // The Ice Folk sea beasts (`pulp_wars-lf1r`, 7r142): the
            // viewer's own active Fishing Hole is its dock.
            (unit.ownerId === view.viewer.id &&
              publicActiveFishingHoleKeysV7(view).has(
                coordKeyV7(candidate.at),
              ))),
      ),
    deepWinter:
      inOwnTerritory &&
      isIceFolkLandUnitV7(view, unit) &&
      unitCapabilitiesV7(view, unit, view.viewer.researchedTechs).deepWinter,
  };
}

/** One unit End Turn would heal, and by how much. */
export interface IdleRecoveryV7 {
  readonly unitId: UnitId;
  readonly amount: number;
}

/**
 * Section 10 idle recovery, previewed: the viewer's own units that recover
 * by themselves if the viewer ends the turn now, in unit-ID order, each with
 * the HP it regains, by the shared predicate `recoverEligibleV7` and the
 * amount End Turn applies (a `HEAL`, `pulp_wars-6y2r`, 7r143, heals the
 * same amount now). Empty whenever the viewer is offered no command.
 */
export function queryIdleRecoveryV7(
  input: GameStateV7 | PlayerViewV7,
  viewerId?: PlayerId,
): readonly IdleRecoveryV7[] {
  const view = asView(input, viewerId);
  if (!publicCommandOfferingAllowedV7(view)) return [];
  // `pulp_wars-mch9.61`: a cultist that chants has acted (End Turn's own
  // rule, `unitChantsV7`).
  return view.units
    .filter(
      (unit) =>
        unit.ownerId === view.viewer.id &&
        !unitChantsV7(view.cult.rituals, unit.id),
    )
    .map((unit) => ({ unit, facts: publicRecoveryFactsV7(view, unit) }))
    .filter(({ facts }) => recoverEligibleV7(facts))
    .map(({ unit, facts }) => ({
      unitId: unit.id,
      amount: recoveryGainV7(facts),
    }))
    .sort((left, right) => left.unitId - right.unitId);
}

/**
 * Themed naval branches, Drowned Crews (`pulp_wars-5ti.17`): a visible
 * unit's Drowned Crew (`drownedCrewOfV7`). The viewer's own unit reads the
 * viewer's research, so a preview of its kill is exact. Another seat's
 * Drowned Crews and Navigation are private (a ship's public stats never
 * tell its owner's naval research), so a ship of another seat whose role
 * has the ability is assumed to have both, as a hostile Patrol Boat's Ram
 * is: the preview of a retaliation that would sink the viewer's ship says
 * it may rise for the enemy.
 */
function publicDrownedCrewV7(
  view: PlayerViewV7,
  unit: PublicUnitV7,
): { readonly deepWater: boolean } | null {
  if (unit.ownerId === view.viewer.id)
    return drownedCrewOfV7(view, unit, view.viewer.researchedTechs);
  return unitRoleRuleV7(view, unit).abilities.includes("DROWNED_CREW")
    ? { deepWater: true }
    : null;
}

function exploredTerrainAtV7(
  view: PlayerViewV7,
  at: CoordV7,
): string | undefined {
  const tile = tileAtView(view, at);
  return tile?.explored === true ? tile.terrain : undefined;
}

function tileAtView(view: PlayerViewV7, at: CoordV7) {
  if (
    !Number.isSafeInteger(at.x) ||
    !Number.isSafeInteger(at.y) ||
    at.x < 0 ||
    at.y < 0 ||
    at.x >= view.board.width ||
    at.y >= view.board.height
  )
    return undefined;
  const tile = view.board.tiles[at.y * view.board.width + at.x];
  return tile?.at.x === at.x && tile.at.y === at.y ? tile : undefined;
}

function publicHostile(
  view: PlayerViewV7,
  left: PlayerId,
  right: PlayerId,
): boolean {
  if (left === right) return false;
  return !cooperativeAlliesV7(view.setup, view.humanPlayerId, left, right);
}

/**
 * Siege rules (`pulp_wars-0pgd`, `pulp-wars-poc-7r80`; RULESET_7_CURRENT.md
 * section 8.1): whether a visible unit hostile to the viewer (a neutral
 * unit included, an ally's not) stands on `at`. No tile command of the
 * viewer but Blast Mountain targets such a tile (`TILE_ENEMY_OCCUPIED`).
 * The public copy of `isTileEnemyOccupiedV7`.
 */
export function publicTileEnemyOccupiedV7(
  view: PlayerViewV7,
  at: CoordV7,
): boolean {
  // One pass over the units for each view: the tile-command query asks
  // for every tile and command kind.
  let keys = PUBLIC_ENEMY_OCCUPIED_TILES.get(view);
  if (keys === undefined) {
    keys = new Set<string>();
    for (const unit of view.units)
      if (
        unit.hp > 0 &&
        unit.ownerId !== view.viewer.id &&
        !publicAllied(view, view.viewer.id, unit.ownerId)
      )
        keys.add(coordKeyV7(unit.at));
    PUBLIC_ENEMY_OCCUPIED_TILES.set(view, keys);
  }
  return keys.has(coordKeyV7(at));
}

function publicCityBesieged(view: PlayerViewV7, at: CoordV7): boolean {
  let byCity = PUBLIC_CITY_BESIEGED.get(view);
  if (byCity === undefined) {
    byCity = new Map();
    PUBLIC_CITY_BESIEGED.set(view, byCity);
  }
  const cityKey = coordKeyV7(at);
  const cached = byCity.get(cityKey);
  if (cached !== undefined) return cached;
  const besieged = view.units.some(
    (unit) =>
      unit.hp > 0 &&
      publicHostile(view, view.viewer.id, unit.ownerId) &&
      same(unit.at, at),
  );
  byCity.set(cityKey, besieged);
  return besieged;
}

function publicCityDevelopmentFootprintKnown(
  view: PlayerViewV7,
  city: PlayerViewV7["cities"][number],
): boolean {
  let byCity = PUBLIC_CITY_DEVELOPMENT_FOOTPRINT_KNOWN.get(view);
  if (byCity === undefined) {
    byCity = new Map();
    PUBLIC_CITY_DEVELOPMENT_FOOTPRINT_KNOWN.set(view, byCity);
  }
  const cached = byCity.get(city.id);
  if (cached !== undefined) return cached;
  const radius = city.expanded || city.landGrantUsed ? 2 : 1;
  let known = true;
  for (let y = city.at.y - radius; y <= city.at.y + radius && known; y += 1)
    for (let x = city.at.x - radius; x <= city.at.x + radius; x += 1) {
      if (x < 0 || y < 0 || x >= view.board.width || y >= view.board.height)
        continue;
      if (tileAtView(view, { x, y })?.explored !== true) {
        known = false;
        break;
      }
    }
  byCity.set(city.id, known);
  return known;
}

function publicCaptureTarget(view: PlayerViewV7, at: CoordV7): boolean {
  const tile = tileAtView(view, at);
  if (tile?.explored !== true) return false;
  if (tile.site === "VILLAGE" && tile.territoryOwnerId === null) return true;
  const city = view.cities.find((candidate) => same(candidate.at, at));
  return (
    city !== undefined &&
    publicHostile(view, view.viewer.id, city.ownerId) &&
    !view.units.some(
      (unit) =>
        unit.ownerId !== view.viewer.id && unit.hp > 0 && same(unit.at, at),
    )
  );
}

function projectedRestoredResource(
  resource: Extract<PlayerTileViewV7, { explored: true }>["resource"],
): "FERTILE_GROUND" | "ORE" | "UNKNOWN_RESOURCE" | null {
  return resource === "FERTILE_GROUND" ||
    resource === "ORE" ||
    resource === "UNKNOWN_RESOURCE"
    ? resource
    : null;
}

/**
 * `pulp_wars-2yc.79`: the explored improvements of a frozen tile list, by
 * city (a frozen list of frozen tiles cannot change).
 */
const CITY_IMPROVEMENTS_V7 = new WeakMap<
  PlayerViewV7["board"]["tiles"],
  ReadonlyMap<CityId | null, ReadonlySet<ImprovementIdV7 | null>>
>();

function cityHasImprovement(
  view: PlayerViewV7,
  cityId: CityId,
  improvement: ImprovementIdV7,
): boolean {
  const tiles = view.board.tiles;
  let byCity = CITY_IMPROVEMENTS_V7.get(tiles);
  if (
    byCity === undefined &&
    Object.isFrozen(tiles) &&
    tiles.every((tile) => Object.isFrozen(tile))
  ) {
    const built = new Map<CityId | null, Set<ImprovementIdV7 | null>>();
    for (const tile of tiles) {
      if (!tile.explored) continue;
      let improvements = built.get(tile.territoryCityId);
      if (improvements === undefined) {
        improvements = new Set();
        built.set(tile.territoryCityId, improvements);
      }
      improvements.add(tile.improvement);
    }
    byCity = built;
    CITY_IMPROVEMENTS_V7.set(tiles, built);
  }
  if (byCity !== undefined && cityId === cityId && improvement === improvement)
    return byCity.get(cityId)?.has(improvement) ?? false;
  return tiles.some(
    (tile) =>
      tile.explored &&
      tile.territoryCityId === cityId &&
      tile.improvement === improvement,
  );
}

function publicTileCommandLegal(
  view: PlayerViewV7,
  tile: Extract<PlayerTileViewV7, { explored: true }>,
  kind: (typeof TILE_KINDS)[number],
  unlocked: ReadonlySet<string>,
  /** The city of the tile's territory, found once for all kinds. */
  city: PlayerViewV7["cities"][number] | undefined,
): boolean {
  if (!unlocked.has(kind)) return false;
  // The Rift (RULESET_7_RIFT.md section 3): no tile command targets a Rift.
  if (tile.terrain === "RIFT") return false;
  // `pulp_wars-4k1j`: a mission's curiosity in territory takes no building,
  // Fertile Ground, or (a Grass-only kind) Forest; as the reducer refuses.
  const curiosityAction =
    kind in BASIC_ECONOMIC_ACTIONS_V7 ||
    kind in SPATIAL_ECONOMIC_ACTIONS_V7 ||
    kind === "BUILD_PORT"
      ? "BUILD"
      : kind === "CULTIVATE_FOREST" || kind === "REPLANT_FOREST"
        ? kind
        : null;
  if (
    curiosityAction !== null &&
    curiosityRefusesTileActionV7(view.curiosities, tile.at, curiosityAction)
  )
    return false;
  // The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.6): an Ice
  // Folk seat builds on its own ice; any improvement on water (a dock, or a
  // building on ice) may be redeveloped.
  const ownIce =
    tile.biome === null &&
    iceBuildableV7(view.viewer.faction, view.viewer.id, iceAtV7(view, tile.at));
  if (
    tile.biome === null &&
    !["HARVEST_FISH", "GATHER_PEARLS", "BUILD_PORT", "BUILD_SHIPYARD"].includes(
      kind,
    ) &&
    kind !== "REDEVELOP" &&
    !(ownIce && ICE_TILE_KINDS_V7.has(kind))
  )
    return false;
  if (
    (kind === "BUILD_FISHING_HOLE" || kind === "BUILD_ICE_FORTRESS") &&
    !ownIce
  )
    return false;
  const neutralRoad =
    kind === "BUILD_ROAD" &&
    tile.territoryCityId === null &&
    tile.territoryOwnerId === null;
  // Tuning 3 (`pulp_wars-w49.3`): a Mountain outside the viewer's territory
  // (and outside an ally's) may be blasted next to one of its land units.
  if (kind === "BLAST_MOUNTAIN" && tile.territoryOwnerId !== view.viewer.id)
    return (
      publicBlastTileLegalV7(view, tile) &&
      (tile.territoryOwnerId === null ||
        !publicAllied(view, view.viewer.id, tile.territoryOwnerId)) &&
      view.units.some(
        (unit) =>
          unit.ownerId === view.viewer.id &&
          unit.form === "LAND" &&
          chebyshev(unit.at, tile.at) === 1,
      )
    );
  if (
    (!neutralRoad && city?.ownerId !== view.viewer.id) ||
    // Siege rules (`pulp_wars-0pgd`, 7r80): a siege blocks no tile command;
    // a hostile unit on the tile blocks every one but Blast Mountain.
    (kind !== "BLAST_MOUNTAIN" && publicTileEnemyOccupiedV7(view, tile.at)) ||
    (city !== undefined &&
      view.pendingChoices.some((choice) => choice.cityId === city.id))
  )
    return false;
  if (neutralRoad)
    return (
      view.viewer.coins >= 2 &&
      tile.biome !== null &&
      tile.site === null &&
      !tile.road &&
      (tile.terrain !== "MOUNTAIN" ||
        view.viewer.researchedTechs.includes("ENGINEERING"))
    );
  if (city === undefined) return false;
  const basic =
    BASIC_ECONOMIC_ACTIONS_V7[kind as keyof typeof BASIC_ECONOMIC_ACTIONS_V7];
  if (basic !== undefined)
    return (
      view.viewer.coins >= basic.cost &&
      !view.treasureChests.some((chest) => same(chest, tile.at)) &&
      tile.site === null &&
      // The Fishing Hole: any terrain of its own ice (checked above).
      (kind === "BUILD_FISHING_HOLE" || tile.terrain === basic.terrain) &&
      // 7r106: Game does not block a Lumber Camp, nor Fish or Pearls a
      // Fishing Hole; each uses its resource up.
      (kind === "BUILD_LUMBER_CAMP"
        ? lumberCampResourceFitsV7(tile.resource)
        : kind === "BUILD_FISHING_HOLE" || tile.resource === basic.resource) &&
      (kind === "HARVEST_FISH"
        ? tile.improvement === null ||
          ((tile.improvement === "PORT" || tile.improvement === "SHIPYARD") &&
            publicActiveOwnedPort(view, tile, view.viewer.id))
        : tile.improvement === null)
    );
  if (kind === "GATHER_PEARLS")
    return (
      view.viewer.coins >= GATHER_PEARLS_V7.cost &&
      tile.resource === "PEARLS" &&
      (tile.terrain === "SHALLOW_WATER" || tile.terrain === "DEEP_WATER") &&
      (tile.terrain !== "DEEP_WATER" ||
        view.viewer.researchedTechs.includes("NAVIGATION")) &&
      ((tile.improvement !== "PORT" && tile.improvement !== "SHIPYARD") ||
        publicActiveOwnedPort(view, tile, view.viewer.id))
    );
  if (kind === "BUILD_PORT")
    return (
      view.viewer.coins >= 4 &&
      // A Port on open Shallow Water; an Ice Folk seat has no Port unlock
      // (no Ice Harbour since `pulp_wars-s55m.2`).
      view.viewer.faction !== "ICE_FOLK" &&
      iceAtV7(view, tile.at) === undefined &&
      tile.terrain === "SHALLOW_WATER" &&
      tile.improvement === null &&
      tile.site === null &&
      !tile.road &&
      // No dock where a Walrus swims (every unit on an explored tile is in
      // the view).
      !swimmerOnTileV7(view, view.units, tile.at) &&
      adjacentPublicTiles(view, tile.at).some(
        (near) =>
          near.explored &&
          near.biome !== null &&
          near.territoryCityId === city.id,
      )
    );
  if (kind === "BUILD_SHIPYARD")
    return (
      view.viewer.coins >= 5 &&
      view.viewer.researchedTechs.includes("NAVAL_ENGINEERING") &&
      tile.improvement === "PORT" &&
      publicActiveOwnedPort(view, tile, view.viewer.id) &&
      publicCityDevelopmentFootprintKnown(view, city) &&
      !cityHasImprovement(view, city.id, "SHIPYARD")
    );
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): an Ice Fortress on
  // an active own Fishing Hole (own ice, no hostile unit on it: checked
  // above), one per city.
  if (kind === "BUILD_ICE_FORTRESS")
    return (
      view.viewer.coins >= ICE_FORTRESS_COST_V7 &&
      tile.improvement === "FISHING_HOLE" &&
      publicCityDevelopmentFootprintKnown(view, city) &&
      !cityHasImprovement(view, city.id, "ICE_FORTRESS")
    );
  const spatial =
    SPATIAL_ECONOMIC_ACTIONS_V7[
      kind as keyof typeof SPATIAL_ECONOMIC_ACTIONS_V7
    ];
  if (spatial !== undefined) {
    if (
      view.viewer.coins < spatial.cost ||
      !publicCityDevelopmentFootprintKnown(view, city) ||
      view.treasureChests.some((chest) => same(chest, tile.at)) ||
      tile.site !== null ||
      // Building placement (`pulp_wars-h0xx`, 7r106).
      !publicGeneralBuildingTileV7(view, tile) ||
      tile.improvement !== null ||
      cityHasImprovement(view, city.id, spatial.improvement)
    )
      return false;
    // The economy rejig (`pulp_wars-w49.16`, 7r54): a Windmill, Sawmill,
    // Forge, or Workshop counts every contributor of the viewer next to
    // it, on any of its cities' land, shared or not, so the placement
    // needs only one of them (the viewer's own tiles are always known).
    // `pulp_wars-9c3n` (7r151): so does a Market (before, a contributor
    // counted for one Market only, and the offer needed one that was
    // certain to serve this one).
    if (
      kind === "BUILD_WINDMILL" ||
      kind === "BUILD_SAWMILL" ||
      kind === "BUILD_FORGE" ||
      kind === "BUILD_WORKSHOP" ||
      kind === "BUILD_MARKET"
    )
      return (
        spatialContributionAtV7(
          publicEconomyGraph(view),
          tile.at,
          spatial.improvement,
        ).placementCount >= spatial.placementMinimum
      );
    return true;
  }
  if (kind === "CLEAR_FOREST")
    return (
      tile.site === null &&
      tile.terrain === "FOREST" &&
      tile.resource === null &&
      tile.improvement === null
    );
  if (kind === "REPLANT_FOREST")
    return (
      view.viewer.coins >= 4 &&
      tile.site === null &&
      tile.terrain === "GRASS" &&
      tile.resource === null &&
      tile.improvement === null
    );
  if (kind === "CULTIVATE_FOREST")
    return (
      view.viewer.coins >= 4 &&
      tile.site === null &&
      tile.terrain === "FOREST" &&
      tile.resource === null &&
      tile.improvement === null
    );
  if (kind === "BLAST_MOUNTAIN") return publicBlastTileLegalV7(view, tile);
  if (kind === "BUILD_ROAD")
    return (
      view.viewer.coins >= 2 &&
      tile.biome !== null &&
      tile.site === null &&
      !tile.road &&
      (tile.terrain !== "MOUNTAIN" ||
        view.viewer.researchedTechs.includes("ENGINEERING"))
    );
  return (
    kind === "REDEVELOP" &&
    tile.improvement !== null &&
    ((tile.improvement !== "PORT" && tile.improvement !== "SHIPYARD") ||
      !view.units.some((unit) => same(unit.at, tile.at)))
  );
}

/**
 * Building placement (`pulp_wars-h0xx`, 7r106; RULESET_7_CURRENT.md section
 * 8.1): the terrain and resource conditions of a general building (Windmill,
 * Sawmill, Forge, Workshop, Market, Monument) on an explored tile. On land
 * the shared rule: Grass, or Forest with Forestry (the build clears it),
 * never a Mountain, and no resource blocks it (it is used up), on ice (the
 * caller has checked it is the viewer's own) too.
 */
function publicGeneralBuildingTileV7(
  view: PlayerViewV7,
  tile: {
    readonly biome: unknown;
    readonly terrain: TerrainIdV7 | null;
    readonly resource: unknown;
  },
): boolean {
  if (tile.biome === null) return true;
  return generalBuildingFitsTerrainV7(
    tile.terrain,
    view.viewer.researchedTechs,
  );
}

/** The tile and Coin conditions of a Blast Mountain, wherever it lies. */
function publicBlastTileLegalV7(
  view: PlayerViewV7,
  tile: Extract<PlayerTileViewV7, { explored: true }>,
): boolean {
  return (
    view.viewer.coins >= BLAST_MOUNTAIN_COST_V7 &&
    tile.site === null &&
    tile.terrain === "MOUNTAIN" &&
    // Tuning 1 (7r46): an Ore Mountain may be blasted.
    (tile.resource === null || tile.resource === "ORE") &&
    tile.improvement === null &&
    !tile.fieldDefense
  );
}

function adjacentPublicTiles(
  view: PlayerViewV7,
  at: CoordV7,
): PlayerTileViewV7[] {
  const result: PlayerTileViewV7[] = [];
  for (let y = at.y - 1; y <= at.y + 1; y += 1)
    for (let x = at.x - 1; x <= at.x + 1; x += 1) {
      if (x === at.x && y === at.y) continue;
      const tile = tileAtView(view, { x, y });
      if (tile !== undefined) result.push(tile);
    }
  return result;
}

function publicCombatPreviewCore(
  view: PlayerViewV7,
  attackerId: UnitId,
  targetUnitId: UnitId,
  options: CombatOptionsV7 = {},
): CombatPreviewV7 | null {
  const attacker = view.units.find(
    (unit) => unit.id === attackerId && unit.ownerId === view.viewer.id,
  );
  const target = view.units.find((unit) => unit.id === targetUnitId);
  // `pulp_wars-befg`: a Whirl also hits own and allied units next to the
  // Whirligig (`whirlHit`, for its preview only; never an offered target).
  if (
    attacker === undefined ||
    target === undefined ||
    (!publicHostile(view, attacker.ownerId, target.ownerId) &&
      options.whirlHit !== true)
  )
    return null;
  const attackerRule = unitRoleRuleV7(view, attacker);
  const defenderRule = unitRoleRuleV7(view, target);
  const attackerMechanics = unitRoleMechanicsV7(view, attacker);
  const distance = chebyshev(attacker.at, target.at);
  // The Dwarf revision section 7.3: an unmoved Clockwork Gunner's second
  // shot.
  // The Vampire and Banshee rework (`pulp_wars-ty6i`): the Feast attack.
  const twinShot =
    twinShotReadyV7(view, attacker) || feastReadyV7(view, attacker);
  const attackReady =
    !primaryUsedForQuery(attacker) ||
    attacker.activation.overrunActive ||
    twinShot;
  // The Snow Golem and the Mammoth (`pulp_wars-3qtp`, 7r134): a Sweep
  // flank hit is part of an attack whose primary target passed these.
  if (
    options.sweepFlankHit !== true &&
    (attacker.form === "EMBARKED" ||
      attacker.form === "EGG" ||
      !attackerRule.abilities.includes("ATTACK") ||
      // The Candy revision section 5.3: a Crashed unit cannot attack.
      unitIsCrashedV7(view, attacker.id) ||
      !attackReady ||
      (!attacker.activation.overrunActive &&
        !twinShot &&
        attacker.activation.attacksUsed >= 1) ||
      primaryActionBlockedAfterMoveV7(view, attacker) ||
      distance < attackerRule.minimumRange ||
      distance > publicAttackMaximumRangeV7(view, attacker) ||
      // The Cultists (`pulp_wars-mch9.8`, section 9.1): a frog does not
      // attack; and (the Cult redesign, `pulp_wars-mch9.33`, section 8.1) a
      // unit beside a standing hostile idol attacks only an Idol Bearer
      // beside it (Awestruck).
      unitIsFrogV7(view, attacker) ||
      awestruckRefusingAttackV7(view, view.units, attacker, target.id) !== null)
  )
    return null;
  // The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md sections 5.2
  // and 5.3): a torpedo targets only units afloat, and a submerged
  // Submarine is attacked only from an adjacent tile.
  const torpedo = attackIsTorpedoV7(view, attacker);
  if (
    (torpedo && !isAfloatFormV7(target.form)) ||
    (distance > 1 && unitIsSubmergedV7(view, target))
  )
    return null;
  // Section 4.1: a Patrol Boat that moved this turn rams a target afloat.
  const ram = attackIsRamV7(
    view,
    attacker,
    target,
    distance,
    view.viewer.researchedTechs,
  );
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): Harpoons.
  const harpoon = attackHarpoonsV7(
    view,
    attacker,
    target,
    view.viewer.researchedTechs,
  );
  const attackStats = view.unitStats.find(
    (stats) => stats.unitId === attacker.id,
  );
  const defenseStats = view.unitStats.find(
    (stats) => stats.unitId === target.id,
  );
  if (attackStats === undefined || defenseStats === undefined) return null;
  const attack = attackStats.stats.find((stat) => stat.id === "ATTACK");
  const defense = defenseStats.stats.find((stat) => stat.id === "DEFENSE");
  if (attack === undefined || defense === undefined) return null;
  if (defense.visibility === "BASE_ONLY") return null;
  // Revision 17 Gang Up counts only the viewer's own (always visible) units.
  const gangUp = gangUpBonusV7(view, view.units, attacker, target);
  // The Ledger (`pulp_wars-v0uy`, 7r155): the target is visible, so its
  // debt to the viewer is in the view.
  const bloodDebt = bloodDebtPreviewV7(
    attacker,
    publicBloodDebtV7(view, attacker.ownerId, target.id),
  );
  // Revision 20 Charge!: the run-up is already in the public Attack total
  // (the `RUN_UP` modifier); it is reported separately as `runUp`.
  const charge = attackIsChargeV7(view, attacker);
  const runUpAttack2 = chargeRunUpAttack2V7(
    view,
    attacker,
    view.viewer.researchedTechs,
  );
  // The Ice Folk revision (section 8, step 1): a Rockfall replaces the role
  // Attack, and Cold Blood is added against a Frozen target (Planted went
  // with `pulp_wars-3qtp`, 7r134).
  const attackerMechanics0 = unitRoleMechanicsV7(view, attacker);
  const attackerLand = attacker.form === "LAND";
  // Ice Folk freeze rework (`pulp_wars-s55m.1`): a ship or an embarked unit
  // is Frozen like anyone (never an Egg).
  const targetFrozen =
    target.form !== "EGG" &&
    (options.assumeTargetFrozen === true || isFrozenV7(view.frozen, target.id));
  // The Cultists (`pulp_wars-mch9.8`, RULESET_7_CULTISTS.md section 9.1):
  // a frog (public on a visible unit) defends with a flat 0.5, has no
  // fortification and no cover, and never strikes back.
  const targetFrog = target.form === "LAND" && unitIsFrogV7(view, target);
  const rockfallApplied =
    attackerLand && attackerMechanics0.rockfallAttack2 > 0 && distance === 2;
  const coldBloodApplied =
    attackerLand && attackerMechanics0.coldBloodBonus2 > 0 && targetFrozen;
  // The Undead pass, correction (`pulp_wars-w49.13`): Carrion.
  const carrionApplied =
    attackerLand &&
    attackerMechanics0.carrionBonus2 > 0 &&
    (view.bitten.some((entry) => entry.unitId === target.id) ||
      view.plagued.some((entry) => entry.unitId === target.id));
  const chargeApplied =
    attackerRule.abilities.includes("CHARGE") &&
    view.viewer.researchedTechs.includes("RAIDING") &&
    attacker.activation.moved &&
    attacker.activation.movedPathLength >= 2 &&
    attacker.activation.attacksUsed === 0;
  const inspiredApplied =
    attacker.activation.inspired && attacker.activation.attacksUsed === 0;
  // The Candy revision section 5.2: the Rush bonus of a Rushed attacker is
  // already in the public Attack total (the `SUGAR_RUSH` modifier); the
  // estimate option `assumeSugarRush` adds it for a unit that could Rush.
  const assumeRushed = options.assumeSugarRush === true;
  const rushInStats = attack.modifiers.some(
    (modifier) => modifier.source === "SUGAR_RUSH",
  );
  const assumedRush2 = rushInStats
    ? 0
    : sugarRushAttack2V7(view, attacker, {
        chargeApplied,
        inspiredApplied,
        assumeRushed,
      });
  // `pulp_wars-befg`: a land-form Whirligig's attack is a Whirl, which
  // nothing answers (no retaliation, Shock Field, Frostbite, Bounce, or
  // Toothache either way), as the canonical preview computes it.
  const whirls = attackIsWhirlV7(view, attacker);
  // The Candy redesign (RULESET_7_CANDY_REDESIGN.md section 6.2): the
  // attacker's own Toothache (public on a visible unit), after every other
  // modifier; it is not in the public Attack total.
  const toothacheAttack = !whirls && unitHasToothacheV7(view, attacker.id);
  const attack2BeforeToothache =
    rationalToHalfUnits(attack.total) +
    assumedRush2 +
    // Themed naval branches (`pulp_wars-5ti.18`): a Horned Prow's run-up
    // (the viewer's own unit: its activation is public to it).
    (ram
      ? ramBonus2V7(view, attacker, attacker.activation.movedPathLength)
      : 0) +
    // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): Harpoons (the
    // viewer's research, exact for its own attacker).
    (harpoon ? HARPOON_ATTACK2_V7 : 0) +
    gangUp * 2 +
    (bloodDebt?.attack ?? 0) * 2 +
    (rockfallApplied
      ? attackerMechanics0.rockfallAttack2 - attackerRule.attack2
      : 0) +
    (coldBloodApplied ? attackerMechanics0.coldBloodBonus2 : 0) +
    (carrionApplied ? attackerMechanics0.carrionBonus2 : 0) +
    // The Dinosaur pass (7r53): Pack Hunt (own units are always visible).
    packHuntAttack2V7(view, view.units, attacker, target, view.huntedThisTurn);
  const attack2 = attack2AfterToothacheV7(
    attack2BeforeToothache,
    toothacheAttack,
  );
  // The Martian revision section 6.1: the halving of a half-power ray is
  // already in the public Attack total (the `HALF_POWER` modifier).
  const rayPower = rayPowerV7(view, attacker, attacker.activation.moved);
  const targetTile = tileAtView(view, target.at);
  if (targetTile?.explored !== true) return null;
  // Revision 19 Acid: a land-form Spitter's attack ignores the defender's
  // cover and fortification.
  const acid = attackHasAcidV7(attackerRule, attacker);
  // Revision 20: Charge! removes every fortification level and Wallbreaker
  // the City Walls levels. The public tile level is Walls plus Field Defense.
  // The Martian revision: a walker or flyer has no fortification or cover.
  const targetTakesCover = unitTakesCoverV7(view, target);
  const tileFortification =
    targetTakesCover && targetTile.territoryOwnerId === target.ownerId
      ? (targetTile.fortificationLevel ?? 0)
      : 0;
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): an Ice Fortress's
  // level is in the Field Defense part, as in the canonical parts.
  const tileFieldDefense = Math.min(
    tileFortification,
    targetTile.fieldDefense
      ? FIELD_DEFENSE_FORTIFICATION_LEVELS_V7
      : targetTile.improvement === "ICE_FORTRESS"
        ? ICE_FORTRESS_FORTIFICATION_LEVELS_V7
        : 0,
  );
  // The Dwarf revision section 8: Dig In is one level in the Field Defense
  // part (never added to Field Defense), read from the target's public
  // stats (its owner's technologies are private).
  const dugIn = targetTakesCover && publicUnitIsDugInV7(view, target.id);
  const breach = attackBreachesV7(
    view,
    attacker,
    distance,
    view.viewer.researchedTechs,
  );
  // The giants' signatures (RULESET_7_GIANTS.md section 6.7): Siege Hammer.
  const siegeHammer = attackSiegeHammerV7(view, attacker, distance);
  const { fortificationLevel, fortificationIgnored } = attackFortificationV7(
    {
      walls: tileFortification - tileFieldDefense,
      fieldDefense: Math.max(tileFieldDefense, dugIn ? 1 : 0),
    },
    {
      acid,
      charge,
      ignoresCityWalls: attackIgnoresCityWallsV7(
        view,
        attacker,
        view.viewer.researchedTechs,
      ),
      // The Martian revision section 6.5: the Disintegrator.
      disintegrator:
        rayPower !== "NONE" &&
        unitCapabilitiesV7(view, attacker, view.viewer.researchedTechs)
          .raysIgnoreFortification,
      // The Herald's `ignoresFortification` (a Snow Golem's Boulders until
      // `pulp_wars-3qtp`, 7r134).
      ignoresFortification:
        attackerLand && attackerMechanics0.ignoresFortification,
      // The Dwarf revision section 10.1: a Blasting Steam Cannon.
      blasting: cannonIgnoresFortificationV7(
        view,
        attacker,
        view.viewer.researchedTechs,
      ),
      // Tuning 1 Breach: a melee attack of an owner with Explosives.
      breach,
      siegeHammer,
    },
  );
  // Revision 19 section 6.2: an Egg defends with a fixed 1.
  const defense2 =
    target.form === "EMBARKED"
      ? 2
      : target.form === "EGG"
        ? EGG_DEFENSE2_V7
        : targetFrog
          ? FROG_DEFENSE2_V7
          : // Tuning 5: the Human Guard is open to ranged attacks. The ninth
            // unit (7r55): a Cracked unit has 1 less Defense (the public
            // `crackedThisTurn` of a visible unit).
            unitDefense2AtDistanceV7(
              view,
              target,
              defenderRule,
              unitRoleMechanicsV7(view, target),
              distance,
            ) +
            fortificationLevel * 2;
  // The Ice Folk revision section 6.2: Snow cover from the public Snow flag
  // (a hidden Witch's Blizzard is not known; `hiddenBlizzardPossible`).
  // `pulp_wars-1wy.3`: Snow cover is x 1.25 and yields to the x 1.5 of a
  // Forest or Mountain (the shared `coverBonusV7`).
  // Tuning 3 (`pulp_wars-w49.3`): Forest cover needs the target owner's
  // Forestry, which is private; the target's public Defense breakdown says
  // whether the terrain cover applies.
  const terrainCover =
    !acid &&
    !targetFrog &&
    targetTakesCover &&
    terrainGivesCoverV7(
      targetTile.terrain,
      publicUnitHasTerrainCoverV7(view, target.id),
    );
  const snowCover =
    !acid &&
    !targetFrog &&
    targetTakesCover &&
    !terrainCover &&
    targetTile.snow === true &&
    tileFortification === 0 &&
    unitOwnerIsIceFolkV7(view, target);
  // (Glacier's cover on ice retired with the naval branch rebuilt,
  // `pulp_wars-tzk6`, 7r137.)
  const bonus = coverBonusV7(terrainCover, snowCover);
  const breachApplied = breach && fortificationIgnored > 0;
  const applied = bonus;
  // The Dwarf revision section 7.1: Unflinching (a construct's attack).
  const unflinching = attackIsUnflinchingV7(view, attacker);
  const attackForceNumerator =
    BigInt(attack2) * BigInt(unflinching ? attacker.maxHp : attacker.hp);
  const attackForceDenominator = 2n * BigInt(attacker.maxHp);
  const defenseForceNumerator =
    BigInt(defense2) * BigInt(target.hp) * BigInt(applied.numerator);
  const defenseForceDenominator =
    2n * BigInt(target.maxHp) * BigInt(applied.denominator);
  const attackOnCommon = attackForceNumerator * defenseForceDenominator;
  const defenseOnCommon = defenseForceNumerator * attackForceDenominator;
  const total = attackOnCommon + defenseOnCommon;
  if (total <= 0n) return null;
  // Revision 19 Armoured: the reduction applies before the cap at HP.
  const rawDefenderDamage = roundHalfUpPublic(
    attackOnCommon * BigInt(attack2) * 9n,
    total * 4n,
  );
  // The Ice Folk revision section 6.3: the halving of a visible Witch's
  // Blizzard (her seat's units only).
  const blizzardHalved =
    distance >= 2 && blizzardProtectsV7(view, publicWitchesV7(view), target);
  // The Cult redesign (`pulp_wars-mch9.33`, section 8.1): the shield wall
  // of a visible standing idol beside the target.
  const idolHalved =
    !blizzardHalved && idolShieldsV7(view, view.units, target, distance);
  const formulaDefenderDamage =
    blizzardHalved || idolHalved
      ? blizzardHalvedDamageV7(rawDefenderDamage)
      : rawDefenderDamage;
  // The Martian revision section 5.3: the Shield absorbs the hit first.
  const defenderShield = shieldOfV7(view.shields, target.id);
  // The Martian pass, correction: a whole Force Field holds one attack.
  const defenderHit = absorbHitV7(
    defenderShield,
    target.hp,
    armouredDamageV7(view, target, formulaDefenderDamage),
    forceFieldHoldsV7(view, target, defenderShield),
  );
  // The Ice Folk revision section 5.5: the viewer's own threshold (the
  // Mind Control revision: through the attacker's kind's tree). The giants'
  // signatures (section 6.6): the Frost Giant's Glacial Smash threshold.
  const glacialThreshold = glacialSmashThresholdV7(view, attacker, distance);
  const shatters = attackShattersV7({
    attackerIceFolk: isIceFolkLandUnitV7(view, attacker),
    distance,
    defenderFrozen: targetFrozen,
    defender: target,
    hpAfterHit: target.hp - defenderHit.hpDamage,
    threshold:
      glacialThreshold ??
      unitCapabilitiesV7(view, attacker, view.viewer.researchedTechs)
        .shatterThreshold,
  });
  const damageToDefender = shatters ? target.hp : defenderHit.hpDamage;
  const defenderShieldDamage = defenderHit.shieldDamage;
  const hitOnDefender = defenderHit.hpDamage + defenderShieldDamage;
  const defenderArmoured =
    !forceFieldHoldsV7(view, target, defenderShield) &&
    hitOnDefender < Math.min(target.hp + defenderShield, formulaDefenderDamage);
  const defenderDies = damageToDefender >= target.hp;
  // Revision 14 (V1): an UNANSWERED attacker draws no retaliation. The
  // naval branch section 5.3: neither does a torpedo (nor a Whirl).
  const unanswered =
    attackerRule.abilities.includes("UNANSWERED") || torpedo || whirls;
  // Revision 19: an Egg never retaliates. The Dwarf revision section 6.1:
  // a Gyrocopter retaliates too.
  // Ice Folk Freeze (`pulp_wars-w49.37`): a Frozen defender never
  // retaliates.
  const wouldRetaliate =
    !defenderDies &&
    !unanswered &&
    !targetFrozen &&
    !targetFrog &&
    target.form !== "EMBARKED" &&
    target.form !== "EGG" &&
    roleRetaliatesV7(defenderRule) &&
    defenderRule.attack2 > 0 &&
    distance >= defenderRule.minimumRange &&
    distance <= defenderRule.range;
  // The Candy revision section 7: a Splatted unit does not strike back (the
  // public `splattedThisTurn` of a visible unit).
  const splatted = unitIsSplattedV7(view, target.id);
  // The Vampire and Banshee rework (`pulp_wars-ty6i`): Terror (the public
  // `terrorThisTurn` of a visible unit).
  const terrified = unitIsTerrifiedV7(view, target.id);
  // The Cult redesign (`pulp_wars-mch9.36`, section 7.3): Swarm (it counts
  // the attacker's own Imps, which its seat always sees).
  const swarmed = impSwarmsV7(view.units, attacker, target);
  const retaliation = wouldRetaliate && !splatted && !terrified && !swarmed;
  // Section 13.2 (tuning 1, 7r46): the retaliation uses the defender's base
  // Defense, without fortification and cover, exactly as canonical
  // resolution does (the shared `retaliationDamageV7`).
  const retaliationFormula = retaliationDamageV7({
    attackForceNumerator,
    attackForceDenominator,
    // The ninth unit (7r55): a Cracked defender strikes back with 1 less
    // Defense too.
    defense2: unitIsCrackedV7(view, target.id)
      ? crackedDefense2V7(defenderRule.defense2)
      : defenderRule.defense2,
    hp: target.hp,
    maxHp: target.maxHp,
  });
  const rawAttackerDamage = retaliation ? retaliationFormula : 0;
  const attackerShield = shieldOfV7(view.shields, attacker.id);
  const attackerHit = absorbHitV7(
    attackerShield,
    attacker.hp,
    armouredDamageV7(view, attacker, rawAttackerDamage),
  );
  // The ninth unit (7r55): the Shock Field of a Shielded Shock Trooper
  // attacked from the next tile (Shields are public on visible units), as
  // canonical resolution computes it.
  const shockRaw = whirls
    ? 0
    : shockFieldDamageV7(view, target, defenderShield, distance);
  const shockHit =
    shockRaw > 0
      ? absorbHitV7(
          attackerShield - attackerHit.shieldDamage,
          attacker.hp - attackerHit.hpDamage,
          armouredDamageV7(view, attacker, shockRaw),
        )
      : { shieldDamage: 0, hpDamage: 0 };
  const shockDamage = shockHit.hpDamage + shockHit.shieldDamage;
  const damageToAttacker = attackerHit.hpDamage + shockHit.hpDamage;
  const attackerShieldDamage = attackerHit.shieldDamage + shockHit.shieldDamage;
  const attackerArmoured =
    attackerHit.hpDamage + attackerHit.shieldDamage <
    Math.min(attacker.hp + attackerShield, rawAttackerDamage);
  const attackerDies = damageToAttacker >= attacker.hp;
  // Revision 17: the Bomb Chucker's bomb (splash target mode `ALL`) lists
  // visible own and allied units too.
  // The Martian revision: splash and Pierce are computed from the whole hit
  // on the primary target; each visible victim's own Shield absorbs first.
  const splashVictims = attackerMechanics.splash
    ? view.units.filter(
        (unit) =>
          unit.hp > 0 &&
          unit.id !== target.id &&
          unit.id !== attacker.id &&
          chebyshev(unit.at, target.at) === 1 &&
          // The Goblin pass (7r50): a Blast-proof unit is not splashed.
          !unitIsBlastProofV7(view, unit) &&
          (attackerMechanics.splashTargets === "ALL" ||
            publicHostile(view, attacker.ownerId, unit.ownerId)),
      )
    : [];
  // Section 6.4 Pierce: the visible unit directly behind the target, of any
  // owner (a hidden one is hit by the resolution only).
  const pierceAt = attackHasPierceV7(attackerRule, attacker)
    ? pierceTileV7(attacker.at, target.at)
    : null;
  const pierced =
    pierceAt === null
      ? undefined
      : view.units.find(
          (unit) =>
            unit.hp > 0 &&
            unit.id !== attacker.id &&
            unit.id !== target.id &&
            same(unit.at, pierceAt) &&
            !splashVictims.some((victim) => victim.id === unit.id),
        );
  // The Ice Folk revision section 7.5 Sweep: the Mammoth's neighbours are
  // always explored by its owner, so the flank victims are exact. The Snow
  // Golem and the Mammoth (`pulp_wars-3qtp`, 7r134): each flank hit is the
  // defender side of this attack's own preview on that unit, as canonical
  // resolution computes it.
  const sweep =
    attackerLand && attackerMechanics0.sweeps && options.sweepFlankHit !== true;
  const sweepTiles = sweep ? sweepFlankTilesV7(attacker.at, target.at) : [];
  const byPosition = <U extends { readonly id: number; readonly at: CoordV7 }>(
    units: readonly U[],
  ): U[] =>
    [...units].sort(
      (left, right) =>
        left.at.y - right.at.y || left.at.x - right.at.x || left.id - right.id,
    );
  const splash = sweep
    ? byPosition(
        view.units.filter(
          (unit) =>
            unit.hp > 0 &&
            unit.id !== target.id &&
            unit.id !== attacker.id &&
            sweepTiles.some((at) => same(at, unit.at)) &&
            publicHostile(view, attacker.ownerId, unit.ownerId),
        ),
      ).flatMap((unit) => {
        const hit = publicCombatPreviewCore(view, attackerId, unit.id, {
          ...options,
          sweepFlankHit: true,
        });
        return hit === null ? [] : [sweepEntryV7(unit, hit)];
      })
    : byPosition([
        ...splashVictims,
        ...(pierced === undefined ? [] : [pierced]),
      ]).map((unit) =>
        collateralEntryV7(
          view,
          unit,
          shieldOfV7(view.shields, unit.id),
          hitOnDefender,
        ),
      );
  // Revision 14 Plague and Bitten from the public statuses of visible units.
  const afflictions = afflictionCombatEffectsV7({
    roster: view,
    attacker,
    defender: target,
    attackerRule,
    attackerPlagues: attackPlaguesV7(
      view,
      attacker,
      attackerRule,
      view.viewer.researchedTechs,
    ),
    defenderRule,
    damageToDefender,
    damageToAttacker,
    defenderShieldDamage,
    attackerDies,
    defenderDies,
    attackerOnRift: noRisingAtV7(view.board, attacker.at),
    defenderOnRift: noRisingAtV7(view.board, target.at),
    splash,
    splashUnit: (unitId) => view.units.find((unit) => unit.id === unitId),
    plaguedUnitIds: new Set(view.plagued.map((entry) => entry.unitId)),
    bittenUnitIds: new Set(view.bitten.map((entry) => entry.unitId)),
    eggUnitIds: new Set(
      view.units.filter((unit) => unit.form === "EGG").map((unit) => unit.id),
    ),
  });
  // The Dwarf revision section 10.1: a Steam Cannon's Knockback.
  // The naval branch section 4.1: a ram's shove is the Push step of a Ram.
  const push = attackKnocksBackV7(view, attacker)
    ? publicKnockbackState(view, attacker, target, !defenderDies)
    : ram
      ? publicRamShoveState(view, attacker, target, !defenderDies)
      : publicPushState(
          view,
          attacker,
          target,
          !defenderDies && distance === 1,
        );
  // Revision 19 section 6.7: a melee attacker that destroys an Egg advances
  // like after killing a land unit. Revision 20: a Charge! also follows a
  // pushed target into the tile it vacated.
  const advances =
    ((defenderDies && !afflictions.defenderBittenRises) ||
      (charge && push === "WILL_PUSH")) &&
    !attackerDies &&
    distance === 1 &&
    attackerMechanics.advancesAfterKill &&
    // Tuning 2 (7r47): a ranged unit never advances, also from distance 1.
    !isRangedRoleRuleV7(attackerRule) &&
    attacker.form === "LAND" &&
    (target.form === "LAND" || target.form === "EGG") &&
    // The Rift (RULESET_7_RIFT.md section 4): never onto a Rift.
    !riftAtV7(view.board, target.at) &&
    // Flyers over water (`pulp_wars-7pi5`): nor onto open water.
    !openWaterAtV7(view, target.at) &&
    // `pulp_wars-y242` (7r132): nor onto ice for a unit that cannot walk on
    // it (the ice on an explored tile is public).
    !(isIceAtV7(view, target.at) && !unitWalksOnIceV7(view, attacker)) &&
    publicAdvanceDestinationLegal(view, attacker, target.at) &&
    // The Ice Folk revision section 7.7: never onto a foreign center.
    advanceSiteAllowedV7(
      view,
      attacker,
      targetTile.site,
      view.cities.find((city) => same(city.at, target.at))?.ownerId ?? null,
    ) &&
    // The giants' signatures (section 6.2): a dying Abomination's victim is
    // released on its tile (a visible holder's victim is public).
    swallowedByV7(view.giants.swallowed, target.id) === undefined;
  const nextAttacks = attacker.activation.attacksUsed + 1;
  // The Candy redesign (section 6.1): no Candy unit has Overrun.
  const overrunKind = overrunKindV7(attackerRule);
  // The Candy revision section 8: the Bounce, after the Push and the follow.
  const bounced: Pick<CombatPreviewV7, "bounce" | "bounceTo"> = whirls
    ? { bounce: "NONE", bounceTo: null }
    : publicBounceStateV7(view, attacker, target, {
        distance,
        attackerDies,
        defenderDies,
        advances,
        push,
      });
  const overrunContinues =
    overrunKind !== null &&
    advances &&
    view.units.some(
      (unit) =>
        unit.id !== attacker.id &&
        unit.id !== target.id &&
        unit.hp > 0 &&
        publicHostile(view, attacker.ownerId, unit.ownerId) &&
        chebyshev(target.at, unit.at) === 1,
    );
  // Revision 13 Lifesteal and Infect from the visible attacker and target.
  // Map curiosities (section 8.6): a neutral Monster never rises either.
  const undead = undeadCombatEffectsV7({
    attacker: { ...attacker, construct: unitIsConstructV7(view, attacker) },
    defender: {
      ...target,
      construct: unitIsConstructV7(view, target) || !unitTakesStatusV7(target),
    },
    attackerRule,
    defenderRule,
    damageToDefender,
    damageToAttacker,
    attackerDies,
    defenderDies,
    attackerOnRift: noRisingAtV7(view.board, attacker.at),
    defenderOnRift: noRisingAtV7(view.board, target.at),
    // Themed naval branches (`pulp_wars-5ti.17`): Drowned Crews, from the
    // viewer's research or the hostile ship's public stats.
    attackerDrowns: drownedCrewRaisesV7(
      { form: target.form, drownedCrew: publicDrownedCrewV7(view, target) },
      attacker,
      exploredTerrainAtV7(view, attacker.at),
      isIceAtV7(view, attacker.at),
    ),
    defenderDrowns:
      unitTakesStatusV7(target) &&
      drownedCrewRaisesV7(
        {
          form: attacker.form,
          drownedCrew: publicDrownedCrewV7(view, attacker),
        },
        target,
        targetTile.terrain,
        isIceAtV7(view, target.at),
      ),
  });
  const frostbitten =
    !whirls &&
    attackIsFrostbittenV7(view, attacker, target, distance, attackerDies);
  // The Vampire and Banshee rework (`pulp_wars-ty6i`): Feast, from the
  // visible attacker and target, as the canonical preview computes it.
  const feast = attackFeastsV7(view, attacker, {
    defenderDies,
    attackerDies,
    frostbitten,
  });
  return {
    attackerId,
    targetUnitId,
    attack2,
    defense2,
    minimumRange: attackerRule.minimumRange,
    maximumRange: publicAttackMaximumRangeV7(view, attacker),
    chargeApplied,
    inspiredApplied,
    inspiredConsumed: attacker.activation.inspired,
    gangUp,
    ...(bloodDebt === null ? {} : { bloodDebt }),
    breachApplied,
    defenseBonusNumerator: applied.numerator,
    defenseBonusDenominator: applied.denominator,
    fortificationLevel,
    damageToDefender,
    damageToAttacker,
    defenderDies,
    attackerDies,
    retaliation,
    noRetaliationReason: noRetaliationReasonV7({
      defenderDies,
      retaliates: retaliation,
      unanswered,
      frozen: targetFrozen,
      splatted: wouldRetaliate && splatted,
      terrified: wouldRetaliate && !splatted && terrified,
      swarmed: wouldRetaliate && !splatted && !terrified && swarmed,
    }),
    advances,
    push,
    attacksUsed: nextAttacks,
    // The Dwarf revision section 7.3: an unmoved Gunner's first shot. The
    // Vampire and Banshee rework: a first attack that Feasts.
    attacksRemaining:
      overrunContinues ||
      (!attackerDies && attackAllowanceV7(view, attacker) > nextAttacks) ||
      (feast && nextAttacks === 1)
        ? 1
        : 0,
    overrunAdvance: overrunKind !== null && advances,
    overrunContinues,
    // The Candy redesign (section 6.1): no Candy unit has Escape. Ice Folk
    // Freeze (`pulp_wars-w49.37`): an attacker Frozen by Frostbite is not.
    escapeAvailable:
      attackGrantsEscapeV7(attacker, attackerRule) &&
      !attackerDies &&
      !frostbitten,
    splash,
    ...undead,
    // The Vampire and Banshee rework: Feast heals to the maximum HP.
    attackerHeal: feast
      ? feastHealV7(attacker, damageToAttacker)
      : undead.attackerHeal,
    feast,
    ...afflictions,
    runUp: runUpAttack2 / 2,
    fortificationIgnored,
    acid,
    defenderArmoured,
    attackerArmoured,
    rayPower,
    defenderShieldDamage,
    attackerShieldDamage,
    shatters,
    coldBloodApplied,
    rockfallApplied,
    // The Snow Golem and the Mammoth (`pulp_wars-3qtp`, 7r134).
    snowball: attackIsSnowballV7(attackerRule, attacker),
    blizzardHalved,
    idolHalved,
    snowCover,
    sweep,
    // Section 10.10: a hidden Witch next to an Ice Folk defender may change
    // its cover and halve a ranged hit.
    hiddenBlizzardPossible: hiddenBlizzardPossibleV7(view, target),
    dugIn,
    unflinchingApplied: unflinching,
    platedApplied:
      platedCapAppliesV7(view, target, formulaDefenderDamage) ||
      (retaliation && platedCapAppliesV7(view, attacker, retaliationFormula)),
    sugarRushApplied: rushInStats || assumedRush2 > 0,
    splatApplied: attackSplatAppliesV7(view, attacker, target, defenderDies),
    ...bounced,
    ram,
    torpedo,
    harpoon,
    shockDamage,
    crackApplied: attackCracksV7(view, attacker, target, defenderDies),
    frostbiteApplied: frostbitten,
    frostBreathApplied: attackFrostBreathV7(
      view,
      attacker,
      target,
      defenderDies,
    ),
    // `pulp_wars-n5fa` (7r130): a Hexer's shot frogs a surviving target.
    ribbitApplied: attackRibbitV7(view, attacker, target, defenderDies),
    ...publicCrushPreviewV7(view, attacker, target, distance, push, {
      defenderDies,
      hpAfter: grownHpV7(
        view,
        target,
        target.kills,
        target.kills + (attackerDies ? 1 : 0),
        target.hp -
          damageToDefender +
          lifestealOfDefenderV7(
            defenderRule,
            damageToDefender,
            damageToAttacker,
            target,
            defenderDies,
          ),
      ),
      shieldAfter: defenderShield - defenderShieldDamage,
    }),
    siegeHammer,
    wallsDestroyed:
      siegeHammer &&
      siegeHammerRazedCityV7(
        view.cities,
        (ownerId) => publicHostile(view, attacker.ownerId, ownerId),
        target.at,
      ) !== undefined,
    glacialSmash: shatters && glacialThreshold !== null,
    ...publicCandyAttackEffectsV7(view, attacker, target, {
      distance,
      retaliates: retaliation,
      attackerDies,
      defenderDies,
      hitOnDefender: damageToDefender + defenderShieldDamage,
      bounce: bounced.bounce,
      attackerAt: advances
        ? target.at
        : bounced.bounce === "WILL_BOUNCE" && bounced.bounceTo !== null
          ? bounced.bounceTo
          : attacker.at,
      toothacheAttack,
    }),
  };
}

/**
 * The Candy redesign (docs/product/RULESET_7_CANDY_REDESIGN.md sections 6.2,
 * 7.1, 7.3, 7.7, and 7.8): the public Candy part of an own attacker's
 * preview, mirroring the canonical one: the statuses from the public
 * stats, the Ricochet on the visible units (the canonical candidates are
 * the units the attacker's owner sees), and the Thump around the
 * attacker's tile after its advance or Bounce. With an unknown Bounce, or
 * an advance next to an unexplored tile, the Thump lists the visible units
 * and says `thumpUncertain`.
 */
function publicCandyAttackEffectsV7(
  view: PlayerViewV7,
  attacker: PlayerViewV7["units"][number],
  target: PlayerViewV7["units"][number],
  facts: {
    readonly distance: number;
    readonly retaliates: boolean;
    readonly attackerDies: boolean;
    readonly defenderDies: boolean;
    readonly hitOnDefender: number;
    readonly bounce: CombatPreviewV7["bounce"];
    readonly attackerAt: CoordV7;
    readonly toothacheAttack: boolean;
  },
): Pick<
  CombatPreviewV7,
  | "stuckApplied"
  | "toothacheApplied"
  | "toothacheAttack"
  | "ricochet"
  | "thump"
  | "thumpUncertain"
> {
  const statuses = candyExchangeStatusesV7(view, attacker, target, {
    distance: facts.distance,
    retaliates: facts.retaliates,
    attackerRemains: !facts.attackerDies,
    defenderRemains: !facts.defenderDies,
  });
  const hostile = view.units.filter(
    (unit) =>
      unit.hp > 0 && publicHostile(view, attacker.ownerId, unit.ownerId),
  );
  const shieldOf = (unitId: UnitId): number => shieldOfV7(view.shields, unitId);
  const ricochet = ricochetEntryV7(
    view,
    attacker,
    target,
    facts.distance,
    facts.hitOnDefender,
    hostile,
    shieldOf,
  );
  const thumps = !facts.attackerDies && unitThumpDamageV7(view, attacker) > 0;
  const thump = thumps
    ? thumpEntriesV7(
        view,
        attacker,
        facts.attackerAt,
        target.id,
        hostile,
        shieldOf,
      )
    : [];
  return {
    ...statuses,
    toothacheAttack: facts.toothacheAttack,
    ricochet:
      ricochet === null
        ? null
        : {
            unitId: ricochet.unitId,
            damage: ricochet.damage,
            shieldDamage: ricochet.shieldDamage,
            dies: ricochet.dies,
          },
    thump: thump.map((entry) => ({
      unitId: entry.unitId,
      damage: entry.damage,
      shieldDamage: entry.shieldDamage,
      dies: entry.dies,
    })),
    // An unknown Bounce, or an advance next to tiles the viewer has not
    // explored (a hidden unit there is thumped too).
    thumpUncertain:
      thumps &&
      (facts.bounce === "UNKNOWN_BEHIND_FOG" ||
        adjacentPublicTiles(view, facts.attackerAt).some(
          (tile) => !tile.explored,
        )),
  };
}

/**
 * The giants' signatures (docs/product/RULESET_7_GIANTS.md section 6.1): the
 * public Crushing Shove part of an own attacker's preview. The target is
 * crushed whatever lies behind it (a Push into fog never happens); the
 * collision is known only when the tile behind is explored (every unit on
 * an explored tile is visible), so it is 0 with `UNKNOWN_BEHIND_FOG`.
 */
function publicCrushPreviewV7(
  view: PlayerViewV7,
  attacker: PlayerViewV7["units"][number],
  target: PlayerViewV7["units"][number],
  distance: number,
  push: CombatPreviewV7["push"],
  after: {
    readonly defenderDies: boolean;
    readonly hpAfter: number;
    readonly shieldAfter: number;
  },
): Pick<CombatPreviewV7, "crush" | "crushDamage" | "collisionDamage"> {
  const damage = attackCrushDamageV7(view, attacker, distance);
  const crush = crushStateV7(
    damage,
    defenderCrushableV7(view, target),
    after.defenderDies,
    push,
  );
  if (crush === "NONE") return { crush, crushDamage: 0, collisionDamage: 0 };
  const hit = fixedSignatureHitV7(
    view,
    { ...target, hp: after.hpAfter },
    Math.max(0, after.shieldAfter),
    damage,
  );
  const behind = crushBehindTileV7(attacker.at, target.at);
  const blocker =
    tileAtView(view, behind)?.explored === true
      ? view.units.find(
          (unit) =>
            unit.hp > 0 &&
            unit.id !== target.id &&
            unit.id !== attacker.id &&
            same(unit.at, behind) &&
            publicHostile(view, attacker.ownerId, unit.ownerId),
        )
      : undefined;
  return {
    crush,
    crushDamage: hit.damage,
    collisionDamage:
      blocker === undefined
        ? 0
        : fixedSignatureHitV7(
            view,
            blocker,
            shieldOfV7(view.shields, blocker.id),
            damage,
          ).damage,
  };
}

/** Revision 13 Lifesteal of a surviving retaliating Vampire defender. */
function lifestealOfDefenderV7(
  rule: ReturnType<typeof unitRoleRuleV7>,
  damageTaken: number,
  damageDealt: number,
  unit: { readonly hp: number; readonly maxHp: number },
  dies: boolean,
): number {
  if (dies || damageDealt <= 0 || !rule.abilities.includes("LIFESTEAL"))
    return 0;
  return Math.max(
    0,
    Math.min(damageDealt, unit.maxHp - (unit.hp - damageTaken)),
  );
}

/**
 * The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 4.1): the
 * public shove of an own Patrol Boat's Ram, mirroring
 * `ramShoveDestinationV7`. The tile behind the target must be explored by
 * the viewer, and every unit on an explored tile is visible; the Deep Water
 * rule reads the target's own tile, never its owner's technologies. So the
 * result is exact: `WILL_PUSH` or `BLOCKED`, never unknown.
 */
function publicRamShoveState(
  view: PlayerViewV7,
  attacker: PlayerViewV7["units"][number],
  defender: PlayerViewV7["units"][number],
  survives: boolean,
): CombatPreviewV7["push"] {
  // Map curiosities round 3, bead B (section 8.6): the Sea Serpent is never
  // shoved.
  if (!survives || isNeutralOwnerV7(defender.ownerId)) return "BLOCKED";
  const behind = {
    x: defender.at.x + Math.sign(defender.at.x - attacker.at.x),
    y: defender.at.y + Math.sign(defender.at.y - attacker.at.y),
  };
  const tile = tileAtView(view, behind);
  const targetTile = tileAtView(view, defender.at);
  return tile?.explored === true &&
    ramShoveTileOpenV7(
      tile,
      targetTile?.explored === true ? targetTile.terrain : undefined,
      publicTileOccupiedV7(view, behind, defender.id),
      isIceAtV7(view, behind),
    )
    ? "WILL_PUSH"
    : "BLOCKED";
}

/**
 * The Candy revision (section 8): the public Bounce of an own attacker,
 * mirroring `bounceStateV7`: the destination is next to the attacker, which
 * is the viewer's own unit, so the tile is explored, every unit, mound, and
 * chest on it is visible, and the technologies are the viewer's; the result
 * is exact. `UNKNOWN_BEHIND_FOG` only when the tile is not explored (an
 * estimate from a tile the unit does not stand on) or when the Charge! push
 * that decides the attacker's position is itself unknown.
 */
function publicBounceStateV7(
  view: PlayerViewV7,
  attacker: PlayerViewV7["units"][number],
  defender: PlayerViewV7["units"][number],
  facts: {
    readonly distance: number;
    readonly attackerDies: boolean;
    readonly defenderDies: boolean;
    readonly advances: boolean;
    readonly push: CombatPreviewV7["push"];
  },
): Pick<CombatPreviewV7, "bounce" | "bounceTo"> {
  const none = { bounce: "NONE", bounceTo: null } as const;
  if (!attackIsBouncedV7(view, attacker, defender, facts)) return none;
  const behind = {
    x: defender.at.x * 2 - attacker.at.x,
    y: defender.at.y * 2 - attacker.at.y,
  };
  // An unknown Charge! push leaves the attacker's position unknown, unless
  // the tile behind the defender is unexplored: the resolution then never
  // pushes (the Push needs the attacker's owner to have explored it).
  if (
    facts.push === "UNKNOWN_BEHIND_FOG" &&
    attackIsChargeV7(view, attacker) &&
    tileAtView(view, behind)?.explored === true
  )
    return { bounce: "UNKNOWN_BEHIND_FOG", bounceTo: null };
  const defenderAt = facts.push === "WILL_PUSH" ? behind : defender.at;
  const attackerAt = facts.advances ? defender.at : attacker.at;
  if (chebyshev(attackerAt, defenderAt) !== 1) return none;
  const destination = bounceDestinationV7(attackerAt, defenderAt);
  const tile = tileAtView(view, destination);
  if (tile === undefined) return { bounce: "BLOCKED", bounceTo: null };
  if (!tile.explored) return { bounce: "UNKNOWN_BEHIND_FOG", bounceTo: null };
  const legal =
    tile.site === null &&
    canEnterTerrainV7({
      terrain: tile.terrain,
      movementMode: unitMovementModeV7(view, attacker),
      afloat: isAfloatFormV7(attacker.form),
      engineering: view.viewer.researchedTechs.includes("ENGINEERING"),
      navigation: view.viewer.researchedTechs.includes("NAVIGATION"),
      mountainBorn: unitIsMountainBornV7(view, attacker),
      // The frozen sea: a land-form attacker may be bounced onto ice (a
      // ground one of another kind than the Ice Folk never, `pulp_wars-y242`).
      ice: isIceAtV7(view, destination),
      iceFolk: unitKindWalksIceV7(view, attacker),
    }) &&
    !publicTileOccupiedV7(view, destination, attacker.id) &&
    !publicAlliedTileClosed(view, attacker.ownerId, tile) &&
    !view.treasureChests.some((chest) => same(chest, destination));
  return legal
    ? { bounce: "WILL_BOUNCE", bounceTo: destination }
    : { bounce: "BLOCKED", bounceTo: null };
}

/** The land-form Ice Witches a view can see (section 6.5). */
function publicWitchesV7(
  view: PlayerViewV7,
): readonly PlayerViewV7["units"][number][] {
  if (!matchHasIceFolkV7(view)) return [];
  return view.units.filter(
    (unit) =>
      unit.hp > 0 &&
      unit.form === "LAND" &&
      unitRoleRuleV7(view, unit).abilities.includes("BLIZZARD"),
  );
}

/**
 * Section 7.2: a unit's attack range from the public view (Rockfall: 2 for
 * a land-form Yeti on an explored Mountain).
 */
function publicAttackMaximumRangeV7(
  view: PlayerViewV7,
  unit: PlayerViewV7["units"][number],
): number {
  const tile = tileAtView(view, unit.at);
  return attackMaximumRangeV7(
    view,
    unit,
    tile?.explored === true ? tile : undefined,
  );
}

/**
 * The public combat preview. Revision 17 section 6.7: when the attack sets
 * off a chain, the Overrun (Ram) continuation is evaluated after it.
 */
function publicCombatPreview(
  view: PlayerViewV7,
  attackerId: UnitId,
  targetUnitId: UnitId,
  options: CombatOptionsV7 = {},
): CombatPreviewV7 | null {
  const preview = publicCombatPreviewCore(
    view,
    attackerId,
    targetUnitId,
    options,
  );
  if (preview === null || !preview.overrunAdvance) return preview;
  const chain = publicAttackChainV7(view, preview);
  if (chain.preview.explosions.length === 0) return preview;
  const target = view.units.find((unit) => unit.id === targetUnitId);
  if (target === undefined) return preview;
  // The Candy redesign (section 6.1): only a role's own Overrun continues.
  const attackerUnit = view.units.find((unit) => unit.id === attackerId);
  const mayContinue =
    attackerUnit !== undefined &&
    overrunKindV7(unitRoleRuleV7(view, attackerUnit)) !== null;
  const overrunContinues =
    mayContinue &&
    chain.units.some((unit) => unit.id === attackerId) &&
    chain.units.some(
      (unit) =>
        unit.id !== attackerId &&
        unit.hp > 0 &&
        publicHostile(view, view.viewer.id, unit.ownerId) &&
        chebyshev(target.at, unit.at) === 1,
    );
  return {
    ...preview,
    overrunContinues,
    attacksRemaining: overrunContinues ? 1 : 0,
  };
}

interface PublicChainSimulationV7 {
  readonly blastUnit: (unit: PlayerViewV7["units"][number]) => BlastUnitV7;
  /** Records that the attack bites `unitId` for `biterId` (revision 14). */
  readonly bite: (unitId: UnitId, biterId: PlayerId) => void;
  /** The Bitten rising a land-form death leaves, or null. */
  readonly rise: (victim: BlastUnitV7) => BlastUnitV7 | null;
  /** The Infect rising of a land-form victim killed by `killerId`'s Zombie. */
  readonly infect: (victim: BlastUnitV7, killerId: PlayerId) => BlastUnitV7;
  readonly run: (
    units: readonly BlastUnitV7[],
    initial: readonly {
      readonly unit: BlastUnitV7;
      readonly cause: ExplosionCauseV7;
      readonly spared?: UnitId | undefined;
    }[],
    dependsOnUnexplored?: boolean,
    /** Field Defense the previewed command removed before the chain. */
    clearedFieldDefense?: readonly CoordV7[],
    /** The Martian revision: Shields the previewed command already spent. */
    shieldDamage?: ReadonlyMap<UnitId, number>,
  ) => ExplosionChainPreviewV7 & { readonly units: readonly BlastUnitV7[] };
  /**
   * The Mind Control revision section 4.2: `units` after the release of the
   * visible controlled units whose (visible) Brain is no longer among them:
   * back to a living original owner, or removed.
   */
  readonly collapse: (units: readonly BlastUnitV7[]) => BlastUnitV7[];
}

/**
 * Revision 17 public chain simulation over the viewer's visible units with
 * the canonical chain resolver. Risings get provisional negative IDs that
 * the preview reports as null.
 */
function createPublicChainSimulationV7(
  view: PlayerViewV7,
): PublicChainSimulationV7 {
  let provisional = 0;
  const bites = new Map(
    view.bitten.map((entry) => [entry.unitId, entry.biterPlayerId] as const),
  );
  const owners = new Map<UnitId, PlayerId>(
    view.units.map((unit) => [unit.id, unit.ownerId] as const),
  );
  // Full-strength risings (`pulp_wars-1uof`, 7r139): a Zombie rising is
  // whole with its seat's Pestilence. The viewer's own research is known;
  // another seat's is not, so its rising is taken as whole when its tree
  // can make it so (the worst case, as `publicDrownedCrewV7` takes a hostile
  // ship's Drowned Crews).
  const zombieHp = (ownerId: PlayerId): number => {
    const maxHp = seatRoleRuleV7(view, ownerId, "GUARD").maxHp;
    if (ownerId === view.viewer.id)
      return zombieRisingHpV7(wholeZombiesV7([view.viewer], ownerId), maxHp);
    const faction = view.players.find(
      (player) => player.id === ownerId,
    )?.faction;
    return zombieRisingHpV7(
      faction !== undefined &&
        technologyCapabilitiesV7(TECHNOLOGY_IDS_V7, faction).wholeZombies,
      maxHp,
    );
  };
  const rising = (
    at: CoordV7,
    ownerId: PlayerId,
    hp: number,
    naval = false,
  ): BlastUnitV7 => {
    provisional -= 1;
    const id = provisional as UnitId;
    owners.set(id, ownerId);
    // A rising is its seat's own `GUARD` (a role-level read); a Drowned
    // Crews rising (`pulp_wars-5ti.17`) its own `PATROL_BOAT` afloat.
    const role = naval ? "PATROL_BOAT" : "GUARD";
    const rule = seatRoleRuleV7(view, ownerId, role);
    return {
      id,
      ownerId,
      role,
      form: naval ? "NAVAL" : "LAND",
      at: { x: at.x, y: at.y },
      hp: Math.min(hp, rule.maxHp),
    };
  };
  const rise = (victim: BlastUnitV7): BlastUnitV7 | null => {
    const biterId = bites.get(victim.id);
    return biterId === undefined || victim.form !== "LAND"
      ? null
      : rising(victim.at, biterId, zombieHp(biterId));
  };
  // The controlled units the viewer sees with their Brain (one whose Brain
  // is hidden cannot be seen to be released): each goes back to a living
  // original owner, or is removed when that owner was eliminated.
  const releasing = (
    units: readonly BlastUnitV7[],
  ): {
    readonly removed: readonly UnitId[];
    readonly released: readonly BlastUnitV7[];
  } => {
    if (view.mindControlled.length === 0) return { removed: [], released: [] };
    const byId = new Map(units.map((unit) => [unit.id, unit] as const));
    const removed: UnitId[] = [];
    const released: BlastUnitV7[] = [];
    for (const entry of view.mindControlled) {
      const unit = byId.get(entry.unitId);
      if (
        entry.brainUnitId === null ||
        unit === undefined ||
        unit.ownerId === entry.originalOwnerId
      )
        continue;
      const brain = byId.get(entry.brainUnitId);
      if (brain !== undefined && brain.ownerId === unit.ownerId) continue;
      const original = view.players.find(
        (player) => player.id === entry.originalOwnerId,
      );
      if (original?.status === "ACTIVE") {
        owners.set(unit.id, entry.originalOwnerId);
        released.push({ ...unit, ownerId: entry.originalOwnerId });
      } else removed.push(unit.id);
    }
    return { removed, released };
  };
  return {
    collapse: (units) => {
      const release = releasing(units);
      const released = new Map(
        release.released.map((unit) => [unit.id, unit] as const),
      );
      return units
        .filter((unit) => !release.removed.includes(unit.id))
        .map((unit) => released.get(unit.id) ?? unit);
    },
    blastUnit: (unit) => ({
      id: unit.id,
      ownerId: unit.ownerId,
      role: unit.role,
      form: unit.form,
      at: unit.at,
      hp: unit.hp,
      ...(unit.summoned === undefined ? {} : { summoned: unit.summoned }),
    }),
    bite: (unitId, biterId) => {
      bites.set(unitId, biterId);
    },
    rise,
    infect: (victim, killerId) =>
      victim.form === "NAVAL"
        ? rising(victim.at, killerId, DROWNED_CREW_HP_V7, true)
        : rising(victim.at, killerId, zombieHp(killerId)),
    run: (
      units,
      initial,
      dependsOnUnexplored = false,
      clearedFieldDefense = [],
      shieldDamage = new Map(),
    ) => {
      const chain = resolveExplosionChainV7<BlastUnitV7>({
        roster: view,
        width: view.board.width,
        height: view.board.height,
        units,
        initial,
        shields:
          view.shields.length === 0
            ? undefined
            : new Map(
                view.shields.map((entry) => [
                  entry.unitId,
                  Math.max(
                    0,
                    entry.shield - (shieldDamage.get(entry.unitId) ?? 0),
                  ),
                ]),
              ),
        onRelease: view.mindControlled.length === 0 ? undefined : releasing,
        fieldDefense: (at) => {
          if (clearedFieldDefense.some((cleared) => same(at, cleared)))
            return false;
          const tile = tileAtView(view, at);
          return tile?.explored === true && tile.fieldDefense;
        },
        onDeath: (victim) => rise(victim),
      });
      const viewerId = view.viewer.id;
      const plunderCoins = technologyCapabilitiesV7(
        view.viewer.researchedTechs,
        view.viewer.faction,
      ).plunderCoins;
      const totals = {
        hostileDamage: 0,
        hostileKills: 0,
        friendlyDamage: 0,
        friendlyKills: 0,
        plunderCoins: 0,
      };
      let touchesUnexplored = dependsOnUnexplored;
      const explosions = chain.explosions.map(
        (explosion): ExplosionPreviewV7 => {
          if (
            blastAreaV7(explosion.at, view.board.width, view.board.height).some(
              (at) => tileAtView(view, at)?.explored !== true,
            )
          )
            touchesUnexplored = true;
          return {
            unitId: explosion.unitId,
            ownerId: explosion.ownerId,
            role: explosion.role,
            at: explosion.at,
            cause: explosion.cause,
            wave: explosion.wave,
            damage: explosion.damage,
            fieldDefenseDestroyed: explosion.fieldDefenseDestroyed,
            results: explosion.results.map((entry) => {
              const ownerId = owners.get(entry.unitId);
              if (ownerId === undefined) throw new RangeError("INVALID_STATE");
              const friendly =
                ownerId === viewerId ||
                arePlayersAlliedV7(view, viewerId, ownerId);
              if (friendly) {
                totals.friendlyDamage += entry.damage;
                if (entry.dies) totals.friendlyKills += 1;
              } else if (arePlayersHostileV7(view, viewerId, ownerId)) {
                totals.hostileDamage += entry.damage;
                if (entry.dies) {
                  totals.hostileKills += 1;
                  if (explosion.ownerId === viewerId)
                    totals.plunderCoins += plunderCoins;
                }
              }
              return {
                unitId: entry.unitId < 0 ? null : entry.unitId,
                ownerId,
                at: entry.at,
                damage: entry.damage,
                dies: entry.dies,
                friendly,
                shieldDamage: entry.shieldDamage,
              };
            }),
          };
        },
      );
      return {
        units: chain.units,
        explosions,
        totals,
        friendlyFire: totals.friendlyDamage > 0,
        touchesUnexplored,
      };
    },
  };
}

/**
 * Revision 17: the public board after an attack's damage, deaths, risings,
 * advance, and Push, and the chain its exploding victims set off (sections
 * 6.3 and 6.7), mirroring canonical resolution.
 */
function publicAttackChainV7(
  view: PlayerViewV7,
  preview: CombatPreviewV7,
): {
  readonly preview: ExplosionChainPreviewV7;
  readonly units: readonly BlastUnitV7[];
} {
  const sim = createPublicChainSimulationV7(view);
  const attackerUnit = view.units.find(
    (unit) => unit.id === preview.attackerId,
  );
  const targetUnit = view.units.find(
    (unit) => unit.id === preview.targetUnitId,
  );
  if (attackerUnit === undefined || targetUnit === undefined)
    throw new RangeError("INVALID_STATE");
  const attacker = sim.blastUnit(attackerUnit);
  const target = sim.blastUnit(targetUnit);
  const splash = new Map(
    preview.splash.map((entry) => [entry.unitId, entry] as const),
  );
  const units: BlastUnitV7[] = [];
  const risings: BlastUnitV7[] = [];
  const initial: { unit: BlastUnitV7; cause: ExplosionCauseV7 }[] = [];
  if (preview.defenderBitten) sim.bite(target.id, attacker.ownerId);
  if (preview.attackerBitten) sim.bite(attacker.id, target.ownerId);
  // Deaths in canonical order: defender, splash victims, attacker.
  if (preview.defenderDies) {
    const rising = preview.defenderInfected
      ? sim.infect(target, attacker.ownerId)
      : sim.rise(target);
    if (rising !== null) risings.push(rising);
    // The Ice Folk revision section 5.5: a shattered unit never explodes.
    if (isExplodingUnitV7(view, target) && !preview.shatters)
      initial.push({ unit: target, cause: "DEATH" });
  }
  for (const unit of view.units) {
    if (unit.id === attacker.id || unit.id === target.id) continue;
    const entry = splash.get(unit.id);
    const blast = sim.blastUnit(unit);
    if (entry === undefined) units.push(blast);
    else if (!entry.dies) units.push({ ...blast, hp: blast.hp - entry.damage });
  }
  for (const entry of preview.splash) {
    if (!entry.dies) continue;
    const victim = view.units.find((unit) => unit.id === entry.unitId);
    if (victim === undefined) throw new RangeError("INVALID_STATE");
    const blast = sim.blastUnit(victim);
    const rising = sim.rise(blast);
    if (rising !== null) risings.push(rising);
    // The Snow Golem and the Mammoth (`pulp_wars-3qtp`, 7r134): a flank
    // unit a Sweep shatters never explodes either.
    if (isExplodingUnitV7(view, blast) && entry.shatters !== true)
      initial.push({ unit: blast, cause: "DEATH" });
  }
  if (preview.attackerDies) {
    const rising = preview.attackerInfected
      ? sim.infect(attacker, target.ownerId)
      : sim.rise(attacker);
    if (rising !== null) risings.push(rising);
    if (isExplodingUnitV7(view, attacker))
      initial.push({ unit: attacker, cause: "DEATH" });
  } else
    // Revision 19 Grow: a surviving Dinosaur attacker grows before the
    // chain (the defender and every hostile splash death count). Revision
    // 20: growing fully heals, and a Charge! follows a pushed target
    // (`advances`).
    units.push({
      ...attacker,
      // The Candy revision section 8: a bounced attacker stands one tile
      // back when the chain resolves.
      at:
        preview.bounce === "WILL_BOUNCE" && preview.bounceTo !== null
          ? preview.bounceTo
          : preview.advances
            ? target.at
            : attacker.at,
      hp: grownHpV7(
        view,
        attackerUnit,
        attackerUnit.kills,
        attackerUnit.kills +
          (preview.defenderDies ? 1 : 0) +
          preview.splash.filter((entry) => {
            const victim = view.units.find((unit) => unit.id === entry.unitId);
            return (
              entry.dies &&
              victim !== undefined &&
              publicHostile(view, attackerUnit.ownerId, victim.ownerId)
            );
          }).length,
        attacker.hp - preview.damageToAttacker + preview.attackerHeal,
      ),
    });
  if (!preview.defenderDies)
    units.push({
      ...target,
      at:
        preview.push === "WILL_PUSH"
          ? attackKnocksBackV7(view, attackerUnit)
            ? knockbackDestinationV7(attacker.at, target.at)
            : {
                x: target.at.x * 2 - attacker.at.x,
                y: target.at.y * 2 - attacker.at.y,
              }
          : target.at,
      hp: grownHpV7(
        view,
        targetUnit,
        targetUnit.kills,
        targetUnit.kills + (preview.attackerDies ? 1 : 0),
        target.hp - preview.damageToDefender + preview.defenderHeal,
      ),
    });
  units.push(...risings);
  // The Martian revision section 10.8: a Pierce whose tile behind the target
  // is unexplored may hit a hidden unit.
  const pierceAt = attackHasPierceV7(
    unitRoleRuleV7(view, attackerUnit),
    attackerUnit,
  )
    ? pierceTileV7(attacker.at, target.at)
    : null;
  const pierceTile = pierceAt === null ? undefined : tileAtView(view, pierceAt);
  const splashRingUnexplored =
    (unitRoleMechanicsV7(view, attackerUnit).splash &&
      blastAreaV7(target.at, view.board.width, view.board.height).some(
        (at) => tileAtView(view, at)?.explored !== true,
      )) ||
    (pierceTile !== undefined && !pierceTile.explored);
  // The attack's primary Field Defense rules (CATAPULT, INSPIRED,
  // EXPLOSIVES, OCCUPATION) resolve before the chain, as canonically.
  const targetTile = tileAtView(view, target.at);
  const distance = chebyshev(attacker.at, target.at);
  const primaryDefenseLost =
    targetTile?.explored === true &&
    targetTile.fieldDefense &&
    // The ninth unit (7r55): the role mechanic (the `CATAPULT` role of
    // every faction, and the Triceratops in the heavy slot).
    (unitRoleMechanicsV7(view, attackerUnit).demolishesFieldDefense ||
      // The Cultists (`pulp_wars-mch9.7`): Unstoppable, the Herald.
      (attackerUnit.form === "LAND" && unitIsUnstoppableV7(attackerUnit)) ||
      // The Ice Folk revision section 7.5: Trample.
      preview.sweep ||
      (preview.inspiredApplied && distance === 1 && !preview.attackerDies) ||
      // Tuning 1 Breach (7r46): whether or not the attacker survives.
      attackBreachesV7(
        view,
        attackerUnit,
        distance,
        view.viewer.researchedTechs,
      ) ||
      preview.advances);
  const chain = sim.run(
    // The controlled units of a Brain the attack removed are released before
    // the chain.
    sim.collapse(units),
    initial,
    splashRingUnexplored ||
      (initial.length > 0 && preview.push === "UNKNOWN_BEHIND_FOG"),
    primaryDefenseLost ? [target.at] : [],
    new Map([
      [target.id, preview.defenderShieldDamage],
      [attacker.id, preview.attackerShieldDamage],
      ...preview.splash.map(
        (entry) => [entry.unitId, entry.shieldDamage] as const,
      ),
    ]),
  );
  const { units: after, ...chainPreview } = chain;
  return { preview: chainPreview, units: after };
}

function publicAdvanceDestinationLegal(
  view: PlayerViewV7,
  attacker: PlayerViewV7["units"][number],
  at: CoordV7,
): boolean {
  const tile = tileAtView(view, at);
  // The advance goes through the shared `canEnterTerrainV7` (a striding
  // Colossus enters a Mountain without Engineering).
  return (
    tile?.explored === true &&
    ((tile.terrain !== "MOUNTAIN" && tile.terrain !== "RIFT") ||
      canEnterTerrainV7({
        terrain: tile.terrain,
        movementMode: unitMovementModeV7(view, attacker),
        afloat: false,
        engineering: view.viewer.researchedTechs.includes("ENGINEERING"),
        navigation: false,
        mountainBorn: unitIsMountainBornV7(view, attacker),
        ice: false,
        iceFolk: false,
      }))
  );
}

function publicPushState(
  view: PlayerViewV7,
  attacker: PlayerViewV7["units"][number],
  defender: PlayerViewV7["units"][number],
  survivesMelee: boolean,
): CombatPreviewV7["push"] {
  // Revision 19 section 6.2: an Egg is never pushed. Revision 20: a Charge!
  // pushes like a `PUSH` attacker.
  // Map curiosities (section 8.6): nothing moves the neutral Monster.
  if (
    !survivesMelee ||
    defender.form === "EGG" ||
    isNeutralOwnerV7(defender.ownerId) ||
    // The ninth unit (7r55): Rock Hard, nothing moves a Jawbreaker.
    unitIsImmovableV7(view, defender) ||
    (!unitRoleRuleV7(view, attacker).abilities.includes("PUSH") &&
      !attackIsChargeV7(view, attacker))
  )
    return "BLOCKED";
  const behind = {
    x: defender.at.x * 2 - attacker.at.x,
    y: defender.at.y * 2 - attacker.at.y,
  };
  const tile = tileAtView(view, behind);
  if (tile === undefined) return "BLOCKED";
  if (!tile.explored) return "UNKNOWN_BEHIND_FOG";
  // Revision 20: a Charge! reads the explored tile as resolution does (every
  // unit on an explored tile is visible), so its Push and follow preview is
  // exact; the Juggernaut-role Push keeps its historical detection rule.
  if (!attackIsChargeV7(view, attacker) && !publicDetectionCovers(view, behind))
    return "UNKNOWN_BEHIND_FOG";
  // The frozen sea (naval branch section 8.3): ice is closed to a unit
  // afloat and, since `pulp_wars-y242` (7r132), ground only for a land-form
  // unit that walks on ice; for every other land-form unit it is the water
  // it is (the ice on an explored tile is public).
  const ice =
    isIceAtV7(view, behind) &&
    (defender.form !== "LAND" || unitWalksOnIceV7(view, defender));
  const water = tile.biome === null && !ice;
  if (
    (defender.form === "LAND" && water) ||
    (defender.form !== "LAND" && !water)
  )
    return "BLOCKED";
  if (
    tile.site !== null ||
    // The Dwarf revision section 5.3: the occupancy predicate.
    publicTileOccupiedV7(view, behind, defender.id) ||
    publicAlliedTileClosed(view, defender.ownerId, tile)
  )
    return "BLOCKED";
  // The Rift (RULESET_7_RIFT.md section 4): only a flyer is pushed onto a
  // Rift (the shared `canEnterTerrainV7`; movement modes are public).
  if (
    tile.terrain === "RIFT" &&
    !canEnterTerrainV7({
      terrain: tile.terrain,
      movementMode: unitMovementModeV7(view, defender),
      afloat: false,
      engineering: false,
      navigation: false,
      mountainBorn: false,
      ice: false,
      iceFolk: false,
    })
  )
    return "BLOCKED";
  // The Martian revision: a walker or flyer is pushed onto a Mountain
  // whatever its owner has researched (the shared `canEnterTerrainV7`); the
  // Ice Folk revision section 7.1: so is a Mountain-born unit.
  const strides = unitMayEnterMountainV7(view, defender, false);
  if (
    tile.terrain === "MOUNTAIN" &&
    !strides &&
    defender.ownerId !== view.viewer.id
  )
    return "UNKNOWN_BEHIND_FOG";
  if (
    tile.terrain === "MOUNTAIN" &&
    !unitMayEnterMountainV7(
      view,
      defender,
      view.viewer.researchedTechs.includes("ENGINEERING"),
    )
  )
    return "BLOCKED";
  if (tile.terrain === "DEEP_WATER" && !ice) {
    if (defender.ownerId !== view.viewer.id) return "UNKNOWN_BEHIND_FOG";
    if (!view.viewer.researchedTechs.includes("NAVIGATION")) return "BLOCKED";
  }
  return "WILL_PUSH";
}

/**
 * The Dwarf revision section 10.1: the public Knockback of an own Steam
 * Cannon's attack, mirroring {@link knockbackStateV7}: every unit and mound
 * on an explored tile is visible, so the result is exact except where the
 * target owner's private technologies decide (a hostile target pushed onto
 * a Mountain or Deep Water: `UNKNOWN_BEHIND_FOG`).
 */
function publicKnockbackState(
  view: PlayerViewV7,
  attacker: PlayerViewV7["units"][number],
  defender: PlayerViewV7["units"][number],
  survives: boolean,
): CombatPreviewV7["push"] {
  if (
    !survives ||
    defender.form === "EGG" ||
    defender.role === "JUGGERNAUT" ||
    // Map curiosities round 2 (section 31): nor a neutral unit.
    isNeutralOwnerV7(defender.ownerId) ||
    unitCapacitySlotsV7(view, defender) !== 1 ||
    // The ninth unit (7r55): Rock Hard.
    unitIsImmovableV7(view, defender)
  )
    return "BLOCKED";
  const behind = knockbackDestinationV7(attacker.at, defender.at);
  const tile = tileAtView(view, behind);
  if (tile === undefined) return "BLOCKED";
  if (!tile.explored) return "UNKNOWN_BEHIND_FOG";
  // The frozen sea (naval branch section 8.3): ice is closed to a unit
  // afloat and, since `pulp_wars-y242` (7r132), ground only for a land-form
  // unit that walks on ice (the ice on an explored tile is public).
  const ice =
    isIceAtV7(view, behind) &&
    (isAfloatFormV7(defender.form) || unitWalksOnIceV7(view, defender));
  const water = tile.biome === null && !ice;
  if (
    isAfloatFormV7(defender.form) !== water ||
    tile.site !== null ||
    publicTileOccupiedV7(view, behind, defender.id) ||
    view.treasureChests.some((chest) => same(chest, behind)) ||
    publicAlliedTileClosed(view, defender.ownerId, tile)
  )
    return "BLOCKED";
  if (
    tile.terrain === "RIFT" &&
    !canEnterTerrainV7({
      terrain: tile.terrain,
      movementMode: unitMovementModeV7(view, defender),
      afloat: false,
      engineering: false,
      navigation: false,
      mountainBorn: false,
      ice: false,
      iceFolk: false,
    })
  )
    return "BLOCKED";
  if (tile.terrain === "MOUNTAIN") {
    if (
      !unitMayEnterMountainV7(view, defender, false) &&
      defender.ownerId !== view.viewer.id
    )
      return "UNKNOWN_BEHIND_FOG";
    if (
      !unitMayEnterMountainV7(
        view,
        defender,
        view.viewer.researchedTechs.includes("ENGINEERING"),
      )
    )
      return "BLOCKED";
  }
  if (tile.terrain === "DEEP_WATER" && !ice) {
    if (defender.ownerId !== view.viewer.id) return "UNKNOWN_BEHIND_FOG";
    if (!view.viewer.researchedTechs.includes("NAVIGATION")) return "BLOCKED";
  }
  return "WILL_PUSH";
}

function publicDetectionCovers(view: PlayerViewV7, at: CoordV7): boolean {
  return (
    view.cities.some(
      (city) => city.ownerId === view.viewer.id && chebyshev(city.at, at) <= 1,
    ) ||
    view.units.some(
      (unit) =>
        unit.ownerId === view.viewer.id &&
        // Revision 19: an Egg has Sight 0 and detects nothing.
        unit.form !== "EGG" &&
        chebyshev(unit.at, at) <=
          (unit.form === "LAND" && unit.role === "RAIDER" ? 2 : 1),
    )
  );
}

function publicAllied(
  view: PlayerViewV7,
  left: PlayerId,
  right: PlayerId,
): boolean {
  return cooperativeAlliesV7(view.setup, view.humanPlayerId, left, right);
}

/**
 * The public copy of `alliedTileClosedV7` (`pulp_wars-vfb0`, 7r150): the
 * explored tile lies in territory closed to a unit of `mover` (any allied
 * territory in a teams match; an ally's settlement center in a Cooperative
 * match). The Normal AI's route helpers may ask this rather than treating
 * all allied territory as closed.
 */
export function queryAlliedTileClosedV7(
  view: PlayerViewV7,
  mover: PlayerId,
  tile: {
    readonly territoryOwnerId: PlayerId | null;
    readonly site: unknown;
  },
): boolean {
  return publicAlliedTileClosed(view, mover, tile);
}

function publicAlliedTileClosed(
  view: PlayerViewV7,
  mover: PlayerId,
  tile: {
    readonly territoryOwnerId: PlayerId | null;
    readonly site: unknown;
  },
): boolean {
  return (
    tile.territoryOwnerId !== null &&
    alliedTerritoryClosedV7(
      view.setup,
      view.humanPlayerId,
      mover,
      tile.territoryOwnerId,
      tile.site !== null,
    )
  );
}

/**
 * Whether two seats are allies in this match, from the public view: the
 * Cooperative rule, or a mission's teams (`pulp_wars-v642.1`). The Normal
 * AI's helpers ask this rather than reading the mode themselves.
 */
export function queryAlliedV7(
  view: Pick<PlayerViewV7, "setup" | "humanPlayerId">,
  left: number,
  right: number,
): boolean {
  return cooperativeAlliesV7(view.setup, view.humanPlayerId, left, right);
}

function rationalToHalfUnits(value: {
  numerator: number;
  denominator: number;
}): number {
  const result = (value.numerator * 2) / value.denominator;
  if (!Number.isInteger(result)) throw new RangeError("Non-half-unit stat");
  return result;
}

function roundHalfUpPublic(numerator: bigint, denominator: bigint): number {
  return Number((2n * numerator + denominator) / (2n * denominator));
}

function publicCommandTarget(view: PlayerViewV7, command: CommandV7): CoordV7 {
  if ("at" in command) return command.at;
  if (
    command.kind === "BEAM_DOWN" ||
    command.kind === "TUNNEL" ||
    command.kind === "BOMB_RUN" ||
    command.kind === "ASSEMBLE" ||
    command.kind === "BUILD_BARRICADE"
  )
    return command.to;
  if ("path" in command) return command.path.at(-1) ?? { x: -1, y: -1 };
  if ("targetUnitId" in command)
    return (
      view.units.find((unit) => unit.id === command.targetUnitId)?.at ?? {
        x: -1,
        y: -1,
      }
    );
  if ("cityId" in command)
    return (
      view.cities.find((city) => city.id === command.cityId)?.at ?? {
        x: -1,
        y: -1,
      }
    );
  return { x: -1, y: -1 };
}

const same = (left: CoordV7, right: CoordV7) =>
  left.x === right.x && left.y === right.y;
const curiosityKeyV7 = tileKeyV7;
const chebyshev = (left: CoordV7, right: CoordV7) =>
  Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));

/**
 * The Cult buff (`pulp_wars-k1li`): the count of a seat's research beyond
 * its faction's starting technologies, for the public-view Normal AI
 * opener (`src/ai/v7-opening.ts` imports only query, types, and view).
 */
export { researchedBeyondStartV7 };
