import { describe, expect, it } from "vitest";
import { chooseNormalCommandV7 } from "../../src/ai/v7";
import { normalOpeningTechnologyV7 } from "../../src/ai/v7-opening";
import {
  CULT_STARTING_TECH_IDS_V7,
  PRIOR_RULESET_7_IDS,
  RULESET_7_ID,
  SAVE_STORAGE_KEY_V7,
  applyCommandV7,
  createPlayableGameV7,
  createReplayV7,
  parseGameStateV7,
  queryPlayerCommandsV7,
  queryTechnologyTreeV7,
  researchedBeyondStartV7,
  viewForV7,
  type CommandV7,
  type FactionIdV7,
  type GameStateV7,
  type PlayerId,
  type TechnologyIdV7,
} from "../../src/engine/index";
import { researchableTechnologiesV7 } from "../../src/engine/v7/curiosities";
import { OBSOLETE_SAVE_STORAGE_KEYS_V7 } from "../../src/persistence/browser-v7";
import { createSaveEnvelopeV7, parseSaveV7 } from "../../src/persistence/v7";
import { researchPathStepV7 } from "../../src/render/research-prompt-v7";
import {
  technologyEdgeStateV7,
  technologyTreeLayoutV7,
} from "../../src/render/dom/technology-tree-layout-v7";
import { checkedV7, replaceTileV7 } from "../fixtures/v7-builders";
import { cultFieldV7 } from "../fixtures/v7-cult";
import {
  applyOkV7,
  endTurnUntilV7,
  goblinSetupV7,
  seatIdV7,
} from "../fixtures/v7-goblin-arena";
import { at } from "../fixtures/v7-revision20";

/**
 * The Leadership-only start (`pulp_wars-vt9k`, ruleset 7r157;
 * docs/product/RULESET_7_CURRENT.md sections 6.1 and 26.2). The user: "Let's
 * have them start with just leadership without gathering." The Cult's
 * starting technology is known without its prerequisite, which is
 * researched like any other.
 *
 * Fresh playable setups and the two-seat field of `cultFieldV7` only; the AI
 * plays the Cult seat's first two turns and no match.
 */

const START = ["ADMINISTRATION"] as const satisfies readonly TechnologyIdV7[];

/** A new match with a Cult seat, at that seat's first turn. */
function fresh(
  seed = 2,
  factions: readonly FactionIdV7[] = ["CULT", "ORIGINAL"],
): GameStateV7 {
  const created = createPlayableGameV7(goblinSetupV7(factions, seed));
  if (!created.ok) throw new Error(created.error.code);
  const cult = cultOf(created.state);
  return created.state.turnOrder[created.state.activeSeatIndex] === cult.id
    ? created.state
    : endTurnUntilV7(created.state, cult.id).state;
}

function cultOf(state: GameStateV7) {
  const cult = state.players.find((player) => player.faction === "CULT");
  if (cult === undefined) throw new Error("no Cult seat");
  return cult;
}

/**
 * The field's Cult seat with exactly `techs` researched, an Initiate beside
 * its capital (8, 8), a Fruit on (7, 9) and Fertile Ground on (8, 9).
 */
function knowing(techs: readonly TechnologyIdV7[], coins = 100): GameStateV7 {
  const field = cultFieldV7([{ seat: 0, role: "FIGHTER", at: at(9, 9) }], {
    techs: { 0: techs, 1: [] },
    coins,
  });
  const meadow = (resource: "FRUIT" | "FERTILE_GROUND") => ({
    biome: "PLAINS" as const,
    terrain: "GRASS" as const,
    resource,
    improvement: null,
  });
  return checkedV7(
    replaceTileV7(
      replaceTileV7(field, at(7, 9), meadow("FRUIT")),
      at(8, 9),
      meadow("FERTILE_GROUND"),
    ),
  );
}

const tree = (state: GameStateV7) =>
  queryTechnologyTreeV7(viewForV7(state, cultOf(state).id));
