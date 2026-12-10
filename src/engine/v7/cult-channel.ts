import { allocateUnitId, type PlayerId, type UnitId } from "../model/ids";
import {
  BOARD_SUMMONED_ROLE_IDS_V7,
  CHANNEL_RANGE_V7,
  CULT_SUMMONED_ROLE_RULES_V7,
  HERALD_HUNGER_FAVOUR_V7,
  IMP_BROOD_SIZE_V7,
  SUMMONER_TRICKLE_FAVOUR_V7,
  SUMMONED_MECHANICAL_ROLES_V7,
  canEnterTerrainV7,
  hitPointLossDisruptsV7,
  isMindControlledV7,
  primaryActionBlockedAfterMoveV7,
  summonedUnitRoleMechanicsV7,
  summonedUnitRoleRuleV7,
  unitCapabilitiesV7,
  unitCapacitySlotsV7,
  unitIsFrozenV7,
  unitIsSummonedV7,
  unitRoleMechanicsV7,
  unitRoleRuleV7,
  type FactionRosterV7,
  type FrozenLookupV7,
  type SummonedUnitRefV7,
} from "../rules/ruleset-v7";
import { isLivingUnitV7 } from "./afflictions";
import { displacementDestinationLegalV7 } from "./combat";
import type { CommandV7 } from "./commands";
import {
  favourGainedEventV7,
  favourOfV7,
  isRobedCultistV7,
  withFavourGainedV7,
  withFavourSpentV7,
  type CultReducerKitV7,
} from "./cult";
import { unitIsFrogV7, type TrickListsV7 } from "./cult-hexes";
import { massOnDoorstepV7 } from "./cult-mass";
import {
  unitHasDisruptingStatusV7,
  type WardenStatusListsV7,
} from "./cult-warden";
import {
  daemonIsFuriousV7,
  unitIsUnboundV7,
  withDaemonBoundV7,
  withDaemonUnboundV7,
} from "./cult-unbound";
import type {
  DisruptionCauseV7,
  DomainEventV7,
  FavourPurposeV7,
  ScaredUnitV7,
} from "./events";
import type { GiantTileFactsV7 } from "./giants";
import { canonicalGiantTileFactsV7 } from "./giants";
import { unitSightRadiusAtV7 } from "./movement";
import type { ApplyCommandResultV7 } from "./reducer";
import {
  isNeutralOwnerV7,
  type CoordV7,
  type CultStateV7,
  type GameStateV7,
  type GripV7,
  type MonsterStateV7,
  type SummonDaemonV7,
  type SummonedRoleIdV7,
  type UnitActivationV7,
  type UnitFormV7,
  type UnitRoleIdV7,
  type UnitStateV7,
} from "./types";

/**
 * The Cultists of the Ancient Ones, the channel (`pulp_wars-mch9.5`, the
 * third Cult engine bead; docs/product/RULESET_7_CULTISTS.md sections 6.1,
 * 6.2, 8.4, and 8.5): Summon a Horror, Channel and the strands, the one
 * disruption rule, the Start Turn check, Anchor, and Boo!. (Behold! is the
 * Idol Bearer's lasting aura since the Cult redesign, `pulp_wars-mch9.33`:
 * src/engine/v7/cult-warden.ts.)
 * `pulp_wars-mch9.6` (sections 6.4 and 6.5): a daemon that fails the check
 * is Unbound and rampages at once (src/engine/v7/cult-unbound.ts), and a
 * Channel may bind an Unbound daemon again.
 *
 * The legality helpers read only facts that canonical state and a player's
 * view share, so the public command query and the reducer agree exactly.
 *
 * **Disruption is decided by what happened to the unit, not by who did
 * it.** {@link cultDisruptionsV7} compares the state before a command (or
 * before a Start Turn's steps) with the state after it: a watched unit that
 * lost Hit Points down to half its maximum or less (`pulp_wars-awg0`,
 * 7r153: chip damage above half disrupts nothing), stands elsewhere without having acted itself, has a
 * status it did not have, changed owner, or left the board is disrupted.
 * So every way the engine has of hurting, moving, marking, taking, or
 * removing a unit breaks a strand without knowing about strands, and a new
 * one does too. What a new rule must still decide is listed in
 * `tests/fixtures/v7-disruption-paths.ts` (the audit).
 */

/** The unit facts the channel helpers read (state and public units). */
export interface ChannelUnitFactsV7 extends SummonedUnitRefV7 {
  readonly id: UnitId;
  readonly ownerId: PlayerId;
  readonly role: UnitRoleIdV7;
  readonly form: UnitFormV7;
  readonly at: CoordV7;
  readonly hp: number;
}
type ActorFactsV7 = ChannelUnitFactsV7 & {
  readonly activation: UnitActivationV7;
};

/**
 * The channel facts of a state or a view. In a view a strand to a daemon
 * the viewer does not see has a null `daemonUnitId`; a view captured before
 * the channel has no lists (they read as empty).
 */
export interface ChannelListsV7 {
  readonly cult?: {
    readonly strands?: readonly {
      readonly cultistUnitId: UnitId;
      readonly daemonUnitId: UnitId | null;
    }[];
    readonly grips?: readonly GripV7[];
  };
}
export type ChannelLookupV7 = FactionRosterV7 &
  FrozenLookupV7 &
  ChannelListsV7 &
  TrickListsV7;
/** The lookup of a Channel: the channel facts and the Unbound daemons. */
export type ChannelTargetLookupV7 = ChannelLookupV7 & {
  readonly monsters?: readonly MonsterStateV7[];
};

const strandsOf = (lookup: ChannelListsV7) => lookup.cult?.strands ?? [];
const gripsOf = (lookup: ChannelListsV7) => lookup.cult?.grips ?? [];

// ------------------------------------------------------------ Daemons ---

/**
 * Section 4.2: the summoned role of a daemon (a summoned unit with a
 * Control: the Horror and the Herald), or null.
 */
export function daemonRoleV7(unit: SummonedUnitRefV7): SummonedRoleIdV7 | null {
  return unit.summoned !== undefined &&
    CULT_SUMMONED_ROLE_RULES_V7[unit.summoned].control !== null
    ? unit.summoned
    : null;
}

/** Section 6.2: the strands the daemon needs at each check (its Control). */
export function daemonControlV7(unit: SummonedUnitRefV7): number {
  const role = daemonRoleV7(unit);
  return role === null ? 0 : (CULT_SUMMONED_ROLE_RULES_V7[role].control ?? 0);
}

/**
 * Section 6.2: whether the daemon is bound: a seat commands it. (An Unbound
 * daemon belongs to the neutral owner: `unitIsUnboundV7`.)
 */
export function daemonIsBoundV7(
  unit: SummonedUnitRefV7 & { readonly ownerId: PlayerId },
): boolean {
  return daemonRoleV7(unit) !== null && !isNeutralOwnerV7(unit.ownerId);
}

/**
 * Section 6.2: the daemon's **holding strands** as the board stands: the
 * strands to it whose cultist is on the board as the daemon's seat's own
 * robed cultist within `CHANNEL_RANGE_V7` tiles of the daemon, each
 * counting 1, or 1 plus the Thing's `anchorStrands` (so 3) when an Anchor
 * grip holds: the cultist is gripped by an own land-form Thing that stands
 * next to it (section 8.4). Broken strands and failed grips are not in the
 * lists. The Start Turn check compares this number with the Control; the
 * public view shows it for every visible daemon.
 */
export function holdingStrandsV7<U extends ChannelUnitFactsV7>(
  lookup: FactionRosterV7 & ChannelListsV7,
  units: readonly U[],
  daemon: ChannelUnitFactsV7,
): number {
  let total = 0;
  for (const cultist of holdingChannellersV7(lookup, units, daemon))
    total += 1 + gripStrandsV7(lookup, units, cultist);
  return total;
}

/**
 * Section 6.2: the cultists whose strands to `daemon` hold as the board
 * stands (those {@link holdingStrandsV7} counts), in strand order. The
 * Cult redesign (`pulp_wars-mch9.32`): the trickle reads them at the check.
 */
export function holdingChannellersV7<U extends ChannelUnitFactsV7>(
  lookup: FactionRosterV7 & ChannelListsV7,
  units: readonly U[],
  daemon: ChannelUnitFactsV7,
): readonly U[] {
  const holders: U[] = [];
  for (const strand of strandsOf(lookup)) {
    if (strand.daemonUnitId !== daemon.id) continue;
    const cultist = units.find(
      (unit) => unit.id === strand.cultistUnitId && unit.hp > 0,
    );
    if (
      cultist === undefined ||
      cultist.ownerId !== daemon.ownerId ||
      !isRobedCultistV7(lookup, cultist) ||
      chebyshev(cultist.at, daemon.at) > CHANNEL_RANGE_V7
    )
      continue;
    holders.push(cultist);
  }
  return holders;
}

