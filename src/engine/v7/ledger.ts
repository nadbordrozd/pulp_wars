import type { PlayerId, UnitId } from "../model/ids";
import {
  ASSEMBLE_COST_V7,
  BLOOD_DEBT_ATTACK_V7,
  BLOOD_DEBT_FREE_UNIT_COINS_V7,
  COMPOUND_INTEREST_ATTACK_V7,
  COMPOUND_INTEREST_COINS_V7,
  factionRulesV7,
  technologyCapabilitiesV7,
  unitRoleRuleV7,
  type FactionRosterV7,
} from "../rules/ruleset-v7";
import { arePlayersHostileV7 } from "./economy";
import type { CombatPreviewV7, DomainEventV7 } from "./events";
import type { ScoreCreditRecordV7 } from "./score";
import type {
  BloodDebtV7,
  GameStateV7,
  PublicBloodDebtV7,
  UnitFormV7,
  UnitStateV7,
} from "./types";
import { allOwnedUnitsV7 } from "./units";

/**
 * The Ledger (`pulp_wars-v0uy`, `pulp-wars-poc-7r155`;
 * docs/product/RULESET_7_CURRENT.md section 22.16): the Dwarf seat's thing.
 * A hostile unit that kills a unit of a Dwarf seat owes that seat a blood
 * debt, the dead unit's printed price. Every land-form unit of the seat
 * attacks a debtor with +1 Attack (its bombs and eruptions deal it 1 more),
 * and the seat that kills the debtor collects the debt in Coins. Commerce
 * (shown as Compound Interest) makes the bonus +2 and adds 2 Coins to every
 * debt collected.
 *
 * The Ledger is written once, at the end of a command
 * ({@link settleLedgerV7}), from the command's credited deaths: so every
 * blow of one command reads the Ledger as it stood when the command began,
 * and the preview of a Dwarf seat (which reads the same entries) is exact.
 * Only Dwarf seats are told of debts (`pulp_wars-nvoz`, markers.ts).
 */

type LedgerRosterV7 = Pick<GameStateV7, "players"> &
  Partial<Pick<GameStateV7, "bloodDebts">>;
/** What tells whether a debt still stands. */
type LedgerBoardV7 = Pick<
  GameStateV7,
  "players" | "units" | "burrowed" | "giants" | "setup" | "humanPlayerId"
>;

/** What a debt is worth to the seat it is owed to now. */
export interface BloodDebtTermsV7 {
  /**
   * The whole Attack each land-form attack of the seat gains against the
   * debtor, and the damage its bombs and eruptions gain (1, or 2 with
   * Compound Interest). One bonus, however many kills the debtor owes for.
   */
  readonly bonus: 1 | 2;
  /** The Coins the seat collects for the debtor's death. */
  readonly coins: number;
}

/** The terms `debt` has under the seat's own research. */
export function bloodDebtTermsV7(
  roster: Pick<GameStateV7, "players">,
  debt: BloodDebtV7,
): BloodDebtTermsV7 {
  const seat = roster.players.find((player) => player.id === debt.playerId);
  const interest =
    seat !== undefined &&
    technologyCapabilitiesV7(seat.researchedTechs, seat.faction)
      .compoundInterest;
  return interest
    ? {
        bonus: COMPOUND_INTEREST_ATTACK_V7,
        coins: debt.coins + COMPOUND_INTEREST_COINS_V7,
      }
    : { bonus: BLOOD_DEBT_ATTACK_V7, coins: debt.coins };
}

/**
 * The terms of what `unitId` owes `playerId` in the state, or null when it
 * owes nothing.
 */
export function bloodDebtOfV7(
  state: LedgerRosterV7,
  playerId: PlayerId,
  unitId: UnitId,
): BloodDebtTermsV7 | null {
  const debt = state.bloodDebts?.find(
    (entry) => entry.playerId === playerId && entry.unitId === unitId,
  );
  return debt === undefined ? null : bloodDebtTermsV7(state, debt);
}

/** The same from what a viewer sees: null for a unit it does not see. */
export function publicBloodDebtV7(
  view: { readonly bloodDebts?: readonly PublicBloodDebtV7[] | undefined },
  playerId: PlayerId,
  unitId: UnitId,
): BloodDebtTermsV7 | null {
  const debt = view.bloodDebts?.find(
    (entry) => entry.playerId === playerId && entry.unitId === unitId,
  );
  return debt === undefined ? null : { bonus: debt.bonus, coins: debt.coins };
}

/**
 * The view's `bloodDebts` (as a spread that leaves the key out when there is
 * none): the entries of the debtors `sees` accepts, with their terms.
 */
