# 0089: One number for a skill that has a Succession version

Status: accepted
Date: 2026-12-29
Decided by: project owner, in chat on 2026-12-29; written by the agent

## Context

The game gives many skills a second number for Succession: 2490 Flow: Savage Fang points to 5368 Succession: Flow: Savage Fang. The app lists
5368, but the times and attacks are under 2490, so neither the builder nor the generator can use the skill. 54 usable skills are missing
like this in 21 Succession specs, some for a related reason: the skill table joins skills by name. The lists and the evidence are in
[succession-numbers.md](../../docs/research/game-files/succession-numbers.md).

## Decision

1. **The base number is kept.** A skill whose "Succession: ..." version starts nothing itself is listed, saved and written into a slot by the number the game
   uses: 2490, not 5368. That is the number the game writes into a slot, and the other does not work there (tested on Crescent Slash, 3113 and 5321).
2. **The row says what the game shows**: the tooltip and the damage of the Succession version, under the name of the base. A version the game no longer
   points to (1815, 5324) gives nothing.
3. **An Absolute or a Prime is a version of one skill**, the one it asks for in the game. A skill whose name only ends the same, such as Ultimate:
   Whirlwind Cut, is a skill of its own and is listed. A Prime that is a passive replaces no skill: Wrath of Vedir (2758) and Blooming Stride (2821) are listed.
4. **A class has its own numbers only**: 4962, 4964, 4966 and 4968 for the Witch, 4961, 4963, 4965 and 4967 for the Wizard.
5. **Left out on purpose**: 2378 of the Dark Knight, a passive, stays listed as 4973 with no time. 5736, 5775, 5796 and 5802 of Nova leave her Succession
   data, as their Primes replace them.
6. **A factor of another skill's damage is the Succession version's**: 3259% a hit for 2554, not 4888.5%; the same for 2551 and Mystic's 2684.
7. **Saved items**: an old number is read as the new one, as the codes of Succession Ninja are, with no new version of the format
   ([0036](0036-converters-start-when-the-owner-says.md)). The builder refuses to save a skill with no time, so mostly layouts can hold one.
8. The rule is applied where the table is made, not in the app: the "Succession: ..." number gets the base as its `top`, and `base` holds only the skill
   asked for. It holds for Awakening too, where point 3 brings back 12 skills in 8 specs.

## Alternatives considered

- Keep the "Succession: ..." number and copy the data to it: a slot of the game would get a number that does not work, and every link between skills in the data
  would need a second number.
- Translate in the app when a skill is looked up: every place that reads a number would have to do it, and the two numbers would count as two skills, with
  two cooldowns.
- A list of pairs by hand: it goes out of date with each patch. The game's pointer gives them.

## Consequences

- The best combo of 10 s in a trial: Striker 75,915 to 87,273 %/s, Valkyrie 80,354 to 89,984, Dark Knight 76,275 to 83,181, Witch 86,399 to 91,678.
  Of the 22 specs run, nine gain 0.5% or more, and Hashashin and Kunoichi lose up to 0.5%: the search has more to look through.
- Striker's rises to 95,818 with the attacks of Discharge Energy, and to 91,677 with point 6 as well.
- To change when it is accepted: `skill_classes.py` and `skill-classes.json`, the tooltips of these skills, `game_files_class.py` (points 5 and 6), `savedRecords.ts`
  (point 7), and `docs/research/damage/addon-skills.json` made again, since add-ons follow the listed numbers.
- Specs to change with it: [app-screens.md](../app-screens.md) ("Which skills a class and spec has"), [research-data-files.md](../research-data-files.md)
  (`top`, `base`) and [saved-data.md](../saved-data.md) ("Old formats").
- Three things rest on the files alone and are worth a test in the game: Nova's four, 2348 of the Dark Knight, and the damage of point 6.
