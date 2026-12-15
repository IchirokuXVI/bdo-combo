# 0009: Combos and UI layouts are independent and linked many-to-many

Status: accepted
Date: 2026-12-15
Decided by: project owner

## Context

The app stores combos and UI layouts (called UI designs in
[decision 0005](0005-saved-ui-designs.md)). Players may want a layout made
for a combo, several layouts for one combo, one layout shared by several
combos, or a layout with no combo at all. The data shape needs to say how
the two are linked.

## Decision

1. A combo and a UI layout are separate things. Each can be created, kept
   and deleted on its own.
2. A combo can have any number of layouts assigned, including none.
3. A layout can be assigned to any number of combos, including none.

| Case | Allowed |
|---|---|
| Combo with 0 layouts | yes |
| Combo with 1 layout | yes |
| Combo with 2 or more layouts | yes |
| Layout with 0 combos | yes |
| Layout with 1 combo | yes |
| Layout with 2 or more combos | yes |

Deleting a combo does not delete its layouts; it only removes its links.
Deleting a layout does not delete its combos; it only removes its links.

## Alternatives considered

- A layout belongs to one combo: blocks layouts made without a combo, blocks
  reusing one layout for several combos, and makes deleting a combo destroy
  its layouts.
- One layout per combo: blocks keeping variants (for example different
  screen sizes or a compact and a full layout) for the same combo.

## Consequences

- The link between combos and layouts is its own record (one row per combo
  and layout pair), not a field inside either one.
- Editing a shared layout changes it for every combo it is assigned to.
- [Decision 0008](0008-one-file-for-combos-and-layouts.md) stores each link
  as its own entry in the `links` list of `layouts.json`.
