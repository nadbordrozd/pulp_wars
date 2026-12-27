import { describe, expect, it } from "vitest";
import {
  FACTION_IDS_V7,
  PRIOR_RULESET_7_IDS,
  RULESET_7_ID,
  applyCommandV7,
  canonicalHash,
  factionMarkerKnowledgeV7,
  parseGameStateV7,
  parsePlayerEventEnvelopeV7,
  previewCrumbsEatV7,
  previewWailV7,
  projectEventsV7,
  queryCombatPreviewV7,
  queryPlayerCommandsV7,
  seatMarkerKnowledgeV7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type DomainEventV7,
  type FactionIdV7,
  type GameStateV7,
  type PlayerEventV7,
  type PlayerViewV7,
} from "../../src/engine/index";
import { checkedV7 } from "../fixtures/v7-builders";
import { candyFieldV7, type CandyPieceV7 } from "../fixtures/v7-candy";
import { dwarfFieldV7 } from "../fixtures/v7-dwarf";
import { applyOkV7, seatIdV7, unitAtV7 } from "../fixtures/v7-goblin-arena";
import { everyMarkerFieldV7 } from "../fixtures/v7-markers";
import {
  activeViewV7,
  expectOfferedAcceptedV7,
  offeredV7,
  playV7,
  rejectedV7,
} from "../fixtures/v7-martian";
import { activeIdV7, at, attackV7 } from "../fixtures/v7-revision20";

// Hidden markers (`pulp_wars-nvoz`, 7r156; docs/product/RULESET_7_CURRENT.md
// section 22.17): Graves are the Undead's to know, Crumbs the Candy
// People's, blood debts the Dwarves'. Hand-built positions; no match is
// played.

const known = (view: PlayerViewV7) => ({
  graves: view.graves.length,
  wightGraves: view.ninthUnit.wightGraves.length,
  crumbs: view.crumbs.length,
  bloodDebts: view.bloodDebts?.length ?? 0,
});
const NOTHING = { graves: 0, wightGraves: 0, crumbs: 0, bloodDebts: 0 };

const projected = (
  before: GameStateV7,
  run: {
    readonly state: GameStateV7;
    readonly events: readonly DomainEventV7[];
  },
  seat: number,
): readonly PlayerEventV7[] => {
  const envelope = projectEventsV7(
    before,
    run.state,
    seatIdV7(before, seat),
    run.events,
  );
  expect(parsePlayerEventEnvelopeV7(envelope)).toEqual({
    ok: true,
    value: envelope,
  });
  return envelope.events;
};
const kinds = (events: readonly PlayerEventV7[]) =>
  events.map((event) => event.kind);

const moveTo = (state: GameStateV7, from: CoordV7, to: CoordV7): CommandV7 => {
  const unit = unitAtV7(state, from).id;
  const command = offeredV7(state, "MOVE").find(
    (candidate) =>
      candidate.kind === "MOVE" &&
      candidate.unitId === unit &&
      candidate.path.at(-1)?.x === to.x &&
      candidate.path.at(-1)?.y === to.y,
  );
  if (command === undefined) throw new Error("no Move to the tile");
  return command;
};

