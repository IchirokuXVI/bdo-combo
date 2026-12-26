# Berserker Succession: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Bestial Rage

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 5411 Prime: Berserk Form (180 s) and 5442 Prime: Unstoppable Beast (45 s); also Prime: Fearsome Tyrant, Prime: Predatory Hunt and three Absolute skills, by the tooltip of 5442 |
| most, and how long | 20 s |
| what it changes | five skills change to Beast Form: 5425 Prime: Fierce Strike adds 4539% x2, max 4 hits; 5459 Weakling Hunt, 5441 Lava Piercer and 5443 Prime: Ancient Wave move otherwise |
| used up or runs out | runs out; the skills that give it start it again. It can be counted like any buff of 20 s that those skills renew, so whether a rotation keeps it on comes out of the combo (the owner, 2026-12-26) |
| when it does not work | - |
| what the app does today | the plain skill is counted: 12 766% for 5425. In our data only 5411 and 5442 carry the buff (group 732); 5435, 5440, 2905, 2906 and 2907 give it by the tooltip alone |
| source of each value | tooltips of 5411, 5442, 5425; buff 19525 in group 732 |

### Prime: Berserk Form

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 5411 (180 s) |
| most, and how long | 30 s |
| what it changes | 5432 Prime: Raging Thunder is stronger in PvP; Critical Hit Rate +30% |
| used up or runs out | runs out |
| when it does not work | - |
| what the app does today | not counted |
| source of each value | tooltip of 5411; buff 19560 |

### Lava Piercer reset

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | 5441 going into 1294 Shake Off or Evasion |
| most, and how long | each time |
| what it changes | 5441 (10 s) is ready again |
| used up or runs out | at once |
| when it does not work | - |
| what the app does today | not counted: it waits 10 s |
| source of each value | tooltip of 5441 |

## Combos

