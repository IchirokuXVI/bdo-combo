# 0060: Class passives count in a combo

Status: accepted
Date: 2026-12-24
Decided by: project owner (2026-12-24). Points 1 to 5 are the owner's; points 6
to 10 were defaults the agent took, which the owner accepted the same day.
Point 6 changed by [0084](0084-gear-as-ticks.md), 2026-12-28: a typed stat replaces the always-on passives
Point 1 changed by [0087](0087-ap-and-monster-dp-of-passives.md), 2026-12-29: AP and monster DP of a passive for a time count
Point 7 would be changed by [0099](0099-a-skill-gains-from-its-own-buffs.md) (`proposed`), 2027-01-01: the skill's own later hits gain too

## Context

Many classes have passives that change a skill's percent
([class-passives.md](../../docs/research/damage/class-passives.md)). Some are
always on, some are set off by certain skills or sequences. The app counts only
Succession Ninja's 13% attack speed. A class scored from the game's files gets
none, so its figures are too low and its times too long.

## Decision

1. **Which passives:** those that change a skill's percent: critical hit rate and
   damage, back, down, air and all special attack damage, attack speed and
   casting speed. Not AP. The monster's DP, which works through AP, is left out in
   the same way (agent's reading).
2. **The ranks of a passive add up.** Zephyr is 20 ranks of +0.5%: +10%.
3. **Casting speed is worth the same as attack speed.**
4. **The combo builder knows which skills set off a passive** that lasts a time,
   also when it takes a sequence of them.
5. **The Parameters tab shows the passives** of the class and spec of the combo.
   Where in the tab and how it looks is not decided: no mock has them.
6. **Always on** ones add to attack speed and critical rate in every step. They
   are the "Class" column of [0058](0058-parameters-typed-before-consumables.md),
   point 7, which for Succession Ninja stays 13%. Until Parameters is built they
   add to the 20% of [0057](0057-scoring-a-class-from-the-game-files.md) and to
   the 63% of [0053](0053-turning-buffs-into-damage.md).
7. **For a time:** as a buff of a skill
   ([0055](0055-what-each-buff-does-to-a-combo.md)). It starts once an attack of
   the skill has landed, or with the use when the skill has none. It counts for
   the skills that start after that, for its own length. Beside a buff of a skill
   that gives the same, the higher counts. A buff that gives both attack and
   casting speed counts once.
8. **Stacking ones** climb the levels the data gives for each use (`by`), from the
   highest level still up. Each level has its own value and length. At the
   highest a use only renews it.
9. **Burning Moxie** (Awakening Warrior) counts as with 5 or more enemies near:
   +15%.
10. **Not counted:** a passive with `counted: false` in the data, with the reason
    beside it. Down and air attack damage is in the data and gives nothing while
    0% of the hits are such attacks (0053).

This replaces "Nothing else is assumed" in point 1 of 0057 (`proposed`) and
settles the open point of 0058 on other classes.

## Worked examples

`computed` by hand on 2026-12-24 with points 6 to 8, before Parameters. A trial of
the app's code, not kept, gave the same numbers.

**Always on.** Hashashin Succession, `5493 5673 5679 5666`, the example of
[dps-method.md](../dps-method.md), "A class from the game's files". Pilgrim of the
Sands gives +7%, so the attack speed is 27%.

| step | 60ths at +20% | 60ths at +27% | time_s at +27% |
|---|---|---|---|
| 5493 | 147.787 | 177.344 / 1.27 = 139.641 | 2.420 |
| 5673 | 28.889 | (2 + 23 / 1.5) × 2 / 1.27 = 27.297 | 0.473 |
| 5679 | 38.105 | (4 / 1.15 + 20 / 1.3 + 4) × 2 / 1.27 = 36.004 | 0.624 |
| 5666 | 125.445 | 59.570 + 62.4 = 121.970 | 2.114 |

Duration 324.912 × 1.04 / 60 = 5.632 s, damage 199456.11 as before, 35416 `%/s` in
place of 33822.

**Stacking.** Guardian Awakening, `5180 5168 5123`. Dragon's Calling: critical rate
+5% a stack for 20 s; Scalding Thorn (5180) and Infernal Steps (5168) give 2 stacks
each.

| step | stacks up | damage |
|---|---|---|
| 5180 | 0 | 4599 × 2 × (1 + 1.795 × 0.63) = 19599.56 |
| 5168 | 2 | 1847 × 2 × 2.795 = 10324.73: its own critical +50% makes it 100% |
| 5123 | 4 | 1548 × (1 + 1.795 × (0.63 + 0.20)) = 3854.29 |

## Alternatives considered

- Counting timed passives as always on: too high for the first skills, and it
  hides that a sequence matters.
- Adding a timed passive to a skill's buff when the game's files have them in
  different stacking groups. Not chosen: 0055, point 6, says the higher counts,
  and nothing was tested in the game.
- The list in the Combo tab, beside Buffs: drawn and turned down by the owner on
  2026-12-24, for the Parameters tab.

## Consequences

- The DPS of a class with such a passive goes up, and an attack speed passive makes
  its times shorter. A combo may then reach a skill before it is ready.
- Succession Ninja does not change: its 13% is counted already.
- Building this changes the attack speed row, "What counts" and the worked example
  of `dps-method.md`, with the test that holds it, and the +20% in
  [app-screens.md](../app-screens.md).
