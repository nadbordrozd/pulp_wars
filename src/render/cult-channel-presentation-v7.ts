import {
  CHANNEL_RANGE_V7,
  CULT_SUMMONED_ROLE_RULES_V7,
  FAVOUR_CAP_V7,
  HERALD_HUNGER_FAVOUR_V7,
  HORROR_FAVOUR_COST_V7,
  IMP_FAVOUR_COST_V7,
  MASS_FAVOUR_COST_V7,
  SUMMONER_TRICKLE_FAVOUR_V7,
  anchorRejectionV7,
  booRejectionV7,
  channelRejectionV7,
  daemonRoleV7,
  favourOfV7,
  previewAnchorV7,
  previewBooV7,
  previewChannelV7,
  previewRampageV7,
  previewSummonV7,
  previewWardenV7,
  publicAwestruckBearersV7,
  publicDraggingMassV7,
  publicDraggingKrakenV7,
  summonHelperLegalV7,
  summonNeedsHelperV7,
  summonRejectionV7,
  technologyDisplayNameV7,
  trickleSummonersV7,
  unitCapabilitiesV7,
  SUMMON_DAEMONS_V7,
  standingIdolsV7,
  unitIsFrogV7,
  unitIsUnboundV7,
  unitRoleRuleV7,
  type AnchorPreviewV7,
  type BooPreviewEntryV7,
  type BooPreviewV7,
  type ChannelPreviewV7,
  type CommandV7,
  type DisruptionCauseV7,
  type FavourPurposeV7,
  type GripV7,
  type PlayerEventV7,
  type PlayerViewV7,
  type PublicDaemonV7,
  type PublicStrandV7,
  type PublicUnitV7,
  type SummonDaemonV7,
  type UnitId,
} from "../engine/index";
import { KRAKEN_DRAGGED_STATUS_V7 } from "./naval-presentation-v7";
import type { CultCommandPresentationV7 } from "./cult-presentation-v7";

/**
 * The Cultists of the Ancient Ones, the channel (`pulp_wars-mch9.5`;
 * docs/product/RULESET_7_CULTISTS.md sections 6.1, 6.2, 8.1, 8.4, and 8.5):
 * the words for Summon, Channel, Behold!, Anchor, and Boo!. The browser
 * (`src/render/dom/app-view-v7.ts`) and the text-mode harness
 * (`scripts/play-text-v7.ts`) print the same ones, so this module imports
 * the engine only.
 *
 * The text-mode harness lists one line per command, named by its target
 * (`cultChannelCommandPresentationV7`). The browser (bead
 * `pulp_wars-mch9.18`, the second half of this module;
 * docs/ui/BOARD_TARGETING.md section 3.8) has one button per action: the
 * Horror's tile and the helper, the daemon, and the gripped cultist are
 * picked on the board; strands are drawn as chains with Control pips under
 * each daemon and a candle over each channeller; a raised idol has its
 * ring; Boo! shows where each unit jumps; and End Turn asks once when a
 * daemon is short of its Control.
 */
export const SUMMON_LABEL_V7 = "Summon Horror";
export const CHANNEL_LABEL_V7 = "Channel";
/**
 * Section 6.5 (`pulp_wars-mch9.6`): the same command on an Unbound daemon.
 * A stand-in like the others: U2 (`pulp_wars-mch9.18`) picks the daemon on
 * the board and shows the strands of the turn as pips under it.
 */
export const BIND_LABEL_V7 = "Bind";
export const BEHOLD_LABEL_V7 = "Behold!";
export const ANCHOR_LABEL_V7 = "Grip";
export const BOO_LABEL_V7 = "Boo!";

/** Section 6.1, the card text. */
export const SUMMON_TOOLTIP_V7 = `The Summoner and a cultist beside it summon a Horror for ${HORROR_FAVOUR_COST_V7} Favour. Both channel it this turn`;
/** The Cult redesign (`pulp_wars-mch9.36`, section 7.1): the Imp's. */
export const SUMMON_IMP_LABEL_V7 = "Summon Imp";
export const SUMMON_IMP_TOOLTIP_V7 = `The Summoner alone summons an Imp for ${IMP_FAVOUR_COST_V7} Favour. It needs no channeller and can take villages`;
/** The Cult redesign (`pulp_wars-mch9.37`, section 7.4): the Mass's. */
export const SUMMON_MASS_LABEL_V7 = "Summon Gibbering Mass";
/** The tile chooser's row (bead `pulp_wars-mch9.44`): it fits a phone. */
export const SUMMON_MASS_SHORT_LABEL_V7 = "Summon Mass";
export const SUMMON_MASS_TOOLTIP_V7 = `The Summoner and a cultist beside it summon a Gibbering Mass for ${MASS_FAVOUR_COST_V7} Favour. Beside your city or a raised idol it needs no strand`;
/** Section 6.2, the card text. */
export const CHANNEL_TOOLTIP_V7 =
  "A cultist channels a daemon within 3 tiles. At the start of your turn each daemon needs as many unbroken strands as its Control, or it is Unbound";
/** Section 6.5, the card text. */
export const BIND_TOOLTIP_V7 =
  "Channel an Unbound daemon with enough cultists in one turn and it is yours again, but not in the turn it broke loose";
/**
 * Section 8.1, the card text: the warden's lasting aura since the Cult
 * redesign (`pulp_wars-mch9.33`; a button that raised the idol before).
 */
export const BEHOLD_TOOLTIP_V7 =
  "The idol is always raised. Your units beside it take half from shots, and enemies beside it can attack only the Idol Bearer";

// ------------------------------------------- The warden on the board ---
// The Cult redesign's interface (bead `pulp_wars-mch9.43`, U-R2;
// RULESET_7_CULT_REDESIGN.md sections 8.1 and 13): the shield wall in a
// shot's preview, the grey reason on an Awestruck unit's other targets, and
// the chips of a shielded and an Awestruck unit.

/** An attack's note when the shield wall halves it (the Blizzard's form). */
export const IDOL_HALVED_PREVIEW_V7 = "Idol: half damage";
/** The cursor's sentence for the same. */
export const IDOL_HALVED_SEMANTIC_V7 =
  "An Idol Bearer beside the target halves this shot.";
