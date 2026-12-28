# 0066: Skills that cannot be learned together

Status: accepted
Date: 2026-12-26
Decided by: project owner, in chat on 2026-12-26 (the two facts in Context, and
points 2, 5 and 6 except where they say "agent"); the agent proposed the rest, and
the owner accepted the whole record the same day

## Context

Some skills exclude each other: the player learns one of them. The owner named
the first two kinds on 2026-12-26; the game's files (client 3554) have four:

| Kind | Classes | Choices | Where the files say it |
|---|---|---|---|
| Rabam skills | all 32 | 3 for each class, of 2 skills (Ninja: Moon Dive or Oni Shadow, Illusion of Restraint or Decapitation, Ghost Slash or Ghost Claw) | the table `skillfusionslotlist.bss`. Our data does not keep it |
| Prime skills | Wizard and Witch Succession | 11 for each, of 2 skills | the tooltips; `not_with` in `game-skills.json` ([research-data-files.md](../research-data-files.md)) |
| Sacramentum or Purgatum | Seraph | 1, of 2 skills | the tooltips; `not_with`. They have no time, and change other skills |
| "Core:" skills, for Awakening and Ascension | 28: all but Shai, Wukong, Deadeye and Seraph | 1 for each class, of 4 (Wizard, Witch), 5 (Agent, Scholar, Woosa) or 6 skills | the tooltips. `not_with` has some of them for 8 classes. A core only adds a protection or crowd control to one skill, so it changes no damage |

No other skill of the 32 classes has a tooltip that names one it excludes, but for
those a later version replaces.

The app reads none of this, so it makes combos nobody can play. Of its best
combos of 10 s for the 58 classes and specs, 10 hold both Rabam skills of a
choice, and those of Wizard and Witch Succession hold both skills of two Prime
choices (`computed`, `scripts/research/combo_compare.mjs generate`).

## Decision

1. **The rule.** A combo holds at most one skill of a choice, from start to end,
   a loop too. A choice is read from the data and the code names no class.
2. **Two or more.** A choice can have any number of skills. `game-skills.json`
   gets a list `choices`, each with its kind and its skills (number and name), in
   place of `not_with`. A skill of a choice can be a passive, which no combo uses:
   Agent's Piercing Round and Explosive Round, Dosa's Loop: Wind Shear and Loop:
   Airy Piercer (agent: the shape).
3. **Generator and suggestions** never add a skill when another one of its choice
   is already in the combo, whether the user or the search put it there. The
   same for each skill of a suggested string or sequence.
4. **A combo made by hand** can still hold several. Checks has a row "Problem:
   skills" for each such choice: "Ghost Slash and Ghost Claw cannot be learned
   together. Use only one of them." Nothing is removed, no skill turns grey, the
   figures stay and the combo can be saved. Given to the generator, its steps do
   not change ([decision 0064](0064-suggestions-and-the-combo-generator.md),
   point 2), so the result has them too, and Checks says so.
5. **Picking a skill.** The excluded skills section of the generator shows the
   choices of the class and spec: the Rabam skills, and more where the class has
   more. Picking is not required.

   | The user | Excluded list |
   |---|---|
   | picks a skill | the other skills of that choice are added, and cannot be taken out while it is picked. That is all it does |
   | picks another one, or none | what the pick added goes; each skill is again as the user had it before |
   | has not picked | the skills of the choice are added and taken out as any other |

   - The list is the one the suggestions use too (decision 0064, point 5), so a
     pick counts there as well (agent).
   - Every class shows its 3 Rabam choices, also when their skills are passives
     that change other skills, as for Agent and Dosa (owner). The app counts
     neither of those passives today, so picking one changes no figure until the
     class mechanics are built
     ([decision 0065](0065-class-mechanics-in-a-combo.md)). What a pick says is
     kept for that.
   - Any other choice is shown when it can change the damage (agent): the Prime
     skills of Wizard and Witch Succession, and Seraph's. The cores are not shown.
   - Picks are kept in the browser for each class and spec, with the excluded
     skills (agent).
6. **No pick: the generator looks for the best one**, within the 20 s planned for
   it. It does not search every combination (agent). It makes:
   1. one search in which a combo that uses a skill loses the others of its choice;
   2. a light search for each skill of an open choice that the best combo does not
      use, with the others of its choice left out, to rank them;
   3. a full search for the best 4 of those, and one with the picks of step 1 fixed;
   4. when several helped, one full search with them together.

   Steps 2 and 3 run on the workers the app has, at most 4. The suggestions keep to
   step 1: they must answer within 0.5 s.
