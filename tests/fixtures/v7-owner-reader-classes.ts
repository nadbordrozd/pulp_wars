/**
 * Map curiosities (docs/product/RULESET_7_MAP_CURIOSITIES.md section 10.5,
 * `pulp_wars-737.3`): the class of every reader that resolves a player
 * record or a seat's faction from an owner ID in the Ruleset 7 engine, the
 * Normal AI, and the headless runner (`tests/fixtures/v7-owner-readers.ts`),
 * keyed by file and enclosing function.
 *
 * - `NEUTRAL_AWARE`: the function handles the neutral owner
 *   (`NEUTRAL_OWNER_ID_V7`, the Giant Spider's) explicitly: it resolves the
 *   neutral registration, an empty technology list, or the neutral answer,
 *   or keeps the neutral owner hostile; the test checks that its text names
 *   the neutral owner.
 * - `NEUTRAL_SAFE`: a lookup whose missing result already gives the right
 *   answer for an owner that is no player (not Undead, not Restless).
 * - `PLAYER_ONLY`: reached only with a seat's ID (the acting seat of a
 *   command or a Start Turn, a city's owner, the viewer, the original owner
 *   of a controlled unit, the biter of a bite, the owner of a unit whose
 *   role the Spider never has), or a setup check that is no alliance test.
 *   `requirePlayer` and `playerFactionV7` throw for any other ID, so a
 *   player-only reader asserts.
 *
 * `tests/unit/ruleset-v7-owner-readers.test.ts` fails when a reader appears
 * without a class or a class names no reader.
 */
export const OWNER_READER_CLASSES_V7: Readonly<
  Record<string, "NEUTRAL_AWARE" | "NEUTRAL_SAFE" | "PLAYER_ONLY">
