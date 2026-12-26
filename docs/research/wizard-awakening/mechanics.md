# Wizard Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Keepers Marg and Arne

| field | value |
|---|---|
| kind | `choice` |
| built by, how much | 2250 Summon: Keeper Marg or 2246 Arne (6 s) |
| most, and how long | 1 of 2, 1 hour |
| what it changes | while either is out, 4 or more skills have the stronger form of their effect: 2242 Hellfire 2380% x4 in place of x2, 2235 Cataclysm 2380% x3 in place of x2, 2245 Bolide of Destruction 846% x3, 2228 Aqua Jail Explosion |
| used up or runs out | calling the other |
| when it does not work | none is out |
| what the app does today | too much: the app adds both forms for Hellfire, Cataclysm and Aqua Jail Explosion |
| source of each value | tooltips of 2228, 2235, 2242, 2245, 2246 and 2250; buffs 19113 and 19114 in groups 2300 and 2301 |

## Combos

Both are from the class sheet (S71), by its author. No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Medium Combo assuming cast speed buff up | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1sOur3Qnix173nGK16ObBNF2_2d0dIj9wl4zCE1vOwGI/edit), tab `12/2/26`, row 9 | tab dated 12/2/26 | 9.05 s | 249 883% base, 686 775% with critical hits | sure: the author wrote it in a note |
| **B** | Burst | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1sOur3Qnix173nGK16ObBNF2_2d0dIj9wl4zCE1vOwGI/edit), tab `12/2/26`, row 12 | tab dated 12/2/26 | 4.37 s | 133 015% base, 364 627% with critical hits | `unverified`: read from the formula |

**A**: 2231 Chilling Wave III, 2212 Lava Field, 4047 Lightning Spear, 2242 Hellfire IV, 2245 Bolide of Destruction III, 6464 Magma Bomb, 6770 Barrage of Water, 2235 Cataclysm IV, 2238 Water Sphere III, 2247 Flow: Aqua Bomb, 2251 Torrential Cascade, 2228 Aqua Jail Explosion IV.

**B**: 2231 Chilling Wave III, 2242 Hellfire IV, 2245 Bolide of Destruction III, 6464 Magma Bomb, 6770 Barrage of Water.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 3141 Absolute: Concentrated Magic Arrow, 3144 Absolute: Dagger Stab, 2242 Hellfire IV, 2235 Cataclysm IV, 2238 Water Sphere III, 2247 Flow: Aqua Bomb, 2251 Torrential Cascade, 2245 Bolide of Destruction III, 6464 Magma Bomb, 4047 Lightning Spear, 854 Magic Arrow V, 2750 Sage's Rage, 2170 Rain of Fire, 3140 Absolute: Multiple Magic Arrows, 2242 Hellfire IV, 2231 Chilling Wave III, 2235 Cataclysm IV, 2212 Lava Field. 8.83 s, 765 305% damage, 86 666 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 4047 Lightning Spear: cannot follow Lava Field (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| B, 2245 Bolide of Destruction III: cannot follow Hellfire IV (exit); put a wait before it | `not known` | the order of the combo is `unverified`, so this is a doubt, not an error |
| 2231 Chilling Wave III, row "Chilling Wave": sheet 42 798%, ours 32 326% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 2212 Lava Field, row "Lava Field": sheet 14 950%, ours 650% | `our data` | the sheet counts 23 hits of 650% (at most 23); the app has fewer hits |
| 2242 Hellfire IV, row "Hellfire (fast) into bolide/magma": sheet 24 181%, ours 28 941% | `mechanic` | 3 of 3 hits of 4887%, 2 of 2 hits of 2380%, 2 of 2 hits of 2380%; the sheet has 3 hits of 4887% and 4 of 2380%. The app adds the plain form and the stronger one; with a Keeper out only the stronger one comes |
| 2245 Bolide of Destruction III, row "Bolide of Destruction (fast) into magma": sheet 22 942%, ours 20 404% | `our data` | the sheet counts every hit of the tooltip; the app has fewer hits |
| 6464 Magma Bomb, row "Magma Bomb (fast)": sheet 25 106%, ours 12 590% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 2235 Cataclysm IV, row "Cataclysm": sheet 22 952%, ours 27 712% | `mechanic` | 2 of 2 hits of 7906%, 2 of 2 hits of 2380%, 1 of 3 hits of 2380%; the sheet has 2 hits of 7906% and 3 of 2380%. The app adds the plain form and the stronger one; with a Keeper out only the stronger one comes |
| 2228 Aqua Jail Explosion IV, row "Aqua Jail": sheet 26 154%, ours 32 436% | `mechanic` | 6 of 6 hits of 3312%, 3 of 3 hits of 2094%; the sheet has 6 hits of 3312% and 3 of 2094%. The app adds the plain form and the stronger one; with a Keeper out only the stronger one comes |
| A, time of a step: 3 of 12 within 10%; most apart: Hellfire (fast) into bolide/magma (sheet 0.80 s, ours 0.04 s), Bolide of Destruction (fast) into magma (sheet 0.60 s, ours 1.20 s), Aqua Jail (sheet 1.63 s, ours 2.19 s), Chilling Wave (sheet 1.40 s, ours 1.68 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 7 of the 9. All are in the table of times of the overview |
| B, time of a step: 0 of 5 within 10%; most apart: Hellfire (sheet 1.07 s, ours 2.62 s), Bolide of Destruction (fast) into magma (sheet 0.60 s, ours 1.20 s), Barrage of Water (sheet 0.88 s, ours 1.40 s), Chilling Wave (sheet 1.40 s, ours 1.68 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 5. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 2245 Bolide of Destruction III | 22 942 | 20 404 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3141 Absolute: Concentrated Magic Arrow | 2 900 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3132 Absolute: Fireball | 3 676 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2210 Flame Knot | 3 298 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3131 Absolute: Meteor Shower | 12 260 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3232 Absolute: Staff Attack | 5 667 | 1 889 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Open questions

- No second player was found.