export function publicBloodDebtsV7(
  state: LedgerRosterV7,
  sees: (unitId: UnitId) => boolean,
): { readonly bloodDebts?: readonly PublicBloodDebtV7[] } {
  const visible = (state.bloodDebts ?? [])
    .filter((debt) => sees(debt.unitId))
    .map((debt) => ({
      playerId: debt.playerId,
      unitId: debt.unitId,
      ...bloodDebtTermsV7(state, debt),
    }));
  return visible.length === 0 ? {} : { bloodDebts: visible };
}

/**
 * The combat preview's `bloodDebt`: an attack from land gains the bonus; a
 * ship's gains nothing, but its kill still collects.
 */
export function bloodDebtPreviewV7(
  attacker: { readonly form: UnitFormV7 },
  terms: BloodDebtTermsV7 | null,
): NonNullable<CombatPreviewV7["bloodDebt"]> | null {
  return terms === null
    ? null
    : {
        attack: attacker.form === "LAND" ? terms.bonus : 0,
        coins: terms.coins,
      };
}

/**
 * The blood debt the death of `unit` opens: its printed price under its
 * kind's registration (never the Arms Industry discount), the Assemble
 * price of an assembled Gunner, and `BLOOD_DEBT_FREE_UNIT_COINS_V7` for a
 * unit without a price (the Brass Titan).
 */
export function bloodDebtPriceV7(
  roster: FactionRosterV7,
  unit: Pick<UnitStateV7, "id" | "ownerId" | "role" | "assembled">,
): number {
  return unit.assembled === true
    ? ASSEMBLE_COST_V7
    : (unitRoleRuleV7(roster, unit).cost ?? BLOOD_DEBT_FREE_UNIT_COINS_V7);
}

const compareDebts = (left: BloodDebtV7, right: BloodDebtV7): number =>
  left.playerId - right.playerId || left.unitId - right.unitId;

/** Every unit that exists: on the board, burrowed, or swallowed. */
function existingUnitsV7(
  state: Pick<GameStateV7, "units" | "burrowed" | "giants">,
): readonly UnitStateV7[] {
  const swallowed = state.giants.swallowed;
  return swallowed.length === 0
    ? allOwnedUnitsV7(state)
    : [...allOwnedUnitsV7(state), ...swallowed.map((entry) => entry.unit)];
}

/**
 * The entries of `debts` that still stand in `state`: the seat is still in
 * the match and keeps a Ledger, and the debtor exists and is hostile to it.
 * Every other debt has lapsed.
 */
function standingDebtsV7(
  state: LedgerBoardV7,
  debts: readonly BloodDebtV7[],
): readonly BloodDebtV7[] {
  if (debts.length === 0) return debts;
  const ownerOf = new Map(
    existingUnitsV7(state)
      .filter((unit) => unit.hp > 0)
      .map((unit) => [unit.id, unit.ownerId] as const),
  );
  return debts.filter((debt) => {
    const seat = state.players.find((player) => player.id === debt.playerId);
    const ownerId = ownerOf.get(debt.unitId);
    return (
      seat !== undefined &&
      seat.status === "ACTIVE" &&
      factionRulesV7(seat.faction).ledger &&
      ownerId !== undefined &&
      arePlayersHostileV7(state, debt.playerId, ownerId)
    );
  });
}

/** `state` with the Ledger `debts`; the key is absent when it is empty. */
function withDebtsV7(
  state: GameStateV7,
  debts: readonly BloodDebtV7[],
): GameStateV7 {
  if (debts.length > 0) return { ...state, bloodDebts: debts };
  if (state.bloodDebts === undefined) return state;
  const rest = { ...state };
  delete (rest as { bloodDebts?: unknown }).bloodDebts;
  return rest;
}

/**
 * Drops the lapsed debts. Every reducer output runs through this before
 * validation, like the other lists that name units.
 */
export function prunedLedgerV7(state: GameStateV7): GameStateV7 {
  const debts = state.bloodDebts;
  if (debts === undefined) return state;
  const standing = standingDebtsV7(state, debts);
  return standing.length === debts.length
    ? state
    : withDebtsV7(state, standing);
}

/**
 * The Ledger after one accepted command that turned `before` into `after`,
 * the deaths it credited being `credits`, in their order:
 *
 * - a debtor's death credited to the seat it owes pays that seat the whole
 *   debt (`BLOOD_DEBT_COLLECTED`) and closes the entry;
 * - the death of a Dwarf seat's unit credited to a hostile unit that is
 *   still on the board after the command enters its price against that
 *   unit (`BLOOD_DEBT_OPENED`). A dead exploder, a dead attacker, and a
 *   death without a killer (Plague, Crumbs) owe nothing;
 * - a debt whose debtor is gone, or came under the seat's control, lapses.
 *
 * Only `players[].coins` and `bloodDebts` change. Returns `after` itself
 * when nothing did. Throws `RangeError("INTEGER_OVERFLOW")` when the Coins
 * leave the safe integers.
 */
