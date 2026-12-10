import {
  CULT_SUMMONED_ROLE_RULES_V7,
  FROG_DEFENSE2_V7,
  FROG_MOVE_V7,
  HERALD_FAVOUR_COST_V7,
  PROCLAIM_RANGE_V7,
  RITUAL_MINIMUM_CHANTERS_V7,
  STARFALL_CHANTER_DAMAGE_V7,
  SWITCHEROO_MIN_RANGE_V7,
  SWITCHEROO_RANGE_V7,
  TENTACLE_MIN_RANGE_V7,
  TENTACLE_RANGE_V7,
  attackAllowanceV7,
  attacksLeftV7,
  beginRitualRejectionV7,
  cityIsCowedV7,
  favourOfV7,
  grabbingTentacleAtV7,
  isRobedCultistV7,
  proclaimRejectionV7,
  switcherooRejectionV7,
  technologyCapabilitiesV7,
  tentacleRejectionV7,
  unitCapabilitiesV7,
  unitIsFrogV7,
  unitRoleRuleV7,
  type BeginRitualPreviewV7,
  type CityId,
  type CommandV7,
  type JoinChantPreviewV7,
  type PlayerEventV7,
  type PlayerViewV7,
  type PublicRitualV7,
  type PublicUnitV7,
  type RitualFizzleReasonV7,
  type RitualKindV7,
  type RitualPreviewV7,
  type StarfallForecastV7,
  type SummoningForecastV7,
  type SwitcherooPreviewV7,
  type UnitId,
} from "../engine/index";
import {
  CULT_FROG_UNIT_SUBJECT_V7,
  unitArtSubjectV7,
  type ArtSubjectV7,
} from "../assets/chibi-art-v7";
import { portraitSubjectV7 } from "../assets/chibi-ui-art-v7";
import { unitDisplayNameV7 } from "./dinosaur-presentation-v7";
import { presentedUnitFactionV7 } from "./neutral-presentation-v7";
import {
  CHANNEL_ALREADY_ACTED_V7,
  CHANNEL_EMBARKED_V7,
  favourCostTextV7,
  strandsTextV7,
} from "./cult-channel-presentation-v7";
import { playerPossessiveV7, playerSubjectV7 } from "./player-names-v7";

/**
 * The Cultists of the Ancient Ones, rituals, hexes and tricks in the
 * interface (bead `pulp_wars-mch9.19`; docs/product/RULESET_7_CULTISTS.md
 * sections 7, 8.2, 8.6, 9, and 14.3; docs/ui/BOARD_TARGETING.md section
 * 3.9): the words of Star-fall, the Great Summoning, Proclaim, Ribbit (the
 * Hexer's attack since `pulp_wars-n5fa`, 7r130: its preview line only),
 * Switcheroo, and Tentacle: the buttons and their reasons, the marks'
 * labels, the cursor's sentences, the unit card's chips, a frog's real
 * numbers, and the notices. (Pick Me! retired with the Chosen: the Cult
 * redesign, `pulp_wars-mch9.31`.) This module imports the engine only and
 * names no tile and no ID.
 */

/**
 * The six actions the dock aims with one button each. Join the chant
 * (the Cult redesign, `pulp_wars-mch9.34`) has a button only while it is
 * offered; its icon on the casting Stargazer is the tile-action badge.
 * (Ribbit's button went with its command: `pulp_wars-n5fa`, 7r130, the
 * Hexer's attack frogs.)
 */
export const CULT_TRICK_KINDS_V7 = [
  "STARFALL",
  "GREAT_SUMMONING",
  "PROCLAIM",
  "SWITCHEROO",
  "TENTACLE",
  "JOIN_CHANT",
] as const;
export type CultTrickKindV7 = (typeof CULT_TRICK_KINDS_V7)[number];

export const STARFALL_LABEL_V7 = "Star-fall";
export const GREAT_SUMMONING_LABEL_V7 = "Great Summoning";
export const PROCLAIM_LABEL_V7 = "Proclaim";
export const RIBBIT_LABEL_V7 = "Ribbit";
export const SWITCHEROO_LABEL_V7 = "Switcheroo";
export const TENTACLE_LABEL_V7 = "Tentacle";
export const JOIN_CHANT_LABEL_V7 = "Join the chant";

export const CULT_TRICK_LABELS_V7: Readonly<Record<CultTrickKindV7, string>> = {
  STARFALL: STARFALL_LABEL_V7,
  GREAT_SUMMONING: GREAT_SUMMONING_LABEL_V7,
  PROCLAIM: PROCLAIM_LABEL_V7,
  SWITCHEROO: SWITCHEROO_LABEL_V7,
  TENTACLE: TENTACLE_LABEL_V7,
  JOIN_CHANT: JOIN_CHANT_LABEL_V7,
};

