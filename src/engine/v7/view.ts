import { deepFreeze } from "../model/freeze";
import { hasAcceptedStateCertificateV7 } from "./accepted-state-certificate";
import type { CityId, PlayerId, UnitId } from "../model/ids";
import {
  REVISION_21_ACHIEVEMENT_IDS_V7,
  ENGINEER_MILL_OUTPUT_V7,
  MUSTER_KINDS_V7,
  REVISION_21_ACHIEVEMENT_REQUIRED_V7,
  explorerTilesRequiredV7,
  revision21AchievementCountsV7,
  type Revision21AchievementIdV7,
} from "./achievements";
import {
  alliedTerritoryClosedV7,
  combinedNetworkCityIdsV7,
  combinedNetworkRoadKeysV7,
  networkNodeComponentsV7,
  ownIceChainPathV7,
  seaLinksOverOwnIceV7,
  seaLinksV7,
  isActivePortV7,
  landTradeCityIdsV7,
  marketCoinsV7,
  seaTradeCityIdsV7,
} from "./economy";
import {
  MONUMENT_POPULATION_V7,
  factionHasFavourV7,
  isResourceRevealedV7,
  unitRoleRuleV7,
  FIELD_DEFENSE_FORTIFICATION_LEVELS_V7,
  ICE_FORTRESS_FORTIFICATION_LEVELS_V7,
} from "../rules/ruleset-v7";
import { favourOfV7 } from "./cult";
import {
  daemonControlV7,
  daemonIsBoundV7,
  daemonRoleV7,
  holdingStrandsV7,
  impBroodV7,
} from "./cult-channel";
import { massOnDoorstepV7 } from "./cult-mass";
import {
  missionStatusV7,
  type PublicMissionStatusV7,
} from "./missions/objectives";
import {
  isUnitVisibleToPlayerV7,
  sharedExplorationStateV7,
} from "./observation";
import { spatialContributionAtV7 } from "./spatial-economy";
import { knownWinterV7 } from "./ice-folk";
import { publicBloodDebtsV7 } from "./ledger";
import { factionMarkerKnowledgeV7 } from "./markers";
import { crumbsBiteV7 } from "./candy";
import type {
  BoardSizeV7,
  BiomeIdV7,
  AchievementIdV7,
  CandyStatusEntryV7,
  FrozenStatusV7,
  CoordV7,
  CowedCityV7,
  HexCooldownV7,
  CrumbsV7,
  CuriosityV7,
  SugarRushStatusV7,
  MothershipBeamsV7,
  PublicBloodDebtV7,
  MonsterStateV7,
  EggStatusV7,
  FactionIdV7,
  FactionTreeIdV7,
  FavourEntryV7,
  GameStateV7,
  GripV7,
  SummonedRoleIdV7,
  IceTileV7,
  ImprovementIdV7,
  MatchOutcomeV7,
  MatchSetupV7,
  NinthUnitStateV7,
  BarricadeV7,
  PendingChoiceV7,
  PlayerColorV7,
  PlayerStateV7,
  PopulationContributionV7,
  ResourceIdV7,
  RewardIdV7,
  RitualKindV7,
  RulesetIdV7,
  ShieldStatusV7,
  TerrainIdV7,
  UnitActivationV7,
  UnitFormV7,
  UnitRoleIdV7,
} from "./types";
import { publicUnitStatsV7, type PublicUnitStatsV7 } from "./unit-stats";
import { allOwnedUnitsV7, barricadesOfV7 } from "./units";
import { cityHasWallsV7, cityOfferedPopulationV7 } from "./types";
import { scoresV7, type PlayerScoreV7 } from "./score";
import { matchSummaryV7, type MatchSummaryV7 } from "./star-grade";
import { PERFECTION_ROUNDS_V7, gameModeOfV7, type GameModeV7 } from "./types";

export const UNKNOWN_RESOURCE_V7 = "UNKNOWN_RESOURCE" as const;
export type PublicResourceV7 = ResourceIdV7 | null | typeof UNKNOWN_RESOURCE_V7;

export type PlayerTileViewV7 =
  | {
      readonly at: CoordV7;
      readonly explored: false;
      readonly diplomaticBlock?: "ALLIED_TERRITORY";
    }
  | {
      readonly at: CoordV7;
      readonly explored: true;
      readonly biome: BiomeIdV7 | null;
      readonly terrain: TerrainIdV7;
      readonly resource: PublicResourceV7;
      readonly improvement: ImprovementIdV7 | null;
      readonly road: boolean;
      readonly fieldDefense: boolean;
      readonly fortificationLevel: number | null;
      readonly site: "CAPITAL" | "VILLAGE" | "CITY" | null;
      readonly territoryCityId: CityId | null;
      readonly territoryOwnerId: PlayerId | null;
      /**
       * The Ice Folk revision (section 6.5): the derived Snow the viewer
       * knows of: territory and Deep Winter Snow, and the Blizzard of a
       * Witch the viewer can see. The UI draws the overlay from it.
       * `viewForV7` always sets both flags on an explored tile; they are
       * optional in the type only so that hand-built scene fixtures (art
       * review scenes) need not spell out `false`. Readers test `=== true`.
       */
      readonly snow?: boolean;
      /** Within 1 of an Ice Witch the viewer can see (water included). */
      readonly blizzard?: boolean;
    };

export interface PlayerBoardViewV7 {
  readonly width: BoardSizeV7;
  readonly height: BoardSizeV7;
  readonly tiles: readonly PlayerTileViewV7[];
  /** Real territory edges touching explored ground; no tile content is projected. */
  readonly territoryBorders: readonly PublicTerritoryBorderV7[];
}

export interface PublicTerritoryBorderV7 {
  readonly at: CoordV7;
  readonly edge: "NORTH" | "EAST" | "SOUTH" | "WEST";
  /** Present only where the owners differ. */
  readonly ownerId: PlayerId | null;
  /** Both owners only when both adjacent territory tiles are explored. */
  readonly sharedOwnerIds: readonly [PlayerId, PlayerId] | null;
  /** Visible city centers whose actual territory ends on this edge. */
  readonly cityIds: readonly CityId[];
}

export interface PublicPlayerV7 {
  readonly id: PlayerId;
  readonly seat: number;
  readonly controller: "HUMAN" | "AI";
  readonly color: PlayerColorV7;
  readonly faction: FactionIdV7;
  readonly factionTreeId: FactionTreeIdV7;
  readonly originalCapitalCityId: CityId;
  readonly status: "ACTIVE" | "ELIMINATED";
}

export interface PublicCityV7 {
  readonly id: CityId;
  readonly ownerId: PlayerId;
  readonly at: CoordV7;
  readonly level: number;
  readonly permanentPopulation: number;
  readonly economicPopulation: number;
  readonly population: number;
  readonly isCapital: boolean;
  readonly expanded: boolean;
  readonly landGrantUsed: boolean;
  /** Owner-private shared TRAIN/TRAIN_NAVAL/LAND_GRANT availability. */
  readonly cityActionAvailable?: boolean;
  readonly rewards: readonly {
    readonly reachedLevel: number;
    readonly reward: RewardIdV7;
  }[];
  /**
   * The giants' signatures (docs/product/RULESET_7_GIANTS.md section 6.7):
   * the city's Walls were torn down (public: Walls are). Present only then.
   */
  readonly wallsRazed?: true;
  /**
   * The Cultists (docs/product/RULESET_7_CULTISTS.md section 5.3): the
   * population the city gave up in Offerings (public, as its population
   * is). Present only when it is above 0.
   */
  readonly offeredPopulation?: number;
}

export interface PublicUnitV7 {
  readonly id: UnitId;
  readonly ownerId: PlayerId;
  readonly homeCityId: CityId | null;
  readonly role: UnitRoleIdV7;
  /** Revision 19: `EGG` for a Dinosaur Egg (see `PlayerViewV7.eggs`). */
  readonly form: UnitFormV7;
  readonly at: CoordV7;
  readonly hp: number;
  readonly maxHp: number;
  readonly kills: number;
  readonly veteran: boolean;
  readonly captureEligible: boolean;
  readonly activation: UnitActivationV7;
  /**
   * The giants' signatures (Break Off): `GINGERBREAD_MAN` on a Gingerbread
   * Man (a Toffee Trooper in every rule; public, it is how the unit looks).
   */
  readonly variant?: "GINGERBREAD_MAN";
  /**
   * The Cultists (docs/product/RULESET_7_CULTISTS.md section 4.2): the
   * summoned role of a summoned unit (a Horror), public like its role: it
   * is what the unit is. Its `role` is then a mechanical role nothing
   * should show; read its rule with `unitRoleRuleV7`. Absent otherwise.
   */
  readonly summoned?: SummonedRoleIdV7;
  /**
   * The Ledger (`pulp_wars-v0uy`, 7r155): `true` on an assembled Clockwork
   * Gunner, whose blood debt is the Assemble price. Absent otherwise.
   */
  readonly assembled?: true;
}

/**
 * The Cultists (section 6.2): a strand the viewer sees: its cultist is
 * visible (a channeller is Candlelit: every unit on an explored tile is
 * visible, so its candle shows on every explored tile). `daemonUnitId` is
 * null when the viewer does not see the daemon.
 */
export interface PublicStrandV7 {
  readonly cultistUnitId: UnitId;
  readonly daemonUnitId: UnitId | null;
}

