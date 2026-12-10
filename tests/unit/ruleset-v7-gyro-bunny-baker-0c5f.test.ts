import { describe, expect, it } from "vitest";
import {
  RULESET_7_ID,
  SHAMAN_TEND_HEAL_V7,
  THUMP_DAMAGE_V7,
  TOP_UP_HEAL_V7,
  applyCommandV7,
  previewBombRunV7,
  previewTopUpV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CommandV7,
  type CoordV7,
  type DomainEventV7,
  type GameStateV7,
} from "../../src/engine/index";
import { candyFieldV7 } from "../fixtures/v7-candy";
import { unitCandidatesV7 } from "../fixtures/v7-dinosaur-ai";
import { bombV7, dwarfFieldV7, refusalV7 } from "../fixtures/v7-dwarf";
import { unitAtV7 } from "../fixtures/v7-goblin-arena";
import { activeViewV7, playV7 } from "../fixtures/v7-martian";
import { activeIdV7, at, attackV7 } from "../fixtures/v7-revision20";

// `pulp_wars-0c5f` (ruleset 7r149; the user, 2026-12-05): a Gyrocopter
// may bomb a unit the bomb kills, a unit bombed already this turn among
// them (the per-target limit is gone); its landing is measured from the
// bombed target's tile, with the same reach (its Move); the Confectioner's
// Top-Up heals 4, like the Dinosaur Shaman; the Chocolate Bunny's Thump
// deals 8 to each other enemy around it (2 before). The fields are
// tests/fixtures/v7-dwarf.ts and tests/fixtures/v7-candy.ts: 11 x 11
// boards of open Grass but for the capitals ((8, 8) seat 0, (2, 8) seat 1)
// and villages ((5, 5), (8, 5), (5, 8)); every technology; every tile
// explored.

type BombRunV7 = Extract<CommandV7, { kind: "BOMB_RUN" }>;

const distance = (left: CoordV7, right: CoordV7): number =>
  Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));

function runsOf(state: GameStateV7, from: CoordV7): readonly BombRunV7[] {
  const gyro = unitAtV7(state, from);
  return queryPlayerCommandsV7(viewForV7(state, activeIdV7(state))).filter(
    (command): command is BombRunV7 =>
      command.kind === "BOMB_RUN" && command.unitId === gyro.id,
  );
}

function bombedOf(
  events: readonly DomainEventV7[],
): Extract<DomainEventV7, { kind: "UNIT_BOMBED" }> {
  const event = events.find((item) => item.kind === "UNIT_BOMBED");
  if (event?.kind !== "UNIT_BOMBED") throw new Error("no bomb");
  return event;
}

/** Every offered run: its preview equals what the reducer plays. */
function expectPreviewsMatch(state: GameStateV7, from: CoordV7): void {
  const view = viewForV7(state, activeIdV7(state));
  for (const command of runsOf(state, from)) {
    const preview = previewBombRunV7(view, command);
    if (preview === null) throw new Error("no preview");
    const result = applyCommandV7(state, activeIdV7(state), command);
    if (!result.accepted) throw new Error(result.error.code);
    const event = bombedOf(result.events);
    expect({
      damage: preview.damage,
      shieldDamage: preview.shieldDamage,
      kills: preview.kills,
      to: preview.to,
    }).toEqual({
      damage: event.damage,
      shieldDamage: event.shieldDamage,
      kills: event.killed,
      to: event.to,
    });
  }
}

describe("pulp_wars-0c5f: the identity", () => {
  it("is 7r149", () => {
    expect(RULESET_7_ID).toBe("pulp-wars-poc-7r153");
  });
});

