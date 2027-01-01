import {
  BLAST_MOUNTAIN_COST_V7,
  BLAST_MOUNTAIN_DAMAGE_V7,
  BLAST_MOUNTAIN_POPULATION_V7,
  FIELD_DEFENSE_FORTIFICATION_LEVELS_V7,
  GATHER_PEARLS_V7,
  PILLAGE_COINS_V7,
  technologyCapabilitiesV7,
  type CityId,
  type CombatPreviewV7,
  type CoordV7,
  type PlayerViewV7,
} from "../engine/index";

/**
 * Tunings 1 to 3 (`pulp_wars-w49.3`, identities 7r46 and 7r47;
 * docs/product/RULESET_7_TUNING_1.md): the sentences for the rules those
 * tunings changed or made visible. The browser
 * (`src/render/dom/app-view-v7.ts`, the board renderer) and the text-mode
 * harness (`scripts/play-text-v7.ts`) print the same ones, so this module
 * imports the engine only.
 */

/** Explosives, `MELEE_FIELD_DEMOLITION`. */
export const BREACH_UNLOCK_TEXT_V7 =
  "Breach: melee attacks ignore Walls and Field Defense, and destroy Field Defense";

/**
 * Explosives, the `BLAST_MOUNTAIN` command. Tuning 3: the blast damages
 * every unit on the Mountain and around it, and may be set off next to an
 * own unit outside the player's territory.
 */
export const BLAST_MOUNTAIN_UNLOCK_TEXT_V7 = `Blast Mountain (${BLAST_MOUNTAIN_COST_V7} Coins): a Mountain in your territory or next to one of your units becomes Grass, and every unit on it or next to it takes ${BLAST_MOUNTAIN_DAMAGE_V7} damage, yours too except the one that sets it; in your territory its city gains +${BLAST_MOUNTAIN_POPULATION_V7} population`;

/**
 * Navigation, the `GATHER_PEARLS` command (`pulp_wars-5ti.14`): free, and it
 * pays its Coins at once.
 */
export const GATHER_PEARLS_UNLOCK_TEXT_V7 = `Gather Pearls (${GATHER_PEARLS_V7.cost === 0 ? "free" : `${GATHER_PEARLS_V7.cost} Coins`}): +${GATHER_PEARLS_V7.coinsReceived} Coins, once per Pearls tile`;

/** Tuning 3: the short reminder on a Blast Mountain button and preview. */
export const BLAST_MOUNTAIN_DAMAGE_NOTE_V7 = `${BLAST_MOUNTAIN_DAMAGE_V7} damage on and around the tile, to your units too except the one that sets it`;
/**
 * Tuning 5 (`pulp_wars-w49.4`): the unit that sets the charge (the
 * player's weakest land unit next to the Mountain) is not hit.
 */
export const BLAST_MOUNTAIN_SETTER_NOTE_V7 = "sets the charge and is not hit";

/** Tuning 4: the warning on a Blast Mountain of an Ore Mountain. */
export const BLAST_ORE_WARNING_V7 =
  "Ore here: blasting it gives up a Mine (+2 population)";

/**
 * Forestry, after its Clear Forest line (building placement,
 * `pulp_wars-h0xx`, 7r106): a building may stand on a Forest, which it
 * clears first.
 */
export const FOREST_BUILDING_UNLOCK_TEXT_V7 =
  "Build on Forest: a building clears it first (+1 Coin)";

/** Forestry, `FOREST_COVER` (tuning 3). */
export const FOREST_COVER_UNLOCK_TEXT_V7 =
  "Forest cover: your units in Forest defend at ×1.5";

/** Fieldcraft, `FOREST_MARCH` (tuning 4). */
export const FOREST_MARCH_UNLOCK_TEXT_V7 =
  "Forest march: none of your units stops on entering Forest";

/**
 * Tuning 4: the Barracks and Scouts reward lines. Tuning 5
 * (`pulp_wars-w49.4`): a Barracks no longer drills.
 */
export const BARRACKS_REWARD_TEXT_V7 = "+1 unit in this city";
export const SCOUTS_REWARD_TEXT_V7 = "Reveal the area and a free Raider";
/** The Goblin pass (7r50): the same reward with the faction's own unit. */
export function scoutsRewardTextV7(raiderLabel: string): string {
  return `Reveal the area and a free ${raiderLabel}`;
}

