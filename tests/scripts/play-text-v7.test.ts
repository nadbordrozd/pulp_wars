import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import {
  RULESET_7_ID,
  TECHNOLOGY_IDS_V7,
  canonicalHash,
  effectiveRoleRuleV7,
  parseGameStateV7,
  queryPlayerCommandsV7,
  viewForV7,
  type GameStateV7,
} from "../../src/engine/index";
import { CITY_NAME_LISTS_V7 } from "../../src/render/city-name-lists-v7";
import { cityNameV7 } from "../../src/render/city-names-presentation-v7";
import {
  TEXT_PLAY_LABS_V7,
  runTextPlayV7,
  textPlayCommandIdV7,
} from "../../scripts/play-text-v7";
import {
  cultFieldV7,
  withFarmsV7,
  withFavourV7,
  withHorrorV7,
  withUnboundV7,
} from "../fixtures/v7-cult";

/**
 * The text-mode play harness (`pulp_wars-w49.1`,
 * docs/validation/TEXT_PLAY.md): a scripted short session on the Dry Land
 * 11 x 11 board, Human against the Undead Normal AI.
 */
const root = mkdtempSync(path.join(tmpdir(), "text-play-v7-"));
afterAll(() => rmSync(root, { recursive: true, force: true }));

const SEED = "5";

function run(...argv: string[]): { exitCode: number; output: string } {
  return runTextPlayV7(argv);
}

function ok(...argv: string[]): string {
  const result = run(...argv);
  expect(result.exitCode, result.output).toBe(0);
  return result.output;
}

function sessionState(session: string): GameStateV7 {
  const raw = JSON.parse(readFileSync(session, "utf8")) as { state: unknown };
  const state = parseGameStateV7(raw.state);
  if (state === null) throw new Error("the session state did not parse");
  return state;
}

function newSession(name: string, factions = "original,undead"): string {
  const session = path.join(root, `${name}.json`);
  ok(
    "new",
    "--session",
    session,
    "--map",
    "dry-land",
    "--size",
    "11",
    "--seed",
    SEED,
    "--factions",
    factions,
    "--seat",
    "0",
  );
  return session;
}

/** Rewrites the stored state of a session (a constructed position). */
function patchState(
  session: string,
  change: (state: GameStateV7) => GameStateV7,
): void {
  const raw = JSON.parse(readFileSync(session, "utf8")) as Record<
    string,
    unknown
  >;
  const next = change(sessionState(session));
  expect(parseGameStateV7(JSON.parse(JSON.stringify(next)))).toEqual(next);
  // The harness checks the stored hash; `verify` (a replay from the setup)
  // would not accept a constructed position and is not used on one.
  writeFileSync(
    session,
    JSON.stringify({ ...raw, state: next, stateHash: canonicalHash(next) }),
  );
}

/** The ids `options` prints (an id starts a line, two spaces follow it). */
function offeredIds(session: string): string[] {
  const output = ok("options", "--session", session, "--all");
  return [...output.matchAll(/^\s*([a-z]\S*\.\S+) {2}/gm)].flatMap((match) =>
    match[1] === undefined ? [] : [match[1]],
  );
}

interface ScriptedV7 {
  readonly transcript: string[];
  readonly ids: string[];
  readonly kinds: Set<string>;
}

/**
 * Plays three rounds, choosing from what is offered: a research, a harvest,
 * a pending reward, a move, an attack when one is reachable, a training.
 */
function playScripted(session: string): ScriptedV7 {
  const transcript: string[] = [];
  const ids: string[] = [];
  const kinds = new Set<string>();
  const act = (pattern: RegExp, kind: string): boolean => {
    const id = offeredIds(session).find((candidate) => pattern.test(candidate));
    if (id === undefined) return false;
    transcript.push(ok("do", "--session", session, id));
    ids.push(id);
    kinds.add(kind);
    return true;
  };
  for (let round = 0; round < 3; round += 1) {
    act(/^r\./, "research");
    act(/^u\d+\.a\./, "attack");
    act(/^u\d+\.m\./, "move");
    act(/^c\d+\.t\./, "train");
    while (act(/^t\..*\.(harvest_fruit|hunt_game)$/, "harvest"))
      act(/^c\d+\.reward\./, "reward");
    transcript.push(ok("end", "--session", session));
    ids.push("end");
  }
  transcript.push(ok("view", "--session", session, "--full"));
  return { transcript, ids, kinds };
}

