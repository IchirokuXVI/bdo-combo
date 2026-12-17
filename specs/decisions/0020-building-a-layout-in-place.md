# 0020: A layout is built on the combo and layout page

Status: accepted
Date: 2026-12-17
Decided by: project owner

## Context

Nothing said how a layout is made from scratch, or how a skill is put in a
slot. The owner found it simple enough to do on the page that already shows
the layout, without a builder of its own.

## Decision

1. An unlocked layout ([decision 0015](0015-moving-icons-needs-a-saved-layout.md))
   also lets the user add cooldown slots and quickslots, by dragging one from
   an icon onto the layout. New and existing slots are moved only with drag
   and drop.
2. Skills are put in slots in either of two places:
   - the list of slots on the Layout tab: pressing a slot there lets the user
     select its skill;
   - a box beside the slot in the picture, with "Choose skill" and "Remove".
     It opens when a slot is dropped, or clicked without dragging.
3. Which skills a slot takes:

   | Slot | Skills it takes | The same skill more than once |
   |---|---|---|
   | Cooldown slot | any | possible, but the user is warned and the layout cannot be applied |
   | Quickslot | only skills the game lets you place in a quickslot | allowed |

4. Only two cooldown slots with the same skill are a duplicate. A skill in a
   cooldown slot and in a quickslot is not.

## Alternatives considered

- Any repeat is a duplicate, quickslots included: on 2026-12-17 it would
  have blocked six of the seven layouts then in [`layouts.json`](../../docs/research/ui-layout/layouts.json),
  which repeat a skill on a quickslot on purpose. Rejected by the owner.
- Click to grab, click again to drop, next to drag and drop: a click could
  then not be used to select a slot. Dropped by the owner, 2026-12-17.

## Consequences

- How a slot is told apart and given its skill while editing is described in
  [`../app-screens.md`](../app-screens.md).
- A layout with duplicates is a valid saved layout that cannot be applied.
- The app needs to know, for each skill, whether it can go in a quickslot.
  For Ninja: [`quickslot-skills.md`](../../docs/research/ninja-succession/quickslot-skills.md),
  where three Succession skills and Ghost Greeting are still `unverified`.