/**
 * The Cultists (section 6.2): the channel of a daemon the viewer sees: its
 * Control and its holding strands as the board stands (what its seat's
 * Start Turn check would count now; public, like the pips under it).
 * The Cult redesign (`pulp_wars-mch9.36`, section 7.3): `broodOf`, only on
 * an Imp short of its Control by its own strands that a neighbour's Brood
 * holds as the board stands, names that neighbour (the Imp whose strand
 * holds it; public, like the strands). `pulp_wars-mch9.37` (section 7.4):
 * `doorstep`, only on a Gibbering Mass on its Doorstep as the board stands
 * (on or beside an own city center, or beside an own standing idol): it
 * needs no strand at the check (the Control preview's `DOORSTEP`).
 */
export interface PublicDaemonV7 {
  readonly unitId: UnitId;
  readonly role: SummonedRoleIdV7;
  readonly control: number;
  readonly strands: number;
  readonly broodOf?: UnitId;
  readonly doorstep?: true;
}

/**
 * The Cultists (`pulp_wars-mch9.7`, section 7.1, "Public"): a ritual under
 * way that the viewer knows of: it sees a participant, or it has explored
 * the marked tile. `leaderUnitId` is null when the viewer does not see the
 * leader; `chanterUnitIds` are the chanters it sees (each a candle on the
 * board; a participant on an explored tile is always visible), sorted;
 * `chanters` is how many still chant (public, like the countdown: it is the
 * star's damage); `at` is the marked tile, null when the viewer has not
 * explored it. Every ritual completes at the start of its seat's next turn
 * (`playerId`), so the countdown is one turn of that seat.
 */
export interface PublicRitualV7 {
  readonly kind: RitualKindV7;
  readonly playerId: PlayerId;
  readonly leaderUnitId: UnitId | null;
  readonly chanterUnitIds: readonly UnitId[];
  readonly chanters: number;
  readonly at: CoordV7 | null;
}

/**
 * The Cultists (`pulp_wars-mch9.8`, section 9.3): a visible Tentacle: the
 * neutral turns it has left before it sinks (public: it rose in plain
 * sight), its Caller when the viewer sees that unit, and the unit it holds
 * (Grab) when the viewer sees that unit.
 */
export interface PublicTentacleV7 {
  readonly unitId: UnitId;
  readonly callerUnitId: UnitId | null;
  readonly turnsLeft: 1 | 2 | 3;
  readonly grabbedUnitId: UnitId | null;
}

export interface PublicLeaderboardEntryV7 {
  readonly playerId: PlayerId;
  readonly seat: number;
  readonly controller: "HUMAN" | "AI";
  readonly color: PlayerColorV7;
  readonly faction: FactionIdV7;
  readonly status: "ACTIVE" | "ELIMINATED";
  readonly isViewer: boolean;
  readonly cityCount: number;
  readonly livingUnitCount: number;
  /**
   * Score and modes (docs/product/RULESET_7_SCORE_AND_STARS.md section
   * 3.4): every player's score total is public, like its city and unit
   * counts; it reveals no tile, unit, or technology.
   */
  readonly score: number;
}

/**
 * Score and modes (section 3.4 and 9.3): what a viewer knows of the score.
 * `breakdowns` holds the viewer's own breakdown while the match runs and
 * every player's once it is over (in `players` order); `peaks` are every
 * player's `peakScore` (past totals, public); `summary` is the end of match
 * with the human seat's grade, null while the match runs.
 */
export interface PlayerScoreViewV7 {
  readonly gameMode: GameModeV7;
  /** `PERFECTION_ROUNDS_V7` in Perfection, null in Domination. */
  readonly roundLimit: number | null;
  /** In Perfection, the rounds after the current one (0 in round 30). */
  readonly roundsLeft: number | null;
  readonly breakdowns: readonly PlayerScoreV7[];
  readonly peaks: readonly {
    readonly playerId: PlayerId;
    readonly peakScore: number;
  }[];
  readonly summary: MatchSummaryV7 | null;
}

export type PublicImprovementValueV7 = {
  readonly at: CoordV7;
  readonly improvement:
    | "WINDMILL"
    | "SAWMILL"
    | "FORGE"
    | "WORKSHOP"
    | "MARKET"
    | "MONUMENT"
    | "SHIPYARD";
  readonly level: number;
  readonly measure: "POPULATION" | "COIN_INCOME";
  readonly contributingTiles: readonly CoordV7[];
};

export type AchievementProgressV7 =
  | {
      readonly achievement: "EXPLORER";
      readonly currentExploredTiles: number;
      /** Half the board's tiles, rounded up (the economy rejig, 7r54). */
      readonly requiredExploredTiles: number;
    }
  | {
      readonly achievement: "ENGINEER";
      readonly currentMaximumOutput: number;
      readonly requiredOutput: typeof ENGINEER_MILL_OUTPUT_V7;
    }
  | {
      readonly achievement: "MUSTER";
      readonly currentDistinctTrainableRoles: number;
      readonly requiredDistinctTrainableRoles: typeof MUSTER_KINDS_V7;
    }
  // Revision 21: Conqueror, Land Baron, Sea Dog, and Slayer share one shape.
  | {
      readonly achievement: Revision21AchievementIdV7;
      readonly current: number;
      readonly required: number;
    };

export type PublicPopulationContributionV7 =
  | (Omit<PopulationContributionV7, "source"> & {
      readonly source: Exclude<
        PopulationContributionV7["source"],
        { kind: "MONUMENT" }
      >;
    })
  | (Omit<PopulationContributionV7, "amount" | "category" | "source"> & {
      readonly category: "LIVE";
      /** `MONUMENT_POPULATION_V7` (3 since the economy rejig, 7r54). */
      readonly amount: 3;
      /**
       * Public to every viewer that has explored its tile (pulp_wars-d8xm,
       * the user 2026-10-25): a Monument's look is fixed for the whole
       * match by the faction that built it and the achievement that paid
       * for it, whoever owns it now and whoever looks, so both are
       * published. (From revision 5 to `7r114` the achievement was the
       * current owner's alone, and another viewer saw the builder's
       * obelisk, so the look changed when the city changed hands.)
       */
      readonly source: {
        readonly kind: "MONUMENT";
        readonly achievement: AchievementIdV7;
        readonly at: CoordV7;
        /** The builder's faction (pulp_wars-eu3r.3). */
        readonly builderFaction: FactionIdV7;
      };
    });

