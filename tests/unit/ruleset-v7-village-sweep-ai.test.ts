import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  inspectNormalTacticalFactsV7,
  type NormalAiDecisionV7,
} from "../../src/ai/v7";
import {
  claimVillageRoomV7,
  explorationSurveyV7,
  villageRoomV7,
  villageSweepV7,
  VILLAGE_ROOM_GRID_VALUE_V7,
  VILLAGE_ROOM_RADIUS_V7,
  VILLAGE_ROOM_RING_VALUE_V7,
  type ExplorationFactsV7,
} from "../../src/ai/v7-exploration";
import {
  RULESET_7_ID,
  effectiveRoleRuleV7,
  unitId,
  viewForV7,
  type CityStateV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type MatchSetupV7,
  type PlayerViewV7,
  type TechnologyIdV7,
  type UnitRoleIdV7,
  type UnitStateV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import { revision15PlayableGameV7 } from "../fixtures/v7-revision13-map";

/**
 * The search for the free villages near home (`pulp_wars-r7sq`,
 * `villageRoomV7` and `villageSweepV7` in `src/ai/v7-exploration.ts`) on small
 * hand-built states with fog. No test plays a match.
 *
 * The board is the one of `ruleset-v7-exploration-ai.test.ts`: seed-2
 * DRY_LAND 11 x 11, all Grass, seat 0's capital at (2, 8), seat 1's at (2, 2).
 */
const HOME = { x: 2, y: 8 } as const;
const SIZE = 11;
/** A village site of the board, three tiles north of the capital. */
const VILLAGE = { x: 2, y: 5 } as const;

const READY: UnitStateV7["activation"] = {
  moved: false,
  movedPathLength: 0,
  attacked: false,
  attacksUsed: 0,
  tendedThisTurn: false,
  inspired: false,
  overrunActive: false,
  escapeAvailable: false,
  recovered: false,
  captured: false,
  handled: false,
  specialActed: false,
};

interface Piece {
  readonly seat: number;
  readonly role: UnitRoleIdV7;
  readonly at: CoordV7;
}

interface Arena {
  readonly pieces: readonly Piece[];
  /** Tiles seat 0 has not explored. */
  readonly fog: readonly CoordV7[];
  /** Villages kept (the board's four are removed otherwise). */
  readonly villages?: readonly CoordV7[];
  readonly mountains?: readonly CoordV7[];
  /** Technologies seat 0 has besides its starting ones. */
  readonly techs?: readonly TechnologyIdV7[];
  readonly factions?: readonly [FactionIdV7, FactionIdV7];
}

const ALL = block({ x: 0, y: 0 }, { x: 10, y: 10 });
/** Everything but the five by five tiles a capital starts with. */
const START_FOG = ALL.filter((at) => distance(at, HOME) > 2);

describe("ruleset-7 Normal AI looks for villages near home (pulp_wars-r7sq)", () => {
  it("knows where no village can stand", () => {
    const state = arena({ pieces: [], fog: START_FOG });
    const room = roomOf(state);
    const worth = (x: number, y: number): number =>
      required(room[y * SIZE + x]);
    // The ring three tiles from the capital, the nearest a village may be.
    expect(worth(5, 8)).toBe(
      VILLAGE_ROOM_RING_VALUE_V7 * (VILLAGE_ROOM_RADIUS_V7 + 1 - 3),
    );
    expect(worth(6, 8)).toBe(VILLAGE_ROOM_RADIUS_V7 + 1 - 4);
    // Explored land, the edge of the board, and land too far from home.
    expect(worth(4, 8)).toBe(0);
    expect(worth(5, 10)).toBe(0);
    expect(worth(9, 8)).toBe(0);
    // A village seen at (2, 5) clears the two tiles all round it.
    const seen = roomOf(
      arena({
        pieces: [],
        fog: START_FOG.filter((at) => !same(at, VILLAGE)),
        villages: [VILLAGE],
      }),
    );
    for (const at of ALL)
      if (distance(at, VILLAGE) <= 2) expect(seen[at.y * SIZE + at.x]).toBe(0);
  });

  it("counts in threes from the villages it knows", () => {
    const room = roomOf(
      arena({
        pieces: [],
        fog: START_FOG.filter((at) => !same(at, VILLAGE)),
        villages: [VILLAGE],
      }),
    );
    const worth = (x: number, y: number): number =>
      required(room[y * SIZE + x]);
    // Three tiles east of it is on its grid, the tile south of that is not.
    const { x, y } = VILLAGE;
    expect(worth(x + 3, y + 1)).toBeGreaterThan(0);
    expect(worth(x + 3, y)).toBe(
      VILLAGE_ROOM_GRID_VALUE_V7 * worth(x + 3, y + 1),
    );
  });

  it("walks to land that can hold a village, not to the darkest corner", () => {
    // West: the edge column, nine unexplored tiles where no village stands.
    // East: three unexplored tiles, one of them free for a village.
    const state = arena({
      pieces: [{ seat: 0, role: "FIGHTER", at: { x: 3, y: 5 } }],
      fog: [
        ...block({ x: 0, y: 3 }, { x: 0, y: 10 }),
        ...block({ x: 6, y: 4 }, { x: 6, y: 6 }),
      ],
    });
    const scout = unitAt(state, { x: 3, y: 5 });
    expect(required(jobOf(state, scout.id))).toMatchObject({
      job: "EXPLORE",
      safe: true,
    });
    expect(bestMove(decide(state), scout.id).x).toBe(4);
  });

  it("does not send two units to the same side", () => {
    const state = arena({
      pieces: [
        { seat: 0, role: "FIGHTER", at: { x: 3, y: 7 } },
        { seat: 0, role: "FIGHTER", at: { x: 3, y: 8 } },
      ],
      fog: START_FOG,
    });
    const view = viewFor(state);
    const survey = explorationSurveyV7(view, factsFor(view));
    const room = villageRoomV7(view, [HOME]);
    const [one, two] = view.units;
    const first = required(villageSweepV7(view, survey, required(one), room));
    claimVillageRoomV7(view, required(one), room, first.stops);
    const second = required(villageSweepV7(view, survey, required(two), room));
    // Nothing the first one sees counts for the second.
    for (const stop of first.stops)
      for (const at of ALL)
        if (distance(at, coordOf(stop)) <= 1)
          expect(room[at.y * SIZE + at.x]).toBe(0);
    expect(second.at).not.toEqual(first.at);
    const goals = state.units.map((unit) => required(jobOf(state, unit.id)).at);
    expect(goals[0]).not.toEqual(goals[1]);
  });

  it("lets the scout take the village it stands next to", () => {
    const NEXT = { x: 3, y: 6 } as const;
    // The older unit is the first scout of the exploration plan: it used to
    // walk on, and the younger one came for the village from the capital.
    const state = arena({
      pieces: [
        { seat: 0, role: "FIGHTER", at: NEXT },
        { seat: 0, role: "FIGHTER", at: { x: 3, y: 8 } },
      ],
      fog: START_FOG.filter((at) => distance(at, NEXT) > 1),
      villages: [VILLAGE],
    });
    const older = unitAt(state, NEXT);
    const younger = unitAt(state, { x: 3, y: 8 });
    expect(required(jobOf(state, older.id))).toMatchObject({
      job: "VILLAGE",
      at: VILLAGE,
    });
    expect(required(jobOf(state, younger.id)).job).toBe("EXPLORE");
  });

  it("keeps the garrison of a threatened city at home", () => {
    const fog = START_FOG.filter((at) => distance(at, { x: 4, y: 6 }) > 1);
    const calm = arena({
      pieces: [{ seat: 0, role: "FIGHTER", at: HOME }],
      fog,
    });
    const garrison = unitAt(calm, HOME);
    expect(required(jobOf(calm, garrison.id)).job).toBe("EXPLORE");
    const threatened = arena({
      pieces: [
        { seat: 0, role: "FIGHTER", at: HOME },
        { seat: 1, role: "FIGHTER", at: { x: 4, y: 6 } },
      ],
      fog,
    });
    expect(jobOf(threatened, garrison.id)?.job).not.toBe("EXPLORE");
  });

  it("keeps out of a visible enemy's reach", () => {
    const enemy = { x: 6, y: 8 } as const;
    const state = arena({
      pieces: [
        { seat: 0, role: "FIGHTER", at: { x: 3, y: 7 } },
        { seat: 1, role: "FIGHTER", at: enemy },
      ],
      fog: START_FOG.filter((at) => distance(at, enemy) > 0),
    });
    const view = viewFor(state);
    const sweep = required(
      villageSweepV7(
        view,
        explorationSurveyV7(view, factsFor(view)),
        required(view.units.find((unit) => unit.ownerId === view.viewer.id)),
        villageRoomV7(view, [HOME]),
      ),
    );
    for (const stop of sweep.stops)
      expect(distance(coordOf(stop), enemy)).toBeGreaterThan(2);
  });

  it("walks on to the next stretch when there is nothing beside it", () => {
    // Everything west of column 8 is explored; the scout is five tiles off.
    const state = arena({
      pieces: [{ seat: 0, role: "FIGHTER", at: { x: 2, y: 7 } }],
      fog: block({ x: 8, y: 6 }, { x: 8, y: 9 }),
    });
    const scout = unitAt(state, { x: 2, y: 7 });
    expect(required(jobOf(state, scout.id)).at.x).toBe(7);
    // With all of it explored there is no sweep.
    const done = arena({
      pieces: [{ seat: 0, role: "FIGHTER", at: { x: 2, y: 7 } }],
      fog: [],
    });
    const view = viewFor(done);
    expect(
      villageSweepV7(
        view,
        explorationSurveyV7(view, factsFor(view)),
        required(view.units[0]),
        villageRoomV7(view, [HOME]),
      ),
    ).toBeNull();
  });
});

function roomOf(state: GameStateV7): Int32Array {
  return villageRoomV7(viewFor(state), [HOME]);
}

function coordOf(index: number): CoordV7 {
  return { x: index % SIZE, y: Math.floor(index / SIZE) };
}

function factsFor(view: PlayerViewV7): ExplorationFactsV7 {
  return {
    isHostile: (ownerId) => ownerId !== view.viewer.id,
    confine: null,
  };
}

function setup(factions: readonly [FactionIdV7, FactionIdV7]): MatchSetupV7 {
  return {
    rulesetId: RULESET_7_ID,
    seed: 2,
    width: SIZE,
    height: SIZE,
    aiCount: 1,
    aiDifficulty: "NORMAL",
    aiMode: "RIVAL",
    humanColor: "CORAL",
    factions: [...factions],
    allowDuplicateFactions: true,
    mapType: "DRY_LAND",
    mapGenerationRevision: "REGIONAL_BIOMES_NAVAL_V4",
    curiosities: false,
  };
}

/** The flattened seed-2 board with seat 0 active and the given pieces. */
function arena(options: Arena): GameStateV7 {
  const base = revision15PlayableGameV7(
    setup(options.factions ?? ["ORIGINAL", "ORIGINAL"]),
  ).state;
  const seat = (index: number) =>
    required(base.players.find((player) => player.seat === index));
  let nextEntityId = base.nextEntityId;
  const units = options.pieces.map((piece): UnitStateV7 => {
    const owner = seat(piece.seat);
    const rule = effectiveRoleRuleV7(piece.role, owner.faction);
    const id = unitId(nextEntityId);
    nextEntityId += 1;
    return {
      id,
      ownerId: owner.id,
      homeCityId:
        base.cities.find((city) => city.ownerId === owner.id)?.id ?? null,
      role: piece.role,
      form: "LAND",
      at: piece.at,
      hp: rule.maxHp,
      maxHp: rule.maxHp,
      kills: 0,
      veteran: false,
      captureEligible: false,
      activation: READY,
    };
  });
  const every: CoordV7[] = [];
  for (let y = 0; y < SIZE; y += 1)
    for (let x = 0; x < SIZE; x += 1) every.push({ x, y });
  const mountains = options.mountains ?? [];
  const villages = options.villages ?? [];
  const mountain = required(
    base.board.tiles.find(
      (tile) => tile.terrain === "MOUNTAIN" && tile.resource === null,
    ),
  );
  const fog = options.fog;
  return checkedV7({
    ...base,
    nextEntityId,
    activeSeatIndex: base.turnOrder.indexOf(seat(0).id),
    players: base.players.map((player) => ({
      ...player,
      researchedTechs:
        player.seat === 0
          ? [...player.researchedTechs, ...(options.techs ?? [])]
          : player.researchedTechs,
      coins: 0,
      explored:
        player.seat === 0
          ? every.filter((at) => !fog.some((hidden) => same(hidden, at)))
          : every,
    })),
    cities: base.cities.map((city): CityStateV7 => ({
      ...city,
      cityActionAvailable: false,
    })),
    units,
    treasureChests: [],
    board: {
      ...base.board,
      tiles: base.board.tiles.map((tile) => {
        const plain = {
          biome: tile.biome ?? ("PLAINS" as const),
          resource: null,
          improvement: null,
          road: false,
          fieldDefense: false,
        };
        if (mountains.some((at) => same(at, tile.at)))
          return {
            ...mountain,
            at: tile.at,
            territoryCityId: tile.territoryCityId,
          };
        if (tile.site === "VILLAGE")
          return villages.some((at) => same(at, tile.at))
            ? tile
            : { ...tile, ...plain, terrain: "GRASS" as const, site: null };
        return tile.site === null
          ? { ...tile, ...plain, terrain: "GRASS" as const }
          : tile;
      }),
    },
  });
}

/** Every tile of the rectangle from `from` to `to`, both included. */
function block(from: CoordV7, to: CoordV7): CoordV7[] {
  const result: CoordV7[] = [];
  for (let y = from.y; y <= to.y; y += 1)
    for (let x = from.x; x <= to.x; x += 1) result.push({ x, y });
  return result;
}

function viewFor(state: GameStateV7): PlayerViewV7 {
  return viewForV7(state, required(state.turnOrder[state.activeSeatIndex]));
}

function decide(state: GameStateV7): NormalAiDecisionV7 {
  return chooseNormalCommandV7(viewFor(state));
}

function jobOf(state: GameStateV7, id: UnitStateV7["id"]) {
  return inspectNormalTacticalFactsV7(viewFor(state)).campaign.assignments.find(
    (item) => item.unitId === id,
  );
}

/** The end tile of the policy's best Move for the unit. */
function bestMove(
  decision: NormalAiDecisionV7,
  id: UnitStateV7["id"],
): CoordV7 {
  return required(movesOf(decision, id)[0]);
}

/** The end tiles of every Move the policy considers for the unit. */
function movesOf(
  decision: NormalAiDecisionV7,
  id: UnitStateV7["id"],
): CoordV7[] {
  return decision.candidates.flatMap((candidate) =>
    candidate.command.kind === "MOVE" &&
    candidate.command.unitId === id &&
    candidate.score.priority >= 0
      ? [required(candidate.command.path.at(-1))]
      : [],
  );
}

function unitAt(state: GameStateV7, at: CoordV7): UnitStateV7 {
  return required(state.units.find((unit) => same(unit.at, at)));
}

function required<T>(value: T | undefined | null): T {
  if (value === undefined || value === null)
    throw new Error("fixture value missing");
  return value;
}

function same(left: CoordV7, right: CoordV7): boolean {
  return left.x === right.x && left.y === right.y;
}

function distance(left: CoordV7, right: CoordV7): number {
  return Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));
}
