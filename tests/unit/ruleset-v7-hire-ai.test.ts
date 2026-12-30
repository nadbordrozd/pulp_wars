import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  chooseNormalTurnCommandV7,
  inspectNormalArmyV7,
} from "../../src/ai/v7";
import { setArmyAggressionV7 } from "../../src/ai/v7-army";
import { SCALE_MODE_UNITS_V7 } from "../../src/ai/v7-scale";
import {
  TECHNOLOGY_IDS_V7,
  cityId,
  effectiveRoleRuleV7,
  hireCostV7,
  queryPlayerCommandsV7,
  unitId,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type TechnologyIdV7,
  type UnitRoleIdV7,
  type UnitStateV7,
} from "../../src/engine/index";
import {
  assignedUnitCountV7,
  cityUnitCapacityV7,
} from "../../src/engine/v7/economy";
import { checkedV7 } from "../fixtures/v7-builders";
import {
  READY_V7,
  applyOkV7,
  seatIdV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import {
  at,
  fieldV7,
  patchTileV7,
  withoutTechsV7,
} from "../fixtures/v7-revision20";

/**
 * `pulp_wars-kali.32`: a seat with Coins to spare hires at its Markets
 * (docs/architecture/NORMAL_AI.md, "Hire with the Coins that are over").
 *
 * Two-seat field (tests/fixtures/v7-revision20.ts), 11 by 11, every tile
 * explored, no villages: the seat under test has its capital at (8, 8) with
 * a Market at (7, 9), and a level-1 city at (8, 3) with one at (9, 4). Its
 * enemy's capital is at (2, 8). Every test plays one turn or reads one
 * decision; no match is played.
 */

const HOME = at(7, 9);
const NORTH = at(9, 4);
type Hire = Extract<CommandV7, { kind: "HIRE" }>;

const same = (left: CoordV7, right: CoordV7): boolean =>
  left.x === right.x && left.y === right.y;

interface SceneOptions {
  readonly faction?: FactionIdV7;
  readonly techs?: readonly TechnologyIdV7[];
}

function scene(
  coins: number,
  pieces: readonly GoblinPieceV7[],
  options: SceneOptions = {},
): GameStateV7 {
  let state = fieldV7(pieces, {
    factions: [options.faction ?? "ORIGINAL", "UNDEAD"],
    techs: { 0: options.techs ?? TECHNOLOGY_IDS_V7 },
    coins,
  });
  for (const tile of state.board.tiles)
    if (tile.site === "VILLAGE")
      state = patchTileV7(state, tile.at, { site: null });
  const own = seatIdV7(state, 0);
  const id = cityId(state.nextEntityId);
  state = checkedV7({
    ...state,
    round: 32,
    nextEntityId: state.nextEntityId + 1,
    cities: [
      ...state.cities,
      {
        id,
        ownerId: own,
        at: at(8, 3),
        level: 1,
        permanentPopulation: 0,
        economicPopulation: 0,
        population: 0,
        isCapital: false,
        expanded: false,
        landGrantUsed: false,
        cityActionAvailable: true,
        rewards: [],
      },
    ].map((city) =>
      city.ownerId === own ? { ...city, cityActionAvailable: false } : city,
    ),
    board: {
      ...state.board,
      tiles: state.board.tiles.map((tile) =>
        Math.abs(tile.at.x - 8) <= 1 && Math.abs(tile.at.y - 3) <= 1
          ? {
              ...tile,
              site: tile.at.x === 8 && tile.at.y === 3 ? "CITY" : null,
              territoryCityId: id,
            }
          : tile,
      ),
    },
  });
  for (const market of [HOME, NORTH])
    state = patchTileV7(state, market, { improvement: "MARKET" });
  return state;
}

/** Seat 0's next command with the Normal policy. */
function next(state: GameStateV7, accepted = 0): CommandV7 {
  const view = viewForV7(state, seatIdV7(state, 0));
  const command = chooseNormalTurnCommandV7(
    view,
    accepted,
    128,
    chooseNormalCommandV7(view),
  );
  if (command === null) throw new Error("no command");
  return command;
}

const apply = (state: GameStateV7, command: CommandV7): GameStateV7 =>
  applyOkV7(state, seatIdV7(state, 0), command).state;

const withCoins = (state: GameStateV7, coins: number): GameStateV7 =>
  checkedV7({
    ...state,
    players: state.players.map((player) =>
      player.seat === 0 ? { ...player, coins } : player,
    ),
  });

/**
 * The seat's turn played with Coins for everything, up to its first Hire or
 * its end: the land is built up, the units have moved, the cities have
 * trained. What is left is the Hire or End Turn.
 */
function settled(
  pieces: readonly GoblinPieceV7[] = PEACE_AT_HOME,
  options: SceneOptions = {},
): GameStateV7 {
  let state = scene(1000, pieces, options);
  for (let accepted = 0; accepted < 100; accepted += 1) {
    const command = next(state);
    if (command.kind === "HIRE" || command.kind === "END_TURN") return state;
    state = apply(state, command);
  }
  throw new Error("the turn did not settle");
}

/** What the seat hires with these Coins from here to the end of its turn. */
function hires(start: GameStateV7, coins: number): readonly Hire[] {
  const hired: Hire[] = [];
  let state = withCoins(start, coins);
  for (;;) {
    const command = next(state);
    if (command.kind !== "HIRE") {
      expect(command.kind).toBe("END_TURN");
      return hired;
    }
    hired.push(command);
    state = apply(state, command);
  }
}

/** `state` with more units, spent, homed to the city given or homeless. */
function withUnits(
  state: GameStateV7,
  pieces: readonly (GoblinPieceV7 & { readonly home?: CoordV7 })[],
): GameStateV7 {
  return checkedV7({
    ...state,
    nextEntityId: state.nextEntityId + pieces.length,
    units: [
      ...state.units.filter(
        (unit) => !pieces.some((piece) => same(piece.at, unit.at)),
      ),
      ...pieces.map((piece, index): UnitStateV7 => {
        const owner = seatIdV7(state, piece.seat);
        const faction = state.players.find(
          (player) => player.id === owner,
        )?.faction;
        if (faction === undefined) throw new Error("no faction");
        const { maxHp } = effectiveRoleRuleV7(piece.role, faction);
        return {
          id: unitId(state.nextEntityId + index),
          ownerId: owner,
          homeCityId:
            state.cities.find(
              (city) => piece.home !== undefined && same(city.at, piece.home),
            )?.id ?? null,
          role: piece.role,
          form: "LAND",
          at: piece.at,
          hp: maxHp,
          maxHp,
          kills: 0,
          veteran: false,
          captureEligible: false,
          activation:
            piece.seat === 0
              ? { ...READY_V7, moved: true, attacked: true, attacksUsed: 1 }
              : READY_V7,
        };
      }),
    ],
  });
}

/** Every unit slot of the seat's cities filled with a spent Fighter. */
function full(state: GameStateV7): GameStateV7 {
  const spots = Array.from({ length: 11 }, (_, y) => at(10, y));
  return withUnits(
    state,
    state.cities
      .filter((city) => city.ownerId === seatIdV7(state, 0))
      .flatMap((city) =>
        Array.from(
          {
            length:
              cityUnitCapacityV7(state, city) -
              assignedUnitCountV7(state, city.id),
          },
          () => ({
            seat: 0,
            role: "FIGHTER" as const,
            at: spots.pop() ?? at(10, 0),
            home: city.at,
          }),
        ),
      ),
  );
}

/** The fewest Coins with which the seat hires. */
function threshold(state: GameStateV7): number {
  for (let coins = 1; coins < 120; coins += 1)
    if (next(withCoins(state, coins)).kind === "HIRE") return coins;
  return Number.POSITIVE_INFINITY;
}

/** An own garrison in both cities and an enemy far from them. */
const PEACE_AT_HOME: readonly GoblinPieceV7[] = [
  { seat: 0, role: "GUARD", at: at(8, 8) },
  { seat: 0, role: "GUARD", at: at(8, 3) },
  { seat: 1, role: "FIGHTER", at: at(2, 8) },
];

const offers = (state: GameStateV7): readonly Hire[] =>
  queryPlayerCommandsV7(viewForV7(state, seatIdV7(state, 0))).filter(
    (command): command is Hire => command.kind === "HIRE",
  );
const placesOf = (hired: readonly Hire[]): readonly string[] =>
  hired.map((hire) => `${hire.role} ${hire.at.x},${hire.at.y}`);
const KNIGHT_COINS = hireCostV7(
  effectiveRoleRuleV7("KNIGHT", "ORIGINAL").cost ?? 0,
);

describe("pulp_wars-kali.32: a seat with Coins to spare hires", () => {
  it("a dear unit at each Market, last of all, and then ends its turn", () => {
    // The Knight is the dearest; with one in the army the Catapult is worth
    // more. `hires` checks that nothing but End Turn follows.
    expect(placesOf(hires(settled(), 200))).toEqual([
      "KNIGHT 7,9",
      "CATAPULT 9,4",
    ]);
  });

  it("waits for the unit worth the slot instead of taking a cheap one", () => {
    const state = full(settled());
    expect(offers(withCoins(state, KNIGHT_COINS - 1))).not.toEqual([]);
    expect(threshold(state)).toBe(KNIGHT_COINS);
  });

  it("keeps the Coins its cities train with at the next turn", () => {
    // Cities with free slots want the dearest unit each, less the income.
    expect(threshold(settled())).toBeGreaterThan(KNIGHT_COINS);
  });

  it("buys the next technology of its army before it hires", () => {
    const state = full(settled());
    const less = checkedV7({
      ...state,
      players: state.players.map((player) =>
        player.seat === 0
          ? {
              ...player,
              researchedTechs: withoutTechsV7("ORIGINAL", "SAWMILLING"),
            }
          : player,
      ),
    });
    // The technology is bought first, and no Hire takes the Coins it still
    // lacks.
    const { research } = inspectNormalArmyV7(
      viewForV7(less, seatIdV7(less, 0)),
    );
    if (research === null) throw new Error("no technology wanted");
    expect(next(withCoins(less, research.cost)).kind).toBe("RESEARCH");
    for (let coins = 1; coins < 60; coins += 1)
      expect(next(withCoins(less, coins)).kind).not.toBe("HIRE");
  });

  it("takes the unit the army is short of", () => {
    const riders = [6, 7, 8, 9, 10].map((y) => ({
      seat: 0,
      role: "KNIGHT" as const,
      at: at(10, y),
    }));
    const [first] = hires(withUnits(settled(), riders), 40);
    expect(first?.role).toBe("CATAPULT");
  });

  it("never where the visible enemies would kill the unit at once", () => {
    const raid = [at(6, 10), at(7, 10), at(8, 10), at(6, 9)].map((where) => ({
      seat: 1,
      role: "KNIGHT" as const,
      at: where,
    }));
    const state = withUnits(settled(), raid);
    expect(offers(withCoins(state, 200)).map((hire) => hire.at)).toContainEqual(
      HOME,
    );
    expect(hires(state, 200).map((hire) => hire.at)).not.toContainEqual(HOME);
  });

  it("at the Market of a threatened city first", () => {
    const state = withUnits(settled(), [
      { seat: 1, role: "FIGHTER", at: at(6, 2) },
    ]);
    expect(hires(settled(), 25).map((hire) => hire.at)).toEqual([HOME]);
    expect(hires(state, 25).map((hire) => hire.at)).toEqual([NORTH]);
  });

  it("not on Easy, in a mission, or before it has met an enemy", () => {
    const state = settled();
    const previous = setArmyAggressionV7("CURRENT");
    try {
      // The army rules of Easy and of missions.
      expect(next(withCoins(state, 200)).kind).not.toBe("HIRE");
    } finally {
      setArmyAggressionV7(previous);
    }
    const alone = checkedV7({
      ...state,
      players: state.players.map((player) =>
        player.seat === 0
          ? {
              ...player,
              explored: player.explored.filter((tile) => tile.x > 4),
            }
          : player,
      ),
    });
    const { candidates } = chooseNormalCommandV7(
      viewForV7(withCoins(alone, 200), seatIdV7(alone, 0)),
    );
    expect(candidates.map((item) => item.command.kind)).not.toContain("HIRE");
  });

  it("in a large army only after the last unit has had its choice", () => {
    // The scale mode offers a few units at a time (`SCALE_MODE_UNITS_V7`); a
    // Hire does not come before the units of a later window.
    const crowd: GoblinPieceV7[] = [...PEACE_AT_HOME];
    for (let y = 0; y < 11; y += 1)
      for (let x = 4; x < 8; x += 1)
        if (!crowd.some((piece) => same(piece.at, at(x, y))))
          crowd.push({ seat: 0, role: "FIGHTER", at: at(x, y) });
    expect(crowd.length).toBeGreaterThan(SCALE_MODE_UNITS_V7);
    const start = scene(1000, crowd);
    let state = checkedV7({
      ...start,
      units: start.units.map((unit) => ({ ...unit, homeCityId: null })),
    });
    const kinds: string[] = [];
    do {
      const command = next(state, kinds.length);
      kinds.push(command.kind);
      if (command.kind !== "END_TURN") state = apply(state, command);
    } while (kinds.at(-1) !== "END_TURN");
    const first = kinds.indexOf("HIRE");
    expect(first).toBeGreaterThan(0);
    expect(new Set(kinds.slice(first))).toEqual(new Set(["HIRE", "END_TURN"]));
  });
});

describe("pulp_wars-kali.32: every faction hires what it can use", () => {
  it.each([
    ["ORIGINAL"],
    ["UNDEAD"],
    ["GOBLIN"],
    ["MARTIAN"],
    ["DINOSAUR"],
    ["ICE_FOLK"],
    ["DWARF"],
    ["CANDY"],
    ["CULT"],
  ] as const)("%s: once a Market, never the cheapest unit", (faction) => {
    const hired = hires(settled(PEACE_AT_HOME, { faction }), 200);
    const cost = (role: UnitRoleIdV7): number =>
      effectiveRoleRuleV7(role, faction).cost ?? 0;
    expect(hired.length).toBeGreaterThan(0);
    expect(new Set(hired.map((hire) => `${hire.at.x},${hire.at.y}`)).size).toBe(
      hired.length,
    );
    for (const { role } of hired)
      expect(cost(role)).toBeGreaterThan(cost("FIGHTER"));
  });
});
