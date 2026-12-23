import { describe, expect, it } from "vitest";
import {
  assetGroupOfSubjectV7,
  assetInventoryForFactionsV7,
  assetInventoryV7,
} from "../../src/assets/asset-inventory-v7";
import { CHIBI_ART_ASSETS_V7 } from "../../src/assets/chibi-art-manifest";
import {
  FACTION_IMPROVEMENT_LOOKS_V7,
  FACTION_STAND_IN_LETTERS_V7,
  buildChibiArtRegistryV7,
  chibiFallbackSubjectV7,
  cityArtSubjectV7,
  cultSummonedArtSubjectV7,
  factionStandInLetterV7,
  monumentArtSubjectV7,
  navalArtSubjectV7,
  territoryGroundV7,
  unitArtSubjectV7,
  type ArtSubjectV7,
  type ChibiArtAssetV7,
  type ChibiArtRegistryV7,
} from "../../src/assets/chibi-art-v7";
import {
  commandSubjectV7,
  factionImprovementSubjectV7,
  portraitSubjectV7,
  rewardSubjectV7,
  technologySubjectV7,
} from "../../src/assets/chibi-ui-art-v7";
import {
  chibiDirectionArtAssetsV7,
  chibiDirectionArtRegistryV7,
} from "../../src/assets/chibi-direction-art-manifest";
import {
  ACHIEVEMENT_IDS_V7,
  CULT_VACANT_ROLES_V7,
  FACTION_IDS_V7,
  IMPROVEMENT_IDS_V7,
  NAVAL_ROLE_IDS_V7,
  OFFERED_FACTION_IDS_V7,
  SUMMONED_ROLE_IDS_V7,
  TECHNOLOGY_IDS_V7,
  TERRAIN_IDS_V7,
  UNIT_ROLE_IDS_V7,
  cityId,
  effectiveRoleRuleV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CoordV7,
  type GameStateV7,
  type PlayerViewV7,
} from "../../src/engine/index";
import {
  BROADSIDE_SHELLS_V7,
  attackEffectForV7,
} from "../../src/render/canvas/attack-effects-v7";
import {
  buildBoardRenderPlanV7,
  drawBoardV7,
  type BoardRenderPlanEntryV7,
  type BoardRenderPlanV7,
} from "../../src/render/canvas/board-renderer-v7";
import type {
  ChibiBoardArtV7,
  ChibiResolutionV7,
} from "../../src/render/canvas/chibi-art-resolver-v7";
import {
  FACTION_COLOURS_V7,
  factionColourShadesV7,
} from "../../src/render/canvas/faction-colours-v7";
import { factionForestIdV7 } from "../../src/render/canvas/faction-forests-v7";
import { factionGrassIdV7 } from "../../src/render/canvas/faction-grass-v7";
import { victoryTerrainSkinV7 } from "../../src/render/canvas/victory-wave-v7";
import {
  CITY_NAMES_PER_FACTION_V7,
  CITY_NAME_LISTS_V7,
  CITY_NAME_PATTERN_V7,
} from "../../src/render/city-name-lists-v7";
import { factionBuildingV7 } from "../../src/render/faction-buildings-v7";
import {
  GALLERY_FACTIONS_V7,
  GALLERY_UNIT_ROWS_V7,
  galleryUnitCellV7,
} from "../../src/render/gallery-presentation-v7";
import { giantRewardLabelV7 } from "../../src/render/giant-presentation-v7";
import { technologyNameV7 } from "../../src/render/goblin-presentation-v7";
import {
  NO_ATTACK_TEXT_V7,
  recruitmentRolePresentationV7,
} from "../../src/render/role-presentation-v7";
import {
  SETUP_FACTIONS_V7,
  setupMaxSeatCountV7,
  setupOpponentCountsV7,
} from "../../src/render/setup-options-v7";
import { titleSceneV7 } from "../../src/render/title-scene-v7";
import { tribePluralV7 } from "../../src/render/tribe-stars-presentation-v7";
import { roleGlossaryV7 } from "../../src/render/unit-glossary-v7";
import { at, fieldV7 } from "../fixtures/v7-revision20";

/**
 * The Cultists were registered before their art (`pulp_wars-mch9.3`; the art
 * beads are `pulp_wars-mch9.14` to `.16`). Since `pulp_wars-mch9.15` the
 * live look has the Cult's unit and ship sprites, and since
 * `pulp_wars-mch9.16` its City 1-3, its seven buildings and its Monuments;
 * every other Cult subject (the portraits), and every Cult subject in the
 * looks without its art, stands in with the shared Human art of the same
 * role or level, in the Cult's colour. A Cult unit drawn as a stand-in wears a lettered badge,
 * and no player-facing faction list (setup, Gallery, title scene) offers the
 * faction. Nothing here crashes for want of a Cult raster, sound, or theme.
 */

