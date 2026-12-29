# Musa Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

**None.** Nothing that changes a combo was found: no skill asks for a buff, a counter or a form in its ways in, except the held arrows below. Looked at: all tooltips, passives, marker buffs and ways in of the client.
What comes nearest, all plain or fixed:

- The blade effect of 2007 Crosscut, 2023, 2025 and 2026 is always on once Projection III is learned (2802% x1, max 4 hits).
- 3161 Absolute: Stub Arrow holds arrows for 180 s; its cooldown starts after the last one.
- The buff "Musa's Soul" (1110) gives WP only.

## Combos

Both combos are from the class sheet (S71), whose names give the players.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Musa Gatekeep Propaganda Combo by Not Wakarad | Not Wakarad | S71, [sheet](https://docs.google.com/spreadsheets/d/1m9ioQv85J3tI2HMdV3kktPr3eKJequl2OAyv5gYpc_w/edit), tab `2/7/26`, row 9 | tab dated 2/7/26 | 9.10 s | 786 308% with critical hits | sure: the author wrote it in a note |
| **B** | Musa Gatekeep Propaganda Combo by Wakarad without | Wakarad | S71, [sheet](https://docs.google.com/spreadsheets/d/1m9ioQv85J3tI2HMdV3kktPr3eKJequl2OAyv5gYpc_w/edit), tab `2/7/26`, row 15 | tab dated 2/7/26 | 6.78 s | 214 657% base, 598 504% with critical hits | `unverified`: read from the formula |

**A**: 2028 Musa's Resolve, 2003 Spinner IV, 2014 Searing Slam III, 2007 Crosscut IV, 2025 Flow: Backflow, 6468 Eradicate, 2026 Inferno Slash, 2021 Flow: Dash Slash, 2022 Twister, 2020 Pyrostorm III, 2017 Projection III, 2024 Flow: Double Down, 2023 One Step Back, 2011 Crust Crusher IV, 4029 Storm Slash, 424 Mountain Divide, 3165 Absolute: Blind Thrust, 3166 Absolute: Nemesis Slash.

**B**: 2028 Musa's Resolve, 2003 Spinner IV, 2014 Searing Slam III, 2007 Crosscut IV, 2025 Flow: Backflow, 2026 Inferno Slash, 2021 Flow: Dash Slash, 2022 Twister, 2020 Pyrostorm III, 2023 One Step Back, 2011 Crust Crusher IV, 4029 Storm Slash, 424 Mountain Divide.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 2028 Musa's Resolve, 2025 Flow: Backflow, 2014 Searing Slam III, 2007 Crosscut IV, 2020 Pyrostorm III, 2026 Inferno Slash, 2021 Flow: Dash Slash, 2023 One Step Back, 2022 Twister, 2003 Spinner IV, 2011 Crust Crusher IV, 2017 Projection III, 2024 Flow: Double Down, 2014 Searing Slam III, 2025 Flow: Backflow, 2817 Pouncing Dragon. 8.91 s, 938 102% damage, 105 287 %/s (made again on 2026-12-28, without Elvia skills, decision 0083).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 2024 Flow: Double Down: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 4029 Storm Slash: cannot follow Crust Crusher IV (exit); put a wait before it | `our data` | both combos go from Crust Crusher to Storm Slash, and our data has no such way in; 2027 Flow: Low Blow may come between |
| 2007 Crosscut IV, row "Crosscut (attack 2)": sheet 15 516%, ours 23 662% | `our data` | the sheet counts 2 hits of 3555%, 3 hits of 2802% (at most 4); the app has fewer hits |
| 2025 Flow: Backflow, row "Flow: Backflow": sheet 24 426%, ours 27 228% | `our data` | the sheet counts 2 hits of 8010%, 3 hits of 2802% (at most 4); the app has fewer hits |
| 2026 Inferno Slash, row "Inferno Slash": sheet 28 750%, ours 31 552% | `our data` | the sheet counts 2 hits of 10172%, 3 hits of 2802% (at most 4); the app has fewer hits |
| 2023 One Step Back, row "One Step Back": sheet 18 644%, ours 21 446% | `our data` | the sheet counts 2 hits of 5119%, 3 hits of 2802% (at most 4); the app has fewer hits |
| A, time of a step: 9 of 14 within 10%; most apart: Crust Crusher (sheet 0.83 s, ours 3.00 s), Searing Slam (sheet 0.47 s, ours 0.62 s), Mountain Divide (sheet 0.38 s, ours 0.51 s), Flow: Backflow (sheet 0.43 s, ours 0.52 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 5. All are in the table of times of the overview |
| B, time of a step: 9 of 13 within 10%; most apart: Crust Crusher (sheet 0.83 s, ours 3.00 s), Mountain Divide (sheet 0.38 s, ours 2.03 s), Flow: Backflow (sheet 0.43 s, ours 0.84 s), Searing Slam (sheet 0.47 s, ours 0.62 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 4. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3160 Absolute: Carver | 3 450 | 2 300 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3230 Absolute: Charged Stub Arrow | 4 710 | 4 710 | counted in full since 2026-12-28, only out of Stub Arrow |
| 1989 Counter Assassination | 2 888 | 1 444 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1999 Crescent Blade Training V | 7 570 | 1 514 | `variant`: basic attacks |
| 3162 Absolute: Divider | 6 552 | 2 502 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3163 Absolute: Dragon Bite | 9 665 | 1 768 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3164 Absolute: Dragon Claw | 10 452 | 3 852 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3153 Absolute: Slice | 10 335 | 2 385 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2003 Spinner IV | 33 848 | 22 584 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1451 Ultimate: Nemesis Slash | 13 104 | 9 360 | right: its 3 attacks of 3120%, right after Nemesis Slash, confirmed in the game (the owner, 2026-12-28). The tooltip's 1248% x3 is for the rank before |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Read again: Musa's Soul (buff 1110, 30 s) opens a way into 2007 Crosscut, and nothing asks for it in an attack | files | group 516 |
| Crust Crusher or Mountain Divide (Shift+F) and Storm Slash are used in turn | player | S227, 2025-09-14: Shift+F, then Storm Slash and Shift+F |

**C**, Borsty, S227, in keys: Shift+Q, A/D+LMB, S+LMB, F, Space, 2021 Flow: Dash Slash on the hotkey, W+E, S+E, Shift+LMB, A/D+RMB, S+F, Shift+F, or 4029 Storm Slash and Shift+F in the next pass.

The combos of this page scored again with the app of 2026-12-27: A 13.68 s, 69 845 %/s (1 break); B 11.73 s, 66 194 %/s (1 break); Ours 10.20 s, 95 422 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing: still no mechanic.

**Buffs, 2026-12-29** (`computed`): the All AP +20 that 3172 sets off (Ultimate: Gale, 423) counts ([decision 0087](../../../specs/decisions/0087-ap-and-monster-dp-of-passives.md)). No combo of this page changes, nor the best of the generator, 106 810 %/s at 10 s. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- None of the mechanics; only the way from Crust Crusher to Storm Slash.
