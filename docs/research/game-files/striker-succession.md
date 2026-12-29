# Striker Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`striker-succession.json`](striker-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 59 |
| with damage | 45 |
| hits explained | 45 |
| hits not explained | 0 |
| with ways into other skills | 45 |
| starts | 109 |
| pairs "start of A into B" with a way in | 2662 |
| of them only with a condition that could not be judged | 202 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 249 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../striker-succession/skill-tooltips.json) (S04, 2026-12-22) | 95 of 95 |
| cooldowns | 95 of 95 |
| tooltip lines | 733 the same; 0 only in the game, 0 only in ours |
| key lines | 226 the same; 0 only in the game, 0 only in ours |
| skills with damage | 31 in both; 8 only here, 36 only in ours |
| hits against the tooltip | 29 same; 8 same, with a key held or pressed; 3 same, line by line, over all its pieces; 3 same, line by line; 1 other hits than the tooltip's; 1 same, on one enemy |
| the time rule against the lengths stored in the class's file | 4788 of 4795 directly, 6 more when counted in steps of 1/100 s; 93 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 422 of 287131: word 216 420, word 246 2 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 2434 | Heavy Fist X | damage only in ours | | replaced here by 3030 Absolute: Heavy Fist |
| 2437 | Fist of True Strength III | damage only in ours | | replaced here by 3031 Absolute: Fist of True Strength |
| 2442 | Triple Flying Kick V | damage only in ours | | replaced here by 3032 Absolute: Triple Flying Kick |
| 2451 | Adamantine III | damage only in ours | | replaced here by 5356 Prime: Adamantine IV |
| 2452 | Flow: Mass Destruction | damage only in ours | | replaced by 3034 Absolute: Mass Destruction |
| 2477 | Ankle Hook III | damage only in ours | | replaced here by 3035 Absolute: Ankle Hook |
| 2480 | Martial Deva III | damage only in ours | | replaced here by 3036 Absolute: Martial Deva |
| 2485 | Taebaek Kick III | damage only in ours | | replaced here by 3037 Absolute: Taebaek Kick |
| 2489 | Hidden Claw IV | damage only in ours | | replaced here by 5344 Prime: Hidden Claw III |
| 2495 | Rage Hammer V | damage only in ours | | replaced here by 5359 Prime: Rage Hammer |
| 2500 | Wolf's Fang V | damage only in ours | | replaced here by 5358 Prime: Wolf's Fang |
| 2504 | Somersault IV | damage only in ours | | replaced here by 5341 Prime: Somersault III |
| 2507 | Massive Suppression III | damage only in ours | | replaced here by 3042 Absolute: Massive Suppression |
| 2511 | Twisted Collision IV | damage only in ours | | replaced here by 3043 Absolute: Twisted Collision |
| 2521 | Knee Hammer III | damage only in ours | | replaced here by 5338 Prime: Knee Hammer III |
| 2524 | Flow: Rock Smash III | damage only in ours | | replaced by 3045 Absolute: Rock Smash |
| 2527 | Flow: Tornado Kick III | damage only in ours | | replaced by 3046 Absolute: Tornado Kick |
| 2531 | Sweeping Kick IV | damage only in ours | | replaced here by 3047 Absolute: Sweeping Kick |
| 2536 | Roaring Tiger V | damage only in ours | | replaced here by 5357 Prime: Roaring Tiger |
| 2540 | Fist Fury IV | damage only in ours | | replaced here by 5352 Prime: Fist Fury IV |
| 2541 | Wolf's Hunger | damage only in ours | | replaced here by 5360 Prime: Wolf's Hunger |
| 2545 | Crimson Fang III | damage only in ours | | replaced here by 5348 Prime: Crimson Fang IV |
| 2548 | Flow: Explosive Blow II | damage only in ours | | replaced by 3052 Absolute: Explosive Blow |
| 2556 | Stalking Wolf | damage only in ours | | replaced here by 3094 Absolute: Stalking Wolf |
| 3033 | Absolute: Adamantine | damage only in ours | | replaced here by 5356 Prime: Adamantine IV |
| 3038 | Absolute: Hidden Claw | damage only in ours | | replaced here by 5344 Prime: Hidden Claw III |
| 3039 | Absolute: Rage Hammer | damage only in ours | | replaced here by 5359 Prime: Rage Hammer |
| 3040 | Absolute: Wolf's Fang | damage only in ours | | replaced here by 5358 Prime: Wolf's Fang |
| 3041 | Absolute: Somersault | damage only in ours | | replaced here by 5341 Prime: Somersault III |
| 3044 | Absolute: Knee Hammer | damage only in ours | | replaced here by 5338 Prime: Knee Hammer III |
| 3048 | Absolute: Roaring Tiger | damage only in ours | | replaced here by 5357 Prime: Roaring Tiger |
| 3049 | Absolute: Fist Fury | damage only in ours | | replaced here by 5352 Prime: Fist Fury IV |
| 3050 | Absolute: Wolf's Hunger | damage only in ours | | replaced here by 5360 Prime: Wolf's Hunger |
| 3051 | Absolute: Crimson Fang | damage only in ours | | replaced here by 5348 Prime: Crimson Fang IV |
| 5365 | Succession: Ankle Hook | damage only in ours | | replaced here by 3035 Absolute: Ankle Hook |
| 5366 | Succession: Martial Deva | damage only in ours | | replaced here by 3036 Absolute: Martial Deva |
| 2490 | Flow: Savage Fang | damage only here | | ours has the tooltip of its Succession version, 5368 |
| 2550 | Combo: Final Blow | damage only here | | ours has the tooltip of its Succession version, 5369 |
| 2551 | Combo: Hurricane | damage only here | | ours has the tooltip of its Succession version, 2586 |
| 2554 | Flow: Bombardment | damage only here | | ours has the tooltip of its Succession version, 5367 |
| 2557 | Rising Blast Combo | damage only here | | ours has the tooltip of its Succession version, 2587 |
| 3035 | Absolute: Ankle Hook | damage only here | | ours has the tooltip of its Succession version, 5365 |
| 3036 | Absolute: Martial Deva | damage only here | | ours has the tooltip of its Succession version, 5366 |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| | 1 pieces | time rule | largest: 6.8 of 30 per second | of the party skill or a film: no skill with damage uses them |