/**
 * The Cult redesign (`pulp_wars-mch9.36`,
 * docs/product/RULESET_7_CULT_REDESIGN.md section 7.3), Brood: the own
 * bound Imp whose holding strand holds the bound Imp `imp` through its
 * Brood, as the board stands, or undefined. A **lender** is an own bound
 * Imp on one of the eight tiles around `imp` that is held by its own
 * holding strands (a held Imp never lends its Brood on) and has lent to
 * fewer than `IMP_BROOD_SIZE_V7` others (`lent`, by lender); among several,
 * the lowest unit ID. An Imp held by its own strands needs no lender (its
 * own strand counts first), so the caller asks only for an Imp short of its
 * Control.
 */
export function broodLenderV7<U extends ChannelUnitFactsV7>(
  lookup: FactionRosterV7 & ChannelListsV7,
  units: readonly U[],
  imp: ChannelUnitFactsV7,
  lent: ReadonlyMap<UnitId, number>,
): U | undefined {
  if (imp.summoned !== "IMP" || !daemonIsBoundV7(imp)) return undefined;
  return units
    .filter(
      (unit) =>
        unit.id !== imp.id &&
        unit.hp > 0 &&
        unit.ownerId === imp.ownerId &&
        unit.summoned === "IMP" &&
        daemonIsBoundV7(unit) &&
        chebyshev(unit.at, imp.at) === 1 &&
        (lent.get(unit.id) ?? 0) < IMP_BROOD_SIZE_V7 &&
        holdingStrandsV7(lookup, units, unit) >= daemonControlV7(unit),
    )
    .sort((left, right) => left.id - right.id)[0];
}

/**
 * The Cult redesign (`pulp_wars-mch9.36`, section 7.3), Brood, as the board
 * stands: for the seat `playerId`, each own bound Imp short of its Control
 * by its own holding strands that a neighbour's Brood holds, mapped to that
 * neighbour (its lender). The Imps are taken in unit-ID order, as the Start
 * Turn check takes them, each by {@link broodLenderV7}. An Imp short of its
 * Control and not in the map is Unbound at the check unless it is
 * channelled first.
 */
export function impBroodV7<U extends ChannelUnitFactsV7>(
  lookup: FactionRosterV7 & ChannelListsV7,
  units: readonly U[],
  playerId: PlayerId,
): ReadonlyMap<UnitId, UnitId> {
  const held = new Map<UnitId, UnitId>();
  const lent = new Map<UnitId, number>();
  const imps = units
    .filter(
      (unit) =>
        unit.hp > 0 &&
        unit.ownerId === playerId &&
        unit.summoned === "IMP" &&
        daemonIsBoundV7(unit),
    )
    .sort((left, right) => left.id - right.id);
  for (const imp of imps) {
    if (holdingStrandsV7(lookup, units, imp) >= daemonControlV7(imp)) continue;
    const lender = broodLenderV7(lookup, units, imp, lent);
    if (lender === undefined) continue;
    held.set(imp.id, lender.id);
    lent.set(lender.id, (lent.get(lender.id) ?? 0) + 1);
  }
  return held;
}

/**
 * The Cult buff (`pulp_wars-k1li`, 7r152; docs/product/RULESET_7_CURRENT.md
 * section 26.5): the Summoners of the seat `playerId` that pay the trickle
 * at its check, as `units` (a state's or a view's) stand: each own unit
 * with Summon on the board as a robed cultist in land form (an embarked or
 * mind-controlled one has no Summon) that is **not disrupted**: it has no
 * status of the disruption rule (`unitHasDisruptingStatusV7`, the test
 * that puts an idol down). Channelling no longer matters. In unit-ID order.
 */
export function trickleSummonersV7<U extends ChannelUnitFactsV7>(
  lookup: FactionRosterV7 & WardenStatusListsV7,
  units: readonly U[],
  playerId: PlayerId,
): readonly U[] {
  return units
    .filter(
      (unit) =>
        unit.hp > 0 &&
        unit.ownerId === playerId &&
        isRobedCultistV7(lookup, unit) &&
        unitRoleRuleV7(lookup, unit).abilities.includes("SUMMON") &&
        !unitHasDisruptingStatusV7(lookup, unit.id),
    )
    .sort((left, right) => left.id - right.id);
}

/**
 * The Cult redesign (`pulp_wars-mch9.32`,
 * docs/product/RULESET_7_CULT_REDESIGN.md section 7.6): the Favour the seat
 * `playerId` owes at its next check for the Hunger of its bound Heralds
 * (`HERALD_HUNGER_FAVOUR_V7` each) among `units` (a state's or a view's).
 */
export function heraldHungerDueV7(
  units: readonly (SummonedUnitRefV7 & {
    readonly ownerId: PlayerId;
    readonly hp: number;
  })[],
  playerId: PlayerId,
): number {
  let due = 0;
  for (const unit of units)
    if (
      unit.hp > 0 &&
      unit.ownerId === playerId &&
      unit.summoned === "HERALD" &&
      daemonIsBoundV7(unit)
    )
      due += HERALD_HUNGER_FAVOUR_V7;
  return due;
}

/**
 * Section 6.5: the strands of the seat `playerId` on the Unbound daemon
 * `daemon` as the board stands: the strands to it whose cultist is on the
 * board as that seat's robed cultist within `CHANNEL_RANGE_V7` tiles, each
 * counting 1, or 3 under a holding Anchor grip (section 8.4). A seat's
 * strands are cleared at its Start Turn, so these were all made in its
 * current turn; when they reach the daemon's Control it is bound.
 */
export function bindingStrandsV7<U extends ChannelUnitFactsV7>(
  lookup: FactionRosterV7 & ChannelListsV7,
  units: readonly U[],
  daemon: ChannelUnitFactsV7,
  playerId: PlayerId,
): number {
  let total = 0;
  for (const strand of strandsOf(lookup)) {
    if (strand.daemonUnitId !== daemon.id) continue;
    const cultist = units.find(
      (unit) => unit.id === strand.cultistUnitId && unit.hp > 0,
    );
    if (
      cultist === undefined ||
      cultist.ownerId !== playerId ||
      !isRobedCultistV7(lookup, cultist) ||
      chebyshev(cultist.at, daemon.at) > CHANNEL_RANGE_V7
    )
      continue;
    total += 1 + gripStrandsV7(lookup, units, cultist);
  }
  return total;
}

/** Section 8.4: what a holding grip adds to `cultist`'s strand (0 or 2). */
function gripStrandsV7<U extends ChannelUnitFactsV7>(
  lookup: FactionRosterV7 & ChannelListsV7,
  units: readonly U[],
  cultist: ChannelUnitFactsV7,
): number {
  const grip = gripsOf(lookup).find(
    (entry) => entry.cultistUnitId === cultist.id,
  );
  if (grip === undefined) return 0;
  const thing = units.find(
    (unit) => unit.id === grip.thingUnitId && unit.hp > 0,
  );
  return thing !== undefined &&
    thing.ownerId === cultist.ownerId &&
    thing.form === "LAND" &&
    chebyshev(thing.at, cultist.at) === 1 &&
    unitRoleRuleV7(lookup, thing).abilities.includes("ANCHOR")
    ? unitRoleMechanicsV7(lookup, thing).anchorStrands
    : 0;
}

// --------------------------------------------------------- Legality ---

/**
 * A cultist's channel action (Summon, Channel, Boo!) is a primary action:
 * refused when the unit has used one or has a continuation waiting. It may
 * follow the unit's Move, also for a role that may not attack after moving
 * (the Idol Bearer, the Stargazer): section 8.1.
 */
function primaryActedV7(unit: ActorFactsV7): boolean {
  return (
    unit.activation.overrunActive ||
    unit.activation.attacked ||
    unit.activation.recovered ||
    unit.activation.captured ||
    unit.activation.specialActed
  );
}

export type SummonRejectionV7 =
  | { readonly code: "UNIT_ROLE_INVALID" }
  | { readonly code: "UNIT_ALREADY_ACTED" }
  | { readonly code: "INSUFFICIENT_FAVOUR"; readonly cost: number }
  | {
      readonly code: "SUMMON_NOT_LEGAL";
      // The Cult redesign (`pulp_wars-mch9.37`): `TECHNOLOGY`, a Mass
      // without Gibbering Masses.
      readonly reason: "EMBARKED" | "TECHNOLOGY" | "HELPER" | "TILE";
    };

/**
 * Section 6.1: whether `helper` may help `summoner` summon: another own
 * robed cultist (in land form, with Channel, so never a mind-controlled
 * unit) on one of the eight tiles around the Summoner that has not used a
 * primary action (it may have moved) and is not Frozen or a frog.
 */
export function summonHelperLegalV7(
  lookup: ChannelLookupV7,
  summoner: ChannelUnitFactsV7,
  helper: ActorFactsV7 | undefined,
): boolean {
  return (
    helper !== undefined &&
    helper.hp > 0 &&
    helper.id !== summoner.id &&
    helper.ownerId === summoner.ownerId &&
    chebyshev(helper.at, summoner.at) === 1 &&
    isRobedCultistV7(lookup, helper) &&
    unitRoleRuleV7(lookup, helper).abilities.includes("CHANNEL") &&
    !primaryActedV7(helper) &&
    !unitIsFrozenV7(lookup, helper) &&
    !unitIsFrogV7(lookup, helper)
  );
}

