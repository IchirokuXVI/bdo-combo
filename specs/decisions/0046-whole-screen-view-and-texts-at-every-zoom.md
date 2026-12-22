# 0046: The whole screen view, and texts and keys at every zoom

Status: accepted
Date: 2026-12-22
Decided by: project owner

## Context

The layout view opens on the smallest box around the layout's icons
([decision 0030](0030-layout-page-shows-every-slot.md), point 1), so the
user sees the slots large but not where they sit on the screen. The owner
asked on 2026-12-22 to see the whole screen: by default on the full screen
view, and with a button elsewhere. At that size most icons are under 44 px
on the screen, where the skill texts and quick slot keys are hidden today,
and the owner wants them shown whenever they are switched on. Texts also
need room between the rows, as in the game.

## Decision

1. **The whole screen view.** It shows the whole screenshot, centred on the
   screen centre: `width = max(W, H × 16 / 9)` game px for a screenshot of
   `W × H`, 16:9 as every view. With no screenshot, `W × H` is the user's
   screen, else 1920 × 1080.
2. **A button for it.** "Show the whole screen" is an icon button directly
   left of "Show every slot", in the bar under the layout and on the full
   screen's bar. Its icon is the arrows pointing out, the opposite of "Show
   every slot". This replaces "one button" in `app-screens.md`: zoom now
   has two buttons, and still no other control.
3. **Full screen opens on the whole screen**, on a computer. On a phone,
   also held sideways, it opens showing every slot, as before. This
   replaces point 1 of decision 0030 for the full screen view only; the
   view on the page still opens showing every slot.
4. **The full screen has its own view.** Zooming or moving there does not
   change the view of the page under it, and the other way round. Each
   time it opens, it opens on the view of point 3.
5. **Texts and keys at every zoom.** With "Show skill inputs" on, every
   skill text is drawn at any size of the icon. A quick slot's key is
   always drawn at any size. Neither has a smallest size: they shrink with
   the picture, and it does not matter that they cannot be read when small.
   A key is 14 px on an icon of 44 px or more, and shrinks with the icon
   under that. Unlocked, a quick slot with a key shows the key at any size.
6. **Showing the texts makes room for them.** Turning "Show skill inputs"
   on sets Rows to 25% when it is lower; Columns do not change. Turning it
   off puts Rows back to what it was, unless the user changed Rows in
   between. "Use text" in "Text for <skill>" turns the switch on the same
   way. The spacing is the one Apply layout starts on
   ([decision 0041](0041-applying-a-layout-and-importing-keys.md)), so it
   then starts on 25% rows.
7. Point 3 of decision 0030 still holds: when slots lie outside the whole
   screen view, the page says how many.

## Not decided here

- The place and size of the skill texts. They stay as they are until the
  owner supplies new screenshots of the game; the text must resemble the
  game's. Until then a text still covers about 2 game px of the next row at
  25% rows.
- A larger layout view on the page. The owner set it aside on 2026-12-22:
  the full screen change may be enough.

## Alternatives considered

- Open the page's view on the whole screen too: the slots would be too
  small to read where the user decides whether to apply the layout.
- One shared view for the page and the full screen, set when it opens and
  put back when it closes: zooming on the full screen would still move the
  page under it.
- A smallest size for texts and keys: readable, but at 25% rows a text
  would cover the next row again. The owner chose none.
- Add 25% on top of the rows already set: a layout at 20% would go to 45%.
  "At least 25%" gives the room the texts need and no more.

## Consequences

- `app-screens.md` changes with the build: the rows "Zoom and move have no
  controls of their own", "The reset button is an icon button", "On an
  icon smaller than 44 px on the screen no text is drawn" and "On an icon
  smaller than 44 px on the screen no key is drawn", and the place of the
  switch on the full screen's bar.
- On a 3440 px wide screen the whole screen view draws texts about 5 px
  high on the page. The full screen is where they are read.
- "Show skill inputs" is no longer only a view setting: through the row
  spacing it changes what Apply layout starts on.
- While a layout is unlocked its view is fixed, so more row spacing can put
  slots outside it. The view is fitted again when it was the one that
  shows every slot.
- A screenshot of another shape than 16:9 has black bars above and below it
  in the whole screen view.
