import { describe, expect, it } from "vitest";
import {
  BRITTLE_SHATTER_HP_V7,
  COLD_BLOOD_BONUS2_V7,
  COLD_SNAP_RANGE_V7,
  DEEP_WINTER_RADIUS_V7,
  DEEP_WINTER_RECOVER_V7,
  ROCKFALL_ATTACK2_V7,
  SHATTER_HP_V7,
  STAMPEDE_DAMAGE_V7,
  applyCommandV7,
  effectiveRoleRuleV7,
  previewColdSnapV7,
  previewStampedeV7,
  projectEventsV7,
  queryCombatPreviewV7,
  queryPlayerCommandsV7,
  viewForV7,
  type CombatPreviewV7,
  type CommandV7,
  type CoordV7,
  type GameStateV7,
  type PlayerViewV7,
  type UnitRoleIdV7,
} from "../../src/engine/index";
import {
  BLIZZARD_PREVIEW_V7,
  COLD_BLOOD_PREVIEW_V7,
  COLD_SNAP_NO_TARGET_V7,
  FROZEN_CANNOT_ACT_V7,
  FROZEN_LABEL_V7,
  FROZEN_NO_STRIKE_BACK_V7,
  STAMPEDE_MOVED_V7,
  STAMPEDE_NO_LINE_V7,
  HIDDEN_BLIZZARD_PREVIEW_V7,
  ICE_FOLK_HELP_RULES_V7,
  SNOWBALL_PREVIEW_V7,
  SNOWBALL_TILE_PREVIEW_V7,
  ROCKFALL_PREVIEW_V7,
  SNOW_COVER_PREVIEW_V7,
  TRAMPLE_PREVIEW_V7,
  coldSnapSummaryV7,
  coldWakeMovePreviewV7,
  freezeSummaryV7,
  frozenCannotActV7,
  frozenChipV7,
  frozenThawTextV7,
  frozenTurnsLeftV7,
  iceFolkAbilityDescriptionV7,
  iceFolkAbilityNameV7,
  iceFolkAbilityUnavailableTextV7,
  iceFolkBoundaryNoticeV7,
  iceFolkCombatLinesV7,
  iceFolkCommandLabelV7,
  iceFolkFieldDefenseBlockedV7,
  iceFolkRecruitNotesV7,
  iceFolkRewardLabelV7,
  iceFolkRoleUnlockTextV7,
  iceFolkUnitInfoLinesV7,
  matchHasIceFolkSeatV7,
  shatterThresholdAgainstV7,
  shatterWindowV7,
  snowTooltipV7,
  stampedeLabelV7,
  stampedePlanV7,
  stampedeSemanticV7,
} from "../../src/render/ice-folk-presentation-v7";
import {
  FROZEN_GLACIER_UI_V7,
  frozenGlacierUiFixtureV7,
} from "../fixtures/v7-frozen-sea-ui";
import { frozenArenaV7 } from "../fixtures/v7-frozen-sea";
import {
  ICE_FOLK_FREEZE_V7,
  ICE_FOLK_UI_V7,
  ICE_FOLK_VICTIM_V7,
  iceFolkFreezeFixtureV7,
  iceFolkUiFieldV7,
  iceFolkUiFixtureV7,
  iceFolkVictimFixtureV7,
} from "../fixtures/v7-ice-folk-ui";
import { martianUiFixtureV7 } from "../fixtures/v7-martian-ui";

// Labels and numbers are read from the registry, the engine constants and
// the public previews, so a balance retune (pulp_wars-7g3.7) needs no
// change here.
const AT = ICE_FOLK_UI_V7;
const FREEZE = ICE_FOLK_FREEZE_V7;
const label = (role: UnitRoleIdV7): string =>
  effectiveRoleRuleV7(role, "ICE_FOLK").label;
const half = (value2: number): string => String(value2 / 2);
const humanView = (state: GameStateV7): PlayerViewV7 =>
  viewForV7(state, state.humanPlayerId);
const unitAt = (view: PlayerViewV7, at: CoordV7) => {
  const unit = view.units.find(
    (candidate) => candidate.at.x === at.x && candidate.at.y === at.y,
  );
  if (unit === undefined) throw new Error(`no unit at ${at.x},${at.y}`);
  return unit;
};
const statsAt = (view: PlayerViewV7, at: CoordV7) => {
  const stats = view.unitStats.find(
    (entry) => entry.unitId === unitAt(view, at).id,
  );
  if (stats === undefined) throw new Error("no stats");
  return stats;
};
const preview = (
  view: PlayerViewV7,
  from: CoordV7,
  to: CoordV7,
): CombatPreviewV7 => {
  const result = queryCombatPreviewV7(
    view,
    unitAt(view, from).id,
    unitAt(view, to).id,
  );
  if (result === null) throw new Error("no preview");
  return result;
};