/**
 * Section 6.1: whether a Horror of `actor` may be summoned on `at`: a tile
 * the actor knows, land (never water, and not ice: a summoned unit stands
 * on ground), with no unit, mound, Barricade, treasure chest, or curiosity,
 * not a settlement center (as for every unit an action places), a terrain a
 * Horror enters (it strides: Grass, Forest, Mountain), and not in territory
 * allied to the actor.
 */
export function summonTileLegalV7(
  facts: GiantTileFactsV7,
  actor: PlayerId,
  role: SummonedRoleIdV7,
  at: CoordV7,
): boolean {
  const tile = facts.tile(at);
  if (tile === undefined || tile.biome === null || tile.site !== null)
    return false;
  if (facts.occupied(at) || facts.chest(at) || facts.curiosity(at))
    return false;
  const mechanics = summonedUnitRoleMechanicsV7(role);
  if (
    !canEnterTerrainV7({
      terrain: tile.terrain,
      movementMode: mechanics.movementMode,
      afloat: false,
      engineering: false,
      navigation: false,
      mountainBorn: mechanics.mountainBorn,
      ice: false,
      iceFolk: false,
    })
  )
    return false;
  return !(
    tile.territoryOwnerId !== null &&
    tile.territoryOwnerId !== actor &&
    facts.allied(actor, tile.territoryOwnerId, tile.site !== null)
  );
}

/**
 * The Cult redesign (`pulp_wars-mch9.36`, section 7.1): whether a `SUMMON`
 * of `daemon` needs a helper: the Horror and (`pulp_wars-mch9.37`) the
 * Gibbering Mass do, the Imp does not (a Summoner alone).
 */
export function summonNeedsHelperV7(daemon: SummonDaemonV7): boolean {
  return daemon !== "IMP";
}

/**
 * The `FAVOUR_SPENT` purpose of a `SUMMON` of each daemon (the Cult
 * redesign: `pulp_wars-mch9.36` the Imp, `pulp_wars-mch9.37` the Mass).
 */
export const SUMMON_FAVOUR_PURPOSES_V7: Readonly<
  Record<SummonDaemonV7, FavourPurposeV7>
> = Object.freeze({
  IMP: "SUMMON_IMP",
  HORROR: "SUMMON_HORROR",
  MASS: "SUMMON_MASS",
});

/**
 * Section 6.1, shared by the reducer and the public command query: the
 * first reason the Summoner `summoner` may not summon `daemon` on `at` with
 * `helper` (the unit the command names if it is on the board, else
 * undefined), or null. `favour` is the seat's Favour. The Cult redesign
 * (`pulp_wars-mch9.36`, section 7.1): an Imp (2 Favour) is the Summoner's
 * alone (its command names no helper: the command parser refuses one) and
 * `helper` is not read; a Horror (4) needs one. `pulp_wars-mch9.37`
 * (section 7.1): a Gibbering Mass (5) needs one too, and Gibbering Masses
 * (`summonMass`, the Summoner's capability through its own tree; refused
 * `TECHNOLOGY` without it).
 */
export function summonRejectionV7(
  lookup: ChannelLookupV7,
  facts: GiantTileFactsV7,
  favour: number,
  summoner: ActorFactsV7,
  daemon: SummonDaemonV7,
  helper: ActorFactsV7 | undefined,
  at: CoordV7,
  summonMass: boolean,
): SummonRejectionV7 | null {
  if (!unitRoleRuleV7(lookup, summoner).abilities.includes("SUMMON"))
    return { code: "UNIT_ROLE_INVALID" };
  if (summoner.form !== "LAND")
    return { code: "SUMMON_NOT_LEGAL", reason: "EMBARKED" };
  if (
    primaryActedV7(summoner) ||
    primaryActionBlockedAfterMoveV7(lookup, summoner)
  )
    return { code: "UNIT_ALREADY_ACTED" };
  if (daemon === "MASS" && !summonMass)
    return { code: "SUMMON_NOT_LEGAL", reason: "TECHNOLOGY" };
  if (
    summonNeedsHelperV7(daemon) &&
    !summonHelperLegalV7(lookup, summoner, helper)
  )
    return { code: "SUMMON_NOT_LEGAL", reason: "HELPER" };
  const cost = CULT_SUMMONED_ROLE_RULES_V7[daemon].favourCost ?? 0;
  if (favour < cost) return { code: "INSUFFICIENT_FAVOUR", cost };
  if (
    chebyshev(summoner.at, at) !== 1 ||
    !summonTileLegalV7(facts, summoner.ownerId, daemon, at)
  )
    return { code: "SUMMON_NOT_LEGAL", reason: "TILE" };
  return null;
}

export type ChannelRejectionV7 =
  | { readonly code: "UNIT_ROLE_INVALID" }
  | { readonly code: "UNIT_ALREADY_ACTED" }
  | {
      readonly code: "CHANNEL_NOT_LEGAL";
      readonly reason: "EMBARKED" | "DAEMON" | "FURIOUS" | "RANGE";
    };

/**
 * Sections 6.2 and 6.5, shared by the reducer and the public command query:
 * the first reason `cultist` may not channel `daemon` (the unit the command
 * names if it is on the board and, for a daemon that is not the actor's,
 * the actor sees it; else undefined), or null. The cultist is a robed
 * cultist in land form with Channel (a mind-controlled one has none: the
 * channel needs a Cult seat) that has not used a primary action; the daemon
 * is an own bound daemon, or an Unbound one that is not Furious ("Bind
 * again": `FURIOUS` in the turn it broke loose), within `CHANNEL_RANGE_V7`
 * tiles. An Unbound daemon of a breed no seat can command (none today: the
 * Horror and, from `pulp_wars-mch9.7`, the Herald both can be) is no
 * target. Since the Cult buff (`pulp_wars-k1li`, 7r152) an own bound daemon
 * of Control 0 (the Imp) is no target either (an Unbound Imp is: one strand
 * binds it).
 */
export function channelRejectionV7(
  lookup: ChannelTargetLookupV7,
  cultist: ActorFactsV7,
  daemon: ChannelUnitFactsV7 | undefined,
): ChannelRejectionV7 | null {
  if (!unitRoleRuleV7(lookup, cultist).abilities.includes("CHANNEL"))
    return { code: "UNIT_ROLE_INVALID" };
  if (!isRobedCultistV7(lookup, cultist))
    return { code: "CHANNEL_NOT_LEGAL", reason: "EMBARKED" };
  if (primaryActedV7(cultist)) return { code: "UNIT_ALREADY_ACTED" };
  if (daemon === undefined || daemon.hp <= 0 || daemonRoleV7(daemon) === null)
    return { code: "CHANNEL_NOT_LEGAL", reason: "DAEMON" };
  if (unitIsUnboundV7(daemon)) {
    if (
      daemon.summoned === undefined ||
      !BOARD_SUMMONED_ROLE_IDS_V7.includes(daemon.summoned)
    )
      return { code: "CHANNEL_NOT_LEGAL", reason: "DAEMON" };
    if (daemonIsFuriousV7(lookup, daemon.id))
      return { code: "CHANNEL_NOT_LEGAL", reason: "FURIOUS" };
  } else if (
    daemon.ownerId !== cultist.ownerId ||
    // The Cult buff (`pulp_wars-k1li`, 7r152): an own daemon of Control 0
    // (the Imp) needs no strand, so none is offered or accepted.
    daemonControlV7(daemon) === 0
  )
    return { code: "CHANNEL_NOT_LEGAL", reason: "DAEMON" };
  if (chebyshev(cultist.at, daemon.at) > CHANNEL_RANGE_V7)
    return { code: "CHANNEL_NOT_LEGAL", reason: "RANGE" };
  return null;
}

export type AnchorRejectionV7 =
  | { readonly code: "UNIT_ROLE_INVALID" }
  | {
      readonly code: "ANCHOR_NOT_LEGAL";
      readonly reason: "EMBARKED" | "GRIPPING" | "CULTIST";
    };

/**
 * Section 8.4, shared by the reducer and the public command query: the
 * first reason the Thing `thing` may not grip `cultist` (the unit the
 * command names if it is on the board, else undefined), or null. The grip
 * is not a primary action: the Thing may have moved or attacked. One grip
 * per Thing, one grip per cultist; the cultist is an own robed cultist next
 * to the Thing that holds a strand.
 */
