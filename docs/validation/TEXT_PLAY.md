# Text-mode play

`npm run play:text` lets an agent play one seat of a Ruleset 7 match in text,
turn by turn, against the Normal AI (`pulp_wars-w49.1`). It exists for hand
playtests of balance and economy: the player sees what a browser player sees
and nothing else.

- One command per process invocation; the match lives in a session file.
- Everything printed before `debrief` comes from the playing seat's
  `PlayerViewV7`, the public queries over it (`queryPlayerCommandsV7`,
  `queryCombatPreviewV7`, `previewEconomicV7`, `queryTechnologyTreeV7`, and
  the other public previews), and the events `projectEventsV7` projects for
  that seat.
- The AI seats play as in the browser's normal match: the Normal policy on
  the AI seat's own view, the per-turn command cap, and a command the public
  query offers. The harness changes no rule, no policy, and no identity.
- It is deterministic: the same setup and the same ids give the same text.
- There is no undo.

The code is `scripts/play-text-v7.ts` (the `play:text` script); the test is
`tests/scripts/play-text-v7.test.ts`.

**Without `npm` on PATH** (an agent's sandbox shell often has neither `npm`
nor `node`), use the checked-in wrapper `scripts/play-text`, which takes the
same commands from any working directory:

```bash
scripts/play-text view --session S.json
```

It uses `node` from PATH, or else the pinned Node under
`~/.local/pulp-wars-tools/node-v*/bin`. The equivalent by hand is to put
that directory first on PATH, for example
`PATH=/Users/nadbor/.local/pulp-wars-tools/node-v24.21.0-darwin-arm64/bin:$PATH`.

## Commands

```bash
npm run --silent play:text -- new --session S.json --map dry-land --size 11 --seed 7 --factions original,goblin --seat 0
npm run --silent play:text -- view --session S.json
npm run --silent play:text -- tech --session S.json
npm run --silent play:text -- options --session S.json
npm run --silent play:text -- do --session S.json r.HUNTING u2.m.9,3 c1.t.FIGHTER
npm run --silent play:text -- end --session S.json
npm run --silent play:text -- do --session S.json u2.a.u31 u5.m.9,4 --end
npm run --silent play:text -- log --session S.json
npm run --silent play:text -- debrief --session S.json --out debrief.txt
```

The faction you play is the first of `--factions`; the others are Normal
AI seats. The four pairings of the Human tuning on a dry-land map:

```bash
# You play the Humans against Goblins, then against Undead.
npm run --silent play:text -- new --session hg.json --map dry-land --size 11 --seed 7 --factions original,goblin
npm run --silent play:text -- new --session hu.json --map dry-land --size 11 --seed 7 --factions original,undead
# You play the Goblins or the Undead against the Human AI.
npm run --silent play:text -- new --session gh.json --map dry-land --size 11 --seed 7 --factions goblin,original
npm run --silent play:text -- new --session uh.json --map dry-land --size 11 --seed 7 --factions undead,original
```

`--silent` keeps npm's own two header lines out of the output. An invocation
takes about half a second (most of it starting `tsx`); `end` takes longer
with many AI seats.

