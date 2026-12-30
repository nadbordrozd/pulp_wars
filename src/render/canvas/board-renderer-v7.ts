import { advanceCombatNotesV7 } from "../technology-unlock-text-v7";
import {
  ATTACKER_LOST_LABEL_V7,
  attackCompactLabelV7,
  attackDamageLabelV7,
  attackHpLossV7,
  attackLethalSemanticV7,
  drawFullHpBarV7,
  drawHpLossChunkV7,
  hpBarFrameV7,
  hpLossChunksV7,
  hpLossPulseAlphaV7,
  LETHAL_LABEL_FILL_V7,
  type HpLossPreviewV7,
} from "./hp-loss-preview-v7";
import {
  EMBARKED_UNIT_ART_KEY_V7,
  FOREST_TERRAIN_KEY_PREFIX_V7,
  IMPROVEMENT_ART_KEYS_V7,
  FARM_ART_KEYS_V7,
  RESOURCE_ART_KEYS_V7,
  resourceMapArtKeyV7,
  TERRAIN_ART_KEYS_V7,
  terrainMapArtKeyV7,
  UNIT_ART_KEYS_V7,
} from "../../assets/art-keys-v7";
import type {
  CombatPreviewV7,
  CommandV7,
  CoordV7,
  FactionIdV7,
  ImprovementIdV7,
  PlayerViewV7,
  UnitId,
  UnitRoleIdV7,
} from "../../engine/index";
import {
  cooperativeAlliesV7,
  isRallyTargetV7,
  previewTrampleV7,
  unitRoleRuleV7,
  previewAttackExplosionsV7,
  previewHatchV7,
  previewKaboomV7,
  previewDevourV7,
  previewRaiseDeadV7,
  previewTendWoundedV7,
  previewSnowBalmV7,
  previewWailV7,
  queryCombatPreviewV7,
  queryCuriosityMoveEffectV7,
  whirlAttackPreviewV7,
  queryLandingPreviewV7,
  seatRoleRuleV7,
  unitGrowthStageV7,
  WAIL_RADIUS_V7,
} from "../../engine/index";
import { presentedUnitFactionV7 } from "../neutral-presentation-v7";
import {
  addGiantPickEntriesV7,
  giantPickTargetsV7,
  giantSwallowAttackTargetV7,
  type GiantPickV7,
} from "./giant-board-plan-v7";
import {
  GINGERBREAD_MAN_SPRITE_SCALE_V7,
  drawSwallowedBadgeV7,
  type SwallowedBadgeV7,
} from "./giant-canvas-v7";
import {
  giantCombatNotesV7,
  giantHitLabelV7,
  trampleLabelV7,
} from "../giant-presentation-v7";
import {
  FIND_LABEL_V7,
  FIND_SENTENCE_V7,
  GATE_BLOCKED_LABEL_V7,
  GATE_EXIT_LABEL_V7,
  GATE_SHOVED_LABEL_V7,
  STAKE_LABEL_V7,
  STAKE_SENTENCE_V7,
  gateMovePreviewV7,
  isMonsterUnitV7,
  monsterProvokedV7,
  monsterRetaliationNoteV7,
  moveProvokesMonsterV7,
  neutralArtSubjectsV7,
  neutralBreedOfUnitV7,
  neutralUnitLabelV7,
  provokeMoveWarningV7,
  type CuriosityTileIdV7,
} from "../curiosity-presentation-v7";
import {
  BIGFOOT_CODE_ART_ID_V7,
  SERPENT_CODE_ART_ID_V7,
  drawCodeSerpentV7,
  CURIOSITY_CORNER_BADGE_KINDS_V7,
  SPIDER_CODE_ART_ID_V7,
  WRECK_WATERLINE_ROW_V7,
  addCuriosityEntriesV7,
  drawClaimPennantV7,
  drawCodeBigfootV7,
  drawCodeSpiderV7,
  drawCuriosityCornerBadgeV7,
  drawCuriosityMarkerV7,
  drawProvokedMarkerV7,
  drawWreckRipplesV7,
  type MonsterUnitMarkerV7,
} from "./curiosity-canvas-v7";
import {
  breachCombatNotesV7,
  dinosaurCombatNoteV7,
  dinosaurCombatSemanticNoteV7,
  hatchBlockedEggsV7,
  matchHasDinosaurV7,
  turnsTextV7,
  unitDisplayNameV7,
} from "../dinosaur-presentation-v7";
import {
  ETHEREAL_REACH_LABEL_V7,
  batEscapeMoveV7,
  batEscapeTargetSemanticV7,
  combatPreviewNoteV7,
  combatPreviewSemanticNoteV7,
  etherealNewReachV7,
  matchHasUndeadV7,
  tendTargetLabelV7,
  unitShowsTerrorV7,
  wailTargetLabelV7,
  type AfflictionIdV7,
} from "../undead-presentation-v7";
import {
  BAT_ESCAPE_PALETTE_V7,
  drawBatEscapeReachV7,
  drawBatFlightArcV7,
  drawEtherealReachV7,
  drawTerrorGlyphV7,
} from "./vampire-banshee-canvas-v7";
import {
  abilityAreaStrokeV7,
  drawAbilityAreaCellV7,
  drawAbilityTargetV7,
  undeadPreviewStyleV7,
  afflictionSubjectV7,
  drawAfflictionMarkerV7,
  drawPreviewTextStackV7,
  type PreviewTextBoxV7,
  drawGraveCornerMarkerV7,
  drawStandInBadgeV7,
  drawUndeadBadgeV7,
  type AbilityPreviewStyleV7,
  type AfflictionSubjectV7,
} from "./undead-canvas-v7";
import {
  drawCodeEggV7,
  drawDinosaurBadgeV7,
  drawEggCountdownV7,
  drawGrowthChevronsV7,
  growthSpriteScaleV7,
} from "./dinosaur-canvas-v7";
import {
  drawBerserkGlyphV7,
  drawBerserkReachV7,
  drawGoblinBadgeV7,
} from "./goblin-canvas-v7";
import {
  FLYER_LIFT_MASTER_PX_V7,
  drawFlyerShadowV7,
  drawMartianBadgeV7,
  controlHaloPulseV7,
  drawControlBrainChipV7,
  drawControlHaloV7,
  drawControlLinkV7,
  drawShieldBarV7,
  drawWadeRipplesV7,
  spriteHeadAnchorV7,
  type MartianUnitMarkersV7,
} from "./martian-canvas-v7";
import {
  addMartianPickEntriesV7,
  addMartianSelectionEntriesV7,
  martianAttackTargetExtrasV7,
  martianMachineV7,
  martianMoveLabelV7,
  martianPickTargetsV7,
  martianUnitMarkersV7,
  type MartianPickV7,
} from "./martian-board-plan-v7";
import { matchHasMartianV7 } from "../martian-presentation-v7";
import {
  drawBlizzardCellV7,
  drawBlizzardRingV7,
  drawStampedeArrowsV7,
  drawDiveReachV7,
  drawFrozenCasingV7,
  drawFrozenGlyphV7,
  drawIceFolkBadgeV7,
  drawShatterCracksV7,
  drawShatterWindowV7,
  drawSnowCapsV7,
  drawSnowCellV7,
  type HpBarGeometryV7,
  type IceFolkBoardArtV7,
} from "./ice-folk-canvas-v7";
import {
  addIceFolkPickEntriesV7,
  coldWakeMoveExtrasV7,
  iceFolkAttackTargetExtrasV7,
  iceFolkPickTargetsV7,
  iceFolkTerrainCellsV7,
  iceFolkUnitMarkersV7,
  selectedWitchV7,
  type IceFolkPickV7,
  type IceFolkSnowCellV7,
  type IceFolkUnitMarkersV7,
} from "./ice-folk-board-plan-v7";
import { shatterBoardCueV7 } from "./ice-folk-effects-v7";
import {
  addSubmergedReasonEntriesV7,
  navalAttackTargetExtrasV7,
  navalBoardAttackTargetV7,
  navalUnitMarkersV7,
  type NavalUnitMarkersV7,
} from "./naval-board-plan-v7";
import { drawNavalUnitMarkersV7 } from "./naval-canvas-v7";
import {
  drawNavalWaterlineSpriteV7,
  navalWaterlineOfV7,
} from "./naval-waterline-v7";
import {
  addCuriosityRangeEntriesV7,
  curiosityPickTargetsV7,
  type CuriosityPickV7,
} from "./curiosity-board-plan-v7";
import {
  addCultPickEntriesV7,
  cultPickTargetsV7,
  isCultOfferingPickV7,
  type CultPickV7,
} from "./cult-board-plan-v7";
import {
  CULT_LINK_LABEL_V7,
  addAwestruckReasonEntriesV7,
  addCultChannelEntriesV7,
  addCultChannelPickEntriesV7,
  addCultChannelPreviewsV7,
  cultChannelPickTargetsV7,
  cultUnitMarkersV7,
  type CultLinkV7,
  type CultUnitMarkersV7,
} from "./cult-channel-board-plan-v7";
import {
  drawCultLinkV7,
  drawCultUnitMarkersV7,
} from "./cult-channel-canvas-v7";
import {
  addCultTrickEntriesV7,
  addCultTrickPickEntriesV7,
  cultTrickPickTargetsV7,
  cultTrickUnitMarkersV7,
  isCultTrickPickV7,
  type CultFocusPreviewV7,
  type CultMarkV7,
} from "./cult-ritual-board-plan-v7";
import {
  IDOL_HALVED_SEMANTIC_V7,
  SWARMED_SEMANTIC_V7,
  DRAGGED_MOVE_V7,
  swarmCombatNotesV7,
  unitDraggedV7,
  wardenCombatNotesV7,
} from "../cult-channel-presentation-v7";
import {
  drawCultGrabV7,
  drawCultGroundMarkV7,
  drawCultOverMarkV7,
  drawCultSwapArrowsV7,
  drawCultTauntTetherV7,
  drawCultTrickUnitMarkersV7,
  type CultTrickArtV7,
} from "./cult-ritual-canvas-v7";
import {
  COWED_BANNER_V7,
  RIBBIT_PREVIEW_V7,
  frogNameV7,
  ribbitCombatNotesV7,
} from "../cult-ritual-presentation-v7";
import {
  addFreezeRingEntriesV7,
  crackIcePickTargetsV7,
  seaIceCellsV7,
  type FreezePickV7,
  type FreezeRingWeightV7,
  type SeaIceCellV7,
} from "./frozen-sea-board-plan-v7";
import { drawIceBuildingPadV7, drawSeaIceCellV7 } from "./frozen-sea-canvas-v7";
import {
  DIVE_MOVE_LABEL_V7,
  frozenSeaCombatNotesV7,
} from "../frozen-sea-presentation-v7";
import {
  ninthUnitStandInLetterV7,
  factionStandInLetterV7,
  seaIceArtSubjectV7,
} from "../../assets/chibi-art-v7";
import {
  addDwarfPickEntriesV7,
  attackBarricadeTargetsV7,
  dwarfAttackTargetExtrasV7,
  dwarfBarricadeEntriesV7,
  dwarfMoundEntriesV7,
  dwarfPickTargetsV7,
  dwarfUnitMarkersV7,
  TUNNEL_TETHER_LINK_V7,
  type DwarfBarricadeMarkerV7,
  type DwarfMoundMarkerV7,
  type DwarfPickV7,
  type DwarfUnitMarkersV7,
} from "./dwarf-board-plan-v7";
import {
  drawBarricadeHpV7,
  drawBarricadeV7,
  drawClockworkGearV7,
  drawCodeMoundV7,
  drawDigInEarthworkV7,
  drawBloodDebtBadgeV7,
  drawBloodDebtStudsV7,
  drawDwarfBadgeV7,
  drawEruptionRingV7,
  drawMoundChipV7,
  drawSeaTunnelRouteV7,
  drawTunnelTetherV7,
  type DwarfBoardArtV7,
} from "./dwarf-canvas-v7";
import {
  STAYS_BEHIND_V7,
  barricadeRepairLabelV7,
  matchHasDwarfSeatV7,
  shownBloodDebtV7,
  whirlFriendlyWarningsV7,
  whirlSummaryV7,
  whirlTargetLabelV7,
} from "../dwarf-presentation-v7";
import {
  TARGET_HIGHLIGHTS_V7,
  drawTargetHighlightV7,
  targetHighlightStyleV7,
  type AreaSupportWeightV7,
  type TargetHighlightStyleV7,
} from "./target-highlight-v7";
import {
  HOP_MOVE_SEMANTIC_V7,
  addCandyPickEntriesV7,
  candyAttackTargetExtrasV7,
  candyCrumbsEntriesV7,
  candyPickTargetsV7,
  candyUnitMarkersV7,
  crumbsEatLabelV7,
  moveHopV7,
  type CandyCrumbsMarkerV7,
  type CandyPickV7,
  type CandyUnitMarkersV7,
} from "./candy-board-plan-v7";
import {
  CRASHED_SPRITE_ALPHA_V7,
  drawCandyBadgeV7,
  drawCandyBounceArrowV7,
  drawCandyCrumbsV7,
  drawCandyGlazeCellV7,
  drawCandyHopArcV7,
  drawCandyRushSparklesV7,
  drawCandyUnitMarkersV7,
  type CandyUnitAnchorV7,
} from "./candy-canvas-v7";
import { candyLabelV7, matchHasCandySeatV7 } from "../candy-presentation-v7";
import {
  moveIsDiveV7,
  SHATTERS_PREVIEW_V7,
  matchHasIceFolkSeatV7,
  snowBalmTargetLabelV7,
} from "../ice-folk-presentation-v7";
import {
  BERSERK_REACH_LABEL_V7,
  BERSERK_TARGET_LABEL_V7,
  berserkNewReachV7,
  berserkRadiusCellsV7,
  blastPreviewPresentationV7,
  goblinAttackPreviewTextV7,
  matchHasGoblinV7,
  rallyIsBerserkV7,
  splashEntryFriendlyV7,
  unitShowsBerserkV7,
  type BlastPreviewPresentationV7,
} from "../goblin-presentation-v7";
import {
  RULESET6_UNIT_ART_GEOMETRY,
  RULESET7_CAPTAIN_ART_GEOMETRY,
  RULESET7_KNIGHT_ART_GEOMETRY,
  RULESET7_LOGISTICS_ART_GEOMETRY,
  RULESET7_NAVAL_ART_GEOMETRY,
  SETTLEMENT_ART_GEOMETRY,
  SQUARE_ART_GEOMETRY,
  anchoredDestinationRect,
  cityArtLevel,
  type SourceGeometry,
} from "./board-art-geometry";
import { drawUncachedGlowV7, type BoardGlowCacheV7 } from "./glow-cache-v7";
import { buildingFadeGroundV7, type BuildingFadeV7 } from "./building-fade-v7";
import {
  TILE_HEIGHT,
  TILE_WIDTH,
  type CameraState,
  type Size,
  type TileEdge,
} from "./geometry";
import { readinessUnitStyleV7 } from "./readiness-presentation";
import {
  PREVIEW_EDGE_MARGIN_CSS_PX_V7,
  PreviewLabelPlacerV7,
  type PreviewRectV7,
  previewCellRectV7,
} from "./preview-label-layout-v7";
import { selectionJumpOffsetCssPx } from "./selection-jump-presentation";
import { RULESET7_TACTICAL_UI_SYMBOL_BY_ID } from "../../assets/ruleset7-tactical-ui-symbols";
import { tacticalAttachmentsV7 } from "../tactical-presentation-v7";
import {
  CHAMPION_LABEL_V7,
  WIGHT_GRAVE_LABEL_V7,
  ninthUnitCombatNotesV7,
} from "../ninth-unit-presentation-v7";
import type {
  ArtSubjectV7,
  ChibiArtAssetV7,
  RiftPieceV7,
} from "../../assets/chibi-art-v7";
import {
  chibiOverflowV7,
  cityArtSubjectV7,
  navalArtRoleOfSubjectV7,
  territoryGroundV7,
  territoryTerrainSubjectV7,
  unitArtSubjectV7,
  isCultSummonedArtSubjectV7,
  CULT_FROG_PORTRAIT_SUBJECT_V7,
  CULT_FROG_UNIT_SUBJECT_V7,
  type TerritoryGroundV7,
} from "../../assets/chibi-art-v7";
import {
  portraitSubjectV7,
  tileImprovementSubjectV7,
} from "../../assets/chibi-ui-art-v7";
import { factionBuildingV7 } from "../faction-buildings-v7";
import {
  resolveChibiWithFallbackV7,
  type ChibiBoardArtV7,
  type ChibiEntryResolutionV7,
  type ChibiResolutionV7,
} from "./chibi-art-resolver-v7";
import {
  clampSaturationPercentV7,
  desaturateHexColourV7,
  type BoardSaturationV7,
  type SpriteSaturationCacheV7,
} from "./sprite-saturation-v7";
import {
  CHIBI_GARRISON_SCALE,
  chibiDestinationRect,
  chibiTerrainPartRect,
  chibiGarrisonDestinationRect,
  chibiMasterScale,
  isWholeScale,
  snapCameraToDevicePixels,
} from "./chibi-geometry-v7";
import { chibiMountainFringeEdgesV7 } from "./chibi-terrain-fringe-v7";
import {
  chibiForestCellsV7,
  drawChibiForestBandsV7,
  drawChibiForestBodiesV7,
  drawChibiForestFloorV7,
  drawChibiForestGladeV7,
  type ChibiForestArtV7,
  type ChibiForestCellV7,
  type ChibiForestSnowV7,
} from "./chibi-forest-v7";
import {
  chibiMassifCellsV7,
  drawChibiMassifBandV7,
  drawChibiMassifBodiesV7,
  drawChibiMassifMinedV7,
  type ChibiMassifArtV7,
  type ChibiMassifCellV7,
  type MassifGroundAtV7,
} from "./chibi-massif-v7";
import {
  mountainFootGroundV7,
  type MountainFootGroundV7,
} from "./mountain-feet-v7";
import { compareBoardPlanEntriesV7 } from "./moving-unit-order-v7";
import {
  LUNGE_COVERED_KINDS_V7,
  drawUnderLungeCoverV7,
  type LungeCoverV7,
  type LungeHomeV7,
} from "./lunge-cover-v7";
import {
  coastCellsOfV7,
  drawCoastSandV7,
  type CoastSandArtV7,
} from "./coast-sand-v7";
import { drawCityNameLabelV7 } from "./city-name-label-v7";
import { drawSettlementShadowV7 } from "./settlement-shadow-v7";
import {
  cityAccessibleNameV7,
  cityNameV7,
  villageStoryNameV7,
} from "../city-names-presentation-v7";
import {
  drawFogEdgeV7,
  drawFogV7,
  fogCellsOfV7,
  type FogArtV7,
} from "./fog-of-war-v7";
import {
  compositionEntriesV7,
  fogAtOfV7,
  type TerrainGhostV7,
  type TerrainSkeletonV7,
} from "./terrain-at-fog-v7";
import {
  TILE_HOP_KINDS_V7,
  tileHopLiftsV7,
  tileHopWidensV7,
  type TileHopV7,
} from "./terrain-ripple-v7";
import {
  drawVictoryGlowsV7,
  drawVictoryRipplesV7,
  drawVictorySparklesV7,
  type VictoryWaveFrameV7,
} from "./victory-wave-v7";
import { drawStarfieldV7 } from "./starfield-v7";
import {
  drawWaterBlendV7,
  waterBlendCellsOfV7,
  type WaterBlendArtV7,
} from "./water-blend-v7";
import {
  factionForestCellsOfV7,
  factionForestPlanMemberV7,
  type FactionForestIdV7,
} from "./faction-forests-v7";
import {
  drawJungleUndergrowthV7,
  jungleUndergrowthCellsV7,
  type JungleArtV7,
} from "./jungle-look-v7";
import {
  drawFactionGrassV7,
  factionGrassCellsOfV7,
  factionGrassGladeLayersV7,
  factionGrassIdV7,
  factionGrassPlanMemberV7,
  groundTerrainV7,
  type FactionGrassArtV7,
  type FactionGrassIdV7,
} from "./faction-grass-v7";
import {
  drawMissingArtMarkerV7,
  missingArtLetterV7,
  missingTerrainWashV7,
} from "./missing-art-v7";
import { drawLegacyRiftV7, riftPieceV7 } from "./rift-presentation-v7";
import { factionColourV7 } from "./faction-colours-v7";
import { DOCK_LINK_V7, drawDirtRoadV7, type DockLinkV7 } from "./dirt-road-v7";
import {
  DIRECTED_BASE_HP_BAR_TOP_V7,
  drawDirectedFlagV7,
  drawDirectedHpBarV7,
  drawDirectedPieceChromeV7,
  drawDirectedTerritoryBoundaryV7,
  drawDirectedUnitBaseV7,
  directedUnitShadowGeometryV7,
  type BoardDirectionRuntimeV7,
} from "./visual-direction-v7";
import {
  drawCaptureMarkerV7,
  drawPromotionMarkerV7,
  drawReadyChevronV7,
  promotionMarkerSizeCssPxV7,
  unitHeadMarkerV7,
  type BoardFeedbackFrameV7,
} from "./feedback-canvas-v7";
import { BOARD_LABEL_FONT_FAMILY_V7 } from "./board-label-font-v7";

export type BoardSelectionV7 =
  | { readonly kind: "TILE"; readonly at: CoordV7 }
  | { readonly kind: "UNIT"; readonly unitId: number }
  | { readonly kind: "CITY"; readonly cityId: number };

/** The hovered or focused area support button of an own unit. */
export interface AreaSupportFocusV7 {
  readonly unitId: number;
  /** The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): or a Snow Balm. */
  readonly kind: "TEND_WOUNDED" | "RALLY" | "SNOW_BALM";
}

export interface BoardRenderInteractionV7 {
  readonly selection: BoardSelectionV7 | null;
  readonly selectedUnitId: number | null;
  readonly selectedAchievement: null;
  readonly cursor?: CoordV7 | null;
  /**
   * Revision 17: the own unit whose offered Kaboom is previewed on the board
   * (its Kaboom button is hovered, focused, or armed); null or omitted
   * shows none.
   */
  readonly kaboomPreviewUnitId?: number | null;
  /**
   * Bead pulp_wars-621: the own unit whose area support button is hovered
   * or focused, and which one: Tend Wounded (Repair) draws its
   * recipients' marks prominent; Rally (Frenzy, Berserk, War Drums) shows
   * its recipients, which have no mark otherwise. Null or omitted leaves
   * the heal marks quiet.
   */
  readonly areaSupportFocus?: AreaSupportFocusV7 | null;
  /**
   * Revision 19: the own city and egg-laid role whose nest tile is being
   * picked. Its legal nest tiles become the only map targets; null or
   * omitted picks none.
   */
  readonly layEgg?: {
    readonly cityId: number;
    readonly role: UnitRoleIdV7;
  } | null;
  /**
   * The Martian revision (bead pulp_wars-t6s.4): the Beam Down, Mind
   * Control or Tractor Beam being aimed by the selected unit. Its targets
   * become the only map targets; null or omitted aims none.
   */
  readonly martianPick?: MartianPickV7 | null;
  /**
   * The Ice Folk revision (bead pulp_wars-7g3.6): the Bolas or Cold Snap
   * being aimed by the selected unit; Ice Folk Freeze (bead
   * pulp_wars-w49.38): also a Frost Bolt or a Stampede. Its targets become
   * the only map targets; null or omitted aims none.
   */
  readonly iceFolkPick?: IceFolkPickV7 | null;
  /**
   * The Dwarf revision (bead pulp_wars-78i.6): the Tunnel, Bomb Run or
   * Assemble being aimed by the selected unit. Its targets become the only
   * map targets; null or omitted aims none.
   */
  readonly dwarfPick?: DwarfPickV7 | null;
  /**
   * The Candy revision (bead pulp_wars-jdb.6): the armed Sugar Rush, or the
   * Re-bake or Sugar Toss being aimed by the selected unit. Its targets
   * become the only map targets; null or omitted aims none.
   */
  readonly candyPick?: CandyPickV7 | null;
  /**
   * The giants' signatures (`pulp_wars-w49.32`): the Swallow, Goblin Toss,
   * Thunder Stomp or Break Off being aimed by the selected giant. Its
   * targets become the only map targets; null or omitted aims none.
   */
  readonly giantPick?: GiantPickV7 | null;
  // (The naval branch interface's `navalPick`, the Board being aimed,
  // retired with the `BOARD` command: `pulp_wars-3u8d`, 7r131. A ship's
  // Attack mark on a ship it boards says so.)
  /**
   * Map curiosities round 3 (bead pulp_wars-737.20): the Zap or the Moon
   * Gun shot being aimed by the selected unit. Its targets become the only
   * map targets; null or omitted aims none.
   */
  readonly curiosityPick?: CuriosityPickV7 | null;
  /**
   * The frozen sea (bead pulp_wars-5ti.7): the Freeze a line role is
   * aiming. The tiles it may freeze toward become the only map targets;
   * null or omitted aims none.
   */
  readonly freezePick?: FreezePickV7 | null;
  /**
   * The Cultists (bead `pulp_wars-mch9.17`): the Sacrifice or the Seize the
   * selected Summoner is aiming. Its victims become the only map targets;
   * null or omitted aims none. Bead `pulp_wars-mch9.18`: likewise an aimed
   * Summon (its helper, then its tile), Channel, Anchor or Boo!.
   */
  readonly cultPick?: CultPickV7 | null;
  /**
   * The frozen sea: the Ice Witch whose Freeze button is hovered or
   * focused; her ring is then drawn prominent with its outcome. Null or
   * omitted leaves the ring quiet.
   */
  readonly freezeRingFocusUnitId?: number | null;
}

/** Revision 19: the ID of the legacy code-drawn Egg (no raster exists). */
export const EGG_CODE_ART_ID_V7 = "unit-dinosaur-egg-code";

/**
 * Revision 16 landing preview marker labels (section 8): a direct landing
 * cell, and a cell reached by one water step then landing.
 */
export const LANDING_NOW_LABEL_V7 = "Land now";
export const LANDING_AFTER_MOVE_LABEL_V7 = "Move 1, then land";

export interface MapCommandTargetV7 {
  readonly at: CoordV7;
  readonly command: CommandV7;
  readonly family:
    | "MOVE"
    | "ATTACK"
    | "DISEMBARK"
    | "LANDING_AFTER_MOVE"
    /** Revision 19: an adjacent own Egg a Shaman may hatch. */
    | "HATCH"
    /** Revision 19: a legal nest tile of the Egg being laid. */
    | "LAY_EGG"
    /**
     * The Martian revision: a Beam Down passenger (choosing it moves on to
     * the tiles; nothing is dispatched), a Beam Down tile, a Mind Control
     * target and a Tractor Beam target.
     */
    | "BEAM_DOWN_PASSENGER"
    | "BEAM_DOWN"
    | "MIND_CONTROL"
    | "TRACTOR_BEAM"
    /**
     * The Ice Folk revision: a Cold Snap target (every one carries the same
     * command, so choosing any of them casts it). Ice Folk Freeze
     * (`pulp_wars-w49.38`): the end tile of a Stampede line (chosen once,
     * then charged). (The Bolas and the Frost Bolt went with
     * `pulp_wars-xv0t`, 7r133.)
     */
    | "COLD_SNAP"
    | "STAMPEDE"
    /**
     * The Dwarf revision: a Tunnel destination (TUNNEL digs at once, the
     * Mole having no Hammerer that could ride; TUNNEL_DESTINATION is
     * chosen first, then a second choice digs it), a Hammerer that can
     * ride (TUNNEL_PASSENGER seats or unseats it), another landing of the
     * seated Hammerer next to the chosen destination (TUNNEL_RIDER, a
     * dot), a bomb target (BOMB_TARGET moves on to the landing tiles), a
     * landing (BOMB_RUN) and an Assemble tile.
     */
    | "TUNNEL"
    | "TUNNEL_DESTINATION"
    | "TUNNEL_PASSENGER"
    | "TUNNEL_RIDER"
    | "BOMB_TARGET"
    | "BOMB_RUN"
    | "ASSEMBLE"
    /**
     * Dwarf crowd control (`pulp_wars-w49.34`): an enemy an aimed Whirl
     * hits (every one carries the same command, so choosing any of them
     * whirls), and a tile an Engineer may put a Barricade on. An attack on
     * a Barricade is an ATTACK target whose command is ATTACK_BARRICADE.
     */
    | "WHIRL"
    | "BARRICADE"
    /**
     * The Candy revision: a tile of an armed Sugar Rush's reach (`command`
     * is the `SUGAR_RUSH`; the Move is sent after it), a Crumbs tile a
     * Confectioner may Re-bake, and a unit a Gunner may toss sugar to.
     */
    | "SUGAR_RUSH"
    | "REBAKE"
    | "SUGAR_TOSS"
    /**
     * The Candy redesign (RULESET_7_CANDY_REDESIGN.md section 14): the
     * Crumbs a Re-bake scoops (choosing a pile moves on to the tiles next
     * to the Confectioner; nothing is dispatched), and a unit a
     * Confectioner may Top Up.
     */
    | "REBAKE_CRUMBS"
    | "TOP_UP"
    /**
     * The giants' signatures (`pulp_wars-w49.32`): a Goblin a Troll may
     * throw (choosing it moves on to the landing tiles; nothing is
     * dispatched) and a landing tile, an enemy a Brontosaurus's Stomp would
     * hit (every one carries the same command), and the first and second
     * tiles of a Break Off (choosing the first moves on to the second). (A
     * unit an Abomination may swallow is an `ATTACK` target since
     * `pulp_wars-3u8d`, 7r131.)
     */
    | "TOSS_PASSENGER"
    | "TOSS"
    | "STOMP"
    | "BREAK_OFF_FIRST"
    | "BREAK_OFF"
    /**
     * The frozen sea redesign (bead pulp_wars-5ti.27): an ice tile next to
     * the unit that an aimed Crack Ice breaks or cracks.
     */
    | "CRACK_ICE"
    /**
     * The Cultists (bead `pulp_wars-mch9.17`): an own unit an aiming
     * Summoner may Sacrifice, and a broken enemy it may Seize.
     */
    | "SACRIFICE"
    | "SEIZE"
    /**
     * The Cultists (bead `pulp_wars-mch9.18`): the cultist that helps an
     * aimed Summon and the tile its Horror arrives on, the daemon of an
     * aimed Channel, and the channeller an aimed Anchor grips.
     */
    | "SUMMON_HELPER"
    | "SUMMON"
    | "CHANNEL"
    | "ANCHOR"
    /**
     * The Cultists (bead `pulp_wars-mch9.19`): the tile an aimed Star-fall
     * or Great Summoning marks (chosen first, begun when chosen again),
     * the city of an aimed Proclaim, the unit of an aimed Switcheroo, and
     * the tile an aimed Tentacle rises on. (An aimed Ribbit's unit went
     * with its command: `pulp_wars-n5fa`, 7r130.)
     */
    | "STARFALL"
    | "GREAT_SUMMONING"
    | "PROCLAIM"
    | "SWITCHEROO"
    | "TENTACLE"
    /**
     * The Cult redesign (`pulp_wars-mch9.34`): the Stargazer whose pending
     * Star-fall an aimed Join the chant joins.
     */
    | "JOIN_CHANT"
    /**
     * Map curiosities round 3 (bead pulp_wars-737.20): an enemy an aimed
     * Zap hits, and a tile an aimed Moon Gun shot lands on.
     */
    | "ZAP"
    | "MOON_GUN";
  /**
   * The Cultists (bead `pulp_wars-mch9.19`): what this target also shows
   * while it is focused (or is the only one): the ghosts and arrows of a
   * Switcheroo, the unit a Tentacle slaps at once.
   */
  readonly cultFocus?: CultFocusPreviewV7;
  /**
   * Revision 16: a two-command landing. `command` is the one-cell Move to
   * the intermediate water cell; the UI sends this `DISEMBARK` only when that
   * Move reaches the cell and the landing is still offered.
   */
  readonly followUp?: Extract<CommandV7, { kind: "DISEMBARK" }>;
  /**
   * Bead pulp_wars-9im: this target's own highlight style where its family
   * alone does not say it (a Tractor Beam on an own unit is a Help ring).
   */
  readonly highlight?: TargetHighlightStyleV7;
  /**
   * The Ledger (`pulp_wars-v0uy`): the target owes the viewer a blood debt;
   * its mark carries gold studs.
   */
  readonly collectsDebt?: true;
  readonly previewLabel?: string;
  /**
   * Bead pulp_wars-2yc.81 (UI review V9): the label kills. The ` · ` parts
   * of `previewLabel` a small skull stands in front of ("KO", "Lost",
   * "Shatters"); the label is drawn on the lethal red.
   */
  readonly previewSkullBefore?: readonly string[];
  /**
   * Bead pulp_wars-36cf: an attack's outcome in one short line, "KO" or
   * "−7 · take 6", for a target among other units (`attackCompactLabelV7`).
   */
  readonly previewCompact?: string;
  /**
   * Bead pulp_wars-2yc.81: the HP each unit would lose, from the exact
   * preview, drawn as a chunk of its HP bar (hp-loss-preview-v7.ts).
   */
  readonly hpLoss?: readonly HpLossPreviewV7[];
  readonly semanticLabel?: string;
  /**
   * Map curiosities (bead pulp_wars-737.6): this Move ends next to a
   * visible Giant Spider (round 2: or on a camp's provoke tiles), which will
   * attack the unit after this round. The tile carries the provoked marker;
   * `semanticLabel` says the sentence.
   */
  readonly provokes?: true;
  /**
   * Map curiosities round 2 (bead pulp_wars-737.16, section 34.1): this
   * Move ends on a gate. The board marks its exit, and the tile the exit's
   * occupant is shoved to, or the exit as blocked.
   */
  readonly gate?: {
    readonly exit: CoordV7;
    readonly displaceTo: CoordV7 | null;
    readonly displaces: boolean;
    readonly blocked: boolean;
  };
  /**
   * Revision 13: Lifesteal and Infect outcome line (Undead matches only);
   * revision 17 adds "Gang Up +N" (Goblin matches only).
   */
  readonly previewNote?: string;
  /**
   * The Martian revision: a note that is the same for each of the selected
   * unit's targets (a ray's power), drawn only on the
   * focused target (or the only one), so a row of targets stays calm.
   */
  readonly previewFocusNote?: string;
  /**
   * The Martian revision: a machine's Move that ends on water and
   * self-launches it ("Launch: crosses water as a transport").
   */
  readonly launch?: true;
  /**
   * Revision 17 (Goblin matches only): death-blast, chain, bomb-splash and
   * friendly-fire warnings, one warning box each under the target.
   */
  readonly previewWarnings?: readonly string[];
  /**
   * Revision 17: a short summary of `previewWarnings` (for example "Chain:
   * 2 blasts · 3 yours hit"), drawn instead of them when the full warning
   * stack would overlap another preview label (bead pulp_wars-0ao.12).
   */
  readonly previewWarningSummary?: string;
  /**
   * `pulp_wars-befg`: warnings that are the same for each of the selected
   * unit's targets (the own units a Whirligig's attack hits), drawn under
   * the focused target (or the only one) only, like `previewFocusNote`.
   */
  readonly previewFocusWarnings?: readonly string[];
  /**
   * Revision 17: the death blasts this attack sets off (Goblin matches
   * only), shown on the board while the target is focused.
   */
  readonly blast?: BlastPreviewPresentationV7;
  /**
   * The Martian revision: the tile a Tractor Beam target is pulled to, shown
   * while the target is focused.
   */
  readonly pullTo?: CoordV7;
  /**
   * `pulp_wars-1wy.5`: the tiles that pull crosses, in order (one, or two
   * for a Mothership's Heavy Tractor Beam; the last is `pullTo`). The
   * focused target shows each tile and an arrow through them.
   */
  readonly pullPath?: readonly CoordV7[];
  /**
   * The Martian revision: the unit a Tripod's ray pierces, shown while the
   * target is focused (friendly fire is marked).
   */
  readonly pierce?: {
    readonly at: CoordV7;
    readonly label: string;
    readonly friendly: boolean;
    readonly lethal: boolean;
    readonly note: string;
  };
  /**
   * The giants' signatures (`pulp_wars-w49.32`): the other units this target
   * hurts, shown while it is focused: the hostile unit behind a crushed
   * defender (an ATTACK) and each enemy an Overstride tramples (a MOVE).
   */
  readonly giantHits?: readonly {
    readonly at: CoordV7;
    readonly label: string;
    readonly lethal: boolean;
  }[];
  /**
   * The Ice Folk revision: a Mammoth's Sweep flank victims, shown while the
   * target is focused.
   */
  readonly sweep?: readonly {
    readonly at: CoordV7;
    readonly label: string;
    readonly lethal: boolean;
  }[];
  /**
   * The one Freeze effect (`pulp_wars-xv0t`, 7r133): what a Frost
   * Giant's Move to this tile would freeze (its Cold Wake): the tiles
   * of the units it Freezes, and the ring of tiles it ices or snows, shown
   * while the tile is focused (the ring in the quiet Cold Snap tint).
   */
  readonly coldWake?: {
    readonly units: readonly CoordV7[];
    readonly ring: readonly CoordV7[];
  };
  /**
   * The chain lightning (`pulp_wars-737.22`): the visible units a Zap's
   * first jump may hit (every unit next to the target), shaded lightly
   * while the target is focused; `own` marks the viewer's side (the zapper
   * included) with the friendly-fire stripes.
   */
  readonly zapChain?: readonly {
    readonly at: CoordV7;
    readonly own: boolean;
  }[];
  /**
   * Ice Folk movement (`pulp_wars-s55m.2`): a Fishing Hole dive. Outlined
   * in the pale ice, named by the dock's legend. (The skate tile went with
   * `pulp_wars-ecnj`, 7r135: a Move on ice is marked as any Move.)
   */
  readonly dive?: true;
  /**
   * Ice Folk Freeze: a Stampede toward this tile (section 21.18): the line,
   * the tiles the Mammoth enters and where it ends, each hit (its damage,
   * kill, and shove or block), shown while the tile is focused or chosen.
   */
  readonly stampede?: {
    readonly from: CoordV7;
    readonly line: readonly CoordV7[];
    readonly path: readonly CoordV7[];
    readonly end: CoordV7;
    readonly stopped: boolean;
    readonly chosen: boolean;
    readonly hits: readonly {
      readonly at: CoordV7;
      readonly label: string;
      readonly lethal: boolean;
      readonly shovedTo: CoordV7 | null;
      readonly blocks: boolean;
    }[];
  };
  /**
   * The Dwarf revision: a Tunnel destination's eruption forecast (the ring
   * and each visible hostile unit on the ground "if they stay"), shown
   * while the destination is focused.
   */
  readonly eruption?: {
    readonly at: CoordV7;
    readonly targets: readonly {
      readonly at: CoordV7;
      readonly label: string;
      readonly lethal: boolean;
    }[];
    readonly undermines: readonly CoordV7[];
  };
  /**
   * Bead pulp_wars-78i.9: a Tunnel destination's ghosts, drawn while it is
   * focused or chosen: the Mole on the destination and the seated
   * Hammerer on its landing ("Hammerer stays behind" when no tile is
   * free).
   */
  readonly tunnel?: {
    readonly moleUnitId: number;
    readonly riderUnitId: number | null;
    readonly landing: CoordV7 | null;
    readonly staysBehind: boolean;
    /** The destination chosen in the dock or on the board. */
    readonly chosen: boolean;
    /**
     * Themed naval branches, Sea Tunnels (`pulp_wars-5ti.20`): the route of
     * a tunnel under a strait (the Mole's tile to the destination, both
     * included; `seaTunnelRouteV7`), drawn under the ghosts while the
     * destination is focused or chosen. Absent for a tunnel under land.
     */
    readonly underWater?: readonly {
      readonly at: CoordV7;
      readonly water: boolean;
    }[];
  };
  /**
   * The Dwarf revision: where a Steam Cannon's shot knocks its target back
   * (or that the push is blocked), shown while the target is focused. The
   * naval branch interface: a Bow Ram's shove likewise.
   */
  readonly knockback?: { readonly to: CoordV7; readonly blocked: boolean };
  /**
   * The Candy revision: a target of an armed Sugar Rush. The UI sends
   * `SUGAR_RUSH` first, then the Move to `at` (family `SUGAR_RUSH`) or the
   * target's own `ATTACK`. `newReach` marks a tile only the Rush reaches
   * (the sparkle tint).
   */
  readonly sugarRush?: { readonly newReach: boolean };
  /**
   * Goblin explosions and Berserk (`pulp_wars-w49.36`): a Move of a Berserk
   * unit to a tile only Berserk reaches (the extra tile, or a tile past an
   * enemy zone of control), drawn with the Berserk hatch.
   */
  readonly berserkReach?: true;
  /**
   * The Vampire and Banshee rework, interface (`pulp_wars-iqhp`): a Bat
   * Escape landing of a Vampire (flying reach: a violet dotted outline and
   * a bat in its corner; the flight's arc over units is drawn from the
   * Vampire, at full weight for the focused tile).
   */
  readonly batEscape?: {
    readonly from: CoordV7;
    readonly over: readonly CoordV7[];
  };
  /**
   * The Vampire and Banshee rework, interface: a Move of an Ethereal
   * Banshee to a tile only Ethereal reaches (past an enemy zone of
   * control), drawn with the violet hatch and a ghost wisp, the way the
   * Berserk reach is.
   */
  readonly etherealReach?: true;
  /**
   * The Candy revision: the ghost of the unit a Re-bake tile would bake
   * back (its sprite at half strength; the label has its price and HP).
   */
  readonly rebake?: {
    readonly role: UnitRoleIdV7;
    readonly assetId: string;
    readonly artSubject: ArtSubjectV7;
    readonly ownerColor?: string;
  };
  /**
   * The Candy revision: where a melee attacker is bounced back to by a
   * Marshmallow or a Golem (or that the Bounce is blocked), shown while the
   * target is focused: an arrow from the attacker's tile.
   */
  readonly bounce?: {
    readonly from: CoordV7;
    readonly to: CoordV7 | null;
    readonly blocked: boolean;
  };
  /**
   * The Candy redesign (section 7.7): a Chocolate Bunny's Move that hops
   * over a tile: the take-off tile, the jumped tile and the landing. The
   * focused destination draws the arc over the jumped tile.
   */
  readonly hop?: {
    readonly from: CoordV7;
    readonly over: CoordV7;
    readonly to: CoordV7;
  };
  /** Revision 13: public splash entries of this attack (Undead matches only). */
  readonly splash?: readonly {
    readonly at: CoordV7;
    readonly damage: number;
    readonly dies: boolean;
    /** Revision 14: this Lich attack newly plagues the splashed unit. */
    readonly plagued?: boolean;
    /** Revision 17: a Bomb Chucker's bomb hits an own or allied unit. */
    readonly friendly?: boolean;
  }[];
  /**
   * `pulp_wars-befg`: a Whirligig's attack is a Whirl: the tile it whirls
   * on, and every other unit it hits (an own or allied one `friendly`),
   * with its board label ("−4", "−8 · Kills").
   */
  readonly whirl?: {
    readonly center: CoordV7;
    readonly hits: readonly {
      readonly at: CoordV7;
      readonly label: string;
      readonly dies: boolean;
      readonly friendly: boolean;
    }[];
  };
}

export interface BoardRenderPlanEntryV7 {
  readonly key: string;
  readonly layer: number;
  readonly at: CoordV7;
  readonly kind:
    | "FOG"
    | "TERRAIN"
    | "ROAD"
    | "ROAD_JOIN"
    | "RESOURCE"
    | "IMPROVEMENT"
    | "FIELD_DEFENSE"
    | "SITE"
    | "TREASURE"
    /** Map curiosities: the lair web, the Fountain, the Shrine, the Wreck. */
    | "CURIOSITY"
    | "CITY"
    | "UNIT"
    | "VALUE"
    | "TARGET"
    | "REACH"
    | "STATUS"
    | "LINK"
    | "TERRITORY_BOUNDARY"
    | "SELECTION"
    | "CURSOR"
    | "GRAVE"
    /** The Candy revision: the Crumbs of a tile. */
    | "CRUMBS"
    /** Dwarf crowd control (`pulp_wars-w49.34`): a standing Barricade. */
    | "BARRICADE"
    /**
     * The Cultists (bead `pulp_wars-mch9.19`): a ritual's chalk ring and
     * marked tile (on the ground), its countdown, and a Cowed city's
     * banner (over the pieces); see `cultMark`.
     */
    | "CULT_MARK"
    | "ABILITY_AREA"
    | "ABILITY_TARGET";
  /**
   * A key of the entry's kind of piece (tall or flat terrain, the plain
   * overlay geometry of a stand-in). Since bead pulp_wars-67q.15 no file is
   * looked up by it: the raster comes from `artSubject`.
   */
  readonly assetId?: string;
  /** The subject the entry's raster is resolved from. */
  readonly artSubject?: ArtSubjectV7;
  readonly roadNeighbors?: readonly CoordV7[];
  readonly roadJoins?: readonly (readonly [CoordV7, CoordV7])[];
  /**
   * Bead pulp_wars-2yc.47: the links between a land cell of the Road
   * network (a city center or a Road) and a Port or Shipyard beside it that
   * cross this cell: on the land cell's and the dock's ROAD entry, and on
   * the ROAD_JOIN entry of a cell whose corner a diagonal one passes. The
   * dirt of such a link stays on the land cell; a wooden gangway goes on
   * from the shore to the dock.
   */
  readonly roadDockLinks?: readonly DockLinkV7[];
  /** A pair Farm is cropped into one source half per authoritative cell. */
  readonly sourceCrop?: {
    readonly x: number;
    readonly y: number;
    readonly width: number;
    readonly height: number;
  };
  readonly farmPartner?: CoordV7;
  /**
   * TERRAIN only (bead pulp_wars-xdh.2): the ground of the faction that
   * owns the cell's territory, where it differs from the shared ground (the
   * Undead "gloam" Grass under Grass, Forest and the Mountain fringe). The
   * CHIBI art set resolves `artSubject` through territoryTerrainSubjectV7;
   * `artSubject` itself stays the terrain's, so every terrain rule (the
   * fringe, Roads under trees, Snow) reads it as before. Absent outside
   * such territory.
   */
  readonly territoryGround?: TerritoryGroundV7;
  /**
   * EXPERIMENT pulp_wars-2o7.4: the faction grass of the cell's territory.
   * On an IMPROVEMENT (bead pulp_wars-2yc.61): the territory ground its
   * faded copy is pulled toward (absent: the default Grass).
   */
  readonly factionGrass?: FactionGrassIdV7;
  /** Faction forests (pulp_wars-2yc.2): a Forest cell's own faction set. */
  readonly factionForest?: FactionForestIdV7;
  readonly label?: string;
  readonly ownerId?: number | null;
  readonly hp?: number;
  readonly maxHp?: number;
  readonly value?: number;
  readonly target?: MapCommandTargetV7;
  readonly population?: number;
  readonly ready?: boolean;
  readonly ownerColor?: string;
  readonly counterpartOwnerColor?: string;
  readonly ownerSeat?: number;
  readonly statusId?: string;
  readonly pulse?: boolean;
  readonly linkTo?: CoordV7;
  readonly attachmentSlot?: number;
  /** GRAVE only (the ninth unit, 7r55): a Wight will climb out of it. */
  readonly wightGrave?: boolean;
  readonly edge?: TileEdge;
  readonly targetEdges?: readonly TileEdge[];
  readonly boundaryStyle?: "OWNER" | "CITY";
  /**
   * RESOURCE only: the same cell's improvement art already shows this
   * resource (a Mine's ore cart over Ore, a Farm's wheat over Fertile
   * Ground), so the board skips it.
   */
  readonly coveredByImprovement?: boolean;
  /** CITY only: the owner's capital (marked by a crown in the CHIBI art set). */
  readonly capital?: boolean;
  /** CITY only: the city's name, drawn on a plate under it. */
  readonly cityName?: string;
  /**
   * UNIT only: an Undead-, Goblin- or Dinosaur-owned unit. It is drawn
   * with its faction badge unless the CHIBI art set shows its own faction
   * raster.
   */
  readonly faction?:
    | "UNDEAD"
    | "GOBLIN"
    | "DINOSAUR"
    | "MARTIAN"
    | "ICE_FOLK"
    | "DWARF"
    | "CANDY"
    | "CULT";
  /**
   * UNIT only, revision 14: the public Plague and Bitten statuses, drawn as
   * small markers in the piece's overlay frame (absent when there are none).
   */
  readonly afflictions?: readonly AfflictionIdV7[];
  /** ABILITY_AREA / ABILITY_TARGET: the previewed ability. */
  readonly abilityStyle?: AbilityPreviewStyleV7;
  /** ABILITY_TARGET: lethal previewed damage. */
  readonly lethal?: boolean;
  /**
   * ABILITY_TARGET only (bead pulp_wars-621; docs/ui/BOARD_TARGETING.md
   * section 2.1): an own unit that the selected unit's one-button area
   * support would heal or inspire. It is drawn as a broken Help ring: thin
   * while the healer is selected, at full weight with a soft fill while
   * the button is hovered or focused. It is never a map target: a click
   * selects the unit.
   */
  readonly areaSupport?: AreaSupportWeightV7;
  /**
   * UNIT only, revision 19: a visible Egg of any owner and its public
   * countdown (owner Start Turns until it hatches).
   */
  readonly egg?: { readonly turnsRemaining: number };
  /** UNIT only, revision 19: a grown Dinosaur unit, Big (1) or Alpha (2). */
  readonly growthStage?: 1 | 2;
  /**
   * UNIT only, the giants' signatures (`pulp_wars-w49.32`): a Gingerbread
   * Man, drawn as its Giant's sprite at GINGERBREAD_MAN_SPRITE_SCALE_V7.
   */
  readonly gingerbreadMan?: true;
  /**
   * UNIT only, the giants' signatures: the victim a visible Abomination
   * holds, shown as its belly badge.
   */
  readonly swallowed?: SwallowedBadgeV7;
  /**
   * UNIT only, the Martian revision: the Shield, flying and afloat
   * markers of a visible Martian unit, and the control visual of a
   * mind-controlled unit of any kind.
   */
  readonly martian?: MartianUnitMarkersV7;
  /**
   * TERRAIN only, the Ice Folk revision: the cell is Snow (the view's flag);
   * the overlay is drawn over its ground and under Roads, bodies and units.
   */
  readonly snow?: IceFolkSnowCellV7;
  /** TERRAIN only, the Ice Folk revision: the cell is in a known Blizzard. */
  readonly blizzard?: true;
  /**
   * TERRAIN only, the Candy redesign (section 7.2): a Donut Racer of the
   * active seat Glazed the cell this turn (a pink frosting streak).
   */
  readonly glazed?: true;
  /**
   * TERRAIN only, the Rift (bead pulp_wars-9s0.5): the piece of the crack
   * this cell shows. A piece without a raster is drawn in code over the
   * cell's ground.
   */
  readonly riftPiece?: RiftPieceV7;
  /**
   * UNIT only, the Ice Folk revision: the Frozen marker, the HP bar's
   * Shatter window and the Witch of a visible unit (any owner).
   */
  readonly iceFolk?: IceFolkUnitMarkersV7;
  /** UNIT only, the Ice Folk revision: the selected Witch's outline. */
  readonly blizzardRing?: true;
  /**
   * UNIT only, the Dwarf revision: the Dig In earthwork, the clockwork gear
   * and the Gyrocopter's flight of a visible Dwarf unit.
   */
  readonly dwarf?: DwarfUnitMarkersV7;
  /**
   * UNIT only, the Dwarf revision: this entry is a mound (`mound:<id>`), a
   * burrowed Mole or its rider, drawn where the unit would stand.
   */
  readonly dwarfMound?: DwarfMoundMarkerV7;
  /**
   * UNIT only, the Candy revision: the Rushed, Crashed, Splatted and Home
   * Sweet Home markers of a visible unit, and the Candy redesign's Stuck
   * and Toothache.
   */
  readonly candy?: CandyUnitMarkersV7;
  /**
   * UNIT only, Goblin explosions and Berserk (`pulp_wars-w49.36`): the unit
   * is Berserk this turn (+1 Move, ignores zones of control); it carries
   * the Berserk glyph in its status column.
   */
  readonly berserk?: true;
  /**
   * UNIT only, the Vampire and Banshee rework (`pulp_wars-iqhp`): a
   * Banshee's Wail terrified the unit this turn (it will not strike back);
   * it carries the Terror glyph in its status column.
   */
  readonly terror?: true;
  /**
   * UNIT only, the Ledger (`pulp_wars-v0uy`, 7r155): the Coins the unit's
   * death pays the Dwarf seat it owes a blood debt; it carries the Ledger's
   * coin in its status column.
   */
  readonly bloodDebt?: number;
  /**
   * UNIT only, the naval branch interface: a submerged Submarine and a
   * ship at or below its boarding line (any owner).
   */
  readonly naval?: NavalUnitMarkersV7;
  /** TERRAIN only, the frozen sea: the sea ice over this water cell. */
  readonly seaIce?: SeaIceCellV7;
  /**
   * IMPROVEMENT only, the frozen sea redesign (bead pulp_wars-5ti.27): the
   * building stands on ice, so it is drawn on a packed-snow pad.
   */
  readonly onIce?: true;
  /** CRUMBS only, the Candy revision: the role, the turns left, the bite. */
  readonly crumbs?: CandyCrumbsMarkerV7;
  /** BARRICADE only, Dwarf crowd control: its HP and whose it is. */
  readonly barricade?: DwarfBarricadeMarkerV7;
  /**
   * CURIOSITY only (bead pulp_wars-737.6; round 2, pulp_wars-737.16):
   * which tile overlay this is.
   */
  readonly curiosity?: CuriosityTileIdV7;
  /**
   * CURIOSITY only, round 3 (bead pulp_wars-737.20): a played-out Gold
   * Claim or a found Lost Expedition, drawn dimmed. A staked Claim carries
   * its owner's colour in `ownerColor` (its pennant).
   */
  readonly curiosityDimmed?: true;
  /**
   * UNIT only: a neutral unit (the Giant Spider, a camp guard, Bigfoot),
   * its breed and its provoked marker.
   */
  readonly monster?: MonsterUnitMarkerV7;
  /**
   * UNIT only, the Cultists (bead `pulp_wars-mch9.18`): the candle of a
   * Candlelit unit, a daemon's Control pips, and the marks of an Unbound
   * daemon and of the unit it goes for (any owner).
   */
  readonly cult?: CultUnitMarkersV7;
  /**
   * LINK only, the Cultists: a strand, an Anchor grip, or the jump of an
   * aimed Boo! (`label` is `CULT_LINK_LABEL_V7`).
   */
  readonly cultLink?: CultLinkV7;
  /** CULT_MARK only: which mark of a ritual or a Cowed city this is. */
  readonly cultMark?: CultMarkV7;
}

export interface BoardRenderPlanV7 {
  readonly version: 7;
  readonly entries: readonly BoardRenderPlanEntryV7[];
  readonly targets: readonly MapCommandTargetV7[];
  /**
   * Multi-cell terrain at the fog (bead pulp_wars-2yc.28,
   * terrain-at-fog-v7.ts): the unexplored cells the map's skeleton has as
   * Forest or Mountain. The board host adds them; the CHIBI art set packs
   * its forests and massifs over the explored cells and these, and draws
   * only the explored cells' share. Never an entry: nothing draws a ghost.
   */
  readonly ghosts?: readonly TerrainGhostV7[];
  /**
   * Previews drawn only while their tile is hovered or focused, on a tile
   * that is not a target of the board as it stands: the Cult redesign's
   * join badge on a pending Stargazer (bead pulp_wars-mch9.43), whose tap
   * joins at once, shows the star's new labels before it is tapped.
   */
  readonly focusPreviews?: readonly {
    readonly at: CoordV7;
    readonly cultFocus: CultFocusPreviewV7;
  }[];
}

const TILE_EDGES: readonly TileEdge[] = ["NORTH", "EAST", "SOUTH", "WEST"];

export interface BoardRenderPlanOptionsV7 {
  /**
   * Multi-cell terrain at the fog (beads pulp_wars-2yc.28 and 2yc.37,
   * terrain-at-fog-v7.ts): the skeleton of the view's map, or null. With
   * it a Rift cell shows its own third of the crack whichever of the three
   * cells are explored. Asked for once, and only for a view with a Rift.
   */
  readonly terrainSkeleton?: (view: PlayerViewV7) => TerrainSkeletonV7 | null;
}

export function buildBoardRenderPlanV7(
  view: PlayerViewV7,
  commands: readonly CommandV7[],
  interaction: BoardRenderInteractionV7,
  options: BoardRenderPlanOptionsV7 = {},
): BoardRenderPlanV7 {
  const entries: BoardRenderPlanEntryV7[] = [];
  const farmPresentation = farmPresentationV7(view);
  const roadKeys = new Set(
    view.board.tiles
      .filter((tile) => tile.explored && tile.road)
      .map((tile) => coordKey(tile.at)),
  );
  const exploredKeys = new Set(
    view.board.tiles
      .filter((tile) => tile.explored)
      .map((tile) => coordKey(tile.at)),
  );
  const cityKeys = new Set(
    view.cities
      .filter((city) => exploredKeys.has(coordKey(city.at)))
      .map((city) => coordKey(city.at)),
  );
  for (const cityKey of cityKeys) roadKeys.add(cityKey);
  // Bead pulp_wars-5ti.12: a Port or Shipyard joins the Road network as if
  // a Road lay on it, so it is linked to every city center or Road tile
  // beside it. Bead pulp_wars-2yc.47: that link is a dock link
  // (`roadDockLinks`), dirt on the land and a wooden gangway over the
  // water, and never a Road on the dock's cell. Two docks side by side get
  // no link.
  const portKeys = new Set(
    view.board.tiles
      .filter(
        (tile) =>
          tile.explored &&
          (tile.improvement === "PORT" || tile.improvement === "SHIPYARD"),
      )
      .map((tile) => coordKey(tile.at)),
  );
  for (const portKey of portKeys) roadKeys.add(portKey);
  // The Ice Folk revision: Snow and the Blizzard from the view's tile flags
  // (a match without an Ice Folk seat has neither).
  const iceFolkMatch = matchHasIceFolkSeatV7(view);
  const winter = iceFolkMatch ? iceFolkTerrainCellsV7(view) : null;
  // The Candy redesign (section 7.2): the Glaze of the active seat's turn.
  const glazed = new Set(view.glazedThisTurn.map(coordKey));
  // The frozen sea: the ice over each water cell, from the view's ice list.
  const seaIce = seaIceCellsV7(view);
  // The Rift (bead pulp_wars-9s0.5): the piece of the crack a cell shows.
  // An unexplored neighbour is read from the map's skeleton (pulp_wars-
  // 2yc.37): a Rift never changes, so the piece is the one the cell has
  // when all three cells are explored. Without a skeleton the neighbour is
  // unknown and the piece is guessed from the explored cells alone.
  let skeleton: TerrainSkeletonV7 | null | undefined;
  const riftAt = (at: CoordV7): boolean | null => {
    if (
      at.x < 0 ||
      at.y < 0 ||
      at.x >= view.board.width ||
      at.y >= view.board.height
    )
      return false;
    const index = at.y * view.board.width + at.x;
    const near = view.board.tiles[index];
    if (near?.explored === true) return near.terrain === "RIFT";
    if (skeleton === undefined) {
      const given = options.terrainSkeleton?.(view) ?? null;
      skeleton =
        given !== null &&
        given.width === view.board.width &&
        given.height === view.board.height
          ? given
          : null;
    }
    return skeleton === null ? null : skeleton.cells[index] === "RIFT";
  };
  // Faction building looks (epic pulp_wars-xdh): the faction that owns a
  // tile's territory decides the look of its improvement and its ground.
  const factionById = new Map(
    view.players.map((player) => [player.id, player.faction] as const),
  );
  const territoryFaction = (
    ownerId: (typeof view.players)[number]["id"] | null,
  ): FactionIdV7 | null =>
    ownerId === null ? null : (factionById.get(ownerId) ?? null);
  for (const tile of view.board.tiles) {
    if (!tile.explored) {
      entries.push({
        key: `fog:${tile.at.x},${tile.at.y}`,
        kind: "FOG",
        layer: 0,
        at: tile.at,
      });
      continue;
    }
    const riftPiece =
      tile.terrain === "RIFT" ? riftPieceV7(tile.at, riftAt) : undefined;
    const tileFaction = territoryFaction(tile.territoryOwnerId);
    // The Undead territory ground: under Grass, Forest trees, the Mountain
    // fringe and the Rift's crack (bead pulp_wars-2yc.102). Water keeps its
    // own art.
    const territoryGround = groundTerrainV7(tile.terrain)
      ? territoryGroundV7(tileFaction)
      : null;
    entries.push({
      key: `terrain:${tile.at.x},${tile.at.y}`,
      kind: "TERRAIN",
      layer: 1,
      at: tile.at,
      assetId:
        tile.terrain === "FOREST" && suppressesForestCanopyV7(tile.improvement)
          ? TERRAIN_ART_KEYS_V7.GRASS
          : terrainMapArtKeyV7(
              tile.terrain,
              variant(tile.at, tile.terrain === "FOREST" ? 4 : 3),
              tile.improvement === "MINE",
            ),
      artSubject:
        riftPiece !== undefined
          ? `TERRAIN:RIFT_${riftPiece}`
          : tile.terrain === "FOREST" &&
              suppressesForestCanopyV7(tile.improvement)
            ? "TERRAIN:GRASS"
            : tile.terrain === "MOUNTAIN" && tile.improvement === "MINE"
              ? "TERRAIN:MINED_MOUNTAIN"
              : `TERRAIN:${tile.terrain}`,
      ...(riftPiece === undefined ? {} : { riftPiece }),
      ...(territoryGround === null ? {} : { territoryGround }),
      ...factionGrassPlanMemberV7(tile.terrain, tileFaction),
      ...factionForestPlanMemberV7(tile.terrain, tileFaction),
      ownerId: tile.territoryOwnerId,
      ...ownerPresentation(view, tile.territoryOwnerId),
      ...(seaIce.has(coordKey(tile.at))
        ? { seaIce: seaIce.get(coordKey(tile.at)) as SeaIceCellV7 }
        : {}),
      ...(winter === null
        ? {}
        : {
            ...snowOf(winter.snow, tile.at),
            ...(winter.blizzard.has(coordKey(tile.at))
              ? { blizzard: true as const }
              : {}),
          }),
      ...(glazed.has(coordKey(tile.at)) ? { glazed: true as const } : {}),
    });
    const joins: (readonly [CoordV7, CoordV7])[] = [];
    const joinDocks: DockLinkV7[] = [];
    for (const dx of [-1, 1])
      for (const dy of [-1, 1]) {
        const horizontal = { x: tile.at.x + dx, y: tile.at.y };
        const vertical = { x: tile.at.x, y: tile.at.y + dy };
        if (
          !roadKeys.has(coordKey(horizontal)) ||
          !roadKeys.has(coordKey(vertical))
        )
          continue;
        const horizontalDock = portKeys.has(coordKey(horizontal));
        const verticalDock = portKeys.has(coordKey(vertical));
        if (horizontalDock && verticalDock) continue;
        if (horizontalDock)
          joinDocks.push({ land: vertical, dock: horizontal });
        else if (verticalDock)
          joinDocks.push({ land: horizontal, dock: vertical });
        else joins.push([horizontal, vertical]);
      }
    if (joins.length > 0 || joinDocks.length > 0)
      entries.push({
        key: `road-join:${tile.at.x},${tile.at.y}`,
        kind: "ROAD_JOIN",
        layer: tile.improvement === "MINE" ? 0.4 : 1.9,
        at: tile.at,
        roadJoins: joins,
        ...(joinDocks.length > 0 ? { roadDockLinks: joinDocks } : {}),
      });
    const portNode = portKeys.has(coordKey(tile.at));
    const cityNode = cityKeys.has(coordKey(tile.at)) || portNode;
    const linked =
      tile.road || cityNode ? roadNeighbors(tile.at, roadKeys) : [];
    // A dock has no Road on its cell: only dock links to the land beside it.
    const neighbors = portNode
      ? []
      : linked.filter((near) => !portKeys.has(coordKey(near)));
    const dockLinks: DockLinkV7[] = portNode
      ? linked
          .filter((near) => !portKeys.has(coordKey(near)))
          .map((near) => ({ land: near, dock: tile.at }))
      : linked
          .filter((near) => portKeys.has(coordKey(near)))
          .map((near) => ({ land: tile.at, dock: near }));
    if (
      (tile.road && !portNode) ||
      (cityNode && neighbors.length + dockLinks.length > 0)
    )
      entries.push({
        key: `road:${tile.at.x},${tile.at.y}`,
        kind: "ROAD",
        // Mine artwork includes its terrain, so it also covers its Road.
        layer: tile.improvement === "MINE" ? 0.5 : 2,
        at: tile.at,
        roadNeighbors: neighbors,
        ...(dockLinks.length > 0 ? { roadDockLinks: dockLinks } : {}),
      });
    if (tile.resource !== null && tile.resource !== "UNKNOWN_RESOURCE")
      entries.push({
        key: `resource:${tile.at.x},${tile.at.y}`,
        kind: "RESOURCE",
        layer: tile.improvement === "PORT" ? 4 : 3,
        at: tile.at,
        assetId: resourceMapArtKeyV7(tile.resource, tile.at),
        artSubject: `RESOURCE:${tile.resource}`,
        ...((tile.resource === "ORE" && tile.improvement === "MINE") ||
        (tile.resource === "FERTILE_GROUND" && tile.improvement === "FARM")
          ? { coveredByImprovement: true }
          : {}),
      });
    if (tile.improvement !== null && tile.improvement !== "MINE") {
      const farm =
        tile.improvement === "FARM"
          ? farmPresentation.get(coordKey(tile.at))
          : undefined;
      // Bead pulp_wars-2yc.61: the ground its faded copy is pulled toward.
      const fadeGround = factionGrassIdV7(tileFaction);
      entries.push({
        key: `improvement:${tile.at.x},${tile.at.y}`,
        kind: "IMPROVEMENT",
        layer: tile.improvement === "PORT" ? 3 : 4,
        at: tile.at,
        assetId: farm?.assetId ?? IMPROVEMENT_ART_KEYS_V7[tile.improvement],
        // The look of the faction that owns the territory (epic
        // pulp_wars-xdh): it changes when the city changes hands. A faction
        // subject without a raster falls back to the shared building. The
        // viewer's own Monument is its achievement's (pulp_wars-2yc.15), and
        // every Monument keeps its builder's faction look through a capture
        // (pulp_wars-eu3r.3).
        artSubject: tileImprovementSubjectV7(
          view,
          tile.at,
          tile.improvement,
          tileFaction,
        ),
        ownerId: tile.territoryOwnerId,
        ...ownerPresentation(view, tile.territoryOwnerId),
        ...(farm?.sourceCrop === undefined
          ? {}
          : { sourceCrop: farm.sourceCrop }),
        ...(farm?.partner === undefined ? {} : { farmPartner: farm.partner }),
        ...(fadeGround === null ? {} : { factionGrass: fadeGround }),
        // The frozen sea redesign (bead pulp_wars-5ti.27): a building on
        // ice stands on a packed-snow pad; a Fishing Hole is cut in its own
        // slab of ice, which is its pad.
        ...(seaIce.has(coordKey(tile.at)) && tile.improvement !== "FISHING_HOLE"
          ? { onIce: true as const }
          : {}),
        label:
          factionBuildingV7(tile.improvement, tileFaction)?.name ??
          title(tile.improvement),
      });
    }
    if (tile.site === "VILLAGE") {
      // A mission's named village (`pulp_wars-v642.5`) wears its name.
      const storyName = villageStoryNameV7(view, tile.at);
      entries.push({
        key: `site:${tile.at.x},${tile.at.y}`,
        kind: "SITE",
        layer: 4,
        at: tile.at,
        assetId: "building-village",
        artSubject: "SITE:VILLAGE",
        label: storyName === null ? "Village" : `Village ${storyName}`,
        ...(storyName === null ? {} : { cityName: storyName }),
      });
    }
    if (
      (tile.fortificationLevel ?? 0) > 0 ||
      (tile.fieldDefense && tile.fortificationLevel === null)
    )
      entries.push({
        key: `field-defense:${tile.at.x},${tile.at.y}`,
        kind: "FIELD_DEFENSE",
        layer: 8,
        at: tile.at,
        ...(tile.fortificationLevel === null
          ? {}
          : { value: tile.fortificationLevel }),
        label: "Field defense",
      });
  }
  // No water-boundary lines are planned (playtest round 3, pulp_wars-6gd.4):
  // coasts and the Shallow/Deep edge read from the terrain art alone.
  for (const city of view.cities)
    entries.push({
      key: `city:${city.id}`,
      kind: "CITY",
      layer: 4,
      at: city.at,
      ownerId: city.ownerId,
      ...ownerPresentation(view, city.ownerId),
      label: cityAccessibleNameV7(view, city),
      cityName: cityNameV7(view, city),
      ...(city.isCapital ? { capital: true } : {}),
      value: city.level,
      population: city.population,
      assetId: `building-city-${cityArtLevel(city.level)}`,
      // A city wears its owner faction's city set (bead pulp_wars-6gd.6);
      // without that raster the renderer falls back to the Human set.
      artSubject: cityArtSubjectV7({
        artLevel: cityArtLevel(city.level),
        faction: view.players.find((player) => player.id === city.ownerId)
          ?.faction,
      }),
    });
  for (const at of view.treasureChests)
    entries.push({
      key: `treasure:${at.x},${at.y}`,
      kind: "TREASURE",
      layer: 4,
      at,
      assetId: "building-treasure-chest",
      artSubject: "TREASURE",
      label: "Treasure",
    });
  // Map curiosities (bead pulp_wars-737.6): the lair web, the Fountain, the
  // Shrine and the Wreck, and a selected Spider's area and reach. A view
  // without a curiosity or a Monster adds nothing.
  addCuriosityEntriesV7(entries, view, interaction.selection);
  // Revision 13 Graves are a small corner marker (playtest round 3,
  // pulp_wars-6gd.4) drawn above every piece, so a unit standing on the
  // Grave never hides it. On a city tile the marker moves clear of the
  // CHIBI population column (attachment slot 1).
  const cityCells = new Set(view.cities.map((city) => coordKey(city.at)));
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the Grave a Wight will climb
  // out of is marked (a pale blue stone), so a player knows which Grave to
  // stand on.
  const wightGraveCells = new Set(
    view.ninthUnit.wightGraves.map((entry) => coordKey(entry.at)),
  );
  for (const at of view.graves) {
    const wightGrave = wightGraveCells.has(coordKey(at));
    entries.push({
      key: `grave:${at.x},${at.y}`,
      kind: "GRAVE",
      layer: 5.5,
      at,
      artSubject: "GRAVE",
      label: wightGrave ? WIGHT_GRAVE_LABEL_V7 : "Grave",
      attachmentSlot: cityCells.has(coordKey(at)) ? 1 : 0,
      ...(wightGrave ? { wightGrave: true } : {}),
    });
  }
  const plaguedIds = new Set(view.plagued.map((entry) => entry.unitId));
  const bittenIds = new Set(view.bitten.map((entry) => entry.unitId));
  const eggTurns = new Map(
    view.eggs.map((entry) => [entry.unitId, entry.turnsRemaining] as const),
  );
  const martianMatch = matchHasMartianV7(view);
  const dwarfMatch = matchHasDwarfSeatV7(view);
  // The Candy revision: the Crumbs of every tile (a match without a Candy
  // seat has none) and the Candy markers of each unit.
  const candyMatch = matchHasCandySeatV7(view);
  if (candyMatch) entries.push(...candyCrumbsEntriesV7(view));
  const ringWitch = iceFolkMatch
    ? selectedWitchV7(view, interaction.selectedUnitId)
    : undefined;
  // The Cultists (bead pulp_wars-mch9.18): the channel marks, by unit.
  // Bead pulp_wars-mch9.19: and those of rituals, hexes and tricks.
  const cultMarkers = cultTrickUnitMarkersV7(view, cultUnitMarkersV7(view));
  for (const unit of view.units) {
    // The Mind Control revision (section 9): the sprite, label, and faction
    // cue follow the unit's kind; the owner colour stays the controller's.
    const faction = presentedUnitFactionV7(view, unit);
    const factionUnit =
      faction === "UNDEAD" ||
      faction === "GOBLIN" ||
      faction === "DINOSAUR" ||
      faction === "MARTIAN" ||
      faction === "ICE_FOLK" ||
      faction === "DWARF" ||
      faction === "CANDY" ||
      faction === "CULT";
    // The Dwarf revision: Dig In, clockwork and the Gyrocopter's flight.
    const dwarf = dwarfMatch ? dwarfUnitMarkersV7(view, unit) : undefined;
    const debt = dwarfMatch ? shownBloodDebtV7(view, unit.id) : null;
    // The Ice Folk revision: the Frozen marker on units of any owner.
    const iceFolk = iceFolkMatch ? iceFolkUnitMarkersV7(view, unit) : undefined;
    // The Candy revision: Rushed, Crashed and Splatted on units of any owner.
    const candy = candyMatch ? candyUnitMarkersV7(view, unit) : undefined;
    // The naval branch interface: Submerged and Boardable, on any ship.
    const naval = navalUnitMarkersV7(view, unit);
    // The Martian revision: a machine afloat is drawn as itself (never as
    // the transport); the Mind Control revision: a controlled unit keeps its
    // own name and sprite and carries the control halo and brain chip.
    const machine = martianMatch && martianMachineV7(view, unit);
    const martian = martianMatch ? martianUnitMarkersV7(view, unit) : undefined;
    // Revision 19: an Egg is "{Unit} Egg".
    const factionLabel = factionUnit ? unitDisplayNameV7(view, unit) : null;
    // The ninth unit (`pulp_wars-w49.17`, 7r55): a Human unit is named by
    // its role ID, except the heavy line role, which is the Champion.
    const heavyOrRoleTitle =
      unit.role === "SWORDSMAN" ? CHAMPION_LABEL_V7 : title(unit.role);
    const afflictions: AfflictionIdV7[] = [];
    if (plaguedIds.has(unit.id)) afflictions.push("PLAGUE");
    if (bittenIds.has(unit.id)) afflictions.push("BITTEN");
    const egg = unit.form === "EGG";
    const growthStage = unitGrowthStageV7(view, unit);
    // Map curiosities: a neutral unit has no owner colour and its own name.
    // The Spider and Bigfoot have their own sprites (code-drawn discs
    // without them); a camp guard wears its faction's sprite (round 2, section
    // 34.2), with no faction badge, since it names no player.
    // The Cultists (section 6.4): an Unbound daemon is a neutral unit of
    // its own breed, with its Unbound look and name (`pulp_wars-mch9.6`).
    const monster = isMonsterUnitV7(unit);
    const breed = monster ? neutralBreedOfUnitV7(view, unit) : null;
    const cult = cultMarkers.get(unit.id);
    // The giants' signatures (`pulp_wars-w49.32`): a Gingerbread Man, and
    // the victim an Abomination holds (its belly badge).
    const gingerbreadMan =
      unit.variant === "GINGERBREAD_MAN" && unit.form === "LAND";
    const swallowed = swallowedBadgeOfV7(view, unit.id);
    // Bead pulp_wars-mch9.26: a frog on land wears the frog's sprite.
    const frogLook =
      cult?.frog !== undefined && !cult.frog.afloat ? cult.frog : null;
    entries.push({
      key: `unit:${unit.id}`,
      kind: "UNIT",
      layer: 5,
      at: unit.at,
      ownerId: unit.ownerId,
      ...ownerPresentation(view, unit.ownerId),
      hp: unit.hp,
      maxHp: unit.maxHp,
      // A plan key only (bead pulp_wars-67q.15): no file is looked up by it.
      assetId:
        breed === "GIANT_SPIDER"
          ? SPIDER_CODE_ART_ID_V7
          : breed === "BIGFOOT"
            ? BIGFOOT_CODE_ART_ID_V7
            : breed === "SEA_SERPENT"
              ? SERPENT_CODE_ART_ID_V7
              : egg
                ? EGG_CODE_ART_ID_V7
                : unit.form === "EMBARKED" && !machine
                  ? "unit-shared-embarked-transport"
                  : UNIT_ART_KEYS_V7[unit.role],
      // Undead and Goblin land units ask for their own art first
      // (UNIT:<FACTION>:<ROLE>); without it the renderer falls back to the
      // Human sprite plus the faction badge.
      artSubject:
        breed !== null
          ? neutralArtSubjectsV7(breed, unit.role).unit
          : // Bead pulp_wars-mch9.26: a frog is drawn as the frog, whatever
            // it was (its badge shows that); at sea its transport is kept.
            frogLook !== null
            ? frogLook.subject
            : // A submerged Submarine asks for its low-riding sprite (bead
              // pulp_wars-5ti.6); without one (the Classic look, a faction with
              // no Submarine art) it falls back to the whole Submarine.
              // The giants' signatures (`pulp_wars-w49.32`): a Gingerbread Man
              // is its Giant's sprite, drawn small.
              unitArtSubjectV7({
                ...unit,
                ...(gingerbreadMan ? { role: "JUGGERNAUT" as const } : {}),
                faction,
                machine,
                submerged: naval?.submerged === true,
              }),
      label:
        breed !== null
          ? neutralUnitLabelV7(breed)
          : frogLook !== null
            ? frogNameV7(frogLook.original)
            : unit.form === "EMBARKED" && machine
              ? `${factionLabel ?? heavyOrRoleTitle} afloat`
              : unit.form === "EMBARKED"
                ? `Embarked Transport · ${factionLabel ?? heavyOrRoleTitle} passenger`
                : (factionLabel ?? heavyOrRoleTitle),
      ready:
        unit.ownerId === view.viewer.id &&
        !unit.activation.handled &&
        commands.some(
          (command) => command.kind === "MOVE" && command.unitId === unit.id,
        ),
      ...(factionUnit ? { faction } : {}),
      ...(afflictions.length > 0 ? { afflictions } : {}),
      // Goblin explosions and Berserk (`pulp_wars-w49.36`): a Berserk unit
      // (any owner's, from the public list) carries its marker.
      ...(unitShowsBerserkV7(view, unit) ? { berserk: true as const } : {}),
      // The Vampire and Banshee rework: a terrified unit (any owner's, from
      // the public list) carries the Terror glyph.
      ...(unitShowsTerrorV7(view, unit) ? { terror: true as const } : {}),
      // The Ledger (`pulp_wars-v0uy`, 7r155): a debtor of any owner.
      ...(debt === null ? {} : { bloodDebt: debt.coins }),
      ...(egg ? { egg: { turnsRemaining: eggTurns.get(unit.id) ?? 1 } } : {}),
      ...(growthStage === 1 || growthStage === 2 ? { growthStage } : {}),
      ...(gingerbreadMan ? { gingerbreadMan: true as const } : {}),
      ...(swallowed === undefined ? {} : { swallowed }),
      ...(martian === undefined ? {} : { martian }),
      ...(iceFolk === undefined ? {} : { iceFolk }),
      ...(ringWitch?.id === unit.id ? { blizzardRing: true as const } : {}),
      ...(dwarf === undefined ? {} : { dwarf }),
      ...(candy === undefined ? {} : { candy }),
      ...(naval === undefined ? {} : { naval }),
      ...(cult === undefined ? {} : { cult }),
      ...(breed !== null
        ? {
            monster: {
              provoked: monsterProvokedV7(view, unit.id),
              ...(breed === "GIANT_SPIDER" ? {} : { breed }),
            },
          }
        : {}),
    });
  }
  // The Cultists (bead pulp_wars-mch9.18): every strand and grip the
  // viewer sees, and the chalk ring of each raised idol.
  addCultChannelEntriesV7(entries, view);
  // Bead pulp_wars-mch9.19: every ritual, Cowed city, Grab and taunt.
  addCultTrickEntriesV7(entries, view);
  // The Dwarf revision (section 5.3): every visible mound, where its unit
  // would stand, with its HP bar; a selected mound tile outlines its ring.
  if (dwarfMatch)
    entries.push(
      ...dwarfMoundEntriesV7(
        view,
        (ownerId) => ownerPresentation(view, ownerId),
        interaction.selection?.kind === "TILE"
          ? interaction.selection.at
          : null,
      ),
    );
  // Dwarf crowd control (`pulp_wars-w49.34`): every Barricade on an
  // explored tile, with its owner's colour and its HP.
  if (view.barricades.length > 0)
    entries.push(
      ...dwarfBarricadeEntriesV7(view, (ownerId) =>
        ownerPresentation(view, ownerId),
      ),
    );
  for (const value of view.improvementValues)
    entries.push({
      key: `value:${value.at.x},${value.at.y}`,
      kind: "VALUE",
      layer: 6,
      at: value.at,
      value: value.level,
      label: value.measure,
    });
  const attachmentSlots = new Map<string, number>();
  for (const attachment of tacticalAttachmentsV7(view)) {
    const coordKey = `${attachment.at.x},${attachment.at.y}`;
    const slot = attachmentSlots.get(coordKey) ?? 0;
    attachmentSlots.set(coordKey, slot + 1);
    entries.push({
      key: attachment.key,
      kind: "STATUS",
      layer: 6,
      at: attachment.at,
      statusId: attachment.symbolId,
      label: attachment.label,
      pulse: attachment.pulse,
      attachmentSlot: slot,
    });
  }
  for (const port of view.naval.ownedPorts) {
    const slot = attachmentSlots.get(coordKey(port.at)) ?? 0;
    attachmentSlots.set(coordKey(port.at), slot + 1);
    // Freezes ice docks (`pulp_wars-jjzz`, 7r141): a dock under ice is shut
    // (the blockaded symbol), though still active.
    const iced = view.ice.some(
      (entry) => entry.at.x === port.at.x && entry.at.y === port.at.y,
    );
    entries.push({
      key: `naval-port:${port.at.x},${port.at.y}`,
      kind: "STATUS",
      layer: 6,
      at: port.at,
      statusId:
        port.status === "ACTIVE" && !iced
          ? "ui-status-port-active"
          : "ui-status-port-blockaded",
      label: iced
        ? "Iced Port"
        : port.status === "ACTIVE"
          ? "Active Port"
          : "Blockaded Port",
      attachmentSlot: slot,
    });
  }
  for (const route of view.naval.seaRoutes)
    for (let index = 0; index + 1 < route.path.length; index += 1) {
      const from = route.path[index];
      const to = route.path[index + 1];
      if (from === undefined || to === undefined) continue;
      entries.push({
        key: `sea-route:${route.fromCityId}:${route.toCityId}:${index}`,
        kind: "LINK",
        layer: 6,
        at: from,
        linkTo: to,
        label: "SEA_ROUTE",
      });
    }
  const selectedUnitId =
    interaction.selection?.kind === "UNIT"
      ? interaction.selection.unitId
      : null;
  const selectedNaval =
    selectedUnitId !== null
      ? view.units.find(
          (unit) =>
            unit.id === selectedUnitId &&
            unit.ownerId === view.viewer.id &&
            unit.form === "NAVAL",
        )
      : undefined;
  if (selectedNaval !== undefined) {
    const recoveryKeys = new Set<string>();
    for (const port of view.naval.ownedPorts.filter(
      (candidate) => candidate.status === "ACTIVE",
    ))
      for (const tile of view.board.tiles)
        if (
          tile.explored &&
          tile.biome === null &&
          !(
            tile.territoryOwnerId !== null &&
            cooperativeAlliesV7(
              view.setup,
              view.humanPlayerId,
              tile.territoryOwnerId,
              view.viewer.id,
            )
          ) &&
          (tile.terrain !== "DEEP_WATER" ||
            view.viewer.researchedTechs.includes("NAVIGATION")) &&
          Math.max(
            Math.abs(tile.at.x - port.at.x),
            Math.abs(tile.at.y - port.at.y),
          ) <= 1 &&
          !recoveryKeys.has(coordKey(tile.at))
        ) {
          recoveryKeys.add(coordKey(tile.at));
          entries.push({
            key: `naval-recovery:${selectedNaval.id}:${tile.at.x},${tile.at.y}`,
            kind: "REACH",
            layer: 6,
            at: tile.at,
            label: view.naval.recoverableNavalUnitIds.includes(selectedNaval.id)
              ? "Recovery available"
              : "Port recovery radius",
          });
        }
  }
  addTerritoryBoundaries(entries, view, interaction.selection);
  if (selectedUnitId !== null) {
    // The Dwarf revision: while an ability is aimed, the selected unit's
    // other previews (an Engineer's Repair targets) step aside.
    // The Candy revision: likewise while a Candy ability is aimed.
    if (
      (interaction.dwarfPick === undefined ||
        interaction.dwarfPick === null ||
        interaction.dwarfPick.unitId !== selectedUnitId) &&
      (interaction.candyPick === undefined ||
        interaction.candyPick === null ||
        interaction.candyPick.unitId !== selectedUnitId) &&
      (interaction.giantPick === undefined ||
        interaction.giantPick === null ||
        interaction.giantPick.unitId !== selectedUnitId) &&
      // The Cultists: likewise while a Sacrifice or a Seize is aimed.
      (interaction.cultPick === undefined ||
        interaction.cultPick === null ||
        interaction.cultPick.unitId !== selectedUnitId)
    ) {
      addAbilityPreviews(
        entries,
        view,
        commands,
        selectedUnitId,
        interaction.areaSupportFocus?.unitId === selectedUnitId
          ? interaction.areaSupportFocus.kind
          : null,
      );
      // The Cultists: a lone Channel's daemon.
      addCultChannelPreviewsV7(entries, view, commands, selectedUnitId);
    }
    // The Martian revision: the Force Field of a selected Shield Projector
    // and the control link between a controlled unit and its Brain.
    if (martianMatch)
      addMartianSelectionEntriesV7(entries, view, selectedUnitId);
  }
  if (
    interaction.kaboomPreviewUnitId !== undefined &&
    interaction.kaboomPreviewUnitId !== null
  )
    addKaboomPreview(entries, view, commands, interaction.kaboomPreviewUnitId);
  // Revision 17: while a Kaboom! is previewed its blast is the only
  // preview of that unit, so its Move and Attack targets step aside.
  const {
    kaboomPreview,
    layEgg,
    martianPick,
    iceFolkPick,
    dwarfPick,
    candyPick,
    giantPick,
    freezePick,
    cultPick,
    curiosityPick,
  } = activeBoardPicksV7(commands, interaction);
  const targets = boardMapTargetsV7(view, commands, interaction);
  // Map curiosities round 3: the range of the Tower or Gun an aimed Zap or
  // shot reaches from.
  if (curiosityPick !== null)
    addCuriosityRangeEntriesV7(
      entries,
      view,
      view.units.find((unit) => unit.id === curiosityPick.unitId)?.at ?? null,
    );
  if (martianPick !== null)
    addMartianPickEntriesV7(entries, view, targets, martianPick);
  if (iceFolkPick !== null) addIceFolkPickEntriesV7(entries, view, iceFolkPick);
  if (dwarfPick !== null)
    addDwarfPickEntriesV7(entries, view, commands, dwarfPick);
  if (candyPick !== null) addCandyPickEntriesV7(entries, view, candyPick);
  if (giantPick !== null)
    addGiantPickEntriesV7(
      entries,
      view,
      commands,
      giantPick,
      targets,
      interaction.cursor ?? null,
    );
  if (
    freezePick === null &&
    iceFolkMatch &&
    selectedUnitId !== null &&
    !kaboomPreview &&
    layEgg === null &&
    martianPick === null &&
    iceFolkPick === null &&
    dwarfPick === null &&
    candyPick === null &&
    giantPick === null &&
    cultPick === null &&
    curiosityPick === null
  ) {
    // The Ice Witch's Cold Snap ring (`pulp_wars-s55m.1`): quiet while she
    // is selected, prominent while her Cold Snap button is hovered or
    // focused.
    const weight: FreezeRingWeightV7 =
      interaction.freezeRingFocusUnitId === selectedUnitId
        ? "PROMINENT"
        : "QUIET";
    addFreezeRingEntriesV7(entries, view, commands, selectedUnitId, weight);
  }
  if (
    selectedUnitId !== null &&
    !kaboomPreview &&
    layEgg === null &&
    martianPick === null &&
    iceFolkPick === null &&
    dwarfPick === null &&
    candyPick === null &&
    giantPick === null &&
    freezePick === null &&
    cultPick === null &&
    curiosityPick === null
  ) {
    // A Submarine the selected unit cannot attack from where it stands.
    addSubmergedReasonEntriesV7(entries, view, commands, selectedUnitId);
    // The Cult redesign (bead pulp_wars-mch9.43): the units an Awestruck
    // unit may not attack while it stands beside a hostile idol.
    addAwestruckReasonEntriesV7(entries, view, commands, selectedUnitId);
  }
  // The Cultists: the grey reasons of an aimed Sacrifice or Seize.
  if (cultPick !== null) {
    if (isCultOfferingPickV7(cultPick))
      addCultPickEntriesV7(entries, view, targets, cultPick);
    // Bead pulp_wars-mch9.19: a rite's chanters and its chosen mark, the
    // grey reasons of a Ribbit and a Proclaim.
    else if (isCultTrickPickV7(cultPick))
      addCultTrickPickEntriesV7(entries, view, targets, cultPick);
    // Bead pulp_wars-mch9.18: a Channel's reach, a Summon's helper, a
    // Boo!'s jumps.
    else addCultChannelPickEntriesV7(entries, view, cultPick);
  }
  for (const target of targets) {
    if (target.family === "LAY_EGG")
      entries.push({
        key: `ability-area:NEST:${coordKey(target.at)}`,
        kind: "ABILITY_AREA",
        layer: 7,
        at: target.at,
        abilityStyle: "NEST",
        targetEdges: [],
      });
  }
  // Bead pulp_wars-2yc.88: every target's mark is inside its own tile, so a
  // target owns no tile edge (the old shared outlines merged into a grid).
  for (const target of targets)
    entries.push({
      key: `target:${target.family}:${target.at.x},${target.at.y}`,
      kind: "TARGET",
      layer: 7,
      at: target.at,
      target,
    });
  const selectedAt = selectionCoord(view, interaction.selection);
  // Bead pulp_wars-2yc.77: a selected unexplored tile draws no box, nor
  // the map cursor while it rests on that tile (a tap puts it there); the
  // board host plays the fog puff instead (fog-puff-v7.ts). The cursor
  // shows again on the fog once the keyboard moves it off the tile.
  const fogSelected = selectsFogV7(view, interaction.selection);
  if (selectedAt !== null && !fogSelected)
    entries.push({
      key: `selection:${selectedAt.x},${selectedAt.y}`,
      kind: "SELECTION",
      layer: 8,
      at: selectedAt,
    });
  if (
    interaction.cursor !== undefined &&
    interaction.cursor !== null &&
    !(
      fogSelected &&
      selectedAt !== null &&
      interaction.cursor.x === selectedAt.x &&
      interaction.cursor.y === selectedAt.y
    )
  )
    entries.push({
      key: `cursor:${interaction.cursor.x},${interaction.cursor.y}`,
      kind: "CURSOR",
      layer: 9,
      at: interaction.cursor,
    });
  entries.sort(compareBoardPlanEntriesV7);
  // The Cult redesign (bead pulp_wars-mch9.43): with a cultist selected and
  // nothing aimed, each Stargazer it may join carries the join badge; its
  // tile shows the star's new labels while hovered or focused.
  const focusPreviews =
    selectedUnitId !== null &&
    cultPick === null &&
    commands.some(
      (command) =>
        command.kind === "JOIN_CHANT" && command.unitId === selectedUnitId,
    )
      ? cultTrickPickTargetsV7(view, commands, {
          kind: "JOIN_CHANT",
          unitId: selectedUnitId as UnitId,
        }).flatMap((target) =>
          target.cultFocus === undefined
            ? []
            : [{ at: target.at, cultFocus: target.cultFocus }],
        )
      : [];
  return {
    version: 7,
    entries,
    targets,
    ...(focusPreviews.length === 0 ? {} : { focusPreviews }),
  };
}

/**
 * The picks of an interaction that apply to its selected unit (an ability
 * aimed by another unit is ignored), and whether a Kaboom! preview hides
 * the unit's targets. Shared by the plan and `boardMapTargetsV7`.
 */
function activeBoardPicksV7(
  commands: readonly CommandV7[],
  interaction: BoardRenderInteractionV7,
) {
  const kaboomPreview =
    interaction.kaboomPreviewUnitId !== undefined &&
    interaction.kaboomPreviewUnitId !== null &&
    interaction.kaboomPreviewUnitId === interaction.selectedUnitId &&
    commands.some(
      (command) =>
        command.kind === "KABOOM" &&
        command.unitId === interaction.kaboomPreviewUnitId,
    );
  // Revision 19: while a nest tile is picked, the legal nest tiles of that
  // city and role are the only targets.
  const layEgg = interaction.layEgg ?? null;
  // The Martian revision: while an ability is aimed, its targets are the
  // only targets of the selected unit.
  const martianPick =
    interaction.martianPick !== undefined &&
    interaction.martianPick !== null &&
    interaction.martianPick.unitId === interaction.selectedUnitId
      ? interaction.martianPick
      : null;
  // The Ice Folk revision: likewise while a Bolas or Cold Snap is aimed.
  const iceFolkPick =
    interaction.iceFolkPick !== undefined &&
    interaction.iceFolkPick !== null &&
    interaction.iceFolkPick.unitId === interaction.selectedUnitId
      ? interaction.iceFolkPick
      : null;
  // The Dwarf revision: likewise while a Tunnel, Bomb Run or Assemble is
  // aimed.
  const dwarfPick =
    interaction.dwarfPick !== undefined &&
    interaction.dwarfPick !== null &&
    interaction.dwarfPick.unitId === interaction.selectedUnitId
      ? interaction.dwarfPick
      : null;
  // The Candy revision: likewise while a Sugar Rush is armed or a Re-bake
  // or Sugar Toss is aimed.
  const candyPick =
    interaction.candyPick !== undefined &&
    interaction.candyPick !== null &&
    interaction.candyPick.unitId === interaction.selectedUnitId
      ? interaction.candyPick
      : null;
  // The giants' signatures: likewise while a signature is aimed.
  const giantPick =
    interaction.giantPick !== undefined &&
    interaction.giantPick !== null &&
    interaction.giantPick.unitId === interaction.selectedUnitId
      ? interaction.giantPick
      : null;

  // The frozen sea: likewise while a line role's Freeze is aimed.
  const freezePick =
    interaction.freezePick !== undefined &&
    interaction.freezePick !== null &&
    interaction.freezePick.unitId === interaction.selectedUnitId
      ? interaction.freezePick
      : null;
  // The Cultists: likewise while a Sacrifice or a Seize is aimed.
  const cultPick =
    interaction.cultPick !== undefined &&
    interaction.cultPick !== null &&
    interaction.cultPick.unitId === interaction.selectedUnitId
      ? interaction.cultPick
      : null;
  // Map curiosities round 3: likewise while a Zap or a Moon Gun shot is
  // aimed.
  const curiosityPick =
    interaction.curiosityPick !== undefined &&
    interaction.curiosityPick !== null &&
    interaction.curiosityPick.unitId === interaction.selectedUnitId
      ? interaction.curiosityPick
      : null;
  return {
    kaboomPreview,
    layEgg,
    martianPick,
    iceFolkPick,
    dwarfPick,
    candyPick,
    giantPick,
    freezePick,
    cultPick,
    curiosityPick,
  };
}

/**
 * The map targets of an interaction: an aimed ability's targets, or with
 * nothing aimed the selected unit's unarmed targets (its Moves, Attacks,
 * landings and the own units it may hatch, toss sugar to or top up). The
 * board plan's `targets`; the tile actions (bead pulp_wars-2yc.60) read
 * the targets an ability would have by passing its pick.
 */
export function boardMapTargetsV7(
  view: PlayerViewV7,
  commands: readonly CommandV7[],
  interaction: BoardRenderInteractionV7,
): MapCommandTargetV7[] {
  const {
    kaboomPreview,
    layEgg,
    martianPick,
    iceFolkPick,
    dwarfPick,
    candyPick,
    giantPick,
    freezePick,
    cultPick,
    curiosityPick,
  } = activeBoardPicksV7(commands, interaction);
  const selectedUnitId =
    interaction.selection?.kind === "UNIT"
      ? interaction.selection.unitId
      : null;
  /** The Candy revision: the art of a role the viewer would bake back. */
  const candyGhost = (
    role: UnitRoleIdV7,
  ): NonNullable<MapCommandTargetV7["rebake"]> => ({
    role,
    assetId: UNIT_ART_KEYS_V7[role],
    artSubject: unitArtSubjectV7({
      role,
      form: "LAND",
      faction: "CANDY",
      machine: false,
    }),
    ...ownerPresentation(view, view.viewer.id),
  });
  const unarmedToss = commands.find(
    (command): command is Extract<CommandV7, { kind: "SUGAR_TOSS" }> =>
      command.kind === "SUGAR_TOSS" && command.unitId === selectedUnitId,
  );
  // The Candy redesign: likewise a selected Confectioner's Top-Up targets.
  const unarmedTopUp = commands.find(
    (command): command is Extract<CommandV7, { kind: "TOP_UP" }> =>
      command.kind === "TOP_UP" && command.unitId === selectedUnitId,
  );
  return kaboomPreview
    ? []
    : layEgg !== null
      ? layEggTargets(view, commands, layEgg)
      : martianPick !== null
        ? martianPickTargetsV7(view, commands, martianPick)
        : iceFolkPick !== null
          ? iceFolkPickTargetsV7(view, commands, iceFolkPick)
          : dwarfPick !== null
            ? dwarfPickTargetsV7(view, commands, dwarfPick)
            : curiosityPick !== null
              ? curiosityPickTargetsV7(view, commands, curiosityPick)
              : cultPick !== null
                ? isCultOfferingPickV7(cultPick)
                  ? cultPickTargetsV7(view, commands, cultPick)
                  : isCultTrickPickV7(cultPick)
                    ? cultTrickPickTargetsV7(view, commands, cultPick)
                    : cultChannelPickTargetsV7(view, commands, cultPick)
                : freezePick !== null
                  ? crackIcePickTargetsV7(view, commands, freezePick)
                  : giantPick !== null
                    ? giantPickTargetsV7(
                        view,
                        commands,
                        giantPick,
                        interaction.cursor ?? null,
                      )
                    : candyPick !== null
                      ? candyPickTargetsV7(
                          view,
                          commands,
                          candyPick,
                          // An armed Rush shows the unit's attacks with the bonus.
                          candyPick.kind === "SUGAR_RUSH"
                            ? commandMapTargets(
                                view,
                                commands.filter(
                                  (command) => command.kind === "ATTACK",
                                ),
                                candyPick.unitId,
                                { assumeSugarRush: true },
                              )
                            : [],
                          candyGhost,
                        )
                      : dedupeMapTargets([
                          ...mapTargets(
                            view,
                            commands,
                            interaction.selectedUnitId,
                          ),
                          // Bead pulp_wars-9im: a selected Gunner shows the units
                          // it may heal beside its Moves and Attacks, unarmed: an
                          // own unit is never a Move or an Attack target.
                          ...(unarmedToss === undefined
                            ? []
                            : candyPickTargetsV7(
                                view,
                                commands,
                                {
                                  kind: "SUGAR_TOSS",
                                  unitId: unarmedToss.unitId,
                                },
                                [],
                                candyGhost,
                              )),
                          ...(unarmedTopUp === undefined
                            ? []
                            : candyPickTargetsV7(
                                view,
                                commands,
                                {
                                  kind: "TOP_UP",
                                  unitId: unarmedTopUp.unitId,
                                },
                                [],
                                candyGhost,
                              )),
                        ]);
}

/** The Ice Folk revision: the `snow` member of a terrain entry, if any. */
function snowOf(
  snow: ReadonlyMap<string, IceFolkSnowCellV7>,
  at: CoordV7,
): { readonly snow?: IceFolkSnowCellV7 } {
  const cell = snow.get(coordKey(at));
  return cell === undefined ? {} : { snow: cell };
}

/** Presentation-only replacement of a same-cell Forest canopy with its ground. */
export function suppressesForestCanopyV7(
  improvement: ImprovementIdV7 | null,
): boolean {
  return (
    improvement === "LUMBER_CAMP" ||
    improvement === "WINDMILL" ||
    improvement === "SAWMILL" ||
    improvement === "FORGE"
  );
}

const POPULATION_PIP_COLORS_V7 = {
  filled: "#b8f4d0",
  empty: "#132c2b",
  deficit: "#ff6b68",
  outline: "#f8f2df",
} as const;

type PopulationPipStateV7 = keyof Pick<
  typeof POPULATION_PIP_COLORS_V7,
  "filled" | "empty" | "deficit"
>;

/**
 * CHIBI overlay frame, in world units (128 = one cell, centre at 0,0). A
 * standard chibi unit fills the middle 56 of 80 CSS px, bottom-aligned, so
 * its overlays sit in the free side strips around it: seat badge in the
 * bottom-left corner, a vertical HP bar in the left strip above it,
 * population pips stacked up the right strip, and the capital crown in the
 * top-right corner.
 */
export const CHIBI_OVERLAY_FRAME_V7 = {
  seatBadge: { left: -63, top: 44, size: 18 },
  hpBar: { left: -63, top: -36, width: 9, height: 76 },
  populationColumn: { left: 46, bottom: 62 },
  crown: { left: 42, right: 62, bottom: -44 },
  /** Field Defense badge: the top-left corner, just above the HP bar strip. */
  fieldDefense: { left: -63, top: -64, size: 28 },
} as const;

/**
 * CHIBI road: a beige cobblestone path (the ORIGINAL settlement stone) with
 * the chibi pieces' near-black outline, about 1 px each side at zoom 1.
 */
export const CHIBI_ROAD_STROKES_V7 = [
  ["#2a2426", 12],
  ["#d8c08c", 8],
] as const satisfies readonly (readonly [string, number])[];

/**
 * CHIBI Field Defense: a chunky palisade badge (four sharpened pale birch
 * stakes on a light steel crossbar, thick near-black outline, the ORIGINAL
 * materials) in the cell's top-left corner; a city fortification level is
 * written over it. Drawn on a 28-unit grid scaled to the badge size.
 */
export function drawChibiFieldDefenseV7(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  zoom: number,
  level: number,
  highContrast: boolean,
  /** Building saturation in percent (pulp_wars-x6c); 100 is unchanged. */
  saturation = 100,
): void {
  const { fieldDefense } = CHIBI_OVERLAY_FRAME_V7;
  const unit = (fieldDefense.size / 28) * zoom;
  const left = x + fieldDefense.left * zoom;
  const top = y + fieldDefense.top * zoom;
  const px = (value: number): number => left + value * unit;
  const py = (value: number): number => top + value * unit;
  const ink = "#2a2426";
  const birch = desaturateHexColourV7(
    highContrast ? "#ffffff" : "#f1dc8f",
    saturation,
  );
  const birchShade = desaturateHexColourV7(
    highContrast ? "#c8c8c8" : "#c9ad62",
    saturation,
  );
  const steel = desaturateHexColourV7(
    highContrast ? "#ffffff" : "#b9c3cf",
    saturation,
  );
  context.save();
  context.strokeStyle = ink;
  context.lineWidth = 2 * unit;
  context.lineJoin = "miter";
  for (const stake of [2, 8, 14, 20]) {
    context.beginPath();
    context.moveTo(px(stake), py(26));
    context.lineTo(px(stake), py(8));
    context.lineTo(px(stake + 3), py(2));
    context.lineTo(px(stake + 6), py(8));
    context.lineTo(px(stake + 6), py(26));
    context.closePath();
    context.fillStyle = birch;
    context.fill();
    context.fillStyle = birchShade;
    context.fillRect(px(stake + 4), py(9), 2 * unit, 17 * unit);
    context.stroke();
  }
  context.fillStyle = steel;
  context.fillRect(px(0), py(15), 28 * unit, 5 * unit);
  context.strokeRect(px(0), py(15), 28 * unit, 5 * unit);
  if (level > 0) {
    context.font = `800 ${16 * unit}px ${BOARD_LABEL_FONT_FAMILY_V7}`;
    context.textAlign = "center";
    context.lineWidth = 3.5 * unit;
    context.fillStyle = "#ffffff";
    context.strokeText(String(level), px(14), py(21));
    context.fillText(String(level), px(14), py(21));
  }
  context.restore();
}

/**
 * CHIBI capital cue: a gold crown in the cell's top-right corner, drawn with
 * the seat badge's outline. It sits outside a standard unit's 56 px width,
 * so a garrisoned unit never hides it. Sizes are world units (128 = cell).
 */
export function drawCapitalCrownV7(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  zoom: number,
): void {
  const { crown } = CHIBI_OVERLAY_FRAME_V7;
  const left = x + crown.left * zoom;
  const right = x + crown.right * zoom;
  const bottom = y + crown.bottom * zoom;
  const mid = (left + right) / 2;
  context.save();
  context.beginPath();
  context.moveTo(left, bottom);
  context.lineTo(left, bottom - 13 * zoom);
  context.lineTo(left + 5 * zoom, bottom - 7 * zoom);
  context.lineTo(mid, bottom - 16 * zoom);
  context.lineTo(right - 5 * zoom, bottom - 7 * zoom);
  context.lineTo(right, bottom - 13 * zoom);
  context.lineTo(right, bottom);
  context.closePath();
  context.fillStyle = "#f4c542";
  context.strokeStyle = "#171722";
  context.lineWidth = 2 * zoom;
  context.lineJoin = "miter";
  context.fill();
  context.stroke();
  context.fillStyle = "#171722";
  context.fillRect(left, bottom - 4 * zoom, right - left, 1.5 * zoom);
  context.restore();
}

function drawPopulationPipV7(
  context: CanvasRenderingContext2D,
  left: number,
  top: number,
  size: number,
  state: PopulationPipStateV7,
  zoom: number,
): void {
  context.fillStyle = POPULATION_PIP_COLORS_V7[state];
  context.strokeStyle = POPULATION_PIP_COLORS_V7.outline;
  context.lineWidth = Math.max(1, zoom);
  context.fillRect(left, top, size, size);
  context.strokeRect(left, top, size, size);
}

/** Which saturation slider (bead pulp_wars-x6c) an entry's art follows. */
export type BoardSaturationGroupV7 = "BUILDING" | "CITY";

/**
 * Buildings are improvement art, the Mine drawn as part of its Mined
 * Mountain, and the Field Defense badge. Cities are city sprites and
 * neutral Village sprites. Everything else (units, other terrain,
 * resources, roads, overlays, markers) follows no slider.
 */
export function boardSaturationGroupV7(
  entry: BoardRenderPlanEntryV7,
): BoardSaturationGroupV7 | null {
  if (entry.kind === "CITY") return "CITY";
  if (entry.kind === "SITE")
    return entry.artSubject === "SITE:VILLAGE" ? "CITY" : null;
  if (entry.kind === "IMPROVEMENT" || entry.kind === "FIELD_DEFENSE")
    return "BUILDING";
  if (entry.kind === "TERRAIN")
    return entry.artSubject === "TERRAIN:MINED_MOUNTAIN" ? "BUILDING" : null;
  return null;
}

/**
 * Bead pulp_wars-2yc.61 (building-fade-v7.ts): the entries drawn faded to
 * the background are tile improvements other than the Monument. Cities,
 * villages, units, Monuments, the Mine on its mountain and the Field
 * Defense badge keep their full strength.
 */
export function boardBuildingFadeAppliesV7(
  entry: BoardRenderPlanEntryV7,
): boolean {
  return (
    entry.kind === "IMPROVEMENT" &&
    entry.assetId !== IMPROVEMENT_ART_KEYS_V7.MONUMENT
  );
}

/** Revision 19: one unit sprite's cue transform for a frame. */
export interface UnitPulseV7 {
  readonly unitId: number;
  /** Sprite scale about the feet (1 = unchanged). */
  readonly scale: number;
  /** Sideways shift in CSS px (an Egg's wobble). */
  readonly offsetXCssPx?: number;
}

export function drawBoardV7(input: {
  readonly context: CanvasRenderingContext2D;
  readonly viewport: Size;
  readonly devicePixelRatio: number;
  readonly camera: CameraState;
  readonly plan: BoardRenderPlanV7;
  /**
   * Bead pulp_wars-2yc.114: the plan `plan` was made from when only its
   * units and selection box moved (a walking unit, a held or hidden one).
   * The terrain the board packs once per plan (forests, ranges, grass,
   * shore, fog) is read from it, so a frame of a walk reuses that work
   * instead of packing the whole board again. Its terrain must be
   * `plan`'s; without it `plan` is used.
   */
  readonly terrainPlan?: BoardRenderPlanV7;
  /**
   * Bead pulp_wars-hkgx: the units lunging this frame and their home
   * tiles. The resource, Treasure or curiosity of a home tile is drawn
   * with the unit's resting sprite cut out of it (on `lungeLayer`, a
   * reused canvas), so the lunge never uncovers it; a curiosity's corner
   * badge stays.
   */
  readonly lungeHomes?: readonly LungeHomeV7[];
  readonly lungeLayer?: () => CanvasRenderingContext2D | null;
  readonly glowCache?: BoardGlowCacheV7;
  readonly readinessElapsedMs?: number;
  readonly reducedMotion?: boolean;
  readonly highContrast?: boolean;
  readonly selectionJump?: {
    readonly unitId: number;
    readonly elapsedMs: number;
    readonly speed: "NORMAL" | "FAST";
  } | null;
  readonly clear?: boolean;
  readonly sceneAlpha?: number;
  readonly impact?: {
    readonly at: CoordV7;
    readonly shakeCssPx: number;
    readonly flashAlpha: number;
  } | null;
  readonly statusPulse?: {
    readonly at: CoordV7;
    readonly progress: number;
    readonly statusId: string;
  } | null;
  /**
   * Revision 19 cues (growth pulse, Egg bounce and wobble, hatchling
   * growing in): unit sprites scaled about their feet and shifted sideways
   * for this frame. Overlays do not move.
   */
  readonly unitPulses?: readonly UnitPulseV7[];
  /**
   * The art of the board. A subject it cannot resolve (none registered, or
   * its load failed) is drawn in code (missing-art-v7.ts), and so is every
   * subject when it is omitted.
   */
  readonly chibiArt?: ChibiBoardArtV7;
  /**
   * Revision 13: the cell whose attack target shows its splash area (the
   * keyboard cursor or pointer hover). A lone splash target always shows.
   */
  readonly previewFocus?: CoordV7 | null;
  /**
   * Revision 14 hook: a registered raster for a Plague or Bitten marker. A
   * subject without one (null) keeps the code-drawn marker.
   */
  readonly afflictionArt?: (
    subject: AfflictionSubjectV7,
  ) => CanvasImageSource | null;
  /**
   * The part of the viewport (CSS px) not covered by the HUD and the dock,
   * as the start-camera framing measures it. Preview labels are clamped
   * inside it; omitted, they are clamped inside the whole viewport.
   */
  readonly labelSafeArea?: LabelSafeAreaV7 | null;
  /**
   * Developer experiment (bead pulp_wars-x6c): building and city sprites
   * are drawn from cached desaturated copies. Omitted, or at 100 percent,
   * no copy is requested and the frame is drawn exactly as before.
   */
  readonly saturation?: {
    readonly levels: BoardSaturationV7;
    readonly cache: SpriteSaturationCacheV7;
  };
  /**
   * Bead pulp_wars-2yc.61 (building-fade-v7.ts): tile improvements are
   * drawn from the saturation cache's faded copy at this strength. Omitted
   * or null, or without `saturation` (whose cache holds the copies), they
   * are drawn as before.
   */
  readonly buildingFade?: BuildingFadeV7 | null;
  /**
   * The visual direction of the CHIBI art set (beads pulp_wars-3tq.1 to .6;
   * the game passes the live direction by default). Omitted, the frame is
   * the classic look, drawn exactly as before the direction existed.
   */
  readonly direction?: BoardDirectionRuntimeV7;
  /**
   * The Ice Folk revision (bead pulp_wars-7g3.6): the cached Snow tiles,
   * snow caps, rime and casings. Omitted, Snow is a plain wash and the
   * Frozen marker is a code-drawn stand-in.
   */
  readonly iceFolkArt?: IceFolkBoardArtV7;
  /** The Blizzard flakes' clock in ms (0, the default, for reduced motion). */
  readonly blizzardTimeMs?: number;
  /** A unit being shattered, `elapsedMs` into the Shatter timeline. */
  readonly iceFolkShatter?: {
    readonly unitId: number;
    readonly elapsedMs: number;
  } | null;
  /**
   * The Dwarf revision (bead pulp_wars-78i.6): the cached Dig In earthwork
   * rasters. Omitted, the earthwork is a plain code-drawn stand-in.
   */
  readonly dwarfArt?: DwarfBoardArtV7;
  /**
   * Composed CHIBI forests (bead pulp_wars-maw.3,
   * docs/art/COMPOSED_FORESTS.md): the multi-tile piece set. Omitted, or
   * while it loads, every Forest cell draws its single clump as before.
   */
  readonly forestArt?: { resolve(): ChibiForestArtV7 | null };
  /**
   * Composed CHIBI mountain ranges (bead pulp_wars-e9f,
   * docs/art/COMPOSED_TERRAIN.md): the multi-tile range pieces, drawn with
   * the machinery of the composed forests. Omitted, or while it loads,
   * every Mountain cell draws its single mountain as before.
   */
  readonly mountainArt?: { resolve(): ChibiMassifArtV7 | null };
  /** EXPERIMENT pulp_wars-2o7.4 (faction-grass-v7.ts); the live look only. */
  readonly factionGrassArt?: { resolve(): FactionGrassArtV7 | null };
  /**
   * The jungle look of the Dinosaur territory (pulp_wars-i5xw,
   * jungle-look-v7.ts): here the undergrowth of its open Grass, in the live
   * look with faction grass on. Its canopy comes through `forestArt`.
   */
  readonly jungleArt?: { resolve(): JungleArtV7 | null };
  /** A TRY (pulp_wars-2yc.8): cities and villages on a ground shadow. */
  readonly settlementShadow?: boolean;
  /** The review's "before" (pulp_wars-2yc.12): one shape for every raster. */
  readonly settlementShadowPlain?: boolean;
  /** The shoreline (pulp_wars-2yc.5, coast-sand-v7.ts); the live look only. */
  readonly coastArt?: CoastSandArtV7;
  /**
   * The atmosphere (pulp_wars-2yc.17, docs/art/ATMOSPHERE.md), each in the
   * live look only and each omitted with its switch off: the soft edge
   * between shallow and deep water (water-blend-v7.ts), the cloud fog of
   * war (fog-of-war-v7.ts) and the night sky behind the board
   * (starfield-v7.ts).
   */
  readonly waterBlendArt?: WaterBlendArtV7;
  readonly fogArt?: FogArtV7;
  readonly starfield?: boolean;
  /** The fog's drift and the stars' twinkle clock in ms (0: still). */
  readonly atmosphereTimeMs?: number;
  /**
   * The territory ripple (pulp_wars-2yc.28, terrain-ripple-v7.ts): the
   * cells in the air this frame. The ground of each, and what is built
   * or grows on it, is drawn stretched upward from the cell's foot.
   */
  readonly tileHops?: readonly TileHopV7[];
  /**
   * The victory wave (bead pulp_wars-556y, victory-wave-v7.ts): the rings
   * on water the wave is passing (over the ground, under trees and pieces)
   * and a Human win's sparkles (over everything). Omitted or null: none.
   */
  readonly victoryWave?: VictoryWaveFrameV7 | null;
  /**
   * The Mind Control revision: the control halo's pulse clock in ms (0, the
   * default, and reduced motion draw it static in the faction colour).
   */
  readonly controlPulseTimeMs?: number;
  /**
   * Bead pulp_wars-2yc.81: the clock of the HP chunks' pulse in ms (the
   * chunk an aimed attack would take off each HP bar). Reduced motion
   * draws them steady.
   */
  readonly hpLossPulseTimeMs?: number;
  /**
   * The Candy revision (bead pulp_wars-jdb.6): the faded copy of a Crashed
   * unit's sprite (the host's sprite saturation cache). Omitted, a Crashed
   * unit's sprite is drawn a little fainter instead.
   */
  readonly candyDroop?: (image: CanvasImageSource) => CanvasImageSource;
  /**
   * The feedback animations (bead pulp_wars-2yc.29, feedback-host-v7.ts):
   * a city's and a unit's hop, a city's meter while its population is on
   * its way, the "yet to move" cue (ring and chevron; a spent unit is
   * drawn as any unit) and the Promotion marker. Omitted, the frame is drawn exactly
   * as before the bead.
   */
  readonly feedback?: BoardFeedbackFrameV7 | null;
}): void {
  const { context, viewport, devicePixelRatio } = input;
  const saturationOf = (entry: BoardRenderPlanEntryV7): number => {
    if (input.saturation === undefined) return 100;
    const group = boardSaturationGroupV7(entry);
    return group === null
      ? 100
      : clampSaturationPercentV7(
          group === "CITY"
            ? input.saturation.levels.city
            : input.saturation.levels.building,
        );
  };
  const atSaturation = <Image extends CanvasImageSource | null | undefined>(
    entry: BoardRenderPlanEntryV7,
    image: Image,
  ): Image | CanvasImageSource => {
    if (image === null || image === undefined) return image;
    const percent = saturationOf(entry);
    const strength = boardBuildingFadeAppliesV7(entry)
      ? (input.buildingFade ?? null)
      : null;
    const fade =
      strength === null
        ? null
        : { strength, ground: buildingFadeGroundV7(entry.factionGrass) };
    return (percent === 100 && fade === null) || input.saturation === undefined
      ? image
      : input.saturation.cache.resolve(image, percent, fade);
  };
  const chibiArt: ChibiBoardArtV7 =
    input.direction?.art ?? input.chibiArt ?? NO_BOARD_ART_V7;
  const direction = input.direction?.spec;
  // Cells land on whole device pixels.
  const camera = snapCameraToDevicePixels(input.camera, devicePixelRatio);
  const resolveChibiEntry = (
    entry: BoardRenderPlanEntryV7,
  ): ChibiEntryResolutionV7 | null =>
    entry.artSubject === undefined
      ? null
      : resolveChibiWithFallbackV7(chibiArt, {
          // Terrain inside a faction's territory draws that faction's
          // ground (the Undead gloam Grass, bead pulp_wars-xdh.2); without
          // its raster it falls back to the shared tile.
          subject:
            entry.kind === "TERRAIN"
              ? territoryTerrainSubjectV7(
                  entry.artSubject,
                  entry.territoryGround,
                )
              : entry.artSubject,
          at: entry.at,
          ownerColor: entry.ownerColor,
          deviceScale: chibiMasterScale(camera) * devicePixelRatio,
        });
  const resolveChibi = (
    entry: BoardRenderPlanEntryV7,
  ): ChibiResolutionV7 | null => resolveChibiEntry(entry)?.resolution ?? null;
  const sceneAlpha = input.sceneAlpha ?? 1;
  /**
   * Bead pulp_wars-78i.9: the ghosts of the focused Tunnel destination (or
   * of the chosen one): the Mole on it and the seated Hammerer on its
   * landing, each drawn from its unit's own art at half strength, or the
   * label "Hammerer stays behind" when no tile next to it is free.
   */
  const drawTunnelGhosts = (
    placer: PreviewLabelPlacerV7,
    defer: (draw: () => void) => void,
  ): void => {
    const focus = input.previewFocus ?? null;
    const destinations = input.plan.targets.filter(
      (target) => target.tunnel !== undefined,
    );
    const shown =
      (focus === null
        ? undefined
        : destinations.find((target) => same(target.at, focus))) ??
      destinations.find((target) => target.tunnel?.chosen === true);
    const tunnel = shown?.tunnel;
    if (shown === undefined || tunnel === undefined) return;
    if (tunnel.underWater !== undefined)
      drawSeaTunnelRouteV7(
        context,
        tunnel.underWater.map((step) => ({
          x: camera.offsetX + step.at.x * TILE_WIDTH * camera.zoom,
          y: camera.offsetY + step.at.y * TILE_HEIGHT * camera.zoom,
          water: step.water,
        })),
        camera.zoom,
        input.highContrast ?? false,
        sceneAlpha,
      );
    const ghost = (unitId: number, at: CoordV7): void => {
      const source = input.plan.entries.find(
        (entry) => entry.kind === "UNIT" && entry.key === `unit:${unitId}`,
      );
      if (source === undefined || source.assetId === undefined) return;
      const x = camera.offsetX + at.x * TILE_WIDTH * camera.zoom;
      const y = camera.offsetY + at.y * TILE_HEIGHT * camera.zoom;
      const chibi = resolveChibiEntry({ ...source, at })?.resolution ?? null;
      // A ghost whose sprite is loading or has no raster is not drawn.
      const ready = chibi?.kind === "READY" ? chibi : null;
      if (ready === null) return;
      const rect = chibiDestinationRect(
        { x, y },
        camera,
        ready.asset,
        devicePixelRatio,
      );
      context.save();
      context.globalAlpha = TUNNEL_GHOST_ALPHA_V7 * sceneAlpha;
      context.imageSmoothingEnabled = ready.smoothing;
      context.drawImage(ready.image, rect.x, rect.y, rect.width, rect.height);
      context.restore();
    };
    ghost(tunnel.moleUnitId, shown.at);
    if (tunnel.riderUnitId !== null && tunnel.landing !== null)
      ghost(tunnel.riderUnitId, tunnel.landing);
    if (tunnel.staysBehind) {
      const x = camera.offsetX + shown.at.x * TILE_WIDTH * camera.zoom;
      const y = camera.offsetY + shown.at.y * TILE_HEIGHT * camera.zoom;
      defer(() => {
        drawPreviewTextStackV7(
          context,
          x,
          y,
          camera.zoom,
          [
            [
              {
                text: STAYS_BEHIND_V7,
                fill: "#4d3500f2",
                color: "#ffe9a8",
                lineBox: 1.6,
                baseline: 1.2,
              },
            ],
          ],
          placer,
        );
      });
    }
  };
  const focusedCult = focusedCultPreviewV7(
    input.plan,
    input.previewFocus ?? null,
  );
  /**
   * The Cultists (bead pulp_wars-mch9.19): what the focused (or only)
   * target of an aimed trick also shows: a Switcheroo's two units, each
   * drawn faintly on the other's tile, with the arrows between them, and
   * the unit a Tentacle would slap at once; a join's star with its new
   * labels (bead pulp_wars-mch9.43).
   */
  const drawCultFocus = (
    placer: PreviewLabelPlacerV7,
    defer: (draw: () => void) => void,
  ): void => {
    const preview = focusedCult;
    if (preview === undefined) return;
    const centre = (at: CoordV7) => ({
      x: camera.offsetX + at.x * TILE_WIDTH * camera.zoom,
      y: camera.offsetY + at.y * TILE_HEIGHT * camera.zoom,
    });
    if (preview.swap !== undefined) {
      context.save();
      context.globalAlpha = sceneAlpha;
      drawCultSwapArrowsV7(
        context,
        centre(preview.swap.from),
        centre(preview.swap.to),
        camera.zoom,
        { highContrast: input.highContrast ?? false },
      );
      context.restore();
    }
    for (const ghost of preview.ghosts ?? []) {
      const source = input.plan.entries.find(
        (entry) =>
          entry.kind === "UNIT" && entry.key === `unit:${ghost.unitId}`,
      );
      if (source === undefined || source.assetId === undefined) continue;
      const chibi =
        resolveChibiEntry({ ...source, at: ghost.at })?.resolution ?? null;
      // A ghost whose sprite is loading or has no raster is not drawn.
      const ready = chibi?.kind === "READY" ? chibi : null;
      if (ready === null) continue;
      const rect = chibiDestinationRect(
        centre(ghost.at),
        camera,
        ready.asset,
        devicePixelRatio,
      );
      // Up and to the right of the unit that stands there now, so the
      // ghost reads as a second figure and not as a smear over the first.
      const shift = CULT_SWAP_GHOST_SHIFT_V7 * camera.zoom;
      context.save();
      context.globalAlpha = CULT_SWAP_GHOST_ALPHA_V7 * sceneAlpha;
      context.imageSmoothingEnabled = ready.smoothing;
      context.drawImage(
        ready.image,
        rect.x + shift,
        rect.y - shift,
        rect.width,
        rect.height,
      );
      context.restore();
    }
    for (const mark of preview.marks ?? []) {
      const { x, y } = centre(mark.at);
      drawAbilityTargetV7(
        context,
        x,
        y,
        camera.zoom,
        mark.friendly ? "BLAST_FRIENDLY" : "BLAST",
        mark.label,
        mark.lethal === true,
        placer,
        defer,
      );
    }
  };
  /**
   * The Candy revision (section 15.1): the ghost of the unit each offered
   * Re-bake tile would bake back, drawn from that role's own art.
   */
  const drawRebakeGhosts = (): void => {
    for (const target of input.plan.targets) {
      const ghost = target.rebake;
      if (ghost === undefined) continue;
      const x = camera.offsetX + target.at.x * TILE_WIDTH * camera.zoom;
      const y = camera.offsetY + target.at.y * TILE_HEIGHT * camera.zoom;
      const source: BoardRenderPlanEntryV7 = {
        key: `rebake-ghost:${target.at.x},${target.at.y}`,
        kind: "UNIT",
        layer: 5,
        at: target.at,
        assetId: ghost.assetId,
        artSubject: ghost.artSubject,
        ...(ghost.ownerColor === undefined
          ? {}
          : { ownerColor: ghost.ownerColor }),
      };
      const chibi = resolveChibiEntry(source)?.resolution ?? null;
      // A ghost whose sprite is loading or has no raster is not drawn.
      const ready = chibi?.kind === "READY" ? chibi : null;
      if (ready === null) continue;
      const rect = chibiDestinationRect(
        { x, y },
        camera,
        ready.asset,
        devicePixelRatio,
      );
      context.save();
      context.globalAlpha = TUNNEL_GHOST_ALPHA_V7 * sceneAlpha;
      context.imageSmoothingEnabled = ready.smoothing;
      context.drawImage(ready.image, rect.x, rect.y, rect.width, rect.height);
      context.restore();
    }
  };
  const atmosphereTime =
    input.reducedMotion === true ? 0 : (input.atmosphereTimeMs ?? 0);
  context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  if (input.clear !== false) {
    context.clearRect(0, 0, viewport.width, viewport.height);
    if (input.starfield === true && direction !== undefined)
      // The night sky (pulp_wars-2yc.17), in the live look only.
      drawStarfieldV7(context, {
        viewport,
        camera,
        devicePixelRatio,
        timeMs: atmosphereTime,
      });
    else {
      context.fillStyle = "#173632";
      context.fillRect(0, 0, viewport.width, viewport.height);
    }
  }
  context.save();
  context.globalAlpha = sceneAlpha;
  // CHIBI piece overlays (seat badge, HP bar, capital crown, population
  // pips) sit in the cell's edge strips. Large and giant units reach those
  // strips from their own cell (a garrisoned city's pips) and from the row
  // below (a giant's upward overflow), so the overlays are drawn after every
  // piece, in plan order, and no sprite can hide them.
  const deferredChibiOverlays: (() => void)[] = [];
  // Grave corner markers are drawn last in both art sets, over every piece
  // and its overlays.
  const deferredGraveMarkers: (() => void)[] = [];
  // City name plates are drawn after every piece and marker, each from its
  // city's draw position this frame.
  const deferredCityNames: (() => void)[] = [];
  // Bead pulp_wars-2yc.29: Promotion markers and ready chevrons, drawn
  // last so a city's name plate never covers one.
  const deferredFeedbackMarks: (() => void)[] = [];
  // Bead pulp_wars-2yc.71: every unit's HP bar (and the Shatter window,
  // Shield bar and clockwork gear on it), drawn after every piece's status
  // marks and the Cult's channel marks, so no status art covers it.
  const deferredHpBars: (() => void)[] = [];
  // Bead pulp_wars-2yc.81 (UI review V9): the chunk an aimed attack would
  // take off each HP bar, pulsing (steady under reduced motion).
  const hpLossChunks = hpLossChunksV7(
    input.plan.targets,
    input.previewFocus ?? null,
  );
  const hpLossAlpha = hpLossPulseAlphaV7(
    input.hpLossPulseTimeMs ?? 0,
    input.reducedMotion ?? false,
  );
  // A Barricade's HP goes over the target marks (bead pulp_wars-eu3r.9).
  const deferredBarricadeHp: (() => void)[] = [];
  // Bead pulp_wars-hkgx: each unit lunging this frame (and drawn), by key,
  // with its home tile.
  const lungeUnits = new Map<
    string,
    { readonly entry: BoardRenderPlanEntryV7; readonly home: CoordV7 }
  >();
  if (input.lungeHomes !== undefined && input.lungeHomes.length > 0) {
    const homes = new Map(
      input.lungeHomes.map((lunge) => [lunge.unitKey, lunge.home] as const),
    );
    for (const entry of input.plan.entries) {
      const home = entry.kind === "UNIT" ? homes.get(entry.key) : undefined;
      if (home !== undefined) lungeUnits.set(entry.key, { entry, home });
    }
  }
  // The cells a unit stands on (for a curiosity's corner badge); a lunging
  // unit still stands on its home tile.
  let occupied: ReadonlySet<string> | null = null;
  const occupiedCells = (): ReadonlySet<string> => {
    occupied ??= new Set([
      ...input.plan.entries
        .filter((item) => item.kind === "UNIT")
        .map((item) => `${item.at.x},${item.at.y}`),
      ...[...lungeUnits.values()].map(({ home }) => `${home.x},${home.y}`),
    ]);
    return occupied;
  };
  // Every road casing is drawn before any road fill, so a corner join
  // and its cell's road read as one path instead of crossing outlines.
  // A Road (or a corner join) on tall terrain passes under the tree or rock
  // body: those cells draw their ground tile in the ground pass and the
  // body's owning cell in TALL_BODY, after every Road and before any piece,
  // so neighbouring pieces keep overlapping the cell as before.
  const passes = [
    "FOG",
    "GROUND",
    "ROAD_CASING",
    "ROAD",
    "TALL_BODY",
    "FOREGROUND",
  ] as const;
  const roadCells = new Set(
    input.plan.entries
      .filter((entry) => entry.kind === "ROAD" || entry.kind === "ROAD_JOIN")
      .map((entry) => coordKey(entry.at)),
  );
  // The Ice Folk revision: a tall terrain body on a Snow cell is drawn after
  // its ground and Snow overlay, like a body over a Road, so the Snow lies
  // on the ground under the trees and peaks and their snow caps go on top.
  const splitCells = new Set(roadCells);
  for (const entry of input.plan.entries)
    if (entry.kind === "TERRAIN" && entry.snow !== undefined)
      splitCells.add(coordKey(entry.at));
  // Composed forests (pulp_wars-maw.3): every explored Forest cell with a
  // canopy draws its ground now and its trees after the Roads, so pieces
  // and seam clumps can cross cell borders over finished ground.
  const forestArt = input.forestArt?.resolve() ?? null;
  // Faction forests (pulp_wars-2yc.2): with their art object each
  // faction's Forest is packed as a forest of its own, in the live look.
  // Multi-cell terrain at the fog (pulp_wars-2yc.28): the cover is packed
  // over the plan's entries and its ghosts, and drawn only where no fog is.
  const terrainPlan = input.terrainPlan ?? input.plan;
  const composition = compositionEntriesV7(terrainPlan);
  const ghosted = composition !== terrainPlan.entries;
  const fogAt = fogAtOfV7(terrainPlan.entries);
  const forestCells =
    forestArt === null
      ? null
      : (factionForestCellsOfV7(
          composition,
          forestArt,
          direction !== undefined,
        ) ?? forestCellsOf(terrainPlan, forestArt));
  if (forestCells !== null)
    for (const key of forestCells.keys()) splitCells.add(key);
  // Composed mountain ranges (pulp_wars-e9f), the same way.
  const mountainArt = input.mountainArt?.resolve() ?? null;
  const mountainCells =
    mountainArt === null ? null : massifCellsOf(terrainPlan, mountainArt);
  if (mountainCells !== null)
    for (const key of mountainCells.keys()) splitCells.add(key);
  const iceFolkArt = input.iceFolkArt;
  // EXPERIMENT pulp_wars-2o7.4: faction grass, in the live look only.
  const factionGrassArt =
    direction === undefined ? null : (input.factionGrassArt?.resolve() ?? null);
  const factionGrassCells =
    factionGrassArt === null
      ? null
      : factionGrassCellsOfV7(terrainPlan.entries);
  // Mountain feet (pulp_wars-ng3a): the ground each Mountain cell's
  // foothills are toned to (a faction's ground only where it is drawn).
  // Only explored cells are in the plan; a fog cell's share of a piece is
  // never painted, so its default is never seen.
  const mountainGroundAt: MassifGroundAtV7 | null =
    mountainCells === null
      ? null
      : massifGroundsOf(input.plan.entries, factionGrassArt !== null);
  // The jungle undergrowth (pulp_wars-i5xw), on the Dinosaur ground.
  const jungleArt =
    factionGrassArt === null ? null : (input.jungleArt?.resolve() ?? null);
  const jungleUndergrowth =
    jungleArt === null
      ? null
      : jungleUndergrowthCellsV7(jungleArt, input.plan.entries);
  // The shoreline (pulp_wars-2yc.5), in the live look only.
  const coastArt = direction === undefined ? null : (input.coastArt ?? null);
  const coastCells =
    coastArt === null ? null : coastCellsOfV7(terrainPlan.entries);
  // The atmosphere (pulp_wars-2yc.17), in the live look only: the soft
  // edge between the two waters, and the cloud fog of war.
  const waterBlendArt =
    direction === undefined ? null : (input.waterBlendArt ?? null);
  const waterBlendCells =
    waterBlendArt === null ? null : waterBlendCellsOfV7(terrainPlan.entries);
  const fogArt = direction === undefined ? null : (input.fogArt ?? null);
  const fogCells = fogArt === null ? null : fogCellsOfV7(terrainPlan.entries);
  const fogFrame = {
    camera,
    devicePixelRatio,
    sceneAlpha,
    viewport,
    timeMs: atmosphereTime,
  };
  if (fogArt !== null && fogCells !== null)
    drawFogV7(context, fogFrame, fogArt, fogCells);
  // Composed forests on Snow: caps go on cell by cell, so a piece that
  // spans a Snow border is capped only over its Snow cells.
  const forestSnowCells = new Set<string>();
  if (forestCells !== null || mountainCells !== null)
    for (const entry of input.plan.entries)
      if (entry.kind === "TERRAIN" && entry.snow !== undefined)
        forestSnowCells.add(coordKey(entry.at));
  const forestSnow: ChibiForestSnowV7 | null =
    forestSnowCells.size === 0
      ? null
      : {
          // The tundra forest carries its own snow (pulp_wars-2yc.38).
          caps: (image) =>
            forestArt?.snowLaden?.(image) === true
              ? null
              : (iceFolkArt?.caps(image, "SNOW") ?? null),
          snowAt: (x, y) => forestSnowCells.has(`${x},${y}`),
        };
  const blizzardTime =
    input.reducedMotion === true ? 0 : (input.blizzardTimeMs ?? 0);
  /**
   * The Snow overlay and the Blizzard of a terrain cell (ground pass).
   * `parts`: everything, or the ground (Snow, sea ice) and the Blizzard
   * apart, so the Rift's crack goes between them (bead pulp_wars-2yc.102).
   */
  const drawWinterGround = (
    entry: BoardRenderPlanEntryV7,
    x: number,
    y: number,
    parts: "ALL" | "GROUND" | "BLIZZARD" = "ALL",
  ): void => {
    const ground = parts !== "BLIZZARD";
    const blizzard = parts !== "GROUND" && entry.blizzard === true;
    if (
      !blizzard &&
      (!ground || (entry.snow === undefined && entry.seaIce === undefined))
    )
      return;
    const cell = chibiTerrainPartRect(
      { x, y },
      camera,
      SNOW_OVERLAY_ASSET_V7,
      devicePixelRatio,
      "CELL",
    );
    if (ground && entry.snow !== undefined)
      drawSnowCellV7(
        context,
        iceFolkArt,
        cell,
        entry.snow,
        sceneAlpha,
        entry.at,
      );
    if (ground && entry.seaIce !== undefined) {
      // The frozen sea: the cut ice sheet of the water's depth over it (a
      // code-drawn floe while the sheet loads or is missing), then cracks.
      const sheet = chibiArt.resolve({
        subject: seaIceArtSubjectV7(
          entry.seaIce.depth === "SHALLOW" ? "SHALLOW_WATER" : "DEEP_WATER",
        ),
        at: entry.at,
        deviceScale: 1,
      });
      const tile =
        sheet?.kind === "READY" && sheet.density === 1
          ? (iceFolkArt?.seaIce(
              sheet.image,
              entry.seaIce.openWater,
              entry.seaIce.variant,
              false,
            ) ?? null)
          : null;
      drawSeaIceCellV7(context, cell, entry.at, entry.seaIce, tile, {
        sceneAlpha,
        zoom: camera.zoom,
        smoothing: !isWholeScale(chibiMasterScale(camera) * devicePixelRatio),
        highContrast: input.highContrast ?? false,
      });
    }
    if (blizzard)
      drawBlizzardCellV7(context, entry.at, cell, blizzardTime, sceneAlpha);
  };
  // Bead pulp_wars-2yc.29: the city on each cell, so a unit standing on a
  // city hops with it.
  const cityIdByCell = new Map<string, number>();
  if (input.feedback !== undefined && input.feedback !== null)
    for (const entry of input.plan.entries)
      if (entry.kind === "CITY")
        cityIdByCell.set(coordKey(entry.at), Number(entry.key.slice(5)));
  // Settlement centres (cities and villages): a unit standing on one
  // draws smaller in the cell's front-right, so the settlement stays
  // readable. A unit mid-move (fractional cell) never matches.
  const settlementCells = new Set(
    input.plan.entries
      .filter(
        (entry) =>
          entry.kind === "CITY" ||
          (entry.kind === "SITE" && entry.artSubject === "SITE:VILLAGE"),
      )
      .map((entry) => coordKey(entry.at)),
  );
  // Bead pulp_wars-hkgx: the resting sprite of each lunging unit, by home
  // tile: where and how it is drawn standing there (garrisoned, grown,
  // flying), from the art it has on that tile.
  const lungeCovers = new Map<string, LungeCoverV7>();
  for (const { entry, home } of lungeUnits.values()) {
    // A unit back on its tile covers it as it stands: drawn plainly.
    if (same(entry.at, home)) continue;
    const resting = { ...entry, at: home };
    const chibi = resolveChibi(resting);
    if (chibi?.kind !== "READY") continue;
    const centre = {
      x: camera.offsetX + home.x * TILE_WIDTH * camera.zoom,
      y: camera.offsetY + home.y * TILE_HEIGHT * camera.zoom,
    };
    const base = settlementCells.has(coordKey(home))
      ? chibiGarrisonDestinationRect(
          centre,
          camera,
          chibi.asset,
          devicePixelRatio,
        )
      : chibiDestinationRect(centre, camera, chibi.asset, devicePixelRatio);
    const growth =
      growthSpriteScaleV7(entry.growthStage, chibi.asset.width) *
      (entry.gingerbreadMan === true ? GINGERBREAD_MAN_SPRITE_SCALE_V7 : 1);
    const flying =
      entry.martian?.flyer === true ||
      entry.dwarf?.flyer === true ||
      entry.iceFolk?.flyer === true;
    lungeCovers.set(coordKey(home), {
      image: chibi.image,
      rect: {
        x: base.x - (base.width * (growth - 1)) / 2,
        y:
          base.y -
          base.height * (growth - 1) -
          (flying ? FLYER_LIFT_MASTER_PX_V7 * chibiMasterScale(camera) : 0),
        width: base.width * growth,
        height: base.height * growth,
      },
    });
  }
  /**
   * Draws a piece's image; a resource, Treasure or curiosity on a lunging
   * unit's home tile has the unit's resting sprite cut out of it.
   */
  const drawCoveredPiece = (
    entry: BoardRenderPlanEntryV7,
    image: CanvasImageSource,
    rect: LungeCoverV7["rect"],
  ): void => {
    const cover = LUNGE_COVERED_KINDS_V7.has(entry.kind)
      ? lungeCovers.get(coordKey(entry.at))
      : undefined;
    if (
      cover !== undefined &&
      drawUnderLungeCoverV7(
        context,
        input.lungeLayer?.() ?? null,
        image,
        rect,
        cover,
      )
    )
      return;
    context.drawImage(image, rect.x, rect.y, rect.width, rect.height);
  };
  // CHIBI Mountain ground fringe (pulp_wars-6gd.7): terrain subjects by
  // cell, so a Mountain knows which of its edges border other land.
  const terrainSubjects = new Map<string, ArtSubjectV7>();
  if (chibiArt.resolveFringedGround !== undefined)
    for (const entry of input.plan.entries)
      if (entry.kind === "TERRAIN" && entry.artSubject !== undefined)
        terrainSubjects.set(coordKey(entry.at), entry.artSubject);
  const terrainSubjectAt = (at: {
    readonly x: number;
    readonly y: number;
  }): ArtSubjectV7 | undefined => terrainSubjects.get(coordKey(at));
  // The explored tall-terrain cells beside the fog whose trees or rock were
  // drawn over the cloud's edge: the edge is drawn again over them, under
  // every unit and building (pulp_wars-2yc.28).
  const fogEdgeAgain: BoardRenderPlanEntryV7[] = [];
  // The territory ripple (pulp_wars-2yc.28): the lift of the cells in the
  // air, and whether the entry being drawn is lifted.
  const tileLifts =
    input.tileHops === undefined || input.tileHops.length === 0
      ? null
      : tileHopLiftsV7(input.tileHops, camera, devicePixelRatio);
  // The victory wave (pulp_wars-556y): a crouching or landing cell is
  // drawn a little wider about its centre.
  const tileWidens =
    input.tileHops === undefined || input.tileHops.length === 0
      ? null
      : tileHopWidensV7(input.tileHops, camera, devicePixelRatio);
  const victoryWave = input.victoryWave ?? null;
  let lifted = false;
  const terrainFrame = { camera, devicePixelRatio, sceneAlpha, fogAt };
  // The Candy redesign (section 7.2): the Glaze streak of each Glazed cell,
  // over its ground and its Road, under trees, rocks and pieces.
  const glazedCells = input.plan.entries.filter(
    (entry) => entry.kind === "TERRAIN" && entry.glazed === true,
  );
  // The Cultists (bead pulp_wars-mch9.19): the chalk of a ritual (the ring
  // under each participant, the sign of the marked tile), over the ground
  // and its Road, under trees, rocks and pieces.
  const cultGround = input.plan.entries.filter(
    (entry) =>
      entry.kind === "CULT_MARK" &&
      (entry.cultMark?.kind === "RITUAL_RING" ||
        entry.cultMark?.kind === "RITUAL_MARK"),
  );
  for (const pass of passes) {
    if (cultGround.length > 0 && pass === "TALL_BODY") {
      context.save();
      context.globalAlpha = sceneAlpha;
      for (const entry of cultGround)
        if (entry.cultMark !== undefined)
          drawCultGroundMarkV7(
            context,
            entry.cultMark,
            camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom,
            camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom,
            camera.zoom,
            { highContrast: input.highContrast ?? false },
          );
      context.restore();
    }
    if (glazedCells.length > 0 && pass === "TALL_BODY")
      for (const entry of glazedCells)
        drawCandyGlazeCellV7(
          context,
          {
            x:
              camera.offsetX +
              entry.at.x * TILE_WIDTH * camera.zoom -
              (TILE_WIDTH * camera.zoom) / 2,
            y:
              camera.offsetY +
              entry.at.y * TILE_HEIGHT * camera.zoom -
              (TILE_HEIGHT * camera.zoom) / 2,
            width: TILE_WIDTH * camera.zoom,
            height: TILE_HEIGHT * camera.zoom,
          },
          entry.at,
          {
            sceneAlpha,
            zoom: camera.zoom,
            highContrast: input.highContrast ?? false,
          },
        );
    if (victoryWave !== null && pass === "TALL_BODY")
      drawVictoryRipplesV7(
        context,
        { camera, devicePixelRatio, sceneAlpha },
        victoryWave.ripples,
      );
    if (pass === "FOREGROUND")
      for (const entry of fogEdgeAgain)
        drawFogEdgeV7(context, fogFrame, fogArt, entry, fogCells);
    for (const entry of input.plan.entries) {
      // The territory ripple: a cell in the air is drawn a little higher.
      if (lifted) {
        context.restore();
        lifted = false;
      }
      const hopLift =
        tileLifts === null || !TILE_HOP_KINDS_V7.has(entry.kind)
          ? undefined
          : tileLifts.get(coordKey(entry.at));
      const hopWiden =
        tileWidens === null || !TILE_HOP_KINDS_V7.has(entry.kind)
          ? undefined
          : tileWidens.get(coordKey(entry.at));
      if (hopLift !== undefined || hopWiden !== undefined) {
        // Stretched upward from the cell's foot, which stays where it is
        // (and, in the victory wave, widened about the cell's centre).
        const cell = TILE_HEIGHT * camera.zoom;
        const foot = camera.offsetY + entry.at.y * cell + cell / 2;
        const centre = camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom;
        context.save();
        context.translate(centre, foot);
        context.scale(hopWiden ?? 1, 1 + (hopLift ?? 0) / cell);
        context.translate(-centre, -foot);
        lifted = true;
      }
      if (entry.kind === "FOG" && pass === "TALL_BODY" && ghosted) {
        // A ghost's turn: the share of its pieces, seam clumps and peaks
        // that lies over explored cells, in the order of the whole map.
        const at = coordKey(entry.at);
        const ghostMountain =
          mountainArt === null ? undefined : mountainCells?.get(at);
        if (
          mountainArt !== null &&
          ghostMountain !== undefined &&
          ghostMountain.mined === null
        )
          drawChibiMassifBodiesV7(
            context,
            terrainFrame,
            mountainArt,
            ghostMountain,
            forestSnow,
            mountainGroundAt,
          );
        const ghostForest =
          forestArt === null ? undefined : forestCells?.get(at);
        if (
          forestArt !== null &&
          ghostForest !== undefined &&
          !ghostForest.clearing
        )
          drawChibiForestBodiesV7(
            context,
            terrainFrame,
            forestArt,
            entry.at,
            ghostForest,
            forestSnow,
          );
        continue;
      }
      if (entry.kind === "FOG" && pass === "FOREGROUND" && ghosted) {
        // A band that starts over a ghost: the tree tops of its explored
        // columns.
        const ghostForest =
          forestArt === null ? undefined : forestCells?.get(coordKey(entry.at));
        if (
          forestArt !== null &&
          ghostForest !== undefined &&
          !ghostForest.clearing
        )
          drawChibiForestBandsV7(
            context,
            terrainFrame,
            forestArt,
            ghostForest,
            forestSnow,
          );
        continue;
      }
      if (
        entry.kind === "LINK" ||
        entry.kind === "TARGET" ||
        entry.kind === "TERRITORY_BOUNDARY" ||
        entry.kind === "REACH" ||
        entry.kind === "SELECTION" ||
        entry.kind === "CURSOR" ||
        entry.kind === "CULT_MARK" ||
        entry.kind === "ABILITY_AREA" ||
        entry.kind === "ABILITY_TARGET"
      )
        continue;
      if (
        (pass === "FOG" && entry.kind !== "FOG") ||
        (pass === "GROUND" && entry.kind !== "TERRAIN") ||
        ((pass === "ROAD" || pass === "ROAD_CASING") &&
          entry.kind !== "ROAD" &&
          entry.kind !== "ROAD_JOIN") ||
        (pass === "TALL_BODY" &&
          (entry.kind !== "TERRAIN" || !splitCells.has(coordKey(entry.at)))) ||
        (pass === "FOREGROUND" &&
          (entry.kind === "FOG" ||
            entry.kind === "ROAD" ||
            entry.kind === "ROAD_JOIN" ||
            (entry.kind === "TERRAIN" && !isTallTerrainEntry(entry))))
      )
        continue;
      const impacted =
        input.impact !== null &&
        input.impact !== undefined &&
        (entry.kind === "UNIT" || entry.kind === "CITY") &&
        same(entry.at, input.impact.at);
      const x =
        camera.offsetX +
        entry.at.x * TILE_WIDTH * camera.zoom +
        (impacted ? (input.impact?.shakeCssPx ?? 0) : 0) * camera.zoom;
      const y = camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom;
      const size = TILE_WIDTH * camera.zoom;
      // The largest accepted sprite and attached glow extend less than three
      // cells from their owning anchor, including jump/impact displacement.
      if (
        x < -3 * size ||
        x > viewport.width + 3 * size ||
        y < -3 * size ||
        y > viewport.height + 3 * size
      )
        continue;
      const left = x - size / 2;
      const top = y - size / 2;
      if (entry.kind === "FOG") {
        // The cloud fog (pulp_wars-2yc.17) is drawn whole, before the loop.
        if (fogArt !== null) continue;
        context.fillStyle = "#1c2a2e";
        context.fillRect(left, top, size, size);
        context.strokeStyle = "#33464b";
        context.strokeRect(left, top, size, size);
        continue;
      }
      if (entry.kind === "TERRAIN") {
        const chibi = chibiTerrainAtSaturationV7(
          resolveChibi(entry),
          saturationOf(entry),
          input.saturation?.cache,
        );
        // Tall terrain under a Road (or, the Ice Folk revision, on Snow):
        // ground now, the body after Roads.
        const layers =
          chibi?.kind === "READY" && splitCells.has(coordKey(entry.at))
            ? chibi.layers
            : undefined;
        // A composed Forest cell (pulp_wars-maw.3). A clearing (a cell with
        // a resource, a village, a treasure...) keeps the single clump and
        // only gains the shade on its ground.
        const forestCell: ChibiForestCellV7 | null =
          forestArt !== null && layers !== undefined
            ? (forestCells?.get(coordKey(entry.at)) ?? null)
            : null;
        // A composed Mountain cell (pulp_wars-e9f): its ground is drawn as
        // before; a range piece replaces the single mountain's body.
        const mountainCell: ChibiMassifCellV7 | null =
          mountainArt !== null && layers !== undefined
            ? (mountainCells?.get(coordKey(entry.at)) ?? null)
            : null;
        if (
          mountainArt !== null &&
          mountainCell !== null &&
          pass !== "GROUND"
        ) {
          if (mountainCell.mined !== null)
            // A Mine: the range-style mined mountain, at the saturation
            // of the buildings.
            drawChibiMassifMinedV7(
              context,
              terrainFrame,
              mountainArt,
              entry.at,
              mountainCell.mined,
              pass === "TALL_BODY" ? "BODY" : "BAND",
              forestSnow,
              (image) => atSaturation(entry, image),
              mountainGroundAt,
            );
          else if (pass === "TALL_BODY")
            // Low pieces: the footprint. Tall pieces (bead pulp_wars-2o7.1):
            // the whole mountain, peaks over the row behind included, under
            // every unit and building.
            drawChibiMassifBodiesV7(
              context,
              terrainFrame,
              mountainArt,
              mountainCell,
              forestSnow,
              mountainGroundAt,
            );
          else
            drawChibiMassifBandV7(
              context,
              terrainFrame,
              mountainArt,
              entry.at,
              mountainCell,
              forestSnow,
            );
          if (
            pass === "TALL_BODY" &&
            fogCells?.edges.has(coordKey(entry.at)) === true
          )
            fogEdgeAgain.push(entry);
          continue;
        }
        const forestFrame = terrainFrame;
        if (
          forestArt !== null &&
          forestCell !== null &&
          !forestCell.clearing &&
          pass !== "GROUND"
        ) {
          if (pass === "TALL_BODY")
            drawChibiForestBodiesV7(
              context,
              forestFrame,
              forestArt,
              entry.at,
              forestCell,
              forestSnow,
            );
          else {
            if (forestCell.glade && layers !== undefined) {
              drawChibiForestGladeV7(
                context,
                forestFrame,
                forestArt,
                entry.at,
                layers.ground,
              );
              for (const grass of factionGrassGladeLayersV7(
                factionGrassArt,
                entry,
                factionGrassCells,
              ))
                drawChibiForestGladeV7(
                  context,
                  forestFrame,
                  forestArt,
                  entry.at,
                  grass,
                );
              // On Snow the open ground of the glade is snowy too.
              const snowTile =
                entry.snow === undefined
                  ? null
                  : (iceFolkArt?.snowTile(
                      entry.snow.edges,
                      entry.snow.variant,
                      entry.at,
                    ) ?? null);
              if (snowTile !== null)
                drawChibiForestGladeV7(
                  context,
                  forestFrame,
                  forestArt,
                  entry.at,
                  snowTile,
                );
            }
            drawChibiForestBandsV7(
              context,
              forestFrame,
              forestArt,
              forestCell,
              forestSnow,
            );
          }
          if (
            pass === "TALL_BODY" &&
            fogCells?.edges.has(coordKey(entry.at)) === true
          )
            fogEdgeAgain.push(entry);
          continue;
        }
        if (pass === "TALL_BODY") {
          if (
            isTallTerrainEntry(entry) &&
            fogCells?.edges.has(coordKey(entry.at)) === true
          )
            fogEdgeAgain.push(entry);
          if (chibi?.kind === "READY" && layers !== undefined) {
            drawChibiTerrainV7(context, chibi, {
              centre: { x, y },
              camera,
              devicePixelRatio,
              sceneAlpha,
              part: "CELL",
              image: layers.body,
            });
            if (entry.snow !== undefined)
              drawChibiSnowCapsV7(
                context,
                iceFolkArt,
                chibi,
                layers.body,
                { x, y },
                camera,
                devicePixelRatio,
                "CELL",
                sceneAlpha,
              );
          }
          continue;
        }
        if (chibi !== null && chibi.kind !== "MISSING") {
          if (pass === "GROUND") {
            context.fillStyle =
              entry.ownerColor === undefined
                ? "#65965b"
                : `${entry.ownerColor}55`;
            context.fillRect(left, top, size, size);
          }
          // A Mountain bordering other land: Grass, then its rocky ground
          // cut back along those edges, then the body's owning cell (after
          // the Roads when the cell has one). The overflow is unchanged.
          // A massif (pulp_wars-2yc.1) stands on the cell's own ground, not
          // on the rocky ground tile: the Grass of its territory, the
          // faction's grass over it, and Snow and the coast's sand after.
          const meadow =
            pass === "GROUND" && mountainArt !== null && mountainCell !== null;
          // A single clump's or mountain's top rises over the cell behind
          // it: never over an unexplored one (pulp_wars-2yc.28).
          const overflowInFog =
            pass !== "GROUND" &&
            fogAt !== null &&
            fogAt(entry.at.x, entry.at.y - 1);
          // The Rift (bead pulp_wars-2yc.102): its raster is the crack alone
          // (chibi-art-resolver-v7.ts), drawn over the cell's ground like
          // any land cell's: the Grass of its territory, the faction's or
          // the default ground, Snow; the crack goes on after them.
          const riftCrack = pass === "GROUND" && entry.riftPiece !== undefined;
          const territoryGrassTile = (): void => {
            const grass = resolveChibiWithFallbackV7(chibiArt, {
              subject: territoryTerrainSubjectV7(
                "TERRAIN:GRASS",
                entry.territoryGround,
              ),
              at: entry.at,
              deviceScale: chibiMasterScale(camera) * devicePixelRatio,
            }).resolution;
            if (grass.kind === "READY")
              drawChibiTerrainV7(context, grass, {
                centre: { x, y },
                camera,
                devicePixelRatio,
                sceneAlpha,
                part: "CELL",
              });
          };
          const territoryGrass = (): void => {
            territoryGrassTile();
            drawFactionGrassV7(
              context,
              forestFrame,
              factionGrassArt,
              entry,
              factionGrassCells,
              true,
            );
          };
          const fringeEdges =
            !meadow &&
            pass === "GROUND" &&
            chibi.kind === "READY" &&
            chibi.layers !== undefined &&
            terrainSubjects.size > 0
              ? chibiMountainFringeEdgesV7(
                  entry.artSubject,
                  entry.at,
                  terrainSubjectAt,
                )
              : 0;
          const fringedGround =
            fringeEdges === 0 || chibi.kind !== "READY"
              ? null
              : (chibiArt?.resolveFringedGround?.({
                  asset: chibi.asset,
                  at: entry.at,
                  edges: fringeEdges,
                }) ?? null);
          if (meadow) territoryGrass();
          else if (riftCrack) territoryGrassTile();
          else if (
            fringedGround !== null &&
            chibi.kind === "READY" &&
            chibi.layers !== undefined
          ) {
            const part = { centre: { x, y }, camera, devicePixelRatio };
            // The Grass of the cell's territory (the Undead gloam Grass
            // inside Undead borders, bead pulp_wars-xdh.2).
            territoryGrass();
            drawChibiTerrainV7(context, chibi, {
              ...part,
              sceneAlpha,
              part: "GROUND",
              image: fringedGround,
            });
            if (layers === undefined)
              drawChibiTerrainV7(context, chibi, {
                ...part,
                sceneAlpha,
                part: "CELL",
                image: chibi.layers.body,
              });
          } else if (chibi.kind === "READY" && !overflowInFog)
            drawChibiTerrainV7(context, chibi, {
              centre: { x, y },
              camera,
              devicePixelRatio,
              sceneAlpha,
              ...(pass !== "GROUND"
                ? { part: "OVERFLOW" }
                : layers === undefined
                  ? { part: "CELL" }
                  : {
                      part: "GROUND",
                      image: layers.ground,
                    }),
            });
          // The other depth's water over a shallow or deep cell's edge
          // (pulp_wars-2yc.17), under ice, sand and surf.
          if (pass === "GROUND" && waterBlendArt !== null)
            drawWaterBlendV7(
              context,
              forestFrame,
              waterBlendArt,
              entry,
              waterBlendCells,
              (subject) => {
                const other = resolveChibi({ ...entry, artSubject: subject });
                return other?.kind === "READY" && other.asset.height === 80
                  ? other
                  : null;
              },
            );
          if (pass === "GROUND") {
            drawFactionGrassV7(
              context,
              forestFrame,
              factionGrassArt,
              entry,
              factionGrassCells,
              false,
            );
            drawJungleUndergrowthV7(
              context,
              forestFrame,
              jungleUndergrowth,
              entry.at,
            );
          }
          // The shade under a composed forest, over its ground.
          if (pass === "GROUND" && forestArt !== null && forestCell !== null)
            drawChibiForestFloorV7(
              context,
              forestFrame,
              forestArt,
              entry.at,
              forestCell,
            );
          // The Ice Folk revision: Snow and the Blizzard over the ground;
          // the snow caps of the body's overflow over the overflow. The
          // Rift's crack goes over its ground and under the Blizzard.
          if (riftCrack) {
            drawWinterGround(entry, x, y, "GROUND");
            if (chibi.kind === "READY")
              drawChibiTerrainV7(context, chibi, {
                centre: { x, y },
                camera,
                devicePixelRatio,
                sceneAlpha,
                part: "CELL",
              });
            drawWinterGround(entry, x, y, "BLIZZARD");
          } else if (pass === "GROUND") drawWinterGround(entry, x, y);
          else if (
            entry.snow !== undefined &&
            chibi.kind === "READY" &&
            chibi.layers !== undefined &&
            !overflowInFog
          )
            drawChibiSnowCapsV7(
              context,
              iceFolkArt,
              chibi,
              chibi.layers.body,
              { x, y },
              camera,
              devicePixelRatio,
              "OVERFLOW",
              sceneAlpha,
            );
          // The shoreline (pulp_wars-2yc.5): sand and surf over the ground.
          if (pass === "GROUND")
            drawCoastSandV7(context, forestFrame, coastArt, entry, coastCells);
          // The fog's cloud edge over the ground beside it.
          if (pass === "GROUND")
            drawFogEdgeV7(context, fogFrame, fogArt, entry, fogCells);
          continue;
        }
        // No raster for this ground (none registered, or its load failed):
        // a flat wash of its terrain, drawn in code (missing-art-v7.ts).
        if (pass === "GROUND") {
          context.save();
          context.globalAlpha = sceneAlpha;
          context.fillStyle = missingTerrainWashV7(entry.artSubject);
          context.fillRect(left, top, size, size);
          context.restore();
          // The Rift (bead pulp_wars-9s0.5): a piece that is missing draws
          // the crack in code over the Grass.
          if (entry.riftPiece !== undefined)
            drawLegacyRiftV7(
              context,
              { x, y },
              size,
              entry.riftPiece,
              sceneAlpha,
            );
          // The Ice Folk revision: Snow and the Blizzard over the ground.
          drawWinterGround(entry, x, y);
        }
        continue;
      }
      if (entry.kind === "ROAD" || entry.kind === "ROAD_JOIN") {
        // The live look (CALM): worn dirt tracks with a rough edge, beads
        // pulp_wars-g6b5 and pulp_wars-2yc.43.
        if (direction?.chrome.roads === "CALM")
          drawDirtRoadV7(
            context,
            {
              at: entry.at,
              neighbours: entry.roadNeighbors ?? [],
              joins: entry.roadJoins ?? [],
              isolated:
                entry.kind === "ROAD" &&
                (entry.roadNeighbors?.length ?? 0) === 0 &&
                (entry.roadDockLinks?.length ?? 0) === 0,
              ...(entry.roadDockLinks === undefined
                ? {}
                : { docks: entry.roadDockLinks }),
            },
            x,
            y,
            camera.zoom,
            pass === "ROAD_CASING" ? "CASING" : "FILL",
            devicePixelRatio,
          );
        else
          drawRoad(
            context,
            entry,
            x,
            y,
            camera.zoom,
            CHIBI_ROAD_STROKES_V7.slice(
              ...(pass === "ROAD_CASING" ? [0, 1] : [1]),
            ),
            pass === "ROAD",
          );
        continue;
      }
      if (entry.kind === "CURIOSITY") {
        // Map curiosities: the registered overlay on its cell (the live
        // look), or the code-drawn marker (the classic look, a raster
        // that failed).
        const chibi = resolveChibi(entry);
        if (chibi !== null && chibi.kind === "READY") {
          const rect = chibiDestinationRect(
            { x, y },
            camera,
            chibi.asset,
            devicePixelRatio,
          );
          const wreck = entry.curiosity === "WRECK";
          const waterline =
            rect.y +
            (rect.height * WRECK_WATERLINE_ROW_V7) / chibi.asset.height;
          context.save();
          // Round 3: a played-out Claim or a found Expedition is dimmed.
          context.globalAlpha =
            entry.curiosityDimmed === true ? sceneAlpha * 0.55 : sceneAlpha;
          context.imageSmoothingEnabled = chibi.smoothing;
          if (wreck) {
            // The hull's lowest rows are cut at a waterline.
            context.beginPath();
            context.rect(rect.x, rect.y, rect.width, waterline - rect.y);
            context.clip();
          }
          drawCoveredPiece(entry, chibi.image, rect);
          context.restore();
          // A unit on a small curiosity (the Well, the Fountain, the
          // Shrine) hides it: a small copy goes in the cell's corner, over
          // the unit (bead pulp_wars-eu3r.9).
          if (
            entry.curiosity !== undefined &&
            CURIOSITY_CORNER_BADGE_KINDS_V7.has(entry.curiosity) &&
            occupiedCells().has(`${entry.at.x},${entry.at.y}`)
          ) {
            const badge = chibi;
            deferredGraveMarkers.push(() => {
              context.save();
              context.globalAlpha = sceneAlpha;
              drawCuriosityCornerBadgeV7(
                context,
                badge.image,
                x,
                y,
                camera.zoom,
                {
                  smoothing: badge.smoothing,
                  highContrast: input.highContrast ?? false,
                },
              );
              context.restore();
            });
          }
          if (wreck) {
            context.save();
            context.globalAlpha = sceneAlpha;
            drawWreckRipplesV7(
              context,
              rect.x + rect.width / 2,
              waterline,
              rect.width * 0.36,
              chibiMasterScale(camera),
            );
            context.restore();
          }
        } else if (chibi === null || chibi.kind === "MISSING") {
          context.save();
          context.globalAlpha =
            entry.curiosityDimmed === true ? sceneAlpha * 0.55 : sceneAlpha;
          drawCuriosityMarkerV7(
            context,
            x,
            y,
            camera.zoom,
            entry.curiosity ?? "WEB",
            input.highContrast ?? false,
          );
          context.restore();
        }
        // Round 3: a staked Gold Claim's pennant in its owner's colour.
        if (
          entry.curiosity === "GOLD_CLAIM" &&
          entry.ownerColor !== undefined
        ) {
          const colour = entry.ownerColor;
          deferredGraveMarkers.push(() => {
            context.save();
            context.globalAlpha = sceneAlpha;
            drawClaimPennantV7(
              context,
              x,
              y,
              camera.zoom,
              colour,
              input.highContrast ?? false,
            );
            context.restore();
          });
        }
        continue;
      }
      if (entry.kind === "CRUMBS") {
        // The Candy revision (section 15.1): the pile on its tile, its
        // pips, and the unit it would bake back (its portrait in a token).
        if (entry.crumbs !== undefined) {
          const crumbsRaster = (
            subject: ArtSubjectV7,
          ): CanvasImageSource | null => {
            const resolved = chibiArt.resolve({
              subject,
              at: entry.at,
              deviceScale: chibiMasterScale(camera) * devicePixelRatio,
            });
            return resolved.kind === "READY" ? resolved.image : null;
          };
          const fallen = crumbsRaster(
            unitArtSubjectV7({
              role: entry.crumbs.role,
              form: "LAND",
              faction: "CANDY",
              machine: false,
            }),
          );
          context.save();
          context.globalAlpha = sceneAlpha;
          drawCandyCrumbsV7(context, x, y, camera.zoom, entry.crumbs, {
            pile: crumbsRaster("CRUMBS"),
            unit: fallen,
            unitHead: fallen === null ? null : spriteHeadAnchorV7(fallen),
            initial: candyLabelV7(entry.crumbs.role).charAt(0),
            highContrast: input.highContrast ?? false,
            devicePixelRatio,
          });
          context.restore();
        }
        continue;
      }
      if (entry.kind === "BARRICADE") {
        // Dwarf crowd control (`pulp_wars-w49.34`): the code-drawn
        // Barricade, its owner's pennant and its HP, in every look.
        if (entry.barricade !== undefined) {
          context.save();
          context.globalAlpha = sceneAlpha;
          drawBarricadeV7(context, x, y, camera.zoom, {
            hp: entry.barricade.hp,
            maxHp: entry.barricade.maxHp,
            ownerColor: entry.ownerColor ?? "#d8d2c0",
            highContrast: input.highContrast ?? false,
            withHp: false,
          });
          context.restore();
          const hp = entry.barricade;
          deferredBarricadeHp.push(() => {
            context.save();
            context.globalAlpha = sceneAlpha;
            drawBarricadeHpV7(context, x, y, camera.zoom, {
              hp: hp.hp,
              maxHp: hp.maxHp,
              highContrast: input.highContrast ?? false,
            });
            context.restore();
          });
        }
        continue;
      }
      if (entry.kind === "GRAVE") {
        const slot = entry.attachmentSlot ?? 0;
        deferredGraveMarkers.push(() =>
          drawGraveCornerMarkerV7(context, x, y, camera.zoom, {
            chibi: true,
            besideCity: slot > 0,
            highContrast: input.highContrast ?? false,
            wightGrave: entry.wightGrave === true,
          }),
        );
        continue;
      }
      if (entry.kind === "STATUS") {
        const pulse =
          input.statusPulse !== null &&
          input.statusPulse !== undefined &&
          same(entry.at, input.statusPulse.at) &&
          entry.statusId === input.statusPulse.statusId &&
          !(input.reducedMotion ?? false)
            ? 1 + 0.22 * Math.sin(input.statusPulse.progress * Math.PI)
            : 1;
        const symbolSize = 22 * camera.zoom * pulse;
        const slot = entry.attachmentSlot ?? 0;
        const statusX = x + (30 - slot * 24) * camera.zoom;
        const statusY = y - 39 * camera.zoom;
        context.save();
        drawTacticalSymbolOnCanvas(
          context,
          entry.statusId,
          statusX - symbolSize / 2,
          statusY - symbolSize / 2,
          symbolSize,
          input.highContrast ?? false,
        );
        context.restore();
        continue;
      }
      if (entry.kind === "RESOURCE" && entry.coveredByImprovement === true)
        continue;
      // The frozen sea redesign (bead pulp_wars-5ti.27): a building on ice
      // sits on a packed-snow pad, not floating on the sheet.
      if (entry.kind === "IMPROVEMENT" && entry.onIce === true)
        drawIceBuildingPadV7(context, x, y, camera.zoom, {
          sceneAlpha,
          highContrast: input.highContrast ?? false,
        });
      if (entry.kind === "FIELD_DEFENSE") {
        // Deferred with the piece overlays so a tall piece in the row below
        // never hides it.
        const highContrast = input.highContrast ?? false;
        const saturation = saturationOf(entry);
        deferredChibiOverlays.push(() =>
          drawChibiFieldDefenseV7(
            context,
            x,
            y,
            camera.zoom,
            entry.value ?? 0,
            highContrast,
            saturation,
          ),
        );
        continue;
      }
      // A unit or city drawn with (or loading) a registered raster uses the
      // chibi overlay frame; a code-drawn stand-in keeps the plain overlays.
      let chibiPiece = false;
      // Visual direction: the piece's pennant was drawn on its own art.
      let directedFlag = false;
      // An Undead or Goblin unit shown with its own faction raster needs no
      // badge.
      let factionArt = false;
      // The ninth unit (7r55): the letter of a unit drawn with stand-in art.
      let standInLetter: string | null = null;
      // Revision 19: this frame's cue on this unit's sprite, if any.
      const unitPulse =
        entry.kind === "UNIT" &&
        input.unitPulses !== undefined &&
        input.unitPulses.length > 0
          ? (input.unitPulses.find(
              (pulse) => pulse.unitId === Number(entry.key.slice(5)),
            ) ?? null)
          : null;
      // The Mind Control revision: the top of a controlled unit's head as
      // drawn this frame (lifted, jumping, garrisoned), for its halo.
      let controlHead: { readonly x: number; readonly y: number } | null = null;
      // The Candy revision: the head and the foot of a unit's sprite as
      // drawn this frame, for its Rushed, Crashed and Splatted markers.
      let candyAnchor: CandyUnitAnchorV7 | null = null;
      // Bead pulp_wars-2yc.29: this unit's turn state and Promotion marker,
      // and the top of its head as drawn (hopping, garrisoned) for the
      // chevron and the marker over it.
      const feedback = input.feedback ?? null;
      const feedbackUnitId =
        feedback !== null && entry.kind === "UNIT"
          ? Number(entry.key.slice(5))
          : null;
      const turnState =
        feedback === null || feedbackUnitId === null
          ? null
          : feedback.turnState(feedbackUnitId);
      const promotionMarker =
        feedback === null || feedbackUnitId === null
          ? null
          : feedback.promotionMarker(feedbackUnitId);
      // Bead pulp_wars-6ajn: the Capture flag of a unit that may capture
      // where it stands; it takes the Promotion marker's slot and wins.
      const captureMarker =
        feedback === null || feedbackUnitId === null
          ? null
          : feedback.captureMarker(feedbackUnitId);
      let feedbackHead: { readonly x: number; readonly y: number } | null =
        null;
      const garrisonCityId =
        feedback !== null && entry.kind === "UNIT"
          ? cityIdByCell.get(coordKey(entry.at))
          : undefined;
      // The Ice Folk revision: this frame of a Shatter on this unit, if any.
      const shatterCue =
        entry.kind === "UNIT" &&
        input.iceFolkShatter !== undefined &&
        input.iceFolkShatter !== null &&
        input.iceFolkShatter.unitId === Number(entry.key.slice(5))
          ? shatterBoardCueV7(input.iceFolkShatter.elapsedMs)
          : null;
      if (entry.assetId !== undefined) {
        const resolved = resolveChibiEntry(entry);
        const chibi = resolved?.resolution ?? null;
        factionArt = resolved?.factionArt ?? false;
        // The Cultists: a summoned unit has a sprite of its own and no
        // stand-in (no Human sprite is a Horror), so once that sprite is
        // drawn it is its faction's art: no stand-in letter.
        if (
          !factionArt &&
          chibi !== null &&
          chibi.kind !== "MISSING" &&
          entry.artSubject !== undefined &&
          (isCultSummonedArtSubjectV7(entry.artSubject) ||
            // Nor has a frog (bead pulp_wars-mch9.26): no badge, no letter.
            entry.artSubject === CULT_FROG_UNIT_SUBJECT_V7)
        )
          factionArt = true;
        const chibiReady = chibi?.kind === "READY" ? chibi : null;
        chibiPiece = chibi !== null && chibi.kind !== "MISSING";
        // The ninth unit (`pulp_wars-w49.17`, 7r55): a new unit drawn with
        // the art of another unit of its own faction is in its faction's
        // art (no faction badge) and wears the stand-in letter badge.
        standInLetter =
          entry.kind === "UNIT" && chibiPiece && !factionArt
            ? ninthUnitStandInLetterV7(entry.artSubject)
            : null;
        if (standInLetter !== null) factionArt = true;
        // The Cultists (`pulp_wars-mch9.3`): a unit of a faction registered
        // without art of its own is drawn with the Human sprite of its role
        // and wears the faction's stand-in letter until its own raster is
        // registered.
        if (entry.kind === "UNIT" && standInLetter === null && !factionArt)
          standInLetter = factionStandInLetterV7(entry.faction);
        // Buildings and cities take their desaturated copy (pulp_wars-x6c);
        // every other piece, and 100 percent, keeps its own raster.
        // A piece whose raster is loading draws nothing yet; one without a
        // raster is the lettered marker below, never another set's raster.
        const image = atSaturation(
          entry,
          chibiReady === null ? null : chibiReady.image,
        );
        const garrisoned =
          entry.kind === "UNIT" && settlementCells.has(coordKey(entry.at));
        if (image !== null && chibiReady !== null) {
          let rect = garrisoned
            ? chibiGarrisonDestinationRect(
                { x, y },
                camera,
                chibiReady.asset,
                devicePixelRatio,
              )
            : chibiDestinationRect(
                { x, y },
                camera,
                chibiReady.asset,
                devicePixelRatio,
              );
          let alpha = 1;
          // Bead pulp_wars-jg1: the shadow and the ready ring sit under the
          // unit's own measured feet, grown with a Big or Alpha sprite
          // (which grows about its canvas bottom, below).
          // The giants' signatures (`pulp_wars-w49.32`): a Gingerbread Man is
          // the Gingerbread Giant's sprite drawn small.
          const growth =
            growthSpriteScaleV7(entry.growthStage, chibiReady.asset.width) *
            (entry.kind === "UNIT" && entry.gingerbreadMan === true
              ? GINGERBREAD_MAN_SPRITE_SCALE_V7
              : 1);
          const groundRect =
            growth === 1
              ? rect
              : {
                  x: rect.x - (rect.width * (growth - 1)) / 2,
                  y: rect.y - rect.height * (growth - 1),
                  width: rect.width * growth,
                  height: rect.height * growth,
                };
          // The Dwarf revision: the Dig In earthwork stays on the ground (it
          // never jumps or lifts with the sprite) and, since bead
          // pulp_wars-78i.9, stands on the same measured shadow anchor as
          // the shadow and the ready ring.
          const digIn =
            entry.kind === "UNIT" && entry.dwarf?.dugIn === true
              ? {
                  ground: directedUnitShadowGeometryV7(
                    entry,
                    groundRect,
                    chibiReady.asset.id,
                  ).shadow,
                  pixelScale: groundRect.width / chibiReady.asset.width,
                }
              : null;
          if (direction !== undefined && entry.kind === "UNIT") {
            drawDirectedUnitBaseV7(
              context,
              direction,
              entry,
              groundRect,
              camera.zoom,
              chibiReady.asset.id,
              feedback === null
                ? undefined
                : turnState === null
                  ? null
                  : {
                      state: turnState,
                      pulse: feedback.pulse,
                      ownerColour: entry.ownerColor,
                      highContrast: input.highContrast ?? false,
                    },
            );
          }
          // A TRY (pulp_wars-2yc.8): a city or a village on its shadow,
          // fitted to the footprint of its own raster (pulp_wars-2yc.12).
          if (direction !== undefined && input.settlementShadow === true)
            drawSettlementShadowV7(
              context,
              entry,
              rect,
              sceneAlpha,
              input.settlementShadowPlain === true
                ? undefined
                : chibiReady.asset.id,
            );
          // Bead pulp_wars-2yc.29: a city's small hop (its shadow stays).
          if (feedback !== null && entry.kind === "CITY") {
            const hop = feedback.cityHopCssPx(Number(entry.key.slice(5)));
            if (hop !== 0) rect = { ...rect, y: rect.y + hop * camera.zoom };
          }
          // The Martian revision: a flyer casts a ground shadow (over land
          // or water) and is drawn lifted above it; the ground cue stays put.
          // The Dwarf revision: the Gyrocopter flies the same way, and so
          // does the Ice Folk Frost Wyrm (bead pulp_wars-s55m.4).
          if (
            entry.kind === "UNIT" &&
            (entry.martian?.flyer === true ||
              entry.dwarf?.flyer === true ||
              entry.iceFolk?.flyer === true)
          ) {
            drawFlyerShadowV7(
              context,
              rect,
              chibiReady.asset.id,
              chibiReady.asset.width,
            );
            rect = {
              ...rect,
              y: rect.y - FLYER_LIFT_MASTER_PX_V7 * chibiMasterScale(camera),
            };
          }
          // Revision 19: a Big or Alpha chibi sprite is drawn larger about
          // its feet (DINOSAUR.md "Growth display"); a cue may scale it too.
          const spriteScale = growth * (unitPulse?.scale ?? 1);
          if (entry.kind === "UNIT") {
            // The ready cue is the attached outline alone: the sprite
            // stays opaque at its own size, so neither it nor the
            // city under it is hidden. Widths follow the sprite's own scale.
            // A direction may move the cue to the base (BASE) or the ground
            // (GROUND, the live look since bead pulp_wars-w5j.3).
            const readiness =
              entry.ready &&
              (direction === undefined || direction.chrome.ready === "GLOW")
                ? readinessUnitStyleV7(
                    input.readinessElapsedMs ?? 0,
                    input.reducedMotion ?? false,
                    input.highContrast ?? false,
                    chibiMasterScale(camera) *
                      (garrisoned ? CHIBI_GARRISON_SCALE : 1),
                  )
                : null;
            const scale = (readiness?.scale ?? 1) * spriteScale;
            const jump =
              (input.selectionJump?.unitId === Number(entry.key.slice(5))
                ? selectionJumpOffsetCssPx(
                    input.selectionJump.elapsedMs,
                    input.selectionJump.speed,
                    input.reducedMotion ?? false,
                  ) * camera.zoom
                : 0) +
              // Bead pulp_wars-2yc.29: the hop of an earned Promotion, and
              // a garrisoned unit hops with its city.
              (feedback === null || feedbackUnitId === null
                ? 0
                : (feedback.unitHopCssPx(feedbackUnitId) +
                    (garrisonCityId === undefined
                      ? 0
                      : feedback.cityHopCssPx(garrisonCityId))) *
                  camera.zoom);
            rect = {
              x:
                rect.x -
                (rect.width * (scale - 1)) / 2 +
                (unitPulse?.offsetXCssPx ?? 0),
              y: rect.y - rect.height * (scale - 1) + jump,
              width: rect.width * scale,
              height: rect.height * scale,
            };
            alpha = readiness?.opacity ?? 1;
            // The Ice Folk revision: a unit being shattered shakes by 1 px
            // while the cracks run over its casing.
            if (shatterCue !== null && shatterCue.shakeCssPx !== 0)
              rect = { ...rect, x: rect.x + shatterCue.shakeCssPx };
            if (readiness !== null)
              for (const layer of [readiness.halo, readiness.core]) {
                // Each layer raster is phase-free and cached; only its
                // composite opacity pulses.
                const glow = {
                  color: layer.color,
                  alpha: 1,
                  blur: layer.blurCssPx,
                  outline: {
                    width: layer.widthCssPx,
                    rim: layer.rimCssPx,
                    rimColor: layer.rimColor,
                  },
                };
                context.save();
                context.globalAlpha = layer.alpha * sceneAlpha;
                if (input.glowCache === undefined)
                  drawUncachedGlowV7(context, image, rect, glow);
                else
                  input.glowCache.draw(
                    context,
                    image,
                    chibiReady.cacheKey,
                    rect,
                    glow,
                  );
                context.restore();
              }
          }
          // The Dwarf revision (section 8): a dug-in unit stands behind a
          // low sandbag wall: the heaps of dug earth behind it first.
          if (digIn !== null)
            drawDigInEarthworkV7(
              context,
              input.dwarfArt,
              digIn.ground,
              digIn.pixelScale,
              "back",
            );
          context.save();
          context.globalAlpha = alpha * sceneAlpha;
          // The Candy revision (section 15.1): a Crashed unit's sprite
          // droops: its colour fades (a cached copy, never a filter), or
          // where no copy can be made it is drawn a little fainter.
          const crashed =
            entry.kind === "UNIT" && entry.candy?.crashed === true;
          const drooped =
            crashed && input.candyDroop !== undefined
              ? input.candyDroop(image)
              : image;
          if (crashed && drooped === image)
            context.globalAlpha *= CRASHED_SPRITE_ALPHA_V7;
          // A garrisoned unit is smoothed unless its reduced scale still
          // lands on whole raster pixels (zoom 2 on a DPR 2 screen).
          // A grown sprite follows the same rule (never a second raster).
          const drawnScale =
            spriteScale * (garrisoned ? CHIBI_GARRISON_SCALE : 1);
          context.imageSmoothingEnabled =
            drawnScale === 1
              ? chibiReady.smoothing
              : !isWholeScale(
                  (chibiMasterScale(camera) * drawnScale * devicePixelRatio) /
                    chibiReady.density,
                );
          // Bead pulp_wars-oiu5 (a prototype): a listed ship sits in the
          // water, sunk to its waterline; never in a city, iced or frozen
          // (the rime and the casing follow the whole sprite).
          const waterline =
            entry.kind === "UNIT" &&
            direction?.navalWaterline !== undefined &&
            !garrisoned &&
            (entry.iceFolk?.frozen ?? null) === null &&
            shatterCue === null
              ? navalWaterlineOfV7(chibiReady.asset.id, image, chibiReady.asset)
              : null;
          if (waterline !== null && direction?.navalWaterline !== undefined)
            rect = drawNavalWaterlineSpriteV7(
              context,
              drooped,
              rect,
              chibiReady.asset.height,
              waterline,
              direction.navalWaterline,
            );
          else drawCoveredPiece(entry, drooped, rect);
          context.restore();
          if (entry.kind === "UNIT" && entry.martian?.controlled === true) {
            const anchor = spriteHeadAnchorV7(image);
            controlHead = {
              x: rect.x + rect.width * (anchor?.centre ?? 0.5),
              y: rect.y + rect.height * (anchor?.top ?? 0.12),
            };
          }
          // Centred on the sprite as drawn (never on the pixels of its
          // top rows, which for a banner or a spear are off to one side),
          // at the top of its visible pixels.
          if (
            turnState === "FRESH" ||
            promotionMarker !== null ||
            captureMarker !== null
          ) {
            const anchor = spriteHeadAnchorV7(image);
            feedbackHead = {
              x: rect.x + rect.width / 2,
              y: rect.y + rect.height * (anchor?.top ?? 0.12),
            };
          }
          if (entry.kind === "UNIT" && entry.candy !== undefined) {
            const anchor = spriteHeadAnchorV7(image);
            candyAnchor = {
              x: rect.x + rect.width * (anchor?.centre ?? 0.5),
              top: rect.y + rect.height * (anchor?.top ?? 0.12),
              bottom: rect.y + rect.height,
            };
          }
          // The Dwarf revision: the sandbags in front of a dug-in unit.
          if (digIn !== null)
            drawDigInEarthworkV7(
              context,
              input.dwarfArt,
              digIn.ground,
              digIn.pixelScale,
              "front",
            );
          // The Ice Folk revision (section 13.1): a Frozen unit is cased in
          // ice to the waist; a unit being shattered is cased to the top,
          // then cracks.
          if (entry.kind === "UNIT") {
            if (shatterCue !== null && shatterCue.casing) {
              drawFrozenCasingV7(context, iceFolkArt, image, rect, 1);
              drawShatterCracksV7(context, rect, shatterCue.cracks);
            } else if ((entry.iceFolk?.frozen ?? null) !== null)
              drawFrozenCasingV7(context, iceFolkArt, image, rect);
          }
          // The Martian revision: a walker afloat wades (ripples at its feet).
          if (
            entry.kind === "UNIT" &&
            entry.martian?.afloat === true &&
            !entry.martian.flyer
          )
            drawWadeRipplesV7(context, rect, camera.zoom);
          if (direction !== undefined)
            directedFlag = drawDirectedFlagV7(
              context,
              direction,
              entry,
              chibiReady.asset.id,
              rect,
              chibiMasterScale(camera),
            );
        }
      }
      const directedGarrison =
        entry.kind === "UNIT" && settlementCells.has(coordKey(entry.at));
      // Revision 19: an Egg without a raster is drawn in code, in its
      // owner's colour.
      if (entry.kind === "UNIT" && entry.egg !== undefined && !chibiPiece)
        drawCodeEggV7(
          context,
          x + (unitPulse?.offsetXCssPx ?? 0),
          y,
          camera.zoom,
          {
            ownerColor: entry.ownerColor,
            highContrast: input.highContrast ?? false,
            scale: unitPulse?.scale ?? 1,
          },
        );
      // The Dwarf revision: the classic look has no mound raster, so the
      // mound is drawn in code.
      if (
        entry.kind === "UNIT" &&
        entry.dwarfMound !== undefined &&
        !chibiPiece
      )
        drawCodeMoundV7(context, x, y, camera.zoom, {
          rider: entry.dwarfMound.rider,
          highContrast: input.highContrast ?? false,
        });
      // Map curiosities: the classic look has no Spider or Bigfoot raster,
      // so each is a neutral disc drawn in code (a spider, a footprint).
      if (entry.kind === "UNIT" && entry.monster !== undefined && !chibiPiece) {
        if (entry.monster.breed === undefined)
          drawCodeSpiderV7(context, x, y, camera.zoom, input.highContrast);
        else if (entry.monster.breed === "BIGFOOT")
          drawCodeBigfootV7(context, x, y, camera.zoom, input.highContrast);
        // Round 3, bead B (`pulp_wars-737.21`): the Sea Serpent.
        else if (entry.monster.breed === "SEA_SERPENT")
          drawCodeSerpentV7(context, x, y, camera.zoom, input.highContrast);
      }
      // Any other piece without a raster (none registered, or its load
      // failed): the lettered marker of missing-art-v7.ts.
      if (
        entry.assetId !== undefined &&
        !chibiPiece &&
        entry.egg === undefined &&
        entry.dwarfMound === undefined &&
        !(
          entry.monster !== undefined &&
          (entry.monster.breed === undefined ||
            entry.monster.breed === "BIGFOOT" ||
            entry.monster.breed === "SEA_SERPENT")
        )
      ) {
        context.save();
        context.globalAlpha = sceneAlpha;
        drawMissingArtMarkerV7(context, x, y, camera.zoom, {
          shape: entry.kind === "UNIT" ? "DISC" : "PLATE",
          letter: missingArtLetterV7(entry.artSubject),
          ownerColor: entry.ownerColor,
          highContrast: input.highContrast ?? false,
        });
        context.restore();
      }
      const drawPieceOverlays = (): void => {
        // Map curiosities: the provoked marker in the cell's top-right
        // corner (16 master px), over the Spider.
        if (entry.kind === "UNIT" && entry.monster?.provoked === true) {
          const marker = chibiArt.resolve({
            subject: "STATUS:PROVOKED",
            at: entry.at,
            deviceScale: chibiMasterScale(camera) * devicePixelRatio,
          });
          drawProvokedMarkerV7(
            context,
            x + 46 * camera.zoom,
            y - 46 * camera.zoom,
            25.6 * camera.zoom,
            marker.kind === "READY" ? marker.image : null,
            devicePixelRatio,
          );
        }
        const directed =
          direction === undefined || !chibiPiece
            ? null
            : drawDirectedPieceChromeV7(
                context,
                direction,
                entry,
                x,
                y,
                camera.zoom,
                directedGarrison,
                directedFlag,
                // Bead pulp_wars-2yc.71: the HP bar is drawn in its own
                // pass, over every status mark (deferredHpBars).
                true,
              );
        if (
          (entry.kind === "UNIT" || entry.kind === "CITY") &&
          entry.ownerColor !== undefined &&
          directed?.badge !== true
        ) {
          const badge = chibiPiece
            ? CHIBI_OVERLAY_FRAME_V7.seatBadge
            : { left: -31, top: 13, size: 18 };
          context.fillStyle = entry.ownerColor;
          context.strokeStyle = "#171722";
          context.lineWidth = 2 * camera.zoom;
          context.fillRect(
            x + badge.left * camera.zoom,
            y + badge.top * camera.zoom,
            badge.size * camera.zoom,
            badge.size * camera.zoom,
          );
          context.strokeRect(
            x + badge.left * camera.zoom,
            y + badge.top * camera.zoom,
            badge.size * camera.zoom,
            badge.size * camera.zoom,
          );
          context.fillStyle = "#171722";
          context.font = `${800} ${11 * camera.zoom}px ${BOARD_LABEL_FONT_FAMILY_V7}`;
          context.textAlign = "center";
          context.fillText(
            String((entry.ownerSeat ?? 0) + 1),
            x + (badge.left + badge.size / 2) * camera.zoom,
            y + (badge.top + 14) * camera.zoom,
          );
        }
        if (standInLetter !== null)
          drawStandInBadgeV7(
            context,
            x,
            y,
            camera.zoom,
            chibiPiece,
            standInLetter,
          );
        if (entry.kind === "UNIT" && entry.faction === "UNDEAD" && !factionArt)
          drawUndeadBadgeV7(context, x, y, camera.zoom, chibiPiece);
        if (entry.kind === "UNIT" && entry.faction === "GOBLIN" && !factionArt)
          drawGoblinBadgeV7(context, x, y, camera.zoom, chibiPiece);
        // The Egg has its own sprite and no Human counterpart, so it never
        // wears the badge (bead pulp_wars-c87.7).
        if (
          entry.kind === "UNIT" &&
          entry.faction === "DINOSAUR" &&
          !factionArt &&
          entry.artSubject !== "UNIT:DINOSAUR:EGG"
        )
          drawDinosaurBadgeV7(context, x, y, camera.zoom, chibiPiece);
        // The Martian revision: the saucer badge over Human stand-in art
        // (the classic look), then (below) a controlled unit's halo and
        // brain chip, in the status slot right of the sprite.
        if (entry.kind === "UNIT" && entry.faction === "MARTIAN" && !factionArt)
          drawMartianBadgeV7(context, x, y, camera.zoom, chibiPiece);
        // The Ice Folk revision: the snow-capped peak badge over Human stand-in art
        // (the classic look).
        if (
          entry.kind === "UNIT" &&
          entry.faction === "ICE_FOLK" &&
          !factionArt
        )
          drawIceFolkBadgeV7(context, x, y, camera.zoom, chibiPiece);
        // The Dwarf revision: the copper cog badge over Human stand-in art
        // (the classic look); a mound is the Dwarves' own.
        if (
          entry.kind === "UNIT" &&
          entry.faction === "DWARF" &&
          !factionArt &&
          entry.dwarfMound === undefined
        )
          drawDwarfBadgeV7(context, x, y, camera.zoom, chibiPiece);
        // The Candy polish (`pulp_wars-jdb.9`): the wrapped-sweet badge over
        // Human stand-in art (the classic look, a failed raster).
        if (entry.kind === "UNIT" && entry.faction === "CANDY" && !factionArt)
          drawCandyBadgeV7(context, x, y, camera.zoom, chibiPiece);
        // The Dwarf revision (section 5.3): the mound's surfacing chip.
        if (entry.kind === "UNIT" && entry.dwarfMound !== undefined)
          drawMoundChipV7(context, x, y, camera.zoom, {
            chibi: chibiPiece,
            highContrast: input.highContrast ?? false,
          });
        if (entry.kind === "UNIT" && entry.martian !== undefined) {
          if (entry.martian.controlled) {
            // The Mind Control revision (section 9): the halo over the
            // head (over the cell's upper part while the sprite is not
            // drawn) and the brain chip, in the Martian faction colour.
            drawControlHaloV7(
              context,
              controlHead ?? { x, y: y - 40 * camera.zoom },
              camera.zoom,
              {
                pulse: controlHaloPulseV7(
                  input.controlPulseTimeMs ?? 0,
                  input.reducedMotion ?? false,
                ),
                highContrast: input.highContrast ?? false,
              },
            );
            drawControlBrainChipV7(context, x, y, camera.zoom, {
              chibi: chibiPiece,
              highContrast: input.highContrast ?? false,
            });
          }
        }
        if (entry.kind === "UNIT")
          for (const [slot, affliction] of (
            entry.afflictions ?? []
          ).entries()) {
            const subject = afflictionSubjectV7(affliction);
            // CHIBI pieces draw the registered marker raster (bead
            // pulp_wars-vkq.14) unless the hook supplies one; high contrast
            // and a raster still loading keep the code-drawn marker.
            const registered =
              chibiPiece && !(input.highContrast ?? false)
                ? chibiArt.resolve({
                    subject,
                    at: entry.at,
                    deviceScale: chibiMasterScale(camera) * devicePixelRatio,
                  })
                : null;
            drawAfflictionMarkerV7(context, subject, x, y, camera.zoom, {
              chibi: chibiPiece,
              slot,
              highContrast: input.highContrast ?? false,
              raster:
                input.afflictionArt?.(subject) ??
                (registered?.kind === "READY" ? registered.image : null),
              devicePixelRatio,
            });
          }
        // The Candy revision (section 15.1): the Crashed swirl over the
        // head, the Rushed chip beside it (with the Home Sweet Home house)
        // and the Splatted pie on the face; the Candy redesign's Toothache
        // tooth beside the head and Stuck toffee round the feet.
        if (entry.kind === "UNIT" && entry.candy !== undefined) {
          const candyRaster = (
            subject: ArtSubjectV7,
          ): CanvasImageSource | null => {
            if (!chibiPiece) return null;
            const resolved = chibiArt.resolve({
              subject,
              at: entry.at,
              deviceScale: chibiMasterScale(camera) * devicePixelRatio,
            });
            return resolved.kind === "READY" ? resolved.image : null;
          };
          context.save();
          context.globalAlpha = sceneAlpha;
          drawCandyUnitMarkersV7(
            context,
            entry.candy,
            candyAnchor ?? {
              x,
              top: y - 44 * camera.zoom,
              bottom: y + 36 * camera.zoom,
            },
            camera.zoom,
            {
              rushed: entry.candy.rushed
                ? candyRaster("ICON:STATUS:RUSHED")
                : null,
              crashed: entry.candy.crashed
                ? candyRaster("ICON:STATUS:CRASHED")
                : null,
              splatted: entry.candy.splatted
                ? candyRaster("ICON:STATUS:SPLATTED")
                : null,
              home: entry.candy.home
                ? candyRaster("ICON:TECH:CANDY:FORTIFICATION")
                : null,
              toothache: entry.candy.toothache
                ? candyRaster("ICON:STATUS:TOOTHACHE")
                : null,
              highContrast: input.highContrast ?? false,
              devicePixelRatio,
            },
          );
          context.restore();
        }
        // The naval branch interface: a submerged Submarine's wash and
        // periscope badge, and a boardable ship's grappling hook. A
        // Submarine drawn with its low-riding raster already shows its
        // waterline (foam, the hull under it a ghost), so it gets no wash;
        // the Classic look and a stand-in keep it.
        if (entry.kind === "UNIT" && entry.naval !== undefined) {
          context.save();
          context.globalAlpha = sceneAlpha;
          drawNavalUnitMarkersV7(context, entry.naval, x, y, camera.zoom, {
            highContrast: input.highContrast ?? false,
            wash: !(
              factionArt &&
              navalArtRoleOfSubjectV7(entry.artSubject) ===
                "SUBMARINE_SUBMERGED"
            ),
          });
          context.restore();
        }
        // Ice Folk Freeze (`pulp_wars-w49.38`): a Frozen unit's ice-cube
        // glyph in the next status slot after its afflictions, with the
        // turns left when it stays Frozen through more than one turn.
        const frozenMarker =
          entry.kind === "UNIT" ? (entry.iceFolk?.frozen ?? null) : null;
        if (frozenMarker !== null) {
          const registered =
            chibiPiece && !(input.highContrast ?? false)
              ? chibiArt.resolve({
                  subject: "ICON:STATUS:FROZEN",
                  at: entry.at,
                  deviceScale: chibiMasterScale(camera) * devicePixelRatio,
                })
              : null;
          context.save();
          context.globalAlpha = sceneAlpha;
          drawFrozenGlyphV7(context, x, y, camera.zoom, {
            chibi: chibiPiece,
            slot: entry.afflictions?.length ?? 0,
            turnsLeft: frozenMarker.turnsLeft,
            raster: registered?.kind === "READY" ? registered.image : null,
            highContrast: input.highContrast ?? false,
            devicePixelRatio,
          });
          context.restore();
        }
        // Goblin explosions and Berserk (`pulp_wars-w49.36`): a Berserk
        // unit's glyph in the next status slot after its afflictions and
        // frost.
        if (entry.kind === "UNIT" && entry.berserk === true) {
          context.save();
          context.globalAlpha = sceneAlpha;
          drawBerserkGlyphV7(context, x, y, camera.zoom, {
            chibi: chibiPiece,
            slot:
              (entry.afflictions?.length ?? 0) +
              (entry.kind === "UNIT" && (entry.iceFolk?.frozen ?? null) !== null
                ? 1
                : 0),
            highContrast: input.highContrast ?? false,
          });
          context.restore();
        }
        // The Vampire and Banshee rework (`pulp_wars-iqhp`): a terrified
        // unit's Terror glyph in the next status slot after its
        // afflictions, frost and Berserk.
        if (entry.kind === "UNIT" && entry.terror === true) {
          context.save();
          context.globalAlpha = sceneAlpha;
          drawTerrorGlyphV7(context, x, y, camera.zoom, {
            chibi: chibiPiece,
            slot:
              (entry.afflictions?.length ?? 0) +
              ((entry.iceFolk?.frozen ?? null) !== null ? 1 : 0) +
              (entry.berserk === true ? 1 : 0),
            highContrast: input.highContrast ?? false,
          });
          context.restore();
        }
        // The Ledger (`pulp_wars-v0uy`): a debtor's coin in the next status
        // slot after its afflictions, frost, Berserk and Terror.
        if (entry.kind === "UNIT" && entry.bloodDebt !== undefined) {
          context.save();
          context.globalAlpha = sceneAlpha;
          drawBloodDebtBadgeV7(context, x, y, camera.zoom, {
            chibi: chibiPiece,
            slot:
              (entry.afflictions?.length ?? 0) +
              ((entry.iceFolk?.frozen ?? null) !== null ? 1 : 0) +
              (entry.berserk === true ? 1 : 0) +
              (entry.terror === true ? 1 : 0),
            coins: entry.bloodDebt,
            highContrast: input.highContrast ?? false,
          });
          context.restore();
        }
        // The giants' signatures (`pulp_wars-w49.32`): an Abomination's
        // belly badge, its victim's sprite and HP.
        if (entry.kind === "UNIT" && entry.swallowed !== undefined) {
          const badge = entry.swallowed;
          const resolveVictim = (subject: ArtSubjectV7) =>
            resolveChibiWithFallbackV7(chibiArt, {
              subject,
              at: entry.at,
              ownerColor: badge.ownerColor,
              deviceScale: chibiMasterScale(camera) * devicePixelRatio,
            }).resolution;
          const portrait = resolveVictim(badge.portraitSubject);
          const sprite =
            portrait.kind === "READY" ? null : resolveVictim(badge.artSubject);
          context.save();
          context.globalAlpha = sceneAlpha;
          drawSwallowedBadgeV7(context, x, y, camera.zoom, badge, {
            chibi: chibiPiece,
            image:
              portrait?.kind === "READY"
                ? portrait.image
                : sprite?.kind === "READY"
                  ? sprite.image
                  : null,
            portrait: portrait?.kind === "READY",
            highContrast: input.highContrast ?? false,
          });
          context.restore();
        }
        if (
          (entry.kind === "CITY" || entry.kind === "SITE") &&
          entry.cityName !== undefined
        ) {
          const cityName = entry.cityName;
          const ownerColor = entry.ownerColor;
          // Bead pulp_wars-2yc.29: the plate hops with its city (a named
          // village, `pulp_wars-v642.5`, has no hop).
          const hopY =
            feedback === null || entry.kind !== "CITY"
              ? 0
              : feedback.cityHopCssPx(Number(entry.key.slice(5))) * camera.zoom;
          deferredCityNames.push(() =>
            drawCityNameLabelV7(
              context,
              { x, y: y + hopY },
              camera.zoom,
              cityName,
              {
                ...(ownerColor === undefined ? {} : { ownerColor }),
                highContrast: input.highContrast ?? false,
                alpha: sceneAlpha,
              },
            ),
          );
        }
        if (
          entry.kind === "CITY" &&
          entry.capital === true &&
          chibiPiece &&
          directed?.crown !== true
        )
          drawCapitalCrownV7(context, x, y, camera.zoom);
        if (entry.kind === "CITY") {
          // Bead pulp_wars-2yc.29: while population is on its way to the
          // city its meter shows what has arrived.
          const meter =
            feedback === null
              ? null
              : feedback.cityMeter(Number(entry.key.slice(5)));
          const meterLevel = meter?.level ?? entry.value ?? 1;
          const meterPopulation = meter?.population ?? entry.population ?? 0;
          const width = Math.max(1, meterLevel + 1);
          const positive = Math.max(0, Math.min(width, meterPopulation));
          const negative = Math.max(0, Math.min(width, -meterPopulation));
          const pipSize = 7 * camera.zoom;
          const pipStep = 9 * camera.zoom;
          const column = CHIBI_OVERLAY_FRAME_V7.populationColumn;
          for (let index = 0; index < width; index += 1) {
            drawPopulationPipV7(
              context,
              chibiPiece
                ? x + column.left * camera.zoom
                : x - (width * pipStep - 2 * camera.zoom) / 2 + index * pipStep,
              chibiPiece
                ? y + column.bottom * camera.zoom - pipSize - index * pipStep
                : y + 34 * camera.zoom,
              pipSize,
              index < positive
                ? "filled"
                : index < negative
                  ? "deficit"
                  : "empty",
              camera.zoom,
            );
          }
        }
        // Revision 19: growth chevrons (one for Big, two for Alpha) and the
        // Egg's countdown; an Egg shows its HP bar only when damaged.
        if (entry.kind === "UNIT" && entry.growthStage !== undefined)
          drawGrowthChevronsV7(context, x, y, camera.zoom, entry.growthStage, {
            chibi: chibiPiece,
            highContrast: input.highContrast ?? false,
          });
        if (entry.kind === "UNIT" && entry.egg !== undefined)
          drawEggCountdownV7(
            context,
            x,
            y,
            camera.zoom,
            entry.egg.turnsRemaining,
            {
              chibi: chibiPiece,
              ownerColor: entry.ownerColor,
              highContrast: input.highContrast ?? false,
            },
          );
        // Bead pulp_wars-2yc.71: the HP bar, with what rides on it (the
        // Shatter window, the Shield bar, the clockwork gear), is drawn in
        // a pass of its own after every piece's status marks and the Cult's
        // channel marks, so no Sticky Toffee, frost, frog badge or pip row
        // ever covers it.
        if (entry.kind === "UNIT")
          deferredHpBars.push(() => {
            if (directed?.hp === true && direction !== undefined)
              drawDirectedHpBarV7(
                context,
                direction,
                entry,
                x,
                y,
                camera.zoom,
                directedGarrison,
              );
            if (
              entry.kind === "UNIT" &&
              entry.hp !== undefined &&
              entry.maxHp !== undefined &&
              directed?.hp !== true &&
              (entry.egg === undefined || entry.hp < entry.maxHp)
            ) {
              const share = Math.max(0, Math.min(1, entry.hp / entry.maxHp));
              context.fillStyle = "#101718";
              if (chibiPiece) {
                // Vertical bar in the cell's left strip, filling from the bottom.
                const bar = CHIBI_OVERLAY_FRAME_V7.hpBar;
                context.fillRect(
                  x + bar.left * camera.zoom,
                  y + bar.top * camera.zoom,
                  bar.width * camera.zoom,
                  bar.height * camera.zoom,
                );
                const inner = (bar.height - 2) * share;
                context.fillStyle = "#65d889";
                context.fillRect(
                  x + (bar.left + 1) * camera.zoom,
                  y + (bar.top + bar.height - 1 - inner) * camera.zoom,
                  (bar.width - 2) * camera.zoom,
                  inner * camera.zoom,
                );
              } else {
                context.fillRect(
                  x - 25 * camera.zoom,
                  y + 25 * camera.zoom,
                  50 * camera.zoom,
                  7 * camera.zoom,
                );
                context.fillStyle = "#65d889";
                context.fillRect(
                  x - 24 * camera.zoom,
                  y + 26 * camera.zoom,
                  48 * (entry.hp / entry.maxHp) * camera.zoom,
                  5 * camera.zoom,
                );
              }
            }
            // The Ice Folk revision (section 13.1): the Shatter window on a
            // Frozen unit's HP bar, in the bar of the look. The live look's
            // base bar shows only when damaged, so a Frozen unit at full HP
            // gets its bar too: the window is the point.
            if (
              entry.kind === "UNIT" &&
              entry.hp !== undefined &&
              entry.maxHp !== undefined &&
              entry.iceFolk !== undefined &&
              entry.iceFolk.shatterWindow !== null
            ) {
              const zoom = camera.zoom;
              let bar: HpBarGeometryV7;
              if (directed?.hp === true && direction !== undefined) {
                if (direction.chrome.hpPlacement === "SIDE") {
                  const side = { left: -63, top: -36, width: 9, height: 76 };
                  bar = {
                    vertical: true,
                    inner: {
                      x: x + (side.left + 1) * zoom,
                      y: y + (side.top + 1) * zoom,
                      width: (side.width - 2) * zoom,
                      height: (side.height - 2) * zoom,
                    },
                  };
                } else {
                  const width = (directedGarrison ? 40 : 54) * zoom;
                  const height = 8 * zoom;
                  const left =
                    x + (directedGarrison ? 20 : 0) * zoom - width / 2;
                  const top = y + DIRECTED_BASE_HP_BAR_TOP_V7 * zoom;
                  if (
                    direction.chrome.hp !== "ALWAYS" &&
                    entry.hp >= entry.maxHp
                  ) {
                    context.fillStyle = "#101718";
                    context.fillRect(left, top, width, height);
                    context.fillStyle = "#65d889";
                    context.fillRect(
                      left + zoom,
                      top + zoom,
                      width - 2 * zoom,
                      height - 2 * zoom,
                    );
                  }
                  bar = {
                    vertical: false,
                    inner: {
                      x: left + zoom,
                      y: top + zoom,
                      width: width - 2 * zoom,
                      height: height - 2 * zoom,
                    },
                  };
                }
              } else if (chibiPiece) {
                const side = CHIBI_OVERLAY_FRAME_V7.hpBar;
                bar = {
                  vertical: true,
                  inner: {
                    x: x + (side.left + 1) * zoom,
                    y: y + (side.top + 1) * zoom,
                    width: (side.width - 2) * zoom,
                    height: (side.height - 2) * zoom,
                  },
                };
              } else
                bar = {
                  vertical: false,
                  inner: {
                    x: x - 24 * zoom,
                    y: y + 26 * zoom,
                    width: 48 * zoom,
                    height: 5 * zoom,
                  },
                };
              drawShatterWindowV7(
                context,
                bar,
                entry.hp,
                entry.maxHp,
                entry.iceFolk.shatterWindow,
                input.highContrast ?? false,
              );
            }
            // Bead pulp_wars-2yc.81 (UI review V9): the HP this unit would
            // lose to the aimed attack, a hatched chunk of its bar; a bar
            // the look hides at full health shows for it.
            const hpLoss = hpLossChunks.get(entry.key);
            if (
              hpLoss !== undefined &&
              entry.kind === "UNIT" &&
              entry.hp !== undefined &&
              entry.maxHp !== undefined
            ) {
              const directedBar =
                directed?.hp === true && direction !== undefined;
              const look = directedBar
                ? direction.chrome.hpPlacement === "SIDE"
                  ? "SIDE"
                  : "BASE"
                : chibiPiece
                  ? "SIDE"
                  : "LEGACY";
              const bar = hpBarFrameV7(
                look,
                x,
                y,
                camera.zoom,
                directedBar && directedGarrison,
              );
              const shown = directedBar
                ? direction.chrome.hp === "ALWAYS" || entry.hp < entry.maxHp
                : entry.egg === undefined || entry.hp < entry.maxHp;
              const shatterBarDrawn =
                (entry.iceFolk?.shatterWindow ?? null) !== null;
              if (!shown && !shatterBarDrawn) drawFullHpBarV7(context, bar);
              drawHpLossChunkV7(
                context,
                bar,
                entry.hp,
                entry.maxHp,
                hpLoss.damage,
                {
                  alpha: hpLossAlpha,
                  zoom: camera.zoom,
                  highContrast: input.highContrast ?? false,
                },
              );
            }
            // The Martian revision (section 13.1): the segmented Shield bar,
            // with the HP bar of the look: under a stand-in's plain bar, beside
            // the classic side bar, or on the live look's base.
            if (
              entry.kind === "UNIT" &&
              entry.martian !== undefined &&
              entry.martian.shieldSegments > 0
            ) {
              const base =
                directed?.hp === true &&
                direction?.chrome.hpPlacement === "BASE";
              drawShieldBarV7(context, x, y, camera.zoom, entry.martian, {
                placement: base ? "BASE" : chibiPiece ? "SIDE" : "LEGACY",
                hpShown:
                  direction?.chrome.hp === "ALWAYS" ||
                  (entry.hp ?? 0) < (entry.maxHp ?? 0) ||
                  // The Ice Folk revision: a Frozen unit always shows its bar.
                  (entry.iceFolk?.shatterWindow ?? null) !== null,
                garrisoned: directedGarrison,
                highContrast: input.highContrast ?? false,
              });
            }
            // The Dwarf revision (DWARF.md "Clockwork glyph"): a construct's
            // gear at its HP bar's end, whenever the bar shows.
            if (
              entry.kind === "UNIT" &&
              entry.dwarf?.clockwork === true &&
              entry.hp !== undefined &&
              entry.maxHp !== undefined &&
              (entry.hp < entry.maxHp || direction?.chrome.hp === "ALWAYS")
            ) {
              const zoom = camera.zoom;
              const radius = Math.max(4.5, 6.5 * zoom);
              let gear: { readonly x: number; readonly y: number };
              if (
                directed?.hp === true &&
                direction !== undefined &&
                direction.chrome.hpPlacement === "BASE"
              ) {
                const width = (directedGarrison ? 40 : 54) * zoom;
                const left = x + (directedGarrison ? 20 : 0) * zoom - width / 2;
                gear = {
                  x: left + width + radius * 0.9,
                  y: y + (DIRECTED_BASE_HP_BAR_TOP_V7 + 4) * zoom,
                };
              } else if (chibiPiece) {
                const bar = CHIBI_OVERLAY_FRAME_V7.hpBar;
                gear = {
                  x: x + (bar.left + bar.width / 2) * zoom,
                  y: y + bar.top * zoom - radius * 0.9,
                };
              } else
                gear = { x: x + 25 * zoom + radius * 0.9, y: y + 28.5 * zoom };
              drawClockworkGearV7(
                context,
                gear.x,
                gear.y,
                radius,
                input.highContrast ?? false,
              );
            }
          });
        // Bead pulp_wars-2yc.29: over the unit, the marker of one that
        // waits for its Promotion (the Promote button's own icon) or,
        // without one, the chevron of a unit that can still move. Always
        // centred on the sprite and just above its top, for every kind of
        // unit and wherever it stands; drawn after the city name plates.
        // Bead pulp_wars-6ajn: the Capture flag of a unit that may capture
        // where it stands takes that slot first, over a Promotion marker.
        const headMarker =
          entry.kind === "UNIT"
            ? unitHeadMarkerV7(captureMarker, promotionMarker, turnState)
            : null;
        if (headMarker !== null) {
          const head = feedbackHead ?? { x, y: y - 40 * camera.zoom };
          const top = head.y - 2 * camera.zoom;
          const bounce = (feedback?.chevronBounceCssPx ?? 0) * camera.zoom;
          deferredFeedbackMarks.push(() => {
            context.save();
            context.globalAlpha = sceneAlpha;
            if (headMarker === "CAPTURE" && captureMarker !== null) {
              const size = promotionMarkerSizeCssPxV7(camera.zoom, true);
              drawCaptureMarkerV7(
                context,
                head.x,
                top - size / 2 + captureMarker.bobCssPx * camera.zoom,
                size,
                {
                  ownerColour: entry.ownerColor,
                  highContrast: input.highContrast ?? false,
                },
              );
            } else if (headMarker === "PROMOTION" && promotionMarker !== null) {
              const size =
                promotionMarkerSizeCssPxV7(camera.zoom, promotionMarker.own) *
                promotionMarker.scale;
              const icon = chibiArt.resolve({
                subject: "ICON:ACTION:PROMOTE",
                at: entry.at,
                deviceScale: chibiMasterScale(camera) * devicePixelRatio,
              });
              drawPromotionMarkerV7(
                context,
                head.x,
                top - size / 2 + promotionMarker.bobCssPx * camera.zoom,
                size,
                {
                  icon: icon.kind === "READY" ? icon.image : null,
                  own: promotionMarker.own,
                  highContrast: input.highContrast ?? false,
                },
              );
            } else
              drawReadyChevronV7(context, head.x, top + bounce, camera.zoom, {
                highContrast: input.highContrast ?? false,
              });
            context.restore();
          });
        }
      };
      if (chibiPiece) deferredChibiOverlays.push(drawPieceOverlays);
      else drawPieceOverlays();
      if (entry.kind === "VALUE") {
        const count = Math.max(0, Math.min(24, entry.value ?? 0));
        const population = entry.label === "POPULATION";
        const displayedCount = population ? Math.max(1, count) : count;
        context.fillStyle = entry.label === "CAPACITY" ? "#71cfef" : "#5fc2e8";
        for (let index = 0; index < displayedCount; index += 1) {
          const column = index % 8;
          const row = Math.floor(index / 8);
          const left = x - 34 * camera.zoom + column * 9 * camera.zoom;
          const top = y + (36 + row * 9) * camera.zoom;
          if (population)
            drawPopulationPipV7(
              context,
              left,
              top,
              7 * camera.zoom,
              index < count ? "filled" : "empty",
              camera.zoom,
            );
          else context.fillRect(left, top, 7 * camera.zoom, 7 * camera.zoom);
        }
      }
    }
    if (lifted) {
      context.restore();
      lifted = false;
    }
  }
  for (const drawOverlays of deferredChibiOverlays) drawOverlays();
  for (const drawMarker of deferredGraveMarkers) drawMarker();
  // The Ice Folk revision: the selected (or hovered) Witch's nine tiles.
  for (const entry of input.plan.entries)
    if (
      entry.kind === "UNIT" &&
      entry.iceFolk?.witch === true &&
      (entry.blizzardRing === true ||
        (input.previewFocus !== undefined &&
          input.previewFocus !== null &&
          same(input.previewFocus, entry.at)))
    )
      drawBlizzardRingV7(
        context,
        {
          x: camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom,
          y: camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom,
        },
        TILE_WIDTH * camera.zoom,
        input.highContrast ?? false,
      );
  // The Dwarf revision (section 16.1): the selected (or hovered) Mole
  // mound's eruption ring round its eight tiles.
  for (const entry of input.plan.entries)
    if (
      entry.kind === "UNIT" &&
      entry.dwarfMound !== undefined &&
      !entry.dwarfMound.rider &&
      (entry.dwarfMound.ring ||
        (input.previewFocus !== undefined &&
          input.previewFocus !== null &&
          same(input.previewFocus, entry.at)))
    )
      drawEruptionRingV7(
        context,
        {
          x: camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom,
          y: camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom,
        },
        TILE_WIDTH * camera.zoom,
        input.highContrast ?? false,
      );
  // Bead pulp_wars-2yc.88: a target's mark is inside its tile, so every
  // territory border stays drawn beside it.
  const boundaries = input.plan.entries.filter(
    (entry) => entry.kind === "TERRITORY_BOUNDARY",
  );
  if (boundaries.length > 0) {
    // Keep wider contour strokes off unexplored ground, including their casing.
    context.save();
    context.beginPath();
    for (const entry of input.plan.entries) {
      if (entry.kind !== "TERRAIN") continue;
      const size = TILE_WIDTH * camera.zoom;
      context.rect(
        camera.offsetX + entry.at.x * size - size / 2,
        camera.offsetY + entry.at.y * size - size / 2,
        size,
        size,
      );
    }
    context.clip();
    const roadCells = new Set(
      input.plan.entries
        .filter((entry) => entry.kind === "ROAD")
        .map((entry) => `${entry.at.x},${entry.at.y}`),
    );
    for (const boundary of boundaries) {
      if (direction?.chrome.borders === "SOLID")
        drawDirectedTerritoryBoundaryV7(context, camera, boundary);
      else drawTerritoryBoundary(context, camera, boundary, roadCells);
    }
    context.restore();
  }
  drawAbilityAreasV7(context, camera, input.plan.entries);
  // Selection and action outlines keep visual priority over ownership.
  for (const entry of input.plan.entries) {
    const size = TILE_WIDTH * camera.zoom;
    const left = camera.offsetX + entry.at.x * size - size / 2;
    const top = camera.offsetY + entry.at.y * size - size / 2;
    if (
      entry.kind === "REACH" ||
      entry.kind === "SELECTION" ||
      entry.kind === "CURSOR"
    ) {
      context.save();
      context.lineWidth =
        (entry.kind === "SELECTION" ? 5 : entry.kind === "CURSOR" ? 3 : 2) *
        camera.zoom;
      context.strokeStyle =
        entry.kind === "SELECTION"
          ? "#fff6b0"
          : entry.kind === "CURSOR"
            ? "#ffffff"
            : "#ffd34e";
      context.setLineDash(
        entry.kind === "REACH"
          ? [9 * camera.zoom, 5 * camera.zoom]
          : entry.kind === "CURSOR"
            ? [3 * camera.zoom, 3 * camera.zoom]
            : [],
      );
      context.strokeRect(
        left + 4 * camera.zoom,
        top + 4 * camera.zoom,
        size - 8 * camera.zoom,
        size - 8 * camera.zoom,
      );
      context.restore();
      continue;
    }
  }
  const publicLinks = input.plan.entries.filter(
    (entry) =>
      entry.kind === "LINK" &&
      entry.linkTo !== undefined &&
      entry.label !== "CONTROL_LINK" &&
      entry.label !== TUNNEL_TETHER_LINK_V7 &&
      entry.label !== CULT_LINK_LABEL_V7,
  );
  if (publicLinks.length > 0) {
    context.save();
    for (const entry of input.plan.entries) {
      const exclusion = tacticalLinkExclusionRect(entry, camera);
      if (exclusion === null) continue;
      context.beginPath();
      context.rect(0, 0, viewport.width, viewport.height);
      context.rect(exclusion.x, exclusion.y, exclusion.width, exclusion.height);
      context.clip("evenodd");
    }
    for (const link of publicLinks) drawPublicLink(context, camera, link);
    context.restore();
  }
  // The Mind Control revision: the link from a selected controlled unit to
  // its Brain, or from a selected Brain to its controlled units, drawn over
  // the pieces.
  for (const entry of input.plan.entries)
    if (
      entry.kind === "LINK" &&
      entry.label === "CONTROL_LINK" &&
      entry.linkTo !== undefined
    )
      drawControlLinkV7(
        context,
        {
          x: camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom,
          y: camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom,
        },
        {
          x: camera.offsetX + entry.linkTo.x * TILE_WIDTH * camera.zoom,
          y: camera.offsetY + entry.linkTo.y * TILE_HEIGHT * camera.zoom,
        },
        camera.zoom,
        input.highContrast ?? false,
      );
  // Bead pulp_wars-78i.9: the rope from a seated Tunnel passenger to its
  // Mole, over the pieces.
  for (const entry of input.plan.entries)
    if (
      entry.kind === "LINK" &&
      entry.label === TUNNEL_TETHER_LINK_V7 &&
      entry.linkTo !== undefined
    )
      drawTunnelTetherV7(
        context,
        {
          x: camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom,
          y: camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom,
        },
        {
          x: camera.offsetX + entry.linkTo.x * TILE_WIDTH * camera.zoom,
          y: camera.offsetY + entry.linkTo.y * TILE_HEIGHT * camera.zoom,
        },
        camera.zoom,
        input.highContrast ?? false,
      );
  // The Cultists (bead pulp_wars-mch9.18): the channel, over the pieces:
  // each strand, grip and Boo! jump, then each unit's marks (the candle,
  // the Control pips, an Unbound daemon's). A board without the Cult has
  // none of either, and the loop finds nothing to draw.
  drawCultChannelV7(
    context,
    camera,
    input.plan.entries,
    input.highContrast ?? false,
    sceneAlpha,
    (subject, owned) => {
      const request = {
        subject,
        at: { x: 0, y: 0 },
        deviceScale: chibiMasterScale(camera) * devicePixelRatio,
      };
      // A unit's portrait or sprite (the badge of what a frog was, bead
      // pulp_wars-mch9.26) is resolved as the board resolves a piece: in
      // its owner's colour, with its look's fallback.
      const resolved =
        owned === undefined
          ? chibiArt.resolve(request)
          : resolveChibiWithFallbackV7(chibiArt, {
              ...request,
              ownerColor: owned.ownerColor,
            }).resolution;
      return resolved.kind === "READY" ? resolved.image : null;
    },
  );
  // Bead pulp_wars-2yc.71: the HP bars, over every status mark on a unit,
  // the Cult's strands and pips included; under the previews and labels.
  for (const drawHp of deferredHpBars) drawHp();
  // Preview labels and notes stay inside the visible, unobscured band and
  // off each other; one placer serves every preview box of this frame.
  // Every label is queued and drawn after every outline and area fill, so
  // no later target's outline or splash ring crosses an earlier label.
  const placer = new PreviewLabelPlacerV7(
    previewSafeRectV7(viewport, input.labelSafeArea),
    // Bead pulp_wars-36cf: a long label keeps off the other units.
    input.plan.entries
      .filter((entry) => entry.kind === "UNIT")
      .map((entry) =>
        previewCellRectV7(
          camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom,
          camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom,
          TILE_WIDTH * camera.zoom,
        ),
      ),
  );
  const labels: (() => void)[] = [];
  const defer = (draw: () => void): void => {
    labels.push(draw);
  };
  // Revision 17: a blast or friendly bomb splash places its labels on their
  // own cells first and paints them last, so an attack's label stack is the
  // one nudged aside, no hit label lands on the wrong unit, and none is
  // hidden. Other matches keep their label order.
  const goblinAreaFirst = input.plan.targets.some(
    (target) =>
      target.blast !== undefined ||
      target.splash?.some((item) => item.friendly === true) === true ||
      target.whirl?.hits.some((item) => item.friendly) === true,
  );
  const paints: (() => void)[] = [];
  const paintLater = goblinAreaFirst
    ? (paint: () => void): void => {
        paints.push(paint);
      }
    : undefined;
  const drawAreaPreviews = (): void => {
    drawSplashPreviewV7(
      context,
      camera,
      input.plan,
      input.previewFocus ?? null,
      placer,
      defer,
      paintLater,
    );
    drawAttackBlastPreviewV7(
      context,
      camera,
      input.plan,
      input.previewFocus ?? null,
      placer,
      defer,
      paintLater,
    );
    drawMartianFocusPreviewV7(
      context,
      camera,
      input.plan,
      input.previewFocus ?? null,
      placer,
      defer,
    );
    drawIceFolkFocusPreviewV7(
      context,
      camera,
      input.plan,
      input.previewFocus ?? null,
      placer,
      defer,
      input.highContrast ?? false,
    );
    drawZapChainFocusPreviewV7(
      context,
      camera,
      input.plan,
      input.previewFocus ?? null,
    );
    drawGiantFocusPreviewV7(
      context,
      camera,
      input.plan,
      input.previewFocus ?? null,
      placer,
      defer,
    );
    drawDwarfFocusPreviewV7(
      context,
      camera,
      input.plan,
      input.previewFocus ?? null,
      placer,
      defer,
    );
    drawWhirlAttackPreviewV7(
      context,
      camera,
      input.plan,
      input.previewFocus ?? null,
      placer,
      defer,
      paintLater,
    );
    drawCandyFocusPreviewV7(
      context,
      camera,
      input.plan,
      input.previewFocus ?? null,
      input.highContrast ?? false,
    );
    drawHopPreviewV7(
      context,
      camera,
      input.plan,
      input.previewFocus ?? null,
      input.highContrast ?? false,
    );
    drawBatEscapePreviewV7(
      context,
      camera,
      input.plan,
      input.previewFocus ?? null,
      input.highContrast ?? false,
    );
  };
  if (goblinAreaFirst) drawAreaPreviews();
  // The Martian revision: the shooter's note goes on the focused target,
  // or on the only target that has one.
  const focusNoteTargets = input.plan.targets.filter(
    (target) => target.previewFocusNote !== undefined,
  );
  const focus = input.previewFocus ?? null;
  const focusNoteAt =
    (focus === null
      ? undefined
      : focusNoteTargets.find((target) => same(target.at, focus))?.at) ??
    (focusNoteTargets.length === 1 ? focusNoteTargets[0]?.at : undefined);
  for (const target of input.plan.entries) {
    if (target.kind !== "TARGET") continue;
    drawMapTarget(
      context,
      camera,
      target,
      placer,
      defer,
      focusNoteAt !== undefined && same(focusNoteAt, target.at),
      input.highContrast ?? false,
      hpLossAlpha,
      focus !== null && same(focus, target.at),
    );
    // Map curiosities: a Move that ends next to the Spider carries the
    // provoked marker in the tile's top-right corner.
    if (target.target?.provokes === true) {
      const marker = chibiArt?.resolve({
        subject: "STATUS:PROVOKED",
        at: target.at,
        deviceScale: chibiMasterScale(camera) * devicePixelRatio,
      });
      drawProvokedMarkerV7(
        context,
        camera.offsetX + (target.at.x * TILE_WIDTH + 44) * camera.zoom,
        camera.offsetY + (target.at.y * TILE_HEIGHT - 44) * camera.zoom,
        25.6 * camera.zoom,
        marker?.kind === "READY" ? marker.image : null,
        devicePixelRatio,
      );
    }
  }
  if (!goblinAreaFirst) drawAreaPreviews();
  // Map curiosities round 2: every gate Move target's exit, and the tile
  // its occupant is shoved to (or the exit as blocked).
  drawGatePreviewV7(context, camera, input.plan, placer, defer);
  const superseded = focusedCult?.supersedes;
  for (const entry of input.plan.entries) {
    if (entry.kind !== "ABILITY_TARGET" || entry.abilityStyle === undefined)
      continue;
    // A focused join's star shows its new labels in place of these.
    if (superseded !== undefined && entry.key.startsWith(superseded)) continue;
    if (entry.areaSupport !== undefined) {
      // Bead pulp_wars-621: a recipient of an area support is the Help
      // ring, quiet or prominent, with its amount as the label.
      const x = camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom;
      const y = camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom;
      drawTargetHighlightV7(
        context,
        { x, y, size: TILE_WIDTH * camera.zoom, zoom: camera.zoom },
        "SUPPORT",
        {
          highContrast: input.highContrast ?? false,
          weight: entry.areaSupport,
        },
      );
      if (entry.label !== undefined && entry.label !== "")
        drawAbilityTargetV7(
          context,
          x,
          y,
          camera.zoom,
          entry.abilityStyle,
          entry.label,
          false,
          placer,
          defer,
          undefined,
          false,
        );
      continue;
    }
    drawAbilityTargetV7(
      context,
      camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom,
      camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom,
      camera.zoom,
      undeadPreviewStyleV7(
        entry.abilityStyle,
        direction?.undeadAccent === "VIOLET",
      ),
      entry.label ?? "",
      entry.lethal === true,
      placer,
      defer,
    );
  }
  drawTunnelGhosts(placer, defer);
  drawCultFocus(placer, defer);
  drawRebakeGhosts();
  // Bead pulp_wars-36cf: the city names over every tile mark (the move
  // range's corners, area fills, target outlines), under the preview labels.
  for (const drawName of deferredCityNames) drawName();
  for (const drawMark of deferredFeedbackMarks) drawMark();
  for (const drawHp of deferredBarricadeHp) drawHp();
  for (const draw of labels) draw();
  for (const paint of paints) paint();
  const statusPulse = input.statusPulse;
  if (
    statusPulse !== null &&
    statusPulse !== undefined &&
    !input.plan.entries.some(
      (entry) =>
        entry.kind === "STATUS" &&
        entry.statusId === statusPulse.statusId &&
        same(entry.at, statusPulse.at),
    )
  ) {
    const x = camera.offsetX + statusPulse.at.x * TILE_WIDTH * camera.zoom;
    const y = camera.offsetY + statusPulse.at.y * TILE_HEIGHT * camera.zoom;
    const pulse = input.reducedMotion
      ? 1
      : 1 + 0.22 * Math.sin(statusPulse.progress * Math.PI);
    const size = 22 * camera.zoom * pulse;
    drawTacticalSymbolOnCanvas(
      context,
      statusPulse.statusId,
      x + 30 * camera.zoom - size / 2,
      y - 39 * camera.zoom - size / 2,
      size,
      input.highContrast ?? false,
    );
  }
  if (input.impact !== null && input.impact !== undefined) {
    const x =
      camera.offsetX +
      input.impact.at.x * TILE_WIDTH * camera.zoom +
      input.impact.shakeCssPx * camera.zoom;
    const y = camera.offsetY + input.impact.at.y * TILE_HEIGHT * camera.zoom;
    context.save();
    context.globalAlpha = input.impact.flashAlpha * sceneAlpha;
    context.fillStyle = "#fff2a8";
    context.beginPath();
    context.arc(x, y, 34 * camera.zoom, 0, Math.PI * 2);
    context.fill();
    context.restore();
  }
  // The victory wave (pulp_wars-556y): the ring of light, and a Human
  // win's sparkles, on top.
  if (victoryWave !== null) {
    drawVictoryGlowsV7(
      context,
      { camera, devicePixelRatio, sceneAlpha },
      victoryWave,
    );
    drawVictorySparklesV7(
      context,
      { camera, devicePixelRatio, sceneAlpha },
      victoryWave.sparkles,
    );
  }
  context.restore();
}

function addTerritoryBoundaries(
  entries: BoardRenderPlanEntryV7[],
  view: PlayerViewV7,
  selection: BoardSelectionV7 | null,
): void {
  const selectedCity =
    selection?.kind === "CITY"
      ? view.cities.find((city) => city.id === selection.cityId)
      : undefined;
  for (const segment of view.board.territoryBorders) {
    const key = edgeKey(segment.at, segment.edge);
    const sharedOwnerIds = segment.sharedOwnerIds;
    if (
      selectedCity !== undefined &&
      segment.cityIds.includes(selectedCity.id)
    ) {
      const counterpartOwnerId = sharedOwnerIds?.find(
        (ownerId) => ownerId !== selectedCity.ownerId,
      );
      const counterpartOwnerColor =
        counterpartOwnerId === undefined
          ? undefined
          : ownerPresentation(view, counterpartOwnerId).ownerColor;
      entries.push({
        key: `territory-city:${selectedCity.id}:${key}`,
        kind: "TERRITORY_BOUNDARY",
        layer: 8,
        at: segment.at,
        edge: segment.edge,
        boundaryStyle: "CITY",
        ownerId: selectedCity.ownerId,
        ...ownerPresentation(view, selectedCity.ownerId),
        ...(counterpartOwnerColor === undefined
          ? {}
          : { counterpartOwnerColor }),
      });
    } else if (segment.ownerId !== null) {
      const [ownerId, counterpartOwnerId] = sharedOwnerIds ?? [
        segment.ownerId,
        undefined,
      ];
      const counterpartOwnerColor =
        counterpartOwnerId === undefined
          ? undefined
          : ownerPresentation(view, counterpartOwnerId).ownerColor;
      entries.push({
        key: `territory-owner:${key}`,
        kind: "TERRITORY_BOUNDARY",
        layer: 7,
        at: segment.at,
        edge: segment.edge,
        boundaryStyle: "OWNER",
        ownerId,
        ...ownerPresentation(view, ownerId),
        ...(counterpartOwnerColor === undefined
          ? {}
          : { counterpartOwnerColor }),
      });
    }
  }
}

function edgeKey(at: CoordV7, edge: TileEdge): string {
  if (edge === "NORTH") return `h:${at.x}:${at.y}`;
  if (edge === "SOUTH") return `h:${at.x}:${at.y + 1}`;
  if (edge === "WEST") return `v:${at.x}:${at.y}`;
  return `v:${at.x + 1}:${at.y}`;
}

/** Bead pulp_wars-78i.9: the strength of a Tunnel destination's ghosts. */
export const TUNNEL_GHOST_ALPHA_V7 = 0.62;
/** How strongly a Switcheroo's two ghosts are drawn (bead pulp_wars-mch9.19). */
export const CULT_SWAP_GHOST_ALPHA_V7 = 0.62;
/** How far (world units) a ghost stands up and right of its tile's unit. */
export const CULT_SWAP_GHOST_SHIFT_V7 = 22;

/** The Martian revision: the outline of a machine's Launch tile. */
export const LAUNCH_TARGET_STROKE_V7 = "#c7e7f5";

/**
 * Ice Folk movement (`pulp_wars-s55m.2`): the outline of a Fishing Hole
 * dive (the pale ice of ICE_FOLK_PALETTE_V7). (`GLIDE_TARGET_STROKE_V7`
 * before `pulp_wars-ecnj`, 7r135: a Glide is marked as any Move now.)
 */
export const DIVE_TARGET_STROKE_V7 = "#d6f0ff";

/** The gold of a two-step landing's dotted outline (a Move variant). */
export const LANDING_AFTER_MOVE_STROKE_V7 = "#f4c95d";

/**
 * Bead pulp_wars-9im: the Move style's named variants keep their own
 * stroke and dash (each has a legend in the dock): a Launch tile, a dive
 * and a two-step landing. Every other target is its style's plain
 * mark (target-highlight-v7), whatever its faction.
 */
function targetVariant(target: MapCommandTargetV7 | undefined): {
  readonly stroke?: string;
  readonly dash?: readonly number[];
} {
  // The Martian revision: a Launch tile is dotted in the pale glass blue.
  if (target?.launch === true)
    return { stroke: LAUNCH_TARGET_STROKE_V7, dash: [3, 5] };
  // Ice Folk movement: a Fishing Hole dive, in the pale ice.
  if (target?.dive === true) return { stroke: DIVE_TARGET_STROKE_V7 };
  if (target?.family === "LANDING_AFTER_MOVE")
    return { stroke: LANDING_AFTER_MOVE_STROKE_V7, dash: [3, 6] };
  // The Vampire and Banshee rework: a Bat Escape landing is flying reach,
  // dotted in the Undead violet.
  if (target?.batEscape !== undefined)
    return { stroke: BAT_ESCAPE_PALETTE_V7.stroke, dash: [4, 4] };
  return {};
}

/** Vertical band (and optional side insets) preview labels must stay in. */
export interface LabelSafeAreaV7 {
  readonly top: number;
  readonly bottom: number;
  readonly left?: number;
  readonly right?: number;
}

/** The clamp rectangle for preview boxes, inset by the edge margin. */
export function previewSafeRectV7(
  viewport: Size,
  area: LabelSafeAreaV7 | null | undefined,
): PreviewRectV7 {
  const margin = PREVIEW_EDGE_MARGIN_CSS_PX_V7;
  const top = Math.max(0, area?.top ?? 0);
  const bottom = Math.min(viewport.height, area?.bottom ?? viewport.height);
  // A degenerate band (a dock taller than the canvas) falls back to the
  // whole viewport, as the start-camera framing does.
  const band =
    bottom - top >= 1 ? { top, bottom } : { top: 0, bottom: viewport.height };
  return {
    left: Math.max(0, area?.left ?? 0) + margin,
    right: Math.min(viewport.width, area?.right ?? viewport.width) - margin,
    top: band.top + margin,
    bottom: band.bottom - margin,
  };
}

function drawMapTarget(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  entry: BoardRenderPlanEntryV7,
  placer: PreviewLabelPlacerV7,
  defer: (draw: () => void) => void,
  /** The Martian revision: this target also shows `previewFocusNote`. */
  focused = false,
  highContrast = false,
  /** Bead pulp_wars-2yc.81: the HP chunk's pulse this frame. */
  hpLossAlpha = 1,
  /** Bead pulp_wars-2yc.88: the target is hovered or has the focus. */
  emphasis = false,
): void {
  const x = camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom;
  const y = camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom;
  const family = entry.target?.family;
  // The Candy revision: a tile only the armed Rush reaches sparkles.
  if (entry.target?.sugarRush?.newReach === true)
    drawCandyRushSparklesV7(context, x, y, camera.zoom);
  // Goblin explosions and Berserk: a tile only Berserk reaches is hatched.
  if (entry.target?.berserkReach === true)
    drawBerserkReachV7(context, x, y, camera.zoom, highContrast);
  // The Vampire and Banshee rework: a tile only Ethereal reaches is hatched
  // in violet, and a Bat Escape landing carries its bat.
  if (entry.target?.etherealReach === true)
    drawEtherealReachV7(context, x, y, camera.zoom, highContrast);
  if (entry.target?.batEscape !== undefined)
    drawBatEscapeReachV7(context, x, y, camera.zoom, highContrast);
  // Ice Folk movement (`pulp_wars-s55m.2`): a Fishing Hole dive.
  if (entry.target?.dive === true)
    drawDiveReachV7(context, x, y, camera.zoom, highContrast);
  // Bead pulp_wars-9im: one mark per highlight style (move, attack, help,
  // place), the same for every faction; see target-highlight-v7.
  const style = targetHighlightStyleV7(family, entry.target?.highlight);
  if (family === "TUNNEL_RIDER") {
    // Bead pulp_wars-78i.9: another landing of the seated Hammerer is a
    // small dot, not a tile: the destinations stay the outlined tiles.
    context.save();
    context.setLineDash([]);
    context.fillStyle = TARGET_HIGHLIGHTS_V7[style].stroke;
    context.strokeStyle = "#171722";
    context.lineWidth = 2 * camera.zoom;
    context.beginPath();
    context.arc(x, y + 6 * camera.zoom, 9 * camera.zoom, 0, Math.PI * 2);
    context.fill();
    context.stroke();
    context.restore();
  } else {
    // A chosen Tunnel destination is solid brackets in a solid frame. A
    // Hammerer that can ride and a unit a carrier may beam wear the Help
    // mark under their "Ride" and "Beam" badges.
    const chosen = entry.target?.tunnel?.chosen === true;
    drawTargetHighlightV7(
      context,
      { x, y, size: TILE_WIDTH * camera.zoom, zoom: camera.zoom },
      style,
      {
        ...(chosen ? { dash: [], frame: true } : targetVariant(entry.target)),
        highContrast,
        // Bead pulp_wars-2yc.88: the target under the pointer or the
        // keyboard's focus is drawn heavier, with a soft wash.
        emphasis,
      },
    );
    // The Ledger (`pulp_wars-v0uy`): a target that owes the viewer.
    if (entry.target?.collectsDebt === true)
      drawBloodDebtStudsV7(
        context,
        x,
        y,
        TILE_WIDTH * camera.zoom,
        camera.zoom,
        highContrast,
      );
  }
  const target = entry.target;
  // Bead pulp_wars-2yc.81: a label that kills is on the lethal red, with a
  // skull in front of its "KO" (or "Lost", "Shatters").
  const skullBefore = target?.previewSkullBefore ?? [];
  // The label covers the live look's HP bar on the base, so it carries the
  // target's bar with the chunk the attack would take.
  const ownLoss = target?.hpLoss?.find((loss) => loss.role === "TARGET");
  const hpBar =
    ownLoss?.hp === undefined || ownLoss.maxHp === undefined
      ? undefined
      : {
          hp: ownLoss.hp,
          maxHp: ownLoss.maxHp,
          damage: ownLoss.damage,
          alpha: hpLossAlpha,
          highContrast,
        };
  const labelBox = (text: string): PreviewTextBoxV7 => ({
    text,
    fill: skullBefore.length > 0 ? LETHAL_LABEL_FILL_V7 : "#171722dd",
    color: "#fff8df",
    lineBox: 1.8,
    baseline: 1.3,
    ...(skullBefore.length > 0 ? { skullBefore } : {}),
    ...(hpBar === undefined ? {} : { hpBar }),
  });
  const warningBox = (text: string): PreviewTextBoxV7 => ({
    text,
    fill: "#4d3500f2",
    color: "#ffe9a8",
    lineBox: 1.6,
    baseline: 1.2,
  });
  const label =
    target?.previewLabel === undefined ? [] : [labelBox(target.previewLabel)];
  const noteText = [
    target?.previewNote,
    focused ? target?.previewFocusNote : undefined,
  ]
    .filter((part): part is string => part !== undefined && part !== "")
    .join(" · ");
  const note =
    noteText === ""
      ? []
      : [
          {
            text: noteText,
            fill: "#2a1633ee",
            color: "#f3dcff",
            lineBox: 1.6,
            baseline: 1.2,
          },
        ];
  const warnings = [
    ...(target?.previewWarnings ?? []),
    ...(focused ? (target?.previewFocusWarnings ?? []) : []),
  ].map(warningBox);
  const summary =
    warnings.length === 0 || target?.previewWarningSummary === undefined
      ? []
      : [warningBox(target.previewWarningSummary)];
  // Bead pulp_wars-36cf: among other units, one short line (or two shorter
  // ones) in the target's own cell: whether it dies and what comes back.
  const compact = (inCell: "LINE" | "NARROW"): readonly PreviewTextBoxV7[] =>
    target?.previewCompact === undefined
      ? []
      : [{ ...labelBox(target.previewCompact), inCell }];
  const hasCompact = target?.previewCompact !== undefined;
  const shortLabel = target?.previewLabel?.split(" · ")[0];
  // Bead pulp_wars-0ao.12: fullest first. A crowded target falls back to
  // the warnings' one-line summary, then to the label and note, the label,
  // and finally the label's first part, so no preview box covers another.
  // An attack has its short line for that, and takes it as soon as a longer
  // form would cover another unit; under the pointer or the focus it keeps
  // the full text.
  const variants = dedupeStacks([
    [...label, ...note, ...warnings],
    [...label, ...note, ...summary],
    [...label, ...note],
    label,
    ...(hasCompact
      ? [
          [...compact("LINE"), ...(summary.length > 0 ? summary : warnings)],
          compact("LINE"),
          compact("NARROW"),
        ]
      : [shortLabel === undefined ? [] : [labelBox(shortLabel)]]),
  ]);
  if (variants.length > 0)
    defer(() => {
      drawPreviewTextStackV7(
        context,
        x,
        y,
        camera.zoom,
        variants,
        placer,
        hasCompact && !emphasis,
      );
    });
}

/** Drops empty and repeated stacks, keeping the first of each. */
function dedupeStacks(
  stacks: readonly (readonly PreviewTextBoxV7[])[],
): readonly (readonly PreviewTextBoxV7[])[] {
  const seen = new Set<string>();
  return stacks.filter((boxes) => {
    if (boxes.length === 0) return false;
    const key = JSON.stringify(
      boxes.map((box) => [box.text, box.fill, box.inCell]),
    );
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/** Faint area fills and outer edges of the selected unit's ability preview. */
/**
 * The Cultists (bead pulp_wars-mch9.18): the channel's links and unit
 * marks, drawn over the pieces. The rasters of the status icons are asked
 * for only when a unit carries the mark; without one the mark is drawn in
 * code.
 */
function drawCultChannelV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  entries: readonly BoardRenderPlanEntryV7[],
  highContrast: boolean,
  sceneAlpha: number,
  raster:
    | ((
        subject: ArtSubjectV7,
        /** Given for a unit's own art: its owner's colour. */
        owned?: { readonly ownerColor: string | undefined },
      ) => CanvasImageSource | null)
    | null,
): void {
  const centre = (at: CoordV7): { readonly x: number; readonly y: number } => ({
    x: camera.offsetX + at.x * TILE_WIDTH * camera.zoom,
    y: camera.offsetY + at.y * TILE_HEIGHT * camera.zoom,
  });
  let saved = false;
  const begin = (): void => {
    if (saved) return;
    saved = true;
    context.save();
    context.globalAlpha = sceneAlpha;
  };
  for (const entry of entries)
    if (
      entry.kind === "LINK" &&
      entry.cultLink !== undefined &&
      entry.linkTo !== undefined
    ) {
      begin();
      // Bead pulp_wars-mch9.19: a Tentacle's Grab and a taunt's tether.
      if (entry.cultLink.kind === "GRAB")
        drawCultGrabV7(
          context,
          centre(entry.at),
          centre(entry.linkTo),
          camera.zoom,
          { highContrast },
        );
      else if (entry.cultLink.kind === "TAUNT")
        drawCultTauntTetherV7(
          context,
          centre(entry.at),
          centre(entry.linkTo),
          camera.zoom,
          entry.cultLink.preview,
          { highContrast },
        );
      else
        drawCultLinkV7(
          context,
          entry.cultLink,
          centre(entry.at),
          centre(entry.linkTo),
          camera.zoom,
          { highContrast },
        );
    }
  for (const entry of entries)
    if (entry.kind === "UNIT" && entry.cult !== undefined) {
      begin();
      const { x, y } = centre(entry.at);
      const icon = (
        name: "CANDLELIT" | "UNBOUND" | "FURIOUS" | "WARDED",
      ): CanvasImageSource | null =>
        raster === null ? null : raster(`ICON:STATUS:${name}`);
      drawCultUnitMarkersV7(context, entry.cult, x, y, camera.zoom, {
        highContrast,
        art: {
          candlelit: entry.cult.candle === true ? icon("CANDLELIT") : null,
          unbound: entry.cult.unbound === true ? icon("UNBOUND") : null,
          furious: entry.cult.furious === true ? icon("FURIOUS") : null,
          // The warden's shield wall (bead pulp_wars-mch9.43).
          warded: entry.cult.shielded === true ? icon("WARDED") : null,
        },
      });
      // Bead pulp_wars-mch9.19: the rite's badge and a
      // Tentacle's turns; bead pulp_wars-mch9.26: the badge of what a frog
      // was (its portrait, else its sprite; at sea the frog's portrait).
      if (
        entry.cult.ritual !== undefined ||
        entry.cult.frog !== undefined ||
        entry.cult.sinks !== undefined
      ) {
        const frog = entry.cult.frog;
        const frogPicture = (): NonNullable<CultTrickArtV7["frog"]> | null => {
          if (frog === undefined || raster === null) return null;
          if (frog.afloat) {
            const whole = raster(CULT_FROG_PORTRAIT_SUBJECT_V7);
            return whole === null ? null : { image: whole, fit: "portrait" };
          }
          const owned = { ownerColor: entry.ownerColor };
          const portrait = raster(frog.portraitSubject, owned);
          if (portrait !== null) return { image: portrait, fit: "portrait" };
          const sprite = raster(frog.artSubject, owned);
          return sprite === null ? null : { image: sprite, fit: "sprite" };
        };
        drawCultTrickUnitMarkersV7(context, entry.cult, x, y, camera.zoom, {
          highContrast,
          ownerColor: entry.ownerColor,
          art: {
            frog: frogPicture(),
            starfall:
              entry.cult.ritual === "STARFALL" && raster !== null
                ? raster("ICON:ACTION:STARFALL")
                : null,
            summoning:
              entry.cult.ritual === "GREAT_SUMMONING" && raster !== null
                ? raster("ICON:ACTION:GREAT_SUMMONING")
                : null,
          },
        });
      }
    }
  // The countdown of each ritual and the banner of each Cowed city.
  for (const entry of entries)
    if (
      entry.kind === "CULT_MARK" &&
      (entry.cultMark?.kind === "COUNTDOWN" || entry.cultMark?.kind === "COWED")
    ) {
      begin();
      const { x, y } = centre(entry.at);
      // The Cowed banner's shutters are drawn in code at every size (bead
      // `pulp_wars-mch9.24`): the `ICON:STATUS:COWED` raster is not drawn here.
      drawCultOverMarkV7(context, entry.cultMark, x, y, camera.zoom, {
        highContrast,
        banner: COWED_BANNER_V7,
      });
    }
  if (saved) context.restore();
}

/**
 * The Cultists' focus preview this frame shows: the focused target's (an
 * aimed trick's), else the only target's when it has one, else (bead
 * pulp_wars-mch9.43) the focused tile's entry of `focusPreviews`, the join
 * badge's star on a pending Stargazer. Undefined when none applies.
 */
export function focusedCultPreviewV7(
  plan: Pick<BoardRenderPlanV7, "targets" | "focusPreviews">,
  focus: CoordV7 | null,
): CultFocusPreviewV7 | undefined {
  const candidates = plan.targets.filter(
    (target) => target.cultFocus !== undefined,
  );
  const shown =
    (focus === null
      ? undefined
      : candidates.find((target) => same(target.at, focus))) ??
    (plan.targets.length === 1 ? candidates[0] : undefined);
  if (shown?.cultFocus !== undefined) return shown.cultFocus;
  return focus === null
    ? undefined
    : plan.focusPreviews?.find((entry) => same(entry.at, focus))?.cultFocus;
}

function drawAbilityAreasV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  entries: readonly BoardRenderPlanEntryV7[],
): void {
  const areas = entries.filter(
    (entry) =>
      entry.kind === "ABILITY_AREA" && entry.abilityStyle !== undefined,
  );
  if (areas.length === 0) return;
  context.save();
  for (const entry of areas) {
    const style = entry.abilityStyle ?? "WAIL";
    drawAbilityAreaCellV7(
      context,
      camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom,
      camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom,
      camera.zoom,
      style,
    );
    // The warden's chalk ring and a Mass's ooze ring are stroked below,
    // once round.
    if (style === "IDOL_RING" || style === "DRAG_RING") continue;
    context.strokeStyle = abilityAreaStrokeV7(style);
    context.lineWidth = 3 * camera.zoom;
    context.setLineDash([6 * camera.zoom, 4 * camera.zoom]);
    for (const edge of entry.targetEdges ?? [])
      strokeTileEdge(context, camera, entry.at, edge);
  }
  // The warden's chalk ring (bead pulp_wars-mch9.43): always on the board
  // while the idol stands, so a solid chalk line on a dark casing that
  // reads on Grass and on Snow, not a preview's dashes. Every casing goes
  // down before any chalk, so no corner of one cell covers its neighbour's.
  // The Cult redesign's Drag (bead pulp_wars-mch9.44): a Mass's ooze ring
  // the same way, thinner and in the dark teal, so it stays quiet beside a
  // chalk ring and under every preview.
  // (Widths in world units, then their least CSS px.)
  for (const [style, casing, line, leastCasing, leastLine] of [
    ["DRAG_RING", 4.5, 2, 2.5, 1.2],
    ["IDOL_RING", 6, 3, 3, 1.5],
  ] as const) {
    const rings = areas.filter((entry) => entry.abilityStyle === style);
    if (rings.length === 0) continue;
    context.setLineDash([]);
    context.lineCap = "square";
    for (const [stroke, width] of [
      [IDOL_RING_CASING_V7, Math.max(leastCasing, casing * camera.zoom)],
      [abilityAreaStrokeV7(style), Math.max(leastLine, line * camera.zoom)],
    ] as const) {
      context.strokeStyle = stroke;
      context.lineWidth = width;
      for (const entry of rings)
        for (const edge of entry.targetEdges ?? [])
          strokeTileEdge(context, camera, entry.at, edge);
    }
  }
  context.restore();
}

/** The dark casing under the warden's chalk ring. */
export const IDOL_RING_CASING_V7 = "rgba(16, 19, 28, 0.55)";

/**
 * Revision 13 splash preview (Lich and, in Undead matches, Battleship): the
 * ring around the focused attack target and each visible splashed unit's
 * damage, all from the public combat preview.
 */
function drawSplashPreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  focus: CoordV7 | null,
  placer: PreviewLabelPlacerV7,
  defer: (draw: () => void) => void,
  paintLater?: (paint: () => void) => void,
): void {
  const splashTargets = plan.targets.filter(
    (target) => target.family === "ATTACK" && target.splash !== undefined,
  );
  const target =
    (focus === null
      ? undefined
      : splashTargets.find((candidate) => same(candidate.at, focus))) ??
    (splashTargets.length === 1 ? splashTargets[0] : undefined);
  if (target?.splash === undefined) return;
  const x = (at: CoordV7): number =>
    camera.offsetX + at.x * TILE_WIDTH * camera.zoom;
  const y = (at: CoordV7): number =>
    camera.offsetY + at.y * TILE_HEIGHT * camera.zoom;
  const explored = new Set(
    plan.entries
      .filter((entry) => entry.kind === "TERRAIN")
      .map((entry) => coordKey(entry.at)),
  );
  context.save();
  for (let dy = -1; dy <= 1; dy += 1)
    for (let dx = -1; dx <= 1; dx += 1) {
      if (dx === 0 && dy === 0) continue;
      const at = { x: target.at.x + dx, y: target.at.y + dy };
      if (explored.has(coordKey(at)))
        drawAbilityAreaCellV7(context, x(at), y(at), camera.zoom, "SPLASH");
    }
  context.restore();
  for (const item of target.splash)
    drawAbilityTargetV7(
      context,
      x(item.at),
      y(item.at),
      camera.zoom,
      item.friendly === true ? "BLAST_FRIENDLY" : "SPLASH",
      `${item.friendly === true ? "Yours " : ""}−${item.damage}${item.plagued === true ? " · Plague" : ""}`,
      item.dies,
      placer,
      defer,
      paintLater,
    );
}

/**
 * `pulp_wars-1wy.5`: the tiles a Tractor Beam target is drawn crossing, in
 * order: its `pullPath` (one tile, or two for a Heavy Tractor Beam), or its
 * `pullTo` alone; empty for a target that is not pulled.
 */
export function pullPathCellsV7(
  target: Pick<MapCommandTargetV7, "pullTo" | "pullPath">,
): readonly CoordV7[] {
  if (target.pullTo === undefined) return [];
  return target.pullPath !== undefined && target.pullPath.length > 0
    ? target.pullPath
    : [target.pullTo];
}

/**
 * The Martian revision: the focused (or only) Tractor Beam target's pull
 * path and destination, and the focused (or only) attack target's Pierce
 * victim.
 */
function drawMartianFocusPreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  focus: CoordV7 | null,
  placer: PreviewLabelPlacerV7,
  defer: (draw: () => void) => void,
): void {
  const pick = <Target extends MapCommandTargetV7>(
    targets: readonly Target[],
  ): Target | undefined =>
    (focus === null
      ? undefined
      : targets.find((candidate) => same(candidate.at, focus))) ??
    (targets.length === 1 ? targets[0] : undefined);
  const x = (at: CoordV7): number =>
    camera.offsetX + at.x * TILE_WIDTH * camera.zoom;
  const y = (at: CoordV7): number =>
    camera.offsetY + at.y * TILE_HEIGHT * camera.zoom;
  const pull = pick(
    plan.targets.filter((target) => target.pullTo !== undefined),
  );
  if (pull?.pullTo !== undefined) {
    const to = pull.pullTo;
    // `pulp_wars-1wy.5`: every tile the pull crosses. A tile it only
    // crosses (the first of a Heavy Tractor Beam's two) is tinted lighter
    // with a dotted edge; the last is the solid dashed destination.
    const path = pullPathCellsV7(pull);
    context.save();
    for (const [index, cell] of path.entries()) {
      const last = index === path.length - 1;
      drawAbilityAreaCellV7(
        context,
        x(cell),
        y(cell),
        camera.zoom,
        last ? "PULL" : "PULL_STEP",
      );
      context.strokeStyle = abilityAreaStrokeV7("PULL");
      context.lineWidth = (last ? 3 : 2) * camera.zoom;
      context.setLineDash(
        last
          ? [6 * camera.zoom, 4 * camera.zoom]
          : [2 * camera.zoom, 5 * camera.zoom],
      );
      for (const edge of TILE_EDGES)
        strokeTileEdge(context, camera, cell, edge);
    }
    // An arrow from the target through each tile to its destination, with
    // a dot on a tile it only crosses.
    context.setLineDash([]);
    context.lineWidth = 4 * camera.zoom;
    context.lineCap = "round";
    context.lineJoin = "round";
    const before = path.at(-2) ?? pull.at;
    const fromX = x(before);
    const fromY = y(before);
    const toX = x(to);
    const toY = y(to);
    const length = Math.hypot(toX - fromX, toY - fromY) || 1;
    const ux = (toX - fromX) / length;
    const uy = (toY - fromY) / length;
    const tipX = toX - ux * 24 * camera.zoom;
    const tipY = toY - uy * 24 * camera.zoom;
    const first = path[0] ?? to;
    const startLength =
      Math.hypot(x(first) - x(pull.at), y(first) - y(pull.at)) || 1;
    context.beginPath();
    context.moveTo(
      x(pull.at) + ((x(first) - x(pull.at)) / startLength) * 30 * camera.zoom,
      y(pull.at) + ((y(first) - y(pull.at)) / startLength) * 30 * camera.zoom,
    );
    for (const cell of path.slice(0, -1)) context.lineTo(x(cell), y(cell));
    context.lineTo(tipX, tipY);
    context.stroke();
    context.fillStyle = abilityAreaStrokeV7("PULL");
    for (const cell of path.slice(0, -1)) {
      context.beginPath();
      context.arc(x(cell), y(cell), 7 * camera.zoom, 0, Math.PI * 2);
      context.fill();
    }
    context.beginPath();
    context.moveTo(tipX, tipY);
    context.lineTo(
      tipX - ux * 14 * camera.zoom - uy * 10 * camera.zoom,
      tipY - uy * 14 * camera.zoom + ux * 10 * camera.zoom,
    );
    context.moveTo(tipX, tipY);
    context.lineTo(
      tipX - ux * 14 * camera.zoom + uy * 10 * camera.zoom,
      tipY - uy * 14 * camera.zoom - ux * 10 * camera.zoom,
    );
    context.stroke();
    context.restore();
  }
  const pierce = pick(
    plan.targets.filter(
      (target) => target.family === "ATTACK" && target.pierce !== undefined,
    ),
  )?.pierce;
  if (pierce !== undefined)
    drawAbilityTargetV7(
      context,
      x(pierce.at),
      y(pierce.at),
      camera.zoom,
      pierce.friendly ? "BLAST_FRIENDLY" : "PIERCE",
      pierce.label,
      pierce.lethal,
      placer,
      defer,
    );
}

/**
 * The giants' signatures (`pulp_wars-w49.32`): the focused (or only)
 * target's other victims: the unit behind a crushed defender, or the
 * enemies an Overstride Move tramples, each with its damage.
 */
function drawGiantFocusPreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  focus: CoordV7 | null,
  placer: PreviewLabelPlacerV7,
  defer: (draw: () => void) => void,
): void {
  const hitting = plan.targets.filter(
    (target) => target.giantHits !== undefined,
  );
  if (hitting.length === 0) return;
  const target =
    (focus === null
      ? undefined
      : hitting.find((candidate) => same(candidate.at, focus))) ??
    (hitting.length === 1 ? hitting[0] : undefined);
  for (const victim of target?.giantHits ?? [])
    drawAbilityTargetV7(
      context,
      camera.offsetX + victim.at.x * TILE_WIDTH * camera.zoom,
      camera.offsetY + victim.at.y * TILE_HEIGHT * camera.zoom,
      camera.zoom,
      "BLAST",
      victim.label,
      victim.lethal,
      placer,
      defer,
    );
}

/**
 * The chain lightning (`pulp_wars-737.22`): the focused (or only) Zap
 * target's possible first jumps, each unit next to it shaded lightly and
 * outlined dashed in the arc's white; one of the viewer's side (the zapper
 * included) in the friendly-fire yellow with the hazard band.
 */
function drawZapChainFocusPreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  focus: CoordV7 | null,
): void {
  const zaps = plan.targets.filter(
    (target) => target.family === "ZAP" && target.zapChain !== undefined,
  );
  const target =
    (focus === null
      ? undefined
      : zaps.find((candidate) => same(candidate.at, focus))) ??
    (zaps.length === 1 ? zaps[0] : undefined);
  for (const next of target?.zapChain ?? []) {
    const cx = camera.offsetX + next.at.x * TILE_WIDTH * camera.zoom;
    const cy = camera.offsetY + next.at.y * TILE_HEIGHT * camera.zoom;
    const style = next.own ? "BLAST_FRIENDLY" : "ZAP_CHAIN";
    drawAbilityAreaCellV7(context, cx, cy, camera.zoom, style);
    context.save();
    context.strokeStyle = abilityAreaStrokeV7(style);
    context.lineWidth = 2 * camera.zoom;
    context.setLineDash([3 * camera.zoom, 4 * camera.zoom]);
    for (const edge of TILE_EDGES)
      strokeTileEdge(context, camera, next.at, edge);
    if (next.own) {
      // The friendly-fire hazard band, as a blast's on an own unit.
      context.strokeStyle = "#1b1b1f";
      context.lineDashOffset = 3.5 * camera.zoom;
      for (const edge of TILE_EDGES)
        strokeTileEdge(context, camera, next.at, edge);
    }
    context.restore();
  }
}

/**
 * The Ice Folk revision: the focused (or only) attack target's Sweep flank
 * victims, each with its damage. Ice Folk Freeze (`pulp_wars-w49.38`): the
 * focused Move tile's Cold Aura (each enemy a Frost Giant's Move there
 * freezes), and the focused (or chosen) Stampede: its line, the tiles the
 * Mammoth enters, its hits with their damage, each shove, and the stop.
 */
function drawIceFolkFocusPreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  focus: CoordV7 | null,
  placer: PreviewLabelPlacerV7,
  defer: (draw: () => void) => void,
  highContrast = false,
): void {
  const x = (at: CoordV7): number =>
    camera.offsetX + at.x * TILE_WIDTH * camera.zoom;
  const y = (at: CoordV7): number =>
    camera.offsetY + at.y * TILE_HEIGHT * camera.zoom;
  const focused = <Target extends MapCommandTargetV7>(
    targets: readonly Target[],
  ): Target | undefined =>
    (focus === null
      ? undefined
      : targets.find((candidate) => same(candidate.at, focus))) ??
    (targets.length === 1 ? targets[0] : undefined);
  const sweeping = plan.targets.filter(
    (target) => target.family === "ATTACK" && target.sweep !== undefined,
  );
  for (const victim of focused(sweeping)?.sweep ?? [])
    drawAbilityTargetV7(
      context,
      x(victim.at),
      y(victim.at),
      camera.zoom,
      "SWEEP",
      victim.label,
      victim.lethal,
      placer,
      defer,
    );
  const freezing = plan.targets.filter(
    (target) => target.coldWake !== undefined,
  );
  const wake = focused(freezing)?.coldWake;
  for (const at of wake?.ring ?? [])
    drawAbilityAreaCellV7(context, x(at), y(at), camera.zoom, "FREEZE");
  for (const at of wake?.units ?? [])
    drawAbilityTargetV7(
      context,
      x(at),
      y(at),
      camera.zoom,
      "FROZEN",
      "Freeze",
      false,
      placer,
      defer,
    );
  const charging = plan.targets.filter(
    (target) => target.stampede !== undefined,
  );
  const chosen =
    (focus === null
      ? undefined
      : charging.find((candidate) => same(candidate.at, focus))) ??
    charging.find((candidate) => candidate.stampede?.chosen === true) ??
    (charging.length === 1 ? charging[0] : undefined);
  const stampede = chosen?.stampede;
  if (stampede === undefined) return;
  context.save();
  // The line: the tiles it enters filled in tusk cream, the rest of the
  // line (past a stop) outlined only, dotted.
  for (const cell of stampede.line) {
    const entered = stampede.path.some((step) => same(step, cell));
    if (entered)
      drawAbilityAreaCellV7(context, x(cell), y(cell), camera.zoom, "STAMPEDE");
    context.strokeStyle = abilityAreaStrokeV7("STAMPEDE");
    context.lineWidth = (entered ? 2.5 : 2) * camera.zoom;
    context.setLineDash(
      entered
        ? [6 * camera.zoom, 4 * camera.zoom]
        : [2 * camera.zoom, 5 * camera.zoom],
    );
    for (const edge of TILE_EDGES) strokeTileEdge(context, camera, cell, edge);
  }
  // Each shove's side tile, outlined.
  context.setLineDash([3 * camera.zoom, 4 * camera.zoom]);
  context.lineWidth = 2 * camera.zoom;
  context.strokeStyle = abilityAreaStrokeV7("STAMPEDE_SHOVE");
  for (const hit of stampede.hits)
    if (hit.shovedTo !== null) {
      drawAbilityAreaCellV7(
        context,
        x(hit.shovedTo),
        y(hit.shovedTo),
        camera.zoom,
        "STAMPEDE_SHOVE",
      );
      for (const edge of TILE_EDGES)
        strokeTileEdge(context, camera, hit.shovedTo, edge);
    }
  context.setLineDash([]);
  const point = (at: CoordV7) => ({ x: x(at), y: y(at) });
  const stopIndex = stampede.path.length;
  const stopTile = stampede.stopped ? stampede.line[stopIndex] : undefined;
  drawStampedeArrowsV7(
    context,
    camera.zoom,
    {
      from: point(stampede.from),
      end: stampede.path.length === 0 ? null : point(stampede.end),
      shoves: stampede.hits.flatMap((hit) =>
        hit.shovedTo === null
          ? []
          : [{ from: point(hit.at), to: point(hit.shovedTo) }],
      ),
      stop: stopTile === undefined ? null : point(stopTile),
      stopFrom: stopTile === undefined ? null : point(stampede.end),
    },
    highContrast,
  );
  context.restore();
  for (const hit of stampede.hits)
    drawAbilityTargetV7(
      context,
      x(hit.at),
      y(hit.at),
      camera.zoom,
      "STAMPEDE",
      hit.blocks ? `${hit.label} · stops` : hit.label,
      hit.lethal,
      placer,
      defer,
    );
}

/**
 * Map curiosities round 2 (bead pulp_wars-737.16, section 34.1): each gate
 * Move target's exit, outlined in the gate's pale light with "Exit"; when
 * the exit holds a unit, an arrow to the tile it is shoved to ("Shoved"),
 * or the exit greyed and crossed ("Blocked": the mover would stay on its
 * gate). A unit near a gate has at most a couple of gate targets, and the
 * exit is usually far away, so every one is drawn, not only the focused.
 */
function drawGatePreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  placer: PreviewLabelPlacerV7,
  defer: (draw: () => void) => void,
): void {
  const gates = plan.targets.filter((target) => target.gate !== undefined);
  if (gates.length === 0) return;
  const point = (at: CoordV7): { readonly x: number; readonly y: number } => ({
    x: camera.offsetX + at.x * TILE_WIDTH * camera.zoom,
    y: camera.offsetY + at.y * TILE_HEIGHT * camera.zoom,
  });
  const drawn = new Set<string>();
  for (const target of gates) {
    const gate = target.gate;
    if (gate === undefined || drawn.has(coordKey(gate.exit))) continue;
    drawn.add(coordKey(gate.exit));
    const exit = point(gate.exit);
    const style = gate.blocked ? "GATE_BLOCKED" : "GATE_EXIT";
    drawAbilityAreaCellV7(context, exit.x, exit.y, camera.zoom, style);
    drawAbilityTargetV7(
      context,
      exit.x,
      exit.y,
      camera.zoom,
      style,
      gate.blocked ? GATE_BLOCKED_LABEL_V7 : GATE_EXIT_LABEL_V7,
      false,
      placer,
      defer,
    );
    if (gate.blocked) {
      context.save();
      context.strokeStyle = abilityAreaStrokeV7("GATE_BLOCKED");
      context.lineWidth = 5 * camera.zoom;
      context.lineCap = "round";
      const arm = 22 * camera.zoom;
      context.beginPath();
      context.moveTo(exit.x - arm, exit.y - arm);
      context.lineTo(exit.x + arm, exit.y + arm);
      context.moveTo(exit.x + arm, exit.y - arm);
      context.lineTo(exit.x - arm, exit.y + arm);
      context.stroke();
      context.restore();
      continue;
    }
    if (gate.displaceTo === null) continue;
    const to = point(gate.displaceTo);
    drawAbilityAreaCellV7(context, to.x, to.y, camera.zoom, "GATE_SHOVE");
    drawAbilityTargetV7(
      context,
      to.x,
      to.y,
      camera.zoom,
      "GATE_SHOVE",
      GATE_SHOVED_LABEL_V7,
      false,
      placer,
      defer,
    );
    // A short arrow from the occupant to where it is shoved.
    const length = Math.hypot(to.x - exit.x, to.y - exit.y) || 1;
    const ux = (to.x - exit.x) / length;
    const uy = (to.y - exit.y) / length;
    const fromX = exit.x + ux * 30 * camera.zoom;
    const fromY = exit.y + uy * 30 * camera.zoom;
    const tipX = to.x - ux * 26 * camera.zoom;
    const tipY = to.y - uy * 26 * camera.zoom;
    context.save();
    context.strokeStyle = abilityAreaStrokeV7("GATE_SHOVE");
    context.lineWidth = 4 * camera.zoom;
    context.lineCap = "round";
    context.lineJoin = "round";
    context.beginPath();
    context.moveTo(fromX, fromY);
    context.lineTo(tipX, tipY);
    context.moveTo(tipX, tipY);
    context.lineTo(
      tipX - ux * 12 * camera.zoom - uy * 9 * camera.zoom,
      tipY - uy * 12 * camera.zoom + ux * 9 * camera.zoom,
    );
    context.moveTo(tipX, tipY);
    context.lineTo(
      tipX - ux * 12 * camera.zoom + uy * 9 * camera.zoom,
      tipY - uy * 12 * camera.zoom - ux * 9 * camera.zoom,
    );
    context.stroke();
    context.restore();
  }
}

/**
 * The Candy revision (section 15.1): the focused (or only) attack target's
 * Bounce: a springy arrow from the attacker to the tile it is bounced back
 * to (outlined), or a short one ending in a cross when the Bounce is
 * blocked.
 */
function drawCandyFocusPreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  focus: CoordV7 | null,
  highContrast: boolean,
): void {
  const bouncing = plan.targets.filter(
    (target) => target.family === "ATTACK" && target.bounce !== undefined,
  );
  const target =
    (focus === null
      ? undefined
      : bouncing.find((candidate) => same(candidate.at, focus))) ??
    (bouncing.length === 1 ? bouncing[0] : undefined);
  const bounce = target?.bounce;
  if (target === undefined || bounce === undefined) return;
  const point = (at: CoordV7): { readonly x: number; readonly y: number } => ({
    x: camera.offsetX + at.x * TILE_WIDTH * camera.zoom,
    y: camera.offsetY + at.y * TILE_HEIGHT * camera.zoom,
  });
  const from = point(bounce.from);
  const defender = point(target.at);
  if (bounce.to !== null) {
    context.save();
    // The Candy faction's cotton-candy pink (a preview, not a target).
    context.strokeStyle = "#ffb8d8";
    context.lineWidth = 3 * camera.zoom;
    context.setLineDash([6 * camera.zoom, 4 * camera.zoom]);
    for (const edge of TILE_EDGES)
      strokeTileEdge(context, camera, bounce.to, edge);
    context.restore();
  }
  drawCandyBounceArrowV7(
    context,
    from,
    bounce.to === null ? null : point(bounce.to),
    { x: from.x - defender.x, y: from.y - defender.y },
    camera.zoom,
    highContrast,
  );
}

/**
 * The Candy redesign (section 14): the hop of the focused Move (or of the
 * only hopping one), an arc from the take-off tile over the jumped tile to
 * the landing.
 */
function drawHopPreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  focus: CoordV7 | null,
  highContrast: boolean,
): void {
  const hopping = plan.targets.filter((target) => target.hop !== undefined);
  if (hopping.length === 0) return;
  const target =
    (focus === null
      ? undefined
      : hopping.find((candidate) => same(candidate.at, focus))) ??
    (hopping.length === 1 ? hopping[0] : undefined);
  const hop = target?.hop;
  if (hop === undefined) return;
  const point = (at: CoordV7): { readonly x: number; readonly y: number } => ({
    x: camera.offsetX + at.x * TILE_WIDTH * camera.zoom,
    y: camera.offsetY + at.y * TILE_HEIGHT * camera.zoom,
  });
  drawCandyHopArcV7(
    context,
    point(hop.from),
    point(hop.over),
    point(hop.to),
    camera.zoom,
    highContrast,
  );
}

/**
 * The Vampire and Banshee rework (`pulp_wars-iqhp`): the Bat Escape
 * flights, as arcs from the Vampire to the landing. Every flight that
 * passes over a unit is drawn faintly, so the flying reach reads as such;
 * the focused landing's flight (or the only one) is drawn last at full
 * weight with its bat.
 */
function drawBatEscapePreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  focus: CoordV7 | null,
  highContrast: boolean,
): void {
  const flights = plan.targets.filter(
    (target) => target.batEscape !== undefined,
  );
  if (flights.length === 0) return;
  const point = (at: CoordV7): { readonly x: number; readonly y: number } => ({
    x: camera.offsetX + at.x * TILE_WIDTH * camera.zoom,
    y: camera.offsetY + at.y * TILE_HEIGHT * camera.zoom,
  });
  const focused =
    (focus === null
      ? undefined
      : flights.find((candidate) => same(candidate.at, focus))) ??
    (flights.length === 1 ? flights[0] : undefined);
  for (const target of flights) {
    const flight = target.batEscape;
    if (target === focused || flight === undefined || flight.over.length === 0)
      continue;
    drawBatFlightArcV7(context, point(flight.from), point(target.at), {
      zoom: camera.zoom,
      prominent: false,
      highContrast,
    });
  }
  const flight = focused?.batEscape;
  if (focused !== undefined && flight !== undefined)
    drawBatFlightArcV7(context, point(flight.from), point(focused.at), {
      zoom: camera.zoom,
      prominent: true,
      highContrast,
    });
}

/**
 * The Dwarf revision: the focused (or only) attack target's Knockback
 * destination (an arrow to it, or a cross when the push is blocked), and the
 * focused Tunnel destination's eruption forecast (the ring, each visible
 * hostile unit on the ground "if they stay", and the Field Defense it will
 * undermine).
 */
/**
 * `pulp_wars-befg`: the Whirl preview of a Whirligig, once per view (every
 * attack target of one Whirligig shares the same hit set).
 */
const WHIRL_PREVIEW_CACHE_V7 = new WeakMap<
  PlayerViewV7,
  Map<UnitId, ReturnType<typeof whirlAttackPreviewV7>>
>();

function cachedWhirlAttackPreviewV7(
  view: PlayerViewV7,
  unitId: UnitId,
): ReturnType<typeof whirlAttackPreviewV7> {
  let byUnit = WHIRL_PREVIEW_CACHE_V7.get(view);
  if (byUnit === undefined) {
    byUnit = new Map();
    WHIRL_PREVIEW_CACHE_V7.set(view, byUnit);
  }
  if (!byUnit.has(unitId))
    byUnit.set(unitId, whirlAttackPreviewV7(view, unitId));
  return byUnit.get(unitId) ?? null;
}

/**
 * `pulp_wars-befg`: a Whirligig's attack hits every unit next to it, so
 * while it aims (any of its attack targets on the board) the eight tiles
 * round it are shaded in the Whirl's steam copper and every unit it hits
 * that is not itself an attack target is marked: an own or allied unit as
 * a hazard-striped warning ("Yours −8"), any other with its damage. The
 * hit set is the same whichever enemy is the target, so it shows without
 * a focus too.
 */
function drawWhirlAttackPreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  focus: CoordV7 | null,
  placer: PreviewLabelPlacerV7,
  defer: (draw: () => void) => void,
  paintLater?: (paint: () => void) => void,
): void {
  const whirls = plan.targets.filter(
    (target) => target.family === "ATTACK" && target.whirl !== undefined,
  );
  const target =
    (focus === null
      ? undefined
      : whirls.find((candidate) => same(candidate.at, focus))) ?? whirls[0];
  if (target?.whirl === undefined) return;
  const { center, hits } = target.whirl;
  const x = (at: CoordV7): number =>
    camera.offsetX + at.x * TILE_WIDTH * camera.zoom;
  const y = (at: CoordV7): number =>
    camera.offsetY + at.y * TILE_HEIGHT * camera.zoom;
  const explored = new Set(
    plan.entries
      .filter((entry) => entry.kind === "TERRAIN")
      .map((entry) => coordKey(entry.at)),
  );
  context.save();
  for (let dy = -1; dy <= 1; dy += 1)
    for (let dx = -1; dx <= 1; dx += 1) {
      if (dx === 0 && dy === 0) continue;
      const at = { x: center.x + dx, y: center.y + dy };
      if (explored.has(coordKey(at)))
        drawAbilityAreaCellV7(context, x(at), y(at), camera.zoom, "WHIRL");
    }
  context.restore();
  const attackTiles = new Set(
    whirls.map((candidate) => coordKey(candidate.at)),
  );
  for (const hit of hits) {
    if (attackTiles.has(coordKey(hit.at))) continue;
    drawAbilityTargetV7(
      context,
      x(hit.at),
      y(hit.at),
      camera.zoom,
      hit.friendly ? "BLAST_FRIENDLY" : "WHIRL",
      `${hit.friendly ? "Yours " : ""}${hit.label}`,
      hit.dies,
      placer,
      defer,
      paintLater,
    );
  }
}

function drawDwarfFocusPreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  focus: CoordV7 | null,
  placer: PreviewLabelPlacerV7,
  defer: (draw: () => void) => void,
): void {
  const pick = <Target extends MapCommandTargetV7>(
    targets: readonly Target[],
  ): Target | undefined =>
    (focus === null
      ? undefined
      : targets.find((candidate) => same(candidate.at, focus))) ??
    (targets.length === 1 ? targets[0] : undefined);
  const x = (at: CoordV7): number =>
    camera.offsetX + at.x * TILE_WIDTH * camera.zoom;
  const y = (at: CoordV7): number =>
    camera.offsetY + at.y * TILE_HEIGHT * camera.zoom;
  const knock = pick(
    plan.targets.filter(
      (target) => target.family === "ATTACK" && target.knockback !== undefined,
    ),
  );
  if (knock?.knockback !== undefined) {
    const to = knock.knockback.to;
    const blocked = knock.knockback.blocked;
    context.save();
    context.strokeStyle = abilityAreaStrokeV7(blocked ? "BOMBED" : "TUNNEL");
    context.lineCap = "round";
    if (!blocked) {
      drawAbilityAreaCellV7(context, x(to), y(to), camera.zoom, "TUNNEL");
      context.lineWidth = 3 * camera.zoom;
      context.setLineDash([6 * camera.zoom, 4 * camera.zoom]);
      for (const edge of TILE_EDGES) strokeTileEdge(context, camera, to, edge);
      context.setLineDash([]);
    }
    // A short arrow from the target toward where it is knocked.
    context.lineWidth = 4 * camera.zoom;
    const fromX = x(knock.at);
    const fromY = y(knock.at);
    const length = Math.hypot(x(to) - fromX, y(to) - fromY) || 1;
    const ux = (x(to) - fromX) / length;
    const uy = (y(to) - fromY) / length;
    const reach = blocked ? 52 * camera.zoom : length - 24 * camera.zoom;
    const tipX = fromX + ux * Math.max(30 * camera.zoom, reach);
    const tipY = fromY + uy * Math.max(30 * camera.zoom, reach);
    context.beginPath();
    context.moveTo(
      fromX + ux * 30 * camera.zoom,
      fromY + uy * 30 * camera.zoom,
    );
    context.lineTo(tipX, tipY);
    if (blocked) {
      // A cross at the arrow's end: the push is blocked.
      const s = 8 * camera.zoom;
      context.moveTo(tipX - s, tipY - s);
      context.lineTo(tipX + s, tipY + s);
      context.moveTo(tipX + s, tipY - s);
      context.lineTo(tipX - s, tipY + s);
    } else {
      context.moveTo(tipX, tipY);
      context.lineTo(
        tipX - ux * 14 * camera.zoom - uy * 10 * camera.zoom,
        tipY - uy * 14 * camera.zoom + ux * 10 * camera.zoom,
      );
      context.moveTo(tipX, tipY);
      context.lineTo(
        tipX - ux * 14 * camera.zoom + uy * 10 * camera.zoom,
        tipY - uy * 14 * camera.zoom - ux * 10 * camera.zoom,
      );
    }
    context.stroke();
    context.restore();
  }
  // The focused Tunnel destination's forecast, else the chosen one's
  // (bead pulp_wars-78i.9).
  const tunnel =
    pick(plan.targets.filter((target) => target.eruption !== undefined)) ??
    plan.targets.find((target) => target.tunnel?.chosen === true);
  const eruption = tunnel?.eruption;
  if (eruption !== undefined) {
    drawEruptionRingV7(
      context,
      { x: x(eruption.at), y: y(eruption.at) },
      TILE_WIDTH * camera.zoom,
    );
    for (const at of eruption.undermines)
      drawAbilityAreaCellV7(context, x(at), y(at), camera.zoom, "ERUPTION");
    for (const target of eruption.targets)
      drawAbilityTargetV7(
        context,
        x(target.at),
        y(target.at),
        camera.zoom,
        "ERUPTION",
        target.label,
        target.lethal,
        placer,
        defer,
      );
  }
}

/**
 * Revision 17: the death-blast chain of the focused attack target (or of
 * the only attack target with one): blast areas and hit labels.
 */
function drawAttackBlastPreviewV7(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  plan: BoardRenderPlanV7,
  focus: CoordV7 | null,
  placer: PreviewLabelPlacerV7,
  defer: (draw: () => void) => void,
  paintLater?: (paint: () => void) => void,
): void {
  const blastTargets = plan.targets.filter(
    (target) => target.family === "ATTACK" && target.blast !== undefined,
  );
  const target =
    (focus === null
      ? undefined
      : blastTargets.find((candidate) => same(candidate.at, focus))) ??
    (blastTargets.length === 1 ? blastTargets[0] : undefined);
  const blast = target?.blast;
  if (blast === undefined) return;
  const x = (at: CoordV7): number =>
    camera.offsetX + at.x * TILE_WIDTH * camera.zoom;
  const y = (at: CoordV7): number =>
    camera.offsetY + at.y * TILE_HEIGHT * camera.zoom;
  const area = new Set(blast.area.map(coordKey));
  context.save();
  context.strokeStyle = abilityAreaStrokeV7("BLAST");
  context.lineWidth = 3 * camera.zoom;
  context.setLineDash([6 * camera.zoom, 4 * camera.zoom]);
  for (const at of blast.area) {
    drawAbilityAreaCellV7(context, x(at), y(at), camera.zoom, "BLAST");
    for (const edge of TILE_EDGES)
      if (!area.has(coordKey(neighborAcross(at, edge))))
        strokeTileEdge(context, camera, at, edge);
  }
  context.restore();
  for (const cell of blast.cells)
    drawAbilityTargetV7(
      context,
      x(cell.at),
      y(cell.at),
      camera.zoom,
      cell.friendly ? "BLAST_FRIENDLY" : "BLAST",
      cell.label,
      cell.lethal,
      placer,
      defer,
      paintLater,
    );
}

function strokeTileEdge(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  at: CoordV7,
  edge: TileEdge,
): void {
  const x = camera.offsetX + at.x * TILE_WIDTH * camera.zoom;
  const y = camera.offsetY + at.y * TILE_HEIGHT * camera.zoom;
  const half = (TILE_WIDTH * camera.zoom) / 2;
  const endpoints: Readonly<
    Record<TileEdge, readonly [number, number, number, number]>
  > = {
    NORTH: [x - half, y - half, x + half, y - half],
    EAST: [x + half, y - half, x + half, y + half],
    SOUTH: [x + half, y + half, x - half, y + half],
    WEST: [x - half, y + half, x - half, y - half],
  };
  const [fromX, fromY, toX, toY] = endpoints[edge];
  context.beginPath();
  context.moveTo(fromX, fromY);
  context.lineTo(toX, toY);
  context.stroke();
}

function drawTerritoryBoundary(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  entry: BoardRenderPlanEntryV7,
  roadCells: ReadonlySet<string>,
): void {
  if (entry.edge === undefined) return;
  context.save();
  const zoom = camera.zoom;
  const selected = entry.boundaryStyle === "CITY";
  const [dx, dy] =
    entry.edge === "NORTH"
      ? [0, -1]
      : entry.edge === "SOUTH"
        ? [0, 1]
        : entry.edge === "WEST"
          ? [-1, 0]
          : [1, 0];
  if (
    roadCells.has(`${entry.at.x},${entry.at.y}`) &&
    roadCells.has(`${entry.at.x + dx},${entry.at.y + dy}`)
  ) {
    // Two public Road cells leave a small crossing through the contour.
    const x = camera.offsetX + (entry.at.x + dx / 2) * TILE_WIDTH * zoom;
    const y = camera.offsetY + (entry.at.y + dy / 2) * TILE_HEIGHT * zoom;
    const size = TILE_WIDTH * zoom;
    context.beginPath();
    context.rect(x - size, y - size, size * 2, size * 2);
    context.rect(x - 12 * zoom, y - 12 * zoom, 24 * zoom, 24 * zoom);
    context.clip("evenodd");
  }
  context.lineCap = "butt";
  const shared = entry.counterpartOwnerColor !== undefined;
  context.setLineDash(
    selected && !shared
      ? []
      : shared
        ? [12 * zoom, 4 * zoom]
        : [20 * zoom, 12 * zoom],
  );
  // Four periods per square side, with gaps at corners and Road midpoints.
  context.lineDashOffset = selected && !shared ? 0 : -6 * zoom;
  context.strokeStyle = "#243633";
  context.lineWidth = (selected ? 9 : 8) * zoom;
  strokeTileEdge(context, camera, entry.at, entry.edge);
  context.strokeStyle = entry.ownerColor ?? "#fff6b0";
  context.lineWidth = (selected ? 5 : 4) * zoom;
  if (shared) context.setLineDash([12 * zoom, 20 * zoom]);
  strokeTileEdge(context, camera, entry.at, entry.edge);
  if (entry.counterpartOwnerColor !== undefined) {
    context.strokeStyle = entry.counterpartOwnerColor;
    context.lineDashOffset = -22 * zoom;
    strokeTileEdge(context, camera, entry.at, entry.edge);
  }
  context.restore();
}

function drawPublicLink(
  context: CanvasRenderingContext2D,
  camera: CameraState,
  entry: BoardRenderPlanEntryV7,
): void {
  if (entry.linkTo === undefined) return;
  const x = camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom;
  const y = camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom;
  const toX = camera.offsetX + entry.linkTo.x * TILE_WIDTH * camera.zoom;
  const toY = camera.offsetY + entry.linkTo.y * TILE_HEIGHT * camera.zoom;
  context.save();
  context.setLineDash([7 * camera.zoom, 5 * camera.zoom]);
  context.beginPath();
  context.moveTo(x, y - 22 * camera.zoom);
  context.lineTo(toX, toY - 22 * camera.zoom);
  // Sea routes over ice only (`pulp_wars-dy2b`, 7r138): an Ice Folk sea
  // link runs over pale ice, where the light dash alone was hard to see,
  // so a sea link's dashes get a dark casing (readable on ice and water).
  if (entry.label === "SEA_ROUTE") {
    context.strokeStyle = "#0b2e4a";
    context.lineWidth = 7 * camera.zoom;
    context.stroke();
  }
  context.strokeStyle = entry.label === "ARMED" ? "#ffd34e" : "#71cfef";
  context.lineWidth = 3 * camera.zoom;
  context.stroke();
  context.restore();
}

function tacticalLinkExclusionRect(
  entry: BoardRenderPlanEntryV7,
  camera: CameraState,
): {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
} | null {
  const x = camera.offsetX + entry.at.x * TILE_WIDTH * camera.zoom;
  const y = camera.offsetY + entry.at.y * TILE_HEIGHT * camera.zoom;
  if (entry.kind === "STATUS") {
    const slot = entry.attachmentSlot ?? 0;
    const size = 26 * camera.zoom;
    return {
      x: x + (30 - slot * 24) * camera.zoom - size / 2,
      y: y - 39 * camera.zoom - size / 2,
      width: size,
      height: size,
    };
  }
  if (entry.kind !== "UNIT" && entry.kind !== "CITY") return null;
  const sprite = anchoredDestinationRect(
    { x, y },
    camera.zoom,
    geometryFor(entry),
  );
  const annotationLeft = x - 34 * camera.zoom;
  const annotationTop = y + 10 * camera.zoom;
  const annotationRight = x + 34 * camera.zoom;
  const annotationBottom = y + 36 * camera.zoom;
  const padding = 3 * camera.zoom;
  const left = Math.min(sprite.x, annotationLeft) - padding;
  const top = Math.min(sprite.y, annotationTop) - padding;
  const right = Math.max(sprite.x + sprite.width, annotationRight) + padding;
  const bottom = Math.max(sprite.y + sprite.height, annotationBottom) + padding;
  return { x: left, y: top, width: right - left, height: bottom - top };
}

/** The board with no art at all: every subject is drawn in code. */
const NO_BOARD_ART_V7: ChibiBoardArtV7 = {
  resolve: () => ({ kind: "MISSING" }),
};

/**
 * Revision 13 ability previews for the selected own unit, from the exact
 * public previews: the Wail radius with per-target damage, the Graves that
 * Raise Dead raises, and the Devour heal. Nothing is added unless the
 * command is offered, so Human-only matches never reach this output.
 */
function addAbilityPreviews(
  entries: BoardRenderPlanEntryV7[],
  view: PlayerViewV7,
  commands: readonly CommandV7[],
  selectedUnitId: number,
  /** The unit's area support button that is hovered or focused. */
  areaSupportFocus: AreaSupportFocusV7["kind"] | null = null,
): void {
  const unitId = view.units.find((unit) => unit.id === selectedUnitId)?.id;
  if (unitId === undefined) return;
  const offered = (kind: CommandV7["kind"]): boolean =>
    commands.some(
      (command) =>
        command.kind === kind &&
        "unitId" in command &&
        command.unitId === unitId,
    );
  if (offered("WAIL")) {
    const preview = previewWailV7(view, unitId);
    if (preview !== null) {
      const area = new Set<string>();
      for (let dy = -WAIL_RADIUS_V7; dy <= WAIL_RADIUS_V7; dy += 1)
        for (let dx = -WAIL_RADIUS_V7; dx <= WAIL_RADIUS_V7; dx += 1) {
          const at = { x: preview.at.x + dx, y: preview.at.y + dy };
          if (
            at.x < 0 ||
            at.y < 0 ||
            at.x >= view.board.width ||
            at.y >= view.board.height ||
            view.board.tiles[at.y * view.board.width + at.x]?.explored !== true
          )
            continue;
          area.add(coordKey(at));
        }
      for (const key of [...area].sort()) {
        const [x = 0, y = 0] = key.split(",").map(Number);
        const at = { x, y };
        entries.push({
          key: `ability-area:WAIL:${key}`,
          kind: "ABILITY_AREA",
          layer: 7,
          at,
          abilityStyle: "WAIL",
          targetEdges: TILE_EDGES.filter(
            (edge) => !area.has(coordKey(neighborAcross(at, edge))),
          ),
        });
      }
      for (const target of preview.targets)
        entries.push({
          key: `ability-target:WAIL:${target.unitId}`,
          kind: "ABILITY_TARGET",
          layer: 7.5,
          at: target.at,
          abilityStyle: "WAIL",
          // A hidden Blizzard's caveat (Ice Folk) marks the damage "?".
          label: wailTargetLabelV7(target),
          lethal: target.dies,
        });
    }
  }
  if (offered("RAISE_DEAD")) {
    const preview = previewRaiseDeadV7(view, unitId);
    for (const at of preview?.graves ?? [])
      entries.push({
        key: `ability-target:RAISE:${at.x},${at.y}`,
        kind: "ABILITY_TARGET",
        layer: 7.5,
        at,
        abilityStyle: "RAISE",
        label: "Rise",
      });
  }
  // Bead pulp_wars-621: an area support marks every unit it would affect
  // with the Help ring, in every match (docs/ui/BOARD_TARGETING.md section
  // 2.1). Tend Wounded (a Dwarf Engineer's Repair)
  // carries the exact heal or cure of the public
  // preview: quiet while the healer is selected, prominent while its
  // button is hovered or focused. They step aside for a hovered Rally.
  if (offered("TEND_WOUNDED") && areaSupportFocus !== "RALLY") {
    const areaSupport: AreaSupportWeightV7 =
      areaSupportFocus === "TEND_WOUNDED" ? "PROMINENT" : "QUIET";
    const preview = previewTendWoundedV7(view, unitId);
    for (const result of preview?.results ?? []) {
      const target = view.units.find((unit) => unit.id === result.unitId);
      if (target === undefined) continue;
      entries.push({
        key: `ability-target:TEND:${result.unitId}`,
        kind: "ABILITY_TARGET",
        layer: 7.5,
        at: target.at,
        abilityStyle: "TEND",
        label: tendTargetLabelV7(result),
        areaSupport,
      });
    }
    // Dwarf crowd control (`pulp_wars-w49.34`): the Barricades an
    // Engineer's Repair mends, each with its amount.
    for (const mend of preview?.barricades ?? [])
      entries.push({
        key: `ability-target:TEND:barricade:${coordKey(mend.at)}`,
        kind: "ABILITY_TARGET",
        layer: 7.5,
        at: mend.at,
        abilityStyle: "TEND",
        label: barricadeRepairLabelV7(mend.amount),
        areaSupport,
      });
  }
  // The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): an Ice Witch's Snow
  // Balm marks every own unit it heals or thaws like Tend Wounded: quiet
  // while she is selected, prominent while its button is hovered.
  if (offered("SNOW_BALM") && areaSupportFocus !== "RALLY") {
    const areaSupport: AreaSupportWeightV7 =
      areaSupportFocus === "SNOW_BALM" ? "PROMINENT" : "QUIET";
    const preview = previewSnowBalmV7(view, unitId);
    for (const result of preview?.results ?? []) {
      const target = view.units.find((unit) => unit.id === result.unitId);
      if (target === undefined) continue;
      entries.push({
        key: `ability-target:SNOW_BALM:${result.unitId}`,
        kind: "ABILITY_TARGET",
        layer: 7.5,
        at: target.at,
        abilityStyle: "TEND",
        label: snowBalmTargetLabelV7(result),
        areaSupport,
      });
    }
  }
  // Rally (Frenzy, Berserk, War Drums) is nearly always on offer and has
  // no amount to read, so its recipients are marked only while its button
  // is hovered or focused: the units the engine's own eligibility rule
  // would inspire, each a ring without a label.
  if (offered("RALLY") && areaSupportFocus === "RALLY") {
    const captain = view.units.find((unit) => unit.id === unitId);
    // Goblin explosions and Berserk (`pulp_wars-w49.36`): an Orc Warboss's
    // Berserk also shows its radius, and each unit it reaches says what it
    // gets ("+1 Move").
    const berserk = rallyIsBerserkV7(view, unitId);
    if (berserk) {
      const cells = berserkRadiusCellsV7(view, unitId);
      const area = new Set(cells.map(coordKey));
      for (const at of cells)
        entries.push({
          key: `ability-area:BERSERK:${coordKey(at)}`,
          kind: "ABILITY_AREA",
          layer: 7,
          at,
          abilityStyle: "RALLY",
          targetEdges: TILE_EDGES.filter(
            (edge) => !area.has(coordKey(neighborAcross(at, edge))),
          ),
        });
    }
    if (captain !== undefined)
      for (const target of view.units)
        if (isRallyTargetV7(view, captain, target))
          entries.push({
            key: `ability-target:RALLY:${target.id}`,
            kind: "ABILITY_TARGET",
            layer: 7.5,
            at: target.at,
            abilityStyle: "RALLY",
            areaSupport: "PROMINENT",
            ...(berserk ? { label: BERSERK_TARGET_LABEL_V7 } : {}),
          });
  }
  // Revision 19: adjacent own Eggs laid this turn cannot be hatched yet.
  for (const egg of commands.length === 0
    ? []
    : hatchBlockedEggsV7(view, unitId))
    entries.push({
      key: `ability-target:HATCH_BLOCKED:${egg.id}`,
      kind: "ABILITY_TARGET",
      layer: 7.5,
      at: egg.at,
      abilityStyle: "HATCH_BLOCKED",
      label: "Next turn",
    });
  if (offered("DEVOUR")) {
    const preview = previewDevourV7(view, unitId);
    if (preview !== null)
      entries.push({
        key: `ability-target:DEVOUR:${preview.at.x},${preview.at.y}`,
        kind: "ABILITY_TARGET",
        layer: 7.5,
        at: preview.at,
        abilityStyle: "DEVOUR",
        label: `+${preview.amount} HP`,
      });
  }
}

/**
 * Revision 17 Kaboom preview from the public `previewKaboomV7`: every blast
 * area of the chain, and one label per hit cell (damage, friendly fire,
 * chain waves). Nothing is added unless Kaboom is offered for the unit.
 */
function addKaboomPreview(
  entries: BoardRenderPlanEntryV7[],
  view: PlayerViewV7,
  commands: readonly CommandV7[],
  previewUnitId: number,
): void {
  const unitId = view.units.find((unit) => unit.id === previewUnitId)?.id;
  if (
    unitId === undefined ||
    !commands.some(
      (command) => command.kind === "KABOOM" && command.unitId === unitId,
    )
  )
    return;
  const preview = previewKaboomV7(view, unitId);
  if (preview === null) return;
  const blast = blastPreviewPresentationV7(view, preview, unitId);
  const area = new Set(blast.area.map(coordKey));
  for (const at of blast.area)
    entries.push({
      key: `ability-area:BLAST:${coordKey(at)}`,
      kind: "ABILITY_AREA",
      layer: 7,
      at,
      abilityStyle: "BLAST",
      targetEdges: TILE_EDGES.filter(
        (edge) => !area.has(coordKey(neighborAcross(at, edge))),
      ),
    });
  for (const cell of blast.cells)
    entries.push({
      key: `ability-target:BLAST:${coordKey(cell.at)}`,
      kind: "ABILITY_TARGET",
      layer: 7.5,
      at: cell.at,
      abilityStyle: cell.friendly ? "BLAST_FRIENDLY" : "BLAST",
      label: cell.label,
      lethal: cell.lethal,
    });
}

function neighborAcross(at: CoordV7, edge: TileEdge): CoordV7 {
  if (edge === "NORTH") return { x: at.x, y: at.y - 1 };
  if (edge === "SOUTH") return { x: at.x, y: at.y + 1 };
  if (edge === "WEST") return { x: at.x - 1, y: at.y };
  return { x: at.x + 1, y: at.y };
}

function mapTargets(
  view: PlayerViewV7,
  commands: readonly CommandV7[],
  selectedUnitId: number | null,
): MapCommandTargetV7[] {
  return [
    ...commandMapTargets(view, commands, selectedUnitId).map((target) =>
      withVampireBansheeReachV7(
        view,
        withMoveHopV7(view, withBerserkReachV7(view, target)),
      ),
    ),
    ...landingAfterMoveTargets(view, commands, selectedUnitId),
    // Dwarf crowd control (`pulp_wars-w49.34`): an attack on a hostile
    // Barricade is an Attack mark on its tile.
    ...attackBarricadeTargetsV7(view, commands, selectedUnitId),
  ];
}

/**
 * Goblin explosions and Berserk (`pulp_wars-w49.36`): a Move of a Berserk
 * unit to a tile only Berserk reaches says so. Every other target is
 * returned as it is (and a view with no Berserk unit never computes more).
 */
function withBerserkReachV7(
  view: PlayerViewV7,
  target: MapCommandTargetV7,
): MapCommandTargetV7 {
  if (
    target.family !== "MOVE" ||
    target.command.kind !== "MOVE" ||
    (view.berserkThisTurn ?? []).length === 0 ||
    !berserkNewReachV7(view, target.command.unitId).has(coordKey(target.at))
  )
    return target;
  return {
    ...target,
    berserkReach: true,
    semanticLabel:
      target.semanticLabel === undefined
        ? BERSERK_REACH_LABEL_V7
        : `${target.semanticLabel}. ${BERSERK_REACH_LABEL_V7}`,
  };
}

/**
 * The Vampire and Banshee rework (`pulp_wars-iqhp`): a Vampire's Bat Escape
 * Move carries its flight (the landing is flying reach, the arc passes
 * over units) and an Ethereal Banshee's Move to a tile only Ethereal
 * reaches is marked like the Berserk reach. Both say so. Every other target
 * is returned as it is (a view with neither never computes more).
 */
function withVampireBansheeReachV7(
  view: PlayerViewV7,
  target: MapCommandTargetV7,
): MapCommandTargetV7 {
  if (target.family !== "MOVE" || target.command.kind !== "MOVE") return target;
  const flight = batEscapeMoveV7(view, target.command);
  const append = (label: string): string =>
    target.semanticLabel === undefined
      ? label
      : `${target.semanticLabel}. ${label}`;
  if (flight !== null)
    return {
      ...target,
      batEscape: { from: flight.from, over: flight.over },
      semanticLabel: append(batEscapeTargetSemanticV7(flight)),
    };
  if (!etherealNewReachV7(view, target.command.unitId).has(coordKey(target.at)))
    return target;
  return {
    ...target,
    etherealReach: true,
    semanticLabel: append(ETHEREAL_REACH_LABEL_V7),
  };
}

/**
 * The Candy redesign (section 7.7): a Chocolate Bunny's Move that hops
 * carries the hop (the focused destination draws its arc) and says so.
 * Every other target is returned as it is.
 */
function withMoveHopV7(
  view: PlayerViewV7,
  target: MapCommandTargetV7,
): MapCommandTargetV7 {
  if (target.family !== "MOVE" || target.command.kind !== "MOVE") return target;
  const hop = moveHopV7(view, target.command);
  if (hop === null) return target;
  return {
    ...target,
    hop,
    semanticLabel:
      target.semanticLabel === undefined
        ? HOP_MOVE_SEMANTIC_V7
        : `${target.semanticLabel}. ${HOP_MOVE_SEMANTIC_V7}`,
  };
}

/** Revision 19: the legal nest tiles of the Egg being laid. */
function layEggTargets(
  view: PlayerViewV7,
  commands: readonly CommandV7[],
  pick: { readonly cityId: number; readonly role: UnitRoleIdV7 },
): MapCommandTargetV7[] {
  const label = seatRoleRuleV7(view, view.viewer.id, pick.role).label;
  return commands.flatMap((command): readonly MapCommandTargetV7[] =>
    command.kind === "LAY_EGG" &&
    command.cityId === pick.cityId &&
    command.role === pick.role
      ? [
          {
            at: command.at,
            command,
            family: "LAY_EGG",
            semanticLabel: `Lay the ${label} Egg here`,
          },
        ]
      : [],
  );
}

/** Revision 16: cells reached by one water step, then `DISEMBARK`. */
function landingAfterMoveTargets(
  view: PlayerViewV7,
  commands: readonly CommandV7[],
  selectedUnitId: number | null,
): MapCommandTargetV7[] {
  const unit = view.units.find((candidate) => candidate.id === selectedUnitId);
  if (unit === undefined) return [];
  const preview = queryLandingPreviewV7(view, unit.id, commands);
  if (preview === null) return [];
  return preview.afterMove.map((landing) => ({
    at: landing.at,
    command: landing.move,
    followUp: landing.disembark,
    family: "LANDING_AFTER_MOVE",
    previewLabel: LANDING_AFTER_MOVE_LABEL_V7,
    // No text names a tile (bead pulp_wars-b5f.8).
    semanticLabel:
      "Landing after one water step: moves one step on the water, then lands here. Landing ends this unit's activation; capture is available after the ordinary wait.",
  }));
}

function commandMapTargets(
  view: PlayerViewV7,
  commands: readonly CommandV7[],
  selectedUnitId: number | null,
  /**
   * The Candy revision: an armed Sugar Rush previews each attack as if the
   * unit were Rushed (the engine's `assumeSugarRush` estimate).
   */
  options: { readonly assumeSugarRush?: boolean } = {},
): MapCommandTargetV7[] {
  const candyMatch = matchHasCandySeatV7(view);
  const undeadMatch = matchHasUndeadV7(view);
  const goblinMatch = matchHasGoblinV7(view);
  const dinosaurMatch = matchHasDinosaurV7(view);
  const martianMatch = matchHasMartianV7(view);
  const iceFolkMatch = matchHasIceFolkSeatV7(view);
  const dwarfMatch = matchHasDwarfSeatV7(view);
  const monsterMatch = view.monsters.length > 0;
  const gateMatch = view.curiosities.some(
    (curiosity) => curiosity.kind === "GATE",
  );
  // Map curiosities round 3 (bead pulp_wars-737.20): a Gold Claim or a
  // Lost Expedition the viewer knows of.
  const stakeMatch = view.curiosities.some(
    (curiosity) =>
      curiosity.kind === "GOLD_CLAIM" || curiosity.kind === "LOST_EXPEDITION",
  );
  // The Cult redesign's Drag (bead pulp_wars-mch9.44): a unit a Gibbering
  // Mass beside it drags has one tile a Move, and each Move says why.
  const dragged =
    selectedUnitId !== null && unitDraggedV7(view, selectedUnitId as UnitId);
  const dragNote = (target: MapCommandTargetV7): MapCommandTargetV7 =>
    dragged
      ? {
          ...target,
          semanticLabel:
            target.semanticLabel === undefined
              ? `Move. ${DRAGGED_MOVE_V7}`
              : `${target.semanticLabel}. ${DRAGGED_MOVE_V7}`,
        }
      : target;
  return commands.flatMap((command): readonly MapCommandTargetV7[] => {
    if (selectedUnitId === null) return [];
    // Revision 19: an adjacent own Egg the selected Shaman may hatch.
    if (command.kind === "HATCH" && command.unitId === selectedUnitId) {
      const preview = previewHatchV7(view, command.unitId, command.eggUnitId);
      if (preview === null) return [];
      const label = seatRoleRuleV7(view, view.viewer.id, preview.role).label;
      return [
        {
          at: preview.at,
          command,
          family: "HATCH",
          previewLabel: `Hatch ${label}`,
          previewNote: "Cannot act this turn",
          semanticLabel: `Hatch: a ${label} with ${preview.hp} HP appears here now, ${turnsTextV7(preview.turnsSaved)} early. It cannot act this turn.`,
        },
      ];
    }
    if (command.kind === "MOVE" && command.unitId === selectedUnitId) {
      const at = command.path.at(-1);
      // The Martian revision: a machine's Move onto water self-launches.
      const launch = martianMatch ? martianMoveLabelV7(view, command) : null;
      // Ice Folk movement (`pulp_wars-s55m.2`): a Fishing Hole dive, and
      // the enemies a Frost Giant's Move freezes. A Move that Glides over
      // Snow or ice is marked as any Move (`pulp_wars-ecnj`, 7r135: the
      // Glide and skate tiles are gone).
      const dive =
        launch === null && iceFolkMatch && moveIsDiveV7(view, command);
      const iceLabel = dive ? DIVE_MOVE_LABEL_V7 : null;
      const coldWake = iceFolkMatch
        ? coldWakeMoveExtrasV7(view, command)
        : null;
      // Map curiosities: a Move that ends on a hostile neutral unit's
      // provoke tiles (next to the Spider, too close to a saucer camp, in
      // the Zombies' reach), and its sentence.
      const provokes = monsterMatch && moveProvokesMonsterV7(view, command);
      const provokeWarning = provokes
        ? (provokeMoveWarningV7(view, command) ?? "")
        : "";
      // Round 2 (section 34.1): a Move onto a gate shows its exit and the
      // occupant it shoves aside, or that it is blocked.
      const gate = gateMatch ? gateMovePreviewV7(view, command) : null;
      // The Candy revision: a Move that ends on hostile Crumbs eats them.
      const eats =
        candyMatch && at !== undefined
          ? crumbsEatLabelV7(view, command.unitId, at)
          : null;
      // The giants' signatures (`pulp_wars-w49.32`): an Overstride Move
      // tramples each enemy it steps over (the exact public preview, asked
      // only for a path that passes a hostile unit).
      const trample = overstrideTrampleV7(view, command);
      // Map curiosities round 3 (section 12.1): a Move that would stake
      // the Gold Claim, or find the Lost Expedition.
      const claim = stakeMatch
        ? queryCuriosityMoveEffectV7(view, command)
        : null;
      return at === undefined
        ? []
        : [
            dragNote({
              at,
              command,
              family: "MOVE",
              // No label box per water tile: a dotted pale outline, named
              // by the dock's legend and the cursor description.
              ...(launch === null
                ? {}
                : {
                    launch: true as const,
                    semanticLabel: `${launch}. Ends this unit's turn afloat.`,
                  }),
              ...(dive
                ? { dive: true as const, semanticLabel: DIVE_MOVE_LABEL_V7 }
                : {}),
              ...(coldWake === null
                ? {}
                : {
                    ...(coldWake.label === null
                      ? {}
                      : { previewLabel: coldWake.label }),
                    coldWake: { units: coldWake.units, ring: coldWake.ring },
                    semanticLabel: [iceLabel, coldWake.semantic]
                      .filter((part): part is string => part !== null)
                      .join(". "),
                  }),
              ...(provokes
                ? {
                    provokes: true as const,
                    semanticLabel:
                      launch !== null
                        ? `${launch}. Ends this unit's turn afloat. ${provokeWarning}`
                        : iceLabel !== null
                          ? `${iceLabel}. ${provokeWarning}`
                          : provokeWarning,
                  }
                : {}),
              ...(eats === null
                ? {}
                : {
                    previewLabel: eats.label,
                    semanticLabel: [
                      launch === null
                        ? null
                        : `${launch}. Ends this unit's turn afloat`,
                      iceLabel,
                      provokes ? provokeWarning : null,
                      eats.label,
                    ]
                      .filter((part): part is string => part !== null)
                      .join(". "),
                  }),
              ...(trample === null
                ? {}
                : {
                    previewLabel: trample.label,
                    semanticLabel: [
                      provokes ? provokeWarning : null,
                      trample.semantic,
                    ]
                      .filter((part): part is string => part !== null)
                      .join(". "),
                    giantHits: trample.hits,
                  }),
              ...(gate === null
                ? {}
                : {
                    previewLabel: gate.label,
                    semanticLabel: [
                      gate.sentence,
                      provokes ? provokeWarning : null,
                    ]
                      .filter((part): part is string => part !== null)
                      .join(" "),
                    gate: {
                      exit: gate.preview.exit,
                      displaceTo: gate.preview.displaceTo,
                      displaces: gate.preview.displaces !== null,
                      blocked: gate.preview.blocked,
                    },
                  }),
              ...(claim === null
                ? {}
                : {
                    previewLabel:
                      claim === "STAKE" ? STAKE_LABEL_V7 : FIND_LABEL_V7,
                    semanticLabel: [
                      claim === "STAKE" ? STAKE_SENTENCE_V7 : FIND_SENTENCE_V7,
                      provokes ? provokeWarning : null,
                    ]
                      .filter((part): part is string => part !== null)
                      .join(" "),
                  }),
            }),
          ];
    }
    if (command.kind === "ATTACK" && command.unitId === selectedUnitId) {
      const target = view.units.find(
        (unit) => unit.id === command.targetUnitId,
      );
      if (target === undefined) return [];
      // One tile, one meaning (`pulp_wars-3u8d`, 7r131): an Abomination's
      // attack that swallows and a ship's attack that boards say so in
      // place of the damage (neither is an exchange).
      const special =
        giantSwallowAttackTargetV7(view, command) ??
        navalBoardAttackTargetV7(view, command);
      if (special !== null) return [special];
      const preview =
        options.assumeSugarRush === true
          ? queryCombatPreviewV7(view, command.unitId, command.targetUnitId, {
              assumeSugarRush: true,
            })
          : queryCombatPreviewV7(view, command.unitId, command.targetUnitId);
      const undeadNote =
        undeadMatch && preview !== null
          ? combatPreviewNoteV7(preview, view)
          : null;
      const undeadSemanticNote =
        undeadMatch && preview !== null
          ? combatPreviewSemanticNoteV7(preview, view)
          : null;
      // Revision 17 (Goblin matches only): Gang Up, the death blasts the
      // attack sets off, and friendly bomb splash.
      const chain =
        goblinMatch && preview !== null
          ? previewAttackExplosionsV7(
              view,
              command.unitId,
              command.targetUnitId,
            )
          : null;
      const goblin =
        goblinMatch && preview !== null
          ? goblinAttackPreviewTextV7(view, preview, chain)
          : null;
      const attacker = view.units.find((unit) => unit.id === command.unitId);
      const friendlySplash =
        preview === null || attacker === undefined || !goblinMatch
          ? new Set<number>()
          : new Set(
              preview.splash
                .filter((item) =>
                  splashEntryFriendlyV7(view, attacker.ownerId, item.unitId),
                )
                .map((item) => item.unitId),
            );
      // Revision 19 (Dinosaur matches only): Acid and Armoured; revision
      // 20: the Charge! run-up, ignored fortification, Push and follow.
      const dinosaurNote =
        dinosaurMatch && preview !== null
          ? dinosaurCombatNoteV7(preview, view)
          : null;
      // The Martian revision (Martian matches only): the Shield absorbed on
      // either side, ray power, the Disintegrator, and Pierce.
      const martian = martianMatch
        ? martianAttackTargetExtrasV7(view, preview)
        : null;
      // The Ice Folk revision (Ice Folk matches only): Shatter, Frozen,
      // Sweep, Trample, Rockfall, the Snowball (Boulders and Planted before
      // `pulp_wars-3qtp`), Cold Blood, Snow cover, the Blizzard and the
      // hidden-Blizzard caveat.
      const iceFolk = iceFolkMatch
        ? iceFolkAttackTargetExtrasV7(view, preview)
        : null;
      // The Dwarf revision (Dwarf matches only): Dug in, Clockwork,
      // Plated, Blasting Charges, the Gunner's shots and Knockback.
      const dwarf = dwarfMatch
        ? dwarfAttackTargetExtrasV7(view, preview)
        : null;
      // The Candy revision (Candy matches only): the Rush bonus, Splat,
      // "No strike-back: Splatted" and the Bounce.
      const candy = candyMatch
        ? candyAttackTargetExtrasV7(view, preview)
        : null;
      // Map curiosities (section 10.4; round 2, section 32.5): whether the
      // Spider, a camp's guards or nobody (Bigfoot) strike back.
      const monsterNote =
        preview === null ? null : monsterRetaliationNoteV7(view, preview);
      // The naval branch interface: the Bow Ram bonus and its shove, and a
      // torpedo's "No strike-back".
      const naval = navalAttackTargetExtrasV7(view, preview, {
        unansweredNoted:
          undeadNote !== null && preview?.noRetaliationReason === "UNANSWERED",
      });
      // A ship never advances, so only a land-form attacker has the note.
      const advanceNotes =
        preview === null || attacker?.form !== "LAND"
          ? []
          : advanceCombatNotesV7(preview);
      const giantNotes = preview === null ? [] : giantCombatNotesV7(preview);
      // `pulp_wars-befg`: a Whirligig's attack is a Whirl: every unit next
      // to it is hit, yours too, and nobody hits back.
      const whirl =
        preview === null || attacker === undefined
          ? null
          : cachedWhirlAttackPreviewV7(view, attacker.id);
      const whirlWarnings =
        whirl === null ? [] : whirlFriendlyWarningsV7(view, whirl);
      const crushBlocker =
        preview === null || attacker === undefined
          ? null
          : crushBlockerHitV7(view, preview, attacker.at, target.at);
      const noteParts = [
        monsterNote,
        undeadNote,
        goblin?.gangUp ?? null,
        dinosaurNote,
        ...(martian?.notes ?? []),
        ...(iceFolk?.notes ?? []),
        ...(dwarf?.notes ?? []),
        ...(candy?.notes ?? []),
        ...(naval?.notes ?? []),
        // The frozen sea: Glacier's cover on ice, and a target frozen in.
        ...(preview === null ? [] : frozenSeaCombatNotesV7(preview)),
        // The Cult redesign's warden (bead pulp_wars-mch9.43): a shot at a
        // unit beside a standing idol is halved.
        ...(preview === null ? [] : wardenCombatNotesV7(preview)),
        // The Cult redesign's Swarm (bead pulp_wars-mch9.44): an Imp's
        // attack the defender cannot answer.
        ...(preview === null ? [] : swarmCombatNotesV7(preview)),
        // One tile, one meaning (`pulp_wars-n5fa`, 7r130): a Hexer's shot
        // frogs a target it leaves alive (Ribbit is its attack).
        ...(preview === null ? [] : ribbitCombatNotesV7(preview)),
        // Tuning 1 (7r46): Breach (Explosives) ignores fortification.
        // The giants' signatures: a Siege Hammer's own note says it.
        ...(preview === null || preview.siegeHammer
          ? []
          : breachCombatNotesV7(preview)),
        // The ninth unit (`pulp_wars-w49.17`, 7r55): the Shock Field, the
        // Thagomizer's Crack, and Frostbite.
        ...(preview === null ? [] : ninthUnitCombatNotesV7(preview)),
        // The giants' signatures (`pulp_wars-w49.32`): the crush and its
        // collision, the Siege Hammer and the Walls, Glacial Smash.
        ...giantNotes,
        // Tuning 2 (7r47): whether a kill moves the attacker.
        ...advanceNotes,
      ].filter((part): part is string => part !== null);
      const note = noteParts.length === 0 ? null : noteParts.join(" · ");
      const semanticParts = [
        monsterNote === null ? null : `${monsterNote}.`,
        undeadSemanticNote,
        goblin?.semantic ?? null,
        dinosaurMatch && preview !== null
          ? dinosaurCombatSemanticNoteV7(preview, view)
          : null,
        ...giantNotes.map((note) => `${note}.`),
        ...advanceNotes.map((note) => `Attacker ${note.toLowerCase()}.`),
        preview?.idolHalved === true ? IDOL_HALVED_SEMANTIC_V7 : null,
        preview?.noRetaliationReason === "SWARMED" ? SWARMED_SEMANTIC_V7 : null,
        // `pulp_wars-n5fa` (7r130): the Hexer's shot frogs its survivor.
        preview?.ribbitApplied === true ? `${RIBBIT_PREVIEW_V7}.` : null,
        whirl === null
          ? null
          : `${whirlSummaryV7(whirl)}.${whirlWarnings.map((line) => ` ${line}.`).join("")}`,
      ].filter((part): part is string => part !== null);
      const semanticNote =
        semanticParts.length === 0 ? null : semanticParts.join(" ");
      const allWarnings = [
        ...(goblin?.warnings ?? []),
        ...(martian?.warnings ?? []),
      ];
      const warnings = allWarnings.length === 0 ? null : allWarnings;
      const blast =
        chain !== null && chain.explosions.length > 0
          ? blastPreviewPresentationV7(view, chain, null, command.unitId)
          : null;
      const splashSentence =
        preview === null || preview.splash.length === 0
          ? ""
          : friendlySplash.size > 0
            ? ` Splash affects ${preview.splash.length} adjacent ${preview.splash.length === 1 ? "unit" : "units"} (${friendlySplash.size} yours) for ${preview.splash.map((item) => `${item.damage}${item.dies ? " lethal" : ""}`).join(" and ")}.`
            : ` Splash affects ${preview.splash.length} adjacent hostile units for ${preview.splash.map((item) => `${item.damage}${item.dies ? " lethal" : ""}`).join(" and ")}.`;
      // Bead pulp_wars-2yc.81 (UI review V9): "Deal 3 · KO" with a skull
      // when the hit kills, "Lost" when the strike-back kills the
      // attacker, and the HP chunk each unit would lose.
      const damageLabel =
        preview === null ? null : attackDamageLabelV7(preview);
      const skullBefore =
        preview === null
          ? []
          : iceFolk?.shatters === true
            ? [
                SHATTERS_PREVIEW_V7,
                ...(preview.attackerDies ? [ATTACKER_LOST_LABEL_V7] : []),
              ]
            : (damageLabel?.skullBefore ?? []);
      const crushVictim =
        crushBlocker === null
          ? undefined
          : view.units.find((unit) => same(unit.at, crushBlocker.at));
      const hpLoss =
        preview === null || attacker === undefined
          ? []
          : attackHpLossV7(
              preview,
              attacker.at,
              target.at,
              crushVictim === undefined || preview.collisionDamage <= 0
                ? []
                : [
                    {
                      unitId: crushVictim.id,
                      at: crushVictim.at,
                      damage: Math.min(crushVictim.hp, preview.collisionDamage),
                      lethal: crushBlocker?.lethal === true,
                      role: "OTHER",
                    },
                  ],
              { hp: target.hp, maxHp: target.maxHp },
            );
      const lethalSemantic =
        preview === null ? "" : attackLethalSemanticV7(preview);
      return [
        {
          at: target.at,
          command,
          family: "ATTACK",
          previewLabel:
            preview === null || damageLabel === null
              ? "Damage uncertain"
              : // The Ice Folk revision: "Shatters" in place of the damage
                // and retaliation lines; a Sweep's flank hits are "sweep".
                iceFolk?.shatters === true
                ? `${SHATTERS_PREVIEW_V7}${preview.attackerDies ? ` · ${ATTACKER_LOST_LABEL_V7}` : ""}${iceFolk.sweep === undefined ? "" : ` · sweep ${iceFolk.sweep.length}`}`
                : iceFolk?.sweep !== undefined
                  ? `${damageLabel.text} · sweep ${iceFolk.sweep.length}`
                  : // The Martian revision: a Tripod's second hit is "pierce".
                    `${damageLabel.text}${martian?.pierce !== undefined ? ` · pierce ${preview.splash[0]?.damage ?? 0}` : preview.splash.length > 0 ? ` · splash ${preview.splash.reduce((sum, item) => sum + item.damage, 0)} to ${preview.splash.length}` : ""}`,
          ...(skullBefore.length === 0
            ? {}
            : { previewSkullBefore: skullBefore }),
          ...(preview === null
            ? {}
            : {
                previewCompact: attackCompactLabelV7(
                  preview,
                  iceFolk?.shatters === true ? SHATTERS_PREVIEW_V7 : undefined,
                ),
              }),
          ...(hpLoss.length === 0 ? {} : { hpLoss }),
          // The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): a Frost
          // Breath's square, drawn like a Cold Wake while focused.
          ...(iceFolk?.freeze === undefined
            ? {}
            : { coldWake: iceFolk.freeze }),
          ...(preview === null
            ? {}
            : {
                semanticLabel: `Attack preview. Defender fortification level ${preview.fortificationLevel}. Primary damage ${preview.damageToDefender}.${lethalSemantic === "" ? "" : ` ${lethalSemantic}`}${martian?.pierce === undefined && iceFolk?.sweep === undefined ? splashSentence : martian?.pierce === undefined ? "" : ` ${martian.pierce.note}.`}${semanticNote === null ? "" : ` ${semanticNote}`}${martian === null || martian.notes.length + martian.shooter.length === 0 ? "" : ` ${[...martian.notes, ...martian.shooter].join(". ")}.`}${iceFolk === null || iceFolk.semantic === null ? "" : ` ${iceFolk.semantic}`}${dwarf === null || dwarf.semantic === null ? "" : ` ${dwarf.semantic}`}${candy === null || candy.semantic === null ? "" : ` ${candy.semantic}`}${naval === null || naval.semantic === null ? "" : ` ${naval.semantic}`}`,
              }),
          ...(note === null ? {} : { previewNote: note }),
          // The Ledger (`pulp_wars-v0uy`): the target owes the viewer.
          ...(preview?.bloodDebt === undefined
            ? {}
            : { collectsDebt: true as const }),
          // The Dwarf revision: the Gunner's and a construct's shooter
          // lines likewise; `pulp_wars-befg`: the Whirl's line too (every
          // target of a Whirligig shares it).
          ...([
            ...(martian?.shooter ?? []),
            ...(dwarf?.shooter ?? []),
            ...(whirl === null ? [] : [whirlSummaryV7(whirl)]),
          ].length === 0
            ? {}
            : {
                previewFocusNote: [
                  ...(whirl === null ? [] : [whirlSummaryV7(whirl)]),
                  ...(martian?.shooter ?? []),
                  ...(dwarf?.shooter ?? []),
                ].join(" · "),
              }),
          // `pulp_wars-befg`: the own units a Whirl hits, on the focused
          // target only (each own unit wears its "Yours" mark regardless).
          ...(whirlWarnings.length === 0
            ? {}
            : { previewFocusWarnings: whirlWarnings }),
          ...(warnings === null ? {} : { previewWarnings: warnings }),
          ...(warnings === null || goblin === null || goblin.summary === null
            ? {}
            : { previewWarningSummary: goblin.summary }),
          ...(blast === null ? {} : { blast }),
          ...(martian?.pierce === undefined ? {} : { pierce: martian.pierce }),
          ...(iceFolk?.sweep === undefined ? {} : { sweep: iceFolk.sweep }),
          // The giants' signatures: the hostile unit behind a crushed
          // defender, with the collision's damage.
          ...(crushBlocker === null
            ? (candy?.hits.length ?? 0) === 0
              ? {}
              : { giantHits: candy?.hits ?? [] }
            : { giantHits: [crushBlocker, ...(candy?.hits ?? [])] }),
          ...(dwarf?.knockback === undefined
            ? naval?.knockback === undefined
              ? {}
              : { knockback: naval.knockback }
            : { knockback: dwarf.knockback }),
          ...(candy?.bounce === undefined ? {} : { bounce: candy.bounce }),
          ...(whirl === null || attacker === undefined
            ? {}
            : {
                whirl: {
                  center: attacker.at,
                  hits: whirl.targets
                    .filter((hit) => hit.unitId !== command.targetUnitId)
                    .map((hit) => ({
                      at: hit.at,
                      label: whirlTargetLabelV7(hit),
                      dies: hit.dies,
                      friendly: hit.friendly,
                    })),
                },
              }),
          ...((undeadMatch || goblinMatch) &&
          martian?.pierce === undefined &&
          iceFolk?.sweep === undefined &&
          preview !== null &&
          preview.splash.length > 0
            ? {
                splash: preview.splash.map((item) => ({
                  at: item.at,
                  damage: item.damage,
                  dies: item.dies,
                  ...(preview.plagued.includes(item.unitId)
                    ? { plagued: true }
                    : {}),
                  ...(friendlySplash.has(item.unitId)
                    ? { friendly: true }
                    : {}),
                })),
              }
            : {}),
        },
      ];
    }
    if (command.kind === "DISEMBARK" && command.unitId === selectedUnitId) {
      // The Candy revision: a landing on hostile Crumbs eats them.
      const eats = candyMatch
        ? crumbsEatLabelV7(view, command.unitId, command.at)
        : null;
      return [
        {
          at: command.at,
          command,
          family: "DISEMBARK",
          previewLabel: LANDING_NOW_LABEL_V7,
          ...(eats === null ? {} : { previewNote: eats.label }),
          semanticLabel: `Legal landing tile: land now. Landing ends this unit's activation; capture is available after the ordinary wait.${eats === null ? "" : ` ${eats.label}.`}`,
        },
      ];
    }
    return [];
  });
}

function dedupeMapTargets(
  targets: readonly MapCommandTargetV7[],
): MapCommandTargetV7[] {
  const seen = new Set<string>();
  return targets.filter((target) => {
    const key = `${target.family}:${target.at.x},${target.at.y}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function drawTacticalSymbolOnCanvas(
  context: CanvasRenderingContext2D,
  statusId: string | undefined,
  left: number,
  top: number,
  size: number,
  highContrast: boolean,
  /** Percent; only the Field Defense symbol passes less than 100. */
  saturation = 100,
): void {
  if (
    statusId === undefined ||
    !(statusId in RULESET7_TACTICAL_UI_SYMBOL_BY_ID)
  )
    return;
  const id = statusId as keyof typeof RULESET7_TACTICAL_UI_SYMBOL_BY_ID;
  const definition = RULESET7_TACTICAL_UI_SYMBOL_BY_ID[id];
  const baseTones = highContrast
    ? {
        ink: "#ffffff",
        paper: "#000000",
        slate: "#000000",
        bronze: "#ffffff",
        coral: "#ffffff",
      }
    : {
        ink: "#f8f2df",
        paper: "#6f5a34",
        slate: "#31565e",
        bronze: "#755020",
        coral: "#7b3836",
      };
  const tones =
    saturation === 100
      ? baseTones
      : {
          ink: desaturateHexColourV7(baseTones.ink, saturation),
          paper: desaturateHexColourV7(baseTones.paper, saturation),
          slate: desaturateHexColourV7(baseTones.slate, saturation),
          bronze: desaturateHexColourV7(baseTones.bronze, saturation),
          coral: desaturateHexColourV7(baseTones.coral, saturation),
        };
  const scale = size / 24;
  const point = (value: number): number => value * scale;
  context.save();
  context.translate(left, top);
  for (const primitive of definition.primitives) {
    const stroke = highContrast
      ? "#ffffff"
      : tones[primitive.kind === "line" ? primitive.tone : primitive.stroke];
    context.strokeStyle = stroke;
    context.lineWidth = point(
      primitive.kind === "line" ? primitive.width : 1.5,
    );
    context.lineCap = "round";
    context.lineJoin = "round";
    if (primitive.kind === "line") {
      context.beginPath();
      context.moveTo(point(primitive.x1), point(primitive.y1));
      context.lineTo(point(primitive.x2), point(primitive.y2));
      context.stroke();
    } else if (primitive.kind === "circle") {
      context.fillStyle = tones[primitive.fill];
      context.beginPath();
      context.arc(
        point(primitive.cx),
        point(primitive.cy),
        point(primitive.radius),
        0,
        Math.PI * 2,
      );
      context.fill();
      context.stroke();
    } else if (primitive.kind === "rect") {
      context.fillStyle = tones[primitive.fill];
      context.beginPath();
      context.roundRect(
        point(primitive.x),
        point(primitive.y),
        point(primitive.width),
        point(primitive.height),
        point(primitive.radius),
      );
      context.fill();
      context.stroke();
    } else {
      const first = primitive.points[0];
      if (first === undefined) continue;
      context.fillStyle = tones[primitive.fill];
      context.beginPath();
      context.moveTo(point(first[0]), point(first[1]));
      for (const [x, y] of primitive.points.slice(1))
        context.lineTo(point(x), point(y));
      context.closePath();
      context.fill();
      context.stroke();
    }
  }
  context.restore();
}

/**
 * A Mined Mountain below 100 percent building saturation: the master, the
 * body layer and their row slices become desaturated copies. The ground
 * tile layer is left alone, so the fringed ground and the ground under a
 * Road keep their colour. At 100 percent the resolution passes through.
 */
function chibiTerrainAtSaturationV7(
  chibi: ChibiResolutionV7 | null,
  percent: number,
  cache: SpriteSaturationCacheV7 | undefined,
): ChibiResolutionV7 | null {
  if (
    chibi === null ||
    chibi.kind !== "READY" ||
    percent === 100 ||
    cache === undefined
  )
    return chibi;
  const copy = (image: CanvasImageSource): CanvasImageSource =>
    cache.resolve(image, percent);
  const { layers, parts } = chibi;
  return {
    ...chibi,
    image: copy(chibi.image),
    ...(layers === undefined
      ? {}
      : { layers: { ground: layers.ground, body: copy(layers.body) } }),
    ...(parts === undefined
      ? {}
      : {
          parts: {
            cell: copy(parts.cell),
            overflow: copy(parts.overflow),
            ...(parts.bodyCell === undefined
              ? {}
              : { bodyCell: copy(parts.bodyCell) }),
          },
        }),
  };
}

function isTallTerrainEntry(entry: BoardRenderPlanEntryV7): boolean {
  return (
    entry.kind === "TERRAIN" &&
    entry.assetId !== undefined &&
    (entry.assetId.startsWith(FOREST_TERRAIN_KEY_PREFIX_V7) ||
      entry.assetId.includes("mountain"))
  );
}

/**
 * Draws a chibi terrain raster in two row-ordered parts: the owning 80 x 80
 * cell during the ground pass (below Roads) and any upward overflow during
 * the foreground pass, after every entry of the rows behind it. Tall
 * terrain under a Road draws its ground tile (GROUND) into the owning cell
 * instead, and the body's owning cell (CELL of the body `image`) after
 * Roads.
 */
function drawChibiTerrainV7(
  context: CanvasRenderingContext2D,
  chibi: Extract<ChibiResolutionV7, { readonly kind: "READY" }>,
  input: {
    readonly centre: { readonly x: number; readonly y: number };
    readonly camera: CameraState;
    readonly devicePixelRatio: number;
    readonly sceneAlpha: number;
    readonly part: "CELL" | "OVERFLOW" | "GROUND";
    /** A layer drawn in place of the master (density 1). */
    readonly image?: CanvasImageSource;
  },
): void {
  const { asset } = chibi;
  const up = chibiOverflowV7(asset).up;
  const rows = input.part === "OVERFLOW" ? up : asset.height - up;
  if (rows <= 0) return;
  // Every edge lands on a whole device pixel from a shared boundary, so the
  // cell meets its overflow and its neighbours without a gap (pulp_wars-51t).
  const rect = chibiTerrainPartRect(
    input.centre,
    input.camera,
    asset,
    input.devicePixelRatio,
    input.part === "OVERFLOW" ? "OVERFLOW" : "CELL",
  );
  // At a smoothed scale the part is drawn from its own raster, so bilinear
  // filtering never blends in rows across the split.
  const part =
    input.part === "OVERFLOW"
      ? chibi.parts?.overflow
      : input.part === "CELL"
        ? input.image === undefined
          ? chibi.parts?.cell
          : input.image === chibi.layers?.body
            ? chibi.parts?.bodyCell
            : undefined
        : undefined;
  // The ground tile is only the owning cell, so it is read from its top.
  const sourceTop = input.part === "CELL" ? up : 0;
  const density = input.image === undefined ? chibi.density : 1;
  context.save();
  context.globalAlpha = input.sceneAlpha;
  context.imageSmoothingEnabled = chibi.smoothing;
  if (part !== undefined)
    context.drawImage(
      part,
      0,
      0,
      asset.width,
      rows,
      rect.x,
      rect.y,
      rect.width,
      rect.height,
    );
  else
    context.drawImage(
      input.image ?? chibi.image,
      0,
      sourceTop * density,
      asset.width * density,
      rows * density,
      rect.x,
      rect.y,
      rect.width,
      rect.height,
    );
  context.restore();
}

/**
 * The Ice Folk revision: the geometry of the 80 x 80 Snow overlay tile (a
 * centred terrain tile), so it lands on the cell's exact device pixels.
 */
const SNOW_OVERLAY_ASSET_V7: ChibiArtAssetV7 = {
  id: "ice-folk-snow-overlay",
  subject: "TERRAIN:GRASS",
  assetClass: "TERRAIN",
  width: 80,
  height: 80,
  url: "",
};

/**
 * The Ice Folk revision: the snow caps of a tall terrain body (its body
 * layer), drawn over the body's owning cell or its upward overflow, the
 * same parts as drawChibiTerrainV7.
 */
function drawChibiSnowCapsV7(
  context: CanvasRenderingContext2D,
  art: IceFolkBoardArtV7 | undefined,
  chibi: Extract<ChibiResolutionV7, { readonly kind: "READY" }>,
  body: CanvasImageSource,
  centre: { readonly x: number; readonly y: number },
  camera: CameraState,
  devicePixelRatio: number,
  part: "CELL" | "OVERFLOW",
  sceneAlpha: number,
): void {
  const { asset } = chibi;
  const up = chibiOverflowV7(asset).up;
  const rows = part === "OVERFLOW" ? up : asset.height - up;
  if (rows <= 0) return;
  drawSnowCapsV7(
    context,
    art,
    body,
    chibiTerrainPartRect(centre, camera, asset, devicePixelRatio, part),
    { x: 0, y: part === "OVERFLOW" ? 0 : up, width: asset.width, height: rows },
    sceneAlpha,
  );
}

function geometryFor(entry: BoardRenderPlanEntryV7): SourceGeometry {
  if (entry.kind === "TERRAIN")
    return entry.assetId?.includes("grass") || entry.assetId?.includes("water")
      ? SQUARE_ART_GEOMETRY.ground
      : SQUARE_ART_GEOMETRY.tallTerrain;
  if (entry.kind === "RESOURCE")
    return entry.assetId === RESOURCE_ART_KEYS_V7.FISH
      ? RULESET7_LOGISTICS_ART_GEOMETRY.fish
      : SQUARE_ART_GEOMETRY.resource;
  if (entry.kind === "ROAD") return SQUARE_ART_GEOMETRY.ground;
  if (entry.kind === "TREASURE") return SQUARE_ART_GEOMETRY.treasure;
  if (entry.kind === "SITE") return SETTLEMENT_ART_GEOMETRY.village;
  if (entry.kind === "CITY")
    return SETTLEMENT_ART_GEOMETRY.cities[cityArtLevel(entry.value ?? 1)];
  if (entry.kind === "UNIT") {
    if (entry.assetId === EMBARKED_UNIT_ART_KEY_V7)
      return RULESET7_NAVAL_ART_GEOMETRY.transport;
    if (entry.assetId === UNIT_ART_KEYS_V7.PATROL_BOAT)
      return RULESET7_NAVAL_ART_GEOMETRY.patrolBoat;
    if (entry.assetId === UNIT_ART_KEYS_V7.BATTLESHIP)
      return RULESET7_NAVAL_ART_GEOMETRY.battleship;
    if (entry.assetId === UNIT_ART_KEYS_V7.CATAPULT)
      return RULESET6_UNIT_ART_GEOMETRY.siege;
    if (entry.assetId === UNIT_ART_KEYS_V7.JUGGERNAUT)
      return RULESET6_UNIT_ART_GEOMETRY.giant;
    if (entry.assetId === UNIT_ART_KEYS_V7.KNIGHT)
      return RULESET7_KNIGHT_ART_GEOMETRY;
    if (entry.assetId === UNIT_ART_KEYS_V7.CAPTAIN)
      return RULESET7_CAPTAIN_ART_GEOMETRY;
    return RULESET6_UNIT_ART_GEOMETRY.standard;
  }
  if (entry.kind === "IMPROVEMENT") {
    if (
      entry.assetId === FARM_ART_KEYS_V7.SINGLE ||
      entry.assetId === FARM_ART_KEYS_V7.HORIZONTAL_PAIR ||
      entry.assetId === FARM_ART_KEYS_V7.VERTICAL_PAIR
    )
      return SQUARE_ART_GEOMETRY.ground;
    if (entry.assetId === IMPROVEMENT_ART_KEYS_V7.LUMBER_CAMP)
      return SQUARE_ART_GEOMETRY.ruleset7LumberCamp;
    if (entry.assetId === IMPROVEMENT_ART_KEYS_V7.SAWMILL)
      return SQUARE_ART_GEOMETRY.sawmill;
    if (entry.assetId === IMPROVEMENT_ART_KEYS_V7.PORT)
      return RULESET7_LOGISTICS_ART_GEOMETRY.port;
    if (entry.assetId === IMPROVEMENT_ART_KEYS_V7.SHIPYARD)
      return SQUARE_ART_GEOMETRY.processor;
    if (
      ["WINDMILL", "FORGE", "WORKSHOP", "MARKET", "MONUMENT"].some(
        (name) =>
          entry.assetId ===
          IMPROVEMENT_ART_KEYS_V7[name as keyof typeof IMPROVEMENT_ART_KEYS_V7],
      )
    )
      return SQUARE_ART_GEOMETRY.processor;
    return SQUARE_ART_GEOMETRY.lowImprovement;
  }
  return SQUARE_ART_GEOMETRY.ground;
}

export interface FarmPresentationV7 {
  readonly assetId: (typeof FARM_ART_KEYS_V7)[keyof typeof FARM_ART_KEYS_V7];
  readonly sourceCrop?: {
    readonly x: number;
    readonly y: number;
    readonly width: 256;
    readonly height: 256;
  };
  readonly partner?: CoordV7;
}

type RevealedTileV7 = Extract<
  PlayerViewV7["board"]["tiles"][number],
  { readonly explored: true }
>;

/**
 * Farms pair for presentation only. Revealed same-city Farms are scanned in
 * canonical (y,x) order; each takes the first still-free E, S, W, N neighbor.
 * Every pair is drawn as independently cropped cell halves so row depth, fog,
 * picking, selection and authoritative economy remain per tile.
 */
export function farmPresentationV7(
  view: PlayerViewV7,
): ReadonlyMap<string, FarmPresentationV7> {
  const farms = view.board.tiles
    .filter(
      (tile): tile is RevealedTileV7 =>
        tile.explored &&
        tile.improvement === "FARM" &&
        tile.territoryCityId !== null,
    )
    .sort((a, b) => a.at.y - b.at.y || a.at.x - b.at.x);
  const byCoord = new Map(farms.map((tile) => [coordKey(tile.at), tile]));
  const paired = new Set<string>();
  const result = new Map<string, FarmPresentationV7>();
  const directions = [
    { dx: 1, dy: 0 },
    { dx: 0, dy: 1 },
    { dx: -1, dy: 0 },
    { dx: 0, dy: -1 },
  ] as const;
  for (const tile of farms) {
    const key = coordKey(tile.at);
    if (paired.has(key)) continue;
    const neighbor = directions
      .map(({ dx, dy }) => ({ x: tile.at.x + dx, y: tile.at.y + dy }))
      .map((at) => byCoord.get(coordKey(at)))
      .find(
        (candidate) =>
          candidate !== undefined &&
          candidate.territoryCityId === tile.territoryCityId &&
          !paired.has(coordKey(candidate.at)),
      );
    if (neighbor === undefined) {
      result.set(key, { assetId: FARM_ART_KEYS_V7.SINGLE });
      continue;
    }
    const neighborKey = coordKey(neighbor.at);
    paired.add(key);
    paired.add(neighborKey);
    if (tile.at.y === neighbor.at.y) {
      const left = tile.at.x < neighbor.at.x ? tile : neighbor;
      const right = left === tile ? neighbor : tile;
      result.set(coordKey(left.at), {
        assetId: FARM_ART_KEYS_V7.HORIZONTAL_PAIR,
        sourceCrop: { x: 0, y: 0, width: 256, height: 256 },
        partner: right.at,
      });
      result.set(coordKey(right.at), {
        assetId: FARM_ART_KEYS_V7.HORIZONTAL_PAIR,
        sourceCrop: { x: 256, y: 0, width: 256, height: 256 },
        partner: left.at,
      });
    } else {
      const top = tile.at.y < neighbor.at.y ? tile : neighbor;
      const bottom = top === tile ? neighbor : tile;
      result.set(coordKey(top.at), {
        assetId: FARM_ART_KEYS_V7.VERTICAL_PAIR,
        sourceCrop: { x: 0, y: 0, width: 256, height: 256 },
        partner: bottom.at,
      });
      result.set(coordKey(bottom.at), {
        assetId: FARM_ART_KEYS_V7.VERTICAL_PAIR,
        sourceCrop: { x: 0, y: 256, width: 256, height: 256 },
        partner: top.at,
      });
    }
  }
  return result;
}

const massifCellsByPlan = new WeakMap<
  BoardRenderPlanV7,
  {
    readonly art: ChibiMassifArtV7;
    readonly cells: ReadonlyMap<string, ChibiMassifCellV7>;
  }
>();

/** The massif roles of a plan's Mountain cells, computed once per plan. */
function massifCellsOf(
  plan: BoardRenderPlanV7,
  art: ChibiMassifArtV7,
): ReadonlyMap<string, ChibiMassifCellV7> {
  const cached = massifCellsByPlan.get(plan);
  if (cached?.art === art) return cached.cells;
  const cells = chibiMassifCellsV7(
    compositionEntriesV7(plan),
    art.counts,
    art.minedCount,
  );
  massifCellsByPlan.set(plan, { art, cells });
  return cells;
}

const massifGroundsByEntries = new WeakMap<
  readonly BoardRenderPlanEntryV7[],
  { readonly factionGrounds: boolean; readonly groundAt: MassifGroundAtV7 }
>();

/**
 * The foot ground of every Mountain and Mined Mountain cell of a plan
 * (bead pulp_wars-ng3a), computed once per plan: Snow, else the territory's
 * ground (`factionGrass`, a terrain cell's, never a unit's faction) when
 * faction grounds are drawn (`factionGrounds`), else the default.
 */
function massifGroundsOf(
  entries: readonly BoardRenderPlanEntryV7[],
  factionGrounds: boolean,
): MassifGroundAtV7 {
  const cached = massifGroundsByEntries.get(entries);
  if (cached?.factionGrounds === factionGrounds) return cached.groundAt;
  const grounds = new Map<string, MountainFootGroundV7>();
  for (const entry of entries)
    if (
      entry.kind === "TERRAIN" &&
      (entry.artSubject === "TERRAIN:MOUNTAIN" ||
        entry.artSubject === "TERRAIN:MINED_MOUNTAIN")
    )
      grounds.set(
        coordKey(entry.at),
        mountainFootGroundV7(
          factionGrounds
            ? entry
            : { ...(entry.snow === undefined ? {} : { snow: entry.snow }) },
        ),
      );
  const groundAt: MassifGroundAtV7 = (x, y) =>
    grounds.get(`${x},${y}`) ?? "NEUTRAL";
  massifGroundsByEntries.set(entries, { factionGrounds, groundAt });
  return groundAt;
}

/**
 * The composed-forest roles of a plan's cells, packed once per plan and
 * piece set (a plan is drawn many times: every animation frame redraws it).
 */
const forestCellsByPlan = new WeakMap<
  BoardRenderPlanV7,
  {
    readonly art: ChibiForestArtV7;
    readonly cells: ReadonlyMap<string, ChibiForestCellV7>;
  }
>();

/** The forest roles of a plan's Forest cells, computed once per plan. */
function forestCellsOf(
  plan: BoardRenderPlanV7,
  art: ChibiForestArtV7,
): ReadonlyMap<string, ChibiForestCellV7> {
  const cached = forestCellsByPlan.get(plan);
  if (cached?.art === art) return cached.cells;
  const cells = chibiForestCellsV7(
    compositionEntriesV7(plan),
    art.variants,
    art.clumps.length,
  );
  forestCellsByPlan.set(plan, { art, cells });
  return cells;
}

function coordKey(at: CoordV7): string {
  return `${at.x},${at.y}`;
}

function roadNeighbors(
  at: CoordV7,
  roadKeys: ReadonlySet<string>,
): readonly CoordV7[] {
  const neighbors: CoordV7[] = [];
  for (let dy = -1; dy <= 1; dy += 1)
    for (let dx = -1; dx <= 1; dx += 1) {
      if (dx === 0 && dy === 0) continue;
      const candidate = { x: at.x + dx, y: at.y + dy };
      if (roadKeys.has(coordKey(candidate))) neighbors.push(candidate);
    }
  return neighbors;
}

/** Cell-clipped paths and corner joins keep Roads below each cell's artwork. */
function drawRoad(
  context: CanvasRenderingContext2D,
  entry: BoardRenderPlanEntryV7,
  x: number,
  y: number,
  zoom: number,
  strokes: readonly (readonly [string, number])[],
  gangways: boolean,
): void {
  const half = (TILE_WIDTH * zoom) / 2;
  const docks = entry.roadDockLinks ?? [];
  // Bead pulp_wars-2yc.47: where along a dock link (0 at the land cell's
  // center, 1 at the dock's) the stroke stops short of the shore, the
  // wooden line starts, and the wooden line stops short of the dock.
  const dockPoint = (
    dock: DockLinkV7,
    share: number,
  ): readonly [number, number] => [
    x +
      (dock.land.x - entry.at.x + (dock.dock.x - dock.land.x) * share) *
        half *
        2,
    y +
      (dock.land.y - entry.at.y + (dock.dock.y - dock.land.y) * share) *
        half *
        2,
  ];
  context.save();
  context.beginPath();
  context.rect(x - half, y - half, half * 2, half * 2);
  context.clip();
  context.lineCap = "round";
  context.lineJoin = "round";
  for (const [color, width] of strokes) {
    context.strokeStyle = color;
    context.lineWidth = width * zoom;
    context.beginPath();
    for (const neighbor of entry.roadNeighbors ?? []) {
      context.moveTo(x, y);
      context.lineTo(
        x + (neighbor.x - entry.at.x) * half,
        y + (neighbor.y - entry.at.y) * half,
      );
    }
    for (const [from, to] of entry.roadJoins ?? []) {
      context.moveTo(
        x + (from.x - entry.at.x) * half * 2,
        y + (from.y - entry.at.y) * half * 2,
      );
      context.lineTo(
        x + (to.x - entry.at.x) * half * 2,
        y + (to.y - entry.at.y) * half * 2,
      );
    }
    // A dock link's stroke stays on its land cell, short of the shore.
    for (const dock of docks) {
      if (dock.land.x !== entry.at.x || dock.land.y !== entry.at.y) continue;
      context.moveTo(x, y);
      context.lineTo(...dockPoint(dock, 0.34));
    }
    // An isolated Road remains visible as a short dirt patch.
    if (
      entry.kind === "ROAD" &&
      (entry.roadNeighbors?.length ?? 0) === 0 &&
      docks.length === 0
    ) {
      context.moveTo(x - 4 * zoom, y);
      context.lineTo(x + 4 * zoom, y);
    }
    context.stroke();
  }
  // The gangway from the shore to the dock: a thin wooden line.
  if (gangways && docks.length > 0) {
    context.lineCap = "butt";
    for (const [color, width] of [
      [DOCK_LINK_V7.edge, 7],
      [DOCK_LINK_V7.plank, 4],
    ] as const) {
      context.strokeStyle = color;
      context.lineWidth = width * zoom;
      context.beginPath();
      for (const dock of docks) {
        context.moveTo(...dockPoint(dock, 0.4));
        context.lineTo(...dockPoint(dock, 0.84));
      }
      context.stroke();
    }
  }
  context.restore();
}

function selectionCoord(
  view: PlayerViewV7,
  selection: BoardSelectionV7 | null,
): CoordV7 | null {
  if (selection === null) return null;
  if (selection.kind === "TILE") return selection.at;
  if (selection.kind === "UNIT")
    return view.units.find((unit) => unit.id === selection.unitId)?.at ?? null;
  return view.cities.find((city) => city.id === selection.cityId)?.at ?? null;
}

/**
 * Bead pulp_wars-2yc.77: whether the selection is a tile the viewer has
 * not explored (a tap on the fog). A unit or a city seen there is
 * selected with the box as usual.
 */
export function selectsFogV7(
  view: PlayerViewV7,
  selection: BoardSelectionV7 | null,
): boolean {
  if (selection?.kind !== "TILE") return false;
  const { x, y } = selection.at;
  if (x < 0 || y < 0 || x >= view.board.width || y >= view.board.height)
    return false;
  return view.board.tiles[y * view.board.width + x]?.explored === false;
}

/**
 * The giants' signatures (`pulp_wars-w49.32`, RULESET_7_GIANTS.md section
 * 6.1): the hostile unit on the tile behind a crushed defender (straight on
 * from the attacker) and the collision's damage, or null without one.
 */
function crushBlockerHitV7(
  view: PlayerViewV7,
  preview: Pick<CombatPreviewV7, "crush" | "collisionDamage">,
  from: CoordV7,
  to: CoordV7,
): NonNullable<MapCommandTargetV7["giantHits"]>[number] | null {
  if (preview.crush !== "WILL_CRUSH" || preview.collisionDamage <= 0)
    return null;
  const behind = {
    x: to.x + Math.sign(to.x - from.x),
    y: to.y + Math.sign(to.y - from.y),
  };
  const blocker = view.units.find(
    (unit) => unit.at.x === behind.x && unit.at.y === behind.y,
  );
  return blocker === undefined
    ? null
    : {
        at: behind,
        label: `−${preview.collisionDamage}`,
        lethal: preview.collisionDamage >= blocker.hp,
      };
}

/**
 * The giants' signatures (`pulp_wars-w49.32`): the trample of an offered
 * Overstride Move of the viewer's Colossus (RULESET_7_GIANTS.md section
 * 6.5), or null when it steps over no enemy. Only a path that passes a
 * visible unit of another owner asks the engine's exact preview.
 */
function overstrideTrampleV7(
  view: PlayerViewV7,
  command: Extract<CommandV7, { kind: "MOVE" }>,
): {
  readonly label: string;
  readonly semantic: string;
  readonly hits: NonNullable<MapCommandTargetV7["giantHits"]>;
} | null {
  const mover = view.units.find((unit) => unit.id === command.unitId);
  if (
    mover === undefined ||
    mover.form !== "LAND" ||
    !(unitRoleRuleV7(view, mover).abilities as readonly string[]).includes(
      "OVERSTRIDE",
    )
  )
    return null;
  const passed = command.path.slice(0, -1);
  if (
    !view.units.some(
      (unit) =>
        unit.ownerId !== mover.ownerId &&
        passed.some((at) => at.x === unit.at.x && at.y === unit.at.y),
    )
  )
    return null;
  const results = previewTrampleV7(view, command.unitId, command.path);
  if (results === null || results.length === 0) return null;
  const hits = results.flatMap((entry) => {
    const victim = view.units.find((unit) => unit.id === entry.unitId);
    return victim === undefined
      ? []
      : [{ at: victim.at, label: giantHitLabelV7(entry), lethal: entry.dies }];
  });
  const names = results.map((entry) => {
    const victim = view.units.find((unit) => unit.id === entry.unitId);
    return `${victim === undefined ? "a unit" : unitRoleRuleV7(view, victim).label} ${giantHitLabelV7(entry)}${entry.dies ? ", lethal" : ""}`;
  });
  return {
    label: trampleLabelV7(results),
    semantic: `Overstride: tramples ${names.join(" and ")}`,
    hits,
  };
}

/**
 * The giants' signatures (`pulp_wars-w49.32`): the belly badge of a visible
 * Abomination that holds a victim (the public `giants.swallowed`), or
 * undefined.
 */
function swallowedBadgeOfV7(
  view: PlayerViewV7,
  holderUnitId: number,
): SwallowedBadgeV7 | undefined {
  if (view.giants.swallowed.length === 0) return undefined;
  const entry = view.giants.swallowed.find(
    (candidate) => candidate.holderUnitId === holderUnitId,
  );
  if (entry === undefined) return undefined;
  const faction = presentedUnitFactionV7(view, entry.unit);
  return {
    portraitSubject: portraitSubjectV7(entry.unit.role, faction),
    artSubject: unitArtSubjectV7({
      role: entry.unit.role,
      form: "LAND",
      faction,
    }),
    ownerColor: ownerPresentation(view, entry.unit.ownerId).ownerColor,
    hp: entry.unit.hp,
    maxHp: entry.unit.maxHp,
  };
}

function ownerPresentation(
  view: PlayerViewV7,
  ownerId: number | null,
): { readonly ownerColor?: string; readonly ownerSeat?: number } {
  if (ownerId === null) return {};
  const player = view.players.find((candidate) => candidate.id === ownerId);
  return player === undefined
    ? {}
    : {
        // The owner colour is the faction's (bead pulp_wars-b5f.4): one
        // faction per player, so it names the player in every look.
        ownerColor: factionColourV7(player.faction),
        ownerSeat: player.seat,
      };
}

const title = (value: string): string =>
  value
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/^./, (letter) => letter.toUpperCase());
const variant = (at: CoordV7, count: number): number =>
  ((at.x * 31 + at.y * 17) % count) + 1;
const same = (left: CoordV7, right: CoordV7): boolean =>
  left.x === right.x && left.y === right.y;
