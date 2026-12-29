import type { CityId, PlayerId, UnitId } from "../model/ids";

export const GAME_STATE_SCHEMA_VERSION_7 = 7 as const;
export const COMMAND_SCHEMA_VERSION_7 = 7 as const;
export const EVENT_SCHEMA_VERSION_7 = 7 as const;
export const SAVE_FORMAT_VERSION_7 = 7 as const;
export const REPLAY_FORMAT_VERSION_7 = 7 as const;
export const RULESET_7_ID = "pulp-wars-poc-7r157" as const;
/**
 * Every earlier Ruleset 7 identity, oldest first. Readers report these as
 * incompatible (never invalid). An identity bump must append the outgoing
 * `RULESET_7_ID` here; a unit test pins that this list is gap-free. It must
 * also say what becomes of the matches in progress: one entry in
 * `RULESET_STEPS_V7` (`src/persistence/ruleset-steps-v7.ts`,
 * docs/architecture/SAVES.md).
 */
export const PRIOR_RULESET_7_IDS = Object.freeze([
  "pulp-wars-poc-7",
  "pulp-wars-poc-7r2",
  "pulp-wars-poc-7r3",
  "pulp-wars-poc-7r4",
  "pulp-wars-poc-7r5",
  "pulp-wars-poc-7r6",
  "pulp-wars-poc-7r7",
  "pulp-wars-poc-7r8",
  "pulp-wars-poc-7r9",
  "pulp-wars-poc-7r10",
  "pulp-wars-poc-7r11",
  "pulp-wars-poc-7r12",
  "pulp-wars-poc-7r13",
  "pulp-wars-poc-7r14",
  "pulp-wars-poc-7r15",
  "pulp-wars-poc-7r16",
  "pulp-wars-poc-7r17",
  "pulp-wars-poc-7r18",
  "pulp-wars-poc-7r19",
  "pulp-wars-poc-7r20",
  "pulp-wars-poc-7r21",
  "pulp-wars-poc-7r22",
  "pulp-wars-poc-7r23",
  "pulp-wars-poc-7r24",
  "pulp-wars-poc-7r25",
  "pulp-wars-poc-7r26",
  "pulp-wars-poc-7r27",
  "pulp-wars-poc-7r28",
  "pulp-wars-poc-7r29",
  "pulp-wars-poc-7r30",
  "pulp-wars-poc-7r31",
  "pulp-wars-poc-7r32",
  "pulp-wars-poc-7r33",
  "pulp-wars-poc-7r34",
  "pulp-wars-poc-7r35",
  "pulp-wars-poc-7r36",
  "pulp-wars-poc-7r37",
  "pulp-wars-poc-7r38",
  "pulp-wars-poc-7r39",
  "pulp-wars-poc-7r40",
  "pulp-wars-poc-7r41",
  "pulp-wars-poc-7r42",
  "pulp-wars-poc-7r43",
  "pulp-wars-poc-7r44",
  "pulp-wars-poc-7r45",
  "pulp-wars-poc-7r46",
  "pulp-wars-poc-7r47",
  "pulp-wars-poc-7r48",
  "pulp-wars-poc-7r49",
  "pulp-wars-poc-7r50",
  "pulp-wars-poc-7r51",
  "pulp-wars-poc-7r52",
  "pulp-wars-poc-7r53",
  "pulp-wars-poc-7r54",
  "pulp-wars-poc-7r55",
  "pulp-wars-poc-7r56",
  "pulp-wars-poc-7r57",
  "pulp-wars-poc-7r58",
  "pulp-wars-poc-7r59",
  "pulp-wars-poc-7r60",
  "pulp-wars-poc-7r61",
  "pulp-wars-poc-7r62",
  "pulp-wars-poc-7r63",
  "pulp-wars-poc-7r64",
  "pulp-wars-poc-7r65",
  "pulp-wars-poc-7r66",
  "pulp-wars-poc-7r67",
  "pulp-wars-poc-7r68",
  "pulp-wars-poc-7r69",
  "pulp-wars-poc-7r70",
  "pulp-wars-poc-7r71",
  "pulp-wars-poc-7r72",
  "pulp-wars-poc-7r73",
  "pulp-wars-poc-7r74",
  "pulp-wars-poc-7r75",
  "pulp-wars-poc-7r76",
  "pulp-wars-poc-7r77",
  "pulp-wars-poc-7r78",
  "pulp-wars-poc-7r79",
  "pulp-wars-poc-7r80",
  "pulp-wars-poc-7r81",
  "pulp-wars-poc-7r82",
  "pulp-wars-poc-7r83",
  "pulp-wars-poc-7r84",
  "pulp-wars-poc-7r85",
  "pulp-wars-poc-7r86",
  "pulp-wars-poc-7r87",
  "pulp-wars-poc-7r88",
  "pulp-wars-poc-7r89",
  "pulp-wars-poc-7r90",
  "pulp-wars-poc-7r91",
  "pulp-wars-poc-7r92",
  "pulp-wars-poc-7r93",
  "pulp-wars-poc-7r94",
  "pulp-wars-poc-7r95",
  "pulp-wars-poc-7r96",
  "pulp-wars-poc-7r97",
  "pulp-wars-poc-7r98",
  "pulp-wars-poc-7r99",
  "pulp-wars-poc-7r100",
  "pulp-wars-poc-7r101",
  "pulp-wars-poc-7r102",
  "pulp-wars-poc-7r103",
  "pulp-wars-poc-7r104",
  "pulp-wars-poc-7r105",
  "pulp-wars-poc-7r106",
  "pulp-wars-poc-7r107",
  "pulp-wars-poc-7r108",
  "pulp-wars-poc-7r109",
  "pulp-wars-poc-7r110",
  "pulp-wars-poc-7r111",
  "pulp-wars-poc-7r112",
  "pulp-wars-poc-7r113",
  "pulp-wars-poc-7r114",
  "pulp-wars-poc-7r115",
  "pulp-wars-poc-7r116",
  "pulp-wars-poc-7r117",
  "pulp-wars-poc-7r118",
  "pulp-wars-poc-7r119",
  "pulp-wars-poc-7r120",
  "pulp-wars-poc-7r121",
  "pulp-wars-poc-7r122",
  "pulp-wars-poc-7r123",
  "pulp-wars-poc-7r124",
  "pulp-wars-poc-7r125",
  "pulp-wars-poc-7r126",
  "pulp-wars-poc-7r127",
  "pulp-wars-poc-7r128",
  "pulp-wars-poc-7r129",
  "pulp-wars-poc-7r130",
  "pulp-wars-poc-7r131",
  "pulp-wars-poc-7r132",
  "pulp-wars-poc-7r133",
  "pulp-wars-poc-7r134",
  "pulp-wars-poc-7r135",
  "pulp-wars-poc-7r136",
  "pulp-wars-poc-7r137",
  "pulp-wars-poc-7r138",
  "pulp-wars-poc-7r139",
  "pulp-wars-poc-7r140",
  "pulp-wars-poc-7r141",
  "pulp-wars-poc-7r142",
  "pulp-wars-poc-7r143",
  "pulp-wars-poc-7r144",
  "pulp-wars-poc-7r145",
  "pulp-wars-poc-7r146",
  "pulp-wars-poc-7r147",
  "pulp-wars-poc-7r148",
  "pulp-wars-poc-7r149",
  "pulp-wars-poc-7r150",
  "pulp-wars-poc-7r151",
  "pulp-wars-poc-7r152",
  "pulp-wars-poc-7r153",
  "pulp-wars-poc-7r154",
  "pulp-wars-poc-7r155",
  "pulp-wars-poc-7r156",
] as const);
/**
 * The autosave's key. It names no ruleset (since `pulp_wars-ckkt.2`): a
 * match goes on after a ruleset change, and a build finds a save that a
 * newer one wrote. Never change it.
 */
export const SAVE_STORAGE_KEY_V7 = "pulpWars.save.v7.match" as const;
/**
 * The map generator a setup names (docs/product/RULESET_7_MAP_SCALE.md
 * section 8.8): `V4` is the many-seats generator of `pulp_wars-ykw.3`
 * (capitals in domains, room and village balance, Continents and
 * Archipelago layouts for up to as many seats as there are factions) on top
 * of the village density of `V3` (`pulp_wars-ykw.2`). A setup naming any
 * other revision is invalid.
 */
export const MAP_GENERATION_REVISION_V7 = "REGIONAL_BIOMES_NAVAL_V4" as const;
export type MapGenerationRevisionV7 = typeof MAP_GENERATION_REVISION_V7;
export const FACTION_IDS_V7 = Object.freeze([
  "ORIGINAL",
  "UNDEAD",
  "GOBLIN",
  "DINOSAUR",
  // The Martian revision (docs/product/RULESET_7_MARTIANS.md).
  "MARTIAN",
  // The Ice Folk revision (docs/product/RULESET_7_ICE_FOLK.md).
  "ICE_FOLK",
  // The Dwarf revision (docs/product/RULESET_7_DWARVES.md).
  "DWARF",
  // The Candy revision (docs/product/RULESET_7_CANDY.md).
  "CANDY",
  // The Cultists of the Ancient Ones (docs/product/RULESET_7_CULTISTS.md;
  // registered by `pulp_wars-mch9.3`, offered by `pulp_wars-mch9.20`). The
  // ninth faction, last so that every earlier faction keeps its ordinal.
  "CULT",
] as const);
/**
 * The registered factions the browser does not offer. A hidden faction is a
 * full engine registration: a headless or test setup may name it, and a
 * state that holds it loads, plays, saves, and is drawn. What leaves it out
 * is everything a player picks or browses factions from: the setup screen
 * and its opponent counts, the tribe grid, the campaign roster, the title
 * scene, and the Gallery.
 *
 * Empty since `pulp_wars-mch9.20` offered the Cultists (who were hidden from
 * their registration, `pulp_wars-mch9.3`, until their AI, interface, and art
 * were done). The list stays as the one switch a later faction is registered
 * behind.
 */
export const HIDDEN_FACTION_IDS_V7: readonly FactionIdV7[] = Object.freeze([]);
/**
 * The factions the browser offers, in registration order: every registered
 * faction that is not hidden ({@link HIDDEN_FACTION_IDS_V7}).
 */
export const OFFERED_FACTION_IDS_V7: readonly FactionIdV7[] = Object.freeze(
  FACTION_IDS_V7.filter((faction) => !HIDDEN_FACTION_IDS_V7.includes(faction)),
);
export const FACTION_TREE_IDS_V7 = Object.freeze([
  "ORIGINAL_BASELINE_V5",
  "UNDEAD_BASELINE_V1",
  "GOBLIN_BASELINE_V1",
  "DINOSAUR_BASELINE_V1",
  "MARTIAN_BASELINE_V1",
  "ICE_FOLK_BASELINE_V1",
  "DWARF_BASELINE_V1",
  "CANDY_BASELINE_V1",
  "CULT_BASELINE_V1",
] as const);
export const TERRAIN_IDS_V7 = Object.freeze([
  "GRASS",
  "FOREST",
  "MOUNTAIN",
  "SHALLOW_WATER",
  "DEEP_WATER",
  // The Rift (docs/product/RULESET_7_RIFT.md): land that only flyers stand on.
  "RIFT",
] as const);
export const BIOME_IDS_V7 = Object.freeze([
  "PLAINS",
  "WOODLAND",
  "HIGHLANDS",
] as const);
export const RESOURCE_IDS_V7 = Object.freeze([
  "FRUIT",
  "FERTILE_GROUND",
  "GAME",
  "ORE",
  "FISH",
  "PEARLS",
] as const);
export const IMPROVEMENT_IDS_V7 = Object.freeze([
  "FARM",
  "LUMBER_CAMP",
  "MINE",
  "WINDMILL",
  "SAWMILL",
  "FORGE",
  "WORKSHOP",
  "MARKET",
  "MONUMENT",
  "PORT",
  "SHIPYARD",
  // The frozen sea redesign (docs/product/RULESET_7_ICE_REDESIGN.md section
  // 2.6): the Ice Folk Fishing Hole on their ice (last, so no earlier
  // improvement moves).
  "FISHING_HOLE",
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137,
  // docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.4): the Ice
  // Fortress, a Fishing Hole upgraded in place (appended).
  "ICE_FORTRESS",
] as const);
export const ACHIEVEMENT_IDS_V7 = Object.freeze([
  "EXPLORER",
  "ENGINEER",
  "MUSTER",
  // Revision 21 (docs/product/RULESET_7_REVISION_21_ACHIEVEMENTS.md).
  "CONQUEROR",
  "LAND_BARON",
  "SEA_DOG",
  "SLAYER",
] as const);
export const UNIT_ROLE_IDS_V7 = Object.freeze([
  "FIGHTER",
  "RAIDER",
  "MARKSMAN",
  "GUARD",
  "CAPTAIN",
  "CATAPULT",
  "KNIGHT",
  "JUGGERNAUT",
  "PATROL_BOAT",
  "BATTLESHIP",
  // The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 5.1).
  "SUBMARINE",
  // Tuning 5 (`pulp_wars-w49.4`): the Human heavy line unit, last so that
  // every earlier role keeps its ordinal. Only the Human tree unlocks it.
  "SWORDSMAN",
] as const);
/**
 * The naval branch (section 6): the ship roles, in role order. A unit has
 * one of them exactly when its form is `NAVAL`; every rule that names
 * "naval units" covers all three.
 */
