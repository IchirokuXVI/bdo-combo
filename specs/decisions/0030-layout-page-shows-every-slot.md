# 0030: The layout view shows every slot, and can be zoomed and moved

Status: accepted
Date: 2026-12-18
Decided by: project owner

## Context

The approved mocks crop the layout view of the combo and layout page to
the middle half of the screen (960 x 540 at 1920 x 1080), so icons are
readable. Real layouts reach past it: the Succession Ninja freestyle layout
has 8 of its 33 icons outside, and C1 has 3 of 31. On that page the user
decides whether to apply the layout, so they must see every slot they will
get in the game. The card on Browse may leave a few out
([app-screens.md](../app-screens.md), "The layout miniature on a card").

## Decision

1. The layout view of the combo and layout page, and of the full screen
   view, opens showing every slot of the layout. Its view is the smallest
   16:9 box around all icons, with half an icon around it, never smaller
   than 960 x 540, centred on the icons. No icon is left out.
2. The user can zoom in and out and move the layout to look at it more
   closely, and go back to the view of point 1.
3. When the user's zoom or move leaves slots outside the view, the page
   says how many ("+N outside"). In the view of point 1 there are none.
4. Zooming and moving change only what is shown, never a slot's saved
   position.

## Alternatives considered

- Keep the middle half of the screen, as the mocks show: slots past it are
  invisible, and the user cannot tell what applying the layout gives them.
- Use the card's rule, which may leave out up to 15% of the icons: fine for
  a preview, not for the page the user applies from.

## Consequences

- Replaces the mock detail "The layout view is cropped to the middle half
  of the screen" and settles the open question about icons beyond ±480.
- A layout spread over the whole screen opens with small icons; zooming in
  is the way to read them.
- The zoom and move controls are a new part: they need a design (in the
  bar under the layout, rule 3 of the design standard) before they are
  built.
- While a layout is unlocked, dragging an icon and moving the view must not
  be the same gesture, and snapping and the grid
  ([decision 0018](0018-grid-and-spacing.md)) must work at any zoom.
- The game screenshot behind the layout is cropped and scaled with the
  view. A view that reaches past the screen's edge needs something drawn
  there.
