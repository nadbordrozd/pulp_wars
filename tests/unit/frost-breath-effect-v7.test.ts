import { describe, expect, it } from "vitest";
import {
  applyCommandV7,
  projectEventsV7,
  viewForV7,
  type CoordV7,
  type GameStateV7,
  type PlayerViewV7,
} from "../../src/engine/index";
import {
  ATTACK_EFFECT_DURATIONS_V7,
  ATTACK_EFFECT_HIT_V7,
  FROST_BREATH_COLOURS_V7,
  FROST_BREATH_GLINT_V7,
  FROST_BREATH_TILE_DELAY_V7,
  attackEffectForV7,
  attackEffectPlanV7,
  attackReducedMotionProgressV7,
  drawAttackFeedbackV7,
  type AttackFeedbackV7,
} from "../../src/render/canvas/attack-effects-v7";
import {
  TILE_WIDTH,
  projectGrid,
  worldToScreen,
} from "../../src/render/canvas/geometry";
import {
  corePresentationPlanV7,
  type CorePresentationStepV7,
} from "../../src/render/canvas/presentation-plan-v7";
import { soundCuesForStepV7 } from "../../src/audio/sound-events-v7";
import { iceFolkUiFieldV7 } from "../fixtures/v7-ice-folk-ui";

/**
 * Bead pulp_wars-gd8c: the Frost Wyrm's Frost Breath is an icy fireball
 * from the Wyrm to its target and a frost burst over the 3 x 3 square the
 * breath freezes (presentation only).
 */

const camera = { offsetX: 40, offsetY: 30, zoom: 0.625 };
const from = { x: 1, y: 2 };
const to = { x: 3, y: 2 };
const hit = ATTACK_EFFECT_HIT_V7.FROST_BREATH;

const breath = (
  progress: number,
  extra: Partial<AttackFeedbackV7> = {},
): AttackFeedbackV7 => ({
  effect: "FROST_BREATH",
  from,
  to,
  progress,
  ...extra,
});

const centre = (at: CoordV7) => worldToScreen(projectGrid(at), camera);

function unitAt(
  view: PlayerViewV7,
  at: CoordV7,
): PlayerViewV7["units"][number] {
  const unit = view.units.find(
    (candidate) => candidate.at.x === at.x && candidate.at.y === at.y,
  );
  if (unit === undefined) throw new Error(`no unit at ${at.x},${at.y}`);
  return unit;
}

/** A Frost Wyrm at (4, 3) attacks the enemy at `target`. */
function wyrmAttack(
  target: CoordV7,
  enemyTurn = false,
): readonly CorePresentationStepV7[] {
  const wyrm = { x: 4, y: 3 };
  const state: GameStateV7 = iceFolkUiFieldV7([
    { seat: 0, role: "KNIGHT", at: wyrm },
    // A sturdy Guard that lives through the breath, and a Fighter in the
    // square round it.
    { seat: 1, role: "GUARD", at: target },
    { seat: 1, role: "FIGHTER", at: { x: target.x, y: target.y + 1 } },
  ]);
  const actor = state.humanPlayerId;
  const before = viewForV7(state, actor);
  const result = applyCommandV7(state, actor, {
    kind: "ATTACK",
    unitId: unitAt(before, wyrm).id,
    targetUnitId: unitAt(before, target).id,
  });
  if (!result.accepted) throw new Error(result.error.code);
  // `enemyTurn`: the same boundary seen by the other seat, as an AI's
  // attack is.
  const viewer = enemyTurn
    ? (state.turnOrder.find((id) => id !== actor) ?? actor)
    : actor;
  return corePresentationPlanV7(
    viewForV7(state, viewer),
    projectEventsV7(state, result.state, viewer, result.events),
    viewForV7(result.state, viewer),
  );
}