describe("text-mode play harness", () => {
  it("plays a scripted short session deterministically", () => {
    const first = newSession("first");
    const played = playScripted(first);
    expect([...played.kinds].sort()).toEqual(
      expect.arrayContaining(["harvest", "move", "research", "train"]),
    );
    expect(sessionState(first).round).toBe(4);

    // The same choices in a second session give the same text.
    const second = newSession("second");
    const again = playScripted(second);
    expect(again.ids).toEqual(played.ids);
    expect(again.transcript).toEqual(played.transcript);

    // The recorded ids replayed literally give the same view and state.
    const third = newSession("third");
    for (const id of played.ids)
      if (id === "end") ok("end", "--session", third);
      else ok("do", "--session", third, id);
    expect(canonicalHash(ok("view", "--session", third, "--full"))).toBe(
      canonicalHash(played.transcript[played.transcript.length - 1]),
    );
    expect(canonicalHash(sessionState(third))).toBe(
      canonicalHash(sessionState(first)),
    );
    expect(ok("verify", "--session", first)).toContain("VERIFIED");

    const log = ok("log", "--session", first);
    expect(log).toMatch(/^R1 coins \d+ income \+\d+/m);
    expect(log).toContain("TECH ORDER R1 ");
  });

  it("prints each city's name beside its command id", () => {
    // City names (`pulp_wars-2yc.30`): the id stays for commands, the name
    // the game shows stands beside it, in the owner's first faction's voice.
    const session = path.join(root, "names.json");
    const started = ok("lab", "--session", session, "LAB_GOBLIN_MID");
    const view = viewForV7(
      sessionState(session),
      sessionState(session).humanPlayerId,
    );
    const own = view.cities.filter((city) => city.ownerId === view.viewer.id);
    expect(own.length).toBeGreaterThan(1);
    for (const city of own) {
      const name = cityNameV7(view, city);
      expect(CITY_NAME_LISTS_V7.GOBLIN).toContain(name);
      expect(started).toMatch(
        new RegExp(`^c${city.id} ${name} (CAPITAL|city) @`, "m"),
      );
    }
    // The same session read again prints the same names.
    const again = ok("view", "--session", session);
    for (const city of own)
      expect(again).toContain(`c${city.id} ${cityNameV7(view, city)} `);
  });

  it("shows nothing the seat has not explored", () => {
    const session = newSession("fog");
    playScripted(session);
    const state = sessionState(session);
    const viewer = state.players.find(
      (player) => player.id === state.humanPlayerId,
    );
    if (viewer === undefined) throw new Error("the human seat is missing");
    const explored = new Set(viewer.explored.map((at) => `${at.x},${at.y}`));
    const hiddenUnits = state.units.filter(
      (unit) =>
        unit.ownerId !== viewer.id &&
        !explored.has(`${unit.at.x},${unit.at.y}`),
    );
    const hiddenCities = state.cities.filter(
      (city) =>
        city.ownerId !== viewer.id &&
        !explored.has(`${city.at.x},${city.at.y}`),
    );
    expect(hiddenUnits.length).toBeGreaterThan(0);
    expect(hiddenCities.length).toBeGreaterThan(0);
    const shown = [
      ok("view", "--session", session, "--full"),
      ok("options", "--session", session, "--all"),
      ok("tech", "--session", session),
      ok("log", "--session", session),
    ].join("\n");
    for (const unit of hiddenUnits)
      expect(shown).not.toMatch(new RegExp(`\\bu${unit.id}\\b`));
    for (const city of hiddenCities) {
      expect(shown).not.toMatch(new RegExp(`\\bc${city.id}\\b`));
      expect(shown).not.toContain(`@${city.at.x},${city.at.y}`);
    }
    // Every unexplored tile is the same opaque cell.
    const view = ok("view", "--session", session);
    expect(view.match(/\?{7}\|/g)?.length).toBe(
      state.board.tiles.length - explored.size,
    );

    // The debrief is where hidden information lives, and it says so.
    const refused = run(
      "debrief",
      "--session",
      session,
      "--out",
      path.join(root, "debrief.txt"),
    );
    expect(refused.exitCode).toBe(1);
    expect(refused.output).toContain("--reveal-hidden");
    const debrief = ok(
      "debrief",
      "--session",
      session,
      "--out",
      path.join(root, "debrief.txt"),
      "--reveal-hidden",
    );
    expect(debrief).toContain("WARNING");
    const file = readFileSync(path.join(root, "debrief.txt"), "utf8");
    expect(file).toContain("reveals hidden information");
    expect(file).toContain("SEAT S1 Undead (NORMAL AI)");
    expect(file).toContain("replay verified");
  });

  it("keeps command ids stable and tied to the offered commands", () => {
    const session = newSession("ids");
    const state = sessionState(session);
    const offered = queryPlayerCommandsV7(
      viewForV7(state, state.humanPlayerId),
    );
    const ids = offered.map(textPlayCommandIdV7);
    expect(new Set(ids).size).toBe(ids.length);
    expect(offeredIds(session).sort()).toEqual(
      ids.filter((id) => id !== "end").sort(),
    );
    expect(ok("options", "--session", session, "--all")).toBe(
      ok("options", "--session", session, "--all"),
    );
    // An id names its command: the default listing gives move destinations
    // only, and the id built from one is the offered move.
    const move = ids.find((id) => /^u\d+\.m\./.test(id));
    if (move === undefined) throw new Error("no move is offered");
    expect(ok("options", "--session", session)).toContain(
      move.split(".m.")[1] ?? "",
    );
    expect(ok("do", "--session", session, move.toUpperCase())).toContain(
      `OK ${move} -> state #1`,
    );
  });

  it("ends the turn with do --end only when every id was applied", () => {
    const session = newSession("do-end");
    const move = offeredIds(session).find((id) => /^u\d+\.m\./.test(id));
    const research = offeredIds(session).find((id) => id.startsWith("r."));
    if (move === undefined || research === undefined)
      throw new Error("the opening offers a move and a research");
    // A rejected id: the earlier ids stay applied and the turn is not ended.
    const partial = run("do", "--session", session, move, move, "--end");
    expect(partial.exitCode).toBe(1);
    expect(partial.output).toContain(`OK ${move} -> state #1`);
    expect(partial.output).toContain(`REJECTED ${move}`);
    expect(partial.output).toContain("TURN NOT ENDED");
    expect(partial.output).not.toContain("END OF YOUR TURN");
    expect(sessionState(session).round).toBe(1);
    expect(sessionState(session).commandIndex).toBe(1);
    // Every id applied: the turn ends and the AI seat plays.
    const whole = run("do", "--session", session, research, "--end");
    expect(whole.exitCode, whole.output).toBe(0);
    expect(whole.output).toContain(`OK ${research} -> state #2`);
    expect(whole.output).toContain("END OF YOUR TURN (round 1)");
    expect(sessionState(session).round).toBe(2);
    expect(ok("verify", "--session", session)).toContain("VERIFIED");
  });

  it("refuses a plain end right after a do that stopped at a rejected id", () => {
    const session = newSession("end-guard");
    const [move, second] = offeredIds(session).filter((id) =>
      /^u\d+\.m\./.test(id),
    );
    const research = offeredIds(session).find((id) => id.startsWith("r."));
    if (move === undefined || research === undefined)
      throw new Error("the opening offers a move and a research");
    const partial = run("do", "--session", session, move, move, research);
    expect(partial.exitCode).toBe(1);
    expect(partial.output).toContain(`NOT EXECUTED: ${research}`);
    const refused = run("end", "--session", session);
    expect(refused.exitCode).toBe(1);
    expect(refused.output).toContain("turn NOT ended");
    expect(refused.output).toContain(`rejected id ${move}`);
    expect(refused.output).toContain(`did not execute ${research}`);
    expect(refused.output).toContain("end --force");
    expect(sessionState(session).round).toBe(1);
    // Read-only commands do not clear the guard; another do does.
    ok("view", "--session", session);
    ok("options", "--session", session);
    expect(run("end", "--session", session).exitCode).toBe(1);
    ok("do", "--session", session, research);
    expect(ok("end", "--session", session)).toContain(
      "END OF YOUR TURN (round 1)",
    );
    expect(sessionState(session).round).toBe(2);

    // --force ends the turn as it stands.
    const forced = newSession("end-force");
    const forcedMove = offeredIds(forced).find((id) => /^u\d+\.m\./.test(id));
    if (forcedMove === undefined) throw new Error("no move is offered");
    expect(run("do", "--session", forced, "u999.m.0,0").exitCode).toBe(1);
    expect(run("end", "--session", forced).exitCode).toBe(1);
    expect(ok("end", "--session", forced, "--force")).toContain(
      "END OF YOUR TURN (round 1)",
    );
    expect(sessionState(forced).round).toBe(2);
    void second;
  });

  // pulp_wars-w49.3: what two hand playtests of identity 7r46 could not
  // read from the text.
  it("states the tuning-1 unlocks, the Slayer count, and the chest unit", () => {
    const session = newSession("tuning-text");
    const tech = ok("tech", "--session", session);
    expect(tech).toContain(
      "Breach: melee attacks ignore Walls and Field Defense, and destroy Field Defense",
    );
    expect(tech).toContain("its city gains +1 population");
    expect(tech).toContain(
      "Each city linked by Road or Port to another of your cities: +1 Coin each turn",
    );
    expect(tech).toContain(
      "Build Field Defense: +2 Defense for the unit on it; the builder keeps its move and attack",
    );
    expect(tech).not.toMatch(/unlocks: [^\n]*(^|; )MELEE_FIELD_DEMOLITION/m);
    expect(ok("view", "--session", session, "--full")).toContain(
      // The economy rejig (`pulp_wars-w49.16`, 7r54): 7 kills (5).
      "SLAYER 0/7 (most kills by one living unit)",
    );

    // The seat's unit beside the first chest: before round 15 the Human
    // chest unit is a Raider, and the line names it (the event's reward
    // literal stays KNIGHT for every faction and round).
    const chest = sessionState(session).treasureChests[0];
    if (chest === undefined) throw new Error("the map has no chest");
    patchState(session, (state) => ({
      ...state,
      units: state.units.map((unit) =>
        unit.ownerId === state.humanPlayerId
          ? { ...unit, at: { x: chest.x, y: chest.y + 1 } }
          : unit,
      ),
    }));
    const move = offeredIds(session).find((id) =>
      id.endsWith(`.m.${chest.x},${chest.y}`),
    );
    if (move === undefined) throw new Error("the chest is not reachable");
    const output = ok("do", "--session", session, move);
    expect(output).toMatch(
      new RegExp(
        `TREASURE_CAPTURED by u\\d+\\(S0 Fighter\\) at ${chest.x},${chest.y}: granted u\\d+\\(S0 Raider\\) at \\d+,\\d+ home c\\d+`,
      ),
    );
    expect(output).not.toContain("KNIGHT");
    expect(
      sessionState(session).units.filter((unit) => unit.role === "RAIDER"),
    ).toHaveLength(1);
  });

  it("says why an attack or a Field Defense is not offered", () => {
    const withRole = (name: string, role: "GUARD" | "MARKSMAN"): string => {
      const session = newSession(name);
      const maxHp = effectiveRoleRuleV7(role, "ORIGINAL").maxHp;
      patchState(session, (state) => ({
        ...state,
        players: state.players.map((player) =>
          player.id === state.humanPlayerId
            ? {
                ...player,
                researchedTechs: [...TECHNOLOGY_IDS_V7],
              }
            : player,
        ),
        units: state.units.map((unit) =>
          unit.ownerId === state.humanPlayerId
            ? { ...unit, role, hp: maxHp, maxHp }
            : unit,
        ),
      }));
      return session;
    };
    // A Guard that has moved: both are rules, and the text says so.
    const guard = withRole("reason-guard", "GUARD");
    const move = offeredIds(guard).find((id) => /^u\d+\.m\./.test(id));
    if (move === undefined) throw new Error("no move is offered");
    const unit = move.split(".")[0] ?? "";
    expect(offeredIds(guard)).toContain(`${unit}.fortify`);
    expect(ok("options", "--session", guard, "--unit", unit)).not.toContain(
      "no fortify",
    );
    ok("do", "--session", guard, move);
    const moved = ok("options", "--session", guard, "--unit", unit);
    expect(moved).toContain(
      "no attack: a Guard cannot attack after it has moved this turn",
    );
    expect(moved).toContain("no fortify: it has moved this turn");
    // A Marksman never builds one, wherever it stands.
    const marksman = withRole("reason-marksman", "MARKSMAN");
    const text = ok("options", "--session", marksman, "--unit", unit);
    expect(text).toContain(
      "no fortify: a Marksman cannot build Field Defense (only Fighter and Guard can)",
    );
    expect(text).toContain(
      "no attack: no visible hostile unit is in its range",
    );
    expect(offeredIds(marksman)).not.toContain(`${unit}.fortify`);
  });

  // Tuning 2 (`pulp_wars-w49.3`, 7r47).
  it("says whether an attack advances, and how land trade stands", () => {
    const duel = (name: string, role: "FIGHTER" | "MARKSMAN"): string => {
      const session = newSession(name);
      patchState(session, (state) => {
        const mine = state.units.find(
          (unit) => unit.ownerId === state.humanPlayerId,
        );
        if (mine === undefined) throw new Error("no unit");
        return {
          ...state,
          players: state.players.map((player) =>
            player.id === state.humanPlayerId
              ? { ...player, researchedTechs: [...TECHNOLOGY_IDS_V7] }
              : player,
          ),
          // The other seat's unit, at 1 HP, right above the seat's unit.
          units: state.units.map((unit) =>
            unit.id === mine.id
              ? { ...unit, role }
              : { ...unit, hp: 1, at: { x: mine.at.x, y: mine.at.y - 1 } },
          ),
        };
      });
      return session;
    };
    const melee = duel("advance-melee", "FIGHTER");
    const state = sessionState(melee);
    const mine = state.units.find(
      (unit) => unit.ownerId === state.humanPlayerId,
    );
    if (mine === undefined) throw new Error("no unit");
    const attack = (session: string): string => {
      const line = ok("options", "--session", session, "--unit", `u${mine.id}`)
        .split("\n")
        .find((row) => row.startsWith(`u${mine.id}.a.`));
      if (line === undefined) throw new Error("no attack is offered");
      return line;
    };
    expect(attack(melee)).toContain("KILLS");
    expect(attack(melee)).toContain(
      `| advances to ${mine.at.x},${mine.at.y - 1}`,
    );
    const ranged = attack(duel("advance-ranged", "MARKSMAN"));
    expect(ranged).toContain("KILLS");
    expect(ranged).toContain("| stays");
    expect(ranged).not.toContain("advances");

    // Commerce researched, no second city: the capital's line says so.
    expect(ok("view", "--session", melee)).toContain(
      "   No trade: no Road or Port link to another of your cities",
    );
    expect(ok("view", "--session", newSession("no-commerce"))).not.toContain(
      "No trade",
    );
  });

  // Tuning 3 (`pulp_wars-w49.3`).
  it("plays a Human mirror, hires at a Market, and previews a blast", () => {
    // A mirror: Human against the Human Normal AI.
    const mirror = path.join(root, "mirror.json");
    const started = ok(
      "new",
      "--session",
      mirror,
      "--map",
      "dry-land",
      "--size",
      "11",
      "--seed",
      SEED,
      "--factions",
      "original,original",
    );
    expect(started).toContain("S0 Human (you)");
    expect(started).toContain("S1 Human (AI)");
    expect(sessionState(mirror).setup.factions).toEqual([
      "ORIGINAL",
      "ORIGINAL",
    ]);
    ok("end", "--session", mirror);
    expect(sessionState(mirror).round).toBe(2);
    expect(ok("verify", "--session", mirror)).toContain("VERIFIED");

    // Every technology, 30 Coins, a Market and a Mountain in the capital's
    // territory.
    const session = newSession("hire-blast");
    let market = { x: -1, y: -1 };
    let mountain = { x: -1, y: -1 };
    patchState(session, (state) => {
      const capital = state.cities.find(
        (city) => city.ownerId === state.humanPlayerId,
      );
      if (capital === undefined) throw new Error("no capital");
      const free = state.board.tiles.filter(
        (tile) =>
          tile.territoryCityId === capital.id &&
          tile.site === null &&
          tile.biome !== null &&
          tile.improvement === null &&
          !state.units.some(
            (unit) => unit.at.x === tile.at.x && unit.at.y === tile.at.y,
          ),
      );
      const [first, second] = free;
      if (first === undefined || second === undefined)
        throw new Error("no two free tiles");
      market = first.at;
      mountain = second.at;
      return {
        ...state,
        players: state.players.map((player) =>
          player.id === state.humanPlayerId
            ? { ...player, coins: 30, researchedTechs: [...TECHNOLOGY_IDS_V7] }
            : player,
        ),
        board: {
          ...state.board,
          tiles: state.board.tiles.map((tile) =>
            tile.at.x === market.x && tile.at.y === market.y
              ? {
                  ...tile,
                  terrain: "GRASS" as const,
                  biome: "PLAINS" as const,
                  resource: null,
                  improvement: "MARKET" as const,
                }
              : tile.at.x === mountain.x && tile.at.y === mountain.y
                ? {
                    ...tile,
                    terrain: "MOUNTAIN" as const,
                    biome: "HIGHLANDS" as const,
                    resource: null,
                  }
                : tile,
          ),
        },
      };
    });
    const capitalId = sessionState(session).cities.find(
      (city) => city.ownerId === sessionState(session).humanPlayerId,
    )?.id;
    const hire = `c${capitalId}.hire.KNIGHT.${market.x},${market.y}`;
    const blast = `t.${mountain.x},${mountain.y}.blast_mountain`;
    const options = ok("options", "--session", session, "--all");
    const row = (id: string): string => {
      const found = options
        .split("\n")
        .find((line) => line.includes(`${id}  `));
      if (found === undefined) throw new Error(`${id} is not offered`);
      return found;
    };
    expect(row(hire)).toContain(
      `hire Knight on the Market at ${market.x},${market.y} for 14c, 1.5x its price (coins 30->16)`,
    );
    expect(row(hire)).toContain("does not use the city action");
    expect(row(blast)).toContain(
      "BLAST 5 damage on and around the tile, to your units too except the one that sets it:",
    );
    const hired = ok("do", "--session", session, hire);
    expect(hired).toContain(`OK ${hire}`);
    // The correction of the Goblin pass: a hire is not printed as TRAINED.
    expect(hired).toContain(
      `(S0 Knight) at the Market of c${capitalId} @${market.x},${market.y} for 14c`,
    );
    expect(hired).toContain("  HIRED u");
    expect(hired).not.toContain("TRAINED");
    const state = sessionState(session);
    expect(
      state.units.find(
        (unit) => unit.at.x === market.x && unit.at.y === market.y,
      ),
    ).toMatchObject({ role: "KNIGHT", ownerId: state.humanPlayerId });
    // The Market is taken for this turn, and the city action is unused.
    expect(offeredIds(session).filter((id) => id.includes(".hire."))).toEqual(
      [],
    );
    expect(ok("view", "--session", session)).toContain("action ready");
    expect(ok("do", "--session", session, blast)).toContain(`OK ${blast}`);
    const tech = ok("tech", "--session", session);
    expect(tech).toContain("Forest cover: your units in Forest defend at ×1.5");
    expect(tech).toContain("Hire: each Market hires one extra unit a turn");
  });

  // Tuning 4 (`pulp_wars-w49.3`): the staged positions and the rules the
  // harness states for them.
  it("starts every lab, offers commands in it, and replays it", () => {
    const listing = ok("lab");
    for (const lab of Object.keys(TEXT_PLAY_LABS_V7))
      expect(listing).toContain(`  ${lab}  `);
    // Tuning 6 (`pulp_wars-w49.6`): the three breakthrough labs, one per
    // attacking faction.
    const attackers: Readonly<Record<string, readonly [string, string]>> = {
      LAB_SIEGE: ["ORIGINAL", "Human"],
      LAB_BACKLINE: ["ORIGINAL", "Human"],
      LAB_LATE: ["ORIGINAL", "Human"],
      LAB_BREAKTHROUGH: ["ORIGINAL", "Human"],
      LAB_BREAKTHROUGH_GOBLIN: ["GOBLIN", "Goblin"],
      LAB_BREAKTHROUGH_UNDEAD: ["UNDEAD", "Undead"],
      // The Goblin pass (`pulp_wars-w49.12`): the player is the Goblins.
      LAB_GOBLIN_MID: ["ORIGINAL", "Human"],
      // The Undead pass (`pulp_wars-w49.13`): the player is the Undead.
      LAB_UNDEAD_MID: ["ORIGINAL", "Human"],
      // The Martian pass (`pulp_wars-w49.14`): the player is the Martians.
      LAB_MARTIAN_MID: ["ORIGINAL", "Human"],
      // The Dinosaur pass (`pulp_wars-w49.15`): the player is the Dinosaurs.
      LAB_DINOSAUR_MID: ["ORIGINAL", "Human"],
      // Step two of the Ice Folk pass (`pulp_wars-w49.27`): the player is
      // the Ice Folk.
      LAB_ICE_FOLK_MID: ["ORIGINAL", "Human"],
      // Step two of the Dwarf pass (`pulp_wars-w49.28`): the player is the
      // Dwarves.
      LAB_DWARF_MID: ["ORIGINAL", "Human"],
      // The Cult's tricks (`pulp_wars-mch9.8`): the player is the Cultists.
      LAB_CULT_MID: ["ORIGINAL", "Human"],
    };
    expect(Object.keys(TEXT_PLAY_LABS_V7)).toEqual(Object.keys(attackers));
    for (const lab of Object.keys(TEXT_PLAY_LABS_V7)) {
      const [faction, name] = attackers[lab] ?? ["", ""];
      const [own, ownName] =
        lab === "LAB_GOBLIN_MID"
          ? ["GOBLIN", "Goblin"]
          : lab === "LAB_UNDEAD_MID"
            ? ["UNDEAD", "Undead"]
            : lab === "LAB_MARTIAN_MID"
              ? ["MARTIAN", "Martian"]
              : lab === "LAB_DINOSAUR_MID"
                ? ["DINOSAUR", "Dinosaur"]
                : lab === "LAB_ICE_FOLK_MID"
                  ? ["ICE_FOLK", "Ice Folk"]
                  : lab === "LAB_DWARF_MID"
                    ? ["DWARF", "Dwarf"]
                    : lab === "LAB_CULT_MID"
                      ? ["CULT", "Cultists"]
                      : ["ORIGINAL", "Human"];
      const session = path.join(root, `${lab}.json`);
      const started = ok("lab", "--session", session, lab);
      expect(started).toContain(`LAB ${lab}:`);
      expect(started).toContain(`S0 ${ownName} (you)`);
      expect(started).toContain(`S1 ${name} (AI)`);
      expect(started).toContain("YOUR TURN");
      const state = sessionState(session);
      expect(state.setup).toMatchObject({
        mapType: "MISSION",
        factions: [own, faction],
        mission: { id: lab },
      });
      if (lab === "LAB_GOBLIN_MID") {
        // The three unit rules of the Goblin pass, on the unit lines.
        expect(started).toContain("| its bombs get no Gang Up");
        expect(started).toContain(
          "| Blast-proof: blasts and bomb splash don't hurt it",
        );
        expect(started).toContain("| Crash: can Kaboom after attacking");
        expect(started).toContain("YOU PLAY THE GOBLINS");
        // The correction of the Goblin pass: the Coins the first turn
        // opens with (the text said 20c), the rocket's Gang Up, and a
        // Kaboom preview that lists the units hit and no others (it
        // printed every unit on the board).
        expect(started).toContain("35c in hand on the first turn");
        expect(started).toContain("YOUR TURN | coins 35 |");
        expect(started).toContain("| its rockets get Gang Up +1 at most");
        const lone = state.units.find(
          (unit) => unit.role === "FIGHTER" && unit.at.x === 1,
        );
        if (lone === undefined) throw new Error("no Goblin at x 1");
        expect(
          ok("options", "--session", session, "--unit", `u${lone.id}`),
        ).toContain(
          // `pulp_wars-w49.35`: the Goblin's Kaboom is 6 (5 before).
          `u${lone.id}.kaboom  kaboom | blast 6 at ${lone.at.x},${lone.at.y}: hits nobody | enemy 0 damage, 0 kills; yours 0 damage, 0 kills | this unit dies`,
        );
      }
      if (lab === "LAB_CULT_MID") {
        // The Cult's tricks (`pulp_wars-mch9.8`): the lab's text, its
        // Favour, and the tricks its first turn offers. It is started and
        // read here; nobody plays it.
        expect(started).toContain("YOU PLAY THE CULTISTS");
        expect(started).toContain("YOUR TURN | coins 35 |");
        expect(started).toContain("favour 12");
        const ids = offeredIds(session);
        for (const pattern of [
          /^u\d+\.summon\.u\d+\.\d+,\d+$/,
          /^u\d+\.tentacle\.\d+,\d+$/,
          /^u\d+\.switch\.u\d+$/,
          /^u\d+\.starfall\.\d+,\d+$/,
        ])
          expect(
            ids.some((id) => pattern.test(id)),
            String(pattern),
          ).toBe(true);
      }
      if (lab === "LAB_DWARF_MID") {
        // Step two of the Dwarf pass (`pulp_wars-w49.28`): the lab's text,
        // and a mound on the map (the view printed nothing for one).
        expect(started).toContain("YOU PLAY THE DWARVES");
        expect(started).toContain("YOUR TURN | coins 35 |");
        expect(ok("do", "--session", session, "u61.tunnel.8,2")).toContain(
          "UNIT_TUNNELLED playerId=S0 unitId=u61(S0 Steam Mole) from=6,3 to=8,2",
        );
        const mound = ok("view", "--session", session);
        expect(mound).toContain("|.---0##|");
        expect(mound).toContain(
          "u61 Steam Mole [GUARD] @8,2 hp 16/16 atk 2 def 2.5 mov 1 rng 1 home c7 spent options 0 | BURROWED: a mound; it surfaces at your next turn start",
        );
      }
      if (lab === "LAB_UNDEAD_MID") {
        // The Undead pass: Bones on the Skeleton lines, the Human Guard's
        // rule beside it, the Coins of the first turn, and the Vampire's
        // and the Abomination's abilities on the train and tech lines.
        expect(started).toContain("YOU PLAY THE UNDEAD");
        expect(started).toContain("35c in hand on the first turn");
        expect(started).toContain("YOUR TURN | coins 35 |");
        expect(started).toContain(
          "| Bones: Defense 3 against attacks from 2 or more tiles",
        );
        expect(started).toContain(
          "| Open to ranged: Defense 1 against attacks from 2 or more tiles",
        );
        // Was "ATTACK, LIFESTEAL, ..." with no CAPTURE: any land unit can
        // capture a city since `pulp_wars-ke95` (7r64).
        expect(ok("view", "--session", session, "--full")).toMatch(
          /Vampire .*abilities: ATTACK, CAPTURE, LIFESTEAL, UNANSWERED, ESCAPE/,
        );
        expect(ok("tech", "--session", session)).toMatch(
          /unit Vampire \[KNIGHT\] 9c .*abilities CAPTURE,LIFESTEAL,UNANSWERED,ESCAPE/,
        );
        expect(ok("help")).toContain("LAB_UNDEAD_MID: the Undead");
        // The correction: Carrion on the Ghoul, the Lich's Plague behind
        // Pestilence, why a Guard strikes back hard, and the Human side as
        // it is at the start.
        expect(started).toContain(
          "| Carrion: +1 Attack against a Bitten or Plagued unit",
        );
        expect(started).toContain("| Plague needs Pestilence");
        expect(started).toContain(
          "| strikes back with its Defense 3, not its Attack",
        );
        expect(started).toContain(
          "2 Knights, 2 Guards and 5 Fighters at the start (and 30c on their first turn, which buys more)",
        );
        expect(ok("tech", "--session", session)).toMatch(/Pestilence/);
      }
      if (lab === "LAB_MARTIAN_MID") {
        // The Martian pass: the Coins of the first turn, the Force Field
        // behind its technology on the unit lines, and the heat ray (Heat
        // Sinks no longer changes it since `pulp_wars-bxpj`, 7r145).
        expect(started).toContain("YOU PLAY THE MARTIANS");
        expect(started).toContain("35c in hand on the first turn");
        expect(started).toContain("YOUR TURN | coins 35 |");
        expect(started).toContain("cities 5 | units 15");
        expect(started).toContain(
          "| Force Field (the Force Fields technology, which also trains it): your units that start a turn next to it have Shield 4",
        );
        expect(started).toContain(
          "heat ray: full Attack every turn it has not moved, half Attack after moving",
        );
        expect(started).not.toContain("with Heat Sinks it");
        expect(started).toContain(
          "your Ray Gunners fire at full power every turn they stand and at half power after moving",
        );
        expect(ok("help")).toContain("LAB_MARTIAN_MID: the Martians");
        // The correction: the field's hold (the Brain's cooldown line went
        // with its Cooling in 7r145), Beam
        // Down from any city, where the Colossus comes from, and the
        // Martian units' own map codes.
        expect(started).toContain(
          "and at full HP one attack cannot kill them (1 HP left)",
        );
        expect(started).not.toContain("Psychic Command every second turn");
        expect(started).toContain(
          "| Beam Down: sets one of your units down beside itself, lifted from on or beside ANY of your city centers or from up to 2 tiles away",
        );
        expect(started).toContain(
          // The reward ladder rework (`pulp_wars-zypi`): every level from 5
          // offers the giant or the Treasury (the economy rejig, 7r54: once
          // per city, from level 6).
          "giant unit: every level of this city from 5 offers a free Colossus or 10 Coins",
        );
        expect(started).toContain(
          "Martian units: Gr grunt Sa saucer RG ray gunner SP shield projector Br brain Tr tripod Mo mothership Co colossus",
        );
        expect(started).toMatch(/0Mo\|/);
        expect(started).toMatch(/0Tr\|/);
        expect(started).not.toMatch(/0Kn\|/);
        const tech = ok("tech", "--session", session);
        expect(tech).toMatch(/Force Fields/);
        expect(tech).toMatch(/Heat Sinks/);
      }
      if (lab === "LAB_DINOSAUR_MID") {
        // The Dinosaur pass: the Coins and the counts of the first turn
        // (12 units and the Egg), the Egg's own line, and the Dinosaur
        // unit rules on the unit lines in the faction's own words.
        expect(started).toContain("YOU PLAY THE DINOSAURS");
        expect(started).toContain("35c in hand on the first turn");
        expect(started).toContain("YOUR TURN | coins 35 |");
        expect(started).toContain("cities 5 | units 13");
        expect(started).toContain("12 units and the Egg");
        expect(started).toMatch(
          // (Revision 3 of the lab, 7r56: with Nesting the Egg has 10 HP.)
          /Egg\(T-Rex\) \[KNIGHT\] @3,7 hp 10\/10 .* hatches in 2 \| an Egg: cannot move or fight/,
        );
        expect(started).not.toMatch(/Egg\(T-Rex\).*Overrun/);
        expect(started).toContain(
          "| Pack Hunt: +1 Attack against a unit next to one of your dinosaurs",
        );
        expect(started).toContain(
          "| Gore: +1 Attack after moving this turn (with Wallbreaker +1 per tile, up to +2).",
        );
        expect(started).toContain(
          "| Acid: Its attacks ignore Forest and Mountain cover, Walls, and Field Defense.",
        );
        expect(started).toContain(
          "| Armoured: Takes 1 less damage from every hit, to a minimum of 1.",
        );
        expect(started).toContain(
          "| Hatch: Uses the Shaman's action: an Egg next to it hatches now",
        );
        expect(started).toContain(
          "| Grows with kills: Big after 1 kill (+4 HP)",
        );
        expect(started).toContain("| fills 2 slots");
        // The technologies under the faction's own names.
        // (Tier 2 with the lab's five cities: 7 + 8 since the economy
        // rejig, `pulp_wars-w49.16`; 16 as the tenth technology before.)
        // (Revision 3 of the lab, 7r56: Nesting, the Ankylosaurus's
        // technology, is owned; Wallbreaker, behind it, is on offer for
        // the tier 3 price with five cities, 7 + 12 since 7r81.)
        expect(started).toContain('FORTIFICATION "Nesting"');
        expect(started).not.toContain('FORTIFICATION "Nesting" 15c');
        expect(started).toContain('EXPLOSIVES "Wallbreaker" 19c');
        expect(started).toContain("eight free unit slots");
        expect(ok("help")).toContain("LAB_DINOSAUR_MID: the Dinosaurs");
        const tech = ok("tech", "--session", session);
        expect(tech).toContain(
          "Eggs have +4 HP; +1 unit slot in every city [NESTING]",
        );
        expect(tech).toContain(
          "A Triceratops's run-up counts 2 tiles (up to +2 Attack); dinosaurs ignore City Walls [WALLBREAKER]",
        );
        expect(tech).toContain("a hired dinosaur arrives hatched");
        expect(tech).toMatch(
          // (The ninth unit, 7r55: the Triceratops is the heavy role.)
          /unit Triceratops \[SWORDSMAN\] 8c .*laid as an Egg next to the city, hatches in 2 turns/,
        );
        // The Shaman can hatch the Egg on the first turn.
        expect(
          offeredIds(session).some((id) => /\.hatch\.u\d+$/.test(id)),
        ).toBe(true);
        // The correction of the Dinosaur pass: the faction's own map
        // codes (a Triceratops read `Ct`, as the enemy's Catapult), the
        // reason a unit of two slots is not offered, the Chopping Block
        // and its technology by name, and the run-up of a Triceratops's
        // Move before it is made.
        expect(started).toContain(
          "Dinosaur units: Cv caveman Rp raptor Sp spitter Ak ankylosaurus Sh shaman Tc triceratops Sg stegosaurus Tx t-rex Bo brontosaurus",
        );
        expect(started).toMatch(/00Tc\|/);
        expect(started).toMatch(/0Ak\|/);
        expect(started).toMatch(/00Sp\|/);
        expect(started).not.toMatch(/00Ct\|/);
        expect(started).toContain(
          "Triceratops 8c (needs 2 free slots, the city has 1)",
        );
        expect(started).not.toContain("Triceratops 8c (not offered)");
        expect(tech).toContain('SAWMILLING "Timber"');
        expect(tech).toContain('cmd BUILD_SAWMILL "Chopping Block"');
        const charger = state.units.find(
          (unit) =>
            unit.role === "SWORDSMAN" && unit.ownerId === state.humanPlayerId,
        );
        if (charger === undefined) throw new Error("no Triceratops");
        expect(
          ok("options", "--session", session, "--unit", `u${charger.id}`),
        ).toMatch(/run-up 1 tile: Gore \+1 Attack/);
        // With Wallbreaker (a second session; Nesting is owned since
        // revision 3 of the lab, so Wallbreaker is bought at once) a tile
        // one step away is also offered by two tiles.
        const second = path.join(root, "dinosaur-run.json");
        ok("lab", "--session", second, lab);
        ok("do", "--session", second, "r.EXPLOSIVES");
        const later = sessionState(second);
        const runner = later.units.find(
          (unit) =>
            unit.role === "SWORDSMAN" &&
            unit.ownerId === later.humanPlayerId &&
            unit.form === "LAND",
        );
        if (runner === undefined) throw new Error("no Triceratops left");
        const all = ok(
          "options",
          "--session",
          second,
          "--unit",
          `u${runner.id}`,
        );
        const runUp =
          /^(u\d+\.run\.\d+,\d+) {2}move to \d+,\d+ .* via \d+,\d+.*run-up 2 tiles: Gore \+2 Attack/m.exec(
            all,
          );
        expect(runUp, all).not.toBeNull();
        expect(all).toMatch(/run-up 1 tile: Gore \+1 Attack/);
        const moved = ok("do", "--session", second, runUp?.[1] ?? "");
        expect(moved).not.toContain("REJECTED");
        expect(ok("verify", "--session", second)).toContain("VERIFIED");
        // The debrief names technologies and units as the faction does.
        const debrief = path.join(root, "dinosaur-debrief.md");
        ok("debrief", "--session", second, "--out", debrief, "--reveal-hidden");
        const written = readFileSync(debrief, "utf8");
        expect(written).toContain('FORTIFICATION "Nesting"');
        expect(written).toContain('EXPLOSIVES "Wallbreaker"');
        expect(written).not.toMatch(/^TRAINED .*CATAPULT/m);
      }
      const ids = offeredIds(session);
      expect(
        ids.some((id) => /^u\d+\.m\./.test(id)),
        lab,
      ).toBe(true);
      // One turn each way, then the replay from the setup.
      ok("end", "--session", session);
      expect(sessionState(session).round).toBe(2);
      expect(ok("verify", "--session", session)).toContain("VERIFIED");
    }
    const unknown = run("lab", "--session", path.join(root, "x.json"), "NOPE");
    expect(unknown.exitCode).toBe(1);
    expect(unknown.output).toContain("LAB_SIEGE");
    // Step two of the Dwarf pass (`pulp_wars-w49.28`): twelve labs, each
    // started, played a turn each way, and replayed (about 30 seconds on an
    // idle machine; 120 was exceeded under load).
  }, 240_000);

  it("groups many offers of one kind and states the tuning-4 rules in LAB_LATE", () => {
    const session = path.join(root, "late-options.json");
    const started = ok("lab", "--session", session, "LAB_LATE");
    // The view: Barracks, land trade +1, and the notes of the unit lines.
    expect(started).toContain("barracks x1: +1 unit slot(s)");
    expect(started).toContain("Trade +1: linked to another of your cities");
    expect(started).toContain("| cannot move and attack in the same turn");
    expect(started).toContain(
      "| Overrun: after a kill it advances onto the victim's tile and may attack again from there, with no limit",
    );
    expect(started).toContain(
      "| Slips past: enemy zones of control do not stop it",
    );
    const options = ok("options", "--session", session);
    const total = Number(/OFFERED (\d+):/.exec(options)?.[1]);
    expect(total).toBeGreaterThan(500);
    // Hundreds of offers, tens of lines: Roads, Monuments and each Market's
    // hires are one line each.
    expect(options.split("\n").length).toBeLessThan(140);
    expect(options).toMatch(/^t\.x,y\.build_road {2}x\d+ at /m);
    expect(options).toMatch(/^t\.x,y\.monument\.EXPLORER {2}x\d+ at /m);
    expect(options).toMatch(
      /^c\d+\.hire\.ROLE\.\d+,\d+ {2}x8 hire on the Market at .*Knight \[KNIGHT\] 14c \| Champion \[SWORDSMAN\] 9c/m,
    );
    // Every grouped offer is still an id the harness accepts.
    const road = /^t\.x,y\.build_road {2}x\d+ at (\d+,\d+)/m.exec(options)?.[1];
    expect(offeredIds(session)).toContain(`t.${road}.build_road`);
    // Tuning 5 (`pulp_wars-w49.4`) removed Drill.
    expect(ok("options", "--session", session, "--all")).not.toContain(
      ".drill",
    );
    // Research is priced by the cities owned (the economy rejig,
    // `pulp_wars-w49.16`; by the technologies owned from tuning 4 to 7r53).
    const tech = ok("tech", "--session", session);
    expect(tech).toContain(
      "cities 6 (price = tier 1: 5c +1c, tier 2: 6c +2c, tier 3: 7c +3c per city you own beyond the first; technologies owned do not matter)",
    );
    // Tier 3 with six cities: 7 + 15 since 7r81 (`pulp_wars-w49.40`; 9 +
    // 15 before, and 24 as the seventeenth technology under tuning 6).
    // (The ninth unit, 7r55: the harness prints the ID and then the name
    // wherever the two differ.)
    expect(tech).toContain('T3 PLANNING "Land Grants" | AVAILABLE 22c');
    expect(tech).toContain(
      "cmd BUILD_MARKET (6c; a Market pays 2 or 3 Coins every turn: 1, plus 1 for each family of buildings beside it (farms, timber, metal), 3 at most; needs one of your Farms, Lumber Camps, Mines or their mills next to it)",
    );
    expect(tech).toContain(
      "Pillage: destroy an enemy building under your unit for +3 Coins; a Raider may still move away afterwards",
    );
    expect(tech).toContain(
      "Forest march: none of your units stops on entering Forest",
    );
  }, 120_000);

  it("previews a blast outside the territory with its price, and warns on Ore", () => {
    const session = path.join(root, "siege-blast.json");
    ok("lab", "--session", session, "LAB_SIEGE");
    ok("do", "--session", session, "r.EXPLOSIVES", "u2.m.5,5", "--end");
    // (Explosives costs 10 Coins with the lab's two cities since 7r81,
    // `pulp_wars-w49.40`; 12 since the economy rejig, `pulp_wars-w49.16`,
    // and 16 as the ninth technology before. With one turn of income the
    // 60 Coins are 66.)
    const blast = ok("options", "--session", session, "--tile", "6,5");
    expect(blast).toContain(
      "t.6,5.blast_mountain  blast mountain at 6,5 (mountain neutral) | cost 3c (coins 66->63; not your territory, so no population) | BLAST 5 damage on and around the tile, to your units too except the one that sets it:",
    );
    expect(blast).not.toContain("no exact public preview");
    // Three Guards; the Fighter that sets the charge is not hit (tuning 5).
    expect(blast.match(/ -5/g)).toHaveLength(3);
    expect(blast).toContain("sets the charge and is not hit");
    const done = ok("do", "--session", session, "t.6,5.blast_mountain");
    expect(done).toContain("EXPLOSION_RESOLVED");
    expect(done.match(/damage=5 shieldDamage=0/g)).toHaveLength(3);
    expect(done).toContain("FIELD_DEFENSE_DESTROYED at=7,6 reason=EXPLOSION");
    // An Ore Mountain: the line says what the blast gives up.
    patchState(session, (state) => ({
      ...state,
      board: {
        ...state.board,
        tiles: state.board.tiles.map((tile) =>
          tile.at.x === 1 && tile.at.y === 9
            ? {
                ...tile,
                terrain: "MOUNTAIN" as const,
                biome: "HIGHLANDS" as const,
                resource: "ORE" as const,
              }
            : tile,
        ),
      },
    }));
    expect(ok("options", "--session", session, "--tile", "1,9")).toContain(
      "WARNING Ore here: blasting it gives up a Mine (+2 population)",
    );
  }, 120_000);

  // Tuning 7 (`pulp_wars-w49.10`): the defects of the round-6 hand play.
  /**
   * The seat's unit as `role`, and the other seat's units replaced by
   * `enemies` on explored Grass exactly two tiles from it.
   */
  const surrounded = (
    name: string,
    role: "FIGHTER" | "RAIDER",
    enemies: readonly ("FIGHTER" | "GUARD")[],
    activation: Partial<GameStateV7["units"][number]["activation"]> = {},
  ): { session: string; mine: number; enemyIds: number[] } => {
    const session = newSession(name);
    let mineId = 0;
    const enemyIds: number[] = [];
    patchState(session, (state) => {
      const mine = state.units.find(
        (unit) => unit.ownerId === state.humanPlayerId,
      );
      const other = state.units.find(
        (unit) => unit.ownerId !== state.humanPlayerId,
      );
      const me = state.players.find(
        (player) => player.id === state.humanPlayerId,
      );
      if (mine === undefined || other === undefined || me === undefined)
        throw new Error("no unit");
      mineId = mine.id;
      const tiles = state.board.tiles
        .filter(
          (tile) =>
            tile.terrain === "GRASS" &&
            tile.site === null &&
            Math.max(
              Math.abs(tile.at.x - mine.at.x),
              Math.abs(tile.at.y - mine.at.y),
            ) === 2 &&
            me.explored.some(
              (where) => where.x === tile.at.x && where.y === tile.at.y,
            ) &&
            !state.units.some(
              (unit) => unit.at.x === tile.at.x && unit.at.y === tile.at.y,
            ),
        )
        .slice(0, enemies.length);
      if (tiles.length !== enemies.length) throw new Error("no room");
      const placed = enemies.map((enemyRole, index) => {
        const maxHp = effectiveRoleRuleV7(enemyRole, "UNDEAD").maxHp;
        const id = index === 0 ? other.id : state.nextEntityId + index - 1;
        enemyIds.push(id);
        return {
          ...other,
          id: id as typeof other.id,
          role: enemyRole,
          hp: maxHp,
          maxHp,
          at: (tiles[index] as (typeof tiles)[number]).at,
        };
      });
      const maxHp = effectiveRoleRuleV7(role, "ORIGINAL").maxHp;
      return {
        ...state,
        nextEntityId: (state.nextEntityId +
          enemies.length) as typeof state.nextEntityId,
        players: state.players.map((player) =>
          player.id === state.humanPlayerId
            ? { ...player, researchedTechs: [...TECHNOLOGY_IDS_V7] }
            : player,
        ),
        units: [
          {
            ...mine,
            role,
            hp: maxHp,
            maxHp,
            activation: { ...mine.activation, ...activation },
          },
          ...placed,
        ],
      };
    });
    return { session, mine: mineId, enemyIds };
  };

  it("estimates an enemy's attack by what the unit can do, and adds the worst case of all of them", () => {
    // Two Skeletons and a Zombie, each two tiles from the seat's Fighter.
    // A Skeleton moves and attacks; a Zombie cannot attack after it moved.
    const { session, mine, enemyIds } = surrounded("estimate", "FIGHTER", [
      "FIGHTER",
      "FIGHTER",
      "GUARD",
    ]);
    const own = ok("options", "--session", session, "--unit", `u${mine}`);
    expect(own).toContain(
      "ENEMY ATTACKS ON IT NEXT TURN (estimate from public information; each attacker alone, then all of them)",
    );
    const rows = own
      .split("\n")
      .filter((row) => row.includes("after moving into range"));
    expect(rows).toHaveLength(2);
    for (const row of rows) expect(row).toContain("Skeleton");
    const alone = rows.map((row) =>
      Number(/deals about (\d+)/.exec(row)?.[1] ?? "0"),
    );
    // The second hit lands on a weakened unit: more than the sum.
    const combined = /COMBINED worst case: all 2 in turn deal about (\d+)/.exec(
      own,
    );
    expect(Number(combined?.[1] ?? "0")).toBeGreaterThan(
      (alone[0] ?? 0) + (alone[1] ?? 0) - 1,
    );
    expect(own).toMatch(
      /Zombie\) @\d+,\d+: no attack on it next turn \(it cannot attack after it moves; it is 2 tiles away\)/,
    );
    // And from the Zombie's side.
    const zombie = ok(
      "options",
      "--session",
      session,
      "--unit",
      `u${enemyIds[2] ?? 0}`,
    );
    expect(zombie).toContain("WHAT IT WOULD DEAL TO YOUR UNITS NEXT TURN");
    expect(zombie).toContain("it can reach none of your units next turn");
    expect(zombie).not.toContain("after moving into range");
  });

  it("gives the reach of the Escape as the reason of a rejected Escape move", () => {
    // A Raider that has moved and attacked, with its Escape move left.
    const { session, mine } = surrounded("escape", "RAIDER", ["FIGHTER"], {
      moved: true,
      movedPathLength: 1,
      attacked: true,
      attacksUsed: 1,
      escapeAvailable: true,
    });
    const state = sessionState(session);
    const raider = state.units.find((unit) => unit.id === mine);
    if (raider === undefined) throw new Error("no Raider");
    expect(offeredIds(session).some((id) => id.startsWith(`u${mine}.m.`))).toBe(
      true,
    );
    const offered = new Set(offeredIds(session));
    const gap = (where: { x: number; y: number }): number =>
      Math.max(
        Math.abs(where.x - raider.at.x),
        Math.abs(where.y - raider.at.y),
      );
    // An explored, empty land tile the Escape does not reach.
    const far = state.board.tiles.find(
      (tile) =>
        tile.biome !== null &&
        gap(tile.at) >= 2 &&
        !offered.has(`u${mine}.m.${tile.at.x},${tile.at.y}`) &&
        (
          state.players.find((player) => player.id === state.humanPlayerId)
            ?.explored ?? []
        ).some((where) => where.x === tile.at.x && where.y === tile.at.y) &&
        !state.units.some(
          (unit) => unit.at.x === tile.at.x && unit.at.y === tile.at.y,
        ),
    );
    if (far === undefined) throw new Error("no far tile");
    const rejected = run(
      "do",
      "--session",
      session,
      `u${mine}.m.${far.at.x},${far.at.y}`,
    );
    expect(rejected.exitCode).toBe(1);
    expect(rejected.output).toContain(
      `the Raider's Escape does not reach it (${gap(far.at)} tiles away): after its attack it may still move to `,
    );
    expect(rejected.output).not.toContain("has already moved");
  });

  it("prints a Disband, and states the labs as they are", () => {
    const { session, mine } = surrounded("disband", "FIGHTER", ["FIGHTER"]);
    const at = sessionState(session).units.find((unit) => unit.id === mine)?.at;
    expect(ok("do", "--session", session, `u${mine}.disband`)).toContain(
      `DISBANDED u${mine}(S0 Fighter) @${at?.x},${at?.y} for +1c`,
    );
    const listing = ok("lab");
    expect(listing).toContain("a walled capital two tiles back");
    expect(listing).toContain("22c in hand, every unit slot full, 12c a turn");
    expect(listing).toContain(
      "13c in its first turn, 15c in its second and 19c a turn from its third",
    );
  });

  // Tuning 8 (`pulp_wars-w49.11`).
  it("breaks a fortified Defense down, explains the Muster and Engineer counts, keeps the glyph legend, and says why no city trains", () => {
    // A Marksman's shot on a Guard on a Field Defense in the Guard's own
    // territory: the Guard is open to ranged attacks (Defense 1) and the
    // Field Defense adds two levels.
    const session = path.join(root, "tuning-8-defense.json");
    ok(
      "new",
      "--session",
      session,
      "--map",
      "dry-land",
      "--size",
      "11",
      "--seed",
      SEED,
      "--factions",
      "original,original",
    );
    patchState(session, (state) => {
      const mine = state.units.find(
        (unit) => unit.ownerId === state.humanPlayerId,
      );
      const other = state.units.find(
        (unit) => unit.ownerId !== state.humanPlayerId,
      );
      if (mine === undefined || other === undefined) throw new Error("no unit");
      const land = (x: number, y: number): boolean =>
        state.board.tiles.some(
          (tile) =>
            tile.at.x === x &&
            tile.at.y === y &&
            (tile.terrain === "GRASS" || tile.terrain === "FOREST") &&
            tile.site === null,
        );
      // The Guard one step from its capital, the Marksman two steps on.
      const step = (
        [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
          [1, 1],
          [-1, 1],
          [1, -1],
          [-1, -1],
        ] as const
      ).find(
        ([dx, dy]) =>
          land(other.at.x + dx, other.at.y + dy) &&
          land(other.at.x + 3 * dx, other.at.y + 3 * dy),
      );
      if (step === undefined) throw new Error("no open line at the capital");
      const target = { x: other.at.x + step[0], y: other.at.y + step[1] };
      const stand = {
        x: other.at.x + 3 * step[0],
        y: other.at.y + 3 * step[1],
      };
      const guard = effectiveRoleRuleV7("GUARD", "ORIGINAL");
      return {
        ...state,
        players: state.players.map((player) => ({
          ...player,
          researchedTechs: [...TECHNOLOGY_IDS_V7],
          explored: state.board.tiles.map((tile) => tile.at),
        })),
        board: {
          ...state.board,
          tiles: state.board.tiles.map((tile) =>
            tile.at.x === target.x && tile.at.y === target.y
              ? { ...tile, fieldDefense: true }
              : tile,
          ),
        },
        units: state.units.map((unit) =>
          unit.id === mine.id
            ? { ...unit, role: "MARKSMAN" as const, at: stand }
            : {
                ...unit,
                role: "GUARD" as const,
                hp: guard.maxHp,
                maxHp: guard.maxHp,
                at: target,
              },
        ),
      };
    });
    const state = sessionState(session);
    const mine = state.units.find(
      (unit) => unit.ownerId === state.humanPlayerId,
    );
    if (mine === undefined) throw new Error("no unit");
    const shot = ok("options", "--session", session, "--unit", `u${mine.id}`)
      .split("\n")
      .find((row) => row.startsWith(`u${mine.id}.a.`));
    expect(shot).toContain("vs def 3 (1 open to ranged + fort 2)");

    // The ordinary view: the legend of the cell and of its marks, and what
    // the two achievements count.
    const plain = newSession("tuning-8-view");
    const view = ok("view", "--session", plain);
    expect(view).toContain("LEGEND cell = terrain feature mark owner unit");
    expect(view).toContain("  feature: C capital  c city  v neutral village");
    expect(view).not.toContain("  terrain: . grass");
    const full = ok("view", "--session", plain, "--full");
    expect(full).toContain("  terrain: . grass");
    expect(full).toMatch(
      /MUSTER \d+\/\d+ \(different unit kinds you can train that you have on the board at once; a reward-only unit does not count\)/,
    );
    expect(full).toMatch(
      /ENGINEER \d+\/7 \(highest output of one Windmill, Sawmill, Forge, or Workshop; Mines do not count; it counts your Farms, Lumber Camps, or Mines next to it on any of your cities' land\)/,
    );

    // The first unit stands on the capital's center: the section says why
    // nothing is offered, and so does a rejected training id.
    const reason = /nothing to train: (c\d+) center occupied/.exec(
      ok("options", "--session", plain),
    );
    if (reason === null) throw new Error("no reason is given");
    const city = reason[1] ?? "";
    const rejected = run("do", "--session", plain, `${city}.t.fighter`);
    expect(rejected.exitCode).toBe(1);
    expect(rejected.output).toContain(
      `nothing is offered for "${city}" now (center occupied)`,
    );
  });

  // The Undead hand pass at 7r55 (`pulp_wars-w49.20`).
  it("marks a Wight's Grave in the view, on the map, and in the tile's description, and says what a Move revealed", () => {
    // The Undead seat plays: only it knows of Graves (`pulp_wars-nvoz`).
    const session = newSession("wight-grave", "undead,original");
    const start = sessionState(session);
    const me = start.turnOrder[start.activeSeatIndex];
    if (me === undefined) throw new Error("no active seat");
    const undead = start.players.find((player) => player.faction === "UNDEAD");
    const mine = start.units.find((unit) => unit.ownerId === me);
    if (undead === undefined || mine === undefined)
      throw new Error("the arena is not as expected");
    // A free tile beside the seat's first unit: open land, no settlement.
    const beside = viewForV7(start, me).board.tiles.find(
      (tile) =>
        tile.explored &&
        tile.site === null &&
        tile.terrain === "GRASS" &&
        Math.max(
          Math.abs(tile.at.x - mine.at.x),
          Math.abs(tile.at.y - mine.at.y),
        ) === 1,
    );
    if (beside === undefined) throw new Error("no open tile beside the unit");
    const xy = `${beside.at.x},${beside.at.y}`;
    patchState(session, (state) => ({
      ...state,
      graves: [beside.at],
      ninthUnit: {
        ...state.ninthUnit,
        wightGraves: [{ at: beside.at, ownerId: undead.id }],
      },
    }));
    const view = ok("view", "--session", session, "--full");
    expect(view).toContain(`graves: ${xy} | Wight's Graves`);
    expect(view).toContain(
      `Wight's Graves (a Wight returns with 7 HP at its owner's turn start unless a unit stands there): ${xy}(S0, free)`,
    );
    expect(view).toContain("x grave  w Wight's marked Grave");
    // The map cell carries the mark `w` where a plain Grave has `x`.
    const row = view
      .split("\n")
      .find((line) => line.startsWith(`y${String(beside.at.y).padEnd(3)} |`));
    expect(row?.split("|")[beside.at.x + 1]?.[2]).toBe("w");
    // The Move onto it says so, and then a unit keeps the Wight down.
    const move = `u${mine.id}.m.${xy}`;
    expect(
      ok("options", "--session", session, "--unit", `u${mine.id}`),
    ).toContain(
      "WIGHT'S GRAVE of S0 (a Wight returns here with 7 HP at the start of S0's turn)",
    );
    ok("do", "--session", session, move);
    expect(ok("view", "--session", session)).toContain(
      `${xy}(S0, under u${mine.id}(S0 Skeleton))`,
    );
    // A plain Grave is still a `grave`.
    patchState(session, (state) => ({
      ...state,
      ninthUnit: { ...state.ninthUnit, wightGraves: [] },
    }));
    const plain = ok("view", "--session", session);
    expect(plain).toContain(`graves: ${xy}`);
    expect(plain).not.toContain("Wight's Graves");

    // A Human seat beside the same marks is told of none of them.
    const human = newSession("hidden-grave");
    patchState(human, (state) => {
      const dead = state.players.find((player) => player.faction === "UNDEAD");
      if (dead === undefined) throw new Error("no Undead seat");
      return {
        ...state,
        graves: [beside.at],
        ninthUnit: {
          ...state.ninthUnit,
          wightGraves: [{ at: beside.at, ownerId: dead.id }],
        },
      };
    });
    const blind = `${ok("view", "--session", human, "--full")}\n${ok("options", "--session", human)}`;
    expect(blind).not.toContain("graves:");
    expect(blind).not.toMatch(/WIGHT'S GRAVE|Wight's Graves \(/);

    // A `REVEALED` line names a village, a chest, or a curiosity among its
    // tiles; one with none of them is as short as it was.
    const scripted = playScripted(newSession("revealed")).transcript.join("\n");
    const revealed = scripted
      .split("\n")
      .filter((line) => line.trimStart().startsWith("REVEALED "));
    expect(revealed.length).toBeGreaterThan(0);
    const villages =
      /neutral villages: ([\d, ]+?)(?: \||$)/m
        .exec(scripted)?.[1]
        ?.split(" ") ?? [];
    for (const line of revealed) {
      const [tiles, among = ""] = line.split(" | among them: ");
      const listed = (tiles ?? "").split(": ")[1]?.split(" ") ?? [];
      for (const village of villages)
        if (listed.includes(village))
          expect(among).toContain(`village ${village}`);
      if (among !== "")
        expect(among).toMatch(/^(\w+ \d+,\d+)(, \w+ \d+,\d+)*$/);
    }
  });

  // Dwarf crowd control (`pulp_wars-w49.33`): the harness shows the
  // Barricades and offers the Whirl, the Barricade, and an attack on one.
  it("shows Barricades on the map and in the view, and offers Whirl, Barricade, and an attack on a Barricade", () => {
    const dwarfSession = (name: string): string => {
      const session = path.join(root, `${name}.json`);
      ok(
        "new",
        "--session",
        session,
        "--map",
        "dry-land",
        "--size",
        "11",
        "--seed",
        SEED,
        "--factions",
        "dwarf,original",
        "--seat",
        "0",
      );
      return session;
    };
    const session = dwarfSession("crowd-control");
    const start = sessionState(session);
    const me = start.turnOrder[start.activeSeatIndex];
    if (me === undefined) throw new Error("no active seat");
    const mine = start.units.find((unit) => unit.ownerId === me);
    const theirs = start.units.find((unit) => unit.ownerId !== me);
    if (mine === undefined || theirs === undefined)
      throw new Error("the arena is not as expected");
    const free = viewForV7(start, me).board.tiles.filter(
      (tile) =>
        tile.explored &&
        tile.site === null &&
        tile.terrain === "GRASS" &&
        !start.units.some(
          (unit) => unit.at.x === tile.at.x && unit.at.y === tile.at.y,
        ) &&
        Math.max(
          Math.abs(tile.at.x - mine.at.x),
          Math.abs(tile.at.y - mine.at.y),
        ) === 1,
    );
    const [enemyAt, barricadeAt] = free.map((tile) => tile.at);
    if (enemyAt === undefined || barricadeAt === undefined)
      throw new Error("no two open tiles beside the unit");
    const whirligig = effectiveRoleRuleV7("KNIGHT", "DWARF");
    patchState(session, (state) => ({
      ...state,
      units: state.units.map((unit) =>
        unit.id === mine.id
          ? {
              ...unit,
              role: "KNIGHT",
              hp: whirligig.maxHp,
              maxHp: whirligig.maxHp,
              captureEligible: false,
            }
          : unit.id === theirs.id
            ? { ...unit, at: enemyAt, captureEligible: false }
            : unit,
      ),
      barricades: [{ at: barricadeAt, ownerId: theirs.ownerId, hp: 10 }],
    }));
    const xy = `${barricadeAt.x},${barricadeAt.y}`;
    const view = ok("view", "--session", session, "--full");
    expect(view).toContain(
      `barricades (block every unit until destroyed): ${xy}(S1 10/10 HP)`,
    );
    expect(view).toContain("B barricade");
    const row = view
      .split("\n")
      .find((line) => line.startsWith(`y${String(barricadeAt.y).padEnd(3)} |`));
    expect(row?.split("|")[barricadeAt.x + 1]?.[2]).toBe("B");
    // `pulp_wars-befg`: the Whirligig's attack is the Whirl; its line lists
    // every unit hit.
    const ids = offeredIds(session);
    expect(ids).not.toContain(`u${mine.id}.whirl`);
    expect(ids).toContain(`u${mine.id}.a.u${theirs.id}`);
    expect(ids).toContain(`u${mine.id}.a.${xy}`);
    expect(
      ok("options", "--session", session, "--unit", `u${mine.id}`),
    ).toContain("| whirl, nobody hits back: ");
    ok("do", "--session", session, `u${mine.id}.a.u${theirs.id}`);
    expect(
      sessionState(session).units.find((unit) => unit.id === mine.id),
    ).toMatchObject({ activation: { attacked: true, handled: true } });

    // An Engineer builds one.
    const build = dwarfSession("crowd-control-engineer");
    const engineer = effectiveRoleRuleV7("CAPTAIN", "DWARF");
    patchState(build, (state) => ({
      ...state,
      units: state.units.map((unit) =>
        unit.id === mine.id
          ? {
              ...unit,
              role: "CAPTAIN",
              hp: engineer.maxHp,
              maxHp: engineer.maxHp,
              captureEligible: false,
            }
          : unit,
      ),
    }));
    const barricade = `u${mine.id}.barricade.${xy}`;
    expect(offeredIds(build)).toContain(barricade);
    ok("do", "--session", build, barricade);
    expect(sessionState(build).barricades).toEqual([
      { at: barricadeAt, ownerId: me, hp: 10 },
    ]);
  });

  it("places the human seat's giant at the front with lab --giant, and replays it", () => {
    // The giants' signatures (`pulp_wars-w49.30`): the Troll for the
    // Goblin lab, ready, full, homed to the capital, two tiles or more
    // from every hostile unit; the replay places it the same way.
    const session = path.join(root, "giant.json");
    const plain = path.join(root, "giant-plain.json");
    ok("lab", "--session", plain, "LAB_GOBLIN_MID");
    const output = ok("lab", "--session", session, "LAB_GOBLIN_MID", "--giant");
    const state = sessionState(session);
    const before = sessionState(plain);
    const owner = state.players.find(
      (player) => player.id === state.humanPlayerId,
    );
    const giants = state.units.filter(
      (unit) =>
        unit.ownerId === state.humanPlayerId &&
        unit.role === "JUGGERNAUT" &&
        !before.units.some((other) => other.id === unit.id),
    );
    expect(giants).toHaveLength(1);
    const giant = giants[0];
    if (giant === undefined || owner === undefined) throw new Error("no giant");
    expect(giant).toMatchObject({
      hp: effectiveRoleRuleV7("JUGGERNAUT", "GOBLIN").maxHp,
      homeCityId: owner.originalCapitalCityId,
      form: "LAND",
    });
    for (const unit of state.units)
      if (unit.ownerId !== state.humanPlayerId)
        expect(
          Math.max(
            Math.abs(unit.at.x - giant.at.x),
            Math.abs(unit.at.y - giant.at.y),
          ),
        ).toBeGreaterThanOrEqual(2);
    expect(output).toContain(`u${giant.id}`);
    // It may act at once.
    expect(
      queryPlayerCommandsV7(viewForV7(state, state.humanPlayerId)).some(
        (command) => "unitId" in command && command.unitId === giant.id,
      ),
    ).toBe(true);
    ok("end", "--session", session);
    expect(ok("verify", "--session", session)).toContain("VERIFIED");
    // Only the middle-game labs take it.
    const refused = run(
      "lab",
      "--session",
      path.join(root, "giant-late.json"),
      "LAB_LATE",
      "--giant",
    );
    expect(refused.exitCode).toBe(1);
    expect(refused.output).toContain("--giant works with");
  });

  // The Cult's Favour (`pulp_wars-mch9.4`): the harness prints the Favour
  // and offers the Sacrifice, the Seizure, and the Offering with what they
  // pay. A constructed position on the seat's own turn; no turn is ended.
  it("prints the Cult's Favour, and offers a Sacrifice, a Seizure, and an Offering", () => {
    // A Summoner with the Thing beside it, a broken Human Knight held by an
    // Initiate, a level-2 capital with 2 population, and 7 Favour. The
    // session is written by hand, at command 0 of the seat's own turn.
    const field = withFavourV7(
      withFarmsV7(
        cultFieldV7([
          { seat: 0, role: "CAPTAIN", at: { x: 5, y: 2 } },
          { seat: 0, role: "FIGHTER", at: { x: 6, y: 4 } },
          { seat: 0, role: "JUGGERNAUT", at: { x: 4, y: 1 } },
          { seat: 1, role: "KNIGHT", at: { x: 5, y: 3 }, hp: 5 },
        ]),
        0,
        2,
      ),
      0,
      7,
    );
    const session = path.join(root, "cult-favour.json");
    writeFileSync(
      session,
      JSON.stringify({
        format: "pulp-wars-text-play-session",
        version: 1,
        rulesetId: RULESET_7_ID,
        seat: 0,
        playerId: field.humanPlayerId,
        setup: field.setup,
        commands: [],
        state: field,
        stateHash: canonicalHash(field),
        journal: { rounds: [], notes: [], observed: [] },
      }),
    );
    const tech = ok("tech", "--session", session);
    expect(tech).toContain(
      "Offering: a city gives up 2 population for 6 Favour [OFFERING]",
    );
    expect(tech).toContain(
      "Summoners Sacrifice your own units and Seize badly hurt enemies for Favour, and Summon Horrors with it [SUMMONER_SUPPORT]",
    );
    const state = sessionState(session);
    const view = ok("view", "--session", session);
    expect(view).toContain("| favour 7/30 |");
    expect(view).toMatch(/S0 Cultists \(you\) active [^>]* favour 7\/30/);
    expect(view).not.toMatch(/S1 Human[^>\n]* favour/);
    const unit = (role: string) => {
      const found = state.units.find((candidate) => candidate.role === role);
      if (found === undefined) throw new Error(`no ${role}`);
      return found.id;
    };
    const city = state.cities.find(
      (candidate) => candidate.ownerId === state.humanPlayerId,
    );
    if (city === undefined) throw new Error("no Cult city");
    const sacrifice = `u${unit("CAPTAIN")}.sacrifice.u${unit("JUGGERNAUT")}`;
    const seize = `u${unit("CAPTAIN")}.seize.u${unit("KNIGHT")}`;
    const offering = `c${city.id}.offering`;
    expect(offeredIds(session)).toEqual(
      expect.arrayContaining([sacrifice, seize, offering]),
    );
    for (const command of queryPlayerCommandsV7(
      viewForV7(state, state.humanPlayerId),
    ))
      if (
        command.kind === "SACRIFICE" ||
        command.kind === "SEIZE" ||
        command.kind === "OFFERING"
      )
        expect([sacrifice, seize, offering]).toContain(
          textPlayCommandIdV7(command),
        );
    const options = ok("options", "--session", session, "--all");
    expect(options).toContain("+12 Favour, its value (favour 7->19)");
    expect(options).toContain("+18 Favour, twice its value (favour 7->25)");
    expect(options).toContain(
      "OFFERING: the city gives up 2 population for good (pop 2/3 -> 0/3) | +6 Favour (favour 7->13) | uses the city action",
    );
    const seized = ok("do", "--session", session, seize);
    expect(seized).toMatch(/SEIZED .* for \+18 Favour/);
    expect(seized).toContain("+18 from a Seizure (now 25/30)");
    const offered = ok("do", "--session", session, offering);
    expect(offered).toContain("-2 population for +6 Favour");
    // The cap (`pulp_wars-mch9.32`): 25 + 6 stops at 30, and 1 is lost.
    expect(offered).toContain(
      "+6 from an Offering (now 30/30; 1 lost above the cap)",
    );
    expect(ok("view", "--session", session)).toContain("| favour 30/30 |");
    // The Summoner has acted: no Sacrifice is left on offer.
    expect(offeredIds(session)).not.toContain(sacrifice);
  });

  // The Cult's channel (`pulp_wars-mch9.5`): the harness names a Horror,
  // prints its strands against its Control, and offers Summon, Channel,
  // Anchor, and Boo! with what each does (and the Idol Bearer's standing
  // idol since `pulp_wars-mch9.33`). A constructed position
  // on the seat's own turn; no turn is ended.
  it("prints the Cult's channel, and offers Summon, Channel, Anchor, and Boo!", () => {
    // A Summoner with an Initiate beside it and 6 Favour; a Horror with an
    // Idol Bearer, a second Initiate, and the Thing near it, and a Human
    // Fighter beside the Horror.
    const field = withHorrorV7(
      withFavourV7(
        cultFieldV7([
          { seat: 0, role: "CAPTAIN", at: { x: 5, y: 2 } },
          { seat: 0, role: "FIGHTER", at: { x: 6, y: 2 } },
          { seat: 0, role: "GUARD", at: { x: 2, y: 5 } },
          { seat: 0, role: "FIGHTER", at: { x: 2, y: 4 } },
          { seat: 0, role: "JUGGERNAUT", at: { x: 1, y: 4 } },
          { seat: 1, role: "FIGHTER", at: { x: 3, y: 2 } },
        ]),
        0,
        6,
      ),
      0,
      { x: 2, y: 2 },
    );
    const session = path.join(root, "cult-channel.json");
    writeFileSync(
      session,
      JSON.stringify({
        format: "pulp-wars-text-play-session",
        version: 1,
        rulesetId: RULESET_7_ID,
        seat: 0,
        playerId: field.humanPlayerId,
        setup: field.setup,
        commands: [],
        state: field,
        stateHash: canonicalHash(field),
        journal: { rounds: [], notes: [], observed: [] },
      }),
    );
    const state = sessionState(session);
    const at = (x: number, y: number) => {
      const found = state.units.find(
        (candidate) => candidate.at.x === x && candidate.at.y === y,
      );
      if (found === undefined) throw new Error(`no unit at ${x},${y}`);
      return found.id;
    };
    const horror = at(2, 2);
    const view = ok("view", "--session", session, "--full");
    // The Horror is named for what it is, with its code and its strands.
    expect(view).toContain(`u${horror} Horror [HORROR] @2,2 hp 18/18`);
    // Unbound (`pulp_wars-mch9.6`): and whom it would go for if it broke,
    // and why (the Cult redesign, `pulp_wars-mch9.35`: the Initiate two
    // tiles off before the Fighter beside it).
    expect(view).toContain(
      `daemon: strands 0/1 (UNBOUND at its turn start; it would go for u${at(2, 4)} (a cultist within 2) and can attack it)`,
    );
    expect(view).toContain(
      "Cult summoned: Im imp Ho horror Gm gibbering mass He herald",
    );
    expect(view).not.toContain("[KNIGHT]");
    const summon = `u${at(5, 2)}.summon.u${at(6, 2)}.5,3`;
    const channel = `u${at(2, 4)}.channel.u${horror}`;
    const boo = `u${horror}.boo`;
    expect(offeredIds(session)).toEqual(
      expect.arrayContaining([summon, channel, boo]),
    );
    // Behold! is the warden's lasting aura since the Cult redesign
    // (`pulp_wars-mch9.33`): no command, the idol stands.
    expect(offeredIds(session)).not.toContain(`u${at(2, 5)}.behold`);
    // Every offered channel command has an id of its own.
    const ids = queryPlayerCommandsV7(viewForV7(state, state.humanPlayerId))
      .filter((command) =>
        ["SUMMON", "CHANNEL", "BEHOLD", "ANCHOR", "BOO"].includes(command.kind),
      )
      .map(textPlayCommandIdV7);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids)
      expect(id).toMatch(/^u\d+\.[a-z]+(\.u\d+)?(\.\d+,\d+)?$/);
    const options = ok("options", "--session", session, "--all");
    expect(options).toContain("SUMMON a Horror at 5,3 with");
    expect(options).toContain(
      "-4 Favour (favour 6->2) | both channel it: strands 2/1",
    );
    expect(options).toContain("strands 0/1 -> 1/1");
    expect(options).toContain(
      "BOO: every living unit beside it jumps one tile away",
    );
    // Channel, then the Thing grips the channeller: its strand counts three.
    const channelled = ok("do", "--session", session, channel);
    expect(channelled).toMatch(/STRAND .* channels /);
    const anchor = `u${at(1, 4)}.anchor.u${at(2, 4)}`;
    expect(offeredIds(session)).toContain(anchor);
    expect(ok("options", "--session", session, "--all")).toContain(
      "strands 1/1 -> 3/1",
    );
    const gripped = ok("do", "--session", session, anchor);
    expect(gripped).toMatch(/ANCHOR .* grips .* \(its strand counts three\)/);
    const after = ok("view", "--session", session, "--full");
    expect(after).toContain("daemon: strands 3/1");
    expect(after).toContain(`channels u${horror}`);
    expect(after).toContain(`gripped by u${at(1, 4)} (strand counts three)`);
    // Summon and Boo!.
    const summoned = ok("do", "--session", session, summon);
    expect(summoned).toContain("-4 for summoning a Horror (now 2/30)");
    expect(summoned).toMatch(/SUMMONED a Horror .* @5,3 hp 18/);
    const booed = ok("do", "--session", session, boo);
    expect(booed).toMatch(/BOO by .* @2,2: .* 3,2->4,2/);
    expect(ok("view", "--session", session, "--full")).toContain("IDOL STANDS");
  });

  // Unbound (`pulp_wars-mch9.6`): the harness names an Unbound daemon, says
  // whom it goes for, and offers the Channel on it as "bind again". A
  // constructed position on the seat's own turn; no turn is ended.
  it("prints an Unbound daemon and binds it again", () => {
    // An Unbound Horror of the Cult's own making, an Initiate three tiles
    // from it, and a Human Fighter beside it.
    const field = withUnboundV7(
      withHorrorV7(
        cultFieldV7([
          { seat: 0, role: "FIGHTER", at: { x: 2, y: 5 } },
          { seat: 1, role: "FIGHTER", at: { x: 3, y: 2 } },
        ]),
        0,
        { x: 2, y: 2 },
      ),
      { x: 2, y: 2 },
      0,
    );
    const session = path.join(root, "cult-unbound.json");
    writeFileSync(
      session,
      JSON.stringify({
        format: "pulp-wars-text-play-session",
        version: 1,
        rulesetId: RULESET_7_ID,
        seat: 0,
        playerId: field.humanPlayerId,
        setup: field.setup,
        commands: [],
        state: field,
        stateHash: canonicalHash(field),
        journal: { rounds: [], notes: [], observed: [] },
      }),
    );
    const state = sessionState(session);
    const at = (x: number, y: number) => {
      const found = state.units.find(
        (candidate) => candidate.at.x === x && candidate.at.y === y,
      );
      if (found === undefined) throw new Error(`no unit at ${x},${y}`);
      return found.id;
    };
    const horror = at(2, 2);
    const view = ok("view", "--session", session, "--full");
    expect(view).toMatch(
      new RegExp(`u${horror} (N )?Unbound Horror \\[HORROR\\] @2,2 hp 18/18`),
    );
    expect(view).toContain(
      `UNBOUND daemon of S0: goes for u${at(3, 2)} (the nearest unit in its reach) and can attack it after this round | bind again with 1 strand in one turn (yours now: 0)`,
    );
    const bind = `u${at(2, 5)}.channel.u${horror}`;
    expect(offeredIds(session)).toContain(bind);
    expect(ok("options", "--session", session, "--all")).toContain(
      "your strands this turn 0/1 -> 1/1: it is YOURS at once",
    );
    const bound = ok("do", "--session", session, bind);
    expect(bound).toMatch(/BOUND AGAIN .* by S0: strands 1\/1/);
    const after = ok("view", "--session", session, "--full");
    expect(after).toContain("daemon: strands 1/1");
    expect(after).not.toContain("UNBOUND daemon");
  });

  // Rituals and the Herald (`pulp_wars-mch9.7`): the harness offers a
  // Star-fall, the Great Summoning, and a Proclaim with what each does, and
  // prints a circle under way, a Cowed city, and a Herald's attacks. A
  // constructed position on the seat's own turn; no turn is ended.
  it("prints rituals and the Herald, and offers Star-fall, the Great Summoning, and Proclaim", () => {
    // A Summoner with three Initiates and 20 Favour; a Stargazer with two;
    // a bound Herald two tiles from the Human capital, a Fighter beside it.
    const field = withHorrorV7(
      withFavourV7(
        cultFieldV7([
          { seat: 0, role: "CAPTAIN", at: { x: 5, y: 2 } },
          { seat: 0, role: "FIGHTER", at: { x: 4, y: 1 } },
          { seat: 0, role: "FIGHTER", at: { x: 5, y: 1 } },
          { seat: 0, role: "FIGHTER", at: { x: 6, y: 1 } },
          { seat: 0, role: "CATAPULT", at: { x: 8, y: 2 } },
          { seat: 0, role: "FIGHTER", at: { x: 9, y: 2 } },
          { seat: 0, role: "FIGHTER", at: { x: 9, y: 3 } },
          { seat: 1, role: "FIGHTER", at: { x: 4, y: 7 } },
        ]),
        0,
        20,
      ),
      0,
      { x: 4, y: 6 },
      { role: "HERALD" },
    );
    const session = path.join(root, "cult-rituals.json");
    writeFileSync(
      session,
      JSON.stringify({
        format: "pulp-wars-text-play-session",
        version: 1,
        rulesetId: RULESET_7_ID,
        seat: 0,
        playerId: field.humanPlayerId,
        setup: field.setup,
        commands: [],
        state: field,
        stateHash: canonicalHash(field),
        journal: { rounds: [], notes: [], observed: [] },
      }),
    );
    const state = sessionState(session);
    const at = (x: number, y: number) => {
      const found = state.units.find(
        (candidate) => candidate.at.x === x && candidate.at.y === y,
      );
      if (found === undefined) throw new Error(`no unit at ${x},${y}`);
      return found.id;
    };
    const herald = at(4, 6);
    const capital = state.cities.find(
      (city) => city.at.x === 2 && city.at.y === 8,
    );
    if (capital === undefined) throw new Error("no Human capital");
    const view = ok("view", "--session", session, "--full");
    // The Herald is named for what it is, with its code and its attacks.
    expect(view).toContain(`u${herald} Herald [HERALD] @4,6 hp 60/60`);
    expect(view).toContain("daemon: strands 0/3");
    expect(view).toContain("attacks left 2");
    expect(view).not.toContain("[JUGGERNAUT]");
    const star = `u${at(8, 2)}.starfall.8,6`;
    const summoning = `u${at(5, 2)}.summoning.5,3`;
    const proclaim = `u${herald}.proclaim.c${capital.id}`;
    expect(offeredIds(session)).toEqual(
      expect.arrayContaining([star, summoning, proclaim]),
    );
    // Every offered ritual and Proclaim has an id of its own.
    const ids = queryPlayerCommandsV7(viewForV7(state, state.humanPlayerId))
      .filter((command) => ["BEGIN_RITUAL", "PROCLAIM"].includes(command.kind))
      .map(textPlayCommandIdV7);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids)
      expect(id).toMatch(
        /^u\d+\.(starfall\.\d+,\d+|summoning\.\d+,\d+|proclaim\.c\d+)$/,
      );
    const options = ok("options", "--session", session, "--all");
    // The Cult redesign (`pulp_wars-mch9.34`): the Stargazer begins alone.
    expect(options).toContain("STAR-FALL on 8,6, the Stargazer alone:");
    expect(options).toContain(
      "6 fixed damage (6 +3 for each cultist who joins the chant this turn and is still chanting) to EVERY unit on that tile and the eight around it, friend and foe",
    );
    expect(options).toContain("THE GREAT SUMMONING, the Herald on 5,3 with");
    expect(options).toContain(
      "-18 Favour now (favour 20->2), never refunded | the mark is free",
    );
    expect(options).toContain("(strands 4/3)");
    expect(options).toContain(
      "the city is COWED until its owner's next turn ends (no income at that turn start, no city action)",
    );
    expect(options).toContain(
      "takes the place of one of its two attacks (1 left after it)",
    );
    // Begin both rituals.
    const starred = ok("do", "--session", session, star);
    expect(starred).toMatch(
      /RITUAL BEGUN Star-fall by .* of S0, mark @8,6, the Stargazer alone \(cultists beside it may join this turn\); it completes at that seat's next turn start/,
    );
    // Its two Initiates join one by one (`.join`), each +3.
    const joins = [at(9, 2), at(9, 3)].map(
      (unitId) => `u${unitId}.join.u${at(8, 2)}`,
    );
    expect(offeredIds(session)).toEqual(expect.arrayContaining(joins));
    const joinOptions = ok("options", "--session", session, "--all");
    expect(joinOptions).toMatch(
      /JOIN THE CHANT of .*'s Star-fall: the star 6->9 \(0->1 chanting\) on 8,6 and around it/,
    );
    expect(ok("do", "--session", session, joins[0] ?? "")).toMatch(
      /CHANT JOINED by .* of S0: .*'s star now deals 9/,
    );
    expect(ok("do", "--session", session, joins[1] ?? "")).toMatch(
      /star now deals 12/,
    );
    const summoned = ok("do", "--session", session, summoning);
    expect(summoned).toContain("-18 for the Great Summoning (now 2/30)");
    expect(summoned).toMatch(/RITUAL BEGUN the Great Summoning by /);
    const circles = ok("view", "--session", session, "--full");
    expect(circles).toContain(
      "leads Star-fall: 12 on 8,6 and around it, due at S0's next turn start (2 chanting)",
    );
    expect(circles).toContain(
      "chants in the Great Summoning: the Herald on 5,3, due at S0's next turn start (3 chanting)",
    );
    // Proclaim: the city is Cowed, and the Herald has one attack left.
    const cowed = ok("do", "--session", session, proclaim);
    expect(cowed).toMatch(/COWED .* @2,8 of S1 by the Herald /);
    const after = ok("view", "--session", session, "--full");
    expect(after).toContain("attacks left 1");
    expect(offeredIds(session)).not.toContain(proclaim);
    expect(offeredIds(session)).toContain(`u${herald}.a.u${at(4, 7)}`);
  });

  // The Cult's tricks (`pulp_wars-mch9.8`): the harness offers the Hexer's
  // frogging shot (Ribbit is its attack since `pulp_wars-n5fa`, 7r130),
  // Switcheroo, and the Tentacle with what each does, and prints a frog, a
  // spent trick, a Tentacle, and its Grab. A constructed position on the
  // seat's own turn; no turn is ended. (Pick Me! retired with the Chosen,
  // and the Tentacle is the Summoner's: the Cult redesign,
  // `pulp_wars-mch9.31`.)
  it("prints the tricks, and offers the frogging shot, Switcheroo, and the Tentacle", () => {
    // A Hexer two tiles from a Knight; a Familiar two tiles from a
    // Catapult; a Summoner with a Fighter in reach of a Tentacle; an Idol
    // Bearer beside another Fighter.
    const field = cultFieldV7([
      { seat: 0, role: "MARKSMAN", at: { x: 2, y: 2 } },
      { seat: 1, role: "KNIGHT", at: { x: 2, y: 4 } },
      { seat: 0, role: "RAIDER", at: { x: 5, y: 2 } },
      { seat: 1, role: "CATAPULT", at: { x: 5, y: 4 } },
      { seat: 0, role: "CAPTAIN", at: { x: 8, y: 2 } },
      { seat: 1, role: "FIGHTER", at: { x: 9, y: 4 } },
      { seat: 0, role: "GUARD", at: { x: 7, y: 6 } },
      { seat: 1, role: "FIGHTER", at: { x: 6, y: 6 } },
    ]);
    const session = path.join(root, "cult-tricks.json");
    writeFileSync(
      session,
      JSON.stringify({
        format: "pulp-wars-text-play-session",
        version: 1,
        rulesetId: RULESET_7_ID,
        seat: 0,
        playerId: field.humanPlayerId,
        setup: field.setup,
        commands: [],
        state: field,
        stateHash: canonicalHash(field),
        journal: { rounds: [], notes: [], observed: [] },
      }),
    );
    const state = sessionState(session);
    const at = (x: number, y: number) => {
      const found = state.units.find(
        (candidate) => candidate.at.x === x && candidate.at.y === y,
      );
      if (found === undefined) throw new Error(`no unit at ${x},${y}`);
      return found.id;
    };
    // `pulp_wars-n5fa` (7r130): the Hexer's shot frogs (no Ribbit id).
    const shot = `u${at(2, 2)}.a.u${at(2, 4)}`;
    const swap = `u${at(5, 2)}.switch.u${at(5, 4)}`;
    const tentacle = `u${at(8, 2)}.tentacle.8,4`;
    expect(offeredIds(session)).toEqual(
      expect.arrayContaining([shot, swap, tentacle]),
    );
    expect(offeredIds(session).some((id) => id.includes(".ribbit."))).toBe(
      false,
    );
    expect(offeredIds(session).some((id) => id.endsWith(".pickme"))).toBe(
      false,
    );
    // Every offered trick has an id of its own.
    const ids = queryPlayerCommandsV7(viewForV7(state, state.humanPlayerId))
      .filter((command) => ["SWITCHEROO", "TENTACLE"].includes(command.kind))
      .map(textPlayCommandIdV7);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids)
      expect(id).toMatch(/^u\d+\.(switch\.u\d+|tentacle\.\d+,\d+)$/);
    const options = ok("options", "--session", session, "--all");
    // `pulp_wars-n5fa` (7r130): the Hexer's shot says it frogs.
    expect(options).toContain(
      "RIBBIT: the target becomes a FROG until the end of its owner's next turn (Defense 0.5 flat, Move 1, no attack, no strike back, no capture",
    );
    expect(options).not.toContain("cannot Ribbit");
    expect(options).toContain("this unit 5,2->5,4, it 5,4->5,2");
    expect(options).toContain("TENTACLE on 8,4");
    expect(options).toContain(
      "(the weakest unit beside it, FRIEND OR FOE; an ordinary attack, it may be hit back)",
    );
    // Ribbit: the Hexer's shot frogs the Knight.
    const frogged = ok("do", "--session", session, shot);
    expect(frogged).toMatch(/RIBBIT by .* of S0: .* @2,4 is a FROG/);
    // The Tentacle: it rises, slaps the Fighter, and holds it.
    const risen = ok("do", "--session", session, tentacle);
    expect(risen).toMatch(/TENTACLE .* rose @8,4 hp 8/);
    expect(risen).toMatch(/GRABBED .* by the Tentacle .* @8,4/);
    // The swap.
    expect(ok("do", "--session", session, swap)).toMatch(
      /SWITCHEROO by .* of S0: it 5,2->5,4, .* 5,4->5,2/,
    );
    const view = ok("view", "--session", session, "--full");
    expect(view).toContain(
      "FROG until its owner's next turn ends (Defense 0.5, Move 1, no attack)",
    );
    expect(view).toContain("trick spent (back on the turn after its next)");
    expect(view).toMatch(/Tentacle \[TENTACLE\] @8,4/);
    expect(view).toContain(
      "WILD tentacle: slaps the weakest unit beside it after every round | sinks after 3 more rounds | holds u",
    );
    expect(view).toMatch(/GRABBED by u\d+: moves only to tiles next to it/);
    expect(view).not.toContain("[JUGGERNAUT]");
    for (const id of [shot, swap, tentacle])
      expect(offeredIds(session)).not.toContain(id);
  });

  it("rejects illegal and stale ids cleanly", () => {
    const session = newSession("reject");
    const before = JSON.parse(readFileSync(session, "utf8")) as Record<
      string,
      unknown
    >;
    const bogus = run("do", "--session", session, "u999.m.0,0");
    expect(bogus.exitCode).toBe(1);
    expect(bogus.output).toContain("REJECTED u999.m.0,0");
    // Tuning 6: a move id gets its reason.
    expect(bogus.output).toContain(
      "is not an offered move at state #0: no visible unit u999",
    );
    // Nothing of the match changed; the session only notes the rejection
    // (the guard of `end`, below).
    expect(JSON.parse(readFileSync(session, "utf8"))).toEqual({
      ...before,
      rejectedDo: { id: "u999.m.0,0", notExecuted: [] },
    });

    const move = offeredIds(session).find((id) => /^u\d+\.m\./.test(id));
    const research = offeredIds(session).find((id) => id.startsWith("r."));
    if (move === undefined || research === undefined)
      throw new Error("the opening offers a move and a research");
    // The first id is applied, the stale repeat stops the list.
    const partial = run("do", "--session", session, move, move, research);
    expect(partial.exitCode).toBe(1);
    expect(partial.output).toContain(`OK ${move} -> state #1`);
    expect(partial.output).toContain(`REJECTED ${move}`);
    expect(partial.output).toContain(`NOT EXECUTED: ${research}`);
    expect(sessionState(session).commandIndex).toBe(1);

    const stale = run("do", "--session", session, research, "--at", "0");
    expect(stale.exitCode).toBe(1);
    expect(stale.output).toContain("stale: --at 0");
    expect(run("do", "--session", session, "end").output).toContain(
      "end the turn with the end command",
    );
    expect(sessionState(session).commandIndex).toBe(1);

    // A session of another ruleset identity is refused, not misread.
    const other = path.join(root, "other-ruleset.json");
    const record = JSON.parse(readFileSync(session, "utf8")) as Record<
      string,
      unknown
    >;
    expect(record.rulesetId).toBe(RULESET_7_ID);
    writeFileSync(other, JSON.stringify({ ...record, rulesetId: "older" }));
    const old = run("view", "--session", other);
    expect(old.exitCode).toBe(1);
    expect(old.output).toContain("stale session");

    const missing = run("view", "--session", path.join(root, "none.json"));
    expect(missing.exitCode).toBe(1);
    expect(missing.output).toContain("no session file");
    expect(run("new", "--session", session).output).toContain("already exists");
    expect(
      run("new", "--session", path.join(root, "seat.json"), "--seat", "1")
        .output,
    ).toContain("--seat must be 0");
  });
});

