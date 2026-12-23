# 0049: Times and links may come from the game's files

Status: proposed
Date: 2026-12-23
Decided by: (waiting for the project owner)

## Context

Decision [0003](0003-combo-build-rules.md) asks that every time and link was
seen in footage. The files give both for every skill, but read as they are they
do not match footage well enough: 32 or 33 of 49 measured times are within 2 frames or
5%; the limit is 90%. With one rule that is not in the files but that a separate
recording confirmed (a speed change during a hit's freeze is lost), Ninja's own
recordings pass: 48 or 49 of 53. Two Ninja videos (14 of 36) and one of
Kunoichi (8 of 19) do not
([`check-ninja.md`](../../docs/research/game-files/check-ninja.md)).

## Decision

1. **Links** may come from the files now. A pair is allowed when the files
   have a way out for it, and `not sure` when a condition is not understood.
   This changes point 5 of 0003.
2. **Times** come from the files only for a class whose check passes: within
   2 frames or 5% for at least 90% of the measured pairs. Until then a time
   from the files is shown as `estimated`, and footage wins where it exists.
3. A pair whose measured time is shorter than the files allow is listed as
   not explained. It is not corrected by hand.
4. A time from the files is the earliest possible one. The margin for a
   human stays 4% (0003, point 3) until it is measured again against the
   files' times.
5. The attack speed used is written with every result.

## Alternatives considered

- Replace footage everywhere now: Blade Spin would be 5 to 8 frames wrong.
- Keep footage only: classes other than Ninja stay without times.

## Consequences

Combos of a class without footage become possible, marked as estimated.
When accepted, 0003 stays as it is, points 1, 2 and 5 of it apply to footage
only, and `ninja-succession-timings.md` says which source each time has.
