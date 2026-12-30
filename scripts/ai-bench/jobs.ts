import { difficultyHeadStartCoinsV7 } from "../../src/engine/v7/difficulty.ts";
import type {
  FactionIdV7,
  MapTypeV7,
  MatchSetupV7,
} from "../../src/engine/v7/types.ts";

/**
 * The AI bench (`npm run ai:bench`, docs/architecture/AI_PLAYBOOK.md): the
 * matches of each scenario. A job is one match on one seed; every job is
 * played twice, once with the frozen baseline and once with the candidate
 * policy on the tested seats, so the results pair seed by seed.
 */
export type ScenarioV7 = "ffa" | "rich" | "coop" | "saved" | "h2h" | "think";

export interface HeadStartV7 {
  /** The first round the Coins come. */
  readonly from: number;
  /** Coins once, in that round. */
  readonly once: number;
  /** Coins every turn from that round. */
  readonly perTurn: number;
}

export interface BenchJobV7 {
  readonly id: string;
  readonly scenario: ScenarioV7;
  readonly group: string;
  readonly seed: number;
  readonly rounds: number;
  /** Absent for `saved`, whose setup comes from the saved game. */
  readonly setup?: MatchSetupV7;
  /** `saved`: the exported game and the round it is taken up from. */
  readonly save?: { readonly file: string; readonly round: number };
  /** The seats the arm's policy plays; every other seat plays the baseline. */
  readonly tested: readonly number[];
  /** `h2h --tested`: the seats of the same faction on the baseline. */
  readonly against?: readonly number[];
  /** The strong seat: the head-start seat, or the player against the allies. */
  readonly strongSeat: number | null;
  readonly headStart: HeadStartV7 | null;
  /**
   * The share of the strong seat's decisions replaced by a near-equal one
   * (`proxyVariedDecisionV7`), so that one saved position gives many games.
   */
  readonly variation: number;
}

const HEAD_START_FACTIONS: readonly FactionIdV7[] = [
  "ORIGINAL",
  "UNDEAD",
  "GOBLIN",
  "MARTIAN",
  "DINOSAUR",
];
const ALL_FACTIONS: readonly FactionIdV7[] = [
  "ORIGINAL",
  "UNDEAD",
  "GOBLIN",
  "MARTIAN",
  "DINOSAUR",
  "ICE_FOLK",
  "DWARF",
  "CANDY",
  "CULT",
];
export const isFactionV7 = (name: string): name is FactionIdV7 =>
  (ALL_FACTIONS as readonly string[]).includes(name);

function setupOf(
  seed: number,
  mapType: MapTypeV7,
  size: number,
  factions: readonly FactionIdV7[],
  aiMode: MatchSetupV7["aiMode"],
): MatchSetupV7 {
  return {
    rulesetId: "pulp-wars-poc-7r158",
    mapGenerationRevision: "REGIONAL_BIOMES_NAVAL_V4",
    seed,
    width: size as MatchSetupV7["width"],
    height: size as MatchSetupV7["height"],
    aiCount: (factions.length - 1) as MatchSetupV7["aiCount"],
    aiDifficulty: "NORMAL",
    aiMode,
    humanColor: "CORAL",
    factions,
    mapType,
    curiosities: true,
    gameMode: "DOMINATION",
    ...(new Set(factions).size < factions.length
      ? { allowDuplicateFactions: true as const }
      : {}),
  };
}

const rotate = <T>(items: readonly T[], from: number, count: number): T[] =>
  Array.from(
    { length: count },
    (_, index) => items[(from + index) % items.length] as T,
  );

const at = <T>(items: readonly T[], index: number): T =>
  items[index % items.length] as T;

export interface JobOptionsV7 {
  readonly matches: number;
  readonly seed: number;
  readonly rounds: number;
  readonly maps: readonly MapTypeV7[];
  /** `coop`: the allied seats against the player. */
  readonly allies: number;
  /**
   * `ffa`: all nine factions in turn, not the five of the older runs (`rich`
   * always plays all nine).
   */
  readonly allFactions: boolean;
  /** `ffa`, `h2h`: one seat of this faction is tested, the others are not. */
  readonly testedFaction: FactionIdV7 | null;
  /** `ffa`: the strong seat's faction in every match, not all in turn. */
  readonly strongFaction?: FactionIdV7 | null;
  readonly headStart: HeadStartV7;
  readonly saveFile: string | null;
  readonly fromRounds: readonly number[];
  readonly variation: number;
}