/** The card texts (sections 7.2, 8.2, 8.6, and 9). */
export const CULT_TRICK_TOOLTIPS_V7: Readonly<Record<CultTrickKindV7, string>> =
  {
    STARFALL:
      "It chants alone. When you end your turn a star hits every unit on the marked tile and the eight around it, friend and foe. Cultists beside it can join the chant this turn to make it hit harder",
    GREAT_SUMMONING: `It and three or more cultists beside it chant, for ${HERALD_FAVOUR_COST_V7} Favour. At the start of your next turn the Herald stands on the marked tile and they all channel it`,
    PROCLAIM: `KNEEL! An enemy city within ${PROCLAIM_RANGE_V7} tiles hides in its cellars: no income and no city action until its owner's turn ends`,
    SWITCHEROO: `It and a unit ${SWITCHEROO_MIN_RANGE_V7} to ${SWITCHEROO_RANGE_V7} tiles away swap places, friend or foe. Never a neighbour, never on a city or village`,
    TENTACLE: `Up comes a Tentacle ${TENTACLE_MIN_RANGE_V7} or ${TENTACLE_RANGE_V7} tiles away. It belongs to nobody, and slaps and grabs whoever is weakest beside it`,
    JOIN_CHANT: `It chants with the Stargazer beside it, so the star hits ${STARFALL_CHANTER_DAMAGE_V7} harder. Give it another order this turn and it stops chanting`,
  };

/** The instruction of each aimed action. */
export const CULT_TRICK_PICKS_V7: Readonly<Record<CultTrickKindV7, string>> = {
  STARFALL: "Choose the tile the star falls on",
  GREAT_SUMMONING: "Choose a tile next to it for the Herald",
  PROCLAIM: "Choose an enemy city",
  SWITCHEROO: "Choose a unit to swap places with",
  TENTACLE: "Choose a tile for the Tentacle",
  JOIN_CHANT: "Choose the Stargazer to chant with",
};

/** The one confirmation of a chosen mark. */
export const RITUAL_BEGIN_V7 = "Begin";
/** What the cursor adds once a mark is chosen. */
export const RITUAL_CONFIRM_HINT_V7 = "Choose it again to begin";

/** The offered commands of one action of the unit `unitId`. */
export function cultTrickCommandsV7(
  commands: readonly CommandV7[],
  kind: CultTrickKindV7,
  unitId: UnitId,
): readonly CommandV7[] {
  return commands.filter((command) =>
    kind === "STARFALL" || kind === "GREAT_SUMMONING"
      ? command.kind === "BEGIN_RITUAL" &&
        command.ritual === kind &&
        command.unitId === unitId
      : command.kind === kind && command.unitId === unitId,
  );
}

// ------------------------------------------------------- The reasons ---

export const TRICK_FROGGED_V7 = "A frog can only hop";
export const STARFALL_MOVED_V7 = "It must not have moved this turn";
export const GREAT_SUMMONING_NO_TILE_V7 = "No tile next to it for the Herald";
export const PROCLAIM_NO_ATTACK_V7 = "No attack left this turn";
export const PROCLAIM_OUT_OF_REACH_V7 = `No enemy city within ${PROCLAIM_RANGE_V7} tiles`;
export const PROCLAIM_COWED_V7 = "The city is Cowed already";
export const HEX_SPENT_V7 = "Spent: ready again next turn";
export const SWITCHEROO_NO_TARGET_V7 = `Nobody ${SWITCHEROO_MIN_RANGE_V7} to ${SWITCHEROO_RANGE_V7} tiles away to swap with`;
export const TENTACLE_EXISTS_V7 = "Its Tentacle is still up";
export const TENTACLE_NO_TILE_V7 = `No free tile ${TENTACLE_MIN_RANGE_V7} or ${TENTACLE_RANGE_V7} tiles away`;
/**
 * One tile, one meaning (`pulp_wars-n5fa`, 7r130): the line a Hexer's attack
 * preview shows when the shot frogs its surviving target (as Frost Breath's
 * "Frost Breath: target Frozen").
 */
export const RIBBIT_PREVIEW_V7 = `${RIBBIT_LABEL_V7}: target becomes a frog`;

/** Ribbit's note of an attack's public preview: none or one. */
export function ribbitCombatNotesV7(preview: {
  readonly ribbitApplied?: boolean;
}): readonly string[] {
  return preview.ribbitApplied === true ? [RIBBIT_PREVIEW_V7] : [];
}

/** "Needs 3 cultists beside it that have not acted". */
export function greatSummoningChantersTextV7(): string {
  return `Needs ${RITUAL_MINIMUM_CHANTERS_V7.GREAT_SUMMONING} cultists beside it that have not acted`;
}

/** "Needs 18 Favour". */
export function ritualNeedsFavourTextV7(cost: number): string {
  return `Needs ${cost} Favour`;
}

function abilitiesOf(
  view: PlayerViewV7,
  unit: PublicUnitV7,
): readonly string[] {
  return unitRoleRuleV7(view, unit).abilities;
}

