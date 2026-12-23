# Maehwa Succession from the game's files

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`maehwa-succession.json`](maehwa-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 67 |
| with damage | 49 |
| hits explained | 49 |
| hits not explained | 0 |
| with ways into other skills | 49 |
| starts | 68 |
| pairs "start of A into B" with a way in | 2108 |
| of them only with a condition that could not be judged | 136 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 225 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../maehwa-succession/skill-tooltips.json) (S04, 2026-12-22) | 112 of 112 |
| cooldowns | 112 of 112 |
| tooltip lines | 778 the same; 2 only in the game, 4 only in ours |
| key lines | 267 the same; 0 only in the game, 0 only in ours |
| skills with damage | 46 in both; 2 only here, 35 only in ours |
| hits against the tooltip | 36 same; 6 same, with a key held or pressed; 3 same, line by line, over all its pieces; 2 same, line by line, over all its versions; 1 each tooltip line alone; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 4118 of 4122 directly, 4 more when counted in steps of 1/100 s; 90 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 35444 of 253475: kind 21 35217, word 216 221, word 75 6 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 3734 | (Not in Use) Black Spirit: Petal Swirl III | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 3739 | (Not in Use) Black Spirit: Moonrise III | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 1518 | Whirlwind Cut IV | damage only in ours | | replaced here by 4185 Prime: Whirlwind Cut |
| 1537 | Carver III | damage only in ours | | replaced here by 4677 Prime: Carver IV |
| 1543 | Charged Stub Arrow | damage only in ours | | replaced here by 4244 Prime: Charged Stub Arrow |
| 1553 | Divider V | damage only in ours | | replaced here by 4682 Prime: Divider III |
| 1557 | Dragon Bite III | damage only in ours | | replaced here by 4177 Prime: Dragon Bite |
| 1560 | Blooming | damage only in ours | | replaced here by 4674 Prime: Blooming III |
| 1563 | Blind Thrust III | damage only in ours | | replaced here by 4680 Prime: Blind Thrust IV |
| 1580 | Blind Slash II | damage only in ours | | replaced here by 4181 Prime: Blind Slash |
| 2034 | Red: Blooming III | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 3175 | Absolute: Slice | damage only in ours | | replaced here by 1512 Slice X |
| 3176 | Absolute: Whirlwind Cut | damage only in ours | | replaced here by 4185 Prime: Whirlwind Cut |
| 3177 | Absolute: Retaliation | damage only in ours | | replaced here by 1525 Retaliation III |
| 3178 | Absolute: Upper Kick | damage only in ours | | replaced here by 1527 Upper Kick |
| 3179 | Absolute: Blunt Kick | damage only in ours | | replaced here by 1528 Blunt Kick |
| 3180 | Absolute: Sweep Kick | damage only in ours | | replaced here by 1529 Sweep Kick |
| 3181 | Absolute: Roundhouse Kick | damage only in ours | | replaced here by 1530 Roundhouse Kick |
| 3182 | Absolute: Carver | damage only in ours | | replaced here by 4677 Prime: Carver IV |
| 3183 | Absolute: Stub Arrow | damage only in ours | | replaced here by 1540 Stub Arrow II |
| 3184 | Absolute: Divider | damage only in ours | | replaced here by 4682 Prime: Divider III |
| 3185 | Absolute: Dragon Bite | damage only in ours | | replaced here by 4177 Prime: Dragon Bite |
| 3186 | Absolute: Dragon Claw | damage only in ours | | replaced here by 1558 Dragon Claw |
| 3187 | Absolute: Blind Thrust | damage only in ours | | replaced here by 4680 Prime: Blind Thrust IV |
| 3188 | Absolute: Nemesis Slash | damage only in ours | | replaced here by 1565 Nemesis Slash II |
| 3189 | Absolute: Blooming | damage only in ours | | replaced here by 4674 Prime: Blooming III |
| 3190 | Absolute: Lunar Slash | damage only in ours | | replaced here by 1568 Lunar Slash |
| 3191 | Absolute: Red Moon | damage only in ours | | replaced here by 4684 Prime: Red Moon III |
| 3192 | Absolute: Cyclone Slash | damage only in ours | | replaced here by 1578 Cyclone Slash II |
| 3193 | Absolute: Blind Slash | damage only in ours | | replaced here by 4181 Prime: Blind Slash |
| 3194 | Absolute: Decapitation | damage only in ours | | replaced here by 4687 Prime: Decapitation IV |
| 3195 | Absolute: Backstep Slash | damage only in ours | | replaced here by 1596 Backstep Slash III |
| 3231 | Absolute: Charged Stub Arrow | damage only in ours | | replaced here by 4244 Prime: Charged Stub Arrow |
| 6782 | Red: Carver IV | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 6785 | Red: Divider III | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 6788 | Red: Red Moon III | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 6792 | Red: Decapitation IV | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 2039 | Kerispear Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Left out of the table: 2 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(1545)` 128; `hit connected` 5; `buff(6556,0,0)` 3.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 1512 | Slice X | 0 | 2241% x1, 2241% x1, 2241% x1 | each tooltip line alone | 290, 263, 268, 212, 287 |
| 1521 | Whirlwind Cut: Cyclone | 0 | 2806% x1 | same | 218 |
| 1525 | Retaliation III | 20 | 1635% x1 | same | 270 |
| 1526 | Retaliation: Decapitation | 50 | 2438% x1 | same | 255 |
| 1527 | Upper Kick | 7 | 603% x1 | same | 92, 80 |
| 1528 | Blunt Kick | 7 | 676% x1 | same | 116 |
| 1529 | Sweep Kick | 7 | 864% x1 | same | 100 |
| 1530 | Roundhouse Kick | 7 | 1191% x1 | same | 99 |
| 1531 | Ultimate: Upper Kick | 7 | 865% x1 | same | 92, 80 |
| 1532 | Ultimate: Blunt Kick | 7 | 904% x1 | same | 94 |
| 1533 | Ultimate: Sweep Kick | 7 | 1110% x1 | same | 88 |
| 1534 | Ultimate: Roundhouse Kick | 7 | 1948% x1 | same | 86 |
| 1540 | Stub Arrow II | 15 | 846% x2 | same | 97, 83, 68, 77, 103 |
| 1544 | Charged Stub Arrow: Enhanced | 7 | 1680% x2 | same, with a key held or pressed | 137 |
| 1545 | Razorblade Corolla | 7 | 2709% x2, 5417% x2 | same | 224, 203 |
| 1558 | Dragon Claw | 6 | 932% x2, 940% x2 | same, line by line, over all its pieces | 62 |
| 1559 | Ultimate: Dragon Claw | 5 | 1088% x2, 1084% x2 | same, line by line, over all its pieces | 62 |
| 1565 | Nemesis Slash II | 13 | 598% x2 | same | 212 |
| 1566 | Ultimate: Nemesis Slash | 20 | 682% x3, 957% x3 | same, line by line, over all its versions | 181 |
| 1567 | Blooming: Phantom | 15 | 949% x2, 813% x4 | same | 373 |
| 1568 | Lunar Slash | 8 | 876% x2, 876% x2 | same, with a key held or pressed | 118 |
| 1571 | Arrow Grapple III | 6 | 2076% x2 | same | 122 |
| 1574 | Chaos: Red Moon III | 7 | 1121% x2, 1121% x2, 1121% x4, 1121% x2 | same | 415 |
| 1578 | Cyclone Slash II | 10 | 684% x1, 1018% x2 | same | 230, 181 |
| 1581 | Ultimate: Blind Slash | 10 | 1224% x2 | same | 106 |
| 1586 | Maehwa: Decapitation V | 10 | 535% x2, 997% x2 | same | 300 |
| 1596 | Backstep Slash III | 5 | 940% x2 | same | 119 |
| 1619 | Backstab | 6 | 3648% x2 | same | 58 |
| 2039 | Kerispear Training V | 0 | 1818% x1, 1818% x1, 1818% x1, 1818% x1 | same, with a key held or pressed | 153, 191 |
| 2746 | Chaos: Crimson Gust | 9 | 4370% x3 | same | 259 |
| 2821 | Blooming Stride | 15 | 3984% x3 | same | 104 |
| 2822 | Blooming Step | 15 | 3906% x3 | same | 99 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 506 |
| 4036 | Decapitating Dragon | 9 | 5066% x1, 6322% x2 | same | 285, 248 |
| 4037 | Decapitating Cyclone | 9 | 3787% x1, 3787% x1, 3274% x2 | same | 285, 254 |
| 4177 | Prime: Dragon Bite | 3 | 1843% x2, 1336% x1, 3323% x2 | same, line by line, over all its pieces | 91 |
| 4181 | Prime: Blind Slash | 7 | 5514% x2 | same | 106 |
| 4185 | Prime: Whirlwind Cut | 5 | 1766% x2, 1766% x2, 1766% x1 | within the tooltip's max | 253 |
| 4243 | Prime: Blade of Maehwa | 180 | 422% x1 | same, line by line, over all its versions | 62 |
| 4244 | Prime: Charged Stub Arrow | 0 | 3194% x2 | same, with a key held or pressed | 106 |
| 4674 | Prime: Blooming III | 12 | 6810% x1, 7208% x2 | same | 317 |
| 4677 | Prime: Carver IV | 6 | 2809% x2, 5615% x2 | same, with a key held or pressed | 220, 341 |
| 4680 | Prime: Blind Thrust IV | 6 | 2535% x2 | same | 146 |
| 4682 | Prime: Divider III | 5 | 2015% x2, 2687% x2 | same, with a key held or pressed | 206 |
| 4684 | Prime: Red Moon III | 7 | 3317% x2, 3317% x2, 3317% x4, 3317% x2 | same | 415 |
| 4687 | Prime: Decapitation IV | 7 | 2732% x2, 5464% x2 | same | 273, 247 |
| 4688 | Prime: Frostfeint | 4 | 2425% x2 | same | 222, 216 |
| 4689 | Prime: Petal Swirl | 7 | 5080% x2 | same | 395, 375 |
| 6124 | Elvia: Silent Blade's Light | 15 | 8050% x3 | same | 398 |
