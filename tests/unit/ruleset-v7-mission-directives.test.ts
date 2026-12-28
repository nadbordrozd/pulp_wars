import { describe, expect, it } from "vitest";
import { setArmyAggressionV7 } from "../../src/ai/v7-army";
import {
  chooseNormalCommandV7,
  inspectNormalArmyV7,
  inspectNormalNavalPlanV7,
  type NormalAiDecisionV7,
  type ScoredAiCandidateV7,
} from "../../src/ai/v7";
import {
  ASSAULT_HOLD_RADIUS_V7,
  activeMissionDirectiveV7,
  assaultHoldsTargetV7,
  commandRelocationsV7,
  directivePlanForViewV7,
  guardGarrisonV7,
  leashReadyCommandsV7,
  validateMissionDirectivesV7,
  zoneContainsV7,
} from "../../src/ai/v7-directives";
import {
  MISSION_REGISTRY_V7,
  applyCommandV7,
  createPlayableGameV7,
  missionMatchSetupV7,
  queryAiReadyCommandsV7,
  randomState,
  unitId,
  validateMissionDefinitionV7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type GameStateV7,
  type MatchSetupV7,
  type MissionDefinitionV7,
  type PlayerViewV7,
} from "../../src/engine/index";
import { proxyVariedDecisionV7 } from "../../src/headless/v7";
import {
  mission,
  playable,
  zoneOf,
  jobs,
  ownLand,
} from "./ruleset-v7-mission-directives.shared";

// Mission directives (`pulp_wars-68k.3`, docs/product/CAMPAIGN.md sections
// 2.5, 7.1, 7.2, and 8.2): directive resolution and `untilRound`, the plan
// hook (RUSH, HOLD, GUARD, the RETURN job), the leash, the garrison choice,
// the naval plan gated on a forbidden Shorecraft, headless behaviour on the
// hidden fixtures TEST_RUSH, TEST_HOLD, and TEST_GUARD, and the headless
// proxy variation.

/** The fixture after seat 0 ends its first turn: the AI seat to act. */
function aiTurn(id: string, change?: (state: GameStateV7) => GameStateV7) {
  const first = playable(id);
  const human = first.players[0];
  if (human === undefined) throw new Error("no seat 0");
  const ended = applyCommandV7(first, human.id, { kind: "END_TURN" });
  if (!ended.accepted) throw new Error("END_TURN refused");
  const state = change === undefined ? ended.state : change(ended.state);
  const ai = state.players[1];
  if (ai === undefined) throw new Error("no seat 1");
  return { state, view: viewForV7(state, ai.id), aiId: ai.id };
}

/** Seat 1 has explored the whole board. */
function exploredAll(state: GameStateV7): GameStateV7 {
  const all: CoordV7[] = [];
  for (let y = 0; y < state.board.height; y += 1)
    for (let x = 0; x < state.board.width; x += 1) all.push({ x, y });
  return {
    ...state,
    players: state.players.map((player, seat) =>
      seat === 1 ? { ...player, explored: all } : player,
    ),
  };
}

/** The same view as an ordinary Dry Land match (no mission, no directive). */
function asSkirmish(view: PlayerViewV7): PlayerViewV7 {
  const setup = { ...view.setup, mapType: "DRY_LAND" } as {
    -readonly [K in keyof MatchSetupV7]: MatchSetupV7[K];
  };
  delete setup.mission;
  return { ...view, setup };
}

