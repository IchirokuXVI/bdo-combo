# 0051: The full screen fills the window, and inputs on a layout are short

Status: accepted
Date: 2026-12-23
Decided by: project owner

## Context

[Decision 0046](0046-whole-screen-view-and-texts-at-every-zoom.md), point 1,
makes the whole screen view 16:9, as every view. On the full screen, a 21:9
screenshot in a wide window then had black bars on all four sides. The owner
asked on 2026-12-23 for the full screen to be as big as possible, without
scroll. On the same day the owner asked for shorter skill inputs, with no
spaces ("S+LMB"), and for slot names that keep their size against the icons.

## Decision

1. **The full screen has the shape of its window.** The layout takes all the
   room above the bar, and nothing scrolls. The whole screen view there is the
   smallest view of that shape with the whole screenshot, so the screenshot
   touches two opposite edges. "Show every slot" fits the slots to that shape
   too. This replaces "16:9 as every view" in decision 0046 for the full
   screen only; the view on the page stays 16:9.
2. **Inputs on a layout are short.** No spaces around "+", and "SFT" for
   Shift: "S+LMB", "SFT+E". It holds where the text of a layout's skill shows:
   the picture, the list of cooldown slots, the box beside a slot and "Text
   for <skill>". The user's own note is drawn as it was written. "SFT" may
   become shorter; it is one value in `src/data/inputText.ts`.
3. **Only what is drawn is short.** Saved items and the research files keep
   the long form ("Shift + E").
4. **A slot's name keeps its share of the icon** at every zoom: 12 px on the
   50 px slot at UI scale 1.00. The mark of a skill in several slots ("2x")
   does the same.

## Not decided here

- The keys of quick slots ("ALT + 8") and the Press column of the Combo tab
  keep their form, and a key keeps its size of decision 0046, point 5.

## Alternatives considered

- Save the short form: a later change of "SFT" would need every saved item
  to be converted.
- Give the page's view the shape of the screenshot too: not asked for.

## Consequences

- A view of the full screen depends on the size of the window, and is worked
  out again when that changes.