/**
 * The grey reason on a unit an Awestruck attacker may not attack (in its
 * reach, but not the Idol Bearer that binds it).
 */
export const AWESTRUCK_REASON_V7 = "Awestruck: only the Idol Bearer";
/** The chip of a unit the shield wall covers. */
export const SHIELDED_LABEL_V7 = "Shielded";
export const SHIELDED_STATUS_V7 =
  "An Idol Bearer beside it halves shots from two or more tiles away";
/** The chip of a unit a hostile idol holds. */
export const AWESTRUCK_LABEL_V7 = "Awestruck";
export const AWESTRUCK_STATUS_V7 =
  "An Idol Bearer stands beside it: it can attack only the Idol Bearer";

/**
 * What the cursor reads of the warden on a tile, for any viewer: the unit
 * there is Shielded, or Awestruck, in one sentence each (the chips' own).
 */
export function wardenTileLinesV7(
  view: PlayerViewV7,
  at: { readonly x: number; readonly y: number },
): readonly string[] {
  const unit = view.units.find(
    (candidate) => candidate.at.x === at.x && candidate.at.y === at.y,
  );
  return unit === undefined
    ? []
    : cultChannelChipsV7(view, unit)
        .filter((chip) => chip.id === "shielded" || chip.id === "awestruck")
        .map((chip) => `${chip.label}: ${chip.status}`);
}

/** The shield wall's notes of an attack's public preview: none or one. */
export function wardenCombatNotesV7(preview: {
  readonly idolHalved?: boolean;
}): readonly string[] {
  return preview.idolHalved === true ? [IDOL_HALVED_PREVIEW_V7] : [];
}

// ------------------------------- The Imp and the Mass on the board ---
// The Cult redesign's U-R3 (bead `pulp_wars-mch9.44`;
// RULESET_7_CULT_REDESIGN.md sections 7.3, 7.4 and 13): Swarm's line on an
// attack's preview, and Drag's word on a unit a Gibbering Mass holds.

/** An Imp's attack the Swarm leaves unanswered (the combat preview). */
export const SWARMED_PREVIEW_V7 = "Swarmed: no strike back";
/** The cursor's sentence for the same. */
export const SWARMED_SEMANTIC_V7 =
  "Swarmed: beside two or more of your Imps, the defender cannot strike back.";

/** Swarm's note of an attack's public preview: none or one. */
export function swarmCombatNotesV7(preview: {
  readonly noRetaliationReason?: string | null;
}): readonly string[] {
  return preview.noRetaliationReason === "SWARMED" ? [SWARMED_PREVIEW_V7] : [];
}

/**
 * The control chip of a daemon held with no strand of its own: an Imp a
 * neighbour's Brood holds, a Gibbering Mass on its Doorstep.
 */
export const BROOD_HELD_LABEL_V7 = "Brood";
export const DOORSTEP_HELD_LABEL_V7 = "Doorstep";

/** The word on a unit a Gibbering Mass drags, and its chip. */
export const DRAGGED_LABEL_V7 = "Dragged";
export const DRAGGED_STATUS_V7 =
  "A Gibbering Mass beside it: it can move only one tile";
/** The cursor's sentence on each Move of a dragged unit. */
export const DRAGGED_MOVE_V7 = `${DRAGGED_LABEL_V7}: only one tile`;

/**
 * Whether the visible unit `unitId` is dragged as the board stands: a Move
 * it begins now covers one tile (the engine's own rule).
 */
export function unitDraggedV7(view: PlayerViewV7, unitId: UnitId): boolean {
  return (
    (view.units.some((unit) => unit.summoned === "MASS") &&
      publicDraggingMassV7(view, unitId) !== null) ||
    unitDraggedAfloatV7(view, unitId)
  );
}

/**
 * Themed naval branches (`pulp_wars-5ti.22`, RULESET_7_NAVAL_FACTIONS.md
 * section 9.3 K2): whether the visible unit afloat `unitId` is dragged by a
 * Kraken beside it as the board stands.
 */
export function unitDraggedAfloatV7(
  view: PlayerViewV7,
  unitId: UnitId,
): boolean {
  return (
    view.units.some(
      (unit) => unit.role === "SUBMARINE" && unit.form === "NAVAL",
    ) && publicDraggingKrakenV7(view, unitId) !== null
  );
}
/** Section 8.4, the card text. */
export const ANCHOR_TOOLTIP_V7 =
  "The Thing grips the cultist beside it: that cultist's strand counts three. Hit that cultist and all three go";
/** Section 8.5, the card text. */
export const BOO_TOOLTIP_V7 =
  "BOO! Every living unit beside it, friend or foe, jumps one tile away";

/** What a seat spent Favour on, in plain words (the event log). */
export const FAVOUR_PURPOSE_LABELS_V7: Readonly<
  Record<FavourPurposeV7, string>
> = {
  SUMMON_HORROR: "summoning a Horror",
  SUMMON_IMP: "summoning an Imp",
  SUMMON_MASS: "summoning a Gibbering Mass",
  GREAT_SUMMONING: "the Great Summoning",
  HUNGER: "the Herald's Hunger",
};

/** How a cultist was disrupted, in plain words (the event log). */
export const DISRUPTION_CAUSE_LABELS_V7: Readonly<
  Record<DisruptionCauseV7, string>
> = {
  HP_LOSS: "it was badly hurt",
  MOVED: "it was moved",
  STATUS: "it was hexed",
  OWNER: "it was taken",
  GONE: "it is gone",
};

/** "2 / 3": a daemon's holding strands against its Control. */
export function strandsTextV7(strands: number, control: number): string {
  return `${strands} / ${control}`;
}

/** "−4 Favour". */
export function favourCostTextV7(amount: number): string {
  return `−${amount} Favour`;
}

/**
 * The button of an offered `SUMMON`, `CHANNEL`, `BEHOLD`, `ANCHOR`, or
 * `BOO`, or null for any other command (or one that is not offered). Units
 * are named by what they are, never by an ID or a tile.
 */
