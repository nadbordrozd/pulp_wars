import { describe, expect, it } from "vitest";
import { chooseNormalCommandV7, inspectNormalReliefV7 } from "../../src/ai/v7";
import {
  RELIEF_PRIORITY_V7,
  reliefDamageV7,
  reliefSetsV7,
  type ReliefHitV7,
} from "../../src/ai/v7-relief";
import {
  viewForV7,
  type CommandV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
} from "../../src/engine/index";
import type { UnitId } from "../../src/engine/model/ids";
import { checkedV7 } from "../fixtures/v7-builders";
import {
  applyOkV7,
  sameV7,
  seatIdV7,
  unitAtV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at, fieldV7, patchTileV7 } from "../fixtures/v7-revision20";

/**
 * The relief (`pulp_wars-kali.6`, docs/architecture/NORMAL_AI.md "An enemy
 * on an own center dies first"): a Normal seat kills the enemy standing on
 * its own city center before anything else, whenever its hits can.
 *
 * Boards: open Grass, 11 x 11, two seats: seat 0 (to move) with its capital
 * (8, 8) at level 1 and a city (8, 5) at level 1, seat 1 with (2, 8).
 */

const CAPITAL = at(8, 8);
const TOWN = at(8, 5);

function board(
  factions: readonly FactionIdV7[],
  pieces: readonly GoblinPieceV7[],
  coins = 0,
): GameStateV7 {
  const elsewhere = pieces.filter((piece) => !sameV7(piece.at, TOWN));
  const post = pieces.find((piece) => sameV7(piece.at, TOWN));
  const founding = fieldV7(
    [
      ...elsewhere,
      { seat: 0, role: "FIGHTER", at: TOWN, captureEligible: true },
    ],
    { factions, coins, techs: { 0: ["DRILL"], 1: ["DRILL"] } },
  );
  const founder = unitAtV7(founding, TOWN);
  const founded = applyOkV7(founding, seatIdV7(founding, 0), {
    kind: "CAPTURE",
    unitId: founder.id,
  }).state;
  // The founder becomes the piece that stands on the town, or goes.
  const model =
    post === undefined
      ? undefined
      : fieldV7([{ ...post, at: at(5, 2) }], { factions }).units.at(-1);
  return checkedV7({
    ...founded,
    players: founded.players.map((player) => ({ ...player, coins })),
    units: founded.units.flatMap((unit) =>
      unit.id !== founder.id
        ? [unit]
        : model === undefined
          ? []
          : [{ ...model, id: founder.id, at: TOWN }],
    ),
  });
}

const foe = (
  where: CoordV7,
  role: GoblinPieceV7["role"] = "FIGHTER",
  hp?: number,
): GoblinPieceV7 => ({
  seat: 1,
  role,
  at: where,
  ...(hp === undefined ? {} : { hp }),
});
const own = (
  where: CoordV7,
  role: GoblinPieceV7["role"] = "FIGHTER",
  hp?: number,
): GoblinPieceV7 => ({ ...foe(where, role, hp), seat: 0 });

function first(state: GameStateV7): { command: CommandV7; priority: number } {
  const view = viewForV7(state, seatIdV7(state, 0));
  const best = chooseNormalCommandV7(view).candidates[0];
  if (best === undefined) throw new Error("no candidate");
  return { command: best.command, priority: best.score.priority };
}

/** Seat 0's commands to its End Turn, each decided anew from its view. */
function turn(state: GameStateV7): {
  readonly commands: readonly CommandV7[];
  readonly priorities: readonly number[];
  readonly state: GameStateV7;
} {
  const commands: CommandV7[] = [];
  const priorities: number[] = [];
  let current = state;
  for (let step = 0; step < 60; step += 1) {
    const next = first(current);
    commands.push(next.command);
    priorities.push(next.priority);
    if (next.command.kind === "END_TURN") break;
    current = applyOkV7(current, seatIdV7(current, 0), next.command).state;
  }
  return { commands, priorities, state: current };
}

const plan = (state: GameStateV7) =>
  inspectNormalReliefV7(viewForV7(state, seatIdV7(state, 0)));
const hostileOn = (state: GameStateV7, where: CoordV7): boolean =>
  state.units.some(
    (unit) => sameV7(unit.at, where) && unit.ownerId === seatIdV7(state, 1),
  );