describe("Ice Folk texts (section 13.2)", () => {
  it("builds every number of a sentence from the engine constants", () => {
    expect(ROCKFALL_PREVIEW_V7).toBe(
      `Rockfall: Attack ${half(ROCKFALL_ATTACK2_V7)} from the Mountain`,
    );
    // The Snow Golem and the Mammoth (`pulp_wars-3qtp`, 7r134): Planted is
    // gone; the Snowball has no number.
    expect(SNOWBALL_PREVIEW_V7).toBe("Snowball: target Frozen");
    expect(SNOWBALL_TILE_PREVIEW_V7).toBe("Snowball: freezes the tile");
    expect(COLD_BLOOD_PREVIEW_V7).toBe(
      `Cold Blood: +${half(COLD_BLOOD_BONUS2_V7)} Attack`,
    );
    // Ice Folk Freeze (`pulp_wars-w49.37`): Cold Snap reaches the eight
    // tiles around the Witch.
    expect(COLD_SNAP_RANGE_V7).toBe(1);
    // The one Freeze effect (`pulp_wars-xv0t`): every tile around her.
    expect(COLD_SNAP_NO_TARGET_V7).toBe("Nothing around her to freeze");
  });

  it("names the Snow tile for the viewer's faction", () => {
    expect(snowTooltipV7(humanView(iceFolkUiFixtureV7()))).toBe(
      "Snow: your units move at half cost between Snow and ice tiles and have light cover here unless fortified",
    );
    expect(snowTooltipV7(humanView(iceFolkVictimFixtureV7()))).toBe(
      "Snow: your units stop on entering, as in a Forest. Ice Folk units have cover",
    );
  });

  it("labels the abilities, commands, rewards and role unlocks from the registry", () => {
    expect(iceFolkAbilityNameV7("MOUNTAIN_BORN", "ICE_FOLK")).toBe(
      "Mountain-born",
    );
    expect(iceFolkAbilityNameV7("MOUNTAIN_BORN", "ORIGINAL")).toBeNull();
    // The one Freeze effect (`pulp_wars-xv0t`): the Bolas and the Frost
    // Bolt are gone; the Cold Wake replaced the Cold Aura.
    expect(iceFolkCommandLabelV7("COLD_SNAP")).toBe("Cold Snap");
    expect(iceFolkCommandLabelV7("STAMPEDE")).toBe("Stampede");
    expect(iceFolkAbilityDescriptionV7("COLD_WAKE", "ICE_FOLK")).toBe(
      "After each Move, it freezes every tile around it.",
    );
    expect(iceFolkAbilityDescriptionV7("COLD_SNAP", "ICE_FOLK")).toBe(
      "Freezes every tile around the Witch.",
    );
    expect(iceFolkRewardLabelV7("MILITIA")).toEqual([
      "Militia",
      `A free ${label("FIGHTER")}`,
    ]);
    expect(iceFolkRewardLabelV7("JUGGERNAUT")?.[0]).toBe(label("JUGGERNAUT"));
    expect(iceFolkRoleUnlockTextV7("CAPTAIN")).toBe(
      `Train ${label("CAPTAIN")} (Blizzard, Cold Snap, Snow Balm)`,
    );
    // The Walrus's Frostbite is a role mechanic (its recruit notes), not an
    // ability: the one Freeze effect (`pulp_wars-xv0t`) took its `FREEZE`.
    expect(iceFolkRoleUnlockTextV7("GUARD")).toBe(`Train ${label("GUARD")}`);
    expect(iceFolkRoleUnlockTextV7("JUGGERNAUT")).toBe(
      `Train ${label("JUGGERNAUT")} (Cold Wake)`,
    );
    expect(iceFolkRoleUnlockTextV7("SWORDSMAN")).toBe(
      `Train ${label("SWORDSMAN")} (Sweep, Wrecker, Stampede)`,
    );
    expect(iceFolkRoleUnlockTextV7("CATAPULT")).toBe(
      `Train ${label("CATAPULT")} (Snowball)`,
    );
    expect(iceFolkRecruitNotesV7("FIGHTER", "ICE_FOLK")).toContain(
      "Ice Folk cannot build Field Defense.",
    );
    expect(iceFolkRecruitNotesV7("FIGHTER", "ORIGINAL")).toEqual([]);
  });
});