export function cultChannelCommandPresentationV7(
  view: PlayerViewV7,
  command: CommandV7,
): CultCommandPresentationV7 | null {
  const name = (unitId: number): string | null => {
    const unit = view.units.find((candidate) => candidate.id === unitId);
    return unit === undefined ? null : unitRoleRuleV7(view, unit).label;
  };
  switch (command.kind) {
    case "SUMMON": {
      const preview = previewSummonV7(
        view,
        command.unitId,
        command.daemon,
        command.helperUnitId ?? null,
        command.at,
      );
      const [label, tooltip] =
        command.daemon === "IMP"
          ? [SUMMON_IMP_LABEL_V7, SUMMON_IMP_TOOLTIP_V7]
          : command.daemon === "MASS"
            ? [SUMMON_MASS_LABEL_V7, SUMMON_MASS_TOOLTIP_V7]
            : [SUMMON_LABEL_V7, SUMMON_TOOLTIP_V7];
      return preview === null
        ? null
        : { label, chip: favourCostTextV7(preview.favour), tooltip };
    }
    case "CHANNEL": {
      const preview = previewChannelV7(
        view,
        command.unitId,
        command.daemonUnitId,
      );
      const unbound =
        view.monsters.find((entry) => entry.unitId === command.daemonUnitId)
          ?.unbound !== undefined;
      // "Bind Horror": the daemon's own name, not "Unbound Horror".
      const daemon =
        preview === null
          ? null
          : unbound
            ? CULT_SUMMONED_ROLE_RULES_V7[preview.role].label
            : name(command.daemonUnitId);
      return preview === null || daemon === null
        ? null
        : {
            label: `${unbound ? BIND_LABEL_V7 : CHANNEL_LABEL_V7} ${daemon}`,
            chip: strandsTextV7(preview.strandsAfter, preview.control),
            tooltip: unbound ? BIND_TOOLTIP_V7 : CHANNEL_TOOLTIP_V7,
          };
    }
    case "ANCHOR": {
      const preview = previewAnchorV7(
        view,
        command.unitId,
        command.cultistUnitId,
      );
      const cultist = name(command.cultistUnitId);
      return preview === null || cultist === null
        ? null
        : {
            label: `${ANCHOR_LABEL_V7} ${cultist}`,
            chip: strandsTextV7(preview.strandsAfter, preview.control),
            tooltip: ANCHOR_TOOLTIP_V7,
          };
    }
    case "BOO": {
      const preview = previewBooV7(view, command.unitId);
      const scared = preview?.results.length ?? 0;
      return preview === null
        ? null
        : {
            label: BOO_LABEL_V7,
            chip: `${scared} ${scared === 1 ? "unit" : "units"}`,
            tooltip: BOO_TOOLTIP_V7,
          };
    }
    default:
      return null;
  }
}

// ------------------------------------------------ The interface (U2) ---
//
// Bead `pulp_wars-mch9.18` (docs/ui/BOARD_TARGETING.md section 3.8): one
// button per action; the helper, the tile, the daemon, and the gripped
// cultist are picked on the board. The words below are the buttons'
// reasons, the marks' labels, the cursor's sentences, the dock's chips, the
// End Turn question, and the notices.

/**
 * The four channel commands the dock aims or casts with its own buttons
 * (Behold!'s button went with its command: the Cult redesign,
 * `pulp_wars-mch9.33`).
 */
export const CULT_CHANNEL_KINDS_V7 = [
  "SUMMON",
  "CHANNEL",
  "ANCHOR",
  "BOO",
] as const;
export type CultChannelKindV7 = (typeof CULT_CHANNEL_KINDS_V7)[number];

/**
 * The Summoner's one button. It opens the summon chooser (the Cult
 * redesign's U-R3, `pulp_wars-mch9.44`): Imp, Horror or Gibbering Mass.
 */
export const SUMMON_BUTTON_LABEL_V7 = "Summon";
/** The button's card text. */
export const SUMMON_BUTTON_TOOLTIP_V7 =
  "Call a daemon onto a free tile next to it for Favour: an Imp alone (it needs no channeller), a Horror or a Gibbering Mass with a cultist beside it, both channelling it this turn";
/** The instruction of the armed Summon before its kind is chosen. */
export const SUMMON_PICK_KIND_V7 = "Choose what to summon";
/** The Thing's one button: the ability's name, as its card lists it. */
export const ANCHOR_BUTTON_LABEL_V7 = "Anchor";
/** The instruction of an armed Summon with several cultists beside it. */
export const SUMMON_PICK_HELPER_V7 = "Choose the cultist that helps";
/**
 * The instruction of an armed Summon once the helper is known (an Imp needs
 * none): "Choose a tile next to it for the Imp".
 */
export function summonPickTileTextV7(daemon: SummonDaemonV7): string {
  return `Choose a tile next to it for the ${summonNameV7(daemon)}`;
}
/** The Horror's (the summon the button aimed before the chooser). */
export const SUMMON_PICK_TILE_V7 = summonPickTileTextV7("HORROR");
/** The badge on a cultist that may help a summoning. */
export const SUMMON_HELPER_BADGE_V7 = "Helper";
/** The instruction of an armed Channel. */
export const CHANNEL_PICK_V7 = `Choose a daemon within ${CHANNEL_RANGE_V7} tiles`;
/** The instruction of an armed Anchor. */
export const ANCHOR_PICK_V7 = "Choose a channelling cultist next to it";
/** The one confirmation of an aimed Boo!. */
export const BOO_CAST_V7 = "Boo!";

export const CHANNEL_ALREADY_ACTED_V7 = "Already acted this turn";
export const CHANNEL_EMBARKED_V7 = "It must be on land";
export const CHANNEL_HOLDING_V7 = "It channels already";
export const CHANNEL_FURIOUS_V7 = "The daemon is Furious this turn";
export const CHANNEL_OUT_OF_REACH_V7 = `No daemon within ${CHANNEL_RANGE_V7} tiles`;
export const SUMMON_NO_HELPER_V7 =
  "A cultist that has not acted must stand next to it";