/** The kinds and units of the relief's steps, from the first command on. */
function relief(state: GameStateV7): {
  readonly steps: readonly string[];
  readonly units: ReadonlySet<UnitId>;
  readonly end: GameStateV7;
} {
  const played = turn(state);
  const count = played.priorities.findIndex(
    (priority) => priority !== RELIEF_PRIORITY_V7,
  );
  // The relief is one run of steps at the start of the turn: nothing comes
  // between them, and nothing takes them up again later.
  expect(
    played.priorities
      .slice(count)
      .every((priority) => priority !== RELIEF_PRIORITY_V7),
  ).toBe(true);
  const steps = played.commands.slice(0, count);
  return {
    steps: steps.map((command) => command.kind),
    units: new Set(
      steps.flatMap((command) => ("unitId" in command ? [command.unitId] : [])),
    ),
    end: played.state,
  };
}

const idsAt = (
  state: GameStateV7,
  ...where: readonly CoordV7[]
): ReadonlySet<UnitId> =>
  new Set(where.map((tile) => unitAtV7(state, tile).id));

describe("pulp_wars-kali.6: the four positions of the hand games", () => {
  it("game 1, round 17: the Raptor charges and a Caveman finishes", () => {
    // The Caveman beside the Fighter and the Raptor farther off: neither
    // kills it alone. A third Caveman stays out of it.
    const start = board(
      ["DINOSAUR", "ORIGINAL"],
      [foe(CAPITAL), own(at(7, 7)), own(at(5, 6), "RAIDER")],
    );
    const played = relief(start);
    expect(played.units).toEqual(idsAt(start, at(7, 7), at(5, 6)));
    expect([...played.steps].sort()).toEqual(["ATTACK", "ATTACK", "MOVE"]);
    expect(hostileOn(played.end, CAPITAL)).toBe(false);
  });

  it("game 1, round 7: the Sled goes to the besieger of 3 HP, not to the easy shot", () => {
    const start = board(
      ["ICE_FOLK", "CANDY"],
      [foe(TOWN, "FIGHTER", 3), foe(at(3, 5)), own(at(5, 4), "RAIDER")],
    );
    const played = relief(start);
    expect(played.steps).toEqual(["MOVE", "ATTACK"]);
    expect(hostileOn(played.end, TOWN)).toBe(false);
  });

  it("game 2, round 6: every Goblin that is needed goes for the Ghoul", () => {
    // A Skeleton on offer to one of the Bomb Chuckers.
    const start = board(
      ["GOBLIN", "UNDEAD"],
      [
        foe(CAPITAL, "RAIDER"),
        foe(at(4, 9)),
        own(at(7, 10), "MARKSMAN"),
        own(at(6, 9), "MARKSMAN"),
        own(at(6, 8)),
      ],
    );
    const played = relief(start);
    expect(hostileOn(played.end, CAPITAL)).toBe(false);
  });

  it("game 2, round 10: all three Grunts shoot the Fighter on the town", () => {
    // Two wounded Marksmen would each be a kill for one of them.
    const start = board(
      ["MARTIAN", "ORIGINAL"],
      [
        foe(TOWN),
        foe(at(5, 3), "MARKSMAN", 5),
        foe(at(5, 7), "MARKSMAN", 5),
        own(at(7, 4)),
        own(at(6, 5)),
        own(at(7, 6)),
      ],
    );
    const played = relief(start);
    expect(played.steps).toEqual(["ATTACK", "ATTACK", "ATTACK"]);
    expect(played.units).toEqual(idsAt(start, at(7, 4), at(6, 5), at(7, 6)));
    expect(hostileOn(played.end, TOWN)).toBe(false);
  });
});

