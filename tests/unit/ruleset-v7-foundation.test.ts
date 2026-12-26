import { describe, expect, it } from "vitest";
import {
  ACHIEVEMENT_IDS_V7,
  COMMAND_KIND_ORDER_V7,
  DOMAIN_EVENT_KIND_ORDER_V7,
  FACTION_IDS_V7,
  FACTION_TREE_IDS_V7,
  IMPROVEMENT_IDS_V7,
  PLAYER_EVENT_KIND_ORDER_V7,
  RESOURCE_IDS_V7,
  RULESET_7_ID,
  TECHNOLOGY_IDS_V7,
  UNIT_ROLE_IDS_V7,
  createInitialMapStateV7,
  parseCommandEnvelopeV7,
  parseCommandV7,
  parseEventEnvelopeV7,
  parseGameStateV7,
  parseMatchSetupV7,
  parsePlayerEventEnvelopeV7,
  type MatchSetupV7,
} from "../../src/engine/index";

const setup: MatchSetupV7 = {
  rulesetId: RULESET_7_ID,
  seed: 0,
  width: 11,
  height: 11,
  aiCount: 1,
  aiDifficulty: "NORMAL",
  aiMode: "RIVAL",
  humanColor: "CORAL",
  // pulp_wars-w5j.1: every seat plays a different faction.
  factions: ["ORIGINAL", "UNDEAD"],
  mapType: "DRY_LAND",
  mapGenerationRevision: "REGIONAL_BIOMES_NAVAL_V4",
  curiosities: false,
};

