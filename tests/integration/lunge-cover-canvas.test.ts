// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from "vitest";
import {
  applyCommandV7,
  projectEventsV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CoordV7,
  type UnitRoleIdV7,
} from "../../src/engine/index";
import { CanvasBoardHostV7 } from "../../src/render/canvas/board-host-v7";
import type * as BoardRendererModule from "../../src/render/canvas/board-renderer-v7";
import { liveBoardLookV7 } from "../../src/render/canvas/live-board-look-v7";
import { replaceTileV7 } from "../fixtures/v7-builders";
import { goblinArenaV7 } from "../fixtures/v7-goblin-arena";

/**
 * Bead pulp_wars-hkgx: on the real board host, a melee lunge hands the
 * renderer the lunging unit's home tile on every frame it is drawn off
 * it (lunge-cover-render-v7.test.ts shows what the renderer does with
 * it); a walk (the advance after a kill) hands nothing, so it uncovers
 * the tile it leaves.
 */

interface RecordedFrame {
  readonly at: CoordV7 | undefined;
  readonly homes: readonly { unitKey: string; home: CoordV7 }[];
  readonly layer: boolean;
}

const recorded = vi.hoisted(() => ({
  frames: [] as RecordedFrame[],
  unitKey: "",
}));

vi.mock("../../src/render/canvas/board-renderer-v7", async (importOriginal) => {
  const actual = await importOriginal<typeof BoardRendererModule>();
  return {
    ...actual,
    drawBoardV7: (input: Parameters<typeof actual.drawBoardV7>[0]) => {
      recorded.frames.push({
        at: input.plan.entries.find((entry) => entry.key === recorded.unitKey)
          ?.at,
        homes: input.lungeHomes ?? [],
        layer: input.lungeLayer?.() !== null && input.lungeLayer !== undefined,
      });
      actual.drawBoardV7(input);
    },
  };
});

afterEach(() => {
  vi.restoreAllMocks();
  document.body.innerHTML = "";
  recorded.frames = [];
});

function mountHost(view: ReturnType<typeof viewForV7>) {
  let now = 0;
  vi.spyOn(window.performance, "now").mockImplementation(() => now);
  let nextFrame = 1;
  const frames = new Map<number, FrameRequestCallback>();
  Object.defineProperty(window, "requestAnimationFrame", {
    configurable: true,
    value: vi.fn((callback: FrameRequestCallback) => {
      const id = nextFrame;
      nextFrame += 1;
      frames.set(id, callback);
      return id;
    }),
  });
  Object.defineProperty(window, "cancelAnimationFrame", {
    configurable: true,
    value: vi.fn((id: number) => frames.delete(id)),
  });
  const target: Record<PropertyKey, unknown> = {};
  const context = new Proxy(target, {
    get: (object, key) => (key in object ? object[key] : vi.fn()),
    set: (object, key, value) => {
      object[key] = value;
      return true;
    },
  }) as unknown as CanvasRenderingContext2D;
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context);
  const container = document.createElement("div");
  Object.defineProperty(container, "getBoundingClientRect", {
    value: () => ({
      width: 1200,
      height: 900,
      left: 0,
      top: 0,
      right: 1200,
      bottom: 900,
    }),
  });
  document.body.append(container);
  const host = new CanvasBoardHostV7(document);
  host.mount(container, { onSelection: vi.fn(), onCommand: vi.fn() });
  host.update({
    matchInstanceId: 1,
    view,
    offeredCommands: [],
    interactive: false,
    motion: "FULL",
    animationSpeed: "NORMAL",
    presentationPaused: false,
    highContrast: false,
    ...liveBoardLookV7(),
    interaction: {
      selection: null,
      selectedUnitId: null,
      selectedAchievement: null,
    },
  });
  return {
    host,
    async step(ms: number): Promise<void> {
      now += ms;
      const waiting = [...frames.values()];
      frames.clear();
      for (const callback of waiting) callback(now);
      for (let flush = 0; flush < 8; flush += 1) await Promise.resolve();
    },
  };
}

/** A Fighter on a Game tile at (3, 3) attacks a `role` to its south. */
async function attackFromGame(
  role: UnitRoleIdV7,
  hp?: number,
): Promise<readonly RecordedFrame[]> {
  const home = { x: 3, y: 3 };
  const state = replaceTileV7(
    goblinArenaV7(
      ["ORIGINAL", "GOBLIN"],
      [
        { seat: 0, role: "FIGHTER", at: home },
        {
          seat: 1,
          role,
          at: { x: 3, y: 4 },
          ...(hp === undefined ? {} : { hp }),
        },
      ],
    ),
    home,
    { terrain: "FOREST", resource: "GAME" },
  );
  const viewer = state.humanPlayerId;
  const attackerId = state.units[0]?.id;
  recorded.unitKey = `unit:${String(attackerId)}`;
  const command = queryPlayerCommandsV7(viewForV7(state, viewer)).find(
    (candidate) =>
      candidate.kind === "ATTACK" && candidate.unitId === attackerId,
  );
  if (command === undefined) throw new Error("no attack offered");
  const result = applyCommandV7(state, viewer, command);
  if (!result.accepted) throw new Error(result.error.code);
  const before = viewForV7(state, viewer);
  const after = viewForV7(result.state, viewer);
  const scene = mountHost(after);
  recorded.frames = [];
  let finished = false;
  void scene.host
    .presentBoundary(
      before,
      after,
      projectEventsV7(state, result.state, viewer, result.events),
    )
    .then(() => {
      finished = true;
    });
  for (let elapsed = 0; !finished && elapsed < 8_000; elapsed += 16)
    await scene.step(16);
  expect(finished).toBe(true);
  scene.host.destroy();
  return recorded.frames;
}

const offHome = (at: CoordV7 | undefined, home: CoordV7): boolean =>
  at !== undefined && (at.x !== home.x || at.y !== home.y);

describe("A lunging unit's home tile on the board host", () => {
  it("is handed to the renderer on every frame of the lunge, with a layer", async () => {
    const home = { x: 3, y: 3 };
    const frames = await attackFromGame("GUARD");
    const lunge = frames.filter((frame) => offHome(frame.at, home));
    expect(lunge.length).toBeGreaterThan(3);
    for (const frame of lunge) {
      expect(frame.at?.y).toBeGreaterThan(home.y);
      expect(frame.at?.y).toBeLessThan(home.y + 0.25);
      expect(frame.homes).toEqual([{ unitKey: recorded.unitKey, home }]);
      expect(frame.layer).toBe(true);
    }
  });

  it("is not handed over while the unit walks off it after a kill", async () => {
    const home = { x: 3, y: 3 };
    const frames = await attackFromGame("FIGHTER", 1);
    const walk = frames.filter(
      (frame) => frame.at !== undefined && frame.at.y >= home.y + 0.25,
    );
    expect(walk.length).toBeGreaterThan(3);
    for (const frame of walk) expect(frame.homes).toEqual([]);
  });
});
