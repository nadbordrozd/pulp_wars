import { unitsWithTendedFlagV7 } from "../fixtures/v7-tended-flag";
import { describe, expect, it } from "vitest";
import {
  MISSION_REGISTRY_V7,
  MissionBuildErrorV7,
  ORIGINAL_BASELINE_V5_TREE,
  FACTION_IDS_V7,
  RULESET_7_ID,
  appendReplayCommandV7,
  applyCommandV7,
  buildMissionStateV7,
  canonicalHash,
  canonicalJson,
  createInitialMapStateV7,
  createPlayableGameV7,
  createReplayV7,
  effectiveRoleRuleV7,
  factionTreeV7,
  forbiddenTechnologiesV7,
  generateInitialMapV7,
  generateInitialMapWithVillageCountV7,
  missionDefinitionV7,
  missionMatchSetupV7,
  missionSeatFactionsV7,
  parseGameStateV7,
  parseMatchSetupV7,
  parseReplayFileV7,
  queryPlayerCommandsV7,
  queryTechnologyTreeV7,
  randomState,
  runReplayV7,
  unitSightRadiusAtV7,
  validateMatchSetupV7,
  validateMissionDefinitionV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type MatchSetupV7,
  type MissionDefinitionV7,
} from "../../src/engine/index";
import {
  REMOVED_MISSION_DIAGNOSTIC_V7,
  STALE_MISSION_DIAGNOSTIC_V7,
  createSaveEnvelopeV7,
  parseSaveV7,
} from "../../src/persistence/v7";
import { expectInitialScoreLedgerV7 } from "../fixtures/v7-score-ledger";
import { browserSetupV7 } from "../fixtures/v7-builders";
import { NAVAL, testGrounds, groundsSetup } from "./ruleset-v7-missions.shared";

// Mission setups (`pulp_wars-68k.2`, docs/product/CAMPAIGN.md sections 2 and
// 7.2): the registry, the authored-map builder, the MISSION setup and
// UNKNOWN_MISSION, forbidden technologies (Dry Land unchanged), the pinned
// initial-state hash per mission revision, saves, replays, the stale-mission
// diagnostic, and the headless `--mission` flag.

/**
 * The pinned initial state of every registered mission revision and faction
 * choice. The hash leaves out the ruleset ID (an identity bump alone does
 * not change a mission), so a failure here means the built state changed:
 * a mission edit must bump that mission's `revision` and add its new pin
 * (old saves of the mission are then refused as stale); a rule or builder
 * change that alters a mission's state re-pins it (its identity bump
 * already invalidates saves).
 *
 * Exploration after placement (`pulp_wars-hmyk.17`) changed the builder
 * without an identity bump, so every mission whose seats gained explored
 * tiles took a revision (the old saves are refused as stale, not as a
 * failed replay) and was re-pinned in both tables.
 */
