# AI playbook

For whoever works on the Normal AI next. [NORMAL_AI.md](NORMAL_AI.md) is the
full record, newest first; this is the short version: what good play looks
like, what must not break, what has been tried, and how to measure.

## What good play looks like

The player judges the AI by the middle game: does it use what it has?

1. **Every unit that can reach the enemy is fighting or on its way.** A unit
   that shuffles between two tiles for rounds is a bug, whatever the score.
2. **The army gets there.** Distance is steps on foot, not a straight line:
   lakes, Mountains, closed allied centers and standing friends are all in
   the way. If the only road is a queue, open another (Engineering, boats),
   and round a city walk to its free side.
3. **Together, on one city.** A side that outweighs the enemy converges on
   one city. Splitting it over the nearer cities was no better.
4. **Trades that the numbers pay for.** Hits that kill, that the attacker
   shrugs off, or that this turn's other hits finish; never suicide chips.
5. **Coins become units, growth or the technology the army needs.** A city
   level the Coins pay for comes first, at war too: it costs 4 or 5 Coins at
   level 1, gives 4 of them or a free Fighter back at once, and pays a Coin a
   turn from then on. Then the first unit technology, then units, then other
   cheap growth, then any later technology, and that at once when it takes no
   unit's Coins: a Fighter deals more damage a Coin than any dear unit but the
   Marksman, and the slots are rarely full (`pulp_wars-kali.3`). At level 4 the
   Boom comes before the Miracle's Coin a turn where the giant it brings can walk
   to an enemy (`rewardGiantSoonerV7`, `pulp_wars-kali.20`). Which technology comes
   next is the land's choice: the one that opens the most people for its Coins,
   then Planning (`armyLandFirstV7`, `pulp_wars-kali.22`); when it is bought is not. The faction's
   signature technology keeps its place in front.
   What is left at the end of a turn hires at a Market, the dearest unit first: a seat with a
   hoard is short of unit slots, not of Coins (`armyHireV7`, `pulp_wars-kali.32`).
6. **Cities early.** More cities are more Coins and more unit slots; a unit
   that cannot reach the enemy takes the free villages. In the opening a scout
   looks where a village can still stand, not where the map is darkest
   (`villageSweepV7`, `pulp_wars-r7sq`): the spacing of the settlements and
   their grid are public rules, and nine unexplored tiles on the edge hold
   nothing.
7. **Win while the numbers last.** Three allies outweigh a rich lone player on land:
   3.7 to 4 times his army in round 20 on Dry Land and Pangea, 1.9 times on Lakes, and no more than
   his on Continents, where he is eliminated in 3 of 18 matches (`pulp_wars-kali.34`). Among rivals (`ffa`)
   a strong seat that leads in round 20 ends first in 76% of the matches, one that does not in 22%:
   a gain after that round comes late.
8. **Ride, and do not be ridden.** A Knight, a Scrap Buggy or a Tyrannosaurus
   attacks again after each kill. One Knight that starts its turn with a ride
   of ten kills decides a game, and that is how a person wins the middle game
   (`pulp_wars-kali.1`). The AI plans its ride before any other unit hits
   (`ridePlanV7`, `pulp_wars-kali.4`). It still stands 10-HP units side by side
   where an enemy's ride can begin.
   The way to the rider costs an ordinary seat three or four turns of its
   income in rounds 11 to 15, so bringing it forward is paid with growth and
   gains only a rich seat anything (`pulp_wars-kali.9`).
9. **Clear your own centers first.** An enemy on an own center at the end of
   the turn is a lost city; if this turn's hits can kill it, nothing else
   comes before them. The relief (`reliefPlanV7`, `pulp_wars-kali.6`) finds
   the cheapest hits that do, ranks their steps first and lets them pass every
   refusal. What it leaves is by design: a garrison stays in a city worth as
   much with an enemy in reach.
10. **Put the unit that holds on the center.** Half of the garrisons that die
    were trained that very turn, as whatever the army was short of. When the
    visible enemies could kill the garrison, the city trains the unit they can
    hurt the least, and a weak one steps off for it (`standPlanV7`,
    `pulp_wars-kali.10`).
11. **At sea, hold the course.** A transport's goal is a fact of the map (the
    quickest sail, landing and walk to any hostile city), never of what is in
    sight this turn: transports that change their mind are sunk.

## What must not break

- **Public view only.** The policy reads `PlayerViewV7`, never the state; it
  may not know hidden units or who is human. Nothing is keyed to a map, a
  seed or the human seat; a faction rule belongs in that faction's file.
- **Deterministic and memoryless.** The same view gives the same command. No
  PRNG, no clock, no state between decisions (saves and replays rely on it).
  A rule that flips when a unit steps in or out of sight makes units walk
  back and forth: prefer facts that do not change with every step.
