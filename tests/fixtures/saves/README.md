# Saves as players have them

Text that the game itself stored, one folder for all rulesets. The file name
says which ruleset wrote it. `tests/unit/ruleset-steps-v7.test.ts` opens
every one under the current rules.

**Never edit, regenerate or bump the ids in these files.** They stand for the
saves on players' devices, which nobody can edit either, and each carries the
hash of its state.

The `7r157` ones are real matches of a few turns, played by picking among the
offered commands (no AI), so they hold much of what a state can hold:

- `7r157-skirmish-a.json`: a Showcase with Candy, Human, Undead and Dwarf
  seats: Graves, Crumbs, a blood debt, a burrowed unit, Plague, Sugar Rush, a
  unit tended and a unit tossed to this turn.
- `7r157-skirmish-b.json`: a Showcase with Ice Folk, Martian, Dinosaur and
  Goblin seats: ice, Shields, an Egg, an Ice Witch.
- `7r157-mission.json`: the campaign mission `CULT_2` in round 4.

A ruleset that changes the shape of a state may add a save of its own here.
