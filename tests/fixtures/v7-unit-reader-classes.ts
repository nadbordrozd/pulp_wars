/**
 * The Dwarf revision (docs/product/RULESET_7_DWARVES.md section 5.2): the
 * class of every reader of a unit list (`<expression>.units`) in `src`,
 * keyed by file and enclosing function. `BOARD`: the reader means what
 * stands on the board (combat, targeting, movement, occupancy, siege, the
 * view's `units`, previews, the Start Turn steps, Muster, the UI, and the
 * Normal AI, which reads mounds only through the view's `burrowed` list).
 * `ALL`: the reader means everything a player owns, burrowed units included
 * (capacity and used slots, orphaning and elimination on a capture, the
 * status lists and their pruning, the Frozen countdown, the leaderboard and
 * headless metrics, state parsing and entity IDs); such a function reads the
 * `burrowed` list or `allOwnedUnitsV7`.
 * `tests/unit/ruleset-v7-dwarf-unit-readers.test.ts` fails when a reader
 * appears without a class or a class names no reader.
 */
export const UNIT_READER_CLASSES_V7: Readonly<Record<string, "BOARD" | "ALL">> =
  {
    "src/ai/v7-campaign.ts::campaignPlanForPolicyV7": "BOARD",
    // `pulp_wars-68k.6`: the siege of a single-file front reads the board:
    // who stands on the corridor, the apron, the yard, and the mouth. A
    // burrowed unit stands on none of them and takes no command.
    "src/ai/v7-chokepoint.ts::chokepointApronJammedV7": "BOARD",
    "src/ai/v7-chokepoint.ts::chokepointColumnBeyondV7": "BOARD",
    "src/ai/v7-chokepoint.ts::chokepointOwnUnitAtV7": "BOARD",
    "src/ai/v7-chokepoint.ts::chokepointPlanForPolicyV7": "BOARD",
    "src/ai/v7-chokepoint.ts::chokepointReplacementStagedV7": "BOARD",
    "src/ai/v7-chokepoint.ts::chokepointSiegeStagedV7": "BOARD",
    "src/ai/v7-chokepoint.ts::chokepointYardFullV7": "BOARD",
    "src/ai/v7.ts::chokepointClaimedSlotsV7": "BOARD",
    "src/ai/v7.ts::chokepointSiegeShortfallV7": "BOARD",
    "src/ai/v7.ts::chokepointSlotV7": "BOARD",
    // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): the hostile ships
    // and transports near an Ice Fortress site (a burrowed unit is none).
    "src/ai/v7.ts::iceFortressSiteValueV7": "BOARD",
    // Bead pulp_wars-ic8: the Gallery's demo board, a fresh authored
    // state on which nothing is burrowed before its cue plays.
    // A saved state of `7r157`: every unit loses its healing flag.
    "src/persistence/ruleset-steps-v7.ts::withoutHealedFlagsV7": "ALL",
    "src/render/gallery-demo-v7.ts::buildGalleryDemoSceneV7": "BOARD",
    "src/render/gallery-demo-v7.ts::wounded": "BOARD",
    // Bead pulp_wars-2yc.29: the feedback animations read the view's units
    // for what the board draws: the "yet to move" cue, the Promotion marker
    // over a unit's head, and the tile of a kill or a refund. A burrowed
    // unit is not drawn (its mound is), takes no command, and is neither
    // promoted nor disbanded while underground.
    "src/render/canvas/feedback-host-v7.ts::BoardFeedbackV7.boardFrame":
      "BOARD",
    "src/render/canvas/feedback-host-v7.ts::BoardFeedbackV7.wantsAmbientFrames":
      "BOARD",
    "src/render/canvas/unit-turn-state-v7.ts::unitTurnStatesV7": "BOARD",
    // Bead pulp_wars-6ajn: the Capture flag over a viewer's unit the engine
    // offers `CAPTURE`; a burrowed unit is not drawn and captures nothing.
    "src/render/canvas/unit-turn-state-v7.ts::captureReadyUnitIdsV7": "BOARD",
    // Bead pulp_wars-2yc.114: a hurried AI turn plays what matters to the
    // viewer with a beat: the view's units of the viewer an attack lands
    // next to, or that are hurt or gone. A burrowed unit is not on the
    // board, and no attack or cue reaches it there.
    "src/render/canvas/playback-hurry-v7.ts::playbackMattersToViewerV7":
      "BOARD",
    // Bead pulp_wars-2yc.83: the fog lift reads where the viewer's units in
    // the view stand, to run a reveal's wave out from the one that moved. A
    // burrowed unit is not in the view and sees nothing new.
    "src/render/canvas/fog-lift-v7.ts::observe": "BOARD",
    // Bead pulp_wars-2yc.60: the tile actions read the view's units for the
    // selected unit, the own unit or any unit standing on a badged tile, and
    // whether a Freeze is the Ice Witch's ring (her own unit). Each is a
    // piece on the board; a burrowed unit is not drawn and takes no command.
    "src/render/canvas/tile-actions-v7.ts::tileActionPlanForSelectionV7":
      "BOARD",
    "src/render/feedback-plan-v7.ts::feedbackPlanV7": "BOARD",
    "src/render/feedback-plan-v7.ts::promotionReadyUnitIdsV7": "BOARD",
    // Bead pulp_wars-2yc.39 (classified by pulp_wars-2yc.40): the
    // first-steps coach reads the view's units for the unit a marker stands
    // over and for the units that still have a Move the engine offers. A
    // burrowed unit is not drawn and is offered no Move or Capture, so the
    // coach has nothing to point at underground.
    "src/render/first-steps-v7.ts::chooseFirstStepV7": "BOARD",
    // Bead pulp_wars-0yxy: the tutorial names its commands by place, so it
    // reads the view's units for the own unit standing on a tile of the
    // script (the one to move, to attack with, to capture with) and for the
    // enemy standing on the tile to attack. Its board has Humans and
    // Goblins only: nothing burrows there, and a burrowed unit takes no
    // command anyway.
    "src/render/tutorial-v7.ts::ownUnitAt": "BOARD",
    // Bead pulp_wars-2yc.63: the tile dock names what a tile gives the unit
    // standing on it (cover, Snow, Field Defense, Rockfall), so it reads
    // the view's units for the one on the tile. A burrowed unit stands on
    // no tile (its mound is shown instead).
    "src/render/unit-glossary-v7.ts::groundBonusChipsV7": "BOARD",
    "src/render/tutorial-v7.ts::tutorialCommandMatchesV7": "BOARD",
    // Bead pulp_wars-2yc.10 (classified by pulp_wars-2yp): the boundary
    // sounds read the views' units only to ask whether a promoted unit is
    // the viewer's (`UNIT_PROMOTED`, the level-up sound). A unit is promoted
    // by the Promote command or by claiming a Shrine, both of which take a
    // unit standing on the board before and after; a burrowed unit takes no
    // command and steps on no tile, so it is never the subject. Deaths,
    // training and Tunnels are heard from events and presentation steps,
    // not from this list.
    "src/audio/sound-events-v7.ts::soundCuesForBoundaryV7": "BOARD",
    // Bead pulp_wars-2yc.52: a damaged unit's hurt sound reads the views'
    // units for the unit that was hit (by its ID, or the tile a Peppermint
    // burst on), to hear it in its kind's voice. A burrowed unit cannot be
    // attacked or splashed, so the unit hit always stands on the board.
    "src/audio/sound-events-v7.ts::hurtSoundOfUnitV7": "BOARD",
    // Bead pulp_wars-2yc.57: a move's sound reads the views' units for the
    // unit of a Move step, to hear a ship or an embarked unit row and a
    // flyer stay silent. A burrowed unit is not drawn and takes no Move,
    // so the mover of a Move step always stands on the board.
    "src/audio/sound-events-v7.ts::moveSoundOfUnitV7": "BOARD",
    // Horned Prows and the Plesiosaur (`pulp_wars-5ti.18`): the attacker of
    // a step, on the board.
    "src/audio/sound-events-v7.ts::seaBeastAttacksV7": "BOARD",
    // `pulp_wars-737.4`: the curiosity policy reads the board: the visible
    // Monsters, the units that walk to a Fountain, a Shrine, or a Wreck, and
    // the units that defend a center (a burrowed unit takes no errand and
    // holds no center this turn).
    // `pulp_wars-jdb.4`: the Candy policy reads the board: the units a Rush
    // plan attacks or claims, the units on or beside Crumbs, the melee
    // attackers a Splat helps, the Toss targets, and the own army counts (a
    // Candy seat has no burrowed unit; a mound on Crumbs is read from the
    // view's `burrowed` list).
    "src/ai/v7-candy.ts::candyArmyCountsV7": "BOARD",
    "src/ai/v7-candy.ts::claimedRushTargetsV7": "BOARD",
    "src/ai/v7-candy.ts::fragileRebakeV7": "BOARD",
    "src/ai/v7-candy.ts::planSugarRushV7": "BOARD",
    "src/ai/v7-candy.ts::rebakeScoreV7": "BOARD",
    "src/ai/v7-candy.ts::splatSavedHpV7": "BOARD",
    "src/ai/v7-candy.ts::sugarTossScoreV7": "BOARD",
    // The Candy army seat (`pulp_wars-jdb.13`): the Crashed unit a Top-Up
    // is for, its projection, and the units along a Racer's Glaze are on
    // the board (a Candy seat has no burrowed unit).
    "src/ai/v7-candy.ts::toppedUpKillV7": "BOARD",
    "src/ai/v7-candy.ts::topUpScoreV7": "BOARD",
    "src/ai/v7-candy.ts::glazeCarriedTilesV7": "BOARD",
    "src/ai/v7.ts::candyCacheV7": "BOARD",
    // The Cult seat (`pulp_wars-mch9.9`): the robed cultists a Cult seat
    // fields are on the board (a Cult seat has no burrowed unit).
    "src/ai/v7-cult.ts::cultBodiesV7": "BOARD",
    // The Cult redesign's A-R1 (`pulp_wars-mch9.38`): the own bound
    // daemons and Heralds (their upkeep and Hunger), the Summoners and the
    // enemies near them (an Initiate to feed the Favour), a Summoner that
    // may Seize after a caster's blow, and the summons and Idol Bearers
    // that screen a caster's Move are units on the board (no daemon or
    // cultist burrows, and a burrowed unit is no enemy at the front).
    "src/ai/v7-cult.ts::cultUpkeepV7": "BOARD",
    "src/ai/v7-cult.ts::cultHungerV7": "BOARD",
    "src/ai/v7-cult.ts::cultFeedWantedV7": "BOARD",
    "src/ai/v7.ts::cultSeizureFollowsV7": "BOARD",
    "src/ai/v7.ts::cultCasterMoveHeldV7": "BOARD",
    // The Cult seat's plan (`pulp_wars-mch9.10`): channellers, daemons,
    // Things, victims, and the enemies it measures distances to are units
    // on the board (a strand, a grip, a Seizure, and a Sacrifice need a
    // unit in land form; a rampage never goes for a burrowed unit).
    "src/ai/v7-cult-channel.ts::cultNearestToV7": "BOARD",
    "src/ai/v7-cult-channel.ts::cultPlanV7": "BOARD",
    "src/ai/v7.ts::cultPlanForV7": "BOARD",
    // The Cult seat's rituals and tricks (`pulp_wars-mch9.11`): the units
    // under a star or on a mark, beside a Tentacle's tile, and the targets
    // of a Ribbit, a Switcheroo, a Boo!, and the Herald's attacks are units
    // on the board (a star never reaches a burrowed unit: section 7.4).
    "src/ai/v7-cult-rituals.ts::cultRitualPlanV7": "BOARD",
    // The Cult redesign's A-R3 (`pulp_wars-mch9.40`): a Seizure's company
    // (the Summoner, the holder, the victim, and the units that beat it),
    // shared by the rituals and the channel plan, are units on the board.
    "src/ai/v7-cult-rituals.ts::cultSeizureToolsV7": "BOARD",
    // Against the Cult (`pulp_wars-mch9.12`): channellers, Idol Bearers,
    // chanters, daemons, taunting Chosen, frogs, the units a Tentacle
    // holds, and the units a rampage may go for are units on the board (a
    // burrowed unit holds no strand, chants in no circle, is no frog, and
    // is never the unit a daemon goes for).
    "src/ai/v7-cult-against.ts::cultAgainstFactsV7": "BOARD",
    "src/ai/v7-cult-against.ts::steppedView": "BOARD",
    "src/ai/v7-cult-against.ts::cultAgainstEyeMarkedV7": "BOARD",
    "src/ai/v7-cult-against.ts::cultAgainstCuresV7": "BOARD",
    // The Cult redesign's A-R4 (`pulp_wars-mch9.41`): the board after an
    // own unit's Move, for its combat preview on an Idol Bearer or an Imp
    // beside it (a burrowed unit is attacked by nobody).
    "src/ai/v7-cult-against.ts::killsFrom": "BOARD",
    "src/ai/v7-curiosities.ts::curiosityFactsV7": "BOARD",
    "src/ai/v7-curiosities.ts::planCuriosityErrandsV7": "BOARD",
    "src/ai/v7-curiosities.ts::soleCityDefenderV7": "BOARD",
    "src/ai/v7-dinosaur.ts::chosenLayEggCommandsV7": "BOARD",
    "src/ai/v7-dinosaur.ts::dinosaurProductionAdjustmentV7": "BOARD",
    // `pulp_wars-68k.3`: the mission directives read the board. A burrowed
    // unit can take no command and stands in no zone this turn, so it is
    // neither leashed nor a garrison candidate; a Tunnel that would surface
    // a leashed Mole or rider outside the zone is removed by the leash (its
    // `to` and `rider.to` are relocations).
    "src/ai/v7-directives.ts::directivePlanForViewV7": "BOARD",
    "src/ai/v7-directives.ts::guardGarrisonV7": "BOARD",
    "src/ai/v7-directives.ts::leashReadyCommandsV7": "BOARD",
    // pulp_wars-q6cc: an Easy seat's attack, its actor and its target.
    "src/ai/v7-personality.ts::easyRefusesV7": "BOARD",
    // `pulp_wars-78i.4`: the Dwarf policy reads the board, and mounds only
    // through the view's `burrowed` list; the army counts include the own
    // burrowed units (they keep their slots and come back next turn).
    "src/ai/v7-dwarf.ts::dwarfArmyCountsV7": "ALL",
    "src/ai/v7-dwarf.ts::dwarfFactsV7": "BOARD",
    "src/ai/v7-dwarf.ts::dwarfTargetBonusV7": "BOARD",
    "src/ai/v7-dwarf.ts::engineerMoveValueV7": "BOARD",
    "src/ai/v7-dwarf.ts::expansionVillagesV7": "BOARD",
    "src/ai/v7-dwarf.ts::planAssemblesV7": "BOARD",
    "src/ai/v7-dwarf.ts::planTunnelsV7": "BOARD",
    "src/ai/v7-dwarf.ts::repairValueV7": "BOARD",
    // `pulp_wars-5ti.4`: the naval rules read the board: the ships afloat,
    // the units a Ram, a Board, or a torpedo targets, and the units in a
    // Battleship's range (a burrowed unit is never afloat, never a ship's
    // target, and a mound is not shelled).
    "src/ai/v7-naval.ts::navalBattleshipStationValueV7": "BOARD",
    "src/ai/v7-naval.ts::navalBoardFactsV7": "BOARD",
    "src/ai/v7-naval.ts::navalDangerAfterAttackV7": "BOARD",
    "src/ai/v7-naval.ts::navalFleetFactsV7": "BOARD",
    "src/ai/v7-naval.ts::navalRamApproachV7": "BOARD",
    "src/ai/v7-naval.ts::navalRamHoldsAttackV7": "BOARD",
    "src/ai/v7-naval.ts::navalRamShoveValueV7": "BOARD",
    "src/ai/v7-naval.ts::navalSubmarineMoveRejectedV7": "BOARD",
    // Themed naval branches, the Goblin Scrap Fleet (`pulp_wars-5ti.16`):
    // the Fire Raft's blast (exact and hypothetical), its best attack, its
    // approach, and the crowd round a hunted Dreadnought read the units on
    // the board around a ship; nothing burrows at sea.
    "src/ai/v7-naval-goblin.ts::fireRaftKaboomBlastV7": "BOARD",
    "src/ai/v7-naval-goblin.ts::fireRaftHypotheticalBlastV7": "BOARD",
    "src/ai/v7-naval-goblin.ts::navalBestAttackTenthsV7": "BOARD",
    "src/ai/v7-naval-goblin.ts::fireRaftApproachV7": "BOARD",
    "src/ai/v7-naval-goblin.ts::navalDreadnoughtCrowdRejectedV7": "BOARD",
    // The Undead Drowned Fleet (`pulp_wars-5ti.17`): the risen Ghost Ship's
    // safety, the other torpedoes of the Galley and its fellow Submarines,
    // and the own Galleon read the units on the board; nothing burrows at
    // sea.
    "src/ai/v7-naval.ts::drownedCrewRisingTenthsV7": "BOARD",
    "src/ai/v7-naval-undead.ts::drownedCrewTorpedoPriorityV7": "BOARD",
    "src/ai/v7-naval-undead.ts::navalPlagueTechnologyV7": "BOARD",
    // Horned Prows and the Plesiosaur (`pulp_wars-5ti.18`): the other
    // torpedoes of a Plesiosaur and its fellow Submarines are on the board.
    "src/ai/v7-naval-dinosaur.ts::plesiosaurGrowthTorpedoPriorityV7": "BOARD",
    // The Deep Ones (`pulp_wars-5ti.22`): a Kraken's other torpedoes, the
    // units afloat it would hold, and a transport's landing tiles are on
    // the board.
    "src/ai/v7-naval-cult.ts::deepOfferingTorpedoPriorityV7": "BOARD",
    "src/ai/v7-naval-cult.ts::navalKrakenHoldValueV7": "BOARD",
    "src/ai/v7-naval-cult.ts::landsBesideV7": "BOARD",
    // The Martian Hover Fleet (`pulp_wars-5ti.19`): a launch tile is free of
    // every visible unit on the board.
    "src/ai/v7-naval-martian.ts::hoverLaunchTilesV7": "BOARD",
    // The Dwarf Sea Tunnels (`pulp_wars-5ti.20`): the Moles that ask for
    // Sea Tunnels and that tunnel this turn stand on the board (a burrowed
    // Mole neither researches nor tunnels).
    "src/ai/v7-naval-dwarf.ts::seaTunnelsResearchDueV7": "BOARD",
    "src/ai/v7-naval-dwarf.ts::seaTunnelCrewIdsV7": "BOARD",
    // `pulp_wars-5ti.5`: the frozen sea reads the board: the units that
    // walk to a crossing and Freeze it, the ships a Freeze locks in and the
    // units that can strike them, the units on ice, and the unit that
    // blocks a Freeze line (a burrowed unit stands on no ice, Freezes
    // nothing, is no ship, and a mound is never on water).
    "src/ai/v7-frozen-sea.ts::computeIcePlan": "BOARD",
    // The Ice Folk freeze rework (`pulp_wars-s55m.1`): the score of a
    // water freeze reads the ships it Freezes and the units that reach them.
    "src/ai/v7-frozen-sea.ts::iceWaterFreezeScoreV7": "BOARD",
    "src/ai/v7-frozen-sea.ts::iceHostileFreezersV7": "BOARD",
    "src/ai/v7-frozen-sea.ts::iceSeaResearchV7": "BOARD",
    // The frozen sea redesign (`pulp_wars-5ti.26`): the units on a tile
    // the seat sees cracked open, on a building site on its ice, and on a
    // tile to Crack (its own icebound ships, a hostile ship, the cracker's
    // kill), and the Ice Folk units near a bridge: what stands on the board.
    "src/ai/v7-frozen-sea.ts::iceCrackedOpenTilesV7": "BOARD",
    "src/ai/v7-frozen-sea.ts::iceBuildSiteV7": "BOARD",
    "src/ai/v7-frozen-sea.ts::iceCrackScoreV7": "BOARD",
    // Sea routes over ice only (`pulp_wars-dy2b`, 7r138): a unit of another
    // seat on an Ice Folk hole breaks its links (what stands on the board),
    // and the live economy read after a change of the ice (the board's
    // units besiege and blockade).
    "src/ai/v7-frozen-sea.ts::iceCrackUnlinkedPairsV7": "BOARD",
    "src/engine/v7/reducer.ts::withIceLinkEconomyV7": "BOARD",
    // The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): a Snow Balm heals
    // the own units on the eight tiles around the Witch (a burrowed unit is
    // under no tile), and the Normal AI reads the hostile units on the
    // board that threaten them; a Frost Breath's square and the AI's value
    // of it read the units standing on the board.
    "src/engine/v7/ice-folk.ts::snowBalmResultsV7": "BOARD",
    "src/engine/v7/reducer.ts::applySnowBalm": "BOARD",
    "src/engine/v7/query.ts::previewSnowBalmV7": "BOARD",
    "src/engine/v7/query.ts::previewFrostBreathV7": "BOARD",
    "src/ai/v7-ice-folk.ts::snowBalmScoreV7": "BOARD",
    "src/ai/v7.ts::iceFolkAttackAdjustmentV7": "BOARD",
    // The exploration plan (`pulp_wars-nc6`): the reach of the hostile units
    // on the board (a burrowed unit threatens nobody).
    "src/ai/v7-exploration.ts::explorationSurveyV7": "BOARD",
    "src/ai/v7-endgame.ts::endgamePlanForPolicyV7": "BOARD",
    "src/ai/v7-endgame.ts::routeDistances": "BOARD",
    // Barricades in skirmish (`pulp_wars-ovqq`): the hostile units on the
    // board near a city whose choke an Engineer narrows (a burrowed unit
    // attacks nobody from its mound).
    "src/ai/v7-barricades.ts::barricadeChokeValueV7": "BOARD",
    "src/ai/v7-goblin.ts::explosionChainValueV7": "BOARD",
    "src/ai/v7-goblin.ts::gangUpForPolicyV7": "BOARD",
    "src/ai/v7-goblin.ts::hypotheticalBlastV7": "BOARD",
    "src/ai/v7-ice-folk.ts::iceFolkArmyCountsV7": "BOARD",
    "src/ai/v7-ice-folk.ts::iceFolkFactsV7": "BOARD",
    "src/ai/v7-ice-folk.ts::iceFolkResearchV7": "BOARD",
    "src/ai/v7-ice-folk.ts::iceFolkTargetBonusV7": "BOARD",
    "src/ai/v7-ice-folk.ts::witchMoveKeyV7": "BOARD",
    "src/ai/v7-martian.ts::beamDownPassengerIsGarrisonV7": "BOARD",
    "src/ai/v7-martian.ts::martianArmyCountsV7": "BOARD",
    // The Mothership redesign (`pulp_wars-ewpj`): the Shield Canopy reads
    // the board's units; so did Mass Beam Down until `pulp_wars-eg3k`
    // (7r146), whose Mothership's beam is scored on the board.
    "src/ai/v7-martian.ts::mothershipBeamScoreV7": "BOARD",
    "src/engine/v7/martian.ts::rechargeShieldsAtEndTurnV7": "BOARD",
    "src/ai/v7-martian.ts::martianFactsV7": "BOARD",
    "src/ai/v7-martian.ts::martianResearchV7": "BOARD",
    "src/ai/v7-martian.ts::martianRetainedValueV7": "BOARD",
    "src/ai/v7-martian.ts::martianTargetBonusV7": "BOARD",
    // `pulp_wars-1wy.4`: the siege pull's setup reads the defender on a
    // center and the first tile of the pull (a mound there blocks the pull
    // itself; the engine then offers none).
    "src/ai/v7-martian.ts::pullCaptureMoveV7": "BOARD",
    "src/ai/v7-martian.ts::readyHostileBrainsV7": "BOARD",
    "src/ai/v7-opening.ts::surveyCapital": "BOARD",
    "src/ai/v7-undead.ts::healthyLivingNeighboursV7": "BOARD",
    "src/ai/v7-undead.ts::hostileNecromancersNearV7": "BOARD",
    "src/ai/v7-undead.ts::ownNecromancersNearV7": "BOARD",
    "src/ai/v7-undead.ts::plagueApplicationValueV7": "BOARD",
    "src/ai/v7-undead.ts::plagueSourceVictimsV7": "BOARD",
    "src/ai/v7-undead.ts::plaguedNeighboursV7": "BOARD",
    // `pulp_wars-1uof` (7r139): the own Necromancers and Zombie-makers.
    "src/ai/v7-undead.ts::undeadRisingsResearchValueV7": "BOARD",
    "src/ai/v7-undead.ts::plaguingLichesV7": "BOARD",
    "src/ai/v7-undead.ts::projectedWailSummaryV7": "BOARD",
    "src/ai/v7-undead.ts::publicTendValueV7": "BOARD",
    "src/ai/v7-undead.ts::raisableGravesAtV7": "BOARD",
    "src/ai/v7-undead.ts::summarizeWail": "BOARD",
    "src/ai/v7.ts::NormalPolicyWorkV7.constructor": "BOARD",
    "src/ai/v7.ts::afflictionMoveValueV7": "BOARD",
    "src/ai/v7.ts::bestKnightOverrunMoveSequenceSteps": "BOARD",
    "src/ai/v7.ts::bestKnightOverrunSequenceSteps": "BOARD",
    // `pulp_wars-kali.4`: the ride, over the units on the board.
    "src/ai/v7.ts::computeRidePlanV7": "BOARD",
    "src/ai/v7.ts::riderPlanV7": "BOARD",
    // `pulp_wars-kali.6`: the relief, over the units on the board.
    "src/ai/v7.ts::playReliefV7": "BOARD",
    "src/ai/v7.ts::biteExposureCostV7": "BOARD",
    "src/ai/v7.ts::chargeAttackScoreV7": "BOARD",
    "src/ai/v7.ts::chargeExposureV7": "BOARD",
    "src/ai/v7.ts::combatStrategicValue": "BOARD",
    "src/ai/v7.ts::computeSavingsPlanV7": "BOARD",
    "src/ai/v7.ts::dinosaurBranchResearchV7": "BOARD",
    "src/ai/v7.ts::dinosaurFactsV7": "BOARD",
    "src/ai/v7.ts::dwarfAttackAdjustmentV7": "BOARD",
    "src/ai/v7.ts::dwarfMoveValueV7": "BOARD",
    "src/ai/v7.ts::endgameCapturersWaitingV7": "BOARD",
    "src/ai/v7.ts::endgameMoveValueV7": "BOARD",
    "src/ai/v7.ts::endgameRoutedUnitsV7": "BOARD",
    "src/ai/v7.ts::exploderSpacingLossV7": "BOARD",
    "src/ai/v7.ts::fallbackTie": "BOARD",
    // `pulp_wars-5ti.26`: the allied units standing on ice whose way the
    // policy keeps from a Crack.
    "src/ai/v7.ts::frozenSeaToolsV7": "BOARD",
    "src/ai/v7.ts::computeFreeCapacityV7": "BOARD",
    // `pulp_wars-z6za`: the scale mode reads the view's units: the seat's
    // size, its units by nearness to the enemy, and the slots its cities
    // have free (as `computeFreeCapacityV7` reads them).
    "src/ai/v7-scale.ts::scaleModeV7": "BOARD",
    "src/ai/v7-scale.ts::scaleUnitOrderV7": "BOARD",
    "src/ai/v7-scale.ts::trainingCenterKeysV7": "BOARD",
    "src/ai/v7.ts::freshCapturerNextToV7": "BOARD",
    "src/ai/v7.ts::friendlySplashUnitV7": "BOARD",
    "src/ai/v7.ts::hasDurableScreen": "BOARD",
    "src/ai/v7.ts::hasReachableScreenAtV7": "BOARD",
    "src/ai/v7.ts::hasReplacementPathWorkV7": "BOARD",
    "src/ai/v7.ts::huntPlansV7": "BOARD",
    // Tuning 5 (`pulp_wars-w49.4`), army play: the army count, the units
    // next to a Move's tile, the hunted hostile units and the line in front
    // of a ranged unit are what stands on the board in the public view.
    "src/ai/v7-army.ts::armyCountsV7": "BOARD",
    "src/ai/v7.ts::armySupportedV7": "BOARD",
    "src/ai/v7.ts::armyHuntTargetsV7": "BOARD",
    "src/ai/v7.ts::armyScreenedV7": "BOARD",
    // Tuning 7 (`pulp_wars-w49.10`): the own units a bomb would splash,
    // the unit that strikes on arrival beside a slow one, and the units a
    // WAAAGH! would reach are what stands on the board in the public view.
    // The Goblin pass, correction (`pulp_wars-w49.12`): the splash is
    // weighed in its own function.
    "src/ai/v7.ts::armyBombSplashAcceptedV7": "BOARD",
    "src/ai/v7.ts::armyStrikerNearV7": "BOARD",
    // `pulp_wars-kali.3`: the own units that stand on a center.
    "src/ai/v7.ts::armySpareCoinsBuyV7": "BOARD",
    // `pulp_wars-kali.32`: the kinds of the land army that stand on the board.
    "src/ai/v7.ts::armyHireChoiceV7": "BOARD",
    "src/ai/v7.ts::armyOutmatchedAtHomeV7": "BOARD",
    // `pulp_wars-3s1c`: the units the Mountains hold up stand on the board.
    "src/ai/v7.ts::armyNeedsEngineeringV7": "BOARD",
    // `pulp_wars-1yv7`: the wide research clock counts the land army on
    // the board, the unfielded kinds are those with no unit on the board,
    // and the Kaboom trade looks for an own finisher on the board.
    "src/ai/v7.ts::armyWideResearchClockDueV7": "BOARD",
    "src/ai/v7.ts::armyUnfieldedRolesV7": "BOARD",
    "src/ai/v7.ts::goblinKaboomTradeRefusedV7": "BOARD",
    "src/ai/v7.ts::waaaghUsefulV7": "BOARD",
    // Tuning 8 (`pulp_wars-w49.11`): the units that storm or cover a
    // hostile center, the own units an attack would free a shot for, and
    // the unit standing beside a threatened center are what stands on the
    // board in the public view.
    "src/ai/v7.ts::armyStormV7": "BOARD",
    "src/ai/v7.ts::armyAttackValueV7": "BOARD",
    "src/ai/v7.ts::armyBesideCenterWorthV7": "BOARD",
    // `pulp_wars-mch9.27`: the garrison of a watched center (who stands on
    // it, beside it, and near enough to step on) is what stands on the
    // board; a burrowed unit holds no center and steps onto none.
    "src/ai/v7.ts::armyGarrisonPlanV7": "BOARD",
    // The Martian pass's correction (`pulp_wars-w49.14`): the Projector by
    // a center, and the capturers and enemies around a free village.
    "src/ai/v7.ts::armyHelplessGarrisonV7": "BOARD",
    "src/ai/v7.ts::armyVillageFerryV7": "BOARD",
    "src/ai/v7.ts::armyVillageDeliveryV7": "BOARD",
    // Tuning 8, correction pass: the hostile unit at a city's gates, the
    // own units near a weak garrison or a battery, and the units beside a
    // bomber's end tile are what stands on the board in the public view.
    "src/ai/v7.ts::armyAtTheGatesV7": "BOARD",
    "src/ai/v7.ts::armyWeakGarrisonV7": "BOARD",
    "src/ai/v7.ts::armyCenterDeadlyV7": "BOARD",
    "src/ai/v7.ts::armyBomberCrowdV7": "BOARD",
    // Tuning 6 (`pulp_wars-w49.6`): the own units weighed against a hostile
    // position, the own units near a lone unit, and the friend it walks back
    // to are what stands on the board in the public view.
    "src/ai/v7.ts::armyAssaultV7": "BOARD",
    // `pulp_wars-9fug`: the allied fighting units weighed at a position and
    // the own land units that make an army not thin are what stands on the
    // board in the public view.
    "src/ai/v7.ts::armyAlliedFightersV7": "BOARD",
    // `pulp_wars-181t`: the aggression hits and the dominance weights.
    "src/ai/v7.ts::armyGangHitsV7": "BOARD",
    // `pulp_wars-b0ax`: the side's and each known hostile seat's weights
    // (read by the dominance and the crush), and the own and allied
    // fighting units a crushing side's target city is weighed by.
    "src/ai/v7.ts::armySideWeightsV7": "BOARD",
    "src/ai/v7-campaign.ts::crushTargetV7": "BOARD",
    // `pulp_wars-q23w`: the fight at a city an assault landing goes in
    // beside, and the free tile an approaching transport lands on.
    "src/ai/v7.ts::navalAssaultLandingV7": "BOARD",
    "src/ai/v7.ts::navalAssaultApproachV7": "BOARD",
    "src/ai/v7.ts::armySafeGrowthV7": "BOARD",
    // `pulp_wars-phcc`: the own land units a raider in the opening is near
    // are what stands on the board in the public view; a burrowed unit is
    // in contact with no one.
    "src/ai/v7.ts::armyOpeningGrowthV7": "BOARD",
    // The exploration plan (`pulp_wars-nc6`): the company a scout has.
    "src/ai/v7.ts::explorationHoldsMoveV7": "BOARD",
    "src/ai/v7.ts::armyAloneV7": "BOARD",
    "src/ai/v7.ts::armyNearestFriendV7": "BOARD",
    // The Ice Folk roster rework (`pulp_wars-s55m.4`): the own units in a
    // hostile target's reach that a Frost Wyrm's Frost Breath shields (the
    // viewer's units on the board; a burrowed one is not struck next turn).
    "src/ai/v7.ts::frostBreathAttackValueV7": "BOARD",
    // `pulp_wars-n5fa` (7r130): the own units a frogged target's reach
    // covers, and an own Summoner near enough to Seize it (the viewer's
    // units on the board; a burrowed one is neither struck nor seizes).
    "src/ai/v7.ts::cultFrogAttackValueV7": "BOARD",
    "src/ai/v7.ts::iceFolkWoundedAtHomeV7": "BOARD",
    "src/ai/v7.ts::isPolicyCandidate": "BOARD",
    "src/ai/v7.ts::knightOverrunLeafValue": "BOARD",
    "src/ai/v7.ts::livingTrainingAdjustmentsV7": "BOARD",
    "src/ai/v7.ts::makeContext": "BOARD",
    "src/ai/v7.ts::mandatoryWorkDeltaV7": "BOARD",
    "src/ai/v7.ts::martianBeamDownScoreV7": "BOARD",
    "src/ai/v7.ts::martianCapturerCanEnterV7": "BOARD",
    // `pulp_wars-1wy.4`: a carrier extracts the units on the board (a
    // burrowed unit is no passenger).
    "src/ai/v7.ts::martianRescueUnitsV7": "BOARD",
    "src/ai/v7.ts::martianMoveValueV7": "BOARD",
    "src/ai/v7.ts::martianProjectedKillersV7": "BOARD",
    "src/ai/v7.ts::martianSoleDefenderBesideV7": "BOARD",
    "src/ai/v7.ts::navalLandfallV7": "BOARD",
    "src/ai/v7.ts::navalPlanWorkV7": "BOARD",
    // The Ice Folk sea beasts (`pulp_wars-lf1r`, 7r142): the fleet-only plan
    // of a seat that never embarks reads the hostile units afloat on the
    // board in the public view (a burrowed unit is never afloat).
    "src/ai/v7.ts::fleetOnlyNavalPlanV7": "BOARD",
    // The third pass (`pulp_wars-9s0.14`): the sailors gathered at a Port
    // and the transports of a wave are units on the board in the public
    // view (a burrowed unit neither boards nor lands); so are the units a
    // Mind Control target is weighed among, and the land units a Human or
    // Goblin seat counts against its cities (neither seat has a Mole).
    "src/ai/v7.ts::navalWaveWaitsV7": "BOARD",
    "src/ai/v7.ts::navalLandingWaitsV7": "BOARD",
    // The coast war (`pulp_wars-b4go`): the warships, land units,
    // capturers, and transports of a Fjords plan, the enemy that holds the
    // navy back or keeps a garrison home, and the units waiting at a dock
    // are units on the board in the public view (a burrowed unit is none of
    // these: it neither sails, boards, nor stands beside a center).
    "src/ai/v7.ts::coastWarshipsNearV7": "BOARD",
    "src/ai/v7.ts::coastLandUnitsV7": "BOARD",
    "src/ai/v7.ts::coastNavalPlanWorkV7": "BOARD",
    "src/ai/v7.ts::navalBoardingPortsV7": "BOARD",
    "src/ai/v7.ts::coastUnpressedV7": "BOARD",
    "src/ai/v7.ts::coastDockClearsV7": "BOARD",
    // Naval AI iteration 2 (`pulp_wars-32bb`): the own units and visible
    // defenders round a landing tile are units on the board in the public
    // view (a burrowed unit neither defends a beach in reach nor lands).
    "src/ai/v7.ts::navalLandingInForceAtV7": "BOARD",
    // Naval AI iteration 4 (`pulp_wars-xddb`): the shore guns and Fire
    // Rafts a warship keeps clear of, and the seat's unit a new ship is
    // modelled on, are units on the board in the public view.
    "src/ai/v7.ts::navalShoreViewV7": "BOARD",
    "src/ai/v7.ts::navalDockLethalV7": "BOARD",
    "src/ai/v7.ts::mindControlHeldV7": "BOARD",
    "src/ai/v7.ts::armyThinAtWarV7": "BOARD",
    "src/ai/v7.ts::nextNavalTechnologyV7": "BOARD",
    "src/ai/v7.ts::plunderResearchValueV7": "BOARD",
    "src/ai/v7.ts::policyLookupWorkV7": "BOARD",
    "src/ai/v7.ts::ladderRewardV7": "BOARD",
    "src/engine/v7/economy.ts::isTileEnemyOccupiedV7": "BOARD",
    "src/engine/v7/query.ts::previewRewardArrivalV7": "BOARD",
    "src/engine/v7/query.ts::publicTileEnemyOccupiedV7": "BOARD",
    // `pulp_wars-kali.8`: asks for mounds and Barricades beside the units.
    "src/engine/v7/query.ts::publicTileOccupiedV7": "BOARD",
    // `pulp_wars-zypi`: a seat short of units takes a level-2 Militia; it
    // counts the units the view shows (burrowed units are not in it).
    "src/ai/v7.ts::rewardSeatShortOfUnitsV7": "BOARD",
    // `pulp_wars-kali.20`: whether a visible enemy on land can be reached on
    // foot from a level 4 city; a burrowed unit is not in the view.
    "src/ai/v7.ts::rewardGiantSoonerV7": "BOARD",
    "src/ai/v7.ts::projectKnightOverrunAttack": "BOARD",
    "src/ai/v7.ts::projectPublicUnitForPolicyV7": "BOARD",
    "src/ai/v7.ts::publicKnightOverrunAttacksSteps": "BOARD",
    "src/ai/v7.ts::publicThreatLookupWorkV7": "BOARD",
    "src/ai/v7.ts::researchValue": "BOARD",
    "src/ai/v7.ts::scoreCommandWithContext": "BOARD",
    "src/ai/v7.ts::screenValue": "BOARD",
    "src/ai/v7.ts::sharedCityContextWorkV7": "BOARD",
    "src/ai/v7.ts::tacticalPlanWorkV7": "BOARD",
    "src/ai/v7.ts::computeTargetStrategicValue": "BOARD",
    "src/ai/v7.ts::undeadFrenzyValueV7": "BOARD",
    "src/ai/v7.ts::undeadMoveValueV7": "BOARD",
    "src/ai/v7.ts::undeadTrainingAdjustmentsV7": "BOARD",
    "src/ai/v7.ts::unitForCommand": "BOARD",
    // The Undead pass, correction (`pulp_wars-w49.13`): the own Liches on
    // the board (Pestilence), the unit beside a center that takes it, the
    // own units that tend, and a Zombie's company.
    "src/ai/v7.ts::armyResearchTargetV7": "BOARD",
    "src/ai/v7.ts::armyHelplessSwapsOutV7": "BOARD",
    "src/ai/v7.ts::armyCureDueV7": "BOARD",
    // The Dinosaur pass (`pulp_wars-w49.15`): the own units and Eggs on
    // the board of a Dinosaur seat, which has no burrowed unit.
    "src/ai/v7.ts::armyDinosaurCrowdedV7": "BOARD",
    // The correction of the Dinosaur pass: the dinosaurs and Cavemen near
    // a target, and the target of an attack, stand on the board.
    "src/ai/v7.ts::armyChargeSupportedV7": "BOARD",
    "src/ai/v7.ts::armyWallbreakerDueV7": "BOARD",
    "src/ai/v7-dinosaur.ts::packHuntForPolicyV7": "BOARD",
    "src/engine/v7/reducer.ts::huntedAfterAttackV7": "BOARD",
    "src/ai/v7.ts::armyZombieAloneV7": "BOARD",
    // Step two of the Goblin pass (`pulp_wars-w49.23`): the own units
    // beside a target, and the company of a Goblin that goes into contact,
    // stand on the board.
    "src/ai/v7.ts::armyGoblinAloneV7": "BOARD",
    // Step two of the Undead pass (`pulp_wars-w49.24`): the own land units
    // an Undead seat fields, and its Necromancer, stand on the board (an
    // Undead seat has no burrowed unit).
    "src/ai/v7.ts::armyUndeadShortOfUnitsV7": "BOARD",
    "src/ai/v7.ts::armyNecromancerDueV7": "BOARD",
    // Step two of the Martian pass (`pulp_wars-w49.25`): the viewer's own
    // ray unit where it stands on the board (a ray is fired in land form).
    "src/ai/v7.ts::movedRayAttack2V7": "BOARD",
    "src/ai/v7.ts::goblinContactCompanyV7": "BOARD",
    "src/ai/v7.ts::goblinMobHuntV7": "BOARD",
    // Step two of the Dinosaur pass (`pulp_wars-w49.26`): the viewer's own
    // Triceratops where it stands on the board (it charges in land form),
    // and the own units that are company for a Caveman or a Raptor beside
    // an enemy (a Dinosaur seat has no burrowed unit).
    "src/ai/v7.ts::movedRunUpAttack2V7": "BOARD",
    "src/ai/v7.ts::dinosaurContactCompanyV7": "BOARD",
    // (Step two of the Ice Folk pass, `pulp_wars-w49.27`, read the Snow
    // Golem where it stood on the board for Planted in `iceFolkBlowV7`;
    // Planted went with `pulp_wars-3qtp`, 7r134, and so did the read.)
    "src/ai/v7.ts::vampireAttackAcceptableV7": "BOARD",
    // The Undead pass (`pulp_wars-w49.13`): the free tiles a Vampire flies to.
    "src/ai/v7.ts::vampireEscapeTileV7": "BOARD",
    "src/ai/v7.ts::vampireStrikesFromV7": "BOARD",
    // (Tuning 7: `visibleImmediateDamage` is the cached entry to it.)
    "src/ai/v7.ts::computeVisibleImmediateDamage": "BOARD",
    "src/ai/v7.ts::waaaghValueV7": "BOARD",
    "src/ai/v7.ts::warTrainingFirstV7": "BOARD",
    "src/engine/v7/achievements.ts::revision21AchievementCountsV7": "BOARD",
    "src/engine/v7/combat.ts::calculateCombatPreviewV7": "BOARD",
    "src/engine/v7/combat.ts::requireUnit": "BOARD",
    // `pulp_wars-737.2`: the Fountain heals a unit standing on its tile and
    // a Shrine promotes the unit that just moved onto it (map curiosities).
    // `pulp_wars-737.3`: the Giant Spider's provokers, its pruned and
    // recorded provocation lists, and its targets are units on the board (a
    // burrowed unit is out of its reach and off its list).
    // Map curiosities round 2 (`pulp_wars-737.14`): the camp provokers and
    // Bigfoot's flight read the units on the board.
    "src/engine/v7/curiosities.ts::bigfootFleeV7": "BOARD",
    "src/engine/v7/curiosities.ts::campProvokersV7": "BOARD",
    "src/engine/v7/curiosities.ts::monsterProvokersV7": "BOARD",
    "src/engine/v7/curiosities.ts::prunedMonstersV7": "BOARD",
    "src/engine/v7/curiosities.ts::resolveCuriosityClaimV7": "BOARD",
    "src/engine/v7/curiosities.ts::resolveFountainHealingV7": "BOARD",
    "src/engine/v7/curiosities.ts::withMonsterProvocationsV7": "BOARD",
    "src/engine/v7/dwarf-reducer.ts::applyAssembleV7": "BOARD",
    "src/engine/v7/dwarf-reducer.ts::applyBombRunV7": "BOARD",
    "src/engine/v7/dwarf-reducer.ts::applyTunnelV7": "BOARD",
    "src/engine/v7/dwarf-reducer.ts::prunedDwarfV7": "BOARD",
    "src/engine/v7/dwarf-reducer.ts::resolveStartTurnSurfacingV7": "BOARD",
    // Dwarf crowd control (`pulp_wars-w49.33`): a Whirl hits, a Barricade
    // is built and attacked next to, and the previews read, what stands on
    // the board (a mound is never hit and blocks a Barricade through the
    // occupancy predicate); the state check reads every owned unit (no
    // Barricade on a unit's tile or a mound).
    // (`pulp_wars-befg`: the Whirl is the Whirligig's attack, resolved by
    // resolveWhirlAttackV7; the refused WHIRL reads no unit list.)
    "src/engine/v7/dwarf-crowd-control.ts::whirlTargetsV7": "BOARD",
    "src/engine/v7/dwarf-crowd-control.ts::resolveWhirlAttackV7": "BOARD",
    "src/engine/v7/dwarf-crowd-control.ts::applyBuildBarricadeV7": "BOARD",
    "src/engine/v7/dwarf-crowd-control.ts::applyAttackBarricadeV7": "BOARD",
    "src/engine/v7/dwarf-crowd-control.ts::requireUnit": "BOARD",
    "src/engine/v7/query.ts::publicWhirlTargetsV7": "BOARD",
    "src/engine/v7/query.ts::whirlAttackPreviewV7": "BOARD",
    "src/engine/v7/query.ts::queryBarricadeUnavailableReasonV7": "BOARD",
    "src/engine/v7/query.ts::previewAttackBarricadeV7": "BOARD",
    "src/engine/v7/state-schema.ts::barricadesValid": "ALL",
    "src/engine/v7/economy.ts::isActivePortV7": "BOARD",
    "src/engine/v7/economy.ts::isCityBesiegedV7": "BOARD",
    "src/engine/v7/economy.ts::networkFactsV7": "BOARD",
    "src/engine/v7/economy.ts::networkFactsMatchV7": "BOARD",
    "src/engine/v7/economy.ts::recomputeLiveEconomyV7": "BOARD",
    "src/engine/v7/economy.ts::resolveRegenerationV7": "BOARD",
    "src/engine/v7/economy.ts::resolveWindmillHealingV7": "BOARD",
    "src/engine/v7/economy.ts::startTurnEconomyV7": "BOARD",
    "src/engine/v7/eggs.ts::hatchEggV7": "BOARD",
    "src/engine/v7/eggs.ts::prunedEggsV7": "BOARD",
    "src/engine/v7/eggs.ts::resolveStartTurnHatchV7": "BOARD",
    "src/engine/v7/event-projection.ts::eventVisible": "BOARD",
    "src/engine/v7/event-projection.ts::projectEventPayload": "BOARD",
    "src/engine/v7/event-projection.ts::projectEventsV7": "BOARD",
    "src/engine/v7/event-projection.ts::visibility": "BOARD",
    "src/engine/v7/explosions.ts::resolveExplosionChainV7": "BOARD",
    "src/engine/v7/explosions.ts::resolveStateExplosionChainV7": "BOARD",
    // Ice Folk Freeze (`pulp_wars-w49.37`): Frozen holds a unit standing on
    // the board (a Freeze, Bolas, Frost Bolt, Cold Snap, Frostbite, Black
    // Ice, or a shard of Glacial Smash takes a target there), and the
    // Frozen gate refuses commands naming such a unit. The Stampede reads
    // the Mammoth's line and the side tiles it shoves into.
    "src/engine/v7/ice-folk.ts::frozenUnitNamedV7": "BOARD",
    "src/engine/v7/ice-folk.ts::withFrozenAppliedV7": "BOARD",
    "src/engine/v7/query.ts::publicStampedeFactsV7": "BOARD",
    "src/engine/v7/query.ts::previewStampedeV7": "BOARD",
    "src/engine/v7/stampede.ts::canonicalStampedeFactsV7": "BOARD",
    "src/engine/v7/stampede.ts::planStampedeV7": "BOARD",
    "src/engine/v7/stampede.ts::applyStampedeV7": "BOARD",
    "src/engine/v7/ice-folk.ts::winterV7": "BOARD",
    "src/engine/v7/map.ts::initialMapStateFromV7": "BOARD",
    "src/engine/v7/map.ts::showcaseInitialStateV7": "BOARD",
    // `pulp_wars-68k.2`: the mission builder reads a definition's starting
    // units, which all stand on the board (nothing starts burrowed).
    "src/engine/v7/missions/build.ts::buildMissionStateV7": "BOARD",
    // Tuning 4 (`pulp_wars-w49.3`): the authored unit lists of the two sides
    // of `LAB_LATE`, on a board where nothing is burrowed.
    "src/engine/v7/missions/lab-human.ts::<module>": "BOARD",
    "src/engine/v7/missions/build.ts::validateMissionDefinitionV7": "BOARD",
    // Mission curiosities (`pulp_wars-hmyk.14`): no hand-placed curiosity
    // on a definition's starting unit, which stands on the board.
    "src/engine/v7/missions/build.ts::validateMissionCuriositiesV7": "BOARD",
    // `pulp_wars-1wy.3`: the per-turn Martian lists name units on the board
    // (a beamed passenger and a pulling Mothership stand on it; neither can
    // burrow in the same turn).
    "src/engine/v7/martian.ts::prunedMartianTurnListsV7": "BOARD",
    "src/engine/v7/martian.ts::rechargeShieldsV7": "BOARD",
    "src/engine/v7/movement.ts::inHostileZoc": "BOARD",
    "src/engine/v7/movement.ts::publicHostileZoc": "BOARD",
    "src/engine/v7/movement.ts::publicMovementContextV7": "BOARD",
    "src/engine/v7/movement.ts::reachableMovementPathsV7": "BOARD",
    // Ice Folk movement (`pulp_wars-s55m.2`): the Fishing Hole dive reads
    // the Masses beside the diver and the unit on the hole (the board).
    "src/engine/v7/movement.ts::canonicalDiverV7": "BOARD",
    "src/engine/v7/movement.ts::canonicalDiveV7": "BOARD",
    "src/engine/v7/movement.ts::validateMovementPathCoreV7": "BOARD",
    "src/engine/v7/observation.ts::detectionCoversCoordV7": "BOARD",
    "src/engine/v7/observation.ts::visibleUnitIdsV7": "BOARD",
    "src/engine/v7/observation.ts::withUnitAtForObservationV7": "BOARD",
    "src/engine/v7/plague.ts::resolveStartTurnPlagueV7": "BOARD",
    "src/engine/v7/query.ts::IncrementalPublicCommandWorkV7.advance": "BOARD",
    "src/engine/v7/query.ts::IncrementalPublicRedevelopmentPossibilityWorkV7.advanceOne":
      "BOARD",
    "src/engine/v7/query.ts::IncrementalPublicRedevelopmentPossibilityWorkV7.constructor":
      "BOARD",
    "src/engine/v7/query.ts::appendPublicCityCommandsV7": "ALL",
    // Tuning 3: a blast hits what stands on the board.
    "src/engine/v7/query.ts::previewBlastMountainV7": "BOARD",
    "src/engine/v7/query.ts::appendPublicUnitCommandsV7": "BOARD",
    "src/engine/v7/query.ts::createPublicChainSimulationV7": "BOARD",
    "src/engine/v7/query.ts::createPublicPlanningFactKeyWorkV7": "BOARD",
    "src/engine/v7/query.ts::estimateCombatV7": "BOARD",
    "src/engine/v7/query.ts::graphAfterTileCommandV7": "BOARD",
    "src/engine/v7/query.ts::offeredGraveActor": "BOARD",
    "src/engine/v7/query.ts::previewAssembleV7": "BOARD",
    "src/engine/v7/query.ts::previewBeamDownV7": "BOARD",
    "src/engine/v7/query.ts::previewBombRunV7": "BOARD",
    "src/engine/v7/query.ts::previewColdSnapV7": "BOARD",
    "src/engine/v7/query.ts::previewDisbandV7": "BOARD",
    "src/engine/v7/query.ts::previewHatchV7": "BOARD",
    "src/engine/v7/query.ts::previewKaboomV7": "BOARD",
    "src/engine/v7/query.ts::previewMindControlV7": "BOARD",
    // The naval branch (`pulp_wars-5ti.2`): Board reads ships on the board
    // (a burrowed unit is never afloat).
    "src/engine/v7/query.ts::previewBoardV7": "BOARD",
    // `pulp_wars-3u8d` (7r131): whether an attack boards or swallows (the
    // viewer's units on the board; a burrowed unit is neither attacker nor
    // target of either).
    "src/engine/v7/query.ts::queryAttackBoardsV7": "BOARD",
    "src/engine/v7/query.ts::queryAttackSwallowsV7": "BOARD",
    "src/engine/v7/query.ts::publicBoardTargetsV7": "BOARD",
    "src/engine/v7/reducer.ts::applyBoard": "BOARD",
    // Bolder abilities (`pulp_wars-w49.42`): an Abomination a Brain just
    // took spits its victim out beside it, read from the board (the holder
    // stands there).
    "src/engine/v7/reducer.ts::spitOutVictimV7": "BOARD",
    // Map curiosities round 2: the visible exit occupant of a gate.
    "src/engine/v7/query.ts::previewGateV7": "BOARD",
    "src/engine/v7/query.ts::previewMonsterV7": "BOARD",
    // Map curiosities round 3 B (`pulp_wars-737.21`): the Sea Serpent's
    // preview reads the units on the board, as the Monster's does.
    "src/engine/v7/query.ts::previewSeaSerpentV7": "BOARD",
    "src/engine/v7/query.ts::previewTendWoundedV7": "BOARD",
    "src/engine/v7/query.ts::previewTractorBeamV7": "BOARD",
    "src/engine/v7/query.ts::previewTunnelV7": "BOARD",
    "src/engine/v7/query.ts::previewWailV7": "BOARD",
    "src/engine/v7/query.ts::publicActiveOwnedPort": "BOARD",
    "src/engine/v7/query.ts::publicAttackChainV7": "BOARD",
    "src/engine/v7/query.ts::publicBeamDownPassengersV7": "BOARD",
    "src/engine/v7/query.ts::publicBombTargetsV7": "BOARD",
    "src/engine/v7/query.ts::publicCaptureTarget": "BOARD",
    "src/engine/v7/query.ts::publicCityBesieged": "BOARD",
    "src/engine/v7/query.ts::publicCombatPreview": "BOARD",
    "src/engine/v7/query.ts::publicCombatPreviewCore": "BOARD",
    "src/engine/v7/query.ts::publicCommandTarget": "BOARD",
    "src/engine/v7/query.ts::publicDetectionCovers": "BOARD",
    "src/engine/v7/query.ts::publicHatchTargetsV7": "BOARD",
    "src/engine/v7/query.ts::publicLandingThreatV7": "BOARD",
    "src/engine/v7/query.ts::publicMindControlTargetsV7": "BOARD",
    "src/engine/v7/query.ts::publicTendTargetsV7": "BOARD",
    "src/engine/v7/query.ts::publicTileCommandLegal": "BOARD",
    "src/engine/v7/query.ts::publicTractorBeamTargetsV7": "BOARD",
    "src/engine/v7/query.ts::publicTunnelCommandsV7": "BOARD",
    "src/engine/v7/query.ts::publicWitchesV7": "BOARD",
    // Idle recovery: a burrowed unit has moved and never recovers idle.
    "src/engine/v7/query.ts::queryIdleRecoveryV7": "BOARD",
    "src/engine/v7/query.ts::queryAssembleUnavailableReasonV7": "BOARD",
    "src/engine/v7/query.ts::queryCombatPreviewV7": "BOARD",
    "src/engine/v7/query.ts::queryLandingPreviewV7": "BOARD",
    "src/engine/v7/query.ts::queryPublicSelectionV7": "BOARD",
    "src/engine/v7/query.ts::queryThreatenedTilesV7": "BOARD",
    // `pulp_wars-1wy.3`: the path of a pull, between two units on the board.
    "src/engine/v7/query.ts::queryTractorBeamPathV7": "BOARD",
    "src/engine/v7/query.ts::queryUnitStatsV7": "BOARD",
    "src/engine/v7/reducer.ts::applyAttack": "BOARD",
    "src/engine/v7/reducer.ts::applyBeamDown": "BOARD",
    "src/engine/v7/reducer.ts::applyCapture": "ALL",
    "src/engine/v7/reducer.ts::applyColdSnap": "BOARD",
    "src/engine/v7/reducer.ts::applyCommandCoreV7": "BOARD",
    "src/engine/v7/reducer.ts::applyDevour": "BOARD",
    "src/engine/v7/reducer.ts::applyDisband": "BOARD",
    "src/engine/v7/reducer.ts::applyDisembark": "BOARD",
    "src/engine/v7/reducer.ts::applyEndTurn": "BOARD",
    "src/engine/v7/reducer.ts::applyHatch": "BOARD",
    "src/engine/v7/reducer.ts::applyInfrastructure": "BOARD",
    // Tuning 3: the unit next to the charge, the units the blast hits, and
    // the occupant of a Market tile stand on the board (the used slots of a
    // hire go through `assignedUnitCountV7`).
    "src/engine/v7/reducer.ts::blastPlaceV7": "BOARD",
    "src/engine/v7/reducer.ts::applyBlastMountain": "BOARD",
    "src/engine/v7/reducer.ts::applyHire": "BOARD",
    // Tuning 4: the drilled unit stands on a city center.
    "src/engine/v7/reducer.ts::applyKaboom": "BOARD",
    "src/engine/v7/reducer.ts::applyLayEgg": "BOARD",
    "src/engine/v7/reducer.ts::applyMindControl": "BOARD",
    "src/engine/v7/reducer.ts::applyMove": "BOARD",
    "src/engine/v7/reducer.ts::applyPillage": "BOARD",
    // `pulp_wars-h8v2`: a Walrus swimming where the Port would go; a
    // burrowed unit is never on water.
    "src/engine/v7/reducer.ts::applyPort": "BOARD",
    "src/engine/v7/reducer.ts::applyPromote": "BOARD",
    // `pulp_wars-h8v2`: a released unit on a dock, road or ice link.
    "src/engine/v7/reducer.ts::releasedEconomyV7": "BOARD",
    "src/engine/v7/reducer.ts::applyRaiseDead": "BOARD",
    "src/engine/v7/reducer.ts::applyRally": "BOARD",

    "src/engine/v7/reducer.ts::applyReward": "BOARD",
    "src/engine/v7/reducer.ts::applyTendWounded": "BOARD",
    "src/engine/v7/reducer.ts::applyTractorBeam": "BOARD",
    "src/engine/v7/reducer.ts::applyTrain": "BOARD",
    "src/engine/v7/reducer.ts::applyTrainNaval": "BOARD",
    "src/engine/v7/reducer.ts::applyWail": "BOARD",
    "src/engine/v7/reducer.ts::applyWait": "BOARD",
    // The Heal button (`pulp_wars-6y2r`, 7r143): the healed unit is on the
    // board (a burrowed unit is refused before).
    "src/engine/v7/reducer.ts::applyHeal": "BOARD",
    // Map curiosities round 2: the toss's actor, a gate traversal's mover
    // and exit occupant, and a dead neutral unit's breed are on the board.
    "src/engine/v7/reducer.ts::applyTossCoin": "BOARD",
    // Map curiosities round 3 (`pulp_wars-737.20`): the zapper and its
    // target, the fired unit, a landing's occupant, and a Move's mover are
    // on the board (a burrowed unit is never on a Tower or a Gun, never a
    // zap target, and never stands on a landing tile: a mound blocks it).
    "src/engine/v7/reducer.ts::applyZap": "BOARD",
    "src/engine/v7/reducer.ts::applyFireMoonGun": "BOARD",
    "src/engine/v7/query.ts::publicZapTargetsV7": "BOARD",
    "src/engine/v7/query.ts::previewZapV7": "BOARD",
    // The chain lightning (`pulp_wars-737.22`): the jumps reach units on
    // the board only (a burrowed unit is off it and never hit).
    "src/engine/v7/query.ts::previewZapChainOddsV7": "BOARD",
    "src/engine/v7/query.ts::previewMoonGunV7": "BOARD",
    "src/engine/v7/query.ts::queryMoonGunLandingsV7": "BOARD",
    "src/engine/v7/query.ts::queryCuriosityMoveEffectV7": "BOARD",
    "src/render/canvas/curiosity-board-plan-v7.ts::curiosityPickTargetsV7":
      "BOARD",
    "src/engine/v7/reducer.ts::neutralVictimBreedV7": "BOARD",
    "src/engine/v7/reducer.ts::resolveGateTraversalV7": "BOARD",
    "src/engine/v7/reducer.ts::evaluateAchievementsV7": "BOARD",
    "src/engine/v7/reducer.ts::graveActionTail": "BOARD",
    "src/engine/v7/reducer.ts::recoverIdleUnits": "BOARD",
    "src/engine/v7/reducer.ts::resolveAttackExchangeV7": "BOARD",
    "src/engine/v7/reducer.ts::resolveNeutralTurnV7": "BOARD",
    "src/engine/v7/reducer.ts::resetTurnUnits": "BOARD",
    // Reward placement (`pulp_wars-spue`, 7r111): whether a unit stands on
    // the center (a mound never does), and the units a new one joins.
    "src/engine/v7/reducer.ts::placeCitySpawnV7": "BOARD",
    // Reward arrival (`pulp_wars-sa3h`): the unit a reward unit pushes off
    // a center, its owner, and whether it holds a strand, a grip, or a
    // ritual place. Only a unit on the board stands on a center (a mound
    // never does).
    "src/ai/v7.ts::besiegerUnitV7": "BOARD",
    "src/ai/v7.ts::ownChannellerV7": "BOARD",
    "src/ai/v7.ts::levelUpPushesBesiegerV7": "BOARD",
    "src/render/blocked-actions-v7.ts::rewardArrivalNoteV7": "BOARD",
    "src/engine/v7/reducer.ts::resolveStartTurnHeldRewardsV7": "BOARD",
    // `pulp_wars-5ti.3`: the death-blast chain of a Start Turn step (the
    // Plague and the ice crush share it) reads who stands on the board.
    "src/engine/v7/reducer.ts::withDeathBlastChainV7": "BOARD",
    // The Mind Control revision: a released unit reveals its sight where it
    // stands on the board (a burrowed one reveals nothing).
    "src/engine/v7/reducer.ts::revealReleasedUnitsV7": "BOARD",
    "src/engine/v7/reducer.ts::validateUnitActor": "BOARD",
    "src/engine/v7/state-schema.ts::parseGameStateV7": "ALL",
    "src/engine/v7/state-schema.ts::validateCrossReferences": "ALL",
    "src/engine/v7/units.ts::allOwnedUnitsV7": "ALL",
    "src/engine/v7/units.ts::boardUnitsV7": "BOARD",
    "src/engine/v7/units.ts::tileOccupiedV7": "BOARD",
    "src/engine/v7/view.ts::achievementProgressV7": "BOARD",
    "src/engine/v7/view.ts::viewForV7": "ALL",
    "src/engine/v7/wail.ts::publicWailTargetsV7": "BOARD",
    "src/engine/v7/wail.ts::wailTargetsV7": "BOARD",
    "src/headless/ice-folk-telemetry-v7.ts::recordCombat": "BOARD",
    "src/headless/ice-folk-telemetry-v7.ts::recordIceFolkV7": "BOARD",
    // `pulp_wars-1wy.2`: the Martian mobility probe is a policy; like the
    // Normal AI it reads the board for targets, passengers, pulls, and
    // commands, and the hostile mounds through the view's `burrowed` list
    // (`hostilePresence`, and the Dwarf danger of `probeDangerV7`). Its
    // match runner looks up the unit of a `UNIT_DIED` event through
    // `allOwnedUnitsV7` (a unit that dies in its mound is a kill or a loss,
    // so it reads no unit list itself); the carriers it counts are the ones
    // on the board.
    "src/headless/martian-mobility-probe-match-v7.ts::carriersOnBoardV7":
      "BOARD",
    "src/headless/martian-mobility-probe-v7.ts::chooseMartianMobilityProbeCommandV7":
      "BOARD",
    "src/headless/martian-mobility-probe-v7.ts::hostileUnits": "BOARD",
    "src/headless/martian-mobility-probe-v7.ts::ownUnits": "BOARD",
    "src/headless/martian-mobility-probe-v7.ts::probeBestPullV7": "BOARD",
    "src/headless/martian-mobility-probe-v7.ts::probeDeliverV7": "BOARD",
    "src/headless/martian-mobility-probe-v7.ts::probeExtractV7": "BOARD",
    "src/headless/martian-mobility-probe-v7.ts::probeMindControlV7": "BOARD",
    "src/headless/martian-mobility-probe-v7.ts::probeStepOnCenterV7": "BOARD",
    "src/headless/v7.ts::auditRelationshipCommandV7": "BOARD",
    "src/headless/v7.ts::cityIsBesieged": "BOARD",
    "src/headless/v7.ts::recordCommandAndEventsV7": "BOARD",
    "src/headless/v7.ts::recordEventsV7": "ALL",
    "src/headless/v7.ts::recordMartianV7": "BOARD",
    "src/headless/v7.ts::recordSnapshotV7": "BOARD",
    // Map curiosities UI (`pulp_wars-737.6`): the Spider's area and reach,
    // its dock lines and the log lines read what stands on the board (the
    // view's `units`; a burrowed unit is never a visible provoker). Round 2
    // (`pulp_wars-737.16`): the selected neutral unit or camp, the combat
    // note's target and a gate's occupant are on the board too (a burrowed
    // unit never stands on a gate: a mound never lies on one).
    "src/render/canvas/curiosity-canvas-v7.ts::selectedNeutralV7": "BOARD",
    "src/render/curiosity-presentation-v7.ts::curiosityBoundaryNoticeV7":
      "BOARD",
    "src/render/curiosity-presentation-v7.ts::gateMovePreviewV7": "BOARD",
    "src/render/curiosity-presentation-v7.ts::monsterInfoLinesV7": "BOARD",
    "src/render/curiosity-presentation-v7.ts::monsterRetaliationNoteV7":
      "BOARD",
    // The naval branch interface (`pulp_wars-5ti.7`): Board's prizes and
    // reasons, the Submarine's reason, the ram's shove and the boarding
    // notice read the ships on the board (a ship never burrows).
    // `pulp_wars-3u8d` (7r131): the Attack mark of a ship's attack that
    // boards (the Board pick retired).
    "src/render/canvas/naval-board-plan-v7.ts::navalBoardAttackTargetV7":
      "BOARD",
    "src/render/canvas/naval-board-plan-v7.ts::addSubmergedReasonEntriesV7":
      "BOARD",

    "src/render/naval-presentation-v7.ts::navalCombatLinesV7": "BOARD",
    "src/render/naval-presentation-v7.ts::navalBoundaryNoticeV7": "BOARD",
    // The frozen sea interface (`pulp_wars-5ti.7`): Freeze's unit and the
    // ships it locks in, the slide of a Move, and the frozen-sea notices
    // read what stands on the board (nothing burrows under ice or water).
    "src/render/canvas/frozen-sea-board-plan-v7.ts::addFrozenPreviewEntries":
      "BOARD",
    "src/render/canvas/frozen-sea-board-plan-v7.ts::addFreezeRingEntriesV7":
      "BOARD",
    "src/render/frozen-sea-presentation-v7.ts::frozenSeaBoundaryNoticeV7":
      "BOARD",
    // Bead pulp_wars-5ti.27: Crack Ice's reasons (a land unit standing on
    // the ice beside it) and its Help mark (an own or allied ship frozen in
    // the tile) read what stands on the board; nothing burrows under ice.
    "src/render/frozen-sea-presentation-v7.ts::crackIceUnavailableTextV7":
      "BOARD",
    // Bead pulp_wars-2yc.70: the Slayer deed names the unit on the board
    // with the most kills, as Slayer reads it (a burrowed unit is off the
    // board and does not count).
    "src/render/achievement-presentation-v7.ts::achievementDeedV7": "BOARD",
    "src/render/canvas/board-host-v7.ts::<module>": "BOARD",
    "src/render/canvas/board-host-v7.ts::CanvasBoardHostV7.pinIceFolkFeedback":
      "BOARD",
    "src/render/canvas/board-host-v7.ts::CanvasBoardHostV7.presentBoundary":
      "BOARD",
    "src/render/canvas/board-host-v7.ts::CanvasBoardHostV7.update": "BOARD",
    // Bead pulp_wars-2yc.80: the combat juice reads the views' units for
    // what the board drew: a unit that left the board in a death, a unit
    // that arrived on it, and a pinned review cue's unit. A burrowed unit
    // is not drawn, so it neither poofs nor pops.
    "src/render/canvas/board-host-v7.ts::CanvasBoardHostV7.pinCombatJuice":
      "BOARD",
    "src/render/canvas/combat-juice-v7.ts::combatJuiceDeathsV7": "BOARD",
    "src/render/canvas/combat-juice-v7.ts::combatJuiceSpawnsV7": "BOARD",
    "src/render/canvas/board-renderer-v7.ts::addAbilityPreviews": "BOARD",
    "src/render/canvas/board-renderer-v7.ts::addKaboomPreview": "BOARD",
    "src/render/canvas/board-renderer-v7.ts::buildBoardRenderPlanV7": "BOARD",
    "src/render/canvas/board-renderer-v7.ts::commandMapTargets": "BOARD",
    "src/render/canvas/board-renderer-v7.ts::landingAfterMoveTargets": "BOARD",
    "src/render/canvas/board-renderer-v7.ts::selectionCoord": "BOARD",
    // The Dwarf UI (pulp_wars-78i.6) reads the board; mounds only through
    // the view's `burrowed` list.
    "src/render/canvas/dwarf-board-plan-v7.ts::addDwarfPickEntriesV7": "BOARD",
    "src/render/canvas/dwarf-board-plan-v7.ts::dwarfPickTargetsV7": "BOARD",
    "src/render/canvas/ice-folk-board-plan-v7.ts::addIceFolkPickEntriesV7":
      "BOARD",
    "src/render/canvas/ice-folk-board-plan-v7.ts::iceFolkPickTargetsV7":
      "BOARD",
    "src/render/canvas/ice-folk-board-plan-v7.ts::selectedWitchV7": "BOARD",
    // Ice Folk Freeze (`pulp_wars-w49.38`): a Stampede's line walks the
    // units on the board (a mound blocks a shove through the occupancy
    // predicate, which reads the view's `burrowed` list), a Frost Giant's
    // Move freezes units on the board, and a dive reads the mover (the
    // skate and Glide tiles went with `pulp_wars-ecnj`).
    "src/render/ice-folk-presentation-v7.ts::stampedePlanV7": "BOARD",
    "src/render/ice-folk-presentation-v7.ts::moveIsDiveV7": "BOARD",
    "src/render/canvas/martian-board-plan-v7.ts::addMartianPickEntriesV7":
      "BOARD",
    "src/render/canvas/martian-board-plan-v7.ts::addMartianSelectionEntriesV7":
      "BOARD",
    "src/render/canvas/martian-board-plan-v7.ts::martianAttackTargetExtrasV7":
      "BOARD",
    "src/render/canvas/martian-board-plan-v7.ts::martianMoveLabelV7": "BOARD",
    "src/render/canvas/martian-board-plan-v7.ts::martianPickTargetsV7": "BOARD",
    "src/render/canvas/presentation-plan-v7.ts::corePresentationPlanV7":
      "BOARD",
    // `pulp_wars-es7b`: the units a reveal's crossfade draws, on the board.
    "src/render/canvas/presentation-plan-v7.ts::visibilityCrossfadeFromV7":
      "BOARD",
    // `pulp_wars-t471`: the units a crossfade fades to, on the board.
    "src/render/canvas/presentation-plan-v7.ts::crossfadeToV7": "BOARD",
    "src/render/dinosaur-presentation-v7.ts::chargePreviewLinesV7": "BOARD",
    "src/render/dinosaur-presentation-v7.ts::dinosaurBoundaryNoticeV7": "BOARD",
    "src/render/dinosaur-presentation-v7.ts::dinosaurFieldDefenseBlockedV7":
      "BOARD",
    "src/render/dinosaur-presentation-v7.ts::hatchBlockedEggsV7": "BOARD",
    "src/render/dom/app-view-v7.ts::<module>": "BOARD",
    // The Ledger (`pulp_wars-v0uy`, 7r155): the killer still on the board
    // is entered, and the unit an attack is previewed on.
    "src/engine/v7/ledger.ts::settleLedgerV7": "BOARD",
    "src/render/dwarf-presentation-v7.ts::bloodDebtCombatNotesV7": "BOARD",
    "src/render/dwarf-presentation-v7.ts::dwarfBoundaryNoticeV7": "BOARD",
    "src/render/dwarf-presentation-v7.ts::dwarfCombatLinesV7": "BOARD",
    "src/render/dwarf-presentation-v7.ts::dwarfFieldDefenseBlockedV7": "BOARD",
    "src/render/dwarf-presentation-v7.ts::tunnelDestinationNameV7": "BOARD",
    // Dwarf crowd control (`pulp_wars-w49.34`; `pulp_wars-befg`): the names
    // of the own units a Whirl hits.
    "src/render/dwarf-presentation-v7.ts::whirlFriendlyWarningsV7": "BOARD",
    // `pulp_wars-78i.9`: the Tunnel's riders, landing and outcome read the
    // board (a burrowed Hammerer is never a passenger or a landmark).
    "src/render/dwarf-tunnel-v7.ts::tunnelAutoLandingV7": "BOARD",
    "src/render/dwarf-tunnel-v7.ts::tunnelOutcomeV7": "BOARD",
    "src/render/dwarf-tunnel-v7.ts::tunnelRidersV7": "BOARD",
    "src/render/dom/app-view-v7.ts::cityIncomeForViewerV7": "BOARD",
    "src/render/goblin-presentation-v7.ts::blastPreviewPresentationV7": "BOARD",
    "src/render/goblin-presentation-v7.ts::goblinAttackPreviewTextV7": "BOARD",
    "src/render/goblin-presentation-v7.ts::goblinBoundaryNoticeV7": "BOARD",
    "src/render/goblin-presentation-v7.ts::goblinFieldDefenseBlockedV7":
      "BOARD",
    "src/render/goblin-presentation-v7.ts::splashEntryFriendlyV7": "BOARD",
    // `pulp_wars-w49.36`: Berserk reads the Warboss and its recipients on
    // the board (the engine's own Rally target rule and the public Move
    // query); a burrowed unit is never a Berserk target and has no Move.
    "src/render/goblin-presentation-v7.ts::rallyIsBerserkV7": "BOARD",
    "src/render/goblin-presentation-v7.ts::berserkPreviewTextV7": "BOARD",
    "src/render/goblin-presentation-v7.ts::berserkRadiusCellsV7": "BOARD",
    "src/render/goblin-presentation-v7.ts::berserkNewReachV7": "BOARD",
    // The giants' signatures (`pulp_wars-w49.32`): the four commands' board
    // targets, previews and reasons, the crush's blocker, the Overstride's
    // trample and a pinned cue read units on the board (a burrowed unit is
    // never a victim, a passenger, a blocker or trampled).
    "src/render/giant-presentation-v7.ts::giantCommandUnavailableTextV7":
      "BOARD",
    "src/render/giant-presentation-v7.ts::swallowTargetNameV7": "BOARD",
    "src/render/canvas/giant-board-plan-v7.ts::thrownViewV7": "BOARD",
    "src/render/canvas/giant-board-plan-v7.ts::giantPickTargetsV7": "BOARD",
    // `pulp_wars-3u8d` (7r131): the Attack mark of an Abomination's attack
    // that swallows.
    "src/render/canvas/giant-board-plan-v7.ts::giantSwallowAttackTargetV7":
      "BOARD",
    "src/render/canvas/giant-board-plan-v7.ts::addGiantPickEntriesV7": "BOARD",
    "src/render/canvas/board-renderer-v7.ts::crushBlockerHitV7": "BOARD",
    "src/render/canvas/board-renderer-v7.ts::overstrideTrampleV7": "BOARD",
    "src/render/canvas/board-host-v7.ts::CanvasBoardHostV7.pinGiantFeedback":
      "BOARD",
    "src/render/ice-folk-presentation-v7.ts::iceFolkBoundaryNoticeV7": "BOARD",
    "src/render/ice-folk-presentation-v7.ts::iceFolkCombatLinesV7": "BOARD",
    "src/render/ice-folk-presentation-v7.ts::iceFolkFieldDefenseBlockedV7":
      "BOARD",
    "src/render/ice-folk-presentation-v7.ts::shatterThresholdAgainstV7":
      "BOARD",
    "src/render/martian-presentation-v7.ts::beamDownUnavailableTextV7": "BOARD",
    "src/render/martian-presentation-v7.ts::martianBoundaryNoticeV7": "BOARD",
    "src/render/martian-presentation-v7.ts::martianCombatLinesV7": "BOARD",
    "src/render/martian-presentation-v7.ts::martianFieldDefenseBlockedV7":
      "BOARD",
    // `pulp_wars-1wy.5`: why a puller on the board has no Tractor Beam.
    "src/render/martian-presentation-v7.ts::tractorBeamUnavailableTextV7":
      "BOARD",
    "src/render/tactical-presentation-v7.ts::tacticalAttachmentsV7": "BOARD",
    "src/render/undead-presentation-v7.ts::combatPreviewSemanticNoteV7":
      "BOARD",
    // Themed naval branches (`pulp_wars-5ti.17`): whether the previewed
    // victim on the board is a ship (a Drowned Crews rising).
    "src/render/undead-presentation-v7.ts::risingLabelV7": "BOARD",
    "src/render/undead-presentation-v7.ts::disbandBlockedByAfflictionV7":
      "BOARD",
    "src/render/undead-presentation-v7.ts::tendPreviewPresentationV7": "BOARD",
    "src/render/undead-presentation-v7.ts::undeadBoundaryNoticeV7": "BOARD",
    "src/render/undead-presentation-v7.ts::unitAfflictionsV7": "BOARD",
    "src/render/undead-presentation-v7.ts::wailTargetsPresentationV7": "BOARD",
    // The Vampire and Banshee rework, interface (`pulp_wars-iqhp`): the
    // units a Bat Escape flies over and the hostile zones of control round
    // an Ethereal Banshee are what stands on the board.
    "src/render/undead-presentation-v7.ts::batEscapeMoveV7": "BOARD",
    "src/render/undead-presentation-v7.ts::hostileZocCellsV7": "BOARD",
    "src/render/undead-presentation-v7.ts::etherealNewReachV7": "BOARD",
    // The Candy revision (`pulp_wars-jdb.3`): every Candy list names units
    // on the board. A `sugarRush` entry is a Candy-kind unit, and no Candy
    // role tunnels or rides a tunnel; Splat and Sugar Toss entries last only
    // for the active seat's turn, during which their units cannot burrow
    // (a Mole tunnels on its own turn; a controlled Gunner tosses to its
    // Martian controller's units). Re-bake places its unit on the board
    // (its slot count goes through `assignedUnitCountV7`), eating reads the
    // mover, and the previews and the label read the view's units.
    "src/engine/v7/candy-reducer.ts::applyRebakeV7": "BOARD",
    "src/engine/v7/candy-reducer.ts::applySugarTossV7": "BOARD",
    "src/engine/v7/candy-reducer.ts::prunedCandyV7": "BOARD",
    "src/engine/v7/candy-reducer.ts::resolveCandyEndTurnV7": "BOARD",
    "src/engine/v7/candy-reducer.ts::resolveCrumbsEatingV7": "BOARD",
    "src/engine/v7/candy.ts::crumbsBiteV7": "BOARD",
    "src/engine/v7/query.ts::previewCrumbsEatV7": "BOARD",
    "src/engine/v7/query.ts::previewRebakeV7": "BOARD",
    "src/engine/v7/query.ts::previewSugarRushV7": "BOARD",
    "src/engine/v7/query.ts::previewSugarTossV7": "BOARD",
    "src/engine/v7/query.ts::publicSugarTossTargetsV7": "BOARD",
    "src/engine/v7/state-schema.ts::candyListsValid": "BOARD",
    // The Candy redesign (`pulp_wars-jdb.12`): a Top-Up, a Ricochet, and a
    // Thump name units on the board (a burrowed unit is neither hit nor
    // topped up), and the Re-bake "why not" reads the viewer's own
    // Confectioner on the board. The stale-Crumbs telemetry counts the
    // Confectioners standing within reach (slots through
    // `assignedUnitCountV7`).
    "src/engine/v7/candy-reducer.ts::applyTopUpV7": "BOARD",
    "src/engine/v7/combat.ts::candyAttackEffectsV7": "BOARD",
    "src/engine/v7/query.ts::queryRebakeBlockerV7": "BOARD",
    "src/engine/v7/query.ts::publicTopUpTargetsV7": "BOARD",
    "src/engine/v7/query.ts::previewTopUpV7": "BOARD",
    "src/engine/v7/query.ts::publicCandyAttackEffectsV7": "BOARD",
    "src/engine/v7/reducer.ts::resolveCandyAfterAttackV7": "BOARD",
    "src/headless/candy-telemetry-v7.ts::staleCrumbsReasonV7": "BOARD",
    // The frozen sea (`pulp_wars-5ti.3`): ice holds, traps, Chills, and
    // crushes what stands on the board; a Freeze and its preview read the
    // board. No Ice Folk unit is afloat anywhere, a mound included, so the
    // state check also reads the `burrowed` list.
    // The frozen sea redesign (`pulp_wars-5ti.25`): Black Ice on entry
    // freezes the unit that stepped on; Crack Ice and its preview read who
    // stands on the ice; an Ice Harbour on open water needs no unit there.
    // The border freeze (`pulp_wars-5ti.31`): the units afloat on a
    // territory's water; nothing burrowed is ever on water.
    "src/engine/v7/ice.ts::territoryFreezeV7": "BOARD",
    "src/engine/v7/query.ts::publicCrackIceTargetsV7": "BOARD",
    "src/engine/v7/reducer.ts::applyCrackIce": "BOARD",
    // The Ice Folk freeze rework (`pulp_wars-s55m.1`): a Freeze (and a Cold
    // Snap's ring) reads the unit on each tile it reaches, the offer and
    // the result alike.
    "src/engine/v7/query.ts::publicFreezeTileFactsV7": "BOARD",
    // The one Freeze effect (`pulp_wars-xv0t`, 7r133): the freeze of a
    // ring of tiles (a Cold Snap, a Frost Giant's Cold Wake) reads who
    // stands on each tile of the board (a unit afloat keeps its water, a
    // hostile unit is Frozen); a burrowed unit stands on no tile and is
    // never Frozen. The previews, the board's wake ring, and the Normal AI's
    // Giant reads are the same board reads.
    "src/ai/v7-giants.ts::coldWakeTargetsV7": "BOARD",
    "src/engine/v7/ice.ts::freezeChangesAnythingV7": "BOARD",
    "src/engine/v7/ice.ts::canonicalFreezeTileFactsV7": "BOARD",
    "src/engine/v7/ice.ts::withFreezeAppliedV7": "BOARD",
    "src/engine/v7/ice.ts::resolveColdWakeV7": "BOARD",
    "src/engine/v7/query.ts::previewColdWakeV7": "BOARD",
    "src/engine/v7/reducer.ts::withColdWakeResultV7": "BOARD",
    "src/render/canvas/board-renderer-v7.ts::drawIceFolkFocusPreviewV7":
      "BOARD",
    "src/render/canvas/ice-folk-board-plan-v7.ts::coldWakeMoveExtrasV7":
      "BOARD",
    "src/render/ice-folk-presentation-v7.ts::freezeSummaryV7": "BOARD",
    "src/engine/v7/state-schema.ts::iceValid": "ALL",
    "src/headless/candy-telemetry-v7.ts::recordCandyV7": "BOARD",
    // The Candy UI (`pulp_wars-jdb.6`): the dock, the board plan and the
    // log read the view's units (what stands on the board); a Re-bake's
    // "city is full" reason counts slots through `allOwnedUnitsV7`.
    "src/render/candy-presentation-v7.ts::candyBoundaryNoticeV7": "BOARD",
    "src/render/candy-presentation-v7.ts::candyFieldDefenseBlockedV7": "BOARD",
    "src/render/canvas/candy-board-plan-v7.ts::candyAttackTargetExtrasV7":
      "BOARD",
    "src/render/canvas/candy-board-plan-v7.ts::candyPickTargetsV7": "BOARD",
    // The Candy redesign UI (`pulp_wars-jdb.14`): a Move's hop starts from
    // the mover's tile on the board.
    "src/render/canvas/candy-board-plan-v7.ts::moveHopV7": "BOARD",
    // The ninth unit (`pulp_wars-w49.17`, 7r55): all board readers. The
    // Normal AI's positional values read the view's units (a mound is
    // neither a helper nor a target). A Wight that dies was on the board
    // (a burrowed unit takes no damage), and its rising appends a unit to
    // the board. The per-turn marks (Cracked, struck, risen) name units on
    // the board: a Cracked unit is another seat's and cannot Tunnel before
    // the mark ends, a struck unit is an enemy of the acting Whirligig,
    // and no Wight or Whirligig burrows (only a Mole and its Hammerer do).
    "src/ai/v7-ninth-unit.ts::hostileLandUnitsV7": "BOARD",
    "src/ai/v7-ninth-unit.ts::ownLandUnitsV7": "BOARD",
    // `pulp_wars-befg`: the own and allied units next to a Whirligig's
    // tile, the own Whirligigs next to a unit's destination, and the units
    // a Whirl hits stand on the board (no Whirligig burrows).
    "src/ai/v7-ninth-unit.ts::whirlMoveValueV7": "BOARD",
    "src/ai/v7-ninth-unit.ts::ownWhirligigsV7": "BOARD",
    "src/ai/v7-ninth-unit.ts::whirlCoinsTakenV7": "BOARD",
    "src/engine/v7/ninth-unit.ts::withWightGravesV7": "BOARD",
    "src/engine/v7/ninth-unit.ts::prunedNinthUnitV7": "BOARD",
    "src/engine/v7/reducer.ts::resolveStartTurnRiseAgainV7": "BOARD",
    "src/engine/v7/state-schema.ts::ninthUnitValid": "BOARD",
    // The giants' signatures (`pulp_wars-w49.30`, RULESET_7_GIANTS.md
    // section 6). Every reader means the board: the targets of a Crush, a
    // Stomp, a trample, a Swallow, a Toss, and a Break Off (a burrowed unit
    // is underground and never hit, swallowed, thrown, or placed upon);
    // the holder of a held victim (an Abomination stands on the board; it
    // never burrows); the visibility of the new events; the previews; and
    // the state check, whose entity IDs and capacity are counted by the
    // all-units readers already classified (`validateCrossReferences`,
    // `assignedUnitCountV7`). A held victim is in neither list.
    "src/engine/v7/combat.ts::crushPreviewV7": "BOARD",
    "src/engine/v7/event-projection.ts::giantEventVisibleV7": "BOARD",
    "src/engine/v7/event-projection.ts::projectGiantEventV7": "BOARD",
    "src/engine/v7/giants.ts::applySwallowV7": "BOARD",
    "src/engine/v7/giants.ts::applyTossV7": "BOARD",
    "src/engine/v7/giants.ts::applyStompV7": "BOARD",
    "src/engine/v7/giants.ts::applyBreakOffV7": "BOARD",
    "src/engine/v7/giants.ts::resolveFixedHitsV7": "BOARD",
    "src/engine/v7/giants.ts::resolveStartTurnDigestV7": "BOARD",
    "src/engine/v7/giants.ts::prunedGiantsV7": "BOARD",
    "src/engine/v7/giants.ts::swallowedOutcomeEventsV7": "BOARD",
    "src/engine/v7/query.ts::appendPublicGiantCommandsV7": "BOARD",
    "src/engine/v7/query.ts::previewSwallowV7": "BOARD",
    "src/engine/v7/query.ts::previewTossV7": "BOARD",
    "src/engine/v7/query.ts::previewStompV7": "BOARD",
    "src/engine/v7/query.ts::previewBreakOffV7": "BOARD",
    "src/engine/v7/query.ts::previewTrampleV7": "BOARD",
    "src/engine/v7/query.ts::publicCrushPreviewV7": "BOARD",
    // The giants' signatures, Normal AI (`pulp_wars-w49.31`). Every reader
    // means the board, read from the viewer's public view: the visible
    // giants; the unit behind a crushed one, the units that block a Push,
    // the tiles a Juggernaut strikes from, and the units a Move lines up
    // for it; the units beside a Brontosaurus; the Trolls beside a Goblin;
    // the units a Cold Aura and the shards freeze; the capturer beside a
    // center a Shove empties; and the Goblins beside an own Troll. A mound
    // blocks a Push and is read from the view's `burrowed` list; a
    // burrowed unit is underground and is never crushed, stomped, thrown,
    // swallowed, or Frozen.
    "src/ai/v7-giants.ts::giantFactsV7": "BOARD",
    "src/ai/v7-giants.ts::crushOutcomeV7": "BOARD",
    "src/ai/v7-giants.ts::pushBlockedForPolicyV7": "BOARD",
    "src/ai/v7-giants.ts::crushStrikeTilesV7": "BOARD",
    "src/ai/v7-giants.ts::crushColumnV7": "BOARD",
    "src/ai/v7-giants.ts::stompCrowdV7": "BOARD",
    "src/ai/v7-giants.ts::hostileTossLandingsV7": "BOARD",
    "src/ai/v7.ts::giantAttackValueV7": "BOARD",
    "src/ai/v7.ts::giantMoveValueV7": "BOARD",
    "src/engine/v7/reducer.ts::withSwallowedOutcomesResultV7": "BOARD",
    "src/engine/v7/reducer.ts::trampleResultsV7": "BOARD",
    "src/engine/v7/reducer.ts::resolveCrushV7": "BOARD",
    "src/engine/v7/state-schema.ts::giantsValid": "BOARD",
    // The Cult's interface (`pulp_wars-mch9.17`, BOARD_TARGETING.md section
    // 3.7): the Sacrifice and Seize picking modes, their grey reasons, the
    // buttons' reasons and the notice read the units on the board (the
    // victims and holders of the engine's own rules, which never name a
    // burrowed unit).
    "src/render/canvas/cult-board-plan-v7.ts::cultPickTargetsV7": "BOARD",
    "src/render/canvas/cult-board-plan-v7.ts::addCultPickEntriesV7": "BOARD",
    "src/render/cult-presentation-v7.ts::ownNeighboursV7": "BOARD",
    "src/render/cult-presentation-v7.ts::hostileNeighboursV7": "BOARD",
    "src/render/cult-presentation-v7.ts::seizeBlockTextV7": "BOARD",
    "src/render/cult-presentation-v7.ts::seizeUnavailableTextV7": "BOARD",
    "src/render/cult-presentation-v7.ts::victimNameV7": "BOARD",
    // The Cult's Favour (`pulp_wars-mch9.4`, RULESET_7_CULTISTS.md section
    // 5). Every reader means the board: the victim of a Sacrifice or a
    // Seizure and the cultist that holds it down stand on one of the eight
    // tiles around the Summoner or the victim (a burrowed unit is
    // underground: never offered, never a holder), and the previews and the
    // dock's stand-in buttons name the same units.
    "src/engine/v7/cult.ts::applySacrificeV7": "BOARD",
    "src/engine/v7/cult.ts::applySeizeV7": "BOARD",
    "src/engine/v7/query.ts::appendPublicCultCommandsV7": "BOARD",
    "src/engine/v7/query.ts::previewSacrificeV7": "BOARD",
    "src/engine/v7/query.ts::previewSeizeV7": "BOARD",
    "src/render/cult-presentation-v7.ts::cultCommandPresentationV7": "BOARD",
    // The Cult's channel (`pulp_wars-mch9.5`, sections 6 and 8). Every
    // reader means the board: a strand's cultist, its daemon, a grip's
    // Thing, an idol's bearer, a Summoner's helper, and whoever a Boo!
    // scares all stand on the board (no cultist and no daemon burrows; a
    // watched unit that leaves the board is disrupted because it is no
    // longer in `units`), and the previews and the dock's stand-in buttons
    // name the same units.
    "src/engine/v7/cult-channel.ts::unitDisruptionCausesV7": "BOARD",
    "src/engine/v7/cult-channel.ts::cultDisruptionsV7": "BOARD",
    "src/engine/v7/cult-channel.ts::prunedChannelV7": "BOARD",
    "src/engine/v7/cult-channel.ts::resolveStartTurnChannelV7": "BOARD",
    "src/engine/v7/cult-channel.ts::applySummonV7": "BOARD",
    "src/engine/v7/cult-channel.ts::applyChannelV7": "BOARD",
    "src/engine/v7/cult-channel.ts::applyAnchorV7": "BOARD",
    "src/engine/v7/cult-channel.ts::planBooV7": "BOARD",
    "src/engine/v7/cult-channel.ts::applyBooV7": "BOARD",
    "src/engine/v7/query.ts::previewChannelV7": "BOARD",
    "src/engine/v7/query.ts::previewAnchorV7": "BOARD",
    // The Cult redesign's warden (`pulp_wars-mch9.33`): the Idol Bearer and
    // the units beside it stand on the board (no cultist burrows), and the
    // offered attacks of a unit read the bearers beside it (Awestruck); the
    // interface's channel reads the standing idols of the view.
    "src/engine/v7/query.ts::previewWardenV7": "BOARD",
    "src/engine/v7/query.ts::publicAwestruckBearersV7": "BOARD",
    // The Cult redesign's Gibbering Mass (`pulp_wars-mch9.37`): Drag reads
    // the Masses beside a unit that begins a Move (a burrowed unit begins
    // no Move, and no Mass burrows), for the harness's line (the public
    // movement rules read them from their context's units by position).
    "src/engine/v7/query.ts::publicDraggingMassV7": "BOARD",
    // Themed naval branches, the Deep Ones (`pulp_wars-5ti.22`): the
    // Kraken's Drag reads the ships beside a unit afloat (no ship burrows),
    // and an Offering's preview the attacker and the defender of a public
    // combat preview, both on the board.
    "src/engine/v7/query.ts::publicDraggingKrakenV7": "BOARD",
    "src/engine/v7/query.ts::publicDraggingKrakensV7": "BOARD",
    "src/engine/v7/query.ts::previewDeepOfferingsV7": "BOARD",
    "src/render/cult-channel-presentation-v7.ts::unitDraggedAfloatV7": "BOARD",
    "src/engine/v7/query.ts::appendOfferedUnitCommandsV7": "BOARD",
    "src/render/cult-channel-presentation-v7.ts::channelOfV7": "BOARD",
    "src/engine/v7/query.ts::previewBooV7": "BOARD",
    "src/engine/v7/reducer.ts::resolveStartTurnChannelStepV7": "BOARD",
    "src/engine/v7/state-schema.ts::cultValid": "BOARD",
    "src/render/cult-channel-presentation-v7.ts::cultChannelCommandPresentationV7":
      "BOARD",
    // The channel's interface (`pulp_wars-mch9.18`): strands, grips, idols
    // and daemons are of units on the board (a strand's cultist is in land
    // form; a burrowed unit holds none), read from the public view.
    "src/render/canvas/cult-channel-board-plan-v7.ts::cultUnitMarkersV7":
      "BOARD",
    "src/render/canvas/cult-channel-board-plan-v7.ts::addCultChannelEntriesV7":
      "BOARD",
    "src/render/canvas/cult-channel-board-plan-v7.ts::addCultChannelPreviewsV7":
      "BOARD",
    "src/render/canvas/cult-channel-board-plan-v7.ts::cultChannelPickTargetsV7":
      "BOARD",
    "src/render/canvas/cult-channel-board-plan-v7.ts::addCultChannelPickEntriesV7":
      "BOARD",
    // The warden on the board (the Cult redesign, `pulp_wars-mch9.43`): the
    // units an Awestruck attacker may not take are pieces on the board in
    // its reach, as the engine's own Awestruck rule reads them (a burrowed
    // unit is neither bound nor attacked).
    "src/render/canvas/cult-channel-board-plan-v7.ts::addAwestruckReasonEntriesV7":
      "BOARD",
    "src/render/cult-channel-presentation-v7.ts::wardenTileLinesV7": "BOARD",
    "src/render/cult-channel-presentation-v7.ts::daemonsShortV7": "BOARD",
    "src/render/cult-channel-presentation-v7.ts::cultChannelUnavailableTextV7":
      "BOARD",
    // The Cult redesign's U-R3 (`pulp_wars-mch9.44`): the helper a summon
    // of the chooser needs, and the hostile Mass that drags a visible unit
    // (the engine's own Drag rule on the visible units).
    "src/render/cult-channel-presentation-v7.ts::summonKindUnavailableTextV7":
      "BOARD",
    "src/render/cult-channel-presentation-v7.ts::unitDraggedV7": "BOARD",
    "src/render/cult-channel-presentation-v7.ts::cultChannelNoticePartsV7":
      "BOARD",
    // The Cult redesign's Favour display (`pulp_wars-mch9.42`): the
    // Heralds whose Hunger is due and the Summoners that paid the trickle
    // are daemons and channellers on the board, read from the public view
    // as the engine's own check reads them (a burrowed unit channels and
    // hungers for nothing).
    "src/render/cult-channel-presentation-v7.ts::heraldsHungryV7": "BOARD",
    "src/render/cult-presentation-v7.ts::viewerHungerDueV7": "BOARD",
    "src/render/feedback-plan-v7.ts::tricklePayersV7": "BOARD",
    // Rituals, hexes and tricks in the interface (`pulp_wars-mch9.19`): a
    // chanter, a frog, a Tentacle and the unit it holds
    // are units on the board (a ritual's participant is in land form; a
    // burrowed unit is hexed, swapped and slapped by nothing), read from
    // the public view.
    "src/render/canvas/cult-ritual-board-plan-v7.ts::cultTrickUnitMarkersV7":
      "BOARD",
    "src/render/canvas/cult-ritual-board-plan-v7.ts::addCultTrickEntriesV7":
      "BOARD",
    "src/render/canvas/cult-ritual-board-plan-v7.ts::cultTrickPickTargetsV7":
      "BOARD",
    "src/render/canvas/cult-ritual-board-plan-v7.ts::addCultTrickPickEntriesV7":
      "BOARD",
    "src/render/cult-ritual-presentation-v7.ts::cultTrickUnavailableTextV7":
      "BOARD",
    "src/render/cult-ritual-presentation-v7.ts::unitLabel": "BOARD",
    "src/render/cult-ritual-presentation-v7.ts::cultTrickNoticePartsV7":
      "BOARD",
    "src/render/cult-ritual-presentation-v7.ts::cultTrickTileLinesV7": "BOARD",
    // The Cult's Unbound (`pulp_wars-mch9.6`, sections 6.4 and 6.5). Every
    // reader means the board: an Unbound daemon is a neutral unit on the
    // board, a rampage goes for the units on it (a burrowed unit is never a
    // target: it is underground), a binding counts the strands of cultists
    // on it, and the previews and the dock's lines name the same units.
    "src/engine/v7/cult-channel.ts::withEliminatedSeatDaemonsUnboundV7":
      "BOARD",
    "src/engine/v7/cult-channel.ts::withBindingV7": "BOARD",
    "src/engine/v7/cult-unbound.ts::withDaemonUnboundV7": "BOARD",
    "src/engine/v7/cult-unbound.ts::withDaemonBoundV7": "BOARD",
    "src/engine/v7/query.ts::publicDaemonStrandsV7": "BOARD",
    "src/engine/v7/query.ts::previewRampageV7": "BOARD",
    "src/engine/v7/reducer.ts::resolveRampageV7": "BOARD",
    // The Cult's rituals and the Herald (`pulp_wars-mch9.7`, sections 7,
    // 4.2, and 8.6). Every reader means the board: a ritual's leader and
    // chanters are land-form cultists on it (a participant that leaves it
    // is disrupted because it is no longer in `units`), a star hits what
    // stands in its area ("a burrowed unit is not on the board": section
    // 7.4), the unit on the Great Summoning's mark stands on it (a mound
    // there blocks the mark as an obstacle), the Herald arrives on the
    // board, and the previews name the same units.
    "src/engine/v7/cult-rituals.ts::prunedRitualsV7": "BOARD",
    "src/engine/v7/cult-rituals.ts::applyBeginRitualV7": "BOARD",
    // The Cult redesign (`pulp_wars-mch9.34`): a joiner and the Stargazer
    // it joins stand beside each other on the board.
    "src/engine/v7/cult-rituals.ts::applyJoinChantV7": "BOARD",
    "src/engine/v7/cult-rituals.ts::withChantsLeftV7": "BOARD",
    "src/engine/v7/cult-rituals.ts::applyProclaimV7": "BOARD",
    "src/engine/v7/cult-rituals.ts::completeStarfallV7": "BOARD",
    "src/engine/v7/cult-rituals.ts::completeGreatSummoningV7": "BOARD",
    // The Cult buff (`pulp_wars-k1li`): the completion loop moved out of
    // the Start Turn so a Star-fall can land at End Turn.
    "src/engine/v7/cult-rituals.ts::completeRitualsV7": "BOARD",
    "src/engine/v7/query.ts::publicStarfallForecastV7": "BOARD",
    "src/engine/v7/query.ts::publicSummoningForecastV7": "BOARD",
    "src/engine/v7/query.ts::previewBeginRitualV7": "BOARD",
    "src/engine/v7/query.ts::previewProclaimV7": "BOARD",
    // The Cult's hexes and tricks (`pulp_wars-mch9.8`, sections 9.1 to 9.3
    // and 8.2). Every reader means the board: a hex, a swap, a taunt, and a
    // slap take units that stand on it (a burrowed unit is under it and a
    // swallowed one inside its holder, so neither is a target, and a frog,
    // a cooldown, a taunt, or a grab whose unit leaves `units` is pruned);
    // a Tentacle is a unit on the board from its rise to its sinking; and
    // the previews name the same units.
    "src/engine/v7/cult-hexes.ts::grabbingTentacleAtV7": "BOARD",
    "src/engine/v7/cult-hexes.ts::trickRefusalV7": "BOARD",
    "src/engine/v7/cult-tricks.ts::withFrogsTurnEndedV7": "BOARD",
    "src/engine/v7/cult-tricks.ts::tricksStartTurnStepV7": "BOARD",
    "src/engine/v7/cult-tricks.ts::prunedTricksV7": "BOARD",
    "src/engine/v7/cult-tricks.ts::visibleTarget": "BOARD",
    "src/engine/v7/cult-tricks.ts::applySwitcherooV7": "BOARD",
    "src/engine/v7/cult-tricks.ts::withTentacleRisenV7": "BOARD",
    "src/engine/v7/cult-tricks.ts::withGrabAfterSlapV7": "BOARD",
    "src/engine/v7/cult-tricks.ts::applyTentacleV7": "BOARD",
    "src/engine/v7/cult-tricks.ts::resolveTentacleCountdownV7": "BOARD",
    "src/engine/v7/query.ts::previewSwitcherooV7": "BOARD",
    "src/engine/v7/query.ts::previewTentacleV7": "BOARD",
    "src/engine/v7/reducer.ts::resolveTentacleSlapV7": "BOARD",
    "src/engine/v7/state-schema.ts::tricksValid": "BOARD",
    "src/render/curiosity-presentation-v7.ts::daemonInfoLinesV7": "BOARD",
    // Mission objectives (`pulp_wars-v642.1`). The definition's authored
    // unit lists (seats and reinforcement waves) and the units of a freshly
    // built mission stand on the board: nothing starts burrowed. An escort
    // arrives, and its distance is counted, only while it stands on the
    // board. Whether a named unit lives counts a burrowed one as alive.
    "src/engine/v7/missions/build.ts::validateMissionGoalsV7": "BOARD",
    "src/engine/v7/missions/objectives.ts::missionTaggedUnitsV7": "BOARD",
    "src/engine/v7/missions/objectives.ts::objectiveWon": "BOARD",
    "src/engine/v7/missions/objectives.ts::missionStatusV7": "BOARD",
    // A reinforcement arrives on a tile no unit stands on (a mound is a
    // site, which the arrival refuses as well).
    "src/engine/v7/reducer.ts::resolveMissionReinforcementsV7": "BOARD",
    "src/engine/v7/reducer.ts::missionArrivalTileV7": "BOARD",
    // `pulp_wars-hmyk.35`: appends the wave's new unit to the board's units.
    "src/engine/v7/reducer.ts::withReinforcementUnitV7": "BOARD",
    // The objective's text and marks: the objective's own unit tags, the
    // named units of the public status, and the view's units for the tile a
    // mark stands over (a burrowed unit is not drawn, so it gets no mark).
    "src/render/mission-presentation-v7.ts::fallbackObjectiveV7": "BOARD",
    "src/render/mission-presentation-v7.ts::missionTrackerV7": "BOARD",
    "src/render/mission-presentation-v7.ts::missionMarkersV7": "BOARD",
    "src/render/mission-presentation-v7.ts::missionOutcomeLineV7": "BOARD",
    // The reinforcement heads-up (`pulp_wars-hmyk.18`): the written tiles
    // of a mission's wave, which has not arrived; no unit of the board.
    "src/render/reinforcement-presentation-v7.ts::waveHeadsUpBannersV7":
      "BOARD",
    // `pulp_wars-awg0` (7r153): a summoned Gibbering Mass's Doorstep, by the
    // own Idol Bearers beside its tile (a burrowed unit raises no idol).
    "src/engine/v7/query.ts::previewSummonV7": "BOARD",
  };

/**
 * Files outside Ruleset 7 whose unit-list reads are not classified. The
 * Ruleset 5 and 6 code this listed is retired (pulp_wars-lky5); every source
 * file is Ruleset 7 now, so the list is empty.
 */
export const LEGACY_UNIT_READER_FILES_V7: readonly string[] = [];