export const SUMMON_NO_TILE_V7 = "No free tile next to it";
/** The Gibbering Mass before its technology: "Needs Gibbering Masses". */
export const SUMMON_MASS_NEEDS_TECH_V7 = `Needs ${technologyDisplayNameV7("METALLURGY", "CULT")}`;
export const ANCHOR_GRIPPING_V7 = "It grips a cultist already";
export const ANCHOR_NO_CULTIST_V7 = "No channelling cultist next to it";
export const BOO_NOBODY_V7 = "Nobody next to it to scare";

/** "Needs 4 Favour". */
export function summonNeedsFavourTextV7(cost: number): string {
  return `Needs ${cost} Favour`;
}

/**
 * The channel a viewer sees: every list, empty in an older view. `idols`
 * are the visible Idol Bearers whose idol stands (the Cult redesign's
 * lasting aura, `pulp_wars-mch9.33`: read from the units and their
 * statuses, no list of the view).
 */
export interface ChannelViewV7 {
  readonly strands: readonly PublicStrandV7[];
  readonly grips: readonly GripV7[];
  readonly idols: readonly UnitId[];
  readonly daemons: readonly PublicDaemonV7[];
}

/**
 * The channel of a view. A view captured before the channel
 * (`pulp_wars-mch9.5`) has no lists; they read as empty.
 */
export function channelOfV7(view: PlayerViewV7): ChannelViewV7 {
  const cult = (view as { readonly cult?: Partial<PlayerViewV7["cult"]> }).cult;
  return {
    strands: cult?.strands ?? [],
    grips: cult?.grips ?? [],
    idols: standingIdolsV7(view, view.units).map((unit) => unit.id),
    daemons: cult?.daemons ?? [],
  };
}

/** A daemon of the viewer that its next Start Turn check would unbind. */
export interface ShortDaemonV7 {
  readonly unitId: UnitId;
  /** "Horror". */
  readonly name: string;
  readonly strands: number;
  readonly control: number;
}

/**
 * Section 6.2: the viewer's own bound daemons whose holding strands are
 * short of their Control as the board stands: each is Unbound at the
 * viewer's next Start Turn unless it is channelled first. They are what
 * End Turn asks about.
 */
export function daemonsShortV7(view: PlayerViewV7): readonly ShortDaemonV7[] {
  return channelOfV7(view).daemons.flatMap((daemon): ShortDaemonV7[] => {
    const unit = view.units.find((candidate) => candidate.id === daemon.unitId);
    // An Imp a neighbour's Brood holds is not short (`pulp_wars-mch9.36`),
    // nor a Gibbering Mass on its Doorstep (`pulp_wars-mch9.37`).
    return unit === undefined ||
      unit.ownerId !== view.viewer.id ||
      daemon.strands >= daemon.control ||
      daemon.broodOf !== undefined ||
      daemon.doorstep === true
      ? []
      : [
          {
            unitId: daemon.unitId,
            name: unitRoleRuleV7(view, unit).label,
            strands: daemon.strands,
            control: daemon.control,
          },
        ];
  });
}

/** "Hunger 2": the chip on a bound Herald's card (section 13). */
export const HERALD_HUNGER_CHIP_V7 = `Hunger ${HERALD_HUNGER_FAVOUR_V7}`;
/** The Hunger chip's sentence. */
export const HERALD_HUNGER_STATUS_V7 = `At the start of its owner's turn it eats ${HERALD_HUNGER_FAVOUR_V7} Favour. Without it, it breaks loose`;

/** A bound Herald of the viewer that its next Start Turn cannot feed. */
export interface HungryHeraldV7 {
  readonly unitId: UnitId;
  /** "Herald". */
  readonly name: string;
}

/**
 * The Cult redesign (`pulp_wars-mch9.42`, docs/product/RULESET_7_CULT_REDESIGN.md
 * sections 7.6 and 10.1): the viewer's bound Heralds that would go hungry
 * and break loose at its next Start Turn as the board stands. The check
 * first unbinds every daemon short of strands (`daemonsShortV7`: those are
 * not counted here), then credits the trickle (1 for each own Summoner
 * that is not disrupted, the Cult buff, `pulp_wars-k1li`; one channelling
 * a daemon that stays bound before it), then pays 2 for each Herald in
 * unit-ID order; a Herald left without its 2 breaks loose. What End Turn
 * asks about.
 */
export function heraldsHungryV7(view: PlayerViewV7): readonly HungryHeraldV7[] {
  const viewerId = view.viewer.id;
  const channel = channelOfV7(view);
  const holding = new Set(
    channel.daemons
      .filter((daemon) => daemon.strands >= daemon.control)
      .map((daemon) => daemon.unitId),
  );
  const own = (unitId: UnitId): PublicUnitV7 | undefined =>
    view.units.find(
      (unit) => unit.id === unitId && unit.ownerId === viewerId && unit.hp > 0,
    );
  const heralds = [...holding]
    .flatMap((unitId) => {
      const unit = own(unitId);
      return unit?.summoned === "HERALD" ? [unit] : [];
    })
    .sort((left, right) => left.id - right.id);
  if (heralds.length === 0) return [];
  // The Cult buff (`pulp_wars-k1li`): every own Summoner that is not
  // disrupted pays the trickle, channelling or not.
  const payers = trickleSummonersV7(view, view.units, viewerId);
  let favour = Math.min(
    FAVOUR_CAP_V7,
    favourOfV7(view, viewerId) + SUMMONER_TRICKLE_FAVOUR_V7 * payers.length,
  );
  const hungry: HungryHeraldV7[] = [];
  for (const herald of heralds) {
    if (favour >= HERALD_HUNGER_FAVOUR_V7) {
      favour -= HERALD_HUNGER_FAVOUR_V7;
      continue;
    }
    hungry.push({
      unitId: herald.id,
      name: unitRoleRuleV7(view, herald).label,
    });
  }
  return hungry;
}

/** The answers of the End Turn question. */
export const END_TURN_UNBOUND_CONFIRM_V7 = "End turn";
export const END_TURN_UNBOUND_BACK_V7 = "Back";

/**
 * Section 6.2, what End Turn asks once when a daemon is short: "The Horror
 * will be Unbound." (the buttons are the choice), and (the Cult redesign,
 * section 7.6) when a Herald cannot be fed: "The Herald will go hungry and
 * break loose.". A confirmation, not a protection.
 */
