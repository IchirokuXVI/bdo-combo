# 0040: Undo and Reset combo in the combo builder, in place of "Start from"

Status: accepted
Date: 2026-12-21
Decided by: project owner (review of mocks 60 to 68 on 2026-12-21; this
record written by the agent)

## Context

[Decision 0039](0039-how-the-combo-builder-checks-a-combo.md), point 5, kept
a "Start from" field that offered only "Empty combo". Reviewing mocks 60 to
68, the owner removed it, asked for a "Reset combo" button that empties the
whole combo and for an Undo button that can also take back a reset. Plan 13
had left undo out. The same review changed some details of mocks 5 and 20 to
22: the reason beside a Save that is not available, the order of the side
column, where a loop's restart wait is drawn, the words of the wait message
and how the combo's icons are laid out.

## Decision

1. **No "Start from".** This replaces point 5 of decision 0039. Another
   combo is still opened from its page with "Open in combo builder".
2. **Reset combo** empties the combo: every step and every wait. The class,
   Loop, Allow waits and the buffs stay. It asks no question, because Undo
   takes it back. It is "not available" while the combo is empty.
3. **Undo** takes back the last change to the combo, one per press: adding,
   moving or removing a skill, removing a wait, Reset combo, and turning
   Loop or Allow waits on or off. The waits the builder writes after a
   change are part of that change. Undo is "not available" when there is
   nothing to take back: nothing has been done yet, or every change has
   been taken back. There is no Redo.
4. **What Undo remembers** is kept while the page is open, not in the
   browser's storage: after a reload Undo starts with nothing. Changing the
   class empties it.
5. **The header** has Undo, Reset combo and Save combo, in that order, and
   the Class field under the title (mocks 60 to 68). On a phone they sit in
   one panel: Class, then Undo and Reset combo side by side, then Save combo.
6. **Save combo not available** shows no reason on the screen. Screen
   readers hear the reason as the button's description.
7. **The side column** has Buffs first and Checks under it, so the Buffs
   controls never move when Checks grows.
8. **A loop's wait back to the start** is drawn after the last skill, before
   "Back to 1". It is still saved as `~` on the first skill.
9. **The wait message** is "A wait was added before step 4. The skill you
   picked was still on cooldown for 1.2 seconds.", with the step and the
   wait's own seconds. It replaces the second sentence of mock 22.
10. **The combo's icons** are laid out in columns of one icon's width,
    spread over the row with the space between them; a short last row lines
    up with the columns above. On every screen width. A wait is an item of
    its own in that layout.

## Alternatives considered

- Keep "Start from" with "Empty combo" only: a field with one choice; the
  owner found it confusing.
- Reset combo asking "Replace the combo you are building?": Undo already
  brings the combo back, so the question only slows the user.
- Undo kept in the browser's storage: a reload would bring back changes of an
  earlier visit that the user no longer has in mind.
- The reason beside Save on the screen (plan 13, part C): it crowded the
  header, and the grey skills and Checks already say what is wrong.
- Checks above Buffs (mock 5): Checks grows with the combo and pushed the
  Buffs controls down while the user built.
- Icons in a wrapping row (mock 5): the last row did not line up with the
  rows above.

## Consequences

- Decision 0039 carries a note that its point 5 is replaced by this record.
- `app-screens.md`, "Combo builder": "Start from" goes; Undo and Reset combo
  are added; the side column's order and the wait message change.
- Plan 13 listed undo as out of scope; it is now part of the builder's page.
- Mocks 5 and 20 to 22 differ from mocks 60 to 68 in the points above; where
  they differ, 60 to 68 and this record win.
