# Mystic Succession from the game's files

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`mystic-succession.json`](mystic-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 63 |
| with damage | 41 |
| hits explained | 40 |
| hits not explained | 1 |
| with ways into other skills | 41 |
| starts | 110 |
| pairs "start of A into B" with a way in | 2816 |
| of them only with a condition that could not be judged | 103 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 241 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../mystic-succession/skill-tooltips.json) (S04, 2026-12-22) | 100 of 100 |
| cooldowns | 100 of 100 |
| tooltip lines | 756 the same; 2 only in the game, 2 only in ours |
| key lines | 214 the same; 0 only in the game, 0 only in ours |
| skills with damage | 39 in both; 2 only here, 30 only in ours |
| hits against the tooltip | 24 same; 11 same, with a key held or pressed; 2 same, line by line; 1 each tooltip line alone; 1 not explained; 1 same, with every max used; 1 same, line by line, over all its pieces |
| the time rule against the lengths stored in the class's file | 4644 of 4648 directly, 4 more when counted in steps of 1/100 s; 109 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 45136 of 294038: kind 21 44265, word 246 468, word 216 403 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 2655 | Sweeping Kick IV | damage only in ours | | replaced here by 5387 Prime: Sweeping Kick III |
| 2658 | Soul Basher III | damage only in ours | | replaced here by 5390 Prime: Soul Basher III |
| 2669 | Hidden Claw IV | damage only in ours | | replaced here by 5394 Prime: Hidden Claw IV |
| 2677 | Thunder Pound IV | damage only in ours | | replaced here by 5402 Prime: Thunder Pound IV |
| 2704 | Somersault IV | damage only in ours | | replaced here by 5403 Prime: Somersault |
| 2722 | Roaring Tiger V | damage only in ours | | replaced here by 5404 Prime: Roaring Tiger |
| 2727 | Rage Hammer V | damage only in ours | | replaced here by 5406 Prime: Rage Hammer |
| 2731 | Fist Fury IV | damage only in ours | | replaced here by 5398 Prime: Fist Fury IV |
| 3053 | Absolute: Heavy Fist | damage only in ours | | replaced here by 2621 Heavy Fist X |
| 3054 | Absolute: Fist of True Strength | damage only in ours | | replaced here by 2625 Fist of True Strength III |
| 3055 | Absolute: Triple Flying Kick | damage only in ours | | replaced here by 2630 Triple Flying Kick V |
| 3056 | Absolute: Adamantine | damage only in ours | | replaced here by 2639 Adamantine III |
| 3057 | Absolute: Sweeping Kick | damage only in ours | | replaced here by 5387 Prime: Sweeping Kick III |
| 3058 | Absolute: Soul Basher | damage only in ours | | replaced here by 5390 Prime: Soul Basher III |
| 3059 | Absolute: Ankle Hook | damage only in ours | | replaced here by 2661 Ankle Hook III |
| 3060 | Absolute: Martial Deva | damage only in ours | | replaced here by 2664 Martial Deva III |
| 3061 | Absolute: Hidden Claw | damage only in ours | | replaced here by 5394 Prime: Hidden Claw IV |
| 3062 | Absolute: Thunder Pound | damage only in ours | | replaced here by 5402 Prime: Thunder Pound IV |
| 3063 | Absolute: Death Clout | damage only in ours | | an Absolute skill, which the data leaves out of Succession; it has the version before, 2688 Flow: Death Clout II |
| 3064 | Absolute: Elbow Edge | damage only in ours | | replaced here by 2693 Elbow Edge III |
| 3065 | Absolute: Rib Crusher | damage only in ours | | an Absolute skill, which the data leaves out of Succession; it has the version before, 2696 Flow: Rib Crusher III |
| 3066 | Absolute: Tornado Kick | damage only in ours | | replaced here by 5384 Prime: Tornado Kick III |
| 3067 | Absolute: Somersault | damage only in ours | | replaced here by 5403 Prime: Somersault |
| 3068 | Absolute: Twisted Collision | damage only in ours | | replaced here by 2709 Twisted Collision IV |
| 3069 | Absolute: Roaring Tiger | damage only in ours | | replaced here by 5404 Prime: Roaring Tiger |
| 3070 | Absolute: Rage Hammer | damage only in ours | | replaced here by 5406 Prime: Rage Hammer |
| 3071 | Absolute: Fist Fury | damage only in ours | | replaced here by 5398 Prime: Fist Fury IV |
| 3258 | Absolute: Mass Destruction | damage only in ours | | an Absolute skill, which the data leaves out of Succession; it has the version before, 2651 Flow: Mass Destruction |
| 3261 | Absolute: Binding Knee Strike | damage only in ours | | replaced here by 2700 Binding Knee Strike |
| 5463 | Succession: Flow: Blowdrive | damage only in ours | | replaced here by 2679 Flow: Blowdrive |
| 2772 | Cestus Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 2630 | Triple Flying Kick V | hits | tooltip 1372% x1, 1235% x1; found 1372%: 1; 1235%: none | **unexplained** |

