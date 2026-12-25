# 0063: The combo builder keeps its parts in place

Status: accepted
Date: 2026-12-25
Decided by: project owner

## Context

[Decision 0039](0039-how-the-combo-builder-checks-a-combo.md), point 7,
hides Buffs, Checks and "Allow waits" while no skill of the combo has a
time. An empty combo shows them, so they go away when the first skill added
has no time, such as Ankle Cutter, and the lists jump from 940 to 1272 px
wide. They come back with the first skill that has a time. The owner asked
on 2026-12-25 that they stay.

## Decision

1. The combo builder always shows Buffs, Checks and "Allow waits", whatever
   the skills of the combo have.
2. Checks says the same things whatever the combo holds, an empty one too:
   each check is met or not.
   - Buffs: every row is always shown, met or not, because it also says how
     long the buff goes without being renewed. With no skill that gives it,
     and not up at the start: "Never applied."
   - "timing" and "loop": shown only when there is a problem. When they are
     met there is no row, with or without skills that have a time.
   - "Skills with no timings": shown when there are any, as today.
   - "Estimated times" (a class from the game's files): shown only when a
     skill of the combo has a time.
   - A buff given only by skills with no time has no row: such a skill is
     worked out as if it were not in the combo (decision 0039, point 7), and
     "Never applied." would be wrong.
   - "Nothing to check yet" stays only where no row is left to show, such as
     an empty combo of a class from the game's files: its buffs are known
     from the skills of the combo.
3. The figures do not change: such a combo still shows the number of skills
   only.
4. The page stays in place as much as possible: no change of height or of
   scroll that is not needed, since it can confuse the user. The row
   "Timeline" is always there too. Opened with no skill that has a time, it
   says "Add a skill that has a time, and the timeline shows here." The box
   "No skills yet" is as high as one row of the combo's icons. The panel of
   the figures keeps the room of its line ("Hermesia Castle, 2,220 AP"), and
   on a phone that of the first row of icons.

This replaces, for the page's parts, the last row of the second table in
point 7 of decision 0039. The other rows and points of 0039 stay.

## Alternatives considered

- Hiding them, as decision 0039 has it: the page jumps when the first skill
  is added and again when the second is.
- Only the row "Skills with no timings" for a combo with no times: it hides
  that the buffs are missing, which matters from the first skill on.
- Keeping "OK: timing" and "OK: loop": they say nothing the user must act on.

## Consequences

- The page keeps its shape while a combo is built, and when the class
  changes: a class whose game data is not loaded yet, or failed to load,
  keeps the side column too. Its Checks can only count the skills with no
  timings.
- "Allow waits" and the buffs can be set before any skill has a time. They
  do nothing until one has.
- Some changes of height stay, because they show something new: another row
  of icons, a message under the combo, and a timeline left open when the
  first skill with a time is added.
- Every combo's Checks changes, not only those with no times: a combo that
  works no longer has "OK: timing" or "OK: loop".
- An empty Succession Ninja combo starts with three rows "Problem", "Never
  applied.", where mock 60 has "Nothing to check yet".
- `app-screens.md`, "Combo builder", is updated with the code.