describe("Frozen and the Shatter window (section 13.1)", () => {
  it("reads Frozen and its turns left from the view's frozen list", () => {
    const view = humanView(iceFolkUiFixtureV7());
    expect(frozenTurnsLeftV7(view, unitAt(view, AT.frozenEnemy).id)).toBe(1);
    expect(frozenTurnsLeftV7(view, unitAt(view, AT.shatterTarget).id)).toBe(1);
    expect(
      frozenTurnsLeftV7(view, unitAt(view, AT.unfrozenEnemy).id),
    ).toBeNull();
    expect(frozenTurnsLeftV7(view, unitAt(view, AT.sweepTarget).id)).toBeNull();
    const chip = frozenChipV7(view, unitAt(view, AT.frozenEnemy));
    expect(chip).toEqual({
      label: "Frozen · 1 turn",
      turnsLeft: 1,
      status:
        "Frozen: it cannot move or act and does not strike back; it thaws at the end of its next turn",
    });
    expect(frozenChipV7(view, unitAt(view, AT.unfrozenEnemy))).toBeNull();
  });

  it("says when a Frozen unit thaws, from its owner's turn", () => {
    const view = humanView(iceFolkFreezeFixtureV7());
    const own = unitAt(view, FREEZE.frozenOwn);
    // Frozen during its own turn (a Walrus's Frostbite, which the one
    // Freeze effect, `pulp_wars-xv0t`, keeps): this turn and the next one.
    expect(frozenChipV7(view, own)).toMatchObject({
      label: "Frozen · 2 turns",
      turnsLeft: 2,
    });
    expect(frozenThawTextV7(view, own.ownerId, 2)).toBe(
      "thaws at the end of its next turn",
    );
    expect(frozenThawTextV7(view, own.ownerId, 1)).toBe(
      "thaws at the end of this turn",
    );
    const enemy = unitAt(view, FREEZE.frozenFighter);
    expect(frozenThawTextV7(view, enemy.ownerId, 1)).toBe(
      "thaws at the end of its next turn",
    );
    // Only an own Frozen unit on its owner's turn is told it cannot act.
    expect(frozenCannotActV7(view, own)).toBe(FROZEN_CANNOT_ACT_V7);
    expect(frozenCannotActV7(view, enemy)).toBeNull();
    expect(frozenCannotActV7(view, unitAt(view, FREEZE.yeti))).toBeNull();
  });

  it("uses the threshold of the hostile Ice Folk seat, Brittle included", () => {
    // The fixture researches every technology: Brittle sets the threshold.
    const own = humanView(iceFolkUiFixtureV7());
    const frozen = unitAt(own, AT.shatterTarget);
    expect(shatterThresholdAgainstV7(own, frozen.ownerId)).toBe(
      BRITTLE_SHATTER_HP_V7,
    );
    expect(shatterWindowV7(own, frozen)).toBe(BRITTLE_SHATTER_HP_V7);
    // A unit that is not Frozen has no window; an own unit has no hostile
    // Ice Folk.
    expect(shatterWindowV7(own, unitAt(own, AT.unfrozenEnemy))).toBeNull();
    expect(shatterThresholdAgainstV7(own, own.viewer.id)).toBeNull();
    // Without Brittle the base threshold applies; the other side reads it
    // from the public stats of the Ice Folk units it can see.
    const plain = humanView(
      iceFolkUiFieldV7(
        [
          { seat: 0, role: "FIGHTER", at: { x: 5, y: 3 } },
          { seat: 1, role: "FIGHTER", at: { x: 5, y: 4 }, frozen: 1 },
        ],
        { techs: { 0: [], 1: [] } },
      ),
    );
    expect(shatterWindowV7(plain, unitAt(plain, { x: 5, y: 4 }))).toBe(
      SHATTER_HP_V7,
    );
    const victim = humanView(iceFolkVictimFixtureV7());
    const fighter = unitAt(victim, ICE_FOLK_VICTIM_V7.frozenFighter);
    expect(shatterThresholdAgainstV7(victim, fighter.ownerId)).toBe(
      statsAt(victim, ICE_FOLK_VICTIM_V7.witch).iceFolk?.shatterThreshold,
    );
  });

  it("writes the unit information lines from the stats", () => {
    const view = humanView(iceFolkUiFixtureV7());
    const ids = (at: CoordV7) =>
      iceFolkUnitInfoLinesV7(view, unitAt(view, at), statsAt(view, at)).map(
        (line) => line.id,
      );
    // (The Snow Golem's "planted" line went with `pulp_wars-3qtp`, 7r134.)
    expect(ids(AT.boulderYeti)).toEqual(["threshold", "blizzard"]);
    expect(ids(AT.rockfallYeti)).toEqual(["threshold", "rockfall"]);
    expect(ids(AT.frozenEnemy)).toEqual(["frozen"]);
    expect(ids(AT.sweepTarget)).toEqual([]);
    const frozenLine = iceFolkUnitInfoLinesV7(
      view,
      unitAt(view, AT.frozenEnemy),
      statsAt(view, AT.frozenEnemy),
    )[0];
    expect(frozenLine?.description).toBe(
      `Frozen: it cannot move or act and does not strike back; it thaws at the end of its next turn. An Ice Folk blow from the next tile that leaves it at ${BRITTLE_SHATTER_HP_V7} HP or less shatters it.`,
    );
  });
});

