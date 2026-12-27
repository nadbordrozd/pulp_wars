import { describe, expect, it } from "vitest";
import { publicDangerForPolicyV7 } from "../../src/ai/v7";
import {
  bombThreatAtV7,
  dwarfFactsV7,
  eruptionAtV7,
  ledgerBonusForPolicyV7,
  ledgerCoinsForPolicyV7,
} from "../../src/ai/v7-dwarf";
import {
  TECHNOLOGY_IDS_V7,
  viewForV7,
  type CoordV7,
  type GameStateV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import { withAllMarkersV7 } from "../fixtures/v7-markers";
import { unitCandidatesV7, viewerViewV7 } from "../fixtures/v7-dinosaur-ai";
import { dwarfFieldV7, withBurrowedV7 } from "../fixtures/v7-dwarf";
import { seatIdV7, unitAtV7 } from "../fixtures/v7-goblin-arena";
import { at } from "../fixtures/v7-revision20";

// The Ledger (`pulp_wars-v0uy`, 7r155) in the Normal AI: single decisions on
// hand-built positions; no match is played.

const PLAIN = {
  techs: { 0: TECHNOLOGY_IDS_V7.filter((t) => t !== "COMMERCE") },
};

function owing(state: GameStateV7, by: CoordV7, coins: number): GameStateV7 {
  return checkedV7({
    ...state,
    bloodDebts: [
      {
        playerId: seatIdV7(state, 0),
        unitId: unitAtV7(state, by).id,
        coins,
      },
    ],
  });
}

describe("the Dwarf seat goes for its debtors", () => {
  const field = dwarfFieldV7(
    [
      { seat: 0, role: "FIGHTER", at: at(5, 3) },
      { seat: 1, role: "FIGHTER", at: at(4, 2) },
      { seat: 1, role: "FIGHTER", at: at(6, 2) },
    ],
    PLAIN,
  );

  it("takes the debtor of two equal targets, whichever it is", () => {
    for (const where of [at(4, 2), at(6, 2)]) {
      const state = owing(field, where, 5);
      expect(
        unitCandidatesV7(state, at(5, 3), "ATTACK")[0]?.command,
      ).toMatchObject({ targetUnitId: unitAtV7(state, where).id });
    }
  });

  it("bombs the debtor of two equal targets", () => {
    const bombs = dwarfFieldV7(
      [
        { seat: 0, role: "RAIDER", at: at(5, 3) },
        { seat: 1, role: "FIGHTER", at: at(4, 1), hp: 6 },
        { seat: 1, role: "FIGHTER", at: at(6, 1), hp: 6 },
      ],
      PLAIN,
    );
    for (const where of [at(4, 1), at(6, 1)]) {
      const state = owing(bombs, where, 5);
      expect(
        unitCandidatesV7(state, at(5, 3), "BOMB_RUN")[0]?.command,
      ).toMatchObject({ targetUnitId: unitAtV7(state, where).id });
    }
  });

  it("reads the debt from the public view alone", () => {
    const state = owing(field, at(4, 2), 5);
    const view = viewerViewV7(state);
    const debtor = unitAtV7(state, at(4, 2)).id;
    expect(ledgerCoinsForPolicyV7(view, debtor)).toBe(5);
    expect(ledgerCoinsForPolicyV7(view, unitAtV7(state, at(6, 2)).id)).toBe(0);
    expect(ledgerBonusForPolicyV7(view, seatIdV7(state, 0), debtor)).toBe(1);
    expect(ledgerBonusForPolicyV7(view, seatIdV7(state, 1), debtor)).toBe(0);
  });
});

describe("a seat's threat estimate counts the bonus of the debts it knows of", () => {
  // Seat 1 is no Dwarf: its view holds no debt (`pulp_wars-nvoz`), so it
  // plays into the bonus. `knowing` puts the debts back, as between two
  // Dwarf seats of a headless mirror match.
  const danger = (
    state: GameStateV7,
    knowing: typeof withAllMarkersV7 = (_state, view) => view,
  ): number =>
    publicDangerForPolicyV7(
      knowing(state, viewForV7(state, seatIdV7(state, 1))),
      unitAtV7(state, at(5, 2)),
      at(5, 2),
    );

  it("adds a Hammerer's +1 Attack", () => {
    const state = dwarfFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(5, 3) },
        { seat: 1, role: "FIGHTER", at: at(5, 2) },
      ],
      { ...PLAIN, activeSeat: 1 },
    );
    const owes = owing(state, at(5, 2), 5);
    expect(danger(owes)).toBe(danger(state));
    expect(danger(owes, withAllMarkersV7) - danger(state)).toBe(3);
  });

  it("adds 1 to a bomb and to an eruption", () => {
    const state = withBurrowedV7(
      dwarfFieldV7(
        [
          { seat: 0, role: "RAIDER", at: at(5, 4) },
          { seat: 0, role: "GUARD", at: at(6, 3) },
          { seat: 1, role: "FIGHTER", at: at(5, 2) },
        ],
        { ...PLAIN, activeSeat: 1 },
      ),
      [{ at: at(6, 3) }],
    );
    const seen = (
      of: GameStateV7,
      knowing: typeof withAllMarkersV7 = (_state, view) => view,
    ): readonly number[] => {
      const mine = seatIdV7(of, 1);
      const view = knowing(of, viewForV7(of, mine));
      const facts = dwarfFactsV7(view, (owner) => owner !== mine);
      const target = unitAtV7(of, at(5, 2)).id;
      return [
        bombThreatAtV7(view, facts, target, at(5, 2)),
        eruptionAtV7(view, facts, target, at(5, 2)),
      ];
    };
    const [bomb, eruption] = seen(state);
    const owes = owing(state, at(5, 2), 5);
    expect(seen(owes)).toEqual([bomb, eruption]);
    expect(seen(owes, withAllMarkersV7)).toEqual([
      (bomb ?? NaN) + 1,
      (eruption ?? NaN) + 1,
    ]);
  });
});
