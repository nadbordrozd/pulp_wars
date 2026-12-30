import type { ScenarioV7 } from "./jobs.ts";
import type { CoinsRowV7, MatchRowV7, SeatRowV7 } from "./worker.ts";

const mean = (values: readonly number[]): number =>
  values.length === 0
    ? Number.NaN
    : values.reduce((sum, value) => sum + value, 0) / values.length;

export interface PairedV7 {
  readonly count: number;
  readonly baseline: number;
  readonly candidate: number;
  /** The mean of the differences, match by match, and its standard error. */
  readonly difference: number;
  readonly error: number;
}

/** Paired statistics: `pairs` holds [baseline, candidate] of each match. */
export function pairedV7(
  pairs: readonly (readonly [number, number])[],
): PairedV7 {
  const differences = pairs.map(([before, after]) => after - before);
  const difference = mean(differences);
  const variance =
    differences.reduce((sum, value) => sum + (value - difference) ** 2, 0) /
    Math.max(1, differences.length - 1);
  return {
    count: pairs.length,
    baseline: mean(pairs.map(([before]) => before)),
    candidate: mean(pairs.map(([, after]) => after)),
    difference,
    error: Math.sqrt(variance / Math.max(1, differences.length)),
  };
}

const share = (rows: readonly SeatRowV7[], seats: readonly number[]): number =>
  (100 *
    rows
      .filter((row) => seats.includes(row.seat))
      .reduce((sum, row) => sum + row.score, 0)) /
  Math.max(
    1,
    rows.reduce((sum, row) => sum + row.score, 0),
  );
const meanCities = (
  rows: readonly SeatRowV7[],
  seats: readonly number[],
): number =>
  mean(rows.filter((row) => seats.includes(row.seat)).map((row) => row.cities));
const strongCities = (row: MatchRowV7, rows: readonly SeatRowV7[]): number =>
  rows.find((seat) => seat.seat === row.strongSeat)?.cities ?? 0;

/** The mean over the tested seats in a snapshot; a dead seat counts as 0. */
const atRound =
  (round: number, of: (seat: SeatRowV7) => number) =>
  (row: MatchRowV7): number | null => {
    const rows = row.snaps[String(round)];
    return rows === undefined
      ? null
      : mean(rows.filter((seat) => row.tested.includes(seat.seat)).map(of));
  };

/** The measures of a match, and which way is better for the tested seats. */
const MEASURES: readonly {
  readonly name: string;
  readonly better: "up" | "down";
  readonly scenarios: readonly ScenarioV7[];
  readonly of: (row: MatchRowV7) => number | null;
}[] = [
  {
    name: "player eliminated %",
    better: "up",
    scenarios: ["coop", "saved"],
    of: (row) => (row.strongOut === null ? 0 : 100),
  },
  {
    // A round never reached counts as the one after the last.
    name: "round of elimination",
    better: "down",
    scenarios: ["coop", "saved"],
    of: (row) => row.strongOut ?? row.cap + 1,
  },
  {
    name: "round of first lost city",
    better: "down",
    scenarios: ["coop", "saved"],
    of: (row) => row.firstCity ?? row.cap + 1,
  },
  {
    name: "cities taken from them",
    better: "up",
    scenarios: ["coop", "saved", "ffa", "rich"],
    of: (row) => row.citiesTaken,
  },
  {
    name: "tested seats' score share %",
    better: "up",
    scenarios: ["coop", "saved", "ffa", "rich", "h2h"],
    // Against the seats of its own faction only, where the job names them.
    of: (row) =>
      row.against === undefined
        ? share(row.final, row.tested)
        : share(
            row.final.filter((seat) =>
              [...row.tested, ...(row.against ?? [])].includes(seat.seat),
            ),
            row.tested,
          ),
  },
  {
    name: "tested seats alive %",
    better: "up",
    scenarios: ["coop", "saved", "ffa", "rich"],
    of: (row) =>
      100 *
      mean(
        row.final
          .filter((seat) => row.tested.includes(seat.seat))
          .map((seat) => Number(seat.alive)),
      ),
  },
  {
    name: "cities a tested seat, end",
    better: "up",
    scenarios: ["coop", "saved", "ffa", "rich"],
    of: (row) => meanCities(row.final, row.tested),
  },
  {
    name: "strong seat's cities, end",
    better: "down",
    scenarios: ["coop", "saved", "ffa", "rich"],
    of: (row) => strongCities(row, row.final),
  },
  {
    name: "strong seat's cities, round 20",
    better: "down",
    scenarios: ["coop", "saved", "ffa", "rich"],
    of: (row) =>
      row.snaps["20"] === undefined ? null : strongCities(row, row.snaps["20"]),
  },
  ...[12, 16, 20].flatMap((round) => [
    {
      name: `income a tested seat, round ${round}`,
      better: "up" as const,
      scenarios: ["coop", "ffa", "rich"] as const,
      of: atRound(round, (seat) => seat.income),
    },
    {
      name: `city levels a tested seat, round ${round}`,
      better: "up" as const,
      scenarios: ["coop", "ffa", "rich"] as const,
      of: atRound(round, (seat) => seat.levels),
    },
  ]),
  {
    name: "units a tested seat, round 16",
    better: "up",
    scenarios: ["coop", "ffa", "rich"],
    of: atRound(16, (seat) => seat.units),
  },
  {
    name: "idle turns %",
    better: "down",
    scenarios: ["coop", "saved", "ffa", "rich"],
    of: (row) => (row.turns === 0 ? null : (100 * row.idle) / row.turns),
  },
  {
    name: "units in contact %",
    better: "up",
    scenarios: ["coop", "saved", "ffa", "rich"],
    of: (row) => (row.turns === 0 ? null : (100 * row.contact) / row.turns),
  },
];