describe("who knows a marker", () => {
  it("is decided by the seat's faction alone", () => {
    const table = Object.fromEntries(
      FACTION_IDS_V7.map((faction) => [
        faction,
        factionMarkerKnowledgeV7(faction),
      ]),
    );
    for (const faction of FACTION_IDS_V7)
      expect(table[faction], faction).toEqual({
        graves: faction === "UNDEAD",
        crumbs: faction === "CANDY",
        bloodDebts: faction === "DWARF",
      });
    const state = everyMarkerFieldV7();
    for (const player of state.players)
      expect(seatMarkerKnowledgeV7(state, player.id)).toEqual(
        table[player.faction],
      );
  });

  it("is what each view holds, allies included, while the state holds all", () => {
    for (const mode of ["RIVAL", "COOPERATIVE"] as const) {
      const state = everyMarkerFieldV7(mode);
      const seen = [0, 1, 2, 3].map((seat) =>
        known(viewForV7(state, seatIdV7(state, seat))),
      );
      expect(seen, mode).toEqual([
        NOTHING,
        { ...NOTHING, graves: 2, wightGraves: 1 },
        { ...NOTHING, crumbs: 1 },
        { ...NOTHING, bloodDebts: 1 },
      ]);
      // The state, and so a save, a replay, and a debug bundle, keep all.
      const stored = parseGameStateV7(JSON.parse(JSON.stringify(state)));
      expect(stored).toEqual(state);
      expect(canonicalHash(stored)).toBe(canonicalHash(state));
      expect(stored?.graves).toHaveLength(2);
      expect(stored?.crumbs).toHaveLength(1);
      expect(stored?.bloodDebts).toHaveLength(1);
    }
  });

  it("leaves no trace in the rest of another faction's view", () => {
    const state = everyMarkerFieldV7();
    const { bloodDebts, ...rest } = state;
    expect(bloodDebts).toHaveLength(1);
    const bare = checkedV7({
      ...rest,
      graves: [],
      crumbs: [],
      ninthUnit: { ...state.ninthUnit, wightGraves: [] },
    });
    const human = seatIdV7(state, 0);
    // The whole view, the commands, and every fact in them are the same
    // with and without the markers.
    expect(viewForV7(state, human)).toEqual(viewForV7(bare, human));
    expect(queryPlayerCommandsV7(viewForV7(state, human))).toEqual(
      queryPlayerCommandsV7(viewForV7(bare, human)),
    );
  });

  it("refuses the identity before it, like every older one", () => {
    expect(RULESET_7_ID).toBe("pulp-wars-poc-7r156");
    expect(PRIOR_RULESET_7_IDS.at(-1)).toBe("pulp-wars-poc-7r155");
    const state = everyMarkerFieldV7();
    expect(
      parseGameStateV7({
        ...state,
        setup: { ...state.setup, rulesetId: "pulp-wars-poc-7r155" },
      }),
    ).toBeNull();
  });
});

describe("Crumbs under a unit that never saw them", () => {
  const field = (
    pieces: readonly CandyPieceV7[],
    options: Parameters<typeof candyFieldV7>[1] = {},
  ) =>
    candyFieldV7([...pieces, { seat: 0, role: "FIGHTER", at: at(8, 8) }], {
      activeSeat: 1,
      crumbs: [{ at: at(5, 3), role: "KNIGHT" }],
      ...options,
    });

  it("offers and accepts the Move with a preview that says nothing", () => {
    const state = field([{ seat: 1, role: "FIGHTER", at: at(5, 2) }]);
    const eater = unitAtV7(state, at(5, 2));
    const view = activeViewV7(state);
    expect(previewCrumbsEatV7(view, eater.id, at(5, 3))).toBeNull();
    // The offers are those of a board without Crumbs.
    expect(offeredV7(state)).toEqual(
      offeredV7(
        field([{ seat: 1, role: "FIGHTER", at: at(5, 2) }], { crumbs: [] }),
      ),
    );
    expectOfferedAcceptedV7(state, "MOVE");
    const run = playV7(state, moveTo(state, at(5, 2), at(5, 3)));
    expect(unitAtV7(run.state, at(5, 3)).hp).toBe(eater.hp - 3);
    // Its owner is told what bit it.
    const events = projected(state, run, 1);
    expect(events.find((event) => event.kind === "CRUMBS_EATEN")).toMatchObject(
      { unitId: eater.id, damage: 3, dies: false, at: at(5, 3) },
    );
  });

  it("offers and accepts the landing, and tells of the bite", () => {
    const state = field(
      [{ seat: 1, role: "FIGHTER", at: at(5, 2), form: "EMBARKED" }],
      { water: [at(5, 2)] },
    );
    const unit = unitAtV7(state, at(5, 2));
    expect(
      previewCrumbsEatV7(activeViewV7(state), unit.id, at(5, 3)),
    ).toBeNull();
    expectOfferedAcceptedV7(state, "DISEMBARK");
    const run = playV7(state, {
      kind: "DISEMBARK",
      unitId: unit.id,
      at: at(5, 3),
    });
    expect(unitAtV7(run.state, at(5, 3)).hp).toBe(unit.hp - 3);
    expect(kinds(projected(state, run, 1))).toContain("CRUMBS_EATEN");
  });

  it("tells of a bite that only took a Shield, and of a death", () => {
    const shielded = field(
      [{ seat: 1, role: "CATAPULT", at: at(5, 2), shield: 3 }],
      { factions: ["CANDY", "MARTIAN"] },
    );
    const run = playV7(shielded, moveTo(shielded, at(5, 2), at(5, 3)));
    expect(
      projected(shielded, run, 1).find(
        (event) => event.kind === "CRUMBS_EATEN",
      ),
    ).toMatchObject({ damage: 0, shieldDamage: 3 });
    const dying = field([{ seat: 1, role: "FIGHTER", at: at(5, 2), hp: 2 }]);
    const eater = unitAtV7(dying, at(5, 2)).id;
    const died = projected(
      dying,
      playV7(dying, moveTo(dying, at(5, 2), at(5, 3))),
      1,
    );
    expect(died).toContainEqual({
      kind: "UNIT_DIED",
      unitId: eater,
      cause: "PEPPERMINT",
    });
    expect(kinds(died)).toContain("CRUMBS_EATEN");
  });

  it("says nothing of Crumbs that did no harm, and only the Candy seat hears", () => {
    const state = field([{ seat: 1, role: "FIGHTER", at: at(5, 2) }], {
      techs: { 0: ["DRILL"] },
    });
    const run = playV7(state, moveTo(state, at(5, 2), at(5, 3)));
    expect(run.state.crumbs).toEqual([]);
    expect(kinds(projected(state, run, 1))).not.toContain("CRUMBS_EATEN");
    expect(kinds(projected(state, run, 0))).toContain("CRUMBS_EATEN");
  });

  it("are not told to the unit that made them", () => {
    const state = candyFieldV7(
      [
        { seat: 1, role: "KNIGHT", at: at(5, 3) },
        { seat: 0, role: "KNIGHT", at: at(5, 2), hp: 1 },
      ],
      { activeSeat: 1 },
    );
    const run = attackV7(state, at(5, 3), at(5, 2));
    expect(run.state.crumbs).toHaveLength(1);
    expect(kinds(projected(state, run, 0))).toContain("CRUMBS_LEFT");
    expect(kinds(projected(state, run, 1))).not.toContain("CRUMBS_LEFT");
  });
});