const PINNED_MISSION_HASHES: Readonly<Record<string, string>> = {
  // Re-pinned by map curiosities (`pulp_wars-737.2`): the setup's
  // `curiosities: false` and the empty `curiosities` list.
  "TEST_GROUNDS@1:ORIGINAL":
    "cdd43baf94ec2b7c8961a1b0732a381b281e6ea080ac79f91942c0eaf6b634aa",
  "TEST_GROUNDS@1:GOBLIN":
    "ed51a42b3e6e2a758ff872658f2184685002d92cbe761958ee4a1914dd91c9bc",
  // The AI-directive fixtures (`pulp_wars-68k.3`).
  "TEST_RUSH@2:ORIGINAL":
    "57c12283a924c25dcbdc9f00e256303b47a1712e31601df8a11787c644f0f2be",
  "TEST_HOLD@2:ORIGINAL":
    "5d4dfd698a664b552fa693d233df7011d403d6c76f44761a49dcef8167c03fa0",
  "TEST_GUARD@1:ORIGINAL":
    "75569e71228d50c8bdf4977e655316676c8f0b626a657b8c6c00bf5cefc31a50",
  // The ASSAULT fixture (`pulp_wars-v642.5`).
  "TEST_ASSAULT@2:ORIGINAL":
    "9f6ff69100ec1b2bdddfce1bca09378cef8b6e4ef776c0f01138e57868574449",
  // A GUARD whose others assault (`pulp_wars-v642.10`).
  "TEST_GUARD_RAID@1:ORIGINAL":
    "e76f3f18fa2fc91c1af603b1effe78f374d1240cc3bca9ba1dd16c8d59f9b65e",
  // The Humans campaign, "The Marshal's Law" (`pulp_wars-hmyk.4`).
  "HUMAN_1@3:ORIGINAL":
    "0c888b2127b691da195b1193bd7c250eaf022f15d9c7fa7ac0cea7f7c5edf140",
  "HUMAN_2@4:ORIGINAL":
    "9d956accff01f73a82f644a9b8bea94e4052b21af99632689901037a3316dc09",
  "HUMAN_3@3:ORIGINAL":
    "030ad52e5d14807f379a04bb5fe7c9579908d4a7c1033aeb8fe1b8a9b8b1c649",
  "HUMAN_4@4:ORIGINAL":
    "0d7dd1400840d74684dc9a7514a7adc6cf8dda19086d5be4e3274d9429202b2a",
  // Mission curiosities (`pulp_wars-hmyk.14`): revision 2 of each, the Sea
  // Serpent in H5 and the Tesla Tower in H6, and the hidden fixture.
  "TEST_CURIOSITIES@1:ORIGINAL":
    "9b6a41cf850a6551d45396582fe72045f56ce02f4c4b970b247e9afb71dac4d4",
  "TEST_CURIOSITIES@1:GOBLIN":
    "ed95462583b0f54b4a3ffd614617928995af2452bb4dc78049fc6bacf57d3a04",
  // Revision 6 (`pulp_wars-ez0i`): rebalanced for the Attack-4 Battleship.
  "HUMAN_5@6:ORIGINAL":
    "3cd64a66a39b0b399b87e853030d0fca5da09640541b36c2be59ca04895495c3",
  "HUMAN_6@5:ORIGINAL":
    "e86b7c56a70b01e61deb39f9d7b23bd8d54c1d2e093bff0d7b0d079dc81d1ef7",
  // The Undead campaign, "The Long Sleep" (`pulp_wars-hmyk.5`).
  "UNDEAD_1@4:UNDEAD":
    "8d4f1048014013c59a3e36d653e067a2082a48a59ddf1b27234b0bf4fb45fc8a",
  "UNDEAD_2@4:UNDEAD":
    "6120d1a1767b02bfb33a16a6e609426c4f2f348eed77d083fa4dbdc6cdb98e20",
  "UNDEAD_3@4:UNDEAD":
    "0f4d2cbbfbe5646900507ffc930a621c13774f4ae228eda8f8ff20fab3536c82",
  // Its Dwarf Gyrocopters have 10 HP (was 4f2b959f095df887…:
  // pulp_wars-o2g8); the board is unchanged.
  "UNDEAD_4@4:UNDEAD":
    "60e3a6e9bc762b272c94203cd277f4b80c3808404d423136b9bf69b2bb423e53",
  // Revision 5 (`pulp_wars-37uu`): Mallory must die by round 19 (was 16).
  // The objective is not in the initial state, so only the revision moves
  // the hash (revision 4 with round 19 still hashes as the old pin).
  "UNDEAD_5@5:UNDEAD":
    "877ee63624bd3524de5967fc6a154ab00b3f60233f26fad5eef7ed2159bcef6a",
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was b47c5f077890f2ab…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was 772d4440aa11fb4f…).
  "UNDEAD_6@4:UNDEAD":
    "802dfffb1776f715db83ffadd42c036c7de23d4eb050f43152a571eb61f2ddf8",
  // The Dinosaur campaign, "The Egg Thief" (`pulp_wars-hmyk.6`).
  "DINOSAUR_1@4:DINOSAUR":
    "f81e7f75739e33618c6c39b32f6182f4ef90d8ff24b47db9035991cc5e8cb41c",
  "DINOSAUR_2@4:DINOSAUR":
    "3f54617a9fabe65296dd75207e282f11068a14760c156b4aea406d803f327f25",
  // Revision 5 (`pulp_wars-as6z`): villages 3 from every city and village.
  // Revision 6 (`pulp_wars-ez0i`): rebalanced for the Attack-4 Battleship.
  "DINOSAUR_3@6:DINOSAUR":
    "ddf7d542d956402e18f23797cb9b88e7d9664e279870182e98953be66ccc35be",
  "DINOSAUR_4@4:DINOSAUR":
    "aec5480668d70f110a75d296908e6713e0af122b15a776937c6f350a91b8ff93",
  "DINOSAUR_5@4:DINOSAUR":
    "56240b3d048a03b62feddd760582f74742b1222842c787b433ef3db515b4832c",
  "DINOSAUR_6@4:DINOSAUR":
    "b408c93586ae94661df67b77a36de55f06c2167a515745c826f85081c10b1432",
  // The Martian campaign, "Signal from Home" (`pulp_wars-hmyk.7`).
  "MARTIAN_1@4:MARTIAN":
    "1ac24a225cfeb77cfcefc6ea1283763c6bf811b8bec477af08bd202a67be645f",
  "MARTIAN_2@3:MARTIAN":
    "7008cf5a435925e4551c597b0cbcd1c9d2ffcbf1056fa897b772b9a59dee78f3",
  "MARTIAN_3@4:MARTIAN":
    "f4e2e7815e1c6a9eb17f3f4d8cee91ee5aae5f16a50b6a057d48a07540b45c3a",
  "MARTIAN_4@3:MARTIAN":
    "c9c079ab825d9d43982c0e0c08eb41fe48de994ce3dff22fcef808591f2d4720",
  "MARTIAN_5@6:MARTIAN":
    "0e8c94226abd21399d37ca87f6fed2297db4162148e3a65d894557fcac4fcfe7",
  "MARTIAN_6@3:MARTIAN":
    "9ea4696ee3dd4d24a128813c7f8c8ab0410ccdc0e6970718d15c7a9fc4c68d06",
  // The Goblin campaign, "The Big Score" (`pulp_wars-hmyk.8`).
  "GOBLIN_1@4:GOBLIN":
    "e2b72ffffed4d1136f3f723c7640a37287d5a520e9aaeda9bf2fb09ffd42dd14",
  "GOBLIN_2@4:GOBLIN":
    "3700a2e3e7f92d5cf0446b14eb446f3a105d421c15141321a55d86f3f8fbeb2b",
  "GOBLIN_3@4:GOBLIN":
    "740a88c4f192f3779cf7bd5d5c09a1891b06b092b2ddf1addf81a48a92636ac0",
  // Revision 6 (`pulp_wars-i9o2`): Ankylosaurs on the tribes' centres,
  // Nesting and 10 Coins, the storm from round 3; the port 10 Coins.
  // Revisions 7 to 9 (`pulp_wars-e912`): the Raptor revision 6 added at
  // Tarpit is gone, the tribes have 5 Coins and Nesting forbidden, the port 6.
  // Revisions 10 and 11 (`pulp_wars-wgyc`): the port has 10 Coins, then 8.
  "GOBLIN_4@11:GOBLIN":
    "a991c0e7e59137bf13498ba641cfa6428c6a2d39faa87e5248ede3fdd8fa1e7e",
  // Revision 6 (`pulp_wars-mv96`): the beachheads and Gull Islet.
  // Revision 7 (`pulp_wars-i9o2`): no starting Brain, the Field holds two
  // rounds, a second Brute and 8 Coins for the crew.
  "GOBLIN_5@7:GOBLIN":
    "dcf6a4e9336a8d1b337ab4f33edc8a520813e6ede354a346250764b041bc295f",
  "GOBLIN_6@4:GOBLIN":
    "b0cedc1ddaad37c163c4b563562d2b53e61b77cdcd2dca6d19094ccd6a0cff78",
  // The Dwarf campaign, "The Bottomless" (`pulp_wars-hmyk.9`).
  "DWARF_1@3:DWARF":
    "0c6f85d419e1bdcdb6672538c693204965e3b47d2ea48cc1f18d1691f1e2ecdb",
  "DWARF_2@3:DWARF":
    "18c417f1f293c0f732c9444f951d468b181332e71929ef8c3d0f3be0037a9201",
  "DWARF_3@4:DWARF":
    "022474ef4c82cb84aeebec159730207ac4652dcda5a63c0f9987ff44fccdc2aa",
  // Its Gyrocopters have 10 HP (was fa1f5e0ba76da68c…: pulp_wars-o2g8);
  // the board is unchanged.
  "DWARF_4@4:DWARF":
    "ed9877f6ec091a4df6fb536735f66fddbd6893414c8c6a9d945d4f9cc8f0de2c",
  // Revision 5 (`pulp_wars-as6z`): villages 3 from every city and village.
  // Revision 6 (`pulp_wars-ez0i`): rebalanced for the Attack-4 Battleship.
  "DWARF_5@6:DWARF":
    "30bbcc4015e1e72608b54acd8a8cbc4c2fe2b250e920a13ed9585214fc981054",
  "DWARF_6@4:DWARF":
    "9b1efeba799f82c12413f56e955bb9f2a47c1d2176a670b44f23224b3b0974d5",
  // The Candy campaign, "Sweet Dreams" (`pulp_wars-hmyk.11`).
  "CANDY_1@3:CANDY":
    "df5fed4f95541067d0d2d778358ab374437899f9c1c21d0e6adf65367289de92",
  "CANDY_2@4:CANDY":
    "849c072a83e6df93983cb24f78f849ab4e3230c00eb414dc1b18610c36bd1905",
  // Revision 5 (`pulp_wars-as6z`): villages 3 from every city and village.
  // Revision 6 (`pulp_wars-ez0i`): rebalanced for the Attack-4 Battleship.
  "CANDY_3@6:CANDY":
    "11f2d0661517c8f795ac26acdfafe629c1a0e1d6975ba142f3d5efdf8d895458",
  "CANDY_4@3:CANDY":
    "3a87bc188b05c54b7fb8b51332594cc61cda65604d44b7ad6d7c3c3870e45d21",
  "CANDY_5@3:CANDY":
    "8496222420268de82868b6a3f857a9016d29999c49c7c32073588976a24ef801",
  "CANDY_6@4:CANDY":
    "366f689e05c1a3c88b9cea687385115c8efc0faeca32d16e1ec421f7cae784c8",
  // The Ice Folk campaign, "The Long Winter" (`pulp_wars-hmyk.10`).
  // Revision 5 (`pulp_wars-s55m.5`): the gang is seven.
  "ICE_FOLK_1@5:ICE_FOLK":
    "edbd702109c873b93983a1b5929dc5cc7938dfe9ff9bd8144e6e815d3debb008",
  // Revision 5 (`pulp_wars-s55m.9`): the Frost Giant wakes in round 12.
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was 7fe2ee3d0c4e7077…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was 5624ceddda4cf802…).
  "ICE_FOLK_2@5:ICE_FOLK":
    "ef2ec27f0e81d21286d85d69f7869c9f2e0de7d18e93e07835525f45f3daf725",
  // Revision 5 (`pulp_wars-s55m.5`): one Steam Launch.
  // The starting border freeze (`pulp_wars-s55m.6`, 7r126): the Ice Folk
  // seat starts with Rime, so one tile of its border water is ice.
  // Revision 6 (`pulp_wars-s55m.7`): the second Steam Launch is back.
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was 695397ca57dc51b8…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was 064a10525acbc82c…).
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): its ice entry has
  // no `cracked` key (was 0b9136c000bcc64d…; the old hash comes back with
  // `cracked: false` put back on the entry).
  // Revision 7 (`pulp_wars-lf1r`, 7r142): Naval Engineering is no longer
  // known (was 939017a18ffcf7eb… at revision 6).
  "ICE_FOLK_3@7:ICE_FOLK":
    "2d2d551fff410cd19047c7d4990d4f2ae0a881860608429a2c73f978eedad86a",
  // Revision 5 (`pulp_wars-vdgh`): the expansion war on a new board
  // (Lakes 14, two seats, seed 12), a level 1 Whitewater with a Yeti and
  // Rime and no technology, and a head-started Crown (was 6fe0366606b2d208…
  // at revision 4, the hold-out).
  "ICE_FOLK_4@5:ICE_FOLK":
    "38d6705640fe7bd69c1c6fadbc107037a4b9697c13a3418cc4f5e9377c72115d",
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was b7d24543b2fdd782…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was 01c79ce830eab67e…).
  "ICE_FOLK_5@4:ICE_FOLK":
    "d2f8284134d161b4b447aeaafe1034943e1c27a3d61eaf711b187f548943cbea",
  // Revision 5 (`pulp_wars-s55m.7`): the Lodge has Favour 5 and holds
  // with six.
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was 5fb2825e0b469d3f…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was 06b2157121f3e1dd…).
  "ICE_FOLK_6@5:ICE_FOLK":
    "d9c29e21f0840cfc5048fadc2b071251552221f2ca7f1b56b98c7af27a33682b",
  // The Cult campaign, "The Long Night" (`pulp_wars-hmyk.12`); CULT_1 r5 and
  // CULT_2 r4 recalibrated after the Cult buff (`pulp_wars-55cx`).
  "CULT_1@5:CULT":
    "aedb5d2c4042f0fe5fafb7667536d3200cd8ce5587b0afb2ab636eb264b7c79f",
  "CULT_2@4:CULT":
    "2ada0d9e9fca32af91d4cae201617acc043562248efcdbab4f7505e7c4d4977f",
  "CULT_3@4:CULT":
    "6867c5e474f3af90d37d54e7166bcdd3728512072e4014960c6825bf81ee0e0d",
  // CULT_4 r4 (`pulp_wars-44fn`): the villages on the goblins' road are
  // gone and the Deep Gate has no Metallurgy (was 6d1e600c97de82e5…).
  "CULT_4@4:CULT":
    "517701105e8699486bd86261d9435608be0aedb773c1e77330c9fac5032c1f8f",
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was 357a7f34194eefbc…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was d236817511c2123c…).
  // CULT_5 r5 (`pulp_wars-44fn`): a stronger guard on the slope, a
  // round-4 wave and a second Gumball Gunner (was fcd631058ad9c074…).
  "CULT_5@5:CULT":
    "aef9d36ee45f4abf1b5bdb4942b8608333a514c82ca19624ee7e84ac9c90daa1",
  "CULT_6@3:CULT":
    "590aceb5bf3689a138078614af3f206dca8b4094f3cc8c349be6e51dbc2e604e",
  // The siege fixture of the Normal AI (`pulp_wars-68k.6`).
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 2.
  "TEST_NECK@2:ORIGINAL":
    "df0cdf7c6c70ded79dc9b66eb620466e8be7a26d43450971d0a409e3432de2a9",
  // The Human tuning labs (`pulp_wars-w49.3`, tuning 4).
  "LAB_SIEGE@2:ORIGINAL":
    "f87fce47729afdb041d516f90c70dc3d36a20ca4ae34d0a808fb49e2f11e666f",
  // Tuning 5 (`pulp_wars-w49.4`): revision 2 of both, with Swordsmen.
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 3.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 4.
  "LAB_BACKLINE@5:ORIGINAL":
    "de892b957336eea02d8f70d1371204736f405caa9dbbce4e053a626c1234804e",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 3.
  "LAB_LATE@3:ORIGINAL":
    "4958183f0bda43d018200e40a4a83d21f1e1dfbc8d958f4c672e29a5d10f5d3f",
  // Tuning 6 (`pulp_wars-w49.6`): numbers against a prepared line, one
  // fixture per attacking faction (the player is Human in each).
  // Tuning 7 (`pulp_wars-w49.10`): revision 2 of the three. The capital
  // stands two tiles behind the line and holds a Land Grant, so the two
  // Field Defenses of the line are in its territory and count.
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 3.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 4.
  "LAB_BREAKTHROUGH@4:ORIGINAL":
    "322711b7e290ee377c35703b67517ad8fe394d3e8e23f4535f9e7b3a39e3c61b",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 3.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 4.
  "LAB_BREAKTHROUGH_GOBLIN@4:ORIGINAL":
    "cb4655d4334cbb87d2e52015870aa0fe5c9c133324b449158af0dba84acb2336",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 3.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 4.
  // The Vampire and Banshee rework: its Vampires have 13 HP (was
  // ca37f19f26f491a4…: pulp_wars-ty6i).
  "LAB_BREAKTHROUGH_UNDEAD@4:ORIGINAL":
    "8bb2d7954234e6ffb0cb5bf4e07ca8fbec03cdecde89ff5dbd2a95347f7f0d99",
  // The Goblin pass (`pulp_wars-w49.12`): the Goblins for the hand player.
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 2.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 3.
  "LAB_GOBLIN_MID@3:GOBLIN":
    "4e947229121bbd4710bde19d337b5633c1feffe60ecc59e722961123ac9b03e3",
  // The Undead pass (`pulp_wars-w49.13`): the Undead for the hand player.
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 2.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 3.
  // The Vampire and Banshee rework: its Vampires have 13 HP (was
  // 098b26f0cb6f516b…: pulp_wars-ty6i).
  "LAB_UNDEAD_MID@3:UNDEAD":
    "0cc3269f4c231bad3cdbe381d050a4892335074683edfd7fad9c71a81208f364",
  // The Martian pass (`pulp_wars-w49.14`): the Martians for the hand player.
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 2.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 3.
  "LAB_MARTIAN_MID@3:MARTIAN":
    "97e80cdd0c514cb2519509b921568f6d2ffe263759d5706f1158a775648a4502",
  // The Dinosaur pass (`pulp_wars-w49.15`): the Dinosaurs for the hand
  // player.
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 2.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 3.
  "LAB_DINOSAUR_MID@3:DINOSAUR":
    "2c1c6e42c2f3b305e7b5c97077c74a8cdb57227bd7ba36df9018be4e026eb3a3",
  // Step two of the Ice Folk pass (`pulp_wars-w49.27`): the Ice Folk
  // roster in the same middle game, the hand player as the Ice Folk.
  // Ice Folk Freeze (`pulp_wars-w49.37`): revision 2.
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was b82c78fa2a4a0ac1…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was 5fa83e225efd0c2c…).
  // The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): its Frost Wyrm has
  // 16 HP (was 65460987794854f7…; with 14 HP the hash is unchanged).
  "LAB_ICE_FOLK_MID@2:ICE_FOLK":
    "d7fd19d8ffcb0c4ea683aec44a5bd0376808087f331c5205e70f13c0c7db6598",
  // Step two of the Dwarf pass (`pulp_wars-w49.28`): the Dwarf roster in
  // the same middle game, the hand player as the Dwarves. Its Whirligig has
  // 18 HP (was 4b894f5fc0011e42…: pulp_wars-befg), and its Gyrocopter 10
  // (was a5a307ab7eda5f60…: pulp_wars-o2g8).
  "LAB_DWARF_MID@1:DWARF":
    "b652020546a81365cb226a8fb31a78d843131c09e57d3d05127fac67747ece34",
  // The Cult's tricks (`pulp_wars-mch9.8`): the Cult roster in the same
  // middle game, the hand player as the Cultists (its 12 Favour is in the
  // `cult` record, which the pins leave out and `expectedMissionCult`
  // checks). The Cult redesign's roster (`pulp_wars-mch9.31`): revision 2
  // (the Caller and the two Chosen are a Hexer, an Idol Bearer, and an
  // Initiate).
  "LAB_CULT_MID@2:CULT":
    "5314ea5794f60ad88ed98e7fbd59abc8cc9f173fcc902de0a4ecb6b53ff7f7a8",
  // The tutorial board (`pulp_wars-0yxy`): Humans against one Goblin seat;
  // revision 3 (`pulp_wars-2yc.115`): the eight-turn tutorial; revision 4
  // (`pulp_wars-2yc.119`): the bare mountain beside the Goblin's tile.
  "TUTORIAL_1@4:ORIGINAL":
    "07fe09e3dd34fcb9b6147f662931557e702344d05044a576f7677f343f97a56d",
  // The objective fixtures (`pulp_wars-v642.1`): escort, survive, capture
  // with a deadline and an ally, and kill.
  "TEST_ESCORT@1:ORIGINAL":
    "0d59aa296b814e5e73a4e227bb7fb12170e055490a26ac51f9dc90ffe2dadad0",
  "TEST_SURVIVE@1:ORIGINAL":
    "a182fcdd2eeea0afa0bfc11a87aaf944b85159a255aa94cec7607d33c0b108e6",
  "TEST_CAPTURE@1:ORIGINAL":
    "c1a9c6e665e9e14c05ac8a5491ccf63ed521856a59244947320947660caa2553",
  "TEST_KILL@2:ORIGINAL":
    "0a7408f6725aae0e87010f16faa64a9b084b9c0a860b9e337d9f5e365925619c",
  // The reinforcement banner's fixture (`pulp_wars-hmyk.18`, E4).
  "TEST_WAVES@1:ORIGINAL":
    "57e5351a171907d3e5a52ded24a53961d6f3cc7b1d3cb936f60e0567be37dcab",
};

