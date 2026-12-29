# Berserker Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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
| what the app does | since 2026-12-28 Bestial Rage is a state of 20 s: 34 610% for 5425 with it (4 x 6383 + 2 x 4539), 25 532% without. A combo starts with it; 5411, 5435, 5440, 2905, 2906 and 2907 give it again. 5442 does too, but it has no start in our data |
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

**Ours**, the best of the generator at 10 s, "Most damage", default Parameters: 5421 Prime: Frenzied Destroyer IV, 5438 Prime: Tackling Rock III, 5429 Prime: Beastly Wind Slash IV, 2808 Axe of Destruction, 5439 Prime: Storming Beast, 5425 Prime: Fierce Strike IV, 5435 Prime: Fearsome Tyrant III, 5443 Prime: Ancient Wave, 5439 Prime: Storming Beast, 5444 Prime: Devastation, 5438 Prime: Tackling Rock III, 5439 Prime: Storming Beast, 5429 Prime: Beastly Wind Slash IV, 2740 Feral Stampede, 2893 Absolute: Headbutt, 5425 Prime: Fierce Strike IV, 5432 Prime: Raging Thunder III. 14.21 s, 1 196 829% damage, 84 211 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 368 Flow: Windstorm: left out, no time in our data | `our data` | it is not in `game-skills.json` |
| A, 5441 Prime: Lava Piercer: on cooldown, ready in 1.41 s; put a wait before it | `not known` | the order of the combo is `unverified`, so this is a doubt, not an error |
| B, 5421 Prime: Frenzied Destroyer IV: on cooldown, ready in 0.21 s; put a wait before it | `not known` | the order of the combo is `unverified`, so this is a doubt, not an error |
| 2808 Axe of Destruction, row "Axe Of Destruction": sheet 11 986%, ours 23 972% | `not known` | the sheet counts every hit of the tooltip; the app counts more than that |
| 5421 Prime: Frenzied Destroyer IV, row "Ultimate: Frenzied Destroyer": sheet 33 732%, ours 21 044% | `our data` | the sheet counts 6 hits of 5622% (tooltip: 2); the app has fewer hits |
| 368 Flow: Windstorm, row "Flow: Windstorm": sheet 16 178%, ours 16 178% | none any more | put right since the page was written (#118 to #128) |
| 5441+5429 Prime: Lava Piercer, row "Prime: LP > Prime: BWS": sheet 24 267%, ours 26 599% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 5438 Prime: Tackling Rock III, row "Prime: Tackling Rock": sheet 25 160%, ours 12 580% | `our data` | the sheet counts 2 times the tooltip; the app has fewer hits |
| 5425 Prime: Fierce Strike IV, row "Prime: Fierce Strike": sheet 36 312%, ours 34 610% | `mechanic` | 8 hits of 4539% (at most 8); the row has the Beast Form attacks |
| A, time of a step: 0 of 8 within 10%; most apart: Axe Of Destruction (sheet 0.62 s, ours 1.50 s), Prime: Fierce Strike (sheet 1.35 s, ours 0.61 s), Ultimate: Frenzied Destroyer (sheet 1.18 s, ours 0.48 s), Prime: Fearsome Tyrant (sheet 1.45 s, ours 2.12 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 8. All are in the table of times of the overview |
| 5432 Prime: Raging Thunder III, row "Prime: Raging Thunder": sheet 113 225%, ours 113 225% | none any more | put right since the page was written (#118 to #128) |
| 5440 Prime: Predatory Hunt, row "Prime: Predatory Hunt": sheet 32 376%, ours 38 412% | `our data` | the sheet counts 2 hits of 6036% (at most 3), 2 hits of 10152%; the app has fewer hits |
| B, time of a step: 2 of 8 within 10%; most apart: Prime: Raging Thunder (sheet 4.35 s, ours 0.61 s), Prime: Predatory Hunt (sheet 1.72 s, ours 1.15 s), Axe Of Destruction (sheet 0.62 s, ours 1.18 s), Prime: Fearsome Tyrant (sheet 1.45 s, ours 1.66 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 6. All are in the table of times of the overview |
| 5441 Prime: Lava Piercer: in both combos, in none of our three | `our search` | 2332% a use: for the players it is the way into Beastly Wind Slash |
| 5439 Prime: Storming Beast: we repeat it, no player does | `our search` | cooldown 0 s, 5 469% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 5435 Prime: Fearsome Tyrant III | 60 178 | 42 124 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2739 Feral Rage | 7 825 | 5 069 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2901 Absolute: Rock Smash | 4 062 | 1 751 | `mechanic`: a grab, which never catches a monster (the owner, 2026-12-28). The attack it makes when nobody is caught counts (decision 0082) |
| 2891 Absolute: Smack Down | 341 | 341 | `mechanic`: a grab, which never catches a monster (the owner, 2026-12-28). The attack it makes when nobody is caught counts (decision 0082) |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Way into 5425 Prime: Fierce Strike: one piece with buff 19525, another without. The first has the extra hits of 4539% | files | group 732 |
| Skills whose way asks for the state: 5425, 5441 Lava Piercer, 5443 Prime: Ancient Wave, 5459 Weakling Hunt. Only 5425 gains damage | files; tooltips | group 732 |
| From level 60 certain skills keep Beast Form, and a player can stay in it the whole time; Predatory Hunt (13 s) alone does it | player | S176, 2023-10-01, older than many changes, but the tooltip of 5442 says the same today |
| 5432 Prime: Raging Thunder has a way of its own with 5411's buff 19560 (30 s of 180 s) | files | group 2407; the tooltip gives it more PvP damage only |
| 5441 Lava Piercer: 212% once. Its cooldown matters only as a way to move | tooltip | 5441 |
| Never first: 121, 368 Flow: Windstorm, 2892, 2900, 2903, 2906 | files | `class_mechanics_facts.py`, FIRST |

**C**, Borsty, S177, keys matched by us: 5440 Prime: Predatory Hunt, 5421 Prime: Frenzied Destroyer, 389 Ultimate: Frenzied Destroyer, 5429 Prime: Beastly Wind Slash, 5425 Prime: Fierce Strike (4 hits), 5443 Prime: Ancient Wave, 5438 Prime: Tackling Rock (2), 5444 Prime: Devastation, 1392 Time to Rock, 121 Quaking Fury, 5432 Prime: Raging Thunder.

The combos of this page scored again with the app of 2026-12-27: A 14.92 s, 52 520 %/s (1 break); B 43.44 s, 54 196 %/s (1 break); Ours 14.21 s, 84 211 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing for the damage: 5432 is 15 x 7069 + 2 x 3595 = 113 225%, as the app has it. The reset of 5441 was not found in the files.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| 5438 Prime: Tackling Rock can be used twice in a row at full damage: 2 x (2096 + 5242 x2) = 25 160%. From frame 21 of the first, W + F leads to a second animation with the normal attacks; only the next one after it is a use on cooldown | files; sheet | `BT_UP_skill_DashAttack_Attack_R_2_3LV`; S71, 31 frames for both |
| 5425 Prime: Fierce Strike held: 4539% x8 (36 312%). The official text of 2026-08-20 says Beast Form "4539% x2, max 4 hits": the same 8 hits | sheet; official | S71; S231. The app has 34 610% |
| 368 Flow: Windstorm 8089% x2; 5429 after it 8089% x3; 5432 Raging Thunder 7069% x15 + 3595% x2 | sheet | S71; the app has the same |
| 2808 Axe of Destruction does twice as much on a large enemy, so it is for giants only | sheet; player | S71; S232, by Choice |
| The core of the combo comes back every 6 s: 389 Ultimate: Frenzied Destroyer, 368 Windstorm, 5441 into 5429, 5438 twice, 5425, and 5432 when it is ready | sheet | S71 |
| Beast Form goes on when Berserk Form ends, and Berserk Form gives Bestial Rage too | official | S231, 2025-07-31 |
| 5441 Lava Piercer is ready again when it is comboed into Shake Off or Evasion | tooltip; official | 5441; S231, 2025-07-31 |

**In the app**: right: Tackling Rock can be used twice in a row since 2026-12-28. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): 368 Flow: Windstorm gives the monster DP -20 of 5429, and 389 the Melee AP +32 of 5421. Combo A does 51 464 %/s, against 50 713 before, and B 51 158, against 50 640. The monster DP -20 that hits of 5425 set off (329) counts too ([decision 0087](../../../specs/decisions/0087-ap-and-monster-dp-of-passives.md)) and changes no combo here. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

Still missing: nothing. What the plain Fierce Strike does without Beast Form does not matter, since it is always on.

## Open questions

None.