export interface PlayerViewV7 {
  readonly schemaVersion: 7;
  readonly rulesetId: RulesetIdV7;
  readonly commandIndex: number;
  readonly setup: MatchSetupV7;
  readonly humanPlayerId: PlayerId;
  readonly round: number;
  readonly activeSeatIndex: number;
  readonly turnOrder: readonly PlayerId[];
  readonly viewer: PlayerStateV7;
  readonly achievementProgress: readonly AchievementProgressV7[];
  readonly players: readonly PublicPlayerV7[];
  readonly leaderboard: readonly PublicLeaderboardEntryV7[];
  readonly board: PlayerBoardViewV7;
  readonly cities: readonly PublicCityV7[];
  readonly populationContributions: readonly PublicPopulationContributionV7[];
  readonly improvementValues: readonly PublicImprovementValueV7[];
  readonly units: readonly PublicUnitV7[];
  readonly unitStats: readonly PublicUnitStatsV7[];
  readonly naval: PublicNavalFactsV7;
  readonly treasureChests: readonly CoordV7[];
  /**
   * Map curiosities (docs/product/RULESET_7_MAP_CURIOSITIES.md section
   * 10.4): the curiosities on tiles the viewer has explored, sorted by
   * (y, x). A curiosity is public on an explored tile.
   */
  readonly curiosities: readonly CuriosityV7[];
  /**
   * The naval branch, the frozen sea
   * (docs/product/RULESET_7_NAVAL_BRANCH.md section 8.3): the ice on tiles
   * the viewer has explored, sorted by (y, x). Ice is public like a unit on
   * an explored tile: the viewer sees it appear and melt there.
   */
  readonly ice: readonly PublicIceTileV7[];
  /**
   * Map curiosities (section 8.8; round 2, section 32.5): every visible
   * neutral unit (a unit in `units` owned by the neutral owner) with its
   * breed, its home, and its `provokedBy`
   * filtered to the units the viewer can see, sorted by unit ID. The
   * Cultists (`pulp_wars-mch9.6`): a visible Unbound daemon's entry carries
   * `unbound` (its summoner's seat and whether it is Furious). A visible
   * Tentacle (`pulp_wars-mch9.8`) has the breed `TENTACLE`; its lifetime
   * and its Grab are in `cult.tentacles`.
   */
  readonly monsters: readonly MonsterStateV7[];
  /**
   * Revision 13: the Graves on tiles the viewer has explored. Hidden markers
   * (`pulp_wars-nvoz`, 7r156): an Undead viewer's only, empty for any other.
   */
  readonly graves: readonly CoordV7[];
  /**
   * Revision 14: the Plague status of every unit in `units`, sorted by unit
   * ID. The source Lich is named only when the viewer can see it.
   */
  readonly plagued: readonly PublicPlagueStatusV7[];
  /** Revision 14: the Bitten status of every unit in `units`, by unit ID. */
  readonly bitten: readonly PublicBittenStatusV7[];
  /**
   * Revision 19: the countdown of every Egg in `units`, sorted by unit ID
   * (an Egg's role, HP, and countdown are public on a visible Egg).
   */
  readonly eggs: readonly EggStatusV7[];
  /**
   * The Martian revision: the Shield of every unit in `units` whose Shield
   * is at least 1, sorted by unit ID (a visible unit's Shield is public).
   */
  readonly shields: readonly ShieldStatusV7[];
  /**
   * The Mind Control revision (section 6): every mind-controlled unit in
   * `units` and `burrowed`, sorted by unit ID; its Brain is named only when
   * the viewer can see it, and its original owner is public.
   */
  readonly mindControlled: readonly PublicMindControlledStatusV7[];
  /**
   * Ice Folk Freeze (`pulp_wars-w49.37`, section 21.2): the Frozen entries
   * of every unit in `units`, sorted by unit ID (Frozen is public on a
   * visible unit).
   */
  readonly frozen: readonly FrozenStatusV7[];
  /**
   * The Dwarf revision (section 5.2): every mound on a tile the viewer has
   * explored (every own mound is), sorted by unit ID, with the public
   * fields of the burrowed record (`at` is the mound tile) and its Mole. A
   * mound is public exactly as a unit on that tile would be.
   */
  readonly burrowed: readonly PublicBurrowedEntryV7[];
  /** The Dwarf revision (section 5.4): `surfacedThisTurn` of visible units. */
  readonly surfacedThisTurn: readonly UnitId[];
  /** The Dwarf revision (section 6.3): `bombedThisTurn` of visible units. */
  readonly bombedThisTurn: readonly UnitId[];
  /**
   * The Martian balance revision (`pulp_wars-1wy.3`): `beamedThisTurn` and
   * `tractorUsedThisTurn` of visible units.
   */
  readonly beamedThisTurn: readonly UnitId[];
  readonly tractorUsedThisTurn: readonly UnitId[];
  /**
   * `pulp_wars-eg3k` (7r146): the `mothershipBeams` entries of visible
   * units (the Beam Downs each Mothership made this turn); absent when there
   * is none, as in the state.
   */
  readonly mothershipBeams?: readonly MothershipBeamsV7[];
  /**
   * The Ledger (`pulp_wars-v0uy`, 7r155): the blood debts of the units the
   * viewer sees (on the board or as a mound), sorted by (`playerId`,
   * `unitId`), with their terms; absent when there is none, as in the state.
   * A hidden debtor's entry is left out, for the seat it owes as well.
   * Hidden markers (`pulp_wars-nvoz`, 7r156): a Dwarf viewer's only (its own
   * and those of another Dwarf seat), absent for any other.
   */
  readonly bloodDebts?: readonly PublicBloodDebtV7[];
  /**
   * The Candy revision (docs/product/RULESET_7_CANDY.md section 12.14): the
   * `sugarRush` entries of visible units, sorted by unit ID.
   */
  readonly sugarRush: readonly SugarRushStatusV7[];
  /**
   * The Candy revision (section 12.14): the Crumbs on tiles the viewer has
   * explored, sorted by (y, x), each with its owner's Peppermint Surprise
   * damage (`bite`). Hidden markers (`pulp_wars-nvoz`, 7r156): a Candy
   * viewer's only, empty for any other.
   */
  readonly crumbs: readonly PublicCrumbsV7[];
  /** The Candy revision: `splattedThisTurn` of visible units. */
  readonly splattedThisTurn: readonly UnitId[];
  /** The Candy revision: `tossedThisTurn` of visible units. */
  readonly tossedThisTurn: readonly UnitId[];
  /**
   * The Candy redesign (docs/product/RULESET_7_CANDY_REDESIGN.md section
   * 6.2): the Stuck and Toothache entries of visible units (public, like
   * Chill), sorted by unit ID.
   */
  readonly stuck: readonly CandyStatusEntryV7[];
  readonly toothache: readonly CandyStatusEntryV7[];
  /**
   * The Candy redesign (section 7.2): the Glazed tiles of the active seat's
   * turn on tiles the viewer has explored, sorted by (y, x).
   */
  readonly glazedThisTurn: readonly CoordV7[];
  /**
   * The Dinosaur pass, correction: `huntedThisTurn` of visible units (the
   * targets a Caveman of the active seat has Pack Hunt against).
   */
  readonly huntedThisTurn: readonly UnitId[];
  /**
   * Goblin explosions and Berserk (`pulp_wars-w49.35`): `berserkThisTurn`
   * of visible units (+1 Move, no stop in hostile zones of control).
   */
  readonly berserkThisTurn: readonly UnitId[];
  /**
   * The Vampire and Banshee rework (`pulp_wars-ty6i`): `terrorThisTurn`
   * (the units a Banshee's Wail terrified: they do not strike back this
   * turn) and `feastedThisTurn` (the Vampires whose kill allows one more
   * attack), each of visible units.
   */
  readonly terrorThisTurn: readonly UnitId[];
  readonly feastedThisTurn: readonly UnitId[];
  /**
   * The ninth unit (`pulp_wars-w49.17`, 7r55): the marked Graves on tiles
   * the viewer has explored (an Undead viewer's only, like the Graves, with
   * the seat the Wight returns for), and the risen Wights and Cracked units among the visible
   * units.
   */
  readonly ninthUnit: NinthUnitStateV7;
  /**
   * Dwarf crowd control (`pulp_wars-w49.33`): every Barricade on a tile the
   * viewer has explored (a structure, public like a mound),
   * sorted by (y, x), with its owner and HP.
   */
  readonly barricades: readonly BarricadeV7[];
  /**
   * The giants' signatures (docs/product/RULESET_7_GIANTS.md section 6.2):
   * the held victims the viewer knows of: those of the visible Abominations
   * (shown on the holder) and every victim of its own (it always knows its
   * units), sorted by holder.
   */
  readonly giants: {
    readonly swallowed: readonly PublicSwallowedV7[];
  };
  /**
   * The Cultists (docs/product/RULESET_7_CULTISTS.md section 3): Favour is
   * public. One entry per Cult seat still in the match, in `players` order,
   * with its Favour (0 for a seat that has none); empty in a match without
   * a Cult seat. A view captured before the Cultists has no `cult` key;
   * read a seat's Favour with `favourOfV7`.
   */
  readonly cult: {
    readonly favour: readonly FavourEntryV7[];
    /**
     * The channel (`pulp_wars-mch9.5`, sections 6.2 and 8.4), for the
     * units the viewer sees: the strands (by cultist), the grips whose
     * Thing and cultist are both visible, and every visible bound daemon
     * with its Control and holding strands. All empty in a match without a
     * Cult seat. (The raised idols went with the Cult redesign's lasting
     * aura, `pulp_wars-mch9.33`: `standingIdolsV7` reads them from the
     * units and their statuses.)
     */
    readonly strands: readonly PublicStrandV7[];
    readonly grips: readonly GripV7[];
    readonly daemons: readonly PublicDaemonV7[];
    /**
     * Rituals (`pulp_wars-mch9.7`, section 7.1): the rituals under way that
     * the viewer knows of, in leader unit-ID order (see
     * {@link PublicRitualV7}). Empty in a match without a Cult seat.
     */
    readonly rituals: readonly PublicRitualV7[];
    /**
     * Proclaim (section 8.6): the Cowed cities among the cities the viewer
     * sees (public: `cowed`), sorted by city.
     */
    readonly cowed: readonly CowedCityV7[];
    /**
     * Hexes and tricks (`pulp_wars-mch9.8`, sections 9.1 to 9.3 and 8.2),
     * for the units the viewer sees, each sorted by unit: the frogs, the
     * Hexers and Familiars whose trick is on cooldown (with the Start
     * Turns of their owner left), the Chosen that taunt, and the Tentacles
     * (see {@link PublicTentacleV7}). All empty in a match without a Cult
     * seat.
     */
    readonly frogs: readonly UnitId[];
    readonly hexCooldowns: readonly HexCooldownV7[];
    readonly tentacles: readonly PublicTentacleV7[];
  };
  /** Score and modes (section 3.4): the score the viewer may know. */
  readonly score: PlayerScoreViewV7;
  readonly pendingChoices: readonly PendingChoiceV7[];
  readonly outcome: MatchOutcomeV7 | null;
  /**
   * Mission objectives (`pulp_wars-v642.1`, `pulp-wars-poc-7r82`;
   * docs/product/CAMPAIGN.md section 10.1): the public state of the
   * mission's objective, the same for every viewer. Present exactly in a
   * `MISSION` match of a registered mission; a view of any other match has
   * no such key.
   */
  readonly mission?: PublicMissionStatusV7;
}

/**
 * The giants' signatures (section 6.2): a held victim in a player's view.
 * `homeCityId` is owner-private (null for another player's victim), as for
 * any unit.
 */
export interface PublicSwallowedV7 {
  readonly holderUnitId: UnitId;
  readonly unit: {
    readonly id: UnitId;
    readonly ownerId: PlayerId;
    readonly role: UnitRoleIdV7;
    readonly hp: number;
    readonly maxHp: number;
    readonly homeCityId: CityId | null;
  };
}

/**
 * The Candy revision (section 12.14): Crumbs in a player's view. `bite` is
 * the damage an eater takes (the owner's `crumbsBite`: 0 without Peppermint
 * Surprise).
 */
