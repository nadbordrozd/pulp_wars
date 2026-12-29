# Saved matches and ruleset changes

How a match in progress is stored, and how it gets from one ruleset to the
next (`pulp_wars-ckkt.2`). A player of the Android app gets a new version on
their own and must find their match as they left it.

## When the ruleset id goes up

The whole procedure for a bump of `RULESET_7_ID`:

1. In `src/engine/v7/types.ts`, append the outgoing id to
   `PRIOR_RULESET_7_IDS` and raise `RULESET_7_ID`.
2. In `src/persistence/ruleset-steps-v7.ts`, add **one entry at the end of
   `RULESET_STEPS_V7`**, from the outgoing id to the new one:

   ```ts
   // Only numbers of the rules changed: prices, damage, a heal, an AI rule.
   { from: "pulp-wars-poc-7rN", to: "pulp-wars-poc-7rN+1", change: "STATE_UNCHANGED" },

   // The stored state looks different.
   {
     from: "pulp-wars-poc-7rN",
     to: "pulp-wars-poc-7rN+1",
     change: "STATE_CHANGED",
     migrate: (state) => ({ ...state, newList: [] }),
   },

   // No match can go on. The player loses theirs: only when nothing else works.
   { from: "pulp-wars-poc-7rN", to: "pulp-wars-poc-7rN+1", change: "INCOMPATIBLE" },
   ```

3. Run `npx vitest run tests/unit/ruleset-steps-v7.test.ts`. It fails while
   the entry is missing, and it opens the real saves of
   `tests/fixtures/saves/` under the new rules, so it also fails when
   `STATE_UNCHANGED` is wrong for them.