const LAND_ROLES = UNIT_ROLE_IDS_V7.filter(
  (role) => !(NAVAL_ROLE_IDS_V7 as readonly string[]).includes(role),
);
/**
 * The land roles the Cult fields: the Caller's and the Chosen's slots
 * are vacant (the Cult redesign), and their art was retired with them
 * (`pulp_wars-mch9.42`).
 */
const CULT_LAND_ROLES = LAND_ROLES.filter(
  (role) => !CULT_VACANT_ROLES_V7.includes(role),
);

/** Follows a subject's fallbacks to the first one with a registered raster. */
function standIn(
  registry: ChibiArtRegistryV7,
  subject: ArtSubjectV7,
): { readonly subject: ArtSubjectV7; readonly steps: number } | null {
  let current: ArtSubjectV7 | null = subject;
  for (let steps = 0; current !== null && steps < 4; steps += 1) {
    if (registry.variants(current).length > 0)
      return { subject: current, steps };
    current = chibiFallbackSubjectV7(current);
  }
  return null;
}

type LogEntry = readonly unknown[];

function recordingContext(): {
  readonly context: CanvasRenderingContext2D;
  readonly log: LogEntry[];
} {
  const log: LogEntry[] = [];
  const context = new Proxy(
    {},
    {
      get: (target, key) =>
        key === "canvas"
          ? undefined
          : key === "measureText"
            ? (text: string) => ({ width: text.length * 6 })
            : key === "createLinearGradient"
              ? () => ({ addColorStop: () => undefined })
              : key in target
                ? Reflect.get(target, key)
                : (...args: unknown[]) => {
                    log.push([String(key), ...args]);
                  },
      set: (target, key, value) => {
        log.push(["set", String(key), value]);
        return Reflect.set(target, key, value);
      },
    },
  );
  return { context: context as CanvasRenderingContext2D, log };
}

function draw(
  plan: BoardRenderPlanV7,
  options: Partial<Parameters<typeof drawBoardV7>[0]> = {},
): LogEntry[] {
  const { context, log } = recordingContext();
  drawBoardV7({
    context,
    viewport: { width: 1600, height: 1600 },
    devicePixelRatio: 1,
    camera: { offsetX: 100, offsetY: 100, zoom: 1 },
    plan,
    ...options,
  });
  return log;
}

/** How many times the board wrote `letter` (the stand-in badge's text). */
const letters = (log: readonly LogEntry[], letter: string): number =>
  log.filter((call) => call[0] === "fillText" && call[1] === letter).length;

function cultBoard(): {
  readonly state: GameStateV7;
  readonly view: PlayerViewV7;
  readonly plan: BoardRenderPlanV7;
} {
  // Seat 0 (the viewer) is the Cult: an Initiate, a Hexer, a Thing in the
  // Cellar and a Patrol Boat; seat 1 is Human, with a Fighter in sight.
  const state = fieldV7(
    [
      { seat: 0, role: "FIGHTER", at: at(5, 2) },
      { seat: 0, role: "MARKSMAN", at: at(6, 2) },
      { seat: 0, role: "JUGGERNAUT", at: at(7, 2) },
      { seat: 0, role: "PATROL_BOAT", at: at(5, 0), form: "NAVAL" },
      { seat: 1, role: "FIGHTER", at: at(5, 3) },
    ],
    { factions: ["CULT", "ORIGINAL"], water: [at(5, 0)] },
  );
  const view = viewForV7(state, state.humanPlayerId);
  const plan = buildBoardRenderPlanV7(view, queryPlayerCommandsV7(view), {
    selection: null,
    selectedUnitId: null,
    selectedAchievement: null,
  });
  return { state, view, plan };
}

function unitEntry(
  scene: ReturnType<typeof cultBoard>,
  where: CoordV7,
): BoardRenderPlanEntryV7 {
  const unit = scene.view.units.find(
    (candidate) => candidate.at.x === where.x && candidate.at.y === where.y,
  );
  const entry = scene.plan.entries.find(
    (candidate) => candidate.key === `unit:${unit?.id}`,
  );
  if (entry === undefined) throw new Error("unit entry missing");
  return entry;
}

