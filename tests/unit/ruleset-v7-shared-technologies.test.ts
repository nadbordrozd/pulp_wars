import { describe, expect, it } from "vitest";
import {
  FACTION_IDS_V7,
  IMPROVEMENT_IDS_V7,
  UNIT_ROLE_IDS_V7,
  dockPopulationV7,
  effectiveRoleRuleV7,
  factionTreeV7,
  technologyCapabilitiesV7,
  type FactionIdV7,
  type TechnologyIdV7,
  type TechnologyUnlockV7,
} from "../../src/engine/index";
import { factionBuildingV7 } from "../../src/render/faction-buildings-v7";
import { buildingRuleTextV7 } from "../../src/render/building-rules-v7";
import { harboursUnlockTextV7 } from "../../src/render/naval-presentation-v7";
import { technologyEffectGroupsV7 } from "../../src/render/dom/app-view-v7";

// The shared technology tree (`pulp_wars-moh3`; the user, 2026-12-28:
// "unless there is a specific reason to deviate techs should work the
// same"). A technology does for every faction what it does for the Humans.
// Every exception is in the two lists below with its reason and the
// section of docs/product/RULESET_7_CURRENT.md that records it. A new
// difference fails here: repair it, or record its reason and add it.

type OtherFactionV7 = Exclude<FactionIdV7, "ORIGINAL">;
const OTHERS = FACTION_IDS_V7.filter(
  (faction): faction is OtherFactionV7 => faction !== "ORIGINAL",
);

interface DifferenceV7 {
  /** What the faction lacks of the Human technology, and what it has more. */
  readonly without: readonly string[];
  readonly with: readonly string[];
}

const differs = (
  without: readonly string[],
  extra: readonly string[],
): DifferenceV7 => ({ without, with: extra });

/** An unlock's name: its kind, and what it is about. */
const nameOf = (unlock: TechnologyUnlockV7): string =>
  unlock.kind === "COMMAND"
    ? unlock.command
    : unlock.kind === "UNIT_ROLE"
      ? `UNIT_ROLE ${unlock.role}`
      : unlock.kind === "FREEZE"
        ? `FREEZE ${unlock.depth}`
        : unlock.kind;

/** What each faction's technologies do otherwise than the Humans'. */
const ALLOWED: Readonly<
  Record<OtherFactionV7, Partial<Record<TechnologyIdV7, DifferenceV7>>>