describe("Frost Breath: which attacks breathe it (bead pulp_wars-gd8c)", () => {
  it("is the Ice Folk Frost Wyrm's cue, and no other Knight's", () => {
    expect(attackEffectForV7("ICE_FOLK", "KNIGHT")).toBe("FROST_BREATH");
    expect(attackEffectForV7("ORIGINAL", "KNIGHT")).toBe(null);
    expect(attackEffectForV7("UNDEAD", "KNIGHT")).toBe(null);
  });

  it("plans the breath as a shot from two tiles and from the next tile, then the frost", () => {
    for (const target of [
      { x: 6, y: 3 },
      { x: 5, y: 3 },
    ]) {
      const steps = wyrmAttack(target);
      const shot = steps[0];
      expect(shot, `${target.x}`).toMatchObject({
        kind: "RANGED",
        from: { x: 4, y: 3 },
        to: target,
        attackEffect: "FROST_BREATH",
      });
      // The freeze cues follow the shot, so the Frozen state shows after it.
      const frost = steps.findIndex(
        (step) => step.kind === "ICE_FOLK" && step.effect === "FROST",
      );
      expect(frost, `${target.x}`).toBeGreaterThan(0);
    }
  });

  it("plays the breath in another seat's playback too, as an AI's attack", () => {
    const shot = wyrmAttack({ x: 6, y: 3 }, true)[0];
    expect(shot).toMatchObject({
      kind: "RANGED",
      attackEffect: "FROST_BREATH",
    });
  });

  it("sounds a cast and an icy impact on the hit, and shows the numbers there", () => {
    const steps = wyrmAttack({ x: 6, y: 3 });
    const step = steps[0];
    if (step === undefined) throw new Error("no shot");
    const state = iceFolkUiFieldV7([]);
    const view = viewForV7(state, state.humanPlayerId);
    const cue = {
      step,
      before: view,
      after: view,
      envelope: {
        format: "pulp-wars-player-events" as const,
        version: 7 as const,
        viewerId: view.viewer.id,
        commandIndex: view.commandIndex,
        events: [],
      },
      durationScale: 1,
    };
    const hitMs = ATTACK_EFFECT_DURATIONS_V7.FROST_BREATH * hit;
    expect(soundCuesForStepV7(cue).slice(0, 2)).toEqual([
      { id: "attack.magic", delayMs: 0 },
      { id: "impact.ice", delayMs: hitMs },
    ]);
  });
});

describe("Frost Breath: timing", () => {
  it("is as short as the other cues and lands half way", () => {
    expect(ATTACK_EFFECT_DURATIONS_V7.FROST_BREATH).toBeLessThanOrEqual(480);
    expect(hit).toBe(0.5);
    // Every snowflake has glinted and gone by the end of the cue.
    expect(
      hit + Math.SQRT2 * FROST_BREATH_TILE_DELAY_V7 + FROST_BREATH_GLINT_V7,
    ).toBeLessThanOrEqual(1);
  });

  it("opens a frost puff at the Wyrm's mouth as the fireball leaves", () => {
    expect(attackEffectPlanV7(breath(0.02), camera).muzzle).not.toBeNull();
    expect(attackEffectPlanV7(breath(0.1), camera).muzzle).not.toBeNull();
    expect(attackEffectPlanV7(breath(0.3), camera).muzzle).toBeNull();
  });

  it("flies one fireball until the hit, then bursts on the target", () => {
    for (const progress of [0.1, 0.3, hit - 0.02])
      expect(
        attackEffectPlanV7(breath(progress), camera).shots,
        `${progress}`,
      ).toHaveLength(1);
    const after = attackEffectPlanV7(breath(hit + 0.05), camera);
    expect(after.shots).toEqual([]);
    expect(after.impacts).toHaveLength(1);
    expect(attackEffectPlanV7(breath(hit - 0.02), camera).impacts).toEqual([]);
    const end = attackEffectPlanV7(breath(1), camera);
    expect(end.shots).toEqual([]);
    expect(end.frostTiles).toEqual([]);
  });

  it("holds the frost burst over the square under reduced motion", () => {
    const held = attackReducedMotionProgressV7("FROST_BREATH");
    expect(held).toBeGreaterThan(hit);
    const plan = attackEffectPlanV7(breath(held), camera);
    expect(plan.ring).not.toBeNull();
    expect(plan.impacts).toHaveLength(1);
    expect(plan.frostTiles.length).toBe(9);
  });
});

