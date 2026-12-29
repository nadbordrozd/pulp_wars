import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { unitsWithTendedFlagV7 } from "../fixtures/v7-tended-flag";
import { upgradeRetainedPublicViewV7 } from "../../scripts/ruleset-v7-late-public-view-contract";
import {
  canonicalHash,
  cityId,
  createPlayableGameV7,
  createPublicPlanningWorkV7,
  parseGameStateV7,
  queryPlayerCommandsV7,
  RULESET_7_ID,
  TECHNOLOGY_IDS_V7,
  viewForV7,
  type CommandV7,
  type PlayerViewV7,
  type PublicPlanningWorkResultV7,
} from "../../src/engine/index";

const retained = upgradeRetainedPublicViewV7(
  JSON.parse(
    readFileSync("tests/fixtures/ruleset-v7-late-public-view.json", "utf8"),
  ) as PlayerViewV7,
);
// The captured revision-11 view predates the revision-13/14 neutral fields.
const captured300: PlayerViewV7 = {
  ...(
    JSON.parse(
      readFileSync(
        "tests/fixtures/ruleset-v7-public-planning-command-300.json",
        "utf8",
      ),
    ) as {
      readonly view: Omit<
        PlayerViewV7,
        "graves" | "plagued" | "bitten" | "shields" | "mindControlled"
      >;
    }
  ).view,
  graves: [],
  plagued: [],
  bitten: [],
  // The Martian revision's neutral side lists.
  // (`cooling` and `mindControlCooldowns` retired in 7r145.)
  shields: [],
  mindControlled: [],
  // The frozen sea: no ice.
  ice: [],
  // The giants' signatures (`pulp_wars-w49.30`): no held victim.
  giants: { swallowed: [] },
  // Ice Folk Freeze (`pulp_wars-w49.37`): no Frozen unit.
  frozen: [],
  // Map curiosities round 2 (`pulp_wars-737.14`) read the view's
  // curiosities for a gate on a Move's path: none here.
  curiosities: [],
};