export function anchorRejectionV7(
  lookup: ChannelLookupV7,
  thing: ChannelUnitFactsV7,
  cultist: ChannelUnitFactsV7 | undefined,
): AnchorRejectionV7 | null {
  if (!unitRoleRuleV7(lookup, thing).abilities.includes("ANCHOR"))
    return { code: "UNIT_ROLE_INVALID" };
  if (thing.form !== "LAND")
    return { code: "ANCHOR_NOT_LEGAL", reason: "EMBARKED" };
  const grips = gripsOf(lookup);
  if (grips.some((grip) => grip.thingUnitId === thing.id))
    return { code: "ANCHOR_NOT_LEGAL", reason: "GRIPPING" };
  if (
    cultist === undefined ||
    cultist.hp <= 0 ||
    cultist.id === thing.id ||
    cultist.ownerId !== thing.ownerId ||
    chebyshev(cultist.at, thing.at) !== 1 ||
    !isRobedCultistV7(lookup, cultist) ||
    !strandsOf(lookup).some((strand) => strand.cultistUnitId === cultist.id) ||
    grips.some((grip) => grip.cultistUnitId === cultist.id)
  )
    return { code: "ANCHOR_NOT_LEGAL", reason: "CULTIST" };
  return null;
}

export type BooRejectionV7 =
  | { readonly code: "UNIT_ROLE_INVALID" }
  | { readonly code: "UNIT_ALREADY_ACTED" }
  | { readonly code: "BOO_NOT_LEGAL"; readonly reason: "NOBODY" };

/**
 * Section 8.5: whether a Horror's Boo! scares `unit`: a living land-form
 * unit of any owner that is not a reward giant, a two-slot unit, an Egg
 * (not in land form), or a neutral unit. Undead units and constructs are not
 * living, and no daemon is scared: since `pulp_wars-1uof` (7r139) a daemon is
 * living for death and infection, but a Boo! still passes it by (a daemon is
 * what scares; and "friend or foe" would scatter the seat's own daemons).
 */
export function booScaresV7(
  roster: FactionRosterV7,
  unit: ChannelUnitFactsV7,
): boolean {
  return (
    unit.hp > 0 &&
    unit.form === "LAND" &&
    !isNeutralOwnerV7(unit.ownerId) &&
    unit.role !== "JUGGERNAUT" &&
    unitCapacitySlotsV7(roster, unit) === 1 &&
    isLivingUnitV7(roster, unit) &&
    !unitIsSummonedV7(unit)
  );
}

/** Section 8.5: the units a Boo! of `horror` reaches, in (y, x, ID) order. */
export function booVictimsV7<U extends ChannelUnitFactsV7>(
  roster: FactionRosterV7,
  units: readonly U[],
  horror: ChannelUnitFactsV7,
): readonly U[] {
  return units
    .filter(
      (unit) =>
        unit.id !== horror.id &&
        chebyshev(unit.at, horror.at) === 1 &&
        booScaresV7(roster, unit),
    )
    .sort(
      (left, right) =>
        left.at.y - right.at.y || left.at.x - right.at.x || left.id - right.id,
    );
}

/** Section 8.5: the tile one step directly away from the Horror. */
export function booDestinationV7(horror: CoordV7, from: CoordV7): CoordV7 {
  return { x: from.x + (from.x - horror.x), y: from.y + (from.y - horror.y) };
}

/**
 * Section 8.5, shared by the reducer and the public command query: the
 * first reason the Horror `horror` may not Boo, or null. It is a primary
 * action of a land-form Horror a seat commands, in place of its attack,
 * that may follow its Move; it needs somebody to scare (every unit beside
 * an own Horror is visible to its seat).
 */
export function booRejectionV7<U extends ChannelUnitFactsV7>(
  lookup: ChannelLookupV7,
  units: readonly U[],
  horror: ActorFactsV7,
): BooRejectionV7 | null {
  if (
    horror.form !== "LAND" ||
    !unitRoleRuleV7(lookup, horror).abilities.includes("BOO")
  )
    return { code: "UNIT_ROLE_INVALID" };
  if (primaryActedV7(horror)) return { code: "UNIT_ALREADY_ACTED" };
  if (booVictimsV7(lookup, units, horror).length === 0)
    return { code: "BOO_NOT_LEGAL", reason: "NOBODY" };
  return null;
}

// ------------------------------------------------------- Disruption ---

/**
 * Section 6.2, the status lists: the statuses another seat can put on a
 * unit. A watched unit that is in one of them after a command and was not
 * before it is disrupted. Every key of `GameStateV7` is classified in
 * `tests/fixtures/v7-disruption-paths.ts`; a new status list joins here.
 */
export function disruptingStatusKeysV7(
  state: Pick<
    GameStateV7,
    | "plagued"
    | "bitten"
    | "frozen"
    | "stuck"
    | "toothache"
    | "splattedThisTurn"
    | "terrorThisTurn"
    | "huntedThisTurn"
    | "bombedThisTurn"
    | "ninthUnit"
    | "cult"
  >,
): ReadonlySet<string> {
  const keys = new Set<string>();
  for (const entry of state.plagued) keys.add(`plagued:${entry.unitId}`);
  for (const entry of state.bitten) keys.add(`bitten:${entry.unitId}`);
  for (const entry of state.frozen) keys.add(`frozen:${entry.unitId}`);
  for (const entry of state.stuck) keys.add(`stuck:${entry.unitId}`);
  for (const entry of state.toothache) keys.add(`toothache:${entry.unitId}`);
  for (const unitId of state.splattedThisTurn) keys.add(`splatted:${unitId}`);
  for (const unitId of state.terrorThisTurn) keys.add(`terror:${unitId}`);
  for (const unitId of state.huntedThisTurn) keys.add(`hunted:${unitId}`);
  for (const unitId of state.bombedThisTurn) keys.add(`bombed:${unitId}`);
  for (const unitId of state.ninthUnit.crackedThisTurn)
    keys.add(`cracked:${unitId}`);
  // `pulp_wars-mch9.8` (section 9.1): a frog is a status.
  for (const unitId of state.cult.frogs) keys.add(`frogged:${unitId}`);
  return keys;
}

/** The names of the status lists {@link disruptingStatusKeysV7} reads. */
export const DISRUPTING_STATUS_LISTS_V7 = Object.freeze([
  "plagued",
  "bitten",
  "frozen",
  "stuck",
  "toothache",
  "splattedThisTurn",
  "terrorThisTurn",
  "huntedThisTurn",
  "bombedThisTurn",
  "ninthUnit",
  // The frogs (`cult.frogs`); the rest of `cult` is the watched lists.
  "cult",
] as const);

const STATUS_PREFIXES_V7 = Object.freeze([
  "plagued",
  "bitten",
  "frozen",
  "stuck",
  "toothache",
  "splatted",
  "terror",
  "hunted",
  "bombed",
  "cracked",
  "frogged",
]);

/** What the one disruption rule reads of a state (before and after). */
export type DisruptionStateV7 = Pick<
  GameStateV7,
  | "units"
  | "players"
  | "mindControlled"
  | "cult"
  | (typeof DISRUPTING_STATUS_LISTS_V7)[number]
>;

/**
 * Section 6.2, the one disruption rule, for one unit: everything that
 * happened to the unit `unitId` between `before` and `after`, in the frozen
 * order of `DISRUPTION_CAUSES_V7`. It left the board when it is no longer a
 * land-form unit on it (a death, a Sacrifice, a Swallow, an embarkation);
 * otherwise it may have changed owner, lost Hit Points that leave it at
 * half its maximum or less (`hitPointLossDisruptsV7`, `pulp_wars-awg0`,
 * 7r153: any Hit Point lost until 7r152), been moved (it stands elsewhere
 * and is not `actingUnitId`, the unit whose own command this is), or been
 * given a status.
 */
export function unitDisruptionCausesV7(
  before: DisruptionStateV7,
  after: DisruptionStateV7,
  beforeStatuses: ReadonlySet<string>,
  afterStatuses: ReadonlySet<string>,
  unitId: UnitId,
  actingUnitId: UnitId | null,
): readonly DisruptionCauseV7[] {
  const was = before.units.find((unit) => unit.id === unitId);
  if (was === undefined) return [];
  const now = after.units.find((unit) => unit.id === unitId && unit.hp > 0);
  if (now === undefined || now.form !== "LAND") return ["GONE"];
  const causes: DisruptionCauseV7[] = [];
  // Strands survive chip damage (`pulp_wars-awg0`, 7r153): a loss that
  // leaves the unit above half its maximum Hit Points disrupts nothing.
  if (hitPointLossDisruptsV7(was.hp, now.hp, now.maxHp)) causes.push("HP_LOSS");
  if (
    (now.at.x !== was.at.x || now.at.y !== was.at.y) &&
    unitId !== actingUnitId
  )
    causes.push("MOVED");
  if (
    STATUS_PREFIXES_V7.some(
      (prefix) =>
        afterStatuses.has(`${prefix}:${unitId}`) &&
        !beforeStatuses.has(`${prefix}:${unitId}`),
    )
  )
    causes.push("STATUS");
  if (now.ownerId !== was.ownerId) causes.push("OWNER");
  return causes;
}