describe("Ice Folk attack previews (section 13.1)", () => {
  const view = humanView(iceFolkUiFixtureV7());

  it("says Shatters when the preview shatters (the kill needs no Frozen note)", () => {
    const shatter = preview(view, AT.yeti, AT.shatterTarget);
    expect(shatter.shatters).toBe(true);
    const lines = iceFolkCombatLinesV7(view, shatter);
    expect(lines.shatters).toBe(true);
    expect(lines.notes).not.toContain(FROZEN_NO_STRIKE_BACK_V7);
    expect(lines.notes).not.toContain(FROZEN_LABEL_V7);
  });

  it("says a Frozen defender won't strike back", () => {
    const freeze = humanView(iceFolkFreezeFixtureV7());
    const attack = preview(freeze, FREEZE.yeti, FREEZE.frozenFighter);
    expect(attack.noRetaliationReason).toBe("FROZEN");
    expect(attack.damageToAttacker).toBe(0);
    expect(iceFolkCombatLinesV7(freeze, attack).notes).toEqual([
      FROZEN_NO_STRIKE_BACK_V7,
    ]);
    // The same attack on a unit that is not Frozen has no such note.
    const plain = preview(freeze, FREEZE.yeti, FREEZE.giantPreyB);
    expect(iceFolkCombatLinesV7(freeze, plain).notes).not.toContain(
      FROZEN_NO_STRIKE_BACK_V7,
    );
  });

  it("lists the Sweep flank victims and the Trample from the preview's splash", () => {
    const sweep = preview(view, AT.mammoth, AT.sweepTarget);
    const lines = iceFolkCombatLinesV7(view, sweep);
    expect(lines.notes).toContain(TRAMPLE_PREVIEW_V7);
    expect(lines.sweep.map((entry) => [entry.at, entry.damage])).toEqual(
      sweep.splash.map((entry) => [
        entry.at,
        entry.damage + entry.shieldDamage,
      ]),
    );
    expect(lines.sweep.map((entry) => entry.text)).toEqual(
      sweep.splash.map(
        (entry) =>
          `Sweep: ${effectiveRoleRuleV7(unitAt(view, entry.at).role, "ORIGINAL").label} ${entry.damage} damage${entry.shatters === true ? ", shatters" : entry.dies ? ", lethal" : ""}`,
      ),
    );
    // The Snow Golem and the Mammoth (`pulp_wars-3qtp`, 7r134): each flank
    // hit is the Mammoth's own attack on that unit (a fixed 2 before).
    expect(sweep.splash).toHaveLength(2);
    for (const entry of sweep.splash) {
      const own = preview(view, AT.mammoth, entry.at);
      expect(entry.damage).toBe(own.damageToDefender);
      expect(entry.dies).toBe(own.defenderDies);
      expect(entry.damage).toBeGreaterThan(2);
    }
  });

  it("names the Snowball, Rockfall and Cold Blood from the preview flags", () => {
    // The Snow Golem and the Mammoth (`pulp_wars-3qtp`, 7r134): the Snow
    // Golem's shot Freezes the Guard it leaves alive (Boulders and Planted
    // before).
    const throwPreview = preview(view, AT.boulderYeti, AT.boulderTarget);
    expect(throwPreview).toMatchObject({
      snowball: true,
      defenderDies: false,
      fortificationIgnored: 0,
    });
    expect(iceFolkCombatLinesV7(view, throwPreview).notes).toEqual([
      SNOWBALL_PREVIEW_V7,
    ]);
    expect(
      iceFolkCombatLinesV7(
        view,
        preview(view, AT.rockfallYeti, AT.rockfallTarget),
      ).notes,
    ).toEqual([ROCKFALL_PREVIEW_V7]);
    // A shot from two tiles: the Frozen Fighter could not strike back
    // anyway, and survives, so the note is "Frozen".
    const coldBlood = preview(view, AT.hunter, AT.shatterTarget);
    expect(coldBlood.defenderDies).toBe(false);
    expect(iceFolkCombatLinesV7(view, coldBlood).notes).toEqual([
      coldBlood.noRetaliationReason === "FROZEN"
        ? FROZEN_NO_STRIKE_BACK_V7
        : FROZEN_LABEL_V7,
      COLD_BLOOD_PREVIEW_V7,
    ]);
  });

  it("names Snow cover, the Blizzard's half damage and a hidden Blizzard", () => {
    const victim = humanView(iceFolkVictimFixtureV7());
    const shot = preview(
      victim,
      ICE_FOLK_VICTIM_V7.marksman,
      ICE_FOLK_VICTIM_V7.blizzardYeti,
    );
    expect(shot.blizzardHalved).toBe(true);
    // The one Freeze effect (`pulp_wars-xv0t`): the Blizzard lays no Snow,
    // so the Yeti beside the Witch off her Snow has no Snow cover.
    expect(shot.snowCover).toBe(false);
    expect(iceFolkCombatLinesV7(victim, shot).notes).toEqual([
      BLIZZARD_PREVIEW_V7,
    ]);
    expect(SNOW_COVER_PREVIEW_V7).toBe("Snow cover");
    expect(
      iceFolkCombatLinesV7(victim, { ...shot, hiddenBlizzardPossible: true })
        .notes,
    ).toContain(HIDDEN_BLIZZARD_PREVIEW_V7);
  });

  it("says nothing for an exchange without an Ice Folk rule", () => {
    const martian = humanView(martianUiFixtureV7());
    expect(matchHasIceFolkSeatV7(martian)).toBe(false);
  });
});