const nodeOf = (state: GameStateV7, tech: TechnologyIdV7) => {
  const node = tree(state).nodes.find((candidate) => candidate.id === tech);
  if (node === undefined) throw new Error(tech);
  return node;
};
const offers = (state: GameStateV7): readonly TechnologyIdV7[] =>
  queryPlayerCommandsV7(viewForV7(state, cultOf(state).id)).flatMap(
    (command) => (command.kind === "RESEARCH" ? [command.tech] : []),
  );
const research = (state: GameStateV7, tech: TechnologyIdV7): GameStateV7 =>
  applyOkV7(state, cultOf(state).id, { kind: "RESEARCH", tech }).state;
const sorted = (techs: readonly string[]): readonly string[] =>
  [...techs].sort();

describe("the Leadership-only start: the identity", () => {
  it("came with ruleset 7r157, after 7r156, whose save key is obsolete", () => {
    expect(RULESET_7_ID).toBe("pulp-wars-poc-7r158");
    expect(PRIOR_RULESET_7_IDS.slice(155, 157)).toEqual([
      "pulp-wars-poc-7r156",
      "pulp-wars-poc-7r157",
    ]);
    expect(SAVE_STORAGE_KEY_V7).toBe("pulpWars.save.v7.match");
    expect(OBSOLETE_SAVE_STORAGE_KEYS_V7.at(-1)).toBe(
      "pulpWars.save.v7r156.current",
    );
    const state = fresh();
    expect(
      parseGameStateV7({ ...state, rulesetId: "pulp-wars-poc-7r156" }),
    ).toBeNull();
  });
});

describe("the Leadership-only start: what the seat knows", () => {
  it("knows Leadership and not Gathering; no other faction knows anything", () => {
    expect(CULT_STARTING_TECH_IDS_V7).toEqual(START);
    const state = fresh();
    expect(
      state.players.map((player) => [player.faction, player.researchedTechs]),
    ).toEqual([
      ["CULT", ["ADMINISTRATION"]],
      ["ORIGINAL", []],
    ]);
    // Leadership works without Gathering: the Summoner may be trained,
    // Fruit may not be harvested.
    const field = knowing(START);
    const kinds = queryPlayerCommandsV7(viewForV7(field, seatIdV7(field, 0)));
    expect(
      kinds.some(
        (command) => command.kind === "TRAIN" && command.role === "CAPTAIN",
      ),
    ).toBe(true);
    expect(kinds.some((command) => command.kind === "HARVEST_FRUIT")).toBe(
      false,
    );
    const gathering = research(field, "GATHERING");
    expect(
      queryPlayerCommandsV7(viewForV7(gathering, seatIdV7(field, 0))),
    ).toContainEqual({ kind: "HARVEST_FRUIT", at: at(7, 9) });
  });

  it("sees Fertile Ground only once Gathering is known, like everyone", () => {
    const before = knowing(START);
    const cult = cultOf(before).id;
    const fields = (state: GameStateV7): number =>
      viewForV7(state, cult).board.tiles.filter(
        (tile) => tile.explored && tile.resource === "FERTILE_GROUND",
      ).length;
    expect(fields(before)).toBe(0);
    expect(fields(research(before, "GATHERING"))).toBe(1);
  });
});