4. Record the bump in
   [section 1 of the current rules](../product/RULESET_7_CURRENT.md#1-identity-and-compatibility)
   and update the tests that pin the id.

**Leave alone:** the save keys (`SAVE_STORAGE_KEY_V7` no longer holds the
ruleset id, `LAST_RULESET_SAVE_STORAGE_KEY_V7` is history),
`OBSOLETE_SAVE_STORAGE_KEYS_V7` (it ends at `7r156` and is deleted at
startup), the steps that are already there, and `tests/fixtures/saves/`. A
search and replace of the old id must not touch any of them; tests say so
when it does.

### When the state has changed

The new version reads an old state with its own strict parser
(`parseGameStateV7`), which refuses an unknown field, a missing one, and a
value the rules do not allow. So `STATE_UNCHANGED` is wrong, and a `migrate`
is needed, when a bump

- adds, removes or renames a field, also one inside a unit, a city or a
  player;
- renames a role, technology, map type or other kind that states hold;
- changes a unit's **maximum HP**: it is stored in the unit and checked
  against the rule. Decide what a wounded unit keeps;
- tightens a limit that a stored number may now exceed;
- changes `MAP_GENERATION_REVISION_V7`, which the setup records. The map is
  already made, so the step writes the new name into
  `state.setup.mapGenerationRevision`.

`migrate` gets the stored state as plain JSON, its own copy, and returns the
next one. It must not import rules or helpers that a later bump could change:
write out the values it needs, since a step stays as it is for good. The
loader sets `rulesetId` in the state and its setup. A step may not change
`commandIndex`.

**Units are stored in three places:** `state.units`,
`state.giants.swallowed[].unit`, and `state.burrowed[].unit`. A step that
changes a unit handles all three.

### Missions

A mission in progress is an ordinary match and goes the same way. Raising a
mission's own `revision` does end the saves of that mission
([campaign, section 2.4](../product/CAMPAIGN.md#24-identity-saves-and-replays)),
so do not raise it because a ruleset changed the shape of every state: keep
the pinned hashes of `tests/unit/ruleset-v7-missions.test.ts` by leaving the
new field out of `missionStateHash`, as it does for earlier ones.

## What a save holds

One match, as JSON under `pulpWars.save.v7.match`
(`src/persistence/v7.ts`, at most 1.5 MiB):

| Field                                 | Content                                                              |
| ------------------------------------- | -------------------------------------------------------------------- |
| `format`, `version`, `rulesetId`      | `pulp-wars-save`, 7, the ruleset that wrote it                       |
| `setup`                               | The resolved setup                                                   |
| `state`, `randomState`, `stateHash`   | The complete board as it stands, with its hash                       |
| `acceptedCommands`, `commandIndex`    | The commands so far, and how many the match has had                  |
| `start` (only after a ruleset change) | The board the commands start from, and the ruleset changes behind it |
| `savedAt`                             | The time of writing                                                  |

The match resumes from `state`. The commands serve the exports and the
history check. Saves of `7r157` have the same fields without `start`, and a
match that never crossed a ruleset change is still written exactly so.

## How a match is carried over

`parseSaveV7` finds an older `rulesetId`, and

1. checks the save against itself: the fields, the setup, the PRNG, and the
   state's hash. A damaged save is `CORRUPT`; no step runs on it.
2. finds the route through `RULESET_STEPS_V7` and runs its steps in order.
3. reads the result as a state of the current rules, in full, with every
   invariant. If it does not fit, the save is `INCOMPATIBLE`.
4. makes a save of the current ruleset of it: the same `commandIndex`, no
   commands, and `start` with this board and one more entry in
   `rulesetChanges`.

The commands from before are dropped, because under the new rules they lead
to another board. From here on the new rules apply to everything, for all
players of the match.

Loading writes nothing. The main menu offers **Continue** and says that the
rules have changed. The old save is replaced by the first save after the next
command. If storage is full, that write fails, the old save stays, the match
goes on in memory and the player sees the usual save warning.

What relies on the start of a match:

| Thing                   | After a ruleset change                                                                                                                                                                                                     |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| History check, replays  | Start at `start.state`, and prove the match from there. Command numbers go on counting from the match's first.                                                                                                             |
| Safe log, debug bundle  | `history` has `replayableFromCommandIndex` (0 in an ordinary match) and `rulesetChanges`. What happened before that is not in them.                                                                                        |
| Score, end of the match | Read from the state, so complete.                                                                                                                                                                                          |
| Stars, campaign         | Awarded as always.                                                                                                                                                                                                         |
| Leaderboard             | The score can be sent. `version` names both ends: `pulp-wars-poc-7r157-7r158` ([LEADERBOARD.md](../LEADERBOARD.md)). A match that was already over when the rules changed keeps the old id, and is not sent a second time. |
| Restart                 | A new match of the same setup under the current rules.                                                                                                                                                                     |

## A save that cannot be opened

The menu shows one panel with the reason in plain words, and nothing is
deleted until the player presses **Delete save**:

| `reason`          | Cause                                                                                                                                                                     |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEWER_GAME`      | Written by a newer ruleset or save version (an older app, or a page still in the browser's cache). The player is asked to update or reload; the match is there afterwards |
| `OLDER_RULES`     | A step says `INCOMPATIBLE`, fails, or its result does not fit; or the ruleset is older than `7r157`                                                                       |
| `MISSION_CHANGED` | The mission has a new revision                                                                                                                                            |
| none, `CORRUPT`   | Damaged                                                                                                                                                                   |

## Where it is stored

`pulpWars.save.v7.match` never changes with the rules, so an older version of
the game finds a newer save and can say so. Up to `7r157` the key held the
ruleset. `pulpWars.save.v7r157.current` is still read; it is removed after
the first successful write to the new key, and by Delete save. When both
hold a match, because an old tab went on playing, the one saved last counts.

Stars, campaign progress, settings, sound, the tutorial and the leaderboard
name have keys of their own without a ruleset. No ruleset change and no
Delete save touches them.

## Online matches

They are not saved here, and every player needs the same rules: another
ruleset is still refused ([MULTIPLAYER.md](../MULTIPLAYER.md)).