export const NAVAL_ROLE_IDS_V7 = Object.freeze([
  "PATROL_BOAT",
  "BATTLESHIP",
  "SUBMARINE",
] as const);
export type NavalRoleIdV7 = (typeof NAVAL_ROLE_IDS_V7)[number];
/** Whether `role` is a ship role ({@link NAVAL_ROLE_IDS_V7}). */
export function isNavalRoleV7(role: unknown): role is NavalRoleIdV7 {
  return NAVAL_ROLE_IDS_V7.includes(role as NavalRoleIdV7);
}
/**
 * The Cultists (`pulp_wars-mch9.3`, docs/product/RULESET_7_CULTISTS.md
 * section 4.2): the IDs of the Cult's summoned units, in the frozen order:
 * the Horror, the Herald, and the wild Tentacle. They are never trained,
 * hired, found, or rewarded, so they are **not** `UNIT_ROLE_IDS_V7` entries:
 * no faction's role table has a slot for them, no setup, Showcase, Gallery
 * role row, or training list reads them, and no unit in a state carries one
 * yet. Their numbers are registered in `CULT_SUMMONED_ROLE_RULES_V7`
 * (src/engine/rules/ruleset-v7.ts); the beads that put them on the board
 * (`pulp_wars-mch9.5`, `.6`, `.7`, `.8`) add the state that names a unit's
 * summoned role, as the neutral registration names a breed.
 */
export const SUMMONED_ROLE_IDS_V7 = Object.freeze([
  "HORROR",
  "HERALD",
  "TENTACLE",
  // The Cult redesign (`pulp_wars-mch9.36`, RULESET_7_CULT_REDESIGN.md
  // section 7.3): the Imp, a Summoner's cheap summon (Brood, Swarm).
  "IMP",
  // The Cult redesign (`pulp_wars-mch9.37`, section 7.4): the Gibbering
  // Mass, the Cult's defender (Doorstep, Drag).
  "MASS",
] as const);
export type SummonedRoleIdV7 = (typeof SUMMONED_ROLE_IDS_V7)[number];
/**
 * The Cult redesign (`pulp_wars-mch9.36`, RULESET_7_CULT_REDESIGN.md
 * section 7.1): the daemons a `SUMMON` may name, in the frozen order (the
 * order the command list offers them in): the Imp (no helper), the Horror
 * (a helper), and (`pulp_wars-mch9.37`, section 7.4) the Gibbering Mass (a
 * helper, with Gibbering Masses). The Herald comes by the Great Summoning.
 */
export const SUMMON_DAEMONS_V7 = Object.freeze([
  "IMP",
  "HORROR",
  "MASS",
] as const);
export type SummonDaemonV7 = (typeof SUMMON_DAEMONS_V7)[number];
/**
 * The Cultists (`pulp_wars-mch9.7`, docs/product/RULESET_7_CULTISTS.md
 * section 7.2): the rites that take a turn, in the frozen order: Star-fall
 * (a Stargazer leads it) and the Great Summoning (a Summoner leads it).
 * Summon a Horror is instant and is its own command (`SUMMON`).
 */
