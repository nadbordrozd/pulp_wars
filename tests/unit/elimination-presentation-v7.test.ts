import { describe, expect, it } from "vitest";
import {
  createPlayableGameV7,
  missionByIdV7,
  missionMatchSetupV7,
  viewForV7,
  type CityId,
  type FactionIdV7,
  type PlayerEventV7,
  type PlayerId,
  type PlayerViewV7,
} from "../../src/engine/index";
import { eliminationBannersV7 } from "../../src/render/elimination-presentation-v7";

/**
 * The elimination message (`pulp_wars-8l9z`): who is out and, when the
 * envelope's public capture says so, by whom. Hand-built events on the
 * hidden fixture `TEST_WAVES` (you the Humans, the Undead your ally, the
 * Goblins the enemy); no match is played.
 */

function view(): PlayerViewV7 {
  const mission = missionByIdV7("TEST_WAVES");
  if (mission === null) throw new Error("TEST_WAVES is not registered");
  const setup = missionMatchSetupV7(mission, "ORIGINAL");
  if (setup === null) throw new Error("no setup");
  const created = createPlayableGameV7(setup);
  if (!created.ok) throw new Error(created.error.code);
  return viewForV7(created.state, created.state.humanPlayerId);
}

function idOf(of: PlayerViewV7, faction: FactionIdV7): PlayerId {
  const player = of.players.find((entry) => entry.faction === faction);
  if (player === undefined) throw new Error(`no ${faction}`);
  return player.id;
}

const out = (playerId: PlayerId): PlayerEventV7 => ({
  kind: "PLAYER_ELIMINATED",
  playerId,
});
const captured = (from: PlayerId, to: PlayerId): PlayerEventV7 => ({
  kind: "CITY_CAPTURED",
  cityId: 9 as CityId,
  from,
  to,
});

describe("the elimination message", () => {
  const after = view();
  const you = after.viewer.id;
  const undead = idOf(after, "UNDEAD");
  const goblins = idOf(after, "GOBLIN");

  it("names you as the eliminator", () => {
    const banners = eliminationBannersV7(after, [
      captured(goblins, you),
      out(goblins),
    ]);
    expect(banners).toHaveLength(1);
    expect(banners[0]).toMatchObject({
      kind: "ELIMINATION",
      side: "ENEMY",
      playerId: goblins,
      faction: "GOBLIN",
      title: "",
      text: "You eliminated the Goblins.",
      line: null,
      cells: [],
    });
  });

  it("names another player as the eliminator", () => {
    expect(
      eliminationBannersV7(after, [
        captured(goblins, undead),
        out(goblins),
      ]).map((banner) => banner.text),
    ).toEqual(["The Undead eliminated the Goblins."]);
    const ally = eliminationBannersV7(after, [
      captured(undead, goblins),
      out(undead),
    ]);
    expect(ally.map((banner) => [banner.side, banner.text])).toEqual([
      ["ALLY", "The Goblins eliminated the Undead."],
    ]);
  });

  it("says only who is out when no capture names the eliminator", () => {
    expect(
      eliminationBannersV7(after, [
        // A capture of someone else's city names nobody.
        captured(undead, you),
        out(goblins),
      ]).map((banner) => banner.text),
    ).toEqual(["The Goblins are out."]);
    expect(
      eliminationBannersV7(after, [out(you)]).map((banner) => banner.text),
    ).toEqual(["You are out."]);
  });

  it("uses online names where the match has them", () => {
    const names = new Map<number, string>([
      [undead, "Bob"],
      [goblins, "AI 1"],
    ]);
    const onlineName = (playerId: number) => names.get(playerId) ?? null;
    expect(
      eliminationBannersV7(after, [captured(goblins, undead), out(goblins)], {
        onlineName,
      }).map((banner) => banner.text),
    ).toEqual(["Bob eliminated AI 1."]);
    expect(
      eliminationBannersV7(after, [captured(undead, you), out(undead)], {
        onlineName,
      }).map((banner) => banner.text),
    ).toEqual(["You eliminated Bob."]);
    expect(
      eliminationBannersV7(after, [out(goblins)], { onlineName }).map(
        (banner) => banner.text,
      ),
    ).toEqual(["AI 1 is out."]);
  });

  it("shows nothing when the same boundary ends the match", () => {
    expect(
      eliminationBannersV7(after, [
        captured(goblins, you),
        out(goblins),
        {
          kind: "MATCH_ENDED",
          outcome: { kind: "VICTORY", winnerId: you },
        },
      ]),
    ).toEqual([]);
  });

  it("can leave out the viewer's own elimination", () => {
    expect(
      eliminationBannersV7(after, [captured(you, goblins), out(you)], {
        skipViewer: true,
      }),
    ).toEqual([]);
  });

  it("shows nothing for a boundary without an elimination", () => {
    expect(eliminationBannersV7(after, [captured(goblins, you)])).toEqual([]);
  });
});