/** Raiding, the `PILLAGE` command (tuning 4). */
export function pillageUnlockTextV7(escaperLabel: string | null): string {
  return `Pillage: destroy an enemy building under your unit for +${PILLAGE_COINS_V7} Coins${escaperLabel === null ? "" : `; a ${escaperLabel} may still move away afterwards`}`;
}

/** Tuning 4: the Human Raider's own rule (role help and unit lines). */
export const RAIDER_SLIPS_TEXT_V7 =
  "Slips past: enemy zones of control do not stop it";

/**
 * Tuning 5 (`pulp_wars-w49.4`): the Human Guard's rule, with its Defense in
 * half-points against an attack from two or more tiles.
 */
export function openToRangedTextV7(rangedDefense2: number): string {
  return `Open to ranged: Defense ${rangedDefense2 / 2} against attacks from 2 or more tiles`;
}
/**
 * The Undead pass (`pulp_wars-w49.13`, 7r51): Bones, the Skeleton's rule:
 * a Defense against attacks from two or more tiles above its own.
 */
export function bonesTextV7(rangedDefense2: number): string {
  return `Bones: Defense ${rangedDefense2 / 2} against attacks from 2 or more tiles`;
}
/**
 * A role's Defense against attacks from two or more tiles, as its rule
 * reads: Open to ranged when it is below the role's Defense (the Human
 * Guard), Bones when it is above (the Undead Skeleton).
 */
export function rangedDefenseTextV7(
  rangedDefense2: number,
  defense2: number,
): string {
  return rangedDefense2 > defense2
    ? bonesTextV7(rangedDefense2)
    : openToRangedTextV7(rangedDefense2);
}
/** The Undead pass: the short word of the same rule on a combat line. */
export function rangedDefenseWordV7(
  rangedDefense2: number,
  defense2: number,
): string {
  return rangedDefense2 > defense2 ? "bones" : "open to ranged";
}
/**
 * The Undead pass, correction (`pulp_wars-w49.13`): Carrion, the Ghoul's
 * rule, with its bonus in half-points.
 */
export function carrionTextV7(carrionBonus2: number): string {
  return `Carrion: +${carrionBonus2 / 2} Attack against a Bitten or Plagued unit`;
}
/** The Undead pass, correction: a Lich plagues only with Pestilence. */
export const PLAGUE_NEEDS_TEXT_V7 = "Plague needs Pestilence";
/**
 * The Undead pass, correction: why a unit with a low Attack strikes back
 * hard (a Guard deals a Skeleton 3 attacking and 8 striking back), with the
 * Defense in half-points. For the unit line of a role whose Defense is
 * above its Attack.
 */
export function strikesBackTextV7(defense2: number): string {
  return `strikes back with its Defense ${defense2 / 2}, not its Attack`;
}
/** Tuning 5: when a Charge applies, on the unit line of a charging unit. */
export const CHARGE_CONDITION_TEXT_V7 =
  "Charge: +1 Attack after a move of 2 tiles (needs Raiding)";

/** Tuning 4: the unit-line reminders of two role rules. */
export const NO_MOVE_AND_ATTACK_TEXT_V7 =
  "cannot move and attack in the same turn";
export const OVERRUN_BUDGET_TEXT_V7 =
  "Overrun: after a kill it advances onto the victim's tile and may attack again from there, with no limit; a hit that does not kill ends it, and so does a kill it cannot advance after (a tile it cannot enter, a victim that rises in place)";

/** What a Land Grant does (`pulp_wars-9nyy`, 7r148): the button's tooltip. */
export const LAND_GRANT_TOOLTIP_V7 =
  "Claims every free tile of the 5×5 around the city and explores the whole square";

/**
 * Tuning 4: a Land Grant the city could take but the player cannot pay
 * for yet (the offer and its price stay visible). `upTo`: part of the
 * square is unexplored, so the grant may claim and charge less.
 */
export function landGrantUnaffordableTextV7(
  cost: number,
  tiles: number,
  upTo = false,
): string {
  const most = upTo ? "up to " : "";
  return `Land grant: ${most}${cost} Coins for ${most}${tiles} ${tiles === 1 ? "tile" : "tiles"}. Not enough Coins`;
}
/** The same on a phone, in one short line (bead `pulp_wars-ckkt.9`). */
export function landGrantUnaffordableShortTextV7(
  cost: number,
  upTo = false,
): string {
  return `Land grant: needs ${upTo ? "up to " : ""}${cost} Coins`;
}

