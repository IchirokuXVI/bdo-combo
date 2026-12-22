# Plan 15: Skills in a layout of a class with no research

Written: 2026-12-22, by the agent that ran the rest of the planned work while
the owner was away. This plan is disposable. Durable results go to `specs/`.
Read `AGENTS.md` first, then
[ui-workflow.md](../specs/ui-workflow.md),
[app-screens.md](../specs/app-screens.md) ("Telling slots apart while
editing", "Which skills a class and spec has"),
[saved-data.md](../specs/saved-data.md),
[research-data-files.md](../specs/research-data-files.md) and decisions
[0006](../specs/decisions/0006-max-level-skills.md),
[0020](../specs/decisions/0020-building-a-layout-in-place.md) and
[0027](../specs/decisions/0027-combos-and-layouts-without-skill-data.md).

## Goal

A user of any class can fill the slots of a layout. Today a layout can be
created for a class with no `combos.json`, such as Kunoichi, but the window
that chooses the skill of a slot says "No skills for this class yet.", so the
layout stays empty. Decision 0027, point 1, says a layout can be created,
saved and edited for any class. Plan 13 left this out on purpose
("Choosing skills by number in a layout of such a class").

It was found by comparing `app-screens.md` and the mocks with `src/` on
2026-12-22. The other gaps found then are not built by this plan:

| Gap | Why not |
|---|---|
| The app's own screenshots, the automatic choice, "Pick another resolution" | the screenshots need the game (decision 0025); the owner takes them |
| Share | no design; an open question of `app-screens.md` |
| The DPS of the first 10 s of a combo | in no mock and not in `app-screens.md`; `dps-method.md` keeps the rule |

Order of the plans:

| Order | Work | Screens |
|---|---|---|
| 1 to 10 | Foundation to applying a layout (plans 05 to 14) | |
| 11 | Skills in a layout of a class with no research (this plan) | 30, 33 |

## Before starting

| Needed | For |
|---|---|
| Plan 14 is built (its last branch, merged or not) | the branch starts from it |

### Defaults taken

The owner was away. Write these into `app-screens.md` where the rule goes,
and into its "Open questions" where the table says so.

| No. | Topic | Default | Other option |
|---|---|---|---|
| 1 | Which skills the window lists | Those the combo builder lists for the class and spec: `classSkills` of `src/data/skillVersions.ts`, one row for each skill, by name | every rank of every skill |
| 2 | What the slot saves | the skill number, as text (decision 0027, point 3), as a combo of such a class does | the name |
| 3 | A quick slot. The app does not know which skills of such a class can go in one | every skill is listed; the window says "The app does not know which of these the game allows in a quick slot." An open question | list none |
| 4 | What a slot shows | the name from `skill-classes.json`; with none, the number. No icon: the fallback of `SkillIcon`. No input and no cooldown in the list (`app-screens.md` already says so for a skill with no entry in `skills.json`) | |
| 5 | The same skill in two cooldown slots | found by the number, as for a code | |
| 6 | Step of a combo and slot of a layout | a step lights the slot that holds the same number | match by name, so another rank lights it too |
| 7 | Applying such a layout (plan 14) | the number is written as it is | |

## Rules for this work

- One branch, `feat/layout-skills-any-class`, one pull request:
  `feat: choose skills in a layout of any class`.
- Before editing any file of `src/components/` or `src/pages/`, invoke the
  skills `component-docs` and `write-stories`.
- No new package. No skill number, name or class typed into `src/`: the code
  asks which files the class has.
- `skill-classes.json` is large. It is loaded only when such a layout is
  shown or its window opens, never with every page (plan 13, step 3).
- No new mock is expected: the window is mock 30 and 33 with rows that have
  no icon and no input, as the builder's list in mock 66. If the built window
  needs another arrangement, draw it first (`ui-workflow.md`), save it with
  the next free number and list it in the report.

## Steps

### 1. The list

`skillChoices()` of `src/data/comboPage.ts` lists only the skills of
`combos.json`. For a class without that file it returns the list of row 1.
One function gives the name of a skill wherever the app shows one; use the
one part C of plan 13 made for combos, do not write a second.

### 2. The window and the page

- `SkillDialog`: the rows of such a class, the search by name, the line of
  row 3 for a quick slot. A class with no skills in the table at all keeps
  "No skills for this class yet."
- Layout view, the list of slots, the box beside a slot, the cards and the
  full screen show the name, by row 4.
- The duplicate message and Save changes work as for a code (rows 5 and 6).

### 3. Specs

- `app-screens.md`: the rules above, in "Telling slots apart while editing"
  or a section of its own, and the open question of row 3.
- `saved-data.md` and `research-data-files.md`: the `skill` of a slot may be
  a skill number of `skill-classes.json`, for a class without a
  `combos.json`. A layout holds only codes or only numbers.

### 4. Check

- `npm run lint`, `npm run build`, `npm test`, `npm run build-storybook` and
  `python scripts/research/research_data.py` pass.
- In the built app: New layout for "Kunoichi, Awakening", add a cooldown slot
  and a quick slot, choose a skill for each by name, Save changes, reload:
  both slots show their names. Choose the same skill for a second cooldown
  slot: the duplicate message names it.
- A Ninja layout still lists what it listed, with icons and inputs.

| Test | Mistake it catches |
|---|---|
| The `SkillDialog` story of a class without research: searching a name and choosing it gives the skill's number | the window saving the name, or a rank that is not the highest |

Add it only if it meets the four conditions of `AGENTS.md`.

## Out of scope

- Icons, inputs, cooldowns and "can go in a quick slot" for such a class.
- The three gaps of the table under "Goal".

## Done when

- [ ] A layout of a class with no research can be filled, saved and opened
      again, with the names of its skills.
- [ ] Nothing changed for Succession Ninja.
- [ ] The specs say what a slot of such a layout holds.
