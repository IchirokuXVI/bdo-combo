# Striker Succession from the game's files

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`striker-succession.json`](striker-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 62 |
| with damage | 36 |
| hits explained | 36 |
| hits not explained | 0 |
| with ways into other skills | 36 |
| starts | 86 |
| pairs "start of A into B" with a way in | 2095 |
| of them only with a condition that could not be judged | 155 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 249 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../striker-succession/skill-tooltips.json) (S04, 2026-12-22) | 108 of 108 |
| cooldowns | 108 of 108 |
| tooltip lines | 837 the same; 0 only in the game, 0 only in ours |
| key lines | 252 the same; 0 only in the game, 0 only in ours |
| skills with damage | 34 in both; 2 only here, 37 only in ours |
| hits against the tooltip | 21 same; 10 same, with a key held or pressed; 3 same, line by line; 2 same, line by line, over all its pieces |
| the time rule against the lengths stored in the class's file | 4734 of 4741 directly, 6 more when counted in steps of 1/100 s; 93 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 36411 of 287131: kind 21 35989, word 216 420, word 246 2 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 2451 | Adamantine III | damage only in ours | | replaced here by 5356 Prime: Adamantine IV |
| 2489 | Hidden Claw IV | damage only in ours | | replaced here by 5344 Prime: Hidden Claw III |
| 2495 | Rage Hammer V | damage only in ours | | replaced here by 5359 Prime: Rage Hammer |
| 2500 | Wolf's Fang V | damage only in ours | | replaced here by 5358 Prime: Wolf's Fang |
| 2504 | Somersault IV | damage only in ours | | replaced here by 5341 Prime: Somersault III |
| 2521 | Knee Hammer III | damage only in ours | | replaced here by 5338 Prime: Knee Hammer III |
| 2536 | Roaring Tiger V | damage only in ours | | replaced here by 5357 Prime: Roaring Tiger |
| 2540 | Fist Fury IV | damage only in ours | | replaced here by 5352 Prime: Fist Fury IV |
| 2541 | Wolf's Hunger | damage only in ours | | replaced here by 5360 Prime: Wolf's Hunger |
| 2545 | Crimson Fang III | damage only in ours | | replaced here by 5348 Prime: Crimson Fang IV |
| 2565 | Ultimate Crush IV | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 3030 | Absolute: Heavy Fist | damage only in ours | | replaced here by 2434 Heavy Fist X |
| 3031 | Absolute: Fist of True Strength | damage only in ours | | replaced here by 2437 Fist of True Strength III |
| 3032 | Absolute: Triple Flying Kick | damage only in ours | | replaced here by 2442 Triple Flying Kick V |
| 3033 | Absolute: Adamantine | damage only in ours | | replaced here by 5356 Prime: Adamantine IV |
| 3034 | Absolute: Mass Destruction | damage only in ours | | an Absolute skill, which the data leaves out of Succession; it has the version before, 2452 Flow: Mass Destruction |
| 3035 | Absolute: Ankle Hook | damage only in ours | | replaced here by 2477 Ankle Hook III |
| 3036 | Absolute: Martial Deva | damage only in ours | | replaced here by 2480 Martial Deva III |
| 3037 | Absolute: Taebaek Kick | damage only in ours | | replaced here by 2485 Taebaek Kick III |
| 3038 | Absolute: Hidden Claw | damage only in ours | | replaced here by 5344 Prime: Hidden Claw III |
| 3039 | Absolute: Rage Hammer | damage only in ours | | replaced here by 5359 Prime: Rage Hammer |
| 3040 | Absolute: Wolf's Fang | damage only in ours | | replaced here by 5358 Prime: Wolf's Fang |
| 3041 | Absolute: Somersault | damage only in ours | | replaced here by 5341 Prime: Somersault III |
| 3042 | Absolute: Massive Suppression | damage only in ours | | replaced here by 2507 Massive Suppression III |
| 3043 | Absolute: Twisted Collision | damage only in ours | | replaced here by 2511 Twisted Collision IV |
| 3044 | Absolute: Knee Hammer | damage only in ours | | replaced here by 5338 Prime: Knee Hammer III |
| 3045 | Absolute: Rock Smash | damage only in ours | | an Absolute skill, which the data leaves out of Succession; it has the version before, 2524 Flow: Rock Smash III |
| 3046 | Absolute: Tornado Kick | damage only in ours | | an Absolute skill, which the data leaves out of Succession; it has the version before, 2527 Flow: Tornado Kick III |
| 3047 | Absolute: Sweeping Kick | damage only in ours | | replaced here by 2531 Sweeping Kick IV |
| 3048 | Absolute: Roaring Tiger | damage only in ours | | replaced here by 5357 Prime: Roaring Tiger |
| 3049 | Absolute: Fist Fury | damage only in ours | | replaced here by 5352 Prime: Fist Fury IV |
| 3050 | Absolute: Wolf's Hunger | damage only in ours | | replaced here by 5360 Prime: Wolf's Hunger |
| 3051 | Absolute: Crimson Fang | damage only in ours | | replaced here by 5348 Prime: Crimson Fang IV |
| 3052 | Absolute: Explosive Blow | damage only in ours | | an Absolute skill, which the data leaves out of Succession; it has the version before, 2548 Flow: Explosive Blow II |
| 3094 | Absolute: Stalking Wolf | damage only in ours | | replaced here by 2556 Stalking Wolf |
| 5365 | Succession: Ankle Hook | damage only in ours | | replaced here by 2477 Ankle Hook III |
| 5366 | Succession: Martial Deva | damage only in ours | | replaced here by 2480 Martial Deva III |
| 2642 | Gardbrace Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| | 1 pieces | time rule | largest: 6.8 of 30 per second | of the party skill or a film: no skill with damage uses them |