/**
 * Tile facts that know no tile: the rules that read the actor answer
 * before the one that reads a tile, so only the last reason (`TILE`) comes
 * from them.
 */
const NO_TILE_FACTS = {
  tile: () => undefined,
  occupied: () => true,
  chest: () => false,
  curiosity: () => false,
  ice: () => false,
  allied: () => false,
  obstacle: () => true,
} as unknown as Parameters<typeof beginRitualRejectionV7>[1];

/**
 * Why the viewer's unit has no `kind` to use, or null when it is offered or
 * its button should not be shown at all (not its ability, not the viewer's
 * unit, or a technology it lacks). The reason is the engine's own first
 * failing rule.
 */
export function cultTrickUnavailableTextV7(
  view: PlayerViewV7,
  unit: PublicUnitV7,
  kind: CultTrickKindV7,
  offered: boolean,
): string | null {
  if (offered || unit.ownerId !== view.viewer.id) return null;
  const abilities = abilitiesOf(view, unit);
  const frog = unitIsFrogV7(view, unit);
  switch (kind) {
    case "STARFALL":
    case "GREAT_SUMMONING": {
      // The Summoner's own tile is never a legal mark: every rule of the
      // leader answers first, and `TILE` is what is left.
      const rejection = beginRitualRejectionV7(
        view,
        NO_TILE_FACTS,
        {
          favour: favourOfV7(view, view.viewer.id),
          greatSummoning: technologyCapabilitiesV7(
            view.viewer.researchedTechs,
            view.viewer.faction,
          ).greatSummoning,
        },
        view.units,
        unit,
        kind,
        unit.at,
      );
      if (
        rejection === null ||
        rejection.code === "UNIT_ROLE_INVALID" ||
        rejection.code === "TECH_REQUIRED"
      )
        return null;
      if (frog) return TRICK_FROGGED_V7;
      if (rejection.code === "UNIT_ALREADY_ACTED")
        return CHANNEL_ALREADY_ACTED_V7;
      if (rejection.code === "INSUFFICIENT_FAVOUR")
        return ritualNeedsFavourTextV7(rejection.cost);
      if (rejection.reason === "EMBARKED") return CHANNEL_EMBARKED_V7;
      if (rejection.reason === "MOVED") return STARFALL_MOVED_V7;
      if (rejection.reason === "CHANTERS") {
        // (A star needs no chanter since the Cult redesign,
        // `pulp_wars-mch9.34`: only the Great Summoning says this.)
        // Without a circle beside the Summoner (three robed cultists,
        // whatever they did this turn) there is no button: a Summoner on
        // its own business keeps a short dock.
        const circle = view.units.filter(
          (other) =>
            other.id !== unit.id &&
            other.ownerId === unit.ownerId &&
            Math.max(
              Math.abs(other.at.x - unit.at.x),
              Math.abs(other.at.y - unit.at.y),
            ) === 1 &&
            isRobedCultistV7(view, other) &&
            abilitiesOf(view, other).includes("CHANNEL"),
        ).length;
        return circle >= RITUAL_MINIMUM_CHANTERS_V7.GREAT_SUMMONING
          ? greatSummoningChantersTextV7()
          : null;
      }
      return kind === "GREAT_SUMMONING" ? GREAT_SUMMONING_NO_TILE_V7 : null;
    }
    case "PROCLAIM": {
      if (!abilities.includes("PROCLAIM")) return null;
      const cities = view.cities.filter(
        (city) => city.ownerId !== unit.ownerId,
      );
      const rejections = cities.map((city) =>
        proclaimRejectionV7(view, unit, city),
      );
      const first = proclaimRejectionV7(view, unit, undefined);
      if (first === null || first.code === "UNIT_ROLE_INVALID") return null;
      if (first.code === "UNIT_ALREADY_ACTED") return PROCLAIM_NO_ATTACK_V7;
      const reasons = rejections.flatMap((entry) =>
        entry?.code === "PROCLAIM_NOT_LEGAL" ? [entry.reason] : [],
      );
      // The nearer miss first: a city in reach that kneels already.
      if (reasons.includes("COWED")) return PROCLAIM_COWED_V7;
      return reasons.includes("RANGE") ? PROCLAIM_OUT_OF_REACH_V7 : null;
    }
    case "SWITCHEROO": {
      if (!abilities.includes("SWITCHEROO")) return null;
      const researched = view.viewer.researchedTechs;
      const unlocked = unitCapabilitiesV7(view, unit, researched).switcheroo;
      // Without Familiars (the technology) there is no button.
      if (!unlocked) return null;
      const rejection = switcherooRejectionV7(
        view,
        NO_TILE_FACTS,
        unlocked,
        { engineering: false, navigation: false },
        unit,
        undefined,
      );
      if (rejection === null || rejection.code === "UNIT_ROLE_INVALID")
        return null;
      if (frog) return TRICK_FROGGED_V7;
      if (rejection.code === "UNIT_ALREADY_ACTED")
        return CHANNEL_ALREADY_ACTED_V7;
      if (rejection.reason === "EMBARKED") return CHANNEL_EMBARKED_V7;
      return rejection.reason === "COOLDOWN"
        ? HEX_SPENT_V7
        : SWITCHEROO_NO_TARGET_V7;
    }
    case "TENTACLE": {
      if (!abilities.includes("TENTACLE")) return null;
      // The Cult redesign (`pulp_wars-mch9.31`): the Summoner's Tentacle
      // needs Tentacles; without the technology there is no button.
      const unlocked = unitCapabilitiesV7(
        view,
        unit,
        view.viewer.researchedTechs,
      ).tentacles;
      if (!unlocked) return null;
      const rejection = tentacleRejectionV7(
        view,
        NO_TILE_FACTS,
        unlocked,
        unit,
        unit.at,
      );
      if (rejection === null || rejection.code === "UNIT_ROLE_INVALID")
        return null;
      if (frog) return TRICK_FROGGED_V7;
      if (rejection.code === "UNIT_ALREADY_ACTED")
        return CHANNEL_ALREADY_ACTED_V7;
      if (rejection.reason === "EMBARKED") return CHANNEL_EMBARKED_V7;
      return rejection.reason === "EXISTS"
        ? TENTACLE_EXISTS_V7
        : TENTACLE_NO_TILE_V7;
    }
    // The Cult redesign (`pulp_wars-mch9.34`): a button only while a join
    // is offered (no star beside it is no reason to show one).
    case "JOIN_CHANT":
      return null;
  }
}