describe("directive resolution", () => {
  it("registers the three hidden fixtures with valid directives", () => {
    expect(mission("TEST_RUSH")).toMatchObject({ hidden: true, revision: 2 });
    expect(mission("TEST_HOLD")).toMatchObject({ hidden: true, revision: 2 });
    expect(mission("TEST_GUARD")).toMatchObject({ hidden: true, revision: 1 });
    for (const item of MISSION_REGISTRY_V7)
      expect(() => validateMissionDirectivesV7(item)).not.toThrow();
  });

  it("refuses malformed directives", () => {
    const base = mission("TEST_GUARD");
    const withDirective = (
      seat: number,
      directive: NonNullable<MissionDefinitionV7["seats"][number]["directive"]>,
    ): MissionDefinitionV7 => ({
      ...base,
      seats: base.seats.map((item, index) =>
        index === seat ? { ...item, directive } : item,
      ),
    });
    expect(() =>
      validateMissionDirectivesV7(withDirective(0, { kind: "RUSH" })),
    ).toThrow(/human seat/);
    expect(() =>
      validateMissionDirectivesV7(
        withDirective(1, { kind: "RUSH", untilRound: 1 }),
      ),
    ).toThrow(/untilRound/);
    expect(() =>
      validateMissionDirectivesV7(withDirective(1, { kind: "HOLD", zone: [] })),
    ).toThrow(/empty/);
    expect(() =>
      validateMissionDirectivesV7(
        withDirective(1, {
          kind: "HOLD",
          zone: [{ x0: 0, y0: 0, x1: 11, y1: 4 }],
        }),
      ),
    ).toThrow(/off the board/);
    expect(() =>
      validateMissionDirectivesV7(
        withDirective(1, {
          kind: "GUARD",
          zone: [{ x0: 4, y0: 4, x1: 6, y1: 6 }],
          garrison: 0,
        }),
      ),
    ).toThrow(/garrison/);
    // `pulp_wars-hmyk.14`: a malformed shape is refused, never ignored. A
    // GUARD whose `others` is the bare word (the HUMAN_6 slip) played plain
    // NORMAL; an unknown kind or a stray key did nothing at all.
    const loose = (directive: unknown) =>
      withDirective(
        1,
        directive as NonNullable<
          MissionDefinitionV7["seats"][number]["directive"]
        >,
      );
    const guard = { kind: "GUARD", zone: [{ x0: 4, y0: 4, x1: 6, y1: 6 }] };
    expect(() =>
      validateMissionDirectivesV7(
        loose({ ...guard, garrison: 2, others: "RUSH" }),
      ),
    ).toThrow(
      'TEST_GUARD seat 1: GUARD others must be { kind: "RUSH" } or { kind: "ASSAULT", target }, not "RUSH"',
    );
    expect(() =>
      validateMissionDirectivesV7(
        loose({ ...guard, garrison: 2, others: { kind: "HOLD" } }),
      ),
    ).toThrow(/GUARD others must be/);
    expect(() =>
      validateMissionDirectivesV7(
        loose({
          ...guard,
          garrison: 2,
          others: { kind: "ASSAULT", target: { x: 40, y: 1 } },
        }),
      ),
    ).toThrow(/assault target .* is off the board/);
    expect(() =>
      validateMissionDirectivesV7(loose({ kind: "CHARGE" })),
    ).toThrow(/directive kind "CHARGE" is unknown/);
    expect(() =>
      validateMissionDirectivesV7(loose({ kind: "RUSH", untilRond: 4 })),
    ).toThrow(/RUSH directive takes no key "untilRond"/);
    expect(() =>
      validateMissionDirectivesV7(loose({ kind: "ASSAULT", target: "HALL" })),
    ).toThrow(/assault target "HALL" is off the board/);
    expect(() => validateMissionDirectivesV7(loose([]))).toThrow(
      /schedule is empty/,
    );
    expect(() =>
      validateMissionDirectivesV7(loose({ ...guard, zone: [{ x0: 4 }] })),
    ).toThrow(/zone rectangle/);
    // The builder refuses the same definition (the engine never reads a
    // directive, but a broken one is a definition fault).
    expect(() =>
      validateMissionDefinitionV7(
        loose({ ...guard, garrison: 2, others: "RUSH" }),
      ),
    ).toThrow(/Mission TEST_GUARD: seat 1: GUARD others must be/);
    // A well-formed GUARD with its others still passes.
    expect(() =>
      validateMissionDefinitionV7(
        loose({ ...guard, garrison: 2, others: { kind: "RUSH" } }),
      ),
    ).not.toThrow();
    // E7 (`pulp_wars-hmyk.11`): the ships leash of a HOLD or a GUARD is
    // `true` or absent; any other value is refused, and no other kind
    // takes it.
    for (const ships of [false, "yes", 1])
      expect(() =>
        validateMissionDirectivesV7(loose({ ...guard, garrison: 2, ships })),
      ).toThrow(/GUARD ships must be true or absent/);
    expect(() =>
      validateMissionDirectivesV7(loose({ kind: "RUSH", ships: true })),
    ).toThrow(/RUSH directive takes no key "ships"/);
    for (const directive of [
      { ...guard, garrison: 2, ships: true },
      { kind: "HOLD", zone: guard.zone, ships: true },
    ])
      expect(() => validateMissionDefinitionV7(loose(directive))).not.toThrow();
  });

  it("is NORMAL outside missions, for seat 0, and without a directive", () => {
    const { state, view } = aiTurn("TEST_HOLD");
    expect(activeMissionDirectiveV7(view)?.kind).toBe("HOLD");
    expect(activeMissionDirectiveV7(asSkirmish(view))).toBeNull();
    expect(directivePlanForViewV7(asSkirmish(view))).toBeNull();
    const human = state.players[0];
    if (human === undefined) throw new Error("no seat 0");
    expect(activeMissionDirectiveV7(viewForV7(state, human.id))).toBeNull();
    // TEST_GROUNDS has no directive: its AI seat plays NORMAL.
    const grounds = missionMatchSetupV7(mission("TEST_GROUNDS"));
    if (grounds === null) throw new Error("no TEST_GROUNDS setup");
    const created = createPlayableGameV7(grounds);
    if (!created.ok) throw new Error(created.error.code);
    const undead = created.state.players[1];
    if (undead === undefined) throw new Error("no seat 1");
    const groundsView = viewForV7(created.state, undead.id);
    expect(directivePlanForViewV7(groundsView)).toBeNull();
    // With NORMAL the leash is the identity: the very same array.
    const ready = queryAiReadyCommandsV7(groundsView);
    expect(leashReadyCommandsV7(groundsView, null, ready)).toBe(ready);
  });

  it("switches to NORMAL exactly at untilRound", () => {
    const { view } = aiTurn("TEST_HOLD");
    expect(activeMissionDirectiveV7({ ...view, round: 7 })?.kind).toBe("HOLD");
    expect(activeMissionDirectiveV7({ ...view, round: 8 })).toBeNull();
    expect(directivePlanForViewV7({ ...view, round: 8 })).toBeNull();
    expect(directivePlanForViewV7({ ...view, round: 30 })).toBeNull();
  });
});