export function endTurnUnboundQuestionV7(
  short: readonly ShortDaemonV7[],
  hungry: readonly HungryHeraldV7[] = [],
): string {
  const sentences: string[] = [];
  const [only] = short;
  if (short.length === 1 && only !== undefined)
    sentences.push(`The ${only.name} will be Unbound.`);
  else if (short.length > 1)
    sentences.push(`${short.length} daemons will be Unbound.`);
  const [herald] = hungry;
  if (hungry.length === 1 && herald !== undefined)
    sentences.push(`The ${herald.name} will go hungry and break loose.`);
  else if (hungry.length > 1)
    sentences.push(
      `${hungry.length} ${herald?.name ?? "Herald"}s will go hungry and break loose.`,
    );
  return sentences.join(" ");
}

/** The label at a daemon an armed Channel may pick: its strands after. */
export function channelTargetLabelV7(preview: ChannelPreviewV7): string {
  return strandsTextV7(preview.strandsAfter, preview.control);
}

/**
 * The cursor's sentence for a Channel target. `unbound`: the daemon belongs
 * to nobody, and enough strands in one turn bind it again (section 6.5).
 */
export function channelTargetNameV7(
  daemon: string,
  preview: ChannelPreviewV7,
  unbound = false,
): string {
  const strands = preview.strandsAfter;
  const count = `${strands} ${strands === 1 ? "strand" : "strands"} of the ${preview.control} it needs`;
  return unbound
    ? `${BIND_LABEL_V7} this ${daemon}: ${count}. ${preview.binds ? "It is yours again" : "Still short"}.`
    : `Channel this ${daemon}: ${count}. ${preview.holds ? "It stays bound" : "Still short"}.`;
}

/** The label at a cultist an armed Anchor may grip. */
export function anchorTargetLabelV7(preview: AnchorPreviewV7): string {
  return strandsTextV7(preview.strandsAfter, preview.control);
}

/** The cursor's sentence for an Anchor target. */
export function anchorTargetNameV7(
  cultist: string,
  daemon: string,
  preview: AnchorPreviewV7,
): string {
  return `Grip this ${cultist}: its strand to the ${daemon} counts three (${preview.strandsAfter} of ${preview.control}). Hit that cultist and all three go.`;
}

/** The cursor's sentence for a cultist that may help a summoning. */
export function summonHelperNameV7(
  helper: string,
  daemon: SummonDaemonV7 = "HORROR",
): string {
  const name = summonNameV7(daemon);
  return `This ${helper} helps and channels the ${name}. Then choose the ${name}'s tile.`;
}

/**
 * `pulp_wars-awg0` (7r153): the label on a tile where a Gibbering Mass
 * would stand off its Doorstep, so it needs a strand at every check.
 */
export const SUMMON_MASS_NEEDS_STRAND_LABEL_V7 = "Needs strand";
/** The Mass's warning in the cursor's sentence for a tile off its Doorstep. */
export const SUMMON_MASS_OFF_DOORSTEP_V7 =
  "Away from your city and your raised idols it needs a strand every turn, or it breaks loose";
/** The cursor's sentence adds this for a Mass's tile on its Doorstep. */
export const SUMMON_MASS_ON_DOORSTEP_V7 =
  "Beside your city or a raised idol it needs no strand";

/**
 * The cursor's sentence for a Summon tile. `doorstep` (`pulp_wars-awg0`,
 * the summon preview's): for a Gibbering Mass, whether the tile is on its
 * Doorstep; off it, the sentence warns that it needs a strand. (The Cult
 * buff, `pulp_wars-k1li`: an Imp needs no strand, so nobody channels it.)
 */
export function summonTileNameV7(
  favour: number,
  daemon: SummonDaemonV7 = "HORROR",
  doorstep = false,
): string {
  const held =
    daemon === "IMP"
      ? "It needs no strand"
      : summonNeedsHelperV7(daemon)
        ? "Both cultists channel it"
        : "The Summoner channels it";
  const mass =
    daemon === "MASS"
      ? ` ${doorstep ? SUMMON_MASS_ON_DOORSTEP_V7 : SUMMON_MASS_OFF_DOORSTEP_V7}.`
      : "";
  return `Summon the ${summonNameV7(daemon)} here: ${favourCostTextV7(favour)}. ${held}.${mass}`;
}

/**
 * The label over a unit an aimed Boo! reaches, or null for a plain jump
 * (its arrow says it): a unit that cannot jump, a jump the viewer cannot
 * know, and a channeller whose strand the jump breaks.
 */
export function booEntryLabelV7(entry: BooPreviewEntryV7): string | null {
  if (entry.outcome === "STAYS") return "Stays";
  if (entry.holdsStrand) return "Strand breaks";
  return entry.outcome === "UNKNOWN" ? "?" : null;
}

/** "2 jump · 1 stays · 1 strand breaks": what an aimed Boo! would do. */
export function booSummaryV7(preview: BooPreviewV7): string {
  const count = (outcome: BooPreviewEntryV7["outcome"]): number =>
    preview.results.filter((entry) => entry.outcome === outcome).length;
  const breaks = preview.results.filter(
    (entry) => entry.holdsStrand && entry.outcome !== "STAYS",
  ).length;
  const jumps = count("JUMPS");
  const stays = count("STAYS");
  const unknown = count("UNKNOWN");
  return [
    jumps > 0 ? `${jumps} ${jumps === 1 ? "jumps" : "jump"}` : null,
    stays > 0 ? `${stays} ${stays === 1 ? "stays" : "stay"}` : null,
    unknown > 0 ? `${unknown} unknown` : null,
    breaks > 0
      ? `${breaks} ${breaks === 1 ? "strand breaks" : "strands break"}`
      : null,
  ]
    .filter((part): part is string => part !== null)
    .join(" · ");
}

function abilitiesOf(
  view: PlayerViewV7,
  unit: PublicUnitV7,
): readonly string[] {
  return unitRoleRuleV7(view, unit).abilities;
}

/**
 * Why the viewer's unit has no `kind` to use, or null when it is offered or
 * its button should not be shown at all (not its ability, not the viewer's
 * unit, or nothing on the board it could ever apply to). The reason is the
 * engine's own first failing rule.
 */
