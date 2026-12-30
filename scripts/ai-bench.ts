import { execFileSync, spawn } from "node:child_process";
import { createHash } from "node:crypto";
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import {
  jobsForV7,
  isFactionV7,
  type BenchJobV7,
  type HeadStartV7,
  type ScenarioV7,
} from "./ai-bench/jobs.ts";
import { reportV7 } from "./ai-bench/report.ts";
import type { MatchRowV7 } from "./ai-bench/worker.ts";
import type { MapTypeV7 } from "../src/engine/v7/types.ts";

/**
 * The AI bench (`pulp_wars-3s1c`): `npm run ai:bench -- --scenario coop`.
 *
 * Plays the same matches twice, with the tested seats on the policy of the
 * working tree (`--candidate`) and on a frozen one from a git revision
 * (`--baseline`), and prints what changed, paired match by match, with
 * standard errors, and the think time of both. It plays whole matches: run
 * it only when simulations are authorised. How to read and use it:
 * docs/architecture/AI_PLAYBOOK.md.
 */
const HELP = `npm run ai:bench -- [options]
  --scenario ffa|rich|coop|saved|h2h|think   (coop)
      ffa    four rivals, seat 0 on the baseline with a head start
      rich   ffa with all nine factions as a Brutal match with its head start
      coop   allied seats against one player on the baseline with a head start
      saved  a saved game (--save) taken up from --from-rounds, allies tested
      h2h    candidate and baseline seats in the same match, no head start
      think  think time only, no head start (six matches a set)
  --baseline REV       the frozen policy (origin/main)
  --candidate PATH|REV the tested policy (the working tree)
  --matches N          (48; think 6)     --seed N    first seed (7000)
  --rounds N           last round (40; rich 45)   --jobs N    parallel matches (8)
  --maps A,B           (DRY_LAND,PANGEA,CONTINENTS,LAKES)
  --allies N           coop: allied seats (3)
  --all-factions       ffa: all nine factions in turn, not the first five
  --tested FACTION     ffa, h2h: one tested seat, of this faction (ORIGINAL is
                       Humans); in h2h against a seat of it on the baseline
  --strong candidate   ffa, coop: the strong seat plays the tested policy too,
                       in both arms, not the baseline's (baseline)
  --strong-faction F   ffa: the strong seat is always of this faction, against
                       the other eight in turn
  --head-start R:C:T   C Coins in round R, then T a turn (ffa, rich 10:25:5, coop 3:10:6, saved 1:10:12)
  --save FILE          saved: a debug bundle or a save exported from the game
  --from-rounds A,B    saved: the rounds to start from (6,9,12)
  --variation P        saved: share of the player's decisions varied (0.1)
  --fresh              play the baseline's matches again instead of reusing them
  --rows FILE          write the candidate's matches, one JSON line each`;

const ROOT = resolve(import.meta.dirname, "..");
const CACHE = join(ROOT, "node_modules", ".cache", "ai-bench");
const KEPT = ["src", "package.json", "tsconfig.json"] as const;

function filesOf(path: string): string[] {
  return statSync(path).isDirectory()
    ? readdirSync(path)
        .sort()
        .flatMap((name) => filesOf(join(path, name)))
    : [path];
}

function hashOf(root: string, parts: readonly string[]): string {
  const hash = createHash("sha256");
  for (const part of parts)
    for (const file of filesOf(join(root, part))) {
      hash.update(file.slice(root.length));
      hash.update(readFileSync(file));
    }
  return hash.digest("hex").slice(0, 16);
}

/** Puts a finished snapshot in its place, named by its contents. */
function keepSnapshot(temporary: string): string {
  const target = join(CACHE, "src", hashOf(temporary, ["src"]));
  if (existsSync(target)) rmSync(temporary, { recursive: true });
  else {
    mkdirSync(join(CACHE, "src"), { recursive: true });
    renameSync(temporary, target);
  }
  return target;
}