describe("Cult art subjects stand in with the shared art", () => {
  it("names a Cult subject for every unit, portrait, city and ship", () => {
    for (const role of LAND_ROLES) {
      expect(unitArtSubjectV7({ role, form: "LAND", faction: "CULT" })).toBe(
        `UNIT:CULT:${role}`,
      );
      expect(portraitSubjectV7(role, "CULT")).toBe(`PORTRAIT:CULT:${role}`);
      expect(chibiFallbackSubjectV7(`UNIT:CULT:${role}` as ArtSubjectV7)).toBe(
        `UNIT:${role}`,
      );
      expect(
        chibiFallbackSubjectV7(`PORTRAIT:CULT:${role}` as ArtSubjectV7),
      ).toBe(`PORTRAIT:${role}`);
    }
    for (const role of NAVAL_ROLE_IDS_V7) {
      expect(unitArtSubjectV7({ role, form: "NAVAL", faction: "CULT" })).toBe(
        `UNIT:CULT:${role}`,
      );
      expect(portraitSubjectV7(role, "CULT")).toBe(`PORTRAIT:CULT:${role}`);
    }
    expect(
      unitArtSubjectV7({ role: "FIGHTER", form: "EMBARKED", faction: "CULT" }),
    ).toBe("UNIT:CULT:EMBARKED_TRANSPORT");
    expect(
      unitArtSubjectV7({
        role: "SUBMARINE",
        form: "NAVAL",
        faction: "CULT",
        submerged: true,
      }),
    ).toBe("UNIT:CULT:SUBMARINE_SUBMERGED");
    for (const artLevel of [1, 2, 3] as const) {
      expect(cityArtSubjectV7({ artLevel, faction: "CULT" })).toBe(
        `CITY:CULT:${artLevel}`,
      );
      expect(chibiFallbackSubjectV7(`CITY:CULT:${artLevel}`)).toBe(
        `CITY:${artLevel}`,
      );
    }
  });

  it("draws its own seven buildings under the shared names, the shared Farm, Windmill and Mine, and the shared ground and forest", () => {
    // Bead pulp_wars-mch9.16 (CULT.md, Buildings): the looks every faction
    // but the Humans has; the Farm, the Windmill and the Mine stay shared.
    expect(FACTION_IMPROVEMENT_LOOKS_V7.CULT).toEqual([
      "LUMBER_CAMP",
      "SAWMILL",
      "FORGE",
      "WORKSHOP",
      "PORT",
      "SHIPYARD",
      "MARKET",
    ]);
    for (const improvement of IMPROVEMENT_IDS_V7) {
      const own =
        FACTION_IMPROVEMENT_LOOKS_V7.CULT?.includes(improvement) ?? false;
      expect(
        factionImprovementSubjectV7(improvement, "CULT"),
        improvement,
      ).toBe(
        own
          ? `IMPROVEMENT:CULT:${improvement}`
          : factionImprovementSubjectV7(improvement, "ORIGINAL"),
      );
      // No building is renamed: there is no flavour line and no Help line.
      expect(factionBuildingV7(improvement, "CULT")).toBeNull();
    }
    expect(territoryGroundV7("CULT")).toBeNull();
    // The heather moor and the lantern wood (bead pulp_wars-mch9.22): the
    // moor is a baked faction ground, not a terrain tile of its own.
    expect(factionGrassIdV7("CULT")).toBe("CULT");
    expect(factionForestIdV7("CULT")).toBe("CULT");
    // So a Cult win's victory wave turns the land to moor and lantern wood.
    expect(victoryTerrainSkinV7("GRASS", "CULT")).toMatchObject({
      factionGrass: "CULT",
    });
    expect(victoryTerrainSkinV7("FOREST", "CULT")).toMatchObject({
      factionGrass: "CULT",
      factionForest: "CULT",
    });
    expect(victoryTerrainSkinV7("MOUNTAIN", "CULT")).toMatchObject({
      factionGrass: "CULT",
    });
    // The Rift's crack lies on the moor too (bead pulp_wars-2yc.102).
    expect(victoryTerrainSkinV7("RIFT", "CULT")).toMatchObject({
      factionGrass: "CULT",
    });
    for (const terrain of TERRAIN_IDS_V7)
      if (
        terrain !== "GRASS" &&
        terrain !== "FOREST" &&
        terrain !== "MOUNTAIN" &&
        terrain !== "RIFT"
      )
        expect(victoryTerrainSkinV7(terrain, "CULT"), terrain).toEqual(
          victoryTerrainSkinV7(terrain, "ORIGINAL"),
        );
    for (const achievement of ACHIEVEMENT_IDS_V7) {
      const subject = monumentArtSubjectV7(achievement, "CULT");
      expect(subject).toBe(`IMPROVEMENT:MONUMENT:CULT:${achievement}`);
      expect(chibiFallbackSubjectV7(subject)).toBe("IMPROVEMENT:MONUMENT");
    }
    expect(chibiFallbackSubjectV7(monumentArtSubjectV7(null, "CULT"))).toBe(
      "IMPROVEMENT:MONUMENT",
    );
  });

  it("resolves every Cult subject to a registered raster in both looks, through its fallback", () => {
    const classic = buildChibiArtRegistryV7(CHIBI_ART_ASSETS_V7).registry;
    const live = chibiDirectionArtRegistryV7();
    // The vacant roles have no Cult raster of their own any more.
    for (const role of CULT_VACANT_ROLES_V7) {
      expect(live.variants(`UNIT:CULT:${role}` as ArtSubjectV7), role).toEqual(
        [],
      );
      expect(
        live.variants(`PORTRAIT:CULT:${role}` as ArtSubjectV7),
        role,
      ).toEqual([]);
    }
    const subjects: ArtSubjectV7[] = [
      ...CULT_LAND_ROLES.flatMap((role): ArtSubjectV7[] => [
        unitArtSubjectV7({ role, form: "LAND", faction: "CULT" }),
        portraitSubjectV7(role, "CULT"),
      ]),
      ...NAVAL_ROLE_IDS_V7.flatMap((role): ArtSubjectV7[] => [
        unitArtSubjectV7({ role, form: "NAVAL", faction: "CULT" }),
        portraitSubjectV7(role, "CULT"),
      ]),
      navalArtSubjectV7("CULT", "UNIT", "EMBARKED_TRANSPORT"),
      navalArtSubjectV7("CULT", "UNIT", "SUBMARINE_SUBMERGED"),
      ...([1, 2, 3] as const).map((artLevel) =>
        cityArtSubjectV7({ artLevel, faction: "CULT" }),
      ),
      ...IMPROVEMENT_IDS_V7.map((improvement) =>
        factionImprovementSubjectV7(improvement, "CULT"),
      ),
      ...ACHIEVEMENT_IDS_V7.map((achievement) =>
        monumentArtSubjectV7(achievement, "CULT"),
      ),
      monumentArtSubjectV7(null, "CULT"),
    ];
    for (const subject of subjects) {
      // The live look draws its own registry first and the classic registry
      // for every other subject, so a stand-in in either is a drawn sprite.
      const found = standIn(live, subject) ?? standIn(classic, subject);
      expect(found, subject).not.toBeNull();
      // Since the unit art (`pulp_wars-mch9.15`) a Cult unit and a Cult ship
      // are their own raster in the live look, and since `pulp_wars-mch9.16`
      // a Cult city, building and Monument, and since `pulp_wars-mch9.23`
      // every Cult portrait.
      if (
        subject.startsWith("UNIT:CULT:") ||
        subject.startsWith("PORTRAIT:CULT:") ||
        subject.startsWith("CITY:CULT:") ||
        subject.startsWith("IMPROVEMENT:CULT:") ||
        subject.startsWith("IMPROVEMENT:MONUMENT:CULT")
      ) {
        expect(standIn(live, subject)?.steps, subject).toBe(0);
        expect(classic.variants(subject), subject).toEqual([]);
      } else
        expect(found?.steps, subject).toBeGreaterThan(
          subject.includes(":CULT:") ? 0 : -1,
        );
    }
  });

  it("registers the Cult's units, summoned units, ships, frog, cities, buildings and Monuments in the live look only (pulp_wars-mch9.15, pulp_wars-mch9.16)", () => {
    const cult = (assets: readonly ChibiArtAssetV7[]): string[] =>
      assets
        .filter(
          (asset) =>
            (assetGroupOfSubjectV7(asset.subject) === "CULT" &&
              // The portraits and icons of the interface art are listed by
              // chibi-cult-interface-assets.test.ts (bead pulp_wars-mch9.23).
              !/^(PORTRAIT|ICON):/.test(asset.subject)) ||
            asset.subject === "FROG",
        )
        .map((asset) => asset.subject)
        .sort();
    expect(cult(CHIBI_ART_ASSETS_V7)).toEqual([]);
    const live = chibiDirectionArtRegistryV7();
    const expected: ArtSubjectV7[] = [
      ...CULT_LAND_ROLES.map((role) =>
        unitArtSubjectV7({ role, form: "LAND", faction: "CULT" }),
      ),
      ...NAVAL_ROLE_IDS_V7.map((role) =>
        unitArtSubjectV7({ role, form: "NAVAL", faction: "CULT" }),
      ),
      navalArtSubjectV7("CULT", "UNIT", "EMBARKED_TRANSPORT"),
      navalArtSubjectV7("CULT", "UNIT", "SUBMARINE_SUBMERGED"),
      // The summoned units take the engine's summoned role IDs; the Horror
      // and the Herald have an Unbound look, the wild Tentacle one look.
      ...SUMMONED_ROLE_IDS_V7.map((role) => cultSummonedArtSubjectV7(role)),
      cultSummonedArtSubjectV7("HORROR", true),
      cultSummonedArtSubjectV7("HERALD", true),
      // The Cult redesign's Imp (`pulp_wars-mch9.36`) and Gibbering Mass
      // (`pulp_wars-mch9.37`).
      cultSummonedArtSubjectV7("IMP", true),
      cultSummonedArtSubjectV7("MASS", true),
      "FROG",
      // Bead pulp_wars-mch9.26: the frog a Ribbit victim is drawn as.
      "UNIT:CULT:FROG",
      // Bead pulp_wars-mch9.16: the lodge town, the seven buildings, the
      // seven Monuments and the obelisk.
      ...([1, 2, 3] as const).map((artLevel) =>
        cityArtSubjectV7({ artLevel, faction: "CULT" }),
      ),
      ...(FACTION_IMPROVEMENT_LOOKS_V7.CULT ?? []).map((improvement) =>
        factionImprovementSubjectV7(improvement, "CULT"),
      ),
      ...ACHIEVEMENT_IDS_V7.map((achievement) =>
        monumentArtSubjectV7(achievement, "CULT"),
      ),
      monumentArtSubjectV7(null, "CULT"),
    ];
    expect(cult(chibiDirectionArtAssetsV7())).toEqual([...expected].sort());
    for (const subject of expected) {
      const [asset, ...more] = live.variants(subject);
      expect(more, subject).toEqual([]);
      expect(asset?.ownerMaskUrl, subject).toBeUndefined();
      // The frog is a marker and a building has no owner to show; every
      // unit, ship and city wears fixed colours.
      expect(asset?.fixedColours, subject).toBe(
        subject === "FROG" || subject.startsWith("IMPROVEMENT:")
          ? undefined
          : true,
      );
    }
    expect(
      SUMMONED_ROLE_IDS_V7.map((role) => cultSummonedArtSubjectV7(role)),
    ).toEqual([
      "UNIT:CULT:HORROR",
      "UNIT:CULT:HERALD",
      "UNIT:CULT:TENTACLE",
      "UNIT:CULT:IMP",
      "UNIT:CULT:MASS",
    ]);
    expect(cultSummonedArtSubjectV7("IMP", true)).toBe("UNIT:CULT:IMP_UNBOUND");
    expect(cultSummonedArtSubjectV7("MASS", true)).toBe(
      "UNIT:CULT:MASS_UNBOUND",
    );
    expect(cultSummonedArtSubjectV7("HORROR", true)).toBe(
      "UNIT:CULT:HORROR_UNBOUND",
    );
    expect(cultSummonedArtSubjectV7("HERALD", true)).toBe(
      "UNIT:CULT:HERALD_UNBOUND",
    );
    expect(cultSummonedArtSubjectV7("TENTACLE", true)).toBe(
      "UNIT:CULT:TENTACLE",
    );
    // A summoned sprite has no Human counterpart to stand in for it.
    for (const subject of [
      "UNIT:CULT:HORROR",
      "UNIT:CULT:HERALD_UNBOUND",
      "UNIT:CULT:TENTACLE",
      "FROG",
      // Bead pulp_wars-mch9.26: nor has the frog a victim is drawn as.
      "UNIT:CULT:FROG",
      "PORTRAIT:CULT:FROG",
    ] as const)
      expect(chibiFallbackSubjectV7(subject), subject).toBeNull();
    expect(assetGroupOfSubjectV7("UNIT:CULT:FIGHTER")).toBe("CULT");
    // A match with a Cult seat preloads the Cult's sprites in the live look
    // with its ground and its wood (bead pulp_wars-mch9.22; six bog tiles
    // since bead pulp_wars-2yc.48, twenty forest pieces and five seam
    // clumps, which the inventory
    // lists with the composed terrain of every look but LEGACY, as it lists
    // every faction's; and since bead pulp_wars-0ply the bog texture and its
    // swatch, the six tiles kept for `?border-grounds=0`).
    const terrainFiles = 6 + 2 + 20 + 5;
    const cultFiles = assetInventoryV7("LIVE").filter(
      (entry) => entry.group === "CULT",
    );
    // The sprites, the terrain, and (bead pulp_wars-mch9.23) the 22
    // interface rasters whose subject names the faction: ten unit portraits
    // (twelve until the Caller's and the Chosen's were retired,
    // `pulp_wars-mch9.42`) and the frog's (bead pulp_wars-mch9.26), three
    // ship portraits, three technology icons and four HUD icons (the Hunger
    // bowl since `pulp_wars-mch9.42`); and the Imp's and the Gibbering
    // Mass's portraits (the Cult redesign, `pulp_wars-mch9.36` and
    // `pulp_wars-mch9.37`); and the Offerings to the Deep icon (themed
    // naval branches, `pulp_wars-5ti.22`).
    expect(cultFiles).toHaveLength(expected.length - 1 + 24 + terrainFiles);
    expect(assetInventoryForFactionsV7("LIVE", ["CULT", "ORIGINAL"])).toEqual(
      expect.arrayContaining([...cultFiles]),
    );
    expect(
      assetInventoryForFactionsV7("LIVE", ["ORIGINAL"]).filter(
        (entry) => entry.group === "CULT",
      ),
    ).toEqual([]);
    expect(
      assetInventoryV7("CLASSIC").filter((entry) => entry.group === "CULT"),
    ).toHaveLength(terrainFiles);
  });

  it("gives the Cult a stand-in letter, and no other faction one", () => {
    expect(FACTION_STAND_IN_LETTERS_V7).toEqual({ CULT: "C" });
    expect(factionStandInLetterV7("CULT")).toBe("C");
    for (const faction of OFFERED_FACTION_IDS_V7)
      if (faction !== "CULT")
        expect(factionStandInLetterV7(faction), faction).toBeNull();
    expect(factionStandInLetterV7(null)).toBeNull();
    expect(factionStandInLetterV7(undefined)).toBeNull();
  });
});

