import { describe, expect, it } from "vitest";
import {
  chooseNormalCommandV7,
  chooseNormalTurnCommandV7,
  inspectNormalArmyV7,
} from "../../src/ai/v7";
import {
  ARMY_WAR_RESEARCH_ROUNDS_V7,
  ARMY_WAR_RESEARCH_SPARE_TURNS_V7,
  setArmyAggressionV7,
} from "../../src/ai/v7-army";
import {
  TECHNOLOGY_IDS_V7,
  viewForV7,
  type CommandV7,
  type GameStateV7,
  type TechnologyIdV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import {
  applyOkV7,
  endTurnUntilV7,
  seatIdV7,
  type GoblinPieceV7,
} from "../fixtures/v7-goblin-arena";
import { at, fieldV7, patchTileV7 } from "../fixtures/v7-revision20";

/**
 * `pulp_wars-am51`, the production rules of a Normal army seat outside a
 * mission (docs/architecture/NORMAL_AI.md, "AI strength, iteration 5").
 *
 * Two-seat field (tests/fixtures/v7-revision20.ts): seat 0 capital (8, 8),
 * seat 1 capital (2, 8). Every tile is explored by every seat.
 */

const techs = (...ids: readonly TechnologyIdV7[]): readonly TechnologyIdV7[] =>
  TECHNOLOGY_IDS_V7.filter((tech) => ids.includes(tech));

/** The field without its villages, in `round`, seat 0 holding `coins`. */
function scene(
  pieces: readonly GoblinPieceV7[],
  round: number,
  coins: number,
): GameStateV7 {
  let state = fieldV7(pieces, {
    factions: ["UNDEAD", "ORIGINAL"],
    techs: { 0: techs("GATHERING", "HUNTING") },
    coins: 0,
  });
  for (const tile of state.board.tiles)
    if (tile.site === "VILLAGE")
      state = patchTileV7(state, tile.at, { site: null });
  const own = seatIdV7(state, 0);
  return checkedV7({
    ...state,
    round,
    // Homeless units fill no unit slot: the capital can train.
    units: state.units.map((unit) =>
      unit.ownerId === own ? { ...unit, homeCityId: null } : unit,
    ),
    players: state.players.map((player) =>
      player.seat === 0 ? { ...player, coins } : player,
    ),
  });
}

/** Seat 0 plays its turn with the Normal policy. */
function policyTurn(start: GameStateV7): {
  readonly commands: readonly CommandV7[];
  readonly state: GameStateV7;
} {
  const actor = seatIdV7(start, 0);
  const commands: CommandV7[] = [];
  let state = start;
  for (let accepted = 0; accepted < 128; accepted += 1) {
    const view = viewForV7(state, actor);
    const command = chooseNormalTurnCommandV7(
      view,
      accepted,
      128,
      chooseNormalCommandV7(view),
    );
    if (command === null) throw new Error("no command");
    commands.push(command);
    if (command.kind === "END_TURN") return { commands, state };
    state = applyOkV7(state, actor, command).state;
  }
  throw new Error("the turn did not end");
}

const kindsOf = (commands: readonly CommandV7[]): readonly string[] =>
  commands.map((command) => command.kind);
const researchOf = (commands: readonly CommandV7[]): readonly string[] =>
  commands.flatMap((command) =>
    command.kind === "RESEARCH" ? [command.tech] : [],
  );
const coinsOf = (state: GameStateV7): number =>
  state.players.find((player) => player.seat === 0)?.coins ?? 0;

describe("pulp_wars-am51: an outmatched seat trains before its research", () => {
  // The Undead seat of tuning 8's research clock (tests/unit/
  // ruleset-v7-tuning-8.test.ts): three units at home, a Human Fighter in
  // the field and one on the Human capital.
  const OWN: readonly GoblinPieceV7[] = [
    { seat: 0, role: "FIGHTER", at: at(6, 7) },
    { seat: 0, role: "GUARD", at: at(6, 8) },
    { seat: 0, role: "FIGHTER", at: at(9, 9) },
    { seat: 1, role: "FIGHTER", at: at(3, 7) },
    { seat: 1, role: "FIGHTER", at: at(2, 8) },
  ];
  // Three Human Swordsmen join the Fighter in the field, 4 to 5 tiles from
  // the capital: the hostile weight at home is now the greater.
  const STACK: readonly GoblinPieceV7[] = [
    { seat: 1, role: "SWORDSMAN", at: at(3, 6) },
    { seat: 1, role: "SWORDSMAN", at: at(4, 9) },
    { seat: 1, role: "SWORDSMAN", at: at(4, 10) },
  ];

  /** The round the clock strikes for seat 0, and its next technology's price. */
  function clock(pieces: readonly GoblinPieceV7[]): {
    readonly due: number;
    readonly cost: number;
  } {
    const start = scene(pieces, 1, 0);
    const research = inspectNormalArmyV7(
      viewForV7(start, seatIdV7(start, 0)),
    ).research;
    if (research === null) throw new Error("no research target");
    const actor = seatIdV7(start, 0);
    const later = endTurnUntilV7(
      applyOkV7(start, actor, { kind: "END_TURN" }).state,
      actor,
    ).state;
    const income = coinsOf(later) - coinsOf(start);
    const rounds = Math.max(
      ARMY_WAR_RESEARCH_ROUNDS_V7,
      Math.ceil(research.cost / income) + ARMY_WAR_RESEARCH_SPARE_TURNS_V7,
    );
    // Two technologies as the clock counts them (the root of Industry not
    // counted).
    return { due: 2 * rounds, cost: research.cost };
  }

  it("not outmatched, the due technology still comes before the unit", () => {
    // (`pulp_wars-kali.3`: the seat owns no unit technology yet; the clock
    // buys the first one only. Until then it owned the Zombie's.)
    const { due, cost } = clock(OWN);
    const turn = policyTurn(scene(OWN, due, cost + 1));
    expect(kindsOf(turn.commands)[0]).toBe("RESEARCH");
  });

  it("outmatched at home, the unit comes first and no Coins are kept for the technology", () => {
    const pieces = [...OWN, ...STACK];
    const { due, cost } = clock(pieces);
    const turn = policyTurn(scene(pieces, due, cost + 1));
    expect(kindsOf(turn.commands)[0]).toBe("TRAIN");
    // What the unit leaves does not reach the technology.
    expect(researchOf(turn.commands)).toEqual([]);
  });

  it("with the aggression rules off (as on Easy and in missions), the clock still strikes first", () => {
    const pieces = [...OWN, ...STACK];
    const { due, cost } = clock(pieces);
    const previous = setArmyAggressionV7("CURRENT");
    try {
      const turn = policyTurn(scene(pieces, due, cost + 2));
      expect(kindsOf(turn.commands)[0]).toBe("RESEARCH");
    } finally {
      setArmyAggressionV7(previous);
    }
  });
});