export function settleLedgerV7(
  before: GameStateV7,
  after: GameStateV7,
  credits: readonly ScoreCreditRecordV7[],
): { readonly state: GameStateV7; readonly events: readonly DomainEventV7[] } {
  // Without a credited death nothing opens or is collected, and a debt that
  // lapsed is gone already (`prunedLedgerV7`).
  if (credits.length === 0) return { state: after, events: [] };
  const keepers = new Set(
    before.players
      .filter((player) => factionRulesV7(player.faction).ledger)
      .map((player) => player.id),
  );
  if (keepers.size === 0) return { state: after, events: [] };
  const debts = new Map<string, BloodDebtV7>();
  const key = (playerId: PlayerId, unitId: UnitId): string =>
    `${playerId},${unitId}`;
  for (const debt of before.bloodDebts ?? [])
    debts.set(key(debt.playerId, debt.unitId), debt);
  const units = new Map(
    existingUnitsV7(before).map((unit) => [unit.id, unit] as const),
  );
  const survivors = new Map(
    after.units
      .filter((unit) => unit.hp > 0)
      .map((unit) => [unit.id, unit] as const),
  );
  const events: DomainEventV7[] = [];
  let players = after.players;
  const dead = new Set<UnitId>();
  for (const credit of credits) {
    // A unit dies once: only its first credit counts, as in the score.
    if (dead.has(credit.victimUnitId)) continue;
    dead.add(credit.victimUnitId);
    const collected = debts.get(key(credit.creditedId, credit.victimUnitId));
    if (collected !== undefined) {
      debts.delete(key(credit.creditedId, credit.victimUnitId));
      const { coins } = bloodDebtTermsV7(after, collected);
      players = players.map((player) => {
        if (player.id !== collected.playerId) return player;
        const total = player.coins + coins;
        if (!Number.isSafeInteger(total))
          throw new RangeError("INTEGER_OVERFLOW");
        return { ...player, coins: total };
      });
      events.push({
        kind: "BLOOD_DEBT_COLLECTED",
        playerId: collected.playerId,
        unitId: collected.unitId,
        coins,
      });
    }
    const seatId = credit.victimOwnerId;
    if (!keepers.has(seatId) || credit.killerUnitId === null) continue;
    const killer = survivors.get(credit.killerUnitId);
    const victim = units.get(credit.victimUnitId);
    if (
      killer === undefined ||
      victim === undefined ||
      after.players.find((player) => player.id === seatId)?.status !==
        "ACTIVE" ||
      !arePlayersHostileV7(after, seatId, killer.ownerId) ||
      !arePlayersHostileV7(after, seatId, credit.creditedId)
    )
      continue;
    const price = bloodDebtPriceV7(before, victim);
    const debt: BloodDebtV7 = {
      playerId: seatId,
      unitId: killer.id,
      coins: (debts.get(key(seatId, killer.id))?.coins ?? 0) + price,
    };
    debts.set(key(seatId, killer.id), debt);
    events.push({
      kind: "BLOOD_DEBT_OPENED",
      playerId: seatId,
      unitId: killer.id,
      victimUnitId: victim.id,
      coins: price,
      owed: bloodDebtTermsV7(after, debt).coins,
    });
  }
  const standing = [...standingDebtsV7(after, [...debts.values()])].sort(
    compareDebts,
  );
  if (
    events.length === 0 &&
    standing.length === (after.bloodDebts ?? []).length
  )
    return { state: after, events };
  return {
    state: withDebtsV7(
      players === after.players ? after : { ...after, players },
      standing,
    ),
    events,
  };
}

/**
 * Whether `debts` is a valid stored Ledger: a non-empty list sorted by
 * strictly ascending seat and debtor, each entry a positive price owed to an
 * active Ledger seat by an existing unit hostile to it.
 */
export function ledgerValidV7(
  state: LedgerBoardV7 & {
    readonly bloodDebts?: readonly BloodDebtV7[] | undefined;
  },
): boolean {
  const debts = state.bloodDebts;
  if (debts === undefined) return true;
  return (
    debts.length > 0 &&
    debts.every((debt, index) => {
      const previous = debts[index - 1];
      return previous === undefined || compareDebts(previous, debt) < 0;
    }) &&
    standingDebtsV7(state, debts).length === debts.length
  );
}