> = {
  UNDEAD: {
    // The support unit's own actions, one set per faction (section 6.2).
    ADMINISTRATION: differs(["CAPTAIN_SUPPORT"], ["NECROMANCER_SUPPORT"]),
    // Grave Rites: their Skeletons are cheap and rise hurt until then (17.2).
    PLANNING: differs([], ["WHOLE_SKELETONS"]),
    // The Vampire drinks and flies instead of overrunning (17).
    CHIVALRY: differs(["OVERRUN"], []),
    // Pestilence: the Liches' Plague and whole Zombies (17.6, 17.8).
    EXPLOSIVES: differs([], ["PESTILENCE", "WHOLE_ZOMBIES"]),
    // Themed ships: what they sink rises, so they never board (14, naval
    // factions section 4).
    SEAMANSHIP: differs(["BOARDING"], ["DROWNED_CREWS"]),
  },
  GOBLIN: {
    ADMINISTRATION: differs(["CAPTAIN_SUPPORT"], ["BERSERK_SUPPORT"]),
    // Plunder: Goblins live off kills, not trade (18.9).
    COMMERCE: differs(["LAND_TRADE_INCOME"], ["PLUNDER"]),
    // Powder Kegs: their rafts blow up instead of boarding.
    SEAMANSHIP: differs(["BOARDING"], ["FIRE_RAFTS"]),
  },
  DINOSAUR: {
    // Nesting: their army is Eggs, and no dinosaur digs (19.2).
    FORTIFICATION: differs(["BUILD_FIELD_DEFENSE"], ["NESTING"]),
    // Wallbreaker (19.10).
    EXPLOSIVES: differs([], ["WALLBREAKER"]),
  },
  MARTIAN: {
    ADMINISTRATION: differs(["CAPTAIN_SUPPORT"], ["BRAIN_SUPPORT"]),
    // The Mothership is a carrier with a Shield Canopy (20).
    CHIVALRY: differs(["OVERRUN"], []),
    // Shields are their defence (20.3).
    FORTIFICATION: differs(["BUILD_FIELD_DEFENSE"], ["FORCE_FIELDS"]),
    // Disintegrator (20.5).
    EXPLOSIVES: differs([], ["DISINTEGRATOR"]),
    // Hover Pods: foot troops need no Port.
    SEAMANSHIP: differs(["BOARDING"], ["HOVER_PODS"]),
  },
  ICE_FOLK: {
    ADMINISTRATION: differs(["CAPTAIN_SUPPORT"], ["WITCH_SUPPORT"]),
    // The Frost Wyrm breathes on a row of units (21).
    CHIVALRY: differs(["OVERRUN"], []),
    // Deep Winter and Brittle (21.7).
    FORTIFICATION: differs(["BUILD_FIELD_DEFENSE"], ["DEEP_WINTER"]),
    EXPLOSIVES: differs([], ["BRITTLE"]),
    // The frozen sea (21.16): they walk on the water instead of sailing, so
    // the whole branch is their own. Fishing Holes stand for Ports and Ice
    // Fortresses for Shipyards; Under the Ice gives the Harbours' +1.
    SHORECRAFT: differs(
      ["BUILD_PORT"],
      ["FREEZE SHALLOW", "BUILD_FISHING_HOLE"],
    ),
    NAVIGATION: differs([], ["FREEZE DEEP"]),
    NAVAL_ENGINEERING: differs(
      ["BUILD_SHIPYARD", "NAVAL_TRAINING_DISCOUNT"],
      ["BUILD_ICE_FORTRESS"],
    ),
    SEAMANSHIP: differs(["RAM", "BOARDING"], ["HARPOONS"]),
    SUBMERSIBLES: differs(["HARBOURS"], ["UNDER_THE_ICE"]),
  },
  DWARF: {
    ADMINISTRATION: differs(["CAPTAIN_SUPPORT"], ["ENGINEER_SUPPORT"]),
    // Engineers build the Clockwork Gunners in the field (22.8).
    MARKSMANSHIP: differs([], ["ASSEMBLE"]),
    // The Ledger of blood debts is the faction's own thing (22.16).
    COMMERCE: differs([], ["COMPOUND_INTEREST"]),
    // The Gyrocopter bombs and never charges, so its bombs get stronger (22.5).
    RAIDING: differs(["CHARGE_BONUS"], ["DIVE"]),
    // The Whirligig hits all around it (22).
    CHIVALRY: differs(["OVERRUN"], []),
    // Dig In (22.7) and Blasting Charges (22.3, 22.9).
    FORTIFICATION: differs(["BUILD_FIELD_DEFENSE"], ["DIG_IN"]),
    EXPLOSIVES: differs([], ["BLASTING_CHARGES"]),
    // Sea Tunnels: the Moles go under the shallows.
    SEAMANSHIP: differs(["BOARDING"], ["SEA_TUNNELS"]),
  },
  CANDY: {
    ADMINISTRATION: differs(["CAPTAIN_SUPPORT"], ["CONFECTIONER_SUPPORT"]),
    // The Chocolate Bunny hops and thumps (23).
    CHIVALRY: differs(["OVERRUN"], []),
    // Home Sweet Home (23.2) and the Peppermint Surprise (23.4).
    FORTIFICATION: differs(["BUILD_FIELD_DEFENSE"], ["HOME_SWEET_HOME"]),
    EXPLOSIVES: differs([], ["PEPPERMINT_SURPRISE"]),
    // Sugar Sails: their ships Sugar Rush.
    SEAMANSHIP: differs(["BOARDING"], ["SUGAR_SAILS"]),
  },
  CULT: {
    // Favour, not Coins, buys their best: the Offering (26.3), the
    // Switcheroo (26.12), the Tentacle and the Gibbering Mass (26.4), and
    // the Herald (26.9). The Knight's and the Swordsman's slots are empty.
    FARMING: differs([], ["OFFERING"]),
    ADMINISTRATION: differs(["CAPTAIN_SUPPORT"], ["SUMMONER_SUPPORT"]),
    SCOUTING: differs([], ["SWITCHEROO"]),
    CHIVALRY: differs(["UNIT_ROLE KNIGHT", "OVERRUN"], ["TENTACLES"]),
    METALLURGY: differs(["UNIT_ROLE SWORDSMAN"], ["SUMMON_MASS"]),
    // Warding Circles: the Idol Bearer's aura is the whole of it (6.2).
    FORTIFICATION: differs(["BUILD_FIELD_DEFENSE"], []),
    EXPLOSIVES: differs([], ["GREAT_SUMMONING"]),
    // Offerings to the Deep: what their ships sink pays Favour.
    SEAMANSHIP: differs(["BOARDING"], ["DEEP_OFFERINGS"]),
  },
};

