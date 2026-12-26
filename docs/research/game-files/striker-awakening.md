# Striker Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`striker-awakening.json`](striker-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 75 |
| with damage | 61 |
| hits explained | 61 |
| hits not explained | 0 |
| with ways into other skills | 61 |
| starts | 151 |
| pairs "start of A into B" with a way in | 4045 |
| of them only with a condition that could not be judged | 238 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 249 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../striker-awakening/skill-tooltips.json) (S04, 2026-12-22) | 106 of 106 |
| cooldowns | 106 of 106 |
| tooltip lines | 801 the same; 0 only in the game, 0 only in ours |
| key lines | 256 the same; 0 only in the game, 0 only in ours |
| skills with damage | 49 in both; 1 only here, 24 only in ours |
| hits against the tooltip | 35 same; 11 same, line by line; 8 same, with a key held or pressed; 3 same, line by line, over all its pieces; 1 other hits than the tooltip's; 1 same, with every max used; 1 same, line by line, by its summon; 1 each tooltip line alone |
| the time rule against the lengths stored in the class's file | 4788 of 4795 directly, 6 more when counted in steps of 1/100 s; 93 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 36411 of 287131: kind 21 35989, word 216 420, word 246 2 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 2434 | Heavy Fist X | damage only in ours | | replaced here by 3030 Absolute: Heavy Fist |
| 2437 | Fist of True Strength III | damage only in ours | | replaced here by 3031 Absolute: Fist of True Strength |
| 2442 | Triple Flying Kick V | damage only in ours | | replaced here by 3032 Absolute: Triple Flying Kick |
| 2451 | Adamantine III | damage only in ours | | replaced here by 3033 Absolute: Adamantine |
| 2452 | Flow: Mass Destruction | damage only in ours | | no way in the class's file starts it; 45 attacks of other skills' pieces have its number |
| 2477 | Ankle Hook III | damage only in ours | | replaced here by 3035 Absolute: Ankle Hook |
| 2480 | Martial Deva III | damage only in ours | | replaced here by 3036 Absolute: Martial Deva |
| 2485 | Taebaek Kick III | damage only in ours | | replaced here by 3037 Absolute: Taebaek Kick |
| 2489 | Hidden Claw IV | damage only in ours | | replaced here by 3038 Absolute: Hidden Claw |
| 2495 | Rage Hammer V | damage only in ours | | replaced here by 3039 Absolute: Rage Hammer |
| 2500 | Wolf's Fang V | damage only in ours | | replaced here by 3040 Absolute: Wolf's Fang |
| 2504 | Somersault IV | damage only in ours | | replaced here by 3041 Absolute: Somersault |
| 2507 | Massive Suppression III | damage only in ours | | replaced here by 3042 Absolute: Massive Suppression |
| 2511 | Twisted Collision IV | damage only in ours | | replaced here by 3043 Absolute: Twisted Collision |
| 2521 | Knee Hammer III | damage only in ours | | replaced here by 3044 Absolute: Knee Hammer |
| 2524 | Flow: Rock Smash III | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 2527 | Flow: Tornado Kick III | damage only in ours | | no way in the class's file starts it; 16 attacks of other skills' pieces have its number |
| 2531 | Sweeping Kick IV | damage only in ours | | replaced here by 3047 Absolute: Sweeping Kick |
| 2536 | Roaring Tiger V | damage only in ours | | replaced here by 3048 Absolute: Roaring Tiger |
| 2540 | Fist Fury IV | damage only in ours | | replaced here by 3049 Absolute: Fist Fury |
| 2541 | Wolf's Hunger | damage only in ours | | replaced here by 3050 Absolute: Wolf's Hunger |
| 2545 | Crimson Fang III | damage only in ours | | replaced here by 3051 Absolute: Crimson Fang |
| 2548 | Flow: Explosive Blow II | damage only in ours | | no way in the class's file starts it; 16 attacks of other skills' pieces have its number |
| 2556 | Stalking Wolf | damage only in ours | | replaced here by 3094 Absolute: Stalking Wolf |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| | 1 pieces | time rule | largest: 6.8 of 30 per second | of the party skill or a film: no skill with damage uses them |