export const RITUAL_KINDS_V7 = Object.freeze([
  "STARFALL",
  "GREAT_SUMMONING",
] as const);
export type RitualKindV7 = (typeof RITUAL_KINDS_V7)[number];
export const TECHNOLOGY_IDS_V7 = Object.freeze([
  "GATHERING",
  "FARMING",
  "MILLING",
  "ADMINISTRATION",
  "PLANNING",
  "HUNTING",
  "FORESTRY",
  "SAWMILLING",
  "MARKSMANSHIP",
  "FIELDCRAFT",
  "SCOUTING",
  "ROADS",
  "COMMERCE",
  "RAIDING",
  "CHIVALRY",
  "DRILL",
  "ENGINEERING",
  "METALLURGY",
  "FORTIFICATION",
  "EXPLOSIVES",
  "SHORECRAFT",
  "NAVIGATION",
  "NAVAL_ENGINEERING",
  // The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 2).
  "SEAMANSHIP",
  "SUBMERSIBLES",
] as const);
export const COMMAND_KIND_ORDER_V7 = Object.freeze([
  "MOVE",
  "ATTACK",
  // (The naval branch's `BOARD`, section 4.2, retired with
  // `pulp_wars-3u8d`, 7r131: a ship's `ATTACK` on a ship it may board
  // boards it.)
  "RALLY",
  "TEND_WOUNDED",
  "RAISE_DEAD",
  "DEVOUR",
  "WAIL",
  "KABOOM",
  "HATCH",
  // The Martian revision: Saucer, Brain, and Mothership primary actions.
  "BEAM_DOWN",
  "MIND_CONTROL",
  "TRACTOR_BEAM",
  // The Ice Folk revision: the Ice Witch's Cold Snap. (The Sled's
  // `THROW_BOLAS` and the frozen sea's `FREEZE` retired with the one Freeze
  // effect, `pulp_wars-xv0t`, 7r133: the later kinds' ordinals moved.)
  "COLD_SNAP",
  // The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.9): any
  // other faction's unit or ship breaks the ice next to it.
  "CRACK_ICE",
  // The Dwarf revision: the Steam Mole's Tunnel, the Gyrocopter's bombing
  // run, and the Engineer's Assemble.
  "TUNNEL",
  "BOMB_RUN",
  "ASSEMBLE",
  // Dwarf crowd control (`pulp_wars-w49.33`): the Whirligig's Whirl, the
  // Engineer's Barricade, and an attack on a Barricade (any faction).
  "WHIRL",
  "BUILD_BARRICADE",
  "ATTACK_BARRICADE",
  // The Candy revision: Sugar Rush, the Confectioner's Re-bake, and the
  // Gumball Gunner's Sugar Toss.
  "SUGAR_RUSH",
  "REBAKE",
  "SUGAR_TOSS",
  // Map curiosities round 2 (section 30.1): a unit on the Wishing Well
  // tosses a Coin.
  "TOSS_COIN",
  // The Candy redesign (docs/product/RULESET_7_CANDY_REDESIGN.md section
  // 8.2): the Confectioner's Top-Up, with the other Candy commands.
  "TOP_UP",
  // (`RECOVER` retired with `pulp_wars-3u8d`, 7r131: a unit recovers idle
  // at End Turn.) The giants' signatures (docs/product/RULESET_7_GIANTS.md
  // sections 6.2, 6.3, 6.4, and 6.8): the Troll's Goblin Toss, the
  // Brontosaurus's Thunder Stomp, and the Gingerbread Giant's Break Off
  // (after RECOVER's old place, so no pinned neighbour of the earlier
  // revisions moved). The Abomination's `SWALLOW` retired with
  // `pulp_wars-3u8d` (7r131): its `ATTACK` on a unit it may swallow
  // swallows it.
  "TOSS",
  "STOMP",
  "BREAK_OFF",
  // Ice Folk Freeze (`pulp_wars-w49.37`): the Mammoth's Stampede (after the
  // giants' block, so no pinned neighbour of the earlier revisions moves).
  // The Ice Witch's `FROST_BOLT` retired with `pulp_wars-xv0t` (7r133).
  "STAMPEDE",
  // The Cultists (`pulp_wars-mch9.4`, docs/product/RULESET_7_CULTISTS.md
  // sections 5.1 and 5.2): the Summoner's Sacrifice and Seize (after the
  // Ice Folk Freeze block, so no earlier kind moves).
  "SACRIFICE",
  "SEIZE",
  // The Cultists (`pulp_wars-mch9.5`, sections 6.1, 6.2, 8.4, and 8.5):
  // Summon a Horror, Channel, Anchor, and Boo! (Behold! was a command
  // until the Cult redesign made it an aura, `pulp_wars-mch9.33`).
  "SUMMON",
  "CHANNEL",
  "ANCHOR",
  "BOO",
  // The Cultists (`pulp_wars-mch9.7`, sections 7 and 8.6): a ritual begun
  // (Star-fall, the Great Summoning) and the Herald's Proclaim.
  "BEGIN_RITUAL",
  "PROCLAIM",
  // The Cultists (`pulp_wars-mch9.8`, section 9): the Familiar's
  // Switcheroo and the Summoner's Tentacle (the Caller's, and the Chosen's
  // Pick Me!, before the Cult redesign, `pulp_wars-mch9.31`). The Hexer's
  // `RIBBIT` retired with `pulp_wars-n5fa` (7r130): its attack frogs.
  "SWITCHEROO",
  "TENTACLE",
  // The Cult redesign (`pulp_wars-mch9.34`, RULESET_7_CULT_REDESIGN.md
  // section 8.2): a robed cultist joins a pending Star-fall's chant.
  "JOIN_CHANT",
  // Map curiosities round 3 (`pulp_wars-737.20`,
  // RULESET_7_CURIOSITIES_ROUND_3.md sections 4.1 and 5.1): a unit on the
  // Tesla Tower zaps an enemy; a unit on the Moon Gun is fired.
  "ZAP",
  "FIRE_MOON_GUN",
  "CAPTURE",
  "PROMOTE",
  "PILLAGE",
  "DISBAND",
  "WAIT",
  "RESEARCH",
  "HARVEST_FISH",
  "GATHER_PEARLS",
  "HARVEST_FRUIT",
  "HUNT_GAME",
  "BUILD_FARM",
  "BUILD_LUMBER_CAMP",
  // The frozen sea redesign (section 2.6): the Ice Folk Fishing Hole.
  "BUILD_FISHING_HOLE",
  "BUILD_MINE",
  "BUILD_WINDMILL",
  "BUILD_SAWMILL",
  "BUILD_FORGE",
  "BUILD_WORKSHOP",
  "BUILD_MARKET",
  "BUILD_MONUMENT",
  "BUILD_PORT",
  "BUILD_SHIPYARD",
  "CLEAR_FOREST",
  "REPLANT_FOREST",
  "CULTIVATE_FOREST",
  "BLAST_MOUNTAIN",
  "BUILD_ROAD",
  "REDEVELOP",
  "LAND_GRANT",
  "TRAIN",
  "TRAIN_NAVAL",
  // Tuning 3 (`pulp_wars-w49.3`): Commerce, hiring at a Market.
  "HIRE",
  "LAY_EGG",
  // The Cultists (section 5.3): a Cult city's Offering, with the other city
  // actions.
  "OFFERING",
  "BUILD_FIELD_DEFENSE",
  "DISEMBARK",
  "CHOOSE_CITY_REWARD",
  "END_TURN",
  // The Mothership redesign (`pulp_wars-ewpj`, 7r108) appended the
  // Mothership's `MASS_BEAM_DOWN` here; it retired with `pulp_wars-eg3k`
  // (7r146), when the Mothership's Beam Down became `BEAM_DOWN`. Kinds
  // appended after End Turn keep their order among themselves, and an
  // offered command list still ends with End Turn (`compareCommandsV7`).
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): the Ice Folk Ice
  // Fortress, appended so no earlier kind's position (read by the Normal
  // AI's tie-break and every pinned command surface) moves.
  "BUILD_ICE_FORTRESS",
  // The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): the Ice Witch's Snow
  // Balm, appended for the same reason.
  "SNOW_BALM",
  // The Heal button (`pulp_wars-6y2r`, 7r143): a wounded unit that would
  // recover idle heals now and ends its turn, appended for the same reason.
  "HEAL",
] as const);
export const REWARD_IDS_V7 = Object.freeze([
  "SURVEY",
  "STOCKPILE",
  "WALLS",
  "MILITIA",
  "BOOM",
  "TREASURY_6",
  "JUGGERNAUT",
  "TREASURY",
  // Tuning 4 (`pulp_wars-w49.3`): +1 unit capacity in the city. Last, so
  // the ordinals of the older rewards (AI tie-breaks) do not move. No
  // longer offered since the reward ladder rework (`pulp_wars-zypi`); a
  // record that holds it keeps its effect.
  "BARRACKS",
  // The reward ladder rework (`pulp_wars-zypi`): +1 Coin of the city's
  // income every turn, for good (a record that travels with the city).
  "ECONOMIC_MIRACLE",
] as const);
export const CARDINAL_DIRECTION_ORDER_V7 = Object.freeze([
  "NORTH",
  "EAST",
  "SOUTH",
  "WEST",
] as const);
export const DOMAIN_EVENT_KIND_ORDER_V7 = Object.freeze([
  "TURN_STARTED",
  "PLAGUE_DAMAGED",
  "PLAGUE_SPREAD",
  "PLAGUE_EXPIRED",
  "WINDMILL_HEALING_RESOLVED",
  // Map curiosities (docs/product/RULESET_7_MAP_CURIOSITIES.md section 5):
  // a unit standing on a Fountain of Youth healed at its owner's Start Turn.
  "FOUNTAIN_HEALED",
  "UNITS_REGENERATED",
  // Map curiosities (section 8.5): a Monster regenerated at the end of the
  // neutral turn.
  "MONSTER_REGENERATED",
  "SHIELDS_RECHARGED",
  "INCOME_AWARDED",
  // Map curiosities round 3 (section 6.2): an owned Gold Claim paid its
  // owner at Start Turn, right after the income.
  "GOLD_CLAIM_PAID",
  // The Candy revision: the Crash step and the Crumbs countdown of an End
  // Turn.
  "UNITS_CRASHED",
  "CRUMBS_STALE",
  "INCOME_PREVIEWED",
  "TURN_ENDED",
  // Map curiosities (section 8.5): the neutral turn after the last seat's
  // turn of a round, inside the END_TURN that wraps the round.
  "NEUTRAL_TURN_STARTED",
  "NEUTRAL_TURN_ENDED",
  "TECH_RESEARCHED",
  // Map curiosities round 3 (section 7.2): the Lost Expedition's notes made
  // a research free and left the board.
  "EXPEDITION_NOTES_USED",
  "FISH_HARVESTED",
  "PEARLS_GATHERED",
  "PORT_BUILT",
  "SHIPYARD_BUILT",
  "PORT_BLOCKADE_CHANGED",
  "SEA_NETWORK_CHANGED",
  "FRUIT_HARVESTED",
  "GAME_HUNTED",
  "ECONOMIC_BUILDING_BUILT",
  "ECONOMIC_BUILDING_REMOVED",
  "FOREST_CLEARED",
  "FOREST_REPLANTED",
  "FOREST_CULTIVATED",
  "MOUNTAIN_BLASTED",
  "ROAD_BUILT",
  "FIELD_DEFENSE_BUILT",
  "FIELD_DEFENSE_DESTROYED",
  // Dwarf crowd control (`pulp_wars-w49.33`): an Engineer built or repaired
  // a Barricade.
  "BARRICADE_BUILT",
  "BARRICADE_REPAIRED",
  "LAND_GRANTED",
  "CITY_ECONOMY_CHANGED",
  "CITY_LEVELED_UP",
  "CITY_REWARD_QUEUED",
  "CITY_REWARD_CHOSEN",
  "CITY_REWARD_AUTOMATICALLY_GRANTED",
  "CITY_TERRITORY_EXPANDED",
  "ACHIEVEMENT_UNLOCKED",
  "MONUMENT_BUILT",
  "UNIT_TRAINED",
  // The Dwarf revision: an Engineer assembled a Clockwork Gunner.
  "UNIT_ASSEMBLED",
  // The Candy revision: a Confectioner re-baked a unit from its Crumbs.
  "UNIT_REBAKED",
  "NAVAL_UNIT_TRAINED",
  "EGG_LAID",
  "EGG_HATCHED",
  "UNIT_EMBARKED",
  "UNIT_DISEMBARKED",
  "UNIT_BEAMED",
  // Map curiosities round 3 (section 5.2): a unit fired from the Moon Gun.
  "MOON_GUN_FIRED",
  "UNIT_REWARD_GRANTED",
  "UNIT_SPAWN_DISPLACED",
  "UNITS_RALLIED",
  // Ice Folk Freeze (`pulp_wars-w49.37`): a Cold Snap, a Cold Wake, a
  // Snowball, Frost Breath, or Frostbite froze units (the Ice Folk
  // revision's `UNITS_CHILLED`, in its place; Black Ice until 7r137).
  "UNITS_FROZEN",
  // The one Freeze effect (`pulp_wars-xv0t`, 7r133): a Cold Snap, a Cold
  // Wake, or a border freeze made ice or laid Snow (`WATER_FROZEN` before,
  // in its place). (`ICE_MELTED` and `UNITS_CRUSHED` went with Icebound,
  // `pulp_wars-s55m.1`.)
  "TILES_FROZEN",
  // The frozen sea redesign (section 2.9): a Crack Ice broke a tile (one
  // Crack breaks any ice since `pulp_wars-tzk6`, 7r137: no cracked state).
  "ICE_CRACKED",
  // The Candy revision: a unit went on a Sugar Rush.
  "UNIT_SUGAR_RUSHED",
  "WOUNDED_TENDED",
  // The Candy revision: a Gumball Gunner's Sugar Toss.
  "SUGAR_TOSSED",
  // The Candy redesign (section 8.2): a Confectioner's Top-Up.
  "UNIT_TOPPED_UP",
  "DEAD_RAISED",
  "GRAVE_DEVOURED",
  "UNIT_PUSHED",
  "UNIT_PULLED",
  // The Dwarf revision: a Steam Mole tunnelled; a burrowed Mole surfaced.
  "UNIT_TUNNELLED",
  "UNIT_SURFACED",
  // The giants' signatures (docs/product/RULESET_7_GIANTS.md section 8),
  // in one block (no pinned neighbour moves): a Troll threw a Goblin; a
  // Juggernaut's crush; razed Walls; a Thunder Stomp; an Overstride's
  // trample; a Swallow, the Start Turn digest, the Zombie spat out, and a
  // held victim back on the board; a Break Off.
  "GOBLIN_TOSSED",
  "UNIT_CRUSHED",
  "WALLS_DESTROYED",
  "THUNDER_STOMP",
  "UNITS_TRAMPLED",
  "UNIT_SWALLOWED",
  "UNIT_DIGESTED",
  "UNIT_REGURGITATED",
  "SWALLOWED_UNIT_RELEASED",
  "GIANT_BROKE_OFF",
  // Ice Folk Freeze (`pulp_wars-w49.37`): a Mammoth's Stampede.
  "MAMMOTH_STAMPEDED",
  "UNIT_MOVED",
  // Map curiosities round 2 (section 28.4): a Dimensional Gate displaced an
  // occupant, carried a unit to its partner, or was blocked.
  "GATE_DISPLACED",
  "GATE_TRAVERSED",
  "GATE_BLOCKED",
  "UNIT_MOVE_INTERRUPTED",
  // The Candy revision: a hostile unit ended its Move on Crumbs.
  "CRUMBS_EATEN",
  // The Candy redesign (section 7.2): a Donut Racer's Glaze Trail.
  "TILES_GLAZED",
  "TILES_REVEALED",
  "COMBAT_RESOLVED",
  // Map curiosities round 3 (section 4.2): a unit on the Tesla Tower zapped
  // an enemy.
  "TESLA_ZAPPED",
  // The Dwarf revision: a Gyrocopter's bombing run.
  "UNIT_BOMBED",
  // Dwarf crowd control: a Whirligig's Whirl; an attack on a Barricade.
  "WHIRL_RESOLVED",
  "BARRICADE_ATTACKED",
  // The Candy redesign (sections 7.1, 7.3, 7.7, and 7.8): Sticky Toffee,
  // Toothache, a Gumball Gunner's Ricochet, and a Chocolate Bunny's Thump.
  "UNIT_STUCK",
  "TOOTHACHE_GIVEN",
  "RICOCHETED",
  "THUMPED",
  "WAIL_RESOLVED",
  "EXPLOSION_RESOLVED",
  "IMPROVEMENT_PILLAGED",
  "UNIT_DISBANDED",
  // The Cultists (`pulp_wars-mch9.4`, RULESET_7_CULTISTS.md sections 3 and
  // 5): a Summoner sacrificed an own unit or seized a broken enemy (its
  // `UNIT_DIED` cause `SACRIFICED` follows); a city made an Offering; a
  // seat gained Favour.
  "UNIT_SACRIFICED",
  "UNIT_SEIZED",
  "OFFERING_MADE",
  "FAVOUR_GAINED",
  // The Cultists (`pulp_wars-mch9.5`, sections 6 and 8): Favour spent on a
  // summoning; a Horror summoned; a strand formed and broken; a grip made
  // and broken; a Horror's Boo!; and a daemon whose channel failed at its
  // seat's Start Turn. (An idol raised and dropped, until the Cult
  // redesign made Behold! a lasting aura, `pulp_wars-mch9.33`.)
  "FAVOUR_SPENT",
  "DAEMON_SUMMONED",
  "STRAND_FORMED",
  "STRAND_BROKEN",
  "ANCHOR_GRIPPED",
  "ANCHOR_BROKEN",
  "UNITS_SCARED",
  "DAEMON_UNBOUND",
  // The Cultists (`pulp_wars-mch9.6`, section 6.5): an Unbound daemon was
  // bound again by a Cult seat.
  "DAEMON_BOUND",
  // The Cultists (`pulp_wars-mch9.7`, sections 7 and 8.6): a ritual begun,
  // a participant that left it, a ritual that fizzled, a star that fell, a
  // unit the Great Summoning consumed, the Herald's arrival, and a city
  // Cowed by a Proclaim.
  "RITUAL_BEGUN",
  // The Cult redesign (`pulp_wars-mch9.34`, section 8.2): a cultist joined
  // a pending Star-fall's chant.
  "CHANT_JOINED",
  // `pulp_wars-mch9.61`: a joiner given another order left the chant.
  "CHANT_LEFT",
  "RITUAL_DISRUPTED",
  "RITUAL_FIZZLED",
  "STAR_FELL",
  "UNIT_CONSUMED",
  "HERALD_ARRIVED",
  "CITY_COWED",
  // The Cultists (`pulp_wars-mch9.8`, section 9): a unit turned into a
  // frog, two units swapped, and a Tentacle that rose, grabbed a unit, or
  // sank. (`PICK_ME_SHOUTED` retired with the Chosen, `pulp_wars-mch9.31`.)
  "UNIT_FROGGED",
  "UNITS_SWAPPED",
  "TENTACLE_ROSE",
  "UNIT_GRABBED",
  "TENTACLE_SANK",
  "SPOILS_AWARDED",
  "PLUNDER_AWARDED",
  // Map curiosities (section 8.7): the bounty for killing a Monster.
  "MONSTER_BOUNTY_AWARDED",
  // The Ledger (`pulp_wars-v0uy`, 7r155): a unit's debt to a Dwarf seat was
  // collected; a unit that killed a Dwarf seat's unit opened (or added to)
  // one.
  "BLOOD_DEBT_COLLECTED",
  "BLOOD_DEBT_OPENED",
  "UNIT_RECOVERED",
  "UNIT_WAITED",
  // Map curiosities round 2 (section 30.2): a Coin tossed into the Well.
  "COIN_TOSSED",
  // Map curiosities (section 6): a Move ended on a Shrine promoted the unit.
  "SHRINE_CLAIMED",
  // Map curiosities round 3 (sections 6.1 and 7.1): a Move ended on the
  // Gold Claim staked it; a Move ended on the Lost Expedition found it.
  "GOLD_CLAIM_STAKED",
  "EXPEDITION_FOUND",
  "UNIT_PROMOTED",
  "UNIT_GREW",
  "UNIT_DIED",
  "UNIT_INFECTED",
  "UNIT_MIND_CONTROLLED",
  // The naval branch (section 4.2): a ship boarded an enemy ship.
  "SHIP_BOARDED",
  // The Mind Control revision (section 6).
  "UNIT_RELEASED",
  "GRAVE_CREATED",
  // The Candy revision: a fallen Candy unit left Crumbs.
  "CRUMBS_LEFT",
  "BITTEN_UNIT_RISEN",
  // The ninth unit (`pulp_wars-w49.17`, 7r55): a Wight climbed out of its
  // own Grave at its owner's Start Turn.
  "WIGHT_RISEN",
  "PLAGUE_CLEARED",
  "CITY_CAPTURED",
  "TREASURE_CAPTURED",
  // Map curiosities (section 7): an afloat unit salvaged a Sunken Wreck.
  "WRECK_SALVAGED",
  "PLAYER_ELIMINATED",
  // Mission objectives (`pulp_wars-v642.1`, 7r82): a unit of a mission's
  // reinforcements arrived at its seat's Start Turn.
  "REINFORCEMENT_ARRIVED",
  "MATCH_ENDED",
] as const);
export const PLAYER_EVENT_KIND_ORDER_V7 = Object.freeze([
  ...DOMAIN_EVENT_KIND_ORDER_V7,
  "COMBAT_SPLASH_DAMAGE",
  "UNIT_REVEALED",
  "UNIT_CONCEALED",
] as const);

