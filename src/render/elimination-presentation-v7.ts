import type { PlayerEventV7, PlayerViewV7 } from "../engine/index";
import { playerObjectV7, playerSubjectV7 } from "./player-names-v7";
import { waveSideV7, type WaveBannerV7 } from "./reinforcement-presentation-v7";

/**
 * The elimination message (`pulp_wars-8l9z`): whenever a player is
 * eliminated, by the viewer, by another player or otherwise, a short
 * banner in the reinforcement banner's style and queue names who is out
 * and, when known, by whom: "You eliminated the Goblins.", "The Undead
 * eliminated the Goblins.", "The Goblins are out.". Online a seat is named
 * by its online name ("Bob eliminated AI 1.", "Bob is out.").
 *
 * It reads only public events: `PLAYER_ELIMINATED` and `CITY_CAPTURED` are
 * projected to every viewer, and the eliminator is the captor of the
 * eliminated player's city in the same envelope (an elimination always
 * follows a capture). A boundary that also ends the match shows none: the
 * end screen says it.
 */

export interface EliminationBannerOptionsV7 {
  /**
   * An online seat's name ("Bob", "AI 1") by player ID, or null where the
   * match names players by tribe.
   */
  readonly onlineName?: (playerId: number) => string | null;
  /**
   * Leave out the viewer's own elimination (online, where the "You're out"
   * dialog already says it).
   */
  readonly skipViewer?: boolean;
}

/** The banners of the eliminations in one boundary, in event order. */
export function eliminationBannersV7(
  after: PlayerViewV7,
  events: readonly PlayerEventV7[],
  options: EliminationBannerOptionsV7 = {},
): readonly WaveBannerV7[] {
  if (events.some((event) => event.kind === "MATCH_ENDED")) return [];
  const online = (playerId: number): string | null => {
    if (playerId === after.viewer.id) return null;
    const name = options.onlineName?.(playerId) ?? null;
    return name === null || name === "" ? null : name;
  };
  const subject = (playerId: number): string =>
    online(playerId) ?? playerSubjectV7(after, playerId);
  const object = (playerId: number): string =>
    online(playerId) ?? playerObjectV7(after, playerId);
  const banners: WaveBannerV7[] = [];
  for (const event of events) {
    if (event.kind !== "PLAYER_ELIMINATED") continue;
    const out = event.playerId;
    if (options.skipViewer === true && out === after.viewer.id) continue;
    const player = after.players.find((entry) => entry.id === out);
    if (player === undefined) continue;
    const capture = events.find(
      (candidate) =>
        candidate.kind === "CITY_CAPTURED" &&
        candidate.from === out &&
        candidate.to !== out,
    );
    const by = capture?.kind === "CITY_CAPTURED" ? capture.to : null;
    const text =
      by !== null
        ? `${subject(by)} eliminated ${object(out)}.`
        : out === after.viewer.id
          ? "You are out."
          : online(out) !== null
            ? `${subject(out)} is out.`
            : `${subject(out)} are out.`;
    banners.push({
      kind: "ELIMINATION",
      side: waveSideV7(after, out),
      playerId: out,
      faction: player.faction,
      title: "",
      text,
      line: null,
      cells: [],
    });
  }
  return banners;
}
