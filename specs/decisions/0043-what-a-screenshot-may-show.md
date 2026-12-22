# 0043: What a screenshot in the project may show

Status: accepted
Date: 2026-12-22
Decided by: project owner (this record written by the agent)

## Context

[Decision 0025](0025-screenshots-without-game-ui.md) said a game screenshot
in the project shows no UI at all. The owner took the app's screenshots on
2026-12-18 with part of the game's UI in them, and said on 2026-12-22 why,
and what they may show: that UI is on every user's own screen ("users will
always have it"). This record supersedes 0025.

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
| the owner's own names, and the names of the owner's family characters | the name of any other player |

Written by the agent from the owner's answers, not in the owner's words:
the examples in the right column, and this sentence: a name that cannot be
told to be the owner's is covered before the picture is saved. The agent
blurred such a name in two of the pictures, and the owner said of it on
2026-12-22: "You are actually correct, I didn't notice a guildie was there.
I will retake the screenshots when I have some time".

Open point: the four pictures show the tag of the owner's guild over the
owner's own character. The owner approved the pictures, but has not said in
words that the guild's name may show. Default: it stays. The other option:
it is covered, or left out of the pictures taken again.

## Alternatives considered

- Keep decision 0025, no UI at all: such a picture cannot be taken while the
  game is played, and a user's own screen always has that UI.

## Consequences

- The app ships the owner's four screenshots, in
  `docs/research/ui-layout/screenshots/`
  ([app-screens.md](../app-screens.md), "Screenshots to take").
- In two of them, 2560 x 1440 and 1600 x 900, the name of a guild member
  beside an NPC is blurred. The owner takes those again.
- The three copies of the first screenshot in `docs/research/ui-layout/`
  (`backdrop.png`, `backdrop.jpg`, `backdrop-3440x1440.webp`) show the chat
  and other players' names, so they do not follow this rule either. The
  owner decides what happens to them; the app does not use them.
- A screenshot that research needs to show more of the UI is described in
  text, not saved here.