describe("Cold Snap previews (sections 13.1 and 13.2)", () => {
  const view = humanView(iceFolkUiFixtureV7());

  it("summarises a Cold Snap from its preview", () => {
    const snap = previewColdSnapV7(view, unitAt(view, AT.witch).id);
    if (snap === null) throw new Error("no Cold Snap preview");
    // The one Freeze effect (`pulp_wars-xv0t`): the units it Freezes (none
    // Frozen already), the water it ices and the land it snows.
    expect(coldSnapSummaryV7(snap)).toBe(
      freezeSummaryV7({
        units: snap.targets.length,
        tiles: snap.tiles.length,
        snow: snap.snow.length,
      }),
    );
    expect(freezeSummaryV7({ units: 2, tiles: 1, snow: 3 })).toBe(
      "Freezes 2 units, 1 water tile, and 3 land tiles",
    );
    expect(freezeSummaryV7({ units: 1, tiles: 0, snow: 0 })).toBe(
      "Freezes 1 unit",
    );
    expect(freezeSummaryV7({ units: 0, tiles: 0, snow: 0 })).toBe(
      "Freezes nothing",
    );
  });

  it("names why a Witch or a Frozen unit has no ability", () => {
    const lonely = humanView(
      iceFolkUiFieldV7([{ seat: 0, role: "CAPTAIN", at: { x: 5, y: 3 } }]),
    );
    expect(
      iceFolkAbilityUnavailableTextV7(
        lonely,
        unitAt(lonely, { x: 5, y: 3 }),
        "COLD_SNAP",
        false,
      ),
    ).toBe(COLD_SNAP_NO_TARGET_V7);
    const frozen = humanView(
      iceFolkUiFieldV7(
        [
          {
            seat: 0,
            role: "CAPTAIN",
            at: { x: 5, y: 3 },
            frozen: 1,
          },
          { seat: 1, role: "FIGHTER", at: { x: 5, y: 4 } },
        ],
        { factions: ["ICE_FOLK", "ICE_FOLK"] },
      ),
    );
    expect(
      iceFolkAbilityUnavailableTextV7(
        frozen,
        unitAt(frozen, { x: 5, y: 3 }),
        "COLD_SNAP",
        false,
      ),
    ).toBe(FROZEN_CANNOT_ACT_V7);
    // Ice Folk Freeze (`pulp_wars-w49.38`): a Mammoth that moved or has no
    // open line.
    const mammoths = humanView(
      iceFolkUiFieldV7([
        { seat: 0, role: "SWORDSMAN", at: { x: 5, y: 3 } },
        {
          seat: 0,
          role: "SWORDSMAN",
          at: { x: 3, y: 3 },
          activation: { moved: true },
        },
      ]),
    );
    expect(
      iceFolkAbilityUnavailableTextV7(
        mammoths,
        unitAt(mammoths, { x: 3, y: 3 }),
        "STAMPEDE",
        false,
      ),
    ).toBe(STAMPEDE_MOVED_V7);
    expect(
      iceFolkAbilityUnavailableTextV7(
        mammoths,
        unitAt(mammoths, { x: 5, y: 3 }),
        "STAMPEDE",
        false,
      ),
    ).toBe(STAMPEDE_NO_LINE_V7);
    expect(
      iceFolkAbilityUnavailableTextV7(
        mammoths,
        unitAt(mammoths, { x: 5, y: 3 }),
        "STAMPEDE",
        true,
      ),
    ).toBeNull();
  });
});

