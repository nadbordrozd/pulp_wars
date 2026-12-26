import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  inspectNormalArmyV7,
  inspectNormalTacticalFactsV7,
} from "../../src/ai/v7";
import {
  mountainsHoldUpV7,
  WAY_CLOSED_V7,
  WAY_MOUNTAIN_V7,
  WAY_OPEN_V7,
  wayStepsV7,
  wayStraightV7,
  type WayBoardV7,
} from "../../src/ai/v7-ways";
import {
  applyCommandV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import { seatIdV7, type GoblinPieceV7 } from "../fixtures/v7-goblin-arena";
import {
  at,
  fieldV7,
  mountainV7,
  patchTileV7,
  patchUnitV7,
} from "../fixtures/v7-revision20";

/**
 * `pulp_wars-3s1c`: allied armies that reach the enemy
 * (docs/architecture/NORMAL_AI.md, "Allies that arrive").
 *
 * Boards (tests/fixtures/v7-goblin-arena.ts, open Grass): three seats on
 * 14 x 14, capitals (2, 2) seat 0 (the player), (11, 11) seat 1 and
 * (11, 2) seat 2, Cooperative. A wall of water or Mountains on x = 6
 * leaves the gaps a test asks for.
 */

const HUMANS3: readonly FactionIdV7[] = ["ORIGINAL", "ORIGINAL", "ORIGINAL"];

function board(
  pieces: readonly GoblinPieceV7[],
  techs: readonly TechnologyIdV7[] = ["DRILL"],
): GameStateV7 {
  return fieldV7(pieces, {
    factions: HUMANS3,
    aiMode: "COOPERATIVE",
    coins: 0,
    activeSeat: 1,
    techs: { 0: ["DRILL"], 1: techs, 2: ["DRILL"] },
  });
}

/** No village: the plans of these scenes are about the march alone. */
function noVillages(state: GameStateV7): GameStateV7 {
  for (const tile of state.board.tiles)
    if (tile.site === "VILLAGE")
      state = patchTileV7(state, tile.at, { site: null });
  return state;
}

/** x = 6 closed by `kind` but for the rows of `gaps`. */
function wall(
  state: GameStateV7,
  kind: "WATER" | "MOUNTAIN",
  gaps: readonly number[],
): GameStateV7 {
  for (let y = 0; y < 14; y += 1) {
    if (gaps.includes(y)) continue;
    state =
      kind === "MOUNTAIN"
        ? mountainV7(state, at(6, y))
        : patchTileV7(state, at(6, y), {
            biome: null,
            terrain: "SHALLOW_WATER",
          });
  }
  return state;
}

const fighters = (
  seat: number,
  ...where: readonly CoordV7[]
): GoblinPieceV7[] =>
  where.map((place) => ({ seat, role: "FIGHTER", at: place }));

const view = (state: GameStateV7) => viewForV7(state, seatIdV7(state, 1));

const unitOn = (state: GameStateV7, where: CoordV7) => {
  const unit = state.units.find(
    (candidate) => candidate.at.x === where.x && candidate.at.y === where.y,
  );
  if (unit === undefined) throw new Error("no unit");
  return unit;
};

/** The ends of the Moves the policy offers the unit on `where`. */
const movesOf = (state: GameStateV7, where: CoordV7): string[] =>
  chooseNormalCommandV7(view(state)).candidates.flatMap(({ command }) =>
    command.kind === "MOVE" && command.unitId === unitOn(state, where).id
      ? [`${command.path.at(-1)?.x},${command.path.at(-1)?.y}`]
      : [],
  );

const make = (rows: readonly string[]): WayBoardV7 => ({
  width: rows[0]?.length ?? 0,
  height: rows.length,
  kinds: Uint8Array.from(
    [...rows.join("")].map((sign) =>
      sign === "."
        ? WAY_OPEN_V7
        : sign === "^"
          ? WAY_MOUNTAIN_V7
          : WAY_CLOSED_V7,
    ),
  ),
});

describe("pulp_wars-3s1c: the ways on foot", () => {
  const held = (
    map: WayBoardV7,
    from: CoordV7,
    taken: readonly CoordV7[] = [],
  ): boolean =>
    mountainsHoldUpV7({
      board: map,
      at: from,
      onFoot: wayStepsV7(map, [at(0, 0)], WAY_OPEN_V7),
      overMountains: wayStepsV7(map, [at(0, 0)], WAY_OPEN_V7 | WAY_MOUNTAIN_V7),
      taken: new Set(taken.map((tile) => tile.y * map.width + tile.x)),
    });

  it("counts the steps round water, and none where no way leads", () => {
    const lake = make([".=.", ".=.", "..."]);
    expect(wayStepsV7(lake, [at(0, 0)], WAY_OPEN_V7)[2]).toBe(4);
    const shut = make([".=.", ".=.", ".=."]);
    expect(wayStepsV7(shut, [at(0, 0)], WAY_OPEN_V7)[2]).toBe(-1);
  });

  it("Mountains hold up a unit with no way round, or a much longer one", () => {
    expect(held(make([".^...", ".^...", ".^..."]), at(3, 1))).toBe(true);
    expect(held(make([".^...", ".^...", "....."]), at(3, 1))).toBe(false);
    // Water, not a Mountain, is no matter for Engineering.
    expect(held(make([".=...", ".=...", ".=..."]), at(3, 1))).toBe(false);
  });

  it("and a unit queued behind a friendly one beside a Mountain", () => {
    const neck = make([".....", "=^^==", "====="]);
    expect(held(neck, at(4, 0))).toBe(false);
    expect(held(neck, at(4, 0), [at(3, 0)])).toBe(false);
    const wide = make([".....", ".^^^.", "====="]);
    expect(held(wide, at(4, 0), [at(3, 0)])).toBe(true);
  });
});

describe("pulp_wars-3s1c: the straight walk needs no search", () => {
  it("is open exactly as far as its tiles are", () => {
    const map = make(["..=..", ".....", ".^..."]);
    expect(wayStraightV7(map, at(0, 0), at(4, 1), WAY_OPEN_V7)).toBe(true);
    expect(wayStraightV7(map, at(0, 0), at(4, 0), WAY_OPEN_V7)).toBe(false);
    // The end may be of any kind, and so may the tile it starts from.
    expect(wayStraightV7(map, at(0, 1), at(1, 2), WAY_OPEN_V7)).toBe(true);
    expect(wayStraightV7(map, at(1, 2), at(1, 2), WAY_OPEN_V7)).toBe(true);
    expect(wayStraightV7(map, at(0, 2), at(3, 2), WAY_OPEN_V7)).toBe(false);
  });
});

describe("pulp_wars-3s1c: Engineering opens the way", () => {
  const ARMY = [at(9, 9), at(10, 9), at(9, 10), at(10, 12)];
  const target = (state: GameStateV7) =>
    inspectNormalArmyV7(view(state)).research?.tech;

  it("an army that Mountains shut in researches it", () => {
    const open = noVillages(board(fighters(1, ...ARMY)));
    const shut = wall(open, "MOUNTAIN", []);
    const chain: readonly (string | undefined)[] = ["ENGINEERING", "GATHERING"];
    expect(chain).toContain(target(shut));
    expect(target(open)).not.toBe(target(shut));
  });

  it("not one that water shuts in, or with a way through near by", () => {
    const open = noVillages(board(fighters(1, ...ARMY)));
    expect(target(wall(open, "WATER", []))).toBe(target(open));
    expect(target(wall(open, "MOUNTAIN", [6, 7]))).toBe(target(open));
  });
});

describe("pulp_wars-3s1c: a unit across the water is not in the battle", () => {
  it("it takes no part in the position and walks round", () => {
    // The player's Fighter on (4, 7), seat 1's on (8, 7) across the water
    // of x = 6; the one way round is the row 0.
    const state = wall(
      noVillages(board([...fighters(1, at(8, 7)), ...fighters(0, at(4, 7))])),
      "WATER",
      [0],
    );
    const army = inspectNormalArmyV7(view(state));
    expect(army.modes.map((entry) => entry.mode)).not.toContain("COMMIT");
    expect(army.positions.flatMap((entry) => entry.ownIds)).toEqual([]);
    // Every Move it is offered leads north, to the way round.
    const ends = movesOf(state, at(8, 7));
    expect(ends.length).toBeGreaterThan(0);
    for (const end of ends) expect(end.endsWith(",6")).toBe(true);
  });
});

describe("pulp_wars-3s1c: the march goes round standing allies", () => {
  it("an ally in the near gap sends the unit to the free one", () => {
    const scene = (ally: readonly CoordV7[]): GameStateV7 =>
      wall(
        noVillages(board([...fighters(1, at(8, 6)), ...fighters(2, ...ally)])),
        "WATER",
        [5, 7],
      );
    const steps = (state: GameStateV7): string[] => movesOf(state, at(8, 6));
    expect(steps(scene([]))).toContain("7,5");
    // The ally on (6, 5) stands in the gap nearer to the player's capital.
    expect(steps(scene([at(6, 5)]))).toContain("7,7");
  });
});

describe("pulp_wars-3s1c: a crushing seat's unit with no way to the city", () => {
  it("takes a village; with a way, all of them march", () => {
    const open = board(
      fighters(1, at(12, 6), at(9, 9), at(10, 9), at(9, 10), at(4, 9)),
    );
    const jobs = (state: GameStateV7): ReadonlySet<string> =>
      new Set(
        inspectNormalTacticalFactsV7(view(state)).campaign.assignments.map(
          (entry) => entry.job,
        ),
      );
    expect(jobs(open)).toEqual(new Set(["ATTACK"]));
    // The Fighter on (4, 9) is across: the seat still marches on the city.
    // Free villages on (8, 2), (8, 5) and (11, 5), this side of the water.
    expect(jobs(wall(open, "WATER", []))).toContain("VILLAGE");
  });
});

describe("pulp_wars-3s1c: no Port under an ally in the water", () => {
  const PORT = at(12, 11);
  /** Seat 1's shore, with an allied Ice Folk Guard (a Walrus) or nobody on it. */
  const shore = (swimmer: boolean): GameStateV7 =>
    patchTileV7(
      fieldV7(swimmer ? [{ seat: 2, role: "GUARD", at: at(13, 12) }] : [], {
        factions: ["ORIGINAL", "ORIGINAL", "ICE_FOLK"],
        aiMode: "COOPERATIVE",
        coins: 40,
        activeSeat: 1,
        techs: { 1: ["GATHERING", "SHORECRAFT"] },
      }),
      PORT,
      { biome: null, terrain: "SHALLOW_WATER" },
    );
  const ports = (state: GameStateV7): number =>
    chooseNormalCommandV7(view(state)).candidates.filter(
      ({ command }) => command.kind === "BUILD_PORT",
    ).length;

  // `pulp_wars-h8v2`: a dock is never built under a swimmer, so it is not on
  // offer there, to the AI or to a person.
  it("is not offered there, and refused as an invalid tile", () => {
    expect(ports(shore(false))).toBe(1);
    const taken = patchUnitV7(shore(true), at(13, 12), { at: PORT });
    const port = { kind: "BUILD_PORT", at: PORT } as const;
    expect(queryPlayerCommandsV7(view(shore(false)))).toContainEqual(port);
    expect(queryPlayerCommandsV7(view(taken))).not.toContainEqual(port);
    expect(applyCommandV7(taken, seatIdV7(taken, 1), port)).toMatchObject({
      accepted: false,
      error: { code: "INVALID_TILE" },
    });
    expect(ports(taken)).toBe(0);
  });

  it("is built under an allied flyer: only a swimmer is in its way", () => {
    const over = patchUnitV7(
      patchTileV7(
        fieldV7([{ seat: 2, role: "RAIDER", at: at(13, 12) }], {
          factions: ["ORIGINAL", "ORIGINAL", "DWARF"],
          aiMode: "COOPERATIVE",
          coins: 40,
          activeSeat: 1,
          techs: { 1: ["GATHERING", "SHORECRAFT"] },
        }),
        PORT,
        { biome: null, terrain: "SHALLOW_WATER" },
      ),
      at(13, 12),
      { at: PORT },
    );
    const port = { kind: "BUILD_PORT", at: PORT } as const;
    expect(queryPlayerCommandsV7(view(over))).toContainEqual(port);
    expect(applyCommandV7(over, seatIdV7(over, 1), port).accepted).toBe(true);
  });
});