Conditions that could not be judged, by the pairs that need them: `sub resource(4,30,0)` 139; `not learned(5372)` 99.

Leaps, taken to land on level ground: 2514 Flow: Fatal Smash III, 2515 Flow: Strikethrough, 2518 Flow: Landslide III, 2542 Flow: Nimbus Strike, 2573 Skull Crusher IV, 2645 Ferocious Assault, 2759 Rising Wolf Fang, 3045 Absolute: Rock Smash.

## Left out

56 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 24: replaced by a later version, or the form or a stronger version of a skill
- 15: Succession only
- 11: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Attacks in the class's file whose number is no skill above: 10127 Taunt (34), 10128 Normal Attack (45).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 2482 | Flow: Prey Hunt | 6 | 1012% x2 | same | 190, 107 |
| 2490 | Flow: Savage Fang | 6 | 1844% x2 | same | 384, 388, 386 |
| 2514 | Flow: Fatal Smash III | 5 | 2786% x2 | same | 299, 299 |
| 2515 | Flow: Strikethrough | 6 | 1990% x2 | same | 240 |
| 2518 | Flow: Landslide III | 5 | 2786% x3 | same | 377, 372 |
| 2542 | Flow: Nimbus Strike | 12 | 1990% x1 | same | 288, 248 |
| 2549 | Combo: Venom Fang | 3 | 3158% x2 | same | 307, 218 |
| 2550 | Combo: Final Blow | 3 | 3158% x2 | same | 391, 391, 388 |
| 2551 | Combo: Hurricane | 3 | 1431% x2 | other hits than the tooltip's | 53, 205, 223 |
| 2553 | Flow: Deathstrike | 3 | 954% x2 | same | 212, 191 |
| 2554 | Flow: Bombardment | 3 | 1431% x2 | same | 274, 320, 274 |
| 2557 | Rising Blast Combo | 0 | 2048% x4 | same | 232, 299 |
| 2560 | Endless Fight | 4 | 3975% x2 | same | 380, 311 |
| 2561 | Hell Break | 25 | 2182% x1, 775% x5 | same, line by line | 172, 160, 210, 172, 160, 172 |
| 2565 | Ultimate Crush IV | 6 | 3827% x1, 3827% x2, 3827% x2, 1132% x1, 1132% x2 | same, line by line | 235, 302 |
| 2569 | Infernal Destruction IV | 6 | 5496% x4, 3664% x1, 943% x3 | same, line by line | 374, 288, 374, 8 |
| 2573 | Skull Crusher IV | 7 | 5524% x2, 7164% x2, 1132% x3 | same, line by line | 280, 8, 332, 8 |
| 2576 | Spiral Cannon III | 6 | 3382% x3, 2900% x2 | same, line by line, over all its pieces | 348, 8 |
| 2579 | Endless Explosion III | 5 | 3199% x2, 3199% x2, 1132% x4 | same, with every max used | 271, 263, 241 |
| 2582 | Rampaging Predator III | 8 | 6712% x2, 1226% x5 | same, line by line | 305, 314, 321, 305, 310 |
| 2642 | Gardbrace Training V | 0 | 1170% x1, 1170% x1, 1170% x1, 1170% x1, 1170% x1 | same, with a key held or pressed | 265 |
| 2643 | Fallout | 5 | 6624% x2 | same | 258, 277 |
| 2644 | Flow: Crosswind | 10 | 4800% x2 | same | 390 |
| 2645 | Ferocious Assault | 6 | 1559% x2 | same | 90, 91, 345 |
| 2647 | Battle Cry | 10 | 5879% x4, 6738% x1 | same | 350, 350 |
| 2648 | Echo Spirit | 12 | 2423% x8 | same, line by line, by its summon | 157, 204 |
| 2649 | Savage Somersault | 7 | 5200% x2 | same | 339 |
| 2650 | Flow: Bite Off | 10 | 7895% x2, 2846% x3 | same, line by line | 336, 327 |
| 2759 | Rising Wolf Fang | 10 | 2881% x2, 2881% x2 | same | 314 |
| 2910 | Perfect Blow | 15 | 2502% x2 | same | 185 |
| 2911 | Iron Fist Fury | 15 | 3134% x2 | same | 499 |
| 3030 | Absolute: Heavy Fist | 0 | 1670% x1, 1670% x1, 1670% x1, 1670% x1 | same, with a key held or pressed | 136, 164 |
| 3031 | Absolute: Fist of True Strength | 5 | 2324% x1 | same | 171 |
| 3032 | Absolute: Triple Flying Kick | 0 | 1783% x1, 1872% x1 | same, line by line, over all its pieces | 253 |
| 3033 | Absolute: Adamantine | 4 | 1350% x2 | same | 362, 357, 319, 314 |
| 3034 | Absolute: Mass Destruction | 5 | 1104% x1 | same, with a key held or pressed | 117, 108, 8, 8 |
| 3035 | Absolute: Ankle Hook | 5 | 2633% x1, 2633% x1, 1809% x2 | same, with a key held or pressed | 315, 316, 248 |
| 3036 | Absolute: Martial Deva | 5 | 1737% x2 | same | 392, 392, 265 |
| 3037 | Absolute: Taebaek Kick | 3 | 3094% x2, 3094% x2 | same, with a key held or pressed | 222, 142, 222 |
| 3038 | Absolute: Hidden Claw | 4 | 1383% x2 | same | 262, 178, 135 |
| 3039 | Absolute: Rage Hammer | 8 | 3060% x2, 3672% x2 | same, line by line | 257, 231 |
| 3040 | Absolute: Wolf's Fang | 8 | 3690% x1, 3690% x2, 5381% x2 | same, line by line | 406, 400 |
| 3041 | Absolute: Somersault | 8 | 2048% x2 | same | 350, 292 |
| 3042 | Absolute: Massive Suppression | 15 | 1405% x3 | same, with a key held or pressed | 151, 148, 186 |
| 3043 | Absolute: Twisted Collision | 5 | 1990% x2 | same | 247, 8, 301, 235, 8 |
| 3044 | Absolute: Knee Hammer | 5 | 851% x2 | same | 234, 8 |
| 3045 | Absolute: Rock Smash | 5 | 2477% x2 | same | 379 |
| 3046 | Absolute: Tornado Kick | 5 | 3361% x2 | same | 294, 234, 234, 394 |
| 3047 | Absolute: Sweeping Kick | 5 | 1599% x2, 1599% x2 | same, with a key held or pressed | 179, 157, 179 |
| 3048 | Absolute: Roaring Tiger | 5 | 3810% x2 | same | 323, 323, 215 |
| 3049 | Absolute: Fist Fury | 0 | 2480% x1, 2480% x2 | each tooltip line alone | 341, 343, 361, 361, 491 |
| 3050 | Absolute: Wolf's Hunger | 12 | 1572% x1, 1572% x2, 1572% x2 | same, line by line, over all its pieces | 178 |
| 3051 | Absolute: Crimson Fang | 4 | 954% x2 | same | 278, 483 |
| 3052 | Absolute: Explosive Blow | 3 | 3158% x2 | same | 386, 386, 259 |
| 3094 | Absolute: Stalking Wolf | 6 | 1656% x2, 1822% x2, 1987% x2 | same, with a key held or pressed | 317, 282 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 453 |
| 4042 | Wolf's Explosive Fangs | 8 | 3571% x2, 3571% x2, 4214% x2, 4214% x2 | same, line by line | 421, 366, 367 |
| 4043 | Explosive Jolt | 7 | 2606% x1, 5241% x2 | same | 406, 404 |
| 5372 | Heart and Soul | 8 | 6856% x2, 6528% x3 | same, line by line | 253, 172, 253, 172 |
| 6126 | Elvia: Predatory Instincts | 15 | 7486% x3 | same | 373 |
| 6458 | Autumn Blaze | 7 | 4637% x1, 4637% x2, 943% x2 | same, line by line | 309, 321, 317, 329 |
