# Witch Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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
| what the app does today | right since 2026-12-26: each of the five skills counts the form with a Keeper (2189 26 052%, 2196 23 436%, 2199 40 200%, 2182 28 446%, 2192 26 818%). The attacks the Keeper does by itself are not counted |
| source of each value | tooltips of 2182, 2189, 2192, 2196, 2199, 2200 and 2204; buffs 19115 and 19116 in groups 2302 and 2303 |

## Combos

Both are from the class sheet (S71), by its author. No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Cycle 1 of infinite combo | Resto | S71, [sheet](https://docs.google.com/spreadsheets/d/17_wX-I823GhTcgBfRgE4DdHCa0oErSu91ShZokinSfw/edit), tab `28/8/25`, row 9 | tab dated 28/8/25 | 7.98 s | 194 833% base, 531 923% with critical hits | sure: the author wrote it in a note |
| **B** | Medium Combo with fast Shift+LMB | Resto | S71, [sheet](https://docs.google.com/spreadsheets/d/17_wX-I823GhTcgBfRgE4DdHCa0oErSu91ShZokinSfw/edit), tab `28/8/25`, row 15 | tab dated 28/8/25 | 9.35 s | 664 540% with critical hits | sure: the author wrote it in a note |

**A**: 2166 Toxic Flood, 6462 Lightning Blast, 2196 Voltaic Pulse IV, 2164 Thorns of Denial, 2189 Fissure Wave IV, 2192 Thunder Storm III, 6774 Barrage of Lightning, 2182 Equilibrium Break IV.

**B**: 2166 Toxic Flood, 6462 Lightning Blast, 2196 Voltaic Pulse IV, 2164 Thorns of Denial, 2189 Fissure Wave IV, 2182 Equilibrium Break IV, 2192 Thunder Storm III, 6774 Barrage of Lightning, 6462 Lightning Blast, 2196 Voltaic Pulse IV.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 2192 Thunder Storm III, 6462 Lightning Blast, 3140 Absolute: Multiple Magic Arrows, 3144 Absolute: Dagger Stab, 2752 Sage's Thunder, 2185 Detonative Flow III, 6774 Barrage of Lightning, 2182 Equilibrium Break IV, 2192 Thunder Storm III, 3140 Absolute: Multiple Magic Arrows, 2185 Detonative Flow III. 8.00 s, 415 007% damage, 51 848 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| 2166 Toxic Flood, row "Toxic Flood": sheet 14 605%, ours 14 605% | none any more | put right since the page was written (#118 to #128) |
| 2196 Voltaic Pulse IV, row "Voltaic Pulse (before S+F/Sh+Q/W+RMB)": sheet 29 844%, ours 23 436% | `mechanic` | the sheet has 4 hits of 5859% of the form with a Keeper, and 6408% more; the app has the plain form |
| 2189 Fissure Wave IV, row "Fissure Wave (Full)": sheet 32 940%, ours 26 052% | `mechanic` | the sheet has 4 hits of 6513% of the form with a Keeper, and 6888% more; the app has the plain form |
| 2192 Thunder Storm III, row "Thunder Storm (before W+RMB)": sheet 26 818%, ours 26 818% | none any more | put right since the page was written (#118 to #128) |
| 2182 Equilibrium Break IV, row "Equilibrium Break": sheet 28 446%, ours 28 446% | none any more | put right since the page was written (#118 to #128) |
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
| 3232 Absolute: Staff Attack | 5 667 | 1 889 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| 2189 Fissure Wave: with either Keeper out it starts another piece with the hits of the stronger line (6513% x2, then x2 more while LMB + RMB are held). The way without a Keeper is looked at last | files | `BT_ARO_Casting_C_4LV_Start2`, buffs 19115, 19116 |
| 2196 Voltaic Pulse: with Tett out only the moment of the casting speed is different. The hits are the same | files | `BT_ARO_Casting_E_Start2_LV4` |
| 2199, 2182 and 2192 have no way or attack that asks for a Keeper: the stronger numbers are the only ones used | files | ways and attacks of the three |
| The Keepers' own attacks: 2202 Flow: Gorr Launch 2652% x2, 2203 Flow: Gorr Roll 2210% x6, 2206 Flow: Voltaic Tett 2136% x3, 2207 Flow: Rage Tett 2563% x2, basic attack 566% | files | skill scripts |
| The 6408% the sheet adds to Voltaic Pulse is 2206 Flow: Voltaic Tett: 2136 x 3 | computed | files; S71 |
| One Keeper is always out, on a Quick Slot or locked | player | S166 |
| The best worth by the player's own meter: Barrage of Lightning, then Voltaic Pulse and Fissure Wave held, Lightning Blast, Thunder Storm, Equilibrium Break, Yoke of Ordeal, Thorns of Denial, Detonative Flow; Fissure Wave tapped is worth a third of the held one | player | S166, 2026-08-22 |
| Thorns of Denial comes out faster straight after Voltaic Pulse; Yoke of Ordeal is slow and only a filler | players | S166, S168 |

**C**, Gaming With Bubbles, S168, from the description: 2196 Voltaic Pulse, 2192 Thunder Storm, 6462 Lightning Blast, 6774 Barrage of Lightning, 2189 Fissure Wave, 2164 Thorns of Denial, and again; 2182 Equilibrium Break or 2199 Yoke of Ordeal when the others wait.

The combos of this page scored again with the app of 2026-12-27: A 9.77 s, 50 940 %/s; B 11.90 s, 51 458 %/s; Ours 8.00 s, 51 848 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: how often a Keeper's own attacks come: 2206 with each Voltaic Pulse by the sheet, the others unknown.

**Buffs, 2026-12-29** (`computed`): the magic damage reduction of 2166 and 2182 (-20) counts ([decision 0086](../../../specs/decisions/0086-magic-damage-reduction.md)). Combo A does 52 361 %/s, against 49 647 before, and B 54 140, against 50 224; C stays at 48 923. Best of the generator at 10 s: 62 064 %/s, against 60 299 before. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- What the 6888% is that the sheet adds to Fissure Wave. (The 6408% of Voltaic Pulse is Tett's own attack, 2206.)
- No second player was found.