describe("Graves under those who cannot see them", () => {
  const undeadField = (
    pieces: readonly CandyPieceV7[],
    graves: readonly CoordV7[],
    options: { activeSeat?: number; factions?: readonly FactionIdV7[] } = {},
  ) =>
    checkedV7({
      ...candyFieldV7(pieces, {
        factions: options.factions ?? ["UNDEAD", "ORIGINAL"],
        activeSeat: options.activeSeat ?? 0,
      }),
      graves,
    });

  it("a unit moves onto one unwarned, and still keeps the dead down", () => {
    const pieces: readonly CandyPieceV7[] = [
      { seat: 0, role: "CAPTAIN", at: at(4, 4) },
      { seat: 1, role: "FIGHTER", at: at(6, 3) },
    ];
    const state = undeadField(pieces, [at(5, 3)], { activeSeat: 1 });
    expect(offeredV7(state)).toEqual(
      offeredV7(undeadField(pieces, [], { activeSeat: 1 })),
    );
    const run = playV7(state, moveTo(state, at(6, 3), at(5, 3)));
    expect(kinds(projected(state, run, 1))).toEqual(["UNIT_MOVED"]);
    expect(run.state.graves).toEqual([at(5, 3)]);
    const undead = applyOkV7(run.state, activeIdV7(run.state), {
      kind: "END_TURN",
    });
    expect(activeIdV7(undead.state)).toBe(seatIdV7(state, 0));
    expect(offeredV7(undead.state, "RAISE_DEAD")).toEqual([]);
  });

  it("shows the Skeleton that rises to a Human that never saw its Grave", () => {
    const state = undeadField(
      [
        { seat: 0, role: "CAPTAIN", at: at(4, 4) },
        { seat: 1, role: "FIGHTER", at: at(7, 3) },
      ],
      [at(5, 3)],
    );
    const run = playV7(state, {
      kind: "RAISE_DEAD",
      unitId: unitAtV7(state, at(4, 4)).id,
    });
    expect(
      projected(state, run, 1).find((event) => event.kind === "DEAD_RAISED"),
    ).toMatchObject({ results: [{ at: at(5, 3) }] });
    expect(
      viewForV7(run.state, seatIdV7(state, 1)).units.some(
        (unit) => unit.at.x === 5 && unit.at.y === 3,
      ),
    ).toBe(true);
  });

  it("shows a Wight climbing out, and explains it", () => {
    const base = undeadField(
      [
        { seat: 0, role: "FIGHTER", at: at(8, 7) },
        { seat: 1, role: "FIGHTER", at: at(6, 3) },
      ],
      [at(5, 3)],
      { activeSeat: 1 },
    );
    const state = checkedV7({
      ...base,
      ninthUnit: {
        ...base.ninthUnit,
        wightGraves: [{ at: at(5, 3), ownerId: seatIdV7(base, 0) }],
      },
    });
    expect(activeViewV7(state).ninthUnit.wightGraves).toEqual([]);
    const run = applyOkV7(state, activeIdV7(state), { kind: "END_TURN" });
    expect(kinds(projected(state, run, 1))).toContain("WIGHT_RISEN");
  });

  it("shows a Ghoul heal on one, and a full Ghoul's Devour not at all", () => {
    for (const [hp, told] of [
      [4, true],
      [undefined, false],
    ] as const) {
      const state = undeadField(
        [
          {
            seat: 0,
            role: "RAIDER",
            at: at(5, 3),
            ...(hp === undefined ? {} : { hp }),
          },
          { seat: 1, role: "FIGHTER", at: at(7, 3) },
        ],
        [at(5, 3)],
      );
      const command = offeredV7(state, "DEVOUR")[0];
      if (command === undefined) {
        // A Ghoul at full HP may not be offered a Devour at all.
        expect(told).toBe(false);
        continue;
      }
      const run = playV7(state, command);
      expect(kinds(projected(state, run, 1)).includes("GRAVE_DEVOURED")).toBe(
        told,
      );
      expect(kinds(projected(state, run, 0))).toContain("GRAVE_DEVOURED");
    }
  });

  it("an Engineer may wall one up unwarned, and nothing rises under the wall", () => {
    const pieces: readonly CandyPieceV7[] = [
      { seat: 0, role: "CAPTAIN", at: at(5, 3) },
      { seat: 1, role: "CAPTAIN", at: at(7, 4) },
      { seat: 0, role: "FIGHTER", at: at(8, 8) },
    ];
    const state = undeadField(pieces, [at(6, 3), at(8, 4)], {
      factions: ["DWARF", "UNDEAD"],
    });
    const wall = offeredV7(state, "BUILD_BARRICADE");
    expect(wall).toEqual(
      offeredV7(
        undeadField(pieces, [], { factions: ["DWARF", "UNDEAD"] }),
        "BUILD_BARRICADE",
      ),
    );
    expectOfferedAcceptedV7(state, "BUILD_BARRICADE");
    const run = playV7(state, {
      kind: "BUILD_BARRICADE",
      unitId: unitAtV7(state, at(5, 3)).id,
      to: at(6, 3),
    });
    expect(run.state.graves).toHaveLength(2);
    const turn = applyOkV7(run.state, activeIdV7(run.state), {
      kind: "END_TURN",
    }).state;
    const raise = offeredV7(turn, "RAISE_DEAD")[0];
    if (raise === undefined) throw new Error("no Raise Dead offered");
    const raised = playV7(turn, raise);
    // Only the free Grave rose; the walled one waits.
    expect(raised.state.graves).toEqual([at(6, 3)]);
    expect(
      raised.events.find((event) => event.kind === "DEAD_RAISED"),
    ).toMatchObject({ results: [{ at: at(8, 4) }] });
  });

  it("a mind-controlled Ghoul and Banshee know of none", () => {
    const base = undeadField(
      [
        { seat: 0, role: "CAPTAIN", at: at(5, 5) },
        {
          seat: 1,
          role: "RAIDER",
          at: at(5, 3),
          hp: 4,
          controlledBy: at(5, 5),
        },
        { seat: 1, role: "FIGHTER", at: at(1, 1) },
      ],
      [at(5, 3)],
      { factions: ["MARTIAN", "UNDEAD"] },
    );
    expect(activeViewV7(base).graves).toEqual([]);
    expect(
      rejectedV7(base, {
        kind: "DEVOUR",
        unitId: unitAtV7(base, at(5, 3)).id,
      }).code,
    ).toBe("DEVOUR_NOT_LEGAL");
    // The refusal is that of a tile without a Grave.
    const bare = checkedV7({ ...base, graves: [] });
    expect(
      rejectedV7(bare, {
        kind: "DEVOUR",
        unitId: unitAtV7(bare, at(5, 3)).id,
      }),
    ).toEqual(
      rejectedV7(base, {
        kind: "DEVOUR",
        unitId: unitAtV7(base, at(5, 3)).id,
      }),
    );
    const wail = undeadField(
      [
        { seat: 0, role: "CAPTAIN", at: at(5, 5) },
        { seat: 1, role: "MARKSMAN", at: at(5, 3), controlledBy: at(5, 5) },
        { seat: 2, role: "FIGHTER", at: at(6, 3), hp: 1 },
      ],
      [],
      { factions: ["MARTIAN", "UNDEAD", "ORIGINAL"] },
    );
    const preview = previewWailV7(
      activeViewV7(wail),
      unitAtV7(wail, at(5, 3)).id,
    );
    expect(preview?.targets.map((target) => target.leavesGrave)).toEqual([
      false,
    ]);
  });
});