Conditions that could not be judged, by the pairs that need them: `sub resource(4,30,0)` 78; `not learned(5372)` 77.

Leaps, taken to land on level ground: 2524 Flow: Rock Smash III, 2759 Rising Wolf Fang, 5362 Prime: Skull Crusher.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 2434 | Heavy Fist X | 0 | 1568% x1, 1568% x1, 1568% x1, 1568% x1 | same, with a key held or pressed | 136, 164 |
| 2437 | Fist of True Strength III | 5 | 1988% x1 | same | 171 |
| 2442 | Triple Flying Kick V | 0 | 1267% x1, 1327% x1 | same, line by line, over all its pieces | 253 |
| 2452 | Flow: Mass Destruction | 5 | 861% x1 | same, with a key held or pressed | 117, 8, 108, 117 |
| 2477 | Ankle Hook III | 5 | 1997% x1, 1997% x1, 1331% x2 | same, with a key held or pressed | 316, 248 |
| 2480 | Martial Deva III | 5 | 1420% x2 | same | 392, 265 |
| 2482 | Flow: Prey Hunt | 6 | 1012% x2 | same | 190, 107 |
| 2485 | Taebaek Kick III | 3 | 2200% x2, 2200% x2 | same, with a key held or pressed | 222, 222, 142, 269 |
| 2507 | Massive Suppression III | 15 | 800% x3 | same, with a key held or pressed | 151 |
| 2511 | Twisted Collision IV | 5 | 1468% x2 | same | 247, 301, 235, 8, 8 |
| 2524 | Flow: Rock Smash III | 5 | 1979% x2 | same | 379 |
| 2527 | Flow: Tornado Kick III | 5 | 2477% x2 | same | 294, 394 |
| 2531 | Sweeping Kick IV | 5 | 1202% x2, 1202% x2 | same, with a key held or pressed | 179, 179, 157 |
| 2548 | Flow: Explosive Blow II | 3 | 2370% x2 | same | 386, 259 |
| 2556 | Stalking Wolf | 7 | 565% x2, 621% x2, 678% x2 | same, with a key held or pressed | 317, 282 |
| 2642 | Gardbrace Training V | 0 | 1170% x1, 1170% x1, 1170% x1, 1170% x1, 1170% x1 | same, with a key held or pressed | 265 |
| 2759 | Rising Wolf Fang | 10 | 2881% x2, 2881% x2 | same | 314 |
| 2910 | Perfect Blow | 15 | 2502% x2 | same | 185 |
| 2911 | Iron Fist Fury | 15 | 3134% x2 | same | 499 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 453 |
| 4042 | Wolf's Explosive Fangs | 8 | 3571% x2, 3571% x2, 4214% x2, 4214% x2 | same, line by line | 421, 367, 366 |
| 4043 | Explosive Jolt | 7 | 2606% x1, 5241% x2 | same | 406, 404 |
| 5338 | Prime: Knee Hammer III | 5 | 3659% x2 | same | 234, 265 |
| 5341 | Prime: Somersault III | 8 | 3907% x2 | same | 350, 351 |
| 5344 | Prime: Hidden Claw III | 4 | 2735% x2, 3647% x1 | same | 262, 134, 178 |
| 5348 | Prime: Crimson Fang IV | 4 | 3259% x2, 4346% x1 | same | 278, 278, 483, 483 |
| 5352 | Prime: Fist Fury IV | 8 | 4620% x1, 4620% x2 | same, line by line, over all its pieces | 341, 343 |
| 5356 | Prime: Adamantine IV | 4 | 4211% x2, 4211% x1 | same | 360, 317, 355, 312 |
| 5357 | Prime: Roaring Tiger | 5 | 6313% x2, 7577% x1 | same, with a key held or pressed | 324, 324, 216, 216, 324 |
| 5358 | Prime: Wolf's Fang | 8 | 4213% x2, 5898% x2 | same, line by line | 342, 119, 124, 358, 342 |
| 5359 | Prime: Rage Hammer | 8 | 5882% x2, 7059% x2 | same | 254, 317, 231 |
| 5360 | Prime: Wolf's Hunger | 8 | 1687% x2, 1687% x2 | same, with a key held or pressed | 361, 322 |
| 5361 | Prime: Rampaging Predator | 8 | 4663% x2 | same | 311, 306, 306 |
| 5362 | Prime: Skull Crusher | 8 | 5202% x2 | same | 280, 280 |
| 5372 | Heart and Soul | 8 | 6856% x2, 6528% x3 | same, line by line | 253, 172, 172, 253 |
| 6126 | Elvia: Predatory Instincts | 15 | 7486% x3 | same | 373 |