export interface PublicCrumbsV7 extends CrumbsV7 {
  readonly bite: number;
}

/**
 * The frozen sea (naval branch section 8.3): an ice tile in a player's
 * view, as stored (its place and owner). The naval branch rebuilt
 * (`pulp_wars-tzk6`, 7r137) retired `thick` and `cracked` with Glacier.
 */
export type PublicIceTileV7 = IceTileV7;

/** The Dwarf revision (section 5.2): a mound in a player's view. */
export interface PublicBurrowedEntryV7 {
  readonly unit: PublicUnitV7;
  readonly moleUnitId: UnitId | null;
}

/** The Mind Control revision: the public status of a controlled unit. */
export interface PublicMindControlledStatusV7 {
  readonly unitId: UnitId;
  readonly brainUnitId: UnitId | null;
  readonly originalOwnerId: PlayerId;
}

/**
 * Revision 14 public Plague status of a visible unit. Revision 15:
 * `turnsRemaining` (1–3) is how many more of its owner's Start Turns deal
 * Plague damage; the unit spreads Plague only while it is 3.
 */
export interface PublicPlagueStatusV7 {
  readonly unitId: UnitId;
  readonly sourceUnitId: UnitId | null;
  readonly turnsRemaining: number;
}

/** Revision 14 public Bitten status: whose Zombie the unit would rise as. */
export interface PublicBittenStatusV7 {
  readonly unitId: UnitId;
  readonly biterPlayerId: PlayerId;
}

export interface PublicNavalFactsV7 {
  readonly ownedPorts: readonly {
    readonly at: CoordV7;
    readonly cityId: CityId;
    readonly status: "ACTIVE" | "BLOCKADED";
    /**
     * `pulp_wars-5ti.12`: the dock is joined to its own city's center in
     * the connection network (beside the center, or by Road tiles and
     * other docks); a blockaded dock is not.
     */
    readonly joinsCity: boolean;
  }[];
  readonly tradeCityIds: readonly CityId[];
  readonly landTradeCityIds: readonly CityId[];
  readonly seaTradeCityIds: readonly CityId[];
  readonly networkCityIds: readonly CityId[];
  readonly networkRoads: readonly CoordV7[];
  readonly seaRoutes: readonly {
    readonly fromCityId: CityId;
    readonly toCityId: CityId;
    readonly path: readonly CoordV7[];
  }[];
  readonly recoverableNavalUnitIds: readonly UnitId[];
}

/**
 * `pulp_wars-2yc.79`: the views of accepted states, which are validated and
 * deep-frozen before they are certified and so never change. A view is a
 * pure function of its state and viewer and is itself deep-frozen, so the
 * same object serves every later ask (the browser asks for the human's
 * view of each accepted state several times: the boundary, the event
 * projection, the snapshot).
 */
const CERTIFIED_VIEWS_V7 = new WeakMap<
  GameStateV7,
  Map<PlayerId, PlayerViewV7>
>();

