import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  inspectNormalCoastV7,
  inspectNormalNavalPlanV7,
} from "../../src/ai/v7";
import {
  coastDueV7,
  coastFleetWantedV7,
  coastResearchV7,
  coastShipWantedV7,
} from "../../src/ai/v7-coast";
import {
  applyCommandV7,
  buildMissionStateV7,
  createPlayableGameFromMapStateV7,
  generateInitialMapV7,
  parseGameStateV7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type GameStateV7,
  type MatchSetupV7,
  type MissionImprovementV7,
  type TechnologyIdV7,
  type UnitRoleIdV7,
} from "../../src/engine/index";
import { navalArenaSetupV7 } from "../fixtures/v7-naval-branch";

/**
 * The coast war (`pulp_wars-b4go`, docs/architecture/NORMAL_AI.md "The coast
 * war (Fjords)"): how the Normal AI uses the sea on a Fjords board. Every
 * case is one turn of one seat on a hand-built board (or on a generated
 * Fjords map set to a mid-game shape); none plays a match.
 */

// One inlet, two tiles wide, from the north to row 6. Seat 0 holds the west
// bank, seat 1 the east: nine steps apart on foot round the head of the
// inlet, three or four by sea.
const INLET: readonly string[] = [
  "~~~~~~~~~~~",
  "~....~~...~",
  "~....~~...~",
  "~....~~...~",
  "~....~~...~",
  "~....~~...~",
  "~....~~...~",
  "~.........~",
  "~.........~",
  "~.........~",
  "~~~~~~~~~~~",
];
const HOME: CoordV7 = { x: 4, y: 3 };
const ENEMY: CoordV7 = { x: 8, y: 3 };
const PORT: CoordV7 = { x: 5, y: 3 };
const SOUTH: CoordV7 = { x: 2, y: 8 };

interface ArenaUnit {
  readonly role: UnitRoleIdV7;
  readonly at: CoordV7;
  readonly home?: number;
}

const unit = (
  x: number,
  y: number,
  role: UnitRoleIdV7 = "FIGHTER",
  home = 0,
): ArenaUnit => ({ role, at: { x, y }, home });

interface ArenaOptions {
  readonly units: readonly [readonly ArenaUnit[], readonly ArenaUnit[]];
  readonly technologies?: readonly [
    readonly TechnologyIdV7[],
    readonly TechnologyIdV7[],
  ];
  readonly coins?: number;
  readonly port?: boolean;
  readonly round?: number;
  /** Seat 0's cities; its capital alone by default. */
  readonly cities?: readonly CoordV7[];
  readonly terrain?: readonly string[];
  readonly mapType?: MatchSetupV7["mapType"];
}

function arena(options: ArenaOptions): GameStateV7 {
  const setup: MatchSetupV7 = {
    ...navalArenaSetupV7(["ORIGINAL", "UNDEAD"]),
    mapType: options.mapType ?? "FJORDS",
  };
  const terrain = options.terrain ?? INLET;
  const improvements: MissionImprovementV7[] =
    options.port === true ? [{ at: PORT, improvement: "PORT" }] : [];
  const seat = (index: 0 | 1) => ({
    faction: index === 0 ? ("ORIGINAL" as const) : ("UNDEAD" as const),
    coins: index === 0 ? (options.coins ?? 0) : 0,
    technologies: [...(options.technologies?.[index] ?? [])],
    cities: (index === 0 ? (options.cities ?? [HOME]) : [ENEMY]).map((at) => ({
      at,
      level: 1,
      rewards: [],
    })),
    units: [...options.units[index]],
    reveal: { radius: 0, rects: [{ x0: 0, y0: 0, x1: 10, y1: 10 }] },
  });
  const built = buildMissionStateV7(
    {
      id: "COAST_ARENA",
      revision: 1,
      hidden: true,
      size: 11,
      seed: 1,
      terrain: [...terrain],
      resources: terrain.map(() => ".".repeat(11)),
      biome: "PLAINS",
      villages: [],
      improvements,
      aiMode: "RIVAL",
      seats: [seat(0), seat(1)],
      forbiddenTechnologies: [],
      objective: { kind: "DOMINATION" },
    },
    setup,
  );
  const started = createPlayableGameFromMapStateV7({
    ok: true,
    state: built,
    mapAttempt: 1,
  });
  if (!started.ok) throw new Error("the coast arena did not start");
  return { ...started.state, round: options.round ?? 8 };
}

