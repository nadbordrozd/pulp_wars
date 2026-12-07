import { describe, expect, it } from "vitest";
import {
  campaignPlanForPolicyV7,
  type CampaignFactsV7,
} from "../../src/ai/v7-campaign";
import { explorationSurveyV7 } from "../../src/ai/v7-exploration";
import {
  chooseNormalCommandV7,
  chooseNormalTurnCommandV7,
  inspectNormalTacticalFactsV7,
} from "../../src/ai/v7";
import {
  missionByIdV7,
  missionMatchSetupV7,
  queryAlliedTileClosedV7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type FactionIdV7,
  type GameStateV7,
  type PlayerViewV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import {
  applyOkV7,
  seatIdV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at, fieldV7, patchTileV7 } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-9s25`: the Normal AI routes through allied land in a
 * Cooperative match (7r150, `pulp_wars-vfb0`). Its land and water route
 * sets, campaign fields, exploration frontier, chokepoint and directive
 * routes and the threat estimate's movement test close only the allied
 * tiles the engine closes (`queryAlliedTileClosedV7`): an ally's city or
 * village center in a Cooperative match, all allied territory in a match
 * with mission teams.
 *
 * Board (tests/fixtures/v7-goblin-arena.ts, three seats on 14 x 14, every
 * tile explored): seat 0 the player, capital (2, 2); seat 1 an AI, capital
 * (11, 11); seat 2 its ally, capital (11, 2), territory x 10..12, y 1..3.
 * Water leaves two landmasses, the player's (x 0..8, y 0..4) and seat 1's
 * (x 10..13, y 5..13), joined only through seat 2's territory: in by
 * (11, 4) and out by (9, 2). No match is played: each test reads one view
 * or plays a few turns of seat 1 while the others end theirs.
 */

const HUMANS3: readonly FactionIdV7[] = ["ORIGINAL", "ORIGINAL", "ORIGINAL"];
const ALLY_CAPITAL = at(11, 2);
const ALLY_LAND = [at(10, 3), at(11, 3), at(12, 3), at(10, 1), at(10, 2)];
const PLAYER_CAPITAL = at(2, 2);
const START = at(11, 6);

/** The water that leaves the ally's territory as the only land bridge. */
function moat(): CoordV7[] {
  const water: CoordV7[] = [];
  for (let y = 0; y < 14; y += 1)
    for (let x = 0; x < 14; x += 1) {
      const ring = x >= 9 && y <= 4;
      const territory = x >= 10 && x <= 12 && y >= 1 && y <= 3;
      const gate = (x === 9 && y === 2) || (x === 11 && y === 4);
      const south = y >= 5 && x <= 9;
      if ((ring && !territory && !gate) || south) water.push(at(x, y));
    }
  return water;
}

/** The moat board without villages (no errand draws a unit away). */
function bridged(
  pieces: readonly GoblinPieceV7[],
  aiMode: "COOPERATIVE" | "RIVAL" = "COOPERATIVE",
): GameStateV7 {
  const techs: Record<number, readonly TechnologyIdV7[]> = {
    0: ["DRILL"],
    1: ["DRILL"],
    2: ["DRILL"],
  };
  let state = fieldV7(pieces, {
    factions: HUMANS3,
    aiMode,
    coins: 0,
    activeSeat: 1,
    techs,
    water: moat(),
  });
  for (const tile of state.board.tiles)
    if (tile.site === "VILLAGE")
      state = patchTileV7(state, tile.at, { site: null });
  return state;
}

/** Seat 1's view, or the same view as a mission match with teams. */
function viewOf(state: GameStateV7, teams = false): PlayerViewV7 {
  const view = viewForV7(state, seatIdV7(state, 1));
  if (!teams) return view;
  // DINOSAUR_2 has teams [0, 1, 1]: seats 1 and 2 are allies against the
  // player, as here, but they keep allied territory closed.
  const mission = missionByIdV7("DINOSAUR_2");
  const setup = mission === null ? null : missionMatchSetupV7(mission);
  if (setup?.mission === undefined) throw new Error("mission missing");
  return { ...view, setup: { ...view.setup, mission: setup.mission } };
}

const same = (left: CoordV7, right: CoordV7): boolean =>
  left.x === right.x && left.y === right.y;

const tileOf = (view: PlayerViewV7, where: CoordV7) => {
  const tile = view.board.tiles[where.y * view.board.width + where.x];
  if (tile === undefined || !tile.explored) throw new Error("fixture");
  return tile;
};

function campaign(view: PlayerViewV7) {
  const facts: CampaignFactsV7 = {
    isHostile: (ownerId) =>
      ownerId !== view.viewer.id && ownerId === view.humanPlayerId,
    isAllied: (ownerId) =>
      ownerId !== view.viewer.id && ownerId !== view.humanPlayerId,
    keepsObjective: () => false,
    freeLandSlots: 0,
    seaTarget: null,
  };
  return campaignPlanForPolicyV7(view, facts);
}

/** Seat 1 plays its turn with the Normal policy. */
function seatOneTurn(start: GameStateV7): {
  readonly commands: readonly CommandV7[];
  readonly state: GameStateV7;
} {
  const actor = seatIdV7(start, 1);
  const commands: CommandV7[] = [];
  let state = start;
  for (let accepted = 0; accepted < 64; accepted += 1) {
    const view = viewForV7(state, actor);
    const command = chooseNormalTurnCommandV7(
      view,
      accepted,
      64,
      chooseNormalCommandV7(view),
    );
    if (command === null) throw new Error("no command");
    commands.push(command);
    state = applyOkV7(state, actor, command).state;
    if (command.kind === "END_TURN") return { commands, state };
  }
  throw new Error("the turn did not end");
}

/** Seats 2 and 0 end their turns, so seat 1 is active again. */
function othersPass(start: GameStateV7): GameStateV7 {
  let state = start;
  for (const seat of [2, 0])
    state = applyOkV7(state, seatIdV7(state, seat), { kind: "END_TURN" }).state;
  const active = state.turnOrder[state.activeSeatIndex];
  if (active !== seatIdV7(state, 1)) throw new Error("turn order");
  return state;
}

describe("pulp_wars-9s25: the allied tile test", () => {
  it("opens an ally's land but not its center in a Cooperative match", () => {
    const view = viewOf(bridged([]));
    const mover = view.viewer.id;
    for (const where of ALLY_LAND)
      expect(queryAlliedTileClosedV7(view, mover, tileOf(view, where))).toBe(
        false,
      );
    expect(
      queryAlliedTileClosedV7(view, mover, tileOf(view, ALLY_CAPITAL)),
    ).toBe(true);
    // Own and hostile land is never allied land.
    expect(queryAlliedTileClosedV7(view, mover, tileOf(view, at(11, 10)))).toBe(
      false,
    );
    expect(queryAlliedTileClosedV7(view, mover, tileOf(view, at(2, 3)))).toBe(
      false,
    );
  });

  it("closes all of it in a match with mission teams", () => {
    const view = viewOf(bridged([]), true);
    for (const where of [...ALLY_LAND, ALLY_CAPITAL])
      expect(
        queryAlliedTileClosedV7(view, view.viewer.id, tileOf(view, where)),
      ).toBe(true);
  });
});

describe("pulp_wars-9s25: the campaign routes through an ally's land", () => {
  const state = bridged([{ seat: 1, role: "FIGHTER", at: START }]);
  const unit = state.units.find((item) => same(item.at, START));
  if (unit === undefined) throw new Error("fixture");
  const playerCity = state.cities.find((city) => same(city.at, PLAYER_CAPITAL));
  if (playerCity === undefined) throw new Error("fixture");

  it("sends the boxed-in unit to attack the player over the ally's land", () => {
    const plan = campaign(viewOf(state));
    const job = plan.assignmentByUnitId.get(unit.id);
    expect(job?.job).toBe("ATTACK");
    expect(job?.targetCityId).toBe(playerCity.id);
    // The route counts the bridge: two steps to (11, 4), two through the
    // ally's territory to (9, 2), then seven to the player's capital.
    expect(job?.field.get(START)).toBe(11);
    for (const where of ALLY_LAND) expect(job?.field.get(where)).toBeDefined();
    // Never over the ally's city center.
    expect(job?.field.get(ALLY_CAPITAL)).toBeUndefined();
    const facts = inspectNormalTacticalFactsV7(viewOf(state)).campaign;
    expect(
      facts.assignments.find((item) => item.unitId === unit.id),
    ).toMatchObject({ job: "ATTACK", targetCityId: playerCity.id });
  });

  it("finds no land route in a match with mission teams", () => {
    const plan = campaign(viewOf(state, true));
    const job = plan.assignmentByUnitId.get(unit.id);
    expect(job?.job).not.toBe("ATTACK");
    for (const field of plan.workFields) {
      expect(field.get(START)).toBeUndefined();
      for (const where of ALLY_LAND) expect(field.get(where)).toBeUndefined();
    }
  });

  it("explores over the ally's land, never onto its center", () => {
    const facts = {
      isHostile: (ownerId: number) => ownerId === state.humanPlayerId,
      confine: null,
    };
    const open = explorationSurveyV7(viewOf(state), facts).enterable("GROUND");
    const closed = explorationSurveyV7(viewOf(state, true), facts).enterable(
      "GROUND",
    );
    const index = (where: CoordV7): number => where.y * 14 + where.x;
    for (const where of ALLY_LAND) {
      expect(open[index(where)]).toBe(1);
      expect(closed[index(where)]).toBe(0);
    }
    expect(open[index(ALLY_CAPITAL)]).toBe(0);
    expect(closed[index(ALLY_CAPITAL)]).toBe(0);
  });
});

describe("pulp_wars-9s25: the seat marches through the ally's land", () => {
  it("crosses to the player's land in a few turns, never onto the ally's city", () => {
    let state = bridged([{ seat: 1, role: "FIGHTER", at: START }]);
    const unitId = state.units.find((item) => same(item.at, START))?.id;
    const trail: CoordV7[] = [START];
    const paths: CoordV7[] = [];
    for (let turn = 0; turn < 8; turn += 1) {
      const result = seatOneTurn(state);
      for (const command of result.commands)
        if (command.kind === "MOVE" && command.unitId === unitId)
          paths.push(...command.path);
      state = result.state;
      const unit = state.units.find((item) => item.id === unitId);
      if (unit === undefined) break;
      trail.push(unit.at);
      if (unit.at.x <= 8) break;
      state = othersPass(state);
    }
    // It stood on the ally's land on the way and reached the player's.
    expect(
      trail.some((where) => ALLY_LAND.some((tile) => same(tile, where))),
    ).toBe(true);
    expect(trail.at(-1)?.x).toBeLessThanOrEqual(8);
    expect(paths.some((where) => same(where, ALLY_CAPITAL))).toBe(false);
    expect(trail.some((where) => same(where, ALLY_CAPITAL))).toBe(false);
  });
});