- **Think time.** Mean and p95 per AI turn within +20% of iteration 1
  (commit `1c318052`), measured in the same session. Cache per decision on
  the context (a `WeakMap`), and run one search per target, not per unit.
  A p95 from two or three matches is mostly noise: compare ten or more.
  Stronger seats field more units, and each costs time.
  `58c191c3` stands at -6% mean and -1% p95 on 24 matches, but at
  +14% and +35% on the first twelve (`pulp_wars-kali.34`): take all 24, and spend what is left
  knowingly. The same policy has measured between -16% and -6%, so do not read 10 points as a change.
  Iteration 1 plays other matches, so compare with the last version too. The arms of the bench run one after the other, so any other load on
  the machine spoils the comparison; then run the policies side by side and
  count CPU time.
- **Pay for a new search with an old one.** Profile a `think` match
  (`node --cpu-prof`) before adding cost: one errand planner took 17% of the
  policy's time by asking a dear question before a cheap one
  (`pulp_wars-kali.4`). Prove such a change by comparing every candidate's
  score of both versions on the same views.
- **Count before caching.** The dear questions are already asked once per
  decision; what repeats are the small facts under them. So make each question
  cheaper: ask the rare, cheap condition first, extend a path instead of
  checking it again, work out the difference a changed tile makes instead of
  two totals, share what no unit changes across the units, and build no text
  keys, closures or lists in inner loops (`pulp_wars-kali.8`). A cache keyed on
  the view, the context or a list of the view cannot go stale, since a changed
  view is a new object; every other key needs a test.
- **The slowest turns are their own case.** They belong to seats of 40 to 120
  units, and the mean and the p95 hardly show them. Profile such a turn alone.
- **Import lists and reader lists are pinned.** A new module under `src/ai` or
  `src/engine`, and a new function that reads units or factions, fails unit
  tests until its row is added: put a helper in a module already imported.
- **A plan must recognise itself.** It is searched again on every decision, so
  a step made has to leave the rest of it the cheapest choice (a unit that has
  moved costs less than one that has not), or the turn ends half done.
- **A projected Move is not the Move.** `projectPublicUnitForPolicyV7` leaves
  out the half power of a heat ray after a Move, and the splash of an earlier
  hit; compare a plan's preview with what the engine then does
  (`pulp_wars-kali.6`).
- **Easy and missions stay as they are.** New army rules apply to a Normal
  army seat outside missions with the aggression rules on
  (`armyAggressionForV7(context).enabled`).
- **Offered means accepted.** A command on offer that the engine refuses is
  a bug of the query or the reducer (an `INVALID_STATE` is a result that
  breaks a state invariant): fix it there, never with a policy exception.
  Until then the seat drops the command for the turn and takes its next
  choice, at worst End Turn (`pulp_wars-h8v2`). In the browser the refusal is
  in the debug bundle (`aiRefusals`), in the headless runner in `errors`
  (`COMMAND_REJECTED:`), in the bench as `REFUSED` with a count for each arm;
  `AI_BENCH_DUMP=<folder>` saves each refused position. Only a refused End
  Turn stops the match (`ERROR`).
- **Tests.** Unit tests are hand-built positions; a test that plays a match
  goes in a `*.sim.test.ts` file. Adding a function that reads units needs an
  entry in `tests/fixtures/v7-unit-reader-classes.ts`.

## How to find out what is wrong

1. **Replay before you theorise.** An exported debug bundle holds the setup
   and every accepted command; apply them again with `applyCommandV7`.
   Bundles are private: never commit one, nor a fixture made from it.
2. **Ask the policy.** At the start of a seat's turn, `inspectNormalArmyV7`
   (modes, positions, research), `inspectNormalTacticalFactsV7` (campaign
   jobs and targets) and `inspectNormalNavalPlanV7` say what it wants. Print
   them beside the commands it gave.
3. **For an idle unit, ask why each Move was refused.** Copy `src/`, tag
   every `return false` of `isPolicyCandidate` and every
   `{ priority: -1 }` with its line, and list the unit's ready commands.
   A priority of -1 with no tag is "no progress toward its job".
4. **Follow the Coins.** Add up what a seat spends a turn (units, growth,
   technology) and what else was on offer when it spent it. The largest gain
   of `pulp_wars-miwj` came from that table, not from the front, and so did
   those of `pulp_wars-e7wu`. The `ffa` bench prints it.
5. **Search for the best line on the true state** (which besiegers could be
   killed, how many kills a Knight had ready) and compare it with what the
   seat did. That finds faults which no refused Move shows.
6. **Play the turn again before you write the rule.** Take a position where it
   went wrong, change the one thing the rule would change, and play on for a
   round or two. It is an upper bound for hours less work: it showed that a
   swap of garrisons at the end of the turn was worth nothing, and that a
   better unit trained was worth half the cities (`pulp_wars-kali.10`). Count
   every position the rule would act on, not only those that ended badly:
   chosen by the outcome, every change looks good.
