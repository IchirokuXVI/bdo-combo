# 0095: Several slots at once, and a skill in any slot

Status: accepted
Date: 2026-12-31
Decided by: project owner, 2026-12-31. The column "From" says which rows are
the owner's own words and which an agent chose and the owner then accepted

## Context

Moving part of a layout means moving its slots one by one. A new slot always
takes the lowest free number ([app-screens.md](../app-screens.md)), so a
player whose key is on quick slot 6 in the game cannot fill that slot without
filling 4 and 5 first. A skill can only be in a slot that has a place on the
layout. The owner asked for all three to change and approved screens 211 to
220 of [`docs/design/`](../../docs/design/README.md) after two changes: the
slot's number is the button in the box beside a slot, and it stays readable
under the swap arrows.

## Decision

### Selecting and moving several slots

| No. | Topic | Rule | From |
|---|---|---|---|
| 1 | What a drag over an empty part does | Two buttons in the bar, "Move the view" and "Select slots", while the layout is unlocked. It starts on "Move the view", as today | owner asked for both; the buttons: agent, approved in 214 |
| 2 | A new rectangle | takes the place of the selection, unless Ctrl is held: then it adds to it | owner |
| 3 | Shift | does the same as Ctrl, and so does Cmd on a Mac | owner asked if it should; agent |
| 4 | Ctrl or Shift, with "Move the view" on | a drag draws a rectangle and adds its slots | agent, approved in 214 |
| 5 | What a rectangle takes | every slot it touches | agent, approved in 214 |
| 6 | Moving | dragging a selected slot, or an arrow key, moves all of them. They keep their distances: the slot that is dragged goes on the grid, the others move by the same amount | owner; the grid: agent |
| 7 | The box beside a slot | only with one slot selected | agent, approved in 212 and 213 |

Every press and drag, with and without Ctrl or Shift, is in the table of
screen 214. It is the rule.

### Changing the slot of a skill

| No. | Topic | Rule | From |
|---|---|---|---|
| 8 | Where | the slot's number in the box beside it is a square button. Under the pointer or with the focus it is dimmed, with two swap arrows over it. The skill window has the button "Move to another slot" instead | owner |
| 9 | What changes | the number only. The icon keeps its place on the layout | agent, approved in 216 and 217 |
| 10 | The other slot has something | the two swap numbers | agent, approved in 217 |
| 11 | Which slots can be chosen | all 40, but no skill goes to a quick slot when its tooltip says it cannot, in either direction of a swap. A skill the app does not know this of can go anywhere (0042, row 3) | agent, approved in 217 |
| 12 | A key | belongs to the number of the quick slot, not to the skill or to a place on the layout. It stays when the slot leaves the layout or was never on it, and every quick slot can be given one | agent, approved in 216 and 218 |
| 13 | Import my keybinds | covers all 20 quick slots. When the character has one key on two of them, a quick slot the layout uses takes it before one it does not use; of equals, the lower | agent, not drawn |

### Slots that are not on the layout

| No. | Topic | Rule | From |
|---|---|---|---|
| 14 | Any slot can have a skill | also one with no place on the layout, from its row in the list | owner |
| 15 | The warning | small, "Not shown on the layout": on its row, in the skill window, and as a count under the layout's name. Also on a phone | owner; the places: agent, approved in 218 to 220 |
| 16 | "Show on the layout" | gives the slot the free place nearest to the middle of the view, and selects it | the button approved in 219; the place: agent |
| 17 | What is saved | such a slot has no `dx` and no `dy`. It always has a skill: with none it is not saved | agent |
| 18 | Applying | the slot stays hidden in the game. Its skill is written like the others when the "Overwrite" choice of its kind is on | agent, not drawn |
| 19 | Two cooldown slots with one skill | count as today, also when one of them is not shown: the layout cannot be applied | agent, not drawn |
| 20 | Counts and pictures | the cards, the full screen and "18 cooldown slots" count and draw only slots that show. "19 of 20 used, 1 of them not shown" is in the list | agent, approved in 218 |

## What it changes in other records

| Record | Point | Now |
|---|---|---|
| [0020](0020-building-a-layout-in-place.md) | 2, a slot is given a skill in the list | also a slot that is not on the layout |
| [0035](0035-arrow-keys-move-a-slot.md) | 1, the arrow keys move the selected slot | every selected slot |
| [0041](0041-applying-a-layout-and-importing-keys.md) | row 28, the import covers the quick slots on the layout | row 13 |
| [0041](0041-applying-a-layout-and-importing-keys.md) | row 30, the lower of two quick slots takes the key | row 13 |

[0014](0014-user-can-change-quickslot-keybinds.md), point 1, stays: a slot the
layout does not show is hidden in the game.

## Alternatives considered

| No. | Other option, and why not |
|---|---|
| 1 | Only Ctrl and a drag for rectangles: nobody finds it, and a tablet has no Ctrl |
| 5 | Only slots fully inside: with slots side by side, the rectangle must then start and end in narrow gaps |
| 8 | A button "Move to another slot" in the box: it adds a row to a box that covers the layout (owner) |
| 9 | Move the icon to the other slot's place: a place is what the user just chose, and the number is what was wrong |
| 10 | Refuse a slot that is taken: the user would have to empty it, then fill it again |
| 12 | The key goes with the skill: Q6 is wanted because of its key |
| 13 | Only quick slots on the layout, as before: the key of Q6 would not be known when a skill is moved there |
| 17 | A list of its own beside `cd` and `qs`: code that forgets it would leave skills out without an error. With `dx` and `dy` optional, the type check finds each place that needs one |
| 17 | A place that is saved but marked as hidden: a slot that never had one would need an invented place |
| 18 | Never write such a skill: the user could set it here and not find it in the game |

## Consequences

- [saved-data.md](../saved-data.md), [app-screens.md](../app-screens.md),
  [applying-a-layout.md](../applying-a-layout.md) and
  [design-standard.md](../design-standard.md) change with the build.
- A version of the app from before this cannot read a layout with a slot that
  is not shown. Old formats are not kept yet
  ([0036](0036-converters-start-when-the-owner-says.md)), so nothing is
  converted.
- Ready-made layouts keep a place for every slot.
- Whether a skill in a hidden quick slot still comes out with its key in the
  game is `unverified`.
- Removing several slots at once is not part of this.