/** Commerce, the `HIRE` command (tuning 3). */
export const HIRE_UNLOCK_TEXT_V7 =
  "Hire: each Market hires one extra unit a turn on its tile, at 1.5× the price; its city may hold 1 unit above its limit";
/**
 * The Dinosaur pass (`pulp_wars-w49.15`, 7r53): the Hire line of a faction;
 * `note` is what its Markets do differently (a Dinosaur Market hires a
 * dinosaur hatched), or null.
 */
export function hireUnlockTextV7(note: string | null): string {
  return note === null
    ? HIRE_UNLOCK_TEXT_V7
    : `${HIRE_UNLOCK_TEXT_V7}; ${note}`;
}

/** Fortification, the `BUILD_FIELD_DEFENSE` command. */
export const FIELD_DEFENSE_UNLOCK_TEXT_V7 = `Build Field Defense: +${FIELD_DEFENSE_FORTIFICATION_LEVELS_V7} Defense for the unit on it; the builder keeps its move and attack`;

/**
 * Commerce, `LAND_TRADE_INCOME`. Tuning 3: every city that a Road links to
 * another city of the player earns it, the first capital included (the
 * capital rule of tuning 2 is gone).
 */
export function landTradeUnlockTextV7(coins: number): string {
  return `Each city linked by Road or Port to another of your cities: +${coins} ${coins === 1 ? "Coin" : "Coins"} each turn`;
}

/**
 * Tuning 2 (7r47): the note of an attack preview that kills, for every
 * faction: whether the surviving attacker takes the killed unit's tile (a
 * ranged unit never does).
 */
export const ADVANCES_PREVIEW_V7 = "Advances";
export const STAYS_PREVIEW_V7 = "Stays";
export function advanceCombatNotesV7(
  preview: Pick<CombatPreviewV7, "advances" | "defenderDies" | "attackerDies">,
): readonly string[] {
  if (!preview.defenderDies || preview.attackerDies) return [];
  return [preview.advances ? ADVANCES_PREVIEW_V7 : STAYS_PREVIEW_V7];
}

/** Tuning 2: why a city with a unit on its center shows no training. */
export const TRAINING_BLOCKED_CENTER_V7 =
  "Training blocked: a unit is on the city center";
/** The same on a phone, in one short line (bead `pulp_wars-ckkt.9`). */
export const TRAINING_BLOCKED_CENTER_SHORT_V7 = "No training: unit on center";

/**
 * How Commerce's land trade stands for one of the viewer's cities, as the
 * engine pays it (`landTradeCityIdsV7`; tuning 3): a city earns while a Road
 * links it to at least one other city of the viewer. `null` without the
 * land trade capability (no Commerce; Goblins).
 */
export type LandTradeStatusV7 =
  | { readonly kind: "PAYS"; readonly coins: number }
  | { readonly kind: "NOT_LINKED" };

/**
 * Bead pulp_wars-5ti.12: Sailing's line. Active Ports of two cities join
 * the same network as Roads (population link, and trade with Commerce).
 * Bead pulp_wars-5ti.29: the link population is said here, where it comes
 * from without Roads, and no longer on the Roads card.
 */
export const SEA_LINK_UNLOCK_TEXT_V7 =
  "Ports link cities like Roads: +1 population for each city joined to your capital, and +1 to the capital for each";
/** Navigation: a sea link may cross Deep Water. */
export const SEA_LINK_DEEP_WATER_NOTE_V7 = "Port links can cross deep water";
/**
 * Fishing Hole links (`pulp_wars-vg5l`, 7r127): Rime's line. The Ice Folk
 * build no dock; their Fishing Holes (and a Port they capture) link cities.
 * Sea routes over ice only (`pulp_wars-dy2b`, 7r138): only along an
 * unbroken line of their own ice (one number).
 */
export const ICE_SEA_LINK_UNLOCK_TEXT_V7 =
  "Fishing Holes joined by an unbroken line of your ice link cities: +1 population for each city joined to your capital";
/**
 * Pack Ice: the ice of a Fishing Hole link may lie on Deep Water (7r138:
 * Pack Ice makes that ice; using it needs nothing).
 */