/**
 * The map revision the pins were taken at. The village density
 * (`pulp_wars-ykw.2`) renamed the generator a setup names to
 * `REGIONAL_BIOMES_NAVAL_V3`; a mission board is authored, not generated,
 * so like the ruleset ID the name alone changes no mission and the pins
 * keep hashing the name they were taken with.
 */
const PINNED_MAP_GENERATION_REVISION = "REGIONAL_BIOMES_NAVAL_V2";

/**
 * The `cult` record of a mission's initial state: empty, but for the Favour
 * a Cult seat's definition starts with (`pulp_wars-mch9.8`: `LAB_CULT_MID`).
 * The pins leave the record out, so it is checked against the definition.
 */
function expectedMissionCult(state: GameStateV7): GameStateV7["cult"] {
  const definition =
    state.setup.mission === undefined
      ? null
      : missionDefinitionV7(state.setup.mission);
  return {
    favour: (definition?.seats ?? []).flatMap((seat, index) => {
      const player = state.players[index];
      return seat.favour === undefined || player === undefined
        ? []
        : [{ playerId: player.id, favour: seat.favour }];
    }),
    strands: [],
    grips: [],
    rituals: [],
    cowed: [],
    frogs: [],
    hexCooldowns: [],
    tentacles: [],
  };
}

function missionStateHash(state: GameStateV7): string {
  // The Giant Spider (`pulp_wars-737.3`) added the `monsters` list, always
  // empty on a mission board, so the pins leave it out.
  // The Martian balance round (`pulp_wars-1wy.3`) added the per-turn lists
  // `beamedThisTurn` and `tractorUsedThisTurn`, empty in every initial
  // state, so the pins leave them out too: no mission has a Martian or Ice
  // Folk unit, so no mission revision changed.
  // The Candy revision (`pulp_wars-jdb.3`) added four lists, empty in every
  // initial state and left out too: no mission has a Candy unit.
  const {
    monsters,
    beamedThisTurn,
    tractorUsedThisTurn,
    sugarRush,
    crumbs,
    splattedThisTurn,
    // The Candy redesign (`pulp_wars-jdb.12`, 7r68) added three more lists,
    // empty in every initial state and left out too (was hashed with them
    // in, so every pin failed).
    stuck,
    toothache,
    glazedThisTurn,
    // The Dinosaur pass, correction (`pulp_wars-w49.15`) added the
    // `huntedThisTurn` list, empty in every initial state and left out too.
    huntedThisTurn,
    // Goblin explosions and Berserk (`pulp_wars-w49.35`) added the
    // `berserkThisTurn` list, empty in every initial state and left out too.
    berserkThisTurn,
    // The Vampire and Banshee rework (`pulp_wars-ty6i`) added the
    // `terrorThisTurn` and `feastedThisTurn` lists, empty in every initial
    // state and left out too.
    terrorThisTurn,
    feastedThisTurn,
    ice,
    // The one Freeze effect (`pulp_wars-xv0t`, 7r133) added the stored
    // `snow` list, empty in every initial state and left out when empty.
    snow,
    // The ninth unit (`pulp_wars-w49.17`, 7r55) added the `ninthUnit`
    // record, empty in every initial state and left out too.
    ninthUnit,
    // Dwarf crowd control (`pulp_wars-w49.33`) added the `barricades`
    // list, empty in every initial state and left out too.
    barricades,
    // The giants' signatures (`pulp_wars-w49.30`) added the `giants`
    // record, empty in every initial state and left out too.
    giants,
    // The Cult's Favour (`pulp_wars-mch9.4`) added the `cult` record,
    // empty in every initial state and left out too.
    cult,
    // Score and modes (`pulp_wars-kaw6.2`) added the `scoreLedger`, the
    // initial ledger in every initial state, left out too.
    scoreLedger,
    // Ice Folk Freeze (`pulp_wars-w49.37`) renamed the empty `chilled`
    // list `frozen`; it is hashed under its old name, so no pin moves.
    frozen,
    ...rest
  } = state;
  expect(frozen).toEqual([]);
  expect(giants).toEqual({ swallowed: [] });
  expect(cult).toEqual(expectedMissionCult(state));
  expectInitialScoreLedgerV7(state, scoreLedger);
  expect(ninthUnit).toEqual({
    wightGraves: [],
    risenWights: [],
    crackedThisTurn: [],
  });
  expect(barricades).toEqual([]);
  expect(huntedThisTurn).toEqual([]);
  expect(berserkThisTurn).toEqual([]);
  expect([terrorThisTurn, feastedThisTurn]).toEqual([[], []]);
  expect([beamedThisTurn, tractorUsedThisTurn]).toEqual([[], []]);
  // Mission curiosities (`pulp_wars-hmyk.14`, E1): a mission that places a
  // neutral unit (the Sea Serpent) hashes its `monsters` list; every other
  // mission has none and hashes as before.
  const placed = missionDefinitionV7(
    state.setup.mission ?? { id: "", revision: 0 },
  )?.curiosities;
  if (placed === undefined) expect(monsters).toEqual([]);
  // The frozen sea (`pulp_wars-5ti.3`) added the `ice` list, empty in an
  // initial mission state and left out too. The starting border freeze
  // (`pulp_wars-s55m.6`, 7r126) freezes the border water of an Ice Folk
  // seat that starts with Rime (Shorecraft): only such a mission (I3 and
  // I4, one tile each) hashes its `ice` list, so no other pin moves. The
  // naval branch rebuilt (`pulp_wars-tzk6`, 7r137): an entry is its place
  // and owner (no `cracked`).
  expect(
    ice.every((entry) => Object.keys(entry).sort().join() === "at,ownerId"),
  ).toBe(true);
  expect([sugarRush, crumbs, splattedThisTurn]).toEqual([[], [], []]);
  expect([stuck, toothache, glazedThisTurn]).toEqual([[], [], []]);
  return canonicalHash({
    ...rest,
    ...(monsters.length === 0 ? {} : { monsters }),
    ...(ice.length === 0 ? {} : { ice }),
    ...(snow.length === 0 ? {} : { snow }),
    // The heal of 4 (`pulp_wars-moh3`, 7r158) retired `tendedThisTurn`,
    // false in every initial state; the pins were taken with it.
    units: unitsWithTendedFlagV7(rest.units),
    // The Martian strength pass (`pulp_wars-bxpj`, 7r145) retired the
    // `cooling` and `mindControlCooldowns` lists, empty in every initial
    // state; the pins were taken with them, so no pin moves.
    cooling: [],
    mindControlCooldowns: [],
    chilled: frozen,
    rulesetId: "*",
    setup: {
      ...state.setup,
      rulesetId: "*",
      mapGenerationRevision: PINNED_MAP_GENERATION_REVISION,
    },
  });
}

/**
 * The 7r34 pins (`pulp_wars-68k.2`), before map curiosities
 * (`pulp_wars-737.2`) added the setup's `curiosities: false` and the empty
 * `curiosities` list: a mission state without those two keys still hashes
 * to them, so the curiosities changed nothing else in a mission.
 */