/** "+3": what a cultist who joins the chant adds to the star. */
export const JOIN_CHANT_TARGET_LABEL_V7 = `+${STARFALL_CHANTER_DAMAGE_V7}`;

/** The cursor's sentence for the Stargazer a join targets. */
export function joinChantTargetNameV7(preview: JoinChantPreviewV7): string {
  const kills = preview.newlyKills.length;
  return `Join this Stargazer's chant: its star hits ${preview.damageAfter} instead of ${preview.damageBefore}${kills > 0 ? `, and ${kills} more ${kills === 1 ? "unit dies" : "units die"}` : ""}.`;
}

// ------------------------------------------------ Marks and sentences ---

/** "−6": what a star takes from a unit. */
export function starfallHitLabelV7(damage: number): string {
  return `−${damage}`;
}

/** The label on a tile's unit that a Great Summoning's mark decides. */
export function summoningMarkLabelV7(
  forecast: SummoningForecastV7,
): string | null {
  if (forecast.outcome === "BLOCKED") return "Blocks";
  if (forecast.outcome === "CONSUMES") return `+${forecast.favour} Favour`;
  return null;
}

/**
 * "when you end your turn" or "at the end of the Cultists' turn" (the Cult
 * buff, `pulp_wars-k1li`: when a star lands).
 */
function endOfTurnOf(view: PlayerViewV7, playerId: number): string {
  return playerId === view.viewer.id
    ? "when you end your turn"
    : `at the end of ${playerPossessiveV7(view, playerId, "its owner's")} turn`;
}

/** "your next turn" or "the Martians' next turn". */
function nextTurnOf(view: PlayerViewV7, playerId: number): string {
  return `${playerPossessiveV7(view, playerId, "its owner's")} next turn`;
}

/** "6 damage to every unit on these nine tiles". */
function starfallSentence(forecast: StarfallForecastV7): string {
  const hit = forecast.results.length;
  const kills = forecast.results.filter((entry) => entry.dies).length;
  return [
    `${forecast.damage} damage to every unit on the nine tiles`,
    hit === 0
      ? "nobody stands there now"
      : `${hit} ${hit === 1 ? "unit" : "units"} there now${kills > 0 ? `, ${kills} would die` : ""}`,
  ].join(": ");
}

/** What the Great Summoning does on its mark, in one clause. */
function summoningSentence(forecast: SummoningForecastV7): string {
  const strands = `the Herald starts with ${forecast.strands} of the ${forecast.control} strands it needs`;
  if (forecast.outcome === "BLOCKED")
    return "the unit on it blocks the Herald, and the Favour is lost";
  if (forecast.outcome === "CONSUMES")
    return `the unit on it is consumed for ${forecast.favour} Favour, and ${strands}`;
  return strands;
}

/** The cursor's sentence for a mark being chosen (an offered ritual). */
export function beginRitualTargetNameV7(preview: BeginRitualPreviewV7): string {
  if (preview.starfall !== null)
    return `Star-fall here when you end your turn: ${starfallSentence(preview.starfall)}.`;
  if (preview.summoning !== null)
    return `The Herald arrives here at the start of your next turn: ${summoningSentence(preview.summoning)}. ${favourCostTextV7(preview.favour)}.`;
  return "";
}

