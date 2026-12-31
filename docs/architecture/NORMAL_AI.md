# Greedy Normal AI

## The Coins of level 2: three games of the player against the AI in the same seat (`pulp_wars-kali.37`)

No change to the policy. From the same start the player is 19 Coins ahead of the policy by round 8 and 39 by round 12, because the player levels the first
cities at once, always with the Stockpile, and then turns the lead into cities by good attacks in rounds 8 to 20. **The Stockpile always, at level 2, looked like +5 points
in tuning and was not confirmed: +1.8 +-1.2 in ffa, +2.9 +-2.5 in the user's setup, -4.4 +-2.5 in rich.** The code was taken out.

**The comparison.** Three games the player won or led (Humans in seat 0 without a head start; four or five AI rivals, Normal and allied, Harder,
Brutal). The start of each is the same under today's rules but for one technology of a Cult rival. The present policy took the player's seat 8 times a game;
the rivals played the AI of those days (the graft of `pulp_wars-kali.34`), and 2% of the seat's and 4% of the rivals' decisions were replaced by their second choice, so that
the runs differ. Means of the three games, player / policy; a dead seat counts as 0, sums stay as they were.

| Round                          | 4         | 6         | 8         | 10        | 12        | 16        | 20        |
| ------------------------------ | --------- | --------- | --------- | --------- | --------- | --------- | --------- |
| **Score share, %**             | 9 / 13    | 18 / 12   | 19 / 12   | 21 / 11   | 25 / 11   | 34 / 8    | 37 / 5    |
| Cities                         | 1.0 / 1.9 | 2.7 / 2.2 | 3.0 / 2.5 | 3.7 / 2.3 | 4.3 / 2.2 | 6.0 / 1.9 | 7.0 / 1.4 |
| ... of them taken from a rival | 0 / 0     | 0 / 0     | 0.3 / 0   | 0.7 / 0.1 | 1.3 / 0.1 | 2.3 / 0.2 | 3.0 / 0.2 |
| City levels                    | 2.0 / 2.9 | 6.0 / 3.8 | 7.7 / 4.2 | 9.3 / 5.2 | 11 / 5.5  | 19 / 5.3  | 26 / 5.0  |
| **Coins had so far**           | 17 / 14   | 33 / 22   | 50 / 31   | 70 / 42   | 91 / 52   | 159 / 72  | 251 / 91  |
| ... on units                   | 5 / 4     | 7 / 6     | 11 / 9    | 17 / 12   | 21 / 16   | 34 / 24   | 63 / 31   |
| ... on growth                  | 4 / 7     | 17 / 11   | 27 / 11   | 33 / 18   | 37 / 21   | 70 / 28   | 98 / 35   |
| Worth of the units             | 5 / 7     | 9 / 8     | 15 / 8    | 19 / 10   | 18 / 11   | 33 / 11   | 60 / 13   |
| Killed / lost so far, player   | 0 / 1     | 2 / 2     | 7 / 4     | 15 / 8    | 26 / 13   | 48 / 29   | 71 / 45   |
| Killed / lost so far, policy   | 0 / 1     | 2 / 2     | 5 / 5     | 8 / 8     | 12 / 13   | 20 / 22   | 24 / 31   |

In two of the games the policy was dead in all 16 runs by round 26; in the third it was alive in all 8, with 10% of the score in round 30 where the player had 29%. The player
lost no city before round 33 in any of them.

- _The first cities pay for the next._ The player took the Stockpile at all 14 levels 2 by round 16; the policy took the Militia at seven of
  eight, because its rule asks for it while the seat has fewer than two units a city, which in the opening is always. That is 12 Coins by round 8
  against none, and it is most of the Coins the player was ahead by then. They went into the next level. At level 3 the player always took Scouts, the policy Walls at two in five.
- _Few things bought._ Until round 12 almost only Fighters. The policy bought Hunting early in every run; the player kept 7 to 10 Coins until the first
  villages stood.

**Takeovers** (the policy plays on from the player's state, 4 runs each, score share in round 26 to 30; the player's own at the end in the last column):

| From round                | 1   | 4   | 8   | 12  | 16  | The player |
| ------------------------- | --- | --- | --- | --- | --- | ---------- |
| Four allied Normal rivals | 0   | 0   | 0   | 8   | 25  | 61         |
| Four Harder rivals        | 0   | 27  | 34  | 28  | 52  | 59         |
| Five Brutal rivals        | 10  | 8   | 20  | 12  | 27  | 29         |

Taken over in round 16 the policy keeps most of the lead against rivals, taken over in round 4 none or half of it. Against four allies it loses at any time.

**Turn by turn.** For each of the player's turns of rounds 1 to 20 the policy played the same position, and then the policy played six rounds on from both (60 turns).
A turn of the player's is worth +1.2 +-0.5 points of share more. Of 60 turns the player
holds fewer centers than the policy in 40 (more in 3), keeps 3 Coins or more beyond what it keeps in 28, kills more in 20 (less in 10), attacks more often in 19 (less often in 9) and rests
more units in 18 (fewer in 4). The first two recur in all three games, the last three in the first two.

- _Purchases first, fights later._ With only the player's purchases, and the policy leading the units, a turn of rounds 1 to 7 was worth +1.0 +-0.6 (all of the difference);
  with only the player's unit commands, a turn of rounds 8 to 20 +1.1 +-0.6 (all of the difference again).
- _The fights._ In rounds 10 to 13 the player dealt 4.6 Coins of damage a turn from positions where the policy dealt 2.7, for 0.9 against 0.6 taken. The policy calls none of the player's 139 attacks bad; a third
  of them were made by units it kept on a center or sent elsewhere. Over the three games the player's attacks dealt 3.8 times what they cost.

**Forced on the bench** (change of the tested seats' score share in round 16; the third column is a Human seat without a head start against four Harder AIs):

| The tested seats ...                                      | ffa (24)   | User's setup (20) | Human, no head start (58) |
| --------------------------------------------------------- | ---------- | ----------------- | ------------------------- |
| **take the Stockpile and the Scouts always**              | +2.0 +-1.7 | +3.9 +-2.5        | +0.1 +-1.1                |
| research nothing in rounds 2 to 5                         | -1.3 +-1.2 | -0.5 +-2.0        | -0.2 +-0.7                |
| both, rest hurt units, and make good hits left at the end | +1.0 +-1.8 | +2.5 +-2.2        | +0.8 +-1.1                |

Only the rewards seemed to have a cause of the size of their gain: Coins spent in the first 16 rounds.
Forcing the good fights first is not settled: +0.6 +-0.8 points a turn on 11 positions of the player's, and four matches of ffa.

**The rule that was tried.** A Normal army seat outside missions takes the Stockpile at level 2, also when short of units or threatened; the Cult (two Initiates for a Militia) keeps its
choice. In tuning (20 rounds, `main` against it, ffa 18 pairs, user's setup 10; that form had the Cult in it) it stood at **+5.0 +-2.1** and +4.8 +-5.3; with Scouts always at level 3
at +4.8 +-1.9 and +5.7 +-6.9; only from the second city on at +2.3 +-2.0 and +7.4 +-2.4.

**The confirming run** (30 rounds; sizes, clock and gate written down first, read once; stopped by the clock after 15 of 24 blocks; no error, no refused command):

| Scenario (first seed)  | Pairs played / planned | Share, reference | Share, change | Strong seat (coop: lone player) alive |
| ---------------------- | ---------------------- | ---------------- | ------------- | ------------------------------------- |
| ffa (5200000)          | 150 / 240              | 50.6             | +1.78 +-1.22  | -0.7 +-1.8                            |
| User's setup (5300000) | 75 / 120               | 64.7             | +2.85 +-2.49  | -1.3 +-5.2                            |
| rich (5400000)         | 45 / 72                | 76.7             | -4.40 +-2.47  | +6.7 +-8.0                            |
| h2h (5500000)          | 30 / 48                | 50.6             | +4.16 +-3.40  | no such seat                          |
| coop (5600000)         | 30 / 48                | 60.7             | -0.05 +-2.03  | -3.3 +-3.3                            |

The gate asked for two standard errors in ffa or the user's setup; neither has them. No faction is down by two in ffa (Humans +3.1 +-2.0, Undead -1.0 +-1.8). A gain of
one or two points is neither shown nor excluded.

- _The cause was smaller than it looked._ In ffa a seat spends 20 Coins more by round 30, but it goes without seven free units, 14 Coins' worth: 6 net, worth half a point to one. Income is
  +0.3 +-0.1 in round 8 and +0.5 +-0.1 in round 12, the army +2.4 +-0.6 in round 16 (of 29); cities stay the same (+0.0 +-0.1). The player's lead in cities does not follow from the Coins alone.
- _In the player's own seat_ the rule changed nothing that counts: 8 runs a game again, dead in all 16 of the two games, 11% of the score in round 30 of the third (10% without it).

**What is left.** The attacks of rounds 8 to 20: the player finds good ones for units the policy keeps on a center or moves elsewhere, and takes three cities by round 20 to the policy's 0.2. That is the
part no bench arm here settled. The reward rule may be tried again with some 600 ffa pairs, together with something that uses the Coins, and with rich watched.

## Cities lost to the strong seat: they are outgrown, not surprised (`pulp_wars-kali.36`)

No change to the policy. A city that falls to the strong seat in rounds 10 to 26 has been under its eyes for eight turns or more, and at the
end its seat's whole army is a fifth to a quarter of the strong seat's. No unit idles elsewhere that could have saved it, and hardly any was
thrown away in bad attacks. What the seats could change is where their Coins go: two thirds of them go to growth and technology while the
enemy gathers, mostly because no unit can be trained under a garrison. Units given for nothing at such cities are worth +3.9 to +8.0 points
of score share, as much as losing none of them; **bought at their price, in four forms, they won nothing** (-6.6 to +1.9). There was no confirming run.

**The counts** (`main` = `fde313a85` in every seat; ffa with all factions 96 matches from 5100000, the user's setup 60 from 5110000). A match loses
2.3 cities to the strong seat in these rounds in ffa and 2.2 in the user's setup (354 in all). Values are Coins of units times their share of HP.
_Near_: own units within 3 tiles; _foe_: the strong seat's within 4.

| Turns before the seat's last one           | 4         | 3         | 2         | 1         | 0         |
| ------------------------------------------ | --------- | --------- | --------- | --------- | --------- |
| **ffa**: near / foe                        | 14 / 24   | 14 / 30   | 13 / 37   | 11 / 44   | 9 / 52    |
| ... Coins on units / growth and technology | 3.2 / 7.7 | 4.0 / 7.1 | 3.1 / 8.2 | 3.1 / 7.4 | 2.5 / 6.5 |
| **User's setup**: near / foe               | 16 / 25   | 16 / 30   | 16 / 36   | 14 / 41   | 12 / 47   |
| ... Coins on units / growth and technology | 4.3 / 7.2 | 4.6 / 6.5 | 3.8 / 7.4 | 4.0 / 7.5 | 3.5 / 5.7 |

- _Warning._ A unit of the strong seat was in sight within 4 tiles for 8 turns or more in the median ffa case (9 or more in the user's setup; the count stops at
  9), for two turns or fewer in 6% and 8%, and never for none.
- _Strength._ At the fall the seat's whole army is worth 22 against 109 (user's setup 26 against 92); the strong seat's force at the city alone is
  more than all the seat has in four of five cases. The strong army grows from 16 to 151 between rounds 10 and 26, an ordinary one from 16 to 63.
- _Odds_ (the first 60 and 40 matches). Of the turns on which a city sees the strong seat, those with at least as much near as foe are followed by its fall within three rounds in 0 to 5%, those
  with half to all of it in 8% and 14%, those with less than half in 38% and 36%.
- _What takes it._ A giant stood near in 77% and 87%, killed the garrison in 38% and 51% and took the center in 40% and 60%. In half of the ffa cases (three in ten in the
  user's setup) the seat had only basic units there, or none; it owned 5.5 technologies against 9.6 (6 against 8).
- _Losses before._ In the five rounds before, the seat lost 19 to 21 Coins of units to the strong seat and 8 to 14 to others, and under 1.5 in its
  own attacks. Other tested seats were hitting the strong seat too in 72% and 82%.
- _Afterwards_ the strong seat keeps 41 to 46 near the city; the seat and all others together have as much there in 18% and 29%. 13 of the 354 were retaken within five rounds.

One main cause for each city, by rules fixed beforehand, the first that holds, looking at the last four turns (36 ffa and 20 user's matches):

| Main cause                                                                                            | ffa (89) | User's setup (46) |
| ----------------------------------------------------------------------------------------------------- | -------- | ----------------- |
| No warning                                                                                            | 0%       | 0%                |
| Not weaker at the city in one of these turns, and lost all the same                                   | 18%      | 28%               |
| Units that could have walked there would have been enough                                             | 3%       | 2%                |
| ... with the Coins that did not become units as well                                                  | 21%      | 26%               |
| ... with the units lost in own attacks as well                                                        | 1%       | 2%                |
| **None of these: outweighed** (seat's army 11, strong seat's 127 and 122, the force needed 62 and 70) | **56%**  | **41%**           |

A first version of these rules looked back up to nine turns and called 61% to 74% "not weaker": it caught passers-by of long ago, so it was replaced and
the new one counted on other matches.

_Why the Coins do not become units._ A tested side has 22 to 25 turns a match with an outweighed city (near less than foe). On those it spends 205 to 216 Coins on
growth and technology, 62% to 70% of them while no city has any unit on offer though the outweighed one still has its action. On 13 to 15 of these turns that city
ends the turn with its action unused and a unit slot free: its garrison stands on the center (sometimes an enemy, which was not counted apart), holds as
well as any unit it could be swapped for (`pulp_wars-kali.10`), and nothing can be trained under it. The forced rule below found a garrison to move 17 and 27 times a match.

**The gifts and the rule** (tested seats, rounds 10 to 26, a city outweighed by the visible units of any enemy; score share in round 30 against `main`; ffa 36
pairs from 5100200, user's setup 27 from 5110200; one refused command, in the first row):

| Change                                                                                       | ffa             | User's setup   | Cities lost to the strong seat (of 3.0 / 3.3) |
| -------------------------------------------------------------------------------------------- | --------------- | -------------- | --------------------------------------------- |
| **Gift**: the Coins of growth and technology come once more, as units at the outweighed city | **+3.9 +-2.0**  | **+8.0 +-3.3** | -0.8 +-0.4 / -1.3 +-0.4                       |
| Gift: no capture by the strong seat counts, its unit is set back beside the center           | **+5.4 +-1.7**  | **+8.0 +-2.2** | -1.3 +-0.4 / -2.0 +-0.4                       |
| Gift: the tested seats do not attack each other                                              | +0.3 +-1.8      | -0.8 +-2.9     | -0.3 +-0.3 / -0.3 +-0.4                       |
| **At its price**: no growth or technology while a city is outweighed and a unit is on offer  | +1.9 +-3.7 (12) | -5.9 +-3.8 (9) | -0.2 +-0.5 / +0.1 +-0.5                       |
| The garrison steps aside and the city trains, forced from outside the policy                 | -1.9 +-1.2      | -2.9 +-2.2     | +0.2 +-0.2 / 0.0 +-0.3                        |
| ... as a rule of the policy, before the city levels                                          | -2.8 +-1.7      | -4.7 +-3.3     | +0.1 +-0.3 / +0.3 +-0.6                       |
| ... after the levels, so that only technology and dear growth pay for it                     | +0.2 +-1.2      | **-6.6 +-2.7** | -0.1 +-0.2 / +0.7 +-0.5                       |

- _What the gift says._ It gave each seat 41 Coins of units in ffa and 51 in the user's setup, for 0.10 and 0.16 points a Coin: as much as a Coin given in any other
  way (0.09 to 0.16, `pulp_wars-kali.35`). A unit on the spot, in time, is worth no more than its price, so nothing is won by taking the Coins from growth.
- _The ceiling._ Losing none of these cities for 17 rounds is worth 5 to 8 points. A rule for the defence must save a quarter to two fifths of them to be worth 2.
- _Their wars among themselves_ cost the tested seats cities and units, but not share: with a truce more of them are alive in round 30 (+11 +-4 and +14 +-4 points), and
  the strong seat takes hardly fewer cities.
- _What the rule did._ In ffa it had 0.6 units more in round 16 (before the levels) and none more in round 20; in the user's setup fewer Coins came in (-0.7 a turn in round 16)
  and the army was worth 2 to 3 Coins less in the same round. Why it is weaker there was not traced; that a garrison beside its center dies sooner is a guess.
- The bar, written down first, was +1.5 points in one of the two and not below -1.5 in the other. No form passed, so the code was taken out and nothing went to fresh seeds.

**What is left.** The city is lost long before it falls. The strong seat's army is twice an ordinary one by round 16 and its income 1.6 times,
twice by round 26; with its head start of 25 Coins and 5 a turn that is a fact of the bench, and in the user's games of a better opening. Defence at the
gates has now been tried from every side (`pulp_wars-kali.10`, `kali.14`, here). Two questions are open: what an ordinary seat could do in rounds 8 to
12, before the armies part; and whether giants, which take half of the cities, can be stopped by something cheaper than another giant.

## Markets before units: income counted, and a rule that was dropped (`pulp_wars-kali.35`)

No change to the policy. An ordinary seat earns little by round 20 because the technology for Markets comes in round 24. The
head start of the strong seat explains most of its lead. A Market given for nothing is worth 3 to 4 points of score share. A rule that
makes the seats that own the technology build Markets before units looked good on tuning seeds (+2.0 +-0.7 in 144 matches) and **failed the
confirming run: -0.6 +-0.6 in ffa (400 pairs)**, with fewer tested seats alive. The code was taken out.

**The rule that was tried.** A Normal army seat outside missions that owns Administration built the Market that brings the most Coins, 2
a turn or more, before it trained: for 6 Coins it is repaid in three turns. Neither the war footing, the savings plan nor the Coins
kept for a technology held it. It went before city levels above 2 and after a level 2, whose Stockpile gives its price back at once, and waited while
an enemy stood within two tiles of an own center that nobody held. The seat neither saved for a Market nor researched Administration sooner.

**The counts** (`main` = `d4528198`, all seats; ffa with all factions, 198 matches to round 30 from 4500000, 4520000 and 4530000; the user's
setup, 90 from 4510000 and 4540000). Income of a seat still alive, by its source:

| Round                              | 8   | 12   | 16   | 20   | 24   |
| ---------------------------------- | --- | ---- | ---- | ---- | ---- |
| **Tested seat, ffa**               | 7.1 | 9.4  | 11.9 | 15.2 | 19.1 |
| ... city levels                    | 6.3 | 8.5  | 10.5 | 12.4 | 14.1 |
| ... Markets                        | 0.0 | 0.2  | 0.9  | 2.5  | 4.8  |
| ... capital and Miracles           | 1.0 | 1.0  | 1.1  | 1.2  | 1.4  |
| ... lost to sieges                 | 0.1 | 0.4  | 0.6  | 0.9  | 1.1  |
| **Strong seat, ffa** (the same AI) | 6.9 | 12.8 | 19.7 | 27.0 | 34.8 |
| ... city levels                    | 6.0 | 10.8 | 14.2 | 17.3 | 20.6 |
| ... Markets                        | 0.0 | 1.2  | 4.3  | 8.5  | 12.5 |
| **Tested seat, user's setup**      | 7.0 | 9.3  | 12.1 | 15.7 | 20.6 |
| ... Markets                        | 0.1 | 0.4  | 1.1  | 2.8  | 5.6  |

Trade (Commerce) pays nobody anything before round 24.

- _The head start makes most of the lead._ With `main` in every seat, the strong seat earns 28.4 Coins in round 20 with its head start and 17.0
  without it (-11.4 +-1.3, 54 pairs); a tested seat of the same matches that is still alive earns 14.4. Half of the gap of round 20 is Markets, a
  third city levels. Where ratchet 2 had the old AI in that seat it earned 28.9 (other seeds): Miracles instead of Booms hardly make the lead.
- _Not land._ In half of the seats a tile that would pay 2 Coins is free by round 8, in two cities by round 9 (user's setup: by round 6
  and 8). In round 12, 71% of the seats could place two Markets or more; a tile beside two families of buildings, for 3 Coins, is rare
  before round 20 (0.3 a seat).
- _Technology first._ Administration with Gathering costs 12 Coins when the first tile is free, 10 to 15 later, a turn and a half of
  income. With the Markets it opens it is repaid within 8 turns for 61% of the seats in round 8 and 83% in round 12. The median seat
  owns it in round 24 and builds its first Market in round 26; 58% build one by round 30. Before it come Farming, Drill (a Workshop), Forestry,
  Shorecraft and Scouting.
- _Then order._ A seat with the technology, a free tile and 6 Coins built the Market in 376 of 736 turns of rounds 8 to 20 (user's setup 171 of 341). On
  the others it spent 5.1 Coins on units and 4.3 on other growth, and kept 1.7. The Cult, which starts with the technology, built its first
  Market in round 13, with a tile free from round 6 to 8 on.
- _By faction_ the median round of Administration is 22 to 30 (Dwarfs 22, Martians 23, Humans 24; Goblins 30, Candy 28, Ice Folk and
  Dinosaurs 27; 39% of the Undead ever own it), by map 23 to 26.

**The gifts** (tested seats, score share in round 30 against `main` on the same seeds; ffa 54 pairs, user's setup 36):

| Given for nothing                                           | ffa             | User's setup   | Coins more spent on all else by round 16 / 20 / 30 (ffa) |
| ----------------------------------------------------------- | --------------- | -------------- | -------------------------------------------------------- |
| One Market, in the best city, in round 10                   | **+3.6 +-1.2**  | **+4.2 +-2.1** | 11 / 18 / 31                                             |
| ... in round 14                                             | **+4.3 +-1.0**  | +2.7 +-2.0     | 3 / 11 / 32                                              |
| ... in round 18                                             | +1.5 +-0.9      |                | 0 / 4 / 15                                               |
| 2 Coins a turn from round 10                                | **+11.1 +-1.8** |                | 15 / 29 / 72                                             |
| 24 Coins in round 10                                        | **+11.9 +-2.0** |                | 34 / 43 / 74                                             |
| Administration in round 10, Markets before units (72 pairs) | **+6.8 +-1.4**  |                | 7 / 26 / 79                                              |

- _A Coin is a Coin._ Each extra Coin a seat can spend by round 30 is worth 0.09 to 0.16 points, wherever it comes from. A Market gives
  fewer than the 2 a turn: it comes in place of one the seat would have built later, and it falls with its city.
- _Early Coins triple._ 24 Coins in round 10 are 74 by round 30. That is the bar for anything bought in round 10.

**Buying it.** Rules on tuning seeds (ffa, share in round 30; 72 pairs from 4520000, 72 from 4530000; user's setup 54 from 4540000):

| Rule                                                                 | from 4520000 | from 4530000   | User's setup | All else by round 14 / 20 |
| -------------------------------------------------------------------- | ------------ | -------------- | ------------ | ------------------------- |
| **Markets before units, for a seat that owns Administration**        | +1.2 +-1.0   | **+2.8 +-0.9** | +1.5 +-1.8   | 0 / +3                    |
| Administration in place of the technology the seat would buy         | -0.4 +-0.9   |                |              | -1 / -4                   |
| ... and Markets before units                                         | -0.5 +-1.3   |                |              | -1 / -2                   |
| ... also in place of growth technology before the signature          | -0.8 +-1.3   |                |              | -4 / -2                   |
| ... and bought before the units, where it is repaid in 8 turns       | +0.2 +-1.2   |                |              | -5 / 0                    |
| ... where it is repaid in 5                                          |              | +2.1 +-1.1     | +0.4 +-1.9   | (user's) -2 / +3          |
| ... Administration only where the land asks for no growth technology |              | +2.8 +-0.9     |              | as the first line         |

- _Why not the technology too._ It raises income by a sixth in round 20 (+2.2 to +2.4 Coins, against +0.5 for the first line), and is still no
  better: what it displaces is growth technology, levels and giants (-0.15 a seat in round 20), and the seat has 4 or 5 Coins less for
  everything else until round 18. `pulp_wars-kali.13` found the same with 108 pairs of other seeds.
- One gift was invalid and is not in the table: the first try at a free Administration put the technologies in an order the engine
  refuses, and all its matches stopped in round 10. It was repaired for the row above.

**The confirming run** (against `d4528198`; the strong seat and everybody untested play it in both arms). The sizes and the gate
were written down first and everything was read once. Other programs shared the machine, so the last four scenarios were played side by
side and stopped by the clock, before any number was read. No error, no refused command.

| Scenario (first seed)  | Pairs played / planned | Share, reference | Share, change | Strong seat alive | Harm a run of this size misses half the time / one time in five |
| ---------------------- | ---------------------- | ---------------- | ------------- | ----------------- | --------------------------------------------------------------- |
| ffa (4600000)          | 400 / 400              | 47.2             | -0.61 +-0.60  | +0.3 +-0.9        | 1.2 / 1.7                                                       |
| User's setup (4700000) | 175 / 300              | 64.5             | +0.65 +-1.41  | -4.6 +-3.4        | 2.8 / 4.0                                                       |
| rich (4800000)         | 87 / 150               | 70.1             | +2.21 +-1.46  | -3.4 +-3.4        | 2.9 / 4.1                                                       |
| h2h (4900000)          | 42 / 72                | 54.4             | +1.73 +-1.54  | no such seat      | 3.1 / 4.4                                                       |
| coop (5000000)         | 39 / 72                | 55.6             | +2.61 +-2.09  | +2.6 +-2.6        | 4.2 / 5.9                                                       |

The gate asked for a gain of two standard errors in ffa or the user's setup. Neither has it. In ffa the tested seats are also alive less often at
the end (-2.3 +-0.9 of 42.9%), and Pangea loses 3.4 +-1.3; the other maps are even. By faction in ffa: Cult -2.0 +-1.1, Dwarfs -1.5 +-0.8, Martians -1.1
+-0.8, Ice Folk -0.3 +-0.7, Candy +0.3 +-0.4, Undead +0.4 +-0.6, Dinosaurs +0.6 +-0.3, Goblins +0.7 +-0.6, Humans +1.0 +-0.8.

What the rule did (mean of the tested seats, a lost seat counts 0; bold: two standard errors):

| Measure, by round                                           | ffa                          | Change                                        | User's setup                 | Change                                        |
| ----------------------------------------------------------- | ---------------------------- | --------------------------------------------- | ---------------------------- | --------------------------------------------- |
| Income, 12 / 16 / 20 / 30                                   | 9.34 / 11.47 / 13.56 / 15.35 | **+0.25** / **+0.35** / **+0.42** / +0.29     | 8.76 / 10.26 / 11.63 / 13.95 | **+0.31** / **+0.44** / **+0.73** / +0.51     |
| Markets, 12 / 16 / 20 / 30                                  | 0.12 / 0.43 / 0.93 / 1.96    | **+0.16** / **+0.18** / **+0.19** / **+0.12** | 0.25 / 0.48 / 0.89 / 1.80    | **+0.11** / **+0.17** / **+0.20** / **+0.18** |
| Cities, 12 / 16 / 20 / 30                                   | 3.33 / 3.32 / 3.20 / 2.62    | -0.01 / -0.01 / **-0.03** / -0.05             | 2.71 / 2.70 / 2.61 / 2.46    | +0.00 / +0.01 / +0.02 / -0.02                 |
| Units, 16 / 20 / 30                                         | 10.50 / 11.47 / 12.14        | **-0.14** / **-0.23** / -0.08                 | 9.12 / 10.21 / 11.32         | +0.03 / -0.01 / +0.30                         |
| Giants alive, 16 / 20 / 30                                  | 0.27 / 0.82 / 1.95           | **+0.02** / **+0.07** / -0.00                 | 0.58 / 1.04 / 1.78           | **+0.06** / +0.05 / +0.07                     |
| Cities lost before round 20, by all tested seats of a match | 2.36                         | **+0.12**                                     | 3.87                         | -0.10                                         |
| Round of the first giant (41: none)                         | 25.86                        | -0.22                                         | 25.56                        | -0.35                                         |

- _It did what it was built for, and that is little._ 0.2 Markets more in round 20, 0.4 Coins a turn, 2 Coins more spent on all else by round 20 and 6
  by round 30. At 0.09 to 0.16 points a Coin that is worth half a point to one, which 400 pairs cannot tell from nothing.
- _And it has a price in ffa._ In rounds 16 to 20 the seat stood there with 0.1 to 0.2 units fewer, and lost 0.12 +-0.03 cities more before round 20. The three factions that lost most (Cult, Dwarfs, Martians) are those that own Administration most often. That this is the cause is a guess: no match was traced for it.
- _The tuning run misled._ On its 144 matches the rule stood at +2.0 +-0.7 in round 30, in the confirming run at -0.3 +-0.4 in the same
  round. The last edit before the confirmation (tiles reserved for another building are passed over) is not the reason: 23 of the
  tuning matches played again with the final code end the same. It was the best of seven variants, and its gain was twice what its Coins could explain.
- _Think time_ (24 matches, three policies side by side, 9 processes, load 24 to 43 from other programs; CPU a turn against `1c318052`): the rule
  -12% mean, -8% p95; `main` -6% and -1%. Each policy plays its own matches, so single halves differ by 20%.

**What is left.** Administration given for nothing in round 10 (+6.8 +-1.4) says that the way to Markets is worth much; its price takes all of it.
The rules tried here moved what a seat spends on all else by -4 to +4 Coins by round 20, the gifts that showed anything by 11 to 43. The
order of a seat's purchases does not hold that much. A city does: it pays 4.3 Coins a turn in round 20 and 5.9 in round 30, ten times
what this rule brought. In ratchet 2 the tested seats lost 4.8 cities a match to the strong seat and took 1.2 from it:
that is where to look next, in rounds 16 to 24.

## Ratchet 2: what the AI has gained since `7810a529` (`pulp_wars-kali.34`)

A measurement, no change to the policy. `main` (`58c191c3`) is stronger than the AI of `7810a529` where every seat is a
rival: **+7.9 +-2.2 points of score share in ffa, and 54.3% +-1.5 (50 is even) in h2h**. With three allies against one player
(+0.9 +-1.8) and on Brutal (`rich`, +3.3 +-2.1) no gain is proven. Five policy changes lie between: the stand (`pulp_wars-kali.10`), the
villages near home (`pulp_wars-r7sq`), the Boom at level 4 (`pulp_wars-kali.20`), the land's next technology
(`pulp_wars-kali.22`) and the Hire (`pulp_wars-kali.32`).

**Method.** Both arms play today's rules (`7r158`): the old AI is today's tree with `src/ai` as it was at `7810a529`, and four files
edited so that it compiles and knows the healing of `7r158` (below). Three tested seats, two in h2h; the strong seat (seat 0, with a head
start) is the **old** AI in both arms, as in ratchet 1. Seeds, sizes and measures were written down before the first match and read once after the
last: ffa 108 pairs from 4000000 (all factions), h2h 72 seeds from 4100000 (each played twice with the seats swapped; the seed is
the unit), coop 72 from 4200000, rich 108 from 4300000 (45 rounds, the others 40). 720 matches, no error, no refused command.

Old, new, and the paired difference with its standard error. Rounds that a match did not reach are left out, so fewer pairs stand behind rounds
20 and 30 (ffa 102 and 93, h2h 63 and 45, coop 58 and 35, rich 74 and 52). In h2h "old" and "new" are the two sides of the same matches.

| Tested seats                | ffa                          | h2h                          | coop                       | rich                         |
| --------------------------- | ---------------------------- | ---------------------------- | -------------------------- | ---------------------------- |
| **Score share, end**        | 45.6 to 53.5, **+7.9 +-2.2** | 45.7 to 54.3, **+8.6 +-3.1** | 68.8 to 69.7, +0.9 +-1.8   | 77.1 to 80.4, +3.3 +-2.1     |
| Seats alive, %              | 38.0 to 45.7, **+7.7 +-2.6** | 60.8 to 66.0, +5.2 +-3.2     | 82.9 to 84.3, +1.4 +-2.3   | 68.2 to 72.5, +4.3 +-2.9     |
| Cities a seat, round 12     | 3.22 to 3.34, +0.12 +-0.04   | 3.10 to 3.42, +0.32 +-0.08   | 3.30 to 3.25, -0.05 +-0.05 | 3.56 to 3.63, +0.07 +-0.04   |
| ... round 16                | 3.22 to 3.35, +0.13 +-0.05   | 3.24 to 3.53, +0.29 +-0.10   | 3.34 to 3.35, +0.01 +-0.05 | 3.71 to 3.71, 0.00 +-0.05    |
| ... round 20                | 3.12 to 3.27, +0.15 +-0.05   | 3.23 to 3.69, +0.46 +-0.14   | 3.22 to 3.31, +0.09 +-0.07 | 3.64 to 3.65, 0.00 +-0.07    |
| ... round 30                | 2.53 to 2.85, +0.32 +-0.09   | 2.90 to 4.09, +1.19 +-0.27   | 2.89 to 3.14, +0.26 +-0.13 | 3.21 to 3.44, +0.23 +-0.12   |
| ... end                     | 1.86 to 2.40, +0.54 +-0.15   | 3.21 to 3.93, +0.72 +-0.27   | 3.54 to 3.61, +0.07 +-0.12 | 3.81 to 4.06, +0.24 +-0.16   |
| Income a seat, round 12     | 9.3 to 9.5, +0.2 +-0.1       | 9.1 to 9.6, +0.5 +-0.2       | 11.5 to 11.0, -0.5 +-0.2   | 13.9 to 13.5, -0.4 +-0.2     |
| ... round 16                | 11.9 to 11.6, -0.3 +-0.3     | 11.9 to 12.5, +0.6 +-0.4     | 14.9 to 13.5, -1.4 +-0.4   | 18.4 to 16.6, **-1.7 +-0.4** |
| ... round 20                | 14.5 to 14.1, -0.3 +-0.4     | 15.3 to 16.0, +0.7 +-0.8     | 17.5 to 16.3, -1.2 +-0.5   | 21.9 to 19.2, **-2.6 +-0.6** |
| ... round 30                | 16.7 to 16.5, -0.1 +-0.8     | 20.2 to 25.7, +5.5 +-1.9     | 21.5 to 20.8, -0.7 +-1.2   | 23.3 to 22.7, -0.6 +-1.0     |
| ... end                     | 13.8 to 15.9, +2.1 +-1.2     | 22.5 to 25.9, +3.4 +-2.2     | 25.2 to 23.4, -1.8 +-1.0   | 26.4 to 26.3, -0.1 +-1.4     |
| Giants had in all, a seat   | 2.9 to 4.2, +1.3 +-0.2       | 3.3 to 5.1, +1.8 +-0.3       | 2.6 to 3.5, +0.9 +-0.2     | 3.6 to 5.0, +1.5 +-0.3       |
| ... on the board at the end | 1.3 to 1.7, +0.3 +-0.1       | 2.1 to 2.9, +0.8 +-0.3       | 1.8 to 2.5, +0.7 +-0.2     | 1.8 to 2.4, +0.6 +-0.2       |
| Units a seat, round 20      | 11.0 to 11.9, +0.9 +-0.3     | 11.5 to 14.0, +2.5 +-0.6     | 14.0 to 15.0, +1.0 +-0.4   | 14.7 to 16.3, +1.6 +-0.4     |
| Worth of the army, round 20 | 34.7 to 42.6, +7.9 +-1.1     | 36.1 to 49.5, +13.4 +-2.2    | 48.3 to 58.6, +10.3 +-1.6  | 58.4 to 71.5, +13.1 +-2.1    |
| ... without giants          | 32.5 to 31.8, -0.7 +-0.9     | 33.9 to 38.2, +4.3 +-1.7     | 41.7 to 41.7, 0.0 +-1.2    | 49.5 to 48.1, -1.4 +-1.5     |
| First city taken, round     | 28.8 to 29.1, +0.2 +-0.7     | 28.3 to 26.4, -1.9 +-0.8     | 32.5 to 32.0, -0.6 +-0.7   | 26.8 to 27.4, +0.6 +-0.9     |
| First city lost, round      | 22.9 to 24.0, +1.1 +-0.6     | 25.3 to 27.4, +2.1 +-0.7     | 32.6 to 33.3, +0.7 +-0.7   | 28.8 to 29.6, +0.8 +-0.9     |

The first city taken from or lost to another player, as the mean of the seats; a seat that never does counts as the round after the last.

| Strong seat (the old AI)     | ffa                           | coop (the lone player)     | rich                       |
| ---------------------------- | ----------------------------- | -------------------------- | -------------------------- |
| Alive at the end, %          | 90.7 to 81.5, **-9.3 +-3.6**  | 51.4 to 48.6, -2.8 +-5.2   | 38.9 to 37.0, -1.9 +-5.1   |
| First in score at the end, % | 63.9 to 53.7, **-10.2 +-5.1** | (none)                     | 19.4 to 13.0, -6.5 +-4.6   |
| Cities, round 12             | 3.45 to 3.29, -0.16 +-0.09    | 3.56 to 3.45, -0.11 +-0.12 | 2.69 to 2.63, -0.06 +-0.09 |
| ... round 16                 | 4.11 to 3.78, -0.33 +-0.13    | 3.74 to 3.51, -0.23 +-0.14 | 2.76 to 2.92, +0.17 +-0.15 |
| ... round 20                 | 4.77 to 4.25, -0.52 +-0.16    | 4.29 to 3.74, -0.55 +-0.17 | 3.15 to 3.20, +0.05 +-0.19 |
| ... round 30                 | 6.85 to 5.84, -1.01 +-0.28    | 5.71 to 4.74, -0.97 +-0.41 | 4.79 to 4.04, -0.75 +-0.35 |
| ... end                      | 8.88 to 7.16, -1.72 +-0.46    | 3.65 to 3.25, -0.40 +-0.35 | 2.87 to 2.16, -0.71 +-0.48 |
| Income, round 12             | 13.7 to 13.6, -0.2 +-0.4      | 17.5 to 17.6, +0.1 +-0.5   | 10.4 to 10.9, +0.5 +-0.4   |
| ... round 16                 | 22.8 to 21.2, -1.6 +-0.9      | 24.0 to 21.1, -2.9 +-1.0   | 14.9 to 16.0, +1.0 +-0.9   |
| ... round 20                 | 32.4 to 28.9, -3.5 +-1.1      | 30.7 to 26.8, -3.9 +-1.2   | 21.0 to 20.5, -0.5 +-1.4   |
| ... round 30                 | 54.6 to 44.7, -9.9 +-2.2      | 48.4 to 38.6, -9.8 +-3.8   | 37.0 to 31.2, -5.8 +-3.1   |
| ... end                      | 75.3 to 58.0, -17.3 +-3.9     | 29.0 to 25.2, -3.8 +-3.1   | 24.2 to 16.8, -7.5 +-4.1   |
| Giants had in all            | 11.1 to 9.4, -1.7 +-0.5       | 6.3 to 6.3, 0.0 +-0.5      | 5.3 to 4.6, -0.7 +-0.6     |
| Cities lost in all           | 0.87 to 1.22, +0.35 +-0.16    | 2.39 to 2.53, +0.14 +-0.19 | 2.29 to 2.55, +0.26 +-0.20 |
| First city taken, round      | 20.1 to 21.0, +0.9 +-0.9      | 24.3 to 25.9, +1.5 +-1.6   | 32.8 to 33.3, +0.6 +-1.3   |
| First city lost, round       | 32.3 to 30.4, -1.9 +-1.4      | 25.8 to 24.3, -1.5 +-1.2   | 23.5 to 22.4, -1.2 +-1.4   |

- _In `rich` the strong seat is not strong_: the Brutal head start goes to the three AI seats, not to seat 0, which ends first in 13% of the matches. The
  tested seats hold 80% of the score there, so that scenario asks how rich seats play, not whether they hold.
- _The watch on the strong seat_ (it lived 4.0 +-1.8 points more often after `pulp_wars-kali.10`) is over: it lives less often in ffa.
- _By map_, score share, ffa / h2h (twice the distance from even) / coop / rich: Dry Land +10.3 +-5.2 / +16.4 +-7.3 / +7.2 +-3.1 / -1.1 +-5.1, Pangea +9.1 +-5.8 /
  +12.1 +-6.2 / +2.5 +-3.0 / +8.4 +-4.1, Lakes +5.9 +-3.0 / +5.1 +-5.0 / +0.6 +-3.4 / +5.9 +-4.6, Continents +6.4 +-2.9 / +0.8 +-5.7 /
  -6.7 +-4.3 / -0.2 +-2.4. In coop the gain of ratchet 1 lay on Lakes
  and Continents; this one lies on Dry Land.

Score share of a tested seat by its faction, new against old:

| Faction   | ffa (36 seats)                | h2h (32)                  | coop (24)                | rich (36)                |
| --------- | ----------------------------- | ------------------------- | ------------------------ | ------------------------ |
| Humans    | 16.7 to 19.5, +2.8 +-3.4      | 20.6 to 25.5, +4.9 +-4.6  | 21.7 to 20.1, -1.6 +-2.1 | 23.1 to 26.9, +3.8 +-3.5 |
| Undead    | 13.8 to 13.3, -0.5 +-1.9      | 18.9 to 14.5, -4.4 +-4.4  | 20.2 to 18.5, -1.8 +-2.0 | 29.2 to 25.4, -3.7 +-3.5 |
| Goblins   | 16.9 to 18.2, +1.3 +-3.4      | 23.5 to 26.0, +2.5 +-3.0  | 23.3 to 24.9, +1.6 +-1.9 | 24.7 to 24.6, 0.0 +-2.9  |
| Martians  | 34.1 to 38.4, +4.3 +-4.0      | 35.2 to 45.7, +10.4 +-5.4 | 31.5 to 31.2, -0.3 +-1.7 | 43.5 to 47.6, +4.1 +-3.5 |
| Dinosaurs | 10.3 to 9.7, -0.6 +-1.6       | 15.8 to 18.8, +3.0 +-3.6  | 23.5 to 24.2, +0.7 +-1.5 | 18.2 to 17.1, -1.2 +-2.2 |
| Ice Folk  | 11.2 to 14.1, +3.0 +-2.0      | 22.5 to 30.4, +7.9 +-4.7  | 26.1 to 27.3, +1.3 +-2.4 | 21.7 to 28.3, +6.6 +-3.0 |
| Dwarfs    | 15.8 to 26.8, **+11.0 +-3.1** | 38.9 to 42.3, +3.4 +-3.7  | 20.3 to 19.8, -0.5 +-1.3 | 34.5 to 33.7, -0.8 +-3.8 |
| Candy     | 8.0 to 9.1, +1.1 +-1.9        | 14.7 to 17.1, +2.5 +-4.7  | 17.3 to 16.8, -0.6 +-2.0 | 16.2 to 15.3, -0.9 +-2.2 |
| Cult      | 9.8 to 11.2, +1.4 +-1.8       | 15.6 to 24.2, +8.6 +-3.1  | 22.4 to 26.3, +3.9 +-2.0 | 20.2 to 22.2, +2.0 +-2.9 |

The Dwarfs in ffa stand out (3.6 standard errors). The Cult in h2h (2.8) and the Ice Folk in rich (2.2) are the next of 36 comparisons, of which one or two
pass 2 by luck. The Undead lean down in all four scenarios, never by 2 standard errors.

**Against ratchet 1** (`7810a529` over `9c7be042`, under `7r156`, the strong seat `9c7be042`; so the levels of the two tables do not
compare, only the gains):

| Gain                                    | Ratchet 1      | Ratchet 2      |
| --------------------------------------- | -------------- | -------------- |
| ffa, score share                        | +13.7 +-2.3    | +7.9 +-2.2     |
| ... tested seats alive, points          | +10.2 +-3.2    | +7.7 +-2.6     |
| ... cities a seat, end                  | +0.79 +-0.16   | +0.54 +-0.15   |
| ... strong seat's cities, end           | -2.41 +-0.49   | -1.72 +-0.46   |
| ... income a seat, rounds 12 / 16 / 20  | +2.2/+3.9/+5.8 | +0.2/-0.3/-0.3 |
| h2h, share of the new side (50 is even) | 63.1 +-2.8     | 54.3 +-1.5     |
| ... the first match of each seed only   | 63.1 +-2.8     | 55.1 +-3.1     |
| coop, score share                       | +4.8 +-2.1     | +0.9 +-1.8     |
| ... player eliminated, points           | +9.7 +-4.9     | +2.8 +-5.2     |

What grew in ratchet 1 was income, in ratchet 2 giants: up to round 20 the whole growth of a tested seat's army in ffa, coop and rich is giants
(the worth of the rest is unchanged), and in coop and rich the seats have less income for it.

**The graft.** The rules between the two are `7r157` (the Cult starts without Gathering) and `7r158` (every healer heals 4, several may heal
one unit). The old policy on today's engine needed these edits, all about healing: the condition "not tended this turn"
dropped in four places and the field in two hand-made units; 4 HP for every heal instead of 2 (4 for Shamans and on machines); a Repair counts HP on every
unit as it did on machines, so it takes the hurried place before the chips more often; and the Engineer is known by
`mendsBarricades`. Not carried over: that a heal of 1 HP goes last. Asked in 18 matches on `7810a529`'s own tree at each of its
34865 decisions, the graft gave the same command in 34785 (99.8%). The other 80: 59 Sugar Tosses and 8 Balms on
units that had been healed that turn, which the old rules did not offer; 4 Repairs and a Balm that heal more now; and the first turn of each of the 8 Cult seats, whose
Gathering now counts as the free first technology. Played from the same seeds on today's engine, it gave the same commands to the end in 8 of the 18
matches; in two up to round 22 and 36, where the positions differed only in the HP that a heal had given; and in the 8 with a Cult up to its
first turns, when it has no Gathering to harvest with.

**Think time** (24 `think` matches, CPU time a turn, the three policies side by side):

| Run                                  | `1c318052` mean / p95 | `7810a529` (graft)     | `58c191c3`             |
| ------------------------------------ | --------------------- | ---------------------- | ---------------------- |
| Nine processes, as in earlier rounds | 249 / 1025 ms         | 208 / 912 (-16%, -11%) | 232 / 980 (-7%, -4%)   |
| Three processes                      | 142 / 574 ms          | 126 / 563 (-11%, -2%)  | 133 / 566 (-6%, -1%)   |
| ... the first twelve matches         | 127 / 437 ms          | 132 / 603 (+4%, +38%)  | 145 / 591 (+14%, +35%) |

`pulp_wars-kali.32` measured -16% and -2% for the same policy. The longest turn was 1.9 s, against 6.0 of `1c318052` (three processes).

**Where the AI is still weak.** From the new arm of the same matches, and for the buildings and technologies from 54 of the ffa pairs
played again to round 20 with a trace.

_When the lead is settled._ In ffa the strong seat ends first in 58 of 108 matches. In half of those it is first for good from round 13 on (quartiles
10 and 19). In 45 it ends 1.5 times ahead of the next, for good from round 21 (median), and in 38 twice ahead, from round 27.

| Round                                       | 8   | 12  | 16  | 20  | 24  | 30  | 40  |
| ------------------------------------------- | --- | --- | --- | --- | --- | --- | --- |
| It ends first, if it is first now, %        | 77  | 72  | 72  | 76  | 79  | 81  | 100 |
| ... if it is not first now, %               | 46  | 38  | 30  | 22  | 12  | 17  | 0   |
| Correlation of its share now and at the end | .42 | .59 | .66 | .76 | .81 | .91 | 1   |
| Gain of the new AI over the old, points     | 1.4 | 1.5 | 1.7 | 2.8 | 4.7 | 6.5 | 7.9 |

So the match is mostly decided between rounds 16 and 24, while two thirds of the gain come after round 20. The opening counts too: with
income below the others' in round 8 (the lowest third), before its Coins come in round 10, the strong seat ends first in 30%, in the highest third in 75%.
It wins most often on Dry Land (70%; Lakes 56, Pangea 52, Continents 37), as Dwarfs (11 of 12), Martians (9) and Ice Folk (8), and against
Candy (69%) and the Cult (67%); against Martians 36%, Goblins 39%.

1. **Coins beside the people, rounds 11 to 20.** Where the strong seat ends first it has in round 20 no more cities than the best
   tested seat (4.9 and 5.0; the mean is 3.2), and city levels little higher (4.2 and 3.9 a city), but an income of 35 against 21 (mean 13). The strong seats of
   the trace hold 3.4 Markets and 3.4 Economic Miracles then, a tested seat 0.9 and 0.3. The old AI had 1.8 Miracles: the Boom took the place of 1.3 +-0.1
   a seat, and with it goes the lower income in coop (-1.4 in round 16) and rich (-2.6 in round 20). Not sight: a tested seat knows
   as many hostile cities (3.1 and 2.8). The strong seat has 80 Coins from its head start by then, and that starts the gap, so not all of it is a fault.
2. **Thin technology and an army that trades badly, from round 20 on.** A tested seat knows 6 technologies in round 20, the strong one 13. Marksmanship:
   17% of the tested seats, 44% with the old AI, 92% of the strong seats; the land's technologies took its place. In rounds 21 to 30 tested seats of ffa kill 0.80
   Coins of units for each they lose, the strong seat 1.23. They lose 4.8 cities a match to it, take 1.2 from it and 3.0 from each other. Candy
   (94% alive in round 20, 67% in round 30, 35% at the end; ffa and rich together), the Cult (78, 57, 42), Dinosaurs (92, 76, 53) and Ice Folk
   (90, 65, 54) die most.
3. **Allies across water.** In coop the lone player is eliminated in 15 of 18 matches on Pangea and 13 on Dry Land, but 6 on Lakes and 3 on
   Continents. In round 20 the three allies together have four times his army on land, 1.9 times on Lakes and as much as he on
   Continents, where they took 0.3 cities from him by then (1.7 to 1.8 on land). There he is first for good from round 8 (median of the 12 matches he ends
   first in), and the new AI is no better than the old (-6.7 +-4.3).

These go together with losing; none is a proven cause, and what a cure would be worth was not tested here.

## Hire with the Coins that are over (`pulp_wars-kali.32`)

The outlet that `pulp_wars-kali.26` (below) found unused. A Normal army seat now hires at its Markets when it
has more Coins than it can use at its next turn.

**The rule** (`armyHireChoiceV7`, `armyCoinsWantedNextV7`; the Hire is `isPolicyCandidate`'s only `HIRE`):

- _Last of all._ A Hire has priority 1, just above End Turn. What is left then is what training, research and growth
  refused. In the scale mode no Hire is taken before the last window of units has had its choice (`NormalPolicyWorkV7.finish`).
- _Only from Coins to spare._ The seat keeps what it wants at its next turn beyond that turn's income: the dearest unit it
  can train in every city with a free slot, its next technology, and the reserve of an active naval plan.
- _The unit worth the slot._ A seat with a hoard is short of slots, not of Coins, so the Hire is the dearest unit it can train,
  its price less the share of the land army that is that unit already: in practice Knights with Catapults (or what a faction has in their place) between them.
  A support unit or a skirmisher only while the army is short of it (`armyRoleScoreV7`). If the Coins to spare do not
  pay that unit, the seat waits rather than give the slot to a cheap one.
- _Where it is needed._ At the Market of a threatened city, else at the one nearest to a visible hostile unit or a hostile
  center; never where the visible enemies would kill the unit before it acts (`visibleImmediateDamage`).
- _Not_ on Easy, in missions, in the opening harvest, or before the seat has met an enemy (one that must cross water counts as
  at war). A giant needs no slot kept: a reward giant may stand over the limit.
- _The turn ends._ A Market hires once, since the unit stands on its tile until the next turn, so a turn has at most one Hire a Market.

No faction has a rule of its own. Dinosaurs hire hatched, without an Egg, and a unit of two slots only where both fit.

**Tuning** (rich, 45 rounds, against `main` on the same seeds; each run fixed beforehand and read once at its end). Score share:

| What the Market hires                                               | 54 matches from 3800100 | 63 from 3800200  |
| ------------------------------------------------------------------- | ----------------------- | ---------------- |
| The unit the army's composition asks for (as training does)         | -0.14 +-0.60            |                  |
| The dearest unit of the classes the army is short of                | +0.57 +-0.40            |                  |
| The dearest, by a table of weights (Knight, Catapult, Marksman ...) | +0.74 +-0.40            |                  |
| ... keeping no Coins for the next turn                              | +0.73 +-0.33            |                  |
| **The dearest, less the share the army has of it** (the rule)       |                         | **+1.49 +-0.51** |
| ... the Cult an Initiate first while short of robed bodies          |                         | +1.62 +-0.54     |
| ... the Cult never                                                  |                         | +0.62 +-0.30     |

- _Not what training takes._ The composition asks for cheap units, and a cheap unit in a slot above the limit is worth little.
- _The Coins kept back make no difference to a rich seat._ They stay for the ordinary ones.
- _The Cult gains from hiring_, though its hires are robed: Stargazers, Idol Bearers and a few Summoners, bought with
  Coins its army has no use for. In rich, six of its 898 hires ended in a sacrifice.

**Confirmed on fresh seeds**, with seeds, sizes, code and gate written down before the first match and read once after the
last (`main` = `93084db8`, `7r158`; three tested seats, four in the user's setup, two in h2h):

| Against `main`             | rich, 400 from 3700000 | ffa, 400 from 3100000 | User's setup, 300 from 3200000 | h2h, 72 from 3300000 | coop, 72 from 3400000 |
| -------------------------- | ---------------------- | --------------------- | ------------------------------ | -------------------- | --------------------- |
| Rounds                     | 45                     | 40                    | 45                             | 40                   | 40                    |
| **Final score share**      | **+1.36 +-0.25**       | +0.33 +-0.07          | +0.56 +-0.12                   | +0.07 +-0.05         | +0.39 +-0.19          |
| ... on `main`              | 72.0                   | 47.3                  | 65.0                           | 50.9                 | 57.2                  |
| Tested seats alive, points | +1.83 +-0.51           | +0.33 +-0.24          | 0.00 +-0.17                    | 0.0                  | +0.46 +-0.46          |
| Strong seat alive, points  | +0.50 +-1.06           | 0.00 +-0.35           | -0.67 +-0.94                   | (none)               | +1.39 +-1.39          |
| Cities of the strong seat  | -0.22 +-0.05           | -0.03 +-0.01          | -0.07 +-0.04                   | (none)               | -0.04 +-0.03          |
| Cities a seat              | +0.07 +-0.02           | +0.01 +-0.00          | +0.02 +-0.01                   | +0.01 +-0.01         | +0.01 +-0.01          |
| Units a seat               | +1.88 +-0.17           | +0.41 +-0.07          | +0.72 +-0.09                   | +0.43 +-0.15         | +0.72 +-0.16          |
| Giants a seat              | +0.02 +-0.02           | +0.03 +-0.01          | +0.01 +-0.01                   | -0.01 +-0.01         | 0.00 +-0.02           |
| Coins left, round 30       | 7.7 to 5.5             | 3.0 to 3.0            | 2.8 to 2.8                     | 3.4 to 3.2           | 3.2 to 2.8            |
| ... round 40               | 95 to 50               | 30 to 16              | 48 to 23                       | 32 to 16             | 44 to 27              |
| Hires a seat               | 3.15                   | 0.53                  | 1.11                           | 0.64                 | 0.72                  |
| Matches without a Hire     | 174                    | 308                   | 209                            | 59                   | 47                    |

- _It is a late rule._ 85% of the hires in rich come from round 35 on, none before round 25, so nothing changes up to round 20, and
  279 of 1200 seats hire at all. It makes rich seats use what they have; it does not make the strong seat fall more often.
- _What is hired_ (rich, 3783): Knights 1764, Catapults 1416, Swordsmen 341, Guards 191, others 71, at 12.0 Coins. Of those that could live so
  long, 94% were alive after one round, 77% after three, 62% after five.
- _Growth._ In rich a seat spends 1.2 +-0.4 of 37 Coins less on growth after round 30, and has more city levels (+0.48 +-0.12) and income
  (+0.59 +-0.15) at the end. In ffa and the user's setup growth is unchanged.
- _By faction_ (rich): Cult +3.06 +-0.63 (6.8 hires a seat), Martians +0.52 +-0.25, Dinosaurs +0.40 +-0.19, Humans +0.54 +-0.36, Dwarfs +0.32 +-0.43
  (8.4 hires), Candy +0.15 +-0.22, Undead -0.13 +-0.24, Goblins -0.40 +-0.27, **Ice Folk -0.40 +-0.16**. In ffa only the Cult moves
  (+0.98 +-0.24).
- _The Ice Folk lose to their neighbours, not to the rule._ In 58 of the 66 matches that changed for them they hired nothing. In the other 8,
  played again with the rule on their seat alone, the change is +0.04 +-0.61, over all their 133 seats 0.00 +-0.03. The shares of a match add up to 100, and
  the Dwarfs, who hire the most, stand beside them in the rotation.
- No command was refused. Think time (24 `think` matches, the three policies side by side, CPU time): mean 174 ms a turn and
  p95 815, against 208 and 830 of `1c318052` (-16%, -2%); `main` in the same run 178 and 829. Only 2 of the 24 matches
  hold a Hire, so this is what the question costs, not what the units hired cost.

Tests: `tests/unit/ruleset-v7-hire-ai.test.ts`. The bench plays the scenario as `--scenario rich`.
Tuning seeds used: 3800000 to 3800008, 3800100 to 3800153, 3800200 to 3800262, 3800900 to 3800902.

**Next.** The hoard is halved, not gone: 50 Coins in round 40 of rich. In the 18 richest tuning matches 208 turns from round 31 on still ended
with 15 Coins or more, 70% of them after a Hire. In 40% no Market could hire though one stood free (the slots are full, extra one
included), in 34% a unit stood on every Market, and in 26% the rule refused what was on offer. So what is left asks for better units in the
slots a seat has, and for units that clear the Markets sooner, not for a looser rule.

## Rich seats that hoard: who, why, and what the Coins would be worth (`pulp_wars-kali.26`)

No policy change. The hoard is real, but it comes late (from about round 31), in one tested seat of four to eight on
Brutal, and mostly in seats that lead already. Turned into the best units for nothing, the Coins were worth **+1.39 +-0.70 points
of score share (1.98 standard errors)**, just short of the 2 that were asked for before the run. So no rule was built,
and no confirming seed was opened. The outlet the AI leaves unused is **Hire** at a Market.

**How large the hoard is**, on `main` (`86788d92`, `7r158`): Coins left at the end of a tested seat's turn. The same 36
matches from 3602000 (16 by 16, four seats, all nine factions, 40 rounds) with ordinary seats (the `ffa` scenario), with
the head start of Harder and with that of Brutal (20 Coins on this board); and 18 Brutal matches of six seats on 20
by 20 from 3601000, 45 rounds:

| Rounds                                                   | Ordinary | Harder   | Brutal    | Brutal, six seats |
| -------------------------------------------------------- | -------- | -------- | --------- | ----------------- |
| 11 to 15                                                 | 1.5      | 1.7      | 1.8       | 2.0               |
| 16 to 20                                                 | 1.9      | 2.3      | 2.5       | 2.3               |
| 21 to 25                                                 | 2.5      | 2.6      | 3.1       | 2.6               |
| 26 to 30                                                 | 3.3      | 4.5      | 5.8       | 4.7               |
| 31 to 35                                                 | 6.3      | 9.0      | 14.9      | 22.3              |
| 36 on                                                    | 19.0     | 28.2     | 59.7      | 74.3              |
| Turns with 15 or more left, rounds 31 to 35 / 36 on      | 4% / 18% | 7% / 22% | 14% / 41% | 21% / 42%         |
| Seats with three or more turns at 30 or more             | 6 of 108 | 7 of 108 | 14 of 108 | 18 of 90          |
| Price of a trained unit / the dearest on offer, 31 to 35 | 4.6/7.0  | 5.2/7.5  | 5.2/7.9   | 5.2/7.6           |

- **By faction**, Coins left from round 31 on Brutal: Cult 153 (64% of its turns with 15 or more), Dwarfs 32, Candy 29, Goblins 23,
  Undead 21, Martians 10, Dinosaurs 8, Ice Folk 6, Humans 4. With six seats: Cult 280, Dwarfs 97, Candy 65. The Cult's Coins buy only its
  robed cultists; its army is paid in Favour.
- **Who hoards.** In the 72 Brutal matches of the gift run below (45 rounds) 47 of 216 tested seats hoarded; 19 of them ended first in score,
  18 second, 9 third and one last.
- **Why a city trained nothing** in the 127 turns of rounds 31 on that ended with 15 or more (Brutal, 6.4 cities a turn): its action
  was spent (37%), it was full (27%), an own unit without a Move left stood on its center (20%), one that could have stepped
  off (7%), refused by a rule (6%), an enemy on the center (3%). Every city was full or spent in only 23% of them.
  In 65% nothing was left to research.
- **What it trained there**: 2.3 units a turn at 5.1 Coins with 8.2 on offer; more than a third were Guards. In the slots of a seat: 8.2 of the Fighter role,
  5.9 Guards, 5.4 giants, 3.9 Patrol Boats, 3.2 Marksmen, 2.7 Catapults, 2.4 Knights, 2.0 Swordsmen.
- **Growth is not the outlet.** Some growth is on offer in 94% of those turns, but it is a Road, and in seven turns of eight none on offer
  gives a person or a Coin. A Market, a Farm or a Forge was still to be had in about one rich turn of twenty each.
- **Hire is.** 92% of the rich turns from round 36 on know Commerce, and 3.3 Markets could have hired at their end. A hire costs half as much again,
  needs neither the city's action nor its center, and may stand one above the limit. The policy refused every one (since
  `pulp_wars-kali.32`, above, it hires).

**What a cure is worth.** The scenario "rich", written down before any result: the jobs of `ffa` with all nine
factions, the match set to Brutal with its head start (`difficultyHeadStartCoinsV7`), seat 0 on `main` with 25 Coins in
round 10 and 5 a turn after, 45 rounds. Everything a gift hands out is paid from the Coins left over; free are the city's action,
the center and the Hire price. The deciding run, 72 pairs from 3640000, with its arms and the bar of 2 standard errors
fixed beforehand and read once:

| Tested seats                       | `main`             | Above 15 left: the best unit on a free tile, or for the weakest in a full city | A unit just trained becomes the best the Coins left pay | The policy hires (a trial rule) |
| ---------------------------------- | ------------------ | ------------------------------------------------------------------------------ | ------------------------------------------------------- | ------------------------------- |
| Score share, end                   | 73.4               | **+1.39 +-0.70**                                                               | +1.02 +-1.50                                            | +0.95 +-0.70                    |
| Score share, round 35              | 72.7               | +0.31 +-0.35                                                                   | +1.18 +-1.18                                            | -0.10 +-0.15                    |
| Tested seats alive, %              | 64.4               | -0.9 +-1.5                                                                     | -0.5 +-2.2                                              | 0.0 +-0.7                       |
| Strong seat alive, %               | 56.9               | -6.9 +-3.6                                                                     | -2.8 +-4.8                                              | -5.6 +-2.7                      |
| Cities                             | 3.60               | +0.12 +-0.05                                                                   | +0.10 +-0.10                                            | +0.09 +-0.04                    |
| Units                              | 19.2               | +3.1 +-0.6                                                                     | +0.1 +-0.9                                              | +2.3 +-0.5                      |
| Giants                             | 2.29               | +0.13 +-0.08                                                                   | +0.19 +-0.15                                            | -0.02 +-0.05                    |
| Coins left, rounds 15, 20, 30, 40  | 2.3, 3.2, 6.1, 102 | 2.3, 3.2, 4.8, 43                                                              | 2.2, 2.7, 6.3, 63                                       | 2.3, 3.2, 4.1, 51               |
| Price of a unit bought, from 31 on | 5.28               | 5.10 (without the gift's)                                                      | 5.10 (as trained)                                       | 6.65 (a hire at its own price)  |

- By map the gift is +4.8 +-1.7 on Lakes and between -0.2 and +0.7 on the others; by faction nothing reaches 2 standard errors. A
  quarter of the matches is over before round 31, and 51 of the 72 differ at all.
- **The other looks, on tuning seeds.** The swap of fresh units stood at +7.9 +-3.4 after 15 pairs (3610000) and at -1.2 +-1.9 on the next
  27 (3620000): the first figure was read while the run was still going, and did not repeat. Free units from every Coin above 4, from round
  1 on: +1.1 +-5.0 (15). In a copy of the policy, training by the value of the slot when Coins are over, with Hire: -0.4 +-2.1, and with 4 Coins more
  kept back +2.0 +-1.6 (27).
- **The trial rule** hired after everything else, only from Coins that this turn's trainings and the next technology did not
  need, never on a tile where the visible enemies kill the unit that turn. It made 1032 hires in 72 matches, a third of them Dwarf Knights and
  Catapults and one in seven a robed cultist. It halved the hoard, and the hoarding seats went from 47 to 33.
  In the real match behind this bead it would have hired up to eight units a turn for the Dinosaurs; the Cult hired in rounds 34 and 36, and nothing
  from round 38 on (why was not looked into).

Seeds used: 3600000, 3600010, 3601000 to 3601026, 3602000 to 3602035, 3610000 to 3610035 (played to 3610017), 3620000 to 3620026, 3640000 to 3640071. The confirming seeds
(3100000, 3200000, 3300000, 3400000 and 3700000 on) were not touched. No command was refused.

**Next.** If anything here is tried again, let it be Hire alone: it is the one outlet that needs no change of what a city trains, and
its error is small because matches run the same until the first hire. The size to expect is a point of share or less; 300 fresh pairs
of "rich" put 1.0 at about 3 standard errors, 72 cannot. A Cult seat with Favour and no Summoner should buy that first.

## One healing for every healer (`pulp_wars-moh3`, `7r158`)

Every healer restores 4, and any number of them may heal the same unit in a turn
([current rules section 10](../product/RULESET_7_CURRENT.md#10-recovery-and-support)). The policy
values each heal at the HP the unit still misses when it is cast (`src/ai/v7-healing.ts`,
`HEALER_HEAL_V7`), so healers stack on a badly hurt unit without a rule of their own and turn to the next
one once it is whole. A heal of less than 2 HP in all (`WORTHWHILE_HEAL_HP_V7`) that cures and thaws nothing
is a scratch: it goes last (290, `SCRATCH_HEAL_PRIORITY_V7`), after the healer's own Heal, and never
hurries for a threatened city. This holds for Tend Wounded, Repair, the Snow Balm, the Top-Up and the
Sugar Toss. There is no new search. Not measured in matches (no simulation was run for this bead).

## Units that do not get there: what stops them, and what it is worth (`pulp_wars-kali.29`, `pulp_wars-kali.25`)

No policy change. After round 20 a seat leaves about two units a turn unused. Most of them stand in a queue
behind their own army, or wait because the next step would bring them under the enemies' blows alone. Each
cure was given away for nothing in a copy of the bench, and **none was worth 2 standard errors of the score**: not the
queue, not the refused Moves, not both, and not the empty cities within three tiles. So no rule was built into
the policy, and no confirming seeds were spent.

**What stops a unit that ends its turn unused**, on `main` (`3279a7c0`, `7r158`), in units a turn of a tested seat.
`ffa` is 36 matches from 3500000, "user" (the setup of `pulp_wars-kali.22`) 18 from 3501000, "big" (six seats
on 20 by 20) 18 from 3502000, all to round 35. Units on an own center and units at sea are left out:

| Cause                                                          | `ffa` 12 to 19 | User 12 to 19 | Big 12 to 19 | `ffa` 20 to 35 | User 20 to 35 | Big 20 to 35 |
| -------------------------------------------------------------- | -------------- | ------------- | ------------ | -------------- | ------------- | ------------ |
| Queue: own units on every nearer tile                          | 0.29           | 0.08          | 0.36         | 0.51           | 1.27          | 0.90         |
| The same within 3 steps of the city (a full ring)              | 0.07           | 0.03          | 0.10         | 0.11           | 0.17          | 0.18         |
| Refused: waits for company, or stays out of the enemies' reach | 0.25           | 0.25          | 0.30         | 0.36           | 0.38          | 0.53         |
| Refused: a dug-in Dwarf stays                                  | 0.02           | 0.05          | 0.02         | 0.07           | 0.11          | 0.07         |
| Refused: danger at home                                        | 0.01           | 0.02          | 0.01         | 0.02           | 0.02          | 0.03         |
| Refused: any other rule                                        | 0.04           | 0.02          | 0.02         | 0.06           | 0.03          | 0.07         |
| No legal step nearer                                           | 0.04           | 0.01          | 0.03         | 0.13           | 0.04          | 0.11         |
| Enemies (and friends) on every nearer tile                     | 0.02           | 0.03          | 0.02         | 0.08           | 0.07          | 0.09         |
| Guards an own center in danger                                 | 0.02           | 0.01          | 0.00         | 0.07           | 0.07          | 0.13         |
| Knows no target                                                | 0.18           | 0.00          | 0.00         | 0.11           | 0.00          | 0.00         |
| Knows targets, and no way to any                               | 0.06           | 0.00          | 0.01         | 0.11           | 0.01          | 0.00         |
| At the city already                                            | 0.01           | 0.03          | 0.02         | 0.03           | 0.02          | 0.02         |
| **All unused units**                                           | **1.00**       | **0.55**      | **0.89**     | **1.67**       | **2.19**      | **2.13**     |
| of all units on land                                           | 9.0            | 8.5           | 10.2         | 13.9           | 17.2          | 18.5         |

- **The command limit is no cause**: the longest turn had 116 commands of 128 (`pulp_wars-kali.16`).
- **No single rule refuses the Moves.** They are spread over some twenty: the committed position that is not left, the
  staging tile under fire, the fragile unit without support, the contact rules of the factions.
- **By faction**, unused units a turn from round 20: in `ffa` Cult 3.6, Ice Folk 2.5, Undead and Dwarfs 2.4, the
  others 1.0 or less; in the user's setup Undead 4.8, Candy 3.9, Dwarfs 3.1; on big boards Dinosaurs 3.5,
  Dwarfs 2.9. The large armies queue.
- **Units that move and do not get nearer to their target** are 1.0 to 1.4 a turn in rounds 12 to 19 and 1.5 to 2.6
  later. A good part is no fault: they march on a nearly beaten seat's city by the endgame's
  own field (1105: 0.3 a turn in `ffa`, 0.9 in the user's setup), step off a center (1216) or take a
  place in the line (760, 710).

**What the cures are worth, given away** from round 12 on. After its turn the tested seat gets the hop for nothing; the
hop is to a free tile, nearer by the unit's own field. Score share of the tested seats at the end (round 30 in
`ffa`, 35 in the user's setup), against the same matches without the gift:

| Gift                                                                  | `ffa`            | User's setup    | Cities taken, `ffa` / user  |
| --------------------------------------------------------------------- | ---------------- | --------------- | --------------------------- |
| Queued units stand on a free tile nearer by                           | -0.5 +-1.0 (126) | +0.4 +-1.2 (81) | +0.1 +-0.1 / -0.3 +-0.2     |
| ... on a free tile beside the nearest hostile city (12 tiles at most) | -0.6 +-0.8 (126) | +1.3 +-1.3 (81) | **+0.5 +-0.1** / 0.0 +-0.3  |
| Refused units take a free tile nearer by                              | +1.3 +-1.2 (54)  | -0.6 +-1.8 (36) | 0.0 +-0.2 / -0.5 +-0.4      |
| Both, and the units that moved without getting nearer                 | +0.9 +-1.6 (54)  | -0.6 +-2.6 (36) | **+0.7 +-0.2** / -0.9 +-0.4 |
| A unit within 3 tiles of a known empty enemy center stands on it      | +0.1 +-1.1 (54)  | +0.2 +-2.6 (36) | +0.4 +-0.2 / +0.1 +-0.5     |

Given to one tested seat of the three in `ffa` (54 matches), its own share moved by +0.3 +-0.5, -0.2 +-0.6, +0.9 +-0.8
(both) and +0.5 +-0.8 (empty centers). Put beside a hostile city in `ffa` the units do take more
cities, but the seats lose more of theirs too (+0.3 +-0.2) and the score stays. The noise is 0.8 to 1.2 points of share
where there are most pairs, so a gain below 2 points or so is not excluded; a rule wins less than the gift.

**The rule that was at hand** was tried as well, in a copy: the queue that goes round its friends to a free tile at the
same or another hostile city (`flankFieldV7`), which runs only beside a living ally, switched on for everybody.
`ffa` -0.9 +-0.8 (126 pairs; -1.8 +-1.0 on the 72 fresh ones), the user's setup -0.1 +-1.4 (81). It stays with the allies.

**The empty city** (`pulp_wars-kali.25`): a known enemy city with nobody on its center, and an own unit within 3 tiles as
the turn begins, from round 12:

|                                                 | `ffa`    | User     | Big       |
| ----------------------------------------------- | -------- | -------- | --------- |
| Cases, for each seat and match                  | 0.9      | 1.0      | 1.3       |
| ... with an enemy within 2 tiles of the center  | 90%      | 89%      | 81%       |
| Own unit beside the center: on it the same turn | 10 of 16 | 11 of 13 | 13 of 17  |
| Own unit within 3 tiles: on it the same turn    | 10 of 94 | 13 of 75 | 13 of 113 |
| ... of the others: taken within 3 rounds        | 3 of 84  | 3 of 62  | 7 of 100  |
| Such cities the seat took by the end            | 23 of 65 | 19 of 49 | 30 of 72  |

No rule keeps units out: a Move onto such a center was refused in 4 of 246 cases. The center is mostly beyond one
turn's Move, and the nearest unit shot or fought (90 of the 246) or came closer (50); in seven cases of ten
the city is no longer seen empty the turn after. The case is rare, and the gift above says it is worth little. In the real match
where it was seen (a Human city empty for three rounds, three tiles from the Dinosaurs) today's policy, played on from
rounds 19 and 21 with every seat an AI, does not take the city within ten rounds either; there the owner puts a unit on it at once.

**Behaviour of `main`**, the tested seats: units on land without any command 0.9, 1.2 and 2.2 a turn in rounds 15, 20 and 30
(`ffa`), 0.6, 1.1 and 2.3 (user's setup); 0.96 and 1.59 enemy cities taken a seat, and 1.97 and 2.02 lost; the first attack on
a hostile city in round 11.1 and 9.0 on average. No command was refused.

Seeds used: 3500000 to 3500035, 3501000 to 3501017, 3502000 to 3502017, 3509000, 3510000 to 3510053, 3520000 to 3520035,
3530000 to 3530071, 3540000 to 3540044. The confirming seeds (3100000, 3200000, 3300000 and 3400000 on) were not touched. The
bar for the second look was written down before it was run: a queue gift at 2.2 standard errors over both looks.

**Next.** Two rounds (this one and `pulp_wars-kali.24`) found no measurable gain in marching, and little in sight beyond the Explorer's points. What
moved the score before was Coins and what they buy. Between equal seats a city taken is mostly a city lost by
another tested seat, so look at what makes a taken city stay taken: the unit left on it and the first thing bought there.

## Scouts at war: why the looking stops, and lookouts that were dropped (`pulp_wars-kali.24`)

No policy change. From round 12 on hardly anybody scouts, and in round 30 a seat still knows only 39% to 53%
of the map. Four ways to keep one to three units looking were tried. The best showed a seat two or three points more
of the map by round 30, and none moved the score. The reason is worth more than the rules: an extra scout uncovers
almost nothing, and the army does not stand idle for want of a city to go to: shown every city, it idles as much.

**Counts on `main` (`61431306`, `7r158`)**, the tested seats while they live. "Big" is six seats on
20 by 20 (12 matches from 3000100), `ffa` 18 matches from 3000200, "user" the setup of
`pulp_wars-kali.22` (9 from 3000300):

| Round                                     | 15           | 20           | 30           |
| ----------------------------------------- | ------------ | ------------ | ------------ |
| Map known, big / `ffa` / user, %          | 25 / 37 / 36 | 31 / 42 / 43 | 39 / 52 / 53 |
| Foreign cities known, big (of 19)         | 2.5          | 3.5          | 4.7          |
| ... `ffa` (of 10.6)                       | 1.8          | 2.5          | 3.7          |
| Units exploring a turn, big / `ffa`       | 0.4 / 0.7    | 0.2 / 0.9    | 0.5 / 0.1    |
| Units that do nothing a turn, big / `ffa` | 0.5 / 1.0    | 1.5 / 1.4    | 2.6 / 3.0    |

In `ffa` 9.9 units a seat scout at some time, and 8.4 of these die at some time.

**Why nobody scouts**, by turns of a seat (9 matches of each):

| Cause                                                 | Big, rounds 12 to 19 | Big, 20 to 35 | `ffa`, 12 to 19 | `ffa`, 20 to 35 |
| ----------------------------------------------------- | -------------------- | ------------- | --------------- | --------------- |
| One own center in danger (`explorationHomeDangerV7`)  | 41%                  | 55%           | 39%             | 61%             |
| Crush (`armyCrushedSeatsV7`): every free unit marches | 28%                  | 17%           | 14%             | 6%              |
| No tile to look from outside the enemies' reach       | 2%                   | 6%            | 12%             | 15%             |
| No free unit that captures                            | 5%                   | 2%            | 3%              | 5%              |
| A scout is sent                                       | 23%                  | 20%           | 31%             | 14%             |

- **The crush is partly ignorance.** It weighs only what is visible, so a large army that sees little
  "outweighs everybody" and sends nobody to look: 16 units on average that could have gone in rounds 12
  to 19 on big boards, 30 later.
- **A center in danger leaves few to send**: 1.3 to 3.3 units, the rest defends.
- **A scout at war seldom stays one.** On big boards 8 of 36 were still scouting a turn later; most were
  back on the attack.

**What knowing is worth, given away for nothing** from round 11 (from 12 for the Explorer):

| Given to the tested seats                 | `ffa`, share at the end (28 or 29) | Big, share at the end (24) |
| ----------------------------------------- | ---------------------------------- | -------------------------- |
| The whole map                             | +6.4 +-2.2                         | +4.2 +-2.7                 |
| Every foreign city and the tiles round it | +4.5 +-2.1                         | +1.9 +-2.7                 |
| ... without the points of the Explorer    | +3.0 +-2.2                         | +0.6 +-2.7                 |
| Only the Explorer (half the board seen)   | +2.4 +-1.9                         |                            |

A large part of the gift is the Explorer achievement: 40 points and a Monument. And with every city
known the seats idle as much as before (rounds 21 on: -0.1 +-0.3 units a turn in `ffa`, -0.4 +-0.3 on
big boards) and reach the first enemy city no sooner. **So the idle units do not wait for a target.** What does
stop them is counted in the section above (`pulp_wars-kali.29`): mostly the queue behind their own army.

**The rules that were tried**, all only at war, for Normal army seats outside missions that do not sail,
and by public facts alone:

- _Lookouts_: also under a crush or with a center in danger, while less than half the board is known, one
  spare unit in four (or in three) goes to the frontier tile that shows the most for its steps. Units near
  the endangered center stay. No two share a goal, and the unit already out alone goes on.
- _Scouts first_: one or two units, the fastest first, get their goal before the army does. "Bold" ones may
  enter the enemies' reach and do not stop to fight.
- _Last look_: a unit that would end the turn without a Move takes the safe one that shows the most.

| Variant (score share of the tested seats)                  | `ffa`           | User's setup (27) | Big (24)   | Map known in round 20 |
| ---------------------------------------------------------- | --------------- | ----------------- | ---------- | --------------------- |
| Lookouts, one in four                                      | -2.1 +-1.6 (28) |                   |            | +0.5 +-1.0            |
| ... one in three, bold, three at most                      | +0.8 +-2.4 (28) |                   |            | +0.6 +-1.1            |
| ... one in four, and the last look                         | +0.3 +-1.2 (45) | -2.0 +-3.4        | -1.6 +-2.1 | -0.2 to -0.1          |
| Scouts first (big: two, one after half), and the last look | -0.9 +-1.5 (45) | +1.5 +-2.4        | -3.2 +-2.7 | 0.0 to +0.8           |
| ... bold                                                   | -1.4 +-1.5 (45) | -1.4 +-3.3        |            | -0.2 to +0.1          |
| Only the last look                                         | -1.4 +-1.1 (45) | +0.6 +-2.6        |            | -1.0 to -0.1          |
| ... on other seeds, to round 24                            | +0.2 +-0.9 (40) |                   |            | +1.0 +-0.4            |

- **More scouts, no more map.** A Fighter on such an errand uncovers 0.2 tiles a turn (sight and Move of
  1, and a third of them stand and fight instead); the Scout, Move 2 and sight 2, uncovers 1.4, but a seat
  has one or two of them, already in use. The army as it marches uncovers more tiles than all scouts together.
- **What it won** was two or three points of
  the map by round 30 at best (scouts first: +2.2 +-1.0 in `ffa`), and nothing by round 20.

The bar for a look at fresh seeds, written down before the last run (the big boards) was read: a gain of 1
standard error there, and no loss in `ffa` and the user's setup together. No variant reached it, so no fresh seeds were spent.
Seeds used: 3000000 to 3000424, 3001000 to 3001035, 3002000 to 3002035, 3005000, 3010000 to 3010035,
3020000 to 3020039, 3030000 to 3030039, 3040000 to 3040044, 3050000 to 3050026, 3060000 to 3060023.

**Think time of `main` under `7r158`** (not measured in `pulp_wars-moh3`), CPU a turn, side by side on the 24
`think` matches: 167 ms mean and 736 ms p95, iteration 1 (`1c318052`) 191 and 782: -13% and -6%.

**Next, from the same counts.**

1. _Units that have a target and do not get there._ With every city known a seat on a big board still leaves 2 to 3
   units a turn unused after round 20. Ask of each what stops it: the queue at a pass, the ring round a
   city, a refused Move. Done in `pulp_wars-kali.29`: no cure was worth anything measurable.
2. _The crush that is an illusion._ A seat that knows a quarter of the map should not count itself 3 to 1 above
   everybody. That changes how it fights, not where it looks, and needs its own measurement.
3. _The Explorer._ 28% to 42% of the seats in `ffa` reach it by round 28, and 35% stand at 40% to 50% of the
   board in round 20. The last few tiles are worth 40 points; the last look alone brought it
   to 4 +-2 seats in a hundred more by round 20 on one set of seeds and to nobody on another.

## The land chooses the next technology (`pulp_wars-kali.22`)

AI cities stood still at level 4 because the land inside their borders was used up or waited for
a technology, while the seat researched others. An army seat now lets its land choose which
technology comes next. When it researches, and with how many Coins, stays as it was.

**The rule** (`armyLandFirstV7`, `armyLandTechnologyV7`, `landGrowthV7`). When a Normal army
seat outside missions would research, it adds up for every growth technology, with what that one
needs, the people it opens over all its cities: Farms, Camps, Mines, Fishing Holes, the best site for
every mill and Workshop. It takes the next step to the one with the fewest Coins a head (research and
buildings together), at most 6, for two people or more. With none left it takes the next
step to Planning (Land Grants, and a unit slot in every city), once two cities of level 3 or more could
claim four tiles each. A technology dearer than the one the seat had chosen waits until the seat
holds its price, so nothing is held up for it. An urgent blocker of fast enemies (a Knight in sight, not two Raiders), the way
over Mountains and the cure keep their place in front.

**The faction's signature first.** A seat is asked only once it owns the technology of the first unit in its
own order (`ARMY_RESEARCH_ROLES_V7`): Marksmanship for Goblins, Fortification for the Undead, Martians, Dinosaurs
(with Nesting) and Dwarfs, Scouting for the Ice Folk and Candy. Until then it chooses as before, which can still
be growth when its land has nothing else on offer (`armyLandGrowthDueV7`). Humans have no signature, and the Cult
starts with its own (Administration), so for these two the land chooses from the start.

**The counts** (`main` = `253976c3`; ffa with all factions, 40 matches to round 30 from 1500100;
the user's setup, 18 matches to round 35 from 1500300; three and four tested seats each):

| City-turns at level 4 and more, rounds ...                         | 11-15   | 16-20   | 21-25   | 26 on   |
| ------------------------------------------------------------------ | ------- | ------- | ------- | ------- |
| Nothing on offer at any price, ffa / user's setup                  | 82, 86% | 92, 91% | 86, 91% | 86, 81% |
| Level 4 only: one technology and what it needs open the next level | 78, 91% | 68, 86% | 62, 75% | 54, 45% |
| All of a seat's cities have nothing on offer                       | 43, 61% | 67, 71% | 70, 80% | 62, 58% |
| Coins a seat a turn for growth, ffa                                | 4.2     | 4.4     | 4.6     | 4.6     |
| ... for research                                                   | 2.8     | 4.6     | 8.2     | 9.5     |
| ... for units                                                      | 2.7     | 3.8     | 4.2     | 6.0     |

- _It is the technology, then the land._ In rounds 6 to 10 the cheapest one is Drill (a Workshop: 5
  people for 7 Coins, owned by 11% of the seats) or Engineering (10 people for 16 Coins); from round 16
  on Forestry, Sawmilling and Milling. At level 5 one technology opens the next level for only 1 to 9% of the cities.
- _The land outside._ Nearly every such city has 8 to 11 unowned tiles in its 5 by 5. With the technology
  already owned a Land Grant would give it 5 to 7 people. 2 of 120 ffa seats owned Planning by
  round 30; 6 grants were taken in 40 matches.
- _What is bought instead._ From round 16 on research takes 36 to 48% of what a seat spends, and 60 to 70% of
  the technologies bought open no growth (Fortification, Marksmanship, Scouting, Administration ...).
- _By faction_ (rounds 11 to 25, ffa) it is the same everywhere: 82% (Ice Folk) to 92% (Dinosaurs, Cult).

**The prize, and its price** (ffa, all factions; score share against `main` on tuning seeds, so
the numbers flatter; pairs in brackets):

| What                                                                      | Final share                            |
| ------------------------------------------------------------------------- | -------------------------------------- |
| The best growth technology free once 2 people or fewer are left, round 30 | **+18.4 +-4.7** (13)                   |
| The same at its price, at once, before the units: 4.2, 3.3 Coins a head   | -2.2 +-3.9, +0.5 +-4.5 (13)            |
| ... 5.2 Coins a head, also under threat                                   | -5.1 +-4.5 (13)                        |
| ... 4.2 and Planning; Planning alone                                      | -5.9 +-4.1, -2.2 +-3.4 (13)            |
| In place of what the seat would buy: up to 3.3, 4.2, 6 Coins a head       | 0.0 +-0.8, +3.2 +-1.4, +3.6 +-2.8 (20) |
| ... 4.2 and Planning; Planning alone                                      | +1.9 +-1.8, -2.4 +-3.0 (20)            |
| In the policy, round 40, the seat saves for it: 4, 5.2 Coins a head       | -2.9 +-2.7, +0.4 +-2.2 (27)            |
| ... 4.5 and Planning; bought at once                                      | +4.4 +-3.3, +1.0 +-4.5 (13)            |
| In the policy, a dearer one waits for its price: 4.2 Coins a head         | +1.9 +-3.1 (11)                        |
| ... 6 Coins a head                                                        | +4.5 +-3.1 (23)                        |
| **... 6 Coins a head, then Planning**                                     | +4.9 +-3.6 (23)                        |

- _The gift is worth its Coins._ The free technologies are some 35 Coins a seat; bought before the
  units the same technology wins nothing. Growth against units is close to an even trade.
- _Growth against the other technologies is not._ What pays is the choice between technologies, and it did better where
  the seat does not save for the dearer one: with saving, seats had 0.6 units fewer in round 16; without it
  they have no fewer on the fresh seeds below. (The tuning pairs alone do not tell the two apart.)
- _More variants than planned were tried_ (17 instead of about five), and the last one was only
  1.4 standard errors up when it was chosen, on ffa seeds alone. Only the fresh seeds below count.

**The first version, without the signature condition**, was confirmed too and then not published: ffa +3.14 +-0.91 (400 pairs from
2000000), the user's setup +1.51 +-1.39 (300 from 2100000), coop +1.0 +-1.2 (72 from 2300000), h2h 44.4 +-3.3 where `main` on the same
seats had 43.2 +-3.4 (72 from 2200000). But the factions' own units came 5 to 8 rounds later and many seats never got them:
Goblins' Marksmanship from 85% of seats in round 15 to 64% in round 23, Dinosaurs' Fortification from 87%, round 17, to 62%, round 22.
The scores do not show that; a player would.

**The screen of the second version** (tuning seeds, before any confirming match). The signature technology: 79% of the
seats, round 17.5, against 79% and 17.6 on `main` (the first version 66% and 24.0; 27 ffa matches): passed. Eggs in 20 two-seat
matches on Pangea to round 25 (Dinosaurs against Undead, seeds 0 to 19): **91 against 116, where at least 99 were asked for:
missed.** The root waived it before the confirming runs: Nesting came in the same round (12.1) and Ankylosaurus Eggs were 87 against
84; the shortfall was Spitter and Raptor Eggs after round 20.

**Confirmed on fresh seeds**, with seeds, sizes and gate written down before the first of these matches: ffa up by 2
standard errors at the end of round 40; the user's setup (round 45), coop and h2h not worse by 2; the strong seat not alive more often by 2.
One look at ffa after 200 pairs, for giving up only (+1.5 +-0.9 there). Baseline `253976c3`:

| Against `main`            | ffa, all factions, 400 pairs from 2400000 | User's setup, 300 from 2500000 | h2h, 72 from 2700000 |
| ------------------------- | ----------------------------------------- | ------------------------------ | -------------------- |
| Score share in round 20   | +0.32 +-0.20                              | +1.21 +-0.34                   | +1.78 +-0.51         |
| ... in round 30           | +1.47 +-0.40                              | +1.19 +-0.71                   | +3.07 +-0.91         |
| **Final score share**     | **+2.02 +-0.70**                          | +0.61 +-1.08                   | +3.06 +-1.46         |
| Strong seat alive, points | +2.8 +-1.4                                | -2.3 +-2.6                     | 0.0 +-4.4            |
| Tested seats alive        | +2.3 +-1.0                                | +1.5 +-1.3                     | 0.0 +-2.2            |
| Cities taken a match      | +0.28 +-0.09                              | +0.21 +-0.18                   | +0.11 +-0.19         |
| Cities lost a match       | -0.06 +-0.12                              | +0.07 +-0.18                   | -0.24 +-0.16         |
| Giants taken a match      | 10.2 to 12.4                              | 12.1 to 15.3                   | 8.1 to 10.0          |
| Income a seat, round 16   | +0.19 +-0.04                              | +0.32 +-0.07                   | +0.29 +-0.10         |
| ... in round 30           | +0.48 +-0.19                              | +0.74 +-0.23                   | +1.24 +-0.59         |
| City levels, round 20     | +0.46 +-0.06                              | +0.79 +-0.07                   | +1.14 +-0.23         |
| Units a seat, round 20    | +0.24 +-0.07                              | +0.34 +-0.09                   | +0.67 +-0.20         |
| Technologies, round 20    | -0.18 +-0.03                              | -0.33 +-0.04                   | -0.25 +-0.08         |
| Planning owned, round 30  | 5% to 35%                                 | 3% to 42%                      |                      |

coop (`ai:bench --scenario coop`, 72 pairs from 2600000): the tested seats' score share +1.8 +-1.5, the strong player eliminated in 34.7%
instead of 40.3% of the matches (-5.6 +-3.4 points), income +0.3 +-0.2 in round 16. In h2h every match was also played with `main` on all
seats; the tested seats had 49.8 +-3.1% there and 52.9 +-2.9% with the rule.

_The strong seat is not beaten more often._ It lived more often in ffa by 1.98 and in coop by 1.7 standard errors, both just inside the
gate, and less often in the user's setup; all four together +2.0 +-1.1 points. The gain is score, cities and survivors of the tested seats.

- _By map_ (ffa, 100 pairs each): Continents +3.5 +-1.5, Lakes +2.4 +-1.3, Dry Land +1.1 +-1.5, Pangea +1.0 +-1.3.
- _By faction_ (its own score share, ffa and the user's setup): Martians +2.3 +-0.8 and +2.6 +-1.6, Ice Folk +1.4 +-0.8 and
  +0.8 +-0.9, Goblins +1.4 +-0.8 and -0.2 +-1.0. The Cult no longer loses (+0.3 +-0.8 and -0.1 +-0.9), though for it the rule is that of the
  first version. Candy loses in ffa, -0.9 +-0.4 (-0.2 +-0.7 in the user's setup).
- _The signature technology_ comes when it did (ffa: 83% of the seats, round 17.0, against 84% and 17.0; for the Undead 67% against 74%, both round 20). _What still comes later is
  the second unit technology_: Marksmanship (where it is not the signature) and Fortification (likewise) by 3 to 9 rounds, for 3 to 29 points fewer seats
  (Humans' Marksmanship from 86%, round 18, to 66%, round 26; Candy's from 68% to 39%).
- _Dinosaurs lay fewer Eggs_: 10.5 a seat instead of 12.7 to round 40 in ffa (-2.2 +-0.7 over 134 seats, -17%), 13.6 instead of 15.4
  in the user's setup (-1.8 +-1.3, -12%). As many seats lay one (73%), and up to round 20 they lay as many (2.7 against 2.8); the gap opens
  in rounds 21 to 30, when the Spitter's and the Raptor's technologies come later or not at all. Their units, cities and
  score are not fewer (+0.1 +-0.4 share).
- _Land Grants are used_: of the ffa seats that own Planning 95% take one (507 of 536; `main` 244 of 269), the first one round after the
  technology on the average, and four a seat.
- _Think time_: CPU time a turn on all 24 `think` matches, side by side in one session without a sleep, -16% mean and -14% p95
  against `1c318052` (`main` -25% and -28%, so +11% and +20% against `main`); on the first twelve +8% and +25%
  (`main` +2% and +12%), up to round 16 as on `main`. The seats have more units (14.3 against 13.4 in these matches).

**Next, from the same traces.**

1. _The Spitter's and the Raptor's Eggs._ A Dinosaur seat with Nesting now puts Forestry, Mills and Planning before Marksmanship and
   Scouting. Ask whether its second unit technology should also stay in front; a third rule would need its own fresh seeds.
2. _Candy_ is the one faction that loses share in ffa. Its signature here is Scouting, but its Marksmanship falls from 68% to 39% of the seats.
3. _Dry Land and Pangea gain least._ In the first version Dry Land gained 1.4 levels a seat by round 20 and no share. Ask what the levels fail to buy.
4. _Research from round 16 on_ took 36 to 48% of the Coins before the rule, and at level 5 one technology opens
   the next level for only 1 to 9% of the cities. Ask what a seat's tenth technology is worth against units.

## A giant sooner, where it can walk to the enemy (`pulp_wars-kali.20`)

At level 4 an army seat now takes the Population Boom instead of the Economic Miracle
where it knows an enemy its giant can walk to. Its cities reach level 5, and the
giant, some ten rounds sooner. The question left by `pulp_wars-kali.14`, whether the
gain of round 30 lasts, is answered: it does. On fresh seeds the final score share is up
by 2.3 +-0.9 points in the user's setup (round 45) and by 1.4 +-0.7 in ffa (round 40), at the
price of one to two Coins of income a seat a turn.

**The rule** (`rewardGiantSoonerV7`). At level 4 a Normal army seat outside
missions takes the Population Boom when a hostile center or land unit it knows
can be reached on foot from the city, over the land it has explored (Mountains
count with Engineering). Otherwise it takes the Economic Miracle, and as before
the Boom where that reaches level 5 at once. Easy seats and missions choose as
before.

**Why it helps.** `main` (`4e848a3f`), the user's setup (Pangea 16, four Harder
AIs, the strong Human seat), 36 tuning matches to round 45:

| The city is its seat's ... | Rounds from level 4 to 5 with the Miracle (median) | with the Boom | Lost before level 5 with the Miracle |
| -------------------------- | -------------------------------------------------- | ------------- | ------------------------------------ |
| first of level 4           | 14                                                 | 2             | 34%                                  |
| second                     | 11                                                 | 1             | 18%                                  |
| third                      | 8                                                  | 2             | 9%                                   |
| fourth                     | 7                                                  | 1             | 17%                                  |
| fifth or later             | 5                                                  | 1             | 11%                                  |

- **The land is used up.** On 82% of the turns that a city stood at level 4 (4
  matches, 60 such turns each) no command that adds people to it was on offer
  even with Coins to spare, and in four of five such cases up to round 20 the
  land left asked for a technology the seat did not own. The Boom's
  three of the five people to level 5 are not something the Coin a turn of the
  Miracle can buy.
- **More giants while it matters.** A seat has 0.88 giants in round 20 instead of
  0.30, and 1.4 instead of 1.1 in round 30; by round 45 the numbers are nearly equal.
- **The price** is 1.1 to 1.5 Coins of income a seat a turn.

**What the giants do** (72 matches of the same setup to round 45, `main`). 10.0 giants
a match, most from round 25 on. A giant hits on 40% of its turns, 70% of those
with an enemy within 2 tiles; marches nearer on 26%; stands on its own center on 13% and elsewhere on 8%;
moves away on 9%; heals on 4%. With the Boom always it hits on 46%.

- _How they die._ 37% are dead by the end, after 7 rounds on average, 76% of them within 2 tiles of
  an own city, among five enemies, and with two or more friends beside them in 70%. Four
  in five began their last turn above a quarter of their HP and half of them above half: they
  mostly fall to four hits or more within two rounds, not slowly. They are neither alone nor sent one at a time.
- _What they are worth._ The hits a giant makes take 6.6 Coins' worth of enemies (its own value is 12);
  a Martian Colossus, which reaches 2 tiles and walks 2, 10.4, a Gingerbread Giant 3.8, a Brass
  Titan 4.6. (What it deals when it is hit is not in this.)
- _Better use is not the lever._ Each turn with a giant was played again with one thing
  changed and played on for three rounds (5 of 8 planned matches from 1000200, stopped for time, so the short ones): the
  policy never refused a giant's hit that paid for itself, not even after a Move; no
  giant onto an own center, no giant sent back, and no healing changed 1 turn a match
  each and nothing measurable; marching the ones that stood
  gave +3.1 +-2.9 points of share, marching first of all -4.3 +-2.8.

**The rules compared** (score share against `main`; tuning seeds, so they
flatter):

| At level 4 the Boom ...                            | User's setup, round 45 | ffa, all factions, round 40 |
| -------------------------------------------------- | ---------------------- | --------------------------- |
| always                                             | +3.6 +-1.6 (72)        | -2.1 +-2.4 (45)             |
| for the seat's first two cities of level 4 or more | +3.5 +-1.9 (72)        | -2.9 +-2.3 (45)             |
| ... and the giant always, never the Treasury       |                        | -3.1 +-2.4 (45)             |
| for a seat that is not ahead in score              | +1.0 +-2.5 (36)        |                             |
| for a city no enemy threatens now                  | +3.0 +-2.4 (36)        |                             |
| **where an enemy can be reached on foot**          | (as always)            | +2.3 +-2.0 (36)             |
| ... within 8 steps                                 |                        | +1.7 +-1.4 (36)             |

- _Near the front_ is no narrower rule: at 92% of the level 4 choices an enemy
  stood within 5 tiles of the city.
- _On foot_ came from the maps. The always-Boom of `kali.14` (120 ffa pairs) stood at
  +3.6 +-2.4 on Pangea and +3.1 +-2.7 on Dry Land, but -3.4 +-2.0 on Lakes and -3.9 +-2.9 on
  Continents. A giant walks a tile a turn and does not swim. The rule asks the board and not the map
  type; it binds on Continents (2 Booms a match instead of 7) and hardly on Lakes,
  where nearly every city had a dry way to some enemy.
- _The Treasury_ is taken 4 times a match, from round 20 on, since the slots are full or
  the seat has as many giants as cities. A giant instead of it changed nothing.

**Confirmed on fresh seeds**, with seeds, sizes and gate written down before the first of
these matches: the user's setup up by 2 standard errors at the end of round 45, ffa not
below 0, h2h and coop not worse and the strong seat not alive more often by 2, think time
within the limit. ffa was planned with 450 pairs and cut to 400, the least the gate asked
for, before any result was looked at. Baseline `4e848a3f`:

| Against `main`            | User's setup, 400 pairs from 1100000 | ffa, all factions, 400 from 1200000 | coop, 72 from 1400000 |
| ------------------------- | ------------------------------------ | ----------------------------------- | --------------------- |
| Rounds                    | 45                                   | 40                                  | 40                    |
| Score share in round 20   | +1.47 +-0.30                         | +0.69 +-0.17                        | +0.55 +-0.25          |
| ... in round 30           | +2.87 +-0.60                         | +0.87 +-0.42                        | +0.18 +-0.44          |
| ... in round 40           | +2.23 +-0.85                         | +1.41 +-0.65                        | -0.19 +-0.64          |
| **Final score share**     | **+2.34 +-0.88**                     | **+1.41 +-0.65**                    | -0.19 +-0.64          |
| Strong seat alive, points | -2.5 +-2.0                           | -2.3 +-1.3                          | +2.8 +-2.0            |
| Strong seat's cities      | -0.48 +-0.20                         | -0.44 +-0.13                        | +0.08 +-0.12          |
| Tested seats alive        | +2.9 +-1.1                           | +1.3 +-0.9                          | -1.4 +-0.8            |
| Cities lost a match       | -0.37 +-0.16                         | -0.03 +-0.12                        | +0.11 +-0.08          |
| Cities taken a match      | +0.05 +-0.16                         | +0.44 +-0.09                        | +0.01 +-0.08          |
| Giants taken a match      | 10.3 to 12.1                         | 8.6 to 10.5                         | 6.5 to 7.5            |
| Giants a seat, round 20   | 0.31 to 0.77                         | 0.21 to 0.64                        | 0.51 to 1.18          |
| Income a seat, round 20   | -1.47 +-0.10                         | -1.50 +-0.10                        | -2.12 +-0.25          |
| ... in round 30           | -1.38 +-0.25                         | -1.47 +-0.22                        | -2.87 +-0.42          |
| ... at the end            | -1.98 +-0.44                         | -0.82 +-0.35                        | -3.16 +-0.53          |

In h2h it had 53.6 +-3.2% of the score (72 matches from 1300000; 50 is even).
The coop matches of the table have the head start of ffa. With the bench's own, smaller one
(`ai:bench --scenario coop`, 72 pairs from 1400100): score share +1.2 +-1.4, strong seat eliminated in
49% instead of 43% (+5.6 +-3.4).

- _By map_ (ffa, 100 pairs each): Pangea +4.2 +-1.4, Dry Land +1.6 +-1.4, Continents +1.2 +-1.1,
  Lakes -1.4 +-1.3. On Lakes the rule still takes 8.7 Booms a match more, and income falls
  most there (-2.7 +-0.4 in round 30).
- _By faction_: in both setups Martians (+2.0 +-1.2, +1.9 +-1.3) and Ice Folk (+0.9 +-0.6,
  +2.0 +-0.8) lead and the Undead are last or near it (-1.0 +-0.9, -0.3 +-0.6). No faction is worse by 2
  standard errors.
- _Think time_: CPU time a turn on all 24 `think` matches, side by side in one session: -22% mean and
  -20% p95 against `1c318052` (`main` -13% and -8%); on the first twelve -1% and +3%.

**Next, from the same traces.**

1. _Cities stand still at level 4_ (done: `pulp_wars-kali.22`). Their land is used up or waits for a technology. The first city
   of a seat sits there for 14 rounds with the Miracle. Ask which technology or building
   gives a level 4 city its next five people, and at what price.
2. _Behind the water the Boom still costs_: on Lakes some enemy can nearly always be reached on foot. Ask
   whether it is the enemy the army fights, and how long the way is.
3. _Brass Titans and Gingerbread Giants_ deal less than half of what a Colossus does, with 23% and 47% of
   their turns spent hitting. A Brontosaurus stands still on 42% of its turns, mostly on a center.
4. _A quarter of a giant's turns is the walk to the front_, a tile a turn. Whether a city far
   behind it should take the Miracle was not tried.
5. _Income in rounds 20 to 45_ is what the Boom gives up. A Coin a turn was worth 4 to 5 points of share
   (`pulp_wars-kali.13`), so anything that brings it back adds to this.

## Centers no garrison can hold: counts, one candidate held back (`pulp_wars-kali.14`, `pulp_wars-kali.18`)

No policy change. Every way to save the centers that the stand cannot hold was
played on the seats' own turns before a rule was written. None is worth a rule:
killing the attackers first costs as much elsewhere as it saves, blocking stops
a few sieges and wins a tenth of a city a match, and Walls would help only if they came on top of the
Scouts, which are worth more. The Boom at level 4 made the seats stronger in the
user's setup, but not by losing fewer cities, and not in ffa: it missed its gate.

**Why centers fall.** `main` (`04531846`), the user's setup (Pangea 16, four
Harder AIs, the strong Human seat), 45 matches to round 26, seeds from 800000;
the four tested seats in rounds 6 to 25, a match:

| Own centers at the end of the turn             | A match | Besieged or lost next turn |
| ---------------------------------------------- | ------- | -------------------------- |
| All                                            | 190     |                            |
| An enemy on it already                         | 4.5     |                            |
| Visible enemies can kill the garrison          | 23.0    | 7.7 (33%)                  |
| ... danger 1 to 1.5 times its HP               |         | 24%                        |
| ... 1.5 to 2.5 times                           |         | 36%                        |
| ... more                                       |         | 57%                        |
| All that are besieged or lost by the next turn | 10.4    |                            |
| ... with no garrison                           | 0.4     |                            |

- **One or two hits kill it.** Of the 7.7, 41% fell to one hit, 42% to two, 16% to three or
  more; 6% of the hits came from units not seen before. In 93% one seat did it, and
  the strong seat took part in 38%.
- **Mostly several come at once.** In the centers that fell three
  or more enemies had it in reach in 67%. Without the strongest one the
  garrison would have held in 46%, without the two strongest in 66%.
- **The units near are busy.** 2.1 own units within two Moves of a center that
  fell: 0.8 hit another enemy, 0.2 one of the attackers, 0.3 left, 0.25 healed, 0.2 came
  closer, 0.2 did nothing.
- **Two of three cities go to another tested seat**, not to the strong one (3.4
  and 1.7 of 5.1 a match). What one AI holds another does not get, so fewer
  lost cities raise the AIs' common share little.
- **New cities are not the weak ones.** Of the villages settled in rounds 5 to
  13 (4 a match) 8% to 13% were lost again within six rounds, of all 7.7 about one in nine.
  Not settling any of the weak ones could save half a city a match at most. Cities of level 3 and 4 are lost most.

**The options, each played instead of the turn that was.** For every turn with an
endangered center: the same turn with the option, and both played on for two
rounds by `main`'s policy. Sums a match over the four seats:

| Option                                                                     | Turns changed | Besieged next turn | Cities two rounds on | Units and Coins two rounds on |
| -------------------------------------------------------------------------- | ------------- | ------------------ | -------------------- | ----------------------------- |
| _26 matches, seeds from 800100_                                            |               |                    |                      |                               |
| (a) Kill the one or two attackers that make the difference, cheapest first | 6.9           | -0.19 +-0.18       | -0.27 +-0.10         | -2.0 +-3.9                    |
| ... or, where that is not enough, one that deals 40% of the danger         | 7.4           | -0.35 +-0.17       | -0.31 +-0.11         | -3.4 +-3.8                    |
| (b) At the start, a unit to the tile beside the center that shuts out most | 8.6           | -0.38 +-0.20       | +0.12 +-0.16         | -0.6 +-4.6                    |
| (c) A second body beside the center, from the units idle at the end        | 1.1           | -0.04 +-0.04       | +0.12 +-0.08         | -1.3 +-1.2                    |
| (d) Walls for nothing where the city had taken Scouts                      | 11.9          | **-0.85 +-0.25**   | **+0.38 +-0.14**     | **+16.2 +-3.0**               |
| (e) No unit trained into a center that would still fall                    | 15.5          | +2.77 +-0.57       | -1.46 +-0.48         | -36.1 +-6.7                   |
| _100 matches, seeds from 800800_                                           |               |                    |                      |                               |
| (b) At the end, an idle unit beside the center                             | 0.6           | -0.11 +-0.03       | +0.04 +-0.02         | -1.2 +-0.6                    |
| **(b) A unit that would only march or do nothing, beside the center**      | 2.1           | **-0.31 +-0.06**   | **+0.12 +-0.04**     | -1.7 +-0.9                    |
| ... or would hunt or go for a village                                      | 2.9           | -0.42 +-0.07       | +0.11 +-0.05         | -1.5 +-1.1                    |
| ... only when the garrison then holds, within two tiles                    | 1.9           | -0.29 +-0.05       | +0.11 +-0.04         | -1.5 +-1.1                    |

- **(b) Blocking is real and small.** A body in the way of the attackers stops a
  third of a siege a match. By the same measure the stand of `pulp_wars-kali.10` stopped
  1.4, held +0.67 cities and gained 22 Coins of units by the next turn, and became 0.55 cities a whole match; a fifth of that cannot
  be told from nothing in 450 matches (standard error 0.11). The bar, written down before
  the look at 100 matches, was +0.2 cities at 2.5 standard errors with units and share not down.
- **(a) Strike first** loses more cities than it saves. Why was not traced; the likely
  reason is that of `kali.10`, that the units are missed where they came from.
- **Hits the policy refuses are rightly refused.** Made at the end of the turn
  after all, they cost 5.1 +-2.2 Coins of units a match (13 matches, seeds
  from 800600). Only hits that kill, and no others, leaned down as well (share -3.3 +-2.4, 15 matches from 800400).
- **More units against the invaders** (the home guard answers enemies within 3 or 4 tiles
  instead of 2, up to one and a half, two or three times their strength, 5 to 8
  units): sieges +0.0 to +0.2, cities three rounds on -0.1 to -0.3 +-0.2 (15
  matches from 800500; on 15 others from 800400 they had leaned up).
- **No class of command is the fault** on these turns: without research, growth,
  healing, or steps away from the center nothing was better after
  three rounds (15 matches from 800400).

**Walls or Scouts.** The gift of Walls was the one large number, so the choice of the
level 3 reward was tried at its price, in whole matches to round 30 (90 pairs from
800200; `main` takes Walls for a threatened city, else Scouts):

| Against `main`             | Always Walls | Walls with an enemy within 6 tiles |
| -------------------------- | ------------ | ---------------------------------- |
| Walls, Scouts a match      | 10.6, 0.1    | 8.5, 2.3                           |
| Centers besieged           | -1.8 +-0.7   | -1.0 +-0.6                         |
| Cities lost                | -0.44 +-0.32 | -0.07 +-0.25                       |
| Cities a seat in round 16  | -0.15 +-0.05 | -0.11 +-0.04                       |
| Income in round 16         | -0.9 +-0.3   | -0.7 +-0.2                         |
| Score share in round 16    | -3.0 +-1.0   | -2.5 +-0.8                         |
| Score share after round 30 | -3.8 +-2.2   | -3.7 +-1.6                         |

The free fast unit wins more cities than Walls save. Then every reward the tested seats
chose was replaced by the other one, once each, and played on for 8 rounds
against the match as it was (22 matches from 800300):

| Taken, a match        | The other one instead: score share of the seat, cities 8 rounds on |
| --------------------- | ------------------------------------------------------------------ |
| Scouts, 7.2           | **-2.2 +-0.5**, **-0.34 +-0.09**                                   |
| Walls, 4.0            | 0.0 +-0.7, 0.0 +-0.1                                               |
| ... center endangered | +0.8 +-0.8, +0.15 +-0.16                                           |
| Militia, 9.1          | +0.1 +-0.4, 0.0 +-0.1                                              |
| Stockpile, 2.7        | -0.4 +-0.7, -0.1 +-0.1                                             |
| Economic Miracle, 7.0 | +0.5 +-0.3, 0.0 +-0.0; its income -0.8 +-0.4                       |
| Boom, 0.5             | -3.6 +-1.8, -0.8 +-0.3                                             |
| Giant, 2.3            | -0.3 +-1.1, -0.3 +-0.2                                             |

So Scouts before Walls stands. Going for the Scouts harder does not pay either: growth of
the level 2 cities before anything else in rounds 1 to 9 left 0.40 +-0.28 cities and
2.3 +-1.7 points of share fewer a match six rounds on (60 matches from 800700).

The runs of 26, 22, 15, 13 and 60 matches were stopped before their planned size, when the
picture was clear or for time, so matches that take long to play are missing from them.

**The Boom at level 4: held back.** Of the rewards above only the Miracle had
the other choice ahead, by 0.5 points at 1.5 standard errors, one of many
comparisons. So "always the Boom at level 4" was played in whole matches (90 tuning pairs
from 800200: final share +2.8 +-1.3, cities lost -0.24 +-0.24), made the
candidate, and confirmed on fresh seeds with the gate written down first. The
gate asked for fewer cities lost, by two standard errors, in the user's setup and a final
score share up in ffa. **It failed both**, so the policy is unchanged, that of `04531846`:

| The Boom against `main`   | User's setup, 450 pairs from 900000 | ffa, all factions, 120 from 910000 | coop, 48 from 930000 |
| ------------------------- | ----------------------------------- | ---------------------------------- | -------------------- |
| Rounds                    | 30                                  | 40                                 | 40                   |
| Cities lost a match       | **-0.03 +-0.11**                    | +0.18 +-0.20                       | -0.06 +-0.21         |
| ... to the strong seat    | -0.36 +-0.08                        | 0.00 +-0.20                        | -0.06 +-0.21         |
| Cities taken a match      | +0.44 +-0.10                        | +0.36 +-0.18                       | -0.06 +-0.08         |
| Cities a seat in round 16 | 0.00 +-0.01                         | +0.01 +-0.01                       | -0.04 +-0.03         |
| Income a seat in round 16 | -1.09 +-0.06                        | -0.78 +-0.10                       | -1.98 +-0.27         |
| ... in round 30           | -1.44 +-0.20                        | -1.73 +-0.40                       | -3.44 +-0.53         |
| Score share in round 20   | +0.67 +-0.28                        | +1.05 +-0.37                       | +0.94 +-0.56         |
| ... in round 30           | +2.07 +-0.54                        | +0.71 +-0.84                       | +0.30 +-0.71         |
| Final score share         | +2.07 +-0.54                        | **-0.15 +-1.30**                   | +0.22 +-1.02         |
| Strong seat alive, points | -0.4 +-1.7                          | -1.7 +-3.1                         |                      |

In h2h it had 53.1 +-3.8% of the score (48 matches from 920000). The ffa run was planned with
240 pairs and cut to 120 for time, after the first condition had failed and before any of
its results were seen. Think time was not measured, as nothing changed.

What it does is something else than what the beads asked for. The Boom's three people are
most of the way to level 5, so the seats take more giants (8.6 a match instead of
5.7 in the tuning matches), and in the user's setup they take more
cities and lose fewer to the strong seat, which holds 0.48 +-0.10 fewer after round 30. They lose as many as before in all, since
they take more from each other. The price is a Coin a turn for every such city,
and it grows with the match: the lead of round 20 in ffa and coop is gone by round 40. The user's
setup was played to round 30 only, so whether the gain there lasts is open.

**Next, from the same counts.**

1. _A free fast unit early is worth more than anything tried here_: 2 points of
   the seat's share and a third of a city, 3.4 when it comes in rounds 1 to 7. Ask
   what it does (villages, chests, sight) and whether a trained one does the same.
2. _The Boom instead of the Miracle_, held back above: it wins ground from a strong seat by
   round 30 and pays in income afterwards. Ask whether the gain lasts to round 45, and whether
   only the cities near the front should take it. (Done: `pulp_wars-kali.20`, above.)
3. _One garrison, one hit._ Four in ten fall to a single blow: the seats hold their centers with
   Cavemen, Toffee Troopers, Goblins, Yetis and Skeletons. Better units need the
   technology and Coins that `pulp_wars-kali.3` and `kali.13` did not find.
4. _4.5 centers a match have an enemy on them at the end of the turn_; 73%
   are lost at once. The relief takes what can be killed.

## An Ankylosaurus stays on the center; Eggs lie where they lay (`pulp_wars-kali.15`, `pulp_wars-uw06`)

A Dinosaur seat no longer counts a unit that hatches from an Egg as one its
city can train onto a threatened center. An Ankylosaurus there keeps its place, and one beside
the center takes the Caveman's. This is a repair, no measurable gain. A rule that kept
Eggs out of the enemy's reach was built too: it saved a third of the broken
Eggs, won nothing, and was dropped.

**The Eggs on `main`** (`94b2a0f9`). One Dinosaur seat: `ffa`, 108 matches from
seed 600000, and the setup of the user's game (Pangea 16, strong Human), 54
from 603000.

| A match                                  | `ffa` | User's setup |
| ---------------------------------------- | ----- | ------------ |
| Eggs laid                                | 14.6  | 11.1         |
| Coins for them                           | 72    | 54           |
| Broken or captured, of the finished Eggs | 6%    | 12%          |
| Coins lost in them                       | 4.8   | 6.8          |

- **Nine of ten hatch.** The game that started this (6 of 9 broken) was a bad
  one. In the user's setup Knights broke 51 of 67. In 43 of 67 cases the enemy
  was in sight when the Egg was laid. The Egg fell in the same round 25 times,
  one round later 29 times, two later 13 times. Triceratops Eggs fell most, 29%.
- **A safer tile is seldom on offer.** The same city had one in 3% of the cases.
  Another city had a safe nest for half of the endangered Eggs, but moving the
  Egg there when the Coins pay for one only did not lower the share broken.
- **What predicts it:** one hit from every visible enemy that can be there
  before the Egg hatches, added up. Of 2285 Eggs 2% were broken where that is
  less than the Egg's HP, 8% up to three times its HP, 26% above. Three of four
  hatch even there.
- **Not laying costs more than the broken Eggs.** The turns with an Egg played
  again without it, three rounds on: -12.6 +-7.1 in units and Coins a match (24
  matches). No Egg where a Knight can ride: -6.3 +-2.7 (54).

**The centers.** In `ffa` the one seat loses 3.1 cities a match. Of the 6.0 centers
a match that are besieged or lost by its next turn, 4.2 were held by a Caveman and
0.5 by an Ankylosaurus. The visible enemies could kill the garrison in
85% of the cases with one. An Egg was bought in the same turn in a third of
them; the median seat had 2 Coins left. The best unit such a city can train is a Caveman, so
the stand of `pulp_wars-kali.10` has no better one to offer.

**The fault.** `armyBestDefenderWorthV7` took the Ankylosaurus, which the city
can only lay as an Egg, for a garrison it could train. So with 5 Coins and
Nesting an Ankylosaurus stepped off its threatened center, a Caveman was
trained onto it, and an Ankylosaurus next to a Caveman was never good enough to
replace it. Only Dinosaurs lay Eggs, so no other faction decides differently;
Easy seats and missions play as before.

**The dropped rule.** No Egg where the added hits reach three times its HP, and
the only Egg the Coins pay for goes to a city whose nest nobody reaches. All
seeds, sizes and the gate (Eggs broken down and score share up, by 2 standard
errors each) were written down first; the same seeds for all three.

| Against `main`, one Dinosaur seat | `main` | Fix alone (kept) | Fix and Egg rule (dropped) |
| --------------------------------- | ------ | ---------------- | -------------------------- |
| `ffa`, 288 from 700000            |        |                  |                            |
| Eggs broken, %                    | 5.8    | -0.1 +-0.6       | **-1.9 +-0.5**             |
| Coins lost in Eggs                | 4.3    | +0.2 +-0.5       | -1.7 +-0.5                 |
| Coins for Eggs                    | 69.5   | +4.8 +-1.8       | +0.5 +-2.1                 |
| Score share at the end, %         | 11.76  | **+0.19 +-0.26** | **-0.12 +-0.31**           |
| Units in round 20                 | 10.65  | -0.14 +-0.06     | -0.23 +-0.08               |
| Income in round 30                | 12.9   | +0.4 +-0.3       | -0.4 +-0.3                 |
| Garrisons in lethal reach         | 11.9   | -0.6 +-0.2       | -0.5 +-0.3                 |
| Cities lost                       | 3.05   | -0.05 +-0.06     | +0.01 +-0.06               |
| User's setup, 54 from 710000      |        |                  |                            |
| Eggs broken, %                    | 7.7    | +3.0 +-2.0       | -0.7 +-1.6                 |
| Score share at the end, %         | 8.20   | -0.7 +-0.9       | -0.8 +-0.9                 |
| Centers besieged or lost          | 4.48   | -0.6 +-0.2       | -0.5 +-0.2                 |
| Garrisons in lethal reach         | 9.2    | -1.0 +-0.4       | -0.8 +-0.5                 |

- **Why the saved Eggs win nothing.** They are 1.7 Coins a match, of some 370
  spent. To save them the seat lays fewer Eggs than with the fix alone (4.3
  +-1.5 Coins), most of which would have hatched, and nothing else takes the Coins:
  on the tuning seeds it spent 408 a match instead of 420.
- **Tuning flattered both.** On 600000 and 603000 the fix alone stood at +0.7
  +-0.4 score share over 162 matches, the Egg rule at +1.5 +-0.8 in the user's
  setup and at +0.1 +-0.7 in `ffa`.
- **The fix does no harm elsewhere**, in the matches with a tested Dinosaur
  seat (all others are the same match): `ffa --all-factions` 36 of 108 from
  720000, score share of the tested seats +2.6 +-1.0; `h2h` 24 of 96 from
  721000, +0.1 +-1.4; `coop` 15 of 48 from 722000, 0.0.
- **Think time**, CPU a turn, side by side on the 24 `think` matches: 182 ms
  mean and 801 ms p95; `main` 186 and 813, iteration 1 (`1c318052`) 218 and 906:
  -16% and -12%. The Dinosaur seats alone, 496 turns: 86 and 426 ms; `main` 83
  and 396, iteration 1 76 and 286. Their p95 was a third above iteration 1 before.

**Next, from the same counts.**

1. _The Caveman on the center._ It holds half of the seat's center-turns and
   seven of ten of the centers besieged or lost. An Ankylosaurus laid early, before the enemy
   is in sight, hatches in time; one laid beside a threatened center does not
   help this turn. Playing the turns again with an Ankylosaurus walking home to
   every center gave nothing, so this needs the production, not the walk.
2. _Hatched and dead._ One in seven of the hatched units is dead within two
   rounds, a fifth to a quarter of those laid in reach: 8.7 Coins a match in `ffa`,
   against 4.8 in broken Eggs. What a hatchling does in its first turn is worth
   more than where its Egg lay.
3. _Income._ The seat's 11 Coins in round 16 are the older and larger leak
   (`pulp_wars-kali.13`).

**Tests:** `tests/unit/ruleset-v7-dinosaur-stand-ai.test.ts` (an Ankylosaurus
stays, one beside the center takes the Caveman's place, Easy plays as before).

## Villages near home, where one can stand (`pulp_wars-r7sq`)

In its first rounds a seat now sends its scouts where a free village can still
stand near its own cities, and a scout takes the village it stands beside. On
fresh seeds a seat has 0.21 more cities in round 8 and 0.14 more in round 12, and
the ordinary seats' share of the score is 0.9 points higher in round 16 (3
standard errors) and 2.1 points higher at the end (1.8).

**Why a free village is not taken.** `main` (`c4bade59`, `7r157`), 108 matches of
`ffa --all-factions`, seeds 400000 to 400107, 324 tested seats. Every free
village within 4 tiles (and 5 or 6) of an own city, counted at the start of each
turn of rounds 2 to 10; the figures are village-rounds a seat:

| Cause                                      | Within 4 tiles | 5 or 6 tiles |
| ------------------------------------------ | -------------- | ------------ |
| **Never seen**                             | **11.66**      | **7.6**      |
| A unit is sent and on its way              | 3.07           | 0.10         |
| A unit stands on it and captures next turn | 1.93           | 0.04         |
| Another seat's unit stands on it           | 1.00           | 1.48         |
| No way there without a technology          | 0.51           | 0.65         |
| Seen, and nobody sent                      | 0.27           | 0.01         |

- **The scouts were there and looked the wrong way.** For three quarters of the
  unseen villages the nearest unit was already exploring at home, in the median
  2 steps from a tile that shows the village. For the others it was on its way to another
  village (1.07 village-rounds), marching (0.74), defending (0.59), a garrison
  (0.53), after a chest (0.35) or exploring far away (0.22).
- **More units earlier do not come from the Coins.** A seat starts rounds 1 to 6
  with 1.0, 2.3, 3.1, 3.4, 3.9 and 4.5 units. Training before research in rounds
  1 to 5 changed nothing (unseen -0.09, cities in round 8 +0.01): two unit slots
  a level 1 city and one unit a city a turn are the limit.
- A scout next to a village it had just seen walked on, and another unit came
  for it from the capital, because the first scout got its job before the
  villages were given out.

**Where a village can stand** is public: settlements at least 3 tiles apart,
none on the edge, land around it, and on most maps all on one grid of 3 by 3
([RULESET_7_MAP_SCALE.md](../product/RULESET_7_MAP_SCALE.md), section 5.3). Counted over
108 maps: a tile in step with a known village holds one in 25% to 36% of the
cases on Dry Land, Pangea and Lakes, one out of step in 2% to 6%. On Continents
the grid says nothing (5.9% against 5.4%).

**The rule** (`villageRoomV7`, `villageSweepV7` in `src/ai/v7-exploration.ts`;
`sendVillageScouts` in `src/ai/v7-campaign.ts`). For a Normal army seat outside
missions, in its first ten rounds or while it has fewer than three cities, and
not when it sails or owns Shorecraft:

1. Every unexplored tile within 6 of an own city gets a worth. None within 2 of
   a settlement seen, on the edge, or with more water than land seen beside it.
   Otherwise 6 tiles from the nearest own city 1, and one more for every tile
   nearer. In step with the grid of the villages known: 12 times that. With no
   village known: twice at exactly 3 tiles.
2. A scout weighs each stop of this turn with the best stop after it: the worth
   of what it sees now, and 60% of what it sees a turn later (48% on a tile
   nobody has seen). With nothing to see in two turns it walks to the frontier
   tile worth the most within 6 turns, 60% for each turn.
3. The unit whose sweep is worth the most goes first, and what it will see
   counts for nobody else. So two units take different sides.
4. The villages seen are given out first, then the scouts: a unit beside a
   village takes it. While its home is in danger (`explorationHomeDangerV7`)
   the seat sends no scout, not even the first; garrisons of threatened centers
   are not scouts, as before. Routes and stops keep out of every visible
   enemy's reach and go round Barricades.
5. When no such land is left the exploration plan of `pulp_wars-nc6` goes on as
   before: leads, home frontier, the rest.

**Tuning** (seeds 400000 to 400107 and 402000 to 402107, paired with `main`, 108
matches a line unless it says 216):

| Variant                                                         | Unseen village-rounds | Cities in round 8 | Cities in round 12 |
| --------------------------------------------------------------- | --------------------- | ----------------- | ------------------ |
| Every tile within 4 of an own city is shown (the most there is) | -11.66                | +0.28             | +0.18 +-0.05       |
| Only the order: villages are given out before the first scout   | -0.10                 | +0.06             | 0.00               |
| Only the sweep, five turns ahead                                | -0.21                 | -0.01             |                    |
| Both, five turns ahead                                          | -0.73                 | +0.11             | -0.04              |
| ... three turns ahead, the grid, the best unit first            | -1.37                 | +0.20             | -0.01              |
| ... two turns ahead, 60% a turn, grid 12 times                  | -1.63                 | +0.23             | +0.11 +-0.05       |
| ... the same on the other 108 seeds                             | -1.84                 | +0.27             | +0.17 +-0.04       |
| ... without the grid                                            | -1.34                 | +0.20             | +0.02              |

One, four and seven turns were worse than two or three; 40% to 90% a turn, a
radius of 4 or 5, more scouts, and the leads first made no difference or a small
loss. On 216 matches to round 16:

| Variant                                             | Cities in round 12 | Score share in round 12 | ... in round 16 |
| --------------------------------------------------- | ------------------ | ----------------------- | --------------- |
| The ring at 3 tiles not weighted                    | +0.06 +-0.03       | +0.87 +-0.43            | +0.28 +-0.60    |
| ... weighted                                        | +0.08 +-0.03       | +1.08 +-0.44            | +0.60 +-0.62    |
| ... to round 16, seats that sail too, 2 more at war | +0.08 +-0.03       | +1.15 +-0.45            | +0.75 +-0.62    |
| ... and no search where water prevails              | +0.09 +-0.03       | +1.37 +-0.43            | +0.99 +-0.63    |
| **... first ten rounds or under three cities only** | +0.09 +-0.03       | +1.31 +-0.44            | +1.17 +-0.61    |

**On fresh seeds, once.** The seeds, sizes and bar were written down first:
450 matches from 500000 to round 40 and 450 from 501000 to round 16, the early
measures read on all 900 together; score share in round 16 and cities in round
12 up by 2 standard errors, the final share not down. One change came after that
note and before any match of the new policy: hand-built tests showed that two
more scouts at war broke older decisions (a front next door keeps its wave), so
that variant was replaced by the one in bold.

| `ffa`, the tested seats      | `main` | Now   | Difference       |
| ---------------------------- | ------ | ----- | ---------------- |
| Cities in round 8 (900)      | 2.93   | 3.14  | **+0.21 +-0.01** |
| ... round 12                 | 3.22   | 3.36  | **+0.14 +-0.02** |
| ... round 16                 | 3.28   | 3.38  | +0.10 +-0.02     |
| Income in round 12           | 9.27   | 9.57  | +0.30 +-0.05     |
| ... round 16                 | 12.00  | 12.40 | +0.40 +-0.09     |
| Units in round 16            | 10.30  | 10.63 | +0.33 +-0.08     |
| City levels in round 16      | 9.88   | 10.17 | +0.29 +-0.06     |
| Score share in round 8, %    | 75.34  | 76.23 | +0.89 +-0.14     |
| ... round 12                 | 69.59  | 70.38 | +0.79 +-0.20     |
| ... round 16                 | 65.92  | 66.84 | **+0.92 +-0.29** |
| Score share at the end (450) | 48.43  | 50.52 | **+2.09 +-1.14** |
| Seats alive, %               | 42.2   | 45.1  | +2.9 +-1.5       |
| Cities lost a match          | 8.03   | 7.89  | -0.14 +-0.18     |
| Strong seat alive, %         | 87.1   | 85.3  | -1.8 +-1.8       |
| Strong seat's cities         | 7.98   | 7.61  | -0.37 +-0.23     |

- **What is proven is the start.** Cities, income, units and score share up to
  round 16 are 3 to 15 standard errors up. The end leans the same way at 1.8.
- **By map**, score share at the end (112 or 113 matches each): Dry Land +5.5
  +-2.3, Lakes +4.5 +-1.7, Pangea +0.9 +-2.9, Continents -2.6 +-1.9. On
  Continents the search finds nothing (cities in round 16 +0.01 +-0.02).
- `h2h`, 72 matches from 510000: score share 52.4 +-3.0 (50 is even).
  `coop`, 72 from 520000: score share +1.8 +-2.4, player eliminated 41.7% to 48.6% (+6.9 +-4.1), eliminated 1.5 +-0.6 rounds sooner.
- **Think time**, CPU a turn, side by side on the 24 `think` matches: 186 ms
  mean and 829 ms p95; `main` 190 and 822, iteration 1 (`1c318052`) 225 and 941:
  -17% and -12%. In rounds 1 to 16, where the search runs, 48 ms; `main` 44,
  iteration 1 50. On the first twelve matches -7% and +10%; `main` -3% and +16%.

**After it**, the same count as above on the seeds of the first table: never
seen 11.66 to 10.27 village-rounds within 4 tiles (rounds 4 and 5: 1.86 to 1.53
and 1.42 to 1.12) and 7.6 to 7.1 at 5 or 6, on its way 3.07 to 3.03, another
seat's unit on it 1.00 to 0.88. That is an eighth of the unseen, for about
three quarters of the cities that seeing all of it gave (on other seeds).

**Next, from the same traces.**

1. _Still unseen._ It stays the largest cause by far: 10.3 village-rounds a seat,
   8.7 of them with the nearest unit already searching. In 1.1 more the nearest unit is
   after a chest (0.35 before): a chest beside a dark side could wait a turn.
2. _Continents._ The search gains nothing there: the villages keep no grid, and
   seats that sail are left out of it. Why no more are found is not counted yet.
3. _Villages under an enemy's reach._ Of the villages still unseen in rounds 7 to
   12 (3.6 village-rounds a seat), the largest group (0.96) has no safe way
   within 6 turns, half of them because of a visible enemy; in 0.54 the best unit is attacking
   and in 0.47 the home is in danger. A pair of units could go where one may not.
4. _The gain fades._ +0.21 cities in round 8 are +0.10 in round 16: almost every
   city the seats lose had a garrison and its enemy in sight, and part of the new
   cities is taken from one ordinary seat by another.
5. _Unit slots in the opening._ From round 2 to 5 a seat ends its turn with 0.1 to
   1.4 free slots; a level 2 city a round sooner is one more scout.

**Tests:** `tests/unit/ruleset-v7-village-sweep-ai.test.ts` (where a village can
stand, the grid, no walk to the edge of the map, two units on two sides, the
village beside the scout, the garrison of a threatened center, the enemy's reach, the walk
to land further off).

## Income by round 16: counts, and a Market rule that was dropped (`pulp_wars-kali.13`)

No policy change. This pass looked for the income that ordinary seats miss in
rounds 1 to 15. The largest leak is the Market. A rule for it raised a seat's
income in round 16 by a quarter, but the seats did not hold measurably better
for it, so it is not in the game. The likely reason is worth more than the rule:
a seat at war lives on net Coins, not on income.

**Counts on `main` (`fa9b98be`, `7r157`).** 108 matches of `ffa
--all-factions`, seeds 300000 to 300107, the three tested seats while they live:

| Round                                       | 4   | 6    | 8    | 10   | 12   | 14   | 16   |
| ------------------------------------------- | --- | ---- | ---- | ---- | ---- | ---- | ---- |
| Income a turn                               | 3.5 | 4.7  | 6.3  | 7.4  | 8.6  | 9.8  | 11.3 |
| Cities                                      | 1.4 | 2.2  | 2.8  | 3.1  | 3.2  | 3.2  | 3.3  |
| City levels, all cities                     | 2.5 | 3.8  | 5.4  | 6.6  | 7.6  | 8.5  | 9.6  |
| Coins left at the end of the turn           | 1.8 | 1.6  | 1.7  | 1.4  | 1.6  | 1.9  | 2.2  |
| Lost to sieges a turn                       | 0   | 0.05 | 0.14 | 0.20 | 0.34 | 0.48 | 0.52 |
| From Markets a turn                         | 0   | 0    | 0.01 | 0.03 | 0.16 | 0.39 | 0.73 |
| Free villages within 4 tiles of an own city | 2.8 | 2.1  | 1.25 | 0.8  | 0.6  | 0.5  | 0.4  |
| ... of those seen                           | 0.8 | 0.8  | 0.4  | 0.3  | 0.3  | 0.3  | 0.25 |

By faction in round 16: Cult 14.3 (it starts with Administration), Dwarfs 12.8,
Martians 12.1, Candy 10.9, Goblins 10.4, Undead 10.2, Humans 9.4, Dinosaurs 8.8,
Ice Folk 8.5. By map: Dry Land 12.7, Pangea and Lakes 10.9, Continents 8.8.

The causes, each as what the seats gain in round 16 when it is taken away
(paired with `main` on the same matches):

| Cause                                                                     | Income in round 16 | How it was measured                           |
| ------------------------------------------------------------------------- | ------------------ | --------------------------------------------- |
| **No Markets**                                                            | +1.9 to +2.5       | the rule below                                |
| Villages found late (`pulp_wars-r7sq`)                                    | +0.6 to +0.7       | every tile within 4 of an own city is shown   |
| Cities under siege                                                        | +0.5 at most       | the income lost                               |
| The Militia (a free 2-Coin Fighter) where the Stockpile's 4 Coins buy one | +0.2 +-0.3         | the Stockpile when the city can train at once |
| Coins left over                                                           | none               | 1 to 2 Coins; nothing is hoarded              |

- **Markets.** 6 Coins, 2 or 3 a turn for ever, after a technology of 8 to 12.
  Only 13% of the seats own Administration in round 12 and 22% in round 16
  (the Cult is 11%). Where one is on offer the war footing holds it: bought in
  34 of 108 seat-turns of rounds 8 to 12, in 63 of 130 of rounds 13 to 16.
- **Villages.** A village three tiles from a capital is still free after round 5
  in 39% to 54% of the cases, after round 8 in 10% to 26%.

**Four openings by hand** against the same AIs, income by round:

| Seed, seat                 | Rounds 1 to 15: by hand            | The AI on the same seat        |
| -------------------------- | ---------------------------------- | ------------------------------ |
| 300017, Humans, Pangea     | 2 3 3 3 4 4 5 8 9 9 11 13 13 21 21 | 2 3 3 4 5 5 5 6 6 6 7 7 7 7 10 |
| 300000, Undead, Dry Land   | 2 3 3 3 3 3 3 3 5 6 6 8 9 12 12    | 2 3 3 3 3 3 3 3 3 3 4 5 6 6 6  |
| 300009, Martians, Pangea   | 2 3 3 3 4 5 7 7 8 10 8 8 8 8       | 2 3 3 3 3 3 5 6 6 6 6 6 6 9 9  |
| 300000, Martians, Dry Land | 2 3 3 3 3 4 6 7 4 (stopped)        | 2 3 3 3 3 4 5 4 6 8 8 8 8 8 8  |

The hand is ahead by the technology its land can use at once (Engineering where
there is Ore), by cities one or two rounds sooner, by Administration in round 8
to 12 with a Market the turn after, and in the first line by an enemy capital
taken in round 13. In the last two lines it lost cities to neighbours it had
bought too few units against: the same price the rule below pays.

**The rule that was tried** (dropped). A seat with a building of the Farm,
Lumber Camp or Mine families and a free tile beside it knows what a Market would
pay there. Administration is its next technology when the way to it and all those
Markets cost no more than 8 turns of what they pay; a Market of 2 Coins or more
is bought before growth beyond level 2 and before units, at war too. Variants
(all on the tuning seeds, 108 matches; `*` played to round 30 only, so the score
share is the one of round 30):

| Variant                                                                       | Income in round 16 | Units in round 16 | City levels in round 16 | Score share % |
| ----------------------------------------------------------------------------- | ------------------ | ----------------- | ----------------------- | ------------- |
| As above                                                                      | +2.45 +-0.26       | -0.79 +-0.16      | -0.95 +-0.12            | +1.5 +-2.2    |
| ... not with an enemy at an empty center, and the Stockpile                   | +3.06 +-0.32       | -0.60 +-0.21      | -0.62 +-0.18            | +1.7 +-2.3    |
| ... after levels and growth technology, not when outmatched, no Stockpile `*` | +2.01 +-0.23       | -0.52 +-0.16      | -0.56 +-0.12            | -0.4 +-1.1    |
| ... after the units `*`                                                       | -0.08 +-0.19       | -0.44 +-0.16      | -1.03 +-0.12            | -0.7 +-1.1    |
| Only the Stockpile for the Militia `*`                                        | +0.21 +-0.26       | -0.11 +-0.21      | -0.07 +-0.18            | +0.7 +-1.7    |

To round 20 only: 6 or 12 turns instead of 8, no Coins kept for the technology,
or the technology after the units: the income of round 16 +1.9 to +2.2, units
-0.8 to -1.0, no difference between them.

The bar for a look at fresh seeds, written down before the second line was
played, was +2.0 points of score share. It was not reached, so no fresh seeds
were spent.

**Why a quarter more income does not show.** The same 108 matches with `main`'s
policy and 3 Coins a turn given to each tested seat from round 10: score share
+13.9 +-1.7, alive 44.8% to 57.4% (+12.7 +-2.6), cities lost a match -1.73 +-0.27.
So Coins do decide matches, 4 to 5 points for each Coin a turn. The rule's
income is not free Coins. Summed over a seat of the first variant, against
`main` (standard errors 0.3 to 2):

| By round                         | 8    | 12    | 14    | 16    | 18    | 20    |
| -------------------------------- | ---- | ----- | ----- | ----- | ----- | ----- |
| More income so far               | +0.1 | +1.8  | +5.0  | +8.7  | +13.2 | +17.7 |
| More spent on it (tech, Markets) | +1.8 | +10.1 | +14.9 | +16.3 | +15.5 | +13.4 |
| Net Coins                        | -1.7 | -8.3  | -10.0 | -7.6  | -2.3  | +4.2  |

The seat is ten Coins behind in round 14, the price of four Fighters, when the
neighbours and the strong seat come, and even only in round 19. In round 30 its
income is `main`'s again (+0.3 +-0.7).

The same table for sight: the tested seats are shown every tile within 4 of
their own cities, all else as on `main`. Income in round 16 rises by a third of
what the Market rule gave (+0.7 +-0.3), but it costs nothing, and units (+0.7
+-0.3), cities (+0.15 +-0.05) and levels (+0.5 +-0.2) rise with it: score share
+2.8 +-0.9 in round 16, +4.2 +-2.0 in round 30 and +4.9 +-2.8 at the end, the
strong seat's cities -1.1 +-0.5, seats alive unchanged (0.0 +-3.2).

**Next, from the same counts.**

1. _Villages, first_ (`pulp_wars-r7sq`, done: the section above). Seeing the land round its own cities
   leans further than Markets (1.8 standard errors at the end, 3 in round 16),
   though it earns less. It is about the most a scouting rule can win, since the
   land is shown from round 1, and the matches are tuning seeds.
2. _Income that a seat keeps._ 0.5 Coins a turn go to sieges in round 16, and
   a city lost is 3 to 4 Coins a turn.
3. _Fighters are all there is._ 86% of the Fighters trained in rounds 13 to 16
   were trained where the city offered nothing dearer but a Captain, 76% in
   rounds 17 to 20, while the seats spent more on technology (4.6 Coins a turn)
   than on units (4.4; 36 of the matches).
4. _The Market, once more, only with more matches._ The best variant leans the
   right way (+1.7 +-2.3); 2 standard errors at that size need about 800
   matches. A cheaper way in would help more: the Market in the first quiet
   rounds, or only where three cities pay at once.

## A garrison that holds (`pulp_wars-kali.10`)

A Normal army seat now asks, for every own center in reach of a visible enemy,
whether the visible enemies could kill the unit on it next turn, or the one the
city is about to train. If so, and the city can train a unit that is in clearly
less danger, that unit gets the center. Code: `src/ai/v7-stand.ts` (the choice
and its numbers), `standPlanV7` in `src/ai/v7.ts`.

The task was another one: swap a weak garrison for a better unit nearby at the
end of the turn. Counting showed that this is almost never possible, and where
the leak is instead.

**Counts on `main` (`a1cf415c`, `7r157`).** The user's setup (Pangea 16, four
Harder AIs, the strong Human seat) to round 30. For every garrison killed
between two turns of its seat the turn was played again with another garrison,
and then on with the same policies: does the enemy still stand on the center,
does the city still fall? 32 matches, seeds from 200000:

| Garrisons killed, a match                               | Killed | Cities lost |
| ------------------------------------------------------- | ------ | ----------- |
| All                                                     | 13.4   | 5.8         |
| Trained this turn (it cannot step off again)            | 6.6    | 3.3         |
| On the center since the start of the turn               | 4.2    | 1.4         |
| Stepped on this turn                                    | 2.7    | 1.1         |
| A unit 1.5 times as tough near and idle at the end      | 1.1    | 0.5         |
| ... and the garrison can still step off for it          | 0.06   |             |
| Any idle unit that could still be swapped in at the end | 0.12   | 0.06        |

So the swap at the end of the turn is worth 0.06 cities a match at the very
most, and it saved none of them. The garrison has usually been trained this
turn, or has moved or struck, and is stuck.

The second count takes every center whose garrison the visible enemies could
kill (`visibleImmediateDamage` at least its HP), whatever happened to it, so it
is not chosen by the outcome. 45 matches, seeds from 200054, 28.9 such centers
a match:

| At the start of the turn the center gets ...        | Cases a match | Besieged next turn | City lost    | Units (Coins) a case |
| --------------------------------------------------- | ------------- | ------------------ | ------------ | -------------------- |
| the city's best garrison, in at most 3/4 the danger | 6.8           | 2.29 to 1.16       | 1.20 to 0.67 | +1.7 +-0.4           |
| ... where another unit was trained                  | 3.9           | 0.93 to 0.56       | 0.58 to 0.36 | +1.1 +-0.6           |
| ... where the old garrison stayed                   | 2.8           | 1.36 to 0.60       | 0.62 to 0.31 | +2.7 +-0.5           |
| the best unit within a Move, likewise               | 4.5           | 1.13 to 0.60       | 0.33 to 0.29 | -0.2 +-0.5           |

A better unit _trained_ saves half the cities; a better unit _walked in_ is
missed where it came from, so there is no swap in the rule. The estimate is
good enough to act on: of the centers in no visible danger none fell, of those
with damage for half the garrison's HP or less 1%, up to all of it 8%, up to one
and a half times 27%, up to two and a half times 38%, above that 55%.

**The rules.**

1. _When._ On every decision, for own centers in a visible enemy's reach whose
   city has its action and a free slot, the dearest city first. _Danger_ is the
   damage all visible enemies can do in one turn to a unit on the center, a
   share of its HP. Below 1 the garrison there holds, and nothing changes.
2. _An empty center:_ the danger of the unit the city would train by its own
   rules (2 when they train nobody).
3. _The choice:_ of the land units the seat can pay for, the one in the least
   danger, then the cheapest, if that is at most 3/4 of the danger there is.
   Not a unit that cannot strike a neighbour, a machine, or one from an Egg.
4. _The step:_ the training, or first the garrison's step to the safest tile
   beside the center. It ranks 1266: after the kills of the enemies in reach
   (1280), before a Field Defense (1265, it would take the Coins), growth and
   any other training, and it passes every refusal: also that of
   tuning 6 to train under the fire of two ranged units while another city can
   train, unless they would kill the new unit one and a half times over.
5. Not for a garrison that has moved or acted, one a Cult ritual holds, a
   Dinosaur city that lays an Egg with its center held, or a center a clearly
   better unit is about to step onto (`armyGarrisonPlanV7`).

No memory: once the garrison is off, the same unit is chosen for the empty
center; the new garrison is spent and cannot be sent off again. Easy seats and
missions have no stand.

**Tuned** by playing single turns twice: from every turn of a tested seat on
`main`'s trajectory, the same turn with each variant, and where it ended
differently both were played on for two rounds by `main`'s policy. Sums a match
over those turns, seeds 220000 to 222035 (103 matches, stopped early):

| Variant                                    | Matches | Besieged     | Cities held two rounds on | Units and Coins next turn |
| ------------------------------------------ | ------- | ------------ | ------------------------- | ------------------------- |
| Nobody into a danger above 1.5             | 103     | -1.05 +-0.13 | +0.43 +-0.10              | +16.8 +-2.2               |
| ... the same on the 58 matches of the next | 58      | -1.21 +-0.17 | +0.48 +-0.13              | +19.0 +-2.8               |
| No such limit (or 3)                       | 58      | -1.43 +-0.19 | +0.67 +-0.14              | +22.0 +-2.9               |
| Only units that hold (limit 1)             | 28      | -0.68 +-0.21 | +0.14 +-0.15              | +16.6 +-3.8               |
| Act from a danger of 0.75; of 0.5          | 28      | -1.4; -1.5   | +0.57; +0.54              | +27.2; +32.6              |
| Limit 3, before the Field Defense          | 30      | -1.37 +-0.23 | +0.60 +-0.18              | +18.0 +-3.1               |
| Limit 3, after it                          | 30      | -1.30 +-0.22 | +0.53 +-0.16              | +17.2 +-3.2               |

Kept: no limit, before the Field Defense. The cheapest unit that holds instead
of the safest, or 0.9 of the danger instead of 3/4, made no difference.

**Confirmed** (seeds, matches and gate written down first; one look). The
user's setup, 450 matches to round 30, seeds 230000 to 230449, paired with
`main`:

| A match                                | `main` | The stand | Difference   |
| -------------------------------------- | ------ | --------- | ------------ |
| **Cities lost by the four tested AIs** | 6.60   | 6.05      | -0.55 +-0.11 |
| ... to the strong seat                 | 2.71   | 2.46      | -0.25 +-0.08 |
| Tested AIs alive at the end %          | 57.1   | 59.9      | +2.9 +-0.9   |
| Cities a tested AI                     | 2.54   | 2.60      | +0.06 +-0.03 |
| Tested AIs' score share %              | 68.4   | 69.1      | +0.8 +-0.6   |
| Strong seat's cities                   | 4.42   | 4.20      | -0.22 +-0.11 |
| Strong seat alive %                    | 74.4   | 78.4      | +4.0 +-1.8   |

The last line is the other side of it: garrisons hold for everybody, also
against the AIs that attack each other, and the strong seat is eliminated less
often. Cities lost by faction: Martians -0.24 +-0.07, Undead -0.19 +-0.08,
Dwarfs -0.16 +-0.07, Candy -0.16 +-0.08, Goblins -0.11 +-0.06, Cult -0.11
+-0.06; Ice Folk -0.08 +-0.06 and Dinosaurs -0.06 +-0.08 gain least. An earlier
tuning run (limit 1.5, 90 matches from seed 210000) had -0.21 +-0.27.

The other benches, against `main`: `ffa --all-factions` 160 matches from seed
240000: score share +1.2 +-1.2, tested seats alive 41.9% to 46.0% (+4.2 +-1.6),
cities taken from them unchanged (+0.02 +-0.07). `h2h` 96 from 241000: 49.6
+-2.6 (50 is even). `coop` 72 from 242000: score share
+0.4 +-1.2, cities taken from the allies -0.01 +-0.14.

**Think time**, CPU a turn, side by side on the 24 `think` matches: 176 ms mean
and 785 ms p95; `main` 181 and 828, iteration 1 (`1c318052`) 216 and 910: -18%
and -14% against iteration 1. On the first twelve of them alone the mean is -6%
but the p95 +21% (854 ms; `main` 933, +32%; iteration 1 706): the versions play
different matches there, and the rule adds nothing to `main`'s. In `ffa`, where
the arms run one after the other and more tested seats live, it was +14%
against `main`.

**Next, from the same counts.**

1. Half of the endangered centers (14.4 of 28.9 a match) already have the best
   unit the city can train. There only fewer attackers help: kill or block the
   unit that comes, two bodies side by side, Walls.
2. _Dinosaurs_ cannot train a garrison at all but Cavemen: their other units
   hatch. One in seven of the garrisons killed as fresh units was a Caveman.
3. 3.6 endangered centers a match have no training on offer at all (no free
   slot, or the city has acted).
4. `armyBestDefenderWorthV7` counted units that hatch from Eggs as trainable, so
   a Dinosaur garrison stepped aside for an Ankylosaurus that could not come
   (repaired in `pulp_wars-kali.15`, the section at the top).

5. A Dinosaur garrison may step off for a Caveman and the Coins then go to an
   Egg elsewhere (the recorded position in `ruleset-v7-dinosaur-step2`): the
   Dinosaurs should have a stand of their own.

**Tests:** `tests/unit/ruleset-v7-stand-ai.test.ts` (a Goblin makes room for an
Orc Brute, a wounded garrison for a whole one, a garrison that holds stays, an
empty center, Easy, the choice alone). Three older unit tests changed with the
rule (`tuning-6` the cover of two ranged units, `tuning-8` a technology a turn
later, `dinosaur-step2` the order of a turn), and six simulations were pinned to
other matches.

## Riders while the enemy still crowds: counts, no policy change (`pulp_wars-kali.9`)

The strong Human seat gets its first Knight in round 24, the hand player had
one in round 15 and won with it. This pass counted what a riding seat (Humans,
Goblins, Undead, Dinosaurs) does before its rider, tried a rule that brings it
forward, and dropped the rule.

**Counts on `main` (`7810a529`).** _ffa_: 72 free-for-all matches to round 40,
seeds 180000 to 180071, one tested seat of the four riding factions in turn (18
each) against a strong seat with a head start. _User's setup_: 24 matches,
Pangea 16, four Harder AIs, to round 30, seeds 181000 to 181023; the counted
seat is the strong Human one.

| Counted seats                       | Humans      | Goblins     | Undead      | Dinosaurs   | Strong Humans |
| ----------------------------------- | ----------- | ----------- | ----------- | ----------- | ------------- |
| Own the rider's technology          | 4 of 18     | 5 of 18     | 7 of 18     | 4 of 18     | 18 of 24      |
| ... its median round                | 31          | 36          | 32          | 32          | 23            |
| Ever train a rider                  | 2           | 1           | 2           | 3           | 18            |
| ... its median round, before 21     | 29, 0       | 34, 0       | 40, 0       | 38, 0       | 24, 3         |
| Seats with a ride                   | 2           | 3           | 0           | 1           | 17            |
| Alive in round 40 (30)              | 27%         | 50%         | 22%         | 44%         | 79%           |
| Coins a turn, rounds 11-15: U, G, T | 3.1 3.6 1.6 | 2.8 4.3 3.7 | 2.3 4.5 2.0 | 3.3 4.2 2.4 | 5.2 5.9 5.0   |
| ... rounds 16-20                    | 4.2 3.2 3.0 | 6.2 4.2 4.9 | 4.7 2.9 3.1 | 5.8 3.0 2.8 | 8.8 7.9 9.8   |
| ... rounds 21-25                    | 4.7 3.5 4.4 | 9.4 4.3 7.3 | 3.9 4.7 5.4 | 4.7 3.4 4.6 | 13.8 7.3 12.9 |

(U, G, T: units, growth, technology. Medians are of the seats that got there. A
unit can also reach a seat without training: Mind Control, a captured Egg.)

- **What stands in the way is the order of technology and its price.** Every
  riding faction has its rider last or next to last in its unit order
  (`ARMY_RESEARCH_ROLES_V7`), and all but the first unit technology wait for
  units and growth (`kali.3`). Drill, Marksmanship, Fortification, Engineering
  and Metallurgy come before Scouting. The way is three technologies: 30 Coins
  with three cities, 36 with four, and the rider 8 to 11 more. For an ordinary
  seat that is 3.1 to 3.7 turns of all its income in rounds 11 to 15 and 1.8 to
  3.6 in rounds 16 to 20 (medians); for the strong seat 2.0 and 0.9.
- **City level and buildings do not matter; a seat's last city does.** The
  strong seat trains its first rider a round after the technology (medians).
  Of 45 more strong seats (below) ten had the technology and never a rider:
  all ten were down to one or two cities, where no rider was on offer at the
  start of most turns (no free center or slot), and bought Guards and
  Swordsmen. Of the 20 ordinary seats with the
  technology 8 trained one; a rider was on offer at the start of 43 of their
  turns without one and another unit or nothing was chosen; in 30 it was not.
- **The targets are there early.** A Knight at the strong Human front would have
  had 4.7 kills ready (mean of the best chain) in rounds 6 to 10, three or
  more in 78% of the turns, and 4.0 and 53% in rounds 11 to 15. For the ordinary
  seats: Humans 5.4 and 55% in rounds 11 to 15, Dinosaurs 2.9 and 33%, Goblins
  1.1 and 12%, Undead 1.1 and 0%. A Vampire's Feast and the Buggy's small blow
  seldom find a chain.
- **Is a Tyrannosaurus reachable?** Hardly. Three of 18 Dinosaur seats ever laid
  its Egg, in round 38 (median), and the Egg takes four turns; the median seat
  is dead or two rounds from the end by then.

Dealt, killed and taken for each Coin the unit cost, all seats, units made in
rounds 8 to 30 (ffa / user's setup):

| Unit       | Dealt       | Killed      | Taken       | Lost      |
| ---------- | ----------- | ----------- | ----------- | --------- |
| Fighter    | 0.94 / 0.81 | 0.83 / 0.73 | 0.98 / 0.96 | 90% / 88% |
| Guard      | 0.60 / 0.57 | 0.49 / 0.41 | 1.04 / 0.87 | 82% / 72% |
| Marksman   | 1.43 / 1.17 | 1.16 / 1.00 | 0.77 / 0.68 | 68% / 61% |
| Raider     | 0.66 / 0.53 | 0.71 / 0.59 | 1.03 / 0.89 | 92% / 81% |
| Swordsman  | 0.53 / 0.28 | 0.51 / 0.23 | 0.80 / 0.49 | 68% / 39% |
| Catapult   | 1.00 / 0.61 | 0.84 / 0.55 | 0.48 / 0.24 | 39% / 20% |
| Knight     | 0.83 / 0.71 | 0.78 / 0.70 | 0.87 / 0.65 | 84% / 61% |
| Captain    | 0.11 / 0.13 | 0.12 / 0.19 | 0.75 / 0.67 | 68% / 58% |
| Free giant | 0.65 / 0.57 | 0.52 / 0.40 | 0.70 / 0.42 | 50% / 25% |

The rider is worth its price now, about a Fighter's worth and no more: the
Marksman still pays best, and the way to it is dead weight until the rides
have paid for it. A rider makes 0.4 rides and 1.6 to 2.0 kills in its life;
one in three or four dies without a kill.

**The rule that was tried** (dropped). The rider's value is the largest crowd
at the front: visible hostile land units side by side, each of which one blow of
a rider kills at the HP it has, near an own center (6 tiles) or unit (4). With
three or more, and at least two units more than cities, the way to the rider
is the next technology, on the clock and before the turn's units and growth,
and a way begun is finished. A seat outmatched at home still trains first
(`am51`). With the technology in and no rider in the field, the first one is
trained before anything else, on a center it survives on, and its Coins are
kept if the next turn completes them.

| Variant, on the tuning seeds above                | Ordinary seats, score share | Strong Humans, score share |
| ------------------------------------------------- | --------------------------- | -------------------------- |
| Only if Coins and 5 turns' income pay the way     | -1.4 +-1.5 (24, stopped)    | **+5.2 +-2.5** (24)        |
| ... and a second rider for a crowd of six         | not played                  | as the first in 12 of 14   |
| Crowd of two, 7 turns' income                     | not played                  | 4.0 +-2.1 below the first  |
| Crowd of two, 2 turns' income                     | -0.8 +-2.0 (11, stopped)    | not played                 |
| Next in the order; on the clock if 3 turns pay    | -2.6 +-2.2 (16, stopped)    | as the first in 13 of 14   |
| **Only if Coins and 2 turns' income pay the way** | +0.3 +-0.3 (72)             | +2.7 +-1.9 (24)            |

The last one was fixed, its plan written down, and played on fresh seeds:

| `ai:bench` ffa, `--tested`, 60 pairs each | Score share    | City levels, round 20 | Income, round 20 |
| ----------------------------------------- | -------------- | --------------------- | ---------------- |
| Humans (seed 183000)                      | +0.4 +-1.1     | -0.33 +-0.16          | -0.78 +-0.39     |
| Goblins (184000)                          | -0.3 +-0.6     | -0.12 +-0.09          | -0.33 +-0.17     |
| Undead (185000)                           | -0.6 +-0.6     | -0.05 +-0.04          | -0.19 +-0.18     |
| Dinosaurs (186000)                        | +0.0 +-0.6     | -0.17 +-0.11          | -0.44 +-0.23     |
| **Pooled, 240 pairs**                     | **-0.1 +-0.4** | **-0.17 +-0.05**      | **-0.44 +-0.13** |

It was to be kept only with a pooled gain of two standard errors, so it is not
in the game. No guard bench and no think time was measured: the policy is that
of `7810a529`.

**The riders came, and earlier.** On the 72 ffa seeds above 20 seats instead of
8 trained one, in round 26 instead of 37 (medians), 4 before round 21 instead
of none; 1.8 kills a rider instead of 1.6, 29% dead without a kill instead of
31%. In the user's setup, 45 fresh matches a policy (seeds 191000 to 191044):

| Strong Human seat                          | `main`     | With the rule        |
| ------------------------------------------ | ---------- | -------------------- |
| Median round of the technology, all seats  | 22         | 16                   |
| Median round of the first rider, all seats | 25         | 17                   |
| Seats with a rider, before round 21        | 29, 5      | 38, 30               |
| Rides and kills a rider                    | 0.49, 2.25 | 0.62, 2.87           |
| Riders dead without a kill                 | 28%        | 21%                  |
| Score share after round 30                 | 30.1       | 36.2, **+6.1 +-2.7** |
| Cities                                     | 4.3        | 5.3, +1.0 +-0.5      |

**So early riders pay a rich seat and not a poor one.** They are paid with
growth, and an ordinary seat's rider follows the first step by five rounds
(median; two for the strong seat), by when the crowd that called for it has
probably moved (not counted). The seats a person plays against are the poor
ones: what keeps them from riding is an income of 11 to 14 in rounds 16 to 20.
Do not bring the rider forward again without more income by round 15. A rule
for rich seats only would be worth a bench of its own: in rounds 11 to 15 the
way could be paid in two turns on 2% to 14% of the ordinary seats' turns and
52% of the strong seat's.

## An enemy on an own center dies first (`pulp_wars-kali.6`)

An enemy that stands on a city center at the end of the owner's turn takes the
city at the start of its own. A Normal army seat now kills it before anything
else, whenever its hits can (item 2 of "Two games played by hand" below). Code:
`src/ai/v7-relief.ts` (the search and its numbers), `reliefPlanV7` in
`src/ai/v7.ts`.

**The rules.**

1. _When._ On every decision, only while a visible hostile unit stands on an
   own center. Every hit an own unit can make on it is read once with the
   public preview: from where it stands, after one Move (up to 8 tiles a unit),
   Mind Control, a bomb run, KABOOM!. A ride whose way leads over the center
   counts as the relief.
2. _The cheapest set_ of at most 9 hits that should kill it: the Coins lost to
   the answers, one Coin per unit used, 2 Coins back if the last blow puts its
   unit on the center. Hits without an answer come first, the unit that would
   suffer most strikes last, since a dead enemy does not answer. The Moves come
   before the hits, because Goblins beside the target and dinosaurs help the
   others.
3. _Played through before it is believed:_ the best 8 sets are run hit by hit
   with exact previews (answers, Shield, splash on own units, a heat ray at
   half power after its Move, a Zombie that rises on the center). The first
   that kills is the plan.
4. _Its next step ranks 4100_ and passes every refusal of the policy.
5. _A garrison stays_ in a city worth as much or more (its level, a capital one
   more) while another enemy is in reach of it and nobody can step in. A unit
   that captures a city this turn does that instead.
6. _Several besieged centers_ (up to three): every order is tried; the plan
   that frees the most wins, then the dearer one.

The plan has no memory. A unit that has made its Move costs a quarter Coin less
than one that has not, so the set begun stays the cheapest and is finished.
Where nothing kills, the old rules stand. Easy seats and missions have no
relief.

**Counted** in the user's setup (Pangea 16, four Harder AIs, the strong Human
seat) to round 30, 189 fresh matches a policy, seeds 150000 to 150188. "Could
be killed" is searched on the true state at the start of the seat's turn.

| Faction  | Could be killed: before, now | Left: before, now | Cities lost a match, all tested seats |
| -------- | ---------------------------- | ----------------- | ------------------------------------- |
| Candy    | 129, 123                     | 28, 4             | -1.02 +-0.28                          |
| Cult     | 187, 193                     | 74, 16            | -1.34 +-0.26                          |
| Dinosaur | 147, 124                     | 17, 1             | -0.37 +-0.24                          |
| Dwarf    | 151, 144                     | 18, 4             | -0.77 +-0.26                          |
| Goblin   | 150, 179                     | 30, 9             | -0.94 +-0.25                          |
| Ice Folk | 167, 187                     | 52, 23            | -0.78 +-0.26                          |
| Martian  | 146, 174                     | 27, 5             | -0.68 +-0.22                          |
| Undead   | 136, 106                     | 16, 0             | -0.93 +-0.25                          |
| **All**  | 1213, 1230                   | **262, 62**       | **7.13 to 6.28, -0.85 +-0.18**        |

(The last column counts the matches in which the faction plays.) Of the 262
left before, 217 cities fell at once; now 50. The tested seats' score share
rose by **+3.3 +-1.0** points, their cities by 0.14 +-0.05, seats alive by 2.7
+-1.3 points; the strong Human seat has 0.58 +-0.18 cities fewer. An own unit
stands on the center again at the end of 1,095 of 1,168 relieved turns.

Of the 62 still left: in about 24 a needed unit is a garrison that rule 5
holds; in 12 another besieged center was freed instead; in most of the other
24 the last hitter needs a tile on which another unit stands that would first
have to die or walk away, which the search does not see.

**Measured** against `de49c2ca` on fresh seeds; sizes and seeds were written
down before the first look and no run was extended. The benches guard against
harm; the counter above decides.

| Bench                | Matches, seeds from | Score share of the tested seats |
| -------------------- | ------------------- | ------------------------------- |
| `ffa --all-factions` | 160, 160000         | 49.5 to 51.0, +1.5 +-1.4        |
| `h2h`                | 96, 161000          | 48.8 (50 even), -1.2 +-2.8      |
| `coop`               | 72, 162000          | 66.0 to 66.6, +0.7 +-1.4        |
| `coop`, second run   | 72, 163000          | 61.6 to 63.1, +1.5 +-1.4        |

In `ffa` 3.5 +-1.8 points more of the tested seats live to the end and the
strong seat ends with 0.46 +-0.28 cities fewer, although it has fewer taken from
it (-0.17 +-0.10; retaken ones count). One row spoke against the relief: in the
first `coop` run the strong seat lost its first city 2.15 +-0.71 rounds later.
The guess that this only counts allies retaking what it had just taken was
wrong: for cities that were always its own it is +1.92 +-0.71 (but as many of them
fell, 1.76 and 1.75 a match). A second run on fresh seeds, planned for this
row, gave -0.25 +-0.82, and both together +0.95 +-0.54. So it is not shown, but
watch that row when the allies' attack is next touched.

The counter and the first three benches ran before two last checks were added
to rule 3 (what a KABOOM! does to own units, a dinosaur that grows by a kill).
They only turn down plans that would fail: 2 of 150 relief positions changed.
The final version was counted again on 126 other fresh matches (seeds 151000 to
151125): 156 of 776 left before, 41 of 899 now; 7.61 to 6.44 cities lost a match
(-1.17 +-0.26), score share +1.1 +-1.2.

**Tuned** on seeds 140000 to 140095 (96 matches; before: 127 of 641 left, 6.89
cities lost a match). The first full version left 26 and lost 6.04 cities.
More hits in a set, the help of Goblins and dinosaurs, no step into the water,
the half power of a moved heat ray and the splash on own units made plans that
hold (killable besiegers the seat saw and still left: 9 before, 1 after), but
no difference in cities lost beyond noise (6.04 to 6.20).

**Think time.** The relief takes 0.2% of the policy's time (eight `think`
matches). CPU time per AI turn, the `think` matches, three policies side by
side on the same seeds; every policy plays its own matches from there:

| Per AI turn          | Iteration 1 | `de49c2ca`  | Now         |
| -------------------- | ----------- | ----------- | ----------- |
| First 12: mean, p95  | 223, 853 ms | 210, 811 ms | 210, 941 ms |
| All 24: mean, p95    | 245, 1075   | 206, 850    | 200, 871    |
| Turns over 2 seconds | 69 of 3,618 | 33 of 3,296 | 28 of 3,478 |

Against iteration 1 that is -6% mean and +10% p95 on the first twelve, -18% and
-19% on all.

**One turn earlier (count only).** How did the enemy get onto the center? In
the same 189 matches of the old policy, by the garrison at the seat's last End
Turn. "Better unit near" is an own land unit outside any city whose Move
reached the center and whose HP times Defense is at least 1.5 times the
garrison's:

| Center at the end of the turn before            | Besiegers a match | Cities lost at once a match |
| ----------------------------------------------- | ----------------- | --------------------------- |
| Held, the garrison was killed, none better near | 9.5               | 5.5                         |
| Held, killed, a better unit near at turn start  | 2.2               | 0.9                         |
| Held, killed, a better unit near and still idle | 1.1               | 0.5                         |
| Empty                                           | 0.4               | 0.2                         |
| Already besieged                                | 1.2               | 0.8                         |

So an empty center is a small leak, and a weakly held one with a better unit
near is about as large as the one closed here (1.4 cities a match against 1.1).
It is an upper bound: the better unit may fall too, and it is missed where it
came from. Two garrisons in ten had at most half their HP left. _Proposal:_ at
the end of the turn, for a center with an enemy in reach, ask the public
preview whether the visible attackers can kill the garrison and whether they
could kill the other unit; where the answer differs and the garrison can step
off, swap them. Three in four of the garrisons killed were the best at hand,
often a basic unit of 6 to 10 HP: there only more or better units help.

**Dropped:** nothing was built for a besieger that cannot be killed. Blocking
does not help (the enemy is on the center already), and hits that prepare the
retaking already rank 1345.

**Tests:** `tests/unit/ruleset-v7-relief-ai.test.ts` (the four positions of the
hand games, the order of the hits, the plan without memory, a garrison that
stays, two besieged centers, no plan when nothing kills, Easy).

## Faster, with every decision the same (`pulp_wars-kali.8`)

The armies had grown and the think time with them. This pass changes no
choice: it makes the same questions cheaper.

**What was asked.** Over 7,073 decisions from round 10 on, the dear questions
(danger of a tile, combat preview, movement search, projected view) already
came once per decision and argument: 0 to 6% of the computed ones were
repeats. So there was little left to cache. What repeated were the small facts
under them: a unit's rule 8,400 times a decision, its combat facts 2,070, the
neighbours of a tile 770.

**What changed.** The profile of eight matches went from 269 to 207 seconds:

- _Movement._ A search extends a path by one step (`extendPlayerWalkV7`)
  instead of checking the whole path again.
- _Building places._ A graph with one changed tile takes every contribution
  farther than one tile from the graph it was made from
  (`EconomyGraphV7.changedFrom`); a placement is scored by that change and not
  by two totals of the whole board.
- _Replacement of a garrison._ One search without the defender answers for
  every Move that does not end where the replacement has to stop: 3.8 searches
  a decision became 1.0.
- _Keys._ Tile keys come from a table (`tileKeyV7`), a command's text is made
  once per command (`commandTextV7`), and the planner's key is compact.
- _Order._ Rare and cheap conditions first: is there a village beside the
  tile, does the unit stand on an own center, can the enemy reach the tile.
- _Loops._ Neighbours from a table per board size, the least item taken
  without sorting the queue, one index instead of a scan per unit.

**Same decisions.** The chosen command and every candidate's score were
compared with `d6e7c50f` on 126,210 decisions of 76 matches: 0 different. All
nine factions; Pangea, Dry Land, Continents and Lakes; Rivals, Cooperative,
six seats, Easy, ten missions, and rich seats of more than 40 units; 32,096 of
the decisions from round 30 on.

**Think time**, CPU time per AI turn, 24 `think` matches on the same seeds, the
three policies side by side with nothing else of ours running. This version
and `d6e7c50f` play the same turns; iteration 1 plays its own matches.

| Per AI turn          | Iteration 1 (`1c318052`) | `d6e7c50f`  | Now         |
| -------------------- | ------------------------ | ----------- | ----------- |
| Mean                 | 204 ms                   | 220 ms      | 162 ms      |
| p95                  | 876 ms                   | 919 ms      | 683 ms      |
| Slowest              | 12.8 s                   | 8.4 s       | 5.6 s       |
| Turns over 2 seconds | 52 of 3,618              | 54 of 3,296 | 22 of 3,296 |
| Units on average     | 10.1                     | 13.1        | 13.1        |

Against `d6e7c50f` that is **-27% mean and -26% p95**; against iteration 1
**-21% and -22%**. The comparison with iteration 1 hangs on the seeds, because
the matches differ: on the first twelve (those of `pulp_wars-kali.4`) it is
-9% and +3%, on the other twelve -30% and -33%. Take the first as the headroom.
The slowest turns are those of seats with 80 to 114 units, or of a Martian seat
with 40.

**What is left** is flat: no function has more than 4% of the time itself.
Scoring takes 27%, `isPolicyCandidate` 22%, the tactical plan 10%, the building
planner 9%, the list of commands 11%. Another large gain needs fewer
candidates or fewer decisions a turn, and that changes the play.

**Tests:** `tests/unit/ai-shared-work-kali8.test.ts` (the shared graph and the
step-by-step search against the plain ones).

## The AI's Knights ride (`pulp_wars-kali.4`)

A unit with Overrun attacks again after every kill it advances from, without a
limit. The AI's own Knights made a seventh of the kills they had ready (item 1
of the next section). Now a Normal army seat plans the ride before anything
else and plays it to its end. Code: `src/ai/v7-ride.ts` (the search and its
numbers) and `ridePlanV7` in `src/ai/v7.ts`.

**Who rides.** Overrun belongs to the `KNIGHT` role of three factions: the
Human Knight (9 Coins), the Goblin Scrap Buggy (8) and the Dinosaur T-Rex (11).
The Undead Vampire's Feast gives one more attack after its first kill, so its
ride is two kills long. No other faction has a unit that attacks again.

**The rules.**

1. _The plan._ On every decision, for every own unit of these on land that can
   still attack: its kills on offer from where it stands and from each Move
   beside an enemy, then kill after kill, each read once per tile with the
   public preview (`queryCombatPreviewV7`). The search takes the kill with the
   fewest kills after it first, which finds a long way through a crowd early
   (300 tiles a start, 2,400 a rider). A blast (Scrap Buggy victims, bombs)
   counts what it kills on both sides and what it costs the rider. A dead Idol
   Bearer no longer holds the rider in awe.
2. _From two kills_ (`RIDE_KILLS_V7`), if the ride is worth its risk: where
   the rider would end in lethal reach, 65% of its price is taken off the
   Coins it kills. So a Knight dies for ten kills, not for two cheap ones.
3. _First of all hits._ The next step ranks 1292: above every ordinary hit
   (1240, 1280) and just above a step onto a center (1290), below the relief
   of an own center and the blow that empties a hostile one (1343 and up). So
   the ride is done before other units can take its links; no rule has to hold
   them back.
4. _An opening hit._ Where an enemy the rider cannot kill bars the way, one hit
   of another unit that makes it killable comes first (1293), if the ride gains
   2 Coins or more by it. The three most promising are tried.
5. _The garrison rides_ when no living enemy threatens its center after the
   ride, when the city can train another unit, when another unit can step in,
   or when the ride kills 20 Coins or more. Otherwise it stays.

The plan has no memory: each decision searches the new view. It goes on the
same way because a kill leaves the rest of the ride on offer, and it grows when
an enemy steps out of the dark. Easy seats and missions do not ride.

**Counted** (kills ready are searched on the true state, so some are unseen).
The user's setup, seat 0 Human with a head start, to round 30, 96 fresh
matches, seeds 110000 to 110095, no command refused:

| Knight turns with three or more kills ready | before | now  |
| ------------------------------------------- | ------ | ---- |
| Turns                                       | 261    | 227  |
| Kills ready, mean                           | 8.10   | 6.48 |
| Kills made, mean                            | 1.18   | 3.59 |
| Coins killed, mean                          | 4.6    | 13.3 |
| No kill made, turns                         | 141    | 68   |
| Three or more made, turns                   | 48     | 114  |
| Dead before the next round, turns           | 41     | 36   |

Two Knights often have the same crowd ready, so by the seat's turn the ride is
nearly whole: the longest ride 6.99 on average, 6.30 kills made by all its
Knights (before: 8.71 and 2.31). The Human seat's score share rose from 26.2%
to 28.9% (**+2.8 +-0.6**), its cities by 0.22 +-0.09.

The four factions with riders in one match, no head start, four maps, 48 fresh
matches, seeds 111000 to 111047 (turns with three or more kills ready, for the
Vampire two):

| Rider       | Turns before, now | Ready, mean | Made before | Made now |
| ----------- | ----------------- | ----------- | ----------- | -------- |
| Knight      | 60, 56            | 9.1, 6.5    | 1.07        | 3.09     |
| Scrap Buggy | 13, 10            | 5.0, 3.4    | 1.46        | 2.90     |
| Vampire     | 47, 41            | 2.0, 2.0    | 0.45        | 1.37     |
| T-Rex       | 0, 0              | -           | -           | -        |

**Measured** against `e2a1c6db` on fresh seeds; the sizes were written down
before the first look and no run was extended.

| Bench                   | Matches, seeds from | Score share of the tested seats |
| ----------------------- | ------------------- | ------------------------------- |
| `ffa --tested ORIGINAL` | 120, 112000         | 11.0 to 11.8, **+0.74 +-0.29**  |
| `h2h --tested ORIGINAL` | 96, 113000          | 51.2 (50 even), +1.22 +-0.51    |
| `ffa --tested GOBLIN`   | 48, 114000          | 11.7 to 11.4, -0.30 +-0.25      |
| `h2h --tested GOBLIN`   | 48, 116000          | 49.97, -0.03 +-0.03             |
| `h2h --tested UNDEAD`   | 48, 116500          | 49.8, -0.20 +-0.60              |
| `ffa --all-factions`    | 96, 117000          | 46.1 to 45.9, -0.26 +-0.21      |
| `coop`                  | 48, 118000          | 64.0 to 64.0, +0.03 +-0.07      |

The error of `h2h` is by seed (each is played twice, seats swapped). The report
first printed it by match, +-3.16, as if the two were independent; the same
matches were played again for the right one. `ffa` with an Undead
or Dinosaur tested seat was not run, for lack of time.

**Tuned** on seeds 100000 to 100047 and 101000 to 101047, 48 matches each, the
strong Human seat's score share against the frozen policy: from three kills
+2.9 +-0.7, from two +3.9 +-0.9, from one +4.1 +-0.8. The three do not differ
by more than noise; two leaves single kills to the old rules. The Vampire made 0.69 of 2 kills ready before and 1.36 after (26 and 14
turns).

**Think time.** The search took 0.2% of a profile of three `think` matches (a
decision with a rider on the board costs about 6% more). It was paid for by the Moon
Gun errand (`planCuriosityErrandsV7`): it asked the danger of every landing for
every unit, 17% of the policy's time in the `think` matches. It now asks it
only for landings that save enough turns, the nearest to the goal first. The
commands and all scores are the same on 5,961 decisions of three matches, for
11% less time. The Overrun lookahead no longer previews enemies out of range.
In the full `think` run (12 matches a policy, side by side, CPU time, nothing
else running) a turn takes 238 ms on average and 955 ms at p95, 9% and 15%
less than `e2a1c6db` (262 and 1,122). Against iteration 1 (`1c318052`: 198 and 740) that is **+21% and +29%, over the limit of 20%**; `e2a1c6db` stands at
+32% and +52% in this session, not at the +12% and +4% measured before. The
seats now field 13.4 units on average, against 9.5; for the same number of units a
turn is no slower than in iteration 1 (20 to 29 units: 434 ms and 856).

**Still open.** Riders come late or never. In the 96 matches the Human seat,
with its head start, had a Knight in 60, first in round 24 (median) and before
round 20 in 4; seats without a head start had a Knight, a Scrap Buggy or a
Vampire in a quarter or less of the matches, and a T-Rex in none. That is why
the even benches above gain little. The careful player of `pulp_wars-kali.1`
had one in round 15. The next step is to ask what a Knight would kill now
(the virtual Knight of that section) when choosing technology and units.

## Two games played by hand: why a person wins (`pulp_wars-kali.1`)

Every bench so far has an AI as the strong player. Here a careful player (an
agent) played Humans by hand in the text mode against four Harder AIs (Rivals,
Pangea 16x16, `7r156`, policy `663a9b36`), and each game was replayed with the
full state. Diagnosis only: no rule changed.

**The games.**

- **Game 1** (seed 90003; Ice Folk seat 1, Dwarfs 2, Dinosaurs 3, Candy 4):
  won, decided in round 16, stopped in 19. Rounds 9 to 14 were hard: a front
  against the Dinosaurs and one against Candy, who together had 26 units to
  the player's 15 and three times the income (34 to 12). Then the first
  Knight, 9 Coins, killed ten Candy units in one turn. The Dinosaur capital
  fell in round 17, a Candy city in 18 and the old Ice Folk capital, by then
  Candy's, in 19.
- **Game 2** (seed 90011; Undead 1, Goblins 2, Martians 3, Dinosaurs 4): lost,
  decided in round 19. A cramped start (one city until round 9, no Knight);
  the Undead removed the Goblins in round 7 and stood at 29 units and income
  30 to the player's 7 and 7. Even so 13 to 26 Undead units needed nine rounds
  to take one city.

So the AI is no pushover to round 14, and it does punish a bad start. What
decided game 1 was neither economy nor numbers but one kill chain.

**Seats by round band** (end of the band; "lost/killed" in Coins of units over
the band):

| Game 1        | Rounds        | Income | City levels     | Units of slots | Kinds                                           | Coins left | Techs | Lost/killed |
| ------------- | ------------- | ------ | --------------- | -------------- | ----------------------------------------------- | ---------- | ----- | ----------- |
| Player        | 1-5           | 5      | 2,2             | 6 of 6         | Fighter 4, Raider 2                             | 2.4        | 2     | 2/2         |
|               | 6-10          | 9      | 2,2,2,1,1       | 10 of 13       | Fighter 8, Raider 2                             | 2.4        | 4     | 8/16        |
|               | 11-15         | 12     | 2,2,2,2,2,1     | 15 of 17       | Fighter 9, Raider 5, Knight 1                   | 2.2        | 5     | 10/24       |
|               | 16-19 (to 18) | 24     | 3,4,3,3,3,2,2,1 | 18 of 29       | Raider 9, Fighter 5, Knight 4                   | 2.7        | 5     | 8/49        |
| Ice Folk (1)  | 1-5           | 6      | 3,1,1           | 4 of 8         | Yeti 3, Sled 1                                  | 1.6        | 3     | 2/0         |
|               | 6-10          | 4      | 3               | 3 of 4         | Yeti 3                                          | 1.2        | 4     | 14/7        |
|               | 11-15 (to 12) | 0      | 3               | 1 of 4         | Yeti 1                                          | 5.0        | 4     | 6/0         |
| Dwarfs (2)    | 1-5           | 4      | 3               | 4 of 4         | Hammerer 3, Gyrocopter 1                        | 1.4        | 3     | 4/2         |
|               | 6-10          | 4      | 3               | 4 of 4         | Hammerer 3, Gyrocopter 1                        | 1.6        | 5     | 4/6         |
|               | 11-15         | 4      | 3               | 4 of 4         | Hammerer 2, Steam Mole 2                        | 3.2        | 8     | 6/8         |
|               | 16-19 (to 18) | 6      | 3               | 4 of 4         | Steam Mole 3, Hammerer 1                        | 1.3        | 9     | 19/6        |
| Dinosaurs (3) | 1-5           | 6      | 3,2             | 6 of 7         | Caveman 5, Raptor 1                             | 0.8        | 2     | 4/2         |
|               | 6-10          | 10     | 3,4,1           | 5 of 11        | Caveman 5                                       | 0.8        | 3     | 12/6        |
|               | 11-15         | 16     | 4,4,4           | 10 of 15       | Caveman 9, Raptor 1                             | 0.6        | 4     | 12/2        |
|               | 16-19         | 15     | 4,4,4           | 12 of 18       | Caveman 11, Raptor 1                            | 3.0        | 5     | 18/23       |
| Candy (4)     | 1-5           | 4      | 3               | 4 of 4         | Toffee Trooper 3, Donut Racer 1                 | 2.0        | 4     | 0/6         |
|               | 6-10          | 8      | 3,2,2           | 10 of 10       | Toffee Trooper 6, Donut Racer 4                 | 1.0        | 4     | 3/6         |
|               | 11-15         | 18     | 4,3,3,3         | 16 of 17       | Toffee Trooper 9, Donut Racer 5, Confectioner 2 | 2.8        | 6     | 20/20       |
|               | 16-19 (to 18) | 10     | 4,3,3           | 8 of 13        | Toffee Trooper 5, Donut Racer 2, Confectioner 1 | 3.7        | 7     | 37/4        |

| Game 2        | Rounds        | Income | City levels | Units of slots | Kinds                                           | Coins left | Techs | Lost/killed |
| ------------- | ------------- | ------ | ----------- | -------------- | ----------------------------------------------- | ---------- | ----- | ----------- |
| Player        | 1-5           | 3      | 2           | 3 of 3         | Fighter 3                                       | 2.4        | 2     | 2/2         |
|               | 6-10          | 7      | 3,2,1       | 5 of 9         | Fighter 4, Raider 1                             | 2.0        | 3     | 4/3         |
|               | 11-15         | 9      | 3,2,3       | 11 of 11       | Fighter 10, Raider 1                            | 1.0        | 4     | 18/21       |
|               | 16-19 (to 18) | 7      | 3,3,3       | 10 of 12       | Fighter 8, Raider 2                             | 4.0        | 5     | 16/19       |
| Undead (1)    | 1-5           | 8      | 3,2,2       | 6 of 10        | Skeleton 5, Ghoul 1                             | 0.6        | 2     | 0/1         |
|               | 6-10          | 20     | 4,4,3,3,2   | 14 of 21       | Skeleton 11, Ghoul 3                            | 1.4        | 3     | 6/17        |
|               | 11-15         | 23     | 4,5,3,3,4   | 18 of 24       | Zombie 9, Skeleton 8, Abomination 1             | 2.0        | 6     | 35/18       |
|               | 16-19         | 30     | 5,5,4,3,4,4 | 29 of 31       | Zombie 14, Skeleton 6, Banshee 5, Abomination 2 | 3.8        | 7     | 17/10       |
| Goblins (2)   | 1-5           | 3      | 2           | 4 of 4         | Goblin 2, Bomb Chucker 2                        | 0.6        | 4     | 3/2         |
|               | 6-10 (to 6)   | 0      | 2           | 2 of 4         | Bomb Chucker 2                                  | 0.0        | 4     | 7/0         |
| Martians (3)  | 1-5           | 5      | 3,1         | 5 of 6         | Grunt 4, Saucer 1                               | 1.4        | 2     | 0/0         |
|               | 6-10          | 4      | 3,2         | 4 of 7         | Grunt 4                                         | 4.0        | 3     | 13/14       |
|               | 11-15         | 6      | 4           | 7 of 5         | Grunt 5, Shield Projector 2                     | 1.2        | 5     | 3/18        |
|               | 16-19         | 0      | 4           | 1 of 5         | Shield Projector 1                              | 0.0        | 7     | 19/12       |
| Dinosaurs (4) | 1-5           | 6      | 3,2         | 6 of 7         | Caveman 5, Raptor 1                             | 2.4        | 2     | 0/0         |
|               | 6-10          | 9      | 3,3,2       | 9 of 14        | Caveman 8, Raptor 1                             | 1.4        | 4     | 22/16       |
|               | 11-15         | 12     | 3,3,2,3     | 12 of 19       | Caveman 8, Ankylosaurus 3, Raptor 1             | 0.2        | 4     | 18/17       |
|               | 16-19         | 14     | 4,3,2,3     | 20 of 20       | Caveman 12, Ankylosaurus 7, Raptor 1            | 0.2        | 5     | 8/19        |

First attack on the player: game 1 Dinosaurs round 2, Ice Folk 6, Candy 10,
Dwarfs never; game 2 Goblins round 2, Martians 5, Undead 8, Dinosaurs 19.

**Who fought whom** (hits, Coins killed): in game 1 the AIs hit each other 50
times and the player 31 times (Dinosaurs on Dwarfs 16 for 23 and back 16 for
20, Candy on Ice Folk 9 for 12, Dinosaurs on the player 13 for 10, Candy on
the player 13 for 14). In game 2 they hit each other 92 times and the player
42 times (Martians and Dinosaurs 42, Dinosaurs and Undead 48).

**How the hits were spent.** 92% of the player's hits went on units that died
the same turn, in both games; the AI seats' 25% to 96%, mostly 50% to 75%.
The player dealt 311 for 48 taken (152 for 64 in game 2). Holding back is not
the difference: 52% of the AI units that could reach an enemy attacked, 59%
of the player's.

### What was expected and did not come

**Counts** below are over 96 matches in the user's setup (seeds 91000 to
91095, to round 30; seat 0 Human with 25 Coins in round 10 and 5 a turn after,
the other factions in turn; no command refused).

**1. The AI's own Knights do not ride (the habit behind `kali.4`).** The
player's Knights killed ten units in one turn. The AI's Human seat had 1,003
Knight turns, 553 with a kill ready and 271 with three or more (7.9 on
average); it used 38% of the former and made 1.1 kills on average in the
latter, three or more in 53. Three causes, from the 259 turns traced:

- A third (83) refused because the Knight stands on an own center:
  `armyGarrisonHoldsV7` (`v7.ts:7605`, refused at 15021) or the sole defender
  (15014). Seed 91048, round 22, unit 250 at (1,8): 18 kills ready, none made.
- More than half (142) were allowed, but ranked 1175 (`v7.ts:19165`), below any
  hit on a threatening unit (1240). Other units kill the first link, and the
  ride is gone. Seed 91007, round 26, unit 270: a ride of 10 kills worth 45
  Coins on offer; the Knight ended with one hit on a Steam Tank.
- The lookahead is two attacks (`bestKnightOverrunSequenceSteps`,
  `v7.ts:29462`), so a ride of ten is worth no more than one of two.

_What it is worth:_ the same 96 matches with one change, the strong seat plays
its longest ride first when it has two or more kills ready: its score share
goes from 26.4% to 30.2% (**+3.8 +-0.7**), it survives 72.9% instead of 68.8%,
owns 4.3 cities instead of 3.9. (The ride was searched on the true state, so a
few links were units it could not see.)

_Proposal._ A ride plan at the start of the turn, for units with Overrun: a
bounded search (Move, then kills only, depth 8, the best 30 branches) over
`projectKnightOverrunAttack`. From three kills, or kills worth more Coins than
the Knight, its next step ranks above every other hit (1290, below the relief
of an own center, 1345), other units leave its links alone, and the garrison
rules do not hold it when its city can train or another unit can step in
(killing a neighbour empties the center). The search is needed only when a
kill is on offer, so think time should hold. Count: Knight turns with three or
more kills ready and kills made in them.

**2. A besieger that could be killed stays on the center.** In the two games
an AI had 12 besiegers it could kill and left 5; each city was lost at the next
turn, two of them capitals. In the matches: 643 killable, 128 left (20%), 116
of those cities lost at once (mean level 3.1), 18% of all cities lost, 1.2 a
match. Left most by the Cult (41 of 114), the Ice Folk (20 of 67) and the
Dwarfs (19 of 84).

| Position (seat's own turn)                   | Chosen                                             | Better, checked in the engine                        |
| -------------------------------------------- | -------------------------------------------------- | ---------------------------------------------------- |
| Game 1, round 17, seat 3, capital at level 4 | Caveman hits the Fighter for 4, Raptor leaves it 1 | Raptor Move to (7,11) and charge, then the Caveman   |
| Game 1, round 7, seat 1, city at (6,4)       | Sled shoots a Fighter 3 tiles off                  | Sled Move to (7,3) and hit the Trooper of 3 HP: dies |
| Game 2, round 6, seat 2, last Goblin capital | A hunter throws at a Fighter; eliminated           | Both planned hunters on the Ghoul                    |
| Game 2, round 10, seat 3, Umbrook            | One of three Grunts hits, two shoot Dinosaurs      | All three hits: the Fighter dies                     |

Rules: a hit on such a unit ranks 1345 (`armyAttackValueV7`, `v7.ts:13124`),
but the approach Move of its killer 1171 (`huntMoveValueV7`, 21458), below
every hit elsewhere (1240, 1280); and `armyHuntTargetsV7` (9067) sorts targets
by wounds, value and id, so its killers are given to another. In 59 cases
traced, 16 had a killer spent on another unit; most of the rest had a step
refused outright: the sole defender of another city (15014), a hit of low
value (15214), a cultist that does not brawl (15106).

_Tried in a scratch copy:_ the besieger first in the hunt list and the
approach at 1346. Killable ones left fall from 128 to 98, cities lost by 0.22
+-0.18 a match, score share +0.7 +-1.3: right in three of five positions, not
measurable in the score. The refusals must go too.

_Proposal._ A relief plan before every other hunt: for each hostile unit on an
own center, the set of steps that kills it (Moves and hits, the order chosen
by the preview). All its steps rank above 1345 and skip the refusals at 15014,
15021, 15106 and 15214 unless the unit leaves a city of the same level or
higher with an enemy in reach. If no set kills it, today's rules stand. Count:
besiegers killable at the start of the turn and alive at its end.

**3. Units stand in the ride and are trained into it.** Rounds 16 to 19 of
game 1 had 10, 6, 7 and 8 kills ready for the player's Knights at the start of
the player's turn, nearly all Candy, although the Knight stood in sight in
Candy's land from the end of round 16. The player killed 15 Candy units (37
Coins) in rounds 16 to 18 and took a city of theirs in 18 and one in 19. In
the matches one Knight put where the strong seat's front unit stands would
find 4.7 kills in rounds 10 to 14 and 5.8 in 16 to 20; three or more in 7
cases of 10.

- Seat 4, round 16: with the Knight at (6,3) in sight it trains Troopers beside
  it in three cities (`TRAIN` 1260); the unit choice does not look at the ride.
- The rules know rides (`armyChainSpacingV7`, `v7.ts:11305`), but count only
  neighbours of a tile inside the Knight's own reach, 8 strategic points each,
  so only among Moves of equal priority; and the danger of a tile
  (`computeVisibleImmediateDamage`, 30848) counts one attack a unit, so the
  second link and all after it see no danger.

_Tried in a scratch copy:_ the spacing rule counting the whole connected crowd
instead of the neighbours, for every unit of 12 HP or less. Against a strong
seat that plays its rides: score share +0.3 +-0.4, tested seats alive -2.1
+-0.9, and the kills ready for a virtual Knight are the same to the second
digit in rounds 10 to 20. The crowd stands before a Knight is in sight (in
round 15 of game 1 it was hidden from Candy), and a tie-break moves nobody.
Nor could Candy answer: at none of its turns in rounds 16 to 18 could it kill
a Knight in sight, its army being dead.

_Proposal._ The least certain of the three; do it last. The rule must not wait
for the Knight: a hostile neighbour's faction is public, so against Humans,
Goblins and Dinosaurs within reach of the front a seat keeps the crowd broken
(at most three 10-HP units in a connected group outside its cities) or anchors
it with a unit that a Knight's hit does not kill, which ends the ride. It has to
work as a filter or in the choice of the unit to train, not as strategic
points. Before writing it, count how often a Move of equal progress into a
smaller group is on offer at all. Count: kills ready for a virtual Knight.

**Seen as well.** A dug-in Hammerer with an enemy within three tiles never
walks (`dwarfMoveValueV7`, `v7.ts:28207`): in game 1 one stood at (2,10) in
rounds 8 to 13, three tiles from a free village that was its job, and the
Dwarfs had one city all game. But letting such a unit walk to its village or
target when it survives the step made the Dwarfs no better (their score share
-1.4 +-1.2 in 48 matches), so leave the rule. In game 2 six Undead units three
tiles from the player's capital had a Dinosaur city eight steps off as target,
while an empty city of the player lay two tiles away; splitting over the
nearer cities is in the playbook's dropped list. Of the free villages known
within two tiles of an own unit, 226 of 329 were taken and 24 stayed free for
three rounds or more, so idle villages are not a common fault.

### `kali.4`: Knights, heavies and Guards

Right for Knights, and the cause is handling, not price: played out, one
Knight pays for itself several times over (item 1). It should be the first
fix. For heavies and Guards the games say little: no AI seat fielded a Knight
or a Tyrannosaurus, the first Abomination came after round 10, and the armies
were mostly basic units. The Undead's Zombies did lag (unit 157 needed six
rounds for three tiles, held by the rule that a Zombie moves in company,
refused at 15065).

### Does `ai:bench` measure the right thing?

Only partly. Its strong seat is this AI, which makes a seventh of the kills
where its Knights have three or more ready, so a seat that stops standing in
rides gains nothing there, and 96 matches cannot see item 2 in the score
either.

- Item 1 shows in `h2h` and in `ffa` with `--all-factions` (a tested Human
  seat), but in every ninth seat only: run Humans as the tested faction.
- Item 2 needs its counter (killable, left, city lost), not the winner.
- Item 3 needs a strong seat that rides: an option of `ffa`
  (`--strong-rides`) for a Human strong seat that plays its longest ride
  before its policy, as in the matches above; and the virtual-Knight counter.
  Once item 1 is in the policy the frozen strong seat does it by itself.

## Units before technology (`pulp_wars-kali.3`)

City levels first (`pulp_wars-e7wu`, below) made the seats richer and left the
army's technology for later. This pass counted what that costs in the field
and what each unit earns, before touching a rule.

**Counts** (54 free-for-all matches, seeds 70000 to 70053, all nine factions,
three tested seats against one strong seat with a head start, to round 40;
`main` (`15f48f8d`) against `9c7be042` on the same seeds, the latter to round
30; no command was refused in either):

| Tested seats                                        | `9c7be042`          | `main`                      |
| --------------------------------------------------- | ------------------- | --------------------------- |
| Median round of the first unit technology           | 8                   | 14                          |
| ... of the second and the third                     | 14, 22              | 19, 23                      |
| Basic units among those trained, rounds 6-10, 11-15 | 68%, 49%            | 92%, 86%                    |
| ... rounds 16-20, 21-30, 31-40                      | 45%, 36%, -         | 54%, 32%, 14%               |
| Basic units among those alive, round 10, 15, 20, 30 | 70%, 50%, 40%, 30%  | 77%, 71%, 56%, 27%          |
| Income, rounds 6-10, 11-15, 16-20, 21-30, 31-40     | 6.0, 7.7, 9.9, 14.8 | 6.9, 10.4, 14.3, 19.6, 26.9 |
| Coins left at the end of a turn, same bands         | 2.0, 2.0, 2.0, 3.4  | 1.5, 1.6, 2.1, 6.8, 36.4    |
| Units and unit slots, rounds 16-20                  | 10.5 of 11.4        | 12.3 of 14.9                |
| Value killed for each Coin of units lost            | 0.80                | 0.82                        |
| Tested seats' score share after round 30            | 46.7%               | 51.6% (+5.0 +-2.3)          |

- **The army is basic for longer, and does not fight worse for it.** Value
  killed for value lost is the same, and the seats are ahead.
- **By faction**, first unit technology and basic share of the units trained
  in rounds 11 to 15: Humans round 15 and 92%, Undead 17 and 89%, Goblins 11
  and 73%, Martians 17 and 96%, Dinosaurs 13 and 81%, Ice Folk 15 and 93%,
  Dwarfs 15 and 93%, Candy People 12 and 82%, Cult 14 and 77%. It was round 5
  to 11 and 28% to 67%.
- **Rich seats hoard.** Coins left in rounds 31 to 40: Cult 165 (37 in rounds
  21 to 30), Ice Folk 44, Dwarfs 35, Martians 33. A seat with every unit of
  its order unlocked had no next technology, and at war every other one was
  refused while a city could train or some growth, at any price, was on
  offer. Such seats trained one Fighter a turn on 150 to 476 Coins.

**Do better units win more here?** Damage dealt, in Coins of the units hit,
for each Coin the unit cost (units of the tested seats made in rounds 8 to
30 on `main`):

| Unit           | Dealt a Coin | Taken a Coin | Lost | Units |
| -------------- | ------------ | ------------ | ---- | ----- |
| Fighter        | 1.03         | 1.06         | 94%  | 2459  |
| Marksman       | **1.49**     | 0.97         | 87%  | 433   |
| Catapult       | 0.99         | 0.83         | 75%  | 140   |
| Knight         | 0.89         | 0.88         | 81%  | 44    |
| Raider         | 0.65         | 1.08         | 93%  | 565   |
| Guard          | 0.57         | 1.13         | 94%  | 686   |
| Swordsman      | **0.53**     | 0.99         | 88%  | 123   |
| Captain        | 0.09         | 0.85         | 77%  | 197   |
| Giant (reward) | 1.29         | 0.92         | 70%  | 206   |

The roles are named after the Human units; every faction's are counted. In
the AI's hands only the ranged unit beats the basic one Coin for Coin; the
siege unit comes level, and the heavy one deals half. A dear unit pays by the
unit _slot_, and the slots are rarely full: 28% of the turns in rounds 6 to
10, 21% in rounds 21 to 30, 10% after that. That is why "heavy units'
technology first" gained nothing (iteration 1), and why neither way tried
here to hurry the technology gained anything.

**The rules** (a Normal army seat outside a mission, aggression rules on, not
crossing water; `armyProductionRulesV7`):

| Rule                                 | Where                                                                                      | What it does                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------------ | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| N, one unit technology on the clock  | `armyUnitTechnologiesV7`, `armyOutmatchedDefersResearchV7`, `ARMY_CLOCKED_TECHNOLOGIES_V7` | the first technology that unlocks a unit of the faction's order is bought on the research clock, with Coins kept for it. Every later one waits for the units and the growth of the turn, as it already did for a seat outmatched at home or with an ally. Growth technology, the answer to a unit in sight and the Undead cure keep their place |
| V, spare Coins buy technology at war | `armySpareCoinsBuyV7`                                                                      | at war any technology is allowed that leaves every city that can train the price of its dearest unit (of the basic one where the garrison has yet to step aside)                                                                                                                                                                                |

City levels stay first (`pulp_wars-e7wu`).

**Results** on fresh seeds against frozen `main` (`15f48f8d`), free-for-all
with a head start (three tested seats against one strong seat, all nine
factions, four maps, to round 40), paired by seed, difference +- one standard
error. The rules were fixed before these matches were played. The first 156
pairs (seeds 80000 to 80155) gave a score share of +2.24 +-1.12, **1.99**
standard errors, just short of the 2 asked for. Before going on, one
extension to 240 pairs (to seed 80239) and a stricter bar of 2.2 on all of
them together, for the second look, were written down. All 240 gave **2.76**
(the 84 new ones alone +2.70 +-1.36):

| Measure                               | All maps (240)                | Dry Land (60) | Pangea (60)  | Continents (60) | Lakes (60)   |
| ------------------------------------- | ----------------------------- | ------------- | ------------ | --------------- | ------------ |
| Tested seats' score share, %          | 51.4 to 53.8 (**+2.4 +-0.9**) | 0.0 +-1.8     | +1.5 +-1.6   | +5.9 +-1.8      | +2.2 +-1.6   |
| Tested seats alive at the end, %      | 46.3 to 45.3 (-1.0 +-1.4)     | -5.6 +-2.8    | -1.1 +-3.3   | +5.0 +-2.5      | -2.2 +-2.2   |
| Cities a tested seat, end             | 2.28 to 2.36 (+0.08 +-0.06)   | -0.09 +-0.13  | +0.03 +-0.12 | +0.26 +-0.08    | +0.12 +-0.10 |
| Income a tested seat, round 20        | 14.0 to 15.0 (+1.07 +-0.13)   | +1.6 +-0.3    | +1.2 +-0.3   | +0.4 +-0.1      | +1.2 +-0.3   |
| Units a tested seat, round 20         | 11.3 to 11.7 (+0.45 +-0.08)   |               |              |                 |              |
| Technologies by round 20, by round 30 | -0.35 +-0.04, +0.28 +-0.08    |               |              |                 |              |
| Coins left, round 32                  | 8.5 to 3.0 (-5.5 +-1.2)       |               |              |                 |              |

It is a small gain, and it is score, not life: **the seats do not survive more
often**, and on Dry Land they may die a little sooner (one of many subsets,
2.0 standard errors). Continents carries most of it. By faction, share a
seat: Martians +3.0 +-1.3, Dwarfs +2.8 +-1.2, Cult +1.9 +-0.9, Ice Folk +1.4
+-1.1; Undead, Goblins and Dinosaurs level; Humans -1.1 +-1.1 and Candy
People -1.0 +-0.7. The gain sits with the factions that hoarded.

Against `9c7be042`, the policy before `pulp_wars-e7wu`, on the first 156 of
these seeds: score share 41.8% to 52.0% (**+10.1 +-2.0**; `main` +7.9 +-2.0),
cities +0.51 +-0.14, income in round 20 +5.1 +-0.4, seats alive +3.4 +-2.5.

On even terms (`h2h`, 64 fresh matches, seeds 84000 on) nothing changed:
-0.8 +-3.2 over an even split. Three allies against one strong seat (`coop`,
48 fresh pairs, seeds 82000 on): player eliminated 29.2% to
33.3% (+4.2 +-2.9), score share +0.2 +-1.3; those seats already put units before technology, so only V
applies to them.

**Think time** (CPU time of the policy per AI turn, 12 matches to round 30,
seeds 86000 to 86011, the three policies side by side on a quiet machine):
mean 106.0 ms for iteration 1 (`1c318052`), 113.7 for `main` (+7.3%), 118.5
for this one (**+11.8%**); p95 448, 448 and 466 (**+4.0%**). Per own unit it is
as fast as `main` (13.4 ms) and faster than iteration 1 (14.9): the seats
field more units. No cheap speed-up was found: in a profile the policy is 59%
of a match, the reducer 21% and the view 11%, with nothing that stands out.

The candidate had no command refused in any scenario. `main` had three in two
of the 240 matches (seeds 80067 and 80139, Lakes): a Dwarf Bomb Run was offered
a landing tile that a unit hidden in the fog forbids. That is a fault of the
query, not of a policy, and not of 7r156.

**While tuning** (seeds 70000 to 70053, paired with `main`, score share at
the end):

| Rules                                                           | Pairs | Score share |
| --------------------------------------------------------------- | ----- | ----------- |
| Army technology due by the round, one more every 4, Coins kept  | 11    | +0.1 +-5.2  |
| Army technology due once 80% of the unit slots are full         | 11    | -6.3 +-3.2  |
| Coins kept for a dear unit once 75% of the slots are full       | 10    | no change   |
| V alone                                                         | 30    | +1.1 +-1.7  |
| V, Marksmanship first for four more factions, more ranged units | 16    | +4.1 +-1.8  |
| ... V alone on the same 16                                      | 16    | +3.8 +-2.8  |
| V and N                                                         | 30    | +3.5 +-2.3  |
| V and no unit technology on the clock at all                    | 30    | +1.9 +-3.2  |
| V and N, rich seats excepted from N                             | 26    | +0.8 +-2.4  |
| ... V and N on the same 26                                      | 26    | +4.4 +-2.5  |

After tuning V was made to count the cities whose garrison has yet to step
aside; without that a seat with 9 Coins and three cities bought Hunting and
trained once instead of three times.

**What is left.** A rich seat still stands on Coins late (12.5 left in round
38, 19.2 before). In the turn traced (a Cult seat, seed 70008, round 35, 209
Coins) four of its six cities had free slots but could not train: their
garrisons channelled or stayed where they were, and nobody else could step
onto the center. And the army of rounds 11 to 20 is as basic as before (85%
and 61% of the units trained), so a human with Knights and Catapults still
meets Fighters there; more technology is not the answer while the dear units
trade this badly in the AI's hands.

## Economies that grow at war (`pulp_wars-e7wu`)

A player who survived the opening could crush the Normal seats in the middle
game: their cities grew in the same rounds as they fought, and the AI's stood
still. This pass counted where the seats' Coins go, then let a Normal army
seat buy city levels at war.

**Causes** (72 free-for-all matches on frozen `main` (`9c7be042`), seeds 60000
to 60071, 4 seats, all nine factions, no head start, to round 24; 6,479
seat-turns, share of the turns of each band):

| Rounds                                                        | 6-10 | 11-15 | 16-20 | 21-24 |
| ------------------------------------------------------------- | ---- | ----- | ----- | ----- |
| Income, Coins a turn                                          | 5.5  | 7.2   | 9.3   | 11.9  |
| Coins a turn on units                                         | 1.9  | 2.6   | 3.3   | 4.0   |
| Coins a turn on research                                      | 2.6  | 3.6   | 4.3   | 5.6   |
| Coins a turn on growth                                        | 1.4  | 1.5   | 2.0   | 2.6   |
| Coins left at the end of a turn                               | 1.8  | 2.0   | 2.1   | 2.3   |
| Growth on offer and affordable at the start, none bought      | 31%  | 37%   | 35%   | 33%   |
| A whole city level payable at the start                       | 37%  | 47%   | 48%   | 47%   |
| ... and no growth bought                                      | 20%  | 28%   | 26%   | 25%   |
| Land worth 4 population or more waits for a growth technology | 60%  | 66%   | 63%   | 56%   |
| ... and the next technology is another one                    | 41%  | 46%   | 51%   | 47%   |
| At war                                                        | 67%  | 78%   | 78%   | 76%   |
| Pressed (a hostile unit near a city)                          | 55%  | 67%   | 65%   | 66%   |

- **Levels passed over.** Of the 1,009 seat-turns of rounds 6 to 20 with a
  payable level and no growth, 499 bought only units, 334 only research, 140
  both and 36 nothing. The level cost 4 Coins on 460 of them, and the reward
  gives 4 back. The nearest hostile unit stood 2 or more tiles from every own
  center on 632.
- **Two gates did it.** The war footing (`armyPressedV7`) held construction on
  about two turns in three, and one purchase was weighed at a time: two Fruit
  that make a level looked like two small harvests.
- **Technology that ignores the land.** About 8 population lay idle for want
  of Farming, Forestry or Mining while the seat bought Fortification (92
  times), Marksmanship (69) or Drill (47) instead of a payable level.
- **Hoarding is not the cause**: 5 Coins or more were left on 12% to 17% of
  the turns.
- **Dinosaurs, Undead and Goblins** pass over most levels (31/44/35%, 24/39/27%
  and 24/28/37% of their turns in the first three bands).
- **Forests were cleared, not used.** The one-step plan sees no loss in
  clearing a Forest for a Coin, so a seat bought Forestry and cleared its
  Forests in the same turn.

**The rules** (a Normal army seat outside a mission, aggression rules on, not
crossing water; after the opening harvest; `armyProductionRulesV7`):

| Rule                                   | Where                                                        | What it does                                                                                                                                                                                                                                                                |
| -------------------------------------- | ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| L, level first                         | `src/ai/v7-growth.ts`, `armyGrowthPlanV7`, `armyLevelStepV7` | a city level the Coins pay for this turn, in one purchase or several, goes before units, research and captures (1342), whatever the war footing and the savings plan say. The plan that costs least net of its reward first. A city with an enemy on its center has no plan |
| O, growth before the army's technology | `armyGrowthBeforeResearchV7`, `ARMY_WAR_GROWTH_PRIORITY_V7`  | other population at 3 Coins a point or less comes after the units (1166) and before the next technology (1165). Growth technology and the answer to a unit in sight keep their place                                                                                        |
| T, technology for idle land            | `armyLandGrowthDueV7`                                        | the land has nothing left for the growth technologies owned and 4 population or more for another: that one is next, at war too and before the first unit's                                                                                                                  |
| F, Forests are kept                    | `armyKeepsForestV7`                                          | a Forest is cleared only for the one Coin that completes the price of a level                                                                                                                                                                                               |

**Results** on fresh seeds (62000 to 62155) against frozen `main`, 156
free-for-all matches with a head start (three tested seats against one strong
seat, four maps, to round 40), paired by seed, difference +- one standard
error. The rules were fixed before this run:

| Measure                           | All maps (156)                 | Dry Land (39) | Pangea (39)  | Continents (39) | Lakes (39)   |
| --------------------------------- | ------------------------------ | ------------- | ------------ | --------------- | ------------ |
| Tested seats' score share, %      | 40.5 to 48.6 (**+8.0 +-1.8**)  | +10.2 +-4.1   | +4.8 +-3.9   | +6.8 +-2.9      | +10.3 +-3.0  |
| Cities a tested seat, end         | 1.63 to 2.05 (+0.42 +-0.12)    | +0.65 +-0.28  | +0.14 +-0.28 | +0.32 +-0.16    | +0.56 +-0.19 |
| Strong seat's cities, end         | 9.42 to 8.21 (-1.21 +-0.35)    | -2.00 +-0.82  | -0.36 +-0.84 | -0.90 +-0.47    | -1.59 +-0.60 |
| Cities taken from the strong seat | 0.93 to 1.46 (+0.53 +-0.13)    | +0.59 +-0.22  | +0.49 +-0.33 | +0.36 +-0.18    | +0.69 +-0.28 |
| Tested seats alive at the end, %  | 37.8 to 39.7 (+1.9 +-2.5)      | 0.0 +-4.2     | +2.6 +-6.2   | +5.1 +-5.3      | 0.0 +-4.1    |
| Income a tested seat, round 12    | 6.9 to 9.1 (**+2.25 +-0.12**)  | +2.9 +-0.3    | +2.5 +-0.2   | +1.0 +-0.1      | +2.5 +-0.2   |
| ... round 16                      | 7.6 to 11.5 (**+3.95 +-0.20**) | +5.2 +-0.3    | +4.7 +-0.4   | +1.6 +-0.3      | +4.3 +-0.4   |
| ... round 20                      | 8.5 to 13.1 (**+4.62 +-0.26**) | +6.3 +-0.4    | +4.7 +-0.5   | +2.2 +-0.5      | +5.2 +-0.5   |
| City levels a seat, round 12      | 6.0 to 8.2 (+2.17 +-0.11)      | +2.9 +-0.2    | +2.5 +-0.2   | +0.9 +-0.1      | +2.4 +-0.2   |
| ... round 16                      | 6.6 to 9.8 (+3.23 +-0.16)      | +4.3 +-0.3    | +3.9 +-0.3   | +1.2 +-0.2      | +3.7 +-0.3   |
| ... round 20                      | 7.4 to 10.8 (+3.43 +-0.20)     | +4.7 +-0.3    | +3.7 +-0.4   | +1.2 +-0.3      | +4.1 +-0.4   |
| Units a seat, round 16            | 8.2 to 9.8 (+1.56 +-0.15)      | +1.9 +-0.3    | +2.0 +-0.3   | +0.6 +-0.2      | +1.8 +-0.4   |
| Units in contact, rounds 6-20, %  | 68.0 to 66.9 (-1.1 +-0.6)      | -1.4 +-1.0    | -0.7 +-0.9   | +0.6 +-1.5      | -3.0 +-1.1   |

A tested seat earns half as much again in rounds 16 and 20, holds about 1.5
units more, and keeps more cities. **It does not live longer**: seats alive at
the end are within noise. The gain on the tuning seeds was larger (+14.7
+-2.2 score share, +9.0 +-3.1 alive), so this is the usual shrinkage. A
slightly smaller share of the larger army is in contact.

Coins a turn, before and after:

| Rounds | Units        | Growth       | Research     | Left at the end |
| ------ | ------------ | ------------ | ------------ | --------------- |
| 6-10   | 1.74 to 1.41 | 1.36 to 3.48 | 2.81 to 1.62 | 1.98 to 1.55    |
| 11-15  | 2.81 to 2.63 | 1.48 to 4.08 | 3.01 to 2.68 | 1.93 to 1.52    |
| 16-20  | 3.26 to 4.25 | 1.99 to 3.55 | 3.18 to 4.51 | 2.02 to 1.81    |
| 21-30  | 4.62 to 6.05 | 2.63 to 4.51 | 4.38 to 7.46 | 2.22 to 2.48    |

The growth of rounds 6 to 15 is paid by research and a few units; from round
16 on there is more for everything.

On even terms (`h2h`, 64 fresh matches, seeds 64000 on, two new and two frozen
seats, swapped) the new seats take 60.7% of the score (**+10.7 +-2.8** over an
even split).

Three allies against one strong seat (`coop`, 96 fresh matches, seeds 63000
on) are where they were: player eliminated 46.9% to 42.7% (-4.2 +-4.9), score
share +0.1 +-2.2, cities at the end -0.08 +-0.13, idle turns -0.8 +-0.5, though
each ally earns more (income +1.6 +-0.2, +2.1 +-0.4 and +2.5 +-0.5 in rounds
12, 16 and 20). Those seats already put units and growth before technology
(`pulp_wars-miwj`). No arm of any scenario had a command refused.

**How the parts did while tuning** (108 matches each, seeds 61000 to 61107,
paired with frozen `main`):

| Rules         | Score share | Alive at the end | Cities, end  | Income, round 16 | Units, round 16 |
| ------------- | ----------- | ---------------- | ------------ | ---------------- | --------------- |
| L alone       | +8.3 +-1.9  | +3.1 +-2.2       | +0.51 +-0.13 | +1.18 +-0.16     | +0.30 +-0.12    |
| L, O and F    | +8.9 +-2.0  | +4.0 +-2.9       | +0.59 +-0.14 | +2.02 +-0.20     | +0.67 +-0.16    |
| L, O and T    | +14.2 +-2.0 | +8.6 +-3.1       | +0.81 +-0.15 | +3.45 +-0.24     | +1.50 +-0.23    |
| L, O, T and F | +14.7 +-2.2 | +9.0 +-3.1       | +0.84 +-0.15 | +3.72 +-0.26     | +1.43 +-0.22    |

L carries itself, and T adds the most to it. O was never run without L, and
with F it added only income and units to L, no score beyond noise.

F was paired on the fresh seeds, the full set against L, O and T (156 matches,
62000 to 62155): income +0.19 +-0.07 in round 12 and +0.33 +-0.14 in round 16,
score share -0.5 +-1.4, cities at the end -0.09 +-0.10. It is kept for the
income and for the look of it (a seat that buys Forestry and fells its
Forests), not for matches won.

**Think time** per AI turn: 24 Rivals matches (4 seats on 16 x 16, four maps,
seeds 66000 to 66023, to round 30), the three policies playing side by side so
that they shared the load of the machine, which was not idle (another
project's tests ran), so CPU time was counted, not the clock:

| Rounds | Iteration 1 (`1c318052`), mean / p95 | `main` (`9c7be042`), mean / p95 | With the rules, mean / p95 |
| ------ | ------------------------------------ | ------------------------------- | -------------------------- |
| 1-14   | 62.8 / 195 ms                        | 47.8 / 147 ms                   | 57.6 / 186 ms              |
| 15-30  | 261.2 / 900 ms                       | 193.0 / 657 ms                  | 264.8 / 958 ms             |
| all    | 158.0 / 623 ms                       | 117.4 / 484 ms                  | 154.9 / 662 ms             |

Against iteration 1 the mean is 2% lower and p95 6% higher, inside the budget
of +20%. **Against `main` a turn takes 32% longer (p95 +37%)**, which spends
the headroom `pulp_wars-3s1c` had made. It is the size of the game, not the
rules: 13% more units on the board (17% after round 15) and 15% more commands
a turn. From the same 60 start positions a turn costs 5% more than on `main`.
Two sequential `ai:bench --scenario think` runs were spoilt by the other
load (they read +36% to +54% over iteration 1) and are not counted.

**Not solved, not tried.**

- **Technology starves on a long war.** With growth always on offer the army's
  next technology waits behind units and growth. On one checked map (Dry Land,
  seed 4) an Undead seat fought rounds 10 to 24 training Skeletons only and
  bought Fortification in round 25 (round 10 before), though it had 13 units
  and four cities in round 18 instead of 5 and two. A technology after so many
  Coins of growth is the next thing to try; it needs new seeds.
- Seats do not live longer against a rich leader, only better.
- Continents gains least (income +1.6 in round 16, against +4.3 to +5.2 on the
  other maps); why was not traced.
- Holding back Coins one turn for a level one or two Coins away, and a level
  plan that yields to an enemy at the gates, were considered and not measured.

**Tests:** `tests/unit/ruleset-v7-midgame-growth-ai.test.ts`. Older positions
that pinned "units or the technology first" keep their check with the army
rules off (Easy and missions play that way) beside the new one.

## Allies on the water: a pass that changed nothing (`pulp_wars-lklq`)

Allied Normal AIs with the numbers still let a rich lone player live on Lakes
and Continents. This pass traced why and tried rules for both maps. Two
looked good on the seeds they were tuned on, and neither held on fresh ones,
so **the policy is unchanged**. The section is here for the causes, which
stand, and so that nobody tries the same rules again without a new reason.

**Causes on Lakes** (18 traced Cooperative matches on `main`, three allies
against one strong seat with `--head-start 3:10:6`, to round 40; the player
fell in 2, although at round 20 the allies often had two to four times his
units):

- **The army play is off for much of the match.** While the overseas naval
  plan is active, the army's production, research and war rules are off
  (`navalOverseasV7`). A hostile boat in sight, an own transport afloat or a
  sea shortcut is enough. Without the Ice Folk seats, that was so on 843 of
  1,466 seat-turns from round 6 on (58%), and on every one of the 843 a way
  over land led to the player. In rounds 16 to 20 such a seat spent 1.7 Coins
  a turn on land units and 1.4 on ships; one with the army play on spent 3.5
  and 0.1. Turning it on did not win more matches (below), so this is a
  difference, not the cause of the lost ones.

**Causes on Continents** (36 traced matches to round 24):

- **No target.** The first hostile city was known in round 11 on average. By
  rounds 9 to 14 most of the map is explored except one large dark block,
  often with the player's land in sight at its edge.
- **Transports wait and die.** Of 748 units that boarded, 274 landed on the
  player's land, 135 were sunk and 256 were still afloat at the end. Those
  that landed lived 2.3 turns ashore.
- **The numbers go.** With the search below on, at round 12 the allies had 23 units to the player's 9,
  but 9 of them were afloat; at round 24 it was 27 to 21.

**What was tried** (Cooperative, paired with frozen `main` (`302ab6a3`), 72
matches a row, difference +- one standard error):

| Rules                      | Map        | Seeds         | Player eliminated | Allies' score share | Idle turns, rounds 6 to 20 |
| -------------------------- | ---------- | ------------- | ----------------- | ------------------- | -------------------------- |
| search                     | Continents | 41000, tuning | +2.8 +-3.9        | +0.1 +-2.1          | -1.8 +-1.2                 |
| all, and arms first at sea | Continents | 41000, tuning | +8.3 +-5.1        | +2.9 +-2.5          | -3.4 +-1.1                 |
| all                        | Continents | 41000, tuning | +6.9 +-4.6        | +3.9 +-2.6          | -4.4 +-1.2                 |
| all                        | Continents | 50000, fresh  | **-11.1 +-5.1**   | -2.6 +-2.2          | -3.0 +-1.0                 |
| all, and arms first at sea | Lakes      | 43000, tuning | +15.3 +-5.5       | +4.2 +-2.0          | -0.4 +-0.4                 |
| search and coast war       | Lakes      | 43000, tuning | +13.9 +-5.4       | +2.7 +-2.0          | -0.5 +-0.4                 |
| all                        | Lakes      | 50000, fresh  | +5.6 +-4.4        | +1.2 +-1.9          | -0.5 +-0.4                 |
| coast war alone            | Lakes      | 52000, fresh  | **0.0 +-5.2**     | -1.6 +-1.8          | -0.6 +-0.4                 |
| coast war alone            | Continents | 52000, fresh  | -1.4 +-3.1        | -1.7 +-1.7          | +0.5 +-0.4                 |

- **Search:** while no hostile city is known, the landfall makes for the dark
  tiles beside hostile land in sight, else for the largest dark part of the
  map, and asks for Navigation at once. The city was known half a round
  sooner (11.0 to 10.5).
- **All:** the search; water in a visible enemy's reach costs 3 half-turns
  more; transports close together share the danger they read, so that they go
  in at once; Navigation when Deep Water saves 4 half-turns; and the coast war.
- **Coast war:** an allied seat whose every city can walk to a known hostile
  one gets the naval plan of Fjords, which leaves the army play on.
- **Arms first at sea:** no routine technology and no Battleship before units.

On Continents the transport rules did what they were made for: in 36 traced
matches (the search, the danger and the company, without the last two parts)
idle unit-turns in rounds 6 to 15 fell from 18.7% to 14.8%, and the fresh
seeds have fewer idle turns too. But landings only went from 274 to 295 while
sunk transports went from 135 to 240. Busier is not stronger there: more
units went in one or two at a time and died.

The coast war alone was picked after the seeds from 50000 had been seen, so it
was given one run on new seeds to decide it, and failed that. (The player's
first city on Lakes fell 1.8 +-1.3 rounds sooner and 0.35 +-0.21 more of his
cities were taken: both within noise.) The variants on the tuning seeds are
not exactly those on the fresh ones: +13.9 is with the search, and the "all"
rows from 41000 and 43000 also counted a landing no slower than sailing on as
one in force, which had changed nothing in the traces.

**Not measured:** Dry Land and Pangea, free-for-all, head-to-head and think
time against iteration 1, since no rule was left to measure.

**Open.**

- Ice Folk seats on Continents were not looked into: they cannot embark, and
  their ice plan (`src/ai/v7-frozen-sea.ts`) has no objective until a hostile
  city or a free village is known.
- On Lakes, whether units behind a full neck should sail round it was not
  tried on its own.
- On Continents the thing to solve is a landing in strength: transports that
  gather out of reach and go ashore in the same turn, not more or faster ones.

## Allies that arm (`pulp_wars-miwj`)

Allied Normal AIs reach the lone player since `pulp_wars-3s1c` and still did
not finish: they queued behind a narrow front, and on Continents their
transports sailed about. This pass measured why, then changed what allied
seats buy, how they queue, and how they cross water.

**Causes, on land** (Dry Land, Pangea, Lakes; `coop`, three allies against
one strong seat with `--head-start 3:10:6`, frozen `main`):

- **Coins went to technology.** In rounds 8 to 14 an allied seat spent 3.9
  Coins a turn on research, 2.9 on land units and 1.8 on growth; in rounds 15
  to 20 6.9, 3.0 and 2.5 (8 matches). At 35% to 51% of the purchases of a
  technology an affordable unit was on offer.
- **The numbers do not last.** The side outweighed the player on 83% to 100%
  of its turns to round 18, and on 49% (Dry Land) and 32% (Lakes) after
  round 19 (9 matches). It was not timid: nearly every unit near the enemy
  was in mode COMMIT while it had the weight.
- **A city falls to a battle, not to a siege.** On 634 of 738 allied
  turns at a garrisoned city the garrison lived; on 492 nobody hit it. The
  usual picture is one or two units of a seat within 2 tiles of the city
  against 5 to 10 enemies. No capture was missed: of 31 turns that ended with
  the center empty, one had a step onto it on offer.
- **The queue.** Of 2,432 unit-turns without a command within 8 tiles of the
  player (12 matches, rounds 8 to 24), 1,047 stood on an own center. Of the
  other 1,385, 659 had every nearer tile taken by their own side's units
  and 398 had no Move at all, 272 of those walled in by friends.

**Causes, on Continents** (20 matches to round 22):

- **No target yet.** No hostile city was known on 84% of the allied
  unit-turns of rounds 6 to 10 and 28% of rounds 11 to 15. This is most of the
  idling of rounds 6 to 10, and it is not solved.
- **The one target flipped.** Of 307 boardings 86 landed, 93 were sunk and
  127 were still afloat at the end, 7.6 turns after they left. The plan had
  one target city and the one or two coast tiles nearest to it; the target
  followed what was in sight and changed 319 times in some 1,760
  turns afloat.
- **Ice Folk cannot embark**: 476 unit-turns at home without a job in rounds
  11 to 20.

**The rules** (a Normal army seat outside a mission, aggression rules on,
with an allied seat still in play; nothing else changes):

| Rule                               | Where                                                               | What it does                                                                                                                                                                                                                                                                                                                         |
| ---------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Units and growth before technology | `armyCoalitionArmsV7`                                               | the rule of `pulp_wars-am51` for a seat outmatched at home, from the first turn: the next technology waits below training and no Coins are kept for it. Growth technology and the answer to a unit in sight still come first. With its unit slots full the seat researches as before. Off while the seat has an active overseas plan |
| A queue opens out                  | `flankFieldV7` in `src/ai/v7-campaign.ts`, `ARMY_FLANK_PRIORITY_V7` | a unit whose every nearer tile is taken by a friend walks to a free tile beside its city, or beside another hostile city, by a way round every unit, at most 5 steps longer. It moves last, so that those ahead may still go                                                                                                         |
| Landfall                           | `src/ai/v7-landfall.ts`, `navalLandfallV7`                          | every hostile city is a target. Each water tile holds the time left to sail, land and walk to the nearest of them; transports follow it and land where landing is no slower than sailing on. A beachhead no longer ends the crossing for the army at home, and allied units ashore count toward a landing in force                   |

What the Coins buy with the first rule (8 matches on the same land seeds,
Coins a turn, before and after): growth 1.8 to 3.0 in rounds 8 to 14 and 2.5
to 5.1 in rounds 15 to 20; land units 2.9 to 3.0 and 3.0 to 3.7; research 3.9
to 3.5 and 6.9 to 5.7. So the gain is as much in cities that grow sooner as in
bodies.

**Results** on fresh seeds (30000 to 30191) against frozen `main`
(`bc18bdce`), 192 Cooperative matches paired by seed, difference +- one
standard error:

| Measure                        | All maps (192)                   | Dry Land (48) | Pangea (48) | Continents (48) | Lakes (48)  |
| ------------------------------ | -------------------------------- | ------------- | ----------- | --------------- | ----------- |
| Player eliminated by round 40  | 38.0% to 48.4% (**+10.4 +-3.3**) | -2.1 +-6.3    | +8.3 +-7.2  | +22.9 +-6.8     | +12.5 +-5.7 |
| Round of the fall (41 if none) | 35.6 to 33.9 (-1.7 +-0.5)        | -1.0 +-0.8    | -2.3 +-1.3  | -1.7 +-0.5      | -1.6 +-1.1  |
| Allies' score share            | 62.9% to 67.0% (+4.1 +-1.5)      | -2.8 +-2.7    | +7.2 +-3.2  | +7.3 +-2.9      | +4.7 +-3.0  |
| Player's cities at the end     | 4.6 to 3.9 (-0.7 +-0.3)          | +0.5 +-0.6    | -1.3 +-0.6  | -1.2 +-0.4      | -0.9 +-0.6  |
| Allies still alive             | 80.9% to 81.9% (+1.0 +-1.6)      | -4.2 +-2.4    | +4.9 +-3.0  | +5.6 +-3.8      | -2.1 +-3.4  |
| Idle turns, rounds 6 to 20     | 16.5% to 15.5% (-1.0 +-0.5)      | -0.1 +-0.3    | +0.4 +-0.3  | -3.9 +-1.5      | -0.5 +-1.1  |

So the allies finish the lone player in about half the matches instead of
three in eight. Dry Land shows no gain, although it had the largest one on the
tuning seeds (+20.8 +-8.5); one map of 48 matches is noisy either way.

How the parts did while tuning (paired with frozen `main`; seeds 21000 on
for land, 21000 on and 22000 on for Continents):

| Candidate                      | Matches       | Player eliminated | Allies' score share | Player's cities at the end |
| ------------------------------ | ------------- | ----------------- | ------------------- | -------------------------- |
| queue alone                    | 72 land       | +4.2 +-4.2        | -0.9 +-1.4          | +0.14 +-0.27               |
| units first alone              | 72 land       | +5.6 +-5.2        | +2.0 +-2.1          | -0.38 +-0.43               |
| units first and queue          | 72 land       | +11.1 +-4.2       | +6.1 +-2.1          | -1.08 +-0.42               |
| landfall alone, seeds 21000 on | 48 Continents | 0.0 +-4.2         | +2.9 +-2.2          | -0.35 +-0.31               |
| landfall alone, seeds 22000 on | 48 Continents | +2.1 +-4.7        | +6.4 +-2.5          | -0.94 +-0.35               |

The queue rule has no measured gain of its own. It is kept because the two
together did better than either, though that difference is itself within
noise; only the whole set was confirmed on fresh seeds. (The land rows ran with the landfall on,
which touches hardly any of those matches.) On Continents, in 20 traced
matches, landings went from 86 to 142, sunk transports from 93 to 76, those
still afloat at round 22 from 127 to 89, and changes of target from 319 to 88.

**Without an ally nothing changed:** 7,104 decisions of 8 free-for-all matches
and 5,253 of 6 head-to-head matches, and 3,013 of 4 Cooperative matches on
Easy (to round 24, four maps), are the same command as on `main`. So the
free-for-all and head-to-head benches were not run.

**Think time** per AI turn, nothing else running, all arms in one session:

| Matches                                     | Iteration 1 (`1c318052`), mean / p95 | `main` (`bc18bdce`), mean / p95 | With the rules, mean / p95   |
| ------------------------------------------- | ------------------------------------ | ------------------------------- | ---------------------------- |
| Cooperative, 16 matches, 4 seats on 16 x 16 | 101.1 / 372 ms                       | 65.9 / 224 ms                   | 73.9 to 81.1 / 239 to 284 ms |
| Rivals, 4 matches, 4 seats on 16 x 16       | 120.3 / 463 ms                       | not measured                    | 101.1 / 424 ms               |
| Rivals, 2 matches, 6 seats on 20 x 20       | 135.9 / 676 ms                       | not measured                    | 108.9 / 570 ms               |

Allied seats think about 12% longer a turn than on `main` (p95 +7%), and a
third longer in rounds 1 to 14 (24 to 32 ms); against iteration 1 they are 20%
faster (p95 -24%). The Cooperative range is two runs of the same matches.

**Tried and dropped:** army production, research and war play kept on for a
seat that must cross water, on top of the landfall (Continents, seeds 21000
on, 48 matches: player eliminated -4.2 +-4.2; with units first too 0.0 +-4.2;
score share +0.2 +-2.7 and -0.4 +-2.7), no better than the landfall alone.

**Not solved.**

- Rounds 6 to 15 on Continents are as idle as before (17% and 27% of the
  allied unit-turns made no Move and no attack, in 20 traced matches): no
  hostile city is known yet, and the ships are not there. The landfall helps
  from round 16 (30% to 28%; transports that lie still 10% to 6%).
- Lakes: a rich lone player still survives three matches in four, behind
  one-tile necks between the lakes. The army never sails round while a way on foot
  exists, however full it is.
- Ice Folk seats sit at home on Continents until their ice plan gets there.
- A unit that storms an empty center holds it to its next turn about one time in three.

**Tests:** `tests/unit/ruleset-v7-allied-strike-ai.test.ts`.

## Allies that arrive (`pulp_wars-3s1c`)

The user played four allied Normal AIs alone and won easily. Replaying the
exported game (1,383 commands; the policy gives the same command at all 856
of the AI's decisions) shows that two of the four armies never arrived. They
were not waiting: from round 9 every Undead unit had the job ATTACK in mode
COMMIT and the crush was on.

**Root causes.**

- **An allied queue at a one-tile neck.** The only way from two seats to the
  player's cities ran between Mountains and a lake, past an allied capital
  that is closed to them. In rounds 9 to 11 the ally at its head refused the
  step into the free gap as "no progress": its route ran through its own
  garrisoned capital, a tile it could not enter. The Undead queued behind it
  in rounds 10 to 16.
- **Nobody opened a second road.** Engineering crosses those Mountains. The
  Undead held 10 to 25 Coins from round 11; no ally bought it before
  round 22.
- **Distances in a straight line.** The approach, the assault positions, the
  storm and the hold rule measured across water and Mountains. An Undead
  Fighter walked between the same two tiles in rounds 9 to 18, pulled toward
  an enemy across the lake by one rule and along the road by another.
- **Marching orders for units with no road.** Under a crush no unit takes a
  village, not even one that cannot walk to the city: two villages stood free
  until rounds 13 and 19.

**The rules** (a Normal army seat outside a mission with the aggression rules
on; nothing depends on the map, the faction or who is human):

| Rule                       | Where                                              | What it does                                                                                                                                                                                                                                                                         |
| -------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Steps, not a straight line | `src/ai/v7-ways.ts`, `armyCutOffV7`                | a unit that cannot walk to a hostile unit, or only by a detour of more than 3 steps, and cannot shoot across, is no part of a position, storm or approach there; it is free to walk round, and a step nearer on foot is no retreat                                                   |
| Engineering for the army   | `mountainsHoldUpV7`, `armyNeedsEngineeringV7`      | when Mountains hold up at least 3 of the seat's fighters and a third of them (no way on foot, or the way is taken by friends, and crossing opens one or saves 5 steps), Engineering is the next technology, bought like the answer to a unit in sight; an urgent blocker comes first |
| Round the standing friends | `CAMPAIGN_STANDING_UNIT_COST_V7` (2), `marchField` | on the march, a tile with an allied unit or an own garrison costs 2 more steps                                                                                                                                                                                                       |
| No way, then a village     | `crushField` in `src/ai/v7-campaign.ts`            | under a crush a unit with no way to the common city takes villages                                                                                                                                                                                                                   |

**Results** against frozen `main` (`ff028c6d`), paired by seed, difference
+- one standard error. Cooperative is three allies against one strong seat
with `--head-start 3:10:6`; the saved game is the user's, taken up at
rounds 6, 9 and 12 with the frozen policy in the player's seat.

| Measure                          | Cooperative, 172 matches, fresh seeds | The user's game, player +12 Coins a turn, 30 matches |
| -------------------------------- | ------------------------------------- | ---------------------------------------------------- |
| Player eliminated by round 40    | 34.3% to 40.1% (+5.8 +-2.7)           | 46.7% to 40.0% (-6.7 +-8.2)                          |
| Round of the fall (41 if none)   | -1.06 +-0.33                          | -1.6 +-1.6                                           |
| Allies' score share              | +1.4 +-1.3                            | +3.5 +-3.3                                           |
| Allies still alive               | +2.1 +-1.4                            | +3.3 +-3.7                                           |
| Idle turns, rounds 6 to 20       | -0.8 +-0.3                            | -2.2 +-0.9                                           |
| Units in contact, rounds 6 to 20 | +0.5 +-0.4                            | +2.0 +-1.0                                           |

So the allies win a little more often and about a round sooner; the score
share is within noise. With no extra Coins the allies win the user's game
every time with either policy, in round 23. In a free-for-all with a head
start (100 matches) nothing changed: score share +0.2 +-1.1, seats alive
+2.3 +-2.1.

- **The user's game.** Taken up at round 9, the Undead learn Engineering in
  round 12 and have 3 to 8 units within 3 tiles of the player from round 14
  (0 or 1 on `main`), and all four allies attack. Taken up at round 12, the
  player falls in round 26; on `main` the player still holds three cities in round 30.
  These are single games: from round 9 the player fell in round 19, against
  round 17 on `main`, where the two nearer allies did it alone.
- **`main` could crash here.** In 6 of 36 matches from the user's positions
  `main` chose the Port under an ally and the match ended with an error.
- **Think time.** Below iteration 1 (`1c318052`), after a speed pass that
  changes no decision. 26 matches in one session (12 with 4 seats on
  16 x 16, 14 with 6 seats on 20 x 20, to round 40), nothing else running:

  | per AI turn     | iteration 1 | rules only  | with the speed pass |
  | --------------- | ----------- | ----------- | ------------------- |
  | 4 seats, mean   | 86.2 ms     | 87.1 ms     | 55.5 ms (-36%)      |
  | 4 seats, p95    | 400 ms      | 384 ms      | 234 ms (-42%)       |
  | 6 seats, mean   | 103.3 ms    | 100.1 ms    | 59.7 ms (-42%)      |
  | 6 seats, p95    | 484 ms      | 455 ms      | 273 ms (-44%)       |
  | ms per decision | 6.6 / 8.4   | 6.5 / 7.8   | 4.1 / 4.6           |
  | decisions, turn | 13.0 / 12.4 | 13.5 / 12.9 | 13.5 / 12.9         |

  The seeds matter: on iteration 1's own six the rules alone cost +22% (4
  seats) and +82% (6 seats) at the p95, and the final code -12% and +3%.

- **The speed pass.** More than half of a late decision went to the
  building planner, which scored every building place again for every
  candidate. A score reads only what stands within two tiles, so the
  planner now keeps the scores and places a candidate cannot have changed.
  The rest is board scans replaced by lookups and the mover's facts read
  once per unit instead of once per path. Proof: 69,650 decisions of 38
  matches (all nine factions, 4 and 6 seats, four maps) give the same
  command as before.

**Tried and dropped** (72 Cooperative matches each, seeds 7000 to 7071, on top
of an earlier version of the rules above, share gained by the allies; none is
beyond the noise of the others): a crushing unit goes for a
city at least 3 steps nearer than the common one (+1.9 +-2.0); a crush at a
weight of 2:1 instead of 3:1 (+2.9 +-2.1); costlier trades against a crushed
seat (+3.1 +-1.9); villages 2 or 3 times nearer than the common city come
first (+3.2 +-1.9, +4.1 +-2.0). The rules as kept gave +4.8 +-1.9 on those
seeds; the table above is on fresh ones, and shows less.

**Not solved.** A single front stays narrow: against a rich player most of the
allies queue behind the few who fight, and the player re-garrisons a city
every turn.
On Continents about a quarter of the allied unit-turns are still idle, waiting
for ships.

**Tests:** `tests/unit/ruleset-v7-allied-march-ai.test.ts`. **Bench:**
`npm run ai:bench` ([AI_PLAYBOOK.md](AI_PLAYBOOK.md)).

## The Ledger (`pulp_wars-v0uy`, `7r155`)

The Dwarves' blood debts
([current rules section 22.16](../product/RULESET_7_CURRENT.md#2216-the-ledger))
reach the policy through the view's `bloodDebts` alone
(`ledgerBonusForPolicyV7`, `ledgerCoinsForPolicyV7` in
`src/ai/v7-dwarf.ts`):

- **Worth.** `targetStrategicValue` adds 4 for each Coin a unit owes the
  viewer, the price every other Coin has there, so attacks, Whirls, blasts,
  hunts, and focused fire all prefer a debtor among near-equal targets. A
  Bomb Run that kills one scores its Coins, and a Tunnel's destination
  counts the bonus of the eruption beside one.
- **Damage.** The one projection every estimate goes through
  (`publicProjectedDamageWithLookupV7`) adds the bonus of a Dwarf land unit
  against its debtor: an own combined kill counts it, and so does a
  threat estimate of a seat that knows the debt; the bomb and eruption
  threats add it too.
- **Only the Dwarves know** (`pulp_wars-nvoz`, `7r156`). The view of any
  other seat holds no debt, so its threat estimates leave the bonus out: it
  is surprised like a player. The same holds for Graves (an Undead seat
  alone) and Crumbs (a Candy seat alone):
  [current rules section 22.17](../product/RULESET_7_CURRENT.md#2217-hidden-markers).
  The Grave denial, the drift onto a hostile Wight's Grave, and the
  Crumb-eating step of the sections below stay in the code and act only
  between two seats of one faction, a headless mirror match.
- **Cost.** Both helpers return at once while the view has no debt, which
  is every decision of a match without a Dwarf seat; with debts it is one
  search of a list of a few entries. Nothing is remembered between
  decisions.

Not done: no seat avoids killing a Dwarf unit for fear of the debt, and the
research order gives Compound Interest no weight beyond Commerce's own. No
match was played for this change. **Tests:**
`tests/unit/ruleset-v7-dwarf-ledger-ai-v0uy.test.ts`.

## AI strength, iteration 5: production (`pulp_wars-am51`)

Iterations 3 and 4 found that the trailing seats lose the middle game on
production: by round 10 to 15 the head-start seat fields the largest army
and the others cannot replace what they lose. Iteration 5 measured where
the trailing seats' Coins go, tried three production rules, and **kept
one: a seat outmatched at home buys units before technology** (`main`
at `79aaed15`, `7r154`; the ruleset identity did not change). For such
a seat it supersedes tuning 8's war research clock (docs/product/
RULESET_7_TUNING_HUMAN.md, section 15.11, item 1); the urgent blocker and
growth are never deferred, and a seat that is not outmatched keeps the
clock.

**Diagnosis.** Iteration 4's head-start harness (below) with telemetry
at the end of every seat's turn, 40 frozen matches, rounds 5 to 25. "V"
is the three trailing seats, "L" the head-start seat. Coins a turn:

| Rounds | Seat | Income | Coins at the end | Training | Research | Buildings | Units | Cities | Turns threatened |
| ------ | ---- | ------ | ---------------- | -------- | -------- | --------- | ----- | ------ | ---------------- |
| 5-9    | V    | 5.05   | 1.84             | 1.50     | 2.47     | 0.87      | 5.89  | 2.68   | 80%              |
| 10-14  | V    | 6.75   | 2.19             | 2.54     | 3.62     | 1.09      | 7.99  | 3.21   | 91%              |
| 10-14  | L    | 8.30   | 1.85             | 4.49     | 8.72     | 5.87      | 10.19 | 3.17   | 96%              |
| 15-19  | V    | 7.65   | 2.28             | 2.72     | 3.85     | 1.15      | 9.09  | 3.26   | 96%              |
| 15-19  | L    | 13.76  | 1.87             | 5.09     | 9.35     | 4.63      | 13.86 | 3.87   | 94%              |
| 20-25  | V    | 9.27   | 2.10             | 3.45     | 4.17     | 1.50      | 10.33 | 3.37   | 97%              |
| 20-25  | L    | 19.87  | 2.08             | 8.19     | 9.79     | 6.41      | 19.16 | 4.65   | 93%              |

(The head-start seat's spending includes its 5 extra Coins a turn.)

- The trailing seats do not hoard: they end their turns with about 2
  Coins, and no seat ever ended a turn with an affordable training
  command on offer.
- They spend more on research than on units in every bucket (3.6 against
  2.5 a turn in rounds 10 to 14) while their army holds at 8 to 10 units:
  about one unit trained and one lost a turn. Their units are mostly
  Fighters still in rounds 20 to 25.
- Their income stalls (6.8 to 9.3 a turn from round 10 to 25) while the
  leader's compounds (8.3 to 19.9, five cities). From round 10 a hostile
  land unit stands within 4 tiles of a trailing seat's center on 91% to
  97% of its turns, and that blocks the cheap growth
  (`armyUnthreatenedV7`); on its few unthreatened turns a trailing seat
  builds 2 to 4 Coins a turn.
- A city with a free unit slot and Coins to train is blocked by its own
  garrison on the center 0.46 to 0.60 times a turn
  (`armyVacatesCenterV7`).

So three levers: units before research when outmatched, growth while the
threat is not at the gates, and a second unit from a threatened city.

**The rules tried** (each gated like iteration 2's rules: a Normal army
seat outside a mission, aggression rules on, not overseas):

- **A, units before research when outmatched at home**
  (`armyOutmatchedAtHomeV7`). The seat is outmatched when the visible
  hostile land units within `ARMY_ALERT_RADIUS_V7` (6) of an own center
  weigh more (`armyFieldStrengthV7`) than its own fighting land units
  within 6 of an own center. Then the war research clock is not due
  unless the technology brings growth. It fired on 22.5 seat-turns a
  match.
- **A2, with A: and every other due research.** An outmatched seat's due
  research of any kind (the wide clock, the blocker, the defender's last
  step) ranks below training, and it keeps no Coins for a technology
  (`armyResearchFloorV7`), unless the technology brings growth. A fired
  on 17.7 seat-turns a match in this arm and A2 on 0.9 more.
- **A + A2 with the blocker exempt (the rule as kept,
  `armyOutmatchedDefersResearchV7`).** As A + A2, but the urgent blocker
  (`armyBlockerResearchV7`, the answer to a unit in sight, such as the
  counter to a Knight) is never deferred.
- **A75, A at a looser threshold:** outmatched when the hostile weight
  is above three quarters of the own.
- **B, a threatened city steps aside to train** (in
  `armyVacatesCenterV7`). A threatened city's garrison steps off the
  center to let the city train when no hostile land unit is within
  `ARMY_RESEARCH_FLOOR_GATES_V7` (2) of it. It fired 0.6 times a match.
- **C, growth while the threat is not at the gates**
  (`armyGrowthCalmV7`, in place of `armyUnthreatenedV7` at the three
  growth gates). Growth goes first while no hostile land unit is within 2
  tiles of an own center and the seat is not outmatched. It fired on 9.3
  seat-turns a match.

**The harness** is iteration 4's (150 head-start matches, seeds 4000 to
4149, frozen `main` with the head start on seat 0, the candidate or
frozen `main` on seats 1 to 3, paired per seed ± one standard error).
The frozen column is iteration 4's run (the engine is unchanged; seed
4000 replays identically).

| Metric (victims unless named) | Frozen | A                    | A + A2 (kept)        | B                    | C                    | A75 (76 matches)     |
| ----------------------------- | ------ | -------------------- | -------------------- | -------------------- | -------------------- | -------------------- |
| Score share %                 | 40.69  | 43.04 (+2.35 ± 1.21) | 44.16 (+3.47 ± 1.29) | 40.45 (-0.25 ± 0.58) | 41.45 (+0.75 ± 1.41) | 45.35 (+1.47 ± 1.57) |
| Seats alive at the end %      | 37.33  | 38.89 (+1.56 ± 1.95) | 39.78 (+2.44 ± 2.07) | 36.00 (-1.33 ± 1.13) | 35.11 (-2.22 ± 2.27) | 39.91 (-2.19 ± 2.75) |
| Cities, round 20              | 3.05   | 3.08 (+0.03 ± 0.02)  | 3.07 (+0.01 ± 0.02)  | 3.04 (-0.01 ± 0.01)  | 3.04 (-0.01 ± 0.03)  | 3.14 (+0.05 ± 0.04)  |
| Cities, round 30              | 2.40   | 2.53 (+0.13 ± 0.06)  | 2.56 (+0.15 ± 0.05)  | 2.38 (-0.03 ± 0.02)  | 2.39 (-0.01 ± 0.07)  | 2.59 (+0.07 ± 0.06)  |
| Cities, end                   | 1.56   | 1.74 (+0.19 ± 0.09)  | 1.84 (+0.28 ± 0.09)  | 1.54 (-0.02 ± 0.04)  | 1.63 (+0.07 ± 0.10)  | 1.89 (+0.07 ± 0.11)  |
| Leader's cities, end          | 9.66   | 9.09 (-0.57 ± 0.27)  | 8.86 (-0.80 ± 0.29)  | 9.70 (+0.04 ± 0.13)  | 9.45 (-0.21 ± 0.31)  | 8.54 (-0.20 ± 0.32)  |
| Leader wins %                 | 73.33  | 69.33 (-4.00 ± 2.97) | 68.00 (-5.33 ± 3.11) | 73.33 (+0.00 ± 1.34) | 74.00 (+0.67 ± 3.34) | 67.11 (-2.63 ± 4.18) |
| Cities lost to the leader     | 2.27   | 2.14 (-0.13 ± 0.07)  | 2.08 (-0.19 ± 0.07)  | 2.28 (+0.01 ± 0.04)  | 2.24 (-0.04 ± 0.08)  | 2.07 (-0.02 ± 0.08)  |
| Cities taken from the leader  | 0.36   | 0.42 (+0.06 ± 0.03)  | 0.45 (+0.09 ± 0.04)  | 0.36 (+0.00 ± 0.01)  | 0.40 (+0.04 ± 0.04)  | 0.48 (+0.05 ± 0.05)  |
| of which retaken              | 0.04   | 0.05 (+0.00 ± 0.01)  | 0.05 (+0.01 ± 0.01)  | 0.05 (+0.00 ± 0.01)  | 0.05 (+0.00 ± 0.01)  | 0.04 (-0.00 ± 0.02)  |
| Victim-on-victim captures     | 0.87   | 0.90 (+0.03 ± 0.04)  | 0.89 (+0.02 ± 0.04)  | 0.90 (+0.03 ± 0.02)  | 0.91 (+0.04 ± 0.06)  | 0.90 (+0.04 ± 0.06)  |
| Rule triggers a match         |        | A 22.5               | A 17.7, A2 0.9       | B 0.6                | C 9.3                |                      |
| Matches identical to frozen   |        | 20                   | 20                   | 98                   | 25                   |                      |

(The A75 column's differences are paired over its 76 matches, its means
over the same 76; it was stopped there.)

The rule as kept, A + A2 with the blocker exempt, on the same 150
matches: score share 44.11 (+3.41 ± 1.27), survival 39.78
(+2.44 ± 2.07), cities at round 20 3.07 (+0.01 ± 0.02), at round 30
2.56 (+0.15 ± 0.05), at the end 1.83 (+0.27 ± 0.09), the leader's
cities at the end 8.89 (−0.77 ± 0.28), leader wins 68.00
(−5.33 ± 3.11), cities lost to the leader 2.09 (−0.19 ± 0.07), taken
from it 0.45 (+0.09 ± 0.04), victim-on-victim captures 0.89
(+0.02 ± 0.04); 20 matches identical to frozen. Against A + A2, paired:
146 of 150 seeds identical, score share −0.05 ± 0.24.

- **A + A2 is kept, with the blocker exempt** (see the paragraph under
  the table; the exemption changes 4 of 150 matches). It is the first
  rule of the push to move every
  main metric the right way by more than a standard error: score share
  +3.5 ± 1.3 points, cities at round 30 +0.15 ± 0.05 and at the end
  +0.28 ± 0.09 a victim, the leader's cities at the end −0.80 ± 0.29,
  cities lost to the leader −0.19 ± 0.07 and taken from it +0.09 ± 0.04.
  Survival (+2.4 ± 2.1) and the leader's wins (−5.3 ± 3.1) lean the
  right way within noise, and the victims' captures of each other did not
  change. Against A alone, paired per seed: score share +1.12 ± 0.53
  (30 seeds better, 13 worse) and cities at the end +0.09 ± 0.04.
  Most matches first differ at round 15, when the clock starts to strike
  for a seat at war.
- **B is dropped:** within noise on everything and leaning worse
  (survival −1.3 ± 1.1). It fires 0.6 times a match: a threatened city
  almost always has a hostile land unit within 2 tiles of its center,
  and when it has none it usually has no Coins left either.
- **C is dropped:** score +0.75 ± 1.41 and survival −2.2 ± 2.3. Growth
  under a nearby threat buys income that pays off after the city has
  already fallen or been stripped of its army.
- **A75 was stopped at 76 matches**: every metric was behind A at the
  same point, and survival read −2.2 ± 2.8.
- **A + A2 bounded is not kept.** Four unit tests of the routine tier
  pinned research at war (below). So A + A2 was tried with two limits: the
  urgent blocker is never deferred, and the deferral ends once the war
  clock is a whole technology behind. On the same 150 matches that is
  within noise: score share 41.32 (+0.63 ± 1.14), survival 36.00
  (−1.33 ± 1.84), cities at round 30 2.52 (+0.11 ± 0.05), at the end
  1.58 (+0.03 ± 0.08), leader wins 77.33 (+4.00 ± 2.82); 29 matches
  identical to frozen. The gain comes from deferring research for as
  long as the seat stays outmatched.

**Decision: units first over research at war.** A + A2 failed four
unit tests that pinned tuning 8's and the Goblin pass's research at war,
in hand-built scenes where an outmatched seat used to stall:
`ruleset-v7-tuning-8.test.ts` r8e (a Goblin seat with the enemy two
tiles away buys its next unit technology within three turns) and r8d (an
Undead seat buys Marksmanship within five turns),
`ruleset-v7-goblin-pass.test.ts` (the Human seat of `gb` round 15
researches) and `ruleset-v7-goblin-step2.test.ts` (the urgent blocker
first with a Knight in sight). The bounded variant kept none of the
gain. The orchestrator chose units first with the blocker exempt. That
version passes the blocker test as it was. The other three now check
both sides of the rule:

- outmatched, the seat trains and defers the technology, and keeps no
  Coins for it;
- in the same scene without the hostile units that outweigh it (r8e and
  r8d: the player's two Swordsmen removed; `gb`: every other seat's unit
  removed), the old research clock still buys it.

`inspectNormalArmyV7` reports `outmatched` for these tests.

**Head to head.** Iteration 1's free-for-all head to head (32 matches,
4 seats, candidate against frozen `main` seat for seat, no head start)
with A: win 50.0%, score share 50.1%, city share 51.3%. A neither helps
nor hurts a seat that is not behind, as intended: in an even match a
seat is rarely outmatched at home (12.9 triggers a match).

**Think time.** Iteration 1's six `think` matches were run in one
session, six at a time: once with iteration 1's code (`1c318052`, the
budget's policy), twice with frozen `main` (`79aaed15`) and twice with
the candidate (A + A2) on every seat. The `main` and candidate columns
are the means of their two runs; milliseconds a turn.

| Map              | Rounds | Iteration 1 mean | Iteration 1 p95 | `main` mean | `main` p95 | Candidate mean | Candidate p95 |
| ---------------- | ------ | ---------------- | --------------- | ----------- | ---------- | -------------- | ------------- |
| 4 seats, 16 x 16 | 1-14   | 36.3             | 108.0           | 35.9        | 97.6       | 38.4           | 102.5         |
| 4 seats, 16 x 16 | 15-40  | 183.0            | 592.8           | 185.9       | 595.8      | 185.9          | 589.9         |
| 4 seats, 16 x 16 | all    | 123.6            | 493.4           | 122.2       | 443.3      | 128.2          | 495.6         |
| 6 seats, 20 x 20 | 1-14   | 36.1             | 107.3           | 35.0        | 100.8      | 36.2           | 102.4         |
| 6 seats, 20 x 20 | 15-40  | 231.5            | 1184.9          | 234.4       | 1076.5     | 255.9          | 1234.5        |
| 6 seats, 20 x 20 | all    | 142.3            | 701.4           | 149.6       | 811.1      | 167.8          | 892.4         |

Against the budget's policy the candidate's middle game is +2% (mean)
and −0.5% (p95) on 4 seats and +10.5% and +4% on 6 seats, inside the
+20% budget. The 6-seat all-rounds figures read +18% (mean) and +27%
(p95) because more seats live into the middle game: 251 middle-game
turns against 200 for iteration 1 and 227 for `main` (4 seats: 348,
329 and 304). The outmatched test is cached per decision. The machine
read about 30% slower than at iteration 1's publication (iteration 1's
own code: 183.0 against 141.1 ms on 4 seats), so compare the columns
with each other. The blocker exemption, added after these runs, is one more check
on a decision that was already being made; it was not re-measured.

**The confirmation game** (`play:text`, A + A2 on). The head-start match
of iteration 4's game (seed 4040, Dry Land, Humans against Undead,
Goblin and Martian Normal AIs, Rival) was played by the policy to round
16 and continued by hand as the Humans to round 20. At round 16: Humans
462 (5 cities, 12 units), Martian 264 (4 cities, 10 units), Undead 114
(2, 7), Goblin 121 (2, 6).

- The Martian went on the offensive: Grunts, a Ray Gunner and Shield
  Projectors killed a Raider, a Guard and a Marksman of mine and took
  Fenwold on round 17. By round 20 it had 5 cities and 14 units (score
  412 against my 491). In iteration 4's game it knew no hostile city and
  only explored.
- The Undead held 7 to 8 units although I killed three Skeletons in
  four rounds; it built a Farm, and its Skeletons killed a Fighter and a
  Guard of mine and a Goblin. The Goblin, between the Undead and the
  Martian, held 6 units.
- I trained a Champion or a Catapult every turn and played loosely (I
  ended round 19 with 37 Coins). The AI seats replaced their losses as
  fast as I inflicted them, and the foothold did not turn into a rout.

**The simulation tier.** `npm run test:sim` had not been run since the
aggression rules of `pulp_wars-181t`: on `main` 33 of its 219 tests
failed (retired commands and flags, the Cult's ninth seat, new board
draws and policy drift). Those were re-pinned with a reason beside each
pin, and the natural-play witnesses that A + A2 moved were moved to
seeds that show them. A seat that is behind now buys technology later,
so fewer Undead seats reach their Liches and Plague, and the Dinosaur
seat of `dinosaur-ai-basics` seed 4 trains Cavemen and falls to the
Humans in round 14 without an Egg (per faction, the harness shows no
loss for the Dinosaurs: score share −0.2 ± 0.7, survival +4.4 ± 4.2).
Tuning 8's simulation of an Undead seat at war (seed 4) is re-pinned to
the new rule. It used to require Marksmanship and 15 units by round 18.
It now keeps researching (six technologies, the last Engineering, growth,
with a Mine on it) and trains 11 units, as `main` already did. Two tests
still fail. Both failed on `main` too, and scans found no seed for them:
no Martian seat Mind Controls within 1,500 steps on seeds 30 to 69, and
no Humans-against-Candy match of seeds 0 to 12 runs to the round cap
with both a capped city and a capped Market.

**Commands** (session scratchpad, `sim-am51/`, not committed; iteration
4's harness with `base/` a frozen copy of `main` at `79aaed15`, `base1/`
iteration 1's code at `1c318052`, and `cand/`, `cand2/`, `cand3/` and
`cand_final/` snapshots of the candidate). The candidates read a
temporary `globalThis.__am51` switch (the `AM51` variable, a list of
rule letters) and counted triggers through `globalThis.__am51t`; both
hooks were removed before the rules were made permanent. `h2h.mts`
records the production telemetry (`diag1.py` reads it by round bucket),
`foot4.py` prints the arms and the paired differences, `same.py` the
identical matches, `paired.py` two candidate arms paired per seed,
`think.py` the think time and `mkpt.mts` builds a `play:text` session
from a head-start match at a given round. Unit tests:
`tests/unit/ruleset-v7-production-ai.test.ts` (hand-built scenes, no
match runner).

## AI strength, iteration 4: ganging up on the leader, rebuilding attackers; no policy change (`pulp_wars-mleu.4`)

Iteration 4 tried the two levers iteration 3 ranked first and second:
the trailing seats ganging up on a runaway leader, and threatened cities
of a losing seat training attackers instead of guards. Each became a rule
(four rules in all) with a hand-built unit test, gated like iteration 2's
rules (a Normal army seat outside a mission), counted in the harness, and
measured on 150 head-start matches paired seed for seed with the frozen
`main`. **None of them helped, so all four were dropped. No rule, policy,
or identity changed** (`main` at `969af254`, `7r154`).

**The rules tried:**

- **L, the runaway leader** (`armyLeaderV7`). From round 10, a hostile
  seat leads when its public score is at least 135% of every other active
  seat's. It keeps the lead at 115% while its public peak still leads by
  135% (hysteresis without state). The leader is found from the public
  leaderboard only, never by who plays the seat. It is off in Cooperative
  (one hostile seat), on Easy, and with the aggression rules off. Behind a
  leader:
  - the campaign front prefers the leader's cities (6 steps off their
    cost);
  - a leader's city counts as contested when another trailing seat's land
    unit stands near it;
  - garrisons and defenders of the leader's cities are weighed against
    the front, other seats' units are not;
  - a hit on the leader's unit gains 20 strategic value.

  It fired on 34 seat-turns a match. In six traced matches it moved the
  victims' ATTACK jobs onto the leader (474 against 290 unit-turns), and
  the jobs on other trailing seats fell from 425 to 241. The DEFEND jobs
  (527) did not change.

- **B, rebuilding attackers** (`armyRebuildsV7`). A threatened city of a
  losing seat (score under 90% of its public peak, or its original capital
  lost), with an empty center and a healthy own Defender or Line unit
  beside it, trains attack units (no garrison bonus, no threatened role
  weights). It fired 6.4 times a match.
- **C, the coalition against the leader** (in `armyAssaultV7`). Another
  trailing seat's fighting units within 2 tiles of the leader's units
  weigh in at the leader's position beside the seat's own, as a
  Cooperative ally's do (`pulp_wars-9fug`), and form no position of their
  own. It fired on 9.6 seat-turns a match.
- **P, peace behind the leader** (in `campaignPlanForPolicyV7`). While a
  city of the leader is known, the army marches on no other seat's city.

**The harness.** Iteration 3's head-start harness, frozen `main` on seat
0 with the head start (25 Coins at round 10, then 5 a turn). Seats 1 to 3
play the candidate (`N`) or frozen `main` (`O`). There are 150 seeds (4000
to 4149), the maps rotate over Dry Land, Pangea, Continents and Lakes, and
the five balanced factions rotate. Each arm plays the same 150 jobs, so
every difference is paired per seed (± one standard error). "Victims" are
seats 1 to 3.

| Metric (victims unless named) | Frozen | L                    | B                    | L + B                | L + C                | L + C + P            |
| ----------------------------- | ------ | -------------------- | -------------------- | -------------------- | -------------------- | -------------------- |
| Score share %                 | 40.69  | 40.40 (-0.29 ± 0.53) | 39.41 (-1.29 ± 1.00) | 39.92 (-0.77 ± 0.97) | 40.44 (-0.26 ± 0.53) | 40.16 (-0.54 ± 0.61) |
| Seats alive at the end %      | 37.33  | 34.67 (-2.67 ± 1.07) | 32.89 (-4.44 ± 1.43) | 33.56 (-3.78 ± 1.50) | 36.00 (-1.33 ± 1.33) | 34.89 (-2.44 ± 1.55) |
| Cities, round 20              | 3.05   | 3.05 (-0.01 ± 0.01)  | 3.03 (-0.03 ± 0.01)  | 3.02 (-0.04 ± 0.01)  | 3.04 (-0.01 ± 0.01)  | 3.04 (-0.02 ± 0.01)  |
| Cities, round 30              | 2.40   | 2.42 (+0.02 ± 0.02)  | 2.33 (-0.08 ± 0.04)  | 2.37 (-0.04 ± 0.04)  | 2.40 (-0.01 ± 0.02)  | 2.38 (-0.02 ± 0.03)  |
| Cities, end                   | 1.56   | 1.52 (-0.04 ± 0.04)  | 1.43 (-0.13 ± 0.08)  | 1.48 (-0.08 ± 0.07)  | 1.51 (-0.05 ± 0.04)  | 1.48 (-0.07 ± 0.04)  |
| Leader's cities, end          | 9.66   | 9.81 (+0.15 ± 0.13)  | 10.04 (+0.38 ± 0.23) | 9.91 (+0.25 ± 0.23)  | 9.79 (+0.13 ± 0.11)  | 9.86 (+0.20 ± 0.13)  |
| Leader wins %                 | 73.33  | 74.67 (+1.33 ± 1.63) | 76.67 (+3.33 ± 2.58) | 75.33 (+2.00 ± 2.59) | 76.00 (+2.67 ± 1.88) | 75.33 (+2.00 ± 2.00) |
| Cities lost to the leader     | 2.27   | 2.29 (+0.02 ± 0.04)  | 2.38 (+0.10 ± 0.06)  | 2.33 (+0.06 ± 0.06)  | 2.29 (+0.02 ± 0.03)  | 2.31 (+0.04 ± 0.04)  |
| Cities taken from the leader  | 0.36   | 0.34 (-0.02 ± 0.01)  | 0.35 (-0.01 ± 0.02)  | 0.34 (-0.02 ± 0.03)  | 0.34 (-0.02 ± 0.01)  | 0.33 (-0.03 ± 0.01)  |
| of which retaken              | 0.04   | 0.04 (-0.01 ± 0.01)  | 0.04 (-0.01 ± 0.01)  | 0.03 (-0.01 ± 0.01)  | 0.04 (-0.01 ± 0.01)  | 0.04 (-0.01 ± 0.01)  |
| Victim-on-victim captures     | 0.87   | 0.86 (-0.01 ± 0.02)  | 0.88 (+0.01 ± 0.03)  | 0.88 (+0.01 ± 0.04)  | 0.88 (+0.01 ± 0.03)  | 0.84 (-0.03 ± 0.03)  |
| Rule triggers a match         |        | L 34.1               | B 6.4                | L 33.1, B 6.2        | L 33.8, C 9.6        | L 34.8, C 10.1       |
| Matches identical to frozen   |        | 74                   | 41                   | 29                   | 56                   | 44                   |

Every arm is within noise or worse; no metric moved the right way by more
than a standard error. Survival fell in every arm (L by 2.7 ± 1.1 points,
B by 4.4 ± 1.4). Between 29 and 74 of the 150 matches ended identical to
the frozen run; most of the others first differed between rounds 15 and 30.

**Why it did not help** (the likely reading; the harness measures only
outcomes). The leader rule does what it says: the victims' attack jobs
move onto the leader. But by round 10 to 15 the head-start seat already
fields the largest army, and each victim has two or three cities and three
to five units. Sending them at the leader trades them into its stack
sooner; the victims' captures of each other did not change (0.84 to 0.88
a seat in every arm). The coalition weighting commits seats that do not
move together: each plays its own turn, so the other seat's weight is
often gone or spent when the hits land. Rebuilding trains an attacker
where the city would have trained a guard onto its empty center, so the
threatened city has a weaker garrison and falls sooner (survival −4.4).

**Think time and head to head**: with no policy change there is nothing to
measure against the budget. For the push's closing summary, iteration
1's six `think` matches were run in one session, six at a time: first
with iteration 1's code (`1c318052`, the budget's policy) on every seat,
then twice with today's `main` (`969af254`, iteration 2's rules).
Today's columns are the mean of the two runs.

| Map              | Rounds | Iteration 1 mean | Iteration 1 p95 | Today mean | Today p95 |
| ---------------- | ------ | ---------------- | --------------- | ---------- | --------- |
| 4 seats, 16 x 16 | 1-14   | 31.7             | 85.8            | 34.4       | 95.7      |
| 4 seats, 16 x 16 | 15-40  | 160.5            | 547.7           | 177.2      | 557.2     |
| 4 seats, 16 x 16 | all    | 108.3            | 431.5           | 116.7      | 435.1     |
| 6 seats, 20 x 20 | 1-14   | 31.8             | 87.1            | 32.8       | 89.5      |
| 6 seats, 20 x 20 | 15-40  | 210.1            | 1065.6          | 226.4      | 1021.8    |
| 6 seats, 20 x 20 | all    | 128.7            | 614.0           | 144.0      | 808.7     |

Middle-game means are 8% to 10% above the budget's policy and the
middle-game p95 is within 2% (6 seats: 4% lower). The 6-seat all-rounds
p95 reads +32% for the reason iteration 2 gave: today's games keep more
seats alive into the middle game (227 middle-game turns against 200).
The iteration 1 code read 14% above its own published numbers on this
machine today, so compare the columns with each other.

**The confirmation game** (`play:text`, all four rules on). A head-start
match (seed 4040, Dry Land, Humans against Undead, Goblin and Martian
Normal AIs, Rival) was played by the policy to round 16 and continued by
hand as the Humans from there to round 20. At round 16 the board read
Humans 451 (5 cities), Martian 273 (4), Undead 137 (2), Goblin 123 (2).

- All three AI seats saw the Humans as the leader on every turn.
- The Goblin's campaign attacked the Humans on rounds 16 to 18, where
  frozen `main` sent it at the Undead. The Undead did the same on rounds
  19 and 20 (frozen `main`: at the Goblin).
- The Martian knew no hostile city and only explored, though its units
  killed a Raider of mine on round 18 with focus fire.
- I killed a Skeleton at Owlrest, took the village Yarrowick, trained
  Champions and killed a Ray Gunner and a Grunt. The two small seats had
  three to five units each: they turned on me, and it changed nothing.

That is the harness result in miniature: by the time a leader is clear,
the seats that turn on it have too little to hurt it.

**Commands** (session scratchpad, `sim-mleu4/`, not committed; iteration
3's harness with `base/` a frozen copy of `main` at `969af254`, and
`cand/`, `cand2/` and `cand3/` snapshots of the candidate). The candidates
read a temporary `globalThis.__mleu4` switch (the `MLEU4` variable, a list
of rule letters) and counted triggers through `globalThis.__mleu3`; both
hooks were removed with the rules. `foot4.py` prints the arms and the
paired differences, `same.py` the identical matches, `diag4.mts` the
victims' campaign jobs behind a leader, and `mkpt.mts` builds a
`play:text` session from a head-start match at a given round.

```text
python3 gen.py footO jobs_footO150.json 150 ; python3 gen.py footN jobs_footN150.json 150
./run.sh jobs_footO150.json footO150.jsonl 10
NEW_ROOT=$PWD/cand MLEU4=L ./run.sh jobs_footN150.json footN_L.jsonl 10   # B, L,B likewise
NEW_ROOT=$PWD/cand2 MLEU4=L,C ./run.sh jobs_footN150.json footN_LC.jsonl 10
NEW_ROOT=$PWD/cand3 MLEU4=L,C,P ./run.sh jobs_footN150.json footN_LCP.jsonl 10
python3 foot4.py footO150.jsonl footN_L.jsonl footN_B.jsonl footN_LB.jsonl footN_LC.jsonl footN_LCP.jsonl
python3 same.py footO150.jsonl footN_L.jsonl
tsx mkpt.mts 4040 DRY_LAND ORIGINAL,UNDEAD,GOBLIN,MARTIAN 16 pt/c2.json
npm run play:text -- state --session pt/c2.json
git archive 1c318052 src package.json tsconfig.json | tar -x -C base1   # iteration 1's code
./run.sh jobs_thinkO.json thinkB1.jsonl 6 $PWD/base1 ; python3 think.py thinkB1.jsonl
./run.sh jobs_thinkO.json thinkO.jsonl 6 ; python3 think.py thinkO.jsonl   # twice
```

### The AI strength push in summary (`pulp_wars-mleu`, iterations 1 to 4)

The user's complaint: once a player has a foothold, the Normal AI is
hopeless in the middle game. Four iterations of about three hours each
tried 15 candidate rules against a frozen `main`, by mirror head to head
(iteration 1) and then by a head-start harness that gives one frozen seat
the player's foothold (iterations 2 to 4).

- **What helped (kept, iteration 2):** the home guard (at war, up to 3
  home units answer an invader within 2 of an own city until they match
  it) and the wounded garrison (a hostile garrison at 3/4 HP or less is
  weak). Victims' score share +2.5 ± 1.5 points; AI seats alive at round
  40 against a head-start rival 42% to 49%.
- **What did not:** iteration 1's six mirror rules (none won head to
  head), iteration 3's retake, anti-feeding and finish-the-wounded rules,
  and iteration 4's leader, coalition, peace and rebuild rules. Every one
  was within noise or worse, most leaning worse.
- **What the evidence points to:** the collapse is a production gap more
  than a tactics gap. The head-start seat outproduces the victims by round 10 to
  15 and wins about three matches in four (73% here). Rules that change
  where the victims' few units go reshuffle the matches without closing
  the gap. A lost city sits under six or seven hostile units with fewer
  than three own units near it.
- **Think time:** today's `main` thinks 8% to 10% longer than the
  iteration 1 budget's policy in the middle game, with the p95 within 2%,
  measured in the same session (iteration 4's table). That is inside the
  +20% budget; the only policy change since is iteration 2's two rules.

**Next, if the push resumes:** production rather than routing. Iteration
1's list (production capacity, heavy units sooner, empty training slots)
is untried. Each candidate should be tested on staged positions before a
150-match paired harness, which resolves about ±0.5 to 1 point of the
victims' score share.

## AI strength, iteration 3: retake, feeding, finishing; no policy change (`pulp_wars-mleu.3`)

Iteration 3 took iteration 2's three play-log targets in turn: retaking lost
cities, piecemeal feeding, and finishing wounded units. Each became a rule
with a hand-built unit test that failed without it. Each was gated like
iteration 2 (a Normal army seat outside a mission), counted in the harness,
and measured on iteration 2's head-start harness. **None of them helped, so
all three were dropped. No rule, policy, or identity changed** (`main` at
`a6227f86`, `7r154`). This section records the evidence.

**Telemetry first** (16 head-start matches, frozen `main` on every seat,
victim seats only, 1,533 seat-turns). The harness gained four counters:

- **fed**: own units that hit without a kill and were dead by the seat's
  next turn;
- **woundLeft**: hostile units at a third of their HP or less, standing
  beside an own unit that did not attack;
- **missed kills**: a ready killing attack that was passed over for a Move
  of the same unit or for End Turn, and whose target was still alive at
  the end of the turn;
- **lost cities**: turns that began with a city the seat once owned now in
  another seat's hands.

| Counter                                                | Value                                       |
| ------------------------------------------------------ | ------------------------------------------- |
| Hits without a kill per seat-turn                      | 1.12                                        |
| Of those, the hitter died before its next turn ("fed") | 26% (0.29 units per seat-turn)              |
| Missed kills per seat-turn                             | 0.024 (13 at End Turn, 11 for a step aside) |
| Wounded hostile units left beside an idle own unit     | 0.040 per seat-turn                         |
| Lost-city turns (capital)                              | 369 (128)                                   |
| Hostile units within 2 of the lost city, mean          | 6.49                                        |
| Own units within 4 of it, mean                         | 2.65 (none in 133 turns)                    |
| Turns in which a unit next to it was attacked          | 29.8% (53% when 2+ own units were within 4) |
| Cities retaken                                         | 3                                           |

- **Missed kills are rare.** Almost all of them were filtered on purpose:
  the garrison rule (`armyGarrisonHoldsV7`) keeps a garrison from killing
  and advancing off its center while another hostile unit is near.
- **A lost city is held by the head-start seat's stack** (six or seven
  units around it), not by a lone occupier.

**The rules tried** (each against the frozen `main`, 48 head-start
matches, the same jobs):

- **F, piecemeal feeding** (`armyFeedsV7`). A hit is not made, and no Move
  is made into it, when all of these hold:
  - it does not kill;
  - the side's other hits this turn (`armyGangHitsV7`) do not finish the
    target either;
  - the visible enemies then kill the hitter (`visibleImmediateDamage` at
    the tile, against the HP left after the retaliation);
  - the share of the target's cost it takes is worth less than the
    hitter's cost.

  Exempt: a unit with Escape, a target on an own center, and a unit that
  has moved and dies where it stands anyway. It vetoed 4,965 unit-turns.
  It cut fed units by a quarter (0.29 to 0.22 a seat-turn), but the
  victims lost more cities. The chip that costs the unit still slows the
  head-start seat.

- **R, retake** (`armyRetakeCitiesV7`, `CampaignArmyFactsV7.retake`). A
  seat's lost original capital, or any hostile city within 4 of an own
  center and nearer to it than to any other city of its owner (the view
  keeps no record of a capture), counted 10 steps nearer when the
  campaign picks its fronts (`CAMPAIGN_RETAKE_STEPS_V7`). Such a city was
  known on 2,360 victim seat-turns, and units marched on it on 1,682 of
  them. Retakes stayed at 0.03 a seat: the army massed in front of a
  stack it could not beat, while the seat lost cities elsewhere.
- **K, the garrison's kill that steps it aside**
  (`armyGarrisonKillStepsAsideV7`). A garrison that would step off its
  center so its city can train (`armyVacatesCenterV7`) may instead kill
  the hostile unit on that tile and advance there. The kill was let past
  the garrison filters at `ARMY_VACATE_PRIORITY_V7 + 1`. It fired on 184
  unit-turns, and the kills missed for a step aside fell from 19 to 6, but
  the victims did no better.

| Head start (48 matches, 40 rounds) | `main` (frozen) | F            | R + K        | K            |
| ---------------------------------- | --------------- | ------------ | ------------ | ------------ |
| Victims' score share at the end    | 46.3%           | 44.1%        | 45.5%        | 45.1%        |
| Victim cities per seat, round 20   | 3.09            | 3.10         | 3.04         | 3.06         |
| Victim cities per seat, round 30   | 2.65            | 2.58         | 2.55         | 2.53         |
| Victim cities per seat, end        | 2.01            | 1.76         | 1.85         | 1.82         |
| Head-start seat's cities, end      | 8.29            | 9.06         | 8.69         | 8.83         |
| Victim seats alive at the end      | 46.5%           | 43.1%        | 45.8%        | 42.4%        |
| Head-start seat wins               | 66.7%           | 66.7%        | 68.8%        | 66.7%        |
| Cities lost to it per victim seat  | 1.99            | 2.26         | 2.15         | 2.13         |
| Taken from it per seat (retaken)   | 0.50 (0.03)     | 0.49 (0.06)  | 0.50 (0.03)  | 0.47 (0.05)  |
| Score share against `main`, paired | -               | -2.3 ± 2.9   | -0.8 ± 2.2   | -1.3 ± 2.3   |
| End cities against `main`, paired  | -               | -0.24 ± 0.21 | -0.15 ± 0.15 | -0.19 ± 0.17 |

(Paired: the mean per-seed difference ± its standard error.) Every column
is within noise of `main`, and every one leans the wrong way, so none was
kept. The frozen run's numbers differ from iteration 2's table because the
head-start seat now plays iteration 2's policy too.

**Think time and head to head**: with no policy change there is nothing to
measure. Iteration 1's budget and iteration 2's numbers stand.

**The confirmation game.** Iteration 2's game 1 was continued from its
round-16 save (`g1_r16.json`) with iteration 2's own commands for rounds
16 to 21, against the R + K build. The AI seats played move for move as
in iteration 2 through round 22:

- The Goblin, down to three units and two Orc Brutes, never went for its
  capital and trained only Orc Brutes.
- On round 21 its Brute killed a Raider and advanced off Urgzit's center,
  and the city trained another Brute onto it.
- The Martian killed a Fighter and a Knight on round 20 and two Knights on
  round 22.

None of the three rules found a decision to change there. By round 16 the
Goblin had nothing to retake with.

**What this says, ranked for iteration 4:**

1. **The measurement floor.** 48 head-start matches give a standard error
   of 2 to 3 points on the victims' score share, and one changed decision
   reshuffles a whole match. A rule worth +2 points needs about 200
   matches, or staged positions that isolate the decision (a lab or
   scene per rule) before a harness confirms it.
2. **Ganging up on the leader** (iteration 2's second item, still
   untried). The head-start seat wins two matches in three while the three
   victims keep fighting each other. It is the one lever that adds strength
   against the stack instead of trading it.
3. **Rebuilding, not routing.** A lost city sits under six or seven
   hostile units, with fewer than three own units within 4 tiles.
   Retaking it is a production problem, and the training side is still
   untried. A city's trained unit always starts as the garrison of its
   center, which is why threatened cities train Guards. Candidates:
   training attackers away from the front, and the empty slots of
   iteration 1.
4. **Chips are not the leak.** Stopping exposed hits made the victims
   weaker. The opposite may be worth a try: commit sooner where the
   group's hits kill (the focus and the gang hits).
5. **The garrison's advancing kill** (confirmation game, round 21): a
   defended center still loses its garrison to a kill that advances when
   no other hostile unit is near (the filter only holds it when one is).
   It is harmless while the city trains a replacement at once, as it did
   here.
6. Iteration 1's list still stands: production capacity, heavy units
   sooner, and plinking.

**Commands** (session scratchpad, `sim-mleu3/`, not committed; iteration
2's harness with `base/` a frozen copy of `main` at `a6227f86`).
`h2h.mts` gained:

- the `fed`, `chips`, `woundLeft` and `lost` telemetry;
- the missed-kill check (`MISSK=1`; harness time only, outside the timed
  policy call);
- a per-match `trig` count of the rule triggers. The candidates counted
  them through a temporary `globalThis.__mleu3` hook, removed with them.

`tel3.py` reads the telemetry and `paired.py` the per-seed differences.
`g1plan.py` prints iteration 2's game 1 commands of a round as `play:text`
ids.

```text
python3 gen.py footO jobs_footO.json 16   # + the 32 _b jobs: jobs_footO48.json, jobs_footN48.json
./run.sh jobs_footO48.json footO48.jsonl 10
MISSK=1 ./run.sh jobs_footO16.json telO16.jsonl 10 ; python3 tel3.py telO16.jsonl
MISSK=1 ./run.sh jobs_footN48.json footN_F.jsonl 10    # likewise footN_RK, footN_K
python3 foot.py footO48.jsonl footN_F.jsonl footN_RK.jsonl footN_K.jsonl
python3 paired.py footO48.jsonl footN_K.jsonl ; python3 tel3.py footN_K.jsonl
cp pt/g1_r16.json pt/g3.json ; ./pt.sh g3 do $(python3 g1plan.py 16) --end   # rounds 16 to 21
```

## AI strength, iteration 2: the home guard and the wounded garrison (`pulp_wars-mleu.2`)

Iteration 1 found that new-against-old mirror matches stay even, so this
iteration started from how a player beats the Normal AI: two `play:text`
games as a competent player, then a harness that gives one frozen seat a
head start (the player's foothold) and asks whether the other seats hold.

**What the games showed.** Game 1: Humans against Undead, Goblin and
Martian Normal AIs (Dry Land 16 x 16, seed 21, Rival).

- Rounds 9 to 13: the Goblin fed its Fighters and Wolf Riders into the
  player's units one or two at a time; about nine Goblin units died for one
  Raider.
- Rounds 10 and 13: the Goblin capital was empty, then held by one Wolf
  Rider, while its army was away. Two Raider charges on round 14 killed the
  garrison and took the capital on round 15. No unit came back for it, and
  the Goblin never tried to retake it (rounds 15 to 23).
- After the capital fell, the Goblin's last cities trained only Orc Brutes.
  On rounds 19 and 21 a Brute left a center to chase a Raider, and the
  Goblin lost Skragg (rounds 16 and 17) to charges.
- Round 12: two Wolf Riders left a 6-HP Raider beside them alone.
- The Martian was the competent seat. It focus-fired exposed Knights
  (rounds 19 and 20), at once retook the two cities a Knight chain had
  taken (rounds 22 and 23), and eliminated the Undead (round 23).

Game 2: Martians against Human and Dinosaur AIs in Cooperative (Dry Land
14 x 14, seed 33). The coalition overran the player's western cities by
rounds 9 and 10 with good focus fire. On round 7 a Human Fighter that could
have finished a 1-HP Grunt walked next to an empty city instead. The game
was lost early and stopped at round 10. The early game is strong; the
"foothold, then crush" collapse is the seat that is already under the
player's army.

**The head-start harness** (`foot` jobs, below; frozen `main` on every
seat first). Seat 0 gets 25 Coins on round 10 and 5 Coins a turn after.
Over 48 matches it wins 72.9%, and each other seat loses 2.16 cities to it
and retakes 0.03 of them.

Telemetry over the first 8 matches:

- 122 victim turns began with a hostile unit on an own center. The
  occupier was attacked in 62 and killed in 32.
- In 35 of them no own unit stood within 2 tiles.
- Empty centers with a hostile beside them were rare: 40 in 779 seat-turns,
  4 with the hostile adjacent.

One traced case (seed 4003, the Human seat, round 8): an Undead Fighter
stood on a Human city. Its only neighbour, a wounded Fighter, healed,
because its attack would have died. The rest of the army was on its way to
enemy cities, and the city fell. The cause is the campaign plan: once an
enemy city is known, it sends **one** responder per invader
(`CAMPAIGN_INVADER_RESPONDERS_AT_WAR_V7`) and marches every other unit on
the enemy.

**The fixes.** Both apply only to a Normal army seat outside a mission,
the same gate as the scouting and crush rules (`armyAggressionForV7`
enabled, map type not `MISSION`). Easy and missions keep the old rules.

1. **Home guard** (`src/ai/v7-campaign.ts`, `CampaignArmyFactsV7.homeGuard`).
   At war, the plan assigns responders to an invader within 2 of an own
   center until their summed field strength (`armyFieldStrengthV7`) matches the
   invader's: 100% (`CAMPAIGN_HOME_GUARD_RATIO_V7`), or 200% when the
   invader stands on an own center (`CAMPAIGN_HOME_GUARD_CENTER_RATIO_V7`).
   It sends at most `CAMPAIGN_INVADER_RESPONDERS_V7` (3) units, always at
   least the old one, and only units within the old 6 route steps. A RUSH
   seat is unchanged (only its reserve defends).
2. **The wounded garrison** (`armyWeakGarrisonV7` in `src/ai/v7.ts`). A
   hostile garrison on a city without Walls, with two own units within 3
   tiles, counts as weak at three quarters of its HP or less (was half). The
   group beside it then storms it as before.

The home guard alone was measured on the first 16 matches. It raised the
victims' score share from 38.3% to 39.6% but left them with 1.35 cities at
the end against 1.38. The two rules together are what is kept:

| Head start (48 matches, 40 rounds) | `main` (frozen) | Iteration 2 |
| ---------------------------------- | --------------- | ----------- |
| Victims' score share at the end    | 44.1%           | 46.6%       |
| Victim cities per seat, round 20   | 3.14            | 3.11        |
| Victim cities per seat, round 30   | 2.57            | 2.54        |
| Victim cities per seat, end        | 1.82            | 1.97        |
| Head-start seat's cities, end      | 8.85            | 8.42        |
| Victim seats alive at the end      | 42.4%           | 48.6%       |
| Head-start seat wins               | 72.9%           | 68.8%       |
| Cities lost to it per victim seat  | 2.16            | 2.02        |
| Cities taken back from it per seat | 0.48            | 0.50        |

Per seed, the victims' score share moved +2.5 points (standard error 1.5).
It was better on 21 seeds and worse on 16. On the 32 matches of the second
batch, turns that began with an own center occupied fell from 481 to 424.
The gain is real but small. **The head start still wins two matches in
three**, and the victims rarely retake anything (0.03 to 0.05 retaken a
seat).

**No regression head to head** (iteration 1's `ffa`, 8 seeds, each played
`NONO` and `ONON`, 16 matches). The new side wins 56.2% and holds 51.0% of
the score and 50.4% of the cities at the end (49.8% and 50.3% at round 20).

**Think time** (iteration 1's six `think` matches, every seat the new
policy and then every seat frozen `main`, both run six at a time in the
same session; the new run went first). The frozen run read about 20% above
iteration 1's baseline on this machine that day, so compare the columns
with each other.

| Map              | Rounds | Frozen mean | Frozen p95 | New mean | New p95 |
| ---------------- | ------ | ----------- | ---------- | -------- | ------- |
| 4 seats, 16 x 16 | 1-14   | 35.1        | 94.8       | 35.7     | 102.7   |
| 4 seats, 16 x 16 | 15-40  | 167.9       | 557.4      | 182.2    | 584.3   |
| 4 seats, 16 x 16 | all    | 114.1       | 456.6      | 120.0    | 442.3   |
| 6 seats, 20 x 20 | 1-14   | 34.0        | 98.1       | 33.9     | 108.6   |
| 6 seats, 20 x 20 | 15-40  | 215.8       | 1117.7     | 234.7    | 1055.5  |
| 6 seats, 20 x 20 | all    | 132.8       | 618.4      | 149.3    | 839.9   |

Every phase is within +20% on the mean and the p95: middle-game means are
+9%, and the 6-seat middle-game p95 is 6% lower. The 6-seat all-rounds
p95 reads +36% only because the new games keep more seats alive into the
middle game: 227 middle-game turns against 200. The rules add one strength
sum per responder to the plan and change one threshold.

**The confirmation game.** Game 1's session at round 16 was continued
against the new AI with the same opening moves. The Goblin again did not
retake its capital or Skragg (taken round 17), and its last city trained
Orc Brutes. The exploit against the seat that is already broken still
works: the home guard only helps while there are units to send. The
Martian again punished a careless Knight and Fighter push on round 20 (two
units lost for nothing). The new rules change the defence of a seat that
still has an army near home, not the collapse of one that does not.

**What did not change and is next** (ranked, for iteration 3):

1. **Rebuilding after a loss.** A seat that loses its capital trains only
   Guard-role units and never counterattacks (game 1, the Goblin). It
   needs a retake plan for a lost city: mass the units within reach, train
   attackers in the nearest city, and strike when the occupier can be
   killed.
2. **Ganging up on the leader.** In free-for-all the victims keep fighting
   each other while the head-start seat grows. Seats behind a clear leader
   could weigh the leader's units and cities as the preferred target.
3. **Piecemeal feeding.** Units walk into the player's units one at a time
   (game 1, rounds 9 to 13). The commit check is per position; a seat that
   is losing the exchange there should pull back to its group rather than
   trickle in.
4. **Finishing wounded units.** A Fighter that could finish a 1-HP unit
   (game 2, round 7) and Wolf Riders beside a 6-HP Raider (game 1, round 12) did something else.
5. Iteration 1's list still stands: production capacity, heavy units
   sooner, and plinking.

**Commands** (session scratchpad, `sim-mleu2/`, not committed; it is
iteration 1's harness with a frozen copy of `main` at `1c318052` in
`base/`). `h2h.mts` gained the head-start fields (`bonusSeat`, `bonusFrom`,
`bonusOnce`, `bonusPerTurn`), a capture log, and occupied-center telemetry.
`gen.py` gained the `footN`/`footO` kinds: 4 seats on 16 x 16, seeds from
4000, maps and factions rotated, seat 0 frozen with the head start, the
others all `N` or all `O`. `foot.py` reads the result, and `occ.py` the
occupied-center telemetry.

```text
python3 gen.py footO jobs_footO.json 16 ; python3 gen.py footN jobs_footN.json 16
./run.sh jobs_footO.json footO.jsonl 10 ; ./run.sh jobs_footN.json footN.jsonl 10
python3 foot.py footO.jsonl footN.jsonl ; python3 occ.py footN.jsonl
python3 gen.py ffa jobs_ffa.json 8 ; ./run.sh jobs_ffa.json ffa.jsonl 10 ; python3 h2h.py ffa.jsonl
python3 gen.py think jobs_think.json   # then the same jobs with every seat N, and every seat O
./run.sh jobs_thinkN.json thinkN.jsonl 6 ; ./run.sh jobs_thinkO.json thinkO.jsonl 6
python3 think.py thinkO.jsonl ; python3 think.py thinkN.jsonl
cp pt/g1_r16.json pt/g1c.json ; npm run play:text -- do <commands> --end --session pt/g1c.json
```

The second batch of 32 head-start matches (seeds 4016 to 4047) used the
same jobs with the seed, the map and the five factions rotated per seed.

## AI strength, iteration 1: think-time budget, mid-game diagnosis, no policy change (`pulp_wars-mleu.1`)

The first iteration of the AI strength push (`pulp_wars-mleu`): the user
finds that once he has a foothold the Normal AI collapses in the middle
game, and asks that its thinking time stay about where it is. This
iteration measured the think-time budget, built a head-to-head harness
(new policy against a frozen copy of `main` in the same match), traced the
middle game, and tried six candidate rules. None of them won head to head
clearly enough to keep, so **no rule, policy, or identity changed**
(`main` at `5ad4fe48`, `7r154`); this section records the budget, the
evidence, and what was tried.

**The think-time budget** (the baseline every later iteration must stay
within, +20% on the mean and the p95). Wall-clock milliseconds of
`chooseNormalCommandV7` summed over one AI turn, `main`'s policy on every
seat, Domination, curiosities on, 40 rounds (a match ends earlier when seat
0 is eliminated), six matches run six at a time on a 10-core Apple Silicon
machine (Node 24): 4 seats on 16 x 16 (Dry Land, Pangea, Continents, Lakes;
seeds 901 to 904, factions rotated over Humans, Undead, Goblins, Martians,
Dinosaurs) and 6 seats on 20 x 20 (Dry Land 911, Pangea 912).

| Map              | Rounds | AI turns | Mean ms | p95 ms | Max ms |
| ---------------- | ------ | -------- | ------- | ------ | ------ |
| 4 seats, 16 x 16 | 1-14   | 224      | 29.2    | 77.3   | 182.1  |
| 4 seats, 16 x 16 | 15-40  | 329      | 141.1   | 477.5  | 2140.3 |
| 4 seats, 16 x 16 | all    | 553      | 95.8    | 376.4  | 2140.3 |
| 6 seats, 20 x 20 | 1-14   | 168      | 28.2    | 74.5   | 514.1  |
| 6 seats, 20 x 20 | 15-40  | 200      | 192.4   | 903.8  | 3439.7 |
| 6 seats, 20 x 20 | all    | 368      | 117.4   | 514.8  | 3439.7 |

The numbers depend on load (ten processes at once read about 60% higher:
mid game 4 seats 239.7 mean, 856.5 p95) and on the match's course, since a
changed policy plays other games. A later iteration compares like with
like: the same command at the same parallelism, and the paired bench
(`bench: true` jobs, below), which plays every third round's turns from the
same state with both policies. The bench has an order bias (the policy
that plays first runs colder): K3 below, which needs 10 Coins of income
and so rarely fires before round 15, read 32% slower than `main` in
rounds 1 to 14 (54.0 against 40.9 ms), so read it per phase and against
that offset, or run it twice with the order swapped.

**The head-to-head harness** (session scratchpad, `sim-mleu1/`, not
committed): `h2h.mts` plays one match per job with the worktree's engine;
each seat dispatches to the worktree's policy (`N`) or to a frozen copy of
`main`'s `src/` (`O`, `sim-mleu1/base/`), so both play in the same match.
Jobs (`gen.py`): `ffa`, 4 seats on 16 x 16, seeds from 1000, maps Dry
Land, Pangea, Continents, Lakes in turn, factions rotated over the five
balanced factions, each seed played `NONO` and `ONON` (seat-swapped);
`duel`, 2 seats on 14 x 14, seeds from 2000, `NO` and `ON`; `big`, 6 seats
on 20 x 20, seeds from 3000, `NONONO` and `ONONON`. 40 rounds. `h2h.py`
reports the new side's win rate (the top score at the end, or the
outcome's winner), its share of the score and of the cities at the end and
at rounds 20 and 30. The harness also records per-turn telemetry
(unspent Coins, spending by command kind, units and unit slots, trained
roles, research, kills, units hit and left alive, units beside an empty
hostile center); `diag.py`, `empty.py`, `pf.py`, `think.py` and
`bench.py` read it. `LEVEL_JSON` overrides the new side's aggression level
(`setArmyAggressionV7`) without a code change.

**Diagnosis.** Sixteen 4-seat matches of `main` against itself (seeds 1000
to 1015), means per seat-turn:

| Rounds | Unspent Coins | Spent | on research | on training | Units / slots | Kills | Hit, left alive |
| ------ | ------------- | ----- | ----------- | ----------- | ------------- | ----- | --------------- |
| 1-10   | 1.9           | 4.9   | 2.1         | 1.3         | 4.9 / 6.4     | 0.25  | 0.19            |
| 11-20  | 2.2           | 8.0   | 3.7         | 2.1         | 8.6 / 11.2    | 0.77  | 0.78            |
| 21-30  | 2.2           | 13.0  | 6.2         | 2.9         | 12.3 / 16.1   | 1.20  | 1.14            |
| 31-40  | 2.7           | 21.7  | 5.0         | 6.6         | 18.1 / 24.1   | 1.75  | 1.33            |

Units trained per seat-turn, by role: rounds 11 to 20 Fighter 0.35, Guard
0.23, Marksman 0.17, Raider 0.08, heavy (`SWORDSMAN` role) 0.00; rounds 21
to 30 Fighter 0.32, Guard 0.22, Marksman 0.14, Raider 0.11, heavy 0.09,
Catapult 0.08, Knight 0.01. The first heavy unit of a Human seat came in
round 60 on average (99 counted for never in 40 rounds), an Undead seat's
in round 86.

- **Not hoarding.** The seats end their turns with about 2 Coins; the
  economy is spent.
- **Research takes half the spending in the middle game** (6.2 of 13 Coins
  a turn in rounds 21 to 30, 2.9 on units) while a quarter of the unit
  slots stand empty. Part of the slack is structural: a city trains only
  onto an empty center, and garrisons stand on centers.
- **Weak units in the middle game.** Fighters and Guards are still most of
  what is trained in rounds 21 to 30, and the heavy unit, Catapults, and
  Knights come after round 30: the research order reaches the heavy
  technology late (a traced Human seat researched Fortification in round
  19, Engineering in 21, Armoury in 25 and trained its first Champion in
  27, Fighters until then).
- **Plinking.** In the trace a lone Marksman shot a full-HP Guard on a city
  center for 3 a turn for three rounds while the Guard healed, until a
  second Marksman joined; the center then stood empty and nothing captured
  it (seed 1000, seat 0, rounds 19 to 25). Units beside an empty hostile
  center at the end of their side's turn: 0.05 per seat-turn in rounds 11
  to 20, 0.09 in 21 to 30, 0.13 in 31 to 40; the step onto an empty center
  is already priority 1290 when the unit can still move.
- **Hand play** (`LAB_UNDEAD_MID`, the agent as the Undead against the
  Human AI, rounds 1 to 4): the AI played the middle game well
  tactically. It focus-fired a Zombie that stepped into reach (two
  Catapults and a Marksman, dead in one turn), shelled the next one from
  outside its reach, kept its Knights back, and spent its Coins on two
  Monuments (both cities to level 3). The labs are mission setups, so a
  rule gated off in missions does not show there. A generated match the
  agent played passively (Humans against the Goblin AI, 14 x 14, seed 7)
  was lost by round 23: the early pressure is real.
- **AI against AI the seats are even.** Rules that fire only when a side
  outweighs another (the dominance and crush waves) never fired in these
  matches: the `HIGH` level with waves of 3 (`dominanceWave` 3,
  `dominanceWaveOut` 2) replayed all 72 matches identically. Turning the
  aggression of `pulp_wars-181t` off (`CURRENT`) lost both seat-swapped
  duels of a first check (21.5% of the score), so that work holds.

**What was tried** (each against the frozen `main`, same jobs; dropped):

| Candidate                                                                                                                          | Matches                 | New win % | Score % | Cities % | Kept |
| ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------- | --------- | ------- | -------- | ---- |
| E1: production value adds `2 x (3 x attack2 + defense2) x maxHp / 40` and halves the per-Coin penalty at 10 Coins of income        | 32 ffa + 40 duel        | 50.0      | 49.9    | 49.5     | no   |
| K1: at war, training before research until every slot is filled (was two thirds) at 10 Coins of income                             | 32 ffa                  | 50.0      | 48.7    | 48.1     | no   |
| K2: an alert seat trains at the training priority at 10 Coins of income                                                            | 32 ffa + 40 duel        | 50.0      | 50.0    | 50.0     | no   |
| V1: dominance waves of 3 (`dominanceWave` 3, `dominanceWaveOut` 2)                                                                 | 32 ffa + 40 duel        | 50.0      | 50.0    | 50.0     | no   |
| K3: at 10 Coins of income the research target is the heavy unit's technology chain (`SWORDSMAN` role) before the rest of the order | 80 ffa, 40 duel, 12 big | 51.5      | 50.4    | 50.7     | no   |
| K3b: K3 at 7 Coins of income                                                                                                       | 32 ffa + 40 duel        | 52.8      | 49.6    | 50.2     | no   |

- E1 and K2 changed nothing that matters: the production choice of an
  alert army seat is the class share (`armyRoleScoreV7`, the dearest unit
  of the class it lacks), not the production value E1 changed, and an
  alert seat already trains at the training priority by the earlier
  conditions of `armyTrainingPriorityV7`. K1 fired only on Continents.
- K3 was the one that changed play: heavy units trained by round 30 per
  seat rose from 1.38 to 3.48 for Humans, 0.19 to 1.33 for the Undead and
  1.00 to 1.45 for Dinosaurs (Goblins 0.48 to 0.29, Martians 0.57 to
  0.76). Head to head it won 55% of the 80 four-seat matches (51.3% of the
  score, 52.3% of the cities; Dry Land 60% and 57.1% of the cities) but
  47.5% of the 40 duels (49.5% of the score) and 41.7% of the twelve
  6-seat matches (46.7% of the score). Over all 132 matches 51.5%, 50.4%
  of the score: no measurable gain, so it was dropped (it also moved two
  tuned pins: the Dinosaur seat's due Spitters in
  `ruleset-v7-dinosaur-step2.test.ts` and the recorded Human research in
  `ruleset-v7-goblin-pass.test.ts`, both to Engineering). Its paired bench
  read +16% mean, +12% p95 in the 4-seat mid game (185.6 to 212.3, 613.2
  to 687.8 ms), within the order bias above.

**Next, ranked for iteration 2.**

1. **Test against a foothold, not a mirror.** AI against AI the seats stay
   even and middle-game rules rarely fire; the user's problem is a strong
   opponent. Give the harness an opponent with a head start (the
   `--ai-head-start` Coins for seat 0 only, or `main`'s policy with extra
   Coins) and measure whether the new policy holds and retakes cities
   against it.
2. **Production capacity in the middle game.** A quarter of the slots stand
   empty while research takes half the Coins; measure how often a city
   with a free slot has its center occupied by its own garrison, and train
   by stepping the garrison aside (`armyStepsAsideToTrainV7` exists for
   threatened cities).
3. **Heavy units sooner, without the 6-seat loss.** K3 put heavy units on
   the board but lost on big maps; try it only while the seat is at war
   with a known neighbour, or after the faction's first two units.
4. **Plinking and empty centers.** A lone ranged unit chips a healing
   garrison for turns; gather a kill (two shooters or a siege unit) before
   firing at a center, and keep a capturer's Move for the center the
   shots will empty (`armyStormWaitsV7` covers stormers only).
5. **Martian dominance in the AI matches.** In the mirror matches the
   Martian seat took 58% to 60% of the score of its matches and 7 cities
   on average (Dinosaurs 36%, Humans 29%, Undead 26%, Goblins 21%): either
   the Martian AI plays its faction best or the faction is strong for an
   AI. Worth a look before tuning the others against it.

Commands (from the worktree; `run.sh` sets `PATH`, `NEW_ROOT` (the
worktree) and `OLD_ROOT` (`sim-mleu1/base`), and runs N processes):
`python3 gen.py think jobs_think.json` then `./run.sh jobs_think.json
think_base.jsonl 6` and `python3 think.py think_base.jsonl` (the budget);
`python3 gen.py ffa jobs_ffa.json 16` (or `40`), `python3 gen.py duel
jobs_duel.json 20`, `python3 gen.py big jobs_big.json 6`, `./run.sh
jobs_ffa.json out.jsonl 10` and `python3 h2h.py out.jsonl` (head to head);
`LEVEL_JSON='{"dominanceWave":3,"dominanceWaveOut":2}' ./run.sh ...` (an
aggression variant); `bench: true` jobs (`jobs_bench.json`) and `python3
bench.py bench.jsonl` (paired think time); `TRACE=1 TRACE_SEAT=0
TRACE_FROM=18 TRACE_TO=24` traces one seat's commands.

## The crush: every unit on the weak seat, no errands (`pulp_wars-b0ax`)

The follow-up of `pulp_wars-q23w` (below): in Cooperative matches against a
puny player the allies knew one of his cities by about round 7 and took it
only around round 13. No rule changed and the identity did not move;
everything is read from the seat's public view, nothing is remembered
between decisions, and nothing draws from the PRNG.

**Diagnosis** (traced matches of the harness below, on `main` at `7r154`):

- **The siege phase is short; the gathering is long.** In the 36 puny
  matches the first AI unit stood within two tiles of the city that fell
  first in round 8.0 (the city was known in 7.4), three AI units in round
  9.9, and the city fell in 12.8. Part of that is the walk (Fighters
  cover a tile a round, the player's city is 7 to 9 tiles off), part the
  rules below.
- **The opening's "villages first" held the army back until round 10.** An
  army seat (Human, Martian, Dinosaur, Ice Folk, Dwarf, Candy, Cult) that
  knew a free village within six tiles of its center made no Move into
  an enemy's reach outside its own land in rounds 1 to 10, so its units
  stood two or three tiles from the player's garrison (seed 101: a Candy
  Fighter on (3, 5) had a 1177 Move next to the player's center and the
  filter dropped it).
- **The allies split and peeled off.** Each seat picked its own front
  (seed 101: Candy marched on one player city, the Ice Folk on another),
  and dominant seats kept four of six units on villages (seed 109).
- **The terrain and the empty centers.** On mountain-ringed player cities
  (seeds 101, 109) the one tile beside the center is held by a wounded
  unit that heals, and the rest queue behind it; a garrison killed by a
  ranged shot was not replaced the same turn (0.8 times a match), and the
  puny player trained a new one. In the weak matches the player's city
  often stood empty for rounds with AI units beside it (seed 118: a Dwarf
  Raider next to the empty center scored the step onto it as an ordinary
  march Move, 700, and went elsewhere; not changed here). A rule that let
  a capturer keep its Move whenever the seat's own hits (melee and
  Move-and-attack too) kill a crushed seat's garrison was tried and
  changed nothing measurable (puny 12.2, weak 11.3); it was dropped.

**The rules** (a Normal seat outside missions; Easy plays as before):

| Rule              | Where                                                      | What                                                                                                                                                                                                                                                                                                                   |
| ----------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The crush         | `src/ai/v7.ts` (`armyCrushedSeatsV7`, `armySideWeightsV7`) | the side (own and allied fighting land and embarked units, `armyUnitStrengthV7`) crushes the hostile seats it knows a city of when it weighs at least `crushPercent` (`HIGH` 300, `CURRENT` and `MODERATE` off) of each of them (its visible units, at least 30 for each known city, as for dominance); otherwise none |
| Every unit        | `src/ai/v7-campaign.ts` (`CampaignArmyFactsV7.crush`)      | while a crushed seat's city is known and an own land unit or center can walk to it, the seat plays the mission directive `RUSH`: every free unit marches at once (waves of one), and no unit takes a village, a chest, or a scouting job; only the reserve answers invaders; fronts are sized and raids sent as before |
| The same city     | `crushTargetV7`, `CAMPAIGN_CRUSH_DISTANCE_CAP_V7` (12)     | of those cities, the one with the least weight of distance from the side's fighting land units (own and allied, each counted at most 12 tiles off), ties by city id, is the preferred front, as if the seat were at war there already (`CAMPAIGN_FRONT_WAR_STEPS_V7`): the allies read the same units and converge     |
| No villages first | `armyVillagesFirstV7`                                      | the opening's "villages first" hold (rounds 1 to 10) is off while the side crushes a hostile seat                                                                                                                                                                                                                      |

`armyDominantV7` now reads the same weights (`armySideWeightsV7`, cached
per decision); its result is unchanged. The crush needs every known
hostile seat crushed because the army chooses its front by reach, not by
weakness (tuning 7, `ruleset-v7-tuning-7.test.ts`); a first form that
assaulted one crushed seat's city with the mission directive `ASSAULT`
broke that and the sizing of a second front, and played the same in the
Cooperative matches (the threshold table below).

**Measurements.** The harness of `pulp_wars-q23w` (the Normal policy on
every seat; not committed), at `7r154`, with 36 Cooperative matches
instead of 18 (seeds 101 to 124 with three AI seats against seat 0, 201
to 212 with two; Dry Land, Pangea and Lakes, 12 each), seat 0 "puny"
(trains only below four units, 40 rounds) or "weak" (never trains, 30
rounds). Free-for-all: 12 matches, four seats, Dry Land, Pangea and
Continents, seeds 301 to 312, 40 rounds. Baseline: `main` (`5c8c0575`)
from a snapshot of its source. Means per match; a round never reached
counts as the cap plus one.

| Run          | Maps     | player city known | first city taken | eliminated | AI units lost |
| ------------ | -------- | ----------------- | ---------------- | ---------- | ------------- |
| puny, before | all 36   | 7.4               | 12.8             | 17.9       | 6.1           |
| puny, before | Dry Land | 7.6               | 14.3             | 18.7       | 5.5           |
| puny, before | Pangea   | 6.7               | 10.0             | 15.2       | 4.2           |
| puny, before | Lakes    | 7.8               | 14.0             | 19.9       | 8.5           |
| puny, after  | all 36   | 7.4               | 12.1             | 17.0       | 5.8           |
| puny, after  | Dry Land | 7.6               | 11.8             | 15.8       | 5.1           |
| puny, after  | Pangea   | 6.7               | 9.8              | 14.8       | 3.8           |
| puny, after  | Lakes    | 7.8               | 14.6             | 20.2       | 8.5           |
| weak, before | all 36   | 7.6               | 11.4             | 15.0       | 2.6           |
| weak, before | Dry Land | 7.8               | 11.0             | 13.8       | 2.7           |
| weak, before | Pangea   | 6.8               | 10.2             | 13.8       | 1.6           |
| weak, before | Lakes    | 8.2               | 13.2             | 17.4       | 3.7           |
| weak, after  | all 36   | 7.6               | 11.1             | 14.8       | 2.4           |
| weak, after  | Dry Land | 7.8               | 10.8             | 14.2       | 2.7           |
| weak, after  | Pangea   | 6.8               | 9.7              | 13.5       | 1.2           |
| weak, after  | Lakes    | 8.2               | 12.8             | 16.8       | 3.2           |

The threshold (`crushPercent`, set with `setArmyAggressionV7` in the
harness), swept on the first form (one-city `ASSAULT`):

| Crush threshold       | puny first city | puny eliminated | puny lost | weak first city | weak eliminated | weak lost |
| --------------------- | --------------- | --------------- | --------- | --------------- | --------------- | --------- |
| off (before)          | 12.8            | 17.9            | 6.1       | 11.4            | 15.0            | 2.6       |
| 200, one-city assault | 12.1            | 17.0            | 5.8       | 11.2            | 14.9            | 2.2       |
| 300, one-city assault | 12.1            | 16.9            | 5.8       | 11.1            | 14.9            | 2.3       |
| 500, one-city assault | 12.0            | 17.3            | 6.0       | 11.2            | 15.0            | 2.4       |
| 300, rush (shipped)   | 12.1            | 17.0            | 5.8       | 11.1            | 14.8            | 2.4       |

| Free-for-all | attacks a round | chip deaths | AI units lost | cities taken | decided by round 40 | deciding round |
| ------------ | --------------- | ----------- | ------------- | ------------ | ------------------- | -------------- |
| before       | 4.8             | 2.2         | 89.7          | 7.9          | 4 of 12             | 37.3           |
| after        | 5.2             | 2.1         | 92.5          | 9.0          | 4 of 12             | 37.4           |

| Easy Cooperative (8, weak) | first attack on seat 0 | first city taken | eliminated |
| -------------------------- | ---------------------- | ---------------- | ---------- |
| before                     | 10.1                   | 13.1             | 17.0       |
| after                      | 10.1                   | 13.1             | 17.0       |

**What it bought.** Against the puny player the first city fell 0.7 rounds
sooner (12.8 to 12.1; Dry Land 14.3 to 11.8) and he was eliminated about a
round sooner, with fewer AI units lost (6.1 to 5.8); against the weak
player 0.3 rounds sooner, with fewer losses. Lakes did not improve (14.0
to 14.6 against the puny player, within the noise of 12 matches): there
the march is a sea crossing. The free-for-all took more cities (7.9 to
9.0) at a few more units lost (89.7 to 92.5); Easy replayed identically.
The goal, the first city clearly sooner, was met on Dry Land only: once
the seats know the city, the walk of Fighters from home and the turn a
capture takes leave about four rounds, and the rules here only take the
detours out of them. 200, 300 and 500 played alike; 300 is the middle.

Commands (the harness in the session scratchpad, `sim-b0ax/`; `run.sh`
sets `PATH` and `PW_ROOT`, a snapshot of the worktree's source or the
`base/` snapshot of `main`): `COOP_N=24 COOP3_N=12 ./run.sh <tag> puny 9`
(that is, `HUMAN=puny ROUNDS=40 node batch.mjs coop HIGH <tag>-puny.jsonl 9`),
`COOP_N=24 COOP3_N=12 ./run.sh <tag> weak 9`, `./run.sh <tag> ffa 9`,
`./run.sh <tag> easy 9`, with `LEVEL_JSON='{"crushPercent":200}'` for the
sweep; `node summary.mjs`, `python3 permap.py`, `python3 phase.py` and
`python3 tables.py` read the results.

**Tests.** `tests/unit/ruleset-v7-crush-ai.test.ts`, on the three-seat
open arena (Cooperative, one known player city, his villages kept): five
Fighters against a player with no unit all take the `ATTACK` job on his
capital (`CURRENT`, Easy and `HIGH` with the crush off still take villages
or scout); against four player Fighters there is no crush and the errands
stay; both allied seats march on the same city; in the opening a crushing
seat's Fighter may step into the player's reach outside its land, which
"villages first" refuses with the crush off; the decision is
deterministic.

**Pins moved.** A crushing seat keeps no scout and takes no village, so:
`ruleset-v7-early-aggression-ai.test.ts` (five Fighters next door march
with five, was four and a scout); `ruleset-v7-finding-ai.test.ts` (the
dominant seat at war keeps its one scout with the crush off; with it, none);
`ruleset-v7-campaign-ai.test.ts` (four Knights against two empty seats
converge on (11, 2), the nearer by city id, was (11, 11));
`ruleset-v7-martian-ai.test.ts` (the Saucer's beam of a fresh Grunt is
read with the crush off: with it, the Grunt freed from the village errand
is beamed first); the late public view decision
(`scripts/ruleset-v7-late-public-view-contract.ts` and its revision-12
ordinal copy in `ruleset-v7-normal-policy.test.ts`: two units' Moves now
progress toward the march, the command and the candidate count are
unchanged); the reader audits classify `armySideWeightsV7` and
`crushTargetV7` (`tests/fixtures/v7-unit-reader-classes.ts`) and count one
more land-form test in `src/ai/v7-campaign.ts`.

## Finding the enemy: leads, remote land, one scout at war, assault landings (`pulp_wars-q23w`)

The follow-up of `pulp_wars-181t` (below): its Cooperative matches against a
weak player were paced by finding him, and on Lakes allied units floated
beside his capital. No rule changed and the identity did not move;
everything is read from the seat's public view, nothing is remembered
between decisions, and nothing draws from the PRNG.

**Diagnosis.**

- **Allied seats already pool what they know.** Since `7r150`
  (`pulp_wars-vfb0`) every AI seat of a Cooperative match explores for all
  of them, and sight is exploration: every unit and city on a tile any ally
  explored is in each ally's view, and a city once seen stays in it (an
  explored tile is never lost). The policy reads `view.cities` and
  `view.units`, so it already targets every player city and unit any ally
  has seen. Nothing AI-side was missing there, and no AI-only channel was
  added (the player's view and the rules are untouched). Units last seen
  and then lost in the fog are not remembered: the policy keeps no memory
  between decisions.
- **Discovery is bounded by the walk.** In the 18 matches the nearest AI
  capital stood 7 to 9 tiles from the player's, and the first scouts are
  Fighters that covered about a tile a round in the traced matches: the
  seats saw a player unit in round 5 and
  knew a player city in round 7.4 on average, close to the earliest a
  Fighter can get there. Better scouting moved that by a few tenths of a
  round.
- **Scouts turned away from the enemy.** A scout's frontier was safe only
  outside every visible enemy's reach, and in the first ten rounds the
  frontier at home came first, so a scout that saw the player's Fighter
  went to look at the land behind its own capital.
- **After the first city is known,** the first capture came 4 to 6 rounds
  later (the player's units sit on his cities); dominant seats still sent
  two or three scouts away.
- **Lakes.** Of the floating transports, seed 108 is a capital ringed by
  Mountains (no tile to land on without Engineering) and seed 111 a lone
  transport off a coast three of the player's Fighters held: neither is a
  landing the side wins.

**The rules** (a Normal seat outside missions; Easy plays as before):

| Rule                    | Where                                                    | What                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ----------------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Leads                   | `src/ai/v7-campaign.ts` (`CampaignArmyFactsV7.leads`)    | a visible hostile land unit whose seat has no known city is a lead (before: only while no hostile city at all was known), besides hostile land whose city is unseen; the frontier beyond a lead (within `CAMPAIGN_LEAD_BEYOND_RADIUS_V7`, 6, of it and farther from every own and allied city than the lead) comes first, then the frontier within 3 of one, then the frontier at home                                                                                                                |
| Bold scouts             | `explorationGoalV7` (`boldTiers`)                        | while the side's visible land units (own and allied) outweigh the visible hostile ones, a lead tier with no safe frontier takes one inside the enemy's reach before the next tier is tried                                                                                                                                                                                                                                                                                                            |
| Remote land             | `src/ai/v7-campaign.ts` (`CAMPAIGN_REMOTE_DEPTH_V7`)     | Cooperative, no player city known: the first scout looks at frontier at least 5 tiles from every own and allied city before the frontier at home (every seat it does not know of is the player's, and the allies' cities are all known)                                                                                                                                                                                                                                                               |
| One scout at war        | `src/ai/v7-campaign.ts` (`CampaignArmyFactsV7.dominant`) | a dominant seat (`armyDominantV7`) that knows a hostile city keeps one scout; the rest march                                                                                                                                                                                                                                                                                                                                                                                                          |
| Assault landing         | `src/ai/v7.ts` (`navalAssaultLandingV7`)                 | an embarked fighting unit lands at once (priority 1335, as a planned landing) on an offered tile on or next to a known hostile city center when it survives what the visible enemy deals it there and the side's units (own and allied, ashore or afloat, weighed by their role) within 2 of the center outweigh the hostile land units there; the wave (`pulp_wars-9s0.14`) and the planned tile no longer hold it, but the plan's hold off a target a capture unit of the side stands on still does |
| The step before landing | `src/ai/v7.ts` (`navalAssaultApproachV7`)                | a one-tile Move of an embarked unit that has not moved, to water beside a free Grass or Forest tile where it would make an assault landing, is a candidate whatever the naval plan says (priority 1330): landing costs one of the two movement points, so it lands the same turn                                                                                                                                                                                                                      |

**Measurements.** The harness of `pulp_wars-181t` (the Normal policy on
every seat; not committed), extended with the round a seat first saw a
player unit and the AI turns that ended with an own embarked unit within
two tiles of a player city. Baseline: current `main` (`01e2bed7`), from a
snapshot of its source, so before and after ran the same harness.
Cooperative: 18 matches, three AI seats against seat 0 (12) or two (6), Dry
Land, Pangea and Lakes, seeds 101 to 112 and 201 to 206; seat 0 "puny"
(trains only below four units, 40 rounds) or "weak" (never trains, 30
rounds). Free-for-all: 12 matches, four seats, Dry Land, Pangea and
Continents, seeds 301 to 312, 40 rounds. Means per match; a round never
reached counts as the cap plus one.

Cooperative, per match ("floating turns": AI turns that ended with an own
embarked unit within two tiles of a player city):

| Run          | Maps     | player unit seen | player city known | first attack on him | first city taken | eliminated | AI units lost | floating turns |
| ------------ | -------- | ---------------- | ----------------- | ------------------- | ---------------- | ---------- | ------------- | -------------- |
| puny, before | all 18   | 5.3              | 7.4               | 6.8                 | 13.1             | 18.6       | 7.3           | 2.8            |
| puny, before | Dry Land | 5.5              | 8.0               | 5.7                 | 12.5             | 17.0       | 7.0           | 0.0            |
| puny, before | Pangea   | 4.5              | 6.2               | 6.3                 | 12.5             | 18.5       | 7.2           | 0.5            |
| puny, before | Lakes    | 6.0              | 8.0               | 8.5                 | 14.2             | 20.2       | 7.7           | 8.0            |
| puny, after  | all 18   | 5.1              | 7.2               | 6.6                 | 12.1             | 17.2       | 5.4           | 2.8            |
| puny, after  | Dry Land | 4.8              | 7.7               | 5.7                 | 11.7             | 16.7       | 5.7           | 0.0            |
| puny, after  | Pangea   | 4.5              | 6.3               | 6.2                 | 10.2             | 16.3       | 4.5           | 0.2            |
| puny, after  | Lakes    | 6.0              | 7.7               | 8.0                 | 14.3             | 18.5       | 6.2           | 8.2            |
| weak, before | all 18   | 5.5              | 7.4               | 6.8                 | 11.3             | 15.1       | 2.8           | 2.5            |
| weak, before | Dry Land | 5.8              | 7.8               | 6.3                 | 10.7             | 14.2       | 3.7           | 0.0            |
| weak, before | Pangea   | 4.5              | 6.3               | 6.3                 | 10.2             | 14.7       | 2.2           | 0.0            |
| weak, before | Lakes    | 6.2              | 8.2               | 7.8                 | 13.2             | 16.5       | 2.5           | 7.5            |
| weak, after  | all 18   | 5.0              | 7.4               | 6.8                 | 11.5             | 15.4       | 2.5           | 1.4            |
| weak, after  | Dry Land | 5.0              | 8.2               | 5.8                 | 10.8             | 14.3       | 2.5           | 0.0            |
| weak, after  | Pangea   | 4.5              | 6.3               | 6.0                 | 9.8              | 14.8       | 2.2           | 0.2            |
| weak, after  | Lakes    | 5.5              | 7.8               | 8.5                 | 13.8             | 17.2       | 2.8           | 4.2            |

Free-for-all and Easy (Easy seats play as before; the weak seat 0 is a
Normal seat, so its own play changed the Easy matches a little):

| Free-for-all | attacks a round | chip deaths | AI units lost | seat 0 city first known | cities taken from seat 0 | cities taken | decided by round 40 | deciding round |
| ------------ | --------------- | ----------- | ------------- | ----------------------- | ------------------------ | ------------ | ------------------- | -------------- |
| before       | 5.5             | 1.8         | 92.2          | 9.3                     | 2.4                      | 7.5          | 5 of 12             | 37.6           |
| after        | 4.7             | 1.7         | 91.2          | 10.8                    | 3.1                      | 8.5          | 4 of 12             | 37.3           |

| Easy Cooperative (8, weak) | first attack on seat 0 | first city taken | eliminated |
| -------------------------- | ---------------------- | ---------------- | ---------- |
| before                     | 9.9                    | 12.9             | 17.6       |
| after                      | 10.4                   | 13.1             | 18.1       |

**What it bought.** Against the puny player the first city fell a round
sooner (13.1 to 12.1; Pangea 12.5 to 10.2) and he was eliminated 1.4
rounds sooner with fewer AI units lost (7.3 to 5.4); against the weak
player nothing moved beyond the noise. The goal of the bead, the first city
several rounds sooner, was not reached: the seats already knew a player
city about as early as a Fighter can walk there, and the rounds after that
go to killing the units that sit on his cities. In the free-for-all the
seats took more cities (7.5 to 8.5, from seat 0 2.4 to 3.1) and lost no
more units, with fewer attacks a round; they knew seat 0's city later (9.3
to 10.8) because their scouts now follow the rivals they see. Eighteen and
twelve matches are small samples.

Commands (the harness in the session scratchpad, `sim-q23w/`; `run.sh`
sets `PATH` and `PW_ROOT`, the worktree or the `base/` snapshot):
`run.sh <tag> puny|weak|ffa|easy 9` (that is,
`HUMAN=puny ROUNDS=40 node batch.mjs coop HIGH <tag>-puny.jsonl 9`,
`HUMAN=weak ROUNDS=30 node batch.mjs coop HIGH <tag>-weak.jsonl 9`,
`node batch.mjs ffa HIGH <tag>-ffa.jsonl 9`,
`node batch.mjs easy HIGH <tag>-easy.jsonl 9`), `node summary.mjs <files>`
and `python3 permap.py <files>`.

**Tests.** `tests/unit/ruleset-v7-finding-ai.test.ts`, one decision on a
hand-built board each: in a Cooperative and a Rival match a scout that sees
a player Fighter explores beyond it (within 6 tiles, farther from the AI
cities) instead of the pocket at home (`CURRENT` and Easy still look at
home); a Cooperative seat that sees nothing sends its first scout to
frontier at least 5 tiles from every allied city (`CURRENT` and Easy: home);
a dominant seat at war keeps one scout (`CURRENT`: more); the decision is
deterministic; on the authored strait (played as a Lakes match) a
transport beside a beaten defender lands at once while a second transport
is still coming (`CURRENT` waited), stays afloat off a coast three
defenders hold, and a transport one tile off steps in at 1330 to land the
same turn. The source audit classifies `navalAssaultLandingV7` and
`navalAssaultApproachV7` as board readers, and counts one more land-form
test in `src/ai/v7.ts`. Pins moved: in
`tests/unit/ruleset-v7-early-aggression-ai.test.ts` (`pulp_wars-g01v`) the
seat is dominant at war, so five units march with four and scout with one
(was three and two) and three march with two and scout with one (was one
and two, the opening's home frontier); in
`tests/unit/ruleset-v7-third-pass-ai.test.ts` (`pulp_wars-9s0.14`) a
transport at the coast lands at once instead of waiting for the one close
behind, the wave's two at the coast land in the first turn, and a transport
closing on a weakly held west coast moves at 1330 instead of 1230.

## Aggression: commit when the numbers or the HP favour it (`pulp_wars-181t`)

The user played against allied AIs (Cooperative) and found them "too slow
to attack me. it should have crushed me but didn't attack my puny forces",
and set the bar: "attacking a stronger unit when you'll take damage and not
kill it outright often doesn't make sense. but if your unit has lots of hp
or you have the numbers then it does make sense to do it esp if you're
trying to capture a city". No rule changed and the identity did not move;
everything is read from the seat's public view, and nothing draws from the
PRNG.

**Why it held back.** Since `pulp_wars-9fug` the coalition weighs its
allies at a position, and in the traced matches every position at the
player's units was committed at three to ten times his weight. What held
the seats back was elsewhere:

- **The exchange filter.** A unit outside a committed position, or one
  whose position was committed but not yet in the battle or the focus,
  made no attack that deals no more than 0.8 of what it takes (10 per HP
  dealt against 8 per HP taken), whatever HP it had left; the combined
  kills (`pulp_wars-9s0.8`) and the focus count only the seat's own units,
  so an ally's units beside the target were never "the numbers".
- **The advance.** A seat waited for a wave of three before it marched, and
  needed 150% of a position's weight to commit, however weak the seat it
  faced was overall.
- **Finding the player.** In headless Cooperative games against a weak
  player (seat 0 trains nothing, or at most four units) the AI seats knew
  none of his cities until round 6 to 9 (the campaign had no target; their
  units explored and took villages) and took the first one 3 rounds later.
  That, not the attack rules, set the pace of those games (see the tables).
- **Lakes.** On the Lakes map allied units embarked and floated beside the
  player's capital for several rounds without landing (the naval landing
  waits). Not changed here.

**The rules** (`src/ai/v7-army.ts`, `ArmyAggressionV7`; the hooks in
`src/ai/v7.ts`: `armyAggressionTakesV7`, `armyGangHitsV7`,
`armyDominantV7`). An attack that does not kill and that the exchange
filter refuses is taken anyway when one of these holds, never when the
retaliation kills the attacker without a kill:

| Rule        | When                                                                                                                                                                                                                                                                                                                           |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| HP to spare | after the retaliation the attacker keeps at least `spareHpPercent` of its maximum HP and deals at least `spareDealtPercent` of what it takes                                                                                                                                                                                   |
| The numbers | the side's units that can hit the target this turn deal together at least `gangKillPercent` of its HP: an own unit that has not attacked, from where it stands or after a Move (not one the retaliation would kill), and in a Cooperative match or a mission team an allied land unit whose Move plus range reaches the target |
| A city      | against a unit on a hostile city center both bars drop to `citySpareHpPercent` and `cityGangPercent`, and the attack ranks with a committed one (1174, `ARMY_AGGRESSION_CITY_PRIORITY_V7`), so the side clears the center for its capturers                                                                                    |

The same test admits a unit's Move into such an exchange (the engage rule,
950). Not on a single-file front (`src/ai/v7-chokepoint.ts` keeps its own
siege), and never a melee chip at a Zombie (its bite raises the attacker,
`zombieChipExposureV7`); both exceptions were added after the matches
below, from the unit pins. At `HIGH` a lone chip on a stronger unit stays
refused unless the attacker keeps "lots of HP", 60% of its maximum: a
Fighter (12 HP) on a Guard deals 4, takes 8 and keeps a third, and on a
Swordsman deals 4, takes 6 and keeps half, so it takes neither alone; a
Guard on a Fighter deals 3, takes 5 and keeps 70%, so it takes that one.

**Dominance (the advance).** A seat is dominant when its side (its own and
its allies' visible fighting land units, `armyUnitStrengthV7`) weighs at
least `dominancePercent` of a hostile seat it knows: that seat's visible
land units, and at least `ARMY_DOMINANCE_CITY_STRENGTH_V7` (30) for each
of its known cities (a seat with no known city does not count). A
dominant seat needs `dominanceCommitPercent` of the usual weight to commit
at a position, a unit with no errand walks up to a visible enemy from
`dominanceApproachRadius` tiles (5 otherwise), and its campaign waves are
`dominanceWave` units, setting out with `dominanceWaveOut` out, with fronts
sized at `dominanceFrontNeedRatio` (an Easy-style temper,
`armyDominanceTemperV7`). Never in a mission: its directives keep their
clock. `inspectNormalArmyV7(view).dominant` reports it.

**Easy** plays `CURRENT` (none of these rules): it stays gentler, and its
decisions are unchanged.

**The levels** (`ARMY_AGGRESSION_LEVELS_V7`; `setArmyAggressionV7` for
tests and headless tuning only):

| Constant                  | `CURRENT` (before) | `MODERATE` | `HIGH` |
| ------------------------- | ------------------ | ---------- | ------ |
| `spareHpPercent`          | off                | 60         | 60     |
| `spareDealtPercent`       | off                | 50         | 50     |
| `gangKillPercent`         | off                | 100        | 75     |
| `citySpareHpPercent`      | off                | 40         | 25     |
| `cityGangPercent`         | off                | 75         | 50     |
| `dominancePercent`        | off                | 200        | 150    |
| `dominanceCommitPercent`  | 100                | 80         | 65     |
| `dominanceApproachRadius` | 5                  | 8          | 10     |
| `dominanceWave`           | 3                  | 2          | 1      |
| `dominanceWaveOut`        | 2                  | 1          | 1      |
| `dominanceFrontNeedRatio` | 150                | 120        | 120    |
| `crushPercent` (b0ax)     | off                | off        | 300    |

**Measurements.** Headless matches with a throwaway harness (the Normal
policy on every seat, levels switched with `setArmyAggressionV7`; not
committed). Free-for-all: 12 matches, four seats (factions rotated over all
nine), Dry Land, Pangea and Continents, seeds 301 to 312, 40 rounds.
Cooperative: 18 matches, three AI seats allied against seat 0 (12) or two
(6), Dry Land, Pangea and Lakes, seeds 101 to 112 and 201 to 206, with seat
0 "weak" (it never trains, 30 rounds) or "puny" (it trains only while it
has fewer than four units, 40 rounds). "Chip" is an attack that does not
kill; "chip deaths" an attacker the retaliation killed without a kill;
"lost" every AI unit that died. `HIGH safe` is the shipped `HIGH` with
`dominanceFrontNeedRatio` 100 (see below); `HIGH loose` is that with
HP-to-spare bars 40/25 (a unit keeping 40% of its HP chips); `EXTREME` is spare 20/0, numbers 50, city 10/25, dominance 120, commit 50,
approach 12.

Free-for-all (per match):

| Level        | attacks a round | chip share | chip deaths | AI units lost | cities taken from seat 0 | cities taken | decided by round 40 | deciding round |
| ------------ | --------------- | ---------- | ----------- | ------------- | ------------------------ | ------------ | ------------------- | -------------- |
| `CURRENT`    | 5.2             | 56%        | 1.7         | 101.8         | 2.1                      | 7.9          | 3 of 12             | 38.9           |
| `MODERATE`   | 5.3             | 55%        | 1.6         | 100.7         | 2.2                      | 8.3          | 3 of 12             | 38.8           |
| `HIGH loose` | 5.4             | 56%        | 1.8         | 89.4          | 3.4                      | 8.0          | 6 of 12             | 36.9           |
| `HIGH safe`  | 5.9             | 58%        | 1.8         | 96.0          | 2.6                      | 7.3          | 5 of 12             | 37.6           |
| `EXTREME`    | 5.8             | 55%        | 1.9         | 95.1          | 3.0                      | 8.4          | 6 of 12             | 37.3           |

Cooperative against a puny seat 0 (per match; every match ended with seat
0 eliminated):

| Level        | first attack on seat 0 | attacks on seat 0 | chip share | chip deaths | AI units lost | its cities taken | first taken | eliminated |
| ------------ | ---------------------- | ----------------- | ---------- | ----------- | ------------- | ---------------- | ----------- | ---------- |
| `CURRENT`    | 6.9                    | 27.7              | 61%        | 0.2         | 7.3           | 3.2              | 13.6        | 18.5       |
| `MODERATE`   | 6.9                    | 29.4              | 62%        | 0.6         | 7.7           | 3.3              | 13.4        | 18.9       |
| `HIGH loose` | 6.8                    | 28.8              | 60%        | 0.2         | 7.6           | 3.3              | 13.3        | 19.1       |
| `HIGH safe`  | 6.8                    | 27.7              | 60%        | 0.3         | 7.4           | 3.4              | 13.1        | 18.7       |
| `EXTREME`    | 6.8                    | 28.9              | 61%        | 0.3         | 7.2           | 3.3              | 13.2        | 18.5       |

Against a weak seat 0 (no training) every level played alike (`CURRENT`:
first attack 6.8, first city 11.3, eliminated 15.1; `HIGH loose` 6.8, 11.3,
15.3): the seats first knew one of its cities in round 6 to 9 (7.4 on
average in the puny games) and took it about three rounds later. An Easy
match set (8 Cooperative weak games) replayed identically at `CURRENT` and
`MODERATE` (first attack 9.9, eliminated 17.5, against 6.8 and 15.1 for
Normal).

**The choice: `HIGH`, with the safe HP-to-spare bars.** The numbers, the
city bars and dominance of `HIGH` advanced the free-for-all: `HIGH loose`
and `HIGH safe` decided five or six matches by round 40 against three for
`CURRENT` and `MODERATE`, took more cities from seat 0 and lost fewer units,
with chip deaths within noise of `CURRENT` (1.8 against 1.7 a match of 40
rounds). `EXTREME` lost more units than `HIGH loose`. `HIGH loose` scored
best on losses and decisions, but a lone chip that leaves the attacker 40%
of its HP is not the user's "lots of hp", so `HIGH` keeps `MODERATE`'s
60/50 bars (`HIGH safe`, a small cost within the noise). The Cooperative
games barely moved at any level: against a weak player the pace is set by
finding his cities and walking to them, not by the attack rules (a
follow-up). One change after the matches: `HIGH`'s front need ratio is
120 (as `MODERATE`), not the 100 it was played with, because at 100 a
dominant seat opened a front it could not outweigh (the "no token front"
pin of tuning 8); the shipped `HIGH` was not replayed. Twelve and eighteen
matches are small samples;
the differences between the levels are of the order of the noise except
the free-for-all decisions and losses.

Commands (from the worktree, the harness in the session scratchpad):
`PW_ROOT=$PWD node batch.mjs all <LEVEL> v1-<LEVEL>.jsonl 10`,
`HUMAN=puny ROUNDS=40 PW_ROOT=$PWD node batch.mjs coop <LEVEL> puny-<LEVEL>.jsonl 10`,
`PW_ROOT=$PWD node batch.mjs easy <LEVEL> easy-<LEVEL>.jsonl 10`, and
`node summary.mjs <files>`.

**Tests.** `tests/unit/ruleset-v7-aggression-ai.test.ts`: the rule itself
on its numbers (a chip refused, HP to spare, the numbers, a city's lower
bars, no suicide, `CURRENT` takes nothing), and hand-built Cooperative
boards, one turn or one decision each: at `HIGH` a lone Fighter chips at
neither a Swordsman (it would keep half its HP) nor a Guard, and a healthy
Guard takes the exchange with a Fighter, keeping 70% (`CURRENT` did not);
at `MODERATE` four Fighters kill a Swordsman and two do not chip at it, two
Fighters attack a Swordsman once two allied Fighters stand beside it (not
without them), and a Fighter attacks the Swordsman on the player's capital
but not one in the field (`CURRENT` attacked neither); a dominant side
commits at 126% of a position (`CURRENT` staged); a dominant seat walks up
to the player's Swordsman six tiles off instead of marching past it. Pins moved
(the seat in each is dominant): in `tests/unit/ruleset-v7-tuning-8.test.ts`
thirty units against three holders size the second front at 120% of the
holders' weight, not 150%; in `tests/unit/ruleset-v7-campaign-ai.test.ts`
three Fighters against one known city march in a wave of 1, not 3; in
`tests/unit/ruleset-v7-frozen-sea-ai.test.ts` a unit behind the ice head
may close in as a committed one (760) instead of staging (720), still
toward the head; the late public view's decision hashes
(`scripts/ruleset-v7-late-public-view-contract.ts`; the command and the
candidate count are unchanged). The source audits count four more
land-form tests in `src/ai/v7.ts` and classify `armyGangHitsV7` and
`armyDominantV7` as board readers.

## Cooperative routes through allied land (`pulp_wars-9s25`)

The policy side of `pulp_wars-vfb0` (7r150, below). In hand-played
Cooperative games an AI seat whose way to the player ran through an ally's
land never set out: every route helper still closed all allied territory,
so the campaign found no land route to the player and the seat explored or
waited at home while only the seats next to the player fought.

**The rule.** Every allied-land check in `src/ai` now closes exactly the
tiles the engine closes, `queryAlliedTileClosedV7(view, mover, tile)`: in
a Cooperative match without mission teams an ally's city or village
center, in a mission match with teams all allied territory (as before),
and nothing in a Rival match. Unexplored tiles keep reading the view's
`diplomaticBlock`, which the engine now sets only on closed land, so those
checks needed no change.

| Where                                                  | What it plans                                  |
| ------------------------------------------------------ | ---------------------------------------------- |
| `v7-campaign.ts` `campaignPlanForPolicyV7`             | land route fields, targets, Mountain fields    |
| `v7-exploration.ts` `explorationSurveyV7`              | the scouts' enterable land                     |
| `v7-chokepoint.ts` `chokepointPlanForPolicyV7`         | the corridor search                            |
| `v7-directives.ts` `zoneRouteFieldV7`                  | a mission directive's zone routes              |
| `v7-coast.ts` `coastGridV7`                            | the Fjords walk grid                           |
| `v7-frozen-sea.ts` `computeIcePlan`                    | the Ice Folk plan's land                       |
| `v7.ts` the naval plan's land components               | which objectives are overseas                  |
| `v7.ts` `publicWaterRouteDistancesV7`                  | the fleet's water                              |
| `v7.ts` `publicMovementTilePossible`                   | the threat estimate's movement (for any mover) |
| `diplomaticBlock` (exploration, campaign, reveal gain) | unchanged: the view marks only closed land     |

`ChokepointFactsV7` and `ExplorationFactsV7` lost their unused `isAllied`;
`coastGridV7` takes only the view. An ally's center never enters a route,
and the engine refuses a step onto it anyway. The coalition's own logic
(`pulp_wars-9fug`) and an ally's ice (`iceRouteStepCostV7`) are unchanged.

**Tests.** `tests/unit/ruleset-v7-cooperative-routes-ai.test.ts`, on a moat
board where the only land bridge from an AI seat to the player runs
through its ally's territory: the tile test opens the ally's land and
closes its center (all of it with mission teams); the campaign gives the
boxed-in Fighter an `ATTACK` job on the player's capital at 11 route
steps, over the ally's land and never its center, and with mission teams
finds no route; the exploration survey enters the ally's land only in the
Cooperative view; and seat 1, played turn by turn, walks its Fighter
through the ally's land to the player's side, never onto the ally's city.
One pinned test changed deliberately: `ruleset-v7-naval-ai.test.ts`'s
allied water barrier (Port at (3, 0)) now runs as a mission-teams match,
and a new case shows the Cooperative seat building the nearer Port at
(3, 3) over the ally's open water. The chokepoint and exploration fixtures
dropped `isAllied`.

**Games** (`scripts/play-text --ai-mode cooperative`, the player passing
every turn, old build against new): the 1yv7 setups a (16x16, seed 77)
and c (20x20, seed 63). The seats nearest the player ended both games by
round 8 or 9 on either build, so a passive player does not show the
boxed-in case. On the new build more AI units stood on allied land (game
c, round 8: 6 against 3; game a, round 7: 7 against 4), and the openings
were otherwise the same. A replay against an expanding player is still
to be done.

## Wide seats keep researching; the Kaboom trade (`pulp_wars-1yv7`)

Items 2 and 4 of `pulp_wars-6lw6` below. An expanding AI with three or
more cities owned two to four technologies at round 10 and fielded only
its basic unit; a Goblin blew itself up beside a 2-HP Fighter and killed a
full Goblin of its own.

**Root cause (research).** A technology costs its tier base plus a step
for every city past the first (`technologyResearchCostV7`). Through round
15 a seat not under attack keeps no Coins for a technology it cannot buy
this turn (`pulp_wars-phcc`), so every Coin went to a city level-up
(1342) or safe growth (1218) first and research got the leftovers, which
never reached the rising price. When a technology did land, training its
new unit (1080) lost to growth and level-ups, so the slots filled with
basic units.

**The fix.**

- **The wide research clock** (`armyWideResearchClockDueV7`). It is due
  in the opening (`armyOpeningGrowthV7`, through round 15) when the seat
  has a research target, `ARMY_WIDE_RESEARCH_CITIES_V7` (3) or more
  cities, a land army of at least its cities plus two, the round is at
  least `ARMY_WIDE_RESEARCH_ROUNDS_V7` (2) times the tempo technologies
  it owns, and no unfielded unit kind waits for a free slot. When due:
  - the research floor keeps the price less one turn's income again
    (the phcc zeroing is lifted), and the savings plan keeps its goal;
  - the target scores `ARMY_WIDE_RESEARCH_PRIORITY_V7` (1343), before an
    opening level-up and captures (not while an Undead seat raises bodies
    first).
- **The first of its kind** (`armyFirstOfKindV7`). In the opening, a wide
  army seat (3+ cities) that owns a unit kind it has not fielded trains
  it at `ARMY_FIRST_OF_KIND_PRIORITY_V7` (1220, above growth), the floor
  does not hold that training, and the shared-city choice adds
  `ARMY_FIRST_OF_KIND_VALUE_V7` (200). The clock pauses while such a kind
  has a city with a free slot, so a seat does not research again before
  it fields what it bought; the pause counts slots, not Coins, so it
  cannot deadlock.
- `inspectNormalArmyV7` reports `wideResearchClock` and `researchFloor`.

**The Kaboom trade** (`goblinKaboomTradeRefusedV7`). An army Kaboom that
kills one enemy, hits no cluster and captures nothing is refused when:

- it kills an own unit and the victim's full value (plus
  `KABOOM_CITY_SAVE_VALUE_V7` when it saves a city) is less than what is
  lost: the exploder (a third of its value when it is doomed anyway) and
  every own unit killed, each at full health; or
- another own unit's offered attack kills the victim and survives; or
- an own land unit within `ARMY_KABOOM_FINISHER_REACH_V7` (4) tiles can
  step in and kill it (`goblinStepBackKillV7`).

A blast that kills two or more, or a lone valuable target with no
finisher, still goes off. In the game 1 replay of `pulp_wars-6lw6` the
round-8 double-Goblin Kaboom (a city save) becomes an attack that
finishes the Fighter.

**Replays** of the 6lw6 sessions on the old and the new build (cities c,
technologies t; units F basic, M/R/G the tier-2 roles; a recorded player
command the new position refuses is skipped):

| Game, seat  | Round | Old                 | New              |
| ----------- | ----- | ------------------- | ---------------- |
| g1 Goblin   | R8    | 6c 2t; F16          | 6c 3t; F12       |
| g1 Goblin   | R10   | 4t; F18 M1          | 4t; F14 M3       |
| g1 Goblin   | R12   | (R11) 4t; F17 M2 R1 | 7c 5t; F17 M4 R3 |
| g1 Dwarf    | R10   | 4t; F10             | 4t; F8 G1        |
| g1 Dwarf    | R12   | 5t; F11 R1          | 5t; F8 G2 R2     |
| g1 Undead   | R10   | 3t; F11 R1          | 4t; F6 R1 G1     |
| g1 Undead   | R12   | 4t; F11 R2 G1       | 5t; F7 R1 G1 M1  |
| g1 Martian  | R12   | 4t; F9 R4           | 4t; F7 R4 G1     |
| g1 Dinosaur | R10   | 4t; F8              | 4t; F5 G1        |
| g2 Martian  | R12   | 5t; F6 R3 G3        | 5t; F6 R2 G2 M2  |
| g2 Undead   | R12   | 4t; F7 G1           | 5t; F8           |

Research spend, rounds 1-12 of g1: Goblin 31 to 49 Coins, Undead 27 to
39, Dinosaur 20 to 32. Game 2's Human, Dinosaur and Ice Folk seats are
unchanged (at war, or not wide). City levels and counts held.

**Games** (`scripts/play-text`, five AIs):

| Game | Setup                                                                 | Player | Stopped | Who was winning                                                                     |
| ---- | --------------------------------------------------------------------- | ------ | ------- | ----------------------------------------------------------------------------------- |
| a    | Cooperative, 16x16, seed 77; Goblin, Undead, Martian, Dinosaur, Dwarf | Human  | round 7 | the AIs: the Undead and Dinosaur neighbours focus-fired and besieged the capital    |
| b    | Rival, 20x20, seed 88; Goblin, Martian, Ice Folk, Undead, Dinosaur    | Human  | round 8 | the AIs: Undead Skeletons and Ice Folk Yetis killed two Fighters by focus fire      |
| c    | Cooperative, 20x20, seed 63; Human, Martian, Undead, Ice Folk, Dwarf  | Goblin | round 8 | the AIs, decisively: a Dwarf Hammerer took the capital; player 86 points to 136-182 |

AI mistakes seen: in game a the AI left two captured city centers empty
(no player unit could reach them); in game b a 3-HP Goblin attacked a full
Yeti to set up a gang-up kill and the Ice Folk then killed the finisher
(two Goblins for one Yeti). No costly mistake stood out; the allied seats
of a and c fought together.

**Tests.** `tests/unit/ruleset-v7-wide-research-ai.test.ts`: the
thresholds; a three-city Human seat at the clock keeps the floor and buys
Marksmanship before training or growth; two cities, a thin army, an early
round and round 16 leave it off; an owned Marksmanship trains a Marksman
first, even before cheap Fruit; with a Marksman fielded the clock moves
to Drill. `tests/unit/ruleset-v7-kaboom-trade-ai.test.ts`: a finisher next
to a 2-HP Fighter attacks instead; two Goblins for a 2-HP Fighter are
refused; two enemies (1181) and a lone Knight (1178) still blow; a
finisher refuses the blast on a 1-HP Knight. No pinned test changed.

**Not done.** No seat fields a tier-3 unit by round 12: a tier-3 chain
costs about 45 Coins on five or six cities against about 100 Coins of
income. After the first two roles, Roads and growth technologies such as
Forestry interleave with the army order.

## Cooperative allies share maps and cross allied land (`pulp_wars-vfb0`, `7r150`)

An engine rule, not a policy change
([current rules section 3](../product/RULESET_7_CURRENT.md#3-players-turns-and-victory)).
In a Cooperative match without mission teams the allied AI seats now share
exploration: every AI seat's `view.viewer.explored` is the union of all the
allied seats' explored tiles, so each seat's view shows every unit, city and
improvement any ally has seen, and a seat far from the human learns his
cities from an ally. Their units may also move through and stop in an
ally's territory (only an ally's city or village center stays closed), and
the public movement, landing, Beam Down, Tractor Beam, Push, Toss, Break
Off, Re-bake, tunnel and reward queries offer those tiles. The view's
`diplomaticBlock` now marks only territory closed to the viewer's units, and
`queryAlliedTileClosedV7` (`src/engine/v7/query.ts`) is the public test.
Mission matches with teams keep allied territory closed and share nothing.

The policy itself was not changed by that bead. Several route helpers still
treat all allied territory as closed, so they plan around allied land even
where the engine now lets a unit through: the land route fields of
`src/ai/v7-campaign.ts`, `src/ai/v7-exploration.ts`,
`src/ai/v7-chokepoint.ts` and `src/ai/v7-directives.ts`, the coast and ice
plans of `src/ai/v7-coast.ts` and `src/ai/v7-frozen-sea.ts`, and in
`src/ai/v7.ts` the land and water route sets and
`publicMovementTilePossible`. Units still step into allied land wherever a
reachable-tile query offers it; `pulp_wars-9s25` (above) switched those
helpers to `queryAlliedTileClosedV7`.

## Idle Coins at the unit limit, and what the games showed (`pulp_wars-6lw6`)

The user beats five AIs "even when they're allied" and asked for smarter
AIs. Two six-seat text games were played with `scripts/play-text`, both on
dry land 20x20, and stopped by round 11. The hidden state of every seat was
read with `debrief --reveal-hidden`, and the idle turns by replaying an AI
seat's turn to its candidates.

| Game | Setup                                                          | Player | Stopped  | Who was winning                                             |
| ---- | -------------------------------------------------------------- | ------ | -------- | ----------------------------------------------------------- |
| 1    | Cooperative, seed 41; Goblin, Undead, Martian, Dinosaur, Dwarf | Human  | round 11 | the AIs: the player two cities to the Goblin seat's six     |
| 2    | Rival, seed 52; Human, Undead, Martian, Dinosaur, Ice Folk     | Goblin | round 7  | even: the player two cities to the AIs' two to four; no war |

In game 1 the player was boxed in by Mountains between a Martian and a
Goblin seat. The Martian seat focus-fired a Fighter and then a Raider with
three Grunts each, and the Goblin seat chipped with lone Goblins and
finished with a Kaboom: neither trickled in nor left a wounded unit to die.

**What the AIs got wrong, by what it cost them.**

1. **Three of five allied seats never fought** (game 1). The Undead (12
   units), Dwarf (10) and Dinosaur (8) seats made no attack in eleven
   rounds: they never saw the player's land. Allies share no exploration
   and may not cross each other's territory; that is the rules decision
   pending with the user, so nothing changed here.
2. **Wide seats stop researching.** A technology costs more with every
   city, so the Goblin seat with six cities at round 8 owned two
   technologies and needed 16 Coins for Marksmanship; at round 10 every AI
   army was its basic unit (Goblins, Hammerers, Cavemen, Skeletons,
   Grunts) with three or four technologies. Not changed: whether an AI
   should buy technologies before it expands is a balance call.
3. **Idle Coins at the unit limit in the opening** (fixed, below). A Human
   seat ended round 3 of game 2 on 5 Coins with its slots full, saving for
   6-Coin Marksmanship; an Undead seat of game 1 ended round 5 on 7 Coins
   saving for 8-Coin Forestry; a Dwarf seat round 9 on 9 Coins saving for
   12-Coin Fortification (nothing cheaper to buy).
4. **A Kaboom that kills its own.** In game 1 round 8 a Goblin blew up
   beside a Fighter with 2 HP left and killed a full Goblin of its own.
   Not changed.

**The fix** (`armyIdleOpeningGrowthV7`). In the opening
(`armyOpeningGrowthV7`: through round 15, not under attack), a seat at its
unit limit (`armyAtLimitV7`) that cannot pay the first step toward the
first unit of its order, and is not saving for a growth technology, takes
as its research the growth technology it can pay now: one step, not
owned, whose action has targets on its land, the most population first.
Nothing changes when the technologies it owns leave growth on its land to
buy. Prices rise with every city, so it is also the cheapest that
technology will be. The Human seat of game 2 now buys Gathering in round 3.

The first version also replaced a dear growth technology with a cheaper
one. Replayed, the Undead seat of game 1 bought Gathering in round 5 in
place of Forestry, had not bought Forestry by round 10, and had its cities
at levels 2,2,2,1 in round 8 where they had been 3,2,2,2. A seat saving
for growth now keeps saving.

**Replays** (the player's recorded commands on the old and the new build;
a recorded command the new position refuses is skipped):

| Game 2 seat   | R3        | R4                 | R6                       | R7                                       |
| ------------- | --------- | ------------------ | ------------------------ | ---------------------------------------- |
| Human, old    | 5c idle   | 2 cities (2,2), 4u | 2 cities, Marksmanship   | 3 cities (2,2,1), 6u; Marksmanship owned |
| Human, new    | Gathering | 2 cities (2,1), 3u | 3 cities (2,2,1)         | 3 cities (2,2,1), 7u; Gathering owned    |
| Dinosaur, old |           | R5 Drill           | 3 cities (2,1,1), 4u, 5c | 4 cities (2,1,1,1), 4u                   |
| Dinosaur, new |           | R5 Forestry        | 3 cities (2,2,1), 6u, 0c | 3 cities (2,2,1), 7u                     |

Game 1 replays move for move as before. The player's recorded moves stop
fitting in round 5 of game 2, so its later rows mix the policy with the
player's changed moves: read them as no worse, not as a measured gain.

**Tests.** `tests/unit/ruleset-v7-idle-coins-ai.test.ts`, one decision
each on a hand-built board: a Human seat at its limit with 5 Coins and
Fruit buys Gathering (it ended its turn before); with 6 Coins it buys
Marksmanship; after the opening, below its limit, and with no growth on
its land it does as before; an Undead seat saving for Forestry keeps
saving. No pinned test changed.

**Not done (follow-ups).** Item 1 above; items 2 and 4 are addressed by
`pulp_wars-1yv7`.

## Growth in the opening (`pulp_wars-phcc`)

The user found the allied AIs "not aggressive enough" in the five-AI
Cooperative game (dry land 20x20, seed 21): their cities did not level up.
The Dinosaur seat ended rounds 8 and 10 on 6 Coins with three level-1
cities and free unit slots. In the four-seat free-for-all (dry land 16x16,
seed 31) the Martian seat bought the root of Industry in round 6 with the
5 Coins of a Farm that would have levelled its capital, and in round 8 the
war footing held that Farm back.

**Root cause.** A single Raider of the player, parked three tiles from a
Dinosaur city, put the seat on the war footing (`armyPressedV7`,
`armyWarV7`). That footing holds back construction. Its research clock
also kept the price of Fortification less one turn's income
(`armyResearchFloorV7`), so the seat trained no unit into its free slots
and took no Fruit. The defender-first floor of the Industry reshuffle
(Undead, Martian and Dinosaur seats) does the same at peace. The due
research before a capture (1341) also outranks a city level-up (1210),
which is how the Martian seat lost its Farm.

**The fix.** Through round `ARMY_OPENING_ROUNDS_V7` (15), an army seat
counts as not under attack when all of these hold:

- it is past its opening growth harvest and not overseas;
- no hostile land unit stands at the gates of an own city;
- at most `ARMY_OPENING_RAIDERS_V7` (1) hostile is within
  `ARMY_NEAR_THREAT_RADIUS_V7` of an own center or `ARMY_NEAR_RADIUS_V7`
  of an own land unit. A lone scout is a raid. Two enemy units in contact
  are a war, and the war keeps its old rules.

The rule is `armyOpeningGrowthV7`. For a seat that is not under attack:

- The research floor and the savings plan keep no Coins for a technology
  the seat cannot buy this turn. They still keep them for a growth
  technology (`ArmyResearchTargetV7.growth`) and for the urgent blocker.
- The war footing does not hold growth: construction that adds population
  or levels a city.
- With no threatened city, a city level-up scores
  `ARMY_OPENING_LEVEL_PRIORITY_V7` (1342), which puts it before research
  and captures.

The growth-technology exception came from the replay. Without it, the
Dinosaur seat filled its slots, then stood at its unit limit on 10 to 11
Coins and bought Farming in round 16 instead of round 12. At round 15 its
cities were at levels 3,1,1,1,1 instead of 3,1,2,3,3.

**Replays.** The text player's recorded commands of both sessions were
replayed on the old and the new build. After the recorded rounds the
player only trained. The free-for-all diverged in round 7, when a
recorded reward was no longer offered. The tables show end-of-turn Coins,
cities and their levels, and income.

| Seed 21 Cooperative | R5 old / new   | R10 old / new              | R15 old / new                             | Coins R1-15 |
| ------------------- | -------------- | -------------------------- | ----------------------------------------- | ----------- |
| Dinosaur            | same (0c, 3)   | 6c / 0c; 3,1,1,1; 6u / 10u | 0c / 1c; 3,1,2,3,3 / 3,1,3,3,3; +13 / +14 | 30 / 21     |
| Undead              | 3c / 0c; 2,2   | 3c / 0c; 2,2 / 2,3,2       | 0c / 11c; 3,3 / 2,4,3,3; +7 / +15         | 23 / 28     |
| Martian             | same (0c, 2,2) | 6c / 3c; 2,2,2,2; 6u / 11u | 1c / 1c; 3,3,3,2,1 / 3,3,4,2,1; +13 / +15 | 24 / 16     |
| Goblin              | same (1c, 2,2) | 1c / 0c; 7 cities          | 1c / 1c; +24 / +19; 32u both              | 29 / 30     |
| Dwarf               | same (2c, 2,2) | 0c / 1c; 3,3,2,2 / 3,3,2,3 | 3c / 1c; 3,3,3,3 / 3,3,2,3; +13 / +16     | 29 / 21     |

| Seed 31 free-for-all | R5   | R10 old / new               | R15 old / new                             | Coins R1-15 |
| -------------------- | ---- | --------------------------- | ----------------------------------------- | ----------- |
| Martian              | same | 3,1,2 / 3,2,2; +7 / +8      | 3 cities 4,2,2 +10 / 4 cities 4,3,2,3 +14 | 21 / 15     |
| Dinosaur             | same | 6 / 5 cities                | 6 cities +9, 8c / 7 cities +11, 0c        | 41 / 37     |
| Undead               | same | 3,2,1,1 / 3,3,2,1; +8 / +10 | 3,2,2,3 / 3,3,2,3; +11 / +12              | 32 / 30     |

The Goblin seat took the player's city a round earlier (round 12, not
13). It skipped Forestry and ended round 14 on 14 Coins at its unit limit,
so its levels trail at round 15.

**Tests.** `tests/unit/ruleset-v7-opening-growth-ai.test.ts` uses
hand-built states with one turn or one decision each:

- A lone Raider by a city: the seat trains twice and harvests the Fruit.
- After the opening, and with two raiders: one unit, and the Coins are
  kept.
- The level-up Farm comes before the due root of Industry, at 1342.
- A lone Fighter three tiles off does not hold the Farm.
- An enemy at the gates: the seat trains first.
- A growth technology keeps its Coins.
- There is no savings plan in the opening.

Pinned tests changed deliberately. Each one keeps its old check at round
`ARMY_OPENING_ROUNDS_V7 + 1` and adds an in-opening check that the seat
trains instead:

- `tests/unit/ruleset-v7-industry-reshuffle.test.ts`: the defender's
  research keeps its Coins after the opening.
- `tests/unit/ruleset-v7-undead-step2.test.ts`: the Undead saving case.

**Not done.**

- Research comes later in the opening while free slots and growth take
  the Coins (the cooperative Martian had 3 technologies at round 10, not
  4). Its price rises with every city.
- A seat at its unit limit with nothing to buy still waits, as the Martian
  seat did in rounds 3 to 5.

## Early aggression: a front next door (`pulp_wars-g01v`)

The user found the Normal AI "not aggressive enough, not expansionist enough
in the early game". Three text games were played against it with
`scripts/play-text` (a 1v1 Human mirror, dry land 11x11 seed 11; five
Cooperative AIs, dry land 20x20 seed 21, the new `--ai-mode cooperative`;
a four-seat rival free-for-all, dry land 16x16 seed 31) and stopped by
round 9 or 10, with the AI ahead or even in each. Most AI seats expanded as
fast as the player (Goblin seven cities by round 9, Dinosaur five) and the
first AI attacks came in rounds 5 to 8.

**Root cause fixed.** At war in its opening, an expanding army seat sends
two or three scouts at the unexplored land around its cities
(`CAMPAIGN_SCOUTS_EXPANDING_V7`, `CAMPAIGN_SCOUTS_HOME_V7`,
`pulp_wars-w49.11`) before any wave marches. In the Cooperative game an
Undead seat whose border was four tiles from the player's capital sent
three of its four free units to explore and marched on the capital with
one, for three rounds. Now, with a known enemy city within
`CAMPAIGN_NEAR_FRONT_STEPS_V7` (8) land-route steps of an own center, an
army seat with more free capturers than a wave (`CAMPAIGN_WAVE_SIZE_V7`, 3)
keeps the wave for the march and scouts with the rest, at least one. A seat
with a wave or fewer, a seat that knows no enemy city, and a seat holding
units for a port scout as before. Replayed, the Undead seat marched three
units on the capital from round 6 instead of one; every seat's city count
and first attack in the three games were unchanged through round 9 (the
player's Fighter held the capital), and the 1v1 and the free-for-all
played out move for move as before.

Tests: `tests/unit/ruleset-v7-early-aggression-ai.test.ts` (hand-built
states, one plan each: four free units give three attackers and one scout,
five give three and two; three units and no known enemy city are
unchanged).

**Tried and dropped.** An "expansion rider" (an expanding seat researches
its fast land capturer, the Raider, Ghoul or Raptor, first in its first ten
rounds) moved 43 pinned research-order and exploration tests and made no
difference in the replayed 1v1, where the Human seat was at its unit limit
from round 4.

**Not done (follow-ups).**

- An allied (Cooperative) seat far from the player never learns his
  cities, since allies share no exploration: in the five-AI game the
  Martian seat was not at war through round 10 and sent six Grunts to
  explore with Coins idle. The engine now shares Cooperative exploration
  and opens allied land (`pulp_wars-vfb0`, `7r150`, above).
- A seat at its unit limit saves for a dear technology instead of growing:
  the Dinosaur seat kept three level-1 cities with 6 Coins idle from round
  6 to 10 while saving 12 for Fortification; a Martian seat sat at three
  units through rounds 3 to 5 saving for Farming. Done in `pulp_wars-phcc`
  (growth in the opening, above); the Martian's wait at its unit limit
  with nothing to buy remains.
- The Martian Saucer and the Dwarf Gyrocopter fly and capture no villages,
  so those seats expand only with their Fighters.

## The freer Bomb Run, Top-Up 4 and Thump 8 (`pulp_wars-0c5f`, `7r149`)

A Gyrocopter may now bomb a unit bombed already this turn, and its landing
is measured from the target's tile
([current rules section 22.5](../product/RULESET_7_CURRENT.md#225-gyrocopters-and-the-bombing-run)).
`planBombRunsV7` is unchanged: it scores every offered run from its exact
preview (a kill included), so it sees the new targets and landings without
a new rule. The bomb threat on a tile (`bombThreatAtV7`) is now the sum of
the bombs of every visible hostile Gyrocopter in range (only the largest
counted before, when a unit could be bombed once a turn). The Top-Up (4)
and the Thump (8) are read from the engine's previews and constants, so
their new values reach the Candy policy unchanged. Not measured in matches
(no simulation was run for this bead).

## The coalition and growth at war (`pulp_wars-9fug`)

The user played against five allied AI seats (Cooperative) and found them
too easy: "they could have crushed me from the beginning but didn't", and
some AI cities did not level up. No rule changed and the identity did not
move; everything below is read from the seat's public view and draws
nothing from the PRNG.

**Why it held back.** Each army seat weighed a position
(`armyAssaultV7`) with its own units only, so five seats that outweighed
the player together each found his line too strong alone and stood off
(no commit, no exchange it would accept). The "together" rules
(`armySupportedV7`, `armyAloneV7`) counted only own units as company, and
the strategic choice of a front (`campaignPlanForPolicyV7`) knew nothing
of an ally already fighting at a city.

**Why cities stopped levelling.** The war footing (`armyPressedV7`) is on
while an enemy army is in the field anywhere near the seat's units, not
only at its gates; then no construction that costs Coins was a candidate
while a city could train (a Human, Martian, Dinosaur, Ice Folk, Dwarf,
Candy, or Cult seat bought growth only with the Coins for its dearest unit
left over; an Undead or Goblin seat never), a city level included. And a
Farm, Mine, or Lumber Camp that does not level a city at once scored 1140,
below training at war (1215). A level-up reward itself is never skipped:
the engine accepts nothing else while one is pending, and the policy
always chooses one.

**What changed.**

- **The coalition weighs in.** The visible fighting land units of the
  seat's allies (`armyAlliedFightersV7`: a Cooperative match's other AI
  seats, or a mission's team; never one on its owner's center) join the
  position nearest to them as own units do: in its weights, unit counts,
  contact, the joined battle, and the massing (where they stand now). They
  are never moved by the seat, never among the slow units its fast units
  wait for, and never make the seat's own economy go to war
  (`ArmyPositionV7.nearUnits` stays its own). A match without allies is
  unchanged.
- **Company.** An allied fighting unit counts as a friend in the
  "together" filter and the "alone among enemies" rule.
- **One front for the coalition.** An ally's land units within
  `CAMPAIGN_FRONT_CONTACT_V7` of a city's holders put that city in
  contact (`CAMPAIGN_FRONT_WAR_STEPS_V7` nearer), as the seat's own units
  do, so the seat marches on the city its allies fight at; and an ally's
  units within `CAMPAIGN_FRONT_SIZE_RADIUS_V7` of a target count toward
  the units already out, so the wave at home sets out to join them.
- **Growth first when safe** (`armySafeGrowthV7`). With no hostile land
  unit within `ARMY_NEAR_THREAT_RADIUS_V7` of an own center and at least
  as many land units as cities and `ARMY_UNDEAD_SPARE_UNITS_V7` more,
  growth at most `ARMY_SAFE_GROWTH_COINS_V7` (3) Coins a point of
  population (a Farm, a Mine, a Lumber Camp, a building with enough
  neighbours) has the cheap growth's priority (1218, above training at
  1215, below the due research at 1219). With no hostile land unit that
  near, a city level and such growth also pass the war footing and the
  savings plan. A city under real threat (an enemy within four tiles of a
  center) trains first as before, and so does a thin army.

**Tests.** `tests/unit/ruleset-v7-coalition-ai.test.ts`, hand-built
Cooperative boards, one decision or one turn each: one seat alone does
not commit while the coalition does (NONE before), the coalition attacks
two Swordsmen and advances on the player's capital (it attacked nothing
before), it closes in on a position only the coalition outweighs (it ended
its turn before), both allied seats march on the player, a wave sets out
at once to join an ally's units at the player's city (it waited before), a
seat marches on the city its ally fights at rather than an equally near
one (the other before), a seat at war far from home builds a Lumber Camp
before a unit and levels its capital (it trained before), a seat under
threat or with a thin army still trains, and a pending reward is chosen.
One pin moved: in `tests/unit/ruleset-v7-goblin-step2.test.ts` a Goblin
seat with a Knight six tiles off now takes its level-1 capital's two Fruit
harvests and the level's reward (revision 16) before the urgent Drill (the
war footing used to hold the harvests back). No match was played (no
simulations).

**Not done.** Allies share no exploration and may not enter each other's
territory (current rules section 3): a seat that has not seen the player's
city does not march on it, and a seat whose only road to the player runs
through an ally's land has no route. The commit weights themselves are
unchanged. (Since `pulp_wars-vfb0`, `7r150`, Cooperative allies share
exploration and may cross allied land; the route helpers listed in that
section above still plan around it.)

## Land Grant and the Shaman's heal (`pulp_wars-9nyy`, `7r148`)

A Land Grant now claims every unowned tile of the city's 5 x 5, explored or
not ([current rules section 4.1](../product/RULESET_7_CURRENT.md#41-territory)).
The policy's ground count for it (its priority, its Move-tier value, and its
city-action utility) is the tiles the grant may claim as far as the seat
knows (`landGrantMayClaimV7`): unexplored ones count, so a city at the edge
of the fog is worth more than before. The Ice Folk ice count
(`landGrantIceTilesV7`) still reads explored water only (an unexplored
tile's terrain is unknown). A Dinosaur Shaman's Tend Wounded is valued at 4
HP a target (every healer's is since `7r158`, [above](#one-healing-for-every-healer-pulp_wars-moh3-7r158)).
Not measured in matches (no simulation was run for this bead).

## The coast war (Fjords) (`pulp_wars-b4go`)

A Fjords board (`pulp_wars-muq2`,
[map scale 5.9](../product/RULESET_7_MAP_SCALE.md#59-fjords-pulp_wars-muq2-pulp-wars-poc-7r147))
is one landmass cut by deep inlets. The overseas naval plan did almost
nothing there (it plans for another landmass), and while it is active the
army play is off. On a Fjords board the naval plan has a second shape,
built by `coastNavalPlanWorkV7` from the geometry and decisions of
`src/ai/v7-coast.ts`. No ruleset identity changes: only the Normal AI
reads it.

**When it applies.** The match's public map type is `FJORDS`
(`coastWarMapV7`), not a geometric test alone: such a test would also
fire in some positions of Lakes, Pangea, and authored missions, whose
policy is unchanged. Within a Fjords match everything is read from the
explored board; an unexplored tile counts as walkable land (the map is
one landmass), so a walk is never overstated by fog.

**The army play stays on.** `navalOverseasV7` (active and not a coast
war) is what now switches the army rules, the naval Coin reserve, and the
other overseas economy rules. A coast war never does.

**What it reads.** The walk from the own cities to each known hostile
city and free village, and the way by sea (to an own Port or Port site,
sail, land, walk). The sea is a **shortcut** when it beats the walk by
more than `NAVAL_SEA_ROUTE_MARGIN_V7` (3). A hostile city's center within
3 tiles of water a ship of the seat can reach is a **shore** to bombard.
A hostile warship within 5 of an own city, Port, or unit afloat is a
**defence**.

**Due** (`coastDueV7`): a defence at once; otherwise a shortcut, or a
shore after contact, from round 4 with two cities (round 8 with one).

**Research and Port.** Shorecraft (1221: after a city level and the
growth harvest, before the army's due research) and the first Port, or
one that serves the crossing (1220). Navigation at once when only Deep
Water crosses. With a Port, a warship, and three cities, Navigation then
Naval Engineering (1150). Only a hostile land unit on or beside an own
center holds these back (and not even that in a defence); the army floors,
savings plan, and war footing do not (Shorecraft, the crossing's Navigation, and the Port; the
Battleship's two only pass the war footing).

**Fleet** (`coastFleetWantedV7`): one ship to escort a crossing; with a
shore to strike one per three land units, at most three; against warships
one more than there are, at most four. With Naval Engineering half of a
fleet of two or more are Battleships, and their places wait for the Coins.
A city launches the wanted ship before its land unit (1302), except while
land units threaten it or the ship would be sunk on the dock, from the
dock nearest the fleet's work. Beyond the fleet no ship is trained, bar
the counter to a warship in a defence.

**Where ships go.** A blockader of an own dock; with hostile ships in
sight, the convoy; hostile ships within 5 of the seat; else the shore
(water beside hostile centers and visible hostile land units; a
Battleship to two or three tiles off); else hostile ships anywhere, else
the water off the landing. A ship leaves a Port that units are waiting to
board at (831).

**Crossing.** The transports serve one objective: of those the sea is a
shortcut to, a hostile city first, then the nearest by sea from home. A
unit boards only where its own way (walk round to the Port, sail, land,
walk) beats its walk to that objective by more than 3, by a walk that
goes round inlets. For a village one capturer sails; for a city every
capturer whose way by sea beats its walk to every known city gets no land
job. A garrison with a hostile unit within 5 stays. Where nobody boards
(no shortcut, a Port still to build, transports held off a target that is
being taken, a hostile warship and no own one) and for flyers there is no
way by sea, so those units march instead of waiting on the bank.
Transports follow the cost of the rest of the trip, which only falls, and
land beside the
objective; after landing the walk is short, so they do not board back.
The wave, landing-in-force, and exposure rules of the overseas plan apply.
A Shipyard counts as a Port to board at (the overseas plan still reads
Ports only).

**On foot.** A ground unit without a campaign job is drawn to its
objective by the walk, not the straight line that ends on a bank.

**Ice Folk** keep the ice plan and the fleet-only route; the coast war
only sizes and launches their fleet.

**Tests.** `tests/unit/ruleset-v7-coast-war-ai.test.ts` (hand-built
inlet boards and single turns on generated maps). No match was played.

**Not done.** No ship is moved to screen a landing beyond the existing
escort; one crossing objective at a time; a siege unit never sails for a
village or city unless it captures; the generic economy still builds as
many Ports as add population; ship training does not save Coins for a
Battleship.

## The Heal button (`pulp_wars-6y2r`, `7r143`)

A `HEAL` is offered for exactly the units the recovery Wait below held
(idle recovery would heal them now; a Crashed unit is never offered one),
so the seat Heals where it Waited: `HEAL` is the candidate, scored as
that Wait was (930 at half HP or less, else 300 to 400, with the same
Saucer, Troll, and grown-dinosaur exceptions), and a `WAIT` is never a
candidate. The unit heals at once and its turn is spent (`recovered`), so
it gets no other candidate. The army storm hold refuses a Heal as it does
a Wait (a Heal spends the Move).

## One tile, one meaning (`pulp_wars-3u8d`, `7r131`)

The policy plays the commands the engine offers, so the `7r131` rules
([current rules, the `7r131` paragraph](../product/RULESET_7_CURRENT.md#pulp-wars-ruleset-7-current-rules))
change what it can pick, not how it scores:

- **Recover.** No `RECOVER` is offered. A wounded unit that idle recovery
  would heal (`queryIdleRecoveryV7`, minus a Crashed unit) is held with a
  **Wait** scored as its Recover was (930 at half HP or less, else 300 to
  400), and that unit gets no other candidate that turn
  (`recoveryWaitV7`, `heldByWaitV7`), so End Turn heals it. Every rule
  that compared a priority with "Recover (930)" compares it with this
  Wait.
- **Swallow.** The Abomination's `ATTACK` on a unit it may swallow
  (`queryAttackSwallowsV7`) is the Swallow: it is a candidate only when
  `giantSwallowScoreV7` scores it (never below `SWALLOW_MINIMUM_HP_V7` of
  the Abomination's own HP) and is scored as the Swallow, not as an
  exchange. An Abomination can no longer choose to kill such a unit with a
  blow instead.
- **Board.** A ship's `ATTACK` that boards (`queryAttackBoardsV7`) is
  scored by `navalBoardScoreV7` and is a candidate only when that score is
  not negative; the naval best-attack loop skips such attacks.
- **Bolas, Tractor Beam, Moon Gun.** The Sled's Bolas source needs a gap
  of exactly 2; the Saucer never pulls an own unit (the Mothership's Heavy
  Tractor Beam still may); a Moon Gun shot is only offered to a tile the
  unit could not walk to.

## Barricades in skirmish (`pulp_wars-ovqq`)

The user asked for the AI to treat Barricades sensibly in skirmish games.
A skirmish seat's units already follow the campaign plan's job routes,
which `pulp_wars-54fb` (below) taught the Barricade rule, so a city walled
by a Dwarf player was already broken into. Two other route searches still
read a Barricade's tile as open ground, and the AI never built one. This
bead puts the same rule into those searches, all through the helpers of
`src/ai/v7-barricades.ts`. No rule changed and the identity did not move.

- **The scouts' routes** (`src/ai/v7-exploration.ts`). A scout's way to a
  frontier tile, and the tile it picks, came from the exploration survey's
  own searches (the half-point cost search and the goal's step field). An
  own or allied Barricade is now never enterable there, and stepping onto
  a hostile one costs `BARRICADE_CROSSING_COST_V7` steps, in both searches.
  A scout used to pick a Barricade on the frontier as its goal (the first
  tile in index order) and hit it with an open frontier tile beside it; it
  now goes round, and breaks through only when the Barricade is the only
  way on (the explore job's field is a route like any other, so the
  attack rule applies to it unchanged).
- **The endgame siege's routes** (`src/ai/v7-endgame.ts`). Both endgame
  fields (units are walls; a Move-2 unit passes its own) now pay the
  crossing cost too (`landRouteStepsV7` over the same tiles), so the siege
  no longer draws capturers to a walled side of the last city when an open
  side is at most three steps further. A capturer or siege unit whose
  endgame route runs through a hostile Barricade in its range breaks it
  (`endgameBarricadeOnRouteV7` in `src/ai/v7.ts`), as a unit does on its
  campaign route; that covers a way round its own units block.
- **The choke** (`barricadeChokeValueV7`). A Dwarf Engineer builds a
  Barricade on an open land approach (explored Grass or Forest, no site,
  no Barricade) of an own city next to it when that city has two or three
  such approaches and a visible hostile land unit that can attack stands
  within `BARRICADE_CHOKE_THREAT_RADIUS_V7` (3) of it. The approach nearest
  the attackers goes first (strategic value minus that distance), at
  `BARRICADE_CHOKE_PRIORITY_V7` (880): below every attack on a unit and the
  breach, above the routine Moves. It never closes the last approach, so
  the seat's own units still get in; any other Barricade is not built.

What did not change: the siege of a single-file front
(`src/ai/v7-chokepoint.ts`) still finds its corridor with its plain
breadth-first search (its run detection counts single steps); a unit at a
Barricade in such a corridor breaks it by its campaign route. A unit with
no campaign job and no endgame route (a garrison, a defender holding a
threatened own city, a unit going by sea) hits no Barricade.

**Cost.** With no Barricade in the view every search is the plain search it
was and every decision is byte-identical; the marks are one pass over the
view's Barricades per survey or plan, and the breach check reads the
endgame field only for an offered `ATTACK_BARRICADE`.

**How it was made.** Under the rule of no simulations, in
`tests/unit/ruleset-v7-barricade-skirmish-ai.test.ts`, on a hand-built
Human-against-Dwarf skirmish board, one decision each: a capital sealed by
two Barricades is broken into; with one approach open the Fighter walks in
by it; a Barricade off every route changes no decision; a scout goes round
a Barricade on the frontier and breaks through when both ways on are
barricaded; the endgame field goes round a Barricade and crosses it when
the way round is closed; a capturer whose endgame route runs through a
Barricade breaks it; the Engineer closes the approach the attack comes by,
and builds nothing with one approach left, with no threat, or on open
ground. Five Barricade-free states (the walled city, fog, the endgame, a
gap in a wall, the Dwarf seat) keep the decision fingerprints taken before
the change.

## Barricades in the way (`pulp_wars-54fb`)

In Dwarf mission 1 the dead never attacked the Barricades Tobbin stood on
Copperstep's four land approaches. The policy gave `ATTACK_BARRICADE` no
score at all (no candidate), and the campaign routes ran through Barricade
tiles as if they were open, so a unit walked up to the wall and then had
no Move that made progress and nothing else to do. This bead gives every
seat one rule for Barricades, in `src/ai/v7-barricades.ts`. No rule
changed and the identity did not move.

**The rule.** A land route goes round a hostile Barricade when the way
round is at most `BARRICADE_DETOUR_STEPS_V7` (3) steps longer, and through
it otherwise; a unit whose route runs through a hostile Barricade in its
range attacks it.

- **The routes.** The campaign plan's job fields and a directive's zone
  fields (`landRouteStepsV7`) never enter a known Barricade of the seat or
  an ally (nobody can break it), and pay `BARRICADE_CROSSING_COST_V7` (5:
  the step, the 3 steps of detour, and one more) to step onto a known
  hostile one. The shortest route therefore goes round whenever the way
  round adds 3 steps or fewer, and through the Barricade when every way
  round is longer or there is none. A unit marching on a walled town still
  gets its job and walks up to the wall.
- **The attack.** A hostile Barricade the unit can hit now is on its route
  (`barricadeOnRouteV7`) when the route's cost from the Barricade plus the
  Chebyshev distance to it is no more than the route's cost from the unit.
  Such an attack scores at `BARRICADE_BREACH_PRIORITY_V7` (890): below
  every attack on a unit (900 and up) and every engagement, above the
  approach Moves (700 to 762), which make no progress at a wall. Of two
  Barricades on the route the weakest goes first (strategic value minus
  its HP), then the most damage (10 a point, 20 more for breaking it).
- **What is never hit.** A Barricade beside the route, behind the unit,
  or one the route goes round; a unit without a campaign job hits none.

With no Barricade in the view nothing changes: the searches are the plain
breadth-first searches they were and no `ATTACK_BARRICADE` is offered.

**How it was made.** Under the rule of no simulations: each rule is shown
on hand-drawn route boards and on DWARF_1's own board (its four approaches,
a walled Copperstep, one open approach, a Barricade behind the unit), one
decision each, in `tests/unit/ruleset-v7-barricade-ai.test.ts`. The
numbers are first values, not tuned by play.

**What it does not do.** The AI still never built a Barricade (until
`pulp_wars-ovqq`, above, let a Dwarf Engineer narrow a threatened city's
choke), and the
army's assault still masses outside a defended town before it commits
(a walled town is no exception); once its units stand at the wall they
break it.

## The exploration plan (`pulp_wars-nc6`)

The [campaign plan](#campaign-expansion-exploration-and-standing-pressure-pulp_wars-9s01)
sent a scout to the nearest explored land tile next to an unexplored one
and kept one scout once an enemy city was known (two while the seat had
fewer than three cities). In hand-played games AI seats stopped exploring
once they met an enemy: seats with three cities had unexplored land beside
them, and a scout turned back whenever an enemy came in sight, because its
nearest frontier lay behind that enemy. This bead gives the army seats
(every offered faction) an exploration plan. No rule changed and the
identity did not move. The code is `src/ai/v7-exploration.ts` (the plan,
pure functions of the seat's view), the `sendScouts` step of
`src/ai/v7-campaign.ts` (which asks it), and `explorationHoldsMoveV7` in
`src/ai/v7.ts` (the Move rule). A seat that does not play the army rules
plans as before.

**How it was made.** Under the rule of no simulations: no match and no
head-to-head run (the bead asked for a few dozen games of the new plan
against the old one; they were not played). Each rule is shown on a small
hand-built state with fog in `tests/unit/ruleset-v7-exploration-ai.test.ts`.
Nothing is tuned by play; read the numbers as first values.

### Which frontier

A frontier tile is an explored tile the scout can stand on with an
unexplored tile next to it. A scout takes the tile with the highest value:

| Term                                                                                                | Value                                |
| --------------------------------------------------------------------------------------------------- | ------------------------------------ |
| Every unexplored tile inside the scout's Sight from the tile                                        | 2 (`EXPLORATION_REVEAL_WEIGHT_V7`)   |
| Every unexplored tile within three tiles of it (`EXPLORATION_POCKET_RADIUS_V7`): the land behind it | 1                                    |
| The tile is within four tiles of an own city center (`CAMPAIGN_HOME_FRONTIER_RADIUS_V7`)            | 6 (`EXPLORATION_HOME_VALUE_V7`)      |
| Every turn the scout needs to get there                                                             | minus 6 (`EXPLORATION_TURN_COST_V7`) |

(Since `pulp_wars-r7sq` a seat in its first ten rounds or with fewer than three
cities looks first for
[the villages near home](#villages-near-home-where-one-can-stand-pulp_wars-r7sq);
the values below are for what comes after that.)

Ties go to the shorter way, then to the lower tile index. A single
unexplored tile in a corner is worth less than a dark side of the map three
turns farther away, and the land beside an own city comes first among equal
stretches. The tiers of the campaign plan stay in front of the value: the
frontier within four tiles of an own center while the seat is in its first
ten rounds or has fewer than three cities, then the frontier within three
tiles of enemy territory whose city has not been seen (or, while no enemy
city is known, of a visible enemy unit), then any frontier.

The scout's own Sight and movement are used:

- **Sight** is the unit's Sight with its owner's technologies (a Raider,
  Wolf Rider, or Ghoul sees two tiles), one more from a Mountain when the
  seat has Engineering.
- **Terrain.** A unit on foot crosses Grass and Forest, and Mountains with
  Engineering. A walker (the Tripod) and a Mountain-born unit (the Yeti)
  cross every Mountain. A flyer crosses Mountains and Rifts. No route ends
  on water.
- **Turns** are the steps of the way divided by the unit's Move, a step
  from Snow onto Snow counting half for a unit that Glides. Roads and the
  stops at Forests and Mountains are not counted.

### Safe routes

A tile is inside an enemy's reach when a visible hostile unit with an
attack stands within its Move plus its range of it, as the crow flies (a
ship or an embarked unit: its range). That is never less than the unit's
real reach.

- No such tile is a goal, and the route to a goal crosses none (the tile
  the scout stands on excepted). The job is marked `safe`.
- A scout with no safe goal gets no exploration job once an enemy city is
  known: it marches with the army. While no enemy city is known it takes
  the nearest frontier whatever stands near it, as before (the first scout
  still goes).
- **The Move rule.** A scout's routine Move (exploring, approaching, or
  regrouping; a capture, a kill, a village, and a retreat have higher
  priorities and are not touched) does not end on a tile where the visible
  enemies can hit it harder than where it stands, unless an own fighting
  land unit stands within three tiles of that tile (`ARMY_ALONE_RADIUS_V7`:
  it is not alone there, so the group that follows the first scout still
  meets the enemy together).
- A scout on a safe route that stands outside every reach is not called
  back by the "alone among enemies" rule (priority 705) any more: it goes
  on around the enemy. One that stands inside a reach still goes back.

### How many scouts

Once an enemy city is known the seat keeps the larger of what the campaign
plan gave it (one; two or three while it has fewer than three cities or
plays its first ten rounds with unexplored land at home) and the smallest
of:

- the stretches of frontier it can explore: ground frontier tiles outside
  every enemy's reach that an own unit or center can walk to, with at
  least three unexplored tiles within three tiles
  (`EXPLORATION_STRETCH_TILES_V7`), no two of them nearer than four tiles;
- three while half of the map is unexplored
  (`EXPLORATION_SHARE_THREE_SCOUTS_V7`), two while a fifth is
  (`EXPLORATION_SHARE_TWO_SCOUTS_V7`), one below that;
- one for every three free capturers, at least one
  (`EXPLORATION_CAPTURERS_PER_SCOUT_V7`).

Before an enemy city is known the same number replaces the two scouts of
the campaign plan when it is larger. A seat whose naval plan sails, or that
owns Shorecraft, keeps the numbers it had (its free units are for the
Port).

Each scout takes its own stretch, at least four tiles from the others
(`CAMPAIGN_EXPLORER_SPACING_V7`). The fastest capturer scouts, then the
oldest; once an enemy city is known, a unit that stands inside an enemy's
reach is in a fight and scouts last. A Gyrocopter scouts too (the policy
plans no capture with a flyer, so it was never a scout); it never leads the
group that follows the first scout, because that group walks. Before an
enemy city is known a unit follows the first scout that moves as it does (a
Yeti follows the first Yeti over the Mountains, a unit on foot the first
scout on foot), or the other one as far as that scout's route goes.

### Villages

Every explored free village still gets the nearest capturer. New: a village
that no other capturer can walk to goes to the scout that can. (The first
scout is chosen before the villages are handed out, so a seat with one unit
explored past the village it had just revealed. Since `pulp_wars-r7sq` a seat
that looks for villages gives them out before its first scout.)

### When it stops

- Nothing unexplored can be reached safely: no scout has a goal.
- **The bodies are needed at home** (`explorationHomeDangerV7`): at some own
  center the hostile land units within three tiles weigh at least as much
  as the own land units within three tiles (by the army rules' unit
  strength; a seat that takes villages first counts only the enemies on
  its own land). No scout is sent then, except the first scout while no
  enemy city is known, and a seat that still expands does not spread its
  capturers over the frontier.

### What it does not do

It does not explore by sea, does not train a unit for scouting, and does
not count Roads or the stops at Forests and Mountains in a scout's turns.
A Saucer and a Mothership do not scout (the Martian seat's own rules place
them). The reach of an enemy is measured without terrain, so a scout keeps
farther from an enemy behind a lake than it must.

### Information

The plan reads the viewer's explored tiles, the units on them, and the
viewer's own technologies. An unexplored tile is counted and never read:
the view carries no terrain, site, or unit for it. "Plans the same whatever
the unexplored tiles hide" in the tests compares the jobs and the Moves of
two states that differ only on unexplored tiles (a village, Mountains, and
a hostile army). Nothing draws from the PRNG or depends on elapsed time.

### Cost

One pass over the board for the survey, one breadth-first search for the
stretches, and for each scout two searches from its tile and one from its
goal at most: the searches the campaign plan made for a scout before, plus
one.

## The siege rules (`pulp_wars-0pgd`)

[The siege rules](../product/RULESET_7_CURRENT.md#47-siege-and-capture)
(`pulp-wars-poc-7r80`) let a besieged city build, refuse every tile
command but Blast Mountain on a tile a hostile unit stands on, and put a
level-up reward unit on its city's center, where the unit standing there
steps aside or dies. The policy was kept working, with one rule added.

- **Building under siege.** Nothing in the policy filters build commands
  by siege: it scores the commands the engine offers, so a besieged seat
  now builds what it would have built anyway. A tile under an enemy unit
  is simply not offered. The public economic potentials (the long plan)
  ignore where enemy units stand this turn.
- **The reward choice** (`rewardWithArrivalV7`, `src/ai/v7.ts`, on top of
  [the ladder policy](#the-reward-ladder-rework-pulp_wars-zypi), from
  `previewRewardArrivalV7`). **Reward arrival** (`pulp_wars-sa3h`,
  `pulp-wars-poc-7r114`): a reward unit takes the center and pushes the
  unit there off, unharmed. A reward unit that pushes a **besieger** off
  is taken whenever one is offered (the ladder's choice when it does,
  else the first offered that does): the push ends the siege and the
  besieger's capture. A reward unit that would push the seat's **own
  channelling cultist** (a strand, a grip, or a ritual, which a push
  breaks) is not taken when another reward is on offer. Pushing its own
  or an ally's garrison costs nothing, so that is not weighed. (From
  `7r80` to `7r110` the same function also refused a reward unit that
  would kill the seat's own garrison; from `7r111` to `7r113` reward
  placement, `pulp_wars-spue`, moved nobody and the choice was the ladder
  alone.)
- **Timing a level for a siege** (`levelUpPushesBesiegerV7`,
  `pulp_wars-sa3h`): a growth action (`previewEconomicV7`) or a Monument
  that takes a city besieged by a visible hostile unit to a level whose
  reward choice offers a unit that pushes that besieger off
  (`previewRewardArrivalV7`) scores priority 1290
  (`BESIEGED_LEVEL_UP_PRIORITY_V7`) and +40 strategic value: above every
  other growth (1210 to 1218), below a reward choice (1300) and the
  attacks that kill. The opening rule that keeps construction below the
  level-1 capital's growth harvest still applies.

Proven on hand-built states in `tests/unit/ruleset-v7-siege-rules.test.ts`
and `tests/unit/ruleset-v7-reward-placement.test.ts`; no match was played.

## The giants' signatures (`pulp_wars-w49.31`)

Every faction's giant has a signature ability since `pulp_wars-w49.30`
([the giants spec](../product/RULESET_7_GIANTS.md#6-final-rules),
[current rules section 11.1](../product/RULESET_7_CURRENT.md#111-the-giants-signatures)).
The engine bead kept the policy legal and no more: it never asked for the
four new commands. This bead makes each seat use its own giant's signature
on purpose, and makes every seat read a hostile giant's
([section 9 of the giants spec](../product/RULESET_7_GIANTS.md#9-normal-ai)).
No rule changed and the identity did not move. The code is
`src/ai/v7-giants.ts` (the pure helpers and the numbers) and the `giant…`
functions of `src/ai/v7.ts`; every rule is gated on `giantFactsV7`, which
is null in a view with no visible land-form giant that has a signature (the
neutral Giant Spider has the role and none), so such a view decides as
before.

**How it was made.** Under the rule of no simulations: no match, no
diagnostic run, and no hand play with `lab --giant` (the bead asked for
about five hand-played turns for each faction; they were not played). The
rules and the numbers are reasoned from the giants spec and the engine's
previews, each rule is shown on a small hand-built state in
`tests/unit/ruleset-v7-giants-ai.test.ts`, and every projection is compared
there with the engine's own preview or event. Nothing is tuned by play;
read the numbers as first values.

### The giant's own seat

| Signature                     | What the seat does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | Where                                    |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| Crushing Shove (Juggernaut)   | The crush on the target and the collision on the hostile unit behind it are in the blow's value (10 a point and 20 a kill, and their share of each unit's value), so of two targets it strikes the one with a unit behind it. A crush that kills has a kill's tier (1180, 1280, and 1350 with 50 on a hostile center). A Push that moves a garrison off a hostile center is worth what a Charge!'s is, and goes at 1345 with an own capturer within two tiles.                                                                                                                                                                               | `giantAttackValueV7`, `crushOutcomeV7`   |
| Swallow (Abomination)         | Its `ATTACK` on a unit it may swallow is the Swallow (`7r131`); before, it swallowed only a unit its attack would not kill this turn. Never below `SWALLOW_MINIMUM_HP_V7` (16) of its own HP. The victim leaves the board, so the Swallow has a kill's tier and the victim's whole value (the dearest unit first), `SWALLOW_ZOMBIE_VALUE_V7` (12) for the Zombie, and the tiers of a cleared hostile center and of an enemy taken off an own one.                                                                                                                                                                                            | `giantSwallowScoreV7`                    |
| Goblin Toss (Troll)           | One throw for each Troll, of the forty or so the engine offers: the landing tiles are ranked by a one-wave blast, and for the best two the Kaboom is previewed exactly on the view with the Goblin on the tile. The throw is made when that blast kills or deals `TOSS_MINIMUM_NET_DAMAGE_V7` (8) to hostile units net of own, and the policy would set it off there. The thrown Goblin's Kaboom then has a kill's tier at least (1178). A Troll with a throw keeps a blow that does not kill for it. A Goblin's routine Move beside a Troll with fewer than two Goblins and an enemy within five tiles is worth `TOSS_ESCORT_VALUE_V7` (6). | `giantTossPlanV7`, `tossedGoblinV7`      |
| Thunder Stomp (Brontosaurus)  | It Stomps when the Stomp's hits (10 a point, 20 a kill) are worth at least its best attack's immediate value (the damage less the retaliation). An attack that kills, and grows it, is preferred unless the Stomp kills two units. A Brontosaurus with a Stomp neither attacks nor walks away (the Stomp needs it unmoved). A Field Defense it smashes is worth 8 on hostile land and costs 8 on own.                                                                                                                                                                                                                                        | `giantStompPlanV7`                       |
| Overstride (Colossus)         | The trample of an offered Move is in its value, and a trample that kills has a kill's tier. A Colossus strides over a unit to a tile with a ranged, siege, or support unit in its range, when none is in range now, at the breakthrough tier (1177); a full-power kill from where it stands (1180) goes first. (Only a Cooling Colossus strode until `pulp_wars-bxpj`, 7r145.)                                                                                                                                                                                                                                                               | `giantMoveValueV7`                       |
| Glacial Smash (Frost Giant)   | The projection of its blow reads its own threshold (8), so its combined kills count the smash. A Giant that has not moved steps where its Cold Aura freezes a unit before it strikes (a Frozen unit does not strike back): at 1177, and at a Shatter setup's tier (1179) with the unit's value when its smash from there kills one; never onto a tile where the visible enemies kill it. Each unit the aura or the shards newly freeze is worth `GLACIAL_FREEZE_VALUE_V7` (6).                                                                                                                                                               | `giantMoveValueV7`, `iceFolkBlowV7`      |
| Siege Hammer (Brass Titan)    | The projection of its blow leaves out the fortification, as the engine does. The blow that razes Walls (`SIEGE_HAMMER_WALLS_VALUE_V7`, 30) or smashes a Field Defense (8) goes before the other blows on that unit (1178), with 3 for each level ignored. Its Move is worth `SIEGE_HAMMER_APPROACH_VALUE_V7` (6) a tile nearer the nearest hostile city with Walls.                                                                                                                                                                                                                                                                          | `giantAttackValueV7`, `giantMoveValueV7` |
| Break Off (Gingerbread Giant) | One Break Off of the twenty-eight pairs: the two tiles nearest the enemy. Only with `BREAK_OFF_MINIMUM_HP_V7` (26) HP, a hostile land unit within four tiles, and no blow of its own that kills; a Giant that breaks off keeps a blow that does not kill for it. `BREAK_OFF_PRIORITY_V7` (1175) is below every kill and below a Re-bake (1265).                                                                                                                                                                                                                                                                                              | `giantBreakOffPlanV7`                    |

**Break Off and the Re-bake.** The built rule is two full-HP Gingerbread
Men for 10 HP with no slot rule (the user's change of 2026-10-09): a Break
Off puts the home city two over its limit, and a Re-bake is refused in a
city that is over. So the Re-bake into that city comes first, the reverse
of the order the Candy redesign gave for the design's single Trooper; its
[section 7.9](../product/RULESET_7_CANDY_REDESIGN.md#79-gingerbread-giant-break-off-from-the-giants-spec)
and section 13 were corrected to the built rule. The 26 HP are the
design's 24 for a piece of 8 (16 are left either way).

### Against a hostile giant

| Signature      | What every seat does                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Where                                              |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Crushing Shove | The danger of a tile includes the crush when the unit would not be pushed there (a blocked tile behind it, for a strike from where the Juggernaut stands or from a free tile beside it). A Move that lines two own units up for it costs the crush and the collision on them, and is not made as a routine Move when either hit kills. Behind the garrison of an own center the same Move is worth `CRUSH_BACKSTOP_VALUE_V7` (10) instead: the Push would empty the center. | `crushDangerV7`, `crushColumnV7`                   |
| Swallow        | A unit an Abomination with an empty belly would swallow on a tile is in lethal reach there (the engine's own `swallowRejectionV7`). A Move into that reach costs half the unit's value and is not made as a routine Move; a unit that stands in it steps out (935) to a tile where the visible enemies do not kill it.                                                                                                                                                      | `swallowDangerV7`, `giantLethalAtV7`               |
| Goblin Toss    | A Goblin beside its seat's Troll, or one step from it, strikes from every landing tile: its reach, and so the danger of the tiles around them, and the rule against bunching up where a Kaboom would profit.                                                                                                                                                                                                                                                                | `hostileTossLandingsV7`, `hostileKaboomExposureV7` |
| Thunder Stomp  | The Move that makes a second own or allied unit beside a Brontosaurus costs the Stomp's hit on the mover, and is not made as a routine Move when that hit kills it. (One unit beside it is attacked, which the danger of the tile already counts.)                                                                                                                                                                                                                          | `stompCrowdV7`                                     |
| Overstride     | The Colossus's reach passes units and zones of control, so a screen does not hide the units behind it.                                                                                                                                                                                                                                                                                                                                                                      | `publicThreatenedTilesWorkV7`                      |
| Glacial Smash  | A unit the visible damage leaves alive at 8 HP or less, in the reach of a Frost Giant that is not Frozen, is in lethal reach (its Cold Aura freezes the unit, its blow shatters it). A Move into that reach costs half the unit's value and is not made as a routine Move. Another giant is never shattered.                                                                                                                                                                | `glacialSmashLethalV7`, `giantLethalAtV7`          |
| Siege Hammer   | The projected blow of a hostile Titan ignores the Walls, the Field Defense, and Dig In of the unit it strikes.                                                                                                                                                                                                                                                                                                                                                              | `publicProjectedDamageWithLookupV7`                |

A routine Move is one below 1100 (`GIANT_ROUTINE_MOVE_PRIORITY_V7`): a
committed unit, a kill, a capture, and the step onto a threatened center
are not held back, they only weigh the cost. Break Off has nothing to play
against (the Gingerbread Men are Toffee Troopers).

### What each projection equals

- The crush and the collision are `crushDamage` and `collisionDamage` of
  `queryCombatPreviewV7` and equal `UNIT_CRUSHED`. The Push preview is
  `UNKNOWN_BEHIND_FOG` whenever no own unit detects the tile behind,
  whatever stands there; the view still lists every unit on an explored
  tile, so a collision in the preview proves the crush, and without one the
  tile is read as the Push conditions read it (`pushBlockedForPolicyV7`).
- A Swallow's HP is `previewSwallowV7` and equals `UNIT_SWALLOWED`; the
  danger of a Swallow is true exactly when the engine's
  `swallowRejectionV7` lets the Abomination swallow the unit from a tile
  beside it (its `ATTACK` there is the Swallow since `7r131`).
- A throw's score is the Kaboom's score on the view with the Goblin on the
  landing tile, and equals the Kaboom's score and `previewKaboomV7` after
  the real `TOSS`.
- A Stomp's hits are `previewStompV7` and equal `THUNDER_STOMP`; a trample
  is `previewTrampleV7` and equals `UNITS_TRAMPLED`; a hostile Colossus's
  threatened tiles equal `queryThreatenedTilesV7`.
- The units a Cold Aura and the shards freeze equal the two `UNITS_FROZEN`
  events, and the projected Glacial Smash is the preview's `shatters` and
  `glacialSmash` after the Move.
- A Titan's projected blow equals the preview's `damageToDefender` for an
  own and for a hostile Titan; `wallsDestroyed` equals `WALLS_DESTROYED`.
- A Break Off's HP, count, and tiles are `previewBreakOffV7` and equal
  `GIANT_BROKE_OFF`.

### What it does not do

- **Estimates, not rules.** The crush in a danger, the column, the Stomp
  crowd, and a hostile Goblin's landing tiles read public tiles and the
  units the view lists; they know no hidden unit and no private research
  of another seat (a Mountain behind a hostile unit counts as blocked).
- **A Goblin that walked before it was thrown** is not told apart from one
  that only walked (`tossedGoblinV7` reads `moved` with no path), so its
  Kaboom keeps the ordinary tier.
- **The Titan's walk** only weighs the Moves the campaign already allows;
  it does not send a Titan out on its own.
- **The Abomination beside an enemy giant** (a note of the spec) has no
  rule of its own; the ordinary danger of the tile is all it reads.
- **Breach.** A seat with Explosives ignores fortification with every
  melee blow, an own Titan's or not. The projection does not read the
  viewer's own Breach (it did not before this bead either); the Titan's
  projection is exact with and without it, because its own signature
  already leaves the levels out.
- **Giants are valued as before** (`retainedUnitValue`,
  `targetStrategicValue`: one formula for every giant, 8 more with Push),
  and the reward giant is taken as before.
- No hand play, no lab run, and no tuning (see above).

Tests: `tests/unit/ruleset-v7-giants-ai.test.ts`.

## The Cult seat

The ninth faction, the Cultists
([current rules, section 26](../product/RULESET_7_CURRENT.md#26-cultist-faction-rules)),
has a Normal AI in four parts: the Cult seat on the army rules (bead A1,
`pulp_wars-mch9.9`), its own commands (A2, `pulp_wars-mch9.10`), its
rituals and tricks (A3, `pulp_wars-mch9.11`), and every seat's play against
the Cult (A4, `pulp_wars-mch9.12`); the corrections from its first real
matches (`pulp_wars-mch9.27`) followed. **The Cult redesign** (approved by
the user on 2026-10-16) rebuilt all four parts for the new Cult, in which
the summons are the army and the robed cultists the casters: the army
rules and Favour (A-R1, `pulp_wars-mch9.38`), the rituals and tricks
(A-R2, `pulp_wars-mch9.39`), the summons (A-R3, `pulp_wars-mch9.40`), and
every seat against the new Cult (A-R4, `pulp_wars-mch9.41`); this section
describes the code after them (`pulp_wars-mch9.47`). None changed a rule or
moved the identity. **The Cult buff** (`pulp_wars-k1li`, `7r152`) changed
the rules under it (Leadership known from the start, with Gathering until
`7r157`, 4 Favour (1 since
the early trim, `pulp_wars-ze7t`, `7r154`; the policy reads no starting
Favour), a star that
lands as the Cult ends its turn, an Imp of 8 HP with Control 0 that
captures, the trickle from every undisrupted Summoner), and the policy
followed: the Imps run the seat's village errands, no strand is planned
for an Imp, and the trickle is no longer a reason to channel. Everything reads the viewer's `PlayerViewV7`, the offered
commands, and the public previews; the policy imports no reducer and draws
nothing from the PRNG. Strands, Control, grips, rituals, marks, and Favour
are all public, so the Cult needs no hidden knowledge and no memory.

**How it was made.** Under the rule of no simulations: no match, no lab
run, no hand-played game, and no tuning. It is a baseline reasoned from the
rules, the engine's previews, and the lessons of the other factions'
passes; each rule is a decision, or the one turn a seat plays, on a small
hand-built state, and the numbers should be read as first values. The
design and the record of what each bead built and decided are in
[the Cultists spec, section 15](../product/RULESET_7_CULTISTS.md#15-normal-ai)
(15.1 to 15.5 the design, 15.6 to 15.10 as built) and, for the redesign,
in [the Cult redesign, section 12](../product/RULESET_7_CULT_REDESIGN.md#12-normal-ai)
(12.1 to 12.4 the design, 12.5 to 12.9 as built); where they differ, what
is written here is what the code does.

Tests: `tests/unit/ruleset-v7-cult-ai.test.ts`,
`tests/unit/ruleset-v7-cult-channel-ai.test.ts`,
`tests/unit/ruleset-v7-cult-rituals-ai.test.ts`,
`tests/unit/ruleset-v7-cult-against-ai.test.ts`,
`tests/unit/ruleset-v7-cult-corrections-ai.test.ts`,
`tests/unit/ruleset-v7-cult-army-favour-ai.test.ts`,
`tests/unit/ruleset-v7-cult-summons-ai.test.ts`,
`tests/unit/ruleset-v7-cult-bound-ai.test.ts` (keeping the summons bound,
`pulp_wars-mch9.57`), `tests/unit/ruleset-v7-cult-buff-k1li.test.ts` (the
Cult buff).

### The Cult seat on the army rules (`src/ai/v7-cult.ts`)

**1. The gate** (`ARMY_PLAY_FACTIONS_V7`, `armyCultSeatV7`: `context.army`
and a Cult viewer). `CULT` is in the list, so **every match of the nine
factions plays the army rules**, and a Cult seat does not put any other
seat back on the older policy. Every Cult rule is gated on a Cult viewer.

**2. The order** (`CULT_RESEARCH_ROLES_V7`). The Summoner, the Idol
Bearer, the Hexer, the Familiar, the Stargazer (A-R1: the warden before the
Hexer; the Chosen and the Caller retired at `7r85`). Since the Cult buff a
Cult seat starts with Leadership (the Summoner; Gathering too until
`7r157`, `pulp_wars-vt9k`) and its free opener still unspent, so the first
research is the shared opening's: the free technology that levels the
capital, now mostly Gathering, else Hunting or Shorecraft. Then, with no
enemy in sight and three Initiates for one city: Crafting, Warding Circles,
Hunting, Hexers, Familiars, Harvest Rites (through Gathering when the opener
was another), Engineering, Gibbering Masses, Forestry, Stargazers, Raiding, and
Tentacles. Harvest Rites and Gibbering Masses are bought before the
Stargazer's technologies (`CULT_RESEARCH_BEFORE_STARGAZER_V7`), Tentacles
after the last unit of the order (`CULT_RESEARCH_AFTER_ROLES_V7`). Five
rules are the Cult's own:

- **Leadership is known from the start** (the Cult buff; it was the second
  technology). A Cult seat is left out of the other "bodies first" seats'
  rule of one growth technology before their first unit
  (`armyUndeadGrowthFirstV7`). While the free opener is unspent
  (`normalOpeningResearchPendingV7`, counting only the technologies beyond
  the faction's start, `researchedBeyondStartV7`), the army research plan
  names nothing and the shared opening picks the free technology.
- **Hexers when a fast unit shows** (`cultHexersWantedV7`). With a hostile
  land unit of the `RAIDER` or `KNIGHT` role in sight and no Hexers, the
  next technology is the first step to Hexers, on the seat's ordinary
  research tempo. The role decides, not the unit's speed.
- **Gibbering Masses when a city is approached** (`cultMassWantedV7`). With
  Leadership and Warding Circles owned and no Gibbering Masses, a visible
  hostile land unit within 6 of an own city
  (`CULT_MASS_ALERT_RADIUS_V7`) moves Gibbering Masses up; the Hexers rule
  goes first when both apply.
- **The Stars Are Right** is named before the shared late technologies once
  every unit of the order is unlocked, an enemy army is in the field, and
  Favour has reached 9 (`CULT_STARS_FAVOUR_V7`, half the Great Summoning's
  18; 12 before the redesign). Below 9 the shared list applies, and it ends
  with The Stars Are Right anyway.

**3. The army** (`CULT_ARMY_SHARES_V7`, `armySharesV7`). 55% line
(Initiates), 10% Idol Bearers, 20% Hexers, 10% Stargazers, and no
breakthrough unit (the Caller's slot is vacant), the same against fragile
enemies (the Cult's answer to a back row is its summons). They add up to
95: the Summoners and the Familiars are counted apart. One Summoner for
every five units, at least one and at most three
(`cultSummonersWantedV7`; six before the redesign); one Familiar for five
units, two at most (`cultFamiliarsWantedV7`). No more Idol Bearers than
cities, nor than a third of the army (`cultIdolBearerCappedV7`: it does not
strike after it moves). The Chosen's cap went with the Chosen.

**4. Bodies first and the rewards** (`cultRobedV7`, `cultBodiesV7`,
`cultBodiesWantedV7`). The seat counts its robed cultists (not the
Familiar, the Thing, or a daemon) and wants the larger of its cities and
two and every own daemon's strands (`cultUpkeepV7`: none for an Imp since
the Cult buff, none for a Mass on its Doorstep) and two, and one more while an Initiate
is wanted for its Favour (`cultFeedWantedV7`: an own Summoner has an enemy
unit or center within 6, and one Initiate's value brings Favour to a
summon's price, or with The Stars Are Right the Great Summoning's, beyond
the Hunger kept; that Initiate's training is worth 150 more). Short of
them it trains before it researches and keeps no Coins for a technology.
At level 2 it takes the Militia (two Initiates) while short of bodies,
threatened, or with fewer than two units a city. At level 3 the shared
rule applies (the Familiar, or Walls for a threatened city). At every level
from 5 it takes the Thing in the Cellar, also with a Thing for every city
already: a body that grips.

**5. Casters, the warden, and the back row** (`cultCasterV7`,
`cultWardenV7`, `cultWeakLinkV7`, `cultEscortV7`, `cultBackRowV7`).

- **Cultists do not brawl.** A caster (every robed cultist but the Idol
  Bearer: the Initiate, the Hexer, the Summoner, the Stargazer, 7 HP each)
  attacks only for a kill, a blow on a frog, a blow that leaves a living
  enemy broken where an own Summoner beside it (or offered a Move beside
  it) can Seize it with a holder this turn (`previewSeizeV7` on the board
  as it would stand), or when the visible enemy kills it where it stands
  anyway (its doomed Sacrifice follows). Its Move may not end in a visible
  player unit's reach that it was outside of, nor nearer such a unit inside
  it, unless an own summon or Idol Bearer stands strictly nearer that unit;
  a plan step, a Move onto a center or a village, and a Move from which its
  own attack kills are exempt.
- **Weak links and the escort.** Every caster is a weak link of a kill
  chain at any HP, so the shared spacing cost (`armyChainSpacingV7`) keeps
  them apart inside the reach of a unit with Overrun: one Knight does not
  ride through a whole circle. The Idol Bearer is the only escort and is
  drawn beside them. The Familiar is not robed and is left to the shared
  rules.
- **The back row out of reach.** A Hexer, a Stargazer, or a Summoner makes
  no Move into a visible hostile melee unit's reach with no own line or
  defender unit nearer to the enemy, nor into the reach of a unit
  with Overrun from outside it. Exempt: the Move from which its attack
  kills, a Move onto a center or a village, and a Summoner's (and a
  holder's) Move to a Seizure. A Stargazer is also a siege unit to the
  shared policy, which keeps it four tiles from its objective until a unit
  with Defense 2 or more can screen it; four tiles is the reach of a star.
  `pulp_wars-mch9.27` (`armyCultBackRowAdvanceHeldV7`): nor does a unit of
  the back row make an attack whose kill advances it onto a tile another
  visible hostile unit can attack next turn (a Summoner killed a wounded
  Catapult, advanced into the player's line, and died), unless the visible
  enemy kills it where it stands anyway. Its kill where nobody else
  reaches, and its hit that does not kill, are the ordinary rules'.

### The plan: channel first (`src/ai/v7-cult-channel.ts`)

The Normal AI chooses one command at a time and remembers nothing. So the
Cult seat's plan (`cultPlanV7`, cached per decision by `cultPlanForV7`) is
made again at every decision from the public view and the commands the
engine offers. It names the **steps** it wants now (each an offered
command, with a priority above every ordinary one), the units it **holds**
for them (a held unit has no other candidate), the broken enemies it keeps
for a Seizure (no attack on one is a candidate), and where each own daemon
may end a Move. A step is a candidate whatever the general Move rules of
the army policy say.

**The order of a Cult turn**, by priority:

| Priority        | Step                                                                                                              |
| --------------- | ----------------------------------------------------------------------------------------------------------------- |
| 4000            | A Seizure, and the Move that makes one legal                                                                      |
| 3990, 3980      | A daemon that cannot be held (a Herald the seat cannot feed among them), and the own units that step away from it |
| 3970            | The Herald's planned Move and attacks, and its Proclaim                                                           |
| 3950            | A Horror's Boo!                                                                                                   |
| 3945, 3940      | Swarm: the second Imp's Move beside the enemy, then each Imp's unanswered attack                                  |
| ordinary + 2000 | The own bound daemons' ordinary Moves and attacks (a daemon acts before its channellers)                          |
| 1950            | Anchor                                                                                                            |
| 1940            | The channellers' Moves and Channels, and an Idol Bearer's step beside a Mass that needs a strand                  |
| 1930            | Bind again                                                                                                        |
| 1920            | The warden: a free Idol Bearer's step to shield the casters                                                       |
| 1915            | The Great Summoning, and the gathering for it                                                                     |
| 1912            | The garrison swap on the lodge or a threatened center (step off, or out of the ring)                              |
| 1910            | Summon: a Gibbering Mass, a Horror, or an Imp, by class                                                           |
| 1900            | The Sacrifice of a spare Initiate (and the one that feeds a Herald's Hunger)                                      |
| 1890            | The Offering                                                                                                      |
| 1875            | Switcheroo                                                                                                        |
| 1870            | The Summoner's Tentacle                                                                                           |
| 1860            | Star-fall, begun alone                                                                                            |
| 1859            | Join the chant, and the step beside the Stargazer to join it                                                      |
| 1855            | An Initiate's step onto a village                                                                                 |
| 1305 and below  | The ordinary play                                                                                                 |
| 10              | The Proclaim of a Herald that has not moved and has nobody to attack                                              |
| 5               | The Sacrifice of a doomed unit (just above End Turn)                                                              |

**1. Channel first.** A candidate channeller is an own robed cultist in
land form that has not used its action and holds no strand; it can channel
a daemon when the engine offers it the Channel, or a Move that ends on land
within 3 tiles of the daemon. Pass 1 gives each bound daemon that needs
strands its Control (the Herald first, then the dearest by its price,
`cultDaemonWorthV7`, then by
unit ID, so with too few cultists the cheapest summon is the one let go;
`pulp_wars-mch9.57`); pass 2 gives each **one strand to spare** from the
cultists that are left, so that one hit never unbinds it. **Pass 4, the
strands the enemy cannot break** (`pulp_wars-mch9.57`): the visible
enemies are matched to the channellers they can attack (each breaks one
strand, three for a gripped channeller; since `7r153`, `pulp_wars-awg0`,
an enemy counts against a channeller only when the danger the visible
enemies can deal it, `CultToolsV7.danger`, reaches the hit that leaves it
at half its Hit Points or less, `disruptingDamageV7`, so enemies that can
only chip it are not matched; until `7r152` any hit broke a strand; an own
daemon the plan lets go breaks the strand of the cultist its rampage
would fall on, one within 2 or the nearest in its reach); a held daemon
whose strands that best matching leaves short of its Control and spare
gets more channellers, the dearest daemon first, each the free cultist
that leaves it the most strands after the matching, while one more
raises them (never an Idol Bearer, a busy Summoner, or a cultist with a
village or a Seizure to hold): the front-line cultists by a summon channel
it. **No strand for an Imp** (the Cult buff, `7r152`): an Imp has
Control 0, needs no strand, and is never channelled (the engine offers no
Channel on it); the Brood planning (`cultBroodLeadsV7`, `impBroodV7`) is
kept in the code but holds nothing, since no Imp is short. **Doorstep:** a Gibbering Mass on its
Doorstep is given no channeller and wants none. Free cultists are asked in
this order: plain cultists, a Summoner with nothing better to do, an
Initiate with a village to take or a Seizure to hold, an Idol Bearer, a
Summoner with a Seizure, a Summon, or a Tentacle that slaps an enemy to
make; a Summoner a Seizure may need this turn gives no strand. Since the
Cult buff the **trickle** is paid by every undisrupted Summoner, channelling
or not, so no Summoner channels for it (before, a Summoner with nothing
better to do channelled for it); a Summoner with nothing better to do
still channels a held daemon beyond its Control + 1 from a tile no visible
enemy can attack. The
unit on an own center channels from its center or not at all. Among
cultists of one rank, one that can channel from a tile nothing can hit
comes first. An assigned channeller prefers a tile outside every visible
enemy's threatened tiles and the rampage of an own daemon let go (before
`pulp_wars-mch9.57` a tile next to an own Idol Bearer came first, but the
shield wall's halved shot can still break a strand; since `7r153` a tile
counts as threatened for a channeller only where the enemy's danger there
reaches half its Hit Points, as in pass 4), then one next to an own
Idol Bearer, then one in the reach of the fewest, then one not next to
another channeller, then the farthest from the enemy, then one next to a
Thing that grips nobody. It is held: it moves, channels, and does nothing
else.

**2. The daemon's move.** A bound daemon's Move and attack are chosen by
the ordinary scoring and made first. A Move, and an attack whose kill would
advance it, is refused unless the tile is within 3 tiles of every cultist
that channels it already and as many free cultists as it still wants can
follow it there: one within 3 of the tile, or (one that has not moved, not
a center's garrison) with an offered Move ending within 3 of it
(`pulp_wars-mch9.57`; it was "within 4", `CULT_DAEMON_LEASH_V7`, which
counted cultists a lake, a unit in the way, or a mission's leash keeps
back). An advance after a kill may end beyond them only for a victim worth
`CULT_LOOSE_KILL_RATIO_V7` (2) times the daemon's price (its Coins against
the daemon's Favour; a Catapult for a Horror). An Imp has no leash since
the Cult buff: its Moves, kills and advances need no cultist to follow it,
and it runs the seat's **village errands**: the campaign plan sends it,
the fastest capturer, onto a free village, and it takes the village it
began its turn on. A Gibbering Mass
ends a Move only on its Doorstep or where a channeller can follow it.

**3. A daemon that cannot be held** (fewer strands than its Control can
reach it where it stands) **goes back** when a Move brings it where enough
free cultists can follow it, and a Mass that needs a strand back onto its
Doorstep (an Imp is never short).
Otherwise it is **released toward the enemy**: it takes the offered tile
with the greatest lead of the nearest visible enemy over the nearest own
unit, if that is better than where it stands. When it stays, the own units
that would be its nearest (no farther than the nearest enemy, and within 4
tiles) step away one at a time; the unit on a center and a claimed
channeller stay. **A hungry Herald** is one too: the seat keeps 2 Favour
for each bound Herald (its Hunger at the next check); short of it,
counting the trickle of every undisrupted Summoner (the Cult buff) and an
Offering that is due, a free Summoner Sacrifices a spare Initiate beside it
(one the daemons' Control does not need), and a Herald still unpaid, the highest unit IDs first, is let go. Kills during
the turn are not forecast: the plan is made again at every decision.

**4. Bind again.** An Unbound daemon that is not Furious is bound when the
cultists the bound daemons leave can bring its whole Control this turn;
they walk up and channel one after the other. The seat binds with the
Control only (no spare that turn).

**5. Anchor.** A Thing always grips a channeller beside it, at once after
that cultist's Channel; the gripped strand counts three, and the seat still
wants one strand from another cultist. With too few cultists for a daemon's
Control, one of them is sent beside a Thing that grips nobody and the Thing
waits for it (a Herald is held by two cultists and a Thing). A Thing that
grips makes no Move, and no kill that advances it, away from its cultist.

**6. The warden** (`CULT_WARDEN_PRIORITY_V7`, 1920, Behold!'s old place:
the idol stands by itself since `pulp_wars-mch9.33`). An Idol Bearer whose
idol stands, that holds no strand, is in no ritual, is not on an own
center, and stands more than 2 tiles from every empty own center a hostile
unit within 6 watches (the garrison rule first), moves to the offered tile
beside the most casters a visible enemy can attack next turn (channellers
on their planned tiles, ritual members, Summoners, Hexers, Stargazers; none
another standing idol covers), only when it covers more than its own tile,
then nearest the enemy, never where the visible enemy kills it. A bearer
that covers some ends no Move where it covers fewer (an own center
excepted). An Idol Bearer that alone holds a forward Mass by its Doorstep
(no own center beside the Mass, no strand of its own) ends no Move away
from it (it may attack); a free one steps beside a Mass that needs a
strand (at the channel's priority), so no cultist channels it.

**7. What to summon** (`CULT_SUMMON_CLASS_V7`, A-R3). One summon a turn per
Summoner, its price always beyond the Hunger kept and, while the seat saves
for the Great Summoning, beyond its 18 too, with no channeller still to be
placed; by class, then by tile:

1. a **Gibbering Mass** beside an own city center that a hostile land unit
   outside its own land watches (within 6) and that no own Mass stands on
   or beside, on the tile nearest the enemy (a summon never lands on a
   center; the Mass steps on later as a garrison);
2. a **Mass beside an own standing idol** with no Mass beside it that
   shields a caster a visible enemy can attack, nearest the enemy;
3. a **Horror** with an enemy unit or center within 6 of the Summoner
   (`CULT_SUMMON_FRONT_V7`) and the robed bodies for every daemon's Control
   and two spare plus its two;
4. **at the cap** (26 Favour, `CULT_CAP_SPEND_FAVOUR_V7`) with no front
   asked: a Mass by any own city no Mass guards, then a Horror, then a Mass
   beside any standing idol with no Mass beside it;
5. an **Imp** (the Cult buff, `7r152`: no strand, so no body is asked for
   it): first an **Imp for a village** (`IMP_VILLAGE`, below a watched city's
   Mass, the Mass beside an idol and the front Horror, above the cap's
   summons) while the seat
   has fewer Imps than free villages it has explored within 6 of the
   Summoner (`CULT_IMP_VILLAGE_RADIUS_V7`; no owner's land, no own unit on
   it), on the summon tile out of the visible enemy's reach first, then
   nearest such a village; else, with an enemy unit or center within 8
   (`CULT_IMP_FRONT_V7`), a **front pack** of up to four Imps
   (`CULT_IMP_PACK_V7`, the village Imps counted), out of the visible
   enemy's reach first, then nearest the enemy.

The helper of a Horror or a Mass is the cheapest cultist the engine offers.
A tile beside an enemy unit is taken only when the unit the daemon would go
for there is neither the Summoner nor the helper. A Summoner a Seizure may
need this turn summons nothing.

**8. Seize.** An offered Seizure is made first, the richest first. With
none offered, the seat makes the one Move that leads to one this turn: a
holder steps beside the broken enemy first, then the Summoner. The plan
asks `previewSeizeV7` on the projected board, so whatever the engine calls
broken (a frog at half its Hit Points) is followed. A claimed channeller
and the unit on a center are not sent. The Summoner of a company that a
Seizure may need this turn (a Summoner and a holder that can stand beside
a hostile land unit that can be Seized now, or that the beating on offer
leaves broken; `cultSeizureToolsV7`) is busy: no strand, no Summon, no
spare Sacrifice, and no Tentacle.

**9. Sacrifice.** (a) An own unit beside a Summoner that the visible
enemies' next turn kills where it stands, and that has no offered Move to a
tile where it lives, is offered up last of all, after its own attack; its
Summoner is held for it. (b) An Initiate, when the seat fields more robed
cultists than its daemons' strands and two more, and its value brings
Favour, beyond the 2 kept for each bound Herald, to the Imp's 2, the
Horror's 4, or with The Stars Are Right the Great Summoning's 18 (a
Summoner with a Tentacle that slaps an enemy calls it instead of a
Sacrifice made only for an Imp's 2). (c) The Sacrifice that feeds a
Herald's Hunger (rule 3). Never a unit that holds a strand, and never the
unit on an own center with a visible enemy within 3 tiles
(`CULT_HOME_GUARD_V7`).

**10. Offering.** A city whose Offering the engine offers, at its unit
limit or with no unit on offer to train, with no visible enemy within 3
tiles of its center, when the seat is short (a Summoner on the board, the
robed cultists for one more Imp, and Favour below a Horror's 4, or with
The Stars Are Right below 18, beyond the Hunger kept) or a bound Herald
would go hungry; never when its 6 would pass the cap of 30.
`pulp_wars-mch9.27` (`cultOfferingDueV7`): paced, because the policy
remembers nothing. Only the city whose turn it is offers (the seat's cities
by ID, the round modulo their number), and only while the seat's Offerings
so far (its cities' `offeredPopulation`, 2 each) times
`CULT_OFFERING_PACE_ROUNDS_V7` (2) are below the round: one a round at most,
one every other round on average. (A lodge whose three cities started at
their unit limit offered in each of them every turn and, at the old prices,
began the Great Summoning in round 2.)

### Rituals and tricks (`src/ai/v7-cult-rituals.ts`)

`cultRitualPlanV7` is one more part of the plan, called once the channel
plan and the Seizure have claimed their cultists. A claimed cultist is
never used for a trick or counted as a chanter. None of `BEGIN_RITUAL`,
`JOIN_CHANT`, `PROCLAIM`, `BOO`, `RIBBIT`, `SWITCHEROO`, or `TENTACLE` is a
candidate but as a step of the plan, so a seat that is no Cult seat of the
army rules picks none (`PICK_ME` went with the Chosen).

**1. Favour is kept for the Great Summoning** (`cultSavingV7`). The seat
saves when it has The Stars Are Right, a Summoner on the board, the robed
cultists to hold a Herald beyond every other daemon's Control + 1 (four
more, `CULT_HERALD_BODIES_V7`), and 9 Favour or more
(`CULT_SAVE_FAVOUR_V7`, half the price of 18). Then it summons only from
what is above 18 and the Hunger it keeps. Below 9 Favour it summons as
before.

**2. The Great Summoning** is begun when the seat is saving, has 18 Favour
beyond the Hunger kept, no channeller is still to be placed, and a
Summoner has three chanters or more, none of them claimed by the plan, with
the Summoner, every chanter, and the mark outside every visible enemy's
threatened tiles (since `7r153`, `pulp_wars-awg0`, a threatened leader or
chanter stops it only when the enemies' danger to it reaches the hit that
leaves it at half its Hit Points or less: a chip keeps it in the circle). The mark is a free tile (the seat consumes nobody), the
one with the most own units around it, then the farthest from the enemy.
The Herald must arrive with its Control in strands (the preview).

**3. Gathering.** With 18 Favour and no circle to begin, the seat takes the
Summoner nearest an own center that no visible enemy can attack. The
cheapest free robed cultists that can end a Move beside it on a tile no
enemy can attack come, one at a time. When enough can come this turn to
make three, the Summoner and the cultists beside it are held and the circle
begins in the same turn; with fewer, those that can come do, and nobody is
held.

**4. Under an own mark.** No own unit ends a Move on the mark of an own
Great Summoning, nor on a tile under an own star (`CultPlanV7.mayEnd`). The
advance after a kill is not held by this.

**5. Star-fall, begun alone.** A Stargazer that has not moved looks at
every explored tile 2 to 4 tiles away with no own or allied unit on its
nine tiles. A tile is worth the hostile units under it: twice its cost for
a unit the star kills, else its share of the damage, and half as much
again for a unit that is likely to be there still (a siege unit, an Egg, a
unit on a Field Defense, a fortified tile, or a center). The damage is the
public forecast's at the chanters the star can expect this turn (rule 6,
asked as if it were begun there), so a mark a join turns into kills can
win over one only the lone star hurts. One unit in the open is no target:
a mark needs two hostile units, or one that stays. A unit without a cost
counts 12 (`CULT_PRICELESS_VALUE_V7`). The Stargazer is held (a leader that
moved leads no star), and nobody is called before the begin.

**6. Join the chant** (`CULT_JOIN_CHANT_PRIORITY_V7`, 1859). After the
begin, a free robed cultist with Join the chant (not held by the plan,
unacted, no frog, in no ritual, and **never a Summoner**: its action is
kept for its Summon, Seizure, Sacrifice, and Tentacle) joins: those beside
the Stargazer first, then those that can step beside it to a tile no
visible enemy can attack and under no own mark (never from an own center),
the cheapest first, then the nearest; the step is a plan step and the join
follows it in the same turn. It joins while the join turns one more hostile
unit on the nine tiles into a kill, counting the unexposed joins that can
still follow it this turn, or while the mark holds three hostile units or
more (`CULT_STARFALL_CROWD_V7`) and one of them still stands under the
star; never when the join (or one it counts on) kills a unit of the seat or
of a friend. An exposed joiner (one a visible enemy can attack where it
chants) joins only for a kill worth at least its own cost, and never where
the visible enemy kills it. One join a decision, each checked against
`previewJoinChantV7`. Since `pulp_wars-mch9.61` a join spends no action
and any other order takes the joiner out of the chant, so the ready
commands (`queryAiReadyCommandsV7`) and the scale mode's per-unit offers
leave out every order that would (`chantsLeftByCommandV7`): a cultist the
policy puts into a chant stays in it, as before.

**7. The Herald's two attacks** are plan steps (3970), scored together
through its Move and its **advance**: each tile it may end on and its own
are scored by the two best attacks from there, read from the combat preview
on the projected board, with the advance onto each victim's tile and the
second attack read from that tile with the victim gone: the kills, then the
value killed, then the attacks it has a use for (a Proclaim counts for one
that is left over), then the damage, then a tile where a visible enemy is
nearer to it than any own unit. A first hit that kills nothing is paired
with a second hit on the same unit when the second kills it. A kill whose
advance takes it from a tile its channellers can hold it on to one they
cannot is made only when the kills of the pair are worth the Herald's
price together, 18 Coins (`CULT_HERALD_LOOSE_KILLS_V7`, `pulp_wars-mch9.57`;
it was any second kill, so two Warriors bought an 18-Favour bind; a kill
never wins the game, only a capture eliminates), and a pair whose Move and advances
leave it where the visible enemy, less its victims, kills it next turn is
not made either (unless it stands in lethal reach already, or stays where
it stands). Every other attack of the Herald, and every kill the plan does
not make, is vetoed (`CultPlanV7.mayAttack`). A Horror's Moves stay the
ordinary scoring's.

**8. Proclaim.** After the Herald's first attack, when no allowed kill is
on offer: the hostile city within 3 tiles of the highest level, then the
nearest, never one whose center an own unit stands on. A Herald that has
moved and has nobody to attack Proclaims at once; one that has not moved
does so last of all, so its Move is not given up.

**9. Boo!** A Horror whose Boo! moves two or more hostile units, or the
garrison off a hostile center while an own unit that captures stands beside
that center and has not moved. Never with an own or allied unit on its
eight tiles, and not in place of an attack that kills.

**10. Ribbit** is no step of the plan since `7r130` (`pulp_wars-n5fa`): it
is the Hexer's attack, which frogs a target it leaves alive, so the
general attack rules pick the shot and add its frog to the attack's
strategic value (`CULT_FROG_VALUE_V7` 6; `CULT_FROG_THREAT_VALUE_V7` 4 more
when the frog's reach covers an own unit, the old step's channeller case;
`CULT_FROG_SEIZE_VALUE_V7` 4 more when the hit leaves it at half its Hit
Points or less within two tiles of an own unit that Seizes). The step at
1880 (the enemy that could hit a channeller, then the one a Seizure could
follow, then the strongest melee unit in reach) is gone.

**11. Switcheroo** (2 to 4 tiles since `7r130`) swaps with an enemy only (so never an own
channeller): a broken enemy that no Seizure reaches where it stands, when a
Summoner and a holder can stand beside the Familiar's tile and the visible
enemy does not kill the Familiar where it lands; else an enemy ranged or
siege unit when two own melee units that can still act and strike (no
caster counts) stand beside the Familiar's tile and fewer than two beside
the enemy's, and the visible enemy does not kill the Familiar where it
lands.

**12. The Summoner's Tentacle.** Among the offered tiles with no own or
allied unit within 1 tile and a hostile unit beside them: the one whose
slap lands on a ranged or siege unit first, then the most hostile value
around it. Only from a Summoner with no Summon, Seizure, or Sacrifice step
(the doomed unit's included), and never from one a Seizure may need this
turn.

**13. Pamphlets.** The Capture needs no rule. An Initiate that can end a
Move on a neutral village this turn does, before the ordinary play sends
another unit there, unless the visible enemy kills it on that tile. An
Initiate with a Monster within 3 tiles (`CULT_MONSTER_WATCH_V7`) is left to
the ordinary play.

(Swarm, the Imps' unanswered attack and the Move that sets it up, is a
step of the channel plan, at 3945 and 3940: the second Imp's Move goes
beside a hostile land unit an own Imp already stands beside, then each Imp
attack the preview says is `SWARMED`, kills first, then the target's
worth; never on a unit kept for a Seizure, and a kill's advance only where
the plan lets the Imp end it.)

### Every seat against the Cult (`src/ai/v7-cult-against.ts`)

The facts of a decision (`cultAgainstFactsV7`, `context.cultAgainst`) are
null unless the view holds something of the Cult: a Cult seat in the match
(the public Favour list, so a hostile standing idol too), a strand, a
daemon, a ritual, a frog, a Tentacle, or a Cowed city. With null nothing is
asked, so **a match without a Cult seat decides byte for byte as before**
(the test compares whole candidate lists with the module on and off). The
rules hold for every seat, a Cult seat that faces another lodge included,
and each can be switched off for a test (`setCultAgainstPolicyOptionsV7`).
The policy's own commands are candidates whatever the general Move rules
say (`cultAgainstForcedV7`), but never onto a tile the curiosity rules
close. It reads the public view, the public combat and ritual previews, and
the engine's public helpers `rampageChoiceV7` and `standingIdolsV7`; it
imports no reducer and draws nothing from the PRNG.

**1. Hunt the strands.** A hit that breaks a hostile channeller's strand
(`cultAgainstHitDisruptsV7`: a kill, damage that leaves it at half its Hit
Points or less, `disruptingDamageV7`, since `7r153`, `pulp_wars-awg0`, any
damage before; or a status or shove the preview shows: Plague, a bite,
Splat, Ribbit, a push, a bounce) adds the daemon's value (its price in Favour,
`CULT_AGAINST_DAEMON_VALUE_V7`: Imp 2, Horror 4, Gibbering Mass 5, Herald 18) times 4, divided by the strands to spare (holding strands − Control +
1; a gripped channeller's strand counts its three). A strand to a daemon
held without strands (an Imp, Control 0 since the Cult buff; a Brood's
Imp before it; a Mass on its Doorstep) is worth nothing and never
decisive. (The Brood's worth, its lead counting every Imp it holds, is
kept in the code but no Imp lends a Brood now.) The hit goes before the ordinary kills
(priority 1285: above the kill of a unit that threatens a city, below
every capture) only when the attacks the seat is offered now can bring the
daemon below its Control this turn (`cultAgainstDecisiveV7`; since
`7r153` it counts, for each channeller, how many of the offered blows it
takes, heaviest first, to reach the breaking damage, and needs that many
different attackers). A chip that leaves the channeller above half adds
the same value times its share of the breaking damage, and is put first
when it is one of those decisive blows. A hit that cannot keeps its
ordinary priority and the added value. An attack the
attacker dies of is never put first.

**2. The warden and the Doorstep.** For a seat with a unit that attacks
from two tiles or more, a standing idol is worth half of the strands and
chanters on its eight tiles (`CULT_AGAINST_SHIELD_SHARE_V7`): its kill or
a status adds it all, a blow on the way adds it in proportion to the Hit
Points taken. A shot the shield wall halves (the combat preview's
`idolHalved`) that does not kill is worth the damage it lost less, so a
melee blow on the same unit ranks first. A strandless Gibbering Mass on its
Doorstep held only by one standing idol (no own city center beside it, no
second idol) makes that Idol Bearer worth the Mass (20): its kill goes
first at 1286, and so does a Bolas on it, or a Hexer's shot that frogs
it (`ribbitApplied`, since `7r130`), the status that puts the idol down.

**3. A circle.** A hit on the leader of a Great Summoning, or on a chanter
when it has only its three, that takes it out (the breaking test of rule 1,
`7r153`) ends it: priority 1287 and the Herald's value. A chanter it can
spare is worth its share; a chip on a chanter is worth that share times its
share of the breaking damage, with no priority. **A star's chanters:** each
carries what one chanter fewer spares the seat (the public forecast at one
chanter less: 3 on every own unit under the star, after Armoured, Plated,
Shields, and its Hit Points); a hit on one is worth twice that and 2, and
when one chanter fewer leaves an own unit alive that the star would kill,
the hit is put first at 1245, as the hit on a star's leader is when the
star's forecast takes Hit Points from the seat's own units. No guess is
made at joiners to come: every join is made in the casting turn.

**4. Stand on the mark.** The Move of a unit onto the explored mark of a
hostile Great Summoning has the priority of the hit that ends it (1287)
when the engine's forecast for the board after the Move says the arrival is
`BLOCKED` by that unit (so a living unit at 5 HP or less, which would be
consumed, is not sent); the sturdiest unit goes. The unit that blocks a
mark stays: it makes no Move, and no attack whose kill would advance it.

**5. Step out from under a star.** A unit in the nine tiles of a star of
another seat (an ally's too) has the step out at the priority of the step
away from the Spider (1176), and no routine Move ends in one from outside.
Since the Cult buff a star lands as its seat ends the turn it was cast in,
so another seat sees one under way only in the rare case of a star left
over to a Start Turn; the rule is kept for it.

**6. The eye mark.** For a hostile bound daemon with fewer holding strands
than its Control, or a bound Herald about to go hungry (its seat's public
Favour, with the trickle of its undisrupted Summoners, cannot pay 2
for it and every lower-ID Herald of the seat; its strands are then not
hunted), the policy asks the engine's own target rule (`rampageChoiceV7`
within the daemon's reach, the board as it would stand after the Move): a
robed cultist within 2 first, then anyone in reach who is no summon, then a
summon. No routine Move ends as that unit, and the unit that is it has a
step to a tile where it is not at priority 890: below every attack and
above the routine Moves, so a unit strikes first and pulls back if it
still can.

**7. Do not fight the Herald.** An attack on a hostile bound Herald that
does not kill it is no candidate, but for a shot the Herald cannot answer
from a unit with no other attack on offer.

**8. An Unbound daemon and a Tentacle** are lone monsters to the policy
(`src/ai/v7-curiosities.ts`): no routine Move ends in an Unbound daemon's
reach or beside a Tentacle, and each is attacked only for a kill this turn.
The unit a Tentacle holds may strike it when the exchange does not kill the
unit.

**9. A frog.** A unit with Tend Wounded (or Repair) beside an own frog
Tends first (1290). A frog that is not cured has the step to a tile where
the visible enemy deals it less at priority 890, and makes no routine Move
to a tile where it is dealt more.

**10. Awestruck, Drag, and Swarm.** The engine offers a unit beside a
standing idol no attack but the Idol Bearer. A Move worth more than a
routine one that ends beside a standing idol from a tile that is not falls
to a routine Move's priority (735), unless it ends on a center, a village,
or a chest, or the unit's attack on a bearer beside it kills from there. No
routine Move ends beside a hostile bound Gibbering Mass from a tile that is
not, unless onto a site or on or beside a hostile center a Mass guards (the
siege); an attack on a bound Mass that does not kill it is no candidate
from a unit that has an offered hit breaking a hold instead (the movement
query offers a dragged unit one tile). No Move ends beside two or more of
one hostile seat's bound Imps, from a tile beside fewer, when it matters
(always for a routine Move, and for any other when the visible enemy kills
the unit there), unless onto a site or the unit's attack from there kills
one of them; a unit beside two steps to a tile beside fewer at 890.

**11. A Cowed city.** The unit on its center makes no Move (and no attack
whose kill would advance it), and the Move onto an empty Cowed center of
the seat's own has the priority of the Move onto an empty threatened city
(1250).

### The garrison of a watched center (`pulp_wars-mch9.27`, every army seat)

Seen first in the Cult's first real matches
([campaign design section 11.11](../product/CAMPAIGN.md#1111-the-stars-are-right)):
the Thing in the Cellar walked off the Lodge's center, and a Summoner, a
Hexer, and an Initiate held it in turn while Idol Bearers stood beside it,
until a Knight and then a Juggernaut killed them there. The rule had been
"whoever is on a center stays while a hostile land unit is seen within six
tiles" (`armyGarrisonHoldsV7`), with nothing to say who that is. The
garrison plan (`armyGarrisonPlanV7`, once a decision, `src/ai/v7.ts`) adds
it **for every army seat**:

- **Watched.** A center is watched when a visible hostile unit can attack
  it next turn (threatened), or when a visible hostile land unit outside its
  own seat's land stands within `ARMY_GARRISON_RADIUS_V7` (6). A unit in its
  own land (the garrison of its city, a fortified line) watches nothing: an
  assault column of Knights went home to its empty capital for the Fighter
  on the enemy capital six tiles away, and a siege column at a neck for the
  Guard on the fortified mouth.
- **Not trained onto.** The plan leaves a center its city trains onto this
  turn to the rules it had (the garrison steps aside, the trained unit takes
  the center), except a threatened one where the unit that can step on is a
  clearly better garrison than the best the seat can train now: then that
  unit steps on and the city trains nobody (its `TRAIN` is no candidate). A
  city trains onto its center when it is offered a `TRAIN`, or when its
  garrison could step aside for one (its action, a free slot, and the Coins
  of its basic unit: the offer appears only once the center is free).
- **Garrisons.** A line or defender unit, or a reward giant (the Thing in
  the Cellar); not a ranged, siege, support, or fast unit, whose job is
  elsewhere (with them in, a Martian Tripod or a Saucer stepped onto a
  center, and a Dinosaur's Triceratops went home instead of striking).
- **The best garrison steps on.** Of the own garrisons within
  `ARMY_GARRISON_FILL_REACH_V7` (2) that can end a Move on an empty watched
  center, the best (HP times Defense, `armyDefenderWorthV7`) steps on; a
  unit it is a clearly better garrison than
  (`ARMY_GARRISON_UPGRADE_RATIO_V7`, twice the worth) makes no Move onto the
  center in its place (`armyGarrisonFillWaitsV7`).
- **The garrison swap.** When an own garrison beside a watched center that
  has neither moved nor acted is a clearly better one than the unit on it,
  that unit steps off to a tile beside the center (`armySwapsOutV7`, which
  did this for an opening seat's Banshee only), and the better one steps on.
  When every tile beside the center is taken (a summit with Mountains
  around it), the weakest own unit beside it that can leave the ring goes
  first.
- **Priorities.** The step on has a threatened center's priority (1250,
  above training) on a threatened center, and just above every routine Move
  (`ARMY_GARRISON_WATCH_PRIORITY_V7`, 736) on one that is only watched; the
  steps off and out of the ring come at 737, after every attack, hunt,
  engagement, and siege job of the turn (the better unit may strike first,
  and then the garrison stays as it was). **A Cult seat** puts its steps
  off at 1251 on a threatened center, and **its capital** (its lodge)
  counts as threatened as soon as it is watched (the Lodge stands on a
  summit no enemy strikes in one turn); there a cultist's step off has 1912,
  before the Summon, the Sacrifice, and the Offering a Summoner on the
  center would make there (after its action it could not step off).
- Not a candidate for any of it: a unit on another own center, a summoned
  unit (a daemon) but the Gibbering Mass (a wall of 30 HP its Doorstep holds
  on the center, `pulp_wars-mch9.40`), and a unit the Cult seat's plan
  holds or keeps from that tile (a channeller holding a strand stays where
  it channels).

**What changed for the other factions.** Every army seat (every match of
the nine factions) now fills an empty watched center that its city does not
train onto with its best line or defender unit within two tiles (before:
nobody stepped on unless a hostile unit could strike the center next turn,
and then any unit at 1250, which a unit half as good may no longer take),
swaps a weak garrison for a unit beside it with twice its worth after its
attacks, and on a threatened center prefers such a unit to the unit its
city could train. Two decision tests changed: the Cowed center of
`tests/unit/ruleset-v7-cult-against-ai.test.ts` (the step onto the empty
center is now made with the module against the Cult switched off as well),
and the recorded Martian lab turn of
`tests/unit/ruleset-v7-martian-step2.test.ts` (the Saucer leaves an empty
center to the Shield Projector, and a second Tripod walks up for a kill:
two shots after a Move, both kills, where the bound was one). The late
public view's decision is unchanged, with one candidate more (unit 32's
step onto the empty center beside it, 736). Every other faction's decision
test passes unchanged. Not built: the
best garrison is not walked back from farther than two tiles, and with no
hostile unit in sight a center is not watched (the policy has no memory; a
mission that wants a guarded seat to hold needs a starting reveal, campaign
design section 10.4).

### What it does not do

- Nothing here was tuned or played: every share, threshold, and priority is
  a first value.
- The Cult seat does not walk a Hexer, a Familiar, or a Summoner into
  reach for its trick (each trick is taken where the engine offers it), and
  a Horror does not move to Boo.
- A Gibbering Mass for a watched city is summoned beside its center, never
  on it (a summon never lands on a center); it steps on later as a
  garrison. The second Imp's Swarm Move does not weigh the danger to the
  Imp it sends.
- A Stargazer's star is not timed with a Boo! or a Grab that holds its
  targets.
- A gripped Thing is not counted toward a Herald's upkeep before the circle
  begins.
- The preference for a tile where an enemy is nearer than any own unit is
  applied to the Herald only.
- The clause of the design "bind again only when none of the cultists'
  tiles is the daemon's target" is not applied: the nearest cultist is the
  target in nearly every position, and a bind that completes in the turn it
  starts makes no rampage on the way.
- Against the Cult, a seat does not plan the several attacks of a kill of a
  bound Herald together, count the strands the Cult can form again in its
  own turn, choose which unit blocks a mark by anything but its Hit Points,
  walk toward a far mark over several turns, weigh a step out of a ring or
  back from an eye mark against the danger of the tile it steps to, walk a
  Tender to a frog it is not beside, or use the Candy Top-Up as a cure. It
  does not forecast a Herald's second attack after its advance (only the
  first target is the eye mark), and a status other than a Bolas or a
  Hexer's frog that an attack puts on an Idol Bearer is valued only as the
  attack.
- The lab `LAB_CULT_MID` has not been played.

## The Candy army seat (`pulp_wars-jdb.13`)

The Candy seat plays the army rules (`armyCandySeatV7`: `context.army` and
a Candy viewer), as
[section 13 of the Candy redesign](../product/RULESET_7_CANDY_REDESIGN.md#13-normal-ai-notes)
asked. The Candy were the last faction outside `ARMY_PLAY_FACTIONS_V7`, so
a match with a Candy seat no longer keeps the older policy for every seat:
**every match of the eight factions of this list plays the army rules.** No
rule changed (the identity stays `pulp-wars-poc-7r70`). Everything reads
the viewer's `PlayerViewV7` and the public previews.

**How it was made.** Under the rule of no simulations: no match, no
diagnostic run, and no hand-played game. The order, the shares, and the
values below are reasoned from the rules and the engine's previews, and
each rule is shown on a small hand-built state in
`tests/unit/ruleset-v7-candy-step2.test.ts`; every projection the policy
makes is compared there with the engine's own preview or event. Nothing
here is tuned by play, and the numbers should be read as first values.

**1. The gate and the order** (`ARMY_PLAY_FACTIONS_V7`,
`ARMY_RESEARCH_ROLES_V7.CANDY`). The Donut Racer, the Gumball Gunner, the
Marshmallow, the Confectioner, the Pie Launcher, the Jawbreaker, the
Chocolate Bunny: from a Gathering opener Scouting, Hunting, Marksmanship,
Crafting, Home Sweet Home (the Marshmallow's technology), Leadership,
Forestry, Sawmilling, Engineering, Metallurgy, Raiding, and Chivalry. The
older Candy research plan (`candyResearchV7`) applies only outside the army
rules.

**2. The army** (`armySharesV7`, `armyRoleScoreV7`). 40% line (Toffee
Troopers and Jawbreakers), 15% Marshmallows, 25% Gunners, 10% Pie
Launchers, 10% Bunnies (35, 10, 25, 10, 20 against two or more visible
hostile ranged, siege, or support units: the Bunny hops the screen); one
Donut Racer for `ARMY_CANDY_SKIRMISHER_PER_UNITS_V7` (4) units,
`ARMY_CANDY_SKIRMISHER_MAXIMUM_V7` (2) at most; Confectioners by the
ordinary support rule (one for four units, two at most). Two caps: no more
Marshmallows than cities, nor than a third of the army
(`armyCandyDefenderCappedV7`: it does not strike after it moves, so it is a
garrison), and one Jawbreaker for every two Troopers
(`armyCandyHeavyCappedV7`: both are the line class, and a class the army is
short of is bought in its dearest unit). While the seat is not alert (no
enemy city known and no hostile unit near a center) its cities train by the
older utility with the Candy production values
(`candyProductionAdjustmentV7`), as every army seat's do with its own.

**3. Bodies first, the garrison, and the rewards** (`armyBodiesSeatV7`,
`armyOpeningSeatV7`, `armyCorrectionSeatV7`,
`armyGarrisonYieldsToRangedV7`). As the other army seats: the seat trains
before it researches while it fields fewer land units than its cities and
two more, takes the Militia's free Trooper at level 2 while short of units
and chooses the other rewards as every seat does, takes the villages first
in its opening, and the garrison of a threatened city yields to a Gunner.

**4. Weak links, escorts, and the back row** (`armyWeakLinkV7`,
`armyEscortValueV7`, `ARMY_CANDY_STURDY_V7`, `armyDinosaurContactHeldV7`,
`armyIceFolkShooterHeldV7`). A Candy unit of less than 15 HP at its maximum
is a weak link of a kill chain at any HP; the Marshmallow, the
Jawbreaker, and since tier-3 review B (`pulp_wars-u8so`, 16 HP) the
Chocolate Bunny are not, and their Move beside weak units has an escort's
value.
A Trooper, a Racer, a Jawbreaker, a Bunny, or a Confectioner does not step
beside an enemy unit where it would die unless a unit of its side stands
beside that enemy or can still come (the Move of a Rushed unit's kill plan
is exempt). A Gunner makes no Move into a visible melee unit's reach with
no own line, defender, or breakthrough unit nearer to the enemy, nor onto a
tile where the visible blows add up to its HP; it and the Confectioner stay
out of the reach of a unit with Overrun.

**5. The redesigned abilities** (`src/ai/v7-candy.ts`; the switch
`abilities` of `CandyPolicyOptionsV7` turns the group off).

| Ability       | What the seat does                                                                                                                                                                                                                                                                                                                                                                                   | Where                                                                     |
| ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Ricochet      | The hit of a Ricochet is in the attack's immediate value, and a shot whose Ricochet kills has a kill's tier (1180, or 1280 for a unit that threatens a city) and the value of the unit it kills: the Gunner picks that shot.                                                                                                                                                                         | `combatImmediateValue`, `candySideKillsV7`                                |
| Thump         | The same for the Thump of a Bunny's blow: every thumped unit's damage, and a kill's tier and value when one dies.                                                                                                                                                                                                                                                                                    | `combatImmediateValue`, `candySideKillsV7`                                |
| Bunny Hop     | The engine offers the hops as Moves; the army's breakthrough rule (a fast unit that reaches a ranged, siege, or support unit goes first) takes the hop that lands beside one. No rule of its own was needed.                                                                                                                                                                                         | `ARMY_BREAKTHROUGH_MOVE_PRIORITY_V7`                                      |
| Sticky Toffee | A blow that leaves a unit of Move 2 or more Stuck is worth `STICKY_FAST_TARGET_VALUE_V7` (6) more, unless the Trooper dies in it. A Trooper's Move beside its own ranged, siege, and support units has an escort's value while a hostile unit of Move 2 or more is within five tiles. A Stuck hostile unit's reach is one step in every threat estimate.                                             | `stickyTargetValueV7`, `armyEscortValueV7`, `publicThreatenedTilesWorkV7` |
| Toothache     | The projection of a blow takes 1 off the Attack of a unit with Toothache (own or hostile). The Jawbreaker's Move below a kill's tier loses `JAWBREAKER_BATTERY_COST_V7` (8) for each hostile shooter over a tile under two or more, and gains `JAWBREAKER_FRONT_VALUE_V7` (4) for each hostile melee unit that can attack the tile, two at most.                                                     | `publicProjectedDamageWithLookupV7`, `jawbreakerPlaceValueV7`             |
| Glaze Trail   | A Racer's routine Move toward the nearest visible enemy whose Glaze carries an own unit of Move 1 further than that unit's own step is lifted by `GLAZE_FIRST_OFFSET_V7` (66), above every routine Move of the wave, and is worth `GLAZE_CARRY_VALUE_V7` (4) for each tile carried. The slow unit then takes the longer Move the engine offers along the Glaze.                                      | `glazeCarriedTilesV7`, `glazeTilesForPolicyV7`                            |
| Top-Up        | Never instead of a Re-bake the Confectioner would make. A Crashed unit with a kill from where it stands once the Crash is over (its plain blow, or a Rushed one for a unit that has not moved), just before that kill's tier (1181, 1281); else the Crashed unit in the most visible danger (936, above a Crashed unit's step back); else, as before, the heal that does the most, at the idle tier. | `topUpScoreV7`, `toppedUpKillV7`, `topUpProjectedViewV7`                  |
| Re-bake       | As the redesign's engine bead left it: before every other command of the turn (1265), the dearest pile first, onto the tile beside the Confectioner with the least visible threat, never a fragile copy; the Confectioner walks to within two tiles of a pile out of reach. A pile dropped during the own turn is baked in the same turn (the Re-bake is offered at the next decision).              | `rebakeScoreV7`, `rebakeApproachValueV7`                                  |
| Sugar Toss    | The Toss instead of a weak shot goes before a committed unit's shot, which has the tier 1176 whatever it deals (`SUGAR_TOSS_ARMY_PRIORITY_V7`, 1177).                                                                                                                                                                                                                                                | `sugarTossScoreV7`, the `SUGAR_TOSS` branch of `scoreCommandWithContext`  |
| Splat         | The army's own order (a committed position fires its shots from two tiles before its melee) puts the Pie first; the Pie-first offset of the first Candy policy (`PIE_FIRST_OFFSET_V7`) is unchanged and pinned on the older policy.                                                                                                                                                                  | `candyAttackAdjustmentV7`                                                 |

**Against the Candy** (every seat of a match with a Candy seat; the switch
`respectStatuses`): a melee attack that leaves its own attacker Stuck (a
unit of Move 2 or more) or with Toothache loses 2 of strategic value
(`statusAttackCostV7`), and the Stuck reach and the Toothache projection
above hold for every viewer.

**What each projection equals.** The Ricochet and the Thump are read from
`queryCombatPreviewV7` and equal the `RICOCHETED` and `THUMPED` events; the
tiles of `glazeTilesForPolicyV7` equal `TILES_GLAZED`; the blow of a unit
with Toothache equals the preview's `damageToDefender`; a Stuck unit's
threatened tiles equal `queryThreatenedTilesV7`; and the kill a Top-Up
opens is the preview's kill on the state after the real command.

**The older policy after this bead.** No match reaches it through its
factions: `context.army` is true for every seat of every match of the eight
factions. (The naval plan and the opening growth harvest still switch army
rules off for a turn; those are the army rules' own exceptions.) Two things
still read it: a faction registered outside the list (none today: the
ninth faction, the Cultists, joined it with
[its own bead](#the-cult-seat)), and the tests
that pin it, which take the Candy out of the list (`setArmyPlayFactionsV7`,
`tests/fixtures/v7-older-policy.ts`: ten test files whole since
`pulp_wars-737.18`, and single checks in three more).

What is unreachable in a match of the eight factions, and could be deleted
with its tests once no faction is outside the list and the user agrees: the
five research plans behind `!context.army` (`martianResearchV7`,
`iceFolkResearchV7`, `dwarfResearchV7`, `candyResearchV7`,
`signatureResearchV7`) and `defenderLastStepResearchV7`; the `false` side
of every army helper that begins `if (!context.army)` (the Move, attack,
and training scores of a seat with no assault, no composition, and no
research order); the gate itself; and the test switch. What stays, because
army seats use it: the older training utility and each faction's
production values while a seat is not alert, and every faction rule that is
not about research (the Rush plans, the Crash retreat, Crumbs, the Witch,
the Mole's tunnels, and so on). The curiosity rules (the Giant Spider's
hunt among them) were written against the older policy and their tests
had always run on an arena with a seat outside the army rules; three of
the Spider's attack tests failed when every seat of that arena played the
army rules. This bead left that as it was (the tests kept their arena
through the switch); `pulp_wars-737.18` found the cause and took the tests
off the switch (see
[the Spider and the army rules](#the-spider-and-the-army-rules-pulp_wars-73718)).

**Not done.** Break Off had no policy in this bead; it has one since
`pulp_wars-w49.31`
([the giants' signatures](#the-giants-signatures-pulp_wars-w4931)): under
the built rule (two Troopers for 10 HP, no slot needed) it puts the home
city over its limit, so it comes **after** a Re-bake into the same city
(the redesign's section 7.9, which gave the reverse order for the earlier
single-Trooper draft, was corrected). The policy's own threat search does not count a
hostile Bunny's hop. The lab `LAB_CANDY_MID`, the hand-played games, the
Crumbs count, and the tuning record of the bead were not made (no
simulations, no hand play).

Tests: `tests/unit/ruleset-v7-candy-step2.test.ts`.

## Step two of the Dwarf pass (`pulp_wars-w49.28`)

[Step two of the Dwarf pass](../product/RULESET_7_TUNING_DWARF.md)
changed no rule (the identity stays `pulp-wars-poc-7r59`) and brought the
Dwarf seat under the army rules (`armyDwarfSeatV7`: `context.army` and a
Dwarf viewer). In a match whose every seat is Human, Undead, Goblin,
Martian, Dinosaur, Ice Folk, or Dwarf every seat plays them; only a match
with a Candy seat keeps the older policy for every seat, a Dwarf one too
(`dwarfResearchV7` and the production adjustment of
[the Dwarf policy](#dwarf-play-pulp_wars-78i4) apply there only). The
Dwarf rules of the older policy that are not about research or production
(the Mole's tunnels with a rider, the bombing runs, Assemble and Repair,
the Gunner that fires twice instead of moving, the Dig In hold, the
Cannon's Knockback, and every seat's estimates of Dwarf units and mounds)
stay under both. Everything reads the viewer's `PlayerViewV7` and the
public previews.

**What was seen** (a hand-played game as the Humans on seed 9 against the
older policy, two as the Dwarves, and diagnostic matches on that seed).
The older policy's seat held four cities of level 2 for fifteen rounds
with an income of 9, bought Gyrocopters in round 6 and trained none, and
made ten attacks in nineteen rounds from a ring of dug-in Hammerers and
Moles around one city. A match with a Dwarf seat also kept the other seat
on the older policy: the Goblin seat of a hand-played game had an income
of 5 for ten rounds.

**1. The gate and the order** (`ARMY_PLAY_FACTIONS_V7`,
`ARMY_RESEARCH_ROLES_V7.DWARF`). The Steam Mole, the Clockwork Gunner, the
Gyrocopter, the Engineer, the Steam Tank, the Steam Cannon, the
Whirligig: from a Gathering opener Crafting, Dig In, Hunting, Clockwork,
Gyrocopters, Leadership, Mining, Steam Tanks, Forestry, Steam Cannons,
Dive Bombing, and Whirligigs. Blasting Charges is the first of the late
technologies.

**2. The army** (`armySharesV7`, `armyRoleScoreV7`). 40% line (Hammerers
and Steam Tanks), 15% Steam Moles, 25% Gunners, 10% Steam Cannons, 10%
Whirligigs (35, 10, 25, 10, 20 against two or more visible hostile
ranged, siege, or support units); one Gyrocopter for `ARMY_DWARF_SKIRMISHER_PER_UNITS_V7` (5)
units, `ARMY_DWARF_SKIRMISHER_MAXIMUM_V7` (2) at most.

**3. Bodies first, and the 4 Coins** (`armyBodiesSeatV7`,
`preferredReward`). The rule of step two of the Undead pass holds for a
Dwarf seat, which counts its units that capture (a Gyrocopter, an
Engineer, a Steam Cannon, a Steam Tank, and a Whirligig take no village)
and its burrowed Mole and rider; it took Stockpile at level 2 (the
Dwarf Survey granted no unit; the older rule took the Survey with 4 Coins
or more; since [the reward ladder
rework](#the-reward-ladder-rework-pulp_wars-zypi) Scouts is a level-3
reward with a free Gyrocopter and the seat chooses as every seat does),
and the opening and correction rules of the other army seats
(`armyOpeningSeatV7`, `armyCorrectionSeatV7`). The garrison of a
threatened city yields to a Gunner as a Human seat's does to a Marksman
(`armyGarrisonYieldsToRangedV7`).

**4. Weak links and escorts** (`armyWeakLinkV7`, `armyEscortValueV7`,
`ARMY_DWARF_STURDY_V7`). A Dwarf unit of less than 15 HP at its maximum
is a weak link of a kill chain at any HP (a Knight kills a Hammerer, a
Gyrocopter, a Gunner, the Engineer, a Cannon, and a Whirligig at full HP);
the Steam Mole and the Steam Tank are not, and their Move beside weak
units has an escort's value. In the lab, AI against AI, the Human AI's
Knights killed ten Dwarf units in its fourth turn without this rule and
four with it.

**5. The Gunner out of reach** (`armyIceFolkShooterHeldV7`, widened). A
Clockwork Gunner makes no Move, whatever offers it, into a visible
hostile melee unit's reach with no own line, defender, or breakthrough
unit nearer to the enemy, nor onto a tile where the visible blows add up
to its HP (it never heals by itself); it and the Engineer make no Move
into the reach of a unit with Overrun from outside it. Exempt as for the
Ice Folk shooters: the Move from which its shot kills, and the Move onto
a center or a village.

**Before and after.** Not a balance measurement.

| Where                                     | Before                                              | After                                                          |
| ----------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------- |
| Against the Human AI, seed 9, round 25    | 4 cities of level 2, income 10, 9 units; 47 attacks | 6 cities, income 21, 24 units; 10 tunnels, a bomb, an Assemble |
| The hand-played Human, seed 9, round 12   | 4 cities of level 2, income 9, 10 units (`a`)       | 4 cities, income 12, 14 units; 3 kills for 3 lost (`a3`)       |
| The lab, both seats the AI, twelve rounds | (no older lab)                                      | 29 kills for 32 lost                                           |

No error and no stall in any of the diagnostic matches.

**Not done.** The Gyrocopter bombs once or twice in 25 rounds (its
landing threat is high beside every target in a front), the Engineer
Assembles once or twice (the home city's slots are full), and the Brass
Titan, the Whirligig, and the Steam Tank have no rule of their own.

Tests: `tests/unit/ruleset-v7-dwarf-step2.test.ts`.

## Step two of the Ice Folk pass (`pulp_wars-w49.27`)

[Step two of the Ice Folk pass](../product/RULESET_7_TUNING_ICE_FOLK.md)
changed one rule (an Ice Folk Survey grants a Sled; the identity is
`pulp-wars-poc-7r59`) and brought the Ice Folk seat under the army rules
(`armyIceFolkSeatV7`: `context.army` and an Ice Folk viewer). In a match
whose every seat is Human, Undead, Goblin, Martian, Dinosaur, or Ice Folk
every seat plays them; a match with a Dwarf or a Candy seat kept the
older policy for every seat (since step two of the Dwarf pass only a match
with a Candy seat does), an Ice Folk one too (`iceFolkResearchV7` and
the production adjustment of the first Ice Folk policy apply there only).
The Ice Folk rules of the older policy that are not about research or
production (the Witch's Cold Snap and escort, the Shatter setup and
escape values, Rockfall) stay under both. Everything reads the viewer's
`PlayerViewV7` and the public previews.

**What was seen** (a hand-played game as the Humans on seed 9 against the
older policy, four diagnostic matches on that seed, and three in the lab).
The older policy's seat held four cities of level 2 for fifteen rounds
with an income of 9, sent single Yetis up beside two and three units, and
threw nine Bolas for two Shatters. With the gate alone, and before the
Survey Sled, the seat held two cities in round 25: an army seat takes
Scouts at level 2 for the unit, and an Ice Folk Survey gave none.

**1. The gate and the order** (`ARMY_PLAY_FACTIONS_V7`,
`ARMY_RESEARCH_ROLES_V7.ICE_FOLK`). The Sled, the Snow Hunter, the Walrus,
the Ice Witch, the Mammoth, the Snow Golem, the Frost Wyrm (the Sabretooth
before `pulp_wars-s55m.4`): from a
Gathering opener Scouting, Hunting, Marksmanship, Crafting, Deep Winter,
Leadership, Engineering, Mammoths, Forestry, Snow Golems (Boulders before
`7r134`), Raiding, and Frost Wyrms. Brittle is the first of the late technologies.

**2. The army** (`armySharesV7`, `armyRoleScoreV7`, `armyClassV7`). 40%
line, 15% defenders, 20% ranged, 10% siege, 15% breakthrough (35, 10, 25,
15, 15 against an enemy with ranged or siege units; 15 and 10, and 20 and
10, before the Frost Wyrm of `pulp_wars-s55m.4`); one Sled for
`ARMY_ICE_FOLK_SKIRMISHER_PER_UNITS_V7` (4) units,
`ARMY_ICE_FOLK_SKIRMISHER_MAXIMUM_V7` (3) at most. The Snow Golem has
the siege share and, since `pulp_wars-3qtp` (`7r134`: the Catapult's
reach, Move 1, no attack after moving), fights as the siege unit it is
(`armyClassV7` returned `RANGED` for a role with Boulders before, when it
moved two tiles and threw in the same turn).

**3. Bodies first, and Scouts** (`armyBodiesSeatV7`, `preferredReward`).
The rule of step two of the Undead pass holds for an Ice Folk seat, which
counts its units that capture; it takes the Survey at level 2 whatever its
Coins, and the opening and correction rules of the other army seats
(`armyOpeningSeatV7`, `armyCorrectionSeatV7`).

**4. The Walrus is a garrison** (`armyIceFolkDefenderCappedV7`,
`ARMY_ICE_FOLK_DEFENDER_CAP_COST_V7`, `armyGarrisonYieldsToRangedV7`). No
more Oxen than the seat owns cities, and no more than a third of the army
with the new one counted (a seat with three threatened cities fielded five
Oxen of seven units). A capped Ox costs 6000 of training score. The
garrison of a threatened city yields to a Snow Hunter as a Human seat's
does to a Marksman.

**5. What the projection counts** (`iceFolkBlowV7` in
`publicProjectedDamageWithLookupV7`, with the option `chilled`). For a blow
of the viewer's own Ice Folk unit: Cold Blood against a unit that is
Chilled (or assumed Chilled by a plan); Planted taken off a Snow Golem's
published Attack when the blow is projected from a tile it has yet to move
to; Rockfall's Attack for a blow from a Mountain at two tiles
(`iceFolkRockfallTileV7`, which also keeps a hunt's tiles to those the
shot is real from); and Shatter: an adjacent blow that leaves a Chilled
unit that is not a giant at 1 to the threshold (3, 4 with Brittle) is
worth all its HP. Each number equals the engine's preview once the Move is
made.

**6. Chill, then Shatter** (`iceFolkShatterHuntV7`, `iceFolkBolasSourceV7`,
`iceFolkBolasPlanV7`, `iceFolkShatterWaitsV7`, `HuntPlanV7.bolas`). For
every target of an Ice Folk army seat the hunt is planned twice, as it
stands and with the target Chilled by a Bolas a Sled or a Snow Hunter can
throw from where it stands or after a Move it survives. The plan with the
Bolas is taken when it kills with fewer units or only it kills. Its
thrower's Move has the hunt's priority, the throw has
`BOLAS_SHATTER_PRIORITY_V7`, the shots from two tiles come next, and the
adjacent blows last: an adjacent blow on that target is no candidate while
the Bolas or a shot of the plan is to come. A unit of the plan throws no
other Bolas. The melee units of an Ice Folk hunt move before its shooters
(the pattern of `dinosaurPackHuntV7`, with the order turned: the body
takes the tile beside the target, and the shooter then has a line in front
of it).

**7. Shooters out of reach** (`armyIceFolkShooterHeldV7`,
`armyIceFolkChainReachV7`). A Snow Hunter or a Snow Golem makes no Move,
whatever offers it, onto a tile a visible hostile melee unit can attack
next turn with no own line, defender, or breakthrough unit nearer to the
enemy, nor onto a tile where the visible blows add up to its HP; exempt
are the Move from which its shot kills, the Move onto a center or a
village, and a unit already in such a reach. A shooter or an Ice Witch
makes no Move into the reach of a visible unit with Overrun from outside
it, and a shooter inside it steps out at `ARMY_STEP_BACK_PRIORITY_V7`. In
the lab a Snow Golem glided three tiles ahead of the Mammoths for a
4-point throw and died, and one Knight killed a Snow Hunter, the Witch, a
Snow Golem, and the Sabretooth in one ride.

**8. Weak links and escorts** (`armyWeakLinkV7`, `armyEscortValueV7`,
`ARMY_ICE_FOLK_STURDY_V7`). An Ice Folk unit of less than 15 HP at its
maximum is a weak link of a kill chain at any HP (a Knight kills each at
full HP); the Walrus and the Mammoth are not, and their Move beside weak
units has an escort's value.

**9. Contact with company** (`armyDinosaurContactHeldV7`, widened). A
Yeti or a Sled does not step beside an enemy unit where it would die
unless a unit of its side stands beside that enemy or can still come; the
Frost Wyrm (the Sabretooth before) is left out of the rule: it has its own
(the Vampire rule, below).

**Not done.** The seat's Freeze and its plan across water are not part of
this pass (they came with `pulp_wars-5ti.5`,
[the frozen sea](#the-frozen-sea-pulp_wars-5ti5)); the
Mammoth's Sweep has no rule of its own; a Bolas with
no blow behind it is still thrown (it costs nothing and the target is
sluggish for a turn).

Tests: `tests/unit/ruleset-v7-ice-folk-step2.test.ts`.

## Step two of the Dinosaur pass (`pulp_wars-w49.26`)

[Step two of the Dinosaur pass](../product/RULESET_7_TUNING_DINOSAUR.md#14-step-two)
changed no rule (the identity stays `pulp-wars-poc-7r58`) and eight things
in the policy of a Dinosaur seat that plays the army rules
(`armyDinosaurSeatV7`: `context.army` and a Dinosaur viewer). A seat of
another faction decides as before, except where an Undead and a Martian
seat's rule was widened to it (`armyBodiesSeatV7`), which changes nothing
for those two. Everything reads the viewer's `PlayerViewV7` and the public
previews.

**What was seen** (a hand-played game as the Humans on seed 9, four
diagnostic matches on that seed, two in the lab, and recorded positions of
them). The Triceratops was second in the order and is two dear
technologies behind the root since the ninth unit: the seat fielded Cavemen
and Ankylosauruses only for the eighteen rounds of the hand-played game
(Engineering in round 15) and until round 19 against the Human AI, bought
43 Coins of technology in rounds 8 to 11 there with one Egg laid, and never
left its land. It sent single Cavemen up beside two and three enemy units
(four times in the hand-played game), each for one blow and its death. In
a war it came to its turn with 16 Coins and Spitters due at 15, laid an Egg
in a threatened city first, and bought the technology four rounds later.

**1. The order** (`ARMY_RESEARCH_ROLES_V7.DINOSAUR`). Ankylosaurus,
**Spitter, Raptor**, Triceratops, Stegosaurus, Shaman, T-Rex: from a
Gathering opener Crafting, Nesting, Hunting, Spitters, Scouting,
Engineering, Armoury, Forestry, Timber, Leadership, Land Grants, Raiding,
T-Rex. The rules that name a position in the order follow it: Wallbreaker
is the target at the first role after the Ankylosaurus once two Triceratops
are fielded, as before.

**2. Bodies first** (`armyBodiesSeatV7`, in `armyUndeadShortOfUnitsV7` and
so in `armyUndeadBodiesFirstV7`, `preferredReward`). The rule of step two
of the Undead pass holds for a Dinosaur seat: with fewer units than its
cities and `ARMY_UNDEAD_SPARE_UNITS_V7` (2) more, the Coins for a Caveman,
and a city that can train, training comes first, no technology is due, and
no Coins are kept; in a war until the research clock is a whole technology
behind. A Dinosaur seat counts the units that capture, in land form or as
an Egg (an Egg holds its slot from the turn it is laid): a Triceratops, a
Stegosaurus, and a T-Rex take no village. Short of units it also takes the
Militia of a city that is not threatened (it took Scouts at level 2
already).

**3. One growth technology before Nesting's two**
(`armyUndeadGrowthFirstV7`, `armyDefenderResearchV7`,
`ARMY_RESEARCH_BEFORE_CAPTURE_PRIORITY_V7`). As for an Undead and a Martian
seat: while the seat cannot lay the Ankylosaurus, owns at most its opener
beside the root, and no hostile land unit is visible within
`ARMY_ALERT_RADIUS_V7` of one of its centers, the growth technology of its
land is the target; with contact Crafting and Nesting come first. Nesting
is a due research also with an enemy at a gate, and a due research is made
before a Capture offered in the same turn.

**4. The price of a due technology is kept** (`armyResearchFloorV7`). The
floor of tuning 8 keeps the price less one turn's income while the seat
cannot pay. For a Dinosaur seat that can pay, and to which the research is
offered, the floor is the price itself until it is bought: a threatened
city produces at 1260, above a due technology's 1219, and spent the Coins
first (Hunting in round 10 and Spitters in round 17 of a diagnostic match,
with an Egg laid in every round between). A city with an enemy at its
gates still produces regardless (`armyFloorHoldsTrainingV7`).

**5. Into contact with company** (`armyDinosaurContactHeldV7`, a candidate
filter; `dinosaurContactCompanyV7`). A Move of a Dinosaur seat's melee unit
that may attack after it and has neither Charge! nor Rampage (a Caveman, a
Raptor) is not made when it ends beside an enemy unit from a tile beside
none, the visible enemies kill the unit there
(`visibleImmediateDamage`), and it has no company. Company, for one of the
enemy units it would touch: a hatched dinosaur of its own stands beside
that enemy and the mover has Pack Hunt; or another own unit has that enemy
in range and its attack still to make; or another own unit that has not
moved, may attack after a Move, has its attack, and holds no center can
still be offered a tile from which it has (the tile the mover leaves
counts). It is stricter than a Goblin's (`goblinContactCompanyV7`: any own
unit beside the enemy, which gives Gang Up whatever it has done). Exempt,
as for a Goblin: a hunter's Move of a combined kill, a Move after which the
unit's own attack kills, and a Move onto a center or a village. A
Triceratops keeps `armyChargeHeldV7`.

**6. The run-up of a Triceratops that has yet to move**
(`movedRunUpAttack2V7`, in `publicProjectedDamageWithLookupV7`). The
projection took the attacker's published Attack, which has no run-up
before the Move. For the viewer's own Triceratops that has neither moved
nor attacked, projected from a tile it does not stand on, the run-up of
the distance to that tile is added (`chargeRunUpForPolicyV7`: one tile, or
two with Wallbreaker). The twin of the Martian pass's `movedRayAttack2V7`,
the other way round: a combined kill counted a charging Triceratops at 8 on
a Fighter where it deals 12. `chargeFromV7` (the approach Move of revision 20) passes its own run-up and projects the unit where it stands, so nothing
is counted twice.

**7. Cracked is counted** (`publicProjectedDamageWithLookupV7`,
`unitIsCrackedV7`, `crackedDefense2V7`). A unit listed in the view's
`ninthUnit.crackedThisTurn` defends with 1 Defense less, never below 0.5,
under its fortification, as the engine has it. The projection read the
role's Defense; the exact preview of an offered attack always had it.

**8. The order of blows** (`dinosaurBlowRankV7`, `dinosaurPackHuntV7` in
`huntPlansV7`, `dinosaurPackWaitsV7`, a candidate filter). The combined
kill of tuning 5 projects every hunter's hit alone, strongest first. For a
Dinosaur seat the group is the smallest prefix of the candidates that
kills when the blows are projected in the order Stegosaurus (0), other
dinosaurs (1), Cavemen and Shaman (2), each on the HP the earlier ones
leave, with the target Cracked after a Stegosaurus's blow that does not
kill (`cracked` of the projection) and a Caveman's Pack Hunt after any
dinosaur's (`bonusAttack2`, unless the board gives it already). Where no
group kills, the plan of tuning 5 is tried as before. A hunter's hit that
does not kill then waits while a hunter of the same plan with a lower rank
still has its blow to make (its attack on the target is on offer, or it has
not moved and its Move to the tile the plan counted is, and that command
passes the candidate filter), but only for what the wait gives it: a
target that is not Cracked yet (the Stegosaurus first), or a Caveman with
no Pack Hunt on the target now. A Caveman whose target stands beside a
dinosaur already strikes at once.

**Before and after.** Not a balance measurement.

| Where                                          | Before                                                                                                                       | After                                                                                  |
| ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Against the Human AI, seed 9, the technologies | Crafting 5, Nesting 8, Farming 9, Engineering 11, Armoury 18, Scouting 19, Hunting 20, Spitters 23                           | Farming 6, Crafting 7, Nesting 9, Hunting 10, Spitters 13, Scouting 16, Engineering 19 |
| The same match, round 25                       | 4 cities and 13 units against 5 and 12; 33 attacks, 16 kills, 20 lost                                                        | 7 cities and 29 units against 3 and 5; 61 attacks, 28 kills, 19 lost                   |
| The hand-played Human, seed 9                  | four lone Cavemen sent into contact; 21 attacks, 7 kills, 15 lost in 18 rounds; one city lost in round 15, the capital in 19 | none; its Raptors killed three Raiders two at a time; no city lost in 16 rounds        |
| The lab, both seats the AI, twelve rounds      | Wallbreaker in round 11; 51 attacks, 32 kills, 25 lost                                                                       | Wallbreaker in round 1; 52 attacks, 32 kills, 26 lost                                  |

No error and no stall in any of the six matches. The final policy plays
every recorded turn of the "after" match on seed 9 and of the second
hand-played game as it was played; the fourth match on seed 9 and the
second lab match were run before a correction to rule 8.

**Not changed, and seen.** The seat does not attack a player's land with
fewer units than the player has. Its Triceratops comes after round 25 of a
generated match (two dear technologies on the research tempo of every army
seat). Its free Raptors die within a turn of their first kill. It lays an
Egg beside a front city in a fast unit's reach when an own unit stands
beside the nest tile.

**Pins that moved**, each with a note at the test: the Pangea pin of the curiosities parity
matches (the one with a Dinosaur seat: commands and events, 12 rounds still;
the map and the PRNG are unchanged); the Dinosaur research order where a
test states it, and the technology a Dinosaur seat with Nesting researches
next; one fixture with the Cavemen that keep a Dinosaur seat from being
short of units; the policy's import list (the Cracked helpers of
`src/engine/v7/ninth-unit.ts`); the source audits (four land-form tests in
`src/ai/v7.ts`; three readers classified). The list is in
[section 14.7](../product/RULESET_7_TUNING_DINOSAUR.md#147-tests).

## Step two of the Martian pass (`pulp_wars-w49.25`)

[Step two of the Martian pass](../product/RULESET_7_TUNING_MARTIAN.md#14-step-two)
changed one rule (City Walls hold a unit on its own city center against a
Saucer's Tractor Beam, identity `pulp-wars-poc-7r58`) and ten things in
the policy of a Martian seat that plays the army rules
(`armyMartianSeatV7`: `context.army` and a Martian viewer). A seat of
another faction decides as before, except where an Undead seat's rule was
widened to both (`armyBodiesSeatV7`), which changes nothing for the Undead
seat. Everything reads the viewer's `PlayerViewV7` and the public previews.

**What was seen** (a hand-played game as the Humans on seed 9, four
diagnostic matches on that seed, two in the lab, and recorded positions of
them). Since the Industry reshuffle the Projector is two technologies
away, and the seat kept its Coins for them and for its growth technology:
it trained no unit from round 3 to round 9 (three Grunts on four cities).
It took Stockpile in round 1 where a free Saucer was offered. Its order
had the Shock Trooper third: Engineering in round 16, Armoury in round 24,
and no Tripod, Brain, or Mothership in 25 rounds; Heat Sinks stood behind
the Mothership. In the lab it read a Tripod's shot after a Move at full
power, walked three Tripods out in front of its Grunts in one turn, lost
four of five in the next Human turn, and trained seven Shock Troopers and
no Grunt.

**1. Bodies first** (`armyBodiesSeatV7`, in `armyUndeadShortOfUnitsV7`
and so in `armyUndeadBodiesFirstV7`, `preferredReward`). The rule of step
two of the Undead pass holds for a Martian seat: with fewer units than its
cities and `ARMY_UNDEAD_SPARE_UNITS_V7` (2) more, the Coins for a Grunt,
and a city that can train, training comes first, no technology is due, and
no Coins are kept; in a war until the research clock is a whole technology
behind. A Martian seat counts the units that capture (a Grunt, a Ray
Gunner, a Projector, a Shock Trooper): its Saucers come free with every
level-2 city and take no village. Short of units it also takes the Militia
of a city that is not threatened.

**2. The free Saucer** (`preferredReward`). A Martian army seat takes
Scouts at level 2 whatever its Coins, as a Dinosaur seat does (it took
Stockpile below 4 Coins, which is what the opening harvest leaves).

**3. The opening harvest** (`isPolicyCandidate`). The Coins kept for a due
technology (`armyResearchFloorV7`) do not hold a growth harvest of the
level-1 capital (`openingGrowthHarvestV7`), as the savings plan never did.
With its growth technology as the first target a Martian seat kept its 5
Coins in round 1 and harvested nothing.

**4. One growth technology before the Projector's two**
(`armyUndeadGrowthFirstV7`, `armyDefenderResearchV7`,
`ARMY_RESEARCH_BEFORE_CAPTURE_PRIORITY_V7`). As for an Undead seat: while
the seat cannot train its defender, owns at most its opener beside the
root, and no hostile land unit is visible within `ARMY_ALERT_RADIUS_V7` of
one of its centers, the growth technology of its land is the target; with
contact Crafting and Force Fields come first. Force Fields is a due
research also with an enemy at a gate, and a due research is made before a
Capture offered in the same turn.

**5. The order** (`ARMY_RESEARCH_ROLES_V7.MARTIAN`,
`armyMartianResearchRolesV7`). Shield Projector, Ray Gunner, **Brain**,
Shock Trooper, Tripod, Saucer, Mothership: Leadership is one technology
behind the Gathering most seats open with. For a Martian seat the loop of
`armyResearchTargetV7` reads the order through
`armyMartianResearchRolesV7`, which puts the Tripod before the Shock
Trooper unless `ARMY_RANGED_ENEMY_UNITS_V7` (3) hostile land units or more
are visible and at most half of them attack from two tiles or more. A
chain that is begun (Engineering without Armoury, or Forestry without
Tripods) is finished first, so the enemy walking in and out of sight does
not buy half of each.

**6. Heat Sinks after the second Ray Gunner** (`armyResearchTargetV7`).
At the first unit of the order after the Ray Gunner (it was at the
Mothership, the last).

**7. The Disintegrator against City Walls** (`armyResearchTargetV7`,
`heldByCityWallsForPolicyV7`). With Heat Sinks owned and two Ray Gunners
fielded, the Disintegrator is the target while a visible hostile unit
stands on its own walled center: since `7r58` a Saucer does not pull it
off, and a ray without the technology deals a Zombie there 5 where it
deals 8.

**8. One Shock Trooper for two Grunts** (`armyMartianHeavyCappedV7`,
`ARMY_MARTIAN_HEAVY_CAP_COST_V7` = 600, in `sharedCityContextWorkV7`).
Both are the line class, and a class the army is short of is bought in its
dearest unit. A Trooper beyond half the Grunts costs 600 of training
score. The garrison value of a threatened center (5,000) still trains the
sturdier body there.

**9. A ray after a Move is at half power** (`movedRayAttack2V7`, in
`publicProjectedDamageWithLookupV7`). The projection took the attacker's
published Attack, which for a ray unit that has not moved is its full
power, whatever tile it was projected from. For the viewer's own ray unit
projected from a tile it does not stand on, the half is used (plus the +1
of Psychic Command where it shows). This is every estimate of the policy:
engagements, hunts, positions. An own ray unit moved by a Tractor Beam
keeps its full power in the rules and is read at half here; not corrected.

**10. Not out in front** (`armyRayOutFrontV7`, in
`armyPlainMoveValueV7`). A Martian seat's Tripod or Ray Gunner makes no
Move of routine priority (`ARMY_ROUTINE_MOVE_MAXIMUM_V7` or less coming
in) to a tile a visible hostile melee unit can attack next turn
(`armyMeleeReachV7`) unless an own line, defender, or breakthrough unit is
nearer to the nearest enemy than the tile (`armyScreenedV7`), the shot
from there kills, the tile is a center or a village, or the unit already
stands in such a reach (the step-back rules move it then).

**The rule in the policy** (`pullCaptureMoveV7`). A Saucer flies up to no
walled center for a siege pull: the engine's target test takes
`unitHeldByCityWallsV7`, and the offered commands hold no such pull.

**Before and after.** Not a balance measurement.

| Where                                        | Before                                                                                                   | After                                                                                                                         |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Against the Human AI, seed 9, rounds 1 to 10 | Stockpile in round 1; no unit in rounds 3 to 9; three Grunts on four cities; Crafting 4, Force Fields 8  | a Saucer in round 1; four Grunts in round 5, five cities in round 8; Crafting 7, Force Fields 9                               |
| The same match, round 25                     | six cities and 21 units against six and 14; 30 kills for 9 lost; Armoury in round 24, no Brain           | nine cities and 32 units against one and 3; 36 kills for 6 lost; two Brains in round 17                                       |
| The hand-played Human, seed 9                | five Grunts trained in twelve rounds; 10 attacks, 2 kills, 5 lost                                        | four Grunts in round 5, four Saucers by round 9, a city of the player taken in round 10; 20 attacks, 8 kills, 4 lost          |
| The lab, both seats the AI, twelve rounds    | four of five Tripods dead in round 3; seven Shock Troopers and no Grunt by round 9; 23 kills for 30 lost | four to six Tripods throughout; six Grunts and three Troopers; Heat Sinks in round 7, the Disintegrator in 8; 29 kills for 19 |

No error and no stall in any of the six matches.

**Not changed, and seen.** A winning seat researches slowly (no
technology from round 17 to round 22 on seed 9, and Roads by Scouting
before Heat Sinks once the war was over); a Saucer ends its turn beside
the enemy after its kill; a Brain in a generated match took no unit.

**Pins that moved**, each with a note at the test: the Pangea pin of the
curiosities parity matches (the one with a Martian seat: commands and
events, 12 rounds, 13 before; the map and the PRNG are unchanged); the
Martian research order where a test states it; two fixtures with the
Grunts that keep a Martian seat from being short of units; the source
audits (one land-form test in `src/engine/v7/martian.ts`; three readers
classified). The list is in
[section 14.8](../product/RULESET_7_TUNING_MARTIAN.md#148-tests).

## Freezes ice docks (`pulp_wars-jjzz`, `7r141`)

A freeze now ices an enemy's empty Port or Shipyard (never the freezer's
own), which is shut (no training, no boarding, no network node or sea
link) until its ice is cracked
([the rules, section 21.16](../product/RULESET_7_CURRENT.md#2116-the-frozen-sea)).
The policy changed only where a shut dock would mislead it: the naval
plans (the landing starts, the Port that serves the landing coast, the
boarding tiles, and the boarding Move check) count an own dock only when
it is active **and not under ice** (`openOwnedPortV7`), so no unit walks to
a shut dock to board. Training is chosen from the offered commands, which
never offer a shut dock. Not done: no seat yet cracks its own iced dock on
purpose (an ordinary Crack Ice is scored as before), no Ice Folk seat
values icing an enemy's Port to cut its links, and the Ice Folk freeze
heuristics (the crossing, a Land Grant's ice count) still pass over docks. Not measured in matches (no simulation was run for this bead).

## The Witch and the Wyrm (`pulp_wars-xt9c`, `7r140`)

The Ice Witch has a second primary action, Snow Balm (heal each own unit round her 4, 3 until `7r157`, and thaw it), and the Frost Wyrm's breath reaches 2 tiles and
freezes the 3x3 square round its target
([the rules, section 21](../product/RULESET_7_CURRENT.md#21-ice-folk-faction-rules)).
The policy reads only the public previews:

- **One of the Witch's two actions** (`witchActionChoiceV7`). Her Cold
  Snap is worth what it was (`coldSnapScoreV7`: 6 per hostile unit it
  Freezes, plus its water by the frozen-sea rules); her Snow Balm
  (`snowBalmScoreV7`, from `previewSnowBalmV7`) is worth 1 per HP it
  restores, 2 per HP on a unit a visible enemy can strike next turn, and 6
  per own unit it thaws. The one worth more is a candidate, the other is
  not (the Cold Snap on a tie); neither is when it changes nothing worth a
  turn (a Cold Snap that freezes no enemy and no useful water). A Balm
  goes at the Cold Snap's tier when the Cold Snap is on offer, otherwise
  at 1270 when it saves a unit in danger or thaws one and at 650 (Tend
  Wounded's quiet tier) when it only heals.
- **The breath's square** (`frostBreathSquareValueV7`, from
  `previewFrostBreathV7`, after the attack's previewed deaths). On top of
  the target's own value (unchanged), each other hostile unit the square
  Freezes adds `FROST_BREATH_FREEZE_VALUE_V7` (6), 6 more for a ship or an
  embarked unit, 4 more when it can strike an own unit next turn, and 6
  (`FLANK_SETUP_VALUE_V7`) when an own unit's offered attack then shatters
  it. A breath that kills its target still counts the rest of the square.
  So of two equal hits the Wyrm breathes on the one standing in a group.
- **Sturdiness.** With 16 HP the Wyrm is no longer a weak link of a kill
  chain (`ARMY_ICE_FOLK_STURDY_V7`, 15: a Knight's 14 leaves it alive).

Not measured in matches (no simulation was run for this bead).

## Full-strength risings (`pulp_wars-1uof`, `7r139`)

Grave Rites (the Undead Planning) raises whole Skeletons and Pestilence
(the Undead Explosives) makes every new Zombie of its seat whole
([the rules, section 17](../product/RULESET_7_CURRENT.md#17-undead-faction-rules)),
and the Cult's daemons are ordinary for death and infection. The policy
follows from public facts and its own research only:

- **A rising is valued by its HP.** A Zombie rising is worth its cost 3 x 4
  plus its HP (`zombieRisingValueV7`): 24 at 12 HP (`BITTEN_RISING_VALUE_V7`),
  30 for the viewer's whole one with Pestilence. Infect, a bite that rises,
  a Wail death that rises, a bitten Goblin's Kaboom, and the Zombie a
  Swallow spits out (one point per HP, 12 or 18) read it. Another seat's
  research is hidden, so its risings keep the base value
  (`knownZombieRisingHpV7`). A Raise Dead Skeleton is worth 14 at 5 HP and
  one more per HP (`raiseDeadSkeletonValueForPolicyV7`, 19 when whole), and
  the doomed-Skeleton test reads the HP it rises with
  (`viewerRaisedSkeletonHpV7`).
- **A small research bump** (`undeadRisingsResearchValueV7`, in
  `researchValue`'s default branch): an Undead seat adds
  `GRAVE_RITES_NECROMANCER_VALUE_V7` (5) per own Necromancer to Grave Rites
  and `WHOLE_ZOMBIES_RISER_VALUE_V7` (3) per own Zombie, Abomination, or
  other unit with Infect, Bite, or Swallow to Pestilence. The priority tier
  (1040) and the army research order are unchanged.
- **Daemons.** Every Zombie, Lich, Banshee, and Abomination score already
  read the previews, which now infect, bite, plague, wail, and swallow a
  daemon (never the Herald's statuses, never a Gibbering Mass's Swallow); a
  Cult seat's daemon that would die to a Zombie scores the rising it gives
  away like any unit. The Fountain errand passes a daemon by (it never
  heals).

Not measured in matches (no simulation was run for this bead).

## Step two of the Undead pass (`pulp_wars-w49.24`)

[Step two of the Undead pass](../product/RULESET_7_TUNING_UNDEAD.md#15-step-two)
changed one number (a Zombie that rises has 12 HP, identity
`pulp-wars-poc-7r57`), seven things in the policy of an Undead seat that
plays the army rules (`armyUndeadSeatV7`: `context.army` and an Undead
viewer), and two things for every army seat. Everything reads the viewer's
`PlayerViewV7` and the public previews.

**What was seen** (a hand-played game as the Humans on seed 6, six
diagnostic matches on seeds 6, 9, and 13, and recorded positions of them).
Since the Industry reshuffle the Zombie is two technologies away, and the
seat bought them and its growth technology before any unit: on seed 9 it
trained nothing from round 3 to round 9. It took Stockpile and Walls where
a free Ghoul and the Militia were offered. With Banshees researched it
trained Zombies in every threatened city; its first Lich came nine rounds
after the technology, and with Leadership it trained no Necromancer in a
land with nine Graves. It captured a city and could then not pay for the
technology it had the Coins for.

**1. Bodies first** (`armyUndeadShortOfUnitsV7`,
`armyUndeadBodiesFirstV7`; `inspectNormalArmyV7(...).bodiesFirst`). A seat
with fewer land units than its cities and `ARMY_UNDEAD_SPARE_UNITS_V7` (2)
more, the Coins for a Skeleton, and a city with its action and a free
slot: training comes first (`armyTrainsFirstV7`, `armyTrainingPriorityV7`),
no technology is "due" (`armyEconomyResearchV7` and
`armyDefenderResearchV7` are false, a due research on the war clock is
capped to `ARMY_RESEARCH_PRIORITY_V7`), and no Coins are kept
(`armyResearchFloorV7` is 0). It holds in peace and in a war: with the
rule in peace only, a seat with six units on five cities bought three
technologies in four rounds of a war and was eliminated. In a war it
gives way when the research clock of tuning 8 is a whole technology
behind (`armyUndeadResearchOverdueV7`: the round has reached the clock's
rounds times the technologies owned and
`ARMY_UNDEAD_WAR_RESEARCH_GRACE_V7`, 1, more), so a seat that is short of
units for a whole war still buys one technology in every cycle of the
clock, a cycle late, and no two in a row.

**2. The free units** (`preferredReward`). While it is short of units the
seat takes Scouts (its Ghoul) at level 2 and the Militia at level 3 of a
city that is not threatened, where it took Stockpile and Walls.

**3. One growth technology before the Zombie's two**
(`armyUndeadGrowthFirstV7`, `armyUndeadContactV7`, in
`armyResearchTargetV7` and `armyEconomyFirstV7`). While the seat cannot
train the Zombie, owns at most
`ARMY_UNDEAD_GROWTH_FIRST_TECHNOLOGIES_V7` (1) technology beside the root
of Industry, and no hostile land unit is visible within
`ARMY_ALERT_RADIUS_V7` of one of its centers, the growth technology of its
land is the target. With contact the Zombie's two come first.

**4. The Zombie's technology with an enemy at the gates**
(`armyDefenderResearchV7`). The last step to the defender is a due
research for an Undead seat also when an enemy stands at a gate (it was
not, and on seven cities some gate always has one). The city at whose
gates the enemy stands trains regardless of the Coins kept.

**5. A technology before a capture**
(`ARMY_RESEARCH_BEFORE_CAPTURE_PRIORITY_V7`, 1341). A research that is due
is made before a Capture offered in the same turn (1340): the capture
raises its price by 1 to 3 Coins.

**6. Banshees and Liches in a threatened city**
(`armyGarrisonYieldsToRangedV7`, which takes `offersSiege` now). The
garrison rule of a threatened city yields for an Undead seat as it does
for a Human and a Goblin seat: with `ARMY_GARRISON_YIELD_BODIES_V7` bodies
and its ranged or siege class below its share, the city trains the Banshee
or the Lich, not with an enemy at its gates.

**7. A Necromancer for Graves** (`armyNecromancerDueV7`). A seat that can
train one and fields none adds `ARMY_NECROMANCER_TRAINING_VALUE_V7` (600)
to its training in a city with `ARMY_NECROMANCER_GRAVES_V7` (3) free
Graves within `ARMY_NECROMANCER_GRAVE_REACH_V7` (3) tiles of the center,
also a threatened one, not one with an enemy at its gates.

**The value of a rising** (`INFECT_RISING_VALUE_V7`,
`BITTEN_RISING_VALUE_V7`) is 24 where it was 22, with the 12 HP.

**For every army seat.**

- _A unit stays on its Field Defense_ (`armyHoldsFieldDefenseV7`, in
  `armyMoveValueV7`). A land unit that has not moved, stands on a Field
  Defense in its own land, and can be hit there by a visible enemy makes
  no routine Move (a priority of `ARMY_ROUTINE_MOVE_MAXIMUM_V7`, 735, or
  less) off it. Attacks, kills, captures, and the step that lets its city
  train are made as before.
- _The best garrison stays_ (`armyBestGarrisonStaysV7`, in
  `armyGarrisonHoldsV7`). On a center with a Field Defense the exemption
  "another own unit beside the center can replace it" does not apply to a
  Move of a unit that is a better garrison than every own unit beside the
  center.

**Not changed, and seen:** the seat fights at its own cities and does not
break out; a Lich is trained onto a center and fires from it, so the city
trains nothing that turn; a seat behind Mountains buys no Engineering to
get out.

## Step two of the Goblin pass (`pulp_wars-w49.23`)

[Step two of the Goblin pass](../product/RULESET_7_TUNING_GOBLIN.md#14-step-two)
changed no rule (the identity stays `pulp-wars-poc-7r56`) and five things
in the policy of a Goblin seat that plays the army rules
(`goblinMobSeatV7`: `context.army`, a Goblin match, a Goblin viewer). A
seat of another faction, and a Goblin seat in a match with an Ice Folk,
Dwarf, or Candy seat, decide as before. Everything reads the viewer's
`PlayerViewV7` and the public previews.

**What was seen** (a hand-played game as the Humans on seed 11, two
diagnostic matches against the Human AI on seeds 4 and 11, and recorded
positions of all three). A Goblin beside a full Fighter attacked for 3 and
took 5 while a second Goblin stood two tiles away; with the second one
beside the target each deals 6 and the Fighter is dead. Of 21 attacks in
21 rounds of the seed-4 match four had Gang Up. Single Goblins walked up
to Fighters and died. The Orc Brute came in round 18 or later and the Ogre
in round 21 to 27. On the defensive the seat trained Goblins only.

**1. The combined kill counts Gang Up** (`goblinMobHuntV7`, in
`huntPlansV7`). The combined kill of tuning 5 projects every hunter's hit
from the tile it strikes from, each on the HP the earlier ones leave, and
knew nothing of the hunters as each other's helpers. For a Goblin seat the
group is now the smallest prefix of the candidates (strongest first, one,
two, up to `HUNT_MAXIMUM_HUNTERS_V7`) that kills when every hit is
projected with the Gang Up it has once the whole group stands on its
tiles: the own units beside the target that are not of the group, and the
hunters that strike from a tile beside it, by their weight
(`gangUpHelperWeightV7`: an Ogre 2), capped by the faction and the role
(`gangUpWithHelpersV7`: a bomb none, a rocket 1). The projection is
`publicProjectedDamageWithLookupV7` with `bonusAttack2`. Where no group
kills, the plan of tuning 5 is tried as before.

**2. The helpers first** (`goblinMobWaitsV7`, a candidate filter). A
hunter's hit had priority 1172 and a hunter's Move 1171, so the unit
beside the target struck before the others came up. The hit of a unit
whose attack takes Gang Up (`gangUpAttackerV7`), that stands beside the
target of its plan and does not kill, is no candidate while another hunter
of that plan still has its Move to a tile beside the target on offer and
that Move passes the candidate filter. Its hit on any other unit waits
too (it has one attack). The wait ends when the Move is made, taken by
another rule, or no longer a candidate, so it cannot stall a turn.

**3. The front gate lets a mob through** (`armyHuntGatedV7`). Tuning 8
left the holders of a city the seat has not the numbers for out of the
hunts. A Goblin seat still plans the kill of such a holder when two or
more units make it; a single unit's kill of one stays gated.

**4. Into contact with company** (`armyGoblinContactHeldV7`, a candidate
filter; `armyGoblinAloneV7`; `goblinContactCompanyV7`). A Move of a
Goblin seat's melee unit whose attack takes Gang Up, that may attack after
it and has no Overrun (a Goblin, a Wolf Rider, an Ogre), is not made when
it ends beside an enemy unit from a tile beside none, the visible enemies
kill the unit there, and it has no company: no own unit stands beside that
enemy, none has it in range, and none that has not moved can still be
offered a tile from which it has (the tile the mover leaves counts: the
Goblins of a column stand on the firing tiles of the Bomb Chuckers behind
them, and without this a recorded army of seventeen made two attacks in a
turn where it had made six). Whatever offers the Move: a committed
position sent its units into contact one a turn where one tile was in
reach. Exempt are a hunter's Move of a combined kill, a Move after which
the unit's own attack kills, the Move to a Kaboom worth making
(`kaboomSetupValueV7`), and a Move onto a center or a village.
Away from contact, the routine Move and the committed advance of such a
unit to a tile where it would die need another own unit that fights hand
to hand beside that tile, or within two tiles of it and still to move
(`armySupportedV7` counted a unit against one enemy as supported).

**5. Research** (`ARMY_RESEARCH_ROLES_V7.GOBLIN`, `armyBlockerV7`,
`armyBlockerResearchV7`). The order is Bomb Chucker, Wolf Rider, **Ogre**,
Orc Brute, Rocket Cart, Warboss, Scrap Buggy (the Ogre was sixth): the
root, Engineering, and Armoury are bought after Scouting, with Mines and
the Workshop on the way, and Fortification is then one step. The Orc
Brute's technology goes before the rest of the order once the seat can
train Bomb Chuckers and has in sight two hostile melee units that move
two tiles or more (`WANTED`: the next technology, on the ordinary tempo),
and with a hostile unit with Overrun in sight it is `URGENT`: bought as
soon as the Coins are there, before the units, also in a war, with the
Coins kept for it (the hooks of the cure, `armyCureResearchV7`).

**6. A Bomb Chucker in a threatened city**
(`armyGarrisonYieldsToRangedV7`). The rule of step two of the Human pass
holds for a Goblin seat: the garrison value is not given while the army
has three line and defender units, is below its share of ranged units,
and the city is offered one, except with an enemy within two tiles of the
center. `armyHelplessGarrisonV7` still keeps a Bomb Chucker off a
contested center. (A Goblin seat does not choose within the kept Coins:
`armyChoosesWithinFloorV7` is the Human seat's.)

**Not changed.** A unit that is lost anyway and stands beside an enemy
still attacks alone (`armyLostAnywayV7`). A Kaboom still needs a kill or
two enemies. The seat's danger estimate does not see units on tiles it has
not explored, and a unit already inside an enemy's reach steps forward
inside it.

**Before and after.** Not a balance measurement: the two diagnostic
matches (14 x 14, 25 rounds) and the hand-played game on seed 11, read for
what the Goblin seat does.

| Where                           | Before                                                                                             | After                                                                                                                                             |
| ------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Humans against Goblins, seed 4  | eliminated in round 21; 21 attacks, 4 with Gang Up, 4 alone at a loss; two Bomb Chuckers trained   | eliminated in round 25; 24 attacks, 9 with Gang Up, 3 alone at a loss                                                                             |
| Humans against Goblins, seed 11 | seven cities to two or three in round 25 (the run of the Human pass)                               | the Human seat eliminated in round 24; 34 attacks, 13 with Gang Up, 1 alone at a loss; Armoury in round 16, an Ogre in 17, three Orc Brutes in 19 |
| The hand-played Human, seed 11  | `a`: 21 attacks, 3 with Gang Up, 3 alone at a loss; Bomb Chuckers round 5, Scouting 9, the root 15 | `a2`: 15 attacks, 8 with Gang Up, 1 alone at a loss; the root in round 10 and Fortification in 15, before Scouting, with Raiders in sight         |

No error and no stall in any of them.

**Pins that moved**, each with a note at the test, because a Goblin seat
of the Normal AI plays differently (no map and no PRNG digest moved):

- the Pangea and Archipelago pins of the curiosities parity matches
  (`tests/unit/ruleset-v7-curiosities.test.ts`: the command and event
  digests; 13 rounds each still; Dry Land, Continents, and Lakes are
  unchanged);
- the Goblin breakthrough lab against the defender that gives ground: the
  capital falls in round 6 (7) (`tests/unit/ruleset-v7-tuning-7.test.ts`);
- the research order of a Goblin seat where a test states it
  (`ruleset-v7-goblin-pass`, `ruleset-v7-martian-pass`,
  `ruleset-v7-undead-pass`, `ruleset-v7-tuning-6` with the order of the
  technologies, and `ruleset-v7-industry-reshuffle`: a Goblin seat with
  the root goes on to Engineering and Armoury before Fortification);
- `ruleset-v7-human-step2`: a Goblin seat is no longer among the factions
  whose garrison rule never yields;
- the source audits: four more land-form tests in `src/ai/v7.ts` and one
  in `src/ai/v7-goblin.ts` (`ruleset-v7-dinosaur-form-audit`), and the
  six new readers classified (`tests/fixtures/v7-unit-reader-classes.ts`,
  `tests/fixtures/v7-kind-reader-classes.ts`).

## Step two of the Human pass (`pulp_wars-w49.22`)

[Step two of the Human pass](../product/RULESET_7_TUNING_HUMAN.md#17-step-two)
changed no rule (the identity stays `pulp-wars-poc-7r56`) and two things in
what a Human seat of the army policy trains. Both are in the choice of a
city's training (`sharedCityContextWorkV7`); no research rule, no Move, and
no other faction's seat changed.

**What was seen.** A Human seat that researched Marksmanship as its first
unit technology in round 3 and in round 8 trained its first Marksman in
round 9 and in round 17, and fielded Fighters only against Goblins in
between. After Fortification the same seat trains Guards only (the Undead
hand pass saw that from the other side).

**The garrison rule yields to a ranged unit**
(`armyGarrisonYieldsToRangedV7`, `ARMY_GARRISON_YIELD_BODIES_V7` = 3, in
`src/ai/v7-army.ts`). Tuning 8 gave a role 5,000
(`ARMY_GARRISON_TRAINING_VALUE_V7`) when it is trained onto the empty
center of a threatened city and is a garrison at least as good as the best
own unit beside that center. The value is far above the shares of the army
(a few hundred), so it decided every training of a threatened city, and on
a small map at war every city is threatened every turn. For a Human seat
the value is now not given in a city when all of these hold:

- the army has three or more line and defender units;
- its ranged class is below its share (`armySharesV7`: 20 for every 100
  units, counting the unit to be trained);
- the city is offered a ranged unit that the kept Coins allow (below);
- no hostile land unit stands within `ARMY_RESEARCH_FLOOR_GATES_V7` (2)
  tiles of the center (`armyAtTheGatesV7`): there the body is trained.

The shares then choose as in a city that is not threatened
(`armyRoleScoreV7`, with its 100 for a line unit and 200 for a defender in
a threatened city): a Marksman until the ranged class has its share, then
the garrison again.

**A city chooses among the units the kept Coins allow**
(`armyChoosesWithinFloorV7`, `armyFloorHoldsTrainingV7`). The Coins kept
for a due technology (`armyResearchFloorV7`) were a filter on candidates
(`isPolicyCandidate`), applied after each city had chosen its one training
among everything on offer. A city whose shares wanted a 4-Coin Marksman
that the floor did not allow therefore trained nothing, with a 2-Coin
Fighter on offer and a free unit slot. For a Human seat a training the
floor holds is not eligible in the choice, so the city chooses the best
unit it may pay for. The floor itself, and the city with an enemy at its
gates that trains regardless, are unchanged; `armyFloorHoldsTrainingV7` is
the one test both places use.

**Human seats only.** The other four army seats have their own rules for
what stands on a threatened center (a Banshee or a Lich steps off it, no
Bomb Chucker is trained onto a contested one, a Martian seat's Projector
beyond its share gets no garrison value) and their own kept Coins for a
dear unit (`armyDearUnitFloorV7`); their passes were played with them.

**Tried and not kept.** The shares for a seat that is not alert (it trains
by the older value, HP against price, which is a Fighter): with only
Fighters and Marksmen on offer the shares buy them one for one, which is
dear for a seat that still takes villages. And the due priority of
`armyDefenderResearchV7` for a Human seat's Fortification: it waits while
an enemy stands at the gates, and changed nothing in the match it was
tried in.

**Two diagnostic matches**, each run before and after (14 x 14, 25
rounds); not a balance measurement. Humans against Goblins, seed 11: the
first Marksman in round 14 (was 17), three in round 16; Fortification in
round 17 (was 15). Humans against Undead, seed 4: four Marksmen in round
11 (were three), six Guards, three Captains, and five Champions among 28
units in round 25. No error and no stall.

**Pins that moved** (the play of a Human seat, not the maps): the
all-Human parity match of seed 1234, the Dry Land pin of the curiosities
parity matches, the seed of three natural-play tests that need a Lich to
plague or splash (6, was 9), and the round by which the Undead seat of a
tuning-8 test buys Marksmanship (16, was 15). The list with numbers is in
[section 17.7](../product/RULESET_7_TUNING_HUMAN.md#177-tests).

## The Industry reshuffle (`pulp_wars-w49.21`)

[The Industry reshuffle](../product/RULESET_7_INDUSTRY_RESHUFFLE.md)
(`pulp-wars-poc-7r56`) moved the defender of every faction (the `GUARD`
role) from the root of Industry to Fortification, and the Workshop from
Engineering to the root. It is a placement pass: no number changed and no
game was played. What follows is what the policy needed so that the longer
chain to the defender neither slows a seat nor stalls it. "Drill" in the
older sections below is the root (`DRILL`, shown as "Crafting"); where
they say a seat gets its defender with Drill, it now gets it with the root
and then Fortification.

**No research order changed.** An army seat's chain toward a unit is read
from the tree (`ARMY_RESEARCH_ROLES_V7`, `armyResearchTargetV7`), so every
seat buys the root and then Fortification where its order names the
defender: first for an Undead, Martian, or Dinosaur seat, second for a
Human seat, third for a Goblin seat. The heavy line unit is on the other
sub-branch (the root, Engineering, Metallurgy).

**The root does not count against the research tempo**
(`armyTempoTechnologiesV7`). The city-levels rule (`armyResearchIsDueV7`)
and the war clock (`armyResearchClockDueV7`) count the technologies a seat
owns. The root is a step on the way now and unlocks no unit, so both count
the owned technologies less the root. Without this every unit of every
order came one technology's worth of rounds later.

**A seat whose order begins with its defender buys Fortification before
its units** (`armyDefenderResearchV7`). For an Undead, Martian, or
Dinosaur seat, when the next step of its order is the technology that
unlocks the defender and no hostile land unit stands at the gates of one
of its cities, that technology has the due priority
(`ARMY_DUE_RESEARCH_PRIORITY_V7`), its price is part of the research floor
(`armyResearchFloorV7`: the seat trains nothing that would leave it unable
to pay), and a war does not hold it (`armyWarHoldsResearchV7`). In the
first diagnostic match an Undead seat bought the root in round 3, trained
Skeletons with the Coins of four turns, and had its first Zombie in round 9. With the rule: the root in round 3, Fortification in round 7, the first
Zombie in round 8.

**The root alone is not a population technology.** `armyEconomyFirstV7`
and `armyWarGrowthDueV7` ask whether a seat owns a technology that builds
something that adds population. The Workshop is such a building and is now
at the root, so every seat with the root read as having its economy; both
skip `BUILD_WORKSHOP`.

**A seat that keeps Coins for a due technology builds no Field Defense**
(`armyFieldDefenseHeldV7`, `ARMY_FIELD_DEFENSE_COINS_V7`). Human, Undead,
and Goblin seats own Field Defense as soon as they own their defender. A
Field Defense is not offered to the policy while the research floor is
above zero, or while paying its 3 Coins would leave the seat short of a
technology the war clock says is due. An Undead seat under pressure spent
its technology Coins on Field Defenses.

**The Workshop.** Nothing was added. A seat with the root builds a
Workshop beside a Farm, a Lumber Camp, or a Mine through the same growth
scoring as before; the root alone builds none until one of those stands.

**The garrison.** Nothing was added. The purchase shares count only the
roles a city is offered, so a seat without Fortification garrisons with
its basic line unit.

**Nesting and Force Fields.** The rules that research Nesting once an
Ankylosaurus is fielded and Force Fields once a Shield Projector is now
find the technology owned, since the unit is trained with it. They still
apply to a seat that fields one without it. In the older research value
(`researchValue`) Nesting can now be the next role technology; its own
priority, where higher (a crowded city), stands.

**A seat outside the army policy** (`defenderLastStepResearchV7`,
`DEFENDER_RESEARCH_PRIORITY_V7` = 1,165). The army policy applies only
when every seat of the match is Human, Undead, Goblin, Martian, or
Dinosaur. In any other match a seat researched toward its defender at
1,062 (the early plan of the Ice Folk, Dwarf, Candy, and older Martian
policies) or 1,060 (the next role), below its units (1,080) and below
every economic technology (1,160). With the defender at the root that
bought it early, because the root is cheap. In the fourth diagnostic match
(Ice Folk, Dwarves, Candy, Martians, 25 rounds) every seat bought the root
by round 13, then Farming, Administration, or Engineering, and none bought
Fortification. Now, for such a seat, the defender's technology has
priority 1,165 once every technology before it is owned: it is bought
when the Coins are there, ahead of an economic technology and behind the
signature research (1,170). The seat does not save for it. The early plans
of the Ice Folk, Dwarf, and Candy policies name the root and then the
faction's Fortification (`iceFolkResearchV7`, `dwarfResearchV7`,
`candyResearchV7`); a Dwarf seat used to research Dig In only under
threat.

**The opening** (`src/ai/v7-opening.ts`) is unchanged: the root is still
valued by the Mountains and the hostile units and cities near the capital.

**Not measured.** Four diagnostic matches looked for stalls and errors
only (none). The last rule above was added after the fourth and is covered
by a unit test, not by a match.

## The Undead hand pass at `7r55` (`pulp_wars-w49.20`)

[The Undead hand pass](../product/RULESET_7_TUNING_UNDEAD.md#14-the-hand-pass-at-7r55)
changed no rule (the identity stays `pulp-wars-poc-7r55`) and one thing in
the policy of an Undead seat.

**An Undead seat does not step a unit onto a hostile center that the
shooters in its sight kill it on** (`armyUndeadShootersOverV7`, read by
`armyCenterDeadlyV7`). In a hand-played game an Undead seat stepped a
Zombie with 10 HP onto the player's emptied center in the reach of two
Marksmen, a Fighter, and a Raider (23 damage by the seat's own estimate),
and then three more units on the following turns. The rule of the
correction pass of `pulp_wars-w49.11` ("nor does a unit step onto a hostile
center under a battery that kills it there before it can capture") did not
hold it: its battery is the hostile siege units that cover the center, and
the player's Catapults stood on tiles the seat had not explored.

For a seat whose faction is Undead, when no hostile siege unit covers the
center, the battery is the hostile units of the `RANGED` class with an
attack whose range (two tiles or more) reaches the center. The rest of
`armyCenterDeadlyV7` is unchanged, so the step is declined when all of
these hold:

- a siege unit, or for an Undead seat a ranged unit, covers the center;
- `visibleImmediateDamage` for the unit on the center reaches its HP (every
  visible enemy counts, also the ones that fight hand to hand);
- an own fighting unit stands within `ARMY_BATTERY_REACH_V7` tiles of a
  unit of that battery.

The two places that read the rule are the Move onto a hostile center and
the hand-to-hand kill of a garrison that would advance the attacker onto
it. `armyBatteryOverV7` and the battery's hunt (`armyBatteryTargetV7`) are
unchanged: only siege units are hunted, and a Marksman is reached by the
ordinary attack rules. A unit that lives through the enemy's turn by the
seat's estimate still steps on, so an enemy the seat cannot see still
catches it (in the same game a full Zombie stepped on the next turn with
17 damage in sight and died to three unseen Catapults).

It is an Undead seat's rule and not every army seat's because its reasons
are the faction's: a unit that shoots is never Bitten by the Zombie it
kills, an Undead unit recovers only in its own land, and a Zombie does not
strike on arrival. The other seats keep tuning 8's rule that more units
walk at an empty center under the enemy's shooters. It reads the viewer's
`PlayerViewV7` and the public damage estimate only.

The research order was looked at and left: the Wight after the Necromancer.
So was the seat's opening, which is slow against another AI (two
Skeletons and two or three Zombies trained in ten rounds in two diagnostic
matches) and is the open item of the Undead pass, not one mistake.

## The Goblin hand pass at `7r55` (`pulp_wars-w49.19`)

[The Goblin hand pass](../product/RULESET_7_TUNING_GOBLIN.md#13-the-hand-pass-at-7r55)
changed no rule (the identity stays `pulp-wars-poc-7r55`) and one thing in
the policy of a Goblin seat.

**A unit that can step back and kill with its attack does not blow itself
up for that kill** (`goblinStepBackKillV7`, called from the Kaboom score).
In a hand-played game a Bomb Chucker stood beside a Fighter with 3 HP,
which it cannot throw at from the next tile, and used Kaboom for the kill,
twice. The score allowed it: a unit the visible enemies would kill anyway
counts a third of its value. A step back and a bomb make the same kill and
keep the unit.

An army seat's Kaboom is now declined when all of the following hold:

- the blast would kill exactly one hostile unit and hit no other hostile
  unit;
- no attack of the unit on that hostile unit is offered from where it
  stands (a unit with such an attack is not the case: its kill already
  ranks above a Kaboom's);
- the unit has not moved, may attack after a Move, and has its primary
  action, and from an offered destination at its range the public
  projected damage reaches the target's HP;
- for a Bomb Chucker, the bomb's splash on own and allied units beside the
  target would be accepted (`armyBombSplashAcceptedV7`).

In practice that is a Bomb Chucker beside its victim: it is the Goblin
unit that cannot attack a neighbour. Every other Kaboom is scored as
before. The rule reads the viewer's `PlayerViewV7` and public previews
only. The Move to the firing tile already has the priority of the throw
(`armyEngagementsForV7`), so the unit steps back and throws.

The research order was looked at and left: the Ogre after the Warboss.

## The ninth unit (`pulp_wars-w49.17`)

**[The ninth unit](../product/RULESET_7_NINTH_UNIT.md)**
(`pulp-wars-poc-7r55`) gave every faction a heavy line unit at Metallurgy
(the role `SWORDSMAN`) and moved the Triceratops, the Mammoth, and the
Steam Tank into that role, with the Stegosaurus, the Walrus, and the
Whirligig in the roles they left. The policy got a first pass so that
nothing breaks. It was not tuned, no game was played by hand, and no
diagnostic match was run; each faction's playtest is where it is judged.

**Research (the five army seats, `ARMY_RESEARCH_ROLES_V7`).**

| Seat     | Order of roles                                                                     | What changed                                                                                                  |
| -------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Human    | Marksman, Guard, Champion, Catapult, Knight, Captain                               | the same order; the Champion's chain is Drill, Engineering, Metallurgy (it ended at Engineering)              |
| Undead   | Zombie, Banshee, Lich, Necromancer, **Wight**, Vampire                             | the Wight after the Necromancer                                                                               |
| Goblin   | Bomb Chucker, Wolf Rider, Orc Brute, Rocket Cart, Warboss, **Ogre**, Scrap Buggy   | the Ogre after the Warboss                                                                                    |
| Martian  | Shield Projector, Ray Gunner, **Shock Trooper**, Tripod, Brain, Saucer, Mothership | the Shock Trooper after the Ray Gunner (the design wanted it only against a melee enemy; it is unconditional) |
| Dinosaur | Ankylosaurus, Triceratops, Raptor, Spitter, **Stegosaurus**, Shaman, T-Rex         | the Triceratops second as before, now by Drill, Engineering, Metallurgy; the Stegosaurus after the Spitter    |

The rules that named the Triceratops by its role follow it
(`ARMY_DINOSAUR_CHARGER_ROLE_V7` is `SWORDSMAN`): Nesting once an
Ankylosaurus is fielded, Wallbreaker with two Triceratops, and the slot
technologies when no city has room for a unit of two slots. A seat that
owns every unit technology of its order goes on to the late technologies
as before (`ARMY_LATE_RESEARCH_V7`); Metallurgy is one of the four, so a
seat that has its heavy has three left.

**Purchases (the five army seats).** The heavy is a `LINE` unit: it is the
dearer unit of the line share and is bought when the line is short and the
Coins reach, as the Human Swordsman was. The Dinosaur shares changed with
the labels, because the Triceratops no longer has the siege share: line
40% (Cavemen and Triceratops), defenders 25%, ranged 15%, siege 10% (the
Stegosaurus), breakthrough 10%; against fragile enemies 30 / 20 / 15 / 10 /
25 (`ARMY_SHARES_V7`). `armyShareClassV7` now equals `armyClassV7` for
every role.

**The older policy (Dwarf, Ice Folk, Candy seats).** Each researches
toward its heavy with its other tier-3 units, the shortest chain first
(the Dinosaur signature roles of a seat that plays no army rules are the
Triceratops, now `SWORDSMAN`, and the T-Rex), counts the heavy as a front
unit, and gives the first one the first-of-role value. The Ice Folk seat's
Mammoth rules (the share, the Sweep step) follow the Mammoth to its new
role; a Walrus is wanted at one for three other front units
(`FRONT_UNITS_PER_MUSK_OX_V7`) and as a body for a threatened center. A
Dwarf seat still builds Steam Tanks (at Metallurgy) and builds Whirligigs
(at Chivalry).

**Use rules (`src/ai/v7-ninth-unit.ts`, a small positional value added to
a Move's score; public view only).**

- **Ogre** (`heavyweightMoveValueV7`): +6 for each visible hostile land
  unit next to the destination that another own land unit stands within
  two tiles of, two at most, so the Ogre stands where its Heavyweight
  counts.
- **Shock Trooper** (`shockScreenMoveValueV7`): while its Shield holds, +5
  for each own land unit next to the destination that is farther from the
  nearest visible hostile land unit than the destination is, two at most
  (the Trooper stands between it and the enemy).
- **Whirligig** (`threeHammersMoveValueV7`): +8 for each weak hostile land
  unit next to the destination beyond the first, up to its three attacks
  (weak: 8 HP or less, or a ranged, siege, or support unit), and −4 for
  each healthy hostile melee unit there (it strikes back), so it goes
  where two or three weak units stand around one tile. (Since
  `pulp_wars-w49.33` and `pulp_wars-befg` it is `whirlMoveValueV7`: +8 for
  each hostile land unit round the tile beyond the first, −12 for each own
  or allied unit there; another own land unit pays −10 to end next to an
  own Whirligig with a hostile land unit within 4. Its attack, a Whirl
  that hits friend and foe, is scored on the whole hit set by
  `whirlAttackScoreV7`, and friendly fire needs two kills worth twice the
  own loss in Coins: [current rules section 22.15](../product/RULESET_7_CURRENT.md#2215-the-whirligig-whirl).)
- **A Wight's marked Grave** (`wightGraveMoveValueV7`): +12 for a Move
  that ends on a hostile seat's marked Grave it knows of (since `7r156`
  only an Undead seat knows any; the Wight then stays down),
  and −12 for one that ends on the seat's own. An Undead seat does not
  Raise or Devour its own Wight's marked Grave while no visible hostile
  land unit is within two tiles of it (`ownWightGraveHeldV7`).
- **Stegosaurus:** the existing siege rules (it stays behind the line and
  never attacks after moving). **Walrus, Jawbreaker, Champion:** the
  generic defender and line rules.

**Not built.** "Shoot the Shield off before going in" for the enemies of
a Shock Trooper; a Jawbreaker garrison against Tractor Beams and Charge!;
a plan for which unit a Stegosaurus cracks first; any weighing of Rise
Again when choosing between a melee and a ranged kill.

**Pins that moved.** The retained late public view's decision hash (the
command and the candidate count are unchanged), the parity matches of
`tests/unit/ruleset-v7-curiosities.test.ts` on Pangea, Continents, and
Lakes, the Goblin breakthrough lab's bounded run (the capital falls in
round 6, was 7), and the seeds of five tests that need a Lich to plague or
splash or a Brain to take a unit in ordinary play.

## The reward ladder rework (`pulp_wars-zypi`)

[The reward ladder rework](../product/RULESET_7_CURRENT.md#48-city-rewards)
changed the city level rewards of every faction: level 2 Stockpile or
Militia, level 3 Scouts (with the faction's fast unit) or Walls, level 4
Population Boom or the Economic Miracle (+1 income Coin a turn), and
every level from 5 the giant or the Treasury (10 Coins), with no
once-per-city limit. The policy was kept legal and plain, not tuned;
`preferredReward` (`src/ai/v7.ts`) reads the offered commands, so it never
picks a reward the engine does not offer:

- **Level 2:** the Militia when the city is threatened or the seat is
  short of units (fewer than two for each city, or an Undead, Martian,
  Dinosaur, Ice Folk, or Dwarf army seat short of capturers,
  `armyUndeadShortOfUnitsV7`), otherwise the Stockpile.
- **Level 3:** Walls for a threatened city, otherwise Scouts and its free
  fast unit (the faction passes had found that unit worth more than the
  Coins when it was a level-2 reward).
- **Level 4:** the Economic Miracle, unless the Boom's +3 population takes
  the city to its next level at once. (Since `pulp_wars-kali.20` an army
  seat also takes the Boom where an enemy can be reached on foot.)
- **Level 5 and later:** the giant for a threatened city, or when the city
  has a free unit slot and the seat fields fewer giants than it owns
  cities; otherwise the Treasury. The command score values the Economic
  Miracle at 10 and the Treasury at its Coins.

What it does not do: weigh the Miracle against the turns left in the
match, plan a level-5 giant, or count a giant offered at a later level.
Those are tuning, left for a later pass.

## The economy rejig (`pulp_wars-w49.16`)

**[The economy rejig](../product/RULESET_7_ECONOMY_REJIG.md)**
(`pulp-wars-poc-7r54`) changed shared rules for every faction: mills count
their owner's contributors across cities, a Monument gives 3 population,
research is priced by the cities owned (5 / 7 / 9 plus 1 / 2 / 3 Coins
for each city beyond the first; the bases are 5 / 6 / 7 since
`pulp-wars-poc-7r81`, `pulp_wars-w49.40`, which the policy reads from the
public technology tree), the achievements are harder and need no
technology, and every city offers its faction's giant once from level 6
(replaced by the reward ladder rework, `pulp_wars-zypi`, below).
The policy was kept working and not improved.

**What changed in the policy.** One rule, in `preferredReward`
(`src/ai/v7.ts`): at a reward that offers the giant (level 6 or later at
`7r54`) the seat **takes the giant
whenever it is offered** and it has fewer giants than cities. Before, it
took the reward unit only for a threatened city or with 12 Coins, and
otherwise a Barracks. The giant is now offered one level later and, to a
city that passes, again only at level 7, which few cities reach; a seat
that passed would rarely field one. At level 5 it takes a Barracks,
otherwise the Treasury, as it did wherever the reward unit was not
offered.

**What did not need to change.**

- **The research price.** The research target's cost
  (`armyResearchTargetV7`), a chain's cost (`totalResearchCost`), the
  naval plan's reserve, and the opening choice all read
  `queryTechnologyTreeV7`, so they are the price the engine charges with
  the seat's cities. No number of the policy states a price.
- **The clock** (`armyResearchClockDueV7`): one technology is due for
  every `R` rounds played, `R` being 3, or 2 for a rich seat, or for a
  poor seat the turns its income needs to pay the price plus one. The
  price in that sum now grows with the seat's cities and so does its
  income, so the arithmetic holds; what moves is the result. A seat with
  one city pays the base price whatever it owns, so `R` stays 3 and it
  researches faster than before (an engaged one-city seat with 40 Coins
  buys four technologies in a turn where it bought two). A seat with
  several poor cities pays more: three cities, 4 Coins a turn, and
  Marksmanship at 11 (9 before) give `R` = 4 and the technology one turn
  later.
- **The floor** (`armyResearchFloorV7`): the price less one turn's
  income, from the same tree.
- **Mills.** Buildings are scored from `previewEconomicV7`, which counts
  the shared contributors. The policy does not look for border tiles.
- **Monuments.** It builds one when one is offered, as before; it does
  not plan for an achievement.

**What was seen in the pinned positions and matches** (no balance claim;
`tests/unit` holds the pins).

| Position or match                                                           | Before                                         | Now                                                                                        |
| --------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------ |
| The retained late view (round 16, four cities, 12 Coins, five technologies) | Research Marksmanship (9 Coins), 27 candidates | Train a Swordsman, 26 candidates: Marksmanship costs 13 with four cities                   |
| `LAB_BREAKTHROUGH_GOBLIN`, the walled capital                               | falls in round 6                               | falls in round 7 (the attacker's next technology is dearer with its six cities)            |
| `r8d` (Undead, three cities, the enemy at its border, 5 Coins)              | Marksmanship within three turns                | within four turns                                                                          |
| An Undead opening on Dry Land 14, seed 4, to round 18                       | seven technologies                             | five (Sawmilling and Administration fall outside the window)                               |
| The natural Continents match of the naval validator (four Human seats)      | a landed unit captures by command 914          | by command 1,267 (Shorecraft and Navigation cost more with the seats' cities)              |
| A chokepoint attacker with Explosives and 6 Coins                           | blasts the Mountain beside the gate            | buys Hunting first (5 Coins with one city); with 4 Coins it blasts, as the test now stages |

**What it does not do.**

- It does not hold back a capture, or research before one, to pay less
  for a technology.
- It does not place a mill on a border tile to share contributors, and it
  does not aim at Engineer (a mill at 7).
- It does not work toward Land Baron, Muster, or any other achievement.
- It does not save a giant choice for a moment when the giant is
  useful: it takes it at once, also in a quiet city far from the front.
- A wide seat researches more slowly than before. In the pinned matches
  this showed as fewer technologies by round 18 and a later first
  landing; the clock was not retuned.

**Tests.** `tests/unit/ruleset-v7-economy-rejig.test.ts` ("the Normal AI
under the rejig"): the giant is taken with no Coins and no threat by a
Human, Goblin, Undead, and Martian seat; Barracks at level 5; the research
target's cost equals the tree's price at one, three, and five cities.

## The Dinosaur pass (`pulp_wars-w49.15`)

**[The Dinosaur faction pass](../product/RULESET_7_TUNING_DINOSAUR.md#8-the-normal-ai)**
(`pulp-wars-poc-7r53`) put the second tile of a Triceratops's run-up
behind Wallbreaker, gave the Caveman Pack Hunt, a Dinosaur Survey a
Raptor, and a Dinosaur Market its dinosaurs. It also made `DINOSAUR` an
army faction (`ARMY_PLAY_FACTIONS_V7` in `src/ai/v7-army.ts`): in a match
whose every seat is Human, Goblin, Undead, Martian, or Dinosaur, every
seat plays the army rules. Before, a Dinosaur seat at the table switched
them off for everyone. In a match with an Ice Folk, Dwarf, or Candy seat
a Dinosaur seat plays the policy of
[revision 19](#revision-19-dinosaur-play-pulp_wars-c875) as before.
Every rule below is a Dinosaur army seat's; no rule of another faction's
seat changed.

- **Research order** (`ARMY_RESEARCH_ROLES_V7.DINOSAUR`): Ankylosaurus,
  Triceratops, Raptor, Spitter, Shaman, T-Rex: Drill, Hunting, Forestry,
  Sawmilling, Scouting, Marksmanship, Administration, Planning, Raiding,
  Chivalry from a Gathering opener. One economy technology its land can
  use comes after Drill (`armyOpeningSeatV7`). Nesting (Fortification) is
  inserted before the Triceratops's technologies once the seat fields
  `ARMY_NESTING_DEFENDERS_V7` (1) Ankylosaurus, Wallbreaker (Explosives)
  before the T-Rex's once it fields `ARMY_WALLBREAKER_CHARGERS_V7` (2)
  Triceratops, and Planning before the T-Rex's once Administration is
  owned. The signature research of the older policy (toward the
  Triceratops or the T-Rex with two cities) is not consulted by an army seat.
- **A crowded seat** (`armyDinosaurCrowdedV7`:
  `ARMY_DINOSAUR_CROWDED_UNITS_V7` (4) or more units and Eggs, and no
  city with `ARMY_DINOSAUR_CROWDED_FREE_SLOTS_V7` (2) free slots)
  researches Nesting as a growth target, and Planning (through
  Administration) once it owns the Triceratops's technology. A war does
  not hold a crowded seat's slot technology (`armyWarHoldsResearchV7`).
- **Research with the Coins left over.** A war does not hold a Dinosaur
  seat's research target when the seat's Coins less its price still pay
  for the dearest `TRAIN` or `LAY_EGG` on offer. The research then has
  `ARMY_UNDUE_RESEARCH_PRIORITY_V7` (1130), after the turn's production
  (1215).
- **Production** (`armyProductionV7`: `TRAIN` or `LAY_EGG`). An Egg has
  the army training priority, the army role score
  (`armyRoleScoreV7`) plus the older `layEggAdjustmentV7` and
  `dinosaurProductionAdjustmentV7`, the research floor, the dear-unit
  floor, and the rule against production onto a center under two
  shooters. `armyCountsV7` counts an own Egg as the unit inside.
- **Shares** (`ARMY_SHARES_V7.dinosaur`, line / defender / ranged / siege
  / breakthrough): 20 / 25 / 15 / 30 / 10; against two or more visible
  ranged, siege, or support units 15 / 20 / 15 / 25 / 25. One Raptor for
  every `ARMY_DINOSAUR_SKIRMISHER_PER_UNITS_V7` (4) units, at most
  `ARMY_DINOSAUR_SKIRMISHER_MAXIMUM_V7` (3).
- **The Triceratops's two classes.** `armyShareClassV7` is the class a
  unit's share is counted in (its registered tactical role: `SIEGE` for
  the Triceratops); `armyClassV7` is the class it fights as (`LINE` for a
  `LINEBREAKER`). They are equal for every other unit of the five army
  factions. The cost a siege unit has at a threatened center
  (`-200`) applies only to a unit that also fights as siege, so not to
  the Triceratops; the T-Rex has `ARMY_FRONT_BREAKTHROUGH_COST_V7` there.
- **The Coins for a dear unit** (`armyDearUnitFloorV7`): for the
  Triceratops, then the T-Rex, when a city has the slots for one.
- **The opening.** Villages first; at level 2 the seat takes `SURVEY`
  (Scouts, a free Raptor) whatever its Coins (`preferredReward`).
- **The garrison** (`armyVacatesCenterV7`) stays on a center whose city's
  preferred action this turn is `LAY_EGG` (the Egg is laid beside it);
  otherwise it steps aside like any army seat's so that the city trains.
- **Weak links** (`armyWeakLinkV7`): a Dinosaur unit whose maximum HP is
  below `ARMY_DINOSAUR_STURDY_V7` (15) at any HP: the Caveman, the
  Raptor, the Spitter, the Shaman (a Big Raptor is not). An
  Ankylosaurus's Move beside such units has `ARMY_ESCORT_VALUE_V7` a
  unit (`armyEscortValueV7`).
- **The run-up** (`runUpTilesForPolicyV7` in `src/ai/v7-dinosaur.ts`):
  the viewer's research for its own Triceratops, two tiles for a hostile
  one (research is private). Wallbreaker's research value adds
  `WALLBREAKER_CHARGER_VALUE_V7` (6) for each own Triceratops.
- **Kept from revision 19:** the nest tile, guarding and hatching Eggs,
  abandoning an Egg, growth values, the grown unit's retreat, the
  Triceratops's run-up Move, and every rule of the other seats against
  Dinosaurs.

Two diagnostic matches, each read twice
([the pass, section 8.1](../product/RULESET_7_TUNING_DINOSAUR.md#81-two-diagnostic-matches)):
the seat researches toward its units, takes villages, lays every unit,
and loses no Egg; it still holds fewer cities than the Human seat, lays
more Ankylosauruses than its share in small cities, and banks Coins at
its unit limit.

### The correction after three hand-played games

[Section 13 of the pass](../product/RULESET_7_TUNING_DINOSAUR.md#13-the-correction-after-three-hand-played-games)
has the evidence (a Human player met thirteen Ankylosauruses that made
three kills, laid by a seat with 0 to 2 Coins on 24 of 30 turns). The
rules changed with it (Nesting takes no turn off the hatch, a Shaman
heals a dinosaur 4, Pack Hunt against a hunted unit), and so did the
policy. A Dinosaur army seat:

- **caps its Ankylosauruses** (`armyDinosaurDefenderCappedV7`): at least
  one, then no more than `ceil((units + 1) / 3)` and never as many as the
  other units of the army. A capped Ankylosaurus has
  `ARMY_DINOSAUR_DEFENDER_CAP_COST_V7` (600) off its training score and is
  filtered out of the city's production (`armyDinosaurDefenderHeldV7`, in
  `preferredSharedCityActionV7` and the candidate filter), so a garrison
  steps aside and the city trains a Caveman; beyond
  `ARMY_DINOSAUR_DEFENDER_MAXIMUM_V7` (7) it is also held while growth is
  on offer or the research target is a growth technology;
- **makes no attack with an Ankylosaurus** that takes back more than it
  deals and does not kill (`dinosaurAttackRejectedV7`; the usual excuses:
  saving a city, opening a kill);
- **keeps its garrison** (`armyDinosaurKeepsCenterV7`): with a hostile
  land unit of Move 2 or more, or with Overrun, within
  `ARMY_DINOSAUR_CENTER_FAST_RADIUS_V7` (4) of an own center, the unit on
  it makes no Move but the step aside of `armyVacatesCenterV7` and no
  attack that advances, and an Ankylosaurus on or beside it makes no Move
  to a tile farther than one from it;
- **holds a Triceratops** (`armyChargeHeldV7`): no Move into contact
  unless a target there is supported (`armyChargeSupportedV7`: another
  own Triceratops or T-Rex within `ARMY_DINOSAUR_CHARGER_REACH_V7` (3) of
  it, or two tiles when it has attacked; `ARMY_DINOSAUR_PACK_CAVEMEN_V7`
  (2) Cavemen within `ARMY_DINOSAUR_PACK_REACH_V7` (2); the target within
  `ARMY_DINOSAUR_DEFENCE_RADIUS_V7` (2) of an own center; or no other
  hostile land unit within `ARMY_DINOSAUR_ALONE_RADIUS_V7` (2) of it). A
  Triceratops already in contact is not held, and its attacks are not
  filtered;
- **researches Wallbreaker** at the first role of its order after the
  Triceratops (it was at the T-Rex, the last) once it fields
  `ARMY_WALLBREAKER_CHARGERS_V7` (2); `armyWallbreakerDueV7` then keeps a
  war from holding it and makes `armyResearchFloorV7` keep its price;
- **lays an Egg of two or more turns** only on a nest tile no visible
  hostile attacker reaches in those turns (`move × turns + range`), or
  one with an own land unit on a neighbouring tile (`eggReached` in
  `preferredSharedCityActionV7`);
- **counts Pack Hunt** in its projected damage (`packHuntForPolicyV7`): an
  own Caveman's as the board is (a dinosaur beside the target, or the
  target in `huntedThisTurn`), a hostile Caveman's when a visible
  dinosaur of its owner stands within `PACK_HUNT_ASSUMED_RADIUS_V7` (3)
  of the target.

Two diagnostic matches, each run once before the cap became a filter and
before Wallbreaker's exemption from the hold
([the pass, section 13.10](../product/RULESET_7_TUNING_DINOSAUR.md#1310-two-diagnostic-matches)):
in the generated game the seat still fielded about half Ankylosauruses
(its held cities could lay nothing else), and in the lab it kept
Wallbreaker as its target for six rounds of war with five Triceratops.
Both are fixed with constructed tests; no match was run after them.

## The Martian pass (`pulp_wars-w49.14`)

**[The Martian faction pass](../product/RULESET_7_TUNING_MARTIAN.md#8-the-normal-ai)**
(`pulp-wars-poc-7r52`) put the Force Field behind Force Fields, made the
Martian Fieldcraft Heat Sinks, and gave a Martian Survey a Saucer. It also
made `MARTIAN` an army faction (`ARMY_PLAY_FACTIONS_V7` in
`src/ai/v7-army.ts`): in a match whose every seat is Human, Goblin,
Undead, or Martian, every seat plays the army rules. Before, a Martian
seat at the table switched them off for everyone. In a match with a
Dinosaur, Ice Folk, Dwarf, or Candy seat a Martian seat plays the policy
of [Martian play](#martian-play-pulp_wars-t6s3) and
[Martian mobility play](#martian-mobility-play-pulp_wars-1wy4) as before.
Every rule below is a Martian army seat's.

- **Research order** (`ARMY_RESEARCH_ROLES_V7.MARTIAN`): Shield Projector,
  Ray Gunner, Tripod, Brain, Saucer, Mothership: Drill, Hunting,
  Marksmanship, Forestry, Sawmilling, Administration, Scouting, Raiding,
  Chivalry from a Gathering opener. Force Fields is inserted before the
  Tripod's technologies once the seat fields
  `ARMY_FORCE_FIELDS_PROJECTORS_V7` (1) Projector, and Heat Sinks
  (Fieldcraft) before the Mothership's once it fields
  `ARMY_HEAT_SINKS_RAY_GUNNERS_V7` (2) Ray Gunners. `martianResearchV7`
  (the older order) is not consulted by an army seat.
- **Shares** (`ARMY_SHARES_V7.martian`, line / defender / ranged / siege /
  breakthrough): 40 / 15 / 15 / 20 / 10; against two or more visible
  ranged, siege, or support units 35 / 15 / 15 / 25 / 10. One Saucer for
  every `ARMY_MARTIAN_SKIRMISHER_PER_UNITS_V7` (6) units, at most
  `ARMY_MARTIAN_SKIRMISHER_MAXIMUM_V7` (2).
- **The Coins for a dear unit** (`armyDearUnitFloorV7`): for the Tripod,
  then the Mothership, as for the Undead seat's Lich and Vampire.
- **A threatened or frontier center** adds
  `ARMY_MARTIAN_FRONT_LINE_VALUE_V7` (200) to a Grunt's training score
  and `ARMY_MARTIAN_FRONT_DEFENDER_VALUE_V7` (100) to a Projector's (the
  other factions' defender has the 200): the Grunt is the body that
  shoots what walks up. A Mothership costs
  `ARMY_FRONT_BREAKTHROUGH_COST_V7` there, as a Goblin seat's Scrap Buggy
  does.
- **The opening** (`armyOpeningSeatV7`: an Undead or a Martian seat):
  villages first, one economy technology after the first unit of the
  order, and the best unit on a threatened center. The garrison bonus is
  not given to a machine (a Tripod or a Mothership has no Walls) or to a
  Projector beyond its share.
- **Step back** (`ARMY_STEP_BACK_PRIORITY_V7`, 1175): a shooter with a
  hand-to-hand unit beside it (the Grunt's and the Tripod's step back, a
  Cooling ray unit's) moves to two tiles before it shoots, above a
  committed attack from the next tile (1174) and below every kill (1180).
  The older rule had it at 904, which a committed assault outranked.
- **The Shield Projector** makes no attack that takes back more than it
  deals (`martianAttackRejectedV7`), and its Move beside own shielded
  units is worth `ARMY_ESCORT_VALUE_V7` a unit. The value of its cover
  for other units is counted only with Force Fields.
- **Weak links** (`armyWeakLinkV7`): a Martian unit whose HP and Shield
  maximum together are below `ARMY_MARTIAN_STURDY_V7` (15) is a weak link
  of a kill chain at any HP (a Knight kills it through its Shield and
  rides on), so the spacing rules of the army keep Grunts, Ray Gunners,
  Brains, Saucers, and Tripods from standing side by side in a chaining
  unit's reach. A Projector and a Mothership are not weak links.
- **The Saucer** does not approach, rally, or close in with the line
  (`fights` is false for it); it joins an engagement or a hunt only with
  its own kill; in the reach of visible enemies it flies to a tile where
  it takes less (`ARMY_CARRIER_KEEP_OUT_PRIORITY_V7`, 880: below an
  extraction at 890 and a shot on arrival at 906, above the delivery by
  route at 865), and its Recover there waits (300). Beam Down, the pulls,
  and the extraction are the rules of
  [Martian mobility play](#martian-mobility-play-pulp_wars-1wy4).

### The correction after three hand-played games

[Section 13 of the pass](../product/RULESET_7_TUNING_MARTIAN.md#13-the-correction-after-three-hand-played-games)
has the evidence. The rules changed with it (a whole Force Field holds
one attack, Psychic Command every second turn, Release), and so did the
policy.

A Martian army seat:

- researches Force Fields at the first unit of the order after its first
  Projector is fielded (`role === "MARKSMAN"` in `armyResearchTargetV7`;
  it was before the Tripod);
- keeps the Coins for the economy technology of its opening
  (`armyResearchFloorV7` also when the target is the technology of
  `armyEconomyFirstV7`: the price less one turn's income);
- trains a Shield Projector onto a contested center until one stands on
  or beside it, and then no Ray Gunner, Brain, or Tripod while a Grunt
  can be trained (`armyHelplessGarrisonV7`);
- steps a unit that a visible unit with Overrun kills in one attack out
  of that unit's reach at `ARMY_STEP_BACK_PRIORITY_V7`, and makes no Move
  of priority `ARMY_KNIGHT_SHY_MAXIMUM_V7` (1179) or lower into it except
  onto a village (`armyKnightShyV7`); a unit on an own center stays, and
  a full-HP unit whose Move ends beside an own Projector, with Force
  Fields, may enter;
- counts a unit a Force Field holds as no weak link (`armyWeakLinkV7`);
- flies a Saucer that has its action to a tile beside a free village no
  own capturer is within two tiles of
  (`ARMY_VILLAGE_FERRY_PRIORITY_V7`, 870), and beams a capturer that has
  not acted from on or beside an own center to a tile beside such a
  village at least `ARMY_VILLAGE_DELIVERY_GAIN_V7` (2) tiles nearer
  (`ARMY_VILLAGE_DELIVERY_PRIORITY_V7`, 1168, just below the step onto
  the village);
- extracts a unit by Beam Down only to a tile within three tiles of it,
  within two of another own land unit, or within two of an own center.

A Human army seat:

- is an economy seat (`armyEconomySeatV7`: the opening seats and the
  Human seat): villages first for `ARMY_VILLAGES_FIRST_ROUNDS_V7` rounds
  and one economy technology its land can use after the first unit of
  its order (the Marksman) and before the second;
- trains no role whose Defense is lower against ranged attacks (the
  Guard) while it can train another in that city, when at least
  `ARMY_RANGED_ENEMY_UNITS_V7` (3) hostile land units are visible and
  more than half of them attack from two tiles or more
  (`armyOpenToRangedUselessV7`, in the choice of the city's training).

A Human and a Martian army seat (`armyCorrectionSeatV7`; an Undead and a
Goblin seat keep the policy their own passes were played with):

- keep the Coins for the economy technology of their opening (above);
- pressed, still buy the construction that adds population in a city
  with no hostile unit within `ARMY_RESEARCH_FLOOR_GATES_V7` tiles of its
  center when the Coins left pay for the dearest training on offer, so
  that the growth never decides which unit is trained
  (`armyWarGrowthBuysV7`);
- walk a capturer within `ARMY_RETAKE_RADIUS_V7` of a hostile center no
  unit stands on toward it, where the visible enemies do not kill it and
  neither the battery nor the storm rule has a Move for the unit
  (`ARMY_EMPTY_CENTER_PRIORITY_V7`, 1160).

Every army seat:

- makes no routine Move (at most `ARMY_ROUTINE_MOVE_MAXIMUM_V7`; a hunt
  and a storm have their own rules) without an attack with a unit that
  has Overrun that ends in the enemy's reach, outside its own land, with
  no own unit beside the tile, and takes a village with such a unit only
  where no visible enemy can hit it.

Two diagnostic matches of the first version, each run twice (the second
after the rules the first asked for), and the two of the correction (also
run twice, the second time on the final tree) are in
sections [8.1](../product/RULESET_7_TUNING_MARTIAN.md#81-two-diagnostic-matches)
and [13.8](../product/RULESET_7_TUNING_MARTIAN.md#138-two-diagnostic-matches)
of the pass.
Tests: `tests/unit/ruleset-v7-martian-pass.test.ts`; the older Martian AI
tests that fix a rule an army seat no longer follows run against a
Dinosaur seat.

## The Undead pass (`pulp_wars-w49.13`)

**[The Undead faction pass](../product/RULESET_7_TUNING_UNDEAD.md#8-the-normal-ai)**
(`pulp-wars-poc-7r51`) changed three Undead unit rules: the Skeleton has
Bones (Defense 3 against an attack from two or more tiles), the Vampire
has Escape, and the Abomination has Infect. What the policy does with the
roster, in `src/ai/v7-army.ts` and `src/ai/v7.ts`. Every rule below is an
Undead seat's (or an Undead unit's); a seat of another faction decides as
before.

- **Research order** (`ARMY_RESEARCH_ROLES_V7.UNDEAD`): Zombie, Banshee,
  Lich, Necromancer, Vampire (the Lich was fourth, behind the Necromancer):
  Drill, Hunting, Marksmanship, Forestry, Sawmilling, Administration,
  Scouting, Raiding, Chivalry from a Gathering opener.
- **Shares** (`ARMY_SHARES_V7.undead`, line / defender / ranged / siege /
  breakthrough): 25 / 25 / 20 / 20 / 10 (20 / 30 / 20 / 15 / 15 before);
  against two or more visible ranged, siege, or support units 25 / 20 / 15
  / 20 / 20. One Ghoul for every `ARMY_UNDEAD_SKIRMISHER_PER_UNITS_V7` (5)
  units, at most `ARMY_UNDEAD_SKIRMISHER_MAXIMUM_V7` (2).
- **The Coins for a dear unit** (`armyDearUnitFloorV7`, a candidate
  filter on `TRAIN`). For the Lich, then the Vampire: the role is
  unlocked, its class is below its share, the army has
  `ARMY_DEAR_UNIT_ARMY_V7` (4) units, the Coins in hand do not pay for it,
  and the Coins in hand plus one turn's income do. Then a `TRAIN` that
  would leave less than the price less one turn's income is no candidate
  in a city that is neither threatened nor a frontier center. With a
  hostile unit within `ARMY_PRESSED_RADIUS_V7` of an own center the floor
  is 0. Before, every city spent the Coins of the turn on a 3-Coin unit
  and a seat with Sawmilling never held 8.
- **A Zombie advances together** (`armyZombieAloneV7`). In the committed
  advance of `armyMoveValueV7` a Zombie's Move into the reach of a visible
  enemy, outside its own land, needs an own land unit beside the end tile
  or an own unit that can strike on arrival within
  `ARMY_SUPPORT_RADIUS_V7`. The same test held a Zombie of a seat that had
  not committed (tuning 7).
- **A Zombie bites the dearest unit** (`armyAttackValueV7`): a new bite
  adds `ARMY_ZOMBIE_BITE_VALUE_V7` (4) a Coin of the target's price to the
  attack's strategic value, next to the 12 for cheap line infantry it
  converts. An own Zombie is a unit with Infect **and** Bite
  (`armyZombieV7`): the Abomination, which has Infect alone and attacks
  after a Move, is not one.
- **A Banshee steps up to a Wail** (`undeadMoveValueV7`): the Move to a
  tile from which its Wail hits two or more units (or kills) has the
  Wail's priority plus one when an own melee unit is nearer to the enemy
  than the tile (`armyScreenedV7`), also for a seat that has not
  committed and whatever reaches the tile. Before, an uncommitted Banshee
  took such a tile only where the visible enemies could not kill it.
- **A Vampire strikes and flies back.** `vampireAttackAcceptableV7` also
  accepts a strike that does not kill when a free open-land tile within
  the Vampire's Move leaves it alive after the enemy's turn
  (`vampireEscapeTileV7`, read from the projected view: a zone of control
  may still stop the flight short). After the strike the escape rule of
  the Human Raider (`raiderEscapeRetreatValueV7`, priority 1195) moves it
  to the strictly safer tile.
- **Holding a center** (`ARMY_CENTER_HOLDER_WORTH_V7`): a Defense that is
  higher only against shots (Bones) counts as the unit's own, so a Zombie
  beside a Skeleton is still the unit that steps onto an empty center.
- **A Guard open to ranged attacks** (`armyGuardExposedV7`) is a unit
  whose ranged Defense is below its own: a Skeleton is not held back by
  that rule.

Tests: `tests/unit/ruleset-v7-undead-pass.test.ts` ("the Normal AI's
army", "the Normal AI's units"). Two diagnostic matches are in
[the pass, section 8.2](../product/RULESET_7_TUNING_UNDEAD.md#82-two-diagnostic-matches);
what they left open (the Undead seat's economy in an opening against a
Human seat) is in its section 12.

### The correction after three hand-played games

[Section 13 of the pass](../product/RULESET_7_TUNING_UNDEAD.md#13-the-correction-after-three-hand-played-games)
has the evidence. The constants are in `src/ai/v7-army.ts`, the hooks in
`src/ai/v7.ts`. An **Undead seat's** rules (`armyUndeadSeatV7`: an army
seat whose own faction is Undead):

- **Villages first** (`armyVillagesFirstV7`, `armyVillagesFirstHoldsV7`).
  Through round `ARMY_VILLAGES_FIRST_ROUNDS_V7` (10), while the seat
  knows a free village within `ARMY_VILLAGES_FIRST_REACH_V7` (6) tiles of
  an own center with no hostile land unit within
  `ARMY_VILLAGES_FIRST_DANGER_V7` (2) of it:
  - a Move of a unit that captures and attacks (a Skeleton, a Zombie, a
    Ghoul) to a tile outside its own land where the visible enemies'
    projected damage is above 0 and above what it is where the unit
    stands is no candidate (a Move onto a free village keeps its own
    rule; the hit of a Monster that this turn's combined kill takes is
    not counted for the hunter's Move to its tile of the plan,
    `pulp_wars-737.18`);
  - an attack of such a unit that has already moved this turn, on a unit
    outside the seat's land, that does not kill, is no candidate;
  - the campaign plan (`CampaignArmyFactsV7.villagesFirst`) counts a
    hostile unit as an invader only on the seat's own land, so no unit is
    sent out against one that stands outside it and the free units scout
    and run the village errands.
- **Economy first** (`armyEconomyFirstV7`). While the seat can train the
  first unit of its order (the Zombie) and not the second (the Banshee)
  and owns no technology that builds population, `armyGrowthResearchV7`
  gives the growth technology its land can use, of Hunting, Farming, and
  Forestry only (Fruit, Game, a Farm, a Lumber Camp; never Engineering
  for Mines), by population per Coin of the research chain, a Lumber Camp
  counted `ARMY_ECONOMY_FORESTRY_WEIGHT_V7` (3) times because Forestry is
  also the first step to the Lich. Fruit or Game left to take with a
  technology it owns does not count as growth on offer here. That
  technology has `ARMY_DUE_RESEARCH_PRIORITY_V7`, above training, also
  while the seat expands or is at war, unless a hostile land unit stands
  at the gates of an own city (`armyEconomyResearchV7`,
  `armyAtTheGatesV7`).
- **Pestilence.** With `ARMY_PESTILENCE_LICHES_V7` (2) Liches on the
  board the research order goes to Explosives (by way of Fortification)
  before the Vampire's chain.
- **The garrison swap** (`armySwapsOutV7`, `ARMY_SWAP_PRIORITY_V7` 1251).
  A unit that cannot attack a neighbour (no attack of its own, or a
  minimum range of 2: a Banshee, a Lich) on an own center with a hostile
  land unit within `ARMY_GARRISON_RADIUS_V7` steps off to a tile beside
  the center when an own unit beside the center that can attack a
  neighbour and can still move is the better garrison
  (`armyDefenderWorthV7`). It takes the tile that keeps its Wail, then
  the safest. The step onto the threatened center (1250) then prefers
  the best garrison. `armyDefenderWorthV7` counts a Defense that is
  higher only against shots (Bones) as the unit's own, for every seat.
- **No helpless garrison** (`armyHelplessGarrisonV7`): for an Undead
  seat a role with no attack of its own (the Banshee) is not trained
  onto a contested center while a role that can attack a neighbour is on
  offer there (it was so for a role with a minimum range of 2).
- **Walls** (`preferredReward`): a threatened Undead city takes Walls at
  level 3 (other seats take the Militia unit there).
- **A Banshee walks up** (`undeadMoveValueV7`,
  `ARMY_BANSHEE_APPROACH_PRIORITY_V7` 716): one that belongs to no
  assault (`armyModeV7` `NONE`), with the nearest hostile land unit four
  to `ARMY_BANSHEE_APPROACH_RADIUS_V7` (6) tiles away, moves toward it,
  to a tile no visible enemy reaches or one behind an own melee unit
  where it survives.
- **A Zombie moves with company** (`armyZombieAloneV7`, now also a
  candidate filter). A Zombie's Move that raises the projected damage on
  it, or puts more hostile land units beside it, is no candidate unless
  an own land unit that fights hand to hand (not a support unit, not the
  garrison of a center) stands beside the destination, or one that can
  attack after moving and has not moved yet stands within
  `ARMY_SUPPORT_RADIUS_V7` of it. It applies in the seat's own land too;
  not to a Move onto an own center or onto a free village.

**Every army seat but an Undead one**, in a match with an Undead seat:

- **The shots first** (`armyShootsBiterFirstV7`): an attack from the next
  tile on a full-HP unit with Bite is no candidate while an own unit two
  or more tiles from the target still has an attack on it on offer.
- **The cure** (`armyCureDueV7`): the seat has a Bitten unit, its own
  Captain-role unit has Tend Wounded, and it has no unit that tends.
  Then the Captain's technology is the first research target, and a role
  that tends has `ARMY_CURE_TRAINING_VALUE_V7` (400) more in training.

Tests: `tests/unit/ruleset-v7-undead-pass.test.ts` ("the correction: ...").

## The Goblin pass (`pulp_wars-w49.12`)

**[The Goblin faction pass](../product/RULESET_7_TUNING_GOBLIN.md#8-the-normal-ai)**
(`pulp-wars-poc-7r50`) changed three Goblin unit rules: a Bomb Chucker's
bomb gets no Gang Up, the Orc Brute is Blast-proof, and a Scrap Buggy may
Kaboom after attacking (Crash). What the policy does with them, all in
`src/ai/v7-army.ts` and `src/ai/v7-goblin.ts`; nothing else of the policy
was touched, and a seat of another faction decides as before.

- **Research order** (`ARMY_RESEARCH_ROLES_V7.GOBLIN`): Bomb Chucker, Wolf
  Rider, Rocket Cart, **Warboss**, Scrap Buggy, Orc Brute (the Warboss was
  last and the Orc Brute fifth). From a Gathering opener: Hunting,
  Marksmanship, Scouting, Forestry, Sawmilling, Administration, Raiding,
  Chivalry, Drill. WAAAGH! is the only bonus a bomb still gets and adds to
  every Gang Up kill; the Rocket Cart is the one ranged unit with Gang Up.
- **Shares** (`ARMY_SHARES_V7.goblin`, line / defender / ranged / siege /
  breakthrough): 25 / 10 / 25 / 20 / 20 (30 / 10 / 30 / 15 / 15 before);
  against two or more visible ranged, siege, or support units 20 / 10 /
  25 / 20 / 25. With the dear-unit rule below (20 per Coin of price for a
  class the army is short of) a Goblin seat with 7 Coins and no siege unit
  trains a Rocket Cart.
- **Gang Up** is read from the engine: `gangUpForPolicyV7` returns 0 for a
  role whose mechanics say `gangUpLimit: 0`, and the helper Moves of the
  Gang Up ladders are scored from the combat preview, so no helper is sent
  beside a bomb's target for the bomb's sake.
- **Blast-proof**: `hypotheticalBlastV7` and `hostileKaboomExposureV7`
  leave a Blast-proof unit out, and the engine's Kaboom, chain, and splash
  previews already do. A Kaboom or a bomb beside an own Orc Brute carries
  no friendly-fire cost, and an Orc Brute does not shy from a clump a
  hostile Kaboom would hit.
- **Crash** has no rule of its own. The engine offers `KABOOM` to a Scrap
  Buggy that has attacked, and `kaboomScoreV7` scores it as it scores every
  Kaboom: an army seat's unit blows up only for a kill or on two or more
  enemies, the blast must be worth more than it costs (own losses at twice
  their value, and the Buggy itself, a third of it when visible enemies
  would kill it anyway), and a blast that kills two or hits three without
  hurting an own unit goes before an ordinary kill (1181). So a Buggy
  whose Ram has stopped among enemies crashes, and one that stands among
  its own units does not.

Tests: `tests/unit/ruleset-v7-goblin-pass.test.ts` ("the Normal AI").

### The correction after hand play

Three hand-played games
([the pass, section 1.2](../product/RULESET_7_TUNING_GOBLIN.md#12-the-correction-after-hand-play))
changed the list above and added rules. Where the two differ, this section
is current.

- **Research order:** Bomb Chucker, Wolf Rider, **Orc Brute**, Rocket Cart,
  Warboss, Scrap Buggy (Hunting, Marksmanship, Scouting, Drill, Forestry,
  Sawmilling, Administration, Raiding, Chivalry). The Humans': Marksman,
  Guard, **Swordsman**, Catapult, Knight, Captain (Hunting, Marksmanship,
  Drill, Engineering, Forestry, Sawmilling, Scouting, Raiding, Chivalry,
  Administration).
- **Shares** of a Goblin army: 20 / 20 / 20 / 25 / 15; against two or more
  visible ranged, siege, or support units 15 / 20 / 20 / 25 / 20.
- **Gang Up** is the smallest of the faction's maximum, the role's
  `gangUpLimit` (a Bomb Chucker 0, a Rocket Cart 1), and the helpers, in
  the engine and in `gangUpForPolicyV7`.
- **The weight of a unit in an assault** (`armyFieldStrengthV7`): a unit
  of a kind with Gang Up counts `ARMY_GANG_UP_STRENGTH_V7` (150) percent of
  `armyUnitStrengthV7`. A joined battle in which the seat has one and a
  half times the enemy's units near commits at
  `ARMY_COMMIT_JOINED_COUNT_WEIGHT_V7` (70) percent of the enemy's weight
  (100 without the numbers). Both hold for every army seat; only Goblin
  kinds have Gang Up.
- **The escort** (`armyEscortValueV7`, Goblin seats only): a
  defender-class unit's army Move is worth `ARMY_ESCORT_VALUE_V7` (6) more
  for each own ranged, siege, or support unit it would stand beside, at
  most `ARMY_ESCORT_MAXIMUM_V7` (2).
- **Scrap Buggies:** for a Goblin seat a breakthrough unit's training score
  on a threatened or frontier center is lower by
  `ARMY_FRONT_BREAKTHROUGH_COST_V7` (400). In `kaboomScoreV7` a unit that
  has attacked (a Crash), would be killed by visible enemies
  (`goblinDoomedAtV7`), hits at least one enemy, and kills no own or allied
  unit passes the army gate (a kill or two enemies) and is scored without
  its own price.
- **Bombs:** `armyEngagementsForV7` counts a throw that splashes own or
  allied units when `armyBombSplashAcceptedV7` accepts it: none of them
  dies, and the hit and splash on hostile units are worth at least twice
  the splash on them (`FRIENDLY_FIRE_TRADE_FACTOR_V7`). A Blast-proof unit
  is in no splash. Before, any own unit beside the target ruled the throw
  out as a reason to move.
- **The war clock** (`ARMY_WAR_RESEARCH_ROUNDS_V7`) stays 3. A clock of 2
  was tried for the Human seat that stopped researching and withdrawn (an
  Undead seat then bought no growth building in the pinned opening of
  tuning 7).

Tests: the same file ("the Goblin pass, correction: the Normal AI"), two of
them from recorded positions of the hand-played games
(`tests/fixtures/ruleset-v7-goblin-standing-army.json`,
`tests/fixtures/ruleset-v7-human-research-stall.json`).

## Army play (`pulp_wars-w49.4`)

**The Human tuning, round 5**
([round 5](../product/RULESET_7_TUNING_HUMAN.md#12-round-5)). In four
hand-played games the policy trained a unit every third turn, bought
economy technologies with enemies at its gates, walked its garrison off
walled centers, fed single units into pairs, and left its ranged units
where they had no shot. Army play is the answer: field an army and use it.
The numbers and the composition are in `src/ai/v7-army.ts`; the hooks are
in `src/ai/v7.ts` (`context.army`, `armyAlertV7`, `armyMoveValueV7`,
`armyHuntTargetsV7`, `armyResearchTargetV7`, `armyGarrisonHoldsV7`,
`armyVacatesCenterV7`).

**Who.** A Human, Undead, or Goblin seat in a match whose every seat is
one of those three (`ARMY_PLAY_FACTIONS_V7`). A match with any other
faction keeps that faction's pass and the older policy on both sides, so
no pin or test of the other five factions moved for this reason. It is off
while the seat's naval plan is active (it must cross water to reach
anyone) and while the opening growth harvest is due.

**Alert.** The seat is alert once an enemy city is known or a hostile land
unit is visible within 6 tiles of an own center
(`ARMY_ALERT_RADIUS_V7`). The rules below that say "while alert" are off
before that, so the opening (villages, the free technology, the first
harvests) is the campaign plan's as before.

| Rule                  | What the policy does                                                                                                                                                                                                                                                                                                                                | Priority                                                     |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Units first           | While alert, `TRAIN` in a city with a free slot ranks above a city level, every building, and every research. The savings plan (hold Coins for a technology or a level) is off for an army seat.                                                                                                                                                    | 1215 (`ARMY_TRAINING_PRIORITY_V7`)                           |
| Step aside            | The unit on an own center moves to a tile next to it when the city has a free slot, its action, and the Coins for the basic unit, so that the city trains in the same turn. A hostile unit near does not forbid it (the trained unit takes the center); it is exempt from the sole-defender rule.                                                   | 1216 (`ARMY_VACATE_PRIORITY_V7`)                             |
| Composition           | The role trained is the offered one whose class is furthest below its share (`ARMY_SHARES_V7`: line 35, defender 15, ranged 20, siege 15, breakthrough 15; with two or more visible hostile ranged, siege, or support units: 30, 10, 20, 15, 25), the dearer role first in a class; one skirmisher from 5 units; one support unit per 4, at most 2. | the training utility                                         |
| Research toward units | While alert and a fighting role of the tree is locked, the cheapest chain to one (support roles last, skirmishers never) is the research; any other research is not a candidate while that chain costs at most the Coins in hand plus 4 turns of income.                                                                                            | 1165 (`ARMY_RESEARCH_PRIORITY_V7`)                           |
| Combined kills        | The hunt of `pulp_wars-9s0.8` takes every visible hostile land unit as a target (wounded first, at most 12): the units that can hit it this turn, moving in first where they must, attack when together they kill it. Ranged hunters go first; a hit that would be lethal to the hunter is left out; a faction's own rejections are honoured.       | 1171 a hunter's Move, 1172 its hit; a direct kill stays 1180 |
| Engage                | A unit that may attack after moving moves to the tile from which its attack is a kill or deals clearly more than it takes (10 per HP dealt against 8 per HP taken).                                                                                                                                                                                 | 950 (`ARMY_ENGAGE_PRIORITY_V7`), above a chip attack (900)   |
| Firing position       | A siege unit with no shot moves to a tile from which it has one next turn, if the visible enemies cannot kill it there in between (so not inside the reach of an enemy siege unit that would).                                                                                                                                                      | 740                                                          |
| Approach              | A fighting unit at half HP or more with no errand walks toward the nearest visible hostile land unit within 5 tiles; a ranged unit stops at its range.                                                                                                                                                                                              | 720                                                          |
| Together              | A routine Move does not take a melee unit alone into the heavy reach of more enemies (within 3) than it has friends beside it (within 2), nor a ranged, siege, or support unit into lethal reach or into any reach without an own melee unit nearer to the enemy.                                                                                   | a filter                                                     |
| Garrison              | The unit on an own center makes no Move, and no attack that kills it or advances it off the center, while a hostile land unit is visible within 6 tiles, except the step aside and an action the tactical plan allows because another unit takes its place.                                                                                         | a filter                                                     |
| Chip attacks          | The strategic value of an attack that does not kill is scaled by the share of the target's HP it removes, so two units prefer the same target.                                                                                                                                                                                                      | 900                                                          |
| Disband               | A unit at half HP or more is never disbanded.                                                                                                                                                                                                                                                                                                       | a filter                                                     |

**The damage estimate** reads the Human Guard's Defense 1 against an
attack from two or more tiles (`roleDefense2AtDistanceV7`) with the
attacker's longest range, so a melee threat is not overrated. The
Swordsman is a `LINE` role in every role order; a faction without it never
counts it as a missing role.

**What it does not do.** It does not hire (until
`pulp_wars-kali.32`), does not blast as a weapon,
does not build a Field Defense in answer to ranged units, and does not
retreat a wounded unit to a Windmill. City attacks are the campaign
plan's, unchanged. Nothing reads hidden state, draws from the PRNG, or
depends on elapsed time.

**Tests.** `tests/unit/ruleset-v7-tuning-5.test.ts` holds one constructed
position for each rule above. The pins of recorded Human, Undead, and
Goblin matches and of the retained late view were recomputed; the late
view's decision is now the training of a Swordsman (21 candidates, 27
before), stated in `scripts/ruleset-v7-late-public-view-contract.ts`.

**The Human tuning, round 4** (`pulp_wars-w49.3`;
[round 4](../product/RULESET_7_TUNING_HUMAN.md#11-round-4)): the policy was
kept legal. It never uses `DRILL_UNIT`. At a level-5+ reward it takes the
reward unit under its old conditions when it is offered (now only in its
first capital, once), otherwise a Barracks, otherwise the Treasury
(superseded by [the economy rejig](#the-economy-rejig-pulp_wars-w4916): the
giant is every city's, from level 6, and is taken whenever offered; and
by [the reward ladder rework](#the-reward-ladder-rework-pulp_wars-zypi)); at
level 4 it still takes Boom (or the Treasury with four neutral tiles
around). Its threat estimate reads `ignoresZocStops`, so it knows a Human
Raider passes its screens. It was not taught that research is now priced by
the technologies owned: it researches as broadly as before and reaches its
tier-3 technologies later (of sixteen Undead mirror matches of 40 rounds
two trained a Vampire; of sixteen Undead against Human matches on Pangea
three trained a Lich).

**The Human tuning, round 3** (`pulp_wars-w49.3`;
[the Human tech tree, round 3](../product/RULESET_7_TUNING_HUMAN.md)): the
policy was kept legal and not taught the new tools. It never used `HIRE`
until `pulp_wars-kali.32`.
It uses `BLAST_MOUNTAIN` only as the economic action it was, on a Mountain
of its own territory whose blast (`previewBlastMountainV7`) hits no unit of
its own or of an ally. Its combat estimate gives its own units Forest cover
only with its Forestry, reads an enemy's cover where it stands from the
public Defense breakdown, and assumes the cover for an enemy on any other
Forest tile. It does not value Forestry for the cover.

## The assault, expansion, and discipline (`pulp_wars-w49.6`)

**The Human tuning, round 6**
([round 6](../product/RULESET_7_TUNING_HUMAN.md#13-round-6)). Three more
hand-played games on round 5 were bloody, but the policy still lost every
one: with 17 units against 5 behind a gate it walked up and did not
attack, it fed units in one at a time, an Undead seat never took a village
and lost in twelve rounds on one city, and neither the Goblin nor the Human
seat reached its siege or breakthrough unit. The user's bar for this round:
**with overwhelming numbers the AI must break through a prepared line.**
Everything here applies to the seats that play the army rules (a Human,
Undead, or Goblin seat in a match of only those three); the numbers are in
`src/ai/v7-army.ts`, the hooks in `src/ai/v7.ts` (`armyAssaultV7`,
`armyFocusV7`, `armyCommitAcceptsV7`, `armyMoveValueV7`,
`armyAttackValueV7`, `armyResearchTargetV7`, `armyPressedV7`), and
`inspectNormalArmyV7(view)` reports the facts of one decision (the mode of
every unit, the research target and whether it is due, the threat
distance) for tests and diagnostics.

### Positions and their modes

The visible hostile land units are grouped into **positions**: units within
2 tiles of each other, transitively. Every own fighting land unit that does
not stand on an own center belongs to the position whose nearest unit is
nearest to it, when that is within 9 tiles (**coming**); within 5 tiles it
has **arrived**. A unit weighs `4 x price + HP` (a Fighter 20, a Guard 29,
a Swordsman 35, a Catapult 42, a Knight 49, a Goblin 10); a hostile unit
behind Walls or on a Field Defense weighs half as much again, on a center
without Walls, in a Forest, or on a Mountain a quarter more.

| Mode       | When                                                                                                                                                                                                                                              | What the units of the position do                                                                                                                                                                                                                                                                          |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Commit** | the arrived units weigh 150% of the position; or 100% once the battle is joined (an own unit next to a unit of the position, and a unit of the position wounded); or the coming units weigh 150%, 60% of them have arrived, and those weigh 100%. | They close in together, attack as described below, are not held back by the reach they enter (a ranged, siege, or support unit still stays out of lethal reach), and make no routine Move that takes them farther from the position.                                                                       |
| **Stage**  | the coming units weigh 150% but too few have arrived.                                                                                                                                                                                             | The units coming walk up, from up to 9 tiles, and stop outside every visible enemy's reach. The units that have arrived wait there: no Move into reach except for a kill, no Move away. Nobody attacks piecemeal (the tuning-5 exchange rules still allow a kill or a clearly favourable attack on offer). |
| **None**   | otherwise (no clear superiority).                                                                                                                                                                                                                 | The rules of tuning 5: an acceptable exchange, a combined kill, nobody alone into heavy reach.                                                                                                                                                                                                             |

A single-file front (`src/ai/v7-chokepoint.ts`) keeps its own siege, and
these modes do not move its units. The weights still count there: when the
position of a garrison unit would be committed, the siege is in its
assault ([numbers at a gate](#numbers-at-a-gate)).

### What a committed unit attacks

A committed unit takes an exchange it would otherwise refuse (it deals
less than it takes) when **one** of these holds, and never an attack that
kills it without a kill, deals nothing, or that a faction rule rejects
(friendly bomb splash, a fed Zombie):

- **the battle is joined** (see the table);
- **the target is in this turn's focus**: the committed units that can hit
  it this turn (from where they stand, or after a Move for a unit that may
  attack after moving; each unit counted once, against the unit it can
  take the largest share of HP from) can together take half its HP;
- **the unit is lost anyway**: the visible enemies can kill it where it
  stands.

So six Fighters commit against a Guard on a Field Defense with a Marksman
behind it (120 against 71), three of them can reach it and take 12 of its
17 HP, and it dies on the second turn; three Fighters (60 against 71) do
not attack it at all, as under tuning 5.

**Order of a committed turn** (priorities; a kill stays 1180):

| What                                                                                               | Priority |
| -------------------------------------------------------------------------------------------------- | -------- |
| a fast unit (Move 2 or more) moves to where it hits a ranged, siege, or support unit               | 1177     |
| a shot from two or more tiles that does not kill                                                   | 1176     |
| a ranged unit moves to a tile with a shot                                                          | 1175     |
| a melee attack that does not kill                                                                  | 1174     |
| a melee unit moves into contact                                                                    | 1173     |
| the combined kills of tuning 5                                                                     | 1171/2   |
| a siege unit that cannot fire moves to a tile with a shot next turn (ahead of the units behind it) | 765      |
| a unit that cannot attack this turn closes in                                                      | 760      |

Within one priority the strategic value decides, and it prefers: the unit
the hit brings closest to dying (tuning 5); a unit in this turn's focus
(+15); for a shot, an **anchor** (a unit in cover or on a fortification,
or a defender-class unit: +12); for a fast or ranged unit, a ranged,
siege, or support target (+30, in every mode). A melee kill advances onto
the dead unit's tile by the rules, which is how a gap opens; a Raider
(it ignores zones of control) goes through a one-tile gap to a Catapult
before the line fights; a capturer that can step onto an empty hostile
center does (priority 1290, as before) and captures next turn; the
defender of a center the campaign marches on is a combined-kill target as
before.

### Expansion and growth

- **Villages.** A capturer that can step onto a free village does, if the
  visible enemies cannot kill it there: priority 1170 while the seat owns
  fewer than three cities (above an exchange at 950 and a chip at 900,
  below a kill), 960 afterwards. A unit standing on a free village makes
  no Move and no attack that would take it off the tile (a capture needs
  the unit to start its turn there), unless it would die there. A unit the
  campaign sent to a village turns aside only for a kill while the seat
  has fewer than three cities.
- **The first units.** While the seat has fewer than three cities it
  trains as if alert (the unit on its center steps aside, the city trains
  before research), so the units that take the villages exist by round 3.
- **Growth before training.** With no hostile land unit within 4 tiles of
  an own center, an economic action that levels a city now, or adds
  population for at most 2 Coins a point (a harvest, a hunt), goes before
  training (priority 1218). A Monument is free and is built at once in
  every state.
- **Training against the rest.** With no enemy near, an enemy city known,
  and two thirds of the unit slots filled (`warTrainingFirstV7`, the rule
  of `pulp_wars-9s0.1`), training drops below the growth that adds
  population (1135): Farms, Lumber Camps, Mines, and Markets are bought
  first and the army is topped up with what is left. Below two thirds of
  the slots, with an enemy within 4 tiles, at a single-file front, or with
  fewer than three cities, training keeps its tuning-5 place (1215).
- **Pressed.** With a hostile land unit within 3 tiles of an own center
  and a city that can still train this turn (a free slot, its action, and
  a free center or a unit on it that can still step aside), no research
  and no construction that costs Coins is a candidate. Once every such
  city has trained, the rest of the Coins is free.
- **Rewards.** At level 4 the seat takes Boom (3 population), never the 6
  Coins.

### Research

The army's next technology is the first step toward the first unit of the
faction's own order that the seat cannot train yet
(`ARMY_RESEARCH_ROLES_V7`), from the first turn and not only while alert.
Each faction's signature units come first:

| Faction   | Units in order                                                         | Technologies from a Gathering opener                                                                                           |
| --------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Humans    | Marksman, Guard, Swordsman, Catapult, Knight, Captain                  | Hunting, Marksmanship, Drill, Engineering, Forestry, Sawmilling, Scouting, Raiding, Chivalry, Administration (the Goblin pass) |
| Undead    | Zombie, Banshee, Lich, Necromancer, Vampire                            | Drill, Hunting, Marksmanship, Forestry, Sawmilling, Administration, Scouting, Raiding, Chivalry (the Undead pass)              |
| Goblins   | Bomb Chucker, Wolf Rider, Orc Brute, Rocket Cart, Warboss, Scrap Buggy | Hunting, Marksmanship, Scouting, Drill, Forestry, Sawmilling, Administration, Raiding, Chivalry (the Goblin pass)              |
| Martians  | Shield Projector, Ray Gunner, Tripod, Brain, Saucer, Mothership        | Drill, Hunting, Marksmanship, Forestry, Sawmilling, Administration, Scouting, Raiding, Chivalry (the Martian pass)             |
| Dinosaurs | Ankylosaurus, Triceratops, Raptor, Spitter, Shaman, T-Rex              | Drill, Hunting, Forestry, Sawmilling, Scouting, Marksmanship, Administration, Planning, Raiding, Chivalry (the Dinosaur pass)  |

(The first draft of this bead used one class order for all three, ranged,
siege, breakthrough, line, defender, support, which put the Zombie ninth.)
With `ARMY_ROADS_CITIES_V7` (3) or more cities, Roads (by Scouting) is the
target once the first `ARMY_ROADS_AFTER_ROLES_V7` (2) units of the order
can be trained, and Commerce after the last unit; a seat with fewer cities
researches neither by this rule.
Other research is no candidate while that technology costs at most the
Coins in hand plus four turns of income (tuning 5).

The technology is **due** while the seat's city levels add up to at least
twice the technologies it owns beyond the first
(`armyResearchDueV7`): research and growth advance together.

| State                                                                | Priority of the army's technology                 |
| -------------------------------------------------------------------- | ------------------------------------------------- |
| due, no enemy within 4 tiles, three cities or no city that can train | 1219: before growth and training                  |
| due otherwise                                                        | 1165, or 1206 when the Coins are there (tuning 5) |
| not due                                                              | 1130: after the growth that adds population       |

While it is due and within two turns of income, construction that is
neither a city level nor cheap growth waits for it (the savings plan of
tuning 5); training never waits.

### The mix by faction, and Zombies

`armySharesV7(faction, fragile)` gives the shares of the land army in
percent (line / defender / ranged / siege / breakthrough): Humans 35 / 15 /
20 / 15 / 15, **Undead 25 / 25 / 20 / 20 / 10** (the Undead pass; 20 / 30
/ 20 / 15 / 15 before; the defender is the Zombie), **Goblins 20 / 20 /
20 / 25 / 15** (the Goblin pass; 30 / 10 /
30 / 15 / 15 before); against two or more visible
ranged, siege, or support units 5 points (Humans 10) move to the
breakthrough unit (the Undead: 25 / 20 / 15 / 20 / 20). A Goblin army has
a Wolf Rider per four units (at most three), an Undead army a Ghoul per
five (at most two, the Undead pass); a Human one one skirmisher from five
units.

An own Zombie (an Undead unit with Infect) of an army seat:

- values an attack on cheap line infantry (a line unit of at most 2 Coins:
  a Fighter, a Skeleton, a Goblin) 12 strategic value higher: what it
  kills rises as a Zombie;
- approaches, and closes in when committed, on the nearest such unit and
  not on the nearest hostile unit, when one is visible;
- pays 5 strategic value per hostile ranged or siege unit that reaches the
  end of a Move, less those that reach the tile it stands on
  (`armyZombieShyV7`): of two tiles it takes the one out of their reach,
  and where every tile is under the same fire it still moves.

### The dear units

`armyRoleScoreV7` adds 20 per Coin of price to a role whose class the army
is short of. In a mixed army of cheap units the next unit trained is the
breakthrough or the siege unit when the Coins are there (a Goblin seat
with 12 Coins and two units trains a Scrap Buggy, not a Goblin), and the
other one follows; a class that has its share is bought in its cheapest
useful unit as before.

### Discipline

| Rule                                                                                                                                                                                                                                                                                    | Where                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| An attack on an enemy unit standing on an own center is made whatever the exchange (not one that kills the attacker without a kill).                                                                                                                                                    | priority 1345, exempt from the low-value filter |
| The unit on an own center does not make an attack that does not kill while it can still step aside for its city to train: it steps aside, the city trains, and it attacks from the new tile if it can.                                                                                  | `armyGarrisonHoldsV7`                           |
| A city does not train onto a center that two or more hostile ranged or siege units can hit next turn while another city can train, unless a hostile capturer can walk onto that center next turn.                                                                                       | `armyTrainsElsewhereV7`                         |
| A Move that ends next to own units, on a tile a hostile unit whose attack splashes (a Bomb Chucker, a Lich) can hit or next to one, costs 6 strategic value per neighbour, so another tile of the same priority is taken.                                                               | `armySplashSpacingV7`                           |
| A Guard open to ranged attacks (the Human Guard) makes no routine Move, and no step aside, into the open inside the reach of a hostile ranged or siege unit; a center, a Field Defense, a Mountain, or a Forest that covers it is not the open.                                         | `armyGuardExposedV7`                            |
| A unit near (within 4 tiles of) an own center with an enemy within 3 tiles of it does not walk away from that center, and a Move that brings it nearer is taken.                                                                                                                        | priority 725                                    |
| A fighting unit outside the own territory with a hostile unit within 5 tiles and no own fighting unit within 3 goes back toward the nearest own unit when it has nothing to attack (also the scout; since `pulp_wars-nc6` not a scout on a safe route that stands outside every reach). | priority 705                                    |
| With Raiding, a unit moves onto a hostile improvement to Pillage it in the same turn.                                                                                                                                                                                                   | priority 955                                    |
| A Kaboom is used only for a kill or on two or more enemies.                                                                                                                                                                                                                             | `kaboomScoreV7`                                 |

### Cost

One pass over the visible hostile land units to link the positions and one
over the own land units to weigh them, once per decision; the focus adds,
for each committed unit and each unit of its position, a range check per
Move destination and at most one damage projection. Nothing draws from the
PRNG or depends on elapsed time, and the work is inside the existing
scoring phase (no new phase, no new bound). On the 16 x 16 breakthrough lab
(26 to 33 attacking units at the start) the bounded run took 5.8, 7.3, and
7.1 ms a decision for the Human, Goblin, and Undead attacker on the
development machine, and 5.2, 6.5, and 6.4 ms with the round-5 source on
the same lab; the slowest decision was 63 to 65 ms in every run of either. On two
generated 14 x 14 matches the average was 2.6 and 3.5 ms and the slowest
decision 24 and 28 ms.

### Numbers at a gate

The siege of a single-file front
([below](#siege-of-a-single-file-front-pulp_wars-68k6)) attacked a healthy
holder only once 30 unspent Coins had piled up (`chokepointAssaultV7`),
and the first draft of this bead switched the assault off at such a front.
A seat with 17 to 23 units in front of a one-tile gate and no pile of
Coins never attacked: the user's exact complaint. Now
`chokepointAssaultOnV7(context)` is true when the clock has struck **or**
the seat plays the army rules and the position of a unit of the front's
garrison is committed by the weights above (`chokepointNumbersV7`). Every
rule of the siege that read the clock reads this instead:

- siege and ranged units take firing tiles inside lethal reach, and their
  fire still goes first, at one holder (priority 1112);
- the head advances into lethal reach and the column moves up behind it;
- the committed melee attack (1108) is made on the focus whenever the
  attacker survives it: with numbers the condition "this turn's attackers
  out-damage the holder's idle recovery" is dropped, so the gate is fed
  every turn; a head below half HP rotates out as before and the next
  strongest unit steps in;
- with Explosives, a `BLAST_MOUNTAIN` outside the own territory is a
  candidate when its Mountain is next to the corridor or to a holder, or
  the blast hurts the garrison, and it hits no own unit (the setter is
  spared by the rules): priority 1114, before the fire
  (`chokepointBlastV7`).

A second route is not searched for: the front exists only while every
explored land route runs through the corridor, the campaign plan's scouts
keep exploring, and the plan is null the turn another route is known.
Without numbers and without the clock the siege is unchanged (its twenty
tests pass as they were). Tests: "numbers at the gate" in
`tests/unit/ruleset-v7-chokepoint-ai.test.ts`.

### What it does not do

It does not hire (until `pulp_wars-kali.32`), blasts a Mountain outside its territory only beside a
gate it attacks with numbers, and does not build a Field Defense in answer
to ranged units (as before). It does not pull a wounded
unit out of a committed fight. A position is judged by what is visible: a
unit on a tile the seat has not explored is not counted. "Pressed" ends
when every city that can train has trained, so a seat under siege still
researches with what is left that turn.

**Tests.** `tests/unit/ruleset-v7-tuning-6.test.ts` holds a constructed
position for each rule above and the bounded run of the three labs (twice
the defender's unit value against a script that focuses its fire, retrains,
and refills the line; the round the capital falls is pinned, and the
round-5 policy takes one to two rounds longer on each).

## Committing, growing, and following through (`pulp_wars-w49.10`)

**The Human tuning, round 7**
([round 7](../product/RULESET_7_TUNING_HUMAN.md#14-round-7)). Round 6 was
played by hand five times. Starting massed at twice the value, all three
factions broke a hand-defended line by round 4; the Human AI took the
capital, the Undead and the Goblin AI stalled in front of a defender that
stepped back a tile a turn (22 units against 11 to 15, whole turns without
an attack). In a six-seat game the Human AI had 42 units and kept 8 to 12
of them beside the player's city for seven rounds without an assault, and
the Goblin and Undead seats did not grow. The user's ruling: **the AI
first; with overwhelming numbers it must break through and keep going.**
This section is what changed. It applies to the seats that play the army
rules (a Human, Undead, or Goblin seat in a match of only those three),
replaces the passages of the two sections above that it names, and changes
no rule of the game: the identity stays `pulp-wars-poc-7r49`. The numbers
are in `src/ai/v7-army.ts`, `src/ai/v7-campaign.ts`, and
`src/ai/v7-goblin.ts`; the hooks in `src/ai/v7.ts` (`armyAssaultV7`,
`armyHoldsFastV7`, `armyMeleeReachV7`, `armyChainSpacingV7`, `armyWarV7`,
`armyCanTrainV7`, `armyGrowthResearchV7`, `armyWarHoldsResearchV7`,
`armyFrontCenterV7`, `waaaghUsefulV7`); `inspectNormalArmyV7(view)` also
reports every position with its weights.

### Why it parked, and why it stalled

| Seen                                                          | Root cause                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 8 to 12 units beside a city for seven rounds, 42 units in all | A position was every hostile unit linked by gaps of two tiles, without a bound. The player's 23 units stood in one chain across his land, so the army in front of one city was weighed against all of them and never had half as much again. And the campaign sent every unit to its own nearest enemy city: 36 units stood on three fronts at parity. A position that is not committed is attacked only where a combined kill or an exchange in the attacker's favor exists, and cheap units against Swordsmen in cover have neither. |
| 22 units against 11 to 15 and no attack for two turns         | The battle counted as joined only while a unit stood next to the enemy. A defender that steps back a tile breaks the contact; the assault then needed 150% by weight again, and 22 cheap units against Catapults and Swordsmen weigh about 115%.                                                                                                                                                                                                                                                                                       |
| Zombies, Orc Brutes, Liches, Rocket Carts never caught up     | A unit that cannot attack after it moved never reaches a unit that steps back; the Lich and the siege units also refused every tile inside the reach of an enemy Catapult, which is every tile from which they fire.                                                                                                                                                                                                                                                                                                                   |
| Capital at 0 of 3 population all game, unit limit with Coins  | Growth was "buy the harvest on offer". Once the Fruit and the Game of the capital are eaten nothing is on offer, and the research order holds only unit technologies. And "pressed" (an enemy within three tiles of a center: nothing but units) stayed on while "a city can still train" was true of a city with an enemy standing on its center.                                                                                                                                                                                     |
| Five economy technologies in ten rounds of battle             | "An enemy near" meant near an own center. An attacker fights far from its centers.                                                                                                                                                                                                                                                                                                                                                                                                                                                     |

### Positions, weights, and modes

- **A position is local.** The seed is the hostile unit nearest to an own
  fighting unit; its position is every hostile unit linked to it by gaps of
  at most two tiles that stands within `ARMY_POSITION_SPAN_V7` (4) tiles of
  the seed. The next unit not yet in a position seeds the next one.
- **Numbers are numbers.** With at least 150% of the position's units
  (`ARMY_COMMIT_COUNT_RATIO_V7`) the arrived units commit at 110% of its
  weight (`ARMY_COMMIT_COUNT_WEIGHT_V7`; at equal weight cheap units
  against dear ones in cover only bled); otherwise the weight rule of round
  6 holds (150%, or 100% once the battle is joined). The same count makes
  "coming in strength" for staging.
- **The battle stays joined** while an own unit has arrived (within five
  tiles) and a unit of the position is wounded, or an own unit is in
  contact and an arrived own unit is wounded. Contact alone is no longer
  the test, so a line that steps back is attacked again.
- **Staging never holds an army that has the weight.** The order of the
  mode function is unchanged: commit when what has arrived suffices, stage
  only when what is coming suffices and what has arrived does not.

### The fast units and the slow units

| Rule                                                                                                                                                                                                                                                                                                                                       | Where                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------- |
| A fast unit (Move 2 or more) of a staged or committed position makes no Move into the enemy's reach, next to a unit of the position, or nearer to it than the foremost slow unit, until the position is **ready**. A unit already under fire, and a raider (below), are free.                                                              | `armyHoldsFastV7` (a filter, and no hunter) |
| Ready: half of the position's slow units (Move 1) attack this turn (one that has attacked, one in range, one that can still move into range and attack), or an own unit is in contact, or the position is **on the move**: half of its units moved in their owner's last turn (a unit's activation is public until its owner's next turn). | `ArmyPositionV7.ready`, `.mobile`           |
| So against a prepared line the Knights, Scrap Buggies, Vampires, and the fast skirmishers land in the turn the infantry strikes; against an army that gives ground they lead the chase.                                                                                                                                                    |                                             |
| A unit that cannot attack after it moved and fights hand to hand (a Zombie, an Orc Brute, a Guard) makes no routine Move into the enemy's reach outside its own land without an own unit within two tiles that can strike on arrival. Committed, it goes with its position.                                                                | `armySlowMeleeV7`                           |
| Committed, such a unit marches on the enemy's center when one is within six tiles (never away from the enemy in front of it): the enemy must come to the block or give the city up. A tile beside its own units is worth 2 per neighbour.                                                                                                  | priority 760                                |
| Committed, a unit is no longer held by the reach it enters; a ranged, siege, or support unit still makes no Move to a tile where a hostile melee unit reaches it and the visible enemies can kill it. The Lich's and the Vampire's own safety rules (`pulp_wars-vkq.21`) give way to this in a committed position, not elsewhere.          | `armyMeleeReachV7`                          |
| A Goblin unit's committed Move is not held by the exploder spacing rule (it still costs the Move strategic value); the splash of its own Bomb Chucker's target and the reach of a hostile Kaboom hold it as before.                                                                                                                        | `goblinMoveValueV7`                         |
| A wounded unit (half HP or less) beside other weak links (wounded units, siege and ranged units), inside the reach of a hostile unit with Overrun, steps to a tile with fewer of them that is no nearer to the enemy, before it recovers.                                                                                                  | priority 936 (`armyChainSpacingV7`)         |

### Siege units

A siege unit with a shot fires; one without moves to a tile with a shot
next turn (round 6). New: committed, it takes such a tile under the enemy's
shots; the value of a firing tile loses 60 where a hostile melee unit
reaches it and 25 on a center, and gains 10 behind an own line unit and 8
when the target is one tile inside the range (so that a step back does not
end the shot). A city whose center a visible hostile melee unit could
attack after one more step (its Move and 2 tiles) trains as a threatened
city does: a body, not a siege unit (`armyFrontCenterV7`).

A siege unit cannot catch a unit that steps back a tile a turn; no rule
changes that. What a retreating defender cannot move is its center, and
the block of slow units marches on it.

### Growth

- **At the unit limit, population.** When no own city can train now
  (`armyCanTrainV7`: a free slot, the city action, and a training on offer
  or the unit on its center able to step aside), an economic action that
  adds population or levels a city has priority 1218, in every state, and
  the savings plan does not hold it for a technology.
- **Nothing to buy: the growth technology.** A seat whose every city is at
  its unit limit, that owns the technology of the first unit of its order,
  and whose owned technologies leave no growth action with a target on its
  land, researches the first step toward the growth action its land has the
  most use for per Coin of research (`ARMY_GROWTH_KINDS_V7`: harvests,
  Farms, Lumber Camps, Mines, and the four buildings; a Farm or a Mine
  counts 2). That technology is always due.
- **Pressed is real.** "A city can still train" is read from the offered
  commands. A city with an enemy unit on its center, or whose garrison has
  no tile to step to, is not one.
- **A naval seat's garrison steps aside.** The step off a center so that
  its city can train (`armyVacatesCenterV7`) was made only by a seat that
  trains first, which a seat with a naval plan is not. When no training is
  on offer anywhere, such a seat now makes it too: two Undead seats of an
  Archipelago had each a unit on both of their centers and trained nothing
  for a hundred rounds (the mirror match of
  `tests/unit/ruleset-v7-undead-ai.test.ts`, seed 4).

### Wartime spending

An enemy army is **in the field** (`armyWarV7`) when a hostile land unit
is within four tiles of an own center or within five of an own fighting
unit off its center. Then:

1. every city that can train trains (priority 1215), and while one can, no
   research and no construction that costs Coins is a candidate;
2. with no city able to train, growth is bought (above);
3. research is a candidate only with neither, except the one step to a
   unit whose class the army has none of (`armyWarHoldsResearchV7`).

The savings plan does not hold construction for a unit technology while
the army is in the field.

### Abilities

| Ability                          | Use rule                                                                                                                                                                                       | Test (`ruleset-v7-tuning-7.test.ts` unless named)                        |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| WAAAGH! (Warboss)                | With two or more units in its radius that will attack this turn: at once (1235). New: it first moves to a tile from which that is true (1236), so the call comes before the attacks.           | "6. abilities"                                                           |
| Kaboom                           | For a kill, or on two or more enemies (round 6). New: a blast that damages three hostile units is taken at the priority of a kill, and a Goblin moves to a tile from which it has one.         | "6. abilities"; `ruleset-v7-tuning-6.test.ts`                            |
| Wail (Banshee)                   | Whenever a living enemy is in range. New: committed, a Banshee moves into range behind an own line unit and Wails before the melee (1175, 1176); it counts as a fighting unit of its position. | "6. abilities"                                                           |
| Lich splash and Plague           | A volley that plagues three or more units outranks a kill (revision 14).                                                                                                                       | "6. abilities"                                                           |
| Frenzy, Raise Dead (Necromancer) | Frenzy before the attacks of the units beside it; Raise Dead when a raised Skeleton survives (revisions 13 and 14).                                                                            | "6. abilities"; `ruleset-v7-undead-ai.test.ts`                           |
| Devour (Ghoul)                   | To heal 4 or more, or to deny a Grave (revision 13).                                                                                                                                           | `ruleset-v7-undead-ai.test.ts`                                           |
| Rally, Tend Wounded (Captain)    | With two or more units to inspire; to heal or cure (revision 11 and 14).                                                                                                                       | `ruleset-v7-tactical-ai-r11.test.ts`, `ruleset-v7-revision14-ai.test.ts` |
| Escape (Raider), Pillage         | Out of lethal reach after its attack; onto an enemy improvement with Raiding (round 4).                                                                                                        | `ruleset-v7-tuning-4.test.ts`                                            |

### The strategic choice (`src/ai/v7-campaign.ts`, `CampaignFactsV7.army`)

- **One front, chosen by reach and opportunity.** Every known hostile
  city is a candidate. Its cost is its reach (the walk from the nearest
  free army unit or own center, a walled city counting 2 farther), plus up
  to 6 steps for the visible units within three tiles that hold it (their
  strength against the free army's: `CAMPAIGN_FRONT_DEFENSE_STEPS_V7`),
  less 4 where a free unit is within three tiles of a holder
  (`CAMPAIGN_FRONT_WAR_STEPS_V7`: the army is already at war there). The
  cheapest city is the main front and the free army marches on it. Nothing
  about the seat as a whole counts: not its city levels, not its army
  elsewhere, not who plays it. A strong neighbor whose border city is in
  reach is attacked there. (The first draft of this pass marched on the
  seat with the fewest city levels, which left a strong seat, the
  competent human, for last.) The pair of units for every other seat is
  gone.
- **A surplus opens another front.** A front needs twice the strength of
  the visible holders of its city (`CAMPAIGN_FRONT_NEED_RATIO_V7`), at
  least 10 units for the main front and 6 for a further one
  (`CAMPAIGN_FRONT_MAIN_UNITS_V7`, `CAMPAIGN_FRONT_MIN_UNITS_V7`). What the
  free army has above the main front's need goes, in the size the next
  cheapest city needs, to that city; a city of a seat with no front yet
  counts 3 steps nearer (`CAMPAIGN_FRONT_SAME_SEAT_STEPS_V7`). The main
  front keeps its need once more for every front already open, so a second
  front takes 16 units against lightly held cities and a third 32.
- **Holding forces.** A unit within four tiles of an own center with a
  hostile unit within four tiles of that center keeps its nearest target.
  The holders of a hostile city (units within three tiles of it) do not
  count as such an enemy: an army in front of an enemy city three tiles
  from its own is a front. (Before this correction a seat with 40 units in
  the diagnostic match had one free unit: nearly all of them "held" the
  city they had gathered at.)
- **Raids.** A hostile city with no hostile unit on or next to its center
  gets the nearest free capturer with Move 2 or more within ten steps
  (`raid` on its assignment). It goes at once, is not held with the fast
  units, turns aside only for a kill, and its city's wave sets out.
- **Villages.** The errands go to the capturer that needs the fewest
  turns (a slow melee unit counts three turns more), the villages with a
  hostile unit or city within three tiles last; a slow melee unit steps
  onto a village only where no visible enemy can hit it.

### Cost

Two per-view and per-decision caches came with this pass: a city's
attributable income per view (a Raider's picket value sorted every own
city by it for every Move it was offered; a fifth of the decision time of a
seat with seventeen cities) and the danger of a view unit on a tile per
decision. Nothing draws from the PRNG or depends on elapsed time.

| Run (development machine)                               | Round 6                                | Round 7                                |
| ------------------------------------------------------- | -------------------------------------- | -------------------------------------- |
| The three labs (revision 2), both scripts, per decision | 5.6 to 6.4 ms, slowest 66 ms           | 6.7 to 9.6 ms, slowest 104 ms          |
| 20 x 20, six seats, 30 rounds: per AI turn              | mean 175 ms, p95 1.0 s, slowest 2.9 s  | mean 169 ms, p95 1.0 s, slowest 2.7 s  |
| The same match: per decision                            | mean 10.3 ms                           | mean 8.6 ms                            |
| 25 x 25, eight seats, 24 rounds: per AI turn            | mean 130 ms, p95 0.42 s, slowest 1.2 s | mean 148 ms, p95 0.47 s, slowest 0.6 s |

(The many-seat budget of `pulp_wars-ykw.4` is a mean of 1.5 s and a p95 of
5 s per AI turn. The matches differ between the two policies, so the rows
compare like with unlike. The eight-seat row was measured before the last
corrections of this pass: the count rule's weight bar, the gate on growth
research, and the naval seat's step aside.)

### What it does not do

It does not retreat a unit from a committed fight (the step out of a kill
chain is the one exception), does not move a line unit to stand between
its siege units and an enemy fast unit (the siege unit picks the screened
tile), and does not hire (until `pulp_wars-kali.32`) or build a Field Defense under fire. The front
is chosen again every turn from what is visible, without memory: a city
that has just changed hands and is lightly held can draw the main front
away from a siege for a few turns. A committed Zombie with a striker
beside it still takes the tile out of the enemy's reach when both tiles
bring it as near to the enemy's center (a bonus for the nearer tile was
tried: the Undead attacker of the lab took a round longer and lost five
more units). The engine's public threat query (`queryThreatenedTilesV7`)
is a geometric envelope of Move plus range and so counts a Move and an
attack also for a unit that cannot attack after it moved (a Guard, a
Zombie, a Catapult); engine previews and many tests read it, so only the
text harness and the policy's own reach (`unitMayActAfterMoveV7`) correct
for it. A position is still judged by what is visible.

**Tests.** `tests/unit/ruleset-v7-tuning-7.test.ts` holds a constructed
position for each rule (the parked army and the line that stepped back
among them), one sixteen-round match of two Normal seats on the map of the
hand-played Undead game that reads only what the Undead seat bought, and
the bounded lab run against the defender that gives ground
(`tests/fixtures/v7-breakthrough-lab.ts`); the run against the defender
that holds is in `tests/unit/ruleset-v7-tuning-6.test.ts`.

## Capturing, researching, and real numbers (`pulp_wars-w49.11`)

**The Human tuning, round 8**
([round 8](../product/RULESET_7_TUNING_HUMAN.md#15-round-8)). Round 7 was
played by hand four times. The AI broke lines and then did not take what it
had reached: a Raider rode onto an undefended center and rode off again, an
army stood two tiles from an empty capital for four turns, seats at war all
game owned three technologies in round 25, single units rode at held
cities, and the Goblin seats stayed at two cities. The user's ruling
stands: **the AI first; with overwhelming numbers it must break through.**
This section is what changed. It applies to the seats that play the army
rules (a Human, Undead, or Goblin seat in a match of only those three),
replaces the passages of the three sections above that it names, and
changes no rule of the game: the identity stays `pulp-wars-poc-7r49`. The
numbers are in `src/ai/v7-army.ts` and `src/ai/v7-campaign.ts`; the hooks
in `src/ai/v7.ts` (`armyStormV7`, `armyHoldsCenterV7`, `armyStormWaitsV7`,
`armyStormMoveV7`, `armyResearchClockDueV7`, `armyResearchFloorV7`,
`armyWarHoldsResearchV7`, `armyGatedV7`, `armySpentV7`, `armyLostAnywayV7`,
`armyGarrisonYieldsV7`, `armyCapitalGrowthV7`, `waaaghAttacksV7`);
`inspectNormalArmyV7(view)` also reports `expanding`, the research clock,
and each position's `heldCity`.

### What was seen, and why

| Seen (hand-played game)                                                                   | Root cause                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A Raider killed the garrison, advanced onto the center, and left it (`r7c`, twice)        | The Raider's Escape after an attack (priority 700) and the rejoin of a lone unit knew nothing of the center under the unit. Nothing held a capturer on a hostile center but the capture itself, which is offered a turn later.                                               |
| An empty capital two tiles from the army for four turns (`r7a`)                           | The position was staged (not enough weight for the units behind the capital), and a staged unit makes no Move into the enemy's reach. The step onto an empty hostile center (1290) existed, but no capturer stood within one Move of the center, and nothing sent one there. |
| Three technologies in round 25 (`r7b`, `r7d`)                                             | Round 7 put units, then growth, then research while an enemy army is in the field. A seat that fights all game spends every Coin on units, and "pressed" (an enemy within three tiles of a center) allowed nothing else.                                                     |
| One unit at a time at a held city (`r7c`)                                                 | A unit of a holding force whose position has mode `NONE` (too weak to stage) still took every "move in and kill" (1177) and every hunt. And the raid on an "undefended" city looked one tile around its center.                                                              |
| A second front of six against a walled city with Catapults                                | A front was sized at twice the holders within three tiles by plain weight, and took the nearest units whatever they were.                                                                                                                                                    |
| Two cities all game for a Goblin seat with a village three tiles from its capital (`r7d`) | Before contact every unit followed the first scout; it walked into a pocket of Mountains, and the rally rule of round 6 kept the rest beside it.                                                                                                                             |
| Bomb Chuckers that did not throw                                                          | Their own units closed in first; a bomb that splashes its own units is not thrown.                                                                                                                                                                                           |
| WAAAGH! with no attack after it                                                           | The call counted the units in its radius that had an enemy in reach, not the ones that would strike.                                                                                                                                                                         |
| A Zombie left its walled last center for a fresh Skeleton; a doomed unit made no attack   | The step off a center so that the city can train did not compare the two garrisons; an attack at a loss was filtered also for a unit that dies anyway.                                                                                                                       |

### Capturing what it reaches

- **A capturer on a hostile center stays** (`armyHoldsCenterV7`, a
  filter): no Move, no Escape, no Pillage elsewhere, and no attack that
  would move it off the tile (a melee kill advances). It attacks what it
  can hit from the center without leaving, recovers, and captures at the
  start of its next turn.
- **A center is stormed** (`armyStormV7`) when an own capturer stands on
  it, when it is empty, or when the shots on offer this turn kill its
  garrison ("doomed"). The stormers are the nearest capturers within
  `ARMY_STORM_RADIUS_V7` (6) tiles: two, and one more for every two hostile
  ranged or siege units within four tiles of the center, at most five. A
  stormer moves toward the center at priority 762 (`ARMY_STORM_PRIORITY_V7`,
  just above a committed advance), whatever the mode of its position: a
  staged army still walks its stormers up. A stormer never raids, pillages,
  or rejoins.
- **Shots first, then the step, in one turn.** A shot at the garrison of
  a stormed center with a stormer one Move away scores 1344
  (`ARMY_STORM_FIRE_PRIORITY_V7`); the first stormer in reach waits while
  the garrison is doomed (`armyStormWaitsV7`), and then takes the step onto
  the empty center (1290).
- **The sturdiest unit goes in.** The step onto an empty hostile center
  adds the unit's HP times its Defense (the mean of the Defense hand to
  hand and against shots; `ARMY_CENTER_HOLDER_WORTH_V7`) to its strategic
  value, so of two units beside the center the one more likely to live
  through the enemy's turn takes it.
- **Cover.** With an own unit on a hostile center, the three nearest
  fighting units come up beside it (`ARMY_COVER_UNITS_V7`), also from a
  staged position.

### Research while at war

Round 7's order (units, growth, research) is replaced for a seat at war:

1. **Every city that can train trains** (1215), as before.
2. **Research is on a clock** (`armyResearchClockDueV7`): the next
   technology of the faction's order is due when the round is at least
   `ARMY_WAR_RESEARCH_ROUNDS_V7` (3) times the technologies owned; for a
   poor seat the factor is the turns its income needs to pay the price
   (since [the economy rejig](#the-economy-rejig-pulp_wars-w4916) a price
   by the seat's cities, not by its technologies)
   plus one (`armyResearchRoundsV7`,
   `ARMY_WAR_RESEARCH_SPARE_TURNS_V7`); for a rich seat
   (income of 15 or more, or twelve units and half as many again as the
   largest hostile seat it sees: `armyRichV7`) it is 2. A due technology is
   bought before the units (1219).
3. **The floor.** While a technology is due and not yet affordable, the
   seat keeps its price less one turn's income (`armyResearchFloorV7`):
   training and paid building that does not level a city wait, whatever
   stands at the seat's gates. Only a city with a hostile land unit
   within two tiles of its center trains regardless
   (`armyAtTheGatesV7`).
4. **One growth technology** (`armyWarGrowthDueV7`): at war a seat with
   the first two roles of its order unlocked and no population-building
   technology buys the one its land has the most use for; not a second.
   A seat at its unit limit with an enemy within three tiles of a center
   buys its next unit first.
5. **No economy technology in an assault** (`armyWarHoldsResearchV7`):
   while the army is engaged only the army's target (or that one growth
   technology) is a candidate, and Roads and Commerce are never the
   target. With every unit of the order unlocked the target is the next
   of Fieldcraft, Fortification, Metallurgy, and Explosives
   (`ARMY_LATE_RESEARCH_V7`), on the same clock.
6. A rich seat's clock runs faster, and that is all that separates it:
   its training already prefers the dear units its army is short of
   (`ARMY_DEAR_UNIT_VALUE_V7`, round 7).

### Real numbers at a held city

- **No lone attack from a holding force** (`armyGatedV7`): a unit of a
  position with mode `NONE` that holds a hostile city is treated as staged
  outside its own territory: no Move into the enemy's reach, no
  move-and-kill, and it is no hunter.
- **A raid goes to a city with no hostile unit within two tiles**
  (`CAMPAIGN_RAID_CLEAR_RADIUS_V7`; one tile before).
- **A front is sized against the holders with their cover**: the hostile
  units within four tiles of the city (`CAMPAIGN_FRONT_SIZE_RADIUS_V7`),
  each weighed with the cover it stands in and with Walls
  (`holdStrength`), times 150% (`CAMPAIGN_FRONT_NEED_RATIO_V7`, 200% of
  the plain weight before). Against Walls, or a ranged or siege unit among
  the holders, a third of the group is ranged or siege units
  (`CAMPAIGN_FRONT_SHOOTER_SHARE_V7`): the nearest ones replace the units
  that would have walked farthest.
- **Massed before it commits** (`ARMY_MASSED_RANKS_V7`): a position that
  has the weight still stages until half of the units coming at it stand
  within one tile of its foremost rank, unless the battle is joined, an own
  unit is in contact or under fire, or the enemy is on the move. The gap
  is measured as it was at the start of the turn, so a position does not
  flip in mid-turn.
- **Reinforcements rally** out of the enemy's reach and go in with the
  position (round 6's rally rule, which now exempts units with a job of
  their own: scouts, village errands, raids).
- **Siege units are targets.** A hostile siege unit is worth 15 more
  (`ARMY_SIEGE_TARGET_VALUE_V7`) to a fast, ranged, or siege unit, and
  siege units count among the fragile units the hunters go for.

### Goblin seats

- **Scouts.** Before contact an army seat below three cities sends every
  free capturer at its own stretch of frontier; after contact it keeps
  two scouts (`CAMPAIGN_SCOUTS_EXPANDING_V7`), and a capturer with no route
  to any known city explores. A seat whose naval plan sails keeps the
  round-7 behavior (its second unit is for the Port).
- **Bombs first.** A committed Bomb Chucker's Move to a firing tile and
  its throw (1187, 1188) go before every other Move of the assault, while
  no own unit stands beside the target; a Goblin Bomb Chucker's approach
  is worth 3 more.
- **Kaboom on a cluster.** A blast that hits three hostile units and no
  own unit goes at 1181, with or without a kill.
- **WAAAGH!** is called when two units in its radius have an attack this
  turn (`waaaghAttacksV7`), not merely an enemy in reach.
- **A spent fast unit pulls back** (`armySpentV7`): a unit of the
  breakthrough class with Move 2 or more, at half HP or less, without
  Lifesteal and without a kill on offer, moves to a tile out of the
  enemy's reach (937) before it considers a hit that does not kill (905).

### Small seats

- **The capital grows too**: growth in the seat's first capital is worth
  3 more while it is at level 2 or below, or below another own city
  (`armyCapitalGrowthV7`).
- **The best defender stays** on a threatened center: the unit steps
  aside for training only when the seat can train a garrison at least as
  good now (`armyGarrisonYieldsV7`), and training onto a threatened empty
  center prefers the better garrison (`ARMY_GARRISON_TRAINING_VALUE_V7`).
- **Lost anyway.** A unit the visible enemies can kill where it stands
  attacks a unit beside it whatever the exchange (`armyLostAnywayV7`).
- The counterattack at home is the commit rule of round 7; nothing was
  changed for it.

### The correction pass

Four hand-played games on this section as first written
([section 15.11](../product/RULESET_7_TUNING_HUMAN.md#1511-the-correction-pass))
changed the following; the research rules above are stated as corrected.

- **The battery** (`armyBatteryOverV7`, `armyCenterDeadlyV7`,
  `armyBatteryTargetV7`). The hostile siege units whose range covers a
  hostile center are its battery. A center is deadly for a unit when a
  battery covers it, the visible enemies kill the unit there before its
  next turn, and an own fighting unit stands within
  `ARMY_BATTERY_REACH_V7` (7) tiles of a unit of the battery. No unit
  Moves onto a deadly center or kills its way onto it (a filter). For a
  center the seat storms, the units within seven tiles go for the nearest
  unit of its battery instead (764, `ARMY_BATTERY_PRIORITY_V7`; one above
  the endgame's approach where that moves the unit): a siege or ranged
  unit always (to its own range), any other unit when the center is deadly
  for it; a fast unit only to a tile with an own unit beside it. A fast
  unit's Move that kills a siege unit is a breakthrough Move (1177)
  whatever the mode of its position, and is not held with the fast units.
- **A weak garrison** (`armyWeakGarrisonV7`): a hostile unit at half its
  HP or less on the center of a city without Walls, with two own fighting
  units within three tiles. It is a hunt target, the Move that attacks it
  is a committed one, and the attack is accepted and scored as a
  committed one, whatever the position weighs.
- **Bombers** (the Goblin Bomb Chucker; `armyBomberCrowdV7`,
  `armyHelplessGarrisonV7`). A bomber that moves and throws takes the
  Move to a tile with a throw whatever the mode (1187 committed, 1175
  otherwise), from its own land whatever comes back, elsewhere when it
  lives. Its end tile costs 30 for every hostile melee unit beside it and
  12 for every other own bomber. A role that cannot attack a neighbour is
  not trained onto a contested center (a hostile melee unit within two
  tiles) while another role can be, and counts a quarter as a garrison.
- **The frontier at home** (`CAMPAIGN_EARLY_ROUNDS_V7`,
  `CAMPAIGN_HOME_FRONTIER_RADIUS_V7`): in its first ten rounds, and while
  it has fewer than three cities, an army seat's scouts take the
  unexplored land within four tiles of an own center before the frontier
  toward the enemy, up to three scouts. Not a seat with an active naval
  plan or with Shorecraft.
- **Small rules.** An army seat never disbands a unit next to an enemy
  unit or center. A garrison's hit that does not kill is made before the
  step aside that lets its city train when it is worth 30 or more
  (`ARMY_GARRISON_HIT_VALUE_V7`). The front gate (`armyGatedV7`) does not
  apply to a seat whose naval plan is active: a landed unit acts.

### Cost

No new cache was needed. Nothing draws from the PRNG or depends on elapsed
time.

| Run (development machine)                                                                      | Round 7                               | Round 8                                |
| ---------------------------------------------------------------------------------------------- | ------------------------------------- | -------------------------------------- |
| The three labs (revision 2), three scripts, per decision                                       | 6.7 to 9.6 ms, slowest 104 ms         | 5.6 to 8.0 ms, slowest 71 ms           |
| 20 x 20, six seats, 30 rounds: per AI turn                                                     | mean 169 ms, p95 1.0 s, slowest 2.7 s | mean 149 ms, p95 0.92 s, slowest 2.3 s |
| The same match: per decision                                                                   | mean 8.6 ms                           | mean 8.6 ms                            |
| 25 x 25, eight seats, 30 rounds: per AI turn (measured one correction before the final source) | (24 rounds) mean 148 ms, p95 0.47 s   | mean 230 ms, p95 0.83 s, slowest 2.9 s |

(The budget of `pulp_wars-ykw.4` is a mean of 1.5 s and a p95 of 5 s per AI
turn. The matches differ between the two policies.)

### What it does not do

- A Goblin army still closes in with its fast and its cheap units ahead
  of its Bomb Chuckers; only the throw is ordered first. Two formations
  that put the shooters in front were tried and both lost the labs a
  round or more.
- A siege unit answers only a battery over a center the seat storms
  (the correction pass above); elsewhere it prefers a siege unit as a
  target when it has the shot.
- A Rocket Cart leapfrogs no better than in round 7.
- An army without Engineering does not research it because the enemy
  stands on Mountains. In one diagnostic match an Undead seat needed 18 rounds to take a city behind a belt of Mountains at two or three to one, and took it the round after Engineering came up on its clock
  (section 15.6 of the tuning document).
- The clock counts technologies owned, not their kind: a seat that
  researched economy early is "ahead" and waits.

## Revision-11 bounded tactical policy (current under revision 12)

The production policy consumes only the legal public schema, commands, and
previews under `pulp-wars-poc-7r48`. Role facts resolve through the unit's
kind (`unitFactionV7`: its owner's faction registration, or its original
owner's while it is mind-controlled,
[Mind Control revision](../product/RULESET_7_MIND_CONTROL.md)); the revision-13 Undead tactics, the revision-14
Plague, Bitten, Tend-cure, and Vampire play, the revision-15 Plague
duration valuation, the endgame siege mode (`pulp_wars-1mc`), the
revision-17 Goblin play (`pulp_wars-0ao.6`), and the revision-18 movement
estimates (`pulp_wars-6gd.2`) are summarized below. The revision-19
Dinosaur play (`pulp_wars-c87.5`, `src/ai/v7-dinosaur.ts`) is
[summarized below](#revision-19-dinosaur-play-pulp_wars-c875): Eggs, nest
tiles, Egg protection, Hatch, Grow, the Triceratops's Charge! (revision 20,
`pulp_wars-0hi.2`; the revision-19 Stampede and its lanes are removed), and
play against each of them. It is gated on a match with a Dinosaur seat, so
matches without one decide as under revision 18, except that a wounded unit
that can be promoted is promoted first (revision 20: a Promotion fully
heals). The Martian play (`pulp_wars-t6s.3`, `src/ai/v7-martian.ts`) is
[summarized below](#martian-play-pulp_wars-t6s3): Shields, heat rays and
Cooling, Pierce, Beam Down, Mind Control and controlled units (the
[Mind Control play](#mind-control-play-pulp_wars-b5f3) of `pulp_wars-b5f.3`),
the Tractor Beam, production and research, and play against each of them;
it is gated on a match with a Martian seat, and matches without one are
byte-identical.
The Ice Folk play (`pulp_wars-7g3.4`, `src/ai/v7-ice-folk.ts`) is
[summarized below](#ice-folk-play-pulp_wars-7g34): the Witch, Cold Snap,
the Bolas, the order of the attacks around Shatter, Sweep, the Boulder
Yeti, the Sabretooth, production and research, and play against each of
them; it is gated on a match with an Ice Folk seat, and matches without one
are byte-identical.
The Steampunk Dwarf play (`pulp_wars-78i.4`, `src/ai/v7-dwarf.ts`) is
[summarized below](#dwarf-play-pulp_wars-78i4): the Mole's tunnels and
riders, the Gyrocopter's bombing runs, the Gunner's two shots, the
Engineer's Assemble and Repair, Dig In, the Steam Cannon's Knockback,
production and research, and play against each of them; it is gated on a
match with a Dwarf seat (and a switch for the head-to-head tests), and
matches without one are byte-identical.
The Candy play (`pulp_wars-jdb.4`, `src/ai/v7-candy.ts`) is
[summarized below](#candy-play-pulp_wars-jdb4): the planned Sugar Rush, the
retreat of a Crashed unit, Re-bake before training, the Pie Launcher's shot
before the melee, Sugar Toss, production and research, and play against the
Crash, Crumbs, and Bounce; it is gated on a match with a Candy seat (and a
switch per group for the head-to-head tests), and matches without one
decide as before. The Candy engine step (`pulp_wars-jdb.3`) added the
`SUGAR_RUSH`, `REBAKE`, and `SUGAR_TOSS` command kinds, which move every
later kind's ordinal by three; that changes only the `-ordinal` tie-break
value of the pinned decisions (their revision-12-ordinal hashes are
unchanged).
The naval branch (`pulp_wars-5ti.2` and `pulp_wars-5ti.3`,
`pulp-wars-poc-7r43` and `7r44`) is played by the seafaring seats
(`pulp_wars-5ti.4`, `src/ai/v7-naval.ts`) and, on the frozen sea, by the
Ice Folk and against them (`pulp_wars-5ti.5`, `src/ai/v7-frozen-sea.ts`)
([summarized below](#the-naval-branch-pulp_wars-5ti2-and-5ti3)).
The campaign plan (`pulp_wars-9s0.1`, `src/ai/v7-campaign.ts`) is
[summarized below](#campaign-expansion-exploration-and-standing-pressure-pulp_wars-9s01):
every land unit has one job (a village, an invader, the frontier, or a known
enemy city) and walks the land route to it, in every match. The second pass
(`pulp_wars-9s0.8`) is
[summarized below](#second-pass-savings-hunts-and-sieges-pulp_wars-9s08):
savings for the Chivalry-tier unit and Chivalry, Spitters, hunts of
high-value units, sieges of a defended center, the Tractor Beam, and the
Mammoth. The siege of a single-file front (`pulp_wars-68k.6`,
`src/ai/v7-chokepoint.ts`) is
[summarized below](#siege-of-a-single-file-front-pulp_wars-68k6): where the
only land route to the nearest enemy city is a one-tile corridor under a
fortified position, one melee unit holds its head, the siege units fire
from tiles that do not block the lane, all fire goes to one defender, and
the seat commits at odds it otherwise refuses once the defender is wounded
or its own Coins pile up; a board without such a front decides as before.
Revision 12 adds a free opening research
choice (`src/ai/v7-opening.ts`: a deterministic score of the explored tiles
within Chebyshev 2 of the original capital, researched first on the opening
turn) and Raider Escape handling (an escape Move is used only toward a
strictly safer visible tile while visible enemies threaten the Raider); see
[current rules §16](../product/RULESET_7_CURRENT.md#16-normal-ai-summary).
Revision 16 ([section 3.6](../product/RULESET_7_REVISION_16.md#36-normal-ai-opening),
`pulp_wars-wwc`, every faction) puts growth first: when offered Gathering,
Hunting, or Shorecraft unlocks at least two visible growth resources (Fruit,
Game, Fish) in the original capital's own territory, the free opener is the
one with the most (ties by technology order; reported score 1000 + count),
otherwise the revision-12 scores apply. While that capital is level 1, a
ready growth harvest in its territory scores at least priority 1212 and
research, training, and construction (`BUILD_*`) that would score at or above
it drop to 1211; the naval Coin reserve never filters such a harvest. Attacks,
captures, Rally, Tend, and movement keep their priorities. With maps that
guarantee two growth resources of one kind (revision 16 §3), every Normal
capital of seeds 0–19 of every 1v1 11/14 cell (Human mirror and both mixed
orders) reached level 2 on its owner's first turn. It does not read an
opponent's private research, economy, unexplored terrain, or authoritative
state. Enemy threat reach resets the enemy's activation for its next turn;
friendly replacements and screens use their current activation. Known terrain,
occupancy, range, minimum range, move-then-primary limits, ZOC projection,
unit form, and capture timing determine whether a city is actually threatened.

The tactical context reserves distinct useful city approaches, keeps a sole
effective defender on a threatened center unless a current legal replacement
can take over, and rejects harmful attacks unless the public projection proves
a city save, a lethal follow-up/capture line, or greater realized target loss
than the sacrificed unit. Catapults require a reachable land-form screen;
Guards prefer defense; Knights and Raiders value flanks and capture openings;
Captains compare Rally and Tend; wounded units compare recovery and owned
Windmill staging (every unit a Windmill heals, `windmillHealsUnitV7`: since
`7r118`, `pulp_wars-a7eb`, a Dwarf construct too; never a daemon). Shared land training, every assigned naval dock, and Land
Grant compete as one city action after reserve, capacity, and displacement
eligibility are applied. Existing Ports and Shipyards are not torn down for a
coastal rebuild; Shipyard uses its direct upgrade command.

Normal also preserves established Windmills, Sawmills, Forges, Workshops,
Markets, and Monuments. Public one-step planning intentionally ignores current
technology, Coin, and offer gates, so it cannot safely justify demolishing a
one-per-city building for an immediate replacement. The policy may still
Redevelop a Farm, Lumber Camp, or Mine when the public plan identifies a useful
different result that the seat can build now (see
[the Redevelop and rebuild cycle](#the-redevelop-and-rebuild-cycle-pulp_wars-9s09)).
This policy limitation does not change Redevelop legality: Normal does not
relocate established one-per-city buildings.

Road planning selects one public original-capital-to-city corridor with at most
eight missing Roads and builds the next tile from the connected side. Target
utility includes the two live-Population endpoints, the public Commerce land
trade Coin when researched, published city/Market income, and a conservative
movement-shortening proxy: twice the unroaded direct distance minus completed
corridor length, floored at zero. This proxy decreases for detours; it is not an
exact marginal travel-time simulation. A disconnected or scattered Road is not
a productive candidate.

`NormalPolicyWorkV7.advanceWork(n)` exposes exact deterministic work units.
Budget one advances one command/planning operation, path expansion,
unit/objective comparison, or candidate score step. `runSlice(milliseconds)`
retains the browser wall-time yield API, but elapsed time never enters scores,
ordering, or ties. After public command generation, the work object prepares
an exact per-decision lookup context, then naval, hostile-threat, and tactical
facts before spatial planning. The lookup context indexes public cities,
units, stats, and actual MOVE destinations and memoizes combat facts and reveal
checks only for that immutable view. Projected views and transformed unit
objects fall back to their own public data. Its record-by-record preparation is
charged to the same deterministic work budget. The policy omits
only commands that those facts prove the policy will reject unconditionally:
Roads outside the next canonical corridor tile and Redevelopment of the
established buildings listed above. Base economic potentials are still fully
prepared, every potentially scored command is planned, and scoring retains the
original ready-command order. Diagnostics publish offered and planned
candidate counts, total-work, phase-work,
naval/threat/Road path expansion, and replacement-path validation counts with
finite ceilings derived from public cells, units, objectives, candidates, and
the eight-Road limit. Construction and final sorting are bounded setup/finish
overhead outside the score and never depend on elapsed time.

The validation harness separately keeps a one-entry public metric cache. It
reuses a post-command view and threat set only when the next metric request has
the identical frozen state object and actor. This avoids duplicate validation
work without changing production policy work, commands, or metric definitions.

Public planning additionally reuses at most 24 completed stable-fact entries
across reconstructed equal views. Its collision-free public key covers every
planning dependency, and hits still scan current facts and reconstruct current
candidate objects incrementally. Diagnostics therefore report physical work:
a warm equal-view decision can use fewer operations than its cold counterpart
while returning the same potentials, scores, ordered tuple, and command. The
cache boundary and exact key are documented in
[Ruleset 7 public planning work](PUBLIC_PLANNING_V7.md).

The same-rules validation baseline remains commit
`2a3c029f92a63ea33c7164b05ad0a91d134c1e7b`, whose `src/ai/v7.ts` SHA-256 is
`37c5cebe79cc30939a8a7ce15ab0b83cfac6a6a220add8f57f85f6a2e1d72e73`.
The validation loader reconstructs that source only for tests and benchmarks;
historical policy code is not shipped in production. Current commands,
evidence, caps, and limitations are documented in
[Ruleset 7 tactical AI validation](../validation/RULESET_7_TACTICAL_AI.md).

The older merged-industry policy notes below are retained implementation
history and do not override the
[current Human technology graph](../product/RULESET_7_CURRENT.md#62-technology-tree)
or the revision-11 AI contract.

## The scale mode for huge seats (`pulp_wars-z6za`)

User, 2026-10-25: once a seat has a huge army its turns are slow; a
heuristic that kicks in from some number of units or cities may make it
slightly dumber. A seat with more than `SCALE_MODE_UNITS_V7` (40) units or
more than `SCALE_MODE_CITIES_V7` (14) cities decides in the scale mode
(`src/ai/v7-scale.ts`); a smaller seat decides exactly as before. Every
decision is still a pure function of its public view.

- **The window.** The own units are ordered by how near they stand to a
  visible hostile unit or a hostile city (ties by unit id). A decision
  offers the policy the commands of the first `SCALE_WINDOW_UNITS_V7` (6)
  units that can still act (any command but Wait and Disband), the units
  on own city centers with a free unit slot (while one stands there the
  city cannot train), and every command that belongs to no unit. The
  policy scores that subset with its ordinary rules. A unit that acts
  drops out and the next one comes in, so the front acts first and the
  rear follows. When the best command of a window is End Turn while a
  later unit can still act, the next window decides (an idle unit is
  passed over); End Turn comes only when no window has anything better.
- **The window's view.** The decision reads a copy of its view that
  offers only the window's commands (`restrictPublicCommandsV7`), so no
  preview enumerates the whole army; the commands are the ones full
  enumeration offers (`queryOfferedUnitCommandsV7`).
- **No Redevelop.** The seat never Redevelops (its previews and plan cost
  every decision; the policy rarely took one).
- **The local plan.** The placement plan re-scores a candidate's next
  placements only within two tiles of it
  (`createPublicPlanningWorkV7(..., { local: true })`). Since
  `pulp_wars-3s1c` every plan does this and its scores are exact.
- **Replacement paths.** A defender of a threatened city has its
  replacement search run for its first Move only; its other Moves share
  the answer.

What it gives up: units outside the window are not offered while the
window acts (a Catapult behind the line may wait for its screen, a rear
unit moves after the economy) and Redevelop. Measurements and the quality comparison:
[PERFORMANCE.md](PERFORMANCE.md#the-scale-mode-for-huge-seats-bead-pulp_wars-z6za).

## Campaign: expansion, exploration, and standing pressure (`pulp_wars-9s0.1`)

A playtest found the policy passive: it sent a unit or two, lost them, and
left the player alone for ten turns; it fought a neighbour next door and
stayed out across any gap. Measurement
([the telemetry](HEADLESS_SIMULATION.md#normal-ai-pressure-telemetry-pulp_wars-9s01),
results [below](#measurements)) traced that to movement and targeting, not
to spending:

- every unit moved greedily by Chebyshev distance
  (`tacticalMovementObjectiveValueV7`, `movementObjectiveValue`), so it
  stopped in front of a lake or a mountain range with the objective beyond
  it; with no objective, every unit walked to the same nearest unexplored
  tile, and a seat with sixteen units had not found an enemy nine tiles
  away by round 30;
- each unit took the objective with the best `30 − 4 × distance` score
  (`tacticalPlanWorkV7`), so with two enemies every unit went for the nearer
  one, and a seat whose nearest known enemy city was nine or more tiles away
  had units at that front on a tenth of its turns;
- a Raider within two tiles of the seat's richest city outranked any march
  (`scoutPicketValue`, priority 710 over 700), so Raiders, the fast units,
  circled home all game;
- a visible enemy boat or one own transport made the naval plan active
  (`navalPlanWorkV7`), which drew every land capturer to the Ports (820 and
  1300 over 700); a transport with no way forward waited at sea for the
  rest of the match and kept the plan active, and Patrol Boats filled the
  unit slots;
- units around a besieged own city did not engage: all of them held the
  city as their objective and stood next to it;
- units left as soon as they were trained, one at a time.

The enemy was never forgotten: a city on an explored tile stays in the view
for the rest of the match. Spending was not the cause either: from round 1
about a fifth of the Coins spent go to units, the bank stays near zero until
round 30, and a freed unit slot is refilled at once.

The policy now gives every own land unit one **job** per decision
(`src/ai/v7-campaign.ts`, built in `tacticalPlanWorkV7`) and follows the
breadth-first land route to it over explored, enterable tiles (units are
not walls; Mountains need Engineering; allied territory is closed). A unit
with no route keeps the old straight-line objective, and the naval plan
keeps the units with no job on land. Everything reads the public view only:
explored tiles and their territory owner, cities on explored tiles, visible
units, treasure chests, own Ports, and the seat's own free unit slots. It
adds no PRNG use, no elapsed-time input, and no work units (at most a few
dozen searches per decision, inside the tactical step).

Units that keep their old objective: the unit on an own city center while a
hostile land unit is visible within three tiles (the garrison), and a
defender-role unit whose objective is a threatened own city (it still takes
the defence job below when an invader is in reach). Every other land unit
takes the first job that applies:

1. **Scout** (while no enemy city is known). The first scout goes before
   anything else, to the nearest explored land tile next to an unexplored
   one, first among those within three tiles of enemy territory whose city
   has not been seen or of a visible enemy unit.
2. **Expansion.** Each explored, unclaimed village gets the nearest
   capture-capable unit by route, then each treasure chest a capturer
   within six route steps. A capturer on its way to a village is not called
   back.
3. **Defence.** Each visible hostile land unit within two tiles of an own
   city center is engaged by attack-capable units within six route steps:
   up to three while no enemy city is known, one once there is a city to
   march on (the others counterattack).
4. **Exploration.** Before contact a second scout takes a stretch of
   frontier at least four tiles from the first, and the other capturers
   follow the first scout, so what it finds meets a group. After contact
   one scout keeps exploring. A scout is the fastest capturer, then the
   oldest. (An army seat chooses the frontier, the number of scouts, and
   the moment to stop by
   [the exploration plan](#the-exploration-plan-pulp_wars-nc6).)
5. **Pressure.** Every other unit marches on its nearest known enemy city by
   route (City Walls count as two extra steps). With several hostile seats
   in reach, each seat gets at least a pair of units, as far as the army
   goes round, taken from the seat with the most. A known city stays a
   target for as long as it is hostile, whatever was lost there. Where the
   naval plan's sea route to its target is more than three steps shorter
   than the walk, the capturers bound for that target get no job on land
   and sail, as before (since `pulp_wars-eru` only those whose own way by
   sea is that much shorter than their own walk; see "One landmass" below).

**Waves.** A unit within two tiles of an own city center (home) does not
leave the home zone until three units for its target are home; fewer when
the seat has no free unit slot left to train them, and only the target with
the most units waits for new ones. It leaves at once when two or more units
for that target are already out, or when the target is within five route
steps of an own city (next door there is nothing to wait for). Units never
wait near the enemy: a staging ring three tiles from the target was
measured and dropped, because the defenders picked the waiting units off.

**Assault.** The endgame's combined attack on the defender of a city center
(this attack and the other offered attacks kill it, and a fresh capturer
stands next to the center) is allowed on every city the campaign marches
on, at the endgame's priorities 1344 and 1343.

**Military share.** While an enemy city is known and fewer than two thirds
of the seat's unit slots are filled, land production (`TRAIN`, `LAY_EGG`)
takes priority 1205: before every economic action except one that reaches a
city level (1210) and the opening growth harvest (1212), so losses at the
front are replaced first. Above that share it keeps priority 1080.

**Naval plan.** A unit with a job never boards and is not drawn to a Port.
An embarked unit is stranded when it has not moved, has no Move that makes
route progress or reveals a tile, has no planned landing on offer, and the
plan is not holding it off a target that an own or allied capturer is
taking. It lands (priority 810) on an offered tile from which a village or
a known enemy city can be walked to, and takes that job ashore. Beyond two owned naval
units the seat trains only the naval role its plan asks for, in every match
(the revision-14 rule for Undead matches). Since the naval branch engine
(`pulp_wars-5ti.2`, `7r43`) Submarines count among those naval units; the
plan never asks for one, and the policy does not yet use the Ram, Board, or
Submarines on purpose
([naval branch overlay, section 13.1](../product/RULESET_7_NAVAL_BRANCH.md#131-seafaring-seats-bead-5ti4),
`pulp_wars-5ti.4`; the seafaring seats play them since that bead,
[below](#the-seafaring-seats-pulp_wars-5ti4)). Since the frozen sea
(`pulp_wars-5ti.3`, `7r44`) an Ice Folk seat has no ships and makes no
naval plan; since `pulp_wars-5ti.5` it crosses water by its ice plan, and
every seat's threat estimate treats ice as ground for the land units that
walk on it (since `7r132`, `pulp_wars-y242`: an Ice Folk unit, a walker, or
a flyer; a ground unit of another faction never reaches onto ice, where
it slipped one tile before), gives an icebound unit no threat, and follows
an Ice Folk unit's slide
([the frozen sea](#the-frozen-sea-pulp_wars-5ti5)). The plan still becomes active
only as before, so a seat with objectives on its own land does not start an
invasion across the water; see the limits below.

**Landing discipline** (`pulp_wars-ykw.7`). On the village-dense boards of
`pulp-wars-poc-7r40` a seat landed a whole army for two or three villages
and re-embarked the units that found nothing to do, and a unit could board,
be landed beside the tile it had left, and board again. Three rules, all
read from the public view:

- **A landmass takes no more landings than it has work.** When the plan's
  target is a neutral village on a landmass without a hostile city, and
  the viewer's and its allies' land capturers on that landmass are already
  as many as its known uncaptured villages, the plan holds its transports
  (as it does while a capturer stands on the target) instead of landing
  more.
- **A capturer that can walk to an endgame target does not board**: the
  endgame plan has a public land route from its tile.
- **The endgame lands a transport only by a real target city**: the
  landing tile's route (three steps at most) must end on a visible target
  city. While the endgame plan only searches (its routes end on unexplored
  tiles) a transport keeps exploring by sea.

The naval plan is inactive on Dry Land, so a Dry Land match plays exactly
as before (20 matches on 11 x 11 and 14 x 14 compared hash for hash).

**One landmass** (`pulp_wars-eru`). The three rules above stopped the
cycle where the target is overseas (Continents). On Pangea and Lakes the
target is usually on the unit's own landmass, and a unit still boarded,
stepped off one tile on, and boarded again. The cause, read from the
scoring and reproduced on hand-built boards:

1. The plan called the sea the shortcut when the best public water route
   from any Port or future Port surface, Deep Water included, was more than
   three steps shorter than the walk of the capture unit nearest the target.
   Then every capture unit bound for that target got no job on land.
2. A unit with no job boarded at any own Port in reach (priority 1300),
   whether or not that Port's water led to the target: a Port on a pond or
   on another lake, or a crossing that needs Navigation the seat does not
   have.
3. Aboard with no way forward it was a stranded transport, and a stranded
   transport lands (priority 810) where a village or an enemy city can be
   walked to. On one landmass that is every tile at home, so it stepped off
   beside the Port.
4. On land it had no job again, and boarded.

The rule now, for every water map type: **a unit that can walk to the
plan's target goes by sea only from a Port whose water route the seat can
sail today, and only when that way is shorter than its own walk by more
than three steps** (`navalSeaRouteBeatsWalkV7` in `src/ai/v7-naval.ts`:
the distance to the Port, the water route from the Port, and the walk from
the landing coast, against the public land route from the unit's tile).
It decides four things:

- **Boarding.** A boarding Move is a candidate only at such a Port. A unit
  does not board for a hop, at a Port on other water, or before the
  technology that opens the crossing.
- **Jobs.** Only the units that sail by this rule get no job on land; the
  others keep their campaign job and walk (`CampaignFactsV7.sails`). While
  the seat has no Port it can sail from, every unit walks, and the plan
  still researches and builds toward one.
- **The way to the Port.** A unit without a job is drawn only to a Port it
  would board at.
- **A stranded landing.** A stranded transport does not step off onto a
  tile from which it would board again (a transport held up behind its own
  ships waits aboard); where it would not, it lands and takes its job
  ashore, as before.

The policy keeps no memory between turns, and this rule needs none: every
term is counted from the tile the unit stands on, against the plan's
target, both public. Walking toward the Port keeps the answer yes (the way
to the Port shortens by a step, the walk by at most a step); walking toward
the target keeps it no; and a unit landed beside its target has a walk of
the coast distance or one more, which no sea route beats by the margin. So
a landed unit boards again only when the target changes or the known board
does. A unit that cannot walk to the target (it is overseas from its tile),
and every unit while the plan has no target and explores by sea, boards at
any active Port as before: the Continents invasion is unchanged. A scout
has a job and never boards, as before.

Checks: `tests/unit/ruleset-v7-landing-discipline-ai.test.ts`, on the
authored boards of `tests/fixtures/v7-coast-hop.ts` (a lake with a pond, a
bay with a Deep Water crossing, a coast with a village, a canal) and the
strait of the naval branch; each asks for two or three decisions of one
unit, applying the policy's own command in between. No match was played.
`npm run validate:ruleset7-naval-playable` fails again on a landing and
embark oscillation on every map type (it had been a warning outside
Continents since `pulp_wars-if6`); the validator was not rerun for this
bead (simulations are run when the user asks).

Not done then: while every own capture unit was aboard, the plan ordered
its targets by board position, not by distance, so the target could change
when the last unit boarded (since `pulp_wars-9s0.14` the order is counted
from the own cities: see the
[third pass](#third-pass-overseas-invasion-mind-control-the-witch-thin-armies-pulp_wars-9s014-pulp_wars-9s017));
and a transport still returns to land beside a walkable village another
unit is nearer to.

A Raider pickets its richest city only while a threat to an own city is
visible, and a screen does not step back from its job to stand next to a
ranged unit.

### Measurements

Before is main `a158cfd` (`pulp-wars-poc-7r21`), after is this change; both
ran the same seeds with the telemetry script (Rival, Normal, auto board
sizes unless stated). The **turtle** sets put a defender that never leaves
home on seat 0 (`--turtle`); its view counts hostile land units in or next
to its territory at the end of each of its turns.

```bash
npx tsx scripts/ruleset7-ai-pressure-telemetry.ts --turtle --pairings HH,HU,HG,HD --sizes 14 --seeds 3 --max-rounds 80
npx tsx scripts/ruleset7-ai-pressure-telemetry.ts --turtle --pairings HH,HU,HG,HD --sizes 20 --seeds 1 --max-rounds 80
npx tsx scripts/ruleset7-ai-pressure-telemetry.ts --turtle --pairings HUGD,HDGU,HGUD --seeds 3 --max-rounds 80
npx tsx scripts/ruleset7-ai-pressure-telemetry.ts --pairings HU,UH,UU,HH,GH,HG,GU,UG,GG,DH,HD,DU,UD,DG,GD,DD --seeds 3
npx tsx scripts/ruleset7-ai-pressure-telemetry.ts --pairings HUGD,DHUG,GDHU,UGDH --seeds 2 --max-rounds 120
```

The turtle's view (pressed: turns with at least that many hostile units at
its border, from the first such turn on; calm: its longest run of turns
with none):

| Set                 | Policy | Matches | First pressed (never) | Pressed 1+ |    2+ | Longest calm, median / p90 | Calm runs of 5+ per match | Turtle defeated | Round cap |
| ------------------- | ------ | ------: | --------------------- | ---------: | ----: | -------------------------- | ------------------------: | --------------: | --------: |
| 1v1, 14 x 14        | before |      60 | round 20.5 (2)        |      50.4% | 31.5% | 2 / 46                     |                      0.55 |              40 |     23.3% |
| 1v1, 14 x 14        | after  |      60 | round 18 (1)          |      62.2% | 37.2% | 2 / 18                     |                      0.43 |              41 |     15.0% |
| 1v1, 20 x 20        | before |      20 | round 16 (5)          |      57.0% | 37.1% | 4 / 29                     |                      0.80 |               5 |     65.0% |
| 1v1, 20 x 20        | after  |      20 | round 24 (0)          |      73.5% | 58.7% | 1.5 / 34                   |                      0.25 |               8 |     45.0% |
| Four seats, 16 x 16 | before |      45 | round 14 (3)          |      53.2% | 34.6% | 4 / 34                     |                      0.80 |              25 |     44.4% |
| Four seats, 16 x 16 | after  |      45 | round 14 (1)          |      62.3% | 43.1% | 2 / 32                     |                      0.56 |              32 |     28.9% |

The AI seats (front: turns after first contact with at least one own land
unit in or next to enemy territory; free: the turns with no hostile land
unit within two tiles of an own city):

| Set                         | Policy | Seats | First siege (never) | Front 1+ | Free front 1+ | Longest quiet, median / p90 | Free quiet of 4+ (seats) | Front at gap 6-8 | at gap 9+ |
| --------------------------- | ------ | ----: | ------------------- | -------: | ------------: | --------------------------- | -----------------------: | ---------------: | --------: |
| Turtle 1v1, 14 x 14         | before |    60 | round 28 (11)       |    61.9% |         73.4% | 2 / 26                      |                    21.7% |            86.3% |         - |
| Turtle 1v1, 14 x 14         | after  |    60 | round 28 (9)        |    68.7% |         79.5% | 2 / 15                      |                    18.3% |            93.8% |      100% |
| Turtle 1v1, 20 x 20         | before |    20 | round 32 (3)        |    74.3% |         76.9% | 3 / 51                      |                    30.0% |            94.9% |         - |
| Turtle 1v1, 20 x 20         | after  |    20 | round 29.5 (0)      |    93.8% |         95.0% | 2 / 5                       |                     5.0% |            96.7% |         - |
| Turtle four seats           | before |   135 | round 15.5 (31)     |    70.0% |         67.8% | 4 / 15                      |                    30.4% |            58.0% |      9.2% |
| Turtle four seats           | after  |   135 | round 15 (32)       |    70.5% |         71.4% | 3 / 11                      |                    23.7% |            61.2% |     56.3% |
| AI v AI 1v1, 11 and 14      | before |   960 | round 19 (258)      |    67.6% |         79.4% | 3 / 11                      |                    16.6% |            72.8% |     66.4% |
| AI v AI 1v1, 11 and 14      | after  |   960 | round 17 (264)      |    68.3% |         77.3% | 3 / 9                       |                    15.0% |            70.3% |     55.0% |
| AI v AI four seats, 16 x 16 | before |   160 | round 17.5 (28)     |    70.1% |         68.7% | 5 / 16                      |                    35.6% |            62.0% |     11.0% |
| AI v AI four seats, 16 x 16 | after  |   160 | round 14 (38)       |    75.3% |         79.6% | 4 / 10                      |                    21.3% |            69.0% |     64.9% |

Matches (no errors or stalls in any set):

| Set                         | Policy | Matches | Median rounds | p90 | Round cap |
| --------------------------- | ------ | ------: | ------------: | --: | --------: |
| AI v AI 1v1, 11 and 14      | before |     480 |            29 |  51 |      1.3% |
| AI v AI 1v1, 11 and 14      | after  |     480 |            29 |  49 |      2.1% |
| AI v AI four seats, 16 x 16 | before |      40 |            53 | 121 |     32.5% |
| AI v AI four seats, 16 x 16 | after  |      40 |            46 | 121 |     17.5% |

Win rates over the decided mixed 1v1 games (final balance is
`pulp_wars-0hi.3`): Human 44.4% before, 36.0% after; Undead 58.2%, 50.0%;
Goblin 46.4%, 48.0%; Dinosaur 51.1%, 66.1%. Dinosaurs gain against every
other faction (against Humans 58.3% to 71.2%, Undead 46.6% to 67.8%,
Goblins 48.3% to 59.3%).

Spending did not move much: of the Coins spent in rounds 1-10, 11-20, and
21-30 units take 21.6%, 25.4%, and 23.6% (before: 20.1%, 24.8%, 22.6%);
research takes about 40% and the economy about a third. Armies are the same
size (median 5, 7, 7 units in rounds 10, 15, 20). Embarked units that did
not move fell from 5.8% to 2.1% of unit-turns (9.8% to 3.9% with four
seats), and idle units at home from 9.4% to 4.5%.

Cost: on the retained late view
(`npx tsx scripts/benchmark-ruleset-v7-normal-policy.ts`, three runs each on
the development machine) the sliced decision takes 16.4 to 17.6 ms (before
15.4 to 17.7 ms) and the synchronous one 2.6 to 3.2 ms (2.4 to 3.0 ms); the
largest 8 ms slice is 8.2 ms and none exceeds 16 ms.

Limits measured after the change:

- **Close starts.** With the capitals seven or eight tiles apart (Pangea,
  14 x 14) the turtle is pressed on 47.5% of its turns (before 46.6%) and
  loses in 3 of 12 games (5 of 12). When the nearest enemy city is four or
  five tiles from an own city, the seat has a unit at the enemy border on
  half of its turns (50.7%, before 43.8%), against 92% or more at every
  other distance. At that range an enemy unit stands within two tiles of
  one of the seat's cities on 58% of its turns (8% at a gap of six to
  eight), and its units fight there; on its other turns it is at the enemy
  border 73% of the time (before 62%).
- **Water.** A seat with any objective on its own land still does not start
  an invasion across the water (the naval plan becomes active as before).
  On Continents with four seats the turtle is pressed on 42.6% of its turns
  (47.9%), and on the 20 x 20 Archipelago on 16.6% (43.1%, four games).
- **Units and Coins.** The military share of spending is unchanged, and the
  policy still buys the cheapest unit that fits as soon as a slot frees: it
  never saves for an expensive unit or a technology.
- **After a lost front** the seat is back within two turns at the median
  (p90 5, before 7), but in a third of the AI-v-AI cases it never comes back
  before the match ends (341 of 1,584; before 326 of 1,544). Most of those
  seats are losing the match.

## Second pass: savings, hunts, and sieges (`pulp_wars-9s0.8`)

The [campaign](#campaign-expansion-exploration-and-standing-pressure-pulp_wars-9s01)
left the limits listed above, and the Martian and Ice Folk balance passes
added three more. This pass adds the rules below. Like the campaign they read
only the public view and public previews, add no PRNG use, no elapsed-time
input, and no work units. The savings plan and the siege apply in every
match; the other rules need the unit or faction they name.

Every candidate rule was measured head to head against the policy before
this pass (main `edf0d1d`): the same seeds in both seat orders, on Dry Land
unless stated, with every other new rule switched off. A rule was kept only
when it won, or was neutral and moved the measured problem; four were
dropped (below).

**Savings** (every faction). The policy spent every Coin the moment it had
it, and its production value (HP minus twice the cost) rated the
Chivalry-tier unit at or below zero, so Knights, Scrap Buggies, and T-Rex
Eggs were never produced. While the seat is at war, no own city is
threatened, and it fields at least three attack-capable land units, it now
has one savings goal: the Chivalry-tier unit (the `KNIGHT` role) once
researched, while it has fewer than two of them and an own city has the
slots; otherwise Chivalry itself once its prerequisites are researched. The
goal must be affordable now or within two turns of the public city income.
An affordable goal is bought first (priority 1206, above the economy and the
at-war training at 1205; level-ups at 1210 stay first), and the goal unit
wins its city's production choice without the per-Coin penalty (it is
valued at its HP plus 30). An unaffordable goal holds: other land and naval
training waits (except in a threatened city, or a Patrol Boat against
visible naval danger), and research or construction that would leave fewer
Coins than the goal costs waits (never a city level-up or the opening growth
harvest). A Dinosaur seat at war also gains a Spitter bias (+16) while it
has fewer than two Spitters (Acid ignores cover and fortification).

**Hunt** (against a Witch, Brain, Necromancer, or Projector). The kill and
focus rules ranked only attacks already on offer. A visible hostile land unit
with Blizzard, Cold Snap, Mind Control, Raise Dead, or Force Field is now
hunted when up to five own units that can hit it this turn (an offered
attack, or a Move into its attack band by a ready unit that may attack after
moving, one unit per tile) project at least its HP between them, each hit
projected from the tile it is made from (Snow cover and the Blizzard halving
of a shot included) on the HP the earlier hits leave. A hunter's Move into
the band goes at 1177 (above the routine Moves, exempt from the Cold Snap
reach and sluggish rules, the safest tile first), its attack at 1178 (a kill
at 1182), and it is never filtered as a low-value attack.

**Siege** (every faction). Many losing seats never captured a city: the
combined attack on a center's defender counted only the attacks already in
reach. The defender on the center of a city the campaign marches on (or an
endgame target) is now hunted the same way, while a capturer can take the
cleared center: a capture-capable unit within two tiles that has not moved
and is not a hunter, or a melee hunter that can capture (a melee kill
advances onto the center).

**Tractor Beam and Mammoth.** The Tractor Beam gains two pulls at 1150: a
hostile unit pulled where the army's other attacks (not the Mothership's
own) take at least half of its HP and Shield, and a hostile land unit
pulled away from an own city center it stands next to. A ready Mammoth gains 4 per flank victim for a Move to a
tile where its Sweep hits a flank, and with no flank hit on offer where it
stands such a Move goes at 905, above the chips, outside visible lethal
reach.

### Second-pass measurements

Head to head, new rules against the policy before (decided games):

| Rule                                       | Set                                                          | Games | New wins   | What moved                                                                                                                                                                                                                                                                                         |
| ------------------------------------------ | ------------------------------------------------------------ | ----: | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Savings (unit, Chivalry, Spitter)          | six mirrors, 14 and 16, 8 seeds                              |   189 | 95 (50.3%) | Chivalry-tier units trained in 54 of 192 new seat-games (base 10 of 192): Knights 53 (0), Vampires 77 (33), T-Rex Eggs 38 (0), Scrap Buggies 12 (0), Motherships 30 (14); Spitter Eggs 39 in 14 seat-games (7 in 6); military share of spending 16.4% (13.4%) for Humans, 22.2% (20.1%) for Undead |
| Hunt                                       | Ice, Martian, Undead mirrors and four mixed pairs, 11 and 14 |   144 | 71 (49.3%) | High-value kills 61 (base 56): Projectors 23 (20), Brains 4 (3), Witches 14 (13)                                                                                                                                                                                                                   |
| Siege                                      | six mirrors, 11 and 14, 5 seeds                              |   120 | 68 (56.7%) | city captures 199 (165); seat-games with a capture 79 (69)                                                                                                                                                                                                                                         |
| Brain stalk, Tractor Beam, Mammoth         | Ice and Martian mirrors and mixed pairs, 14 and 16           |   127 | 64 (50.4%) | Mind Control in 11 of 26 Brain seat-games (10 of 26), Tractor Beam in 7 of 11 Mothership seat-games (5 of 11), a flank hit in 13 of 21 Mammoth seat-games (12 of 21)                                                                                                                               |
| All kept rules                             | six mirrors, 11 and 14, seeds 0-4                            |   119 | 66 (55.5%) |                                                                                                                                                                                                                                                                                                    |
| All kept rules                             | six mirrors, 14 and 16, seeds 5-9                            |   117 | 59 (50.4%) |                                                                                                                                                                                                                                                                                                    |
| All kept rules                             | six mirrors, Pangea 14                                       |    48 | 25 (52.1%) |                                                                                                                                                                                                                                                                                                    |
| All kept rules, after the Rift (`d8ed16d`) | six mirrors, 11 and 14, seeds 0-4                            |   119 | 66 (55.5%) |                                                                                                                                                                                                                                                                                                    |
| All kept rules, after the Rift (`d8ed16d`) | six mirrors, 14 and 16, seeds 5-9                            |   118 | 61 (51.7%) |                                                                                                                                                                                                                                                                                                    |

Together the kept rules won 125 of 236 decided Dry Land games (53.0%)
before the Rift landed (the six mirrors at 14 and 16 and on Pangea were
measured with the Brain stalk, which only changes Martian games; the Martian
mirrors were re-run without it), and 127 of 237 (53.6%) after it (the
Martian mirrors and the Martian balance pairings re-run with the final
Tractor Beam rule gave the same results).
Seat-games with a city capture rose to 143 of 240 (129), and the
Chivalry-tier unit was trained in 51 of 240 new seat-games (11 of 240). In
the post-Rift games a decision took 13.0 ms at the mean (12.0 ms before) on
the development machine with four matches running.

Dropped, measured and not kept:

- **A Brain stalk.** A ready Brain with no Mind Control target closed on
  the nearest weak hostile unit within six tiles (1101). Head to head it was
  neutral (in the table above with the Tractor Beam and Mammoth), but Mind
  Control was used in 17 of 50 Brain seat-games of the coarse balance run
  (34%) against 18 of 46 (39%) before: the weak units it stalked kept out of
  reach. Without it the rate is 18 of 50 (36%).
- **A close-in Move toward a high-value unit** (1096, within four tiles of a
  firing position): 64 of 143 (44.8%); the units walked into the enemy army
  (a Goblin seat lost all eight 14 x 14 games to Martians).
- **A contested-border push.** At a gap of four or five tiles the units are
  not held back: at the end of the turn most of the seat's units off the
  front have an attack job and moved that turn, two to four tiles from the
  target (a diagnostic of 12 Pangea 14 x 14 games). Two pushes were tried:
  a city that outnumbers the invaders near it by two sends its spare
  defenders out after the invaders have their responders, and no wave waits
  for a target within five tiles (Chebyshev) of an own city. Head to head
  57 of 120 (47.5%) on Dry Land and 24 of 48 on Pangea; at the 4-5 gap the
  turtle set's front share went from 57.1% to 55.6%. Neither moved the
  problem.
- **An overseas front.** Starting the naval plan when a known hostile city
  is overseas and no hostile city can be walked to (it waited for the last
  village), and a second front of two capturers by sea once the seat fields
  six: the 1v1 Continents and Archipelago games did not change at all (the
  plan was already active there), and on Continents with four seats the
  turtle was pressed on 44.0% of its turns against 50.8% before (its longest
  calm median 22 turns against 9): the capturers that sailed were missed at
  the land front.

Pressure telemetry, before (`edf0d1d`) and after the kept rules, with the
script of each tree:

```bash
npx tsx scripts/ruleset7-ai-pressure-telemetry.ts --turtle --pairings HH,HU,HG,HD --sizes 14 --seeds 3 --max-rounds 80
npx tsx scripts/ruleset7-ai-pressure-telemetry.ts --pairings HU,UH,HG,GH,HD,DH,HM,MH,HI,IH,UG,GU,DM,MD,IM,MI --maps dry-land --sizes 11,14 --seeds 2
```

| Set                             | Policy | Matches | Turtle pressed 1+ | Longest calm, median / p90 | Turtle defeated | Round cap |  Front at gap 4-5 | at gap 6-8 | Seats with a quiet run of 4+ |
| ------------------------------- | ------ | ------: | ----------------: | -------------------------- | --------------: | --------: | ----------------: | ---------: | ---------------------------: |
| Turtle 1v1, 14 x 14, five maps  | before |      60 |             61.8% | 1 / 15                     |              47 |     13.3% | 57.1% (604 turns) |      92.7% |                        31.7% |
| Turtle 1v1, 14 x 14, five maps  | after  |      60 |             69.6% | 1 / 15                     |              51 |      5.0% |       68.3% (417) |      91.5% |                        30.0% |
| AI v AI 1v1, Dry Land 11 and 14 | before |      64 |                 - | -                          |               - |        0% |                 - |      82.4% |                        39.1% |
| AI v AI 1v1, Dry Land 11 and 14 | after  |      64 |                 - | -                          |               - |        0% |                 - |      72.8% |                        36.7% |

The contested 4-5 tile gap, which neither push rule moved, improved with the
siege: the seat there is at the turtle's border on 68.3% of its turns
(57.1%), and the turtle falls in 51 of 60 games (47). Pangea 14 x 14 (the
close starts): the turtle is pressed on 68.4% of its turns (44.7%), its
longest calm run p90 is 8 turns (14), and it falls in 8 of 12 games both
times, in 20.5 rounds at the median (24); head to head on Pangea the kept
rules won 25 of 48.

The military share of spending (AI v AI, Dry Land) is 20.7%, 22.5%, 16.7%,
and 22.9% in rounds 1-10, 11-20, 21-30, and 31+ (before 20.7%, 21.7%,
15.3%, 17.1%); the mean bank at the end of a turn is 2.0 Coins (5.2). The
armies are smaller (median 5 units at round 20 and 6 at round 30, against 6
and 9): a Knight takes the Coins of three or four Fighters. On Dry Land the
share of turns with a unit at the front fell (66.1% against 70.7%; 72.8%
against 82.4% at a gap of six to eight), while the seats' longest quiet runs
did not change (median 2, p90 10 against 9).

Coarse balance (Dry Land, 11 and 14, six seeds per seat order: 24 games
per pair of factions; `scripts/ruleset7-undead-balance-matrix.ts --maps
dry-land --seeds 6` over the 30 mixed pairings), before and after, on the
`7r27` rules:

| Pair                | Before | After |
| ------------------- | ------ | ----- |
| Dinosaur v Martian  | 12-12  | 16-8  |
| Dinosaur v Goblin   | 11-13  | 14-10 |
| Dinosaur v Human    | 11-13  | 12-12 |
| Dinosaur v Undead   | 9-15   | 9-14  |
| Dinosaur v Ice Folk | 9-15   | 8-16  |
| Human v Ice Folk    | 10-14  | 8-16  |
| Human v Undead      | 9-15   | 10-14 |
| Human v Martian     | 12-12  | 12-12 |
| Goblin v Human      | 12-12  | 12-12 |
| Goblin v Ice Folk   | 10-14  | 9-15  |
| Goblin v Martian    | 10-14  | 11-13 |
| Goblin v Undead     | 9-15   | 11-13 |
| Ice Folk v Martian  | 12-12  | 15-9  |
| Ice Folk v Undead   | 15-9   | 15-9  |
| Martian v Undead    | 12-12  | 13-11 |

No pair moved past 70/30; Dinosaur over Martian (16-8) and Ice Folk over
Humans and Dinosaurs (16-8) are the widest. Ice Folk win 64.2% of their
mixed games (58.3% before), Dinosaurs 49.6% (43.3%), Martians 45.8%
(51.7%), Undead 51.3% (55.0%), Humans 45.0% (46.7%), Goblins 44.2% (45.0%).

The formerly missing units now appear (seat-games with one, of 120 per
faction): Knights in 14 (0), Vampires in 15 (3), Scrap Buggies in 14 (0),
T-Rex Eggs in 19 (0; against Humans, Undead, and Goblins an Egg in 13 of
72 seat-games and in 11 of the 13 that reached 35 rounds, before 0 of 18),
Motherships in 25 (22), Ice Folk Knights in 12 (10); Spitter Eggs were laid
41 times in 19 seat-games (13 in 9). The Tractor Beam was used in 13 of 23
Mothership seat-games of 35 or more rounds (6 of 18), Mind Control in 18 of
50 Brain seat-games (18 of 46), a Mammoth landed a flank hit in 55 of 96
Mammoth seat-games (50 of 97), and the Ice Witch was killed in 9 of 57 Witch
seat-games (9 of 56).

Cost: on the retained late view
(`npx tsx scripts/benchmark-ruleset-v7-normal-policy.ts`, three runs each)
the sliced decision takes 29.6 to 30.0 ms (main 29.4 to 30.9 ms) and the
synchronous one 4.7 to 5.9 ms (4.6 to 5.0 ms); the largest 8 ms slice is
9.4 ms (9.3 ms) and none exceeds 16 ms. The view's decision is unchanged.

## Third pass: overseas invasion, Mind Control, the Witch, thin armies (`pulp_wars-9s0.14`, `pulp_wars-9s0.17`)

**Status: built and proven on hand-built states; not measured in matches.**
The bead was written against the policy of the
[second pass](#second-pass-savings-hunts-and-sieges-pulp_wars-9s08) and
quotes its simulation numbers ("Mind Control 36% of Brain seat-games",
"Witch kills 9/57", "armies 6 to 5 at round 20"). Since then every faction
plays the army policy and the naval branch, the frozen sea, Frozen, and the
landing discipline were built. Each item was first checked against the code
and the documents as they are now; what still applied was built. By the
user's standing rule no match was played: no head-to-head, no validator, no
benchmark, no percentage. Every rule reads the public view and the public
previews, adds no PRNG use, no elapsed-time input, and no memory between
turns. No game rule and no number of the ruleset changed (the identity
stays).

| Item of the bead          | What was found                                                                                                                                                                                                                                                                     | What was done                                                                |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Overseas invasion         | Still open: the plan's target moved with the units, the landing coast could lie on water no transport reaches, a Port on other water was boarded at, and units sailed and landed one at a time.                                                                                    | The landing plan below.                                                      |
| Mind Control use          | The [Mind Control play](#mind-control-play-pulp_wars-b5f3) already takes the dearest unit, sets a target up, and approaches outside lethal reach. It did not ask whether the unit taken lives, and a Brain with a target in range took it from where it stood, in lethal reach.    | Hold, the safe step, and the escape of a Brain that controls a unit (below). |
| Witch kills               | Two readings. The bead's number counted how often a hostile Witch was killed: every army seat now plans a combined kill on every visible unit, and the Witch keeps her kill tier (1182); a test pins it. The other reading, the Witch's own set-ups, was broken by Frozen (below). | The Cold Snap set up on purpose (below).                                     |
| Army size under savings   | The savings goal of the second pass (a Chivalry-tier unit holds training) no longer applies to an army seat. Bodies first covered six factions; a Human and a Goblin seat still bought a due technology before units and kept Coins for one in a war, whatever the army's size.    | Bodies first for those two seats in a war (below).                           |
| The lone march (`9s0.17`) | Reproduced on a hand-built state.                                                                                                                                                                                                                                                  | One question for both rules (below).                                         |

### The landing plan

The [naval plan](#campaign-expansion-exploration-and-standing-pressure-pulp_wars-9s01)
(`navalPlanWorkV7` in `src/ai/v7.ts`) keeps its structure: one target, the
coast to land on, the water route to it, and the Port. Six things changed.

**1. One target, counted from home.** "Overseas" meant "on no landmass an
own capture unit stands on", and the objectives were ordered by their
distance to the nearest such unit. Both moved with the units:

- the unit that landed made its landmass "reachable", so the plan turned to
  the next overseas objective with the rest of the wave at sea, and once no
  transport was afloat the units at home stopped boarding while a single
  landed unit lived;
- with every capture unit aboard nothing was reachable and the order fell
  back on board position (the `pulp_wars-eru` note);
- with three or four seats the unit nearest to anything, and so the target,
  changed from turn to turn.

An objective is now overseas when it stands on no landmass with an own
city, and the order is the rank (a hostile city before a village) and then
the distance to the nearest own city center. Cities do not move: the target
changes when it is taken, when a city changes hands, or when the known
board does. A landmass without a hostile city whose known villages each
have a capture unit of the viewer or an ally on it already (the rule of
`pulp_wars-ykw.7`) is passed over while another overseas objective is
known. A landed unit keeps its campaign job ashore and does not board again
(`retainLandedUnitIds`, as before); the units at home keep boarding for the
same target.

**2. A coast the transports can reach.** The landing coast was the coast
tile of the target's landmass nearest the target, whatever water it lay on:
with a lake or a closed bay behind the target city that was the lake shore,
and no transport had a route. It is now the nearest coast tile on water
that a public water route joins to an own Port, a Port site of an own city,
or an own transport: by the water the seat can sail today when that coast
is at most `NAVAL_COAST_DETOUR_V7` (3) steps farther from the target than
the best coast over Deep Water, else by Deep Water too (Navigation is then
asked for, as before). With no such water known the old coast stands.

**3. The Port that serves it.** A Port serves the landing coast when a
public water route (Deep Water included) joins it to the water beside that
coast (`servingPortKeys`). For an overseas target a unit boards only at
such a Port. When the seat has Ports and none serves, and a Port site of
its own would (`portMissing`), nobody boards, the Coins of a Port are kept
(the reserve of a seat with no Port), and the offered site with the
shortest route is built at 1285 (`navalServingPortSiteV7`): a Port built
for its Fish on a pond or on another sea no longer takes the army aboard.
While no site would serve either (the sea is not known, or lies outside
every own territory) the old rule stands and any Port is boarded at. A
target the unit can walk to keeps the rule of `pulp_wars-eru`.

**4. A wave boards together** (`navalWaveWaitsV7`). A unit beside the Port
of an invasion waits while another sailor is on its way and fewer than
`NAVAL_WAVE_SIZE_V7` (3) have gathered: the sailors within 2 tiles of the
Port and the own transports within 4 of it (a wave that has begun to leave
is followed at once). A sailor is a capture unit without a campaign job
that would board at that Port (the nearest one it would board at); it is
on its way while it stands within 5 tiles, off every own city center, and
is offered a Move that ends nearer the Port. So the wait ends when the
others arrive, when none can come nearer, or when three have gathered, and
a seat with one free unit sails it alone. Nobody boards while the plan
holds its transports off a target that is being taken.

**5. A wave lands together** (`navalLandingWaitsV7`). One Port takes one
unit a turn, so a wave is strung out at sea. A transport with a planned
landing on offer beside a hostile city waits, in place, for the transports
within 3 tiles behind it that are still coming up (one that has moved this
turn, or one offered a Move along the route that the transport rules
allow). It lands at once when three transports have a landing on offer,
when an own land unit already stands within 2 tiles (the landing has
begun), when the visible enemies could sink it where it waits, or when
nobody close is coming. The units then come ashore in one turn, each on
the nearest free tile of the coast (the landing set was already rebuilt
after every landing). A village is landed on at once.

**6. The escort** is the rule the plan had: with no hostile ship in sight
the warships sail for the own transports (`fleetDistanceByKey`, 830), with
one in sight for it, and no unit boards under visible naval danger without
a Patrol Boat. A test pins it; nothing was added.

### Mind Control

All behind the Mind Control play (`mindControlPlayV7`), for a Martian seat:

- **Hold** (`mindControlHeldV7`). A unit is taken exhausted and stays on
  its tile. When the visible hostile units other than itself deal it its HP
  there (the danger estimate of any own unit, in the view as the Mind
  Control leaves it: it keeps its kind, so its own Defense and no Shield),
  it is only taken from the enemy: its value counts half
  (`MIND_CONTROL_UNHELD_VALUE_WEIGHT_V7` 5 a point against 10). Of two
  targets the Brain takes the one it keeps; a single target is still taken.
- **The safe step** (`MIND_CONTROL_SAFE_STEP_PRIORITY_V7` 1187). A Brain
  that has not moved, has a Mind Control on offer, and stands where the
  visible enemies kill it even with its best target taken from them first
  steps to a tile where they do not (counted the same way, with the best
  target in range from there taken), the best conversion first, and takes
  the unit from there (a Brain may move and then use Mind Control). Where
  taking the unit is what saves it, it takes the unit where it stands.
- **The escape.** A Brain that controls a unit, has nothing to take, and
  stands in lethal reach steps out of it (1150, by its retained value,
  which carries the controlled unit): the unit goes back to its owner the
  moment the Brain dies.

Left as it was: the value of a target (its kind cost and kills, less the
abilities it loses), the engine's own target test (a construct, a unit on a
Rift or a settlement, a two-slot unit, an unwounded unit, and a unit above
6 HP are no targets), one unit per Brain, the set-up hits, and the approach.
A Plague that would kill the taken unit is not counted.

### The Witch

Since Ice Folk Freeze (`pulp_wars-w49.37`) the Cold Snap reaches only the
eight tiles around the Witch, and her Move key kept "not adjacent to a
visible hostile unit" above her targets: she never stood where the Cold
Snap has a target, and stepped off an enemy that came up to her instead of
freezing it. The key (`witchMoveKeyV7`) now takes what a Cold Snap cast
from the tile after the Move is worth: 1 for each unit it newly freezes and
1 more when an own unit has an attack on that unit on offer, and the danger
left on the tile once the units beside it cannot act in their next turn. A
tile with a Cold Snap worth casting that leaves her out of lethal reach is
judged by that danger, ranks by the Cold Snap before her escort, and is not
held against her for the enemies beside it. Her Move (1296) and the Cold
Snap (1295) were already the first two commands of the turn, so every
attack after them is previewed against Frozen units: no retaliation, and a
hit that leaves one at the Shatter threshold kills it. The rule that keeps
an Ice Folk shooter out of lethal reach lets that one step through
(`iceFolkWitchSnapMoveV7`). A Witch that cannot cast any more, and every
other tile, keep the key as it was. The opening's "villages first" still
holds every unit, the Witch too, out of the enemy's reach in the first
rounds.

### Thin armies

`armyThinAtWarV7`: a Human or a Goblin seat with an enemy army in the field
(`armyWarV7`: a hostile land unit near an own center, or near an own unit
in the field) that fields fewer land units than it owns cities and two more
plays bodies first exactly as the other six seats do
(`armyUndeadBodiesFirstV7`): it trains before it researches, keeps no Coins
for a technology, and buys the technology with what the units leave, until
the research clock of the war is a whole technology behind. In peace
nothing changes: the openings of both seats, and the due technology before
the units while no enemy is near (tuning 6), were played by hand. The other
rules `armyBodiesSeatV7` gates (the free unit of a city level, growth
before the defender, the technology before a capture) stay with the six.

### The lone march (`pulp_wars-9s0.17`)

A unit is "alone among enemies" outside its own land with a hostile land
unit within 5 tiles and no own fighting unit within 3 (`armyAloneV7`). The
approach (720) and the march on a city (700) did not ask that question of
the tile they moved to, and the regroup (705) asked it only of the tile the
unit stood on: a lone unit in front of a held city stepped out of its
friends' company, was called back the turn after (sideways first: every
step toward a friend scored alike), and stepped out again, for the rest of
the match. A routine Move now does not take a unit that is not alone to a
tile where it would be, and the regroup takes the step that brings it
nearest (`ARMY_REGROUP_STEP_VALUE_V7`). The unit waits on the last tile in
company until the wave comes up; two units go on together. A kill, an
acceptable exchange, a capture, a hunt, a rally, and a unit on an errand or
in a position's assault are not held.

### What it does not do

- **The units at home after the first capture.** Once a city on the far
  shore is taken that landmass is home: its other objectives are
  "reachable", the plan is active only while a transport is afloat, and the
  units on the first landmass wait until the far one is won. The captured
  city trains the front.
- **The army rules stay off while the plan is active** (training by
  shares, the army's research order): the invasion plays the older
  production, as before.
- **A wave is three**, not sized against the holders of the target, and it
  waits for no escort.
- **A stranded transport** still lands beside a walkable village that a
  land unit is nearer to (the second `pulp_wars-eru` note).
- **The Ice Folk** have no ships: their crossing is the ice plan, unchanged.

Checks: `tests/unit/ruleset-v7-third-pass-ai.test.ts` (the march, thin
armies, the landing plan, on the boards of `tests/fixtures/v7-third-pass.ts`)
and `tests/unit/ruleset-v7-third-pass-specials-ai.test.ts` (Mind Control,
the Witch). Each asks for one decision or applies the policy's own commands
for two or three turns of one seat, with the other seats only ending their
turns. The simulation suites were not run; the pins of matches on water
maps, with a Martian or an Ice Folk seat, and of Human and Goblin seats at
war are expected to move (`pulp_wars-b5pd`).

## Revision-13 Undead play (`pulp_wars-vkq.9`)

Every Undead heuristic lives behind one gate: the match has an Undead seat
(`src/ai/v7-undead.ts`, `undeadMatchForPolicyV7`). An all-Human match never
evaluates any of it, and the new combat-preview fields (Lifesteal heal,
Infect flags) are always 0/false there, so all-Human decisions and pinned
decision hashes are unchanged. The helpers read only the public view, public
commands, and the public previews (`previewRaiseDeadV7`, `previewDevourV7`,
`previewWailV7`, `queryCombatPreviewV7`, and the view-only
`publicWailTargetsV7` for a hypothetical Banshee position). They add no PRNG
use, no elapsed-time input, and no work units: each is a bounded scan of the
view inside an existing scoring step.

As Undead:

- **Raise Dead** (priority 1237) when the preview lists Graves, valued 14
  per Skeleton. A Necromancer with a free action moves beside more open
  Graves than it has now (1238 for two or more, 1160 for one) only while its
  visible danger stays below its HP (half its HP for one Grave), otherwise
  drifts toward open Graves within 6 tiles. It never moves into lethal
  visible danger unless that is strictly safer than staying.
- **Frenzy** is scored only from adjacent attack-capable, non-support,
  non-siege units that have not attacked and can reach a visible enemy this
  turn (1235 for two or more, 1190 for one, never for none).
- **Devour** (1176) heals a Ghoul missing at least 3 HP or denies a Grave
  within 3 tiles of a hostile Necromancer; a smaller heal (640) is skipped
  when an own Necromancer is within 3 tiles (the Grave is worth raising). A
  wounded Ghoul moves onto an open Grave to Devour when it would survive.
- **Wail** sums the exact preview: 10 per damage, 20 per kill, 4 per Grave
  created, plus realized target value. Kills score 1250, two or more targets
  or at least 4 damage 1245, a chip 905, and a zero-damage Wail never. A
  Banshee moves first when a reachable tile's projected Wail is strictly
  better and its visible danger is below its HP (half its HP for a chip).
- **Lich** targets use the existing splash-inclusive combat values plus 4
  per splash kill that leaves a Grave; its idle-recovery estimate for Undead
  targets respects Restless. Any kill that leaves an unoccupied Grave within
  3 tiles of an own Necromancer gains 6.
- **Lifesteal and Infect**: combat immediate value adds 8 per HP healed and
  subtracts 10 per HP an enemy Vampire heals; an Infect rising is worth 22
  (a 10-HP Zombie) to the killer's side.
- **Restless**: a unit at half HP or less outside own territory scores 935 for a
  move into own territory, otherwise 720 plus progress toward its nearest own
  city. Its recovery Heal (a Wait before `7r143`) is never planned outside
  own territory (idle recovery skips it there, and no Heal is offered).
- **Training**: Banshee +8 while a living hostile seat is active, −30
  otherwise (and no research toward it); Necromancer +4 per visible Grave (at
  most 3); Lich +4. The opening research keeps the revision-12 scorer and the
  revision-16 growth-first rules for every faction.

Against Undead (any seat in such a match):

- an attack whose retaliation kills and infects the attacker is rejected
  unless it proves a city save or a lethal follow-up; a melee chip that
  leaves the attacker inside the wounded Zombie's lethal reach costs 22, and
  ranged fire at a Zombie gains 6;
- a Necromancer's target value gains 12 plus 4 per Grave it could raise now
  (at most 3); a kill that leaves an unoccupied Grave beside a hostile
  Necromancer costs 6 (the rule says where one falls), and for a seat that
  knows the Graves, since `7r156` an Undead one, standing on a Grave within
  2 of one gains 4;
- threat evaluation includes a hostile Banshee's Wail radius 2 from every
  reachable tile (for a living viewer), Lich splash onto a unit next to a
  friendly unit the Lich can target, and a lethal Zombie hit counting the
  victim's HP again (the rising).

## Revision-14 Plague, Bitten, and Vampire play (`pulp_wars-vkq.18`)

Revision-14 heuristics share the revision-13 gate (a match with an Undead
seat) and read only the public statuses `view.plagued` (whose source Lich is
named only when the viewer sees it) and `view.bitten`, visible units, and the
public previews (`queryCombatPreviewV7` `plagued`, `attackerBitten`,
`defenderBitten`, `attackerBittenRises`, `defenderBittenRises`; the Wail
preview's `bittenRises`; Tend results computed exactly as
`previewTendWoundedV7`). They add no PRNG use, no elapsed-time input, and no
work units; every helper is a bounded scan of the view inside an existing
scoring step (`src/ai/v7-undead.ts`, revision-14 section).

As Undead:

- **Plague targeting.** An attack's new Plague adds 8 per hostile victim
  plus 4 per healthy hostile living neighbour of a victim (the spread next
  turn, at most 4 per victim), and costs 12 per healthy own or allied living
  neighbour (Cooperative allies are living) and 12 for any friendly victim.
  A volley that plagues three or more hostile units takes priority 1182
  (above a plain kill, 1180).
- **Lich care.** A Lich never moves into visible lethal reach unless that is
  strictly safer than staying (fresh Liches stepping toward their siege
  objective fed enemy Catapults one Lich a turn in long games). A Lich that is
  the visible source of two or more plagued hostile units (its death cures
  them all) also retreats from lethal reach at priority 1150 (+8 per sourced
  unit).
- **Bitten.** A new bite on a hostile unit adds 6 plus a fifth of its target
  value, and a new bite also counts 12 in the harm test so a trading Zombie
  attack is not rejected. A death that rises for the viewer or an ally (the
  preview's `*BittenRises`, splash deaths of bitten units, Wail
  `bittenRises`) is worth an Infect rising (22); one that rises for a hostile
  player costs 22. A death that rises leaves no Grave, so it earns no Grave
  value.
- **Raise Dead** counts only Graves whose 5-HP Skeleton would survive the
  visible enemies' next turn (or stands beside a threatened own city); with
  none it is not used, and each doomed Skeleton costs 6. The Necromancer's
  Grave approach uses the same survivable count. This ends the revision-13
  feeding loop.
- **Training.** Lich +16 (the vkq.10 L2 bias) while fewer than three own
  Liches exist, else the revision-13 +4 (uncapped, the bias made the Lich the
  best base value and produced armies of dozens of Liches in long games); a
  Lich is not preferred in a city whose center is inside visible lethal reach
  for a fresh Lich (−40; Liches trained there died before acting). Vampire
  +20 while none is owned and the treasury holds at least 18 Coins.

Every living seat in such a match:

- **Kill the source.** A hostile Lich's target value gains 10 per visible
  plagued own or allied unit it sources (at most 6), and a kill of such a
  Lich takes priority 1285.
- **Tend Wounded** values each Plague cure 30 and each Bitten cure 14 (in
  immediate-value units, 8 per HP healed); a plague cure takes priority 1262
  (1272 for two or more), a Bitten-only cure 1175. A Captain with an unused
  action moves where it cures more (Plague counts double) at priority 1160
  when the tile is outside visible lethal reach.
- **Spread discipline.** A healthy unit never ends a routine move (priority
  below 1100) next to a plagued unit, and one standing next to a plagued unit
  moves away at priority 1150 when that is no more dangerous; a plagued unit
  moves away from healthy own and allied units the same way and toward an own
  Captain that can still tend (1155). Units on an own city center stay.
- **Bites.** A living attacker that a surviving Zombie would bite costs
  8 plus a quarter of its retained value (halved when an own Captain within 3
  tiles can cure it); in the harm test the cost counts double, so a melee chip
  on a Zombie needs a real exchange advantage. Ranged fire draws no
  retaliation and no bite.
- **Training.** A Captain gains 6 per afflicted own unit (at most 18) while
  the seat owns none. Knights get no bias: in measurement, a rich-treasury
  Knight bias large enough to matter replaced Catapults with Knights that
  fed the Zombies bites and Infect risings.

AI fixes from the vkq.10 report, applied in Undead matches only so that
all-Human decisions stay pinned: a city whose center is garrisoned can only
offer naval training, which filled spare capacity with Patrol Boats (about
15 per game), so beyond two owned naval units the policy trains only the
naval role its naval plan asks for.

Changes for every match: the income estimate caps the level term at 5
(revision-14 E2; revision 16: 4, `CITY_LEVEL_INCOME_CAP_V7`), and the Land Grant neutral-tile count excludes explored
tiles whose territory owner is known although the city is not visible (the
`pulp_wars-9jp` stale-view case). Neither changes a pinned all-Human decision
hash; together they change 48 of 300 Human-mirror matrix games without moving
the aggregate results
([balance report §11.4](../validation/RULESET_7_UNDEAD_BALANCE.md#114-all-human-decisions)).

## Revision-15 Plague duration (`pulp_wars-vkq.20`)

Revision 15 limits Plague to three of its owner's turns and lets a unit
spread it only on the first. The policy reads the public
`view.plagued[].turnsRemaining` (still only in matches with an Undead seat):

- **Spread discipline** avoids and isolates only _spreading_ Plague (a unit
  with all three turns left); standing next to older Plague is harmless, so
  healthy units no longer flee it and a plagued unit that can no longer
  spread no longer separates itself.
- **Cures.** Tend Wounded values a Plague cure at 10 per remaining turn (30
  for a fresh Plague, as before); cure priority 1262 needs at least two
  remaining Plague turns among the targets (1272 at five or more), so a last
  turn (2 HP) is tended like a heal. The Captain's approach weighs a Plague
  cure `2 × turns / 3` against a bite's 1, and a plagued unit walks to an own
  Captain only with two or more turns left. The Captain training bias counts
  only such units (and bitten ones).
- **Kill the source.** A Lich's extra target value, its kill priority 1285,
  and its own retreat logic count only sourced victims with two or more
  turns left.
- Plague application value (8 per hostile victim, 4 per healthy hostile
  neighbour) is unchanged: a fresh Plague still deals up to 6 damage and
  spreads once.

## Endgame siege (`pulp_wars-1mc`)

About 80% of round-capped Normal-vs-Normal games were last-city stalls in
every pairing, the Human mirror included
([balance report §13](../validation/RULESET_7_UNDEAD_BALANCE.md#13-endgame-siege-pulp_wars-1mc)).
The winning seat surrounded the losing seat's last city and never took it:
a Captain, Necromancer, or Catapult sat on the besieged center where no
capturer could step in; Catapults killed the defender every turn while the
capturers waited behind their own siege line (greedy Chebyshev movement
cannot step sideways around it); the army never left home, or the last city
had never been explored; and a lone melee attack on a fortified defender was
always rejected as harmful.

The policy now has an **endgame siege mode** (`src/ai/v7-endgame.ts`), for
every faction and match. It reads only public facts: the leaderboard's city
and living-unit counts, visible cities and units, and explored tiles. It is
on for a viewer when

- the viewer holds at least three cities, and
- a living hostile seat holds one or two cities, the viewer at least twice
  as many, and at least as many living units as that seat, and
- no explored, empty, neutral village can be reached over explored land by an
  own land unit (expansion comes first; a village only reachable by sea, or
  one a unit already stands on, does not hold the endgame back).

The targets are that seat's visible cities. The plan holds a breadth-first
route field: steps from each explored, enterable, unoccupied land tile to the
nearest target center, with every occupied tile a wall (Mountains need
Engineering). Revision 18 adds a second field for land units with Move 2 or
more, in which the viewer's own units are passable
([below](#revision-18-movement-estimates-pulp_wars-6gd2)). If a target seat's city has never been explored and every
living hostile seat is a target, the field's sources are the unexplored
tiles within two of that seat's explored territory (the city is there), or
the unexplored map edge when none is known. Everything below is gated on the
plan, so a position outside the endgame keeps its decision exactly: all
2,951 non-endgame decisions along 12 sampled 1v1 matches (every pairing),
and every decision of the pinned Cooperative three-seat parity match, are
byte-identical to the `c7b1849` policy's decisions for the same views.

In the endgame:

- **Squatters leave.** A non-capturing land unit on a target center moves off
  at priority 1291 (just before a capturer's 1290 move onto a hostile city)
  when an own capturer that can still move stands next to it. While any own
  capturer can route to a target, a non-capturing unit does not end a move on
  the eight tiles around a target center, and one standing there moves away
  at 1291; a non-capturing unit does not move onto a target center while an
  own capturer is within two tiles.
- **Capturers close in.** A capturer's move that shortens its route distance
  to a target scores priority 1105 (above routine moves at 700–850) and
  `2 × min(3, progress)` strategic value, when the destination is outside
  visible lethal reach. A capturer that has not moved and still has route
  progress to make does not Pillage (it may Pillage after moving), which ends
  the Pillage-and-rebuild cycling around the last city.
- **Siege units close in.** A Catapult or Lich moves toward a target by route
  and into its 2–3 ring (+8) at 1105 when the destination is outside visible
  lethal reach; in the endgame the ring does not need a durable screen.
- **Combined attacks.** An attack on the defender of a target center that is
  otherwise rejected as harmful (including one that would feed a Zombie) is
  allowed when this attack plus the other offered attacks on that defender
  this turn kill it (applied greedily, strongest first, each previewed
  against the projected wounded defender) and a fresh own capturer outside
  that fire stands next to the center. Such an attack takes priority 1344
  (1343 when the attacker dies, so unanswered hits go first).
- **Landing.** An embarked capturer may disembark within three route steps of
  a target (priority 1105, `10 − 2 × route` value) even while a naval plan is
  active, when the landing tile is outside visible lethal reach.
- **Training.** A city on the targets' route field gives capture-capable
  roles +16 in its shared city-action choice while fewer than four own
  capturers can route to a target, and siege roles (Catapult, Lich) +16 while
  fewer than three own siege units can (a walled, fortified defender that
  heals 4 a turn outlasts Guard chip damage; a Catapult or Lich hit also
  strips Field Defense).

The mode adds no PRNG use, elapsed-time input, or work units: the plan is
built once per decision with the bare context, and each helper is a bounded
scan of the view (the combined-attack check previews at most
`attackers²` attacks on one defender).

## Lich safety, Vampire survival, and Lich hunts (`pulp_wars-vkq.21`)

Three residual weaknesses from the revision-14 measurement
([balance report §11.3](../validation/RULESET_7_UNDEAD_BALANCE.md#113-residual-ai-weaknesses)),
fixed behind the same gate as every Undead heuristic (a match with an Undead
seat), so all-Human decisions and pinned hashes are unchanged. All helpers
read only the public view and public previews, add no PRNG use,
elapsed-time input, or work units, and are bounded scans of the view
([balance report §14](../validation/RULESET_7_UNDEAD_BALANCE.md#14-lich-safety-vampire-survival-and-lich-hunts-pulp_wars-vkq21)).

- **Splash threat from Battleships.** Threat evaluation adds the splash of
  every visible hostile splash unit (a Battleship of any faction, as well
  as the Lich): a unit next to a friendly unit the splash unit can hit from
  where it stands takes `max(1, ceil(damage / 2))`. This reaches every
  safety test built on visible damage (Lich movement, fresh-unit training,
  Raise Dead, and the rest).
- **Liches and Vampires stay ashore.** The measured cause of the Lich and
  Vampire replacement loops on naval maps was not splash but the sea: about
  70% of their deaths were afloat, where they have no attack, Defense 1, and
  sight 1, so Patrol Boats and Battleships they could not see sank them. An
  own Lich or Vampire therefore never boards (an autoembarking Move is not a
  candidate); neither can capture, so a naval invasion carries capturers
  only. Should one be afloat anyway, it keeps the land rule (never into
  visible lethal reach unless strictly safer), an embarking or landing step
  is judged in the form it ends in, and it does not disembark onto a tile in
  lethal reach (a Vampire may when it can strike from there, as below).
- **Vampires attack only when they survive.** An own Vampire's attack must
  kill, or leave the Vampire (after its Lifesteal heal) where the visible
  enemies' projected damage next turn, ranged and splash included and the
  wounded target's reply counted, stays below its HP. Otherwise the attack is
  not a candidate (a proven city save or an endgame combined kill still
  excuses it), and a Move-then-attack is valued only by attacks that pass the
  same test. A Vampire never moves into visible lethal reach unless that is
  strictly safer or it can make such an attack from there, and one standing
  in lethal reach moves out at priority 1150 (a kill, 1180, still comes
  first). A city whose center is in visible lethal reach for a fresh Vampire
  scores the Vampire −40 in its training choice, as the Lich already was.
- **Hunt a plaguing Lich.** For a living viewer, a visible hostile Lich that
  sources a visible plagued own or allied unit (any remaining turn) is a hunt
  target. An own attack-capable, non-support land unit off its own city
  center, within six tiles of a firing position on that Lich (inside its
  attack range band; Catapults need distance 2–3), scores a Move that closes
  that gap at priority 1095 with `2 × progress` strategic value (+4 when a
  ranged unit reaches its band, so it fires next turn without reply), when
  the destination is outside visible lethal reach. 1095 is below the
  spread-discipline threshold (1100), so a hunter never ends next to
  spreading Plague, and below every attack, so a unit in range fires first
  (a kill on the source Lich stays at 1285). A Raider with an Escape pending
  keeps its escape rule.

## Revision-17 Goblin play (`pulp_wars-0ao.6`)

Every Goblin heuristic lives behind one gate: the match has a Goblin seat
(`src/ai/v7-goblin.ts`, `goblinMatchForPolicyV7`). A match without one
never evaluates any of it (no Goblin unit can Kaboom, explode, Gang Up, or
friendly-splash there), so Human and Undead decisions and pinned hashes are
unchanged; a fresh 16-match Human/Undead parity run is byte-identical to the
`0ao.3` policy. (`pulp_wars-0ao.15` later re-pinned some Human/Undead
digests through its all-faction landing rule, not through any Goblin
heuristic: restoring the old landing line restores 16/16 parity.) The helpers read only the public view, public commands, and
the public previews (`previewKaboomV7`, `previewAttackExplosionsV7`,
`queryCombatPreviewV7` with its `gangUp` field). They add no PRNG use, no
elapsed-time input, and no work units: each is a bounded scan of the view
inside an existing scoring step. Values are in the policy's usual units: a
hostile unit is worth its target value (cost × 4 + HP), an own or allied
unit its retained value, damage a proportional share, a Coin 4.

As Goblins:

- **Kaboom** is scored from the exact `previewKaboomV7` chain: hostile damage
  and kills, plus 4 per Plunder Coin, 6 per hostile unit killed on a hostile
  city center, 40 when that clears the center for an own capturer that can
  still step in, and 20 when it kills a unit threatening an own city; minus
  own and allied damage and kills at the friendly-fire trade factor (2, as
  for bombs; `pulp_wars-0ao.7`) and the exploder's value (a third of it
  when visible enemies can kill it anyway; plus a 22-point Zombie when it is
  Bitten by a hostile biter). A net value of 0 or less is never a candidate,
  nor a Kaboom that leaves a threatened own center without killing a
  threatening unit. Priorities: clearing a center for capture 1347, a city
  save 1279, two or more kills 1181 (above a single-kill attack, so the unit
  does not spend its action on one kill), one kill 1178 (after the turn's
  attack kills), a doomed exploder 935 (above Recover), otherwise a chip
  Kaboom worth at least 4 at 895 (after chip attacks soften its targets).
  A unit that can still act moves where its one-wave Kaboom (visible units)
  would kill and beat its current Kaboom at 1177.
- **Gang Up**: a Move that adds a helper next to a visible hostile that
  another own unit can attack scores 1185 when it turns that attack into a
  kill and 905 (above chip attacks) when it only adds damage, both projected
  with the public combat preview; a unit that can attack after moving moves
  next to a target it cannot reach now when its Gang Up attack from there
  kills (1179). Attacks gain 2 per Gang Up, so targets with more helpers
  rank first.
- **Bombs and blasts**: a Bomb Chucker splash on own or allied units costs
  (−12 per damage, −24 per death, and its retained value) instead of scoring
  (the pre-revision-17 sum counted every splash as a gain). An attack whose
  splash or previewed death blasts hurt own or allied units must win at
  least twice that value from hostile units, unless it saves a city, clears
  a hostile center, or is the endgame combined kill. Every attack in a
  Goblin match adds the value of the death-blast chain it sets off (hostile
  minus friendly) and its Plunder Coins.
- **Careful bombs** (`pulp_wars-0ao.13`; friendly fire stays a rule): a bomb
  whose splash kills an own or allied unit is never thrown for a chip (the
  target survives) or when it kills at least as many own and allied units as
  hostile ones (a one-for-one trade is careless too), whatever the trade
  value and even when it clears a hostile city center; only a city save or
  the endgame combined kill excuses it.
  A bomb that splashes any own or allied unit ranks 3 below its tier (1180
  becomes 1177), so the Bomb Chucker's clean bomb of the same tier and other
  units' attacks, which may kill the target first, go before it. A Bomb
  Chucker whose kills from where it stands all splash own or allied units
  moves (1179) where its bomb kills a target it cannot reach now without
  splashing any. An own unit does not end a routine Move next to a visible
  hostile that an own Bomb Chucker can bomb now when that splash would kill
  it there but not where it stands; a smaller splash costs twice its value
  in the Move's strategic value.
- **Spacing**: an own exploding unit (Bomb Chucker, Rocket Cart, Scrap
  Buggy) that any visible enemy can damage (`pulp_wars-0ao.7`; was: that
  visible enemies can kill) does not end a routine Move (below 1100) next to
  own or allied units, and no own unit ends one next to such an exploder, unless the Move sets up a kill or the danger is no worse than
  where it stands; a unit standing in such danger moves out at 760. Both
  costs also reduce the Move's strategic value.
- **Economy**: Plunder (the Goblin `COMMERCE`) is researched at 1070 while at
  least two visible hostile units are within three tiles of own units or
  cities; WAAAGH! is used like Rally, at 1235 when at least two units in its
  radius can still attack a visible enemy this turn (720 for one, never for
  none); a Troll (regeneration) recovers or seeks a Windmill urgently only
  below a quarter of its HP; the Goblin (`FIGHTER`) gains a horde training
  bias of 8 × (1 + min(4, owned Goblins)), so Warrens capacity fills with
  cheap Goblins while the per-role repetition cost still brings in other
  roles; the Bomb Chucker gains a training bias of 6 for its bomb
  (`pulp_wars-0ao.7`: with the HP-led training value the 8-HP Bomb Chucker
  never beat the Orc Brute and was never trained); the living-seat Captain cure bias does not apply (the Warboss
  cannot tend).
- **Turn cap**: the shared scheduler (`chooseNormalTurnCommandV7`) still
  reserves the End Turn slot, so a large horde's turn always closes within
  128 accepted commands.

Against Goblins (every seat in such a match):

- threat evaluation adds a hostile Goblin attacker's Gang Up from its
  owner's units around the tile, Bomb Chucker splash (as Battleship and
  Lich splash), and the fixed Kaboom damage of a goblin-crewed land unit
  within Chebyshev 1 of every tile it can reach (it may Kaboom after any
  Move, even a Rocket Cart). An embarked goblin-crewed unit is modelled like
  any embarked unit: landing ends its activation (`pulp_wars-0ao.15`), so it
  cannot land and Kaboom in the same turn, and the landing reach that
  `pulp_wars-0ao.6` and `0ao.11` had added is gone;
- a routine Move does not end in a clump (two or more own or allied units)
  that a visible goblin-crewed land unit could Kaboom at a profit next turn
  (its best Kaboom from an empty land cell within its Move, or where it
  stands, valued as above from its side), unless it sets up a kill or the
  unit is already that exposed; the exposure also reduces the Move's
  strategic value;
- killing an exploding unit uses `previewAttackExplosionsV7`: the chain is
  valued in the attack score, and a kill whose blast kills own units must
  be worth it (for a hostile unit that could Kaboom the same units on its own
  turn, blast chip damage alone is no extra cost and killed own units count
  once).

## Revision-18 movement estimates (`pulp_wars-6gd.2`)

Revision 18 lets a Move pass through the mover's own units (never ending on
one) and charges half for a step that leaves a usable Road node, whatever
tile it enters
([current rules §9.2](../product/RULESET_7_CURRENT.md#92-road-movement) and
[§12.1](../product/RULESET_7_CURRENT.md#121-movement)). Normal moves only
through offered commands, so it uses both rules without a new heuristic. Its
private estimates were brought in line, from public information only and
with no PRNG use, elapsed-time input, or new work-unit kind:

- **Replacement defender** (`hasReplacementPathWorkV7`). The path search uses
  the public validator's route form (`validatePlayerMovementPassagePathV7`):
  an own-occupied tile is expanded when the Move would not stop on it and is
  never accepted as the replacement's end tile.
- **Threat reach** (`publicThreatenedTilesWorkV7`). A visible unit of another
  seat passes the visible units of its own owner and no other unit's, cannot
  end on any unit, and cannot pass an own unit on a tile where it would stop
  (a roadless Forest or Mountain, or hostile zone of control). A step costs
  half when the tile left is a Road node for that unit's owner; the Forest
  and Mountain stop is waived only when both ends are such nodes.
- **Endgame route fields** (`src/ai/v7-endgame.ts`). A land unit with Move 2
  or more reads `passRouteDistanceByKey`, in which the viewer's own units are
  passable; no offered Move ends on one, so they are never end tiles. A
  Move-1 unit spends its whole budget on one roadless step and can never
  pass a unit, so it keeps `routeDistanceByKey`, in which every unit is a
  wall; this keeps the `pulp_wars-1mc` routing of a capturer around its own
  siege line. Another seat's units are walls in both fields. Training and
  landing read the walls field.
- **Road corridor.** Unchanged: it still builds every missing tile to the
  chosen city, because Road population needs the last tile although movement
  no longer does.

The public-planning benchmarks were rechecked: the two captured late views
offer more Moves (operations 66,220 → 66,235 and 94,408 → 94,442), and the
public validator now derives the Road-node fact of each tile once per step,
so the captured view's tile reads stay under the 6,000 bound.

## Revision-19 Dinosaur play (`pulp_wars-c87.5`)

This section describes the policy as amended by revision 20
(`pulp_wars-0hi.2`, [contract section 7.3](../product/RULESET_7_REVISION_20.md#73-normal-ai)):
the `STAMPEDE` command and every lane heuristic are removed, and the
Triceratops is played as a front-line attacker with Charge!.

Every Dinosaur heuristic lives behind one gate: the match has a Dinosaur seat
(`src/ai/v7-dinosaur.ts`, `dinosaurMatchForPolicyV7`), or reads a fact that
only a Dinosaur-faction unit has (an Egg, `GROW`, `LINEBREAKER`, `ACID`, an
armour reduction, a slot value above 1). A match without one never evaluates
any of it, so Human, Undead, and Goblin decisions change only through the
revision-20 Promotion rule below: a 28-match parity run against the
revision-19 policy (`f1c17bd`; Human, Undead, and Goblin seats in two-,
three-, and four-seat matches, 60 rounds, compared command by command) has
12 identical matches, and each of the other 16 first differs at a `PROMOTE`
of a wounded unit. The helpers read only the public view, public commands,
and the public previews (`previewHatchV7`, `queryCombatPreviewV7` with its
`runUp`, `fortificationIgnored`, `push`, `advances`, `acid`, and Armoured
fields, `previewAttackExplosionsV7`). They add no PRNG use, no
elapsed-time input, and no work units: each is a bounded scan of the view
inside an existing scoring step, cached per decision. Values are in the
policy's usual units (a unit is worth cost x 4 + HP).

Shared estimates (every match; all neutral without a Dinosaur unit):

- **Damage estimate** (`publicProjectedDamageWithLookupV7`): an attacker with
  Acid ignores the defender's cover and fortification; an Armoured defender
  takes one less (minimum 1) before the cap at its HP; an Alpha's +1 Attack
  is in its published Attack, and the Pounce estimate adds it to the role's
  base.
- **Unit value**: a grown unit is worth 10 more per stage, as a target
  (`targetStrategicValue`) and as an own unit (`retainedUnitValue`); a visible
  Egg is worth the role inside x 4, its HP, and 2 per turn it still needs.
- **Threat reach** (revision 20): a visible hostile Triceratops threatens
  what any melee unit with its Move threatens: the tiles next to it and the
  tiles it can attack after a Move. For a tile it reaches by a Move the
  projected damage adds the run-up (`chargeRunUpForPolicyV7`: +1 Attack per
  tile it must at least move, up to +2); a Triceratops that already moved
  this turn publishes its run-up in its unit stats. Its projected hit
  ignores the defender's City Walls and Field Defense (cover is kept), and
  a hostile dinosaur unit's projected hit ignores City Walls: the owner's
  research is not public, so the estimate assumes Wallbreaker
  (`ignoresWallsForPolicyV7`). An own dinosaur ignores Walls in the
  estimate only when the seat has Wallbreaker.

As Dinosaurs:

- **Production.** `LAY_EGG` competes with `TRAIN` as the city's land
  production, one nest tile per role. In addition to the shared role values:
  each hatch turn beyond the first costs 1 (12 per hatch turn in a threatened
  city, so short-hatch Eggs and trained units come first there); a two-slot
  Egg that takes the last slots of a city with capacity 3 or less costs 4; the
  first Charge! unit gains 20 (4 before `pulp_wars-c87.8`: a third of the
  seats that researched Sawmilling never laid a Triceratops Egg); the first
  Shaman gains 10 while an own Egg with
  two or more turns left waits or at least three own attackers could use War
  Drums, and a Shaman costs 30 in a threatened city (it is no defender). An
  Egg is never laid on a tile where the visible enemies' projected damage
  next turn destroys it, nor in a threatened city with an empty center while
  a unit can be trained there instead. Hatch times read Nesting.
- **Nest tile.** The offered tile with the least projected damage to an Egg
  there next turn, then the fewest visible hostile attackers within two Moves
  plus their range, then the tile farthest from every visible hostile unit,
  then the one next to more own land units, then (y, x) order.
- **Abandoning an Egg** is a candidate only in an emergency: the home city is
  threatened, its center is empty, it has no free slot and its city action,
  the Egg's slots would free one, the refund covers a Caveman, and the Egg
  needs two or more turns. It then takes priority 1261 (a threatened city's
  training is 1260). The ordinary Disband rule no longer applies to Eggs, so
  a doomed Egg is not sold for its refund.
- **Egg protection.** An own Egg is worth the unit inside, scaled by how
  soon it hatches (all of it next turn, two thirds in two turns, half in
  three). An attack on a unit whose reach includes an own Egg gains that
  value (its share for a hit that does not kill). An own attacker steps next
  to an Egg that a visible enemy can reach before it hatches (within its
  remaining turns, looking at most two turns ahead) and that has no own
  attacker beside it (priority 760, a quarter of the value, +2 toward the
  nearest enemy), when the tile is outside visible lethal reach; the sole
  such guard makes no routine Move (below 1100) away from the Egg until it
  hatches or the enemy is gone.
- **Hatch.** Scored by the unit inside (cost x 4 + HP), 10 per turn saved,
  and 20 when visible enemies can hit the Egg: 1262 for such an Egg, 1085
  for an Egg with two or more turns left, 640 otherwise (only when the
  Shaman has nothing better; it hatches next turn anyway). A Shaman with its
  action steps next to an Egg it can hatch (1084, then it hatches), stands by
  an Egg laid this turn (760), and makes no routine Move away from a long
  Egg.
- **Grow.** A growth stage fully heals (revision 20), so a kill that grows
  the unit is valued by the HP it restores: 5 per two HP of the unit's
  missing HP plus the stage's 4 (10 at full HP, as before), plus 6 for
  reaching Alpha. On equal damage the growing, and the more wounded, unit
  takes the kill. A grown unit recovers
  below two thirds of its HP (priority 930; an ungrown unit below half),
  steps out of visible reach when that wounded (935), leaves visible lethal
  reach at 1150, never makes a routine Move into it unless that is strictly
  safer, and does not make a non-lethal attack that leaves it where the
  visible enemies kill it when it is not already that exposed (a proven city
  save, a lethal follow-up this turn, or the endgame combined kill excuses
  it).
- **Charge!** (revision 20). The Triceratops is judged by its abilities,
  never by its `SIEGE` label (`policyTacticalRoleV7`, `policySiegeRuleV7`):
  it is a front-line melee attacker, needs no screen, and is not kept behind
  the army. Its attacks are ordinary `ATTACK` candidates scored from
  `queryCombatPreviewV7`, with these additions (`chargeAttackScoreV7`): 8
  for Field Defense destroyed on the target tile, 20 for pushing the
  defender off a hostile city center (the Triceratops follows and besieges)
  plus 15 with an own capturer within two tiles, and minus the exposure on
  the tile it ends on after a Push and follow (its whole value when the
  visible enemies kill it there, otherwise half the share it loses).
  Priorities: pushing a defender off a center next to a capturer 1345; a
  non-lethal hit that destroys Field Defense 910 (above chip attacks);
  kills and other hits keep the ordinary attack priorities. Fortified
  targets are preferred because the preview already ignores their Walls and
  Field Defense.
- **Run-up.** A Triceratops that has not moved takes a Move (priority 860,
  above routine Moves) onto a tile next to a visible hostile unit or Egg
  that it can attack afterwards, valued by the projected Charge from there
  with the run-up of that path, when the tile is outside visible lethal
  reach; among such tiles a two-tile path is preferred. One that already
  stands next to its target steps around it first when the run-up makes the
  Charge better than attacking from where it stands: priority 912 when the
  attack it replaces is a chip, 1181 when the run-up turns it into a kill.
  A Move never gives up an attack it has now for nothing: the approach is a
  candidate only when the following attack is offered from the destination
  (zone of control ends a Move, so the estimate uses the tiles actually
  moved).
- **Promotion** (revision 20, every faction and every match). A unit that
  can be promoted and is wounded is promoted at priority 1410, before any
  attack, capture, or End Turn; an unwounded one keeps the old priority.
  The policy never holds a Promotion back as a later heal.
- **Industry research** (revision 20). Nesting is researched at priority
  1062 (above the ordinary role plan, 1060; below land production, 1080)
  while an own city has fewer than two free slots, otherwise at 1040; its
  value is 4 per owned city plus 4 for its Egg effects. Wallbreaker is
  researched at 1061, valued at 8 per visible hostile city with Walls,
  while one is visible and the seat owns a dinosaur unit that would use it.
- **Signature research** (`pulp_wars-c87.8`). Once the seat owns two cities,
  the next technology toward the signature role whose technology it lacks
  (the Triceratops through Sawmilling or the T-Rex through Chivalry; the one
  with fewer technologies left first, the Triceratops on a tie) takes
  priority 1170: above land production (1080) and the best economic plan
  (1160), below every naval objective (1280). Its strategic value is the
  role's HP plus its Attack and Defense in half-units. The ordinary role plan
  (1060) bought both tier-3 technologies only after most matches were
  decided; nothing is saved up for it (a one-turn Coin hold was measured and
  dropped, as was a rule that kept two slots free for the first big body:
  neither moved the measurements).
- War Drums, Tend Wounded, Rampage, and Pounce use the Rally, Tend, Overrun,
  and Charge rules unchanged.

Against Dinosaurs (every seat in such a match):

- **Eggs.** An attack that destroys a visible hostile Egg is an ordinary kill
  (1180) valued at the Egg, so long-hatch Eggs rank first. A hit that does
  not destroy it is a candidate only when the Egg needs two or more turns
  (Eggs never heal; a chip at 900) or this turn's offered attacks destroy it
  together (each unit's best hit, summed). A melee kill is not taken when
  the Egg is worth less than the attacker, the advance onto its tile is
  inside visible lethal reach, and the attacker is not already that exposed.
  A unit that can attack after moving steps where its projected hit destroys
  an Egg it cannot reach now (1179, half the Egg's value), outside visible
  lethal reach. City defence and capture keep their priorities.
- **No lane blocking.** The revision-19 heuristic that stepped an own unit
  into the Stampede lane of a visible hostile Triceratops was deleted with
  Stampede (`pulp_wars-0hi.2`); a Triceratops is countered through the
  shared threat reach above.
- **Growth.** An attack whose retaliation kills the attacker, against a unit
  one kill from Big or Alpha, is not a candidate (only a city save, a lethal
  follow-up, or the endgame combined kill excuses it), and it and a
  non-lethal melee hit that leaves the attacker where the wounded target
  kills it next turn cost that growth (10 or 16). A Move into the visible
  lethal reach of such a unit costs the same. Grown units are worth more as
  targets, so kills on them go first.
- **Armoured.** A hit of at most 1 damage on an Armoured unit that survives
  is not a candidate (same excuses).
- **Goblin blasts.** Kaboom, bomb splash, and death-blast chains value an Egg
  like any hostile unit, at the Egg's target value above.

Opening research is unchanged, and research valuation is unchanged except
for the Dinosaur signature research above. In a 140-match sanity sample (10
seeds x sizes 11 and 14 x `DH`, `HD`, `DU`, `UD`, `DG`, `GD`, `DD`) no match
had a policy error, a stall, or a turn at the 128-command cap (the longest
turn used 49 commands). `pulp_wars-c87.8` tuned the numbers above against the
balance acceptance; the measurements are in the
[Dinosaur balance report](../validation/RULESET_7_DINOSAUR_BALANCE.md), an
interim baseline ahead of the revision 20 rework.

## Martian play (`pulp_wars-t6s.3`)

Every Martian heuristic lives behind one gate: the match has a Martian seat
(`src/ai/v7-martian.ts`, `martianMatchForPolicyV7`), or reads a fact that
only a Martian unit has (a Shield, a heat ray, a walker's or flyer's
movement, the Force Field, Beam Down, Mind Control, a controlled unit, the
Tractor Beam). A match without a Martian seat never evaluates any of it: the
[parity run](#martian-measurements) is byte-identical. The rules and their values
are in `src/ai/v7-martian.ts`; the policy (`src/ai/v7.ts`) calls them from
its existing scoring steps. They read only the public view, the offered
commands, and the public previews (`queryCombatPreviewV7` with its
`rayPower`, `defenderShieldDamage`, and `attackerShieldDamage`,
`previewKaboomV7` with each result's `shieldDamage`), cached per decision.
They add no PRNG use, no elapsed-time input, and no work units. Values are in
the policy's usual units (a unit is worth its cost x 4 plus its HP).

Shared estimates (every match; all neutral without a Martian unit):

- **Shields.** The projected damage to an own unit in the enemy turn is
  reduced by the Shield it will have then: its current Shield, or with Force
  Fields the End Turn recharge (4 next to an own Projector).
- **Rays.** A visible hostile ray unit threatens at full power only where it
  need not move and while it is not Cooling; otherwise at half power.
- **Machines.** A visible hostile flyer's reach passes every unit, ignores
  zone of control, and crosses Shallow Water; a walker's enters Mountains
  without Engineering and is never stopped by terrain. Both attack only from
  land, and a flyer never from a center it does not own. Machines never get
  cover or fortification in the estimate.
- **Values.** A hostile Projector is worth 4 more per covered unit next to
  it, a Saucer 8 more while its owner holds a city, a Mothership 8 more
  (since `pulp_wars-1wy.4`: the carrier with the free pull), a Brain the value of its
  controlled unit (released with it; doubled when it was the viewer's own,
  see the [Mind Control play](#mind-control-play-pulp_wars-b5f3)), and a
  ray unit that can fire at full power 4 more. An own controlled unit is
  worth its kind cost scaled by its HP; a Brain carries it. A lethal
  follow-up projection also strips the Shield the first hit took.

As Martians:

- **Production.** The role value gains two per Shield point
  (`HP + 2 x Shield`). In a threatened city the Grunt gains 15 (12 before
  `pulp_wars-b5f.2` raised its cost to 3, 14 before `pulp_wars-1wy.6` gave
  it 8 HP: the role value counts HP, and at 14 the Ray Gunner won) and the
  Projector, Saucer, and Brain cost 30 (bodies first; the Projector loses the
  Guard's threatened bonus too). In the preferred role the Grunt's repetition
  costs 5 a unit instead of 8; the Ray Gunner gains 10 (the main damage, about
  two for every three Grunts). A Projector gains 4 while the army has more
  than four front units (Grunts, controlled units, Ray Gunners, Tripods, the
  Colossus; a controlled unit never counts as one of the seat's own roles)
  per Projector and at least three, and otherwise costs 20; a Saucer gains
  10 while the army has more than three front units per Saucer and otherwise
  costs 20 (since `pulp_wars-1wy.4`; before, a second Saucer cost 20 below
  six front units and a third always); a Brain gains 10 at war
  with four or more front units and fewer than one Brain per six, otherwise
  costs 20; a Tripod (one per three front units) and a Mothership (one per
  six) gain 30, so they are bought as soon as they are offered (the
  Dinosaur T-Rex finding).
- **Research.** Drill and Scouting first (1062, just above the role plan);
  with two cities Marksmanship and Administration, then Force Fields once a
  Projector exists, then the Tripod's and the Mothership's technologies (the
  shorter chain first). These take priority 1150 (Force Fields 1145:
  above land production, below the best economic plan) once the army has
  three front units (five for the tier-3 machines), and 1062 before:
  researched ahead of training they starved the opening of Grunts, and at
  the Dinosaur signature priority (1170, above the economic plan) they won
  fewer head-to-head games. The Disintegrator (1061) while a visible
  hostile unit stands fortified and the seat owns a ray unit.
- **Rays.** A ray unit that can fire at full power makes no routine Move
  while it has an offered attack or stands three tiles from a hostile
  non-ray land unit (it holds its tile, unless it is in lethal reach); one
  without a target steps to range 2 of a hostile unit holding a settlement
  center (760, it fires at full power next turn). A Cooling ray unit next to
  a hostile melee unit steps to a tile at range 2 of a hostile unit and next
  to none (905, above its half-power chip). A full-power kill that the
  half-power shot would also make waits (1176, below other kills) and costs
  6: the next turn's full shot is worth keeping.
- **Shields.** Shield spent on retaliation costs 2 a point without Force
  Fields (it is exposure in the enemy turn). A unit ending a Move next to an
  own Projector gains 3; a Projector's Move gains 4 per own shielded unit it
  then covers (705 when it covers more). A wounded unit with no Shield left
  steps out of visible reach (935).
- **Pierce.** A Tripod attack whose Pierce kills an own or allied unit
  without killing the target is not a candidate (a city save excuses it);
  the friendly splash cost and the hostile splash gain are the generic ones.
- **Beam Down** (865, above routine Moves). A passenger that cannot attack
  this turn, is not a Brain, and is not the garrison of a city with a hostile
  unit within three tiles goes onto a tile next to the Saucer when that gains
  at least three campaign route steps toward its job, lands within two
  tiles of another own land unit, and is outside visible lethal reach.
  Value: 4 per route step gained (at most 8), 8 more for a passenger that
  cannot walk this turn (a unit trained this turn), minus twice the danger
  there. Commands are scored directly; nothing is previewed, so the larger
  command list costs one cheap score each. This is the delivery by route;
  since `pulp_wars-1wy.4` an extraction or a shot on arrival is scored
  first ([Martian mobility play](#martian-mobility-play-pulp_wars-1wy4)).
- **Saucer.** With a wave target, it moves only to stage (720): about four
  tiles from that city, within two tiles of the army. Its hits that do not
  kill are not candidates (a city save excuses it); it never makes a routine
  Move into visible lethal reach unless that is no worse. (Before
  `pulp_wars-1wy.4` an unmoved Saucer with a Beam Down worth taking made no
  routine Move: Beam Down needed an unmoved carrier. The beam is still
  taken first, at 865 or above.) Its pulls, its extraction flights, and the
  siege pull are in the
  [Martian mobility play](#martian-mobility-play-pulp_wars-1wy4).
- **Brain.** Mind Control (1186, above every kill) on the most valuable
  convertible target (what it becomes; see the
  [Mind Control play](#mind-control-play-pulp_wars-b5f3)). A Brain that
  can still Mind Control moves where a convertible target is in range
  (1183), outside lethal reach. An attack that leaves a hostile unit
  convertible by a ready own Brain (in range, or one step away) goes at
  1182, and the first of two hits that do so at 1177. Psychic Command uses
  the Frenzy rule (only adjacent units that can still attack count: 1235
  for two, 1190 for one) and waits (1100) while the Brain can Mind Control.
  A Brain makes no routine Move next to a visible hostile land unit unless
  it already stands next to one.
- **Controlled units** are own units of their kind, played by their kind's
  per-unit rules ([Mind Control play](#mind-control-play-pulp_wars-b5f3)).
- **Mothership** (and, since `pulp_wars-1wy.3`, every Saucer: both carry
  the beam; what `pulp_wars-1wy.4` changed is in the
  [Martian mobility play](#martian-mobility-play-pulp_wars-1wy4)). The
  Tractor Beam is scored by the pull's effect: a
  defender off a hostile center next to an own capturer that can still step
  in (1347); a besieger off an own center (1279); a hostile unit pulled
  where own units that need not move deal its Shield plus HP (1181); a
  fortified unit pulled off its fortification into the reach of at least
  half its HP (1150); an own unit pulled out of lethal reach (1150). Any
  other pull is not a candidate. The Mothership makes no routine Move away
  from the army (no own land unit within two tiles) toward visible hostile
  units, and gains 2 per own land unit within two tiles.
- **Machines and water.** A walker or flyer with a job it can walk to
  crosses water only inside a Move and never ends a routine Move on water
  (afloat it cannot fight); without one it may self-launch, but never
  within three tiles of a visible hostile naval unit.
- The campaign plan is unchanged: Martian units take jobs and waves like
  every unit, which brings ray units and Projectors along with the wave.

Against Martians (every seat in such a match):

- **Focus fire.** When this turn's offered attacks on a shielded unit (each
  attacker's best whole hit, Shield plus HP damage, at least two attackers)
  reach its Shield plus HP, each hit on it that does not kill goes at 1179
  (ranged, no retaliation: they strip the Shield first) or 1178, above every
  chip, worth 10 plus the share of the target's value that its Shield damage
  is. Such a hit is never rejected as harmful. Any other hit keeps the
  generic rule, so a hit that a full Shield absorbs and nothing follows up is
  not taken.
- **Cooling.** A hit on a Cooling ray unit gains 6.
- **Mind Control denial.** A wounded unit at 6 HP or less that the engine
  would let a Brain take (`mindControlTargetBlockV7`: one slot, land form,
  not a construct, not on a settlement center or a Rift; since
  `pulp_wars-b5f.3` also wounded, below its maximum HP) makes no routine
  Move into three tiles of a ready visible hostile Brain, and steps out of
  the Brain's range (1150, by its retained value, so the most valuable
  first) when it is inside it and a tile outside lethal reach exists.
- **Pulls.** While a visible hostile puller is within five tiles of an own
  city center whose only adjacent own unit stands on it, a Move that puts a
  second unit next to the center goes at 1245. A puller is a Mothership
  (Move 2, reach 3) or, since `pulp_wars-1wy.4`, a Saucer (Move 3, reach 2);
  before, a Mothership within four tiles.
- **Goblin seats.** A Kaboom gains 4 per Shield point it strips from a
  hostile unit that own attacks can still hit this turn.

Not covered: the Colossus uses the generic Juggernaut play with the ray
rules above; Strafe uses the Charge rule unchanged.

**The Martian strength pass** (`pulp_wars-bxpj`, 7r145) retired Cooling
and the Mind Control cooldown, so the readings above that name them are
gone: the facts have no `coolingNow`, `firedThisTurn`, or `cooldownBrains`;
a visible hostile ray unit is read at full power where it need not move
and at half after a Move; every
hostile ray unit gets the ready-ray target bonus (the Cooling bonus of 6 is
gone); a full-power kill no longer waits for a half-power one
(`RAY_WASTED_KILL_PRIORITY_V7` and `WASTED_FULL_RAY_COST_V7` are gone); a
hostile Brain is ready every turn (`readyHostileBrainsV7`), and an own
Brain may take a unit every turn. The kite of a Cooling ray unit out of
melee reach (`RAY_KITE_PRIORITY_V7`) is gone: every ray unit loses power
by moving, so a ready one holds its tile and fires.

### Martian measurements

All on Dry Land, Normal against Normal, Rival mode, the balance-testing
policy's coarse samples. "Placeholder" is the policy of `d88503c` (the
generic policy on the Martian registration); "Martian" is this policy. The
runs used a scratch harness that loads both policies over the same engine and
gives each seat its own policy; nothing in the shipped policy switches.

**Head-to-head, Martian mirror** (the Martian policy on one seat, the
placeholder on the other, every seed in both seat orders):

| Board   | Seeds | Round cap | Decided | Martian policy | Placeholder |
| ------- | ----: | --------: | ------: | -------------: | ----------: |
| 11 x 11 |  0-39 |       120 |      80 |             44 |          36 |
| 14 x 14 |  0-29 |       150 |      60 |             33 |          27 |
| Total   |       |           |     140 |       77 (55%) |          63 |

The edge is modest and consistent: every intermediate run of 40 to 80
games while the rules were built came out between 50% and 57% for the
Martian policy, and so did removing any one group of rules (production,
research, attacks, Moves, Beam Down, the Shield-aware danger). Most seeds
are won by the same seat in both orders (the map decides them in the
opening, before a Ray Gunner, a Brain, or a Tripod exists); the rules decide
the seeds that flip.

**Usage** (the Martian policy's seats in the head-to-head; in brackets the
placeholder's): seats that trained each role, 11 x 11 of 80 and 14 x 14 of
60:

| Role             | 11 x 11 | 14 x 14 |
| ---------------- | ------: | ------: |
| Grunt            | 80 (80) | 60 (60) |
| Saucer           | 50 (63) | 43 (53) |
| Shield Projector | 49 (56) | 46 (56) |
| Brain            |  33 (0) |  32 (0) |
| Ray Gunner       | 18 (10) | 34 (28) |
| Tripod           |  13 (9) | 26 (19) |
| Mothership       |   5 (0) |  16 (0) |

Abilities, 11 x 11 and 14 x 14: Beam Down 174 and 224 (in 38 of 80 and 39
of 60 seats); Mind Control 24 and 21 (15 and 15 seats; 45 Thralls, 3
captures by a Thrall); Tractor Beam 3 and 32; Psychic Command 133 and 128;
full-power rays 109 and 449 against 70 and 289 at half power (35 and 107 of
them after a Move); Pierce hits on hostile units 13 and 42, on own units 3
and 3. The placeholder used no Beam Down, Mind Control, Tractor Beam, or
Psychic Command. Shields recharged to 4 (the Force Field, and the
Mothership's own maximum) 852 and 1,044 times.

**Against each faction** (the Martian policy on both sides of the matchup,
seeds 0-7 in both orders on 11 x 11 and 14 x 14, 32 decided games each,
Martian wins first): Humans 18-14, Undead 16-16, Goblins 17-15, Dinosaurs
15-17. No pairing is beyond 70/30; the numbers are the balance bead's
(`pulp_wars-t6s.5`) to tune. Its 60-game pairings, the AI-side findings
(Mind Control and the Tractor Beam below their usefulness thresholds), and
its proposals are in the
[Martian balance report](../validation/RULESET_7_MARTIAN_BALANCE.md).

**Parity.** 27 matches without a Martian seat (Human-Undead,
Goblin-Dinosaur, Dinosaur-Human, and Undead-Goblin on 11 x 11, seeds 0-5;
Human-Goblin-Dinosaur on 14 x 14, seeds 0-2) end in the same state hash
after the same number of accepted commands under both policies.

**Cost.** With 8 ms slices the longest slice of three Martian mirror
matches was 10.4 ms and the longest decision 48 ms; no turn reached the
128-command cap through a Martian rule. (Two Martian-mirror turns did reach
it through the generic economy: a `REDEVELOP` and `BUILD_LUMBER_CAMP` pair
repeated on one tile by a rich seat, a generic-policy issue this bead
did not change; `pulp_wars-9s0.9` fixed it, see
[the Redevelop and rebuild cycle](#the-redevelop-and-rebuild-cycle-pulp_wars-9s09).)

### Martian ranged play (`pulp_wars-b5f.2`)

The Grunt's ray pistol (range 1–2) and the Tripod's range-2-only ray
(minimum range 2, Sight 2) are registry facts, so the generic policy already
shoots from two tiles: it reads every unit's range from the public combat
facts, and the Tripod has no adjacent shot to take. One rule is added, in
`martianRangedStepBackV7` (`src/ai/v7.ts`) behind the switch
`MartianPolicyOptionsV7.rangedStepBack` (`setMartianPolicyOptionsV7`, for the
head-to-head and the tests only):

- **Step back** (904, above the chips and below the kills). A Martian
  shooter with range 2 that can still attack after a Move, standing next to
  a hostile land unit that cannot shoot at range 2 (or, for the Tripod,
  inside its minimum range of any hostile unit) and not on a settlement
  center, moves to a tile with no such unit that close, from which a
  visible hostile land unit is in range, outside visible lethal reach;
  value 6 plus the targets in range minus half the danger. A ready ray unit
  with a full-power shot where it stands keeps it. A Tripod with a hostile
  unit inside its minimum range no longer holds its tile for an approaching
  unit.
- In a threatened city the Grunt's production bias is 14 (was 12): it
  cancels the Grunt's third Coin in the role value's "minus twice the cost"
  term, so threatened cities still train Grunts (the existing test failed
  with a Ray Gunner at 12). It is not behind the switch. Since
  `pulp_wars-1wy.6` (the Grunt at 8 HP, `7r39`) it is 15, for the same
  reason: the role value counts HP, and at 14 the same test failed with a
  Ray Gunner again.

**Head-to-head, Martian mirror** (the policy with the step back on one seat
and without it on the other, every seed in both seat orders, Dry Land
11 x 11, round cap 120, `allowDuplicateFactions`, the `pulp_wars-b5f.2`
rules): seeds 0–29, 60 decided games, **29 to 31**. Neutral. A second rule,
walking a shooter with no target in range to a tile two tiles from one
(760, the ray siege tier), lost: 23 to 37 in its first form and 26 to 34 with
the step back corrected (a hostile Grunt or Marksman next to a shooter is
not a reason to step back, since it answers at two tiles), so it was
dropped. Against the six factions (seeds 0–13 in both orders, 168 games)
Martians with the step back won 98, and with the `7r30` Martian policy on the
same rules 96. The rule is kept although it is neutral on wins, by the
second-pass precedent, because it moves the measured problem: Grunt attacks
from two tiles rose from 84% (5,232 of 6,262) to 88% (6,313 of 7,172) and
the share drawing retaliation fell from 10% to 7%; and the Tripod, which
cannot fire at an adjacent unit, needs it to shoot at all when the enemy
closes in.

**Tripod diagnosis** (at `7r30`, before the change: 168 coarse games and a
40-game mirror). Tripods fired 262 times, 87% from two tiles and 13% from
the next tile (18% of all shots drew retaliation); every hostile unit two
tiles from a Tripod at the start of its owner's turn was visible (88 of 88
in a sample). The AI used the range; the rule allowed the adjacent shot,
which is what a player with a lone Sight-1 Tripod sees as melee play. After
the change all 307 Tripod shots in the 168 coarse games came from two tiles
and none drew retaliation. Details and the coarse matchups are in the
[Martian tuning record](../product/RULESET_7_MARTIANS.md#165-tuning-record).

**Parity.** The rule and the bias are Martian-only (`viewerMartian`), so
matches without a Martian seat are unchanged.

### Mind Control play (`pulp_wars-b5f.3`)

**Bolder abilities** (`pulp_wars-w49.42`, `7r99`): a Brain takes any unit
beside it at any HP, three at a time, so the play changed where the rule
did. The setup hit (1182) and the focus-fire hits (1177) that wounded a
target to 6 HP or less are gone (a hit only damages the unit the Brain
takes); a target's worth is its kind cost or, for a unit without one (a
giant, a daemon, a reward unit), its Score value (`unitWorthV7`: a giant
12, a Horror 6, a Herald 24; 2 before), so the Brain takes the most valuable
unit beside it, a giant or a ship included; the approach and the safe step
read every visible hostile (afloat too); a Brain at three is neither ready
nor a threat. Against Martians every seat's exposure test
(`mindControlExposedV7`) is the engine's target test, so every living unit
but an Egg, a neutral one, and a controlled one within two tiles of a ready
hostile Brain is exposed (Navigation assumed). Gang Up is read from the rule
(`gangUpForPolicyV7`, `gangUpWithHelpersV7`, `gangUpMaximumAttackV7`:
`GANG_UP_ATTACK_PER_HELPER_V7` a helper, +2 in `7r99` and `7r100`; since
`pulp_wars-w49.43`, `7r101`, +1 a helper, an Ogre two, up to
`GANG_UP_MAX_ATTACK_V7` +3, and the policy estimate counts an Ogre two as
the engine does), and an attack already at its most Gang Up is no setup.
Tests: `tests/unit/ruleset-v7-mind-control-ai.test.ts` and
`tests/unit/ruleset-v7-bolder-abilities.test.ts`.

The AI step of the [Mind Control revision](../product/RULESET_7_MIND_CONTROL.md#8-normal-ai)
(identity `7r33`, no identity change): a Mind-Controlled unit keeps its kind,
so the policy values a target by what it becomes and plays a controlled unit
by its own kind's rules. Everything is behind
`MartianPolicyOptionsV7.mindControlPlay` (`setMartianPolicyOptionsV7`, tests
and harnesses only); off, the policy decides as the engine step did.

As Martians:

- **Value.** `mindControlValueV7`: the kind cost of the target's role (2
  without one) plus its kills, less 1 per ability it loses under control
  (Raise Dead, Infect, Bite, Hatch, Assemble, Mind Control, tunnel riding),
  at least 1. Mind Control (1186) takes the highest value, ties by the lower
  unit ID (a 9-Coin Knight over a 2-Coin Fighter at equal HP; a Zombie is
  worth 1).
- **Mind Control first.** An own attack on a unit an offered Mind Control
  targets waits at 1185 unless it is worth 1300 or more (clearing or
  capturing a city): a threatening Knight is converted, not hit.
- **Setup.** The single-hit setup (1182) and the Brain's approach (1183)
  rank by 10 x value. New: the first of two own hits that together leave a
  target worth at least 3 at 1 to 6 HP, for a ready own Brain in reach, goes
  at 1177 (focus fire, then convert; the second hit is then the 1182 setup).
  A Brain at its limit (one controlled unit) or on cooldown sets nothing up
  and does not approach. Setup, approach, and denial read the engine's
  per-target test (`mindControlTargetBlockV7`): a construct, a unit on a
  Rift, an already controlled unit, and an unwounded unit (a 6-HP Goblin at
  full HP) are not targets.
- **Controlled units** are own units of their kind. Every per-unit rule
  reads the unit's kind through `policyUnitFactionV7` (the
  [kind-reader audit](../../tests/fixtures/v7-kind-reader-classes.ts) lists
  what remains seat-level): the Kaboom setup, Gang Up, and bomb-safety
  Moves (Goblin); the Ice Folk attack order, Sabretooth, Witch, Snow cover,
  and the Ice Folk facts' unit lists; Tunnel, Bomb Run (bomb damage from the
  controller's research through the Dwarf tree), the Gunner and Knockback
  rules, the Dwarf Moves, and Repair (a controlled Engineer repairs, it
  cannot Assemble); the Vampire's and Lich's rules and the Undead Moves;
  the Dinosaur Moves; Frenzy, WAAAGH!, and Psychic Command by the
  commander's kind; the Martian ranged step back only for Martian shooters.
  Seat plans (research, production, economy) stay the viewer's. A
  controlled unit's retained value is its kind cost x 4 scaled by its HP
  plus its HP and twice its kills (was its HP only); a Brain carries it. The
  Thrall's front-row chip (901) is gone. It is never disbanded (the engine
  never offers it; a `DISBAND` scores -1). It never counts as one of the
  seat's own roles in production, only as a front unit.

Against Martians:

- **Brain bonus.** A hostile Brain is worth the value of its controlled
  unit (kind cost x 4 plus HP plus twice its kills), **doubled when that
  unit was the viewer's own** (killing the Brain gives it back); was 8 plus
  its HP.
- **Denial** adds the wounded test (above) and steps the exposed units out
  of reach by their retained value, the most valuable first.

**Head-to-head** (a scratch harness that sets `mindControlPlay` per seat
before each decision; Dry Land, 11 x 11 and 14 x 14, seeds 0-11, both seat
orders, round cap 150, 48 games per pairing; every game decided, no errors,
stalls, or caps). "new": both seats on; "old Martian": the Martian seat off;
"old opponent": the opponent off. Martian decided wins:

| Martian against | New         | Old Martian | Old opponent |
| --------------- | ----------- | ----------- | ------------ |
| Human           | 28 (58.3%)  | 28          | 28           |
| Undead          | 32 (66.7%)  | 32          | 32           |
| Goblin          | 25 (52.1%)  | 25          | 25           |
| Dinosaur        | 29 (60.4%)  | 30          | 29           |
| Ice Folk        | 21 (43.8%)  | 22          | 21           |
| Dwarf           | 25 (52.1%)  | 24          | 25           |
| All (288)       | 160 (55.6%) | 161 (55.9%) | 160 (55.6%)  |

The paired games (same seed, size, and order) end with the same winner in
285 of 288 against the old Martian policy (the new policy wins one game
the old lost, the old two the new lost) and in all 288 against the old
opponent policy; only 18 and 5 pairs differ in length. Mind Control happens late and rarely: a Martian
Brain exists in 123 of 288 seat-games, and most matches are decided before
one meets a wounded target. **Martian mirror** (the new policy on one seat,
the old on the other, seeds 0-29, both orders, both sizes): 60 of 120,
neutral. So the pass is neutral on wins (inside the contract's "not below
the old minus 5 points") and moves what it was for:

| Martian seats (288 seat-games)       | New               | Old Martian       |
| ------------------------------------ | ----------------- | ----------------- |
| Brain seat-games with a Mind Control | 44 of 123 (35.8%) | 35 of 123 (28.5%) |
| Mind Controls                        | 64                | 50                |
| Kills by controlled units            | 16                | 3                 |
| Captures by controlled units         | 13                | 5                 |
| Controlled units that died           | 43                | 37                |
| Released (Brain lost)                | 3                 | 1                 |

**Coarse balance** (the "new" column; Dry Land only): every Martian pairing
is inside 65/35 except Martian over Undead at 66.7% (32 of 48), which is the
same 32 of 48 with either Martian policy (the Undead pairing was 53% at
`7r25` in the [Martian balance report](../validation/RULESET_7_MARTIAN_BALANCE.md);
the move predates this pass, a watch item for the balance work). Mind
Control in 35.8% of Brain seat-games is above the contract's fallback line
(30%) and below the `7r25` 39% (limit 2, no wounded test).

**Parity.** 24 matches without a Martian seat (Human-Undead,
Goblin-Dinosaur, Ice Folk-Dwarf, Dwarf-Goblin, Undead-Ice Folk,
Dinosaur-Human; 11 x 11 and 14 x 14, seeds 0-1) end in the same state hash
and command count as under the engine-step policy (`c24e06d`), and so do 12
Martian matches (Martian-Undead, Goblin-Martian, Martian-Ice Folk) with the
switch off.

### Martian mobility play (`pulp_wars-1wy.4`)

The AI step of the
[Martian balance revision](../product/RULESET_7_BALANCE_MARTIAN_ICE.md#9-normal-ai-changes)
(identity `7r37`, no rule and no identity change): Beam Down after a carrier
Move and for pick-ups, the passenger that shoots on arrival, the Saucer's
Tractor Beam, and the Mothership's free Heavy Tractor Beam are used on
purpose. Everything is behind `MartianPolicyOptionsV7.mobilityPlay`
(`setMartianPolicyOptionsV7`, tests and harnesses only); off, the policy
decides as the engine step `pulp_wars-1wy.3` did. The rules live in
`src/ai/v7-martian.ts` and the Martian helpers of `src/ai/v7.ts`; they read
the public view, the offered commands, and the public queries
(`queryTractorBeamPathV7`), add no PRNG use, no elapsed-time input, and no
work units, and run only in a match with a Martian seat.

As Martians:

- **Carriers by ratio.** A Saucer gains 10 while the army has more than
  three front units per Saucer (none before the first front unit) and
  otherwise costs 20; in a threatened city it still costs 30 and gets no
  bias (bodies first). The Mothership keeps its rule (30 when offered, one
  per six front units), now at 8 Coins. The Grunt's threatened-city bias
  (14) was rechecked for Attack 2 and 9 HP: the threatened city still trains
  Grunts (the existing test), so it is unchanged.
- **A shot on arrival** (Beam Down, 906; 1180 when the shot kills). A
  passenger that still has its primary action and may act after moving (a
  beamed unit counts as moved: a Grunt shoots at full Attack, a heat ray at
  half power, a Shield Projector not at all), has no attack where it stands,
  is not a Brain, is not a threatened garrison, and does not stand on a
  settlement center, is set down where a hostile unit is in its range that
  no Move of its own reaches. The landing is outside visible lethal reach
  and not further from the passenger's campaign job than it stands; a shot
  that does not kill lands within two tiles of another own land unit. Value:
  2 per point of the hit, the target's value when it dies, 6 more from two
  tiles or more (no retaliation), minus twice the danger.
- **Extraction** (Beam Down, 890: after every chip, before the delivery by
  route and every routine Move). A unit that has used its primary action
  and stands in visible lethal reach, not on a settlement center, is set
  down outside it; by its retained value, then the least danger. A carrier
  that still has its primary action flies to within pick-up range (two
  tiles) of such a unit when a tile next to its landing is safe for the unit
  and the landing for the carrier (891, the Saucer and the Mothership).
- **The Saucer's pull.** The pull is the Saucer's whole action, so its own
  attack no longer counts toward a kill (the engine step counted it, as for
  the Mothership of `7r36`). A pull into a kill (1181) or into half of the
  target's HP and Shield (1150) must add to what the own attacks deal where
  the target stands. Own units that have moved and may still attack (a
  Grunt, a ray at half power) count.
- **The Mothership's free pull** (1184: before its own Move toward a target,
  1175, and every attack). Its own attack counts after the pull, so it pulls
  a unit from two or three tiles next to itself and shoots it; the kill
  setup stays at 1181, the siege pull at 1347.
- **The siege pull, set up** (1346). A puller that can still pull after a
  Move flies to a tile within its beam's reach of a hostile city center
  held by a unit the beam may target, when an own capturer next to the
  center can still step on, the first tile of the pull is open land, and
  the landing is outside lethal reach. Then the pull (1347) and the
  capturer's step (the generic 1290).
- **Shooters keep their distance.** A routine Move of a Martian ground unit
  with range 2 that ends next to a hostile melee unit it does not stand
  next to now, and not on a settlement center, costs 8 (among equal Moves
  it takes the tile two tiles away). The step back (904) is unchanged.
- **The wait rule goes.** An unmoved Saucer with a Beam Down worth taking
  may fly (Beam Down no longer needs an unmoved carrier); the beam is still
  taken first.
- **Map curiosities.** No Beam Down sets a unit down on a visible Giant
  Spider's provoke tiles (the candidate filter of the curiosity policy, like
  a Move or a landing), and a carrier does not fly to extract a unit whose
  only safe landing is one.

Against Martians (every seat in such a match):

- **Pulls.** The guard against a pull (1245) covers Saucers and reaches five
  tiles (above).
- **Carriers.** A hostile Mothership is worth 8 more (a Saucer already is).

Tried and dropped (they lost or did nothing in the development samples):

- A **hover rule** for Saucers (staging plus the tiles two from a hostile
  unit near own shooters): the old policy won both games on three seeds of
  one 36-game mirror with it; without it the same sample came out 19 to 17.
  The Saucer keeps the staging rule.
- The **delivery in the danger estimate** (a visible hostile carrier counted
  as able to set a shooter down within its Move plus three of any tile,
  [section 9](../product/RULESET_7_BALANCE_MARTIAN_ICE.md#9-normal-ai-changes)
  of the design): in a 28-game mirror the policy with it won 14, without it 16. Units
  that count a shot from every Saucer everywhere hold back. Not adopted;
  the estimate is unchanged.

**Head-to-head, Martian mirror** (a scratch harness that sets `mobilityPlay`
per seat before each decision; Dry Land, round cap 150, every seed in both
seat orders; the user's small-sample rule). The acceptance sample, on seeds
the rules were not developed on (11 x 11 seeds 300-309, 14 x 14 seeds
300-307):

| Board   | Games | Decided | New policy | Old policy |
| ------- | ----: | ------: | ---------: | ---------: |
| 11 x 11 |    20 |      20 |         12 |          8 |
| 14 x 14 |    16 |      16 |          8 |          8 |
| Total   |    36 |      36 | 20 (55.6%) |         16 |

No round cap, error, stall, or rejection. The edge is small and inside the
noise of 36 games: a Martian mirror is mostly decided by the map (16 of the
18 seeds were won by the same seat in both orders; the new policy won both
games of the other two). The development samples on other seeds, with
intermediate rule sets, came out between 16 of 36 and 27 of 48 for the new
policy; the sample of 16 was the one that led to dropping the hover rule.
The new policy wins on what it was for:

| Per 36 seat-games (acceptance sample)  | New | Old |
| -------------------------------------- | --: | --: |
| Tractor Beams                          | 119 |  83 |
| ... by a Mothership (Heavy)            |  38 |  19 |
| ... of a defender off a hostile center |  20 |   6 |
| Hostile units pulled and killed        |  42 |  17 |
| Beam Downs                             | 274 | 141 |
| ... pick-ups away from a city          |  66 |  11 |
| ... extractions                        |  63 |   1 |
| ... after the carrier moved            | 100 |  34 |
| Passengers that attacked on arrival    |  38 |   8 |
| Kills                                  | 410 | 324 |
| Units lost                             | 336 | 414 |
| Cities captured                        |  94 |  85 |
| Saucers trained                        |  76 |  49 |
| Motherships trained                    |  23 |  17 |

**Coarse look against each faction** (the new policy on both sides, Dry
Land, 11 x 11 and 14 x 14, one seed each (300) in both seat orders, four
games per opponent; Martian wins): Human 2, Undead 3, Goblin 3, Dinosaur 3,
Ice Folk 3, Dwarf 2: 16 of 24 (66.7%). The old policy on both sides wins the
same 16 of 24 on those seeds. On the 36 cells of the mobility probe's
default run (11 x 11 seeds 0-1, 14 x 14 seed 0, six games per opponent) the
new policy wins 27 (Human 5, Undead 4, Goblin 6, Dinosaur 4, Ice Folk 5,
Dwarf 3) and the old policy 27 (5, 4, 4, 4, 5, 5); the probe itself won 26
there. Together 43 of 60 (71.7%) for the new policy: Martians are far above
the 60% line of the design with either policy, so the rules of `7r37` put
them there, not this pass. The measurement and any tuning are
`pulp_wars-1wy.6`; the first step of the design's fallback ladder is Grunt
HP 8.

**Parity.** Every rule is behind the Martian gate (a Martian seat, a
Martian viewer, or a unit with Beam Down or the Tractor Beam), so a match
without a Martian seat decides as before.

## Ice Folk play (`pulp_wars-7g3.4`)

> **The one Freeze effect** (`pulp_wars-xv0t`, `7r133`): the Bolas, the
> Frost Bolt, the line `FREEZE`, and the Cold Aura are gone, and with them
> their scoring and the Bolas source of the shatter hunt. The Witch casts
> Cold Snap when it Freezes a hostile unit (`coldSnapScoreV7`) or when its
> ice serves a planned crossing (`iceColdSnapTilesScoreV7`); the crossing
> planner (`src/ai/v7-frozen-sea.ts`) builds with Cold Snaps and the Frost
> Giant's Cold Wake Moves (`previewColdWakeV7`); a Frost Giant's Move is
> scored by the units its Cold Wake Freezes. Text below that names the
> removed abilities describes the policy before `7r133`.

**Ice Folk Freeze (`pulp_wars-w49.37`).** Chill and Sluggish became one
status, Frozen ([current rules section 21.2](../product/RULESET_7_CURRENT.md#212-frozen)).
The policy reads `view.frozen` where this section says Chill (the option
`assumeTargetChilled` is `assumeTargetFrozen`), a Frozen unit of either side
is offered nothing and threatens nothing, and the "Sluggish units" rule
below is gone. Cold Snap's 6 and 3 now count a target that becomes Frozen
and one already Frozen, within its new range of 1. The new commands get
basic scores only, untuned: a Frost Bolt is scored by the Bolas rule, and a
Stampede by `previewStampedeV7` (1180 when a hit kills, else 900, valued by
its damage). The Witch's "Cold Snap reach" and the shatter set-ups use the
longer of Cold Snap's and Frost Bolt's reach. The rest of this section is
the design as built in `7g3.4`.

Every Ice Folk heuristic lives behind one gate: the match has an Ice Folk
seat (`src/ai/v7-ice-folk.ts`, `iceFolkMatchForPolicyV7`), or reads a fact
that only such a match has (a Chill entry, a Snow or Blizzard tile flag, an
Ice Folk unit's ability). A match without an Ice Folk seat never evaluates
any of it: the [parity run](#ice-folk-measurements) is byte-identical. The
rules and their values are in `src/ai/v7-ice-folk.ts`; the policy
(`src/ai/v7.ts`) calls them from its existing scoring steps. They read only
the public view (`chilled`, the `snow` and `blizzard` tile flags, the
`iceFolk.shatterThreshold` of a visible unit's stats), the offered commands,
and the public previews (`queryCombatPreviewV7` with `shatters`, `sweep`,
`snowball` (`plantedApplied` and `fortificationIgnored` before `7r134`),
`hiddenBlizzardPossible`, and the
option `assumeTargetChilled`), cached per decision. They add no PRNG use, no
elapsed-time input, and no work units. Values are in the policy's usual
units (a unit is worth its cost x 4 plus its HP).

Shared estimates (every match; all neutral without an Ice Folk seat):

- **Glide and deep snow.** A visible Ice Folk unit's reach (its threatened
  tiles) leaves known Snow at half cost (the Road rule; never the
  Frost Wyrm), and another faction's ground unit is stopped by known Snow
  (a Road edge waives it; Fieldcraft is assumed absent, as Forest freedom
  is). A Frost Wyrm's reach is a flyer's, over Deep Water too without
  Navigation (`pulp_wars-s55m.4`; the Sabretooth's reach ignored zones of
  control before).
- **Cities are threatened by the reach without Glide.** A unit's danger
  counts an Ice Folk unit's Glide, but the test of whether an own city is
  threatened uses the reach without it: with Glide every city near hostile
  Snow was threatened, and the policy trained and held its units at home
  instead of attacking ([measurements](#ice-folk-measurements)).
- **Rockfall** is in the reach only as the published range of a Yeti that
  stands on a Mountain. The reach from a Mountain a Yeti could walk to is
  left out: counting it made the policy too cautious and lost the
  head-to-head.
- **Engineering.** A hostile unit standing on a Mountain shows that its
  owner has Engineering, unless it needs none: a Martian walker or flyer, or
  a Mountain-born unit (a Yeti used to make every Ice Folk unit's reach
  cross Mountains).
- **Snow cover and the Blizzard.** The projected damage to an Ice Folk land
  unit on Snow with no fortification of its own has the x 1.5 cover (not
  added to Forest or Mountain cover); a shot from two or more tiles on one
  in the Blizzard of a visible Witch of its own seat is halved.
- **Shatter in every lethal-reach estimate.** A unit that the projected
  damage leaves at a visible Ice Folk melee unit's public Shatter threshold
  or below is in lethal reach when that unit can strike it from an adjacent
  tile next turn and it can be shattered then: it stays Chilled through its
  own End Turn (two turns left), or a visible hostile Witch is within four
  tiles of it (her Glide inside her own Blizzard, then Cold Snap range 2),
  or a visible hostile Sled within four (its Move, then Bolas range 2); a
  sluggish Witch or Sled reaches only its range. Never a `JUGGERNAUT`-role
  unit.
- **Values.** A visible hostile Witch is worth 12 more plus 4 for every own
  unit within two tiles of her (at most four), a Sled 6 more plus 4 when an
  own unit is within two tiles of it, a Mammoth 6 more (the Necromancer
  precedent).
- **Labels.** The Mammoth (`SWEEP`, labelled `DEFENDER`) is a line unit
  (`policyTacticalRoleV7`, the Triceratops precedent): it is not kept as a
  garrison. (The Boulder Yeti, later the Snow Golem, was one too while it
  had `BOULDERS`; since `pulp_wars-3qtp`, `7r134`, it is a siege unit like
  the Catapult: screened, with the siege ring and the volley bonus.) The Witch is never counted as a healer
  next to her target (she has no Tend Wounded).
- A ranged kill whose preview is flagged `hiddenBlizzardPossible` and that
  the halved hit would not make is scored as a chip, not a kill.

As the Ice Folk:

- **Production.** The Sled, the Mammoth, the Witch, the Snow Hunter, the
  Snow Golem, and the Frost Wyrm gain 10 as the first of their role. In a
  threatened city the Yeti gains 12 and the Sled and the Witch are worth -30
  (bodies first); in the preferred role the Yeti's repetition costs 5 a unit
  instead of 8. A Sled gains 6 while there is fewer than one per three front
  units (Yetis, Snow Hunters, Walruses, Mammoths, Snow Golems, Frost Wyrms, the
  Frost Giant) and at least two, otherwise it costs 20; a Mammoth gains 6
  while there is fewer than one per two other front units, otherwise it
  costs 20; the Witch gains 20 at war with three front units and no Witch
  (a second one with eight front units per Witch), otherwise she costs 20; a
  Snow Golem (one per three front units) and a Frost Wyrm (one per four;
  one per six for the Sabretooth before `pulp_wars-s55m.4`) gain 30, so
  they are bought when offered.
- **Research.** Drill and Scouting (the Mammoth and the Sled) at 1062, just
  above the role plan; with two cities Administration and Marksmanship at
  1170 (the Dinosaur signature priority); Deep Winter (1150) once the seat
  owns two cities or has a wounded unit within two tiles of an own center;
  Brittle (1150) once it has Deep Winter and owns a Chill source; then
  Sawmilling and Chivalry (the shorter chain first; 1150 with five front
  units, 1062 before). The free opening technology keeps the existing
  scorer.
- **The Witch.** She takes the Pressure job like any unit (the campaign
  plan already gives her one and counts her in the wave at home). Her Move
  (1296, first in the turn) goes to her best destination by this key: not
  into visible lethal reach; the most own land units other than Witches
  within 1; not adjacent to a visible hostile unit; the most hostile land
  units within Cold Snap range; the route progress toward the wave's target;
  the least danger. She moves only when a destination is strictly better
  than her tile, never out of a wave that has not formed, and makes no other
  routine Move. Cold Snap (1295) is cast whenever it is offered, before
  every attack, worth 6 per target that becomes sluggish and 3 per refresh.
- **The Bolas** (the spec's target rule): on a hostile unit that some own
  unit's offered attack would shatter once Chilled (the offered attacks'
  previews with `assumeTargetChilled`, the shatter set-ups of
  `previewBolasV7`), the most valuable first, at 1293 (after Cold Snap,
  before every attack); else on a hostile unit that is not Chilled and can
  reach and attack an own unit next turn, the highest projected damage
  first, at 1186 (above ordinary kills), unless the Sled has a kill of its
  own; else none. Never on a unit that is already Chilled or that an own
  Witch's offered Cold Snap covers this turn.
- **Chill, then Shatter.** A Shatter kill gains 4 (no Grave, no blast). A
  hit that does not kill a Chilled unit but leaves it at the threshold or
  below, when another offered attack then kills it (the lethal follow-up
  test, which previews the Shatter) and no own attack kills it outright now,
  goes at 1179 (above every chip) and gains half the target's value. Chips
  (900) go in the spec's order: Snow Hunters (903, Cold Blood), Mammoths
  (902, Sweep), the other units (901), Sleds (900).
- **Sweep, the Snowball, the Frost Wyrm.** A Mammoth's attack gains 8 when
  it tramples Field Defense, 4 per flank unit it shatters (`7r134`: a flank
  hit is full damage and can shatter), and 6 per flank victim it leaves
  Chilled in the window for another offered attack (the flank damage and
  kills are the generic splash values, read from the preview's `splash`).
  An unmoved Snow Golem with an offered attack makes no routine Move (it
  cannot attack after one since `7r134`; the planted throw before), and a
  Snowball that leaves its hostile target alive and Frozen is valued like
  a Frost Breath (below; its Boulders' 3 per fortification level ignored
  went with `7r134`). The Frost Wyrm (`pulp_wars-s55m.4`; the
  Sabretooth's backline and isolated kill values are gone with it) chips
  first (904, before the Snow Hunters' Cold Blood and the blows that
  Shatter); its Frost Breath gains 6 on a hostile unit not Frozen yet, 6
  more on a ship or an embarked unit, and 4 more on a unit whose reach
  covers an own unit; a hit whose freeze leaves the target at the Shatter
  threshold or below for another own Ice Folk unit's offered blow from the
  next tile goes at 1179 and gains half the target's value. It flies over
  water to strike (its reach is a flyer's, over Deep Water without
  Navigation), never moves into visible lethal reach unless it can strike
  from there (a kill or a survivable hit) or it is no worse, and its attack
  that neither kills nor leaves it alive is not a candidate (the Vampire
  rule, which counts the target its breath freezes out of the enemy's next
  turn). A ship's water is not Frozen by a Wyrm whose acceptable strike on
  it freezes it anyway.
- **Moves.** The objective (route progress) of an Ice Folk unit's Move is
  scaled by 8 and gains 4 within 1 of an own Witch, 2 on Snow, and 1 for a
  Yeti on a Mountain within Rockfall range of a visible hostile unit: these
  decide only at equal progress. A wave made only of Mountain-born units
  routes over the Mountains; a Mountain-born unit marching with any other
  unit keeps the shared route.

Against the Ice Folk (every seat in such a match):

- **The Witch first.** A kill on a hostile Witch goes at 1182 (above every
  other kill). When this turn's offered attacks on her (each attacker's best
  hit, at least two attackers) reach her HP, each hit on her that does not
  kill goes at 1179 (ranged, no retaliation) or 1178, gains 10, and is never
  rejected as harmful.
- **Sluggish units.** A sluggish own unit with an offered attack makes no
  routine Move (it attacks from where it stands); without one it moves only
  when the Move ends outside the melee reach of the visible Ice Folk units,
  makes route progress with no visible hostile land unit within three
  tiles, or leaves a visible Witch's two tiles.
- **Cold Snap reach.** A unit of another faction makes no routine Move
  without route progress from outside into four tiles of a visible hostile
  Witch.
- **The Shatter window.** A unit that only a Shatter kills where it stands
  (lethal reach with the Shatter rule, not without it) steps to a tile out
  of lethal reach (935, above the half-HP Recover). An attack whose
  retaliation leaves a Chilled or chillable attacker where a visible Ice
  Folk melee unit's next hit would shatter it costs half the attacker's
  value.
- **Hostile Snow.** A fragile unit (ranged, siege, support, or below half
  HP) pays 3 for ending a routine Move on hostile Snow (a hostile Ice Folk
  territory or a Blizzard).

Not covered: the Goblin rule (a goblin-crewed unit that will be sluggish
takes its Kaboom now) and the Martian note (no Shield against Chill: the
Shield-aware danger already ignores Chill, which is not damage). The Frost
Giant uses the generic Juggernaut play.

### Ice Folk measurements

All on Dry Land, Normal against Normal, Rival mode, the balance-testing
policy's coarse samples, at `pulp-wars-poc-7r25` (the leave-one-out runs at
7r24, before the Martian coarse balance; the Ice Folk numbers are the same
in both). "Generic" is the policy of `9519700` (the ordinary policy on the
Ice Folk registration); "Ice Folk" is this policy. The runs used a scratch
harness that loads both policies over the same engine and gives each seat
its own policy; nothing in the shipped policy switches.

**Head-to-head, Ice Folk mirror** (the Ice Folk policy on one seat, the
generic one on the other, every seed in both seat orders):

| Board   | Seeds | Round cap | Decided | Ice Folk policy | Generic |
| ------- | ----: | --------: | ------: | --------------: | ------: |
| 11 x 11 |  0-59 |       120 |     120 |              75 |      45 |
| 14 x 14 |  0-29 |       150 |      60 |              32 |      28 |
| Total   |       |           |     180 |       107 (59%) |      73 |

On fresh seeds (11 x 11, 60-119, at 7r24) it won 67 of 120. The edge is
mostly on 11 x 11, where most games are decided by round 15.

**Leave-one-out** (11 x 11, seeds 0-59, 120 games each, at 7r24, with
every rule of the final policy but one; the full policy won 64 there before
the Rockfall reach was dropped): without the Rockfall reach 75 (so it was
dropped), without the Bolas 59, without the Glide in unit danger 58,
without the Mountain-born wave route 58, without the production rules 61;
without the research, attack, Witch and Cold Snap, Move, estimate,
Engineering, line-unit, or counterplay rules 64 to 67, within the noise of
the sample (about 5 games). On 14 x 14 (seeds 0-29, 60 games each, full
policy 32) the Bolas and the Move rules (28 without each) were the clearest
contributors and the Witch's rules neutral (33 to 35 without). An earlier
40-game run with Glide in the threatened-city test won 12 of 40 against 28
(21 of 40 without it), which is why cities ignore Glide.

**Usage** (the Ice Folk policy's seats in the 180-game head-to-head; in
brackets the generic policy's): units trained: Yeti 1,095 (861), Sled 428
(515), Mammoth 388 (546), Witch 112 (41), Snow Hunter 97 (24), Snow Golem
68 (71), Sabretooth 32 (0); seats that trained a Witch 68 of 180 (30), a
Snow Hunter 51 (16), a Mammoth 131 (119). Chills applied: Bolas 794 (0),
Cold Snap 450 in 335 casts (0), Cold Aura 397 (276). Shatter kills 294
(40), by what brought the victim into the window: earlier damage 146, a Yeti
hit 92, another hit 34, a Snow Hunter shot 11, a Boulder 6, a Sweep flank
4, a charging Sled at full HP 1; 201 Bolas were followed by a Shatter
within the thrower's next turn. Sweep: 523 Mammoth attacks with 114 flank
hits. Rockfall shots 513 (333), 40 kills. Witches: 112 trained, 21 killed,
91 alive at the end (generic: 41, 22, 19). Kills and losses 1,326 and 1,182
(1,086 and 1,405).

**Against each faction** (this policy on both sides, seeds 0-14 in both
orders on 11 x 11 and 0-9 on 14 x 14, Ice Folk wins first; in brackets the
generic policy on both sides, 11 x 11):

| Opponent  | 11 x 11 | 14 x 14 | Total       | Generic 11 x 11 |
| --------- | ------: | ------: | ----------- | --------------: |
| Humans    |    21-9 |    13-7 | 34-16 (68%) |           17-13 |
| Undead    |   20-10 |    12-8 | 32-18 (64%) |           16-14 |
| Goblins   |    23-6 |    14-6 | 37-12 (76%) |            23-7 |
| Dinosaurs |    24-6 |    12-7 | 36-13 (73%) |            23-7 |
| Martians  |    24-6 |    11-9 | 35-15 (70%) |            20-9 |

Goblins and Dinosaurs (and Martians on 11 x 11) are beyond 70/30, as they
already were under the generic policy; the numbers are the balance bead's
(`pulp_wars-7g3.7`, which gave the Yeti 9 HP and Defense 1.5 at `7r27`: 52%
to 57% against every faction in the
[Ice Folk balance report](../validation/RULESET_7_ICE_FOLK_BALANCE.md)). The counterplay rules ("against the Ice Folk") were
measured by the same matchups with and without them for the other seat:
the other factions won 73 of 247 decided games with them and 67 of 249
without, a slight tendency.

**Parity.** 45 matches without an Ice Folk seat (Human-Undead,
Goblin-Dinosaur, Dinosaur-Human, Undead-Goblin, Martian-Human,
Martian-Dinosaur, and the Martian mirror on 11 x 11, seeds 0-5;
Human-Goblin-Dinosaur on 14 x 14, seeds 0-2) end in the same state hash
after the same number of accepted commands under both policies. The
Engineering fix can change a match with a Martian walker or flyer on a
Mountain (it no longer implies Engineering); none of the 18 Martian matches
changed.

**Cost.** The checked late public view decides in about 5 ms under either
policy, and an Ice Folk view at round 18 of a 14 x 14 match in about 15 ms
under either. The longest synchronous decision in the head-to-head runs was
374 ms on a loaded machine (four matches in parallel); the most accepted
commands in one turn was 87 (an Ice Folk-Dinosaur match on 14 x 14), below
the 128-command cap.

## Dwarf play (`pulp_wars-78i.4`)

Every Dwarf heuristic lives behind one gate: the match has a Dwarf seat
(`src/ai/v7-dwarf.ts`, `dwarfMatchForPolicyV7`), or reads a fact that only
such a match has (a mound in `view.burrowed`, the `dwarf` block of the public
unit stats, a `bombedThisTurn` entry). A match without a Dwarf seat never
evaluates any of it: the [parity run](#dwarf-measurements) is
byte-identical. The rules and their values are in `src/ai/v7-dwarf.ts`; the
policy (`src/ai/v7.ts`) calls them from its existing scoring steps. They read
only the public view, the offered commands, and the public previews
(`previewBombRunV7` with its `landingThreat`, `previewAssembleV7`,
`queryCombatPreviewV7` with `push`), cached per decision. The tunnel preview
is never used: its eruption is a forecast (`projected`), so the policy
scores destinations from the visible units and never counts an eruption as
damage dealt. They add no PRNG use, no elapsed-time input, and no work
units. Values are in the policy's usual units (a unit is worth its cost x 4
plus its HP).

**The switch.** `DwarfPolicyOptionsV7` has three groups: `dwarfPlay` (the
Dwarf seat's own rules), `againstDwarves` (every seat's estimates of Dwarf
units and the counterplay), and `expansionTunnel` (the optional Mole rule 5
of the spec). The shipped policy plays the first two; the third is off
because its head-to-head was neutral. With the first two off, the policy
decides exactly as the generic policy of `78i.3` did (the
[measurements](#dwarf-measurements)); the head-to-head harness and the tests
set the switch with `setDwarfPolicyOptionsV7`, nothing else does.

Shared estimates (every seat in a match with a Dwarf seat):

- **Mounds.** A ground unit (or an Egg's nest tile) next to a hostile Mole
  mound takes its eruption (2, 3 with Blasting Charges, the public
  `dwarf.eruptionDamage`) at the Dwarves' next Start Turn, and every tile
  within 2 of a hostile mound is in its unit's surfacing reach (it comes up
  fresh: Move 1 and an attack). Both are in a unit's visible danger.
- **Gyrocopters.** A visible hostile Gyrocopter that is not sluggish
  threatens one bomb (its owner's public `bombDamage`) on every tile within 2
  of it, once per unit (the largest, whatever the number of Gyrocopters).
- **Plated, Unflinching, Dig In.** A projected hit on a Steam Tank is
  capped at its public `plated`; a construct attacks with its maximum HP; a
  dug-in Hammerer or Mole (the public `dwarf.dugIn`) that stays where it
  stands has the Field Defense level (never stacked with Field Defense, and
  never after a planned Move). Attack decisions use the exact previews,
  which carry all three.

As the Dwarves:

- **The Mole** (one planned `TUNNEL` per Mole; every other offer is pruned
  before scoring, so the large offer list costs one cheap score per
  destination):
  1. _defence:_ a Mole within 2 of an invader (a visible hostile land unit
     within 2 of an own center) walks and hits; one 3 or 4 tiles from an
     invader tunnels (1150) to the offered destination next to it with the
     best eruption score;
  2. _offence:_ on a Pressure job whose wave has set out, with a route of 4
     or more steps (or a route blocked by terrain), it tunnels (875, above
     the routine Moves and below the chips) to the destination with the
     best eruption score (2 for each visible hostile ground unit next to
     it, 3 more for each `CATAPULT`, `MARKSMAN`, or `CAPTAIN`-role one) plus
     the route progress; a destination next to three or more hostile melee
     units is skipped unless it is next to the target's center, and one
     that erupts on nobody must make two steps of progress and stay within
     3 of another own land unit (the Mole surfaces next to its wave);
  3. _rider:_ it takes an adjacent fresh Hammerer when a rider tile is
     offered (never the garrison of an own center with a hostile unit
     within 3), on the rider tile next to the most hostile land units, the
     back-liners first; a Hammerer gains 2 for ending a routine Move next to
     an own Mole;
  4. _after surfacing_ both use the ordinary attack choice;
  5. it never tunnels off an own city center with no other own land unit
     next to that center.
- **The Gyrocopter** (one planned `BOMB_RUN` per Gyrocopter): each offer is
  scored by `min(bombDamage, target HP)`, plus 10 when it kills, plus 6 on a
  `CATAPULT`, `MARKSMAN`, or `CAPTAIN`-role target, minus **half** the
  landing threat; the best three by the policy's own danger estimate are
  previewed exactly (`previewBombRunV7`), and the best above zero is taken.
  It never lands where `landingThreat` is 8 or more unless the bomb kills a
  `CATAPULT` or `CAPTAIN`-role unit. Since the Gyrocopter pass
  (`pulp_wars-w49.44`, `7r102`) every tile of the Gyrocopter's Move and its
  own tile are landings, so among runs of equal value the lowest landing
  threat goes first, then the landing nearest its start: it drops the bomb
  and returns to safety. A bomb that leaves its target within one
  offered hit of death goes before every kill (1185); one that kills goes
  after the chips (895); any other at 880. A Gyrocopter never ends a routine
  Move on water or into visible lethal reach that is worse than where it
  stands; otherwise it takes the ordinary scout and Pressure jobs.
- **The Gunner:** an unmoved Gunner with an offered attack makes no routine
  Move (it fires twice where it stands); its chips go at 902, after the bombs
  and before the melee chips.
- **The Engineer:** `ASSEMBLE` on a Pressure job or within 3 of a visible
  hostile unit, on the offered tile nearest the target (the job's city, or
  the nearest hostile unit) that is not next to a visible hostile melee
  unit, at the land-production priority (1205 at war while units are
  short, otherwise 1080), one higher when the home city is more than 4
  tiles from the target; the savings plan holds it like training. Repair restores 4 (machines 4 and others 2 until `7r157`) and values HP on a construct double; with 3 or more HP in all it goes at 905, before the chips. Its Moves gain
  1 per missing HP of an adjacent own construct and pay 6 next to a visible
  hostile melee unit.
- **Dig In:** a dug-in Hammerer or Mole with a visible hostile land unit
  within 3 makes no routine Move (its attacks are unchanged).
- **The Steam Cannon** plays like a Catapult; a shot whose Knockback pushes
  a unit off a hostile center gains 8, off Field Defense 4, and 2 for each
  own melee unit next to the push tile (at most three).
- **Production.** The Mole, the Gunner, the Engineer, the Cannon, and the
  Tank gain 10 as the first of their role. In a threatened city the
  Hammerer gains 12 and the Mole 6, and the Gyrocopter and the Engineer cost 30. The Hammerer's repetition costs 5 a unit instead of 8. A Mole gains 6
  while there is fewer than one per three other front units, otherwise it
  costs 20. The first Gyrocopter gains 4 at war with four front units, and
  further ones are valued as usual up to one per five front units
  (otherwise they cost 20). The Engineer gains 16 at war with four front
  units once it has work (Marksmanship for Assemble, or two machines to
  mend), a second one with eight front units per Engineer, otherwise it
  costs 20. A Cannon beyond one per four front units costs 20. The Tank
  comes through the savings plan.
- **Research** (the free opener keeps the existing scorer): Drill at 1062
  (just above the role plan); Dig In at 1150 once a visible hostile unit or
  mound is within 3 of an own center; with two cities Marksmanship at 1170
  and Raiding (Dive) once the seat owns a Gyrocopter; Administration at 1150
  once it owns a Gunner or two Moles; Scouting at 1062 with four front
  units; Blasting Charges at 1150 against a visible Walled city or a Martian
  seat; then Sawmilling and Chivalry (1150 with five front units, 1062
  before).

Against the Dwarves (every seat):

- **Mounds.** A ground unit never ends a routine Move next to a hostile Mole
  mound whose eruption kills it (HP plus Shield at most the eruption); a
  ranged or siege unit pays 3 for ending one in a ring; a unit the next
  eruption kills where it stands steps out of every ring (935, the
  Shatter-escape tier) to a tile with less visible danger.
- **Targets.** A visible Engineer is worth 6 more plus 4 for each construct
  of its owner within 2 of it (at most three); a Gyrocopter that landed next
  to an own unit 6 more.
- The surfaced pair and dug-in units need no rule: the exact previews show
  that a surfaced unit abroad is not dug in, and the harmful-attack test
  already rejects a hit on a dug-in unit that achieves nothing.

Not covered: the Brass Titan uses the generic Juggernaut play with the
construct estimates; the Steam Tank the generic Knight play (it has no
Overrun).

### Dwarf measurements

All on Dry Land, Normal against Normal, Rival mode, the balance-testing
policy's coarse samples, at `pulp-wars-poc-7r30`. "Generic" is the policy of
`087edb2` (the ordinary policy on the Dwarf registration, the `78i.3`
baseline); "Dwarf" is this policy. A scratch harness loads one policy module
and sets the switch before each seat's decision; with both groups off it
reproduces the `087edb2` policy byte for byte (6 Dwarf matches, 4 Dwarf
mirrors and 2 against Humans, against a copy of the `087edb2` policy).

**Head-to-head, Dwarf mirror** (the Dwarf policy on one seat, the generic
one on the other, every seed in both seat orders, with
`allowDuplicateFactions`):

| Board   | Seeds | Round cap | Decided | Dwarf policy | Generic |
| ------- | ----: | --------: | ------: | -----------: | ------: |
| 11 x 11 |  0-29 |       120 |      60 |           35 |      25 |
| 14 x 14 |  0-14 |       150 |      30 |           15 |      15 |
| Total   |       |           |      90 |     50 (56%) |      40 |

The first draft lost (30 of 64 on 11 x 11): it trained 112 Gyrocopters and
97 Engineers in 64 seat-games (the generic policy trains neither) and pushed
Scouting with Drill. Leave-one-out on 11 x 11 (64 games each) showed the
tunnels (25 of 64 without them) and the bombs (27 without) winning and the
production and research rules losing (40 of 64 without the production rules);
the production and research above are the second draft (35 of 64, then 37
with half the landing threat). On 14 x 14 no single group moved the result
beyond the noise (14 to 16 of 30 without production, Dig In hold, or
research). Most seeds are won by the same seat in both orders.

**Measured deviations from the spec's rules:**

- The bombing-run score subtracts **half** the landing threat. With the whole
  threat the Gyrocopters bombed 14 times in 64 seat-games (34 of them had a
  Gyrocopter: the 4-Coin scout of spec concern 5); with half of it 73 times,
  winning 37 of 64 against 35. The hard limit of 8 stands.
- **The optional expansion tunnel** (Mole rule 5) is implemented behind the
  switch and **dropped**: against the same policy without it, 21 of 40 on
  11 x 11 (seeds 0-19) and 10 of 20 on 14 x 14 (seeds 0-9), 31 of 60. It
  added about 11 tunnels in 60 seat-games and no city by round 15 (125
  cities at round 15 with and without it).
- **The "against the Dwarves" group is kept although it is neutral on wins**
  (the second-pass precedent: neutral and it moves the measured problem).
  In the 144 coarse-matchup games below, the other factions won 72 with it
  and 72 with the generic policy (70 games differed, 6 outcomes flipped, 3
  each way), and killed 50 Engineers (in 23 of 55 seat-games with one)
  against 37 (19 of 52).

**Telemetry** (the Dwarf policy's 90 seat-games of the head-to-head; in
brackets the generic policy's): units trained: Hammerer 764 (995), Mole 277
(218), Engineer 79 (0), Gyrocopter 56 (0), Gunner 56 (55), Tank 53 (31),
Cannon 35 (99); seat-games with a Gyrocopter 45, an Engineer 36, a Gunner 33. Tunnels 184 (89 with a rider; in 58 seat-games, with a rider in 37);
eruptions 184, 131 hitting someone, 496 HP of damage, 3 kills; surfaced
Moles and riders lost before their owner's next turn 34. Bombing runs 88
(in 37 seat-games), 345 HP, 13 kills; Gyrocopters lost after a bomb 11.
Assembles 154 (in 26 seat-games); Repairs 65 restoring 227 HP; Gunner shots
615, 235 of them second shots. Dig In: 624 dug-in unit-turns at the end of
the seat's turns (126); attacks on dug-in Dwarf units 163 by the generic
seat, 89 by the Dwarf one. Cities at round 15: 189 (191).

**Against each faction** (this policy on both sides, seeds 0-7 in both
orders on 11 x 11 and 0-3 on 14 x 14, round cap 150, Dwarf wins first):

| Opponent  | 11 x 11 | 14 x 14 | Total | Eruption kills | Bomb kills | Engineers killed |
| --------- | ------: | ------: | ----- | -------------: | ---------: | ---------------: |
| Humans    |     8-8 |     5-3 | 13-11 |              0 |          5 |           4 of 9 |
| Undead    |    10-6 |     4-4 | 14-10 |              1 |          4 |           4 of 9 |
| Goblins   |     8-8 |     2-6 | 10-14 |              1 |          5 |           6 of 9 |
| Dinosaurs |     8-8 |     6-2 | 14-10 |              0 |          0 |          4 of 10 |
| Martians  |     9-7 |     2-6 | 11-13 |              0 |          1 |          2 of 10 |
| Ice Folk  |     7-9 |     3-5 | 10-14 |              0 |          2 |           3 of 8 |

("Engineers killed": seat-games in which the opponent killed an Engineer,
of those in which the Dwarves trained one.) No pairing is beyond 70/30
(the widest are 14-10 and 10-14); no stalls, policy errors, or round caps.
For the balance bead (`pulp_wars-78i.7`): eruptions almost never kill
(2 kills in 296 eruptions; none against four factions), bombs never killed a
Dinosaur unit, the opponents kill Engineers in fewer than half of the
seat-games with one (Martians 2 of 10), and Gyrocopters scored 17 kills for
31 losses after a bomb (0.55 per loss, above the 0.3 watch band).

**Parity.** 26 matches without a Dwarf seat (Human-Undead, Goblin-Dinosaur,
Martian-Ice Folk, Dinosaur-Human, Ice Folk-Goblin, and Undead-Martian on
11 x 11, seeds 0-3; Human-Goblin-Dinosaur on 14 x 14, seeds 0-1) end in the
same state hash after the same number of accepted commands under this policy
and the policy of `087edb2`.

**Cost.** On 60 Dwarf views with 40 or more Tunnel and bombing-run offers
(Dwarf mirrors on 14 x 14, at most 518 Tunnel offers in one view) a
synchronous decision takes 2.3 ms at the mean and 5.4 ms at most under the
Dwarf policy, against 2.9 and 6.3 ms under the generic one (which scores
every offer). The retained late view
(`npx tsx scripts/benchmark-ruleset-v7-normal-policy.ts`) decides the same
command with the same hash in about 3 ms (synchronous) and 20 ms in 8 ms
slices. In the measurement runs (378 games, four matches in parallel) the
longest decision was 189 ms. No Dwarf rule brought a turn to the
128-command cap; one 14 x 14 Dwarf-Human match (seed 3) reached it in rounds
71 and 72, on both seats, through the generic `REDEVELOP` and
`BUILD_LUMBER_CAMP` pair repeated on one tile (the issue noted under the
[Martian measurements](#martian-measurements), since fixed by
[`pulp_wars-9s0.9`](#the-redevelop-and-rebuild-cycle-pulp_wars-9s09)).

## Candy play (`pulp_wars-jdb.4`)

The Candy rules of
[the Candy contract, section 14](../product/RULESET_7_CANDY.md#14-normal-ai-requirements)
live in `src/ai/v7-candy.ts`. Every rule is gated on a match with a Candy
seat and reads only the public view (`sugarRush`, `crumbs`, the `candy` stat
block), the offered commands, and public previews. `CandyPolicyOptionsV7`
switches each group on and off; with all off the policy decides as the
`pulp_wars-jdb.3` policy, decision for decision (checked over six matches
with Candy seats, 1,573 decisions, against a copy of that policy; and with
the default options over three matches without a Candy seat, 981 decisions).

As the Candy (an own unit of Candy kind):

- **Sugar Rush** (`rush`). A plan per offered `SUGAR_RUSH`, only for a unit
  with a visible hostile unit within its Move + 1 + range or a threatened own
  center in Rushed reach:
  1. _kill_ (1179, or 1279 against a unit that threatens an own city, so the
     plain kills of the tier go first): the exact preview of the Rushed
     attack (`assumeSugarRush`, from the unit's tile or the end of a Rushed
     Move) kills a target that no plain plan of the unit kills, and the unit
     does not end in visible lethal reach (the danger estimate without the
     dead target) unless the target is a `CATAPULT`, `CAPTAIN`, or `KNIGHT`
     role. A Chocolate Bunny also needs a Sugar Frenzy target next to its new
     tile, or a key kill. A target another Rushed own unit is about to kill
     is left to it. The plan's Move then has the kill tier (1180 or 1280),
     and the kill follows by the ordinary score;
  2. _city_ (1251): the Rushed Move reaches a threatened own center with no
     own unit on it that the plain Move cannot;
  3. _home_ (one above the attack's tier): with Home Sweet Home, an offered
     attack that leaves the unit on or next to an own center (never for a
     Confectioner, and never for a chip of a unit below half its HP, which
     recovers instead).
     The defender of a threatened own center never leaves it for a plan.
- **The Crash** (`crashRetreat`). A Crashed unit next to a visible hostile
  melee unit moves to a tile with less visible danger (935) or holds; any
  other Crashed unit makes no routine Move into more danger than where it
  stands.
- **Re-bake** (`rebake`). The one best offered Re-bake per Confectioner
  (the dearest role, the lowest `turnsLeft`, then `(y, x)`) at 1265, before
  `TRAIN`; never where the copy would stand in visible lethal reach with no
  own center next to it and no own fighting unit beside it. A Confectioner
  with no offered Re-bake walks (1176) next to the best affordable own Crumbs
  within 3, or a step closer when they last another turn, never into
  visible lethal reach.
- **Pie first** (`pieFirst`). A Pie Launcher's chip that Splats a target an
  own unit has an offered adjacent attack on goes 3 above its tier and is
  worth the retaliation those attacks would take.
- **Sugar Toss** (`sugarToss`). The one best target per Gunner (the one it heals most; the highest role cost, a Golem counts 12; the lowest HP; the lowest ID): at 905 when
  every offered attack of the Gunner neither kills nor deals 3 and none is
  on a unit that threatens an own city, at 650 when it has no offered
  attack.
- **Production** (`production`): the first Marshmallow, Gunner, Confectioner,
  Pie Launcher, and Chocolate Bunny gain 10; in a threatened city the Toffee Trooper
  gains 12 and the Confectioner and the Pie Launcher cost 30; a Confectioner
  beyond one per six front units and a Pie Launcher beyond one per four cost 20.
- **Research** (`research`; the free opener keeps the existing scorer):
  Drill when a hostile unit is in sight, else Marksmanship (1062); Home Sweet
  Home once a visible hostile unit is within 3 of an own center (1150);
  Administration at two cities and Sawmilling against a visible Walled city
  or at three cities (1150); then Drill, Chivalry, and Peppermint Surprise
  (1062).

Against the Candy (every seat):

- **The Crash** (`readCrash`): a Crashed hostile unit adds nothing to the
  danger estimate, and wins a tie of the attack score (1).
- **Crumbs** (`eatCrumbs`): a routine Move that is no step back gains 2 on
  its objective value for ending on hostile Crumbs it knows of (since
  `7r156` a Candy seat only, so a mirror match), unless the bite kills,
  the tile is in visible lethal reach after it, or the bite is taken for a
  role that costs less than 4 or takes half the eater's HP.
- **Bounce** (`respectBounce`): a melee attack whose preview says
  `WILL_BOUNCE` loses 1.
- Confectioners are hunted by the existing support hunt.

Not covered (open, with no bead yet;
[current rules, known discrepancies](../product/RULESET_7_CURRENT.md#25-known-discrepancies)):
the wave plan still counts Crashed units; Marshmallows and the
Golem use the generic Guard and Juggernaut placement. The projection of a
moved unit (`projectPublicUnits`) now drops the `SUGAR_RUSH` Attack
modifier with the bonus it recomputes without, so the exact preview adds it
back under the first-attack rule (the Knight sequence planner of a Rushed
Chocolate Bunny reads it).

### Candy measurements

Dry Land, 11 x 11, Normal against Normal, Rival mode, at `pulp-wars-poc-7r38`,
small samples by the balance-testing policy. A scratch harness sets the
switch before each seat's decision; every seed is played in both seat
assignments.

**Head-to-head, Candy mirror** (this policy on one seat, the `jdb.3` policy
on the other, `allowDuplicateFactions`): seeds 0-19, 40 games, **27 to 13**;
the final code again on seeds 0-14, 30 games, **21 to 9**. In those 30 games
the Candy policy Rushed 213 times with 192 Rushed attacks, Re-baked 5 times,
Tossed 13 times, and Splatted 44 times. After the merge with `7r39` (the
Grunt at 8 HP and the siege of a single-file front), seeds 0-9, 20 games:
**13 to 7**.

**Leave one group out** (the whole policy against the policy without the
group, Candy mirror, seeds 0-14, 30 games each; wins of the whole policy
first):

| Group left out          | Result  | Decision                                |
| ----------------------- | ------- | --------------------------------------- |
| `rush`                  | 18 – 12 | kept                                    |
| `production`            | 17 – 13 | kept                                    |
| `research`              | 17 – 13 | kept                                    |
| `pieFirst`, `sugarToss` | 16 – 14 | kept                                    |
| `eatCrumbs`             | 16 – 14 | kept                                    |
| `respectBounce`         | 16 – 14 | kept                                    |
| `readCrash`             | 15 – 15 | kept (neutral; the contract's rule)     |
| `rebake`                | 14 – 14 | kept (neutral; 8 Re-bakes in 30 games)  |
| `crashRetreat`          | 14 – 16 | kept (inside the noise; the contract's) |
| Rush bonus in danger    | 11 – 18 | **dropped**                             |

The dropped rule added the Rush bonus (+1 Attack) of every free hostile
Candy unit to the danger estimate; it was not in the contract, made every
seat too timid against the Candy, and is removed from the code.

**Against the Candy, a Human seat** (seeds 0-14, both seat assignments,
against this Candy policy): 14 of 30 with the three "against" rules, 15 of 30 without them: neutral on wins (the second-pass precedent: kept as the
contract's rules).

**Candy against each faction** (this policy on both seats, seeds 0-2 in
both seat assignments, 6 games each; in brackets the `jdb.3` policy on the
Candy seat): Humans 2 (2), Undead 5 (1), Goblins 2 (2), Dinosaurs 3 (1),
Martians 2 (1), Ice Folk 3 (1), Dwarves 3 (1): **20 of 42** (9 of 42). A
sanity sample, not a balance result. No match stalled,
none had a rejected command, and the longest turn had 59 accepted commands.
The coarse balance bead (`pulp_wars-jdb.7`) was closed on this sample at the
user's direction, with no number changed
([balance record](../product/RULESET_7_CANDY.md#195-balance-record-pulp_wars-jdb7));
it predates the Grunt's 8 HP of `7r39`, the village density of `7r40`, and
the 3 starting Coins and tier 3 base cost of 9 of `7r41`.

## The naval branch (`pulp_wars-5ti.2` and `5ti.3`)

**Status: every faction plays the branch; none of it is measured in
matches.** The two engine steps of the
[naval branch](../product/RULESET_7_NAVAL_BRANCH.md) (folded into
[current rules section 14](../product/RULESET_7_CURRENT.md#14-naval-rules)
and [section 21.16](../product/RULESET_7_CURRENT.md#2116-the-frozen-sea) by
`pulp_wars-5ti.9`) changed the policy only where it had to stay correct.
`pulp_wars-5ti.4` added the play of
[overlay section 13.1](../product/RULESET_7_NAVAL_BRANCH.md#131-seafaring-seats-bead-5ti4)
for a Human, Undead, Goblin, Dinosaur, Martian, Dwarf, or Candy seat. The
rules live in `src/ai/v7-naval.ts` and are the same for the seven (their
ships are the same three); `src/ai/v7.ts` calls them at the candidate
filter, the scores, the city's training choice, and the threat estimate.
Every rule returns its neutral value in a view without a ship, so Dry Land
and every position without a naval unit decide as before.

### The seafaring seats (`pulp_wars-5ti.4`)

| Rule             | What the seat does                                                                                                                                                                                                                                                                                                                  | Where                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| Research         | Boarding (Seamanship) at 1170 with a hostile ship in sight and a warship of its own afloat; at 1075 with a hostile ship in sight or two naval units of its own. Submersibles at 1170 with Seamanship and a hostile Battleship in sight; at 1105 for the Harbours of three docks. Navigation and Shipbuilding stay the naval plan's. | `navalBranchResearchV7`                                               |
| Training         | A Submarine while a hostile Battleship is in sight and its Submarines are fewer than twice those Battleships; a Patrol Boat while a hostile Submarine is in sight and its Patrol Boats are fewer than twice those Submarines. That ship is the city's preferred naval role, at priority 1288.                                       | `navalCounterRoleV7`                                                  |
| Ram              | The plain attack of an unmoved Patrol Boat is held while a Move on offer earns a better Ram on the same target; the Move that earns a Ram scores 1276. A Ram's shove adds 30 for a blockader off an own dock, 12 for a transport out of landing reach of own land, 8 for a target put beside another own ship.                      | `navalRamApproachV7`, `navalRamHoldsAttackV7`, `navalRamShoveValueV7` |
| Board            | The prize is worth its role's cost, or three tenths of it when a visible hostile unit can sink it next turn at its patched HP. The ship boards (1352) when that is at least its best offered attack, and always boards a Battleship or a Submarine out of lethal reach; otherwise it attacks.                                       | `navalBoardFactsV7`                                                   |
| Torpedo          | A torpedo is never answered, so every offered one is fired: the Battleship first (1279), then a Submarine, a transport, a Patrol Boat (1276).                                                                                                                                                                                       | `navalTorpedoPriorityV7`                                              |
| Submarine safety | No Move that ends next to a Battleship it will not torpedo (two of them, or one with its attack spent), nor into the ram reach of two Patrol Boats unless it torpedoes from there. It may always leave such a tile.                                                                                                                 | `navalSubmarineMoveRejectedV7`                                        |
| Screen           | A Patrol Boat with no attack on offer goes next to an own Battleship, on the side of a hostile Submarine within 5 tiles of it (835), when no other Patrol Boat screens it.                                                                                                                                                          | `navalScreenValueV7`                                                  |
| Battleship       | It keeps choosing the shot whose splash hits most (the splash was always in the attack's value) and now sails to a firing station (832): a tile with hostile units two or three tiles away, the largest group first, never one a hostile Submarine reaches.                                                                         | `navalBattleshipStationValueV7`                                       |
| Transports       | No Move of an embarked unit, and no embarking, onto a tile a hostile Battleship or Submarine reaches, unless a warship of its own stands on or next to that tile or the unit is already in such reach.                                                                                                                              | `navalTransportMoveRejectedV7`                                        |
| Threat estimate  | A hostile Submarine reaches water tiles only and deals nothing to a unit that is not afloat; a submerged Submarine is threatened only from the next tile; a hostile Patrol Boat is assumed to ram (+1 Attack), its owner's research being private.                                                                                  | `navalThreatFactsV7`, `navalSubmergedReachV7`, `navalTorpedoReachV7`  |

**Projections are the engine's previews.** An offered attack and an offered
Board are read from `queryCombatPreviewV7` and `previewBoardV7`. The attack
after a planned Move is `queryCombatPreviewV7` on the view with the boat
moved there (`navalAttackAfterMoveV7`), which carries the Ram and its shove
exactly; the tests compare it with the resolution after the real Move. The
threat estimate's torpedo, adjacent Battleship shot, and assumed Ram are
compared with `estimateCombatV7`.

**Ports, Shipyards, Harbours.** Docks were and are built as economy (the
economic preview gives a Port its population, 2 with Harbours, and the
Shipyard its extra one); the naval plan's first Port is unchanged. Harbours
is the Submersibles rule above.

**Not measured.** By the user's standing rule no match was played for this
bead: no head-to-head, no `validate:ruleset7-naval-playable`, no benchmark.
The numbers above are reasoned from the worked examples of rules section
14.3, not tuned. Each rule is proven on a hand-built strait in
`tests/unit/ruleset-v7-naval-branch-ai.test.ts`.

**Left alone.** The landing and embark oscillation on Pangea and Lakes
(`pulp_wars-eru`, fixed since: see
[Landing discipline](#campaign-expansion-exploration-and-standing-pressure-pulp_wars-9s01))
and the overseas invasion plan (`pulp_wars-9s0.14`, built since: see the
[third pass](#third-pass-overseas-invasion-mind-control-the-witch-thin-armies-pulp_wars-9s014-pulp_wars-9s017))
are not touched: nothing here changes when a unit boards or lands, except
that it no longer boards or sails into a Battleship's or Submarine's reach.

### Naval AI iteration 1 (`pulp_wars-6t3e`)

**Status: measured by hand play and a small diagnostic set, by the user's
authorisation for this bead.** The user wins almost every game started on
a continent apart from the AI. Two hand games (Humans against a Goblin AI,
Continents 14 x 14, seed 11) and ten AI-against-AI matches on separate
continents (Continents seeds 1 to 7 with Humans against Goblins or
Dinosaurs, Archipelago seeds 1 to 3 with Humans against Undead, 14 x 14, 30
rounds, no curiosities) found three failures. All changes are policy only;
no rule and no identity changed.

| Failure                                                                                                                                                                                                                                     | Fix                                                                                                                                                                                                                                                                                                                                | Where                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| Half of all embarked units (163 of 322) were sunk afloat, 16 on the turn they boarded. Only Battleships and Submarines were feared; Patrol Boats killed 74 and shore units most of the rest. Afloat a unit has Defense 1 and never answers. | A transport Move, or a boarding, is refused where the visible danger to the unit afloat is at least half its HP (`NAVAL_TRANSPORT_EXPOSED_TENTHS_V7` 5), unless it lands from there this turn, an own warship stands on or next to the tile and the danger is not lethal, or it is already exposed and the tile is less dangerous. | `navalTransportExposedV7`, `navalTransportExposedMoveV7` (`navalRejectsV7`) |
| The warships sailed for any hostile unit afloat in sight, so the transports crossed alone.                                                                                                                                                  | While own transports are afloat, the fleet sails for them and for the hostile units afloat within `NAVAL_ESCORT_HUNT_RADIUS_V7` (4) of one; a blockader on an own dock still comes first.                                                                                                                                          | `navalFleetGoalsV7` (`fleetDistanceByKey`)                                  |
| An overseas unit boarded at the Port nearest itself: Goblin waves boarded on the far coast of their continent and sailed eight turns round it.                                                                                              | Of the Ports that serve the landing coast, a unit boards only at those whose trip (two half-turns a tile walked, one a tile sailed) is within `NAVAL_PORT_TRIP_SLACK_V7` (2) of the quickest.                                                                                                                                      | `navalQuickestPortsV7` (`navalBoardingPortsV7`)                             |

**Before and after**, the ten matches (20 seats):

| Measure                                     | Before | After |
| ------------------------------------------- | -----: | ----: |
| Units embarked                              |    322 |   297 |
| Sunk afloat                                 |    163 |    81 |
| Sunk on the turn they boarded               |     16 |     0 |
| Landings on another landmass                |     96 |   114 |
| Landings with no other landing near in time |     43 |    34 |
| Hostile cities captured across water        |     12 |    15 |
| Matches ended by elimination (of 10)        |      1 |     2 |

In hand play (the same opening for 14 rounds) the AI before boarded a
Wolf Rider at a Port beside the player's Patrol Boat, drifted its
transports along the player's coast, and lost seven units afloat in five
turns; after, it held its units ashore until its Fire Rafts had sunk the
Patrol Boat, then crossed with escorts. Both games lost the player a city
in round 29; by then the player's score counted 35 kill points and 18 loss
points before and 23 and 31 after.

Proven on the authored strait in
`tests/unit/ruleset-v7-naval-ai-iteration1.test.ts`.

**Next (iteration 2).** A transport sees one tile, so it still sails
beside a garrison it cannot see (a rule that kept every transport off a
hostile shore until it landed cut landings to 74 and was dropped); the
landing coast is the few tiles nearest the target, so a wave drifts along
it when they are held; one Patrol Boat per transport and the Patrol Boat
at priority 1290 under any visible hostile afloat unit still train about
ten ships a seat in 30 rounds, half of them lost.

### Naval AI iteration 2 (`pulp_wars-32bb`)

**Status: measured by hand play and the same small diagnostic set as
iteration 1, by the user's authorisation for this bead.** The ten matches
of iteration 1 were measured again on 7r113 (identical to iteration 1's
"after" numbers), each change was also played against the iteration 1
policy on the same ten boards with the seats swapped (20 matches, the
policy under test on one seat), and replays of the matches counted the
units and defenders round every landing. All changes are policy only; no
rule and no identity changed.

| Failure                                                                                                                                                                                                                                   | Fix                                                                                                                                                                                                                                                                                                                                                                                                          | Where                                                                    |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| In replays of the ten matches, a unit that came ashore with fewer own units within two tiles than hostile land units died within three rounds 38 times in 43 and took no city; one that outnumbered them died 15 times in 54 and took 11. | A transport lands on a planned landing tile only when the unit, the own land units within `NAVAL_LANDING_FORCE_RADIUS_V7` (2) of the tile, and the other own transports landing within that radius this turn are not outnumbered by the visible hostile land units there, or when it would be sunk where it waits. The exposure rule's landing excuse asks the same, so a held transport waits out of reach. | `navalLandingInForceV7`, `navalLandingInForceAtV7` (`isPolicyCandidate`) |
| With the landing rule, 42 of the 83 units sunk afloat had stood still for their owner's whole last turn with their killer in sight: a transport with no progress to make and no landing on offer had no Move worth making.                | A transport that stands exposed (iteration 1's half-its-HP rule) scores a Move to a tile with less visible danger at `NAVAL_TRANSPORT_ESCAPE_PRIORITY_V7` (1229, just below its progress along the route): the danger left behind, twice when the destination is not exposed.                                                                                                                                | `navalTransportEscapeValueV7` (the Move scorer)                          |
| A hostile transport in sight (it never attacks) trained the Patrol Boat at 1290, exempted it from the savings goal and the naval reserve, reserved Coins for it, and held every boarding until one existed.                               | All five read `visibleHostileWarship`, a visible hostile unit in naval form; `visibleNavalDanger` (any hostile unit afloat) still activates the plan.                                                                                                                                                                                                                                                        | `NavalPlanV7.visibleHostileWarship`                                      |

**Before and after**, the ten matches (20 seats, the policy on both):

| Measure                              |    Before |    After |
| ------------------------------------ | --------: | -------: |
| Units embarked                       |       297 |      294 |
| Sunk afloat                          |        81 |       54 |
| Landings on another landmass         |       114 |      102 |
| Landed units dead within 3 rounds    |        61 |       58 |
| Lone landings dead within 3 rounds   |        21 |       21 |
| Hostile cities captured across water |        15 |       13 |
| Ships trained (lost)                 | 229 (130) | 184 (72) |
| Land units trained                   |       241 |      221 |
| Land units at the end                |       225 |      256 |
| Matches ended by elimination (of 10) |         2 |        2 |

**Against the iteration 1 policy** (the 20 matches, totals of the ten seats
each policy played): cities at the end 73 against 77, hostile cities
captured across water 15 against 16, units sunk afloat 66 against 73,
landings 89 against 108, landed units dead within 3 rounds 51 against 63,
eliminations 2 against 2. The losses at sea and on the beach fall; the
cities taken do not rise beyond the matches' noise.

**Hand play** (Humans against a Goblin AI, Continents 14 x 14, seed 11,
curiosities on, a normal expanding game): the Goblins took a neutral village
on the player's landmass in round 16, attacked the player's units beside
Dovemarch from round 18, held the beachhead with Orc Brutes, gathered a wave
of five transports with two Fire Rafts off Dovemarch's coast from round 28,
and took Dovemarch in round 32.

**Tried and dropped.** One escorting Patrol Boat for every three
transports, at most two (in the ten matches ships trained fell from 229 to
100, lost from 130 to 43): against the iteration 1 policy it lost the sea
(units sunk afloat 107 against 73) and the war (cities 67 against 83,
eliminations 1 against 4). Every offered landing within a step of the
nearest coast instead of the nearest ones: no measurable change. Requiring
the force to outnumber the defenders rather than match them, against the
iteration 1 policy: landings 73 against 115 and cities 71 against 78. The
escape above its progress (1232), in the ten matches: landings fell from 108
to 85 and the hostile cities captured across water from 17 to 12.

Proven on the authored strait in
`tests/unit/ruleset-v7-naval-ai-iteration2.test.ts`.

**Next (iteration 3).** A held wave drifts along the target coast for
several rounds (in hand play five transports took four rounds to come
ashore); ships still decide the sea (a seat with fewer ships loses
transports and cities), so the fleet should be matched to the hostile fleet
in sight rather than to the own transports; and a beachhead city taken on
the target's landmass is not yet used as the wave's harbour.

### Naval AI iteration 3 (`pulp_wars-n3ih`)

**Status: measured by hand play, the same ten matches as iterations 1 and
2, and the mixed-policy set against the iteration 2 policy (the same ten
boards with the seats swapped, 20 matches), by the user's authorisation for
this bead.** A per-turn trace of the ten matches recorded where every own
transport stood against the plan's target and landing coast. All changes
are policy only; no rule and no identity changed.

| Failure                                                                                                                                                                                                                                                                                                                          | Fix                                                                                                                                                                                                                                                                                                                                                                | Where                                     |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------- |
| A coastal target city is the nearest tile of its own coast, so the landing coast was the city itself, which its garrison holds: of the 893 transport turns spent two to five tiles from the target, 631 had only that tile to land on (386 of them beside other land of the target's landmass), and the wave hung off the coast. | The target city is no landing tile while other coast of its landmass is known (`navalLandingCoastV7`): the wave sails for the coast beside it. It is still landed on when it is empty and offered (a landing that takes it).                                                                                                                                       | `navalLandingCoastV7` (`navalPlanWorkV7`) |
| A unit boarded at the Port nearest to itself. On one board both seats boarded at Ports on the far coasts of their continents, two tiles of water apart, and sailed ten rounds round them before either saw the other; 511 transport turns had no target.                                                                         | While a Port site of an own city reaches the landing coast (or, with no target, the sea the seat explores) more than `NAVAL_PORT_FAR_MARGIN_V7` (4) water steps sooner than every own Port, the plan asks for that Port (`portMissing`, built at 1285) and nobody boards elsewhere; an exploring wave boards at about the quickest Ports (`navalQuickestPortsV7`). | `navalPortFarV7`, `navalBoardingPortsV7`  |

**Before and after**, the ten matches (20 seats, the policy on both):

| Measure                              |   Before |    After |
| ------------------------------------ | -------: | -------: |
| Units embarked                       |      294 |      295 |
| Sunk afloat                          |       54 |       58 |
| Landings on another landmass         |      102 |      117 |
| Landed units dead within 3 rounds    |       58 |       62 |
| Hostile cities captured across water |       13 |       15 |
| Ships trained (lost)                 | 184 (72) | 161 (66) |
| Units still afloat at the end        |      131 |      108 |
| Transport turns with no target       |      511 |      387 |
| Matches ended by elimination (of 10) |        2 |        2 |

**Against the iteration 2 policy** (the 20 matches, totals of the ten seats
each policy played; with both seats on the iteration 2 policy the two
sides' totals are equal): cities at the end 85 against 69, hostile cities
captured across water 18 against 10, cities lost 13 against 21, landings
119 against 81, units sunk afloat 51 against 70, landed units dead within 3
rounds 64 against 46, eliminations 1 against 2 (the Goblin seat of
Continents seed 1 eliminates the Humans whichever policy plays it; on
Continents seed 5 the iteration 2 Dinosaurs eliminated the Humans in round
27, the new ones held seven cities to one at round 30). The landing coast
alone: cities 81 against 73, captures 17 against 11.

**Hand play** (Humans against a Goblin AI, Continents 14 x 14, seed 11,
curiosities on, a normal expanding game to four cities): the Goblin city
Hobnok stood two tiles of water from the player's Corwick. The first Goblin transport came in sight in round 17; from round
18 Goblin transports gathered off Elmsby in the south while Fire Rafts and
shore Bomb Chuckers sank all six of the player's Patrol Boats by round 24
(the rafts explode beside them); Wolf Riders landed between Corwick and
Aldmere in rounds 24 and 25, a Scrap Dreadnought shelled Elmsby's
garrison, and Corwick fell in round 27 (iteration 2's hand game lost its
first city in round 32). At round 28 the player held three cities to six,
two of them besieged.

**Tried and dropped.** Measured against the iteration 2 policy with the two
fixes above in place:

- A fleet matched to the hostile warships in sight (one more than it sees,
  one escort with transports afloat and none in sight) instead of one
  Patrol Boat a transport: ships trained 139 against 169 and units sunk
  afloat 69 against 58; cities 81 against 73, below the two fixes alone.
- The same match added to the old rule (a Patrol Boat also while the
  hostile fleet in sight outnumbers the own): no change beyond noise (ships
  197, cities 85 against 69).
- A beachhead city as the wave's harbour (with an own city on the target's
  landmass, land within 2 of it and walk on): landings rose to 128, but
  cities (85 against 69) and captures (18 against 10) did not move and
  landed units dead within 3 rounds rose from 64 to 72. After a beachhead
  the plan stayed active in every traced turn, so home units kept boarding.
- A held wave that keeps its place in the staging area (a transport not
  exposed within 3 water steps of the landing coast makes no Move that
  brings it no nearer): units sunk afloat 67 against 52 and cities 76
  against 77; the wave sat still where the hostile ships found it.

Proven on the authored strait in
`tests/unit/ruleset-v7-naval-ai-iteration3.test.ts`.

**Next (iteration 4).** A held wave still spreads out off the coast: the
staging hold failed because it held still under fire, so the transports
should gather beside the one nearest the landing coast and out of reach;
the landing coast takes no account of the hostile ships covering its water
(a coast a hostile Battleship covers could yield to the next one); and in
the ten matches 66 of 161 ships were lost, so where the fleet waits (on
the convoy, not in reach of shore guns) is the next measure after its size.

### Naval AI iteration 4 (`pulp_wars-xddb`)

**Status: measured by hand play, the same ten matches as iterations 1 to
3, and the mixed-policy set against the iteration 3 policy (the same ten
boards with the seats swapped, 20 matches), by the user's authorisation for
this bead.** The ten matches were measured again on 7r116 (the rules moved
since iteration 3: flyers stay airborne over water), and the diagnostic now
records what sank every ship. All changes are policy only; no rule and no
identity changed.

| Failure                                                                                                                                                                                                                                             | Fix                                                                                                                                                                                                                                                                                                     | Where                                                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| In the ten matches 73 of 170 ships were lost; over a third of them to land units (Marksmen, Bomb Chuckers, Fighters, the starting units) and Fire Rafts: a warship sailed for the convoy or a hostile Port whatever the shore beside it could deal. | An own warship's Move is refused where the danger from the visible hostile land units and Kaboom ships (the hostile warships left out: ships fight ships) is at least half its HP (`NAVAL_TRANSPORT_EXPOSED_TENTHS_V7`), unless it already stands in such danger and the destination is less dangerous. | `navalWarshipShoreExposedV7`, `navalWarshipShoreExposedMoveV7` (`navalRejectsV7`) |
| In hand play the Goblin AI trained a Fire Raft on the Port beside its city every turn, in reach of the player's Marksman, Battleship and Patrol Boats, and lost ten of them so.                                                                     | A naval training is not made (priority -1) when the visible danger to the new ship on its dock, at full HP in naval form, is at least its HP; the counter to a hostile Battleship or Submarine in sight (`navalCounterRoleV7`, section 9.6 for the Deep Ones) is still trained.                         | `navalLaunchSunkV7`, `navalDockLethalV7` (the `TRAIN_NAVAL` scorer)               |

**Before and after**, the ten matches (20 seats, the policy on both):

| Measure                              |   Before |    After |
| ------------------------------------ | -------: | -------: |
| Units embarked                       |      304 |      293 |
| Sunk afloat                          |       58 |       59 |
| Landings on another landmass         |      145 |      136 |
| Landed units dead within 3 rounds    |       62 |       62 |
| Hostile cities captured across water |       20 |       20 |
| Ships trained (lost)                 | 170 (73) | 151 (50) |
| Land units at the end                |      230 |      234 |
| Matches ended by elimination (of 10) |        2 |        2 |

**Against the iteration 3 policy** (the 20 matches, totals of the ten seats
each policy played; with both seats on the iteration 3 policy the two
sides' totals are equal): cities at the end 80 against 72, hostile cities
captured across water 21 against 19, cities lost 21 against 25, ships lost
47 of 150 against 73 of 169, eliminations 3 against 2. The shore rule alone:
cities 80 against 72, captures 21 against 19, cities lost 21 against 25,
ships lost 58 of 159 against 76 of 170; the launch rule adds the cut in
ships lost.

**Hand play** (Humans against a Goblin AI, Continents 14 x 14, seed 11,
curiosities on, the shore rule only, a normal expanding game to four
cities, 33 rounds): the Goblin city Hobnok stood two tiles of water west of
the player's Corwick and Aldmere. From round 14 its Bomb Chuckers shelled
the player's Patrol Boats from the shore, and from round 15 it trained a
Fire Raft on its Port nearly every turn, each sunk or blown up beside a
player ship. The first Goblin transport was seen in round 25; a Scrap
Dreadnought out of the player's sight killed the garrison of Elmsby, in
the south, every turn from round 27 to 33, while single Wolf Riders and
Goblins afloat came in one at a time and were sunk beside the coast (rounds
29 to 31) and a Troll tossed Goblins over the strait onto the player's land
from round 32. No city fell by round 33; the player's Battleship had
cleared Hobnok's garrison once (round 29).

**Tried and dropped.** Measured against the iteration 3 policy:

- A held wave that gathers beside its lead (the own transport nearest the
  landing coast by water), a Move nearer to it out of reach at 1228:
  cities 75 against 77, captures 21 against 22, lone landings 45 against
  36; with the shore rule, cities 72 against 80 and captures 19 against 23.
- A landing coast whose tiles in reach of a visible hostile warship (its
  range, plus its Move when it may attack after moving) give way to the
  uncovered coast within 3 steps of the nearest: cities 78 against 75,
  captures 20 against 18; with the shore rule, no change beyond the shore
  rule alone (cities 80 against 72, captures 21 against 18).
- A warship refused every Move into lethal danger, ships included: ships
  lost fell to 46 of 149, but captures fell to 20 against 22 and cities to
  77 against 75. The same with an exception for a ship beside an own
  transport: cities 79 against 73, captures 21 against 21, below the shore
  rule alone.

Proven on the authored strait in
`tests/unit/ruleset-v7-naval-ai-iteration4.test.ts`.

**Next (iteration 5).** In hand play the transports still came one at a
time while the Dreadnought emptied the target city every turn: a capture
needs the landing on the turn the city is emptied (the siege ship firing
before a transport beside the city lands), not a held wave; and the AI
boarded nothing on the strait beside its own city for 25 rounds while the
player's boats stood there.

### Naval AI iteration 5 (`pulp_wars-2oj9`)

**Status: measured by hand play, the same ten matches as iterations 1 to
4, and the mixed-policy set against the iteration 4 policy (the same ten
boards with the seats swapped, 20 matches), by the user's authorisation for
this bead.** A replay tool played the AI's whole turn from saved hand-game
positions under each candidate change, and the mixed set now also counts
every hostile city centre overseas that a seat's attack empties and whether
the seat stands on it at the end of that turn. All changes are policy only;
no rule and no identity changed.

| Failure                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Fix                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Where                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| In hand play the Goblin Scrap Dreadnought killed the garrison of the player's Elmsby every turn while the naval plan's target was Corwick, the hostile city nearest to the Goblin cities across the strait: the transports near Elmsby sailed away toward Corwick, and no landing came on a turn the centre stood empty. With both seats on the iteration 4 policy, the attacks of each side in the mixed set emptied 22 overseas city centres; the side stood on 12 of them at the end of that turn, and an own transport was beside the centre once. | Among the hostile cities, one an own ship of the Battleship role (in naval form) has within 3 tiles, its range, or whose centre stands visibly empty, is the target before the others; the distance to the own cities still orders the rest. From a saved round-31 position (the player passing), the transports close on Elmsby and a Goblin lands on its emptied centre in round 34; the iteration 4 policy sails them toward Corwick and lands nothing in those three turns. | `navalSiegeTargetRankV7`, `NAVAL_SIEGE_REACH_V7` (`navalPlanWorkV7`) |
| The counter to a hostile Battleship or Submarine was exempt from iteration 4's launch rule, so in hand play the Goblins trained a Diving Barrel on a dock in the player's Battleship's reach two turns running and lost each (8 Coins) before it moved.                                                                                                                                                                                                                                                                                                | The launch rule (`navalLaunchSunkV7`) now holds for the counter too.                                                                                                                                                                                                                                                                                                                                                                                                            | the `TRAIN_NAVAL` scorer                                             |

**Before and after**, the ten matches (20 seats, the policy on both):

| Measure                              |   Before |    After |
| ------------------------------------ | -------: | -------: |
| Units embarked                       |      293 |      297 |
| Sunk afloat                          |       59 |       50 |
| Landings on another landmass         |      136 |      137 |
| Lone landings                        |       41 |       37 |
| Landed units dead within 3 rounds    |       62 |       69 |
| Hostile cities captured across water |       23 |       23 |
| Ships trained (lost)                 | 151 (50) | 151 (48) |
| Land units at the end                |      234 |      242 |
| Matches ended by elimination (of 10) |        2 |        2 |

**Against the iteration 4 policy** (the 20 matches, totals of the ten seats
each policy played; with both seats on the iteration 4 policy the two
sides' totals are equal, 76 cities and 23 captures each): cities at the
end 77 against 75, hostile cities captured across water 25 against 21 (22
against 18 from a seat), cities lost 23 against 24, landings 145 against
133, units sunk afloat 52 against 54, ships lost 46 of 151 against 49 of
145, eliminations 3 against 2; landed units dead within 3 rounds 69
against 63. Overseas centres emptied by an attack 26 against 21, with an
own transport beside the centre 4 times against 0. The siege-ship half of
the target rule alone changed none of the twenty matches (the boards have
no siege ship off a city other than the nearest); the empty-centre half
with the launch rule gives the same totals as all three (77 against 75, 25
captures against 21); the launch rule alone: cities 77 against 75,
captures 23 against 22, ships lost 49 against 49.

**Hand play** (Humans against a Goblin AI, Continents 14 x 14, seed 11,
curiosities on, a normal expanding game to four cities with Ports,
Shipyards, workshops, windmills and three Battleships, 36 rounds). The
Goblin capital Hobnok stood two tiles of water west of the player's Corwick
and Aldmere, and Rookwell south of it faced Elmsby. The Goblins first
boarded in round 20 (a Wolf Rider and a Bomb Chucker on Hobnok's Ports) and
first landed in round 21 (a lone damaged Wolf Rider beside Corwick, killed
at once). From round 24 the policy here differs from iteration 4 (the first
23 rounds replay identically): no Diving Barrel was launched under the
player's Battleship. Goblin transports came round Rookwell toward Elmsby
from round 26, a Bomb Chucker on Hobnok sank a Patrol Boat (26), a Diving
Barrel sank another (30) and in round 33 a Battleship, and from round 32
the Dreadnought killed Elmsby's garrison every turn; the player's
Battleships shelled Hobnok's and Rookwell's centres every turn and sank
every transport off the Goblin Ports, so no Goblin unit reached Elmsby and
no city fell by round 36 (score 796 against 748, four cities each). In a first
playing of the same game (with the dropped siege landing and boarding
changes below from round 1 and the target rule from round 31), Goblin
transports landed on Elmsby's emptied centre in rounds 33 and 34, on the
turn the Dreadnought emptied it, and the player needed two units each time
to kill the lander before it captured.

**Tried and dropped.** Measured against the iteration 4 policy:

- A siege landing: a transport's Move to a tile beside the empty target
  centre with a landing left, at 1340 and excused the exposure rule, the
  landing on that centre at 1341 and not held by the wave or force rules:
  cities 74 against 78, captures 24 against 24, landed units dead within 3
  rounds 67 against 58. With the target rule (it lands a turn sooner in
  the hand-game position): cities 75 against 77; with the target rule's
  empty-centre half: 77 against 76, captures 24 against 22.
- Boarding while a hostile warship is in sight with any own warship in
  place of an own Patrol Boat: cities 77 against 75, captures 23 against
  22; from the hand-game positions the hold never bound (the boardings it
  refused were the exposure rule's, into a Battleship's reach).
- Boarding then also when the boarding tile is within two water steps of
  the landing coast: the twenty matches were identical to iteration 4.

Proven on the authored strait in
`tests/unit/ruleset-v7-naval-ai-iteration5.test.ts` (with the target rule
also inside the scale mode's unit window); the Kraken counter test of
`tests/unit/ruleset-v7-naval-cult-ai.test.ts` now places the hostile
Battleship out of the dock's reach and checks the refusal beside it.

**Next.** Stop tuning the naval heuristics: five iterations moved the
mixed sets by a few cities and captures, and in hand play a player with
Battleships on the strait still holds every city. The levers left are rules
and economy, not policy: a unit afloat has Defense 1 and never answers, so
a Battleship (range 3, unanswered from the sea) sinks every transport and
kills every unit landed beside it; a sturdier transport (Defense 2, or the
unit's own Defense at half), a landing that costs no movement point after a
short crossing, or a costlier or slower Battleship are the candidates, and
the Normal AI's economy (its starting Coins) is the other.

### The frozen sea (`pulp_wars-5ti.5`)

[Overlay sections 13.2 and 13.3](../product/RULESET_7_NAVAL_BRANCH.md#132-the-ice-folk-bead-5ti5).
The rules live in `src/ai/v7-frozen-sea.ts`; `src/ai/v7.ts` calls them at
the candidate filter, the scores of `FREEZE`, `CRACK_ICE`, `MOVE`,
`RESEARCH`, `ATTACK`, and `DISEMBARK`, the water routes, and the reach
estimate. Since the frozen sea redesign
([RULESET_7_ICE_REDESIGN.md section 3](../product/RULESET_7_ICE_REDESIGN.md#3-ai),
`pulp_wars-5ti.26`) ice is permanent: no rule reads a thaw, and every other
seat Cracks the ice. An Ice Folk seat has no
ship and so no naval plan (`navalPlanWorkV7` returns the empty plan for
it); its way over the water is the **ice plan**, computed once per
decision from the public view (`iceSeaPlanV7`) and null for every other
seat, where Rime is forbidden, and on a board with no known water.

**The Ice Folk seat.**

| Rule         | What the seat does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Where                                 |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Activation   | As the naval plan of a seafaring seat: every known objective (a hostile city, else a neutral village) lies off the land its cities stand on, or the nearest one can be walked to and the way over the water is more than three steps shorter (a shortcut: then only the units whose objective it is take the ice).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | `iceSeaPlanV7`                        |
| The crossing | The cheapest 8-way chain of explored water tiles from a tile next to home land to a tile next to the objective's land: 1000 a tile to freeze, 1 a tile that is ice already, 3000 more within 3 of a visible hostile Battleship, 10 a change of direction (a straight run slides), 20 for a head on a settlement center (its garrison stands in the way), 1 a step of walk at either end. Never a dock. Shallow Water only without Pack Ice; when only Deep Water leads across, that crossing is planned and Pack Ice asked for.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | `findCrossing`                        |
| Builders     | The Witch when she is within 6 tiles (her ring makes the road three wide); otherwise the cheapest line unit that may act after a Move (a Yeti first). One builder: ice is permanent, so a crossing is built once and nobody refreezes behind it. The builder's Move to the tile it Freezes from scores 1112 and it makes no other Move.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | `iceCrossingMoveV7`                   |
| Freeze       | Only with a reason, read from `previewFreezeV7`: it locks a hostile ship in (1297; not when the same unit's attack sinks it); it freezes the next tile of the crossing (1110), which is the first tile that is not ice, so a gap a Crack broke is rebuilt by the same Freeze and a complete crossing is never frozen again; it mends a cracked crossing tile or takes back one another seat holds (`ICE_MEND_PRIORITY_V7`, 1109); or it makes **home ice** (712, never by the builder): new ice next to an own center a hostile ship is within 3 of (5 a tile), own-territory water a building the seat can afford would stand on (`iceBuildSiteV7`: a Fishing Hole, 3 a tile, one more beside an own Farm, Fishing Hole, Lumber Camp, or Mine for a mill, Workshop, or Market), and a mended crack of the home ice (2). An Ice Harbour may stand on the ice, so no Port site is kept open. Sea routes over ice only (`pulp_wars-dy2b`, 7r138): a Cold Snap whose new ice closes a gap in the chain between two own Fishing Holes makes a **link** (1106, eight for each point of link population, `publicIceLinkPopulationGainV7`), before home ice. Every other offered Freeze is no candidate. | `iceFreezeScoreV7`                    |
| The wave     | Every other own land unit on the home side walks toward the head (720), stays off the crossing and off the builder's tile until the crossing is complete or one Freeze short, then crosses by the offered Moves (1108), whose ends are the slides' ends. No Move of the plan goes into lethal reach the unit is not already in. A unit that has crossed has the ordinary policy again.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | `iceCrossingMoveV7`                   |
| Building     | The economic chooser ranks the builds on the ice by their previews like any other: a Fishing Hole (+1, 3 Coins), an Ice Harbour on own ice, a Windmill on the ice beside a Fishing Hole and a Farm. The public planning counts a Fishing Hole site on every water tile of an Ice Folk seat's territory (`queryPublicEconomicPotentialsV7`; no other seat has the potential), and `BUILD_FISHING_HOLE` is growth for a stalled Ice Folk seat beside the Lumber Camp (`armyGrowthKindsV7`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `iceBuildSiteV7`, `armyGrowthKindsV7` |
| Research     | Rime (1280) when a crossing exists or a hostile ship is within 3 of an own center; Pack Ice (1280) when the crossing needs Deep Water; Icebound (1170) with a hostile Battleship or Submarine within 4 of an own unit; Black Ice (1170) with a hostile land unit on own ice or a hostile transport within 3 of own territory; Glacier at 1170 once two of the seat's ice tiles are seen cracked open (`iceCrackedOpenTilesV7`: a gap in the crossing with its ice beyond it, a hole in the home ice, a crack in thick ice; the policy keeps no memory of `ICE_CRACKED` events, so it reads what they leave), else last (1075) with a crossing once the other four are researched. A technology on the way is asked for in its place. Rime and Pack Ice for a crossing are not held back by the army's research order.                                                                                                                                                                                                                                                                                                                                                                             | `iceSeaResearchV7`                    |

**Every seat, against the ice.**

| Rule             | What the seat does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Where                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Reach estimate   | A visible Ice Folk unit Glides over known Snow and ice: a step from a frozen tile onto a frozen tile costs half, as the engine's step cost (`pulp_wars-ecnj`, 7r135; a skate and a free Runners slide to the end of the ice, through zones for a Sled, before), and a zone of control stops it on ice as on land (`publicProjectsZocForThreatV7`, as the engine). The city-threat estimate leaves Glide out, ice and Snow alike.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | `iceSlideEndV7`                                                    |
| Ships            | No Move of a ship onto a tile where a visible unit of a seat that has been seen to Freeze (it owns ice the viewer knows of) can lock it in this turn: beside a tile that unit can stand on, or two tiles from it in a straight line over water. A ship already in such reach may go anywhere. Icebound is assumed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | `iceShipMoveRejectedV7`                                            |
| Land units       | No Move that ends on the ice of a hostile Ice Folk seat (Black Ice is assumed: the unit would be Frozen at every Start Turn of that seat). A unit already on such ice may move along it. Since `7r132` only a walker or flyer is ever offered such a Move.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `iceMoveOntoHostileIceRejectedV7`                                  |
| Landings         | No landing on such ice when the same unit is offered a landing within 2 of it that is not.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | `iceLandingRejectedV7`                                             |
| Frozen own ships | An own icebound ship is no ship of the fleet (it escorts, screens, and counters nothing) until it is cracked free, and threatens nothing; the crew of an own icebound transport lands (1336), on land before hostile ice.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | `iceboundCrewLandingV7`                                            |
| Crack Ice        | Every seat but the Ice Folk, only with a reason read from `previewCrackIceV7`: an own or allied icebound ship on the tile is cracked free (`ICE_CRACK_FREE_PRIORITY_V7`, 1296, four times its cost); a hostile bridge tile within 3 of an own center while a hostile Ice Folk unit is within 6 of that center (1108; ten a step nearer the center, five more when the ice joins it to that unit); the ice that is the next step of a ship's or transport's route (1107; its water routes pass crackable ice at 2 steps more, thick ice at 4, an ally's or built ice never). Thick ice not yet cracked is a reason only when another own unit is offered the second Crack this turn (the two follow each other), or on a ship's route. Never on a tile with another seat's ship, under ice an own land unit's Move passes (or beside an allied unit on ice), or by a unit with an offered attack that kills. Sea routes over ice only (`pulp_wars-dy2b`, 7r138): a chain tile whose Crack unlinks two cities of a hostile Ice Folk seat (1106, eight for each city pair; added to a bridge Crack). | `iceCrackScoreV7`, `iceRouteStepCostV7`, `iceCrackUnlinkedPairsV7` |
| Targets          | An attack on a land unit that stands on ice is worth 3 more (no cover, no fortification). Ice is permanent, so a kill on it breaks no bridge and earns nothing more.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | `iceTargetBonusV7`                                                 |

**Projections are the engine's.** A Freeze is scored from
`previewFreezeV7` and the tests compare it field by field with the
`WATER_FROZEN` event; a crossing Move is an offered `MOVE`, whose end the
engine has already slid; the Freeze reach is checked by handing the Ice
Folk seat the position and reading the Freeze it is offered; the Black
Ice and the melt the rules assume are read from the `UNITS_FROZEN` and
`ICE_MELTED` events of the engine.

**Not measured.** By the user's standing rule no match was played for
this bead: no head-to-head, no win-tendency test, no headless match, no
validator, no benchmark. The numbers are reasoned from the worked examples
of rules section 21.16, not tuned. Each rule is proven on the hand-built
strait in `tests/unit/ruleset-v7-frozen-sea-ai.test.ts`.

**Left alone.** The Ice Witch's Cold Snap, Frost Bolt, and Blizzard on
land keep the rules of the Ice Folk passes (the overlay asks nothing of
them here). The campaign's land routes still do not run over ice: a unit
of another seat does not plan a walk over an Ice Folk bridge (it would
stand on hostile ice), and an Ice Folk unit reaches the far shore by the
ice plan, not by the campaign. A Battleship's shelling of a bridge column
is the splash value its attack always had, with the station rule of the
seafaring seats.

### What the policy still does not do

- **The wave is not marched as a column** on the ice it holds, and a
  seat does not plan a land route over another seat's bridge.
- **What a Crack leaves is read from the board.** The policy keeps no
  memory, so Glacier's due research counts the gaps and holes it sees, not
  the `ICE_CRACKED` events of the last three rounds; a gap mended at once is
  not counted.
- **Glacier of a hostile seat** (its extra Move on ice) is not assumed in
  the reach estimate.
- **Dry Land is unchanged:** nothing of the branch is offered there.

Checks: `tests/unit/ruleset-v7-naval-branch-ai.test.ts` and
`tests/unit/ruleset-v7-frozen-sea-ai.test.ts` and
`tests/unit/ruleset-v7-ice-redesign-ai.test.ts` (the rules above; the
latter also pins the first decisions of six states without an Ice Folk
seat, recorded before the redesign's AI),
`tests/unit/ruleset-v7-naval-branch-headless.sim.test.ts` (short water
matches of every faction and a Showcase finish without an error, a stall,
or a rejected command) and `tests/unit/ruleset-v7-frozen-sea-headless.sim.test.ts`
(the same for the Ice Folk against every faction, with no ship). The two
simulation suites were not run for `pulp_wars-5ti.5`; their pins of
matches with an Ice Folk seat on a water map are expected to move
(`pulp_wars-b5pd`).

Open:

- The coarse balance on water maps (`pulp_wars-5ti.8`) is where the
  numbers of the tables above are measured.

## The Rift (`pulp_wars-9s0.5`)

The policy plays the [Rift](../product/RULESET_7_RIFT.md) through the
public queries, which offer only legal Moves, attacks, and abilities, so
no unit is ever told to enter a Rift it cannot stand on and no building is
ever planned on one. The policy's own estimates agree with the rule: the
campaign and endgame distance maps and the naval plan's land components
treat a Rift as impassable ground, the Road corridor never routes a Road
over one, the threat estimate lets only a hostile flyer move over or end
on a Rift, and no hostile Kaboom is expected from a Rift tile. Flyers are
not sent to Rifts on purpose; they end there only when an ordinary move
choice does.

## Building placement (`pulp_wars-h0xx`, `7r106`)

The rules ([current rules section 8.1](../product/RULESET_7_CURRENT.md#81-common-placement-gates)):
nothing but the Mine on a Mountain, no land resource blocks a building (it
is used up), and a building on a Forest needs Forestry and clears it for
Clear Forest's Coin. The policy's build candidates are the public command
query's, and the planner (`enumeratePublicPlacementsIgnoringGatesV7`, the
economic potentials, `scorePublicSpatialPlanV7`) reads the same shared
rule (`src/engine/v7/building-placement.ts`), so no Mountain is planned
for a mill or a Monument and a Forest is planned only with Forestry, as
the Grass it becomes. What a build gives up is weighed: in
`scoreCommandWithContext` the immediate value of a build (a Monument's
too) loses 5 for each population its used-up resource would have given
(Fruit, Game, or Fish 1, Fertile Ground a Farm's 2, Pearls' 10 Coins 2;
`consumedResourcePopulationV7`, on land and on Ice Folk ice alike) and
gains 1 for a cleared
Forest's Coin; the planner's placement score loses 8 for each such
population. So between two tiles that serve a mill alike the seat takes
the bare one. Unit tests: `tests/unit/ruleset-v7-building-placement.test.ts`.
No match was run (the user's standing rule).

## The Redevelop and rebuild cycle (`pulp_wars-9s0.9`)

**Defect.** A seat could `REDEVELOP` a tile and then build the same
improvement back on it, over and over in one turn. In the Martian measurements
a rich seat did this 54 times in one turn, until the 128-command cap. At
`pulp-wars-poc-7r32` the turn cap was no longer reached, but the cycle still
cost Coins: in a 14 x 14 Dry Land Martian mirror (seed 9, round 28) player 1
redeveloped the Lumber Camp at (10, 5) and rebuilt it four times, until its
Coins ran out.

**Cause.** A Redevelop's `futureValue` is the plan's best next placement once
the target is empty, minus the baseline. Like the rest of the public spatial
plan, this ignores technology and Coin gates. At (10, 5) the plan's
replacement was a Windmill worth 43. The seat could not build it because it
had not researched Milling. So the Redevelop scored +43 and passed the
existing check that the replacement differs from the current improvement.
Once the tile was empty, the only legal improvement there was the old Lumber
Camp. The economic tier ranks a build by its immediate Population and income
(priority 1200 here) whatever its `futureValue` (-43), so the policy rebuilt
the camp. The board was then the same as before, three Coins poorer, and the
Redevelop scored +43 again.

**Fix.** Two candidate rules in `isPolicyCandidate` (`src/ai/v7.ts`) read the
same public query, `queryPublicPlannedImprovementV7(view, at, mode)`
(`src/engine/v7/query.ts`). The query uses the same gate-ignoring placement
enumeration and placement score as the spatial plan, and returns the plan's
best improvement for one target. With `CURRENT` it reads the board as it is;
with `AFTER_REDEVELOP` it first removes the target's improvement.

1. **Root cause.** A Redevelop is a candidate only when its planned
   replacement (`AFTER_REDEVELOP`) can be built now: the technology is
   researched and the seat has the Coins for it. Redevelop itself is free. A
   Monument is planned only with an unspent entitlement and costs nothing.
2. **Undo/redo guard.** A building command (a Farm, Lumber Camp, Mine,
   processor, Market, or Monument) is not a candidate when two things hold:
   its `futureValue` is negative, and the plan reserves the target
   (`CURRENT`) for a different improvement whose technology the seat already
   has. After a Redevelop the policy took, the target is reserved for its
   replacement, so the policy never rebuilds what it just removed. It builds
   the replacement, or leaves the target empty until it can.

The policy remains a pure function of the public view. It keeps no record of
the turn's commands, so cold and incremental decisions still match and a
resumed turn decides the same way. For that reason the guard is a rule on the
plan and the target rather than a log of the turn. One case remains: another
build in the same turn could change the plan so that the target's
reservation becomes the removed improvement again, for example by taking the
replacement's one-per-city slot. The policy may then rebuild the removed
improvement once. It cannot repeat this, because the Redevelop no longer has
a different replacement.

**Measurements.** These games ran on Dry Land, Normal against Normal, Rival
mode, at `pulp-wars-poc-7r32`. The runs used a scratch harness that loads this
policy and the `4ac6069` policy over the same engine and gives each seat its
own policy. A "cycle" is a Redevelop followed, in the same turn, by a build on
that tile that restores the removed improvement.

| Run                                                             | Games | Policy before           | This policy |
| --------------------------------------------------------------- | ----: | ----------------------- | ----------- |
| Head to head, ORIGINAL, MARTIAN, DWARF, GOBLIN mirrors, 14 x 14 |    64 | 31 wins                 | 31 wins     |
| Head to head, the same mirrors, 11 x 11                         |    64 | 32 wins                 | 32 wins     |
| Cycles, seven mirrors (every faction), 14 x 14, seeds 0-9       |    70 | 29 in 13 turns (12/140) | 0           |
| Cycles, Martian mirror, 14 x 14, seeds 0-39                     |    40 | 18 in 8 turns (6/80)    | 0           |

The head-to-head games used seeds 0-7, with every seed played in both seat
orders. Of the 128 games, 126 were decided, 63 for each policy. This is no
regression for a bug fix: the result follows the seat order, as it does
between identical policies. The base seats of those games also cycled 17
times, and the new seats never did. In the cycle runs, both seats in a game
used the same policy; the counts in brackets are the seat-games with at least
one cycle. With the fix, Redevelops fell from 68 to 22 in the seven-mirror
run. No run reached the 128-command turn cap under either policy. The
longest turn was 81 commands.

The regression tests are in `tests/unit/ruleset-v7-normal-policy.test.ts`.
One is a synthetic two-Lumber-Camp fixture where the planned Market lacks
Administration. The other is the recorded seed-9 turn
(`tests/fixtures/ruleset-v7-redevelop-cycle.json`). Both fail with the policy
before the fix.

## Easy mode (`pulp_wars-q6cc`)

The user: "let's also add easy mode where the AI is slightly dumber or
specifically less aggressive". A setup whose `aiDifficulty` is `EASY`
([QUICK_START.md](../ui/QUICK_START.md#easy-pulp_wars-q6cc)) gives every
AI seat the **Easy personality** (`src/ai/v7-personality.ts`); the human
seat, and every seat of every other setup, plays Normal. The personality is
read at five hook points, and the Normal personality is the identity at
each, so a Normal decision is byte-identical to the policy before it (every
pinned match and decision is unchanged):

| Hook                                            | Normal                            | Easy                                                                                                                                                              |
| ----------------------------------------------- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `armyAssaultModeV7` (`commitForcePercent`)      | commit at 150% (100% once joined) | every weight 40% more: 210% (140% joined); the numbers rule too                                                                                                   |
| `armyFocusV7` (`focusFire`)                     | the focus of a committed assault  | no focus: no exchange is taken because the others can finish the target                                                                                           |
| `CampaignFactsV7.temper` (the plan)             | waves of 3, follow once 2 are out | waves of 5, follow once 3 are out; a RUSH wave of 3 (1); a front needs twice the holders' strength (1.5); in a skirmish no march on an enemy city before round 10 |
| `activeMissionDirectiveV7` (directives)         | as written                        | a `RUSH` or `ASSAULT` (and a `GUARD`'s others) starts 2 rounds late; an `ASSAULT` weighs its target's position like any other                                     |
| `easyDecisionV7` (after scoring, in `finish()`) | the candidates unchanged          | see below                                                                                                                                                         |

**The decision.** Away from home (the target more than 2 tiles from every
own city center; near home the seat defends exactly as Normal does): in a
skirmish's quiet opening (before round 10) no attack on a player's unit;
afterwards a unit below half its HP makes no attack that does not kill, and
a healthy one only an exchange that deals more than it takes. Only attacks
are dropped, so End Turn and every pending choice remain. Then, with a 15%
chance per decision, the seat plays the second-best candidate of the same
priority and the same kind instead of the best, for a Move, an Attack, a
unit trained, or a technology only, and never an attack that kills the
attacker without a kill. The chance is a Mulberry32 stream of its own,
seeded by the match seed, the seat, and the command index
(`easyDecisionDrawV7`), so a match replays exactly; the match's PRNG is
never drawn. `NormalAiDecisionV7` reports `difficulty: "EASY"` and
`prngDraws: 1` for such a decision (`NORMAL` and 0 otherwise).

**Measured** (bead `pulp_wars-q6cc`, authorised: six seeds on Pangea
11 x 11, one AI seat, seat 0 the Normal AI in both; the same seed and
factions with the AI seat on Normal and on Easy; headless, up to 45
rounds):

| AI seat | AI wins | First AI attack on a seat-0 unit (mean round) | First attack away from home (mean round) | Attacks away from home by round 15 | Seat-0 cities captured |
| ------- | ------- | --------------------------------------------- | ---------------------------------------- | ---------------------------------- | ---------------------- |
| Normal  | 4 of 6  | 4.2                                           | 11.3 (in 4 matches)                      | 5                                  | 10                     |
| Easy    | 4 of 6  | 5.5                                           | 15.0 (in 2 matches)                      | 1                                  | 7                      |

Easy goes out later and less, and its wins take longer (19 rounds against
13, and 34 against 23, on two seeds), but against a Normal seat 0 that
attacks into its home it defends as Normal does, so on these seeds the
results did not change. A short text-play game on Easy (Humans against the
Goblins, seed 5) felt clearly less aggressive: the Goblins attacked only at
their own cities, and their capital fell in round 10.

## Mission directives (`pulp_wars-68k.3`)

A mission's AI seat may carry one directive
([campaign design](../product/CAMPAIGN.md) section 2.5): `NORMAL`, `RUSH`,
`HOLD(zone)`, `GUARD(zone, garrison)`, or `ASSAULT(target)`
(`pulp_wars-v642.5`: as `RUSH` on the target city alone, and the
position that holds it is assaulted whatever it weighs), each optionally
`untilRound`. A `GUARD` may name what its units outside the garrison play,
`others: RUSH | ASSAULT(target)` (`pulp_wars-v642.10`): the garrison keeps
the zone and the rest of the army attacks.
`src/ai/v7-directives.ts` resolves it from the public view
(`view.setup.mission` names the mission, `view.viewer.seat` the seat) and
plays it while `view.round < untilRound`; from that round on, and for seat 0,
a seat without a directive, `NORMAL`, and every non-mission match, the
directive plan is null. A zone is a union of inclusive rectangles. Nothing
reads hidden state, the clock, or the PRNG.

A seat may carry a **schedule** instead of one directive
(`pulp_wars-v642.1`, [campaign design](../product/CAMPAIGN.md) section
10.4): a list whose entries may have `fromRound` and `untilRound`. The
first entry whose rounds hold `view.round` is the seat's directive for the
turn (`activeMissionDirectiveV7`), and `NORMAL` when none does; a single
directive is a schedule of one. The same bead taught the policy's alliance
reads the mission's **teams** (`queryAlliedV7(view, left, right)`, the
public copy of the alliance rule): an AI seat on the human's team treats
the human as an ally and the other team as hostile, with no other change
to its play. A seat's own forbidden technologies reach the policy through
the public technology tree, like a mission's.

The directive enters the policy at exactly two points; scoring, tactics,
faction modules, research, and production are untouched.

1. **The leash** (`leashReadyCommandsV7`), applied to
   `queryAiReadyCommandsV7` output in `NormalPolicyWorkV7.prepareContext`
   (and in `makeContext`, which the inspection helpers use). It removes every
   command that would end a leashed unit's relocation outside the zone: the
   end of a Move path, a Disembark, a Bomb Run landing, a Tunnel (the Mole
   and its rider), a Beam Down passenger. Attacks (an advance after a kill
   included), `END_TURN`, research, training, construction, and every city
   command are never filtered, so a directive cannot leave the policy without
   a legal command. A leashed unit already outside the zone (an advance
   carried it out, or it was trained or started there) keeps the relocations
   that bring it closer: fewer land-route steps to the zone where both tiles
   have an explored route, otherwise a smaller distance. `HOLD` leashes every
   own land or embarked unit, `GUARD` its garrison, `RUSH` nothing.
2. **The plan** (`CampaignFactsV7.directive` in `src/ai/v7-campaign.ts`).
   - `RUSH`, once a hostile city is known: no village, chest, or exploration
     job, and no defence job for a free unit (only the reserve, the
     defenders walking to a threatened city, still defends); every free unit
     with a land route marches on its nearest known hostile city, and every
     wave sets out at once (`needed` 1, `push`). With no hostile city known
     the plan is the `NORMAL` plan. A unit with no explored land route to the
     city has no job and approaches it directly, as before the campaign plan.
   - `HOLD`: no `VILLAGE`, `CHEST`, `EXPLORE`, or `ATTACK` job whose target
     lies outside the zone (the frontier, the villages, the chests, and the
     march targets are filtered; `atWar` still reads every known hostile
     city, so war training is unchanged).
   - `HOLD` and `GUARD`: before any other job, a leashed unit outside the
     zone takes the new `RETURN` job to the nearest zone tile (by distance,
     then the straighter line), following the land-route field to the whole
     zone; a `GUARD` garrison unit inside the zone takes `RETURN` to its own
     tile, so it stays (a Move inside the zone makes no route progress). A
     unit on an own city center while a hostile unit is near, or a defender
     with a threatened-city objective, keeps that objective as before.
   - **Garrison** (`guardGarrisonV7`), recomputed at every decision: own land
     units inside the zone first, then by land-route steps to the zone
     (units with no route last), then by unit ID; at most `garrison`, fewer
     when the seat has fewer land units. Every other unit plays `NORMAL`.
   - **Routes to the zone are per unit:** whether a unit's route crosses
     Mountains is the shared terrain rule (`unitMayEnterMountainV7`:
     Engineering, a walker or flyer, or a Mountain-born unit), so at most two
     fields are built per decision. All directive readers read the board
     (`view.units`): a burrowed unit takes no command and stands in no zone,
     and a Tunnel that would surface a leashed Mole or rider outside the zone
     is a removed relocation.

The naval plan is now gated on `forbiddenTechnologiesV7(setup)` containing
Shorecraft, not on `mapType === "DRY_LAND"` (the same set on Dry Land and
none on the generated map types). A mission with water and a forbidden Naval
branch therefore plans no crossing: before this change the plan for
`TEST_GROUNDS` was active from round 1 and held 6 Coins back for a Shorecraft
the seat could never research. `inspectNormalNavalPlanV7` publishes the plan's
public facts.

**Identity.** With a null directive plan the leash returns the ready array
itself and the plan facts carry no `directive`, so every decision is
byte-identical. Measured with a scratch harness over 24 headless matches at
`pulp-wars-poc-7r34` (Dry Land, Pangea, Continents, Archipelago, and Lakes at
11 x 11 with four faction pairings each, a three-seat Cooperative Continents
match, and a four-seat Showcase match): the command, event, and final-state
hashes equal those of `main` before this change. `TEST_GROUNDS` (a `NORMAL`
mission with water and the Naval branch forbidden) changes, and only through
the naval gate: with the old gate restored it replays the old hashes.

**Fixtures and evidence.** The hidden missions `TEST_RUSH` (Goblin, four
units), `TEST_HOLD` (Undead, rows 0–4 until round 8, one unit starting
outside), and `TEST_GUARD` (Undead, the 3 x 3 gate zone, garrison 2)
(`src/engine/v7/missions/test-directives.ts`) are played headless in
`tests/unit/ruleset-v7-mission-directives.test.ts`. Measured with a scratch
harness: each fixture played 11 times, up to 30 rounds (the unvaried game and
proxy seeds 1–10 at rate 0.15), once with its directive and once with every
directive disabled (`NORMAL`); no run had a policy error or a stall.

| Fixture      | With the directive                                                                                                                                                | `NORMAL` on the same board                                                                                     |
| ------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `TEST_RUSH`  | first Goblin attack in round 4 in all 11; every job `ATTACK` once a route is explored; the Goblins win 10                                                         | first attack in rounds 5–7; the Goblins win 10                                                                 |
| `TEST_HOLD`  | before round 8 no unit ends an Undead turn outside the zone except the one that starts outside (2 turns, walking back); a unit leaves the zone after round 8 in 7 | units end 7 of 7 turns before round 8 outside the zone (up to 4 tiles); the Undead win all 11, median round 11 |
| `TEST_GUARD` | at 235 of 240 Undead End Turns at least `min(2, land units)` stand in the zone; the 5 misses are one run in which the human army occupied the zone                | 42 of 116 End Turns short                                                                                      |

A garrison that dies is replaced by the next unit in the choice order, which
has to walk in; a replacement cannot enter tiles the enemy holds.

## Siege of a single-file front (`pulp_wars-68k.6`)

On the campaign mission "Bone Neck" (a one-tile isthmus three tiles long
under a fortified gate) the policy never breached
([campaign design](../product/CAMPAIGN.md) section 8.3): it attacks only at
favourable odds, so Guards and Zombies facing each other across a one-tile
front never engaged, and an own Catapult or Guard parked on the isthmus
corked the only path for the rest of the army. The policy now besieges such
a position (`src/ai/v7-chokepoint.ts` and the `chokepoint` helpers of
`src/ai/v7.ts`), for every faction and in every match. It reads only public
facts (explored tiles and their territory owner, cities on explored tiles,
visible units, the viewer's Coins) and adds no PRNG use, elapsed-time input,
or work units.

**The front.** A chokepoint front exists for a viewer when

- every explored land route from every own city center to its nearest known
  hostile city (by land-route steps, then city ID) passes through the same
  run of at least two consecutive tiles, each of which alone separates the
  cities (the **corridor**; the land is the campaign plan's, units are not
  walls);
- the corridor's far end is at least two tiles from that city's center (a
  corridor that opens onto the center itself is a city assault, which the
  ordinary policy plays); and
- a fortified position holds it: visible hostile land units stand on the
  corridor or within three tiles of its far end on the target's side (the
  **garrison**), and at least one of them stands in its owner's territory.

The corridor is ordered from the home side. Its **head** is the last
corridor tile with no hostile unit on it or behind it. The **holders** are
the garrison units on the corridor or next to its far end (the **mouth**);
with no holder left the mouth is **open**. The **apron** is the home-side
land next to the entrance, the **yard** the home-side land within two tiles
of it, and the **lane's tail** the apron tile nearest the own cities
(straight behind the entrance before a diagonal one). With several such
corridors on the way, the one nearest the target that is held is the front.
The plan is null without a front, every rule below is gated on it, and so a
position without one keeps its decision exactly.

**Unit classes.** A melee unit with Defense 2 or more is durable (`HEAD`),
any other melee unit `MELEE`, a unit that hits from distance 2 or more
`RANGED` (a Catapult, a Marksman), and a support unit (a Captain) or a unit
that does not attack `OTHER`. A unit is fit at half its HP or more.

**The lane.** These refuse a Move (it is no candidate):

- A support unit stays off the corridor until the column is through the
  open mouth.
- A siege unit takes a corridor tile only behind a screen: an own melee
  unit ahead of it on the corridor, or the column beyond the mouth. Nothing
  has to pass it there, so it does not block the lane. It never takes the
  lane's tail.
- A melee unit below half its HP does not enter or advance while the mouth
  is held.
- A melee unit takes a tile with no own melee unit ahead of it (it holds or
  takes the head) at any time. It follows the column only when the lane is
  not needed by the siege (the mouth is open, or no own siege unit stands
  on the corridor or within four steps of the entrance) and the unit ahead
  is not a wounded head on its way out. With the siege on, one melee unit
  holds the head and the lane behind it is the siege units'.
- The apron (when it has more than one tile): the lane's tail is for melee
  units only, and with the siege on and the mouth held melee units stay off
  the other apron tiles, which are the siege units' way in and firing
  tiles. Then also at most three melee units form up in the yard; the rest
  of the army waits behind, so that a siege unit and a unit leaving the
  corridor can move.
- No other unit ends a Move on the firing tile a siege unit walks to.

**Lane moves**, priority 1105 (above routine moves at 700–850, below the
fire) unless stated:

- **Rotation.** A wounded head (below half its HP, no fit melee unit ahead)
  withdraws toward home at 945, just above an urgent Recover (930), while
  the mouth is held. In single file it can only do so while the tile behind
  it is free: a column behind it holds it in place, and its relief does not
  step into its way out.
- A siege unit with no melee unit ahead of it leaves the corridor once a
  fit durable unit is staged behind it (until then it fires); a support
  unit leaves it. A unit on an apron tile the lane rule does not give it
  makes room. At 945 so do a unit on the apron when the unit on the
  entrance has to leave and every apron tile is taken (the weakest goes),
  and a melee unit on the firing tile a siege unit walks to.
- **Firing tiles.** A siege unit walks to the tile within four tiles of it
  that the lane rule gives it, outside visible lethal reach, with the most
  targets in range (the holders, or the garrison through an open mouth), a
  tile off the corridor before a corridor tile, then the nearest. The walk
  goes round the lane's tail. A tile with two more targets in range than
  its own is taken before this turn's shot (1113).
- **The column.** A melee unit steps onto the corridor, along it, and from
  its far end into the mouth, the strongest first (HP times the sum of
  Attack and Defense): outside visible lethal reach while the mouth is
  held, at once through the open mouth (wounded units too) or once the
  attrition clock has struck.

**Fire and commitment.**

- **Focus.** Among the holders an own unit can attack this turn, the focus
  is the one the unanswered own attacks on offer leave with the least HP
  (then the least HP, then the lowest ID). A unit that has the focus on
  offer does not attack another holder, except to kill it. An unanswered
  attack on the focus takes priority 1112, so the shots come first.
- **Commitment.** A melee attack on the focus that the policy refuses as
  harmful is made (priority 1108) when the attacker survives, no unanswered
  own attack on the target is still on offer, and either the target has at
  most half its HP (the siege fire has done its work) or the attrition
  clock has struck and this turn's surviving attackers together out-damage
  the target's idle recovery.
- **The attrition clock.** The policy has no memory, so it cannot count the
  turns of a stalemate. It reads the treasury instead: a seat that still
  has something to buy spends its Coins every turn, and a seat stuck at a
  front fills its unit capacity and its Coins pile up. With 30 unspent
  Coins the siege turns into an assault: the head advances into lethal
  reach, siege units take firing tiles in lethal reach, and the commitment
  above applies. The Coins replace what the assault loses.

**Production.** At a front the seat's savings goal
([second pass](#second-pass-savings-hunts-and-sieges-pulp_wars-9s08)) is
its siege unit (`CATAPULT` role), or the technology one step away, while it
has fewer than three siege units and the match does not forbid that
technology; siege roles get +24 in the city's production choice while the
seat is short of them, and every melee role +3 per half-unit of Attack (a
breach needs units that hit: Guards do 2 damage to a fortified Zombie and
take 9).

**Switch.** `setChokepointPolicyOptionsV7({ siege, offSeats })` (tests and
headless harnesses only) turns the siege off for every seat or for the
listed seats: the policy before this change, for the head-to-head.

**Tests.** `tests/unit/ruleset-v7-chokepoint-ai.test.ts` plays the hidden
fixture mission `TEST_NECK` (`src/engine/v7/missions/test-neck.ts`: two
shores joined by a neck two tiles long, the mouth fortified and in the
Undead capital's territory): the detection (the corridor, the head, the
holders, the open mouth, no front for a skirmish on the neck, on an open
board, or with the switch off, and the isthmus of Bone Neck), the lane (a
siege unit out of the corridor until screened and off the tail, the lane
and the apron kept for the siege units, the strongest unit first), the
rotation, the focus, the commitment, an open-board match decided exactly as
without the siege, and a match on the neck without a policy error or stall.

### Siege measurements

Scratch harnesses, not checked in; every match is deterministic.

**Ordinary boards decide exactly as before.** 31 headless matches at
`pulp-wars-poc-7r37` (before the Candy revision; the mission playtest was rerun at `7r38` with the same results), each played with the siege on and with the switch off
(up to 60 rounds): Dry Land, Pangea, Continents, Lakes, and Archipelago at
11 x 11 with five faction pairings each (Human/Undead, Goblin/Dinosaur,
Martian/Ice Folk, Dwarf/Human, Undead/Goblin; seeds 1–5), a three-seat
14 x 14 match per map type (Human, Goblin, Undead; seed 7), and a
Cooperative three-seat Continents match (Human, Martian, Dwarf; seed 9).
All 31 have equal command, event, and final-state hashes, and a replay of
each match found a front at none of its decisions. So a head-to-head of the
new policy against the old one on these boards is the old policy against
itself: the 24 head-to-head matches on Lakes and Archipelago (each board
with the siege on for one seat only, both ways) are the old matches, move
for move. The campaign missions 1–3 have no front either: their 30
playtest runs (10 proxy seeds each) end in the same final-state hash with
the siege on and off.

Two earlier definitions of the front did change ordinary boards and were
dropped. Without the "garrison in its own territory" and "not onto the
target center" conditions, three of the same 31 matches had a front (at 25,
31, and 306 decisions) and differed; in one (Lakes, Dwarf against Human,
seed 4) a mid-map skirmish on a mountain pass that opens onto the Dwarf
capital counted as a front for five rounds, the Human army formed up
instead of storming the capital, and the seat that had won in round 39 had
not won by round 80. With the two conditions that match is identical again.

**Bone Neck.** [Campaign design section 8.5](../product/CAMPAIGN.md#85-68k6-normal-ai-siege-of-a-single-file-front)
has the playtest of mission 4 before and after and the mission's revision 2.
In short: on the design's numbers the siege alone does not breach (0 of 20:
a Lich behind the gate shoots first at every siege tile); on revision 2
(no Lich, two starting siege units) the Human proxy wins 3 of 10 runs with
the siege and none without it, and the Goblin proxy 4 of 10 with it and 5
of 10 without it (the Goblin swarm does not need the siege; the difference
is within the noise of ten runs).

## Map curiosities (`pulp_wars-737.4`)

The policy knows the [map curiosities](../product/RULESET_7_MAP_CURIOSITIES.md)
(section 11 of that spec): the Giant Spider, the Fountain of Youth, the
Shrine, and the Sunken Wreck. `src/ai/v7-curiosities.ts` holds the facts,
the errand planner, and the constants; `src/ai/v7.ts` calls it at the points
listed below. Every input is public: the view's `curiosities` and `monsters`,
`previewMonsterV7`, the `monsterRetaliates` field of the combat preview, the
visible units, and the explored tiles. Nothing reads the Spider's wander
draw, the PRNG, or the clock. The rules are the same in Rival and
Cooperative matches (the Spider is hostile to every seat).

**The gate.** `curiosityFactsV7(view)` is null when the view has no explored
curiosity and no visible Monster, and every rule below runs only when it is
not null. A match without a curiosity therefore keeps its decisions and
hashes; so does a match with one, until a seat first sees it. The module has
a switch (`setCuriosityPolicyOptionsV7({ curiosityPlay: false })`, tests and
headless harnesses only) that makes the facts null always, which is the
policy of `pulp-wars-poc-7r36`; the head-to-head below uses it. No ruleset
identity changed.

**The Spider.**

- **Routine Moves.** A `MOVE` or a `DISEMBARK` that ends on a visible
  Spider's `provokeTiles` (the tiles next to it) is no candidate. The one
  exception is a melee hunter's Move in a combined kill (below).
- **Stepping away.** A unit the Spider would count among its targets (it
  stands on a provoke tile, or it is in the Spider's `provokedBy` and inside
  its `reachTiles`), which is no hunter and has no offered attack on another
  unit, gets `MONSTER_STEP_AWAY_PRIORITY_V7` (1176) for a Move to a tile
  where the Spider would not count it.
- **Attacks.** An `ATTACK` on a Spider is a candidate only when (a) it kills
  the Spider or the unit is a hunter in this turn's combined kill, or (b) the
  preview says `monsterRetaliates` is false (the attacker stays outside its
  reach), the attacker survives, the hit is more than
  `MONSTER_REGENERATION_V7` (4), and the unit has no offered attack on
  another unit. A kill adds the bounty (`MONSTER_BOUNTY_V7`, 10) to the
  ordinary kill value.
- **The combined kill** reuses the hunt plan of the second pass
  (`huntPlansV7`): every visible Spider is a hunt target, so a plan exists
  only when the own units that can strike it this turn (from where they
  stand, or after a Move) project its whole HP between them. The hunters'
  Moves and attacks take the hunt priorities (1177, 1178, 1182). Three
  rules are stricter than for other hunts, because a failed kill leaves
  units next to the Spider:
  - each hunter that moves in may end only on the one tile the plan counted
    for it (a ranged hunter's is never next to the Spider), so no hunter
    takes the tile another needs;
  - a hunter whose retaliation damage would kill it takes no part (judged
    against the Spider as it stands, which is cautious for a late hitter);
  - a sole city defender is never a hunter that moves.
- **Threat.** `visibleImmediateDamage` counts a visible Spider for a unit on
  its provoke tiles, or in its `provokedBy` inside its reach, with the
  ordinary projected damage, and leaves it out of the Move-and-attack reach
  estimate (standing in its reach unprovoked is safe). Its entry in the
  threatened-tiles map is its provoke tiles, and it never threatens a city.
- The policy never lures the Spider or feeds an enemy to it. Splash, Wail,
  Kaboom, Bomb Run, and Eruption candidates are not filtered: a hit on the
  Spider by one of these is incidental, as for any unit in the blast.

**Errands** (`planCuriosityErrandsV7`). Each curiosity gets at most one own
unit and each unit at most one errand, Fountains first, then Shrines, then
Wrecks, the nearest unit by route steps over explored tiles (ties to the
lower unit ID):

- **Fountain.** A hurt own land unit standing on a Fountain that no visible
  enemy can strike keeps it: its Moves are no candidates until it has full
  HP. Otherwise, when no other owner's unit stands on it and no visible
  enemy can strike a unit there, the nearest own land unit at half HP or
  less that is no construct and no sole city defender, within two turns of
  its Move, walks to it: `FOUNTAIN_ARRIVE_PRIORITY_V7` (946) for the Move
  onto it and `FOUNTAIN_APPROACH_PRIORITY_V7` (944) for a Move that comes
  closer, both above `RECOVER` (930) and the wounded Windmill staging (940).
  These Moves are scored after the campaign's hold, so a wave that waits at
  home does not keep a wounded unit from the Fountain.
- **Shrine.** The nearest own unit that could be Promoted there (land form,
  no veteran, not a growing dinosaur) within 4 route steps, no sole city
  defender and with no capture to make (a capturer within 2 of a center it
  can take): `CURIOSITY_CLAIM_PRIORITY_V7` (1330, the treasure-chest
  priority) for the Move that ends on it and
  `CURIOSITY_APPROACH_PRIORITY_V7` (725) for a Move that comes closer.
- **Wreck.** The nearest own unit afloat (a boat or an embarked unit) within
  4 water steps, or a Patrol Boat within 8 while the naval plan sees no
  hostile ship: the same two priorities.

A **sole city defender** is an own land unit on the center of one of its
owner's cities with no other land unit of that owner within 2 of the
center. It takes no errand and is never a moving hunter.

### The Spider and the army rules (`pulp_wars-737.18`)

Since the Candy army seat every match of the eight factions runs the army
rules, and the curiosity rules above are part of that policy: the candidate
filter, the Move values, the kill plan, and the threat estimate do not ask
whether the seat is an army seat. One army rule stood in the way of the
combined kill. **Villages first** (`armyVillagesFirstHoldsV7`: a Human,
Undead, Martian, Dinosaur, Ice Folk, Dwarf, or Candy seat through round
10 with a free village in reach of an own center) allows no Move of a unit
that captures and attacks into a visible enemy's reach outside its own
land, and the threat estimate counts the Spider on its provoke tiles. So in
the rounds in which a seat meets the Spider near its start, the hunter's
Move next to it was no candidate, while the plan that counted on that Move
kept the other hunters to their tiles: the kill was never made. (The three
failing tests were all this one rule: a lone Fighter beside a 1-HP Spider,
two Fighters on an 8-HP Spider, and the Raider that leaves a guarded
capital for the kill.)

The hold now takes the hunted Monster's own hit off the danger of the tile
(`monsterHuntDangerV7`: only for the hunter and the tile the plan counted
for it, only a Monster the plan kills this turn). Every other visible
enemy's reach holds the unit as before, and a healthy Spider is avoided as
before. No other army rule reads the Spider as an enemy: `armyHostilesV7`
(the assault, the contact rules, the garrison radius, the front gate) never
counts a Monster, and the hunt Move's priority (1177) is above the village
Move (1170).

Checked on hand-built states for the melee unit of each of the eight army
factions (`tests/unit/ruleset-v7-curiosities-ai.test.ts`): it moves in for
the kill in round 1 beside a free village, ends no Move next to a healthy
Spider, and steps away from one. Two army preferences differ from the
older policy and are kept: a ranged unit that could chip the Spider from
outside its reach takes a free village first (the village Move ranks above
a chip), and a Martian Saucer joins no combined kill it does not finish
itself (its own rule, `pulp_wars-w49.14`).

**The errands** were not behind the gap: their arena has two army seats
and their tests already ran on the army rules. The same file now checks
them for each army faction: a Fighter at half HP walks onto a Fountain
beside it and stands there, a Fighter claims a Shrine beside it and walks
toward one three steps away (a growing dinosaur never), and a Patrol Boat
salvages a Wreck beside it and sails for one four water steps away. Two
things an army seat does differently, by its own ranking: a wounded fast
unit that can step onto a free village this turn takes the village (1170
while the seat expands) before the Fountain (946), and with an enemy in
sight the army's Moves from the firing position upward (740 and above)
outrank the walk toward a Shrine or a Wreck (725); the claim itself (1330)
outranks them all. The Wreck errand of `pulp_wars-737.9` is a different
matter and stays open: the errand fires for a unit that is already afloat
within its bound, and a seat seldom has one near a Wreck; no rule sends a
unit to sea for it. Widening it, or the Fountain and Shrine bounds, needs
matches to measure.

The round-2 neutrals (a camp guard, Bigfoot) are entries of the view's
`monsters` too; their rules, the gates', and the Well's are
[below](#map-curiosities-round-2-pulp_wars-73715).

### Map curiosities, round 2 (`pulp_wars-737.15`)

[Section 33 of the spec](../product/RULESET_7_MAP_CURIOSITIES.md#33-normal-ai-round-2)
with the notes of its
[section 41](../product/RULESET_7_MAP_CURIOSITIES.md#41-implementation-notes-pulp_wars-73715).
No rule or number of the game changed and the identity is the same. The
facts and the errands are in `src/ai/v7-curiosities.ts`; the hooks are the
round-1 ones in `src/ai/v7.ts` (`curiosityRejectsV7`,
`curiosityMoveValueV7`, `huntPlansV7`, the threat estimate) plus the score
of `TOSS_COIN` and the result tile of a Move onto a gate. Everything is
behind `curiosityFactsV7`, and each rule runs only when the view has its
curiosity, so a match without one decides as before. Before this bead the
Spider rules applied to every neutral unit as they stood: a guard closed
its whole provoke area and was counted a threat on all of it, and Bigfoot
closed the 48 tiles within 3 of it and was counted a threat there, though
it never attacks.

**The facts by breed** (`MonsterFactsV7`). `avoidKeys` are the tiles no
routine Move ends on: the Spider's and a guard's `provokeTiles` from
`previewMonsterV7` (a saucer's perimeter and the tiles next to each visible
guard, 25 or more; a Zombie's reach), none for Bigfoot. `threatKeys` are
the tiles where the neutral unit counts a unit unprovoked: the Spider's
provoke tiles, a guard's provoke tiles **within its reach**, none for
Bigfoot. A guard's `provokedBy` is its camp's (a hurt to one guard provokes
the camp). `bounty` is the breed's (`NEUTRAL_BOUNTY_FOR_POLICY_V7`, pinned
to the engine's table) and `regeneration` is 0 except the Spider's 4.

**Camps: avoid unless strong.**

- No routine Move, landing, or Beam Down ends on a guard's `avoidKeys`. A
  unit there, or one a guard threatens, with no attack on a seat's unit
  and no part in a kill, steps out (`MONSTER_STEP_AWAY_PRIORITY_V7`, 1176).
- The threat estimate counts a guard for a unit on its `threatKeys`, or
  one that hurt its camp and stands in its reach. A perimeter tile no guard
  reaches costs nothing.
- An attack on a guard is a candidate (a) as part of a kill this turn
  (`huntPlansV7`: every visible guard is a target, planned after the seat's
  other kills so it takes no hunter from them; the kill adds the guard's
  bounty), or (b) when `monsterRetaliates` is false (outside the reach of
  every guard of the camp), the hit does damage, and the unit has no
  offered attack on a seat's unit.
- **Enough force** (`campTooStrongV7`, `CAMP_ANSWER_HP_DIVISOR_V7` 2). The
  kills planned on one camp stand only when no hunter, on the tile it
  strikes from, would lose half its HP or more to the guards the plans
  leave alive whose reach covers that tile. Otherwise every plan on that
  camp is dropped this turn. So one Knight does not ride into two Grunts
  and a Shield Projector, two Knights that kill both Grunts do, and a camp
  of one guard is taken by whatever kills it. The tile is the one the unit
  strikes from; an advance after the kill is not followed.

**Bigfoot: opportunistic.** It closes no tile and is no threat. An attack
on it is a candidate only for a unit with no offered attack on a seat's
unit (it never answers, so any hit that does damage counts). The kill plan
of the hunt rules is kept, with three limits: Bigfoot is planned last, a
unit with a seat's unit to strike is no hunter, and the Move that sets up
the kill has `BIGFOOT_HUNT_MOVE_PRIORITY_V7` (736: above the routine Moves,
at most 735; below every capture, chest, errand of a wounded unit, and
hunt of a unit that fights back; the Spider's hunt Move has 1177). No Move
is made toward a Bigfoot that this turn's hits do not kill.

**Gates.** `gateTraversalExitV7` reads `previewGateV7`: a Move that ends on
a gate is scored on the gate's exit (the danger, the route progress),
which is where the engine puts the unit.

- A unit has a gate errand (`planCuriosityErrandsV7`) when its campaign job
  is not `EXPLORE`, the job's tile is explored, and the gate route (route
  steps to a visible gate over explored land, then the job's route field
  from the exit) is at least `GATE_ROUTE_TURNS_SAVED_V7` (3) turns shorter
  than the job's land route, in turns of the unit's Move with the
  traversal ending a turn; or when it is the only route. Never a sole city
  defender; never through an exit on a Spider's or a guard's `avoidKeys`,
  or where the visible enemies would kill the unit.
- The Move onto the gate has `GATE_TRAVERSE_PRIORITY_V7` (728) and a Move
  that comes closer to it `GATE_APPROACH_PRIORITY_V7` (725), the routine
  tier: kills, captures, and the other errands come first. A wave that
  forms at home is not sent out through a gate (`campaignHoldsMoveV7`).
- **No Move ends on a gate otherwise** (nor a landing): a gate is not
  walked into by accident, and a hunt plan counts no gate tile as a tile
  to strike from.
- **The exit.** With an own unit on the exit, or an occupant that cannot be
  shoved aside (`blocked`), the traversal is not a candidate, and no
  routine Move takes the unit farther from the gate: it waits for the exit
  to clear (the unit ahead of it in a column arrived this turn). An enemy
  on the exit is shoved aside as the preview says.

**The Wishing Well.** While the seat has not tossed and has at least
`WELL_TOSS_COINS_V7` (3) Coins, one unit has the errand: the own land unit
on the Well, or, on a free Well, one that an offered Move takes onto it
this turn; a unit at half HP or less first, then the nearest, then the
lower ID. Never a sole city defender, a unit with an offered attack on a
seat's unit, or one the visible enemies would kill on the Well. Its Move
onto the Well has `WELL_ARRIVE_PRIORITY_V7` (948) and its `TOSS_COIN`
`WELL_TOSS_PRIORITY_V7` (950), above `RECOVER` and the Fountain so that the
unit picked goes, below the step away, every hunt, kill, and capture. No
other `TOSS_COIN` is a candidate.

**Tests** (`tests/unit/ruleset-v7-curiosities-round2-ai.test.ts`, hand-built
boards on the 20 x 20 round-2 arena, each curiosity with a unit of every
army faction; a Martian seat meets the Graveyard, an Undead seat the
saucer): the facts against `previewMonsterV7`; routine Moves, the step
out, and the cleared camp; the threat inside and outside a reach; the shot
from outside the reach; a Knight's kill of a Grunt with its bounty; one
and two Knights against three guards; Bigfoot's board compared with the
same board without it, the strike, the unit that has a seat's unit to
strike, and the kill; the traversal against `previewGateV7` and the
engine's events, the approach, the gate that does not shorten the march,
the own unit and the enemy on the exit, the deadly exit, the exit in a
camp, and the three-turn rule on the planner; the Well's walk and toss,
once, with the Coins, the reach, the preference, and the units not sent.
No match was played (the user's rule); the simulation pins that may move
are listed in section 41 of the spec.

### Map curiosities, round 3 (`pulp_wars-737.20`)

[Section 11 of the round-3 design](../product/RULESET_7_CURIOSITIES_ROUND_3.md#11-normal-ai)
for the four land kinds (bead A, `pulp-wars-poc-7r103`; the Sea Serpent's
rules come with bead B). The facts and errands are in
`src/ai/v7-curiosities.ts` (`towers`, `guns`, `claims`, `expeditions` in
`curiosityFactsV7`; errand kinds `TESLA`, `MOON_GUN`, `CLAIM`,
`EXPEDITION`, the Moon Gun's with its `landing`); the scores of `ZAP` and
`FIRE_MOON_GUN` and the Tower holder's stay are in `src/ai/v7.ts`. Each
rule runs only when the view has its curiosity, so a match without one
decides as before. Every errand skips a sole city defender, a unit with an
offered attack on a seat's unit, and a unit whose visible danger on the
tile is its HP or more.

**Tesla Tower: hold it when there is something to zap.** While a visible
hostile unit (a seat's, or a neutral one) stands within
`TESLA_WATCH_RADIUS_V7` (4) of a free visible Tower, the nearest own land
unit within `TESLA_ERRAND_STEPS_V7` (4) route steps walks onto it
(`TESLA_ARRIVE_PRIORITY_V7` 952, above the Well; a Move closer has the
routine 725). The unit on the Tower makes no routine Move (735 or less)
while there is something to zap. A `ZAP` is scored like an unanswered
ranged attack from `previewZapV7`: priority 1280 for a kill of a unit that
threatens the seat, 1180 for another kill, 1240 for a hit on a threat,
900 otherwise; immediate value 20 per kill plus 10 per damage plus the
bounty; strategic value the target's value (with 4 times the bounty) on a
kill, else its share by damage. A neutral unit is zapped only for the
kill (a hit provokes it). `TESLA_ZAP_DAMAGE_FOR_POLICY_V7` (16 since
`7r105`, 4 before) is pinned to the engine.

**The chain lightning** (`pulp_wars-737.22`, `7r105`). The jumps (8, 4,
2, 1 to random neighbours, any owner's units, the zapper included) are
valued by their expectation: `previewZapChainOddsV7` gives, for each
visible unit the jumps may reach, the exact chance of each jump hitting it
(every neighbour of a jump equally likely, over every path through the
visible units) and that jump's hit, and `zapChainValueV7` sums chance
times worth, scored like the first hit (10 per point of damage, Shield
included, and 20 plus the unit's strategic value for a kill): positive on
a hostile seat's unit, a neutral unit only for its kill and bounty, and
**negative, weighted by `ZAP_CHAIN_OWN_WEIGHT_V7` (1.5)**, on a unit of
the seat or an ally (the zapper included). The rounded sum is added to
the zap's immediate value; a zap whose first hit plus chain is not
positive is not a candidate. Units hidden from the seat are not counted.
Proved on small hand-built states in
`tests/unit/ruleset-v7-tesla-chain.test.ts` ("values a chain by its
expected hits", "prefers the zap whose chain runs through enemies",
"refuses a zap whose chain is expected to cost more than its first hit").

**Moon Gun: a shortcut, like the gates.** A unit with a campaign goal
(not `EXPLORE`, its tile explored) takes the Gun when walking to the Gun,
firing to the legal landing nearest the goal, and walking on is at least
`MOON_GUN_TURNS_SAVED_V7` (3) turns shorter than walking, or the only
route. The landing must have visible danger below the unit's HP and lie on
no neutral unit's provoke tiles. Never a scout, a sole defender, or a wave
that forms at home (`campaignHoldsMoveV7`). The Move onto the Gun has
`MOON_GUN_ARRIVE_PRIORITY_V7` (728), the shot to the errand's landing
`MOON_GUN_FIRE_PRIORITY_V7` (729), the gate traversal tier; no other
`FIRE_MOON_GUN` is a candidate.

**Gold Claim: stake it like a chest.** The nearest own land unit within
`CLAIM_ERRAND_STEPS_V7` (6) route steps goes for a visible Claim that is
not played out and is neither its seat's nor an ally's; the Move that
stakes it has the chest tier (`CURIOSITY_CLAIM_PRIORITY_V7`, 1330) and a
Move closer the routine 725. A Move onto a Claim is scored at its stake.

**Lost Expedition: a race, like the Shrine.** The nearest own land unit
within `EXPEDITION_ERRAND_STEPS_V7` (6) route steps, any role, goes for an
unfound visible Expedition (find 1330, approach 725). The research picker
is unchanged: with notes in hand the seat's ordinary next pick is offered
at price 0, so it is researched even with no Coins.

**Tests** (`tests/unit/ruleset-v7-curiosities-round3-ai.test.ts`,
hand-built boards on the 20 x 20 round-3 arena): "pins the policy's
copies and the errand bounds"; "knows the Towers, Guns, stakeable Claims,
and unfound Expeditions"; "decides as before on a board without round-3
curiosities"; "walks the nearest free unit onto the Tower while an enemy
is within 4"; "holds the Tower (no routine Move) and zaps an enemy in
range"; "walks onto the Gun when the shot saves 3 turns, and fires toward
the goal"; "does not take the Gun when walking is about as fast"; "never
lands where the visible enemies would kill it"; "stakes a Claim like a
chest and walks toward one from farther away"; "races for an unfound
Expedition, any role"; "researches with the notes in hand even with no
Coins". No match was played (the user's rule).

### Map curiosities, round 3 B: the Sea Serpent (`pulp_wars-737.21`)

[The round-3 design, section 11](../product/RULESET_7_CURIOSITIES_ROUND_3.md#11-normal-ai):
**avoid unless strong**, the Spider's rules
([above](#map-curiosities-pulp_wars-7374)) pointed at the sea.
`curiosityFactsV7` reads a visible Serpent like a lone monster: its
`avoidKeys` and `threatKeys` are its provoke tiles (the eight tiles next
to it), its `regeneration` is `SEA_SERPENT_REGENERATION_FOR_POLICY_V7` (4)
and its `bounty` `SEA_SERPENT_BOUNTY_FOR_POLICY_V7` (15, also in
`NEUTRAL_BOUNTY_FOR_POLICY_V7`), both pinned to the engine.

- **No routine Move ends next to it**, a ship's or a unit's on the shore
  or on ice, and a unit there with no attack on a seat's unit steps away
  (`MONSTER_STEP_AWAY_PRIORITY_V7`, 1176).
- **An embarked unit never ends a routine Move in its reach**
  (`embarkedAvoidKeys`, the preview's `reachTiles`; a land unit's Move that
  boards at a Port counts too): one bite sinks a transport. A ship may
  sail there (only the tiles next to it are closed).
- **Attacks:** only (a) in this turn's kill plan, in which ships take part
  for the Serpent (the hunt plan admits a `NAVAL` hunter when the target is
  a Sea Serpent; every other target keeps land hunters only), or a kill
  outside the plans, or (b) from outside its reach (`monsterRetaliates`
  false) with more damage than its regeneration, by a unit with no attack
  on a seat's unit: a Battleship shelling it from beyond its shaded reach.
- **No seat's fleet:** the naval plan's `navalFleetFactsV7` leaves neutral
  ships out of its hostile lists, so the Serpent (a neutral `BATTLESHIP`)
  never makes a seat research or train counters to it.
- The Ice Folk follow the same avoidance on ice.

A view without a Serpent decides exactly as before.

**Tests** (`tests/unit/ruleset-v7-curiosities-round3-serpent-ai.test.ts`,
on the lake of `tests/fixtures/v7-serpent-arena.ts`): "pins the policy's
copies to the engine"; "reads the Serpent like a lone monster, its reach
closed to embarked units"; "is no seat's fleet: the naval plan does not
count it as a hostile Battleship"; "never ends a ship's routine Move next
to it"; "steps a ship with no attack on a seat's unit away from it";
"never ends an embarked unit's routine Move in its reach"; "does not chip
a healthy Serpent from inside its reach"; "shells it from outside its
reach when the hit beats its regeneration"; "kills a weakened Serpent with
the ships beside it (the hunt plan of every navy)"; "has no facts without
a curiosity or a neutral unit, and the same decision either way". No match
was played (the user's rule).

### Curiosity measurements

A small check, as the user asked (no balance testing): scratch harnesses at
`pulp-wars-poc-7r36`, Normal against Normal, Rival mode, two seats, 16 x 16.
"Old" is the policy before this bead (the switch off), "new" is this policy.

**Unchanged without a curiosity.** 64 headless matches to 30 rounds (seeds
0–7; Dry Land, Pangea, Lakes, Continents; four faction pairs; every fourth
seed Cooperative), each played by the code before this bead and by this
policy. All 32 with `curiosities: false` have the same final state hash. Of
the 32 with the option on (every one of those boards drew a curiosity), 21
have the same hash (no seat acted on the curiosity) and 11 differ. With the
switch off, all 64 match the old code, so the switch is the old policy.
A four-seat 16 x 16 Pangea board that draws no curiosity with the option on
is pinned in `tests/unit/ruleset-v7-curiosities-ai.test.ts` (same hash and
command hash with the switch on and off). No error or stall in any run.

**Head-to-head.** 13 boards that drew a curiosity (the first 7 with a
Spider on Pangea and Lakes, and the first 2 each with a Fountain, a Shrine,
and a Wreck; seven faction pairs), each played in both seat orders to 60
rounds: 26 games.

|                          | New policy | Old policy |
| ------------------------ | ---------: | ---------: |
| Games won (1 undecided)  |         14 |         11 |
| Units lost to the Spider |          0 |          6 |
| Spiders slain            |          4 |          2 |
| Shrines claimed          |          1 |          1 |
| Wrecks salvaged          |          0 |          0 |
| Fountain heals           |          0 |          0 |

Seat 0 won 18 of the 25 decided games: on 11 of the 13 boards the same seat
won in both orders, so the win count says little beyond "not worse". The
new policy won both orders on one board (a Shrine board), and on one Spider
board it won as seat 0 while the old policy as seat 0 was still short of a
win at round 60.

**Both seats the same policy,** the 7 Spider boards: the old policy lost 6
units to the Spider and slew it on 2 boards; the new policy lost none and
slew it on 3.

**What the sample does not show.** No Wreck was salvaged and no unit healed
on a Fountain by either policy, and the one Shrine claim per side was a
routine Move for the old policy. These two-seat games are short (8 to 49
rounds when decided) and the errands are deliberately narrow (4 route
steps; half HP within two turns), so the Fountain, Shrine, and Wreck rules
are covered by the unit tests rather than by these games. The coarse check
of `pulp_wars-737.7` is the place to measure them on larger boards.

A first draft lost 3 units to the Spider in one game: a hunter moved onto
the only tile another hunter could reach, the kill fell short, and the
units stayed next to the Spider; and 5-HP units joined kills they could not
survive. The per-hunter tile and the retaliation rule above fixed both.

## Revision-8 merged industry and processor adjacency

The current Ruleset 7 policy uses the single
`PROSPECTING -> ENGINEERING -> METALLURGY` Industry & Warfare chain.
Prospecting valuation includes Ore, Mountain access, Guard, Spoils, and city
fortification; Engineering includes Mine/Workshop development, field defense,
Redevelop, and capacity; Metallurgy includes Forge, Heavy, Breacher, and
Pillage. Removed Drill, Fortification, and Explosives IDs are never proposed.

Windmill, Sawmill, and Forge placement and development scores use only the
eight immediately adjacent matching contributors owned by the same player.
Contributors assigned to another owned city count and may support several
processors; connected distant improvements and foreign contributors do not.
The score consumes the exact public multi-city preview, so a basic improvement
is valued for every affected processor city without inferring fogged tiles.

## Revision-6 naval planning

Ruleset 7 Normal builds naval objectives only from `PlayerViewV7`, public
commands, and public previews. `NormalPolicyWorkV7` yields during land-component
and water-route passes, so a cold 25 x 25 view remains inside the browser work
loop. The plan reserves the next required technology, Port, fleet capacity, and
Coins; chooses Ports and movement by public shortest-route distance; and keeps
the established land tuple unchanged when no naval objective exists.

An overseas objective or a shorter public sea route can activate Shorecraft,
Port construction, embarkation, exploration, landing, and the ordinary capture
wait. Known Deep Water adds Navigation. Visible afloat danger holds departure
for a Patrol Boat escort, while a defended coast can add Naval Engineering and
Battleship bombardment. Landed capture units continue a known objective on
their new landmass before embarking again. Cooperative planning excludes allied
land, water, and Ports. Revision 16 (`pulp_wars-zsa`): embarked reach uses
Move 2 (the shared `EMBARKED_MOVE_V7`), and `DISEMBARK` is a candidate only
when the public query offers it, which requires at most one point spent. An
embarked Move that makes route progress, spends one cell, and ends next to a
planned landing cell gains one objective point, so a transport one cell from
the landing coast moves one cell and lands the same turn instead of taking a
two-cell Move along the same coast.

The authoritative
[Ruleset-7 revision-4 biome-economy specification](../product/RULESET_7_REVISION_4_BIOME_ECONOMY.md)
supersedes revision-3 Normal-AI economy valuation, Ore visibility, Mine/Forge
planning, and related validation before revision-4 implementation. The
revision-2 material below remains historical; unchanged policy rules continue
to derive from the main Ruleset-7 contract.

## Ruleset-7 revision-2 policy (historical implementation)

This section documents the historical revision-2 implementation and evidence.
It is not the revision-3 policy contract. The authoritative revision-3 Horse
Archer, reduced economy, command, and telemetry requirements are in
[Ruleset 7](../product/RULESET_7.md#10-normal-ai-scheduling-headless-and-telemetry)
and supersede conflicting revision-2 details here for subsequent implementation.

Ruleset 7 Normal is a deterministic, PRNG-free policy over `PlayerViewV7`,
`queryAiReadyCommandsV7`, and public query/preview results. It does not import
the reducer, `GameStateV7`, map generation, authoritative combat estimates, or
private opponent research and economy. Browser and headless scheduling use the
same selector. Two equal public views therefore produce byte-identical
candidates, signed scores, and commands even when their concealed authority
states differ.

Every decision rebuilds the public candidates and compares this tuple
lexicographically, larger first:

```text
priority, strategicValue, immediateValue, futureValue, safetyValue,
objectiveValue, -commandKindOrdinal, -targetY, -targetX,
-primaryEntityId, -contentOrdinal
```

The final fields use the Ruleset-7 frozen command, technology, role, reward,
coordinate, and entity orders. `WAIT` is not a policy candidate. Mandatory
reward choices take precedence; when no modal or Pursuit sequence is open,
`END_TURN` is the zero-priority fallback.

Research scores the marginal first step and total cost of a shortest public
chain to a currently visible economic action or missing trainable role. Spatial
plans use exact public previews, including recurring output, outages and
resumptions, restored-site rebuild costs, Barracks capacity, Fortification,
Road/Market connection, and Monument opportunity cost. An ordinary income
floor is valued as one Coin only when the public city is neither besieged nor
in active Blackout. Treasury is worth its actual 12 Coins; Juggernaut is a
40-HP one-slot unit with public Push and placement consequences, not a
fictitious purchase price. Prospecting Spoils is valued on the first hostile capture
of each specific city.

Combat uses only published roles, stats, positions, activation and previews.
There are no role-ID matchup bonuses. Visible Lancer threat includes its
public move/Charge corridor and Pursuit reach, with durable public screens
priced separately. An open Pursuit is a global sequence lock: Normal searches
the complete remaining public tree through at most three total attacks,
including Pursue and End leaves. Whole branches compare strategic value,
immediate combat value, resulting safety, and hostile spacing in that order.
Projected Pursue preserves its special activation semantics and never invents
ordinary movement Charge. Concealed-contact paths use conservative public leaf
values. `END_PURSUIT` wins when no complete branch improves on ending at the
current position. The incremental search yields between nodes; elapsed time
never enters the score.

Defection values the visible target, reserved home-city capacity, source
survival, public escape/kill/rescue replies, duration, and visible siege
consequence. Candidate home cities are ordered by free capacity, visible
safety, then city ID. A reply attack counts only when its public origin, role
range, minimum range, and move-then-primary rule make it legal; a Guard cannot
move then attack, an adjacent Catapult cannot fire, and the marked unit may
move through its own territory but not another allied player's territory.
Unknown roads, blockers, or research never manufacture a guaranteed reply.

Blackout value uses attributable public city income and source exposure risk.
The policy does not infer private Coins, research, or hypothetical purchases.
Catapult coordination sums actual public damage from every currently legal
range-2/3 shot, setup state, public healing/recovery between volleys, screens,
and siege geometry; an adjacent enemy blocks only that Catapult's invalid shot,
not another unit's legal ranged shot.

The per-turn cap is 128 accepted commands. Before choosing productive work,
the scheduler reserves enough slots for every authoritative pending reward,
every defensively observed open Lancer, and End Turn. Execution resolves the
first serialized open Pursuit, matching the reducer's global lock. Rejection,
missing public work, non-advancing acceptance, or inability to drain mandatory
work is a structured failure; Normal never retries using hidden authority.

`NormalPolicyWorkV7` persists command preparation, public economic/spatial
planning, visible-hostile context, and candidate scoring for one exact view.
Command and planning preparation each advance with an operation budget of one;
ready tuples are created after command preparation. Public naval, threat, and
tactical context identifies the unconditional Road/Redevelop exclusions above;
the remaining public plan is then drained before any synchronous potential or
spatial-score consumer can read its exact caches.
A globally Pursuit-locked command set skips economy planning because its public
commands are exclusively Attack, Pursue, and End Pursuit and no candidate path
consumes an economic potential or spatial score. The complete three-attack tree
still yields between nodes. Synchronous selection drains this same work object,
so time slicing changes only pause boundaries.

Run the checked retained command-1100 policy benchmark with:

```bash
npx tsx scripts/benchmark-ruleset-v7-normal-policy.ts
```

It complements the separate public-planning benchmark's independently frozen
public-query hashes with a new same-core sync/chunk policy regression. This
command checks the retained view and policy decision hashes, not every engine
hash itself. The new policy decision hash was recorded after scheduler
integration, so it is not represented as a pre-refactor golden. The expected
decision is `RULESET7_LATE_PUBLIC_VIEW_NORMAL_DECISION` in
`scripts/ruleset-v7-late-public-view-contract.ts`, the pin that
`tests/unit/ruleset-v7-normal-policy.test.ts` keeps current under
`npm run check`. Until `pulp_wars-c87.8` the script carried its own copy
(`BUILD_FORGE` at (9, 8)), which no gate ran: it had been stale since
521c3da (revision 4, 2026-09-12), when the decision became the Attack of
unit 19 on unit 34, and the script threw on every later tree. On the
development machine, observed constructor time was 0.9–1.5 ms, total sliced preparation/scoring was
1.16–1.20 seconds, the largest 8 ms host slice was 12.6–13.5 ms, and no measured
slice exceeded 16 ms. These are load-sensitive diagnostics, not portable timing
guarantees; browser integration must measure its own host responsiveness.

A Capture receives match-ending priority only when the public reducer outcome
would end: capturing the human's last city is immediate Defeat, while removing
the last nonhuman rival is Victory only when the human is the sole remaining
active player. Eliminating one rival while another remains uses ordinary
hostile-city priority.
