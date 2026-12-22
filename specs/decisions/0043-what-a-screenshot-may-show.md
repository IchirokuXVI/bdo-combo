# 0043: What a screenshot in the project may show

Status: accepted
Date: 2026-12-22
Decided by: project owner (this record written by the agent)

## Context

[Decision 0025](0025-screenshots-without-game-ui.md) said a game screenshot
in the project shows no UI at all. The game cannot hide all of its UI while
it is played: the layout file can hide what the Edit UI cannot
([format.md](../../docs/research/ui-file/format.md), "Visibility"), but the
HP bar and a few more parts stay. The owner took the app's screenshots on
2026-12-18 with everything hidden that can be, and said on 2026-12-22 what
they may show. This record supersedes 0025.

## Decision

In the owner's words, 2026-12-22:

- "Those screenshots show only the UI that cannot be hidden, since users
  will always have it"
- "The NPC name is fine to show. The player's names are either mine (which
  is fine to show) or from my family characters"
- "I activated the 'hide other adventurer's names' in the settings when
  taking the screenshots and I removed the chat so it isn't displayed"

As a rule, for any game screenshot saved in the project and pushed to
GitHub, also one embedded in another file:

| It may show | It must not show |
|---|---|
| the game UI that cannot be hidden | UI that can be hidden, such as the slots, the quest list and the windows |
| the names of NPCs | the chat |
| the owner's own character, family and guild names, and the names of the owner's family characters | the name of any other player |

A name that cannot be told to be the owner's is covered before the picture
is saved.

## Alternatives considered

- Keep decision 0025, no UI at all: such a picture cannot be taken while the
  game is played, and a user's own screen always has that UI.

## Consequences

- The app ships the owner's four screenshots, in
  `docs/research/ui-layout/screenshots/`
  ([app-screens.md](../app-screens.md), "Screenshots to take").
- In two of them a small blue name beside an NPC is blurred: it could not be
  told to be the owner's.
- The three copies of the first screenshot in `docs/research/ui-layout/`
  (`backdrop.png`, `backdrop.jpg`, `backdrop-3440x1440.webp`) show the chat
  and other players' names, so they do not follow this rule either. The
  owner decides what happens to them; the app does not use them.
- A screenshot that research needs to show more of the UI is described in
  text, not saved here.