/**
 * Section 6.2: the disruptions of one command (or of the steps of a Start
 * Turn so far): the strands and grips of `before` whose unit was disrupted
 * between `before` and `after`, as events, and the Cult state of `after`
 * without them.
 *
 * - **A strand** breaks when its cultist is disrupted by anything (a hit
 *   only when it leaves the cultist at half its Hit Points or less,
 *   `pulp_wars-awg0`, 7r153). (Behold!
 *   kept a hurt channeller's strand until the Cult redesign made it the
 *   warden's aura, `pulp_wars-mch9.33`.)
 * - **A grip** fails when its Thing was moved, given a status, taken, or
 *   removed (its own HP loss never matters: section 8.4), and ends with its
 *   cultist's strand.
 *
 * `actingUnitId` is the unit the command names as its actor (its own Move,
 * advance, or gate traversal is not a displacement); null for `END_TURN`.
 * `skipSeat` is a seat whose Start Turn check already ran in this command
 * (its strands and grips were judged before the check and cleared
 * by it); `reported` are the events of the command so far, whose reported
 * units are not reported twice.
 */
export function cultDisruptionsV7(
  before: DisruptionStateV7,
  after: DisruptionStateV7,
  actingUnitId: UnitId | null,
  skipSeat: PlayerId | null = null,
  reported: readonly DomainEventV7[] = [],
): { readonly cult: CultStateV7; readonly events: readonly DomainEventV7[] } {
  const watched = before.cult;
  if (watched.strands.length === 0 && watched.grips.length === 0)
    return { cult: after.cult, events: [] };
  const beforeStatuses = disruptingStatusKeysV7(before);
  const afterStatuses = disruptingStatusKeysV7(after);
  const memo = new Map<UnitId, readonly DisruptionCauseV7[]>();
  const causesOf = (unitId: UnitId): readonly DisruptionCauseV7[] => {
    let causes = memo.get(unitId);
    if (causes === undefined) {
      causes = unitDisruptionCausesV7(
        before,
        after,
        beforeStatuses,
        afterStatuses,
        unitId,
        actingUnitId,
      );
      memo.set(unitId, causes);
    }
    return causes;
  };
  const ownerBefore = (unitId: UnitId): PlayerId | undefined =>
    before.units.find((unit) => unit.id === unitId)?.ownerId;
  const brokenStrands = new Set<UnitId>();
  const failedGrips = new Set<UnitId>();
  for (const event of reported) {
    if (event.kind === "STRAND_BROKEN") brokenStrands.add(event.unitId);
    if (event.kind === "ANCHOR_BROKEN") failedGrips.add(event.unitId);
  }
  const events: DomainEventV7[] = [];
  const newlyBroken = new Set<UnitId>();
  for (const strand of watched.strands) {
    const cultist = before.units.find(
      (unit) => unit.id === strand.cultistUnitId,
    );
    if (
      cultist === undefined ||
      cultist.ownerId === skipSeat ||
      brokenStrands.has(cultist.id)
    )
      continue;
    const cause = causesOf(cultist.id)[0];
    if (cause === undefined) continue;
    newlyBroken.add(cultist.id);
    // A strand to a daemon that left the board in the same command is
    // simply gone; nothing snapped.
    if (
      after.units.some((unit) => unit.id === strand.daemonUnitId && unit.hp > 0)
    )
      events.push({
        kind: "STRAND_BROKEN",
        playerId: cultist.ownerId,
        unitId: cultist.id,
        daemonUnitId: strand.daemonUnitId,
        cause,
      });
  }
  const newlyFailed = new Set<UnitId>();
  for (const grip of watched.grips) {
    const owner = ownerBefore(grip.thingUnitId);
    if (
      owner === undefined ||
      owner === skipSeat ||
      failedGrips.has(grip.thingUnitId)
    )
      continue;
    if (
      newlyBroken.has(grip.cultistUnitId) ||
      brokenStrands.has(grip.cultistUnitId)
    ) {
      newlyFailed.add(grip.thingUnitId);
      continue;
    }
    const cause = causesOf(grip.thingUnitId).find(
      (candidate): candidate is Exclude<DisruptionCauseV7, "HP_LOSS"> =>
        candidate !== "HP_LOSS",
    );
    if (cause === undefined) continue;
    newlyFailed.add(grip.thingUnitId);
    events.push({
      kind: "ANCHOR_BROKEN",
      playerId: owner,
      unitId: grip.thingUnitId,
      cultistUnitId: grip.cultistUnitId,
      cause,
    });
  }
  if (newlyBroken.size === 0 && newlyFailed.size === 0)
    return { cult: after.cult, events };
  return {
    cult: {
      ...after.cult,
      strands: after.cult.strands.filter(
        (strand) => !newlyBroken.has(strand.cultistUnitId),
      ),
      grips: after.cult.grips.filter(
        (grip) =>
          !newlyFailed.has(grip.thingUnitId) &&
          !newlyBroken.has(grip.cultistUnitId),
      ),
    },
    events,
  };
}

/**
 * The structural half of the channel lists (every reducer output runs
 * through it before validation, with `prunedCultV7`): a strand needs its
 * cultist (a land-form robed cultist with Channel on the board) and its
 * daemon (on the board, of the same seat, or Unbound: a strand toward a
 * binding, section 6.5); a grip its Thing (in land form,
 * with Anchor, next to its cultist, of the same seat) and its cultist's
 * strand. What it drops
 * was reported, or is reported at the end of the command, by
 * {@link cultDisruptionsV7}, which reads the state before the command.
 */
export function prunedChannelV7(state: GameStateV7): GameStateV7 {
  const cult = state.cult;
  if (cult.strands.length === 0 && cult.grips.length === 0) return state;
  const unitById = new Map(
    state.units.filter((unit) => unit.hp > 0).map((unit) => [unit.id, unit]),
  );
  const strands = cult.strands.filter((strand) => {
    const cultist = unitById.get(strand.cultistUnitId);
    const daemon = unitById.get(strand.daemonUnitId);
    return (
      cultist !== undefined &&
      daemon !== undefined &&
      (cultist.ownerId === daemon.ownerId || unitIsUnboundV7(daemon)) &&
      daemonRoleV7(daemon) !== null &&
      isRobedCultistV7(state, cultist) &&
      unitRoleRuleV7(state, cultist).abilities.includes("CHANNEL")
    );
  });
  const grips = cult.grips.filter((grip) => {
    const thing = unitById.get(grip.thingUnitId);
    const cultist = unitById.get(grip.cultistUnitId);
    return (
      thing !== undefined &&
      cultist !== undefined &&
      thing.form === "LAND" &&
      thing.ownerId === cultist.ownerId &&
      chebyshev(thing.at, cultist.at) === 1 &&
      unitRoleRuleV7(state, thing).abilities.includes("ANCHOR") &&
      strands.some((strand) => strand.cultistUnitId === cultist.id)
    );
  });
  return strands.length === cult.strands.length &&
    grips.length === cult.grips.length
    ? state
    : { ...state, cult: { ...cult, strands, grips } };
}

// --------------------------------------------------- The Start Turn ---

/**
 * Section 6.4: resolves one rampage of the Unbound daemon `daemonId` on
 * `state` (its move and its attacks, with their deaths and consequences).
 * The reducer supplies it: an attack is the ordinary exchange.
 */
export type RampageResolverV7 = (
  state: GameStateV7,
  daemonId: UnitId,
) => { readonly state: GameStateV7; readonly events: readonly DomainEventV7[] };

/**
 * Sections 6.2, 6.4, and 13.3: the channel step of the Start Turn of
 * `playerId`, after Plague and its chains and before Egg hatching.
 * `original` is the state the `END_TURN` began with. The Cult redesign
 * (`pulp_wars-mch9.32`, docs/product/RULESET_7_CULT_REDESIGN.md section
 * 10.1, steps 3 to 6):
 *
 * 1. The disruptions of the command so far (the neutral turn, Black Ice,
 *    the surfacing, Plague and its chains) break their strands.
 * 2. **The check:** each bound daemon of the seat, in unit-ID order, needs
 *    holding strands ({@link holdingStrandsV7}) of at least its Control,
 *    or, for an Imp (`pulp_wars-mch9.36`), a neighbour's **Brood**
 *    ({@link broodLenderV7}), or, for a Gibbering Mass
 *    (`pulp_wars-mch9.37`), its **Doorstep** (`massOnDoorstepV7`), or it
 *    is **Unbound** (`DAEMON_UNBOUND` reason `STRANDS`): it belongs to
 *    the neutral owner as a neutral unit of its own breed, loses every
 *    status and the strands to it, is Furious until this seat's turn ends,
 *    and **rampages at once** (`rampage`). What the rampage disrupts breaks
 *    before the next daemon is checked, so one break can start another; a
 *    daemon an earlier rampage killed is not checked.
 * 3. **The trickle:** each own Summoner still on the board after the
 *    check that is not disrupted ({@link trickleSummonersV7}; the Cult
 *    buff, `pulp_wars-k1li`, 7r152: whether or not it channels; until
 *    7r151 only one whose strand held, for a daemon still bound) pays
 *    `SUMMONER_TRICKLE_FAVOUR_V7`: one `FAVOUR_GAINED` source `TRICKLE`
 *    for them all, up to the cap.
 * 4. **Hunger:** each still bound Herald of the seat, in unit-ID order,
 *    costs `HERALD_HUNGER_FAVOUR_V7` (`FAVOUR_SPENT` purpose `HUNGER`); one
 *    the seat cannot pay for is Unbound at once (`DAEMON_UNBOUND` reason
 *    `HUNGER`), Furious, and rampages, as in step 2. Nothing is refunded.
 * 5. Every strand and grip of the seat is cleared: it must channel again.
 *
 * Returns the state itself and no event when nothing of it applied.
 */
