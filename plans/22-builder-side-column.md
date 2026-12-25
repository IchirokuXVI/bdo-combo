# Plan 22: the combo builder's side column stays

Written: 2026-12-25. This plan is disposable. Durable results go to `specs/`.

Read `AGENTS.md` first, then:

| Read | For |
|---|---|
| Decision [0039](../specs/decisions/0039-how-the-combo-builder-checks-a-combo.md), point 7 | the rule this plan changes |
| [app-screens.md](../specs/app-screens.md), "Combo builder" | what the page shows |
| [ui-workflow.md](../specs/ui-workflow.md) | changing a page |

## Goal

Buffs, Checks and "Allow waits" are always on the combo builder. Today they go away
while every skill of the combo has no timings, and the lists jump from 940 to 1272 px
wide. The owner asked for this on 2026-12-25.

To see it: Combo builder, Ninja Succession, empty combo, add Ankle Cutter. Add any
skill with a time and everything comes back.

It was built this way on purpose: decision 0039, point 7, last row of its table. So
the rule changes first, then the code.

## Before starting

| Needs | Why |
|---|---|
| Pull request 99 (combo timeline) merged | it changes the same page and hides its Timeline with the same condition, `timed` |
| The decision record below `accepted` by the owner | only accepted decisions are built (`AGENTS.md`) |

No mock: it is an existing state shown in one more case.

Branch `fix/builder-side-column`. Pull request title:
`fix: keep buffs and checks in the builder when no skill has a time`.

## Step 1: the decision record

Write it as `proposed`, with the next free number (0063 today), and add it to
`specs/README.md`. **Stop: the owner accepts it.** Its decision:

> 1. The combo builder always shows Buffs, Checks and "Allow waits", whatever the
>    skills of the combo have.
> 2. When no skill of the combo has a time, Checks has one row only: "Skills with no
>    timings", "1 skill has no timings. It adds no time and no damage."
> 3. The figures do not change: such a combo still shows the number of skills only.
>
> This replaces, for the page's parts, the last row of the second table in point 7
> of decision 0039. The other rows and points of 0039 stay.

Alternative to record: hiding them, as 0039 has it. Not chosen because the page
jumps when the first skill is added and again when the second is.

Do not edit 0039.

## Defaults taken

| # | Topic | Default |
|---|---|---|
| 1 | A class whose game data is not loaded yet, or failed to load | the side column stays there too, so changing class does not make it come and go. Checks has the same single row |
| 2 | Timeline of pull request 99 | still only when a skill has a time: there is nothing to draw. app-screens.md, "Timeline", already says so |
| 3 | "Buff damage bonus" | not touched, its text neither. The owner decided this on 2026-12-25 |

## Step 2: the code

1. `src/pages/Builder/BuilderPage.tsx`: show "Allow waits" and the `aside` always. Keep
   `timed` for the Timeline only.
2. The same file gives Checks "Nothing to check yet" when there is no score. With
   skills and no data that text is wrong: use it for an empty combo only, else the row
   of point 2 of the record (`noTimings` in `src/data/format.ts`).
3. `src/data/builderView.ts`, `builderChecks`: when no step has a time
   (`result.untimed === steps.length`), return only the row "Skills with no timings".
   Without this Checks would say "OK timing: Every skill is ready when you use it.",
   with Loop on "It can start again from step 1.", and for a class from the game's
   files "Estimated times". None is true of a combo with no times.
4. `src/pages/Builder/BuilderPage.stories.tsx`, `OnlySkillsWithNoTimings`: its comment
   says there are no Checks. Correct it, and add the check of "Tests" below.

"Allow waits" can now be turned on in such a combo. Check that this writes no wait,
gives no error, and that the wait comes as usual once skills with times are added.

## Step 3: specs

| File | Change |
|---|---|
| app-screens.md, "The class", the last two rows of the table | the number of skills only, with Buffs, Checks and "Allow waits" |
| app-screens.md, the table of the first row of Checks | a combo with no times has no "timing" row |
| app-screens.md, "Timeline" | it points to "The class" for when it is hidden: say it in its own words |

`dps-method.md` stays: it only speaks of the figures.

## Tests

| Test | Mistake it catches |
|---|---|
| The story "Only skills with no timings": Buffs, "Allow waits" and "1 skill has..." or "2 skills have no timings." show, and "Every skill is ready" does not | the column is hidden again, or Checks says OK about skills with no time |

See it fail before the fix.

## Done when

- [ ] Adding Ankle Cutter to an empty combo moves nothing: the lists keep their width.
      Measure it before and after at 1440, and look at it at 390.
- [ ] The same with Loop on, with Ninja Step as a second skill, and when changing to
      a class whose data is still loading.
- [ ] A combo with skills with and without times looks as before.
- [ ] `npm run lint`, `npm test` and `npm run build` pass. Storybook is stopped.
- [ ] The specs are updated. The report names the stories to look at and mentions
      `/ui-review`.
