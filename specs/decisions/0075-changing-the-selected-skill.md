# 0075: The selected skill has its hits and Clone in its bar, not Earlier and Later

Status: accepted
Date: 2026-12-27
Decided by: project owner asked for it (chat, 2026-12-27): points 1 to 3. The
agent chose the points marked "agent"

## Context

The hits of a skill could be changed only by dragging its bar in the Timeline
([decision 0073](0073-dragging-a-skill-in-the-timeline.md)), which is closed at
first. Earlier and Later moved a skill one place at a time, which dragging does
better with a mouse, but on a phone and with the keyboard they were the only way.

## Decision

1. The bar of the selected skill has a field "Hits". It offers the same numbers
   as the skill's bar in the Timeline (decision 0073, points 2 to 5), so a skill
   can be changed in either place, also with the Timeline closed.
2. The bar has a button "Clone".
3. Earlier and Later are gone.
4. So that a skill can still be moved without a mouse (agent): on a touch screen
   the selected skill is dragged with a finger, and a swipe over any other skill
   scrolls the page. The left and right arrow keys move the selected skill one
   place when the focus is on it. This replaces "Skills move with Earlier and
   Later; there is no dragging on a phone" in point 6 of
   [decision 0039](0039-how-the-combo-builder-checks-a-combo.md).
5. Clone puts the copy right after the skill, with the same number of hits when
   the skill after it allows that, and without the wait before it. The copy is
   then the selected skill (agent).
6. A skill with one number of hits shows it, "3 of 3", and the field is "not
   available". One with no hits, or whose file does not say when they land, shows
   a dash (agent).

## Alternatives considered

- **Minus and plus buttons for the hits.** They do not show which numbers the
  game allows, and those have gaps: 0, 2 or 4 of 4.
- **Clone at the end of the combo.** Pressing the skill in the lists already
  adds it there.
- **No other way to move a skill.** On a phone a skill could then only be
  removed and added again at the end.

## Consequences

- A copy of a skill is usually on cooldown right after it: it turns grey, or
  gets a wait with "Allow waits" on, until it is moved.
- On a phone the bar is one row higher: the hits, then Clone and Remove.
- `app-screens.md` and `design-standard.md` are updated with the code. No mock
  was drawn: the owner asked for it to be built.
