import type { GameStateV7 } from "../../src/engine/index";

/**
 * Units as states had them until `7r157`, for the hashes that were pinned
 * before `pulp_wars-moh3` took the once-a-turn healing flag away.
 */
export function unitsWithTendedFlagV7(units: GameStateV7["units"]) {
  return units.map((unit) => ({
    ...unit,
    activation: { ...unit.activation, tendedThisTurn: false },
  }));
}