describe("pulp_wars-0c5f: a lethal bomb", () => {
  // The Gyrocopter at (6, 5); a 3-HP Fighter 2 tiles north, a fresh one at
  // (4, 3), and one far away.
  const state = dwarfFieldV7([
    { seat: 0, role: "RAIDER", at: at(6, 5) },
    { seat: 1, role: "FIGHTER", at: at(6, 3), hp: 3 },
    { seat: 1, role: "FIGHTER", at: at(4, 3) },
    { seat: 1, role: "FIGHTER", at: at(1, 1) },
  ]);
  const weak = unitAtV7(state, at(6, 3));

  it("lists a target the bomb kills, and the kill is accepted", () => {
    const runs = runsOf(state, at(6, 5));
    expect(runs.some((command) => command.targetUnitId === weak.id)).toBe(true);
    const command = bombV7(state, at(6, 5), at(6, 3), at(6, 5));
    expect(runs).toContainEqual(command);
    const preview = previewBombRunV7(
      viewForV7(state, activeIdV7(state)),
      command,
    );
    expect(preview).toMatchObject({ damage: 3, kills: true });
    const result = playV7(state, command);
    expect(bombedOf(result.events)).toMatchObject({
      targetUnitId: weak.id,
      damage: 3,
      killed: true,
    });
    expect(result.events).toContainEqual({
      kind: "UNIT_DIED",
      unitId: weak.id,
      cause: "BOMB",
    });
    expect(result.state.units.some((unit) => unit.id === weak.id)).toBe(false);
  });

  it("previews every offered run, the lethal ones too, exactly as it plays", () => {
    expectPreviewsMatch(state, at(6, 5));
  });

  it("lets the AI take the kill", () => {
    const best = unitCandidatesV7(state, at(6, 5), "BOMB_RUN")[0]?.command;
    expect(best?.kind === "BOMB_RUN" && best.targetUnitId).toBe(weak.id);
  });

  it("lets a second Gyrocopter finish off a unit bombed already this turn", () => {
    const two = dwarfFieldV7([
      { seat: 0, role: "RAIDER", at: at(6, 5) },
      { seat: 0, role: "RAIDER", at: at(4, 5) },
      { seat: 1, role: "FIGHTER", at: at(5, 3) },
      { seat: 1, role: "FIGHTER", at: at(1, 1) },
    ]);
    const fighter = unitAtV7(two, at(5, 3));
    const first = playV7(two, bombV7(two, at(6, 5), at(5, 3), at(6, 5)));
    const hp = unitAtV7(first.state, at(5, 3)).hp;
    expect(hp).toBe(fighter.hp - 7);
    expect(first.state.bombedThisTurn).toEqual([fighter.id]);
    // Still a target of the other Gyrocopter, and its bomb kills.
    const finish = bombV7(first.state, at(4, 5), at(5, 3), at(4, 5));
    expect(runsOf(first.state, at(4, 5))).toContainEqual(finish);
    expect(
      previewBombRunV7(viewForV7(first.state, activeIdV7(two)), finish),
    ).toMatchObject({ damage: hp, kills: true });
    expectPreviewsMatch(first.state, at(4, 5));
    const second = playV7(first.state, finish);
    expect(bombedOf(second.events)).toMatchObject({
      targetUnitId: fighter.id,
      damage: hp,
      killed: true,
    });
    // The dead unit leaves the list.
    expect(second.state.bombedThisTurn).toEqual([]);
  });
});

describe("pulp_wars-0c5f: the landing is measured from the target", () => {
  // The Gyrocopter at (5, 2); the target 2 tiles south at (5, 4); another
  // enemy far away.
  const state = dwarfFieldV7([
    { seat: 0, role: "RAIDER", at: at(5, 2) },
    { seat: 1, role: "FIGHTER", at: at(5, 4) },
    { seat: 1, role: "FIGHTER", at: at(1, 1) },
  ]);
  const target = at(5, 4);
  const landings = runsOf(state, at(5, 2)).map((command) => command.to);

  it("offers home and every tile within its Move (3) of the target", () => {
    expect(landings).toContainEqual(at(5, 2));
    for (const to of landings)
      if (to.x !== 5 || to.y !== 2)
        expect(distance(to, target), JSON.stringify(to)).toBeLessThanOrEqual(3);
    // 3 beyond the target (5 from the start): legal now.
    expect(landings).toContainEqual(at(5, 7));
    expect(landings).toContainEqual(at(8, 7));
    // 3 from the start but 4 from the target: not any more.
    expect(landings).not.toContainEqual(at(5, 0));
    expect(landings).not.toContainEqual(at(8, 0));
    // The target's own tile, even for a kill.
    expect(landings).not.toContainEqual(target);
  });

  it("accepts a landing 3 beyond the target and refuses one 4 from it", () => {
    const beyond = playV7(state, bombV7(state, at(5, 2), target, at(5, 7)));
    expect(bombedOf(beyond.events)).toMatchObject({
      from: at(5, 2),
      to: at(5, 7),
      at: target,
    });
    expect(unitAtV7(beyond.state, at(5, 7)).role).toBe("RAIDER");
    for (const to of [at(5, 0), at(8, 0), at(5, 8), target])
      expect(
        refusalV7(state, bombV7(state, at(5, 2), target, to)),
        JSON.stringify(to),
      ).toEqual({
        code: "BOMB_RUN_NOT_LEGAL",
        params: { reason: "LANDING" },
      });
  });

  it("keeps a lethal bomb's landings: the freed tile is no landing", () => {
    const weak = dwarfFieldV7([
      { seat: 0, role: "RAIDER", at: at(5, 2) },
      { seat: 1, role: "FIGHTER", at: at(5, 4), hp: 2 },
      { seat: 1, role: "FIGHTER", at: at(1, 1) },
    ]);
    expect(runsOf(weak, at(5, 2)).map((command) => command.to)).toEqual(
      landings,
    );
    expect(
      refusalV7(weak, bombV7(weak, at(5, 2), target, target)),
    ).toMatchObject({ params: { reason: "LANDING" } });
  });
});