export function jobsForV7(
  scenario: ScenarioV7,
  options: JobOptionsV7,
): BenchJobV7[] {
  const jobs: BenchJobV7[] = [];
  for (let index = 0; index < options.matches; index += 1) {
    const seed = options.seed + index;
    const map = at(options.maps, index);
    const base = {
      scenario,
      seed,
      rounds: options.rounds,
      variation: 0,
    };
    if (options.testedFaction !== null) {
      // One tested seat of the faction, in every seat but the strong one's
      // in turn; the other eight factions rotate through the rest. `h2h`: two
      // seats of it, one on each policy, and every seed with them swapped.
      const faction = options.testedFaction;
      const others = ALL_FACTIONS.filter((other) => other !== faction);
      if (scenario === "ffa") {
        const seat = 1 + (index % 3);
        const factions = rotate(others, index * 3 + Math.floor(index / 8), 3);
        factions.splice(seat, 0, faction);
        jobs.push({
          ...base,
          id: `ffa-${faction}-${seed}`,
          group: map,
          setup: setupOf(seed, map, 16, factions, "RIVAL"),
          tested: [seat],
          strongSeat: 0,
          headStart: options.headStart,
        });
      } else if (scenario === "h2h") {
        const pair = Math.floor(index / 2);
        const [left, right] = rotate(others, pair * 2, 2) as [
          FactionIdV7,
          FactionIdV7,
        ];
        const pairMap = at(options.maps, pair);
        jobs.push({
          ...base,
          seed: options.seed + pair,
          id: `h2h-${faction}-${options.seed + pair}-${index % 2}`,
          group: pairMap,
          setup: setupOf(
            options.seed + pair,
            pairMap,
            16,
            [faction, left, faction, right],
            "RIVAL",
          ),
          tested: index % 2 === 0 ? [0] : [2],
          against: index % 2 === 0 ? [2] : [0],
          strongSeat: null,
          headStart: null,
        });
      } else throw new Error("--tested needs --scenario ffa or h2h");
    } else if (scenario === "ffa") {
      // Iterations 2 to 5 (`foot` jobs): seat 0 has the player's foothold.
      const strong = options.strongFaction ?? null;
      const factions =
        strong !== null
          ? [
              strong,
              ...rotate(
                ALL_FACTIONS.filter((other) => other !== strong),
                index * 3 + Math.floor(index / 8),
                3,
              ),
            ]
          : options.allFactions
            ? rotate(ALL_FACTIONS, index * 2 + Math.floor(index / 9), 4)
            : rotate(HEAD_START_FACTIONS, index, 4);
      jobs.push({
        ...base,
        id: `ffa-${seed}`,
        group: map,
        setup: setupOf(seed, map, 16, factions, "RIVAL"),
        tested: [1, 2, 3],
        strongSeat: 0,
        headStart: options.headStart,
      });
    } else if (scenario === "rich") {
      // The jobs of `ffa` with all nine factions, as a Brutal match with the
      // head start of that difficulty on this board (`pulp_wars-kali.26`):
      // the late game of rich seats.
      const setup = setupOf(
        seed,
        map,
        16,
        rotate(ALL_FACTIONS, index * 2 + Math.floor(index / 9), 4),
        "RIVAL",
      );
      const coins = difficultyHeadStartCoinsV7("BRUTAL", map, 16, 3);
      jobs.push({
        ...base,
        id: `rich-${seed}`,
        group: map,
        setup: {
          ...setup,
          aiDifficulty: "BRUTAL",
          ...(coins === 0 ? {} : { aiHeadStart: { coins } }),
        },
        tested: [1, 2, 3],
        strongSeat: 0,
        headStart: options.headStart,
      });
    } else if (scenario === "coop") {
      // Every faction plays the player and the allies in turn.
      const factions = rotate(
        ALL_FACTIONS,
        index * 2 + Math.floor(index / 9),
        options.allies + 1,
      );
      jobs.push({
        ...base,
        id: `coop${options.allies}-${seed}`,
        group: map,
        setup: setupOf(seed, map, 16, factions, "COOPERATIVE"),
        tested: factions.map((_, seat) => seat).slice(1),
        strongSeat: 0,
        headStart: options.headStart,
      });
    } else if (scenario === "saved") {
      const file = options.saveFile;
      if (file === null) throw new Error("--scenario saved needs --save FILE");
      const round = at(options.fromRounds, index);
      jobs.push({
        ...base,
        id: `saved-r${round}-${seed}`,
        group: `from round ${round}`,
        save: { file, round },
        tested: [],
        strongSeat: 0,
        headStart: options.headStart,
        variation: options.variation,
      });
    } else if (scenario === "h2h") {
      // Seat for seat in one match: the arms swap the seats.
      const factions = rotate(ALL_FACTIONS, index, 4);
      jobs.push({
        ...base,
        id: `h2h-${seed}`,
        group: map,
        setup: setupOf(seed, map, 16, factions, "RIVAL"),
        tested: index % 2 === 0 ? [0, 2] : [1, 3],
        strongSeat: null,
        headStart: null,
      });
    } else {
      // Think time (iteration 1's six matches): one policy on every seat.
      const six = index % 6 >= 4;
      const thinkMaps: readonly MapTypeV7[] = [
        "DRY_LAND",
        "PANGEA",
        "CONTINENTS",
        "LAKES",
        "DRY_LAND",
        "PANGEA",
      ];
      const thinkMap = at(thinkMaps, index);
      const thinkSeed = six ? 907 + (index % 6) : 901 + (index % 6);
      const factions = six
        ? [
            ...rotate(HEAD_START_FACTIONS, (index % 6) - 4, 5),
            "ORIGINAL" as const,
          ]
        : rotate(HEAD_START_FACTIONS, index % 6, 4);
      jobs.push({
        ...base,
        id: `think-${thinkSeed}-${Math.floor(index / 6)}`,
        seed: thinkSeed,
        group: six ? "6 seats, 20 x 20" : "4 seats, 16 x 16",
        setup: setupOf(thinkSeed, thinkMap, six ? 20 : 16, factions, "RIVAL"),
        tested: factions.map((_, seat) => seat),
        strongSeat: null,
        headStart: null,
      });
    }
  }
  return jobs;
}