export function cultChannelUnavailableTextV7(
  view: PlayerViewV7,
  unit: PublicUnitV7,
  kind: CultChannelKindV7,
  offered: boolean,
): string | null {
  if (
    offered ||
    unit.ownerId !== view.viewer.id ||
    !abilitiesOf(view, unit).includes(kind)
  )
    return null;
  const channel = channelOfV7(view);
  switch (kind) {
    case "SUMMON":
      // The Imp needs least (no helper, the lowest price): its reason is
      // the Summoner's own (the chooser names each summon's).
      return summonKindUnavailableTextV7(view, unit, "IMP");
    case "CHANNEL": {
      // A cultist with no daemon of its seat and no Unbound one in sight
      // has nothing to channel: no button.
      const daemons = view.units.filter(
        (candidate) =>
          daemonRoleV7(candidate) !== null &&
          (candidate.ownerId === unit.ownerId || unitIsUnboundV7(candidate)),
      );
      if (daemons.length === 0) return null;
      if (channel.strands.some((strand) => strand.cultistUnitId === unit.id))
        return CHANNEL_HOLDING_V7;
      const rejections = daemons.map((daemon) =>
        channelRejectionV7(view, unit, daemon),
      );
      if (rejections.includes(null)) return null;
      if (rejections.some((entry) => entry?.code === "UNIT_ROLE_INVALID"))
        return null;
      if (rejections.some((entry) => entry?.code === "UNIT_ALREADY_ACTED"))
        return CHANNEL_ALREADY_ACTED_V7;
      const reasons = rejections.flatMap((entry) =>
        entry?.code === "CHANNEL_NOT_LEGAL" ? [entry.reason] : [],
      );
      if (reasons.includes("EMBARKED")) return CHANNEL_EMBARKED_V7;
      // A Furious daemon in reach is the nearer miss than one out of it.
      if (reasons.includes("FURIOUS")) return CHANNEL_FURIOUS_V7;
      return reasons.includes("RANGE") ? CHANNEL_OUT_OF_REACH_V7 : null;
    }
    case "ANCHOR": {
      // Nothing to grip while the seat channels nothing: no button.
      if (
        !channel.strands.some((strand) =>
          view.units.some(
            (candidate) =>
              candidate.id === strand.cultistUnitId &&
              candidate.ownerId === unit.ownerId,
          ),
        )
      )
        return null;
      const rejection = anchorRejectionV7(view, unit, undefined);
      if (rejection === null || rejection.code === "UNIT_ROLE_INVALID")
        return null;
      if (rejection.reason === "EMBARKED") return CHANNEL_EMBARKED_V7;
      return rejection.reason === "GRIPPING"
        ? ANCHOR_GRIPPING_V7
        : ANCHOR_NO_CULTIST_V7;
    }
    case "BOO": {
      const rejection = booRejectionV7(view, view.units, unit);
      if (rejection === null || rejection.code === "UNIT_ROLE_INVALID")
        return null;
      return rejection.code === "UNIT_ALREADY_ACTED"
        ? CHANNEL_ALREADY_ACTED_V7
        : BOO_NOBODY_V7;
    }
  }
}

/**
 * Why the viewer's Summoner, offered no Summon of `daemon`, cannot summon
 * it, as the engine's own first failing rule (the tile rule, read last, is
 * "No free tile next to it"); null for a unit with no Summon at all. Ask
 * only when nothing of `daemon` is offered (`summonChoicesV7` does). The
 * Gibbering Mass before its technology says so: "Needs Gibbering Masses".
 */
export function summonKindUnavailableTextV7(
  view: PlayerViewV7,
  unit: PublicUnitV7,
  daemon: SummonDaemonV7,
): string | null {
  if (
    unit.ownerId !== view.viewer.id ||
    !abilitiesOf(view, unit).includes("SUMMON")
  )
    return null;
  const helper = summonNeedsHelperV7(daemon)
    ? view.units.find((candidate) => summonHelperLegalV7(view, unit, candidate))
    : undefined;
  // The Summoner's own tile is never a legal one, so the tile facts are
  // not read: every earlier rule answers first.
  const rejection = summonRejectionV7(
    view,
    {
      tile: () => undefined,
      occupied: () => true,
      chest: () => false,
      curiosity: () => false,
      allied: () => false,
    } as unknown as Parameters<typeof summonRejectionV7>[1],
    favourOfV7(view, view.viewer.id),
    unit,
    daemon,
    helper,
    unit.at,
    unitCapabilitiesV7(view, unit, view.viewer.researchedTechs).summonMass,
  );
  if (rejection === null || rejection.code === "UNIT_ROLE_INVALID") return null;
  if (rejection.code === "UNIT_ALREADY_ACTED") return CHANNEL_ALREADY_ACTED_V7;
  if (rejection.code === "INSUFFICIENT_FAVOUR")
    return summonNeedsFavourTextV7(rejection.cost);
  switch (rejection.reason) {
    case "EMBARKED":
      return CHANNEL_EMBARKED_V7;
    case "TECHNOLOGY":
      return SUMMON_MASS_NEEDS_TECH_V7;
    case "HELPER":
      return SUMMON_NO_HELPER_V7;
    default:
      return SUMMON_NO_TILE_V7;
  }
}

/** "Imp", "Horror", "Gibbering Mass". */
export function summonNameV7(daemon: SummonDaemonV7): string {
  return CULT_SUMMONED_ROLE_RULES_V7[daemon].label;
}

/** The chooser's short name of each summon (the Mass fits a phone row). */
export const SUMMON_CHOICE_LABELS_V7: Readonly<Record<SummonDaemonV7, string>> =
  {
    IMP: "Imp",
    HORROR: "Horror",
    MASS: "Mass",
  };

/** The helper chip's sentence on a summon that needs one. */
export const SUMMON_HELPER_NEEDED_V7 = "With a cultist beside it";

/**
 * One row of the summon chooser (the Cult redesign's U-R3,
 * `pulp_wars-mch9.44`; RULESET_7_CULT_REDESIGN.md sections 7.1 and 13).
 */