describe("Ice Folk Freeze previews (bead pulp_wars-w49.38)", () => {
  const state = iceFolkFreezeFixtureV7();
  const view = humanView(state);
  const mammoth = unitAt(view, FREEZE.mammoth);

  it("offers no Frost Bolt any more (the one Freeze effect)", () => {
    expect(
      queryPlayerCommandsV7(view).some(
        (command) =>
          (command.kind as string) === "FROST_BOLT" ||
          (command.kind as string) === "THROW_BOLAS",
      ),
    ).toBe(false);
  });

  it("walks a Stampede: the hits, the shove, the kill and the end", () => {
    const plan = stampedePlanV7(view, mammoth.id, FREEZE.stampedeWest);
    if (plan === null) throw new Error("no Stampede plan");
    expect(plan.path).toEqual([
      FREEZE.stampedeShoved,
      FREEZE.stampedeKilled,
      FREEZE.stampedeWest,
    ]);
    expect(plan.end).toEqual(FREEZE.stampedeWest);
    expect(plan.stopped).toBe(false);
    expect(plan.hits.map((hit) => [hit.at, hit.dies, hit.shovedTo])).toEqual([
      [FREEZE.stampedeShoved, false, FREEZE.stampedeShovedTo],
      [FREEZE.stampedeKilled, true, null],
    ]);
    // The hits are the engine's public preview.
    const hits = previewStampedeV7(view, mammoth.id, FREEZE.stampedeWest);
    expect(plan.hits.map((hit) => hit.damage)).toEqual(
      hits?.hits.map((hit) => hit.damage + hit.shieldDamage),
    );
    expect(plan.hits[0]?.damage).toBe(STAMPEDE_DAMAGE_V7);
    expect(stampedeLabelV7(plan)).toBe("Stampede · hits 2");
    expect(stampedeSemanticV7(plan)).toBe(
      "Stampede: charges 3 tiles. Fighter takes 3 and is shoved aside. Raider takes 2 and dies. No strike-back.",
    );
  });

  it("stops a Stampede before a unit it cannot shove", () => {
    const plan = stampedePlanV7(view, mammoth.id, FREEZE.stampedeSouth);
    if (plan === null) throw new Error("no Stampede plan");
    expect(plan.line).toHaveLength(3);
    expect(plan.path).toEqual([{ x: 10, y: 4 }]);
    expect(plan.end).toEqual({ x: 10, y: 4 });
    expect(plan.stopped).toBe(true);
    expect(plan.hits).toEqual([
      expect.objectContaining({
        at: FREEZE.stampedeBlocker,
        dies: false,
        shovedTo: null,
        blocks: true,
      }),
    ]);
    // The plan matches the engine's resolution.
    const command = queryPlayerCommandsV7(view).find(
      (candidate) =>
        candidate.kind === "STAMPEDE" &&
        candidate.at.x === FREEZE.stampedeSouth.x &&
        candidate.at.y === FREEZE.stampedeSouth.y,
    );
    if (command === undefined) throw new Error("no Stampede");
    const result = applyCommandV7(state, state.humanPlayerId, command);
    if (!result.accepted) throw new Error("rejected");
    const event = result.events.find(
      (candidate) => candidate.kind === "MAMMOTH_STAMPEDED",
    );
    expect(event?.kind === "MAMMOTH_STAMPEDED" ? event.to : null).toEqual(
      plan.end,
    );
    expect(stampedePlanV7(view, mammoth.id, { x: 0, y: 0 })).toBeNull();
  });

  it("names the enemies a Frost Giant's Move would freeze (its Cold Wake)", () => {
    const giant = unitAt(view, FREEZE.giant);
    const moves = queryPlayerCommandsV7(view).filter(
      (command): command is Extract<CommandV7, { kind: "MOVE" }> =>
        command.kind === "MOVE" && command.unitId === giant.id,
    );
    const to = (at: CoordV7) => {
      const move = moves.find(
        (command) =>
          command.path.at(-1)?.x === at.x && command.path.at(-1)?.y === at.y,
      );
      if (move === undefined) throw new Error("no Move");
      return (coldWakeMovePreviewV7(view, move)?.targets ?? []).map(
        (unitId) => view.units.find((unit) => unit.id === unitId)?.at,
      );
    };
    expect(to(FREEZE.giantTo)).toEqual([FREEZE.giantPreyA, FREEZE.giantPreyB]);
    expect(to({ x: 1, y: 2 })).toEqual([]);
    // A Yeti's Move has no wake.
    const yeti = unitAt(view, FREEZE.yeti);
    const yetiMove = queryPlayerCommandsV7(view).find(
      (command): command is Extract<CommandV7, { kind: "MOVE" }> =>
        command.kind === "MOVE" && command.unitId === yeti.id,
    );
    if (yetiMove === undefined) throw new Error("no Yeti Move");
    expect(coldWakeMovePreviewV7(view, yetiMove)).toBeNull();
  });

  it("reaches the same ice with and without Glacier, and marks none of it (skating is plain movement, `pulp_wars-ecnj`)", () => {
    const ends = (view: PlayerViewV7) =>
      queryPlayerCommandsV7(view)
        .flatMap((command) =>
          command.kind === "MOVE" ? [command.path.at(-1) as CoordV7] : [],
        )
        .map((at) => `${String(at.x)},${String(at.y)}`)
        .sort();
    const all = humanView(frozenGlacierUiFixtureV7());
    // Glacier adds nothing: with Rime alone the same tiles are reached,
    // the first ice tile and never the second (a full point onto the ice
    // from the bare shore).
    const plain = humanView(
      frozenArenaV7({
        technologies: [["SHORECRAFT"], ["SHORECRAFT"]],
        units: [{ seat: 0, role: "FIGHTER", at: FROZEN_GLACIER_UI_V7.walker }],
        ice: FROZEN_GLACIER_UI_V7.ice.map((at) => ({ at })),
      }),
    );
    expect(ends(plain)).toEqual(ends(all));
    expect(ends(all)).not.toContain(
      `${String(FROZEN_GLACIER_UI_V7.glacierTile.x)},${String(FROZEN_GLACIER_UI_V7.glacierTile.y)}`,
    );
  });
});

