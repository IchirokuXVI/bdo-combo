# Agent Succession: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Prime: Gannicus's Gambit

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 9968 (180 s) |
| most, and how long | 30 s |
| what it changes | 9967 Prime: Hexround: Engage attacks 3 more times while it is on (tooltip): 30 hits in place of 15 on one scarecrow, from one use. They come in groups of 5 in the same second, so an attack is likely 5 hits, and 3 attacks become 6 (the owner, from the game, 2026-12-26, Marni's Combat Analyzer: 2 490.2 damage in hits of 109.0 and critical hits of 251.4, which only 9 and 6 of them make; with the critical rate of the buff, 7 542.8 in critical hits of 251.4, so 30). A hit did the same damage with and without the buff, though the buff gives All AP +30: not explained |
| used up or runs out | runs out |
| when it does not work | on cooldown |
| what the app does today | not counted: 9967 counts its first bullet, 1818% |
| source of each value | tooltip of 9968; buff 4798 |

### Hexround Reaper

| field | value |
|---|---|
| kind | `state` |
| built by, how much | the hexround of 9967 is in the air; other skills then make it fire |
| most, and how long | as long as the hexround is out: `unverified` |
| what it changes | some skills give the hexround an extra attack (passive 9985) |
| used up or runs out | the hexround ends |
| when it does not work | the skill that triggers it is on cooldown |
| what the app does today | not counted |
| source of each value | tooltip of 9985; the sheet gives 27 270% (15 x 1818%) to 9967 |

### Piercing Round or Explosive Round

| field | value |
|---|---|
| kind | `choice` |
| built by, how much | picked in the skill window: 9993 or 9994 |
| most, and how long | always on |
| what it changes | Piercing: all Damage Reduction -25 on hits, and it changes Run 'N Gun, Dash 'N Fire, Mozambique Drill and Concealed Weapon. Explosive: skill damage +10% on Suppressive Shot and Reaper's Barrage; attack 4 has no bullet damage |
| used up or runs out | never |
| when it does not work | - |
| what the app does today | neither is counted |
| source of each value | tooltips of 9993 and 9994; decision 0065 |

## Combos

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Menzies Combo | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1aXRP-lma2jCV_EC_lciF_V78UG5PZYEfJX1pXUwBxKA/edit), tab `Release`, row 9 | the tab has no date; read 2026-12-25 | 9.30 s | 297 290% base | `unverified`: read from the formula |
| **B** | Slay's New Combo | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1aXRP-lma2jCV_EC_lciF_V78UG5PZYEfJX1pXUwBxKA/edit), tab `Release`, row 11 | the tab has no date; read 2026-12-25 | 9.97 s | 270 449% base | `unverified`: read from the formula |

**A**: 9967 Prime: Hexround: Engage, 7988 Prime: Mozambique Drill, 7967 Prime: Last Words IV, 7975 Prime: Death Ring IV, 7987 Prime: Run 'N Gun, 7989 Prime: Death Comes Spinnin', 7971 Prime: Bulletstorm IV, 7978 Prime: Scatterin' Hell III, 9970 Sin, 7988 Prime: Mozambique Drill, 7967 Prime: Last Words IV.

**B**: 9967 Prime: Hexround: Engage, 7987 Prime: Run 'N Gun, 7975 Prime: Death Ring IV, 7971 Prime: Bulletstorm IV, 7978 Prime: Scatterin' Hell III, 9970 Sin, 7987 Prime: Run 'N Gun, 7967 Prime: Last Words IV, 7990 Prime: Obsidian Powder, 7987 Prime: Run 'N Gun, 7988 Prime: Mozambique Drill, 7985 Prime: Suppressive Shot.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 7984 Prime: Reaper's Barrage III, 7988 Prime: Mozambique Drill, 7967 Prime: Last Words IV, 7975 Prime: Death Ring IV, 7971 Prime: Bulletstorm IV, 7978 Prime: Scatterin' Hell III, 7990 Prime: Obsidian Powder, 7984 Prime: Reaper's Barrage III, 9967 Prime: Hexround: Engage. 8.71 s, 788 225% damage, 90 483 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| 9967 Prime: Hexround: Engage, row "Hexround: Engage": sheet 27 270%, ours 1 818% | `mechanic` | 15 hits of 1818% (at most 15); the sheet counts 15 hits of the hexround, ours one |
| 7988 Prime: Mozambique Drill, row "Mozambique Drill (fast)": sheet 32 761%, ours 30 223% | `our data` | the sheet counts 2 hits of 2538% (at most 2), 2 hits of 10152%, 1 hits of 2836%, 1 hits of 4545%; the app has fewer hits |
| 7967 Prime: Last Words IV, row "Last Words (precancelled)": sheet 32 760%, ours 43 680% | `not known` | the sheet counts every hit of the tooltip; the app counts more than that |
| 7987 Prime: Run 'N Gun, row "Dash N Fire (fast)": sheet 10 234%, ours 6 026% | `our data` | the sheet counts 2 hits of 4208% (at most 2), 1 hits of 1818%; the app has fewer hits |
| 9970 Sin, row "Sin (fastest)": sheet 23 186%, ours 20 350% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| A, time of a step: 6 of 11 within 10%; most apart: Last Words (precancelled) (sheet 0.75 s, ours 2.24 s), Last Words (precancelled) (sheet 0.75 s, ours 0.92 s), Sin (fastest) (sheet 0.97 s, ours 1.12 s), Scatterin' Hell (sheet 0.92 s, ours 1.06 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 5. All are in the table of times of the overview |
| 7990 Prime: Obsidian Powder, row "Obsidian Powder (precancelled, skip last hit)": sheet 17 707%, ours 30 394% | `cut short` | the sheet counts 1 of 1 hits of 5020%, 1 of 2 hits of 12687%: its row leaves the skill early |
| B, time of a step: 2 of 12 within 10%; most apart: Suppressive Shot (sheet 1.00 s, ours 3.92 s), Last Words (precancelled, fast) (sheet 0.67 s, ours 0.95 s), Obsidian Powder (precancelled, skip last hit) (sheet 1.33 s, ours 1.56 s), Sin (fastest) (sheet 0.97 s, ours 1.17 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 9 of the 10. All are in the table of times of the overview |
| 9970 Sin: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 7 s, 20 350% a use), and our three combos leave it out: the search ranks others higher |
| 7987 Prime: Run 'N Gun: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 3 s, 6 026% a use), and our three combos leave it out: the search ranks others higher |
| 7984 Prime: Reaper's Barrage III: we repeat it, no player does | `our search` | cooldown 7 s, 38 939% a use: it is ready again within the combo, and the search takes it |
| 9871 Absolute: Firearms Mastery: we repeat it, no player does | `our search` | cooldown 0 s, 3 572% a use: it is ready again within the combo, and the search takes it |

## Open questions

- How long the hexround stays out, and how often 9985 makes it attack.
- The footage has two more combos of this spec, in [dps-from-footage.md](../damage/dps-from-footage.md), "Combos in the videos". They were not needed here.