const number = (value: number): string =>
  Number.isNaN(value) ? "-" : value.toFixed(2);
const signed = (value: number): string =>
  Number.isNaN(value) ? "-" : `${value >= 0 ? "+" : ""}${value.toFixed(2)}`;

function table(rows: readonly (readonly string[])[]): string {
  const widths = (rows[0] ?? []).map((_, column) =>
    Math.max(...rows.map((row) => (row[column] ?? "").length)),
  );
  return rows
    .map((row) =>
      row
        .map((cell, column) =>
          column === 0
            ? cell.padEnd(widths[column] ?? 0)
            : cell.padStart(widths[column] ?? 0),
        )
        .join("  "),
    )
    .join("\n");
}

function thinkRow(
  name: string,
  rows: readonly MatchRowV7[],
  inPhase: (round: number) => boolean,
): string[] {
  const values = rows
    .flatMap((row) => row.think)
    .filter(([round]) => inPhase(round))
    .map(([, milliseconds]) => milliseconds)
    .sort((left, right) => left - right);
  return [
    name,
    String(values.length),
    number(mean(values)),
    number(
      values[Math.min(values.length - 1, Math.floor(0.95 * values.length))] ??
        Number.NaN,
    ),
  ];
}

/** The tested seats' Coins a turn, by band of rounds. */
function coinsTable(
  arms: readonly (readonly [string, readonly MatchRowV7[]])[],
): string {
  const rows = [
    ["Coins a turn, rounds", "units", "growth", "research", "unspent"],
  ];
  const bands = new Set(
    arms.flatMap(([, matches]) =>
      matches.flatMap((row) => Object.keys(row.coins)),
    ),
  );
  for (const band of bands)
    for (const [arm, matches] of arms) {
      const cells = matches.flatMap((row) => row.coins[band] ?? []);
      const sum = (key: keyof CoinsRowV7): number =>
        cells.reduce((total, cell) => total + cell[key], 0);
      const a = (key: keyof CoinsRowV7): string =>
        number(sum(key) / Math.max(1, sum("turns")));
      rows.push([
        `${band}, ${arm}`,
        a("units"),
        a("growth"),
        a("research"),
        a("unspent"),
      ]);
    }
  return table(rows);
}