describe("pulp_wars-kali.6: the order of the hits", () => {
  it("shots that draw no answer first, the blow that kills last", () => {
    const start = board(
      ["ORIGINAL", "ORIGINAL"],
      [foe(TOWN, "SWORDSMAN", 13), own(at(7, 4)), own(at(6, 6), "CATAPULT")],
    );
    const fighter = unitAtV7(start, at(7, 4)).id;
    const catapult = unitAtV7(start, at(6, 6)).id;
    const played = turn(start);
    expect(
      played.commands
        .slice(0, 2)
        .map((command) => "unitId" in command && command.unitId),
    ).toEqual([catapult, fighter]);
    // The Fighter is whole and holds the center again.
    const holder = unitAtV7(played.state, TOWN);
    expect(holder.id).toBe(fighter);
    expect(holder.hp).toBe(holder.maxHp);
  });

  it("the search: the answered hit comes last, and the cheapest set first", () => {
    const hit = (
      unitId: number,
      damage: number,
      answer: number,
      patch: Partial<ReliefHitV7> = {},
    ): ReliefHitV7 => ({
      unitId: unitId as UnitId,
      tile: `${unitId}`,
      damage,
      most: damage,
      cost: 1 + answer,
      answer,
      advances: false,
      removes: false,
      helps: 0,
      gang: 0,
      gangLimit: 0,
      ...patch,
    });
    const ids = (sets: ReturnType<typeof reliefSetsV7>) =>
      sets.map((set) => set.hits.map((item) => item.unitId));
    expect(ids(reliefSetsV7([hit(1, 6, 3), hit(2, 6, 0)], 10))).toEqual([
      [2, 1],
    ]);
    // One unit that does it alone before two; nobody where nothing kills.
    expect(
      ids(reliefSetsV7([hit(1, 6, 0), hit(2, 6, 0), hit(3, 10, 2)], 10))[0],
    ).toEqual([3]);
    expect(reliefSetsV7([hit(1, 4, 0), hit(2, 5, 0)], 10)).toEqual([]);
    // Two units cannot hit from the same tile.
    expect(
      reliefSetsV7(
        [hit(1, 6, 0, { tile: "a" }), hit(2, 6, 0, { tile: "a" })],
        10,
      ),
    ).toEqual([]);
    // Two helpers for each other: 3 and 3 alone, 6 and 6 together.
    const goblin = { helps: 1, gang: 3, gangLimit: 3 };
    expect(reliefSetsV7([hit(1, 3, 0), hit(2, 3, 0)], 12)).toEqual([]);
    expect(
      ids(reliefSetsV7([hit(1, 3, 0, goblin), hit(2, 3, 0, goblin)], 12)),
    ).toEqual([[1, 2]]);
    // A wounded target takes more: 5 of 10 when whole, up to 9 near death.
    expect(reliefDamageV7({ damage: 5, most: 9 }, 10, 10)).toBeCloseTo(5);
    expect(reliefDamageV7({ damage: 5, most: 9 }, 10, 5)).toBeGreaterThan(6);
  });
});

describe("pulp_wars-kali.6: where a unit can hit from", () => {
  it("a walker does not step onto water, where it could hit nothing", () => {
    // A Tripod shoots two tiles far, but not afloat: every tile it reaches
    // the besieger from is Shallow Water or taken.
    const land = board(
      ["MARTIAN", "ORIGINAL"],
      [foe(TOWN, "FIGHTER", 3), own(at(5, 5), "CATAPULT")],
    );
    expect(plan(land).length).toBe(1);
    const lake = land.board.tiles
      .filter((tile) => tile.site === null && tile.at.x > 5)
      .reduce(
        (state, tile) =>
          patchTileV7(state, tile.at, {
            terrain: "SHALLOW_WATER",
            biome: null,
          }),
        land,
      );
    expect(plan(lake)).toEqual([]);
  });

  it("a heat ray after a Move counts at half power", () => {
    // Standing, the Tripod kills the Fighter of 8 HP; after a step it
    // would leave it some.
    const besieged = (tripod: CoordV7) =>
      board(
        ["MARTIAN", "ORIGINAL"],
        [foe(TOWN, "FIGHTER", 8), own(tripod, "CATAPULT")],
      );
    expect(plan(besieged(at(6, 5))).length).toBe(1);
    expect(plan(besieged(at(5, 5)))).toEqual([]);
  });

  it("a Bomb Chucker does not blow up the Goblin that is to finish", () => {
    // The Goblin of 1 HP must hit after the bomb, so it may not stand
    // beside the besieger when the bomb falls.
    const start = board(
      ["GOBLIN", "CULT"],
      [
        foe(CAPITAL, "RAIDER"),
        own(at(8, 6), "MARKSMAN"),
        own(at(6, 7), "FIGHTER", 1),
      ],
    );
    expect(hostileOn(turn(start).state, CAPITAL)).toBe(false);
  });

  it("a plan counts what its own steps do to the other units, and to a dinosaur", () => {
    // No set kills this Raptor of 12 HP. The KABOOM! of the weak Goblin and
    // the bomb would, if the blast did not kill the other Goblin and wound
    // the Bomb Chucker; the weak Goblin's blow and the others', if the
    // Raptor did not grow by killing it.
    const start = board(
      ["GOBLIN", "DINOSAUR"],
      [
        foe(CAPITAL, "RAIDER"),
        own(at(8, 9)),
        own(at(9, 9), "FIGHTER", 1),
        own(at(10, 10), "MARKSMAN"),
      ],
    );
    expect(plan(start)).toEqual([]);
  });
});