/** The cursor's sentence for a Star-fall mark before any forecast. */
export function starfallTargetNameV7(damage: number): string {
  return `Star-fall here when you end your turn: ${damage} damage to every unit on the nine tiles, friend and foe.`;
}

/**
 * The summary of a chosen mark in the dock: "6 damage · 3 units · 1 of
 * yours" for a star, "4 / 3 · consumes +18 Favour" for the Herald.
 */
export function beginRitualSummaryV7(
  view: PlayerViewV7,
  preview: BeginRitualPreviewV7,
): string {
  const chanters = preview.chanterUnitIds.length;
  const chant = `${chanters} ${chanters === 1 ? "chanter" : "chanters"}`;
  if (preview.starfall !== null) {
    const hits = preview.starfall.results;
    const own = hits.filter((entry) => entry.ownerId === view.viewer.id).length;
    // A star begins alone (the Cult redesign, `pulp_wars-mch9.34`): its
    // joiners come after the begin.
    return [
      chanters === 0 ? null : chant,
      `${preview.starfall.damage} damage`,
      `${hits.length} ${hits.length === 1 ? "unit" : "units"}`,
      own > 0 ? `${own} of yours` : null,
    ]
      .filter((part): part is string => part !== null)
      .join(" · ");
  }
  const summoning = preview.summoning;
  if (summoning === null) return chant;
  return [
    chant,
    summoning.outcome === "BLOCKED"
      ? "blocked now"
      : strandsTextV7(summoning.strands, summoning.control),
    summoning.outcome === "CONSUMES"
      ? `consumes +${summoning.favour} Favour`
      : null,
  ]
    .filter((part): part is string => part !== null)
    .join(" · ");
}

/** The cursor's sentence for a ritual under way, for any viewer. */
export function ritualMarkNameV7(
  view: PlayerViewV7,
  preview: RitualPreviewV7,
): string {
  const when = `at the start of ${nextTurnOf(view, preview.ritual.playerId)}`;
  // The Cult buff (`pulp_wars-k1li`): a star lands as its seat ends the
  // turn it was cast in.
  if (preview.starfall !== null)
    return `Star-fall lands here ${endOfTurnOf(view, preview.ritual.playerId)}: ${starfallSentence(preview.starfall)}. Disrupt its circle and nothing happens.`;
  if (preview.summoning !== null)
    return `The Herald arrives here ${when}: ${summoningSentence(preview.summoning)}. A healthy unit on this tile blocks it.`;
  return `A ritual completes ${when}.`;
}

/** "Star-fall" or "the Great Summoning". */
export function ritualNameV7(kind: RitualKindV7): string {
  return kind === "STARFALL" ? STARFALL_LABEL_V7 : "the Great Summoning";
}

/** The label at a city an armed Proclaim may cow. */
export const PROCLAIM_TARGET_LABEL_V7 = "Kneel!";

/** The cursor's sentence for a Proclaim target. */
export function proclaimTargetNameV7(attacksLeftAfter: number): string {
  return `Proclaim at this city: it earns nothing and has no city action until its owner's turn ends. ${attacksLeftAfter === 0 ? "The Herald has no attack left after it" : `The Herald keeps ${attacksLeftAfter} attack`}.`;
}

/** What a hex or a swap also breaks, as a short label, or null. */
export function trickBreaksLabelV7(facts: {
  readonly holdsStrand: boolean;
  readonly inRitual: boolean;
}): string | null {
  if (facts.holdsStrand) return "Strand breaks";
  return facts.inRitual ? "Leaves the circle" : null;
}

/** The label at a unit an armed Switcheroo may swap with. */
export const SWITCHEROO_TARGET_LABEL_V7 = "Swap";

/** The cursor's sentence for a Switcheroo target. */
export function switcherooTargetNameV7(
  target: string,
  own: boolean,
  preview: SwitcherooPreviewV7,
): string {
  const breaks = trickBreaksLabelV7({
    holdsStrand: preview.targetHoldsStrand,
    inRitual: preview.targetInRitual,
  });
  return `Swap places with ${own ? "your" : "this"} ${target}.${breaks === null ? "" : ` ${breaks}.`}${preview.targetGrabbed ? " The Tentacle lets go of it." : ""}`;
}

/** The label on the unit an aimed Tentacle would slap at once. */
export const TENTACLE_SLAP_LABEL_V7 = "Slapped";

/** The cursor's sentence for a Tentacle tile. */
export function tentacleTileNameV7(slapped: string | null): string {
  return `Call a Tentacle up here. ${slapped === null ? "Nobody stands beside it now" : `It slaps and grabs ${slapped} at once`}.`;
}

// ------------------------------------------------------ A frog's card ---

/** "0.5": a frog's flat Defense. */
export function frogDefenseTextV7(): string {
  return String(FROG_DEFENSE2_V7 / 2);
}

/**
 * Section 9.1: what the card of a frog shows in place of the unit's own
 * numbers: its flat Defense, its one Move, and no Attack. Null for a unit
 * that is no frog.
 */