export type RulesetIdV7 = typeof RULESET_7_ID;
export type FactionIdV7 = (typeof FACTION_IDS_V7)[number];
export type FactionTreeIdV7 = (typeof FACTION_TREE_IDS_V7)[number];
export type TerrainIdV7 = (typeof TERRAIN_IDS_V7)[number];
export type BiomeIdV7 = (typeof BIOME_IDS_V7)[number];
export type ResourceIdV7 = (typeof RESOURCE_IDS_V7)[number];
export type ImprovementIdV7 = (typeof IMPROVEMENT_IDS_V7)[number];
export type AchievementIdV7 = (typeof ACHIEVEMENT_IDS_V7)[number];
export type UnitRoleIdV7 = (typeof UNIT_ROLE_IDS_V7)[number];
export type TechnologyIdV7 = (typeof TECHNOLOGY_IDS_V7)[number];
export type CommandKindV7 = (typeof COMMAND_KIND_ORDER_V7)[number];
export type RewardIdV7 = (typeof REWARD_IDS_V7)[number];
export type DomainEventKindV7 = (typeof DOMAIN_EVENT_KIND_ORDER_V7)[number];
export type BoardSizeV7 = 11 | 14 | 16 | 20 | 25;
/**
 * The AI seats of a match: 1 to `FACTION_IDS_V7.length - 1`
 * (docs/product/RULESET_7_MAP_SCALE.md section 6.1). The upper bound follows
 * the faction registry, so the type is a number and
 * `validateMatchSetupV7` holds the range.
 */
export type AiCountV7 = number;
/**
 * The seat colours (map scale section 8.6), stored and never shown: owner
 * colours are the factions'. The human seat takes the setup's colour and the
 * AI seats the others in this order. There are at least as many as
 * factions (a unit test holds it).
 */
export const PLAYER_COLORS_V7 = Object.freeze([
  "CORAL",
  "TEAL",
  "GOLD",
  "VIOLET",
  "SKY",
  "LIME",
  "ROSE",
  "SLATE",
  "AMBER",
] as const);
export type PlayerColorV7 = (typeof PLAYER_COLORS_V7)[number];
/**
 * The five generated map types, plus the revision-18 fixed `SHOWCASE` board
 * (16 x 16, three developed cities and one unit of every role per seat) and
 * the authored `MISSION` board (docs/product/CAMPAIGN.md section 2), built
 * from the registered mission that `MatchSetupV7.mission` names.
 */
export type MapTypeV7 =
  | "DRY_LAND"
  | "PANGEA"
  // `pulp_wars-muq2` (7r147, map scale section 5.9): one landmass cut by
  // deep sea inlets.
  | "FJORDS"
  | "CONTINENTS"
  | "ARCHIPELAGO"
  | "LAKES"
  | "SHOWCASE"
  | "MISSION";

/**
 * The mission of a `MISSION` setup (docs/product/CAMPAIGN.md section 2.4):
 * a registered mission ID and its current revision.
 */
export interface MissionRefV7 {
  readonly id: string;
  readonly revision: number;
}

export interface CoordV7 {
  readonly x: number;
  readonly y: number;
}

export interface MatchSetupV7 {
  readonly rulesetId: RulesetIdV7;
  readonly seed: number;
  readonly width: BoardSizeV7;
  readonly height: BoardSizeV7;
  readonly aiCount: AiCountV7;
  /**
   * The difficulty named at setup (`pulp_wars-2yc.69`, skirmish stars):
   * `NORMAL` on every setup made before the levels, every Showcase and
   * mission, and every setup whose head start was set by hand; `HARD`,
   * `HARDER`, or `BRUTAL` only with exactly that level's AI head start on
   * this board ({@link aiHeadStart}, `difficultyHeadStartCoinsV7`). `EASY`
   * (`pulp_wars-q6cc`) on any setup without a head start, missions and the
   * Showcase included. No rule reads it; the AI reads `EASY` (its AI seats
   * play the Easy personality, `src/ai/v7-personality.ts`), and the star
   * grade reads it through `matchDifficultyV7`, which reads a `NORMAL`
   * setup's level back from its head start.
   */
  readonly aiDifficulty: DifficultyV7;
  readonly aiMode: "RIVAL" | "COOPERATIVE";
  readonly humanColor: PlayerColorV7;
  readonly factions: readonly FactionIdV7[];
  readonly mapType: MapTypeV7;
  readonly mapGenerationRevision: MapGenerationRevisionV7;
  /**
   * Headless and test only (docs/architecture/HEADLESS_SIMULATION.md): when
   * present (always `true`), two or more seats may play the same faction,
   * which the unique-factions rule otherwise refuses
   * (docs/product/RULESET_7_UNIQUE_FACTIONS.md). The browser never sets it
   * and refuses to launch or resume a setup that carries it.
   */
  readonly allowDuplicateFactions?: true;
  /**
   * Present exactly on a `MISSION` setup (docs/product/CAMPAIGN.md section
   * 2.4): the registered mission whose definition builds the board.
   */
  readonly mission?: MissionRefV7;
  /**
   * Map curiosities (docs/product/RULESET_7_MAP_CURIOSITIES.md section 3):
   * whether map generation places the rare neutral curiosities. A required
   * key; the setup screen and the headless CLI default it to `true`. The
   * Showcase and mission boards never have curiosities, and a `MISSION`
   * setup always carries `false`.
   */
  readonly curiosities: boolean;
  /**
   * Score and modes (docs/product/RULESET_7_SCORE_AND_STARS.md section 4.3):
   * `DOMINATION` (play until every rival is eliminated) or `PERFECTION`
   * (`PERFECTION_ROUNDS_V7` rounds, the highest score wins). Every new
   * setup the headless CLI and text play make writes it; a setup without
   * the key (a save, replay, mission, or fixture made before the modes) is
   * a `DOMINATION` setup and keeps its exact shape. A `SHOWCASE` or
   * `MISSION` setup is never `PERFECTION`. Read it with
   * {@link gameModeOfV7}.
   */
  readonly gameMode?: GameModeV7;
  /**
   * AI head start (`pulp_wars-w49.39`, docs/product/RULESET_7_CURRENT.md):
   * what every AI seat (every seat but seat 0) starts ahead with. An
   * optional key: a setup without it has no head start and keeps its exact
   * shape; a setup never carries an empty head start. Today it holds only
   * `coins` (extra starting Coins); further kinds (technology, starting
   * cities: `pulp_wars-w49.7`) join it as further keys. A `SHOWCASE` or
   * `MISSION` setup never has one. Read the Coins with
   * {@link aiHeadStartCoinsV7}.
   */
  readonly aiHeadStart?: AiHeadStartV7;
  /**
   * Regular or custom game (`pulp_wars-2yc.103`,
   * docs/product/RULESET_7_SCORE_AND_STARS.md section 5.8): `REGULAR` when
   * the new-game screen launched it with only the quick choices (mode,
   * tribe, opponents, difficulty) and every other option at its default,
   * `CUSTOM` when anything under Custom game was changed. Only a regular
   * game earns tribe stars. An optional key: a setup without it (a save,
   * replay or fixture made before the kinds, a headless setup) keeps its
   * exact shape and is read with `gameKindOfV7`
   * (`src/engine/v7/game-kind.ts`), which derives the kind from the setup.
   * Never `REGULAR` on the Showcase, a mission, or a mirror setup; never on
   * a mission at all. Nothing in play reads it.
   */
  readonly gameKind?: GameKindV7;
  /**
   * Online multiplayer (`pulp_wars-eqc6.1`, `pulp-wars-poc-7r120`,
   * docs/MULTIPLAYER.md): the seats people play, ascending, seat 0 first
   * and at least two of them. Every other seat is an AI seat. An optional
   * key: a setup without it has exactly one human seat, seat 0, and keeps
   * its exact shape. `aiCount` stays the number of seats after seat 0 (the
   * second human counts), so the board, seat, and faction checks are
   * unchanged. Only a generated map takes it: never the Showcase, a
   * mission, or a mirror setup, and a setup with it is never a Regular
   * game. The seats it names start as `HUMAN` players, never get the AI
   * head start or the Easy personality, are never Cooperative allies of
   * the AI seats, and the match ends when no human seat is left or one
   * seat stands (docs/product/RULESET_7_CURRENT.md section 2.8). Read it
   * with {@link humanSeatsOfV7}.
   */
  readonly humanSeats?: readonly number[];
}

/** The human seats of a setup without `humanSeats`: seat 0 alone. */
export const SOLO_HUMAN_SEATS_V7: readonly number[] = Object.freeze([0]);

/**
 * The seats people play (`MatchSetupV7.humanSeats`): seat 0 alone on every
 * setup without the key.
 */
export function humanSeatsOfV7(
  setup: Pick<MatchSetupV7, "humanSeats">,
): readonly number[] {
  return setup.humanSeats ?? SOLO_HUMAN_SEATS_V7;
}

/** Whether a person plays this seat (seat 0 on a setup without `humanSeats`). */
export function isHumanSeatV7(
  setup: Pick<MatchSetupV7, "humanSeats">,
  seat: number,
): boolean {
  return humanSeatsOfV7(setup).includes(seat);
}

/**
 * Whether a person plays this player (a seat's player ID is its seat number
 * plus 1; the neutral owner and unknown IDs are no human seat).
 */
export function isHumanPlayerIdV7(
  setup: Pick<MatchSetupV7, "humanSeats">,
  playerId: number,
): boolean {
  return isHumanSeatV7(setup, playerId - 1);
}

/**
 * Regular or custom game (`pulp_wars-2yc.103`): only a regular game earns
 * tribe stars (and, later, a leaderboard place).
 */
export const GAME_KINDS_V7 = Object.freeze(["REGULAR", "CUSTOM"] as const);
export type GameKindV7 = (typeof GAME_KINDS_V7)[number];

/**
 * Difficulty (`pulp_wars-2yc.54`, `pulp_wars-2yc.69`): the levels the
 * new-game screen offers, easiest first; `src/engine/v7/difficulty.ts`
 * holds their head starts. Easy (`pulp_wars-q6cc`) has none: its AI seats
 * play a cautious personality instead (`src/ai/v7-personality.ts`).
 */
export const DIFFICULTIES_V7 = Object.freeze([
  "EASY",
  "NORMAL",
  "HARD",
  "HARDER",
  "BRUTAL",
] as const);
export type DifficultyV7 = (typeof DIFFICULTIES_V7)[number];

/** AI head start: the extra starting Coins a setup may give each AI seat. */
export const AI_HEAD_START_COINS_V7 = Object.freeze([5, 10, 20] as const);
export type AiHeadStartCoinsV7 = (typeof AI_HEAD_START_COINS_V7)[number];
/** AI head start (`MatchSetupV7.aiHeadStart`): one key per kind. */
export interface AiHeadStartV7 {
  readonly coins: AiHeadStartCoinsV7;
}
/** The extra starting Coins of each AI seat; 0 without a head start. */
export function aiHeadStartCoinsV7(
  setup: Pick<MatchSetupV7, "aiHeadStart">,
): 0 | AiHeadStartCoinsV7 {
  return setup.aiHeadStart?.coins ?? 0;
}