export function resolveStartTurnChannelV7(
  original: GameStateV7,
  state: GameStateV7,
  playerId: PlayerId,
  rampage: RampageResolverV7,
): {
  readonly state: GameStateV7;
  readonly events: readonly DomainEventV7[];
  /** The daemons that are Unbound now (the live economy may change). */
  readonly unboundUnitIds: readonly UnitId[];
} {
  const hasChannel =
    state.cult.strands.length > 0 ||
    state.cult.grips.length > 0 ||
    original.cult.strands.length > 0 ||
    original.cult.grips.length > 0;
  // Bolder abilities (`pulp_wars-w49.42`, 7r99): a mind-controlled daemon
  // is held by its Brain, not by strands: it is never checked, never
  // Unbound by the check, and owes no Hunger.
  const daemons = state.units
    .filter(
      (unit) =>
        unit.hp > 0 &&
        unit.ownerId === playerId &&
        daemonIsBoundV7(unit) &&
        !isMindControlledV7(state, unit.id),
    )
    .sort((left, right) => left.id - right.id);
  if (
    !hasChannel &&
    daemons.length === 0 &&
    trickleSummonersV7(state, state.units, playerId).length === 0
  )
    return { state, events: [], unboundUnitIds: [] };
  const events: DomainEventV7[] = [];
  const disrupted = cultDisruptionsV7(original, state, null);
  events.push(...disrupted.events);
  let current: GameStateV7 =
    disrupted.cult === state.cult ? state : { ...state, cult: disrupted.cult };
  const unbound: UnitId[] = [];
  /** Breaks `daemon` loose (`reason`) and resolves its first rampage. */
  const breakLoose = (
    daemon: UnitStateV7,
    strands: number,
    control: number,
    reason: "STRANDS" | "HUNGER",
  ): void => {
    unbound.push(daemon.id);
    events.push({
      kind: "DAEMON_UNBOUND",
      unitId: daemon.id,
      summonerPlayerId: playerId,
      strands,
      control,
      reason,
    });
    const loose = withoutStrandsToV7(
      withDaemonUnboundV7(current, daemon.id, playerId, true),
      daemon.id,
    );
    const rampaged = rampage(loose, daemon.id);
    events.push(...rampaged.events);
    // The consequences of the rampage: the strands and grips of the units
    // it hurt or killed break now, before the next daemon is judged.
    const broken = cultDisruptionsV7(loose, rampaged.state, null, null, events);
    events.push(...broken.events);
    current =
      broken.cult === rampaged.state.cult
        ? rampaged.state
        : { ...rampaged.state, cult: broken.cult };
  };
  const ownBound = (unitId: UnitId): UnitStateV7 | undefined =>
    current.units.find(
      (unit) =>
        unit.id === unitId &&
        unit.hp > 0 &&
        unit.ownerId === playerId &&
        daemonIsBoundV7(unit),
    );
  // Brood (`pulp_wars-mch9.36`): the Imps each lender's strand holds.
  // Inert since the Cult buff (`pulp_wars-k1li`, 7r152): an Imp's Control
  // is 0, so it is never short and never asks.
  const lent = new Map<UnitId, number>();
  for (const candidate of daemons) {
    const daemon = ownBound(candidate.id);
    if (daemon === undefined) continue;
    const control = daemonControlV7(daemon);
    const strands = holdingStrandsV7(current, current.units, daemon);
    if (strands >= control) continue;
    // Brood: an Imp short of its own strands is held by the strand of an
    // own Imp beside it that its own strands hold and that has held fewer
    // than two others.
    const lender = broodLenderV7(current, current.units, daemon, lent);
    if (lender !== undefined) {
      lent.set(lender.id, (lent.get(lender.id) ?? 0) + 1);
      continue;
    }
    // Doorstep (`pulp_wars-mch9.37`, section 7.4): a Gibbering Mass short
    // of its strands on or beside an own city center, or beside an own
    // standing idol, needs none (no holder: it pays no trickle).
    if (massOnDoorstepV7(current, current.cities, current.units, daemon))
      continue;
    breakLoose(daemon, strands, control, "STRANDS");
  }
  // The trickle (the Cult buff, `pulp_wars-k1li`, 7r152): every own
  // Summoner still on the board that is not disrupted pays once, whether or
  // not it channels.
  const payers = trickleSummonersV7(current, current.units, playerId);
  if (payers.length > 0) {
    const amount = SUMMONER_TRICKLE_FAVOUR_V7 * payers.length;
    const cult = withFavourGainedV7(current.cult, playerId, amount);
    events.push(
      favourGainedEventV7(current.cult, cult, playerId, "TRICKLE", amount),
    );
    current = { ...current, cult };
  }
  // Hunger: each still bound Herald, in unit-ID order.
  for (const candidate of daemons) {
    if (candidate.summoned !== "HERALD") continue;
    const herald = ownBound(candidate.id);
    if (herald === undefined) continue;
    if (favourOfV7(current, playerId) >= HERALD_HUNGER_FAVOUR_V7) {
      const cult = withFavourSpentV7(
        current.cult,
        playerId,
        HERALD_HUNGER_FAVOUR_V7,
      );
      events.push({
        kind: "FAVOUR_SPENT",
        playerId,
        purpose: "HUNGER",
        amount: HERALD_HUNGER_FAVOUR_V7,
        favour: favourOfV7({ cult }, playerId),
      });
      current = { ...current, cult };
      continue;
    }
    breakLoose(
      herald,
      holdingStrandsV7(current, current.units, herald),
      daemonControlV7(herald),
      "HUNGER",
    );
  }
  const ownerOf = (unitId: UnitId): PlayerId | undefined =>
    current.units.find((unit) => unit.id === unitId)?.ownerId ??
    state.units.find((unit) => unit.id === unitId)?.ownerId;
  const cult: CultStateV7 = {
    ...current.cult,
    strands: current.cult.strands.filter(
      (strand) => ownerOf(strand.cultistUnitId) !== playerId,
    ),
    grips: current.cult.grips.filter(
      (grip) => ownerOf(grip.thingUnitId) !== playerId,
    ),
  };
  const changed =
    cult.strands.length !== current.cult.strands.length ||
    cult.grips.length !== current.cult.grips.length;
  return {
    state: changed ? { ...current, cult } : current,
    events,
    unboundUnitIds: unbound,
  };
}

/**
 * Section 6.4: the Cult state without the strands to the daemon `daemonId`
 * (it broke loose: they failed) and without the grips on their cultists.
 */
function withoutStrandsToV7(state: GameStateV7, daemonId: UnitId): GameStateV7 {
  const gone = new Set(
    state.cult.strands
      .filter((strand) => strand.daemonUnitId === daemonId)
      .map((strand) => strand.cultistUnitId),
  );
  if (gone.size === 0) return state;
  return {
    ...state,
    cult: {
      ...state.cult,
      strands: state.cult.strands.filter(
        (strand) => strand.daemonUnitId !== daemonId,
      ),
      grips: state.cult.grips.filter((grip) => !gone.has(grip.cultistUnitId)),
    },
  };
}

/**
 * Section 13.1, Elimination: every bound daemon of the seat `playerId`,
 * which is leaving the match, is Unbound at once (`DAEMON_UNBOUND` with no
 * strands): it stays on the board as a neutral unit and rampages from the
 * next neutral turn. It is not Furious (no Start Turn check broke it).
 * Returns `state` itself and no event for a seat without a daemon.
 */
export function withEliminatedSeatDaemonsUnboundV7(
  state: GameStateV7,
  playerId: PlayerId,
): { readonly state: GameStateV7; readonly events: readonly DomainEventV7[] } {
  const daemons = state.units
    .filter(
      (unit) =>
        unit.hp > 0 && unit.ownerId === playerId && daemonIsBoundV7(unit),
    )
    .sort((left, right) => left.id - right.id);
  if (daemons.length === 0) return { state, events: [] };
  const events: DomainEventV7[] = [];
  let current = state;
  for (const daemon of daemons) {
    events.push({
      kind: "DAEMON_UNBOUND",
      unitId: daemon.id,
      summonerPlayerId: playerId,
      strands: 0,
      control: daemonControlV7(daemon),
      reason: "ELIMINATED",
    });
    current = withoutStrandsToV7(
      withDaemonUnboundV7(current, daemon.id, playerId, false),
      daemon.id,
    );
  }
  return { state: current, events };
}

