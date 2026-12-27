# 0076: A figure that only a class sheet has counts

Status: accepted
Date: 2026-12-27
Decided by: the owner (chat, 2026-12-27), who gave points 1 and 2; the points
marked "agent" are how it was built

## Context

A class sheet is the Google Sheet a player keeps for a class, with the damage
and time of its skills ([S71](../../docs/research/sources.md)). Most of its
figures can be checked against the tooltip or the game's files. Some are nowhere
else: the damage of 12 arrows of Ranger's Prime: Razor Wind, or what a skill does
while it is on cooldown. Without them the app counts too little, or nothing.
[Decision 0056](0056-our-own-values-over-the-game-files.md) accepts only patch
notes and the owner's own tests as the source of a value we set.

## Decision

1. **The figure counts.** Where the tooltip and the game's files give none, the
   app uses the class sheet's.
2. **Only the Skills page says so.** The combo builder, its Generator tab and
   its suggestions show such a figure like any other, with no note.
3. A figure read from the tooltip or the files comes before the sheet's, and so
   does one the owner has measured: the sheet's is then taken out (agent; the
   owner was told so before saying yes).
4. The figures are in one file written by hand,
   [`sheet-figures.json`](../../docs/research/damage/sheet-figures.json), each
   with the link of the sheet, the date it was read, and a reason a user can
   read. `research_data.py` fails when the game's files have changed under one
   (agent).
5. **The original value is kept** beside the one the app uses, wherever ours is
   from (owner). In `game-skills.json` that is `game` and `damage` of `sheet`.

The sheets' combos and times are still not imported (owner, 2026-12-25,
[`community-dps-sheets.md`](../../docs/research/community-dps-sheets.md)).

Example: Prime: Razor Wind IV (4193) fires 13 shots of 5211% and 26 Spirit
Arrows. The files give 953% for 14 arrows and nothing for the other 12. The
sheet says 953% for them too: 13 × 5211 + 26 × 953 = 92 521%, in place of
81 085%.

## Alternatives considered

- Leave the figure out until it is measured: the skill then counts too little,
  and the generator avoids what players use.
- A note in the combo builder too: the owner does not want it there.
- An entry in `overrides.json`: it replaces a whole field of a skill, never a
  hit of a piece (decision 0056, point 6).

## Consequences

An author's mistake becomes ours until someone tests it. Uses on cooldown and
effects that need a state still need their own rules in the engine before their
sheet figures can count.