/** Upgrades the arena's Port to a Shipyard by the seat's own command. */
function shipyard(state: GameStateV7): GameStateV7 {
  const actor = state.turnOrder[state.activeSeatIndex];
  if (actor === undefined) throw new Error("no active seat");
  const result = applyCommandV7(state, actor, {
    kind: "BUILD_SHIPYARD",
    at: PORT,
  });
  if (!result.accepted) throw new Error(result.error.code);
  return result.state;
}

/** Puts the unit on `from` afloat on `to` as a transport. */
function embark(state: GameStateV7, from: CoordV7, to: CoordV7): GameStateV7 {
  const next: GameStateV7 = {
    ...state,
    units: state.units.map((item) =>
      item.at.x === from.x && item.at.y === from.y
        ? { ...item, at: to, form: "EMBARKED" as const }
        : item,
    ),
  };
  if (parseGameStateV7(next) === null) throw new Error("invalid transport");
  return next;
}

const SEA: readonly TechnologyIdV7[] = ["SHORECRAFT"];
const GUNS: readonly TechnologyIdV7[] = [
  "SHORECRAFT",
  "NAVIGATION",
  "NAVAL_ENGINEERING",
];

const activeView = (state: GameStateV7) => {
  const actor = state.turnOrder[state.activeSeatIndex];
  if (actor === undefined) throw new Error("no active seat");
  return viewForV7(state, actor);
};

interface Played {
  readonly command: CommandV7;
  /** The acting unit's tile before the command. */
  readonly from: CoordV7 | null;
  readonly to: CoordV7 | null;
}

/** The Normal AI's whole turn for the active seat. */
function turn(state: GameStateV7): readonly Played[] {
  const actor = state.turnOrder[state.activeSeatIndex];
  if (actor === undefined) throw new Error("no active seat");
  let current = state;
  const played: Played[] = [];
  for (let step = 0; step < 128; step += 1) {
    const command = chooseNormalCommandV7(viewForV7(current, actor)).command;
    if (command === null || command.kind === "END_TURN") return played;
    const acting =
      "unitId" in command
        ? current.units.find((item) => item.id === command.unitId)
        : undefined;
    played.push({
      command,
      from: acting?.at ?? null,
      to: command.kind === "MOVE" ? (command.path.at(-1) ?? null) : null,
    });
    const result = applyCommandV7(current, actor, command);
    if (!result.accepted)
      throw new Error(`${command.kind} ${result.error.code}`);
    current = result.state;
  }
  throw new Error("the turn did not end");
}

const researched = (played: readonly Played[]): readonly string[] =>
  played.flatMap(({ command }) =>
    command.kind === "RESEARCH" ? [command.tech] : [],
  );
const shipsTrained = (played: readonly Played[]): readonly string[] =>
  played.flatMap(({ command }) =>
    command.kind === "TRAIN_NAVAL" ? [command.role] : [],
  );
const builtPorts = (played: readonly Played[]): number =>
  played.filter(({ command }) => command.kind === "BUILD_PORT").length;
const moveOf = (played: readonly Played[], from: CoordV7): Played | undefined =>
  played.find(
    (item) =>
      item.command.kind === "MOVE" &&
      item.from?.x === from.x &&
      item.from.y === from.y,
  );
const onWater = (at: CoordV7): boolean => INLET[at.y]?.[at.x] === "~";

const ENEMY_GUARD = [unit(ENEMY.x, ENEMY.y)];

