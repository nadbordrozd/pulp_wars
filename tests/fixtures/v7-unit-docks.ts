import {
  FACTION_IDS_V7,
  PROMOTION_KILLS_V7,
  SUMMONED_ROLE_IDS_V7,
  TECHNOLOGY_IDS_V7,
  UNIT_ROLE_IDS_V7,
  isNavalRoleV7,
  unitGrowsV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type SummonedRoleIdV7,
  type UnitRoleIdV7,
} from "../../src/engine/index";
import { checkedV7 } from "./v7-builders";
import { withFavourV7, withHorrorV7 } from "./v7-cult";
import { sameV7, type GoblinPieceV7 } from "./v7-goblin-arena";
import { fieldV7 } from "./v7-revision20";

/**
 * Every unit of the nine factions as the phone review of the unit docks
 * selects it (bead `pulp_wars-36cf`, `scripts/browser-unit-dock-review-v7.ts`):
 * one small board per unit, on the player's turn, with an enemy and a wounded
 * friend beside it, so its abilities have targets, and three kills, so a
 * unit that can be Promoted offers it. Every technology is known. No test
 * runner is imported, so the dev server can serve the module.
 */
export const UNIT_DOCK_AT_V7: Readonly<Record<string, CoordV7>> = {
  /** Open Grass. */
  FIELD: { x: 6, y: 6 },
  /** A village the unit may capture: the fullest row of actions. */
  VILLAGE: { x: 5, y: 5 },
  /** Water: a ship, or a land unit on its transport. */
  WATER: { x: 6, y: 6 },
};

type Place = "FIELD" | "VILLAGE" | "WATER";

export interface UnitDockCaseV7 {
  readonly name: string;
  readonly faction: FactionIdV7;
  readonly role: UnitRoleIdV7 | SummonedRoleIdV7;
  readonly place: Place;
}

const summoned = (role: string): role is SummonedRoleIdV7 =>
  (SUMMONED_ROLE_IDS_V7 as readonly string[]).includes(role);

/** Where a unit can be: ships at sea; Ice Folk and Cult flyers walk on. */
function places(faction: FactionIdV7, role: UnitRoleIdV7): readonly Place[] {
  if (isNavalRoleV7(role)) return ["WATER"];
  if (faction === "ICE_FOLK") return ["FIELD", "VILLAGE"];
  if (faction === "CULT" && (role === "KNIGHT" || role === "SWORDSMAN"))
    return ["FIELD", "WATER"];
  return ["FIELD", "VILLAGE", "WATER"];
}

export const UNIT_DOCK_CASES_V7: readonly UnitDockCaseV7[] =
  FACTION_IDS_V7.flatMap((faction) => [
    ...UNIT_ROLE_IDS_V7.flatMap((role) =>
      places(faction, role).map((place) => ({ faction, role, place })),
    ),
    // (A Tentacle is wild: it has no owner to give it orders.)
    ...(faction === "CULT"
      ? SUMMONED_ROLE_IDS_V7.filter((role) => role !== "TENTACLE").map(
          (role) => ({ faction, role, place: "FIELD" as const }),
        )
      : []),
  ]).map((entry) => ({
    ...entry,
    name: `${entry.faction}-${entry.role}-${entry.place}`,
  }));

export function unitDockStateV7({
  faction,
  role,
  place,
}: UnitDockCaseV7): GameStateV7 {
  const at = UNIT_DOCK_AT_V7[place] as CoordV7;
  const beside = (dx: number, dy: number): CoordV7 => ({
    x: at.x + dx,
    y: at.y + dy,
  });
  const naval = !summoned(role) && isNavalRoleV7(role);
  const water =
    place !== "WATER"
      ? []
      : naval
        ? [at, beside(1, 0), beside(0, 1), beside(1, 1), beside(-1, 0)]
        : [at, beside(1, 0)];
  const others: readonly GoblinPieceV7[] = [
    { seat: 0, role: "FIGHTER", at: beside(0, -1), hp: 3 },
    { seat: 0, role: "GUARD", at: beside(-1, -1), hp: 5 },
    { seat: 1, role: "FIGHTER", at: beside(1, -1) },
    { seat: 1, role: "KNIGHT", at: beside(2, 0), hp: 2 },
  ];
  const self: readonly GoblinPieceV7[] = summoned(role)
    ? []
    : [
        {
          seat: 0,
          role,
          at,
          form: naval ? "NAVAL" : place === "WATER" ? "EMBARKED" : "LAND",
          captureEligible: place === "VILLAGE",
        },
      ];
  const pieces = [...self, ...others];
  let state = fieldV7(pieces, {
    factions: [faction, faction === "ORIGINAL" ? "GOBLIN" : "ORIGINAL"],
    water,
    techs: { 0: TECHNOLOGY_IDS_V7 },
  });
  if (summoned(role)) state = withHorrorV7(state, 0, at, { role });
  if (faction === "CULT") state = withFavourV7(state, 0, 10);
  return checkedV7({
    ...state,
    units: state.units.map((unit) =>
      sameV7(unit.at, at) && !summoned(role) && !unitGrowsV7(state, unit)
        ? { ...unit, kills: PROMOTION_KILLS_V7 }
        : unit,
    ),
  });
}

/** The case the review names on the page (`globalThis.__UNIT_DOCK__`). */
export function unitDockFixtureV7(): GameStateV7 {
  const name = (globalThis as { __UNIT_DOCK__?: string }).__UNIT_DOCK__;
  const found = UNIT_DOCK_CASES_V7.find((entry) => entry.name === name);
  if (found === undefined) throw new Error(`No unit dock ${String(name)}`);
  return unitDockStateV7(found);
}