/**
 * Where the same unlock reads otherwise on the technology card, beyond the
 * faction's names of its units and buildings.
 */
const ALLOWED_TEXTS: Readonly<
  Record<OtherFactionV7, Partial<Record<TechnologyIdV7, readonly string[]>>>
> = {
  // Pillage: "a Raider may still move away afterwards" is the Escape of the
  // Human Raider and the Ice Folk Sled (12.2); the other riders have none.
  UNDEAD: { RAIDING: ["PILLAGE"] },
  // Overrun: only the plural, "Scrap Buggies".
  GOBLIN: { RAIDING: ["PILLAGE"], CHIVALRY: ["OVERRUN"] },
  DINOSAUR: {
    // The Shaman also hatches Eggs (19.4).
    ADMINISTRATION: ["CAPTAIN_SUPPORT"],
    // A hired dinosaur skips the Egg, and the Forge's discount counts for
    // Eggs, which is how dinosaurs are trained.
    COMMERCE: ["HIRE"],
    METALLURGY: ["ARMS_INDUSTRY_DISCOUNT"],
    RAIDING: ["PILLAGE"],
    // Only the plural, "T-Rexes".
    CHIVALRY: ["OVERRUN"],
    // The Horned Prow counts a second tile (naval factions).
    SEAMANSHIP: ["RAM"],
  },
  MARTIAN: { RAIDING: ["PILLAGE"] },
  ICE_FOLK: {
    // They build on their own ice too, by their Fishing Holes (21.16).
    MILLING: ["BUILD_WINDMILL"],
    ADMINISTRATION: ["BUILD_MARKET"],
    SAWMILLING: ["BUILD_SAWMILL"],
    DRILL: ["BUILD_WORKSHOP"],
    METALLURGY: ["BUILD_FORGE"],
    // With Rime the water a Land Grant adds freezes; their links run over
    // ice between Fishing Holes.
    PLANNING: ["LAND_GRANT"],
    SHORECRAFT: ["SEA_LINK"],
  },
  // Ram: only the plural, "Steam Launches".
  DWARF: { RAIDING: ["PILLAGE"], SEAMANSHIP: ["RAM"] },
  CANDY: { RAIDING: ["PILLAGE"] },
  CULT: { RAIDING: ["PILLAGE"] },
};

const nodeOf = (faction: FactionIdV7, id: TechnologyIdV7) => {
  const node = factionTreeV7(faction).nodes.find((entry) => entry.id === id);
  if (node === undefined) throw new Error(`${faction} has no ${id}`);
  return node;
};

/** A card line with the faction's unit and building names made the Humans'. */
function humanWordsV7(line: string, faction: FactionIdV7): string {
  const names = [
    ...UNIT_ROLE_IDS_V7.map((role) => [
      effectiveRoleRuleV7(role, faction).label,
      effectiveRoleRuleV7(role, "ORIGINAL").label,
    ]),
    ...IMPROVEMENT_IDS_V7.map((improvement) => [
      factionBuildingV7(improvement, faction)?.name ?? "",
      improvement.toLowerCase().replaceAll("_", " "),
    ]),
  ]
    .filter(([own]) => own !== "")
    .sort((left, right) => (right[0] ?? "").length - (left[0] ?? "").length);
  return names
    .reduce((text, [own, human]) => text.split(own ?? "").join(human), line)
    .toLowerCase();
}