7. **Check an estimate against what then happens** before a rule leans on it:
   of the centers where the visible enemies can deal the garrison its HP in
   one turn, a quarter to a half fell, of the others 1 to 8%.
8. **Count net Coins, not income.** A purchase that pays later leaves the seat
   short now, and ordinary seats are attacked from round 10 on. Add up the extra
   income and the extra Coins spent for it, round by round: a Market rule
   raised income in round 16 by a quarter, left the seat ten Coins short in
   round 14 and even in round 19, and the score did not move measurably, while 3 free
   Coins a turn were worth 14 points of score share (`pulp_wars-kali.13`).
9. **Give it away first.** Before a rule for more of something (Coins, sight,
   units), hand it to the tested seats for nothing in a copy of the bench. What
   that wins is the most any rule can win, and the scale for its size: seeing
   the land within 4 tiles of the own cities gave +4.9 +-2.8 points with a
   third of the income that Markets brought.
10. **Ask why not, once for every case and round.** For each thing a seat should
    have taken, write down one cause a turn (never seen, seen and nobody sent,
    sent, guarded, no way) and what the nearest unit did instead. It turned
    "send more scouts" into "the scouts are there and look at the wrong tiles"
    (`pulp_wars-r7sq`).
11. **Ask what a visible loss is worth, and what takes its place.** A third of
    the broken Dinosaur Eggs could be saved, which is 1.7 of 370 Coins a match, and only by
    not laying Eggs of which three in four would have hatched. Compare the loss with
    everything the seat spends, and ask what the freed Coins buy, before
    building a rule against it (`pulp_wars-uw06`).
12. **A gift shows the most a thing is worth, not that it is worth its price.**
    Free Walls at the endangered centers were the largest number of all options for
    `pulp_wars-kali.14` (+0.38 +-0.14 cities), yet Walls at their price, the Scouts not
    taken, cost 3 to 4 points of share. For a choice between two things, take the other one
    wherever the seat chose, play on for 8 rounds and compare with the match as it was: 22
    matches put Scouts over Walls at 4 standard errors.
13. **Ask where the loss goes.** Two of three cities the tested seats lose go to
    another tested seat, so a better defence for all moves their common share little.
14. **Split a null by the board before you drop it.** "The Boom at level 4" was
    worth -0.2 +-1.3 points in ffa: +3 on land, -4 where the sea lies between.
    A map is no rule, so ask what makes it differ (a giant walks and does not
    swim), write that as a question to the board, and prove it on fresh seeds: a
    split found afterwards is a guess (`pulp_wars-kali.20`: +1.4 +-0.7).
15. **Ask what the Coins are taken from.** Growth technology at its price won nothing when
    it was bought before units, and nothing when the seat saved for it. In place of another
    technology, for Coins that research would have had, it was worth 2 to 3 points of
    share in ffa (`pulp_wars-kali.22`). Before dropping an idea for its price, try it as a swap
    within the same purse. And look at what the score does not show: the first version won 3 points
    and took their own units from a quarter of the faction seats.
16. **Take the prize apart.** Showing every foreign city was worth +4.5 +-2.1 points in ffa, but about half of
    that is what the Explorer achievement alone gives (half the board seen: 40 points and a Monument).
    And look whether the gift cures the symptom: the idle units stayed idle with every city known, so not
    knowing where to go was not what held them (`pulp_wars-kali.24`).
17. **An unused unit is not a lost one.** Two units a turn stand unused after round 20, a third to two thirds
    of them queued behind their own army. Put beside the nearest enemy city for nothing they took half a city more a
    match in ffa, and the score did not move. Before curing a visible idleness, hand out the cure and look at
    the score, not at the idleness (`pulp_wars-kali.29`). And check your own measure: many Moves "away from the target" were marches on another one.
18. **Ask who has the fault, and when.** The Coins that Brutal seats pile up are real (60 a turn from round 36 on), but
    they lie with one seat in five, late, and most of those seats end first or second. Every Coin above 15 turned into the best unit
    for nothing was worth 1.4 +-0.7 points (`pulp_wars-kali.26`). And do not read a run while it is going: the
    gift that stood at +7.9 +-3.4 after 15 pairs was -1.2 +-1.9 on the next 27.
19. **A rule that acts late has a small error.** The policy plays on as before until its first Hire, so 400 pairs of
    `rich` measured +1.36 +-0.25 points where a rule of the opening has +-1. For such a rule a gain of one point
    can be decided; ask what else shares that shape (`pulp_wars-kali.32`).
20. **A faction's loss may be its neighbour's gain.** Shares add up to 100. Before mending a faction that lost, play the
    changed matches again with the rule on its seat alone: the Ice Folk's -0.40 +-0.16 became 0.00 +-0.03 (`pulp_wars-kali.32`).
