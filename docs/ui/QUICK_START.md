# Quick Start: New-Game Defaults

Beads `pulp_wars-2yc.54` (quick start) and `pulp_wars-2yc.65` (styled
pickers). A developer note: none of the numbers or formulas below appear in
the game. The player sees only the result (the map and its size under the
quick choices, and the values pre-filled under Custom game, called
Advanced settings before `pulp_wars-2yc.103`). Every number is a first
guess, meant to be tuned. The code is `src/render/quick-start-v7.ts` (pure,
unit-tested in `tests/unit/quick-start-v7.test.ts`); the map cycle and the
board size live in the engine since `pulp_wars-2yc.103`
(`src/engine/v7/game-kind.ts`, re-exported under the quick start's names).

## The screen

New game asks, in order:

1. **Game mode** (Domination or Perfection), remembered per browser as before.
2. **Your tribe** (the tribe grid).
3. **Opponents**, 1 to 8, a row of buttons.
4. **Difficulty**: Easy, Normal, Hard, Harder, Brutal, a row of buttons,
   remembered per browser (`pulpWars.ruleset7.quickStart.difficulty.v1`).
   One short line under it says what the chosen level does (Easy: "The AI
   is cautious and makes the odd mistake."; Normal: "The AI plays its best,
   with no head start."; the harder levels: more starting Coins). Easy
   (`pulp_wars-q6cc`) has no head start; see
   [Easy](#easy-pulp_wars-q6cc).

Under them one line names the map and its size ("Fjords · 14 × 14").
Then **Custom game** (closed by default, open or closed for the page
session) and the start button, **Start regular game** or **Start custom
game** (see [Regular and custom games](#regular-and-custom-games)).

Custom game holds every other option, pre-filled with what the quick
choices picked: Players (Alliances, AI head start), Map (Map, Size, the
village and Crowded line, the map's sentence, Curiosities, New map / Use
seed) and Factions (each opponent's faction). Editing one overrides the
quick default:

- **Size** set by hand stays as set (it still moves to the nearest legal
  size, with the "Size changed" note, when the opponents or the map make it
  illegal). Until then the size follows the map and the opponents, silently.
- **AI head start** set by hand stays as set until the Difficulty is
  changed, which sets it again from the difficulty.
- **Map**, **Alliances**, **Curiosities**, the seed and the opponents'
  factions are simply what the fields hold.

The quick defaults are fixed when a new game is prepared: when the page
opens and after every game started from this screen. Starting a game
unpins Size and AI head start, draws new opponents and moves the map cycle
on.

## Regular and custom games

Bead `pulp_wars-2yc.103` (the user: stars "should be available when you
play with the default settings but not when you play a custom game and
arbitrarily change settings"). Only a **regular** game earns tribe stars
([score and stars section 5.8](../product/RULESET_7_SCORE_AND_STARS.md#58-regular-and-custom-games)).

**The rule.** A game is regular when the player chose only the quick
choices, **Game mode** (Domination or Perfection), **Your tribe**,
**Opponents** and **Difficulty**, and everything under Custom game is the
default those choices give it:

- **Map**: the map of the cycle for this game (Fjords, Lakes, Pangea);
- **Size**: the quick size for that map and the opponents;
- **AI head start**: the difficulty's head start on that board;
- **Alliances**: Free-for-all; **Curiosities**: on;
- **New map** (a random seed), not Use seed;
- **Opponents' factions**: as drawn (picking your tribe in the grid, which
  moves an opponent off it, keeps the game regular).

Anything else is a **custom** game: another map (the Showcase included), a
size, head start, Alliances or Curiosities other than the default, Use
seed, or an opponent's faction chosen by hand. The comparison is by value
(`quickGameKindV7`): a Size set back to the quick size is regular again;
an opponent's faction chosen by hand stays custom (the default is a random
draw) until **Back to regular**. Opening Custom game changes nothing.

**On the screen.** The start button reads **Start regular game** or
**Start custom game** (also when it replaces a saved game; it read "Play"
and "Start new game" before). While the game is custom a small **No
stars** chip shows beside the Custom game button, open or closed. Inside
Custom game one line says "Any change here makes a custom game. No stars
in custom games.", followed while the game is custom by **Back to
regular**, which sets every option there back to its default (the quick
map and size, the difficulty's head start, Free-for-all, Curiosities, New
map, newly drawn opponents) and keeps the quick choices. The star rules
behind the info button end with "Only regular games earn stars: change
nothing under Custom game."

**Recorded.** The launched setup carries `gameKind: "REGULAR"` or
`"CUSTOM"`; Play again keeps it (the same setup). Alliances, Curiosities
and Use seed stay as set for the next game, as before, so a custom game
stays custom (the chip says so) until they are set back.

## Defaults that are not asked

- **Alliances**: Free-for-all.
- **Curiosities**: on.
- **Map seed**: a new random map.
- **Opponents' factions**: every faction but the player's, in a random
  order (`randomOpponentFactionsV7`, a Fisher-Yates shuffle). Seat 1 plays
  the first of them, and so on; picking an opponent's tribe in the grid
  moves that opponent to a free one, as before. Tests inject the draw
  (`randomDraw`; `() => 0` keeps the registration order).
- **Map**: the cycle **Fjords → Lakes → Pangea → Fjords…**, one step per
  game started. A first visit starts on Fjords, the default since
  `pulp_wars-muq2` (`7r147`; Continents left the cycle then and stays a
  choice of Custom game). The last map of the cycle started is remembered per
  browser (`pulpWars.ruleset7.quickStart.lastMap.v1`), and in the page when
  storage is blocked; a remembered Continents counts as none. A game started on another map (chosen under Custom game) does not
  move the cycle. Online play shares the memory (`pulp_wars-8l9z`,
  docs/MULTIPLAYER.md section 10.2): a new hosted lobby defaults to the
  next map of the cycle, and an online match started on a map of the
  cycle moves it on, so the new-game screen opening afterwards shows the
  map after it (a map chosen under Custom game stays). Restart and Play
  again replay the same setup and do not move the cycle.

## Board size

For the map type and the players (`opponents + 1`), among the sizes the
engine allows (`allowedBoardSizesV7`) and **at most 20 × 20** (performance;
25 × 25 stays available under Custom game), take the smallest size that

- gives every player at least **L** land tiles (`landTileCountV7(size) /
players ≥ L`), and
- is not Crowded (`crowdedBoardV7`);

otherwise the largest allowed size up to 20 × 20.

| Map type   | L (land tiles per player) |
| ---------- | ------------------------- |
| Fjords     | 29                        |
| Pangea     | 35                        |
| Continents | 28                        |
| Lakes      | 35                        |
| Other      | 35                        |

Continents asks for 28 so that one opponent keeps the long-standing
11 × 11 board (56 land tiles since the natural water of `7r87`,
`pulp_wars-ykw.8`; it asked 34 of 68 before, and 28 of 56 picks the same
size for every count of opponents: the wider sea is crossed by boat, not
lost room). Fjords ask 29, one tile more than half their 11 × 11 land (56),
so that one opponent plays 14 × 14 (`pulp_wars-muq2`): the 11 × 11 board has
room for two straight inlets only and looks the same every game. Every other
opponent count gets the size 28 would give, and 11 × 11 stays selectable
under Custom game. With today's land counts this gives:

| Opponents  | 1       | 2       | 3       | 4       | 5       | 6 to 8  |
| ---------- | ------- | ------- | ------- | ------- | ------- | ------- |
| Fjords     | 14 × 14 | 14 × 14 | 16 × 16 | 20 × 20 | 20 × 20 | 20 × 20 |
| Continents | 11 × 11 | 14 × 14 | 16 × 16 | 20 × 20 | 20 × 20 | 20 × 20 |
| Lakes      | 11 × 11 | 14 × 14 | 14 × 14 | 16 × 16 | 20 × 20 | 20 × 20 |
| Pangea     | 11 × 11 | 14 × 14 | 16 × 16 | 16 × 16 | 20 × 20 | 20 × 20 |

## Easy (`pulp_wars-q6cc`)

The user: "let's also add easy mode where the AI is slightly dumber or
specifically less aggressive". Easy is the level below Normal. It has no
head start; instead every AI seat plays the cautious Easy personality
(`src/ai/v7-personality.ts`,
[NORMAL_AI.md, Easy mode](../architecture/NORMAL_AI.md#easy-mode-pulp_wars-q6cc)):
it marches on no enemy city before round 10, needs 40% more weight to
commit an attack, sends larger waves, does not focus fire, pulls wounded
units out of fights and takes only exchanges that come out ahead away from
home, and now and then (15% of decisions) plays its second-best choice. It
defends its own cities as Normal does. The setup names it
(`aiDifficulty: "EASY"`); a head start set by hand under Custom game
launches as Normal. An Easy game is a regular game and earns at most 1 star,
like Normal (never the glow), and is never offered to the leaderboard.

The campaign briefing has the same choice, Normal or Easy, remembered per
browser (`pulpWars.campaign.difficulty.v1`); see
[CAMPAIGN.md section 5](../product/CAMPAIGN.md#5-ui-flow).

## Difficulty: the AI head start

Normal is the game as balanced: no head start. Each harder level has a base head
start, scaled by how much land each player has, because a head start counts
for more where players meet early:

```text
raw   = base × (land tiles / players) / 40   (33 on Fjords and Continents)
        on Fjords the factor after base is capped at 1
coins = the offered amount (5, 10 or 20) nearest to raw by ratio,
        never below 5; Normal is always 0
```

| Difficulty | Base (Coins at 40 land tiles per player) |
| ---------- | ---------------------------------------- |
| Easy       | 0                                        |
| Normal     | 0                                        |
| Hard       | 5                                        |
| Harder     | 10                                       |
| Brutal     | 20                                       |

"Nearest by ratio" means the amount whose ratio to `raw` is closest to 1
(the boundaries are about 7.1 between 5 and 10 and about 14.1 between 10
and 20). The result never decreases with the difficulty or with the land
per player.

The Continents reference is 33, the 40 scaled to its 46% land since `7r87`
(56% before), so every Continents board keeps the head start it had. Fjords
take the same reference (`pulp_wars-muq2`), but a roomy Fjords board never
raises a head start above the base (`pulp_wars-z6tw`, `7r148`): one opponent
on 14 × 14 (52 land tiles each) gets +5, +10 and +20 for Hard, Harder and
Brutal, as every other opponent count does (it got +10, +20 and +20, so
Harder and Brutal played alike).

On the quick boards (24 to 55 land tiles per player, 20 to 37 on
Continents) this is +5, +10 and +20 almost everywhere. The exception is
seven or eight opponents on Continents 20 × 20 (20 to 23 land tiles each:
+5, +5 and +10). A board chosen larger under Custom game raises it on every
map type but Fjords: one opponent on Pangea 20 × 20 (144 land tiles each) is
+20 even on Hard. The Showcase never has a head start.

**Stars** (`pulp_wars-2yc.69`). The difficulty also caps the tribe stars a
win can earn: Easy and Normal 1, Hard and Harder 2, Brutal 3
([score and stars section 5](../product/RULESET_7_SCORE_AND_STARS.md#5-stars)).
The launched setup names it in `aiDifficulty` when the head start is the
one the difficulty gives on that board; a head start set by hand under
Custom game launches as `NORMAL`, and the stars read its level back from the
head start (the hardest level whose head start it reaches); since
`pulp_wars-2yc.103` such a game is custom and earns no stars unless the
head start is the difficulty's own. The base head
starts and their scaling live in the engine
(`src/engine/v7/difficulty.ts`), which the quick start re-exports.

## Pickers (`pulp_wars-2yc.65`)

The menus (new game, campaign briefing, Settings on the front screens and in
a match) have no native dropdown. Each choice is a picker
(`src/render/dom/picker-v7.ts`) over a hidden `<select>` that keeps the
value, so form code and tests still read and set `select.value` and hear
`change`:

- **List**: a button in the Control recipe (`role="combobox"`, the current
  value and a caret) that opens a list under it (`role="listbox"`), above it
  when there is no room below. Focus stays on the button; the active option
  is its `aria-activedescendant`. Arrow keys, Home, End, Page Up/Down and a
  first letter move; Enter or Space picks; Escape closes (a closed picker
  leaves Escape to the screen); Tab moves on and closes; a press outside
  closes. Disabled options are skipped and refused. Options are 44 CSS px
  tall and the list scrolls inside itself, at most 22rem wide and never
  wider than the window.
- **Segmented**: a framed row of buttons, the chosen one pressed
  (`aria-pressed`), for short lists: Opponents, Difficulty, Alliances,
  Motion and Animation speed.

Which list is open is kept per document, so a redraw (the match's Settings
are reconciled in place) draws it open again.