const linesOf = (
  unlock: TechnologyUnlockV7,
  faction: FactionIdV7,
): readonly string[] =>
  technologyEffectGroupsV7([unlock], faction, { farmsJoin: false })
    .flatMap((group) => group.items)
    .map((line) => humanWordsV7(line, faction));

describe("the shared technologies", () => {
  const human = factionTreeV7("ORIGINAL");

  it.each(OTHERS)("%s: the same tiers, prerequisites and places", (faction) => {
    // The price is a function of the tier and the cities alone.
    expect(
      factionTreeV7(faction).nodes.map((node) => ({
        id: node.id,
        branch: node.branch,
        tier: node.tier,
        prerequisites: node.prerequisites,
      })),
    ).toEqual(
      human.nodes.map((node) => ({
        id: node.id,
        branch: node.branch,
        tier: node.tier,
        prerequisites: node.prerequisites,
      })),
    );
  });

  it.each(OTHERS)("%s: only the recorded differences in effect", (faction) => {
    const found: Partial<Record<TechnologyIdV7, DifferenceV7>> = {};
    for (const node of human.nodes) {
      const own = nodeOf(faction, node.id).unlocks;
      const has = (
        list: readonly TechnologyUnlockV7[],
        unlock: TechnologyUnlockV7,
      ): boolean =>
        list.some((entry) => JSON.stringify(entry) === JSON.stringify(unlock));
      const without = node.unlocks.filter((unlock) => !has(own, unlock));
      const extra = own.filter((unlock) => !has(node.unlocks, unlock));
      if (without.length + extra.length > 0)
        found[node.id] = differs(without.map(nameOf), extra.map(nameOf));
    }
    expect(found).toEqual(ALLOWED[faction]);
  });

  it.each(OTHERS)("%s: a shared effect reads as the Humans'", (faction) => {
    const found: Partial<Record<TechnologyIdV7, string[]>> = {};
    for (const node of human.nodes)
      for (const unlock of nodeOf(faction, node.id).unlocks) {
        if (
          !node.unlocks.some(
            (entry) => JSON.stringify(entry) === JSON.stringify(unlock),
          )
        )
          continue;
        // What a unit can do is the unit's, not the technology's.
        if (unlock.kind === "UNIT_ROLE") continue;
        if (
          JSON.stringify(linesOf(unlock, faction)) !==
          JSON.stringify(linesOf(unlock, "ORIGINAL"))
        )
          (found[node.id] ??= []).push(nameOf(unlock));
      }
    expect(found).toEqual(ALLOWED_TEXTS[faction]);
  });

  it("gives every faction +1 population a dock with Submersibles, and says so", () => {
    for (const faction of FACTION_IDS_V7) {
      const { harbourPopulation } = technologyCapabilitiesV7(
        ["SHORECRAFT", "SEAMANSHIP", "SUBMERSIBLES"],
        faction,
      );
      expect(harbourPopulation, faction).toBe(1);
      expect(dockPopulationV7("PORT", harbourPopulation)).toBe(2);
      // The Ice Folk's own line names their Fishing Holes.
      const card = technologyEffectGroupsV7(
        nodeOf(faction, "SUBMERSIBLES").unlocks,
        faction,
        { farmsJoin: false },
      )
        .flatMap((group) => group.items)
        .join("\n");
      expect(card, faction).toContain(
        faction === "ICE_FOLK"
          ? "each hole gives +1 population"
          : harboursUnlockTextV7(1, faction),
      );
      // The Port's own line counts it once the seat has it.
      expect(buildingRuleTextV7("PORT", faction), faction).toContain(
        "+1 population",
      );
      expect(
        buildingRuleTextV7("PORT", faction, harbourPopulation),
        faction,
      ).toContain("+2 population");
    }
  });
});