export const ICE_SEA_LINK_DEEP_WATER_NOTE_V7 =
  "Hole links can run over deep-water ice";
/**
 * Bead pulp_wars-5ti.29: the Roads card's line for the network effect
 * (`LAND_ROAD_POPULATION`). Roads do not grant the link population; Road
 * tiles are one way to join cities into the network, as Ports are.
 */
export const ROAD_LINK_UNLOCK_TEXT_V7 =
  "Built Roads join cities into your network, as Ports do";
/**
 * An own active dock that nothing joins to its city's center (bead
 * pulp_wars-5ti.29: the warning names both fixes).
 */
export const PORT_NOT_JOINED_TEXT_V7 =
  "Not joined: needs a Road to the city, or a Port beside the city";
/** The same, when only water lies between the dock and its city. */
export const PORT_NOT_JOINED_WATER_TEXT_V7 =
  "Not joined: build a Port beside the city";

/**
 * Bead pulp_wars-5ti.29: the warning of an own active dock that nothing
 * joins to its city's center. Only water lies between them when the dock is
 * two tiles from the center and every tile beside both is water: no single
 * Road tile can join them, and a Port beside the city is the fix.
 */
export function portNotJoinedTextV7(
  view: PlayerViewV7,
  port: { readonly at: CoordV7; readonly cityId: CityId },
): string {
  const center = view.cities.find((city) => city.id === port.cityId)?.at;
  if (center === undefined) return PORT_NOT_JOINED_TEXT_V7;
  const distance = (left: CoordV7, right: CoordV7): number =>
    Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));
  if (distance(port.at, center) !== 2) return PORT_NOT_JOINED_TEXT_V7;
  const between = view.board.tiles.filter(
    (tile) =>
      distance(tile.at, port.at) === 1 && distance(tile.at, center) === 1,
  );
  return between.length > 0 &&
    between.every(
      (tile) =>
        tile.explored &&
        (tile.terrain === "SHALLOW_WATER" || tile.terrain === "DEEP_WATER"),
    )
    ? PORT_NOT_JOINED_WATER_TEXT_V7
    : PORT_NOT_JOINED_TEXT_V7;
}

/**
 * Bead pulp_wars-5ti.29: the link population (section 9.3) of one of the
 * viewer's cities, read from the view's capital-rooted network
 * (`naval.networkCityIds`): +1 for a city joined to the original capital,
 * and +1 to the capital for each; 0 while the capital is lost.
 */
export function cityLinkPopulationV7(
  view: PlayerViewV7,
  cityId: CityId,
): number {
  const capitalId =
    view.players.find((player) => player.id === view.viewer.id)
      ?.originalCapitalCityId ?? null;
  const network = view.naval.networkCityIds;
  if (capitalId === null || !network.includes(capitalId)) return 0;
  if (cityId === capitalId) return network.length - 1;
  return network.includes(cityId) ? 1 : 0;
}

/** The city panel's title for its link line. */
export function cityLinkTitleV7(
  view: PlayerViewV7,
  cityId: CityId,
): string | null {
  const amount = cityLinkPopulationV7(view, cityId);
  if (amount === 0) return null;
  const capitalId = view.players.find(
    (player) => player.id === view.viewer.id,
  )?.originalCapitalCityId;
  return cityId === capitalId
    ? `${amount} ${amount === 1 ? "city" : "cities"} joined to your capital by Road or Port: +${amount} population`
    : "Joined to your capital by Road or Port: +1 population";
}

export function landTradeStatusV7(
  view: PlayerViewV7,
  cityId: CityId,
): LandTradeStatusV7 | null {
  const coins = technologyCapabilitiesV7(
    view.viewer.researchedTechs,
    view.viewer.faction,
  ).landTradeIncomeCoins;
  const city = view.cities.find((candidate) => candidate.id === cityId);
  if (coins === 0 || city?.ownerId !== view.viewer.id) return null;
  return view.naval.landTradeCityIds.includes(cityId)
    ? { kind: "PAYS", coins }
    : { kind: "NOT_LINKED" };
}

/** The short line of a land trade status (city panel and text harness). */
export function landTradeStatusTextV7(status: LandTradeStatusV7): string {
  return status.kind === "PAYS"
    ? `Trade +${status.coins}: linked to another of your cities`
    : "No trade: no Road or Port link to another of your cities";
}
