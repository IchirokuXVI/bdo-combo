# 0025: Screenshots in the project show no game UI

Status: superseded by 0043
Date: 2026-12-17
Decided by: project owner

## Context

The app draws a layout over a game screenshot
([decision 0017](0017-screenshots-per-resolution.md)). The first one saved
shows the game's own UI, chat and other players' names.

## Decision

Any game screenshot saved in the project and pushed to GitHub shows no UI at
all. Ctrl + U turns the UI off in the game. This also covers a screenshot
embedded in another file, such as a web page.

## Alternatives considered

None recorded.

## Consequences

- The 3440 x 1440 screenshot has to be taken again. Three copies of the old
  one are in `docs/research/ui-layout/` (`backdrop.png`, `backdrop.jpg`,
  `backdrop-3440x1440.webp`). The approved mocks and
  `scripts/research/build_layout_manager.py` use them, and
  `scripts/research/bdo-layout-manager.html` has one embedded.
- A screenshot that research needs to show the UI is described in text, not
  saved here.