describe("Ice Folk Help (section 13.3)", () => {
  it("states the rules in the spec's sentences, with no Chill left", () => {
    expect(ICE_FOLK_HELP_RULES_V7.map(([name]) => name)).toEqual([
      // The one Freeze effect (`pulp_wars-xv0t`, 7r133): what a freeze
      // does to a tile, then Frozen.
      "Freeze",
      "Frozen",
      "Shatter",
      "Brittle",
      "Snow",
      "Blizzard",
      "Cold Snap",
      // The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): her other action.
      "Snow Balm",
      // The Frost Giant's (its Cold Aura before); the Frost Bolt is gone.
      "Cold Wake",
      "Cold Blood",
      "Sweep and Wrecker",
      "Mountain-born",
      "Rockfall",
      // The Snow Golem and the Mammoth (`pulp_wars-3qtp`, 7r134): Boulders
      // became the Snowball.
      "Snowball",
      // The Ice Folk roster rework (`pulp_wars-s55m.4`): the Frost Wyrm's
      // Frost Breath replaced the Sabretooth's Slips past.
      "Frost Breath",
      "Stampede",
      "Deep Winter",
      // The ninth unit (`pulp_wars-w49.17`, 7r55): the Walrus, which keeps
      // it through the one Freeze effect (the user's design change).
      "Frostbite",
    ]);
    const rule = (name: string): string =>
      ICE_FOLK_HELP_RULES_V7.find(([entry]) => entry === name)?.[1] ?? "";
    expect(rule("Shatter")).toBe(
      `an Ice Folk blow from an adjacent tile that leaves a Frozen unit at ${SHATTER_HP_V7} HP or less kills it, with no blow back, no Grave, and no explosion.`,
    );
    expect(rule("Mountain-born")).toBe(
      `${label("FIGHTER")}s, ${label("CATAPULT")}s, and ${label("JUGGERNAUT")}s cross Mountains without Engineering and without stopping.`,
    );
    expect(rule("Deep Winter")).toContain(
      `Ice Folk units recover ${DEEP_WINTER_RECOVER_V7} in their own territory`,
    );
    expect(DEEP_WINTER_RADIUS_V7).toBe(2);
    expect(rule("Sweep and Wrecker")).toContain("at full damage");
    expect(rule("Snowball")).toContain("freezes the tile it hits");
    expect(rule("Frozen")).toContain("Snowball");
    expect(rule("Freeze")).toContain(
      "Freezing a tile turns water to ice and open land to Snow; an enemy on it is Frozen for a turn.",
    );
    expect(rule("Cold Wake")).not.toContain(label("GUARD"));
    expect(rule("Cold Wake")).toContain(label("JUGGERNAUT"));
    expect(rule("Frostbite")).toContain("is Frozen");
    expect(rule("Frozen")).toContain("Frostbite");
    expect(rule("Cold Snap")).toContain(label("CAPTAIN"));
    expect(rule("Blizzard")).not.toContain("Snow");
    expect(rule("Frozen")).toContain("It can be frozen again at once.");
    expect(rule("Stampede")).toContain(`takes ${STAMPEDE_DAMAGE_V7}`);
    // The Witch and the Wyrm (`pulp_wars-xt9c`, 7r140): the breath reaches
    // two tiles and freezes the square round its target.
    expect(rule("Frost Breath")).toBe(
      `a ${label("KNIGHT")} flies over any ground and over Shallow and Deep Water without Navigation; its attack reaches two tiles and freezes the target's tile and every tile around it, so every enemy there is Frozen, ships too.`,
    );
    expect(rule("Snow Balm")).toBe(
      `instead of a Cold Snap, an ${label("CAPTAIN")} can heal each of her own units around her by 4 and thaw it, as her action.`,
    );
    expect(rule("Frozen")).toContain(`a ${label("KNIGHT")}'s Frost Breath`);
    for (const [name, text] of ICE_FOLK_HELP_RULES_V7)
      expect(`${name} ${text}`).not.toMatch(
        /chill|frosted|thaw-immune|frost bolt|bolas/i,
      );
  });
});

