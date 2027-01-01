# Pulp Wars Screen Flow

**Status:** authoritative interaction and responsive-flow specification

**Rules:** [Ruleset 7: current rules](../product/RULESET_7_CURRENT.md)

**One game (bead `pulp_wars-lky5`).** Ruleset 7 is the only game. The
earlier prototypes, Ruleset 6 and the legacy game before it, are retired:
the menu has no "Classic rules" link, an address that still carries
`?ruleset=6` or `?legacy-v5=1` opens the Ruleset 7 title screen as if the
parameter were not there, and a saved game of a retired prototype (the
storage key `pulpWars.save.current`) is removed at startup without a notice.
Any other `ruleset` value still shows the plain "Unsupported ruleset" page.
This file began as the Ruleset 6 screen flow: its numbered sections
([section 0](#0-ruleset-6-replacement-contract) onward) are kept for the
navigation, layout, focus and accessibility behaviour Ruleset 7 inherits,
and whatever they say about Ruleset 6 or ruleset-5 content, routes and
saves is history.

**Architecture:** [Client Architecture](../architecture/CLIENT_ARCHITECTURE.md)

**UI art:** [UI class guidance](../art/classes/ui.md)

The POC follows the researched game's hierarchy and rhythm—presentation-led
faction choice, a board-first match, compact economic HUD, contextual actions,
full technology view, turn handoff, and decisive end screen—without copying
proprietary art, text, layout coordinates, or code.

## Current Ruleset 7 simplified interface overlay

The [simplified interface contract](../art/classes/ui.md#current-ruleset-7-simplified-interface-2026-09-24)
governs current Ruleset 7 HUD, dock, dialog, and copy presentation. Player-facing
text is short and plain. Rules are discovered through play and the `?` and
tech-detail views, not spelled out in the HUD or dock. Where later sections
require specific verbose labels, formula prose, or `+N/turn` wording for
Ruleset 7, this overlay wins.

**One art set (bead `pulp_wars-67q.15`).** Ruleset 7 draws the CHIBI art
only. Where a section below says what the "LEGACY" art set draws, or that
something holds "in both art sets", it describes a render path that was
removed: read it as what the one art set draws, and as the code-drawn
stand-in where it is about a subject without a raster (the Egg, the mound,
the Spider, the curiosity markers and the vector glyphs still stand in for
a missing raster, in the Classic look too; any other piece without a raster
is a lettered marker, [client architecture](../architecture/CLIENT_ARCHITECTURE.md#ruleset-7-art-sets)).

### No coordinates, minimal text (bead `pulp_wars-b5f.8`)

This rule binds every Ruleset 7 player-facing string: dock prompts and
chips, board labels, tooltips, the log, Help, notices, the cursor
description and every accessible name, shown or spoken.

- **No tile coordinates, ever.** No text says "4, 2", "Tunnel to 5, 11?",
  "now at 3, 1" or "Windmill (2, 7)". A place is picked on the board, or
  named by its unit or building, or in relative words ("your Capital",
  "its home city", "next to the Catapult"). Where a list of places is
  unavoidable it shows names or icons, never "x, y". Data attributes for
  tests and tooling may keep coordinates; they are never read out.
- **As little text as possible while aiming an ability.** The aiming
  panel in the dock is the ability's icon and name, a small `?` info
  button and the actions (the ability's confirmation or toggle, Back,
  Cancel). It has no instruction sentences, no forecast sentences, no tile
  chips and, since bead `pulp_wars-9im`, no buttons that choose a unit
  ([board targeting](#board-targeting-bead-pulp_wars-9im)): the
  board carries the targets, their numbers, ghosts and dots. The `?`
  button's tooltip (and its toast when pressed, for touch) holds the
  instruction and any caveat ("Damage is a forecast: enemies may move
  first"); the panel's accessible name holds the instruction too.
- **Keyboard and screen readers.** While an ability is aimed, Tab and
  Shift+Tab on the board step through its targets in reading order (past
  the last one Tab leaves the board for the dock's buttons); the arrow
  keys still move the cursor and Enter or Space chooses. Each target's
  description names it without coordinates ("Surface next to Catapult
  and Captain, erupts for 6", "Surface in the open", "Land here, safe",
  "Assemble here", "Beam the Grunt here").

### Board targeting (bead `pulp_wars-9im`)

The full rule, the audit of every dock action and the highlight vocabulary
are in [BOARD_TARGETING.md](BOARD_TARGETING.md). In short:

- **Targets are picked on the board, never from a list in the dock.** An
  action that targets a unit, a tile or a building highlights its legal
  targets on the board and is performed by choosing one there. No dock
  shows one button, portrait or chip per target. Where a later section of
  this document describes such a list (the Beam Down passenger portraits,
  the Mind Control, Tractor Beam, Bolas and Bomb Run target chips, the
  Tunnel's passenger buttons, the Re-bake and Sugar Toss buttons, one
  Hatch button per Egg) or a target outline in a faction's colour, this
  section wins.
- **Four highlight styles, the same for every faction**, each four corner
  brackets drawn inside the target tile itself (never on its edges, so a
  tile that is not a target never looks like one; bead
  `pulp_wars-2yc.88`), told apart by colour and by what the brackets
  carry, each on a dark casing: **Move** (light teal corners),
  **Attack** (heavy red corners in a thin red frame), **Help** (lavender
  corners with a plus, on an own unit) and **Place** (cream corners with
  square pips). The marks do not animate; a hovered or focused target is
  drawn heavier with a soft wash. See
  [Board targeting, section 2](BOARD_TARGETING.md#2-the-highlight-vocabulary).
- **No arming where a click cannot be misread.** A selected unit shows its
  Moves, its Attacks and the own units it may heal or hatch together; a
  click on each does what its mark says. An ability whose targets could
  also be Move or Attack targets is armed with its one dock button; while
  it is armed only its targets are highlighted, and Back, Cancel or Escape
  disarms it.
- **Tile actions** (bead `pulp_wars-2yc.60`,
  [BOARD_TARGETING.md section 1.1](BOARD_TARGETING.md#11-tile-actions-an-icon-on-every-target-tile-bead-pulp_wars-2yc60)).
  With nothing armed, every tile where the selected unit has an action
  other than a lone Move or Attack carries a small round icon per action
  (a Ribbit's frog on the enemy a Hexer could also shoot, a Channel's
  chain on a daemon, a snowflake on the water a Yeti may freeze). A tap on
  a tile with one action does it as the armed board pick would (a rite's
  mark is chosen, then begun, as before); a tile with several actions, or
  an ability's icon on another own unit, opens a small chooser beside the
  tile with one row per action (its icon and name) and Select for the own
  unit. Arrow keys move in the chooser, Enter or a tap chooses, Escape or
  a press elsewhere closes it. The dock's buttons stay: arming one still
  narrows the board to that ability. Area and self actions (Fortify,
  Disband, Promote, Kaboom!, Cold Snap, Whirl, Stomp, Boo!, the Ice
  Witch's ring, Rally, Tend Wounded) stay in the dock only.
- **Previews** stand at each target (damage, heal, cost, "Frozen"), from
  the engine's public previews, as an attack's does.
- **Keyboard.** Tab and Shift+Tab on the board step through the armed
  ability's targets, or, with nothing armed, through the units the
  selection may attack, heal or hatch and every tile with action icons;
  Enter chooses (or opens the tile's chooser); plain Move tiles are
  reached with the arrow keys. Past the last target Tab leaves the board.
- **Help** shows the four marks with their names under "How to play", and
  lists Tab as "Next target".
- **Area support is marked, not picked** (bead `pulp_wars-621`,
  [BOARD_TARGETING.md section 2.1](BOARD_TARGETING.md#21-area-support-marked-not-picked-bead-pulp_wars-621)).
  Tend Wounded, Repair and Frosting mark every unit they would help with a
  broken Help ring and the exact "+2 HP", "+4 HP" or "Cure", in every
  match, while the healer is selected; hovering or focusing the button
  makes the marks prominent. A Rally (Frenzy, Berserk, War Drums, Psychic
  Command) marks its recipients only while its button is hovered or
  focused (Berserk with "+1 Move" on each and its radius outlined). The marked units are not targets: a click selects them. Where a
  later section limits the Tend Wounded board labels to Undead matches or
  describes a square outline, this paragraph wins.

### Naval branch: Board, Bow Ram, Submarine, Harbours (bead `pulp_wars-5ti.7`)

The first part of the naval interface (the frozen sea of the Ice Folk is
its second part). The rules it shows are
[current rules section 14](../product/RULESET_7_CURRENT.md#14-naval-rules)
(folded by `pulp_wars-5ti.9`). The targeting rules are in
[BOARD_TARGETING.md section 3.4](BOARD_TARGETING.md#34-board-the-bow-ram-and-the-submarine-bead-pulp_wars-5ti7).

- **Board.** A ship's dock has one Board button (a grappling hook). It
  arms the capture; the ships that can be taken are then the only marks on
  the board, each labelled "Take · N HP", and a click, a tap or Enter on
  one captures it. Escape or Cancel disarms. A notice and a toast say
  "You boarded Player 2's Patrol Boat" (or "Player 2 boarded your
  Battleship").
- **Ship markers and chips.** A ship at or below its boarding line wears a
  grappling-hook badge on the board and the chip "Boardable" in its dock;
  a submerged Submarine wears two wave lines and a periscope badge, and
  the chip "Submerged". Both are shown for every owner.
- **Attack previews.** A Patrol Boat that moved reads "Bow Ram +1" with
  "Shoves back" (and an arrow to the tile behind the target) or "Shove
  blocked"; a Submarine's torpedo reads "take 0" and "No strike-back". A
  Submarine out of a selected unit's reach reads "Submerged: get
  adjacent" in grey.
- **Harbours.** An own Port's tile dock shows its population ("+2" with
  Harbours, "+1" without, "+0" while blockaded); an active Port or
  Shipyard also shows "Harbours +1". The Build Port and Build Shipyard
  buttons show the engine preview's population, which includes Harbours,
  and say so in their tooltip. An own city with active docks has a
  "Harbours" row with what they add.
- **Technology cards.** Seamanship lists "Board: capture an adjacent enemy
  ship at a third of its HP or less" and "Bow Ram: Patrol Boats that moved
  hit ships with +1 Attack and shove them back"; Submersibles lists the
  Submarine, "Harbours: +1 population from every active Port and
  Shipyard" and one line for Submerged and Torpedo. Shorecraft's note is
  "Units embark at active Ports".
- **Help** has an "At sea" list with one sentence for Bow Ram, Board,
  Submerged, Torpedo and Harbours, in every match whose Naval branch can
  be researched. The Gallery and the recruitment help name the Patrol
  Boat's ability "Bow Ram" and the Submarine's "Submerged" and "Torpedo".
- **Art.** The Board action, the two chips and the two board badges are
  code-drawn glyphs; the Board button asks the art resolver for
  `ICON:ACTION:BOARD` first, and the technology cards and the Submarine
  for their registered subjects, so art registered later appears without
  a change here.

### Frozen sea: Freeze, ice, the slide, Icebound (bead `pulp_wars-5ti.7`)

The second part of the naval interface: the Ice Folk frozen sea
([current rules section 21.16](../product/RULESET_7_CURRENT.md#2116-the-frozen-sea),
folded by `pulp_wars-5ti.9`; the design is the
[naval branch overlay](../product/RULESET_7_NAVAL_BRANCH.md#8-ice-folk-the-frozen-sea)).
The targeting rules are in
[BOARD_TARGETING.md section 3.5](BOARD_TARGETING.md#35-the-frozen-sea-freeze-the-slide-icebound-bead-pulp_wars-5ti7).
The frozen sea redesign (bead `pulp_wars-5ti.27`) made the ice permanent:
no countdown and no melting stages are shown, and every other faction's
units and ships have Crack Ice; the lines below say it as it is now (bead
`pulp_wars-5ti.30`).

- **Freeze.** Every Ice Folk land unit next to water has one Freeze
  button (a snowflake). A line role's arms it: the tiles it may freeze
  toward are Place targets labelled "Ice 2", "Ice 2 · takes 1", "Ice 2 ·
  mends 1" or "Ice 1 · Icebound", the far tile of each line is tinted, and
  a click, a tap or Enter freezes. The Ice Witch's button casts her ring
  at once; the ring is marked while she is selected and lifted, with its
  label, while the button is hovered or focused. A disabled button names
  the reason
  ("Needs Rime", "Deep Water needs Pack Ice", "Already acted this turn").
- **Ice on the board.** An ice tile is drawn as a sheet over its water,
  paler over Shallow Water and bluer over Deep Water, with a ragged edge
  where it meets open water. Ice never melts: Glacier's thick ice is
  dusted with snow, and thick ice that has taken one Crack Ice adds dark
  crack lines. LEGACY draws a plain floe in the same colours.
- **The ice chip.** A selected ice tile shows "Ice", "Ice · thick" or
  "Ice · cracked"; its tooltip says what ice is, "Thick: two Cracks break
  it." or "Cracked: one more Crack breaks it.", and, on the viewer's own
  ice with Black Ice, that an enemy that steps onto it is Frozen.
- **Moving on ice.** A sliding unit's destinations are the tiles it really
  stops on; each slide draws an arrow from the tile it steps from to the
  tile it stops on, and the dock's legend reads "Slide: it stops where the
  ice ends". Another faction's ground unit sees the ice tile beside it
  with the legend "Ice: your Move ends here". An Ice Folk unit standing on
  ice has the chip "On ice", or "Ice cover" with Glacier (its Defense
  term reads "+25%", named "Ice cover").
- **Icebound.** A ship locked in the ice wears pack ice at its foot, rime
  on its hull and a pill with its next crush, for every viewer. Its dock
  has the chips "Icebound" and "−3 HP" (or "Sinks"), whose tooltip says at
  the start of whose turn; its owner sees one disabled "Sail" button with
  "Icebound: it cannot sail, shoot or board". An attack on it reads
  "Icebound: no strike-back".
- **Cues.** A Freeze spreads frost over its tiles, broken ice (a Crack Ice,
  or the ice under a ship whose freezer was eliminated) drifts apart into
  floes, the crush closes on a frozen ship before its hit number, and a
  boarded ship's flag changes from its former owner's colour to its
  captor's. Reduced motion holds one frame of each. Notices: "You froze 2
  tiles", "Ice melted on 1 tile: your Patrol Boat floats free", "The ice
  crushed your Battleship for 3".
- **Technology cards.** The Ice Folk Naval branch reads Rime, Pack Ice,
  Icebound, Black Ice and Glacier, each with one short line and no ship
  (Rime adds "The Ice Folk build no ships"); the cards show ice (a
  snowflake, floes, the pack ice, a frost ring and an ice block) until
  the faction has icons of its own for them.
- **Help.** Help is the same short text for every faction (bead
  `pulp_wars-2yc.39`): there is no "On the ice" or "At sea" list; Freeze,
  Glide (over Snow and ice since `pulp_wars-ecnj`) and Crack Ice are
  explained on the unit's `?` (the unit glossary). The Ice Folk Sea Dog goal reads "Hold the ice with 3
  units at once."
- **Gallery.** The Ice Folk cells of the Patrol Boat, Battleship,
  Submarine and Transport rows show a snowflake and "Ice" ("No ships: the
  Ice Folk freeze the sea and walk across it") instead of a dash.

### Research prompts (bead `pulp_wars-gl1`)

A tile in the player's own territory whose resource the player cannot use
only for lack of a technology offers that technology in the dock, where
its action would be.

- **Which tiles.** Fruit, Game, Fish, Fertile Ground, Ore, Pearls and a
  bare Forest (the Lumber Camp), on the player's turn, when the action
  would be offered with the technology known. A fogged tile, another
  player's or neutral land, a besieged city's land, a technology the match
  forbids (the Naval branch on Dry Land, a mission's list) and a
  technology already known have no prompt. Being short of Coins does not
  hide it.
- **The button.** The technology's icon and "Research Gathering", with a
  dashed gold edge; nothing else. Its accessible name adds what it unlocks
  in the faction's own words ("Research Farming to unlock Graveyard").
- **Pressing it** opens the technology screen with that technology
  selected and the focus on its Research control. When a prerequisite is
  missing, the first missing one is selected instead and the asked-for
  card keeps a dashed gold edge; after each research on the way the next
  technology is selected. An unaffordable technology shows the screen's
  usual `Need N Coins` and has no Research control.
- **Closing** the screen (the close button, the scrim or Escape) returns
  to the same tile. The focus goes back to the prompt, or, once the
  technology is known, to the tile's action that replaced it.
- The technology screen keeps its graph camera and the focused control when it
  is redrawn without a focus request (interface art settling), so the selected
  node stays in view on a phone.
- The unlocking technology comes from the engine's public command query
  and the faction's public technology tree; the interface restates no
  rule.

### Blocked actions (bead `pulp_wars-2yc.36`)

An action the player could take now but for one thing is not left out of
the dock: its control stays where it would be, cannot be pressed, and says
what is missing. A new player sees that the Fruit can be harvested and that
the city trains more than it can pay for.

- **Short of Coins.** Every dock action with a price: a harvest (Fruit,
  Game, Fish, Pearls), a building (Farm, Mine, Lumber Camp, Windmill,
  Sawmill, Forge, Workshop, Market, Port, Shipyard), Replant, Clear for
  farming, a Road, a Blast, a Land Grant, a unit's Fortify, a Market's hire,
  a ship at a Port and every unit a city trains. The button keeps its icon,
  name and effects; the price is in the loss colour on its pale fill and
  nothing else is written on it. Its tooltip is `Need 2 more Coins`; its
  accessible name is the open button's name followed by
  `. Unavailable: Need 2 more Coins`.
- **City full.** A unit the city could train or hire now but for a free
  slot keeps its card with the words `City full` (`Needs 2 free slots` for
  a unit that takes two). The price is not marked: it is not what is
  missing.
- **The control** is a dimmed plate with no shadow and washed-out art
  (`.is-blocked`, [STYLE.md](STYLE.md) "Unavailable but explained"). It is
  `aria-disabled`, never `disabled`, so it takes the focus and a screen
  reader reads its reason. Pressing it sends no command and shows the
  reason as a toast (there is no hover on a touch screen). The `?` of a
  blocked train card still opens the unit's page.
- **Order.** Blocked actions stand where the engine would list them, so a
  button does not move when the player can pay for it; the cards of a full
  city follow the open ones.
- **What is not added.** A unit whose technology is missing has no card
  (the technology screen shows it). A resource that needs a technology
  keeps its one [research prompt](#research-prompts-bead-pulp_wars-gl1).
  A city whose action is spent, whose center is occupied or which is
  besieged keeps its one line in the city's stats and shows no cards. A
  Lay Egg card, Assemble and Re-bake keep their own reasons; an Egg the
  player cannot pay for has its price in the loss colour too. Nothing is
  blocked outside the player's turn.
- **Two chips.** An own unit with nothing left to do this turn says
  `Done this turn`. Bead `pulp_wars-2yc.109`: the chip reads what the engine
  still offers the handled unit (its Move spent: it moved, was beamed by a
  Beam Down, a Saucer's or a Mothership's, or acted), Promote, Disband and Wait
  aside: `Can attack · can't move` while an attack is offered (an Attack
  or an attack-type ability, `isAttackCommandV7`), `Can act ·
can't move` while another action is (a Capture, a free Tractor Beam), and
  `Done this turn` only when nothing is. A unit that is not handled (an
  Overrun, a Feast or a Clockwork Gunner's second shot pending) gets none:
  its own status chip ("Attack again", "Feast", "Shots") says it. A
  resource the player sees on land that is not theirs
  says `Outside your borders`.
- The lists come from the engine's public command query, asked again on a
  copy of the player's own view with no shortage of Coins, and once more
  with room in every city of theirs (`src/render/blocked-actions-v7.ts`).
  The interface restates no rule and reads nothing the player cannot see;
  the engine's own offer, which the AI and the text harness read, is
  unchanged.

### Beginner guidance (bead `pulp_wars-2yc.39`)

Three things for a new player: a light coach for the first turns, a short
Help, and one plain sentence for everything a unit can do. This section
replaces every earlier statement in this document about what Help lists
(the per-faction, naval, ice, curiosity, achievement, building and
player-limit lines of the overlays below) and about the ability and status
texts of the unit information dialog, the recruit help and the Gallery's
unit detail.

#### First steps

`src/render/first-steps-v7.ts` chooses at most one cue from the viewer's
public view, the commands the engine offers it, and this browser profile's
record. A cue is one line of at most eight words, with one marker on the
board, one HUD button pointed at, or (the first step only) both; never a
dialog, and nothing of it takes a click except its small dismiss.

A first game is a short sequence (bead `pulp_wars-eu3r.7`): a resource in
the player's land and the technology that unlocks it, then a unit to move,
then the city to train in. Capture and End turn follow the sequence.

| Step      | When                                                                                    | Board or HUD                             | Line                                                                                     |
| --------- | --------------------------------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------- |
| Research  | an offered technology unlocks a resource in the player's land                           | marker over the resource, Tech button    | "Research Gathering to harvest your fruit" and the like                                  |
| Resource  | no resource needs a technology, and a harvest or a farm, lumber camp or mine is offered | marker over the tile                     | "Tap the fruit to harvest it" and the like; selected: "Press the action below to use it" |
| Research  | neither of the above, and a technology is affordable                                    | the Tech button                          | "Your first technology is free" or "You can afford a new technology"                     |
| Move      | an own unit is offered a Move                                                           | marker over the unit                     | "Tap this unit to move it"; selected: "Pick a highlighted tile to move"                  |
| Train     | an own city is offered a Train or an Egg (affordable, a free slot, a free centre)       | marker over the city (the capital first) | "Tap your city to train a unit"; selected: "Pick a unit to train"                        |
| Capture   | an own unit is offered Capture                                                          | marker over the unit                     | "Tap this unit to capture here"; selected: "Press Capture to take this place"            |
| Unit done | the player's command left a unit without a Move                                         | none                                     | "No bright ring: this unit has moved" (about six seconds)                                |
| End turn  | End turn is offered and nothing else useful is                                          | the End turn button                      | "All done: end your turn"                                                                |

- **Order.** A unit's "out of moves" line first, while it is up; then
  what the selection can do (a selected unit's Capture or Move, a selected
  city's Train list, a selected tile's action); then the first step of the
  table that applies. So with nothing selected a new player's first turn
  reads: research (for a resource), move, train; then capture and end
  turn. A step that does not apply now (nothing affordable, no unit that
  can move) is passed over for the next one.
- **The line** is a yellow plate under the HUD's left corner
  (`[data-v7-region="first-step"]`, `role="status"`), with a close button
  ("Dismiss hint"). The plate itself ignores the pointer. It is the HUD's
  last child: on a phone (under 600 px wide) it is the HUD's last row,
  under the buttons however many rows the chips take (bead
  `pulp_wars-eu3r.9`).
- **The marker** is a yellow arrow with an ink keyline and a hard shadow,
  drawn by the feedback layer over the city, tile or unit
  (`drawFirstStepMarkerV7`). It hops once about every second in full
  motion. A tile just below a city (or a named village) has that name
  plate in its top strip, so there the arrow points up at the tile from
  below and hops down, covering neither the plate nor the tile's piece
  (bead `pulp_wars-2yc.84`). With Motion set to Reduced it is drawn still
  and the HUD button has a still yellow ring instead of a pulse. It is drawn only while the
  board takes the player's input: never during AI turns, a presentation, or
  behind a dialog or the technology screen.
- **Aiming.** While an ability, a Kaboom! or an Egg's nest is being aimed
  on the board, there is no cue at all: the aiming prompt in the dock says
  what to pick. The cue comes back when the aim is sent or cancelled (bead
  `pulp_wars-eu3r.9`).
- **Retiring.** Research, Move, Train and Capture retire the first time
  the player's command of that kind is accepted, in any order: a step done
  early is never shown afterwards, nor its selected line. Research and
  Resource are one step: researching any technology or using any resource
  retires both. End turn retires after three turns, the "out of moves"
  line after it has been shown twice, and any step at once when its line
  is dismissed. The whole coach is off when the resource step, Move, Train
  and End turn have retired, or after twelve of the player's turns.
  Nothing stays on the board afterwards: the yet-to-move ring is the
  lasting cue.
- **The record** is per browser profile, not per save
  (`pulpWars.ruleset7.firstSteps.v1`, outside the shared settings
  envelope; a missing or malformed value is a new profile with Hints on).
- **Settings** has a **Hints** toggle ("Hints: on" / "Hints: off") beside
  High contrast, in a match and on the front screens. Off silences the
  coach; on starts it again with nothing learnt.
- A cue names no tile coordinate and no hidden fact: every step is read
  from an offered command, so it never suggests an action a mission
  forbids.

#### Dock and End Turn, streamlined (bead `pulp_wars-2yc.82`)

From the UI review ([UI_REVIEW_2026_10.md](UI_REVIEW_2026_10.md), S1, S2
and V10).

- **Only the fog opens no dock.** An unexplored tile opens no dock and is
  not kept selected; a tap there also lets go of a selected unit or city.
  The board answers the tap with the fog's puff
  ([ATMOSPHERE.md](../art/ATMOSPHERE.md)) and no cursor box after a
  pointer tap. The board's description still names the focused cell for a
  screen reader.
- **An explored tile always opens its dock** (bead `pulp_wars-2yc.87`,
  the user, 2026-10-17, partly reverting the first S1). A plain tile (bare
  ground, a Forest, a Mountain, water or a road with no building, no
  resource the viewer knows, no fact chip such as a Grave, a curiosity,
  ice, Snow, Crumbs, a mound or a Barricade, and no action or research
  prompt), whether the viewer lacks the technology to use it or it lies
  outside their borders, is selected with the usual box and opens its
  small dock naming the terrain ("MOUNTAIN", "GRASS"), as before
  `2yc.82`. No puff plays on explored ground.
- **A harvest deselects its tile.** When a tile action leaves the selected
  tile with nothing to show (a Harvest, a Hunt, a Fish), the dock closes
  and the selection goes without a tap. A new tap on that tile opens its
  plain terrain dock.
- **The desktop dock fits its content.** Above 800 px every dock, with
  actions or without, is sized to its content and centred, up to the
  screen less its margins (at most 90rem); its action row wraps when it
  would be wider. At 800 px and under a dock with actions still spans the
  screen with its equal-column action grid.
- **Nothing left glow.** End Turn takes the coach's yellow ring and soft
  pulse (a still ring under reduced motion) whenever nothing useful is
  left, every turn (`src/render/end-turn-glow-v7.ts`). It is read from the
  offered commands alone and is conservative: it stays dark while any of
  these is offered: a command of an own unit other than Wait, Disband and
  Recover (End Turn recovers an idle unit by itself), so every move,
  attack, capture and ability counts; a city command (train, naval
  training, Land Grant, Hire, Lay Egg, an Offering, a city reward);
  Research; a harvest or one of the coach's basic buildings (Fruit, Game,
  Fish, Pearls, Farm, Lumber Camp, Mine) or Build Monument. Roads, forest
  clearing, replanting and cultivating, blasting, redeveloping and the
  later buildings (Windmill, Port and the like) do not count: they are on
  offer whenever Coins last. While the coach points at End Turn, or the
  tutorial runs, they lead instead.

#### Compact unit card (bead `pulp_wars-2yc.86`)

The user, 2026-10-17: the selected unit's panel was too big. Polytopia's
selected-unit bar is the benchmark: a slim bar with the unit's portrait,
its name and health, and a row of action buttons.

- **Main view of a unit's dock.** The portrait (the 72 x 72 card box, the
  masters at 1.5x), the name with the `?` beside it, the HP as "12/12"
  with a small bar (red under a third), a row of status chips when the
  unit has any, and the actions. Nothing else: no role line ("Line",
  "Support"), no faction chip, no owner line, no six-stat grid, no
  ability or giant-signature sentence, no Egg sentence, no frog's "was"
  line (its portrait badge stays). The board's key for the unit's
  special marks (the landing, launch, Glide, Glacier, ice and Undead
  reach legends) and the Feast's "attack again" prompt stay in the main
  view: they explain the board as it is now, and the details dialog
  would hide the board they describe. The actions are shorter tiles (no
  empty row under a name), their icons still 1x masters.
- **Status chips.** Every chip the card had (afflictions, faction
  statuses, the engine's status lines, Done, Restless, the idle
  recovery, a Shield) is in one row under the HP, in the same order, and
  a stat term of the unit that no chip stands for gets a chip of its own
  (Veteran for a promotion's +5 HP, Charge; `modifierChipsV7`). Each chip
  is a button (`role="button"`, Enter or Space): a tap opens a small
  popover over the board just above the dock, at the chip's left edge,
  with the chip's name, then for each stat it changes the change and the
  stat's sum ("+1 Attack" and "Attack 3 + 1 = 4"; a term that takes away
  is "− 1"; the HP term is "Max HP 13 + 5 = 18"), then its one sentence
  (the chip's own tooltip, or the glossary's). The numbers are the
  engine's public stat terms (`PublicUnitStatsV7.stats`), the unit's own
  only (bead `pulp_wars-2yc.63`: cover, Snow, Walls, Field Defense and high
  ground are the tile's), the sum of the base and every own term of that
  stat. A chip that changes no number on the card (Toothache, Terror,
  Frog, Dragged, Awestruck: their effect lands in combat or is not a
  number) shows its sentence alone. A second tap on the chip, a tap on
  another chip, a press anywhere outside the popover, Escape, or another
  selection closes it; Escape returns the focus to the chip.
  `src/render/unit-card-presentation-v7.ts` holds the chip-to-term table
  and the sums.
- **Promotion pips** (bead `pulp_wars-2yc.106`, the user, 2026-10-23:
  nothing showed how many kills a Promotion needs). A unit that can be
  Promoted shows three small diamonds (the board's Veteran mark) beside
  its name, one per kill needed, lit `--pw-amber` for each kill it has
  (at most three). They take the name's row (on a phone they sit over the
  `?`), so the dock is no taller: the review heights below are unchanged.
  They are a button like a chip: a tap opens the popover "Promotion: 2 of
  3 kills" with "At 3 kills it can be promoted once: +5 maximum HP and a
  full heal." ("It can be promoted now: ..." at three, "... once it is
  back on land: ..." for a passenger), and the details dialog lists the
  count. A rival's visible unit shows its pips too (kills are public). A
  unit that is never Promoted shows none: a veteran (its Veteran chip
  stays), a dinosaur that grows instead (its growth chip is its count),
  an Egg, a summoned unit and the neutral Monster
  (`promotionCandidateV7`, `promotionProgressV7`).
- **Details.** The `?` opens the unit dialog as before, which now holds
  everything the main view leaves out: the owner, faction and role, the
  six stats with their terms (read-only text; the chips explain them),
  a giant's signature, then the ability lines, what each chip means now,
  and "What the numbers mean".
- **A city's dock.** The portrait with the name, "Capital" or "City", the
  `?`, and its numbers in one wrapping row beside the portrait (level,
  population, units, income) with the states that stop or change its
  production (Besieged, Cowed, a spent city action, why it trains
  nothing), then the train cards as before. Its details (`?`, a dialog
  like the unit's) hold the whole stat list: the owner of a rival's
  city, the Walls, the ready city action, the land trade line, Harbours,
  a Forge's discount and what the center gives a unit standing there.
- **A tile's dock.** Its chips stay; a faction building's flavour line, a
  curiosity's rule and a Barricade's rule move to the tile's details
  (`?`); a tile without such a line has no `?`.
- **A village's and a chest's dock** (bead `pulp_wars-2yc.89`, the user,
  2026-10-17: a village tap read "Grass"). A neutral village is named
  "Village" (a mission's named village by its name, with "Village" under
  it) and drawn with the board's village art, with one line in the main
  view: "Move a unit here, then Capture it to make it your city." A
  treasure chest is "Treasure", with its chest art and "Move a unit here
  to open it for Coins or a free unit." The tile's chips stay; the board's
  screen-reader description names them too
  (`src/render/tile-site-presentation-v7.ts`). A unit standing on the
  village still opens its own dock first, with its Capture; a second tap
  on the tile opens the village's. A captured village is a city and opens
  the city's dock.
- **A phone's unit card** (800 px wide and under, or 500 px high and
  under: a phone on its side): one slim bar. The portrait (56 px), the head
  (the name, the HP over its bar, the `?`) and the actions share the first
  row; the chips run under them across the dock. An action tile is as
  wide as its label and never under 44 px, with a 32 px icon
  over a one-line label and the price chip under it. A label is never cut
  and the row never scrolls (bead `pulp_wars-36cf`): when the actions do not
  fit between the name and the close button, they take a row of their own
  under the head (`data-actions-row="below"`, `fitUnitDockV7` in
  `src/render/dom/unit-dock-fit-v7.ts`, measured after each render and when
  the phone turns). There they share the dock's whole width, a two-word
  label may take two lines, and what is still too much goes on to a second
  row; the portrait shrinks to 45 px and the chips move up beside the name
  when they fit there (`data-chips-row="below"` when not). A legend, a
  prompt or an aiming panel takes a row of its own. A city's dock keeps its
  train-card grid under the compact head. Since bead `pulp_wars-ckkt.9` an
  armed Kaboom! takes the place of the actions, as an aimed ability does;
  on a phone on its side the panel stands beside the portrait and the name
  with its buttons beside the ability's name (its chips, if any, under
  them), and a dock with more than fits scrolls instead of hanging out
  under itself; and a city says why it trains nothing in short words ("No
  training: unit on center", "Land grant: needs 16 Coins"), with the whole
  sentence as the chip's tooltip and accessible text and in the city's `?`.
- **Heights** (review script `scripts/browser-unit-card-review-v7.ts`,
  dock height in CSS px, before and after, at 1440 x 900, 390 x 844 and
  320 x 640): a plain Fighter (three actions, one priced) 140 to 129, 264
  to 101 and 317 to 101; an Inspired Veteran Knight (three chips, three
  actions) 183 to 107, 303 to 107 and 312 to 107; an enemy Martian Grunt
  207 to 98, 207 to 101 and 228 to 101; the capital 140 to 132, 380 to
  355 and 346 to 346 (its eight train cards are its production and
  stay). (These are from before `pulp_wars-36cf`: a phone's dock whose
  actions take their own row is 142 px or more; PHONE_REVIEW.md, "Every
  unit's dock".) With the
  Promotion pips (bead `pulp_wars-2yc.106`) every one of these heights is
  the same, and the review adds a Fighter with two of three kills (129, 101
  and 101), its popover, and a rival waiting for its Promotion (98, 101
  and 101).

#### Tutorial

Beads `pulp_wars-0yxy`, `pulp_wars-2yc.115` and `pulp_wars-2yc.119`. The
main menu's **Tutorial** starts a guided first game: a real match (Humans
against one Goblin AI seat) on the hand-built 11 x 11 mission board
`TUTORIAL_1` (`src/engine/v7/missions/tutorial.ts`, revision 4), in which
the player takes the steps of a script over eight turns and then plays on.
The script, its record and its cue are the pure module
`src/render/tutorial-v7.ts`; the engine knows nothing of it and no rule
changes.

The user, 2026-10-26: "let's expand the tutorial a bit. I want to show how
to use the knight - show that it can kill multiple units in a single turn.
also show captain and the boost he gives. ... The tutorial should also
show where to find more information about a unit. also let them gather
fruit build a farm and a windmill, a lumber yard, a mine and a workshop.
show how discovering crafting reveals ore and discovering engineering lets
you walk on mountains. build a road to connect two cities and get
population bonus and show that units move faster on roads. ... And spread
those actions over multiple turns". Turn 1 is the first tutorial's (less
its research step, which moved to Crafting on turn 4), the rest is new.

The user, 2026-10-27: "the tutorial works but there are moments when it's
not clear what one should click. Sometimes the thing you're supposed to
do is pulsating other times it is not. sometimes there is an arrow
pointing at a thing but what you're supposed to do is just click 'next'.
review it and make it all consistent. when feasible use the normal
gameplay mechanics eg. when choosing a reward for city level up it
currently shows just a single reward unlike in real game where it shows 2
choices. ... Also whenever possible show the real UI one would see in the
game".

##### The cue language

Every step is one of two kinds, and each kind has one look (bead
`pulp_wars-2yc.119`; `tutorialCueV7`, checked for every step by
`tests/unit/tutorial-v7.test.ts`, "the tutorial's cue language"):

- **An action step** waits for a tap on the board or in the HUD. Exactly
  one thing pulses, the thing to tap now, and the line says what it is.
  On the board that is the yellow arrow over the unit, city or tile with a
  pulsing yellow ring round its tile (`style: "TAP"`); in the HUD, the
  dock or the technology screen it is the button itself, filled yellow
  with a red ring and pulsing (`[data-first-step="pulse"]`). Nothing else
  pulses.
- **A two-step action** (select, then act) moves the pulse: once the
  step's unit, city or tile is selected, the line becomes the step's
  second line and the pulse goes to the second target: the move's or the
  attack's tile on the board (the arrow and the ring move there), or the
  command's button in the real dock (Harvest, a Build, the Fighter's Train,
  Capture, Rally), or the unit's `?`. A research step has three: the Tech
  button, the technology in the tree, then its Research button.
- **A read step** waits for **Next**. Nothing on the board pulses and no
  arrow is drawn: what the line talks about has a still "look here" ring,
  a dashed cream frame on a soft wash (`style: "LOOK"`), and **Next** is
  what pulses. Its line asks for no tap.

With Motion set to Reduced every pulse stands still: the rings and buttons
keep their look without moving.

| Step | Turn | What the step lets through (Next: a read step)                                                   | Cue: what pulses (then, selected)                    | Line (then, with the step's unit, city or tile selected)                                                                                                   |
| ---: | ---: | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
|    1 |    1 | Harvest Fruit on the fruit in the capital's land                                                 | the fruit's tile (then Harvest in the dock)          | "Tap the fruit in your land." / "Press Harvest: it costs 2 Coins."                                                                                         |
|    2 |    1 | Next                                                                                             | Next                                                 | "Coins pay for everything, and your cities earn them every turn. The fruit fed your city: fill its population and it grows and earns more."                |
|    3 |    1 | Move the Fighter beside the village onto the village                                             | the Fighter (then the village's tile)                | "Tap this Fighter to move it." / "Tap the village to walk there."                                                                                          |
|    4 |    1 | Train a Fighter in the capital                                                                   | the capital (then the Fighter's Train)               | "Tap your city to train a unit." / "Train a Fighter for 2 Coins."                                                                                          |
|    5 |    1 | The other Fighter's `?` card opened (no command)                                                 | the Fighter (then its `?`)                           | "Every unit has a card that tells you about it. Tap this Fighter." / "Press the ? beside its name."                                                        |
|    6 |    1 | Next                                                                                             | Next                                                 | "The card lists what a unit can do and its numbers. Open it whenever a unit is new to you."                                                                |
|    7 |    1 | Attack the lone Goblin with that Fighter                                                         | the Fighter (then the Goblin)                        | "A Goblin! Tap this Fighter." / "Tap the Goblin to attack it."                                                                                             |
|    8 |    1 | End turn                                                                                         | End turn                                             | "Each unit acts once a turn. End your turn."                                                                                                               |
|    9 |    2 | Capture the village (either order with 10)                                                       | the Fighter (then Capture)                           | "A unit that starts its turn on a village can take it. Tap this Fighter." / "Press Capture: the village becomes your city."                                |
|   10 |    2 | Build a Farm on the Fertile Ground                                                               | the Fertile Ground (then Build Farm)                 | "This is fertile ground. Tap it." / "Build a Farm: +2 population for 5 Coins."                                                                             |
|   11 |    2 | End turn                                                                                         | End turn                                             | "A city that fills its population grows a level. End your turn."                                                                                           |
|   12 |    3 | Build a Windmill beside the Farm (either order with 14)                                          | the tile (then Build Windmill)                       | "A Windmill works the Farms beside it. Tap this tile." / "Build a Windmill for 5 Coins."                                                                   |
|   13 |    3 | Next                                                                                             | Next; the Windmill has the look-here ring            | "The Windmill gives +1 population for each Farm next to it."                                                                                               |
|   14 |    3 | Build a Lumber Camp on the Forest                                                                | the Forest (then Build Lumber Camp)                  | "Forests feed cities too. Tap this forest." / "Build a Lumber Camp: +1 population for 3 Coins."                                                            |
|   15 |    3 | End turn                                                                                         | End turn                                             | "Buildings keep their population for good. End your turn."                                                                                                 |
|   16 |    4 | Research Crafting                                                                                | Tech (then Crafting, then its Research)              | "Technologies unlock new things. Open Tech." In the technology screen: "Pick Crafting, then Research."                                                     |
|   17 |    4 | Next                                                                                             | Next; the Ore it revealed has the look-here ring     | "Crafting revealed Ore on this mountain. A Mine on it needs Engineering, next turn."                                                                       |
|   18 |    4 | Build a Workshop beside the Farm and the Lumber Camp                                             | the tile (then Build Workshop)                       | "Crafting also gives the Workshop. Tap this tile beside your Farm and Lumber Camp." / "Build a Workshop: +1, and +1 for each kind of building next to it." |
|   19 |    4 | End turn                                                                                         | End turn                                             | "Your capital is growing fast. End your turn."                                                                                                             |
|   20 |    5 | Research Engineering                                                                             | Tech (then Engineering, then its Research)           | "Engineering lets units climb mountains and opens Mines. Open Tech." In the technology screen: "Pick Engineering, then Research."                          |
|   21 |    5 | Move the Fighter that won turn 1's fight onto the bare mountain beside it (either order with 22) | the Fighter (then the mountain)                      | "Mountains are open now. Tap this Fighter." / "Tap the mountain to climb it."                                                                              |
|   22 |    5 | Build a Mine on the Ore                                                                          | the Ore (then Build Mine)                            | "Now the Ore can be mined. Tap it." / "Build a Mine: +2 population for 5 Coins."                                                                           |
|   23 |    5 | End turn                                                                                         | End turn                                             | "End your turn."                                                                                                                                           |
|   24 |    6 | Build a Road beside the capital (either order with 25)                                           | the tile (then Build Road)                           | "Roads join your cities. Tap this tile." / "Build a Road for 2 Coins."                                                                                     |
|   25 |    6 | Build a Road beside the second city                                                              | the tile (then Build Road)                           | "One more Road tile reaches your second city. Tap it." / "Build a Road for 2 Coins."                                                                       |
|   26 |    6 | Next                                                                                             | Next; the second city has the look-here ring         | "Joined to your capital by Road: +1 population here, and +1 in the capital."                                                                               |
|   27 |    6 | End turn                                                                                         | End turn                                             | "End your turn."                                                                                                                                           |
|   28 |    7 | Next                                                                                             | Next; the Knight that arrived has the look-here ring | "Help has arrived: a Knight and a Captain. They fight next turn."                                                                                          |
|   29 |    7 | Move the unit on the capital two tiles along the Road                                            | the unit (then the Road's far tile)                  | "Roads also speed units up. Tap this {unit}." / "On the Road it walks two tiles: tap here."                                                                |
|   30 |    7 | End turn                                                                                         | End turn                                             | "Goblins are coming. End your turn."                                                                                                                       |
|   31 |    8 | The Captain's Rally                                                                              | the Captain (then Rally)                             | "Three Goblins! First tap your Captain." / "Press Rally: the units beside him get +1 Attack."                                                              |
|   32 |    8 | Next                                                                                             | Next; the Knight has the look-here ring              | "Your Knight is Inspired: its next attack hits harder. Its card shows the chip."                                                                           |
|   33 |    8 | Move the Knight up to the first Goblin                                                           | the Knight (then the tile beside the Goblins)        | "Knights move far. Tap the Knight." / "Ride up to the Goblins: tap here."                                                                                  |
|   34 |    8 | The Knight attacks the first Goblin                                                              | the Knight (then the first Goblin)                   | "Tap the Knight." / "Attack the first Goblin."                                                                                                             |
|   35 |    8 | The Knight attacks the second (Overrun)                                                          | the Knight (then the second Goblin)                  | "A kill lets a Knight attack again. Tap the Knight." / "A kill lets a Knight attack again: tap the next Goblin."                                           |
|   36 |    8 | The Knight attacks the third                                                                     | the Knight (then the last Goblin)                    | "Tap the Knight." / "And again: tap the last Goblin."                                                                                                      |

`{unit}` in step 29 is the name of the unit on the capital: the Fighter
trained on turn 1, or the Scouts' Raider or the giant a reward put there
(below). Step 32 no longer says "Tap it to see the chip" (bead
`pulp_wars-2yc.119`): a read step asks for no tap, and the chip is on the
Knight's card when step 33 selects it.

After step 36: "Three kills in one turn! Help in the Menu explains the
rest; take the Goblin city to win.", which goes at the next command or its
dismiss, and the match is an ordinary one.

- **The board** has everything in place before any AI turn, like a
  campaign start: the Humans know Gathering, Farming, Milling, Leadership
  (Administration), Hunting, Forestry, Scouting, Roads, Raiding and
  Chivalry, and research Crafting and Engineering themselves, so the Ore
  and the mountain moves appear in front of them. With known technologies
  the first research is no longer free (the first tutorial's first step
  said so); Crafting costs 6 Coins and Engineering 8 with two cities. The
  Coins: 20 at the start plus the first income, 23 on turn 1; the lessons
  cost 44 Coins over six turns and the income pays the rest, with 2 to
  spare at the tightest point (turn 5). The capital's land holds the
  Fruit, the Fertile Ground, a bare Forest, and the tiles of the Windmill,
  the Workshop and the first Road; the village's holds the Ore mountain.
  The bare mountain stands beside the lone Goblin's tile, where the first
  Fighter stands once its attack has killed the Goblin (revision 4; it
  stood beside the village before). The Goblins `HOLD` their corner until
  round 9, so nothing of theirs comes near. At the start of round 7 a
  Knight and a Captain of the player's arrive (a wave of seat 0) two tiles
  from where three Goblins in a row arrive at the Goblins' turn of round
  7; on turn 8 the Rally inspires the Knight, and its Attack 4 kills each
  6-HP Goblin, so Overrun carries it down the row. The field is explored
  from the start, so the Goblins are seen.
- **The real interface** (bead `pulp_wars-2yc.119`). While the tutorial
  runs the interface is the game's own: a selected unit shows all of its
  moves and attacks, a city its whole train list, a tile every action it
  offers, the technology screen every technology with its Research
  button, End turn is in its place and pressable, and a city's level-up
  shows the two-choice reward panel. Only the step's command (and that of
  a later step of its group) goes to the engine; any other command is
  refused before it reaches the engine with a short nudge that says where
  the glow is: "Tap the glowing tile." (or unit, city), "Tap the glowing
  button.", "Tap the glowing technology.", or on a read step "Read the
  line, then press Next.". The step stays where it was. Looking is free:
  any tile, unit or city can be selected, and the menu, Help, Settings and
  the leaderboard open as usual. What the tutorial hid or replaced before
  2yc.119, now restored: the board's highlights (only the step's target
  was drawn), the dock (only the step's button), the city's train list
  (only the Fighter), the technology screen's other Research buttons, End
  turn (disabled until its step), and the reward panel (one choice).
- **Steps in either order** (`group`). The two things of turns 2, 3, 5 and
  6 may be done in either order: at the first, the second's command is
  let through too (it does not pulse; the line, the arrow and the pulse
  stay with the first), and a step done early is skipped when the script
  reaches it. A read step between them keeps its place (the Windmill's
  comes after the Windmill). The record keeps the steps done early
  (`ahead`).
- **A city's reward** is the real panel with its two choices, and either
  may be taken; nothing in it pulses, since the choice is the player's.
  The lessons grow the capital to level 3 at the Farm (Scouts or Walls),
  to level 4 at the Workshop (Boom or the Economic Miracle) and, after a
  Boom, to level 5 when the Road links the cities (the giant or the
  Treasury), and the second city to level 2 at the Mine (Stockpile or
  Militia). A reward's free unit takes its city's centre and pushes the
  unit there to a free tile beside it; the board is laid out so that no
  such tile is one a later lesson needs (the Scouts' push puts the trained
  Fighter on the Forest, which can still take its Lumber Camp; the
  Militia's puts the capturing Fighter beside the village, off the Road),
  and the Road lesson moves whatever unit then stands on the capital.
  Every one of the sixteen combinations of picks, in either order of the
  turns, completes the tutorial (`tests/unit/tutorial-v7.test.ts`), and
  the sim tier plays both the quiet picks and the unit picks against the
  Normal AI. The Coins hold either way: Militia's 4 fewer Coins than
  Stockpile still pay for the Roads.
- **The card step.** Step 5 waits for the unit's `?` card, not a command:
  the Fighter is marked, then its `?` is filled yellow with a red ring
  and pulses (`[data-first-step]`), and opening the card is the step; the
  read step comes up when the card is closed. The ring is on the dock's
  own button; the line stays in the HUD, so nothing covers it.
- **The camera** (`#frameFirstStepMarker` in the board host): when the
  marker of the tutorial (or the coach) comes up on a new tile, the camera
  pans the least distance that shows the tile and the marker above it
  between the HUD and the dock, once per marker, so a phone's tutorial
  line never hides the tile it points at and no lesson points off screen.
  A step may name a `frame`, tiles brought into view with it: the
  Captain's step frames the Knight and the three Goblins, the Knight's
  ride the Goblins, and the arrival the Captain.
- **The line** is the coach's yellow plate
  (`[data-v7-region="tutorial"]`, `role="status"`) with the step's number
  ("12/36"), one or two short sentences, **Next** on a read step and
  **Skip tutorial**. The plate ignores the pointer; its buttons take it.
  In the technology screen the line stands under the title. The screen
  closes by itself after the research. The first-steps coach is silent
  while the tutorial runs and while its farewell is up; the commands the
  player gives in the tutorial count for the coach's record.
- **Skip tutorial** ends the forcing at once; the match goes on as an
  ordinary game (the Goblins still hold their corner until round 9, and
  the waves of round 7 still come).
- **Never a trap.** If, on the player's turn, the engine offers none of
  the step's commands (nor one of its group), or the unit of the card step
  is gone (a save resumed in a state the script did not expect), the
  tutorial ends quietly, as if skipped. Nothing else can go wrong: no other
  command is let through, so no Coin is spent off the script, and the
  Goblins never come near the lessons.
- **The record** is per browser profile, not per save
  (`pulpWars.ruleset7.tutorial.v1`: whether the tutorial was ever finished
  or skipped, the step a running tutorial is at, and the steps done early;
  a missing or malformed value is a new profile). A tutorial left with
  Save & quit resumes at its step; Restart in the tutorial match starts it
  over. A save of an earlier revision is refused as stale.
- **The menu.** **Tutorial** is the second button, after New game. For a
  first-time player (no saved game, Hints on with nothing of the coach's
  record done, no mission won, the tutorial never finished or skipped) it is the first and the primary
  button, and New game an ordinary one. With a saved game waiting, the
  first press turns the button into "Replace saved game?" and the second
  starts the tutorial; opening another screen takes the question back.
- The tutorial match records no campaign progress and no tribe stars (it
  is a mission in no chapter). No line names a tile coordinate. The
  `tutorial_complete` statistic is sent when the last step is done.
- **Tests.** `tests/unit/tutorial-v7.test.ts` plays the whole script on
  the engine (`tests/fixtures/v7-tutorial-play.ts`) with an idle opponent
  and checks every step, the Ore after Crafting, the mountain move and the
  Mine after Engineering, the Road's +1 population each and its two-tile
  reach, the Rally's Inspired and the Knight's three kills in one turn,
  four steps done in the other order, every pick of the reward panels, and
  the cue language at every step (each step's kind against its cue);
  `tests/unit/tutorial-v7.sim.test.ts` (sim tier) plays it against the
  Normal AI's Goblins with either set of picks;
  `tests/integration/tutorial-dom.test.ts` drives the interface (the full
  highlights with only the pulsing target let through, the nudge, the
  two-choice panel); `tests/integration/first-steps-canvas-dom.test.ts`
  draws the tap and look-here rings.

#### Help

Help is "How to play" (`src/render/help-text-v7.ts`): eight sections of a
few short lines each, an icon and a heading per section, the four target
marks under "Your turn", and the keys folded under "Keyboard". It is the
same in every match and for every faction, under 400 words. It has no
faction section, no cost or damage formula, no table and no coordinate; its
last line sends the player to a unit's `?` and to the Gallery. The full
rules stay in `docs/product/RULESET_7_CURRENT.md`.

#### Unit glossary

`src/render/unit-glossary-v7.ts` holds one entry (a name and one or two
plain sentences, at most 160 characters, no formula, at most one small
number) for every ability and trait of every faction's units and ships,
the Egg, the transport and the Giant Spider, every status chip of the unit
dock, and the terms of a unit card.

- **The unit `?` dialog** lists the unit's abilities and traits, then one
  line per status chip the unit wears now (the chip's own words as the
  name, so "Plague · 3 turns" keeps its count), then a closed "What the
  numbers mean" with Health, Attack, Defense, Movement, Range, Sight,
  Cover, Fortified, Hitting back, Veteran and Slots.
- **The recruit `?` dialog** and **the Gallery's unit detail** list the
  same abilities and traits; the Gallery has no second list of notes.
- The dock's chips keep their tooltips, which may
  be exact where the dialog is plain.
- **One name per mechanic, no universal lines** (bead
  `pulp_wars-2yc.63`). A line says what sets a unit apart: there is no
  Capture line (every land unit captures), and a ship's line is "Heals at
  Ports". A mechanic that is the same in several factions has one entry
  and one name everywhere it is shown (unit dialogs, action buttons,
  previews, Help, technology texts): Charge (was also Pounce and Strafe),
  Rally (Frenzy, War Drums; the unit it reaches is "Inspired"), Overrun
  (Ram, Rampage), Slips past (Ethereal, Prowl), Wrecker (the Mammoth's
  Trample), and Frost Bolt (the Sled's Bolas). The Triceratops's run-up is
  Gore (was Charge!), so Charge names one mechanic. Similar mechanics that
  differ in a number or a condition keep their names with parallel
  sentences (Psychic Command and Rally; Berserk; Push and Knockback; Tend
  and Repair; Splash and Bombs; Bones and Open to ranged; Unanswered,
  Splat and Terror). `tests/unit/unit-glossary-ui-v7.test.ts` fails when
  two entries share a sentence or a name for different mechanics, or a
  unit lists Capture. The table of names is in
  `docs/product/RULESET_7_CURRENT.md` section 11.
- **The unit card shows the unit only** (bead `pulp_wars-2yc.63`). Facts of
  the tile it stands on are not chips or stat terms of its card: no "On a
  Grave", Snow, Blizzard, On ice, Ice cover or Rockfall chip, and its
  Defense and Sight show no terrain cover, Snow cover, Field Defense, Walls
  or high ground term. Selecting the tile (a second tap on the unit) shows
  them: the Grave, Snow, Blizzard and Ice chips (the Ice chip's tooltip
  says who slides), and one chip per bonus the tile gives the unit standing
  there ("Cover +0.75 Defense", "Snow cover +25% Defense", "Ice cover",
  "Field Defense +1 Defense", "High ground +1 Sight", "Rockfall";
  `data-ground-bonus`). On a city center the city dock shows them, its
  Walls as its own Walls stat. The attack preview still counts all of them.

### Calm playback (bead `pulp_wars-2yc.49`)

How accepted commands are played back on the board: how fast units walk and
when the camera moves. The numbers live in
`src/render/canvas/playback-pacing-v7.ts` and
`src/render/canvas/playback-camera-v7.ts`; the board host applies them.
Nothing here changes a rule, an event or a saved game.

**Pacing.**

- An ordinary Move takes **240 ms a tile** at Normal animation speed, up to
  **1200 ms** for a whole Move (a path of six tiles or more walks faster).
  The viewer's own units and every other player's use the same time a tile;
  a stretch of another player's Move that the fog splits is timed by the
  tiles the viewer sees. (Before this bead a tile took 90 ms and a Move at
  most 900 ms, for every player.)
- A walk eases in and out: the unit speeds up over its first half tile,
  holds one pace, and slows down over its last half tile. Shoves keep their
  short, abrupt slides (120 ms for a Charge! push and a Boo! hop, 160 ms for
  a Knockback, a Bounce and a unit stepping aside; 200 ms a tile for a
  Tractor Beam pull). Every other step keeps its duration (a lunge 230 ms,
  a shot 280 ms, the hit 100 ms, a Build 180 ms, each faction cue its own).
- **A beat between units.** In another player's turn, the next unit starts
  walking no sooner than **120 ms** after the last one stopped. Time that
  already passed counts (the AI thinking, a camera glide), so nothing is
  added to a pause that is already there, and the same unit moving twice
  does not wait.
- **Fast** halves every duration, as before: a tile takes 120 ms, about
  what Normal took before this bead. The camera glide and the beat halve
  too.
- **The AI waits for the board** (bead `pulp_wars-2yc.59`). The AI decides
  a command in tens of milliseconds and a Move plays for hundreds, so on its
  own a long AI turn ran ahead of the board: the queue grew, playback
  hurried and the queue was cut, and the enemy's units jumped. While three
  of its boundaries wait to play, the AI therefore does not start on its
  next command; it decides it while the board plays the one before. An AI
  turn takes as long as its playback, and every command of it plays at full
  pace. Fast Forward, a hidden page (nothing is drawn) and a closed match
  never hold the AI. The controller asks a pacing gate before each AI
  command (`setAiPacingGate`); the DOM app view is the gate, and headless
  play has none.
- **No flicker between boundaries** (bead `pulp_wars-2yc.62`). The board
  never shows the game's latest view while it is ahead of the playback:
  between two queued boundaries it keeps the result of the one that just
  played, and a boundary queued while the board was idle shows the view
  before it at once. A crossfade (a reveal, a Build, a Disband, and every
  reduced-motion step) lays the view after over the view before, so only
  what changes fades; the rest of the map stays as it is.
- **The selection box goes with its unit** (bead `pulp_wars-2yc.84`). While
  a selected unit walks (a Move, the advance after a kill) the box is drawn
  where the unit is; while it lunges or waits the box stays on its tile. It
  never reaches the far tile before the unit.
- **Catching up.** When more than three boundaries wait to play (which the
  waiting AI no longer causes; a hidden page still can), playback shortens
  with the queue, down to 0.375 of Normal (90 ms a tile, the old Normal) at
  eight waiting; Fast never goes below the same floor. The existing last
  resort stays: past twelve waiting boundaries the queue is cut to the
  newest.
- **Out of view.** An event the fog hides has no step and takes no time. An
  event wholly off the canvas, when the player has taken the camera (below),
  plays at the 0.375 floor.
- **Long turns hurry** (bead `pulp_wars-2yc.114`,
  `src/render/canvas/playback-hurry-v7.ts`). A seat with fifty units makes
  seventy commands, and its turn took over half a minute to watch. The
  first **12** boundaries of one seat's turn that the viewer sees (those
  with steps) play exactly as above. From then on the turn is hurried: its
  time scale falls from 1 to the Fast setting's 0.5 by the 14th, to the
  0.375 floor from the 17th and, for what does not matter to the viewer, to
  **0.25** (a tile in 60 ms, still a walk) from the 20th. From the 17th on,
  what does not matter also skips the beat between units. The Fast setting
  starts at 0.5 and follows the same ramp; nothing is ever slower than calm
  playback would play it.
  - **What matters to the viewer** is an attack or ability cue on or next
    to (one tile, diagonals included) one of the viewer's units or cities,
    anything that hurts or removes the viewer's unit, a city of the
    viewer's changing hands, and a mission's wave. It keeps a readable
    beat: never quicker than the Fast setting's 0.5 before the 20th seen
    boundary, never quicker than the 0.375 floor after it, and never skipped.
  - In a hurried turn **the camera frames only what matters**; everything
    else plays where it is on a still map.
  - A hurried boundary that does not matter and **plays wholly off the
    canvas is shown at once**: no walk, no camera move, no step sound, one
    board draw with the next frame.
  - **The AI runs further ahead**: while the board hurries a turn, the AI
    waits for it only behind **9** queued boundaries (instead of 3), so it
    decides during a long attack instead of leaving the board idle while it
    decides a slow command; that stays below the twelve-boundary cut.
  - The viewer's own commands, and every seat's next turn, start calm again.
    Nothing here changes an AI command, a rule or a save.
- **Fast Forward** and the Fast setting's skip are unchanged: Fast Forward
  finishes queued playback at once.

**The camera during another player's turn** (and the neutral turn inside the
viewer's own End Turn).

- **The comfort zone** is the map region the top HUD and the open dock leave
  free, inset by 15% of its width and of its height on every side (and by
  at least half a tile, so a unit in the zone is drawn whole).
- **Hold still.** Before a step plays, its tiles are checked: a Move's whole
  visible path, an attack's attacker and target, a cue's source and
  targets, a built improvement's tile. If every tile's centre is inside the
  comfort zone the camera does not move at all. A group of units moving in
  one area therefore plays on a still map. The camera never follows a
  walking unit.
- **Frame once.** If a tile is outside the zone, the camera moves once, at
  the same zoom, before the step starts: the event is centred in the free
  region together with the later steps of the same command and the same
  player's queued commands (up to eight) that fit the zone with it. An
  event too wide for the zone is centred alone when it fits the free
  region; one longer than that keeps where the Move ends inside the zone.
  The camera then shows no void beyond the board's edge where the board is
  larger than the region, so an event in a corner of the map is framed near
  the screen's edge.
- **Glide, never cut.** The move is a critically damped spring: it starts
  from rest, covers most of the way early and eases onto its target with no
  overshoot. It takes **260 ms** for a nudge, growing with the distance to
  **600 ms** from one long side of the canvas on. A move across several
  screens takes the same 600 ms (it travels faster; there is no fade). The
  step, and its sound, start when the camera rests.
- **Player input wins.** A pan, pinch, wheel, zoom button, cursor key or tap
  on the map stops a glide where it is and takes the camera for the rest of
  that player's playback: their later events no longer move it (the ones
  off the canvas play quickly). The next player's playback is followed
  again.
- **What is framed.** Another player's Moves, attacks, builds, Disbands and
  ability cues, and the neutral units' steps. The viewer's own commands
  never move the camera. A step the fog hides does not exist for the
  viewer, so it never moves the camera.
- **Reduced motion.** The same comfort-zone rule decides whether the camera
  moves; when it must, it cuts to the framed position instead of gliding.
- A finished or skipped presentation puts a gliding camera on its target.
  Opening Settings pauses a glide with the rest of the playback.

The same glide replaces the 180 ms pan that frames an aimed ability or a
Kaboom! preview above the dock. The new-match framing, a resize and the
keyboard cursor's nudge still cut: there is nothing to glide from, or the
move answers a key directly. The game has no next-unit control, city jump
or start-of-turn camera move to change.

Evidence script: `scripts/browser-enemy-camera-review-v7.ts` plays a
hand-built list of moves on the real board in headless Chrome and records
the camera at every frame.

## Current CHIBI board look (visual direction, October 2026)

This overlay applies to the CHIBI art set of the current Ruleset 7 route
(bead `pulp_wars-3tq.6`; rules and evidence in
[the visual direction](../art/VISUAL_DIRECTION_2026-10.md#13-live-default)).
It is what a player with no stored preference sees. Where a later section
describes the CHIBI seat badge, the always-on vertical HP bar, the unit
outline glow as the ready cue, dashed territory borders or black-cased
Roads, that text now describes the **Classic look** developer option
([section 11](#11-settings-and-pause)).

- **No base plates; the faction says whose a unit is** (bead
  `pulp_wars-w5j.3`, [section 20 of the visual direction](../art/VISUAL_DIRECTION_2026-10.md#20-faction-looks-instead-of-base-plates)).
  Every player plays a different faction, and every faction's units,
  portraits, cities and ships are in fixed faction colours, so the look
  tells players apart. A land unit (and an Egg) stands on a faint neutral
  ground shadow; a unit on water and a flyer have none. Ships and the
  embarked transport are the owner faction's own (a Human cog, an Undead
  ghost ship, a Martian hover-boat, ...), with no ring and no
  player-coloured sail. The owner colour, which is the faction's own (bead
  `pulp_wars-b5f.4`, [FACTION_COLOURS.md](../art/FACTION_COLOURS.md)), stays
  on the territory border only. (Until w5j.3 units stood on a seat-shaped plate in
  the player colour, and ships kept a player-coloured sail in a thin ring.)
- **No numbered seat badge** is drawn on units or cities.
- **HP bar only when damaged:** a short horizontal bar under the feet (dark
  track; green, amber at two thirds or less, red at one third or less). A
  unit at full health has no bar. A garrisoned unit's bar is shorter and
  sits under its reduced sprite. The bar stays inside the cell, above the
  territory border and the selection outline.
- **Yet-to-move cue (bead `pulp_wars-2yc.29`, the user's request of
  2026-10-07; it replaces the calm thin ring of `pulp_wars-w5j.3`).** In the
  viewer's own turn each of its units shows one of three states
  (`unit-turn-state-v7.ts`):
  - **Fresh** (the engine offers it a Move): a thick cream ring on a dark
    casing round its feet, a pool and an outer line of the viewer's colour,
    a ripple that leaves the ring once per 1.6 s, and a small cream chevron
    bouncing over its head.
  - **Active** (not handled and it has not acted, no Move left): the thin
    cream ring as before.
  - **Can attack** (bead `pulp_wars-2yc.110`, the user's test of
    2026-10-26): it has acted (it moved, was set down by a Beam Down, a
    Saucer's or a Mothership's, or attacked with an Overrun, a Feast or a second shot
    pending) and the engine still offers it an attack: the same ellipse
    broken into eight long dashes in the Attack mark's red `#ff655f` on the
    marks' dark casing, still (no pulse, no chevron). It reads from the
    commands on offer exactly as the dock's `Can attack · can't move` chip
    does: an Attack, or an ability offered only with a hostile unit to hurt
    or take (Barricade attack, Board, Bomb Run, Whirl, Swallow, Stomp, a
    Tesla Tower Zap); Wait, Promote, Disband, Kaboom and the disabling
    spells do not count. One constant, `CAN_ATTACK_CUE_V7` in
    `unit-turn-state-v7.ts`, switches it off.
  - **Spent** (handled, no attack left): no cue at all; the unit keeps its
    default look.
    (For a few hours on 2026-10-07 a spent unit's sprite was dimmed; the
    user found that overkill and it was removed.)
    The states follow the newest view at once and hold through an animation.
    The cue is an ellipse at the feet and a mark over the head, never a tile
    outline, so it is not one of the four target marks
    ([Board targeting](BOARD_TARGETING.md)); reduced motion draws it still.
    Outside the viewer's turn, and for an Egg, units are drawn plainly. The
    dock still says **Needs action** or **Handled**.
- **Feedback animations (bead `pulp_wars-2yc.29`).** Presentation only;
  the state changes at once and no animation blocks input or the AI.
  - **Coins.** Every Coin the viewer gains hops up out of the tile that
    earned it (300 ms) and is tossed to the HUD counter on a parabola: 1.0
    to 1.3 s, its top a third of the way high (70 to 220 px, 43% along),
    bowing upward, or to the right for a way that is nearly straight up; a
    toss that would leave the screen is kept lower. The coins of a source
    follow one another 125 ms apart, each on its own arc. The counter counts
    each coin as it lands, with a soft pulse, and always ends on the true
    balance (`coin-flight-layer-v7.ts`, `feedback-motion-v7.ts`,
    `feedback-plan-v7.ts`). A few sprites per source, 24 on screen at most;
    an off-screen source's coins enter from the nearest edge. The layer is
    above the board, the dock and the HUD and below toasts and dialogs.
  - **Population.** One icon per point (six per city at most) hops from the
    source tile to the city; on arrival the city hops and its meter fills. A
    level-up then shows a gold ring, and its reward dialog opens after it
    (never more than 2.5 s after the command).
  - **Road link (bead `pulp_wars-v56v`).** Road population
    ([section 9.3](../product/RULESET_7_CURRENT.md#93-road-population-and-land-trade))
    has no event, so the feedback plan compares the viewer's capital-rooted
    Road network (`naval.networkCityIds`, `naval.networkRoads`) before and
    after every boundary, in the viewer's turn and in watched AI turns
    (`roadLinkChangesV7` in `feedback-plan-v7.ts`). When a city of the
    viewer joins the original capital's network (a Road built, a city
    captured onto the Roads, the capital won back), one population icon
    leaves the top pip of each city and hops to the other along the Road,
    one small arc per Road tile (210 ms a tile, 0.48 to 1.6 s in all), and
    lands on the pip of the other city that fills next: that city's meter
    ticks up, the city hops and the pip sparkles. Several links of one
    command go nearest first, 160 ms apart; 12 Road icons at most. A lost
    link (a Road cut, a linked city or the capital lost) is quiet: the
    emptied pip rises a little and fades (700 ms), with no sound. The
    landing point is the chibi pip column.
  - **Road link, reduced motion.** No icon flies: the meters show at once
    and both cities' pips have a still gold glow for 1.4 s; a lost link
    shows nothing.
  - **Favour (bead `pulp_wars-mch9.17`,
    [the Cultists](../product/RULESET_7_CULTISTS.md#143-how-it-reads-on-the-board-without-text)).**
    A Cult player's HUD has a Favour chip beside the Coins: a candle, the
    number and the cap after it in a smaller grey ("12 / 30", the Cult
    redesign, bead `pulp_wars-mch9.42`), in the Cult's hue (`--pw-emerald`
    on its mint fill), at every width. At the cap the chip turns the
    warning amber (`--pw-amber` on `--pw-amber-fill`, `data-full`): anything
    more is lost. Its tooltip and accessible name say the cap, "Full" at it,
    and the Hunger the player's bound Heralds will eat ("Hunger −2 a turn",
    `data-hunger`). Favour the viewer gains flies to it as candles in the
    coins' layer and by the coins' rules (the same hop, toss, stagger, cap
    and count: the chip shows the true Favour less what is still on its way
    and pulses as each candle lands): from the victim's tile for a Sacrifice
    or a Seizure, from the city for an Offering, from the tile of a daemon's
    victim for its kill (`FAVOUR_GAINED` names no tile, so the plan takes
    the tile of what earned it, the event before it), and at the Start Turn
    one candle from each own Summoner that paid the trickle (the plan reads
    them off the strands of the view before the check). Only what was
    banked flies; the part above the cap slides out of the chip's right
    edge as a small "N lost" tag in the loss red that fades (1.4 s, once the
    candles are in), and the Favour the Heralds eat at the Start Turn slides
    out the same way ("−2"). The chip turns amber as the last candle lands.
    An Offering's two pips rise and fade from the city's column one after
    the other, as a lost Road link's pip does. Another seat's Favour flies
    nowhere. With reduced motion the chip shows the number at once and
    nothing flies, fades or drops; the toast carries the numbers either way
    ("Offering: +6 Favour, −2 population", "Knight Seized: +18 Favour (8
    lost)", "Initiate Sacrificed: +2 Favour", "Favour full: 1 lost" for a
    gain no other notice names, and to the victim's owner "Player 1 Seized
    your Knight"). A preview near the cap says the same: the victim's label
    "+12 (7 lost)" and the Offering's "3 lost" chip. A bound Herald's card
    carries a "Hunger 2" chip (any viewer).
  - **The channel (bead `pulp_wars-mch9.18`,
    [board targeting, section 3.8](BOARD_TARGETING.md#38-the-cultists-the-channel-bead-pulp_wars-mch918)).**
    A Horror arrives in a green ring that bursts upward; a new strand is lit
    by a bead that runs from the channeller to the daemon; a broken strand
    flashes red and its link flies apart; a Boo! throws out startle lines
    and each scared unit hops its one tile; a
    daemon that fails its check bursts its collar. Each plays once, 260 to
    620 ms, and another player's frames the camera as its moves do. With
    reduced motion each holds one still frame and nothing travels. The
    toast names what the board might not explain: "Strand broken: it was
    hurt", "2 strands broken", "Your Horror is Unbound", "Horror bound
    again", and for a Herald its seat could not feed "Your Herald went
    hungry and broke loose" (the Cult redesign, bead `pulp_wars-mch9.42`).
  - **Rituals, hexes and tricks (bead `pulp_wars-mch9.19`,
    [board targeting, section 3.9](BOARD_TARGETING.md#39-the-cultists-rituals-hexes-and-tricks-bead-pulp_wars-mch919)).**
    A rite's mark is chosen on the board, which previews it, and begun by
    choosing it again or by the dock's Begin. The chalk runs round a new
    circle; a fizzled one gives off grey smoke; the star falls and bursts
    over its nine tiles before each hit is shown; the Herald arrives in a
    pillar of green light; a Cowed city gets rings and "KNEEL!"; a Ribbit's
    spark flies from the Hexer and pops; a swap swirls on both tiles; a
    Tentacle rises and sinks in a teal splash and its coil closes on the
    unit it grabs; leaflets flutter up from a
    village taken with Pamphlets. Each plays once, 320 to 700 ms, with one
    still frame under reduced motion, and the toast names what the board
    might not ("Star-fall begun: it completes at the start of your next
    turn", "Your Knight is a frog until your next turn ends").
  - **End Turn's question.** With a daemon of the player's short of its
    Control, End Turn opens a small dialog over a scrim before anything is
    sent: "The Horror will be Unbound.", the count ("0 / 1"), Back and End
    turn. Back and Escape return focus to End Turn; the dialog fits a
    320 px phone. The same dialog asks when the next Start Turn cannot feed
    a bound Herald after the trickle: "The Herald will go hungry and break
    loose." with a "Hunger 2" chip (bead `pulp_wars-mch9.42`).
  - **Territory click.** A click or tap on a tile inside a city's territory
    hops that city (any player's visible city); a click that gives an order
    does not.
  - **Promotion.** A unit that reaches the kills hops inside a ring of
    sparkles; from then on the Promote button's icon, a military medal,
    floats over it until it is promoted or dies: always centred on the unit
    and just above its top, for every kind of unit and wherever it stands,
    with no disc under it, and drawn over a city's name plate. It bobs for
    the viewer's unit; for another player's visible unit, whose kills are
    public, it is smaller and still.
  - **Capture flag (bead `pulp_wars-6ajn`).** In the viewer's own turn,
    each of the viewer's units the engine offers Capture right now (a
    neutral village, or a city centre it may take; the same offer as the
    dock's Capture button) shows a small flag in the viewer's colour on a
    gold-tipped pole over its head, in the Promotion marker's slot, size,
    halo and bob. A unit that only just walked, surfaced or was set down on
    the place shows none until its next turn, when the capture becomes
    legal; the flag goes once it captures, moves off or acts otherwise (a
    Wait leaves it, since the unit may still capture). Only one mark fits
    over a head: the flag wins over the Promotion medal, which comes back
    once the place is taken, and over the ready chevron. Other players'
    units never show it.
  - **Reduced motion** (the Motion setting or the system preference): no
    flight and no hop; the counter, the meter and the marker show at once.
    Fast animation speed halves every duration; Fast Forward and a cancelled
    presentation finish everything at once.
  - **Sound.** The coin sound waits for the first coin to land and the
    level-up sound for the ring. A new Road link plays a soft
    `special.sparkle` (half level) once, when its first icon lands (at once
    in reduced motion).
- **Cities** fly no pennant (bead `pulp_wars-b5f.4`, [section 21 of the
  visual direction](../art/VISUAL_DIRECTION_2026-10.md#21-faction-colours-and-the-pennants-retired)):
  every faction's city is its own art, so the city and the faction-coloured
  border say whose it is. The capital has the gold crown in its cell's
  top-right corner. A faction city without a usable direction raster keeps
  its classic art in its owner recolour, with no seat badge. (Until b5f.4 a
  code-drawn swallow-tailed pennant in the player colour flew from each
  city, carrying the seat's shape, gold for the capital.)
  Population pips and the Field Defense badge are unchanged.
- **Ports, Shipyards and every other improvement** carry no owner colour
  (the Port and Shipyard pennants were retired with the city pennants): the shared set (Farm as
  beds of mixed vegetables, Lumber Camp, Windmill, Sawmill, Forge, Workshop,
  Market, Monument) and the neutral Village are drawn as authored. A few
  of them take the look of the faction that owns their territory, and
  Undead territory has its own Grass: see the
  [faction buildings overlay](#current-ruleset-7-faction-buildings-overlay).
- **Human units, portraits and City 1 to 3** use the direction's art in the
  faction's fixed crimson and gold for every player, on the board and in the
  docks, training cards and technology cards. **Goblin units, portraits
  and City 1 to 3** (bead `pulp_wars-3tq.9`) likewise use fixed faction
  colours for every player: olive goblins, darker green orcs and a dark
  green troll in brown leather, rust and gunmetal scrap, and the fireworks
  cart. Undead and Dinosaur units and portraits keep their player-coloured
  garments.
- **Undead (bead `pulp_wars-3tq.12`).** The Undead are converted too, which
  replaces what the bullets above say about them: every Undead land
  unit, its portrait and the Raise Dead, Devour, Wail and Frenzy icons use
  the direction's art in fixed colours (pale bone, near-black cloth, pallid
  ash grey flesh, one violet accent) for every player, on the board and in
  the docks, training cards, technology cards and Help. An Undead city is a
  dark slate necropolis with bone trim and violet windows (no pennant since
  bead `pulp_wars-b5f.4`; the capital has the crown). The Wail, Lich splash, Raise Dead and
  spirit wisp effects are violet, with violet rings; the Raise Dead target
  preview is violet like the Wail radius. Plague and Bitten markers, the
  cure sparkle and Grave markers are unchanged. A raster that fails to load
  falls back to the classic Undead asset of that piece. See
  [the Undead production section](../art/VISUAL_DIRECTION_2026-10.md#17-undead-production).
- **Dinosaur (bead `pulp_wars-3tq.13`).** The Dinosaurs are converted too,
  the last of the four factions, which replaces what the bullets above say
  about them: every Dinosaur land unit, its portrait, the Egg and the Lay
  Egg, Hatch and Stampede icons use the direction's art in fixed colours
  (deep blue hide with a navy back and a cream belly, tawny spotted fur on
  the cavemen, one red-orange accent, and a body pattern per species) for
  every player, on the board and in the docks, Lay Egg cards, technology
  cards and Help. An Egg is cream with orange speckles and carries no player
  colour: it stood on a plate as wide as a large unit's until bead
  `pulp_wars-w5j.3` (now the neutral ground shadow: an Egg is always the
  Dinosaur player's), and its countdown chip keeps the owner-coloured ring. A
  Dinosaur city is the bone-and-hide camp with tawny tents (no pennant since
  bead `pulp_wars-b5f.4`; the capital has the crown). The growth chevrons and scale, the Charge!,
  Acid and Armoured previews, the dust, flash, shell and ring cues and the
  War Drums icon are unchanged. A raster that fails to load falls back to
  the classic Dinosaur asset of that piece. Only the shared ships still
  carry a player-coloured part (the sail). See
  [the Dinosaur production section](../art/VISUAL_DIRECTION_2026-10.md#19-dinosaur-production).
- **Territory borders** are one thin solid line in the owner's faction
  colour (Human crimson, Undead violet, Goblin hazard yellow, Dinosaur
  red-orange, Martian magenta, Ice Folk ice blue, Dwarf signal green, Candy
  cotton-candy pink) with a
  soft dark casing; a border shared by two owners alternates their colours.
- **Roads** have no black casing. Terrain, resources and Treasure keep their
  art, drawn at lower contrast.
- **Unchanged:** Field Defense, the faction badge of a stand-in sprite,
  Plague and Bitten markers, Grave markers, Egg countdown chips, growth
  chevrons, landing markers, Kaboom! and other previews,
  selection and target outlines, and every dock, dialog and label.
- **Loading.** The direction's art loads with the rest of the CHIBI set. A
  piece is not drawn until its raster is ready (never the previous art
  first), and a piece whose direction raster fails to load falls back to its
  classic asset alone.
- **Loading screen** (bead `pulp_wars-2yc.6`). The game loads all the art of
  its look before the first screen: every faction's units, portraits,
  buildings and cities, terrain pieces, effects and icons. While that takes
  longer than 150 ms the page shows the loading screen (bead
  `pulp_wars-502h`): the title scene, the diorama of the game's own art,
  with a cream plate over its sky holding a crest, the label "Loading", the
  percentage and the progress bar. Without a menu the scene uses the whole
  width, its two flyers on either side above the plate. The scene's own
  files are loaded first; until all of them are in, a plain sky over
  grass, its horizon where the scene's ground will be, stands in for it,
  so no piece is ever drawn half-loaded or broken. The scene then appears
  whole (a short fade with full motion) while the bar shows the rest. The
  bar (`role="progressbar"`, labelled by "Loading"; the percentage is hidden
  from assistive technology) eases only with full motion, and under reduced
  motion (the system setting, or the game's Motion setting once stored)
  the scene is a still picture. After it, a sprite seen for the first time
  is drawn at once, in a match, the Gallery or a dialog. An image that
  fails to load does not hold the game back: it loads when first needed,
  with the fallback above. See
  [Asset preloading](../architecture/CLIENT_ARCHITECTURE.md#asset-preloading-pulp_wars-2yc6).

## Current Ruleset 7 revision 9 overlay

This overlay applies to the current Ruleset 7 game. The Ruleset 6 route the
sections below were written for is retired (`pulp_wars-lky5`).

- The current Original tree has five visible branches and 23 technologies.
  Dry Land keeps all three Naval cards visible in a disabled state; their
  detail says `Unavailable on Dry Land maps` and offers no research action.
- Unit docks show a short tactical role and compact Inspired and Overrun cues (a Tended one until `7r157`). Rally, Tend wounded, Land grant, Cultivate, Blast, and
  Shipyard use icon-first contextual actions; their explanations remain in the
  `?` or technology detail.
- Training buttons show the actual offered cost after an active same-city Forge
  or selected active Shipyard discount. Shipyard tiles show preserved visible
  resources, blockade state, and the active `Ships −2` benefit.
- Windmill, Sawmill, and Forge use adjacent same-owner contributors. Workshop
  requires a same-city basic improvement. Market shows its 1-Coin base plus
  adjacent family income without requiring a Road.

## Current Ruleset 7 revision 12 overlay

- No technology is researched at match start. While the player has researched
  nothing, every offered tier-1 card shows `Free` instead of a Coin price, its
  detail says the first technology is free, and its research action reads
  "Research … for free". A Dry Land Naval card keeps its ordinary price.
- A Raider that survives an attack stays selected; its offered escape Moves use
  the ordinary move highlight, and the unit card shows the tactical cue
  `Escape: may move again` plus an Escape status chip. The Raider `?` detail
  explains Escape. No new raster art is used.

## Current Ruleset 7 revision 13 Undead overlay

This overlay implements
[Undead spec section 10](../product/RULESET_7_REVISION_13_UNDEAD.md#10-ui-requirements);
the Undead rules are part of
[Ruleset 7: current rules](../product/RULESET_7_CURRENT.md). A match without
an Undead seat looks and behaves exactly as in revision 12.

- Setup always shows a labelled **Factions** group with one faction select
  per seat ("Your faction", "Player N faction"), offering Human and Undead
  (and, since revision 17, Goblin, since revision 19, Dinosaur, and since
  `pulp_wars-t6s.4`, Martian; see the
  [Goblin overlay](#current-ruleset-7-revision-17-goblin-overlay), the
  [Dinosaur overlay](#current-ruleset-7-revision-19-dinosaur-overlay), and the
  [Martian overlay](#current-ruleset-7-martian-overlay)), all Human
  by default (since `pulp_wars-w5j.1`, distinct defaults and no repeated
  faction: see the
  [unique factions overlay](#current-ruleset-7-unique-factions-overlay))
  and resized with the opponent count; the launched setup carries
  each seat's choice. There is no URL parameter or development flag for it
  (`pulp_wars-vkq.16` removed the former `?undead=1` flag). Saves with Undead
  seats resume and play like any other save.
- Every unit is named by its owner's registration (Skeleton, Ghoul, Banshee,
  Zombie, Necromancer, Lich, Vampire, Abomination) in the dock, `?` detail,
  training buttons and help, the map cursor description, and notifications.
  Technology, research offers, rewards (Militia "A free Skeleton",
  Abomination) and Help use the viewer's faction text. In a match with an
  Undead seat the leaderboard shows a faction chip per player and the turn
  status reads "Player N (Human|Undead) is playing…".
- Art: CHIBI paints the approved Undead unit, portrait, Frenzy icon, and
  Grave rasters ([Undead faction art](../art/factions/UNDEAD.md)). LEGACY,
  and any CHIBI Undead land subject without a usable raster, uses the
  placeholder (Undead ships are the Undead ghost ships in the default look
  since bead `pulp_wars-w5j.3`, and the shared Human ship art in the
  Classic look and LEGACY):
  the Human sprite of the role plus a bone skull badge on a near-black disc
  (legacy: right of the sprite above the HP bar; CHIBI: the cell's top-left
  corner), distinct from owner colour. In the default CHIBI look that
  stand-in is the Human direction sprite (crimson and gold). DOM unit art,
  training buttons,
  recruit help and reward art follow the same rule. On an Undead seat's
  board (since `7r156` nobody else is shown one) an explored Grave is a
  small code-drawn tombstone marker in its tile's bottom-right corner, drawn
  above units (see the
  [playtest round 3 overlay](#current-ruleset-7-playtest-round-3-interface-overlay));
  the registered CHIBI Grave raster is no longer drawn on the board. The tile
  dock shows a Grave chip (a unit standing on one shows no chip for it since
  bead `pulp_wars-2yc.63`: the Grave is the tile's).
- Selecting an own unit previews its offered revision-13 command on the
  board: a Banshee's radius-2 Wail area with per-target damage (red for a
  kill), a Necromancer's Graves that will rise ("Rise"), and a Ghoul's
  Devour heal. The dock buttons Wail, Raise Dead and Devour carry a summary
  chip and a full `aria-label` with the same preview. Rally reads "Frenzy"
  and Inspired "Frenzied" for Undead support.
- In a match with an Undead seat, an attack target whose attacker splashes
  (Lich, Battleship) shows its splash ring and per-unit splash damage when
  the keyboard cursor or mouse is on it (always when it is the only splash
  target). Lifesteal heals and Infect risings appear as a second preview
  line ("Heal +N", "Rises as Zombie") and in the cursor description.
- Restless: an own Undead land unit outside its territory shows a
  "Restless" cue, the `?` detail explains it, and a damaged unit that would
  otherwise recover shows an `aria-disabled` Recover action explaining why.
- `DEAD_RAISED`, `GRAVE_DEVOURED`, `WAIL_RESOLVED`, `UNIT_INFECTED` and
  `GRAVE_CREATED` animate on the effects canvas and are announced in the
  live region; all but Grave creation also show a toast.

### Vampire and Banshee rework (bead `pulp_wars-iqhp`)

The interface of the
[Vampire and Banshee rework](../product/RULESET_7_CURRENT.md#1712-the-vampire-and-banshee-rework)
(`pulp_wars-ty6i`). Every cue reads only the public `terrorThisTurn` and
`feastedThisTurn` view lists, the units' public activations, the public
previews and the offered commands, so a match without an Undead seat shows
none of them. The marks are code-drawn in the Wail preview's violet on the
Undead badge's near-black disc (no raster yet).

- **Bat Escape.** After a Vampire attacks and survives, its offered Moves
  are Escape flights: each landing is flying reach, a violet dotted outline
  with a faint violet tint and a bat in the tile's top-right corner. A
  flight that passes over a unit draws a faint dashed arc from the Vampire
  to the landing; the focused landing (or the only one) draws its arc at
  full weight with an arrowhead and a bat at its apex. The cursor
  description reads "Bat Escape: flies up to 2 tiles, over units and past
  enemies", how many units it flies over, and that it ends the turn; the
  dock adds a "Bat Escape" legend and a "Bat Escape" chip (the engine's
  Escape status, named for the flight; bead `pulp_wars-eu3r.9`). On the
  Escape Move, bats swirl up round the Vampire and stream along the arc to
  the landing before it moves (`special.puff`, twice); reduced motion holds
  the swirl still.
- **Feast.** An attack preview that Feasts adds "Feast: full heal, attack
  again" (its first attack) or "Feast: full heal" (its second) to the
  second line, after "Heal +N"; the semantic label says the kill heals it to
  full and whether it may attack once more. The kill plays a ring of blood
  drops closing on the Vampire with a red "+N" (the whole heal) and
  "Feast!" (`support.drain`), the live region and a toast say "Vampire
  feasted: healed to full and may attack again", and while the Feast attack
  is offered the dock shows the engine's "Feast" chip and a violet prompt:
  "Feast! It healed to full HP and may attack once more this turn, or fly
  off with Bat Escape."
- **Wail and Terror.** Each Wail target's board label adds "· Terror" when
  it survives the damage (`previewWailV7`'s `terror`), the Wail button's
  chip adds "· N Terror", and its description marks each such target
  "(terrified)" and ends "Terror: the N terrified enemies won't strike back
  this turn". After the Wail a screaming-face flicker shivers over each
  terrified unit (`support.dark`), the notice adds "N terrified (no
  strike-back this turn)", and every terrified unit of any owner carries
  the Terror glyph (a pale screaming face on the near-black disc with a
  violet rim) in its status column after its afflictions, frost and
  Berserk; the cursor says "Terror: will not strike back this turn" and
  the dock shows a "Terror" chip with that sentence for any owner.
- **Won't strike back.** An attack preview on a terrified defender says
  "Won't strike back (Terror)" (the combat preview's `TERROR` reason), and
  the attack's notice says "The Fighter was terrified and didn't strike
  back".
- **Ethereal.** A Banshee's Move to a tile it reaches only past an enemy
  zone of control (on a Road, the only way its one Move reaches two tiles)
  is hatched in violet with a ghost wisp in its corner, the way the Berserk
  reach is hatched in orange; the cursor and an "Ethereal reach" legend
  name it.
- **Help.** The unit `?` details and the Gallery list Bat Escape, Feast,
  Terror and Ethereal from the unit glossary, and the "Feast", "Bat
  Escape" and "Terror" chips explain themselves.

## Current Ruleset 7 revision 14 Plague and Bitten overlay

This overlay implements the UI of the
[revision-14 balance overlay](../product/RULESET_7_REVISION_14_BALANCE.md)
(`pulp_wars-vkq.19`). Every cue reads only the public `plagued` and `bitten`
view lists, public previews, and projected events, so all viewers see the same
statuses and a hidden Lich is never named. A Human-only match changes only by
the two economy texts below.

- **Map markers.** A plagued unit shows a green-grey miasma cloud on a dark
  disc and a bitten unit a bite of two jaws on a dark red disc; a unit with
  both shows both, stacked. They are code-drawn and share one frame per art
  set: LEGACY left of the sprite between the Field Defense symbol and the seat
  badge, CHIBI in the cell's left strip (just right of the classic look's HP
  bar; the default look draws no bar there), clear of the Undead badge,
  Field Defense corner, the base plate, Inspired status and capital crown. The
  markers are named by the subjects `STATUS:PLAGUED` and `STATUS:BITTEN`; a
  later art bead may supply rasters through the renderer's `afflictionArt`
  hook. The map cursor description adds "plagued" and "bitten".
- **Dock and `?` details.** The unit dock shows a "Plague" or "Bitten" chip
  (icon plus word) whose accessible name and title hold one sentence: Plague
  costs 2 HP at the start of each of the unit's turns and spreads to adjacent
  living units until its Lich dies or a Captain tends it (the source reads
  "your Lich", "Player N's Lich" or "a hidden Lich"); Bitten says the unit
  rises as the biter's Zombie on death unless a Captain tends it. The `?`
  details repeat each sentence. Undead Lich, Zombie and Vampire details list
  Plague, Bite and Unanswered; in an Undead match a Captain's Tend reads
  "Heals the wounded units next to it by 4." and names the cures. Help
  adds the Plague, bite and Vampire tips for every non-Undead viewer (Human
  or Goblin) in a match with an Undead seat; Undead viewers get the Undead
  tips instead.
- **Disband.** An own plagued or bitten unit that would otherwise be offered
  Disband shows an `aria-disabled` Disband action whose name explains
  "Plagued units can't Disband." or "Bitten units can't Disband." (Plague
  first when both apply).
- **Previews.** In Undead matches Tend Wounded carries a chip (`+4 HP · 2 cures`) and a full `aria-label` of its exact heals and cures, and selecting
  the Captain labels each target on the board (`+4 HP`, `Cure`, `+4 · Cure`).
  An attack preview's second line adds "No retaliation" (Vampire), "Plagues
  target" or "Plagues N targets" (Lich), "Bites", "You get bitten",
  "Rises as Zombie (bitten)" and "You rise as enemy Zombie (bitten)"; the
  semantic label names the plagued units. The Lich splash ring marks each newly
  plagued splash target (`−4 · Plague`). A Wail target that dies bitten reads
  `−N · Rises` and the Wail description says "(dies, rises as a Zombie)".
- **Events.** `PLAGUE_DAMAGED` and `PLAGUE_SPREAD` pulse a miasma ring on the
  visible units (damage also shakes each unit), `PLAGUE_CLEARED` pulses a cure
  ring, and `BITTEN_UNIT_RISEN` a red rising pulse. The live region announces
  "Plague hit N of your units", "Plague spread to N units", "N units fell to
  Plague" (`UNIT_DIED` cause `PLAGUE`), "Plague lifted from N units", "A bitten
  Fighter rose as Player N's Zombie" and "Tend cured Plague on N and a bite";
  Plague damage and spread toast only when they reach the viewer's units.
- **Economy text (E2, every match; revision 16 numbers).** The Coins tooltip
  ends "Commerce earns trade. City income: Level (max 4) + capital + trade +
  Markets." and Commerce no longer lists "Market income is doubled". The
  Market formula reads "Market: 1–3 Coins (1 + adjacent families, max 3)".
  The per-city income shown in the city panel and the Coins projection use the
  capped level term, so they equal the Start Turn income.
- **Revision 15 duration** ([overlay](../product/RULESET_7_REVISION_15_BALANCE.md#7-ui-text)).
  The Plague chip reads "Plague · N turns" (N = the public remaining turns,
  3 to 1) and its sentence says "−2 HP at the start of each of its next N
  turns, then it ends", adding "at the first it spreads to adjacent living
  units" only while N is 3, and ends "It ends sooner if that Lich dies or a
  Captain tends it." The Lich ability text and both help tips say Plague
  lasts 3 turns and spreads on the first. `PLAGUE_EXPIRED` plays the cure
  ring and is announced "Plague wore off N of your units" (or "Player N's
  units"); it toasts for the viewer's own units.

## Current Ruleset 7 revision 17 Goblin overlay

This overlay implements
[Goblin spec section 11](../product/RULESET_7_REVISION_17_GOBLINS.md#11-ui-requirements)
(`pulp_wars-0ao.5`). Every cue reads only public views, public previews
(`previewKaboomV7`, `previewAttackExplosionsV7`, `queryCombatPreviewV7`,
`publicUnitStats.goblin`) and projected events. A match without a Goblin seat
looks as in revision 16 apart from the extra faction option.

- **Setup.** Every seat's faction select offers Human, Undead and Goblin
  (and Dinosaur since revision 19 and Martian since `pulp_wars-t6s.4`;
  default Human); the launched setup, saves and resume keep Goblin seats.
- **Labels.** Units are named by their owner's registration (Goblin, Wolf
  Rider, Bomb Chucker, Orc Brute, Orc Warboss, Rocket Cart, Scrap Buggy,
  Troll). The dock shows a "Goblin" faction chip; CHIBI paints the reviewed
  PixelLab Goblin sprites: in the default look the fixed-colour art of bead
  `pulp_wars-3tq.9` (sprites, portraits and cities alike), and with the
  Classic look developer option the player-coloured sprites of
  `pulp_wars-0ao.8` (which replaced the `pulp_wars-0ao.4` placeholders).
  LEGACY (or a CHIBI Goblin subject
  without a raster) draws the Human art with an olive goblin-head badge on
  charcoal. Training, recruit help, rewards and CHIBI technology cards use
  the Goblin PixelLab portraits (`PORTRAIT:GOBLIN:<ROLE>`) wherever a Human
  card shows a portrait, and the Goblin map sprite where it shows a sprite;
  boats keep the Human ship portraits. Goblin cities use the shared
  settlement art (no Goblin city tint). Rally reads "Berserk"
  (`pulp_wars-w49.36`; "WAAAGH!" before `pulp_wars-w49.35`; its button
  shows the PixelLab `ICON:ACTION:GOBLIN:RALLY` grey tin megaphone in CHIBI,
  `pulp_wars-0ao.14`, and the Rally art in LEGACY), with the rule as its
  tooltip and a chip with the number of units it reaches ("3 units"); a
  Berserk unit wears an orange double-chevron glyph in its status column
  and a "Berserk" status chip, and its Moves that only Berserk gives it
  (the extra tile, or past an enemy zone of control) are tinted orange
  with the same chevrons and announced as "Berserk reach". Overrun reads
  "Ram", and Commerce is "Plunder" in the technology
  tree, its detail and research actions. Goblin Commerce lists no trade, and
  Chivalry reads "Ram: Scrap Buggies advance after a kill and may attack
  again". Rewards read "Two free Goblins" and "Troll: A free Troll, once: throws Goblins". In a match with a
  Goblin seat the leaderboard and turn status name each player's faction.
- **Unit information.** The `?` details list "Kaboom N", "Explodes on death
  (N)", "Bombs", "Regenerates 4 HP each turn", "Gang Up: +1 Attack per ally
  next to the target (max +2)" and, for the Goblin, "No Field Defense". The
  Goblin never builds Field Defense, so its dock shows no Fortify (bead
  `pulp_wars-2yc.108`). The city dock's unit capacity adds a "+1
  Warrens" chip.
- **Kaboom!** Goblin-crewed land units get a Kaboom! button whose icon is a
  bomb: in CHIBI the PixelLab `ICON:ACTION:KABOOM` raster (a round black
  bomb with a lit cream fuse and a pale spark, `pulp_wars-0ao.14`); in
  LEGACY, or in CHIBI without the raster, the code-drawn glyph of
  `ui-icons-v7.ts`, a solid black ball with a hairline edge, a fuse rising
  from the top and a pale spark (`pulp_wars-0ao.17`). Its tooltip is the
  section 11.2 sentence, and its chips give the hit and kill count plus a
  yellow "N yours hit" warning chip. The button appears only while the
  public command query offers Kaboom (not after a primary action, and not
  in the turn the unit landed). Hovering or
  focusing it previews the blast on the board: every blast area of the chain
  in pale cream with a dashed edge, one label per hit cell (`−N`, red when
  lethal; `Yours −N`/`Ally −N` with a yellow-and-charcoal hazard outline for
  friendly fire; `Zombie −N` for a rising; `Wave N` on a unit the chain sets
  off; `Kaboom!` on the exploding unit). Activating the button arms it
  instead of dispatching (this is the explicitly requested confirmation):
  the board keeps the preview and hides the unit's Move and Attack targets,
  and the dock shows the summary ("Hits N units: H enemy, F yours. Kills
  K."), the friendly-fire and Bitten warnings, chain lines, Plunder, Field
  Defense lost, the fog note, and Confirm Kaboom! / Cancel. Escape, Cancel or
  a new selection disarm it. While the preview shows (focus, hover or armed)
  and any blast area of the chain lies outside the board region left by the
  HUD and the dock, the camera pans the least distance to frame it, without
  changing the zoom (an ease in full motion, a jump in reduced motion); it
  reframes only when the preview or that region changes, so a player's own
  pan stays.
- **Attacks.** In a match with a Goblin seat an attack preview's second line
  adds "Gang Up +N", and one warning box per line adds the death-blast lines
  ("Enemy Bomb Chucker explodes on death: 2 damage around it", with the
  tuned death-blast damage, and chain reactions),
  "Bomb splash hits your Goblin", "Friendly fire: …" (own blasts) or "Blasts
  hit N of your units, K killed" (enemy blasts), Plunder and the fog note. The
  focused (or only) such target shows the chain's blast areas and hit labels
  (the attacker reads `Attacker −N`), and a Bomb Chucker's splash ring marks
  own units `Yours −N` in the hazard style. These labels are placed before
  the attack's label stack so they stay on their own cells.
- **Crowded labels.** Board preview labels never overlap, at every zoom and
  width (`pulp_wars-0ao.12`). Each label is placed in a fixed order and
  nudged off earlier ones; one that still collides falls back to a shorter
  form: a hit label drops its trailing part, then its prefix (`Yours −3 ·
Wave 2` → `Yours −3` → `−3`), keeping its lethal red or hazard styling;
  an attack stack replaces its warning boxes with one summary box ("Chain:
  2 blasts · 3 yours hit", "Bomb hits your Goblin"), then drops the
  summary, the note, and finally the label's second part. A label with no
  free spot is left out rather than covering another; the full sentences
  stay in the board's screen-reader description. An attack's label also
  keeps off the other units (`pulp_wars-36cf`, BOARD_TARGETING.md "Among
  other units").
- **Feedback.** Each projected `EXPLOSION_RESOLVED` wave plays a code-native
  cartoon bang on the effects canvas (a white-and-cream spiky star, soot
  puffs and iron scraps over the 3 × 3 area, a puff over every hit unit), one
  wave after another; a Bomb Chucker lobs a round black bomb that bursts
  smaller on its target. Reduced motion holds each wave at its midpoint. The
  camera follows only other players' blasts. The live region and a toast
  announce "Your Goblin blew up: N hit, K killed", "Player 2's Rocket Cart
  exploded: …", "Plunder: +N Coins" (owner only), "Your Troll regenerated 4
  HP" and "Your Orc Warboss: Berserk for N units (+1 Move, ignore zones of
  control)". Each visible
  regenerated Troll shows the Tend heal ring with a bold green "+N" rising
  from its head (`UNITS_REGENERATED`, 640 ms); reduced motion holds the
  ring and a still "+N" at the midpoint. Help adds a
  "Goblins" list with the ten section 11.3 sentences in every Goblin match,
  and Goblin viewers get no Raider Escape tip.
- **No cure (`pulp_wars-0ao.16`).** Only a Human Captain's Tend Wounded cures
  Plague and bites (Windmills and Troll regeneration cure nothing), so cure
  text names a Captain only where one can help. A Goblin viewer's Plague and
  bite help tips end "Goblins can't cure it; only killing the Lich ends it
  sooner." and "Goblins can't cure bites."; a Goblin unit's Plague and Bitten
  sentences end "It ends sooner only if that Lich dies; Goblins can't cure
  it." and "; Goblins can't cure bites.". An Undead viewer's tips say "a Human
  Captain" when a Goblin seat is also present, and drop the Captain clause when
  no seat is Human. Human viewers and Human/Undead matches read as before.
  The Lich's Plague ability text (`pulp_wars-0ao.18`) is match-aware the same
  way: "... It ends sooner if this Lich dies or a Captain tends them." in a
  match with a Human seat ("a Human Captain" when a Goblin seat is also
  present), and "... It ends sooner if this Lich dies." when no seat can Tend.
- **Review.** `npm run review:ruleset7-goblin-ui` captures these surfaces in
  both art sets at desktop and phone widths (dev server only).

## Current Ruleset 7 revision 19 Dinosaur overlay

This overlay implements
[Dinosaur spec section 12](../product/RULESET_7_REVISION_19_DINOSAURS.md#12-ui-requirements)
(`pulp_wars-c87.4`) as amended by
[revision 20 section 7.2](../product/RULESET_7_REVISION_20.md#72-ui-text-and-surfaces)
(`pulp_wars-0hi.2`: the Stampede button, lanes, legend, and confirmation are
removed; the Triceratops charges with the ordinary attack flow), with the
art of the [Dinosaur art fragment](../art/factions/DINOSAUR.md); the
Dinosaur rules are part of
[Ruleset 7: current rules](../product/RULESET_7_CURRENT.md#19-dinosaur-faction-rules).
Every cue
reads only public views, public previews (`previewLayEggV7`,
`previewHatchV7`, `queryCombatPreviewV7`, `view.eggs`,
`publicUnitStats.dinosaur`) and projected events. A match without a Dinosaur
seat looks as in revision 18 apart from the extra faction option.

- **Setup.** Every seat's faction select offers Human, Undead, Goblin and
  Dinosaur (and Martian since `pulp_wars-t6s.4`; default Human); the
  launched setup, saves, resume and the Showcase keep Dinosaur seats.
- **Labels.** Units are named by their owner's registration (Caveman, Raptor,
  Spitter, Ankylosaurus, Shaman, Triceratops, T-Rex, Brontosaurus) on the
  board, in docks, previews, the log and the board's screen-reader text; an
  Egg is "{Unit} Egg". The dock shows a "Dinosaur" faction chip. CHIBI paints
  the PixelLab Dinosaur sprites and portraits; LEGACY (or a CHIBI subject
  without a raster) draws the Human art with the dusty-blue footprint badge.
  Rally reads "War Drums" (the `ICON:ACTION:DINOSAUR:RALLY` drum in CHIBI),
  Inspired units show "War Drums", Overrun reads "Rampage" and Charge
  "Pounce". Fortification is "Nesting" in the technology tree, its detail and
  research actions ("Eggs have +4 HP and hatch one turn sooner; +1 unit slot
  in every city"), and Explosives is "Wallbreaker" (it keeps the Explosives
  unlock lines and adds "Dinosaurs ignore City Walls"); unit unlocks of
  egg-laid roles read "Raptor Egg", "Triceratops Egg (Charge!)" and so on, and Metallurgy reads "Forge discount: 1 Coin off
  trained land units and Eggs". Rewards read "A free Caveman" and
  "Brontosaurus: A free Brontosaurus, once: stomps everything around it (uses 2 unit slots)". In a match with a Dinosaur seat the
  leaderboard and turn status name each player's faction.
- **City panel.** A Dinosaur viewer's city shows capacity in slots: the stat
  is labelled "Slots" and reads "5/7 slots" (accessible name "5 of 7 slots",
  yellow when over capacity). Used slots are the slot sum of the units and
  Eggs homed there; for the other factions the stat is unchanged. Caveman and
  Shaman keep their train cards, which add a "1 slot" chip (as do the boats
  at a Port). After the train cards stands one **Lay Egg card** per
  researched egg-laid role: the role's portrait with a small egg cue (never
  the Lay Egg icon), "{Unit} Egg", the cost, the hatch time ("2 turns") and
  the slots ("2 slots" is highlighted for the two-slot Triceratops and
  T-Rex), with the usual `?` recruit help. The accessible name is the
  section 12.2 row: "Lay T-Rex Egg: 14 Coins, 2 slots, hatches in 4 turns".
  A card that cannot be used is `aria-disabled`, keeps its place, and shows
  why on the card itself (touch has no hover): "No free tile next to the
  city", "Needs 2 free slots", "Needs 5 Coins", "City action spent", "The
  city is besieged". Roles whose technology is missing have no card; with no
  egg technology at all one line reads "Research Scouting to lay Raptor Eggs
  here." The up to 40 offered `LAY_EGG` commands of a city are never buttons,
  and a selected tile never lists them.
- **Nest-tile picking.** Choosing a Lay Egg card enters picking for that
  role: the dock replaces the cards with the aiming panel of the
  [no-coordinates rule](#no-coordinates-minimal-text-bead-pulp_wars-b5f8)
  (the egg icon and "Lay Egg" with its `?` "Choose a tile next to the city
  for the Egg", the row text "T-Rex Egg: 14 Coins, 2 slots, hatches in 4
  turns", and Cancel; each nest tile is named "Lay the T-Rex Egg here");
  the board highlights exactly the legal nest tiles (cream fill
  and dashed outline) as its only targets, pans the least distance to show
  them above the dock (as for a Kaboom! preview), and takes keyboard focus.
  A click, tap, or Enter on a highlighted tile lays the Egg: one command, no
  second confirmation. **With exactly one legal tile the click is still
  required**, so the player always sees where the Egg goes. Escape, Cancel,
  or selecting anything else leaves the picking with the city still
  selected.
- **Eggs on the board.** Every visible Egg of any owner shows its owner:
  the default CHIBI look draws the `UNIT:DINOSAUR:EGG` sprite of the new
  direction (cream with orange speckles, the same for every player; bead
  `pulp_wars-3tq.13`; no plate since `pulp_wars-w5j.3`); the Classic look
  draws the classic sprite with its band and nest cloth in the owner's
  colour, and LEGACY (and CHIBI without a raster) a code-drawn speckled egg
  with a painted band in a bone nest. A charcoal chip with an owner-colour ring beside it shows the
  countdown number (never smaller than a 10 px number). An Egg shows its HP
  bar only when damaged, wears its owner's seat badge (LEGACY and the Classic
  look; the default CHIBI look has no badge and no plate) and
  never a faction badge. Selecting one opens its dock: "{Unit} Egg", the faction chip,
  "Hatches in N turns", "N slots", HP and Defense only, the sentence "Hatches
  into a {Unit} in N turns. Cannot move or fight.", and for an own Egg
  (with Administration) **Abandon Egg** with its refund ("Remove this Egg
  for 5 Coins"). Enemy Eggs are ordinary attack targets with ordinary attack
  previews.
- **Hatch.** A selected Shaman next to an own Egg laid on an earlier turn
  gets one "Hatch" button, whatever the number of Eggs (bead
  `pulp_wars-9im`), and every such Egg is a board target (a Help ring)
  labelled "Hatch {Unit}" with the note "Cannot act this turn"; choosing
  the Egg on the board hatches it. With one Egg the button hatches it too
  (chip "{Unit} · now"; the tooltip is the section 12.2 sentence); with
  several it reads "Choose a highlighted Egg" and sends the keyboard to
  the board. An adjacent Egg laid this turn is
  marked "Next turn" on the board, and the dock adds an `aria-disabled` Hatch
  explaining "This Egg was laid this turn; it can be hatched from your next
  turn".
- **Charge!** (revision 20). The Triceratops has no command of its own: it
  is selected, moved, and attacks like any melee unit, and no Stampede
  button, lane, legend, or confirmation exists. After a Move of n tiles
  this turn (while it can still attack) its dock shows the status chip
  "Charge! +n Attack" and its Attack stat lists the "Charge!" modifier. The
  attack preview on the board, for own and enemy attacks alike, adds the
  note lines that apply, in this order: "Charge +n", "Ignores
  fortification" (when Walls or Field Defense levels were removed), "Pushes
  back; Triceratops follows" ("Pushes back" when it cannot follow, "{Unit}
  cannot be pushed" for a blocked Push, "{Unit} may be pushed back" when
  the tile behind the target is hidden or depends on the target owner's
  Engineering), and "Destroys Field Defense"; a kill has no Push line. The
  cursor's screen-reader text carries the same sentences. The retaliation
  line, the death-blast warning boxes, the Bitten warning, and "Armoured
  −1" are the ordinary attack preview's. An attack by a dinosaur whose
  owner has Wallbreaker on a unit behind City Walls adds "Wallbreaker:
  ignores City Walls". The `?` details show "Charge!" with the former
  Stampede icon (`ICON:ACTION:STAMPEDE`; no new art) and the sentence "+1
  Attack per tile moved this turn (up to +2). Ignores Walls and Field
  Defense, destroys Field Defense, and pushes back." The Triceratops's
  recruit help no longer says "Can't attack after moving." The Promote
  button's tooltip and accessible name read "Promote: +5 maximum HP and a
  full heal" for every faction.
- **Growth.** A Big unit wears one upward rank chevron and an Alpha two,
  cream with a black outline, right of its HP bar in both art sets (in the
  default CHIBI look, which draws no side bar, left of the feet;
  the shape carries the meaning, so it holds in high contrast and for every owner
  colour). In CHIBI the sprite is also drawn x1.125 (Big) or x1.25 (Alpha)
  about its feet, capped at a drawn width of 96 CSS px, so the Brontosaurus
  stops at x1.09; overlays do not move. The dock shows "Grows · 1 kill to
  Big", "Big · 2 kills to Alpha" or "Alpha", and "2 slots" for a two-slot
  body; the `?` details add "Big: +4 HP. Alpha: +8 HP, +1 Attack. Growing
  fully heals. Next stage in N kills." and the stat rows list the engine's "+4"/"+8" Growth and "+1"
  Alpha modifiers. `UNIT_GREW` pulses the sprite to x1.2 and back over
  300 ms and logs "Your T-Rex grew: Big".
- **Acid and Armoured.** An attack preview's note adds "Acid: ignores cover
  and fortification" for a Spitter and "Armoured −1" for a hit on an
  Ankylosaurus ("Your armour −1" when the viewer's Ankylosaurus takes the
  retaliation). The `?` details name Acid, Armoured, Charge!, Hatch, Grows,
  Rampage, Pounce and War Drums, "Big body" for two slots, and "Wild" for the
  Caveman and Ankylosaurus. Dinosaurs never build Field Defense, so the dock
  shows no Fortify for it (bead `pulp_wars-2yc.108`: no greyed action for
  what a faction can never do).
- **Feedback.** Cues are code-native and unowned (white, cream, light grey,
  basalt grey, charcoal). A Charge with a run-up lunges like any melee attack and
  flashes a spiky star with two puffs on the target (`CHARGE_HIT`); a
  pushed survivor then slides one tile back and the Triceratops follows,
  and neither jumps ahead of its slide. A Spitter lobs a pale cream blob that lands in three
  puffs. A laid Egg pops in with one bounce. A hatching Egg wobbles twice
  and cracks, then its shell chips fly up while the unit grows in from
  x0.6; the Shaman's Hatch first spreads two rings from the Shaman to the
  Egg. A destroyed Egg scatters shell chips and one dust puff. War Drums use
  the Rally cue. Reduced motion holds each drawn cue at its midpoint and
  shows growth and a laid Egg at once. The live region and a toast announce
  "You laid a Raptor Egg", "Your Raptor hatched", "Player 2's Raptor Egg was
  destroyed", "2 Eggs were lost with your Capital" and "Your T-Rex grew:
  Big" (a Charge is announced like any attack). Help adds a "Dinosaurs"
  list with the twelve sentences of section 12.3 as amended by revision 20
  (Charge!, Nesting, Wallbreaker, and Grow) in every match with a Dinosaur
  seat, and "How to play" tells every viewer of every match "Promotion: a
  unit with 3 kills can be promoted once: +5 maximum HP and a full heal."; a Dinosaur viewer is told "Select your city to train
  units and lay Eggs." and gets no Raider Escape tip.
- **Review.** `npm run review:ruleset7-dinosaur-ui` captures these surfaces
  (the setup, a Showcase with a Dinosaur seat, and the Dinosaur UI fixtures)
  in both art sets at desktop and phone widths (dev server only).

## Current Ruleset 7 Martian overlay

This overlay implements
[Martian spec section 13](../product/RULESET_7_MARTIANS.md#13-ui-requirements)
(`pulp_wars-t6s.4`) with the production art of the
[Martian art fragment](../art/factions/MARTIAN.md) (bead `pulp_wars-t6s.6`):
the placeholder generator of spec 13.4 is not built. The Martian rules are
part of
[Ruleset 7: current rules](../product/RULESET_7_CURRENT.md#20-martian-faction-rules).
Every cue reads only
public views (`view.shields`, `view.cooling`, `view.mindControlled`,
`view.mindControlCooldowns`), the public unit stats' `martian` block, the
public previews (`previewBeamDownV7`, `previewMindControlV7`,
`previewTractorBeamV7`, `queryCombatPreviewV7`) and projected events. A match
without a Martian seat looks as before apart from the extra faction option.

- **Setup.** Every seat's faction select offers Human, Undead, Goblin,
  Dinosaur and Martian (default Human); saves, resume and the Showcase keep
  Martian seats.
- **Art and labels.** Units are named by their kind's registration (Grunt,
  Saucer, Ray Gunner, Shield Projector, Brain, Tripod, Mothership,
  Colossus); a mind-controlled unit keeps its own name, sprite and portrait
  (a controlled Knight is a Knight; the Thrall art is retired, bead
  `pulp_wars-b5f.3`). The default look paints the
  chrome-and-magenta sprites, portraits, icons and the landed-saucer
  colonies (their antenna masts bare since bead `pulp_wars-b5f.4`). The Classic look and
  LEGACY have no Martian art: they draw the Human sprite of the role with
  the **saucer badge** (chrome saucer on a
  gunmetal disc) in the corner of the other factions' badges, and the Human
  city; the dock and the train cards do the same. The dock shows a
  "Martian" faction chip. Rally reads "Psychic Command" (the antenna-dish
  icon), Charge "Strafe"; Fortification is "Force Fields" (the Force Field
  icon) and Explosives "Disintegrator" in the tree, its detail and research;
  unit unlocks read "Train Tripod (strides, heat ray, Pierce)", "Train Saucer
  (flies, Beam Down, Tractor Beam)" and so on, all from the registry. Rewards read "A free
  Grunt" and "Colossus: A free Colossus, once: strides over armies (uses 2 unit slots)". In a match with a Martian
  seat the leaderboard and turn status name each player's faction.
- **Board markers** (code-drawn, `MARTIAN_PALETTE_V7`; calm: one row and one
  chip at most):
  - **Shield bar**, for every visible unit with a Shield maximum: one
    segment per point of the maximum (4 while a Force Field raised it) in a
    dark track, magenta when filled, the Force Field's extra segments in the
    paler glow, empty ones dark with a magenta rim. It is always shown,
    because the Shield changes how the unit is best attacked. The default
    look draws it under the feet (directly above the HP bar while that
    shows), the Classic look as a column beside the vertical HP bar, LEGACY
    as a row under its HP bar (above it are the seat and faction badges).
  - **Cooling**: three grey heat lines on a gunmetal chip right of the
    sprite (no magenta: not at full power), on a Cooling ray unit of any
    owner.
  - **Mind control** (bead `pulp_wars-b5f.3`; every colour is the Martian
    faction colour of `faction-colours-v7`, with its glow and dark shades
    derived there): a controlled unit of any kind wears the **control
    halo**, a thin ring just above the top of its own sprite's head (found
    from the sprite's opaque pixels, so it sits on a Knight's plume and a
    Hammerer's helmet alike) with two short tendrils waving down to the
    head, on a dark casing, pulsing toward the glow every 1.2 s (static for
    reduced motion, white on black in high contrast); and the **brain
    chip** (a brain on the dark chip) in the status slot, before Cooling.
    Both stay above the sprite and right of it, clear of the ready ring and
    Dig In sandbags on the ground, the Shield bar, and the Frozen, Plague and
    Bitten markers on the left. Selecting a controlled unit draws the
    dashed **control link** to its Brain with a ring round it; selecting a
    Brain links its controlled unit. The seat badge and border ring are the
    controller's. A match without a Martian seat never draws any of it.
  - **Flying**: the Saucer and the Mothership are drawn lifted above a soft
    ground shadow of their own (`MARTIAN_FLYER_PRESENTATION_V7`), over
    land and water. LEGACY lifts the stand-in a little over the same shadow.
  - **Machines afloat**: a self-launched machine is drawn as itself on the
    water (never as the transport; no ring since bead `pulp_wars-w5j.3`); a
    wading Tripod or Colossus gets two white ripple arcs. Embarked foot
    units keep the transport: the Martian saucer-barge in the default look
    (an embarked controlled unit rides its own kind's transport, under its
    halo).
  - **Force Field**: selecting a land-form Shield Projector tints the eight
    tiles around it in the pale magenta glow with an outer dashed edge.
- **Dock and unit info.** Chips beside the name: "Shield 2 / 2" ("Shield 4 /
  4 (Force Field)" when raised), the ray's power ("Full power" or "Half
  power: moved"), "Cooling" (with the Cooling tooltip), a Brain's
  "Controls 1 / 3" (with the small portrait of each unit it controls;
  three at a time since `7r99`) and
  "Recovering: 2 turns", and "2 slots". Two per-turn chips come from the
  public lists `beamedThisTurn` and `tractorUsedThisTurn`
  (`pulp_wars-1wy.5`): **"Beamed"** on a unit of any kind that a carrier
  set down this turn ("Beamed this turn: it can attack but not move, and
  cannot be beamed again"), and a grey **"Beam used"** on a Mothership
  whose free pull is spent ("Tractor Beam used this turn"). A controlled
  unit of any kind
  shows a **brain badge** instead of an owner line: the brain glyph,
  "Controlled", then the controller's and (after a return arrow) the
  original owner's names, "You" or "Player N", each on a swatch of its
  faction colour (no arrow and no original owner when that owner is
  eliminated); its tooltip and accessible name hold the sentences
  ("Mind-controlled by your Brain. Returns to Player 2 if the Brain is
  lost." or "Lost with the Brain"). The Shield stat row reads current /
  maximum. Unit info adds the Shield, ray, Brain and afloat lines, and a
  "Controlled" line with the same sentences and "It cannot be disbanded or
  create units". A machine afloat is
  "{Unit} (afloat)" and says it cannot attack or use abilities until it
  lands. Martians never build Field Defense, so a Grunt or Shield Projector
  shows no Fortify (bead `pulp_wars-2yc.108`).
- **Abilities.** Beam Down, Mind Control and Tractor Beam are one button
  each (the offered commands, one per passenger and tile or per target, are
  never buttons). A button without a legal choice is `aria-disabled` and
  names why: "No unit in one of your cities or within 2 tiles can be
  beamed", "No free tile next to this unit";
  "Recovering: N turns", "Controls a unit already", "No wounded enemy in
  reach"; "No unit in reach can be pulled". The balance round (`7r37`:
  `pulp_wars-1wy.3` and its UI, `pulp_wars-1wy.5`): the Saucer and the
  Mothership both show Beam Down and Tractor Beam, and a carrier that
  moved still beams. The **Tractor Beam button is the unit's own**: a
  Saucer's tooltip is "Pull a unit 2 tiles away one tile closer. Uses this
  unit's action."; a Mothership's is "Pull a unit 2 or 3 tiles away up to
  2 tiles closer. Free once a turn: it can still move and act.", its
  button wears a small **"Free"** tag, and it stays after its Move or
  attack until it is used. Unit info and the Gallery describe the same
  unit's beam. A carrier or puller that cannot use the ability any more
  keeps the button, disabled, with the reason: **"Already acted this
  turn"** (a Saucer that attacked, beamed, or pulled: both buttons),
  **"Tractor Beam used this turn"** (a Mothership's spent pull), and
  **"Frozen: it cannot act this turn"** (a Frozen carrier or puller,
  whether or not it moved, since Ice Folk Freeze `pulp_wars-w49.38`; it
  gets no second "Act" button). A unit that arrived this turn (landed, trained) shows
  neither button, as before. A
  press aims the ability: the dock replaces the actions with the aiming
  panel of the [no-coordinates rule](#no-coordinates-minimal-text-bead-pulp_wars-b5f8)
  (the ability's icon and name with its `?`, Back and Cancel; no unit
  chips, no tile chips and no detail sentences), the board's only targets
  become the ability's (in the styles of
  [board targeting](#board-targeting-bead-pulp_wars-9im): hostile targets
  as Attack marks, passengers as Help rings, beam tiles as Place marks)
  and the camera frames them above the dock. Escape steps back (a Beam
  Down tile to its passenger) and then leaves.
  - **Beam Down** (passenger first, like the Dwarf Tunnel;
    `pulp_wars-1wy.5`): every unit the carrier may beam (on or next to own
    city centers, or within two tiles of the carrier) wears a **"Beam"
    badge** on the board, with no tile outline, and the carrier's
    **pick-up range** (the tiles within two of it) is tinted pale magenta
    with a dashed outer edge, so a badged unit inside it is a pick-up and
    one outside it stands at a city. Each badged unit also wears the Help
    ring and is named for the cursor "Beam the Grunt down, 8 of 8 HP,
    picked up nearby" or "…, from your city"; the dock lists no passengers
    (bead `pulp_wars-9im`). In the dock the caveat is **two icon chips**,
    not a sentence: the attack icon with "Can attack" and the move icon
    struck through with "No move" (together one image named "After landing
    it can attack but not move"; the `?` says it too). Choosing a badged
    unit moves on to the legal tiles around the carrier, on the board
    only: Place marks with no label, "Destroys Field Defense"
    only on a tile where the landing would (named "Beam the Grunt here.
    After landing it can attack but not move"); the chosen passenger is
    marked "Beaming"; a tile performs it. The beamed unit then shows the
    "Beamed" chip, its attack targets, and no Move.
  - **Mind Control**: the legal targets, since bolder abilities
    (`pulp_wars-w49.42`, `7r99`) every hostile unit beside the Brain at
    any HP ("Take · 5 HP", with "Mind Control recovers for 2 turns ·
    Returns if this Brain is lost"; named "Take the Marksman, 5 of 12 HP"
    with no tile); the dock lists no targets (bead `pulp_wars-9im`); a
    hostile unit beside it that cannot be taken is marked grey with why:
    "Immune" (an Egg or a neutral unit), "Already controlled", "Deep
    Water: needs Navigation" (the old "Too healthy", "Unhurt", and
    "Protected on a city or village center" are gone). A target performs
    it, like an attack; a target the Brain may also hit opens the tile's
    chooser (Attack, Mind Control).
  - **Tractor Beam**: the targets two tiles away (a Mothership's: two or
    three), a hostile unit as an Attack mark and an own unit as a Help
    ring (bead `pulp_wars-9im`); the focused one shows its **path**
    (`pulp_wars-1wy.5`, from
    the preview's `path`): the tile it ends on is the magenta dashed tile,
    a tile it only crosses on a Mothership's two-tile pull is a lighter
    dotted tile with a dot, and one arrow runs from the target through
    them. It also shows "Pulled out of Walls", "Pulled off Field Defense",
    "Empties Player 2's City", "Lifts the siege of your City" (named "Pull
    the Fighter one tile closer", or "two tiles closer" for a Mothership's
    longer pull; no text names the tile it lands on).
- **Moves.** A machine's Move onto water is a dotted pale-blue "Launch"
  outline (no label box); the dock's legend reads "Launch: crosses water as
  a transport" and the cursor description says it ends the turn afloat.
- **Attack preview** (own attacks; the cursor description carries every
  line): "Shield absorbs N" and "Your Shield absorbs N" as notes; the
  shooter's lines "Full power" / "Half power: moved" / "Half power:
  Cooling" and "Leaves it Cooling next turn" are drawn on the focused (or
  only) target, so a row of targets stays calm; "Disintegrator: ignores
  fortification"; the Tripod's label reads "pierce N" and, while the target
  is focused, the unit behind is marked with its damage (magenta, or the
  friendly-fire hazard with "Yours"), and "Pierce hits your Grunt: 5 damage
  (Shield absorbs 2)" is a warning.
- **Cues** (effects canvas; reduced motion holds each midpoint): a heat ray
  is a magenta beam with a white core from the shooter to the target
  (wider at full power), with the heat-ray flash, and a thinner beam on to
  the Pierce victim; a Shield that absorbs flares as a crescent turned to
  the blow; Beam Down is a column of light coming down on the arrival tile;
  the Tractor Beam is a cone with hoops, then the target slides one tile,
  or through both tiles of a Mothership's two-tile pull, one after the
  other (a longer cone first; never straight to the last tile);
  Mind Control spins the spiral over the victim and rings the Brain, and
  the unit stays, under its halo; when a Brain is lost its controlled
  unit's halo shatters (a white flash, six arcs flying apart and fading)
  as the unit goes back to its owner or is lost with the Brain. The beams
  are code-drawn (as
  MARTIAN.md recommends); the flash, crescent and spiral are the effect
  sprites, and without them (Classic look, LEGACY) code shapes stand in.
- **Log.** "Your Shields recharged", "Your Saucer beamed down a Grunt"
  (toast), "Your Brain took control of Player 2's Marksman" (toast), "Goblin
  returned to Player 2" or "Knight returned to you" (toast), "Fighter was
  lost with its Brain" (toast), "Your Mothership pulled Player 2's Raider".
- **City panel.** A Martian viewer's city counts slots like a Dinosaur's
  ("5/7 slots"; the tooltip names the two-slot Mothership and Colossus and
  that mind-controlled units use no slot), and every train card names its
  slots.
- **Help.** A "Martians" section lists the fifteen section-13.3 sentences
  (the "Ranges" sentence since `pulp_wars-b5f.2`)
  for every viewer of a match with a Martian seat (numbers and names from
  the registry); a Martian viewer is not told of the Raider's Escape.

## Current Ruleset 7 Ice Folk overlay

> **The one Freeze effect** (`pulp_wars-xv0t`, `7r133`): the Sled's
> Bolas, the Ice Witch's Frost Bolt, the line Freeze and its Freeze button,
> the Frost Giant's Cold Aura and shards, and the Blizzard's Snow are gone,
> with their buttons, target chips, board targets, cues, log lines and
> glossary rows. The Witch's Cold Snap is one press that freezes the ring
> round her (ice on water, Snow on neutral land, hostile units Frozen), and
> a Frost Giant's Move destination tints the ring its **Cold Wake** will
> freeze while hovered. Text below that names the removed abilities
> describes the overlay before `7r133`
> ([current rules section 21](../product/RULESET_7_CURRENT.md#21-ice-folk-faction-rules)).

This overlay implements
[Ice Folk spec section 13](../product/RULESET_7_ICE_FOLK.md#13-ui-requirements)
(`pulp_wars-7g3.6`) with the production art of the
[Ice Folk art fragment](../art/factions/ICE_FOLK.md) (bead `pulp_wars-7g3.5`)
and its code-drawn pieces. The Ice Folk rules are part of
[Ruleset 7: current rules](../product/RULESET_7_CURRENT.md#21-ice-folk-faction-rules).
Every cue reads only public views (the tile
flags `snow` and `blizzard`, the `frozen` and `ice` lists), the public unit
stats' `iceFolk` block, the public previews (`previewBolasV7`,
`previewFrostBoltV7`, `previewColdSnapV7`, `previewStampedeV7`,
`queryCombatPreviewV7`), the public movement validation and projected
events; nothing recomputes a rule, except the shoves and stop of a
Stampede preview (below). Ice Folk Freeze (`pulp_wars-w49.38`, rules
`7r67`, [current rules section 21](../product/RULESET_7_CURRENT.md#21-ice-folk-faction-rules))
replaced Chill with Frozen: no Chill, Frosted or Thawing text or marker is
left, and there is no thaw immunity to show. A match without an Ice Folk seat looks as before apart
from the extra faction option.

- **Setup.** Every seat's faction select offers Human, Undead, Goblin,
  Dinosaur, Martian and Ice Folk (default Human); saves, resume and the
  Showcase keep Ice Folk seats.
- **Art and labels.** Units are named by their owner's registration (Yeti,
  Sled, Snow Hunter, Walrus, Mammoth, Ice Witch, Snow Golem, Frost Wyrm,
  Frost Giant; the Frost Wyrm, the Walrus and the Snow Golem replaced the
  Sabretooth, the Musk Ox and the Boulder Yeti in `pulp_wars-s55m.4`, with
  the art of batch `direction-ice-folk-rework`, the Wyrm drawn as a flyer
  with a ground shadow over land and water). The default look paints the
  frost-and-fur sprites, portraits,
  icons and the igloo camps (their bone poles bare since bead
  `pulp_wars-b5f.4`). The
  Classic look and LEGACY draw the Human sprite of the role with a
  **snow-capped peak badge** (ice-blue peak, white cap, navy disc) in the
  corner of the other factions' badges, and the Human city; boats wear the
  badge too. The dock shows an "Ice Folk" faction chip. Fortification is
  "Deep Winter" and Explosives "Brittle" (their own icons) in the tree, its
  detail and research; unit unlocks read "Train Ice Witch (Blizzard, Cold
  Snap, Frost Bolt)", "Train Mammoth (Sweep, Trample, Stampede)", "Train
  Snow Golem (ignores Walls and Field Defense)", "Train Frost Wyrm (Frost
  Breath)", all from the registry. An attack preview of a Frost Wyrm says
  "Frost Breath: target Frozen", and its card lists Flies, Frost Breath and
  Sea wings.
  Rewards read "A free Yeti" and "Frost Giant: A free Frost Giant, once:
  shatters Frozen enemies".
- **Snow** (`ICE_FOLK_SNOW_OVERLAY_V7`): every explored land tile whose
  flag `snow` is true gets the cached 80 x 80 overlay tile of its edges and
  variant: a soft white wash with drifts and sparkle, cut raggedly with a
  blue-grey bank where the neighbour is not Snow (a territory edge, water,
  an unexplored cell; never at the board's edge). It lies over the ground
  and under Roads, improvements, resources, cities and units; a Forest or
  Mountain body is drawn over it (as over a Road) with white snow caps on
  its top edges. It follows the flag: captures, Land Grants, Deep Winter and
  a Witch's steps change it at once. The cursor description and a tile's
  dock name what Snow does for the viewer: "Snow: your units move at half
  cost from Snow to Snow and have light cover here unless fortified" for
  an Ice Folk viewer, "Snow:
  your units stop on entering, as in a Forest. Ice Folk units have cover"
  for the others.
- **Blizzard** (`ICE_FOLK_BLIZZARD_V7`): every explored tile whose flag
  `blizzard` is true, water included, gets a faint white veil and nine calm
  falling flakes, over the Snow and under the units. The flakes
  move with full motion (a slow redraw, about fifteen frames a second, while
  a Blizzard is in view) and stand still for reduced motion. The selected or
  hovered Witch draws the white dashed outline of her nine tiles. A
  Blizzard tile is named "Blizzard: Snow, and Ice Folk units here take half
  damage from ranged attacks".
- **Frozen marker**, on units of any owner (`ICE_FOLK_FROZEN_MARKER_V7`;
  Ice Folk Freeze, `pulp_wars-w49.38`): the unit is cased in ice to the
  waist (built from its own sprite) and the ice cube `ICON:STATUS:FROZEN`
  (a code-drawn cube in LEGACY, the Classic look and high contrast) sits on
  a dark token in the status slot after any Plague or Bitten marker. When
  the unit stays Frozen through two of its owner's turns (frozen during its
  own turn, by Frostbite) a small white "2" sits on the token. The
  **Shatter window** on its HP bar marks its lowest {threshold} HP in ice
  glow with a white divider (faint above the current HP); in the default
  look a Frozen unit shows its base HP bar even at full HP. (The rime that
  once marked a Frosted unit is drawn only on an icebound ship now.)
- **Dock and unit info.** The chip **"Frozen · 1 turn"** (or "· 2 turns";
  `data-unit-status="frozen"`, with the ice cube) says the turns left; its
  tooltip and the "?" line say "Frozen: it cannot move or act and does not
  strike back; it thaws at the end of this turn" (its owner's turn, one
  turn left) or "… at the end of its next turn", and, when a hostile Ice
  Folk seat can shatter it, "An Ice Folk blow from the next tile that
  leaves it at 4 HP or less shatters it". The glossary's Frozen line is the
  same for every faction. Other chips: "Blizzard" or "Snow" for an Ice
  Folk unit standing in one, "Rockfall" for a Yeti on a Mountain, and the
  Snow Golem's throw now ("Planted: Attack 3" or "Moved: Attack 2"). Unit
  info adds "Shatters at 4 HP or less" for an Ice Folk unit, its Snow or
  Blizzard, Rockfall and the throw. Ability lines name Mountain-born,
  Rockfall, Bolas, Cold Blood, Sweep, Trample, Stampede, Blizzard, Cold
  Snap, Frost Bolt, Boulders, Prowl, Cold Aura and Frostbite. The Ice Folk
  never build Field Defense, so a Yeti or Mammoth shows no Fortify (bead
  `pulp_wars-2yc.108`). The balance round
  (`pulp_wars-1wy.5`, `7r37`): **Snow cover** multiplies Defense (× 1.25),
  so its term in the Defense row reads **"+25%"** (a Yeti's "1.5 +25%"),
  never the product's fraction ("+0.375", 1.875); its accessible name is
  "Snow cover: Snow cover multiplies an unfortified Ice Folk unit's Defense
  by 1.25." The "Snow" chip's tooltip is "On Snow: light cover here, and
  its steps from Snow to Snow cost half" (without the second half for the
  Frost Wyrm, which flies). **Glide in the movement range:** the range is the engine's
  offered Moves, so a step off the Snow is a full step; the tiles a unit
  reaches beyond its Move by half-cost steps from Snow onto Snow are
  outlined in **pale ice** instead of the Move teal (whole outlines, also
  where they touch a plain Move tile), the dock shows the legend "Glide:
  Snow to Snow at half cost" while there is one, and the cursor description
  says the same. A unit on open ground, or on the Snow's edge looking out,
  has none. **Glacier in the movement range** (Ice Folk Freeze): a tile
  farther than the unit's Move that only Glacier's +1 Move across ice
  reaches (its offered path enters ice the viewer knows and costs more than
  the unit's Move) is outlined in **dotted pale ice** with a faint ice tint
  and a small "+1" token in its top-right corner; the dock shows the legend
  "Glacier: +1 Move across ice" and the cursor description says it.
- **Can't act.** An own Frozen unit, on its owner's turn, has no orders but
  Disband and Wait (the engine offers nothing else): its ability buttons
  (Bolas, Cold Snap, Frost Bolt, Stampede, Beam Down, Tractor Beam, Freeze,
  Bomb Run) are `aria-disabled` with "Frozen: it cannot move or act this
  turn" (the Martian and frozen-sea buttons: "Frozen: it cannot act this
  turn", "Frozen: it cannot bomb this turn"); a unit without such a button
  shows one disabled **"Act"** with the ice cube and the same reason, and
  pressing it repeats the reason as a notice. Moving is not the cause any
  more: a Frozen unit cannot act whether or not it moved.
- **Abilities.** Bolas (Sled), Cold Snap and **Frost Bolt** (Witch) and
  **Stampede** (Mammoth) are one button each (the offered commands are never
  buttons). Without a legal choice the button is `aria-disabled` and names
  why: "No enemy within 2 tiles", "No enemy next to her", "It moved this
  turn" or "No open line to charge" (Stampede), or the Frozen reason. After
  the Witch casts one of her two spells neither button shows. A press aims
  it: the dock shows a compact prompt, the board's only targets become the
  ability's (Attack marks) and the camera frames them; Escape or Cancel
  leaves.
  - **Bolas** and **Frost Bolt**: each target on the board is labelled
    "Freeze" (or "Stays Frozen" for a unit Frozen already) and named for
    the cursor and Tab "Bolas: freezes this Fighter. Will be Frozen" /
    "Frost Bolt: freezes this Marksman. Will be Frozen" with "Yeti can then
    shatter it" (`shatterSetups`); a board target throws or casts it, and
    the dock lists no targets (bead `pulp_wars-9im`). The Frost Bolt's
    reach (the 5 × 5 tiles round the Witch) is tinted with an outer dashed
    edge.
  - **Cold Snap**: the dock is "Cold Snap" with its `?` (the summary
    "Freezes 2 units") and one "Cast Cold Snap", whose accessible name
    carries the summary and each target ("Will be Frozen" or "Stays
    Frozen"); the Witch's eight tiles are tinted with an outer dashed edge
    and each enemy on them is labelled "Freeze"; a board target casts it
    too.
  - **Stampede** (two choices, like a Tunnel): every open end of every line
    of the unmoved Mammoth is an Attack mark. The focused end previews the
    charge: the tiles it enters filled in tusk cream with a dashed edge
    (the rest of the line, past a stop, dotted only), a broad cream arrow
    from the Mammoth to the tile it ends on, "−3" on each unit in the way
    (red when it dies), a short cream arrow and a dotted cream tile for
    each shove, and a red-orange bar across the line where it stops before
    a unit it cannot shove ("−3 · stops"). Choosing an end keeps its
    preview drawn and labels it "Stampede · hits 2"; the dock says what
    happens ("Stampede: charges 3 tiles. Fighter takes 3 and is shoved
    aside. Raider takes 2 and dies. No strike-back") with one **"Charge"**
    button; choosing the same end again, or Charge, charges. The line and
    the hits are the engine's public preview; the shoves and the stop are
    walked on the view with the Push rule (another seat's Engineering is
    private, so a Mountain counts as closed to a foreign unit that is not
    Mountain-born), so a hidden unit can still change the result.
  - The panels follow the
    [no-coordinates rule](#no-coordinates-minimal-text-bead-pulp_wars-b5f8):
    the ability's icon and name with its `?`, no detail sentences.
- **Frost Giant moves** (Cold Aura): each Move tile of an own Frost Giant
  that would put it next to enemies it can freeze is labelled "Freezes 2";
  while the tile is focused each of those enemies is marked "Freeze" in
  pale ice, and the cursor description names them ("Cold Aura: freezes 2
  units: Fighter, Marksman").
- **Attack preview** (own and enemy attacks; the cursor description carries
  every line): "Shatters" replaces the damage label when the preview
  shatters; a Frozen defender that does not strike back adds **"Won't
  strike back (Frozen)"** (and "take 0"), one that could not strike back
  anyway and survives adds "Frozen"; other notes "Rockfall: Attack 1.5 from
  the Mountain", "Planted: +1 Attack", "Cold Blood: +0.5 Attack", "Ignores
  fortification" (Boulders), "Snow cover", "Blizzard: half damage",
  "Tramples Field Defense", "Frostbite: attacker Frozen" and "A hidden
  Blizzard may change this"; a Mammoth's label adds "sweep N" and, while
  the target is focused, each flank victim is marked with its damage
  ("Sweep: Marksman 2 damage" in the description).
- **Cues** (effects canvas; reduced motion holds a frame): a **Shatter**
  follows the timeline: the defender (kept on the board after the hit) is
  cased in ice to the top, three white cracks run over it while it shakes,
  then it is gone and the burst flashes at its centre and its shards fly
  out, fall and melt; no Grave, no blast. A **Bolas** spins from the Sled
  to its target; a **Frost Bolt** shoots a pale streak of ice from the
  Witch to its target; a **Cold Snap** ring grows from the Witch; frost
  forms on each Frozen unit (alone for **Black Ice** and **Frostbite**); a
  **Cold Aura** flashes the Giant's eight tiles; a **Sweep** draws a white
  arc over the Mammoth's three tiles; a **Rockfall** lobs a rock like a
  Catapult. A **Stampede** plays over the board as it was: a cream dust
  cloud with speed streaks races from the Mammoth down the tiles it enters,
  leaving hoof marks, and a yellow impact star bursts on each unit as it
  arrives (sounds: a heavy thud, then a hit for each unit); then, tile by
  tile, the unit in the way slides to its side tile and its "−3" shows (or
  it dies), and the Mammoth steps on, all as push slides (a unit waits
  where its slide starts). Without the effect sprites (Classic look,
  LEGACY) code shapes stand in.
- **Log.** "Your Sled froze a Fighter", "Your Ice Witch's Cold Snap froze 2
  units", "Your Ice Witch's Frost Bolt froze a Marksman", "Player 2's Frost
  Giant froze 2 units", "Your Walrus's Frostbite froze a Knight", "Player
  2's Black Ice froze a Fighter", "Your Mammoth stampeded: 2 units hit, 1
  killed", "Your Yeti shattered a Fighter" (toast), "Your Mammoth trampled
  Field Defense".
- **City panel.** An Ice Folk viewer's city counts slots ("5/7 slots";
  every Ice Folk unit takes one) and every train card names its slot.
- **Help.** Help is the short "How to play" since bead `pulp_wars-2yc.39`,
  the same in every match; what a unit does is in its "?" and the Gallery
  (the unit glossary: Frozen, Cold Snap, Frost Bolt, Stampede, Cold Aura,
  Frostbite and the rest, with no Chill text). The Ice Folk rule sentences
  (`ICE_FOLK_HELP_RULES_V7`: Frozen, Shatter, Brittle, Snow, Blizzard, Cold
  Snap, Frost Bolt, Bolas, Cold Blood, Sweep and Trample, Mountain-born,
  Rockfall, Boulders, Prowl, Cold Aura, Stampede, Deep Winter, Frostbite,
  numbers and names from the registry) are kept for reference and tested.
  On the ice, Black Ice freezes and Glacier names its +1 Move.

## Current Ruleset 7 Dwarf overlay

This overlay implements
[Dwarf spec section 16](../product/RULESET_7_DWARVES.md#16-ui-requirements)
(`pulp_wars-78i.6`) with the production art of the
[Dwarf art fragment](../art/factions/DWARF.md) (bead `pulp_wars-78i.5`) and
its code-drawn pieces. The Dwarf rules are part of
[Ruleset 7: current rules](../product/RULESET_7_CURRENT.md#22-dwarf-faction-rules).
Every cue reads only public views (`view.burrowed`,
`view.surfacedThisTurn`, `view.bombedThisTurn`), the public unit stats'
`dwarf` block and per-turn flags, the public previews (`previewTunnelV7`,
`previewBombRunV7`, `previewAssembleV7`, `queryAssembleUnavailableReasonV7`,
`previewTendWoundedV7`, `queryCombatPreviewV7`) and projected events;
nothing recomputes a rule. A match without a Dwarf seat looks as before
apart from the extra faction option.

- **Setup.** Every seat's faction select offers Human, Undead, Goblin,
  Dinosaur, Martian, Ice Folk and Dwarf, under the one-faction-per-player
  rule (an opponent's select disables the factions the other shown seats
  play; the human's choice moves an opponent who played it to a free
  faction). Saves, resume and the Showcase keep Dwarf seats.
- **Art and labels.** Units are named by their owner's registration
  (Hammerer, Gyrocopter, Clockwork Gunner, Steam Mole, Engineer, Steam
  Cannon, Steam Tank, Brass Titan). The default look paints the iron,
  copper and steam sprites, portraits, icons, the forge holds (their iron
  poles bare since bead `pulp_wars-b5f.4`) and the Dwarf fleet (riveted steam launch,
  ironclad, steam barge) through the generic naval wiring. No plate is
  drawn: the ginger beards, the white steam and the green machine lamps say
  "Dwarf", the signal-green border says whose. The Classic look and LEGACY
  draw the Human sprite of the role with a **cog badge** (a copper cog on
  dark leather, iron rim) in the corner of the other factions' badges, the
  Human city, and a code-drawn mound. The dock shows a "Dwarf" faction chip.
  Fortification is "Dig In" and Explosives "Blasting Charges" (their own
  icons) in the tree, its detail and research; unit unlocks read "Train
  Steam Cannon (Knockback)", "Train Clockwork Gunner (two shots standing
  still)", "Train Steam Mole (Tunnel)", "Train Gyrocopter (Bomb Run)",
  "Train Steam Tank (Plated)", "Train Engineer (Repair)", and the effects
  "Engineers Repair adjacent units: +4 HP", "Engineers
  Assemble Clockwork Gunners", "Dive: bombs deal 6", "Hammerers and Moles
  that stand still on or next to your city centers are dug in", "Eruptions
  deal 3; Steam Cannons ignore Walls and Field Defense", all from the
  registry and the constants. Rewards read "A free Hammerer" and "Brass
  Titan: A free Brass Titan, once: tears down city Walls".
- **The mound** (spec 5.3): every mound of `view.burrowed` is drawn where
  its unit would stand, bottom-centred like a unit, with the unit's HP bar:
  `UNIT:DWARF:MOUND` for the Mole, `UNIT:DWARF:MOUND_RIDER` (a hammer head
  beside the drill) for its rider. A small earth chip with an upward arrow
  beside the heap says "surfaces next turn". A mound is never a unit of the
  board: it has no ready ring, no actions, no target, and is never in the
  orders cycle. Choosing its tile selects the tile, whose dock adds the
  mound: "Your Steam Mole (burrowed) · 12/16 HP", "Burrowed: surfaces at the
  start of your next turn. It cannot be attacked." (another owner's: "Player
  2's"), and for a Mole "Eruption: 3 damage to enemies on the ground here"
  (the rider's: it rides with the Mole and never erupts). The selected or
  hovered Mole mound draws the **eruption ring**: a dashed earth-light
  outline (on a dark casing) round its eight tiles. The cursor description
  says the same.
- **Dig In** (spec 8): a dug-in Hammerer or Mole (`dwarf.dugIn`) stands
  behind the code-drawn earthwork (`dwarfDigInMarkerV7`): a low wall of
  separate sandbags in front of its feet (two courses in the middle, its
  ends bowed back onto clods of earth) and small heaps of dug earth behind
  the wall's ends. Since bead `pulp_wars-78i.9` it covers the front half
  only, so it never reads as a second ring beside the cream ready ring. It
  stands on the unit's measured shadow anchor (`unit-shadows-v7.ts`): as
  wide as the shadow, centred on it, its foot on the shadow's front edge,
  so the ready ring's ends and front arc still show round it. It stays on
  the ground (it never jumps with the selection). The dock chip "Dug in" (with the dug-in
  glyph) says "Dug in: +1 fortification (it has not moved; next to your
  city)"; an own digger next to an own center that moved says "Not dug in:
  it moved this turn" (or "arrived this turn"). The attack preview says
  "Dug in".
- **Clockwork** (spec 7): a construct's dock chip "Clockwork" (the cog
  glyph) says "Clockwork: full strength when attacking; only an Engineer can
  repair it"; on the board a copper cog sits at the HP bar's end whenever
  the bar shows. A construct never Recovers, so its dock shows no Recover
  (bead `pulp_wars-2yc.108`); the Clockwork chip says why. The Gunner's chip says "2
  shots if it stands still", then "1 shot left", then "Fired: cannot move".
  Plated units show "Plated 4"; a bombed unit "Bombed this turn"; a rider on
  its surfacing turn "Just surfaced" ("Just surfaced: cannot enter a city or
  village this turn").
- **The Gyrocopter** flies: it casts the flyer's ground shadow and is drawn
  lifted, like the Martian flyers; no neutral shadow is drawn under it.
- **Abilities.** Tunnel (Mole), Bomb Run (Gyrocopter) and Assemble
  (Engineer) are one button each (the offered commands are never buttons).
  Without a legal choice the button is `aria-disabled` and names why: "It
  surfaced this turn", "It moved this turn", "No free tile within 3"; "No
  enemy within 2 tiles", "Frozen: it cannot bomb this turn"; "Needs
  Marksmanship", "Your Capital is full", "Not enough Coins", "No free tile",
  "No home city". A press aims it: the dock shows the aiming panel of the
  [no-coordinates rule](#no-coordinates-minimal-text-bead-pulp_wars-b5f8)
  (the ability's icon and name, its `?`, any unit buttons, and the
  actions), the board's only targets become the ability's and the camera
  frames them; Escape steps back a stage (Back), Cancel leaves.
  - **Tunnel** (passenger first, bead `pulp_wars-78i.9`; trimmed by bead
    `pulp_wars-b5f.8`). When fresh Hammerers next to the Mole could ride,
    the best one (the most HP, then the lowest ID) is **seated** at once: a
    short rope runs from it to the Mole, with a hammer-head pip at the
    Mole's end, and it wears a "Riding" badge; every other Hammerer that
    could ride wears "Ride". Choosing a badge on the board seats that
    Hammerer (one at a time); choosing the seated one unseats it, and the
    Mole tunnels alone. The dock is the drill icon and "Tunnel" with its
    `?` ("Choose where the Mole surfaces. Tap a Hammerer to seat or unseat
    it. Damage is a forecast: enemies may move before the Mole surfaces"),
    **who rides** (the seated Hammerer's portrait and "12/12", not a
    button; accessible name "Hammerer, 12 of 12 HP, riding"), the one
    "Alone" toggle (accessible name "Tunnel alone"; pressed again it seats
    the best Hammerer again), and Cancel. Since bead `pulp_wars-9im` the
    dock has no button per Hammerer: each wears its badge and a Help ring
    on the board and is seated there. No word "Passenger", no
    destination chips, no sentences. With no Hammerer that could ride,
    neither appears.
  - Every offered **destination** is a Move mark; only one that
    would erupt on someone is labelled ("Erupt −6"). The focused one shows
    its forecast (the eruption ring, "−3" on each visible hostile unit on
    the ground, the Field Defense it would undermine) and its **ghosts**: a
    translucent Mole on it and, with a passenger seated, a translucent
    Hammerer on its default landing next to it: the free tile closest to the
    visible enemy unit or village nearest to the destination, else the tile
    continuing the tunnel's direction, ties in offered order. A destination
    is named, for the cursor and Tab, by what it would erupt on: "Surface
    next to Catapult and Captain, erupts for 6, undermines Field Defense",
    "Surface in the open", with ". Hammerer stays behind" where no tile
    next to it is free.
  - Choosing a destination on the board **chooses** it, as a Bomb Run
    target is chosen before its landing: the tile is outlined solid and
    keeps its ghosts and forecast, and the seated Hammerer's other legal
    landings next to it are small dots ("The Hammerer lands here instead");
    choosing a dot moves the Hammerer's ghost there. The dock keeps its head
    (the `?` now says "Tap the tile again or press Tunnel. Tap a dot to move
    the Hammerer. Damage is a forecast: ...") and who rides, and
    offers **Tunnel** (primary; accessible name "Tunnel. Surface next to
    ..."), Back and Cancel. Choosing the destination again, or Tunnel,
    sends the one TUNNEL command, with the rider and its landing or alone.
    Escape (Back) returns to the destinations with the passenger still
    seated; another destination can be chosen at once. The common case is
    Tunnel, the destination, the destination again. Without a Hammerer that
    could ride, choosing a destination tunnels at once.
  - **Bomb Run**: the targets within 2 are Attack marks labelled
    "Bomb −5" (or "Bomb −5 · Kills"); hostile units in range bombed this
    turn are marked "Bombed this turn". The dock is "Bomb Run" with its `?`
    and Cancel; it lists no targets (bead `pulp_wars-9im`): a target is
    chosen on the board (named "Bomb the Marksman: ...").
    Choosing a target marks its landing tiles beyond it (Move marks). Like
    the Tunnel's destinations, only a threatened landing is labelled ("Land
    · up to 8"); a safe one is the plain outline (bead `pulp_wars-eu3r.9`).
    Every landing is named ("Land here. Lands next to: up to 8 damage next
    turn", "Land here. Safe ..."), the target keeps its
    "Bomb −5" mark and a killed exploding target's blast is shown; the dock
    keeps only its head, Back and Cancel. Landings are chosen on the board.
  - **Assemble**: the free tiles round the Engineer are Place marks
    (no labels; named "Assemble here: ..."), and the dock is
    "Assemble" with its `?` ("Choose a tile next to the Engineer. The
    Clockwork Gunner arrives exhausted"), one line "4 Coins · slot 2/3",
    and Cancel; its accessible name adds "Assemble a Clockwork Gunner: 4
    Coins, slot 2/3 in your Capital" (a home city that is not the Capital
    is "its home city").

  - **Repair** is the Engineer's Tend Wounded button, labelled "Repair" with
    the chip "+4 machines, +2 others" and the tooltip "Heal adjacent units:
    +4 machines, +2 others. Cures Plague, bites, and frost"; a selected
    Engineer marks its targets "+4 HP" or "+2 HP" from the exact preview.
  - Dwarves dig in instead of building Field Defense, so a Hammerer or Mole
    shows no Fortify (bead `pulp_wars-2yc.108`).
- **Attack preview** (own and enemy attacks; the cursor description carries
  every line): notes "Dug in", "Plated: at most 4", "Ignores fortification"
  (a Blasting Steam Cannon), and "Knocks back" or "Knockback blocked" (no
  tile is named); while a Cannon target is focused, a short earth arrow
  points to the tile it is knocked to (outlined), or ends in a cross when
  blocked. The
  shooter's lines ("Clockwork: full strength", the Gunner's "Then 1 more
  shot" and "Cannot move after firing") are drawn on the focused target
  only, so a row of targets stays calm.
- **Cues** (effects canvas; reduced motion holds a frame, the eruption its
  peak): a **tunnel** throws up dirt and steam where the Mole and its rider
  dive and draws a dotted dirt trail to each mound; the **eruption**
  (`DWARF_ERUPTION_TIMELINE_V7`) shows the mound until the units are back
  (120 ms), then the burst at the Mole's tile, smaller bursts on its eight
  tiles clockwise from the north, a rising dust and steam puff, and each
  victim's damage; the timeline's 1 px shakes are left out (calm). A **bomb
  run** flies the Gyrocopter beyond its target, then the bomb falls 24 px
  and blasts (`EFFECT:BOMB_BLAST`) and the target shows its damage. An
  **Assemble** turns a copper key over the new Gunner and puffs steam; a
  **Repair** throws wrench sparks on each repaired unit (after the Tend
  ring); a **Knockback** slides the target one tile back (it waits where
  the slide starts) with a puff of steam. Without the effect sprites
  (Classic look, LEGACY) code shapes stand in.
- **Log.** "Your Steam Mole tunnelled (with a Hammerer)", "Your Steam Mole
  erupted: 2 units hit" (toast), "Your Gyrocopter bombed a Marksman for 5"
  (toast), "Your Engineer assembled a Clockwork Gunner", "Your Engineer
  repaired 2 units (+8 HP)", "Your Steam Cannon knocked back a Guard",
  "Field Defense undermined".
- **City panel.** A Dwarf viewer's city counts slots ("5/7 slots"; every
  Dwarf unit takes one, and an Engineer's Assemble uses one of its home
  city's) and every train card names its slot.
- **Help.** A "Dwarves" section lists the twelve section-16.3 sentences for
  every viewer of a match with a Dwarf seat (numbers and names from the
  registry and the constants); a Dwarf viewer is not told of the Raider's
  Escape.

## Current Ruleset 7 Candy overlay

This overlay implements
[Candy spec section 15](../product/RULESET_7_CANDY.md#15-ui-requirements)
(`pulp_wars-jdb.6`, after the stand-in of the engine bead
`pulp_wars-jdb.3`) with the production art of the
[Candy art fragment](../art/factions/CANDY.md) (bead `pulp_wars-jdb.5`);
the spec's
[section 24](../product/RULESET_7_CANDY.md#24-implementation-notes-pulp_wars-jdb6)
lists where it reads the spec narrowly. The Candy rules are part of
[Ruleset 7: current rules](../product/RULESET_7_CURRENT.md#23-candy-faction-rules).
Every cue reads only the public view, the offered commands, and the public
previews. A match without a Candy seat looks as before apart from the extra
faction option.

- **Setup.** Every seat's faction select offers the Candy last, after the
  Dwarves, under the one-faction-per-player rule. Saves, resume, and the
  Showcase keep Candy seats.
- **Art and labels.** Candy units, portraits, cities, and ships use the
  production art of `pulp_wars-jdb.5` (a raster that fails to load falls
  back to the Human art, and the Classic and LEGACY looks draw Human
  sprites; all three wear the **Candy badge**, a wrapped sweet, on the
  board and on the unit's portrait, `pulp_wars-jdb.9`) and are
  named by the Candy registration (Toffee Trooper, Donut Racer, Gumball
  Gunner, Marshmallow, Confectioner, Pie Launcher, Chocolate Bunny, Gingerbread
  Giant). Borders and pennants use the Candy colour, cotton-candy pink
  (`#ffb8d8`). The Gallery has a Candy column with the same art and plays
  Sugar Rush, Re-bake, and Sugar Toss on its demo board. The faction emblem
  is registered and not drawn.
- **Commands** (the interface of `pulp_wars-jdb.6`, under
  [board targeting](#board-targeting-bead-pulp_wars-9im)). The dock has
  one button per Candy ability: "Sugar Rush", "Re-bake" and "Sugar Toss",
  each disabled with its reason when it has no legal choice. None lists
  its targets. An armed Sugar Rush shows its reach (Move marks, sparkles
  on the tiles only the Rush reaches) and its attacks; an aimed Re-bake
  shows each Crumbs tile it may bake back as a Place mark with the unit's
  ghost and "5 Coins · 7 HP" (named "Re-bake Chocolate Bunny: 5 Coins, 7 HP",
  from `previewRebakeV7`). A selected Gumball Gunner shows the own units
  it may heal as Help rings labelled "+2" (named "Toss to Toffee Trooper: +2",
  from `previewSugarTossV7`) beside its Moves and Attacks, with nothing
  armed; choosing one tosses the sugar. Its Sugar Toss button narrows the
  board to the heals. The Confectioner's Tend
  Wounded button reads "Frosting". No text contains a coordinate.
- **Markers.** A Rushed unit carries a chip ("Rushed: +1 Move, +1 Attack on
  its first attack"; a Donut Racer "Rushed: may move again after
  attacking"; a Chocolate Bunny its Sugar Frenzy continuations left as two
  pips), and on its owner's view a small house when Home Sweet Home will
  spare it where it stands. A Crashed unit has a swirl over a faded sprite
  ("Crashed: can move, can't act this turn" on its owner's turn, otherwise
  "Crashed: can't act on its next turn"), and a Splatted unit a pie
  ("Splatted: can't strike back this turn"). The markers are still;
  a Rush, the start and the end of a Crash, a Re-bake, a Sugar Toss, a
  Bounce, and eaten Crumbs each play a short cue, of which reduced motion
  holds one frame. Crumbs, which only a Candy seat sees since `7r156`, are a
  token with the fallen unit's head, a pip
  per turn left, and a peppermint dot when they bite; the tile info reads
  "Chocolate Bunny Crumbs: 3 turns left" and, for Crumbs that bite, "Peppermint
  Surprise: an enemy that eats them takes 3".
- **Previews.** An attack preview adds "Sugar Rush +1", "Splat: no
  strike-back this turn", "No strike-back: Splatted", and "Bounces back",
  "Bounce blocked", or "May bounce back" (with an arrow to the tile on the
  board); a Move onto hostile Crumbs the viewer knows of says "Eats Crumbs" and the
  Peppermint damage (since `7r156` a Candy seat only: for anybody else the
  bite is a surprise, and a notice names it afterwards).
- **Reasons.** A disabled Sugar Rush says "Crashed", "Already moved",
  "Already acted", or "Already rushed"; a disabled Re-bake "Crashed", "No
  home city", "No Crumbs next to it", "The Crumbs are covered", that its
  city is full, or "Not enough Coins"; a disabled Sugar Toss "Crashed" or
  "No wounded unit within 2 tiles". Candy never builds Field Defense, so a
  Toffee Trooper or a Marshmallow shows no Fortify (bead `pulp_wars-2yc.108`).
- **Log, technology tree, and Help.** The log has a line for a Rush, a
  Crash (a count), a Re-bake, eaten Crumbs (with the Peppermint damage),
  stale Crumbs, a Sugar Toss, a Splat, and a Bounce. A Candy viewer's tree
  shows Home Sweet Home and Peppermint Surprise with their unlock text, and
  Help has one sentence per Candy rule for every viewer of a match with a
  Candy seat.

## Current Ruleset 7 revision 21 achievements overlay

Rules: [revision 21](../product/RULESET_7_REVISION_21_ACHIEVEMENTS.md)
(bead `pulp_wars-9s0.4`), folded into
[current rules section 5](../product/RULESET_7_CURRENT.md#5-achievements-and-monuments).
The Achievements screen, the completion notice,
and the Monument action keep their revision-5 behaviour; this overlay lists
what changed.

- **Seven achievements.** The Achievements screen (menu) lists Explorer,
  Engineer, Muster, Conqueror, Land Baron, Sea Dog, and Slayer, in that
  order. Under the heading one line says "Each achievement earns a free
  Monument: +3 population, one per city."
- **Card.** State symbol, name, one-line goal, progress meter, status. The
  goals of the new four are "Capture an enemy city.", "Own 5 cities at
  once.", "Own 3 warships at once.", and "Get 5 kills with one unit." The
  status is "{current} / {required}" while the achievement is open, "Done!
  Build your monument." when complete, and "Monument built" when spent.
  Explorer, Engineer, and Muster read "Needs {technology}" until their
  technology is researched; the new four need no technology and show their
  count from the first turn. The meter is clamped at the requirement.
- **Dry Land.** A Dry Land match has no ships, so the Sea Dog card is
  omitted there (six cards).
- **Completion notice.** "{Name} achievement complete", with the display
  name ("Land Baron", "Sea Dog"), then "You can now build a monument on one
  of your tiles." Notices queue in event order and wait for a mandatory
  city reward. A notice also waits until the board has played the command
  that earned it (a Knight's kill and advance, a Move that explores), so
  its scrim never hides that playback (bead `pulp_wars-2yc.84`).
- **The deed** (bead `pulp_wars-2yc.70`, the user 2026-10-16). Between the
  heading and the reward line the notice says what the player did, with
  the number that earned it, read from the view right after the unlock
  (`achievementDeedV7`; no engine change, the counts are the viewer's own
  progress, mills, and units):
  - Explorer: "You explored {n} of the map's {total} tiles." ("You explored
    every tile of the map." when they are all explored).
  - Engineer: "Your {mill} makes {n} population.", the mill in its
    faction's name ("Bone Mill"); "One of your mills makes {n} population."
    when no mill reaches it in the view.
  - Muster: "You field {n} different unit types at once."
  - Conqueror: "You captured {city}, an enemy capital.", the city of the
    capture in the same command; "You captured an enemy capital." without
    one.
  - Land Baron: "Your empire spans {n} cities."
  - Sea Dog: "You command {n} warships at once."; Ice Folk: "You hold the
    ice with {n} units at once."
  - Slayer: "Your {unit} has killed {n} enemy units.", the unit with the
    most kills; "One of your units has killed {n} enemy units." when none
    is in the view.

  A count below the requirement (a view older than the unlock) reads as the
  requirement. A complete or spent card on the Achievements screen shows
  the same line under its goal: the popup's line for an achievement this
  session saw unlock, else the line from the live counts while they still
  meet the goal, else none. No line names a tile.

- **Monument.** Each unlocked, unspent entitlement offers its own "Monument"
  action on an eligible tile (`command-build_monument-{id}`). A built
  Monument's source chip reads "{Name} monument".
- **Technology tree.** The trophy badge stays on Scouting, Engineering, and
  Drill only.
- **Help.** One tip explains achievements: "Achievements (see the menu)
  each earn a free Monument: +3 population, one per city. Conquer, expand,
  sail, and keep your killers alive."
- **No new art.** The cards use the existing drawn state symbols and the
  notice the existing trophy icon.

## Current Ruleset 7 unique factions overlay

This overlay (`pulp_wars-w5j.1`) applies to the setup of the current Ruleset
7 route in both art sets; the rule is in the
[unique-factions overlay](../product/RULESET_7_UNIQUE_FACTIONS.md). Where a
faction overlay below says the seats default to Human, or that every seat's
select offers every faction, this overlay wins.

- **Every player plays a different faction.** Under the **Factions** legend
  the hint reads "Every player plays a different faction. Take an
  opponent's and they switch to a free one." "Your faction" offers every
  faction; in each opponent's select
  ("Player N faction") the factions the other shown seats play are disabled,
  so the form can never hold two seats of one faction. The option labels are
  unchanged.
- **Distinct defaults.** Seats 0–3 default to Human, Undead, Goblin, and
  Dinosaur. Seats keep their choice in seat order, the human first: picking
  an opponent's faction for yourself, raising the opponent count, or a
  script setting a taken faction moves each later seat whose faction an
  earlier seat now plays to the first untaken faction in the frozen faction
  order. The AI seats are therefore always distinct, and every seat count
  from 2 to the faction count always has a legal assignment (the
  [many players overlay](#current-ruleset-7-many-players-overlay) raised
  the limit from 4; seats past the fourth default to the next factions in
  the same order).
- **Showcase.** The Showcase uses the same selects and the same rule.
- **Launch and resume.** A setup that still repeats a faction (never built
  by the form) is refused by the engine with `DUPLICATE_FACTION` and the
  setup error "Every player must play a different faction." A save carrying
  the headless and test only mirror option opens the save-recovery screen
  ("Saved match repeats a faction; every player must play a different
  faction.").

## Current Ruleset 7 many players overlay

This overlay (`pulp_wars-ykw.5`) applies to the current Ruleset 7 route in
both art sets; the rules are in the
[map scale spec](../product/RULESET_7_MAP_SCALE.md) (sections 6.3, 8.1 and
8.5). Where an older section says one to three opponents, a minimum size per
opponent count, four seats, or a faction select per row, this overlay wins.
Everything the setup offers is read from the engine's map-scale queries
(`src/render/setup-options-v7.ts`); no size, seat or village table is
repeated in the interface.

**Setup**

- **Opponents** offers 1 up to one less than the number of factions (7
  today). Every player plays a different faction, so the unique-factions
  rule above holds at every count: seats default to the factions in their
  registration order, and with every faction taken an opponent's select has
  nothing free (only "Your faction" still swaps).
- **Size** offers only the sizes legal for the chosen map and player count.
  A size the engine classes as crowded reads "11 × 11 · Crowded" in the
  list.
- **Under Size and Map**, one line: the villages of the chosen board as the
  most it holds ("Up to 5 villages", "Up to 1 village", "No villages"),
  and, on a crowded board, the **Crowded** mark: a crossed-swords icon and
  the one word, with "Few or no villages. Expect early fighting." as its
  tooltip and accessible description. The Showcase shows no village line.
- **A choice that stops being legal moves, visibly.** When the opponent
  count or the map changes and the size is no longer legal, the size moves
  to the nearest legal one (the larger of two equally near); the line under
  Size then reads "Size changed to 14 × 14." (`role="status"`) and the Size
  select is ringed in gold until the next change. With reduced motion the
  ring appears without its pulse. The form is updated in place: no control
  is replaced and focus stays.
- **Map.** A map type that cannot take the players at any size is disabled
  with a short reason in its label: "Showcase (up to 3 opponents)". Raising
  the opponents past that while it is selected moves the map to Fjords
  ("Map changed to Fjords."). Every generated map type takes every
  opponent count at some size.
- **Mode.** The Mode select's tooltip reads "AIs allied: every opponent is
  allied against you."
- **Factions** is a compact grid, two seats a row on desktop and phone
  (the eight opponents of a nine-player game are four rows): each cell is
  the faction's emblem (its
  Fighter portrait ringed in the faction colour) beside the seat's select
  ("Your faction", "Opponent 1", "Opponent 2"…). The emblem follows the select in
  place. There is no random choice.

**Match**

- **Turn-order strip.** In a match with three or more players the HUD
  shows, after the coins and the turn, a strip of small faction emblems in
  turn order, each ringed in its faction colour: the player whose turn it is
  has a second, gold ring and is slightly larger; a player who is out is
  grey and crossed out. It is a list ("Turn order"), not a control: nothing
  in it takes focus, and each emblem's name is spoken ("Dwarves, playing
  now", "Goblins, out", "You"). Below 600 CSS px
  the strip collapses to the current player's emblem and the place in the
  order, "3/9". Two-player matches have no strip.
- **AI-turn status.** With two or more opponents still in the game the
  status reads "The Dwarves are playing… (3 of 7)". The count starts
  with the opponent who plays right after the human, so it runs 1, 2, 3…
  while the player waits, and it skips players who are out. Below 600 CSS
  px the "(3 of 7)" is left out (the strip shows "3/8").
- **Leaderboard.** One row per player as before; the row of the player
  whose turn it is has a gold edge and a gold ring on its swatch
  (`aria-current`). The list scrolls inside its popup when it does not fit.
  A row is the swatch, the name ("You" or the tribe, see Player names
  below), the cities and units, and the score: the same shape for every
  faction (the Cultists' Favour stays in their own top bar). The rows are
  ranked by score, highest first, in every mode and online too: players
  still in the match first, a tie broken by more cities and then the turn
  order, and eliminated players last in turn order (`pulp_wars-8l9z`).
- **Results.** Victory and Defeat list every player once, in leaderboard
  order: emblem, "You" or the tribe ("Goblins"), a trophy on
  the winner of a Victory, "Out" on players who lost every city, and the
  city count. The list scrolls inside the dialog. A Defeat shows no trophy:
  the match ends with the other players still in it.
- **Elimination message** (`pulp_wars-8l9z`). Whenever a player is
  eliminated, by you, by another player or otherwise, one slim line in the
  reinforcement banner's plate and queue (`waveArrivalBannerV7`'s place,
  `pulp_wars-hmyk.18`) names who is out and, when known, by whom: "You
  eliminated the Goblins.", "The Undead eliminated the Goblins.", "The
  Goblins are out."; online the players' online names ("Bob eliminated AI
  1.", "Bob is out."). The eliminated player's emblem and stripe lead it;
  no kicker, no story line. The eliminator is the captor of the eliminated
  player's city in the same boundary (`CITY_CAPTURED`, projected to every
  viewer like `PLAYER_ELIMINATED`), so nothing hidden is named. It shows
  once the board has played that boundary (at once under Fast Forward or
  when the playback is cut short), during AI turns as during yours, goes by
  itself or at a tap, and never takes the focus. A boundary that also ends
  the match shows none (the end screen says it), nor does your own
  elimination online (the "You're out" dialog says it). The match has no
  event log; the text harness (`play:text`) already prints
  `PLAYER_ELIMINATED`.
- **Player names** (bead pulp_wars-2yc.56). The interface never says
  "Player N". The viewer is "You" ("you", "your"); every other seat is its
  tribe in the plural: bare as a label ("Martians" on a leaderboard row, a
  results row, a unit's or city's owner line, a turn-strip emblem) and with
  "the" in a sentence ("The Martians are playing…", "Aldmere lost to the
  Martians", "the Martians' Brain", "the Ice Folk's Ice Archer"). Only when
  two or more rival seats play the same tribe does each carry its place
  among them, in seat order: "Goblins (1)", "Goblins (2)"; the viewer's own
  seat never counts, so a rival of the viewer's tribe stays "Goblins". The
  campaign gives its seats no story names, so missions follow the same
  rule. The setup's opponent rows read "Opponent 1", "Opponent 2"… (the
  select beside each names the tribe). Older examples elsewhere in the docs
  that say "Player 2's …" now read "the <tribe>'s …"
  (`src/render/player-names-v7.ts`).
- **Resume and Help.** The resume summary names the player count ("Turn 7 ·
  12 coins · 9 players · Dry land").

**Nine seats and the Cultists** (bead `pulp_wars-mch9.20`). The Cultists
are offered wherever a faction is picked or browsed, and a game holds the
player and up to eight opponents:

- **Setup.** Opponents is 1 to 8. The tribe picker has nine cards: one row
  on a desktop, three rows of three under 600 CSS px (four a row left the
  ninth alone). Eight opponents are four rows of seat cells; Alliances and
  AI head start work as with fewer seats (every one of the eight is allied
  against the player, each starts with the extra Coins).
- **Sizes.** The Size select lists what the engine allows for the seats on
  the map type (`allowedBoardSizesV7`): nine players fit 11 × 11 only on
  Dry Land, and 14 × 14 on every type but Archipelago; smaller boards are
  marked Crowded. Nothing here repeats a table.
- **Match.** The turn-order strip holds nine emblems (it scrolls in its
  frame on a narrow desktop and collapses to "1/9" on a phone). The
  leaderboard and the end-of-match list hold nine rows; on a phone a row is
  the tighter one of five or more players, and the list scrolls in its
  popup. The Cult's row has its emerald faction chip (`--pw-emerald` on
  `--pw-emerald-fill`) and, for the Cult player, its Favour.
- **Everywhere else.** The Cult is the ninth column of the Gallery's Units,
  Buildings (its cities, obelisk and seven Monuments) and Terrain (its
  ground and forest) tabs, the ninth entry of the campaign roster (locked:
  mission 10 unlocks it, `pulp_wars-v642.1`), and stands in the title scene (its Initiate
  or its Herald, or both where there is room). The Stargazer's Gallery card has no
  animation preview: it cannot attack and Star-fall needs a circle.
- **Sound.** The Cult has its own theme (`theme.cultists`, bead
  `pulp_wars-mch9.25`): a Cult player hears it in a match and on New game,
  and the Gallery's Sounds tab plays it from the Cultists' theme row. It
  has no sounds of its own yet: its abilities use the game's existing
  sounds, and its Battleship fires the Human cannonball.

## Current Ruleset 7 title scene and menu

This overlay (`pulp_wars-2yc.4`, `pulp_wars-2yc.9`, `pulp_wars-2yc.18`)
defines the front screens of the current Ruleset 7 route: the main menu and
the screens it opens (new game, campaign, Settings, save recovery). Ruleset
5 and 6 routes are unchanged.

- **Main menu.** The title screen of a video game: the title scene fills
  the screen, the logo stands on it, and the actions are large buttons laid
  directly over the picture, never in a panel, a side column or a dialog. In
  order: **Continue** (only when a saved game is waiting; under the word,
  its summary: "Turn 7 · 12 coins · 2 players · Continents", or "Mission 2 ·
  The Warrens · Turn 7"), **New game**, **Tutorial** (bead
  `pulp_wars-0yxy`, [Tutorial](#tutorial)), **Campaign**, **Gallery**
  (in developer mode only, `pulp_wars-5xki`), **Settings**, **About**
  (bead `pulp_wars-2yc.92`). Each button is an
  icon and one or two words. The first
  button is the primary one (Continue, else New game; for a first-time
  player Tutorial comes first and is the primary one). On a wide screen the
  logo is top left and the stack bottom left, and the scene's units stand
  clear of it; on a phone or an upright tablet the logo and the stack are
  centred over the scene. A light vignette lies behind the stack. Nothing overflows and the page never scrolls sideways,
  from a phone to a large desktop; a short window tightens the stack.
- **Buttons.** A cream plate with an ink edge and the logo's red drop; the
  primary one is the game's orange. Selected (pointer over it, or keyboard
  focus, which also draws a light ring) a button turns gold and steps
  forward; pressed, it sinks onto its drop. The step is animated only with
  full motion (the setting and the system preference). Every click makes
  the interface's click sound, like any button.
- **Keyboard.** The menu is entered with its first button focused, so Enter
  starts at once. Arrow Up and Down move through the stack and wrap, Home
  and End go to its ends, Tab moves on as usual, Enter or Space activates.
  A match's shortcuts (T, G, ?, E) do nothing on the front screens.
- **Screens opened from the menu.** New game, Campaign, Settings and About
  each open one panel over the dimmed scene, with the small logo above it.
  The panel starts with a **Menu** button (accessible name "Main menu") and
  the screen's title ("New game", "Campaign", "Settings", "About"). Focus
  moves to the
  Menu button on open; Menu or Escape returns to the main menu with focus
  on the button that opened the screen (in a mission briefing Escape first
  steps back to the mission list). Gallery opens the Gallery screen; its
  Back returns to the menu with focus on Gallery.
- **New game.** Since the quick start (`pulp_wars-2yc.54`, the
  [quick start overlay](#current-ruleset-7-quick-start-overlay)): Game mode,
  Your tribe, Opponents, Difficulty, one line naming the map and its size,
  then **Custom game** (closed; Advanced settings before
  `pulp_wars-2yc.103`) holding **Players** (Alliances, AI head
  start), **Map** (Map, Size, the village and Crowded line, the map's
  sentence, Curiosities, New map / Use seed) and **Factions**, where each
  seat is a card in its faction's colour with the
  emblem of the tribe grid ([one framing](STYLE.md#faction-emblems)). The start button is the one primary button, full width; it
  reads **Start regular game** or **Start custom game** (the
  [regular and custom games](QUICK_START.md#regular-and-custom-games) of
  `pulp_wars-2yc.103`; "Play" and "Start new game" before), and a saved
  game it replaces stays untouched until then. While the menu is shown the form is already built and kept
  hidden, so opening it is instant.
- **Settings.** Motion, Animation speed, UI size, High contrast, Hints
  (bead `pulp_wars-2yc.39`) and the
  sound toggle and volume, the same controls as a match's Settings; the
  front screens follow UI size and contrast too. The match-only actions
  (Restart, Delete save, the map seed, developer tools) stay in a match's
  Settings.
- **About** (bead `pulp_wars-2yc.92`). A narrow panel of short plain
  lines: **Pulp Wars**, "A game by Nadbor Drozd", the email
  nadbordrozd@gmail.com as a `mailto:` link; then the credits, a list
  named "Credits": "Made with Claude Opus 5.5", "Graphics generated with
  PixelLab", "Sound effects generated with ElevenLabs", "Music generated
  with Suno"; last, the link **More games by Nadbor** to
  https://nadbordrozd.github.io/projects/, which opens in a new tab
  (`target="_blank"`, `rel="noopener"`), and **Licences**. Tab reaches Menu,
  the email, the link and Licences; Menu or Escape returns to the menu with
  focus on About. It fits a 320 px phone without scrolling sideways.
- **Licences** (bead `pulp_wars-ckkt.6`, [LICENCES.md](../LICENCES.md)), one
  screen under About: the licence texts of the fonts and the code by others,
  one folded entry each. The texts are loaded when the screen is first opened
  and then kept; if that fails a line says so, with **Try again**. Its back
  button reads **About**; it, Escape and Android's Back return to About with
  focus on Licences.
- **Foot of the menu.** Small and out of the stack: **Delete save**, only
  with a saved game (it deletes at once, as before). Without a saved game
  the menu has no foot. There is no link to an earlier ruleset
  (`pulp_wars-lky5`).
- **Save can't be loaded.** One panel with the reason in one or two
  sentences (a newer version of the game, rules that changed too much, an
  updated mission, damage), the line that campaign progress, stars and
  settings are kept, the diagnostic under Details, and Delete save; no Menu
  button (there is nothing else to do until the save is deleted). The words
  are in `src/render/save-recovery-presentation-v7.ts`, the cases in
  [SAVES.md](../architecture/SAVES.md#a-save-that-cannot-be-opened).
- **The rules have changed.** Under Continue, for a match saved under an
  earlier ruleset, until its next move: "The rules have changed since. This
  game goes on under the new ones." (`pulp_wars-ckkt.2`).
- **Title scene: the front line** (`pulp_wars-2yc.4`, rebuilt with the
  board's current art in `pulp_wars-3bfe`). A diorama behind every front
  screen, made only of the game's own art. Two camps face each other over an
  open strip of trampled earth. At the west the green side: grass, icing
  under the Candy golem, jungle under the T-rex, and a Human city before
  its woods. At the east the grey side: graveyard ground with an Undead
  city, regolith under the Martians, and a bay with the board's sand and
  surf and a galleon afloat. At the back the snowy range with the frost
  giant, a hazy far range, and a sky of flat tones with clouds, the
  gyrocopter and the saucer.
  - **The land** is painted from the board's ground textures, with round
    borders and the board's ragged spill; no border is straight.
  - **The units.** Nobody appears twice, everyone stands on fitting ground,
    and nobody hides another's face or legs. The west looks east; the east
    looks west or straight ahead. Sprites are not mirrored, so the casting
    does it. The front rank is the smaller units, the giants stand behind.
  - **Round the menu.** On a wide screen the scene is east of the buttons.
    On an upright tablet the cities and giants stand beside them and the
    front rank under them. On a phone four whole units stand under the last
    button. No unit, city, ship or flyer is half hidden by the buttons;
    one that has no room is left out. All nine factions show from 700 px of
    width up. A phone whose buttons reach the bottom shows the land alone.
  - **Scale.** Art is drawn at a whole number of screen pixels per art
    pixel; a wider picture shows more units, not larger ones.
  - **Legibility.** The veil behind the menu is light: the logo and the
    buttons carry their own outlines and plates, and the sky stays clear.
  - **Motion.** With full motion the clouds drift, units bob by one art
    pixel, the flyers by up to two, the ship rides, and the surf runs up the
    sand, ten frames a second; with reduced motion (the setting, which
    starts from the system preference) it is a still picture.
  - It is hidden from assistive technology, takes no input and makes no
    sound; it stops while a match or the Gallery is shown. The buttons work
    before the picture is complete.
- **Leaving a match.** A match's menu ends with **Save & quit**, which
  saves and shows the main menu with Continue focused. Every end dialog has
  **Main menu** after its other actions (Victory and Defeat: Play again,
  Main menu; a mission: Next mission and Replay mission, or Retry mission,
  then Campaign, Main menu). Main
  menu clears the finished match from the autosave slot (there is nothing
  in it to continue; a mission's win is already recorded) and shows the
  main menu without Continue, focus on New game.

## Current Ruleset 7 Gallery

This overlay (`pulp_wars-ic8`) adds one front screen to the current Ruleset
7 route. Ruleset 5 and 6 routes are unchanged.

- **Entry.** The main menu has a **Gallery** button
  ([title scene and menu](#current-ruleset-7-title-scene-and-menu)) in
  developer mode only (`pulp_wars-5xki`,
  [Campaign mode](../product/CAMPAIGN.md) section 25). Back
  (or Escape) returns to the main menu with focus on the Gallery button.
  The Gallery never touches the save.
- **Look.** Always the live CHIBI look, whatever the art set: each cell is
  one board tile drawn like the board draws it (Grass, or Shallow Water
  for ships and transports), the unit on its measured ground shadow. A
  building stands on a cell of its faction's own ground as the board draws
  that faction's territory (`pulp_wars-2yc.68`: the textured grounds, the
  Cult bog and Candy frosting tiles, Snow for the Ice Folk, the default
  Grass for the Humans and a shared cell; Shallow Water under Ports and
  Shipyards), and the tile improvements are drawn with the board's
  [building fade](../art/BUILDING_FADE.md) (cities, the Village, the Mine
  and the Monuments stay bold); `?building-fade=0` turns it off here too. A faction piece drawn with the
  shared stand-in art is marked "Shared".
- **Units tab.** A table with one row per mechanical role (Fighter,
  Raider, Marksman, Guard, Captain, Catapult, Knight, Juggernaut, Patrol
  Boat, Battleship), then the embarked **Transport** and the **Egg**, and
  one column per registered faction in the frozen faction order. A column
  header is the faction's Fighter portrait in a ring of its colour, its
  name, and a bar in its colour. A cell shows the faction's sprite with
  its name below; a faction without the unit (every Egg cell but the
  Dinosaurs') shows "—".
- **Buildings tab.** Rows City 1, City 2, City 3 (the three art levels),
  Village and every improvement; a building whose art differs between
  factions has one cell per faction, a building every faction shares has
  one cell across the row. The cities differ, and since the
  [faction buildings](#current-ruleset-7-faction-buildings-overlay)
  (`pulp_wars-xdh.2`) so do the Farm, the Windmill and the Sawmill: each
  cell is named as that faction has the building ("Graveyard", "Solar
  Array"; "Farm" for a faction that keeps the shared one), and every cell
  stands on its faction's ground.
- **Monuments** (`pulp_wars-2yc.44`). Eight rows of the Buildings tab:
  **Monument** (the obelisk another player sees, since a Monument's
  achievement is its owner's to know) and one per achievement, named as
  the game names it ("Explorer Monument" to "Slayer Monument"). Each has a
  cell per shown faction with that faction's own sprite on its ground; the
  faction and row chips filter them like every other row. A detail says
  which achievement earns the Monument and what it asks for; the obelisk's
  says "Another player's Monument: its achievement stays hidden." A
  faction the Gallery hides (the Cult today) has no column; its Monuments
  appear when it is offered, with no change here.
- **Sounds tab** (`pulp_wars-2yc.19`,
  [Sound](SOUND.md#the-gallerys-sounds-tab)). The last tab has no table and
  no filters: the Settings sound toggle and volume slider, then every sound
  of the game as a card (picture, name, when it plays) that plays it, in
  the groups Attacks, Hits, Units, Abilities, Cities and economy, Turn and
  match and Interface, and a **Themes** group with one row per faction
  ("Coming soon" until a theme exists). A playing card is outlined, a long
  sound has a stop button, and with sound off the tab says so and offers
  to turn it on. Every card is a tab stop; the arrow keys move between
  cards and their controls. Each card also says where its sound comes from
  (`pulp_wars-2yc.20`): the library file of a recorded sound and the
  stretch cut from it, or "Generated"; a recorded card has a **Generated**
  button that plays the synthesised sound it replaced
  ([Stock recordings](SOUND.md#stock-recordings)).
- **Filters.** A "Filters" disclosure (open on a wide screen, closed on a
  phone) holds a chip per faction and a chip per row, each group with All
  and None. The tab and both selections are remembered per viewer in this
  browser (`pulpWars.ruleset7.gallery.v1`); blocked storage keeps them for
  the page only. The record names what the viewer switched off, so a row
  or a faction added to the game later is shown (`pulp_wars-2yc.46`: a
  record written before that listed what was shown, which hid every row
  added since, the seven achievement Monuments among them; such a record
  keeps its tab and shows everything). With nothing selected the table reads "Nothing
  selected."
- **Layout.** The table scrolls inside its own frame in both directions,
  its header row and first column sticky; the page never scrolls
  sideways, on a phone or a desktop. There is one vertical scroller
  (`pulp_wars-2yc.73`): the Gallery is exactly one screen tall (the
  dynamic viewport, so a phone's URL bar adds no page scroll), the
  header, the tabs and the filters stay put, and the table (on the Sounds
  tab, the cards) fills the rest and scrolls; the page itself never
  scrolls, on any tab. Open filters stop at about half the screen height
  and scroll their own chips, so the table keeps room on a short phone.
- **Keyboard.** The table is a grid with one tab stop: the arrow keys move
  between cells (skipping empty ones), Home and End go to a row's ends,
  Enter or Space opens the cell. The tabs switch with the arrow keys.
- **Detail.** A dialog over a dim scrim (click outside, Escape or the
  close button close it and return focus to the cell): the large tile, the
  portrait, the faction, the name, "role · tactical role", the cost (or
  "City reward"), the stats (HP, Attack, Defense, Move, Range, Sight,
  Slots), the technology, the abilities with their short Help texts and
  the role's restrictions. Arrow buttons (and the arrow keys) step to the
  previous or next faction along the row and the previous or next unit
  down the column, within the shown rows and columns. A building's
  detail has its description, effect text, cost and technology.
- **Animation preview.** A unit with an attack or an ability command has
  a demo board, played by the real board host on a throwaway engine state
  (the unit beside its capital, an enemy Guard in reach): one button per
  cue (Attack, Kaboom!, Wail, Raise Dead, Devour, Rally and its faction
  names, Tend or Repair, Beam Down, Mind Control, Tractor Beam, Bolas,
  Cold Snap, Tunnel, Bomb Run, Assemble) and Replay. Full motion shows the
  ready unit for a moment and plays the first cue; reduced motion shows
  the ready unit, waits for a cue and plays its held frames. The board
  takes no pointer or focus and has no cursor. A cue may play more than
  one command in a row (`pulp_wars-1wy.5`): **Beam Down** is "beam down
  and shoot" (the carrier sets a Grunt that could not reach the target
  down beside itself, then the Grunt shoots), and a **Mothership's Tractor
  Beam** pulls its target from three tiles away through two tiles (a
  Saucer's pulls one). The detail describes each puller's own Tractor
  Beam ("Free once a turn" for the Mothership).
- **Minimal text.** No coordinates anywhere; labels are names, icons and
  numbers.
- **Curiosities tab** (`pulp_wars-737.6`). A third tab, with no filters and
  no faction columns (a curiosity belongs to nobody): one row of five
  cells, the **Giant Spider** on Grass, its **lair**, the **Fountain of
  Youth**, the **Shrine**, and the **Sunken Wreck** on Shallow Water. A
  detail shows "Neutral", the curiosity's one sentence, and for the Spider
  its portrait, its stats (HP, Attack, Defense, Move, Range), its
  regeneration and its bounty; the down and up arrows step through the
  five, and there is no animation preview.
- **Terrain tab** (`pulp_wars-2yc.3`), between Buildings and Curiosities,
  with the same faction and row chips (the terrain rows are remembered
  with the other filters). Rows: **Grass**, **Forest**, **Mountain**,
  **Water**, **Sea Ice** and **Rift**. A terrain some faction draws in a
  look of its own has one cell per faction: Grass (every faction's ground;
  "Snow" for the Ice Folk), Forest (the Humans' and the Undead's) and Sea
  Ice (the Ice Folk's alone). A faction that draws it like the default
  shows a plain "=" ("Same as default"), a faction without it "—"
  ("None"); neither is a button. Terrain every faction shares (Mountain,
  Water, Rift) is one cell across the row. A cell shows one tile of the
  terrain. Its detail has no rules text: a **sample board** drawn by the
  real board host (a five by five patch round that faction's capital with
  the terrain beside it and a Fighter for scale, so composed forests and
  massifs, coasts, the faction's ground inside its borders, Snow, and sea
  ice inside and outside the borders look as they do in a match) and,
  under it, every **piece** of the terrain's art from the manifests (the
  tile variants, the composed Forest pieces and clumps, the massif pieces
  and mined mountains, the four sea ice floes, the six Rift pieces). The
  arrows step along the factions that have the terrain in their own look
  and through the shown rows. When a faction gets forests or mountains of
  its own, its cell, pieces and sample board appear from
  `galleryTerrainLookV7` and `galleryTerrainPiecesV7`
  (`src/render/gallery-terrain-presentation-v7.ts`).

## Current Ruleset 7 map curiosities overlay

This overlay (`pulp_wars-737.6`,
[map curiosities section 12.1](../product/RULESET_7_MAP_CURIOSITIES.md#121-ui))
applies to the current Ruleset 7 route in both art sets. A match without a
curiosity or a Giant Spider is presented exactly as before: the board plan,
the dock, the notices and the effects are untouched (Help gains its
Curiosities section whenever the match was launched with the option on).

- **Setup.** The **Curiosities** checkbox is a small box beside its label
  on one row under the Map description (it used to render as a full-width
  input above the label), with the hint "Rare sights on the map: a
  wandering monster, a Fountain of Youth, a Shrine, a Wreck." as its
  tooltip and accessible description (since round 2: "Rare sights on the
  map: monsters, camps, gates, a well, and more.").
- **Tile overlays.** The lair web, the Fountain, the Shrine and the Wreck
  are 80 px overlays of their cell (plan entries of kind `CURIOSITY`). The
  web lies on the ground under everything that stands there; the
  Fountain, the Shrine and the Wreck are drawn like a Treasure chest: over
  the Forest body of their own cell and under the unit on the tile (the
  Fountain's rim shows on both sides of a standard unit). The Wreck's
  lowest hull rows are cut at a waterline and two pale ripple marks are
  drawn over the cut, so it sits in the water. A web goes with its Spider.
- **The Giant Spider.** Its own sprite on its measured ground shadow, with
  no owner colour, flag, seat badge or faction badge; an HP bar when
  damaged. While a visible unit stands next to it or hurt it, the
  **provoked marker** (an angry spider face, 16 px) sits in the cell's
  top-right corner.
- **Selecting the Spider** (or its tile, or its lair) outlines its area in
  bone white and shades the tiles it could attack after one step. Its dock
  shows its portrait, "Giant Spider", the chips **Neutral** and, when
  provoked, **Provoked**, and its stats (no Sight, no owner line, no
  commands). Its "?" dialog adds four lines: Neutral (its one sentence),
  Regenerates, Bounty, and Provoked ("Will attack your Fighter after this
  round.") or Calm.
- **Provoke warning.** With an own unit selected, every Move target next
  to a visible Spider carries the provoked marker in its top-right corner;
  the cursor description of that tile reads "Ends next to the Giant
  Spider: it will attack after this round."
- **Attack preview.** An attack on the Spider adds "The spider will strike
  back next round" (or "Out of the spider's reach") to the preview label.
- **Curiosity tiles.** A selected tile with a curiosity shows its legend
  icon, its name and its one sentence in the tile dock, and the cursor
  description names it.
- **Effects** (the effects canvas; reduced motion holds each at its
  midpoint): the Fountain's white droplets, the heal ring and a green "+N"
  on the healed unit; the Shrine's white star falling onto the unit it
  Promotes; gold coins and a gold "+N" for a salvaged Wreck and for the
  Spider's bounty; the heal ring and "+N" when the Spider regenerates.
- **Neutral turn.** Played back like an enemy turn inside the End Turn
  that wraps the round: the camera frames the Spider, it steps and lunges,
  the hit lands, it regenerates. The usual skip (any input, Fast) and the
  reduced-motion crossfade apply. The log line is "The wilds stir" plus
  "Giant Spider attacked your Fighter" (a toast when it hits the viewer's
  unit); a neutral turn in which the viewer saw nothing says nothing.
- **Log lines.** "Fountain of Youth: your Fighter +7 HP" (the viewer's own
  heals only; another player's shows on the board), "Shrine: your
  Fighter was Promoted", "Wreck salvaged: +8 Coins" (or "Wreck salvaged by
  Player 2"), "Giant Spider slain: +10 Coins bounty".
- **Help.** A "Curiosities" section: the four sentences, the bounty and
  the setup option, each with its legend icon.
- **LEGACY and the Classic look** have no curiosity rasters: the board
  draws code markers (a web, a basin with a plume, a stone arch with an
  idol, a leaning mast over a hull, and for the Spider a neutral disc with
  a spider), the provoked marker is a dark disc with "!", the dock shows a
  code-drawn spider, and the legend icons are small code glyphs.
- **No coordinates.** No text of this overlay names a tile; the provoke
  warning and the Spider's target name units and curiosities only.
- **Smoke.** The browser smoke mounts the curiosities fixture on the dev
  server: every curiosity and the provoked Spider are planned, the dock
  says "Neutral", a Fighter claims the Shrine, and End Turn plays the
  neutral turn and the Fountain's heal.

- **Round 2** (`pulp_wars-737.16`,
  [map curiosities section 40](../product/RULESET_7_MAP_CURIOSITIES.md#40-implementation-notes-pulp_wars-73716)).
  The Downed Saucer, the Graveyard, the two Dimensional Gates and the
  Wishing Well are overlays of their cell like the Fountain. A camp's
  guards wear the Martian or Undead sprites with no owner colour and the
  provoked marker while their camp is provoked; Bigfoot has its own sprite
  and shadow, and its dock chip is **Alert** while a unit is within 3.
  Selecting a guard or its camp centre outlines the camp's area, shades
  what its guards could attack after one step, and outlines a saucer's
  perimeter in ochre; selecting Bigfoot outlines its habitat; selecting a
  gate marks the other gate. A Move into a camp carries the provoked
  marker; a Move onto a gate is labelled "Gate", "Gate · shoves" or "Gate
  blocked", and the board marks the exit, the tile its occupant is shoved
  to, or the exit as blocked. A unit on the Well has **Toss a Coin** (1
  Coin) in its actions; the toss splashes and toasts its outcome. A unit
  standing on the Well, the Fountain or the Shrine hides it, so the board
  then also draws a small copy of the curiosity in a pale disc in the
  cell's bottom-right corner, over the unit, like a Grave's corner marker
  (bead `pulp_wars-eu3r.9`). Each new
  tile's dock gives its one sentence (the Well adds whether the viewer has
  tossed); the Gallery's Curiosities tab gains a second row (Bigfoot, the
  Saucer, the Graveyard, the gate, the Well). LEGACY and the Classic look
  draw code markers and a footprint disc for Bigfoot. The review is
  `npm run review:ruleset7-curiosities-round2-ui` on hand-built boards.

## Current Ruleset 7 faction buildings overlay

This overlay (`pulp_wars-xdh.2`, epic `pulp_wars-xdh`; the table, the art
and the evidence are in
[the faction building looks](../art/FACTION_BUILDINGS.md)) applies to the
CHIBI art set's live look of the current Ruleset 7 route. It is
presentation only: no rule, number, command or save changes, and the
LEGACY art set and the "Classic look" draw the shared buildings and ground
as before.

- **Whose look.** An improvement is drawn in the look of the faction that
  **owns the territory it stands in**. When a city changes hands, the
  buildings inside its borders change with it, for every viewer. Unowned
  land and every faction without a look of its own draw the shared
  building.
- **Which buildings.** Undead: Farm → **Graveyard**, Windmill → **Bone
  Mill**. Martian: Farm → **Hydroponic Farm**, Windmill → **Solar Array**.
  Dinosaur: Windmill → **Grinding Stone**, Sawmill → **Chopping Block**.
  Ice Folk: Farm → **Frost Garden**. Dwarf: Farm → **Mushroom Farm**,
  Windmill → **Steam Pump**. Humans and Goblins, and every other
  improvement of every faction, keep the shared set.
- **Ground.** Inside Undead territory the Grass, the grass under Forest
  trees and the grass at a Mountain's fringe are a cooler, duller green
  ("gloam"); nothing is added to the ground. The territory border sits on
  the colour step. Water, the rocky Mountain ground and the Rift are
  unchanged.
- **Names.** The board's accessible label and the tile dock's title use the
  owner faction's name. A build button uses the viewer's faction's name
  (the viewer builds in its own territory): an Undead viewer has
  "Graveyard" where a Human has "Farm". Technology names (Farming,
  Milling) and every rules text keep the generic building ("+1 per
  adjacent farm").
- **One flavour line.** The tile dock of a faction building shows one
  muted line under its title: "Quiet plots, tended for later." The same
  line is the build button's tooltip after its name, and leads the
  building's description in the Gallery. Since `pulp_wars-a7eb` (the user,
  2026-10-27) it is flavour only, with no "Counts as a Farm." note. None
  names a tile coordinate.
- **Every faction's Windmill says it heals** (`pulp_wars-a7eb`). The tile
  dock of a Windmill, whatever its faction's name (Bone Mill, Grinding
  Stone, Solar Array, Steam Pump), adds the muted line "Heals your units
  next to it at the start of your turn (up to 6)" under its placement
  line; the build button's tooltip ends with the same line; the Milling
  card says "Steam Pumps heal your units next to them at the start of your
  turn (up to 6)" with the viewer's name; the Gallery's effect reads "+1
  per adjacent farm; heals your units next to it at the start of your turn
  (up to 6)"; and the Start Turn notice names the healer as its owner's
  faction names it ("Steam Pump healed 2 units +9 HP").
- **Art in the interface.** The tile dock, the build buttons and the
  technology cards that show a building (Farming, Milling, Sawmilling)
  show the same art as the board: the dock by the territory owner, the
  buttons and cards by the viewer's faction.
- **Help.** In a match with a faction that has such a building, the Help
  has one line: "Some buildings look and are named differently in a
  faction's territory (an Undead Farm is a Graveyard). They work the
  same."

### Where a building may be built

Bead `pulp_wars-2yc.90` (the user, 2026-10-17: "workshop is never
explained"). Every technology card that unlocks a building has one line
under its "Build" line: where the building may be built and, when it fits
in the card's 92 characters, what it gives, with the reader's faction
names ("Graveyard: on Grass with Fertile Ground in your borders; +2
population", "Workshop: one per city, next to your Farm, Lumber Camp or
Mine"). The lines are `buildingRuleTextV7` in
`src/render/building-rules-v7.ts`, read from the engine's placement checks
([the current rules, sections 8.2, 8.3 and 14](../product/RULESET_7_CURRENT.md#8-economic-actions-and-buildings));
a test checks every building of every faction's tree and the terrain,
resource, caps and limits against the engine. A mill's line says what it
gives, so its card no longer shows the formula line ("+1 per adjacent
farm"); a Workshop keeps its formula line ("+1, and +1 for each kind of
farm, lumber camp or mine next to it"). The same line is behind the "?" of
a building's tile dock (named by the territory owner's faction), the
Monument's too. The gates every building shares (no village, resource or
treasure on the tile; a Mountain needs Engineering) are not repeated: the
build buttons are offered only where the engine allows them.

## Current Ruleset 7 playtest round 3 interface overlay

This overlay (`pulp_wars-6gd.4`) applies to the current Ruleset 7 route in
both art sets. Where an older section below disagrees, this overlay wins.

- **No text selection.** The whole interface (`.v7-app-shell`: setup, HUD,
  docks, tech tree, dialogs, toasts) is not selectable as text
  (`user-select: none`), and nothing in it starts a drag (images, icons,
  links). Text fields stay editable and selectable, and two deliberately
  copyable texts opt back in: the map seed in Settings and the save-recovery
  diagnostic.
- **Setup: New map or Use seed.** Setup has a two-state control in a group
  labelled "Map seed". **New map** is the default: the seed field is hidden,
  the hint reads "A new random map every game.", and each launch draws a
  fresh random seed (0–4294967295) in the DOM layer. **Use seed** reveals the
  Seed field (default 42) with the unchanged whole-number validation; a seed
  typed there survives switching back and forth. The choice lasts for the
  page session and is not saved. The engine only ever receives the resulting
  number, so matches stay deterministic and saves hold nothing new.
- **Setup: Showcase** (`pulp_wars-6gd.3`). The Map select ends with
  **Showcase**, described as "A fixed demo map: three developed cities, every
  unit, all technology, map revealed." The default map stays Fjords
  (`pulp_wars-muq2`, `7r147`; Continents before). While
  Showcase is selected the Size select holds only 16 × 16 and is disabled,
  and the whole "Map seed" group (New map / Use seed and the Seed field) is
  hidden; the launch uses seed 0 and never shows a seed error. Choosing any
  other map re-enables Size with the player's earlier size and shows the seed
  group in its earlier state, typed seed included. The form is updated in
  place (no control is replaced, focus stays). Opponents, Mode and
  the faction selects work as usual (there is no colour choice since bead
  `pulp_wars-b5f.4`: each faction has its permanent colour). A Showcase match opens on the human's
  turn with the camera on the capital in the middle of the player's strip;
  the resume and results screens label the map "Showcase".
- **Setup: AI head start** (`pulp_wars-w49.39`,
  [match setup](../product/RULESET_7_CURRENT.md#21-match-setup)). In the
  Players group, under Alliances, one picker labelled **AI head start**:
  None, +5 Coins, +10 Coins, +20 Coins; its tooltip and
  accessible description say "Every AI player starts with extra Coins."
  Since the quick start it sits under Advanced settings (Custom game since `pulp_wars-2yc.103`), the Difficulty
  sets it unless it is set by hand, and it is no longer remembered per
  browser (the Difficulty is). It is hidden
  while Showcase is selected (a Showcase launches without a head start)
  and comes back with its earlier value. Campaign missions and labs do not
  offer it. In a match, Settings show one read-only line under the map
  seed, "AI head start: None" or "AI head start: +10 Coins", so a resumed
  game says what it was started with; a Showcase or mission match has no
  such line.
- **Leaderboard: the alliance setting** (`pulp_wars-2yc.45`). Under the
  Leaderboard heading, before the lede, one chip states the Alliances
  choice this match was started with, in the new-game screen's own words:
  **Free-for-all** or, with a linked-rings mark, **AIs allied**. When the
  AIs are allied, every AI row carries the same linked rings after its
  name (title and accessible name "Allied"), so the sides read at a glance
  in Domination's turn order and in Perfection's ranking, where the
  viewer's row may sit between them; a row that is out keeps its mark, the
  viewer's row never has one, and with a single opponent no row is marked.
  In a match, Settings show the read-only line "Alliances: Free-for-all"
  or "Alliances: AIs allied" under the map seed, before the AI head start
  line, in every match. The words live in
  `src/render/score-presentation-v7.ts` (`ALLIANCE_LABELS_V7`), which the
  new-game select reads too.
- **Setup: Curiosities** (`pulp_wars-737.2`,
  [map curiosities](../product/RULESET_7_CURRENT.md#27-map-curiosities)).
  Right under the Map description, one checkbox labelled **Curiosities**,
  checked by default; its value is the launched setup's `curiosities`. It
  is hidden while Showcase is selected (a Showcase always launches with
  curiosities off) and comes back with its earlier state. Like the seed
  choice it lasts for the page session. The board, the dock, Help and the
  neutral turn are in the
  [map curiosities overlay](#current-ruleset-7-map-curiosities-overlay)
  (`pulp_wars-737.6`).
- **Map seed.** Settings shows `Map seed: N` for the current match (selectable
  text), so a map can be replayed by choosing Use seed in a new game. Restart
  and Play again keep the current match's seed; a new game over a saved
  one offers the same New map / Use seed choice.
- **Popups dim the screen.** The tech tree, Leaderboard, Achievements, Help,
  Settings, unit info (`?`), recruit help, the reward choice, the achievement
  notice, results and the error panel all sit over a dim scrim that covers
  the board, HUD and docks. The scrim takes every pointer event, so no click
  reaches the board. The selection dock is still not a popup and never dims
  the map.
- **Click outside to close.** A click on the scrim closes the tech tree, the
  menu screens (Leaderboard, Achievements, Help, Settings), unit info and
  recruit help, exactly like Escape and the close button, and returns focus
  to the control that opened them. The reward choice, achievement notice,
  results and error panel ignore scrim clicks. The reward choice ends with
  the hint "Choose a reward to continue." and still has no close button and
  ignores Escape.
- **Close button.** Dismissable popups share one close button: a 44 CSS px
  light disc with a dark ✕, pinned to the popup's top-right corner and sticky
  while a long popup scrolls. It is the popup's first focusable control and
  receives focus when the popup opens. Focus trapping, focus return,
  `aria-modal` and the inert background are unchanged; the scrim itself is
  `aria-hidden` and holds nothing focusable.
- **Graves.** On an Undead seat's board (since `7r156` nobody else is
  shown one) an explored Grave is a small tombstone marker (pale headstone
  with a cross, dark outline) in the **bottom-right corner** of its tile, 18
  CSS px on an 80 CSS px tile and scaling with zoom, in both art sets. That
  corner is free of the seat badge and HP bar (left or below the sprite; in
  the default CHIBI look the marker may touch the right end of the ready
  ring and is drawn above it), the
  faction, Field Defense and affliction markers (left and top), and status
  chips and the capital crown (top). On a city tile the CHIBI marker sits
  just left of the population column. Markers are drawn after every unit and
  overlay, so a Grave under a unit stays visible. The tile dock's Grave chip,
  the map cursor description, and the Raise
  Dead and Devour previews are unchanged.
- **Water.** No boundary lines are drawn around water: neither the former
  pale-yellow dashed coast line between land and water nor the dashed line
  between Shallow and Deep Water. The terrain art alone tells them apart.
  Territory borders and landing markers are unchanged.

## Current Ruleset 7 quick start overlay

This overlay (`pulp_wars-2yc.54` quick start, `pulp_wars-2yc.65` styled
pickers) applies to the front screens and the match's Settings. Where an
earlier section shows the setup form's order or a native select, this
overlay wins. The heuristics are in [QUICK_START.md](QUICK_START.md); none of
them is shown in the game.

- **Quick path.** New game asks only: **Game mode**, **Your tribe**,
  **Opponents** (a row of buttons 1 to 8) and **Difficulty** (a row of
  buttons: Normal, Hard, Harder, Brutal; Normal by default, remembered per
  browser; tooltip "Harder levels give the AI players more starting
  Coins."). One line under them names the map and its size ("Fjords ·
  14 × 14"), with no word about how they were chosen. **Play** starts at
  once on the defaults: free-for-all, Curiosities on, a new random map,
  random opponents' factions (every faction but the player's), the map
  from the cycle Fjords, Lakes, Pangea (one step per game started,
  remembered per browser and shared with Play online, whose new lobby
  defaults to the same next map, `pulp_wars-8l9z`), the size from the map and the opponents (never
  above 20 × 20) and the AI head start from the difficulty and how crowded
  the board is. The Showcase hides the Difficulty.
- **Advanced settings.** One button under the quick choices
  (`aria-expanded`, closed by default, open or closed for the page session)
  shows every other option in place, pre-filled with what the quick path
  picked: Players (Alliances as two buttons, AI head start), Map (Map, Size,
  the village and Crowded line, the map's sentence, Curiosities, New map /
  Use seed) and Factions (the opponents' pickers). A Size or AI head start
  set there stays as set; a new Difficulty sets the AI head start again.
- **Custom game** (`pulp_wars-2yc.103`). The button above is labelled
  **Custom game**. A game whose options there all hold their quick default
  is a **regular** game and earns tribe stars; any change makes a
  **custom** game, which does not
  ([QUICK_START.md](QUICK_START.md#regular-and-custom-games)). The start
  button reads **Start regular game** or **Start custom game**; a **No
  stars** chip beside Custom game shows while the game is custom; inside,
  one line ("Any change here makes a custom game. No stars in custom
  games.") with **Back to regular** while it is custom. A custom game's end
  screen shows "Custom game: no stars" instead of the grade.
- **Pickers.** No menu shows the browser's dropdown. A list is a button in
  the Control recipe with the value and a caret (`role="combobox"`) that
  opens a styled list (`role="listbox"`, options 44 CSS px tall, scrolling
  inside itself, never wider than a phone); arrow keys, Home, End, a first
  letter, Enter or Space, Escape and Tab work as in a native list, and a
  press outside closes it. A short list is a framed row of buttons, the
  chosen one pressed: Opponents, Difficulty, Alliances, Motion, Animation
  speed. The hidden select behind each picker keeps the value.

## Current Ruleset 7 Campaign overlay

This overlay (`pulp_wars-68k.5`) applies to the front screens, Settings, and
the end dialogs of the current Ruleset 7 route in both art sets; the design
is [Campaign mode](../product/CAMPAIGN.md) sections 4 and 5. Every screen
reuses the front-screen frame, buttons, and type; the faction emblems are the
faction's Fighter portrait (no new art). Text follows the no-coordinates,
minimal-text rule above: the pulp flavour is confined to the story blurbs.

- **Campaign entry.** The main menu's **Campaign** button
  ([title scene and menu](#current-ruleset-7-title-scene-and-menu),
  `pulp_wars-2yc.18`) opens the campaign screen; **New game** opens the
  skirmish setup. The earlier Skirmish / Campaign switch under the brand is
  gone.
- **Campaign screen** (a panel titled "Campaign"): the chapter title
  ("Chapter One: The Hollow Frontier"), the chapter's story, then one card
  per mission in order: its number, name, the emblem(s) of the faction you
  lead, "vs", the opponent's emblem, and a state line: **Open**, **Win the
  previous mission** (locked: dimmed, `aria-disabled`, still focusable,
  opens nothing), or a trophy with **Best: N turns** (done; it stays
  playable). The card's accessible name carries the state ("Mission 2, The
  Warrens, locked"; "…, done, best 14 turns"). Below the list,
  **Factions**: every faction emblem, dimmed until unlocked ("Goblin,
  locked"). A **Settings** disclosure holds **Reset progress**, which asks
  "Erase all campaign progress?" with **Reset** and **Cancel** first.
- **Unreadable progress.** The campaign screen says "Campaign progress can't
  be read." with the diagnostic under **Details** and a **Reset** button (the
  save-recovery pattern). Skirmish is unaffected.
- **Briefing** (an open or done card): "Mission N", the mission name, its
  story, an **Objective** line ("Capture every enemy city."), up to three
  hints, the map size chip ("11 × 11") and "vs" with the opponent's emblem
  and name, and **You lead**: the faction's emblem and name, or, for a
  mission that offers a choice, a "You lead" select listing only unlocked
  factions (mission 4: Human, and Goblin once mission 2 is won). Buttons
  **Start mission** and **Back**. Focus moves to the mission name on open
  and back to the card on Back. Start mission while a saved game waits
  replaces it (the existing replace flow).
- **In a mission.** The match screen is unchanged. Settings shows
  "Mission: Goblins at the Gate" and "Objective: Capture every enemy city."
  in place of "Map seed"; forbidden technologies read "Unavailable in this
  mission" in the tree. The main menu's Continue reads "Mission 1 · Goblins
  at the Gate · Turn 7".
- **Victory** (a chapter mission): "Mission N" and **Mission complete**, the
  story's closing line, a gold notice per faction the win unlocked ("New
  faction: Goblin", with its emblem; shown only for the win that first
  unlocked it), then **Next mission** (opens its briefing), **Campaign** and
  **Main menu**. After the last mission the chapter's "To be continued…"
  replaces Next mission. Achievement notices of the final turn still come
  first.
- **Defeat** (a chapter mission): "Mission N" and **Mission failed**, then
  **Retry** (the existing restart of the same setup), **Campaign** and
  **Main menu**.
- **Leaving a finished mission.** Next mission and Campaign clear the
  finished match from the autosave slot (its win is already recorded; a
  mission is started again from the campaign) and open the campaign screen.
  Main menu clears it the same way and opens the main menu
  (`pulp_wars-2yc.18`).
- A hidden fixture mission (in no chapter) and every skirmish keep the
  ordinary Victory and Defeat dialog: **Play again** and **Main menu**.

**Part one and objectives (`pulp_wars-v642.1`).** The campaign has ten
missions, formats beyond conquest, and stars
([Campaign mode](../product/CAMPAIGN.md) section 10.6). Where the list
above differs, this is current:

- **Campaign screen.** The title is "Part One: The Hollow Frontier", and
  there are ten cards. A card adds its **format** as a small chip
  (Conquest, Capture, Escort, Hold out, Hunt, Rescue), an ally's emblem on
  your side of "vs", and **Unlocks** with the emblem of the faction a win
  unlocks. A won mission shows its **stars** (three, filled as far as they
  were earned; "2 of 3 stars" in its accessible name) before "Best: N
  turns", in place of the trophy. A mission that is designed but not built
  is dashed and dimmed and says **Coming soon**; like a locked card it is
  focusable and opens nothing.
- **Briefing.** The kicker is "Mission N · Format". The Objective line has
  the objective's icon (crossed sword: conquest; flag: capture; arrow:
  escort; shield: hold out; skull: hunt). Under it, **what the stars are
  for**: "Win the mission" and the two secondary goals ("Win by turn 12",
  "Lose no city", "Keep Doctor Crane alive", "Hold the gate"). Allies are
  listed after the opponents with "with". A mission that unlocks a faction
  says "Win to unlock" with its emblem and name.
- **Objective tracker.** In a mission the top bar has one more chip, after
  the turn chips: the objective's icon, the Objective line, and one
  counter: "5 turns" (a deadline or the rounds to hold out), "3 steps" (an
  escort), or "1 of 2" (several places or targets). The counter turns red
  in the last two rounds of a deadline. The chip's accessible name is the
  whole of it ("Objective: Capture the Crater by turn 18. 5 turns left.").
  On a phone the chip is a row of its own under the other chips and its
  line is cut with an ellipsis when it does not fit.
- **Marks on the board.** Each place and named unit of the objective the
  player can see carries a round badge on a short stem, in the Newsstand
  recipe (flat fill, ink keyline, hard shadow): a **flag** on yellow (go
  there, or take it), a **shield** on green (it must not fall; a captured
  goal turns into one), a **star** on blue (this unit must live: the
  escort, a protected unit), a **crosshair** on red (this unit must die).
  The marks stand still, are drawn over the board with the coach's marker,
  and go when the match ends. A target out of sight has no mark. No text
  anywhere names a tile.
- **Victory.** Under "Mission complete": one line that says why ("The
  Warrens is yours.", "You held out.", "Doctor Crane made it.", "The
  Overmind is dead.", "Every enemy is beaten."), the three stars large, the
  goals each marked earned or missed, then the closing line and the unlock
  notice. Buttons: **Next mission**, **Retry** (play again for the missing
  stars), **Campaign**, **Main menu**. After the last built mission the
  chapter's closing line replaces Next mission and Retry is the primary
  button.
- **Defeat.** Under "Mission failed": why ("Out of time.", "Doctor Crane
  was killed.", "Sugarcrest fell.", "Your last city fell."). No stars.
  Buttons as before: **Retry**, **Campaign**, **Main menu**.
- **Glossary.** A mission adds no ability; "turn" in these texts is the
  rules' round, as on the top bar.

**The campaign map (`pulp_wars-hmyk.3`).** The faction campaigns and their
unlock graph ([Campaign mode](../product/CAMPAIGN.md) section 14). Where the
lists above differ, this is current:

- **Campaign** opens the **campaign map**, not a mission list: the
  prologue's wide plate ("Prologue", "The Hollow Frontier") set apart, then
  three rows of plates (Humans and Undead; Dinosaurs, Martians, Goblins and
  Dwarves; Ice Folk, Cultists and Candy) joined by lines through a knot
  between rows ("Finish both", "Finish all 4", a lock until the gate opens,
  then a flag and "Open"). A plate is the campaign's picture (its faction's
  portrait on a framed plate until the art is drawn), its title and its
  progress (Open; stars and "N of M"; a trophy when completed). Locked and
  Coming soon plates are greyed with a lock and focusable; a tap says why in
  a line under the map and opens nothing. Settings (Reset progress) is at
  the foot. On a phone the middle four are two rows of two.
- An open plate opens its **mission list**: **Campaigns** (back to the
  map, focus on that plate), the picture, subtitle and title, the story and
  the mission cards. The prologue's list keeps its Factions row. Escape
  steps back: briefing, list, map, main menu.
- **Testing cheat.** Seven quick taps of the "Campaign" title, typing
  `pulpwars`, or `?campaign-cheat=1` turn on "All missions unlocked": a
  yellow chip beside the title (a tap turns it off) and every built
  campaign and mission open. (Since `pulp_wars-5xki` these turn on
  developer mode, below; the chip is a label and Settings turns it off.)
- **Victory** adds "New campaigns: Dinosaurs, Martians, Goblins and
  Dwarves" (a flag notice) for the win that opened them. Campaign and Next
  mission return to the finished mission's own campaign.

**The prologue retired (`pulp_wars-hmyk.22`).** "The Hollow Frontier" is no
longer playable ([Campaign mode](../product/CAMPAIGN.md) section 24). Where
the lists above differ, this is current:

- **Campaign map.** No prologue plate and no dashed rule: the map is the
  three rows of the nine faction campaigns, Humans and Undead open from the
  start.
- **No faction unlocks.** (Superseded for a new game's own pick by the
  faction locks of `pulp_wars-5xki`, below.) Every faction is open from the start, in skirmish
  and in the campaigns. Gone with the prologue: the mission list's
  **Factions** row, a card's **Unlocks** chip, the briefing's "Win to
  unlock", and the Victory dialog's "New faction" notice. A mission whose
  seat offers a choice lists every faction of the choice (none of the nine
  campaigns' missions does today).
- **A saved prologue mission** loads as the save-recovery screen: "This
  mission is no longer in the game. Delete the save and pick a campaign.",
  with the usual **Delete** action. Stored prologue wins are kept and change
  nothing on the map.
- The examples above that name prologue missions ("Goblins at the Gate",
  "The Warrens", "Doctor Crane") are history; the faction campaigns' own
  names stand in their place (for example "Mission 1 · Thaw at Northwatch ·
  Turn 7" on the main menu's Continue).

**Developer mode and faction locks (`pulp_wars-5xki`).** The testing
cheat became developer mode, and three factions are earned
([Campaign mode](../product/CAMPAIGN.md) section 25). Where the lists above
differ, this is current:

- **Developer mode on.** Seven quick taps of the main menu's logo or the
  campaign screen's title, typing `pulpwars` on either screen, or `?dev=1`
  (`?campaign-cheat=1` still works). A yellow notice, "Developer mode on",
  shows for a moment at the foot of the screen; a small yellow **DEV** tag
  then stands in the top right corner of every front screen. A gesture
  never turns it off.
- **Developer mode off.** Settings has **Developer mode: on** at its foot
  while it is on (with one line on what it does); a press turns it off, the
  switch, the tag and the Gallery go at once, and focus moves to Menu.
- **In developer mode** the main menu lists the Gallery (after Campaign),
  every campaign and mission is open (the campaign screen's chip "All
  missions unlocked" is a label), every tribe can be picked, and the end
  screen offers no leaderboard submit.
- **Locked tribes.** Outside it, the new game's tribe grid greys Ice Folk,
  Candy and the Cultists until 4, 5 and 6 campaigns are completed: a dashed
  edge, a grey emblem and stars, a lock in the corner. The card is
  focusable and `aria-disabled`; hover, keyboard focus or a tap shows a
  dark tooltip under it ("Complete any 4 campaigns to unlock (2/4)"), kept
  inside the picker at either edge, and a tap picks nothing. The hidden
  "Your faction" select disables the same options; opponents' selects
  offer every faction.
- **Victory.** The win that unlocks a faction adds "New faction unlocked:
  Ice Folk" with its emblem, after the campaigns notice. In developer mode
  a win is recorded only when the mission is open in the normal game too
  (`pulp_wars-6o5t`); otherwise the dialog shows a warning line (body
  size, amber on its pale fill, boxed), "Developer mode: not saved to
  progress", and no campaigns or faction notice. A win the browser's
  storage refused (or unreadable progress) shows, in the same style, "This win couldn't be saved in this browser,
  so the campaign won't show it." (`pulp_wars-6o5t`).

**Retry mission (`pulp_wars-hmyk.24`).** A mission starts over from the
game, without the main menu. Where the lists above differ, this is current:

- **Match menu.** In a campaign mission (not the tutorial, not a hidden
  fixture mission, not a skirmish) the match menu (☰) has **Retry mission**
  just before Save & quit. It closes the menu and asks, over the board on
  the scrim: "Restart this mission?" and, under it, "Your progress in it
  will be lost." The answers are **Cancel** (first, focused) and **Retry**
  (destructive). Cancel, Escape or a tap on the scrim keeps the match and
  returns the focus to the menu toggle.
- **Retry** starts the same mission again from its start: the same mission
  id and revision, seed and faction choice (the setup it was started with).
  Campaign progress is not touched (no win, no stars); the fresh start
  replaces the abandoned attempt in the autosave slot. Analytics sends the
  attempt's `match_end` as abandoned and a new `match_start` from the
  campaign. The notice says "Mission restarted."
- **Settings** in a mission reads **Retry mission** in place of Restart
  and asks the same question. In a skirmish it reads **Restart match** and
  restarts at once, as before ("Match restarted.").
- **Defeat** (a campaign mission): **Retry mission** is the first, primary
  button, then Campaign and Main menu.
- **Victory** (a campaign mission): **Next mission** stays first and
  primary; **Replay mission** (for the missing stars) is the secondary
  button after it. After a campaign's last mission Replay mission is the
  primary button.
- A skirmish's Victory and Defeat keep **Play again**.

## 0. Ruleset-6 replacement contract

> **Historical (`pulp_wars-lky5`).** Ruleset 6 and ruleset 5 are retired.
> This section and the numbered sections after it are kept for the
> navigation, layout, focus, target-size and motion rules Ruleset 7
> inherits; their Ruleset 6 and ruleset-5 content, routes and saves no
> longer exist.

The responsive navigation, fixed Canvas host, map-first selection, non-modal
docks, direct contextual commands, one-activation positional commands,
semantic parity, focus, 44 CSS px targets, 320 px/200% zoom fallback, reduced
motion, AI presentation, and result routes later in this file remain active.
Every ruleset-5 content example below is historical where it conflicts with
this section. The new-match UI must never show Stars, the nine-node tree,
Catapult, Animal/Lumber Mill terminology, ruleset-5 city rewards, or v5 capacity
as if they applied to ruleset 6.

### Economy and HUD

For the current Ruleset 7 match, the top HUD presents the viewer's coin stock
and the projected next-turn income as `+N/turn`, using the public per-city income
calculation after population deficit, siege, and active Blackout effects. Gold
coin and population icons accompany their signed values across current HUD,
actions, research, rewards, stats, and summaries. Accessible names keep the
currency and population units. The selected unit and city docks share one
bottom-bar layout: selected art and short label, a compact stat column (two
narrow columns of small pills beside the portrait), and an action area that
takes all remaining width. A dock with actions spans the viewport less its
margins, capped at 90rem on very wide screens; an information-only dock (an
enemy unit or city, or a tile with nothing to do) stays sized to its content.
Actions sit in one left-aligned row when they fit and wrap onto a further row
instead of scrolling sideways; a two-word label or Undead preview widens its
tile slightly rather than spilling. At 800 CSS px and narrower the portrait
and stats share the first row and the actions fill an equal-column grid below
them, using the close button's gutter. Unit abilities, tactical
explanations, and current status are available from the unit's question-mark
dialog with focus return. A city shows compact population, capacity, income,
and public state facts. The current Ruleset 7 layout is governed by the
[UI art contract](../art/classes/ui.md#current-ruleset-7-compact-dock-and-economy-icons);
the taller action-art and verbose dock descriptions below remain Ruleset 6
history where they conflict.

The HUD labels the sole currency **Coins** and displays `stock (+next income)`.
Its accessible name decomposes next income into city level, capital, Market,
negative-population penalty, and siege. Coin icons are not recolored Star art.

The selected-city dock shows:

- a compact identity header using the exact faction and current city-art level,
  with city/capital, level, and population context in smaller text;
- level and signed progress as `population / next threshold`, including
  `-N / threshold` plus “infrastructure lost; replace N population before
  growth”;
- permanent population, live economic-building population, live Market income,
  and total next-turn city income as separate labeled values;
- assigned units as `count / (level + 1)`, explicit over-capacity status, siege,
  3 x 3 or expanded 5 x 5 footprint, and earned rewards;
- exact faction-correct Train commands for Fighter, Scout, Marksman, Guard,
  Raider, Medic, Heavy, or Breacher. Juggernaut is never a Train control.

The map city label and selected-city dock render population as the current
incremental layer only: a level-N city always has exactly N+1 tiny squares.
Progress fills left to right. Negative progress fills the same fixed layer from
the leading edge with red deficit squares, capped visually at the layer width;
the semantic text always states the complete deficit even when it is larger
than N+1. This keeps the spatial rhythm stable without disguising severe
infrastructure loss. Ruleset 6 has no maximum city level, so there is no capped
or completed meter: every valid city presents its next N+1 population layer.

Every explored owned Windmill, Sawmill, Forge, Stoneworks, Workshop, Grand
Works, and Market renders one compact square pip per current public live value.
The first six use their live population contribution; Market uses its live
recurring Coin income. A zero-value improvement has zero pips. These
faction-neutral, dark-outlined mint pips sit directly on the map without a
status envelope and remain visually distinct from the larger yellow/red/empty
city population squares inside the labeled city badge. The render plan consumes
only the public live-value projection and never reconstructs spatial rules.

For current Ruleset 7, the selected-tile dock begins with a compact art-led identity using the most
specific public improvement, revealed resource, or terrain artwork and its
plain semantic name directly below the image. Road names an otherwise plain
tile when present. The dock omits biome headings and generic explored-territory
text; public improvement values, Road context, and exact offered actions remain
available. It never displays logical coordinates. It identifies
Grass/Forest/Mountain; visible Fruit, Game, Fertile Ground, Ore, or Stone; all
eleven economic improvements; Road; Chocolate Wall; and territory. An explored
resource hidden by technology is represented only by its public terrain in the
identity header. It must not use an outline, icon, text, count, or disabled
action that identifies the resource.

Revision 6 adds Shallow Water, Deep Water, Fish, Pearls, Port, Patrol Boat,
Battleship, and embarked transport identities to this same compact dock. A Port
shows active or blockaded status, its live population, and current trade Coin
effect with the standard population/Coin icons. Selecting an active Port offers
naval recruitment at that exact Port. Selecting a land unit offers Embark only
through a public owned active Port; selecting its transport offers legal
landing cells as map targets and names the passenger role and capture ability.
Public sea routes, vessel recovery, selection, and blockade overlays remain
fog-safe and do not expose an unexplored endpoint.

Exact offered controls use these labels: Harvest Fruit, Hunt Game, Build Farm,
Build Lumber Camp, Build Mine, Build Quarry, Build Windmill, Build Sawmill,
Build Forge, Build Stoneworks, Build Workshop, Build Grand Works, Build Market,
Clear Forest, Replant Forest, Build Road, and Redevelop. Only the selected
coordinate's public command appears. A Road control and road fact may coexist
with a resource/improvement fact.

Every contextual action raster—including Capture Village, unit abilities,
economic development, and faction-correct Train art—occupies the same exact
112 x 130 CSS-pixel transparent viewport. This matches the untrimmed 256 x 296
standard world-unit canvas at 0.25 map scale and 1.75 maximum camera zoom.
Artwork preserves its aspect ratio and transparent padding with
`object-fit: contain`; code-native fallbacks keep the same visibly framed footprint. Action
buttons remain 176 CSS pixels wide, grow vertically, keep their text readable,
and wrap without horizontal overflow.

### Direct contextual economy actions

An unambiguous contextual action never asks the player to identify information
the current selection and action button already determine. After selecting an
eligible tile, activating its exact Harvest, Hunt, Build, Clear, Replant, Road,
or Redevelop button immediately dispatches that offered public command against
the selected coordinate. It does not enter map-targeting mode, draw an economic
target overlay, open a popup, or request confirmation. This behavior is shared
by pointer, keyboard, and touch activation. Movement, attacks, and genuinely
multi-target spatial abilities retain highlighted-map targeting.

This is the general interaction principle: add confirmation or another choice
step only when the user explicitly requires it. Observation-safe economic
preview data may inform passive labels, accessible descriptions, AI, or
headless clients, but must not turn an exact contextual command into a staged
flow.

When a passive spatial preview is presented, contributors use redundant
code-native patterns and text:

- cluster: connected outline plus numbered Farm/Lumber Camp contributors;
- Forge: spokes to each adjacent Mine;
- Stoneworks: spokes plus distinct straight/diagonal opposite-pair axes;
- Workshop/Grand Works/Market: one shape and named chip per distinct type or
  family, never per duplicate;
- Market Road bonus: continuous capital-connected Road highlight and “+1 Coin
  connected” text.

Cross-city friendly contributors carry their source city label. Hostile and
cooperative-allied buildings never highlight. Fog is never crossed. Recompute
previews immediately after every build, Redevelop, territory transfer, capture,
or Road connection change. Cluster visual merging is cosmetic and cannot hide
individual selectable Farms/Camps.

### Technology tree

Tech first selects the viewing player's explicit faction tree registration,
then renders the complete five-branch, 25-node graph in the frozen Ruleset-6
order. Original uses `ORIGINAL_BASELINE`; Candy uses `CANDY_BASELINE_V1`.
Identical graph geometry does not permit a missing-registration fallback.
Gathering is visibly researched at match start. Fighter is a baseline role
beside the graph.

The overview is a radial tree (bead `pulp_wars-2yc.58`): the viewer's faction
emblem at the hub and the five branches
as spokes 72 degrees apart, Settlement straight up and the others clockwise
(Wilds, Mobility, Industry, Naval). Along each spoke tier 1 is nearest the
hub, the two tier-2 technologies sit 16 degrees either side of the spoke, and
each one's tier-3 leaf fans out to 26 degrees. Rings are 80, 185 and 310
graph units from the hub; badges are 72 units across
(`TECHNOLOGY_GRAPH_GEOMETRY_V7` in `src/render/dom/technology-tree-layout-v7.ts`).
That is the phone's ("compact") tree. A landscape screen 600 px wide or more
(a desktop, a tablet or a phone on its side; `TECHNOLOGY_WIDE_TREE_MEDIA_V7`)
gets the "wide" tree (bead `pulp_wars-2yc.66`,
`TECHNOLOGY_TREE_SHAPES_V7`): the same spokes and angles, the circle stretched
1.15 times sideways into an ellipse, the second ring at 205 units, and the
outer leaves' names beside them (left or right, away from the hub) instead of
above or below. Turning the screen redraws an open tree in its other shape,
keeping the zoom and the part of the tree in the middle.
Each branch has a faint wedge in its hue (Settlement amber, Wilds green,
Mobility violet, Industry red, Naval blue) on a dark board-like ground.
Connectors curve outward from parent to child and are styled by the state of
the technology they lead to: owned a thick bright mint line, available a
yellow line, locked a faint line, unavailable (Dry Land, a mission) a dotted
one. The hub's spokes follow the same rule. A line to a technology known
without its prerequisite (a Cult seat's Leadership while Gathering is still on
offer, `pulp_wars-vt9k`) is faint too (`data-state="unwalked"`): the player
did not come that way. Leadership's detail says "Known from the start".

A badge is a round plate whose fill and ring show the state: owned is mint
with a bright mint ring and a check; available is yellow with a yellow halo;
available but short of Coins is pale amber without the halo, its price on a
red chip; locked is parchment with the art greyed; unavailable adds a dashed
ring. The art is the whole raster, scaled with `object-fit: contain` inside
the badge's padding; it is never cropped or stretched. The price is a small
chip overlapping the badge's bottom rim; the free first technology's chip is
a red "Free". The technology a research prompt asked for has a dashed red
ring, the chosen one a solid red ring, and the tutorial's target its pointer
ring.

Names are short display names in heavy 12 px cream type with an ink keyline,
straight on the ground (never on a plate), on the side of the badge away from
the hub: the outer leaves above or below (beside them in the wide tree), an
inner node near the horizontal to the left or right. Names and price chips
keep their size on screen at any zoom. They show for every node from a stage
scale of 1.35 in the phone's tree (1 graph unit = 1.35 CSS pixels;
`TECHNOLOGY_LABEL_SCALE_V7`) and 1.1 in the wide tree, the smallest scales at
which no name, chip or badge touches another in any faction's tree. Below it
they are hidden and appear only for the hovered or keyboard-focused node. On
a 390 px phone names appear at about 280% zoom, on a 320 px phone at about
350%; a 1440 x 900 or larger desktop shows them at Fit, and a 1280 x 720
window after one press of plus.

The whole tree fits on entry without page scrolling: badges are about 35 CSS
pixels across on a 390 x 844 phone, 32 at 360 and 28 at 320. On a phone the
technology screen fills the screen; from 600 px wide it fills the window less
a 0.5rem margin (no fixed cap), so the wide tree's badges are about 65 px on a
1280 x 720 window, 84 on 1440 x 900, 103 on 1920 x 1080 and 35 on an 844 x 390
phone on its side (they were 71 at 1440 x 900 and at most 90 in the old 52rem
panel). Fit never goes beyond a stage scale of 1.6
(`TECHNOLOGY_TREE_MAX_FIT_SCALE_V7`). The phone's Fit keeps 6 px clear at the
sides and 34 px above and below, room for a hovered leaf's name; the wide
tree's keeps 99 px at the sides for the names beside the outermost leaves and
6 px above and below. Zooming in always reaches a stage scale of at least
1.75, so every phone can zoom until the names show. The minus, 100%, plus and
Fit controls float over the ground's top left corner. A phone on its side
(500 px tall or less) floats the title and Coins on a plate over that corner
instead of a header row, moves the zoom controls to the bottom left and the
close button over the top right, so the tree has the whole height. On a
desktop the tutorial's research line sits beside the title rather than under
it. Drag or one-finger drag pans, pinch and wheel zoom around
their pointer. Arrow keys pan the focused graph, plus/minus zoom, and `F` or
`0` fits it.

A tap activates a node only when the pointer did not become a drag or pinch.
The detail docks inside the graph on the side away from the chosen badge: top
or bottom on a tall graph, left or right on a wide one. If it would still
cover the badge, the drawing shifts so the badge sits in the middle of the
uncovered part; the stored camera does not move, so closing the detail puts
the tree back where it was. While the detail is open the tree still pans and
pinches around it, and the detail keeps its size on screen (it is not part of
the zoomed drawing). Detail lists prerequisite, exact unlocks, spatial
formula when relevant, and the faction-correct unit label. It traps focus
within its controls; Escape or its close button returns focus to the same
node. Closing the outer technology layer returns to the board. Camera scale
and position survive interface-art redraws and viewport resize. Candy
Raiding explicitly says Donut and Kamikaze Roll rather than promising baseline
Raider Charge. Explosives says Breacher/Candy Crusher, never Catapult. Full
names and unlock prose live in the detail rather than forcing the overview to
scroll.

### Units and abilities

Unit docks begin with the exact faction/role world sprite and compact role/HP
identity; actions remain below it. Unit docks use the role and faction labels
in Ruleset 6. Marksman/Gumball Guard
keeps one-activation ranged preview. Raider preview states whether Charge is
active and shows the +1 attack. Medic exposes **Heal** only for exact adjacent
owned damaged targets and previews 4 or 6 HP. Heavy/Juggernaut attack preview
states Push: will push, blocked, or unknown behind fog; unknown never hints at
hidden content. Breacher preview says defensive bonuses ignored.

Candy Warrior, Jelly Scout, Gumball Guard, Choco Engineer, Donut, Marshmallow
Medic, Jawbreaker, Candy Crusher, and Sugar Titan are the only v6 Candy names.
Every Candy dock may expose Candify; Choco Engineer may expose Chocolate Wall;
Donut substitutes Kamikaze Roll and has no Attack/Charge. V5 Candy Catapult is
absent from new-match Tech, Train, Stats, and help.

### Territory and rewards

In the current Ruleset 7 presentation, territory contours follow actual
ownership and city assignment wherever an edge touches explored ground. They
remain open through fog, show no wholly hidden edges, and do not draw a
potential 5 x 5 city expansion outline. A selected city's actual boundary stays
prominent. The older Ruleset 6 behavior was: city selection outlines only
explored assigned territory and, before level 4, previews the centered 5 x 5
potential boundary without implying ownership.
The Land Grant button (`pulp_wars-9nyy`, 7r148) shows its price on its coin
chip, `up to 9` while part of the city's 5 x 5 is unexplored (and the
blocked line reads "Land grant: up to 9 Coins for up to 9 tiles. Not enough
Coins"); its tooltip says it claims every free tile of the square and
explores the whole square.
Expand preview marks neutral cells that will be claimed and retained conflicting
city cells. Candy Candify targeting is clipped to the chosen city's current
3 x 3/5 x 5 footprint and retains the mandatory tied-nearest city dialog.

The blocking reward overlay drains the authoritative queue in order and shows
“Choice 1 of N” without permitting reordering or dismissal:

- level 2: Survey versus Stockpile (+4 Coins);
- level 3: Walls versus Militia (free faction Fighter);
- level 4: Expand versus Boom (+3 permanent population);
- every level 5+: faction Juggernaut versus Treasury (+5 Coins).

If no reward-unit placement exists, its unit choice is unavailable with the
exact reason while the Coin choice remains operable. Boom may append more
choices; the counter updates from authoritative state. Save/reload reopens the
same first item and focus.

### Setup, Stats, help, and accessibility

Per-seat Original/Candy assignment is retained. Its roster summary expands to
the nine v6 names and states that the graph is shared but registered per
faction. The Hub omits Demo Match for v6; the historical scenario is not
reconstructed or offered as a new match.

Stats shows Coins, 25-tech progress, live/negative population totals, Market
income, Roads, all nine roles, territory expansion, and faction tree ID in its
diagnostic details. Rules/Help teaches cluster, adjacency, opposite pairs,
diversity, Grand Works, and Road-connected Markets with small code-native
diagrams and exact formulas.

### Live match leaderboard

The match HUD includes one clearly labeled **Leaderboard** control. It opens a
view-only layer over the live match with every seat exactly once, ranked by
score, highest first, eliminated seats last (`pulp_wars-8l9z`; it was the
stored turn order before). Each row uses player number and its faction's permanent colour (the
swatch and the row's left edge, bead `pulp_wars-b5f.4`) together, and shows faction,
Human/You or Normal AI controller identity, active/eliminated status, total
owned cities, and total living units. Eliminated players remain present with
zero totals. These two aggregate totals are intentionally global public
information; authority projects them directly rather than asking the client to
count fog-filtered entities. The projection exposes no city/unit IDs or
locations, Coins, technologies, or other hidden facts.

Leaderboard access is available while AI work progresses and does not pause,
dispatch, or mutate the match. It preserves map selection, command boundary,
state hash, and presentation queues. A mandatory choice takes precedence and
closes/blocks the layer. The semantic table has a caption, column and row
headers, an explicit close control, trapped focus, and focus return to the HUD
control. It fits a 390 x 844 DPR2 viewport without horizontal scrolling and
uses only established code-native UI tokens.

All contributor patterns, signed population, Road connectivity, Charge, Heal,
Push, Breach, resource-hidden state, and reward position have semantic text and
live announcements. Motion may animate building placement, field merging,
connection tracing, Charge, Push, or Heal, but Reduced replaces travel with a
100 ms crossfade and never removes the textual result. No animation changes
commands, reveals, contributor membership, event order, or hashes.

## Historical ruleset-5 interaction detail and retained layout behavior

The numbered sections below contain retained layout/accessibility behavior and
historical v5 content examples. Section 0 replaces every content-specific
example for new ruleset-6 matches.

## 1. Navigation model

```text
Splash -> Hub -> Single Player -> Conquest Setup -> Faction Picker -> Match
            |                                               ^          |
            +-> Settings                                    |          +-> overlays
            +-> Resume -------------------------------------+          |
                                                                       v
                                                        Victory / Defeat
                                                          |          |
                                                        Restart     Hub
```

Browser Back inside front-of-game screens moves one step after confirmation if
it would discard a setup draft. During a match it opens Settings/Pause; it never
navigates away silently. Refresh restores a valid autosave to the Match route
after Splash. Direct unsupported URLs fall back to Hub with a polite message.

Exactly one modal owns focus. A modal pauses human input but not because the
simulation has a pause concept. Required city rewards cannot be dismissed.

## 2. Splash and load resolution

### Splash

Purpose: establish brand tone, load local settings/save metadata, and decide
the safe next route. Show a Pulp Wars wordmark treatment, a short loading label,
and no fake account/profile controls. It remains for at least 350 ms when motion
is enabled so loading does not flash; reduced motion removes that minimum.

Transitions:

- no save or valid completed save -> Hub;
- valid active save -> Hub with Resume as the primary action;
- corrupt/incompatible save -> Hub plus a persistent recovery banner with
  Inspect Details and Delete Save; never auto-delete or partially load;
- unrecoverable app initialization error -> an error surface with Reload and
  Copy Diagnostic, not a blank Canvas.

The researched profile/account state is explicitly omitted: the POC is local
and has no profile, throne room, unlock inventory, or account loading.

## 3. Hub

The Hub has one strong primary card/button: **Resume Conquest** when a valid
active save exists, otherwise **New Conquest**. Secondary actions are New
Conquest, Settings, and About/Rules. The current seed, round, player count, and
save time appear beneath Resume. New Conquest warns before replacing a current
save, but only at final setup confirmation.

Explicit omissions and placeholders:

- Multiplayer: visible only as a non-interactive “Not in this POC” label if it
  helps communicate scope; it has no lobby route.
- Profile/customization, online or persistent leaderboards/scores, throne room,
  store, and recurring challenge: omitted, not disabled mystery icons. The
  live in-match city/unit leaderboard is distinct and remains available.
- About/Rules is a small local help panel, not a progression screen.

Hub -> Resume validates the full save and enters Match. Hub -> New Conquest
enters Single Player. Settings returns focus to the invoking Hub control.

The Hub also exposes a visible **Demo Match** action with concise contents:
Huge 25 x 25, two rival Normal AI, all nine human technologies, two level-three
human cities, eight ready human units, and full human exploration. It opens a
start summary for fixed seed `decafbad`. When any current or preserved save
exists, the demo uses the same explicit Replace Save confirmation and
destructive treatment as final New Conquest confirmation; cancellation leaves
the old match untouched. Creation enters Match centered on the human capital.

## 4. Single-player and mode screen

This screen preserves the researched mode-choice beat while making scope clear.
**Conquest** is the only selectable card and explains: eliminate rivals by
capturing all their cities, no turn limit, one to three AI.

Perfection, Creative, Boot Camp, and Weekly Challenge each receive an explicit
plain-language omission in a “Beyond this POC” section; they are not selectable
and do not resemble locked purchases. Glory and Might are multiplayer modes and
are covered by the Multiplayer omission on Hub. Choosing Conquest enters Setup;
Back returns to Hub.

## 5. Conquest setup

Fields appear in this order:

1. **AI opponents:** segmented choice 1, 2, or 3; default 1.
2. **AI relations:** Rival (default) or Cooperate against you. Cooperative
   explains that AI seats neither attack nor enter/explore one another's
   territory and target the human; it is allowed with every opponent count.
3. **Board size:** Auto (default), Tiny 11 x 11, Small 14 x 14, Normal 16 x 16,
   Large 20 x 20, Huge 25 x 25. Sizes below the minimum for the chosen AI count
   are disabled with an exact explanation. Auto shows its resolved 11/14/16
   size live and never resolves to Large or Huge; both explicit large presets
   are enabled for every AI count.
4. **Map type:** Dry Land, Pangea, Continents (default), Archipelago, or Lakes.
   The selected map type is retained by save/resume and shown on results.
5. **Difficulty:** read-only “Normal (Greedy POC)—same income and information
   rules.” No implied unavailable difficulty picker.
6. **Seed:** text field, 64-character limit, with Randomize and Copy. Empty is
   labeled “randomized when the match is confirmed.” After Randomize it displays
   eight hexadecimal digits.
7. **Your color:** accessible named swatches. Used colors remain distinguishable
   by player number and pattern/status text; color never carries meaning alone.

Continue validates inline and enters the compact faction assignment. Back preserves the
draft for the current visit. There are no timer, player-created team, ranked,
human-seat, or network fields.

## 6. Per-seat faction assignment

This is one compact screen, never a wizard or one-seat-at-a-time carousel. It
shows all seats simultaneously in stable order: **You**, then **AI 1** through
**AI 3** as selected. Each row contains one small representative portrait and a
two-option segmented control for **Original** or **Candy**. All rows default to
Original; repeats are allowed. Going Back and returning preserves choices for
still-present seats. Increasing AI count adds Original rows; decreasing it
removes only trailing rows. One short expandable roster summary explains Candy
Warrior/Gumball Guard/Choco Engineer/Donut and keeps the default screen compact.

One shared preview area shows the focused row's Original or Candy faction hero
and roster names. It sits beside the list on wide screens and collapses below
the rows on mobile; it never creates another navigation step or pushes Start
off-screen at 320 CSS px or 200% zoom.

**Start Conquest** opens a confirmation summary containing every seat's faction,
opponent count, AI relations, resolved board dimensions, Normal parity, and resolved seed. If the
seed field was empty, resolve and show it before confirmation. Confirm creates
the match and autosave, then enters Match. Cancel returns to the picker without
changing the resolved seed. Starting while another active save exists
explicitly asks to Replace Save. Back returns to Setup.

Locked factions, purchases, horizontal roster browsing, faction progression,
and more than the two approved factions are explicitly omitted. Demo skips this
screen and uses three fixed Original seats.

## 7. Match map and HUD

The map is the primary surface: pannable and zoomable Canvas with persistent
fog, ownership, cities, units, selection, legal destinations, targets, and
event animation. DOM controls sit around it.

Persistent HUD content:

- player identity as its tribe plus color/pattern (see Player names);
- Stars as `stock (+next income)`, where besieged-city effects are current;
- Round and active player/turn status;
- owned cities and units as compact counts;
- Settings, Stats, Tech, Leaderboard, and End Turn actions;
- a Fast Forward action only during AI presentation.

The POC does not maintain a Polytopia-compatible score, so the researched Score
HUD item is explicitly replaced by city/unit counts. Turn uses **Round N · Your
Turn** or **Round N · Player X thinking** rather than copying original wording.

Map feedback must include:

- tile focus/selection, ownership boundary and capital marker;
- city name/ID, level, population progress, capacity, and siege state;
- unit type, current HP, handled/attention state, veteran eligibility, and owner;
- legal move destinations, attack targets, canonical path, ZOC stop indicator,
  and explicit combat preview;
- unexplored-cloud treatment and newly revealed tiles;
- rewards, level-up, capture, combat, elimination, save-warning, and turn
  announcements that do not rely on animation alone.
- explored Chocolate Wall owner/HP, legal wall targets, Candify ownership
  changes, and Donut Roll direction/path-step feedback.

Pointer click/tap selects. With an owned unit selected, one click/tap or
Enter/Space activation of a highlighted legal destination immediately dispatches
the exact canonical Move/Escape path; one activation of a highlighted legal
unit or Chocolate Wall target immediately dispatches Attack. There is no second click, confirmation
button, or combat modal. Every attack highlight shows defender/retaliation
damage and death/advance cues before activation, with the same text in its
accessible name. Drag pans only after a movement threshold so a tap still
selects. Wheel/pinch and zoom controls change camera only.

On a phone the browser never zooms or scrolls the page during a match (bead
pulp_wars-2yc.72): a pinch or a drag on the board or the technology tree moves
only that camera, and one on the HUD, the dock or a panel does nothing worse
than scroll that panel, so the HUD and the dock stay fixed on screen. The
front screens keep the browser's pinch zoom for reading; a page zoom brought
into a match is put back to normal scale.

The active battlefield is an axis-aligned square grid. Its accessible Canvas
name says “square-grid battlefield”; cursor announcements identify a one-based
column and row. Arrow keys move along the visible row/column axes, while
Shift+Arrow remains an optional diagonal inspection shortcut. These words and
inputs describe presentation only and do not alter cardinal game adjacency.

Inspection activation uses a deterministic visible-occupant-first cycle. On an
explored coordinate with a visible friendly or enemy unit, the first activation
selects and highlights that unit. The second consecutive activation of exactly
that coordinate selects its visible underlying city when present, otherwise its
tile/site; the cycle then returns to the unit. A wall can never share a unit
cell, so on a visible wall coordinate the first activation selects the wall and
the second selects its underlying city/tile. An activation of the unit that is
already selected, however it was selected (an earlier tap, the tile chooser's
Select, or before the Move it just made), counts as that second activation and
selects the underlying city/tile at once (bead `pulp_wars-og1r`: a player who
moved a unit onto a tile and tapped it saw the unit's dock again and concluded
nothing could be built there). The tile dock of a tile with an own or allied
unit on it offers its buildings and other tile commands as on an empty tile;
under a visible enemy unit it offers none and shows "Enemy on this tile".
Pointer, touch, Enter/Space, and the semantic coordinate activator share this
order. An exact currently offered
positional command is the narrow priority exception: a selected owned unit may
still activate its offered Attack target directly, and an offered Move or Escape
destination dispatches immediately. Cycling resets after activating
a different coordinate, Escape, an accepted command boundary, a new match
instance, or disappearance of the cycled unit. Ordinary rerenders, HUD updates,
and other harmless DOM remounts do not reset a pending second
activation. All occupancy and reset checks use the filtered `PlayerView`; an
unexplored coordinate never exposes or cycles hidden contents.

Selecting any visible owned or enemy unit opens a compact, non-scrolling action
dock in the bottom HUD for that exact unit. It gives owner, type, current/max HP,
attack, defense, movement, range, veteran state when present, and concise
activation state without a repeated inspection click. Unit selection never
creates a modal or backdrop: the whole map remains undimmed, highlighted,
pannable, zoomable, and targetable. Immediate commands use short
labels—**Capture Village**, **Capture City**, **Recover**, **Promote**, and
**Wait**—while Move, Attack, and Rider Escape remain associated with their
highlighted map targets. Wait appears only while `handled = false`; accepting
it stops attention presentation but leaves every Move/Attack/Recover/Capture/
Promote command legal. Only commands from `queryPlayerCommands` whose `unitId`
matches the selected owned unit may appear. Enemy, exhausted, and otherwise
actionless units show summary/state only. Labels never encode unit coordinates
or hidden options; the visible map selection supplies context.

HP, Attack, Defense, Move, Range, and Sight use one compact typographic
treatment rather than separate pills. The visible value is an ordered numeric
expression such as `Defense 2 + 1`; source names never appear parenthetically
in that line. Each active `+ value` term is independently focusable and has an
ARIA-associated tooltip on pointer hover or keyboard/touch focus explaining
its source. HP shows current HP before the attributed maximum expression. The
authority supplies the complete breakdown: Promotion may add maximum HP,
Charge may add Attack, the one greatest active city/terrain defense multiplier
is represented by its exact additive difference, and Surveying may add
Mountain Sight. The dock does not describe Roads, Fieldcraft, or Maneuver as a
numeric Move increase because those rules affect paths rather than the unit's
movement allowance. Ability tags and their detail cards remain a separate row.

On a newly selected unit, Full motion gives the unit raster one subtle in-place
jump: 12 nominal CSS px upward and back over 240 ms at Normal animation speed,
or 120 ms at Fast. Pointer, touch, Enter/Space, the semantic unit option, and
the semantic coordinate activator all enter the same transition. The sprite
alone moves; its map anchor, selection diamond, owner/health cues, camera, and
hit target stay fixed. Re-inspecting the same selected unit does not restart
the jump. Reduced motion is pixel-stationary and schedules no jump animation.

Candy actions use three short buttons: **Roll**, **Chocolate Wall · 1★**, and
**Candify**. Roll switches the map to cardinal direction targets, omitting
off-board directions; one activation dispatches immediately and no victim list
or hidden prediction is shown. Chocolate Wall highlights only exact offered
eight-neighbor cells and dispatches on one activation. Candify dispatches
immediately. A unique nearest city resolves without another UI step; tied
nearest cities open the mandatory choice dialog in section 12. Direction/build
targeting never dims the map and Escape cancels it.

The old circle/check readiness mark and every detached yellow `W`/`R` tile
badge are removed entirely. During the human turn, each owned surviving unit
named by an exact offered Move command receives one unit-attached silhouette
glow and an anchor-preserving 1–1.08 scale/1–0.62 opacity rhythm on the retained
1.6 s ease-in-out loop; owner cue and health stay steady. The white high-
contrast outline remains legible on light and dark terrain. Move, Attack,
Escape, Recover, Capture, or Wait stops the cue at the accepted command
boundary; Promote alone does not. Movement and combat presentation suppress it
so travel, contact, and damage remain unambiguous. Reduced motion schedules no
readiness frame and instead holds a strong static 1.04-scale silhouette glow.
The unit dock and semantic label say **Needs action** or **Handled**, so
motion/color is never the only signal.

Selecting any visible owned or rival city opens the parallel non-scrolling
selected-city dock in the bottom HUD. The board stays undimmed, pannable, and
zoomable; the city tile keeps the selection diamond and only explored tiles in
currently assigned to it receive a code-native perimeter. Fogged territory is never
filled, outlined through fog, or otherwise disclosed. The dock gives city
identity, owner, capital and siege state, level, exact population progress,
income, non-exempt assigned count/level limit, separately identified exempt
founder count, and chosen rewards. It contains only exact currently offered
training commands associated with that selected owned city; Harvest Fruit,
Hunt Animal, Build Lumber Mill, and Build Mine never appear on city selection.
Rival, besieged, locked,
at/over-capacity, and actionless cities show summary only. Every training button
visibly contains only the selected city's exact faction-correct world-unit art,
bare unit name, and Coin cost;
semantic accessible names may describe the training action, but visible text
never says “Train” or repeats requirements, coordinates, descriptions,
population guidance, or other metadata.

End Turn dispatches immediately whenever offered, including when units remain
unhandled, affordable training remains, or a capture is available. Mandatory
pending choices prevent it from being offered. During an AI turn map
inspection, Stats, Tech, Leaderboard, and Settings are allowed, but gameplay
commands and End Turn are disabled.

**Idle recovery (Ruleset 7).** A wounded own unit that neither moves nor uses a
primary action recovers by itself at End Turn, exactly as if it had chosen
Recover (`docs/product/RULESET_7_CURRENT.md`, section 10). Three cues show it,
all from the public query `queryIdleRecoveryV7`, which lists the same units a
Recover is offered for:

- **End Turn hint:** while at least one own unit would recover, the End Turn
  button carries a small green pill with the heart icon and the count
  (`data-end-turn-recover`), the tooltip "3 units will recover", and the
  accessible name "End turn. 3 units will recover." With nothing to recover
  the button is the plain "End turn". The hint never names a unit or a tile.
- **Dock line:** the selected unit's dock shows the chip "+4 at End Turn if
  idle" (`data-unit-status="idle-recovery"`, with the amount End Turn would
  heal) while that unit is one of them; its accessible name and the unit's ?
  details say "Recovers 4 HP at End Turn if it does not move or act." A unit
  that moved, acted, recovered already, is at full HP, or cannot recover
  (Restless outside its territory, clockwork, an Egg, afloat) has no chip.
- **Heal cue:** every visible `UNIT_RECOVERED` plays the Tend heal ring with
  the rising green "+N" of Troll regeneration on the unit. An explicit Recover
  plays it at the command (320 ms); the idle recoveries of one End Turn play
  together as one 480 ms step before the next seat's turn. Reduced motion
  holds the still midpoint frame; Fast animation speed scales it like every
  other cue.

## 8. Context panels

Panels are persistent beside the board on wide desktop and bottom sheets on
narrow/touch layouts. Opening one does not hide the selected tile highlight.
Escape/Close returns focus to the selected tile control or Canvas proxy.

Unit selection is the non-blocking bottom dock specified above, not a context
panel. It does not repeat destination lists or disabled hypothetical actions.
For Defender, after movement it says “Moved · cannot attack (no Dash)” rather
than leaving an unexplained disabled Attack. Disband remains excluded.

### Selected-city dock

City selection uses the map-first bottom dock specified above, never a context
panel, modal, backdrop, or scroll sheet. A mandatory pending reward takes
precedence as its dedicated blocking overlay. Tile/resource inspection remains
separate and may identify an individual economic target.

### Selected-tile/resource dock

Every tile selection uses a compact bottom dock overlay, never a context
panel, modal, backdrop, focus trap, or dimming layer. It shows coordinate,
explored terrain, territory owner, occupying resource/improvement/entity,
movement implication, and defense. Owned Ore, Fruit, Animal, and empty Forest
show Build Mine, Harvest Fruit, Hunt Animal, or Build Lumber Mill only when that
exact command is public and legal. Locked prerequisites/cost/effect may be concise
descriptive text, never disabled fake commands. Ordinary mountains are
“Mountain · no ore” and never show Build Mine. Every city level leaves remaining
resources/Forest usable subject to the ordinary tile rules. Unexplored tiles expose
only “Unexplored,” not hidden terrain, resource, ownership, diplomatic owner,
or action data. Empty Grass has no invented build action; empty Forest identifies
the Forestry path without inventing a legal button. Escape clears the dock and
returns focus to Canvas.

An explored Chocolate Wall adds its owner and `HP / 10` to this dock but does
not replace terrain/resource/improvement facts. It is identified as a structure,
not a unit or city, and never shows unit lifecycle actions. Attack remains a
highlighted spatial action from a selected attacker, including against an owned
or allied wall when the public query offers it.

## 9. Technology tree

Tech opens as a full-screen layer on small viewports and a large modal on wide
desktop. It presents the exact four-root/nine-node graph from POC Rules:
Climbing -> Mining, Riding, Hunting -> Forestry -> Mathematics,
Hunting -> Archery, and Organization -> Strategy.
Warrior appears as a baseline unlock beside the graph, not a technology.

The overview is an uncluttered dependency diagram. Every node shows only its
technology symbol, current dynamic star price, and a redundant visual state mark
for researched, available, insufficient-stars, or locked. Connectors and an
assistive dependency summary make roots and tier-two children explicit; long
names, prerequisites, and unlock prose do not appear inside overview nodes.

Selecting any node by pointer, touch, Enter, or Space opens or updates one
separate wide, compact detail sheet. The sheet names the technology and shows
its unlock/effect, prerequisite, current cost and state. It contains the exact
research action only when that action is currently offered by the filtered
player command query. Activating Research dispatches that exact command
immediately with no confirmation; after purchase the tree remains open,
preserves the selection and focus, announces the researched technology, and
updates every dynamic price and state. Insufficient or locked nodes explain why
in the detail sheet. Close returns to the same map focus. During AI presentation
the tree is view-only.

There are no full-game branches displayed as teasing locked nodes.

Organization's detail names both effects: **Harvest Fruit (2 stars -> +1
population)** and **unlocks Strategy**. Mining says **Build Mine only on ore (5
stars -> +2 population)**; it never implies that every Mountain is mineable.
Hunting names **Hunt Animal (2 stars -> +1 population)**, Forestry names
**Build Lumber Mill on empty Forest (3 stars -> +1 population)**, and
Mathematics names **Train Catapult (8 stars; range 3)**.

## 10. Stats

Stats is a full-screen layer/sheet listing all seats in stored turn order. Each
row shows player number/color/pattern, faction, human or Normal AI, active/eliminated,
cities, capitals owned, units, stars, technologies, kills, losses, and current
round. The current turn is marked. The heading shows **Rival AI** or
**Cooperative AI against you** from setup; no mutable pairwise diplomacy is
calculated. A short objective states “Capture all hostile cities before losing
your last city.” No score, rank, percentage rating, online profile, or
persistent/online leaderboard is calculated. The Ruleset-6 live leaderboard is
limited to authority-projected city and living-unit totals.

Stats is view-only and can open during human or AI presentation. Close restores
prior map selection/focus.

## 11. Settings and pause

Settings can open from Hub or Match. Shared controls are master/music/effects
volume (even if initial audio assets are absent, controls may be omitted until
audio exists), UI scale, motion (Full/Reduced), animation speed (Normal/Fast),
high-contrast map overlays, and Help/Controls. System `prefers-reduced-motion`
is the initial default unless the player overrides it.

**Music and Sound** (beads `pulp_wars-2yc.10` and `pulp_wars-2yc.27`,
[Sound](SOUND.md)) are two rows in the current Ruleset 7 Settings, the
themes and the effects: each an icon toggle and a volume slider (0–100%,
default on at 70%). A collapsed **Sound test** below lists every sound
effect with a play button. The match menu's first two items, **Sound** and
**Music**, mute and unmute without closing the menu. A press anywhere
outside the match menu (the board, the HUD) or Escape closes it; on a
short screen (a phone turned sideways, a large UI size) the menu scrolls,
so Save & quit stays in reach, and it widens with the UI size
(`pulp_wars-2yc.98`). The Gallery has a
**Sounds** tab with every sound and the themes
([Sound](SOUND.md#the-gallerys-sounds-tab)). Reduced motion does not turn
sound off. The preference is stored under `pulpWars.audio.v1` (Sound) and
`pulpWars.music.v1` (Music), outside the shared settings envelope.

Match-only actions are Resume, Restart Same Match, Exit to Hub, and Delete Save.
Restart uses the same setup/seed and requires confirmation. Exit preserves the
autosave and returns to Hub. Delete Save is destructive, requires the exact
confirmation “Delete current saved match?”, and returns to Hub after success.
There is no Resign rule in the POC; Exit is not elimination.

Settings ends with a collapsed **Developer tools** section. Besides the log and
debug exports it holds **Board look** and an experiment for map clutter,
**Board saturation**.

**Board look** is one checkbox, **Classic look (previous art)**, off by
default (bead `pulp_wars-3tq.6`). On, the CHIBI board and interface return to
the look before the [visual direction](#current-chibi-board-look-visual-direction-october-2026):
player-coloured Human garments and roofs, the previous improvements, the
numbered seat badge, the vertical HP bar on every unit, the outline glow as
the ready cue, dashed borders and black-cased Roads; that frame is drawn
exactly as it was before the direction existed. It is for comparison only
and has no effect on the LEGACY art set. The board and the docks switch at
once. The choice is presentation only: it is stored in the browser under
`pulpWars.ruleset7.boardClassicLook.v1` as `{"classic": true|false}` (outside
the shared settings envelope), a missing or malformed value is off, and it
never enters a save, a replay or the engine. The retired experiment key
`pulpWars.ruleset7.boardVisualDirection.v1` is never read and is removed on
load, so nothing stored by the experiment can switch the classic look on.

There is no **Farm crop** option any more. It existed while the user
compared three green Farms (bead `pulp_wars-9s0.6`); the user chose the
vegetable beds (bead `pulp_wars-9s0.7`), which every Farm of the CHIBI
board's new look now shows. Its key `pulpWars.ruleset7.boardFarmCrop.v1` is
never read and is removed on load, like the retired experiment key above.

**Board saturation** is a
“Building saturation” and a “City saturation” slider (0–100% in steps of 5,
default 100%, each with a live percentage readout) and a “Reset saturation”
button that returns both to 100%. Building saturation fades improvement
sprites, the Mine drawn as part of its Mined Mountain, and the Field Defense
badge; City saturation fades city and neutral Village sprites. Units, other
terrain, resources, Roads, overlays, markers, borders, previews and the DOM
docks and portraits are never affected. The board redraws while a slider is
dragged, in both art sets and in both CHIBI looks (the new improvements and
cities fade like the previous ones). The values are presentation only: they are stored
in the browser under `pulpWars.ruleset7.boardSaturation.v1` (outside the shared
settings envelope, like the art set), are restored on load with missing or
invalid values clamped to 0–100 and defaulting to 100%, and never enter a save,
a replay or the engine. At 100% the board is drawn exactly as without the
setting.

Opening Settings pauses human interaction and AI presentation. If the AI engine
has already computed a command, its accepted state is saved before the modal;
presentation resumes from queued events. No wall clock enters simulation.

## 12. Reward and confirmation dialogs

### City reward

Level-up creates a blocking, non-dismissible dialog titled with city and new
level. At level 2 it compares Workshop (+1 income each turn) and Survey (reveal
radius 3 now). At level 3 it compares Resources (+5 stars now) and City Wall
(4x eligible city defense). Each choice has text and an icon; neither relies on
color. Selecting a reward asks no second confirmation because the first dialog
already shows the irreversible effect. The dialog remains until a legal choice
is accepted.

### Candify city choice

A tied-nearest Candify opens a blocking, non-dismissible dialog titled
**Choose city for Candify**. It lists only the authoritative candidate cities in
ascending ID, each with city name/ID and a small explored-territory preview.
Choosing one dispatches `CHOOSE_CANDIFY_CITY` immediately; there is no Cancel,
map target, recomputed candidate, or second confirmation. Save/reload reopens
the same candidate set and returns focus to the first candidate.

### Other confirmations

- Attack has no dialog or confirmation; highlighted targets carry exact damage,
  retaliation/reason, death, and advance preview before one-activation dispatch.
- End Turn has no confirmation; activating the offered command dispatches it
  immediately.
- Research has no confirmation; activating an available detail-sheet action
  spends its displayed dynamic star cost and updates the open tree immediately.
- Start/replace match, Restart, Delete Save, and navigation that discards setup:
  exact consequence, safe action first in focus order, destructive action
  visually and semantically identified.

Ruin, encounter, monument/task, and super-unit reward dialogs from the reference
have no POC counterpart because those mechanics are excluded.

## 13. AI progress and turn handoff

At human End Turn, update the HUD to the next seat and announce it. Each AI turn
shows **Player X is thinking…**, an indeterminate progress indicator, and Fast
Forward. Accepted AI events animate in authoritative order. Normal speed uses
short readable beats; Fast Forward finishes queued presentation and continues
subsequent AI turns with animations suppressed until the human turn.

Input that would affect the match is disabled, but map pan/zoom and view-only
overlays remain available. The UI never displays hidden AI considerations.
After all AI turns, center only if the human's selected object no longer exists;
otherwise preserve camera and selection. Announce new round, income, siege, and
any eliminated player before enabling input.

If the human is eliminated during AI turns, finish the causal capture and
elimination events, record the capturing AI as the defeating player, then go to
Defeat without simulating the remaining AI seats. An AI compute error stops
progress with Retry From Autosave and Return to Hub; it must not invent End Turn
or mutate past state.

## 14. Victory, defeat, restart, and resume

Victory/Defeat is a full-screen result reached only from authoritative
`MATCH_ENDED` or human-elimination state. Show winner, rounds completed, seed,
opponents, board size, cities captured, units defeated/lost, technologies, and
elapsed real time only if explicitly labeled non-gameplay. Do not fabricate a
score or Domination percentage.

Actions:

- **Play Again:** confirmation, then recreate the identical setup and seed;
- **New Conquest:** Setup with previous opponent/AI-relations/size/color values
  but a blank random seed;
- **View Final Map:** read-only Match route with Results button to return;
- **Return to Hub:** completed save may remain as a viewable final result, but
  Resume is replaced by View Result/New Conquest.

Resume from Hub loads the last accepted command boundary. It never resumes
halfway through an animation, open transient confirmation, or AI thought. A
pending authoritative city reward does reopen because it is state. If save
validation fails, remain on Hub and use the corruption flow.

## 15. Responsive layouts

Renderer geometry is configurable and never enters simulation.

The match root is always `100dvh`; its Canvas host fills that fixed root and is
not a grid/flex row whose size depends on selection content. Top HUD and the
selected tile/unit/city dock overlay it. A dock sits at `inset-inline: 0` and
`bottom: env(safe-area-inset-bottom)`, wraps to its natural height, and may
obscure the lower map. A dock with actions fills the width between its
margins (up to 90rem) so its action area never scrolls sideways. Opening it, adding a line, swapping a selection, or
closing it must preserve Canvas CSS/backing dimensions, camera center/zoom, and
logical selection exactly. Normal layouts allow up to 45dvh without internal
scroll. Only the accessibility fallback at 200% browser zoom or 320 CSS px may
raise its maximum to the space below the top HUD and scroll the dock vertically
to keep every required control reachable. This explicitly replaces the older
“remaining viewport between HUD and dock” layout that caused map jolts.

### Wide desktop: 1024 px and above

- board fills the viewport behind/alongside a 320 px contextual side panel;
- top HUD is a single compact row; primary map actions sit at the lower/right
  edge with at least 44 x 44 CSS px targets;
- tech/stats/settings use centered modal or wide layer no larger than readable
  line lengths; keyboard hover/focus preview is available.

### Compact/tablet: 600–1023 px

- HUD wraps into two short groups without covering active selection;
- tile, unit, and city selection all use bottom docks without internal scrolling;
- primary actions remain fixed above the safe-area inset; tech becomes full screen.

### Mobile: below 600 px

- portrait is fully supported; landscape is supported without requiring rotation;
- map Canvas continues to fill the fixed match root behind a compact two-row
  HUD and overlaid bottom action bar; selected docks reflow over the map;
- use `env(safe-area-inset-*)`, minimum 44 x 44 CSS px targets, no hover-only
  information, and explicit zoom buttons alongside pinch;
- dialogs fit within the visual viewport, scroll internally, and keep action
  buttons reachable above the on-screen keyboard.
- a new match frames the explored area around the human capital between the
  top HUD and the reserved dock height, with no empty off-board band where
  the board is larger than that region
  ([camera framing](../architecture/CLIENT_ARCHITECTURE.md));
- a Large or Huge map starts centered on the human capital at minimum zoom and
  is intentionally explored by pan/zoom; the current visible slice must not
  clip tall unit, mountain, or city sprites at the Canvas edge.

At 200% browser zoom and 320 CSS px width, all front-of-game tasks and turn
actions remain operable without two-dimensional page scrolling. The Canvas may
pan by design; DOM content must reflow.

## 16. Keyboard and accessibility

All non-map controls use native semantic elements and logical DOM order. Visible
focus meets WCAG 2.2 AA contrast. Text/background and meaningful graphical
objects target AA contrast; faction identity always combines color with player
number/pattern. Icons have adjacent labels or accessible names.

Keyboard baseline:

| Key             | Map behavior                                                             |
| --------------- | ------------------------------------------------------------------------ |
| Arrow keys      | Move logical tile focus orthogonally                                     |
| Shift + Arrow   | Move logical tile focus diagonally                                       |
| Enter/Space     | Select focused tile or immediately dispatch its exact offered action     |
| Tab / Shift+Tab | Traverse HUD, panel, and available actions                               |
| Escape          | Cancel path/selection, close top overlay, or open Settings from bare map |
| `+` / `-`       | Zoom in/out                                                              |
| `T`             | Open Technology                                                          |
| `G`             | Open Stats                                                               |
| `E`             | Request End Turn; warnings still apply                                   |
| `?`             | Open Help/Controls                                                       |

Shortcuts do not fire while typing or when a modal owns focus. They are listed
in Help and can be ignored in favor of full Tab navigation.

Because Canvas content is not inherently semantic, maintain one DOM “map
cursor” description reporting coordinate, terrain, owner, unit/city/Chocolate
Wall, HP, and
resource/improvement (`Fruit`, `Ore`, `Animal`, `Mine`, `Lumber Mill`, or the
terrain-appropriate empty state) plus available actions for the
logically focused tile. A native semantic coordinate activator follows the same
visible-occupant-first order as Canvas activation. Selection and event changes
update a polite live region; combat deaths, city capture, elimination, errors,
and turn ownership use assertive announcements sparingly. Do not announce every
animation frame or pan.

For an Archer Attack in Full/Normal motion, a programmatic arrow travels from
the Archer attachment to the defender for 280 ms with cubic-out progress; a
100 ms impact ring/crossfade follows, and post-combat HP/death appears at the
impact boundary. Reduced motion omits travel and uses one 100 ms impact
crossfade; Fast Forward is immediate. Settings pauses this clock. Route/match
replacement or event-plan invalidation cancels directly to the authoritative
post-event frame. Pan/zoom/resize reprojects rather than restarts the arrow, and
no animation frame is announced. Other reduced-motion travel/combat uses short
crossfades or immediate state changes. Readiness sprite animation is removed,
not frozen; the sprite stays opaque. Flashing is avoided. Combat, targeting, health, handled/readiness, siege, and tech state
use shape/text as well as color. Attack preview is attached to every highlighted
target for pointer, touch, keyboard, and assistive technology—never
hover/long-press only—and activation still commits immediately.

For a Gumball Guard the same timing uses a round gumball rather than an arrow.
Donut Roll travels 90 ms per cell up to 900 ms, Build rises for 180 ms, and
Candify washes/dissolves for 240 ms. Reduced motion replaces each complete
ability with one 100 ms crossfade; Fast Forward is immediate. Live regions
announce the action, each damaged entity once, wall destruction, and final
territory owner, never animation frames.

## 17. Reference-screen coverage

| Researched surface         | POC treatment                                                 |
| -------------------------- | ------------------------------------------------------------- |
| Boot/splash/profile        | Splash included; account/profile explicitly omitted           |
| Main hub                   | Included with Resume, New Conquest, Settings                  |
| Single-player mode chooser | Included; Conquest playable, other modes explained as omitted |
| Creative/match setup       | Reduced Conquest setup with exact supported fields            |
| Tribe picker               | Compact per-seat Original/Candy assignment included           |
| Multiplayer browser/lobby  | Explicitly omitted on Hub; no dead-end screen                 |
| Loading/generation         | Start confirmation plus progress/error state before Match     |
| Map/HUD                    | Included; score replaced by objective-relevant counts         |
| Unit/city/tile docks       | Non-blocking exact actions with tile-only resources           |
| Technology tree            | Included full-screen/modal with nine POC technologies         |
| Game Stats                 | Included with fixed AI mode; no score/rank/profile            |
| Settings/pause             | Included with restart/exit/delete confirmations               |
| Choice/reward dialogs      | City rewards and tied Candify city choice included            |
| AI/turn handoff            | Included with progress and deterministic fast-forward         |
| End screen                 | Victory/defeat, final map, replay/restart routes included     |
