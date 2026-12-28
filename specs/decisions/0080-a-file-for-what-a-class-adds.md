# 0080: What a class's mechanic adds to a skill is in a file of its own

Status: proposed
Date: 2026-12-28
Decided by: agent, while building part 2 of plan 30; the owner has not
confirmed it

## Context

Some classes have a helper, a shard or a flower that is always there and makes
a skill do more: Heuklang attacks with 8 skills of Tamer Awakening, 933% a hit.
The game's files hold those attacks under the helper, not under the skill, so
`game-skills.json` does not have them and the app counted too little
([decision 0065](0065-class-mechanics-in-a-combo.md),
[class-mechanics.md](../class-mechanics.md)).
[`overrides.json`](0056-our-own-values-over-the-game-files.md) is not the place:
it needs a patch note or a test of the owner, replaces a whole field of a skill,
and cannot add a hit.

## Decision

1. The values are in one file written by hand,
   `docs/research/damage/class-mechanics.json`, by class and spec. The engine
   reads values and never knows a class (decision 0065, point 2).
2. An **addition** is hits of a given percentage that come with a skill. They
   land spread over the skill's own hits: of a use left after n of its N own
   hits, `floor(added × n / N)` have landed.
3. A **stronger** version that is always on multiplies the skill's own hits,
   not its additions.
4. Additions take the skill's own critical hit bonus and buffs, as the class
   sheets count them.
5. Each value has a reason a user can read, and the skill whose tooltip gives
   its percentage, or the link of the class sheet where only that has it
   ([decision 0076](0076-figures-only-a-class-sheet-has.md)). The tooltip comes
   before the sheet.
6. What is always up in a normal rotation counts always, from the first skill.

Example: Rising Dragon (2802) of Mystic Awakening does 8723% x2, and with a
Martial Spirit Shard the Sea Dragon adds 12 597%. It counts
17 446 + 12 597 = 30 043%. Left after its first hit it counts 8723%.

## Alternatives considered

- `overrides.json`, or changing the tooltip lines in `game-skills.json`: the
  hits would look like the skill's own, and the original value would be gone
  (decision 0078, point 1).
- `sheet-figures.json`: only for hits the files have with no damage, and only
  with a sheet as the source.
- A helper as something of its own with a time: more exact by a fraction of a
  second, for damage that comes in any case.
- The percentages of the sheets where the tooltip gives another number of hits
  (Nova Succession: 12 hits for Entangling Icy Thorns where the tooltip gives 4):
  decision 0076, point 3 puts the tooltip first. A test in the game settles it.

## Consequences

A patch can change a percentage: `research_data.py` fails when the named
tooltip no longer has it. The factors and numbers of hits that come from a sheet
are checked by nobody but a test in the game.