describe("the coast war's decisions", () => {
  it("buys into the sea after the opening, or at once against a fleet", () => {
    const base = {
      round: 6,
      cities: 2,
      contact: true,
      ferry: false,
      shore: true,
      defend: false,
    };
    expect(coastDueV7(base)).toBe(true);
    expect(coastDueV7({ ...base, round: 3 })).toBe(false);
    expect(coastDueV7({ ...base, cities: 1 })).toBe(false);
    expect(coastDueV7({ ...base, cities: 1, round: 8 })).toBe(true);
    expect(coastDueV7({ ...base, contact: false })).toBe(false);
    expect(coastDueV7({ ...base, contact: false, ferry: true })).toBe(true);
    expect(coastDueV7({ ...base, round: 1, defend: true })).toBe(true);
  });

  it("researches the sea first, and the Battleship from three cities", () => {
    const base = {
      researched: [] as TechnologyIdV7[],
      due: true,
      deepRequired: false,
      openPort: false,
      ships: 0,
      cities: 2,
    };
    expect(coastResearchV7(base)).toEqual({
      tech: "SHORECRAFT",
      urgent: true,
    });
    expect(coastResearchV7({ ...base, due: false })).toBeNull();
    const port = { ...base, researched: [...SEA], openPort: true, ships: 1 };
    expect(coastResearchV7(port)).toBeNull();
    expect(coastResearchV7({ ...port, deepRequired: true })).toEqual({
      tech: "NAVIGATION",
      urgent: true,
    });
    expect(coastResearchV7({ ...port, cities: 3 })).toEqual({
      tech: "NAVIGATION",
      urgent: false,
    });
    expect(
      coastResearchV7({
        ...port,
        cities: 3,
        researched: ["SHORECRAFT", "NAVIGATION"],
      }),
    ).toEqual({ tech: "NAVAL_ENGINEERING", urgent: false });
  });

  it("keeps a small fleet, larger against a hostile one", () => {
    const base = {
      due: true,
      contact: true,
      shore: true,
      landUnits: 7,
      hostileNear: 0,
    };
    expect(coastFleetWantedV7(base)).toBe(2);
    expect(coastFleetWantedV7({ ...base, landUnits: 30 })).toBe(3);
    expect(coastFleetWantedV7({ ...base, landUnits: 2 })).toBe(1);
    expect(coastFleetWantedV7({ ...base, landUnits: 1 })).toBe(0);
    expect(coastFleetWantedV7({ ...base, shore: false })).toBe(1);
    expect(coastFleetWantedV7({ ...base, hostileNear: 2 })).toBe(3);
    expect(coastFleetWantedV7({ ...base, hostileNear: 9 })).toBe(4);
    expect(coastFleetWantedV7({ ...base, due: false })).toBe(0);
  });

  it("keeps a Battleship's place in a fleet of two", () => {
    const base = {
      fleetWanted: 2,
      patrolBoats: 0,
      battleships: 0,
      submarines: 0,
      battleshipKnown: true,
      shore: true,
      offered: () => true,
    };
    expect(coastShipWantedV7(base)).toBe("PATROL_BOAT");
    expect(coastShipWantedV7({ ...base, patrolBoats: 1 })).toBe("BATTLESHIP");
    // Unaffordable today: the place waits.
    expect(
      coastShipWantedV7({
        ...base,
        patrolBoats: 1,
        offered: (role) => role === "PATROL_BOAT",
      }),
    ).toBeNull();
    expect(
      coastShipWantedV7({ ...base, patrolBoats: 1, battleships: 1 }),
    ).toBeNull();
    expect(
      coastShipWantedV7({ ...base, battleshipKnown: false, patrolBoats: 1 }),
    ).toBe("PATROL_BOAT");
  });
});

describe("the coast war's geometry", () => {
  const units = [[unit(4, 3), unit(3, 3)], ENEMY_GUARD] as const;

  it("finds the shortcut across an inlet and the shore to bombard", () => {
    const view = activeView(arena({ units }));
    expect(inspectNormalCoastV7(view)).toMatchObject({
      due: true,
      ferry: true,
      shore: true,
      research: "SHORECRAFT",
    });
    const plan = inspectNormalNavalPlanV7(view);
    expect(plan.target).toEqual(ENEMY);
    expect(plan.seaShortcut).toBe(true);
    // Transports land beside the city, not on its occupied center.
    expect(plan.landing).not.toContainEqual(ENEMY);
    expect(plan.landing).toContainEqual({ x: 7, y: 3 });
  });

  it("ferries nothing where the walk is as short", () => {
    const open = INLET.map((row, y) =>
      y >= 2 && y <= 6 ? "~.........~" : row,
    );
    const view = activeView(arena({ units, terrain: open }));
    expect(inspectNormalCoastV7(view)).toMatchObject({ ferry: false });
    expect(inspectNormalNavalPlanV7(view).active).toBe(false);
  });

  it("is a Fjords rule only", () => {
    const view = activeView(arena({ units, mapType: "CONTINENTS" }));
    expect(inspectNormalCoastV7(view)).toBeNull();
  });
});