const PRE_CURIOSITY_MISSION_HASHES: Readonly<Record<string, string>> = {
  "TEST_GROUNDS@1:ORIGINAL":
    "2571d656f451581da64e24744b76489251536d04b7c06be06120cd79be7a6433",
  "TEST_GROUNDS@1:GOBLIN":
    "b82a6886fe8e938b35f21807277443e5a296d8bdf69284f59f65a5637917577b",
  // The AI-directive fixtures (`pulp_wars-68k.3`), pinned at 7r34.
  "TEST_RUSH@2:ORIGINAL":
    "1e2b4e42b2101ade127c70356819ccbc045219ade3a1a093e5e12b8242a92336",
  "TEST_HOLD@2:ORIGINAL":
    "7d4bee2bfb5645288a7b9c8b755c5a7462d2537dc626dcba78dcd64f5d5fe739",
  "TEST_GUARD@1:ORIGINAL":
    "493749a981bcc06da8f1346adedfef54c1dd0d6a491e7167376f4a8cceb5432a",
  // The ASSAULT fixture (`pulp_wars-v642.5`), added after the curiosities.
  "TEST_ASSAULT@2:ORIGINAL":
    "4bb5cffec15344cfd0105fac241ea4bbb1c56212b93917050f49f8e7a92121a0",
  // A GUARD whose others assault (`pulp_wars-v642.10`).
  "TEST_GUARD_RAID@1:ORIGINAL":
    "d0c785306b57828a5f7fdcc436464f47c02a80852d93adbd784277166d1be1cb",
  // The Humans campaign, "The Marshal's Law" (`pulp_wars-hmyk.4`).
  "HUMAN_1@3:ORIGINAL":
    "d56fd47aea6a63de610a7e60ec23255b22fe9af74803c16d5726c2a974d8be88",
  "HUMAN_2@4:ORIGINAL":
    "da96efe331a2281a842297aa00888cc11ffc02f46752170361dbf662e8077c03",
  "HUMAN_3@3:ORIGINAL":
    "5fab8f5f6f3ef6856f6a24e9edd3c147c2f8e7d32259e5a734b5681b07b4727e",
  "HUMAN_4@4:ORIGINAL":
    "087d20cf97d5e2276a85f15d15500f1cc6e013bb51e096ba120804c47c53e38c",
  // The Undead campaign, "The Long Sleep" (`pulp_wars-hmyk.5`).
  "UNDEAD_1@4:UNDEAD":
    "fab27ddee24d2e49e14c5fa5c3b1a4fc413e258cd09e2e999fdc47de5312cb26",
  "UNDEAD_2@4:UNDEAD":
    "54c565178f9267763905c9fd653aadb0d905800e4e1a9291d3c34addab8b95d6",
  "UNDEAD_3@4:UNDEAD":
    "09c549d9cc063c0df6e4d2b35473fbd8c0356fed697615b200b9e417540620c0",
  // Its Dwarf Gyrocopters have 10 HP (was 9345d60e05e47cff…:
  // pulp_wars-o2g8).
  "UNDEAD_4@4:UNDEAD":
    "a711c10a1086848893d6064e28da9effd613368cdef5ea062ed4c385e665d98f",
  // Revision 5 (`pulp_wars-37uu`): Mallory must die by round 19 (was 16).
  // The objective is not in the initial state, so only the revision moves
  // the hash (revision 4 with round 19 still hashes as the old pin).
  "UNDEAD_5@5:UNDEAD":
    "f0d49228fa1ff1222ffcaab62e63bba096e73d4e29b209c8771d4766dd53a855",
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was a2afe3ddc9ffce74…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was ffc496fc480ef08e…).
  "UNDEAD_6@4:UNDEAD":
    "d446fab09b852163a6453259389188dff00d500c85d8b4bb5ec9911e8f95060b",
  // The Dinosaur campaign, "The Egg Thief" (`pulp_wars-hmyk.6`); the Sea
  // Road (`DINOSAUR_3`) places the Sea Serpent and has no pin here.
  "DINOSAUR_1@4:DINOSAUR":
    "dbcae5d1a2a2fe878c9961d448070810f088d6ba2b987c93061d872e87a44899",
  "DINOSAUR_2@4:DINOSAUR":
    "c3624b2541879e7d0cf6a4338666a6edc18856b4330aedbfeab4e46ffe9817e9",
  "DINOSAUR_4@4:DINOSAUR":
    "6d25b274e66e7b32304cac5a8d73580e22212aa5e6ab1e84d79554d8c25c344e",
  "DINOSAUR_5@4:DINOSAUR":
    "4ccbcc73079617301da70691c08248178365d8ba70075e0d703ee4fc8fbde859",
  "DINOSAUR_6@4:DINOSAUR":
    "4178d8125df64f7e791f63a1807932431ccfea59cd76d420df64d9927d60ebc0",
  // The Martian campaign, "Signal from Home" (`pulp_wars-hmyk.7`).
  "MARTIAN_1@4:MARTIAN":
    "0594c31f29b26a219f54b6044e79c6df377a5d8023ab906a21184fb23b636a9a",
  "MARTIAN_2@3:MARTIAN":
    "641e4bf32ef6c7483a69d4bea365d2ee4734a11906dd0b8a3afab0bba973c46c",
  "MARTIAN_3@4:MARTIAN":
    "52ffbd8e467e8d8cc571a2e6b573c52f0b1757b568adf96d05727363e3218bf2",
  "MARTIAN_4@3:MARTIAN":
    "1edcbec02c1cd0dec3c740a54409c8f8e7522d7067ed49770c00fe9ba00bc8b6",
  "MARTIAN_5@6:MARTIAN":
    "5042b75390922627c8ec06b9c1f69ed93ef5c39454199594f68d72475e731bef",
  "MARTIAN_6@3:MARTIAN":
    "8a73683d76526f00c4b9cbe5c867615b90e4ad9bfbfda6808081558124808126",
  // The Goblin campaign, "The Big Score" (`pulp_wars-hmyk.8`).
  // GOBLIN_4 places the Moon Gun, so it has no pre-curiosity pin.
  "GOBLIN_1@4:GOBLIN":
    "429e5383eb9b62c152bd363a8105f46e407439071850b6334880b62fe91c979e",
  "GOBLIN_2@4:GOBLIN":
    "890b6b53325f65ec199a8ae4544035d985853cdb0775398858f324fc82373558",
  "GOBLIN_3@4:GOBLIN":
    "215984be8f6726f7ef57407eb6b6a255f4cab2bc530e7dd42b03fcfd821e709f",
  "GOBLIN_5@7:GOBLIN":
    "98337298f1a4ea1bd955e5b9a10463f9e8c41a89322aeceb4b22b5afb4eecaa8",
  "GOBLIN_6@4:GOBLIN":
    "59538848d285ae75acd398bd38104664225ecee0d90b9a5c02a3b8ba1637ab2d",
  // The Dwarf campaign, "The Bottomless" (`pulp_wars-hmyk.9`).
  "DWARF_1@3:DWARF":
    "22ebd7f06cadc7b10725e86bb8944c644ee12e9f4da49640bf3064807c4709c8",
  "DWARF_2@3:DWARF":
    "56ea8b4a22ddb2a817f182254efea0e02b160e3157a9f410ed4cc90873467565",
  "DWARF_3@4:DWARF":
    "6d7af92dd97d1b4f31ce345f5e506b674ea394d37117bc09758357641428b693",
  // Its Gyrocopters have 10 HP (was a482641c7fe479cc…: pulp_wars-o2g8).
  "DWARF_4@4:DWARF":
    "3e8379c31e1ea645d3e8e9e92d7599ff814b8e5c3a861aa8ada719ee2028f170",
  "DWARF_5@6:DWARF":
    "7a5fa155e57d55f40821201e2363042807eb10a4fd0cc0cee95dae37f1a141b5",
  "DWARF_6@4:DWARF":
    "1b1aa4eb15c59dc326616aef634957568fc563b6136247392b72d1310f956afa",
  // The Candy campaign, "Sweet Dreams" (`pulp_wars-hmyk.11`).
  "CANDY_1@3:CANDY":
    "39064b406427d884d94d0bf9e6a235f83bf2f21b61783534ed0c01286d46ad15",
  "CANDY_2@4:CANDY":
    "befd78345cd38b39f03acb30e9fc7655ae4c4252399d94e6b7c83435e5af3615",
  "CANDY_3@6:CANDY":
    "4e6f1291db835ef9b9373837c585fb12a8e7eced238aaa33a6d33a4aa214d98e",
  "CANDY_4@3:CANDY":
    "9d03a7232c81a2fc5496c31b15eabda874ad15582981a0c99015d66ac89e2442",
  "CANDY_6@4:CANDY":
    "b2a9247053b8f3dc6bfe4f0d0bea95266bc35396af10ac496615f11eb178ea87",
  // The Ice Folk campaign, "The Long Winter" (`pulp_wars-hmyk.10`).
  // Revision 5 (`pulp_wars-s55m.5`): the gang is seven.
  "ICE_FOLK_1@5:ICE_FOLK":
    "19a0949ecb54a9a8485089e2a2dd3c59980d06c4881d3e54b351ec0d4fc9adca",
  // Revision 5 (`pulp_wars-s55m.9`): the Frost Giant wakes in round 12.
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was 6c61ee8d1e6fc2c3…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was 9466ca29d6f6446e…).
  "ICE_FOLK_2@5:ICE_FOLK":
    "b13d1c37858d4ddcd48f3848ace5621a4463d6ce7f0d87893a5dc78d7396b743",
  // Revision 5 (`pulp_wars-s55m.5`): one Steam Launch.
  // The starting border freeze (`pulp_wars-s55m.6`, 7r126): the Ice Folk
  // seat starts with Rime, so one tile of its border water is ice.
  // Revision 6 (`pulp_wars-s55m.7`): the second Steam Launch is back.
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was 6fe99a458bffb948…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was 38e1efb34e695f44…).
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): its ice entry has
  // no `cracked` key (was 7d3ad5ad97fbd253…).
  // Revision 7 (`pulp_wars-lf1r`, 7r142): Naval Engineering is no longer
  // known (was 5d971754641a4f2b… at revision 6).
  "ICE_FOLK_3@7:ICE_FOLK":
    "61c611e0b25851ed34f372500986951d4b54bd6ac06f8b5dca28f2a9500ac1f4",
  // Revision 5 (`pulp_wars-vdgh`): the expansion war (was 0046c926c0c9d7fe…
  // at revision 4, the hold-out).
  "ICE_FOLK_4@5:ICE_FOLK":
    "b126142f14c3505016f1b1bba3433c4ee74bba3f208e9e476ef2d40af8f63cd6",
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was d9c9447f508ba191…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was 90ada2420152b4dc…).
  "ICE_FOLK_5@4:ICE_FOLK":
    "b0496162ff7e9f897fccc162663411fd2dc9d842342c05adc8667f5460b43893",
  // Revision 5 (`pulp_wars-s55m.7`): the Lodge has Favour 5 and holds
  // with six.
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was 30d3a5c626f23fe3…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was 5f35573a2c8ab810…).
  "ICE_FOLK_6@5:ICE_FOLK":
    "7009a422e662b3e467cbf7f66f02526541c418a239497842270d6d38b7f1adab",
  // The Cult campaign, "The Long Night" (`pulp_wars-hmyk.12`).
  "CULT_1@5:CULT":
    "2b1c634f799a214631a83a4b9a26811f5a928f416bad14df990d8515d1e0eb65",
  "CULT_2@4:CULT":
    "a1660647e04ac3697f19ebf215e67ad7d3b0cd334eaa68608bb4f07a5e3ae380",
  "CULT_3@4:CULT":
    "996459f2537738c9a96b77c0d92051c0d2ed91e97272b3f4ffd3c6f82758eedb",
  // CULT_4 r4 (`pulp_wars-44fn`): was 7d2c7d04314de4a5….
  "CULT_4@4:CULT":
    "c07e14e29633fb12fc2157f8fb76189d23f3bd07d06cf4281a7690d27fb866ab",
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was eddbf53f42af24ec…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was c28f07bb43c2419e…).
  // CULT_5 r5 (`pulp_wars-44fn`): was c27f3a68f0d6fa80….
  "CULT_5@5:CULT":
    "6adf666f70250d09213b66462200380cb13b851452e1133fc264ebf2e6e7b391",
  "CULT_6@3:CULT":
    "5f59bed58561eba8bdce48f3c4275a5e140c025834a60feffe590481ca507f0a",

  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 2.
  "TEST_NECK@2:ORIGINAL":
    "32595babd0a4d5371b260320b8d360786ba69b01808d2716eaadec332213500e",
  // The Human tuning labs (tuning 4) were never built before map
  // curiosities; their digests here are the same reduction of the state.
  "LAB_SIEGE@2:ORIGINAL":
    "abc6246d3b844e17ca1da5d6249837f33010b13f56e5ea8cec29d16504ebd1b6",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 3.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 4.
  "LAB_BACKLINE@5:ORIGINAL":
    "55e68385ba32631b2ed00ffeac93bbd350780b871e284dee2252cb0793b69b33",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 3.
  "LAB_LATE@3:ORIGINAL":
    "1077f06138cc445c505ced579e7a197082076fbacf1ebdc4429a01cf799bfa1e",
  // The breakthrough labs of tuning 6: the same reduction of the state.
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 3.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 4.
  "LAB_BREAKTHROUGH@4:ORIGINAL":
    "403cecb57f59dacd51c35e08f4d86f660a1fdba1212295ca9f0fa3b33190b4ed",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 3.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 4.
  "LAB_BREAKTHROUGH_GOBLIN@4:ORIGINAL":
    "74002b11f11790087a1c9d132355d7d8f8f4f2f7d314f160a0e3f5af7606dd61",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 3.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 4.
  // The Vampire and Banshee rework: its Vampires have 13 HP (was
  // 731044b6e8f55c50…: pulp_wars-ty6i).
  "LAB_BREAKTHROUGH_UNDEAD@4:ORIGINAL":
    "510aec8639761dd793a9c226199c564d45a78f3d05f67561aa70b234093f2937",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 2.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 3.
  "LAB_GOBLIN_MID@3:GOBLIN":
    "a907422d4ffc1a0338434192745e07d952c6c68134f124ba0e1ab8c5f1ab762f",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 2.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 3.
  // The Vampire and Banshee rework: its Vampires have 13 HP (was
  // f60ce2ac800381c7…: pulp_wars-ty6i).
  "LAB_UNDEAD_MID@3:UNDEAD":
    "76e692fd8f50352caeec152d8fcb57a271903212142add89c955ecf39aaa7f3f",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 2.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 3.
  "LAB_MARTIAN_MID@3:MARTIAN":
    "4bcd18d00f33116e340a7b0376dd52aa5bb61ea46db6fadea031a5f0cb270d5d",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): revision 2.
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): revision 3.
  "LAB_DINOSAUR_MID@3:DINOSAUR":
    "57e1c97f2d8c05ba6e0cccffbf61ed290788552078d10bdd882eac27e23e7556",
  // Ice Folk Freeze (`pulp_wars-w49.37`): revision 2.
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Ice Folk
  // Sleds have 12 HP (was ebd63e3819669af5…).
  // The stat pass (`pulp_wars-px48`, 7r136): its Ice Folk Sleds have
  // 11 HP (was 392e81b064f8b34e…).
  // The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): its Frost Wyrm has
  // 16 HP (was b28adb3f9bb4026f…; with 14 HP the hash is unchanged).
  "LAB_ICE_FOLK_MID@2:ICE_FOLK":
    "db48e87a9ce89aac44dc9dd983f5ee4e365b0f706c757949d6452a6a2e46d5af",
  // Its Whirligig has 18 HP (was 8a17c1c43532dc6a…: pulp_wars-befg), and
  // its Gyrocopter 10 (was 85a9ee43c70b9fe5…: pulp_wars-o2g8).
  "LAB_DWARF_MID@1:DWARF":
    "39836929a4d6fc74c9b77fc2af0787ead98e17d4783e767730c5454d8cd5ac3e",
  // The Cult's tricks (`pulp_wars-mch9.8`); the Cult redesign's roster
  // (`pulp_wars-mch9.31`): revision 2.
  "LAB_CULT_MID@2:CULT":
    "dd0f9d881c53029f996b230d8be84a6c06098c5c28eeaf376518e0e60baded16",
  // The tutorial board (`pulp_wars-0yxy`; revision 3, `pulp_wars-2yc.115`;
  // revision 4, `pulp_wars-2yc.119`).
  "TUTORIAL_1@4:ORIGINAL":
    "03c8463c2bdc1a00d5bff0f776f58a8a5add98db57f8c834e1ff9b52ad0daa84",
  // The objective fixtures (`pulp_wars-v642.1`): escort, survive, capture
  // with a deadline and an ally, and kill.
  "TEST_ESCORT@1:ORIGINAL":
    "6621c2ebd6bbdd5938cd2d1e6722157e60f3ea7633a5ef114684a9b65a6592ff",
  "TEST_SURVIVE@1:ORIGINAL":
    "16ca39ad86c7548c276066af2086cd722b551e852067c0da2b6baf3bc37c3a4c",
  "TEST_CAPTURE@1:ORIGINAL":
    "932a21d3cb32380ba5492e2a1164fc9a2c1d40d76b2f9eaab343d5fbe9545662",
  "TEST_KILL@2:ORIGINAL":
    "bc3da2c593cd0fe485dc3fae46adaa1bb14af40f07016b6bb6bfb66b63ed608d",
  "TEST_WAVES@1:ORIGINAL":
    "626e7927186909c5582b9c7b137b7ed67fff57fe837897935850aadc7c7b25a4",
};

