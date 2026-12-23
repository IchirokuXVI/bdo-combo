# 0050: Applying a layout writes its input guide texts

Status: accepted
Date: 2026-12-23
Decided by: project owner, 2026-12-23 (written by an agent from the owner's
report)

## Context

[Decision 0041](0041-applying-a-layout-and-importing-keys.md), row 10, says
no note of the input guide is written, because the number that keys a note
was not known for most skills. The owner changed texts in a layout, applied
it, and the app said the files already held it and wrote nothing. The owner
asked for that to be fixed (2026-12-23).

## Decision

This replaces row 10 of decision 0041. Its other rows stay.

1. With "Overwrite the cooldown slots on my character" on, each text the
   layout itself sets for a skill in a cooldown slot is written as that
   skill's note. No new choice in the dialog.
2. A skill with no text of its own in the layout keeps the note the
   character has.
3. The note is written under the base number (`note_no` in `combos.json`)
   where it is known, else under the number of the slot.
4. A text the game cannot show or the file cannot hold is refused with the
   reason, never changed by the app.
5. The app says the files "already hold this layout" only when everything
   was compared.

## Alternatives considered

- Only change the message, and still write no text: the user would have to
  type each text again in the game.
- Also write the default texts the app shows: this would replace notes the
  user wrote in the game with ones they never chose.
- Write only for skills with a known base number: Blade Spin and every class
  with no research would be left out, though the game takes a note under the
  slot's number (`edit-experiments.md`, 2026-12-15).
- A third choice in the dialog: one more thing to turn on, and easy to miss.

## Consequences

- An apply can replace a note the user wrote in the game. The copy of the
  file has the old one.
- For a skill with an unknown base number and an old note, which of the two
  the game keeps is not known.
- `applying-a-layout.md`, `app-screens.md` and `research-data-files.md`
  follow this record.
