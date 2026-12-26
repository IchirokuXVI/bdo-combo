# Ninja Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Asura

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 2109 Asura (180 s) |
| most, and how long | 30 s |
| what it changes | 2094 Drastic Measure is fully charged at once, 12 652% x2, also in the air |
| used up or runs out | runs out |
| when it does not work | the 30 s are over |
| what the app does today | not counted: the app takes the charge that it finds best |
| source of each value | tooltip of 2109; buff 8606 in group 522 |

### Stances

| field | value |
|---|---|
| kind | `form` |
| built by, how much | 2094 Drastic Measure ends in the Jodan stance; the sheet names the Waki stance for 2091 Sudden Decapitation |
| most, and how long | until the next skill: `unverified` |
| what it changes | which skill can follow and from where it starts |
| used up or runs out | the next skill |
| when it does not work | - |
| what the app does today | by the way out of one skill into the next, as for any skill |
| source of each value | tooltip of 2094; name of a row of the sheet |

## Combos

A is from the class sheet (S71); B and C are from two other players.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | McPero Combokey | McPero | S71, [sheet](https://docs.google.com/spreadsheets/d/12wAPppsVLlaJ3AieOcJnHIBeMgfgfs6BD0jTxEYTIWU/edit), tab `9/7/26`, row 9 | tab dated 9/7/26 | 7.27 s | 222 018% base, 610 413% with critical hits | `unverified`: read from the formula |
| **B** | [BDO] Awakening Ninja PvE Guide No Swap No Stand Infinite Loop Skill - Black Des | SweetiePz | S116, [video](https://www.youtube.com/watch?v=EZdUYrZEYMo), description | 2026-12-07 | not given | not given | sure: written by the player |
| **C** | BDO Ninja Awakening PvE COMBO & ADDONS ( Check Description ) | Borsty | S150, [video](https://www.youtube.com/watch?v=heG95r3k8fI), description | 2025-10-03 | not given | not given | sure: written by the player |

**A**: 2119 Serpent Ascension III, 6795 Shadow Slash, 2107 Corrupt Sword Dance IV, 2115 Vacuum Slash, 6467 Flashing Light, 2094 Drastic Measure III, 2116 Flow: Mach Explosion, 2113 Bloodthirst: Katana Shower IV, 2091 Sudden Decapitation IV, 2103 Flow: Execution, 2101 Seamless.

**B**: 2099 Murderous Intent III, 2094 Drastic Measure III, 6467 Flashing Light, 2091 Sudden Decapitation IV, 2119 Serpent Ascension III, 2115 Vacuum Slash, 2114 Sura ChaoSpree, 2107 Corrupt Sword Dance IV, 6795 Shadow Slash, 2113 Bloodthirst: Katana Shower IV, 2101 Seamless, 2091 Sudden Decapitation IV.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. What the last held RMB gives is `unverified` (2091 taken).

**C**: 2091 Sudden Decapitation IV, 2101 Seamless, 2099 Murderous Intent III, 2094 Drastic Measure III, 2113 Bloodthirst: Katana Shower IV, 2114 Sura ChaoSpree, 2103 Flow: Execution, 6467 Flashing Light, 2116 Flow: Mach Explosion, 6795 Shadow Slash, 2119 Serpent Ascension III, 2107 Corrupt Sword Dance IV, 2811 Ninjutsu: Decapitation, 2756 Shuriken: Moon Dive.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. Which three skills the held RMB gives is `unverified`.

**Ours**, the best of the generator at 7 s, "Most damage", default Parameters: 2094 Drastic Measure III, 2099 Murderous Intent III, 2091 Sudden Decapitation IV, 2101 Seamless, 2119 Serpent Ascension III, 2115 Vacuum Slash, 6467 Flashing Light, 2116 Flow: Mach Explosion, 4038 Ghost Claw, 2811 Ninjutsu: Decapitation, 2756 Shuriken: Moon Dive, 2078 Covert: Cut Throat, 3114 Absolute: Heart Aiming, 3124 Absolute: Shuriken Malice. 6.76 s, 748 468% damage, 110 717 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 2103 Flow: Execution: cannot follow Sudden Decapitation IV (exit); put a wait before it | `not known` | the order of the combo is `unverified`, so this is a doubt, not an error |
| 2107 Corrupt Sword Dance IV, row "Corrupt Sword Dance (seamless cancel)": sheet 34 720%, ours 10 838% | `our data` | the sheet counts 6 hits of 4340% (at most 6), 2 hits of 4340%; the app has fewer hits |
| 2115 Vacuum Slash, row "Vacuum Slash (Slash)": sheet 10 140%, ours 19 140% | `cut short` | the sheet counts 2 of 2 hits of 5070%: its row leaves the skill early |
| 2094 Drastic Measure III, row "Drastic Measure (not charged)": sheet 15 150%, ours 25 304% | `cut short` | the sheet counts 2 of 2 hits of 7575%: its row leaves the skill early |
| 2091 Sudden Decapitation IV, row "Sudden Decapitation (Waki Stance)": sheet 30 515%, ours 24 412% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| A, time of a step: 1 of 11 within 10%; most apart: Sudden Decapitation (Waki Stance) (sheet 1.32 s, ours 3.77 s), Seamless (1st hit) (sheet 0.27 s, ours 2.23 s), Vacuum Slash (Slash) (sheet 0.35 s, ours 0.96 s), Corrupt Sword Dance (seamless cancel) (sheet 1.03 s, ours 0.52 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 7 of the 10. All are in the table of times of the overview |
| 2113 Bloodthirst: Katana Shower IV: in all the combos, in none of our three | `our search` | it hits in our engine (cooldown 7 s, 28 259% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 2107 Corrupt Sword Dance IV | 43 376 | 10 838 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3107 Absolute: Death's Descent | 3 724 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2094 Drastic Measure III | 40 454 | 25 304 | `charge`: the tooltip lists the damage before and after a full charge; one use has one of them |
| 2095 Flash Bondage | 3 588 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3118 Absolute: Ground Thrust | 4 500 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2091 Sudden Decapitation IV | 78 830 | 24 412 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2087 Sura Katana Training V | 11 484 | 1 813 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3105 Absolute: Throwing Kick | 3 240 | 1 080 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3102 Absolute: Wind Slash | 7 910 | 1 582 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Open questions

- Whether the stances change damage: no tooltip says so.