function preCuriosityMissionStateHash(state: GameStateV7): string {
  const {
    curiosities,
    monsters,
    beamedThisTurn,
    tractorUsedThisTurn,
    sugarRush,
    crumbs,
    splattedThisTurn,
    // The Candy redesign (`pulp_wars-jdb.12`, 7r68): left out too.
    stuck,
    toothache,
    glazedThisTurn,
    huntedThisTurn,
    // Goblin explosions and Berserk (`pulp_wars-w49.35`) added the
    // `berserkThisTurn` list, empty in every initial state and left out too.
    berserkThisTurn,
    // The Vampire and Banshee rework (`pulp_wars-ty6i`) added the
    // `terrorThisTurn` and `feastedThisTurn` lists, empty in every initial
    // state and left out too.
    terrorThisTurn,
    feastedThisTurn,
    ice,
    // `pulp_wars-xv0t` (7r133): stored Snow, left out when empty.
    snow,
    ninthUnit,
    barricades,
    giants,
    cult,
    scoreLedger,
    frozen,
    ...rest
  } = state;
  expect(frozen).toEqual([]);
  expect(giants).toEqual({ swallowed: [] });
  expect(cult).toEqual(expectedMissionCult(state));
  expectInitialScoreLedgerV7(state, scoreLedger);
  expect(ninthUnit).toEqual({
    wightGraves: [],
    risenWights: [],
    crackedThisTurn: [],
  });
  expect(barricades).toEqual([]);
  expect(huntedThisTurn).toEqual([]);
  expect(berserkThisTurn).toEqual([]);
  expect([terrorThisTurn, feastedThisTurn]).toEqual([[], []]);
  const { curiosities: option, ...setup } = state.setup;
  expect([curiosities, monsters, option]).toEqual([[], [], false]);
  expect([beamedThisTurn, tractorUsedThisTurn]).toEqual([[], []]);
  // The frozen sea (`pulp_wars-5ti.3`) added the `ice` list, empty in an
  // initial mission state and left out too. The starting border freeze
  // (`pulp_wars-s55m.6`, 7r126) freezes the border water of an Ice Folk
  // seat that starts with Rime (Shorecraft): only such a mission (I3 and
  // I4, one tile each) hashes its `ice` list, so no other pin moves. The
  // naval branch rebuilt (`pulp_wars-tzk6`, 7r137): an entry is its place
  // and owner (no `cracked`).
  expect(
    ice.every((entry) => Object.keys(entry).sort().join() === "at,ownerId"),
  ).toBe(true);
  expect([sugarRush, crumbs, splattedThisTurn]).toEqual([[], [], []]);
  expect([stuck, toothache, glazedThisTurn]).toEqual([[], [], []]);
  return canonicalHash({
    ...rest,
    ...(ice.length === 0 ? {} : { ice }),
    ...(snow.length === 0 ? {} : { snow }),
    // The heal of 4 (`pulp_wars-moh3`, 7r158) retired `tendedThisTurn`,
    // false in every initial state; the pins were taken with it.
    units: unitsWithTendedFlagV7(rest.units),
    // The Martian strength pass (`pulp_wars-bxpj`, 7r145) retired the
    // `cooling` and `mindControlCooldowns` lists, empty in every initial
    // state; the pins were taken with them, so no pin moves.
    cooling: [],
    mindControlCooldowns: [],
    chilled: frozen,
    rulesetId: "*",
    setup: {
      ...setup,
      rulesetId: "*",
      mapGenerationRevision: PINNED_MAP_GENERATION_REVISION,
    },
  });
}

/** A browser-legal generated-map setup (Human against Undead). */
function plainSetup(mapType: MatchSetupV7["mapType"]): MatchSetupV7 {
  return { ...browserSetupV7(), mapType };
}

function rawGrounds(faction: FactionIdV7 = "ORIGINAL"): GameStateV7 {
  const created = createInitialMapStateV7(groundsSetup(faction));
  if (!created.ok) throw new Error(created.error.code);
  return created.state;
}

function playableGrounds(faction: FactionIdV7 = "ORIGINAL"): GameStateV7 {
  const created = createPlayableGameV7(groundsSetup(faction));
  if (!created.ok) throw new Error(created.error.code);
  return created.state;
}

function tile(state: GameStateV7, x: number, y: number) {
  const found = state.board.tiles[y * state.board.width + x];
  if (found === undefined) throw new Error("off board");
  return found;
}

function coordKey(at: CoordV7): string {
  return `${String(at.x)},${String(at.y)}`;
}

