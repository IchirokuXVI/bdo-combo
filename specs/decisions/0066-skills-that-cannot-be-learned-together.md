# 0066: Skills that cannot be learned together

Status: proposed
Date: 2026-12-26
Decided by: project owner, in chat on 2026-12-26 (the two facts in Context, and
points 2, 5 and 6 except where they say "agent"); the agent proposed the rest

## Context

Some skills exclude each other: the player learns one of them. The owner named
two kinds on 2026-12-26, and the game's files (client 3554) have both:

| Kind | Classes | Choices | Where the files say it |
|---|---|---|---|
| Rabam skills | all 32 | 3 for each class, of 2 skills (Ninja: Moon Dive or Oni Shadow, Illusion of Restraint or Decapitation, Ghost Slash or Ghost Claw) | the table `skillfusionslotlist.bss`. Our data does not keep it |
| Prime skills | Wizard and Witch Succession | 11 for each, of 2 skills | the tooltips; `not_with` in `game-skills.json` ([research-data-files.md](../research-data-files.md)) |

`not_with` also has the Awakening cores (one of 2 to 6 skills) and Seraph's
Sacramentum and Purgatum, which have no time and are in no generated combo.

The app reads none of this, so it makes combos nobody can play. Of its best
combos of 10 s for the 58 classes and specs, 10 hold both Rabam skills of a
choice, and those of Wizard and Witch Succession hold both skills of two Prime
choices (`computed`, `scripts/research/combo_compare.mjs generate`).

## Decision

1. **The rule.** A combo holds at most one skill of a choice, from start to end,
   a loop too. A choice is read from the data and the code names no class.
2. **Two or more.** A choice can have any number of skills. In the data,
   `not_with` of each skill names all the others, the Rabam skills too.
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
   - A choice is shown when at least one of its skills has a time (agent). So the
     cores are not shown, and Dosa and Agent show two Rabam choices: the skills
     of their third are not in our data as skills a combo can use.
   - Picks are kept in the browser for each class and spec, with the excluded
     skills (agent).
6. **No pick: the generator looks for the best one.** It must stay within the 20 s
   planned for it. It does not search every combination (agent):
   - one search in which a combo that uses a skill loses the others of its choice;
   - then, for each choice left open, one more search with the other skill,
     several at the same time, to find what the first one missed.
7. **No default picks for now** (agent). The owner allowed them, from what the
   community uses, if the search was too slow. It is not (below), and a default
   could hide the better skill. To be looked at again if the 20 s are not met.

## Measured

`computed` on 2026-12-26 with a throwaway copy of the search, combos of 10 s,
"Most damage", one search at a time. "All" is every combination of picks; for
Wizard and Witch, one pick changed at a time until nothing got better.

| Class and spec | Choices between two skills the search can use | Today, `%/s` | One search with the rule | Its time (today) | All | Time of all |
|---|---|---|---|---|---|---|
| Wizard Succession | 12 | 81456 | 78415 | 1.3 s (1.6 s) | 80887 (+3.2%) | 25 s, 24 searches |
| Witch Succession | 11 | 121699 | 115939 | 1.3 s (1.5 s) | 118069 (+1.8%) | 24 s, 22 searches |
| Sorceress Succession | 3 | 89141 | 86426 | 1.0 s (1.0 s) | 87802 (+1.6%) | 8 s, 8 searches |
| Sorceress Awakening | 3 | 87413 | 84562 | 1.1 s (1.3 s) | 84831 (+0.3%) | 8 s, 8 searches |
| Lahn Succession | 3 | 61674 | 61116 | 1.4 s (1.5 s) | 61225 (+0.2%) | 10 s, 8 searches |
| Musa Succession | 2 | 89517 | 87255 | 1.1 s (1.1 s) | 87299 (+0.1%) | 4 s, 4 searches |
| Ninja Awakening | 2 | 104461 | 101409 | 1.5 s (1.7 s) | the same | 6 s, 4 searches |
| Kunoichi Succession | 2 | 78188 | 77180 | 1.1 s (1.0 s) | the same | 5 s, 4 searches |
| Ranger Succession | 3 | 73872 | 76154 | 0.9 s (1.0 s) | the same | 8 s, 8 searches |
| Wukong Ascension | 2 | 75348 | 75103 | 2.5 s (2.6 s) | the same | 7 s, 4 searches |

One search for a combo of 30 s takes 3 to 6 s. The second part of point 6 is not
measured yet: what it finds, and its time for 30 s, are checked when it is built.

## Alternatives considered

- **Every combination of picks.** 8 searches for most classes, but 4096 for
  Wizard Succession.
- **The second skill of a choice turns grey, or is not available in the lists.**
  Stricter, but its times and damage are right, and the user could not compare
  the two or swap one for the other.
- **The user must pick.** Up to 14 choices before the first combo.

## Consequences

- The research scripts write the Rabam choices into `not_with`, and
  `game-skills.json` is made again for every class. Succession Ninja's own
  `skills.json` has one skill of each choice, so it needs no change.
- The generator's tab is not built yet, and its approved screens (147 to 151, 153)
  do not show the choices. They are drawn again and approved before that tab is
  built ([ui-workflow.md](../ui-workflow.md)). The rule, the data, the search and
  the row in Checks do not wait for that.
- Saved combos keep their skills; the builder flags them when they are opened.
- The choice that [decision 0065](0065-class-mechanics-in-a-combo.md), point 7,
  calls a setting of the character is made here for skills. Agent's Piercing
  Round and Explosive Round change other skills, so they stay with that work.
- `dps-method.md`, `research-data-files.md`, `saved-data.md` and `app-screens.md`
  are updated when it is built.