export function frogCardStatsV7(
  view: PlayerViewV7,
  unit: PublicUnitV7,
): {
  readonly defense: string;
  readonly move: string;
  readonly attack: string;
} | null {
  return unitIsFrogV7(view, unit)
    ? {
        defense: frogDefenseTextV7(),
        move: String(FROG_MOVE_V7),
        attack: "—",
      }
    : null;
}

// ------------------------------------------------------ A frog's look ---

/** What a frog is called, whatever it was. */
export const FROG_NAME_V7 = "Frog";

/** "Frog (Knight)": a frog's name in one line (the cursor, the board). */
export function frogNameV7(original: string): string {
  return `${FROG_NAME_V7} (${original})`;
}

/**
 * How a unit that is a frog is shown (bead `pulp_wars-mch9.26`): it is
 * drawn as the frog, and a small round badge shows what it was.
 */
export interface FrogLookV7 {
  /** The sprite it is drawn as: the frog, for every victim. */
  readonly subject: typeof CULT_FROG_UNIT_SUBJECT_V7;
  /** The name of what it was: "Knight". */
  readonly original: string;
  /** The portrait of what it was, for the badge. */
  readonly portraitSubject: ArtSubjectV7;
  /** The sprite of what it was: the badge without a portrait. */
  readonly artSubject: ArtSubjectV7;
  /**
   * A frog at sea: its transport keeps its look (the boat is what is on the
   * water, and the engine's frog rules are a land unit's) and the badge
   * shows the frog instead.
   */
  readonly afloat: boolean;
}

/**
 * The frog look of a visible unit, any owner's (the frogs are public), or
 * null for a unit that is no frog.
 */
export function frogLookV7(
  view: PlayerViewV7,
  unit: PublicUnitV7,
): FrogLookV7 | null {
  if (!unitIsFrogV7(view, unit)) return null;
  const faction = presentedUnitFactionV7(view, unit);
  // A Gingerbread Man is its Giant's art (the board draws it small).
  const role = unit.variant === "GINGERBREAD_MAN" ? "JUGGERNAUT" : unit.role;
  return {
    subject: CULT_FROG_UNIT_SUBJECT_V7,
    original: unitDisplayNameV7(view, { ...unit, form: "LAND" }),
    portraitSubject: portraitSubjectV7(role, faction),
    artSubject: unitArtSubjectV7({ role, form: "LAND", faction }),
    afloat: unit.form !== "LAND",
  };
}

// ------------------------------------------------------------- Chips ---

/** A status chip of the selected unit's card. */
export interface CultTrickChipV7 {
  readonly id: "chanting" | "frog" | "grabbed" | "hex-spent" | "attacks";
  readonly label: string;
  /** Its one sentence (the tooltip and the accessible name). */
  readonly status: string;
  /** The raster asked for; the chip shows its word alone without one. */
  readonly icon:
    | `ICON:STATUS:${"CANDLELIT" | "FROG" | "GRABBED"}`
    | "ICON:ACTION:SWITCHEROO"
    | null;
  /** A harm done to the unit: the chip takes the loss colour. */
  readonly harm?: true;
  /** A Herald's attacks: how many of its pips are lit. */
  readonly pips?: { readonly lit: number; readonly of: number };
}

/** The ritual `unit` takes part in, as its leader or a chanter. */
export function ritualOfUnitV7(
  view: PlayerViewV7,
  unitId: UnitId,
): PublicRitualV7 | null {
  return (
    tricksOfV7(view).rituals.find(
      (ritual) =>
        ritual.leaderUnitId === unitId ||
        ritual.chanterUnitIds.includes(unitId),
    ) ?? null
  );
}

/**
 * The chips of rituals, hexes and tricks on a visible unit's card, any
 * owner's (all of it is public): a chanter, a frog, a unit a Tentacle
 * holds, a spent trick, and the attacks an own Herald has left.
 */
