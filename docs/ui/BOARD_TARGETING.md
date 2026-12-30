# Board targeting

**Status:** authoritative for the current Ruleset 7 interface (bead
`pulp_wars-9im`, October 2026). Legacy Ruleset 5 and 6 routes are unchanged.

**Companions:** [Screen flow](SCREEN_FLOW.md#board-targeting-bead-pulp_wars-9im),
the [no-coordinates rule](SCREEN_FLOW.md#no-coordinates-minimal-text-bead-pulp_wars-b5f8).

**Code:** `src/render/canvas/target-highlight-v7.ts` (the vocabulary and its
drawing), `src/render/canvas/board-renderer-v7.ts` (`drawMapTarget`, the
plan's targets), `src/render/canvas/board-host-v7.ts` (click, tap, Tab),
`src/render/dom/app-view-v7.ts` (the dock and its aiming panels),
`src/render/dom/target-legend-v7.ts` (the Help legend),
`src/render/canvas/tile-actions-v7.ts` and
`src/render/canvas/tile-action-badges-v7.ts` (the tile actions, section
1.1).

## 1. The rule

Whenever an action targets a specific unit, tile or building on the map, the
board highlights the legal targets and the player picks one **on the board**.
The dock never lists one button, portrait or chip per target.

- **One button per action at most.** The dock has one button for an ability
  (with its icon, name, tooltip and, when it cannot be used, the reason).
  It never grows with the number of targets.
- **No arming where a click cannot be misread.** A selected unit shows,
  with nothing armed, every target that no other action of that unit could
  claim: the tiles it may move to, the hostile units it may attack and the
  own units it may heal or hatch. These never share a tile (a Move ends on a
  free tile, an Attack is on a hostile unit, a heal or a Hatch is on an own
  unit), so a click on each does what its mark says.
- **Arming where two actions could claim one target.** A Mind Control, a
  Tractor Beam, a Bolas, a Frost Bolt or a Bomb Run aims at units
  the unit could also attack; a Tunnel, an Assemble, a Beam Down, a
  Re-bake, a Sugar Rush or a Freeze aims at tiles it could also move to.
  Each has one button that arms it. A Stampede (Mammoth) has a button too,
  but since `7r128` (`pulp_wars-57lq`) it shares no tile with a Move: it
  charges 2 or 3 tiles, the Mammoth moves 1, and on a tile a Road would
  also let it reach the Stampede badge stands alone. Its end tile is chosen
  first, then charged by choosing it again or with Charge, as a Tunnel's
  destination is dug. Since `7r129` (`pulp_wars-ev6q`) three more share no
  target by rule: the Brain has no attack, so an enemy beside it means
  Mind Control alone; the Steam Mole tunnels 2 or 3 tiles and Roads give
  its Move nothing, so a tile next to it is a Move and one farther a
  Tunnel (with no Hammerer able to ride, one tap digs it); and the Ice
  Witch's Frost Bolt flies exactly 2 tiles, so an enemy beside her means
  Attack (her Cold Snap button freezes the ring). Since `7r130`
  (`pulp_wars-n5fa`) the Cult's do too: the Summoner has no attack, so a
  broken enemy beside it means Seize alone, and its Tentacle rises 2 or 3
  tiles away, never on a tile it could step to; the Hexer has no Ribbit
  command, because its Attack frogs a target it leaves alive (its preview
  says "Ribbit: target becomes a frog"); and the Familiar's Switcheroo
  reaches 2 to 4 tiles, so a neighbour means Attack (or Select, for an
  own unit). Since `7r131` (`pulp_wars-3u8d`) the last ones do: the Sled's
  Bolas flies exactly 2 tiles, so an enemy beside it means Attack; the
  Abomination's Attack swallows a unit it may swallow (its mark says
  "Swallow · N turns", "Will be swallowed whole") and a ship's Attack
  boards a ship it may board ("Board: captures the ship"), so neither has
  a button or a badge of its own; the Saucer's Tractor Beam pulls only
  enemies, so an own unit 2 tiles away is Select alone; the Moon Gun fires
  only to tiles the unit could not walk to, so a tile it can reach is a
  Move; and a Summoner's Tentacle replaces a Move on a tile both reach
  (a road tile 2 or 3 away), as a Tunnel does. Recover is no command any
  more: an idle unit recovers at End Turn. Since `7r132` (`pulp_wars-y242`)
  only the Ice Folk walk on ice: a ground unit of another faction never
  enters ice, so a free ice tile beside it means Crack Ice alone, and a
  walker or flyer, which crosses ice, never cracks it, so its ice tile is a
  plain Move.
  While it is armed only its targets are highlighted and clickable; Back,
  Cancel, Escape or choosing something else disarms it. The choice between
  two actions on one target is made with the armed button, or, unarmed,
  with the tile's small chooser (section 1.1, bead `pulp_wars-2yc.60`,
  which replaced "never with a menu on the target").
- **Arming what cannot be taken back.** A Sacrifice removes an own unit for
  good, so it is armed too, although nothing else of the Summoner claims an
  own unit: unarmed, a click on an own unit must go on selecting it
  (section 3.7).
- **Previews at the target.** The exact numbers (damage, heal, cost, HP,
  "Freeze", "Stays Frozen", "Take · 5 HP") come from the engine's public previews and stand
  in the label at the target, as an attack's "Deal 4 · take 2" does. The
  focused or hovered target adds its ghosts, paths and rings.
- **Lethal preview** (bead `pulp_wars-2yc.81`, UI review V9; code
  `src/render/canvas/hp-loss-preview-v7.ts`). An attack whose preview kills
  (`defenderDies`) reads "Deal 3 · KO", with a small pixel skull in front
  of "KO" and the label on the lethal red of the ability labels; the
  "take" part stays only when something still hurts the attacker (a Shock
  Field: "Deal 3 · KO · take 2"). A strike-back that kills the attacker
  (`attackerDies`) adds "Lost" the same way ("Deal 1 · take 5 · Lost"); a
  Shatter keeps "Shatters" with the skull. The HP bars show what each unit
  would lose, from the same preview: a cream segment with loss-red
  diagonal stripes from the HP left to the HP now (the whole fill for a
  kill), a 1 px ink divider where the solid remainder ends, pulsing slowly
  (about 1.2 s; steady under Reduced motion); a bar the look hides at full
  health shows for it. Every attack target shows its own chunk; the
  focused or hovered target (or the only one) adds the attacker's
  strike-back chunk and each splash, Pierce, Sweep and crush victim's. The
  live look's bar on the base sits under the attack label, so the label
  carries the target's bar with its chunk in a row above its text. The
  semantic label adds "The target is knocked out." and "The attacker is
  lost to the strike-back."
- **Among other units** (bead `pulp_wars-36cf`). Where the full label
  would cover another unit, the target shows its outcome in one short line
  inside its own cell, under the same HP bar and on the same red: the skull
  with "KO" ("KO · take 2" when something still hurts), "−7 · take 6", or
  "−2 · Lost" (`attackCompactLabelV7`); between two other targets the line
  breaks in two. Splash, notes ("Advances", "Shield absorbs 3") and the
  word "Deal" are what it leaves out; a friendly-fire warning stays when
  there is room for it. The target under the pointer or the keyboard's
  focus always shows the full label. "Submerged: get adjacent" shortens to
  "Submerged" the same way.
- **Keyboard.** Tab and Shift+Tab on the board step through the targets in
  reading order: an armed ability's targets, or, with nothing armed, the
  units the selection may attack, heal or hatch (plain Move tiles are
  reached with the arrow keys). Enter or Space chooses. Past the last
  target Tab leaves the board for the dock. The cursor description names
  each target without coordinates.
- **Phone.** A tap on a highlighted target chooses it; a tap elsewhere
  selects as usual.
- **Legality.** Every target is an offered command of the engine's public
  query; every number is a public preview. The interface restates no rule.

### 1.1 Tile actions: an icon on every target tile (bead `pulp_wars-2yc.60`)

The user's rule (2026-10-16): whenever an action can be understood as
targeting a specific tile, the tile carries an icon to do it; when several
actions apply to one tile, both icons show and a tap opens a small choice.
The dock's buttons stay as well, so there are two ways to do each action.
Code: `src/render/canvas/tile-actions-v7.ts` (the planner and the audit of
every command kind), `src/render/canvas/tile-action-badges-v7.ts` (the
drawing), `src/render/canvas/board-host-v7.ts` (the tap, Enter, Tab and
the cursor) and `src/render/dom/app-view-v7.ts` (the chooser and the
arming).

- **Which tiles.** With a unit of the player's selected and nothing armed,
  the board shows the unit's Moves and Attacks as before, and every tile
  where one of its targeted commands is offered carries one **badge per
  action**: the Move, a landing, the Attack, a Hatch, a Sugar Toss and a
  Top-Up (the unarmed targets), and each aimed ability whose command is
  offered: Mind Control, Tractor Beam, Beam Down, Bolas, Frost Bolt,
  Stampede, a line role's Freeze, Tunnel, Bomb Run, Assemble, Barricade,
  Sugar Rush (only on tiles the unit could not reach or hit without it),
  Re-bake, Goblin Toss, Break Off, Sacrifice, Seize,
  Summon Imp, Summon Horror and Summon Mass (each its own badge), Channel
  (the summons a cultist can help bind), Anchor,
  Star-fall, the Great Summoning, Proclaim, Switcheroo and Tentacle (a
  Hexer's Ribbit is its Attack since `7r130`, `pulp_wars-n5fa`, and the
  Swallow and Board are Attacks since `7r131`, `pulp_wars-3u8d`: no badge
  of their own). The list is derived from the offered commands: an ability's
  tiles are exactly the targets its armed pick shows (the first step of a
  two-step pick: a Beam Down's passenger, a Summon's helper, a Toss's
  Goblin, a Re-bake's Crumbs, a Break Off's first tile, a Bomb Run's
  target, a Tunnel's destination).
- **What stays in the dock only.** An action on the unit itself, its own
  tile or an area fixed by the rules: Wait, Capture, Promote,
  Pillage, Disband, Fortify, Wail, Raise Dead, Devour, the Wishing Well,
  Kaboom!, Cold Snap, Whirl, Thunder Stomp, Boo!, the Ice Witch's ring,
  Rally and Tend Wounded; and every command of a city,
  a tile or the player. `TILE_ACTION_COMMAND_CLASSES_V7` classes every
  command kind, so a new one fails the type check until it is classed.
- **A lone Move or Attack has no badge.** Its mark alone says what a tap
  does. A tile with a Move or an Attack and another action shows a badge
  for each, Move or Attack first.
- **The selected unit's own tile is never badged**: a tap there goes on
  selecting the tile under it (and the next tap the unit again), even when
  the cycle was reset by the unit's own Move (`pulp_wars-og1r`), so a
  building under an own or allied unit is one tap away in the tile dock.
- **The badge** is a dark disc with the action's glyph (the dock's own
  icon) in cream, rimmed in the colour of the mark its target wears when
  armed (red for a harm, lavender for a help, cream for a place, teal for
  a Move), on the dark casing every mark has. On a tile with a unit or a city
  the badges stand in a column down the tile's right edge from its upper
  right corner, inside the tile, so the unit stays visible;
  on an empty tile they sit in a row across its middle, so a badge is
  never read as its neighbour's. At most three per tile; a fourth action
  makes the third "+N". Badges do not move or pulse.
- **Clutter.** A badge's radius is 15% of a tile's width and never under
  11 CSS px. When more than eight tiles carry badges (a Stargazer's star
  tiles, a Summoner's Tentacle tiles) every badge shrinks to 11.5% and never
  under 9 CSS px (`TILE_ACTION_FULL_SIZE_TILES_V7`, `TILE_ACTION_BADGE_V7`).
  No badge or chooser names a tile or a coordinate.
- **A tap on a badged tile with one action does it** exactly as its board
  pick does: an unarmed target sends its command; an aimed ability is
  armed as its dock button arms it and the tile is then picked, so any
  step it has stays (a Star-fall's or a Great Summoning's mark is chosen
  and waits for Begin, a Stampede's end and a Tunnel's destination are
  chosen and wait for a second pick, a Beam Down's passenger leads to its
  tiles).
- **The chooser.** A tile with several actions, or with an ability's badge
  on another own unit (a tap on an own unit would otherwise select it, and
  a Sacrifice cannot be taken back), opens a small panel beside the tile:
  one row per action with its glyph (rimmed like its badge) and its short
  name, and **Select** for the own unit standing there. It opens with the
  focus on its first row; the arrow keys, Home and End move between rows;
  Enter, Space or a tap chooses; Escape (or a press anywhere else, or
  another selection) closes it and sends nothing. It is a `menu` with
  `menuitem` rows, each with an accessible name. An unarmed help on an own
  unit (a Hatch, a Sugar Toss, a Top-Up) alone keeps its one-tap pick.
- **Keyboard and the cursor.** Tab stops on every badged tile as well as
  the unit targets; Enter there does its one action or opens its chooser.
  The cursor's line names each action of the tile ("Available: Attack:
  Deal 6 · take 0, Freeze: ...").
- **The dock is unchanged.** Every ability keeps its one button; arming it
  hides the badges and narrows the board to that ability's targets, as in
  section 1.
- **Joining a chant** (the Cult redesign, `pulp_wars-mch9.30`,
  [section 13](../product/RULESET_7_CULT_REDESIGN.md#13-interface); built
  by `pulp_wars-mch9.34`): `JOIN_CHANT { unitId, leaderUnitId }` of a
  cultist beside a Stargazer that leads a pending Star-fall puts its badge
  (the candle glyph, "+3") on the Stargazer through the same planner, and
  "a tap joins": its row of `TILE_ABILITIES_V7` is `oneTap` (no chooser
  with Select for it alone, as a Hatch), a chooser only when the
  Stargazer's tile has another action too. The dock shows a "Join the
  chant" button while a join is offered (and no second, generic command
  button). Bead `pulp_wars-mch9.61`: with one Stargazer to chant with the
  button joins at once (no aiming, no confirmation); with several it arms
  the join, every such Stargazer is highlighted, and a tap on one joins
  it. A join is reversible like Wait: the joiner wears the Chanting chip,
  and selecting it again offers its other orders (a Move, an attack, the
  other star's join), any of which takes it out of the chant. Bead `pulp_wars-mch9.43` (U-R2): the badge and the button draw
  the join icon `ICON:ACTION:JOIN_CHANT` (a candle with a plus; a badge
  may name a registered `raster` that it draws in its disc once loaded,
  its glyph standing in until then), and the **live preview**: while the
  badge's tile is hovered or has the keyboard's focus, or the join is armed
  (one Stargazer: its only target), the star's nine tiles show what each
  unit there would take with the joiner ("−9", red where it now dies, the
  warning stripes on the player's own) in place of the labels the star
  wears as it stands (`previewJoinChantV7`; the plan's `focusPreviews`).
- **Summoning** (the Cult redesign, bead `pulp_wars-mch9.44`, U-R3;
  [section 3.8](#38-the-cultists-the-channel-bead-pulp_wars-mch918)): each
  summon is a tile ability of its own (`SUMMON_IMP`, `SUMMON_HORROR`,
  `SUMMON_MASS`) whose badge is its own icon
  (`ICON:ACTION:SUMMON_<DAEMON>`) on the targets of its first pick: the free
  tiles next to the Summoner where the engine offers it, or, for a Horror
  or a Mass with several cultists that could help, those helpers. A tile
  that offers several opens the tile
  chooser, one row per summon with its icon and price ("Summon Imp −2",
  "Summon Horror −4", "Summon Mass −5"). A tile badge column holds three
  badges, so a Summoner's tile with a Move and three summons shows the
  Move, the Imp and "+2"; the chooser lists them all. (A Tentacle shared
  that tile until `7r130`, `pulp_wars-n5fa`: it rises 2 or 3 tiles away.)
- **An aimed ability's badge on another own unit** opens the chooser with
  Select, unless the ability is `oneTap`.

## 2. The highlight vocabulary

Four styles, the same for every faction. Since bead `pulp_wars-2yc.88`
(the user, 2026-10-17: "I want the legal moves be indicated by some sort
of target icon on top of the tile itself, not on the border") **every
mark is drawn inside its own tile**: four corner brackets inset from the
tile's edges, in the language of the Attack frame. No mark touches a tile
edge, so a tile that is not a target never looks like one, even when all
four of its neighbours are (before, the Move mark was a dashed outline on
the tile's edges that merged with its neighbours' into a grid, and a
blocked tile among reachable ones looked reachable). A style is told
apart by its **colour** and by the **weight and furniture** of its
brackets, so it survives colour blindness and the high-contrast setting.
Every mark is stroked twice: a dark casing (`#10131c`, 80%) and the
colour over it, so it reads on Grass, on Snow, on both waters, on the
Undead gloam ground, over composed forest pieces and over mountains (the
marks are drawn above terrain, forests, mountains and units). The marks do
not move, pulse or fade: the reduced-motion still is the mark itself.

| Style      | Meaning                                                    | Mark (inside the tile)                                   | Colour             | Weight (world units, normal / high contrast) |
| ---------- | ---------------------------------------------------------- | -------------------------------------------------------- | ------------------ | -------------------------------------------- |
| **Move**   | A tile the unit goes to                                    | Four light corner brackets                               | teal `#64e6cf`     | 3 / 4.25 (the lightest)                      |
| **Attack** | A unit it harms (an attack or a hostile ability or spell)  | Four heavy corner brackets inside a thin solid frame     | red `#ff655f`      | 4.5 / 5.5 (the heaviest); frame 2 / 3        |
| **Help**   | An own unit it heals, hatches, carries, pulls or casts on  | Four corner brackets with a plus badge on the upper left | lavender `#c49bff` | 4 / 5                                        |
| **Place**  | A tile where something is put (a building, an Egg, a unit) | Four corner brackets with a square pip on each corner    | cream `#ffe7a3`    | 3.5 / 4.5                                    |

The legend of every other kind of target, each a variant of a style:

| Kind                                                                                                                                                                         | Style  | Mark                                                | Colour                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------- | ------------------------- |
| Move, Embark (a Move onto a Port), Escape, Disembark "Land now", a Moon Gun landing                                                                                          | Move   | Light corner brackets                               | teal `#64e6cf`            |
| A machine's Launch, a Hover Pods launch                                                                                                                                      | Move   | Dashed brackets on a whole dark casing              | pale glass blue `#c7e7f5` |
| An Ice Folk Glide, a slide's or a slip's end                                                                                                                                 | Move   | Solid brackets                                      | pale ice `#d6f0ff`        |
| A tile only Glacier's +1 Move reaches                                                                                                                                        | Move   | Dashed brackets on a dark casing, over its hatching | pale ice `#d6f0ff`        |
| A two-step landing ("Move 1, then land")                                                                                                                                     | Move   | Dashed brackets on a dark casing                    | gold `#f4c95d`            |
| A Bat Escape landing                                                                                                                                                         | Move   | Dashed brackets on a dark casing, with its bat      | Undead violet `#c9a6ff`   |
| A chosen Tunnel destination                                                                                                                                                  | Move   | Solid brackets inside a thin solid frame            | teal `#64e6cf`            |
| Another landing of a seated Hammerer                                                                                                                                         | Move   | A small dot                                         | teal `#64e6cf`            |
| Attack (a Swallow and a Board are Attacks), Mind Control, a hostile Tractor Beam, Bolas, Frost Bolt, Seize, Stomp, Proclaim, Crack Ice, a Tesla Tower Zap                    | Attack | Heavy brackets in a thin frame                      | red `#ff655f`             |
| Hatch, Sugar Toss, Top-Up, a passenger to beam or tunnel, a Goblin to toss, an own unit to pull, Sacrifice, Channel, Anchor, joining a chant, free a frozen ship (Crack Ice) | Help   | Brackets with a plus                                | lavender `#c49bff`        |
| Lay Egg, Beam Down tile, Assemble, Barricade, Re-bake, Freeze, a Toss landing, Break Off, a Summon, Star-fall, the Great Summoning, Tentacle                                 | Place  | Brackets with corner pips                           | cream `#ffe7a3`           |
| An area support's recipient (not a target, section 2.1)                                                                                                                      | Help   | A broken ring with a plus                           | lavender `#c49bff`        |
| A tile action badge (section 1.1)                                                                                                                                            | any    | A dark disc rimmed in its target's style colour     | the style's colour        |

- **Move is the lightest.** A unit often has 20 to 40 Move tiles, so its
  brackets are the thinnest and shortest of the four and carry nothing;
  the Attack, Help and Place marks on a few tiles stand out among them.
- **Attack** keeps its red and its brackets; its outline moved from the
  tile's edges to a thin frame just inside them, so two neighbouring
  attack targets never share a line.
- **Help is lavender** (it was the yellow-green `#b6f36a`, which the Cult's
  neon green border sat beside: [CULT.md](../art/factions/CULT.md), caution
  1). Lavender is the colour of a cast spell, apart from every faction
  colour (at least 70 in RGB from each) and from the other three marks. A
  hostile spell (a Frost Bolt, a Mind Control) harms, so it wears the
  Attack red: the colour always says what happens to the target.
- **Place** keeps its cream; its pips sit on the bracket corners.
- **Variants** of the Move mark keep their own colour and dash (each has a
  legend in the dock); a dashed variant's brackets are drawn on a whole
  dark casing, so the pale glass blue of a Launch reads on Shallow Water.
- **Hover and focus.** The target under the pointer or the keyboard's
  cursor is drawn 1.4 times heavier with a soft wash of its colour (20%)
  inside its frame. Nothing pulses, so Reduced motion needs no other
  still.
- **High contrast** draws every mark one step thicker (the table's second
  weight). On a phone's small zoom a bracket stroke never thins below
  1.5 CSS px.
- **Territory borders** stay drawn beside every mark: no mark covers a
  tile edge.
- **Colour blindness.** The four colours stay apart under simulated
  protanopia, deuteranopia and tritanopia (unit-tested), and the weight
  and furniture carry the meaning too.
- **Help screen.** "How to play" shows the four marks with the words Move,
  Attack, Help and Place.
- **Cost.** Each mark is one bracket path stroked twice (plus a frame, a
  disc or four pips) in the existing target pass; the plan computes no
  edge ownership any more ([performance](../architecture/PERFORMANCE.md)).
- Older sections and documents call the Help mark "the Help ring"; a
  pickable target's Help mark is now its brackets with the plus, and only
  an area support's recipient keeps a (broken) ring.

Until bead `pulp_wars-9im` every target was a dashed tile outline in a
colour of its faction (Martian magenta, pale ice, light earth, copper,
steam white, candy pink, cream, mint). Those colours no longer mark
targets. Effect previews that are not targets keep their own looks:
ability areas and their "−3" cells (Wail, Kaboom!, Raise Dead, Devour, a
Cold Snap's or Frost Bolt's reach, a Stampede's line and shoves, a Frost
Giant's Cold Aura, the Beam Down pick-up range, a pull's path, an eruption
ring, a splash ring). The units an area support would help are the
exception: they wear the Help mark in its own weight (section 2.1).

### 2.1 Area support: marked, not picked (bead `pulp_wars-621`)

Some abilities have one button that helps **every** eligible own unit in
reach: Tend Wounded (a Dwarf Engineer's Repair, a Candy Confectioner's
Frosting) and Rally (Frenzy, Berserk, War Drums, Psychic Command). There
is nothing to pick, but the player should see who is helped and by how
much, as with a targeted heal. The Ice Folk have no such ability.

- **The mark** is the Help mark with a **broken ring**: the same lavender,
  the same plus badge, the ring drawn in dashes. Brackets with a plus are a unit to
  pick; a broken ring is a unit the button will help.
- **Heals are marked while the healer is selected** and its button is on
  offer, in every match. Each recipient carries the exact result of the
  engine's public preview at the top of its tile: "+2 HP", "+4 HP" (a
  machine under Repair), "Cure" (Plague, a bite or Frozen is removed), or
  "+2 · Cure". At rest the ring is thin with a small plus, so it sits
  under the unit's Move and Attack marks rather than competing with them.
- **Hovering or focusing the button makes its marks prominent**: the ring
  at a target's full weight with a soft lavender fill. Nothing in the dock
  changes. Leaving or blurring returns them to rest.
- **A Rally is marked only while its button is hovered or focused.** It is
  on offer almost every turn and has no amount to read, so marking it at
  rest would ring half the army whenever a Captain is selected. Its
  recipients (from the engine's own eligibility rule) then show the
  prominent ring without a label, and the heal marks step aside for it.
  An Orc Warboss's **Berserk** (`pulp_wars-w49.36`) has an amount to read:
  each recipient's ring carries "+1 Move", and its radius (the 5 × 5
  square around the Warboss) is outlined in the same lavender.
  On a phone, which has no hover, a Rally is therefore not marked; its
  button and tooltip are unchanged.
- **They are not targets.** A click or tap on a marked unit selects it, as
  on any own unit; Tab does not step through them; the dock lists none of
  them. The one button is the only way to use the ability.
- **While another ability of the unit is aimed** (Assemble, Re-bake) the
  marks step aside with the unit's other previews.

Before this bead the heal recipients were a square teal outline, shown
only in matches with an Undead seat or for an Engineer or a Confectioner.

## 3. Audit of every dock action

Classes: **(a)** already picked on the board before this bead; **(b)** had
one button, portrait or chip per target in the dock, converted by this
bead; **(c)** not targetable (it acts on the selected thing itself, on an
area fixed by the rules, or it opens a screen).

### 3.1 Every unit

| Action                                                              | Class | How it is chosen now                                                 | Style                   |
| ------------------------------------------------------------------- | ----- | -------------------------------------------------------------------- | ----------------------- |
| Move (also Embark: a Move onto a Port; Escape; Launch; Glide)       | (a)   | Unarmed: a highlighted tile                                          | Move                    |
| Attack (melee, ranged, ray, bombs, a Spider)                        | (a)   | Unarmed: a highlighted hostile unit, with its preview                | Attack                  |
| Disembark, and the two-step landing                                 | (a)   | Unarmed: a highlighted shore tile ("Land now", "Move 1, then land")  | Move                    |
| Wait, Capture, Promote, Pillage, Disband (no Recover since `7r131`) | (c)   | One button; acts on the unit or its own tile                         | none                    |
| Build Field Defense (Fortify)                                       | (c)   | One button; the unit's own tile                                      | none                    |
| Rally (Frenzy, Berserk, War Drums, Psychic Command)                 | (c)   | One button; its recipients are marked while it is hovered or focused | Help, broken ring (2.1) |
| Tend Wounded (Repair, Frosting)                                     | (c)   | One button; every recipient is marked with its heal or cure          | Help, broken ring (2.1) |

### 3.2 Faction abilities

| Faction              | Action                         | Class | Before                                                       | Now                                                                                                                                                                                                               | Style                                          |
| -------------------- | ------------------------------ | ----- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Undead               | Raise Dead                     | (c)   | One button                                                   | Unchanged: every Grave in reach rises, previewed "Rise"                                                                                                                                                           | none                                           |
| Undead               | Devour                         | (c)   | One button                                                   | Unchanged: the Grave under the Ghoul                                                                                                                                                                              | none                                           |
| Undead               | Wail                           | (c)   | One button                                                   | Unchanged: the fixed radius, previewed per unit                                                                                                                                                                   | none                                           |
| Goblin               | Kaboom!                        | (c)   | One button, armed and confirmed                              | Unchanged: the blast is the unit's own, previewed on the board                                                                                                                                                    | none                                           |
| Goblin               | Plunder                        | (c)   | No action (a passive rule of captures and kills)             | Unchanged                                                                                                                                                                                                         | none                                           |
| Dinosaur             | Hatch                          | (b)   | One "Hatch" button per adjacent Egg                          | One Hatch button; the Eggs are highlighted unarmed and picked on the board (one Egg: the button hatches it)                                                                                                       | Help                                           |
| Dinosaur             | Lay Egg (city)                 | (a)   | A card per role, then a nest tile on the board               | Unchanged                                                                                                                                                                                                         | Place                                          |
| Dinosaur             | Abandon Egg                    | (c)   | One button on the Egg                                        | Unchanged                                                                                                                                                                                                         | none                                           |
| Dinosaur             | Charge!, Stampede              | (c)   | No action (part of an Attack's preview)                      | Unchanged                                                                                                                                                                                                         | Attack (the attack)                            |
| Martian              | Beam Down: passenger           | (b)   | A portrait button per passenger, and board badges            | The badged units on the board only                                                                                                                                                                                | Help                                           |
| Martian              | Beam Down: tile                | (a)   | A tile on the board                                          | Unchanged                                                                                                                                                                                                         | Place                                          |
| Martian              | Mass Beam Down: passengers     | (b)   | None: the nearest three fresh units went (`pulp_wars-ewpj`)  | Retired with the command (`pulp_wars-eg3k`, 7r146): the Mothership's Beam Down, one unit a beam and three beams a turn, picks its passenger and tile as the Saucer's above; its button reads "Beam Down (2 left)" | Help                                           |
| Martian              | Mass Beam Down: tile           | (a)   | A tile on the board, chosen, then chosen again or confirmed  | Retired with the command (`pulp_wars-eg3k`): see the Beam Down tile above                                                                                                                                         | Place                                          |
| Martian              | Mind Control                   | (b)   | A chip per target, and board targets                         | The board targets only; units that cannot be taken keep their grey reason                                                                                                                                         | Attack                                         |
| Martian              | Tractor Beam                   | (b)   | A chip per target, and board targets                         | The board targets only                                                                                                                                                                                            | Attack; Help for an own unit                   |
| Ice Folk             | Bolas                          | (b)   | A chip per target, and board targets                         | The board targets only                                                                                                                                                                                            | Attack                                         |
| Ice Folk             | Cold Snap                      | (c)   | One "Cast Cold Snap" (it freezes every unit in reach)        | Unchanged; the units it freezes are marked and any of them casts it too                                                                                                                                           | Attack                                         |
| Ice Folk             | Frost Bolt                     | (b)   | No control (a button per command, before `pulp_wars-w49.38`) | One button arms it; each unit within 2 is a board target labelled "Freeze" or "Stays Frozen"                                                                                                                      | Attack                                         |
| Ice Folk             | Stampede                       | (a)   | No control (a button per command, before `pulp_wars-w49.38`) | One button arms it; each open end of a line is a board target; the focused or chosen end previews the line, hits, shoves and stop; the chosen end is charged by choosing it again or with "Charge"                | Attack                                         |
| Ice Folk             | Cold Aura                      | (c)   | No action (part of the Frost Giant's Move)                   | A Move tile next to enemies reads "Freezes 2"; focused, each enemy it freezes is marked "Freeze"                                                                                                                  | Move (the Move)                                |
| Ice Folk             | Blizzard, Rockfall             | (c)   | No action (a passive aura; part of an Attack)                | Unchanged                                                                                                                                                                                                         | none                                           |
| Ice Folk             | Freeze (a line role)           | (a)   | No control (the frozen sea had no interface)                 | One button arms it; the tile to freeze toward is picked on the board (section 3.5)                                                                                                                                | Place                                          |
| Ice Folk             | Freeze (Ice Witch)             | (c)   | No control                                                   | One button casts her ring (a touch arms it first); its tiles are marked (section 3.5)                                                                                                                             | none (an area preview)                         |
| Any but the Ice Folk | Crack Ice (`pulp_wars-5ti.27`) | (a)   | No control (bar-only in the engine bead)                     | One button arms it; each ice tile it may break is a board target labelled "Break" or "Crack · 1 more breaks it" (section 3.5)                                                                                     | Attack; Help over an own or allied frozen ship |
| Dwarf                | Tunnel: passenger              | (b)   | A portrait button per Hammerer and "Alone"                   | The badged Hammerers on the board; the dock shows who rides and one "Alone" toggle                                                                                                                                | Help                                           |
| Dwarf                | Tunnel: destination            | (a)   | A tile on the board, chosen then confirmed                   | Unchanged                                                                                                                                                                                                         | Move                                           |
| Dwarf                | Bomb Run: target               | (b)   | A button per target, and board targets                       | The board targets only                                                                                                                                                                                            | Attack                                         |
| Dwarf                | Bomb Run: landing              | (a)   | A tile on the board                                          | Unchanged                                                                                                                                                                                                         | Move                                           |
| Dwarf                | Assemble                       | (a)   | A tile on the board                                          | Unchanged                                                                                                                                                                                                         | Place                                          |
| Dwarf                | Repair                         | (c)   | The Engineer's Tend Wounded button                           | The button is unchanged; the Repair recipients are marked (2.1), Barricades it mends too                                                                                                                          | Help, broken ring                              |
| Dwarf                | Whirl                          | (c)   | A generic button (`pulp_wars-w49.33`)                        | Since `pulp_wars-befg` the Whirligig's attack: each enemy next to it is an attack target; the eight tiles round it are shaded and every other unit it hits is marked, an own one as "Yours −8" with a warning     | Attack                                         |
| Dwarf                | Barricade                      | (a)   | A generic button per tile                                    | One button arms it; the tile is picked on the board                                                                                                                                                               | Place                                          |
| Any                  | Attack a Barricade             | (a)   | A generic button per attacker and Barricade                  | An attack target on the Barricade's tile, with the damage and what is left                                                                                                                                        | Attack                                         |
| Candy                | Sugar Rush                     | (a)   | One button arms it; a tile or an attack on the board         | Unchanged                                                                                                                                                                                                         | Move, Attack                                   |
| Candy                | Re-bake                        | (b)   | A portrait button per Crumbs tile, and board targets         | The Crumbs tiles on the board only, each with the unit's ghost, price and HP                                                                                                                                      | Place                                          |
| Candy                | Sugar Toss                     | (b)   | A portrait button per healable unit, and board targets       | The healable units are highlighted unarmed beside the Gunner's Moves and Attacks; the button narrows to them                                                                                                      | Help                                           |
| Candy                | Frosting                       | (c)   | The Confectioner's Tend Wounded button                       | The button is unchanged; the Frosting recipients are marked (2.1)                                                                                                                                                 | Help, broken ring                              |
| Cult                 | Sacrifice                      | (b)   | A generic button per victim (`pulp_wars-mch9.4`)             | One Sacrifice button arms it; each own unit it may offer is a board target labelled with its Favour (section 3.7)                                                                                                 | Help                                           |
| Cult                 | Seize                          | (b)   | A generic button per victim (`pulp_wars-mch9.4`)             | One Seize button arms it; each broken, held enemy is a board target labelled with its Favour; the others beside the Summoner keep a grey reason (section 3.7)                                                     | Attack                                         |
| Cult                 | Offering (city)                | (c)   | A generic button in the city panel                           | The selected city's button, with the Favour it pays and the population it costs; nothing on the map is targeted                                                                                                   | none                                           |

### 3.3 Cities, tiles, ships and curiosities

| Action                                                                                             | Class | How it is chosen                                                                                       |
| -------------------------------------------------------------------------------------------------- | ----- | ------------------------------------------------------------------------------------------------------ |
| Train a unit; Land Grant; choose a city reward                                                     | (c)   | The selected city's cards; nothing on the map is targeted                                              |
| Train a ship                                                                                       | (c)   | The selected Port or Shipyard tile's cards; the ship appears on that tile                              |
| Harvest, Hunt, Fish, Gather Pearls; every Build; Clear, Replant, Cultivate, Blast, Road, Redevelop | (a)   | The tile is selected on the board first; its dock offers what that tile can do                         |
| Build a Monument                                                                                   | (a)   | The tile is selected on the board first; one button per earned achievement (which Monument, not where) |
| Research prompt                                                                                    | (c)   | Opens the technology screen                                                                            |
| Ships: Move, Attack, Disembark                                                                     | (a)   | As for every unit                                                                                      |
| Ships: Board (Seamanship)                                                                          | (a)   | The ship's Attack on a ship it may board captures it; its mark says so (section 3.4, `7r131`)          |
| Fountain of Youth, Shrine, Sunken Wreck, Spider's lair                                             | (c)   | No action: a unit moves onto or next to it                                                             |
| Gold Claim, Lost Expedition                                                                        | (c)   | No action: a unit's Move onto it, labelled "Stake" or "Find" (section 3.10)                            |
| Tesla Tower Zap, Moon Gun Fire                                                                     | (b)   | One button arms it; the target or landing is picked on the board (section 3.10)                        |
| Giant Spider                                                                                       | (a)   | An ordinary attack target                                                                              |

No action of class (b) remains. The tile actions are of class (a) by
selection: the player points at the tile before the dock offers anything,
so no highlight style is involved. The Monument buttons choose **which**
Monument stands on the selected tile, which is not a target on the map.

### 3.4 Board, the Bow Ram and the Submarine (bead `pulp_wars-5ti.7`)

The naval branch
([rules](../product/RULESET_7_CURRENT.md#14-naval-rules))
adds one capture and three previews. Code:
`src/render/naval-presentation-v7.ts` (the words),
`src/render/canvas/naval-board-plan-v7.ts` (the plan) and
`src/render/canvas/naval-canvas-v7.ts` (the two ship markers).

- **Board is the Attack** (since `7r131`, `pulp_wars-3u8d`; a Board button
  armed a separate pick before). A ship with Seamanship next to an enemy
  ship at or below its boarding line captures it by attacking it, so the
  tile has one meaning and needs no button. Unarmed, the selected ship
  shows its Moves and Attacks as always; an Attack that boards
  (`queryAttackBoardsV7`) is labelled **"Board: captures the ship"** with
  the note "It becomes yours with N HP" (the exact `hpAfter` of
  `previewBoardV7`) instead of the exchange preview. A click, a tap or
  Enter sends the `ATTACK`.
- **What tells a capture from an attack.** The label ("Board: captures the
  ship" where an attack reads "Deal N · take N") and the
  **grappling-hook badge** every ship at or below its boarding line wears
  on the board, for both sides and at all times (`stats.boardableAt`), so
  a prize is seen before the ship is selected. Its dock shows the chip
  "Boardable".
- **The Bow Ram** is part of an Attack's preview, like a Charge!, a
  Knockback or a Bounce: the note "Bow Ram +1" and "Shoves back" or "Shove
  blocked" (the public preview's `ram` and `push`), and, on the focused or
  only target, the Knockback's arrow to the tile behind the target (a
  cross when blocked). The hit reuses the Charge! star flash, and the
  shove the Knockback's slide and puff.
- **A torpedo** is an ordinary Attack whose preview reads "take 0" and the
  note "No strike-back" (in a match with an Undead seat the note is that
  match's "No retaliation", once). Only targets afloat are offered, so a
  unit on the shore next to a Submarine is not marked.
- **A submerged Submarine** wears two wave lines over its hull and a
  periscope badge, for both sides, and its dock the chip "Submerged". It
  is an Attack target only for a unit next to it (the engine offers no
  other attack); while a unit that could still attack is selected, a
  hostile Submarine inside its range but two or more tiles away wears the
  grey mark "Submerged: get adjacent" instead of an Attack mark.
- **Names.** The boats' ram is displayed as **Bow Ram** (the Goblin Scrap
  Buggy's Overrun has been displayed as "Ram" since revision 17); the rule
  ID stays `RAM`. Shorecraft's note is "Units embark at active Ports",
  since "Board" now names the capture.

### 3.5 The frozen sea: Freeze, Crack Ice, the slide, Icebound (beads `pulp_wars-5ti.7`, `pulp_wars-5ti.27`)

The Ice Folk
([rules](../product/RULESET_7_CURRENT.md#2116-the-frozen-sea))
freeze the sea instead of sailing it. Code:
`src/render/frozen-sea-presentation-v7.ts` (the words),
`src/render/canvas/frozen-sea-board-plan-v7.ts` (the plan) and
`src/render/canvas/frozen-sea-canvas-v7.ts` (ice cells, cracks, the slide
arrow, the icebound marker).

The frozen sea redesign (bead `pulp_wars-5ti.27`,
[RULESET_7_ICE_REDESIGN.md section 4.1](../product/RULESET_7_ICE_REDESIGN.md#41-board-and-dock))
made the ice permanent: no countdown is shown anywhere, and every other
faction may crack it.

- **Freeze of a line role is armed.** A tile next to the unit may be both
  a Move and a Freeze (foreign or cracked ice), so Freeze follows the
  arming rule: **one Freeze button** (a frozen wave). Armed, each tile the
  engine offers a `FREEZE` on is a target in the **Place** style, labelled
  with the exact outcome of `previewFreezeV7`: **"Ice 2"** (the tiles that
  freeze), **"Ice 2 · takes 1"** (another player's ice that becomes the
  unit owner's), **"Ice 2 · mends 1"** (the owner's cracked thick ice
  made whole) and **"Ice 1 · Icebound"** (a ship locked in). The owner's
  sound ice is passed over, so a Freeze that changes nothing is never
  offered. The far tile of each line is tinted with a dashed cream edge
  (it is frozen too, and is not picked), and a ship a line would lock in
  reads "Icebound" (the target's note counts them). A click, a tap or
  Enter freezes; Escape, Cancel or another selection disarms; Tab steps
  through the tiles. The aiming panel holds the "?" and Cancel only.
- **Crack Ice** (every ground unit and ship of another faction; never the
  Ice Folk, and since `7r132` never a walker or flyer, which walk on ice)
  has **one button** with the ice-pick icon
  (`ICON:ACTION:CRACK_ICE`) while ice it may break lies next to the unit.
  Armed, each tile the engine offers a `CRACK_ICE` on is a target in the
  **Attack** style (red: it harms the owner's work), labelled from
  `previewCrackIceV7`: **"Break"** (plain ice, or thick ice already
  cracked) or **"Crack · 1 more breaks it"** (Glacier's thick ice, first
  crack). A tile that holds an own or allied frozen ship wears the
  **Help** style instead (lavender, the colour of what it does to the
  ship): **"Free the ship"**, or "Crack · 1 more frees it" on thick ice.
  Unarmed, each such tile carries the Crack Ice badge (section 1.1), alone:
  since `7r132` (`pulp_wars-y242`) no Move of the unit reaches ice, so the
  tile never needs the chooser (a Move and a Crack shared it before). The
  panel holds the "?" (the rule in one sentence) and Cancel; Escape steps
  out. Disabled, the button gives the first failing rule: "Frozen: it
  cannot act this turn", "Already acted this turn", "It moved this turn"
  (a role that cannot act after moving), "A unit stands on that ice",
  "Built on: Pillage it instead". A unit with no such ice beside it has no
  button, and an icebound ship keeps its one disabled "Sail" button. A
  crack flashes across the tile (a white flash, a zigzag crack, two
  chips); a break then drifts apart into floes; both play
  `special.ice-crack`. The notice says "The ice broke" or "The ice
  cracked" (": the ship floats free" when it freed one), and is a toast
  when it was the viewer's ice or ship.
- **The ice's looks.** Plain ice is the cut sheet; Glacier's thick ice
  wears the snow dusting; cracked thick ice adds dark crack lines. The
  ice chip's tooltip says what ice is, "Thick: two Cracks break it." or
  "Cracked: one more Crack breaks it.", and Black Ice for its owner.
- **Buildings on ice** (the Ice Folk's own ice) stand on a code-drawn
  packed-snow pad (an ellipse `#eef4f7` with a `#b9c9d3` rim, its
  north-east side a shade darker) so they sit on the sheet; the Fishing
  Hole is cut in its own slab and has none. The Ice Folk Port and
  Shipyard are named and drawn as the **Ice Harbour** (a round ice-block
  boathouse with a pennant, a sled and a fish rack) and the **Great
  Harbour** (a bigger ice hall with a crystal on the ridge and fur
  banners).
- **The Ice Witch's Freeze is not aimed.** It always freezes her ring, so
  there is nothing to pick: her one Freeze button casts it. The tiles it
  would turn to ice are marked while she is selected (the same tint and
  dashed cream edge, quiet), and lifted, with the outcome's label on her
  tile, while the button is hovered or focused. They are an area preview,
  not targets, like an area support's recipients (section 2.1): a click on
  one does what its own mark says. **A touch arms it first**
  (`pulp_wars-5ti.10`): a finger has no hover, so a tap on the button lifts
  the ring, labels the outcome on her tile and opens the aiming panel with
  "Freeze" and Cancel (and the "?"); "Freeze" casts, Cancel or Escape
  steps back. A mouse or a key casts at once, having seen the same on
  hover or focus. The press is told apart by its pointer type, not by the
  width of the screen.
- **Reasons.** When no `FREEZE` is offered, a unit with the ability that
  stands next to water shows the button disabled with the first failing
  row of the rules: "Needs Rime", "Frozen: it cannot act this turn", "Already acted this
  turn", "Deep Water needs Pack Ice" or "No water here can freeze". A unit
  with no water beside it has no Freeze button.
- **The slide is part of a Move.** The engine offers a sliding unit only
  the tiles a Move can end on, so its destinations are ordinary Move
  targets. A destination reached by a slide is outlined in the pale ice of
  a Glide tile and draws an **arrow** from the tile the unit steps from,
  across the ice, to the tile it stops on (once per slide, at full weight
  on the focused destination; its casing is never thinner than 8 canvas
  pixels, 10 at full weight); the dock's legend reads "Slide: it stops
  where the ice ends". The path is the command's own. A unit that does not
  slide (the Sabretooth, a walker, a flyer) has plain Moves.
- **No slip** (since `7r132`, `pulp_wars-y242`: only the Ice Folk walk on
  ice). A ground unit of another faction is offered no Move onto ice, so
  it has no ice Move mark and no legend ("Ice: your Move ends here" and its
  Black Ice variant are gone); its ice tiles carry the Crack Ice badge. A
  Move that stops at the edge of ice the unit did not know of is announced
  ("Ice: the Move stopped at its edge"). The ice chip's tooltip and Help
  say who goes onto ice: Ice Folk units and units that fly or stride.
- **An icebound ship** is no target of its owner's: the engine offers it
  no Move, Attack or Board. It wears the pack ice at its hull's foot and a
  pill with the crush it takes next ("−3", "Sinks"; never drawn smaller
  than at a camera zoom of 0.8, held to its tile's right edge); its dock has the
  chips "Icebound" and "−3 HP" (whose turn, in the tooltip) and, for its
  owner, one disabled "Sail" button with the reason. Board's own reason
  for an icebound boarder is in section 3.4.

### 3.6 The giants' signatures (bead `pulp_wars-w49.32`)

Each faction's giant has one signature
([rules](../product/RULESET_7_CURRENT.md#111-the-giants-signatures)).
Four of them are commands, and each gets **one button** in the dock that
arms an aiming panel. The other four are part of an Attack or a Move, so
they have no button and appear in that target's preview. Code:
`src/render/giant-presentation-v7.ts` (the words) and
`src/render/canvas/giant-board-plan-v7.ts` (the targets).

| Faction  | Signature      | Class | How it is chosen                                                                                                                                                                                                                                                 | Style                       |
| -------- | -------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| Human    | Crushing Shove | (c)   | Part of the Juggernaut's Attack: the preview reads "Crush 3" or "Crush 3 · 3 behind", or "Push or crush 3" when the tile behind is in fog; the unit behind takes a "−3" mark                                                                                     | Attack (the attack)         |
| Undead   | Swallow        | (a)   | The Abomination's Attack (`7r131`; one Swallow button before): each enemy it can swallow is an Attack target labelled "Swallow · N turns" with the note "Will be swallowed whole"; the cursor names it, its HP and when it is digested                           | Attack                      |
| Goblin   | Goblin Toss    | (b)   | One Toss button; the Goblins next to the Troll are targets badged "Throw" (one Goblin: skipped), then the landing tiles, the focused one with the Goblin's Kaboom! area previewed                                                                                | Help, then Place            |
| Dinosaur | Thunder Stomp  | (c)   | One Stomp button opens a panel with its confirmation ("Stomp"); the 3 x 3 area is drawn, each enemy hit is a target with its "−4" (any of them, or the confirmation, stomps) and each Field Defense reads "Smash"; the panel's summary counts the hits and kills | Attack, and an area preview |
| Martian  | Overstride     | (c)   | Part of the Colossus's Move: a Move through enemies reads "Trample −3" and marks each trampled unit                                                                                                                                                              | Move                        |
| Ice Folk | Glacial Smash  | (c)   | Part of the Frost Giant's Attack on a Frozen unit: the preview adds "Glacial Smash"                                                                                                                                                                              | Attack (the attack)         |
| Dwarf    | Siege Hammer   | (c)   | Part of the Titan's Attack: "Siege Hammer: no fortification", and "Tears down the Walls" on a walled city centre; the Breach note is not shown                                                                                                                   | Attack (the attack)         |
| Candy    | Break Off      | (b)   | One Break Off button; the free tiles next to the Giant are targets, the first pick is labelled "Gingerbread Man", then the second tile is picked; the panel's summary gives the HP before and after                                                              | Place                       |

The aiming panel holds the "?" (the instruction), Stomp's confirmation
where it applies, Back for a two-step pick (Toss and Break Off: back to
the first step) and Cancel. Escape steps back the same way, then disarms.
A button that cannot be used is shown disabled with the first failing
rule: "Already acted this turn", "It moved this turn" (Stomp), "Its belly
is full", "No enemy of 12 HP or less next to it", "No Goblin next to it",
"Needs more than 10 HP", "It has no home city", "Not at sea", and the
like. While a panel is open the unit card hides its signature line, so
the panel fits a phone.

### 3.7 The Cultists: Sacrifice, Seize, Offering (bead `pulp_wars-mch9.17`)

The Summoner's two offerings
([rules](../product/RULESET_7_CULTISTS.md#5-sacrifice)) each have **one
button** whatever the number of victims. Code:
`src/render/cult-presentation-v7.ts` (the words) and
`src/render/canvas/cult-board-plan-v7.ts` (the targets and the grey
reasons).

- **Both are armed.** A broken enemy next to the Summoner may also be
  attacked, so Seize follows the arming rule. A Sacrifice's victims are own
  units, which nothing else of the Summoner claims, but a Sacrifice cannot
  be taken back and a click on an own unit must go on selecting it, so it
  is armed as well. Unarmed, the Summoner shows its Moves and Attacks as
  always.
- **Sacrifice** (a candle): armed, each own unit the engine offers a
  `SACRIFICE` on wears the **Help** ring, labelled with the Favour it pays,
  the unit's value: **"+12 Favour"**. The cursor reads "Sacrifice this Thing
  in the Cellar: +12 Favour. It is gone for good." Near the cap of 30 (the
  Cult redesign, bead `pulp_wars-mch9.42`) the label says what is lost above
  it: **"+12 (7 lost)"**, and the cursor "+12 Favour (7 lost)".
- **Seize** (a hook): armed, each enemy the engine offers a `SEIZE` on wears
  the **Attack** mark, labelled with twice its value: **"+18 Favour"** (or
  **"+18 (13 lost)"** near the cap). The cursor names the cultist that holds
  it down ("Your Initiate holds it down").
- **A click, a tap or Enter** on a victim sends the command; Escape, Cancel
  or another selection disarms and sends nothing; Tab steps through the
  victims. The aiming panel holds the "?" and Cancel only.
- **Reasons on the board.** While Seize is armed, a hostile unit next to
  the Summoner that cannot be taken keeps a grey mark with the engine's
  rejection (`seizeRejectionV7`): "Above 5 HP", "Nobody holds it" or
  "Cannot be Seized" (a giant, a two-slot unit, a neutral, an Undead or a
  construct). While Sacrifice is armed, an own unit next to it that may not
  be offered reads "Plagued", "Bitten" or "Mind-controlled"
  (`sacrificeRejectionV7`).
- **Reasons on the button.** With nothing offered, a Summoner that has a
  candidate next to it shows the button disabled with one reason: "Already
  acted this turn", "A second cultist must stand next to the enemy", "No
  enemy next to it is at 5 HP or less", "This enemy cannot be Seized", "A
  Plagued or Bitten unit cannot be Sacrificed", "A mind-controlled unit
  cannot be Sacrificed", "It must be on land". With no own unit (for
  Sacrifice) or no enemy (for Seize) next to it, the button is not shown.
- **The Offering** is not targeted: it is a button of the selected city's
  panel, with two chips, the Favour it pays (a candle, "+6", on the Cult's
  mint) and the population it costs ("-2" with the population icon, in the
  loss colour), as a building's button shows its price. Near the cap a third
  chip between them says what is lost ("3 lost", in the loss colour).
- **Icons.** The buttons ask for `ICON:ACTION:SACRIFICE`, `ICON:ACTION:SEIZE`
  and `ICON:ACTION:OFFERING`, and the Favour chips for
  `ICON:HUD:CULT:FAVOUR`. Until the art registers them (and in the LEGACY set
  and the classic look) they show code glyphs: a candle for Sacrifice, the
  Offering and Favour, the grappling hook for Seize.

### 3.8 The Cultists: the channel (bead `pulp_wars-mch9.18`)

The channel actions, Summon, Channel, Anchor and Boo!
([rules](../product/RULESET_7_CURRENT.md#264-daemons-and-summon), sections
26.4 to 26.6 and 26.11; Behold! had a button until it became the warden's
aura), each
have **one button** on their unit, whatever the number of tiles, daemons or
cultists. Code: `src/render/cult-channel-presentation-v7.ts` (the words),
`src/render/canvas/cult-channel-board-plan-v7.ts` (the targets and what is
always drawn), `src/render/canvas/cult-channel-canvas-v7.ts` (the drawing)
and `src/render/canvas/cult-effects-v7.ts` (the cues).

| Action  | Unit          | Class | How it is chosen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Style            |
| ------- | ------------- | ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| Summon  | Summoner      | (b)   | One Summon button, with no price on it (the Cult redesign, bead `pulp_wars-mch9.44`). It opens a chooser of three tiles in the aiming panel (Imp, Horror, Mass), each with its price and, for the Horror and the Mass, a "+1" cultist chip for the helper; a summon that cannot be called is a blocked tile with its reason under it. Chosen, a Horror or a Mass first has the cultists that may help wear the Help ring badged "Helper" (one cultist: skipped), then the free tiles next to the Summoner are Place marks; the Imp goes straight to its tiles. Back and Escape step from the tiles to the helper and then to the chooser | Help, then Place |
| Channel | every cultist | (b)   | One Channel button. With **one** daemon in reach it casts at once: the button carries the daemon's strands after ("2 / 1") and the board marks that daemon with the broken Help ring. With two or more it arms: the tiles within 3 are outlined in the lodge's green and each daemon in reach wears the Help ring labelled with its strands after against its Control ("2 / 3"); the cursor says "It stays bound" or "Still short". An Unbound daemon that is not Furious is a target too ("Bind this Horror ... It is yours again"; alone in reach, the button reads "Bind")                                                            | Help             |
| Anchor  | Thing         | (b)   | One Anchor button. Armed, each channeller next to the Thing wears the Help ring labelled with its daemon's strands after the grip ("3 / 1")                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Help             |
| Boo!    | Horror        | (c)   | One Boo! button opens a panel with its confirmation ("Boo!") and a summary ("2 jump · 1 stays · 1 strand breaks"). An arrow runs from each scared unit to the tile it jumps to; a unit that cannot jump has a barred stub and "Stays", an unknown jump a dashed arrow and "?"                                                                                                                                                                                                                                                                                                                                                            | An area preview  |

- **All but Boo! are armed** (a Channel only with two or more daemons in
  reach: with one there is nothing to pick). Behold! has no button since
  the Cult redesign (`pulp_wars-mch9.33`): the warden's idol always stands,
  and its ring is drawn below. A daemon and a channeller are own units,
  which a click selects, and a Summon's tiles are tiles the Summoner could
  move to, so each follows the arming rule. Escape, Cancel or another
  selection disarms and sends nothing; Tab steps through the targets.
- **A strand a Boo! would break** is labelled "Strand breaks" on its cultist
  with the warning stripes of friendly fire, whoever's cultist it is.
- **The shield wall in a shot's preview** (bead `pulp_wars-mch9.43`): an
  Attack mark on a unit the warden's idol covers, from two or more tiles,
  reads the halved damage ("Deal 3 · take 0") with the note "Idol: half
  damage" (the Blizzard's form), and its cursor line adds "An Idol Bearer
  beside the target halves this shot." The target wears the small idol
  already; the public preview's `idolHalved` decides it. A unit's cursor
  line also reads its "Shielded" or "Awestruck" chip in one sentence.
- **Reasons on the button.** Without an offered command the button is shown
  disabled with the engine's first failing rule: "Already acted this turn",
  "It must be on land", "Needs 2 Favour", "No free tile next to it", "It
  channels already", "No daemon within 3 tiles", "The daemon is Furious
  this turn", "It grips a cultist already", "No channelling cultist next
  to it", "Nobody next to it to scare". The Summon button is disabled only
  when no summon can be called, with the Imp's reason; inside its chooser
  each blocked summon shows its own ("Needs Gibbering Masses", "A cultist
  that has not acted must stand next to it", "Needs 5 Favour", "No free
  tile next to it"). A cultist with no daemon of its seat in sight has no
  Channel button, and a Thing has no Anchor button while its seat channels
  nothing.
- **Swarm and Drag in the previews** (bead `pulp_wars-mch9.44`). An Imp
  attack the defender cannot answer (`noRetaliationReason` `SWARMED`)
  reads "Swarmed: no strike back", and its cursor line says why. A unit a
  Gibbering Mass drags shows "Dragged" on its own tile while selected with
  a Move on offer, each of its one-tile Moves reads "Dragged: only one
  tile" in the cursor line, and its card has a "Dragged" chip in the loss
  colour.
- **Icons.** The buttons draw `ICON:ACTION:SUMMON`, `CHANNEL`, `ANCHOR`
  and `BOO` (`ICON:ACTION:BEHOLD` was retired with its button, bead
  `pulp_wars-mch9.42`), the summon chooser and the tile badges
  `ICON:ACTION:SUMMON_IMP`, `SUMMON_HORROR` and `SUMMON_MASS`, the control
  chips `ICON:ACTION:BROOD`, `DOORSTEP` and `DRAG` (bead
  `pulp_wars-mch9.44`), the chips `ICON:STATUS:CANDLELIT`, `WARDED`, `UNBOUND`
  and `FURIOUS`, the board the Candlelit, Unbound and Furious marks, and the
  cues `EFFECT:SUMMON_POP`, `STRAND_SNAP`, `BOO` and `UNBOUND`
  ([the Cult's art](../art/factions/CULT.md)). In the LEGACY set and the
  classic look, and while a raster loads, each is drawn in code. On the
  board the candle keeps its dark halo under the raster, so the cream wax
  and the small green flame read on Grass and on Snow.

**Always on the board, for every player** (nothing is selected or aimed;
none of it is a target, and none of it moves). A unit's HP bar is drawn
over all of it, as over every other status mark (bead `pulp_wars-2yc.71`):

| What             | Drawn as                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A strand         | A green chain from the channeller to its daemon, over the pieces: a dark casing, dark green, lit links, a cream bead at each end. Out of reach (it counts for nothing) it is red and parted in the middle                                                                                                                                                                                                                                                                                                                                                                                                     |
| Candlelit        | A lit candle on a dark disc at the unit's upper left: every channeller, and a Thing that grips one                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Control          | A row of pips under the daemon, just above its HP bar, so both show (bead `pulp_wars-2yc.71`): one slot per strand it needs, lit when held, hollow and red when missing; strands past its Control are small pips after the row. Short of its Control, the row is rimmed red with a cracked collar                                                                                                                                                                                                                                                                                                             |
| Brood            | A short straight green link with three cream beads from the channelled Imp to each Imp its Brood holds; their pips are lit and their control chip reads "Brood" with the Brood icon (bead `pulp_wars-mch9.44`)                                                                                                                                                                                                                                                                                                                                                                                                |
| Doorstep         | A small house for the lit pip of a Gibbering Mass its Doorstep holds; its control chip reads "Doorstep" with the Doorstep icon (bead `pulp_wars-mch9.44`)                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Drag             | A thin teal ring on a faint dark wash round the eight tiles of every visible Gibbering Mass, bound or Unbound (`DRAG_RING`, bead `pulp_wars-mch9.44`)                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Anchor           | A teal tentacle from the Thing that loops round the gripped cultist's feet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Behold!          | A solid chalk ring on a dark casing round the Idol Bearer's nine tiles while its idol stands (always, unless a status puts it down; bead `pulp_wars-mch9.43`), and on each own unit its shield wall covers a small idol (`ICON:STATUS:WARDED`) on a dark disc at the unit's lower left, with the chip "Shielded"                                                                                                                                                                                                                                                                                              |
| Unbound, Furious | The Unbound sprite and name ("Unbound Horror"; the Imp and the Mass have their own Unbound looks), a broken collar at its upper right, steam over it while Furious, and an eye on the unit it goes for; the same eye for a bound daemon short of its Control ("if it broke now"), from the engine's `previewRampageV7`. The Hunting line of a loose daemon's card names the reason of the step that chose its target ("…after this round: the nearest unit in reach"; bead `pulp_wars-mch9.44`). While the viewer holds strands to an Unbound daemon, its pips show the binding (hollow in cream, no red rim) |

The marks keep a dark casing under their colour, so the green reads on
Grass, the cream on Snow, and both on the Cult's moor and on water. A dozen
strands cost one link and one mark each: about 0.1 ms of a 1.2 ms still
frame, measured on a hand-built board
(`scripts/browser-cult-review-v7.ts --only=cost`).

**End Turn.** With a daemon of the player's short of its Control, End Turn
(the button or `E`) first asks once, in a small dialog over a scrim: "The
Horror will be Unbound." (or "2 daemons will be Unbound."), the count the
pips show ("0 / 1"), and two answers, **Back** (the default, also Escape)
and **End turn**. It is a confirmation, not a protection. The Cult
redesign (bead `pulp_wars-mch9.42`): the same dialog asks when the next
Start Turn cannot feed a bound Herald, counting the trickle the player's
channelling Summoners will pay first: "The Herald will go hungry and break
loose." with its "Hunger 2" chip (both sentences when both apply).

### 3.9 The Cultists: rituals, hexes and tricks (bead `pulp_wars-mch9.19`)

The two rites, the Herald's Proclaim and the two tricks Switcheroo and
the Tentacle
([rules](../product/RULESET_7_CURRENT.md#267-rituals), sections 26.7 to
26.10 and 26.12; Pick Me! went with the Chosen, and Ribbit's button with
its command at `7r130`, `pulp_wars-n5fa`: the Hexer's Attack frogs, and
its attack preview says "Ribbit: target becomes a frog") each have **one button** on their unit, whatever the number of
tiles, cities or units. Code: `src/render/cult-ritual-presentation-v7.ts`
(the words), `src/render/canvas/cult-ritual-board-plan-v7.ts` (the targets
and what is always drawn), `src/render/canvas/cult-ritual-canvas-v7.ts`
(the drawing) and `src/render/canvas/cult-trick-effects-v7.ts` (the cues).

| Action          | Unit      | Class | How it is chosen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Style                                       |
| --------------- | --------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| Star-fall       | Stargazer | (b)   | One button. Armed, every tile the star may fall on is a Place mark; the star begins alone (the Cult redesign, bead `pulp_wars-mch9.34`), so nobody is labelled to chant. The first pick of a tile previews it: its nine tiles on a warning tint, each unit there with what it takes ("−6", red when it dies, the warning stripes on the player's own), and in the dock "6 damage · 3 units · 1 of yours" with **Begin**. Picking the same tile again begins it; cultists then join with Join the chant ([section 1.1](#11-tile-actions-an-icon-on-every-target-tile-bead-pulp_wars-2yc60)) | Place, then one confirmation                |
| Great Summoning | Summoner  | (b)   | One button with its price ("−18" and the Favour candle). Armed, the tiles next to the Summoner are Place marks; a tile whose unit would be consumed is labelled with the Favour ("+18 Favour"), one whose unit would stop the Herald "Blocks"; the player's own chanters read "Chants" alone until one's tile is the chosen mark (bead `pulp_wars-mch9.24`). The first pick previews it ("4 chanters · 5 / 3 · consumes +18 Favour") with **Begin**                                                                                                                                        | Place, then one confirmation                |
| Proclaim        | Herald    | (b)   | One button. Armed, each enemy city within 3 wears the Attack mark on its center, labelled "Kneel!". A city that kneels already keeps "Cowed" in grey                                                                                                                                                                                                                                                                                                                                                                                                                                       | Attack                                      |
| Switcheroo      | Familiar  | (b)   | One button. Armed, every tile 2 to 4 away is outlined in the chalk's cream (`TRICK_RANGE`, bead `pulp_wars-mch9.43`; a ring with an inner edge since `7r130`, `pulp_wars-n5fa`: never a neighbour) and each unit 2 to 4 away it may swap with is labelled "Swap": the Help ring on an own unit, the Attack mark on an enemy. The focused target shows both units faintly beside each other's tile and two bowed arrows between the tiles                                                                                                                                                   | Help or Attack, by the target (`highlight`) |
| Tentacle        | Summoner  | (b)   | One button. Armed, each free tile 2 or 3 away (never beside the Summoner since `7r130`) is a Place mark; the focused tile marks the unit the Tentacle slaps at once ("Slapped", the warning stripes on the player's own)                                                                                                                                                                                                                                                                                                                                                                   | Place                                       |

- **All are armed, even with one target** (Pick Me! went with the Chosen,
  bead `pulp_wars-mch9.31`). A rite cannot be
  taken back and a star hurts friends; a Proclaim and a Tentacle are
  hostile; a Switcheroo's own unit is selected by a click and its
  enemy attacked. Escape, Cancel or another selection disarms and sends
  nothing; Tab steps through the targets, the arrow keys walk a star's
  tiles, Enter picks.
- **A rite is chosen, then begun** (the Stampede's and the Tunnel's
  rule): the first pick moves the mark and previews it, the same tile
  again or the dock's **Begin** sends `BEGIN_RITUAL`; another tile moves
  the mark and Escape returns to choosing (the panel holds Begin and
  Cancel only, so its row fits a 320 px phone). On a touch screen, where nothing hovers, this is
  where the player reads whom the star hits before it is called.
- **Reasons on the button.** "Already acted this turn", "It must be on
  land", "It must not have moved this turn", "Needs 3 cultists beside it
  that have not acted",
  "Needs 18 Favour", "No tile next to it for the Herald", "No attack left
  this turn", "No enemy city within 3 tiles", "The city is Cowed already",
  "Spent: ready again next turn", "Nobody 2 to 4 tiles away to swap
  with", "Its Tentacle is still up", "No free tile 2 or 3 tiles away",
  and, for a frogged
  cultist, "A frog can only hop". A Summoner with fewer than three robed
  cultists beside it has no Great Summoning button, and a Familiar without
  the technology no Switcheroo.
- **Icons.** The buttons draw `ICON:ACTION:STARFALL`, `GREAT_SUMMONING`,
  `PROCLAIM`, `SWITCHEROO` and `TENTACLE` (`RIBBIT` stays registered for
  the frog's cue), the chips
  `ICON:STATUS:CANDLELIT`, `FROG` and `GRABBED`, the board the
  frog's sprite `UNIT:CULT:FROG` (and `PORTRAIT:CULT:FROG` on the badge of a frog at sea,
  bead `pulp_wars-mch9.26`) and the two rites' icons on their leaders (the Cowed
  banner's shutters are drawn in code at every size, bead
  `pulp_wars-mch9.24`: the raster did not read at the banner's 13 to 20 px), and the cues their `EFFECT:*` sprites
  ([the Cult's art](../art/factions/CULT.md)). In the classic look, and
  while a raster loads, each is drawn in code.

**Always on the board, for every player** (none of it is a target):

| What            | Drawn as                                                                                                                                                                                                                                                                                                                                                                                                    |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A ritual        | A chalk ring on the ground under the leader (double) and under each chanter, a candle over each, and the rite's badge on the leader (a star, or the lodge's eye)                                                                                                                                                                                                                                            |
| Its marked tile | A chalk sign on the ground (an eight-pointed star, or the eye, in a circle) and, at the tile's upper right, the countdown: a dark dial with its ring and the turns left (always 1)                                                                                                                                                                                                                          |
| A star's path   | Its nine tiles outlined on a warning tint, and each unit there labelled with what it takes as the board stands ("−9", red when it dies; the warning stripes on the viewer's own units)                                                                                                                                                                                                                      |
| The Herald's    | The unit on the mark labelled with the Favour it is consumed for, or "Blocks" in grey                                                                                                                                                                                                                                                                                                                       |
| Cowed           | An indigo banner over the city: two closed cream shutters with louvre slits, drawn in code, and "KNEEL!"; the city's panel adds "Status: Cowed"                                                                                                                                                                                                                                                             |
| A frog          | The unit is drawn as a frog on its own base, with a small round badge of what it was on the frog's lower left (bead `pulp_wars-mch9.26`); its card shows the frog, the badge, "Frog" over the unit's name, Defense 0.5, Move 1 and no Attack                                                                                                                                                                |
| Awestruck       | A red dashed tether from each enemy beside a standing idol to the Idol Bearer it may only attack (the "ME!" bubble went with Pick Me!, bead `pulp_wars-mch9.42`), and the chip "Awestruck" on its card (not on a frog). Bead `pulp_wars-mch9.43`: while its owner selects it, the Idol Bearer is its only Attack mark and every other unit in its reach keeps a grey mark "Awestruck: only the Idol Bearer" |
| A Tentacle      | Three pips under it (just above its HP bar), lit for the neutral turns it has left, a teal arm that coils once round the unit it holds, and the daemons' eye on the unit it slaps next as the board stands (the weakest beside it; bead `pulp_wars-mch9.24`)                                                                                                                                                |

The cursor reads each in one sentence: the mark ("Star-fall lands here at
the start of Player 2's next turn: 9 damage to every unit on the nine
tiles: 3 units there now, 1 would die. Disrupt its circle and nothing
happens"), a tile beside it ("In a star's path: 9 damage ..."), a Cowed
city and each chip of the unit on the tile.

### 3.10 Map curiosities, round 3 (bead `pulp_wars-737.20`)

The Tesla Tower's Zap and the Moon Gun's Fire are commands of the unit
standing on the curiosity
([rules](../product/RULESET_7_CURRENT.md#round-3-the-tesla-tower-the-moon-gun-the-gold-claim-and-the-lost-expedition)).
Each gets **one button** in the dock that arms an aiming panel; a Zap
target is a unit the unit might also attack, and a landing a tile it might
also move to, so neither is ever a generic per-command button (a loaded
Gun offers up to 120 landings). The Gold Claim and the Lost Expedition
have no action: an ordinary Move onto them is labelled. Code:
`src/render/curiosity-presentation-v7.ts` (the words) and
`src/render/canvas/curiosity-board-plan-v7.ts` (the targets).

| Curiosity       | Action | Class | How it is chosen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Style  |
| --------------- | ------ | ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| Tesla Tower     | Zap    | (b)   | One Zap button; each hostile unit within 2 of the Tower is a target labelled with the exact damage of the first hit, "Zap −16" (or "Zap −3 · KO" with the skull when it dies; "· Shield −2" when a Shield takes part of it; the HP bar shows the HP lost), and the Tower's range is outlined; the cursor says it cannot strike back. The chain lightning (`pulp_wars-737.22`): a focused target with a unit next to it notes "then jumps: 8 · 4 · 2 · 1" (random, so no exact numbers), shades each unit next to it lightly (dashed white; the viewer's own or an ally's in the friendly-fire yellow with the hazard band), and shows the warning "May hit your own" when a jump can reach the viewer's side through the visible units | Attack |
| Moon Gun        | Fire   | (b)   | One Fire button (only while the Gun is loaded); every legal landing within 5 is a Move mark and the Gun's range is outlined. A landing in a visible enemy's reach or on a neutral monster's provoke tiles carries the threat marker (the provoked corner badge), not a label; the cursor says "In enemy reach"                                                                                                                                                                                                                                                                                                                                                                                                                         | Move   |
| Gold Claim      | Stake  | (c)   | No button: the Move that ends on a Claim the unit's owner would stake is labelled "Stake", and its cursor says it pays 2 Coins each turn                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Move   |
| Lost Expedition | Find   | (c)   | No button: the Move that ends on an unfound Expedition is labelled "Find", and its cursor says the next technology costs nothing                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | Move   |

The aiming panel holds the action's icon and name, its "?" and Cancel;
Escape disarms. The review of the first pass replaced a Moon Gun
landing's "In enemy reach" label box by the threat marker: beside an
enemy the row of labels covered the landings themselves. Selecting the
Tower or the Gun tile outlines its range, and its dock carries its state
line ("Loaded" or "Reloading"; the Claim's owner and Coins left; who
holds the Expedition's notes).

## 4. The aiming panel

While an ability is armed the dock shows its aiming panel in place of the
actions: the ability's icon and name, a `?` whose tooltip holds the
instruction, the ability's one toggle or confirmation where it has one
("Alone" and "Tunnel", "Cast Cold Snap"), Back and Cancel. It holds at most
five buttons whatever the number of targets, and none named after a
target. `data-board-targets` on the panel carries the number of targets
for tools; it is never read out.

## 5. Tests that hold the rule

- Tile actions (section 1.1, scenes in `tests/fixtures/v7-tile-actions-ui.ts`):
  `tests/unit/tile-actions-v7.test.ts` (every command kind classed, every
  aimed kind mapped to an ability with an icon and a dock button, the
  planner's one action and several, the bar-only actions left out, the
  own unit's Select, the compact limit, the join-the-chant shape, and the
  Knight, Hexer, Yeti, Witch, Brain and Stargazer scenes),
  `tests/unit/tile-action-badges-render-v7.test.ts` (where the badges
  stand, their sizes, "+N", their rims, no coordinate),
  `tests/integration/ruleset7-tile-actions-dom.test.ts` (tap → action,
  tap → chooser → action, Escape and a press elsewhere, a rite's
  confirmation kept, Select, the dock's button still arming) and
  `tests/integration/ruleset7-tile-actions-canvas.test.ts` (the real host:
  the badges drawn, a tap and Enter handed to the app, Tab, the cursor).
  The phone review (`scripts/browser-phone-review-v7.ts`) captures the
  `tile-actions-*` scenes.
- `tests/unit/target-highlight-render-v7.test.ts`: the vocabulary (one
  style per family, four shapes, the colour-blindness distances, the Help
  lavender apart from every faction colour, the drawing of each mark
  inside its tile and clear of its edges, high contrast, the hovered or
  focused weight, the least phone width) and the style of every family's
  targets on the UI fixtures, including a healer with Move, Attack and Help
  marks at once, and a Raider (`tests/fixtures/v7-move-targets-ui.ts`)
  whose reach has a Shallow Water tile and an own Guard in it: those tiles
  carry no mark, each drawn mark is in its own colour on its own tile.
- `tests/unit/board-renderer-v7.test.ts`: two neighbouring Move targets
  draw only inside their own tiles, and a territory border beside a mark
  stays drawn.
- The board targeting review (`scripts/browser-board-targeting-review-v7.ts`)
  captures every style at desktop and phone widths, each with an enlarged
  crop round the selected unit, including the Raider's holes in normal
  and high contrast and with a focused target, and a Martian Launch.
- `tests/integration/ruleset7-no-coordinates-dom.test.ts`: the generic
  guard. Its sweep selects every unit and aims every ability on every
  faction fixture and fails when an aiming panel holds more than its fixed
  controls, or when any dock button is named after a unit standing on a
  highlighted target.
- The faction DOM tests (`ruleset7-martian-dom`, `-ice-folk-dom`,
  `-dwarf-dom`, `-candy-dom`, `-dinosaur-dom`): arm, the targets of the
  right style, a board pick sends the offered command, Escape disarms, no
  list in the dock.
- Map curiosities round 3 (section 3.10):
  `tests/integration/ruleset7-curiosities-round3-dom.test.ts` (one Zap and
  one Fire button, their targets and landings on the board, a pick sends
  the offered command, Cancel and Escape, Stake and Find labels) and
  `tests/unit/target-highlight-render-v7.test.ts` (Zap in the Attack
  style, a landing in the Move style); the review
  `npm run review:ruleset7-curiosities-round3-ui` captures them.
- `tests/integration/ruleset7-dinosaur-canvas.test.ts`: the keyboard path
  on the real board host (Tab through unarmed and armed targets, Enter).
- The browser smoke (`scripts/browser-smoke-v7.ts` and
  `scripts/browser-smoke-v7-candy.ts`) picks the Beam Down passenger, the
  Mind Control target, the Bolas target, the Sugar Toss target and the
  Re-bake tile on the board.
- `tests/unit/area-support-render-v7.test.ts` and
  `tests/integration/ruleset7-area-support-dom.test.ts` (section 2.1): on
  a scene per faction (`tests/fixtures/v7-area-support-ui.ts`), every heal
  recipient is marked with the public preview's amount, quiet at rest and
  prominent while the button is hovered or focused; a Rally is marked only
  then; no mark is a map target; the dock keeps one button and lists no
  recipient; a click on a marked unit selects it.
- `tests/unit/naval-presentation-render-v7.test.ts`,
  `tests/integration/ruleset7-naval-dom.test.ts` and
  `tests/integration/ruleset7-naval-canvas.test.ts` (section 3.4, scenes in
  `tests/fixtures/v7-naval-ui.ts`): Board with two prizes (one button, the
  exact "Take · N HP", a board pick sends the offered command, Escape and
  Cancel disarm, Tab and Enter on the real board host, the grey reasons),
  the Bow Ram preview with a shove and a blocked shove, the Submarine's
  markers, offering and reason, the torpedo preview, and the Harbours
  numbers. The naval browser smoke (`scripts/browser-naval-smoke-v7.ts`)
  arms Board, picks the prize on the board at desktop and phone widths,
  rams, and reads the Submerged chip.
- `tests/unit/frozen-sea-presentation-render-v7.test.ts`,
  `tests/integration/ruleset7-frozen-sea-dom.test.ts` and
  `tests/integration/ruleset7-naval-canvas.test.ts` (section 3.5, scenes in
  `tests/fixtures/v7-frozen-sea-ui.ts`): a line role's Freeze (one button,
  the exact "Ice N" label, the far tile, a board pick sends the offered
  command, Escape and Cancel disarm, Tab and Enter on the real board
  host, the reasons), the Witch's ring (quiet, prominent on focus, cast on
  press, Deep Water only with Pack Ice), the slide and its arrow, the
  Sabretooth's plain Moves, no Move onto ice for another faction's ground
  unit (`7r132`; the slip before), an icebound ship's chips, reason and
  crush, the melting stages and permanent ice. The guard test sweeps five
  frozen-sea scenes. The naval browser smoke mounts the fixture app in
  the CHIBI look, arms Freeze and picks its tile on the board at desktop
  and phone widths, casts the Witch's ring, slides a Sled across a bridge
  to the far shore, and reads an icebound ship's crush.
- `tests/unit/ruleset7-giants-presentation.test.ts` and
  `tests/integration/ruleset7-giants-dom.test.ts` (section 3.6, scenes in
  `tests/fixtures/v7-giants-ui.ts`): the four picks and their families,
  labels and summaries, the reasons, the Crush, Siege Hammer, Glacial
  Smash and Trample preview text, a board pick sends the offered command,
  Back, Escape and Cancel, the swallowed victim's chip, the city's Walls
  and the reward line. The guard test sweeps the giants' scenes too.
  `scripts/browser-giants-review-v7.ts` (dev server only) captures each
  signature's button, aiming panel and preview at desktop and phone
  widths.
- `tests/unit/cult-interface-presentation-v7.test.ts`,
  `tests/integration/ruleset7-cult-favour-dom.test.ts` and
  `tests/integration/ruleset7-cult-favour-flight-dom.test.ts` (section 3.7,
  scenes in `tests/fixtures/v7-cult-ui.ts`): one button per offering, the
  exact "+N Favour" at each victim, the Help and Attack styles, the grey
  reasons and the buttons' reasons, a board pick sends the offered command,
  Escape and Cancel disarm, the Favour chip, the leaderboard, the
  Offering's chips, the candles' flight and the notices. The Cult
  redesign (bead `pulp_wars-mch9.42`):
  `tests/unit/cult-favour-cap-presentation-v7.test.ts` and
  `tests/integration/ruleset7-cult-favour-cap-dom.test.ts` hold the chip's
  "n / 30", full and Hunger tooltip, the lost part of each preview, the
  banked candles and the "N lost" puff, the trickle's candles from the
  Summoners that paid, the Herald's "Hunger 2" chip, the hungry End Turn
  question and the Unbound-by-Hunger notice. The guard test sweeps four
  Cult scenes (Favour near the cap and a hungry Herald among them). `scripts/browser-cult-review-v7.ts` (dev
  server only) captures them at 1440, 390 and 320 px wide and records that
  nothing overflows.
- `tests/unit/cult-channel-presentation-v7.test.ts` and
  `tests/integration/ruleset7-cult-channel-dom.test.ts` (section 3.8, scenes
  in `tests/fixtures/v7-cult-ui.ts`): the strands, candles, pips, grip and
  idol ring of a lodge at work, for its player and for a rival; a slack
  strand; the pips of every count; each aimed action (one button, the
  targets and their labels, a board pick sends the offered command, Back,
  Escape and Cancel), the standing idol's ring and Boo!'s jumps; every reason; the
  card's chips; the End Turn question and its two answers; the Unbound,
  Furious and eye marks on a hand-changed view; and the cue each event
  plays. The guard test sweeps four channel scenes.
  `scripts/browser-cult-review-v7.ts` captures them at 1440, 390 and 320 px
  wide, the strands on Grass, water and Snow, every mark on four grounds,
  the cues, and the cost of a frame.
- `tests/unit/cult-ritual-presentation-v7.test.ts` and
  `tests/integration/ruleset7-cult-ritual-dom.test.ts` (section 3.9, scenes
  in `tests/fixtures/v7-cult-ui.ts`): each rite chosen, previewed, stepped
  back and begun (on the board and from the dock), its marks under way for
  its seat and for a rival, the Great Summoning's labels and price, every
  reason, Proclaim and the Cowed city's banner and panel line, the Herald's
  attack pips, the Hexer's frogging shot and the frog's real numbers,
  Switcheroo's styles and ghosts, the Tentacle's tiles and slap, the
  victim's chips, an Unbound Herald's
  binding pips, the notices of both seats, the cue each event plays (a
  star falls after two turns ended by hand), and the drawing of each mark.
  The guard test sweeps ten scenes of rituals, hexes and tricks.
  `scripts/browser-cult-review-v7.ts` captures them at 1440, 390 and 320 px
  wide, every mark on four grounds, and the cues.
- `scripts/browser-board-targeting-review-v7.ts` (dev server only)
  captures every style on the faction fixtures, on Grass, Snow, a Forest,
  Mountains and the Undead ground, at desktop and phone widths, the area
  support marks at rest and with their button focused, and the Help
  legend (`--only=<name-prefix>` keeps a part of the captures):
  `npx tsx scripts/browser-board-targeting-review-v7.ts http://localhost:6173/ --output-dir=<new-dir>`.
- The faction reviews `scripts/browser-martian-review-v7.ts`,
  `scripts/browser-dwarf-review-v7.ts` and
  `scripts/browser-balance-ui-review-v7.ts` read an aimed ability's
  targets from the board (the aiming panel's `data-board-targets` and each
  target's cursor description, stepped with Tab) and pick on the board.