describe("the coast war's research and Port", () => {
  const units = [[unit(4, 3), unit(3, 3)], ENEMY_GUARD] as const;

  it("researches Shorecraft and builds a Port on the inlet", () => {
    const played = turn(arena({ units, coins: 12 }));
    expect(researched(played)).toContain("SHORECRAFT");
    const port = played.find(({ command }) => command.kind === "BUILD_PORT");
    expect(port?.command).toMatchObject({ at: { x: 5 } });
  });

  it("waits through the opening rounds", () => {
    const played = turn(arena({ units, coins: 12, round: 3 }));
    expect(researched(played)).not.toContain("SHORECRAFT");
    expect(builtPorts(played)).toBe(0);
  });

  it("pays for a defender first with an enemy beside the center", () => {
    const state = arena({
      units: [[unit(4, 3)], [...ENEMY_GUARD, unit(3, 3)]],
      coins: 8,
    });
    expect(inspectNormalCoastV7(activeView(state))?.research).toBe(
      "SHORECRAFT",
    );
    expect(researched(turn(state))).not.toContain("SHORECRAFT");
  });
});

describe("the coast war's fleet", () => {
  it("launches a Patrol Boat at its dock", () => {
    const state = arena({
      units: [[unit(4, 3), unit(2, 8, "FIGHTER", 1)], ENEMY_GUARD],
      cities: [HOME, SOUTH],
      technologies: [SEA, []],
      port: true,
      coins: 8,
    });
    expect(inspectNormalCoastV7(activeView(state))?.fleetWanted).toBe(1);
    expect(shipsTrained(turn(state))).toEqual(["PATROL_BOAT"]);
  });

  it("launches no ship beyond its fleet", () => {
    const state = arena({
      units: [
        [unit(4, 3), unit(2, 8, "FIGHTER", 1), unit(5, 5, "PATROL_BOAT", 1)],
        ENEMY_GUARD,
      ],
      cities: [HOME, SOUTH],
      technologies: [SEA, []],
      port: true,
      coins: 20,
    });
    expect(shipsTrained(turn(state))).toEqual([]);
  });

  it("bombards a city across the inlet from the water", () => {
    const state = arena({
      units: [[unit(4, 3), unit(5, 4, "BATTLESHIP")], ENEMY_GUARD],
      technologies: [GUNS, []],
      port: true,
    });
    expect(turn(state).map((item) => item.command)).toContainEqual(
      expect.objectContaining({ kind: "ATTACK" }),
    );
  });

  it("sails a siege ship to a firing position", () => {
    const start = { x: 1, y: 0 };
    const state = arena({
      units: [[unit(4, 3), unit(start.x, start.y, "BATTLESHIP")], ENEMY_GUARD],
      technologies: [GUNS, []],
      port: true,
    });
    const to = moveOf(turn(state), start)?.to;
    expect(to).toBeDefined();
    const range = (at: CoordV7): number =>
      Math.max(Math.abs(at.x - ENEMY.x), Math.abs(at.y - ENEMY.y));
    expect(range(to as CoordV7)).toBeLessThan(range(start));
  });

  it("attacks a unit on the shore with a Patrol Boat", () => {
    const state = arena({
      units: [
        [unit(4, 3), unit(6, 3, "PATROL_BOAT")],
        [...ENEMY_GUARD, unit(7, 2, "MARKSMAN")],
      ],
      technologies: [SEA, []],
      port: true,
    });
    const target = state.units.find(
      (item) => item.at.x === 7 && item.at.y === 2,
    );
    expect(turn(state).map((item) => item.command)).toContainEqual(
      expect.objectContaining({ kind: "ATTACK", targetUnitId: target?.id }),
    );
  });

  it("answers a hostile ship: Shorecraft, a Port, and a ship at once", () => {
    const state = arena({
      units: [[unit(4, 3)], [...ENEMY_GUARD, unit(5, 1, "PATROL_BOAT")]],
      technologies: [[], SEA],
      coins: 14,
      round: 2,
    });
    expect(inspectNormalCoastV7(activeView(state))?.defend).toBe(true);
    const played = turn(state);
    expect(researched(played)).toContain("SHORECRAFT");
    expect(builtPorts(played)).toBeGreaterThan(0);
    expect(shipsTrained(played)).toContain("PATROL_BOAT");
  });

  it("closes with a hostile ship in the inlet", () => {
    const start = { x: 6, y: 6 };
    const state = arena({
      units: [
        [unit(4, 3), unit(start.x, start.y, "PATROL_BOAT")],
        [...ENEMY_GUARD, unit(5, 1, "PATROL_BOAT")],
      ],
      technologies: [SEA, SEA],
      port: true,
    });
    expect(moveOf(turn(state), start)?.to?.y).toBeLessThan(start.y);
  });

  it("leaves a dock that units are waiting to board at", () => {
    const state = arena({
      units: [
        [unit(4, 3), unit(PORT.x, PORT.y, "PATROL_BOAT"), unit(4, 4)],
        [unit(8, 8)],
      ],
      technologies: [SEA, []],
      port: true,
    });
    const to = moveOf(turn(state), PORT)?.to;
    expect(to).toBeDefined();
    expect(to).not.toEqual(PORT);
  });
});

