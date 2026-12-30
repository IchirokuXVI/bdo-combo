# 0092: A skill that another one replaces is not listed

Status: accepted
Date: 2026-12-30
Decided by: project owner, in chat on 2026-12-30; written by the agent

## Context

The app joins the versions of a skill by name and by what each asks for. 105 rows slipped through, 69 in Succession and 36 in Awakening: the Witch had
Absolute: Blizzard beside Prime: Blizzard: Domain. The player does not have such a skill, and it has no data, so no combo can use it. The game's
files say what replaces each ([the list](../../docs/research/game-files/succession-numbers-review.md#4-rows-that-another-skill-replaces)).
Nobody uses the app yet, so the lists can still change without care for saved items.

## Decision

1. A skill that the game's files say another skill replaces in a spec is not listed there. The other one stands for it.
2. The rule is for each class and spec: 3139 Absolute: Blizzard is not in Succession, and stays in Awakening, where it replaces 846.
3. The table says it: `replaced` in `skill-classes.json`, from `left_out` of the game-file data. The app does not work it out from names.
4. A saved combo or layout with an old number is not converted (decision [0036](0036-converters-start-when-the-owner-says.md)). It still opens, and shows the skill's name and icon.

## Alternatives considered

- More entries in `base`: a base has one Prime and one Absolute, and some Primes stand for two older skills.
- `ignored` in `game-skills.json`: the Skills page shows those as skills to avoid.
- Turning the old numbers in saved items into the new ones: no user has any.

## Consequences

- The generator does not change: it never used a skill without data.
- `addon-skills.json` is made again, as add-ons follow the listed skills. Some add-on tiers were known only for a hidden row, so they go with it. The skills that
  replace those rows had no tier before either ([the list](../../docs/research/game-files/succession-numbers.md#still-open)).
- To change with it: [app-screens.md](../app-screens.md) ("Which skills a class and spec has") and [research-data-files.md](../research-data-files.md) (`replaced`).