describe("ruleset-7 exact public query indexing", () => {
  it("bounds repeated public-fact reads on the captured late view", () => {
    const measured = measuredView(captured300);
    const commands = queryPlayerCommandsV7(measured.view);

    expect(canonicalHash(commands)).toBe(
      // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): recomputed (was
      // 550239…aa61).
      // Siege rules (`pulp_wars-0pgd`, 7r80): recomputed; the neutral
      // Roads under visible enemy units are no longer offered (was
      // 2aa894…9307).
      // Building placement (`pulp_wars-h0xx`, 7r106): Fertile Ground, Fruit, and
      // Game no longer block a building, a Forest needs Forestry and a Mountain
      // takes only the Mine, so the building offers moved (was d2cb99…564a).
      // One tile, one meaning (`pulp_wars-3u8d`, 7r131): the three RECOVER
      // commands are no longer offered; the rest is unchanged (was
      // 1e5e41…0fff).
      // The Heal button (`pulp_wars-6y2r`, 7r143): the HEAL offers
      // of the wounded idle units (was 5d1d07…03e0).
      "8ac7246f1b0dd8e9c4819ad5052d861a46754425ec688e50df276c39b3d47ac3",
    );
    const reads = measured.reads();
    expect(reads.tileReads).toBeLessThan(6_000);
    expect(reads.unitReads).toBeLessThan(500);
    // The view hash includes the neutral `graves`, `plagued`, and `bitten`
    // fields added to the captured revision-11 view above, and since the
    // Martian revision (`pulp_wars-t6s.2`) the four empty lists `shields`,
    // `cooling`, `thralls`, and `mindControlCooldowns` (was 219eb2…5d03),
    // with `thralls` renamed `mindControlled` by the Mind Control revision
    // (`pulp_wars-b5f.3`; was d8f602…f19a), and the setup's map revision
    // `REGIONAL_BIOMES_NAVAL_V4` since many seats (`pulp_wars-ykw.3`; was
    // 36d712…00db with `V3` since the village density, `pulp_wars-ykw.2`,
    // and 2fe0de…7670 with `V2`, the same view otherwise).
    // One healing (`pulp_wars-moh3`, 7r158): hashed with the retired
    // `tendedThisTurn` flag put back, the same view otherwise.
    expect(
      canonicalHash({
        ...measured.view,
        units: unitsWithTendedFlagV7(measured.view.units as never),
      }),
    ).toBe(
      // The frozen sea (`pulp_wars-5ti.3`) adds the empty `ice` list (was
      // c84363…6692, the same view otherwise).
      // Tuning 1 (`pulp_wars-w49.3`, 7r46): the captured view's level-4 Treasury
      // records carry the reward ID `TREASURY_6` (was 70a55b…16d4 with
      // `TREASURY_8`, the same view otherwise).
      // The giants' signatures (`pulp_wars-w49.30`) add the empty `giants`
      // block (was 5baf10…11be, the same view otherwise).
      // Ice Folk Freeze (`pulp_wars-w49.37`) adds the empty `frozen` list
      // (was 5aa9c7…3388, the same view otherwise), and the empty
      // `curiosities` list the round-2 gate rule reads (was e88ae8…1325).
      // The Martian strength pass (`pulp_wars-bxpj`, 7r145) retires the
      // empty `cooling` and `mindControlCooldowns` lists (was c35bcd…7ffb,
      // which the same view with both empty lists still hashes to).
      "2d0b31517d6917255adfc377f16355334fb90fdb0c784d69b891c00eafaa140f",
    );

    const planned = drain(measured.view, commands, 113);
    expect(planned.operations).toBe(
      // Tuning 5 (`pulp_wars-w49.4`): the Swordsman offers (was 66 233).
      // The economy rejig (`pulp_wars-w49.16`): the research offers follow
      // the price per city (was 66 236). The Industry reshuffle
      // (`pulp_wars-w49.21`): three Guard offers fewer (was 66 238).
      // Building placement (`pulp_wars-h0xx`, 7r106): the building offers
      // moved (was 65 491). One tile, one meaning (`pulp_wars-3u8d`,
      // 7r131): the view's three RECOVER commands are gone (was 64 397).
      // The Heal button (`pulp_wars-6y2r`, 7r143): three HEAL offers
      // (was 64 394).
      64_397 + publicPlanningFactScanOperations(measured.view),
    );
    expect(canonicalHash(planned.result)).toBe(
      // The economy rejig (`pulp_wars-w49.16`, 7r54): recomputed (was
      // 031d3b…d3bb).
      // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): recomputed (was
      // 2d5421…3b8e).
      // Siege rules (`pulp_wars-0pgd`, 7r80): recomputed, without the
      // neutral Roads under enemy units (was d5416e…9615).
      // Building placement (`pulp_wars-h0xx`, 7r106): the building offers moved
      // (was ec3cf9…fb1e).
      // One tile, one meaning (`pulp_wars-3u8d`, 7r131): the view's three
      // RECOVER scores (units 2, 9, and 12, score 0) are gone; every other
      // score and potential is unchanged (was e950d3…abd6).
      // The Heal button (`pulp_wars-6y2r`, 7r143): the HEAL offers
      // of the wounded idle units (was f00f37…a5ec).
      // A Market counts like the mills (`pulp_wars-9c3n`, 7r151): the
      // REDEVELOP scores of four buildings next to Markets
      // moved ((9, 2), (11, 3), (10, 4), (11, 4); was 7c9d77…5240).
      "c68c9e5183abb70a8471c9d22c9bcdba311a31ad64dc295772fdc3658a22e80d",
    );
  });

  it("keeps cold equal-view work exact across interleaved slice budgets", () => {
    const leftView = structuredClone(retained);
    const rightView = structuredClone(retained);
    const left = createPublicPlanningWorkV7(
      leftView,
      queryPlayerCommandsV7(leftView),
    );
    const right = createPublicPlanningWorkV7(
      rightView,
      queryPlayerCommandsV7(rightView),
    );
    let leftOperations = 0;
    let rightOperations = 0;
    let leftResult: PublicPlanningWorkResultV7 | null = null;
    let rightResult: PublicPlanningWorkResultV7 | null = null;
    while (leftResult === null || rightResult === null) {
      if (leftResult === null) {
        const progress = left.advance(1);
        leftOperations += progress.operations;
        leftResult = progress.result;
      }
      if (rightResult === null) {
        // 64 a slice since building placement (`pulp_wars-h0xx`, 7r106; 37
        // before): the view's ten new building offers make the right-hand
        // work long enough that 37 no longer finishes it within the
        // left-hand fact scan.
        const progress = right.advance(64);
        rightOperations += progress.operations;
        rightResult = progress.result;
      }
    }

    // The larger right-hand slices finish the shared-fact scan and cold work
    // first. The still-scanning left work then reuses that completed result.
    expect(leftOperations).toBe(
      publicPlanningFactScanOperations(leftView) +
        queryPlayerCommandsV7(leftView).length,
    );
    expect(rightOperations).toBe(
      // 4 097 since tuning 4 (one RESEARCH fewer in the retained view);
      // 4 099 since tuning 5 (two cities offer the Swordsman).
      // 4 105 since tuning 6 (six RESEARCH commands are offered again).
      // 4 100 since the economy rejig (`pulp_wars-w49.16`: one is).
      // 4 098 since the Industry reshuffle (`pulp_wars-w49.21`: two cities
      // no longer offer the Guard).
      // 4 103 since the technology base cost 5 / 6 / 7 (`pulp_wars-w49.40`:
      // six RESEARCH commands are offered again).
      // 7 117 since building placement (`pulp_wars-h0xx`, 7r106: ten
      // building offers more).
      // 7 115 since one tile, one meaning (`pulp_wars-3u8d`, 7r131: the
      // view's two RECOVER commands are gone).
      // 7 117 with the two HEAL offers (`pulp_wars-6y2r`, 7r143).
      7_117 + publicPlanningFactScanOperations(rightView),
    );
    expect(canonicalHash(leftResult)).toBe(
      // Tuning 6 (`pulp_wars-w49.6`): research costs 1 Coin for each
      // technology owned, so the retained view's 12 Coins buy a technology
      // again and six RESEARCH commands are offered (was fadb84…4dc8).
      // The economy rejig (`pulp_wars-w49.16`, 7r54): recomputed (was
      // 2df0a7…6a92).
      // The Industry reshuffle (`pulp_wars-w49.21`, 7r56): recomputed (was
      // 6a3551…3ef5).
      // Technology base cost 5 / 6 / 7 (`pulp_wars-w49.40`, 7r81): a
      // tier 2 costs 12 with the view's four cities, so its 12 Coins
      // buy one and six RESEARCH commands are offered again (was
      // 41c906…446d).
      // Building placement (`pulp_wars-h0xx`, 7r106): Fertile Ground, Fruit, and
      // Game no longer block a building, a Forest needs Forestry and a Mountain
      // takes only the Mine, so the building offers moved (was a763fd…f270).
      // One tile, one meaning (`pulp_wars-3u8d`, 7r131): no RECOVER, so the
      // view's two RECOVER scores (units 19 and 20, score 0) are gone; every
      // other score and potential is unchanged (was ec361d…3db5).
      // The Heal button (`pulp_wars-6y2r`, 7r143): the HEAL offers
      // of the wounded idle units (was 6192c9…9167).
      "c6bc7df1bbf0d81f28ca43d51250fde6f2e1b055955cf0c92aaaa347892289fc",
    );
    expect(rightResult).toEqual(leftResult);
  });

  it("keeps fog, pending-choice, hostile, and allied facts view-local", () => {
    const command = {
      kind: "BUILD_FORGE",
      at: { x: 6, y: 8 },
    } as const satisfies CommandV7;
    const city = required(
      retained.cities.find((candidate) => candidate.id === cityId(3)),
    );
    const visibleUnit = required(
      retained.units.find((unit) => unit.ownerId !== retained.viewer.id),
    );
    const hidden: PlayerViewV7 = {
      ...retained,
      board: {
        ...retained.board,
        tiles: retained.board.tiles.map((tile) =>
          tile.at.x === city.at.x + 2 && tile.at.y === city.at.y + 2
            ? { at: tile.at, explored: false as const }
            : tile,
        ),
      },
    };
    // Siege rules (`pulp_wars-0pgd`, 7r80): a besieger on the center no
    // longer hides the command; a hostile unit on the tile itself does.
    const besieged: PlayerViewV7 = {
      ...retained,
      units: retained.units.map((unit) =>
        unit === visibleUnit ? { ...unit, at: city.at } : unit,
      ),
    };
    const hostile: PlayerViewV7 = {
      ...retained,
      units: retained.units.map((unit) =>
        unit === visibleUnit ? { ...unit, at: command.at } : unit,
      ),
    };
    const pending: PlayerViewV7 = {
      ...retained,
      pendingChoices: [
        {
          kind: "CITY_REWARD",
          cityId: city.id,
          reachedLevel: city.level + 1,
          candidates: ["TREASURY_6"],
        },
      ],
    };
    const allied = alliedCityViews();

    expect(queryPlayerCommandsV7(retained)).toContainEqual(command);
    expect(queryPlayerCommandsV7(hidden)).not.toContainEqual(command);
    expect(queryPlayerCommandsV7(besieged)).toContainEqual(command);
    expect(queryPlayerCommandsV7(hostile)).not.toContainEqual(command);
    // The other seat's unit on the center: an ally's in a Cooperative
    // match, a besieger in a Rival one. Neither hides the command (siege
    // rules, 7r80); on the tile itself only the hostile one does.
    const onTile = (view: PlayerViewV7): PlayerViewV7 => ({
      ...view,
      units: view.units.map((unit) =>
        unit.ownerId !== view.viewer.id &&
        view.cities.some(
          (candidate) =>
            candidate.ownerId === view.viewer.id &&
            candidate.at.x === unit.at.x &&
            candidate.at.y === unit.at.y,
        ) &&
        "at" in allied.command
          ? { ...unit, at: allied.command.at }
          : unit,
      ),
    });
    expect(queryPlayerCommandsV7(allied.cooperative)).toContainEqual(
      allied.command,
    );
    expect(queryPlayerCommandsV7(allied.rival)).toContainEqual(allied.command);
    expect(queryPlayerCommandsV7(onTile(allied.cooperative))).toContainEqual(
      allied.command,
    );
    expect(queryPlayerCommandsV7(onTile(allied.rival))).not.toContainEqual(
      allied.command,
    );
    expect(queryPlayerCommandsV7(pending)).toEqual([
      {
        kind: "CHOOSE_CITY_REWARD",
        cityId: city.id,
        reachedLevel: city.level + 1,
        reward: "TREASURY_6",
      },
    ]);
    expect(queryPlayerCommandsV7(structuredClone(retained))).toEqual(
      queryPlayerCommandsV7(retained),
    );
  });
});