describe("the coast war's crossing", () => {
  const fleet = { technologies: [SEA, []] as const, port: true };
  const farEnemy = [unit(8, 8)];

  it("boards at the Port when the way by sea is much shorter", () => {
    const state = arena({
      ...fleet,
      units: [[unit(4, 3), unit(4, 4)], farEnemy],
    });
    expect(moveOf(turn(state), { x: 4, y: 4 })?.to).toEqual(PORT);
  });

  it("boards at a Shipyard as at a Port", () => {
    // A warship already afloat: the fleet is full, so the dock stays free.
    const state = shipyard(
      arena({
        technologies: [GUNS, []],
        port: true,
        coins: 6,
        units: [[unit(4, 3), unit(4, 4), unit(5, 1, "PATROL_BOAT")], farEnemy],
      }),
    );
    expect(moveOf(turn(state), { x: 4, y: 4 })?.to).toEqual(PORT);
  });

  it("keeps the garrison home with an enemy about", () => {
    const state = arena({
      ...fleet,
      units: [[unit(4, 3)], ENEMY_GUARD],
    });
    expect(moveOf(turn(state), HOME)?.to).not.toEqual(PORT);
  });

  it("sails across and lands beside the enemy city", () => {
    const afloat = { x: 5, y: 4 };
    const state = embark(
      arena({ ...fleet, units: [[unit(4, 3), unit(4, 4)], farEnemy] }),
      { x: 4, y: 4 },
      afloat,
    );
    const played = turn(state);
    const landed = played.find(({ command }) => command.kind === "DISEMBARK");
    expect(landed).toBeDefined();
    const at = (landed?.command as { at: CoordV7 }).at;
    expect(Math.abs(at.x - ENEMY.x)).toBeLessThanOrEqual(1);
    expect(Math.abs(at.y - ENEMY.y)).toBeLessThanOrEqual(2);
  });

  it("marches on after landing, without boarding back", () => {
    const at = { x: 7, y: 4 };
    const state = arena({
      ...fleet,
      units: [[unit(4, 3), unit(at.x, at.y)], farEnemy],
    });
    const to = moveOf(turn(state), at)?.to;
    expect(to).toBeDefined();
    expect(onWater(to as CoordV7)).toBe(false);
  });

  it("walks where the walk is as good", () => {
    const at = { x: 4, y: 8 };
    const state = arena({
      ...fleet,
      units: [[unit(4, 3), unit(at.x, at.y)], farEnemy],
    });
    const to = moveOf(turn(state), at)?.to;
    expect(to?.x).toBeGreaterThan(at.x);
    expect(onWater(to as CoordV7)).toBe(false);
  });

  it("marches round the inlet from its bank when it has no Port", () => {
    // A unit far from home, on the bank across from the enemy city.
    const at = { x: 4, y: 2 };
    const state = arena({
      units: [[unit(2, 8), unit(at.x, at.y)], farEnemy],
      cities: [SOUTH],
    });
    const to = moveOf(turn(state), at)?.to;
    expect(to?.y).toBeGreaterThan(at.y);
  });

  it("marches instead of waiting while no ship answers a warship", () => {
    const at = { x: 4, y: 4 };
    const state = arena({
      ...fleet,
      technologies: [SEA, SEA],
      units: [
        [unit(4, 3), unit(at.x, at.y), unit(3, 3), unit(2, 3)],
        [...farEnemy, unit(5, 1, "PATROL_BOAT")],
      ],
    });
    const played = turn(state);
    expect(played.some((item) => item.to !== null && onWater(item.to))).toBe(
      false,
    );
    expect(moveOf(played, at)?.to?.y).toBeGreaterThan(at.y);
  });
});

