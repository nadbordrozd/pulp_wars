import { appendFileSync, openSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import type { PlayerId } from "../../src/engine/model/ids.ts";
import type { GameStateV7, MatchSetupV7 } from "../../src/engine/v7/types.ts";
import type * as PolicyModule from "../../src/ai/v7.ts";
import type * as EngineModule from "../../src/engine/index.ts";
import type * as RandomModule from "../../src/engine/random/random.ts";
import type * as ViewModule from "../../src/engine/v7/view.ts";
import type * as EconomyModule from "../../src/engine/v7/economy.ts";
import type * as HeadlessModule from "../../src/headless/v7.ts";
import type { CommandV7 } from "../../src/engine/v7/commands.ts";
import type { BenchJobV7 } from "./jobs.ts";

/**
 * One worker of the AI bench: plays its share of the matches of one arm and
 * appends one JSON line a match. The engine is the arm's candidate's for
 * every seat; the policies are the arm's on the tested seats, `strongRoot`'s
 * on the strong seat, and the frozen baseline's on the others.
 */
export interface SeatRowV7 {
  readonly seat: number;
  readonly alive: boolean;
  readonly score: number;
  readonly cities: number;
  readonly units: number;
  /** Coins a turn, and the levels of its cities added up. */
  readonly income: number;
  readonly levels: number;
}

/** Where the tested seats' Coins went, summed over their turns. */
export interface CoinsRowV7 {
  readonly turns: number;
  readonly units: number;
  readonly research: number;
  readonly growth: number;
  /** Coins left at the end of the turn. */
  readonly unspent: number;
}

export interface MatchRowV7 {
  readonly id: string;
  readonly scenario: string;
  readonly group: string;
  readonly rounds: number;
  /** The last round the match could play. */
  readonly cap: number;
  /** Why the match stopped: its outcome, a decided position, or the cap. */
  readonly ended: "OUTCOME" | "DECIDED" | "CAP" | "ERROR";
  readonly error: string | null;
  /**
   * Commands that were on offer, chosen, and refused by the engine. The seat
   * took its next choice, as in the game; each is a bug of the engine.
   */
  readonly refused?: readonly string[];
  readonly strongSeat: number | null;
  readonly tested: readonly number[];
  /** `h2h --tested`: the seats its score is compared with. */
  readonly against?: readonly number[] | undefined;
  readonly final: readonly SeatRowV7[];
  /** The seats at the end of `SNAP_ROUNDS`. */
  readonly snaps: Readonly<Record<string, readonly SeatRowV7[]>>;
  /** The tested seats' Coins in each band of `COIN_BANDS`, by its name. */
  readonly coins: Readonly<Record<string, CoinsRowV7>>;
  /** The round the strong seat was eliminated, or null. */
  readonly strongOut: number | null;
  /** The round the strong seat first lost a city, or null. */
  readonly firstCity: number | null;
  readonly citiesTaken: number;
  /**
   * Tested seat-turns from the sixth to the twentieth round played with
   * three land units or more (later rounds would make a side that wins
   * sooner look idler: its busy last rounds are not played): how many there were, how many were idle (no attack and no
   * unit within 3 tiles of a hostile unit or city center), and the shares of
   * those units within 3 tiles, summed.
   */
  readonly turns: number;
  readonly idle: number;
  readonly contact: number;
  /** Milliseconds of thought a tested seat's turn, with its round. */
  readonly think: readonly (readonly [round: number, ms: number])[];
}

const chebyshev = (
  left: { readonly x: number; readonly y: number },
  right: { readonly x: number; readonly y: number },
): number => Math.max(Math.abs(left.x - right.x), Math.abs(left.y - right.y));

const SNAP_ROUNDS: readonly number[] = [10, 12, 16, 20, 30];
export const COIN_BANDS: readonly (readonly [
  name: string,
  from: number,
  to: number,
])[] = [
  ["6-10", 6, 10],
  ["11-15", 11, 15],
  ["16-20", 16, 20],
  ["21-30", 21, 30],
  ["31-45", 31, 45],
];

const FIRST_COUNTED_ROUND = 6;
const COUNTED_ROUNDS = 15;
const CONTACT_RADIUS = 3;

async function main(): Promise<void> {
  const [jobsFile, outFile, engineRoot, testedRoot, baseRoot, strongRoot] =
    process.argv.slice(2) as [string, string, string, string, string, string];
  const load = <T>(root: string, path: string): Promise<T> =>
    import(pathToFileURL(`${root}/${path}`).href) as Promise<T>;
  const engine = await load<typeof EngineModule>(
    engineRoot,
    "src/engine/index.ts",
  );
  const { viewForV7 } = await load<typeof ViewModule>(
    engineRoot,
    "src/engine/v7/view.ts",
  );
  const { playerIncomeV7 } = await load<typeof EconomyModule>(
    engineRoot,
    "src/engine/v7/economy.ts",
  );
  const headless = await load<typeof HeadlessModule>(
    engineRoot,
    "src/headless/v7.ts",
  );
  const random = await load<typeof RandomModule>(
    engineRoot,
    "src/engine/random/random.ts",
  );
  type Policy = typeof PolicyModule;
  const tested = await load<Policy>(testedRoot, "src/ai/v7.ts");
  const base = await load<Policy>(baseRoot, "src/ai/v7.ts");
  const strong = await load<Policy>(strongRoot, "src/ai/v7.ts");

  const savedPositions = new Map<string, GameStateV7>();
  const savedPosition = (file: string, round: number): GameStateV7 => {
    const key = `${file}@${round}`;
    const cached = savedPositions.get(key);
    if (cached !== undefined) return cached;
    const parsed = JSON.parse(readFileSync(file, "utf8")) as {
      readonly payload?: {
        readonly reproduction?: { readonly save?: unknown };
      };
    };
    // A debug bundle of the game's Settings, or the bare save inside it.
    const save = (parsed.payload?.reproduction?.save ?? parsed) as {
      readonly setup: MatchSetupV7;
      readonly acceptedCommands: readonly (
        CommandV7 | { readonly command: CommandV7 }
      )[];
    };
    const created = engine.createPlayableGameV7(save.setup);
    if (!created.ok) throw new Error(`cannot create the saved game of ${file}`);
    let state = created.state;
    for (const entry of save.acceptedCommands) {
      if (state.round >= round) break;
      const command = "command" in entry ? entry.command : entry;
      const actor = state.turnOrder[state.activeSeatIndex] as PlayerId;
      const applied = engine.applyCommandV7(state, actor, command);
      if (!applied.accepted)
        throw new Error(
          `${file}: command ${state.commandIndex} no longer replays (${applied.error.code})`,
        );
      state = applied.state;
    }
    savedPositions.set(key, state);
    return state;
  };

  function play(job: BenchJobV7): MatchRowV7 {
    let state: GameStateV7;
    if (job.save !== undefined)
      state = savedPosition(job.save.file, job.save.round);
    else {
      if (job.setup === undefined) throw new Error(`${job.id}: no setup`);
      const created = engine.createPlayableGameV7(job.setup);
      if (!created.ok) throw new Error(JSON.stringify(created.error));
      state = created.state;
    }
    const seatOf = new Map(state.players.map((p) => [p.id, p.seat]));
    const testedSeats = new Set(
      job.save === undefined
        ? job.tested
        : state.players.map((p) => p.seat).filter((s) => s !== job.strongSeat),
    );
    const strongId =
      state.players.find((p) => p.seat === job.strongSeat)?.id ?? null;
    const cooperative = state.setup.aiMode === "COOPERATIVE";
    const hostile = (a: PlayerId, b: PlayerId): boolean =>
      a !== b && (!cooperative || a === strongId || b === strongId);
    const snapshot = (): SeatRowV7[] => {
      const scores = new Map(
        engine.scoresV7(state).map((s) => [s.playerId, s.total]),
      );
      return state.players.map((p) => ({
        seat: p.seat,
        alive: p.status === "ACTIVE",
        score: scores.get(p.id) ?? 0,
        cities: state.cities.filter((c) => c.ownerId === p.id).length,
        units: state.units.filter((u) => u.ownerId === p.id).length,
        income:
          p.status === "ACTIVE" ? playerIncomeV7(state, p.id).totalCoins : 0,
        levels: state.cities
          .filter((c) => c.ownerId === p.id)
          .reduce((total, c) => total + c.level, 0),
      }));
    };
    const lastRound = Math.max(job.rounds, state.round);
    const countedFrom = Math.max(FIRST_COUNTED_ROUND, state.round);
    const snaps: Record<string, SeatRowV7[]> = {};
    const coins: Record<
      string,
      { -readonly [Key in keyof CoinsRowV7]: CoinsRowV7[Key] }
    > = {};
    const think: (readonly [number, number])[] = [];
    let variation = random.randomState(job.seed);
    let ended: MatchRowV7["ended"] | null = null;
    let error: string | null = null;
    const refused: string[] = [];
    let refusedThisTurn: string[] = [];
    let strongOut: number | null = null;
    let firstCity: number | null = null;
    let citiesTaken = 0;
    let turns = 0;
    let idle = 0;
    let contact = 0;
    let turnOf: PlayerId | null = null;
    let turnMs = 0;
    let commands = 0;
    let attacked = false;
    while (ended === null) {
      if (state.outcome !== null) {
        ended = "OUTCOME";
        break;
      }
      if (state.round > lastRound) {
        ended = "CAP";
        break;
      }
      const actor = state.turnOrder[state.activeSeatIndex] as PlayerId;
      const seat = seatOf.get(actor) as number;
      if (actor !== turnOf) {
        turnOf = actor;
        turnMs = 0;
        commands = 0;
        refusedThisTurn = [];
        attacked = false;
        const start = job.headStart;
        if (start !== null && actor === strongId && state.round >= start.from) {
          const coins =
            start.perTurn + (state.round === start.from ? start.once : 0);
          state = {
            ...state,
            players: state.players.map((p) =>
              p.id === actor ? { ...p, coins: p.coins + coins } : p,
            ),
          };
        }
      }
      const policy = testedSeats.has(seat)
        ? tested
        : actor === strongId
          ? strong
          : base;
      let command: CommandV7 | null;
      try {
        const view = viewForV7(state, actor);
        const before = performance.now();
        let decision = policy.chooseNormalCommandV7(view);
        turnMs += performance.now() - before;
        if (job.variation > 0 && actor === strongId) {
          const varied = headless.proxyVariedDecisionV7(
            decision,
            variation,
            job.variation,
          );
          variation = varied.random;
          decision = varied.decision;
        }
        const dropped = (candidate: CommandV7 | null): boolean =>
          refusedThisTurn.length > 0 &&
          refusedThisTurn.includes(JSON.stringify(candidate));
        // The baseline's policy may be older than the reducer's safety net.
        if (refusedThisTurn.length > 0)
          decision = {
            ...decision,
            candidates: decision.candidates.filter(
              (candidate) => !dropped(candidate.command),
            ),
          };
        command = policy.chooseNormalTurnCommandV7(
          view,
          commands,
          undefined,
          decision,
        );
        if (dropped(command)) command = { kind: "END_TURN" };
      } catch (reason) {
        ended = "ERROR";
        error = `seat ${seat} round ${state.round}: ${String(reason)}`;
        break;
      }
      const applied =
        command === null ? null : engine.applyCommandV7(state, actor, command);
      if (command === null || applied === null || !applied.accepted) {
        // The position of a refused command, to look into it.
        if (process.env.AI_BENCH_DUMP !== undefined)
          writeFileSync(
            `${process.env.AI_BENCH_DUMP}/${job.id}-${refused.length}.json`,
            JSON.stringify({ state, actor, command }),
          );
        const what = `seat ${seat} round ${state.round}: ${JSON.stringify(command)} refused: ${applied === null || applied.accepted ? "" : applied.error.code}`;
        if (command !== null) refused.push(what);
        if (command !== null && command.kind !== "END_TURN") {
          refusedThisTurn.push(JSON.stringify(command));
          continue;
        }
        ended = "ERROR";
        error = what;
        break;
      }
      const round = state.round;
      if (strongId !== null)
        for (const city of applied.state.cities) {
          const was = state.cities.find((c) => c.id === city.id)?.ownerId;
          if (was === strongId && city.ownerId !== strongId) {
            citiesTaken += 1;
            firstCity ??= round;
          }
        }
      const band = testedSeats.has(seat)
        ? COIN_BANDS.find(([, from, to]) => round >= from && round <= to)
        : undefined;
      if (band !== undefined) {
        const purse = (at: GameStateV7): number =>
          at.players.find((p) => p.id === actor)?.coins ?? 0;
        const row = (coins[band[0]] ??= {
          turns: 0,
          units: 0,
          research: 0,
          growth: 0,
          unspent: 0,
        });
        if (command.kind === "END_TURN") {
          row.turns += 1;
          row.unspent += purse(state);
        } else {
          const spent = purse(state) - purse(applied.state);
          const kind = command.kind;
          if (["TRAIN", "TRAIN_NAVAL", "LAY_EGG", "HIRE"].includes(kind))
            row.units += spent;
          else if (kind === "RESEARCH") row.research += spent;
          else if (spent > 0 && /^(BUILD|HARVEST|HUNT|GROW)/.test(kind))
            row.growth += spent;
        }
      }
      state = applied.state;
      commands += 1;
      if (command.kind === "ATTACK") attacked = true;
      if (
        strongOut === null &&
        state.players.some((p) => p.id === strongId && p.status !== "ACTIVE")
      )
        strongOut = round;
      if (command.kind === "END_TURN") {
        turnOf = null;
        if (testedSeats.has(seat)) {
          think.push([round, Math.round(turnMs * 10) / 10]);
          const own = state.units.filter(
            (u) => u.ownerId === actor && u.form === "LAND",
          );
          if (
            round >= countedFrom &&
            round < countedFrom + COUNTED_ROUNDS &&
            own.length >= 3
          ) {
            const targets = [
              ...state.units.filter(
                (u) => seatOf.has(u.ownerId) && hostile(actor, u.ownerId),
              ),
              ...state.cities.filter(
                (c) => seatOf.has(c.ownerId) && hostile(actor, c.ownerId),
              ),
            ];
            const near = own.filter((u) =>
              targets.some((t) => chebyshev(t.at, u.at) <= CONTACT_RADIUS),
            ).length;
            turns += 1;
            contact += near / own.length;
            if (near === 0 && !attacked) idle += 1;
          }
        }
      }
      if (state.round !== round) {
        const rows = snapshot();
        if (SNAP_ROUNDS.includes(round)) snaps[String(round)] = rows;
        // Decided for the strong seat: at least eight cities and twice as
        // many as all the others together.
        if (strongId !== null && cooperative) {
          const strong = rows.find((r) => r.seat === job.strongSeat);
          const others = rows.filter((r) => r.seat !== job.strongSeat);
          const sum = (key: "cities" | "score"): number =>
            others.reduce((total, r) => total + r[key], 0);
          if (
            strong !== undefined &&
            strong.cities >= 8 &&
            strong.cities >= 2 * sum("cities")
          )
            ended = "DECIDED";
        }
      }
    }
    return {
      id: job.id,
      scenario: job.scenario,
      group: job.group,
      rounds: Math.min(state.round, lastRound),
      cap: lastRound,
      ended,
      error,
      refused,
      strongSeat: job.strongSeat,
      tested: [...testedSeats],
      against: job.against,
      final: snapshot(),
      snaps,
      coins,
      strongOut,
      firstCity,
      citiesTaken,
      turns,
      idle,
      contact,
      think,
    };
  }

  const jobs = JSON.parse(readFileSync(jobsFile, "utf8")) as BenchJobV7[];
  for (const [index, job] of jobs.entries()) {
    // Each match goes to the first free worker: the one that makes its file.
    try {
      openSync(`${outFile}.${index}.claim`, "wx");
    } catch {
      continue;
    }
    const row = play(job);
    appendFileSync(outFile, `${JSON.stringify(row)}\n`);
  }
}

await main();