describe("a Cult match on the board", () => {
  it("plans Cult units under their own names, subjects and colour", () => {
    const scene = cultBoard();
    expect(unitEntry(scene, at(5, 2))).toMatchObject({
      faction: "CULT",
      label: "Initiate",
      artSubject: "UNIT:CULT:FIGHTER",
      ownerColor: FACTION_COLOURS_V7.CULT,
    });
    expect(unitEntry(scene, at(6, 2))).toMatchObject({
      faction: "CULT",
      label: "Hexer",
      artSubject: "UNIT:CULT:MARKSMAN",
    });
    expect(unitEntry(scene, at(7, 2))).toMatchObject({
      label: "Thing in the Cellar",
      artSubject: "UNIT:CULT:JUGGERNAUT",
    });
    expect(unitEntry(scene, at(5, 0)).artSubject).toBe("UNIT:CULT:PATROL_BOAT");
    // The Human across the line is untouched.
    const human = unitEntry(scene, at(5, 3));
    expect(human.faction).toBeUndefined();
    expect(human.artSubject).toBe("UNIT:FIGHTER");
    // The Cult's capital asks for the Cult city (its own raster in the live
    // look since pulp_wars-mch9.16, the shared one elsewhere).
    const capital = scene.plan.entries.find(
      (entry) =>
        entry.kind === "CITY" && entry.ownerId === scene.view.viewer.id,
    );
    expect(capital?.artSubject).toBe("CITY:CULT:1");
    expect(factionColourShadesV7("CULT").base).toBe("#00ff78");
  });

  /** The units alone: a city without a raster is a marker lettered "C". */
  const unitsOf = (plan: BoardRenderPlanV7): BoardRenderPlanV7 => ({
    ...plan,
    entries: plan.entries.filter((entry) => entry.kind === "UNIT"),
  });

  it("draws every Cult unit with the stand-in letter on a board without art, and no other unit", () => {
    const scene = cultBoard();
    const cultUnits = scene.view.units.filter(
      (unit) => unit.ownerId === scene.view.viewer.id,
    );
    expect(cultUnits).toHaveLength(4);
    const log = draw(unitsOf(scene.plan));
    expect(letters(log, "C")).toBe(cultUnits.length);
  });

  it("draws the letter over the shared sprite, and drops it once the Cult's own raster is registered", () => {
    const scene = cultBoard();
    const asset = (id: string, subject: ArtSubjectV7): ChibiArtAssetV7 => ({
      id,
      subject,
      assetClass: "STANDARD_UNIT",
      width: 56,
      height: 80,
      url: `/${id}.png`,
    });
    const art = (assets: readonly ChibiArtAssetV7[]): ChibiBoardArtV7 => ({
      resolve: (request): ChibiResolutionV7 => {
        const found = assets.find(
          (candidate) => candidate.subject === request.subject,
        );
        return found === undefined
          ? { kind: "MISSING" }
          : {
              kind: "READY",
              asset: found,
              image: { id: found.id } as unknown as CanvasImageSource,
              density: 1,
              smoothing: false,
              cacheKey: found.id,
            };
      },
    });
    const shared = [
      asset("human-fighter", "UNIT:FIGHTER"),
      asset("human-marksman", "UNIT:MARKSMAN"),
      asset("human-juggernaut", "UNIT:JUGGERNAUT"),
      asset("human-boat", "UNIT:PATROL_BOAT"),
    ];
    const drawn = (assets: readonly ChibiArtAssetV7[]) => {
      const log = draw(unitsOf(scene.plan), { chibiArt: art(assets) });
      return {
        letters: letters(log, "C"),
        sprites: log
          .filter((call) => call[0] === "drawImage")
          .map((call) => (call[1] as { id?: string } | undefined)?.id),
      };
    };
    // Stand-in art: the shared sprites, each Cult unit lettered.
    const standing = drawn(shared);
    expect(standing.letters).toBe(4);
    expect(standing.sprites).toEqual(
      expect.arrayContaining([
        "human-fighter",
        "human-marksman",
        "human-juggernaut",
        "human-boat",
      ]),
    );
    // The Initiate's own raster arrives: it is drawn, without the letter;
    // the three units still standing in keep theirs.
    const arrived = drawn([
      ...shared,
      asset("cult-initiate", "UNIT:CULT:FIGHTER"),
    ]);
    expect(arrived.sprites).toContain("cult-initiate");
    expect(arrived.letters).toBe(3);
  });
});

