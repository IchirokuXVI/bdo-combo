# 0012: Saved combos and layouts, and applying a layout from them

Status: accepted
Date: 2026-12-16
Decided by: project owner
Point 2 changed by [0034](0034-saved-once-for-several-characters.md), 2026-12-19: several characters
Point 4 changed by [0069](0069-one-class-at-a-time.md), 2026-12-26: one class at a time, chosen in the page header

## Context

Players pick combos and layouts from the landing page
([decision 0011](0011-browse-page-and-cards.md)) and want their own set, per
character, with a fast way to put a layout into the game.

## Decision

1. A separate tab holds every combo and layout the user saved. Its name is
   not decided ("Saved combos and layouts" is too long).
2. Saving asks which character it is for:

   | Characters of the item's class | What the user sees |
   |---|---|
   | none | no character to pick; saving still works |
   | one | that character, already selected |
   | two or more | those characters to pick from |

   Characters of other classes cannot be picked. Picking no character is
   always allowed, and is the first choice in the list.
3. Saving lets the user give the item a name. Without one, it keeps the name
   it already had.
4. The tab can be filtered by character and by class.
5. Each saved item has a button to apply its layout. Pressing it asks:
   - which preset to overwrite;
   - whether to also overwrite the cooldown slots on the character;
   - whether to also overwrite the quickslots on the character, as a choice
     of its own (added by the owner, 2026-12-17).
6. A layout with the same skill in two cooldown slots cannot be applied
   ([decision 0020](0020-building-a-layout-in-place.md)).
7. The tab has a button to create something new (added by the owner,
   2026-12-17). It gives two options:

   | Option | Does |
   |---|---|
   | New layout | creates a layout with no combo assigned and opens it for editing |
   | New combo | opens the combo builder |

## Alternatives considered

None discussed. This records the owner's brief of 2026-12-16.

## Consequences

- A saved item is its own record: the combo or layout, an optional name, an
  optional character.
- Applying follows [decision 0002](0002-ui-layout-editing.md) (game closed,
  backup first), [decision 0005](0005-saved-ui-designs.md) (General or
  Preset 1 to 3, General by default) and
  [decision 0014](0014-user-can-change-quickslot-keybinds.md) (unused slots
  hidden, keybinds kept unless the user changed them).