export function viewForV7(
  input: GameStateV7,
  viewerId: PlayerId,
): PlayerViewV7 {
  const certified = hasAcceptedStateCertificateV7(input);
  if (certified) {
    const remembered = CERTIFIED_VIEWS_V7.get(input)?.get(viewerId);
    if (remembered !== undefined) return remembered;
  }
  // Cooperative sharing (`pulp_wars-vfb0`, 7r150): an allied AI seat's view
  // reads the exploration it shares (already so in every state the reducer
  // returned; a hand-built state is shared here as the reducer would).
  const state = sharedExplorationStateV7(input);
  const viewer = state.players.find((player) => player.id === viewerId);
  if (viewer === undefined) throw new RangeError(`Unknown viewer: ${viewerId}`);
  const mission = missionStatusV7(state);
  const explored = new Set(viewer.explored.map(key));
  // Hidden markers (`pulp_wars-nvoz`, 7r156): Graves, Crumbs, and blood
  // debts are known to the seats of their own faction only.
  const markers = factionMarkerKnowledgeV7(viewer.faction);
  // The Ice Folk revision section 6.5: the Snow and Blizzard the viewer knows.
  const winter = knownWinterV7(
    state,
    viewerId,
    new Set(viewer.explored.map((at) => at.y * state.board.width + at.x)),
  );
  const visibleCities = state.cities.filter((city) =>
    explored.has(key(city.at)),
  );
  const visibleCityIds = new Set(visibleCities.map((city) => city.id));
  const citiesById = new Map(
    state.cities.map((city) => [city.id, city] as const),
  );
  const ownedPorts = state.board.tiles
    .filter(
      (tile) =>
        explored.has(key(tile.at)) &&
        (tile.improvement === "PORT" || tile.improvement === "SHIPYARD") &&
        state.cities.find((city) => city.id === tile.territoryCityId)
          ?.ownerId === viewerId,
    )
    .map((tile) => {
      const components = networkNodeComponentsV7(state, viewerId);
      const center = citiesById.get(tile.territoryCityId as CityId)?.at;
      const component = components.get(key(tile.at));
      return {
        at: tile.at,
        cityId: tile.territoryCityId as CityId,
        status: isActivePortV7(state, tile.at, viewerId)
          ? ("ACTIVE" as const)
          : ("BLOCKADED" as const),
        joinsCity:
          center !== undefined &&
          component !== undefined &&
          component === components.get(key(center)),
      };
    });
  const tiles: PlayerTileViewV7[] = state.board.tiles.map((tile) => {
    const territory =
      tile.territoryCityId === null
        ? null
        : citiesById.get(tile.territoryCityId);
    if (!explored.has(key(tile.at))) {
      // Cooperative sharing (`pulp_wars-vfb0`, 7r150): only territory closed
      // to the viewer's units is blocked (an ally's center, which a sharing
      // ally has always explored, or any allied tile in a teams match).
      return territory !== null &&
        territory !== undefined &&
        alliedTerritoryClosedV7(
          state.setup,
          state.humanPlayerId,
          viewerId,
          territory.ownerId,
          tile.site !== null,
        )
        ? { at: tile.at, explored: false, diplomaticBlock: "ALLIED_TERRITORY" }
        : { at: tile.at, explored: false };
    }
    return {
      at: tile.at,
      explored: true,
      biome: tile.biome,
      terrain: tile.terrain,
      resource: publicResourceV7(tile, viewer.researchedTechs),
      improvement: tile.improvement,
      road: tile.road,
      fieldDefense: tile.fieldDefense,
      fortificationLevel:
        territory !== undefined &&
        territory !== null &&
        (territory.ownerId === viewerId ||
          state.units.some(
            (unit) =>
              same(unit.at, tile.at) &&
              isUnitVisibleToPlayerV7(state, viewerId, unit),
          ))
          ? tileFortificationLevel(state, tile.at, territory)
          : null,
      site: tile.site,
      territoryCityId:
        tile.territoryCityId === null ||
        visibleCityIds.has(tile.territoryCityId)
          ? tile.territoryCityId
          : null,
      territoryOwnerId: territory?.ownerId ?? null,
      snow: winter.snow.has(tile.at.y * state.board.width + tile.at.x),
      blizzard: winter.blizzard.has(tile.at.y * state.board.width + tile.at.x),
    };
  });
  const tilesByCoord = new Map(
    state.board.tiles.map((tile) => [key(tile.at), tile] as const),
  );
  const territoryBorders: PublicTerritoryBorderV7[] = [];
  const directions = [
    { edge: "NORTH", dx: 0, dy: -1 },
    { edge: "EAST", dx: 1, dy: 0 },
    { edge: "SOUTH", dx: 0, dy: 1 },
    { edge: "WEST", dx: -1, dy: 0 },
  ] as const;
  for (const tile of state.board.tiles) {
    for (const { edge, dx, dy } of directions) {
      // Interior edges are emitted once. West and north still cover board edges.
      if (
        (edge === "WEST" && tile.at.x > 0) ||
        (edge === "NORTH" && tile.at.y > 0)
      )
        continue;
      const neighbor = tilesByCoord.get(
        key({ x: tile.at.x + dx, y: tile.at.y + dy }),
      );
      if (
        !explored.has(key(tile.at)) &&
        (neighbor === undefined || !explored.has(key(neighbor.at)))
      )
        continue;
      const leftCity = tile.territoryCityId;
      const rightCity = neighbor?.territoryCityId ?? null;
      if (leftCity === rightCity) continue;
      const leftOwner =
        leftCity === null ? null : (citiesById.get(leftCity)?.ownerId ?? null);
      const rightOwner =
        rightCity === null
          ? null
          : (citiesById.get(rightCity)?.ownerId ?? null);
      const ownerId =
        leftOwner === rightOwner ? null : (leftOwner ?? rightOwner);
      const sharedOwnerIds =
        neighbor !== undefined &&
        explored.has(key(tile.at)) &&
        explored.has(key(neighbor.at)) &&
        leftOwner !== null &&
        rightOwner !== null &&
        leftOwner !== rightOwner
          ? ([leftOwner, rightOwner] as const)
          : null;
      const cityIds = [leftCity, rightCity].filter(
        (cityId): cityId is CityId =>
          cityId !== null && visibleCityIds.has(cityId),
      );
      if (ownerId === null && cityIds.length === 0) continue;
      territoryBorders.push({
        at: tile.at,
        edge,
        ownerId,
        sharedOwnerIds,
        cityIds,
      });
    }
  }
  const visibleUnits = state.units.filter((unit) =>
    isUnitVisibleToPlayerV7(state, viewerId, unit),
  );
  const visibleUnitIds = new Set(visibleUnits.map((unit) => unit.id));
  // The Cult redesign (`pulp_wars-mch9.36`): each seat's Brood, read once.
  const broods = new Map<PlayerId, ReadonlyMap<UnitId, UnitId>>();
  const broodOfSeat = (playerId: PlayerId): ReadonlyMap<UnitId, UnitId> => {
    let brood = broods.get(playerId);
    if (brood === undefined) {
      brood = impBroodV7(state, state.units, playerId);
      broods.set(playerId, brood);
    }
    return brood;
  };
  // The Dwarf revision section 5.3: a mound is visible on an explored tile.
  const visibleBurrowed = state.burrowed.filter(
    (entry) =>
      entry.unit.ownerId === viewerId || explored.has(key(entry.unit.at)),
  );
  const visibleBurrowedIds = new Set(
    visibleBurrowed.map((entry) => entry.unit.id),
  );
  const publicUnit = (unit: GameStateV7["units"][number]): PublicUnitV7 => {
    return {
      id: unit.id,
      ownerId: unit.ownerId,
      homeCityId: unit.ownerId === viewerId ? unit.homeCityId : null,
      role: unit.role,
      form: unit.form,
      at: unit.at,
      hp: unit.hp,
      maxHp: unit.maxHp,
      kills: unit.kills,
      veteran: unit.veteran,
      captureEligible: unit.captureEligible,
      activation:
        unit.ownerId === viewerId
          ? unit.activation
          : { ...unit.activation, tendedThisTurn: false },
      ...(unit.variant === undefined ? {} : { variant: unit.variant }),
      ...(unit.summoned === undefined ? {} : { summoned: unit.summoned }),
      ...(unit.assembled === undefined ? {} : { assembled: unit.assembled }),
    };
  };
  const publicUnits = visibleUnits.map(publicUnit);
  const visibleContributions = state.populationContributions.flatMap(
    (contribution): readonly PublicPopulationContributionV7[] => {
      if (!explored.has(key(contribution.source.at))) return [];
      const owner = state.cities.find(
        (city) => city.id === contribution.cityId,
      )?.ownerId;
      if (contribution.source.kind !== "MONUMENT")
        return owner === viewerId
          ? [{ ...contribution, source: contribution.source }]
          : [];
      return [
        {
          ...contribution,
          category: "LIVE",
          amount: MONUMENT_POPULATION_V7,
          // Public (pulp_wars-d8xm): its achievement and builder fix its
          // look for every viewer.
          source: contribution.source,
        },
      ];
    },
  );
  const improvementValues = state.board.tiles.flatMap(
    (tile): readonly PublicImprovementValueV7[] => {
      if (!explored.has(key(tile.at)) || tile.improvement === null) return [];
      const city =
        tile.territoryCityId === null
          ? undefined
          : citiesById.get(tile.territoryCityId);
      if (tile.improvement === "MONUMENT")
        return [
          {
            at: tile.at,
            improvement: "MONUMENT",
            level: MONUMENT_POPULATION_V7,
            measure: "POPULATION",
            contributingTiles: [],
          },
        ];
      if (city?.ownerId !== viewerId || !isValued(tile.improvement)) return [];
      const evaluation = spatialContributionAtV7(
        state,
        tile.at,
        tile.improvement,
      );
      const population = visibleContributions.find(
        (entry) =>
          entry.category === "LIVE" &&
          entry.source.kind === "IMPROVEMENT" &&
          same(entry.source.at, tile.at),
      );
      return [
        {
          at: tile.at,
          improvement: tile.improvement,
          level:
            tile.improvement === "MARKET"
              ? marketCoinsV7(evaluation.marketIncome)
              : (population?.amount ?? 0),
          measure: tile.improvement === "MARKET" ? "COIN_INCOME" : "POPULATION",
          contributingTiles: evaluation.contributingTiles.filter((at) =>
            explored.has(key(at)),
          ),
        },
      ];
    },
  );
  const publicCities = visibleCities.map((city): PublicCityV7 => ({
    id: city.id,
    ownerId: city.ownerId,
    at: city.at,
    level: city.level,
    permanentPopulation: city.permanentPopulation,
    economicPopulation: city.economicPopulation,
    population: city.population,
    isCapital: city.isCapital,
    expanded: city.expanded,
    landGrantUsed: city.landGrantUsed,
    ...(city.ownerId === viewerId
      ? { cityActionAvailable: city.cityActionAvailable }
      : {}),
    rewards: city.rewards,
    ...(city.wallsRazed === true ? { wallsRazed: true as const } : {}),
    ...(cityOfferedPopulationV7(city) > 0
      ? { offeredPopulation: cityOfferedPopulationV7(city) }
      : {}),
  }));
  const cityCounts = countBy(state.cities.map((city) => city.ownerId));
  // The Dwarf revision section 5.2: the leaderboard counts everything a
  // player owns, burrowed units included.
  const unitCounts = countBy(
    allOwnedUnitsV7(state)
      .filter((unit) => unit.hp > 0)
      .map((unit) => unit.ownerId),
  );
  const playersById = new Map(
    state.players.map((player) => [player.id, player] as const),
  );
  // Score and modes (section 3.4): every total is computed from the full
  // state, like `cityCount`.
  const scores = scoresV7(state);
  const scoreById = new Map(
    scores.map((entry) => [entry.playerId, entry] as const),
  );
  const leaderboard = state.turnOrder.map(
    (playerId): PublicLeaderboardEntryV7 => {
      const player = playersById.get(playerId);
      if (player === undefined)
        throw new RangeError("Unknown turn-order player");
      return {
        playerId,
        seat: player.seat,
        controller: player.controller,
        color: player.color,
        faction: player.faction,
        status: player.status,
        isViewer: playerId === viewerId,
        cityCount:
          player.status === "ELIMINATED" ? 0 : (cityCounts.get(playerId) ?? 0),
        livingUnitCount:
          player.status === "ELIMINATED" ? 0 : (unitCounts.get(playerId) ?? 0),
        score: scoreById.get(playerId)?.total ?? 0,
      };
    },
  );
  const view: PlayerViewV7 = deepFreeze({
    schemaVersion: 7,
    rulesetId: state.rulesetId,
    commandIndex: state.commandIndex,
    setup: state.setup,
    humanPlayerId: state.humanPlayerId,
    round: state.round,
    activeSeatIndex: state.activeSeatIndex,
    turnOrder: state.turnOrder,
    viewer,
    achievementProgress: achievementProgressV7(state, viewerId),
    players: state.players.map(
      ({
        coins: _coins,
        researchedTechs: _techs,
        explored: _explored,
        spoilsClaimedCityIds: _spoils,
        achievementEntitlements: _achievements,
        ...player
      }) => {
        void _coins;
        void _techs;
        void _explored;
        void _spoils;
        void _achievements;
        return player;
      },
    ),
    leaderboard,
    board: {
      width: state.board.width,
      height: state.board.height,
      tiles,
      territoryBorders,
    },
    cities: publicCities,
    populationContributions: visibleContributions,
    improvementValues,
    units: publicUnits,
    // The Dwarf revision: a mound's record has stats like a visible unit.
    unitStats: [
      ...visibleUnits,
      ...visibleBurrowed.map((entry) => entry.unit),
    ].map((unit) =>
      publicUnitStatsForViewerV7(
        // The Ice Folk revision: Snow cover from the Snow the viewer knows.
        publicUnitStatsV7(state, unit, {
          snowAt: (at) => winter.snow.has(at.y * state.board.width + at.x),
          blizzardAt: (at) =>
            winter.blizzard.has(at.y * state.board.width + at.x),
        }),
        unit.ownerId === viewerId,
        explored.has(key(unit.at)),
        visibleUnitIds,
      ),
    ),
    naval: {
      ownedPorts,
      tradeCityIds: [...seaTradeCityIdsV7(state, viewerId)].sort(
        (left, right) => left - right,
      ),
      landTradeCityIds: [...landTradeCityIdsV7(state, viewerId)].sort(
        (left, right) => left - right,
      ),
      seaTradeCityIds: [...seaTradeCityIdsV7(state, viewerId)].sort(
        (left, right) => left - right,
      ),
      networkCityIds: [...combinedNetworkCityIdsV7(state, viewerId)].sort(
        (left, right) => left - right,
      ),
      networkRoads: state.board.tiles
        .filter(
          (tile) =>
            explored.has(key(tile.at)) &&
            combinedNetworkRoadKeysV7(state, viewerId).has(key(tile.at)),
        )
        .map((tile) => tile.at),
      seaRoutes: publicSeaRoutes(state, viewer),
      recoverableNavalUnitIds: state.units
        .filter(
          (unit) =>
            unit.ownerId === viewerId &&
            unit.form === "NAVAL" &&
            [
              unit.at,
              ...neighbors8(state.board.width, state.board.height, unit.at),
            ].some((at) => isActivePortV7(state, at, viewerId)),
        )
        .map((unit) => unit.id)
        .sort((left, right) => left - right),
    },
    treasureChests: state.treasureChests.filter((chest) =>
      explored.has(key(chest)),
    ),
    // Round 2 (section 32.5): a gate with its partner, the Well with the
    // seats that tossed (public on an explored tile). Round 3
    // (`pulp_wars-737.20`, section 10.4): the Gun's last shot, the Claim's
    // owner and Coins left, and the Expedition's finder are public too.
    curiosities: state.curiosities
      .filter((curiosity) => explored.has(key(curiosity.at)))
      .map((curiosity): CuriosityV7 => {
        switch (curiosity.kind) {
          case "GATE":
            return {
              kind: curiosity.kind,
              at: curiosity.at,
              partner: curiosity.partner,
            };
          case "WISHING_WELL":
            return {
              kind: curiosity.kind,
              at: curiosity.at,
              tossedBy: curiosity.tossedBy,
            };
          case "MOON_GUN":
            return {
              kind: curiosity.kind,
              at: curiosity.at,
              lastFired: curiosity.lastFired,
            };
          case "GOLD_CLAIM":
            return {
              kind: curiosity.kind,
              at: curiosity.at,
              ownerId: curiosity.ownerId,
              left: curiosity.left,
            };
          case "LOST_EXPEDITION":
            return {
              kind: curiosity.kind,
              at: curiosity.at,
              foundBy: curiosity.foundBy,
            };
          default:
            return { kind: curiosity.kind, at: curiosity.at };
        }
      }),
    // The frozen sea (naval branch section 8.3): ice is public on an
    // explored tile, with its owner.
    ice: state.ice
      .filter((entry) => explored.has(key(entry.at)))
      .map((entry) => ({ at: entry.at, ownerId: entry.ownerId })),
    monsters: state.monsters
      .filter((entry) => visibleUnitIds.has(entry.unitId))
      .map((entry) => ({
        unitId: entry.unitId,
        breed: entry.breed,
        home: entry.home,
        provokedBy: entry.provokedBy.filter((unitId) =>
          visibleUnitIds.has(unitId),
        ),
        // The Cultists (RULESET_7_CULTISTS.md sections 6.4 and 6.5): the
        // seat that summoned an Unbound daemon and whether it is Furious
        // are public on a visible daemon.
        ...(entry.unbound === undefined ? {} : { unbound: entry.unbound }),
      })),
    graves: markers.graves
      ? state.graves.filter((grave) => explored.has(key(grave)))
      : [],
    // Revision 14 statuses are public on every visible unit.
    plagued: state.plagued
      .filter((entry) => visibleUnitIds.has(entry.unitId))
      .map((entry) => ({
        unitId: entry.unitId,
        sourceUnitId: visibleUnitIds.has(entry.sourceUnitId)
          ? entry.sourceUnitId
          : null,
        // Revision 15: the remaining Plague turns are public.
        turnsRemaining: entry.turnsRemaining,
      })),
    bitten: state.bitten
      .filter((entry) => visibleUnitIds.has(entry.unitId))
      .map((entry) => ({
        unitId: entry.unitId,
        biterPlayerId: entry.biterPlayerId,
      })),
    eggs: state.eggs
      .filter((entry) => visibleUnitIds.has(entry.unitId))
      .map((entry) => ({
        unitId: entry.unitId,
        turnsRemaining: entry.turnsRemaining,
        laidThisTurn: entry.laidThisTurn,
      })),
    // The Martian revision: Shields are public on every visible unit.
    shields: state.shields
      .filter((entry) => visibleUnitIds.has(entry.unitId))
      .map((entry) => ({ unitId: entry.unitId, shield: entry.shield })),
    // The Mind Control revision (section 6): every visible controlled unit
    // (on the board or a visible mound); the original owner is public.
    mindControlled: state.mindControlled
      .filter(
        (entry) =>
          visibleUnitIds.has(entry.unitId) ||
          visibleBurrowedIds.has(entry.unitId),
      )
      .map((entry) => ({
        unitId: entry.unitId,
        brainUnitId: visibleUnitIds.has(entry.brainUnitId)
          ? entry.brainUnitId
          : null,
        originalOwnerId: entry.originalOwnerId,
      })),
    // Ice Folk Freeze: Frozen is public on every visible unit.
    frozen: state.frozen
      .filter((entry) => visibleUnitIds.has(entry.unitId))
      .map((entry) => ({
        unitId: entry.unitId,
        turnsLeft: entry.turnsLeft,
      })),
    // The Dwarf revision (sections 5.2, 5.4, and 6.3): the mounds the viewer
    // has explored and the public per-turn lists of visible units.
    burrowed: visibleBurrowed.map((entry) => ({
      unit: publicUnit(entry.unit),
      moleUnitId: entry.moleUnitId,
    })),
    surfacedThisTurn: state.surfacedThisTurn.filter((unitId) =>
      visibleUnitIds.has(unitId),
    ),
    bombedThisTurn: state.bombedThisTurn.filter((unitId) =>
      visibleUnitIds.has(unitId),
    ),
    // The Martian balance revision (`pulp_wars-1wy.3`): the public per-turn
    // lists of visible units (every own unit is visible).
    beamedThisTurn: state.beamedThisTurn.filter((unitId) =>
      visibleUnitIds.has(unitId),
    ),
    tractorUsedThisTurn: state.tractorUsedThisTurn.filter((unitId) =>
      visibleUnitIds.has(unitId),
    ),
    // `pulp_wars-eg3k` (7r146): the beams of visible Motherships.
    ...publicMothershipBeamsV7(state.mothershipBeams, visibleUnitIds),
    // The Ledger (`pulp_wars-v0uy`, 7r155): the debts of visible units.
    ...(markers.bloodDebts
      ? publicBloodDebtsV7(
          state,
          (unitId) =>
            visibleUnitIds.has(unitId) || visibleBurrowedIds.has(unitId),
        )
      : {}),
    // The Candy revision (section 12.14): Rush, Splat, and Toss are public
    // on visible units; a Candy viewer knows the Crumbs on explored tiles,
    // with the bite.
    sugarRush: state.sugarRush
      .filter((entry) => visibleUnitIds.has(entry.unitId))
      .map((entry) => ({ unitId: entry.unitId, phase: entry.phase })),
    crumbs: state.crumbs
      .filter((entry) => markers.crumbs && explored.has(key(entry.at)))
      .map((entry) => ({
        at: entry.at,
        role: entry.role,
        ownerId: entry.ownerId,
        turnsLeft: entry.turnsLeft,
        bite: crumbsBiteV7(state, entry.ownerId),
      })),
    splattedThisTurn: state.splattedThisTurn.filter((unitId) =>
      visibleUnitIds.has(unitId),
    ),
    tossedThisTurn: state.tossedThisTurn.filter((unitId) =>
      visibleUnitIds.has(unitId),
    ),
    // The Candy redesign (section 6.2): Stuck and Toothache are public on
    // visible units; the Glaze on explored tiles.
    stuck: state.stuck
      .filter((entry) => visibleUnitIds.has(entry.unitId))
      .map((entry) => ({ unitId: entry.unitId, endsLeft: entry.endsLeft })),
    toothache: state.toothache
      .filter((entry) => visibleUnitIds.has(entry.unitId))
      .map((entry) => ({ unitId: entry.unitId, endsLeft: entry.endsLeft })),
    glazedThisTurn: state.glazedThisTurn
      .filter((at) => explored.has(key(at)))
      .map((at) => ({ x: at.x, y: at.y })),
    huntedThisTurn: state.huntedThisTurn.filter((unitId) =>
      visibleUnitIds.has(unitId),
    ),
    berserkThisTurn: state.berserkThisTurn.filter((unitId) =>
      visibleUnitIds.has(unitId),
    ),
    terrorThisTurn: state.terrorThisTurn.filter((unitId) =>
      visibleUnitIds.has(unitId),
    ),
    feastedThisTurn: state.feastedThisTurn.filter((unitId) =>
      visibleUnitIds.has(unitId),
    ),
    // The ninth unit (7r55): see `PlayerViewV7.ninthUnit`.
    ninthUnit: {
      wightGraves: state.ninthUnit.wightGraves
        .filter((entry) => markers.graves && explored.has(key(entry.at)))
        .map((entry) => ({ at: entry.at, ownerId: entry.ownerId })),
      risenWights: state.ninthUnit.risenWights.filter((unitId) =>
        visibleUnitIds.has(unitId),
      ),
      crackedThisTurn: state.ninthUnit.crackedThisTurn.filter((unitId) =>
        visibleUnitIds.has(unitId),
      ),
    },
    // Dwarf crowd control (`pulp_wars-w49.33`): see
    // `PlayerViewV7.barricades`.
    barricades: barricadesOfV7(state)
      .filter((entry) => explored.has(key(entry.at)))
      .map((entry) => ({
        at: { x: entry.at.x, y: entry.at.y },
        ownerId: entry.ownerId,
        hp: entry.hp,
      })),
    // The giants' signatures (section 6.2): see `PlayerViewV7.giants`.
    giants: {
      swallowed: state.giants.swallowed
        .filter(
          (entry) =>
            entry.unit.ownerId === viewerId ||
            visibleUnitIds.has(entry.holderUnitId),
        )
        .map((entry) => ({
          holderUnitId: entry.holderUnitId,
          unit: {
            id: entry.unit.id,
            ownerId: entry.unit.ownerId,
            role: entry.unit.role,
            hp: entry.unit.hp,
            maxHp: entry.unit.maxHp,
            homeCityId:
              entry.unit.ownerId === viewerId ? entry.unit.homeCityId : null,
          },
        })),
    },
    // The Cultists (section 3): see `PlayerViewV7.cult`.
    cult: {
      favour: state.players
        .filter(
          (player) =>
            player.status === "ACTIVE" && factionHasFavourV7(player.faction),
        )
        .map((player) => ({
          playerId: player.id,
          favour: favourOfV7(state, player.id),
        })),
      strands: state.cult.strands
        .filter((strand) => visibleUnitIds.has(strand.cultistUnitId))
        .map((strand) => ({
          cultistUnitId: strand.cultistUnitId,
          daemonUnitId: visibleUnitIds.has(strand.daemonUnitId)
            ? strand.daemonUnitId
            : null,
        })),
      grips: state.cult.grips.filter(
        (grip) =>
          visibleUnitIds.has(grip.thingUnitId) &&
          visibleUnitIds.has(grip.cultistUnitId),
      ),
      daemons: visibleUnits.flatMap((unit): PublicDaemonV7[] => {
        const role = daemonIsBoundV7(unit) ? daemonRoleV7(unit) : null;
        if (role === null) return [];
        // The Cult redesign (`pulp_wars-mch9.36`): an Imp a Brood holds.
        const broodOf =
          role === "IMP" ? broodOfSeat(unit.ownerId).get(unit.id) : undefined;
        // `pulp_wars-mch9.37`: a Gibbering Mass on its Doorstep.
        const doorstep =
          role === "MASS" &&
          massOnDoorstepV7(state, state.cities, state.units, unit);
        return [
          {
            unitId: unit.id,
            role,
            control: daemonControlV7(unit),
            strands: holdingStrandsV7(state, state.units, unit),
            ...(broodOf === undefined ? {} : { broodOf }),
            ...(doorstep ? { doorstep: true as const } : {}),
          },
        ];
      }),
      // `pulp_wars-mch9.7` (section 7.1): a ritual the viewer knows of.
      rituals: state.cult.rituals.flatMap((ritual): PublicRitualV7[] => {
        const leaderVisible = visibleUnitIds.has(ritual.leaderUnitId);
        const chanterUnitIds = ritual.chanterUnitIds.filter((unitId) =>
          visibleUnitIds.has(unitId),
        );
        const markExplored = explored.has(key(ritual.at));
        return leaderVisible || chanterUnitIds.length > 0 || markExplored
          ? [
              {
                kind: ritual.kind,
                playerId: ritual.playerId,
                leaderUnitId: leaderVisible ? ritual.leaderUnitId : null,
                chanterUnitIds,
                chanters: ritual.chanterUnitIds.length,
                at: markExplored ? ritual.at : null,
              },
            ]
          : [];
      }),
      // Section 8.6: the Cowed cities the viewer sees.
      cowed: state.cult.cowed.filter((entry) =>
        publicCities.some((city) => city.id === entry.cityId),
      ),
      // `pulp_wars-mch9.8` (sections 9 and 8.2): the tricks on visible
      // units.
      frogs: state.cult.frogs.filter((unitId) => visibleUnitIds.has(unitId)),
      hexCooldowns: state.cult.hexCooldowns.filter((entry) =>
        visibleUnitIds.has(entry.unitId),
      ),
      tentacles: state.cult.tentacles
        .filter((entry) => visibleUnitIds.has(entry.unitId))
        .map((entry) => ({
          unitId: entry.unitId,
          callerUnitId: visibleUnitIds.has(entry.callerUnitId)
            ? entry.callerUnitId
            : null,
          turnsLeft: entry.turnsLeft,
          grabbedUnitId:
            entry.grabbedUnitId !== null &&
            visibleUnitIds.has(entry.grabbedUnitId)
              ? entry.grabbedUnitId
              : null,
        })),
    },
    score: scoreViewV7(state, viewerId, scores),
    pendingChoices: state.pendingChoices.filter((choice) =>
      state.cities.some(
        (city) => city.id === choice.cityId && city.ownerId === viewerId,
      ),
    ),
    outcome: state.outcome,
    // Mission objectives (7r82): present exactly in a mission match.
    ...(mission === null ? {} : { mission }),
  });
  if (certified) {
    let byViewer = CERTIFIED_VIEWS_V7.get(input);
    if (byViewer === undefined) {
      byViewer = new Map();
      CERTIFIED_VIEWS_V7.set(input, byViewer);
    }
    byViewer.set(viewerId, view);
  }
  return view;
}

