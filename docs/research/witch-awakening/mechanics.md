# Witch Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Keepers Gorr and Tett

| field | value |
|---|---|
| kind | `choice` |
| built by, how much | 2200 Summon: Keeper Gorr or 2204 Tett (6 s) |
| most, and how long | 1 of 2, 1 hour |
| what it changes | while either is out, 5 skills have the stronger form of their effect. 2189 Fissure Wave gets 6513% x2 and 6513% x2 more; also Equilibrium Break, Yoke of Ordeal, Voltaic Pulse and Thunder Storm |
| used up or runs out | calling the other |
| when it does not work | none is out |
| what the app does today | wrong in both directions: 2189 Fissure Wave, 2196 Voltaic Pulse and 2199 Yoke of Ordeal count only the plain form; 2182 Equilibrium Break and 2192 Thunder Storm count the plain and the stronger form together |
| source of each value | tooltips of 2182, 2189, 2192, 2196, 2199, 2200 and 2204; buffs 19115 and 19116 in groups 2302 and 2303 |

## Combos

Both are from the class sheet (S71), by its author. No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Cycle 1 of infinite combo | Resto | S71, [sheet](https://docs.google.com/spreadsheets/d/17_wX-I823GhTcgBfRgE4DdHCa0oErSu91ShZokinSfw/edit), tab `28/8/25`, row 9 | tab dated 28/8/25 | 7.98 s | 194 833% base, 531 923% with critical hits | sure: the author wrote it in a note |
| **B** | Medium Combo with fast Shift+LMB | Resto | S71, [sheet](https://docs.google.com/spreadsheets/d/17_wX-I823GhTcgBfRgE4DdHCa0oErSu91ShZokinSfw/edit), tab `28/8/25`, row 15 | tab dated 28/8/25 | 9.35 s | 664 540% with critical hits | sure: the author wrote it in a note |

**A**: 2166 Toxic Flood, 6462 Lightning Blast, 2196 Voltaic Pulse IV, 2164 Thorns of Denial, 2189 Fissure Wave IV, 2192 Thunder Storm III, 6774 Barrage of Lightning, 2182 Equilibrium Break IV.

**B**: 2166 Toxic Flood, 6462 Lightning Blast, 2196 Voltaic Pulse IV, 2164 Thorns of Denial, 2189 Fissure Wave IV, 2182 Equilibrium Break IV, 2192 Thunder Storm III, 6774 Barrage of Lightning, 6462 Lightning Blast, 2196 Voltaic Pulse IV.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 2192 Thunder Storm III, 6462 Lightning Blast, 3140 Absolute: Multiple Magic Arrows, 3144 Absolute: Dagger Stab, 2752 Sage's Thunder, 2185 Detonative Flow III, 6774 Barrage of Lightning, 2182 Equilibrium Break IV, 2192 Thunder Storm III, 3140 Absolute: Multiple Magic Arrows, 2185 Detonative Flow III. 7.86 s, 486 783% damage, 61 910 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| 2166 Toxic Flood, row "Toxic Flood": sheet 14 605%, ours 635% | `our data` | the sheet counts 23 hits of 635% (at most 23); the app has fewer hits |
| 2196 Voltaic Pulse IV, row "Voltaic Pulse (before S+F/Sh+Q/W+RMB)": sheet 29 844%, ours 11 718% | `mechanic` | the sheet has 4 hits of 5859% of the form with a Keeper, and 6408% more; the app has the plain form |
| 2189 Fissure Wave IV, row "Fissure Wave (Full)": sheet 32 940%, ours 14 802% | `mechanic` | the sheet has 4 hits of 6513% of the form with a Keeper, and 6888% more; the app has the plain form |
| 2192 Thunder Storm III, row "Thunder Storm (before W+RMB)": sheet 26 818%, ours 31 944% | `mechanic` | 2 of 2 hits of 8283%, 2 of 2 hits of 2563%, 2 of 4 hits of 2563%; the sheet has 2 hits of 8283% and 4 of 2563%. The app adds the plain form and the stronger one; with a Keeper out only the stronger one comes |
| 2182 Equilibrium Break IV, row "Equilibrium Break": sheet 28 446%, ours 43 874% | `mechanic` | 2 of 2 hits of 7714%, 1 of 1 hits of 7714%, 2 of 2 hits of 2652%; the sheet has the form with a Keeper: 3 hits of 7714% and 2 of 2652%. The app adds the plain form and the stronger one; with a Keeper out only the stronger one comes |
| A, time of a step: 4 of 8 within 10%; most apart: Equilibrium Break (sheet 1.57 s, ours 3.46 s), Fissure Wave (Full) (sheet 1.20 s, ours 1.06 s), Voltaic Pulse (before S+F/Sh+Q/W+RMB) (sheet 0.92 s, ours 1.05 s), Lightning Blast (sheet 0.65 s, ours 0.75 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 4. All are in the table of times of the overview |
| B, time of a step: 5 of 10 within 10%; most apart: Voltaic Pulse (sheet 0.98 s, ours 2.90 s), Equilibrium Break (before movement skills) (sheet 1.22 s, ours 1.82 s), Fissure Wave (Full) (sheet 1.20 s, ours 1.06 s), Voltaic Pulse (before S+F/Sh+Q/W+RMB) (sheet 0.92 s, ours 1.05 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 5. All are in the table of times of the overview |
| 2189 Fissure Wave IV: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 6 s, 14 802% a use), and our three combos leave it out: the search ranks others higher |
| 2164 Thorns of Denial: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 8 s, 24 416% a use), and our three combos leave it out: the search ranks others higher |
| 2166 Toxic Flood: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 15 s, 635% a use), and our three combos leave it out: the search ranks others higher |
| 3140 Absolute: Multiple Magic Arrows: we repeat it, no player does | `our search` | cooldown 3 s, 9 576% a use: it is ready again within the combo, and the search takes it |
| 2185 Detonative Flow III: we repeat it, no player does | `our search` | cooldown 5 s, 8 570% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3141 Absolute: Concentrated Magic Arrow | 2 900 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3132 Absolute: Fireball | 3 676 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2189 Fissure Wave IV | 40 854 | 14 802 | `mechanic`: the tooltip has the plain form and the one with a Keeper |
| 3131 Absolute: Meteor Shower | 12 260 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3232 Absolute: Staff Attack | 5 667 | 1 889 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2196 Voltaic Pulse IV | 35 154 | 11 718 | `mechanic`: the tooltip has the plain form and the one with a Keeper |
| 2199 Yoke of Ordeal III | 50 250 | 20 100 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Open questions

- What the 6888% and 6408% are that the sheet adds to Fissure Wave and Voltaic Pulse.
- No second player was found.