/** The cells of the square of `radius` around `center`, clipped to the board. */
function squareOnBoard(
  size: number,
  center: CoordV7,
  radius: number,
): CoordV7[] {
  const cells: CoordV7[] = [];
  for (let y = center.y - radius; y <= center.y + radius; y += 1)
    for (let x = center.x - radius; x <= center.x + radius; x += 1)
      if (x >= 0 && y >= 0 && x < size && y < size) cells.push({ x, y });
  return cells;
}

/** A definition edited for a build-time validation case. */
function edited(
  change: (mission: MissionDefinitionV7) => Partial<MissionDefinitionV7>,
): MissionDefinitionV7 {
  const base = JSON.parse(JSON.stringify(testGrounds())) as MissionDefinitionV7;
  return { ...base, ...change(base) };
}

describe("the mission registry", () => {
  it("registers TEST_GROUNDS revision 1 as a hidden fixture", () => {
    const mission = testGrounds();
    expect(mission).toMatchObject({ revision: 1, hidden: true, size: 11 });
    expect(Object.isFrozen(mission)).toBe(true);
    expect(missionDefinitionV7({ id: "TEST_GROUNDS", revision: 1 })).toBe(
      mission,
    );
    expect(missionDefinitionV7({ id: "TEST_GROUNDS", revision: 2 })).toBe(null);
    expect(missionDefinitionV7({ id: "NO_SUCH", revision: 1 })).toBe(null);
    expect(new Set(MISSION_REGISTRY_V7.map((item) => item.id)).size).toBe(
      MISSION_REGISTRY_V7.length,
    );
  });

  it("builds every registered mission for every faction choice into a valid playable state", () => {
    for (const mission of MISSION_REGISTRY_V7) {
      expect(() => validateMissionDefinitionV7(mission)).not.toThrow();
      for (const faction of missionSeatFactionsV7(
        mission.seats[0] as MissionDefinitionV7["seats"][number],
      )) {
        const setup = missionMatchSetupV7(mission, faction);
        if (setup === null) throw new Error(`${mission.id} ${faction}`);
        expect(parseMatchSetupV7(setup)).toEqual(setup);
        const raw = createInitialMapStateV7(setup);
        if (!raw.ok) throw new Error(raw.error.code);
        expect(raw.mapAttempt).toBe(1);
        expect(parseGameStateV7(raw.state)).not.toBeNull();
        const created = createPlayableGameV7(setup);
        expect(created.ok).toBe(true);
      }
    }
  });

  // `pulp_wars-hmyk.17`: no seat starts with a unit or a city on ground it
  // has not explored; it sees what its units see and its cities' land.
  it("starts every seat with its units' sight and its cities' territory explored", () => {
    const missing: string[] = [];
    for (const mission of MISSION_REGISTRY_V7)
      for (const faction of missionSeatFactionsV7(
        mission.seats[0] as MissionDefinitionV7["seats"][number],
      )) {
        const setup = missionMatchSetupV7(mission, faction);
        if (setup === null) throw new Error(`${mission.id} ${faction}`);
        const raw = createInitialMapStateV7(setup);
        if (!raw.ok) throw new Error(raw.error.code);
        const state = raw.state;
        for (const player of state.players) {
          const explored = new Set(player.explored.map(coordKey));
          const need = (at: CoordV7, what: string): void => {
            if (!explored.has(coordKey(at)))
              missing.push(
                `${mission.id}:${faction} seat ${String(player.seat)} ${what} ${coordKey(at)}`,
              );
          };
          const own = state.cities.filter((city) => city.ownerId === player.id);
          for (const city of own) need(city.at, "city");
          for (const tile of state.board.tiles)
            if (own.some((city) => city.id === tile.territoryCityId))
              need(tile.at, "territory");
          for (const unit of state.units)
            if (unit.ownerId === player.id) {
              need(unit.at, `${unit.role} on`);
              for (const at of squareOnBoard(
                state.board.width,
                unit.at,
                unitSightRadiusAtV7(state, unit),
              ))
                need(at, `${unit.role} at ${coordKey(unit.at)} sees`);
            }
        }
      }
    expect(missing).toEqual([]);
  });

  it("pins the initial state of every registered mission revision and faction choice", () => {
    const actual: Record<string, string> = {};
    const preCuriosity: Record<string, string> = {};
    for (const mission of MISSION_REGISTRY_V7)
      for (const faction of missionSeatFactionsV7(
        mission.seats[0] as MissionDefinitionV7["seats"][number],
      )) {
        const setup = missionMatchSetupV7(mission, faction);
        if (setup === null) throw new Error(`${mission.id} ${faction}`);
        const raw = createInitialMapStateV7(setup);
        if (!raw.ok) throw new Error(raw.error.code);
        const label = `${mission.id}@${String(mission.revision)}:${faction}`;
        actual[label] = missionStateHash(raw.state);
        // A mission that places curiosities (`pulp_wars-hmyk.14`) was never
        // built before them, so it has no pre-curiosity pin.
        if (mission.curiosities === undefined)
          preCuriosity[label] = preCuriosityMissionStateHash(raw.state);
      }
    // A mismatch: bump the edited mission's revision (section 2.4).
    expect(actual).toEqual(PINNED_MISSION_HASHES);
    expect(preCuriosity).toEqual(PRE_CURIOSITY_MISSION_HASHES);
  });

  it("offers seat 0's choices through missionMatchSetupV7 and refuses others", () => {
    const mission = testGrounds();
    expect(missionMatchSetupV7(mission)).toEqual({
      rulesetId: RULESET_7_ID,
      seed: mission.seed,
      width: 11,
      height: 11,
      aiCount: 1,
      aiDifficulty: "NORMAL",
      aiMode: "RIVAL",
      humanColor: "CORAL",
      factions: ["ORIGINAL", "UNDEAD"],
      mapType: "MISSION",
      mapGenerationRevision: "REGIONAL_BIOMES_NAVAL_V4",
      curiosities: false,
      mission: { id: "TEST_GROUNDS", revision: 1 },
    });
    expect(missionMatchSetupV7(mission, "GOBLIN", "TEAL")).toMatchObject({
      factions: ["GOBLIN", "UNDEAD"],
      humanColor: "TEAL",
    });
    expect(missionMatchSetupV7(mission, "UNDEAD")).toBeNull();
    expect(missionMatchSetupV7(mission, "MARTIAN")).toBeNull();
  });
});

describe("the MISSION setup", () => {
  it("accepts a registered mission with either faction choice and any human color", () => {
    for (const faction of ["ORIGINAL", "GOBLIN"] as const)
      for (const humanColor of ["CORAL", "VIOLET"] as const) {
        const setup = groundsSetup(faction, { humanColor });
        expect(validateMatchSetupV7(setup)).toEqual({ ok: true, setup });
      }
  });

  it("refuses every field that does not match the definition", () => {
    const setup = groundsSetup();
    const invalid = { ok: false, error: { code: "INVALID_SETUP", params: {} } };
    for (const change of [
      { width: 14, height: 14 },
      { height: 14 },
      { aiCount: 2, factions: ["ORIGINAL", "UNDEAD", "GOBLIN"] },
      { aiMode: "COOPERATIVE" },
      { seed: setup.seed + 1 },
      { factions: ["DINOSAUR", "UNDEAD"] },
      { factions: ["ORIGINAL", "GOBLIN"] },
      { factions: ["ORIGINAL"] },
      { allowDuplicateFactions: true },
      { mission: { id: "TEST_GROUNDS", revision: 0 } },
      { mission: { id: "TEST_GROUNDS", revision: 1.5 } },
      { mission: { id: "", revision: 1 } },
      { mission: { id: 7, revision: 1 } },
      { mission: { id: "TEST_GROUNDS", revision: 1, extra: true } },
      { mission: undefined },
      { aiDifficulty: "HARD" },
      { mapGenerationRevision: "OTHER" },
    ] as const) {
      const input = JSON.parse(
        JSON.stringify({ ...setup, ...change }),
      ) as unknown;
      expect(validateMatchSetupV7(input), JSON.stringify(change)).toEqual(
        invalid,
      );
    }
    // Only a MISSION setup may carry the mission key.
    expect(
      validateMatchSetupV7({
        ...plainSetup("CONTINENTS"),
        mission: { id: "TEST_GROUNDS", revision: 1 },
      }),
    ).toEqual(invalid);
    expect(
      validateMatchSetupV7({ ...plainSetup("CONTINENTS"), mapType: "MISSION" }),
    ).toEqual(invalid);
  });

  it("refuses an unknown mission ID or a revision other than the current one with UNKNOWN_MISSION", () => {
    for (const mission of [
      { id: "NO_SUCH_MISSION", revision: 1 },
      { id: "TEST_GROUNDS", revision: 2 },
    ]) {
      const result = validateMatchSetupV7(
        groundsSetup("ORIGINAL", { mission }),
      );
      expect(result).toEqual({
        ok: false,
        error: { code: "UNKNOWN_MISSION", params: mission },
      });
      expect(
        createInitialMapStateV7(groundsSetup("ORIGINAL", { mission })),
      ).toMatchObject({ ok: false, error: { code: "UNKNOWN_MISSION" } });
      expect(() =>
        createReplayV7(groundsSetup("ORIGINAL", { mission })),
      ).toThrow("UNKNOWN_MISSION");
    }
  });
});