export function cultTrickChipsV7(
  view: PlayerViewV7,
  unit: PublicUnitV7,
): readonly CultTrickChipV7[] {
  const chips: CultTrickChipV7[] = [];
  const ritual = ritualOfUnitV7(view, unit.id);
  if (ritual !== null)
    chips.push({
      id: "chanting",
      label: ritual.leaderUnitId === unit.id ? "Leads the chant" : "Chanting",
      status: `It chants for ${ritualNameV7(ritual.kind)}, and everyone who has explored its tile sees it. Hurt it to half its HP or less, move it, or hex it and it leaves the circle${
        // `pulp_wars-mch9.61`: an own joiner may still be given another
        // order this turn, which takes it out of the chant.
        ritual.kind === "STARFALL" &&
        ritual.leaderUnitId !== unit.id &&
        unit.ownerId === view.viewer.id &&
        view.turnOrder[view.activeSeatIndex] === view.viewer.id
          ? ". Give it another order this turn and it stops chanting"
          : ""
      }`,
      icon: "ICON:STATUS:CANDLELIT",
    });
  if (unitIsFrogV7(view, unit))
    chips.push({
      id: "frog",
      label: "Frog",
      status: `A frog until its owner's next turn ends: Defense ${frogDefenseTextV7()}, Move ${FROG_MOVE_V7}, no attack, no strike back, no capture. A healer cures it`,
      icon: "ICON:STATUS:FROG",
      harm: true,
    });
  if (grabbingTentacleAtV7(view, unit.id) !== null)
    chips.push({
      id: "grabbed",
      label: "Grabbed",
      status:
        "A Tentacle holds it: it can move only to tiles next to that Tentacle",
      icon: "ICON:STATUS:GRABBED",
      harm: true,
    });
  const cooldown = tricksOfV7(view).hexCooldowns.find(
    (entry) => entry.unitId === unit.id,
  );
  if (cooldown !== undefined)
    chips.push({
      id: "hex-spent",
      label: "Spent",
      status:
        cooldown.turnsRemaining >= 2
          ? "It used its trick: it cannot use it on its owner's next turn"
          : "It used its trick last turn: it is ready again next turn",
      // Only a Familiar's Switcheroo waits a turn since `pulp_wars-n5fa`
      // (7r130; a Hexer's Ribbit did too before).
      icon: "ICON:ACTION:SWITCHEROO",
    });
  // Ravage (section 4.2): an own Herald's attacks left of its two.
  if (
    unit.ownerId === view.viewer.id &&
    abilitiesOf(view, unit).includes("RAVAGE")
  ) {
    const of = attackAllowanceV7(view, unit);
    const lit = attacksLeftV7(view, unit);
    chips.push({
      id: "attacks",
      label: "Attacks",
      status: `Ravage: ${lit} of its ${of} attacks left this turn. A Proclaim takes one`,
      icon: null,
      pips: { lit, of },
    });
  }
  return chips;
}

/** The Cowed line of a city's panel, for any viewer that sees the city. */
export const COWED_LABEL_V7 = "Cowed";
export const COWED_TOOLTIP_V7 =
  "A Herald Proclaimed at it: no income and no city action until its owner's turn ends";
/** The banner over a Cowed city on the board. */
export const COWED_BANNER_V7 = "KNEEL!";

/** Whether the city is Cowed in the viewer's view. */
export function cityCowedV7(view: PlayerViewV7, cityId: CityId): boolean {
  return cityIsCowedV7(view, cityId);
}

// ----------------------------------------------------------- Notices ---

const FIZZLE_REASONS_V7: Readonly<Record<RitualFizzleReasonV7, string>> = {
  LEADER: "its leader was disrupted",
  CHANTERS: "too few cultists still chant",
  BLOCKED: "the mark was blocked",
};

function seat(view: PlayerViewV7, playerId: number): string {
  return playerSubjectV7(view, playerId);
}

function unitLabel(view: PlayerViewV7, unitId: UnitId): string | null {
  const unit = view.units.find((candidate) => candidate.id === unitId);
  return unit === undefined ? null : unitRoleRuleV7(view, unit).label;
}

const capital = (text: string): string =>
  text.charAt(0).toUpperCase() + text.slice(1);

/**
 * The notice of a boundary's ritual, hex and trick events (section 14.3),
 * for what the board alone might not explain: a ritual begun by another
 * seat, a ritual that fizzled, a star that fell, a Herald that arrived, a
 * unit consumed, a city Cowed, and a unit of the viewer's hexed, swapped
 * away or grabbed. It names no tile and no ID.
 */
