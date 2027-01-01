# 0099: A skill gains from its own buffs

Status: accepted
Date: 2027-01-01
Decided by: the owner asked for it and gave points 1 to 3 (chat, 2027-01-01), and accepted the record with the points marked "agent" the same day

## Context

What was up when a use started held for the whole use, so a skill never gained from a
buff it gave itself. A skill whose first hit lowers the monster's DP was counted too low
on its later hits. [0059](0059-how-skill-add-ons-count.md) (point 4) and
[0070](0070-what-a-buff-counts-for.md) (point 1) say that for add-ons, and
[0060](0060-class-passives-in-a-combo.md) (point 7) for passives.

## Decision

1. **A buff that the use gives counts for every hit of the use.** So does a passive for a
   time that is not a debuff.
2. **A buff that a hit gives counts for the hits after it.** So does an add-on, and a
   passive that gives a debuff: both start with the first hit.
3. **The hit that gives a buff does not gain from it.** Hits at the same moment are one
   (agent).
4. **Each later hit that gives the buff starts it again,** so it lasts from the last of
   them. Only the hits that carry the buff in the game's files do that, and every hit
   where the tooltip says "on hits" and no hit carries it. An add-on is not started again:
   the files do not say so (agent).
5. **The same buff never adds to itself;** the higher one counts, as before. Left early,
   only the hits that land give and gain
   ([0067](0067-leaving-a-skill-after-some-of-its-hits.md)). Used on cooldown, a skill
   gives no buff. Attack speed does not change the length of the use that gives it.
6. **Where the data does not say which hit does what, a skill gains nothing from its own
   buffs,** as before (agent). [own-buffs.md](../../docs/research/damage/own-buffs.md)
   lists these skills.
7. **`scripts/research/dps_method.py` is not kept up any more.** It is from the first
   research.

This changes 0059 (point 4), 0060 (point 7) and 0070 (point 1) where they say that the
skill itself does not gain.

## Alternatives considered

- **Count every "on use" buff from its moment in the files.** Of 154, 28 have no moment we
  could find and 5 start after some hits. The owner says such buffs are given at once.
- **Count the giving hit too.** The owner says it does not gain. To be tested.
- **An average over the use.** It would be wrong for every skill left early.

## Consequences

- The best combo of 10 s of most specs gains under 1%; Dosa Succession gains most. The
  figures of every spec are in [own-buffs.md](../../docs/research/damage/own-buffs.md).
- A buff that several hits give lasts longer after the skill starts, so fewer combos let
  it drop.
- `game-skills.json` has two new marks on a buff, `on_hit` and `unsure`
  ([research-data-files.md](../research-data-files.md), "A buff").
- The owner will test points 1 to 3 in the game. If a test says otherwise, this changes.