Both are from the class sheet (S71); B carries the name of a second player, TheGambler. "Core" in B is the row of the same name: Frenzied Destroyer, Windstorm, Lava Piercer, Beastly Wind Slash, Tackling Rock, Fierce Strike.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | 9 second+ (not repeatable) | Kslpx | S71, [sheet](https://docs.google.com/spreadsheets/d/1FVDiHI3-QmeKb2W0voxARsK-Ux08FW9qrs6LDFt0VR8/edit), tab `20/8/26`, row 11 | tab dated 20/8/26 | 9.55 s | 309 792% base, 863 261% with critical hits | `unverified`: read from the formula |
| **B** | Infinite Combo by TheGambler | TheGambler, in the sheet of Kslpx | S71, [sheet](https://docs.google.com/spreadsheets/d/1FVDiHI3-QmeKb2W0voxARsK-Ux08FW9qrs6LDFt0VR8/edit), tab `20/8/26`, row 15 | tab dated 20/8/26 | 30.77 s | 2 529 975% with critical hits | `unverified`: read from the formula |

**A**: 2808 Axe of Destruction, 5421 Prime: Frenzied Destroyer IV, 368 Flow: Windstorm, 5441 Prime: Lava Piercer, 5429 Prime: Beastly Wind Slash IV, 5438 Prime: Tackling Rock III, 5435 Prime: Fearsome Tyrant III, 5443 Prime: Ancient Wave, 5425 Prime: Fierce Strike IV, 5421 Prime: Frenzied Destroyer IV, 368 Flow: Windstorm, 5441 Prime: Lava Piercer, 5429 Prime: Beastly Wind Slash IV, 5438 Prime: Tackling Rock III.

**B**: 5421 Prime: Frenzied Destroyer IV, 368 Flow: Windstorm, 5441 Prime: Lava Piercer, 5429 Prime: Beastly Wind Slash IV, 5438 Prime: Tackling Rock III, 5425 Prime: Fierce Strike IV, 5435 Prime: Fearsome Tyrant III, 5443 Prime: Ancient Wave, 2808 Axe of Destruction, 5421 Prime: Frenzied Destroyer IV, 368 Flow: Windstorm, 5441 Prime: Lava Piercer, 5429 Prime: Beastly Wind Slash IV, 5438 Prime: Tackling Rock III, 5425 Prime: Fierce Strike IV, 5432 Prime: Raging Thunder III, 5421 Prime: Frenzied Destroyer IV, 368 Flow: Windstorm, 5441 Prime: Lava Piercer, 5429 Prime: Beastly Wind Slash IV, 5438 Prime: Tackling Rock III, 5425 Prime: Fierce Strike IV, 5440 Prime: Predatory Hunt, 5443 Prime: Ancient Wave, 2808 Axe of Destruction, 5421 Prime: Frenzied Destroyer IV, 368 Flow: Windstorm, 5441 Prime: Lava Piercer, 5429 Prime: Beastly Wind Slash IV, 5438 Prime: Tackling Rock III, 5425 Prime: Fierce Strike IV, 5432 Prime: Raging Thunder III.

**Ours**, the best of the generator at 10 s, "Most damage", default Parameters: 5421 Prime: Frenzied Destroyer IV, 5438 Prime: Tackling Rock III, 5429 Prime: Beastly Wind Slash IV, 2808 Axe of Destruction, 5439 Prime: Storming Beast, 5425 Prime: Fierce Strike IV, 5435 Prime: Fearsome Tyrant III, 5443 Prime: Ancient Wave, 5439 Prime: Storming Beast, 5444 Prime: Devastation, 5438 Prime: Tackling Rock III, 5439 Prime: Storming Beast, 5429 Prime: Beastly Wind Slash IV, 2740 Feral Stampede, 2893 Absolute: Headbutt, 5425 Prime: Fierce Strike IV, 5432 Prime: Raging Thunder III. 9.67 s, 843 334% damage, 87 195 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 368 Flow: Windstorm: left out, no time in our data | `our data` | it is not in `game-skills.json` |
| A, 5441 Prime: Lava Piercer: on cooldown, ready in 1.41 s; put a wait before it | `not known` | the order of the combo is `unverified`, so this is a doubt, not an error |
| B, 5421 Prime: Frenzied Destroyer IV: on cooldown, ready in 0.21 s; put a wait before it | `not known` | the order of the combo is `unverified`, so this is a doubt, not an error |
| 2808 Axe of Destruction, row "Axe Of Destruction": sheet 11 986%, ours 23 972% | `not known` | the sheet counts every hit of the tooltip; the app counts more than that |
| 5421 Prime: Frenzied Destroyer IV, row "Ultimate: Frenzied Destroyer": sheet 33 732%, ours 4 900% | `our data` | the sheet counts 6 hits of 5622% (tooltip: 2); the app has fewer hits |
| 368 Flow: Windstorm, row "Flow: Windstorm": sheet 16 178%, ours 0% | `our data` | the tooltip gives its damage as a multiple of another skill's, which the app does not work out |
| 5441+5429 Prime: Lava Piercer, row "Prime: LP > Prime: BWS": sheet 24 267%, ours 26 599% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 5438 Prime: Tackling Rock III, row "Prime: Tackling Rock": sheet 25 160%, ours 12 580% | `our data` | the sheet counts 2 times the tooltip; the app has fewer hits |
| 5425 Prime: Fierce Strike IV, row "Prime: Fierce Strike": sheet 36 312%, ours 12 766% | `mechanic` | 8 hits of 4539% (at most 8); the row has the Beast Form attacks |
| A, time of a step: 0 of 8 within 10%; most apart: Axe Of Destruction (sheet 0.62 s, ours 1.50 s), Prime: Fierce Strike (sheet 1.35 s, ours 0.61 s), Ultimate: Frenzied Destroyer (sheet 1.18 s, ours 0.48 s), Prime: Fearsome Tyrant (sheet 1.45 s, ours 2.12 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 8. All are in the table of times of the overview |
| 5432 Prime: Raging Thunder III, row "Prime: Raging Thunder": sheet 113 225%, ours 14 259% | `our data` | the sheet counts 15 hits of 7069% (at most 15), 2 hits of 3595%; the app has fewer hits |
| 5440 Prime: Predatory Hunt, row "Prime: Predatory Hunt": sheet 32 376%, ours 6 036% | `our data` | the sheet counts 2 hits of 6036% (at most 3), 2 hits of 10152%; the app has fewer hits |
| B, time of a step: 2 of 8 within 10%; most apart: Prime: Raging Thunder (sheet 4.35 s, ours 0.61 s), Prime: Predatory Hunt (sheet 1.72 s, ours 1.15 s), Axe Of Destruction (sheet 0.62 s, ours 1.18 s), Prime: Fearsome Tyrant (sheet 1.45 s, ours 1.66 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 6. All are in the table of times of the overview |
| 5441 Prime: Lava Piercer: in both combos, in none of our three | `our search` | 2332% a use: for the players it is the way into Beastly Wind Slash |
| 5439 Prime: Storming Beast: we repeat it, no player does | `our search` | cooldown 0 s, 5 469% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 2899 Absolute: Elastic Force | 6 864 | 1 373 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5435 Prime: Fearsome Tyrant III | 60 178 | 42 124 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2739 Feral Rage | 7 825 | 4 298 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5425 Prime: Fierce Strike IV | 28 227 | 12 766 | `mechanic`: one line is for Beast Form |
| 5421 Prime: Frenzied Destroyer IV | 16 144 | 4 900 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5440 Prime: Predatory Hunt | 26 340 | 6 036 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2901 Absolute: Rock Smash | 4 062 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2891 Absolute: Smack Down | 341 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 5439 Prime: Storming Beast | 13 645 | 5 469 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Open questions

None.