Conditions that could not be judged, by the pairs that need them: `sub resource(4,30,0)` 102; `not learned(5372)` 100.

Leaps, taken to land on level ground: 2514 Flow: Fatal Smash III, 2515 Flow: Strikethrough, 2518 Flow: Landslide III, 2542 Flow: Nimbus Strike, 2759 Rising Wolf Fang, 3045 Absolute: Rock Smash, 5362 Prime: Skull Crusher.

## Succession forms

A "Succession: ..." skill that nothing starts: the skill of the same name does its damage.

| skill | name | becomes | damage | hits |
|---|---|---|---|---|
| 3035 | Absolute: Ankle Hook | 5365 Succession: Ankle Hook | 2633% x1, 2633% x1 | same |
| 3036 | Absolute: Martial Deva | 5366 Succession: Martial Deva | 1737% x2 | same damage |

5330 Prime: Discharge Energy (no damage line) adds attacks to: Flow: Savage Fang, Combo: Final Blow, Flow: Bombardment, Absolute: Ankle Hook, Absolute: Martial Deva.

## Left out

72 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 34: replaced by a later version, or the form or a stronger version of a skill
- 21: Awakening only: asks for the awakening weapon or stands in its window
- 11: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Succession versions still in the tables that no skill points to any more, so taken as removed from the game (`removed` in the data file): 5465 Succession: Crouching Wolf (no damage).