/** A copy of a checkout's source, so that editing on does not disturb it. */
function snapshotOf(source: string): string {
  mkdirSync(CACHE, { recursive: true });
  const temporary = mkdtempSync(join(CACHE, "tmp-"));
  if (existsSync(join(source, "src")))
    for (const part of KEPT)
      cpSync(join(source, part), join(temporary, part), { recursive: true });
  else {
    const archive = execFileSync("git", ["archive", source, ...KEPT], {
      cwd: ROOT,
      maxBuffer: 1 << 30,
    });
    execFileSync("tar", ["-x", "-C", temporary], { input: archive });
  }
  return keepSnapshot(temporary);
}

function readRows(file: string): MatchRowV7[] {
  return existsSync(file)
    ? readFileSync(file, "utf8")
        .split("\n")
        .filter((line) => line !== "")
        .map((line) => JSON.parse(line) as MatchRowV7)
    : [];
}

async function playArm(
  name: string,
  jobs: readonly BenchJobV7[],
  roots: {
    readonly engine: string;
    readonly tested: string;
    readonly base: string;
    readonly strong: string;
  },
  parallel: number,
): Promise<MatchRowV7[]> {
  if (jobs.length === 0) return [];
  const directory = mkdtempSync(join(CACHE, "run-"));
  const jobsFile = join(directory, "jobs.json");
  const out = join(directory, "rows.jsonl");
  writeFileSync(jobsFile, JSON.stringify(jobs));
  const started = Date.now();
  await Promise.all(
    Array.from(
      { length: Math.min(parallel, jobs.length) },
      () =>
        new Promise<void>((done, fail) => {
          const child = spawn(
            process.execPath,
            [
              "--import",
              "tsx",
              join(ROOT, "scripts", "ai-bench", "worker.ts"),
              jobsFile,
              out,
              roots.engine,
              roots.tested,
              roots.base,
              roots.strong,
            ],
            { cwd: ROOT, stdio: ["ignore", "inherit", "inherit"] },
          );
          child.on("error", fail);
          child.on("exit", (code) => {
            if (code === 0) done();
            else fail(new Error(`${name}: a worker ended with ${code}`));
          });
        }),
    ),
  );
  const rows = readRows(out);
  rmSync(directory, { recursive: true });
  process.stderr.write(
    `${name}: ${rows.length} matches in ${Math.round((Date.now() - started) / 1000)} s\n`,
  );
  return rows;
}

function headStartOf(text: string): HeadStartV7 {
  const [from, once, perTurn] = text.split(":").map(Number);
  if (
    from === undefined ||
    once === undefined ||
    perTurn === undefined ||
    ![from, once, perTurn].every(Number.isInteger)
  )
    throw new Error("--head-start is ROUND:COINS:COINS_A_TURN");
  return { from, once, perTurn };
}

