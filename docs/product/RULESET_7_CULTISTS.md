# Ruleset 7: the Cultists of the Ancient Ones (spec)

**Status:** **folded into [Ruleset 7: current rules](RULESET_7_CURRENT.md)
(kept as the design record)** by `pulp_wars-mch9.21` at
`pulp-wars-poc-7r78`: the current rules describe the running nine-faction
game, with the Cultists in their
[section 26](RULESET_7_CURRENT.md#26-cultist-faction-rules), their roster in
[section 11](RULESET_7_CURRENT.md#11-unit-roster), and their technology in
[section 6.2](RULESET_7_CURRENT.md#62-technology-tree), and win wherever
this document differs; [section 22](#22-fold-notes-pulp_wars-mch921) here
lists where the build differs from this text. Read this document for why a
rule is what it is, not for what the rule is.

**Since 2026-10-16 the Cult plays as redesigned**
([the Cult redesign](RULESET_7_CULT_REDESIGN.md), approved by the user and
built by `pulp_wars-mch9.31` to `mch9.47`, identities `7r85` to `7r91`):
the summons are the army and the robed cultists 7-HP casters; the Caller
and the Chosen are retired (Martyr and Pick Me! with them); the Imp and the
Gibbering Mass join the Horror and the Herald; Favour is capped at 30 and a
bound Herald eats 2 a turn; Star-fall is cast alone and joined; the Idol
Bearer's Behold! is a lasting aura; Switcheroo reaches 4; and every daemon
advances after a kill. Where this document's rules, numbers, and roster
differ, **[section 23](#23-the-cult-redesign-folded-pulp_wars-mch947)** gives
the Cult as it now plays and which sections it replaces; the rest of the
text is the original design, kept as history.

It is the final design spec for the ninth faction, validated on paper (bead
`pulp_wars-mch9.2`, epic `pulp_wars-mch9`, 2026-10-09; the first draft was
bead `pulp_wars-mch9.1`). No game was played or simulated to write it or to
build it. **Every step is built:**

- **the engine**, in six steps (E1 to E6, `pulp_wars-mch9.3` to `mch9.8`,
  identities `pulp-wars-poc-7r71` to `7r78`): the registration; Favour with
  Sacrifice, Seize, Offering, and Martyr; the channel (Summon and the
  Horror, Channel and the strands, the disruption rule, the Start Turn
  check, Behold!, Anchor, and Boo!); Unbound (the rampage, Furious, Bind
  again, a bound daemon's kills as Favour); rituals and the Herald
  (Star-fall, the Great Summoning, Ravage, Unstoppable, Proclaim and the
  Cowed city); and hexes and tricks (Ribbit and the frog, Switcheroo, the
  Tentacle and Grab, Pick Me!, Pamphlets, and the lab `LAB_CULT_MID`), with
  the choices of each step in [section 21](#21-implementation-notes);
- **the Normal AI** (A1 to A4, `pulp_wars-mch9.9` to `mch9.12`), as built
  in sections [15.6](#156-as-built-a1-the-cult-seat-on-the-army-policy-pulp_wars-mch99)
  to [15.9](#159-as-built-a4-every-seat-against-the-cult-pulp_wars-mch912)
  and in
  [Normal AI, the Cult seat](../architecture/NORMAL_AI.md#the-cult-seat);
- **the art** ([the Cult's art direction](../art/factions/CULT.md)) and
  **the interface** (U1 to U3, `pulp_wars-mch9.17` to `mch9.19`), as built
  in [section 14.3](#143-how-it-reads-on-the-board-without-text), with the
  faction offered in the setup screen and nine seats (U4,
  `pulp_wars-mch9.20`).

It replaced
[the Cult proposal](RULESET_7_CULT_PROPOSAL.md) of 2026-10-06 (bead
`pulp_wars-2yc.25`), which stays as design history; where the two
disagree, this document is the design. It was written as an overlay over
[Ruleset 7: current rules](RULESET_7_CURRENT.md). Every number was a first
guess; the engine steps re-ran the quoted combat results through the
engine's combat preview ([section 21](#21-implementation-notes)), and no
number has been tuned since. A [variance rule](#2-the-variance-rules) still
forbids some changes. The user's
answers of 2026-10-09 to the first draft's questions are applied
throughout ([section 20](#20-decisions-and-open-questions)).

**What to read:** the [one-page summary](#one-page-summary), the
[variance rules](#2-the-variance-rules) (section 2), the
[wacky abilities at a glance](#44-the-wacky-abilities-at-a-glance)
(section 4.4), the [validation](#17-validation) (section 17), what it
[changed](#18-what-validation-changed) (section 18), and the
[implementation beads](#19-implementation-beads) (section 19).

## One-page summary

(The original design's summary. The Cult as it now plays, after the
redesign of 2026-10-16, is summed up in
[section 23](#23-the-cult-redesign-folded-pulp_wars-mch947).)

**The faction.** A secret lodge of pulp-magazine cultists in pointed
hoods who bargain with things from beyond the stars. Faction ID `CULT`,
shown as **Cultists**; the full name is the Cultists of the Ancient Ones.
Their own people are cheap and frail. Their strength is borrowed, and it
is enormous.

**Five pillars** (the user's four ideas of 2026-10-09, and the fifth that
governs them):

1. **Daemons they cannot always control.** A **Horror** needs one cultist
   channelling it every turn; the **Herald**, the greater daemon, needs
   three. A daemon whose upkeep fails at the start of the Cult's turn is
   **Unbound**: it belongs to nobody, attacks the nearest unit, friend or
   foe, at once and after every round, and cannot be bound again until
   the Cult's next turn.
2. **Human sacrifice.** A Summoner **Sacrifices** an own unit, or
   **Seizes** a broken enemy held down by a second cultist. Cities make an
   **Offering** of their own population.
3. **Rituals that need several cultists.** Summoning a Horror takes two
   cultists; **Star-fall** takes a Stargazer and its chanters; **the Great
   Summoning** of the Herald takes a Summoner and three chanters for a
   whole enemy turn.
4. **One special economic mechanic on the shared spine: Favour.** Coins,
   villages, cities, buildings, levels, and the reward ladder are
   unchanged. Sacrifices, Seizures, Offerings, Martyrs, and the kills of
   bound daemons give **Favour**, a public, uncapped pool that pays for
   every summoning.
5. **Bold and high variance, by rule.** The Herald is far above every
   unit in the game (60 HP, Attack 7, two attacks a turn, ignores
   fortification, no area attack). Nothing caps Favour, the number of
   daemons, or the damage of a failure. The only fairness rule is that the
   counterplay is always on the board: **kill or disrupt the
   channellers**. Any Hit Point a channeller loses, and any freeze or
   other status an enemy puts on it, breaks its hold.

**The roster, each with a wacky trick:** Initiate (line; **Pamphlets**),
Idol Bearer (defender; **Behold!**), Familiar (fast; **Switcheroo**),
Hexer (ranged; **Ribbit**), Summoner (support; **Sacrifice, Seize,
Summon**), Stargazer (siege; **Star-fall**), Caller (breakthrough;
**Tentacle**), the Chosen (heavy line; **Pick Me!** and Martyr), and the
reward giant, the Thing in the Cellar (**Anchor**). Summoned, never
trained: the Horror (**Boo!**), the Herald (**Proclaim**), and the wild
Tentacle (**Grab**).

**Who beats it:** anything that reaches the channellers: Marksmen,
Catapults, Raiders, Knights riding through a circle, bombs, Plague, Wail,
Freeze, Whirl, Thump, pulls, and pushes; or an army that goes round the
Herald and takes the Cult's cities. **What it beats:** everything, for as
long as the channel holds. **The swing:** a Cult that keeps its Herald
bound rolls an opponent over in a few turns; a Cult whose channellers are
shot watches its Herald eat its own army for a whole round.

**Review axes at a glance:**

| Axis                  | The Cult's answer                                                                                                                                  |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Crowd control         | Star-fall (a 3 × 3 explosion of 5 + 1 per chanter); Boo! scatters a crowd; Tentacles grab and slap whoever is weakest; the Herald's two attacks    |
| Fortifications        | Star-fall ignores Walls, Field Defense, and Dig In and destroys Field Defense and Barricades; the Herald ignores them; Proclaim stops a retraining |
| Long-range attackers  | Ribbit frogs a Catapult or Marksman at range 2; a Tentacle rises next to it within 3 of a Move-2 Caller; Switcheroo pulls it into the circle       |
| Unique abilities      | Channel and Unbound; Favour; Sacrifice, Seize, Offering; rituals; one wacky trick on every unit and summon (section 4.4)                           |
| Balance against Human | Unit for unit the cultists are a little weaker and cheaper; the daemons are deliberately far stronger, paid in Favour and upkeep (section 10)      |
| Thematic fit          | Every name and effect is lodge-and-tentacle pulp: hoods, pamphlets, candles, chanting circles, a star chart, a herald from the stars               |

## The brief

The user's direction, from the comments on `pulp_wars-mch9.1` and the
epic `pulp_wars-mch9` (authoritative):

- **2026-10-06** (the proposal's brief): demon summoning, magic, blood
  sacrifice, rituals that need more than one unit, wacky spells,
  uncontrollable summons that wreak havoc among friend and foe,
  controllable summons that get out of control when the summoner is
  killed or distracted.
- **2026-10-09, pillars:** daemons they cannot always control; human
  sacrifice as a resource or a cost (own units, captured or enemy units,
  population); rituals that need several cultists; idiosyncratic
  economics.
- **2026-10-09, be bold:** "A greater daemon must be truly overpowered, far
  above any other unit"; balanced by an upkeep of control ("it needs 3
  cultists casting control spells at it every turn, or it goes berserk"),
  not by stat dampeners; snowballs and spectacular failures are accepted;
  **no soft caps, pity timers, catch-up rules, or nerfs**; balance is a
  fairness check only (counterplay must exist); state these as design
  rules so later balance passes do not tune the variance away.
- **2026-10-09, economy:** keep the shared economy spine (Coins, villages,
  cities, buildings, city levels, the reward ladder) and add **one** special
  Cult economic mechanic.
- **2026-10-09, answers to the first draft:** Favour, yes; any HP loss, or
  being Frozen and the like, breaks a strand; no area attack for the
  Herald; "Sacrifice" and "Seize" are fine; nine-player games are allowed;
  **wacky abilities on every unit, summons included**; before
  implementing, think hard and validate the design conceptually and
  qualitatively, not by playing: early and late game means, not wiped
  out by the first enemy Fighter, can take cities, no cheese that makes
  them unbeatable even by overwhelming forces, every tech branch useful,
  realistic means of winning and a real chance of losing (perfect balance
  is not required); a sensible baseline Normal AI from judgement and the
  lessons of the other factions, not tuned by simulation; implement after
  all other queued work; the root makes all the decisions.

The standing memories `cultist-faction-user-2026-10-09-high-variance` and
`cultists-user-2026-10-09-favour-any-hp` repeat these rules for every
later session.

### What changed from the proposal

| The proposal (2026-10-06)                                     | This spec                                                                                               | Why                                       |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| One Summoner holds one Horror on a three-tile leash           | **Channel:** a daemon needs as many channelling cultists every turn as its Control (Horror 1, Herald 3) | The user's own example of upkeep          |
| Hurt Summoner: Unruly for a turn; dead Summoner: Loose        | One rule: a channeller that loses HP, is moved, gets an enemy status, or is taken is disrupted          | One rule to learn, every faction can hit  |
| A Loose Horror fades after four rampages                      | An Unbound daemon never fades; it is killed or bound again, never in the turn it broke                  | No pity timers                            |
| The Visitor: an uncontrolled monster from the Great Summoning | **The Herald:** the truly overpowered greater daemon, bound by three channellers                        | "Truly overpowered", "held by upkeep"     |
| Volunteer, own Initiates only, "never for value"              | **Sacrifice** any own unit, **Seize** broken enemies, **Offering** of population; all give Favour       | Sacrifice is central                      |
| No resource of its own; Favour only as a fallback             | **Favour** is the faction's one economic mechanic, uncapped and public                                  | The user asked for one                    |
| Rain of Fish (+2 population, once a level)                    | Cut; the Offering goes the other way (population into Favour)                                           | Only one economic mechanic                |
| Snack Time heals a Horror                                     | Cut: no daemon ever heals; the Horror's trick is **Boo!**                                               | Daemons are spent, not kept               |
| Ribbit: a frog keeps its Defense                              | A frog has Defense 0.5 and no fortification, and may be Seized once at half HP                          | Distinct from the Ice Folk Freeze         |
| Ward: wild things ignore the Idol Bearer's neighbours         | **Behold!**: an action; its neighbours keep their strand when hurt, until the Idol Bearer is disrupted  | Protects the upkeep, not from the failure |
| Warding Chalk (chanters fortified)                            | Warding Circles: the Idol Bearer and Behold!                                                            | Behold! carries it                        |
| Thing in the Cellar: Push; breaks loose if its city falls     | Thing in the Cellar: **Anchor**, grips one channeller beside it, whose strand counts three              | A giant signature, tied to the faction    |
| "Sacrifice" appears nowhere the player reads                  | The button says **Sacrifice**; the show stays bloodless                                                 | The user's word                           |

Kept from the proposal: the lodge tone, the Initiate, Familiar, Hexer,
Idol Bearer, Summoner, Stargazer, and Caller, Star-fall, Switcheroo, the
Tentacle, the public ritual frame, the colour, the looks, the sounds, the
theme music, and the per-faction counter table, all revised below.

## 1. Identity

### 1.1 In a paragraph

Humans are sustain, the Undead attrition, the Goblins a reckless horde,
the Dinosaurs few, big, and growing, the Martians a mobile invasion, the
Ice Folk the things from the peaks, the Dwarves heavy and built to last,
the Candy a sugar rush. The Cultists are **a terrible bargain**. Their
robed people are worth little in a fight; what they buy with them is
worth more than anything on the board. Playing the Cult feels like
holding a burning rope: every turn you count your channellers, guess
which of them the enemy can reach, and decide whether to feed the
Ancient Ones one more Initiate. Playing against it feels like a heist
with a tiger in the vault: never fight the tiger; find the three people
holding its chain and hit any one of them.

### 1.2 How it differs from each faction

| Faction  | Its signature                                      | Why the Cult is not that                                                                                                                                                                               |
| -------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Human    | Sustain, Field Defense, Overrun                    | No healer, no Field Defense, no Overrun. Its daemons never heal.                                                                                                                                       |
| Undead   | Turns the dead into its units (Graves, Infect)     | **Overlap: death becomes power.** The Undead get a unit from a corpse; the Cult gets a number (Favour) from a living victim it kills on purpose. Nothing the Cult summons comes from a death.          |
| Goblin   | Kaboom, death blasts, Berserk, Plunder             | **Overlap: kills pay.** Plunder pays Coins for any kill; Favour comes only from a bound daemon's kill or a Seizure, and buys only daemons. The word "berserk" is the Goblins' (the Cult says Unbound). |
| Dinosaur | Eggs and growth                                    | A summon is instant or one turn, made of live participants, and is never a unit that grows.                                                                                                            |
| Martian  | Mind Control takes your unit while the Brain lives | **Overlap: control.** The Brain controls an **enemy** and loses it back to its owner; the Cult controls its **own** daemon and loses it to nobody. The Cult never takes an enemy unit.                 |
| Ice Folk | Freeze, Shatter, Snow                              | **Overlap: a disabled enemy.** A Frozen unit keeps its Defense and cannot move; a frog can hop but has Defense 0.5 and no fortification. One unit, every second turn.                                  |
| Dwarf    | Reliable machines, repair, tunnels, Barricades     | Cult power is unreliable by design and cannot be repaired. Star-fall destroys Barricades.                                                                                                              |
| Candy    | Sugar Rush and the Crash; Crumbs; Splat            | Nothing of the Cult is re-made; no burst of speed.                                                                                                                                                     |

**The Undead and the Martians, spelled out:**

- **Undead: attrition and raising the dead.** The Undead win slowly: every
  death near them, either side's, becomes an Undead unit (a Grave, Raise
  Dead, Infect, a Bitten rising), and Plague grinds. The Cult does not
  convert, raise, or grind. Its deaths are **chosen and immediate** (a
  Sacrifice, a Seizure) and their product is Favour, which becomes a
  daemon only through a ritual. A Sacrifice or Seizure is a removal and
  leaves no Grave ([section 13](#13-interactions)), so the two factions
  never feed each other's mechanic by accident. Only living units can be
  Seized, so Undead units are never Cult victims.
- **Martians: mind control.** Mind Control is a weapon against the enemy's
  units; the Channel is an upkeep on the Cult's own. When a Brain dies its
  thrall goes home; when a channel fails the daemon goes nowhere and bites
  the nearest unit. Summoned daemons are immune to Mind Control, and a
  Brain that takes a channeller breaks its strand, which is the Martians'
  best answer to a Herald.

## 2. The variance rules

These are **design rules of the faction**, binding on every later
balance, tuning, and AI pass (the user, 2026-10-09; memory
`cultist-faction-user-2026-10-09-high-variance`). A balance bead that
wants to break one asks the user first.

1. **The Herald is truly overpowered.** No other unit, giants included,
   comes near it in a straight fight. Its HP, Attack, Defense, Move, two
   attacks, and fortification-ignoring are never lowered to bring it
   nearer to a giant. (It has no area attack, by the user's decision.)
2. **Control is the price.** The daemons are paid for by Favour and by the
   channel upkeep, never by stat dampeners. The Control numbers (Horror 1,
   Herald 3) may be raised only by the user.
3. **No caps.** No cap on Favour, on Favour per turn, on daemons per seat,
   on summons per turn, or on the Favour of one Seizure. (A Caller's one
   Tentacle at a time, a Thing's one grip, and a Hexer's cooldown are the
   shape of a spell, not caps on the economy.)
4. **No failure protection.** A broken ritual refunds nothing. An Unbound
   daemon never fades, never weakens, and never spares the seat that
   summoned it (it prefers it on a tie). There is no "banish" button, no
   pity timer, and no warning period beyond what the board already shows.
5. **No catch-up.** Favour compounds: kills by bound daemons pay Favour,
   which buys more daemons. Nothing slows a Cult that is winning or helps
   one that is losing.
6. **Fairness is counterplay only.** Every bind and every ritual has a
   public weak point any faction can reach: the channellers and chanters,
   shown on the board to every player who has explored their tiles. A
   later pass may change a number **only to restore counterplay that was
   shown to be missing**, never to make a swing smaller. Every fix of the
   [validation](#17-validation) is of that kind or makes a failure worse.
7. **No dice in control.** Whether a daemon stays bound is decided by the
   board, never by a random draw. The swings come from the opponent's play
   and the Cult's own greed.

## 3. Favour: the Cult's one economic mechanic

**Card text: "The Ancient Ones pay in Favour. Feed them, and summon."**

- **The pool.** Every Cult seat has a whole number of **Favour**, starting
  at 0, with no maximum. It is **public**: every player sees every Cult
  seat's Favour beside its name, as a row of green candles and a number.
  Favour is not Coins: it cannot be bought, traded, spent on anything but
  summoning, or lost, except by spending it.
- **What it pays for.** Summon a Horror: **5 Favour**. Begin the Great
  Summoning of the Herald: **20 Favour**, paid when the ritual begins and
  not refunded if it fizzles.

| Source                    | Rule                                                                                                                                        | Favour                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------- |
| **Sacrifice**             | A Summoner removes an own unit next to it ([section 5.1](#51-sacrifice))                                                                    | the unit's value           |
| **Seize**                 | A Summoner removes a broken living enemy next to it, held by a second cultist ([section 5.2](#52-seize))                                    | **twice** the unit's value |
| **Offering**              | A Cult city with 2 population or more gives up 2, as its city action ([section 5.3](#53-offering))                                          | 3                          |
| **A bound daemon's kill** | A Horror or Herald of the seat kills a hostile unit that is not a daemon or a Tentacle ([section 8.3](#83-daemons-feed))                    | the victim's value         |
| **Martyr**                | A Chosen of the seat dies, except by a Sacrifice, a consumption, or a wild unit's attack ([section 8.2](#82-pick-me-and-martyr-the-chosen)) | 6 (its value)              |
| **Consumed**              | A legal victim on the Herald's arrival tile is eaten ([section 7.3](#73-the-great-summoning-and-the-herald))                                | as a Sacrifice or Seizure  |

**Value** is the [Score](RULESET_7_SCORE_AND_STARS.md#32-exact-definitions)
unit value: the printed cost of the unit's role under its kind (an
Initiate 2, a Knight 9, a Battleship 16, an Egg its role's cost), 12 for a
reward giant, a neutral unit its bounty (the Spider 10, Bigfoot 12). A
summoned daemon has the values of [section 4.2](#42-summoned-units).
Free units (Militia, Scouts, risings, treasure units) are worth their
role, like everywhere else. Arms Industry lowers a price, not a value.

**How it sits with the shared spine.**

- **Coins** still buy every trained unit, building, technology, and Land
  Grant at the shared prices. An Initiate is the Cult's way of turning
  Coins into Favour: 2 Coins and a city action become 2 Favour. A Seizure
  is the way of turning the enemy's Coins into Favour, at double.
- **Villages and cities** are unchanged; capturing works as for everyone
  (and faster for an Initiate, [section 8.7](#87-pamphlets-the-initiate)).
  The Offering is the one place the Cult trades city growth for Favour.
- **The reward ladder** is unchanged (section 4.8 of the current rules);
  the Cult's reward units are in [section 4.3](#43-reward-starting-and-treasure-units).
- **Score:** Favour is not a Score factor. A daemon's Army value counts
  while the seat commands it ([section 13](#13-interactions)).

**Why it is high variance and still fair.** Favour piles up fast in a war
the Cult is winning (every bound kill pays) and not at all in one it is
losing; nothing evens that out (rule 5). The opponent always sees it: a
Cult at 20 Favour with a Summoner and three robed units together is about
to begin a Great Summoning, and everyone can read that off the board.

## 4. Roster

Attack and Defense in whole units, in the scale of the
[Human roster](RULESET_7_CURRENT.md#11-unit-roster). **Every number is a
first guess**; the combat results quoted in this document were computed
by hand with the formula of
[section 13.2 of the current rules](RULESET_7_CURRENT.md#132-damage) and
must be re-run by the contract step through the engine's combat preview.

**Robed cultists** are the Cult's trained land units except the Familiar
(an animal) and its ships: Initiate, Idol Bearer, Hexer, Summoner,
Stargazer, Caller, and Chosen. Only a robed cultist channels, chants, or
holds down a Seizure; the Thing in the Cellar grips a channeller by its
own rule.

### 4.1 Trained units

| Unit                    | Role         | Technology                      | Cost |  HP | Attack | Defense | Move | Range | Captures | Its own thing                                                                                              |
| ----------------------- | ------------ | ------------------------------- | ---: | --: | -----: | ------: | ---: | ----: | -------- | ---------------------------------------------------------------------------------------------------------- |
| **Initiate**            | `FIGHTER`    | start                           |    2 |  10 |      2 |     1.5 |    1 |     1 | yes      | **Pamphlets** (captures a neutral village the turn it arrives). Channels, chants, holds. No Field Defense. |
| **Idol Bearer**         | `GUARD`      | Fortification (Warding Circles) |    3 |  16 |    1.5 |     2.5 |    1 |     1 | yes      | **Behold!** (its neighbours keep their strands when hurt). Cannot attack after moving. Channels.           |
| **Familiar**            | `RAIDER`     | Scouting (Familiars)            |    3 |   8 |      2 |       1 |    2 |     1 | yes      | **Switcheroo**. Sight 2. Charge with Raiding. No Escape, does not ignore zones of control. Never channels. |
| **Hexer**               | `MARKSMAN`   | Marksmanship (Hexers)           |    4 |   9 |      2 |       1 |    1 |   1–2 | yes      | **Ribbit** every second turn. Never advances. Channels.                                                    |
| **Summoner**            | `CAPTAIN`    | Administration                  |    5 |  10 |      1 |       1 |    1 |     1 | yes      | **Sacrifice, Seize, Summon Horror**; leads the Great Summoning. No Rally, no Tend Wounded. Channels.       |
| **Stargazer**           | `CATAPULT`   | Sawmilling (Stargazers)         |    8 |  10 |      — |     0.5 |    1 |     — | yes      | No attack of its own. Leads **Star-fall** at 2 to 4 tiles. Channels.                                       |
| **Caller**              | `KNIGHT`     | Chivalry (Callers)              |    8 |  12 |    2.5 |       1 |    2 |     1 | yes      | **Tentacle** within 3 tiles. No Overrun. Channels.                                                         |
| **Chosen**              | `SWORDSMAN`  | Metallurgy (the Chosen)         |    6 |  15 |    3.5 |       2 |    1 |     1 | yes      | **Pick Me!** (adjacent enemies may attack only it); **Martyr** (its death pays 6 Favour). Channels.        |
| **Thing in the Cellar** | `JUGGERNAUT` | reward only                     |    — |  40 |      4 |     3.5 |    1 |     1 | yes      | **Anchor** (its signature, [section 8.4](#84-anchor-the-thing-in-the-cellar)).                             |
| Patrol Boat and others  | the ships    | Naval branch                    |    — |   — |      — |       — |    — |     — | no       | The shared ships, drawn in the Cult's style (a black gondola with a lantern).                              |

Every land unit captures (`pulp_wars-ke95`), the Stargazer and the Thing
included. The Familiar is the only robed-less trained land unit.

### 4.2 Summoned units

Never trained, hired, found, or rewarded. None is living (no Plague,
Bitten, Infect, Wail, Seizure, or Boo!), none heals by any source (Windmill,
Recover, Fountain, Wishing Well, Promotion), none is promoted or
disbanded, none embarks, none has a home city or fills a unit slot (the
Undead rising precedent), and none is a Mind Control, Swallow, Tractor
Beam, or Switcheroo target. A daemon moves like a Martian walker: no
Forest, Mountain, or deep-snow stop, Mountain allowed without
Engineering, never water.

| Unit         | From                | Price                            | Control |  HP | Attack | Defense | Move | Value | Rules                                                                                                                                              |
| ------------ | ------------------- | -------------------------------- | ------: | --: | -----: | ------: | ---: | ----: | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Horror**   | Summon Horror       | 5 Favour; two cultists           |       1 |  18 |      4 |       2 |    2 |     6 | **Boo!** ([section 8.5](#85-boo-the-horror)). Captures while bound. Can be pushed, knocked back, Stuck, and Frozen while bound.                    |
| **Herald**   | the Great Summoning | 20 Favour; four cultists, a turn |       3 |  60 |      7 |       4 |    2 |    24 | **Ravage** (two attacks a turn), **Unstoppable** (ignores fortification; immune to every status and shove), **Proclaim**. Captures while bound.    |
| **Tentacle** | a Caller's Tentacle | the Caller's action              |       — |   8 |      3 |       1 |    0 |     0 | Wild from birth: owned by nobody, slaps the weakest unit next to it and **Grabs** it ([section 9.3](#93-tentacle-and-grab)). Sinks after 3 rounds. |

**Horror.** A rubbery, round, many-armed thing with googly eyes and a
spiked collar. In a fight it is a Knight that hits harder and lasts
longer: it kills a full-HP Fighter (12 of 12), Knight (13 of 13), or
Initiate (10 of 10) in one attack, deals a Guard 10 of 17 and takes 6, a
Fighter on a walled center 9 of 12. A Knight deals it 12 and takes 3; a
Catapult 8; a Marksman 5.

**Herald.** The lodge's life's work: a towering herald of the Ancient
Ones, a robe of night sky with one huge eye, and a crown of tentacles.

- **Ravage.** It may make two attacks in each of its owner's turns, after
  its Move or without one, at the same target or two targets; it never
  advances after a kill. A Proclaim takes the place of one of them. (When
  Unbound, its rampage also has two attacks.)
- **Unstoppable.** Its attacks ignore the defender's fortification levels
  (Walls, Field Defense, Dig In) and destroy a Field Defense on the
  target's tile, as Breach does; cover still counts, and so do Armoured,
  Plated, and Shields. It is immune to Freeze, Ribbit, Splat and every
  Candy status, Plague, Bitten, Mind Control, Swallow, Push (so a Crushing
  Shove crushes it, as damage), the Charge! push, Knockback, every Tractor
  Beam, Bounce, Boo!, a gate's shove, and Switcheroo. Damage of every kind
  hurts it.
- **Numbers.** At full HP it kills a full-HP Fighter, Guard (in the open
  or on a walled center with a Field Defense), Knight, Champion, Captain,
  Ankylosaurus, Mammoth, Triceratops, Zombie, Musk Ox, Marshmallow, or
  Jawbreaker with one attack, taking nothing back. It deals a Juggernaut 20
  and takes 7, then kills it with its second attack (20 of 20): **a giant
  dies in one turn.** It deals a T-Rex 25 of 28. A Plated Steam Tank takes
  only 4 a hit, the hardest body in the game for it. Against it, a Knight
  deals 9 and takes 9, a Champion 7 and takes 10, a Juggernaut 9 and takes
  9, a Catapult 6, a Tripod 9, a Rocket Cart 7, a Marksman 3, a
  Battleship 16 at range 3. Killing a fresh Herald by attrition takes about
  ten Catapult shots or seven Knight charges, one turn of an overwhelming
  army; the cheap answer is the channel (rule 6).

### 4.3 Reward, starting, and treasure units

Following the reward ladder of
[section 4.8 of the current rules](RULESET_7_CURRENT.md#48-city-rewards)
(no change to the ladder):

| Slot                                | Cult unit                                                                                                                                                      |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Starting unit                       | One Initiate on the capital (the `FIGHTER` role, like every faction)                                                                                           |
| Level 2 Militia (or +4 Coins)       | **Two Initiates** (`MILITIA_FIGHTERS_V7` 2, the Goblin precedent: two Initiates are 4 Coins of units against the 4-Coin Stockpile, and 4 Favour if Sacrificed) |
| Level 3 Scouts (or Walls)           | The radius-3 reveal and a **Familiar**                                                                                                                         |
| Level 5 and up: giant (or 10 Coins) | The **Thing in the Cellar**, at every level from 5 (a Sacrifice of one pays 12 Favour)                                                                         |
| Treasure chest unit                 | A **Familiar** (the `RAIDER` role, like the five newer factions)                                                                                               |

Reward units appear by the shared placement rules. No reward, chest, or
Market hire ever gives Favour or a daemon.

### 4.4 The wacky abilities at a glance

The user asked for a wacky ability on every unit and every summon. Each is
one sentence on the card, one button or one rule, funny before it is
grim, and has a real tactical job. None copies another faction's
ability; the nearest relative is named.

| Unit        | Ability                           | Card text                                                                                                          | Tactical job                                                                   | Nearest relative, and why it is different                                         |
| ----------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Initiate    | **Pamphlets**                     | "Have you heard the good news about the Ancient Ones? The village joins at once."                                  | Wins the village race; makes up for frail bodies                               | None: every faction waits a turn on a village                                     |
| Idol Bearer | **Behold!** (action)              | "It holds up the idol. Cultists beside it are too awestruck to flinch, until someone hits the Idol Bearer."        | Keeps strands through chip damage; tells the enemy whom to hit first           | Field Defense protects HP; Behold! protects only the channel                      |
| Familiar    | **Switcheroo** (action)           | "The toad-cat and a unit within 2 swap places. Never on a settlement center."                                      | Pulls a broken enemy into a Seizure, a shooter into the line, a victim off one | The Tractor Beam pulls one way; this is a swap                                    |
| Hexer       | **Ribbit** (action)               | "Turns an enemy within 2 into a frog until the end of its next turn."                                              | Silences a Knight before it rides; softens a garrison for Initiates            | Freeze stops movement and keeps Defense; a frog hops and is soft                  |
| Summoner    | **Sacrifice, Seize, Summon**      | "Offer a unit to the Ancient Ones; hold down a broken enemy; call a Horror."                                       | The Favour engine                                                              | None                                                                              |
| Stargazer   | **Star-fall** (ritual)            | "Next turn a star lands 2 to 4 tiles away: 5, plus 1 for every chanter, to everything around it."                  | Siege and crowd control that ignores fortification                             | A Kaboom is now and centred on itself; this is announced and aimed                |
| Caller      | **Tentacle** (action)             | "Up comes a Tentacle within 3. It slaps and grabs whoever is weakest beside it."                                   | Kills exposed shooters; holds units under a star                               | The Spider wanders; the Tentacle is placed, rooted, and short-lived               |
| Chosen      | **Pick Me!** (action); Martyr     | "'I AM THE CHOSEN ONE!' Enemies beside it can attack nobody else until your next turn."                            | Shields channellers from melee; ranged attacks still reach them                | None in the game: the first taunt                                                 |
| Thing       | **Anchor** (free, once a turn)    | "The Thing grips the cultist beside it: that cultist's strand counts three. Hit that cultist and all three go."    | One cultist holds a Herald, at the risk of losing it to one hit                | None                                                                              |
| Horror      | **Boo!** (action)                 | "BOO! Every living unit beside it, friend or foe, jumps one tile away."                                            | Clears a center, scatters a crowd into a star, breaks a ring                   | Push, Knockback, and Bounce move one unit after damage; this moves all, no damage |
| Herald      | **Proclaim** (one of its attacks) | "'KNEEL!' A hostile city within 3 hides in its cellars: no income and no city action until its owner's turn ends." | Stops a retraining while the Herald takes the city; strangles a capital        | Besieging needs a unit on the center; this is at range 3 and costs a kill         |
| Tentacle    | **Grab**                          | "The unit it slapped cannot leave its side."                                                                       | Holds a victim under a Star-fall or in reach of the line                       | Stuck limits a Move to one step anywhere; Grab tethers it to the Tentacle         |

## 5. Sacrifice

**The heart of the economy.** The word on the button is **Sacrifice** (the
user's word, confirmed on 2026-10-09); the show stays pulp and bloodless
([section 14](#14-presentation)).

### 5.1 Sacrifice

**"The Summoner offers a unit beside it to the Ancient Ones: it is gone,
and you gain its value in Favour."**

- **Command** `SACRIFICE { unitId, victimUnitId }`, a primary action of a
  Summoner that may follow its Move.
- **Victim:** an own land-form unit on one of the eight tiles around the
  Summoner, of any role, the Thing in the Cellar and the Familiar
  included, never a daemon, an Egg, or a mind-controlled unit, and **not
  Plagued or Bitten** (as for Disband, so a Sacrifice never dodges a
  bite).
- **Result:** the victim is removed (`UNIT_DIED` cause `SACRIFICED`): no
  kill credit, no Grave, no rising, no death blast, no Crumbs, no Plunder,
  no growth for anyone; its slot frees. The seat gains Favour equal to its
  value. It is not a Loss in the Score (like Disband) but ends a flawless
  game.
- **No limit** but the Summoner's one action a turn and the units beside
  it. The last unit of a city may be Sacrificed.
- **A lawful trick:** Sacrificing an own unit that the enemy is about to
  kill denies the kill (a Dinosaur's growth, a Knight's Overrun step, a
  Goblin's Plunder, an Undead Grave) and banks its value.

### 5.2 Seize

**"Two cultists hold down a broken enemy; the Summoner offers it. Twice
its value in Favour."**

- **Command** `SEIZE { unitId, victimUnitId }`, a primary action of a
  Summoner that may follow its Move.
- **Victim:** a hostile unit on one of the eight tiles around the
  Summoner that the actor sees, in land form, **living**
  (`isLivingUnitV7`: not of the Undead kind, not a construct), not a
  reward giant, not a two-slot unit, not an Egg, not neutral, and
  **broken**: at **5 HP or less**, or a **frog** ([section 9.1](#91-ribbit))
  at **half its maximum HP or less** (a Shield does not count). It must
  also stand next to **at least one other robed cultist** of the actor
  (the holder), who spends nothing.
- **Result:** the victim dies (`UNIT_DIED` cause `SACRIFICED`), credited
  to the Summoner as a kill (kills, Promotion, Slayer, the Score's Kills),
  with no Grave, rising, death blast, Crumbs, or Plunder. A Seized Brain
  releases its controlled unit. The seat gains **twice** the victim's
  value in Favour: a Fighter 4, a Guard 6, a Raider 8, a Knight 18, a
  Champion 12.
- **Why "broken" includes a frog only at half HP:** a frog at full HP
  would be an instant kill of any unit with no damage dealt and no turn
  to answer (the Ribbit and the Seizure come in the same Cult turn); the
  frog's Defense 0.5 makes the beating quick instead (an Initiate deals a
  frogged Knight 7 of 13, leaving 6, which is Seizable).
- **Why not Mind Control:** the Brain takes a weakened unit and may lose it
  again; the Seizure kills it for good and leaves nothing on the board.

### 5.3 Offering

**"A city gives up 2 population to the Ancient Ones for 3 Favour."**

- **Command** `OFFERING { cityId }`, the city's action for the turn
  (needs Farming, shown as **Harvest Rites**, [section 11](#11-technology-tree)).
  The city is the actor's, level 2 or more, not besieged or Cowed, with no
  pending reward, and its population (section 4.2 of the current rules)
  is **2 or more**.
- **Result:** the city's population drops by 2 for good (a new city field
  `offeredPopulation`, subtracted in the population formula, so the city
  is 2 population further from its next level). A level is never lost and
  a reward never repeats. The seat gains 3 Favour. (Population may still
  go below 0 later when live population is lost, as for every city.)
- **Why it is a real price:** 2 population is about 5 Coins of harvests and
  delays the city's next level and reward; it is the Coin-free route to
  Favour, worth it when the Cult is short of Coins and long of time. The
  population floor keeps it from becoming free once a city's income has
  hit its minimum ([section 17.5](#175-d-cheese-hunt)).

## 6. Daemons and the Channel

**The heart of the faction.** The choice of this upkeep model is
recorded in [section 12.2](#122-control-upkeep).

### 6.1 Summon a Horror

**"The Summoner and a cultist beside it summon a Horror for 5 Favour.
Both channel it this turn."**

- **Command** `SUMMON { unitId, helperUnitId, at }`, a primary action of a
  Summoner that may follow its Move: the helper is a robed cultist of the
  actor on one of the eight tiles around the Summoner that has not used a
  primary action (it may have moved); `at` is a free land tile next to the
  Summoner that a Horror could enter. Costs 5 Favour. Needs a Cult seat
  (a mind-controlled Summoner cannot summon, [section 13](#13-interactions)).
- **Result:** a Horror of the actor stands on `at`, full HP, exhausted
  until the next turn. The Summoner and the helper have each **channelled
  it** this turn (their primary actions are spent; section 6.2).
- **No limit:** a Summoner may summon every turn it has a helper and the
  Favour.

### 6.2 Channel

**"A cultist channels a daemon within 3 tiles. At the start of your turn
each daemon needs as many unbroken strands as its Control, or it is
Unbound."**

- **Command** `CHANNEL { unitId, daemonUnitId }`, a primary action of a
  robed cultist in land form on land that may follow its Move. The daemon
  is an own bound daemon, or an Unbound one that is not Furious
  (section 6.5), within Chebyshev distance **3** of the cultist. The
  cultist holds a **strand** to it until the next check. One strand per
  cultist per turn; a daemon may hold any number. Needs a Cult seat.
- **Control:** a Horror needs **1** strand, the Herald **3**.
- **Broken strand.** A strand breaks the moment its cultist is
  **disrupted**, the one rule this faction uses for the channel and for
  rituals:

  > **Disrupted:** it loses Hit Points (any source: an attack, a
  > retaliation, a splash, a ricochet, a thump, a blast, a bomb, an
  > eruption, Plague, a crush, a trample, a stomp, a sweep, a Whirl, a
  > Star-fall, Black Ice), **or** it is moved by anything but its own Move
  > (Push, the Charge! push, Knockback, a Tractor Beam, Bounce, Boo!,
  > Switcheroo, a gate shove, a reward displacement), **or** another seat
  > puts a status on it (Frozen, Stuck, Toothache, Splatted, Plagued,
  > Bitten, a frog), **or** it changes owner, or it leaves the board
  > (death, a Sacrifice, a Swallow, an embarkation).

  This is the user's rule of 2026-10-09: any HP loss, or being Frozen and
  the like, breaks a strand; "the like" is every status another seat can
  put on a unit. **Behold!** ([section 8.1](#81-behold-the-idol-bearer))
  is the one exception: a cultist on one of the eight tiles around an own
  Idol Bearer whose idol is raised **when it loses HP** keeps its strand.
  Every other cause still breaks it.

- **Candlelit.** A robed cultist that holds a strand is **visible to
  every player who has explored its tile**, wherever their units stand
  (its candles burn), so it can be targeted by any unit in range. The
  same holds for every ritual participant ([section 7.1](#71-taking-part))
  and for a Thing that grips a channeller. This closes the fog: a Cult
  cannot hide its channellers three tiles behind a Herald where Sight-1
  units cannot see them.
- **The check** runs at the Cult seat's Start Turn, after Plague and its
  chains and before rituals complete, Eggs, Windmill healing, and income
  ([section 13.3](#133-start-turn-order)). For each bound daemon, in
  unit-ID order: its **holding strands** are the strands of the last turn
  whose cultist is unbroken, still on the board as the seat's own, and
  within 3 tiles of the daemon now, each counting 3 when an Anchor grip
  holds and 1 otherwise ([section 8.4](#84-anchor-the-thing-in-the-cellar)).
  With holding strands **at least its Control**, it stays bound. Otherwise
  it is **Unbound** at once (section 6.4). Then every strand and grip is
  cleared; the seat must channel again this turn.
- **A fresh daemon** is checked at the first Start Turn after it appears,
  with the strands of its summoning.
- **What the owner sees at End Turn:** each bound daemon shows "2 / 3" (the
  strands it has against its Control). End Turn with a daemon short of its
  Control asks once: "The Herald will be Unbound. End turn?" That is a
  confirmation, not a protection: nothing stops the choice (rule 4).

### 6.3 Why it is a real decision

- **Upkeep is a turn of every channeller.** A Herald costs three cultists'
  actions every turn, four or five for insurance (or one cultist beside a
  Thing, at the risk of losing all three strands to one hit). A Horror
  costs one.
- **Range 3 is the leash.** The Herald has Move 2 and most cultists Move 1,
  so a Herald that runs ahead loses its channellers; one that waits keeps
  them. The player chooses each turn between reach and safety.
- **Who stands nearest.** Channellers within 3 of a daemon are usually its
  nearest units if it breaks. A player who keeps the daemon nearer to the
  enemy than to the channellers makes a break hurt the enemy first; the
  enemy who breaks a strand also pulls back so that the channellers are
  nearest. Both sides play the same puzzle on the same public board.
- **The opponent's plan is simple and always available:** break enough
  strands that fewer than Control remain. One Marksman shot breaks an
  unwarded strand. Against a Herald with exactly three channellers, one hit
  is enough.

### 6.4 Unbound

**"An Unbound daemon belongs to nobody. It attacks the nearest unit,
friend or foe, at once and after every round."**

- **Result of a failed check:** the daemon's owner becomes the neutral
  owner (`NEUTRAL_OWNER_ID_V7`) and it becomes a neutral unit of its own
  breed (`HORROR` or `HERALD`) in the neutral-unit registry of the map
  curiosities ([section 2.7 of the current rules](RULESET_7_CURRENT.md#27-map-curiosities));
  it keeps its kind, role, and HP and loses every status (Frozen, Stuck,
  Toothache), as no status sticks to a neutral unit. It **rampages at
  once**, inside the Cult seat's Start Turn, then in every neutral turn
  after every round, for as long as it lives. It never fades (rule 4).
  Event `DAEMON_UNBOUND { unitId, summonerPlayerId, strands, control }`.
- **The rampage rule** (one rule for every Unbound daemon):
  1. Its **target** is the nearest unit on the board by Chebyshev
     distance, of any player, never a neutral unit (the Spider, a camp
     guard, Bigfoot, another Unbound daemon, a Tentacle), a burrowed unit,
     or an afloat unit. Ties go to a unit of the seat that summoned it,
     then to the fewest HP, then to the lowest unit ID.
  2. It moves toward the target by its ordinary Move (shortest path, ties
     in `(y, x)` order, never into a gate) and attacks it if it ends next
     to it: an ordinary attack with retaliation. A Herald then makes its
     second attack on the nearest unit next to it by the same tie rule.
  3. It never advances, captures, Boos, Proclaims, ends a move on a
     settlement center, or takes a chest or curiosity. It attacks units on
     a center from beside it. A daemon Unbound while on a center besieges
     nothing from that moment (a neutral unit never besieges) and steps
     off at its first move.
- **Public:** the board marks the unit each Unbound daemon will go for as
  the board stands now (the eye mark the Giant Spider's likely target has
  today), and every bound daemon short of its Control shows the same mark
  for "if it broke now". Nothing is random.
- **Kills:** an Unbound daemon's kills are credited to nobody, like the
  Spider's, and pay no Favour. Killing one is an ordinary kill of a
  hostile unit at its value (Horror 6, Herald 24) for whoever does it,
  with no bounty Coins, **except** for the seat that summoned it, which
  gets no Kills and no Favour for its own former daemon.

### 6.5 Bind again, and Furious

**"Channel an Unbound daemon with enough cultists in one turn and it is
yours again, but not in the turn it broke loose."**

- **Furious.** A daemon that was Unbound in a Cult seat's Start Turn
  cannot be channelled by any seat during the rest of that turn. So a
  broken daemon always rampages twice (at the check and in the neutral
  turn after the round) before anyone can bind it.
- `CHANNEL` may target an Unbound daemon within 3 that is not Furious.
  When, during one Cult turn, the strands on it reach its Control, it is
  **bound** to that seat at once (exhausted until the next turn), and
  those strands count for the next check. Event `DAEMON_BOUND`. Any Cult
  seat may bind any Unbound daemon (in a match with two Cult seats, which
  only headless tools allow, a daemon can change lodges).
- So a Herald that broke can be taken back on the Cult's next turn by
  three cultists who walk to within 3 of it, if they live that long. A
  player may also let a daemon go on purpose, by not channelling it, to
  Unbind it inside an enemy army; it is then out of the Cult's hands for a
  whole round.

## 7. Rituals

### 7.1 Taking part

**"A leader and the cultists next to it chant. Everyone sees the
countdown. Disrupt the circle and nothing happens."**

- **Participants.** A ritual has a **leader**, named by the ritual, and
  **chanters**: the leader's own robed cultists on the eight tiles around
  it that have not used a primary action when it begins. Every such unit
  joins; a player who wants one left out uses it first. Beginning spends
  the leader's and every chanter's primary action. Rituals need a Cult
  seat.
- **Countdown.** A ritual completes at the start of the Cult's next turn,
  after the channel check. The enemy has exactly one turn to answer.
- **Breaking.** A participant who is **disrupted** (the rule of
  [section 6.2](#62-channel); Behold! does not apply to rituals) leaves the
  ritual. If the leader leaves, or fewer chanters remain than the ritual
  needs, it **fizzles** at once: the ring goes dark, nothing is refunded.
- **Public:** a chalk ring under the leader, a candle at each chanter, the
  ritual's icon, the countdown, and Star-fall's or the Herald's marked
  tile, on every tile the viewer has explored; every participant is
  Candlelit.

### 7.2 The rites

| Rite                    | Technology                           | Leader                         | Cultists needed            | Price     | Pay-off                                                                                           |
| ----------------------- | ------------------------------------ | ------------------------------ | -------------------------- | --------- | ------------------------------------------------------------------------------------------------- |
| **Summon a Horror**     | Administration                       | a Summoner                     | 1 helper; instant          | 5 Favour  | A Horror next to the Summoner; both channel it ([section 6.1](#61-summon-a-horror))               |
| **Star-fall**           | Sawmilling (Stargazers)              | a Stargazer that has not moved | 1 chanter or more; 1 turn  | none      | **5 + 1 for each chanter** to every unit on a marked tile and the eight around it, friend and foe |
| **The Great Summoning** | Explosives (**The Stars Are Right**) | a Summoner                     | 3 chanters or more; 1 turn | 20 Favour | **The Herald** appears on the marked tile; the leader and the chanters channel it                 |

### 7.3 The Great Summoning and the Herald

- **Begin:** `BEGIN_RITUAL { ritual: "GREAT_SUMMONING", unitId, at }`: the
  leader is a Summoner with at least three chanters; `at` is a land tile
  next to the leader that a Herald could stand on (it may hold a unit);
  20 Favour is paid now. The tile is marked for everyone.
- **Complete** (the next Cult Start Turn, the leader and three or more
  chanters still in it): the unit standing on `at`, if any, decides it.
  - **A legal victim is consumed** (`UNIT_DIED` cause `CONSUMED`): an own
    unit that could be Sacrificed (Favour as a Sacrifice), or a hostile
    unit that could be Seized by the leader, the holder test waived
    (living, one-slot, not a giant, at 5 HP or less; Favour as a Seizure,
    credited to the leader).
  - **Any other unit blocks the arrival** (a healthy enemy, a giant, a
    two-slot unit, an Undead or construct unit, a neutral unit, an Egg):
    the ritual **fizzles** and the 20 Favour is gone. "Stand on the X" is
    counterplay any unit that reaches the mark can play.
  - Then the Herald stands on `at`, exhausted for this turn. The leader
    and every remaining chanter **channel it** at once, which spends their
    whole turn (no Move, no action), so its first check needs three of
    those strands unbroken.
- **The enemy's three windows:** the turn after the ritual begins (break
  the circle: disrupt the leader, or enough chanters to leave fewer than
  three; or put a healthy unit on the mark) and the turn after the Herald
  arrives (leave it fewer than three unbroken strands).

### 7.4 Star-fall

- **Begin:** `BEGIN_RITUAL { ritual: "STARFALL", unitId, at }`: the leader is
  a Stargazer that has not moved this turn; `at` is a tile 2 to 4 tiles
  away (Chebyshev) that its owner has explored; at least one chanter.
- **Complete:** every unit on the board on `at` and the eight tiles around
  it, of any side and form (the Herald, the Thing, and ships included; a
  burrowed unit is not on the board), takes **5 + 1 for each chanter still
  in the ritual**, as fixed damage: no Defense, fortification, cover, Snow,
  or Blizzard; Armoured, Plated, and a Shield apply as for every fixed hit.
  Every Field Defense and **Barricade** in the area is destroyed. No
  retaliation. Kills are credited to the Stargazer (Promotion, Score).
  Cause `STARFALL`. A Stargazer that still has not moved may begin again at
  once.
- **No cap on chanters** beyond the eight tiles around the Stargazer: a
  Stargazer ringed by eight cultists drops a 13.

## 8. The faction's other unique rules

### 8.1 Behold! (the Idol Bearer)

**"It holds up the idol. Cultists beside it are too awestruck to flinch,
until someone hits the Idol Bearer."**

- **Command** `BEHOLD { unitId }`, a primary action of a land-form Idol
  Bearer that may follow its Move (the Guard's "cannot attack after
  moving" limits only Attack). It spends the Idol Bearer's action, so it
  does not channel that turn.
- **Effect:** the idol is **raised** until the end of the Cult seat's next
  Start Turn. While it is raised, an own robed cultist on one of the eight
  tiles around the Idol Bearer **that loses HP keeps its strand** (the
  moment of the HP loss decides). Being killed, moved, given a status, or
  taken still breaks it, and rituals are never protected.
- **Dropped:** the idol drops at once when the Idol Bearer is itself
  disrupted (any HP loss, a shove, a status, a capture, leaving the
  board). Strands kept before that moment stay kept. So the enemy's order
  matters: hit the Idol Bearer first (a Marksman deals it 4 of 16), then
  the channellers.
- **Never stacking:** a cultist next to two raised idols is warded once.
  Behold! is an action, not a passive aura, as the
  [design principles](PULP_WARS_TECH_TREE_DESIGN_PRINCIPLES.md#8-active-support-actions-not-passive-auras)
  ask.

### 8.2 Pick Me! and Martyr (the Chosen)

**Pick Me!** "'I AM THE CHOSEN ONE!' Enemies beside it can attack nobody
else until your next turn."

- **Command** `PICK_ME { unitId }`, a primary action of a land-form Chosen
  that may follow its Move.
- **Effect,** until the Cult seat's next Start Turn: a unit hostile to the
  Chosen's owner that stands on one of the eight tiles around the Chosen
  when it makes an `ATTACK` may target **only the Chosen**. Ranged
  attackers next to it are bound too; units two or more tiles away are
  not. It restricts the targeted `ATTACK` only: area effects (Whirl,
  Thump, Kaboom, blasts, Wail, Plague, Stomp), statuses (Bolas, Frost Bolt,
  Cold Snap), Mind Control, and the Tractor Beam are free. It ends when
  the Chosen leaves the board.
- **Why it is fair:** it shields channellers from the melee units that
  reach them, never from ranged fire or fixed damage, so the counterplay
  stays on the board.

**Martyr.** "When a Chosen dies, the Ancient Ones pay 6 Favour." Any death
but a Sacrifice (which pays its value anyway), a consumption, or an
attack by a wild unit (an Unbound daemon or a Tentacle; rule 4: the
Ancient Ones do not reward a failure).

### 8.3 Daemons feed

**"Every enemy a bound daemon kills pays its value in Favour."** A kill by
a Horror or Herald of the seat (attack or retaliation) of a hostile unit
of a player or of the neutral owner, **except** a daemon (bound or
Unbound, of any seat) or a Tentacle; never an own or allied unit.

### 8.4 Anchor (the Thing in the Cellar)

The giant's signature, in the style of the
[giants' signatures](RULESET_7_GIANTS.md#6-final-rules): ability literal
`ANCHOR`, role mechanic `anchorStrands` 2.

**"The Thing grips the cultist beside it: that cultist's strand counts
three. Hit that cultist and all three go."**

- **Command** `ANCHOR { unitId, cultistUnitId }`, **not a primary
  action**: once per turn, before or after the Thing's Move or attack, on
  an own robed cultist next to it that holds a strand this turn (it may
  channel after the grip). One grip per Thing, one grip per cultist.
- **At the check** the gripped cultist's strand counts **3** when the
  cultist's strand holds and it still stands next to the Thing, and the
  Thing has not been moved, Frozen, given a status, taken, or removed
  since the grip; it counts **1** when only the Thing failed, and **0**
  when the cultist was disrupted. The Thing's own HP loss never matters:
  it is too old to flinch.
- **The trade:** a Herald held by one Initiate beside a Thing costs one
  cultist's action instead of three, and one hit on that Initiate (or a
  freeze or push of the Thing) unbinds it. Several Things add no
  resilience beyond the cultists they grip.
- A heavy, friendly-looking mass of teal tentacles and many eyes with a
  broken trapdoor round its middle like a collar. Numbers: the reward
  giant's, Defense 3.5 (as the Gingerbread Giant) because its signature
  is a support one. It deals a Juggernaut 9 and takes 9; a Juggernaut
  deals it 10 and takes 7.

### 8.5 Boo! (the Horror)

**"BOO! Every living unit beside it, friend or foe, jumps one tile
away."**

- **Command** `BOO { unitId }`, a primary action of a bound land-form
  Horror in place of its attack, that may follow its Move.
- **Effect:** every **living** land-form unit on the eight tiles around
  it, **of any owner**, that is not a reward giant, a two-slot unit, an
  Egg, or a neutral unit, is moved one tile directly away from the
  Horror, in `(y, x, unitId)` order, when that tile passes the Push
  conditions (`displacementDestinationLegalV7`); otherwise it stays. No
  damage, no retaliation; it is not a Move. A moved robed cultist of any
  Cult seat is disrupted (so a Horror never Boos beside its own
  channellers). Undead and constructs are not scared. Event
  `UNITS_SCARED { playerId, unitId, results }`.
- **Jobs:** clear a garrison off an enemy center (the Juggernaut's Push
  precedent; an own unit must still walk on and survive a turn to
  capture), scatter a crowd under a Star-fall mark, break a Goblin mob's
  Gang Up, or push melee units off a circle.

### 8.6 Proclaim (the Herald)

**"'KNEEL!' A hostile city within 3 hides in its cellars: no income and no
city action until its owner's turn ends."**

- **Command** `PROCLAIM { unitId, cityId }`, one of the bound Herald's two
  attacks (it needs an attack left and land form; it may follow the
  Move). The city is a player's city hostile to the Herald's owner whose
  center the Cult has explored and that is within Chebyshev 3 of the
  Herald.
- **Effect:** the city is **Cowed** until the end of its owner's next
  turn: it pays no income at that Start Turn (like a besieged city) and
  has no city action (no training, laying, Land Grant, or Offering).
  Rewards still settle. State `cowed: { cityId, endsLeft }[]`, public.
  Event `CITY_COWED`. It may be Proclaimed again every turn.
- **Not an area attack:** it touches no unit. It is how a Herald besieges
  from range 3: kill the garrison with one attack, Proclaim with the other,
  and walk onto the empty center while nothing can be trained there.

### 8.7 Pamphlets (the Initiate)

**"Have you heard the good news about the Ancient Ones? The village joins
at once."**

- A land-form Initiate that **ended a Move on a neutral village center
  this turn** may `CAPTURE` it in the same turn, as if it had begun the
  turn there (`captureEligible` is set by the Move for this role on a
  neutral village only). Every other capture rule holds: alone on the
  center, no primary action used, never a player's city.
- **Why:** the cultists are the frailest line in the game; they win the
  village race instead. It saves one turn per village in the opening and
  is trivial for the AI (it is the ordinary Capture, offered earlier).

## 9. Hexes and havoc

A spell is one button on one unit: arm it, pick the target on the board
with the move, attack, help, and place marks
([board targeting](../ui/BOARD_TARGETING.md)), read the result at the
target.

### 9.1 Ribbit

**"Turns an enemy within 2 into a frog until the end of its next turn. A
frog hops, has Defense 0.5 and no fortification, cannot attack or strike
back, and can be Seized at half HP."**

- **Command** `RIBBIT { unitId, targetUnitId }`, the Hexer's primary
  action (in place of an attack), on a visible hostile land-form unit
  within Chebyshev 2. Not a reward giant, a two-slot unit, an Egg, a
  neutral unit, or a daemon. The Hexer cannot Ribbit on its owner's next
  turn (`hexCooldowns`, the Mind Control cooldown pattern). A
  mind-controlled Hexer keeps it (a unit trick, like a Kaboom).
- **A frog**, until the end of its owner's next turn: Defense 0.5 flat, no
  fortification level, no cover (a Shield still absorbs; Armoured and
  Plated still apply); no attack, retaliation, capture, Kaboom, or other
  primary action; Move 1 whatever its role; it still blocks its tile and
  exerts its zone of control. It may be frogged again as soon as it ends
  (no immunity, as the user ruled for Freeze). Cured by Tend Wounded,
  Repair, and Top-Up. A frogged cultist of another Cult seat is disrupted.
- **Distinct from Freeze** (`pulp_wars-w49.37`): a Frozen unit keeps its
  Defense and fortification and cannot move; a frog can hop away but is
  soft, and once beaten to half HP, Seizable.
- **Numbers.** An Initiate deals a Guard on a walled center with a Field
  Defense 2 and takes 8; after a Ribbit it deals 7 and takes nothing. A
  Hexer's own shot deals the frogged Guard 7. An Initiate deals a frogged
  Fighter 7 (5 left), a frogged Knight 7 (6 left, Seizable), a frogged
  Raptor 7 (5 left).

### 9.2 Switcheroo

**"The toad-cat and a unit within 2 swap places. Never on a settlement
center."**

- **Command** `SWITCHEROO { unitId, targetUnitId }`, the Familiar's primary
  action, from **Scouting** (its own technology): one visible land-form
  unit within Chebyshev 2, own or enemy, not a reward giant, a two-slot
  unit, an Egg, a neutral unit, or a daemon. Each unit must be able to
  stand where the other stood by the rule every shove uses, and **neither
  tile may be a settlement center** (city or village). The Familiar cannot
  do it again on its owner's next turn.
- A swapped unit is moved, so a swapped channeller (either side's) is
  disrupted. Neither unit's activation changes.
- **Jobs:** pull a broken enemy next to a Summoner and a holder (a Seizure
  this turn), drop an enemy Catapult among two Initiates, lift a dug-in
  Hammerer off its ring tile, or take a doomed own unit out of reach.

### 9.3 Tentacle and Grab

**"Up comes a Tentacle within 3. It slaps and grabs whoever is weakest
beside it."**

- **Command** `TENTACLE { unitId, at }`, the Caller's primary action: a
  free land or water tile within 3 of the Caller; one Tentacle per Caller
  at a time. The Tentacle is a neutral unit of breed `TENTACLE`, owned by
  nobody, Move 0, 8 HP, Attack 3, Defense 1; anyone may attack it (no
  bounty, value 0).
- **Slap:** at once and in every neutral turn, it attacks the adjacent
  unit (any player's, any form; never a neutral unit) with the fewest HP,
  ties to the lowest ID: an ordinary attack with retaliation. It sinks at
  the end of the third neutral turn after it rose.
- **Grab:** the unit it last slapped, while it survives and stands next to
  the Tentacle, may move only to tiles next to that Tentacle (a Move that
  leaves its side is `MOVEMENT_ILLEGAL { reason: "GRABBED" }`). Shoves
  still move it (and end the grab). The grab ends when the Tentacle dies or
  sinks, or slaps another unit. One Tentacle holds a unit at a time
  (`pulp_wars-4k1j`): when a second Tentacle slaps a held unit, the second
  holds it and the first lets go.
- **Numbers.** It kills a full-HP Catapult on arrival (10 of 10), leaves a
  Marksman at 2, an Initiate at 1, a Fighter at 4 (and takes 4). On water
  it slaps ships. Kills are credited to nobody.

## 10. Balance against the Humans, unit by unit

The method of the faction passes: cost, HP, Attack, Defense, Move against
the Human of the same role; where the Cult unit is better, it pays in cost,
HP, or Defense. **The daemons are exempt by the variance rules:** they are
meant to be better than anything, and are paid for in Favour and upkeep.

| Role         | Human (cost/HP/Atk/Def/Move)                      | Cult (cost/HP/Atk/Def/Move)                     | Head to head (full HP, open ground)                                                                                  | Verdict                                                                                            |
| ------------ | ------------------------------------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Line         | Fighter 2/12/2/2/1, Field Defense                 | Initiate 2/10/2/1.5/1, Pamphlets                | Initiate attacks: deals 5, takes 5. Fighter attacks: deals 5, takes 3.                                               | Weaker body, same price: pays for channelling, chanting, villages, and being Favour.               |
| Defender     | Guard 3/17/1.5/3 (1 against range), Field Defense | Idol Bearer 3/16/1.5/2.5, Behold!               | Marksman deals it 4 (the Guard 6). A Fighter deals it 4, takes 6 (the Guard: 4, takes 8).                            | Softer up close, sturdier at range; Behold! instead of Field Defense.                              |
| Fast         | Raider 4/12/2/1/2, Charge, Escape, ignores ZOC    | Familiar 3/8/2/1/2, Charge, Switcheroo          | Familiar attacks a Marksman: deals 6, takes 2. A Raider deals a Familiar 6 of 8, takes 2.                            | 1 Coin cheaper, 4 HP frailer, loses Escape and ZOC freedom for Switcheroo.                         |
| Ranged       | Marksman 4/12/2/1/1, range 1–2                    | Hexer 4/9/2/1/1, range 1–2                      | Hexer shoots a Fighter: 5 (a Marksman: 5). A Knight kills a Hexer (9 of 9).                                          | Same shot, 3 HP less: pays for Ribbit every second turn.                                           |
| Support      | Captain 5/10/1/1/1, Rally, Tend                   | Summoner 5/10/1/1/1                             | Equal bodies. A Marksman deals either 6; a Knight kills either.                                                      | Parity of body; Sacrifice, Seize, and Summon instead of Rally and Tend.                            |
| Siege        | Catapult 8/10/3/0.5/1, range 2–3                  | Stargazer 8/10/—/0.5/1, Star-fall 2–4           | A Catapult deals a Fighter on a walled center 8 now; Star-fall with 2 chanters deals 7 next turn, to all nine tiles. | No direct shot; trades certainty for area, Wall-ignoring, and three units' actions.                |
| Breakthrough | Knight 9/13/4/1/3, Overrun                        | Caller 8/12/2.5/1/2, Tentacle                   | Caller attacks a Marksman: 8, takes 1 (a Knight kills it). A Knight kills a Caller (12 of 12).                       | Much weaker in its own fight, 1 Coin cheaper; its Tentacle does the backline killing from 3 tiles. |
| Heavy line   | Champion 6/15/3.5/2.5/1                           | Chosen 6/15/3.5/2/1, Pick Me!, Martyr           | Chosen attacks a Champion: 9, takes 5. Champion attacks a Chosen: 10, takes 3.                                       | Defense −0.5 pays for the taunt and 6 Favour on death.                                             |
| Reward giant | Juggernaut 40/4/4, Crushing Shove                 | Thing in the Cellar 40/4/3.5, Anchor            | Thing attacks Juggernaut: 9, takes 9. Juggernaut attacks Thing: 10, takes 7.                                         | Defense −0.5 pays for Anchor.                                                                      |
| (none)       | —                                                 | Horror 5 Favour + 1 strand/turn, 18/4/2/2       | Horror kills a Knight (13 of 13); a Knight deals it 12, takes 3.                                                     | Better than a Knight for about 5 Coins of Initiates, plus one cultist's turn every turn.           |
| (none)       | —                                                 | Herald 20 Favour + 3 strands/turn, 60/7/4/2, ×2 | Kills any non-giant Human unit per attack; kills a Juggernaut in one turn.                                           | Deliberately above everything (variance rule 1).                                                   |

**The whole army.** Without daemons the Cult is a slightly weaker Human
army with tricks (frogs, swaps, stars, taunts). It must convert units into
Favour and Favour into daemons to win, and every daemon ties cultists to
the channel. The two failure checks of every faction:

- **One unit that makes the rest pointless?** The Herald, deliberately, but
  it makes the robed units **more** necessary: three to five of them must
  channel it every turn, and a Summoner and three chanters must make it.
  The Horror is the everyday version and needs one channeller.
- **Always wins or never wins?** Neither, by construction: the Cult that
  protects its channellers wins hard, the Cult that cannot loses hard, and
  which one happens is decided on the board each turn
  ([section 17.7](#177-f-win-paths-and-loss-paths)).

## 11. Technology tree

The shared graph, tiers, prerequisites, prices, free opener, Dry Land
rule, and every shared unlock, with these Cult differences (display names
in the pattern of section 6.2 of the current rules; IDs unchanged):

| ID               | Cult name               | Cult unlocks (differences in bold)                                                   | Why a Cult player buys it                                    |
| ---------------- | ----------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------ |
| `FARMING`        | **Harvest Rites**       | Farm; **Offering**                                                                   | Favour without Coins                                         |
| `MILLING`        | Milling                 | Windmill (it never heals a daemon)                                                   | The only healing for frail cultists                          |
| `ADMINISTRATION` | Leadership              | **Summoner (Sacrifice, Seize, Summon Horror)**; Market; Disband                      | The faction's heart; the second technology                   |
| `SAWMILLING`     | **Stargazers**          | Sawmill; **Stargazer (Star-fall)**                                                   | The crowd and fortification answer                           |
| `MARKSMANSHIP`   | **Hexers**              | **Hexer (Ribbit)**                                                                   | The anti-rush unit, the long-range answer, the Seizure combo |
| `FIELDCRAFT`     | Pathfinding             | Replant Forest; Forest march; Hexer Sight 2                                          | A Hexer that sees its own Ribbit range                       |
| `SCOUTING`       | **Familiars**           | **Familiar (Switcheroo)**; Familiar Sight 2                                          | Scouting, chests, and the swap                               |
| `RAIDING`        | Raiding                 | Pillage; Familiar Charge                                                             | Raids, and the road to Callers                               |
| `CHIVALRY`       | **Callers**             | **Caller (Tentacle)**; Cultivate Forest; no Overrun                                  | The backline killer                                          |
| `METALLURGY`     | **the Chosen**          | Forge; Arms Industry (−1 Coin training; never Favour); **Chosen (Pick Me!, Martyr)** | The heavy body that guards the circle and pays when it dies  |
| `FORTIFICATION`  | **Warding Circles**     | **Idol Bearer (Behold!)**; no Field Defense                                          | A channel that survives chip damage                          |
| `EXPLOSIVES`     | **The Stars Are Right** | Blast Mountain; Breach; **the Great Summoning (the Herald)**                         | The capstone, behind the node that protects its channel      |

Gathering, Planning, Hunting, Forestry, Roads, Commerce, Drill (Crafting),
Engineering, and the five Naval technologies read as for every seafaring
faction. Channel and Horror summoning need only the Summoner. Capabilities
(the engine reads these, never a raw technology test): `offering`,
`switcheroo`, `greatSummoning`; the unit abilities `SACRIFICE`, `SEIZE`,
`SUMMON`, `CHANNEL`, `RIBBIT`, `SWITCHEROO`, `TENTACLE`, `STARFALL`,
`BEHOLD`, `PICK_ME`, `MARTYR`, `PAMPHLETS`, `ANCHOR`, `BOO`, `RAVAGE`,
`UNSTOPPABLE`, `PROCLAIM`, `GRAB`. Every node is checked in
[section 17.6](#176-e-every-technology).

**Where the strong effects sit.** The Horror is tier 2 (Administration):
the identity works in the first ten rounds. The Herald is tier 3 behind
Warding Circles: the tree hands the Cult its protection one step before
its monster. Star-fall and the Tentacle are tier 3.

## 12. The two decided choices

The first draft offered alternatives for the economy and the upkeep. The
user chose both recommendations on 2026-10-09; the tables stay as the
record of what was weighed.

### 12.1 The special economic mechanic

| Option                                           | How it works                                                                                                                                                                                                               | For                                                                                                                                            | Against                                                                                                                                                                            |
| ------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **A. Favour** (**chosen**; section 3)            | A public, uncapped pool fed by Sacrifice, Seize, Offering, bound daemons' kills, and Martyrs; spent only on summons.                                                                                                       | One number; separates earning from spending (a Sacrifice at home pays for a Herald at the front); compounds; public, so it is counterplayable. | A second purse beside Coins, which the [design principles](PULP_WARS_TECH_TREE_DESIGN_PRINCIPLES.md#13-avoid-unnecessary-new-resource-systems) discourage; the user asked for one. |
| **B. Blood Altars** (Coins only)                 | A Cult building, the Altar, on any own territory tile: +2 Coins whenever a unit of any side dies within 2 tiles of it; a Sacrifice on an Altar pays the victim's value in Coins; summons cost Coins (Horror 6, Herald 24). | No new resource; positional (the enemy can pillage or capture an Altar); battles near home pay.                                                | Summons compete with every other Coin use; Coins already pile up; deaths far from Altars pay nothing, so the Cult turtles near them, the play the Human tuning removed.            |
| **C. The Doom Track** (a threshold, never spent) | A public counter that only rises (Sacrifice, Seize, bound kills add the victim's value). Summons are free but need Doom 5 (Horror) or 25 (Herald); Doom is never spent.                                                    | The most extreme snowball: past 25, Heralds are limited only by rituals and channellers, which is exactly the user's "balanced by upkeep".     | No economic decision after the threshold (it is a technology in disguise); the opponent cannot drain it; early game it does nothing.                                               |

### 12.2 Control upkeep

| Option                                  | How it works                                                                                                                                                                                | For                                                                                                                           | Against                                                                                                                                                         |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Active Channel** (**chosen**; 6.2) | Each turn Control cultists spend their action to channel; at the Cult's Start Turn the unbroken strands within 3 are counted; any HP loss, shove, enemy status, or capture breaks a strand. | The user's own example; a real upkeep (actions); every faction can break a strand with what it has; deterministic; one check. | Fiddly with many daemons (one action per channeller per daemon); one Marksman shot can break an under-channelled Herald.                                        |
| **2. Presence** (passive)               | A daemon stays bound while at least Control own cultists stand within 2 of it at the Cult's Start Turn; no action, damage irrelevant.                                                       | Simplest to play and to teach; the AI only keeps units near.                                                                  | No upkeep cost beyond standing still; counterplay must kill, not hurt, so the Herald is far harder to answer; less drama.                                       |
| **3. Control roll**                     | At each Start Turn a seeded draw breaks the daemon with a chance that grows with each missing channeller (none missing: 5%; each missing: +30%).                                            | The most "cannot always control"; spectacular failures even when played well.                                                 | Dice, not counterplay: a perfect player still loses a Herald to a roll, which the user's fairness rule (counterplay) argues against; the AI cannot plan for it. |

## 13. Interactions

### 13.1 Faction rules and other systems

| Rule                                                 | Ruling                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Freeze** (`pulp_wars-w49.37`)                      | A Frozen cultist is disrupted (its strand and ritual place break) and cannot channel on its frozen turn. A bound Horror can be Frozen (no retaliation, no move); the Herald is immune; an Unbound daemon is neutral and cannot be Frozen. Cold Snap on a circle breaks every adjacent chanter at once. Black Ice damage or freeze on an iced channeller breaks it. Shatter can kill a Frozen bound Horror; never the Herald. A Frozen Thing's grip fails.                                                                                                                                                                                                                                                                                                                                                                           |
| **Plague and Bitten**                                | Plague damage at the Cult's Start Turn comes before the check and breaks every plagued channeller not under a raised idol: the Undead's best answer. A Plagued or Bitten unit cannot be Sacrificed; a Bitten enemy can be Seized: it dies and does not rise (a Seizure is a removal). Daemons are not living: no Plague, bite, Infect, or Wail on them.                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Undead Graves**                                    | A Sacrifice, Seizure, or consumption leaves no Grave; every other death of a Cult unit does. An Unbound daemon's and a Tentacle's victims leave Graves as any death.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Eggs**                                             | An Egg is never Sacrificed, Seized, frogged, swapped, scared, or consumed (it blocks the Herald's arrival). Star-fall, Tentacles, the Herald, and a rampage hit Eggs as units.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| **Barricades** (Dwarf)                               | Block daemons and cultists like any unit. Star-fall destroys every Barricade in its area. A bound daemon may `ATTACK_BARRICADE` (the Herald deals a fresh one 10 of 10, Defense 2); a rampage never attacks a Barricade and walks round it.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Whirl, Thump, Stomp, Sweep** (area hits)           | Each hit is an HP loss: a Whirligig, a Chocolate Bunny, a Brontosaurus, or a Mammoth beside a circle breaks every hit cultist (Behold! keeps those under a raised idol unless the Idol Bearer is hit too). Pick Me! does not restrict them.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Burrowing** (Dwarf)                                | A burrowed unit is never a rampage target, a Star-fall victim, or a Seizure; a cultist never burrows. A surfacing eruption damages channellers (breaks strands).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Goblin Kaboom, death blasts, Berserk**             | A blast is fixed HP loss: it breaks every cultist in the 3 × 3. A Seized Bomb Chucker, Rocket Cart, or Scrap Buggy is removed and never explodes (a lawful trick); one the Herald kills explodes on it as usual. Berserk units ignore zones of control and reach the back row. "Berserk" is a Goblin word: the Cult's failure state is **Unbound** in every text.                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| **Sugar Rush and Candy statuses**                    | Splat, Stuck, and Toothache from another seat disrupt a cultist. A Rushed Candy unit reaches a back row a turn early: the Candy answer. The Herald is immune to every Candy status and to Bounce; a bound Horror is bounced and may be Stuck. A Seizure and a Sacrifice leave no Crumbs; the Herald's kills do.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Mind Control and the Tractor Beam**                | A mind-controlled channeller has changed owner: broken. A pulled channeller is moved: broken. Daemons are immune to both. A Brain may be Seized; its thrall is released. A mind-controlled cultist moves, attacks, captures, Ribbits, swaps, raises its idol, and taunts for its controller (unit tricks follow the unit, like a Kaboom), but Sacrifice, Seize, Summon, Channel, Anchor, Offering, and rituals need a Cult seat.                                                                                                                                                                                                                                                                                                                                                                                                    |
| **Giants' signatures**                               | Swallow and Goblin Toss never take a daemon; a swallowed cultist is off the board (broken). Crushing Shove, Glacial Smash, and Siege Hammer hurt a daemon as damage only (the Herald is never pushed, a bound Horror may be). Thunder Stomp and Overstride's trample break the cultists they hit. The Thing's Anchor is a grip (section 8.4).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Curiosities, rounds 1 and 2** (`pulp_wars-737.14`) | An Unbound daemon and a Tentacle are neutral units of their own breeds and act in the neutral turn with the Spider, the camp guards, and Bigfoot, in unit-ID order; "one danger per board" is a generation rule and does not stop a daemon from breaking. A rampage never targets a neutral unit, and no neutral unit's provocation or flight reads an Unbound daemon. A daemon never heals at a Fountain, is never Promoted at a Shrine, and never tosses a Coin into the Wishing Well. A bound daemon traverses a Dimensional Gate by its own Move like any unit (and usually leaves its channellers' reach: it breaks at the check); a rampage path never enters a gate; a cultist shoved by a gate is disrupted. A bound daemon's kill of the Spider, a guard, or Bigfoot pays its value in Favour, and the bounty to its seat. |
| **Score and modes** (`pulp_wars-kaw6.2`)             | Favour is not scored. A daemon's Army value (Horror 6, Herald 24) counts while the seat commands it and leaves the Army when it is Unbound (not a Loss, but the seat is no longer flawless: a unit left its control). A Sacrifice is not a Loss and ends Flawless; a Seizure is a kill (Kills for the Cult, Losses for the victim). Unbound and Tentacle kills are credited to nobody. Killing a wild daemon is a kill at its value, except for the seat that summoned it.                                                                                                                                                                                                                                                                                                                                                          |
| **Achievements**                                     | Slayer counts Seizures and bound kills; Muster counts daemons as kinds while commanded.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **Capture** (`pulp_wars-ke95`)                       | Every Cult land unit and every **bound** daemon captures; a daemon that captures stays homeless (fills no slot). An Unbound daemon never besieges or captures. An Initiate captures a neutral village on arrival (Pamphlets).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| **Reward ladder** (`pulp_wars-zypi`)                 | Unchanged: Militia two Initiates, Scouts a Familiar, a Thing at every level from 5, the Familiar as the chest unit. A Cowed city still settles its rewards.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Elimination**                                      | An eliminated Cult seat's bound daemons become Unbound at once (they rampage in the next neutral turn); its Favour is gone. A Cult seat with a bound Herald and no city is eliminated like any seat.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| **Nine seats**                                       | `CULT` is the ninth faction, so `F` is 9 and a match has 2 to 9 players (section 17.8).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |

### 13.2 Counters, both ways

| Against  | The Cult's answer to their trick                                                                                  | Their answer to the Cult                                                                                                                                 |
| -------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Human    | Frog the Knight before it charges; Star-fall on Guards on Field Defense; frog, beat, and Seize a Knight for 18    | Marksmen and Catapults on channellers; a Raider ignores zones of control to the back row; a Knight's Overrun through a circle                            |
| Undead   | Daemons are immune to Plague, bite, and Infect; nothing the Cult loses to a Sacrifice becomes a Grave             | Plague on a circle breaks every strand at the Cult's Start Turn; a Wail hits a whole circle; nothing of theirs can be Seized                             |
| Goblin   | Star-fall on a clumped horde; Boo! breaks a Gang Up; a frog cannot Kaboom; Seize broken Goblins (no blast)        | A Kaboom or death blast beside the channellers; Berserk walks past the line                                                                              |
| Dinosaur | Frog a one-slot dinosaur, beat it, Seize it; Star-fall on Eggs; Sacrifice denies growth                           | A Raptor's Pounce kills an Initiate; a T-Rex's Rampage, a Stomp, or a Charge! push through the back row; two-slot dinosaurs are immune to frog and Seize |
| Martian  | Daemons cannot be mind-controlled or pulled; frog a Brain, beat it, Seize it                                      | Mind Control or a Tractor Beam on a channeller; a Saucer reaches the back row                                                                            |
| Ice Folk | The Herald ignores Freeze; Star-fall ignores Snow cover and the Blizzard; daemons walk through deep snow          | Cold Snap breaks a whole circle; Frost Bolt and Bolas break single strands; a Frozen Thing loses its grip                                                |
| Dwarf    | Star-fall destroys Barricades and ignores Dig In; Switcheroo lifts a dug-in Hammerer; frog-and-Seize a Steam Tank | A bomb from three tiles, a Knockback, a Whirl, or an eruption under the circle; the Plated Steam Tank takes 4 from the Herald                            |
| Candy    | Frog a Chocolate Bunny; Seize a Crashed unit at 5 HP                                                              | Splat or Stick a channeller; a Thump breaks a circle; a Rushed Donut Racer or a hopping Bunny reaches the back row                                       |

### 13.3 Start Turn order

A Cult seat's Start Turn adds two steps to
[section 3 of the current rules](RULESET_7_CURRENT.md#3-players-turns-and-victory):
after Plague and its chains, **(a) the channel check** for each bound
daemon in unit-ID order, each Unbound one rampaging at once with its
deaths and consequences and becoming Furious for the turn, then **(b) the
rituals**, each completing or fizzling in leader unit-ID order (Star-fall's
damage, the Great Summoning's consumption or block and arrival); then the
existing steps from Egg hatching on. A Cowed city pays no income at its
owner's Start Turn. The neutral turn runs every neutral unit (the Spider,
camp guards, Bigfoot, Unbound daemons, Tentacles) in unit-ID order; each
Tentacle's lifetime counts down at the end of the neutral turn. So a
Cult's own Star-fall that hurts its own channellers breaks those strands
for the **next** check, not this one.

## 14. Presentation

### 14.1 Names and tone

A pulp lodge, never grim or gory, and nothing from a published mythos (no
named Old One, book, or creature) or a real religion. The user's words
"Sacrifice" and "Seize" are on the buttons (confirmed 2026-10-09); what
happens on screen stays a magic trick: a puff of green smoke and the
victim's hat left spinning on the tile (an own unit), or a tentacle from a
crack in the ground that tugs the enemy down with a comic "glurp" (a
Seizure). The sign of the lodge is an eye in a spiral.

- **Faction:** Cultists (ID `CULT`); in Help, "the Cultists of the Ancient
  Ones".
- **Units:** Initiate, Idol Bearer, Familiar, Hexer, Summoner, Stargazer,
  Caller, Chosen, Thing in the Cellar; Horror, Herald, Tentacle.
- **Words:** Favour, Sacrifice, Seize, Offering, Summon, Channel, strand,
  Control, Unbound, Furious, Bind, Candlelit, Behold!, Pick Me!, Martyr,
  Pamphlets, Anchor, Boo!, Ravage, Unstoppable, Proclaim, Cowed, Grab,
  chant, circle, Star-fall, the Great Summoning, Ribbit, Switcheroo,
  Harvest Rites, Warding Circles, The Stars Are Right.

### 14.2 Colour, looks, sound, music

Kept from the proposal: **eldritch green `#00ff78`**, the only candidate
that passes the faction-colour test beside the eight taken colours
([the proposal's section 7.2](RULESET_7_CULT_PROPOSAL.md#72-colour), to be
checked in a capture beside the Dwarf jade and the yellow-green help mark);
fixed-colour sprites in midnight-indigo robes with one green flame accent,
summoned things in rubbery deep-sea teal; the looks of every unit
([section 7.3](RULESET_7_CULT_PROPOSAL.md#73-looks-for-the-art-brief)),
with the Herald added (a robe of night sky taller than a giant, one huge
eye, a crown of tentacles, chains of green light running to its
channellers), the Chosen added (a burly cultist in a crimson-trimmed hood
with an oversized ceremonial cleaver and a "CHOSEN" sash, one hand raised
for Pick Me!), the Initiate's sheaf of pamphlets, and the Idol Bearer's
idol held high for Behold!; the sounds
([section 7.5](RULESET_7_CULT_PROPOSAL.md#75-sounds-worth-having)), with a
taut violin string per strand, a snap for a broken strand, a gong and a
deep laugh for Unbound, a rubber-horn "BOO!", a frog's croak, a
paper-rustle for Pamphlets, and a booming "KNEEL!"; and the 5/4
mock-sinister procession theme
([section 7.6](RULESET_7_CULT_PROPOSAL.md#76-theme-music)).

**The art direction** (bead ART1, `pulp_wars-mch9.13`) is
[the Cult's faction fragment](../art/factions/CULT.md): the palette, the
silhouettes, the cities, buildings and ships, the icons and effects, and the
asset list of the art beads. It re-measured the colour (it passes; the board
capture moves to the bead that registers the colour) and it is the design
where it differs from the looks above: the Chosen has a plain cream sash
with no crimson and no lettering, the Initiate carries no dagger, the Idol
Bearer is one figure, and the gondola is indigo.

### 14.3 How it reads on the board without text

| Thing                      | Shown as                                                                                                                                 |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Favour                     | Green candles and a number beside the Coins (own); not in the leaderboard, whose rows are the same for every faction                     |
| A strand                   | A thin green chain from channeller to daemon, for every viewer who has explored both tiles; it snaps (red flash) on a disruption         |
| Candlelit                  | A lit candle over every channeller and participant, on every explored tile                                                               |
| Control                    | Pips under each daemon: lit for holding strands, hollow for missing ones ("2 / 3"); a gripped strand shows three lit pips                |
| A daemon that would break  | The eye mark on the unit it would go for if it broke now, and a cracked collar                                                           |
| Unbound and Furious        | No owner colour, red eyes, broken chains; the eye mark on its target; steam from the ears while Furious                                  |
| Behold!                    | The idol held high and a chalk ring round the Idol Bearer's eight tiles; the ring vanishes when the idol drops                           |
| Pick Me!                   | A raised hand and a speech bubble "ME!" over the Chosen; a red tether to each enemy next to it                                           |
| Anchor                     | A teal tentacle from the Thing wrapped round the gripped cultist                                                                         |
| A ritual                   | A chalk ring under the leader, a candle at each chanter, the icon, a countdown ring; Star-fall's and the Herald's target tiles marked    |
| Sacrifice, Seize, Offering | The help mark on legal victims (own) and the attack mark (enemy), labelled with the Favour; the city button shows "+3 Favour, −2 people" |
| A frog                     | The unit is drawn as a frog, with a small round badge of what it was (bead `pulp_wars-mch9.26`)                                          |
| Switcheroo                 | Ghosts of the two units in each other's places before the click                                                                          |
| Grab                       | A tentacle curled round the grabbed unit                                                                                                 |
| Cowed                      | Shutters closed on the city and a "KNEEL!" banner                                                                                        |

Each has a one-sentence tooltip (the card texts above) and a Help entry.

**As built by U1** (`pulp_wars-mch9.17`; it replaces the stand-in of
[section 21.2](#212-e2-favour-pulp_wars-mch94-pulp-wars-poc-7r72), item 11).
The details are in
[Board targeting, section 3.7](../ui/BOARD_TARGETING.md#37-the-cultists-sacrifice-seize-offering-bead-pulp_wars-mch917)
and [the screen flow](../ui/SCREEN_FLOW.md):

- **Favour** is one candle and a number, not a row of candles (a pool has
  no maximum): a chip beside the Coins for a Cult player. The leaderboard
  shows no Favour (bead pulp_wars-mch9.28): every faction's row has the same
  shape. Favour the viewer gains flies to the chip as candles from the tile
  that paid it.
- **Sacrifice and Seize** have one button each on the Summoner; each arms
  its aiming, and the victim is picked on the board: the help mark on own
  units, the attack mark on enemies, each labelled "+N Favour". A unit next
  to the Summoner that cannot be offered keeps the reason in grey.
- **The Offering** is the city panel's button, with the chips "+3" (a
  candle) and "-2" (the population icon) in place of the words "+3 Favour,
  −2 people"; its accessible name says "Offering · +3 Favour · −2
  population". When it is made, the city's two pips rise and fade and the
  notice reads "Offering: +3 Favour, −2 population".
- **Pamphlets** had no cue in U1; U3 added it (below).
- **Colour:** Cult chips use the hue token `--pw-emerald` on its mint fill
  ([the Cult's direction](../art/factions/CULT.md)).

**As built by U2** (`pulp_wars-mch9.18`; it replaces the stand-in of
[section 21.3](#213-e3-the-channel-pulp_wars-mch95-pulp-wars-poc-7r74),
item 13). The details are in
[Board targeting, section 3.8](../ui/BOARD_TARGETING.md#38-the-cultists-the-channel-bead-pulp_wars-mch918):

- **A strand** is a green chain over the pieces from the channeller to its
  daemon, for every viewer who sees both. A strand whose cultist is out of
  reach, which counts for nothing at the check, is red and parted. A broken
  strand flashes red and its link flies apart; a new one is lit by a bead
  that runs down it.
- **Candlelit** is a lit candle over every channeller and over a Thing that
  grips one. Ritual participants join with the rituals (E5).
- **Control** is a row of pips under the daemon: lit for a holding strand,
  hollow and red for a missing one, and small pips after the row for strands
  to spare ("4 / 3" is three lit and one small). A daemon short of its
  Control has a red rim and a cracked collar on the row. The unit's card
  shows the same count as a chip ("2 / 3"), to every player.
- **Anchor** is a teal tentacle from the Thing looped round the gripped
  cultist's feet; **Behold!** a chalk ring round the Idol Bearer's nine
  tiles (its own tile is inside the ring, though it wards only the eight
  around it).
- **The actions** have one button each: Summon (the helper when several
  could help, then the tile), Channel (the daemon, inside the outlined
  reach), Anchor (the cultist), all picked on the board; Behold!, cast by
  its button with the ring previewed; and Boo!, previewed with an arrow per
  unit and confirmed once. The Thing's button reads "Anchor".
- **End Turn** with a daemon short of its Control asks once: "The Horror
  will be Unbound." with the count ("0 / 1") and the answers Back and End
  turn. The words "End turn?" of [section 6.2](#62-channel) are the dialog's
  accessible name; the button says them.
- **Unbound and Furious** (wired to the Unbound rules, E4,
  `pulp_wars-mch9.6`). When a check fails (`DAEMON_UNBOUND`) the collar
  bursts on the daemon's tile and the notice reads "Your Horror is Unbound"
  (to others who saw it, "A Horror is Unbound"). The Unbound daemon is the
  neutral unit E4 makes it: its red-eyed sprite, the name "Unbound Horror"
  on the board, in its dock and under the cursor, a broken collar at its
  upper right, and the chip "Unbound". While it is Furious (its `monsters`
  entry, read through `previewRampageV7`) it has steam over it and the chip
  "Furious", and no Channel on it is offered. **The eye mark** is on the
  unit `previewRampageV7` names: the target of every visible Unbound daemon,
  and of every bound daemon short of its Control ("if it broke now").
- **Bind again** is the same Channel: an Unbound daemon in reach is a target
  like an own one, labelled with the strands of this turn against its
  Control, and the cursor says "Bind this Horror: 1 strand of the 1 it
  needs. It is yours again." While the viewer holds strands to it its pips
  show the binding as progress (hollow pips in cream, no red rim). When it
  is bound (`DAEMON_BOUND`) the notice reads "Horror bound again".
- **One daemon in reach: no third click.** A cultist with exactly one daemon
  it may channel casts from its button, which carries the strands after
  ("2 / 1") and reads "Bind" for an Unbound daemon; the board marks that
  daemon while the cultist is selected. With two or more the button arms and
  the daemon is picked on the board (coordinator's decision, 2026-10-10).
- **Sounds** used the game's existing ones (a sparkle, a pop, the rally
  horn, a boing, the dark chord) until the Cult's own were cut (bead
  `pulp_wars-mch9.24`, "As built by `pulp_wars-mch9.24`" below).

**As built by U3** (`pulp_wars-mch9.19`; it closes item 17 of
[section 21.5](#215-e5-rituals-and-the-herald-pulp_wars-mch97-pulp-wars-poc-7r77)
and item 16 of
[section 21.6](#216-e6-hexes-and-tricks-pulp_wars-mch98-pulp-wars-poc-7r78)).
The details are in
[Board targeting, section 3.9](../ui/BOARD_TARGETING.md#39-the-cultists-rituals-hexes-and-tricks-bead-pulp_wars-mch919).
The decisions U3 took where this table left room:

- **A rite's mark is chosen, then begun.** Star-fall (the Stargazer) and
  the Great Summoning (the Summoner, with its price "−20" and the candle)
  have one button each. Armed, every legal mark is a Place tile and the
  cultists that would chant are labelled "Chants". The first pick of a
  tile only previews it: a star's nine tiles with what each unit there
  takes (the warning stripes on the player's own), or what the Herald does
  on its tile ("+18 Favour" on a unit it consumes, "Blocks" on one that
  stops it), with one line in the dock ("2 chanters · 7 damage · 3 units ·
  1 of yours") and one confirmation, **Begin**. Picking the same tile
  again begins it too; another tile moves the mark; Escape steps back to
  choosing (the panel holds Begin and Cancel only, so it fits a 320 px
  phone). A rite cannot be taken back, a star hurts friends, and
  a touch has no hover: so it is the Stampede's and the Tunnel's
  choose-then-confirm, not a single click.
- **A ritual under way**, for every viewer who knows of it: a chalk ring
  on the ground under the leader (a double ring) and under each chanter, a
  candle over each of them, the rite's badge on the leader (a star, or the
  lodge's eye), a chalk sign on the marked tile (an eight-pointed star in a
  circle, or the eye in a circle) and the **countdown**, a dark dial with
  its ring and the number of turns left. Every rite completes at the start
  of its seat's next turn, so the number is always 1. A star's nine tiles
  are outlined on a warning tint and every unit there carries what it
  takes ("−7", red when it dies); the unit on a Great Summoning's mark
  carries "Blocks" or the Favour it is consumed for. The cursor says the
  rest in one sentence ("Star-fall lands here at the start of Player 2's
  next turn: 7 damage to every unit on the nine tiles ... Disrupt its
  circle and nothing happens"). The chalk is drawn under trees, rocks and
  pieces; everything else over them.
- **The Great Summoning's button is not shown without a circle.** A
  Summoner with fewer than three robed cultists beside it has no Great
  Summoning button at all (its dock already holds Sacrifice, Seize, Summon
  and Channel); with a circle that cannot chant it shows the reason
  ("Needs 3 cultists beside it that have not acted", "Needs 20 Favour").
  A Stargazer always shows Star-fall, with its reason ("It must not have
  moved this turn", "A cultist that has not acted must stand next to it"):
  it has no other action.
- **Proclaim, Ribbit, Switcheroo and Tentacle are always armed** and sent
  by the pick, even with one target: each is hostile or cannot be taken
  back, and its target may also be attacked or selected by a plain click
  (the arming rule). A Proclaim's cities and a Ribbit's units wear the
  Attack mark ("Kneel!", "Frog"); a Switcheroo's units wear "Swap" on the
  Help ring (own) or the Attack mark (enemy); a Tentacle's tiles are Place
  marks. A unit in reach that no hex takes, and a city that kneels
  already, keep a grey reason ("Cannot be hexed", "A frog", "Cowed").
- **Switcheroo's ghosts** are shown for the focused target (the pointer
  over it, or the keyboard on it; the only target has them at once): each
  of the two units drawn faintly up and to the right of the other's tile,
  and two bowed arrows between the tiles. A touch has no hover, so a tap
  swaps at once; the cursor's sentence names the unit and what the swap
  breaks. A Tentacle's focused tile marks the unit it slaps at once
  ("Slapped", with the warning stripes on the player's own).
- **Pick Me! is cast by its button** (it has no target). While the Chosen
  is selected and the shout is offered, each enemy it would bind is
  labelled "Bound" with a pale tether. A Chosen that shouted has a "ME!"
  bubble over it and a red tether from each unit it binds, for every
  viewer. The raised hand is the Chosen's own sprite.
- **A frog** is drawn as a frog (since bead `pulp_wars-mch9.26`; the first
  interface drew the unit's own sprite with a small frog on its base): the
  art's `UNIT:CULT:FROG`, one teal frog for every victim, on the unit's own
  base, with its HP bar, ring and selection. A small round badge on the
  lower left of the frog, rimmed in the owner's colour, shows what it was:
  the unit's portrait (its sprite's head and shoulders where the look has
  no portrait). The cursor reads "Frog (Human Knight)". Its card shows the
  frog with the same badge, the name "Frog" with the unit's own name under
  it, no tactical role, and the frog's real numbers: Defense 0.5, Move 1
  and no Attack ("—"), with no modifier, beside the chip "Frog". A frog at
  sea (it may embark) keeps its transport, whose badge shows the
  frog's portrait, and its own card. When the frog ends, the unit turns back
  in the puff it became one in, without the croak. The chips of harm done to a unit (Frog, Grabbed, Taunted)
  take the loss colour; a Hexer or Familiar that used its trick has the
  chip "Spent" and the reason "Spent: ready again next turn" on its
  button; a frogged cultist's tricks read "A frog can only hop".
- **Grab** is a teal arm from the Tentacle that coils once round the unit
  it holds. A Tentacle has three pips under it, lit for the neutral turns
  it has left. (Its dock lines are E6's.)
- **Cowed** is a small indigo banner over the city with closed shutters
  (code-drawn since bead `pulp_wars-mch9.24`) and "KNEEL!", and the line "Status: Cowed" in the city's panel, for
  every player who sees the city.
- **The Herald's two attacks** (Ravage) are a chip on its owner's card,
  "Attacks" with two pips, lit for an attack it has left; a Proclaim
  spends one. A unit that attacks nobody (the Stargazer) shows "—" for its
  Range.
- **The Unbound Herald's binding** needs three strands, so it is the first
  daemon whose binding is seen half done: its pips are U2's (lit for the
  strands held this turn, hollow in cream for those still needed, no red
  rim) and its card reads "2 / 3"; the third cultist's button reads "Bind"
  with "3 / 3".
- **Cues and notices.** Each event plays one cue, 320 to 700 ms, held as a
  still frame under reduced motion: the chalk running round a new circle,
  grey smoke over a fizzled one, the star falling and its burst over the
  nine tiles (then each hit), the Herald's pillar of green light, a green
  puff for a consumed unit, rings and "KNEEL!" over a Cowed city, a spark
  from the Hexer that pops on the frog, a swirl on both tiles of a swap, a
  teal splash where a Tentacle rises or sinks, its coil closing on a Grab,
  "ME!" bursting over the Chosen, and **Pamphlets**: leaflets fluttering up
  from a village an Initiate takes in the turn it walked onto it. The
  toast says what the board might not: "Star-fall begun: it completes at
  the start of your next turn", "Player 1 begins Star-fall: break its
  circle before their next turn", "Your Great Summoning fizzled: the mark
  was blocked", "The star fell: 7 damage", "The Herald arrives", "KNEEL!
  Your city is Cowed: no income and no city action this turn", "Your
  Knight is a frog until your next turn ends", "Switcheroo! Your Knight
  was swapped away", "A Tentacle grabs your Fighter", "Pick Me! Your units
  beside the Chosen can attack only it".
- **Help.** The game's Help has no faction sections; each chip has its
  sentence in the unit's "?" through the glossary (a chanter's "Chanting"
  is new; a Herald's attacks read Ravage's).
- **Sounds and music.** The cues use the game's existing sounds (the dark
  chord for a rite and the Herald, a magic shot and an explosion for the
  star, a pop for Ribbit, a splash for the Tentacle, the rally horn for
  Proclaim and Pick Me!). The Cult's own sounds of
  [section 14.2](#142-colour-looks-sound-music) (the croak, the
  paper-rustle, the booming "KNEEL!") and its theme are **not made here**:
  the theme music is encoded from masters recorded outside the repository
  (`scripts/audio/encode-themes.ts`), so a Cult match played a stand-in
  (the Undead theme: "As built by U4" below) until the user's master was
  delivered and encoded as `theme.cultists` (bead `pulp_wars-mch9.25`).

**As built by U4** (`pulp_wars-mch9.20`; no rule changed and the ruleset
identity is unchanged). The Cult is offered and a game seats nine. The
screens are in
[Screen flow, "Nine seats and the Cultists"](../ui/SCREEN_FLOW.md#current-ruleset-7-many-players-overlay).
What U4 decided:

1. **One switch.** `HIDDEN_FACTION_IDS_V7` is empty, so
   `OFFERED_FACTION_IDS_V7` is every registered faction. The setup's
   selects and tribe grid, its opponent counts (1 to 8), the campaign
   roster, the title scene, and the Gallery read that list and needed no
   other change. The list stays, empty, for the next faction registered
   ahead of its interface. It is read by the interface only: no state,
   save, replay, or map depends on it, so there is no new identity.
2. **Nine seats** were already legal in the engine since E1
   ([section 17.8](#178-g-consistency-with-the-current-rules-and-nine-seats));
   the setup screen derives its counts, sizes, Crowded marks, and village
   lines from the engine's map-scale queries, so they follow. Alliances
   (every AI allied against the player) and the AI head start apply to all
   eight opponents, as to fewer.
3. **The tribe picker** is nine cards in one row on a desktop and three rows
   of three on a phone.
4. **The faction chip** "Cultists" in the leaderboard is emerald ink on the
   mint fill (`--pw-emerald`, `--pw-emerald-fill`), the Cult's hue.
5. **Music and sound were stand-ins.** U4 shipped with no Cult theme: a
   Cult player heard the **Undead theme** (`STAND_IN_THEME_FACTIONS_V1`),
   the nearest in mood to the mock-sinister procession of
   [section 14.2](#142-colour-looks-sound-music), and the Gallery's Sounds
   tab showed the Cultists' theme as "Coming soon". **Since bead
   `pulp_wars-mch9.25`** the Cult has its own theme (`theme.cultists`,
   encoded from the user's master of 2026-10-10): it plays in a Cult
   player's match, on New game once the Cult is chosen, and from its
   Gallery row, and the stand-in table is empty. The sounds were
   stand-ins until bead `pulp_wars-mch9.24` (below); the Cult Battleship
   fires the Human cannonball.
6. **The Stargazer has no animation preview in the Gallery**: the preview
   plays a unit's attack or an ability that needs only the unit and a
   target, and the Stargazer has neither (Star-fall needs a circle).
7. **The campaign roster** lists the Cult, locked: no mission unlocks it.

**As built by `pulp_wars-mch9.24`** (sounds and three marks; no rule, no AI
and no identity changed).

1. **Ten sounds of the Cult's own**, the `cult.*` ids of
   [Sound, "The Cultists' own sounds"](../ui/SOUND.md#the-cultists-own-sounds):
   Ribbit (a croak), Pamphlets (paper), Proclaim (a horn for "KNEEL!"; no
   voice and no speech synthesis), a Horror summoned, the Herald arriving,
   the star in flight (its burst stays the game's explosion), a strand
   breaking (a snap), a daemon Unbound (the gong), a Tentacle rising or
   sinking, and Sacrifice and Seize (which had no sound). Each is a short
   clip cut from the licensed bundle with the checked-in script, chosen
   from names and measurements and never by ear, with one to two more to
   compare in the Gallery's Sounds tab under **Cultists**. The croak is
   the least certain: the bundle has no frog, so a squeak of wet rubber
   that measures like one stands in. Not in the bundle and left out: the
   taut violin string of a strand forming (silent, as before) and the
   deep laugh of Unbound.
2. **Kept:** Behold! and Pick Me! (the rally call), Boo! and Grab (the
   boing), a rite begun (the dark chord), a fizzle and a unit consumed
   (the puff), Switcheroo (the sparkle). The Cult Battleship's broadside
   keeps the Battleship's cannon, explosion and cannonball: a gondola with
   a gun fires a cannonball, and one broadside reads the same in every
   fleet.
3. **The Cowed banner's shutters are drawn in code** at every size: two
   cream leaves on a dark plate with louvre slits (two or three a leaf).
   The `ICON:STATUS:COWED` raster, a round window, was a dark dot at the
   banner's 13 to 20 px and is no longer drawn on the board.
4. **Aiming the Great Summoning, the player's own chanters read "Chants"
   and nothing else.** Every chanter's tile is a legal mark, so each also
   read "+2 Favour". The label returns on a chanter's tile once it is the
   chosen mark (it is then what Begin would do), and the cursor's sentence
   says it throughout.
5. **The unit a Tentacle slaps next wears the daemons' eye**: the weakest
   unit beside it as the board stands, by the engine's own slap rule over
   the units in sight, for every viewer. A Tentacle with nobody beside it
   marks nobody.

## 15. Normal AI

The Normal AI is deterministic, reads only the public view and previews,
and has **no memory between turns**
([current rules, section 16](RULESET_7_CURRENT.md#16-normal-ai-summary);
[Normal AI](../architecture/NORMAL_AI.md)). Everything the Cult needs is on
the board: strands, Control, grips, rituals, marks, and Favour are public.
A new gated module, `src/ai/v7-cult.ts`, holds the Cult rules. It is a
**baseline designed from judgement and from the lessons of the other
factions' passes, not tuned by simulation**: no match is played to set a
number in it, and its tests are hand-built positions.

### 15.1 The gate and the lessons of the other factions

- **On the army policy from the first AI bead** (the Candy lesson). `CULT`
  joins `ARMY_PLAY_FACTIONS_V7` in bead A1, before the faction is offered
  anywhere, so a match with a Cult seat keeps every other seat on the
  army rules. (A match with a Candy seat still keeps the older policy for
  every seat today; the Cult must not add a second such drag.) Every Cult
  rule is gated on a Cult viewer; the rules against the Cult (15.5) are
  additive candidates gated on a visible Cult unit or mark; nothing else
  of another seat's research, production, or scoring changes.
- **Research order** (`ARMY_RESEARCH_ROLES_V7.CULT`): Summoner, Hexer,
  Idol Bearer, Familiar, Chosen, Stargazer, Caller. From a Gathering
  opener: Leadership, Hunting, Hexers, Crafting, Warding Circles,
  Familiars, Harvest Rites, Engineering, the Chosen, Forestry, Stargazers,
  Raiding, Callers. The Stars Are Right is the first late technology, due
  once Favour has reached 12. With a hostile `RAIDER`- or `KNIGHT`-role
  unit in sight before the seat has Hexers, Hunting and Hexers go first
  (`WANTED`), the pattern of the Goblin seat's Orc Brute rule.
- **The army** (`armySharesV7`, first guesses, not tuned): 45% line
  (Initiates and the Chosen), 20% Hexers, 10% Idol Bearers (no more than
  the seat owns cities, the Musk Ox cap), 10% Stargazers, 10% Callers,
  Summoners 1 for every 6 units (at least 1 once Leadership, at most 3);
  one Familiar for 5 units, 2 at most.
- **Bodies first** (the Undead lesson): the seat counts its robed
  cultists that capture; short of bodies it trains Initiates before
  research and takes the Militia (two Initiates) at level 2; it takes the
  Familiar at level 3 and the Thing at every level from 5 (a body that
  grips).
- **Weak links** (the Dinosaur, Ice Folk, and Dwarf Knight-ride lesson):
  every robed cultist under 15 HP at its maximum (the Initiate, Hexer,
  Summoner, Stargazer, Caller) is a weak link of a kill chain at any HP (a
  Knight kills each at full HP); the Chosen and the Idol Bearer are
  escorts. Channellers and chanters do not end a Move next to each other
  while a visible enemy with Overrun can reach them (`armyChainSpacingV7`),
  so one Knight cannot ride through a whole circle.
- **Contact with company** (the Goblin mob lesson): an Initiate does not
  step beside an enemy where the visible enemies kill it unless another
  own unit stands beside that enemy or can still come; a Seizure's holder
  and a Pamphlets capture are exempt.
- **Shooters and the back row out of reach** (the Ice Folk and Dwarf
  lesson): a Hexer, Stargazer, or Summoner makes no Move into a visible
  hostile melee unit's reach with no own line, defender, or Chosen nearer
  to the enemy, nor into the reach of a unit with Overrun from outside
  it; exempt are the Move from which a Hexer's shot kills and a Summoner's
  Move to a Seizure.

### 15.2 Channel first, and keep the channellers safe and spare

The AI runs these steps **before** its ordinary army play, every turn. No
robed cultist is given any other action until the channel plan has
claimed the ones it needs.

1. **Count the upkeep.** For each own bound daemon (the Herald first, then
   Horrors by unit ID), the wanted strands are **Control + 1** (Herald 4,
   Horror 2): one spare, so that one hit never unbinds it. With too few
   robed cultists it wants Control.
2. **Plan the daemon's move first.** A daemon may end its Move (and make
   its attacks) only on a tile within **4** tiles of at least its wanted
   strands' worth of candidate channellers (robed cultists not yet
   assigned, nearest first); this keeps them able to step to within 3.
   Among such tiles it takes the best attack by the ordinary scoring (the
   Herald's two attacks scored together, kills first) and, all else equal,
   a tile where a visible enemy unit is nearer to it than any own unit.
3. **Assign channellers.** The nearest unassigned robed cultists that can
   reach a tile within 3 of the daemon's new tile are assigned. Each
   prefers a tile next to an own Idol Bearer (which then raises its idol),
   then a tile outside every visible enemy's threatened tiles
   (`queryThreatenedTilesV7`), then one not next to another channeller,
   then the farthest from the enemy. Each moves and channels. A Thing
   next to an assigned channeller grips it, and that channeller then
   counts three (the seat still wants one more strand from elsewhere for
   the spare).
4. **A daemon that cannot be held** (fewer than Control strands can reach
   it) is **released toward the enemy**: it moves to the tile that puts the
   nearest visible enemy unit nearer to it than any own unit, and the
   assigned cultists instead move away from it. The AI never leaves its
   own units nearest to a daemon it cannot hold, when another legal tile
   exists.
5. **Bind again** an Unbound daemon that is not Furious only when Control
   robed cultists can all reach tiles within 3 of it this turn and none of
   those tiles is the daemon's current target.

### 15.3 Summon only what it can hold

- **Horror:** when Favour is 5 or more, a Summoner has a robed neighbour
  that has not acted, and after the summoning the seat still has a spare
  robed cultist for every daemon's Control + 1. Next to a visible enemy
  only when the Summoner and its helper are not the Horror's nearest units
  if it broke.
- **The Great Summoning:** only when Favour is 20 or more, the seat has
  The Stars Are Right, a Summoner already has three robed neighbours that
  have not acted, no visible enemy unit can reach any participant or the
  mark next turn, and the seat has four robed cultists to spare for the
  Herald's upkeep beyond every other daemon's. When Favour is 20 or more,
  idle cultists at home end their Moves next to the capital's Summoner.
  The mark is a tile surrounded by own units, never one an enemy can reach.

### 15.4 Everything else, in simple high-value ways

| Mechanic   | The AI's rule                                                                                                                                                                                                                                                                       | Honest flag                                  |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| Seize      | Always, when legal (a free kill at double Favour), before ordinary attacks on that unit. Hexers frog an enemy next to a Summoner and a holder first when the beating and the Seizure can follow this turn.                                                                          | Plays it well                                |
| Sacrifice  | (a) An own unit that a visible enemy can kill this turn and that cannot retreat; (b) an Initiate beyond the seat's wanted channellers + 2, when Favour is within its value of 5 or 20 and the Summoner has nothing better. Never a city's last defender while an enemy is within 3. | Plays the plain cases                        |
| Offering   | A city with population 2 or more, at its unit limit or with nothing to train, when Favour is short of the next threshold and no enemy is within 3.                                                                                                                                  | Simple and safe                              |
| Star-fall  | The tile with the most enemy value on its nine tiles, preferring fortified units, siege units, and Eggs, with no own unit there; own units never end a Move under an own mark.                                                                                                      | Adequate; it cannot guess who will walk away |
| Ribbit     | First the enemy unit that can kill an own channeller next turn, then the one a Seizure can follow, then the strongest melee unit in reach.                                                                                                                                          | Plays the plain cases                        |
| Switcheroo | Pull a broken enemy next to a Summoner and a holder; else drop an enemy siege or ranged unit beside two own melee units; never moves a channeller.                                                                                                                                  | Misses the clever ones                       |
| Tentacle   | The tile beside the most enemy value whose weakest neighbour is an enemy, with no own unit within 1; enemy siege and ranged units first.                                                                                                                                            | Plays the plain cases                        |
| Behold!    | An Idol Bearer next to two or more channellers that a visible enemy can hit raises its idol instead of channelling.                                                                                                                                                                 | Plays it well                                |
| Pick Me!   | A Chosen next to a channeller, with a hostile melee unit able to reach that channeller, taunts instead of attacking (unless its attack kills).                                                                                                                                      | Plays it well                                |
| Boo!       | A Horror with two or more hostile living units around it and no own living unit around it; or one beside an enemy center whose garrison it can move, with an own capturer able to step on.                                                                                          | Plays the plain cases                        |
| Proclaim   | The Herald's second attack when no second kill is on offer and a hostile city within 3 could train next turn.                                                                                                                                                                       | Plays it well                                |
| Pamphlets  | The ordinary Capture, offered one turn earlier; the village hunt sends Initiates first.                                                                                                                                                                                             | Plays it well                                |
| Anchor     | Always grips an assigned channeller next to the Thing.                                                                                                                                                                                                                              | Plays it well                                |

### 15.5 Against the Cult (every other seat)

- **Hunt the strands.** A visible channeller is a target worth the value of
  the daemon it holds divided by the strands to spare (holding strands −
  Control + 1; a gripped channeller counts its three); any hit counts, so
  a ranged shot on an unwarded channeller outranks an ordinary attack.
  Under a raised idol, the Idol Bearer is hit first (one hit drops the
  ward). A circle's leader and chanters are scored the same way.
- **Stand on the X.** A unit with more than 5 HP (or not living) that can
  end its Move on a visible Great Summoning mark does so, with the
  priority of a kill of the leader.
- **Never stand nearest a daemon about to break.** A unit avoids ending a
  routine Move as the eye-marked target of an Unbound daemon or of a bound
  one short of its Control, as it avoids the Spider today; after a turn
  that broke a strand, units pull back so the channellers are nearest.
- **Step out from under a star.** A unit under a visible Star-fall mark
  steps out when it can.
- **Do not fight the Herald.** Never attack a bound Herald unless the
  attack kills it; spend those units on its channellers. Attack an Unbound
  daemon only when the attacks this turn kill it.

### 15.6 As built: A1, the Cult seat on the army policy (`pulp_wars-mch9.9`)

Bead A1 implements [section 15.1](#151-the-gate-and-the-lessons-of-the-other-factions)
and nothing of 15.2 to 15.5. No rule changed and the ruleset identity did
not move (an AI policy change never moves it). No match was played: every
rule below is a decision on a hand-built state in
`tests/unit/ruleset-v7-cult-ai.test.ts`. The numbers and the unit
predicates are in `src/ai/v7-cult.ts`; the hooks are `armyCultSeatV7` and
the rules it gates in `src/ai/v7.ts`, and the list, the order, the shares,
and the counts in `src/ai/v7-army.ts`.

1. **The gate.** `CULT` is in `ARMY_PLAY_FACTIONS_V7`: both seats of a match
   with a Cult seat play the army rules, and every registered faction is in
   the list. The Cult is still offered nowhere.
2. **Research order** (`CULT_RESEARCH_ROLES_V7`): as specified. From a
   Gathering opener with no enemy in sight the seat names Leadership,
   Hunting, Hexers, Crafting, Warding Circles, Familiars, Harvest Rites,
   Engineering, the Chosen, Forestry, Stargazers, Raiding, Callers, the
   thirteen of 15.1 in its order. Four rules are the Cult's own:
   - Leadership is the second technology: a Cult seat is left out of the
     other "bodies first" seats' rule of one growth technology before their
     first unit (`armyUndeadGrowthFirstV7`). The shared "economy first" rule
     still buys one growth technology the seat's land can use after
     Leadership and before Hexers, so on fertile or wooded land Harvest
     Rites or Forestry moves forward.
   - Harvest Rites is named before the Chosen's two technologies once
     Leadership is owned.
   - With a hostile land unit of the `RAIDER` or `KNIGHT` role in sight and
     no Hexers, the next technology is the first step to Hexers
     (`cultHexersWantedV7`), on the seat's ordinary research tempo. The role
     decides, not the unit's speed: a Human Knight and a Goblin Scrap Buggy
     both count.
   - The Stars Are Right is named before the shared late technologies
     (Pathfinding first) once every unit of the order is unlocked, an enemy
     army is in the field, and Favour has reached 12
     (`CULT_STARS_FAVOUR_V7`). Below 12 the shared list applies, and it ends
     with The Stars Are Right anyway.
3. **The army.** The shares are 45 line, 10 Idol Bearers, 20 Hexers, 10
   Stargazers, 10 Callers (`CULT_ARMY_SHARES_V7`; they add up to 95, the
   Summoners and Familiars being counted apart), the same against fragile
   enemies. One Summoner for every six units, at least one and at most
   three; one Familiar for five units, two at most. Two caps were added by
   judgement: the Idol Bearers are capped as the Musk Oxen are (no more than
   cities, nor than a third of the army), as specified, and the Chosen at
   **one for every two Initiates** (`cultChosenCappedV7`, the Martian and
   Candy rule), which the spec did not name: without it a seat with the
   Chosen's technology buys the dearer unit of its line class only, and the
   Initiates are the channellers and the 2-Coin bodies.
4. **Bodies first.** The seat counts its robed cultists (`cultRobedV7`: not
   the Familiar, the Thing, or a daemon); with fewer than its cities and two
   more it trains before it researches and keeps no Coins for a technology.
   At level 2 it takes the Militia while short of bodies (or threatened, or
   with fewer than two units a city: the shared rule). At level 3 the shared
   rule applies: the Familiar, except that a threatened city takes its
   Walls. At every level from 5 it takes the Thing, also with a Thing for
   every city already.
5. **Weak links.** Every robed cultist under 15 HP at its maximum is a weak
   link of a kill chain at any HP (`cultWeakLinkV7`), so the shared spacing
   cost (`armyChainSpacingV7`) applies to it inside the reach of a unit with
   Overrun; the Chosen and the Idol Bearer are escorts (`cultEscortV7`) and
   are drawn beside them. The Familiar (8 HP) is not robed and is left to
   the shared rules.
6. **Contact with company.** The rule holds a Cult seat's Initiate and
   every other unit of it that strikes after a Move (the Familiar, the
   Summoner, the Caller, the Chosen): a wider set than "an Initiate", by
   judgement, because the reason is the same for each. Company is another
   own unit beside that enemy, or one that can still come. A Move onto a
   village (a Pamphlets capture) or a center is exempt. **The Seizure
   holder's exemption is left to A2**, which makes the Seizure (built:
   section 15.7).
7. **The back row out of reach.** A Hexer, a Stargazer, and a Summoner
   (`cultBackRowV7`) are all held by the whole rule. Exempt: the Move from
   which the unit's attack kills, and a Move onto a center or a village.
   **The Summoner's Move to a Seizure is left to A2** (built: section
   15.7). The Stargazer is also
   a siege unit to the shared policy, whose rule keeps it four tiles from
   its objective until a unit with Defense 2 or more (a Chosen, an Idol
   Bearer, the Thing) can stand beside its tile; an Initiate (Defense 1.5)
   is no such screen. Star-fall reaches 2 to 4 tiles, so A3 must decide how
   a Stargazer comes up (decided: [section 15.8](#158-as-built-a3-the-cult-seats-rituals-and-tricks-pulp_wars-mch911),
   rule 8).
8. **What a Cult seat does not do yet.** The policy still offers none of
   Sacrifice, Seize, Offering, Summon, Channel, Behold!, Anchor, Boo!, a
   ritual, or Proclaim (`isPolicyCandidate`), so a Cult seat plays its
   cultists as plain units, gains Favour only from a Chosen's Martyr, and
   trains Summoners and Stargazers it has no use for until A2 and A3. That
   is why the Cult stays hidden from the setup screen. (Bead A2 plays the
   first seven: [section 15.7](#157-as-built-a2-the-cult-seats-own-commands-pulp_wars-mch910);
   bead A3 the rest: [section 15.8](#158-as-built-a3-the-cult-seats-rituals-and-tricks-pulp_wars-mch911).)

### 15.7 As built: A2, the Cult seat's own commands (`pulp_wars-mch9.10`)

Bead A2 implements [section 15.2](#152-channel-first-and-keep-the-channellers-safe-and-spare),
the Horror of [section 15.3](#153-summon-only-what-it-can-hold), and the
Seize, Sacrifice, Offering, Behold!, and Anchor rows of
[section 15.4](#154-everything-else-in-simple-high-value-ways). No rule
changed and the ruleset identity did not move. No match was played: every
rule below is a decision, or the one turn the seat plays, on a hand-built
state in `tests/unit/ruleset-v7-cult-channel-ai.test.ts`. The plan is
`cultPlanV7` in `src/ai/v7-cult-channel.ts`; `src/ai/v7.ts` applies it
(`cultPlanForV7`, the Cult block at the end of `scoreCommandWithContext`,
and the first lines of `isPolicyCandidate`).

1. **How "before its ordinary play" is built.** The Normal AI chooses one
   command at a time and remembers nothing. So the plan is made again at
   every decision, from the public view and the commands the engine offers:
   it names the **steps** it wants now (each an offered command, with a
   priority above every ordinary one), the units it **holds** (a held unit
   is given no other command), the broken enemies it keeps for a Seizure,
   and where each own daemon may end a Move. A step is a candidate whatever
   the general Move rules of the army policy say (the plan has claimed that
   unit). The policy reads the view and the public previews
   (`previewSeizeV7`, `previewSacrificeV7`, `previewRampageV7`, the combat
   preview), imports no reducer, and draws nothing from the PRNG.
2. **The order of a Cult turn**, by priority: a Seizure and the Move that
   makes one legal (4000); a daemon that cannot be held, and the own units
   that step away from it (3990, 3980); the own bound daemons' ordinary
   commands (their ordinary priority plus 2000, so a daemon moves and
   attacks before its channellers are placed); Anchor (1950); the
   channellers' Moves and Channels (1940); Bind again (1930); Behold!
   (1920); Summon (1910); the Sacrifice of a spare Initiate (1900); the
   Offering (1890); then the ordinary play (1305 and below); and last of
   all, just above End Turn, the Sacrifice of a doomed unit (5).
3. **Channel first.** A candidate channeller is an own robed cultist in
   land form that has not used its action and holds no strand; it can
   channel a daemon when the engine offers it the Channel, or a Move that
   ends on land within 3 of the daemon. Pass 1 gives each bound daemon its
   Control (the Herald first, then the Horrors by unit ID), pass 2 gives
   each one strand to spare from the cultists that are left ("with too few
   it wants Control"). The nearest come first, except that a cultist that
   has moved already comes before the others (it came for this), and **an
   Idol Bearer and a Summoner come last** (decided here: the one may raise
   its idol, the other Seize, Summon, or Sacrifice). The unit on an own
   center channels from its center or not at all. An assigned channeller
   takes the tile of section 15.2 step 3 (next to an own Idol Bearer, then
   unthreatened, then not next to another channeller, then the farthest
   from the enemy), then one next to a Thing that grips nobody, then where
   it stands. It is held: it moves, channels, and does nothing else.
4. **The daemon's move.** A bound daemon's Move and attack are chosen by
   the ordinary scoring and made first. A Move, and an attack whose kill
   advances it, is refused unless the tile is within 3 of every cultist
   that channels it already and within 4 of as many free cultists as it
   still wants (within 3 for one that has moved). **Not built:** the
   Herald's two attacks scored together, and the preference for a tile
   where an enemy is nearer than any own unit; both wait for the Herald's
   bead (A3; built for the Herald: [section 15.8](#158-as-built-a3-the-cult-seats-rituals-and-tricks-pulp_wars-mch911),
   rule 9).
5. **A daemon that cannot be held** (fewer strands than its Control can
   reach it where it stands). First, decided here: **it goes back** when a
   Move brings it within 4 of enough free cultists. Otherwise it is
   released toward the enemy: the offered tile with the greatest lead of
   the nearest visible enemy over the nearest own unit, if that is better
   than where it stands. When it stays, the own units that would be its
   nearest (no farther than the nearest enemy, and within 4) step away one
   at a time, to the farthest tile they are offered; the unit on a center
   and a claimed channeller stay.
6. **Bind again.** An Unbound daemon that is not Furious is bound when the
   cultists the bound daemons leave can bring its whole Control this turn;
   they walk up and channel one after the other, before anything else.
   **The clause "none of those tiles is the daemon's current target" is not
   applied** (decided here): a bind that completes in the turn it starts
   makes no rampage on the way, and the nearest cultist is the daemon's
   target in nearly every position, so the clause would forbid the bind
   whenever it is possible. The seat binds with its Control only (no spare
   that turn).
7. **Anchor.** A Thing always grips a channeller beside it, at once after
   that cultist's Channel. A gripped strand counts three; the seat then
   still wants one strand from another cultist. With too few cultists for
   a daemon's Control, one of them is sent to a tile beside a Thing that
   grips nobody and the Thing waits for it (a Herald is held by two
   cultists and a Thing). A Thing that grips makes no Move, and no kill
   that advances it, away from its cultist.
8. **Summon.** A Horror, when: Favour is 5, a Summoner has a helper (the
   engine's offer), no channeller is still to be placed, the seat's robed
   cultists number at least every bound daemon's Control + 1 and two more,
   and, decided here, **an enemy unit or center is within 6 tiles of the
   Summoner** (a Horror costs two actions a turn for as long as it lives;
   it is summoned at the front). The tile is the one nearest the enemy, the
   helper the cheapest cultist. A tile beside an enemy unit is taken only
   when the unit the Horror would go for there (the nearest; a tie to the
   own seat, then to the fewest HP, then to the lowest ID) is neither the
   Summoner nor the helper. **The seat does not save Favour for the Great
   Summoning yet**: with 5 Favour and the conditions met it summons a
   Horror (A3 decides when to wait for 20; decided:
   [section 15.8](#158-as-built-a3-the-cult-seats-rituals-and-tricks-pulp_wars-mch911),
   rule 3).
9. **Sacrifice.** (a) An own unit beside a Summoner that the visible
   enemies' next turn kills where it stands, and that has no offered Move
   to a tile where it lives, is offered up **last of all** (after its own
   attack and every other command of the turn); its Summoner is held for
   it. (b) An Initiate, when the seat fields more robed cultists than its
   daemons' Control + 1 and two more, and its value brings Favour to 5, or
   to 20 with The Stars Are Right. Never a unit that holds a strand, and
   never **the unit on an own center with a visible enemy within 3** (the
   reading of "a city's last defender" decided here).
10. **Seize.** An offered Seizure is made first, the richest first, and no
    attack on a broken enemy that can be Seized is a candidate. With none
    offered, the seat makes the one Move that leads to one this turn: a
    holder steps beside the broken enemy first, then the Summoner. The
    plan asks `previewSeizeV7` on the projected board, so whatever the
    engine calls broken (a frog at half its HP, from E6) is followed
    without a change here. A claimed channeller and the unit on a center
    are not sent. Both exemptions that A1 left are in: the holder's Move is
    exempt from "contact with company" (`armyDinosaurContactHeldV7`) and
    the Summoner's (and the holder's) from "the back row out of reach"
    (`armyIceFolkShooterHeldV7`). **Not built:** the Hexer's frog before a
    Seizure (Ribbit is A3's; built:
    [section 15.8](#158-as-built-a3-the-cult-seats-rituals-and-tricks-pulp_wars-mch911),
    rule 12).
11. **Offering.** A city whose Offering the engine offers, at its unit
    limit or with no unit on offer to train, with no visible enemy within
    3 of its center, when Favour is below 5, or below 20 with The Stars Are
    Right. Decided here: **only with a Summoner on the board and the robed
    cultists to hold one more Horror**, else the Favour buys nothing and
    the population is gone for good. The same condition gates (b) above.
    (Paced since the first real matches: one a round at most, one every
    other round on average; [section 15.10](#1510-as-built-the-corrections-from-the-first-real-matches-pulp_wars-mch927),
    rule 3.)
12. **Behold!** An Idol Bearer with its action, next to two or more own
    cultists that hold a strand and stand on a tile a visible enemy can
    attack next turn, raises its idol, once every channeller is placed.
13. **What a Cult seat still does not do.** The policy offers no ritual, no
    Proclaim, and no Boo! (`isPolicyCandidate`; bead A3), and no other seat
    played against the Cult's mechanics yet (bead A4, built:
    [section 15.9](#159-as-built-a4-every-seat-against-the-cult-pulp_wars-mch912)).
    The Cult stays hidden from the setup screen. (Bead A3 plays them:
    [section 15.8](#158-as-built-a3-the-cult-seats-rituals-and-tricks-pulp_wars-mch911).)

### 15.8 As built: A3, the Cult seat's rituals and tricks (`pulp_wars-mch9.11`)

Bead A3 implements the Great Summoning of
[section 15.3](#153-summon-only-what-it-can-hold), what bead A2 left of
[section 15.2](#152-channel-first-and-keep-the-channellers-safe-and-spare)
(the Herald's two attacks), and the Star-fall, Ribbit, Switcheroo,
Tentacle, Pick Me!, Boo!, Proclaim, and Pamphlets rows of
[section 15.4](#154-everything-else-in-simple-high-value-ways). No rule
changed and the ruleset identity did not move. No match was played: every
rule below is a decision, or the one turn the seat plays, on a hand-built
state in `tests/unit/ruleset-v7-cult-rituals-ai.test.ts`. The rules are
`cultRitualPlanV7` in `src/ai/v7-cult-rituals.ts`, one part of the Cult
seat's plan (`cultPlanV7` calls it once the channel plan and the Seizure
have claimed their cultists); `src/ai/v7.ts` gained one tool for it (which
tiles one visible unit can attack next turn) and nothing else.

1. **How it joins the plan.** Each rule adds steps (an offered command
   with a priority) and holds, as in section 15.7. None of `BEGIN_RITUAL`,
   `PROCLAIM`, `BOO`, `RIBBIT`, `SWITCHEROO`, `TENTACLE`, or `PICK_ME` is a
   candidate but as a step (`isPolicyCandidate`), so a seat that is no Cult
   seat of the army play picks none. The plan reads the public previews
   (`previewBeginRitualV7`, `previewProclaimV7`, `previewBooV7`,
   `previewRibbitV7`, `previewSwitcherooV7`, `previewTentacleV7`,
   `previewPickMeV7`, `previewSeizeV7`, the combat preview) and the pure
   predicates of `src/engine/v7/cult-hexes.ts`; it imports no reducer and
   draws nothing from the PRNG. A cultist the channel plan has claimed is
   never used for a trick or counted as a chanter.
2. **The order**, by priority, among the steps of section 15.7: the
   Herald's planned Move and its Proclaim (3970) and a Horror's Boo! (3950)
   come before the daemons' ordinary play; the Great Summoning and the
   gathering for it (1915) between Behold! and Summon; then, below the
   Offering and above every ordinary command, Ribbit (1880), Switcheroo
   (1875), the Tentacle (1870), Pick Me! (1865), Star-fall and the chanter
   that comes for it (1860), and an Initiate's step onto a village (1855).
   A Herald that has neither moved nor attacked and has nobody to attack
   Proclaims after every ordinary command of the turn (10).
3. **Favour is saved for the Great Summoning** (decided here; A2 summoned a
   Horror with every 5). The seat keeps its Favour when it has The Stars
   Are Right, a Summoner on the board, the robed cultists to hold a Herald
   beyond every other daemon's Control + 1 (four more), and **10 Favour or
   more** (`CULT_SAVE_FAVOUR_V7`, half the price). Then it summons a Horror
   only from what is above 20 (so with 25). Below 10 Favour it summons
   Horrors as before: a seat at the front spends its 5s, and one that has
   gathered 10 goes for the Herald. A2's Sacrifice of a spare Initiate and
   its Offering already work toward 20 with The Stars Are Right.
4. **The Great Summoning** is begun when the seat is saving, has 20 Favour,
   no channeller is still to be placed, and a Summoner has three chanters
   or more (every own robed cultist beside it that has not acted joins:
   the engine's rule), none of them claimed by the plan, with **the
   Summoner, every chanter, and the mark outside every visible enemy's
   threatened tiles**. The mark is a free tile (so the forecast is
   `ARRIVES`: the seat consumes nobody, and marks no tile with a broken
   enemy, which rests 2 HP and blocks), the one with the most own units
   around it, then the farthest from the enemy. The Herald must arrive with
   its Control in strands (the preview). "Four robed cultists to spare" is
   the saving rule's count: the circle itself is those four.
5. **Gathering.** With 20 Favour and no circle to begin, the seat takes
   the Summoner nearest an own center that no visible enemy can attack
   (one with the most chanters first). The cheapest free robed cultists
   that can end a Move beside it on a tile no enemy can attack come, one at
   a time. When enough can come this turn to make three, the Summoner and
   the cultists beside it are held for it and the circle begins in the same
   turn (a chanter may have moved); with fewer, those that can come do, and
   nobody is held. "Idle at home" is read as: not claimed by the plan, not
   on an own center, and with such a Move.
6. **Under an own mark.** No own unit ends a Move on the mark of an own
   Great Summoning (it would be consumed, or block the arrival), nor on a
   tile under an own star (`CultPlanV7.mayEnd`). The advance after a kill
   is not held by this.
7. **Star-fall.** A Stargazer that has not moved looks at every explored
   tile 2 to 4 tiles away with no own or allied unit on its nine tiles. A
   tile is worth the hostile units under it: twice its cost for a unit the
   star kills as the board stands, else its share of the damage, and half
   as much again for a unit that is likely to be there still (a siege unit,
   an Egg, a unit on a Field Defense, a fortified tile, or a center). **One
   unit in the open is no target** (decided here: it walks away): a mark
   needs two hostile units, or one that stays. The best mark is checked
   against the preview, the Stargazer is held (a leader that moved leads no
   star), and the star is begun above the ordinary play, so every unacted
   robed cultist beside the Stargazer chants. A unit without a cost (a
   giant, a daemon, an Egg) counts 12.
8. **How a Stargazer comes up** (left open by A1). It keeps the shared
   siege rule: four tiles from its objective until a unit with Defense 2 or
   more can screen it. Four tiles is the reach of a star, so nothing was
   added to its Moves. What was added is its chanter: **a Stargazer with a
   mark and nobody beside it calls one free cultist** (the cheapest, then
   the nearest) to a tile beside it that no enemy can attack, and the star
   falls in the same turn.
9. **The Herald's two attacks** are scored together through its Move (it
   cannot move after an attack). Before it has moved or attacked, each
   tile it may end on (section 15.7 rule 4) and its own are scored by the
   two best attacks from there, read from the combat preview on the
   projected board: the kills, then the value killed, then the attacks it
   has a use for (a Proclaim counts for one that is left over), then the
   damage, then **a tile where a visible enemy is nearer to it than any own
   unit** (section 15.2 step 2's preference, for the Herald). It moves
   only to a tile that is better than its own; its attacks are then the
   ordinary scoring's, kills first. The preference is not applied to a
   Horror's Moves, which stay the ordinary scoring's.
10. **Proclaim.** After its first attack, when no attack on offer kills:
    the hostile city within 3 of the highest level, then the nearest, never
    one whose center an own unit stands on. A Herald that has moved and has
    nobody to attack Proclaims at once; one that has not moved does so last
    of all (rule 2), so its Move is not given up. "Could train next turn"
    is read as: not Cowed already (the engine's offer).
11. **Boo!** A Horror whose Boo! moves two or more hostile units, or the
    garrison off a hostile center while an own unit that captures stands
    beside that center and has not moved. Decided here: **never with an own
    or allied unit on its eight tiles** (in either case), and **not in
    place of an attack that kills**. The capturer's step onto the center is
    the ordinary play's.
12. **Ribbit**, by a Hexer the plan has not claimed, in this order: the
    enemy that can attack an own channeller or chanter next turn (decided
    here: **any hit**, not only a kill, since any loss of Hit Points breaks
    the strand; the most cultists first); then the enemy a Seizure can
    follow this turn; then the strongest melee unit in reach (by cost).
    **Not in place of a shot that kills.** "A Seizure can follow" is: a
    Summoner with its action and a holder can each stand beside it this
    turn, and either it is at half its Hit Points already (checked with
    `previewSeizeV7` on the board as it would stand, the unit a frog), or
    the attacks offered on it now bring it there (their previewed damage
    against the unit as it is, which a frog only exceeds). The Seizure
    itself, and the stop of the attacks on a unit that can be Seized, are
    section 15.7 rule 10.
13. **Switcheroo** swaps with an enemy only (so never an own channeller):
    a broken enemy (5 HP or less, or a frog at half) that no Seizure
    reaches where it stands, when a Summoner and a holder can stand beside
    the Familiar's tile (checked with `previewSeizeV7`); else an enemy
    ranged or siege unit when two own melee units that can still act stand
    beside the Familiar's tile and fewer than two beside the enemy's, and
    the visible enemy does not kill the Familiar where it lands.
14. **The Tentacle.** Among the offered tiles with no own or allied unit
    within 1 and a hostile unit beside them: the one whose slap (the fewest
    HP, `tentacleSlapTargetV7`) lands on a ranged or siege unit first, then
    the most hostile value around it. **Not in place of a kill** by the
    Caller.
15. **Pick Me!** As specified, once the channellers are placed: a Chosen
    beside an own cultist that holds a strand **or takes part in an own
    ritual**, which a hostile melee unit can attack next turn; not when the
    Chosen's own attack kills.
16. **Pamphlets.** The Capture needs no rule. "The village hunt sends
    Initiates first" is one step: an Initiate that can end a Move on a
    neutral village this turn does, before the ordinary play sends another
    unit there, unless the visible enemy kills it on that tile. An Initiate
    with a Monster within 3 tiles is left to the ordinary play (the hunt of
    a wounded Spider, the step away from a healthy one), and a cultist's
    walk to a village, a circle, or a Stargazer is no candidate when it is a
    Move the curiosity rules close.
17. **Not built, and what follows.** The seat does not walk a Hexer, a
    Familiar, or a Caller into reach for its trick (each trick is taken
    where the engine offers it); a Horror does not move to Boo; a
    Stargazer's star is not timed with a Boo! or a grab that holds its
    targets; a gripped Thing is not counted toward a Herald's upkeep
    before the circle. Every other seat against the Cult is bead A4
    ([section 15.9](#159-as-built-a4-every-seat-against-the-cult-pulp_wars-mch912));
    the Cult stays hidden from the setup screen.

### 15.9 As built: A4, every seat against the Cult (`pulp_wars-mch9.12`)

Bead A4 implements [section 15.5](#155-against-the-cult-every-other-seat)
for every seat, a Cult seat that faces another lodge included. (It is
numbered 15.9 because bead A3, the Cult seat's rituals, hexes, and tricks,
was written at the same time and takes 15.8.) No rule changed and the
ruleset identity did not move. No match was played: every rule below is a
decision, or the candidates of one decision, on a hand-built state in
`tests/unit/ruleset-v7-cult-against-ai.test.ts`, most of them shown again
with the module switched off (`setCultAgainstPolicyOptionsV7`). The policy is
`src/ai/v7-cult-against.ts`; `src/ai/v7.ts` applies it in four marked places
(the facts of the decision, one line of `isPolicyCandidate`, one of
`curiosityRejectsV7`, and one block at the end of `scoreCommandWithContext`,
before the Cult seat's own).

1. **The gate.** `cultAgainstFactsV7` reads the viewer's `cult` lists and is
   null unless the view holds a hostile bound daemon, a hostile circle, a
   star of another seat, an own frog, a hostile taunting Chosen, an own unit
   a Tentacle holds, or an own Cowed city. With null nothing is asked and a
   decision is byte for byte what it was (the test compares the whole
   candidate list of three views: plain Cult units in sight, a Cult seat to
   move, a match without a Cult seat). The policy reads the view, the public
   combat preview, and `previewRitualV7`; it imports no reducer and draws
   nothing from the PRNG.
2. **Hunt the strands.** A hit that breaks a hostile channeller's strand (any
   damage, or the kill of a warded one) adds the daemon's value (its Favour
   cost: Horror 5, Herald 20) times 4, divided by the strands to spare
   (holding strands - Control + 1; a gripped channeller's strand counts its
   three). Decided here: **the hit goes before the ordinary kills (priority
   1285, above the kill of a unit that threatens a city, below every
   capture) only when the attacks the seat is offered now can bring the
   daemon below its Control this turn** (`cultAgainstDecisiveV7`: the
   channellers a hit frees, heaviest first, need one attacker each). A hit
   that cannot keeps its ordinary priority and the added value: one shot at
   a daemon with two strands to spare is not put before a kill. The strands
   are checked at the Cult's next Start Turn, so a daemon brought below its
   Control this turn breaks loose there. An attack the attacker dies of is
   never put first.
3. **Under a raised idol** only a kill breaks a strand. The hit that drops
   the ward (any damage on the Idol Bearer) is put first (1286, just above
   the strand's) when the seat has one more attacker than the strands it
   must break; otherwise it only adds the value of the best strand it wards.
4. **A circle.** A hit on the leader of a Great Summoning, or on a chanter
   when it has only its three, ends it: priority 1287 and the Herald's
   value. A chanter it can spare is worth its share. A hit that ends a
   Star-fall (its leader, or its last chanter) is put before the ordinary
   attacks on a threatening unit (1245) when the star's forecast takes Hit
   Points from the seat's own units, and is an ordinary attack otherwise.
5. **Stand on the X.** The Move of a unit onto the explored mark of a
   hostile Great Summoning has the priority of the hit that ends it (1287)
   when the engine's forecast for the board after the Move says the arrival
   is `BLOCKED` by that unit (so a living unit at 5 HP or less, which would
   be consumed, is not sent, and nothing is sent to a mark that is blocked
   already); the sturdiest unit goes. **The unit that blocks a mark stays**:
   it makes no Move, and no attack whose kill would advance it.
6. **Step out from under a star.** The ring of every Star-fall of another
   seat (an ally's too: a star hurts everybody) is its mark and the eight
   tiles around. A unit in it has the step out at the priority of the step
   away from the Spider (1176: after its kills, before its other attacks),
   and no routine Move (priority 735 or less) ends in a ring from outside.
   A Fighter in the middle of a ring cannot leave it in one Move and stays.
7. **The eye mark.** For a hostile bound daemon with fewer holding strands
   than its Control (it breaks loose at its seat's next Start Turn), the
   policy computes the unit it would go for with the engine's rule (the
   nearest unit of a player in land form or an Egg, a tie to the daemon's
   own seat, then the fewest HP, then the lowest ID; the test compares it
   with `previewRampageV7`), within its Move and one. No routine Move ends
   as that unit. The unit that is it has a step to a tile where it is not at
   priority 890: **below every attack and above the routine Moves** (decided
   here), so a unit strikes first and pulls back if it still can; this is
   "after a turn that broke a strand, units pull back", read from the board
   because the policy has no memory. An Unbound daemon is left to the rule
   it had (item 9).
8. **Do not fight the Herald.** An attack on a hostile bound Herald that
   does not kill it is no candidate. Decided here, one exception: **a shot
   the Herald cannot answer, from a unit with no other attack on offer**
   (a Marksman with nothing else in range loses nothing by it).
9. **An Unbound daemon and a Tentacle** are lone monsters to the policy
   since E4 and E6 (`src/ai/v7-curiosities.ts`): no routine Move ends in an
   Unbound daemon's reach or beside a Tentacle, and each is attacked only
   for a kill this turn. Added here: **the unit a Tentacle holds may strike
   it** when the exchange does not kill the unit (it cannot leave, and the
   Tentacle slaps the weakest unit beside it again).
10. **A frog.** A unit with Tend Wounded (or Repair) beside an own frog
    Tends first (1290, before anything else moves): the frog is itself at
    once and has its turn. A frog that is not cured has the step to a tile
    where the visible enemy deals it less at priority 890, and makes no
    routine Move to a tile where it is dealt more. **Not built:** a Tender's
    walk to a frog it is not beside, and the Candy Top-Up as a cure.
11. **Pick Me!** The engine offers a bound unit no attack but the Chosen, so
    nothing forbidden is ever a candidate. The policy's Move values do not
    know of the taunt, so, decided here: **a Move that ends beside a hostile
    taunting Chosen, from a tile that is not beside it, has at most a routine
    Move's priority** (the kill it was made for may be refused), unless it
    ends on a settlement center, a village, or a treasure chest. A taunt
    ends at its owner's Start Turn, so it binds only the turn in which the
    policy sees it.
12. **A Cowed city** can train nobody this turn and has a Herald within 3:
    the unit on its center makes no Move (and no attack whose kill would
    advance it), and the Move onto an empty Cowed center of the seat's own
    has the priority of the Move onto an empty threatened city (1250).
13. **Left open.** No number here was tuned (no simulation). The policy does
    not: plan the several attacks of a kill of a bound Herald together;
    count the strands the Cult can form again in its own turn; choose which
    unit blocks a mark by anything but its Hit Points; walk toward a far
    mark over several turns; or weigh a step out of a ring or back from an
    eye mark against the danger of the tile it steps to.

### 15.10 As built: the corrections from the first real matches (`pulp_wars-mch9.27`)

The Cult seat was built on hand-built states only; its first real matches
were campaign mission 10 played by hand
([campaign design section 11.11](CAMPAIGN.md#1111-the-stars-are-right)),
which listed four things it did poorly. Three are corrected here; no rule
changed and the ruleset identity did not move. No match was played: every
rule below is a decision, or the one turn a seat plays, on a hand-built
state in `tests/unit/ruleset-v7-cult-corrections-ai.test.ts`, each shown
beside the state in which it does not apply, and each test was seen to fail
with its rule switched off.

1. **The lodge's center is held by its sturdiest unit.** The Thing in the
   Cellar walked off the Lodge's center and never returned; a Summoner, a
   Hexer, and an Initiate held it in turn while Idol Bearers stood beside
   it. The fix is the **general** Normal AI rule of the garrison of a
   watched center ([Normal AI, "The garrison of a watched center"](../architecture/NORMAL_AI.md#the-garrison-of-a-watched-center-pulp_wars-mch927-every-army-seat)),
   for every army seat: a center a visible hostile unit can strike next
   turn, or that one outside its own land stands within six tiles of, gets
   its best garrison (HP times Defense) from the own units within two tiles
   when its city does not train onto it; a unit the best is twice as good as
   does not step on in its place; a garrison with a unit twice as good
   beside it steps off for it, and on a ringed summit the weakest unit
   beside it leaves the ring first. Decided here for the Cult seat: **its
   capital counts as threatened as soon as it is watched** (the Lodge
   stands on a summit no enemy strikes in one turn, so the general rule
   would have put these steps below every attack), and a cultist's step off
   that center comes at **1912**, before the Summon (1910), the Sacrifice,
   and the Offering a Summoner on the center would make there (it cannot
   step off after its action). A garrison is a line or defender unit or a
   reward giant: for the Cult, by worth, the Thing (40 HP, Defense 3.5), the
   Idol Bearer, the Chosen, and the Initiate; a Summoner, a Hexer, a Caller,
   a Familiar, or a Stargazer never steps on as one (it is stepped off for
   one), a daemon never, nor a channeller that holds a strand (it channels
   from where it stands). On the recorded positions of the winning session
   (each Cult turn played by the new policy from the recorded state) the
   Idol Bearer steps onto the Lodge in rounds 6, 9, and 11 and the Thing in
   rounds 7, 8, 10, 16, and 17, the Summoner stepping off first; in rounds
   12 to 14 the Summoner on the center holds a strand of a Horror and stays.
2. **A Summoner does not kill its way into the enemy line**
   (`armyCultBackRowAdvanceHeldV7`). A unit of the back row (the Summoner;
   the Hexer and the Stargazer never advance) makes no attack whose kill
   advances it onto a tile another visible hostile unit can attack next
   turn, unless the visible enemy kills it where it stands anyway. Its kill
   where nobody else reaches, and its hit that does not kill, are the
   ordinary rules'. The Initiate, the Chosen, the Caller, and the Familiar
   are not held by it: they are the line.
3. **The Offering is paced** (`cultOfferingDueV7`). A lodge whose three
   cities started at their unit limit made an Offering in each of them
   every turn (the rule "at its unit limit or with nothing to train") and,
   with a spare Initiate Sacrificed, began the Great Summoning in round 2
   from 9 Favour. The policy remembers nothing, so the pace is read from the
   board: only the city whose turn it is offers (the seat's cities by ID,
   the round modulo their number: **one a round at most**), and only while
   the seat's Offerings so far (its cities' `offeredPopulation`, 2 each)
   times `CULT_OFFERING_PACE_ROUNDS_V7` (2) are below the round (**one every
   other round on average**, also for a seat that bought Harvest Rites
   late: its unused rounds give it no burst). From 9 Favour with The Stars
   Are Right the Offerings alone reach 20 in round 7 (a spare Initiate's
   Sacrifice at 18 can bring that to round 5), never in round 2. The
   conditions of section 15.7 rule 11 (a Summoner, the bodies, no enemy
   within 3) stand.
4. **A Horror leaving a `GUARD` zone is no bug.** A `GUARD` garrison is the
   first so many own land units inside the zone by unit ID
   (`guardGarrisonV7`); a Horror summoned later has a higher ID, so it is a
   free unit, and the free cultists follow it as its channellers. That is
   the directive as specified (the garrison stays, the free units act), and
   the mission welcomes it (it is how the player first meets one). Nothing
   was changed.

**Not built, and what follows.** With no hostile unit in sight the lodge's
center is not watched (the Thing walked off in round 1 with nobody near);
a seat with no memory cannot know of an army it has not seen, and a
guarding mission seat needs a starting reveal of its approaches. A
Summoner on the center that holds a strand stays there; the channel plan
does not yet move a channeller off a watched lodge for a better garrison.

## 16. Worked examples

All with the formula of section 13.2 of the current rules, full-HP units
on open ground unless stated.

### 16.1 The snowball: a bound Herald's turn

The Cult's Herald stands two tiles from a Human line: a Champion in the
open and a Guard on its walled center with a Field Defense (fortification
4). Four Initiates channelled it last turn from 3 tiles behind; two stand
beside an Idol Bearer that raised its idol.

1. **Start Turn:** four holding strands against Control 3: bound.
2. The Herald moves 1 and attacks the Champion: 15 of 15, dead, nothing
   back. Its second attack on the Guard ignores the 4 fortification levels:
   17 of 17, dead, the Field Defense destroyed. **Favour +9** (6 + 3).
3. Four Initiates step up and channel it again; the Idol Bearer raises its
   idol again.
4. Next turn the Herald steps onto the empty center (the city is
   besieged), kills a Fighter that came to retake it (+2), and Proclaims
   the next city within 3; the turn after, it captures the city. A Cult
   that began this turn at 7 Favour is at 18 two turns later.

### 16.2 The counterplay: breaking the strands

The Human answer to 16.1, on its turn: the two unwarded channellers stand
within reach, and every channeller is Candlelit.

- A Marksman shoots channeller A from 2 tiles: 5 of 10. **Broken.**
- A Catapult shoots channeller B from 3 tiles: 9 of 10. **Broken.**
- The two warded channellers stay: the Human could break them only by
  first hitting the Idol Bearer (a Marksman deals it 4 of 16: the idol
  drops) and then hitting each of them.
- The Human melee units step back, so the Herald's nearest units are the
  Initiates within 3.

**Cult Start Turn:** two holding strands against Control 3. **The Herald
is Unbound and Furious.** It rampages at once: an Initiate 10 of 10, dead;
second attack, another, dead. The Cult cannot bind it this turn. After the
round it rampages again in the neutral turn: two more cultists. Only on the
Cult's next turn can three robed cultists within 3 bind it, if any are
left. **That is the spectacular failure, caused by two shots.**

Had the Cult kept its channellers next to the raised idol (all four
warded), the Humans would have needed a third shot on the Idol Bearer
first, or two kills (a Knight on one Initiate, 10 of 10; a Catapult and a
Marksman on another, 9 then 1): a harder turn, never an impossible one.

### 16.3 A circle broken at the last moment

A Summoner and four Initiates begin the Great Summoning beside the
capital, 20 Favour paid. A Human Knight (Move 3) reaches the Summoner:
10 of 10, dead. **The ritual fizzles; 20 Favour is gone.** Had the Knight
reached only a chanter, three chanters would remain and the Herald would
arrive; the Knight, standing next to the circle, would then be the
Herald's nearest enemy. Had a Human Raider ended its Move on the mark
instead (12 HP, not Seizable), the ritual would also have fizzled.

### 16.4 Frog, beat, and Seize: the human sacrifice combo

A Human Knight (13 HP) has charged into the Cult's line. A Hexer frogs it
from 2 tiles (Ribbit). An Initiate hits the frog: 7 of 13, nothing back;
the Knight is at 6, half its HP or less. The Summoner, next to it with the
Initiate as the holder, **Seizes** it: the Knight dies, credited to the
Summoner; **Favour +18**, nearly a Herald. Against a Guard on a walled
center, the same frog lets an Initiate deal 7 instead of 2; a second hit
(8 of the 10 left) takes it to 2, and its Seizure pays 6.

### 16.5 Star-fall on a dug-in line

A Stargazer and three chanters mark a tile among three Human Fighters on
Field Defenses (12 HP each). Next Cult Start Turn the star lands: each
Fighter takes **8** (5 + 3), whatever its fortification, and the three
Field Defenses are destroyed. A Catapult shot on one of them would have
dealt 8 to that one alone. If the Humans had shot the Stargazer (a Marksman
deals 7 of 10), the star would have fizzled. With a Tentacle beside the
mark, the Fighter it grabbed could not have stepped out.

### 16.6 A Horror on one strand

A Summoner and an Initiate summon a Horror (5 Favour); both channel it.
Next turn the Horror kills a Human Knight (13 of 13; Favour +9) and the
Initiate channels it alone, keeping the Summoner free to Sacrifice. A
Human Raider then hits that Initiate (5 of 10) and escapes: the strand
breaks, and at the Cult's Start Turn the Horror, with no strand, is
Unbound and Furious. Its nearest unit is the wounded Initiate (5 HP left):
5 of 5, dead. In the neutral turn it goes for the Summoner. Insurance would
have been one more channeller.

### 16.7 Anchor

A Thing in the Cellar grips one Initiate that channels a Herald: 3
strands, Control 3, one cultist's action. The Thing also attacks every
turn. The Human shoots the Initiate (5 of 10): broken, and all three
strands go with it. The Herald is Unbound; its nearest unit is the Thing
beside it: 21 of 40 (5 back), then its second attack, 19 of 19. The Thing
is dead, and the Herald is loose beside the Cult's line for a round.

### 16.8 A Favour ledger (illustrative, one city to four)

| Round | What the Cult did                                                                    | Favour |
| ----: | ------------------------------------------------------------------------------------ | -----: |
|   1–4 | Gathering (free); Initiates trained; two villages taken by Pamphlets; Leadership     |      0 |
|   5–7 | A Summoner; the capital's Militia (two Initiates) and one more Initiate Sacrificed   |      6 |
|     8 | Summon a Horror (−5)                                                                 |      1 |
|  9–12 | The Horror kills a Raider and a Fighter (+6); a frogged, beaten Marksman Seized (+8) |     15 |
| 13–16 | Two Offerings (+6); Crafting, Warding Circles, The Stars Are Right                   |     21 |
|    17 | Begin the Great Summoning (−20)                                                      |      1 |
|    18 | The Herald arrives                                                                   |      1 |

## 17. Validation

### 17.1 Method

The user asked for a conceptual and qualitative validation, not play.
Every number below was worked by hand through the formula of
[section 13.2 of the current rules](RULESET_7_CURRENT.md#132-damage)
(full-HP units on open ground unless stated, the rounding half up, the
retaliation from base Defense), against the rosters of section 11 of the
current rules. No match was played, simulated, or run in the text
harness. Each question of the bead is answered, and each problem found is
fixed in the sections above and listed in
[section 18](#18-what-validation-changed). The contract step re-runs the
numbers through the engine's combat preview.

### 17.2 (a) The opening, rounds 1 to 10

**What the Cult opens with.** One Initiate and 3 Coins, like everyone. Two
openings, both cheap:

- **The Lodge** (the default): Gathering (free), Initiates every turn the
  capital can train, villages taken on arrival (Pamphlets), Leadership in
  round 3 or 4, a Summoner in round 5, the Militia at level 2 (two
  Initiates), three Sacrifices, **a Horror around round 8**. Hexers follow
  (Hunting, Hexers) by round 10.
- **The Hex** (against a seat whose Raider-role unit is in sight, or a
  Raider faction next door): Hunting (free), Hexers in round 3 or 4, then
  Gathering and Leadership; the Horror comes about two rounds later.

**How it scouts.** The radius-2 start reveal, Initiates walking to
villages, then a Familiar (Scouting, tier 1; or the level-3 Scouts
reward): Sight 2, Move 2, the treasure-chest runner. Scouting is a
weakness before round 6 that Pamphlets pays back: the villages the
Initiates find are theirs a turn sooner.

**How it takes villages.** Initiates, one turn faster than anyone
(Pamphlets). A Familiar may enter a village but must wait a turn like
everyone.

**Against each faction** (the threat in its first ten rounds, and the
answer, in numbers):

| Enemy    | Its early threat                                                                                                                                   | The Cult's answer                                                                                                                                                  | Capital holds?                                                 |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------- |
| Human    | Fighter (deals an Initiate 5, takes 3); Raider with Raiding charges an Initiate for 9, kills a Hexer, Summoner, or Familiar outright, then Escapes | Initiates in pairs (6 + 6 kills a Raider); a Hexer shot (6) or a frog (a frogged Raider cannot Escape; an Initiate deals it 7); Seize the broken Raider (8 Favour) | Yes, with two Initiates and a Hexer by round 6                 |
| Undead   | Skeleton (even trade, 5 and 5; Bones: a Hexer deals it 4); Ghoul charge 9; Graves from Cult deaths                                                 | Trade Initiates; Sacrifice the doomed (no Grave); a Horror kills a Skeleton (10 of 10). Nothing Undead can be Seized: Favour comes from home                       | Yes; the Undead opening is slow                                |
| Goblin   | Mob: three Goblins with Gang Up 2 kill an Initiate (10 of 10, nothing back); Wolf Rider charge 9; Kaboom 6 on a 3 × 3                              | Every Initiate, Hexer, or Familiar kills a Goblin per attack (6 of 6, nothing back); do not clump (Kaboom); Seize broken Goblins (2 Favour, and no blast)          | Yes if the Cult strikes first; the closest early match-up      |
| Dinosaur | Raptor Pounce kills an Initiate (10 of 10) and grows; Caveman Pack Hunt 7                                                                          | Frog the Raptor, beat it (7 of 12), Seize it (8 Favour, no growth); Hexers behind Initiates; Sacrifice an Initiate a Raptor is about to kill                       | Yes; Raptor raids cost Initiates                               |
| Martian  | Grunt (8 HP and Shield 2, shoots at 2); Saucer (flies 3) dives the back row                                                                        | Initiates trade with Grunts (5, takes 3); a Hexer deals a Saucer 6                                                                                                 | Yes                                                            |
| Ice Folk | Yeti (9 HP; Rockfall from a Mountain); a Sled's Bolas freezes an Initiate; Snow stops Initiates                                                    | Initiates trade with Yetis (5, takes 3); a Hexer frogs the Sled. The danger (Cold Snap on circles) is later                                                        | Yes; the Ice Folk opening is slow                              |
| Dwarf    | Hammerer dug in at home (an Initiate deals it 4, takes 5); Gyrocopter bombs (5)                                                                    | No early war: expand by Pamphlets and build Favour at home                                                                                                         | Easily; taking Dwarf cities waits for Star-fall and the Herald |
| Candy    | A Rushed Toffee Trooper deals an Initiate 9 and sticks it; a Donut Racer charges for 9                                                             | Initiates in pairs; Seize a Crashed unit at 5 HP or less; a Hexer frogs a Bunny                                                                                    | Yes, in pairs                                                  |

**The rush tests.**

- **Raider rush** (a Human seat with Raiding, two Raiders by round 6): a
  charge leaves an Initiate on the capital at 1, and the Raider Escapes
  out of reach of Move-1 Initiates. A Raider cannot capture while an
  Initiate stands on the center; when it kills one and steps on, two
  Initiates beside the center kill it (6 + 6). Without a Hexer the Cult
  bleeds an Initiate a turn and cannot train while the center is
  occupied; with one Hexer (6 a shot at range 2) or a frog (no Escape for a
  frog) the Raiders die. The capital holds; the Cult must have Hexers by
  round 6 against a Raider seat, which is why the AI's research takes them
  first when a Raider-role unit is seen (15.1).
- **Wolf Rider rush:** the same numbers (a charge deals 9; an Initiate
  deals it 6, takes 2; two Initiates kill it, 6 then 4). The Wolf Rider
  has no Escape: the pair always gets its answer. Holds.
- **Goblin mob** (four Goblins and a Warboss by round 6): a Kaboom beside a
  pair deals each Initiate 6 (4 left), and a three-Goblin Gang Up kills an
  Initiate. But every Cult attack kills a Goblin with nothing back, so
  three Initiates and a Hexer kill four Goblins in a turn. A mob that
  strikes first trades one Goblin (1 Coin) for one Initiate (2 Coins) a
  turn; a Cult that strikes first wins. Holds, narrowly; Boo! and
  Star-fall make the later game clearly the Cult's.

### 17.3 (b) The first enemy Fighter

**Is the starting Initiate wiped out by it?** One on one, over two turns,
yes, like any weak opener:

- The Fighter attacks the Initiate: deals 5 (5 left), takes 3 (9 left).
- Its second attack, at 9 of 12 HP: deals 5, the Initiate is dead.
- If the Initiate attacks first: deals 5 (7 left), takes 5 (5 left); its
  next attack at half HP deals 6 (1 left) and takes 3.

But the Fighter arrives in round 5 to 8, and by then the Cult has two to
four Initiates: two of them leave it at 1 HP in one turn (5, then 6 on the
7 left, taking 5 and 3), and a third Initiate or a Seizure of the wreck (4
Favour) finishes it. A frog makes it cleaner: an Initiate deals the frog 7
(5 left, nothing back), and it is Seized at once.

**A Hexer** is not wiped out either:

- The Hexer shoots first from 2 tiles: 5 (7 left), nothing back.
- The Fighter walks up and attacks it: deals 5 (4 left), takes 2 (5 left).
- The Hexer shoots again at 4 of 9 HP: 5, the Fighter is dead.
- If the Fighter reaches the Hexer first: 6 (3 left), takes 2; the Hexer
  then frogs it (no attack next turn) and the Initiates finish it.

So neither is wiped out by the first Fighter when played as a pair, and
the Hexer wins its duel outright when it shoots first. **The real danger
is the first Raider-role unit with Charge** (9 on an Initiate, 9 of 9 on a
Hexer, 10 of 10 on a Summoner) and later the Knight, which kills every
robed cultist but the Chosen and the Idol Bearer in one blow; that is
counterplay by design, answered by pairs, frogs, and the Chosen's taunt.

### 17.4 (c) Taking cities

**Early** (rounds 8 to 14, Initiates, Hexers, a Summoner, maybe a Horror):

- A Fighter on a capital without Walls (fortification 0, or 2 with a
  Human Field Defense): Initiates deal it 5 (3 on the Field Defense) and
  take 5: a bad trade. The Cult way: the Hexer frogs the garrison
  (Defense 0.5, no fortification), an Initiate hits it for 7 (5 left), the
  Summoner Seizes it with the Initiate holding (4 Favour); the center is
  empty; a second Initiate walks on and captures next turn if it lives
  (it has 10 HP and no fortification on a foreign center). Three units
  and two tier-2 technologies.
- A Horror on a walled center: it deals a Fighter there 9 of 12 (7 with a
  Field Defense) and takes 3; a frog plus the Horror kills anything.
- **Not** by Switcheroo: a swap never touches a settlement center, so a
  Familiar cannot steal a capital by swapping onto it.

**Late** (rounds 15 and on):

- **Walled cities** (a Guard on a walled center with a Field Defense,
  fortification 4): the Herald kills it in one attack (17 of 17), Proclaims
  the city so nothing is trained there, and steps on. Star-fall with three
  chanters deals 8 to every unit on the center and the eight tiles around
  it, ignoring Walls, and destroys the Field Defense. Breach (The Stars Are
  Right) lets a Chosen deal that Guard 8 instead of 5, an Initiate a
  walled Fighter 5 instead of 2.
- **Dwarf Dig In and Barricades:** the Herald and Star-fall ignore Dig In
  (the Herald deals a dug-in Hammerer 12 of 12); a Horror deals a dug-in
  Hammerer 10 (8 on a walled center). Star-fall destroys every Barricade
  in its area; the Herald breaks one with one attack (10 of 10). The
  **Steam Tank** is the hard nut: Plated caps the Herald and Star-fall at
  4 a hit. The answer is the frog: a frogged Tank takes 4 from each
  Initiate, is at 8 (half) after two, and is Seized for 18 Favour.
- **Ice Folk on ice and Snow:** the ice and Snow cover (× 1.25) still
  count against the Herald, which kills a Yeti on Snow anyway (9 of 9);
  the Blizzard's halving never applies (the Herald attacks from next to
  its target; Star-fall is fixed damage). Deep snow stops cultists, not
  daemons (walkers). The counter-threat is real: a Witch's Cold Snap
  breaks a whole circle beside her, a Frozen Thing loses its grip.
- **Candy:** a Marshmallow bounces a Horror (not the Herald); a
  Jawbreaker's Toothache and Sticky Toffee do not stick to the Herald; a
  Confectioner re-bakes garrisons from Crumbs, and the Herald's kills leave
  Crumbs, so a Seizure or a frog-and-Seize (no Crumbs) is the clean kill
  at a Candy gate.

### 17.5 (d) Cheese hunt

Every way found for a Cult to become unbeatable even against
overwhelming forces, and how each is closed. "Kept" says what of the
swing stays: none of the fixes is a stat dampener or a cap (variance rules
2 and 3), and two of them make failures worse.

| #   | Cheese                                                                   | How it would work                                                                                                                          | Closed by                                                                                                                                                                                                                                                                                                                                                                                    | Kept                                                                                       |
| --- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| 1   | **Strand redundancy** (eight channellers on one Herald)                  | The enemy must break strands − 2 in one turn                                                                                               | **Not cheese, no fix.** Each strand is a cultist's whole turn; eight channellers leave the Herald alone at the front, where an overwhelming army kills it by attrition (about 60 HP of attacks: one turn of four Catapults, three Knights, and two Marksmen)                                                                                                                                 | Any number of strands                                                                      |
| 2   | **Chain-binding** (a daemon or a Thing as a channeller)                  | Daemons holding daemons, beyond reach                                                                                                      | Only robed cultists channel (6.2); the Thing only grips a robed cultist beside it (8.4); one strand per cultist per turn                                                                                                                                                                                                                                                                     | Any number of daemons                                                                      |
| 3   | **Ward stacking**                                                        | Every channeller warded: the enemy must kill instead of hit                                                                                | Behold! is an **action** of the Idol Bearer (no channel that turn), never stacks, and **drops when the Idol Bearer is disrupted**: one hit on it (a Marksman deals it 4) and the channellers are ordinary again                                                                                                                                                                              | A warded circle costs the enemy one more hit, in the right order                           |
| 4   | **Anchor + Ward + over-channelling**                                     | Several Things each adding two unbreakable strands, plus warded Initiates: the enemy had to kill every robed channeller                    | Anchor is a **grip**: the Thing triples one adjacent channeller's strand, and all three go when that cultist is disrupted (or one stays if only the Thing is moved or frozen). Several Things add no resilience                                                                                                                                                                              | One Initiate can hold a Herald, at the risk of one hit                                     |
| 5   | **Channellers hidden in fog**                                            | Three tiles behind a Herald, out of Sight-1 enemies' view, so no attack can target them                                                    | **Candlelit:** every channeller, gripping Thing, and ritual participant is visible to every player who has explored its tile                                                                                                                                                                                                                                                                 | The leash of 3                                                                             |
| 6   | **Channellers behind the Herald, in cities, behind Barricades or water** | Out of reach of melee                                                                                                                      | **Not cheese, no fix.** Range 2–3 shooters, bombs, flyers, Plague, Wail, Freeze, and ships reach them; Walls do not stop an HP loss; the Cult cannot build Barricades (Star-fall destroys them); a Herald tethered across water to its channellers cannot advance, so it defends a shore and conquers nothing                                                                                | Terrain play                                                                               |
| 7   | **Break-and-rebind** (the daemon always leads)                           | A broken Herald rampaged into the enemy at the check and was rebound in the same turn: the break cost the Cult almost nothing              | **Furious:** a daemon cannot be bound again in the turn it broke, so every break means two rampages (at the check and in the neutral turn) before anyone can bind it, and the enemy pulls back so cultists are nearest                                                                                                                                                                       | Failures are now worse, as rule 4 wants                                                    |
| 8   | **Sacrifice loops**                                                      | Coins → Favour → daemons → Favour                                                                                                          | **Not cheese, no fix.** Every Sacrifice is a Summoner's action and a city action's unit; with Arms Industry a 1-Coin Initiate pays 2 Favour, a snowball the variance rules accept (rule 5); a Thing pays 12 (one per city level from 5)                                                                                                                                                      | The snowball                                                                               |
| 9   | **Frog-and-Seize at full HP**                                            | Ribbit and Seize in the same turn: any one-slot living enemy, a garrison or a full Knight, dies with no damage dealt and no turn to answer | A frog is Seizable only at **half its maximum HP or less**; the frog's Defense 0.5 makes the beating quick (an Initiate deals a frogged Knight 7 of 13)                                                                                                                                                                                                                                      | Double Favour, frog combos, no cap per Seizure                                             |
| 10  | **Offering loops** (with Population Boom)                                | Once a city's population was negative, its income sat at the floor of 1 and every further Offering was free: 3 Favour a city a turn        | An Offering needs **population 2 or more** and never takes it below 0; Population Boom's +3 buys exactly one Offering                                                                                                                                                                                                                                                                        | 3 Favour for 2 real population                                                             |
| 11  | **Summon, release, and kill**                                            | Summon a Horror (5), let it go, kill it with the Herald (+6 Favour, +12 score)                                                             | A daemon or Tentacle kill pays no Favour (8.3); the summoning seat gets no Kills for its own former daemon (6.4)                                                                                                                                                                                                                                                                             | Daemons feed on everything else                                                            |
| 12  | **Unbound weaponised** (summon next to an enemy and let it go)           | A free neutral monster in the enemy's army                                                                                                 | **Not cheese, no fix.** A fresh Horror's nearest unit is the Summoner next to it (ties go to the Cult); a bound daemon walked into the enemy and let go is the designed "release" (6.5), costs the Cult that daemon, its kills pay nobody, it is Furious for a round, and it never heals: an overwhelming army kills it (a Horror in one turn of two Knights; a Herald in one turn of focus) | Release on purpose                                                                         |
| 13  | **Frog lock chains**                                                     | Two Hexers alternate on one enemy so it is never un-frogged                                                                                | **Not cheese, no fix.** It costs two Hexers' actions forever for one enemy unit; the frog still hops, blocks, and exerts ZOC, giants and two-slot units are immune, a healer cures it, and a 9-HP Hexer dies to a Raider's charge                                                                                                                                                            | No immunity, as for Freeze                                                                 |
| 14  | **Switcheroo theft**                                                     | Swap onto an enemy center from 2 tiles, survive one turn (8 HP; a Fighter deals 6), capture a capital in round 6                           | **Neither tile of a swap may be a settlement center**                                                                                                                                                                                                                                                                                                                                        | Every other swap; Boo! still clears a center, but an own unit must walk on and live a turn |
| 15  | **Switcheroo on giants**                                                 | Steal or displace a giant                                                                                                                  | Giants, two-slot units, Eggs, neutrals, and daemons are never swapped                                                                                                                                                                                                                                                                                                                        | —                                                                                          |
| 16  | **The Herald eating giants on arrival**                                  | Mark an enemy giant's tile: it is consumed for 24 Favour, more than the Herald cost; or mark a garrison's center and delete it             | Only a legal victim is consumed (own Sacrifice-able, or a Seizable enemy at 5 HP or less); any other occupant **blocks the arrival and fizzles the ritual**                                                                                                                                                                                                                                  | A new counterplay: stand on the X                                                          |
| 17  | **Favour from neutrals**                                                 | Farm the Spider, camps, Bigfoot                                                                                                            | **Not cheese, no fix.** One danger per board, never respawning: a one-off 3 to 12 Favour each. Unbound daemons and Tentacles never pay (11)                                                                                                                                                                                                                                                  | Daemons feed on monsters                                                                   |
| 18  | **The AI's inability to answer**                                         | A Cult that the AI never hunts                                                                                                             | Every threat is public (Favour, strands, grips, marks, eye marks, Candlelit cultists); bead A4 teaches every seat to hunt strands, hit a raised Idol Bearer first, stand on the X, avoid eye marks, and leave a bound Herald alone; the faction is not offered in the browser until it lands                                                                                                 | The AI plays the plain answers; a human plays the clever ones                              |
| 19  | **Pick Me! walls**                                                       | Chosen next to every channeller: no enemy can hit a channeller                                                                             | It binds only the targeted `ATTACK` of units **next to** the Chosen; shooters at 2 or more, area hits, statuses, and Mind Control are free                                                                                                                                                                                                                                                   | A taunt that matters in melee                                                              |
| 20  | **Perfection last round**                                                | In round 30 no check will come: skip channelling and attack with everyone                                                                  | **Not cheese, no fix.** Every faction has a last turn without consequences; it adds a few Kills                                                                                                                                                                                                                                                                                              | —                                                                                          |

**Overwhelming forces have a real path in every case:** break the
channels (one hit per unwarded channeller, two for a warded one, one for a
gripped one), stand on the X, kill the Herald by attrition in about one
turn of a big army (it never heals), or ignore the tethered Herald and
take the Cult's cities: a bound Herald ends every Cult turn within 3 of
its channellers or breaks, so it cannot chase a raid on a far city, and a
Cult with no cities is eliminated, its daemons Unbound.

### 17.6 (e) Every technology

| Technology (Cult name)           | Verdict   | Why                                                                                                                                        |
| -------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Gathering                        | useful    | The free opener of the Lodge; the road to Leadership                                                                                       |
| Farming (Harvest Rites)          | useful    | Farms, and the Offering: Favour without Coins                                                                                              |
| Milling                          | useful    | The Windmill heals cultists 6 a turn (after the check); the only healing the faction has                                                   |
| Administration (Leadership)      | essential | The Summoner: Sacrifice, Seize, Horrors                                                                                                    |
| Planning (Land Grants)           | useful    | +1 unit in every city: one more channeller; Land Grants for score                                                                          |
| Hunting                          | useful    | The free opener of the Hex; the road to Hexers                                                                                             |
| Forestry                         | useful    | Forest cover for cultists (fewer kills), Lumber Camps; the road to Stargazers                                                              |
| Sawmilling (Stargazers)          | useful    | Star-fall: the siege and crowd answer, Barricade breaker                                                                                   |
| Marksmanship (Hexers)            | essential | The anti-rush unit, Ribbit, the Seizure combo                                                                                              |
| Fieldcraft (Pathfinding)         | useful    | Hexer Sight 2 (it sees its own Ribbit range); Forest march for slow cultists                                                               |
| Scouting (Familiars)             | useful    | The scout, the chest runner, and Switcheroo                                                                                                |
| Roads                            | useful    | Moves Move-1 channellers to the front; Road population                                                                                     |
| Commerce                         | useful    | Trade income; Hire at a Market buys bodies (more Sacrifices, more channellers)                                                             |
| Raiding                          | useful    | Pillage and the Familiar's Charge (was dead weight in the first draft once Switcheroo moved to Scouting; fixed); the road to Callers       |
| Chivalry (Callers)               | useful    | The Tentacle kills exposed shooters, the main threat to the channel                                                                        |
| Drill (Crafting)                 | useful    | Workshop, Spoils; the root of Warding Circles and the Chosen                                                                               |
| Engineering                      | useful    | Mountains for cultists (cover 1.5 means fewer kills), Mines; the road to the Chosen                                                        |
| Metallurgy (the Chosen)          | useful    | The heavy body that taunts melee away from the circle; Arms Industry (cheaper Initiates)                                                   |
| Fortification (Warding Circles)  | essential | The Idol Bearer and Behold!; the prerequisite of the Herald                                                                                |
| Explosives (The Stars Are Right) | essential | The Great Summoning; Breach for cultists at walled cities                                                                                  |
| Shorecraft (Sailing)             | useful    | Ports, fish; boats carry a Summoner and three chanters to another island, where the Herald is summoned on the beach (daemons never embark) |
| Navigation                       | useful    | Deep Water for that landing party; sea trade                                                                                               |
| Seamanship (Boarding)            | useful    | Ram and Board, as for every seafaring faction                                                                                              |
| Naval Engineering (Shipbuilding) | useful    | Battleships: the Cult's only answer at sea, where daemons never go                                                                         |
| Submersibles                     | useful    | Submarines, Harbours                                                                                                                       |

No node is dead weight. The only one that was (Raiding, once the swap
moved to the Familiar's own technology) now gives the Familiar the
Charge every other fast unit gets. On water maps the Cult's daemons are
confined to the landmass they are summoned on, so the Naval branch is how
the Ancient Ones cross the sea: by a landing party and a ritual.

### 17.7 (f) Win paths and loss paths

**Against an aggressive early rush** (Human Raiders and Knights, a Goblin
mob, Dinosaur Raptors, Candy Rushes):

- **How the Cult wins:** pairs of Initiates and a Hexer by round 6 hold
  the capital; frogs stop the chargers, and broken raiders are Seized at
  double value (a Raider 8, a Knight 18), which buys a Horror in round 8 to
  10; the Horror kills a unit a turn and pays Favour for each, and the
  counter-push takes the rusher's villages with Pamphlets.
- **How it loses:** a Raider or Knight kills the Summoner (10 HP; 10 of 10
  from a charge) before the first Horror, and the Favour engine never
  starts; or the lone channeller of the first Horror is hit and the Horror
  eats the Cult's own back row for a round (Furious); or the Cult
  Sacrifices too many bodies and the capital's center is empty when the
  mob arrives.

**Against a turtle** (Dwarves dug in behind Barricades, Humans on Walls
and Field Defense, Ice Folk on Snow):

- **How the Cult wins:** a turtle feeds no Seizures but cannot stop
  Favour from home (Sacrifices, Offerings); the Great Summoning happens
  out of the turtle's reach; Star-fall, the Herald (fortification
  ignored), Breach, and Proclaim crack one city at a time. Against a
  turtle the Cult is the favourite late.
- **How it loses:** the turtle's reach breaks the Herald's channel at its
  gates over and over (Catapults and Steam Cannons at 3, Gyrocopter bombs,
  a Witch's Cold Snap), each break a Furious round among the Cult's own
  cultists; Plated Steam Tanks soak the Herald; meanwhile the turtle grows
  and out-researches a Cult that spends population on Offerings and units
  on Sacrifices.

**In Perfection** (30 rounds, the score decides):

- **How the Cult wins:** war pays score twice over: kills by bound daemons
  are Kills (2 a Coin of victim) and Favour; a bound Herald is 24 Army
  value; Pamphlets expand fast (territory, levels). The Cult's best
  Perfection game is a Herald by round 18 and a conquest after it.
- **How it loses:** Favour is not scored, so every Sacrifice lowers Army
  and every Offering delays a city level (−10 a level) for points that
  only exist if the daemons then kill; a Herald that breaks costs its
  Army value, the seat's flawless glow, and the HP of its rampage's
  victims (Damage taken and Losses). A peaceful builder on a big board can
  out-score a Cult whose rituals were broken.

Both sides have realistic means and real risks; the balance is not
perfect, and the variance rules say it should not be.

### 17.8 (g) Consistency with the current rules and nine seats

Every interaction is ruled in [section 13.1](#131-faction-rules-and-other-systems);
the checks that found something:

| Rule checked                            | Finding                                                                                                                                                                                                                       | Ruling                                                                                                                       |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Freeze (section 21)                     | A neutral unit cannot be Frozen (state parsing rejects it); the draft let a Frozen Horror go Unbound with its entry                                                                                                           | Becoming Unbound clears every status                                                                                         |
| Candy statuses (section 23.7)           | The draft called Stuck a "no-action" status; it is not, and Toothache and Splat were unnamed                                                                                                                                  | Any status another seat puts on a cultist disrupts it ("Frozen and the like")                                                |
| Candy Frosting                          | Gone since the Candy redesign                                                                                                                                                                                                 | Top-Up cures a frog                                                                                                          |
| Barricades and Whirl (section 22)       | A Whirl never touches a Barricade but hits a whole circle                                                                                                                                                                     | Added to 13.1; the Herald breaks a Barricade in one attack                                                                   |
| Berserk and death blasts (section 18)   | A Seized exploding unit must not explode (it is a removal); the word "berserk"                                                                                                                                                | Removal, no blast; "Unbound" in every text                                                                                   |
| Giants (`RULESET_7_GIANTS.md`)          | Swallow takes units of 12 HP or less, so a cultist                                                                                                                                                                            | A swallowed cultist is off the board: broken                                                                                 |
| Any-unit capture (`pulp_wars-ke95`)     | The Stargazer and the Thing capture; daemons capture while bound                                                                                                                                                              | Kept; Pamphlets is the one faster capture                                                                                    |
| Reward ladder (section 4.8)             | Militia two Initiates needs `MILITIA_FIGHTERS_V7` 2 for `CULT`                                                                                                                                                                | Bead E1                                                                                                                      |
| Score (`RULESET_7_SCORE_AND_STARS.md`)  | An Unbound daemon leaves the seat's control without dying                                                                                                                                                                     | Not a Loss; ends Flawless; no Kills for the summoner's own former daemon                                                     |
| Curiosities round 2 (shipped at `7r66`) | The draft let a rampage target a camp guard while also excluding "wild things"; the Wishing Well's full heal; gates                                                                                                           | A rampage never targets a neutral unit; daemons never toss a Coin; bound daemons gate like any unit, rampages never          |
| Neutral-unit registry (`monsters`)      | Unbound daemons and Tentacles must act in the neutral turn                                                                                                                                                                    | Breeds `HORROR`, `HERALD`, `TENTACLE` in the registry; no bounty                                                             |
| Mind Control (section 20.8)             | A controlled Summoner could Sacrifice for a Martian seat that has no Favour                                                                                                                                                   | Favour and channel abilities need a Cult seat; unit tricks follow the unit                                                   |
| Nine seats: seat count (section 2.1)    | `F` becomes 9: matches of 2 to 9 players, `aiCount` 1 to 8                                                                                                                                                                    | Bead E1 (headless) and U4 (setup screen)                                                                                     |
| Nine seats: colour                      | Nine player colours already exist (`PLAYER_COLORS_V7`, CORAL to AMBER, "never fewer than F"); owner colours are the factions'                                                                                                 | The Cult's own colour `#00ff78`, after the capture check (ART1)                                                              |
| Nine seats: map-scale rows              | `P(w, type)` reaches 9 on 11 × 11 Dry Land, every 14 × 14 type but Archipelago (8), every 16, 20, and 25 cell; it stays below 9 on 11 × 11 Pangea (8), Continents (6), Lakes (2), Archipelago (4) and 14 × 14 Archipelago (8) | Those cells allow up to their `P`; `autoBoardSizeV7` is 25 for 8 and 9 seats (20 × 20 gives 44 tiles a seat for 9, under 56) |
| Nine seats: the disruption window       | With nine seats there are eight enemy turns and a neutral turn between two checks                                                                                                                                             | More chances to break a strand; no change (rule 6 only restores counterplay)                                                 |

## 18. What validation changed

| #   | Change                                                                                                                               | Sections       | Reason                                                                                   |
| --- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------- | ---------------------------------------------------------------------------------------- |
| 1   | The user's answers applied: Favour, Active Channel, any HP loss or enemy status breaks, no Herald area attack, the names, nine seats | throughout, 20 | The user's decisions of 2026-10-09                                                       |
| 2   | A wacky ability on every unit and summon: Pamphlets, Behold!, Pick Me!, Boo!, Proclaim, Grab, and Switcheroo at Scouting             | 4.4, 8, 9      | The user's request                                                                       |
| 3   | Ward became **Behold!**, an action that drops when the Idol Bearer is disrupted                                                      | 8.1            | Ward stacking (cheese 3); the design principles prefer actions to auras                  |
| 4   | Anchor became a **grip** that triples one channeller's strand                                                                        | 8.4, 6.2       | Several Things made a Herald all but unbreakable (cheese 4)                              |
| 5   | **Candlelit** channellers and participants                                                                                           | 6.2, 7.1       | Channellers hidden in fog (cheese 5)                                                     |
| 6   | **Furious:** no rebinding in the turn of the break                                                                                   | 6.5            | A break cost the Cult almost nothing when the daemon led (cheese 7); makes failure worse |
| 7   | A frog is Seizable only at half HP or less                                                                                           | 5.2            | Instant kill at full HP with no counterplay (cheese 9)                                   |
| 8   | An Offering needs population 2 or more                                                                                               | 5.3            | Free Favour once income hit its floor (cheese 10)                                        |
| 9   | No Favour for killing daemons or Tentacles; no Kills for an own former daemon                                                        | 3, 6.4, 8.3    | Summon-release-kill loop (cheese 11)                                                     |
| 10  | The Herald consumes only a legal victim; any other occupant fizzles the ritual                                                       | 7.3            | Eating giants for profit and deleting garrisons (cheese 16)                              |
| 11  | Switcheroo never involves a settlement center                                                                                        | 9.2            | Capital theft (cheese 14)                                                                |
| 12  | Switcheroo moved to Scouting; Raiding gives the Familiar Charge                                                                      | 4.1, 9.2, 11   | A trick from the start; Raiding would have been dead weight                              |
| 13  | Martyr does not pay for a Sacrifice, consumption, or a wild unit's kill                                                              | 8.2            | Rule 4: no reward for a failure                                                          |
| 14  | Rampages never target neutral units; Unbound clears statuses; daemons and Tentacles are neutral breeds                               | 6.4, 9.3, 13.1 | Consistency with curiosities round 2 and Freeze (17.8)                                   |
| 15  | Unbound ends Flawless; a mind-controlled cultist keeps only unit tricks                                                              | 13.1           | Consistency with the score and Mind Control (17.8)                                       |
| 16  | The AI joins the army policy from its first bead and uses the other factions' lessons                                                | 15             | The Candy drag; the Knight-ride, weak-link, mob, and shooter lessons                     |
| 17  | The bead list follows the standing no-simulation rule                                                                                | 19             | The user's rule of 2026-10-09                                                            |

## 19. Implementation beads

To be filed under epic `pulp_wars-mch9` and implemented **after all other
queued work** (the user's direction). **Validation for every bead** follows
the standing user rule: focused unit tests of the changed code on
**hand-built states**, plus `npm run format:check`, `npm run lint`,
`npm run typecheck`, and `npm run build`. No bead plays or adds a whole
match: no `npm run check`, no full `npm test`, no
`npm run validate:ruleset6-release`, no browser smoke that plays a match,
no `play-text` run, no `runAiMatchV7`. Where the profile table of the
project instructions names one of those gates, the bead records the skip.
Every engine bead bumps the ruleset identity once and adds its own
text-harness lines and previews.

| Bead     | Scope (one line)                                                                                                                                                                                                                                               | Profile              | Depends on               |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ------------------------ |
| **E1**   | `CULT` registration: ninth faction ID, nine land roles and the three summoned role IDs, numbers, tree and display names, start, Militia (2), Scouts, giant, chest units; `F` = 9 (2–9 seats, nine-seat size rows, auto size 25); hidden from the browser setup | `ai/map/persistence` | —                        |
| **E2**   | Favour state and view; `SACRIFICE`, `SEIZE` (the broken test), `OFFERING` (`offeredPopulation`, the floor); cause `SACRIFICED`; Martyr; Score and Flawless hooks; previews                                                                                     | `ai/map/persistence` | E1                       |
| **E3**   | `SUMMON` and the Horror; `CHANNEL`; the disrupted flag from every damage, displacement, status, and ownership path; Candlelit; the Start Turn check; `BEHOLD`; `ANCHOR`; `BOO`; `previewChannelV7`                                                             | `ai/map/persistence` | E2                       |
| **E4**   | Unbound: owner to neutral, breeds `HORROR` and `HERALD` in the neutral registry, the rampage at the check and in the neutral turn, Furious, Bind again, daemon-kill Favour and Score rules, `previewRampageV7` and the eye mark                                | `ai/map/persistence` | E3                       |
| **E5**   | Rituals: the frame and Candlelit participants, Star-fall (Barricades), the Great Summoning (consume or block), the Herald (Ravage, Unstoppable and its immunities, `PROCLAIM` and Cowed)                                                                       | `ai/map/persistence` | E4                       |
| **E6**   | Hexes and tricks: `RIBBIT` and the frog, `SWITCHEROO` (no centers), `TENTACLE` (neutral breed, Grab), Pamphlets, `PICK_ME`; the hand-play lab `LAB_CULT_MID` (built, not run)                                                                                  | `engine/rules`       | E5                       |
| **A1**   | The Cult seat on the army policy: `ARMY_PLAY_FACTIONS_V7`, research order, shares, rewards, bodies first, weak links and spacing, contact with company, the back row out of reach                                                                              | `ai/map/persistence` | E1                       |
| **A2**   | Channel first (15.2), summon only what it can hold (15.3), Sacrifice, Seize, Offering, Anchor, Behold!                                                                                                                                                         | `ai/map/persistence` | A1, E4                   |
| **A3**   | Rituals and tricks: the Great Summoning, Star-fall, the Herald and Proclaim, Ribbit, Switcheroo, Tentacle, Boo!, Pick Me!, Pamphlets                                                                                                                           | `ai/map/persistence` | A2, E6                   |
| **A4**   | Every seat against the Cult: hunt the strands (idol first), stand on the X, avoid eye marks, step out from under a star, leave a bound Herald alone                                                                                                            | `ai/map/persistence` | E5                       |
| **ART1** | The Cult's art-direction fragment under [the faction art layer](../art/factions/README.md) from [its template](../art/factions/FACTION_TEMPLATE.md), and the `#00ff78` colour capture, for the user's approval                                                 | `docs/tracker`       | the user's art direction |
| **ART2** | PixelLab sample by checked-in script: Initiate, Horror, Herald, reviewed at native and enlarged scale; adds its `art:*review` command                                                                                                                          | `asset-only`         | ART1 approved            |
| **ART3** | Batches: the other units, the Thing, the Tentacle, the ships in Cult style, the frog overlay                                                                                                                                                                   | `asset-only`         | ART2                     |
| **ART4** | City and buildings, portraits, the Cult technology icons, and the effect icons (Favour candle, strand, eye, idol ring, ritual ring, Pick Me!, Boo!, Cowed, Grab, Pamphlets)                                                                                    | `asset-only`         | ART2                     |
| **U1**   | Favour in the HUD and the leaderboard; Sacrifice, Seize, Offering targeting and labels; the Pamphlets capture cue                                                                                                                                              | `ui/presentation`    | E2                       |
| **U2**   | The channel: strands, Control pips, Candlelit candles, grips, the End Turn confirmation, eye marks, Unbound and Furious cues, Behold! rings, Boo!                                                                                                              | `ui/presentation`    | E4, U1                   |
| **U3**   | Rituals, hexes, and tricks: rings, countdowns, marks, the frog, Switcheroo ghosts, Tentacle and Grab, Proclaim and Cowed, Pick Me!; Help, glossary, sounds, theme music                                                                                        | `ui/presentation`    | E6, U2                   |
| **U4**   | Nine seats and the Cult in the setup screen (eight opponents) and a nine-row leaderboard; the Cult offered once A1 to A4, U1 to U3, and ART3 and ART4 are done                                                                                                 | `ui/presentation`    | A4, U3, ART4             |
| **D1**   | Fold into the current rules as a new faction section (and section 2.1's nine seats), the Cult entry of `NORMAL_AI.md`, and the history of this spec                                                                                                            | `docs/tracker`       | every bead above         |

Every bead of the table is built; D1's notes are
[section 22](#22-fold-notes-pulp_wars-mch921). A hand-play fairness check
against [the variance rules](#2-the-variance-rules) with the lab is **not
filed**: it runs only if the user asks for it.

## 20. Decisions and open questions

**The user's decisions (2026-10-09)**, applied above:

1. **Favour** is the economy (section 3).
2. **Any HP loss, or being Frozen and the like, breaks a strand**: the
   disrupted rule of section 6.2, with every enemy status as "the like".
3. **No area attack for the Herald**: its wacky ability is Proclaim, which
   touches no unit.
4. **"Sacrifice" and "Seize"** are the words on the buttons.
5. **Nine-player games are allowed** (section 17.8, bead E1).
6. **Wacky abilities on every unit and summon** (section 4.4).
7. **Validate before implementing** (section 17); implement after all
   other queued work; a baseline AI by judgement (section 15).

**Decided by the root in this revision** (section 18), each within the
variance rules: Behold!, the grip, Candlelit, Furious, the frog's half-HP
Seizure, the Offering floor, no Favour for daemon kills, consume or block,
no swaps on centers, Switcheroo at Scouting.

**Open:** none that blocks the engine. The art beads wait for the user's
approval of the faction's art direction (ART1), which also settles the
colour capture.

## 21. Implementation notes

### 21.1 E1, the registration (`pulp_wars-mch9.3`, `pulp-wars-poc-7r71`)

What the engine holds after E1 is listed in
[the current rules, section 1](RULESET_7_CURRENT.md#1-identity-and-compatibility).
The choices E1 made where this spec left room:

1. **The three summoned role IDs are not unit roles.** `HORROR`, `HERALD`,
   and `TENTACLE` are `SUMMONED_ROLE_IDS_V7`, a list of their own, with
   their numbers in `CULT_SUMMONED_ROLE_RULES_V7`. They are not appended to
   `UNIT_ROLE_IDS_V7`: every faction's role table must hold exactly the
   unit roles (`assertRuleset7Registry`), so a role there is a slot in all
   nine factions, in the Showcase, the Gallery rows, the art manifests, and
   every training list. The beads that put a summoned unit on the board
   (E3, E5, E6) add the state that names its summoned role, the way the
   neutral registration names a breed in `monsters`
   ([section 6.4](#64-unbound) already makes an Unbound daemon a neutral
   breed). The registry gives them no mechanical unit role yet; the bead
   that needs one chooses it.
2. **Abilities arrive with their rules.** The ability literals of
   [section 11](#11-technology-tree) and the capabilities `offering`,
   `switcheroo`, and `greatSummoning` are not registered by E1: an ability
   on a role is shown on its card, in the Gallery, and in the glossary, and
   it would name a rule that does not exist. Each engine bead adds its
   literals, unlocks, commands, and glossary entries with the rule. Until
   then the nine units have `ATTACK` and `CAPTURE` (the Familiar also
   `CHARGE`; the Stargazer `CAPTURE` only).
3. **The Stargazer** has no `ATTACK`, Attack 0, and range 0 (the neutral
   Bigfoot's shape), so it never strikes back, and its role destroys no
   Field Defense by an attack; its card says "Can't attack or strike back."
   It keeps the siege role's "no action after a Move", which Star-fall's
   "a Stargazer that has not moved" will read.
4. **Metallurgy is shown as "The Chosen"**, with a capital, as a node's
   title; [section 11](#11-technology-tree) writes "the Chosen" in running
   text.
5. **Hidden means the browser's faction lists.** `HIDDEN_FACTION_IDS_V7`
   keeps the Cult out of the setup screen and its opponent counts, the
   tribe grid, the campaign roster, the title scene, the Gallery, and the
   theme list. The engine, the schemas, the headless tools, and every
   renderer take a Cult seat, so the later beads can show one from a
   fixture. Bead U4 emptied the list (`pulp_wars-mch9.20`: "As built by
   U4" in [section 14.3](#143-how-it-reads-on-the-board-without-text)); the
   theme list did not follow it until the Cult's theme was encoded
   (`pulp_wars-mch9.25`).
6. **Nine seats** needed no generator change: the map scale already places
   nine capitals (all nine domains, no central zone). E1 pins the cells of
   [section 17.8](#178-g-consistency-with-the-current-rules-and-nine-seats)
   and generates nine-seat boards of every map type in its tests.
7. **Every number of [section 10](#10-balance-against-the-humans-unit-by-unit)
   was re-run through the engine's combat preview** (the sixteen
   head-to-head results of the trained units and the giant): all sixteen
   match the hand-computed values. The daemons' numbers are registered and
   cannot be run until E3.
8. **The colour** is the spec's `#00ff78`. It passes the faction-colour
   test (every pair at least 45 apart in CIE76 and 20 under deuteranopia
   and protanopia, readable on every ground); the capture beside the Dwarf
   jade is still ART1's.

### 21.2 E2, Favour (`pulp_wars-mch9.4`, `pulp-wars-poc-7r72`)

What the engine holds after E2 is listed in
[the current rules, section 1](RULESET_7_CURRENT.md#1-identity-and-compatibility):
Favour ([section 3](#3-favour-the-cults-one-economic-mechanic)), Sacrifice,
Seize, and Offering ([section 5](#5-sacrifice)), and Martyr
([section 8.2](#82-pick-me-and-martyr-the-chosen)). The choices E2 made where
this spec left room:

1. **The stored pool.** `cult.favour` holds one entry per Cult seat that has
   any Favour (a seat without one has 0), and an eliminated seat's entry is
   dropped. A view lists every Cult seat in the match, 0 included. The
   `cult` block is where the later beads put the strands, the grips, the
   rituals, and the hexes.
2. **Events.** A Sacrifice is `UNIT_SACRIFICED`, a Seizure `UNIT_SEIZED`
   (with the holder), each followed by the victim's `UNIT_DIED` (cause
   `SACRIFICED`); an Offering is `OFFERING_MADE`, followed by the city's
   `CITY_ECONOMY_CHANGED`. Every gain is a `FAVOUR_GAINED` with its source
   (`SACRIFICE`, `SEIZE`, `OFFERING`, `MARTYR`) and the seat's Favour
   afterwards, shown to every player (Favour is public); it names no unit
   and no tile. The later beads add the sources of a bound daemon's kill and
   a consumption, and an event for spending.
3. **"Needs a Cult seat"** is one rule: a mind-controlled unit has no
   `SACRIFICE`, `SEIZE`, or `MARTYR` (`MIND_CONTROLLED_LOST_ABILITIES_V7`).
   So a mind-controlled Chosen's death pays nobody.
4. **Robed cultists** are a role mechanic (`robed`) of the seven roles of
   [section 4](#4-roster), in land form. A holder is any such own unit next
   to the victim other than the Summoner, whatever it did this turn and
   however hurt; with several, the event names the one with the lowest ID.
5. **A Sacrifice's victim** is in land form: an embarked unit is not offered
   from the shore. A Frozen, hurt, or exhausted own unit is a victim like
   any other, and so is another Summoner. "Never a daemon" is for the bead
   that makes daemons units (E3).
6. **Broken** is 5 HP or less, read from the Hit Points alone (a Shield does
   not count). The frog's half-HP rule joins the same test with Ribbit (E6).
7. **Offering.** The floor reads the city's stored population (the same
   number its panel shows). The city must have its city action and no
   pending reward; Cowed arrives with Proclaim (E5). What a city gave up
   stays with the city through a capture. A city's income does not change
   by an Offering (its population is never taken below 0).
8. **Martyr** is folded from a command's deaths, so every way a Chosen dies
   pays, on any seat's turn. It pays its own seat when another Cult seat
   Seizes it (a death; only its own Sacrifice does not pay on top), and
   when the Giant Spider, a camp guard, or Bigfoot kills it (they are no
   failure of the Cult's). The two exceptions still to come are the
   consumption (E5) and an attack by an Unbound daemon or a Tentacle (E4,
   E6). A seat eliminated in the same command gets nothing.
9. **Score.** A Sacrifice is no Loss and no Damage taken (like Disband),
   lowers the Army, and ends a flawless game. A Seizure is a credited kill:
   Kills for the Cult seat, and for the victim's seat a Loss and its
   remaining HP as Damage taken.
10. **The Normal AI** never picks one of the three commands until bead A2
    (`pulp_wars-mch9.10`); a hand-built position holds it to that. (A2 is
    built: a Cult seat of the army play uses them by its plan,
    [section 15.7](#157-as-built-a2-the-cult-seats-own-commands-pulp_wars-mch910);
    the position now holds the older policy to it.)
11. **The interface stand-in.** Until bead U1 (`pulp_wars-mch9.17`) the dock
    shows these commands with its generic action buttons: one button per
    victim, named by the victim's unit ("Sacrifice Initiate"), with what it
    pays, and an "Offering" button in the city panel. U1 replaces them with
    one button per Summoner and a victim picked on the board (the help mark
    on own units, the attack mark on enemies, each with its Favour), and
    adds Favour to the HUD and the leaderboard.
12. **Nothing spends Favour yet.** Summon (E3) and the Great Summoning (E5)
    do.

### 21.3 E3, the channel (`pulp_wars-mch9.5`, `pulp-wars-poc-7r74`)

What the engine holds after E3 is listed in
[the current rules, section 1](RULESET_7_CURRENT.md#1-identity-and-compatibility):
Summon and the Horror ([section 6.1](#61-summon-a-horror)), Channel, the
disruption rule, Candlelit, and the check ([section 6.2](#62-channel)),
Behold! ([section 8.1](#81-behold-the-idol-bearer)), Anchor
([section 8.4](#84-anchor-the-thing-in-the-cellar)), and Boo!
([section 8.5](#85-boo-the-horror)). The choices E3 made where this spec
left room:

1. **How a summoned unit is a unit.** A unit names its summoned role in its
   own `summoned` field (`HORROR`; the Herald and the Tentacle join with
   their beads), and its stored `role` is a **mechanical role** that no rule
   reads (the Horror's is `KNIGHT`; the Giant Spider's `JUGGERNAUT` is the
   precedent). `unitRoleRuleV7` and `unitRoleMechanicsV7` return the
   summoned registration for such a unit from any roster, so every rule,
   stat, label, and preview is the Horror's. The registry's unit roles are
   untouched ([section 21.1](#211-e1-the-registration-pulp_wars-mch93-pulp-wars-poc-7r71),
   choice 1). A summoned unit is in land form, of a Cult seat, has no home
   city (also after a capture it makes), is never a veteran, and is never
   mind-controlled; a state that says otherwise is invalid.
2. **The Horror's registration.** Attack, Capture, Boo!, and the walker's
   Stride; Sight 1; no cost and no technology; it advances after a kill and
   may Pillage like any land unit. It is **not living, in the engine's sense
   of a construct**: no Plague, bite, Infect, Wail, Seizure, or Boo!; immune
   to Mind Control and Swallow; no Recover, no idle recovery, no Windmill,
   Fountain, or Wishing Well heal; **and no Grave**. It strides over Forest
   and Mountain (no Engineering needed) and **never enters water** (a
   walker's shallow-water crossing and every embarkation are refused). It is
   never promoted (also not at a Shrine), disbanded, or Sacrificed
   (`SACRIFICE_NOT_LEGAL` reason `DAEMON`), and tosses no Coin. Its value is
   6: the Score's Army while its seat commands it, and what its kill is
   worth.
3. **Summon.** The tile is land the actor has explored, never water or ice,
   never a settlement center (as for every unit an action places), with no
   unit, mound, Barricade, chest, or curiosity, and not in allied territory;
   a Mountain is fine. The helper has not used a primary action and is not
   Frozen. The Horror is exhausted for the turn and reveals its sight.
   Favour that reaches 0 has no entry.
4. **Channel.** Every robed cultist channels after its Move, also the Idol
   Bearer and the Stargazer (which may not attack after one). A cultist
   that has channelled cannot Move afterwards (the engine's rule for every
   unit that has used its action), so "its own Move" never moves a strand
   holder; what the exemption protects is the acting unit of a command, a
   gripping Thing's own Move or advance first of all.
5. **Disruption is decided by what happened to the unit.** After every
   accepted command, and inside a Start Turn after Plague and before the
   check, the engine compares each watched unit (a strand's cultist, a
   grip's Thing, a raised idol's bearer) with what it was when the command
   began: fewer Hit Points; another tile, unless the command is the unit's
   own; a status it did not have; another owner; or no longer on the board
   in land form. No rule asks "does this disrupt?", so a new way of hurting,
   moving, marking, taking, or removing a unit disrupts without new code.
   **The statuses** are Plagued, Bitten, Frozen, Stuck, Toothache, and
   Splatted, and the marks a hit leaves: Terror, the hunted mark, the
   bombed mark, and Cracked. A unit's own states (a Shield, Cooling, Sugar
   Rush and the Crash, Berserk) are not. The source does not matter: the
   Cult's own Boo!, its own Horror's kill of a Rocket Cart beside a
   channeller, and (from E5) its own Star-fall disrupt like an enemy's act.
   A unit that gains Hit Points is not disrupted. The event
   (`STRAND_BROKEN`, `ANCHOR_BROKEN`, `IDOL_DROPPED`) names one cause, the
   first of Hit Points, moved, status, owner, gone.
   `tests/fixtures/v7-disruption-paths.ts` is the audit: every domain event
   kind and every key of the game state is classified there (a new one does
   not compile until it is), and each classified path has a hand-built
   proof or a stated reason.
6. **Behold!** wards a loss of Hit Points only, for an own robed cultist
   that stood on one of the eight tiles around the Idol Bearer when the
   command began. **A command that also disrupts the Idol Bearer wards
   nobody** (one Whirl, one blast, or one Start Turn's Plague that hits
   both: [section 13.1](#131-faction-rules-and-other-systems)). The Idol
   Bearer does not ward its own strand. The idol is lowered at the end of
   the channel check of its owner's next Start Turn (`IDOL_DROPPED` cause
   `EXPIRED`), which is also when that seat's strands are cleared.
7. **Anchor** is one grip per Thing and one per cultist; the check clears
   it. There is no separate "used this turn" mark: a Thing whose grip broke
   in its own turn (its own Horror Booed the cultist away) may grip again.
   The Thing's own Move or advance does not fail the grip, but the strand
   counts three only while the Thing stands next to the cultist at the
   check. Any status on the Thing fails it, also one from its own attack
   (Toothache from a Jawbreaker, Frostbite from a Musk Ox). Anchor is a Cult
   rule of its own and is not one of the giants' eight signature tables.
8. **Boo!** needs somebody to scare (`BOO_NOT_LEGAL` reason `NOBODY`
   otherwise; it is not offered beside nobody). The jumps resolve in
   `(y, x, unit ID)` order, each on the board the earlier ones left, by the
   Push conditions alone (the tile behind need not be explored by the
   Horror's seat). A scared unit reveals its sight where it lands; nobody's
   activation changes but the Horror's. The preview marks a jump `UNKNOWN`
   where another seat's Engineering decides it (a hostile unit onto a
   Mountain) or the tile behind is unexplored.
9. **The check, and the stand-in for Unbound.** A daemon's holding strands
   are the strands whose cultist is on the board as its seat's own robed
   cultist within 3 tiles now, each 1, or 3 under a holding grip. Short of
   its Control the daemon is Unbound: `DAEMON_UNBOUND`, and **until the
   Unbound rules (E4) it left the board** (`UNIT_DIED` cause `UNBOUND`: a
   removal, no Loss in the Score, the seat no longer flawless). E4 replaced
   the removal with the neutral owner and the rampage, and added Furious
   and Bind again (Channel on an Unbound daemon), the eye mark, a bound
   daemon's kills as a Favour source, and the Unbound of an eliminated
   seat's daemons ([section 21.4](#214-e4-unbound-pulp_wars-mch96-pulp-wars-poc-7r75)).
10. **Candlelit needed no rule.** In the current rules every unit on a tile
    a player has explored is visible to that player, so a channeller is
    already seen, and targeted, by everyone who has explored its tile. The
    view adds what the board must draw: each strand by its cultist (with a
    null daemon when the viewer does not see the daemon), each visible
    daemon with its Control and its holding strands (which count the
    strands of cultists the viewer does not see: the pips are public), the
    grips, and the raised idols.
11. **"Needs a Cult seat"**: a mind-controlled unit has no `SUMMON`,
    `CHANNEL`, or `ANCHOR`. `BEHOLD` and `BOO` follow the unit. A
    mind-controlled cultist changed owner, so its strand, its grip, and
    its place under an idol are gone already.
12. **The Normal AI** never picks one of the five commands until bead A2
    (`pulp_wars-mch9.10`); a hand-built position holds it to that. (A2 is
    built: a Cult seat of the army play uses Summon, Channel, Behold!, and
    Anchor by its plan,
    [section 15.7](#157-as-built-a2-the-cult-seats-own-commands-pulp_wars-mch910);
    Boo! is A3's, [section 15.8](#158-as-built-a3-the-cult-seats-rituals-and-tricks-pulp_wars-mch911),
    and the position now holds the older policy.)
13. **The interface stand-in** was replaced by bead U2
    (`pulp_wars-mch9.18`; see "As built by U2" in
    [section 14.3](#143-how-it-reads-on-the-board-without-text)): the tile,
    helper, daemon, and cultist are picked on the board, and the board draws
    the strands, the Control pips, the candles, the grip, the idol's ring,
    the Boo! arrows, and End Turn asks about a daemon short of its Control.
    The text-mode harness still prints one line per command ("Summon
    Horror", "Channel Horror", "Grip Initiate").
14. **The Horror's numbers of [section 4.2](#42-summoned-units) were re-run
    through the engine's combat preview** and all match: it kills a full-HP
    Fighter and Knight in one attack and takes nothing; it deals a Guard 10
    and takes 6; a Knight deals it 12 and takes 3, a Catapult 8, a Marksman 5.

### 21.4 E4, Unbound (`pulp_wars-mch9.6`, `pulp-wars-poc-7r75`)

What the engine holds after E4 is listed in
[the current rules, section 1](RULESET_7_CURRENT.md#1-identity-and-compatibility):
Unbound and the rampage ([section 6.4](#64-unbound)), Furious and Bind again
([section 6.5](#65-bind-again-and-furious)), a bound daemon's kills as Favour
([section 8.3](#83-daemons-feed)), the Martyr exception for a wild unit's
attack ([section 8.2](#82-pick-me-and-martyr-the-chosen)), and the Unbound of
an eliminated seat's daemons
([section 13.1](#131-faction-rules-and-other-systems)). The choices E4 made
where this spec left room:

1. **How an Unbound daemon is a neutral unit.** Its owner is the neutral
   owner; it keeps its `summoned` field, its mechanical role, its Hit Points,
   and its kills. It has an entry in the neutral registration (`monsters`)
   whose breed is its summoned role (`HORROR`, `HERALD`), with
   `unbound: { summonerPlayerId, furious }`, an empty `provokedBy` (nobody
   provokes it), and as `home` the tile where it broke loose, which nothing
   reads. Such an entry may be on any board, with or without map
   curiosities. The neutral registration of a daemon is named "Unbound
   Horror" ("Unbound Herald") and has its numbers, its stride, and the one
   ability Attack: no Capture, no Boo!, Sight 0, never
   an advance, still not living. Like every neutral unit it takes no status
   and no shove (no Freeze, Stuck, Push, Knockback, Tractor Beam, Bounce, or
   Boo! moves or marks it) and cannot be mind-controlled or Swallowed. The
   statuses it loses when it breaks loose are Frozen, Stuck, Toothache, and
   the marks of a hit that turn (Splatted, Terror, the hunted mark, the
   bombed mark, Cracked).
2. **The summoner** is the seat that commanded the daemon when it broke
   loose. A daemon another lodge bound again and lost is that lodge's.
3. **The rampage's walk** is the daemon's own, not a seat's Move: up to its
   Move in steps, each to one of the eight tiles around it that it may
   stand on. It may stand on Grass, Forest, and Mountain; never on water,
   ice, or a Rift, a settlement center, a Dimensional Gate or any other
   curiosity tile, a treasure chest, or a tile with a unit, a mound, or a
   Barricade. **Zones of control, Roads, Snow, and terrain neither stop nor
   slow it** (a thing that belongs to nobody is held by nobody's line): this
   makes a failure worse, as rule 4 wants. It takes a shortest walk to a
   tile next to its target, each step the first of the eight neighbours in
   `(y, x)` order that shortens the walk, and stops as soon as it stands
   next to the target. With no way there (water between, a ring of units)
   it goes to the tile within its Move that is nearest to the target by
   Chebyshev distance (fewer steps, then `(y, x)`, break a tie), which may
   be where it stands.
4. **The target** is chosen once, before the walk, among the units of every
   player on the board, seen by anyone or not. Afloat means a ship or an
   embarked unit; an Egg and a unit standing on ice are targets; so is
   another daemon while a seat commands it. The daemon attacks only when
   it ends next to that target: it does not turn on another unit it
   happens to end beside. A Herald's second attack follows its first only
   (the nearest unit next to it by the same tie rule, which may be the same
   unit).
5. **One break can start another.** In the check the daemons are taken in
   unit-ID order; what a rampage hurts, moves, or kills is disrupted before
   the next daemon is checked, so a strand it broke counts as broken for
   that daemon. A daemon an earlier rampage killed is not checked.
6. **Furious** is stored on the daemon's entry. It ends when the seat in
   whose Start Turn it broke loose ends its turn. A daemon let loose by its
   seat's elimination is not Furious.
7. **Bind again** is the `CHANNEL` command on an Unbound daemon the actor
   sees (it stands on a tile the seat has explored), within 3 tiles, that is
   not Furious (`CHANNEL_NOT_LEGAL` reason `FURIOUS`). The strands that
   count are the acting seat's on that daemon, each 1, or 3 under a holding
   grip; a seat's strands are cleared at its Start Turn, so they are all of
   one turn. The command (a Channel, or the Anchor that grips its
   channeller) that brings them to the Control binds it at once
   (`DAEMON_BOUND`): the seat commands it, it cannot act until the seat's
   next turn, it reveals its sight, and its strands stay for the next
   check. Strands that do not reach the Control change nothing.
8. **Daemons feed** is read where an attack is resolved: the kill of the
   target (or of a unit in the splash) by a bound daemon's attack, and the
   kill of an attacker by its retaliation, each pay the daemon's seat the
   victim's Score value (`FAVOUR_GAINED` source `DAEMON_KILL`). A neutral
   monster is worth its bounty (the Spider 10), and its bounty Coins are
   paid as to anyone. A summoned unit of any seat, bound or Unbound, pays
   nothing.
9. **Martyr and a wild unit.** A Chosen that dies as the target (or in the
   splash) of an attack made by an Unbound daemon pays nothing. A Chosen
   that attacks an Unbound daemon and dies of its retaliation is a Martyr
   like any other: the wild unit did not attack it. (The spec says "an
   attack by a wild unit" in sections 3 and 8.2 and "a wild unit's kill" in
   section 18; the engine follows the first.)
10. **Score.** `DAEMON_UNBOUND` ends a flawless game and is no Loss; the
    daemon leaves its seat's Army. Killing an Unbound daemon is a kill at
    its value (Horror 6, Herald 24), never at a bounty, and pays no bounty
    Coins (there is no `MONSTER_BOUNTY_AWARDED` for it); the seat that
    summoned it gets no Kills for it. A unit's own kill count (Promotion)
    counts it like any kill.
11. **Elimination.** An eliminated Cult seat's bound daemons are Unbound in
    the capture that eliminates it (`DAEMON_UNBOUND` with 0 strands, before
    the `UNIT_DIED` of its other units) and stay on the board; its Unbound
    ones were nobody's already and stay too. Their summoner stays the seat
    that is out.
12. **A neutral unit never besieges.** A daemon Unbound on a hostile center
    stops besieging it in that moment (the city's income and training are
    back) and leaves at its first step.
13. **The stand-in's death cause is gone.** `UNIT_DIED` has no cause
    `UNBOUND` any more.
14. **The eye mark** is data, not a rule: `previewRampageV7` gives, for a
    visible daemon, the unit it goes for and its walk as the viewer's board
    stands; for a bound daemon it is what it would do if it broke now, with
    `short` when it has fewer holding strands than its Control. It is not
    `exact` when a tile near enough to hold a nearer unit is unexplored. A
    view carries each visible Unbound daemon's summoner and Furious state in
    its `monsters` entry. `previewMonsterV7` answers for a daemon too (the
    tiles within its Move + 1 are its reach and its provoke tiles), so the
    board and the Normal AI treat it as a monster.
15. **The Herald's breed** is registered for the neutral registration with
    the Herald's numbers and two attacks in a rampage, and a hand-built
    Unbound Herald is a valid state. Its mechanical role there is
    `JUGGERNAUT` (the big body's); E5, which summons the Herald, names it in
    `SUMMONED_MECHANICAL_ROLES_V7` and keeps the two equal. Until then no
    seat could command a Herald, so a Channel on an Unbound one was refused.
    E5 did all three
    ([section 21.5](#215-e5-rituals-and-the-herald-pulp_wars-mch97-pulp-wars-poc-7r77)).
16. **The Normal AI** still never picks a Channel (bead A2), so it never
    binds. (A2 is built: a Cult seat binds again by its plan,
    [section 15.7](#157-as-built-a2-the-cult-seats-own-commands-pulp_wars-mch910).)
    Every seat reads a visible Unbound daemon as a monster: it is
    hunted only by a kill this turn, and a routine Move does not end in its
    reach. The rules of [section 15.5](#155-against-the-cult-every-other-seat)
    are bead A4 (built:
    [section 15.9](#159-as-built-a4-every-seat-against-the-cult-pulp_wars-mch912)).
17. **The interface stand-in** ("Bind Horror" as a generic button) was
    replaced by bead U2 (`pulp_wars-mch9.18`; "As built by U2" in
    [section 14.3](#143-how-it-reads-on-the-board-without-text)): the Channel
    on an Unbound daemon is the cultist's one Channel button, the eye marks
    come from `previewRampageV7`, and the board draws the pips of a binding,
    the Furious steam, and the broken collar. The text-mode harness still
    prints "Bind Horror".

### 21.5 E5, rituals and the Herald (`pulp_wars-mch9.7`, `pulp-wars-poc-7r77`)

What the engine holds after E5 is listed in
[the current rules, section 1](RULESET_7_CURRENT.md#1-identity-and-compatibility):
the ritual frame ([section 7.1](#71-taking-part)), Star-fall
([section 7.4](#74-star-fall)), the Great Summoning and the Herald's arrival
([section 7.3](#73-the-great-summoning-and-the-herald)), the Herald's Ravage
and Unstoppable ([section 4.2](#42-summoned-units)), and Proclaim and the
Cowed city ([section 8.6](#86-proclaim-the-herald)). The choices E5 made
where this spec left room:

1. **The command.** One command begins both rites:
   `BEGIN_RITUAL { ritual, unitId, at }` with `ritual` `STARFALL` or
   `GREAT_SUMMONING` (the engine's `kind` names the command). Star-fall is
   the Stargazer's ability `STARFALL`; the Great Summoning is the Summoner's
   `SUMMON` with its seat's capability `greatSummoning` (the unlock
   `GREAT_SUMMONING` of the Cult's Explosives). A mind-controlled Stargazer
   or Summoner has neither ability.
2. **Who chants.** Every own robed cultist on the eight tiles around the
   leader that has Channel, has not used a primary action (it may have
   moved), and is not Frozen. The Summoner may lead after its Move; the
   Stargazer only when it has not moved. A participant has spent its
   action, so it does not move afterwards.
3. **The marks.** A Star-fall mark is any tile its seat has explored, 2 to 4
   tiles away, of any terrain. A Great Summoning mark is a tile next to the
   Summoner under the Horror's placement rule, a unit on it aside: land its
   seat has explored, never water, ice, or a settlement center, with no
   mound, Barricade, chest, or curiosity, and not in allied territory. A
   chanter may stand on the mark; it is then consumed like any own unit,
   and the Herald arrives with the strands of the others.
4. **Disruption is the channel's rule**
   ([section 21.3](#213-e3-the-channel-pulp_wars-mch95-pulp-wars-poc-7r74),
   choice 5): after every accepted command, and at the start of the ritual
   step of a Start Turn, each participant is compared with what it was when
   the command began. One that lost Hit Points, stands elsewhere, has a new
   status, changed owner, or is off the board leaves the ritual
   (`RITUAL_DISRUPTED`, with the first cause). Without its leader, or with
   fewer chanters than it needs (Star-fall 1, the Great Summoning 3), the
   ritual fizzles at once (`RITUAL_FIZZLED` reason `LEADER` or `CHANTERS`).
   Behold! wards no chanter. A star with fewer chanters left is weaker by 1
   for each.
5. **The ritual step** of a Cult seat's Start Turn runs after the channel
   check (and the rampage of a daemon that just broke loose, which may
   disrupt a circle) and before Egg hatching. Its rituals complete in leader
   unit-ID order. What one completion hurts is disrupted before the next
   ritual completes: a star takes chanters out of the seat's own second
   circle, and breaks, for the next check, the strand of a channeller of a
   Herald that arrived just before it.
6. **Star-fall.** Every unit on the marked tile and the eight around it, of
   any seat and form (a ship, an embarked unit, an Egg, a daemon, a neutral
   unit), takes `5 + chanters` as a fixed hit: Armoured, Plated, and a
   Shield apply; nothing else does. Every Field Defense in the area is
   destroyed (reason `STARFALL`) and every Barricade removed. The deaths
   are `STARFALL` deaths resolved like a Thunder Stomp's: Graves, risings,
   Crumbs, and death blasts as for a splash death; the Stargazer's kill
   count grows for hostile victims only; the Score's Kills, Plunder, and a
   monster's bounty go to its seat. An own unit it kills is a Loss, and an
   own Chosen pays its Martyr. A star provokes the Giant Spider for its
   Stargazer.
7. **The Great Summoning.** At completion the mark is tested again (a
   Barricade or a mound put there blocks it). The unit on it is consumed
   (`UNIT_CONSUMED`, `UNIT_DIED` cause `CONSUMED`, `FAVOUR_GAINED` source
   `CONSUMPTION`) when it is an own land-form unit that is not summoned,
   mind-controlled, Plagued, or Bitten (its value), or a hostile land-form
   unit that is living, one-slot, not a reward giant, not neutral, and at
   5 HP or less (twice its value, a kill for the leader: its kill count and
   the Score, no Plunder). Nothing is left of it: no Grave, Crumbs, blast,
   or rising, and no Martyr. Every other unit blocks the arrival
   (`RITUAL_FIZZLED` reason `BLOCKED`): a healthy or allied unit, a giant,
   an Egg, a daemon, a neutral, Undead, or construct unit. A consumed own
   unit is no Loss and ends a flawless game, as a Sacrifice does. Note
   that an enemy at 5 HP that stands still rests 2 HP at its own End Turn,
   so only one that walked onto the mark is still broken.
8. **The Herald's arrival** (`HERALD_ARRIVED`): full HP, exhausted for the
   turn, no home city. The leader and every remaining chanter hold a strand
   to it (`STRAND_FORMED`, in unit-ID order) and are exhausted for the turn.
   Its first check is the seat's next Start Turn.
9. **How the Herald is a unit.** Its mechanical role is `JUGGERNAUT`, bound
   and Unbound, so no Mind Control, Swallow, Tractor Beam, Knockback,
   Bounce, Shatter, or Seizure takes it by the rules those have for the big
   body; it has none of the giants' signatures. Its registration has Attack,
   Capture, Ravage, Unstoppable, Proclaim, and the walker's Stride; Sight 1.
   It is a construct in the engine's sense, like the Horror.
10. **Ravage** is a role mechanic (`ravageAttacks` 2): two `ATTACK`s a turn,
    moved or not, read by the one attack-allowance rule (the Clockwork
    Gunner's second shot is the precedent). It cannot move after an attack.
    It never advances after a kill. An Unbound Herald's two attacks are the
    rampage's own.
11. **Unstoppable.** Its attacks ignore the defender's fortification for
    the whole exchange (the Boulder Yeti's mechanic; cover stays) and
    destroy a Field Defense on the target's tile whatever survives (reason
    `UNSTOPPABLE`). **This is the body's rule: an Unbound Herald's attacks
    do the same.** No status sticks to a bound Herald: it is not Frozen (a
    Frost Bolt, Bolas, a Cold Snap, Black Ice, a Cold Aura, and Frostbite
    all skip it), Stuck, given Toothache, Splatted, or Cracked. Nothing
    moves it (the Jawbreaker's mechanic: no Push, Charge! push, Knockback,
    Tractor Beam, Bounce, or Stampede shove), and a unit that would traverse
    a Dimensional Gate onto it is blocked (`GATE_BLOCKED`) instead of
    shoving it. A Crushing Shove it does not yield to crushes it, as
    damage. Plague, a bite, Infect, Wail, Boo!, Mind Control, and Swallow
    never take a daemon. Ribbit and Switcheroo (E6) take no summoned unit at
    all, so never the Herald
    ([section 21.6](#216-e6-hexes-and-tricks-pulp_wars-mch98-pulp-wars-poc-7r78)).
12. **Proclaim** (`PROCLAIM { unitId, cityId }`) takes one of the two
    attacks and may come before or after the other, also after the Move.
    The city is a player's city hostile to the Herald's seat whose center
    that seat has explored, within 3 tiles, and not Cowed already
    (`PROCLAIM_NOT_LEGAL` reason `CITY`, `RANGE`, or `COWED`).
13. **Cowed** is stored as `cult.cowed`, `{ cityId, endsLeft: 1 }` per city.
    A Cowed city pays no income (every income read gives 0, like a besieged
    city) and begins its owner's turn with its city action spent, so
    training, laying, hiring with the action, Land Grant, and Offering are
    refused as `CITY_ACTION_SPENT`. Harvests and buildings in its territory
    are not city actions and stay. It ends when its owner's turn ends, and
    at once when the city changes hands. There is no event for the end.
14. **Public data for the board.** A view lists every ritual its viewer
    knows of (`cult.rituals`: it sees a participant or has explored the
    mark), with the leader and the chanters it sees, how many chant, and the
    mark when explored; and the Cowed cities it sees (`cult.cowed`).
    `previewBeginRitualV7`, `previewRitualV7`, and `previewProclaimV7` give
    the forecasts ([the current rules](RULESET_7_CURRENT.md#1-identity-and-compatibility)).
    An Unbound Herald is channelled like an Unbound Horror; with its Control
    of 3 a binding under way is a real state: `previewRampageV7(...).strands`
    is 1 or 2 while it still belongs to nobody.
15. **The Herald's numbers of [section 4.2](#42-summoned-units) were re-run
    through the engine's combat preview** and all match: it kills a full-HP
    Fighter, Guard, Knight, Champion, and Captain in one attack and takes
    nothing; it deals a Juggernaut 20 and takes 7, and 20 again; a Knight
    deals it 9 and takes 9, a Champion 7 and takes 10, a Juggernaut 9 and
    takes 9, a Catapult 6, a Marksman 3.
16. **The Normal AI** never picks `BEGIN_RITUAL` or `PROCLAIM` until bead A3
    (`pulp_wars-mch9.11`). (A3 is built: a Cult seat of the army play uses
    both by its plan,
    [section 15.8](#158-as-built-a3-the-cult-seats-rituals-and-tricks-pulp_wars-mch911);
    the older policy still picks neither.)
17. **The interface.** E5 left the browser without a button for a ritual
    or a Proclaim (a Star-fall alone is one command per tile in reach); the
    buttons, rings, countdowns, and marks are bead U3's
    (`pulp_wars-mch9.19`, [section 14.3](#143-how-it-reads-on-the-board-without-text),
    "As built by U3"). The technology card of The Stars Are Right names
    the Great Summoning, and the glossary has Star-fall, Ravage,
    Unstoppable, and Proclaim. The text-mode harness prints a line per
    command (`.starfall.x,y`, `.summoning.x,y`, `.proclaim.cN`), the circles
    under way, a Cowed city, and a Herald's attacks left.

### 21.6 E6, hexes and tricks (`pulp_wars-mch9.8`, `pulp-wars-poc-7r78`)

What the engine holds after E6 is listed in
[the current rules, section 1](RULESET_7_CURRENT.md#1-identity-and-compatibility):
Ribbit and the frog ([section 9.1](#91-ribbit)), Switcheroo
([section 9.2](#92-switcheroo)), the Tentacle and Grab
([section 9.3](#93-tentacle-and-grab)), Pick Me!
([section 8.2](#82-pick-me-and-martyr-the-chosen)), and Pamphlets
([section 8.7](#87-pamphlets-the-initiate)). With it every rule of this spec
is in the engine. The choices E6 made where this spec left room:

1. **The commands and their units.** `RIBBIT { unitId, targetUnitId }`
   (the Hexer's ability `RIBBIT`), `SWITCHEROO { unitId, targetUnitId }`
   (the Familiar's `SWITCHEROO`), `TENTACLE { unitId, at }` (the Caller's
   `TENTACLE`), and `PICK_ME { unitId }` (the Chosen's `PICK_ME`); the
   Initiate has `PAMPHLETS` and the Tentacle `GRAB`. Each of the four is a
   primary action that may follow the unit's Move. A mind-controlled Hexer,
   Familiar, Chosen, or Initiate keeps its trick (it follows the unit); **a
   mind-controlled Caller has no Tentacle**: calling one calls on the
   Ancient Ones, like a summoning, and needs a Cult seat.
2. **The state** is four lists of the `cult` block: `frogs` (unit IDs),
   `hexCooldowns` (`{ unitId, turnsRemaining }`), `taunts` (unit IDs), and
   `tentacles` (`{ unitId, callerUnitId, turnsLeft, grabbedUnitId }`). An
   entry whose unit leaves the board is dropped.
3. **A frog** is always made in another seat's turn, so it lasts through
   its owner's next turn and ends when that turn ends. A frog gives no
   command but Move, Disembark, Promote, Disband, and Wait (`UNIT_FROGGED`);
   a frogged helper summons nothing and a frog chants in no ritual. Its
   Move is one Move point (a Road still halves a step). Against an `ATTACK`
   a land-form frog has Defense 0.5 flat (a Cracked one too), no
   fortification level (Walls, Field Defense, Dig In), no cover (terrain,
   Snow, ice), and no strike back; a Shield, Armoured, Plated, and a
   Blizzard's halving stay. Area hits and fixed damage never read Defense,
   so they are unchanged. A unit that is a frog already is no target
   (`RIBBIT_NOT_LEGAL` reason `FROG`). **A frog is a status** for the
   disruption rule: a frogged channeller's strand breaks, a frogged chanter
   leaves its circle, and a frogged Idol Bearer's idol drops.
4. **The cures.** Tend Wounded (the Dwarf Engineer's Repair is the same
   command) takes a frog as a target at full Hit Points too and cures it;
   its `WOUNDED_TENDED` result carries `curedFrog: true` (the key is
   present only then). A Top-Up cures it (`cured`). A cured unit is itself
   at once and may act in that turn.
5. **Seize.** A frog is Seized at half its maximum Hit Points or less
   (`hp * 2 <= maxHp`), every other condition as before
   (`unitIsSeizableV7`). The Great Summoning still consumes only an enemy
   at 5 HP or less.
6. **"Every second turn."** A Ribbit or a Switcheroo gives its unit a
   `hexCooldowns` entry of 2, which loses 1 at each Start Turn of the
   unit's owner and is removed at 0: the trick is refused on the owner's
   next turn (`COOLDOWN`) and back on the one after. The step runs with the
   Mind Control cooldowns, before Plague.
7. **Switcheroo** needs Familiars: the unlock `SWITCHEROO` on the Cult's
   Scouting (the capability `switcheroo`), read through the Familiar's own
   tree with its controller's research, so a Familiar from the Scouts
   reward or a treasure chest swaps only once Scouting is researched. The
   target is a land-form unit of any player that the actor sees, within 2
   tiles, not a reward giant, a two-slot unit, an Egg, a neutral unit, a
   summoned unit (so never the Herald), or a unit nothing moves (a
   Jawbreaker). Neither tile is a settlement center (`CENTER`), and each
   unit must be able to stand on the other's tile by the Push conditions,
   **with the actor's Engineering and Navigation** (as a Tractor Beam
   reads them, so the offer is exact) and not in territory allied to the
   moved unit (`TILE`). A swap is not a Move: neither activation changes
   but the Familiar's spent action, both lose `captureEligible`, each
   reveals its sight where it lands, and nothing on either tile is picked
   up or eaten.
8. **The Tentacle** is a neutral unit of the breed `TENTACLE` from birth
   (never a seat's unit, so it is not in `SUMMONED_MECHANICAL_ROLES_V7`):
   `summoned: "TENTACLE"`, stored role `JUGGERNAUT` (the big body's, like
   the Giant Spider's: no Push, Swallow, Knockback, Bounce, or Shatter
   takes it), 8 HP, Attack 3, Defense 1, Move 0, no Sight, a construct
   (not living: no Plague, bite, Boo!, Mind Control, or Grave), and
   immovable. It rises on a tile its Caller's seat has explored, 1 to 3
   tiles from the Caller, of any terrain but a Rift, land, water, or ice,
   with no unit, mound, Barricade, treasure chest, or curiosity, and never
   a settlement center. One Tentacle per Caller, by the Caller's unit ID
   (`EXISTS`); it outlives its Caller.
9. **The slap** is the ordinary attack exchange, made by nobody: at once
   when it rises, and in every neutral turn in unit-ID order with the other
   neutral units. Its target is the unit of a player on the eight tiles
   around it with the fewest Hit Points, ties to the lowest unit ID, of any
   seat (its Caller's too) and any form. Retaliation, deaths, Graves, and
   blasts are as for any attack; the kill is credited to nobody, pays no
   Favour, and a Chosen it kills is no Martyr. Killing a Tentacle is worth
   nothing (value 0, no bounty). At the end of each neutral turn its
   `turnsLeft` (3 when it rises) loses 1, and at 0 it sinks
   (`TENTACLE_SANK`, then `UNIT_DIED` cause `SANK`; no Grave): so it slaps
   four times at most.
10. **Grab.** After each slap the Tentacle holds the unit it slapped when
    both survive and the unit stands next to it (`UNIT_GRABBED`), and
    nobody otherwise; another Tentacle that held that unit lets it go
    (one holder at a time, `pulp_wars-4k1j`). **Every step of a held unit's Move must be a tile
    next to that Tentacle** (`MOVEMENT_ILLEGAL` reason `GRABBED`; the Move
    enumeration offers no other). Anything else that takes the unit from
    its side ends the grab: a shove, a swap, a Boo!, the advance after a
    kill, a landing. Grab is no status for the disruption rule (the slap's
    loss of Hit Points is what breaks a strand).
11. **Pick Me!** A unit hostile to a taunting Chosen's owner that stands on
    one of the eight tiles around it, in any form, may name only such a
    Chosen in an `ATTACK` (`ATTACK_TAUNTED`, with the Chosen's ID; next to
    two taunting Chosen it may attack either). Nothing but `ATTACK` is
    restricted, and a neutral unit (the Spider, a rampage, a Tentacle) is
    never bound. The taunt ends at the Start Turn of the Chosen's owner
    (with the hex cooldowns) and when the Chosen leaves the board; a frogged
    or Frozen Chosen still taunts.
12. **Pamphlets.** A Move of a land-form unit with `PAMPHLETS` that ends on
    a village center nobody owns sets its `captureEligible`, and its
    `CAPTURE` there is not refused for having moved. Nothing else of
    Capture changes: a player's city still takes a turn, and a frog does
    not preach.
13. **Public data for the board.** A view lists, for the units its viewer
    sees, `cult.frogs`, `cult.hexCooldowns`, `cult.taunts`, and
    `cult.tentacles` (the caller and the held unit only when seen); a
    Tentacle is in `monsters` with the breed `TENTACLE`. The previews are
    `previewRibbitV7`, `previewSwitcherooV7`, `previewTentacleV7` (whom it
    slaps at once as the board stands), and `previewPickMeV7` (whom it
    binds); `publicBindingTauntsV7` names the Chosen that bind an own unit;
    `previewMonsterV7` gives a Tentacle's ring and its next slap. The
    public combat preview of a frog is exact, and an attack a taunt or a
    frog forbids has none.
14. **The numbers of sections 9.1 and 9.3 were re-run through the engine**
    and all match: an Initiate deals a frogged Fighter 7 (5 left) and a
    frogged Knight 7 (6 left) and takes nothing; a frogged Guard in Forest
    on a Field Defense is as soft as one in the open; a Tentacle kills a
    full-HP Catapult on arrival, leaves a Marksman at 2, an Initiate at 1,
    and a Fighter at 4 (and takes 4).
15. **The Normal AI** never picks `RIBBIT`, `SWITCHEROO`, `TENTACLE`, or
    `PICK_ME` until bead A3 (`pulp_wars-mch9.11`); Pamphlets needs no rule
    (it is the ordinary Capture, offered a turn earlier). (A3 is built: a
    Cult seat of the army play uses the four by its plan, and sends an
    Initiate onto a village first,
    [section 15.8](#158-as-built-a3-the-cult-seats-rituals-and-tricks-pulp_wars-mch911);
    the older policy still picks none.) Every seat reads
    a visible Tentacle as a lone monster, like an Unbound daemon: no
    routine Move ends on the eight tiles around it, and it is attacked only
    for a kill this turn. (Bead A4 adds the blow of the unit it holds, and
    every seat's play against a frog and a taunt:
    [section 15.9](#159-as-built-a4-every-seat-against-the-cult-pulp_wars-mch912).)
16. **The interface.** E6 left the browser without a button for the four
    commands, without a frog, taunt, or Grab mark, and with a frog's
    ordinary Defense and Move on its card; all of it is bead U3's
    (`pulp_wars-mch9.19`, [section 14.3](#143-how-it-reads-on-the-board-without-text),
    "As built by U3"). The
    technology card of Familiars names Switcheroo; the glossary has
    Pamphlets, Switcheroo, Ribbit, Tentacle, Pick Me!, Grab, the wild
    Tentacle, and the statuses Frog, Grabbed, Taunted, and Spent; a
    Tentacle's dock says how long it stays and whom it holds. The text-mode
    harness offers `.ribbit.uN`, `.switch.uN`, `.tentacle.x,y`, and
    `.pickme` and prints a frog, a spent trick, a taunt, a Tentacle, and
    its Grab.
17. **The lab `LAB_CULT_MID`** (`src/engine/v7/missions/lab-cult.ts`) is
    **built and checked, and has not been played** (the standing rule: no
    hand-played game unless the user asks). It is the land, the cities, and
    the Human side of `LAB_DWARF_MID`; the player is the Cult with fourteen
    technologies (every unit and every rite; not Harvest Rites), 17 units
    worth 68 Coins (5 Initiates, 2 Idol Bearers, 2 Familiars, 2 Hexers, 2
    Summoners side by side, a Stargazer, a Caller, 2 Chosen), 35 Coins on
    the first turn, two free unit slots, and **12 Favour** and no daemon. A
    mission seat may now start with Favour (`favour`, a Cult seat's only).

## 22. Fold notes (`pulp_wars-mch9.21`)

Bead D1 folded this spec into
[the current rules](RULESET_7_CURRENT.md#26-cultist-faction-rules) at
`pulp-wars-poc-7r78`. It changed no code and no rule. The rules there were
written from the engine (`src/engine/rules/ruleset-v7.ts` and
`src/engine/v7/cult*.ts`), and **every number of sections 3 to 9 matches
the registry**: the nine units' costs, Hit Points, Attack, Defense, Move,
range, and Sight; the three summoned units' numbers, prices, Control, and
values; the Seizure's 5 HP and its double; the Offering's 2 population, 3
Favour, and level 2; Martyr's 6; the channel's 3 tiles; the grip's three
strands; a star's 5 + 1 at 2 to 4 tiles; the rites' 1 and 3 chanters;
Proclaim's 3 tiles; Ribbit's and Switcheroo's 2 tiles and their every
second turn; a frog's Defense 0.5 and Move 1; and the Tentacle's 3 tiles
and 3 rounds. No number differs.

Where the design text of sections 1 to 14 and the build differ, the build
is the rule. Most of these are choices the engine steps made and recorded
in [section 21](#21-implementation-notes); they are gathered here so that
nobody reads the design text as the rule.

| #   | Design text                                                                                                                      | As built                                                                                                                                                                                                                                                |
| --- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 4.2: "a daemon moves like a Martian walker"                                                                                      | It also defends like one: a daemon is never fortified and takes no cover (the walker rule of the current rules). The design did not say so.                                                                                                             |
| 2   | 6.2: a status disrupts when "another seat puts" it on a cultist; the list is Frozen, Stuck, Toothache, Splatted, Plagued, Bitten | Who caused it does not matter (the Cult's own Boo!, star, or daemon disrupts too), and the marks a hit leaves count as well: Terror, the hunted mark, the bombed mark, and Cracked. A frog is a status.                                                 |
| 3   | 6.4: an Unbound daemon "moves toward the target by its ordinary Move"                                                            | The rampage's walk is its own: zones of control, Roads, Snow, and terrain neither stop nor slow it; it never steps onto ice, a Rift, a center, a chest, or a curiosity tile. The target is chosen whether anyone sees it or not.                        |
| 4   | 8.1: the idol is raised "until the end of the Cult seat's next Start Turn"                                                       | Until the end of that Start Turn's channel check. A command that also disrupts the Idol Bearer wards nobody, and the Idol Bearer does not ward its own strand.                                                                                          |
| 5   | 8.4: Anchor is "once per turn" on a cultist "that holds a strand this turn (it may channel after the grip)"                      | The cultist must hold its strand before it is gripped. There is no once-a-turn mark: a Thing whose grip broke may grip again. The Thing's own Move does not fail the grip, but the strand counts three only while the Thing stands beside the cultist.  |
| 6   | 18, change 13: Martyr does not pay for "a wild unit's kill"                                                                      | It does not pay for a death as the target (or in the splash) of an attack **made by** an Unbound daemon or a Tentacle (sections 3 and 8.2). A Chosen that attacks one and dies of the retaliation is a Martyr.                                          |
| 7   | 13.1: "Muster counts daemons as kinds while commanded"                                                                           | It does not: Muster counts kinds with a price, and a daemon has none.                                                                                                                                                                                   |
| 8   | 7.1, 6.1: who may chant or help is "robed cultists that have not used a primary action"                                          | Also not Frozen and not a frog.                                                                                                                                                                                                                         |
| 9   | 7.3: the Herald consumes "a hostile unit that could be Seized by the leader"                                                     | Only one at 5 HP or less: a frog at half its Hit Points is Seized but not consumed. A chanter on the mark is consumed. An ally's unit and a Plagued or Bitten own unit block; so does a Barricade or a mound put on the mark.                           |
| 10  | 7.4: Star-fall's "kills are credited to the Stargazer"                                                                           | Its kill count grows for hostile victims only; own victims are Losses, and an own Chosen pays its Martyr. The mark may be any explored tile, water included, and neutral units are hit.                                                                 |
| 11  | 8.6: a city "may be Proclaimed again every turn"                                                                                 | A city that is Cowed already is refused (`COWED`), so two Heralds do not stack it. It ends with its owner's turn, so it can be Cowed again in every Cult turn. Cowed is built as "the city action is spent", and it ends at once if the city is taken.  |
| 12  | 9.1: a frog has "no attack, retaliation, capture, Kaboom, or other primary action"                                               | A frog gives no command but Move, Disembark, Promote, Disband, and Wait. "No cover" includes Snow and ice; a Blizzard's halving stays. A unit that is a frog already is no target.                                                                      |
| 13  | 9.2: Switcheroo takes a unit "own or enemy"                                                                                      | Any player's unit, an ally's too. Never a unit nothing moves (a Jawbreaker). The tiles are tested with the actor's Engineering and Navigation, and both units lose their capture eligibility.                                                           |
| 14  | 9.3: a Tentacle rises on "a free land or water tile within 3"                                                                    | On a tile its Caller's seat has explored, 1 to 3 tiles away; ice is allowed, a Rift and a center are not. A mind-controlled Caller has no Tentacle (section 13.1 did not name it). Every step of a held unit's Move must be beside the Tentacle.        |
| 15  | 6.1: the Horror appears on "a free land tile next to the Summoner that a Horror could enter"                                     | Also explored by the seat, never a settlement center, and not in an ally's territory.                                                                                                                                                                   |
| 16  | 3, 14.3: Favour is shown as "a row of green candles and a number"                                                                | One candle and a number (section 14.3, as built by U1).                                                                                                                                                                                                 |
| 17  | 14.3, as built by U3, said "a Cult match plays the title theme until one is delivered"                                           | It played nothing: a match whose viewer's faction had no theme was silent. U4 (`pulp_wars-mch9.20`) gave the Cult a stand-in, the Undead theme (`STAND_IN_THEME_FACTIONS_V1`), and corrected that sentence.                                             |
| 18  | 15.5: a channeller is worth "the value of the daemon it holds"                                                                   | The policy uses the daemon's price in Favour (5 and 20), not its unit value (6 and 24): section 15.9, rule 2. The other differences between sections 15.1 to 15.5 and the built policy are in sections 15.6 to 15.9.                                    |
| 19  | 4.2, 21.1: the summoned units have "role IDs"                                                                                    | They are not unit roles. A daemon's stored role is a mechanical role no rule reads (the Horror's `KNIGHT`, the Herald's and the Tentacle's `JUGGERNAUT`), which is why the big-body rules (no Seizure, Swallow, Knockback, or Bounce) cover the Herald. |

**Not checked by the fold** (stated in section 13.1 and not traced in the
code by D1, so the current rules do not repeat them): that a bound daemon
may attack a Barricade and what the Herald deals one, and that Shatter can
kill a Frozen bound Horror.

**Still open.** No number of the faction or of its Normal AI was tuned or
played, and the lab `LAB_CULT_MID` has not been played (the standing rule:
only if the user asks). The Cult's own sounds (bead `pulp_wars-mch9.24`)
were chosen from names and measurements and have not been heard
([section 14.2](#142-colour-looks-sound-music)). Its theme music is its
own since `pulp_wars-mch9.25` (`theme.cultists`), which ended the Undead
theme's turn as a stand-in.

## 23. The Cult redesign, folded (`pulp_wars-mch9.47`)

The user found the built Cult fought with its cultists instead of its
summons, had no defence, a boring early game, a Favour pile once the
Herald came, and a passive Herald, and approved a redesign on 2026-10-16
([the Cult redesign](RULESET_7_CULT_REDESIGN.md)). Its beads
(`pulp_wars-mch9.31` to `mch9.46`; engine at `pulp-wars-poc-7r85` to
`7r91`) are built, and bead D-R1 (`pulp_wars-mch9.47`) folds the result
here. It changed no code and no rule: every number below was read from the
engine at `7r91` (`CULT_ROLE_RULES_V7`, `CULT_SUMMONED_ROLE_RULES_V7`, and
the Favour and ability constants of `src/engine/rules/ruleset-v7.ts`). The
rules themselves are
[section 26 of the current rules](RULESET_7_CURRENT.md#26-cultist-faction-rules),
which win wherever this section and they differ; the reasons for each
change are the redesign's, and where its build differs from its own text
is [its section 19](RULESET_7_CULT_REDESIGN.md#19-as-built).

### 23.1 The roster as it now plays

**Summons are the army, the robed cultists the casters.** Attack and
Defense in whole units; cost in Coins for a trained unit and in Favour for
a summon.

| Unit                | Role         | Unlock (Cult name)               |      Cost |  HP | Attack | Defense | Move | Range | Its own rules                                                                                       |
| ------------------- | ------------ | -------------------------------- | --------: | --: | -----: | ------: | ---: | ----: | --------------------------------------------------------------------------------------------------- |
| Initiate            | `FIGHTER`    | start                            |   2 Coins |   7 |    1.5 |       1 |    1 |     1 | Pamphlets; channels, chants, joins a chant, helps, holds; captures                                  |
| Idol Bearer         | `GUARD`      | Fortification (Warding Circles)  |   3 Coins |  16 |    1.5 |     2.5 |    1 |     1 | Behold!, the warden's lasting aura; cannot attack after moving; channels; captures                  |
| Familiar            | `RAIDER`     | Scouting (Familiars)             |   3 Coins |   8 |      2 |       1 |    2 |     1 | Switcheroo at range 4; Charge (Raiding); Sight 2; not robed; captures                               |
| Hexer               | `MARKSMAN`   | Marksmanship (Hexers)            |   3 Coins |   7 |    1.5 |       1 |    1 |   1–2 | Ribbit every second turn; never advances; channels; captures                                        |
| Summoner            | `CAPTAIN`    | Administration (Leadership)      |   5 Coins |   7 |      1 |       1 |    1 |     1 | Sacrifice; Seize; Summon an Imp, a Horror, a Gibbering Mass; the Tentacle (Tentacles); the trickle  |
| Stargazer           | `CATAPULT`   | Sawmilling (Stargazers)          |   7 Coins |   7 |      — |     0.5 |    1 |     — | Star-fall alone, 2 to 4 tiles; no attack; channels; captures                                        |
| (vacant)            | `KNIGHT`     | nothing                          |         — |   — |      — |       — |    — |     — | The Caller is retired; its Tentacle is the Summoner's                                               |
| (vacant)            | `SWORDSMAN`  | nothing                          |         — |   — |      — |       — |    — |     — | The Chosen is retired, with Martyr and Pick Me!                                                     |
| Thing in the Cellar | `JUGGERNAUT` | reward only (levels 5 and up)    |         — |  40 |      4 |     3.5 |    1 |     1 | Anchor; captures                                                                                    |
| Imp                 | summoned     | Administration (Leadership)      |  2 Favour |   8 |      2 |       1 |    3 |     1 | Control 0 (no strand); Swarm; advances; captures while bound; worth 2                               |
| Horror              | summoned     | Administration (Leadership)      |  4 Favour |  18 |      4 |       2 |    2 |     1 | Control 1; Boo!; advances; captures while bound; worth 6                                            |
| Gibbering Mass      | summoned     | Metallurgy (Gibbering Masses)    |  5 Favour |  30 |      2 |       3 |    1 |     1 | Control 1, none on its Doorstep; Drag; immovable; never advances or captures; worth 6               |
| Herald              | summoned     | Explosives (The Stars Are Right) | 18 Favour |  60 |      7 |       4 |    2 |     1 | Control 3; Ravage; Unstoppable; Proclaim; advances; Hunger 2 a turn; captures while bound; worth 24 |
| Tentacle            | wild         | Chivalry (Tentacles)             |         — |   8 |      3 |       1 |    0 |     1 | Nobody's from birth; slaps the weakest beside it; Grab; sinks after 3 rounds                        |

The Imp is summoned by a Summoner alone; the Horror and the Mass need a
helper, another robed cultist beside the Summoner that has not acted. The
ships are the Human boats. The start unit, the rewards (two Initiates for
the Militia, a Familiar for the Scouts, the Thing at every level from 5),
and the treasure unit (a Familiar) are unchanged. The Cult fields seven
land units: its `KNIGHT` and `SWORDSMAN` slots are registered but nothing
trains, rewards, hires, or places a unit of them (`factionFieldsRoleV7`).

### 23.2 Favour, the cap, and the Hunger

- **Start:** 1 Favour (`CULT_STARTING_FAVOUR_V7`; 4 from `7r152`, 2
  before; a mission seat's own Favour, clamped to the cap, replaces it), so
  with the first trickle a Summoner trained in round 1 summons an Imp on
  its first turn, and a Horror waits for round 4 (section 23.9). A
  Cult seat also starts with **Leadership** (Administration, with
  Gathering) researched since `7r152`, so it trains a Summoner from turn 1;
  its first tier-1 research is still free (section 23.7).
- **Cap:** 30 (`FAVOUR_CAP_V7`). Any gain above it is lost (the
  `forfeited` of its `FAVOUR_GAINED`). Favour is public and not scored.
- **Sources:** a Sacrifice (the unit's value), a Seizure (twice the
  value), an **Offering of 2 population for 6** (3 before), a bound
  daemon's kill (the victim's value), a consumption on the Great
  Summoning's mark, and **the trickle**: at the check, +1 from each own
  Summoner on the board that is not disrupted (no status of the
  disruption rule), whether or not it channels (since `7r152`; before,
  only a Summoner whose strand held a daemon still bound). Martyr is gone.
- **Sinks:** Imp 2, Horror **4** (5 before), Gibbering Mass 5, the Great
  Summoning **18** (20 before), and **Hunger**: at each check after the
  trickle, 2 for each bound Herald, in unit-ID order; a Herald whose 2
  cannot be paid is Unbound at once (`DAEMON_UNBOUND` reason `HUNGER`),
  rampages, and is Furious.

**The variance rules, revised** (the user's approval): rule 3 now caps
Favour at 30 (still no cap on daemons or summons); rule 5 gains the
Hunger, an upkeep paid by a winning and a losing Cult alike; and rule 2
gains one exception, the Gibbering Mass on its Doorstep, which needs no
strand ([the redesign, section 3](RULESET_7_CULT_REDESIGN.md#3-the-variance-rules-revised)).

### 23.3 What changed in the rules

- **Behold! (the Idol Bearer, the warden)** is a lasting aura, with no
  command: while the bearer is on the board with no status of the
  disruption rule, its idol stands. An attack from two or more tiles on an
  own unit beside it is **halved** (rounded up; not the bearer's own idol
  on itself; two idols halve once), and a hostile unit beside it may attack
  **only an Idol Bearer** (Awestruck, the old Pick Me! rule). The old
  Behold! (a hurt channeller keeps its strand) is gone.
- **Star-fall** is cast by the Stargazer **alone** (one that has not
  moved, 2 to 4 tiles away) and deals **6, plus 3 for each chanter**.
  Nobody joins at the begin; in the casting turn any robed cultist beside
  the Stargazer may **Join the chant** (`JOIN_CHANT`, its primary action;
  it may have moved, and cannot move after). A disrupted chanter takes 3
  off; a disrupted Stargazer fizzles the star; it never fizzles for want of
  chanters. The Great Summoning keeps its circle of three at the begin.
- **Switcheroo** reaches **4** tiles (2 before); nothing else changed.
- **The Tentacle** is the **Summoner's**, with Chivalry (shown as
  **Tentacles**), one per Summoner, free of Favour, with the Caller's
  numbers.
- **Every daemon advances after a kill**, bound or Unbound, except the
  Gibbering Mass; the Herald's second attack is made from the victim's
  tile. An advance can carry a bound daemon out of its channellers' reach.
- **An Unbound daemon's target**, at its reach of Move + 1 (Imp 4, Horror
  3, Mass 2, Herald 3): the nearest robed cultist within 2; else the
  nearest unit in reach that is no summon; else the nearest summon in
  reach; else it walks toward the nearest non-summon. Ties: its own seat's
  unit, then the fewest HP, then the lowest ID.
- **The Imp:** **Swarm**, a unit with two or more of a seat's bound Imps
  beside it does not strike back at their attacks. Since `7r152` it needs
  **no strand** (Control 0; its Brood is inert) and **captures** (section
  23.7).
- **The Gibbering Mass:** **Doorstep**, at the check it needs no strand on
  or beside an own city center or beside an own standing idol; **Drag**, a
  hostile unit that begins a Move beside it moves one tile. Immovable (a
  Crushing Shove crushes it); it never advances and never captures.
- **The Herald** costs 18, advances, and eats 2 Favour a turn (above).
- **Technology names:** Chivalry is shown as **Tentacles** and Metallurgy
  as **Gibbering Masses** (it also keeps the Forge and Arms Industry); the
  rest are as in [section 11](#11-technology-tree).

### 23.4 What was removed

The **Caller** (`KNIGHT`) and the **Chosen** (`SWORDSMAN`), with their
cards, art, and glossary entries (their raw generations stay as history);
**Martyr** (the Favour source `MARTYR`); **Pick Me!** (`PICK_ME`, the
`cult.taunts` list, `PICK_ME_SHOUTED`, `PICK_ME_NOT_LEGAL`, and
`ATTACK_TAUNTED`, now `ATTACK_AWESTRUCK`); **the Behold! command**
(`BEHOLD`, the `cult.idols` list, `IDOL_RAISED`, `IDOL_DROPPED`,
`BEHOLD_NOT_LEGAL`, `previewBeholdV7`), and Star-fall's need of a chanter
and its sweep of every unacted neighbour into the begin.

### 23.5 Which sections of this spec it replaces

Read these for the reasons of the original design only; the rule is
sections 23.1 to 23.4 and the current rules:

| Here                                          | What changed                                                                                                                                                                                                                       |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| One-page summary, the brief, 1                | The roster (no Caller, no Chosen; the Imp and the Mass), Favour (capped, the trickle, no Martyr), the Unbound target, Star-fall's chanters, the review axes                                                                        |
| 2. The variance rules                         | Rules 2, 3, and 5 revised (23.2)                                                                                                                                                                                                   |
| 3. Favour                                     | Start 2, cap 30, Offering 6, prices 2 / 4 / 5 / 18, the trickle, Hunger; no Martyr                                                                                                                                                 |
| 4.1 to 4.4. Roster                            | 23.1: the casters' 7 HP, the Hexer's 3 and the Stargazer's 7 Coins, the vacant slots, the Imp and the Mass                                                                                                                         |
| 5.3. Offering                                 | 6 Favour (its conditions unchanged)                                                                                                                                                                                                |
| 6.1, 6.2, 6.4. Summon, Channel, Unbound       | Three summons; Brood and Doorstep at the check; the four-step target and the Unbound advance                                                                                                                                       |
| 7.1, 7.3, 7.4. Rituals, the Herald, Star-fall | Star-fall alone and joined; the Herald at 18, its advance and Hunger                                                                                                                                                               |
| 8.1, 8.2. Behold!, Pick Me! and Martyr        | Behold! is the warden's aura; Pick Me! is its Awestruck; Martyr is gone                                                                                                                                                            |
| 9.2, 9.3. Switcheroo, the Tentacle            | Range 4; the Tentacle is the Summoner's, with Tentacles                                                                                                                                                                            |
| 10. Balance against the Humans                | Old numbers; the redesign's head-to-head is [its section 4.3](RULESET_7_CULT_REDESIGN.md#43-head-to-head-hand-computed)                                                                                                            |
| 11. Technology tree                           | Chivalry is Tentacles, Metallurgy Gibbering Masses, neither unlocks a unit                                                                                                                                                         |
| 14. Presentation                              | The retired units' art left the runtime; the Imp, the Mass, nine icons, the summon chooser, and the board marks of [the redesign, sections 13 and 14](RULESET_7_CULT_REDESIGN.md#13-interface)                                     |
| 15. Normal AI                                 | Rebuilt by A-R1 to A-R4: [the redesign, sections 12.5 to 12.8](RULESET_7_CULT_REDESIGN.md#125-as-built-a-r1-the-army-rules-and-favour-pulp_wars-mch938) and [Normal AI, the Cult seat](../architecture/NORMAL_AI.md#the-cult-seat) |
| 16, 17. Worked examples, validation           | Worked and validated on the old numbers; not redone (no simulation)                                                                                                                                                                |

### 23.6 The rest of the redesign

The Normal AI was rebuilt for the new Cult without a match (A-R1 to A-R4,
`pulp_wars-mch9.38` to `mch9.41`); the interface shows Favour as "n / 30",
the trickle and the Hunger, the warden's ring and halved shots, the join
icon, the summon chooser, Brood links, the Doorstep pip, the Drag ring,
and the Swarmed and Dragged marks (U-R1 to U-R3, `pulp_wars-mch9.42` to
`mch9.44`; [board targeting](../ui/BOARD_TARGETING.md#38-the-cultists-the-channel-bead-pulp_wars-mch918));
the Imp, the Mass, and their icons were drawn by the PixelLab pipeline
(ART-R1, `pulp_wars-mch9.45`;
[the Cult's art direction](../art/factions/CULT.md#the-redesigns-summons));
and campaign mission 10 was retuned and hand-played at revision 4 (C-R1,
`pulp_wars-mch9.46`;
[the campaign design, section 11.17](CAMPAIGN.md#1117-mission-10-on-the-redesigned-cult-pulp_wars-mch946)).
No number was tuned by simulation, and `LAB_CULT_MID` (revision 2) has
still not been played.

### 23.7 The Cult buff (`pulp_wars-k1li`, `7r152`)

> Since `7r157` the start is Leadership without Gathering:
> [section 23.10](#2310-leadership-only-pulp_wars-vt9k-7r157).

The user wants the Cult to get its strong tools early. Five changes, built
in [section 26 of the current rules](RULESET_7_CURRENT.md#26-cultist-faction-rules):

1. **A Leadership start.** A Cult seat starts with Administration
   (Leadership) researched, with its prerequisite Gathering (the player
   schema keeps a researched list closed under prerequisites), and with 4
   Favour (1 since `7r154`, section 23.9). A mission seat's own
   technology list and Favour replace them.
   The free tech is not held against the seat: its first tier-1 research
   is still free, because the free opener and the research price count
   only technologies beyond the faction's start (`researchedBeyondStartV7`;
   since `7r54` a price grows with cities, not with technologies). The
   technology card says "Known from the start".
2. **Star-fall lands at the end of the casting turn**, in End Turn right
   after idle recovery and before `TURN_ENDED`, so the enemy cannot walk out
   from under it; joining the chant still happens in the casting turn. A
   star that hurts its own seat's channellers breaks their strands at
   once, so they do not hold at the next check. The Great Summoning is
   unchanged (it completes at the next Start Turn, with the enemy's turn to
   answer).
3. **The Imp**: Control 0, so it needs no channeller and never breaks loose
   at the check; summoning it forms no strand, and a Channel on an own
   bound Imp is refused. Brood is kept in the code but can never fire (no
   Imp is ever short). It captures villages and cities, and has 8 HP (6).
   An Unbound Imp (its seat eliminated) still rampages, and one strand
   binds it again.
4. **The trickle** pays 1 for each own Summoner on the board with no
   status of the disruption rule, channelling or not; a hurt Summoner
   still pays. The cap stays 30.
5. **The Normal AI** summons an Imp for each free village near its
   Summoner (and a pack of up to four for the front), sends its Imps to
   free villages through the campaign errands like any capturer, channels
   no Imp, and no longer channels for the trickle alone.

### 23.8 Strands survive chip damage (`pulp_wars-awg0`, `7r153`)

The user found the Cult too weak after the buff, and the calibration found
a single chip unbinding a Horror: a 7-HP cultist lost its strand to one
point of damage. Built in
[section 26.5 of the current rules](RULESET_7_CURRENT.md#265-the-channel-strands-and-the-check):

1. **The threshold.** A loss of Hit Points disrupts a unit only when it
   leaves it at **half its maximum or less** (`hp * 2 <= maxHp`; one
   helper, `hitPointLossDisruptsV7`). A 7-HP Initiate chipped to 5 or 4
   keeps its strand; a hit to 3 breaks it, and a unit already at half or
   less loses it to any further loss. A death or removal, a move that is
   not its own, a status, and a change of owner disrupt as before, chip
   or not. Combat damage grows with the defender's Hit Points lost, so two
   chips in a row usually do it.
2. **Where it applies.** The one comparison of the disruption rule
   (`unitDisruptionCausesV7`), so a strand's cultist (after every command,
   at the Start Turn after Plague, and after each rampage of the check),
   and a ritual's leader and chanters. Left as they were: a Thing's grip
   (it never minded its own Hit Points), a standing idol's bearer, the
   trickle, and a Mass's Doorstep (all by status only), and every push,
   Boo! and other move.
3. **The AI.** Every seat against the Cult counts a blow as breaking a
   strand or a chanter only at the threshold (`cultAgainstHitDisruptsV7`,
   reading the combat preview's damage, kill, and statuses), values a chip
   by its share of the breaking damage (`disruptingDamageV7`), and puts it
   first when the offered blows on each needed channeller add up to the
   break this turn. The Cult seat's channel plan and its Great Summoning
   check count an enemy against a channeller or chanter only when the
   enemies' danger to it reaches the breaking damage.
4. **The interface.** The Candlelit and Chanting chips and the glossary say
   "hurt to half its HP or less"; the disruption cause reads "it was badly
   hurt". A Gibbering Mass's summon tile reads "Needs strand" where it
   would stand off its Doorstep (the summon preview's new `doorstep`), and
   its sentence says why; the Imp's summon sentence says it needs no
   strand. Mission CU4's hint is "A cultist hurt to half HP or less drops
   its strand."

No number was tuned by simulation and no match was played for it.

### 23.9 The early trim (`pulp_wars-ze7t`, `7r154`)

The user, after the buff: the Cult is "maybe too strong straight away in
early game". The wish stays the one that led to the buff: start weaker than
the others, reach the summons in a normal game, and be stronger late.

**What made the start a spike.** Not the Imp, Star-fall, or the strands:
the Favour clock. A Cult seat opens with 5 Coins and Leadership, so it
trains a Summoner in round 1; at round 2 it holds its 4 starting Favour
plus the first trickle, 5, and a Horror costs 4. A Horror in round 2 (18
HP, Attack 4, Move 2, no Coins, no unit slot) one-shots a full 12-HP
Fighter while the enemy has only one or two of them, every kill pays its
victim's value in Favour (2 for a Fighter), and that Favour buys Imps that
take the villages. In a text-mode game as the Cult against the Normal
Humans (dry land 11 x 11, seed 7) the round-2 Horror killed a Fighter in
round 4 and took the Human's second city in round 5; by round 7 the Cult
held 3 cities and 6 units against 1 city and 2 units (score 160 to 49).
The Normal AI's own Cult never found the spike: it trains its first
Summoner late, so in 50 headless games against Humans, Goblins and Undead
(rounds 1 to 20) it summoned an Imp in 29 (the first in round 4) and a
Horror in 20 (the first in round 8).

**The change.** One number: `CULT_STARTING_FAVOUR_V7` 4 to **1**. With
the trickle a Summoner trained in round 1 has 2 on its first turn, an
Imp's price, so the buff's "an Imp at once" stays; a Horror's 4 comes in
round 4 if the seat saves (an Imp in round 2 puts it at round 5 with a
second Summoner). A seat that Sacrifices its Initiate in round 2 (+2) can
still summon a Horror in round 3, which costs it the Initiate, a second
one to help, and both of the Summoner's early actions. Leadership at the
start, the trickle, the Imp, Star-fall, the strands, and every price are
unchanged. Every Cult seat of every mission names its own Favour, so no
mission changed (CU1 to CU6 keep 4, 8, 4, 8, 16, and 10).

| Starting Favour (Summoner trained in round 1) | First Imp | First Horror, saving | First Horror with a round-2 Sacrifice |
| --------------------------------------------- | --------: | -------------------: | ------------------------------------: |
| 4 (`7r152`, `7r153`)                          |   round 2 |              round 2 |                               round 2 |
| 2                                             |   round 2 |              round 3 |                               round 3 |
| **1 (`7r154`)**                               |   round 2 |              round 4 |                               round 3 |
| 0                                             |   round 3 |              round 5 |                               round 3 |

Other levers were weighed: 2 Favour still buys the Horror in round 3;
a later or capped trickle would also slow the mid game the user wants
stronger and would change every mission's Favour clock; the Imp is weak
alone (a Fighter kills it in two blows) and was what the user asked to
make useful; and Leadership at the start was the user's own idea. 1 is the
largest cut that keeps the Imp on the first Summoner's first turn.

**Checks.** The same seed played with 1 Favour and the Sacrifice line (the
strongest early line): the Horror came in round 3, killed two Fighters
and died in round 6; at round 7 the seats were level (2 cities each, score
106 to 93). The Normal AI's Cult changed little: in the same 50 games its
cities were the same at rounds 5, 10, 15 and 20, its units and score
within 6%, and its Favour at round 5 fell from 4.2 to 1.8; but it summoned
an Imp in 24 games (the first in round 6) and a Horror in 13 (the first in
round 9), because it trains its first Summoner late. That is the AI's
opening, not this rule, and is left to a follow-up. Mission CU1 (its own 4
Favour) was replayed with `scripts/play-text`: won on the first attempt in
round 10 of 12, two stars (an Imp and an Initiate took the villages, Imps
swarmed the patrol, and a Horror summoned at Incanton killed Hobb). Unit
tests pin the start and the timeline on hand-built states (`tests/unit/ruleset-v7-cult-early-trim-ze7t.test.ts`).

### 23.10 Leadership only (`pulp_wars-vt9k`, `7r157`)

The user, 2026-12-27: "The cultists today start with 2 tech for free -
leadership and gathering which is upstream from leadership. Let's have them
start with just leadership without gathering."

**The change.** `CULT_STARTING_TECH_IDS_V7` is `["ADMINISTRATION"]`.
Gathering is researched like any technology, or taken as the free first
tier-1 technology, which stays. A seat that wants both Fruit and Game now
pays for one of them, like every other faction. Leadership's child (Land
Grants) needs Leadership only; Gathering's other child (Harvest Rites)
still needs Gathering.

**The promise that went.** A faction's starting technologies were closed
under prerequisites, and the player schema refused a list that was not. It
now accepts a missing prerequisite for a starting technology of the
player's own faction and for nothing else. Everything else already asked
the owned set directly: research legality and offers, price, the Lost
Expedition's notes, the AI's chains (they stop at an owned technology), and
the research prompts. Mission lists stay closed under prerequisites. In the
technology tree Leadership is owned behind a Gathering that is on offer;
the line between them is drawn thin and plain (`technologyEdgeStateV7`,
"unwalked") so that it does not read as a path already bought.

**The Normal AI** needed no rule. In 24 starts (its own first four turns, no
match) the free opener was Gathering 15 times, Hunting 8, and Shorecraft
once, always the one that levels its capital in round 1; before, it was
Hunting 12 times, Crafting 7, Shorecraft 4, and Familiars once, because the
Fruit was already open. It trained a Summoner by round 4 in 9 of the 24 (5
before), and in round 1 in none, before or after: a Summoner costs 5 Coins
and the opener's harvests come first. Cult results measured before `7r157`
are not comparable.

Tests: `tests/unit/ruleset-v7-cult-leadership-start-vt9k.test.ts` and
`tests/integration/ruleset7-cult-leadership-start-dom.test.ts`.

## Appendix A. The proposal's fifteen decisions, answered

| #   | The proposal's question                         | Answer under the 2026-10-09 direction                                                                                                                                                        |
| --- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Which shape?                                    | Neither the blend nor the purer shapes: **daemons on a channel**, with sacrifice and Favour as the economy and three multi-cultist rites (section 1).                                        |
| 2   | A resource of its own?                          | **Yes: Favour**, the one special economic mechanic, uncapped and public (section 3; the alternatives in 12.1).                                                                               |
| 3   | Can a wild thing capture or besiege?            | An Unbound daemon or a Tentacle: **no**, never stands on a center. A **bound** daemon: **yes**, like every land unit (the snowball).                                                         |
| 4   | Mind Control, bites, Infect on summoned things? | **No to all.** Daemons are not living and are immune to Mind Control; the Martian and Undead answers go through the channellers.                                                             |
| 5   | How many at once?                               | **No limit** (variance rule 3): Favour and channellers are the only limits. One Tentacle per Caller (the spell's shape).                                                                     |
| 6   | Who may be sacrificed, and the last unit?       | **Any own unit** except daemons, Eggs, and Plagued or Bitten units, the last unit included; enemies by **Seize** (living, broken: 5 HP or less, or a frog at half HP, held by two cultists). |
| 7   | Familiar capture after Switcheroo?              | **No longer reachable**: a swap never touches a settlement center (section 9.2).                                                                                                             |
| 8   | How easily is a controller distracted?          | **Any HP loss** (since `7r153` one to half HP or less, section 23.8), a shove, an enemy status, a capture: the one disruption rule (section 6.2); Behold! is the exception for HP loss.      |
| 9   | Let a daemon loose on purpose?                  | **Yes**: stop channelling it; it is Unbound at your next Start Turn and Furious for that turn. The AI does it only when it cannot hold one (section 15.2).                                   |
| 10  | Is the Great Summoning's monster uncontrolled?  | **No: the Herald is bound** by three channellers; it is uncontrolled only when the upkeep fails. The Tentacle stays wild from birth.                                                         |
| 11  | Rain of Fish?                                   | **Cut**: the Cult has one economic mechanic. The Offering takes its place and goes the other way.                                                                                            |
| 12  | Field Defense?                                  | **No**; Fortification is Warding Circles (the Idol Bearer and Behold!).                                                                                                                      |
| 13  | The colour?                                     | **Eldritch green `#00ff78`**, after the capture check (bead ART1).                                                                                                                           |
| 14  | The name and the words?                         | **Cultists** (`CULT`); **Sacrifice** and **Seize** on the buttons (the user's words, confirmed); Unbound, not berserk (section 14.1).                                                        |
| 15  | Nine players?                                   | **Allowed** (the user, 2026-10-09); bead E1 adds the nine-seat rows and U4 the setup screen.                                                                                                 |