export interface SummonChoiceV7 {
  readonly daemon: SummonDaemonV7;
  /** "Imp", "Horror", "Mass". */
  readonly label: string;
  /** Its price in Favour. */
  readonly favour: number;
  /** A cultist beside the Summoner helps (the Horror and the Mass). */
  readonly helper: boolean;
  /** How many offered commands summon it (its tiles, times its helpers). */
  readonly offered: number;
  /** Why it cannot be summoned now; null when it is offered. */
  readonly reason: string | null;
  /** The icon of its row, its board badge and its tile chooser row. */
  readonly icon: `ICON:ACTION:SUMMON_${SummonDaemonV7}`;
  /** Its card text (the command's own). */
  readonly tooltip: string;
}

/** The card text of each summon's command (the text harness's too). */
const SUMMON_TOOLTIPS_V7: Readonly<Record<SummonDaemonV7, string>> = {
  IMP: SUMMON_IMP_TOOLTIP_V7,
  HORROR: SUMMON_TOOLTIP_V7,
  MASS: SUMMON_MASS_TOOLTIP_V7,
};

/**
 * The summon chooser of the viewer's Summoner: Imp, Horror and Gibbering
 * Mass, each with its price, whether it needs a helper, and the offered
 * commands that summon it or the reason it cannot (its technology, its
 * helper, the Favour, the tile). Empty for a unit without Summon. Every
 * row is listed: a locked Mass shows its technology.
 */
export function summonChoicesV7(
  view: PlayerViewV7,
  unit: PublicUnitV7,
  commands: readonly CommandV7[],
): readonly SummonChoiceV7[] {
  if (
    unit.ownerId !== view.viewer.id ||
    !abilitiesOf(view, unit).includes("SUMMON")
  )
    return [];
  return SUMMON_DAEMONS_V7.map((daemon): SummonChoiceV7 => {
    const offered = commands.filter(
      (command) =>
        command.kind === "SUMMON" &&
        command.unitId === unit.id &&
        command.daemon === daemon,
    ).length;
    return {
      daemon,
      label: SUMMON_CHOICE_LABELS_V7[daemon],
      favour: CULT_SUMMONED_ROLE_RULES_V7[daemon].favourCost ?? 0,
      helper: summonNeedsHelperV7(daemon),
      offered,
      reason:
        offered > 0
          ? null
          : (summonKindUnavailableTextV7(view, unit, daemon) ??
            SUMMON_NO_TILE_V7),
      icon: `ICON:ACTION:SUMMON_${daemon}`,
      tooltip: SUMMON_TOOLTIPS_V7[daemon],
    };
  });
}

/** A status chip of the selected unit's card. */
export interface CultChannelChipV7 {
  readonly id:
    | "candlelit"
    | "gripped"
    | "gripping"
    | "idol"
    // The warden (bead `pulp_wars-mch9.43`): a unit its idol shields, and
    // an enemy it holds Awestruck.
    | "shielded"
    | "awestruck"
    // The Cult redesign's Drag (bead `pulp_wars-mch9.44`): a unit a
    // Gibbering Mass beside it holds to one tile a Move.
    | "dragged"
    | "control"
    | "unbound"
    | "furious"
    | "hunger";
  /** The chip's word, or a daemon's "2 / 3". */
  readonly label: string;
  /** Its one sentence (the tooltip and the accessible name). */
  readonly status: string;
  /** The raster asked for; the chip shows its word alone without one. */
  readonly icon:
    | `ICON:STATUS:${"CANDLELIT" | "WARDED" | "UNBOUND" | "FURIOUS"}`
    | `ICON:ACTION:${"ANCHOR" | "CHANNEL" | "DRAG" | "DOORSTEP" | "BROOD"}`
    | "ICON:HUD:CULT:HUNGER";
  /** A daemon short of its Control: the chip takes the loss colour. */
  readonly short?: true;
  /**
   * A harm done to the unit (Dragged, bead `pulp_wars-mch9.44`): the loss
   * colour too, as a hex's chip.
   */
  readonly harm?: true;
}

/**
 * The channel's chips on a visible unit's card, any owner's (the channel
 * is public): Candlelit and Gripped on a channeller, the Thing's grip, a
 * raised idol, a unit its idol shields and an enemy it holds Awestruck, a
 * daemon's strands against its Control, Unbound and Furious.
 */