describe("the plan hook", () => {
  it("RUSH: every free unit attacks at once, no village or scout job", () => {
    const { view } = aiTurn("TEST_RUSH", exploredAll);
    const rush = jobs(view);
    const normal = jobs(asSkirmish(view));
    // NORMAL sends capturers to the two villages and waits for a wave.
    expect(normal.assignments.some((item) => item.job === "VILLAGE")).toBe(
      true,
    );
    expect(rush.atWar).toBe(true);
    expect(rush.assignments).toHaveLength(ownLand(view).length);
    for (const item of rush.assignments)
      expect(item).toMatchObject({ job: "ATTACK", at: { x: 2, y: 8 } });
    expect(rush.targets).toEqual([
      expect.objectContaining({ needed: 1, push: true }),
    ]);
  });

  it("RUSH plays NORMAL while no hostile city is known", () => {
    // Forget the human capital: seat 1 knows only its own corner.
    const { view } = aiTurn("TEST_RUSH", (state) => ({
      ...state,
      players: state.players.map((player, seat) =>
        seat === 1
          ? {
              ...player,
              explored: player.explored.filter((at) => at.y <= 5),
            }
          : player,
      ),
    }));
    expect(jobs(view).atWar).toBe(false);
    // (The aggression rules, `pulp_wars-r7sq`'s search for villages with
    // them, are not played in missions, so the skirmish plays without them.)
    const previous = setArmyAggressionV7("CURRENT");
    try {
      expect(jobs(view)).toEqual(jobs(asSkirmish(view)));
    } finally {
      setArmyAggressionV7(previous);
    }
  });

  it("HOLD: every job target lies in the zone; a unit outside returns", () => {
    const zone = zoneOf("TEST_HOLD");
    const { view } = aiTurn("TEST_HOLD", exploredAll);
    const normal = jobs(asSkirmish(view));
    expect(
      normal.assignments.some((item) => !zoneContainsV7(zone, item.at)),
    ).toBe(true);
    const hold = jobs(view);
    expect(hold.assignments.length).toBeGreaterThan(0);
    for (const item of hold.assignments)
      expect(zoneContainsV7(zone, item.at)).toBe(true);
    expect(hold.assignments.some((item) => item.job === "ATTACK")).toBe(false);
    const outside = ownLand(view).filter(
      (unit) => !zoneContainsV7(zone, unit.at),
    );
    expect(outside).toHaveLength(1);
    expect(
      hold.assignments.find((item) => item.unitId === outside[0]?.id),
    ).toMatchObject({ job: "RETURN", at: { x: 8, y: 4 } });
  });

  it("GUARD: the garrison returns or stays, the rest plays NORMAL", () => {
    const zone = zoneOf("TEST_GUARD");
    const { view } = aiTurn("TEST_GUARD", exploredAll);
    const garrison = guardGarrisonV7(view, zone, 2);
    const units = ownLand(view);
    const inside = units.filter((unit) => zoneContainsV7(zone, unit.at));
    expect(inside).toHaveLength(1);
    expect(garrison[0]).toBe(inside[0]?.id);
    // The next is the unit at (7, 3), one step from the zone.
    expect(units.find((unit) => unit.id === garrison[1])?.at).toEqual({
      x: 7,
      y: 3,
    });
    const guard = jobs(view);
    const jobOf = (id: number) =>
      guard.assignments.find((item) => item.unitId === id);
    // The unit inside stands on the gate city's center: it keeps that
    // objective (no job) like any center garrison; it would otherwise stay.
    expect(jobOf(garrison[0] as number)).toBeUndefined();
    expect(jobOf(garrison[1] as number)).toMatchObject({
      job: "RETURN",
      at: { x: 6, y: 4 },
    });
    for (const item of guard.assignments)
      if (!garrison.includes(item.unitId)) expect(item.job).not.toBe("RETURN");
    expect(guard.assignments.some((item) => item.job === "ATTACK")).toBe(true);
  });

  it("chooses the garrison: inside first, then by route steps, then by ID", () => {
    const zone = zoneOf("TEST_GUARD");
    const ids = (state: GameStateV7) =>
      state.units
        .filter((unit) => unit.ownerId === state.players[1]?.id)
        .map((unit) => unit.id)
        .sort((left, right) => left - right);
    const place = (spots: readonly CoordV7[]) =>
      aiTurn("TEST_GUARD", (state) => {
        const own = ids(state);
        return exploredAll({
          ...state,
          units: state.units.map((unit) => {
            const index = own.indexOf(unit.id);
            const at = spots[index];
            return at === undefined ? unit : { ...unit, at };
          }),
        });
      });
    // Unit order by ID: a, b, c, d. Nobody inside: b and c are one step
    // away (the ID breaks the tie), a and d farther.
    const apart = place([
      { x: 8, y: 1 },
      { x: 7, y: 3 },
      { x: 3, y: 7 },
      { x: 9, y: 8 },
    ]);
    const own = ids(apart.state);
    expect(guardGarrisonV7(apart.view, zone, 2)).toEqual([own[1], own[2]]);
    // d steps inside: it comes first, then b.
    const inside = place([
      { x: 8, y: 1 },
      { x: 7, y: 3 },
      { x: 3, y: 7 },
      { x: 6, y: 6 },
    ]);
    expect(guardGarrisonV7(inside.view, zone, 2)).toEqual([own[3], own[1]]);
    // Fewer units than the garrison: all of them.
    expect(guardGarrisonV7(inside.view, zone, 9)).toHaveLength(4);
  });
});

