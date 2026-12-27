import type { PlayerId } from "../model/ids";
import { factionRulesV7 } from "../rules/ruleset-v7";
import type { FactionIdV7 } from "./types";

/**
 * Hidden markers (`pulp_wars-nvoz`, `pulp-wars-poc-7r156`;
 * docs/product/RULESET_7_CURRENT.md section 22.17): what a faction leaves on
 * the board for itself, only its own seats know of. A seat's own faction
 * decides, never the kind of a unit it controls: an ally, and a Martian that
 * controls a Necromancer, know nothing. The view (`viewForV7`) and the event
 * projection (`projectEventsV7`) read this one table, so the board, the
 * dock, previews, notices, sounds, and the AI all follow.
 */
export interface MarkerKnowledgeV7 {
  /** Graves, and which of them a Wight climbs out of: the Undead. */
  readonly graves: boolean;
  /** Crumbs: the Candy People. */
  readonly crumbs: boolean;
  /** Blood debts: a faction that keeps a Ledger (the Dwarves). */
  readonly bloodDebts: boolean;
}

/** The markers a seat of `faction` knows of. */
export function factionMarkerKnowledgeV7(
  faction: FactionIdV7,
): MarkerKnowledgeV7 {
  return {
    graves: faction === "UNDEAD",
    crumbs: faction === "CANDY",
    bloodDebts: factionRulesV7(faction).ledger,
  };
}

/** The markers the seat `playerId` knows of (a view's `players` will do). */
export function seatMarkerKnowledgeV7(
  roster: {
    readonly players: readonly {
      readonly id: PlayerId;
      readonly faction: FactionIdV7;
    }[];
  },
  playerId: PlayerId,
): MarkerKnowledgeV7 {
  const seat = roster.players.find((player) => player.id === playerId);
  return seat === undefined
    ? { graves: false, crumbs: false, bloodDebts: false }
    : factionMarkerKnowledgeV7(seat.faction);
}