export function cultChannelChipsV7(
  view: PlayerViewV7,
  unit: PublicUnitV7,
): readonly CultChannelChipV7[] {
  const channel = channelOfV7(view);
  const chips: CultChannelChipV7[] = [];
  if (channel.strands.some((strand) => strand.cultistUnitId === unit.id))
    chips.push({
      id: "candlelit",
      label: "Candlelit",
      status:
        "It channels a daemon, and everyone who has explored its tile sees it. Hurt it to half its HP or less, move it, or hex it and the strand breaks",
      icon: "ICON:STATUS:CANDLELIT",
    });
  if (channel.grips.some((grip) => grip.cultistUnitId === unit.id))
    chips.push({
      id: "gripped",
      label: "Gripped",
      status:
        "The Thing grips it: its strand counts three. Hit it and all three go",
      icon: "ICON:ACTION:ANCHOR",
    });
  if (channel.grips.some((grip) => grip.thingUnitId === unit.id))
    chips.push({
      id: "gripping",
      label: "Grips",
      status:
        "It grips the cultist beside it. Move, freeze, or hex the Thing and the grip fails",
      icon: "ICON:ACTION:ANCHOR",
    });
  if (channel.idols.includes(unit.id))
    chips.push({
      id: "idol",
      label: "Idol raised",
      status:
        "Its units beside it take half from shots, and enemies beside it can attack only the Idol Bearer",
      icon: "ICON:STATUS:WARDED",
    });
  // The warden (bead `pulp_wars-mch9.43`): the small idol on the board
  // says the same, and so does the tether.
  if (
    channel.idols.some(
      (bearer) =>
        previewWardenV7(view, bearer)?.shieldedUnitIds.includes(unit.id) ===
        true,
    )
  )
    chips.push({
      id: "shielded",
      label: SHIELDED_LABEL_V7,
      status: SHIELDED_STATUS_V7,
      icon: "ICON:STATUS:WARDED",
    });
  // (A frog attacks nobody: its Frog chip says so.)
  if (
    publicAwestruckBearersV7(view, unit.id).length > 0 &&
    !unitIsFrogV7(view, unit)
  )
    chips.push({
      id: "awestruck",
      label: AWESTRUCK_LABEL_V7,
      status: AWESTRUCK_STATUS_V7,
      icon: "ICON:STATUS:WARDED",
    });
  // Drag (bead `pulp_wars-mch9.44`): the ooze ring round the Mass says
  // the same on the board.
  if (unitDraggedV7(view, unit.id))
    chips.push({
      id: "dragged",
      label: DRAGGED_LABEL_V7,
      // Themed naval branches (`pulp_wars-5ti.22`): a Kraken's Drag at sea.
      status: unitDraggedAfloatV7(view, unit.id)
        ? KRAKEN_DRAGGED_STATUS_V7
        : DRAGGED_STATUS_V7,
      icon: "ICON:ACTION:DRAG",
      harm: true,
    });
  const daemon = channel.daemons.find((entry) => entry.unitId === unit.id);
  const unbound = unitIsUnboundV7(unit);
  // The Cult buff (`pulp_wars-k1li`): an Imp (Control 0) needs no strand,
  // so it has no strand chip.
  if (daemon !== undefined && !unbound && daemon.control > 0) {
    // Brood (`pulp_wars-mch9.36`): an Imp held through a neighbour; and
    // (`pulp_wars-mch9.37`) a Gibbering Mass on its Doorstep.
    const brood = daemon.broodOf !== undefined;
    const doorstep = daemon.doorstep === true;
    const short = daemon.strands < daemon.control && !brood && !doorstep;
    // Held without its own strands (bead `pulp_wars-mch9.44`): the chip
    // names what holds it, with its icon, as the board's lit pip says it.
    const heldBy =
      daemon.strands >= daemon.control
        ? null
        : brood
          ? "BROOD"
          : doorstep
            ? "DOORSTEP"
            : null;
    chips.push({
      id: "control",
      label:
        heldBy === "BROOD"
          ? BROOD_HELD_LABEL_V7
          : heldBy === "DOORSTEP"
            ? DOORSTEP_HELD_LABEL_V7
            : strandsTextV7(daemon.strands, daemon.control),
      status: `${daemon.strands} of the ${daemon.control} ${daemon.control === 1 ? "strand" : "strands"} it needs. ${short ? "It will be Unbound at the start of its owner's turn" : brood ? "The Imp beside it holds it (Brood): it stays bound" : doorstep && daemon.strands < daemon.control ? "On its doorstep it needs no strand: it stays bound" : "It stays bound"}`,
      icon: heldBy === null ? "ICON:ACTION:CHANNEL" : `ICON:ACTION:${heldBy}`,
      ...(short ? { short: true as const } : {}),
    });
  }
  // The Cult redesign (section 7.6): a bound Herald eats its seat's Favour.
  if (!unbound && unit.summoned === "HERALD")
    chips.push({
      id: "hunger",
      label: HERALD_HUNGER_CHIP_V7,
      status: HERALD_HUNGER_STATUS_V7,
      icon: "ICON:HUD:CULT:HUNGER",
    });
  if (unbound) {
    chips.push({
      id: "unbound",
      label: "Unbound",
      status:
        "It belongs to nobody. After every round it attacks a cultist close by, or else the nearest unit, friend or foe",
      icon: "ICON:STATUS:UNBOUND",
    });
    const rampage = previewRampageV7(view, unit.id);
    if (rampage?.furious === true)
      chips.push({
        id: "furious",
        label: "Furious",
        status: "It broke loose this turn: nobody can channel it yet",
        icon: "ICON:STATUS:FURIOUS",
      });
    // Bind again (section 6.5): the viewer's strands on it this turn.
    if (rampage !== null && rampage.strands > 0)
      chips.push({
        id: "control",
        label: strandsTextV7(rampage.strands, rampage.control),
        status: `${rampage.strands} of the ${rampage.control} ${rampage.control === 1 ? "strand" : "strands"} that bind it again this turn`,
        icon: "ICON:ACTION:CHANNEL",
      });
  }
  return chips;
}

/**
 * The notice of a boundary's channel events (section 14.3), for what the
 * board alone might not explain: a daemon Unbound (the viewer's own, or one
 * the viewer saw), a daemon the viewer bound again, and the viewer's own
 * strands broken, with the cause of a single one. Null without one. It names no tile and no ID.
 */
export function cultChannelNoticePartsV7(
  events: readonly PlayerEventV7[],
  before: PlayerViewV7,
  after: PlayerViewV7,
): readonly string[] {
  const viewerId = after.viewer.id;
  const parts: string[] = [];
  const broken = events.filter(
    (event): event is Extract<PlayerEventV7, { kind: "STRAND_BROKEN" }> =>
      event.kind === "STRAND_BROKEN" && event.playerId === viewerId,
  );
  const [first] = broken;
  if (broken.length === 1 && first !== undefined)
    parts.push(`Strand broken: ${DISRUPTION_CAUSE_LABELS_V7[first.cause]}`);
  else if (broken.length > 1) parts.push(`${broken.length} strands broken`);
  for (const event of events) {
    if (event.kind === "DAEMON_BOUND" && event.playerId === viewerId) {
      const bound = after.units.find(
        (candidate) => candidate.id === event.unitId,
      );
      if (bound !== undefined)
        parts.push(`${unitRoleRuleV7(after, bound).label} bound again`);
    }
    if (event.kind !== "DAEMON_UNBOUND") continue;
    const unit = before.units.find(
      (candidate) => candidate.id === event.unitId,
    );
    const own = event.summonerPlayerId === viewerId;
    if (unit === undefined && !own) continue;
    const name =
      unit === undefined ? "daemon" : unitRoleRuleV7(before, unit).label;
    // The Cult redesign (section 7.6): a Herald its seat could not feed.
    parts.push(
      event.reason === "HUNGER"
        ? `${own ? "Your" : "A"} ${name} went hungry and broke loose`
        : `${own ? "Your" : "A"} ${name} is Unbound`,
    );
  }
  return parts;
}