describe("the Leadership-only start: research", () => {
  it("gives the first tier-1 technology free, Gathering among them, and no second", () => {
    const state = fresh();
    expect(researchedBeyondStartV7("CULT", cultOf(state).researchedTechs)).toBe(
      0,
    );
    for (const tech of ["GATHERING", "HUNTING", "SCOUTING", "DRILL"] as const) {
      expect(nodeOf(state, tech), tech).toMatchObject({
        state: "AVAILABLE",
        cost: 0,
        affordable: true,
      });
      const after = research(state, tech);
      expect(cultOf(after).coins, tech).toBe(cultOf(state).coins);
      expect(sorted(cultOf(after).researchedTechs), tech).toEqual(
        sorted([tech, ...START]),
      );
    }
    // Gathering first: Hunting is at its price. Hunting first: Gathering is.
    expect(nodeOf(research(state, "GATHERING"), "HUNTING").cost).toBe(5);
    const rich = research(knowing(START), "HUNTING");
    expect(nodeOf(rich, "GATHERING").cost).toBe(5);
    expect(cultOf(research(rich, "GATHERING")).coins).toBe(
      cultOf(rich).coins - 5,
    );
  });

  it("opens Leadership's child without Gathering, and Gathering's child only with it", () => {
    const state = knowing(START);
    expect(nodeOf(state, "PLANNING")).toMatchObject({
      state: "AVAILABLE",
      missingPrerequisites: [],
    });
    expect(nodeOf(state, "FARMING")).toMatchObject({
      state: "BLOCKED",
      missingPrerequisites: ["GATHERING"],
    });
    expect(offers(state)).toContain("PLANNING");
    expect(offers(state)).toContain("GATHERING");
    expect(offers(state)).not.toContain("FARMING");
    expect(researchableTechnologiesV7(state, cultOf(state).id)).toEqual(
      expect.arrayContaining(["GATHERING", "PLANNING"]),
    );
    const planned = research(state, "PLANNING");
    expect(cultOf(planned).researchedTechs).toEqual([
      "ADMINISTRATION",
      "PLANNING",
    ]);
    const refused = applyCommandV7(state, cultOf(state).id, {
      kind: "RESEARCH",
      tech: "FARMING",
    });
    expect(refused).toMatchObject({
      accepted: false,
      error: { code: "TECH_PREREQUISITE_MISSING" },
    });
    expect(offers(research(state, "GATHERING"))).toContain("FARMING");
  });
});

describe("the Leadership-only start: state and saves", () => {
  it("validates, saves and loads a new Cult match and one that went on without Gathering", () => {
    const setup = goblinSetupV7(["CULT", "ORIGINAL"]);
    const created = createPlayableGameV7(setup);
    if (!created.ok) throw new Error(created.error.code);
    const save = createSaveEnvelopeV7(
      { state: created.state, replay: createReplayV7(setup) },
      "2026-12-27T10:00:00.000Z",
    );
    const loaded = parseSaveV7(JSON.stringify(save));
    if (loaded.kind !== "VALID") throw new Error(loaded.kind);
    expect(cultOf(loaded.save.state).researchedTechs).toEqual(START);

    for (const techs of [
      ["ADMINISTRATION", "PLANNING"],
      ["ADMINISTRATION", "HUNTING"],
    ] as const)
      expect(parseGameStateV7(knowing(techs)), techs.join()).not.toBeNull();
  });

  it("still refuses any other technology without its prerequisite", () => {
    const state = knowing(START);
    const patched = (
      seat: number,
      researchedTechs: readonly TechnologyIdV7[],
    ): unknown => ({
      ...state,
      players: state.players.map((player) =>
        player.seat === seat ? { ...player, researchedTechs } : player,
      ),
    });
    expect(parseGameStateV7(patched(0, START))).not.toBeNull();
    // The Cult: only its starting technology stands alone.
    expect(parseGameStateV7(patched(0, ["PLANNING"]))).toBeNull();
    expect(
      parseGameStateV7(patched(0, ["FARMING", "ADMINISTRATION"])),
    ).toBeNull();
    // A Human seat never has Leadership without Gathering.
    expect(parseGameStateV7(patched(1, START))).toBeNull();
    expect(
      parseGameStateV7(patched(1, ["GATHERING", "ADMINISTRATION"])),
    ).not.toBeNull();
  });
});