// ----------------------------------------------------- Reducer steps ---

type SummonCommandV7 = Extract<CommandV7, { kind: "SUMMON" }>;
type ChannelCommandV7 = Extract<CommandV7, { kind: "CHANNEL" }>;
type AnchorCommandV7 = Extract<CommandV7, { kind: "ANCHOR" }>;
type UnitCommandV7 = { readonly unitId: UnitId };

/** Marks a unit as having used its primary action. */
function withPrimaryUsed(unit: UnitStateV7): UnitStateV7 {
  return {
    ...unit,
    activation: { ...unit.activation, specialActed: true, handled: true },
  };
}

function withStrand(
  cult: CultStateV7,
  cultistUnitId: UnitId,
  daemonUnitId: UnitId,
): CultStateV7 {
  return {
    ...cult,
    strands: [
      ...cult.strands.filter(
        (strand) => strand.cultistUnitId !== cultistUnitId,
      ),
      { cultistUnitId, daemonUnitId },
    ].sort((left, right) => left.cultistUnitId - right.cultistUnitId),
  };
}

function rejectWith(
  kit: CultReducerKitV7,
  original: GameStateV7,
  unit: UnitStateV7,
  rejection:
    SummonRejectionV7 | ChannelRejectionV7 | AnchorRejectionV7 | BooRejectionV7,
): ApplyCommandResultV7 {
  switch (rejection.code) {
    case "UNIT_ROLE_INVALID":
      return kit.rejected(original, "UNIT_ROLE_INVALID", { role: unit.role });
    case "UNIT_ALREADY_ACTED":
      return kit.rejected(original, "UNIT_ALREADY_ACTED", { unitId: unit.id });
    case "INSUFFICIENT_FAVOUR":
      return kit.rejected(original, "INSUFFICIENT_FAVOUR", {
        cost: rejection.cost,
      });
    default:
      return kit.rejected(original, rejection.code, {
        reason: rejection.reason,
      });
  }
}

/**
 * Section 6.1: `SUMMON`, a primary action of a Summoner that may follow its
 * Move. The seat pays the daemon's price (`FAVOUR_SPENT`: an Imp 2, a Horror
 * 4); the daemon of the actor stands on `at` at full HP, exhausted until the
 * next turn, with no home city (`DAEMON_SUMMONED`); the Summoner and a
 * Horror's helper have each channelled it (`STRAND_FORMED`, in unit-ID
 * order) and their primary actions are spent. The Cult redesign
 * (`pulp_wars-mch9.36`, section 7.1): an Imp is the Summoner's alone (one
 * strand, no helper).
 */
export function applySummonV7(
  kit: CultReducerKitV7,
  original: GameStateV7,
  state: GameStateV7,
  actor: PlayerId,
  command: SummonCommandV7,
): ApplyCommandResultV7 {
  if (state.commandIndex >= Number.MAX_SAFE_INTEGER)
    return kit.rejected(original, "INTEGER_OVERFLOW");
  const actorCheck = kit.validateUnitActor(state, actor, command.unitId);
  if (!actorCheck.ok)
    return kit.rejected(original, actorCheck.code, actorCheck.params);
  const summoner = actorCheck.unit;
  const role: SummonDaemonV7 = command.daemon;
  // An Imp's command names no helper (the parser refuses one).
  const helper =
    !summonNeedsHelperV7(role) || command.helperUnitId === undefined
      ? undefined
      : state.units.find(
          (unit) => unit.id === command.helperUnitId && unit.hp > 0,
        );
  const rejection = summonRejectionV7(
    state,
    canonicalGiantTileFactsV7(state, actor),
    favourOfV7(state, actor),
    summoner,
    role,
    helper,
    command.at,
    // `pulp_wars-mch9.37`: Gibbering Masses, through the Summoner's tree.
    unitCapabilitiesV7(
      state,
      summoner,
      kit.requirePlayer(state, actor).researchedTechs,
    ).summonMass,
  );
  if (rejection !== null) return rejectWith(kit, original, summoner, rejection);
  if (summonNeedsHelperV7(role) && helper === undefined)
    return kit.rejected(original, "INVALID_STATE");
  try {
    const registration = CULT_SUMMONED_ROLE_RULES_V7[role];
    const rule = summonedUnitRoleRuleV7(role);
    const mechanicalRole = SUMMONED_MECHANICAL_ROLES_V7[role];
    const cost = registration.favourCost;
    if (mechanicalRole === undefined || cost === null)
      throw new RangeError("INVALID_STATE");
    const allocation = allocateUnitId(state.nextEntityId);
    const daemon: UnitStateV7 = {
      id: allocation.id,
      ownerId: actor,
      homeCityId: null,
      role: mechanicalRole,
      form: "LAND",
      at: { x: command.at.x, y: command.at.y },
      hp: rule.maxHp,
      maxHp: rule.maxHp,
      kills: 0,
      veteran: false,
      captureEligible: false,
      activation: kit.exhaustedActivation(),
      summoned: role,
    };
    // The summoners (the Summoner, and the helper of a Horror), in unit-ID
    // order: each channels the daemon. The Cult buff (`pulp_wars-k1li`,
    // 7r152): a daemon of Control 0 (the Imp) is channelled by nobody; its
    // Summoner has still used its action.
    const summoners = (helper === undefined ? [summoner] : [summoner, helper])
      .slice()
      .sort((left, right) => left.id - right.id);
    const channellers = (registration.control ?? 0) > 0 ? summoners : [];
    let cult = withFavourSpentV7(state.cult, actor, cost);
    for (const channeller of channellers)
      cult = withStrand(cult, channeller.id, daemon.id);
    const events: DomainEventV7[] = [
      {
        kind: "FAVOUR_SPENT",
        playerId: actor,
        purpose: SUMMON_FAVOUR_PURPOSES_V7[role],
        amount: cost,
        favour: favourOfV7({ cult }, actor),
      },
      {
        kind: "DAEMON_SUMMONED",
        playerId: actor,
        unitId: summoner.id,
        helperUnitId: helper?.id ?? null,
        daemonUnitId: daemon.id,
        role,
        at: daemon.at,
        hp: daemon.hp,
      },
      ...channellers.map((channeller): DomainEventV7 => ({
        kind: "STRAND_FORMED",
        playerId: actor,
        unitId: channeller.id,
        daemonUnitId: daemon.id,
      })),
    ];
    const units = [
      ...state.units.map((unit) =>
        summoners.some((channeller) => channeller.id === unit.id)
          ? withPrimaryUsed(unit)
          : unit,
      ),
      daemon,
    ];
    const sightState: GameStateV7 = { ...state, units };
    const reveal = kit.revealRadius(
      sightState,
      actor,
      daemon.at,
      unitSightRadiusAtV7(sightState, daemon),
    );
    if (reveal.revealed.length > 0)
      events.push({
        kind: "TILES_REVEALED",
        playerId: actor,
        tiles: reveal.revealed,
      });
    const staged = kit.graveActionTail(
      {
        ...state,
        commandIndex: kit.nextSafe(state.commandIndex),
        nextEntityId: allocation.nextEntityId,
        units,
        players: kit.setExplored(state.players, actor, reveal.explored),
        cult,
      },
      actor,
      events,
    );
    return kit.accepted(kit.checked(staged), events);
  } catch (cause) {
    return kit.arithmeticFailure(original, cause);
  }
}

/**
 * Section 6.5, "Bind again": when the strands of `actor` on the Unbound
 * daemon `daemonId` have reached its Control, it is bound to that seat at
 * once (`DAEMON_BOUND`), exhausted until its next turn; it reveals its
 * sight for its new seat, and the live economy, the rewards, and the
 * achievements follow (a daemon on a hostile center besieges it again; a
 * commanded daemon is a kind for Muster). The strands stay and count for
 * the seat's next check. Returns `staged` itself otherwise.
 */
function withBindingV7(
  kit: CultReducerKitV7,
  staged: GameStateV7,
  actor: PlayerId,
  daemonId: UnitId,
  events: DomainEventV7[],
): GameStateV7 {
  const daemon = staged.units.find(
    (unit) => unit.id === daemonId && unit.hp > 0,
  );
  if (daemon === undefined || !unitIsUnboundV7(daemon)) return staged;
  const control = daemonControlV7(daemon);
  const strands = bindingStrandsV7(staged, staged.units, daemon, actor);
  if (strands < control) return staged;
  events.push({
    kind: "DAEMON_BOUND",
    playerId: actor,
    unitId: daemon.id,
    strands,
    control,
  });
  const bound = withDaemonBoundV7(
    staged,
    daemon.id,
    actor,
    kit.exhaustedActivation(),
  );
  const held = bound.units.find((unit) => unit.id === daemon.id);
  if (held === undefined) throw new RangeError("INVALID_STATE");
  const reveal = kit.revealRadius(
    bound,
    actor,
    held.at,
    unitSightRadiusAtV7(bound, held),
  );
  if (reveal.revealed.length > 0)
    events.push({
      kind: "TILES_REVEALED",
      playerId: actor,
      tiles: reveal.revealed,
    });
  return kit.graveActionTail(
    {
      ...bound,
      players: kit.setExplored(bound.players, actor, reveal.explored),
    },
    actor,
    events,
  );
}