// The ASSAULT directive (`pulp_wars-v642.5`): a seat commits its army to
// one place even against a prepared line. TEST_ASSAULT: a Goblin war band
// of five, massed three tiles from a walled Human capital with four
// defenders; an undefended Human town lies nearer the Goblins.
describe("ASSAULT", () => {
  const target = { x: 2, y: 8 };

  it("resolves, validates its target, and holds no unit on a leash", () => {
    const { view } = aiTurn("TEST_ASSAULT");
    expect(activeMissionDirectiveV7(view)).toEqual({
      kind: "ASSAULT",
      target,
    });
    const plan = directivePlanForViewV7(view);
    expect(plan?.campaign).toEqual({ kind: "ASSAULT", target });
    expect(plan?.leashed.size).toBe(0);
    const ready = queryAiReadyCommandsV7(view);
    expect(leashReadyCommandsV7(view, plan ?? null, ready)).toBe(ready);
    // A hostile unit holds the target within the radius, not beyond.
    expect(assaultHoldsTargetV7(plan ?? null, { x: 5, y: 8 })).toBe(true);
    expect(
      assaultHoldsTargetV7(plan ?? null, {
        x: 2 + ASSAULT_HOLD_RADIUS_V7 + 1,
        y: 8,
      }),
    ).toBe(false);
    expect(assaultHoldsTargetV7(null, target)).toBe(false);
    const base = mission("TEST_ASSAULT");
    expect(() =>
      validateMissionDirectivesV7({
        ...base,
        seats: base.seats.map((item, index) =>
          index === 1
            ? {
                ...item,
                directive: { kind: "ASSAULT", target: { x: 11, y: 0 } },
              }
            : item,
        ),
      }),
    ).toThrow(/off the board/);
  });

  it("marches every free unit on the target alone: no scout, no village, no raid", () => {
    const { view } = aiTurn("TEST_ASSAULT");
    const normal = jobs(asSkirmish(view));
    // NORMAL scouts, and marches on the undefended town.
    expect(normal.assignments.some((item) => item.job === "EXPLORE")).toBe(
      true,
    );
    expect(
      normal.assignments.some(
        (item) => item.job === "ATTACK" && item.at.x === 8 && item.at.y === 8,
      ),
    ).toBe(true);
    const assault = jobs(view);
    expect(assault.assignments).toHaveLength(ownLand(view).length);
    for (const item of assault.assignments)
      expect(item).toMatchObject({ job: "ATTACK", at: target });
  });

  it("goes in against the line that holds the target, which NORMAL leaves alone", () => {
    const { view } = aiTurn("TEST_ASSAULT");
    const normal = inspectNormalArmyV7(asSkirmish(view)).positions;
    const assault = inspectNormalArmyV7(view).positions;
    expect(normal).toHaveLength(1);
    expect(assault).toHaveLength(1);
    // The defenders outweigh the war band behind their Walls: NORMAL does
    // not commit; the assault does.
    expect(normal[0]?.hostile).toBeGreaterThan(normal[0]?.near ?? 0);
    expect(normal[0]?.mode).toBe("NONE");
    expect(assault[0]?.mode).toBe("COMMIT");
    // The best unit command walks into the defenders' reach only under the
    // assault.
    const defenders = view.units.filter(
      (unit) => unit.ownerId !== view.viewer.id,
    );
    const beside = (at: CoordV7): boolean =>
      defenders.some(
        (unit) =>
          Math.max(Math.abs(unit.at.x - at.x), Math.abs(unit.at.y - at.y)) <= 1,
      );
    const firstStep = (decision: NormalAiDecisionV7) => {
      const move = decision.candidates.find(
        (candidate) => candidate.command.kind === "MOVE",
      )?.command;
      return move?.kind === "MOVE" ? move.path.at(-1) : undefined;
    };
    const assaultStep = firstStep(chooseNormalCommandV7(view));
    const normalStep = firstStep(chooseNormalCommandV7(asSkirmish(view)));
    expect(assaultStep !== undefined && beside(assaultStep)).toBe(true);
    expect(normalStep !== undefined && beside(normalStep)).toBe(false);
  });

  it("attacks the walled defenders in its own turn", () => {
    const { state, aiId } = aiTurn("TEST_ASSAULT");
    let current = state;
    const attacks: CommandV7[] = [];
    for (let step = 0; step < 60; step += 1) {
      const command = chooseNormalCommandV7(viewForV7(current, aiId)).command;
      if (command === null) throw new Error("no command");
      const applied = applyCommandV7(current, aiId, command);
      if (!applied.accepted) throw new Error(applied.error.code);
      if (command.kind === "ATTACK") attacks.push(command);
      current = applied.state;
      if (command.kind === "END_TURN") break;
    }
    expect(attacks.length).toBeGreaterThanOrEqual(2);
  });
});