describe("blood debts the debtor never hears of", () => {
  const owing = (state: GameStateV7, by: CoordV7): GameStateV7 =>
    checkedV7({
      ...state,
      bloodDebts: [
        {
          playerId: seatIdV7(state, 0),
          unitId: unitAtV7(state, by).id,
          coins: 5,
        },
      ],
    });

  it("opens one without a word to the killer", () => {
    const state = dwarfFieldV7(
      [
        { seat: 0, role: "FIGHTER", at: at(5, 3), hp: 1 },
        { seat: 1, role: "FIGHTER", at: at(5, 2) },
      ],
      { activeSeat: 1 },
    );
    const run = attackV7(state, at(5, 2), at(5, 3));
    expect(run.state.bloodDebts).toHaveLength(1);
    expect(kinds(projected(state, run, 0))).toContain("BLOOD_DEBT_OPENED");
    expect(kinds(projected(state, run, 1))).not.toContain("BLOOD_DEBT_OPENED");
    expect(JSON.stringify(projected(state, run, 1))).not.toMatch(/debt/i);
  });

  it("shows the hit it made harder, without the debt behind it", () => {
    const state = owing(
      dwarfFieldV7([
        { seat: 0, role: "FIGHTER", at: at(5, 3) },
        { seat: 1, role: "GUARD", at: at(5, 2) },
      ]),
      at(5, 2),
    );
    const run = attackV7(state, at(5, 3), at(5, 2));
    const combat = (seat: number) => {
      const event = projected(state, run, seat).find(
        (entry) => entry.kind === "COMBAT_RESOLVED",
      );
      if (event?.kind !== "COMBAT_RESOLVED") throw new Error("no combat");
      return event.preview;
    };
    expect(combat(0).bloodDebt).toMatchObject({ coins: 7 });
    expect("bloodDebt" in combat(1)).toBe(false);
    expect(combat(1).damageToDefender).toBe(combat(0).damageToDefender);
    // The purse that collects is the Dwarves' own business.
    expect(JSON.stringify(projected(state, run, 1))).not.toMatch(/debt/i);
  });

  it("previews the debtor's own attack exactly, debt or no debt", () => {
    const plain = dwarfFieldV7(
      [
        { seat: 0, role: "GUARD", at: at(5, 3) },
        { seat: 1, role: "FIGHTER", at: at(5, 2) },
      ],
      { activeSeat: 1 },
    );
    const state = owing(plain, at(5, 2));
    const ids = [
      unitAtV7(state, at(5, 2)).id,
      unitAtV7(state, at(5, 3)).id,
    ] as const;
    const preview = queryCombatPreviewV7(activeViewV7(state), ...ids);
    expect(preview).toEqual(queryCombatPreviewV7(activeViewV7(plain), ...ids));
    const run = attackV7(state, at(5, 2), at(5, 3));
    expect(run.combat.damageToAttacker).toBe(preview?.damageToAttacker);
    expect(run.combat.damageToDefender).toBe(preview?.damageToDefender);
  });
});

it("offers the same turn to a Human with every marker on the board, and accepts it", () => {
  const state = everyMarkerFieldV7();
  const human = seatIdV7(state, 0);
  for (const command of queryPlayerCommandsV7(viewForV7(state, human)))
    expect(applyCommandV7(state, human, command).accepted, command.kind).toBe(
      true,
    );
});