describe("pulp_wars-0c5f: the Confectioner's Top-Up heals 4", () => {
  it("heals 4, the Shaman's Tend Wounded, capped at the maximum", () => {
    expect(TOP_UP_HEAL_V7).toBe(4);
    expect(TOP_UP_HEAL_V7).toBe(SHAMAN_TEND_HEAL_V7);
    const state = candyFieldV7([
      { seat: 0, role: "CAPTAIN", at: at(5, 3) },
      { seat: 0, role: "FIGHTER", at: at(5, 4), hp: 3 },
      { seat: 0, role: "FIGHTER", at: at(4, 3), hp: 8 },
      { seat: 1, role: "FIGHTER", at: at(1, 0) },
    ]);
    const confectioner = unitAtV7(state, at(5, 3));
    const low = unitAtV7(state, at(5, 4));
    const high = unitAtV7(state, at(4, 3));
    const preview = previewTopUpV7(activeViewV7(state), confectioner.id);
    expect(
      preview?.targets.map((target) => [
        target.unitId,
        target.amount,
        target.hpAfter,
      ]),
    ).toEqual(
      [
        [low.id, 4, 7],
        [high.id, 2, 10],
      ].sort((left, right) => (left[0] ?? 0) - (right[0] ?? 0)),
    );
    const healed = playV7(state, {
      kind: "TOP_UP",
      unitId: confectioner.id,
      targetUnitId: low.id,
    });
    expect(healed.events).toContainEqual(
      expect.objectContaining({
        kind: "UNIT_TOPPED_UP",
        targetUnitId: low.id,
        amount: 4,
        hpAfter: 7,
      }),
    );
    expect(unitAtV7(healed.state, at(5, 4)).hp).toBe(7);
  });
});

describe("pulp_wars-0c5f: the Chocolate Bunny's Thump hits for 8", () => {
  it("deals 8 to each other enemy around the Bunny, never to its own units, and the preview agrees", () => {
    expect(THUMP_DAMAGE_V7).toBe(8);
    // The Bunny at (5, 5) kills the 1-HP Fighter at (5, 4) and advances
    // onto its tile; the fresh Guard (4, 3) and Fighter (6, 3) are around
    // the new tile, and so is an own Trooper (4, 4).
    const state = candyFieldV7([
      { seat: 0, role: "KNIGHT", at: at(5, 5) },
      { seat: 0, role: "FIGHTER", at: at(4, 4) },
      { seat: 1, role: "FIGHTER", at: at(5, 4), hp: 1 },
      { seat: 1, role: "GUARD", at: at(4, 3) },
      { seat: 1, role: "FIGHTER", at: at(6, 3) },
      { seat: 1, role: "MARKSMAN", at: at(9, 9) },
    ]);
    const guard = unitAtV7(state, at(4, 3));
    const fighter = unitAtV7(state, at(6, 3));
    const trooper = unitAtV7(state, at(4, 4));
    const run = attackV7(state, at(5, 5), at(5, 4));
    expect(run.combat.advances).toBe(true);
    const hits = [
      [guard.id, 8],
      [fighter.id, 8],
    ].sort((left, right) => (left[0] ?? 0) - (right[0] ?? 0));
    expect(
      run.combat.thump.map((entry) => [entry.unitId, entry.damage]),
    ).toEqual(hits);
    const thumped = run.events.find((event) => event.kind === "THUMPED");
    expect(
      thumped?.kind === "THUMPED" &&
        thumped.hits.map((hit) => [hit.unitId, hit.damage]),
    ).toEqual(hits);
    expect(unitAtV7(run.state, at(4, 3)).hp).toBe(guard.hp - 8);
    expect(unitAtV7(run.state, at(6, 3)).hp).toBe(fighter.hp - 8);
    expect(unitAtV7(run.state, at(4, 4)).hp).toBe(trooper.hp);
  });

  it("kills every 8-HP unit around it", () => {
    const state = candyFieldV7([
      { seat: 0, role: "KNIGHT", at: at(5, 5) },
      { seat: 1, role: "FIGHTER", at: at(5, 4), hp: 1 },
      { seat: 1, role: "MARKSMAN", at: at(6, 3), hp: 8 },
      { seat: 1, role: "FIGHTER", at: at(9, 9) },
    ]);
    const marksman = unitAtV7(state, at(6, 3));
    const run = attackV7(state, at(5, 5), at(5, 4));
    expect(run.combat.thump).toEqual([
      expect.objectContaining({ unitId: marksman.id, damage: 8, dies: true }),
    ]);
    expect(run.events).toContainEqual({
      kind: "UNIT_DIED",
      unitId: marksman.id,
      cause: "THUMP",
    });
  });
});