21. **Work out what a rule can be worth before you measure it.** Gifts gave the scale: a Coin more to spend by round 30 is worth 0.09 to 0.16
    points of share, whatever it comes from. A rule that moves 6 Coins is worth less than a point, and 400 pairs of ffa have an
    error of 0.6. Markets before units stood at +2.0 +-0.7 on 144 tuning matches, twice what its Coins could explain, and at
    -0.6 +-0.6 on fresh seeds (`pulp_wars-kali.35`). A gain larger than its cause is chance, or another cause.
22. **Look for errors in a gift before you look at its score.** A gift that made the state invalid stopped every match in round 10 and
    read +26 points (`pulp_wars-kali.35`). Count errors and refused commands of every arm first.
23. **Ask when it was lost, not only where.** The cities that fall to the strong seat are in its sight for eight turns or more, and when they fall its army is four to
    five times the seat's: nothing done at the gates is large enough. Units given for nothing at such cities earned 0.10 to 0.16 points a Coin, the price of any Coin
    (point 21), so moving Coins there from growth won nothing in four forms (`pulp_wars-kali.36`). Losing none of them in rounds 10 to 26 would be worth 5 to 8 points: a defence rule has to save a third to win 2. If a gift pays only what its Coins would pay elsewhere, a swap cannot win.
24. **Put the policy into a winner's seat.** The bench's strong seat is this AI; a person's game shows what no seat of the bench does. Same start, same rivals, the policy in the
    person's place, 8 runs: the table of Coins by source showed in minutes that the player took the Stockpile 14 times of 14 and the policy 1 of 8 (`pulp_wars-kali.37`). Then take the
    person's state over at several rounds, and play each turn once with the person's purchases and once with their fights, to see when the lead arises and from what.
25. **Take off what the choice gives up, before the run.** The Stockpile for the Militia made a seat spend 20 Coins more by round 30, but cost it seven free units worth 14: 6 net, worth a point at most.
    The tuning run said +5.0 +-2.1 on 18 pairs, the confirming run +1.8 +-1.2 on 150 (`pulp_wars-kali.37`). A score far above what its cause can pay is luck.
26. **Single turns show what is missing, whole matches what it is worth.** 98 positions, seven turns each, three runs on: the error stayed at 0.25 to 0.35 points a turn,
    with 28 to 39 such turns a match. Forcing the same turn in every round of 40 whole matches cost less and said more (`pulp_wars-kali.38`).
27. **Run the unit tests before the confirming run.** A search placed above the old rules won its confirming run and broke 26 behaviours that earlier passes had pinned, so it
    could not go in (`pulp_wars-kali.38`). The pins say in a minute whether a rule respects the factions' order of things.
28. **Count on positions what a restriction leaves.** Made to obey the old rules, the same search kept +19 of +107 Coins on 255 turns, counted in a minute a form. That
    said beforehand that some 100 pairs would show nothing, and they did (+0.2 +-1.2, `pulp_wars-kali.40`). Add the rules one at a time and look which of them takes the gain.
    (That count saw three factions on one map; see point 30.)
29. **Play a surprising win again before you build on it.** The first search gained +6.3 +-2.9 points on 50 pairs; the same code on 144 fresh pairs gained +5.3 +-1.2
    (`pulp_wars-kali.41`), but in the user's setup +8.4 +-4.3 became +0.2 +-2.8. Only what held twice is a finding. Look at the factions too: Martians carry 60% of it, in both runs the most.
30. **Check whom a counter counts.** `count.ts` made each match as the first of a list of one, and the bench turns factions and maps by the place in the list: every count was of Undead, Goblins and
    Martians on Dry Land. Ask for one list and take its matches, and print factions and maps before reading a number (`pulp_wars-kali.41`).
31. **Take a habit out of the winner as well as putting it into the loser.** Behind switches, one waived at a time and one restored at a time: "purchases before hits" looked worth +39 Coins waived alone and
    costs nothing restored alone. Run the pins the same way, once a switch: they say what each habit protects. Refusals and the order of an assault are 75% of the search's extra damage (`pulp_wars-kali.41`).
32. **A count on turn starts is a sieve, not a forecast.** Two forms of the search dealt the same on 555 turn starts (+140 and +151 Coins), but over whole matches, on other seeds, one dealt 9 Coins more than the old policy and the
    other 28 (`pulp_wars-kali.42`). Use the count to throw forms out; only matches say what is left. And read a faction's large number twice: the Martians' +9.7 became +3.4 on the next seeds, with the Dwarfs in front.
33. **A red pin is a question.** Of 35 pins that the search broke eleven showed faults of the search (a won city not stepped onto, a unit thrown away, a Whirl among friends) and went green when those were mended.
    The other 24 asked whether the old habit was worth keeping: answer with the units dead and the HP left at the end of the turn before you rewrite one (`pulp_wars-kali.42`).