/** Section 3.4: the viewer's part of the score (`PlayerViewV7.score`). */
/**
 * `pulp_wars-eg3k` (7r146): the `mothershipBeams` of visible units, as a
 * spread that leaves the key out when none is visible.
 */
function publicMothershipBeamsV7(
  mothershipBeams: readonly MothershipBeamsV7[] | undefined,
  visibleUnitIds: ReadonlySet<UnitId>,
): { readonly mothershipBeams?: readonly MothershipBeamsV7[] } {
  const visible = (mothershipBeams ?? [])
    .filter((entry) => visibleUnitIds.has(entry.unitId))
    .map((entry) => ({ unitId: entry.unitId, beams: entry.beams }));
  return visible.length === 0 ? {} : { mothershipBeams: visible };
}

function scoreViewV7(
  state: GameStateV7,
  viewerId: PlayerId,
  scores: readonly PlayerScoreV7[],
): PlayerScoreViewV7 {
  const gameMode = gameModeOfV7(state.setup);
  const perfection = gameMode === "PERFECTION";
  return {
    gameMode,
    roundLimit: perfection ? PERFECTION_ROUNDS_V7 : null,
    roundsLeft: perfection
      ? Math.max(0, PERFECTION_ROUNDS_V7 - state.round)
      : null,
    breakdowns:
      state.outcome === null
        ? scores.filter((entry) => entry.playerId === viewerId)
        : scores,
    peaks: state.scoreLedger.map((entry) => ({
      playerId: entry.playerId,
      peakScore: entry.peakScore,
    })),
    summary: matchSummaryV7(state),
  };
}

