import { deepFreeze } from "../model/freeze";
import type { PlayerId } from "../model/ids";
import {
  COMMAND_KIND_ORDER_V7,
  FACTION_IDS_V7,
  FACTION_TREE_IDS_V7,
  IMPROVEMENT_IDS_V7,
  RESOURCE_IDS_V7,
  NEUTRAL_OWNER_ID_V7,
  type DaemonBreedV7,
  RULESET_7_ID,
  type NeutralBreedV7,
  SUMMONED_ROLE_IDS_V7,
  type SummonedRoleIdV7,
  TECHNOLOGY_IDS_V7,
  UNIT_ROLE_IDS_V7,
  type CommandKindV7,
  type FactionIdV7,
  type FactionTreeIdV7,
  type ImprovementIdV7,
  type ResourceIdV7,
  type RitualKindV7,
  type TechnologyIdV7,
  type TerrainIdV7,
  type UnitFormV7,
  type UnitRoleIdV7,
} from "../v7/types";

export const TECHNOLOGY_BRANCH_IDS_V7 = deepFreeze([
  "SETTLEMENT",
  "WILDS",
  "MOBILITY",
  "INDUSTRY",
  "NAVAL",
] as const);
export type TechnologyBranchIdV7 = (typeof TECHNOLOGY_BRANCH_IDS_V7)[number];

export type TechnologyUnlockedCommandV7 = Extract<
  CommandKindV7,
  | "HARVEST_FRUIT"
  | "HUNT_GAME"
  | "BUILD_FARM"
  | "BUILD_LUMBER_CAMP"
  // The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.6): Rime
  // unlocks the Ice Folk Fishing Hole.
  | "BUILD_FISHING_HOLE"
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137,
  // docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.4): the Ice Folk
  // Naval Engineering (Ice Fortress) upgrades a Fishing Hole.
  | "BUILD_ICE_FORTRESS"
  | "BUILD_MINE"
  | "BUILD_WINDMILL"
  | "BUILD_SAWMILL"
  | "BUILD_FORGE"
  | "BUILD_WORKSHOP"
  | "BUILD_FIELD_DEFENSE"
  | "BUILD_MARKET"
  | "CLEAR_FOREST"
  | "REPLANT_FOREST"
  | "BUILD_ROAD"
  | "REDEVELOP"
  | "PILLAGE"
  | "DISBAND"
  | "HARVEST_FISH"
  | "GATHER_PEARLS"
  | "BUILD_PORT"
  | "BUILD_SHIPYARD"
  | "CULTIVATE_FOREST"
  | "BLAST_MOUNTAIN"
  | "LAND_GRANT"
  // (The naval branch's `BOARD`, section 4.2, is no command since
  // `pulp_wars-3u8d`, 7r131: the `BOARDING` unlock below.)
  // Tuning 3 (`pulp_wars-w49.3`): Commerce, hiring at a Market.
  | "HIRE"
>;

export type TechnologyUnlockV7 =
  | { readonly kind: "COMMAND"; readonly command: TechnologyUnlockedCommandV7 }
  | {
      readonly kind: "RESOURCE_REVEAL";
      readonly resources: readonly ResourceIdV7[];
    }
  | { readonly kind: "UNIT_ROLE"; readonly role: UnitRoleIdV7 }
  | {
      readonly kind: "ECONOMIC_FORMULA";
      readonly improvement: ImprovementIdV7;
      readonly formula:
        | "ADJACENT_FRIENDLY_CONTRIBUTORS"
        | "DISTINCT_BASIC_TYPES"
        | "DISTINCT_ECONOMIC_FAMILIES";
    }
  | { readonly kind: "CONNECTED_FARM_VISUALS" }
  | {
      readonly kind: "FOREST_MOVEMENT_FREEDOM";
      readonly roles: readonly UnitRoleIdV7[];
    }
  | { readonly kind: "MOUNTAIN_MOVEMENT" }
  | { readonly kind: "HIGH_GROUND_VISION"; readonly radiusBonus: 1 }
  | {
      readonly kind: "ROLE_SIGHT";
      readonly role: UnitRoleIdV7;
      readonly radius: 2;
    }
  | {
      readonly kind: "ROAD_MOVEMENT";
      readonly ordinaryStepCost2: 2;
      readonly connectedOrthogonalStepCost2: 1;
    }
  | { readonly kind: "OWNED_CITY_CAPACITY_BONUS"; readonly capacity: 1 }
  | { readonly kind: "ADJACENT_START_TURN_HEALING"; readonly amount: 6 }
  | { readonly kind: "LAND_ROAD_POPULATION"; readonly amount: 1 }
  | { readonly kind: "MARKET_INCOME_MULTIPLIER"; readonly multiplier: 2 }
  | { readonly kind: "ARMS_INDUSTRY_DISCOUNT"; readonly coins: 1 }
  | { readonly kind: "LAND_TRADE_INCOME"; readonly coins: 1 }
  /**
   * `pulp-wars-poc-7r76` (`pulp_wars-5ti.12`): active Ports of two own
   * cities join the connection network over the sea, as a Road does. It
   * replaced `SEA_TRADE_INCOME` (Navigation's separate Coin).
   */
  | { readonly kind: "SEA_LINK" }
  /** Revision 17 Goblins: Coins for each credited hostile kill (2 since 7r50). */
  | { readonly kind: "PLUNDER"; readonly coins: 2 }
  | { readonly kind: "CAPTAIN_SUPPORT" }
  /** Revision 13 Undead: Necromancer Frenzy (Rally) and Raise Dead. */
  | { readonly kind: "NECROMANCER_SUPPORT" }
  /**
   * Goblin explosions and Berserk (`pulp_wars-w49.35`): the Orc Warboss's
   * Berserk (the `RALLY` command, radius 2), which replaced WAAAGH!.
   */
  | { readonly kind: "BERSERK_SUPPORT" }
  /**
   * Revision 19 Dinosaurs: Nesting (the Dinosaur `FORTIFICATION`): Eggs laid
   * by the owner have `eggHp` more HP and hatch `hatchTurns` sooner.
   * Revision 20: every city the owner owns has `citySlots` more unit slots.
   * The Dinosaur pass, correction (`pulp_wars-w49.15`, 7r53): `hatchTurns`
   * is 0. With one turn off, every Egg but the T-Rex's hatched at the start
   * of the next turn and the faction's Eggs were never at risk (32 laid and
   * none lost in a hand-played game); the Shaman's Hatch is the way to
   * speed an Egg.
   */
  | {
      readonly kind: "NESTING";
      readonly eggHp: 4;
      readonly hatchTurns: 0;
      readonly citySlots: 1;
    }
  /**
   * Revision 20 Dinosaurs: Wallbreaker (the Dinosaur `EXPLOSIVES`): the
   * attacks of the owner's growing land-form units ignore City Walls.
   */
  | { readonly kind: "WALLBREAKER" }
  /**
   * The Undead pass, correction (`pulp_wars-w49.13`): Pestilence (the
   * Undead `EXPLOSIVES`): the attacks of the owner's units with the
   * `PLAGUE` ability (the Lich) plague. Without it a Lich's shot and its
   * splash deal their damage and plague nobody.
   */
  | { readonly kind: "PESTILENCE" }
  /**
   * Full-strength risings (`pulp_wars-1uof`, 7r139): Grave Rites (the Undead
   * `PLANNING`): the owner's Raise Dead Skeletons rise at full HP (at
   * `RAISE_DEAD_SKELETON_HP_V7`, 5, without it).
   */
  | { readonly kind: "WHOLE_SKELETONS" }
  /**
   * Full-strength risings (`pulp_wars-1uof`, 7r139): Pestilence (the Undead
   * `EXPLOSIVES`) also makes every new Zombie of the owner (an Infect, a
   * Bitten rising, a digested victim spat out) rise at full HP (at 12
   * without it).
   */
  | { readonly kind: "WHOLE_ZOMBIES" }
  /**
   * The Martian revision: the Brain's Psychic Command (Rally) and Mind
   * Control (the Martian `ADMINISTRATION`).
   */
  | { readonly kind: "BRAIN_SUPPORT" }
  /**
   * The Martian revision: Force Fields (the Martian `FORTIFICATION`): the
   * owner's Shields also recharge at the end of its turn. The Martian pass
   * (`pulp_wars-w49.14`, 7r52): and its Shield Projectors project the Force
   * Field (without it a Projector covers nobody).
   */
  | { readonly kind: "FORCE_FIELDS" }
  // `HEAT_SINKS` (the Martian `FIELDCRAFT`, 7r52: a Ray Gunner's full-power
  // ray left it not Cooling) retired with Cooling (`pulp_wars-bxpj`, 7r145):
  // no Cooling is every ray's baseline, and Heat Sinks keeps only the Human
  // Fieldcraft unlocks.
  /**
   * The Martian revision: the Disintegrator (the Martian `EXPLOSIVES`): the
   * owner's heat rays ignore the defender's fortification.
   */
  | { readonly kind: "DISINTEGRATOR" }
  /**
   * The Ice Folk revision (docs/product/RULESET_7_ICE_FOLK.md section 4):
   * the Ice Witch's Cold Snap (the Ice Folk `ADMINISTRATION`).
   */
  | { readonly kind: "WITCH_SUPPORT" }
  /**
   * The Ice Folk revision, Deep Winter (the Ice Folk `FORTIFICATION`):
   * neutral land within two tiles of each own city center is Snow, and
   * Recover heals 6 in own territory.
   */
  | { readonly kind: "DEEP_WINTER" }
  /**
   * The Ice Folk revision, Brittle (the Ice Folk `EXPLOSIVES`): the Shatter
   * threshold is 4 instead of 3.
   */
  | { readonly kind: "BRITTLE" }
  /**
   * The Dwarf revision (docs/product/RULESET_7_DWARVES.md section 4): the
   * Engineer's Repair (the Dwarf `ADMINISTRATION`, no Rally).
   */
  | { readonly kind: "ENGINEER_SUPPORT" }
  /** The Dwarf revision: Engineers Assemble Gunners (`MARKSMANSHIP`). */
  | { readonly kind: "ASSEMBLE" }
  /** The Dwarf revision: Dive, a bomb deals 7 instead of 6 (the Dwarf `RAIDING`). */
  | { readonly kind: "DIVE" }
  /** The Dwarf revision: Dig In (the Dwarf `FORTIFICATION`). */
  | { readonly kind: "DIG_IN" }
  /**
   * The Dwarf revision: Blasting Charges (the Dwarf `EXPLOSIVES`):
   * eruptions deal 3 and Steam Cannon shots ignore fortification.
   */
  | { readonly kind: "BLASTING_CHARGES" }
  /**
   * The Ledger (`pulp_wars-v0uy`, 7r155): Compound Interest (the Dwarf
   * `COMMERCE`, beside its shared unlocks): the blood-debt bonus is
   * `COMPOUND_INTEREST_ATTACK_V7` and every debt collected pays
   * `COMPOUND_INTEREST_COINS_V7` more.
   */
  | { readonly kind: "COMPOUND_INTEREST" }
  /**
   * The Candy revision (docs/product/RULESET_7_CANDY.md section 4): the
   * Confectioner's Re-bake and Top-Up (the Candy `ADMINISTRATION`, no
   * Rally; the Candy redesign replaced Frosting with Top-Up).
   */
  | { readonly kind: "CONFECTIONER_SUPPORT" }
  /**
   * The Candy revision, Home Sweet Home (the Candy `FORTIFICATION`): a
   * Rushed unit that ends its turn on or next to an own city center does not
   * Crash.
   */
  | { readonly kind: "HOME_SWEET_HOME" }
  /**
   * The Candy revision, Peppermint Surprise (the Candy `EXPLOSIVES`): an
   * enemy that eats the owner's Crumbs takes `PEPPERMINT_DAMAGE_V7`.
   */
  | { readonly kind: "PEPPERMINT_SURPRISE" }
  /**
   * The Cultists (docs/product/RULESET_7_CULTISTS.md section 11): the
   * Summoner's Sacrifice and Seize (the Cult `ADMINISTRATION`, no Rally and
   * no Tend Wounded). The abilities are the Summoner's own, so this unlock
   * is what the technology shows; it gates nothing by itself.
   */
  | { readonly kind: "SUMMONER_SUPPORT" }
  /**
   * The Cultists (section 5.3): Offering (the Cult `FARMING`, shown as
   * Harvest Rites): an own city gives up population for Favour.
   */
  | { readonly kind: "OFFERING" }
  /**
   * The Cultists (section 7.3): the Great Summoning (the Cult `EXPLOSIVES`,
   * shown as The Stars Are Right): a Summoner and three chanters call the
   * Herald for 18 Favour.
   */
  | { readonly kind: "GREAT_SUMMONING" }
  /**
   * The Cultists (section 9.2): Switcheroo (the Cult `SCOUTING`, shown as
   * Familiars): a Familiar swaps places with a unit within 2 tiles.
   */
  | { readonly kind: "SWITCHEROO" }
  /**
   * The Cult redesign (docs/product/RULESET_7_CULT_REDESIGN.md section 8.4,
   * `pulp_wars-mch9.31`): Tentacles (the Cult `CHIVALRY`): a Summoner of the
   * tree may call a Tentacle (it was the retired Caller's).
   */
  | { readonly kind: "TENTACLES" }
  /**
   * The Cult redesign (docs/product/RULESET_7_CULT_REDESIGN.md sections 5
   * and 7.4, `pulp_wars-mch9.37`): Gibbering Masses (the Cult
   * `METALLURGY`): a Summoner of the tree may summon a Gibbering Mass.
   */
  | { readonly kind: "SUMMON_MASS" }
  | { readonly kind: "OVERRUN" }
  | {
      readonly kind: "CHARGE_BONUS";
      readonly attack: 1;
      readonly minimumMove: 2;
    }
  | { readonly kind: "MELEE_FIELD_DEMOLITION" }
  /**
   * Tuning 3 (`pulp_wars-w49.3`): the Forest cover of the owner's ground
   * units (`TERRAIN_COVER_V7`); without it a Forest gives no cover.
   */
  | { readonly kind: "FOREST_COVER" }
  /**
   * Tuning 4 (`pulp_wars-w49.3`): a Forest never ends the Move of the
   * owner's ground units, whatever their role. It waives the Forest stop
   * only; the Snow stop still reads `FOREST_MOVEMENT_FREEDOM`'s roles.
   */
  | { readonly kind: "FOREST_MARCH" }
  | { readonly kind: "NAVAL_TRAINING_DISCOUNT"; readonly coins: 2 }
  /**
   * The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 4.1):
   * Seamanship, the owner's Patrol Boats ram.
   */
  | { readonly kind: "RAM" }
  /**
   * The naval branch (section 4.2): Seamanship, the owner's ships board a
   * crippled enemy ship by attacking it (`pulp_wars-3u8d`, 7r131; the
   * `COMMAND` unlock of a `BOARD` command before).
   */
  | { readonly kind: "BOARDING" }
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 3.3 G1, `pulp_wars-5ti.16`): Powder Kegs, the Goblin `SEAMANSHIP` in
   * place of Board. The owner's Fire Rafts (the Goblin `PATROL_BOAT`) may
   * Kaboom afloat.
   */
  | { readonly kind: "FIRE_RAFTS" }
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 4.3 U1, `pulp_wars-5ti.17`): Drowned Crews, the Undead `SEAMANSHIP` in
   * place of Board. A hostile ship the owner's ships sink by attack or
   * retaliation rises at once as the owner's Ghost Ship.
   */
  | { readonly kind: "DROWNED_CREWS" }
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 6.3 M2, `pulp_wars-5ti.19`): Hover Pods, the Martian `SEAMANSHIP` in
   * place of Board. The owner's foot units (land form, `GROUND` movement)
   * may make the last step of a Move onto adjacent free Shallow Water and
   * launch there with no Port.
   */
  | { readonly kind: "HOVER_PODS" }
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 7.3 W2, `pulp_wars-5ti.20`): Sea Tunnels, the Dwarf `SEAMANSHIP` in
   * place of Board. The owner's Steam Moles may tunnel under explored
   * Shallow Water that is not ice (`seaTunnelPassableV7`); the destination
   * and the rider's tile stay land.
   */
  | { readonly kind: "SEA_TUNNELS" }
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 8.3 C2, `pulp_wars-5ti.21`): Sugar Sails, the Candy `SEAMANSHIP` in
   * place of Board. The owner's ships (the Gumdrop Tug, the Pie Galleon,
   * and the Choco Sub) may Sugar Rush afloat (`sugarRushRejectionV7`).
   */
  | { readonly kind: "SUGAR_SAILS" }
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 9.3 K1, `pulp_wars-5ti.22`): Offerings to the Deep, the Cult
   * `SEAMANSHIP` in place of Board. A hostile unit afloat that an own ship
   * (the Black Gondola, the Galleon of the Eye, the Kraken) kills by its
   * attack or its retaliation pays half its value in Favour
   * (`deepOfferingFavourV7`).
   */
  | { readonly kind: "DEEP_OFFERINGS" }
  /**
   * The naval branch (section 5.4): Harbours, every active Port and
   * Shipyard of the owner gives `population` more live population.
   */
  | { readonly kind: "HARBOURS"; readonly population: 1 }
  /**
   * The frozen sea (naval branch section 8.4): the owner's freezes make
   * ice on Shallow Water (Rime, the Ice Folk `SHORECRAFT`), or Deep Water
   * too (Pack Ice, the Ice Folk `NAVIGATION`); the one Freeze effect
   * (`pulp_wars-xv0t`, 7r133).
   */
  | { readonly kind: "FREEZE"; readonly depth: "SHALLOW" | "DEEP" }
  // (`LONG_FREEZE`, Hoarfrost's longer Freeze line, retired with the
  // `FREEZE` command: the one Freeze effect, `pulp_wars-xv0t`, 7r133.
  // `BLACK_ICE` and `GLACIER`, with thick ice, the cracked state and ice
  // cover, retired with the naval branch rebuilt, `pulp_wars-tzk6`, 7r137.)
  /**
   * The naval branch rebuilt (`pulp_wars-tzk6`, 7r137,
   * docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.4): Harpoons (the
   * Ice Folk `SEAMANSHIP`, the Ram's twin). Every attack of the owner's
   * units on a unit afloat (naval or embarked form) has
   * `HARPOON_ATTACK2_V7` more Attack.
   */
  | { readonly kind: "HARPOONS" }
  /**
   * The naval branch rebuilt (section 3.4): Under the Ice (the Ice Folk
   * `SUBMERSIBLES`, the Submarine's and Harbours' twin): the dive between
   * Fishing Holes, `UNDER_THE_ICE_POPULATION_V7` more population from every
   * Fishing Hole and Ice Fortress, and the Harbours bonus on every active
   * captured dock.
   */
  | { readonly kind: "UNDER_THE_ICE" }
  | { readonly kind: "FIRST_HOSTILE_CAPTURE_SPOILS"; readonly coins: 2 };

export interface TechnologyNodeV7 {
  readonly id: TechnologyIdV7;
  readonly branch: TechnologyBranchIdV7;
  readonly tier: 1 | 2 | 3;
  readonly prerequisites: readonly TechnologyIdV7[];
  readonly unlocks: readonly TechnologyUnlockV7[];
  readonly unlockedRoles: readonly UnitRoleIdV7[];
}

export type UnitRoleAbilityV7 =
  | "ATTACK"
  | "CAPTURE"
  | "CHARGE"
  | "RALLY"
  | "TEND_WOUNDED"
  | "OVERRUN"
  | "ESCAPE"
  | "PUSH"
  // Revision 13 Undead ability identifiers.
  | "RAISE_DEAD"
  | "DEVOUR"
  | "INFECT"
  | "LIFESTEAL"
  | "WAIL"
  // Revision 14: a Lich attack plagues living survivors; Zombie damage bites
  // living land units; a Vampire attack receives no retaliation.
  | "PLAGUE"
  | "BITE"
  | "UNANSWERED"
  // The Vampire and Banshee rework (`pulp_wars-ty6i`): the Vampire's Feast
  // (a kill heals it fully and allows one more attack this turn), the
  // Banshee's Terror (enemies its Wail wounds cannot strike back until the
  // end of the turn) and Ethereal (enemy zones of control do not stop it).
  | "FEAST"
  | "TERROR"
  | "ETHEREAL"
  // Revision 17 Goblins: goblin-crewed units may blow themselves up (the
  // KABOOM command); the Troll regenerates.
  | "KABOOM"
  | "REGENERATE"
  // Revision 19 Dinosaurs: the Shaman Hatch (a command), the Spitter's
  // Acid, the Ankylosaurus's Armoured, and growth from kills instead of
  // Promotion. Revision 20: the Triceratops's passive Charge! (`LINEBREAKER`;
  // `CHARGE` is the Raider's) replaces the Stampede command.
  | "LINEBREAKER"
  | "HATCH"
  | "ACID"
  | "ARMOURED"
  | "GROW"
  // The Martian revision: heat rays (Ray Gunner, Tripod, Colossus), the
  // Tripod's Pierce, the Shield Projector's Force Field, the Saucer's Beam
  // Down, the Brain's Mind Control, the Mothership's Tractor Beam, and the
  // public mirrors of the movement modes `FLY` and `STRIDE`.
  | "HEAT_RAY"
  | "PIERCE"
  | "FORCE_FIELD"
  | "BEAM_DOWN"
  | "MIND_CONTROL"
  | "TRACTOR_BEAM"
  | "FLY"
  | "STRIDE"
  // The Mothership redesign (`pulp_wars-ewpj`, 7r108): the Mothership's
  // Shield Canopy (passive). Its Mass Beam Down (`MASS_BEAM_DOWN`) retired
  // with `pulp_wars-eg3k` (7r146): the Mothership has `BEAM_DOWN`, up to
  // `MOTHERSHIP_BEAMS_PER_TURN_V7` beams a turn (role mechanic
  // `mothershipBeam`).
  | "SHIELD_CANOPY"
  // The Ice Folk revision (section 3): Mountain-born, the Yeti's Rockfall,
  // the Snow Hunter's Cold Blood, the Mammoth's Sweep and Trample, the Ice
  // Witch's Blizzard and Cold Snap, the Snow Golem's Boulders (its Snowball
  // since `pulp_wars-3qtp`, 7r134). The Ice Folk roster rework (`pulp_wars-s55m.4`, 7r125): the Frost Wyrm's Frost
  // Breath replaced the Sabretooth's Prowl. The one Freeze effect
  // (`pulp_wars-xv0t`, 7r133): the Frost Giant's Cold Wake (its Cold Aura
  // before); the Sled's Bolas, the Witch's Frost
  // Bolt, and every role's `FREEZE` retired.
  | "MOUNTAIN_BORN"
  | "ROCKFALL"
  | "COLD_BLOOD"
  | "SWEEP"
  | "TRAMPLE"
  | "BLIZZARD"
  | "COLD_SNAP"
  | "SNOWBALL"
  | "FROST_BREATH"
  | "COLD_WAKE"
  // The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): the Ice Witch's Snow
  // Balm (heal and thaw the own units around her; her other primary
  // action beside Cold Snap).
  | "SNOW_BALM"
  // Ice Folk Freeze (`pulp_wars-w49.37`): the Mammoth's Stampede.
  | "STAMPEDE"
  // The Dwarf revision (section 3): the Hammerer rides the tunnel and digs
  // in; the Gyrocopter's bombing run; clockwork and the Gunner's two shots;
  // the Steam Mole's Tunnel and eruption; the Engineer's Assemble; the Steam
  // Cannon's Knockback; the Steam Tank's Plated. Repair keeps the
  // `TEND_WOUNDED` literal.
  | "RIDES_TUNNEL"
  | "DIG_IN"
  | "BOMB_RUN"
  | "CLOCKWORK"
  | "TWIN_SHOT"
  | "TUNNEL"
  | "ERUPTION"
  | "ASSEMBLE"
  | "KNOCKBACK"
  | "PLATED"
  // Dwarf crowd control (`pulp_wars-w49.33`): the Whirligig's Whirl and the
  // Engineer's Barricade.
  | "WHIRL"
  | "BARRICADE"
  // The Candy revision (section 3): every Candy land role's Sugar Rush, the
  // Marshmallow's and the Golem's Bounce, the Pie Launcher's Splat, the
  // Confectioner's Re-bake, and the Gumball Gunner's Sugar Toss. Frosting
  // keeps the `TEND_WOUNDED` literal.
  | "SUGAR_RUSH"
  | "BOUNCE"
  | "SPLAT"
  | "REBAKE"
  | "SUGAR_TOSS"
  // The Candy redesign (docs/product/RULESET_7_CANDY_REDESIGN.md section
  // 12): the Toffee Trooper's Sticky Toffee, the Donut Racer's Glaze Trail,
  // the Gumball Gunner's Ricochet, the Chocolate Bunny's Bunny Hop and
  // Thump, the Jawbreaker's Toothache, and the Confectioner's Top-Up.
  | "STICKY"
  | "GLAZE_TRAIL"
  | "RICOCHET"
  | "HOP"
  | "THUMP"
  | "TOOTHACHE"
  | "TOP_UP"
  // The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md sections 4.1,
  // 5.2, and 5.3): the Patrol Boat's Ram, and the Submarine's Submerged and
  // Torpedo.
  | "RAM"
  | "SUBMERGED"
  | "TORPEDO"
  // Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
  // 2 rule 6, `pulp_wars-5ti.16`): a sea beast (a role whose mechanics have
  // `seaBeast`) is never boarded: the Dinosaur Plesiosaur
  // (`pulp_wars-5ti.18`), and the Cult Kraken from its bead.
  | "SEA_BEAST"
  // The Ice Folk sea beasts (`pulp_wars-lf1r`, 7r142): an Ice Folk unit
  // afloat (the Narwhal Riders, the Iceberg, the Orca) swims on ice as on
  // water and never goes on land (`unitSailsIceV7`).
  | "ICE_SWIMMER"
  // Themed naval branches (section 4.3 U1, `pulp_wars-5ti.17`): an Undead
  // ship's Drowned Crew (with Drowned Crews, a hostile ship it sinks rises
  // as the owner's Ghost Ship).
  | "DROWNED_CREW"
  // The giants' signatures (docs/product/RULESET_7_GIANTS.md section 6):
  // the Human Juggernaut's Crushing Shove, the Undead Abomination's Swallow,
  // the Goblin Troll's Goblin Toss, the Dinosaur Brontosaurus's Thunder
  // Stomp, the Martian Colossus's Overstride, the Ice Folk Frost Giant's
  // Glacial Smash, the Dwarf Brass Titan's Siege Hammer, and the Candy
  // Gingerbread Giant's Break Off. The Giant Spider has none of them.
  | "CRUSH"
  | "SWALLOW"
  | "TOSS"
  | "STOMP"
  | "OVERSTRIDE"
  | "GLACIAL_SMASH"
  | "SIEGE_HAMMER"
  | "BREAK_OFF"
  // The Cultists (`pulp_wars-mch9.4`, docs/product/RULESET_7_CULTISTS.md
  // sections 5.1 and 5.2): the Summoner's Sacrifice and Seize. (The
  // Chosen's Martyr retired with the Chosen in the Cult redesign,
  // `pulp_wars-mch9.31`.)
  | "SACRIFICE"
  | "SEIZE"
  // The Cultists (`pulp_wars-mch9.5`, sections 6.1, 6.2, 8.1, 8.4, and
  // 8.5): the Summoner's Summon, every robed cultist's Channel, the Idol
  // Bearer's Behold!, the Thing in the Cellar's Anchor, and the Horror's
  // Boo!.
  | "SUMMON"
  | "CHANNEL"
  | "BEHOLD"
  | "ANCHOR"
  | "BOO"
  // The Cultists (`pulp_wars-mch9.7`, sections 7.4, 4.2, and 8.6): the
  // Stargazer's Star-fall, and the Herald's Ravage, Unstoppable, and
  // Proclaim. (The Great Summoning is the Summoner's, by the capability
  // `greatSummoning`.)
  | "STARFALL"
  | "RAVAGE"
  | "UNSTOPPABLE"
  | "PROCLAIM"
  // The Cultists (`pulp_wars-mch9.8`, sections 8.7, 9, and 8.2): the
  // Initiate's Pamphlets, the Familiar's Switcheroo, the Hexer's Ribbit, the
  // Summoner's Tentacle (the Caller's until the Cult redesign,
  // `pulp_wars-mch9.31`, which also retired the Chosen's Pick Me!), and the
  // Tentacle's Grab. `pulp_wars-n5fa` (7r130): `RIBBIT` is a trait of the
  // Hexer's attack (a target it leaves alive becomes a frog), no command.
  | "PAMPHLETS"
  | "SWITCHEROO"
  | "RIBBIT"
  | "TENTACLE"
  | "GRAB"
  // The Cult redesign (`pulp_wars-mch9.34`, RULESET_7_CULT_REDESIGN.md
  // section 8.2): every robed cultist's Join the chant, beside a Stargazer
  // whose Star-fall is pending.
  | "JOIN_CHANT"
  // The Cult redesign (`pulp_wars-mch9.36`, section 7.3): the Imp's Brood
  // (one strand holds an Imp and up to two own Imps beside it) and Swarm
  // (a unit beside two or more of a seat's Imps cannot strike back at them).
  | "BROOD"
  | "SWARM"
  // The Cult redesign (`pulp_wars-mch9.37`, section 7.4): the Gibbering
  // Mass's Doorstep (on or beside an own city center, or beside an own
  // standing idol, it needs no strand) and Drag (a hostile unit that begins
  // a Move beside it moves one tile).
  | "DOORSTEP"
  | "DRAG"
  // Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
  // 9.3 K1, `pulp_wars-5ti.22`): a Cult ship's Offering (with Offerings to
  // the Deep, a hostile unit afloat it kills pays half its value in
  // Favour). The Kraken's Drag afloat is the Mass's `DRAG` with the role
  // mechanic `dragsAfloat`.
  | "DEEP_OFFERING";

/**
 * The Martian revision (section 7): how a land-form unit moves. `STRIDE`
 * (walkers) and `FLY` (flyers) are the Martian machines; every other role of
 * every faction is `GROUND`.
 */
export type MovementModeV7 = "GROUND" | "STRIDE" | "FLY";

export interface EffectiveRoleRuleV7 {
  readonly role: UnitRoleIdV7;
  readonly label: string;
  readonly tacticalRole:
    | "LINE"
    | "SKIRMISHER"
    | "RANGED"
    | "DEFENDER"
    | "SUPPORT"
    | "SIEGE"
    | "BREAKTHROUGH"
    | "MYTHIC"
    | "NAVAL_SCREEN"
    | "NAVAL_CAPITAL"
    // The naval branch (section 3.2): the Submarine.
    | "NAVAL_HUNTER";
  readonly cost: number | null;
  readonly maxHp: number;
  readonly attack2: number;
  readonly defense2: number;
  readonly move: number;
  readonly range: number;
  readonly minimumRange: number;
  readonly sightRadius: number;
  readonly technology: TechnologyIdV7 | null;
  readonly mayUsePrimaryActionAfterMove: boolean;
  readonly abilities: readonly UnitRoleAbilityV7[];
}

/**
 * Engine-only per-role mechanics that the historical role-rule shape does not
 * carry. They resolve through the owner's faction like every role rule.
 */
export interface RoleMechanicsV7 {
  /** A melee kill moves the surviving attacker onto the defender's tile. */
  readonly advancesAfterKill: boolean;
  /** An attack splashes onto units around the primary target. */
  readonly splash: boolean;
  /**
   * Revision 17 splash target mode: `HOSTILE` (Battleship, Lich) splashes
   * only hostile units; `ALL` (the Goblin Bomb Chucker's bomb) splashes
   * every other unit, own and allied included (friendly fire). Irrelevant
   * without `splash`.
   */
  readonly splashTargets: "HOSTILE" | "ALL";
  /**
   * Revision 17: the role may `BUILD_FIELD_DEFENSE` (with Fortification):
   * the Fighter and Guard roles of every faction except the Goblin Goblin.
   */
  readonly buildsFieldDefense: boolean;
  /** Revision 17: Rally (Frenzy, Berserk) reach in Chebyshev distance. */
  readonly rallyRadius: 1 | 2;
  /**
   * Goblin explosions and Berserk (`pulp_wars-w49.35`): what the role's
   * `RALLY` does. `INSPIRE` (Rally, Frenzy, War Drums, Psychic Command)
   * makes its targets Inspired; `BERSERK` (the Orc Warboss, which replaced
   * WAAAGH! and its `rallyReachesSupportAndSiege`) makes every own
   * land-form unit in reach that has not moved this turn Berserk
   * (`berserkThisTurn`): +1 Move and no stop in hostile zones of control
   * until the end of the turn.
   */
  readonly rallyEffect: "INSPIRE" | "BERSERK";
  /** Revision 17: fixed Kaboom damage, or null without Kaboom. */
  readonly kaboomDamage: number | null;
  /** Revision 17: fixed death-blast damage, or null for a non-exploder. */
  readonly deathBlastDamage: number | null;
  /** Revision 17: HP regenerated at its owner's Start Turn (the Troll). */
  readonly regeneration: number;
  /**
   * The Goblin pass (`pulp_wars-w49.12`, 7r50): the most Gang Up, in whole
   * Attack, the role's attacks get, under its faction's maximum: 0 for the
   * Goblin Bomb Chucker (a bomb is thrown before the mob closes in), 1 for
   * the Rocket Cart (the correction pass: one spotter), and
   * `GANG_UP_MAX_ATTACK_V7` (3 since `pulp_wars-w49.43`, 7r101; it counted
   * two helpers before) for every other role. Irrelevant for a faction
   * without Gang Up.
   */
  readonly gangUpLimit: 0 | 1 | 3;
  /**
   * The Goblin pass: Blast-proof (the Orc Brute). In land form the unit is
   * not hit by an explosion (Kaboom, death blast, Blast Mountain) or by the
   * splash of an attack on a unit next to it.
   */
  readonly blastProof: boolean;
  /**
   * The Goblin pass: Crash (the Scrap Buggy). The unit may Kaboom after it
   * has attacked, also while a Ram continuation is waiting.
   */
  readonly kaboomAfterAttack: boolean;
  /**
   * Revision 19: the city capacity the unit (or its Egg) uses: 2 for the
   * Triceratops, T-Rex, and Brontosaurus, 1 for every other role.
   */
  readonly capacitySlots: 1 | 2;
  /**
   * Revision 19: the Egg's hatch time in owner Start Turns, or null for a
   * role that is not egg-laid.
   */
  readonly hatchTurns: 1 | 2 | 3 | 4 | null;
  /**
   * Revision 20 Charge!: `attack2` per tile moved this turn before the
   * attack, up to `RUN_UP_MAXIMUM_TILES_V7` tiles (0 without Charge!).
   */
  readonly runUpBonus2: 0 | 2;
  /** Revision 19 Armoured: damage removed from every hit of 2 or more. */
  readonly armourReduction: 0 | 1;
  /**
   * The Martian revision (section 5.1): the role's Shield maximum (0 for
   * every role of every other faction). The Martian ships have one since
   * the Hover Fleet (`pulp_wars-5ti.19`).
   */
  readonly shield: 0 | 1 | 2 | 3 | 4;
  /** The Martian revision (section 7): the role's movement mode. */
  readonly movementMode: MovementModeV7;
  /**
   * The Ice Folk revision (section 7.1): Mountain-born. In land form the
   * unit enters a Mountain without Engineering and a Mountain does not end
   * its Move. False for every role of every other faction.
   */
  readonly mountainBorn: boolean;
  /**
   * The Ice Folk revision (section 6.2): Glide. In land form a step from a
   * frozen tile onto a frozen tile (Snow or ice; ice since
   * `pulp_wars-ecnj`, 7r135, when Skate, Runners and the Sled's glide
   * through zones of control went) costs one half-point, like a step off a
   * Road node, never less (`pulp_wars-1wy.3`: both ends). True for every
   * Ice Folk land role except the Frost Wyrm (a flyer; the Sabretooth
   * before `pulp_wars-s55m.4`); false for every other faction.
   */
  readonly glides: boolean;
  /**
   * The Ice Folk revision (section 7.7): Prowl. Entering hostile zone of
   * control does not end the unit's Move (the Human Raider; the Sabretooth
   * until `pulp_wars-s55m.4`).
   */
  readonly ignoresZocStops: boolean;
  /**
   * The Ice Folk revision (section 7.5): Sweep, every attack also hits the
   * hostile units on the two flank tiles. Since `pulp_wars-3qtp` (7r134)
   * each flank hit is the attack's ordinary formula damage on that unit (a
   * fixed `sweepDamage` 2 before).
   */
  readonly sweeps: boolean;
  /**
   * The Ice Folk revision (section 7.5): Trample, every attack destroys
   * Field Defense on the target's tile (reason `TRAMPLE`).
   */
  readonly tramplesFieldDefense: boolean;
  /**
   * Every attack ignores the defender's fortification for the whole
   * exchange (cover stays): the Herald. (The Snow Golem's Boulders had it
   * until `pulp_wars-3qtp`, 7r134, and its Planted bonus went then too.)
   */
  readonly ignoresFortification: boolean;
  /**
   * The Ice Folk revision (section 7.2): the `attack2` of a Rockfall (an
   * attack at distance 2 from a Mountain), or 0 without Rockfall.
   */
  readonly rockfallAttack2: number;
  /** The Ice Folk revision (section 7.4): the Cold Blood `attack2` bonus. */
  readonly coldBloodBonus2: number;
  /**
   * The Undead pass, correction (`pulp_wars-w49.13`): Carrion, the
   * `attack2` bonus of the unit's own attack on a Bitten or Plagued unit
   * (the Ghoul 2), or 0.
   */
  readonly carrionBonus2: number;
  /**
   * The Dinosaur pass (`pulp_wars-w49.15`, 7r53): Pack Hunt, the `attack2`
   * bonus of the unit's own attack on a unit that stands next to a
   * dinosaur (a land-form growing unit) of the attacker's owner (the
   * Caveman 2), or 0.
   */
  readonly packHuntBonus2: number;
  // The Martian strength pass (`pulp_wars-bxpj`, 7r145) retired
  // `heatSink` (the Ray Gunner's ray did not overheat with Heat Sinks).
  // The Martian strength pass (`pulp_wars-bxpj`, 7r145) retired
  // `rallyCools` (the Brain's Psychic Command every second turn) with the
  // Cooling list: a Brain commands every turn, like a Captain.
  /**
   * The Dwarf revision (docs/product/RULESET_7_DWARVES.md section 2.3): a
   * construct (Clockwork Gunner, Brass Titan) is fully mechanical: not
   * living, no Grave, Mind Control-immune, never mends itself. False for
   * every role of every other faction.
   */
  readonly construct: boolean;
  /**
   * The Dwarf revision (section 7.1): Unflinching, an `ATTACK` by the unit
   * in land form uses its maximum HP for its own force.
   */
  readonly unflinchingAttack: boolean;
  /** The Dwarf revision (section 9.1): Repair heals it as a machine. */
  readonly repairsAsMachine: boolean;
  /**
   * The Dwarf revision (section 9.1): the Engineer's Repair heals a machine
   * this much (null for every other healer, which heals 2).
   */
  readonly repairMachineHeal: number | null;
  /**
   * The Shaman's Tend Wounded heals every target this much (null for every
   * other healer, which heals 2; the Engineer's `repairMachineHeal` is
   * apart). `pulp_wars-9nyy`, 7r148 (the Dinosaur pass's correction, `7r53`,
   * healed only a hatched dinosaur 4).
   */
  readonly tendHeal: number | null;
  /** The Dwarf revision (section 8): the role digs in (Hammerer, Mole). */
  readonly digsIn: boolean;
  /** The Dwarf revision (section 5.1): the Tunnel range, or 0 without. */
  readonly tunnelRange: number;
  /**
   * `pulp_wars-ev6q` (7r129): Roads give the role no Move bonus. A step
   * from a Road node costs a whole step and a Road edge waives no stop, so
   * the Steam Mole's Move is always one tile and every tile 2 or 3 away
   * means its Tunnel alone.
   */
  readonly ignoresRoads: boolean;
  /** The Dwarf revision (section 5.5): the role rides a Mole's tunnel. */
  readonly ridesTunnel: boolean;
  /** The Dwarf revision (section 6): the role makes bombing runs. */
  readonly bombs: boolean;
  /**
   * The Dwarf revision (section 7.3): the shots of a turn on which the unit
   * had not moved at its first shot (2 for the Clockwork Gunner), or 1.
   */
  readonly unmovedShots: 1 | 2;
  /**
   * Tuning 5 (`pulp_wars-w49.4`): Open to ranged. The role's Defense in
   * half-points against an attack from two or more tiles, in place of
   * `defense2` (fortification and cover apply on top as usual); null for a
   * role that defends alike at every distance. Only the Human Guard has it.
   */
  readonly rangedDefense2: number | null;
  /** The Dwarf revision (section 10.1): the Steam Cannon's Knockback. */
  readonly knockback: boolean;
  /**
   * The Dwarf revision (section 10.2): Plated, the most HP one instance of
   * damage takes (the Steam Tank's 4), or null.
   */
  readonly plated: number | null;
  /**
   * The Martian balance revision (docs/product/RULESET_7_BALANCE_MARTIAN_ICE.md
   * section 5.3): the role's `TRACTOR_BEAM` is the Heavy Tractor Beam (the
   * Mothership): reach 2 to `HEAVY_TRACTOR_RANGE_V7`, a pull of up to
   * `HEAVY_TRACTOR_PULL_V7` tiles, and free once a turn instead of a primary
   * action. False for every other role (the Saucer's pull is the ordinary
   * primary-action Tractor Beam).
   */
  readonly heavyTractorBeam: boolean;
  /**
   * The Mothership redesign (`pulp_wars-ewpj`, 7r108): the Shield Canopy.
   * At every Shield recharge of its owner, Start Turn and End Turn alike,
   * each other own shielded unit on one of the eight tiles around the
   * land-form unit is covered like a Force Field (to
   * `FORCE_FIELD_SHIELD_V7`), with no technology needed. The Martian
   * Mothership only.
   */
  readonly shieldCanopy: boolean;
  /**
   * `pulp_wars-eg3k` (7r146): the role's `BEAM_DOWN` is the Mothership's.
   * It picks a passenger up only from within `BEAM_DOWN_PICKUP_RANGE_V7`
   * (no city pick-up), sets it down on any tile within
   * `MOTHERSHIP_BEAM_RANGE_V7`, and beams up to
   * `MOTHERSHIP_BEAMS_PER_TURN_V7` times a turn (the first spends its
   * primary action). False for every other role (the Saucer's Beam Down sets
   * one unit down next to it, once a turn).
   */
  readonly mothershipBeam: boolean;
  /**
   * The Candy redesign (docs/product/RULESET_7_CANDY_REDESIGN.md section
   * 7.1): Sticky Toffee. A unit the role hits in an `ATTACK` exchange (its
   * target, or the attacker it strikes back at) is Stuck (the Toffee
   * Trooper). False for every other role.
   */
  readonly sticky: boolean;
  /**
   * The Candy redesign (section 7.2): Glaze Trail. The tiles the role's
   * Move leaves are Glazed for the rest of the turn (the Donut Racer).
   */
  readonly glazeTrail: boolean;
  /**
   * The Candy redesign (section 7.3): Ricochet. An attack from distance 2
   * bounces half its hit onto the weakest hostile neighbour of the target
   * (the Gumball Gunner).
   */
  readonly ricochet: boolean;
  /**
   * The Candy redesign (section 7.7): Bunny Hop. The role's Move may jump
   * one tile (the Chocolate Bunny).
   */
  readonly hop: boolean;
  /**
   * The Candy redesign (section 7.7): Thump. The fixed damage every attack
   * of the role deals to each other hostile unit around it (the Chocolate
   * Bunny's 2), or 0.
   */
  readonly thumpDamage: number;
  /**
   * The Candy redesign (section 7.8): Toothache. A unit that attacks the
   * role from distance 1 gets Toothache (the Jawbreaker).
   */
  readonly toothache: boolean;
  /**
   * The Candy revision (section 6.1): a death of the role leaves Crumbs (the
   * seven trainable Candy land roles). False for every other faction.
   */
  readonly leavesCrumbs: boolean;
  /**
   * The ninth unit (`pulp_wars-w49.17`, 7r55,
   * docs/product/RULESET_7_NINTH_UNIT.md): Heavyweight. How many units the
   * role counts as when it stands next to the target of another own unit's
   * Gang Up attack (the Goblin Ogre 2, every other role 1).
   */
  readonly gangUpWeight: 1 | 2;
  /**
   * The ninth unit: Rise Again. The HP at which a unit of the role climbs
   * out of its own Grave, once, at its owner's next Start Turn (the Undead
   * Wight 7), or null.
   */
  readonly riseAgainHp: number | null;
  /**
   * The ninth unit: Shock Field. The damage a unit takes for attacking a
   * land-form unit of the role from the next tile while that unit's Shield
   * has at least 1 point (the Martian Shock Trooper 3), or 0.
   */
  readonly shockFieldDamage: number;
  /**
   * The ninth unit: Rock Hard. In land form nothing moves the unit: no
   * Push, Charge! shove, Knockback, Tractor Beam, or Bounce (the Candy
   * Jawbreaker).
   */
  readonly immovable: boolean;
  /**
   * The ninth unit: Thagomizer. A unit the role's attack hits and does not
   * kill is Cracked (1 less Defense, never below 0.5) until the end of the
   * attacker's owner's turn (the Dinosaur Stegosaurus).
   */
  readonly cracksArmour: boolean;
  /**
   * The ninth unit: Frostbite. A unit that attacks a land-form unit of the
   * role from the next tile and survives is Frozen (the Ice Folk Walrus,
   * the Musk Ox before `pulp_wars-s55m.4`). The one Freeze effect
   * (`pulp_wars-xv0t`, 7r133) keeps it on the Walrus: the user, "walrus
   * freezing units that hit it is fine".
   */
  readonly frostbite: boolean;
  /**
   * The Ice Folk roster rework (`pulp_wars-s55m.4`, 7r125): Frost Breath.
   * Every `ATTACK` the land-form unit makes (never a retaliation) that
   * leaves its target alive Freezes the target (any form but an Egg, ships
   * included), with the one-turn Frozen of the Ice Folk Freeze (the Frost
   * Wyrm). A body rule of the role under its kind.
   */
  readonly frostBreath: boolean;
  /**
   * The Ice Folk roster rework (`pulp_wars-s55m.4`): in land form the
   * flyer crosses and hovers over Deep Water without Navigation (the Frost
   * Wyrm). Every other flyer needs its controller's Navigation there.
   */
  readonly fliesOverDeepWater: boolean;
  /**
   * The naval branch rebuilt (`pulp_wars-tzk6`, 7r137,
   * docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.4): the land-form
   * unit swims (the Walrus): a Move may cross and end on open Shallow Water
   * that is no dock, and Deep Water too with its controller's Navigation
   * (the Ice Folk Pack Ice), at one point a tile. It stays a land-form
   * unit there (never afloat, never embarked): it keeps its stats, attacks
   * and is attacked as on land. A body rule of the role under its kind.
   */
  readonly swims: boolean;
  /**
   * Dwarf crowd control (`pulp_wars-w49.33`): Whirl, which replaced the
   * ninth unit's Three Hammers. Since `pulp_wars-befg` it is the role's
   * ordinary `ATTACK`: an attack on an adjacent enemy hits every unit
   * within 1 at once (own and allied units too, hostile ones when visible)
   * with the ordinary attack's damage on each, unanswered (the Dwarf
   * Whirligig). No role has the `WHIRL` ability any more.
   */
  readonly whirl: boolean;
  /**
   * The ninth unit: the role never gains Inspired from a Rally, whatever
   * its tactical label (the Dinosaur Triceratops: it was excluded from War
   * Drums as a `SIEGE` role and is a `LINE` role now; design decision 10).
   */
  readonly rallyExcluded: boolean;
  /**
   * Every attack of the role destroys a Field Defense on the target's tile
   * (reason `CATAPULT`): the `CATAPULT` role of every faction but the Cult
   * (its Stargazer has no attack), and (the ninth unit) the Dinosaur
   * Triceratops, which keeps the rule in the heavy slot.
   */
  readonly demolishesFieldDefense: boolean;
  /**
   * The giants' signatures (docs/product/RULESET_7_GIANTS.md section 6):
   * the numbers of the eight signature abilities, each read only when the
   * role, under the unit's kind, has the signature's ability literal (G3).
   * 0 (or false) for every other role and for the neutral Giant Spider.
   *
   * `crushDamage`: Crushing Shove, the fixed damage a defender that is not
   * pushed (and a hostile blocker behind it) takes (`CRUSH_DAMAGE_V7`).
   */
  readonly crushDamage: number;
  /** Swallow: the most HP a unit may have to be swallowed. */
  readonly swallowMaxHp: number;
  /** Goblin Toss: the farthest landing tile (the nearest is 2). */
  readonly tossRange: number;
  /** Thunder Stomp: the fixed damage to every hostile ground unit around. */
  readonly stompDamage: number;
  /** Overstride: the fixed damage to every hostile unit stepped over. */
  readonly trampleDamage: number;
  /** Glacial Smash: the Shatter threshold of the role's melee attacks. */
  readonly glacialSmashHp: number;
  /** Siege Hammer: melee attacks ignore fortification and raze Walls. */
  readonly siegeHammer: boolean;
  /** Break Off: the HP spent (the Giant needs more than this). */
  readonly breakOffHp: number;
  /**
   * The Vampire and Banshee rework (`pulp_wars-ty6i`): Bat Escape. The
   * role's Escape Move flies (it passes over every unit, ignores hostile
   * zones of control and terrain stops) for at most this many tiles and
   * ends on a free land tile it may stand on (the Undead Vampire 2), or 0
   * for an ordinary Escape (a fresh full Move).
   */
  readonly batEscapeTiles: number;
  /**
   * The Cultists (docs/product/RULESET_7_CULTISTS.md section 4): a robed
   * cultist (the Initiate, Idol Bearer, Hexer, Summoner, and Stargazer; the
   * Caller and the Chosen were robed until they retired,
   * `pulp_wars-mch9.31`). Only a robed cultist holds down a Seizure (and, from the
   * later Cult beads, channels and chants). False for the Familiar, the
   * Thing in the Cellar, the ships, the vacant slots, and every role of
   * every other faction.
   */
  readonly robed: boolean;
  /**
   * The Cultists (section 8.4): Anchor, the strands the role's grip adds to
   * the strand of the channeller it holds (the Thing in the Cellar 2, so a
   * gripped strand counts three), read only when the role, under the unit's
   * kind, has the `ANCHOR` ability literal. 0 for every other role.
   */
  readonly anchorStrands: number;
  /**
   * The Cultists (`pulp_wars-mch9.7`, section 4.2): Ravage, the attacks a
   * land-form unit of the role may make in each of its owner's turns, after
   * its Move or without one (the Herald 2; a Proclaim takes the place of
   * one). 1 for every other role (the Clockwork Gunner's second shot is
   * `unmovedShots`, which a Move forfeits).
   */
  readonly ravageAttacks: 1 | 2;
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 2 rule 6, `pulp_wars-5ti.16`): a living sea beast (the Dinosaur
   * Plesiosaur and the Cult Kraken, from their beads). It is never a
   * `BOARD` target, and a seat whose own `SUBMARINE` role is one never
   * boards a `SUBMARINE`-role ship. The Dinosaur Plesiosaur is one
   * (`pulp_wars-5ti.18`); false for every other role.
   */
  readonly seaBeast: boolean;
  /**
   * Themed naval branches, the Horned Prow (section 5.3 D1,
   * `pulp_wars-5ti.18`): the `attack2` a Ram of the role adds after a Move
   * that entered `RAM_RUN_UP_TILES_V7` or more tiles (the Dinosaur Dugout
   * `HORNED_PROW_RAM_BONUS2_V7` 3). After a one-tile Move every Ram adds
   * `RAM_BONUS2_V7`; every other role has `RAM_BONUS2_V7` here (no run-up
   * bonus). Read only for an attack that is a Ram.
   */
  readonly ramRunUpBonus2: number;
  /**
   * Themed naval branches, the Kraken
   * (docs/product/RULESET_7_NAVAL_FACTIONS.md section 9.3 K2,
   * `pulp_wars-5ti.22`): the Gibbering Mass's Drag pointed at the sea. A
   * unit afloat of a player hostile to the owner that begins a Move beside
   * a living ship of the role in `NAVAL` form that is not Frozen moves
   * one tile (`draggingKrakenV7`). The Cult `SUBMARINE` only; false for
   * every other role (the Mass drags land-form units by its own rule).
   */
  readonly dragsAfloat: boolean;
}

export interface FactionTechnologyTreeV7 {
  readonly id: FactionTreeIdV7;
  readonly faction: FactionIdV7;
  /**
   * The technologies every seat of the faction starts a match with (none
   * but the Cult's: Leadership, `pulp_wars-k1li`, 7r152; without Gathering
   * since `pulp_wars-vt9k`, 7r157). A mission seat's own list replaces
   * them. They are in `TECHNOLOGY_IDS_V7` order and do not use up the free
   * opener ({@link researchedBeyondStartV7}). They are **not** closed under
   * prerequisites: a starting technology may be known while its
   * prerequisite is not, so nobody may infer an owned technology's
   * prerequisites from it. (Every other owned technology has them: it was
   * researched, or a mission's checked list names it.)
   */
  readonly startingTechIds: readonly TechnologyIdV7[];
  readonly nodes: readonly TechnologyNodeV7[];
  readonly roleRules: Readonly<Record<UnitRoleIdV7, EffectiveRoleRuleV7>>;
  readonly roleMechanics: Readonly<Record<UnitRoleIdV7, RoleMechanicsV7>>;
}

export type BasicEconomicCommandKindV7 =
  | "HARVEST_FRUIT"
  | "HUNT_GAME"
  | "HARVEST_FISH"
  | "BUILD_FARM"
  | "BUILD_LUMBER_CAMP"
  | "BUILD_MINE"
  // The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.6).
  | "BUILD_FISHING_HOLE";
export interface BasicEconomicActionRuleV7 {
  readonly command: BasicEconomicCommandKindV7;
  readonly technology: TechnologyIdV7;
  readonly terrain: TerrainIdV7;
  readonly resource: ResourceIdV7 | null;
  readonly cost: number;
  readonly population: number;
  readonly populationCategory: "PERMANENT" | "LIVE";
  readonly improvement: ImprovementIdV7 | null;
}
export const BASIC_ECONOMIC_ACTIONS_V7 = deepFreeze({
  HARVEST_FRUIT: {
    command: "HARVEST_FRUIT",
    technology: "GATHERING",
    terrain: "GRASS",
    resource: "FRUIT",
    cost: 2,
    population: 1,
    populationCategory: "PERMANENT",
    improvement: null,
  },
  HUNT_GAME: {
    command: "HUNT_GAME",
    technology: "HUNTING",
    terrain: "FOREST",
    resource: "GAME",
    cost: 2,
    population: 1,
    populationCategory: "PERMANENT",
    improvement: null,
  },
  HARVEST_FISH: {
    command: "HARVEST_FISH",
    technology: "SHORECRAFT",
    terrain: "SHALLOW_WATER",
    resource: "FISH",
    cost: 2,
    population: 1,
    populationCategory: "PERMANENT",
    improvement: null,
  },
  BUILD_FARM: {
    command: "BUILD_FARM",
    technology: "FARMING",
    terrain: "GRASS",
    resource: "FERTILE_GROUND",
    cost: 5,
    population: 2,
    populationCategory: "LIVE",
    improvement: "FARM",
  },
  BUILD_LUMBER_CAMP: {
    command: "BUILD_LUMBER_CAMP",
    technology: "FORESTRY",
    terrain: "FOREST",
    resource: null,
    cost: 3,
    population: 1,
    populationCategory: "LIVE",
    improvement: "LUMBER_CAMP",
  },
  BUILD_MINE: {
    command: "BUILD_MINE",
    technology: "ENGINEERING",
    terrain: "MOUNTAIN",
    resource: "ORE",
    cost: 5,
    population: 2,
    populationCategory: "LIVE",
    improvement: "MINE",
  },
  // The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.6): the
  // Ice Folk Fishing Hole, on the seat's own ice (Shallow or Deep: the
  // `terrain` here is nominal; `iceBuildableV7` is the placement rule) in
  // its territory, with no visible resource and no improvement. Unlocked
  // only by the Ice Folk Rime.
  BUILD_FISHING_HOLE: {
    command: "BUILD_FISHING_HOLE",
    technology: "SHORECRAFT",
    terrain: "SHALLOW_WATER",
    resource: null,
    cost: 3,
    population: 1,
    populationCategory: "LIVE",
    improvement: "FISHING_HOLE",
  },
} satisfies Readonly<
  Record<BasicEconomicCommandKindV7, BasicEconomicActionRuleV7>
>);

export type SpatialEconomicCommandKindV7 =
  | "BUILD_WINDMILL"
  | "BUILD_SAWMILL"
  | "BUILD_FORGE"
  | "BUILD_WORKSHOP"
  | "BUILD_MARKET";
export interface SpatialEconomicActionRuleV7 {
  readonly command: SpatialEconomicCommandKindV7;
  readonly technology: TechnologyIdV7;
  readonly cost: number;
  readonly improvement: ImprovementIdV7;
  readonly placementMinimum: number;
}
export const SPATIAL_ECONOMIC_ACTIONS_V7 = deepFreeze({
  BUILD_WINDMILL: {
    command: "BUILD_WINDMILL",
    technology: "MILLING",
    cost: 5,
    improvement: "WINDMILL",
    placementMinimum: 1,
  },
  BUILD_SAWMILL: {
    command: "BUILD_SAWMILL",
    technology: "SAWMILLING",
    cost: 5,
    improvement: "SAWMILL",
    placementMinimum: 1,
  },
  BUILD_FORGE: {
    command: "BUILD_FORGE",
    technology: "METALLURGY",
    cost: 6,
    improvement: "FORGE",
    placementMinimum: 1,
  },
  BUILD_WORKSHOP: {
    command: "BUILD_WORKSHOP",
    // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): the root
    // (Engineering before). The rule and the price are unchanged.
    technology: "DRILL",
    cost: 4,
    improvement: "WORKSHOP",
    placementMinimum: 1,
  },
  BUILD_MARKET: {
    command: "BUILD_MARKET",
    technology: "ADMINISTRATION",
    cost: 6,
    improvement: "MARKET",
    placementMinimum: 1,
  },
} satisfies Readonly<
  Record<SpatialEconomicCommandKindV7, SpatialEconomicActionRuleV7>
>);

/**
 * Tuning 1 (`pulp_wars-w49.3`, `pulp-wars-poc-7r47`,
 * docs/product/RULESET_7_TUNING_1.md): the economy numbers the hand
 * playtest moved.
 */
/** Commerce: Coins of land trade per connected city (1 before). */
export const LAND_TRADE_INCOME_COINS_V7 = 1 as const;
/**
 * A Monument's live population. 3 before tuning 1, 2 from tuning 1 to 7r53,
 * and 3 again since the economy rejig (`pulp_wars-w49.16`, 7r54), which
 * made the achievements that fund one harder.
 */
export const MONUMENT_POPULATION_V7 = 3 as const;
/**
 * The level from which a city offers its faction's reward giant (the
 * `JUGGERNAUT` reward) or the Treasury, at that level and every later one.
 * The reward ladder rework (`pulp_wars-zypi`): level 5 and every level
 * above it, with no once-per-city limit (the user: "giant OR 10 coins").
 * History: from tuning 4 to 7r53 level 5 and above, in the owner's first
 * capital only (once per player); the economy rejig (`pulp_wars-w49.16`,
 * 7r54) made it every city, once, from level 6.
 */
export const REWARD_UNIT_LEVEL_V7 = 5 as const;
/** The Boom reward's permanent population (unchanged). */
export const BOOM_POPULATION_V7 = 3 as const;
/**
 * Coins of the Coin rewards. The reward ladder rework (`pulp_wars-zypi`):
 * the level-5+ Treasury pays 10 (6 from tuning 4, 12 before), so the Coins
 * are a real alternative to the giant. `TREASURY_6`, the level-4 Treasury
 * of tuning 1 to `pulp_wars-zypi` (8 before tuning 1), is no longer
 * offered; a record that holds it was paid when it was chosen.
 */
export const CITY_REWARD_COINS_V7 = Object.freeze({
  STOCKPILE: 4,
  TREASURY_6: 6,
  TREASURY: 10,
} as const);
/**
 * Tuning 4: the unit capacity one Barracks reward adds to its city. No
 * longer offered since `pulp_wars-zypi`; a city whose reward history holds
 * a Barracks keeps the slot.
 */
export const BARRACKS_CAPACITY_V7 = 1 as const;
/**
 * The reward ladder rework (`pulp_wars-zypi`): the Coins one Economic
 * Miracle (a level-4 reward) adds to its city's income every turn. The
 * record travels with the city on capture, so the captor collects it.
 */
export const ECONOMIC_MIRACLE_COINS_V7 = 1 as const;
/**
 * Gather Pearls (Navigation): the Coins it costs and the Coins it pays, so
 * the player gains `coinsReceived - cost`. `pulp_wars-5ti.13`
 * (`pulp-wars-poc-7r84`; the user, 2026-10-14, "make pearls more
 * meaningful"): it paid 12 for 2, a gain of 10 (4 for 2, a gain of 2,
 * before). `pulp_wars-5ti.14` (the user, 2026-10-16, "they cost nothing!
 * and instead return 10 coins"): it is free and pays 10, the same gain of
 * 10, and needs no Coins in the treasury.
 */
export const GATHER_PEARLS_V7 = Object.freeze({
  cost: 0,
  coinsReceived: 10,
} as const);
/** The Coins one Gather Pearls adds to its player's treasury (10). */
export const GATHER_PEARLS_GAIN_V7 =
  GATHER_PEARLS_V7.coinsReceived - GATHER_PEARLS_V7.cost;
/**
 * Tuning 4: the Coins a Pillage pays (1 before), and the Field Defense's
 * fortification levels (1 before).
 */
export const PILLAGE_COINS_V7 = 3 as const;
export const FIELD_DEFENSE_FORTIFICATION_LEVELS_V7 = 2 as const;
// Tuning 5 (`pulp_wars-w49.4`, 7r48): Drill, the paid Promotion at a
// Barracks (`DRILL_UNIT`, 10 Coins), is removed. A Barracks is +1 unit.
/**
 * Land Grant: 1 Coin per tile it claims (tuning 5, `pulp_wars-w49.4`;
 * 2 Coins a tile and at least 6 since tuning 1, a flat 6 before that). The
 * minimum is one tile's price; a grant that claims nothing (every
 * unexplored tile turned out to be owned, `pulp_wars-9nyy`) costs nothing.
 */
export const LAND_GRANT_COST_PER_TILE_V7 = 1 as const;
export const LAND_GRANT_MINIMUM_COST_V7 = 1 as const;
export function landGrantCostV7(claimedTiles: number): number {
  if (!Number.isSafeInteger(claimedTiles) || claimedTiles < 0)
    throw new RangeError("INVALID_STATE");
  if (claimedTiles === 0) return 0;
  return Math.max(
    LAND_GRANT_MINIMUM_COST_V7,
    LAND_GRANT_COST_PER_TILE_V7 * claimedTiles,
  );
}
/**
 * The Goblin pass, correction (`pulp_wars-w49.12`): Plunder pays 2 Coins a
 * kill (1 before): at 1 the Roads and Plunder technologies cost a hand
 * player 37 Coins and returned 8 in four rounds.
 */
export const PLUNDER_COINS_V7 = 2 as const;
/**
 * Goblin explosions and Berserk (`pulp_wars-w49.35`): a Berserk unit's
 * extra Move until the end of the turn.
 */
export const BERSERK_MOVE_BONUS_V7 = 1 as const;
/** Blast Mountain: permanent population for the tile's city (0 before). */
export const BLAST_MOUNTAIN_POPULATION_V7 = 1 as const;
/** Blast Mountain: its price in Coins. */
export const BLAST_MOUNTAIN_COST_V7 = 3 as const;
/**
 * Tuning 3 (`pulp_wars-w49.3`): the fixed damage of a Blast Mountain to
 * every unit on the blasted tile and on the eight tiles around it, friend
 * and foe (an explosion of cause `BLAST`).
 */
export const BLAST_MOUNTAIN_DAMAGE_V7 = 5 as const;
/**
 * Tuning 3 (`pulp_wars-w49.3`): a hired unit costs its training price in
 * the Market's city times 3/2, rounded up.
 */
export function hireCostV7(trainingCost: number): number {
  return Math.ceil((trainingCost * 3) / 2);
}
/** Tuning 3: a Market's city may hold this many units above its capacity. */
export const HIRE_EXTRA_CAPACITY_V7 = 1 as const;
/**
 * Treasure chests: before this round a chest never gives a unit of a tier 3
 * technology; the seat's `RAIDER`-role unit appears instead.
 */
export const TREASURE_TIER_3_UNIT_FIRST_ROUND_V7 = 15 as const;
export const TREASURE_EARLY_UNIT_ROLE_V7 = "RAIDER" as const;

function node(
  id: TechnologyIdV7,
  branch: TechnologyBranchIdV7,
  tier: 1 | 2 | 3,
  prerequisites: readonly TechnologyIdV7[] = [],
  unlocks: readonly TechnologyUnlockV7[] = [],
): TechnologyNodeV7 {
  return deepFreeze({
    id,
    branch,
    tier,
    prerequisites: [...prerequisites],
    unlocks: [...unlocks],
    unlockedRoles: unlocks.flatMap((unlock) =>
      unlock.kind === "UNIT_ROLE" ? [unlock.role] : [],
    ),
  });
}

export const ORIGINAL_BASELINE_V5_NODES = deepFreeze([
  node(
    "GATHERING",
    "SETTLEMENT",
    1,
    [],
    [
      { kind: "RESOURCE_REVEAL", resources: ["FERTILE_GROUND"] },
      { kind: "COMMAND", command: "HARVEST_FRUIT" },
    ],
  ),
  node(
    "FARMING",
    "SETTLEMENT",
    2,
    ["GATHERING"],
    [
      { kind: "COMMAND", command: "BUILD_FARM" },
      { kind: "CONNECTED_FARM_VISUALS" },
    ],
  ),
  node(
    "MILLING",
    "SETTLEMENT",
    3,
    ["FARMING"],
    [
      { kind: "COMMAND", command: "BUILD_WINDMILL" },
      {
        kind: "ECONOMIC_FORMULA",
        improvement: "WINDMILL",
        formula: "ADJACENT_FRIENDLY_CONTRIBUTORS",
      },
      { kind: "ADJACENT_START_TURN_HEALING", amount: 6 },
    ],
  ),
  node(
    "ADMINISTRATION",
    "SETTLEMENT",
    2,
    ["GATHERING"],
    [
      { kind: "UNIT_ROLE", role: "CAPTAIN" },
      { kind: "CAPTAIN_SUPPORT" },
      { kind: "COMMAND", command: "BUILD_MARKET" },
      { kind: "COMMAND", command: "DISBAND" },
    ],
  ),
  node(
    "PLANNING",
    "SETTLEMENT",
    3,
    ["ADMINISTRATION"],
    [
      { kind: "OWNED_CITY_CAPACITY_BONUS", capacity: 1 },
      { kind: "COMMAND", command: "LAND_GRANT" },
    ],
  ),
  node("HUNTING", "WILDS", 1, [], [{ kind: "COMMAND", command: "HUNT_GAME" }]),
  node(
    "FORESTRY",
    "WILDS",
    2,
    ["HUNTING"],
    [
      { kind: "COMMAND", command: "BUILD_LUMBER_CAMP" },
      { kind: "COMMAND", command: "CLEAR_FOREST" },
      // Tuning 3 (`pulp_wars-w49.3`): Forest cover is this technology's.
      { kind: "FOREST_COVER" },
    ],
  ),
  node(
    "SAWMILLING",
    "WILDS",
    3,
    ["FORESTRY"],
    [
      { kind: "COMMAND", command: "BUILD_SAWMILL" },
      {
        kind: "ECONOMIC_FORMULA",
        improvement: "SAWMILL",
        formula: "ADJACENT_FRIENDLY_CONTRIBUTORS",
      },
      { kind: "UNIT_ROLE", role: "CATAPULT" },
    ],
  ),
  node(
    "MARKSMANSHIP",
    "WILDS",
    2,
    ["HUNTING"],
    [{ kind: "UNIT_ROLE", role: "MARKSMAN" }],
  ),
  node(
    "FIELDCRAFT",
    "WILDS",
    3,
    ["MARKSMANSHIP"],
    [
      { kind: "COMMAND", command: "REPLANT_FOREST" },
      { kind: "FOREST_MOVEMENT_FREEDOM", roles: ["RAIDER", "MARKSMAN"] },
      // Tuning 4 (`pulp_wars-w49.3`): every ground unit marches through
      // Forest.
      { kind: "FOREST_MARCH" },
      { kind: "ROLE_SIGHT", role: "MARKSMAN", radius: 2 },
    ],
  ),
  node(
    "SCOUTING",
    "MOBILITY",
    1,
    [],
    [
      { kind: "UNIT_ROLE", role: "RAIDER" },
      { kind: "ROLE_SIGHT", role: "RAIDER", radius: 2 },
    ],
  ),
  node(
    "ROADS",
    "MOBILITY",
    2,
    ["SCOUTING"],
    [
      { kind: "COMMAND", command: "BUILD_ROAD" },
      {
        kind: "ROAD_MOVEMENT",
        ordinaryStepCost2: 2,
        connectedOrthogonalStepCost2: 1,
      },
      { kind: "LAND_ROAD_POPULATION", amount: 1 },
    ],
  ),
  node(
    "COMMERCE",
    "MOBILITY",
    3,
    ["ROADS"],
    // Revision 14 (E2): Commerce no longer doubles Market income.
    // Tuning 1 (`pulp_wars-w49.3`, 7r46): 2 Coins per connected city (1
    // before).
    // Tuning 3 (`pulp_wars-w49.3`): Markets hire (`HIRE`).
    [
      { kind: "LAND_TRADE_INCOME", coins: LAND_TRADE_INCOME_COINS_V7 },
      { kind: "COMMAND", command: "HIRE" },
    ],
  ),
  node(
    "RAIDING",
    "MOBILITY",
    2,
    ["SCOUTING"],
    [
      { kind: "COMMAND", command: "PILLAGE" },
      { kind: "CHARGE_BONUS", attack: 1, minimumMove: 2 },
    ],
  ),
  node(
    "CHIVALRY",
    "MOBILITY",
    3,
    ["RAIDING"],
    [
      { kind: "UNIT_ROLE", role: "KNIGHT" },
      { kind: "OVERRUN" },
      { kind: "COMMAND", command: "CULTIVATE_FOREST" },
    ],
  ),
  node(
    "DRILL",
    "INDUSTRY",
    1,
    [],
    // The Industry reshuffle (`pulp_wars-w49.21`, 7r56,
    // docs/product/RULESET_7_INDUSTRY_RESHUFFLE.md): the root (shown as
    // "Crafting") gives the Workshop, which left Engineering; the defender
    // (the `GUARD` role) left it for Fortification. Reveal Ore and the
    // first-capture Spoils stay.
    [
      { kind: "RESOURCE_REVEAL", resources: ["ORE"] },
      { kind: "COMMAND", command: "BUILD_WORKSHOP" },
      {
        kind: "ECONOMIC_FORMULA",
        improvement: "WORKSHOP",
        formula: "DISTINCT_BASIC_TYPES",
      },
      { kind: "FIRST_HOSTILE_CAPTURE_SPOILS", coins: 2 },
    ],
  ),
  node(
    "ENGINEERING",
    "INDUSTRY",
    2,
    ["DRILL"],
    [
      { kind: "MOUNTAIN_MOVEMENT" },
      { kind: "HIGH_GROUND_VISION", radiusBonus: 1 },
      { kind: "COMMAND", command: "BUILD_MINE" },
      { kind: "COMMAND", command: "REDEVELOP" },
      // The ninth unit (`pulp_wars-w49.17`, 7r55): the heavy line unit
      // left this node for Metallurgy (it was the Human Swordsman's from
      // tuning 5 to 7r54). Engineering gives no unit. The Industry
      // reshuffle (7r56): the Workshop left it for the root.
    ],
  ),
  node(
    "METALLURGY",
    "INDUSTRY",
    3,
    ["ENGINEERING"],
    [
      { kind: "COMMAND", command: "BUILD_FORGE" },
      {
        kind: "ECONOMIC_FORMULA",
        improvement: "FORGE",
        formula: "ADJACENT_FRIENDLY_CONTRIBUTORS",
      },
      { kind: "ARMS_INDUSTRY_DISCOUNT", coins: 1 },
      // The ninth unit (`pulp_wars-w49.17`, 7r55): the heavy line unit of
      // every faction (the `SWORDSMAN` role: Champion, Ogre, Wight,
      // Triceratops, Shock Trooper, Mammoth, Steam Tank, Jawbreaker).
      { kind: "UNIT_ROLE", role: "SWORDSMAN" },
    ],
  ),
  node(
    "FORTIFICATION",
    "INDUSTRY",
    2,
    ["DRILL"],
    // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): the defender of
    // every faction (the `GUARD` role: Guard, Zombie, Orc Brute,
    // Ankylosaurus, Shield Projector, Walrus, Steam Mole, Marshmallow) is
    // here, on the other sub-branch from the heavy line unit.
    [
      { kind: "COMMAND", command: "BUILD_FIELD_DEFENSE" },
      { kind: "UNIT_ROLE", role: "GUARD" },
    ],
  ),
  node(
    "EXPLOSIVES",
    "INDUSTRY",
    3,
    ["FORTIFICATION"],
    [
      { kind: "COMMAND", command: "BLAST_MOUNTAIN" },
      { kind: "MELEE_FIELD_DEMOLITION" },
    ],
  ),
  node(
    "SHORECRAFT",
    "NAVAL",
    1,
    [],
    [
      { kind: "COMMAND", command: "HARVEST_FISH" },
      { kind: "COMMAND", command: "BUILD_PORT" },
      { kind: "UNIT_ROLE", role: "PATROL_BOAT" },
      { kind: "SEA_LINK" },
    ],
  ),
  node(
    "NAVIGATION",
    "NAVAL",
    2,
    ["SHORECRAFT"],
    [{ kind: "COMMAND", command: "GATHER_PEARLS" }],
  ),
  node(
    "NAVAL_ENGINEERING",
    "NAVAL",
    3,
    ["NAVIGATION"],
    [
      { kind: "UNIT_ROLE", role: "BATTLESHIP" },
      { kind: "COMMAND", command: "BUILD_SHIPYARD" },
      { kind: "NAVAL_TRAINING_DISCOUNT", coins: 2 },
    ],
  ),
  // The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 2.1):
  // the second Naval line, Shorecraft -> Seamanship -> Submersibles.
  node(
    "SEAMANSHIP",
    "NAVAL",
    2,
    ["SHORECRAFT"],
    [{ kind: "RAM" }, { kind: "BOARDING" }],
  ),
  node(
    "SUBMERSIBLES",
    "NAVAL",
    3,
    ["SEAMANSHIP"],
    [
      { kind: "UNIT_ROLE", role: "SUBMARINE" },
      { kind: "HARBOURS", population: 1 },
    ],
  ),
] as const);

/**
 * Revision 16 (2-tile boats): an embarked land unit has Move 2 on water, and
 * `DISEMBARK` spends one of those points, so it is legal only while the
 * unit's Move this turn has spent at most `EMBARKED_LANDING_MAX_SPENT_V7`.
 */
export const EMBARKED_MOVE_V7 = 2;
export const EMBARKED_LANDING_MAX_SPENT_V7 = EMBARKED_MOVE_V7 - 1;

/** Movement points an embarked unit's Move has spent this turn (section 5.2). */
export function embarkedMovementSpentV7(activation: {
  readonly moved: boolean;
  readonly movedPathLength: number;
}): number {
  return activation.moved ? activation.movedPathLength : 0;
}

/**
 * Tuning 5 (`pulp_wars-w49.4`): the roles only the Human tree unlocks, and
 * the Human nodes without those unlocks. Every other faction's tree is
 * derived from this list, so a Human-only unit never appears in it.
 *
 * The ninth unit (`pulp_wars-w49.17`, 7r55): the list is empty. Every
 * faction's tree unlocks the heavy line role (`SWORDSMAN`) at Metallurgy,
 * so the shared nodes are the Human nodes.
 */
export const HUMAN_ONLY_ROLES_V7: readonly UnitRoleIdV7[] = Object.freeze([]);
export const SHARED_BASELINE_NODES_V7: readonly TechnologyNodeV7[] = deepFreeze(
  ORIGINAL_BASELINE_V5_NODES.map((original) =>
    node(
      original.id,
      original.branch,
      original.tier,
      original.prerequisites,
      original.unlocks.filter(
        (unlock) =>
          !(
            unlock.kind === "UNIT_ROLE" &&
            HUMAN_ONLY_ROLES_V7.includes(unlock.role)
          ),
      ),
    ),
  ),
);

/**
 * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section 2
 * rule 2, `pulp_wars-5ti.16`): a seafaring faction's Seamanship is "the Ram
 * plus one trick". The nodes keep every other unlock; `SEAMANSHIP` becomes
 * `RAM` followed by `trick` (the faction's own unlock in place of `COMMAND
 * BOARD`, which the Humans and the Dinosaurs keep). Every trick is read
 * through a capability of `technologyCapabilitiesV7`.
 */
export function withSeamanshipUnlocksV7(
  nodes: readonly TechnologyNodeV7[],
  trick: readonly TechnologyUnlockV7[],
): TechnologyNodeV7[] {
  return nodes.map((original) =>
    original.id === "SEAMANSHIP"
      ? node(
          original.id,
          original.branch,
          original.tier,
          original.prerequisites,
          [{ kind: "RAM" }, ...trick],
        )
      : original,
  );
}

const role = (input: EffectiveRoleRuleV7): EffectiveRoleRuleV7 =>
  deepFreeze(input);
export const ORIGINAL_ROLE_RULES_V7: Readonly<
  Record<UnitRoleIdV7, EffectiveRoleRuleV7>
> = deepFreeze({
  // Revision 20 section 6.3 (`pulp_wars-0hi.3`, identity 7r23): the four core
  // Human land roles have +2 maximum HP (Fighter, Raider, Marksman 12 from
  // 10; Guard 17 from 15). No other faction copies these rules.
  FIGHTER: role({
    role: "FIGHTER",
    label: "Fighter",
    tacticalRole: "LINE",
    cost: 2,
    maxHp: 12,
    attack2: 4,
    defense2: 4,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE"],
  }),
  RAIDER: role({
    role: "RAIDER",
    label: "Raider",
    tacticalRole: "SKIRMISHER",
    cost: 4,
    maxHp: 12,
    attack2: 4,
    defense2: 2,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "SCOUTING",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "CHARGE", "ESCAPE"],
  }),
  MARKSMAN: role({
    role: "MARKSMAN",
    label: "Marksman",
    tacticalRole: "RANGED",
    // Tuning 1 (`pulp_wars-w49.3`, 7r46): 4 Coins (3 before).
    cost: 4,
    maxHp: 12,
    attack2: 4,
    defense2: 2,
    move: 1,
    range: 2,
    minimumRange: 1,
    sightRadius: 1,
    technology: "MARKSMANSHIP",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE"],
  }),
  GUARD: role({
    role: "GUARD",
    label: "Guard",
    tacticalRole: "DEFENDER",
    cost: 3,
    maxHp: 17,
    attack2: 3,
    defense2: 6,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "FORTIFICATION",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE"],
  }),
  CAPTAIN: role({
    role: "CAPTAIN",
    label: "Captain",
    tacticalRole: "SUPPORT",
    cost: 5,
    maxHp: 10,
    attack2: 2,
    defense2: 2,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "ADMINISTRATION",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "RALLY", "TEND_WOUNDED"],
  }),
  CATAPULT: role({
    role: "CATAPULT",
    label: "Catapult",
    tacticalRole: "SIEGE",
    cost: 8,
    maxHp: 10,
    // Tuning 1 (`pulp_wars-w49.3`, 7r46): Attack 3 (3.5 before).
    attack2: 6,
    defense2: 1,
    move: 1,
    range: 3,
    minimumRange: 2,
    sightRadius: 1,
    technology: "SAWMILLING",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE"],
  }),
  KNIGHT: role({
    role: "KNIGHT",
    label: "Knight",
    tacticalRole: "BREAKTHROUGH",
    cost: 9,
    // Tuning 1 (`pulp_wars-w49.3`, 7r46): 13 HP (10 before).
    maxHp: 13,
    // Tuning 3 (`pulp_wars-w49.3`): Attack 4 (3 before): it kills a full-HP
    // Raider, Marksman, Captain, Catapult, or Knight in one attack also in
    // Forest cover, and a Fighter in the open but not one in cover, behind
    // a Field Defense, or on a walled center; never a Guard.
    attack2: 8,
    defense2: 2,
    move: 3,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "CHIVALRY",
    mayUsePrimaryActionAfterMove: true,
    // Tuning 2 (`pulp_wars-w49.3`, 7r47): the Human Knight captures
    // settlements. Since `pulp_wars-ke95` every land role of every faction
    // has `CAPTURE`; only boats and the neutral Giant Spider lack it.
    abilities: ["ATTACK", "CAPTURE", "OVERRUN"],
  }),
  JUGGERNAUT: role({
    role: "JUGGERNAUT",
    label: "Juggernaut",
    tacticalRole: "MYTHIC",
    cost: null,
    maxHp: 40,
    attack2: 8,
    defense2: 8,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    // The giants' signatures (RULESET_7_GIANTS.md section 6.1): Push stays
    // only on the Human Juggernaut, which crushes what it cannot push.
    abilities: ["ATTACK", "CAPTURE", "PUSH", "CRUSH"],
  }),
  PATROL_BOAT: role({
    role: "PATROL_BOAT",
    label: "Patrol Boat",
    tacticalRole: "NAVAL_SCREEN",
    cost: 5,
    maxHp: 10,
    attack2: 4,
    defense2: 4,
    // Revision 16 (2-tile boats): Move 2 (was 3).
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "SHORECRAFT",
    mayUsePrimaryActionAfterMove: true,
    // The naval branch (section 4.1): the Ram needs Seamanship.
    abilities: ["ATTACK", "RAM"],
  }),
  BATTLESHIP: role({
    role: "BATTLESHIP",
    label: "Battleship",
    tacticalRole: "NAVAL_CAPITAL",
    cost: 16,
    maxHp: 25,
    // `pulp_wars-5ti.13` (`pulp-wars-poc-7r84`; the user, 2026-10-14, "way
    // op right now"): Attack 5 and Defense 3 (6 and 4 before), for every
    // faction's Battleship (each copies this role). `pulp_wars-ez0i`
    // (`pulp-wars-poc-7r121`; the user, 2026-11-03, "the battleship-type
    // units are overpowered. reduce attack by 1"): Attack 4 (5 before),
    // again for every faction's Battleship.
    attack2: 8,
    defense2: 6,
    move: 2,
    range: 3,
    minimumRange: 1,
    sightRadius: 3,
    technology: "NAVAL_ENGINEERING",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK"],
  }),
  // The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 5.1).
  SUBMARINE: role({
    role: "SUBMARINE",
    label: "Submarine",
    tacticalRole: "NAVAL_HUNTER",
    cost: 9,
    maxHp: 12,
    attack2: 8,
    defense2: 4,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "SUBMERSIBLES",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "SUBMERGED", "TORPEDO"],
  }),
  // Tuning 5 (`pulp_wars-w49.4`): the heavy line unit of the Industry
  // branch. Attack 3.5 kills a Guard in two attacks and a Fighter in two;
  // 15 HP at Defense 2.5 survives one Knight attack (11) and two Marksman
  // shots, and falls to two Catapult shots. Move 1, no ability of its own.
  // The ninth unit (`pulp_wars-w49.17`, 7r55): displayed as the Champion
  // (the Swordsman before), 6 Coins (5 before), at Metallurgy (tier 3;
  // Engineering, tier 2, before). The role ID stays `SWORDSMAN`: it is the
  // heavy line slot of every faction.
  SWORDSMAN: role({
    role: "SWORDSMAN",
    label: "Champion",
    tacticalRole: "LINE",
    cost: 6,
    maxHp: 15,
    attack2: 7,
    defense2: 5,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "METALLURGY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE"],
  }),
});

/**
 * The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 4.1): the
 * `attack2` a Ram adds (+1 Attack).
 */
export const RAM_BONUS2_V7 = 2;
/**
 * Themed naval branches, the Dinosaur Horned Prow
 * (docs/product/RULESET_7_NAVAL_FACTIONS.md section 5.3 D1,
 * `pulp_wars-5ti.18`): the `attack2` of a Dugout's Ram after a run of two
 * or more tiles (+1.5 Attack; the role mechanic `ramRunUpBonus2`).
 */
export const HORNED_PROW_RAM_BONUS2_V7 = 3;

/**
 * The naval branch rebuilt (`pulp_wars-tzk6`, 7r137,
 * docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.4): the `attack2`
 * Harpoons adds to an attack on a unit afloat (+1 Attack, the Ram's).
 */
export const HARPOON_ATTACK2_V7 = 2;
/** The Horned Prow: the tiles a Move must enter for the run-up bonus. */
export const RAM_RUN_UP_TILES_V7 = 2;

const mechanics = (
  overrides: Partial<Record<UnitRoleIdV7, Partial<RoleMechanicsV7>>>,
): Readonly<Record<UnitRoleIdV7, RoleMechanicsV7>> =>
  deepFreeze(
    Object.fromEntries(
      UNIT_ROLE_IDS_V7.map((roleId) => [
        roleId,
        {
          advancesAfterKill: true,
          splash: false,
          splashTargets: "HOSTILE",
          buildsFieldDefense: roleId === "FIGHTER" || roleId === "GUARD",
          rallyRadius: 1,
          rallyEffect: "INSPIRE",
          kaboomDamage: null,
          deathBlastDamage: null,
          regeneration: 0,
          gangUpLimit: GANG_UP_MAX_ATTACK_V7,
          blastProof: false,
          kaboomAfterAttack: false,
          capacitySlots: 1,
          hatchTurns: null,
          runUpBonus2: 0,
          armourReduction: 0,
          shield: 0,
          movementMode: "GROUND",
          mountainBorn: false,
          glides: false,
          ignoresZocStops: false,
          sweeps: false,
          tramplesFieldDefense: false,
          ignoresFortification: false,
          rockfallAttack2: 0,
          coldBloodBonus2: 0,
          carrionBonus2: 0,
          packHuntBonus2: 0,
          construct: false,
          unflinchingAttack: false,
          repairsAsMachine: false,
          repairMachineHeal: null,
          tendHeal: null,
          digsIn: false,
          tunnelRange: 0,
          ignoresRoads: false,
          ridesTunnel: false,
          bombs: false,
          unmovedShots: 1,
          rangedDefense2: null,
          knockback: false,
          plated: null,
          heavyTractorBeam: false,
          shieldCanopy: false,
          mothershipBeam: false,
          sticky: false,
          glazeTrail: false,
          ricochet: false,
          hop: false,
          thumpDamage: 0,
          toothache: false,
          leavesCrumbs: false,
          gangUpWeight: 1,
          riseAgainHp: null,
          shockFieldDamage: 0,
          immovable: false,
          cracksArmour: false,
          frostbite: false,
          frostBreath: false,
          fliesOverDeepWater: false,
          swims: false,
          whirl: false,
          rallyExcluded: false,
          demolishesFieldDefense: roleId === "CATAPULT",
          crushDamage: 0,
          swallowMaxHp: 0,
          tossRange: 0,
          stompDamage: 0,
          trampleDamage: 0,
          glacialSmashHp: 0,
          siegeHammer: false,
          breakOffHp: 0,
          batEscapeTiles: 0,
          robed: false,
          anchorStrands: 0,
          ravageAttacks: 1,
          seaBeast: false,
          ramRunUpBonus2: RAM_BONUS2_V7,
          dragsAfloat: false,
          ...overrides[roleId],
        },
      ]),
    ) as Record<UnitRoleIdV7, RoleMechanicsV7>,
  );

/**
 * Tuning 2 (`pulp_wars-w49.3`, 7r47): a ranged unit never advances. A unit
 * is ranged when its kind's role rule has a range above 1, whatever the
 * distance of the attack (a Spitter that kills an adjacent unit stays). A
 * reach that an ability adds to a range-1 role (Rockfall) does not make it
 * ranged; such an attack is from distance 2 and never advanced.
 */
/**
 * Tuning 5 (`pulp_wars-w49.4`): the Human Guard's Defense against an attack
 * from two or more tiles (1; its Defense is 3). Two Marksmen leave a Guard
 * in the open at 4 HP, which one Fighter kills.
 */
export const GUARD_RANGED_DEFENSE2_V7 = 2 as const;

/**
 * The Undead pass (`pulp_wars-w49.13`, 7r51,
 * docs/product/RULESET_7_TUNING_UNDEAD.md): Bones. The Undead Skeleton's
 * Defense against an attack from two or more tiles (3; its Defense is 2):
 * arrows pass through it. A Marksman's shot deals a full-HP Skeleton 4
 * instead of 5, so three shots kill it instead of two.
 */
export const SKELETON_RANGED_DEFENSE2_V7 = 6 as const;

/**
 * The Undead pass, correction (`pulp_wars-w49.13`): Carrion. A Ghoul's own
 * attack on a Bitten or Plagued unit has +1 Attack (2 half-units): it
 * finishes what a Zombie or a Lich has marked.
 */
export const GHOUL_CARRION_BONUS2_V7 = 2 as const;

/**
 * The Undead pass, correction: the distance (Chebyshev) within which a
 * Necromancer's Raise Dead reaches a Grave (1 before).
 */
export const RAISE_DEAD_RADIUS_V7 = 2 as const;

/**
 * The Vampire and Banshee rework (`pulp_wars-ty6i`): Bat Escape. The most
 * tiles the Vampire's Escape Move flies.
 */
export const BAT_ESCAPE_TILES_V7 = 2 as const;

/**
 * The ninth unit (`pulp_wars-w49.17`, 7r55): the HP at which a Wight
 * climbs out of its own Grave (half its 14).
 */
export const WIGHT_RISE_AGAIN_HP_V7 = 7 as const;
/**
 * The whole Attack Gang Up adds for each own unit beside the target (an
 * Ogre counts as `OGRE_GANG_UP_WEIGHT_V7` units). The sum is capped by the
 * smallest of the faction's `gangUpMaximum` (`GANG_UP_MAX_ATTACK_V7`) and
 * the role's `gangUpLimit` (a rocket 1, a bomb 0). Bolder abilities
 * (`pulp_wars-w49.42`, 7r99) made it 2 a helper, up to +4; `pulp_wars-w49.43`
 * (7r101; the user: "let's do +1 per ally (+2 for ogres) but up to +3") made
 * it 1 again, up to +3.
 */
export const GANG_UP_ATTACK_PER_HELPER_V7 = 1 as const;
/**
 * `pulp_wars-w49.43` (7r101): the most whole Attack Gang Up adds to one
 * attack (+2 from `7r17` to `7r98`, +4 in `7r99` and `7r100`).
 */
export const GANG_UP_MAX_ATTACK_V7 = 3 as const;
/** The ninth unit: the Ogre counts as this many units for Gang Up. */
export const OGRE_GANG_UP_WEIGHT_V7 = 2 as const;
/** The ninth unit: what a Shock Field deals a melee attacker. */
export const SHOCK_FIELD_DAMAGE_V7 = 3 as const;
/** The ninth unit: the Defense (half-points) a Cracked unit loses. */
export const CRACKED_DEFENSE2_V7 = 2 as const;
/** The ninth unit: the least Defense (half-points) of a Cracked unit. */
export const CRACKED_MINIMUM_DEFENSE2_V7 = 1 as const;

/*
 * The giants' signatures (docs/product/RULESET_7_GIANTS.md sections 6.1 to
 * 6.8; the first numbers to tune are listed in section 7).
 */
/** Crushing Shove: the fixed damage of a crush and of the collision. */
export const CRUSH_DAMAGE_V7 = 3 as const;
/** Swallow: the most HP (Shield not counted) a swallowed unit may have. */
export const SWALLOW_MAX_HP_V7 = 12 as const;
/** Swallow: the HP a held victim loses at its holder's owner's Start Turn. */
export const DIGEST_DAMAGE_V7 = 4 as const;
/** Goblin Toss: the farthest landing distance (the nearest is 2). */
export const TOSS_RANGE_V7 = 3 as const;
/** Goblin Toss: the nearest landing distance. */
export const TOSS_MINIMUM_RANGE_V7 = 2 as const;
/** Thunder Stomp: the fixed damage to every hostile ground unit around. */
export const STOMP_DAMAGE_V7 = 4 as const;
/** Overstride: the fixed damage to each hostile unit stepped over. */
export const TRAMPLE_DAMAGE_V7 = 3 as const;
/** Glacial Smash: the Frost Giant's Shatter threshold. */
export const GLACIAL_SMASH_HP_V7 = 8 as const;
/**
 * Break Off (the user's change of 2026-10-09): the HP the Gingerbread Giant
 * spends (it needs more than this, so 11 or more) to make
 * `BREAK_OFF_UNITS_V7` Gingerbread Men, each an ordinary Toffee Trooper at
 * full HP.
 */
export const BREAK_OFF_HP_V7 = 10 as const;
/** Break Off: the Gingerbread Men one Break Off makes. */
export const BREAK_OFF_UNITS_V7 = 2 as const;
/**
 * Break Off: the presentation variant a Gingerbread Man carries on its unit
 * (`UnitStateV7.variant`); in every rule it is the Candy `FIGHTER` (a
 * Toffee Trooper).
 */
export const GINGERBREAD_MAN_VARIANT_V7 = "GINGERBREAD_MAN" as const;

/**
 * Tuning 5: a land-form defender's base Defense in half-points against an
 * attack from `distance` tiles: the role's `rangedDefense2` from two or
 * more tiles when it has one, else its `defense2`.
 */
export function roleDefense2AtDistanceV7(
  rule: Pick<EffectiveRoleRuleV7, "defense2">,
  mechanics: Pick<RoleMechanicsV7, "rangedDefense2">,
  distance: number,
): number {
  return distance >= 2 && mechanics.rangedDefense2 !== null
    ? mechanics.rangedDefense2
    : rule.defense2;
}

export function isRangedRoleRuleV7(
  rule: Pick<EffectiveRoleRuleV7, "range">,
): boolean {
  return rule.range > 1;
}

export const ORIGINAL_ROLE_MECHANICS_V7 = mechanics({
  // Tuning 1 (`pulp_wars-w49.3`, 7r46): a Marksman never advances after a
  // kill (it used to, after a kill from distance 1).
  MARKSMAN: { advancesAfterKill: false },
  CATAPULT: { advancesAfterKill: false },
  BATTLESHIP: { splash: true },
  // Tuning 5 (`pulp_wars-w49.4`): Open to ranged, the Human Guard only.
  GUARD: { rangedDefense2: GUARD_RANGED_DEFENSE2_V7 },
  // Tuning 4 (`pulp_wars-w49.3`): a Human Raider is not stopped by hostile
  // zones of control (the Sabretooth's Prowl mechanic), so it slips past a
  // screen to the units behind it.
  RAIDER: { ignoresZocStops: true },
  // The giants' signatures (section 6.1): Crushing Shove.
  JUGGERNAUT: { crushDamage: CRUSH_DAMAGE_V7 },
});

export const ORIGINAL_BASELINE_V5_TREE: FactionTechnologyTreeV7 = deepFreeze({
  id: "ORIGINAL_BASELINE_V5",
  faction: "ORIGINAL",
  startingTechIds: [],
  nodes: ORIGINAL_BASELINE_V5_NODES,
  roleRules: ORIGINAL_ROLE_RULES_V7,
  roleMechanics: ORIGINAL_ROLE_MECHANICS_V7,
});

/**
 * Revision 13 Undead technology graph: identical to ORIGINAL_BASELINE_V5
 * except that Administration grants Necromancer support instead of Captain
 * support and Chivalry grants no Overrun.
 */
export const UNDEAD_BASELINE_V1_NODES: readonly TechnologyNodeV7[] = deepFreeze(
  withSeamanshipUnlocksV7(
    SHARED_BASELINE_NODES_V7.map((original) =>
      node(
        original.id,
        original.branch,
        original.tier,
        original.prerequisites,
        [
          ...original.unlocks.flatMap((unlock): TechnologyUnlockV7[] =>
            unlock.kind === "CAPTAIN_SUPPORT"
              ? [{ kind: "NECROMANCER_SUPPORT" }]
              : unlock.kind === "OVERRUN"
                ? []
                : [unlock],
          ),
          // The Undead pass, correction: Explosives (shown as Pestilence)
          // keeps both Human unlocks and adds `PESTILENCE`. Full-strength
          // risings (`pulp_wars-1uof`, 7r139): and `WHOLE_ZOMBIES`.
          ...(original.id === "EXPLOSIVES"
            ? [
                { kind: "PESTILENCE" } as const,
                { kind: "WHOLE_ZOMBIES" } as const,
              ]
            : []),
          // Full-strength risings (`pulp_wars-1uof`, 7r139): Planning (shown
          // as Grave Rites) keeps its Land Grant and city slot and adds
          // `WHOLE_SKELETONS`.
          ...(original.id === "PLANNING"
            ? [{ kind: "WHOLE_SKELETONS" } as const]
            : []),
        ],
      ),
    ),
    // Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md
    // section 4.1, `pulp_wars-5ti.17`): Drowned Crews, the Ram and the
    // rising of what the Undead ships sink instead of Board.
    [{ kind: "DROWNED_CREWS" }],
  ),
);

export const UNDEAD_ROLE_RULES_V7: Readonly<
  Record<UnitRoleIdV7, EffectiveRoleRuleV7>
> = deepFreeze({
  // Revision 20 section 6.1: the Skeleton states its own rule (it used to
  // copy the Human Fighter's), so a Human Fighter change does not move it.
  FIGHTER: role({
    role: "FIGHTER",
    label: "Skeleton",
    tacticalRole: "LINE",
    cost: 2,
    maxHp: 10,
    attack2: 4,
    defense2: 4,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE"],
  }),
  RAIDER: role({
    role: "RAIDER",
    label: "Ghoul",
    tacticalRole: "SKIRMISHER",
    cost: 3,
    maxHp: 10,
    attack2: 4,
    defense2: 2,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "SCOUTING",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "CHARGE", "DEVOUR"],
  }),
  MARKSMAN: role({
    role: "MARKSMAN",
    label: "Banshee",
    tacticalRole: "RANGED",
    cost: 3,
    maxHp: 8,
    // The Vampire and Banshee rework (`pulp_wars-ty6i`): Wail at Attack 1.5
    // (1 before), Terror, and Ethereal (the `ignoresZocStops` mechanic).
    attack2: 3,
    defense2: 2,
    move: 1,
    range: 0,
    minimumRange: 0,
    sightRadius: 1,
    technology: "MARKSMANSHIP",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["CAPTURE", "WAIL", "TERROR", "ETHEREAL"],
  }),
  GUARD: role({
    role: "GUARD",
    label: "Zombie",
    tacticalRole: "DEFENDER",
    cost: 3,
    // Revision 15 (Undead fragility): 18 HP (was 20); risings keep 10 HP
    // (12 since 7r57, step two of the Undead pass).
    maxHp: 18,
    attack2: 4,
    defense2: 4,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "FORTIFICATION",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE", "INFECT", "BITE"],
  }),
  CAPTAIN: role({
    role: "CAPTAIN",
    label: "Necromancer",
    tacticalRole: "SUPPORT",
    cost: 5,
    maxHp: 10,
    attack2: 2,
    defense2: 2,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "ADMINISTRATION",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "RALLY", "RAISE_DEAD"],
  }),
  CATAPULT: role({
    role: "CATAPULT",
    label: "Lich",
    tacticalRole: "SIEGE",
    cost: 8,
    maxHp: 10,
    // Revision 14 (L2): Attack 3 (was 2.5).
    attack2: 6,
    defense2: 2,
    move: 1,
    range: 3,
    minimumRange: 2,
    sightRadius: 1,
    technology: "SAWMILLING",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE", "PLAGUE"],
  }),
  KNIGHT: role({
    role: "KNIGHT",
    label: "Vampire",
    tacticalRole: "BREAKTHROUGH",
    cost: 9,
    // The Vampire and Banshee rework (`pulp_wars-ty6i`): 13 HP (10 before)
    // and Feast; its Escape is a Bat Escape (`batEscapeTiles`).
    maxHp: 13,
    attack2: 6,
    defense2: 2,
    move: 3,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "CHIVALRY",
    mayUsePrimaryActionAfterMove: true,
    // The Undead pass (`pulp_wars-w49.13`, 7r51): Escape. A Vampire that
    // survives its attack may move again (it strikes and flies back).
    abilities: [
      "ATTACK",
      "CAPTURE",
      "LIFESTEAL",
      "UNANSWERED",
      "ESCAPE",
      "FEAST",
    ],
  }),
  JUGGERNAUT: role({
    ...ORIGINAL_ROLE_RULES_V7.JUGGERNAUT,
    label: "Abomination",
    // The Undead pass (7r51): Infect. A land unit the Abomination kills
    // rises as a Zombie (it does not bite: a survivor is not Bitten).
    // The giants' signatures (section 6.2): Swallow instead of Push.
    abilities: ["ATTACK", "CAPTURE", "INFECT", "SWALLOW"],
  }),
  // Themed naval branches, the Drowned Fleet
  // (docs/product/RULESET_7_NAVAL_FACTIONS.md section 4.2,
  // `pulp_wars-5ti.17`): the Human numbers. Every Undead ship has a Drowned
  // Crew (a hostile ship it sinks rises as a Ghost Ship, with Drowned
  // Crews); the Plague Galleon's shot plagues (with Pestilence).
  PATROL_BOAT: role({
    ...ORIGINAL_ROLE_RULES_V7.PATROL_BOAT,
    label: "Ghost Ship",
    abilities: ["ATTACK", "RAM", "DROWNED_CREW"],
  }),
  BATTLESHIP: role({
    ...ORIGINAL_ROLE_RULES_V7.BATTLESHIP,
    label: "Plague Galleon",
    abilities: ["ATTACK", "PLAGUE", "DROWNED_CREW"],
  }),
  SUBMARINE: role({
    ...ORIGINAL_ROLE_RULES_V7.SUBMARINE,
    label: "Sunken Galley",
    abilities: ["ATTACK", "SUBMERGED", "TORPEDO", "DROWNED_CREW"],
  }),
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the Wight, the Undead
  // heavy line unit (Metallurgy). Rise Again is the role mechanic
  // `riseAgainHp`.
  SWORDSMAN: role({
    role: "SWORDSMAN",
    label: "Wight",
    tacticalRole: "LINE",
    cost: 6,
    maxHp: 14,
    attack2: 6,
    defense2: 5,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "METALLURGY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE"],
  }),
});

/**
 * The Zombie never advances after a kill. The Lich keeps Catapult parity and
 * adds the Battleship splash rule (revision 13 section 6.7). The `SPLASH`
 * capability is this engine mechanic rather than a declared role ability, so
 * Human public role abilities stay exactly as in revision 12.
 */
export const UNDEAD_ROLE_MECHANICS_V7 = mechanics({
  // The Undead pass (`pulp_wars-w49.13`, 7r51): Bones.
  FIGHTER: { rangedDefense2: SKELETON_RANGED_DEFENSE2_V7 },
  // The Undead pass, correction: Carrion.
  RAIDER: { carrionBonus2: GHOUL_CARRION_BONUS2_V7 },
  // The Vampire and Banshee rework (`pulp_wars-ty6i`): the Banshee is
  // Ethereal (the Prowl mechanic: entering a hostile zone of control does
  // not end its Move), and the Vampire's Escape is a Bat Escape.
  MARKSMAN: { ignoresZocStops: true },
  KNIGHT: { batEscapeTiles: BAT_ESCAPE_TILES_V7 },
  GUARD: { advancesAfterKill: false },
  CATAPULT: { advancesAfterKill: false, splash: true },
  // The Undead pass (7r51): with Infect the Abomination's victim rises on
  // its own tile, so the Abomination does not advance, as the Zombie does
  // not. The giants' signatures (section 6.2): Swallow.
  JUGGERNAUT: { advancesAfterKill: false, swallowMaxHp: SWALLOW_MAX_HP_V7 },
  BATTLESHIP: { splash: true },
  // The ninth unit (7r55): the Wight's Rise Again.
  SWORDSMAN: { riseAgainHp: WIGHT_RISE_AGAIN_HP_V7 },
});

export const UNDEAD_BASELINE_V1_TREE: FactionTechnologyTreeV7 = deepFreeze({
  id: "UNDEAD_BASELINE_V1",
  faction: "UNDEAD",
  startingTechIds: [],
  nodes: UNDEAD_BASELINE_V1_NODES,
  roleRules: UNDEAD_ROLE_RULES_V7,
  roleMechanics: UNDEAD_ROLE_MECHANICS_V7,
});

/**
 * Revision 17 Goblin technology graph: identical to ORIGINAL_BASELINE_V5
 * except that Administration grants Berserk support (`pulp_wars-w49.35`;
 * WAAAGH! support before) instead of Captain
 * support and Commerce (displayed as Plunder) grants Plunder instead of land
 * trade. Chivalry keeps Overrun (displayed as Ram).
 */
export const GOBLIN_BASELINE_V1_NODES: readonly TechnologyNodeV7[] = deepFreeze(
  withSeamanshipUnlocksV7(
    SHARED_BASELINE_NODES_V7.map((original) =>
      node(
        original.id,
        original.branch,
        original.tier,
        original.prerequisites,
        original.unlocks.map((unlock): TechnologyUnlockV7 =>
          unlock.kind === "CAPTAIN_SUPPORT"
            ? { kind: "BERSERK_SUPPORT" }
            : unlock.kind === "LAND_TRADE_INCOME"
              ? { kind: "PLUNDER", coins: PLUNDER_COINS_V7 }
              : unlock,
        ),
      ),
    ),
    // Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md
    // section 3.1, `pulp_wars-5ti.16`): Powder Kegs, the Ram and Fire Rafts
    // that Kaboom afloat instead of Board.
    [{ kind: "FIRE_RAFTS" }],
  ),
);

/** Revision 17 section 3: the Goblin roster. */
export const GOBLIN_ROLE_RULES_V7: Readonly<
  Record<UnitRoleIdV7, EffectiveRoleRuleV7>
> = deepFreeze({
  FIGHTER: role({
    role: "FIGHTER",
    label: "Goblin",
    tacticalRole: "LINE",
    cost: 1,
    maxHp: 6,
    attack2: 3,
    defense2: 1,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "KABOOM"],
  }),
  RAIDER: role({
    role: "RAIDER",
    label: "Wolf Rider",
    tacticalRole: "SKIRMISHER",
    cost: 3,
    maxHp: 10,
    attack2: 4,
    defense2: 2,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "SCOUTING",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "CHARGE", "KABOOM"],
  }),
  MARKSMAN: role({
    role: "MARKSMAN",
    label: "Bomb Chucker",
    tacticalRole: "RANGED",
    cost: 3,
    maxHp: 8,
    attack2: 4,
    defense2: 2,
    move: 1,
    range: 2,
    minimumRange: 2,
    sightRadius: 1,
    technology: "MARKSMANSHIP",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "KABOOM"],
  }),
  GUARD: role({
    role: "GUARD",
    label: "Orc Brute",
    tacticalRole: "DEFENDER",
    cost: 3,
    maxHp: 15,
    attack2: 4,
    defense2: 5,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "FORTIFICATION",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE"],
  }),
  CAPTAIN: role({
    role: "CAPTAIN",
    label: "Orc Warboss",
    tacticalRole: "SUPPORT",
    cost: 5,
    maxHp: 12,
    attack2: 4,
    defense2: 2,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "ADMINISTRATION",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "RALLY"],
  }),
  CATAPULT: role({
    role: "CATAPULT",
    label: "Rocket Cart",
    tacticalRole: "SIEGE",
    cost: 7,
    maxHp: 8,
    attack2: 7,
    defense2: 1,
    move: 1,
    range: 3,
    minimumRange: 2,
    sightRadius: 1,
    technology: "SAWMILLING",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE", "KABOOM"],
  }),
  KNIGHT: role({
    role: "KNIGHT",
    label: "Scrap Buggy",
    tacticalRole: "BREAKTHROUGH",
    cost: 8,
    maxHp: 10,
    attack2: 6,
    defense2: 2,
    move: 3,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "CHIVALRY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "OVERRUN", "KABOOM"],
  }),
  JUGGERNAUT: role({
    role: "JUGGERNAUT",
    label: "Troll",
    tacticalRole: "MYTHIC",
    cost: null,
    maxHp: 40,
    attack2: 8,
    defense2: 6,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    // The giants' signatures (section 6.3): Goblin Toss instead of Push.
    abilities: ["ATTACK", "CAPTURE", "REGENERATE", "TOSS"],
  }),
  // Themed naval branches, the Scrap Fleet
  // (docs/product/RULESET_7_NAVAL_FACTIONS.md section 3.2,
  // `pulp_wars-5ti.16`): cheaper, flimsier hulls. The Fire Raft costs 4 and
  // has 8 HP and Kaboom (afloat with Powder Kegs); the Scrap Dreadnought
  // keeps the Battleship's numbers and explodes when it sinks; the Diving
  // Barrel costs 8 and has 10 HP.
  PATROL_BOAT: role({
    ...ORIGINAL_ROLE_RULES_V7.PATROL_BOAT,
    label: "Fire Raft",
    cost: 4,
    maxHp: 8,
    abilities: ["ATTACK", "RAM", "KABOOM"],
  }),
  BATTLESHIP: role({
    ...ORIGINAL_ROLE_RULES_V7.BATTLESHIP,
    label: "Scrap Dreadnought",
  }),
  SUBMARINE: role({
    ...ORIGINAL_ROLE_RULES_V7.SUBMARINE,
    label: "Diving Barrel",
    cost: 8,
    maxHp: 10,
  }),
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the Ogre, the Goblin
  // heavy line unit (Metallurgy). No Kaboom, no death blast, not
  // Blast-proof. Heavyweight is the role mechanic `gangUpWeight`.
  SWORDSMAN: role({
    role: "SWORDSMAN",
    label: "Ogre",
    tacticalRole: "LINE",
    cost: 5,
    maxHp: 16,
    attack2: 5,
    defense2: 4,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "METALLURGY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE"],
  }),
});

/**
 * Revision 17 Goblin engine mechanics (as amended by the Goblin pass,
 * `pulp_wars-w49.12`, docs/product/RULESET_7_TUNING_GOBLIN.md): only the
 * Orc Brute builds Field Defense, and it is Blast-proof; a Bomb Chucker's
 * bomb gets no Gang Up; a Scrap Buggy may Kaboom after attacking; the Orc
 * Warboss's `RALLY` is Berserk (`pulp_wars-w49.35`, radius 2; it replaced
 * WAAAGH!); goblin-crewed roles carry Kaboom damage and the Bomb Chucker,
 * Rocket Cart, and Scrap Buggy death-blast damage (resolved by
 * `explosions.ts`); the Bomb Chucker's bomb splashes every other unit
 * next to its target (splash target mode `ALL`, friendly fire); the Troll
 * regenerates 4 HP. Boats are Human boats.
 */
export const GOBLIN_ROLE_MECHANICS_V7 = mechanics({
  // Goblin explosions and Berserk (`pulp_wars-w49.35`): the Goblin's
  // Kaboom is 6 (5 before); the other roles keep theirs.
  FIGHTER: { buildsFieldDefense: false, kaboomDamage: 6 },
  RAIDER: { kaboomDamage: 4 },
  // The Goblin pass (7r50): a bomb gets no Gang Up.
  MARKSMAN: {
    splash: true,
    splashTargets: "ALL",
    kaboomDamage: 4,
    // `pulp_wars-w49.35`: every death blast is 3 harder (2 before).
    deathBlastDamage: 5,
    gangUpLimit: 0,
  },
  // The Goblin pass (7r50): the Orc Brute is Blast-proof.
  GUARD: { blastProof: true },
  // `pulp_wars-w49.35`: Berserk (radius 2) replaced WAAAGH!.
  CAPTAIN: { rallyRadius: 2, rallyEffect: "BERSERK" },
  // The Goblin pass, correction: a rocket's Gang Up is at most +1 (with
  // +2 one Cart and two Goblins killed any unit but the Juggernaut).
  CATAPULT: {
    advancesAfterKill: false,
    kaboomDamage: 5,
    // `pulp_wars-w49.35`: 4 before.
    deathBlastDamage: 7,
    gangUpLimit: 1,
  },
  // The Goblin pass (7r50): Crash, a Scrap Buggy may Kaboom after attacking.
  // `pulp_wars-w49.35`: its death blast is 7 (4 before).
  KNIGHT: { kaboomDamage: 5, deathBlastDamage: 7, kaboomAfterAttack: true },
  // The giants' signatures (section 6.3): Goblin Toss.
  JUGGERNAUT: { regeneration: 4, tossRange: TOSS_RANGE_V7 },
  // Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
  // 3.3, `pulp_wars-5ti.16`): G1, the Fire Raft's Kaboom of 5 (afloat only
  // with Powder Kegs; a Fire Raft killed does not explode); G2, the Scrap
  // Dreadnought's death blast of 7 (the Rocket Cart's and the Scrap
  // Buggy's).
  PATROL_BOAT: { kaboomDamage: 5 },
  BATTLESHIP: { splash: true, deathBlastDamage: 7 },
  // The ninth unit (7r55): the Ogre's Heavyweight.
  SWORDSMAN: { gangUpWeight: OGRE_GANG_UP_WEIGHT_V7 },
});

export const GOBLIN_BASELINE_V1_TREE: FactionTechnologyTreeV7 = deepFreeze({
  id: "GOBLIN_BASELINE_V1",
  faction: "GOBLIN",
  startingTechIds: [],
  nodes: GOBLIN_BASELINE_V1_NODES,
  roleRules: GOBLIN_ROLE_RULES_V7,
  roleMechanics: GOBLIN_ROLE_MECHANICS_V7,
});

/**
 * Revision 19 Dinosaur technology graph: identical to ORIGINAL_BASELINE_V5
 * except that Fortification (displayed as Nesting) grants `NESTING` instead
 * of `BUILD_FIELD_DEFENSE`. Chivalry keeps Overrun (displayed as Rampage) and
 * Raiding keeps the Charge bonus (displayed as Pounce). Revision 20: Nesting
 * also grants a city slot, and Explosives (displayed as Wallbreaker) keeps
 * both of its unlocks and adds `WALLBREAKER`.
 */
export const DINOSAUR_BASELINE_V1_NODES: readonly TechnologyNodeV7[] =
  deepFreeze(
    SHARED_BASELINE_NODES_V7.map((original) =>
      node(
        original.id,
        original.branch,
        original.tier,
        original.prerequisites,
        [
          ...original.unlocks.map((unlock): TechnologyUnlockV7 =>
            unlock.kind === "COMMAND" &&
            unlock.command === "BUILD_FIELD_DEFENSE"
              ? { kind: "NESTING", eggHp: 4, hatchTurns: 0, citySlots: 1 }
              : unlock,
          ),
          ...(original.id === "EXPLOSIVES"
            ? [{ kind: "WALLBREAKER" } as const]
            : []),
        ],
      ),
    ),
  );

/**
 * The Dinosaur pass (`pulp_wars-w49.15`, 7r53): Pack Hunt. A Caveman's own
 * attack on a unit that stands next to one of its owner's dinosaurs has +1
 * Attack (`attack2` 2). Never on its retaliation.
 */
export const CAVEMAN_PACK_HUNT_BONUS2_V7 = 2 as const;
/**
 * The HP a Shaman's Tend Wounded restores to every target, capped at its
 * maximum HP (`pulp_wars-9nyy`, 7r148; the user, 2026-11-29: "healing by
 * dino shaman is too weak. make it heal +4"). A dinosaur has 20 to 36 HP
 * where a Human unit has 10 to 17, and resting in its own land restores 4.
 */
export const SHAMAN_TEND_HEAL_V7 = 4 as const;

/** Revision 19 section 3: the Dinosaur roster. */
export const DINOSAUR_ROLE_RULES_V7: Readonly<
  Record<UnitRoleIdV7, EffectiveRoleRuleV7>
> = deepFreeze({
  // Revision 20 section 6.3 (`pulp_wars-0hi.3`): 10 HP again, the contract
  // value (`pulp_wars-c87.8` had raised it to 12 while Dinosaurs were weak).
  // Section 6.1: the Caveman states its own rule (it used to copy the Human
  // Fighter's), so a Human Fighter change does not move it.
  FIGHTER: role({
    role: "FIGHTER",
    label: "Caveman",
    tacticalRole: "LINE",
    cost: 2,
    maxHp: 10,
    attack2: 4,
    defense2: 4,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE"],
  }),
  RAIDER: role({
    role: "RAIDER",
    label: "Raptor",
    tacticalRole: "SKIRMISHER",
    cost: 4,
    maxHp: 12,
    attack2: 5,
    defense2: 2,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "SCOUTING",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "CHARGE", "GROW"],
  }),
  MARKSMAN: role({
    role: "MARKSMAN",
    label: "Spitter",
    tacticalRole: "RANGED",
    cost: 4,
    maxHp: 10,
    attack2: 4,
    defense2: 2,
    move: 1,
    range: 2,
    minimumRange: 1,
    sightRadius: 1,
    technology: "MARKSMANSHIP",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "ACID", "GROW"],
  }),
  GUARD: role({
    role: "GUARD",
    label: "Ankylosaurus",
    tacticalRole: "DEFENDER",
    cost: 5,
    maxHp: 20,
    attack2: 4,
    defense2: 6,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "FORTIFICATION",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE", "ARMOURED", "GROW"],
  }),
  CAPTAIN: role({
    role: "CAPTAIN",
    label: "Shaman",
    tacticalRole: "SUPPORT",
    cost: 5,
    maxHp: 10,
    attack2: 2,
    defense2: 2,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "ADMINISTRATION",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "RALLY", "TEND_WOUNDED", "HATCH"],
  }),
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the Stegosaurus, a siege
  // dinosaur at Sawmilling (the Triceratops held this role until 7r54 and
  // is the `SWORDSMAN` role now). Range 2–3, cannot attack after moving,
  // never advances; the Thagomizer is the role mechanic
  // `cracksArmour`.
  CATAPULT: role({
    role: "CATAPULT",
    label: "Stegosaurus",
    tacticalRole: "SIEGE",
    cost: 7,
    maxHp: 12,
    attack2: 5,
    defense2: 2,
    move: 1,
    range: 3,
    minimumRange: 2,
    sightRadius: 1,
    technology: "SAWMILLING",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE", "GROW"],
  }),
  KNIGHT: role({
    role: "KNIGHT",
    label: "T-Rex",
    tacticalRole: "BREAKTHROUGH",
    // Revision 20 section 3: cost 14 (was 10). The tier-3 review A
    // (`pulp_wars-1pwz`): 11. At 14 it cost more than one and a half
    // Knights for the Knight's bite; the four turns in the Egg stay (a
    // Shaman's Hatch is the faction's answer to them).
    cost: 11,
    maxHp: 28,
    attack2: 8,
    defense2: 4,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "CHIVALRY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "OVERRUN", "GROW"],
  }),
  JUGGERNAUT: role({
    role: "JUGGERNAUT",
    label: "Brontosaurus",
    tacticalRole: "MYTHIC",
    cost: null,
    maxHp: 45,
    attack2: 7,
    defense2: 8,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    // The giants' signatures (section 6.4): Thunder Stomp instead of Push.
    abilities: ["ATTACK", "CAPTURE", "GROW", "STOMP"],
  }),
  // Themed naval branches, Horned Prows and the Plesiosaur
  // (docs/product/RULESET_7_NAVAL_FACTIONS.md section 5.2,
  // `pulp_wars-5ti.18`): the Dugout has the Human Patrol Boat's numbers and
  // a Horned Prow (its Ram, the role mechanic `ramRunUpBonus2`); the War
  // Raft the Battleship's. The Plesiosaur is a living sea reptile: 10 Coins
  // (one more than a Submarine), trained at a dock (never an Egg), it grows
  // from kills like a dinosaur (12 / 16 / 20 HP, the Alpha's +1 Attack) and
  // is a sea beast (never boarded).
  PATROL_BOAT: role({
    ...ORIGINAL_ROLE_RULES_V7.PATROL_BOAT,
    label: "Dugout",
  }),
  BATTLESHIP: role({
    ...ORIGINAL_ROLE_RULES_V7.BATTLESHIP,
    label: "War Raft",
  }),
  SUBMARINE: role({
    ...ORIGINAL_ROLE_RULES_V7.SUBMARINE,
    label: "Plesiosaur",
    cost: 10,
    abilities: ["ATTACK", "SUBMERGED", "TORPEDO", "GROW", "SEA_BEAST"],
  }),
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the Triceratops is the
  // Dinosaur heavy line unit (Metallurgy; it was the `CATAPULT` role at
  // Sawmilling). Its numbers and rules are unchanged; the role mechanics
  // keep it out of War Drums and keep its attacks destroying Field Defense.
  SWORDSMAN: role({
    role: "SWORDSMAN",
    label: "Triceratops",
    tacticalRole: "LINE",
    cost: 8,
    // Revision 20 section 2.1: 20 HP (was 18), Move 2 (was 1), attacks
    // after moving, and the passive Charge! (`LINEBREAKER`).
    maxHp: 20,
    attack2: 6,
    defense2: 4,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "METALLURGY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "LINEBREAKER", "GROW"],
  }),
});

/**
 * Revision 19 Dinosaur engine mechanics: no role builds Field Defense
 * (Wild); the Triceratops, T-Rex, and Brontosaurus use two capacity slots;
 * the five egg-laid roles carry their hatch time; the Triceratops is a melee
 * body that advances after a kill and carries the Charge! run-up bonus; the
 * Ankylosaurus is Armoured. Boats are Human boats but for the Dugout's
 * Horned Prow and the Plesiosaur sea beast (`pulp_wars-5ti.18`).
 */
export const DINOSAUR_ROLE_MECHANICS_V7 = mechanics({
  // The Dinosaur pass (`pulp_wars-w49.15`, 7r53): Pack Hunt.
  FIGHTER: {
    buildsFieldDefense: false,
    packHuntBonus2: CAVEMAN_PACK_HUNT_BONUS2_V7,
  },
  RAIDER: { hatchTurns: 1 },
  MARKSMAN: { hatchTurns: 1 },
  GUARD: { buildsFieldDefense: false, hatchTurns: 2, armourReduction: 1 },
  CAPTAIN: { tendHeal: SHAMAN_TEND_HEAL_V7 },
  // Revision 20 section 2.1 names the Triceratops's 2 slots and hatch time 2
  // (replacing the `pulp_wars-c87.8` interim 1 and 1) and its run-up bonus;
  // section 3 names the T-Rex's hatch time 4 (was 3).
  // The ninth unit (7r55): the Stegosaurus (one slot, hatch time 2, never
  // advances, the Thagomizer).
  CATAPULT: { hatchTurns: 2, advancesAfterKill: false, cracksArmour: true },
  KNIGHT: { capacitySlots: 2, hatchTurns: 4 },
  // The giants' signatures (section 6.4): Thunder Stomp.
  JUGGERNAUT: { capacitySlots: 2, stompDamage: STOMP_DAMAGE_V7 },
  BATTLESHIP: { splash: true },
  // Themed naval branches (section 5.3, `pulp_wars-5ti.18`): the Dugout's
  // Horned Prow (+1.5 Attack after a two-tile run) and the Plesiosaur, a
  // sea beast.
  PATROL_BOAT: { ramRunUpBonus2: HORNED_PROW_RAM_BONUS2_V7 },
  SUBMARINE: { seaBeast: true },
  // The ninth unit (7r55): the Triceratops in the heavy slot keeps its two
  // slots, hatch time, and run-up, stays out of War Drums (`rallyExcluded`;
  // it was excluded as a `SIEGE` role), and its attacks still destroy
  // Field Defense.
  SWORDSMAN: {
    capacitySlots: 2,
    hatchTurns: 2,
    runUpBonus2: 2,
    rallyExcluded: true,
    demolishesFieldDefense: true,
  },
});

export const DINOSAUR_BASELINE_V1_TREE: FactionTechnologyTreeV7 = deepFreeze({
  id: "DINOSAUR_BASELINE_V1",
  faction: "DINOSAUR",
  startingTechIds: [],
  nodes: DINOSAUR_BASELINE_V1_NODES,
  roleRules: DINOSAUR_ROLE_RULES_V7,
  roleMechanics: DINOSAUR_ROLE_MECHANICS_V7,
});

/**
 * The Martian technology graph (docs/product/RULESET_7_MARTIANS.md section
 * 4): identical to ORIGINAL_BASELINE_V5 except that Administration grants
 * `BRAIN_SUPPORT` instead of Captain support, Chivalry grants no Overrun,
 * Fortification (displayed as Force Fields) grants `FORCE_FIELDS` instead of
 * `BUILD_FIELD_DEFENSE`, and Explosives (displayed as Disintegrator) keeps
 * both of its unlocks and adds `DISINTEGRATOR`.
 */
export const MARTIAN_BASELINE_V1_NODES: readonly TechnologyNodeV7[] =
  deepFreeze(
    withSeamanshipUnlocksV7(
      SHARED_BASELINE_NODES_V7.map((original) =>
        node(
          original.id,
          original.branch,
          original.tier,
          original.prerequisites,
          [
            ...original.unlocks.flatMap((unlock): TechnologyUnlockV7[] =>
              unlock.kind === "CAPTAIN_SUPPORT"
                ? [{ kind: "BRAIN_SUPPORT" }]
                : unlock.kind === "OVERRUN"
                  ? []
                  : unlock.kind === "COMMAND" &&
                      unlock.command === "BUILD_FIELD_DEFENSE"
                    ? [{ kind: "FORCE_FIELDS" }]
                    : [unlock],
            ),
            ...(original.id === "EXPLOSIVES"
              ? [{ kind: "DISINTEGRATOR" } as const]
              : []),
            // The Martian pass (`pulp_wars-w49.14`, 7r52): Fieldcraft (shown
            // as Heat Sinks) keeps every Human unlock; its `HEAT_SINKS`
            // (no Cooling for a Ray Gunner) retired with Cooling in 7r145.
          ],
        ),
      ),
      // Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md
      // section 6.1, `pulp_wars-5ti.19`): Hover Pods, the Ram and the shore
      // launch of foot units instead of Board.
      [{ kind: "HOVER_PODS" }],
    ),
  );

/** The Martian roster (docs/product/RULESET_7_MARTIANS.md section 3). */
export const MARTIAN_ROLE_RULES_V7: Readonly<
  Record<UnitRoleIdV7, EffectiveRoleRuleV7>
> = deepFreeze({
  // The Grunt.
  FIGHTER: role({
    role: "FIGHTER",
    label: "Grunt",
    tacticalRole: "LINE",
    cost: 3,
    // `pulp_wars-1wy.3` (balance M4): a real gun and a weaker body, Attack 2
    // and 9 HP (was Attack 1.5 and 10 HP). `pulp_wars-1wy.6` (the balance
    // design's first fallback, Martians above 60%): 8 HP.
    maxHp: 8,
    attack2: 4,
    defense2: 3,
    move: 1,
    // `pulp_wars-b5f.2`: the Grunt's ray pistol, a plain shot (no heat ray)
    // at range 1–2 (RULESET_7_MARTIANS.md section 3).
    range: 2,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE"],
  }),
  RAIDER: role({
    role: "RAIDER",
    label: "Saucer",
    tacticalRole: "SKIRMISHER",
    cost: 4,
    maxHp: 8,
    attack2: 3,
    defense2: 2,
    move: 3,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "SCOUTING",
    mayUsePrimaryActionAfterMove: true,
    // `pulp_wars-1wy.3` (balance M2): the Saucer has the Tractor Beam.
    abilities: [
      "ATTACK",
      "CAPTURE",
      "CHARGE",
      "FLY",
      "BEAM_DOWN",
      "TRACTOR_BEAM",
    ],
  }),
  MARKSMAN: role({
    role: "MARKSMAN",
    label: "Ray Gunner",
    tacticalRole: "RANGED",
    cost: 4,
    maxHp: 8,
    attack2: 6,
    defense2: 2,
    move: 1,
    range: 2,
    minimumRange: 1,
    sightRadius: 1,
    technology: "MARKSMANSHIP",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "HEAT_RAY"],
  }),
  GUARD: role({
    role: "GUARD",
    label: "Shield Projector",
    tacticalRole: "DEFENDER",
    cost: 4,
    maxHp: 12,
    attack2: 3,
    defense2: 5,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "FORTIFICATION",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE", "FORCE_FIELD"],
  }),
  CAPTAIN: role({
    role: "CAPTAIN",
    label: "Brain",
    tacticalRole: "SUPPORT",
    cost: 5,
    maxHp: 8,
    // `pulp_wars-ev6q` (7r129): the Brain has no attack (Attack 0, no
    // `ATTACK`, Range 0, as the Stargazer) and never strikes back; taking
    // control of a unit is its attack (it was Attack 1 at range 1).
    attack2: 0,
    defense2: 2,
    move: 1,
    range: 0,
    minimumRange: 0,
    sightRadius: 1,
    technology: "ADMINISTRATION",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["CAPTURE", "RALLY", "MIND_CONTROL"],
  }),
  CATAPULT: role({
    role: "CATAPULT",
    label: "Tripod",
    tacticalRole: "SIEGE",
    cost: 9,
    maxHp: 12,
    attack2: 8,
    defense2: 2,
    move: 2,
    // `pulp_wars-b5f.2`: a siege ray at exactly range 2 like the Catapult's
    // minimum range (no adjacent shots), seeing two tiles from its height.
    range: 2,
    minimumRange: 2,
    sightRadius: 2,
    technology: "SAWMILLING",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "STRIDE", "HEAT_RAY", "PIERCE"],
  }),
  KNIGHT: role({
    role: "KNIGHT",
    label: "Mothership",
    tacticalRole: "BREAKTHROUGH",
    // `pulp_wars-1wy.3` (balance M3): the carrier costs 8 (was 10), has Beam
    // Down, and its Tractor Beam is the Heavy one (role mechanic
    // `heavyTractorBeam`). The Mothership redesign (`pulp_wars-ewpj`,
    // 7r108): the slow, tough anchor that projects the army, at the
    // Knight's price: 9 Coins, 20 HP (was 16), Attack 3 (was 2.5), Defense
    // 3 (was 2), Sight 2 (was 1); Mass Beam Down instead of Beam Down, and
    // the Shield Canopy (role mechanic `shieldCanopy`). `pulp_wars-eg3k`
    // (7r146): Beam Down again, one unit a beam, up to three beams a turn
    // (role mechanic `mothershipBeam`), instead of Mass Beam Down.
    cost: 9,
    maxHp: 20,
    attack2: 6,
    defense2: 6,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "CHIVALRY",
    mayUsePrimaryActionAfterMove: true,
    abilities: [
      "ATTACK",
      "CAPTURE",
      "FLY",
      "BEAM_DOWN",
      "TRACTOR_BEAM",
      "SHIELD_CANOPY",
    ],
  }),
  JUGGERNAUT: role({
    role: "JUGGERNAUT",
    label: "Colossus",
    tacticalRole: "MYTHIC",
    cost: null,
    maxHp: 32,
    // The Martian strength pass (`pulp_wars-bxpj`, 7r145): Attack 5 (was 4),
    // so its unmoved ray outhits the Juggernaut and its half-power ray
    // (Attack 2.5) stays below it (RULESET_7_CURRENT.md section 20.4).
    attack2: 10,
    // `pulp_wars-t6s.5`: Defense 2.5 (was 3), section 16.5.
    defense2: 5,
    // The giants' signatures (section 6.5): Move 2 (1 before) and
    // Overstride instead of Push.
    move: 2,
    range: 2,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "STRIDE", "HEAT_RAY", "OVERSTRIDE"],
  }),
  // Themed naval branches, the Hover Fleet
  // (docs/product/RULESET_7_NAVAL_FACTIONS.md section 6.2,
  // `pulp_wars-5ti.19`): frail hulls behind Shields (the role mechanic
  // `shield`, 2 / 3 / 2): the Skimmer 8 HP, the Hover Cruiser 20, the
  // Bathysphere 10; every other number is the Human ship's.
  PATROL_BOAT: role({
    ...ORIGINAL_ROLE_RULES_V7.PATROL_BOAT,
    label: "Skimmer",
    maxHp: 8,
  }),
  BATTLESHIP: role({
    ...ORIGINAL_ROLE_RULES_V7.BATTLESHIP,
    label: "Hover Cruiser",
    maxHp: 20,
  }),
  SUBMARINE: role({
    ...ORIGINAL_ROLE_RULES_V7.SUBMARINE,
    label: "Bathysphere",
    maxHp: 10,
  }),
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the Shock Trooper, the
  // Martian heavy line unit (Metallurgy) and the faction's only melee
  // unit: range 1, an ordinary attack (no heat ray). Shock Field is the
  // role mechanic `shockFieldDamage`.
  SWORDSMAN: role({
    role: "SWORDSMAN",
    label: "Shock Trooper",
    tacticalRole: "LINE",
    cost: 6,
    maxHp: 12,
    attack2: 6,
    defense2: 4,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "METALLURGY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE"],
  }),
});

/**
 * The Martian engine mechanics: no role builds Field Defense; every land
 * role has a Shield maximum; the Saucer and the Mothership fly and the
 * Tripod and the Colossus stride; flyers and the Tripod never advance after
 * a kill; the Mothership and the Colossus use two capacity slots. The
 * three ships are shielded too (themed naval branches, `pulp_wars-5ti.19`:
 * the Skimmer 2, the Hover Cruiser 3, the Bathysphere 2).
 */
export const MARTIAN_ROLE_MECHANICS_V7 = mechanics({
  FIGHTER: { buildsFieldDefense: false, shield: 2 },
  RAIDER: { shield: 2, movementMode: "FLY", advancesAfterKill: false },
  // The Martian strength pass (`pulp_wars-bxpj`, 7r145): no `heatSink`
  // (with Heat Sinks the Ray Gunner did not overheat from 7r52).
  MARKSMAN: { shield: 2 },
  GUARD: { buildsFieldDefense: false, shield: 3 },
  // The Martian strength pass (`pulp_wars-bxpj`, 7r145): Psychic Command
  // every turn (every second turn, `rallyCools`, from 7r52 to 7r144).
  CAPTAIN: { shield: 2 },
  CATAPULT: { shield: 2, movementMode: "STRIDE", advancesAfterKill: false },
  KNIGHT: {
    shield: 4,
    movementMode: "FLY",
    advancesAfterKill: false,
    capacitySlots: 2,
    heavyTractorBeam: true,
    // The Mothership redesign (`pulp_wars-ewpj`, 7r108).
    shieldCanopy: true,
    // `pulp_wars-eg3k` (7r146): one unit a beam, up to three beams a turn.
    mothershipBeam: true,
  },
  // The giants' signatures (section 6.5): Overstride.
  JUGGERNAUT: {
    shield: 3,
    movementMode: "STRIDE",
    capacitySlots: 2,
    trampleDamage: TRAMPLE_DAMAGE_V7,
  },
  // Themed naval branches (section 6.3 M1, `pulp_wars-5ti.19`): Shielded
  // hulls.
  PATROL_BOAT: { shield: 2 },
  BATTLESHIP: { splash: true, shield: 3 },
  SUBMARINE: { shield: 2 },
  // The ninth unit (7r55): the Shock Trooper, Shield 3 and the Shock Field.
  SWORDSMAN: { shield: 3, shockFieldDamage: SHOCK_FIELD_DAMAGE_V7 },
});

export const MARTIAN_BASELINE_V1_TREE: FactionTechnologyTreeV7 = deepFreeze({
  id: "MARTIAN_BASELINE_V1",
  faction: "MARTIAN",
  startingTechIds: [],
  nodes: MARTIAN_BASELINE_V1_NODES,
  roleRules: MARTIAN_ROLE_RULES_V7,
  roleMechanics: MARTIAN_ROLE_MECHANICS_V7,
});

/**
 * The Ice Folk technology graph (docs/product/RULESET_7_ICE_FOLK.md section
 * 4): identical to ORIGINAL_BASELINE_V5 except that Administration grants
 * `WITCH_SUPPORT` instead of Captain support, Chivalry grants no Overrun
 * (the tier-3 review A, `pulp_wars-1pwz`, gave the Sabretooth one; the
 * Frost Wyrm of `pulp_wars-s55m.4` has none), Fortification (displayed as Deep Winter) grants `DEEP_WINTER` instead of
 * `BUILD_FIELD_DEFENSE`, and Explosives (displayed as Brittle) keeps both of
 * its unlocks and adds `BRITTLE`.
 *
 * The naval branch, the frozen sea
 * (docs/product/RULESET_7_NAVAL_BRANCH.md section 2.2): the five Naval nodes
 * keep their IDs, tiers, prerequisites, and economic unlocks, lose every
 * ship, the Ram, and Board, and gain the ice unlocks of
 * `ICE_FOLK_NAVAL_UNLOCKS_V7`. The naval branch rebuilt (`pulp_wars-tzk6`,
 * 7r137, docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.4): they
 * display as Rime, Pack Ice, Ice Fortress, Harpoons, and Under the Ice
 * (Hoarfrost, Black Ice, and Glacier before), and the Walrus (the `GUARD`
 * role) is Rime's, not Fortification's. The Ice Folk sea beasts
 * (`pulp_wars-lf1r`, 7r142): the Walrus is Fortification's (Deep Winter)
 * again, like every faction's defender, and the three ship roles are back
 * as sea beasts (Rime the Narwhal Riders, Ice Fortress the Iceberg, Under
 * the Ice the Orca), trained at a Fishing Hole.
 */
const ICE_FOLK_NAVAL_UNLOCKS_V7: Readonly<
  Partial<Record<TechnologyIdV7, readonly TechnologyUnlockV7[]>>
> = deepFreeze({
  // The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.5): Rime
  // also unlocks the Fishing Hole (since `pulp_wars-s55m.2` the one Ice
  // Folk ice building: no Ice Harbour). The naval branch rebuilt
  // (`pulp_wars-tzk6`, 7r137): and the Walrus, the amphibious defender (the
  // Patrol Boat's twin), moved here from Fortification. The Ice Folk sea
  // beasts (`pulp_wars-lf1r`, 7r142): the Walrus is Fortification's again;
  // Rime keeps the shared Patrol Boat role (the Narwhal Riders).
  SHORECRAFT: [
    { kind: "FREEZE", depth: "SHALLOW" },
    { kind: "COMMAND", command: "BUILD_FISHING_HOLE" },
  ],
  // Pack Ice: ice on Deep Water, and (Navigation) a Walrus swims there, and
  // a sea beast goes there (`pulp_wars-lf1r`, 7r142).
  NAVIGATION: [{ kind: "FREEZE", depth: "DEEP" }],
  // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): the Ice Fortress
  // (Hoarfrost before: the Freeze line, then nothing after 7r133), Harpoons
  // (Black Ice before), and Under the Ice (Glacier before).
  NAVAL_ENGINEERING: [{ kind: "COMMAND", command: "BUILD_ICE_FORTRESS" }],
  SEAMANSHIP: [{ kind: "HARPOONS" }],
  SUBMERSIBLES: [{ kind: "UNDER_THE_ICE" }],
});
/** The Ice Folk technology nodes (see the comment above). */
export const ICE_FOLK_BASELINE_V1_NODES: readonly TechnologyNodeV7[] =
  deepFreeze(
    SHARED_BASELINE_NODES_V7.map((original) =>
      node(
        original.id,
        original.branch,
        original.tier,
        original.prerequisites,
        [
          ...original.unlocks.flatMap((unlock): TechnologyUnlockV7[] =>
            // The Ice Folk roster rework (`pulp_wars-s55m.4`, 7r125):
            // Chivalry grants no Overrun (the Frost Wyrm has none; the
            // Sabretooth had one since the tier-3 review A).
            unlock.kind === "CAPTAIN_SUPPORT"
              ? [{ kind: "WITCH_SUPPORT" }]
              : unlock.kind === "OVERRUN"
                ? []
                : unlock.kind === "COMMAND" &&
                    unlock.command === "BUILD_FIELD_DEFENSE"
                  ? [{ kind: "DEEP_WINTER" }]
                  : // The frozen sea (naval branch sections 2.2 and 8.11):
                    // the Ice Folk tree unlocks no Ram and no Board. Ice
                    // Folk movement (`pulp_wars-s55m.2`, 7r124): nor a dock
                    // (no Port, no Shipyard), nor Harbours (Under the Ice
                    // gives its bonus) or the naval training discount (an
                    // Ice Fortress gives its own): the Fishing Hole is
                    // their ice building. The Ice Folk sea beasts
                    // (`pulp_wars-lf1r`, 7r142): the three ship roles stay
                    // (the Narwhal Riders, the Iceberg, the Orca), and the
                    // Walrus (`GUARD`) is Fortification's again (Rime's
                    // from 7r137).
                    unlock.kind === "RAM" ||
                      unlock.kind === "BOARDING" ||
                      unlock.kind === "HARBOURS" ||
                      unlock.kind === "NAVAL_TRAINING_DISCOUNT" ||
                      (unlock.kind === "COMMAND" &&
                        (unlock.command === "BUILD_PORT" ||
                          unlock.command === "BUILD_SHIPYARD"))
                    ? []
                    : [unlock],
          ),
          ...(original.id === "EXPLOSIVES"
            ? [{ kind: "BRITTLE" } as const]
            : []),
          ...(ICE_FOLK_NAVAL_UNLOCKS_V7[original.id] ?? []),
        ],
      ),
    ),
  );

/** The Ice Folk roster (docs/product/RULESET_7_ICE_FOLK.md section 3). */
export const ICE_FOLK_ROLE_RULES_V7: Readonly<
  Record<UnitRoleIdV7, EffectiveRoleRuleV7>
> = deepFreeze({
  FIGHTER: role({
    role: "FIGHTER",
    label: "Yeti",
    tacticalRole: "LINE",
    cost: 2,
    maxHp: 9,
    attack2: 4,
    defense2: 3,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "MOUNTAIN_BORN", "ROCKFALL"],
  }),
  RAIDER: role({
    role: "RAIDER",
    label: "Sled",
    tacticalRole: "SKIRMISHER",
    // Ice Folk Freeze (`pulp_wars-w49.37`): 3 Coins before. The one Freeze
    // effect (`pulp_wars-xv0t`, 7r133): 12 HP (10 before), the Raider's
    // Escape instead of the Bolas. The stat pass against the Human roster
    // (`pulp_wars-px48`, 7r136, docs/product/ICE_FOLK_REDESIGN_2026-11.md
    // section 7): 11 HP, so the Sled is no longer the Raider's equal on
    // every number with Glide on top (it trades the Raider's Prowl for
    // Glide; the one HP is the price of the four-tile dash over Snow and
    // ice).
    cost: 4,
    maxHp: 11,
    attack2: 4,
    defense2: 2,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "SCOUTING",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "CHARGE", "ESCAPE"],
  }),
  MARKSMAN: role({
    role: "MARKSMAN",
    label: "Snow Hunter",
    tacticalRole: "RANGED",
    cost: 3,
    maxHp: 8,
    attack2: 4,
    defense2: 2,
    move: 1,
    range: 2,
    minimumRange: 1,
    sightRadius: 1,
    technology: "MARKSMANSHIP",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "COLD_BLOOD"],
  }),
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the Walrus (the Musk Ox
  // until `pulp_wars-s55m.4`), the Ice Folk defender at Drill (the Mammoth
  // held this role until 7r54 and is the `SWORDSMAN` role now). Frostbite
  // is the role mechanic `frostbite`; the one Freeze effect
  // (`pulp_wars-xv0t`, 7r133) took its line `FREEZE` and gave it no Cold
  // Wake (the Frost Giant alone carries that). The naval branch rebuilt
  // (`pulp_wars-tzk6`, 7r137, docs/product/ICE_FOLK_REDESIGN_2026-11.md
  // section 3.4): Rime's unit (Fortification's before), amphibious (the
  // role mechanic `swims`), with its stats and 4 Coins unchanged. The Ice
  // Folk sea beasts (`pulp_wars-lf1r`, 7r142; the user: "I would prefer that
  // the deep winter ... unlocked the defensive unit like with all the other
  // factions"): Fortification's (Deep Winter) again; it still swims.
  GUARD: role({
    role: "GUARD",
    label: "Walrus",
    tacticalRole: "DEFENDER",
    cost: 4,
    maxHp: 16,
    attack2: 3,
    // Ice Folk Freeze (`pulp_wars-w49.37`): Defense 2 (2.5 before).
    defense2: 4,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "FORTIFICATION",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE"],
  }),
  CAPTAIN: role({
    role: "CAPTAIN",
    label: "Ice Witch",
    tacticalRole: "SUPPORT",
    // Ice Folk Freeze (`pulp_wars-w49.37`): 6 Coins and 10 HP (5 and 12
    // before).
    cost: 6,
    maxHp: 10,
    attack2: 2,
    defense2: 2,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "ADMINISTRATION",
    mayUsePrimaryActionAfterMove: true,
    // The one Freeze effect (`pulp_wars-xv0t`, 7r133): Cold Snap freezes
    // every tile around her (water to ice, open neutral land to Snow, a
    // hostile unit Frozen); her Frost Bolt retired. The Witch and the Wyrm
    // (`pulp_wars-xt9c`, 7r140): Snow Balm, her other primary action, heals
    // the own units around her 3 and thaws them (one or the other a turn).
    abilities: ["ATTACK", "CAPTURE", "BLIZZARD", "COLD_SNAP", "SNOW_BALM"],
  }),
  // The Ice Folk roster rework (`pulp_wars-s55m.4`, 7r125): the Snow Golem
  // (the Boulder Yeti before; the same rules).
  // The Snow Golem and the Mammoth (`pulp_wars-3qtp`, 7r134,
  // docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.7): the Catapult's
  // reach and blow (range 2 to 3, Attack 3, Move 1, no attack after
  // moving), Defense 1, and the Snowball (every shot freezes the tile it
  // hits); Boulders and Planted are gone (Attack 2, 3 Planted, Defense
  // 1.5, Move 2, range 1 to 2, and an attack after moving before). It
  // keeps 9 Coins, one more than the Catapult, for its sturdier Defense,
  // the Snowball, Mountain-born, and Glide.
  CATAPULT: role({
    role: "CATAPULT",
    label: "Snow Golem",
    tacticalRole: "SIEGE",
    // Ice Folk Freeze (`pulp_wars-w49.37`): 9 Coins and 10 HP (8 and 12
    // before).
    cost: 9,
    maxHp: 10,
    attack2: 6,
    defense2: 2,
    move: 1,
    range: 3,
    minimumRange: 2,
    sightRadius: 1,
    technology: "SAWMILLING",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE", "SNOWBALL", "MOUNTAIN_BORN"],
  }),
  // The Ice Folk roster rework (`pulp_wars-s55m.4`, 7r125): the Frost Wyrm
  // replaced the Sabretooth (Prowl, Overrun, and Cold Blood). A flyer that
  // crosses Shallow and Deep Water without Navigation, and whose Frost
  // Breath Freezes every target its attack leaves alive, ships included:
  // the Ice Folk answer to a battleship. Its next blow from the next tile
  // Shatters what it froze.
  // The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140; the user: "the ice
  // wyrm is weak sauce ... it should be comparable to knight, vampire, t
  // rex"): 10 Coins, 16 HP and Attack 3.5 (9, 14 and 3 before), and its
  // breath reaches 2 tiles (range 1 to 2) and freezes the 3x3 square round
  // its target (the one Freeze rule). It gives way to the Knight on Coins
  // and Attack.
  KNIGHT: role({
    role: "KNIGHT",
    label: "Frost Wyrm",
    tacticalRole: "BREAKTHROUGH",
    cost: 10,
    maxHp: 16,
    attack2: 7,
    defense2: 2,
    move: 3,
    range: 2,
    minimumRange: 1,
    // Sight 2, as every flyer (the Saucer, the Mothership, the Gyrocopter).
    sightRadius: 2,
    technology: "CHIVALRY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "FLY", "FROST_BREATH"],
  }),
  JUGGERNAUT: role({
    role: "JUGGERNAUT",
    label: "Frost Giant",
    tacticalRole: "MYTHIC",
    cost: null,
    // Ice Folk Freeze (`pulp_wars-w49.37`): 36 HP (40 before).
    maxHp: 36,
    attack2: 8,
    defense2: 8,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    // The giants' signatures (section 6.6): Glacial Smash instead of Push.
    // The one Freeze effect (`pulp_wars-xv0t`, 7r133): its Cold Wake (it
    // freezes every tile around it after each Move) replaced its Cold Aura
    // and its shards; it is the one unit with a Cold Wake.
    abilities: [
      "ATTACK",
      "CAPTURE",
      "COLD_WAKE",
      "MOUNTAIN_BORN",
      "GLACIAL_SMASH",
    ],
  }),
  // The Ice Folk sea beasts (`pulp_wars-lf1r`, 7r142; the user: "ice folks
  // don't build ships but that doesn't mean they can't build something water
  // based. some sort of unit(s) that live on the frozen water and perform
  // the same function as ships"): the three ship roles with the Human
  // ships' numbers, trained at a Fishing Hole, swimming on ice as on water
  // and never boarded (`ICE_SWIMMER`: `unitSailsIceV7` and the mechanic
  // `seaBeast`). The
  // Narwhal Riders are the Patrol Boat without its Ram (the Ice Folk
  // Seamanship is Harpoons), the Iceberg the Battleship (a drifting ice
  // fortress crewed by Snow Hunters), the Orca the Submarine (Submerged and
  // Torpedo).
  PATROL_BOAT: role({
    ...ORIGINAL_ROLE_RULES_V7.PATROL_BOAT,
    label: "Narwhal Riders",
    abilities: ["ATTACK", "ICE_SWIMMER"],
  }),
  BATTLESHIP: role({
    ...ORIGINAL_ROLE_RULES_V7.BATTLESHIP,
    label: "Iceberg",
    abilities: ["ATTACK", "ICE_SWIMMER"],
  }),
  SUBMARINE: role({
    ...ORIGINAL_ROLE_RULES_V7.SUBMARINE,
    label: "Orca",
    abilities: [...ORIGINAL_ROLE_RULES_V7.SUBMARINE.abilities, "ICE_SWIMMER"],
  }),
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the Mammoth is the Ice
  // Folk heavy line unit (Metallurgy; it was the `GUARD` role at Drill).
  // Ice Folk Freeze (`pulp_wars-w49.37`): 7 Coins (6 before) and Stampede.
  // The Snow Golem and the Mammoth (`pulp_wars-3qtp`, 7r134,
  // docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.8): Attack 3 (2.5
  // before) and 8 Coins (7 before), the Triceratops price; its Sweep hits
  // each flank unit for the attack's ordinary damage.
  SWORDSMAN: role({
    role: "SWORDSMAN",
    label: "Mammoth",
    tacticalRole: "LINE",
    cost: 8,
    maxHp: 20,
    attack2: 6,
    defense2: 4,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "METALLURGY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "SWEEP", "TRAMPLE", "STAMPEDE"],
  }),
});

/**
 * The Ice Folk engine mechanics (section 11): no role builds Field Defense;
 * the Yeti, the Snow Golem, and the Frost Giant are Mountain-born; every
 * land role but the Frost Wyrm Glides; the Frost Wyrm flies (over Deep
 * Water without Navigation), never advances, and breathes frost; the
 * Mammoth Sweeps and Tramples; the Snow Golem never advances (its Boulders
 * and Planted went with `pulp_wars-3qtp`, 7r134: its Snowball is the role
 * ability `SNOWBALL`); the Yeti has Rockfall and the Snow Hunter Cold
 * Blood. Every role uses one slot. Boats are Human boats.
 */
export const ICE_FOLK_ROLE_MECHANICS_V7 = mechanics({
  FIGHTER: {
    buildsFieldDefense: false,
    mountainBorn: true,
    glides: true,
    rockfallAttack2: 3,
  },
  // Skating is plain movement (`pulp_wars-ecnj`, 7r135): the Sled's and the
  // Snow Hunter's Runners (a free straight glide on ice, 7r124) and the
  // Sled's glide through zones of control are gone; they Glide like the
  // rest.
  RAIDER: { glides: true },
  MARKSMAN: { glides: true, coldBloodBonus2: 1 },
  // The ninth unit (7r55): the Walrus (Frostbite). The naval branch rebuilt
  // (`pulp_wars-tzk6`, 7r137): it swims.
  GUARD: {
    buildsFieldDefense: false,
    glides: true,
    frostbite: true,
    swims: true,
  },
  CAPTAIN: { glides: true },
  CATAPULT: {
    advancesAfterKill: false,
    mountainBorn: true,
    glides: true,
  },
  // The Ice Folk roster rework (`pulp_wars-s55m.4`, 7r125): the Frost
  // Wyrm flies like the Gyrocopter (no advance after a kill), over Deep
  // Water without Navigation, and its attacks Freeze (Frost Breath). As a
  // flyer it never Glides on Snow or ice.
  KNIGHT: {
    movementMode: "FLY",
    advancesAfterKill: false,
    fliesOverDeepWater: true,
    frostBreath: true,
  },
  // The giants' signatures (section 6.6): Glacial Smash, and the Frost
  // Giant never advances.
  JUGGERNAUT: {
    mountainBorn: true,
    glides: true,
    advancesAfterKill: false,
    glacialSmashHp: GLACIAL_SMASH_HP_V7,
  },
  // The Ice Folk sea beasts (`pulp_wars-lf1r`, 7r142): living (or, the
  // Iceberg, a mountain of ice with no deck to seize): never boarded.
  PATROL_BOAT: { seaBeast: true },
  BATTLESHIP: { splash: true, seaBeast: true },
  SUBMARINE: { seaBeast: true },
  // The ninth unit (7r55): the Mammoth in the heavy slot keeps Glide, Sweep,
  // and Trample.
  SWORDSMAN: { glides: true, sweeps: true, tramplesFieldDefense: true },
});

export const ICE_FOLK_BASELINE_V1_TREE: FactionTechnologyTreeV7 = deepFreeze({
  id: "ICE_FOLK_BASELINE_V1",
  faction: "ICE_FOLK",
  startingTechIds: [],
  nodes: ICE_FOLK_BASELINE_V1_NODES,
  roleRules: ICE_FOLK_ROLE_RULES_V7,
  roleMechanics: ICE_FOLK_ROLE_MECHANICS_V7,
});

/**
 * The Dwarf technology graph (docs/product/RULESET_7_DWARVES.md section 4):
 * identical to ORIGINAL_BASELINE_V5 except that Administration grants
 * `ENGINEER_SUPPORT` (Repair) instead of Captain support, Marksmanship also
 * grants `ASSEMBLE`, Raiding grants `DIVE` instead of `CHARGE_BONUS`,
 * Chivalry grants no Overrun, Fortification (displayed as Dig In) grants
 * `DIG_IN` instead of `BUILD_FIELD_DEFENSE`, and Explosives (displayed as
 * Blasting Charges) keeps both of its unlocks and adds `BLASTING_CHARGES`.
 * Themed naval branches (`pulp_wars-5ti.20`): Seamanship (displayed as Sea
 * Tunnels) is the Ram and `SEA_TUNNELS` instead of Board. The Ledger
 * (`pulp_wars-v0uy`, 7r155): Commerce (displayed as Compound Interest) keeps
 * its unlocks and adds `COMPOUND_INTEREST`.
 */
export const DWARF_BASELINE_V1_NODES: readonly TechnologyNodeV7[] = deepFreeze(
  withSeamanshipUnlocksV7(
    SHARED_BASELINE_NODES_V7.map((original) =>
      node(
        original.id,
        original.branch,
        original.tier,
        original.prerequisites,
        [
          ...original.unlocks.flatMap((unlock): TechnologyUnlockV7[] =>
            unlock.kind === "CAPTAIN_SUPPORT"
              ? [{ kind: "ENGINEER_SUPPORT" }]
              : unlock.kind === "OVERRUN"
                ? []
                : unlock.kind === "CHARGE_BONUS"
                  ? [{ kind: "DIVE" }]
                  : unlock.kind === "COMMAND" &&
                      unlock.command === "BUILD_FIELD_DEFENSE"
                    ? [{ kind: "DIG_IN" }]
                    : [unlock],
          ),
          ...(original.id === "MARKSMANSHIP"
            ? [{ kind: "ASSEMBLE" } as const]
            : []),
          ...(original.id === "EXPLOSIVES"
            ? [{ kind: "BLASTING_CHARGES" } as const]
            : []),
          ...(original.id === "COMMERCE"
            ? [{ kind: "COMPOUND_INTEREST" } as const]
            : []),
        ],
      ),
    ),
    // Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md
    // section 7.1, `pulp_wars-5ti.20`): Sea Tunnels, the Ram and the Steam
    // Moles' tunnel under shallow water instead of Board.
    [{ kind: "SEA_TUNNELS" }],
  ),
);

/** The Dwarf roster (docs/product/RULESET_7_DWARVES.md section 3). */
export const DWARF_ROLE_RULES_V7: Readonly<
  Record<UnitRoleIdV7, EffectiveRoleRuleV7>
> = deepFreeze({
  FIGHTER: role({
    role: "FIGHTER",
    label: "Hammerer",
    tacticalRole: "LINE",
    cost: 2,
    maxHp: 12,
    attack2: 4,
    defense2: 4,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "RIDES_TUNNEL", "DIG_IN"],
  }),
  // The Gyrocopter has no `ATTACK`: its Attack is used only when it
  // retaliates (section 6.1); range 1 is its retaliation reach.
  RAIDER: role({
    role: "RAIDER",
    label: "Gyrocopter",
    tacticalRole: "SKIRMISHER",
    cost: 4,
    // `pulp_wars-o2g8` (`pulp-wars-poc-7r122`; the user, 2026-11-05: "the
    // gyrocopter is fun even though it's very weak"): 10 HP (8 before).
    maxHp: 10,
    attack2: 3,
    defense2: 2,
    move: 3,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "SCOUTING",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["CAPTURE", "FLY", "BOMB_RUN"],
  }),
  MARKSMAN: role({
    role: "MARKSMAN",
    label: "Clockwork Gunner",
    tacticalRole: "RANGED",
    cost: 3,
    maxHp: 10,
    attack2: 3,
    defense2: 2,
    move: 1,
    range: 2,
    minimumRange: 1,
    sightRadius: 1,
    technology: "MARKSMANSHIP",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "CLOCKWORK", "TWIN_SHOT"],
  }),
  GUARD: role({
    role: "GUARD",
    label: "Steam Mole",
    tacticalRole: "DEFENDER",
    cost: 5,
    maxHp: 16,
    attack2: 4,
    defense2: 5,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "FORTIFICATION",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "TUNNEL", "ERUPTION", "DIG_IN"],
  }),
  CAPTAIN: role({
    role: "CAPTAIN",
    label: "Engineer",
    tacticalRole: "SUPPORT",
    cost: 5,
    maxHp: 10,
    attack2: 2,
    defense2: 2,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "ADMINISTRATION",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "TEND_WOUNDED", "ASSEMBLE", "BARRICADE"],
  }),
  CATAPULT: role({
    role: "CATAPULT",
    label: "Steam Cannon",
    tacticalRole: "SIEGE",
    cost: 8,
    maxHp: 10,
    attack2: 7,
    defense2: 1,
    move: 1,
    range: 3,
    minimumRange: 2,
    sightRadius: 1,
    technology: "SAWMILLING",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE", "KNOCKBACK"],
  }),
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the Whirligig, a clockwork
  // crowd-fighter at Chivalry (the Steam Tank held this role until 7r54 and
  // is the `SWORDSMAN` role now). A construct and a machine; it never
  // advances. Dwarf crowd control (`pulp_wars-w49.33`): its Whirl (the role
  // mechanic `whirl`) replaced Three Hammers. It captures like every land
  // role since `pulp_wars-ke95`. Since `pulp_wars-befg` the Whirl is its
  // ordinary `ATTACK` (every unit next to it, friend and foe, unanswered;
  // no separate `WHIRL` command), with 18 HP and Defense 2 (12 and 1.5).
  KNIGHT: role({
    role: "KNIGHT",
    label: "Whirligig",
    tacticalRole: "BREAKTHROUGH",
    cost: 9,
    maxHp: 18,
    attack2: 6,
    defense2: 4,
    move: 3,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "CHIVALRY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "CLOCKWORK"],
  }),
  JUGGERNAUT: role({
    role: "JUGGERNAUT",
    label: "Brass Titan",
    tacticalRole: "MYTHIC",
    cost: null,
    maxHp: 36,
    attack2: 8,
    defense2: 6,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    // The giants' signatures (section 6.7): Siege Hammer instead of Push.
    abilities: ["ATTACK", "CAPTURE", "CLOCKWORK", "SIEGE_HAMMER"],
  }),
  // Themed naval branches, Ironclads (docs/product/RULESET_7_NAVAL_FACTIONS.md
  // section 7.2, `pulp_wars-5ti.20`): Armoured hulls (the role mechanic
  // `armourReduction` 1) at a higher price: the Steam Launch 6 Coins, the
  // Ironclad 18, the Diving Bell 10 (2 less at a Shipyard); every other
  // number is the Human ship's.
  PATROL_BOAT: role({
    ...ORIGINAL_ROLE_RULES_V7.PATROL_BOAT,
    label: "Steam Launch",
    cost: 6,
    abilities: [...ORIGINAL_ROLE_RULES_V7.PATROL_BOAT.abilities, "ARMOURED"],
  }),
  BATTLESHIP: role({
    ...ORIGINAL_ROLE_RULES_V7.BATTLESHIP,
    label: "Ironclad",
    cost: 18,
    abilities: [...ORIGINAL_ROLE_RULES_V7.BATTLESHIP.abilities, "ARMOURED"],
  }),
  SUBMARINE: role({
    ...ORIGINAL_ROLE_RULES_V7.SUBMARINE,
    label: "Diving Bell",
    cost: 10,
    abilities: [...ORIGINAL_ROLE_RULES_V7.SUBMARINE.abilities, "ARMOURED"],
  }),
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the Steam Tank is the
  // Dwarf heavy line unit (Metallurgy; it was the `KNIGHT` role at
  // Chivalry). Its numbers and rules are unchanged (it captures like every
  // land role since `pulp_wars-ke95`).
  SWORDSMAN: role({
    role: "SWORDSMAN",
    label: "Steam Tank",
    tacticalRole: "LINE",
    cost: 9,
    maxHp: 16,
    attack2: 6,
    defense2: 4,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "METALLURGY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "PLATED"],
  }),
});

/** The Dwarf revision (section 10.2): the Steam Tank's Plated cap. */
export const PLATED_CAP_V7 = 4;
/** The Dwarf revision (section 9.1): Repair on a machine. */
export const REPAIR_MACHINE_V7 = 4;
/** The Dwarf revision (section 7.3): the shots of an unmoved Gunner. */
export const GUNNER_UNMOVED_SHOTS_V7 = 2;
/** The Dwarf revision (section 5.1): the Tunnel range in steps. */
export const TUNNEL_RANGE_V7 = 3;
/**
 * The nearest tile a Tunnel may surface on (`pulp_wars-ev6q`, 7r129): an
 * adjacent tile is only ever a Move (or an Attack), so a Tunnel goes 2 or 3
 * tiles (Chebyshev) and never to the tile next door.
 */
export const TUNNEL_MIN_RANGE_V7 = 2;

/**
 * The Dwarf engine mechanics (section 14): no role builds Field Defense; the
 * Hammerer and the Mole dig in, the Hammerer rides the tunnel and the Mole
 * digs it; the Gyrocopter flies and bombs; the Gunner and the Titan are
 * constructs (Unflinching), the Gunner shoots twice when unmoved; the
 * Cannon knocks back; the Tank is Plated; every Dwarf land role but the
 * Hammerer and the Engineer is a machine for Repair, and the Engineer
 * repairs machines by 4. The flyer, the Gunner, and the Cannon never
 * advance. Every role uses one slot. The three ships are Armoured
 * (themed naval branches, `pulp_wars-5ti.20`: `armourReduction` 1).
 */
export const DWARF_ROLE_MECHANICS_V7 = mechanics({
  FIGHTER: { buildsFieldDefense: false, digsIn: true, ridesTunnel: true },
  RAIDER: {
    movementMode: "FLY",
    advancesAfterKill: false,
    bombs: true,
    repairsAsMachine: true,
  },
  MARKSMAN: {
    construct: true,
    unflinchingAttack: true,
    advancesAfterKill: false,
    unmovedShots: GUNNER_UNMOVED_SHOTS_V7,
    repairsAsMachine: true,
  },
  GUARD: {
    buildsFieldDefense: false,
    digsIn: true,
    tunnelRange: TUNNEL_RANGE_V7,
    // `pulp_wars-ev6q` (7r129): the Mole walks one tile, Roads or not.
    ignoresRoads: true,
    repairsAsMachine: true,
  },
  CAPTAIN: { repairMachineHeal: REPAIR_MACHINE_V7 },
  CATAPULT: {
    advancesAfterKill: false,
    knockback: true,
    repairsAsMachine: true,
  },
  // The ninth unit (7r55): the Whirligig (a construct that never
  // advances); Dwarf crowd control (`pulp_wars-w49.33`): its Whirl.
  KNIGHT: {
    construct: true,
    unflinchingAttack: true,
    repairsAsMachine: true,
    advancesAfterKill: false,
    whirl: true,
  },
  JUGGERNAUT: {
    construct: true,
    unflinchingAttack: true,
    repairsAsMachine: true,
    // The giants' signatures (section 6.7): Siege Hammer.
    siegeHammer: true,
  },
  // Themed naval branches (section 7.3 W1, `pulp_wars-5ti.20`): Ironclad
  // hulls, every hit of 2 or more does 1 less (`armouredDamageV7`).
  PATROL_BOAT: { armourReduction: 1 },
  BATTLESHIP: { splash: true, armourReduction: 1 },
  SUBMARINE: { armourReduction: 1 },
  // The ninth unit (7r55): the Steam Tank in the heavy slot keeps Plated.
  SWORDSMAN: { plated: PLATED_CAP_V7, repairsAsMachine: true },
});

export const DWARF_BASELINE_V1_TREE: FactionTechnologyTreeV7 = deepFreeze({
  id: "DWARF_BASELINE_V1",
  faction: "DWARF",
  startingTechIds: [],
  nodes: DWARF_BASELINE_V1_NODES,
  roleRules: DWARF_ROLE_RULES_V7,
  roleMechanics: DWARF_ROLE_MECHANICS_V7,
});

/**
 * The Candy technology graph (docs/product/RULESET_7_CANDY.md section 4):
 * identical to ORIGINAL_BASELINE_V5 except that Administration grants
 * `CONFECTIONER_SUPPORT` (Re-bake and Top-Up; Frosting before the Candy
 * redesign) instead of Captain support,
 * Chivalry grants no Overrun, Fortification (displayed as Home Sweet Home)
 * grants `HOME_SWEET_HOME` instead of `BUILD_FIELD_DEFENSE`, and Explosives
 * (displayed as Peppermint Surprise) keeps both of its unlocks and adds
 * `PEPPERMINT_SURPRISE`. Raiding keeps `CHARGE_BONUS`. Themed naval
 * branches (`pulp_wars-5ti.21`): Seamanship (displayed as Sugar Sails) is
 * the Ram and `SUGAR_SAILS` instead of Board.
 */
export const CANDY_BASELINE_V1_NODES: readonly TechnologyNodeV7[] = deepFreeze(
  withSeamanshipUnlocksV7(
    SHARED_BASELINE_NODES_V7.map((original) =>
      node(
        original.id,
        original.branch,
        original.tier,
        original.prerequisites,
        [
          ...original.unlocks.flatMap((unlock): TechnologyUnlockV7[] =>
            unlock.kind === "CAPTAIN_SUPPORT"
              ? [{ kind: "CONFECTIONER_SUPPORT" }]
              : unlock.kind === "OVERRUN"
                ? []
                : unlock.kind === "COMMAND" &&
                    unlock.command === "BUILD_FIELD_DEFENSE"
                  ? [{ kind: "HOME_SWEET_HOME" }]
                  : [unlock],
          ),
          ...(original.id === "EXPLOSIVES"
            ? [{ kind: "PEPPERMINT_SURPRISE" } as const]
            : []),
        ],
      ),
    ),
    // Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md
    // section 8.1, `pulp_wars-5ti.21`): Sugar Sails, the Ram and the ships'
    // Sugar Rush afloat instead of Board.
    [{ kind: "SUGAR_SAILS" }],
  ),
);

/** The Candy roster (docs/product/RULESET_7_CANDY.md section 3). */
export const CANDY_ROLE_RULES_V7: Readonly<
  Record<UnitRoleIdV7, EffectiveRoleRuleV7>
> = deepFreeze({
  FIGHTER: role({
    role: "FIGHTER",
    // `pulp_wars-w49.3` (7r46): the display name; it was "Gumdrop". The
    // role ID, asset ids, and the AI constants that say `GUMDROP` are kept.
    label: "Toffee Trooper",
    tacticalRole: "LINE",
    cost: 2,
    maxHp: 10,
    attack2: 4,
    defense2: 4,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    // The Candy redesign (section 7.1): Sticky Toffee.
    abilities: ["ATTACK", "CAPTURE", "SUGAR_RUSH", "STICKY"],
  }),
  // The Candy redesign (section 7.2): Glaze Trail; no Escape, Rushed or not.
  RAIDER: role({
    role: "RAIDER",
    label: "Donut Racer",
    tacticalRole: "SKIRMISHER",
    cost: 3,
    maxHp: 10,
    attack2: 4,
    defense2: 2,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "SCOUTING",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "CHARGE", "SUGAR_RUSH", "GLAZE_TRAIL"],
  }),
  MARKSMAN: role({
    role: "MARKSMAN",
    label: "Gumball Gunner",
    tacticalRole: "RANGED",
    cost: 3,
    maxHp: 8,
    attack2: 4,
    defense2: 2,
    move: 1,
    range: 2,
    minimumRange: 1,
    sightRadius: 1,
    technology: "MARKSMANSHIP",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "SUGAR_RUSH", "SUGAR_TOSS", "RICOCHET"],
  }),
  GUARD: role({
    role: "GUARD",
    label: "Marshmallow",
    tacticalRole: "DEFENDER",
    cost: 4,
    maxHp: 18,
    attack2: 3,
    defense2: 5,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "FORTIFICATION",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE", "SUGAR_RUSH", "BOUNCE"],
  }),
  // The Confectioner has no Rally. The Candy redesign (section 7.5): Top-Up
  // replaces Frosting (`TEND_WOUNDED`).
  CAPTAIN: role({
    role: "CAPTAIN",
    label: "Confectioner",
    tacticalRole: "SUPPORT",
    cost: 5,
    maxHp: 10,
    attack2: 2,
    defense2: 2,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "ADMINISTRATION",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "REBAKE", "TOP_UP", "SUGAR_RUSH"],
  }),
  CATAPULT: role({
    role: "CATAPULT",
    label: "Pie Launcher",
    tacticalRole: "SIEGE",
    cost: 8,
    maxHp: 10,
    attack2: 6,
    defense2: 1,
    move: 1,
    range: 3,
    minimumRange: 2,
    sightRadius: 1,
    technology: "SAWMILLING",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE", "SUGAR_RUSH", "SPLAT"],
  }),
  // The Candy redesign (section 7.7): Bunny Hop and Thump; no Overrun.
  KNIGHT: role({
    role: "KNIGHT",
    // Displayed as the Gummy Bear before identity 7r46 (`pulp_wars-w49.3`).
    label: "Chocolate Bunny",
    tacticalRole: "BREAKTHROUGH",
    cost: 9,
    // Tier-3 review B (`pulp_wars-u8so`): 16 HP and Attack 3.5 (14 and 3
    // before). It now kills a full-HP Marksman, every ranged or support
    // unit, and a 10-HP line unit in one blow, a Fighter or a Knight with a
    // Rush, and lives through the night behind the line it hopped.
    maxHp: 16,
    attack2: 7,
    defense2: 3,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "CHIVALRY",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "SUGAR_RUSH", "HOP", "THUMP"],
  }),
  JUGGERNAUT: role({
    role: "JUGGERNAUT",
    // Displayed as the Rock Candy Golem before identity 7r46.
    label: "Gingerbread Giant",
    tacticalRole: "MYTHIC",
    cost: null,
    maxHp: 40,
    attack2: 8,
    defense2: 7,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    // The giants' signatures (section 6.8): Break Off instead of Push.
    abilities: ["ATTACK", "CAPTURE", "SUGAR_RUSH", "BOUNCE", "BREAK_OFF"],
  }),
  // Themed naval branches, Sugar Sails (docs/product/RULESET_7_NAVAL_FACTIONS.md
  // section 8.2, `pulp_wars-5ti.21`): the three ships Sugar Rush afloat
  // with Sugar Sails (`SUGAR_RUSH`, gated by the capability `sugarSails`),
  // and the Pie Galleon Splats its target (`SPLAT`) for 17 Coins (15 at a
  // Shipyard); every other number is the Human ship's.
  PATROL_BOAT: role({
    ...ORIGINAL_ROLE_RULES_V7.PATROL_BOAT,
    label: "Gumdrop Tug",
    abilities: [...ORIGINAL_ROLE_RULES_V7.PATROL_BOAT.abilities, "SUGAR_RUSH"],
  }),
  BATTLESHIP: role({
    ...ORIGINAL_ROLE_RULES_V7.BATTLESHIP,
    label: "Pie Galleon",
    cost: 17,
    abilities: [
      ...ORIGINAL_ROLE_RULES_V7.BATTLESHIP.abilities,
      "SPLAT",
      "SUGAR_RUSH",
    ],
  }),
  SUBMARINE: role({
    ...ORIGINAL_ROLE_RULES_V7.SUBMARINE,
    label: "Choco Sub",
    abilities: [...ORIGINAL_ROLE_RULES_V7.SUBMARINE.abilities, "SUGAR_RUSH"],
  }),
  // The ninth unit (`pulp_wars-w49.17`, 7r55): the Jawbreaker, the Candy
  // heavy line unit (Metallurgy). Rock Hard is the role mechanic
  // `immovable`.
  SWORDSMAN: role({
    role: "SWORDSMAN",
    label: "Jawbreaker",
    tacticalRole: "LINE",
    cost: 6,
    maxHp: 16,
    attack2: 6,
    defense2: 5,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "METALLURGY",
    mayUsePrimaryActionAfterMove: true,
    // The Candy redesign (section 7.8): Toothache.
    abilities: ["ATTACK", "CAPTURE", "SUGAR_RUSH", "TOOTHACHE"],
  }),
});

/** The Candy revision (section 5.2): a Rushed unit's extra Move. */
export const SUGAR_RUSH_MOVE_BONUS_V7 = 1;
/** The Candy revision (section 5.2): the Rush `attack2` of a first attack. */
export const SUGAR_RUSH_ATTACK2_V7 = 2;
/** The Candy revision (section 5.3): Home Sweet Home reach from a center. */
export const HOME_SWEET_HOME_RADIUS_V7 = 1;
/** The Candy revision (section 6.1): `turnsLeft` of fresh Crumbs. */
export const CRUMBS_TURNS_V7 = 3;
/** The Candy revision (section 6.3): the Peppermint Surprise damage. */
export const PEPPERMINT_DAMAGE_V7 = 3;
/** The Candy revision (section 9): what a Sugar Toss heals. */
export const SUGAR_TOSS_HEAL_V7 = 2;
/** The Candy revision (section 9): the Sugar Toss reach (Chebyshev). */
export const SUGAR_TOSS_RANGE_V7 = 2;
/**
 * The Candy redesign (docs/product/RULESET_7_CANDY_REDESIGN.md section 6.2):
 * Toothache, the `attack2` (half-units) taken off the next `ATTACK` of a unit
 * with Toothache, after every other modifier and never below 1 (0.5 Attack).
 */
export const TOOTHACHE_ATTACK2_V7 = 2;
/**
 * The Candy redesign (section 7.7): Thump, the fixed damage a Chocolate
 * Bunny's attack deals each other enemy around it. 8 since `pulp_wars-0c5f`
 * (7r149; the user, 2026-12-05: "the chocolate bunny area attack is puny
 * ... make it meaningful strong attack"): about a Knight-class blow (the
 * Bunny's own hit on a fresh Toffee Trooper is 10), so it kills every 8-HP
 * unit around it and leaves a fresh 10-HP one at 2. It was 2.
 */
export const THUMP_DAMAGE_V7 = 8;
/** The Candy redesign (section 7.3): a Ricochet deals `floor(d / 2)`. */
export const RICOCHET_DIVISOR_V7 = 2;
/** The Candy redesign (section 8.1): the Re-bake reach (Chebyshev). */
export const REBAKE_REACH_V7 = 2;
/**
 * The Candy redesign (section 8.1): how many units a Re-bake may put the
 * Confectioner's home city over its capacity (the reward-unit rule).
 */
export const REBAKE_OVER_CAPACITY_V7 = 1;
/**
 * The Candy redesign (section 8.2): what a Top-Up heals. 4 since
 * `pulp_wars-0c5f` (7r149; the user, 2026-12-05: "the candy kingdom baker
 * guy's healing power is puny. it should be the same as all the analogous
 * healers = +4"), the Dinosaur Shaman's `SHAMAN_TEND_HEAL_V7`. It was 2.
 */
export const TOP_UP_HEAL_V7 = 4;
/** The Candy redesign (section 6.2): the steps a Stuck unit's Move may have. */
export const STUCK_MAX_STEPS_V7 = 1;
/**
 * The Candy redesign (section 7.2): the cost in half-points of a step onto a
 * Glazed tile for a land-form unit of the active seat (a Road step's).
 */
export const GLAZE_STEP_COST_V7 = 1;

/**
 * The Candy engine mechanics (section 13): no role builds Field Defense;
 * the seven trainable land roles leave Crumbs; the Pie Launcher never
 * advances. The Candy redesign (`pulp_wars-jdb.12`): the Toffee Trooper is
 * Sticky, the Donut Racer lays a Glaze Trail, the Gumball Gunner
 * ricochets, the Chocolate Bunny hops and thumps, and the Jawbreaker gives
 * Toothache. Every role uses one slot. The ships have the Human ships'
 * mechanics (themed naval branches, `pulp_wars-5ti.21`: their Sugar Rush
 * and the Galleon's Splat are role abilities).
 */
export const CANDY_ROLE_MECHANICS_V7 = mechanics({
  FIGHTER: { buildsFieldDefense: false, leavesCrumbs: true, sticky: true },
  RAIDER: { leavesCrumbs: true, glazeTrail: true },
  MARKSMAN: { leavesCrumbs: true, ricochet: true },
  GUARD: { buildsFieldDefense: false, leavesCrumbs: true },
  CAPTAIN: { leavesCrumbs: true },
  CATAPULT: { advancesAfterKill: false, leavesCrumbs: true },
  KNIGHT: { leavesCrumbs: true, hop: true, thumpDamage: THUMP_DAMAGE_V7 },
  BATTLESHIP: { splash: true },
  // The ninth unit (7r55): the Jawbreaker is Rock Hard and leaves Crumbs;
  // the Candy redesign gives it Toothache.
  SWORDSMAN: { leavesCrumbs: true, immovable: true, toothache: true },
  // The giants' signatures (section 6.8): Break Off.
  JUGGERNAUT: { breakOffHp: BREAK_OFF_HP_V7 },
});

export const CANDY_BASELINE_V1_TREE: FactionTechnologyTreeV7 = deepFreeze({
  id: "CANDY_BASELINE_V1",
  faction: "CANDY",
  startingTechIds: [],
  nodes: CANDY_BASELINE_V1_NODES,
  roleRules: CANDY_ROLE_RULES_V7,
  roleMechanics: CANDY_ROLE_MECHANICS_V7,
});

/**
 * The Candy revision (section 6.4): the Coins a Re-bake of `role` costs:
 * half the role's printed cost, rounded up (Arms Industry never applies).
 * Null for a role that leaves no Crumbs.
 */
export function rebakePriceV7(role: UnitRoleIdV7): number | null {
  const cost = CANDY_ROLE_RULES_V7[role].cost;
  return cost === null || !CANDY_ROLE_MECHANICS_V7[role].leavesCrumbs
    ? null
    : Math.ceil(cost / 2);
}

/**
 * The Candy revision (section 6.4): the HP of a re-baked `role`: half the
 * role's maximum HP, rounded up.
 */
export function rebakeHpV7(role: UnitRoleIdV7): number {
  return Math.ceil(CANDY_ROLE_RULES_V7[role].maxHp / 2);
}

/**
 * The Cult redesign (docs/product/RULESET_7_CULT_REDESIGN.md section 4.2,
 * `pulp_wars-mch9.31`): the Cult's **vacant** roles. The registry needs
 * every role in every faction's table, so the retired Caller's `KNIGHT` and
 * Chosen's `SWORDSMAN` stay registered, but nothing trains, rewards, hires,
 * places, or shows a unit of them (see {@link factionFieldsRoleV7}).
 */
export const CULT_VACANT_ROLES_V7: readonly UnitRoleIdV7[] = deepFreeze([
  "KNIGHT",
  "SWORDSMAN",
]);

/**
 * The Cult technology graph (docs/product/RULESET_7_CULTISTS.md section 11;
 * registered by `pulp_wars-mch9.3`): identical to ORIGINAL_BASELINE_V5
 * except that Administration grants no Captain support (the Summoner has no
 * Rally and no Tend Wounded), Chivalry grants no Overrun, and Fortification
 * (displayed as Warding Circles) grants no `BUILD_FIELD_DEFENSE`. Raiding
 * keeps `CHARGE_BONUS` (the Familiar's Charge) and Explosives (displayed as
 * The Stars Are Right) keeps Blast Mountain and Breach.
 *
 * The registration (`pulp_wars-mch9.3`) carried the roster, its numbers,
 * and the names; each of the Cult's own unlocks arrived with the bead that
 * implemented its rule, so that no surface names an ability that does
 * nothing. Administration grants `SUMMONER_SUPPORT` (the Summoner's
 * Sacrifice and Seize) and Farming (displayed as Harvest Rites) grants
 * `OFFERING` (`pulp_wars-mch9.4`); Explosives (The Stars Are Right) grants
 * `GREAT_SUMMONING` (`pulp_wars-mch9.7`); Scouting (Familiars) grants
 * `SWITCHEROO` (`pulp_wars-mch9.8`).
 *
 * The Cult redesign (docs/product/RULESET_7_CULT_REDESIGN.md sections 4.2
 * and 5, `pulp_wars-mch9.31`): Chivalry (shown as Tentacles) and
 * Metallurgy (shown as Gibbering Masses) unlock no unit, because the
 * `KNIGHT` and `SWORDSMAN` slots are vacant (the Caller and the Chosen
 * retired); Chivalry grants `TENTACLES` (the Summoner's Tentacle) instead,
 * and (`pulp_wars-mch9.37`) Metallurgy `SUMMON_MASS` (a Summoner's Summon
 * a Gibbering Mass).
 */
export const CULT_BASELINE_V1_NODES: readonly TechnologyNodeV7[] = deepFreeze(
  withSeamanshipUnlocksV7(
    SHARED_BASELINE_NODES_V7.map((original) =>
      node(
        original.id,
        original.branch,
        original.tier,
        original.prerequisites,
        [
          ...original.unlocks.flatMap((unlock): TechnologyUnlockV7[] =>
            // `pulp_wars-mch9.4`: the Summoner's Sacrifice and Seize take the
            // place of the Captain's support at Administration.
            unlock.kind === "CAPTAIN_SUPPORT"
              ? [{ kind: "SUMMONER_SUPPORT" }]
              : unlock.kind === "OVERRUN" ||
                  (unlock.kind === "COMMAND" &&
                    unlock.command === "BUILD_FIELD_DEFENSE") ||
                  (unlock.kind === "UNIT_ROLE" &&
                    CULT_VACANT_ROLES_V7.includes(unlock.role))
                ? []
                : [unlock],
          ),
          // `pulp_wars-mch9.31` (redesign section 8.4): Tentacles, the
          // Summoner's Tentacle.
          ...(original.id === "CHIVALRY"
            ? [{ kind: "TENTACLES" } as const]
            : []),
          // `pulp_wars-mch9.37` (redesign section 7.4): Gibbering Masses, the
          // Summoner's Summon a Gibbering Mass.
          ...(original.id === "METALLURGY"
            ? [{ kind: "SUMMON_MASS" } as const]
            : []),
          // `pulp_wars-mch9.4` (section 5.3): Harvest Rites, the Offering.
          ...(original.id === "FARMING" ? [{ kind: "OFFERING" } as const] : []),
          // `pulp_wars-mch9.7` (section 7.3): The Stars Are Right, the Great
          // Summoning.
          ...(original.id === "EXPLOSIVES"
            ? [{ kind: "GREAT_SUMMONING" } as const]
            : []),
          // `pulp_wars-mch9.8` (section 9.2): Familiars, the Switcheroo.
          ...(original.id === "SCOUTING"
            ? [{ kind: "SWITCHEROO" } as const]
            : []),
        ],
      ),
    ),
    // Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md
    // section 9.1, `pulp_wars-5ti.22`): Offerings to the Deep, the Ram and
    // Favour for what the ships sink instead of Board.
    [{ kind: "DEEP_OFFERINGS" }],
  ),
);

/**
 * The Cult roster (docs/product/RULESET_7_CULTISTS.md section 4.1, as
 * revised by the redesign below). The trained units fill the Human roles'
 * slots; their abilities (Pamphlets, Behold!, Switcheroo, Ribbit,
 * Sacrifice, Seize, Summon, Star-fall, Join the chant, the Tentacle,
 * Anchor) came with the Cult engine beads (`pulp_wars-mch9.4` to `.8`) and
 * the redesign.
 *
 * The Cult redesign (docs/product/RULESET_7_CULT_REDESIGN.md section 4.1,
 * `pulp_wars-mch9.31`, `pulp-wars-poc-7r85`): summons are the army and the
 * robed cultists the casters. The Initiate, Hexer, Summoner, and Stargazer
 * have 7 HP; the Initiate and the Hexer Attack 1.5 and the Initiate Defense
 * 1; the Hexer costs 3 and the Stargazer 7. The Idol Bearer keeps its body.
 * One tile, one meaning (`pulp_wars-n5fa`, 7r130): the Summoner has no
 * attack (Seize is its attack), and the Hexer Attack 1 with a shot that
 * frogs (no Ribbit command).
 * The Caller (`KNIGHT`) and the Chosen (`SWORDSMAN`) retired: their slots
 * are vacant ({@link CULT_VACANT_ROLES_V7}), with Pick Me! and Martyr gone
 * and the Tentacle moved to the Summoner.
 */
export const CULT_ROLE_RULES_V7: Readonly<
  Record<UnitRoleIdV7, EffectiveRoleRuleV7>
> = deepFreeze({
  // The Initiate: a Fighter's price for a caster's body (the redesign: 7 HP,
  // Attack 1.5, Defense 1; 10, 2, and 1.5 before).
  FIGHTER: role({
    role: "FIGHTER",
    label: "Initiate",
    tacticalRole: "LINE",
    cost: 2,
    maxHp: 7,
    attack2: 3,
    defense2: 2,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    // `pulp_wars-mch9.8` (section 8.7): Pamphlets, a neutral village is
    // captured in the turn the Initiate walks onto it.
    abilities: ["ATTACK", "CAPTURE", "CHANNEL", "PAMPHLETS", "JOIN_CHANT"],
  }),
  // The Familiar: Sight 2 and the Charge with Raiding; no Escape, and
  // hostile zones of control stop it (the Human Raider's freedom is a role
  // mechanic the Cult does not copy). `pulp_wars-mch9.8` (section 9.2):
  // Switcheroo, with Scouting.
  RAIDER: role({
    role: "RAIDER",
    label: "Familiar",
    tacticalRole: "SKIRMISHER",
    cost: 3,
    maxHp: 8,
    attack2: 4,
    defense2: 2,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 2,
    technology: "SCOUTING",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "CHARGE", "SWITCHEROO"],
  }),
  // The Hexer: a short shot on a caster's body. It never advances.
  // `pulp_wars-mch9.8` (section 9.1): Ribbit, every second turn. The
  // redesign: 3 Coins, 7 HP, Attack 1.5 (4, 9, and 2 before).
  // `pulp_wars-n5fa` (7r130): Ribbit is no command any more. The Hexer's
  // attack frogs a target it leaves alive (the `RIBBIT` ability is that
  // trait now, `attackRibbitV7`), and its Attack is 1 (1.5 before) to pay
  // for a hex on every shot.
  MARKSMAN: role({
    role: "MARKSMAN",
    label: "Hexer",
    tacticalRole: "RANGED",
    cost: 3,
    maxHp: 7,
    attack2: 2,
    defense2: 2,
    move: 1,
    range: 2,
    minimumRange: 1,
    sightRadius: 1,
    technology: "MARKSMANSHIP",
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "CHANNEL", "RIBBIT", "JOIN_CHANT"],
  }),
  // The Idol Bearer: it cannot attack after moving (the Guard's rule), has
  // no Field Defense, and defends alike at every distance. Channel may
  // follow its Move (`pulp_wars-mch9.5`). Behold! is the warden's lasting
  // aura, with no command (`pulp_wars-mch9.33`, src/engine/v7/cult-warden.ts).
  GUARD: role({
    role: "GUARD",
    label: "Idol Bearer",
    tacticalRole: "DEFENDER",
    cost: 3,
    maxHp: 16,
    attack2: 3,
    defense2: 5,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: "FORTIFICATION",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["ATTACK", "CAPTURE", "CHANNEL", "BEHOLD", "JOIN_CHANT"],
  }),
  // The Summoner: a Captain's body with no Rally and no Tend Wounded. It
  // Sacrifices an own unit and Seizes a broken enemy (`pulp_wars-mch9.4`),
  // and Summons and Channels (`pulp_wars-mch9.5`; an Imp or a Horror, and a
  // Gibbering Mass with Gibbering Masses, since the redesign). The redesign
  // (`pulp_wars-mch9.31`): 7 HP (10 before), and the Tentacle with
  // Tentacles (the capability `tentacles`; the retired Caller's before).
  // `pulp_wars-n5fa` (7r130): the Summoner has no attack (Attack 0, no
  // `ATTACK`, Range 0, as the Stargazer and the Martian Brain) and never
  // strikes back; Seize is its attack (it was Attack 1 at range 1).
  CAPTAIN: role({
    role: "CAPTAIN",
    label: "Summoner",
    tacticalRole: "SUPPORT",
    cost: 5,
    maxHp: 7,
    attack2: 0,
    defense2: 2,
    move: 1,
    range: 0,
    minimumRange: 0,
    sightRadius: 1,
    technology: "ADMINISTRATION",
    mayUsePrimaryActionAfterMove: true,
    abilities: [
      "CAPTURE",
      "SACRIFICE",
      "SEIZE",
      "SUMMON",
      "CHANNEL",
      "TENTACLE",
      "JOIN_CHANT",
    ],
  }),
  // The Stargazer has no attack of its own: no `ATTACK`, Attack 0, and no
  // reach, so it never strikes back either (the neutral Bigfoot's shape).
  // Star-fall is its ritual (`pulp_wars-mch9.7`, section 7.4): the
  // `STARFALL` ability, which it leads only when it has not moved. The
  // redesign: 7 Coins, 7 HP (8 and 10 before).
  CATAPULT: role({
    role: "CATAPULT",
    label: "Stargazer",
    tacticalRole: "SIEGE",
    cost: 7,
    maxHp: 7,
    attack2: 0,
    defense2: 1,
    move: 1,
    range: 0,
    minimumRange: 1,
    sightRadius: 1,
    technology: "SAWMILLING",
    mayUsePrimaryActionAfterMove: false,
    abilities: ["CAPTURE", "CHANNEL", "STARFALL", "JOIN_CHANT"],
  }),
  // Vacant (the Cult redesign, `pulp_wars-mch9.31`): the Caller retired and
  // its Tentacle is the Summoner's. No cost, no technology, no ability (the
  // reward giant's shape), and the tactical role the registry needs.
  KNIGHT: vacantCultRoleV7("KNIGHT", "BREAKTHROUGH"),
  // The Thing in the Cellar: the reward giant, Defense 3.5 (as the
  // Gingerbread Giant) because its signature, Anchor, is a support one
  // (`pulp_wars-mch9.5`). No Push.
  JUGGERNAUT: role({
    role: "JUGGERNAUT",
    label: "Thing in the Cellar",
    tacticalRole: "MYTHIC",
    cost: null,
    maxHp: 40,
    attack2: 8,
    defense2: 7,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "ANCHOR"],
  }),
  // Themed naval branches, the Deep Ones
  // (docs/product/RULESET_7_NAVAL_FACTIONS.md section 9.2,
  // `pulp_wars-5ti.22`): the Black Gondola and the Galleon of the Eye have
  // the Human ships' numbers, and the Kraken is a trained sea beast for 10
  // Coins (8 at a Shipyard), one more than a Submarine: Submerged and
  // Torpedo, never boarded (`seaBeast`), and it Drags units afloat beside
  // it (`DRAG` with the role mechanic `dragsAfloat`). With Offerings to the
  // Deep the three pay Favour for what they sink (`DEEP_OFFERING`). None of
  // them is robed or a daemon.
  PATROL_BOAT: role({
    ...ORIGINAL_ROLE_RULES_V7.PATROL_BOAT,
    label: "Black Gondola",
    abilities: [
      ...ORIGINAL_ROLE_RULES_V7.PATROL_BOAT.abilities,
      "DEEP_OFFERING",
    ],
  }),
  BATTLESHIP: role({
    ...ORIGINAL_ROLE_RULES_V7.BATTLESHIP,
    label: "Galleon of the Eye",
    abilities: [
      ...ORIGINAL_ROLE_RULES_V7.BATTLESHIP.abilities,
      "DEEP_OFFERING",
    ],
  }),
  SUBMARINE: role({
    ...ORIGINAL_ROLE_RULES_V7.SUBMARINE,
    label: "Kraken",
    cost: 10,
    abilities: [
      ...ORIGINAL_ROLE_RULES_V7.SUBMARINE.abilities,
      "DRAG",
      "SEA_BEAST",
      "DEEP_OFFERING",
    ],
  }),
  // Vacant (the Cult redesign, `pulp_wars-mch9.31`): the Chosen retired,
  // and with it Martyr and Pick Me! (the Idol Bearer's warden aura,
  // Behold!, took Pick Me!'s place: `pulp_wars-mch9.33`).
  SWORDSMAN: vacantCultRoleV7("SWORDSMAN", "LINE"),
});

/**
 * The Cult redesign (section 4.2): the registration of a vacant Cult role.
 * Nothing fields a unit of it, so its numbers are never read; they are the
 * smallest a role rule holds.
 */
function vacantCultRoleV7(
  roleId: UnitRoleIdV7,
  tacticalRole: EffectiveRoleRuleV7["tacticalRole"],
): EffectiveRoleRuleV7 {
  return role({
    role: roleId,
    label: "(vacant)",
    tacticalRole,
    cost: null,
    maxHp: 1,
    attack2: 0,
    defense2: 0,
    move: 1,
    range: 0,
    minimumRange: 1,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: false,
    abilities: [],
  });
}

/**
 * The Cultists (docs/product/RULESET_7_CULTISTS.md section 3): whether a
 * seat of `faction` has Favour: the Cult only. Every "is this a Cult seat"
 * read of the Favour rules (the stored entries, the public view) asks this.
 */
export function factionHasFavourV7(faction: FactionIdV7): boolean {
  return faction === "CULT";
}

/**
 * The Cult redesign (docs/product/RULESET_7_CULT_REDESIGN.md section 6,
 * `pulp_wars-mch9.31`): the Favour every Cult seat starts a match with (0
 * before), so its first Summoner can act at once. A mission seat's own
 * `favour` replaces it. The Cult buff (`pulp_wars-k1li`, 7r152): 4 (2
 * before), two Imps or a Horror for the first Summoner. The early trim
 * (`pulp_wars-ze7t`, 7r154): 1, so with the trickle the first Summoner
 * (trained in round 1) has 2 on its first turn, an Imp but not a Horror;
 * a Horror (4) waits for round 4 (4 with a Summoner from round 1 took a
 * Horror in round 2).
 */
export const CULT_STARTING_FAVOUR_V7 = 1 as const;

/**
 * The Cult buff (`pulp_wars-k1li`, 7r152): the technologies a Cult seat
 * starts with: Leadership (`ADMINISTRATION`: the Summoner) alone. Its
 * prerequisite Gathering came with it until `pulp_wars-vt9k` (7r157; the
 * user: "Let's have them start with just leadership without gathering");
 * it is now researched like any technology. The seat still has its free
 * opener ({@link researchedBeyondStartV7}), which may buy Gathering.
 */
export const CULT_STARTING_TECH_IDS_V7: readonly TechnologyIdV7[] =
  Object.freeze(["ADMINISTRATION"]);

/**
 * The Favour a new seat of `faction` starts with: {@link
 * CULT_STARTING_FAVOUR_V7} for a seat with Favour (the Cult), else 0.
 */
export function startingFavourV7(faction: FactionIdV7): number {
  return factionHasFavourV7(faction) ? CULT_STARTING_FAVOUR_V7 : 0;
}

/**
 * The Cult redesign (docs/product/RULESET_7_CULT_REDESIGN.md section 6,
 * `pulp_wars-mch9.32`): the most Favour a seat may hold. Any gain above it
 * is lost (the `forfeited` of its `FAVOUR_GAINED`); a mission seat's
 * `favour` is clamped to it. (Uncapped before.)
 */
export const FAVOUR_CAP_V7 = 30 as const;

/**
 * The Cult redesign (section 6, `pulp_wars-mch9.32`): the trickle. At the
 * Start Turn check each own Summoner pays its seat this much Favour. Until
 * `7r151` only a Summoner whose strand held, for a daemon that stayed
 * bound, paid; since the Cult buff (`pulp_wars-k1li`, 7r152) every own
 * Summoner on the board in land form that is not disrupted (no status of
 * the disruption rule) pays, whether or not it channels.
 */
export const SUMMONER_TRICKLE_FAVOUR_V7 = 1 as const;

/**
 * Strands survive chip damage (`pulp_wars-awg0`, 7r153;
 * docs/product/RULESET_7_CURRENT.md section 26.5): the one disruption
 * rule's Hit Point test. A unit that lost Hit Points is disrupted only when
 * the loss leaves it at **half its maximum Hit Points or less** (`hp * 2 <=
 * maxHp`); a death or a removal disrupts it as before (the rule's `GONE`).
 * Until `7r152` any Hit Point lost disrupted it. The same test decides a
 * strand, a ritual's leader and chanters; the other causes (a move, a
 * status, an owner) are unchanged, and a Thing's grip ignores its own Hit
 * Points as before.
 */
export function hitPointLossDisruptsV7(
  hpBefore: number,
  hpAfter: number,
  maxHp: number,
): boolean {
  return hpAfter < hpBefore && hpAfter * 2 <= maxHp;
}

/**
 * The least damage that disrupts a unit with `hp` of `maxHp` Hit Points
 * ({@link hitPointLossDisruptsV7}, `pulp_wars-awg0`, 7r153): what takes it
 * to half its maximum or less, and at least 1 (a unit already at half or
 * less is disrupted by any loss). A kill disrupts whatever the damage.
 */
export function disruptingDamageV7(hp: number, maxHp: number): number {
  return Math.max(1, hp - Math.floor(maxHp / 2));
}

/**
 * The Cult redesign (section 7.6, `pulp_wars-mch9.32`): the Herald's
 * Hunger. At the Start Turn check, after the trickle, a seat pays this much
 * Favour for each of its bound Heralds; a Herald it cannot pay for is
 * Unbound at once.
 */
export const HERALD_HUNGER_FAVOUR_V7 = 2 as const;

/** The Cultists (section 5.2): a hostile unit at this HP or less is broken. */
export const SEIZE_BROKEN_HP_V7 = 5 as const;
/** The Cultists (section 5.2): a Seizure pays this many times the value. */
export const SEIZE_FAVOUR_MULTIPLIER_V7 = 2 as const;
/** The Cultists (section 5.3): the population an Offering gives up. */
export const OFFERING_POPULATION_V7 = 2 as const;
/**
 * The Cultists (section 5.3): the Favour an Offering pays: 6 since the Cult
 * redesign (`pulp_wars-mch9.32`, section 6), 3 before.
 */
export const OFFERING_FAVOUR_V7 = 6 as const;
/** The Cultists (section 5.3): the lowest city level that may Offer. */
export const OFFERING_MINIMUM_LEVEL_V7 = 2 as const;
/**
 * The Cultists (section 6.2): the farthest (Chebyshev) a cultist may be from
 * the daemon it channels, when it channels and again at the check.
 */
export const CHANNEL_RANGE_V7 = 3 as const;
/**
 * The Cultists (section 8.4): what the Thing's grip adds to the strand of
 * the channeller it holds (so the strand counts three).
 */
export const ANCHOR_STRANDS_V7 = 2 as const;
/**
 * The Cultists (`pulp_wars-mch9.7`, section 7.4): Star-fall. The fixed
 * damage of a star with no chanter left, what each chanter still in the
 * ritual adds, and the nearest and farthest (Chebyshev) the marked tile may
 * be from the Stargazer. The Cult redesign (`pulp_wars-mch9.34`,
 * RULESET_7_CULT_REDESIGN.md section 8.2): the Stargazer casts alone, 6,
 * and each cultist who joins the chant adds 3 (5 and 1 before).
 */
export const STARFALL_BASE_DAMAGE_V7 = 6 as const;
export const STARFALL_CHANTER_DAMAGE_V7 = 3 as const;
export const STARFALL_MINIMUM_RANGE_V7 = 2 as const;
export const STARFALL_MAXIMUM_RANGE_V7 = 4 as const;
/**
 * The Cultists (section 7.2): the chanters each rite needs to go on. The
 * Cult redesign (`pulp_wars-mch9.34`, section 8.2): a star needs none (1
 * before), so it never fizzles for want of chanters.
 */
export const RITUAL_MINIMUM_CHANTERS_V7: Readonly<
  Record<RitualKindV7, number>
> = deepFreeze({ STARFALL: 0, GREAT_SUMMONING: 3 });
/** The Cultists (section 8.6): the farthest (Chebyshev) a Proclaim reaches. */
export const PROCLAIM_RANGE_V7 = 3 as const;
/** The Cultists (section 4.2): Ravage, the Herald's attacks in a turn. */
export const RAVAGE_ATTACKS_V7 = 2 as const;
/**
 * The Cultists (`pulp_wars-mch9.8`, section 9.1): Ribbit. A frog's flat
 * Defense in half-units (0.5) and its Move; and the Start Turns of its
 * owner a Familiar waits after its Switcheroo (2: the turn after the swap
 * is skipped). `pulp_wars-n5fa` (7r130): Ribbit is the Hexer's attack,
 * which frogs a target it leaves alive, so it has no range of its own (the
 * Hexer's Range; `RIBBIT_RANGE_V7` was 2) and no cooldown (a Hexer waited a
 * turn after a Ribbit before).
 */
export const FROG_DEFENSE2_V7 = 1 as const;
export const FROG_MOVE_V7 = 1 as const;
export const HEX_COOLDOWN_TURNS_V7 = 2 as const;
/**
 * The Cult redesign (`pulp_wars-mch9.33`, section 8.1): the shield wall. An
 * attack from this many tiles or more on a unit beside a standing idol of
 * its seat is halved (rounded up).
 */
export const IDOL_SHIELD_MINIMUM_RANGE_V7 = 2 as const;
/**
 * The Cultists (section 9.2): the farthest (Chebyshev) a Switcheroo reaches.
 * The Cult redesign (`pulp_wars-mch9.34`, section 8.3): 4 (2 before).
 */
export const SWITCHEROO_RANGE_V7 = 4 as const;
/**
 * The nearest unit a Switcheroo may swap with (`pulp_wars-n5fa`, 7r130): a
 * neighbour is only ever an Attack (or Select, for an own unit), so a swap
 * reaches 2 to 4 tiles (Chebyshev) and never the unit next door.
 */
export const SWITCHEROO_MIN_RANGE_V7 = 2 as const;
/**
 * The Cultists (section 9.3): the farthest (Chebyshev) from its Summoner
 * (the retired Caller's before `pulp_wars-mch9.31`) a Tentacle may rise, and the neutral turns it stays before it sinks.
 */
export const TENTACLE_RANGE_V7 = 3 as const;
/**
 * The nearest tile a Tentacle may rise on (`pulp_wars-n5fa`, 7r130): 2 or 3
 * tiles (Chebyshev) from its Summoner, never beside it, so a free tile next
 * to a selected Summoner is a Move (or a summon's).
 */
export const TENTACLE_MIN_RANGE_V7 = 2 as const;
export const TENTACLE_LIFETIME_V7 = 3 as const;

/**
 * The Cultists (section 7.4): the damage of a star that `chanters` chanters
 * still chant for: 6, plus 3 for each (the Cult redesign,
 * `pulp_wars-mch9.34`).
 */
export function starfallDamageV7(chanters: number): number {
  return STARFALL_BASE_DAMAGE_V7 + STARFALL_CHANTER_DAMAGE_V7 * chanters;
}

/**
 * The Cult engine mechanics (section 4.1): no role builds Field Defense; the
 * Hexer and the Stargazer never advance; the Stargazer, which has no attack,
 * destroys no Field Defense by one (Star-fall's own rule is its ritual's,
 * `pulp_wars-mch9.7`). Every role uses one slot and moves on the ground.
 * Boats are Human boats. `pulp_wars-mch9.4`: the robed cultists (every
 * trained land role but the Familiar; the Thing in the Cellar is not one).
 * The Cult redesign (`pulp_wars-mch9.31`): the vacant `KNIGHT` and
 * `SWORDSMAN` slots are not robed, and Martyr is gone. Themed naval
 * branches (`pulp_wars-5ti.22`): boats are Human boats but for the Kraken,
 * a sea beast that Drags units afloat.
 */
export const CULT_ROLE_MECHANICS_V7 = mechanics({
  FIGHTER: { buildsFieldDefense: false, robed: true },
  GUARD: { buildsFieldDefense: false, robed: true },
  MARKSMAN: { advancesAfterKill: false, robed: true },
  CAPTAIN: { robed: true },
  CATAPULT: {
    advancesAfterKill: false,
    demolishesFieldDefense: false,
    robed: true,
  },
  // `pulp_wars-mch9.5` (section 8.4): the Thing's grip adds two strands.
  JUGGERNAUT: { anchorStrands: ANCHOR_STRANDS_V7 },
  BATTLESHIP: { splash: true },
  // Themed naval branches (section 9.3 K2, `pulp_wars-5ti.22`): the Kraken,
  // a sea beast that Drags units afloat.
  SUBMARINE: { seaBeast: true, dragsAfloat: true },
});

export const CULT_BASELINE_V1_TREE: FactionTechnologyTreeV7 = deepFreeze({
  id: "CULT_BASELINE_V1",
  faction: "CULT",
  // The Cult buff (`pulp_wars-k1li`, 7r152): a Cult seat starts with
  // Leadership (the Summoner: Sacrifice, Seize, Summon, the Tentacle's
  // caster), without its prerequisite Gathering since 7r157
  // (`pulp_wars-vt9k`), and keeps the free opener.
  startingTechIds: CULT_STARTING_TECH_IDS_V7,
  nodes: CULT_BASELINE_V1_NODES,
  roleRules: CULT_ROLE_RULES_V7,
  roleMechanics: CULT_ROLE_MECHANICS_V7,
});

/**
 * The Cultists (section 3): what a Summon Horror costs in Favour: 4 since
 * the Cult redesign (`pulp_wars-mch9.32`, section 6), 5 before.
 */
export const HORROR_FAVOUR_COST_V7 = 4 as const;
/**
 * The Cultists (section 3): what the Great Summoning costs in Favour: 18
 * since the Cult redesign (`pulp_wars-mch9.32`, section 6), 20 before.
 */
export const HERALD_FAVOUR_COST_V7 = 18 as const;
/**
 * The Cult redesign (`pulp_wars-mch9.36`, RULESET_7_CULT_REDESIGN.md
 * section 7.1): what a Summon Imp costs in Favour (a Summoner alone).
 */
export const IMP_FAVOUR_COST_V7 = 2 as const;
/**
 * The Cult redesign (section 7.3): the strands an Imp needs at each check.
 * The Cult buff (`pulp_wars-k1li`, 7r152): none (1 before), so an Imp is
 * never Unbound by the check and needs no channeller.
 */
export const IMP_CONTROL_V7 = 0 as const;
/**
 * The Cult redesign (section 7.3), Brood: one holding strand to an Imp also
 * holds up to this many other own bound Imps beside it at the check. Inert
 * since the Cult buff (`pulp_wars-k1li`, 7r152): an Imp of Control 0 is
 * never short of strands, so no Brood ever lends.
 */
export const IMP_BROOD_SIZE_V7 = 2 as const;
/**
 * The Cult redesign (section 7.3), Swarm: a unit with at least this many
 * bound Imps of the attacker's seat beside it (the attacking Imp counted)
 * does not strike back at an Imp's attack.
 */
export const IMP_SWARM_MINIMUM_V7 = 2 as const;
/**
 * The Cult redesign (`pulp_wars-mch9.37`, RULESET_7_CULT_REDESIGN.md
 * section 7.1): what a Summon Gibbering Mass costs in Favour (a Summoner
 * and a helper, with Gibbering Masses).
 */
export const MASS_FAVOUR_COST_V7 = 5 as const;
/**
 * The Cult redesign (section 7.4): the strands a Gibbering Mass needs at
 * each check off its Doorstep (none on it).
 */
export const MASS_CONTROL_V7 = 1 as const;
/**
 * The Cult redesign (section 7.4), Drag: the most tiles a Move may cover
 * when its unit begins it beside a hostile Gibbering Mass.
 */
export const MASS_DRAG_TILES_V7 = 1 as const;
/** The Cultists (section 6.2): the strands a Horror needs at each check. */
export const HORROR_CONTROL_V7 = 1 as const;
/** The Cultists (section 6.2): the strands the Herald needs at each check. */
export const HERALD_CONTROL_V7 = 3 as const;

/**
 * The Cultists (section 4.2): the registration of a summoned unit. It has
 * the stat fields of a role rule, without a role, a cost in Coins, or a
 * technology (a summoned unit is never trained), and with what only a
 * summoned unit has: its price in Favour, its Control, and its value.
 */
export interface SummonedRoleRuleV7 {
  readonly id: SummonedRoleIdV7;
  readonly label: string;
  readonly maxHp: number;
  readonly attack2: number;
  readonly defense2: number;
  readonly move: number;
  readonly range: number;
  readonly minimumRange: number;
  /**
   * What the summoning costs in Favour, or null for a unit that is not paid
   * for in Favour (the Tentacle is its Summoner's action).
   */
  readonly favourCost: number | null;
  /**
   * The unbroken strands the unit needs at its seat's Start Turn to stay
   * bound, or null for a unit that is wild from birth (the Tentacle).
   */
  readonly control: number | null;
  /**
   * The unit value (the Score's and Favour's, section 3): what its kill is
   * worth and what it adds to its seat's Army while commanded.
   */
  readonly value: number;
  /** A daemon moves like a Martian walker; the Tentacle is rooted. */
  readonly movementMode: MovementModeV7;
  /**
   * Unstoppable (`pulp_wars-mch9.7`, section 4.2): no status sticks to the
   * unit and nothing shoves it (the Herald). Read with
   * {@link unitIsUnstoppableV7}.
   */
  readonly unstoppable: boolean;
}

/**
 * The Cultists (section 4.2): the numbers of the three summoned units, the
 * spec's first guesses: `pulp_wars-mch9.5` put the Horror on the board,
 * `pulp_wars-mch9.7` the Herald, and `pulp_wars-mch9.8` the Tentacle, each
 * with its own abilities (Boo!; Ravage, Unstoppable, and Proclaim; Grab).
 */
export const CULT_SUMMONED_ROLE_RULES_V7: Readonly<
  Record<SummonedRoleIdV7, SummonedRoleRuleV7>
> = deepFreeze({
  HORROR: {
    id: "HORROR",
    label: "Horror",
    maxHp: 18,
    attack2: 8,
    defense2: 4,
    move: 2,
    range: 1,
    minimumRange: 1,
    favourCost: HORROR_FAVOUR_COST_V7,
    control: HORROR_CONTROL_V7,
    value: 6,
    movementMode: "STRIDE",
    unstoppable: false,
  },
  HERALD: {
    id: "HERALD",
    label: "Herald",
    maxHp: 60,
    attack2: 14,
    defense2: 8,
    move: 2,
    range: 1,
    minimumRange: 1,
    favourCost: HERALD_FAVOUR_COST_V7,
    control: HERALD_CONTROL_V7,
    value: 24,
    movementMode: "STRIDE",
    unstoppable: true,
  },
  TENTACLE: {
    id: "TENTACLE",
    label: "Tentacle",
    maxHp: 8,
    attack2: 6,
    defense2: 2,
    move: 0,
    range: 1,
    minimumRange: 1,
    favourCost: null,
    control: null,
    value: 0,
    movementMode: "GROUND",
    unstoppable: false,
  },
  // The Cult redesign (`pulp_wars-mch9.36`, RULESET_7_CULT_REDESIGN.md
  // sections 4.1 and 7.3): the Imp, Attack 2, Defense 1, Move 3, worth 2;
  // Swarm. The Cult buff (`pulp_wars-k1li`, 7r152): 8 HP (6 before),
  // Control 0 (no strand, so Brood is inert), and it captures.
  IMP: {
    id: "IMP",
    label: "Imp",
    maxHp: 8,
    attack2: 4,
    defense2: 2,
    move: 3,
    range: 1,
    minimumRange: 1,
    favourCost: IMP_FAVOUR_COST_V7,
    control: IMP_CONTROL_V7,
    value: 2,
    movementMode: "STRIDE",
    unstoppable: false,
  },
  // The Cult redesign (`pulp_wars-mch9.37`, RULESET_7_CULT_REDESIGN.md
  // sections 4.1 and 7.4): the Gibbering Mass, 30 HP, Attack 2, Defense 3,
  // Move 1, worth 6; Doorstep and Drag; immovable, it never advances and
  // never captures.
  MASS: {
    id: "MASS",
    label: "Gibbering Mass",
    maxHp: 30,
    attack2: 4,
    defense2: 6,
    move: 1,
    range: 1,
    minimumRange: 1,
    favourCost: MASS_FAVOUR_COST_V7,
    control: MASS_CONTROL_V7,
    value: 6,
    movementMode: "STRIDE",
    unstoppable: false,
  },
});

/** The registration of a summoned unit; an unknown ID is a `RangeError`. */
export function summonedRoleRuleV7(id: SummonedRoleIdV7): SummonedRoleRuleV7 {
  const rule = Object.hasOwn(CULT_SUMMONED_ROLE_RULES_V7, id)
    ? CULT_SUMMONED_ROLE_RULES_V7[id]
    : undefined;
  if (rule === undefined)
    throw new RangeError(`Unknown v7 summoned role: ${String(id)}`);
  return rule;
}

/**
 * The Cultists (`pulp_wars-mch9.5`, section 21.3): how a summoned unit is a
 * unit. A unit on the board names its summoned role in its own `summoned`
 * field (`UnitStateV7.summoned`), and its stored `role` is the summoned
 * role's **mechanical role**, a unit role that only raw role readers see
 * (the Giant Spider's `JUGGERNAUT` is the precedent). Every rule read goes
 * through `unitRoleRuleV7` and `unitRoleMechanicsV7`, which return the
 * registrations below for a unit that carries the field, whatever roster
 * they are given. The Horror's is `KNIGHT`; the Herald's
 * (`pulp_wars-mch9.7`) is `JUGGERNAUT`, the big body's, the same as its
 * Unbound breed's (`NEUTRAL_ROLE_RULES_V7.HERALD.role`): no Mind Control,
 * Swallow, Tractor Beam, Knockback, Bounce, or Seizure takes that role. The
 * Tentacle (`pulp_wars-mch9.8`) is never a seat's unit, so it is not listed
 * here: it is a neutral unit of the breed `TENTACLE` from birth, and its
 * stored role is its neutral registration's
 * (`NEUTRAL_ROLE_RULES_V7.TENTACLE.role`, the big body's `JUGGERNAUT` too).
 * The Imp (the Cult redesign, `pulp_wars-mch9.36`) is a `RAIDER`, the
 * same as its Unbound breed's; the Gibbering Mass (`pulp_wars-mch9.37`) a
 * `GUARD`, the same as its Unbound breed's.
 */
export const SUMMONED_MECHANICAL_ROLES_V7: Readonly<
  Partial<Record<SummonedRoleIdV7, UnitRoleIdV7>>
> = deepFreeze({
  HORROR: "KNIGHT",
  HERALD: "JUGGERNAUT",
  IMP: "RAIDER",
  MASS: "GUARD",
});

/**
 * The summoned roles a seat's unit on the board may carry (in the frozen
 * order): the daemons. (A Tentacle carries `TENTACLE` and is always
 * neutral.)
 */
export const BOARD_SUMMONED_ROLE_IDS_V7: readonly SummonedRoleIdV7[] =
  deepFreeze(
    SUMMONED_ROLE_IDS_V7.filter((id) =>
      Object.hasOwn(SUMMONED_MECHANICAL_ROLES_V7, id),
    ),
  );

/** The unit facts that name a summoned unit (state and public units). */
export interface SummonedUnitRefV7 {
  readonly summoned?: SummonedRoleIdV7 | undefined;
}

/** Whether the unit is a summoned unit (a daemon or a Tentacle). */
export function unitIsSummonedV7(unit: SummonedUnitRefV7): boolean {
  return unit.summoned !== undefined;
}

/**
 * The Cultists (`pulp_wars-mch9.7`, section 4.2): whether the unit is
 * Unstoppable (the Herald, bound or Unbound). No status sticks to it:
 * Frozen (a Cold Snap, a Cold Wake, Frost Breath, Black Ice, Frostbite), Stuck,
 * Toothache, Splatted, Cracked. Nothing shoves it: no Push, Charge! push,
 * Knockback, Tractor Beam, Bounce, Boo!, or gate shove moves it (its
 * registration is `immovable`), and a Crushing Shove it does not yield to
 * crushes it, as damage. Since `pulp_wars-1uof` (7r139), when the other
 * daemons became ordinary for death and infection, it is still never
 * Plagued, Bitten, or terrified (statuses), never mind-controlled or
 * Swallowed; a Zombie that kills it still Infects it, and it leaves a Grave.
 * Damage of every kind hurts it.
 */
export function unitIsUnstoppableV7(unit: SummonedUnitRefV7): boolean {
  return (
    unit.summoned !== undefined &&
    CULT_SUMMONED_ROLE_RULES_V7[unit.summoned].unstoppable
  );
}

/**
 * The Cultists (section 4.2): the role rule of a summoned unit on the
 * board, built from its registration: no cost, no technology, Sight 1, and
 * its own abilities. The Horror attacks, captures while bound, and Boos.
 */
const SUMMONED_UNIT_ROLE_RULES_V7: Readonly<
  Partial<Record<SummonedRoleIdV7, EffectiveRoleRuleV7>>
> = deepFreeze({
  HORROR: {
    role: "KNIGHT",
    label: CULT_SUMMONED_ROLE_RULES_V7.HORROR.label,
    tacticalRole: "BREAKTHROUGH",
    cost: null,
    maxHp: CULT_SUMMONED_ROLE_RULES_V7.HORROR.maxHp,
    attack2: CULT_SUMMONED_ROLE_RULES_V7.HORROR.attack2,
    defense2: CULT_SUMMONED_ROLE_RULES_V7.HORROR.defense2,
    move: CULT_SUMMONED_ROLE_RULES_V7.HORROR.move,
    range: CULT_SUMMONED_ROLE_RULES_V7.HORROR.range,
    minimumRange: CULT_SUMMONED_ROLE_RULES_V7.HORROR.minimumRange,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "BOO", "STRIDE"],
  },
  // The Herald (`pulp_wars-mch9.7`): it attacks twice a turn (Ravage),
  // captures while bound, ignores fortification and every status and shove
  // (Unstoppable), and Proclaims.
  HERALD: {
    role: "JUGGERNAUT",
    label: CULT_SUMMONED_ROLE_RULES_V7.HERALD.label,
    tacticalRole: "MYTHIC",
    cost: null,
    maxHp: CULT_SUMMONED_ROLE_RULES_V7.HERALD.maxHp,
    attack2: CULT_SUMMONED_ROLE_RULES_V7.HERALD.attack2,
    defense2: CULT_SUMMONED_ROLE_RULES_V7.HERALD.defense2,
    move: CULT_SUMMONED_ROLE_RULES_V7.HERALD.move,
    range: CULT_SUMMONED_ROLE_RULES_V7.HERALD.range,
    minimumRange: CULT_SUMMONED_ROLE_RULES_V7.HERALD.minimumRange,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: [
      "ATTACK",
      "CAPTURE",
      "RAVAGE",
      "UNSTOPPABLE",
      "PROCLAIM",
      "STRIDE",
    ],
  },
  // The Imp (the Cult redesign, `pulp_wars-mch9.36`, section 7.3): it
  // attacks and advances after a kill, and has Swarm. The Cult buff
  // (`pulp_wars-k1li`, 7r152): it captures villages and cities like any
  // bound land unit (it never did before), and Brood went with its
  // Control (0).
  IMP: {
    role: "RAIDER",
    label: CULT_SUMMONED_ROLE_RULES_V7.IMP.label,
    tacticalRole: "SKIRMISHER",
    cost: null,
    maxHp: CULT_SUMMONED_ROLE_RULES_V7.IMP.maxHp,
    attack2: CULT_SUMMONED_ROLE_RULES_V7.IMP.attack2,
    defense2: CULT_SUMMONED_ROLE_RULES_V7.IMP.defense2,
    move: CULT_SUMMONED_ROLE_RULES_V7.IMP.move,
    range: CULT_SUMMONED_ROLE_RULES_V7.IMP.range,
    minimumRange: CULT_SUMMONED_ROLE_RULES_V7.IMP.minimumRange,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "CAPTURE", "SWARM", "STRIDE"],
  },
  // The Gibbering Mass (the Cult redesign, `pulp_wars-mch9.37`, section
  // 7.4): it attacks (it never advances after a kill), never captures (on
  // a hostile center it besieges, as any unit does), needs no strand on its
  // Doorstep, and Drags the hostile units beside it.
  MASS: {
    role: "GUARD",
    label: CULT_SUMMONED_ROLE_RULES_V7.MASS.label,
    tacticalRole: "DEFENDER",
    cost: null,
    maxHp: CULT_SUMMONED_ROLE_RULES_V7.MASS.maxHp,
    attack2: CULT_SUMMONED_ROLE_RULES_V7.MASS.attack2,
    defense2: CULT_SUMMONED_ROLE_RULES_V7.MASS.defense2,
    move: CULT_SUMMONED_ROLE_RULES_V7.MASS.move,
    range: CULT_SUMMONED_ROLE_RULES_V7.MASS.range,
    minimumRange: CULT_SUMMONED_ROLE_RULES_V7.MASS.minimumRange,
    sightRadius: 1,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "DOORSTEP", "DRAG", "STRIDE"],
  },
});

/**
 * The Cult redesign (`pulp_wars-mch9.37`, section 7.4): the Gibbering
 * Mass's mechanics, a seat's or nobody's: the ordinary land unit's (the
 * Human Fighter's, never the Guard's Open to ranged) that never advances
 * after a kill, strides like every daemon, and is immovable: nothing
 * shoves, swaps, pulls, bounces, Boos, swallows, or knocks it back (a
 * Crushing Shove crushes it, as damage: `defenderCrushableV7`). Statuses
 * stick to it (it is not Unstoppable). Full-strength risings
 * (`pulp_wars-1uof`, 7r139): no construct any more (a daemon is ordinary for
 * death and infection: Plague, bites, Infect, the Wail, and its Grave).
 */
const MASS_ROLE_MECHANICS_V7: RoleMechanicsV7 = deepFreeze({
  ...ORIGINAL_ROLE_MECHANICS_V7.FIGHTER,
  advancesAfterKill: false,
  buildsFieldDefense: false,
  construct: false,
  immovable: true,
  movementMode: CULT_SUMMONED_ROLE_RULES_V7.MASS.movementMode,
});

/**
 * The Cult redesign (`pulp_wars-mch9.36`, section 7.3): the Imp's
 * mechanics, a seat's or nobody's: the ordinary land unit's (the Human
 * Fighter's: it advances after a kill, no zone-of-control slip) that
 * strides like every daemon (a construct until `pulp_wars-1uof`, 7r139).
 */
const IMP_ROLE_MECHANICS_V7: RoleMechanicsV7 = deepFreeze({
  ...ORIGINAL_ROLE_MECHANICS_V7.FIGHTER,
  buildsFieldDefense: false,
  construct: false,
  movementMode: CULT_SUMMONED_ROLE_RULES_V7.IMP.movementMode,
});

/**
 * The Cultists (`pulp_wars-mch9.7`, section 4.2): the Herald's mechanics, a
 * seat's or nobody's: Ravage and Unstoppable are the body's rules. The Cult
 * redesign (`pulp_wars-mch9.35`, section 9.1): it advances after a kill,
 * bound or Unbound (never before), and its second attack is made from the
 * victim's tile. No construct since `pulp_wars-1uof` (7r139): it is wailed,
 * rises to Infect, and leaves a Grave; Unstoppable still keeps every status
 * (Plague, a bite, Terror) off it.
 */
const HERALD_ROLE_MECHANICS_V7: RoleMechanicsV7 = deepFreeze({
  ...ORIGINAL_ROLE_MECHANICS_V7.JUGGERNAUT,
  advancesAfterKill: true,
  buildsFieldDefense: false,
  construct: false,
  movementMode: CULT_SUMMONED_ROLE_RULES_V7.HERALD.movementMode,
  ignoresFortification: true,
  immovable: true,
  ravageAttacks: RAVAGE_ATTACKS_V7,
  crushDamage: 0,
  swallowMaxHp: 0,
  tossRange: 0,
  stompDamage: 0,
  trampleDamage: 0,
  glacialSmashHp: 0,
  siegeHammer: false,
  breakOffHp: 0,
});

/**
 * The Cultists (section 4.2): the engine mechanics of a summoned unit on
 * the board. It moves like a Martian walker (`STRIDE`). Full-strength
 * risings (`pulp_wars-1uof`, 7r139): a daemon is no construct any more; it
 * is ordinary for death and infection (Plague, a bite, Infect, the Wail,
 * Swallow, and its Grave, with Unstoppable and immovable kept). It still
 * never mends (`unitIsSummonedV7` keeps Recover, the Windmill, the
 * Fountain, and the Wishing Well off it), and the Cult's own rites (Seize,
 * Boo!, the Great Summoning's consumption) still pass it by.
 */
const SUMMONED_UNIT_ROLE_MECHANICS_V7: Readonly<
  Partial<Record<SummonedRoleIdV7, RoleMechanicsV7>>
> = deepFreeze({
  HORROR: {
    ...ORIGINAL_ROLE_MECHANICS_V7.KNIGHT,
    construct: false,
    movementMode: CULT_SUMMONED_ROLE_RULES_V7.HORROR.movementMode,
  },
  // The Herald (`pulp_wars-mch9.7`, section 4.2). Ravage: two attacks a
  // turn, and an advance after a kill (the Cult redesign,
  // `pulp_wars-mch9.35`; never before). Unstoppable: its attacks ignore the
  // defender's fortification (cover stays) and destroy a Field Defense on
  // the target's tile, and nothing moves it. It has none of the giants'
  // signatures (it shares their mechanical role only).
  HERALD: HERALD_ROLE_MECHANICS_V7,
  // The Imp (the Cult redesign, `pulp_wars-mch9.36`).
  IMP: IMP_ROLE_MECHANICS_V7,
  // The Gibbering Mass (the Cult redesign, `pulp_wars-mch9.37`).
  MASS: MASS_ROLE_MECHANICS_V7,
});

/** The role rule of a summoned unit on the board; `RangeError` otherwise. */
export function summonedUnitRoleRuleV7(
  id: SummonedRoleIdV7,
): EffectiveRoleRuleV7 {
  const rule = Object.hasOwn(SUMMONED_UNIT_ROLE_RULES_V7, id)
    ? SUMMONED_UNIT_ROLE_RULES_V7[id]
    : undefined;
  if (rule === undefined)
    throw new RangeError(`No v7 unit of the summoned role: ${String(id)}`);
  return rule;
}

/** The mechanics of a summoned unit on the board; `RangeError` otherwise. */
export function summonedUnitRoleMechanicsV7(
  id: SummonedRoleIdV7,
): RoleMechanicsV7 {
  const mechanics = Object.hasOwn(SUMMONED_UNIT_ROLE_MECHANICS_V7, id)
    ? SUMMONED_UNIT_ROLE_MECHANICS_V7[id]
    : undefined;
  if (mechanics === undefined)
    throw new RangeError(`No v7 unit of the summoned role: ${String(id)}`);
  return mechanics;
}

/** Frozen faction registrations; there is no cross-faction fallback. */
export const FACTION_TREES_V7: Readonly<
  Record<FactionIdV7, FactionTechnologyTreeV7>
> = deepFreeze({
  ORIGINAL: ORIGINAL_BASELINE_V5_TREE,
  UNDEAD: UNDEAD_BASELINE_V1_TREE,
  GOBLIN: GOBLIN_BASELINE_V1_TREE,
  DINOSAUR: DINOSAUR_BASELINE_V1_TREE,
  MARTIAN: MARTIAN_BASELINE_V1_TREE,
  ICE_FOLK: ICE_FOLK_BASELINE_V1_TREE,
  DWARF: DWARF_BASELINE_V1_TREE,
  CANDY: CANDY_BASELINE_V1_TREE,
  CULT: CULT_BASELINE_V1_TREE,
});

export const FACTION_DISPLAY_NAMES_V7: Readonly<Record<FactionIdV7, string>> =
  deepFreeze({
    ORIGINAL: "Human",
    UNDEAD: "Undead",
    GOBLIN: "Goblin",
    DINOSAUR: "Dinosaur",
    MARTIAN: "Martian",
    ICE_FOLK: "Ice Folk",
    DWARF: "Dwarf",
    CANDY: "Candy",
    // The Cultists of the Ancient Ones (section 14.1): shown as Cultists.
    CULT: "Cultists",
  });

/**
 * Revision 17: per-faction technology display names. Serialized technology
 * IDs never change; Goblin Commerce is renamed (Plunder), in revision 19
 * Dinosaur Fortification (Nesting), and in revision 20 Dinosaur Explosives
 * (Wallbreaker). The single
 * name helper, `technologyNameV7` in src/render/goblin-presentation-v7.ts,
 * applies these overrides and otherwise keeps the sentence-case name.
 */
/**
 * The ninth unit (`pulp_wars-w49.17`, 7r55; design Part B of
 * docs/product/RULESET_7_DESIGN_HEAVY_SLOT_AND_ECONOMY.md): the shared
 * display names of the technologies whose name is not their ID in sentence
 * case. Serialized technology IDs never change. A faction's own name
 * (`TECHNOLOGY_DISPLAY_NAME_OVERRIDES_V7`) wins over this table.
 */
export const TECHNOLOGY_SHARED_DISPLAY_NAMES_V7: Readonly<
  Partial<Record<TechnologyIdV7, string>>
> = deepFreeze({
  // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): "Crafting"
  // ("Garrison" at 7r55, when the node gave the defender).
  DRILL: "Crafting",
  ADMINISTRATION: "Leadership",
  PLANNING: "Land Grants",
  FIELDCRAFT: "Pathfinding",
  METALLURGY: "Armoury",
  SHORECRAFT: "Sailing",
  NAVAL_ENGINEERING: "Shipbuilding",
  SEAMANSHIP: "Boarding",
});

export const TECHNOLOGY_DISPLAY_NAME_OVERRIDES_V7: Readonly<
  Record<FactionIdV7, Readonly<Partial<Record<TechnologyIdV7, string>>>>
> = deepFreeze({
  ORIGINAL: {},
  // The Undead pass, correction: Explosives is Pestilence. The ninth unit
  // (7r55): the nodes named for their building or unit.
  UNDEAD: {
    EXPLOSIVES: "Pestilence",
    // Full-strength risings (`pulp_wars-1uof`, 7r139): Planning is Grave
    // Rites to an Undead seat (its Land Grant and city slot stay, and its
    // Necromancers' Skeletons rise whole).
    PLANNING: "Grave Rites",
    MILLING: "Bone Mills",
    MARKSMANSHIP: "Banshees",
    SAWMILLING: "Liches",
    CHIVALRY: "Vampires",
    // Themed naval branches, the Drowned Fleet (`pulp_wars-5ti.17`,
    // docs/product/RULESET_7_NAVAL_FACTIONS.md section 4.1): Navigation
    // keeps its shared name.
    SHORECRAFT: "Ghost Ships",
    NAVAL_ENGINEERING: "Plague Galleons",
    SEAMANSHIP: "Drowned Crews",
    SUBMERSIBLES: "Sunken Galleys",
  },
  GOBLIN: {
    COMMERCE: "Plunder",
    MARKSMANSHIP: "Bomb Chuckers",
    SAWMILLING: "Rocket Carts",
    CHIVALRY: "Scrap Buggies",
    // Themed naval branches, the Scrap Fleet (`pulp_wars-5ti.16`,
    // docs/product/RULESET_7_NAVAL_FACTIONS.md section 3.1): Navigation
    // keeps its shared name.
    SHORECRAFT: "Fire Rafts",
    NAVAL_ENGINEERING: "Dreadnoughts",
    SEAMANSHIP: "Powder Kegs",
    SUBMERSIBLES: "Diving Barrels",
  },
  // The Dinosaur pass, correction (`pulp_wars-w49.15`, 7r53): Sawmilling is
  // Timber for a Dinosaur player, whose mill is the Chopping Block (the
  // board, the build button, and the technology tree all name it so). The
  // ninth unit (7r55) keeps Timber (the design proposed "Chopping").
  DINOSAUR: {
    FORTIFICATION: "Nesting",
    EXPLOSIVES: "Wallbreaker",
    SAWMILLING: "Timber",
    MILLING: "Grinding",
    MARKSMANSHIP: "Spitters",
    CHIVALRY: "T-Rex",
    METALLURGY: "Triceratops",
    // Themed naval branches, Horned Prows and the Plesiosaur
    // (`pulp_wars-5ti.18`, docs/product/RULESET_7_NAVAL_FACTIONS.md section
    // 5.1): Navigation keeps its shared name.
    SHORECRAFT: "Dugouts",
    NAVAL_ENGINEERING: "War Rafts",
    SEAMANSHIP: "Horned Prows",
    SUBMERSIBLES: "Plesiosaurs",
  },
  // The Martian revision: Fortification and Explosives are renamed. The
  // Martian pass (`pulp_wars-w49.14`, 7r52): Fieldcraft is Heat Sinks.
  MARTIAN: {
    FORTIFICATION: "Force Fields",
    EXPLOSIVES: "Disintegrator",
    FIELDCRAFT: "Heat Sinks",
    MILLING: "Solar Arrays",
    MARKSMANSHIP: "Ray Gunners",
    SAWMILLING: "Tripods",
    SCOUTING: "Saucers",
    CHIVALRY: "Motherships",
    // Themed naval branches, the Hover Fleet (`pulp_wars-5ti.19`,
    // docs/product/RULESET_7_NAVAL_FACTIONS.md section 6.1): Navigation
    // keeps its shared name.
    SHORECRAFT: "Skimmers",
    NAVAL_ENGINEERING: "Hover Cruisers",
    SEAMANSHIP: "Hover Pods",
    SUBMERSIBLES: "Bathyspheres",
  },
  // The Ice Folk revision: Fortification and Explosives are renamed.
  // The frozen sea (naval branch section 2.2): the five Naval names.
  ICE_FOLK: {
    FORTIFICATION: "Deep Winter",
    EXPLOSIVES: "Brittle",
    SHORECRAFT: "Rime",
    NAVIGATION: "Pack Ice",
    // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137): Hoarfrost, Black
    // Ice, and Glacier before.
    NAVAL_ENGINEERING: "Ice Fortress",
    SEAMANSHIP: "Harpoons",
    SUBMERSIBLES: "Under the Ice",
    // The Snow Golem and the Mammoth (`pulp_wars-3qtp`, 7r134): named for
    // its unit like Frost Wyrms and Mammoths (Boulders, the Snow Golem's
    // retired ability, before).
    SAWMILLING: "Snow Golems",
    // The Ice Folk roster rework (`pulp_wars-s55m.4`): Sabretooths before.
    CHIVALRY: "Frost Wyrms",
    METALLURGY: "Mammoths",
  },
  // The Dwarf revision: Fortification and Explosives are renamed.
  DWARF: {
    FORTIFICATION: "Dig In",
    EXPLOSIVES: "Blasting Charges",
    // The Ledger (`pulp_wars-v0uy`, 7r155).
    COMMERCE: "Compound Interest",
    MILLING: "Steam Pumps",
    MARKSMANSHIP: "Clockwork",
    SAWMILLING: "Steam Cannons",
    SCOUTING: "Gyrocopters",
    CHIVALRY: "Whirligigs",
    METALLURGY: "Steam Tanks",
    RAIDING: "Dive Bombing",
    ENGINEERING: "Mining",
    // Themed naval branches, Ironclads and Sea Tunnels (`pulp_wars-5ti.20`,
    // docs/product/RULESET_7_NAVAL_FACTIONS.md section 7.1): Navigation
    // keeps its shared name.
    SHORECRAFT: "Steam Launches",
    NAVAL_ENGINEERING: "Ironclads",
    SEAMANSHIP: "Sea Tunnels",
    SUBMERSIBLES: "Diving Bells",
  },
  // The Candy revision: Fortification and Explosives are renamed.
  CANDY: {
    FORTIFICATION: "Home Sweet Home",
    EXPLOSIVES: "Peppermint Surprise",
    MARKSMANSHIP: "Gumball Gunners",
    SAWMILLING: "Pie Launchers",
    CHIVALRY: "Chocolate Bunnies",
    METALLURGY: "Jawbreakers",
    // Themed naval branches, Sugar Sails (`pulp_wars-5ti.21`,
    // docs/product/RULESET_7_NAVAL_FACTIONS.md section 8.1): Navigation
    // keeps its shared name.
    SHORECRAFT: "Gumdrop Tugs",
    NAVAL_ENGINEERING: "Pie Galleons",
    SEAMANSHIP: "Sugar Sails",
    SUBMERSIBLES: "Choco Subs",
  },
  // The Cultists (docs/product/RULESET_7_CULTISTS.md section 11): the nodes
  // named for their rite or unit. Administration stays Leadership, Milling
  // Milling, and Fieldcraft Pathfinding.
  CULT: {
    FARMING: "Harvest Rites",
    SAWMILLING: "Stargazers",
    MARKSMANSHIP: "Hexers",
    SCOUTING: "Familiars",
    // The Cult redesign (`pulp_wars-mch9.31`, section 5): the nodes of the
    // retired Caller and Chosen are named for what takes their place.
    CHIVALRY: "Tentacles",
    METALLURGY: "Gibbering Masses",
    FORTIFICATION: "Warding Circles",
    EXPLOSIVES: "The Stars Are Right",
    // Themed naval branches, the Deep Ones (`pulp_wars-5ti.22`,
    // docs/product/RULESET_7_NAVAL_FACTIONS.md section 9.1): Navigation
    // keeps its shared name.
    SHORECRAFT: "Black Gondolas",
    NAVAL_ENGINEERING: "Galleons of the Eye",
    SEAMANSHIP: "Offerings to the Deep",
    SUBMERSIBLES: "The Kraken",
  },
});

/**
 * A technology's display name for a seat of `faction`: the faction's own
 * name, else the shared display name, else the ID in sentence case. THE
 * name of a technology on every surface (the tree, cards, tooltips, Help,
 * the Gallery, the text harness); IDs never change.
 */
export function technologyDisplayNameV7(
  tech: TechnologyIdV7,
  faction: FactionIdV7,
): string {
  return (
    TECHNOLOGY_DISPLAY_NAME_OVERRIDES_V7[faction][tech] ??
    TECHNOLOGY_SHARED_DISPLAY_NAMES_V7[tech] ??
    tech
      .toLowerCase()
      .replaceAll("_", " ")
      .replace(/^./, (letter) => letter.toUpperCase())
  );
}

/** The own entries of `FACTION_TREES_V7`: every unit rule is read through it. */
const FACTION_TREE_BY_ID_V7: ReadonlyMap<string, FactionTechnologyTreeV7> =
  new Map(Object.entries(FACTION_TREES_V7));

export function factionTreeV7(faction: FactionIdV7): FactionTechnologyTreeV7 {
  const tree = FACTION_TREE_BY_ID_V7.get(faction);
  if (tree === undefined)
    throw new RangeError(`Unknown v7 faction: ${String(faction)}`);
  return tree;
}

export function factionTreeIdV7(faction: FactionIdV7): FactionTreeIdV7 {
  return factionTreeV7(faction).id;
}

/** Revision 13 faction-wide rules that are not role rules. */
export interface FactionRulesV7 {
  /**
   * Restless: land-form units recover only in their owner's territory
   * (explicit Recover is illegal elsewhere; idle recovery is 0 there).
   */
  readonly restless: boolean;
  /** Revision 17 Warrens: extra unit capacity of every city the seat owns. */
  readonly cityCapacityBonus: 0 | 1;
  /**
   * Revision 17 Gang Up: a land-form attack gains Attack for each other own
   * unit adjacent to its target (`GANG_UP_ATTACK_PER_HELPER_V7`, +1 each, an
   * Ogre +2), up to this much whole Attack (0 disables it). Since
   * `pulp_wars-w49.43` (7r101) the Goblin `GANG_UP_MAX_ATTACK_V7` (3); it
   * counted at most two units before (+2, or +4 in 7r99 and 7r100).
   */
  readonly gangUpMaximum: 0 | 3;
  /**
   * Revision 19: the mechanical role of the treasure chest unit (`KNIGHT`
   * for Human, Undead, and Goblin; `RAIDER` for Dinosaur, the Raptor, and
   * for Martian, the Saucer). The serialized `TREASURE_CAPTURED` reward
   * literal stays `KNIGHT`. The Ice Folk revision: the Sled (`RAIDER`).
   */
  readonly treasureUnitRole: UnitRoleIdV7;
  /**
   * The Ice Folk revision (section 6): the faction's land is Snow and its
   * land-form units get the Snow benefits (Glide and Snow cover); every
   * other faction's ground units are stopped by Snow.
   */
  readonly snow: boolean;
  /**
   * The Ledger (`pulp_wars-v0uy`, 7r155; RULESET_7_CURRENT.md section
   * 22.16): a hostile unit that kills a unit of the seat owes it a blood
   * debt (src/engine/v7/ledger.ts). Dwarf only.
   */
  readonly ledger: boolean;
}

export const FACTION_RULES_V7: Readonly<Record<FactionIdV7, FactionRulesV7>> =
  deepFreeze({
    ORIGINAL: {
      restless: false,
      cityCapacityBonus: 0,
      gangUpMaximum: 0,
      treasureUnitRole: "KNIGHT",
      snow: false,
      ledger: false,
    },
    UNDEAD: {
      restless: true,
      cityCapacityBonus: 0,
      gangUpMaximum: 0,
      treasureUnitRole: "KNIGHT",
      snow: false,
      ledger: false,
    },
    GOBLIN: {
      restless: false,
      cityCapacityBonus: 1,
      gangUpMaximum: GANG_UP_MAX_ATTACK_V7,
      treasureUnitRole: "KNIGHT",
      snow: false,
      ledger: false,
    },
    DINOSAUR: {
      restless: false,
      cityCapacityBonus: 0,
      gangUpMaximum: 0,
      treasureUnitRole: "RAIDER",
      snow: false,
      ledger: false,
    },
    MARTIAN: {
      restless: false,
      cityCapacityBonus: 0,
      gangUpMaximum: 0,
      treasureUnitRole: "RAIDER",
      snow: false,
      ledger: false,
    },
    ICE_FOLK: {
      restless: false,
      cityCapacityBonus: 0,
      gangUpMaximum: 0,
      treasureUnitRole: "RAIDER",
      snow: true,
      ledger: false,
    },
    // The Dwarf revision (section 13.13): the treasure unit is a Gyrocopter.
    DWARF: {
      restless: false,
      cityCapacityBonus: 0,
      gangUpMaximum: 0,
      treasureUnitRole: "RAIDER",
      snow: false,
      ledger: true,
    },
    // The Candy revision (section 12.16): the treasure unit is a Donut Racer.
    CANDY: {
      restless: false,
      cityCapacityBonus: 0,
      gangUpMaximum: 0,
      treasureUnitRole: "RAIDER",
      snow: false,
      ledger: false,
    },
    // The Cultists (section 4.3): the treasure unit is a Familiar.
    CULT: {
      restless: false,
      cityCapacityBonus: 0,
      gangUpMaximum: 0,
      treasureUnitRole: "RAIDER",
      snow: false,
      ledger: false,
    },
  });

/**
 * Map curiosities (docs/product/RULESET_7_MAP_CURIOSITIES.md section 8.1):
 * the kind of a neutral unit (the Giant Spider). It is keyed outside
 * `FACTION_IDS_V7`, so the frozen faction order, setup factions, and the
 * one-faction-per-seat rule are untouched; it is never a seat's faction.
 */
export const NEUTRAL_KIND_V7 = "NEUTRAL" as const;
/** A unit's kind: a seat faction, or the neutral registration. */
export type UnitKindV7 = FactionIdV7 | typeof NEUTRAL_KIND_V7;

/**
 * Section 8.2: the Giant Spider's stats. Its mechanical role is
 * `JUGGERNAUT` (every rule that names that role treats it as a big body:
 * immune to Mind Control, the Tractor Beam, and Shatter); it has `ATTACK`
 * only (no capture, Push, Pillage, or anything else), no Sight (it explores
 * nothing), and no cost.
 */
export const NEUTRAL_MONSTER_ROLE_RULE_V7: EffectiveRoleRuleV7 = deepFreeze({
  role: "JUGGERNAUT",
  label: "Giant Spider",
  tacticalRole: "MYTHIC",
  cost: null,
  maxHp: 24,
  attack2: 6,
  defense2: 4,
  move: 1,
  range: 1,
  minimumRange: 1,
  sightRadius: 0,
  technology: null,
  mayUsePrimaryActionAfterMove: true,
  abilities: ["ATTACK"],
});

/**
 * Section 8.3: the Giant Spider never advances after a kill and regenerates
 * only in the neutral turn (the `regeneration` field is the Troll's Start
 * Turn step, which a neutral unit never has, so it stays 0 here).
 */
export const NEUTRAL_MONSTER_ROLE_MECHANICS_V7: RoleMechanicsV7 = deepFreeze({
  ...ORIGINAL_ROLE_MECHANICS_V7.JUGGERNAUT,
  advancesAfterKill: false,
  buildsFieldDefense: false,
  // The giants' signatures (RULESET_7_GIANTS.md section 6.0, G3): the Giant
  // Spider shares the role and has none of them.
  crushDamage: 0,
  swallowMaxHp: 0,
  tossRange: 0,
  stompDamage: 0,
  trampleDamage: 0,
  glacialSmashHp: 0,
  siegeHammer: false,
  breakOffHp: 0,
});

/**
 * Round 2 (docs/product/RULESET_7_MAP_CURIOSITIES.md sections 25.2, 29.1,
 * and 32.3): the neutral registration by breed. A guard has its faction
 * role's stats with its Shield maximum added to its HP (a neutral unit has
 * no Shield) and may attack after its step; no Sight, no cost, no
 * technology, no capture, no Force Field, Bite, or Infect. Bigfoot never
 * attacks (Attack 0, range 0: it never retaliates either).
 */
export const NEUTRAL_ROLE_RULES_V7: Readonly<
  Record<NeutralBreedV7, EffectiveRoleRuleV7>
> = deepFreeze({
  GIANT_SPIDER: NEUTRAL_MONSTER_ROLE_RULE_V7,
  GRUNT: {
    role: "FIGHTER",
    label: "Grunt",
    tacticalRole: "LINE",
    cost: null,
    maxHp: 10,
    attack2: 4,
    defense2: 3,
    move: 1,
    range: 2,
    minimumRange: 1,
    sightRadius: 0,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK"],
  },
  RAY_GUNNER: {
    role: "MARKSMAN",
    label: "Ray Gunner",
    tacticalRole: "RANGED",
    cost: null,
    maxHp: 10,
    attack2: 6,
    defense2: 2,
    move: 1,
    range: 2,
    minimumRange: 1,
    sightRadius: 0,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "HEAT_RAY"],
  },
  SHIELD_PROJECTOR: {
    role: "GUARD",
    label: "Shield Projector",
    tacticalRole: "DEFENDER",
    cost: null,
    maxHp: 15,
    attack2: 3,
    defense2: 5,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 0,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK"],
  },
  ZOMBIE: {
    role: "GUARD",
    label: "Zombie",
    tacticalRole: "DEFENDER",
    cost: null,
    maxHp: 18,
    attack2: 4,
    defense2: 4,
    move: 1,
    range: 1,
    minimumRange: 1,
    sightRadius: 0,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK"],
  },
  BIGFOOT: {
    role: "RAIDER",
    label: "Bigfoot",
    tacticalRole: "SKIRMISHER",
    cost: null,
    maxHp: 15,
    attack2: 0,
    defense2: 4,
    move: 3,
    range: 0,
    minimumRange: 1,
    sightRadius: 0,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: [],
  },
  // The Cultists (`pulp_wars-mch9.6`, RULESET_7_CULTISTS.md section 6.4):
  // an Unbound daemon keeps its numbers and its stride and loses everything
  // a seat gave it: it attacks, and nothing else (no capture, no Boo!, no
  // Sight). Its role is its summoned role's mechanical role, and its name
  // says what it is: an "Unbound Horror".
  HORROR: {
    role: "KNIGHT",
    label: `Unbound ${CULT_SUMMONED_ROLE_RULES_V7.HORROR.label}`,
    tacticalRole: "BREAKTHROUGH",
    cost: null,
    maxHp: CULT_SUMMONED_ROLE_RULES_V7.HORROR.maxHp,
    attack2: CULT_SUMMONED_ROLE_RULES_V7.HORROR.attack2,
    defense2: CULT_SUMMONED_ROLE_RULES_V7.HORROR.defense2,
    move: CULT_SUMMONED_ROLE_RULES_V7.HORROR.move,
    range: CULT_SUMMONED_ROLE_RULES_V7.HORROR.range,
    minimumRange: CULT_SUMMONED_ROLE_RULES_V7.HORROR.minimumRange,
    sightRadius: 0,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "STRIDE"],
  },
  // The Herald (`pulp_wars-mch9.7`): this `role` is its mechanical role
  // (`SUMMONED_MECHANICAL_ROLES_V7.HERALD`, the big body's `JUGGERNAUT`, the
  // Giant Spider's: no Push, Swallow, or Shatter takes it). An Unbound
  // Herald's two attacks are `RAMPAGE_ATTACKS_V7`, and its attacks still
  // ignore fortification (Unstoppable is the body's rule); it does not
  // capture or Proclaim.
  HERALD: {
    role: "JUGGERNAUT",
    label: `Unbound ${CULT_SUMMONED_ROLE_RULES_V7.HERALD.label}`,
    tacticalRole: "MYTHIC",
    cost: null,
    maxHp: CULT_SUMMONED_ROLE_RULES_V7.HERALD.maxHp,
    attack2: CULT_SUMMONED_ROLE_RULES_V7.HERALD.attack2,
    defense2: CULT_SUMMONED_ROLE_RULES_V7.HERALD.defense2,
    move: CULT_SUMMONED_ROLE_RULES_V7.HERALD.move,
    range: CULT_SUMMONED_ROLE_RULES_V7.HERALD.range,
    minimumRange: CULT_SUMMONED_ROLE_RULES_V7.HERALD.minimumRange,
    sightRadius: 0,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "UNSTOPPABLE", "STRIDE"],
  },
  // The Tentacle (`pulp_wars-mch9.8`, section 9.3): wild from birth, rooted
  // (Move 0), no Sight. Its role is the big body's `JUGGERNAUT` (the Giant
  // Spider's: no Push, Swallow, Shatter, Knockback, or Bounce takes it). It
  // slaps (an ordinary attack) and Grabs.
  TENTACLE: {
    role: "JUGGERNAUT",
    label: CULT_SUMMONED_ROLE_RULES_V7.TENTACLE.label,
    tacticalRole: "MYTHIC",
    cost: null,
    maxHp: CULT_SUMMONED_ROLE_RULES_V7.TENTACLE.maxHp,
    attack2: CULT_SUMMONED_ROLE_RULES_V7.TENTACLE.attack2,
    defense2: CULT_SUMMONED_ROLE_RULES_V7.TENTACLE.defense2,
    move: CULT_SUMMONED_ROLE_RULES_V7.TENTACLE.move,
    range: CULT_SUMMONED_ROLE_RULES_V7.TENTACLE.range,
    minimumRange: CULT_SUMMONED_ROLE_RULES_V7.TENTACLE.minimumRange,
    sightRadius: 0,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "GRAB"],
  },
  // The Cult redesign (`pulp_wars-mch9.36`, section 7.3): an Unbound Imp
  // attacks and strides; it has no Brood and no Swarm (a seat's rules).
  IMP: {
    role: "RAIDER",
    label: `Unbound ${CULT_SUMMONED_ROLE_RULES_V7.IMP.label}`,
    tacticalRole: "SKIRMISHER",
    cost: null,
    maxHp: CULT_SUMMONED_ROLE_RULES_V7.IMP.maxHp,
    attack2: CULT_SUMMONED_ROLE_RULES_V7.IMP.attack2,
    defense2: CULT_SUMMONED_ROLE_RULES_V7.IMP.defense2,
    move: CULT_SUMMONED_ROLE_RULES_V7.IMP.move,
    range: CULT_SUMMONED_ROLE_RULES_V7.IMP.range,
    minimumRange: CULT_SUMMONED_ROLE_RULES_V7.IMP.minimumRange,
    sightRadius: 0,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "STRIDE"],
  },
  // The Cult redesign (`pulp_wars-mch9.37`, section 7.4): an Unbound
  // Gibbering Mass attacks, strides, and Drags every player's units beside
  // it; it has no Doorstep (a seat's rule).
  MASS: {
    role: "GUARD",
    label: `Unbound ${CULT_SUMMONED_ROLE_RULES_V7.MASS.label}`,
    tacticalRole: "DEFENDER",
    cost: null,
    maxHp: CULT_SUMMONED_ROLE_RULES_V7.MASS.maxHp,
    attack2: CULT_SUMMONED_ROLE_RULES_V7.MASS.attack2,
    defense2: CULT_SUMMONED_ROLE_RULES_V7.MASS.defense2,
    move: CULT_SUMMONED_ROLE_RULES_V7.MASS.move,
    range: CULT_SUMMONED_ROLE_RULES_V7.MASS.range,
    minimumRange: CULT_SUMMONED_ROLE_RULES_V7.MASS.minimumRange,
    sightRadius: 0,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK", "DRAG", "STRIDE"],
  },
  // Map curiosities round 3, bead B (`pulp_wars-737.21`,
  // RULESET_7_CURIOSITIES_ROUND_3.md section 8.2): the Sea Serpent, a
  // neutral unit afloat whose mechanical role is `BATTLESHIP`. It attacks
  // (after its move), and nothing else: no splash, Ram, Torpedo, Submerged,
  // Board, or Sight, no cost, and no technology.
  SEA_SERPENT: {
    role: "BATTLESHIP",
    label: "Sea Serpent",
    tacticalRole: "MYTHIC",
    cost: null,
    maxHp: 32,
    attack2: 7,
    defense2: 5,
    move: 2,
    range: 1,
    minimumRange: 1,
    sightRadius: 0,
    technology: null,
    mayUsePrimaryActionAfterMove: true,
    abilities: ["ATTACK"],
  },
});

/**
 * The Cultists (section 6.4, the rampage rule, and section 4.2, Ravage): the
 * attacks an Unbound daemon makes in one rampage: the Horror one, the Herald
 * two ("when Unbound, its rampage also has two attacks").
 */
export const RAMPAGE_ATTACKS_V7: Readonly<Record<DaemonBreedV7, number>> =
  deepFreeze({ HORROR: 1, HERALD: 2, IMP: 1, MASS: 1 });

/**
 * The Cult redesign (`pulp_wars-mch9.35`, RULESET_7_CULT_REDESIGN.md
 * section 9.2): an Unbound daemon goes first for a robed cultist this near
 * (Chebyshev); beyond it a cultist is just anyone.
 */
export const UNBOUND_CULTIST_REACH_V7 = 2 as const;

const NEUTRAL_GUARD_MECHANICS_V7 = {
  advancesAfterKill: false,
  buildsFieldDefense: false,
  shield: 0,
} as const;

/**
 * Round 2 (section 32.3): the engine mechanics by breed. No neutral unit
 * advances after a kill, builds Field Defense, or has a Shield. (The Ray
 * Gunner's carried `heatSink` so that it never Cooled, section 25.2; the
 * mechanic went with Cooling in the Martian strength pass, `pulp_wars-bxpj`,
 * 7r145: it fires at full power unmoved and at half power after any Move,
 * as before.)
 */
export const NEUTRAL_ROLE_MECHANICS_V7: Readonly<
  Record<NeutralBreedV7, RoleMechanicsV7>
> = deepFreeze({
  GIANT_SPIDER: NEUTRAL_MONSTER_ROLE_MECHANICS_V7,
  GRUNT: {
    ...ORIGINAL_ROLE_MECHANICS_V7.FIGHTER,
    ...NEUTRAL_GUARD_MECHANICS_V7,
  },
  RAY_GUNNER: {
    ...ORIGINAL_ROLE_MECHANICS_V7.MARKSMAN,
    ...NEUTRAL_GUARD_MECHANICS_V7,
  },
  SHIELD_PROJECTOR: {
    ...ORIGINAL_ROLE_MECHANICS_V7.GUARD,
    ...NEUTRAL_GUARD_MECHANICS_V7,
  },
  ZOMBIE: {
    ...ORIGINAL_ROLE_MECHANICS_V7.GUARD,
    ...NEUTRAL_GUARD_MECHANICS_V7,
  },
  BIGFOOT: {
    ...ORIGINAL_ROLE_MECHANICS_V7.RAIDER,
    ...NEUTRAL_GUARD_MECHANICS_V7,
  },
  // The Cultists (section 6.4): an Unbound daemon still strides, and like
  // every neutral unit takes no status and never rises. The Cult redesign
  // (`pulp_wars-mch9.35`, section 9.1): it advances after a kill (never
  // before), onto a tile the rampage walk enters. Full-strength risings
  // (`pulp_wars-1uof`, 7r139): no construct (it was until then): it is
  // wailed and leaves a Grave like the Giant Spider.
  HORROR: {
    ...ORIGINAL_ROLE_MECHANICS_V7.KNIGHT,
    ...NEUTRAL_GUARD_MECHANICS_V7,
    advancesAfterKill: true,
    construct: false,
    movementMode: CULT_SUMMONED_ROLE_RULES_V7.HORROR.movementMode,
  },
  // `pulp_wars-mch9.7`: the Herald's own mechanics (it has no Shield as it
  // is, and advances after a kill since `pulp_wars-mch9.35`); the rampage
  // counts its attacks itself.
  HERALD: HERALD_ROLE_MECHANICS_V7,
  // `pulp_wars-mch9.8` (section 9.3): the Tentacle is no living thing (a
  // construct: a limb of the Deep rather than a body, so it leaves no Grave;
  // the daemons stopped being constructs at 7r139, `pulp_wars-1uof`) and is
  // rooted: nothing shoves it.
  TENTACLE: {
    ...NEUTRAL_MONSTER_ROLE_MECHANICS_V7,
    construct: true,
    immovable: true,
  },
  // The Cult redesign (`pulp_wars-mch9.36`): an Unbound Imp keeps its
  // body's mechanics (it advances after a kill, onto a tile the rampage
  // walk enters).
  IMP: IMP_ROLE_MECHANICS_V7,
  // The Cult redesign (`pulp_wars-mch9.37`): an Unbound Gibbering Mass
  // keeps its body's mechanics (it never advances, and nothing moves it).
  MASS: MASS_ROLE_MECHANICS_V7,
  // Map curiosities round 3, bead B (section 8.2): the Sea Serpent is a
  // living sea beast (`seaBeast`: never a `BOARD` target) with none of the
  // Battleship's splash; it never advances. Nothing moves it because it is
  // neutral (the displacement and shove rules).
  SEA_SERPENT: {
    ...ORIGINAL_ROLE_MECHANICS_V7.BATTLESHIP,
    ...NEUTRAL_GUARD_MECHANICS_V7,
    splash: false,
    seaBeast: true,
  },
});

/** Section 8.1: the faction-wide rules of the neutral registration. */
export const NEUTRAL_FACTION_RULES_V7: FactionRulesV7 = deepFreeze({
  restless: false,
  cityCapacityBonus: 0,
  gangUpMaximum: 0,
  treasureUnitRole: "KNIGHT",
  snow: false,
  ledger: false,
});

/** The display name of the neutral registration (no seat ever has it). */
export const NEUTRAL_DISPLAY_NAME_V7 = "Wilds";

/**
 * The faction-wide rules of a unit's kind (`unitFactionV7`) or of a seat's
 * faction; the neutral kind has every rule off.
 */
export function factionRulesV7(faction: UnitKindV7): FactionRulesV7 {
  if (faction === NEUTRAL_KIND_V7) return NEUTRAL_FACTION_RULES_V7;
  const rules = Object.hasOwn(FACTION_RULES_V7, faction)
    ? FACTION_RULES_V7[faction]
    : undefined;
  if (rules === undefined)
    throw new RangeError(`Unknown v7 faction: ${String(faction)}`);
  return rules;
}

/**
 * City unit capacity (revision 17 section 5.1): `level + 1`, +1 with
 * Planning, +1 Warrens when the current owner's faction is Goblin, and
 * (revision 20 section 4.1) +1 with Nesting, the technology capability
 * `nestingCityCapacityBonus` that only the Dinosaur tree grants. Every term
 * is read live from the city's current owner. Every capacity surface
 * (training, Egg laying, treasure placement, previews, the city panel, and
 * the Normal AI) uses this formula.
 */
/** Tuning 4: how many Barracks rewards a city's reward history holds. */
export function cityBarracksV7(city: {
  readonly rewards?: readonly { readonly reward: string }[];
}): number {
  return (city.rewards ?? []).filter((record) => record.reward === "BARRACKS")
    .length;
}

/**
 * Whether a city's reward history may hold `reward` for `level`: the
 * rewards the ladder offers now (`rewardCandidatesForLevelV7`) and those
 * it offered before the reward ladder rework (`pulp_wars-zypi`), so a
 * history that holds an older record (a level-2 Survey, a level-3 Militia,
 * a level-4 `TREASURY_6` or Barracks, a level-5+ Barracks) still parses
 * and keeps its effect. A pending choice must list the current candidates.
 */
export function cityRewardRecordMatchesLevelV7(
  reward: string,
  level: number,
): boolean {
  return level === 2
    ? reward === "STOCKPILE" || reward === "MILITIA" || reward === "SURVEY"
    : level === 3
      ? reward === "SURVEY" || reward === "WALLS" || reward === "MILITIA"
      : level === 4
        ? reward === "BOOM" ||
          reward === "ECONOMIC_MIRACLE" ||
          reward === "TREASURY_6" ||
          reward === "BARRACKS"
        : level >= REWARD_UNIT_LEVEL_V7 &&
          (reward === "JUGGERNAUT" ||
            reward === "TREASURY" ||
            reward === "BARRACKS");
}

/**
 * The candidate list a level's reward choice offers (reward-ID order;
 * `rewardCandidatesForLevelV7` in `src/engine/v7/economy.ts` returns it),
 * or null below level 2. The reward ladder rework (`pulp_wars-zypi`).
 */
export function cityRewardCandidatesV7(
  level: number,
): readonly string[] | null {
  return level === 2
    ? ["STOCKPILE", "MILITIA"]
    : level === 3
      ? ["SURVEY", "WALLS"]
      : level === 4
        ? ["BOOM", "ECONOMIC_MIRACLE"]
        : level >= REWARD_UNIT_LEVEL_V7
          ? ["JUGGERNAUT", "TREASURY"]
          : null;
}

/**
 * `pulp_wars-zypi`: the income Coins a city's Economic Miracle rewards add
 * (`ECONOMIC_MIRACLE_COINS_V7` each). Part of the city's income like its
 * level term, so a besieged city pays none of it.
 */
export function cityEconomicMiracleIncomeV7(city: {
  readonly rewards?: readonly { readonly reward: string }[];
}): number {
  return (
    (city.rewards ?? []).filter(
      (record) => record.reward === "ECONOMIC_MIRACLE",
    ).length * ECONOMIC_MIRACLE_COINS_V7
  );
}

export function cityUnitCapacityForV7(
  level: number,
  ownerResearchedTechs: readonly string[],
  ownerFaction: FactionIdV7,
  // Tuning 4 (`pulp_wars-w49.3`): the city's Barracks rewards
  // ({@link cityBarracksV7}), each one more unit.
  barracks = 0,
): number {
  return (
    level +
    1 +
    barracks * BARRACKS_CAPACITY_V7 +
    (ownerResearchedTechs.includes("PLANNING") ? 1 : 0) +
    factionRulesV7(ownerFaction).cityCapacityBonus +
    (ownerResearchedTechs.length === 0
      ? 0
      : technologyCapabilitiesV7(
          ownerResearchedTechs as readonly TechnologyIdV7[],
          ownerFaction,
        ).nestingCityCapacityBonus)
  );
}

/**
 * Revision 13: Graves exist exactly in matches whose setup includes an UNDEAD
 * seat. The property is fixed at setup and survives Undead elimination.
 */
export function gravesEnabledV7(setup: {
  readonly factions: readonly FactionIdV7[];
}): boolean {
  return setup.factions.includes("UNDEAD");
}

export const RULESET_7 = deepFreeze({
  id: RULESET_7_ID,
  version: 7 as const,
  // Early economy tweak (`pulp_wars-if6`, `pulp-wars-poc-7r41`): 3 (5
  // before). With the first Start Turn's income of 2 a first turn has 5
  // Coins: the free opening research and two harvests, and no unit.
  startingCoins: 3 as const,
  factionTrees: FACTION_TREES_V7,
});

/**
 * Revision 16 (economy deflation, `pulp_wars-4gc`): a technology of tier `t`
 * costs `base + step * (C - 1)` Coins, `C` being the researcher's owned city
 * count. Tier 1 is `5 + 1(C - 1)` (unchanged); tier 2 `7 + 3(C - 1)` (was
 * `7 + 2(C - 1)`); tier 3 `12 + 5(C - 1)` (was `9 + 3(C - 1)`).
 *
 * Early economy tweak (`pulp_wars-if6`, `pulp-wars-poc-7r41`): the tier 3
 * base is 9 (12 before), so the one-city costs read 5 / 7 / 9. The per-city
 * steps are unchanged: tier 3 is `9 + 5(C - 1)`.
 *
 * Tuning 1 (`pulp_wars-w49.3`, `pulp-wars-poc-7r47`): the per-city steps
 * are 1 / 2 / 2 (1 / 3 / 5 before), so tier 2 is `7 + 2(C - 1)` and tier 3
 * `9 + 2(C - 1)`; the bases are unchanged.
 *
 * Tuning 4 replaced the city count by the technologies owned; tuning 6
 * (`pulp_wars-w49.6`, `pulp-wars-poc-7r49`) made that step 1 a technology:
 * a technology of tier `t` costs `5 / 7 / 9 + (T - 1)`, `T` being the
 * technologies the researcher already owns.
 *
 * The economy rejig (`pulp_wars-w49.16`, `pulp-wars-poc-7r54`,
 * docs/product/RULESET_7_ECONOMY_REJIG.md): the price is per city again and
 * the technologies owned no longer enter it. A technology of tier `t`
 * costs `5 / 7 / 9 + (1 / 2 / 3) * (C - 1)`, `C` being the cities the
 * researcher owns when it researches. There is no rule against holding
 * fewer cities to pay less (the user: "a fine strategic choice and self
 * limiting").
 *
 * Flatter tier bases (`pulp_wars-w49.40`, `pulp-wars-poc-7r83`; the user,
 * 2026-10-13, "I wanna see how it plays"): the bases are 5 / 6 / 7 (5 / 7 /
 * 9 before), so a technology of tier `t` costs
 * `5 / 6 / 7 + (1 / 2 / 3) * (C - 1)`. The per-city steps and the free
 * opening research are unchanged.
 */
export const TECHNOLOGY_RESEARCH_COST_V7: Readonly<
  Record<1 | 2 | 3, { readonly base: number; readonly step: number }>
> = deepFreeze({
  // Tuning 4 (`pulp_wars-w49.3`): `step` is per technology the player
  // already owns beyond its first (2 for every tier); it was per city the
  // player owned beyond its first (1 / 2 / 2). The city count no longer
  // enters the price.
  // Tuning 6 (`pulp_wars-w49.6`, `pulp-wars-poc-7r49`): the step is 1 for
  // every tier (2 before). At 2 a tenth technology cost 23 to 27 Coins and
  // neither the hand player nor the Normal AI reached its tier-3 units
  // before round 28.
  // The economy rejig (`pulp_wars-w49.16`, 7r54): `step` is per city the
  // player owns beyond its first, 1 / 2 / 3 by tier. It was per technology
  // owned beyond the first (1 for every tier) from tuning 4 to 7r53.
  // Flatter tier bases (`pulp_wars-w49.40`, 7r81): the bases are 5 / 6 / 7
  // (5 / 7 / 9 before); the steps are unchanged.
  1: { base: 5, step: 1 },
  2: { base: 6, step: 2 },
  3: { base: 7, step: 3 },
});

/**
 * The price of a technology of `tier` for a player that owns
 * `ownedCityCount` cities (the free opener is
 * {@link playerTechnologyResearchCostV7}): the tier's base plus the tier's
 * step for each owned city beyond the first. A count below 1 prices as 1.
 */
export function technologyResearchCostV7(
  tier: 1 | 2 | 3,
  ownedCityCount: number,
): number {
  if (
    ![1, 2, 3].includes(tier) ||
    !Number.isSafeInteger(ownedCityCount) ||
    ownedCityCount < 0
  )
    throw new RangeError("INVALID_CITY_COUNT");
  const { base, step } = TECHNOLOGY_RESEARCH_COST_V7[tier];
  const value =
    BigInt(base) + BigInt(step) * BigInt(Math.max(0, ownedCityCount - 1));
  if (value > BigInt(Number.MAX_SAFE_INTEGER))
    throw new RangeError("INTEGER_OVERFLOW");
  return Number(value);
}

/**
 * Revision 12 free opening research: while a player has researched no
 * technology, any offered tier-1 technology costs 0 Coins. Afterward the
 * ordinary tier formula applies. The economy rejig (7r54):
 * `researchedTechCount` decides the free opener only; the price follows
 * `ownedCityCount`. Callers pass {@link researchedBeyondStartV7}, so a
 * faction's starting technologies (the Cult's, 7r152) do not use it up.
 */
export function playerTechnologyResearchCostV7(
  tier: 1 | 2 | 3,
  researchedTechCount: number,
  ownedCityCount: number,
): number {
  const ordinary = technologyResearchCostV7(tier, ownedCityCount);
  return tier === 1 && researchedTechCount === 0 ? 0 : ordinary;
}

/**
 * The Cult buff (`pulp_wars-k1li`, 7r152): how many of `researchedTechs`
 * are not among the starting technologies of `faction`'s tree. The free
 * opener applies while this is 0, so a Cult seat that starts with
 * Leadership still has its free tier-1 technology. (A
 * mission seat's own list counts the same way: a technology the faction
 * starts with never uses the opener up.)
 */
export function researchedBeyondStartV7(
  faction: FactionIdV7,
  researchedTechs: readonly string[],
): number {
  const start: readonly string[] = factionTreeV7(faction).startingTechIds;
  let count = 0;
  for (const tech of researchedTechs) if (!start.includes(tech)) count += 1;
  return count;
}

/** Resources masked in public observation until the listed technology. */
export const RESOURCE_REVEAL_TECHNOLOGY_V7: Readonly<
  Partial<Record<ResourceIdV7, TechnologyIdV7>>
> = deepFreeze({ FERTILE_GROUND: "GATHERING", ORE: "DRILL" });

export function isResourceRevealedV7(
  resource: ResourceIdV7,
  researchedTechs: readonly string[],
): boolean {
  const required = RESOURCE_REVEAL_TECHNOLOGY_V7[resource];
  return required === undefined || researchedTechs.includes(required);
}

/** The role rule of one faction's registration; the faction is mandatory. */
export function effectiveRoleRuleV7(
  roleId: UnitRoleIdV7,
  faction: FactionIdV7,
): EffectiveRoleRuleV7 {
  const rule = factionTreeV7(faction).roleRules[roleId];
  if (rule === undefined)
    throw new RangeError(`Unknown v7 role for ${faction}: ${String(roleId)}`);
  return rule;
}

/**
 * Tuning 1 (`pulp_wars-w49.3`, `pulp-wars-poc-7r47`): the role of the unit a
 * treasure chest gives a seat of `faction` in `round`. It is the faction's
 * `treasureUnitRole`, except that before round
 * `TREASURE_TIER_3_UNIT_FIRST_ROUND_V7` a role unlocked by a tier 3
 * technology (the Human Knight, the Undead Vampire, the Goblin Scrap Buggy)
 * is replaced by the faction's `RAIDER`-role unit (Raider, Ghoul, Wolf
 * Rider), the role the five other factions' chests always give.
 */
export function treasureUnitRoleForRoundV7(
  faction: FactionIdV7,
  round: number,
): UnitRoleIdV7 {
  const role = factionRulesV7(faction).treasureUnitRole;
  if (round >= TREASURE_TIER_3_UNIT_FIRST_ROUND_V7) return role;
  const tree = factionTreeV7(faction);
  const technology = tree.roleRules[role].technology;
  const tier =
    technology === null
      ? null
      : (tree.nodes.find((node) => node.id === technology)?.tier ?? null);
  return tier === 3 ? TREASURE_EARLY_UNIT_ROLE_V7 : role;
}

/** Engine-only role mechanics of one faction's registration. */
export function roleMechanicsV7(
  roleId: UnitRoleIdV7,
  faction: FactionIdV7,
): RoleMechanicsV7 {
  const result = factionTreeV7(faction).roleMechanics[roleId];
  if (result === undefined)
    throw new RangeError(`Unknown v7 role for ${faction}: ${String(roleId)}`);
  return result;
}

/**
 * The Mind Control revision (docs/product/RULESET_7_MIND_CONTROL.md section
 * 2.1): the part of a `mindControlled` entry the kind resolver reads. The
 * state's and the view's entries both carry it.
 */
export interface MindControlKindEntryV7 {
  readonly unitId: number;
  readonly originalOwnerId: PlayerId;
}

/**
 * Anything that lists players with their bound faction and the
 * mind-controlled units (state or view). `mindControlled` is required so
 * that every synthesized roster states explicitly which units it resolves
 * (the compile-time half of the kind-reader audit, section 2.2).
 */
export interface FactionRosterV7 {
  readonly players: readonly {
    readonly id: PlayerId;
    readonly faction: FactionIdV7;
  }[];
  readonly mindControlled: readonly MindControlKindEntryV7[];
  /**
   * Map curiosities round 2 (section 32.3): the breed of every neutral unit
   * (its `monsters` entry), which the kind resolvers read. A roster without
   * it (setup, role-level reads, and the partial rosters of chains) resolves
   * a neutral unit's breed from its role and maximum HP, which state
   * parsing pins per breed (`neutralBreedOfV7`).
   */
  readonly monsters?: readonly NeutralBreedEntryV7[];
}

/** Round 2 (section 32.3): the breed facts the kind resolvers read. */
export interface NeutralBreedEntryV7 {
  readonly unitId: number;
  readonly breed: NeutralBreedV7;
}

/** The unit facts the kind resolver reads: its ID and its controller. */
export interface UnitKindRefV7 {
  readonly id: number;
  readonly ownerId: PlayerId;
}

/** A roster with no mind-controlled unit (setup, role-level previews). */
export function seatRosterV7(
  players: FactionRosterV7["players"],
): FactionRosterV7 {
  return { players, mindControlled: [] };
}

/** The faction a seat is bound to (its research, production, and economy). */
/**
 * `pulp_wars-2yc.79`: the factions of the last frozen player list asked
 * about, by id (the first player of each id, as `find` reads it). A frozen
 * list of frozen players cannot change, so its answers never go stale; any
 * other list is searched every time.
 */
let factionMemoPlayers: FactionRosterV7["players"] | null = null;
let factionMemo: ReadonlyMap<PlayerId, FactionIdV7> | null = null;

function factionMemoOfV7(
  players: FactionRosterV7["players"],
): ReadonlyMap<PlayerId, FactionIdV7> | null {
  if (players === factionMemoPlayers) return factionMemo;
  factionMemoPlayers = players;
  factionMemo = null;
  if (
    Object.isFrozen(players) &&
    players.every((player) => Object.isFrozen(player))
  ) {
    const memo = new Map<PlayerId, FactionIdV7>();
    for (const player of players)
      if (!memo.has(player.id)) memo.set(player.id, player.faction);
    factionMemo = memo;
  }
  return factionMemo;
}

export function playerFactionV7(
  roster: Pick<FactionRosterV7, "players">,
  playerId: PlayerId,
): FactionIdV7 {
  // NaN is never a player id; `find` and a Map would disagree on it.
  if (playerId === playerId) {
    const memo = factionMemoOfV7(roster.players);
    if (memo !== null) {
      const faction = memo.get(playerId);
      if (faction === undefined) throw new RangeError("INVALID_STATE");
      return faction;
    }
  }
  const player = roster.players.find((candidate) => candidate.id === playerId);
  if (player === undefined) throw new RangeError("INVALID_STATE");
  return player.faction;
}

/**
 * The Mind Control revision (section 2): THE kind resolver. A unit's kind
 * is the faction of its `mindControlled` entry's `originalOwnerId` while it
 * is controlled, else its owner's (its controller's). It decides the
 * label, art, cost, stats, abilities, role mechanics, and every body rule
 * of the unit; the controller (`ownerId`) decides everything seat-level.
 * With an empty list it equals `playerFactionV7(roster, unit.ownerId)`.
 */
export function unitFactionV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7,
): UnitKindV7 {
  // Map curiosities (section 8.1): a neutral unit's kind is the neutral
  // registration (it is never mind-controlled).
  if (unit.ownerId === NEUTRAL_OWNER_ID_V7) return NEUTRAL_KIND_V7;
  const controlled = roster.mindControlled;
  if (controlled.length > 0) {
    // A plain loop: this runs for every unit rule the AI and queries read.
    for (const entry of controlled)
      if (entry.unitId === unit.id)
        return playerFactionV7(roster, entry.originalOwnerId);
  }
  return playerFactionV7(roster, unit.ownerId);
}

/**
 * The Mind Control revision (section 2.2): whether the unit is
 * mind-controlled (it has a `mindControlled` entry).
 */
export function isMindControlledV7(
  roster: Pick<FactionRosterV7, "mindControlled">,
  unitId: number,
): boolean {
  const controlled = roster.mindControlled;
  if (controlled.length > 0)
    for (const entry of controlled) if (entry.unitId === unitId) return true;
  return false;
}

/**
 * The Mind Control revision (section 5.2): the unit-level technology of a
 * unit: its controller's research (`controllerResearchedTechs`) read
 * through its kind's tree. Seat-level unlocks keep reading the controller's
 * own capabilities.
 */
export function unitCapabilitiesV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7,
  controllerResearchedTechs: readonly TechnologyIdV7[],
): TechnologyCapabilitiesV7 {
  const kind = unitFactionV7(roster, unit);
  // Map curiosities (section 8.1): a neutral unit has no technology.
  if (kind === NEUTRAL_KIND_V7) return neutralCapabilitiesV7();
  return technologyCapabilitiesV7(controllerResearchedTechs, kind);
}

/**
 * Map curiosities (section 8.1): the technology capabilities of the empty
 * technology list (no researched technology unlocks anything, whatever the
 * tree), which a neutral unit always has.
 */
export function neutralCapabilitiesV7(): TechnologyCapabilitiesV7 {
  return technologyCapabilitiesV7([], "ORIGINAL");
}

/**
 * Map curiosities (section 10.5): the researched technologies of a unit's
 * controller: the player's own list, or the empty list for the neutral
 * owner. Every reader of "the owner's technology" for a unit that may be
 * neutral goes through this helper; it throws for any other unknown ID.
 */
export function ownerResearchedTechsV7(
  roster: {
    readonly players: readonly {
      readonly id: PlayerId;
      readonly researchedTechs: readonly TechnologyIdV7[];
    }[];
  },
  ownerId: PlayerId,
): readonly TechnologyIdV7[] {
  if (ownerId === NEUTRAL_OWNER_ID_V7) return [];
  const player = roster.players.find((candidate) => candidate.id === ownerId);
  if (player === undefined) throw new RangeError("INVALID_STATE");
  return player.researchedTechs;
}

/**
 * The Mind Control revision (section 5.1 ruling 3): the abilities whose
 * result is a new unit (or a controlled unit), which a mind-controlled unit
 * never has: Raise Dead, Infect, Bite, Hatch, Assemble, Mind Control, and
 * tunnel riding. The Steam Mole's `TUNNEL` stays (it tunnels alone). The
 * Candy revision (section 12.5): Re-bake. The Cultists (`pulp_wars-mch9.4`):
 * and the abilities that pay Favour (Sacrifice and Seize), which need a
 * Cult seat. Bolder abilities (7r99): Swallow, Break Off, Drowned Crew, and
 * Offerings to the Deep.
 */
export const MIND_CONTROLLED_LOST_ABILITIES_V7: readonly UnitRoleAbilityV7[] =
  deepFreeze([
    "RAISE_DEAD",
    "INFECT",
    "BITE",
    "HATCH",
    "ASSEMBLE",
    "MIND_CONTROL",
    "RIDES_TUNNEL",
    "REBAKE",
    // The Cultists (docs/product/RULESET_7_CULTISTS.md section 13.1):
    // Favour needs a Cult seat. A mind-controlled Summoner neither
    // Sacrifices nor Seizes.
    "SACRIFICE",
    "SEIZE",
    // `pulp_wars-mch9.5` (section 13.1): Summon, Channel, and Anchor need a
    // Cult seat too. Behold! and Boo! are unit tricks and follow the unit.
    "SUMMON",
    "CHANNEL",
    "ANCHOR",
    // `pulp_wars-mch9.7` (section 7.1): rituals need a Cult seat. (The
    // Great Summoning is led by `SUMMON`, lost above.)
    "STARFALL",
    // `pulp_wars-mch9.8` (section 13.1): calling a Tentacle calls on the
    // Ancient Ones, so it needs a Cult seat. Ribbit, Switcheroo, and
    // Pamphlets are unit tricks and follow the unit.
    "TENTACLE",
    // The Cult redesign (`pulp_wars-mch9.34`, section 8.2): joining a
    // chant is a ritual's, so it needs a Cult seat.
    "JOIN_CHANT",
    // Bolder abilities (`pulp_wars-w49.42`, 7r99): a Brain takes any
    // adjacent unit, giants and ships included, so the giant signatures and
    // naval rules that make a unit or pay Favour are lost under control
    // too: Swallow (a digested victim raises a Zombie of the holder's seat),
    // Break Off (Gingerbread Men), Drowned Crew (a Ghost Ship), and
    // Offerings to the Deep (Favour needs a Cult seat).
    "SWALLOW",
    "BREAK_OFF",
    "DROWNED_CREW",
    "DEEP_OFFERING",
  ]);

const CONTROLLED_ROLE_RULES_V7 = new WeakMap<
  EffectiveRoleRuleV7,
  EffectiveRoleRuleV7
>();

/**
 * Resolves a unit's role rule through its kind (`unitFactionV7`). A
 * mind-controlled unit's rule is its kind's without
 * {@link MIND_CONTROLLED_LOST_ABILITIES_V7}, so every "may it use this
 * ability" read (commands, the public query, passive rules such as Infect
 * and Bite) refuses them in one place.
 */
export function unitRoleRuleV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7 & { readonly role: UnitRoleIdV7 } & SummonedUnitRefV7,
): EffectiveRoleRuleV7 {
  // The Cultists (`pulp_wars-mch9.5`): a summoned unit's own registration,
  // while a seat commands it (an Unbound one is neutral: `pulp_wars-mch9.6`).
  if (unit.summoned !== undefined && unit.ownerId !== NEUTRAL_OWNER_ID_V7)
    return summonedUnitRoleRuleV7(unit.summoned);
  const kind = unitFactionV7(roster, unit);
  // Map curiosities (section 8.1; round 2, section 32.3): the neutral
  // registration of the unit's breed.
  if (kind === NEUTRAL_KIND_V7)
    return NEUTRAL_ROLE_RULES_V7[neutralBreedOfV7(roster, unit)];
  const rule = effectiveRoleRuleV7(unit.role, kind);
  if (!isMindControlledV7(roster, unit.id)) return rule;
  const cached = CONTROLLED_ROLE_RULES_V7.get(rule);
  if (cached !== undefined) return cached;
  const controlled: EffectiveRoleRuleV7 = deepFreeze({
    ...rule,
    abilities: rule.abilities.filter(
      (ability) => !MIND_CONTROLLED_LOST_ABILITIES_V7.includes(ability),
    ),
  });
  CONTROLLED_ROLE_RULES_V7.set(rule, controlled);
  return controlled;
}

/** Resolves a unit's engine mechanics through its kind. */
export function unitRoleMechanicsV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7 & { readonly role: UnitRoleIdV7 } & SummonedUnitRefV7,
): RoleMechanicsV7 {
  if (unit.summoned !== undefined && unit.ownerId !== NEUTRAL_OWNER_ID_V7)
    return summonedUnitRoleMechanicsV7(unit.summoned);
  const kind = unitFactionV7(roster, unit);
  if (kind === NEUTRAL_KIND_V7)
    return NEUTRAL_ROLE_MECHANICS_V7[neutralBreedOfV7(roster, unit)];
  return roleMechanicsV7(unit.role, kind);
}

/**
 * Map curiosities (section 8.1; round 2, section 32.3): the breed of a
 * neutral unit, read from its `monsters` entry in the roster. A roster
 * without the entry (a partial roster, or a unit that died earlier in the
 * same command) falls back to the breed of the unit's mechanical role (a
 * `GUARD` by its maximum HP: the Zombie's 18, else the Shield Projector),
 * which is exact because state parsing pins each breed's role and maximum
 * HP; a role no breed has is an invalid state.
 */
export function neutralBreedOfV7(
  roster: Pick<FactionRosterV7, "monsters">,
  unit: {
    readonly id: number;
    readonly role: UnitRoleIdV7;
    readonly maxHp?: number;
  } & SummonedUnitRefV7,
): NeutralBreedV7 {
  // The Cultists (`pulp_wars-mch9.6`, section 6.4): an Unbound daemon names
  // its breed itself (its summoned role), whatever the roster holds.
  // `pulp_wars-mch9.8` (section 9.3): so does a Tentacle.
  if (
    unit.summoned === "HORROR" ||
    unit.summoned === "HERALD" ||
    unit.summoned === "TENTACLE" ||
    unit.summoned === "IMP" ||
    unit.summoned === "MASS"
  )
    return unit.summoned;
  if (roster.monsters !== undefined && roster.monsters.length > 0) {
    const entry = roster.monsters.find(
      (candidate) => candidate.unitId === unit.id,
    );
    if (entry !== undefined) return entry.breed;
  }
  switch (unit.role) {
    case "JUGGERNAUT":
      return unit.maxHp === NEUTRAL_ROLE_RULES_V7.HERALD.maxHp
        ? "HERALD"
        : "GIANT_SPIDER";
    case "KNIGHT":
      return "HORROR";
    case "FIGHTER":
      return "GRUNT";
    case "MARKSMAN":
      return "RAY_GUNNER";
    case "GUARD":
      // The Cult redesign (`pulp_wars-mch9.37`): an Unbound Gibbering Mass
      // is a `GUARD` of the Mass's 30 HP.
      return unit.maxHp === NEUTRAL_ROLE_RULES_V7.ZOMBIE.maxHp
        ? "ZOMBIE"
        : unit.maxHp === NEUTRAL_ROLE_RULES_V7.MASS.maxHp
          ? "MASS"
          : "SHIELD_PROJECTOR";
    case "RAIDER":
      // The Cult redesign (`pulp_wars-mch9.36`): an Unbound Imp is a
      // `RAIDER` of the Imp's 6 HP.
      return unit.maxHp === NEUTRAL_ROLE_RULES_V7.IMP.maxHp ? "IMP" : "BIGFOOT";
    // Map curiosities round 3, bead B (section 8.2): the Sea Serpent.
    case "BATTLESHIP":
      return "SEA_SERPENT";
    default:
      throw new RangeError(`Unknown v7 neutral role: ${String(unit.role)}`);
  }
}

/**
 * Map curiosities (section 8.1): the role rule of the Giant Spider, whose
 * mechanical role is `JUGGERNAUT`; any other role is an invalid state. Kept
 * for the Spider's readers; every unit read goes through `unitRoleRuleV7`.
 */
export function neutralRoleRuleV7(roleId: UnitRoleIdV7): EffectiveRoleRuleV7 {
  if (roleId !== NEUTRAL_MONSTER_ROLE_RULE_V7.role)
    throw new RangeError(`Unknown v7 neutral role: ${String(roleId)}`);
  return NEUTRAL_MONSTER_ROLE_RULE_V7;
}

/**
 * A role-level read with no unit (training, production rows, previews of a
 * unit not yet built): the role rule under the seat's own faction.
 */
export function seatRoleRuleV7(
  roster: Pick<FactionRosterV7, "players">,
  ownerId: PlayerId,
  role: UnitRoleIdV7,
): EffectiveRoleRuleV7 {
  return effectiveRoleRuleV7(role, playerFactionV7(roster, ownerId));
}

/** The role-level engine mechanics under the seat's own faction. */
export function seatRoleMechanicsV7(
  roster: Pick<FactionRosterV7, "players">,
  ownerId: PlayerId,
  role: UnitRoleIdV7,
): RoleMechanicsV7 {
  return roleMechanicsV7(role, playerFactionV7(roster, ownerId));
}

/**
 * The Frozen facts the Frozen helpers read (canonical state and public view
 * alike): the roster and the Ice Folk `frozen` side list.
 */
export interface FrozenLookupV7 extends FactionRosterV7 {
  readonly frozen?: readonly {
    readonly unitId: number;
  }[];
}

/**
 * Ice Folk Freeze (`pulp_wars-w49.37`, docs/product/RULESET_7_CURRENT.md
 * section 21.2): whether the unit is Frozen (it has a `frozen` entry). A
 * Frozen unit cannot move or use any action and does not retaliate. It is
 * false for every unit of a match without an Ice Folk seat.
 */
export function unitIsFrozenV7(
  lookup: FrozenLookupV7,
  unit: { readonly id: number },
): boolean {
  const frozen = lookup.frozen;
  if (frozen === undefined || frozen.length === 0) return false;
  return frozen.some((entry) => entry.unitId === unit.id);
}

/**
 * THE single "may this unit use a primary action after moving" rule (the
 * Ice Folk revision, section 21.3): its role rule's
 * `mayUsePrimaryActionAfterMove`, and it is not Frozen. Every read of the
 * role flag for a concrete unit goes through this helper; role-level reads
 * (production values, role tables) keep the role flag. A source audit in
 * `tests/unit/ruleset-v7-ice-folk-helpers.test.ts` pins the call sites.
 */
export function unitMayActAfterMoveV7(
  lookup: FrozenLookupV7,
  unit: {
    readonly id: number;
    readonly ownerId: PlayerId;
    readonly role: UnitRoleIdV7;
  },
): boolean {
  return (
    unitRoleRuleV7(lookup, unit).mayUsePrimaryActionAfterMove &&
    !unitIsFrozenV7(lookup, unit)
  );
}

/**
 * Whether a primary action is refused because the unit has moved this turn
 * (the activation flag `moved`, an interrupted Move included) and may not act
 * after moving ({@link unitMayActAfterMoveV7}).
 */
export function primaryActionBlockedAfterMoveV7(
  lookup: FrozenLookupV7,
  unit: {
    readonly id: number;
    readonly ownerId: PlayerId;
    readonly role: UnitRoleIdV7;
    readonly activation: { readonly moved: boolean };
  },
): boolean {
  return unit.activation.moved && !unitMayActAfterMoveV7(lookup, unit);
}

/** Kills a unit needs before it may be promoted (once). */
export const PROMOTION_KILLS_V7 = 3;
/**
 * Maximum HP a Promotion adds. Revision 20 section 5: the promoted unit is
 * also fully healed (its HP becomes the new maximum).
 */
export const PROMOTION_HP_V7 = 5;
/** Revision 19 section 6.2: an Egg has 6 HP (10 when laid with Nesting). */
export const EGG_HP_V7 = 6;
/** Revision 19 section 6.2: an Egg's fixed Defense 1 in half-units. */
export const EGG_DEFENSE2_V7 = 2;
/** Revision 19 section 5.2: kills needed for Big (stage 1) and Alpha (2). */
export const GROWTH_KILLS_V7: readonly [number, number] = deepFreeze([1, 3]);
/** Revision 19 section 5.2: maximum and current HP added by each stage. */
export const GROWTH_HP_V7 = 4;
/** Revision 19 section 5.2: an Alpha's extra Attack in half-units. */
export const ALPHA_ATTACK2_V7 = 2;
/**
 * Revision 20 Charge!: the most tiles of a Move that count as run-up. The
 * Dinosaur pass (`pulp_wars-w49.15`, 7r53): with Wallbreaker; without it
 * one tile counts (`RUN_UP_BASE_TILES_V7`).
 */
export const RUN_UP_MAXIMUM_TILES_V7 = 2;
/** The Dinosaur pass (7r53): the run-up tiles without Wallbreaker. */
export const RUN_UP_BASE_TILES_V7 = 1;

/** The unit facts the revision-20 Charge! helpers read. */
export interface LinebreakerUnitFactsV7 {
  readonly id: number;
  readonly ownerId: PlayerId;
  readonly role: UnitRoleIdV7;
  readonly form: UnitFormV7;
  readonly activation: {
    readonly moved: boolean;
    readonly movedPathLength: number;
    readonly attacksUsed: number;
  };
}

/**
 * Revision 20 Charge! (section 2.2): whether an `ATTACK` by this unit is a
 * Charge (a land-form unit whose role has `LINEBREAKER`).
 */
export function attackIsChargeV7(
  roster: FactionRosterV7,
  unit: Pick<LinebreakerUnitFactsV7, "id" | "ownerId" | "role" | "form">,
): boolean {
  return (
    unit.form === "LAND" &&
    unitRoleRuleV7(roster, unit).abilities.includes("LINEBREAKER")
  );
}

/**
 * The Dinosaur pass (`pulp_wars-w49.15`, 7r53): the most tiles of a Move
 * that count as this unit's run-up: 1, or 2 when its controller's research
 * grants Wallbreaker in the unit's own tree.
 */
export function chargeRunUpMaximumTilesV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7,
  ownerResearchedTechs: readonly TechnologyIdV7[],
): number {
  return unitCapabilitiesV7(roster, unit, ownerResearchedTechs).runUpTiles;
}

/**
 * Revision 20 Charge! run-up: the tiles that count for the unit's next
 * attack this turn: `min(maximum, movedPathLength)` when it moved and has
 * not attacked, otherwise 0, `maximum` being
 * `chargeRunUpMaximumTilesV7` of its controller's research (the Dinosaur
 * pass, 7r53: 1, or 2 with Wallbreaker). `plannedPathLength` replaces the
 * activation's own path length (an attack after a planned Move).
 */
export function chargeRunUpTilesV7(
  roster: FactionRosterV7,
  unit: LinebreakerUnitFactsV7,
  ownerResearchedTechs: readonly TechnologyIdV7[],
  plannedPathLength?: number,
): number {
  if (!attackIsChargeV7(roster, unit)) return 0;
  const length =
    plannedPathLength ??
    (unit.activation.moved && unit.activation.attacksUsed === 0
      ? unit.activation.movedPathLength
      : 0);
  return Math.max(
    0,
    Math.min(
      chargeRunUpMaximumTilesV7(roster, unit, ownerResearchedTechs),
      length,
    ),
  );
}

/** The `attack2` a Charge! gains from its run-up (0 for any other attack). */
export function chargeRunUpAttack2V7(
  roster: FactionRosterV7,
  unit: LinebreakerUnitFactsV7,
  ownerResearchedTechs: readonly TechnologyIdV7[],
  plannedPathLength?: number,
): number {
  return (
    chargeRunUpTilesV7(roster, unit, ownerResearchedTechs, plannedPathLength) *
    unitRoleMechanicsV7(roster, unit).runUpBonus2
  );
}

/**
 * The Undead pass, correction (`pulp_wars-w49.13`): whether an `ATTACK` by
 * a unit with this role rule plagues: the rule has `PLAGUE` and the
 * controller's researched technology grants `plague` in the unit's own
 * tree (Pestilence, the Undead `EXPLOSIVES`).
 */
export function attackPlaguesV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7,
  rule: Pick<EffectiveRoleRuleV7, "abilities">,
  ownerResearchedTechs: readonly TechnologyIdV7[],
): boolean {
  return (
    rule.abilities.includes("PLAGUE") &&
    unitCapabilitiesV7(roster, unit, ownerResearchedTechs).plague
  );
}

/**
 * Revision 20 Wallbreaker (section 4.2): whether an `ATTACK` by this unit
 * removes the defender's City Walls levels: a land-form growing unit whose
 * owner's researched technology grants `ignoresCityWalls`.
 */
export function attackIgnoresCityWallsV7(
  roster: FactionRosterV7,
  unit: Pick<DinosaurUnitFactsV7, "id" | "ownerId" | "role" | "form">,
  ownerResearchedTechs: readonly TechnologyIdV7[],
): boolean {
  return (
    unit.form === "LAND" &&
    unitGrowsV7(roster, unit) &&
    unitCapabilitiesV7(roster, unit, ownerResearchedTechs).ignoresCityWalls
  );
}

/** The growth stage a growing unit with `kills` has: 0, 1 (Big), 2 (Alpha). */
export function growthStageForKillsV7(kills: number): 0 | 1 | 2 {
  return kills >= GROWTH_KILLS_V7[1] ? 2 : kills >= GROWTH_KILLS_V7[0] ? 1 : 0;
}

/** The unit facts the revision-19 Dinosaur helpers read. */
export interface DinosaurUnitFactsV7 {
  readonly id: number;
  readonly ownerId: PlayerId;
  readonly role: UnitRoleIdV7;
  readonly form: UnitFormV7;
  readonly kills: number;
}

/**
 * Revision 19: whether the unit grows from kills instead of Promotion (its
 * role has `GROW` under its owner's registration and it is not an Egg).
 */
export function unitGrowsV7(
  roster: FactionRosterV7,
  unit: Pick<DinosaurUnitFactsV7, "id" | "ownerId" | "role" | "form">,
): boolean {
  return (
    unit.form !== "EGG" &&
    unitRoleRuleV7(roster, unit).abilities.includes("GROW")
  );
}

/** The growth stage of a growing unit, or null for a unit that never grows. */
export function unitGrowthStageV7(
  roster: FactionRosterV7,
  unit: DinosaurUnitFactsV7,
): 0 | 1 | 2 | null {
  return unitGrowsV7(roster, unit) ? growthStageForKillsV7(unit.kills) : null;
}

/** Alpha's `attack2` bonus on every attack the unit makes (0 otherwise). */
export function unitAlphaAttack2V7(
  roster: FactionRosterV7,
  unit: DinosaurUnitFactsV7,
): number {
  return unitGrowthStageV7(roster, unit) === 2 ? ALPHA_ATTACK2_V7 : 0;
}

/**
 * Revision 19 section 2.3: whether `role` is laid as an Egg, never trained,
 * under `faction`'s registration (the five trainable Dinosaur units).
 */
export function isEggLaidRoleV7(
  role: UnitRoleIdV7,
  faction: FactionIdV7,
): boolean {
  return roleMechanicsV7(role, faction).hatchTurns !== null;
}

/**
 * Revision 19 section 6.2: the maximum HP an Egg may have: the base Egg HP,
 * or the base plus the Nesting bonus of its owner's registration.
 */
export function eggMaxHpOptionsV7(faction: FactionIdV7): readonly number[] {
  const bonuses = new Set<number>([0]);
  for (const node of factionTreeV7(faction).nodes)
    for (const unlock of node.unlocks)
      if (unlock.kind === "NESTING") bonuses.add(unlock.eggHp);
  return [...bonuses].sort((a, b) => a - b).map((bonus) => EGG_HP_V7 + bonus);
}

/** The capacity slots a unit (or the unit inside an Egg) uses in its city. */
export function unitCapacitySlotsV7(
  roster: FactionRosterV7,
  unit: {
    readonly id: number;
    readonly ownerId: PlayerId;
    readonly role: UnitRoleIdV7;
  },
): number {
  return unitRoleMechanicsV7(roster, unit).capacitySlots;
}

/**
 * Revision 19 Armoured (section 8.2): one instance of `damage` before the cap
 * at current HP, reduced by the unit's armour to a minimum of 1 (0 and 1 are
 * unchanged). It applies in land form and while embarked, never to an Egg.
 * The Dwarf revision (section 10.2): then Plated caps the instance for a
 * land-form Plated unit (the Steam Tank); every hit, splash, Pierce, Sweep,
 * Wail, blast, bomb, eruption, and Plague damage goes through this helper.
 * `plated: false` leaves the cap out (headless telemetry only).
 */
export function armouredDamageV7(
  roster: FactionRosterV7,
  unit: {
    readonly id: number;
    readonly ownerId: PlayerId;
    readonly role: UnitRoleIdV7;
    readonly form: UnitFormV7;
  },
  damage: number,
  plated = true,
): number {
  if (unit.form === "EGG") return damage;
  const mechanics = unitRoleMechanicsV7(roster, unit);
  const reduction = mechanics.armourReduction;
  const armoured =
    reduction === 0 || damage < 2 ? damage : Math.max(1, damage - reduction);
  return plated && mechanics.plated !== null && unit.form === "LAND"
    ? Math.min(armoured, mechanics.plated)
    : armoured;
}

/**
 * The Goblin pass (`pulp_wars-w49.12`, 7r50): whether a unit's activation
 * allows a Kaboom. Ordinarily the unit has used no primary action and no
 * Ram continuation is waiting; with Crash (`kaboomAfterAttack`, the Scrap
 * Buggy) its attacks do not count, so it may Kaboom after attacking and
 * while a Ram continuation waits. A unit that Recovered, captured, or used
 * a special action never may.
 */
export function kaboomReadyV7(
  activation: {
    readonly attacked: boolean;
    readonly recovered: boolean;
    readonly captured: boolean;
    readonly specialActed: boolean;
    readonly overrunActive: boolean;
  },
  kaboomAfterAttack: boolean,
): boolean {
  if (activation.recovered || activation.captured || activation.specialActed)
    return false;
  return (
    kaboomAfterAttack || (!activation.attacked && !activation.overrunActive)
  );
}

/**
 * Why a unit with the `KABOOM` ability may not Kaboom where it stands, by
 * its form (current rules section 18.4, row "in land form"; themed naval
 * branches, docs/product/RULESET_7_NAVAL_FACTIONS.md section 3.3 G1,
 * `pulp_wars-5ti.16`, read it as "in land form, or in `NAVAL` form with
 * `fireRafts`"). Null in land form. An embarked unit (or any other form
 * that is not a ship) is `EMBARKED`; a ship whose kind's capabilities under
 * its controller lack `fireRafts` (Powder Kegs) needs `SEAMANSHIP`. The
 * reducer and the public command query
 * share it, so a Kaboom afloat is offered exactly when it is accepted.
 */
export function kaboomFormBlockV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7 & {
    readonly form: UnitFormV7;
    readonly at: { readonly x: number; readonly y: number };
  },
  controllerResearchedTechs: readonly TechnologyIdV7[],
):
  | { readonly code: "KABOOM_NOT_LEGAL"; readonly reason: "EMBARKED" }
  | { readonly code: "TECH_REQUIRED"; readonly tech: "SEAMANSHIP" }
  | null {
  if (unit.form === "LAND") return null;
  if (unit.form !== "NAVAL")
    return { code: "KABOOM_NOT_LEGAL", reason: "EMBARKED" };
  if (!unitCapabilitiesV7(roster, unit, controllerResearchedTechs).fireRafts)
    return { code: "TECH_REQUIRED", tech: "SEAMANSHIP" };
  return null;
}

/**
 * The Goblin pass (`pulp_wars-w49.12`, 7r50): Blast-proof. A land-form unit
 * whose kind's role mechanics say so (the Goblin Orc Brute) is not hit by
 * an explosion or by the splash of an attack on a unit next to it.
 */
export function unitIsBlastProofV7(
  roster: FactionRosterV7,
  unit: {
    readonly id: number;
    readonly ownerId: PlayerId;
    readonly role: UnitRoleIdV7;
    readonly form: UnitFormV7;
  },
): boolean {
  return unit.form === "LAND" && unitRoleMechanicsV7(roster, unit).blastProof;
}

/**
 * The Dwarf revision (section 10.2): whether Plated lowered one instance of
 * `damage` (after Armoured) to the unit.
 */
export function platedCapAppliesV7(
  roster: FactionRosterV7,
  unit: {
    readonly id: number;
    readonly ownerId: PlayerId;
    readonly role: UnitRoleIdV7;
    readonly form: UnitFormV7;
  },
  damage: number,
): boolean {
  if (unit.form !== "LAND") return false;
  const plated = unitRoleMechanicsV7(roster, unit).plated;
  if (plated === null) return false;
  const reduction = unitRoleMechanicsV7(roster, unit).armourReduction;
  const armoured =
    reduction === 0 || damage < 2 ? damage : Math.max(1, damage - reduction);
  return armoured > plated;
}

/** The Martian revision (section 5.4): a covered unit recharges to this. */
export const FORCE_FIELD_SHIELD_V7 = 4;
/**
 * The Martian revision (section 16.3): no Shield in the game exceeds this
 * value, so a hit of 5 always costs HP.
 */
export const SHIELD_CAP_V7 = 4;
/**
 * The Martian revision (section 8.2): Mind Control reach (Chebyshev). Bolder
 * abilities (`pulp_wars-w49.42`, 7r99): any adjacent unit, so 1 (it was 2,
 * and only for a wounded target with at most 6 HP; the HP limit is gone).
 */
export const MIND_CONTROL_RANGE_V7 = 1;
// The Martian strength pass (`pulp_wars-bxpj`, 7r145) retired
// `MIND_CONTROL_COOLDOWN_TURNS_V7` (2): a Brain may Mind Control every turn.
/**
 * The Martian revision (section 8.4): the Tractor Beam distance: the exact
 * distance of the Saucer's pull and the minimum of the Heavy Tractor Beam.
 */
export const TRACTOR_BEAM_RANGE_V7 = 2;
/** The Martian revision (section 8.4): the tiles a Tractor Beam pulls. */
export const TRACTOR_BEAM_PULL_V7 = 1;
/**
 * The Martian balance revision (section 5.3): the Heavy Tractor Beam (the
 * Mothership) reaches from `TRACTOR_BEAM_RANGE_V7` to this distance.
 */
export const HEAVY_TRACTOR_RANGE_V7 = 3;
/** The Martian balance revision (section 5.3): the most tiles it pulls. */
export const HEAVY_TRACTOR_PULL_V7 = 2;
/**
 * The Martian balance revision (section 5.1): a Beam Down carrier picks up
 * an own unit within this Chebyshev distance (or from an own city).
 */
export const BEAM_DOWN_PICKUP_RANGE_V7 = 2;
/**
 * `pulp_wars-eg3k` (7r146): the Mothership's Beam Down sets its passenger
 * (an own unit within `BEAM_DOWN_PICKUP_RANGE_V7` of it) down on a tile
 * within this Chebyshev distance of it (Mass Beam Down's reach, whose
 * `MASS_BEAM_DOWN_RANGE_V7` and `MASS_BEAM_DOWN_CAPACITY_V7` retired) ...
 */
export const MOTHERSHIP_BEAM_RANGE_V7 = 3;
/** ... one unit a beam, at most this many beams a turn. */
export const MOTHERSHIP_BEAMS_PER_TURN_V7 = 3;
/**
 * The Ice Folk balance revision (RULESET_7_BALANCE_MARTIAN_ICE.md section
 * 6.2): Snow cover is `x 1.25`. A Forest or Mountain stays
 * `TERRAIN_COVER_V7` (`x 1.5`) and wins on a snowy Forest or Mountain.
 */
export const SNOW_COVER_V7 = Object.freeze({
  numerator: 5,
  denominator: 4,
} as const);
/** The Forest and Mountain cover, `x 1.5`. */
export const TERRAIN_COVER_V7 = Object.freeze({
  numerator: 3,
  denominator: 2,
} as const);
/** No cover. */
export const NO_COVER_V7 = Object.freeze({
  numerator: 1,
  denominator: 1,
} as const);
/** A cover multiplier on the defender's Defense force. */
export type CoverBonusV7 =
  typeof NO_COVER_V7 | typeof SNOW_COVER_V7 | typeof TERRAIN_COVER_V7;

/**
 * THE cover multiplier of a defender that takes cover, shared by the combat
 * resolution, the public combat preview, Wail, the unit stats, and the AI
 * estimate: the terrain's `x 1.5` on a Forest or Mountain, else Snow cover
 * `x 1.25` (`snowCover`: an Ice Folk unit on Snow with no fortification of
 * its own, on any other terrain), else none. They are never added.
 */
export function coverBonusV7(
  terrainCover: boolean,
  snowCover: boolean,
): CoverBonusV7 {
  return terrainCover
    ? TERRAIN_COVER_V7
    : snowCover
      ? SNOW_COVER_V7
      : NO_COVER_V7;
}

/**
 * Tuning 3 (`pulp_wars-w49.3`): whether `ownerId`'s ground units have the
 * Forest cover (the `forestCover` capability of its technologies under its
 * own tree: a seat-level rule, like its Roads or its Commerce). The neutral
 * owner has no technology and keeps the cover.
 */
export function ownerHasForestCoverV7(
  roster: {
    readonly players: readonly {
      readonly id: PlayerId;
      readonly faction: FactionIdV7;
      readonly researchedTechs: readonly TechnologyIdV7[];
    }[];
  },
  ownerId: PlayerId,
): boolean {
  if (ownerId === NEUTRAL_OWNER_ID_V7) return true;
  const player = roster.players.find((candidate) => candidate.id === ownerId);
  if (player === undefined) throw new RangeError("INVALID_STATE");
  return technologyCapabilitiesV7(player.researchedTechs, player.faction)
    .forestCover;
}

/**
 * Whether the terrain gives the Forest and Mountain cover to a ground unit
 * whose owner has (`forestCover` true) or lacks the Forest cover technology.
 * Tuning 3 (`pulp_wars-w49.3`): a Mountain always does; a Forest does only
 * with the owner's `FOREST_COVER` capability (Forestry). The neutral owner
 * has no technology and keeps the Forest cover.
 */
export function terrainGivesCoverV7(
  terrain: string | null | undefined,
  forestCover: boolean,
): boolean {
  return terrain === "MOUNTAIN" || (terrain === "FOREST" && forestCover);
}

/** The Ice Folk revision (section 5.5): the Shatter threshold. */
export const SHATTER_HP_V7 = 3;
/** The Ice Folk revision (section 5.5): the Shatter threshold with Brittle. */
export const BRITTLE_SHATTER_HP_V7 = 4;
/**
 * Ice Folk Freeze (`pulp_wars-w49.37`): the Cold Snap reach (Chebyshev):
 * every adjacent tile (2 before). The one Freeze effect (`pulp_wars-xv0t`,
 * 7r133): the ring a Cold Snap or a Cold Wake freezes (the unit's own tile
 * excepted). (The Bolas and Frost Bolt reaches retired with them.)
 */
export const COLD_SNAP_RANGE_V7 = 1;
/**
 * The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): the HP an Ice Witch's
 * Snow Balm restores to each own unit around her (capped at its maximum).
 */
export const SNOW_BALM_HEAL_V7 = 3;
/**
 * The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): the reach of a Frost
 * Breath's freeze (Chebyshev) round its target: the 3x3 square.
 */
export const FROST_BREATH_FREEZE_RADIUS_V7 = 1;
/** Ice Folk Freeze: the farthest a Mammoth's Stampede goes (tiles). */
export const STAMPEDE_RANGE_V7 = 3;
/**
 * The nearest tile a Stampede may aim at (`pulp_wars-57lq`, 7r128): an
 * adjacent tile is only ever a Move (or an Attack), so a 1-tile charge is
 * not a Stampede.
 */
export const STAMPEDE_MIN_RANGE_V7 = 2;
/** Ice Folk Freeze: the fixed damage a Stampede deals each unit in its path. */
export const STAMPEDE_DAMAGE_V7 = 3;
/** The Ice Folk revision (section 6.3): the Blizzard radius (Chebyshev). */
export const BLIZZARD_RADIUS_V7 = 1;
/** The Ice Folk revision (section 6.6): the Deep Winter radius (Chebyshev). */
export const DEEP_WINTER_RADIUS_V7 = 2;
/** The Ice Folk revision (section 6.6): Recover in own territory. */
export const DEEP_WINTER_RECOVER_V7 = 6;
/** The Ice Folk revision (section 7.2): the Rockfall `attack2`. */
export const ROCKFALL_ATTACK2_V7 = 3;
/** The Ice Folk revision (section 7.4): the Cold Blood `attack2` bonus. */
export const COLD_BLOOD_BONUS2_V7 = 1;

/** The Dwarf revision (section 5.4): the eruption of a surfacing Mole. */
export const ERUPTION_DAMAGE_V7 = 2;
/** The Dwarf revision (section 5.4): the eruption with Blasting Charges. */
export const BLASTING_ERUPTION_DAMAGE_V7 = 3;
/** The Dwarf revision (section 6.2): the bombing-run reach (Chebyshev). */
export const BOMB_RANGE_V7 = 2;
/**
 * The Dwarf revision (section 6.3): the fixed bomb; 6 since the Gyrocopter
 * pass (`pulp_wars-w49.44`, `pulp-wars-poc-7r102`; 5 before, 4 decided).
 */
export const BOMB_DAMAGE_V7 = 6;
/** The Dwarf revision (section 6.3): the bomb with Dive (6 before 7r102). */
export const DIVE_BOMB_DAMAGE_V7 = 7;
/** The Dwarf revision (section 8): Dig In reach from an own city center. */
export const DIG_IN_RADIUS_V7 = 1;
/**
 * The Dwarf revision (section 9.2): the Coins an Assemble costs; 2 since
 * `pulp_wars-o2g8` (`pulp-wars-poc-7r122`; 4 before), 1 with a producing
 * Forge in the Engineer's home city, so it undercuts training a Gunner (3).
 */
export const ASSEMBLE_COST_V7 = 2;
/**
 * The Ledger (`pulp_wars-v0uy`, 7r155): the whole Attack every land-form
 * attack of a Dwarf seat gains against a unit that owes it a blood debt, and
 * the damage its bombs and eruptions gain.
 */
export const BLOOD_DEBT_ATTACK_V7 = 1;
/** The Ledger: the same bonus with Compound Interest. */
export const COMPOUND_INTEREST_ATTACK_V7 = 2;
/** The Ledger: the Coins Compound Interest adds to each debt collected. */
export const COMPOUND_INTEREST_COINS_V7 = 2;
/** The Ledger: the debt for a unit without a price (the Brass Titan). */
export const BLOOD_DEBT_FREE_UNIT_COINS_V7 = 10;
/**
 * Dwarf crowd control (`pulp_wars-w49.33`): the Coins a Barricade costs; 1
 * since `pulp_wars-cln2` (3 before).
 */
export const BARRICADE_COST_V7 = 1;
/** Dwarf crowd control: a Barricade's HP (and maximum HP). */
export const BARRICADE_HP_V7 = 10;
/** Dwarf crowd control: a Barricade's Defense in half-points (Defense 2). */
export const BARRICADE_DEFENSE2_V7 = 4;
/** Dwarf crowd control: the standing Barricades a player may have. */
export const BARRICADE_CAP_V7 = 4;

/**
 * The naval branch (section 4.2): a ship can be boarded at
 * `floor(maxHp / BOARDING_HP_DIVISOR_V7)` HP or less.
 */
export const BOARDING_HP_DIVISOR_V7 = 3;
/** The naval branch (section 5.4): Harbours, per active Port or Shipyard. */
export const HARBOUR_POPULATION_V7 = 1;

/**
 * The naval branch (section 4.2): the HP at or below which a ship of
 * `maxHp` can be boarded (Patrol Boat 3, Submarine 4, Battleship 8).
 */
export function boardableAtV7(maxHp: number): number {
  return Math.floor(maxHp / BOARDING_HP_DIVISOR_V7);
}

/**
 * The naval branch (section 4.2): the HP of a boarded prize (the prize crew
 * patches it up to one above the boarding line).
 */
export function boardedHpV7(maxHp: number): number {
  return boardableAtV7(maxHp) + 1;
}

/**
 * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section 2
 * rule 5, `pulp_wars-5ti.16`): a prize under its new flag. A boarded ship's
 * kind follows its new owner, so its maximum HP becomes its new kind's role
 * maximum (plus `PROMOTION_HP_V7` for a veteran) and its HP
 * `boardedHpV7` of that maximum. Where both rosters are the Human one this
 * is the old rule (the maximum is kept).
 */
export function boardedPrizeHpV7(
  newOwnerFaction: FactionIdV7,
  prize: { readonly role: UnitRoleIdV7; readonly veteran: boolean },
): { readonly maxHp: number; readonly hp: number } {
  const maxHp =
    effectiveRoleRuleV7(prize.role, newOwnerFaction).maxHp +
    (prize.veteran ? PROMOTION_HP_V7 : 0);
  return { maxHp, hp: boardedHpV7(maxHp) };
}

/**
 * Themed naval branches (section 2 rule 6): whether a sea beast forbids the
 * Board of `target` by a ship of `boarderOwnerId`. A role whose mechanics,
 * under the target's kind, have `seaBeast` is never boarded, and a seat
 * whose own `SUBMARINE` role is a sea beast never boards a
 * `SUBMARINE`-role ship (a captured hull cannot turn into an animal). Both
 * are `BOARD_NOT_LEGAL { reason: "TARGET_IMMUNE" }`. False for every
 * roster today.
 */
export function boardSeaBeastBlockedV7(
  roster: FactionRosterV7,
  boarderOwnerId: PlayerId,
  target: UnitKindRefV7 & { readonly role: UnitRoleIdV7 } & SummonedUnitRefV7,
): boolean {
  if (unitRoleMechanicsV7(roster, target).seaBeast) return true;
  return (
    target.role === "SUBMARINE" &&
    roleMechanicsV7("SUBMARINE", playerFactionV7(roster, boarderOwnerId))
      .seaBeast
  );
}

/**
 * Themed naval branches, the Drowned Fleet
 * (docs/product/RULESET_7_NAVAL_FACTIONS.md section 4.3 U1,
 * `pulp_wars-5ti.17`): the HP of a Ghost Ship risen by Drowned Crews (of
 * the Undead Patrol Boat's 10).
 */
export const DROWNED_CREW_HP_V7 = 5;

/**
 * Drowned Crews, the killer's side: null unless `unit`'s role has the
 * `DROWNED_CREW` ability and its kind's capabilities under its controller
 * have `drownedCrews`; otherwise whether the controller may also raise a
 * Ghost Ship on Deep Water (Navigation: no seat owns a ship it could not
 * sail). The canonical reader passes the controller's research; the public
 * unit stats publish it (`drownedCrew`), so every preview is exact.
 */
export function drownedCrewOfV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7 & { readonly role: UnitRoleIdV7 } & SummonedUnitRefV7,
  controllerResearchedTechs: readonly TechnologyIdV7[],
): { readonly deepWater: boolean } | null {
  if (!unitRoleRuleV7(roster, unit).abilities.includes("DROWNED_CREW"))
    return null;
  if (!unitCapabilitiesV7(roster, unit, controllerResearchedTechs).drownedCrews)
    return null;
  return { deepWater: controllerResearchedTechs.includes("NAVIGATION") };
}

/**
 * Drowned Crews (section 4.3 U1): whether a kill by `killer` of `victim`
 * (by the `ATTACK` or by its retaliation) raises a Ghost Ship of the
 * killer's owner on the victim's tile. The killer is a ship (`NAVAL`) with
 * a Drowned Crew (`drownedCrewOfV7`), the victim a ship (`NAVAL`: an
 * embarked victim is a land unit and drowns) on Shallow Water, or on Deep
 * Water when the killer's owner has Navigation, and never on ice. Splash,
 * blasts, Wail, Plague, bombs, the crush, and a Tentacle never reach this
 * reader (it is the Infect step of a combat kill).
 */
export function drownedCrewRaisesV7(
  killer: {
    readonly form: UnitFormV7;
    readonly drownedCrew: { readonly deepWater: boolean } | null;
  },
  victim: { readonly form: UnitFormV7 },
  victimTerrain: string | undefined,
  victimOnIce: boolean,
): boolean {
  if (killer.form !== "NAVAL" || killer.drownedCrew === null) return false;
  if (victim.form !== "NAVAL" || victimOnIce) return false;
  return (
    victimTerrain === "SHALLOW_WATER" ||
    (victimTerrain === "DEEP_WATER" && killer.drownedCrew.deepWater)
  );
}

/**
 * Themed naval branches, Offerings to the Deep
 * (docs/product/RULESET_7_NAVAL_FACTIONS.md section 9.3 K1,
 * `pulp_wars-5ti.22`): a kill afloat pays `floor(value /
 * DEEP_OFFERING_DIVISOR_V7)` Favour (half the victim's value).
 */
export const DEEP_OFFERING_DIVISOR_V7 = 2;

/**
 * Offerings to the Deep, the killer's side: whether `unit`'s role has the
 * `DEEP_OFFERING` ability and its kind's capabilities under its controller
 * have `deepOfferings`. The canonical reader passes the controller's
 * research; a public reader of another seat's ship assumes it (private
 * research, as a hostile Ram is assumed).
 */
export function deepOfferingOfV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7 & { readonly role: UnitRoleIdV7 } & SummonedUnitRefV7,
  controllerResearchedTechs: readonly TechnologyIdV7[],
): boolean {
  return (
    unitRoleRuleV7(roster, unit).abilities.includes("DEEP_OFFERING") &&
    unitCapabilitiesV7(roster, unit, controllerResearchedTechs).deepOfferings
  );
}

/**
 * Offerings to the Deep (section 9.3 K1): the Favour a kill pays before the
 * cap. The killer is a ship (`NAVAL`) of a seat with Favour whose Offering
 * holds (`offering`, from `deepOfferingOfV7`); the victim a unit afloat
 * (`NAVAL` or `EMBARKED`) whose owner is hostile to the killer's (`hostile`)
 * and that is no summoned unit; it pays `floor(value /
 * DEEP_OFFERING_DIVISOR_V7)` of its value (`victimValue`, the Score's unit
 * value). Splash, blasts, Plague, a bomb, the crush, and a Tentacle never
 * reach this reader (it is read for an attack's or a retaliation's kill).
 */
export function deepOfferingAmountV7(
  killer: {
    readonly form: UnitFormV7;
    readonly offering: boolean;
    readonly hasFavour: boolean;
  },
  victim: {
    readonly form: UnitFormV7;
    readonly summoned?: SummonedRoleIdV7 | undefined;
  },
  hostile: boolean,
  victimValue: number,
): number {
  if (killer.form !== "NAVAL" || !killer.offering || !killer.hasFavour)
    return 0;
  if (victim.form !== "NAVAL" && victim.form !== "EMBARKED") return 0;
  if (victim.summoned !== undefined || !hostile) return 0;
  return Math.floor(victimValue / DEEP_OFFERING_DIVISOR_V7);
}

/**
 * The naval branch (section 5.4): THE live population of an active dock: a
 * Port gives 1 and a Shipyard 2, plus the owner's `harbourPopulation`
 * (Harbours). A blockaded dock gives 0 (the caller's rule).
 */
export function dockPopulationV7(
  improvement: "PORT" | "SHIPYARD",
  harbourPopulation: number,
): number {
  return (improvement === "SHIPYARD" ? 2 : 1) + harbourPopulation;
}

// (`ICE_CRACKS_THICK_V7`, Glacier's two Cracks, retired with thick ice:
// the naval branch rebuilt, `pulp_wars-tzk6`, 7r137. One Crack breaks any
// ice.)
/** The frozen sea redesign (section 2.6): the Fishing Hole's price. */
export const FISHING_HOLE_COST_V7 = 3;
/** The frozen sea redesign (section 2.6): the Fishing Hole's population. */
export const FISHING_HOLE_POPULATION_V7 = 1;
/**
 * The naval branch rebuilt (`pulp_wars-tzk6`, 7r137,
 * docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.4): the Ice
 * Fortress, Naval Engineering's upgrade of an active own Fishing Hole (one
 * per city, the Shipyard's twin): its price, its population (the hole's 1
 * and 1 more), the fortification levels it gives an own unit standing on
 * it, and the range it adds to a unit of range 2 or more standing on it.
 */
export const ICE_FORTRESS_COST_V7 = 5;
export const ICE_FORTRESS_POPULATION_V7 = 2;
export const ICE_FORTRESS_FORTIFICATION_LEVELS_V7 = 1;
export const ICE_FORTRESS_RANGE_BONUS_V7 = 1;
/**
 * The naval branch rebuilt (section 3.4): Under the Ice, the population
 * every Fishing Hole and Ice Fortress of the seat adds (the Harbours bonus
 * of the Fishing Holes; an active captured dock gets the Harbours bonus).
 */
export const UNDER_THE_ICE_POPULATION_V7 = 1;

/**
 * The naval branch rebuilt (section 3.4): whether an improvement is a
 * Fishing Hole: the hole itself or the Ice Fortress built on one, which
 * keeps everything the hole does (a Farm for the mills, the Workshop and the
 * Market, a dive node, a sea-link endpoint).
 */
export function isFishingHoleImprovementV7(
  improvement: ImprovementIdV7 | null | undefined,
): improvement is "FISHING_HOLE" | "ICE_FORTRESS" {
  return improvement === "FISHING_HOLE" || improvement === "ICE_FORTRESS";
}

/**
 * The naval branch rebuilt (section 3.4): the live population of a Fishing
 * Hole or an Ice Fortress of a seat with (`underTheIce`) or without Under
 * the Ice. Like a Farm's, it never depends on a blockade.
 */
export function holePopulationV7(
  improvement: "FISHING_HOLE" | "ICE_FORTRESS",
  underTheIce: boolean,
): number {
  return (
    (improvement === "ICE_FORTRESS"
      ? ICE_FORTRESS_POPULATION_V7
      : FISHING_HOLE_POPULATION_V7) +
    (underTheIce ? UNDER_THE_ICE_POPULATION_V7 : 0)
  );
}
// (`FREEZE_LINE_V7`, `LONG_FREEZE_LINE_V7`, and `WITCH_FREEZE_RADIUS_V7`
// retired with `FREEZE`: the one Freeze effect, `pulp_wars-xv0t`, 7r133,
// freezes the ring of `COLD_SNAP_RANGE_V7`.)
/** The frozen sea (section 8.11): Sea Dog for an Ice Folk seat. */
export const ICE_SEA_DOG_UNITS_V7 = 5;

/**
 * The frozen sea (section 8.3): anything that lists the ice tiles (a
 * canonical state, or a view with the ice on tiles its viewer has explored).
 */
export interface IceLookupV7 {
  readonly ice: readonly {
    readonly at: { readonly x: number; readonly y: number };
  }[];
}

/**
 * The frozen sea (section 8.3) `iceAtV7`: whether `at` is an ice tile of
 * the lookup. Always false in a match without an Ice Folk seat (the list is
 * empty).
 */
export function isIceAtV7(
  lookup: IceLookupV7,
  at: { readonly x: number; readonly y: number },
): boolean {
  const ice = lookup.ice;
  if (ice.length === 0) return false;
  return iceEntryIndexV7(ice).has(iceTileKeyV7(at));
}

/**
 * The frozen sea redesign (RULESET_7_ICE_REDESIGN.md section 2.14): the key
 * of a tile in `iceEntryIndexV7` (boards are far narrower than 2^16).
 */
export function iceTileKeyV7(at: {
  readonly x: number;
  readonly y: number;
}): number {
  return at.y * 65536 + at.x;
}

const ICE_ENTRY_INDEXES_V7 = new WeakMap<
  readonly unknown[],
  ReadonlyMap<number, unknown>
>();

/**
 * The frozen sea redesign (section 2.14): permanent ice may hold a few
 * hundred entries, so its reads go through an index of the (immutable)
 * list, built once per list: each entry by `iceTileKeyV7` of its tile.
 */
export function iceEntryIndexV7<
  T extends { readonly at: { readonly x: number; readonly y: number } },
>(ice: readonly T[]): ReadonlyMap<number, T> {
  const cached = ICE_ENTRY_INDEXES_V7.get(ice);
  if (cached !== undefined) return cached as ReadonlyMap<number, T>;
  const index = new Map<number, T>();
  for (const entry of ice) index.set(iceTileKeyV7(entry.at), entry);
  ICE_ENTRY_INDEXES_V7.set(ice, index);
  return index;
}

/** The unit facts the naval-branch helpers read (state and public units). */
export interface NavalBranchUnitFactsV7 {
  readonly id: number;
  readonly ownerId: PlayerId;
  readonly role: UnitRoleIdV7;
  readonly form: UnitFormV7;
}

/**
 * The naval branch (section 5.2): whether the unit is submerged (a
 * `NAVAL`-form unit whose role has `SUBMERGED`: the Submarine). An `ATTACK`
 * on it is legal only from Chebyshev distance 1. A Frozen Submarine stays
 * submerged, and an Ice Folk Orca stays submerged under ice (`pulp_wars-lf1r`,
 * 7r142).
 */
export function unitIsSubmergedV7(
  roster: FactionRosterV7,
  unit: NavalBranchUnitFactsV7 & {
    readonly at: { readonly x: number; readonly y: number };
  },
): boolean {
  return (
    unit.form === "NAVAL" &&
    unitRoleRuleV7(roster, unit).abilities.includes("SUBMERGED")
  );
}

/**
 * `pulp_wars-befg`: whether an `ATTACK` by this unit is a Whirl (a
 * land-form unit whose role has `ATTACK` and the mechanic `whirl`, the Dwarf
 * Whirligig): it hits every unit within 1 of the attacker at once, friend
 * and foe, and nothing answers it (current rules section 22.15).
 */
export function attackIsWhirlV7(
  roster: FactionRosterV7,
  attacker: NavalBranchUnitFactsV7,
): boolean {
  return (
    attacker.form === "LAND" &&
    unitRoleMechanicsV7(roster, attacker).whirl &&
    unitRoleRuleV7(roster, attacker).abilities.includes("ATTACK")
  );
}

/**
 * The naval branch (section 5.3): whether an `ATTACK` by this unit is a
 * torpedo (a `NAVAL`-form unit whose role has `TORPEDO`): it targets only
 * units afloat and draws no retaliation.
 */
export function attackIsTorpedoV7(
  roster: FactionRosterV7,
  attacker: NavalBranchUnitFactsV7,
): boolean {
  return (
    attacker.form === "NAVAL" &&
    unitRoleRuleV7(roster, attacker).abilities.includes("TORPEDO")
  );
}

/**
 * The naval branch (section 4.1): whether an `ATTACK` is a Ram: a
 * `NAVAL`-form attacker whose role has `RAM` and whose kind's capabilities
 * under its owner have `ram` (Seamanship), that has moved this turn (an
 * interrupted Move counts; `plannedMove` estimates an attack after a planned
 * Move), at Chebyshev distance 1, on a target afloat.
 */
export function attackIsRamV7(
  roster: FactionRosterV7,
  attacker: NavalBranchUnitFactsV7 & {
    readonly activation: { readonly moved: boolean };
  },
  target: {
    readonly form: UnitFormV7;
    readonly at: { readonly x: number; readonly y: number };
  },
  distance: number,
  attackerOwnerResearchedTechs: readonly TechnologyIdV7[],
  plannedMove = false,
): boolean {
  return (
    attacker.form === "NAVAL" &&
    distance === 1 &&
    (attacker.activation.moved || plannedMove) &&
    (target.form === "NAVAL" || target.form === "EMBARKED") &&
    unitRoleRuleV7(roster, attacker).abilities.includes("RAM") &&
    unitCapabilitiesV7(roster, attacker, attackerOwnerResearchedTechs).ram
  );
}

/**
 * Themed naval branches, the Horned Prow
 * (docs/product/RULESET_7_NAVAL_FACTIONS.md section 5.3 D1,
 * `pulp_wars-5ti.18`): the `attack2` a Ram (`attackIsRamV7`) by `attacker`
 * adds after a Move that entered `pathLength` tiles: the role mechanic
 * `ramRunUpBonus2` (the Dinosaur Dugout's 3) after `RAM_RUN_UP_TILES_V7` or
 * more, otherwise `RAM_BONUS2_V7`. An interrupted Move counts the tiles it
 * entered (the activation's `movedPathLength`); an estimate passes the
 * planned path's length.
 */
export function ramBonus2V7(
  roster: FactionRosterV7,
  attacker: UnitKindRefV7 & { readonly role: UnitRoleIdV7 } & SummonedUnitRefV7,
  pathLength: number,
): number {
  return pathLength >= RAM_RUN_UP_TILES_V7
    ? Math.max(
        RAM_BONUS2_V7,
        unitRoleMechanicsV7(roster, attacker).ramRunUpBonus2,
      )
    : RAM_BONUS2_V7;
}

/**
 * The most `attack2` a Ram by a ship of `role` under `faction` can add (its
 * run-up bonus when it has one). The threat estimate assumes it for a
 * hostile rammer, as it assumes the hostile Seamanship (private research).
 */
export function roleRamBonus2MaximumV7(
  role: UnitRoleIdV7,
  faction: FactionIdV7,
): number {
  return Math.max(RAM_BONUS2_V7, roleMechanicsV7(role, faction).ramRunUpBonus2);
}

/** The unit facts the Martian registry helpers read. */
export interface MartianUnitFactsV7 {
  readonly id: number;
  readonly ownerId: PlayerId;
  readonly role: UnitRoleIdV7;
  readonly form: UnitFormV7;
}

/** The movement mode of a unit's role under its owner's registration. */
export function unitMovementModeV7(
  roster: FactionRosterV7,
  unit: Pick<MartianUnitFactsV7, "id" | "ownerId" | "role">,
): MovementModeV7 {
  return unitRoleMechanicsV7(roster, unit).movementMode;
}

/**
 * The Martian revision (section 7.2): whether the unit currently flies (a
 * land-form unit whose role's movement mode is `FLY`). An embarked flyer is
 * an ordinary embarked unit.
 */
export function unitFliesV7(
  roster: FactionRosterV7,
  unit: MartianUnitFactsV7,
): boolean {
  return unit.form === "LAND" && unitMovementModeV7(roster, unit) === "FLY";
}

/**
 * The Ice Folk roster rework (`pulp_wars-s55m.4`, 7r125): whether a Move of
 * the unit may cross and end over Deep Water: its controller's Navigation
 * (`navigation`), or a land-form flyer whose role `fliesOverDeepWater` (the
 * Frost Wyrm, a body rule of its kind, so exact in every view). Shallow
 * Water needs neither for a flyer.
 */
export function unitDeepWaterMoveV7(
  roster: FactionRosterV7,
  unit: MartianUnitFactsV7,
  navigation: boolean,
  movementMode: MovementModeV7,
): boolean {
  return (
    navigation ||
    (unit.form === "LAND" &&
      movementMode === "FLY" &&
      unitRoleMechanicsV7(roster, unit).fliesOverDeepWater)
  );
}

/**
 * `pulp_wars-ke95`: whether a unit's kind can ever capture. Any unit can
 * capture (user direction 2026-10-09): every land role of every faction has
 * `CAPTURE`, flyers and the Prowling Sabretooth included; boats and the
 * neutral Giant Spider do not. Eggs, burrowed and embarked units are no
 * land-form unit on a center, so the capture rules refuse them. The Normal
 * AI picks its capturers with this.
 */
export function unitCanEverCaptureV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7 & { readonly role: UnitRoleIdV7 },
): boolean {
  return unitRoleRuleV7(roster, unit).abilities.includes("CAPTURE");
}

/** {@link unitCanEverCaptureV7} for a faction's role (training choices). */
export function roleCanEverCaptureV7(
  role: UnitRoleIdV7,
  faction: FactionIdV7,
): boolean {
  return effectiveRoleRuleV7(role, faction).abilities.includes("CAPTURE");
}

/**
 * Whether the unit gets terrain cover and fortification: a land-form unit
 * whose movement mode is `GROUND`. The Martian machines (walkers and flyers)
 * are tall and never get either (section 7.1).
 */
export function unitTakesCoverV7(
  roster: FactionRosterV7,
  unit: MartianUnitFactsV7,
): boolean {
  return unit.form === "LAND" && unitMovementModeV7(roster, unit) === "GROUND";
}

/**
 * The Martian revision (section 6.1): whether an `ATTACK` by this unit is a
 * heat ray (a land-form unit whose role has `HEAT_RAY`).
 */
export function attackIsRayV7(
  roster: FactionRosterV7,
  unit: MartianUnitFactsV7,
): boolean {
  return (
    unit.form === "LAND" &&
    unitRoleRuleV7(roster, unit).abilities.includes("HEAT_RAY")
  );
}

/** The role `attack2` of a ray at half power: half, rounded down. */
export function halfPowerAttack2V7(attack2: number): number {
  return Math.floor(attack2 / 2);
}

/**
 * THE shared "can this unit enter this terrain" rule (the Martian revision,
 * section 7 and concern 11; the Ice Folk revision section 7.1). Every rule
 * that asks whether a unit may stand on a tile goes through it: `MOVE`,
 * `DISEMBARK`, the advance after a kill, Push and Tractor Beam destinations,
 * Beam Down, reward displacement, and treasure-unit placement. `afloat` is
 * whether the unit is, or would be on that tile, a naval or embarked unit;
 * `mountainBorn` whether its role is Mountain-born in land form.
 *
 * - Grass and Forest: every land-form unit.
 * - Mountain: a land-form unit whose owner has Engineering, every walker
 *   and flyer (Stride and Flying need no Engineering), and every
 *   Mountain-born unit (the Ice Folk Yeti, Snow Golem, and Frost Giant).
 * - Shallow Water: afloat units only.
 * - Deep Water: afloat units whose owner has Navigation.
 *
 * - Rift (`pulp_wars-9s0.5`, docs/product/RULESET_7_RIFT.md): **flyers in
 *   land form only** (`!afloat && movementMode === "FLY"`). Walkers, foot
 *   units, Mountain-born units, Eggs, and afloat units may not; Stride is
 *   Forest, Mountain, and Shallow Water, nothing else (the Martian revision
 *   section 7.4).
 *
 * - Ice (the frozen sea, docs/product/RULESET_7_NAVAL_BRANCH.md section
 *   8.3; `ice`: the tile is a water tile with an ice entry): never entered
 *   by an afloat unit. Since `pulp_wars-y242` (7r132, "only the Ice Folk
 *   walk on ice") it is ground, whatever the depth and without Navigation
 *   or Engineering, only for a unit of the Ice Folk kind (`iceFolk`, a
 *   body rule of its kind, so a mind-controlled Ice Folk unit keeps it) and
 *   for a walker or flyer of any kind (movement mode `STRIDE` or `FLY`,
 *   never stopped by terrain); a ground unit of every other kind may not
 *   enter it, so for it ice is the water it is (it Cracks it instead). A
 *   caller that places something that may not stand on ice (an Egg, a
 *   reward or treasure unit, a rising, a mound) passes `ice: false`, so the
 *   tile stays water for it. The Ice Folk sea beasts (`pulp_wars-lf1r`,
 *   7r142): an afloat unit of the Ice Folk kind (`iceFolk`) swims on ice as
 *   on the water under it: Shallow ice always, Deep ice with Navigation
 *   (the Ice Folk Pack Ice), as for open water ({@link unitSailsIceV7}).
 *
 * Occupancy, settlement sites, territory, and exploration are not terrain
 * and stay with each caller.
 */
export function canEnterTerrainV7(input: {
  readonly terrain: TerrainIdV7;
  readonly movementMode: MovementModeV7;
  readonly afloat: boolean;
  readonly engineering: boolean;
  readonly navigation: boolean;
  readonly mountainBorn: boolean;
  readonly ice: boolean;
  /**
   * Whether the unit is of the Ice Folk kind (`unitKindWalksIceV7`). Read
   * only on ice; a caller that passes `ice: false` passes false.
   */
  readonly iceFolk: boolean;
}): boolean {
  if (
    input.ice &&
    (input.terrain === "SHALLOW_WATER" || input.terrain === "DEEP_WATER")
  )
    return input.afloat
      ? input.iceFolk && (input.terrain === "SHALLOW_WATER" || input.navigation)
      : input.iceFolk || input.movementMode !== "GROUND";
  switch (input.terrain) {
    case "GRASS":
    case "FOREST":
      return !input.afloat;
    case "MOUNTAIN":
      return (
        !input.afloat &&
        (input.engineering ||
          input.movementMode !== "GROUND" ||
          input.mountainBorn)
      );
    case "SHALLOW_WATER":
      return input.afloat;
    case "DEEP_WATER":
      return input.afloat && input.navigation;
    case "RIFT":
      return !input.afloat && input.movementMode === "FLY";
  }
}

/**
 * Section 8.7: whether the unit is of the Ice Folk kind (the `snow` rule of
 * its kind; a body rule, so a mind-controlled Ice Folk unit keeps it). Since
 * `pulp_wars-y242` (7r132, "only the Ice Folk walk on ice") a unit of any
 * other kind in movement mode `GROUND` never enters ice
 * (`canEnterTerrainV7`'s `iceFolk`; the slip before).
 */
export function unitKindWalksIceV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7,
): boolean {
  return factionRulesV7(unitFactionV7(roster, unit)).snow;
}

/**
 * Only the Ice Folk walk on ice (`pulp_wars-y242`, 7r132): whether the
 * unit, in land form, may stand on an ice tile: a unit of the Ice Folk kind
 * (any movement mode), or a walker or flyer of any kind. Every other unit
 * (a ground unit of the eight other factions, every unit afloat) may not,
 * and Cracks it instead ({@link unitCracksIceV7}).
 */
export function unitWalksOnIceV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7 & { readonly role: UnitRoleIdV7 } & SummonedUnitRefV7,
): boolean {
  return (
    unitKindWalksIceV7(roster, unit) ||
    unitRoleMechanicsV7(roster, unit).movementMode !== "GROUND"
  );
}

/**
 * The Ice Folk sea beasts (`pulp_wars-lf1r`, 7r142): whether the unit is an
 * Ice Folk unit afloat (the Narwhal Riders, the Iceberg, the Orca; a body
 * rule of its kind, so a mind-controlled one keeps it). It swims on ice as
 * on open water ({@link canEnterTerrainV7} with `afloat` and `iceFolk`),
 * never goes on land, never Glides, never dives, and never Cracks ice. No
 * other unit afloat ever enters ice.
 */
export function unitSailsIceV7(
  roster: FactionRosterV7,
  unit: UnitKindRefV7 & { readonly form: UnitFormV7 },
): boolean {
  return unit.form === "NAVAL" && unitKindWalksIceV7(roster, unit);
}

/**
 * Only the Ice Folk walk on ice (`pulp_wars-y242`, 7r132): whether a unit
 * the seat `ownerId` places now (a re-baked, tossed, broken-off, or reward
 * unit not on the board yet) is of the Ice Folk kind: the seat's faction.
 */
export function seatKindWalksIceV7(
  roster: Pick<FactionRosterV7, "players">,
  ownerId: PlayerId,
): boolean {
  return factionRulesV7(playerFactionV7(roster, ownerId)).snow;
}

/**
 * THE shared "does entering this tile end the Move" terrain rule (the Martian
 * revision section 7.1; the Ice Folk revision section 7.1). A walker or
 * flyer is never stopped by terrain. For a ground unit a Mountain ends the
 * Move unless the unit is Mountain-born, and a Forest unless the unit has
 * Forest freedom (Fieldcraft); a step along a Road edge (both ends usable
 * Road nodes for the mover) waives both.
 *
 * (The slip, a ground unit of another kind ending its Move on entering ice,
 * is gone with `pulp_wars-y242`, 7r132: such a unit never enters ice,
 * {@link canEnterTerrainV7}, so no ice tile stops a Move.)
 */
export function terrainStopsMoveV7(input: {
  readonly terrain: TerrainIdV7;
  readonly movementMode: MovementModeV7;
  readonly mountainBorn: boolean;
  readonly ignoresForest: boolean;
  readonly roadEdge: boolean;
}): boolean {
  if (input.movementMode !== "GROUND") return false;
  return (
    !input.roadEdge &&
    ((input.terrain === "MOUNTAIN" && !input.mountainBorn) ||
      (input.terrain === "FOREST" && !input.ignoresForest))
  );
}

/**
 * The Cult redesign (docs/product/RULESET_7_CULT_REDESIGN.md section 4.2,
 * `pulp_wars-mch9.31`): whether `faction` **fields** `role` at all: its tree
 * unlocks the role for training ({@link factionUnlocksRoleV7}), or it is the
 * reward giant every faction is given. False for a vacant slot: the Cult's
 * `KNIGHT` and `SWORDSMAN` ({@link CULT_VACANT_ROLES_V7}) and the Ice Folk
 * ships. THE answer for every reader that lists a faction's roles (the
 * Gallery, the Showcase, the AI's training and research lists, mission
 * validation, the glossary).
 */
export function factionFieldsRoleV7(
  faction: FactionIdV7,
  role: UnitRoleIdV7,
): boolean {
  return role === "JUGGERNAUT" || factionUnlocksRoleV7(faction, role);
}

/**
 * Whether the tree of `faction` unlocks `role` for training (the Fighter is
 * always trainable). The frozen sea (naval branch section 8.11): the Ice
 * Folk tree unlocks no ship, so `TRAIN_NAVAL` is refused for an Ice Folk
 * seat whatever it researched.
 */
export function factionUnlocksRoleV7(
  faction: FactionIdV7,
  role: UnitRoleIdV7,
): boolean {
  return (
    role === "FIGHTER" ||
    factionTreeV7(faction).nodes.some((item) =>
      item.unlockedRoles.includes(role),
    )
  );
}

/**
 * The Ice Folk revision (section 7.1): whether the unit is Mountain-born now
 * (a land-form unit whose role is `mountainBorn` under its owner's
 * registration). An embarked or naval unit never is.
 */
export function unitIsMountainBornV7(
  roster: FactionRosterV7,
  unit: {
    readonly id: number;
    readonly ownerId: PlayerId;
    readonly role: UnitRoleIdV7;
    readonly form?: UnitFormV7;
  },
): boolean {
  return (
    (unit.form === undefined || unit.form === "LAND") &&
    unitRoleMechanicsV7(roster, unit).mountainBorn
  );
}

/**
 * The Ice Folk revision (section 7.1) `unitMayEnterMountainV7`: whether the
 * unit, in land form, may enter a Mountain: {@link canEnterTerrainV7} for a
 * Mountain with the unit's movement mode, Mountain-born, and `engineering`
 * (its owner's Engineering, or what the caller may assume about it).
 */
export function unitMayEnterMountainV7(
  roster: FactionRosterV7,
  unit: {
    readonly id: number;
    readonly ownerId: PlayerId;
    readonly role: UnitRoleIdV7;
  },
  engineering: boolean,
  movementMode: MovementModeV7 = unitMovementModeV7(roster, unit),
): boolean {
  return canEnterTerrainV7({
    terrain: "MOUNTAIN",
    movementMode,
    afloat: false,
    engineering,
    navigation: false,
    mountainBorn: unitRoleMechanicsV7(roster, unit).mountainBorn,
    ice: false,
    iceFolk: false,
  });
}

/**
 * The Martian revision (section 7.3): whether a LAND-form unit may step
 * onto a water tile inside a Move. A flyer crosses Shallow Water, and Deep
 * Water with Navigation; a walker crosses Shallow Water only; a foot unit
 * never does (it embarks at a Port). A Move that ends on such a tile
 * self-launches the machine there (it embarks).
 */
/**
 * The naval branch rebuilt (`pulp_wars-tzk6`, 7r137,
 * docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.4): whether the
 * unit swims: a land-form unit of the `GROUND` movement mode (`mode`, the
 * caller's) whose role mechanic `swims` is true (the Walrus; a body rule of
 * its kind, so exact in every view and kept under Mind Control).
 */
export function unitSwimsV7(
  roster: FactionRosterV7,
  unit: MartianUnitFactsV7,
  mode: MovementModeV7,
): boolean {
  return (
    unit.form === "LAND" &&
    mode === "GROUND" &&
    unitRoleMechanicsV7(roster, unit).swims
  );
}

/**
 * The naval branch rebuilt (section 3.4): whether a swimmer may enter an
 * open water tile (no ice; the caller checks that): any water but a dock (a
 * Port or Shipyard: a Walrus never enters a dock, so it never blockades,
 * embarks, or is trained at one). Deep Water also needs the mover's
 * Navigation (the Ice Folk Pack Ice), which the caller's own Deep Water
 * rule reads. A step onto water costs one point, as on land: a swimmer
 * never Glides on water.
 */
export function swimEntryV7(tile: {
  readonly terrain: TerrainIdV7;
  readonly improvement: ImprovementIdV7 | null;
}): boolean {
  return (
    (tile.terrain === "SHALLOW_WATER" || tile.terrain === "DEEP_WATER") &&
    tile.improvement !== "PORT" &&
    tile.improvement !== "SHIPYARD"
  );
}

/**
 * Whether a swimmer of `units` (any owner's Walrus) stands on `at`: no Port
 * is built there, for a swimmer never stands on a dock (see
 * {@link swimEntryV7}). `pulp_wars-h8v2`: the reducer and the public query
 * share it; an allied Walrus, or a mind-controlled one of the builder's own,
 * may swim in the builder's borders.
 */
export function swimmerOnTileV7<
  U extends MartianUnitFactsV7 & {
    readonly hp: number;
    readonly at: { readonly x: number; readonly y: number };
  },
>(
  roster: FactionRosterV7,
  units: readonly U[],
  at: { readonly x: number; readonly y: number },
): boolean {
  return units.some(
    (unit) =>
      unit.hp > 0 &&
      unit.at.x === at.x &&
      unit.at.y === at.y &&
      unitSwimsV7(roster, unit, unitMovementModeV7(roster, unit)),
  );
}

export function canCrossWaterV7(input: {
  readonly terrain: TerrainIdV7;
  readonly movementMode: MovementModeV7;
  readonly navigation: boolean;
}): boolean {
  if (input.terrain === "SHALLOW_WATER") return input.movementMode !== "GROUND";
  if (input.terrain === "DEEP_WATER")
    return input.movementMode === "FLY" && input.navigation;
  return false;
}

/**
 * Themed naval branches, Hover Pods (docs/product/RULESET_7_NAVAL_FACTIONS.md
 * section 6.3 M2, `pulp_wars-5ti.19`): whether a land-form unit of the
 * `GROUND` movement mode whose kind's capabilities under its controller
 * have `hoverPods` (`hoverPods`) may enter this tile as a hover launch:
 * the **last** step of an ordinary Move (`lastStep`), a single step (not a
 * hop), onto Shallow Water that is not ice and not a dock (Port or
 * Shipyard), known to the mover before the command (`known`). The launch
 * step costs a full point and ends the Move; the unit self-launches there.
 * A summoned unit, a unit of the Ice Folk kind, and a Bat Escape never
 * launch (they never embark). Occupancy is the caller's, as for every step.
 */
export function hoverLaunchAllowedV7(input: {
  readonly hoverPods: boolean;
  readonly movementMode: MovementModeV7;
  readonly form: UnitFormV7;
  readonly terrain: TerrainIdV7;
  readonly ice: boolean;
  readonly improvement: string | null;
  readonly lastStep: boolean;
  readonly hop: boolean;
  readonly known: boolean;
  readonly embarks: boolean;
}): boolean {
  return (
    input.hoverPods &&
    input.embarks &&
    input.form === "LAND" &&
    input.movementMode === "GROUND" &&
    input.terrain === "SHALLOW_WATER" &&
    !input.ice &&
    input.improvement !== "PORT" &&
    input.improvement !== "SHIPYARD" &&
    input.lastStep &&
    !input.hop &&
    input.known
  );
}

/**
 * The Tunnel's row 6 (current rules section 22.2) with Sea Tunnels
 * (docs/product/RULESET_7_NAVAL_FACTIONS.md section 7.3 W2,
 * `pulp_wars-5ti.20`): whether a tile the actor has explored may lie on a
 * Mole's underground step sequence after its first tile and before `to`.
 * Land (Grass, Forest, Mountain, or Rift: a tile with a biome) always; with
 * `seaTunnels` (the Mole's kind's capabilities under its controller) also
 * Shallow Water that is not ice. Deep Water and ice never. The destination
 * and the rider's tile are tunnel tiles (land), checked by the caller.
 * Shared by the reducer and the public command query, so a tunnel under
 * water is offered exactly when it is accepted.
 */
export function seaTunnelPassableV7(input: {
  readonly seaTunnels: boolean;
  readonly land: boolean;
  readonly terrain: TerrainIdV7;
  readonly ice: boolean;
}): boolean {
  if (input.land) return true;
  return input.seaTunnels && input.terrain === "SHALLOW_WATER" && !input.ice;
}

/**
 * Whether a unit that avoids foreign sites (`unitAvoidsForeignSitesV7`: a
 * Dwarf rider on its surfacing turn) may END a Move, land, or be placed on a
 * tile with this settlement state: never on a neutral village center or on
 * the center of a city it does not own. The Martian revision (section 7.2)
 * applied it to every flyer until any unit could capture (`pulp_wars-ke95`).
 */
export function flyerMayStandOnSiteV7(
  site: "CAPITAL" | "VILLAGE" | "CITY" | null,
  cityOwnerId: PlayerId | null,
  unitOwnerId: PlayerId,
): boolean {
  return site === null || cityOwnerId === unitOwnerId;
}

/** The unit facts Rally eligibility reads (state units and public units). */
export interface RallyUnitV7 {
  readonly id: number;
  readonly ownerId: PlayerId;
  readonly role: UnitRoleIdV7;
  readonly form: UnitFormV7;
  readonly at: { readonly x: number; readonly y: number };
  readonly hp: number;
  readonly activation: { readonly inspired: boolean; readonly moved: boolean };
}

/**
 * The roster plus the Berserk units of the turn (`pulp_wars-w49.35`): a
 * state, or a player's view (whose list names visible units only). The
 * list is optional, like `BerserkLookupV7`'s: a view captured before it
 * existed has no Berserk unit.
 */
export interface RallyLookupV7 extends FactionRosterV7 {
  readonly berserkThisTurn?: readonly number[];
}

/**
 * Whether `target` is affected by `captain`'s `RALLY` (Human Rally, Undead
 * Frenzy, Dinosaur War Drums, Martian Psychic Command, Goblin Berserk).
 * Resolved through the owners' registrations.
 *
 * - `INSPIRE` (`rallyEffect`): another own land-form unit with `ATTACK`,
 *   not already Inspired, within the captain's rally radius, and not a
 *   `SUPPORT` or `SIEGE` role (nor `rallyExcluded`).
 * - `BERSERK` (`pulp_wars-w49.35`, the Orc Warboss; it replaced WAAAGH!):
 *   another own land-form unit of any role (so never an embarked unit, a
 *   boat, or an Egg) within the radius that has not moved this turn and is
 *   not already Berserk.
 */
export function isRallyTargetV7(
  roster: RallyLookupV7,
  captain: RallyUnitV7,
  target: RallyUnitV7,
): boolean {
  if (
    target.hp <= 0 ||
    target.ownerId !== captain.ownerId ||
    target.form !== "LAND" ||
    target.id === captain.id
  )
    return false;
  const mechanics = unitRoleMechanicsV7(roster, captain);
  const inReach =
    Math.max(
      Math.abs(captain.at.x - target.at.x),
      Math.abs(captain.at.y - target.at.y),
    ) <= mechanics.rallyRadius;
  if (mechanics.rallyEffect === "BERSERK")
    return (
      inReach &&
      !target.activation.moved &&
      !(roster.berserkThisTurn ?? []).includes(target.id)
    );
  if (target.activation.inspired) return false;
  const targetRule = unitRoleRuleV7(roster, target);
  const tactical = targetRule.tacticalRole;
  return (
    tactical !== "SUPPORT" &&
    tactical !== "SIEGE" &&
    // The ninth unit (7r55): the Triceratops, a `LINE` role now.
    !unitRoleMechanicsV7(roster, target).rallyExcluded &&
    targetRule.abilities.includes("ATTACK") &&
    inReach
  );
}

export function requireTechnologyNodeV7(
  id: TechnologyIdV7,
  faction: FactionIdV7,
): TechnologyNodeV7 {
  const result = factionTreeV7(faction).nodes.find((item) => item.id === id);
  if (result === undefined)
    throw new RangeError(`Unknown v7 technology: ${id}`);
  return result;
}

export interface TechnologyCapabilitiesV7 {
  readonly treeId: FactionTreeIdV7;
  readonly resourceReveals: readonly ResourceIdV7[];
  readonly commands: readonly TechnologyUnlockedCommandV7[];
  readonly trainableRoles: readonly UnitRoleIdV7[];
  readonly roleBindings: Readonly<Record<UnitRoleIdV7, EffectiveRoleRuleV7>>;
  readonly economicFormulas: readonly Extract<
    TechnologyUnlockV7,
    { readonly kind: "ECONOMIC_FORMULA" }
  >[];
  readonly connectedFarmVisuals: boolean;
  readonly forestMovementFreedomRoles: readonly UnitRoleIdV7[];
  readonly mountainMovement: boolean;
  readonly highGroundVisionRadiusBonus: 0 | 1;
  readonly roleSightRadius: Readonly<Partial<Record<UnitRoleIdV7, number>>>;
  readonly roadMovement: {
    readonly ordinaryStepCost2: 2;
    readonly connectedOrthogonalStepCost2: 1;
  } | null;
  readonly ownedCityCapacityBonus: 0 | 1;
  readonly adjacentStartTurnHealingAmount: 0 | 6;
  readonly landRoadPopulationAmount: 0 | 1;
  readonly marketIncomeMultiplier: 1 | 2;
  readonly armsIndustryDiscountCoins: 0 | 1;
  readonly landTradeIncomeCoins: 0 | 1;
  /**
   * Tuning 1 Breach (`pulp_wars-w49.3`, the `MELEE_FIELD_DEMOLITION` unlock
   * of Explosives in every tree): the player's land-form attacks from
   * distance 1 ignore the defender's fortification levels (City Walls, Field
   * Defense, and Dig In; cover stays) and destroy a Field Defense on the
   * target tile.
   */
  readonly breach: boolean;
  /**
   * Tuning 3 (`pulp_wars-w49.3`, the `FOREST_COVER` unlock of Forestry in
   * every tree): the player's ground units standing in a Forest have the
   * terrain cover. Mountain cover needs no technology.
   */
  readonly forestCover: boolean;
  /**
   * Tuning 4 (the `FOREST_MARCH` unlock of Fieldcraft in every tree): no
   * Forest ends the Move of the player's ground units.
   */
  readonly forestMarch: boolean;
  /** 7r76: active Ports of two own cities join the network over the sea. */
  readonly seaLink: boolean;
  readonly hostileCaptureSpoilsCoins: 0 | 2;
  /** Revision 17 Goblin Plunder: Coins per credited hostile kill. */
  readonly plunderCoins: 0 | 2;
  /** Revision 19 Nesting: extra HP of every Egg the player lays. */
  readonly eggHpBonus: 0 | 4;
  /** Revision 19 Nesting: turns removed from a laid Egg's hatch time. */
  readonly eggHatchTurnReduction: 0 | 1;
  /** Revision 20 Nesting: extra unit slots of every city the player owns. */
  readonly nestingCityCapacityBonus: 0 | 1;
  /** Revision 20 Wallbreaker: the player's dinosaurs ignore City Walls. */
  readonly ignoresCityWalls: boolean;
  /**
   * The Dinosaur pass (`pulp_wars-w49.15`, 7r53): the most tiles of a Move
   * that count as the run-up of the player's Charge! units:
   * `RUN_UP_BASE_TILES_V7` (1), or `RUN_UP_MAXIMUM_TILES_V7` (2) with
   * Wallbreaker.
   */
  readonly runUpTiles: number;
  /** The Undead pass, correction: Pestilence, the player's Liches plague. */
  readonly plague: boolean;
  /**
   * Full-strength risings (`pulp_wars-1uof`, 7r139): Grave Rites, the
   * player's Raise Dead Skeletons rise at full HP.
   */
  readonly wholeSkeletons: boolean;
  /**
   * Full-strength risings (`pulp_wars-1uof`, 7r139): Pestilence, the
   * player's new Zombies (Infect, Bitten, Swallow) rise at full HP.
   */
  readonly wholeZombies: boolean;
  /**
   * The Martian revision, Force Fields: the player's Shields also recharge
   * at the end of its turn.
   */
  readonly shieldsRechargeAtEndTurn: boolean;
  /**
   * The Martian pass (`pulp_wars-w49.14`, 7r52), Force Fields: the player's
   * Shield Projectors project the Force Field (a unit that recharges next
   * to one recharges to `FORCE_FIELD_SHIELD_V7`).
   */
  readonly projectsForceField: boolean;
  // `heatSinks` (the Martian pass, Heat Sinks) retired in 7r145.
  /**
   * The Martian revision, Disintegrator: the player's heat rays ignore the
   * defender's fortification.
   */
  readonly raysIgnoreFortification: boolean;
  /**
   * The Ice Folk revision, Deep Winter: Snow spreads to the neutral land
   * within two tiles of the player's city centers, and its land units
   * recover 6 in its territory.
   */
  readonly deepWinter: boolean;
  /**
   * The Ice Folk revision: the player's Shatter threshold
   * (`SHATTER_HP_V7`, or `BRITTLE_SHATTER_HP_V7` with Brittle).
   */
  readonly shatterThreshold: number;
  /**
   * The Dwarf revision (section 8): Dig In, the player's unmoved Hammerers
   * and Moles on or next to its city centers are dug in.
   */
  readonly digIn: boolean;
  /** The Dwarf revision (section 9.2): the player's Engineers Assemble. */
  readonly assemble: boolean;
  /**
   * The Dwarf revision (section 6.3): the bomb of the player's Gyrocopters
   * (`BOMB_DAMAGE_V7`, or `DIVE_BOMB_DAMAGE_V7` with Dive).
   */
  readonly bombDamage: number;
  /**
   * The Dwarf revision (section 5.4): the eruption of the player's Moles
   * (`ERUPTION_DAMAGE_V7`, or `BLASTING_ERUPTION_DAMAGE_V7` with Blasting
   * Charges).
   */
  readonly eruptionDamage: number;
  /**
   * The Ledger (`pulp_wars-v0uy`, 7r155): Compound Interest, a larger
   * blood-debt bonus and more Coins for every debt collected.
   */
  readonly compoundInterest: boolean;
  /**
   * The Dwarf revision (section 10.1): Blasting Charges, the player's Steam
   * Cannon shots ignore the defender's fortification.
   */
  readonly cannonIgnoresFortification: boolean;
  /**
   * The Candy revision (section 5.3): Home Sweet Home, the player's Rushed
   * units on or next to its city centers do not Crash.
   */
  readonly homeSweetHome: boolean;
  /**
   * The Candy revision (section 6.3): Peppermint Surprise, the damage an
   * enemy takes for eating the player's Crumbs (0, or
   * `PEPPERMINT_DAMAGE_V7`).
   */
  readonly crumbsBite: number;
  /**
   * The naval branch (docs/product/RULESET_7_NAVAL_BRANCH.md section 4.1):
   * Seamanship, the player's Patrol Boats ram.
   */
  readonly ram: boolean;
  /**
   * The naval branch (section 4.2): Seamanship, the player's ships board
   * (an `ATTACK` on a crippled enemy ship captures it since
   * `pulp_wars-3u8d`, 7r131).
   */
  readonly boarding: boolean;
  /**
   * The naval branch (section 5.4): Harbours, the live population every
   * active Port and Shipyard of the player adds (0, or
   * `HARBOUR_POPULATION_V7`).
   */
  readonly harbourPopulation: 0 | 1;
  /**
   * The frozen sea (naval branch section 8.4): what water the player's
   * freezes make ice of: none, Shallow Water (Rime), or Deep Water too
   * (Pack Ice). The one Freeze effect (`pulp_wars-xv0t`, 7r133): without
   * it a freeze still Freezes units and lays Snow.
   */
  readonly freezeWater: "NONE" | "SHALLOW" | "DEEP";
  /**
   * The naval branch rebuilt (`pulp_wars-tzk6`, 7r137,
   * docs/product/ICE_FOLK_REDESIGN_2026-11.md section 3.4): Harpoons, the
   * player's attacks on units afloat have `HARPOON_ATTACK2_V7` more Attack.
   * (Black Ice, thick ice and ice cover before.)
   */
  readonly harpoons: boolean;
  /**
   * The naval branch rebuilt (section 3.4): Under the Ice, the dive between
   * Fishing Holes and `UNDER_THE_ICE_POPULATION_V7` more population from
   * every Fishing Hole and Ice Fortress (with `harbourPopulation` for the
   * captured docks).
   */
  readonly underTheIce: boolean;
  /**
   * The Cultists (docs/product/RULESET_7_CULTISTS.md section 5.3): Harvest
   * Rites, the player's cities may make an Offering.
   */
  readonly offering: boolean;
  /**
   * The Cultists (section 7.3): The Stars Are Right, the player's Summoners
   * may lead the Great Summoning.
   */
  readonly greatSummoning: boolean;
  /**
   * The Cultists (section 9.2): Familiars (the Cult `SCOUTING`), a Familiar
   * of the tree may Switcheroo.
   */
  readonly switcheroo: boolean;
  /**
   * The Cult redesign (docs/product/RULESET_7_CULT_REDESIGN.md section 8.4,
   * `pulp_wars-mch9.31`): Tentacles (the Cult `CHIVALRY`), a Summoner of
   * the tree may call a Tentacle.
   */
  readonly tentacles: boolean;
  /**
   * The Cult redesign (docs/product/RULESET_7_CULT_REDESIGN.md section 7.1,
   * `pulp_wars-mch9.37`): Gibbering Masses (the Cult `METALLURGY`), a
   * Summoner of the tree may summon a Gibbering Mass.
   */
  readonly summonMass: boolean;
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 3.3 G1, `pulp_wars-5ti.16`): Powder Kegs (the Goblin `SEAMANSHIP`), a
   * Fire Raft of the tree may Kaboom afloat.
   */
  readonly fireRafts: boolean;
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 4.3 U1, `pulp_wars-5ti.17`): Drowned Crews (the Undead `SEAMANSHIP`), a
   * hostile ship a ship of the tree sinks by attack or retaliation rises as
   * the owner's Ghost Ship.
   */
  readonly drownedCrews: boolean;
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 6.3 M2, `pulp_wars-5ti.19`): Hover Pods (the Martian `SEAMANSHIP`), a
   * foot unit of the tree may launch from any beach
   * (`hoverLaunchAllowedV7`).
   */
  readonly hoverPods: boolean;
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 7.3 W2, `pulp_wars-5ti.20`): Sea Tunnels (the Dwarf `SEAMANSHIP`), a
   * Mole of the tree may tunnel under Shallow Water
   * (`seaTunnelPassableV7`).
   */
  readonly seaTunnels: boolean;
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 8.3 C2, `pulp_wars-5ti.21`): Sugar Sails (the Candy `SEAMANSHIP`), a
   * ship of the tree may Sugar Rush afloat (`sugarRushRejectionV7`).
   */
  readonly sugarSails: boolean;
  /**
   * Themed naval branches (docs/product/RULESET_7_NAVAL_FACTIONS.md section
   * 9.3 K1, `pulp_wars-5ti.22`): Offerings to the Deep (the Cult
   * `SEAMANSHIP`), a ship of the tree pays Favour for a hostile unit afloat
   * it kills (`deepOfferingFavourV7`).
   */
  readonly deepOfferings: boolean;
}

export function technologyCapabilitiesV7(
  researchedTechs: readonly TechnologyIdV7[],
  faction: FactionIdV7,
): TechnologyCapabilitiesV7 {
  const tree = factionTreeV7(faction);
  // `pulp_wars-2yc.79`: a frozen technology list (every accepted state's
  // and view's) is answered by identity, without its text key.
  const frozen = Object.isFrozen(researchedTechs);
  if (frozen) {
    const known = TECHNOLOGY_CAPABILITIES_BY_LIST_V7.get(researchedTechs)?.get(
      tree.id,
    );
    if (known !== undefined) return known;
  }
  const cacheKey = JSON.stringify([tree.id, ...[...researchedTechs].sort()]);
  const cached = TECHNOLOGY_CAPABILITIES_CACHE_V7.get(cacheKey);
  if (cached !== undefined) {
    TECHNOLOGY_CAPABILITIES_CACHE_V7.delete(cacheKey);
    TECHNOLOGY_CAPABILITIES_CACHE_V7.set(cacheKey, cached);
    if (frozen) rememberCapabilitiesOfListV7(researchedTechs, tree.id, cached);
    return cached;
  }
  const known = new Set(researchedTechs);
  const unlocks = tree.nodes
    .filter((node) => known.has(node.id))
    .flatMap((node) => node.unlocks);
  const resources = new Set<ResourceIdV7>();
  const commands = new Set<TechnologyUnlockedCommandV7>();
  const roles = new Set<UnitRoleIdV7>();
  const formulas: Extract<TechnologyUnlockV7, { kind: "ECONOMIC_FORMULA" }>[] =
    [];
  const forest = new Set<UnitRoleIdV7>();
  const sights: Partial<Record<UnitRoleIdV7, number>> = {};
  let connectedFarmVisuals = false;
  let mountainMovement = false;
  let highGroundVisionRadiusBonus: 0 | 1 = 0;
  let roadMovement: TechnologyCapabilitiesV7["roadMovement"] = null;
  let ownedCityCapacityBonus: 0 | 1 = 0;
  let adjacentStartTurnHealingAmount: 0 | 6 = 0;
  let landRoadPopulationAmount: 0 | 1 = 0;
  let marketIncomeMultiplier: 1 | 2 = 1;
  let armsIndustryDiscountCoins: 0 | 1 = 0;
  let landTradeIncomeCoins: 0 | 1 = 0;
  let breach = false;
  let forestCover = false;
  let forestMarch = false;
  let seaLink = false;
  let hostileCaptureSpoilsCoins: 0 | 2 = 0;
  let plunderCoins: 0 | 2 = 0;
  let eggHpBonus: 0 | 4 = 0;
  let eggHatchTurnReduction: 0 | 1 = 0;
  let nestingCityCapacityBonus: 0 | 1 = 0;
  let ignoresCityWalls = false;
  let runUpTiles: number = RUN_UP_BASE_TILES_V7;
  let plague = false;
  let wholeSkeletons = false;
  let wholeZombies = false;
  let shieldsRechargeAtEndTurn = false;
  let projectsForceField = false;
  let raysIgnoreFortification = false;
  let deepWinter = false;
  let shatterThreshold = SHATTER_HP_V7;
  let digIn = false;
  let assemble = false;
  let bombDamage = BOMB_DAMAGE_V7;
  let eruptionDamage = ERUPTION_DAMAGE_V7;
  let compoundInterest = false;
  let cannonIgnoresFortification = false;
  let homeSweetHome = false;
  let crumbsBite = 0;
  let ram = false;
  let boarding = false;
  let harbourPopulation: 0 | 1 = 0;
  let freezeShallow = false;
  let freezeDeep = false;
  let harpoons = false;
  let underTheIce = false;
  let offering = false;
  let greatSummoning = false;
  let switcheroo = false;
  let tentacles = false;
  let summonMass = false;
  let fireRafts = false;
  let drownedCrews = false;
  let hoverPods = false;
  let seaTunnels = false;
  let sugarSails = false;
  let deepOfferings = false;
  for (const unlock of unlocks)
    switch (unlock.kind) {
      case "COMMAND":
        commands.add(unlock.command);
        break;
      case "RESOURCE_REVEAL":
        unlock.resources.forEach((item) => resources.add(item));
        break;
      case "UNIT_ROLE":
        roles.add(unlock.role);
        break;
      case "ECONOMIC_FORMULA":
        formulas.push(unlock);
        break;
      case "CONNECTED_FARM_VISUALS":
        connectedFarmVisuals = true;
        break;
      case "FOREST_MOVEMENT_FREEDOM":
        unlock.roles.forEach((item) => forest.add(item));
        break;
      case "MOUNTAIN_MOVEMENT":
        mountainMovement = true;
        break;
      case "HIGH_GROUND_VISION":
        highGroundVisionRadiusBonus = 1;
        break;
      case "ROLE_SIGHT":
        sights[unlock.role] = unlock.radius;
        break;
      case "ROAD_MOVEMENT":
        roadMovement = {
          ordinaryStepCost2: 2,
          connectedOrthogonalStepCost2: 1,
        };
        break;
      case "OWNED_CITY_CAPACITY_BONUS":
        ownedCityCapacityBonus = 1;
        break;
      case "ADJACENT_START_TURN_HEALING":
        adjacentStartTurnHealingAmount = 6;
        break;
      case "LAND_ROAD_POPULATION":
        landRoadPopulationAmount = 1;
        break;
      case "MARKET_INCOME_MULTIPLIER":
        marketIncomeMultiplier = 2;
        break;
      case "ARMS_INDUSTRY_DISCOUNT":
        armsIndustryDiscountCoins = 1;
        break;
      case "LAND_TRADE_INCOME":
        landTradeIncomeCoins = LAND_TRADE_INCOME_COINS_V7;
        break;
      case "SEA_LINK":
        seaLink = true;
        break;
      case "FIRST_HOSTILE_CAPTURE_SPOILS":
        hostileCaptureSpoilsCoins = 2;
        break;
      case "PLUNDER":
        plunderCoins = unlock.coins;
        break;
      case "NESTING":
        eggHpBonus = unlock.eggHp;
        eggHatchTurnReduction = unlock.hatchTurns;
        nestingCityCapacityBonus = unlock.citySlots;
        break;
      case "WALLBREAKER":
        ignoresCityWalls = true;
        // The Dinosaur pass (7r53): the second tile of a Charge! run-up.
        runUpTiles = RUN_UP_MAXIMUM_TILES_V7;
        break;
      case "PESTILENCE":
        plague = true;
        break;
      case "WHOLE_SKELETONS":
        wholeSkeletons = true;
        break;
      case "WHOLE_ZOMBIES":
        wholeZombies = true;
        break;
      case "FORCE_FIELDS":
        shieldsRechargeAtEndTurn = true;
        projectsForceField = true;
        break;
      case "DISINTEGRATOR":
        raysIgnoreFortification = true;
        break;
      case "DEEP_WINTER":
        deepWinter = true;
        break;
      case "BRITTLE":
        shatterThreshold = BRITTLE_SHATTER_HP_V7;
        break;
      case "DIG_IN":
        digIn = true;
        break;
      case "ASSEMBLE":
        assemble = true;
        break;
      case "DIVE":
        bombDamage = DIVE_BOMB_DAMAGE_V7;
        break;
      case "BLASTING_CHARGES":
        eruptionDamage = BLASTING_ERUPTION_DAMAGE_V7;
        cannonIgnoresFortification = true;
        break;
      case "COMPOUND_INTEREST":
        compoundInterest = true;
        break;
      case "HOME_SWEET_HOME":
        homeSweetHome = true;
        break;
      case "PEPPERMINT_SURPRISE":
        crumbsBite = PEPPERMINT_DAMAGE_V7;
        break;
      case "RAM":
        ram = true;
        break;
      case "BOARDING":
        boarding = true;
        break;
      case "HARBOURS":
        harbourPopulation = unlock.population;
        break;
      case "FREEZE":
        if (unlock.depth === "DEEP") freezeDeep = true;
        else freezeShallow = true;
        break;
      case "HARPOONS":
        harpoons = true;
        break;
      case "UNDER_THE_ICE":
        underTheIce = true;
        harbourPopulation = HARBOUR_POPULATION_V7;
        break;
      case "OFFERING":
        offering = true;
        break;
      case "GREAT_SUMMONING":
        greatSummoning = true;
        break;
      case "SWITCHEROO":
        switcheroo = true;
        break;
      case "TENTACLES":
        tentacles = true;
        break;
      case "SUMMON_MASS":
        summonMass = true;
        break;
      case "FIRE_RAFTS":
        fireRafts = true;
        break;
      case "DROWNED_CREWS":
        drownedCrews = true;
        break;
      case "HOVER_PODS":
        hoverPods = true;
        break;
      case "SEA_TUNNELS":
        seaTunnels = true;
        break;
      case "SUGAR_SAILS":
        sugarSails = true;
        break;
      case "DEEP_OFFERINGS":
        deepOfferings = true;
        break;
      case "SUMMONER_SUPPORT":
      case "CONFECTIONER_SUPPORT":
      case "ENGINEER_SUPPORT":
      case "WITCH_SUPPORT":
      case "BRAIN_SUPPORT":
      case "CAPTAIN_SUPPORT":
      case "NECROMANCER_SUPPORT":
      case "BERSERK_SUPPORT":
      case "OVERRUN":
      case "CHARGE_BONUS":
      case "NAVAL_TRAINING_DISCOUNT":
        break;
      case "MELEE_FIELD_DEMOLITION":
        breach = true;
        break;
      case "FOREST_COVER":
        forestCover = true;
        break;
      case "FOREST_MARCH":
        forestMarch = true;
        break;
    }
  const result: TechnologyCapabilitiesV7 = deepFreeze({
    treeId: tree.id,
    resourceReveals: RESOURCE_IDS_V7.filter((item) => resources.has(item)),
    commands: COMMAND_KIND_ORDER_V7.filter((item) =>
      commands.has(item as TechnologyUnlockedCommandV7),
    ) as readonly TechnologyUnlockedCommandV7[],
    trainableRoles: UNIT_ROLE_IDS_V7.filter(
      (item) =>
        tree.roleRules[item].cost !== null &&
        (item === "FIGHTER" || roles.has(item)),
    ),
    roleBindings: tree.roleRules,
    economicFormulas: formulas,
    connectedFarmVisuals,
    forestMovementFreedomRoles: UNIT_ROLE_IDS_V7.filter((item) =>
      forest.has(item),
    ),
    mountainMovement,
    highGroundVisionRadiusBonus,
    roleSightRadius: sights,
    roadMovement,
    ownedCityCapacityBonus,
    adjacentStartTurnHealingAmount,
    landRoadPopulationAmount,
    marketIncomeMultiplier,
    armsIndustryDiscountCoins,
    landTradeIncomeCoins,
    breach,
    forestCover,
    forestMarch,
    seaLink,
    hostileCaptureSpoilsCoins,
    plunderCoins,
    eggHpBonus,
    eggHatchTurnReduction,
    nestingCityCapacityBonus,
    ignoresCityWalls,
    runUpTiles,
    plague,
    wholeSkeletons,
    wholeZombies,
    shieldsRechargeAtEndTurn,
    projectsForceField,
    raysIgnoreFortification,
    deepWinter,
    shatterThreshold,
    digIn,
    assemble,
    bombDamage,
    eruptionDamage,
    compoundInterest,
    cannonIgnoresFortification,
    homeSweetHome,
    crumbsBite,
    ram,
    boarding,
    harbourPopulation,
    // Pack Ice requires Rime, so `DEEP` implies the shallows.
    freezeWater: freezeDeep ? "DEEP" : freezeShallow ? "SHALLOW" : "NONE",
    harpoons,
    underTheIce,
    offering,
    greatSummoning,
    switcheroo,
    tentacles,
    summonMass,
    fireRafts,
    drownedCrews,
    hoverPods,
    seaTunnels,
    sugarSails,
    deepOfferings,
  });
  TECHNOLOGY_CAPABILITIES_CACHE_V7.set(cacheKey, result);
  if (TECHNOLOGY_CAPABILITIES_CACHE_V7.size > 32) {
    const oldest = TECHNOLOGY_CAPABILITIES_CACHE_V7.keys().next().value;
    if (oldest !== undefined) TECHNOLOGY_CAPABILITIES_CACHE_V7.delete(oldest);
  }
  if (frozen) rememberCapabilitiesOfListV7(researchedTechs, tree.id, result);
  return result;
}

/** Bounded exact memo of immutable technology-only capability tables. */
const TECHNOLOGY_CAPABILITIES_CACHE_V7 = new Map<
  string,
  TechnologyCapabilitiesV7
>();
/** The same tables by frozen technology list and tree (`pulp_wars-2yc.79`). */
const TECHNOLOGY_CAPABILITIES_BY_LIST_V7 = new WeakMap<
  readonly TechnologyIdV7[],
  Map<FactionTreeIdV7, TechnologyCapabilitiesV7>
>();

function rememberCapabilitiesOfListV7(
  list: readonly TechnologyIdV7[],
  treeId: FactionTreeIdV7,
  capabilities: TechnologyCapabilitiesV7,
): void {
  let byTree = TECHNOLOGY_CAPABILITIES_BY_LIST_V7.get(list);
  if (byTree === undefined) {
    byTree = new Map();
    TECHNOLOGY_CAPABILITIES_BY_LIST_V7.set(list, byTree);
  }
  byTree.set(treeId, capabilities);
}

export function assertRuleset7Registry(): void {
  const complete = FACTION_IDS_V7.every((faction, index) => {
    const tree = FACTION_TREES_V7[faction];
    return (
      tree.faction === faction &&
      tree.id === FACTION_TREE_IDS_V7[index] &&
      tree.nodes.length === TECHNOLOGY_IDS_V7.length &&
      tree.nodes.every((item, position) => {
        const reference = ORIGINAL_BASELINE_V5_NODES[position];
        return (
          item.id === TECHNOLOGY_IDS_V7[position] &&
          reference !== undefined &&
          item.tier === reference.tier &&
          item.branch === reference.branch &&
          JSON.stringify(item.prerequisites) ===
            JSON.stringify(reference.prerequisites)
        );
      }) &&
      Reflect.ownKeys(tree.roleRules).length === UNIT_ROLE_IDS_V7.length &&
      Reflect.ownKeys(tree.roleMechanics).length === UNIT_ROLE_IDS_V7.length &&
      UNIT_ROLE_IDS_V7.every(
        (roleId) =>
          tree.roleRules[roleId].role === roleId &&
          tree.roleRules[roleId].tacticalRole ===
            ORIGINAL_ROLE_RULES_V7[roleId].tacticalRole,
      )
    );
  });
  if (
    !complete ||
    FACTION_IDS_V7.length !== FACTION_TREE_IDS_V7.length ||
    Reflect.ownKeys(FACTION_TREES_V7).length !== FACTION_IDS_V7.length ||
    IMPROVEMENT_IDS_V7.length !== 13
  )
    throw new Error("Ruleset-7 registry is incomplete");
}