// A GUARD whose others attack (`pulp_wars-v642.10`): TEST_GUARD_RAID is
// TEST_GUARD with a garrison of one and `others: ASSAULT` on the Human
// capital.
describe("GUARD with others", () => {
  const target = { x: 2, y: 8 };

  it("keeps the garrison home and sends every other unit at the target", () => {
    const { view } = aiTurn("TEST_GUARD_RAID", exploredAll);
    const plan = directivePlanForViewV7(view);
    expect(plan?.campaign).toMatchObject({
      kind: "GUARD",
      others: { kind: "ASSAULT", target },
    });
    const zone = zoneOf("TEST_GUARD_RAID");
    const garrison = guardGarrisonV7(view, zone, 1);
    expect(plan?.garrison).toEqual(garrison);
    expect([...(plan?.leashed ?? [])]).toEqual(garrison);
    const raid = jobs(view);
    const others = ownLand(view).filter((unit) => !garrison.includes(unit.id));
    expect(others.length).toBeGreaterThanOrEqual(2);
    for (const unit of others)
      expect(
        raid.assignments.find((item) => item.unitId === unit.id),
      ).toMatchObject({ job: "ATTACK", at: target });
    // TEST_GUARD's others (NORMAL) scout or take the village instead.
    const normal = jobs(aiTurn("TEST_GUARD", exploredAll).view);
    expect(
      normal.assignments.some(
        (item) => item.job !== "ATTACK" && item.job !== "RETURN",
      ),
    ).toBe(true);
    expect(
      raid.assignments.some(
        (item) => item.job !== "ATTACK" && item.job !== "RETURN",
      ),
    ).toBe(false);
  });

  it("assaults the position that holds the target, and validates it", () => {
    const { view } = aiTurn("TEST_GUARD_RAID");
    const plan = directivePlanForViewV7(view);
    expect(assaultHoldsTargetV7(plan, { x: 3, y: 7 })).toBe(true);
    expect(assaultHoldsTargetV7(plan, { x: 9, y: 1 })).toBe(false);
    // TEST_GUARD (others NORMAL) holds no target.
    expect(
      assaultHoldsTargetV7(
        directivePlanForViewV7(aiTurn("TEST_GUARD").view),
        target,
      ),
    ).toBe(false);
    const base = mission("TEST_GUARD_RAID");
    expect(() =>
      validateMissionDirectivesV7({
        ...base,
        seats: base.seats.map((item, index) =>
          index === 1
            ? {
                ...item,
                directive: {
                  kind: "GUARD",
                  zone: [{ x0: 4, y0: 4, x1: 6, y1: 6 }],
                  garrison: 1,
                  others: { kind: "ASSAULT", target: { x: 0, y: 11 } },
                },
              }
            : item,
        ),
      }),
    ).toThrow(/off the board/);
  });
});