describe("the Leadership-only start: the technology tree", () => {
  it("shows Leadership owned, Gathering on offer and free, and the line between them unwalked", () => {
    const state = fresh();
    const states = Object.fromEntries(
      tree(state)
        .nodes.filter((node) => node.branch === "SETTLEMENT")
        .map((node) => [node.id, node.state]),
    );
    expect(states).toEqual({
      GATHERING: "AVAILABLE",
      FARMING: "BLOCKED",
      MILLING: "BLOCKED",
      ADMINISTRATION: "OWNED",
      PLANNING: "AVAILABLE",
    });
    // Leadership keeps its place behind Gathering.
    const root = technologyTreeLayoutV7(tree(state).nodes).find(
      (entry) => entry.node.id === "GATHERING",
    );
    expect(sorted(root?.children.map((entry) => entry.node.id) ?? [])).toEqual([
      "ADMINISTRATION",
      "FARMING",
    ]);
    const line = (parent: TechnologyIdV7 | null, child: TechnologyIdV7) =>
      technologyEdgeStateV7(
        parent === null ? null : nodeOf(state, parent),
        nodeOf(state, child),
      );
    expect(line(null, "GATHERING")).toBe("available");
    expect(line("GATHERING", "ADMINISTRATION")).toBe("unwalked");
    expect(line("GATHERING", "FARMING")).toBe("locked");
    expect(line("ADMINISTRATION", "PLANNING")).toBe("available");
    // Gathering bought, the line is that of any path taken.
    const after = research(state, "GATHERING");
    expect(
      technologyEdgeStateV7(
        nodeOf(after, "GATHERING"),
        nodeOf(after, "ADMINISTRATION"),
      ),
    ).toBe("owned");
  });

  it("leads a research prompt for a Farm to Gathering, and for Land Grants straight to it", () => {
    const nodes = tree(knowing(START)).nodes;
    expect(researchPathStepV7(nodes, "FARMING")).toBe("GATHERING");
    expect(researchPathStepV7(nodes, "PLANNING")).toBe("PLANNING");
    expect(researchPathStepV7(nodes, "ADMINISTRATION")).toBeNull();
  });
});

describe("the Leadership-only start: the AI's Cult seat", () => {
  /** What the Normal AI does with the Cult seat in its next turn. */
  function turn(
    state: GameStateV7,
    actor: PlayerId,
  ): { readonly state: GameStateV7; readonly commands: readonly CommandV7[] } {
    const commands: CommandV7[] = [];
    let current = state;
    for (let step = 0; step < 60; step += 1) {
      const command = chooseNormalCommandV7(viewForV7(current, actor)).command;
      if (command === null) throw new Error("no command");
      // `applyOkV7` throws on a refused command.
      current = applyOkV7(current, actor, command).state;
      commands.push(command);
      if (command.kind === "END_TURN") return { state: current, commands };
    }
    throw new Error("the turn does not end");
  }

  it("spends the free opener on the growth of its land and is refused nothing", () => {
    const openers: Partial<Record<TechnologyIdV7, number>> = {};
    for (const seed of [1, 2, 3, 4, 5, 6]) {
      const state = fresh(seed, ["ORIGINAL", "CULT"]);
      const actor = cultOf(state).id;
      const expected = normalOpeningTechnologyV7(viewForV7(state, actor));
      const first = turn(state, actor);
      const opener = first.commands.find(
        (command) => command.kind === "RESEARCH",
      );
      expect(opener, String(seed)).toEqual({
        kind: "RESEARCH",
        tech: expected,
      });
      if (expected !== null) openers[expected] = (openers[expected] ?? 0) + 1;
      // The capital's guaranteed growth is used at once: level 2 in round 1.
      expect(
        first.state.cities.find((city) => city.ownerId === actor)?.level,
        String(seed),
      ).toBe(2);
      turn(endTurnUntilV7(first.state, actor).state, actor);
    }
    expect(openers.GATHERING ?? 0).toBeGreaterThan(0);
    expect(openers.HUNTING ?? 0).toBeGreaterThan(0);
    expect((openers.GATHERING ?? 0) + (openers.HUNTING ?? 0)).toBe(6);
  });

  it("trains its Summoner without Gathering, once it has the 5 Coins", () => {
    // Round 1 starts with 3 Coins (5 for the first seat to move), so with
    // the Coins and nothing better to buy the first body is the Summoner.
    const state = knowing(["ADMINISTRATION", "DRILL"], 20);
    const { commands } = turn(state, seatIdV7(state, 0));
    expect(
      commands.some(
        (command) => command.kind === "TRAIN" && command.role === "CAPTAIN",
      ),
    ).toBe(true);
  });
});