/**
 * A generated Fjords map in a mid-game shape: each seat holds its capital
 * and the two villages nearest to it, a unit on each center and one beside
 * it, the whole board explored.
 */
function generatedFjords(seed: number): GameStateV7 {
  const setup: MatchSetupV7 = {
    ...navalArenaSetupV7(["ORIGINAL", "UNDEAD"]),
    seed,
    width: 14,
    height: 14,
    mapType: "FJORDS",
  };
  const generated = generateInitialMapV7(setup);
  if (!generated.ok) throw new Error("no map");
  const { board, capitals, villages } = generated.map;
  const terrain = Array.from({ length: 14 }, (_, y) =>
    board.tiles
      .slice(y * 14, y * 14 + 14)
      .map((tile) =>
        tile.biome === null
          ? "~"
          : tile.terrain === "FOREST"
            ? "f"
            : tile.terrain === "MOUNTAIN"
              ? "^"
              : ".",
      )
      .join(""),
  );
  const steps = (a: CoordV7, b: CoordV7): number =>
    Math.max(Math.abs(a.x - b.x), Math.abs(a.y - b.y));
  const free = [...villages];
  const owned: CoordV7[][] = capitals.map((capital) => [capital]);
  for (let pick = 0; pick < 2; pick += 1)
    for (const [seat, capital] of capitals.entries()) {
      free.sort((a, b) => steps(a, capital) - steps(b, capital));
      const village = free.shift();
      if (village !== undefined) owned[seat]?.push(village);
    }
  const taken = new Set(
    [...owned.flat(), ...free].map((at) => `${at.x},${at.y}`),
  );
  const beside = (center: CoordV7): CoordV7 => {
    for (let dy = -1; dy <= 1; dy += 1)
      for (let dx = -1; dx <= 1; dx += 1) {
        const at = { x: center.x + dx, y: center.y + dy };
        const ground = terrain[at.y]?.[at.x];
        if (
          (ground === "." || ground === "f") &&
          !taken.has(`${at.x},${at.y}`)
        ) {
          taken.add(`${at.x},${at.y}`);
          return at;
        }
      }
    throw new Error("no free tile");
  };
  const built = buildMissionStateV7(
    {
      id: "COAST_GENERATED",
      revision: 1,
      hidden: true,
      size: 14,
      seed: 1,
      terrain,
      resources: terrain.map(() => ".".repeat(14)),
      biome: "PLAINS",
      villages: free,
      improvements: [],
      aiMode: "RIVAL",
      seats: ([0, 1] as const).map((seat) => ({
        faction: seat === 0 ? ("ORIGINAL" as const) : ("UNDEAD" as const),
        coins: 30,
        technologies: [],
        cities: (owned[seat] ?? []).map((at) => ({
          at,
          level: 1,
          rewards: [],
        })),
        units: (owned[seat] ?? []).flatMap((at, home) => [
          { role: "FIGHTER" as const, at, home },
          { role: "FIGHTER" as const, at: beside(at), home },
        ]),
        reveal: { radius: 0, rects: [{ x0: 0, y0: 0, x1: 13, y1: 13 }] },
      })),
      forbiddenTechnologies: [],
      objective: { kind: "DOMINATION" },
    },
    setup,
  );
  const started = createPlayableGameFromMapStateV7({
    ok: true,
    state: built,
    mapAttempt: 1,
  });
  if (!started.ok) throw new Error("the generated state did not start");
  return { ...started.state, round: 8 };
}

describe("the coast war on generated Fjords maps", () => {
  for (const seed of [1, 2, 3])
    it(`takes to the sea in one turn on seed ${seed}`, () => {
      const state = generatedFjords(seed);
      expect(inspectNormalCoastV7(activeView(state))).toMatchObject({
        due: true,
        shore: true,
        research: "SHORECRAFT",
      });
      const played = turn(state);
      expect(researched(played)).toContain("SHORECRAFT");
      expect(builtPorts(played)).toBeGreaterThan(0);
    });
});