describe("the mission builder (TEST_GROUNDS)", () => {
  it("lays out the authored terrain, water classes, biomes, resources, and sites", () => {
    const state = rawGrounds();
    expect(tile(state, 0, 0)).toMatchObject({
      terrain: "MOUNTAIN",
      biome: "WOODLAND",
    });
    expect(tile(state, 3, 0)).toMatchObject({
      terrain: "FOREST",
      resource: "GAME",
    });
    // Water orthogonally next to land is Shallow, otherwise Deep.
    expect(tile(state, 9, 0)).toMatchObject({
      terrain: "SHALLOW_WATER",
      biome: null,
    });
    expect(tile(state, 10, 0)).toMatchObject({
      terrain: "DEEP_WATER",
      resource: "PEARLS",
    });
    expect(tile(state, 10, 5)).toMatchObject({
      terrain: "SHALLOW_WATER",
      resource: "FISH",
    });
    expect(tile(state, 5, 3).terrain).toBe("RIFT");
    expect(tile(state, 5, 5)).toMatchObject({
      biome: "PLAINS",
      site: "VILLAGE",
    });
    expect(tile(state, 2, 9).biome).toBe("HIGHLANDS");
    expect(tile(state, 2, 8).site).toBe("CAPITAL");
    expect(tile(state, 2, 3).site).toBe("CITY");
    expect(tile(state, 7, 2).site).toBe("CAPITAL");
    expect(tile(state, 1, 9)).toMatchObject({
      resource: "FERTILE_GROUND",
      improvement: "FARM",
    });
    expect(tile(state, 8, 1)).toMatchObject({
      terrain: "MOUNTAIN",
      resource: "ORE",
      improvement: "MINE",
    });
    expect(tile(state, 7, 5).road).toBe(true);
    expect(tile(state, 6, 3).fieldDefense).toBe(true);
    expect(state.treasureChests).toEqual([{ x: 5, y: 9 }]);
    expect(state.graves).toEqual([{ x: 5, y: 7 }]);
  });

  it("gives every city its 3 x 3 footprint and the Showcase entity IDs", () => {
    const state = rawGrounds();
    expect(state.cities.map((city) => [city.id, city.ownerId])).toEqual([
      [1, 1],
      [3, 2],
      [5, 1],
      [6, 2],
    ]);
    for (const city of state.cities)
      for (let dy = -1; dy <= 1; dy += 1)
        for (let dx = -1; dx <= 1; dx += 1)
          expect(
            tile(state, city.at.x + dx, city.at.y + dy).territoryCityId,
          ).toBe(city.id);
    expect(
      state.board.tiles.filter((item) => item.territoryCityId !== null),
    ).toHaveLength(36);
    expect(state.players.map((player) => player.originalCapitalCityId)).toEqual(
      [1, 3],
    );
    // Seat s: capital 2s + 1, first unit 2s + 2; then the other cities, the
    // ledger, and the other units in seat order.
    expect(state.units.map((unit) => [unit.id, unit.role, unit.at])).toEqual([
      [2, "FIGHTER", { x: 2, y: 8 }],
      [4, "FIGHTER", { x: 7, y: 2 }],
      [18, "GUARD", { x: 3, y: 8 }],
      [19, "RAIDER", { x: 2, y: 3 }],
      [20, "GUARD", { x: 7, y: 3 }],
      [21, "MARKSMAN", { x: 7, y: 8 }],
    ]);
    expect(state.nextEntityId).toBe(22);
    expect(state.units.find((unit) => unit.id === 19)?.homeCityId).toBe(5);
  });

  it("fills the population ledger to each city's level from the ordinary rules", () => {
    const state = rawGrounds();
    expect(
      state.cities.map((city) => [
        city.level,
        city.rewards.map((reward) => reward.reward),
        city.permanentPopulation,
        city.economicPopulation,
        city.population,
      ]),
    ).toEqual([
      // Capital L3: Farm 2 live, three harvests.
      [3, ["SURVEY", "WALLS"], 3, 2, 0],
      // Undead capital L4: BOOM 3, three harvests; Mine 2 and Road 1 live.
      [4, ["SURVEY", "WALLS", "BOOM"], 6, 3, 0],
      // Human city L2: two harvests.
      [2, ["STOCKPILE"], 2, 0, 0],
      // Undead city L1: its Road population alone.
      [1, [], 0, 1, 1],
    ]);
    expect(
      state.populationContributions.map((entry) => [
        entry.id,
        entry.cityId,
        entry.category,
        entry.amount,
        entry.source.kind === "RESOURCE_ACTION"
          ? entry.source.action
          : entry.source.kind,
        entry.source.at,
      ]),
    ).toEqual([
      [7, 1, "PERMANENT", 1, "HARVEST_FRUIT", { x: 1, y: 7 }],
      [8, 1, "PERMANENT", 1, "HARVEST_FRUIT", { x: 2, y: 7 }],
      [9, 1, "PERMANENT", 1, "HARVEST_FRUIT", { x: 3, y: 7 }],
      [10, 1, "LIVE", 2, "IMPROVEMENT", { x: 1, y: 9 }],
      [11, 5, "PERMANENT", 1, "HARVEST_FRUIT", { x: 1, y: 2 }],
      [12, 5, "PERMANENT", 1, "HARVEST_FRUIT", { x: 2, y: 2 }],
      [13, 3, "PERMANENT", 3, "CITY_REWARD", { x: 7, y: 2 }],
      [14, 3, "PERMANENT", 1, "HARVEST_FRUIT", { x: 6, y: 1 }],
      [15, 3, "PERMANENT", 1, "HARVEST_FRUIT", { x: 7, y: 1 }],
      [16, 3, "PERMANENT", 1, "HARVEST_FRUIT", { x: 6, y: 2 }],
      [17, 3, "LIVE", 2, "IMPROVEMENT", { x: 8, y: 1 }],
    ]);
    expect(state.pendingChoices).toEqual([]);
  });

  it("creates the seats from the definition: factions, Coins, technologies, exploration", () => {
    const state = rawGrounds("GOBLIN");
    const [human, undead] = state.players;
    expect(human).toMatchObject({
      faction: "GOBLIN",
      factionTreeId: "GOBLIN_BASELINE_V1",
      controller: "HUMAN",
      color: "CORAL",
      coins: 5,
      researchedTechs: [],
    });
    expect(undead).toMatchObject({
      faction: "UNDEAD",
      controller: "AI",
      coins: 7,
      researchedTechs: [
        "GATHERING",
        "SCOUTING",
        "ROADS",
        "DRILL",
        "FORTIFICATION",
      ],
    });
    // Radius 2 around (2, 8) and (2, 3): x 0–4, y 1–10 (50 cells).
    expect(human?.explored).toHaveLength(50);
    expect(human?.explored).toContainEqual({ x: 4, y: 1 });
    expect(human?.explored).not.toContainEqual({ x: 7, y: 2 });
    // The Undead also see the reveal rectangle over the human capital.
    expect(undead?.explored).toContainEqual({ x: 1, y: 9 });
    expect(undead?.explored).toContainEqual({ x: 3, y: 7 });
    expect(undead?.explored).not.toContainEqual({ x: 0, y: 9 });
    expect(state.turnOrder).toEqual([1, 2]);
    expect(state.random).toEqual(randomState(testGrounds().seed));
    expect(state.round).toBe(1);
  });

  // `pulp_wars-hmyk.17`: exploration is completed after placement.
  it("explores each seat's cities' territory and its units' sight beyond the reveal", () => {
    const mission = edited((base) => {
      const human = base.seats[0] as MissionDefinitionV7["seats"][number];
      return {
        seats: [
          {
            ...human,
            // No reveal at all, and a Land Grant at the capital.
            reveal: { radius: 0 },
            cities: [
              {
                ...(human.cities[0] as (typeof human.cities)[number]),
                landGrant: true,
              },
              human.cities[1] as (typeof human.cities)[number],
            ],
            // A Fighter in the field, far from both cities.
            units: [...human.units, { role: "FIGHTER", at: { x: 5, y: 4 } }],
          },
          base.seats[1] as MissionDefinitionV7["seats"][number],
        ],
      };
    });
    const state = buildMissionStateV7(mission, groundsSetup());
    const human = state.players[0];
    if (human === undefined) throw new Error("no human seat");
    const expected = new Set<string>();
    // The granted capital's 5 x 5 and the other city's 3 x 3 territory.
    for (const at of squareOnBoard(11, { x: 2, y: 8 }, 2))
      expected.add(coordKey(at));
    for (const at of squareOnBoard(11, { x: 2, y: 3 }, 1))
      expected.add(coordKey(at));
    for (const unit of state.units)
      if (unit.ownerId === human.id)
        for (const at of squareOnBoard(
          11,
          unit.at,
          unitSightRadiusAtV7(state, unit),
        ))
          expected.add(coordKey(at));
    expect(new Set(human.explored.map(coordKey))).toEqual(expected);
    // The field Fighter sees its 3 x 3, outside every city's land.
    expect(human.explored).toContainEqual({ x: 6, y: 5 });
    expect(human.explored).not.toContainEqual({ x: 7, y: 5 });
    // Sorted by (y, x), each cell once.
    expect(human.explored).toEqual(
      [...human.explored].sort((a, b) => a.y - b.y || a.x - b.x),
    );
    expect(human.explored).toHaveLength(expected.size);
  });

  it("resolves the starting units through the chosen faction at full HP", () => {
    for (const faction of ["ORIGINAL", "GOBLIN"] as const) {
      const state = rawGrounds(faction);
      for (const unit of state.units) {
        const owner = state.players.find(
          (player) => player.id === unit.ownerId,
        );
        const maxHp = effectiveRoleRuleV7(
          unit.role,
          owner?.faction ?? "ORIGINAL",
        ).maxHp;
        expect(unit).toMatchObject({
          hp: maxHp,
          maxHp,
          kills: 0,
          form: "LAND",
        });
      }
    }
    expect(rawGrounds("ORIGINAL").units[0]?.maxHp).not.toBe(
      rawGrounds("GOBLIN").units[0]?.maxHp,
    );
  });

  it("reports the authored board as generation attempt 1 with no draw, and has no village count", () => {
    const generated = generateInitialMapV7(groundsSetup());
    if (!generated.ok) throw new Error(generated.error.code);
    expect(generated.map).toMatchObject({
      attempt: 1,
      attempts: [],
      capitals: [
        { x: 2, y: 8 },
        { x: 7, y: 2 },
      ],
      villages: [
        { x: 4, y: 1 },
        { x: 5, y: 5 },
      ],
      turnOrderSeats: [0, 1],
      treasureChests: [{ x: 5, y: 9 }],
      random: randomState(testGrounds().seed),
    });
    expect(
      generated.map.board.tiles.every((item) => item.territoryCityId === null),
    ).toBe(true);
    expect(generateInitialMapWithVillageCountV7(groundsSetup(), 4)).toEqual({
      ok: false,
      error: { code: "INVALID_SETUP", params: {} },
    });
  });

  it("refuses definitions it cannot honour at build time", () => {
    const setup = groundsSetup();
    const cases: readonly [string, MissionDefinitionV7][] = [
      [
        "must be forbidden",
        edited(() => ({ forbiddenTechnologies: ["SHORECRAFT"] })),
      ],
      [
        "without water",
        edited((base) => ({
          terrain: base.terrain.map((row) => row.replaceAll("~", ".")),
          resources: base.resources.map((row) => row.replace(/[sp]/g, ".")),
          forbiddenTechnologies: [],
        })),
      ],
      [
        "Graves need an Undead seat",
        edited((base) => ({
          seats: [
            base.seats[0] as MissionDefinitionV7["seats"][number],
            {
              ...(base.seats[1] as MissionDefinitionV7["seats"][number]),
              faction: "DWARF",
            },
          ],
        })),
      ],
      [
        "edge ring",
        edited((base) => ({
          seats: [
            {
              ...(base.seats[0] as MissionDefinitionV7["seats"][number]),
              cities: [{ at: { x: 0, y: 4 }, level: 1, rewards: [] }],
              units: [{ role: "FIGHTER", at: { x: 0, y: 4 } }],
            },
            base.seats[1] as MissionDefinitionV7["seats"][number],
          ],
        })),
      ],
      [
        "which seat 0 may choose",
        edited((base) => ({
          graves: [],
          seats: [
            base.seats[0] as MissionDefinitionV7["seats"][number],
            {
              ...(base.seats[1] as MissionDefinitionV7["seats"][number]),
              faction: "GOBLIN",
            },
          ],
        })),
      ],
      [
        "does not fit its terrain",
        edited((base) => ({
          resources: [
            "o" + (base.resources[0] as string).slice(1).replace("g", "."),
            ...base.resources.slice(1),
          ].map((row, y) => (y === 0 ? "s" + row.slice(1) : row)),
        })),
      ],
      [
        "cannot stand there",
        edited((base) => ({
          seats: [
            {
              ...(base.seats[0] as MissionDefinitionV7["seats"][number]),
              units: [
                { role: "FIGHTER", at: { x: 2, y: 8 } },
                { role: "GUARD", at: { x: 10, y: 8 } },
              ],
            },
            base.seats[1] as MissionDefinitionV7["seats"][number],
          ],
        })),
      ],
      [
        "harvested Grass tiles",
        edited((base) => ({
          seats: [
            {
              ...(base.seats[0] as MissionDefinitionV7["seats"][number]),
              cities: [
                {
                  at: { x: 2, y: 8 },
                  level: 5,
                  rewards: ["SURVEY", "WALLS", "TREASURY_6", "TREASURY"],
                },
                ...(base.seats[0]?.cities.slice(1) ?? []),
              ],
            },
            base.seats[1] as MissionDefinitionV7["seats"][number],
          ],
        })),
      ],
      [
        "starts with the forbidden",
        edited((base) => ({
          seats: [
            {
              ...(base.seats[0] as MissionDefinitionV7["seats"][number]),
              technologies: ["SHORECRAFT"],
            },
            base.seats[1] as MissionDefinitionV7["seats"][number],
          ],
        })),
      ],
      [
        "do not match its level",
        edited((base) => ({
          seats: [
            {
              ...(base.seats[0] as MissionDefinitionV7["seats"][number]),
              cities: [
                { at: { x: 2, y: 8 }, level: 3, rewards: ["WALLS", "SURVEY"] },
                ...(base.seats[0]?.cities.slice(1) ?? []),
              ],
            },
            base.seats[1] as MissionDefinitionV7["seats"][number],
          ],
        })),
      ],
      ["layer is not", edited((base) => ({ terrain: base.terrain.slice(1) }))],
    ];
    for (const [message, mission] of cases) {
      let thrown: unknown = null;
      try {
        // The setup plays the edited AI seats' factions.
        buildMissionStateV7(mission, {
          ...setup,
          factions: mission.seats.map((seat, index) =>
            typeof seat.faction === "string"
              ? seat.faction
              : (setup.factions[index] as FactionIdV7),
          ),
        });
      } catch (error) {
        thrown = error;
      }
      expect(thrown, message).toBeInstanceOf(MissionBuildErrorV7);
      expect(String((thrown as Error).message), message).toContain(message);
    }
  });
});