Left out of the table: 2 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(2787)` 97; `sub resource(4,30,0)` 6.

Leaps, taken to land on level ground: 2709 Twisted Collision IV.

## Notes

- Triple Flying Kick: the tooltip gives attack 3 a lower damage (1235%), but the attack in the file has the same line as attacks 1 and 2.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 2621 | Heavy Fist X | 0 | 1267% x1, 1267% x3, 1267% x1, 1267% x1, 1267% x1 | same, with a key held or pressed | 483, 372, 538, 461, 436, 475, 202, 336 |
| 2625 | Fist of True Strength III | 5 | 1559% x1, 1559% x1 | each tooltip line alone | 147 |
| 2630 | Triple Flying Kick V | 0 | 1372% x1, 1235% x1 | not explained | 152 |
| 2639 | Adamantine III | 4 | 1064% x2 | same | 290, 367, 362, 285 |
| 2651 | Flow: Mass Destruction | 5 | 1263% x1 | same | 182, 188, 188 |
| 2661 | Ankle Hook III | 5 | 729% x1, 729% x2 | same | 324, 380 |
| 2664 | Martial Deva III | 5 | 762% x2 | same | 252, 345 |
| 2670 | Flow: Deathstrike | 0 | 1015% x2 | same | 197 |
| 2671 | Flow: Savage Fang | 7 | 1551% x2 | same | 370, 372, 202 |
| 2673 | Flow: Prey Hunt | 0 | 967% x2 | same | 134 |
| 2679 | Flow: Blowdrive | 5 | 796% x2 | same | 189, 206 |
| 2685 | Flow: Recoil Slam | 3 | 1146% x2 | same | 157, 255, 166 |
| 2688 | Flow: Death Clout II | 3 | 5630% x2 | same | 181, 352 |
| 2693 | Elbow Edge III | 5 | 1248% x1, 1248% x2 | same, with a key held or pressed | 187, 169 |
| 2696 | Flow: Rib Crusher III | 0 | 1889% x1, 1889% x2 | same, with a key held or pressed | 286 |
| 2699 | Flow: Tornado Kick III | 5 | 2033% x2 | same | 284, 396 |
| 2700 | Binding Knee Strike | 15 | 1840% x1 | same, with a key held or pressed | 185, 185 |
| 2709 | Twisted Collision IV | 5 | 1518% x2 | same | 238, 235 |
| 2732 | Wolf's Frenzy | 24 | 1653% x1 | same, with a key held or pressed | 191, 177 |
| 2772 | Cestus Training V | 0 | 1018% x2, 1018% x1, 1018% x1, 1018% x1, 1018% x1, 1018% x1 | same, with a key held or pressed | 222, 323 |
| 2774 | Unbridled Wrath | 10 | 5402% x2 | same | 229, 241 |
| 2775 | Nature's Wrath | 9 | 3484% x2 | same | 229, 241 |
| 2787 | Hurricane Kick | 7 | 5906% x1, 5906% x2 | same, with every max used | 148, 144, 123, 128, 139, 136, 136, 128, 139, 119, 124, 124 |
| 2935 | Perfect Blow | 15 | 2498% x2 | same | 148 |
| 2936 | Iron Fist Fury | 15 | 3167% x2 | same | 238 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 483 |
| 4058 | Raging Wolf | 60 | 3467% x1 | same | 293 |
| 4059 | Thrashing Wolf | 15 | 4273% x1 | same, with a key held or pressed | 304 |
| 5384 | Prime: Tornado Kick III | 5 | 7289% x2 | same | 253, 242, 350, 340 |
| 5387 | Prime: Sweeping Kick III | 5 | 3660% x2, 3660% x2 | same, with a key held or pressed | 307, 299, 156, 163 |
| 5390 | Prime: Soul Basher III | 3 | 3272% x1, 3272% x3, 5222% x2 | same, with a key held or pressed | 68, 68 |
| 5394 | Prime: Hidden Claw IV | 4 | 4949% x1, 3660% x1, 3660% x2 | same | 348, 162, 169, 408 |
| 5398 | Prime: Fist Fury IV | 5 | 3846% x1, 3846% x2 | same, with a key held or pressed | 254, 376, 241, 227, 282, 360 |
| 5402 | Prime: Thunder Pound IV | 5 | 2062% x7, 2062% x2 | same | 238, 303 |
| 5403 | Prime: Somersault | 8 | 4997% x2 | same | 388, 394 |
| 5404 | Prime: Roaring Tiger | 5 | 6259% x2, 13556% x2 | same, line by line, over all its pieces | 351, 366, 329, 350 |
| 5405 | Prime: Scissor Kick | 6 | 3072% x2, 3072% x2 | same, with a key held or pressed | 244, 226, 277, 261 |
| 5406 | Prime: Rage Hammer | 8 | 6226% x2, 14081% x2 | same, line by line | 237, 249 |
| 5407 | Prime: Sea Burial | 7 | 6649% x2 | same | 111, 96, 243, 229 |
| 5408 | Prime: Wave Orb | 10 | 6552% x2, 17137% x2 | same, line by line | 244, 137, 244, 137 |
| 6127 | Elvia: Severed Fate | 15 | 11018% x2 | same | 389 |