34. **Then a small hand-built test**, then the bench.

## The bench

```text
npm run ai:bench -- --help
npm run ai:bench -- --scenario coop --matches 72
npm run ai:bench -- --scenario ffa --matches 150 --seed 4000 --all-factions
npm run ai:bench -- --scenario rich --matches 300
npm run ai:bench -- --scenario saved --save bundle.json --from-rounds 6,9,12
npm run ai:bench -- --scenario ffa --tested ORIGINAL --matches 120
npm run ai:bench -- --scenario ffa --strong candidate --strong-faction ORIGINAL
npm run ai:bench -- --scenario think --baseline 1c318052
```

It plays every match twice on the same seed, once with the working tree's
policy and once with a frozen one (`--baseline`, `origin/main` unless named),
and prints the paired differences with their standard error, per map too.
The engine is the working tree's for both; so it compares policies, not rules.
But a policy brings the rules of its own revision to its reading of the board: across
a rules change make the old side a graft, a copy of today's tree with the old
`src/ai` and the few edits that compile, prove it against the old tree, and
give its folder as `--baseline` (`pulp_wars-kali.34`).

| Scenario | What it plays                                                        | The question                       |
| -------- | -------------------------------------------------------------------- | ---------------------------------- |
| `coop`   | 3 allied tested seats against one strong seat (all factions, 4 maps) | do allies overrun a lone player?   |
| `ffa`    | 3 tested seats against one with a head start (iterations 2 to 5)     | do they hold against a foothold?   |
| `rich`   | `ffa`, all factions, on Brutal with its head start, 45 rounds        | what do seats do with many Coins?  |
| `saved`  | a saved game from given rounds; the player's seat plays the baseline | does this game go differently now? |
| `h2h`    | tested and frozen seats in one match, seats swapped                  | is it stronger on even terms?      |
| `think`  | tested policy on every seat, few matches at a time                   | is it fast enough?                 |

- `ffa` plays Humans, Undead, Goblins, Martians and Dinosaurs unless
  `--all-factions` is given; then all nine take turns in every seat.
- `--tested FACTION` (`ffa`, `h2h`) tests one seat of that faction: use it when
  a change touches one faction, which `--all-factions` sees in every third
  match only. In `h2h` a seat of the same faction plays the baseline; every
  seed is played twice with the two seats swapped, and the seed is the unit of
  the error.
- **Simulations need the user's word** (CLAUDE.md). The bench is in no gate.
- **Give the strong seat enough** (`--head-start round:Coins:Coins-a-turn`)
  that the baseline wins a third to a half of its matches; the defaults do.
  A saved game with no head start (`1:0:0`) is won every time. In `rich` the Brutal head start is
  the AIs' alone, so the strong seat ends first in 13% of the matches: read that scenario for how rich seats play.
- **Compare variants on single turns** (`pulp_wars-kali.10`): from each turn of
  one trajectory play the same turn with every variant, then two rounds on
  with the old policy, and add up cities, sieges and unit value. Thirty matches
  showed the stand at 4 standard errors where 90 whole matches showed nothing,
  since whole matches drift apart after the first difference. It sees two rounds only, so
  the decision still belongs to whole matches on fresh seeds.
- **Do not play on until it passes.** A look at the numbers and a longer run
  is a second chance for luck: write the extension and a stricter bar (2.2)
  down first, analyse all pairs together, and stop there.
- **The strong seat is the frozen AI**, with its faults. `--strong candidate`
  (`ffa`, `coop`) lets it play the working tree's policy in both arms: use it
  when the tested seats' defence is the question and the baseline attacks worse
  than the candidate. A baseline from `pulp_wars-kali.4` on rides by itself.
  Only a Human, Goblin or Dinosaur strong seat has riders:
  `--strong-faction ORIGINAL` gives it to Humans in every match.
- **Trust 2 standard errors.** 72 matches resolve about 4 points of score
  share, 150 about 2.5. Most ideas are worth less than that; say so.
- `idle turns` and `units in contact` (rounds 6 to 20) show whether the army
  arrives even when the winner does not change.
- **Income and city levels at rounds 12, 16 and 20** are far less noisy than
  the winner: 100 matches resolve a quarter of a Coin a turn. "Coins a turn"
  shows what the tested seats bought by rounds. `--rows FILE` writes the
  candidate's matches, one JSON line each, for counts of your own.
- **Judge a rule for the opening by the opening.** Cities in rounds 8 and 12 and
  score share in round 16 need matches of 16 rounds, a tenth of the price of 40:
  900 of them put `pulp_wars-r7sq` at 3 to 9 standard errors, where the final
  share of 450 whole matches (+2.1 +-1.1) alone would have proved nothing. Name
  those measures before the run, and still ask the final share not to fall.