| Command   | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `new`     | Creates the match and the session file. `--map` is `dry-land` (default), `pangea`, `continents`, `archipelago`, or `lakes`; `--size` defaults to the automatic size for the seat count; `--factions` lists one faction per seat, yours first (2 to 8; `human` means `original`, `ice` means `ice_folk`; a faction may repeat, so `original,original` is a mirror against the Human AI); `--curiosities on\|off` (default on); `--mode domination\|perfection` (default domination; Perfection ends after round 30 and the highest score wins); `--ai-head-start 0\|5\|10\|20` (default 0; the extra starting Coins of every AI seat); `--ai-mode rival\|cooperative` (default rival; cooperative allies every AI seat against you, the browser's "AIs allied", `pulp_wars-g01v`); `--overwrite` replaces an existing file. AI seats ahead of you in the turn order move first. Prints the opening view. |
| `lab`     | Starts a staged position instead of a generated match: `lab --session S.json LAB_SIEGE` (or `LAB_BACKLINE`, `LAB_LATE`; `--overwrite` as for `new`). You play the Human seat against the Normal AI and move first (in `LAB_GOBLIN_MID` you play the Goblins, in `LAB_UNDEAD_MID` the Undead, in `LAB_MARTIAN_MID` the Martians, in `LAB_DINOSAUR_MID` the Dinosaurs, in `LAB_ICE_FOLK_MID` the Ice Folk, in `LAB_DWARF_MID` the Dwarves). `lab` alone lists the labs. See [Labs](#labs).                                                                                                                                                                                                                                                                                                                                                                                                                |
| `view`    | Header (state number, mode, round ("of 30" in Perfection), your score, coins, income, players in turn order with their scores, your score breakdown, the outcome and star grade at the end, a pending choice), the map, your cities, your units, visible other units, known other cities, technologies, achievements, and how many commands are offered. `--full` adds the whole legend, stat modifiers, abilities, building outputs, and trade.                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `tech`    | The technology tree: tier, state, cost now, prerequisites, and what each technology unlocks (units with their stats and cost, commands with cost and population, passive effects).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `options` | The offered commands with ids and previews. Without a filter, moves are listed as destinations only, and many offers of one kind (Roads, Monuments, the hires of a Market) are one line with the count, the id pattern, and the tiles. `--unit u12`, `--city c1`, `--tile 4,5` narrow it and describe every command; `--all` describes everything.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `do`      | Applies the given ids in order. Each is checked against the offered commands and then applied by the engine. It stops at the first rejected id, prints the reason and the ids it did not execute, and exits with code 1; the commands before it stay applied. With `--end` it then ends the turn, only if every id was applied and the turn can end (otherwise it prints `TURN NOT ENDED` and exits with code 1).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `end`     | Ends your turn; the AI seats play; prints what your seat observed, then the header of your new turn, or the outcome. It is refused right after a `do` that stopped at a rejected id (see below); `--force` ends the turn anyway.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `log`     | Your own timeline: one row per turn (coins, income, cities and levels, units by kind, technology count) with the milestones of that round. `--round N` adds what you observed while the other seats played.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `debrief` | After the game only. Replays the command log with full information and writes, per seat and round, the economy, cities, armies, technology, training, attacks, kills, losses, and the score breakdown at the end of the seat's turn, then each seat's final score (`--out FILE`; a `.json` name writes JSON). It refuses an unfinished match unless `--reveal-hidden` is passed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `verify`  | Replays the command log from the setup and compares the state hash.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `help`    | The command list.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

`do` and `end` accept `--at N`: the command is refused unless the session is
at state `#N`, the number in every header. Use it when you are not sure the
session is where you last saw it.

**Ending a turn safely.** A `do` list stops at the first rejected id, and a
shell line such as `do a b c; end` would still run the `end` and lose the
rest of the turn. Two guards prevent that:

- `do a b c --end` ends the turn only when `a`, `b`, and `c` were all
  applied. This is the form to use when the ids are the whole turn.
- A plain `end` issued right after a `do` that stopped at a rejected id is
  refused: `ERROR: turn NOT ended: your last do stopped at the rejected id
u5.m.9,9 and did not execute u7.a.u31. …`. Issue another `do` (any `do`
  clears the guard, whatever it does), or pass `end --force` to end the
  turn as it stands. `view`, `options`, `tech`, and `log` do not clear it.

## Coordinates and the map

Coordinates are `x,y`. `0,0` is the top-left corner, `x` grows to the right
and `y` downwards. Distance is the larger of the two differences, so a unit
has eight neighbours.

A map cell has seven characters: terrain, feature, mark, territory owner,
and a three-character unit code.

```text
      x8      x9
y2   |.C-00Fi|fa-0---|
```

`.C-00Fi` is grass (`.`), your capital (`C`), no mark (`-`), territory of
seat 0 (`0`), and a Fighter of seat 0 (`0Fi`). `fa-0---` is forest with game
in seat 0's territory and no unit. `view` prints the legend of the cell and
of the feature letters under the map; `view --full` prints the whole legend
(terrain, marks, and unit codes too).
Unit codes are mechanical roles (`Gd` is the Guard role, which the Undead
call a Zombie); the unit lists give the faction's own name.

**The ninth unit and the technology names (`pulp-wars-poc-7r55`,
[its record](../product/RULESET_7_NINTH_UNIT.md)).**

- **Technologies.** Commands, ids, and this document use the technology
  ID (`r.DRILL`, `DRILL`). Wherever the name the player sees differs from
  the ID, `tech`, `options`, `view`, the log, and `debrief` print the ID
  and then the name in quotes: `DRILL "Crafting"`, `METALLURGY "Armoury"`,
  `SAWMILLING "Liches"` for an Undead seat. Eight shared names changed
  (Crafting, which was Garrison at `7r55`, Leadership, Land Grants, Pathfinding, Armoury, Sailing,
  Shipbuilding, Boarding) and a faction names several nodes after its own
  building or unit.
- **The heavy line unit** is the role `SWORDSMAN` for every faction and
  needs `METALLURGY`. Its map code is `Ch` (the Human Champion, the
  Swordsman until `7r55`), and a faction with its own code prints a legend
  line: `Wi` wight, `Og` ogre, `ST` shock trooper, `Jb` jawbreaker, `Tc`
  triceratops, `Mm` mammoth, `Tk` steam tank.
- **Three roles have a new unit:** the Dinosaur `CATAPULT` is the
  Stegosaurus (`Sg`), the Ice Folk `GUARD` the Walrus (`Wr`; the Walrus,
  `Ox`, before `pulp_wars-s55m.4`), and the
  Dwarf `KNIGHT` the Whirligig (`Wh`). A Triceratops is `[SWORDSMAN]` in a
  unit line, a Mammoth too, and a Steam Tank too. The Ice Folk `KNIGHT`
  is the Frost Wyrm (`Fw`, a flyer; `pulp_wars-s55m.4`).
- **Previews.** An attack on a Shielded Shock Trooper from the next tile
  says what the attacker takes from the Shock Field; a Stegosaurus's shot
  says the target is Cracked (1 less Defense this turn); an attack on a
  Walrus says the attacker is Frozen; a Whirligig's unit line says how
  many of its three attacks remain, and a unit it has attacked this turn
  is no longer offered as its target.
- **A Wight's marked Grave** (since the Undead hand pass, `pulp_wars-w49.20`;
  before it the harness printed nothing for one). The map cell has the
  mark `w` where a plain Grave has `x`. Under the map, after `graves:`,
  `view` lists the marked ones with their seat and what stands on each:
  `Wight's Graves (a Wight returns with 7 HP at its owner's turn start
unless a unit stands there): 6,1(S0, under u70(S1 Guard)) 7,2(S0, free)`.
  A tile's description (a Move line, `options --tile`) names it: `WIGHT'S
GRAVE of S1 (a Wight returns here with 7 HP at the start of S1's turn)`,
  and a plain Grave reads `grave`. The return itself prints as
  `WIGHT_RISEN playerId=S0 unitId=u87(S0 Wight) at=7,2 hp=7` at the start
  of the owner's turn.
- **Labs.** Every Human seat that fields Champions owns Metallurgy; in the
  four labs in which you play another faction your seat owns Engineering
  and Metallurgy too (twelve technologies), so its heavy can be produced.
  The lab table below was written before `7r55`: read "Champion" for
  "Swordsman", 17 technologies for `LAB_LATE`'s 16, 67 Coins for the
  player's 63 in the breakthrough labs (the Goblin and Undead attackers
  are 1.87 times that, not twice), and 80 Coins for the Human side's 77 in
  the middle-game labs.

**The Industry reshuffle (`pulp-wars-poc-7r56`,
[its record](../product/RULESET_7_INDUSTRY_RESHUFFLE.md)).**

- **The tree.** `tech` lists the Workshop (`cmd BUILD_WORKSHOP`) at the
  root, `DRILL "Crafting"`, with Reveal Ore and the Spoils, and no unit
  there; the defender of your faction (the `GUARD` role: Guard, Zombie, Orc
  Brute, Ankylosaurus Egg, Shield Projector, Walrus, Steam Mole,
  Marshmallow) is listed at `FORTIFICATION` (printed with its faction
  name, `FORTIFICATION "Nesting"`, `"Force Fields"`, `"Deep Winter"`,
  `"Dig In"`, `"Home Sweet Home"`). `ENGINEERING` lists Mountains, the
  Mine, and Redevelop. A city's train line offers the defender only with
  Fortification (`r.DRILL` and then `r.FORTIFICATION`: 5 and 7 Coins with
  one city, the first technology of a match free).
- **The Workshop** is offered on a tile of your land next to one of your
  Farms, Lumber Camps, or Mines once you own the root (`t.<x>,<y>.
build_workshop`, 4 Coins); on a Mountain it still needs Engineering.
- **Labs.** A seat that fields its defender owns Fortification. In the
  four labs in which you play another faction both seats own it
  (thirteen technologies for you, twelve for the Humans; revision 3), so:
  in `LAB_MARTIAN_MID` you own Force Fields from the first turn (units
  next to a Shield Projector start at Shield 4); in `LAB_DINOSAUR_MID`
  you own Nesting (eight free unit slots, not three, and the T-Rex Egg
  has 10 HP); in `LAB_GOBLIN_MID` and `LAB_UNDEAD_MID` both sides can
  build Field Defense. `LAB_BACKLINE` and the three breakthrough labs are
  at revision 4 (the AI seat owns Fortification); `LAB_SIEGE` and
  `LAB_LATE` are unchanged. The lab table below was written before
  these revisions.

**Step two of the Martian pass (`pulp-wars-poc-7r58`,
[its record](../product/RULESET_7_TUNING_MARTIAN.md#14-step-two)).**

- **City Walls hold.** A Saucer's `uN.tractor.uM` is not offered against a
  unit that stands on its own city center with City Walls (`WALLS` in the
  city's line under `KNOWN OTHER CITIES`); a Mothership's is. A unit beside
  the center, or on a center without Walls, is pulled as before.
- **The Shock Trooper's line.** Its `tech`, train, and unit lines end with
  `Shock Field: while it has Shield, a unit that attacks it from the next
tile takes 3` (they listed it with `abilities CAPTURE` and nothing else).

`???????` is an unexplored tile. The game has no re-fog: once a tile is
explored, you see every unit on it for the rest of the match. A unit on an
unexplored tile, and a city whose center is unexplored, never appear in any
output before `debrief`.

## Missions

`mission` starts a registered mission (`pulp_wars-v642.1`,
[the campaign design](../product/CAMPAIGN.md)); you play seat 0, which moves
first, and every other seat is the Normal AI under the mission's directives.

```bash
# The list: every registered mission with its size, seats, and objective.
npm run --silent play:text -- mission --session S.json
# Start one. --faction picks among seat 0's choices (TEST_GROUNDS: original or goblin).
npm run --silent play:text -- mission --session m2.json HUMAN_2
npm run --silent play:text -- mission --session g.json TEST_GROUNDS --faction goblin
```

A campaign mission prints its briefing, the Objective line as the game
words it, and its hints. Every view of a mission then has, under the
players line:

```text
OBJECTIVE: own GATE @10,6 (eliminating every enemy also wins) | LOSE if you are eliminated
CLOCK: you lose when round 4 ends | rounds left 4 (this one counts)
STARS: 1 for the win, +1 win by round 12 (so far yes), +1 own every city you started with (so far yes)
REINFORCEMENTS (yours): round 3: Guard
```

- `OBJECTIVE` names the places and units of the objective by their tag,
  with the tile of a place and, for a unit you can see, its id, tile, and
  Hit Points (an escort also shows its steps to go); then everything that
  loses the mission.
- `CLOCK` appears with a deadline or a number of rounds to survive. The
  round counts when its last seat ends its turn.
- `STARS` lists the secondary goals and whether each holds now.
- `REINFORCEMENTS (yours)` lists your own waves still to come (the enemy's are
  not announced). A wave arrives at its
  seat's Start Turn of that round and is reported in the turn report.

When the objective ends the match, the outcome line says why:
`OUTCOME: VICTORY in round 11: the objective is captured`.

Hand-playing a mission is how it is tuned: play it as a competent but not
perfect player, keep the transcript, and record the seed, the rounds, and
what nearly went wrong in the campaign design (section 11).

## Labs

Six staged positions for the Human tuning. The first three
([round 4](../product/RULESET_7_TUNING_HUMAN.md#119-the-labs); `LAB_BACKLINE`
and `LAB_LATE` are at revision 3 since the ninth unit, `7r55`; revision 2
since [round 5](../product/RULESET_7_TUNING_HUMAN.md#12-round-5), with Swordsmen) are each a
hidden mirror mission (`src/engine/v7/missions/lab-human.ts`); the three
breakthrough labs of
[round 6](../product/RULESET_7_TUNING_HUMAN.md#132-the-bar-numbers-against-a-prepared-line)
(`src/engine/v7/missions/lab-breakthrough.ts`) are not mirrors: you are
Human and hold a line, and the AI attacks it as a Human, a Goblin, or an
Undead seat; `LAB_GOBLIN_MID`, `LAB_UNDEAD_MID`, `LAB_MARTIAN_MID`, and
`LAB_DINOSAUR_MID` (`lab-goblin.ts`, `lab-undead.ts`, `lab-martian.ts`,
`lab-dinosaur.ts`) are four in which you play another faction, and
`LAB_ICE_FOLK_MID` (`lab-ice-folk.ts`) is the fifth, `LAB_DWARF_MID`
(`lab-dwarf.ts`) the sixth, and `LAB_CULT_MID` (`lab-cult.ts`) the seventh
(built and checked; nobody has played it). Each is an
ordinary match from a fixed start: every command, `verify`, and `debrief`
work as in a generated match.

| Lab                       | Position                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `LAB_SIEGE`               | 11 x 11. The AI's walled level-4 capital with a Guard on the center, three Guards in front (Forest cover, a Field Defense), a Marksman and two Catapults behind, and a Mountain touching the screen; the AI holds its formation. You have 6 units, 60 Coins, and the prerequisites of Sawmilling, Chivalry, Explosives, and Fieldcraft.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `LAB_BACKLINE`            | 14 x 14. The AI advances with four Catapults and three Marksmen behind two Guards, a Swordsman, and two Fighters. You have three Knights, two Raiders, a Swordsman, two Fighters, two Marksmen, a Catapult, and 40 Coins.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `LAB_LATE`                | 16 x 16. Six road-linked cities a side, 16 technologies (Engineering among them), armies at the unit limit with a Swordsman in every front city, 100 Coins each, two of your cities with a Barracks.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `LAB_BREAKTHROUGH`        | 16 x 16. You hold the one crossing between two lakes, eight tiles wide, with 14 units (63 Coins): Guards on two Mountains and two Field Defenses, four Swordsmen in Forests, three Marksmen and two Catapults behind, a walled capital with a Guard two tiles behind the line (its land reaches the line, so the Field Defenses count), and two more cities; 22 Coins in hand, every unit slot filled, 12 Coins a turn. The Human AI stands out of reach with 26 units (125 Coins, twice yours) and three level-4 cities: 13 Coins in its first turn, 15 in its second, 19 a turn from its third. Revision 2 since tuning round 7.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `LAB_BREAKTHROUGH_GOBLIN` | The same line; the AI is Goblin with 33 units (125 Coins): Orc Brutes, Goblins, Bomb Chuckers, Rocket Carts, Scrap Buggies, Wolf Riders, a Warboss.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `LAB_BREAKTHROUGH_UNDEAD` | The same line; the AI is Undead with 29 units (127 Coins): Zombies, Skeletons, Banshees, Liches, Vampires, Ghouls, a Necromancer.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `LAB_GOBLIN_MID`          | 16 x 16. **You play the Goblins** against the Human AI in an even middle game ([the Goblin pass](../product/RULESET_7_TUNING_GOBLIN.md#9-the-lab)): five cities a side (a level-4 capital, two level-3, two level-2 at the front, four tiles apart), 15 Coins a turn each, ten technologies each. You can train every Goblin unit and hold 6 Goblins, 4 Bomb Chuckers, 3 Wolf Riders, 3 Orc Brutes, a Warboss, 2 Rocket Carts, and a Scrap Buggy (63 Coins), 35 Coins on the first turn, and four free unit slots. The Humans hold 3 Swordsmen, 3 Marksmen, 2 Catapults, 2 Knights, 2 Guards, and 5 Fighters (77 Coins), a walled capital, and Forest cover.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `LAB_UNDEAD_MID`          | 16 x 16. **You play the Undead** against the Human AI in an even middle game ([the Undead pass](../product/RULESET_7_TUNING_UNDEAD.md#9-the-lab)), on the board and against the Human side of `LAB_GOBLIN_MID`: five cities a side (a level-4 capital, two level-3, two level-2 at the front, four tiles apart), 15 Coins a turn each, ten technologies each. You can train every Undead unit and hold 4 Skeletons, 4 Zombies, 2 Ghouls, 2 Banshees, a Necromancer, 2 Liches, and a Vampire (62 Coins), 35 Coins on the first turn, and three free unit slots (the capital and one front city are full). The Humans hold 3 Swordsmen, 3 Marksmen, 2 Catapults, 2 Knights, 2 Guards, and 5 Fighters (77 Coins) at the start and 30 Coins on their first turn (they train more Knights at once), a walled capital, and Forest cover. Your units recover only in your own land, and your Liches plague only once you research Pestilence (Fortification, then Explosives).                                                                                                                                                                            |
| `LAB_MARTIAN_MID`         | 16 x 16. **You play the Martians** against the Human AI in an even middle game ([the Martian pass](../product/RULESET_7_TUNING_MARTIAN.md#9-the-lab)): five cities a side (a level-4 capital, two level-3, two level-2 at the front), 15 Coins a turn each, ten technologies each, on land that is not bare (Forest and Fertile Ground in every city's land, Ore by the three larger ones, Game, four Lumber Camps a side). You can train every Martian unit and hold 5 Grunts, 2 Shield Projectors, 2 Saucers, 2 Ray Gunners, a Brain, 2 Tripods, and a Mothership (15 units, 70 Coins), 35 Coins on the first turn, and three free unit slots (the capital and one front city are full; a Mothership fills two). You do not own Force Fields or Heat Sinks: your Shield Projectors raise no Shield but their own and your Ray Gunners overheat until you research them. The Humans hold 3 Swordsmen, 3 Marksmen, 2 Catapults, 2 Knights, 2 Guards, and 5 Fighters (17 units, 77 Coins) at the start and 30 Coins on their first turn, a walled capital, a walled level-3 city, and Forest cover.                                                 |
| `LAB_DINOSAUR_MID`        | 16 x 16. **You play the Dinosaurs** against the Human AI in an even middle game ([the Dinosaur pass](../product/RULESET_7_TUNING_DINOSAUR.md#9-the-lab)), on the land and against the Human side of `LAB_MARTIAN_MID`: five cities a side (a level-4 capital, two level-3, two level-2 at the front), 15 Coins a turn each, ten technologies each. You can produce every Dinosaur unit and hold 3 Cavemen, 2 Raptors (one Big), 2 Spitters (one Big), 2 Ankylosauruses, a Shaman, 2 Triceratops (one Big), and a T-Rex Egg beside your capital, two turns from hatching, with the Shaman next to it (12 units and the Egg, 67 Coins), 35 Coins on the first turn, and three free unit slots (two in the capital, one in the northern level-3 city; a Triceratops and a T-Rex fill two). You own neither Nesting (one more unit slot in every city, Eggs with 10 HP) nor Wallbreaker (the second tile of a Triceratops's run-up). The Humans hold 3 Swordsmen, 3 Marksmen, 2 Catapults, 2 Knights, 2 Guards, and 5 Fighters (77 Coins) at the start and 30 Coins on their first turn, a walled capital and a walled level-3 city, and Forest cover. |
| `LAB_ICE_FOLK_MID`        | 16 x 16. **You play the Ice Folk** against the Human AI in an even middle game ([step two of the Ice Folk pass](../product/RULESET_7_TUNING_ICE_FOLK.md#6-the-lab)), on the land and against the Human side of `LAB_DINOSAUR_MID`: five cities a side, thirteen technologies for you (Deep Winter, Engineering, and Mammoths among them) and twelve for the Humans. You hold 5 Yetis, 2 Sleds, 2 Snow Hunters, 2 Walruses, an Ice Witch, 2 Mammoths, a Snow Golem, and a Sabretooth (16 units, 70 Coins since revision 2), 35 Coins on the first turn, and three free unit slots; your land is Snow. The Humans hold 17 units (80 Coins). Revision 2 (Ice Folk Freeze, `pulp_wars-w49.37`: the same units under the new numbers).                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `LAB_DWARF_MID`           | 16 x 16. **You play the Dwarves** against the Human AI in an even middle game ([step two of the Dwarf pass](../product/RULESET_7_TUNING_DWARF.md#6-the-lab)), on the land and against the Human side of `LAB_ICE_FOLK_MID`: five cities a side, thirteen technologies for you (Dig In, Clockwork, Dive Bombing, Mining, Steam Tanks, Steam Cannons, and Whirligigs among them; not Blasting Charges) and twelve for the Humans. You hold 5 Hammerers, 2 Gyrocopters, 2 Clockwork Gunners, 2 Steam Moles, an Engineer, 2 Steam Tanks, a Steam Cannon, and a Whirligig (16 units, 74 Coins), 35 Coins on the first turn, and three free unit slots. The Humans hold 17 units (80 Coins). Revision 1.                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `LAB_CULT_MID`            | 16 x 16. **You play the Cultists** against the Human AI in an even middle game ([the Cultists spec, section 21.6](../product/RULESET_7_CULTISTS.md#216-e6-hexes-and-tricks-pulp_wars-mch98-pulp-wars-poc-7r78)), on the land and against the Human side of `LAB_DWARF_MID`: five cities a side, fourteen technologies for you (every Cult unit and every rite, The Stars Are Right among them; not Harvest Rites) and twelve for the Humans. You hold 6 Initiates, 3 Idol Bearers, 2 Familiars, 3 Hexers, 2 Summoners (side by side), and a Stargazer (17 units, 53 Coins; revision 2, the Cult redesign's roster), 35 Coins on the first turn, **12 Favour** (a Horror costs 4, the Great Summoning 18, and Favour stops at 30), no daemon, and two free unit slots. **Built and checked; not played yet.**                                                                                                                                                                                                                                                                                                                                       |

### Dinosaur seats

Since the correction of
[the Dinosaur pass](../product/RULESET_7_TUNING_DINOSAUR.md#137-text-and-the-tool):

- **Map codes.** A Dinosaur unit has its own code, and a match with a
  Dinosaur seat prints the legend line `Dinosaur units: Cv caveman Rp
raptor Sp spitter Ak ankylosaurus Sh shaman Tc triceratops Tx t-rex Bo
brontosaurus` (a Triceratops read `Ct`, as a Human Catapult).
- **City lines.** A unit that is not offered says why: `needs 2 free
slots, the city has 1` for a Triceratops or a T-Rex, `no free tile next
to the city` for an Egg, `center occupied` only for a trained unit.
- **The run-up.** `options --unit u7` adds to each Move of a Triceratops
  the run-up it gives and, for each enemy the Move ends next to, about
  what the Charge! would deal (`run-up 1 tile: Charge! +1 Attack; on
u82(S1 Swordsman) about 11 (hp 15->4)`). With Wallbreaker a tile one
  step away is also offered by a two-tile path, as `u7.run.4,5`; the
  ordinary `u7.m.4,5` is the one-tile Move.
- **Pack Hunt.** An attack line of a Caveman ends with `Pack Hunt +1 (in
the numbers)` when it applies, and the estimate of an enemy Caveman's
  attack counts it when a dinosaur of that enemy is within three tiles.
- **Hire.** The hire line of a Market names every role (`Triceratops
[CATAPULT] 12c`) and lists the ones the Coins do not reach as `too
dear`.
- **Names.** The technology tree and the debrief print the faction's
  names: `FORTIFICATION "Nesting"`, `SAWMILLING "Timber"`,
  `cmd BUILD_SAWMILL "Chopping Block"`, "Triceratops" where a role id
  stood.

### Dwarf seats

Since [step two of the Dwarf pass](../product/RULESET_7_TUNING_DWARF.md):

- **Mounds.** A burrowed Steam Mole and its rider are public (the mound
  announces the tile and the turn of the eruption), but `view` printed
  nothing for one. The map cell of a mound ends `<seat>##` (`f---1##` is
  a mound of seat 1 in Forest), and after `VISIBLE OTHER UNITS` a
  `MOUNDS` list names each mound of another seat:
  `u50(S1 Steam Mole) @4,8 hp 16/16 | erupts for 2 on the 8 tiles around it`
  and `u10(S1 Hammerer) @5,7 hp 12/12 | rider of u50`. The Mole surfaces
  at its owner's next turn start and every ground unit of another seat on
  the eight tiles around it takes the eruption (3 with Blasting Charges);
  the rider never erupts.
- **Your own burrowed units** are listed under `YOUR UNITS` with
  `| BURROWED: a mound; it surfaces at your next turn start`, and offer
  nothing until they surface.

## Ids

An id names what the command does. It is valid exactly while the public
command query offers that command, and it means the same command in every
state, so an id can be built from a unit id and a coordinate without listing
it first. Ids are case-insensitive.

| Id                                        | Command                                                                                                 |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `u12.m.4,5`                               | unit 12 moves to `4,5`                                                                                  |
| `u12.a.u31`                               | unit 12 attacks unit 31                                                                                 |
| `u12.capture`                             | unit 12 captures the settlement it stands on                                                            |
| `u12.promote`, `u12.wait`                 | take a Promotion, mark the unit as done (an idle unit recovers at `end`)                                |
| `u12.heal`                                | heal now by the idle-recovery amount; the unit's turn ends (`7r143`)                                    |
| `u12.fortify`, `u12.pillage`              | build a Field Defense, pillage the improvement                                                          |
| `u12.rally`, `u12.tend`, `u12.disband`    | Captain's Rally and Tend Wounded, disband (on a mind-controlled unit: Release, it returns to its owner) |
| `c1.t.FIGHTER`                            | city 1 trains the role                                                                                  |
| `c1.hire.KNIGHT.9,9`                      | city 1 hires the role on its Market at `9,9`                                                            |
| `c1.grant`                                | Land Grant for city 1                                                                                   |
| `c1.reward.WALLS`, `c1.reward.SCOUTS`     | the pending reward choice of city 1                                                                     |
| `r.FARMING`                               | research                                                                                                |
| `t.4,5.build_farm`, `t.4,5.harvest_fruit` | the tile action at `4,5` (the engine's command name)                                                    |
| `t.4,5.monument.EXPLORER`                 | build the monument of an unlocked achievement                                                           |
| `end`                                     | only through the `end` command                                                                          |

Other factions add `.raise`, `.devour`, `.wail`, `.kaboom`, `.coldsnap`,
`.rush`, `.hatch.u7`, `.bolas.u31`, `.mind.u31`, `.tractor.u31`, `.toss.u9`,
`.beam.u7.4,5`, `.bomb.u31.4,5`, `.tunnel.4,5`, `.assemble.4,5`,
`.rebake.4,5`, `.freeze.4,5`, `.land.4,5` (disembark),
`.barricade.4,5` (Dwarf crowd control, `pulp_wars-w49.33`; a
Whirligig's attack whirls since `pulp_wars-befg`, and its line lists every
unit hit, `YOURS` for own ones),
`.a.4,5` (an attack on the Barricade on `4,5`), and `c1.egg.ROLE.4,5`;
`options` prints them when they are offered. Since `pulp-wars-poc-7r131`
(`pulp_wars-3u8d`) there is no `.recover`, `.swallow.uN`, or `.board.uN`:
an idle unit recovers at `end`, and an Abomination's or a Seamanship
ship's `.a.uN` on a unit it may swallow or board is the Swallow or the
Board, its option line reading `attack = SWALLOW ...` or
`attack = BOARD ...` instead of the exchange. The Sled's `.bolas.uN` is
offered only 2 tiles away, the Saucer's `.tractor.uN` only at an enemy,
and a Moon Gun `.moongun.x,y` only to a tile the unit could not walk to.
The view lists the
Barricades on explored tiles (owner and HP) and marks their cells `B`.
The Cultists (`pulp_wars-mch9.4`) add `.sacrifice.u9` and `.seize.u31`
(the Summoner offers that unit) and `c1.offering`; a Cult seat's header and
every Cult seat in the player list show its Favour against the cap
(`favour 12/30`; the header adds the Hunger its Heralds will eat at its
next turn, and a `FAVOUR` log line what a gain lost above the cap: the Cult
redesign, `pulp_wars-mch9.32`). The channel
(`pulp_wars-mch9.5`) adds `.summon.u9.4,5` (the helper, then the Horror's
tile), `.channel.u40` (the daemon), `.anchor.u9` (the cultist the
Thing grips), and `.boo`. A Horror prints as `Horror [HORROR]` with the map
code `Ho`; a daemon's line shows `daemon: strands 1/1` (its holding strands
against its Control), a channeller's `channels u40`, a gripped one's
`gripped by u12 (strand counts three)`, and an Idol Bearer's `IDOL STANDS`
(or `idol down` under a status). Since the Cult redesign's warden
(`pulp_wars-mch9.33`) there is no `.behold`: an enemy beside a standing
idol shows `AWESTRUCK by u12: attacks only an Idol Bearer beside it`, and
an attack option that the idol halves says `HALVED by the Idol Bearer
beside it`.
The Imp (the Cult redesign, `pulp_wars-mch9.36`) adds `.imp.4,5` (the
Summoner alone calls an Imp on that tile for 2 Favour); an Imp has the map
code `Im`, an Imp a neighbour's Brood holds shows `daemon: strands 0/1
(held by the Brood of u41)`, and the Imp whose strand holds it adds
`Brood: its strand holds u42 u43`. The attack option of an Imp on a unit
beside two of its seat's Imps reads `no retaliation (SWARMED)`.
The Gibbering Mass (`pulp_wars-mch9.37`) adds `.mass.u41.4,5` (the
Summoner and its helper `u41` call a Gibbering Mass on that tile for 5
Favour, with Gibbering Masses); a Mass has the map code `Gm`, a Mass on or
beside your city or beside your standing idol shows `daemon: strands
0/1 (DOORSTEP: needs no strand here)`, and a unit that begins its Move
beside a hostile Mass shows `DRAGGED by u42: a Move it begins here covers
one tile` (its offered Moves are one tile long).
Unbound (`pulp_wars-mch9.6`) adds no id: `.channel.u40` on an Unbound daemon
prints as `BIND AGAIN`, with the turn's strands against its Control. An
Unbound daemon is a neutral unit (seat digit `N`); its line shows
`UNBOUND daemon of S1: goes for u9 (the nearest unit in its reach) and can
attack it after this round` (the reason names the step of the Cult
redesign's target order, `pulp_wars-mch9.35`: `a cultist within 2`, `the
nearest unit in its reach`, `a summon in its reach, nobody else being
near`, or `the nearest unit, out of its reach`), then
`FURIOUS` or how many strands bind it. A bound daemon short of its Control
shows whom it would go for. The log prints `UNBOUND` (with `its Hunger
went unpaid` for a Herald its seat could not feed) and `BOUND AGAIN`.
Rituals and the Herald (`pulp_wars-mch9.7`) add `.starfall.4,5` and
`.summoning.4,5` (the leader begins the rite with that mark) and
`.proclaim.c3` (the Herald Cows that city). `options` says what a star hits
as the board stands and whether the unit on a Great Summoning's mark is
consumed or blocks it. A Herald prints as `Herald [HERALD]` with the map
code `He` and, on its seat's turn, `attacks left 2`; a participant's line
shows `leads Star-fall: 12 on 8,6 and around it, due at S0's next turn start
(2 chanting)` or `chants in ...`; a Cowed city's line ends in `COWED`. The
log prints `RITUAL BEGUN`, `RITUAL FIZZLED`, `STAR FELL`, `CONSUMED`,
`THE HERALD ... arrived`, and `COWED`. The Cult redesign
(`pulp_wars-mch9.34`) begins a star with the Stargazer alone and adds
`.join.u7` (a robed cultist beside that Stargazer joins its pending star's
chant, +3); `options` says the star's damage before and after the join
and whom it then also kills, and the log prints `CHANT JOINED`.
Hexes and tricks (`pulp_wars-mch9.8`) add `.switch.u9` (the Familiar swaps
with it, 2 to 4 tiles away) and `.tentacle.4,5` (the Summoner calls a
Tentacle up on that tile, 2 or 3 tiles away; the Caller's, and `.pickme`,
the Chosen's taunt, until the Cult redesign retired both at `7r85`).
`.ribbit.u9` went at `7r130` (`pulp_wars-n5fa`): the Hexer's attack
(`.a.u9`) frogs a unit it leaves alive, and its `options` line ends with
`RIBBIT: the target becomes a FROG`. `options` says what a frog loses, where the two units of a swap
land, and whom a Tentacle slaps at once as the board stands. A unit's line
shows `FROG until its owner's next turn ends`, `trick spent`, or
`GRABBED by u40: moves only to tiles next to it`. A Tentacle prints
as `Tentacle [TENTACLE]` with the map code `Te` and the seat digit `N`,
with `sinks after 3 more rounds` and whom it holds. The log prints
`RIBBIT`, `SWITCHEROO`, `TENTACLE ... rose`, `GRABBED`, `TENTACLE ... sank`,
and `PICK ME!`. An Initiate on a neutral village it walked onto this turn
shows `can-capture-now` (Pamphlets).

A unit keeps its id for its whole life; a city keeps its id across captures.
Roles and technologies use the engine's identifiers (`FIGHTER`, `FARMING`).

## One turn

```text
$ npm run --silent play:text -- options --session S.json
== options at state #12 | round 2 | coins 3 ==
OFFERED 10: tile 1 | move 7 | unit 2 | end available

TILES
t.8,3.hunt_game  hunt game at 8,3 (forest game S0 land) | cost 2c | pop +1 c1 (1/2 -> 2/2 at L1) | income +1/turn c1 | LEVEL UP to 2

UNITS
u2(S0 Fighter) @9,3 hp 12/12
  u2.wait  mark the unit as handled (no effect on the game)
  moves 4 (id u2.m.x,y): 9,2 8,3 10,3 9,4
u5(S0 Fighter) @8,2 hp 12/12
  u5.wait  mark the unit as handled (no effect on the game)
  moves 3 (id u5.m.x,y): 9,1 9,2 8,3

$ npm run --silent play:text -- do --session S.json t.8,3.hunt_game c1.reward.STOCKPILE u2.m.9,4 u5.m.9,3
OK t.8,3.hunt_game -> state #13
  GAME_HUNTED playerId=S0 cityId=c1 at=8,3 cost=2 permanentPopulationAdded=1
  CITY_LEVELED_UP c1 to level 2
  CITY_REWARD_QUEUED cityId=c1 reachedLevel=2 candidates=[STOCKPILE; MILITIA]
OK c1.reward.STOCKPILE -> state #14
  CITY_REWARD_CHOSEN playerId=S0 cityId=c1 reachedLevel=2 reward=STOCKPILE coinDelta=4
OK u2.m.9,4 -> state #15
  MOVE u2(S0 Fighter) 9,3>9,4
  REVEALED 3 tiles: 8,5 9,5 10,5
OK u5.m.9,3 -> state #16
  MOVE u5(S0 Fighter) 8,2>9,3
== state #16 | round 2 | coins 5 | income +3/turn ==
OFFERED 4: research 3 | train 1 | end available

$ npm run --silent play:text -- end --session S.json
END OF YOUR TURN (round 2)
-- S1 Goblin plays (round 2) --
-- your turn starts: coins 8 --
  INCOME S0 +3 (c1 +3)

== state #20 | pulp-wars-poc-7r49 | dry_land 11x11 seed 7 ==
ROUND 3 | you are S0 Human | YOUR TURN | coins 8 | income +3/turn | cities 1 | units 2
PLAYERS in turn order: S0 Human (you) active cities 1 units 2 > S1 Goblin (AI) active cities 1 units 2
OFFERED 17: research 5 | train 1 | move 9 | unit 2 | end available
```

The Goblin seat's turn printed nothing because nothing it did was on a tile
this seat has explored.

A city is printed with its command id and, beside it, the name the game
shows ([docs/ui/CITY_NAMES.md](../ui/CITY_NAMES.md)): `c1 Bellory CAPITAL
@8,8`, `CITY_LEVELED_UP c1 Bellory to level 2`, `capture city c7 Snagrot`.
Commands take the id alone. The example above predates the names.

## Reading the output

- **Unit lines.** `u20 Guard [GUARD] @4,4 hp 17/17 atk 1.5 def 4.5 mov 1 rng 1
home c1 fresh options 6`: the stats are the current totals with every
  modifier that applies where the unit stands (here the forest's Defense
  bonus). `fresh` means it has done nothing this turn; `moved`, `attacked`,
  and so on name what it has done; `spent` is a unit that arrived this turn.
  `options` is how many commands are offered for it now.
- **Attack previews** are exact: `u20.a.u24 attack u24(S1 Skeleton) @3,5:
deals 2 (hp 10->8) | takes 5 (hp 17->12) | atk 1.5 vs def 2 x3/2`. `KILLS`
  and `ATTACKER DIES` are spelled out; `no retaliation (OUT_OF_RANGE)` gives
  the reason; `x3/2` is the defender's Defense bonus. A fortified defender
  is broken down: `def 3 (1 open to ranged + fort 2)` is a Guard shot at
  from two tiles (Defense 1 against ranged attacks) on a Field Defense
  (two fortification levels, 1 Defense each), and `def 5 (3 + fort 2)` is
  the same Guard attacked hand to hand; `def 1 (open to ranged)` is the
  Guard with no fortification; `def 3 (bones)` is an Undead Skeleton shot
  at from two tiles (Defense 3 against ranged attacks, 2 hand to hand).
  Both describe the damage you deal: what you take
  back comes from the defender's base Defense alone, without fortification
  or cover. `advances to x,y` says that the unit will move onto the
  target's tile (after a kill by a melee unit, or following a Charge!
  push); it is not a choice. `stays` after `KILLS` says that it will not
  (a ranged unit never advances; some units and tiles do not allow it).
  Anything else that applies follows as `name=value`
  (`chargeApplied=yes`, `breachApplied=yes`, `attackerBitten=yes`, a
  `splash` list).
- **Unit notes.** A unit line ends with what its card says and its
  numbers do not: a Guard is `Open to ranged: Defense 1 against attacks from
2 or more tiles` and `strikes back with its Defense 3, not its Attack`
  (every unit strikes back with its Defense; the note is on a unit whose
  Defense is a point or more above its Attack, which is why a Guard deals
  a Skeleton 3 when it attacks and 8 when it is attacked), a Ghoul is
  `Carrion: +1 Attack against a Bitten or Plagued unit`, a Lich is
  `Plague needs Pestilence`, a Raider's Charge states when it applies,
  and an attack that grants an Overrun says `Overrun: advances and may
attack again after this kill`; a kill after which the unit cannot advance
  (the victim stands on a tile it cannot enter, or rises in place) says
  `Overrun ends: it does not advance after this kill`. A Blast Mountain line names the unit that `sets the charge and
is not hit`.
- **Reward names.** The level-3 Survey is printed as `SCOUTS` (the
  engine's `SURVEY`, which also gives the faction's fast unit);
  `c1.reward.SURVEY` is still accepted. Since the reward ladder rework
  (`pulp_wars-zypi`) that holds for every faction: an Ice Folk line reads
  `SCOUTS (free Sled)`, a Dwarf one `SCOUTS (free Gyrocopter)`. The
  ladder is level 2 `STOCKPILE` or `MILITIA`, level 3 `SCOUTS` or `WALLS`,
  level 4 `BOOM` or `ECONOMIC_MIRACLE`, and level 5 and up `JUGGERNAUT` or
  `TREASURY` (10 Coins).
- **Economy previews** give the cost, the population change of the city with
  its meter before and after, the income change, and `LEVEL UP to N` when the
  command levels the city. A level-up queues a reward choice, and nothing
  else is offered until you choose it (`PENDING CHOICE` in the header).
- **Move lines** say what stands on the destination and which hostile units
  would be next to it. A Move that ends on the Fountain of Youth is followed
  by what the Fountain does (`a land unit that starts your turn here heals
up to 12 HP`), and the heal itself prints as `FOUNTAIN u7(S0 Fighter) @6,6
healed +3 (hp 7->10)` at the start of your turn; a unit at full HP prints
  nothing.
- **Achievement meters** say what they count: `SLAYER` the most kills by
  one living unit, `MUSTER` the different unit kinds you can train that
  you have on the board at once (a reward-only unit such as the
  Abomination does not count), `ENGINEER` the highest output of one
  Windmill, Sawmill, Forge, or Workshop (Mines do not count).
- **Land Grant** lines give the price shown: `Land Grant for 5c (1c per
claimed tile; ...)`, and `Land Grant for up to 5c (...)` while part of the
  city's 5 x 5 is unexplored (`pulp_wars-9nyy`, 7r148: the grant explores
  the square and charges only the tiles no city owned). The city line reads
  `land grant: up to 5c for up to 5 free tiles of the 5x5 ...`.
- **City lines.** `slots 2/3` is used and total unit capacity; `action ready`
  means the city can still train or use Land Grant this turn. The `train`
  line lists every unlocked role with its cost here and either its id or why
  it is not offered (`center occupied`, `too dear`, `no free slot`, `city
action used`). When no city can train, `options` still prints a `TRAIN`
  section with the reason for every city (`nothing to train: c1 no free
slot (3/3) | c9 center occupied`), and a rejected `c1.t.fighter` names the
  same reason.
- **A `REVEALED` line names what is worth walking to** among its tiles: a
  village, a chest, a city, or a curiosity (`REVEALED 24 tiles: 5,7 6,7
... | among them: village 6,7, village 9,7`). It lists at most sixteen
  coordinates and names every find among all of them.
- **Events** are the engine's projected events. The common ones have a short
  form (`MOVE`, `COMBAT`, `DIED`, `TRAINED`, `RESEARCHED`, `INCOME`,
  `REVEALED`, `CITY_CAPTURED`, `CITY_LEVELED_UP`; the capture of a city you
  have not explored reads `CITY_CAPTURED a city out of your sight by S1`
  and names no city); a Captain's cure of a unit you bit or plagued reads
  `CURED: u70(S1 Captain) cured the bite of u64(S1 Swordsman)` (you get
  it when you see both units); every other event prints
  its kind and its fields. Unit ids carry their owner and kind
  (`u24(S1 Skeleton)`), `S1` is a seat, `c17` a city.

## Tips for an agent playing

- The turn loop is `view` (or just the header `end` printed) → `options` →
  `do` → `end`. `options` is the cheap one to repeat; `view` is for the map.
- Put several ids in one `do` when they do not depend on each other. After a
  command that can level a city, expect the list to stop at the reward
  choice: choose it and send the rest again. End the turn with `--end` on
  the last `do` rather than with a second shell command.
- Ending the turn with idle units is allowed. A wounded idle unit in the
  right place recovers by itself at `end`; since `7r143` (`pulp_wars-6y2r`)
  its `.heal` (offered exactly then; its preview says how much) heals the
  same amount at once and ends its turn.
- A unit captures a settlement it stands on with `.capture`; `can-capture-now`
  in its unit line says when. Move onto the center first.
- Research costs its tier's base (5 / 6 / 7 Coins) plus 1 / 2 / 3 Coins
  for each city you own beyond your first (the technologies you own do not
  matter); the first technology is free. `tech` shows the cost now and
  prints your city count and the three formulas in its first line.
- Every level of a city of yours from 5 offers its faction's giant or 10
  Coins (`pulp_wars-zypi`; from the economy rejig until then the giant
  came once per city, from level 6). A city of level 4 or more has a
  `giant unit:` line under it in `view`, and a city with an Economic
  Miracle an `economic miracle:` line.
- A Windmill, Sawmill, Forge, or Workshop counts every Farm, Lumber Camp,
  or Mine of yours next to it, on any of your cities' land, and one Farm
  can feed two cities' Windmills. The build preview shows the output.
- Use `options --unit u12` before a fight: it lists that unit's attacks with
  exact numbers and, under `COMMANDS TARGETING IT`, your attacks on an enemy
  unit when you pass the enemy's id.
- `options --unit` on an enemy unit also lists, under `WHAT IT WOULD DEAL TO
YOUR UNITS NEXT TURN`, what it would deal to each of your units it can
  reach, and on your own unit, under `ENEMY ATTACKS ON IT NEXT TURN`, what
  each visible enemy would deal to it. It is an estimate
  from what you can see (`deals about 6 (hp 17->11)`, `KILLS`,
  `after moving into range`); a unit you cannot see is not in it. A unit
  that cannot attack after it moves (a Guard, a Zombie, an Orc Brute, a
  Catapult, a Lich, a Rocket Cart) counts only from where it stands:
  `no attack on it next turn (it cannot attack after it moves; it is 3
tiles away)`. Each line is one attacker alone; the last line, `COMBINED
worst case: all 3 in turn deal about 14 (hp 15->1)`, is every listed
  attacker in turn, each on the HP the others leave.
- A rejected move of a Raider that has attacked and still has its Escape
  says where the Escape reaches: `the Raider's Escape does not reach it (3
tiles away): after its attack it may still move to 6,4 6,5`.
- `DISBANDED u55(S1 Zombie) @4,11 by its owner: it left the board (no
grave, no kill)` in what your seat observed is another seat's Disband of
  a unit you could see. Your own Disband prints `DISBANDED u12(S0 Fighter)
@3,4 for +1c`.
- A rejected move says why: `"u12.move.7,4" is not an offered move at
state #20: the tile is 3 tiles away and the Fighter has Move 1` (the unit
  has moved, the tile is occupied or unexplored, too far, or the rules
  that end a Move early).
- A Monument you have earned is one line at the top of `options` and under
  `options --city`: `FREE MONUMENT <achievement>: 0c, +3 population in the
city it is built in`, with an id to use.
- `HIT_UNSEEN u12(S0 Guard) @7,2 takes 6 from a source you do not see (hp
17->11)` in what your seat observed is damage from an attacker on a tile
  you have not explored. It names no attacker.
- When a unit has no attack or no `fortify`, `options --unit u12` ends with
  a `no attack: …` or `no fortify: …` line that names the reason (a Guard
  cannot attack after it has moved; only some roles build Field Defense,
  and only before moving, on a tile of your territory, for 3 Coins).
- With Commerce, the line under each of your cities says how trade
  stands: `Trade +1: linked to another of your cities`, or
  `No trade: no Road or Port link to another of your cities`. Every linked
  city earns, the capital too, by Road or by Port (`7r76`; the `TRADE` line
  lists the cities that earn, and sea trade is gone).
- With Commerce, an empty Market offers `c1.hire.<ROLE>.x,y`: a second unit
  a turn in that city, at 1.5 times its price, without the city action.
  The unit arrives on the Market tile with its turn spent, and the city may
  hold one unit above its limit this way. The event line starts `HIRED`
  and names the Market's city and tile
  (`HIRED u5(S0 Knight) at the Market of c1 @7,7 for 14c`); a unit trained
  on the center reads `TRAINED ... in c1`.
- A Goblin unit's `uN.kaboom` line lists the units its blast and any chain
  would hit and no others, each with its damage, `YOURS` for your own, and
  `DIES`, or `hits nobody`; then the totals for the enemy and for you, and
  `this unit dies`.
- The `tech` line of Administration says what a Market pays: 2 or 3 Coins
  every turn (1, plus 1 for each family of buildings beside it: farms,
  timber, metal; 3 at most).
- `t.x,y.blast_mountain` (Explosives) is an explosion: its `options` line
  lists every visible unit on the Mountain and around it that takes 5
  damage, yours included. Outside your territory it needs one of your
  land units next to the Mountain, and that unit is hit too.
- Forest gives cover (× 1.5 Defense) only to a seat with Forestry. A unit
  line shows the cover in `def` and, with `view --full`, as a modifier, for
  enemy units too.
- `SLAYER n/7` in the `ACHIEVEMENTS` line is the most kills held by one of
  your units that is still on the board, not your total kills; a unit line
  shows `kills n`. The line says what each achievement counts: `EXPLORER
n/N` is tiles explored against half the map, `CONQUEROR` needs an enemy
  capital (another enemy city does not count), `LAND_BARON` cities owned
  at once (8), `MUSTER` kinds you can train (6), and `ENGINEER` the highest
  output of one mill (7). No achievement needs a technology.
- `log` is your notebook of what happened; `log --round N` shows again what
  the AI did in a round you want to look at.
- Do not read a `debrief` of a match you are still playing.

## The session file

The session file holds the setup, the accepted commands of every seat, the
serialized state with its hash, and the playing seat's journal (the rows and
milestones `log` prints, built from public information). Loading parses the
state with the engine's strict state schema and checks the hash and the
command count; `verify` and `debrief` replay the whole log from the setup.

A session belongs to one ruleset identity. After the identity changes, a
session is refused as stale; start a new one.

## Limits

- The playing seat is seat 0, the engine's human seat. Its place in the turn
  order is drawn from the seed like every seat's.
- The debrief lists attacks made, not attacks the AI considered and declined:
  the Normal policy has no telemetry for those.
- The naval commands are offered and described like the others, but only Dry
  Land has been played through.