/** Score and modes (section 4): the two play modes, in display order. */
export const GAME_MODES_V7 = Object.freeze([
  "DOMINATION",
  "PERFECTION",
] as const);
export type GameModeV7 = (typeof GAME_MODES_V7)[number];
/** Score and modes (section 4.2): the rounds a Perfection match lasts. */
export const PERFECTION_ROUNDS_V7 = 30;
/** The play mode of a setup; a setup without the key is Domination. */
export function gameModeOfV7(
  setup: Pick<MatchSetupV7, "gameMode">,
): GameModeV7 {
  return setup.gameMode ?? "DOMINATION";
}

/**
 * Score and modes (docs/product/RULESET_7_SCORE_AND_STARS.md section 3.3):
 * the counters a player's score needs that the rest of the state does not
 * hold. `killValue` (K), `lossValue` (X), and `hpLost` (H) are the
 * accumulated Coins of unit value and Hit Points of section 3.2;
 * `flawless` is true until the player lost a unit or a city (section 5.4);
 * `eliminatedBy` is the player whose capture took its last city and
 * `eliminatedAt` the command index of that capture (both null while it is
 * in the match; the command index orders eliminations for the Perfection
 * ranking, section 4.2); `peakScore` is the highest score at any round end
 * (the starting score at first); `round30` is the snapshot taken at the
 * round end of round 30 (section 5.1).
 */
export interface ScoreLedgerEntryV7 {
  readonly playerId: PlayerId;
  readonly killValue: number;
  readonly lossValue: number;
  readonly hpLost: number;
  readonly flawless: boolean;
  readonly eliminatedBy: PlayerId | null;
  readonly eliminatedAt: number | null;
  readonly peakScore: number;
  readonly round30: ScoreRound30SnapshotV7 | null;
}
export interface ScoreRound30SnapshotV7 {
  readonly score: number;
  readonly peakScore: number;
}

/**
 * The map curiosities that are tile markers
 * (docs/product/RULESET_7_MAP_CURIOSITIES.md sections 5 to 7 and, round 2,
 * sections 26 to 30), in the frozen kind order. The neutral units (the
 * Giant Spider, a camp's guards, Bigfoot) are units with their own list,
 * not tile markers; a camp centre (`DOWNED_SAUCER`, `GRAVEYARD`) is a tile
 * marker whose guards are listed in `monsters`.
 */
export const CURIOSITY_KINDS_V7 = Object.freeze([
  "FOUNTAIN",
  "SHRINE",
  "WRECK",
  // Round 2 (`pulp_wars-737.14`): the camp centres, a gate of a pair, and
  // the Wishing Well.
  "DOWNED_SAUCER",
  "GRAVEYARD",
  "GATE",
  "WISHING_WELL",
  // Round 3 (`pulp_wars-737.20`, RULESET_7_CURIOSITIES_ROUND_3.md sections
  // 4 to 7): the Tesla Tower, the Moon Gun, the Gold Claim, and the Lost
  // Expedition.
  "TESLA_TOWER",
  "MOON_GUN",
  "GOLD_CLAIM",
  "LOST_EXPEDITION",
] as const);
export type CuriosityKindV7 = (typeof CURIOSITY_KINDS_V7)[number];
/** The tile markers that carry nothing but their kind and tile. */
export type PlainCuriosityKindV7 = Exclude<
  CuriosityKindV7,
  "GATE" | "WISHING_WELL" | "MOON_GUN" | "GOLD_CLAIM" | "LOST_EXPEDITION"
>;

/**
 * A curiosity on the board: a Fountain of Youth (Grass, permanent), a
 * Shrine (Grass or Forest, gone once claimed), a Sunken Wreck (water, gone
 * once salvaged), a camp centre (round 2: a Downed Saucer or a Graveyard,
 * permanent scenery), a Dimensional Gate naming its `partner` (section 28),
 * or the Wishing Well with the seats that tossed a Coin (section 30). It
 * never changes its tile.
 */
export type CuriosityV7 =
  | {
      readonly kind: PlainCuriosityKindV7;
      readonly at: CoordV7;
    }
  | {
      readonly kind: "GATE";
      readonly at: CoordV7;
      /** The other gate of the pair. */
      readonly partner: CoordV7;
    }
  | {
      readonly kind: "WISHING_WELL";
      readonly at: CoordV7;
      /** The seats that tossed a Coin, sorted (once per player per match). */
      readonly tossedBy: readonly PlayerId[];
    }
  | {
      /**
       * Round 3 (section 5.3): the Moon Gun and the player-turn it last
       * fired in (`round` and the firing seat), or null.
       */
      readonly kind: "MOON_GUN";
      readonly at: CoordV7;
      readonly lastFired: {
        readonly round: number;
        readonly playerId: PlayerId;
      } | null;
    }
  | {
      /**
       * Round 3 (section 6.3): the Gold Claim, its owner (null while
       * unclaimed or played out) and the Coins `left` in it (0 to 30).
       */
      readonly kind: "GOLD_CLAIM";
      readonly at: CoordV7;
      readonly ownerId: PlayerId | null;
      readonly left: number;
    }
  | {
      /**
       * Round 3 (section 7.3): the Lost Expedition, and the seat whose unit
       * found it and holds its notes (null while unfound).
       */
      readonly kind: "LOST_EXPEDITION";
      readonly at: CoordV7;
      readonly foundBy: PlayerId | null;
    };

/**
 * Map curiosities (docs/product/RULESET_7_MAP_CURIOSITIES.md section 8.1):
 * the reserved owner of every neutral unit (the Giant Spider, a camp's
 * guards, Bigfoot). It is never a seat (seats are 1 to 4), has no entry in
 * `players`, no Coins, no technology, no cities, and no exploration, is
 * never eliminated, and is hostile to every player in both AI modes. Only a
 * unit listed in `GameStateV7.monsters` has it.
 */
export const NEUTRAL_OWNER_ID_V7 = 0 as PlayerId;

/** Whether `ownerId` is the reserved neutral owner (section 8.1). */
export function isNeutralOwnerV7(ownerId: PlayerId): boolean {
  return ownerId === NEUTRAL_OWNER_ID_V7;
}

/**
 * Round 2 (section 32.3): the breeds of the neutral registration, in the
 * frozen order: the Giant Spider, the Downed Saucer's guards, the
 * Graveyard's Zombies, and Bigfoot. The Cultists (`pulp_wars-mch9.6`,
 * docs/product/RULESET_7_CULTISTS.md section 6.4): an Unbound daemon is a
 * neutral unit of its own breed, `HORROR` or `HERALD` (the summoned role's
 * ID; {@link DAEMON_BREEDS_V7}).
 */
export const NEUTRAL_BREEDS_V7 = Object.freeze([
  "GIANT_SPIDER",
  "GRUNT",
  "RAY_GUNNER",
  "SHIELD_PROJECTOR",
  "ZOMBIE",
  "BIGFOOT",
  "HORROR",
  "HERALD",
  // The Cultists (`pulp_wars-mch9.8`, section 9.3): a Caller's Tentacle is
  // wild from birth: a neutral unit of its own breed (its summoned role's
  // ID), rooted, with no lair and no provokers ({@link isWildBreedV7}).
  "TENTACLE",
  // The Cult redesign (`pulp_wars-mch9.36`): an Unbound Imp.
  "IMP",
  // The Cult redesign (`pulp_wars-mch9.37`): an Unbound Gibbering Mass.
  "MASS",
  // Map curiosities round 3, bead B (`pulp_wars-737.21`,
  // RULESET_7_CURIOSITIES_ROUND_3.md section 8): the Sea Serpent, the one
  // neutral unit afloat (`NAVAL` form).
  "SEA_SERPENT",
] as const);
export type NeutralBreedV7 = (typeof NEUTRAL_BREEDS_V7)[number];

/**
 * The Cultists (section 6.4): the breeds of an Unbound daemon, each the ID
 * of its summoned role. Such a neutral unit keeps its `summoned` field, has
 * no lair, is provoked by nobody, and rampages instead (section 6.4).
 */
export const DAEMON_BREEDS_V7 = Object.freeze([
  "HORROR",
  "HERALD",
  // The Cult redesign (`pulp_wars-mch9.36`): the Imp.
  "IMP",
  // The Cult redesign (`pulp_wars-mch9.37`): the Gibbering Mass.
  "MASS",
] as const);
export type DaemonBreedV7 = (typeof DAEMON_BREEDS_V7)[number];

/** Whether `breed` is the breed of an Unbound daemon (section 6.4). */
export function isDaemonBreedV7(breed: NeutralBreedV7): breed is DaemonBreedV7 {
  return (
    breed === "HORROR" ||
    breed === "HERALD" ||
    breed === "IMP" ||
    breed === "MASS"
  );
}

/**
 * The Cultists (sections 6.4 and 9.3): whether `breed` is a neutral unit of
 * the Cult's making: an Unbound daemon or a Tentacle. Such a unit carries
 * its `summoned` field, may be on any board, has no lair, camp, or area, and
 * is provoked by nobody.
 */
export function isWildBreedV7(breed: NeutralBreedV7): boolean {
  return isDaemonBreedV7(breed) || breed === "TENTACLE";
}

/**
 * The Cultists (sections 6.4 and 6.5): what an Unbound daemon's entry
 * records. `summonerPlayerId` is the seat that commanded it when it broke
 * loose (its summoner, or the lodge that last bound it): a tie between
 * rampage targets goes to that seat's unit, and that seat gets no Kills for
 * killing it. `furious` is true from the Start Turn check that Unbound it
 * until that seat's turn ends: nobody may channel it meanwhile.
 */
export interface UnboundDaemonV7 {
  readonly summonerPlayerId: PlayerId;
  readonly furious: boolean;
}

/**
 * Map curiosities (section 10.2; round 2, section 32.2): a neutral unit on
 * the board. `breed` names its registration; `home` is the Spider's lair,
 * a guard's camp centre, or Bigfoot's home; `provokedBy` lists, sorted,
 * every unit on the board that damaged it since its previous neutral turn.
 * The Cultists (section 6.4): an Unbound daemon's entry has `unbound`, an
 * empty `provokedBy`, and as `home` the tile where it broke loose (nothing
 * reads it: a daemon roams the whole board); no other entry has `unbound`.
 */
export interface MonsterStateV7 {
  readonly unitId: UnitId;
  readonly breed: NeutralBreedV7;
  readonly home: CoordV7;
  readonly provokedBy: readonly UnitId[];
  readonly unbound?: UnboundDaemonV7;
}

export interface RandomStateV7 {
  readonly algorithm: "MULBERRY32";
  readonly version: 1;
  readonly state: number;
}

export interface TileStateV7 {
  readonly at: CoordV7;
  readonly biome: BiomeIdV7 | null;
  readonly terrain: TerrainIdV7;
  readonly resource: ResourceIdV7 | null;
  readonly improvement: ImprovementIdV7 | null;
  readonly road: boolean;
  readonly fieldDefense: boolean;
  readonly site: "CAPITAL" | "VILLAGE" | "CITY" | null;
  readonly territoryCityId: CityId | null;
}

export interface BoardStateV7 {
  readonly width: BoardSizeV7;
  readonly height: BoardSizeV7;
  readonly tiles: readonly TileStateV7[];
}

export interface PlayerStateV7 {
  readonly id: PlayerId;
  readonly seat: number;
  readonly controller: "HUMAN" | "AI";
  readonly color: PlayerColorV7;
  readonly faction: FactionIdV7;
  readonly factionTreeId: FactionTreeIdV7;
  readonly status: "ACTIVE" | "ELIMINATED";
  readonly coins: number;
  readonly researchedTechs: readonly TechnologyIdV7[];
  readonly explored: readonly CoordV7[];
  readonly spoilsClaimedCityIds: readonly CityId[];
  readonly achievementEntitlements: readonly AchievementEntitlementV7[];
  readonly originalCapitalCityId: CityId;
}

export interface AchievementEntitlementV7 {
  readonly achievement: AchievementIdV7;
  readonly unlocked: boolean;
  readonly spent: boolean;
}