- **Confirm on fresh seeds.** Seeds you tuned on flatter the rule you kept:
  in `pulp_wars-lklq` nearly the same rules went from +13.9 +-5.4 to 0.0
  +-5.2 on Lakes and from +6.9 +-4.6 to -11.1 +-5.1 on Continents. If the fresh run makes you pick another rule, that rule needs
  new seeds of its own.
- Baseline rows are cached in `node_modules/.cache/ai-bench`; `--fresh`
  replays them. For `think`, let nothing else run.

## Tried and dropped

Do not try these again without a new reason. ("Growth under a near threat"
of iteration 5 had one in `e7wu`: whole city levels, not single purchases.) Sections of NORMAL_AI.md.

| Idea                                                                            | What happened                                                   | Iteration |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------- | --------- |
| Dearer units by production value; fill every slot before research               | nothing changed                                                 | 1         |
| Heavy units' technology first                                                   | better on 4 seats, worse on 6; nothing overall                  | 1         |
| Waves of three before a dominant march                                          | nothing changed                                                 | 1         |
| Retake lost cities; no piecemeal hits; garrison kills that step aside           | within noise, all leaning worse                                 | 3         |
| Gang up on the leader; weigh others' units against it; peace behind it          | seats died sooner                                               | 4         |
| Threatened cities train attackers                                               | the city fell sooner                                            | 4         |
| Step off the center to train under threat; growth under a near threat           | within noise                                                    | 5         |
| Research deferral with a time limit                                             | lost the gain of the unlimited one                              | 5         |
| A capturer keeps its Move for the center this turn's hits will empty            | nothing changed                                                 | `b0ax`    |
| A crushing unit goes for a city 3 steps nearer than the common one              | no better                                                       | `3s1c`    |
| Crush at a weight of 2:1 instead of 3:1                                         | nothing changed                                                 | `3s1c`    |
| Under a crush, villages 2 or 3 times nearer than the city come first            | no better than marching on                                      | `3s1c`    |
| Costlier trades against a crushed seat                                          | nothing changed                                                 | `3s1c`    |
| Army production and research on for a seat that must cross water                | no better than the landfall alone, twice                        | `miwj`    |
| Sail toward the dark while no hostile city is known                             | known half a round sooner; no more wins                         | `lklq`    |
| Transports go in together, round the guarded shore                              | busier, 78% more sunk; worse on fresh seeds                     | `lklq`    |
| Fewer escorts and no unit slot held for ships                                   | more transports sunk, no more landings                          | `lklq`    |
| Arms first for a seat that crosses water                                        | no better than without                                          | `lklq`    |
| The Fjords coast war when an allied seat can walk to the enemy (Lakes)          | +13.9 on tuning seeds, 0.0 on fresh ones                        | `lklq`    |
| Growth before the army's technology, but none for idle land                     | income, no score over levels alone; kept with it                | `e7wu`    |
| Army technology due by the round (one more every 4), Coins kept for it          | +0.1 +-5.2 score share, fewer alive (11 matches)                | `kali.3`  |
| Army technology due once 80% of the unit slots are full                         | -6.3 +-3.2 score share (11 matches)                             | `kali.3`  |
| Keep Coins for a dear unit once 75% of the slots are full                       | nothing changed                                                 | `kali.3`  |
| Marksmanship first for four more factions, a larger share of ranged             | no better than without                                          | `kali.3`  |
| Rich seats keep the research clock for every technology                         | no better than one clock rule for all                           | `kali.3`  |
| A dug-in Dwarf walks to its village or target                                   | -1.4 +-1.2 score share of the Dwarfs (48)                       | `kali.1`  |
| Only the order of the hunts: the besieger on an own center first                | a quarter fewer left; +0.7 +-1.3 score share                    | `kali.1`  |
| Spacing by the whole crowd against a visible unit with Overrun                  | +0.3 +-0.4 share against a seat that rides                      | `kali.1`  |
| A ride from three kills, or from a single one, instead of two                   | no difference beyond noise                                      | `kali.4`  |
| The rider's technology next while a crowd stands at the front (5 turns' income) | -1.4 +-1.5 score share (24); rich seat +5.2 +-2.5               | `kali.9`  |
| ... only when Coins and two turns' income pay the whole way                     | -0.1 +-0.4 score share (240), growth down; rich seat +6.1 +-2.7 | `kali.9`  |
| At the end of the turn, swap a weak garrison for a tougher unit nearby          | possible 0.12 times a match, saved no city                      | `kali.10` |
| The same swap at the start of the turn                                          | the center held, the unit was missed where it came from         | `kali.10` |
| Administration as soon as Markets repay it in 8 turns, Markets before units     | income +2.5 in round 16; +1.5 +-2.2 score share (108)           | `kali.13` |
| ... and no Market while an enemy is at an empty center, Stockpile for Militia   | income +3.1; +1.7 +-2.3 score share (108)                       | `kali.13` |
| ... Markets after city levels, or after the units                               | less income, -0.4 and -0.7 +-1.1 score share in round 30        | `kali.13` |
| The Stockpile where its Coins buy the Militia at once                           | income +0.2 +-0.3, nothing else changed                         | `kali.13` |
| A scout plans its way to unseen villages 4 to 7 turns ahead                     | finds fewer than one that plans 2: what it sees changes it      | `r7sq`    |
| Villages seen are given out before the first scout goes, with no other change   | cities in round 12 unchanged                                    | `r7sq`    |
| Training before research in rounds 1 to 5, to have more scouts                  | unit slots are the limit, not Coins; nothing changed            | `r7sq`    |
| Two more scouts for villages while at war                                       | no gain; a front next door lost its wave                        | `r7sq`    |
| No Dinosaur Egg where the visible enemies could deal it three times its HP      | broken Eggs 5.8% to 3.9%; -0.1 +-0.3 score share (288)          | `uw06`    |
| No Egg where a Knight can ride through, or where the hits reach its HP once     | -6 +-3 and -6 +-6 units and Coins a match: most Eggs hatch      | `uw06`    |
| The only Egg the Coins pay for goes to a city whose nest nobody reaches         | share of broken Eggs unchanged                                  | `uw06`    |
| An Ankylosaurus walks to every Dinosaur center, threatened or not               | no better than only to the threatened ones                      | `kali.15` |
| The one or two attackers that make the difference at a center die first         | sieges -0.2 +-0.2, cities -0.27 +-0.10 two rounds on (26)       | `kali.14` |
| A unit on a routine Move or idle blocks the way to an endangered center         | cities +0.12 +-0.04 two rounds on, units -1.7 +-0.9 Coins (100) | `kali.14` |
| No unit trained into a center that would still fall                             | cities -1.5 +-0.5 two rounds on (26)                            | `kali.14` |
| Walls instead of Scouts at level 3, always or with an enemy within 6 tiles      | -3.8 +-2.2 and -3.7 +-1.6 score share (90)                      | `kali.14` |
| A larger home guard (3 or 4 tiles, up to 3 times the strength, 5 to 8 units)    | nothing changed                                                 | `kali.14` |
| Hits the policy refuses, made at the end of the turn after all                  | units -5.1 +-2.2 Coins two rounds on (13)                       | `kali.14` |
| Growth of level 2 cities before all else in the opening, for the Scouts         | -2.3 +-1.7 score share six rounds on (60)                       | `kali.14` |
| The Boom at level 4 always, also behind the water                               | ffa share -0.2 +-1.3 (120) and -2.1 +-2.4 (45); kept on foot    | `kali.14` |
| ... only in the seat's first two cities of level 4 or more                      | user's setup as always (72); ffa -2.9 +-2.3 (45)                | `kali.20` |
| ... only while not ahead in score, or only in a city under no threat            | +1.0 +-2.5 and +3.0 +-2.4 (36), always +3.2 +-2.6               | `kali.20` |
| The giant at level 5 and later always, never the Treasury                       | -0.3 +-0.6 score share (45)                                     | `kali.20` |
| Giants march instead of standing, are never sent back, never on a center        | under 4 turns a match change; nothing measurable (5)            | `kali.20` |
| The best growth technology at once, before the units                            | -5.1 to +0.5 +-4.5 score share (13), free it was worth +18      | `kali.22` |
| ... in place of another technology, the seat saving for a dearer one            | -2.9 +-2.7 and +0.4 +-2.2 (27), 0.6 units fewer in round 16     | `kali.22` |
| Planning alone, before or in place of what the seat buys                        | -2.2 +-3.4 (13) and -2.4 +-3.0 (20)                             | `kali.22` |
| Lookouts at war, also under a crush or with a center in danger                  | ffa -0.6 +-1.0 (73), big boards -1.6 +-2.1; no more map known   | `kali.24` |
| One or two scouts get their goal before the army does                           | ffa -0.9 +-1.5 (45), big boards -3.2 +-2.7 (24)                 | `kali.24` |
| ... that enter the enemies' reach and do not stop to fight                      | ffa -1.4 +-1.5 (45), user's setup -1.4 +-3.3 (27)               | `kali.24` |
| An unused unit takes the safe Move that shows the most, at the end of the turn  | ffa +0.2 +-0.9 (40) and -1.4 +-1.1 (45); map known -1% to +1%   | `kali.24` |
| Queued units go round their friends without an ally too (rule of `miwj`)        | ffa -0.9 +-0.8 (126), user's setup -0.1 +-1.4 (81)              | `kali.29` |
| Free hops for queued or refused units, and onto empty enemy centers             | gifts, none at 2 standard errors in ffa or user's setup         | `kali.29` |
| Rich seats: Coins above 15 become the best units, for nothing                   | gift, +1.39 +-0.70 share (72): 1.98 errors, so no rule          | `kali.26` |
| ... a unit just trained becomes the best the Coins left can pay                 | gift, -1.2 +-1.9 (27) and +1.0 +-1.5 (72)                       | `kali.26` |
| ... Hire at a Market from Coins that nothing else needs                         | +0.95 +-0.70 (72); kept in a better form by `kali.32`           | `kali.26` |
| ... and train by the worth of the slot when Coins are over                      | -0.4 +-2.1 and +2.0 +-1.6 (27)                                  | `kali.26` |
| ... Hire what the army's composition asks for, not the dearest unit             | -0.14 +-0.60 (54), by price +0.6 to +0.7 +-0.4 on the same      | `kali.32` |
| ... the Cult hires an Initiate first, or never hires                            | no better (+1.6 against +1.5), and worse (+0.6), +-0.5 (63)     | `kali.32` |
| Administration for its Markets in place of the technology the seat would buy    | -0.4 +-0.9 share in round 30 (72), with Markets first -0.5      | `kali.35` |
| ... also in place of growth technology, or bought before the units              | income +2.2 to +2.4 in round 20; share -0.8 and +0.2 +-1.2 (72) | `kali.35` |
| ... only where it is repaid in 5 turns                                          | +2.1 +-1.1 (72), and +0.4 +-1.9 in the user's setup (54)        | `kali.35` |
| Markets before units for a seat that already owns Administration                | +2.0 +-0.7 on tuning seeds, -0.6 +-0.6 on fresh ones (400)      | `kali.35` |
| Tested seats at peace with each other in rounds 10 to 26                        | gift, +0.3 +-1.8 (36) and -0.8 +-2.9 (27): no gain in share     | `kali.36` |
| No growth or research with a city outweighed and a unit on offer                | +1.9 +-3.7 share (12), user's setup -5.9 +-3.8 (9)              | `kali.36` |
| An outweighed city's garrison steps aside so that it can train, before levels   | -2.8 +-1.7 share (36), user's setup -4.7 +-3.3 (27)             | `kali.36` |
| ... after the city levels and the kills                                         | +0.2 +-1.2 share (36), user's setup -6.6 +-2.7 (27)             | `kali.36` |
| The Stockpile at level 2 always, never the Militia (rich: -4.4 +-2.5)           | +5.0 +-2.1 in tuning (18), +1.8 +-1.2 on fresh ones (150)       | `kali.37` |
| No research in rounds 2 to 5, the Coins kept for the first cities' levels       | ffa -1.3 +-1.2 (24), user's setup -0.5 +-2.0 (20), in round 16  | `kali.37` |
| A hurt unit rests instead of walking, good hits left over are made at the end   | with the two above and the rewards no better than the rewards   | `kali.37` |
| Scouts at level 3 for a threatened city too, beside the Stockpile at level 2    | ffa +4.8 +-1.9 (18), the Stockpile alone +5.0 +-2.1             | `kali.37` |
| The Stockpile only once the seat owns two cities, the first Militia as before   | ffa +2.3 +-2.0 (18), always +5.0 +-2.1                          | `kali.37` |
| All good hits of units in the field first, or of all units, then the policy     | -0.4 +-0.3 share of tested seats a turn, six rounds on (98)     | `kali.38` |
| Units on own centers that nobody can reach in two turns make their good hits    | +0.3 +-0.1 a turn; forced: -1.4 +-1.4 (27), +1.5 +-1.8 (16)     | `kali.38` |
| ... or walk to the enemy at the end of the turn                                 | -0.1 +-0.2 a turn (98)                                          | `kali.38` |
| A hostile center's capture prepared in one turn, whatever it costs              | -0.3 +-0.2 a turn (98)                                          | `kali.38` |
| Two whole turns played out, the search's taken if it deals a Coin more          | forced: +0.6 +-1.5 (24), user's setup +1.6 +-2.0 (16)           | `kali.38` |
| All hits of a turn searched at once, before everything else (held back)         | ffa +6.3 +-2.9 (50), but 26 pinned behaviours broken            | `kali.38` |
| ... the same again on fresh seeds: confirmed in ffa, **not dropped**            | ffa +5.3 +-1.2 (144), user's setup +0.2 +-2.8 (48); 138 pins    | `kali.41` |
| ... after everything the policy does before a hit, and by its rules             | ffa +0.2 +-1.2 (96), user's setup -1.8 +-2.8 (48)               | `kali.40` |
| ... with six old habits dropped and the rest kept, as plain code (form B)       | ffa +2.2 +-1.3 (144), user's setup +1.7 +-1.9 (108)             | `kali.42` |