describe("Frost Breath: geometry", () => {
  it("leaves the Wyrm's raised jaws, toward the target", () => {
    const plan = attackEffectPlanV7(breath(0.1), camera);
    expect(plan.source.x).toBeGreaterThan(centre(from).x);
    // Lifted: the Wyrm flies, its jaws well over its tile.
    expect(plan.source.y).toBeLessThan(centre(from).y - 30 * camera.zoom);
    expect(plan.direction.x).toBeCloseTo(1);
  });

  it("arcs a little and sways across its path, settling at the target", () => {
    const at = (progress: number) => {
      const shot = attackEffectPlanV7(breath(progress), camera).shots[0];
      if (shot === undefined) throw new Error(`no shot at ${progress}`);
      return shot;
    };
    const plan = attackEffectPlanV7(breath(0.27), camera);
    const mid = at(0.27);
    // Above the straight line from the jaws to the target.
    const t = (mid.at.x - plan.source.x) / (plan.target.x - plan.source.x);
    const straight = plan.source.y + (plan.target.y - plan.source.y) * t;
    expect(straight - mid.at.y).toBeGreaterThan(8 * camera.zoom);
    expect(straight - mid.at.y).toBeLessThan(40 * camera.zoom);
    // It nears the target as it flies, its trail behind it.
    expect(at(0.45).at.x).toBeGreaterThan(at(0.2).at.x);
    for (const point of at(0.45).trail)
      expect(point.x).toBeLessThan(at(0.45).at.x);
    expect(at(0.45).trail.length).toBeGreaterThan(3);
  });

  it("flies from the next tile too", () => {
    const near = (progress: number) =>
      attackEffectPlanV7(breath(progress, { to: { x: 2, y: 2 } }), camera);
    const early = near(0.12).shots[0];
    const late = near(hit - 0.04).shots[0];
    if (early === undefined || late === undefined) throw new Error("no shot");
    expect(late.at.x).toBeGreaterThan(early.at.x);
    expect(Math.abs(late.at.x - centre({ x: 2, y: 2 }).x)).toBeLessThan(
      TILE_WIDTH * camera.zoom * 0.4,
    );
    expect(near(hit + 0.1).ring).not.toBeNull();
  });

  it("spreads a frost ring over the 3 x 3 square, ahead of the snowflakes", () => {
    const area = 1.5 * TILE_WIDTH * camera.zoom;
    const tile = TILE_WIDTH * camera.zoom;
    const ring = (progress: number) => {
      const found = attackEffectPlanV7(breath(progress), camera).ring;
      if (found === null) throw new Error(`no ring at ${progress}`);
      return found;
    };
    expect(attackEffectPlanV7(breath(hit - 0.01), camera).ring).toBeNull();
    expect(ring(hit + 0.01).at).toEqual(centre(to));
    expect(ring(hit + 0.01).halfSize).toBeLessThan(tile * 0.5);
    // It reaches the next tiles' centres by the time their snowflakes glint.
    expect(ring(hit + FROST_BREATH_TILE_DELAY_V7).halfSize).toBeGreaterThan(
      tile,
    );
    expect(ring(0.95).halfSize).toBeGreaterThan(area * 0.9);
    expect(ring(0.95).halfSize).toBeLessThanOrEqual(area);
  });

  it("glints a snowflake on each tile of the square as the ring reaches it", () => {
    const tiles = (progress: number) =>
      attackEffectPlanV7(breath(progress), camera).frostTiles;
    expect(tiles(hit - 0.01)).toEqual([]);
    // The target's tile first.
    expect(tiles(hit + 0.02).map((entry) => entry.distance)).toEqual([0]);
    // Then the four beside it, then the corners.
    const sides = tiles(hit + FROST_BREATH_TILE_DELAY_V7 + 0.02);
    expect(sides.map((entry) => entry.distance).sort()).toEqual([
      0, 1, 1, 1, 1,
    ]);
    const all = tiles(hit + Math.SQRT2 * FROST_BREATH_TILE_DELAY_V7 + 0.02);
    expect(all).toHaveLength(9);
    const expected = [];
    for (let dy = -1; dy <= 1; dy += 1)
      for (let dx = -1; dx <= 1; dx += 1)
        expected.push(centre({ x: to.x + dx, y: to.y + dy }));
    expect(all.map((entry) => entry.at)).toEqual(expected);
    // Gone in order: the target's first.
    expect(tiles(hit + FROST_BREATH_GLINT_V7 + 0.01)).not.toContainEqual(
      expect.objectContaining({ distance: 0 }),
    );
  });

  it("draws the burst in the Ice Folk colours, in code", () => {
    const calls: unknown[][] = [];
    const context = new Proxy(
      {},
      {
        get: (target, key) =>
          key in target
            ? Reflect.get(target, key)
            : (...args: unknown[]) => {
                calls.push([String(key), ...args]);
              },
        set: (target, key, value) => {
          calls.push(["set", String(key), value]);
          return Reflect.set(target, key, value);
        },
      },
    ) as CanvasRenderingContext2D;
    drawAttackFeedbackV7(context, camera, breath(0.62));
    drawAttackFeedbackV7(context, camera, breath(0.3));
    const colours = new Set(
      calls
        .filter(
          (call) =>
            call[0] === "set" &&
            (call[1] === "fillStyle" || call[1] === "strokeStyle"),
        )
        .map((call) => call[2]),
    );
    for (const colour of [
      FROST_BREATH_COLOURS_V7.core,
      FROST_BREATH_COLOURS_V7.pale,
      FROST_BREATH_COLOURS_V7.glow,
      FROST_BREATH_COLOURS_V7.ice,
      FROST_BREATH_COLOURS_V7.dark,
    ])
      expect(colours.has(colour), colour).toBe(true);
    expect(calls.some((call) => call[0] === "drawImage")).toBe(false);
  });
});