async function main(): Promise<void> {
  const { values } = parseArgs({
    options: {
      scenario: { type: "string", default: "coop" },
      baseline: { type: "string", default: "origin/main" },
      candidate: { type: "string", default: ROOT },
      matches: { type: "string" },
      seed: { type: "string", default: "7000" },
      rounds: { type: "string" },
      jobs: { type: "string", default: "8" },
      maps: { type: "string", default: "DRY_LAND,PANGEA,CONTINENTS,LAKES" },
      allies: { type: "string", default: "3" },
      "all-factions": { type: "boolean", default: false },
      tested: { type: "string" },
      strong: { type: "string", default: "baseline" },
      "strong-faction": { type: "string" },
      "head-start": { type: "string" },
      save: { type: "string" },
      "from-rounds": { type: "string", default: "6,9,12" },
      variation: { type: "string", default: "0.1" },
      fresh: { type: "boolean", default: false },
      rows: { type: "string" },
      help: { type: "boolean", default: false },
    },
  });
  if (values.help) {
    process.stdout.write(`${HELP}\n`);
    return;
  }
  if (
    !["ffa", "rich", "coop", "saved", "h2h", "think"].includes(values.scenario)
  )
    throw new Error(`unknown scenario ${values.scenario}\n${HELP}`);
  const strongFaction = values["strong-faction"];
  if (values.tested !== undefined && !isFactionV7(values.tested))
    throw new Error(`unknown faction ${values.tested}`);
  if (strongFaction !== undefined && !isFactionV7(strongFaction))
    throw new Error(`unknown faction ${strongFaction}`);
  if (
    strongFaction !== undefined &&
    (values.scenario !== "ffa" || values.tested !== undefined)
  )
    throw new Error("--strong-faction needs --scenario ffa without --tested");
  if (!["baseline", "candidate"].includes(values.strong))
    throw new Error("--strong is baseline or candidate");
  const scenario = values.scenario as ScenarioV7;
  const jobs = jobsForV7(scenario, {
    matches: Number(values.matches ?? (scenario === "think" ? 6 : 48)),
    seed: Number(values.seed),
    rounds: Number(values.rounds ?? (scenario === "rich" ? 45 : 40)),
    maps: values.maps.split(",") as MapTypeV7[],
    allies: Number(values.allies),
    allFactions: values["all-factions"],
    testedFaction: values.tested ?? null,
    strongFaction: strongFaction ?? null,
    headStart: headStartOf(
      values["head-start"] ??
        {
          ffa: "10:25:5",
          rich: "10:25:5",
          coop: "3:10:6",
          saved: "1:10:12",
        }[scenario as "ffa" | "rich" | "coop" | "saved"] ??
        "1:0:0",
    ),
    saveFile: values.save === undefined ? null : resolve(values.save),
    fromRounds: values["from-rounds"].split(",").map(Number),
    variation: Number(values.variation),
  });
  const candidate = snapshotOf(values.candidate);
  const baseline = snapshotOf(values.baseline);
  const strong = values.strong === "candidate" ? candidate : baseline;
  const parallel = Number(values.jobs);
  // The engine is the candidate's in both arms, so a rules change does not
  // pass for a stronger policy.
  const engine = candidate;
  const arm = (tested: string): Parameters<typeof playArm>[2] => ({
    engine,
    tested,
    base: baseline,
    strong,
  });

  // The baseline's matches are the same in every run against one revision:
  // they are kept, by the match, the engine, the policy, and the worker.
  // Never for think time, which only compares within a session.
  const reuse = !values.fresh && scenario !== "think" && scenario !== "h2h";
  const key = createHash("sha256")
    .update(hashOf(engine, ["src/engine"]))
    .update(baseline)
    .update(strong)
    .update(readFileSync(join(ROOT, "scripts", "ai-bench", "worker.ts")))
    .digest("hex")
    .slice(0, 16);
  const store = join(CACHE, "baseline", `${key}.json`);
  const kept: Record<string, MatchRowV7> =
    reuse && existsSync(store)
      ? (JSON.parse(readFileSync(store, "utf8")) as Record<string, MatchRowV7>)
      : {};
  const before =
    scenario === "h2h"
      ? []
      : jobs.filter((job) => !(JSON.stringify(job) in kept));
  const played = await playArm("baseline", before, arm(baseline), parallel);
  const byId = new Map(played.map((row) => [row.id, row]));
  for (const job of before) {
    const row = byId.get(job.id);
    if (row !== undefined) kept[JSON.stringify(job)] = row;
  }
  if (reuse && played.length > 0) {
    mkdirSync(join(CACHE, "baseline"), { recursive: true });
    writeFileSync(store, JSON.stringify(kept));
  }
  const after = await playArm("candidate", jobs, arm(candidate), parallel);
  if (values.rows !== undefined)
    writeFileSync(
      values.rows,
      after.map((row) => `${JSON.stringify(row)}\n`).join(""),
    );
  process.stdout.write(
    `${reportV7({
      scenario,
      baselineName: values.baseline,
      reused: jobs.length - before.length,
      baseline: jobs.flatMap((job) => {
        const row = kept[JSON.stringify(job)];
        return row === undefined ? [] : [row];
      }),
      candidate: after,
    })}\n`,
  );
}

await main();
