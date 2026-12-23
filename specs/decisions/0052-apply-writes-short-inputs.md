# 0052: Applying a layout writes inputs short, as the picture draws them

Status: accepted
Date: 2026-12-23
Decided by: project owner

## Context

[Decision 0051](0051-full-screen-fills-the-window-and-short-inputs.md) draws
an input short on a layout ("SFT+E") and saves it long ("Shift + E").
[Decision 0050](0050-apply-writes-the-input-guide.md) writes the texts a
layout sets into the game. Together they wrote the long form, so the game did
not match the picture. Asked which form to write, the owner chose the short
one (2026-12-23).

## Decision

1. Applying a layout writes each text as the picture draws it: an input the
   app knows for the skill is short, the user's own note is as it was written.
2. This replaces "Only what is drawn is short" in decision 0051, point 3, for
   the game's files only. Saved items and the research files keep the long
   form.
3. Which texts are written does not change (decision 0050, points 1 and 2).

## Alternatives considered

- Write the long form: the game shows another text than the picture.
- Shorten the user's own notes too: the app would change what the user wrote.

## Consequences

- A character with the long form from an earlier apply gets the short one the
  next time the layout is applied.
- If "SFT" becomes shorter, the game has the old text until the layout is
  applied again.