function publicSeaRoutes(
  state: GameStateV7,
  viewer: PlayerStateV7,
): PublicNavalFactsV7["seaRoutes"] {
  const explored = new Set(viewer.explored.map(key));
  const water = new Set(
    state.board.tiles
      .filter(
        (tile) =>
          tile.biome === null &&
          explored.has(key(tile.at)) &&
          (tile.terrain !== "DEEP_WATER" ||
            viewer.researchedTechs.includes("NAVIGATION")),
      )
      .map((tile) => key(tile.at)),
  );
  // `pulp-wars-poc-7r76` (`pulp_wars-5ti.12`): the sea links of the
  // viewer's connection network (`seaLinksV7`), one line for each pair of
  // cities, the shortest. Bead pulp_wars-5ti.29: only a link whose two docks
  // are joined to their own city centers carries a connection, so only such
  // a link is published; a dock that nothing joins to its city draws no
  // line (its tile says what joins it, `joinsCity`).
  const components = networkNodeComponentsV7(state, viewer.id);
  const cityAt = new Map(state.cities.map((city) => [city.id, city.at]));
  const carries = (at: CoordV7, cityId: CityId): boolean => {
    const center = cityAt.get(cityId);
    const component = components.get(key(at));
    return (
      center !== undefined &&
      component !== undefined &&
      component === components.get(key(center))
    );
  };
  const best = new Map<string, PublicNavalFactsV7["seaRoutes"][number]>();
  const parentsByPort = new Map<string, ReadonlyMap<string, CoordV7 | null>>();
  // Sea routes over ice only (`pulp_wars-dy2b`, 7r138): an Ice Folk link
  // is drawn along the chain of the viewer's own ice it runs on (explored
  // tiles only, like the water of every other link).
  const overIce = seaLinksOverOwnIceV7(viewer.faction);
  const ownIce = new Set<number>();
  if (overIce)
    for (const entry of state.ice)
      if (entry.ownerId === viewer.id && explored.has(key(entry.at)))
        ownIce.add(entry.at.y * state.board.width + entry.at.x);
  for (const link of seaLinksV7(state, viewer.id)) {
    const [from, to] =
      link.fromCityId < link.toCityId
        ? ([
            { at: link.from, cityId: link.fromCityId },
            { at: link.to, cityId: link.toCityId },
          ] as const)
        : ([
            { at: link.to, cityId: link.toCityId },
            { at: link.from, cityId: link.fromCityId },
          ] as const);
    if (!carries(from.at, from.cityId) || !carries(to.at, to.cityId)) continue;
    let path: CoordV7[];
    if (overIce)
      path = (
        ownIceChainPathV7(
          state.board.width,
          state.board.height,
          ownIce,
          from.at,
          to.at,
        ) ?? [from.at, to.at]
      ).map((at) => ({ x: at.x, y: at.y }));
    else {
      let parents = parentsByPort.get(key(from.at));
      if (parents === undefined) {
        parents = waterParents(
          state.board.width,
          state.board.height,
          water,
          from.at,
          5,
        );
        parentsByPort.set(key(from.at), parents);
      }
      // A link counts whether or not its water is explored; a crossing the
      // viewer has not explored is published as its two docks only.
      path = reconstructWaterPath(parents, to.at) ?? [from.at, to.at];
    }
    const candidate = { fromCityId: from.cityId, toCityId: to.cityId, path };
    const routeKey = `${from.cityId}:${to.cityId}`;
    const existing = best.get(routeKey);
    if (
      existing === undefined ||
      candidate.path.length < existing.path.length ||
      (candidate.path.length === existing.path.length &&
        comparePath(candidate.path, existing.path) < 0)
    )
      best.set(routeKey, candidate);
  }
  return [...best.values()].sort(
    (left, right) =>
      left.fromCityId - right.fromCityId || left.toCityId - right.toCityId,
  );
}