describe("the leash", () => {
  it("lists the units a command relocates", () => {
    const at = { x: 1, y: 1 };
    const u = unitId(5);
    const v = unitId(6);
    expect(
      commandRelocationsV7({ kind: "MOVE", unitId: u, path: [at] }),
    ).toEqual([{ unitId: u, to: at }]);
    expect(commandRelocationsV7({ kind: "DISEMBARK", unitId: u, at })).toEqual([
      { unitId: u, to: at },
    ]);
    expect(
      commandRelocationsV7({
        kind: "TUNNEL",
        unitId: u,
        to: at,
        rider: { unitId: v, to: { x: 2, y: 1 } },
      }),
    ).toEqual([
      { unitId: u, to: at },
      { unitId: v, to: { x: 2, y: 1 } },
    ]);
    expect(
      commandRelocationsV7({
        kind: "BEAM_DOWN",
        unitId: u,
        passengerUnitId: v,
        to: at,
      }),
    ).toEqual([{ unitId: v, to: at }]);
    expect(
      commandRelocationsV7({
        kind: "BOMB_RUN",
        unitId: u,
        targetUnitId: v,
        to: at,
      }),
    ).toEqual([{ unitId: u, to: at }]);
    for (const command of [
      { kind: "ATTACK", unitId: u, targetUnitId: v },
      { kind: "END_TURN" },
      { kind: "RESEARCH", tech: "SCOUTING" },
      { kind: "CAPTURE", unitId: u },
    ] as const satisfies readonly CommandV7[])
      expect(commandRelocationsV7(command)).toEqual([]);
  });

  it("removes only relocations out of the zone; never END_TURN or a city command", () => {
    const zone = zoneOf("TEST_HOLD");
    const { view } = aiTurn("TEST_HOLD", exploredAll);
    const plan = directivePlanForViewV7(view);
    if (plan === null) throw new Error("no HOLD plan");
    const ready = queryAiReadyCommandsV7(view);
    const kept = leashReadyCommandsV7(view, plan, ready);
    expect(kept.length).toBeLessThan(ready.length);
    expect(kept.some((item) => item.command.kind === "END_TURN")).toBe(true);
    const unitsById = new Map(view.units.map((unit) => [unit.id, unit]));
    for (const item of ready) {
      const relocations = commandRelocationsV7(item.command);
      const leashedMoves = relocations.filter((move) =>
        plan.leashed.has(move.unitId),
      );
      if (!kept.includes(item)) {
        // Removed: a leashed unit's relocation that ends outside the zone.
        expect(leashedMoves.length).toBeGreaterThan(0);
        expect(
          leashedMoves.some((move) => !zoneContainsV7(zone, move.to)),
        ).toBe(true);
        continue;
      }
      for (const move of leashedMoves) {
        const unit = unitsById.get(move.unitId);
        if (unit !== undefined && zoneContainsV7(zone, unit.at))
          expect(zoneContainsV7(zone, move.to)).toBe(true);
      }
    }
    // The unit outside keeps only the steps toward the zone.
    const outside = ownLand(view).find(
      (unit) => !zoneContainsV7(zone, unit.at),
    );
    const steps = kept.flatMap((item) =>
      item.command.kind === "MOVE" && item.command.unitId === outside?.id
        ? [item.command.path.at(-1)]
        : [],
    );
    expect(steps.length).toBeGreaterThan(0);
    for (const to of steps) expect(to?.y).toBe(5);
  });

  it("leaves a fully boxed-in seat its End Turn and city commands", () => {
    // Every own unit stands outside a one-tile zone it cannot reach.
    const { view } = aiTurn("TEST_HOLD", exploredAll);
    const plan = directivePlanForViewV7(view);
    if (
      plan === null ||
      plan.campaign.kind === "RUSH" ||
      plan.campaign.kind === "ASSAULT"
    )
      throw new Error("no HOLD plan");
    const ready = queryAiReadyCommandsV7(view);
    const boxed = leashReadyCommandsV7(
      view,
      {
        ...plan,
        campaign: { ...plan.campaign, inZone: () => false },
        directive: { kind: "HOLD", zone: [{ x0: 0, y0: 0, x1: 0, y1: 0 }] },
      },
      ready,
    );
    expect(boxed.some((item) => item.command.kind === "END_TURN")).toBe(true);
    for (const item of ready)
      if (commandRelocationsV7(item.command).length === 0)
        expect(boxed).toContain(item);
  });
});