Attacks in the class's file whose number is no skill above: 10127 Taunt (34), 10128 Normal Attack (45).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 2482 | Flow: Prey Hunt | 6 | 1012% x2 | same | 190, 107 |
| 2490 | Flow: Savage Fang | 6 | 3647% x2 | same | 380, 382, 384 |
| 2514 | Flow: Fatal Smash III | 5 | 2786% x2 | same | 299, 299 |
| 2515 | Flow: Strikethrough | 6 | 1990% x2 | same | 240 |
| 2518 | Flow: Landslide III | 5 | 2786% x3 | same | 377, 372 |
| 2542 | Flow: Nimbus Strike | 12 | 1990% x1 | same | 288, 248 |
| 2549 | Combo: Venom Fang | 3 | 3158% x2 | same | 307, 218 |
| 2550 | Combo: Final Blow | 3 | 3158% x2 | same | 382, 380 |
| 2551 | Combo: Hurricane | 3 | 3259% x2 | other hits than the tooltip's | 53, 205, 223 |
| 2553 | Flow: Deathstrike | 3 | 3259% x2 | same | 212, 191 |
| 2554 | Flow: Bombardment | 3 | 3259% x2 | same | 222, 260 |
| 2557 | Rising Blast Combo | 0 | 3907% x4 | same, on one enemy | 232, 299 |
| 2759 | Rising Wolf Fang | 10 | 2881% x2, 2881% x2 | same | 314 |
| 2910 | Perfect Blow | 15 | 2502% x2 | same | 185 |
| 2911 | Iron Fist Fury | 15 | 3134% x2 | same | 499 |
| 3030 | Absolute: Heavy Fist | 0 | 1670% x1, 1670% x1, 1670% x1, 1670% x1 | same, with a key held or pressed | 136, 164 |
| 3031 | Absolute: Fist of True Strength | 5 | 2324% x1 | same | 171 |
| 3032 | Absolute: Triple Flying Kick | 0 | 1783% x1, 1872% x1 | same, line by line, over all its pieces | 253 |
| 3034 | Absolute: Mass Destruction | 5 | 1104% x1 | same, with a key held or pressed | 117, 108, 8, 117 |
| 3035 | Absolute: Ankle Hook | 5 | 2633% x1, 2633% x1, 1809% x2 | same, line by line, over all its pieces | 395, 306 |
| 3036 | Absolute: Martial Deva | 5 | 1737% x2 | same | 390, 263 |
| 3037 | Absolute: Taebaek Kick | 3 | 3094% x2, 3094% x2 | same, with a key held or pressed | 222, 142, 222, 269 |
| 3042 | Absolute: Massive Suppression | 15 | 1405% x3 | same, with a key held or pressed | 142, 140, 179 |
| 3043 | Absolute: Twisted Collision | 5 | 1990% x2 | same | 247, 8, 301, 235 |
| 3045 | Absolute: Rock Smash | 5 | 2477% x2 | same | 379 |
| 3046 | Absolute: Tornado Kick | 5 | 3361% x2 | same | 294, 394 |
| 3047 | Absolute: Sweeping Kick | 5 | 1599% x2, 1599% x2 | same, with a key held or pressed | 179, 157, 179 |
| 3052 | Absolute: Explosive Blow | 3 | 3158% x2 | same | 386, 259 |
| 3094 | Absolute: Stalking Wolf | 6 | 1656% x2, 1822% x2, 1987% x2 | same, with a key held or pressed | 317, 282 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 453 |
| 4042 | Wolf's Explosive Fangs | 8 | 3571% x2, 3571% x2, 4214% x2, 4214% x2 | same, line by line | 421, 367, 366 |
| 4043 | Explosive Jolt | 7 | 2606% x1, 5241% x2 | same | 406, 404 |
| 5338 | Prime: Knee Hammer III | 5 | 3659% x2 | same | 234, 265 |
| 5341 | Prime: Somersault III | 8 | 3907% x2 | same | 350, 351 |
| 5344 | Prime: Hidden Claw III | 4 | 2735% x2, 3647% x1 | same | 262, 178, 134 |
| 5348 | Prime: Crimson Fang IV | 4 | 3259% x2, 4346% x1 | same | 278, 483, 278, 483 |
| 5352 | Prime: Fist Fury IV | 8 | 4620% x1, 4620% x2 | same, line by line, over all its pieces | 341, 343, 361 |
| 5356 | Prime: Adamantine IV | 4 | 4211% x2, 4211% x1 | same | 360, 355, 317, 312 |
| 5357 | Prime: Roaring Tiger | 5 | 6313% x2, 7577% x1 | same, with a key held or pressed | 324, 324, 216, 324, 216 |
| 5358 | Prime: Wolf's Fang | 8 | 4213% x2, 5898% x2 | same, line by line | 342, 342, 119, 124, 358 |
| 5359 | Prime: Rage Hammer | 8 | 5882% x2, 7059% x2 | same | 254, 231, 317 |
| 5360 | Prime: Wolf's Hunger | 8 | 1687% x2, 1687% x2 | same, with a key held or pressed | 361, 322 |
| 5361 | Prime: Rampaging Predator | 8 | 4663% x2 | same | 311, 306, 306 |
| 5362 | Prime: Skull Crusher | 8 | 5202% x2 | same | 280, 280 |
| 5372 | Heart and Soul | 8 | 6856% x2, 6528% x3 | same, line by line | 253, 172, 253, 172 |