export function reportV7(input: {
  readonly scenario: ScenarioV7;
  readonly baselineName: string;
  readonly reused: number;
  readonly baseline: readonly MatchRowV7[];
  readonly candidate: readonly MatchRowV7[];
}): string {
  const { scenario, baseline, candidate } = input;
  const lines: string[] = [];
  for (const [arm, rows] of [
    ["baseline", baseline],
    ["candidate", candidate],
  ] as const) {
    for (const row of rows) {
      if (row.error !== null)
        lines.push(`ERROR (${arm}) ${row.id}: ${row.error}`);
      for (const refusal of row.refused ?? [])
        lines.push(`REFUSED (${arm}) ${row.id}: ${refusal}`);
    }
    // Offered means accepted: anything but 0 is a bug of the engine.
    lines.push(
      `commands refused (${arm}): ${rows.reduce((sum, row) => sum + (row.refused?.length ?? 0), 0)} in ${rows.length} matches`,
    );
  }
  const measures = MEASURES.filter((measure) =>
    measure.scenarios.includes(scenario),
  );
  if (scenario === "h2h") {
    // Half the seats play each policy, so 50% is even. With `--tested` a seed
    // is played twice with the two seats swapped: the seed is the unit, its
    // two matches are not independent.
    for (const measure of measures) {
      const bySeed = new Map<string, number[]>();
      for (const row of candidate) {
        const value = measure.of(row);
        if (value === null || row.error !== null) continue;
        const unit =
          row.against === undefined ? row.id : row.id.replace(/-[01]$/, "");
        bySeed.set(unit, [...(bySeed.get(unit) ?? []), value]);
      }
      const even = pairedV7(
        [...bySeed.values()].map((values) => [50, mean(values)]),
      );
      lines.push(
        `${measure.name}: ${number(even.candidate)} (50 is even; ${signed(even.difference)} ± ${number(even.error)}, ${even.count} seeds, ${candidate.length} matches)`,
      );
    }
  } else if (scenario !== "think") {
    const after = new Map(candidate.map((row) => [row.id, row]));
    const paired = baseline.flatMap((row) => {
      const other = after.get(row.id);
      return other === undefined || other.error !== null || row.error !== null
        ? []
        : [[row, other] as const];
    });
    const section = (
      name: string,
      pairs: readonly (readonly [MatchRowV7, MatchRowV7])[],
    ): void => {
      const rows = [
        [name, "baseline", "candidate", "difference", "± s.e.", "matches", ""],
      ];
      for (const measure of measures) {
        const result = pairedV7(
          pairs.flatMap(([left, right]) => {
            const before = measure.of(left);
            const now = measure.of(right);
            return before === null || now === null
              ? []
              : [[before, now] as const];
          }),
        );
        const good =
          measure.better === "up" ? result.difference : -result.difference;
        rows.push([
          measure.name,
          number(result.baseline),
          number(result.candidate),
          signed(result.difference),
          number(result.error),
          String(result.count),
          good >= 2 * result.error && good > 0
            ? "better"
            : good <= -2 * result.error && good < 0
              ? "WORSE"
              : "",
        ]);
      }
      lines.push(table(rows), "");
    };
    section(`${scenario}, all`, paired);
    const groups = [...new Set(paired.map(([row]) => row.group))];
    if (groups.length > 1)
      for (const group of groups)
        section(
          group,
          paired.filter(([row]) => row.group === group),
        );
  }
  if (["ffa", "rich", "coop"].includes(scenario))
    lines.push(
      coinsTable([
        ["baseline", baseline],
        ["candidate", candidate],
      ]),
      "",
    );
  const think: string[][] = [["think time, ms a turn", "turns", "mean", "p95"]];
  const phases: readonly (readonly [string, (round: number) => boolean])[] = [
    ["rounds 1-14", (round) => round < 15],
    ["rounds 15+", (round) => round >= 15],
    ["all", () => true],
  ];
  const groups =
    scenario === "think"
      ? [...new Set(candidate.map((row) => row.group))]
      : [null];
  for (const group of groups)
    for (const [phase, inPhase] of phases)
      for (const [arm, rows] of [
        ["baseline", baseline],
        ["candidate", candidate],
      ] as const)
        if (rows.length > 0)
          think.push(
            thinkRow(
              `${group === null ? "" : `${group}, `}${phase}, ${arm}`,
              rows.filter((row) => group === null || row.group === group),
              inPhase,
            ),
          );
  lines.push(table(think));
  if (input.reused > 0)
    lines.push(
      `(${input.reused} of the baseline's matches were kept from an earlier run: compare think time with --fresh or --scenario think.)`,
    );
  return lines.join("\n");
}