/**
 * Sections 6.2 and 6.5: `CHANNEL`, a primary action of a robed cultist that
 * may follow its Move: it holds a strand to the daemon until its seat's
 * next Start Turn check (`STRAND_FORMED`). A strand on an Unbound daemon
 * that brings the seat's strands on it to its Control binds it at once
 * (`DAEMON_BOUND`).
 */
export function applyChannelV7(
  kit: CultReducerKitV7,
  original: GameStateV7,
  state: GameStateV7,
  actor: PlayerId,
  command: ChannelCommandV7,
): ApplyCommandResultV7 {
  if (state.commandIndex >= Number.MAX_SAFE_INTEGER)
    return kit.rejected(original, "INTEGER_OVERFLOW");
  const actorCheck = kit.validateUnitActor(state, actor, command.unitId);
  if (!actorCheck.ok)
    return kit.rejected(original, actorCheck.code, actorCheck.params);
  const cultist = actorCheck.unit;
  const named = state.units.find(
    (unit) => unit.id === command.daemonUnitId && unit.hp > 0,
  );
  // A daemon that is not the actor's (an Unbound one) is a target only
  // when the actor sees it, as in its view.
  const daemon =
    named !== undefined &&
    (named.ownerId === actor || exploredBy(state, actor, named.at))
      ? named
      : undefined;
  const rejection = channelRejectionV7(state, cultist, daemon);
  if (rejection !== null) return rejectWith(kit, original, cultist, rejection);
  if (daemon === undefined) return kit.rejected(original, "INVALID_STATE");
  try {
    const events: DomainEventV7[] = [
      {
        kind: "STRAND_FORMED",
        playerId: actor,
        unitId: cultist.id,
        daemonUnitId: daemon.id,
      },
    ];
    const staged = withBindingV7(
      kit,
      {
        ...state,
        commandIndex: kit.nextSafe(state.commandIndex),
        units: state.units.map((unit) =>
          unit.id === cultist.id ? withPrimaryUsed(unit) : unit,
        ),
        cult: withStrand(state.cult, cultist.id, daemon.id),
      },
      actor,
      daemon.id,
      events,
    );
    return kit.accepted(kit.checked(staged), events);
  } catch (cause) {
    return kit.arithmeticFailure(original, cause);
  }
}

/**
 * Section 8.4: `ANCHOR`, the Thing's grip on a channeller beside it
 * (`ANCHOR_GRIPPED`). Not a primary action: the Thing's activation does not
 * change. A grip that brings the seat's strands on an Unbound daemon to its
 * Control binds it at once (section 6.5, `DAEMON_BOUND`).
 */
export function applyAnchorV7(
  kit: CultReducerKitV7,
  original: GameStateV7,
  state: GameStateV7,
  actor: PlayerId,
  command: AnchorCommandV7,
): ApplyCommandResultV7 {
  if (state.commandIndex >= Number.MAX_SAFE_INTEGER)
    return kit.rejected(original, "INTEGER_OVERFLOW");
  const actorCheck = kit.validateUnitActor(state, actor, command.unitId);
  if (!actorCheck.ok)
    return kit.rejected(original, actorCheck.code, actorCheck.params);
  const thing = actorCheck.unit;
  const cultist = state.units.find(
    (unit) => unit.id === command.cultistUnitId && unit.hp > 0,
  );
  const rejection = anchorRejectionV7(state, thing, cultist);
  if (rejection !== null) return rejectWith(kit, original, thing, rejection);
  if (cultist === undefined) return kit.rejected(original, "INVALID_STATE");
  const daemonUnitId = state.cult.strands.find(
    (strand) => strand.cultistUnitId === cultist.id,
  )?.daemonUnitId;
  if (daemonUnitId === undefined)
    return kit.rejected(original, "INVALID_STATE");
  try {
    const events: DomainEventV7[] = [
      {
        kind: "ANCHOR_GRIPPED",
        playerId: actor,
        unitId: thing.id,
        cultistUnitId: cultist.id,
      },
    ];
    const staged = withBindingV7(
      kit,
      {
        ...state,
        commandIndex: kit.nextSafe(state.commandIndex),
        cult: {
          ...state.cult,
          grips: [
            ...state.cult.grips,
            { thingUnitId: thing.id, cultistUnitId: cultist.id },
          ].sort((left, right) => left.thingUnitId - right.thingUnitId),
        },
      },
      actor,
      daemonUnitId,
      events,
    );
    return kit.accepted(kit.checked(staged), events);
  } catch (cause) {
    return kit.arithmeticFailure(original, cause);
  }
}

/**
 * Section 8.5: the jumps of a Boo! of `horror` on `state`, in (y, x, ID)
 * order, each resolved on the board the earlier jumps left: a scared unit
 * moves one tile directly away from the Horror when that tile passes the
 * Push conditions (`displacementDestinationLegalV7`), and stays otherwise.
 */
export function planBooV7(
  state: GameStateV7,
  horror: UnitStateV7,
): {
  readonly units: readonly UnitStateV7[];
  readonly results: readonly ScaredUnitV7[];
} {
  let units = state.units;
  const results: ScaredUnitV7[] = [];
  for (const victim of booVictimsV7(state, state.units, horror)) {
    const to = booDestinationV7(horror.at, victim.at);
    const moves = displacementDestinationLegalV7(
      units === state.units ? state : { ...state, units },
      victim,
      to,
    );
    results.push({
      unitId: victim.id,
      from: { x: victim.at.x, y: victim.at.y },
      to: moves ? to : null,
    });
    if (moves)
      units = units.map((unit) =>
        unit.id === victim.id
          ? { ...unit, at: to, captureEligible: false }
          : unit,
      );
  }
  return { units, results };
}

/**
 * Section 8.5: `BOO`, a primary action of a bound land-form Horror in place
 * of its attack, that may follow its Move (`UNITS_SCARED`). No damage, no
 * retaliation; a jump is not a Move. Each moved unit reveals its sight
 * where it lands. A moved cultist is disrupted (the command's disruption
 * step).
 */
export function applyBooV7(
  kit: CultReducerKitV7,
  original: GameStateV7,
  state: GameStateV7,
  actor: PlayerId,
  command: UnitCommandV7,
): ApplyCommandResultV7 {
  if (state.commandIndex >= Number.MAX_SAFE_INTEGER)
    return kit.rejected(original, "INTEGER_OVERFLOW");
  const actorCheck = kit.validateUnitActor(state, actor, command.unitId);
  if (!actorCheck.ok)
    return kit.rejected(original, actorCheck.code, actorCheck.params);
  const horror = actorCheck.unit;
  const rejection = booRejectionV7(state, state.units, horror);
  if (rejection !== null) return rejectWith(kit, original, horror, rejection);
  try {
    const plan = planBooV7(state, horror);
    const units = plan.units.map((unit) =>
      unit.id === horror.id ? withPrimaryUsed(unit) : unit,
    );
    const events: DomainEventV7[] = [
      {
        kind: "UNITS_SCARED",
        playerId: actor,
        unitId: horror.id,
        at: { x: horror.at.x, y: horror.at.y },
        results: plan.results,
      },
    ];
    let players = state.players;
    for (const result of plan.results) {
      if (result.to === null) continue;
      const moved = units.find((unit) => unit.id === result.unitId);
      if (moved === undefined) continue;
      const sightState: GameStateV7 = { ...state, units, players };
      const reveal = kit.revealRadius(
        sightState,
        moved.ownerId,
        moved.at,
        unitSightRadiusAtV7(sightState, moved),
      );
      players = kit.setExplored(players, moved.ownerId, reveal.explored);
      if (reveal.revealed.length > 0)
        events.push({
          kind: "TILES_REVEALED",
          playerId: moved.ownerId,
          tiles: reveal.revealed,
        });
    }
    const staged = kit.graveActionTail(
      {
        ...state,
        commandIndex: kit.nextSafe(state.commandIndex),
        units,
        players,
      },
      actor,
      events,
    );
    return kit.accepted(kit.checked(staged), events);
  } catch (cause) {
    return kit.arithmeticFailure(original, cause);
  }
}

function exploredBy(state: GameStateV7, viewerId: PlayerId, at: CoordV7) {
  return (
    state.players
      .find((player) => player.id === viewerId)
      ?.explored.some((tile) => tile.x === at.x && tile.y === at.y) === true
  );
}

const chebyshev = (left: CoordV7, right: CoordV7): number =>
  Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));