export function cultTrickNoticePartsV7(
  events: readonly PlayerEventV7[],
  before: PlayerViewV7,
  after: PlayerViewV7,
): readonly string[] {
  const viewerId = after.viewer.id;
  const parts: string[] = [];
  for (const event of events) {
    switch (event.kind) {
      case "RITUAL_BEGUN":
        parts.push(
          event.playerId === viewerId
            ? event.ritual === "STARFALL"
              ? `${capital(ritualNameV7(event.ritual))} begun: it lands when you end your turn`
              : `${capital(ritualNameV7(event.ritual))} begun: it completes at the start of your next turn`
            : event.ritual === "STARFALL"
              ? `${seat(after, event.playerId)} begin ${ritualNameV7(event.ritual)}: it lands when their turn ends`
              : `${seat(after, event.playerId)} begin ${ritualNameV7(event.ritual)}: break its circle before their next turn`,
        );
        break;
      case "RITUAL_FIZZLED":
        parts.push(
          `${capital(playerPossessiveV7(after, event.playerId))} ${ritualNameV7(event.ritual).replace(/^the /, "")} fizzled: ${FIZZLE_REASONS_V7[event.reason]}`,
        );
        break;
      case "STAR_FELL":
        parts.push(`The star fell: ${event.damage} damage`);
        break;
      case "UNIT_CONSUMED": {
        const name = unitLabel(before, event.victimUnitId) ?? "unit";
        if (event.playerId === viewerId)
          parts.push(`${name} consumed: +${event.favour} Favour`);
        else if (event.victimOwnerId === viewerId)
          parts.push(`The Great Summoning consumed your ${name}`);
        break;
      }
      case "HERALD_ARRIVED":
        parts.push(
          event.playerId === viewerId
            ? `The ${CULT_SUMMONED_ROLE_RULES_V7.HERALD.label} arrives`
            : `${capital(playerPossessiveV7(after, event.playerId))} ${CULT_SUMMONED_ROLE_RULES_V7.HERALD.label} arrives`,
        );
        break;
      case "CITY_COWED":
        if (event.cityOwnerId === viewerId)
          parts.push(
            "KNEEL! Your city is Cowed: no income and no city action this turn",
          );
        else if (event.playerId === viewerId)
          parts.push("KNEEL! The city is Cowed");
        break;
      case "UNIT_FROGGED": {
        const name = unitLabel(after, event.targetUnitId) ?? "unit";
        if (event.targetOwnerId === viewerId)
          parts.push(`Your ${name} is a frog until your next turn ends`);
        else if (event.playerId === viewerId)
          parts.push(`Ribbit! The ${name} is a frog`);
        break;
      }
      case "UNITS_SWAPPED":
        if (event.targetOwnerId === viewerId && event.playerId !== viewerId)
          parts.push(
            `Switcheroo! Your ${unitLabel(after, event.targetUnitId) ?? "unit"} was swapped away`,
          );
        break;
      case "TENTACLE_ROSE":
        if (event.playerId !== viewerId) parts.push("A Tentacle rises");
        break;
      case "UNIT_GRABBED": {
        const grabbed = after.units.find(
          (candidate) => candidate.id === event.targetUnitId,
        );
        if (grabbed?.ownerId === viewerId)
          parts.push(
            `A Tentacle grabs your ${unitRoleRuleV7(after, grabbed).label}`,
          );
        break;
      }
      default:
        break;
    }
  }
  return parts;
}

// ------------------------------------------------------- The cursor ---

/** The ritual, hex and trick lists of a view; empty in an older view. */
export function tricksOfV7(view: PlayerViewV7): {
  readonly rituals: PlayerViewV7["cult"]["rituals"];
  readonly cowed: PlayerViewV7["cult"]["cowed"];
  readonly frogs: PlayerViewV7["cult"]["frogs"];
  readonly hexCooldowns: PlayerViewV7["cult"]["hexCooldowns"];
  readonly tentacles: PlayerViewV7["cult"]["tentacles"];
} {
  const cult = (view as { readonly cult?: Partial<PlayerViewV7["cult"]> }).cult;
  return {
    rituals: cult?.rituals ?? [],
    cowed: cult?.cowed ?? [],
    frogs: cult?.frogs ?? [],
    hexCooldowns: cult?.hexCooldowns ?? [],
    tentacles: cult?.tentacles ?? [],
  };
}

/**
 * What the cursor reads of rituals, hexes and tricks on a tile, for any
 * viewer: the mark of a ritual under way and what it will do, a tile in a
 * star's path, a Cowed city, and the hex on the unit that stands there.
 * `forecast` gives a ritual's forecast (the engine's `previewRitualV7`).
 */
export function cultTrickTileLinesV7(
  view: PlayerViewV7,
  at: { readonly x: number; readonly y: number },
  forecast: (ritual: PublicRitualV7) => RitualPreviewV7,
): readonly string[] {
  const tricks = tricksOfV7(view);
  const lines: string[] = [];
  const here = (other: { readonly x: number; readonly y: number }): boolean =>
    other.x === at.x && other.y === at.y;
  for (const ritual of tricks.rituals) {
    if (ritual.at === null) continue;
    if (here(ritual.at)) {
      lines.push(ritualMarkNameV7(view, forecast(ritual)).replace(/\.$/, ""));
      continue;
    }
    if (
      ritual.kind === "STARFALL" &&
      Math.max(Math.abs(ritual.at.x - at.x), Math.abs(ritual.at.y - at.y)) === 1
    ) {
      const star = forecast(ritual).starfall;
      if (star !== null)
        lines.push(
          `In a star's path: ${star.damage} damage ${endOfTurnOf(view, ritual.playerId)}`,
        );
    }
  }
  const city = view.cities.find((candidate) => here(candidate.at));
  if (
    city !== undefined &&
    tricks.cowed.some((entry) => entry.cityId === city.id)
  )
    lines.push(`${COWED_LABEL_V7}: ${COWED_TOOLTIP_V7}`);
  const unit = view.units.find((candidate) => here(candidate.at));
  if (unit !== undefined)
    for (const chip of cultTrickChipsV7(view, unit))
      if (chip.id !== "attacks") lines.push(`${chip.label}: ${chip.status}`);
  return lines;
}