describe("pulp_wars-kali.6: a plan without memory", () => {
  it("the same view gives the same step, and the same units finish it", () => {
    const start = board(
      ["DINOSAUR", "ORIGINAL"],
      [
        foe(CAPITAL),
        foe(at(6, 5), "MARKSMAN", 4),
        own(at(7, 7)),
        own(at(10, 8)),
        own(at(8, 5), "RAIDER"),
      ],
    );
    expect(first(start)).toEqual(first(start));
    const planned = plan(start);
    expect(planned.length).toBe(1);
    const played = relief(start);
    expect(played.units).toEqual(new Set(planned[0]?.unitIds));
    expect(hostileOn(played.end, CAPITAL)).toBe(false);
  });

  it("Easy knows no relief", () => {
    // Seat 1, the AI, to move: its capital (2, 8) is besieged.
    const start = fieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(2, 8), hp: 5 },
        { seat: 1, role: "FIGHTER", at: at(4, 6) },
      ],
      { factions: ["ORIGINAL", "ORIGINAL"], coins: 0, activeSeat: 1 },
    );
    const plans = (state: GameStateV7) =>
      inspectNormalReliefV7(viewForV7(state, seatIdV7(state, 1)));
    expect(plans(start).length).toBe(1);
    expect(
      plans({ ...start, setup: { ...start.setup, aiDifficulty: "EASY" } }),
    ).toEqual([]);
  });

  it("no plan is made when nothing kills", () => {
    const strong = board(
      ["ORIGINAL", "ORIGINAL"],
      [foe(CAPITAL, "GUARD"), own(at(7, 6))],
    );
    expect(plan(strong)).toEqual([]);
    expect(turn(strong).priorities).not.toContain(RELIEF_PRIORITY_V7);
  });
});

describe("pulp_wars-kali.6: what a relief may cost", () => {
  // The Raider holds one city and could free the other; a second enemy
  // stands in reach of the first.
  const pieces = (besieged: CoordV7, held: CoordV7, near: CoordV7) => [
    foe(besieged, "FIGHTER", 3),
    foe(near),
    own(held, "RAIDER"),
  ];

  it("a unit does not leave a city worth as much with an enemy in reach", () => {
    // The capital is worth more than the town of the same level.
    const start = board(
      ["ORIGINAL", "ORIGINAL"],
      pieces(TOWN, CAPITAL, at(6, 9)),
    );
    expect(plan(start)).toEqual([]);
  });

  it("it does for a dearer city", () => {
    const start = board(
      ["ORIGINAL", "ORIGINAL"],
      pieces(CAPITAL, TOWN, at(6, 4)),
    );
    expect(plan(start).length).toBe(1);
    expect(hostileOn(relief(start).end, CAPITAL)).toBe(false);
  });

  it("and it does when no enemy is in reach of its own", () => {
    const start = board(
      ["ORIGINAL", "ORIGINAL"],
      pieces(TOWN, CAPITAL, at(2, 9)),
    );
    expect(hostileOn(relief(start).end, TOWN)).toBe(false);
  });
});

describe("pulp_wars-kali.6: two besieged centers", () => {
  it("both are freed when the units can be shared out", () => {
    const start = board(
      ["ORIGINAL", "ORIGINAL"],
      [
        foe(TOWN, "FIGHTER", 5),
        foe(CAPITAL, "FIGHTER", 5),
        // Either could free the capital; only the Raider the town.
        own(at(8, 7), "RAIDER"),
        own(at(9, 9)),
      ],
    );
    const { end, units } = relief(start);
    expect(units.size).toBe(2);
    expect(hostileOn(end, CAPITAL)).toBe(false);
    expect(hostileOn(end, TOWN)).toBe(false);
  });

  it("the dearer one when there is one unit for both", () => {
    const start = board(
      ["ORIGINAL", "ORIGINAL"],
      [
        foe(TOWN, "FIGHTER", 5),
        foe(CAPITAL, "FIGHTER", 5),
        own(at(7, 6), "RAIDER"),
      ],
    );
    const { end } = relief(start);
    expect(hostileOn(end, CAPITAL)).toBe(false);
    expect(hostileOn(end, TOWN)).toBe(true);
  });
});
