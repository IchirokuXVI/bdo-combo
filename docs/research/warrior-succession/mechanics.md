# Warrior Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Warrior's Spirit

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | always on (4062, the passive of the Succession) |
| most, and how long | - |
| what it changes | an extra attack of 3032% x1 with Slash, Prime: Forward Slash and Deep Ground Slash |
| used up or runs out | - |
| when it does not work | - |
| what the app does today | counted: Prime: Forward Slash does 5049 + 3032 = 8081% in the app |
| source of each value | tooltip of 4062 |

## Combos

Both are from the class sheet (S71), by its author. No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Infinite Combo | lekekz | S71, [sheet](https://docs.google.com/spreadsheets/d/1YRBl2pHEGMxBxiyY7RRhE4JsVhKQYRLla-MvdpjvirI/edit), tab `9/7/26`, row 9 | tab dated 9/7/26 | 9.42 s | 259 018% base, 723 955% with critical hits | sure: the author wrote it in a note |
| **B** | Bread and Butter | lekekz | S71, [sheet](https://docs.google.com/spreadsheets/d/1YRBl2pHEGMxBxiyY7RRhE4JsVhKQYRLla-MvdpjvirI/edit), tab `9/7/26`, row 10 | tab dated 9/7/26 | 4.28 s | 126 352% base, 353 154% with critical hits | sure: the author wrote it in a note |

**A**: 4084 Prime: Spinning Slash IV, 4088 Prime: Ground Slash IV, 388 Severing Thrust, 4069 Prime: Counter, 4093 Prime: Scars of Dusk III, 4126 Prime: Forward Slash III, 4084 Prime: Spinning Slash IV, 4088 Prime: Ground Slash IV, 4128 Prime: Heavy Strike III, 4091 Prime: Ground Smash IV.

**B**: 4084 Prime: Spinning Slash IV, 4088 Prime: Ground Slash IV, 388 Severing Thrust, 4069 Prime: Counter, 4093 Prime: Scars of Dusk III.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 4069 Prime: Counter, 4093 Prime: Scars of Dusk III, 4078 Prime: Solar Flare, 4084 Prime: Spinning Slash IV, 4088 Prime: Ground Slash IV, 4126 Prime: Forward Slash III, 388 Severing Thrust, 4126 Prime: Forward Slash III, 2838 Absolute: Sideways Cut, 4126 Prime: Forward Slash III, 4091 Prime: Ground Smash IV, 4068 Prime: Earth Tremor, 4126 Prime: Forward Slash III, 4128 Prime: Heavy Strike III, 4078 Prime: Solar Flare, 4084 Prime: Spinning Slash IV, 4126 Prime: Forward Slash III, 2838 Absolute: Sideways Cut, 2844 Absolute: Shield Charge. 8.80 s, 774 282% damage, 88 022 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| 4084 Prime: Spinning Slash IV, row "P: Spinning Slash+Jump Slash": sheet 39 904%, ours 19 952% | `our data` | the sheet counts 2 times the tooltip; the app has fewer hits |
| 4126 Prime: Forward Slash III, row "P: Forward Slash": sheet 24 243%, ours 8 081% | `our data` | the sheet counts three slashes with their extra attack, 3 times 8081%; the app one |
| 4128 Prime: Heavy Strike III, row "P: Heavy Strike": sheet 30 483%, ours 24 371% | `our data` | the sheet counts 4 hits of 4572% (tooltip: 2) and 3 hits of 4065% (tooltip: 3); the app has fewer hits |
| A, time of a step: 2 of 10 within 10%; most apart: P: Ground Smash (sheet 0.68 s, ours 2.36 s), P: Heavy Strike (sheet 1.35 s, ours 0.69 s), P: Forward Slash (sheet 1.07 s, ours 0.43 s), P: Counter (sheet 0.35 s, ours 0.77 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 8. All are in the table of times of the overview |
| B, time of a step: 1 of 5 within 10%; most apart: P: Scars of Dusk (sheet 1.08 s, ours 1.78 s), P: Spinning Slash+Jump Slash (sheet 1.27 s, ours 0.73 s), P: Counter (sheet 0.35 s, ours 0.71 s), Severing Thrust (sheet 0.82 s, ours 0.71 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 4. All are in the table of times of the overview |
| 2838 Absolute: Sideways Cut: we repeat it, no player does | `our search` | cooldown 0 s, 1 959% a use: it is ready again within the combo, and the search takes it |
| 4078 Prime: Solar Flare: we repeat it, no player does | `our search` | cooldown 5 s, 5 632% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 4069 Prime: Counter | 21 372 | 10 686 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2831 Absolute: Slash | 6 096 | 4 556 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 4070 Prime: Take Down | 3 676 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The extra attack of 3032% has no condition but the passive | files | 4062 |
| The app counts it: 8081% for Prime: Forward Slash | computed | 5049 + 3032 |

**C**, Borsty, S213, in keys: S+RMB, S+E, LMB+RMB, S+C, Shift+LMB, S+LMB, S+E, Shift+F (held for 2 skills), C.

The combos of this page scored again with the app of 2026-12-27: A 9.92 s, 59 002 %/s; B 4.77 s, 68 696 %/s; Ours 8.80 s, 88 022 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing.

**Buffs, 2026-12-29** (`computed`): 1330 gives the Critical Hit Rate +100% for 3 s of 4064. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- No second player was found.