function comparePath(
  left: readonly CoordV7[],
  right: readonly CoordV7[],
): number {
  for (let index = 0; index < Math.min(left.length, right.length); index += 1) {
    const a = left[index];
    const b = right[index];
    if (a === undefined || b === undefined) break;
    const order = a.y - b.y || a.x - b.x;
    if (order !== 0) return order;
  }
  return left.length - right.length;
}

function waterParents(
  width: number,
  height: number,
  water: ReadonlySet<string>,
  start: CoordV7,
  maximumDistance: number,
): ReadonlyMap<string, CoordV7 | null> {
  const queue = [start];
  const distance = new Map<string, number>([[key(start), 0]]);
  const prior = new Map<string, CoordV7 | null>([[key(start), null]]);
  for (let cursor = 0; cursor < queue.length; cursor += 1) {
    const current = queue[cursor];
    if (current === undefined) break;
    const currentDistance = distance.get(key(current));
    if (currentDistance === undefined || currentDistance >= maximumDistance)
      continue;
    for (const near of neighbors8(width, height, current))
      if (water.has(key(near)) && !prior.has(key(near))) {
        prior.set(key(near), current);
        distance.set(key(near), currentDistance + 1);
        queue.push(near);
      }
  }
  return prior;
}

function reconstructWaterPath(
  prior: ReadonlyMap<string, CoordV7 | null>,
  finish: CoordV7,
): CoordV7[] | null {
  if (!prior.has(key(finish))) return null;
  const path: CoordV7[] = [];
  let step: CoordV7 | null = finish;
  while (step !== null) {
    path.push(step);
    step = prior.get(key(step)) ?? null;
  }
  return path.reverse();
}

const HIDDEN_POSITION_MODIFIERS_V7 = new Set([
  "CITY_WALLS",
  "CITY_FORTIFICATION",
  "FIELD_DEFENSE",
  "ICE_FORTRESS",
  "MOUNTAIN",
  "FOREST",
  "HIGH_GROUND",
  // The Ice Folk revision: Snow cover depends on the position.
  "SNOW",
]);

function publicUnitStatsForViewerV7(
  input: PublicUnitStatsV7,
  isOwner: boolean,
  positionExplored: boolean,
  visibleUnitIds: ReadonlySet<UnitId>,
): PublicUnitStatsV7 {
  // The Mind Control revision: a controlled unit's Brain is named only when
  // the viewer can see it (the Plague-source precedent).
  const control = input.mindControl ?? null;
  const stats: PublicUnitStatsV7 =
    control === null ||
    control.brainUnitId === null ||
    visibleUnitIds.has(control.brainUnitId)
      ? input
      : { ...input, mindControl: { ...control, brainUnitId: null } };
  const statuses = isOwner
    ? stats.statuses
    : stats.statuses.filter((status) => status.startsWith("Inspired:"));
  if (positionExplored) return { ...stats, statuses };
  return {
    ...stats,
    statuses,
    stats: stats.stats.map((entry) => {
      const positionCanModify = entry.id === "SIGHT" || entry.id === "DEFENSE";
      if (!positionCanModify) return entry;
      const modifiers = entry.modifiers.filter(
        (modifier) => !HIDDEN_POSITION_MODIFIERS_V7.has(modifier.source),
      );
      return {
        ...entry,
        modifiers,
        total: modifiers.reduce(
          (total, modifier) => addPublicStatValues(total, modifier.value),
          entry.base.value,
        ),
        visibility: "BASE_ONLY" as const,
      };
    }),
  };
}

function addPublicStatValues(
  left: { readonly numerator: number; readonly denominator: number },
  right: { readonly numerator: number; readonly denominator: number },
): { readonly numerator: number; readonly denominator: number } {
  const numerator =
    left.numerator * right.denominator + right.numerator * left.denominator;
  const denominator = left.denominator * right.denominator;
  const divisor = greatestCommonDivisor(Math.abs(numerator), denominator);
  return { numerator: numerator / divisor, denominator: denominator / divisor };
}

function greatestCommonDivisor(left: number, right: number): number {
  while (right !== 0) [left, right] = [right, left % right];
  return left || 1;
}

export function achievementProgressV7(
  state: GameStateV7,
  playerId: PlayerId,
): readonly AchievementProgressV7[] {
  const currentMaximumOutput = state.populationContributions.reduce(
    (maximum, contribution) =>
      contribution.category === "LIVE" &&
      contribution.source.kind === "IMPROVEMENT" &&
      ["WINDMILL", "SAWMILL", "FORGE", "WORKSHOP"].includes(
        contribution.source.improvement,
      ) &&
      state.cities.some(
        (city) => city.id === contribution.cityId && city.ownerId === playerId,
      )
        ? Math.max(maximum, contribution.amount)
        : maximum,
    0,
  );
  const revision21Counts = revision21AchievementCountsV7(state, playerId);
  // Revision 19 section 9.7: an Egg does not count until it hatches.
  const roles = new Set(
    state.units.flatMap((unit) =>
      unit.ownerId === playerId &&
      unit.hp > 0 &&
      unit.form !== "EGG" &&
      unitRoleRuleV7(state, unit).cost !== null
        ? [unit.role]
        : [],
    ),
  );
  return [
    {
      achievement: "EXPLORER",
      currentExploredTiles:
        state.players.find((player) => player.id === playerId)?.explored
          .length ?? 0,
      requiredExploredTiles: explorerTilesRequiredV7(state.board),
    },
    {
      achievement: "ENGINEER",
      currentMaximumOutput,
      requiredOutput: ENGINEER_MILL_OUTPUT_V7,
    },
    {
      achievement: "MUSTER",
      currentDistinctTrainableRoles: roles.size,
      requiredDistinctTrainableRoles: MUSTER_KINDS_V7,
    },
    ...REVISION_21_ACHIEVEMENT_IDS_V7.map((achievement) => ({
      achievement,
      current: revision21Counts[achievement],
      required: REVISION_21_ACHIEVEMENT_REQUIRED_V7[achievement],
    })),
  ];
}

export function publicResourceV7(
  tile: {
    readonly terrain: TerrainIdV7;
    readonly resource: ResourceIdV7 | null;
    readonly improvement?: ImprovementIdV7 | null;
  },
  technologies: readonly string[],
): PublicResourceV7 {
  if (
    tile.resource !== null &&
    !isResourceRevealedV7(tile.resource, technologies)
  )
    return null;
  // Revision 12: a resource kept under an improvement is hidden while the
  // improvement stands. Ports and Shipyards still share visible Fish/Pearls.
  const improvement = tile.improvement ?? null;
  if (
    improvement !== null &&
    improvement !== "PORT" &&
    improvement !== "SHIPYARD"
  )
    return null;
  return tile.resource;
}

function isValued(
  improvement: ImprovementIdV7,
): improvement is PublicImprovementValueV7["improvement"] {
  return [
    "WINDMILL",
    "SAWMILL",
    "FORGE",
    "WORKSHOP",
    "MARKET",
    "MONUMENT",
    "SHIPYARD",
  ].includes(improvement);
}
function tileFortificationLevel(
  state: GameStateV7,
  at: CoordV7,
  territory: GameStateV7["cities"][number],
): number {
  const tile = state.board.tiles[at.y * state.board.width + at.x];
  // Tuning 4: a Field Defense is two levels. The naval branch rebuilt
  // (`pulp_wars-tzk6`, 7r137): an Ice Fortress gives its owner's unit one.
  let level = tile?.fieldDefense
    ? FIELD_DEFENSE_FORTIFICATION_LEVELS_V7
    : tile?.improvement === "ICE_FORTRESS"
      ? ICE_FORTRESS_FORTIFICATION_LEVELS_V7
      : 0;
  if (same(territory.at, at)) {
    // The giants' signatures (RULESET_7_GIANTS.md section 6.7): razed
    // Walls give nothing.
    if (cityHasWallsV7(territory)) level += 2;
  }
  return level;
}
function countBy(values: readonly PlayerId[]): Map<PlayerId, number> {
  const result = new Map<PlayerId, number>();
  for (const value of values) result.set(value, (result.get(value) ?? 0) + 1);
  return result;
}
function neighbors8(width: number, height: number, at: CoordV7): CoordV7[] {
  const result: CoordV7[] = [];
  for (let y = at.y - 1; y <= at.y + 1; y += 1)
    for (let x = at.x - 1; x <= at.x + 1; x += 1)
      if (
        (x !== at.x || y !== at.y) &&
        x >= 0 &&
        y >= 0 &&
        x < width &&
        y < height
      )
        result.push({ x, y });
  return result;
}
const key = (at: CoordV7) => `${at.y},${at.x}`;
const same = (left: CoordV7, right: CoordV7) =>
  left.x === right.x && left.y === right.y;
