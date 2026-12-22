# 0045: What a screenshot in the project may show

Status: accepted
Date: 2026-12-22
Decided by: project owner (this record written by the agent)

## Context

[Decision 0043](0043-what-a-screenshot-may-show.md) said a screenshot shows
no guild name, the owner's guild too. That row came from a misunderstanding.
The owner had answered "Guild names won't be shown in screenshots, blur them
for now" to a question about the guild name over the owner's own character,
and meant the name of a guild member that stood in two of the pictures. The
owner corrected it the same day. This record supersedes 0043 and changes
that one row; the rest is the same rule.

## Decision

In the owner's words, 2026-12-22:

- "Those screenshots show only the UI that cannot be hidden, since users
  will always have it"
- "The NPC name is fine to show. The player's names are either mine (which
  is fine to show) or from my family characters"
- "I activated the 'hide other adventurer's names' in the settings when
  taking the screenshots and I removed the chat so it isn't displayed"
- "the name of the guild on my character doesnt need to have blur, just the
  name of my guild mate"

As a rule, for any game screenshot saved in the project and pushed to
GitHub, also one embedded in another file:

| It may show | It must not show |
|---|---|
| the game UI that cannot be hidden | UI that can be hidden, such as the slots, the quest list and the windows |
| the names of NPCs | the chat |
| the owner's own names, and the names of the owner's family characters | the name of any other player, a member of the owner's guild too |
| the name of the owner's guild over the owner's own character | |

Written by the agent from the owner's answers, not in the owner's words:
the examples in the right column, and this sentence: a name that cannot be
told to be the owner's is covered before the picture is saved. The agent
blurred such a name in two of the pictures, and the owner said of it on
2026-12-22: "You are actually correct, I didn't notice a guildie was there.
I will retake the screenshots when I have some time".

## Alternatives considered

- Keep decision 0043, no guild name at all: the owner does not mind the
  name of their own guild being shown.
- Keep decision 0025, no UI at all: users always have that UI on their
  screen, so a picture with it shows the layout as the user will see it.

## Consequences

- The app ships the owner's four screenshots, in
  `docs/research/ui-layout/screenshots/`
  ([app-screens.md](../app-screens.md), "Screenshots to take"). They were
  made again from the owner's PNGs on 2026-12-22, without the blur over the
  owner's guild name.
- In two of them, 2560 x 1440 and 1600 x 900, the name of a guild member
  beside an NPC is blurred. The owner takes those two again.
- The versions of the four pictures with the guild name blurred, and the
  three copies of the first screenshot that decision 0043 removed, are still
  in the repository's history.
- A screenshot that research needs to show more of the UI is described in
  text, not saved here.

## Open questions

- A guild name that is not the owner's, with no player's name beside it: no
  picture has one, and the owner has not said. Default taken: it is covered,
  as a name that cannot be told to be the owner's.
