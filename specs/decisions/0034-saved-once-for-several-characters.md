# 0034: An item is saved once and can be for several characters

Status: accepted
Date: 2026-12-19
Decided by: project owner

## Context

[Decision 0012](0012-library-save-and-apply.md) gives a saved item one
optional character. A player with two characters of a class would have to
save the same combo or layout twice, and change both copies afterwards.

## Decision

1. A saved combo or layout has any number of characters of its class,
   including none. This replaces the single character of decision 0012,
   point 2; its other points stand.
2. A ready-made combo or layout is saved once. When it is already in the
   Library, its button says "Saved" and opens the saved item.
3. The characters can be changed at any time, from the Library and from the
   item's own page.
4. The save dialog lists the characters of the item's class with tick boxes.
   With one, it starts ticked; with two or more, none does. Ticking none
   means no character, so the "No character" choice goes away.
5. Filtering the Library by a character shows every item that has it.
6. Removing a character takes it off its items and removes no item.

## Alternatives considered

- Save the item again for each character: two copies of the same thing to
  keep up to date. Rejected by the owner.
- Several characters for layouts only: the owner sees less use for it on
  combos, but two rules for the same dialog would be harder to understand.

## Consequences

- Mocks 4, 6, 18 and 35 show one character and choice rows. This record wins:
  tick boxes, and "For Sample Ninja A and Sample Ninja B" on a card.
- Applying a layout still asks for one character (mock 7), because a
  character's slots are written one at a time. The item's characters come
  first in that list.
- Two browsers that each save the same ready-made item before their data
  meets end up with two items. Both are kept, so no change is lost; the user
  removes one.
- A user who wants two versions of one ready-made layout needs a way to
  duplicate a saved item. Not decided.
