# Musa Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 2028 Musa's Resolve, 2007 Crosscut IV, 2025 Flow: Backflow, 2014 Searing Slam III, 2026 Inferno Slash, 2021 Flow: Dash Slash, 2003 Spinner IV, 2022 Twister, 2020 Pyrostorm III, 1989 Counter Assassination, 2017 Projection III, 2023 One Step Back, 2818 Quick Shot, 424 Mountain Divide, 4029 Storm Slash, 6122 Elvia: Immovable Path, 2007 Crosscut IV, 2022 Twister, 2817 Pouncing Dragon. 8.89 s, 815 405% damage, 91 672 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 2024 Flow: Double Down: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 4029 Storm Slash: cannot follow Crust Crusher IV (exit); put a wait before it | `our data` | both combos go from Crust Crusher to Storm Slash, and our data has no such way in; 2027 Flow: Low Blow may come between |
| 2007 Crosscut IV, row "Crosscut (attack 2)": sheet 15 516%, ours 11 248% | `our data` | the sheet counts 2 hits of 3555% (tooltip: 2) and 3 hits of 2802% (tooltip: 1); the app has fewer hits |
| 2025 Flow: Backflow, row "Flow: Backflow": sheet 24 426%, ours 18 822% | `our data` | the sheet counts 2 hits of 8010% (tooltip: 2) and 3 hits of 2802% (tooltip: 1); the app has fewer hits |
| 2026 Inferno Slash, row "Inferno Slash": sheet 28 750%, ours 23 146% | `our data` | the sheet counts 2 hits of 10172% (tooltip: 2) and 3 hits of 2802% (tooltip: 1); the app has fewer hits |
| 2023 One Step Back, row "One Step Back": sheet 18 644%, ours 13 040% | `our data` | the sheet counts 2 hits of 5119% (tooltip: 2) and 3 hits of 2802% (tooltip: 1); the app has fewer hits |
| A, time of a step: 9 of 14 within 10%; most apart: Crust Crusher (sheet 0.83 s, ours 3.00 s), Searing Slam (sheet 0.47 s, ours 0.62 s), Mountain Divide (sheet 0.38 s, ours 0.51 s), Flow: Backflow (sheet 0.43 s, ours 0.52 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 5. All are in the table of times of the overview |
| B, time of a step: 9 of 13 within 10%; most apart: Crust Crusher (sheet 0.83 s, ours 3.00 s), Mountain Divide (sheet 0.38 s, ours 2.03 s), Flow: Backflow (sheet 0.43 s, ours 0.84 s), Searing Slam (sheet 0.47 s, ours 0.62 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 4. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3160 Absolute: Carver | 3 450 | 2 300 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3230 Absolute: Charged Stub Arrow | 4 710 | 0 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1989 Counter Assassination | 2 888 | 1 444 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1999 Crescent Blade Training V | 7 570 | 1 514 | `variant`: basic attacks |
| 3162 Absolute: Divider | 6 552 | 2 502 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3163 Absolute: Dragon Bite | 9 665 | 1 768 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3164 Absolute: Dragon Claw | 10 452 | 6 600 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1987 Flame Rush | 2 082 | 0 | `our data`: no attack was read |
| 3172 Absolute: Gale | 7 882 | 4 926 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3168 Absolute: Lunar Slash | 7 512 | 3 756 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3153 Absolute: Slice | 10 335 | 3 180 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2003 Spinner IV | 33 848 | 11 320 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1451 Ultimate: Nemesis Slash | 13 104 | 0 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Open questions

- None of the mechanics; only the way from Crust Crusher to Storm Slash.