function measuredView(source: PlayerViewV7): {
  readonly view: PlayerViewV7;
  readonly reads: () => {
    readonly tileReads: number;
    readonly unitReads: number;
  };
} {
  const view = structuredClone(source);
  let tileReads = 0;
  let unitReads = 0;
  const measuredArray = <T>(
    values: readonly T[],
    count: () => void,
  ): readonly T[] =>
    new Proxy(values, {
      get(target, property, receiver) {
        if (typeof property === "string" && /^(0|[1-9]\d*)$/.test(property))
          count();
        return Reflect.get(target, property, receiver) as unknown;
      },
    });
  return {
    view: {
      ...view,
      board: {
        ...view.board,
        tiles: measuredArray(view.board.tiles, () => {
          tileReads += 1;
        }),
      },
      units: measuredArray(view.units, () => {
        unitReads += 1;
      }),
    },
    reads: () => ({ tileReads, unitReads }),
  };
}

function publicPlanningFactScanOperations(view: PlayerViewV7): number {
  return view.board.tiles.length + view.cities.length + view.units.length + 1;
}

function alliedCityViews(): {
  readonly cooperative: PlayerViewV7;
  readonly rival: PlayerViewV7;
  readonly command: CommandV7;
} {
  const created = createPlayableGameV7({
    rulesetId: RULESET_7_ID,
    // Seed 920: the actor's capital can farm on the natural-water
    // Continents of `7r87` (seed 919 before).
    seed: 920,
    width: 16,
    height: 16,
    aiCount: 3,
    aiDifficulty: "NORMAL",
    aiMode: "COOPERATIVE",
    humanColor: "CORAL",
    factions: ["ORIGINAL", "ORIGINAL", "ORIGINAL", "ORIGINAL"],
    allowDuplicateFactions: true,
    mapType: "CONTINENTS",
    mapGenerationRevision: "REGIONAL_BIOMES_NAVAL_V4",
    curiosities: false,
  });
  if (!created.ok) throw new Error(created.error.code);
  const actor = required(
    created.state.players.find(
      (player) => player.id !== created.state.humanPlayerId,
    ),
  );
  const ally = required(
    created.state.players.find(
      (player) =>
        player.id !== actor.id && player.id !== created.state.humanPlayerId,
    ),
  );
  const city = required(
    created.state.cities.find((candidate) => candidate.ownerId === actor.id),
  );
  const actorUnit = required(
    created.state.units.find((unit) => unit.ownerId === actor.id),
  );
  const alliedUnit = required(
    created.state.units.find((unit) => unit.ownerId === ally.id),
  );
  const unparsed = {
    ...created.state,
    activeSeatIndex: created.state.turnOrder.indexOf(actor.id),
    players: created.state.players.map((player) =>
      player.id === actor.id
        ? {
            ...player,
            coins: 100,
            researchedTechs: TECHNOLOGY_IDS_V7,
            explored: created.state.board.tiles.map((tile) => tile.at),
          }
        : player,
    ),
    units: created.state.units.map((unit) =>
      unit.id === actorUnit.id
        ? { ...unit, at: alliedUnit.at }
        : unit.id === alliedUnit.id
          ? { ...unit, at: city.at }
          : unit,
    ),
  };
  const state = parseGameStateV7(unparsed);
  if (state === null) throw new Error("allied city fixture is invalid");
  const cooperative = viewForV7(state, actor.id);
  const rivalState = parseGameStateV7({
    ...state,
    setup: { ...state.setup, aiMode: "RIVAL" },
  });
  if (rivalState === null) throw new Error("rival city fixture is invalid");
  const rival = viewForV7(rivalState, actor.id);
  const command = required(
    queryPlayerCommandsV7(cooperative).find((candidate) => {
      if (!("at" in candidate) || candidate.kind !== "BUILD_FARM") return false;
      const tile =
        cooperative.board.tiles[
          candidate.at.y * cooperative.board.width + candidate.at.x
        ];
      return tile?.explored === true && tile.territoryCityId === city.id;
    }),
  );
  return { cooperative, rival, command };
}

function drain(
  view: PlayerViewV7,
  commands: readonly CommandV7[],
  budget: number,
): {
  readonly operations: number;
  readonly result: PublicPlanningWorkResultV7;
} {
  const work = createPublicPlanningWorkV7(view, commands);
  let operations = 0;
  for (;;) {
    const progress = work.advance(budget);
    operations += progress.operations;
    if (progress.result !== null)
      return { operations, result: progress.result };
  }
}

function required<T>(value: T | undefined): T {
  if (value === undefined) throw new Error("required fixture value missing");
  return value;
}