> = {
  // The Cult's channel (`pulp_wars-mch9.5`): whether the owner of a strand's
  // cultist is a Cult seat. An owner that is no player has no record, which
  // reads as "no Cult seat": the right answer for a neutral unit.
  "src/engine/v7/state-schema.ts::cultValid": "NEUTRAL_SAFE",
  // The Normal AI: the viewer seat's own role, the kind resolver of the
  // per-unit policies, and the public Undead faction reads.
  // `pulp_wars-5ti.5`: the owner of an ice tile; an owner that is no
  // player has no Black Ice (the missing record answers false).
  // `pulp_wars-miwj`: every seat of the match, by its own record.
  "src/ai/v7.ts::alliedSeatPlaysV7": "PLAYER_ONLY",
  "src/ai/v7-martian.ts::factionShieldV7": "PLAYER_ONLY",
  "src/ai/v7-martian.ts::policyUnitFactionV7": "NEUTRAL_AWARE",
  "src/ai/v7-undead.ts::ownerIsRestlessV7": "NEUTRAL_SAFE",
  "src/ai/v7-undead.ts::ownerIsUndeadV7": "NEUTRAL_SAFE",
  // The resolvers: the owner's research and the unit's kind resolve the
  // neutral registration; the seat-level role reads are a seat's.
  "src/engine/rules/ruleset-v7.ts::ownerResearchedTechsV7": "NEUTRAL_AWARE",
  // Tuning 3 (`pulp_wars-w49.3`): the neutral owner keeps the Forest cover.
  "src/engine/rules/ruleset-v7.ts::ownerHasForestCoverV7": "NEUTRAL_AWARE",
  "src/engine/rules/ruleset-v7.ts::seatRoleMechanicsV7": "PLAYER_ONLY",
  // Only the Ice Folk walk on ice (`pulp_wars-y242`): a placed unit's kind
  // is its placing seat's faction (a Goblin Toss or a Break Off).
  "src/engine/rules/ruleset-v7.ts::seatKindWalksIceV7": "PLAYER_ONLY",
  "src/engine/rules/ruleset-v7.ts::seatRoleRuleV7": "PLAYER_ONLY",
  "src/engine/rules/ruleset-v7.ts::unitFactionV7": "NEUTRAL_AWARE",
  "src/engine/v7/afflictions.ts::isLivingOwnerV7": "PLAYER_ONLY",
  // A bitten victim rises for its biter's seat.
  "src/engine/v7/afflictions.ts::recordBittenRisingV7": "PLAYER_ONLY",
  // Push and Knockback: the moved unit may be the Spider (never moved); the
  // attacker has Push, Charge!, or Knockback, which the Spider never has.
  "src/engine/v7/combat.ts::displacementDestinationLegalV7": "NEUTRAL_AWARE",
  "src/engine/v7/combat.ts::knockbackStateV7": "PLAYER_ONLY",
  "src/engine/v7/combat.ts::pushState": "PLAYER_ONLY",
  "src/engine/v7/combat.ts::pushedDestinationV7": "PLAYER_ONLY",
  // The naval branch (`pulp_wars-5ti.2`): the rammer is a seat's Patrol
  // Boat with Seamanship (the Spider is a land unit with no technology).
  "src/engine/v7/combat.ts::ramShoveDestinationV7": "PLAYER_ONLY",
  // Themed naval branches, the Deep Ones (`pulp_wars-5ti.22`): an Offering
  // reads the killer's seat (Favour); a neutral killer pays nothing.
  "src/engine/v7/naval-cult.ts::deepOfferingFavourV7": "NEUTRAL_AWARE",
  // Bolder abilities (`pulp_wars-w49.42`): a daemon's kill feeds Favour only
  // to a seat that has Favour (a daemon a Brain holds feeds none); an
  // Unbound (neutral) daemon's kill pays nothing, checked first.
  "src/engine/v7/cult.ts::daemonKillFavourV7": "NEUTRAL_AWARE",
  // Themed naval branches (`pulp_wars-5ti.16`): the boarder is the acting
  // seat's ship, and its seat's roster sets the prize's maximum HP and
  // whether its Submarine is a sea beast (the Spider never boards).
  "src/engine/v7/reducer.ts::applyBoard": "PLAYER_ONLY",
  "src/engine/rules/ruleset-v7.ts::boardSeaBeastBlockedV7": "PLAYER_ONLY",
  // The Undead Drowned Fleet (`pulp_wars-5ti.17`): the risen Ghost Ship is
  // the viewer's own seat's Patrol Boat (the Spider never sinks a ship).
  "src/ai/v7-naval.ts::drownedCrewRisingTenthsV7": "PLAYER_ONLY",
  "src/ai/v7.ts::drownedCrewRisingStrategicV7": "PLAYER_ONLY",
  "src/engine/v7/dwarf-reducer.ts::applyAssembleV7": "PLAYER_ONLY",
  // The tunnelling Mole is the acting seat's unit.
  "src/engine/v7/dwarf-reducer.ts::tunnelTileLegalV7": "PLAYER_ONLY",
  "src/engine/v7/economy.ts::cityUnitCapacityV7": "PLAYER_ONLY",
  // THE Cooperative alliance rule: the neutral owner is never an ally.
  "src/engine/v7/economy.ts::cooperativeAlliesV7": "NEUTRAL_AWARE",
  // Cooperative sharing (`pulp_wars-vfb0`): a setup check (the mode and the
  // mission's teams), no alliance test of an owner.
  "src/engine/v7/economy.ts::cooperativeSharingMatchV7": "PLAYER_ONLY",
  // The naval branch: a dock's owner is a city's owner (a seat); an owner
  // that is no player has no Harbours (0).
  "src/engine/v7/economy.ts::harbourPopulationForV7": "NEUTRAL_SAFE",
  "src/engine/v7/economy.ts::underTheIceForV7": "NEUTRAL_SAFE",
  "src/engine/v7/economy.ts::roadPopulationForCityV7": "PLAYER_ONLY",
  "src/engine/v7/economy.ts::roadPopulationReaderV7": "PLAYER_ONLY",
  // Fishing Hole links (`pulp_wars-vg5l`): the owner of a city's Fishing
  // Hole (a seat); an owner that is no player has no hole node (false).
  "src/engine/v7/economy.ts::isActiveFishingHoleV7": "NEUTRAL_SAFE",
  // Sea routes over ice only (`pulp_wars-dy2b`, 7r138): the owner of the
  // ice a Crack would break; an owner that is no player has no record and
  // no links (0).
  "src/ai/v7-frozen-sea.ts::iceCrackUnlinkedPairsV7": "NEUTRAL_SAFE",
  "src/engine/v7/eggs.ts::isNestTileV7": "PLAYER_ONLY",
  // The killing Zombie's seat (the Spider has no Infect).
  "src/engine/v7/infect.ts::recordInfectionV7": "PLAYER_ONLY",
  // Full-strength risings (`pulp_wars-1uof`, 7r139): the seat of a new
  // Zombie (an owner that is no player has no record: not whole), and the
  // seat whose rising the viewer values: its own, or another seat's base
  // (never a neutral owner: a neutral unit never rises).
  "src/engine/v7/infect.ts::wholeZombiesV7": "NEUTRAL_SAFE",
  "src/engine/v7/query.ts::knownZombieRisingHpV7": "PLAYER_ONLY",
  // A released unit goes back to its original owner's seat.
  "src/engine/v7/martian.ts::releaseControlledV7": "PLAYER_ONLY",
  // Mission definition checks of the mode (no alliance test).
  "src/engine/v7/missions/build.ts::validateMissionDefinitionV7": "PLAYER_ONLY",
  // Zone of control: the Spider projects none (section 8.3).
  "src/engine/v7/movement.ts::projectsZocV7": "NEUTRAL_AWARE",
  // Movement and reveals of the acting seat's own unit.
  "src/engine/v7/movement.ts::reachableMovementPathsV7": "PLAYER_ONLY",
  "src/engine/v7/movement.ts::revealFromV7": "PLAYER_ONLY",
  "src/engine/v7/movement.ts::validateMovementPathWithOptionsV7": "PLAYER_ONLY",
  "src/engine/v7/movement.ts::validateMovementPathCoreV7": "PLAYER_ONLY",
  // The Vampire and Banshee rework (`pulp_wars-ty6i`): a Bat Escape landing
  // of a seat's Vampire (the Spider never has the role).
  "src/engine/v7/movement.ts::canonicalBatLandingV7": "PLAYER_ONLY",
  // Ice Folk movement (`pulp_wars-s55m.2`): only a unit of the Ice Folk
  // kind dives, and its owner is a seat.
  "src/engine/v7/movement.ts::canonicalDiveV7": "PLAYER_ONLY",
  // Ice Folk Freeze (`pulp_wars-w49.37`): the Stampede of a seat's Mammoth
  // (the Spider never has the role).
  "src/engine/v7/stampede.ts::stampedePathLegalV7": "PLAYER_ONLY",
  // The viewer seat's city commands and previews; a chain preview's risings
  // belong to the biter's or killer's seat, releases to an original owner.
  "src/engine/v7/query.ts::appendPublicCityCommandsV7": "PLAYER_ONLY",
  "src/engine/v7/query.ts::appendPublicHireCommandsV7": "PLAYER_ONLY",
  "src/engine/v7/query.ts::createPublicChainSimulationV7": "PLAYER_ONLY",
  "src/engine/v7/query.ts::previewCityCapacityV7": "PLAYER_ONLY",
  "src/engine/v7/query.ts::previewLayEggV7": "PLAYER_ONLY",
  "src/engine/v7/query.ts::publicAssembleFactsV7": "PLAYER_ONLY",
  // Commands: `commonError` admits only the active seat as the actor.
  "src/engine/v7/reducer.ts::applyBeamDown": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyCapture": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyDisband": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyDisembark": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyEndTurn": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyFieldDefense": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyInfrastructure": "PLAYER_ONLY",
  // Tuning 3: commands of a player (never the neutral owner).
  "src/engine/v7/reducer.ts::applyBlastMountain": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyHire": "PLAYER_ONLY",
  // Tuning 4: a command of a player, and a city's owner (a city is never
  // the neutral owner's).
  "src/engine/v7/reducer.ts::applyLandGrant": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyLayEgg": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyMonument": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyPearls": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyPillage": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyPort": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyRaiseDead": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyResearch": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyReward": "PLAYER_ONLY",
  // Map curiosities round 2 (`pulp_wars-737.14`): the tossing seat.
  "src/engine/v7/reducer.ts::applyTossCoin": "PLAYER_ONLY",
  // Map curiosities round 3 (`pulp_wars-737.20`): the zapping or firing
  // seat (a seat's command; a neutral unit never commands).
  "src/engine/v7/reducer.ts::applyZap": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyFireMoonGun": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyShipyard": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyIceFortress": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applySpatial": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyTractorBeam": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyTrain": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyTrainNaval": "PLAYER_ONLY",
  // Kill credit: the Spider's kills are nobody's; its death pays the bounty.
  "src/engine/v7/reducer.ts::plunderAwardsV7": "NEUTRAL_AWARE",
  // A Recover of the acting seat's unit, and idle recovery of the ending
  // seat's own units.
  "src/engine/v7/reducer.ts::recoveryFacts": "PLAYER_ONLY",
  // The shared attack exchange: the Spider's attack in the neutral turn.
  "src/engine/v7/reducer.ts::resolveAttackExchangeV7": "NEUTRAL_AWARE",
  "src/engine/v7/reducer.ts::resolveTreasure": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::revealRadius": "PLAYER_ONLY",
  // Reward placement (`pulp_wars-spue`, 7r111): the technologies of the
  // owner of a reward unit put beside a center (always a seat; a neutral
  // record would read as no technology).
  "src/engine/v7/reducer.ts::rewardCellLegalV7": "NEUTRAL_SAFE",
  // Mission objectives (`pulp_wars-v642.1`): the seat a wave of
  // reinforcements belongs to, a seat of the mission's definition.
  "src/engine/v7/reducer.ts::missionArrivalTileV7": "PLAYER_ONLY",
  // `pulp_wars-hmyk.35`: the new unit of a wave belongs to its seat.
  "src/engine/v7/reducer.ts::withReinforcementUnitV7": "PLAYER_ONLY",
  // The reward unit of the viewer's own seat.
  "src/engine/v7/query.ts::previewRewardArrivalV7": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::settleCityRewardsV7": "PLAYER_ONLY",
  // Reward placement (`pulp_wars-spue`, 7r111): the incoming seat's held
  // reward units.
  "src/engine/v7/reducer.ts::resolveStartTurnHeldRewardsV7": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::treasureKnightPlacement": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::unitSightRadius": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::validateTileContext": "PLAYER_ONLY",
  // Setup checks of the mode (no alliance test).
  "src/engine/v7/setup.ts::validateSetupWithoutModeV7": "PLAYER_ONLY",
  "src/engine/v7/setup.ts::validateMissionSetupV7": "PLAYER_ONLY",
  // State parsing: a burrowed unit is never neutral; a unit and the cross
  // references accept exactly the listed Monsters.
  "src/engine/v7/state-schema.ts::burrowedValid": "PLAYER_ONLY",
  "src/engine/v7/state-schema.ts::parseUnit": "NEUTRAL_AWARE",
  "src/engine/v7/state-schema.ts::validateCrossReferences": "NEUTRAL_AWARE",
  // `pulp_wars-d8xm`: a stored Monument without a builder is read as its
  // city's owner's; a city's owner is a seat (a missing one rejects).
  "src/engine/v7/state-schema.ts::monumentBuildersMigratedV7": "PLAYER_ONLY",
  // Headless faction metrics: the Spider's numbers are skipped first.
  "src/headless/v7.ts::unitKind": "NEUTRAL_AWARE",
  // The Candy revision (`pulp_wars-jdb.3`). Re-bake: the acting seat and its
  // registration. Crumbs: a dead unit whose owner is no player (the Spider)
  // leaves none, and an owner that is no player has no bite (the lookups'
  // missing result is the right answer). The state parser refuses a
  // `sugarRush` or Splat entry of a neutral unit by name.
  "src/engine/v7/candy-reducer.ts::applyRebakeV7": "PLAYER_ONLY",
  "src/engine/v7/candy-reducer.ts::rebakeTileLegalV7": "PLAYER_ONLY",
  "src/engine/v7/candy.ts::crumbsBiteV7": "NEUTRAL_SAFE",
  "src/engine/v7/candy.ts::deathLeavesCrumbsV7": "NEUTRAL_SAFE",
  "src/engine/v7/query.ts::publicRebakeFactsV7": "PLAYER_ONLY",
  "src/engine/v7/state-schema.ts::candyListsValid": "NEUTRAL_AWARE",
  // The Candy redesign (`pulp_wars-jdb.12`): the stale-Crumbs telemetry
  // reads the Coins of the Crumbs' owner, a Candy seat.
  "src/headless/candy-telemetry-v7.ts::staleCrumbsReasonV7": "PLAYER_ONLY",
  // The frozen sea (`pulp_wars-5ti.3`): ice is owned by a seat (the Freezing
  // unit's owner), never by the neutral owner; a Freeze is a seat's command.
  // The state check skips the neutral owner's units by name.
  // The frozen sea redesign (`pulp_wars-5ti.25`): thick ice and Black Ice
  // read the ice owner's record; an owner that is no player has neither
  // (the missing record answers false). A Fishing Hole and a Crack are a
  // seat's commands.
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): a Frost Giant's Cold
  // Wake reads its owner's record for the water it freezes; an owner that
  // is no player has none (the missing record freezes nothing).
  "src/engine/v7/ice.ts::resolveColdWakeV7": "NEUTRAL_SAFE",
  "src/engine/v7/reducer.ts::applyBasic": "PLAYER_ONLY",
  "src/engine/v7/reducer.ts::applyCrackIce": "PLAYER_ONLY",
  // The Ice Folk freeze rework (`pulp_wars-s55m.1`): the Cold Snap reads
  // the acting seat's own record (the line Freeze did too, until
  // `pulp_wars-xv0t`).
  "src/engine/v7/reducer.ts::applyColdSnap": "PLAYER_ONLY",
  "src/engine/v7/state-schema.ts::iceValid": "NEUTRAL_AWARE",
  // The ninth unit (`pulp_wars-w49.17`, 7r55). A marked Grave belongs to
  // the seat whose Wight died (the neutral owner's units mark none:
  // `deathMarksWightGraveV7`), so the rising reads a seat's registration.
  // The state check refuses a Cracked unit of the neutral owner by name
  // and requires a marked Grave's owner to be a player.
  "src/engine/v7/ninth-unit.ts::wightRisingRuleV7": "PLAYER_ONLY",
  "src/engine/v7/state-schema.ts::ninthUnitValid": "NEUTRAL_AWARE",
  // Dwarf crowd control (`pulp_wars-w49.33`): a Barricade's owner must be a
  // player of the match, so one of the neutral owner (no player) is refused.
  "src/engine/v7/state-schema.ts::barricadesValid": "NEUTRAL_SAFE",
  // The giants' signatures (`pulp_wars-w49.30`). The Toss and Break Off
  // placement rules, the Gingerbread Men's HP, and the Break Off command read the
  // acting seat's roles; the regurgitated Zombie is the holder's seat's (an
  // Abomination is never the neutral owner's) and the digest runs at a
  // seat's Start Turn. A held victim's owner is always a seat (the Giant
  // Spider is immune to Swallow): its missing record drops the victim in
  // the prune and the fold, and refuses the state in the check.
  "src/engine/v7/giants.ts::placementTileLegalV7": "PLAYER_ONLY",
  "src/engine/v7/giants.ts::breakOffTrooperHpV7": "PLAYER_ONLY",
  "src/engine/v7/giants.ts::applyBreakOffV7": "PLAYER_ONLY",
  "src/engine/v7/giants.ts::regurgitationTileV7": "PLAYER_ONLY",
  "src/engine/v7/giants.ts::resolveStartTurnDigestV7": "PLAYER_ONLY",
  "src/engine/v7/giants.ts::prunedGiantsV7": "NEUTRAL_SAFE",
  "src/engine/v7/giants.ts::swallowedOutcomeEventsV7": "NEUTRAL_SAFE",
  "src/engine/v7/state-schema.ts::giantsValid": "NEUTRAL_SAFE",
};
