# 0087: AP and monster DP that a passive gives for a time count too

Status: accepted
Date: 2026-12-29
Decided by: project owner (2026-12-29); written by an agent

## Context

[0060](0060-class-passives-in-a-combo.md), point 1, leaves out the AP of a
passive (the owner) and the monster's DP (the agent's reading). For a passive that is always on that is right: a
typed AP has it already. A passive that a skill sets off for a time is another case: it is not in the AP the
player types, and the same value from a skill's own buff counts.
[uncounted-buffs.md](../../docs/research/game-files/uncounted-buffs.md) has the passives.

## Decision

Changes point 1 of 0060:

1. A passive **for a time** also counts for All AP, typed AP and monster DP. It counts like a buff of the
   skills in its `by`: beside a skill's buff of the same value the higher counts.
2. The AP of a passive that is **always on** stays out.
3. The passives: Berserker 329 (-20, 10 s, hits of 2895 and 5425); Musa 423 (All AP +20,
   10 s, 3172 and 4755); Dosa Awakening 8769 (All AP +22, 5 s, 10 skills); Dosa Succession 8745 (All AP +20 at
   each level of fog); Tamer 361 (Magic AP +22, 10 s, hits of 2923).
4. The monster DP -20 of Dosa's Elemental Circle needs a buff tied to a state and stays out.

## Alternatives considered

- Leaving 0060 as it is: Musa Succession and both Dosa stay about 6 to 8% too low.
- Writing these as buffs of the skills in `overrides.json`: it would go around an accepted decision.

## Consequences

`computed`, best of the generator at 10 s, %/s:

| spec | before | with it | |
|---|---|---|---|
| Berserker Awakening | 103 090 | 103 090 | 0 |
| Berserker Succession | 91 660 | 91 660 | 0 |
| Musa Awakening | 106 810 | 106 810 | 0 |
| Musa Succession | 87 746 | 93 249 | +6.3% |
| Dosa Awakening | 58 077 | 62 770 | +8.1% |
| Dosa Succession | 66 428 | 70 757 | +6.5% |
| Tamer Awakening | 100 656 | 100 656 | 0 |
| Tamer Succession | 90 098 | 90 894 | +0.9% |

Changed with it: `game_files_passives.py`, `class-passives.json`,
[dps-method.md](../dps-method.md), "Passives", [class-mechanics.md](../class-mechanics.md) (Dosa, both) and
[class-passives.md](../../docs/research/damage/class-passives.md).