describe("the ships leash (E7)", () => {
  // `pulp_wars-hmyk.11` (docs/product/SAGA.md section 4, E7): a HOLD or
  // GUARD with `ships: true` leashes every ship of the seat to its zone.
  // CANDY_3's Crown squadron holds the water round the Outflow fort.
  it("leashes every ship of the seat, and its Moves end in the zone or come closer", () => {
    const zone = zoneOf("CANDY_3");
    const { view } = aiTurn("CANDY_3");
    const plan = directivePlanForViewV7(view);
    if (plan === null) throw new Error("no HOLD plan");
    const ships = view.units.filter(
      (unit) => unit.ownerId === view.viewer.id && unit.form === "NAVAL",
    );
    expect(ships.length).toBeGreaterThan(0);
    for (const ship of ships) expect(plan.leashed.has(ship.id)).toBe(true);
    const ready = queryAiReadyCommandsV7(view);
    const kept = leashReadyCommandsV7(view, plan, ready);
    const shipIds = new Set(ships.map((ship) => ship.id));
    const shipMoves = (items: typeof ready) =>
      items.filter(
        (item) =>
          item.command.kind === "MOVE" && shipIds.has(item.command.unitId),
      );
    // The squadron could sail anywhere on the lake; the leash keeps it at
    // its anchorage.
    expect(
      shipMoves(ready).some(
        (item) =>
          item.command.kind === "MOVE" &&
          !zoneContainsV7(zone, item.command.path.at(-1) as CoordV7),
      ),
    ).toBe(true);
    const unitsById = new Map(view.units.map((unit) => [unit.id, unit]));
    for (const item of shipMoves(kept)) {
      if (item.command.kind !== "MOVE") continue;
      const ship = unitsById.get(item.command.unitId);
      if (ship !== undefined && zoneContainsV7(zone, ship.at))
        expect(zoneContainsV7(zone, item.command.path.at(-1) as CoordV7)).toBe(
          true,
        );
    }
    // Attacks from where a ship stands are never filtered.
    for (const item of ready)
      if (item.command.kind === "ATTACK") expect(kept).toContain(item);
  });

  it("leashes no ship without the key", () => {
    // TEST_HOLD's seat has no `ships`: its leash is the land units alone.
    const { view } = aiTurn("TEST_HOLD", exploredAll);
    const plan = directivePlanForViewV7(view);
    if (plan === null) throw new Error("no HOLD plan");
    for (const unit of view.units)
      if (plan.leashed.has(unit.id)) expect(unit.form).not.toBe("NAVAL");
  });
});