describe("text play: the AI head start (pulp_wars-w49.39)", () => {
  it("starts a match with --ai-head-start and refuses any other amount", () => {
    const session = path.join(root, "head-start.json");
    const output = ok(
      "new",
      "--session",
      session,
      "--seed",
      SEED,
      "--ai-head-start",
      "20",
    );
    expect(output).toContain("ai-head-start +20 Coins");
    expect(sessionState(session).setup.aiHeadStart).toEqual({ coins: 20 });
    const none = path.join(root, "head-start-none.json");
    expect(
      ok("new", "--session", none, "--seed", SEED, "--ai-head-start", "0"),
    ).not.toContain("ai-head-start");
    expect("aiHeadStart" in sessionState(none).setup).toBe(false);
    const refused = run(
      "new",
      "--session",
      path.join(root, "head-start-bad.json"),
      "--ai-head-start",
      "7",
    );
    expect(refused.exitCode).toBe(1);
    expect(refused.output).toContain("--ai-head-start must be 0, 5, 10, or 20");
  });
});

describe("text play: the AI alliance mode (pulp_wars-g01v)", () => {
  it("starts a match with --ai-mode cooperative and refuses any other mode", () => {
    const session = path.join(root, "ai-mode.json");
    const output = ok(
      "new",
      "--session",
      session,
      "--seed",
      SEED,
      "--factions",
      "original,goblin,undead",
      "--ai-mode",
      "cooperative",
    );
    expect(output).toContain("ai-mode cooperative (AIs allied)");
    expect(sessionState(session).setup.aiMode).toBe("COOPERATIVE");
    const rival = path.join(root, "rival.json");
    expect(ok("new", "--session", rival, "--seed", SEED)).not.toContain(
      "AIs allied",
    );
    expect(sessionState(rival).setup.aiMode).toBe("RIVAL");
    const refused = run(
      "new",
      "--session",
      path.join(root, "ai-mode-bad.json"),
      "--ai-mode",
      "allied",
    );
    expect(refused.exitCode).toBe(1);
    expect(refused.output).toContain("--ai-mode must be rival or cooperative");
  });
});