describe("Ice Folk log lines (section 13.2)", () => {
  const apply = (
    state: GameStateV7,
    command: CommandV7,
  ): { readonly state: GameStateV7; readonly text: string | null } => {
    const result = applyCommandV7(state, state.humanPlayerId, command);
    if (!result.accepted) throw new Error(JSON.stringify(result.error));
    const events = projectEventsV7(
      state,
      result.state,
      state.humanPlayerId,
      result.events,
    ).events;
    return {
      state: result.state,
      text:
        iceFolkBoundaryNoticeV7(
          events,
          humanView(state),
          humanView(result.state),
        )?.text ?? null,
    };
  };
  const find = (
    view: PlayerViewV7,
    kind: CommandV7["kind"],
    from: CoordV7,
    target?: CoordV7,
  ): CommandV7 => {
    const unit = unitAt(view, from);
    const command = queryPlayerCommandsV7(view).find(
      (candidate) =>
        candidate.kind === kind &&
        "unitId" in candidate &&
        candidate.unitId === unit.id &&
        (target === undefined ||
          ("targetUnitId" in candidate &&
            candidate.targetUnitId === unitAt(view, target).id)),
    );
    if (command === undefined) throw new Error(`no ${kind}`);
    return command;
  };

  it("logs a Cold Snap, a Shatter and a Trample", () => {
    const state = iceFolkUiFixtureV7();
    const view = humanView(state);
    const snap = previewColdSnapV7(view, unitAt(view, AT.witch).id);
    const only = view.units.find(
      (unit) => unit.id === snap?.targets[0]?.unitId,
    );
    expect(apply(state, find(view, "COLD_SNAP", AT.witch)).text).toBe(
      snap?.targets.length === 1
        ? `Your ${label("CAPTAIN")}'s Cold Snap froze a ${only === undefined ? "unit" : effectiveRoleRuleV7(only.role, "ORIGINAL").label}`
        : `Your ${label("CAPTAIN")}'s Cold Snap froze ${snap?.targets.length ?? 0} units`,
    );
    expect(
      apply(state, find(view, "ATTACK", AT.yeti, AT.shatterTarget)).text,
    ).toBe(`Your ${label("FIGHTER")} shattered a Fighter`);
    expect(
      apply(state, find(view, "ATTACK", AT.mammoth, AT.sweepTarget)).text,
    ).toBe(`Your ${label("SWORDSMAN")} trampled Field Defense`);
  });

  it("logs a Cold Wake and a Stampede (Ice Folk Freeze)", () => {
    const state = iceFolkFreezeFixtureV7();
    const view = humanView(state);
    const giant = unitAt(view, FREEZE.giant);
    const move = queryPlayerCommandsV7(view).find(
      (command) =>
        command.kind === "MOVE" &&
        command.unitId === giant.id &&
        command.path.at(-1)?.x === FREEZE.giantTo.x &&
        command.path.at(-1)?.y === FREEZE.giantTo.y,
    );
    if (move === undefined) throw new Error("no Giant Move");
    expect(apply(state, move).text).toBe(
      `Your ${label("JUGGERNAUT")}'s Cold Wake froze 2 units`,
    );
    const mammoth = unitAt(view, FREEZE.mammoth);
    const charge = queryPlayerCommandsV7(view).find(
      (command) =>
        command.kind === "STAMPEDE" &&
        command.unitId === mammoth.id &&
        command.at.x === FREEZE.stampedeWest.x &&
        command.at.y === FREEZE.stampedeWest.y,
    );
    if (charge === undefined) throw new Error("no Stampede");
    expect(apply(state, charge).text).toBe(
      `Your ${label("SWORDSMAN")} stampeded: 2 units hit, 1 killed`,
    );
  });

  it("logs nothing in a match without an Ice Folk seat", () => {
    const state = martianUiFixtureV7();
    expect(
      iceFolkBoundaryNoticeV7([], humanView(state), humanView(state)),
    ).toBe(null);
  });

  it("explains the missing Field Defense of a Yeti", () => {
    const state = iceFolkUiFieldV7([
      { seat: 0, role: "FIGHTER", at: { x: 7, y: 7 } },
    ]);
    const view = humanView(state);
    expect(
      iceFolkFieldDefenseBlockedV7(view, unitAt(view, { x: 7, y: 7 }).id),
    ).toBe(true);
  });
});
