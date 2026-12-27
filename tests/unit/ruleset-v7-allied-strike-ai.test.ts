import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  inspectNormalArmyV7,
  inspectNormalNavalPlanV7,
} from "../../src/ai/v7";
import { setArmyAggressionV7 } from "../../src/ai/v7-army";
import {
  coastGridV7,
  coastIndexV7,
  type CoastGridV7,
} from "../../src/ai/v7-coast";
import { flankFieldV7 } from "../../src/ai/v7-campaign";
import {
  landfallCostsV7,
  landfallLandsV7,
  landfallV7,
} from "../../src/ai/v7-landfall";
import {
  TECHNOLOGY_IDS_V7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type GameStateV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import { seatIdV7, type GoblinPieceV7 } from "../fixtures/v7-goblin-arena";
import {
  navalArenaV7,
  navalUnitAtV7,
  patchNavalUnitV7,
  seatV7,
} from "../fixtures/v7-naval-branch";
import { at, fieldV7, patchTileV7 } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-miwj`: allied seats that arm before they research, and
 * transports that make for the nearest of all hostile cities
 * (docs/architecture/NORMAL_AI.md, "Allies that arm").
 */

const techs = (...ids: readonly TechnologyIdV7[]): readonly TechnologyIdV7[] =>
  TECHNOLOGY_IDS_V7.filter((tech) => ids.includes(tech));

describe("pulp_wars-miwj: a seat with an ally arms before it researches", () => {
  // Three seats, no village: seat 1 has its army at home, the enemy (seat
  // 0) one Fighter in the field, so seat 1 is not outmatched.
  const PIECES: readonly GoblinPieceV7[] = [
    { seat: 1, role: "FIGHTER", at: at(9, 9) },
    { seat: 1, role: "FIGHTER", at: at(10, 9) },
    { seat: 1, role: "GUARD", at: at(9, 10) },
    { seat: 0, role: "FIGHTER", at: at(6, 6) },
  ];

  function scene(
    aiMode: "RIVAL" | "COOPERATIVE",
    round: number,
    full = false,
  ): GameStateV7 {
    let state = fieldV7(PIECES, {
      factions: ["ORIGINAL", "ORIGINAL", "ORIGINAL"],
      aiMode,
      coins: 0,
      activeSeat: 1,
      // No unit technology yet: the first is still bought on the clock
      // (`pulp_wars-kali.3`; Fortification was one).
      techs: { 1: techs("GATHERING", "HUNTING") },
    });
    for (const tile of state.board.tiles)
      if (tile.site === "VILLAGE")
        state = patchTileV7(state, tile.at, { site: null });
    const own = seatIdV7(state, 1);
    return checkedV7({
      ...state,
      round,
      // Homeless units fill no unit slot: the capital can train (unless
      // `full`).
      units: state.units.map((unit) =>
        unit.ownerId === own && !full ? { ...unit, homeCityId: null } : unit,
      ),
      players: state.players.map((player) =>
        player.seat === 1 ? { ...player, coins: 30 } : player,
      ),
    });
  }

  const view = (state: GameStateV7) => viewForV7(state, seatIdV7(state, 1));
  /** The best priority of a command of `kind`, or minus infinity. */
  const priorityOf = (state: GameStateV7, kind: CommandV7["kind"]): number =>
    Math.max(
      ...chooseNormalCommandV7(view(state)).candidates.flatMap((item) =>
        item.command.kind === kind ? [item.tuple[0] ?? -1] : [],
      ),
    );

  it("the due technology waits below the unit; without an ally it comes first", () => {
    const allied = scene("COOPERATIVE", 20);
    const alone = scene("RIVAL", 20);
    expect(inspectNormalArmyV7(view(allied)).outmatched).toBe(false);
    expect(inspectNormalArmyV7(view(alone)).outmatched).toBe(false);
    expect(priorityOf(alone, "RESEARCH")).toBeGreaterThan(
      priorityOf(alone, "TRAIN"),
    );
    expect(priorityOf(allied, "RESEARCH")).toBeLessThan(
      priorityOf(allied, "TRAIN"),
    );
    // It still researches when its cities can train no more.
    const full = scene("COOPERATIVE", 20, true);
    expect(priorityOf(full, "TRAIN")).toBe(Number.NEGATIVE_INFINITY);
    expect(priorityOf(full, "RESEARCH")).toBeGreaterThan(0);
  });

  it("keeps no Coins for the technology", () => {
    const poor = (state: GameStateV7): GameStateV7 =>
      checkedV7({
        ...state,
        players: state.players.map((player) =>
          player.seat === 1 ? { ...player, coins: 3 } : player,
        ),
      });
    expect(
      inspectNormalArmyV7(view(poor(scene("RIVAL", 20)))).researchFloor,
    ).toBeGreaterThan(0);
    expect(
      inspectNormalArmyV7(view(poor(scene("COOPERATIVE", 20)))).researchFloor,
    ).toBe(0);
  });

  it("not with the aggression rules off (as on Easy and in missions)", () => {
    const allied = scene("COOPERATIVE", 20);
    const previous = setArmyAggressionV7("CURRENT");
    try {
      expect(priorityOf(allied, "RESEARCH")).toBeGreaterThan(
        priorityOf(allied, "TRAIN"),
      );
    } finally {
      setArmyAggressionV7(previous);
    }
  });
});

describe("pulp_wars-miwj: a queue of friends opens out", () => {
  it("the field leads to the free tiles beside the city, round every unit", () => {
    // The city is on (0, 0); a friend on (1, 1), a foe on (1, 0).
    const size = 4;
    const marks = (...tiles: readonly CoordV7[]): Uint8Array => {
      const board = new Uint8Array(size * size);
      for (const tile of tiles) board[tile.y * size + tile.x] = 1;
      return board;
    };
    const open = new Uint8Array(size * size).fill(1);
    const field = flankFieldV7(
      size,
      size,
      open,
      marks(at(1, 1)),
      marks(at(1, 0)),
      0,
    );
    const steps = (x: number, y: number) => field[y * size + x];
    expect(steps(0, 1)).toBe(0);
    // Behind the friend: round it by (1, 2), not through it.
    expect(steps(2, 2)).toBe(2);
    expect(steps(1, 2)).toBe(1);
    // A full city takes nobody more.
    const full = flankFieldV7(
      size,
      size,
      open,
      marks(at(1, 1), at(1, 0), at(0, 1)),
      marks(),
      0,
    );
    expect([...full].every((value) => value === -1)).toBe(true);
  });

  it("an allied seat's unit walks round its friend; without an ally it waits", () => {
    // Seat 1's Fighter on (4, 4) stands behind another on (3, 3), the one
    // tile nearer to the enemy's capital (2, 2).
    const ends = (aiMode: "RIVAL" | "COOPERATIVE"): string[] => {
      let state = fieldV7(
        [
          { seat: 1, role: "FIGHTER", at: at(3, 3) },
          { seat: 1, role: "FIGHTER", at: at(4, 4) },
          { seat: 0, role: "FIGHTER", at: at(2, 2) },
        ],
        {
          factions: ["ORIGINAL", "ORIGINAL", "ORIGINAL"],
          aiMode,
          coins: 0,
          activeSeat: 1,
        },
      );
      for (const tile of state.board.tiles)
        if (tile.site === "VILLAGE")
          state = patchTileV7(state, tile.at, { site: null });
      const seat = seatIdV7(state, 1);
      const back = state.units.find(
        (unit) => unit.at.x === 4 && unit.at.y === 4,
      );
      return chooseNormalCommandV7(viewForV7(state, seat)).candidates.flatMap(
        ({ command }) =>
          command.kind === "MOVE" && command.unitId === back?.id
            ? [`${command.path.at(-1)?.x},${command.path.at(-1)?.y}`]
            : [],
      );
    };
    expect(ends("COOPERATIVE").sort()).toEqual(["3,4", "4,3"]);
    expect(ends("RIVAL")).toEqual([]);
  });
});

/** `.` land, `~` water. */
const grid = (rows: readonly string[]): CoastGridV7 => {
  const signs = [...rows.join("")];
  const land = Uint8Array.from(signs.map((sign) => (sign === "." ? 1 : 0)));
  const water = Uint8Array.from(signs.map((sign) => (sign === "~" ? 1 : 0)));
  return {
    width: rows[0]?.length ?? 0,
    height: rows.length,
    walkable: land,
    shoreLand: land,
    water,
    anyWater: water,
  };
};

describe("pulp_wars-miwj: the landfall field", () => {
  // The enemy's city is on (0, 0): the row of land leads to it, the water
  // below runs beside it.
  const coast = grid(["......", "~~~~~~"]);
  const walk = Int32Array.from([0, 1, 2, 3, 4, 5, -1, -1, -1, -1, -1, -1]);
  const costs = landfallCostsV7(coast, walk, coast.water);
  const costAt = (where: CoordV7) => costs[coastIndexV7(coast, where)];

  it("adds the sail, the landing, and the walk, in half-turns", () => {
    // Beside a tile one step from the city: land (1) and walk (2).
    expect(costAt({ x: 0, y: 1 })).toBe(3);
    expect(costAt({ x: 2, y: 1 })).toBe(3);
    // Sailing on beats landing here and walking.
    expect(costAt({ x: 5, y: 1 })).toBe(6);
  });

  it("lands where landing is no slower than sailing on", () => {
    const lands = (from: CoordV7, where: CoordV7): boolean =>
      landfallLandsV7(coast, walk, costs, from, where);
    expect(lands({ x: 2, y: 1 }, { x: 1, y: 0 })).toBe(true);
    expect(lands({ x: 2, y: 1 }, { x: 2, y: 0 })).toBe(true);
    expect(lands({ x: 5, y: 1 }, { x: 5, y: 0 })).toBe(false);
    // Never onto the city itself.
    expect(lands({ x: 1, y: 1 }, { x: 0, y: 0 })).toBe(false);
  });
});

describe("pulp_wars-miwj: an allied seat's transports hold their course", () => {
  const viewOf = (state: GameStateV7) => viewForV7(state, seatV7(state, 1).id);
  const key = (where: CoordV7): string => `${where.x},${where.y}`;

  /**
   * The strait of tests/fixtures/v7-naval-branch.ts: seat 0's capital (5, 2)
   * north, seat 1's (5, 8) south; in Cooperative seats 1 and 2 are allied.
   * Seat 1's Fighter is afloat at `from`, another one ashore at `ashore`.
   */
  function strait(
    aiMode: "RIVAL" | "COOPERATIVE",
    from: CoordV7,
    ashore: CoordV7 | null = null,
  ): GameStateV7 {
    const arena = navalArenaV7({
      aiMode,
      third: { faction: "GOBLIN", explored: true },
      units: [
        { seat: 1, role: "FIGHTER", at: { x: 3, y: 9 } },
        ...(ashore === null
          ? []
          : [{ seat: 1 as const, role: "FIGHTER" as const, at: ashore }]),
      ],
    });
    const state = patchNavalUnitV7(
      arena,
      navalUnitAtV7(arena, { x: 3, y: 9 }).id,
      { at: from, form: "EMBARKED" },
    );
    // It is seat 1's turn: the landings on offer are part of the plan.
    return {
      ...state,
      activeSeatIndex: state.turnOrder.indexOf(seatV7(state, 1).id),
    };
  }

  it("lands beside the city or where landing is no slower than sailing on", () => {
    const plan = inspectNormalNavalPlanV7(
      viewOf(strait("COOPERATIVE", { x: 3, y: 3 })),
    );
    expect(plan.active).toBe(true);
    expect(plan.target).toEqual({ x: 5, y: 2 });
    expect(plan.landing.map(key)).toEqual(
      expect.arrayContaining(["3,2", "4,2", "6,2"]),
    );
  });

  it("a friend ashore changes neither the target nor the crossing", () => {
    for (const ashore of [null, { x: 4, y: 1 }]) {
      const plan = inspectNormalNavalPlanV7(
        viewOf(strait("COOPERATIVE", { x: 5, y: 5 }, ashore)),
      );
      expect(plan.active).toBe(true);
      expect(plan.holding).toBe(false);
      expect(plan.target).toEqual({ x: 5, y: 2 });
      expect(plan.landing.map(key)).toEqual(
        expect.arrayContaining(["4,2", "6,2"]),
      );
    }
  });

  it("a beachhead does not end the crossing for the cities at home", () => {
    const view = viewOf(strait("COOPERATIVE", { x: 5, y: 5 }));
    const crossing = (homes: readonly CoordV7[]) =>
      landfallV7(view, coastGridV7(view), {
        hostileCities: [{ x: 5, y: 2 }],
        homes,
        transports: [],
        offers: [],
        iceCost: () => undefined,
      });
    // A city on the enemy's shore alone walks; the one at home still sails.
    expect(crossing([{ x: 1, y: 1 }])).toBeNull();
    expect(
      crossing([
        { x: 1, y: 1 },
        { x: 5, y: 8 },
      ]),
    ).not.toBeNull();
  });

  it("a seat with no ally keeps the plan with one landing coast", () => {
    const plan = inspectNormalNavalPlanV7(
      viewOf(strait("RIVAL", { x: 3, y: 3 })),
    );
    expect(plan.landing.map(key)).not.toContain("3,2");
  });
});