describe("ruleset-7 revision-8 deterministic foundation", () => {
  it("freezes the exact identity and registries", () => {
    expect(RULESET_7_ID).toBe("pulp-wars-poc-7r155");
    expect(FACTION_IDS_V7).toEqual([
      "ORIGINAL",
      "UNDEAD",
      "GOBLIN",
      "DINOSAUR",
      "MARTIAN",
      "ICE_FOLK",
      // The Dwarf revision (`pulp_wars-78i.3`).
      "DWARF",
      "CANDY",
      "CULT",
    ]);
    expect(FACTION_TREE_IDS_V7).toEqual([
      "ORIGINAL_BASELINE_V5",
      "UNDEAD_BASELINE_V1",
      "GOBLIN_BASELINE_V1",
      "DINOSAUR_BASELINE_V1",
      "MARTIAN_BASELINE_V1",
      "ICE_FOLK_BASELINE_V1",
      "DWARF_BASELINE_V1",
      "CANDY_BASELINE_V1",
      "CULT_BASELINE_V1",
    ]);
    expect(RESOURCE_IDS_V7).toEqual([
      "FRUIT",
      "FERTILE_GROUND",
      "GAME",
      "ORE",
      "FISH",
      "PEARLS",
    ]);
    expect(IMPROVEMENT_IDS_V7).toEqual([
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
      // The frozen sea redesign (`pulp_wars-5ti.25`).
      "FISHING_HOLE",
      // The naval branch rebuilt (`pulp_wars-tzk6`, 7r137).
      "ICE_FORTRESS",
    ]);
    expect(ACHIEVEMENT_IDS_V7).toEqual([
      "EXPLORER",
      "ENGINEER",
      "MUSTER",
      // Revision 21.
      "CONQUEROR",
      "LAND_BARON",
      "SEA_DOG",
      "SLAYER",
    ]);
    expect(UNIT_ROLE_IDS_V7).toEqual([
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
      // The naval branch (`pulp_wars-5ti.2`).
      "SUBMARINE",
      // Tuning 5 (`pulp_wars-w49.4`): the Human heavy line unit, last.
      "SWORDSMAN",
    ]);
    // The naval branch adds Seamanship and Submersibles (23 -> 25).
    expect(TECHNOLOGY_IDS_V7).toHaveLength(25);
    // Revision 20 removes STAMPEDE (46 -> 45 command kinds). The Martian
    // revision adds BEAM_DOWN, MIND_CONTROL, and TRACTOR_BEAM (48) and four
    // event kinds (72 -> 76); the Ice Folk revision THROW_BOLAS and
    // COLD_SNAP (50) and UNITS_FROZEN (77); the Dwarf revision TUNNEL,
    // BOMB_RUN, and ASSEMBLE (53) and four event kinds (81); the Candy
    // revision three more commands (56); the naval branch BOARD (57).
    // Tuning 3 (`pulp_wars-w49.3`) adds HIRE after TRAIN_NAVAL (59), and
    // tuning 4 DRILL_UNIT after PROMOTE (60), which tuning 5
    // (`pulp_wars-w49.4`) removes again (59). Dwarf crowd control
    // (`pulp_wars-w49.33`) adds WHIRL, BUILD_BARRICADE, and
    // ATTACK_BARRICADE (62).
    // The giants' signatures (`pulp_wars-w49.30`) add SWALLOW, TOSS,
    // STOMP, and BREAK_OFF after RECOVER (66). Map curiosities round 2
    // (`pulp_wars-737.14`) add TOSS_COIN before RECOVER (67).
    // Ice Folk Freeze (`pulp_wars-w49.37`) adds FROST_BOLT and STAMPEDE
    // after BREAK_OFF (69).
    // The Candy redesign (`pulp_wars-jdb.12`) adds TOP_UP after
    // TOSS_COIN (70).
    // The Cult's Favour (`pulp_wars-mch9.4`) adds SACRIFICE and SEIZE
    // after STAMPEDE and OFFERING after LAY_EGG (73).
    // The Cult's channel (`pulp_wars-mch9.5`) adds SUMMON, CHANNEL, BEHOLD,
    // ANCHOR, and BOO after SEIZE (78).
    // The Cult's rituals (`pulp_wars-mch9.7`) add BEGIN_RITUAL and PROCLAIM
    // after BOO (80).
    // The Cult's tricks (`pulp_wars-mch9.8`) add RIBBIT, SWITCHEROO,
    // TENTACLE, and PICK_ME after PROCLAIM (84).
    // The Cult redesign's roster (`pulp_wars-mch9.31`) removes PICK_ME
    // (83).
    // The Cult redesign's Star-fall (`pulp_wars-mch9.34`) adds
    // JOIN_CHANT after TENTACLE (84), and its warden (`pulp_wars-mch9.33`)
    // removes BEHOLD (83).
    // The frozen sea redesign (`pulp_wars-5ti.25`) adds CRACK_ICE after
    // FREEZE and BUILD_FISHING_HOLE after BUILD_LUMBER_CAMP (85).
    // Map curiosities round 3 (`pulp_wars-737.20`) adds ZAP and
    // FIRE_MOON_GUN after JOIN_CHANT (87). The Mothership redesign
    // (`pulp_wars-ewpj`) adds MASS_BEAM_DOWN last (88). One tile, one
    // meaning (`pulp_wars-n5fa`, 7r130) removes RIBBIT (87).
    // (84: one tile, one meaning, `pulp_wars-3u8d`, 7r131, removes BOARD,
    // RECOVER and SWALLOW.)
    // (81: the one Freeze effect, `pulp_wars-xv0t`, 7r133, removes
    // THROW_BOLAS, FREEZE and FROST_BOLT.)
    // (82: the naval branch rebuilt, `pulp_wars-tzk6`, 7r137, appends
    // BUILD_ICE_FORTRESS last; 83: the Witch and the Wyrm,
    // `pulp_wars-xt9c`, 7r140, appends SNOW_BALM.)
    // (84: the Heal button, `pulp_wars-6y2r`, 7r143, appends HEAL.)
    // (83: the Mothership's sequential beams, `pulp_wars-eg3k`, 7r146,
    // remove MASS_BEAM_DOWN.)
    expect(COMMAND_KIND_ORDER_V7).toHaveLength(83);
    // The revision-19 Dinosaur STAMPEDE stays gone; Ice Folk Freeze's
    // Mammoth STAMPEDE is a new command after BREAK_OFF.
    // (Right after it since FROST_BOLT went with the one Freeze effect,
    // `pulp_wars-xv0t`, 7r133.)
    expect(COMMAND_KIND_ORDER_V7.indexOf("STAMPEDE")).toBe(
      COMMAND_KIND_ORDER_V7.indexOf("BREAK_OFF") + 1,
    );
    // The Mind Control revision adds UNIT_RELEASED (82 event kinds).
    // Map curiosities (pulp_wars-737.2) add FOUNTAIN_HEALED, SHRINE_CLAIMED,
    // and WRECK_SALVAGED (85 event kinds); the Giant Spider (pulp_wars-737.3)
    // MONSTER_REGENERATED, NEUTRAL_TURN_STARTED, NEUTRAL_TURN_ENDED, and
    // MONSTER_BOUNTY_AWARDED (89); the Candy revision seven more (96); the
    // naval branch SHIP_BOARDED (97). The ninth unit (`pulp_wars-w49.17`,
    // 7r55) adds WIGHT_RISEN (101); Dwarf crowd control (`pulp_wars-w49.33`,
    // 7r60) four Whirl and Barricade events (105).
    // The giants' signatures (`pulp_wars-w49.30`) add ten event kinds in
    // one block after UNIT_SURFACED (115). Map curiosities round 2
    // (`pulp_wars-737.14`) add GATE_DISPLACED, GATE_TRAVERSED, GATE_BLOCKED,
    // and COIN_TOSSED (119). Ice Folk Freeze (`pulp_wars-w49.37`) renames
    // UNITS_CHILLED to UNITS_FROZEN in place and adds MAMMOTH_STAMPEDED (120).
    // The Candy redesign (`pulp_wars-jdb.12`) adds UNIT_TOPPED_UP,
    // TILES_GLAZED, UNIT_STUCK, TOOTHACHE_GIVEN, RICOCHETED, and THUMPED
    // (126).
    // The Cult's Favour (`pulp_wars-mch9.4`) adds UNIT_SACRIFICED,
    // UNIT_SEIZED, OFFERING_MADE, and FAVOUR_GAINED (130).
    // The Cult's channel (`pulp_wars-mch9.5`) adds ten kinds after
    // FAVOUR_GAINED, from FAVOUR_SPENT to DAEMON_UNBOUND (140).
    // The Cult's Unbound (`pulp_wars-mch9.6`) adds DAEMON_BOUND after
    // DAEMON_UNBOUND (141).
    // The Cult's rituals (`pulp_wars-mch9.7`) add seven kinds after
    // DAEMON_BOUND, from RITUAL_BEGUN to CITY_COWED (148).
    // The Cult's tricks (`pulp_wars-mch9.8`) add six kinds after
    // CITY_COWED, from UNIT_FROGGED to PICK_ME_SHOUTED (154).
    // The Cult redesign's roster (`pulp_wars-mch9.31`) removes
    // PICK_ME_SHOUTED (154).
    // The Cult redesign's Star-fall (`pulp_wars-mch9.34`) adds
    // CHANT_JOINED after RITUAL_BEGUN (155), and its warden
    // (`pulp_wars-mch9.33`) removes IDOL_RAISED and IDOL_DROPPED (153).
    // The frozen sea redesign (`pulp_wars-5ti.25`) adds ICE_CRACKED after
    // WATER_FROZEN (154).
    // Map curiosities round 3 (`pulp_wars-737.20`) adds GOLD_CLAIM_PAID,
    // EXPEDITION_NOTES_USED, MOON_GUN_FIRED, TESLA_ZAPPED,
    // GOLD_CLAIM_STAKED, and EXPEDITION_FOUND (160). The reversible join
    // (`pulp_wars-mch9.61`) adds CHANT_LEFT after CHANT_JOINED (161).
    // The Ice Folk freeze rework (`pulp_wars-s55m.1`) drops ICE_MELTED
    // and UNITS_CRUSHED with Icebound (159).
    // The Ledger (`pulp_wars-v0uy`, 7r155) adds BLOOD_DEBT_COLLECTED and
    // BLOOD_DEBT_OPENED (161).
    expect(DOMAIN_EVENT_KIND_ORDER_V7).toHaveLength(161);
    // Revision 19 inserts HATCH after KABOOM (and, until revision 20,
    // STAMPEDE between them), LAY_EGG after TRAIN_NAVAL, EGG_LAID and
    // EGG_HATCHED after NAVAL_UNIT_TRAINED, and UNIT_GREW after
    // UNIT_PROMOTED (Dinosaur spec section 10).
    expect(
      COMMAND_KIND_ORDER_V7.slice(
        COMMAND_KIND_ORDER_V7.indexOf("KABOOM"),
        COMMAND_KIND_ORDER_V7.indexOf("KABOOM") + 8,
      ),
    ).toEqual([
      "KABOOM",
      "HATCH",
      // The Martian revision inserts its three commands right after HATCH.
      "BEAM_DOWN",
      "MIND_CONTROL",
      "TRACTOR_BEAM",
      // The Ice Folk revision inserts its two right after TRACTOR_BEAM.
      // (THROW_BOLAS and FREEZE went with the one Freeze effect,
      // `pulp_wars-xv0t`, 7r133.)
      "COLD_SNAP",
      "CRACK_ICE",
      "TUNNEL",
    ]);
    expect(
      COMMAND_KIND_ORDER_V7.slice(
        COMMAND_KIND_ORDER_V7.indexOf("TRAIN_NAVAL"),
        COMMAND_KIND_ORDER_V7.indexOf("TRAIN_NAVAL") + 5,
      ),
      // Tuning 3 (`pulp_wars-w49.3`) adds HIRE after TRAIN_NAVAL. The
      // Cult's Favour (`pulp_wars-mch9.4`) adds OFFERING after LAY_EGG.
    ).toEqual([
      "TRAIN_NAVAL",
      "HIRE",
      "LAY_EGG",
      "OFFERING",
      "BUILD_FIELD_DEFENSE",
    ]);
    expect(
      DOMAIN_EVENT_KIND_ORDER_V7.slice(
        DOMAIN_EVENT_KIND_ORDER_V7.indexOf("NAVAL_UNIT_TRAINED"),
        DOMAIN_EVENT_KIND_ORDER_V7.indexOf("NAVAL_UNIT_TRAINED") + 4,
      ),
    ).toEqual([
      "NAVAL_UNIT_TRAINED",
      "EGG_LAID",
      "EGG_HATCHED",
      "UNIT_EMBARKED",
    ]);
    expect(
      DOMAIN_EVENT_KIND_ORDER_V7.slice(
        DOMAIN_EVENT_KIND_ORDER_V7.indexOf("UNIT_PROMOTED"),
        DOMAIN_EVENT_KIND_ORDER_V7.indexOf("UNIT_PROMOTED") + 3,
      ),
    ).toEqual(["UNIT_PROMOTED", "UNIT_GREW", "UNIT_DIED"]);
    // Revision 17 inserts KABOOM after WAIL and EXPLOSION_RESOLVED after
    // WAIL_RESOLVED (Goblin spec section 9).
    expect(
      COMMAND_KIND_ORDER_V7.slice(
        COMMAND_KIND_ORDER_V7.indexOf("WAIL"),
        COMMAND_KIND_ORDER_V7.indexOf("WAIL") + 3,
      ),
    ).toEqual(["WAIL", "KABOOM", "HATCH"]);
    expect(
      DOMAIN_EVENT_KIND_ORDER_V7.slice(
        DOMAIN_EVENT_KIND_ORDER_V7.indexOf("WAIL_RESOLVED"),
        DOMAIN_EVENT_KIND_ORDER_V7.indexOf("WAIL_RESOLVED") + 3,
      ),
    ).toEqual(["WAIL_RESOLVED", "EXPLOSION_RESOLVED", "IMPROVEMENT_PILLAGED"]);
    // Revision 14 inserts the Start Turn Plague events after TURN_STARTED;
    // revision 15 adds PLAGUE_EXPIRED after PLAGUE_SPREAD; revision 17 adds
    // Troll regeneration after Windmill healing; the Martian revision adds
    // the Shield recharge after it; map curiosities (`pulp_wars-737.2`) add
    // the Fountain heal between Windmill healing and Troll regeneration,
    // and the Giant Spider (`pulp_wars-737.3`) its regeneration after it.
    expect(DOMAIN_EVENT_KIND_ORDER_V7.slice(0, 10)).toEqual([
      "TURN_STARTED",
      "PLAGUE_DAMAGED",
      "PLAGUE_SPREAD",
      "PLAGUE_EXPIRED",
      "WINDMILL_HEALING_RESOLVED",
      "FOUNTAIN_HEALED",
      "UNITS_REGENERATED",
      "MONSTER_REGENERATED",
      "SHIELDS_RECHARGED",
      "INCOME_AWARDED",
    ]);
    expect(PLAYER_EVENT_KIND_ORDER_V7.slice(-3)).toEqual([
      "COMBAT_SPLASH_DAMAGE",
      "UNIT_REVEALED",
      "UNIT_CONCEALED",
    ]);
    for (const order of [
      FACTION_IDS_V7,
      FACTION_TREE_IDS_V7,
      RESOURCE_IDS_V7,
      IMPROVEMENT_IDS_V7,
      ACHIEVEMENT_IDS_V7,
      UNIT_ROLE_IDS_V7,
      TECHNOLOGY_IDS_V7,
      COMMAND_KIND_ORDER_V7,
      DOMAIN_EVENT_KIND_ORDER_V7,
      PLAYER_EVENT_KIND_ORDER_V7,
    ])
      expect(Object.isFrozen(order)).toBe(true);
  });

  it("accepts only exact dense setups with registered factions", () => {
    expect(parseMatchSetupV7(setup)).toEqual(setup);
    expect(
      parseMatchSetupV7({ ...setup, factions: ["ORIGINAL", "NOT_A_FACTION"] }),
    ).toBeNull();
    // pulp_wars-w5j.1: a repeated faction is refused (DUPLICATE_FACTION).
    expect(
      parseMatchSetupV7({ ...setup, factions: ["ORIGINAL", "ORIGINAL"] }),
    ).toBeNull();
    for (const rulesetId of [
      "pulp-wars-poc-6",
      "pulp-wars-poc-7",
      "pulp-wars-poc-7r2",
      "pulp-wars-poc-7r3",
      "pulp-wars-poc-7r12",
    ])
      expect(parseMatchSetupV7({ ...setup, rulesetId })).toBeNull();
    expect(parseMatchSetupV7({ ...setup, scenario: "DEMO" })).toBeNull();
    const sparse = ["ORIGINAL", "UNDEAD"] as unknown[];
    Reflect.deleteProperty(sparse, "1");
    expect(parseMatchSetupV7({ ...setup, factions: sparse })).toBeNull();
  });

  it("parses retained/new commands exactly and rejects removed r2 arms", () => {
    for (const command of [
      { kind: "ATTACK", unitId: 1, targetUnitId: 2 },
      { kind: "BUILD_FIELD_DEFENSE", unitId: 1 },
      { kind: "BUILD_MINE", at: { x: 2, y: 3 } },
      { kind: "BUILD_MONUMENT", achievement: "ENGINEER", at: { x: 2, y: 3 } },
      { kind: "DISBAND", unitId: 1 },
    ])
      expect(parseCommandV7(command).ok).toBe(true);
    for (const command of [
      { kind: "PURSUE", unitId: 1, path: [{ x: 2, y: 3 }] },
      { kind: "END_PURSUIT", unitId: 1 },
      { kind: "OFFER_DEFECTION", unitId: 1, targetUnitId: 2, homeCityId: 3 },
      { kind: "BUILD_BARRACKS", at: { x: 2, y: 3 } },
      { kind: "BUILD_QUARRY", at: { x: 2, y: 3 } },
    ])
      expect(parseCommandV7(command).ok).toBe(false);
    expect(
      parseCommandEnvelopeV7({
        format: "pulp-wars-command",
        version: 7,
        command: { kind: "END_TURN" },
      }),
    ).toMatchObject({ ok: true });
  });

  it("strictly parses canonical current event envelopes", () => {
    expect(
      parseEventEnvelopeV7({
        format: "pulp-wars-events",
        version: 7,
        commandIndex: 4,
        events: [
          {
            kind: "FIELD_DEFENSE_BUILT",
            playerId: 1,
            unitId: 2,
            at: { x: 2, y: 3 },
            cost: 3,
          },
          { kind: "SPOILS_AWARDED", playerId: 1, cityId: 4, coins: 2 },
        ],
      }),
    ).toMatchObject({ ok: true });
    expect(
      parsePlayerEventEnvelopeV7({
        format: "pulp-wars-player-events",
        version: 7,
        viewerId: 1,
        commandIndex: 4,
        events: [
          {
            kind: "UNIT_REVEALED",
            unitId: 9,
            at: { x: 2, y: 3 },
            reason: "DETECTED",
          },
        ],
      }),
    ).toMatchObject({ ok: true });
    expect(
      parseEventEnvelopeV7({
        format: "pulp-wars-events",
        version: 7,
        commandIndex: 4,
        events: [
          {
            kind: "BLACKOUT_PLANTED",
            cityId: 1,
            sourceUnitId: 2,
            sourceOwnerId: 1,
            targetOwnerId: 2,
            actionRound: 4,
            eligibleRound: 8,
          },
        ],
      }),
    ).toMatchObject({ ok: false });
    expect(
      parseEventEnvelopeV7({
        format: "pulp-wars-events",
        version: 7,
        commandIndex: 4,
        events: [
          {
            kind: "SPOILS_AWARDED",
            playerId: 1,
            cityId: 4,
            coins: 2,
            hidden: true,
          },
        ],
      }),
    ).toMatchObject({ ok: false });
  });

  it("rejects obsolete identity and removed state machinery", () => {
    const created = createInitialMapStateV7(setup);
    if (!created.ok) throw new Error(created.error.code);
    const state = created.state;
    expect(parseGameStateV7(state)).toEqual(state);
    expect(
      parseGameStateV7({ ...state, rulesetId: "pulp-wars-poc-7r2" }),
    ).toBeNull();
    expect(parseGameStateV7({ ...state, defectionMarks: [] })).toBeNull();
    expect(
      parseGameStateV7({
        ...state,
        players: state.players.map((player, index) =>
          index === 0
            ? { ...player, factionTreeId: "ORIGINAL_BASELINE_V3" }
            : player,
        ),
      }),
    ).toBeNull();
    expect(
      parseGameStateV7({
        ...state,
        players: state.players.map((player, index) =>
          index === 0
            ? { ...player, factionTreeId: "ORIGINAL_UNKNOWN" }
            : player,
        ),
      }),
    ).toBeNull();
    const first = required(state.units[0], "first unit missing");
    expect(
      parseGameStateV7({
        ...state,
        units: [
          {
            ...first,
            activation: { ...first.activation, pursuitPhase: "NONE" },
          },
          ...state.units.slice(1),
        ],
      }),
    ).toBeNull();
    expect(
      parseGameStateV7({
        ...state,
        units: [
          first,
          { ...required(state.units[1], "second unit missing"), at: first.at },
        ],
      }),
    ).toBeNull();
    expect(
      parseGameStateV7({
        ...state,
        cities: state.cities.map((city, index) =>
          index === 0
            ? {
                ...city,
                blackout: {
                  phase: "ACTIVE",
                  sourceOwnerId: required(state.players[1], "source missing")
                    .id,
                  suppressedCoins: 4,
                },
              }
            : city,
        ),
      }),
    ).toBeNull();
    const sparseUnits = [...state.units] as unknown[];
    Reflect.deleteProperty(sparseUnits, "0");
    expect(parseGameStateV7({ ...state, units: sparseUnits })).toBeNull();
  });
});

function required<T>(value: T | undefined, message: string): T {
  if (value === undefined) throw new Error(message);
  return value;
}
