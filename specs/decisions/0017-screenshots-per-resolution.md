# 0017: Screenshots per resolution, 16:9 and 21:9 only

Status: accepted
Date: 2026-12-16
Decided by: project owner

## Context

The layout is drawn over a game screenshot. Slot positions are measured in
pixels from the screen centre, so the picture has to match the user's
resolution.

## Decision

1. The app comes with screenshots in the usual resolutions and picks the one
   for the user's screen.
2. The user can change the screenshot.
3. Only 16:9 and 21:9 are supported. Any other shape gets black bars to make
   up the difference, 16:10 included (confirmed by the owner, 2026-12-17).
4. 1680 x 1050 gets no screenshot of its own: the owner wanted one only if
   it is used enough, and 0.34% of Steam PCs use it.

The owner takes the screenshots. The only one saved so far is 3440 x 1440.
Which ones to take is proposed in [`../app-screens.md`](../app-screens.md).

## Alternatives considered

- A screenshot for 1680 x 1050, shown with bars: dropped, see point 4.

## Consequences

- Usage shares: [`screen-resolutions.md`](../../docs/research/screen-resolutions.md).
- The page needs the user's screen size, and a fallback when no screenshot
  has exactly that size (open question in [`../app-screens.md`](../app-screens.md)).