export interface UnitActivationV7 {
  readonly moved: boolean;
  readonly movedPathLength: number;
  readonly attacked: boolean;
  readonly attacksUsed: number;
  readonly tendedThisTurn: boolean;
  readonly inspired: boolean;
  readonly overrunActive: boolean;
  /** Revision 12 Raider Escape: one ordinary Move remains after an Attack. */
  readonly escapeAvailable: boolean;
  readonly recovered: boolean;
  readonly captured: boolean;
  readonly handled: boolean;
  readonly specialActed: boolean;
}

export type UnitFormV7 = "LAND" | "EMBARKED" | "NAVAL" | "EGG";

/**
 * Revision 19: whether a unit of this form is afloat (a naval unit or an
 * embarked land unit). An Egg stands on land, so "not `LAND`" no longer
 * means afloat; rules about water, docks, and blockades use this instead.
 */
export function isAfloatFormV7(form: UnitFormV7): boolean {
  return form === "NAVAL" || form === "EMBARKED";
}

export interface UnitStateV7 {
  readonly id: UnitId;
  readonly ownerId: PlayerId;
  readonly homeCityId: CityId | null;
  readonly role: UnitRoleIdV7;
  /**
   * Revision 19: `EGG` is a Dinosaur Egg (an immobile unit with a countdown
   * in `GameStateV7.eggs`). Eggs are laid from `pulp_wars-c87.3`; until then
   * no state holds one.
   */
  readonly form: UnitFormV7;
  readonly at: CoordV7;
  readonly hp: number;
  readonly maxHp: number;
  readonly kills: number;
  readonly veteran: boolean;
  readonly captureEligible: boolean;
  readonly activation: UnitActivationV7;
  /**
   * The giants' signatures (`pulp_wars-w49.30`, Break Off as the user
   * changed it on 2026-10-09): `GINGERBREAD_MAN` on a Gingerbread Man, a
   * Candy `FIGHTER` that a Gingerbread Giant broke off. Presentation only:
   * in every rule it is a Toffee Trooper. Absent on every other unit.
   */
  readonly variant?: "GINGERBREAD_MAN";
  /**
   * The Cultists (`pulp_wars-mch9.5`, docs/product/RULESET_7_CULTISTS.md
   * sections 4.2 and 21.3): the summoned role of a summoned unit (a
   * Horror; later the Herald and the Tentacle). Its `role` is then the
   * summoned role's mechanical role (`SUMMONED_MECHANICAL_ROLES_V7`), which
   * no rule reads: `unitRoleRuleV7` and `unitRoleMechanicsV7` return the
   * summoned registration. Such a unit has no home city, is never a
   * veteran, and is never mind-controlled. Absent on every other unit.
   */
  readonly summoned?: SummonedRoleIdV7;
  /**
   * The Ledger (`pulp_wars-v0uy`, 7r155): present (always `true`) on a
   * Clockwork Gunner an Engineer assembled, whose blood debt is the Assemble
   * price rather than its printed one. No other rule reads it. Absent on
   * every other unit.
   */
  readonly assembled?: true;
}

/**
 * The Ledger (`pulp_wars-v0uy`, 7r155): unit `unitId` killed units of the
 * Dwarf seat `playerId` whose prices add up to `coins`.
 */
export interface BloodDebtV7 {
  readonly playerId: PlayerId;
  readonly unitId: UnitId;
  readonly coins: number;
}

/**
 * The Ledger as a viewer sees it (`PlayerViewV7.bloodDebts`): what killing
 * the visible unit `unitId` is worth to the Dwarf seat `playerId` now.
 * `coins` is what that seat collects (Compound Interest included) and
 * `bonus` the whole Attack its attacks gain against the unit (also the
 * damage its bombs and eruptions gain). Hidden markers (`pulp_wars-nvoz`,
 * 7r156): only a Dwarf viewer sees them.
 */
export interface PublicBloodDebtV7 extends BloodDebtV7 {
  readonly bonus: 1 | 2;
}

export interface CityRewardRecordV7 {
  readonly reachedLevel: number;
  readonly reward: RewardIdV7;
}

export interface CityStateV7 {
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
  readonly cityActionAvailable: boolean;
  readonly rewards: readonly CityRewardRecordV7[];
  /**
   * The giants' signatures (docs/product/RULESET_7_GIANTS.md section 6.7):
   * present (always `true`) once a Brass Titan's Siege Hammer has torn the
   * city's Walls down. The city keeps its `WALLS` reward record (the reward
   * is not offered again); it has Walls exactly when it holds the record and
   * this key is absent ({@link cityHasWallsV7}). It stays through a capture
   * and nothing rebuilds the Walls. Absent in every other city, so a state
   * without razed Walls is unchanged.
   */
  readonly wallsRazed?: true;
  /**
   * The Cultists (`pulp_wars-mch9.4`, docs/product/RULESET_7_CULTISTS.md
   * section 5.3): the population the city gave up in Offerings, for good:
   * `population = permanentPopulation + economicPopulation -
   * growthSpent(level) - offeredPopulation`. Present only when it is above
   * 0 (a positive multiple of `OFFERING_POPULATION_V7`), so a city that
   * never made an Offering is unchanged. It stays through a capture, and a
   * level is never lost by it. Read it with {@link cityOfferedPopulationV7}.
   */
  readonly offeredPopulation?: number;
  /**
   * Reward placement (`pulp_wars-spue`, `pulp-wars-poc-7r111`;
   * RULESET_7_CURRENT.md section 4.6): the reward units the city granted
   * that found no tile to appear on (`rewardArrivalV7`), in the order they
   * were granted (by `reachedLevel`). Each appears for the city's owner at
   * that owner's next Start Turn with a free tile, by the same placement
   * rule. A capture drops them. Present only when not empty, so a state
   * without a held unit is unchanged.
   */
  readonly heldRewardUnits?: readonly HeldRewardUnitV7[];
}

/** A reward unit waiting for a free tile (section 4.6). */
export interface HeldRewardUnitV7 {
  readonly reachedLevel: number;
  readonly role: UnitRoleIdV7;
}

/** The Cultists (section 5.3): what the city gave up in Offerings (0 or more). */
export function cityOfferedPopulationV7(city: {
  readonly offeredPopulation?: number | undefined;
}): number {
  return city.offeredPopulation ?? 0;
}

/**
 * The giants' signatures (section 6.7): whether a city has Walls: it took
 * the level-3 `WALLS` reward and its Walls were not razed. Every reader of
 * "has Walls" (fortification, the Tractor Beam hold, the AI, the panel)
 * asks this.
 */
export function cityHasWallsV7(city: {
  readonly rewards: readonly { readonly reward: RewardIdV7 }[];
  readonly wallsRazed?: true | undefined;
}): boolean {
  return (
    city.wallsRazed !== true &&
    city.rewards.some((record) => record.reward === "WALLS")
  );
}

export type PopulationContributionSourceV7 =
  | {
      readonly kind: "RESOURCE_ACTION";
      readonly action: "HARVEST_FRUIT" | "HUNT_GAME";
      readonly at: CoordV7;
    }
  | {
      readonly kind: "RESOURCE_ACTION";
      readonly action: "HARVEST_FISH";
      readonly at: CoordV7;
    }
  | {
      /** Tuning 1 (7r46): the permanent population of a Blast Mountain. */
      readonly kind: "RESOURCE_ACTION";
      readonly action: "BLAST_MOUNTAIN";
      readonly at: CoordV7;
    }
  | {
      readonly kind: "IMPROVEMENT";
      readonly improvement: ImprovementIdV7;
      readonly at: CoordV7;
    }
  | {
      readonly kind: "CITY_REWARD";
      readonly reward: "BOOM";
      readonly reachedLevel: 4;
      readonly at: CoordV7;
    }
  | {
      readonly kind: "MONUMENT";
      readonly achievement: AchievementIdV7;
      readonly at: CoordV7;
      /**
       * The faction of the player whose `BUILD_MONUMENT` placed it (bead
       * pulp_wars-eu3r.3, the user 2026-10-08; required since
       * pulp_wars-d8xm, the user 2026-10-25): unlike every other building,
       * a Monument keeps its builder's look for the rest of the match, so a
       * capture never changes this. A stored state without it (a hand-built
       * or mission state) is read with the current owner's faction
       * (`parseGameStateV7`, `monumentBuildersMigratedV7`).
       */
      readonly builderFaction: FactionIdV7;
    };

export interface PopulationContributionV7 {
  readonly id: number;
  readonly cityId: CityId;
  readonly category: "PERMANENT" | "LIVE";
  readonly amount: number;
  readonly source: PopulationContributionSourceV7;
}

export interface PendingChoiceV7 {
  readonly kind: "CITY_REWARD";
  readonly cityId: CityId;
  readonly reachedLevel: number;
  readonly candidates: readonly RewardIdV7[];
}

/**
 * Score and modes (section 4.2): a Perfection match decided at the round
 * end of round 30 carries `decidedBy: "SCORE"` and the final `ranking`
 * (every player, first to last); an elimination result has neither key, so
 * older outcomes parse unchanged.
 *
 * Mission objectives (`pulp_wars-v642.1`, `pulp-wars-poc-7r82`,
 * docs/product/CAMPAIGN.md section 10.1): a result a mission's objective
 * decided carries its `cause`; an elimination result has no such key.
 */
export type MatchOutcomeV7 =
  | {
      readonly kind: "VICTORY";
      readonly winnerId: PlayerId;
      readonly decidedBy?: "SCORE";
      readonly ranking?: readonly PlayerId[];
      readonly cause?: MissionOutcomeCauseV7;
    }
  | {
      readonly kind: "DEFEAT";
      readonly humanId: PlayerId;
      readonly defeatedByPlayerId: PlayerId;
      readonly decidedBy?: "SCORE";
      readonly ranking?: readonly PlayerId[];
      readonly cause?: MissionOutcomeCauseV7;
    }
  | { readonly kind: "HEADLESS_VICTORY"; readonly winnerId: PlayerId };

/**
 * Why a mission's objective ended the match: the first five are wins
 * (`VICTORY`), the last four losses (`DEFEAT`).
 */
export const MISSION_OUTCOME_CAUSES_V7 = Object.freeze([
  "ENEMIES_ELIMINATED",
  "ESCORT_ARRIVED",
  "SURVIVED",
  "PLACES_CAPTURED",
  "TARGETS_KILLED",
  "ESCORT_LOST",
  "UNIT_LOST",
  "PLACE_LOST",
  "OUT_OF_TIME",
] as const);
export type MissionOutcomeCauseV7 = (typeof MISSION_OUTCOME_CAUSES_V7)[number];
/** The causes that are wins. */
export const MISSION_WIN_CAUSES_V7: readonly MissionOutcomeCauseV7[] =
  Object.freeze([
    "ENEMIES_ELIMINATED",
    "ESCORT_ARRIVED",
    "SURVIVED",
    "PLACES_CAPTURED",
    "TARGETS_KILLED",
  ] as const);

