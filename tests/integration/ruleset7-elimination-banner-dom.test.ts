// @vitest-environment jsdom

import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { Ruleset7AcceptedBoundary } from "../../src/app/index";
import {
  createPlayableGameV7,
  missionByIdV7,
  missionMatchSetupV7,
  viewForV7,
  type GameStateV7,
  type PlayerEventV7,
  type PlayerId,
  type PlayerViewV7,
} from "../../src/engine/index";
import { Ruleset7DomAppView } from "../../src/render/dom/app-view-v7";
import {
  FixtureController,
  RecordingBoardHost,
  required,
  requiredElement,
  waitUntil,
} from "../fixtures/v7-dom-rig";

/**
 * The elimination message in the match (`pulp_wars-8l9z`): a boundary that
 * eliminates a player shows one slim banner in the reinforcement banner's
 * place once the board has played it, naming who is out and by whom; a
 * boundary that also ends the match shows none. Hand-built boundaries on
 * the hidden fixture `TEST_WAVES` (you the Humans, the Undead your ally,
 * the Goblins the enemy); nobody plays.
 */

/** A board whose playback waits until the test lets it finish. */
class GatedBoardHost extends RecordingBoardHost {
  #release: (() => void) | null = null;
  playing = false;
  override async presentBoundary(): Promise<void> {
    this.playing = true;
    await new Promise<void>((resolve) => {
      this.#release = resolve;
    });
    this.playing = false;
  }
  release(): void {
    this.#release?.();
    this.#release = null;
  }
}

/** A fixture controller that can also hand on another seat's boundary. */
class EmittingController extends FixtureController {
  readonly #subscribers = new Set<
    (boundary: Ruleset7AcceptedBoundary) => void
  >();
  override subscribeAcceptedBoundary(
    subscriber: (boundary: Ruleset7AcceptedBoundary) => void,
  ): () => void {
    this.#subscribers.add(subscriber);
    const unsubscribe = super.subscribeAcceptedBoundary(subscriber);
    return () => {
      this.#subscribers.delete(subscriber);
      unsubscribe();
    };
  }
  emit(boundary: Ruleset7AcceptedBoundary): void {
    for (const subscriber of this.#subscribers) subscriber(boundary);
  }
}

function start(): GameStateV7 {
  const mission = required(missionByIdV7("TEST_WAVES"));
  const setup = required(missionMatchSetupV7(mission, "ORIGINAL"));
  const created = createPlayableGameV7(setup);
  if (!created.ok) throw new Error(created.error.code);
  return created.state;
}

function idOf(view: PlayerViewV7, faction: string): PlayerId {
  return required(view.players.find((entry) => entry.faction === faction)).id;
}

/** An AI seat's boundary in which `out` lost its last city to `by`. */
function elimination(
  state: GameStateV7,
  out: PlayerId,
  by: PlayerId,
  extra: readonly PlayerEventV7[] = [],
): Ruleset7AcceptedBoundary {
  const before = viewForV7(state, state.humanPlayerId);
  const city = required(before.cities.find((entry) => entry.ownerId === out));
  const afterView: PlayerViewV7 = {
    ...before,
    players: before.players.map((player) =>
      player.id === out ? { ...player, status: "ELIMINATED" } : player,
    ),
  };
  return {
    actor: "AI",
    beforeView: before,
    afterView,
    playerEvents: {
      format: "pulp-wars-player-events",
      version: 7,
      viewerId: state.humanPlayerId,
      commandIndex: state.commandIndex + 1,
      events: [
        { kind: "CITY_CAPTURED", cityId: city.id, from: out, to: by },
        { kind: "PLAYER_ELIMINATED", playerId: out },
        ...extra,
      ],
    },
  };
}

let app: Ruleset7DomAppView | null = null;

function mount(state: GameStateV7): {
  readonly controller: EmittingController;
  readonly host: GatedBoardHost;
} {
  const controller = new EmittingController(state);
  const host = new GatedBoardHost();
  app = new Ruleset7DomAppView(
    document,
    requiredElement<HTMLElement>("#app"),
    controller,
    { boardHost: host },
  );
  return { controller, host };
}

function banners(): HTMLElement[] {
  return [
    ...document.querySelectorAll<HTMLElement>('[data-v7-region="wave-banner"]'),
  ];
}

beforeEach(() => {
  document.body.innerHTML = '<div id="app"></div>';
  window.localStorage.clear();
});

afterEach(() => {
  app?.destroy();
  app = null;
});

describe("the elimination message in a match", () => {
  it("names who eliminated whom once the board has played the capture", async () => {
    const state = start();
    const view = viewForV7(state, state.humanPlayerId);
    const { controller, host } = mount(state);
    controller.emit(
      elimination(state, idOf(view, "GOBLIN"), idOf(view, "UNDEAD")),
    );
    await waitUntil(() => host.playing);
    // Not while the board still plays the boundary.
    expect(banners()).toEqual([]);
    host.release();
    await waitUntil(() => banners().length > 0);
    const found = banners();
    expect(found).toHaveLength(1);
    const banner = found[0] as HTMLElement;
    expect(banner.dataset.kind).toBe("elimination");
    expect(banner.dataset.faction).toBe("GOBLIN");
    expect(banner.getAttribute("role")).toBe("status");
    // One line: no kicker, no story line.
    expect(banner.querySelector(".v7-wave-banner-title")).toBeNull();
    expect(banner.querySelector(".v7-wave-banner-line")).toBeNull();
    expect(banner.querySelector(".v7-wave-banner-text")?.textContent).toBe(
      "The Undead eliminated the Goblins.",
    );
    expect(banner.contains(document.activeElement)).toBe(false);
    banner.click();
    expect(banners()).toEqual([]);
  });

  it("says when you eliminated a player", async () => {
    const state = start();
    const view = viewForV7(state, state.humanPlayerId);
    const { controller, host } = mount(state);
    controller.emit(elimination(state, idOf(view, "GOBLIN"), view.viewer.id));
    await waitUntil(() => host.playing);
    host.release();
    await waitUntil(() => banners().length > 0);
    expect(
      banners()[0]?.querySelector(".v7-wave-banner-text")?.textContent,
    ).toBe("You eliminated the Goblins.");
  });

  it("shows none when the same boundary ends the match", async () => {
    const state = start();
    const view = viewForV7(state, state.humanPlayerId);
    const { controller, host } = mount(state);
    controller.emit(
      elimination(state, idOf(view, "GOBLIN"), view.viewer.id, [
        {
          kind: "MATCH_ENDED",
          outcome: { kind: "VICTORY", winnerId: view.viewer.id },
        },
      ]),
    );
    await waitUntil(() => host.playing);
    host.release();
    await waitUntil(() => !host.playing);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(banners()).toEqual([]);
  });
});