describe("text play: missions and their objectives (pulp_wars-v642.1)", () => {
  it("lists the missions, starts one, and prints its objective, clock, and stars", () => {
    const session = path.join(root, "mission.json");
    const list = ok("mission", "--session", session);
    expect(list).toContain('HUMAN_2  mission 2, "The Lord Protector\'s Writ"');
    // The retired prologue's missions are gone (pulp_wars-hmyk.22).
    expect(list).not.toContain("FRONTIER_");
    expect(list).toContain("TEST_ESCORT  (fixture)");
    const started = ok("mission", "--session", session, "TEST_CAPTURE");
    expect(started).toContain("MISSION TEST_CAPTURE");
    expect(started).toContain(
      "OBJECTIVE: own OUTPOST @5,3 (eliminating every enemy also wins) | LOSE if you are eliminated, or ALLY_HOME @8,8 falls, or round 4 ends without the win",
    );
    expect(started).toContain(
      "CLOCK: you lose when round 4 ends | rounds left 4 (this one counts)",
    );
    expect(started).toContain(
      "STARS: 1 for the win, +1 hold ALLY_HOME @8,8 (so far yes)",
    );
    const state = sessionState(session);
    expect(state.setup.mission).toEqual({ id: "TEST_CAPTURE", revision: 1 });
    expect(state.round).toBe(1);
    // A second start needs --overwrite; an unknown mission is refused.
    expect(run("mission", "--session", session, "TEST_KILL").exitCode).toBe(1);
    expect(
      run("mission", "--session", path.join(root, "none.json"), "NO_SUCH")
        .exitCode,
    ).toBe(1);
  });

  it("starts a chapter mission with its briefing, a mission as the chosen faction, and names the cause of the end", () => {
    const session = path.join(root, "mission-chapter.json");
    const started = ok("mission", "--session", session, "HUMAN_2");
    expect(started).toContain(
      'MISSION HUMAN_2 | mission 2, "The Lord Protector\'s Writ"',
    );
    expect(started).toContain("BRIEFING: Baron Kessler is back from Kingsport");
    expect(started).toContain(
      "OBJECTIVE (as the game words it): Take the three toll forts by turn 30.",
    );
    expect(started).toContain(
      "STARS: 1 for the win, +1 win by round 22 (so far yes), +1 own every city you started with (so far yes)",
    );
    expect(sessionState(session).setup.factions).toEqual([
      "ORIGINAL",
      "GOBLIN",
    ]);
    // A seat with a choice: TEST_GROUNDS offers Human or Goblin.
    const chosen = ok(
      "mission",
      "--session",
      path.join(root, "mission-choice.json"),
      "TEST_GROUNDS",
      "--faction",
      "goblin",
    );
    expect(chosen).toContain("you are S0 Goblin");
    expect(
      sessionState(path.join(root, "mission-choice.json")).setup.factions[0],
    ).toBe("GOBLIN");
    patchState(session, (state) => ({
      ...state,
      outcome: {
        kind: "VICTORY",
        winnerId: state.humanPlayerId,
        cause: "PLACES_CAPTURED",
      },
    }));
    expect(ok("view", "--session", session)).toContain(
      "OUTCOME: VICTORY in round 1: the objective is captured",
    );
    // Human is the other choice; Undead is not offered.
    expect(
      run(
        "mission",
        "--session",
        path.join(root, "mission-undead.json"),
        "TEST_GROUNDS",
        "--faction",
        "undead",
      ).exitCode,
    ).toBe(1);
  });
});