describe("the Cult in the interface's words and lists", () => {
  it("is offered by every player-facing faction list (pulp_wars-mch9.20)", () => {
    expect(SETUP_FACTIONS_V7).toEqual(OFFERED_FACTION_IDS_V7);
    expect(SETUP_FACTIONS_V7.at(-1)).toBe("CULT");
    expect(setupMaxSeatCountV7()).toBe(9);
    expect(setupOpponentCountsV7()).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(GALLERY_FACTIONS_V7).toEqual(OFFERED_FACTION_IDS_V7);
    expect(GALLERY_FACTIONS_V7.at(-1)).toBe("CULT");
    // A wide title scene parades all nine: the Thing in the Cellar in the
    // back rank and the Initiate in the front.
    const scene = titleSceneV7({ width: 2400, height: 420 });
    expect(scene.flagships).toHaveLength(9);
    expect(scene.fighters).toHaveLength(9);
    expect(scene.flagships).toContain("CULT");
    expect(scene.fighters).toContain("CULT");
    expect(
      scene.items
        .filter(
          (item) =>
            "subject" in item && String(item.subject).includes(":CULT:"),
        )
        .map((item) => ("subject" in item ? item.subject : null))
        .sort(),
    ).toEqual(["UNIT:CULT:FIGHTER", "UNIT:CULT:JUGGERNAUT"]);
  });

  it("builds a Gallery cell, a recruit card and a glossary for every Cult unit all the same", () => {
    for (const row of GALLERY_UNIT_ROWS_V7) {
      const cell = galleryUnitCellV7(row, "CULT");
      // The Cult redesign (`pulp_wars-mch9.31`): the vacant Knight and
      // Swordsman rows (the retired Caller and Chosen) are empty cells.
      if (row === "EGG" || row === "KNIGHT" || row === "SWORDSMAN") {
        expect(cell.kind, row).toBe("EMPTY");
        continue;
      }
      if (cell.kind !== "UNIT") throw new Error(`${row}: empty`);
      expect(cell.subject, row).toContain(":CULT:");
      if (row !== "TRANSPORT")
        expect(cell.name, row).toBe(effectiveRoleRuleV7(row, "CULT").label);
    }
    for (const role of UNIT_ROLE_IDS_V7) {
      const card = recruitmentRolePresentationV7(role, "CULT");
      expect(card.label, role).toBe(effectiveRoleRuleV7(role, "CULT").label);
      // Every entry of the unit's glossary has plain words.
      for (const entry of roleGlossaryV7(role, "CULT")) {
        expect(entry.name.length, `${role} ${entry.id}`).toBeGreaterThan(0);
        expect(entry.text, `${role} ${entry.id}`).toMatch(/\.$/);
      }
    }
  });

  it("says what the Idol Bearer, the Stargazer and the Summoner cannot do, and nothing of another faction", () => {
    const restrictions = (role: (typeof UNIT_ROLE_IDS_V7)[number]) =>
      recruitmentRolePresentationV7(role, "CULT").restrictions;
    expect(restrictions("GUARD")).toEqual(["Can't attack after moving."]);
    // No attack of its own: Attack 0, no range, and no Wrecker trait.
    const stargazer = recruitmentRolePresentationV7("CATAPULT", "CULT");
    expect(stargazer.restrictions).toEqual([NO_ATTACK_TEXT_V7]);
    expect(stargazer.stats).toContainEqual({ label: "Attack", value: "0" });
    expect(stargazer.stats).toContainEqual({ label: "Range", value: "—" });
    // (It channels, like every robed cultist: `pulp_wars-mch9.5`.)
    expect(roleGlossaryV7("CATAPULT", "CULT").map((entry) => entry.id)).toEqual(
      // Star-fall is its ritual (`pulp_wars-mch9.7`).
      ["CHANNEL", "STARFALL", "JOIN_CHANT"],
    );
    // `pulp_wars-n5fa` (7r130): the Summoner has no attack either (Seize
    // is its attack).
    expect(restrictions("CAPTAIN")).toEqual([NO_ATTACK_TEXT_V7]);
    for (const role of ["FIGHTER", "RAIDER", "MARKSMAN", "JUGGERNAUT"] as const)
      expect(restrictions(role), role).toEqual([]);
    // (Channel and Behold! arrived with the channel, `pulp_wars-mch9.5`.)
    // (And Awestruck, the warden's aura, `pulp_wars-mch9.33`.)
    // (And Join the chant, the Cult redesign, `pulp_wars-mch9.34`.)
    expect(roleGlossaryV7("GUARD", "CULT").map((entry) => entry.id)).toEqual([
      "CHANNEL",
      "BEHOLD",
      "JOIN_CHANT",
      "SLOW_TO_STRIKE",
      "AWESTRUCK",
    ]);
    // (Switcheroo arrived with the tricks, `pulp_wars-mch9.8`.)
    expect(roleGlossaryV7("RAIDER", "CULT").map((entry) => entry.id)).toEqual([
      "CHARGE",
      "SWITCHEROO",
    ]);
    // (And Ribbit.)
    expect(roleGlossaryV7("MARKSMAN", "CULT").map((entry) => entry.id)).toEqual(
      ["CHANNEL", "RIBBIT", "JOIN_CHANT", "RANGED"],
    );
  });

  it("names its technologies, rewards, cities and people", () => {
    const classic = buildChibiArtRegistryV7(CHIBI_ART_ASSETS_V7).registry;
    const live = chibiDirectionArtRegistryV7();
    for (const tech of TECHNOLOGY_IDS_V7) {
      expect(technologyNameV7(tech, "CULT").length, tech).toBeGreaterThan(0);
      // The card's art is a subject that some raster stands in for, in the
      // live look (its own art) or the classic one.
      const subject = technologySubjectV7(tech, "CULT");
      expect(
        standIn(live, subject) ?? standIn(classic, subject),
        `${tech} ${subject}`,
      ).not.toBeNull();
    }
    // Tentacles (bead pulp_wars-2yc.118): the Tentacle the technology lets
    // a Summoner call, never the Human Knight of the vacant KNIGHT slot.
    expect(technologySubjectV7("CHIVALRY", "CULT")).toBe(
      "PORTRAIT:CULT:TENTACLE",
    );
    expect(live.variants("PORTRAIT:CULT:TENTACLE")).toHaveLength(1);
    expect(technologyNameV7("EXPLOSIVES", "CULT")).toBe("The Stars Are Right");
    expect(
      commandSubjectV7(
        { kind: "TRAIN", cityId: cityId(1), role: "CAPTAIN" },
        "CULT",
      ),
    ).toBe("PORTRAIT:CULT:CAPTAIN");
    expect(rewardSubjectV7("MILITIA", "CULT")).toBe("PORTRAIT:CULT:FIGHTER");
    expect(rewardSubjectV7("JUGGERNAUT", "CULT")).toBe(
      "PORTRAIT:CULT:JUGGERNAUT",
    );
    // The Thing's card names no signature yet: Anchor (`pulp_wars-mch9.5`)
    // is a Cult rule of its own, outside the giants' eight signature tables;
    // its reward phrase is the channel interface's (`pulp_wars-mch9.18`).
    expect(giantRewardLabelV7("CULT")).toEqual([
      "Thing in the Cellar",
      "A free Thing in the Cellar, once",
    ]);
    expect(tribePluralV7("CULT")).toBe("Cultists");
    expect(CITY_NAME_LISTS_V7.CULT).toHaveLength(CITY_NAMES_PER_FACTION_V7);
    for (const name of CITY_NAME_LISTS_V7.CULT)
      expect(name).toMatch(CITY_NAME_PATTERN_V7);
    // Every faction has a colour, the Cult's is its own.
    expect(
      FACTION_IDS_V7.filter(
        (faction) => FACTION_COLOURS_V7[faction] === FACTION_COLOURS_V7.CULT,
      ),
    ).toEqual(["CULT"]);
  });

  it("fires the Human cannonball from its Battleship and gives its Hexer and Stargazer no cue of another faction", () => {
    expect(BROADSIDE_SHELLS_V7.CULT).toBe("CANNONBALL");
    expect(attackEffectForV7("CULT", "BATTLESHIP")).toBe("BROADSIDE");
    expect(attackEffectForV7("CULT", "MARKSMAN")).toBeNull();
    expect(attackEffectForV7("CULT", "CATAPULT")).toBeNull();
  });
});