describe("the naval plan", () => {
  it("is inactive while Shorecraft is forbidden, even on a board with water", () => {
    // TEST_GROUNDS has water and forbids the Naval branch.
    const grounds = missionMatchSetupV7(mission("TEST_GROUNDS"));
    if (grounds === null) throw new Error("no TEST_GROUNDS setup");
    const created = createPlayableGameV7(grounds);
    if (!created.ok) throw new Error(created.error.code);
    const [human, undead] = created.state.players;
    if (human === undefined || undead === undefined) throw new Error("seats");
    const ended = applyCommandV7(created.state, human.id, { kind: "END_TURN" });
    if (!ended.accepted) throw new Error("END_TURN refused");
    const view = viewForV7(ended.state, undead.id);
    expect(inspectNormalNavalPlanV7(view)).toMatchObject({
      active: false,
      reserveCoins: 0,
    });
    // The same position on a map type without the rule plans a crossing
    // and saves for Shorecraft.
    const open = asSkirmish(view);
    const crossing = inspectNormalNavalPlanV7({
      ...open,
      setup: { ...open.setup, mapType: "CONTINENTS" },
    });
    expect(crossing.active).toBe(true);
    expect(crossing.reserveCoins).toBeGreaterThan(0);
  });
});

describe("proxy variation", () => {
  const candidate = (
    command: CommandV7,
    priority: number,
  ): ScoredAiCandidateV7 => ({
    command,
    score: {
      priority,
      strategicValue: 0,
      immediateValue: 0,
      futureValue: 0,
      safetyValue: 0,
      objectiveValue: 0,
      deterministicTieBreak: [0, 0, 0, 0, 0],
    },
    tuple: [priority],
  });
  const decision = (
    candidates: readonly ScoredAiCandidateV7[],
  ): NormalAiDecisionV7 => ({
    difficulty: "NORMAL",
    candidates,
    command: candidates[0]?.command ?? null,
    prngDraws: 0,
  });
  const move = (x: number): CommandV7 => ({
    kind: "MOVE",
    unitId: unitId(2),
    path: [{ x, y: 0 }],
  });

  it("substitutes the second or third best of the band, never END_TURN", () => {
    const band = decision([
      candidate(move(1), 700),
      candidate({ kind: "END_TURN" }, 700),
      candidate(move(2), 700),
      candidate(move(3), 700),
      candidate(move(4), 600),
    ]);
    const picked = new Set<string>();
    for (let seed = 0; seed < 40; seed += 1) {
      const varied = proxyVariedDecisionV7(band, randomState(seed), 1);
      expect(varied.decision.command).toEqual(
        varied.decision.candidates[0]?.command,
      );
      expect(varied.decision.candidates).toHaveLength(5);
      picked.add(JSON.stringify(varied.decision.command));
    }
    expect(picked).toEqual(
      new Set([JSON.stringify(move(2)), JSON.stringify(move(3))]),
    );
    // Rate 0 never substitutes; an END_TURN best is never replaced; a best
    // alone in its band stays.
    expect(proxyVariedDecisionV7(band, randomState(1), 0).decision).toBe(band);
    const ending = decision([
      candidate({ kind: "END_TURN" }, 0),
      candidate(move(1), 0),
    ]);
    expect(proxyVariedDecisionV7(ending, randomState(1), 1).decision).toBe(
      ending,
    );
    const alone = decision([candidate(move(1), 900), candidate(move(2), 700)]);
    expect(proxyVariedDecisionV7(alone, randomState(1), 1).decision).toBe(
      alone,
    );
  });
});
