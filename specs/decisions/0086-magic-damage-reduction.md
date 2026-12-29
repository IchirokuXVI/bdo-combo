# 0086: A debuff of magic damage reduction counts for magic skills

Status: proposed
Date: 2026-12-29
Decided by: nobody yet; written by an agent for the owner

## Context

15 skills of Sorceress, Witch and Wizard say "Magic Damage Reduction -20" (one -15) for 5 or
10 s on hits ([uncounted-buffs.md](../../docs/research/game-files/uncounted-buffs.md)).
The app counts "All Damage Reduction" only (`monster_dp`), so these give nothing.
It is buff type 43 with kind 2, in stacking group 2012, apart from 2069 of the other.
Counting it needs a new field of `gives` and a new rule in the engine.

## Decision

1. `gives` gets `monster_magic_dp`, from type 43 with kind 2 and a line "Magic Damage
   Reduction" of the skill's own tooltip.
2. It lowers the monster's reduction as `monster_dp` does, the highest up at a time, and adds to it, as the
   two are in different stacking groups.
3. It counts for every skill of these classes, as a typed AP buff does
   ([dps-method.md](../dps-method.md), "Buffs in a class scored from the game's
   files"). A test should come first: AP and reduction may not follow the same rule.
4. For 2166 and 2212 the game's list has no such buff: they get it in `overrides.json`.

## Alternatives considered

- Reading it as `monster_dp`: the two would then share one place, and the lower would be lost.
- Leaving it out: the three classes stay too low beside the others.

## Consequences

A trial that read it as `monster_dp` on every skill, not kept (`computed`, best of the generator at 10 s, %/s):

| spec | today | with it | |
|---|---|---|---|
| Sorceress Awakening | 75 684 | 80 225 | +6.0% |
| Sorceress Succession | 91 165 | 96 270 | +5.6% |
| Witch Awakening | 60 299 | 62 064 | +2.9% |
| Witch Succession | 82 303 | 86 399 | +5.0% |
| Wizard Awakening | 68 981 | 72 409 | +5.0% |
| Wizard Succession | 84 878 | 89 003 | +4.9% |

To change if accepted: `game_skills_build.py`, `dpsMethod.ts`, [dps-method.md](../dps-method.md) and
[research-data-files.md](../research-data-files.md).