7. **No default picks for now** (agent). The owner allowed them, from what the
   community uses, if the search was too slow. It stays under 20 s (below), and a
   default could hide the better skill. To be looked at again if it does not.

## Measured

`computed` on 2026-12-26 with a throwaway copy of the search, "Most damage", on 4
workers of a computer with 24 cores. A computer with fewer gives the same combos,
later. "Today" can hold skills that exclude each other.

| Class and spec | Combo | Today, `%/s` | Step 1 | All steps | Time of all steps | Searches |
|---|---|---|---|---|---|---|
| Wizard Succession | 10 s | 81456 | 78415 | 80813 (+3.1%) | 7 s | 21 |
| Wizard Succession | 30 s | - | 76071 | 77022 (+1.3%) | 17 s | 21 |
| Witch Succession | 10 s | 121699 | 115939 | 117243 (+1.1%) | 8 s | 24 |
| Witch Succession | 30 s | - | 118155 | 119042 (+0.8%) | 18 s | 22 |
| Sorceress Succession | 10 s | 89141 | 86426 | 87802 (+1.6%) | 3 s | 8 |
| Sorceress Awakening | 10 s | 87413 | 84562 | 87712 (+3.7%) | 3 s | 8 |
| Lahn Succession | 10 s | 61674 | 61116 | 61225 (+0.2%) | 5 s | 10 |

- A full search for every skill in step 2 took 28 s for Wizard Succession and 30 s.
- Changing one pick at a time until nothing got better found 80887 for Wizard and
  118069 for Witch Succession (10 s): the steps miss up to 0.7% of that.

**Does it pick the right skill?** Values were changed on purpose, and the result
compared with a search made with each skill picked.

| Test | Step 1 alone | All steps |
|---|---|---|
| One skill of a choice 3 times as strong and the other half, each way round, for the 20 choices of 4 classes and specs, 10 s | never took the wrong one, 40 of 40; in 3 for Wizard it took neither, 3% under the best | not run |
| A quick skill (cooldown 2 s, 8 frames, 20000%) or a heavy one (cooldown 24 s, 2 s to cast, 4 to 12 times the damage), Ninja Awakening and Lahn Succession, 10 and 30 s | right in 14 of 17: it took the heavy one 3 times where the quick one was better, by 3.9% to 12.8% | right in 17 of 17 |

The step with fixed picks was added after 8 of the 17: it can only find a better
combo. It took away a loss of 6% to 7% in 3 cases that had the right skill.

With the heavy skill at 6 times the damage, Lahn Succession is better with the quick
one (90746 to 86825 `%/s`, used 5 times in 10 s), and Ninja Awakening with the heavy
one (122214 to 110727), as its other skills leave less room for the quick one.

## Alternatives considered

- **Every combination of picks.** 8 searches for most classes, but 4096 for
  Wizard Succession.
- **The second skill of a choice turns grey, or is not available in the lists.**
  Stricter, but its times and damage are right, and the user could not compare
  the two or swap one for the other.
- **The user must pick.** Up to 14 choices before the first combo.

## Consequences

- `game_files_choices.py` writes the choices, and `game-skills.json` is made again
  for every class. Succession Ninja's own
  `skills.json` has one skill of each choice, so its combos are right today. Its
  choices come from its `game-skills.json`, matched by skill number: picking Oni
  Shadow leaves Moon Dive out.
- The generator's tab is not built yet, and its approved screens (147 to 151, 153)
  do not show the choices. They are drawn again and approved before that tab is
  built ([ui-workflow.md](../ui-workflow.md)). The rule, the data, the search and
  the row in Checks do not wait for that.
- Saved combos keep their skills; the builder flags them when they are opened.
- The choice that [decision 0065](0065-class-mechanics-in-a-combo.md), point 7,
  calls a setting of the character, is made here, Agent's rounds too. What those
  rounds do to other skills stays with that work.
- `dps-method.md`, `research-data-files.md` and `app-screens.md` are updated with
  the rule. `saved-data.md`, and `app-screens.md` again, are when the picks of point 5
  are built.
