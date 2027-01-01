# 0097: Showing the skill inputs in the game is a choice of its own

Status: accepted
Date: 2027-01-01
Decided by: project owner (points 1 to 3, 8 and 9, 2027-01-01); an agent
chose the rest, and the owner accepted it (2027-01-01)

## Context

The game shows a note under each cooldown slot. Applying a layout wrote one
only for a skill whose text the layout itself sets
([0050](0050-apply-writes-the-input-guide.md)), with no choice in the
dialog, so most layouts showed nothing in the game while their picture shows
an input on every skill. The owner asked for a choice, "Show skill inputs
in-game", and for a word less aggressive than "Overwrite".

## Decision

| No. | Rule | From |
|---|---|---|
| 1 | Apply layout has the choice "Show skill inputs in-game" | owner |
| 2 | It is available only with the choice of the cooldown slots on | owner |
| 3 | The dialog says "Update" in place of "Overwrite": "Update the cooldown slots on my character" | owner |
| 4 | So do its other two texts: "Update the quick slots and their keys" and "Which game layout should it update?" | agent |
| 5 | It is off at the start, as the other choices | agent |
| 6 | On, the text of every skill in a cooldown slot is written as its note, as the picture draws it: the layout's own text, else how the combo shown presses it, else its usual input | agent |
| 7 | Off, no note is written, also not the layout's own texts. The note of an emptied slot's skill is still deleted (0041, row 20) | agent |
| 8 | A note the user wrote with a character the game does not know is a warning, "You have text in skill inputs that might not be shown properly in-game." with "Show texts", and the layout is applied anyway. A usual input or the combo's is no warning | owner |
| 9 | Turning it on sets Rows to 25% when it is lower, and the dialog says so, with a button to leave it as it was: "Your row spacing was adjusted to 25% to make room for the skill inputs." and "Leave it at 10%" | owner |
| 10 | Such a text is written too, usual inputs also. The app writes `?` for each character outside plain ASCII and for `"`, `&`, `<`, `>` | owner: written, shown as `?`; agent: the app writes the `?` |
| 11 | Turning it off puts Rows back. Rows is not raised again once the user left it as it was, or set it with the choice on | agent |

This replaces points 1 and 2 of decision 0050 and the labels of row 35 of
[0041](0041-applying-a-layout-and-importing-keys.md). The number a note is
written under (0050, point 3) and its short form
([0052](0052-apply-writes-short-inputs.md)) stay.

## Alternatives considered

- Write only the texts the layout sets when the choice is on: the choice
  would do nothing for most layouts.
- Write the layout's own texts also when it is off: the choice would say one
  thing and the app do another.
- Write such a character as it is, for the game to replace: written as UTF-8
  with the game closed, an arrow showed as several garbled characters
  (`docs/research/ui-file/format.md`, "Non-ASCII memo"), and a `"` would
  break the file. The game itself saves a typed arrow as `?`.
- On at the start: it replaces notes the user may have written in the game.

## Consequences

- Turning it on can replace notes the user wrote in the game. The copy of
  the file has them.
- A layout with its own texts now needs this choice for them to show.
- Some usual inputs are sentences, such as "LMB after Stratus Shift". They
  are written whole for now (owner, 2027-01-01). The game may have a limit:
  that needs a test.