describe("forbidden technologies", () => {
  it("are the Dry Land Naval branch, a mission's list, or nothing", () => {
    expect([
      ...forbiddenTechnologiesV7(plainSetup("DRY_LAND")).entries(),
    ]).toEqual(NAVAL.map((tech) => [tech, "DRY_LAND"]));
    expect([...forbiddenTechnologiesV7(groundsSetup()).entries()]).toEqual(
      NAVAL.map((tech) => [tech, "MISSION"]),
    );
    for (const mapType of [
      "PANGEA",
      "CONTINENTS",
      "ARCHIPELAGO",
      "LAKES",
    ] as const)
      expect(forbiddenTechnologiesV7(plainSetup(mapType)).size).toBe(0);
    // Every faction tree shares the Human tree's branches, so the Dry Land
    // set read from it is the set every tree's Naval nodes form.
    for (const faction of FACTION_IDS_V7)
      expect(
        factionTreeV7(faction)
          .nodes.filter((node) => node.branch === "NAVAL")
          .map((node) => node.id),
      ).toEqual(NAVAL);
    expect(
      ORIGINAL_BASELINE_V5_TREE.nodes
        .filter((node) => node.branch === "NAVAL")
        .map((node) => node.id),
    ).toEqual(NAVAL);
  });

  it("refuses a mission's forbidden research with TECH_REQUIRED reason MISSION and no state change", () => {
    const state = playableGrounds();
    const human = state.humanPlayerId;
    for (const tech of NAVAL) {
      const result = applyCommandV7(state, human, { kind: "RESEARCH", tech });
      expect(result.accepted).toBe(false);
      if (result.accepted) continue;
      expect(result.error).toEqual({
        code: "TECH_REQUIRED",
        params: { tech, reason: "MISSION" },
      });
      expect(canonicalJson(result.state)).toBe(canonicalJson(state));
    }
    // An allowed tier-1 technology is still the free opener.
    const opener = applyCommandV7(state, human, {
      kind: "RESEARCH",
      tech: "HUNTING",
    });
    expect(opener.accepted).toBe(true);
  });

  it("shows forbidden nodes DISABLED at their ordinary cost and never offers them", () => {
    const state = playableGrounds();
    const tree = queryTechnologyTreeV7(state, state.humanPlayerId);
    for (const tech of NAVAL)
      expect(tree.nodes.find((node) => node.id === tech)).toMatchObject({
        state: "DISABLED",
        affordable: false,
      });
    // The ordinary tier-1 cost with this seat's cities (5, and 1 for each
    // city beyond the first since the economy rejig, 7r54); the free
    // opener (cost 0) applies to Hunting but never to the disabled
    // Shorecraft.
    expect(tree.ownedCityCount).toBe(2);
    expect(tree.nodes.find((node) => node.id === "SHORECRAFT")?.cost).toBe(6);
    expect(tree.nodes.find((node) => node.id === "HUNTING")).toMatchObject({
      state: "AVAILABLE",
      cost: 0,
    });
    const offers = queryPlayerCommandsV7(state, state.humanPlayerId).filter(
      (command) => command.kind === "RESEARCH",
    );
    expect(offers.length).toBeGreaterThan(0);
    for (const command of offers)
      if (command.kind === "RESEARCH")
        expect(NAVAL).not.toContain(command.tech);
  });

  it("keeps the Dry Land behaviour: TECH_REQUIRED reason DRY_LAND, DISABLED, never offered", () => {
    const created = createPlayableGameV7(plainSetup("DRY_LAND"));
    if (!created.ok) throw new Error(created.error.code);
    const state = created.state;
    const actor = state.turnOrder[state.activeSeatIndex];
    if (actor === undefined) throw new Error("no actor");
    const result = applyCommandV7(state, actor, {
      kind: "RESEARCH",
      tech: "SHORECRAFT",
    });
    expect(result.accepted).toBe(false);
    if (!result.accepted)
      expect(result.error).toEqual({
        code: "TECH_REQUIRED",
        params: { tech: "SHORECRAFT", reason: "DRY_LAND" },
      });
    const tree = queryTechnologyTreeV7(state, actor);
    for (const tech of NAVAL)
      expect(tree.nodes.find((node) => node.id === tech)?.state).toBe(
        "DISABLED",
      );
    // One city, no technology: the ordinary tier-1 cost 5, never the opener.
    expect(tree.nodes.find((node) => node.id === "SHORECRAFT")?.cost).toBe(5);
    expect(
      queryPlayerCommandsV7(state, actor).some(
        (command) =>
          command.kind === "RESEARCH" && NAVAL.includes(command.tech),
      ),
    ).toBe(false);
  });
});

describe("mission saves and replays", () => {
  function playedGrounds(): {
    readonly state: GameStateV7;
    readonly replay: ReturnType<typeof createReplayV7>;
  } {
    const setup = groundsSetup("GOBLIN");
    const created = createPlayableGameV7(setup);
    if (!created.ok) throw new Error(created.error.code);
    let state = created.state;
    let replay = createReplayV7(setup);
    for (let step = 0; step < 6; step += 1) {
      const actor = state.turnOrder[state.activeSeatIndex];
      if (actor === undefined) throw new Error("actor missing");
      const offered = queryPlayerCommandsV7(state, actor);
      const command =
        step % 3 === 2
          ? ({ kind: "END_TURN" } as const)
          : (offered.find((entry) => entry.kind === "MOVE") ??
            ({ kind: "END_TURN" } as const));
      const result = applyCommandV7(state, actor, command);
      if (!result.accepted) throw new Error(`${command.kind} rejected`);
      state = result.state;
      replay = appendReplayCommandV7(replay, command, state);
    }
    return { state, replay };
  }

  it("round-trips a played mission through save and replay", () => {
    const { state, replay } = playedGrounds();
    expect(state.commandIndex).toBe(6);
    const replayed = runReplayV7(JSON.parse(JSON.stringify(replay)));
    expect(replayed.stateHash).toBe(canonicalHash(state));
    const save = createSaveEnvelopeV7(
      { state, replay },
      "2026-10-03T12:00:00.000Z",
    );
    const loaded = parseSaveV7(JSON.stringify(save));
    if (loaded.kind !== "VALID") throw new Error(loaded.diagnostic);
    expect(loaded.save.setup).toEqual(groundsSetup("GOBLIN"));
    expect(loaded.save.stateHash).toBe(canonicalHash(state));
  });

  it("refuses a save or replay of a revised or removed mission as stale, not corrupt", () => {
    const { state, replay } = playedGrounds();
    const save = createSaveEnvelopeV7(
      { state, replay },
      "2026-10-03T12:00:00.000Z",
    );
    // A revised mission is stale; one no longer in the game at all (the
    // retired prologue's, pulp_wars-hmyk.22) says so.
    for (const [mission, diagnostic] of [
      [{ id: "TEST_GROUNDS", revision: 2 }, STALE_MISSION_DIAGNOSTIC_V7],
      [{ id: "REMOVED_MISSION", revision: 1 }, REMOVED_MISSION_DIAGNOSTIC_V7],
      [{ id: "FRONTIER_1", revision: 4 }, REMOVED_MISSION_DIAGNOSTIC_V7],
      [{ id: "FRONTIER_10", revision: 6 }, REMOVED_MISSION_DIAGNOSTIC_V7],
    ] as const) {
      const setup = { ...save.setup, mission };
      const stale = {
        ...save,
        setup,
        state: { ...save.state, setup },
      };
      expect(parseSaveV7(JSON.stringify(stale))).toEqual({
        kind: "INCOMPATIBLE",
        reason: "MISSION_CHANGED",
        diagnostic,
      });
      const staleReplay = JSON.parse(
        JSON.stringify({ ...replay, setup }),
      ) as unknown;
      expect(parseReplayFileV7(staleReplay)).toEqual({
        kind: "INCOMPATIBLE_REPLAY",
      });
      expect(() => runReplayV7(staleReplay)).toThrow(
        expect.objectContaining({ code: "INCOMPATIBLE_REPLAY" }),
      );
    }
    expect(STALE_MISSION_DIAGNOSTIC_V7).toBe(
      "This mission was updated since the game was saved. Start it again from the campaign.",
    );
    expect(REMOVED_MISSION_DIAGNOSTIC_V7).toBe(
      "This mission is no longer in the game. Delete the save and pick a campaign.",
    );
  });
});