export interface GameStateV7 {
  readonly schemaVersion: 7;
  readonly rulesetId: RulesetIdV7;
  readonly setup: MatchSetupV7;
  readonly random: RandomStateV7;
  readonly humanPlayerId: PlayerId;
  readonly nextEntityId: number;
  readonly commandIndex: number;
  readonly round: number;
  readonly activeSeatIndex: number;
  readonly turnOrder: readonly PlayerId[];
  readonly board: BoardStateV7;
  readonly players: readonly PlayerStateV7[];
  readonly cities: readonly CityStateV7[];
  readonly populationContributions: readonly PopulationContributionV7[];
  readonly units: readonly UnitStateV7[];
  readonly treasureChests: readonly CoordV7[];
  /**
   * Map curiosities (docs/product/RULESET_7_MAP_CURIOSITIES.md section
   * 10.2; round 2, section 32.2): the tile markers on the board, sorted by
   * (y, x). Always empty when `setup.curiosities` is false and on the
   * Showcase and mission boards.
   */
  readonly curiosities: readonly CuriosityV7[];
  /**
   * The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 8.3):
   * the ice tiles, sorted by (y, x), at most one entry per tile. An ice
   * tile is a water tile with an entry; its terrain does not change. The
   * frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.3): ice is
   * permanent and may carry an Ice Folk building (a dock among them).
   * Always empty in a match whose setup has no ICE_FOLK seat.
   */
  readonly ice: readonly IceTileV7[];
  /**
   * The one Freeze effect (`pulp_wars-xv0t`, 7r133,
   * docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.2): the stored Snow,
   * the land tiles a freeze turned to Snow, sorted by (y, x), at most one
   * entry per tile. Every entry lies on a land tile (not a Rift) that is no
   * player's territory: stored Snow melts the moment its tile becomes any
   * player's territory. Always empty in a match whose setup has no ICE_FOLK
   * seat.
   */
  readonly snow: readonly CoordV7[];
  /**
   * Map curiosities (section 10.2; round 2, section 32.2): one entry per
   * neutral unit on the board (a unit owned by `NEUTRAL_OWNER_ID_V7`),
   * sorted by `unitId`. Always
   * empty when `setup.curiosities` is false and on the Showcase and mission
   * boards.
   */
  readonly monsters: readonly MonsterStateV7[];
  /**
   * Revision 13 Grave markers, sorted by (y, x) without duplicates. Always
   * empty in a match whose setup has no UNDEAD seat.
   */
  readonly graves: readonly CoordV7[];
  /**
   * Revision 14 Plague: one entry per plagued unit, sorted by `unitId`. Always
   * empty in a match whose setup has no UNDEAD seat.
   */
  readonly plagued: readonly PlagueStatusV7[];
  /**
   * Revision 14 Bitten: one entry per bitten unit, sorted by `unitId`. Always
   * empty in a match whose setup has no UNDEAD seat.
   */
  readonly bitten: readonly BittenStatusV7[];
  /**
   * Revision 19 Eggs: one entry per unit of form `EGG`, sorted by `unitId`.
   * Always empty in a match whose setup has no DINOSAUR seat.
   */
  readonly eggs: readonly EggStatusV7[];
  /**
   * The Martian revision (section 5.1): the current Shield of every unit
   * whose Shield is at least 1, sorted by `unitId`. Always empty in a match
   * whose setup has no MARTIAN seat.
   */
  readonly shields: readonly ShieldStatusV7[];
  // The Martian strength pass (`pulp_wars-bxpj`, 7r145) retired the
  // heat-ray `cooling` list: a ray's power reads only whether it moved.
  /**
   * The Mind Control revision (docs/product/RULESET_7_MIND_CONTROL.md
   * section 2.1): one entry per mind-controlled unit, sorted by `unitId`.
   * Always empty in a match whose setup has no MARTIAN seat.
   */
  readonly mindControlled: readonly MindControlledStatusV7[];
  // The Martian strength pass (`pulp_wars-bxpj`, 7r145) retired
  // `mindControlCooldowns`: a Brain may use Mind Control every turn.
  /**
   * Ice Folk Freeze (`pulp_wars-w49.37`, docs/product/RULESET_7_CURRENT.md
   * section 21.2): one entry per Frozen unit, sorted by `unitId`. Always
   * empty in a match whose setup has no ICE_FOLK seat. It replaced the Ice
   * Folk revision's `chilled` list; Snow and the Blizzard are derived on
   * every read.
   */
  readonly frozen: readonly FrozenStatusV7[];
  /**
   * The Dwarf revision (section 5.2): the burrowed Steam Moles and their
   * riders, sorted by `unit.id`. A burrowed unit is off the board: it is not
   * in `units`, and `unit.at` is its mound tile. Always empty in a match
   * whose setup has no DWARF seat.
   */
  readonly burrowed: readonly BurrowedEntryV7[];
  /**
   * The Dwarf revision (section 5.4): the active player's units that
   * surfaced at its Start Turn, sorted. Emptied at its End Turn.
   */
  readonly surfacedThisTurn: readonly UnitId[];
  /**
   * The Dwarf revision (section 6.3): the units the active player's
   * Gyrocopters bombed this turn, sorted. Emptied at its End Turn.
   */
  readonly bombedThisTurn: readonly UnitId[];
  /**
   * The Martian balance revision (`pulp_wars-1wy.3`, Beam Down): the active
   * player's units that were beamed this turn, sorted. A listed unit is not
   * a Beam Down passenger again. Emptied at the End Turn. Always empty in a
   * match whose setup has no MARTIAN seat.
   */
  readonly beamedThisTurn: readonly UnitId[];
  /**
   * The Martian balance revision (`pulp_wars-1wy.3`, the Heavy Tractor
   * Beam): the active player's units that used their free Tractor Beam this
   * turn, sorted. Emptied at the End Turn. Always empty in a match whose
   * setup has no MARTIAN seat.
   */
  readonly tractorUsedThisTurn: readonly UnitId[];
  /**
   * `pulp_wars-eg3k` (7r146): the Beam Downs each of the active player's
   * Motherships (a role with the `mothershipBeam` mechanic) made this turn,
   * sorted by `unitId`, each `beams` 1 to `MOTHERSHIP_BEAMS_PER_TURN_V7`.
   * Emptied at the End Turn. The key is absent when the list is empty, so
   * a state of a turn without a Mothership beam is the state of before.
   */
  readonly mothershipBeams?: readonly MothershipBeamsV7[];
  /**
   * The Ledger (`pulp_wars-v0uy`, 7r155; src/engine/v7/ledger.ts): the
   * blood debts owed to Dwarf seats, sorted by (`playerId`, `unitId`), one
   * entry a seat and debtor. The debtor exists and is hostile to the seat.
   * The key is absent when nobody owes anything, so a match without a Dwarf
   * seat has the state of before.
   */
  readonly bloodDebts?: readonly BloodDebtV7[];
  /**
   * The Candy revision (docs/product/RULESET_7_CANDY.md section 5.3): the
   * Rushed and Crashed units, sorted by `unitId`, at most one entry per
   * unit. Always empty in a match whose setup has no CANDY seat.
   */
  readonly sugarRush: readonly SugarRushStatusV7[];
  /**
   * The Candy revision (section 6.1): the Crumbs on the board, sorted by
   * (y, x), at most one entry per tile. Always empty in a match whose setup
   * has no CANDY seat.
   */
  readonly crumbs: readonly CrumbsV7[];
  /**
   * The Candy revision (section 7): the units Splatted during the active
   * seat's turn, sorted. Emptied at its End Turn. Always empty in a match
   * whose setup has no CANDY seat.
   */
  readonly splattedThisTurn: readonly UnitId[];
  /**
   * The Candy revision (section 9): the units healed by a Sugar Toss during
   * the active seat's turn, sorted. Emptied at its End Turn. Always empty in
   * a match whose setup has no CANDY seat.
   */
  readonly tossedThisTurn: readonly UnitId[];
  /**
   * The Candy redesign (docs/product/RULESET_7_CANDY_REDESIGN.md section
   * 6.2): the Stuck units (a Move of at most one step), sorted by `unitId`,
   * at most one entry per unit. Always empty in a match whose setup has no
   * CANDY seat.
   */
  readonly stuck: readonly CandyStatusEntryV7[];
  /**
   * The Candy redesign (section 6.2): the units with Toothache (their next
   * `ATTACK` is 1 weaker), sorted by `unitId`, at most one entry per unit.
   * Always empty in a match whose setup has no CANDY seat.
   */
  readonly toothache: readonly CandyStatusEntryV7[];
  /**
   * The Candy redesign (section 7.2): the land tiles a Donut Racer of the
   * active seat Glazed this turn, sorted by (y, x), without duplicates.
   * Emptied at its End Turn. Always empty in a match whose setup has no
   * CANDY seat.
   */
  readonly glazedThisTurn: readonly CoordV7[];
  /**
   * The Dinosaur pass, correction (`pulp_wars-w49.15`, 7r53): the units on
   * the board that a hatched dinosaur of the active seat attacked during
   * its turn and that survived, sorted. A Caveman's Pack Hunt applies
   * against them. Emptied at its End Turn. Always empty in a match whose
   * setup has no DINOSAUR seat.
   */
  readonly huntedThisTurn: readonly UnitId[];
  /**
   * Goblin explosions and Berserk (`pulp_wars-w49.35`): the units of the
   * active seat that an Orc Warboss's Berserk (`RALLY`) made Berserk this
   * turn, sorted: +1 Move and no stop in hostile zones of control. Emptied
   * at its End Turn; a unit that leaves the board leaves the list. Always
   * empty in a match whose setup has no GOBLIN seat.
   */
  readonly berserkThisTurn: readonly UnitId[];
  /**
   * The Vampire and Banshee rework (`pulp_wars-ty6i`): Terror. The units on
   * the board that a Banshee's Wail of the active seat damaged this turn
   * (HP damage above 0) and that survived, sorted: they do not strike back
   * (`noRetaliationReason` `TERROR`). Never a unit of the active seat or a
   * neutral unit. Emptied at its End Turn; a unit that leaves the board or
   * comes to the active seat leaves the list. Always empty in a match whose
   * setup has no UNDEAD seat.
   */
  readonly terrorThisTurn: readonly UnitId[];
  /**
   * The Vampire and Banshee rework (`pulp_wars-ty6i`): Feast. The units of
   * the active seat whose attack killed this turn with Feast (a Vampire),
   * sorted: one that has attacked once and is not handled may attack once
   * more. Emptied at its End Turn; a unit that leaves the board or the
   * active seat leaves the list. Always empty in a match whose setup has
   * no UNDEAD seat.
   */
  readonly feastedThisTurn: readonly UnitId[];
  /**
   * The ninth unit (`pulp_wars-w49.17`, 7r55,
   * docs/product/RULESET_7_NINTH_UNIT.md): the stored state of the new
   * units' mechanics (Rise Again, the Thagomizer).
   */
  readonly ninthUnit: NinthUnitStateV7;
  /**
   * Dwarf crowd control (`pulp_wars-w49.33`): the standing Barricades,
   * sorted by (y, x), at most one per tile. Always empty in a match whose
   * setup has no DWARF seat.
   */
  readonly barricades: readonly BarricadeV7[];
  /**
   * The giants' signatures (docs/product/RULESET_7_GIANTS.md section 8):
   * the stored state of the giants' signatures (the Abomination's held
   * victims).
   */
  readonly giants: GiantsStateV7;
  /**
   * The Cultists (`pulp_wars-mch9.4`, docs/product/RULESET_7_CULTISTS.md
   * section 3): the stored state of the Cult's own rules (Favour; the later
   * Cult beads add the channel, the rituals, and the hexes here).
   */
  readonly cult: CultStateV7;
  /**
   * Score and modes (docs/product/RULESET_7_SCORE_AND_STARS.md section
   * 3.3): one score ledger entry per player, in `players` order. A stored
   * state without the key (made before the score) loads with
   * {@link ScoreLedgerEntryV7} counters of 0, `flawless` false (its history
   * is unknown), and the current score as the peak.
   */
  readonly scoreLedger: readonly ScoreLedgerEntryV7[];
  /**
   * Mission waves (`pulp_wars-hmyk.35`, docs/product/CAMPAIGN.md section
   * 10.3): the held waves, by their index in the mission's
   * `reinforcements`, strictly ascending. A wave is held when a unit of it
   * had no calm tile within reach at its seat's Start Turn; it is tried
   * again at that seat's next Start Turn. The key is absent when no wave is
   * held (always outside a mission), so a state without one is the state
   * of before.
   */
  readonly heldWaves?: readonly number[];
  readonly pendingChoices: readonly PendingChoiceV7[];
  readonly outcome: MatchOutcomeV7 | null;
}

/**
 * The giants' signatures (section 6.2): the stored state. `swallowed` is
 * empty in a match without an Undead seat.
 */
export interface GiantsStateV7 {
  /**
   * Swallow: one entry per held victim, sorted by `holderUnitId`, at most
   * one per holder. The holder is a land-form unit on the board whose role,
   * under its kind, has `SWALLOW`. The victim is off the board: it is in no
   * other unit list, has no status entry, keeps its HP, kills, home city,
   * and veteran flag, has the exhausted activation, and its `at` is its
   * holder's tile (kept in step with the holder); it counts for its home
   * city's unit limit and for nothing else.
   */
  readonly swallowed: readonly SwallowedEntryV7[];
}
export interface SwallowedEntryV7 {
  readonly holderUnitId: UnitId;
  readonly unit: UnitStateV7;
}
/** The empty giants state (a new match, a mission, a fixture). */
export function emptyGiantsStateV7(): GiantsStateV7 {
  return { swallowed: [] };
}

/**
 * The Cultists (`pulp_wars-mch9.4`, docs/product/RULESET_7_CULTISTS.md
 * section 3): the stored state of the Cult's own rules. Every list is empty
 * in a match without a Cult seat.
 */
