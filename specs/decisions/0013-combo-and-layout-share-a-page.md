# 0013: A combo and its layout share one page; the builder has its own

Status: accepted
Date: 2026-12-16
Decided by: project owner

## Context

A combo is easier to learn while looking at the layout it is played on, so
both should be visible at the same time.

## Decision

1. Opening a combo or a layout opens the same page. On a computer the layout
   is always on it. Without a layout, a placeholder of the same size takes
   its place.
2. The layout has these controls:

   | Control | Does |
   |---|---|
   | Play button and play speed | plays the combo on the layout |
   | Rows stepper, columns stepper | more or less space between rows, between columns, shown in % |
   | Unlock button | lets the user move icons ([decision 0015](0015-moving-icons-needs-a-saved-layout.md)) |
   | Full screen button | shows the layout on the whole screen |
   | Menu icon | opens the options below |

   | Menu option | Type | At the start |
   |---|---|---|
   | View grid | toggle switch | off |
   | Snap to grid | toggle switch | on |
   | Change the screenshot | action | |
   | Remove the screenshot | action | |

3. Menu options that turn on and off use a toggle switch, not a checkbox.
4. The resolution of the screenshot cannot be changed.
5. Under the layout there are two tabs:
   - **Combo**: explains the combo, with its DPS and timings.
   - **Layout**: which cooldown slots and which quickslots are used.
6. The Combo tab has a chart with one bar per skill: its width is the time
   the skill takes, its height the damage. Pointing at a bar opens a popover
   with the damage and the time.
7. Each step in the Combo tab shows the DPS of the combo up to that step, so
   the user sees where it drops.
8. Users can assign layouts to a combo and combos to a layout. The Combo tab
   has a "Change combo" button that offers the combos assigned to the layout;
   the Layout tab has the same for layouts. Either opens the browse page
   with that filter, in a dialog or as a page.
9. On a phone the layout is not on the page, only the two tabs. The Layout
   tab has a button to see the layout on the full screen.
10. The combo builder is a page of its own. Existing combos can be edited in it:
    the page of a combo has a button that opens it in the builder.

## Alternatives considered

- The combo builder inside the same page: the owner expects it not to fit.
- A checklist dialog to assign layouts, and a layout drop-down in the Layout
  tab: both drawn in the first mocks and rejected by the owner.
- The layout and its controls on the phone page: too cramped.

## Consequences

- The spacing steppers are how a user picks slot spacing, which is not
  stored in the layout (`product.md`, decided 2026-12-15).