export interface CultStateV7 {
  /**
   * Favour: one entry per Cult seat still in the match that has any, sorted
   * by `playerId`, each a positive whole number with no maximum. A Cult
   * seat without an entry has 0. An eliminated seat's Favour is gone. Read
   * a seat's Favour with `favourOfV7` (src/engine/v7/cult.ts).
   */
  readonly favour: readonly FavourEntryV7[];
  /**
   * The channel (`pulp_wars-mch9.5`, section 6.2): the unbroken strands,
   * sorted by `cultistUnitId` (one strand per cultist). A strand is made by
   * a Channel or a summoning, removed the moment its cultist is disrupted,
   * and cleared at its seat's Start Turn check.
   */
  readonly strands: readonly StrandV7[];
  /**
   * Anchor (section 8.4): the grips that hold, sorted by `thingUnitId` (one
   * grip per Thing, one per cultist). A grip is removed when its Thing is
   * moved, given a status, taken, or removed, when its cultist is
   * disrupted, and at the seat's Start Turn check.
   */
  readonly grips: readonly GripV7[];
  // (Behold!'s `idols`, the raised idols, went with the Cult redesign's
  // lasting aura, `pulp_wars-mch9.33`: an idol stands while its bearer is
  // on the board with no status, read from the board.)
  /**
   * Rituals (`pulp_wars-mch9.7`, section 7): the rituals under way, sorted
   * by `leaderUnitId` (one ritual per leader). A ritual is begun by
   * `BEGIN_RITUAL`, loses a participant the moment it is disrupted, fizzles
   * when its leader leaves or too few chanters remain, and completes or
   * fizzles at its seat's next Start Turn, after the channel check; so a
   * seat's rituals never outlive its next Start Turn.
   */
  readonly rituals: readonly RitualV7[];
  /**
   * Proclaim (section 8.6): the Cowed cities, sorted by `cityId` (one entry
   * per city): no income at their owner's Start Turn and no city action,
   * until their owner's turn ends or the city changes hands.
   */
  readonly cowed: readonly CowedCityV7[];
  /**
   * Ribbit (`pulp_wars-mch9.8`, section 9.1; a Hexer's attack since 7r130): the units that are frogs,
   * sorted. A unit is frogged in another seat's turn and is a frog until
   * its owner's next turn ends, or until it is cured (Tend Wounded, Repair,
   * Top-Up) or leaves the board.
   */
  readonly frogs: readonly UnitId[];
  /**
   * Section 9.2: the Familiars that swapped, sorted by `unitId` (a Hexer's
   * Ribbit started one too until `pulp_wars-n5fa`, 7r130, when Ribbit
   * became its attack). A unit with an entry cannot Switcheroo;
   * `turnsRemaining` (2 when cast, then 1) counts its owner's Start Turns
   * before the entry is removed, so the trick is back on the second turn
   * after the cast.
   */
  readonly hexCooldowns: readonly HexCooldownV7[];
  /**
   * Tentacle and Grab (section 9.3): one entry per Tentacle on the board,
   * sorted by `unitId`.
   */
  readonly tentacles: readonly TentacleV7[];
}
/**
 * The Cultists (sections 9.1 and 9.2): the Hexer or Familiar `unitId`
 * cannot use its trick while it has an entry; `turnsRemaining` (1 or 2)
 * counts its owner's Start Turns before the entry is removed.
 */
export interface HexCooldownV7 {
  readonly unitId: UnitId;
  readonly turnsRemaining: 1 | 2;
}
/**
 * The Cultists (section 9.3): the Tentacle `unitId` (a neutral unit of
 * breed `TENTACLE`) that the Caller `callerUnitId` called (one Tentacle per
 * Caller at a time; the Caller may have left the board since). It sinks at
 * the end of the neutral turn in which `turnsLeft` (3 when it rises)
 * reaches 0. `grabbedUnitId` is the unit it last slapped while that unit
 * survives and stands next to it (Grab), else null.
 */
export interface TentacleV7 {
  readonly unitId: UnitId;
  readonly callerUnitId: UnitId;
  readonly turnsLeft: 1 | 2 | 3;
  readonly grabbedUnitId: UnitId | null;
}
/**
 * The Cultists (section 7.1): a ritual under way. `leaderUnitId` leads it
 * and `chanterUnitIds` (sorted, never the leader) chant; every one of them
 * is a land-form robed cultist of `playerId` on the board. `at` is the
 * marked tile: where the star lands, or where the Herald arrives.
 */
export interface RitualV7 {
  readonly kind: RitualKindV7;
  readonly playerId: PlayerId;
  readonly leaderUnitId: UnitId;
  readonly chanterUnitIds: readonly UnitId[];
  readonly at: CoordV7;
}
/**
 * The Cultists (section 8.6): the city `cityId` is Cowed for `endsLeft`
 * more End Turns of its owner (always 1: a Proclaim is made in another
 * seat's turn, and the city comes out of its cellars when its owner's next
 * turn ends).
 */
export interface CowedCityV7 {
  readonly cityId: CityId;
  readonly endsLeft: number;
}
/** The Cultists (section 6.2): the strand `cultistUnitId` holds to a daemon. */
export interface StrandV7 {
  readonly cultistUnitId: UnitId;
  readonly daemonUnitId: UnitId;
}
/** The Cultists (section 8.4): the Thing's grip on a channeller beside it. */
export interface GripV7 {
  readonly thingUnitId: UnitId;
  readonly cultistUnitId: UnitId;
}
/** The Cultists (section 3): the Favour of the Cult seat `playerId`. */
export interface FavourEntryV7 {
  readonly playerId: PlayerId;
  readonly favour: number;
}
/** The empty Cult state (a new match, a mission, a fixture). */
export function emptyCultStateV7(): CultStateV7 {
  return {
    favour: [],
    strands: [],
    grips: [],
    rituals: [],
    cowed: [],
    frogs: [],
    hexCooldowns: [],
    tentacles: [],
  };
}

/**
 * The ninth unit (`pulp_wars-w49.17`, 7r55): the stored state of the new
 * units' mechanics. Every list is empty in a match without the faction
 * that makes its entries (Undead, Dinosaur, Dwarf).
 */
export interface NinthUnitStateV7 {
  /**
   * Rise Again: the Graves a Wight will climb out of, sorted by (y, x), at
   * most one per tile, each on a tile that has a Grave. `ownerId` is the
   * Undead seat the Wight returns for.
   */
  readonly wightGraves: readonly WightGraveV7[];
  /**
   * Rise Again: the units on the board that climbed out of a Grave (they do
   * not rise a second time), sorted.
   */
  readonly risenWights: readonly UnitId[];
  /**
   * The Thagomizer: the units Cracked during the active seat's turn,
   * sorted. Emptied at its End Turn.
   */
  readonly crackedThisTurn: readonly UnitId[];
}
export interface WightGraveV7 {
  readonly at: CoordV7;
  readonly ownerId: PlayerId;
}
/** The empty ninth-unit state (a new match, a mission, a fixture). */
export function emptyNinthUnitStateV7(): NinthUnitStateV7 {
  return {
    wightGraves: [],
    risenWights: [],
    crackedThisTurn: [],
  };
}

/**
 * Dwarf crowd control (`pulp_wars-w49.33`): a Barricade an Engineer of
 * `ownerId` built on the land tile `at`. It has `hp` of
 * `BARRICADE_HP_V7` (1 to 10), blocks every unit's Move through and onto
 * its tile, and stands until it is destroyed; it keeps its owner when the
 * territory changes hands.
 */
export interface BarricadeV7 {
  readonly at: CoordV7;
  readonly ownerId: PlayerId;
  readonly hp: number;
}

/**
 * The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 8.3): one
 * ice tile. `ownerId` is the player whose unit froze it last (or who took
 * the city whose territory it lies in). The frozen sea redesign
 * (docs/product/RULESET_7_ICE_REDESIGN.md section 2.3): ice is permanent
 * (no countdown). The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): no
 * thick ice, so no `cracked` state: one Crack Ice breaks any ice.
 */
export interface IceTileV7 {
  readonly at: CoordV7;
  readonly ownerId: PlayerId;
}

/**
 * `pulp_wars-eg3k` (7r146): a Mothership made `beams` Beam Downs this turn.
 */
export interface MothershipBeamsV7 {
  readonly unitId: UnitId;
  readonly beams: number;
}

/**
 * The Candy revision (section 5.3): the unit `unitId` is Rushed (for the
 * rest of its owner's turn) or Crashed (it cannot use a primary action).
 */
export interface SugarRushStatusV7 {
  readonly unitId: UnitId;
  readonly phase: "RUSHED" | "CRASHED";
}

/**
 * The Candy redesign (docs/product/RULESET_7_CANDY_REDESIGN.md section 6.2):
 * a Stuck or Toothache entry of `unitId`. At every End Turn of the unit's
 * owner `endsLeft` loses 1 and the entry goes at 0, so the status lasts
 * until the end of the victim's next turn that begins after the hit (1 when
 * applied during another seat's turn, 2 during its owner's own turn).
 */
export interface CandyStatusEntryV7 {
  readonly unitId: UnitId;
  readonly endsLeft: 1 | 2;
}

/**
 * The Candy revision (section 6.1): the Crumbs a fallen Candy unit of
 * `role` left on `at` for the Candy seat `ownerId`; they go stale when
 * `turnsLeft` (1 to 3) reaches 0.
 */
export interface CrumbsV7 {
  readonly at: CoordV7;
  readonly role: UnitRoleIdV7;
  readonly ownerId: PlayerId;
  readonly turnsLeft: 1 | 2 | 3;
}

/**
 * The Dwarf revision (section 5.2): a burrowed unit. A Mole's entry has
 * `moleUnitId` null; a rider's names the burrowed Mole it rides with.
 */
export interface BurrowedEntryV7 {
  readonly unit: UnitStateV7;
  readonly moleUnitId: UnitId | null;
}

/**
 * Ice Folk Freeze (`pulp_wars-w49.37`, RULESET_7_CURRENT.md section 21.2):
 * the unit `unitId` is Frozen. `turnsLeft` is the number of its owner's End
 * Turns until it thaws: 1 for a unit frozen outside its owner's turn (it
 * stays Frozen through that owner's next turn), 2 for one frozen during its
 * owner's own turn (Frostbite), which becomes 1 at that End Turn.
 */
export interface FrozenStatusV7 {
  readonly unitId: UnitId;
  readonly turnsLeft: 1 | 2;
}

/** The Martian revision: the current Shield (at least 1) of `unitId`. */
export interface ShieldStatusV7 {
  readonly unitId: UnitId;
  readonly shield: number;
}

/**
 * The Mind Control revision (section 2.1): the unit `unitId` is controlled
 * by the Brain `brainUnitId` (its owner is the Brain's owner) and goes back
 * to `originalOwnerId` when it is released. Its kind is the faction of
 * `originalOwnerId` (`unitFactionV7`).
 */
export interface MindControlledStatusV7 {
  readonly unitId: UnitId;
  readonly brainUnitId: UnitId;
  readonly originalOwnerId: PlayerId;
}

/**
 * Revision 14: a living unit plagued by the Lich `sourceUnitId`. Revision 15:
 * `turnsRemaining` is the number of its owner's Start Turn Plague steps still
 * to resolve (3 when applied; the entry expires when it reaches 0), and the
 * unit spreads Plague only on the step where it is still 3.
 */
export interface PlagueStatusV7 {
  readonly unitId: UnitId;
  readonly sourceUnitId: UnitId;
  readonly turnsRemaining: number;
}

/**
 * Revision 14: a living unit last damaged by the Zombie `biterUnitId` of
 * `biterPlayerId`. The Zombie may have died since; it only homes the rising.
 */
export interface BittenStatusV7 {
  readonly unitId: UnitId;
  readonly biterPlayerId: PlayerId;
  readonly biterUnitId: UnitId;
}

/**
 * Revision 19: the countdown of the Egg `unitId`. `turnsRemaining` is the
 * number of its owner's Start Turns still to come before it hatches (at least
 * 1); `laidThisTurn` is true from `LAY_EGG` until its owner's next Start Turn.
 */
export interface EggStatusV7 {
  readonly unitId: UnitId;
  readonly turnsRemaining: number;
  readonly laidThisTurn: boolean;
}
