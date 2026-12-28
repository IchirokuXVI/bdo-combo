# Maehwa Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`maehwa-succession.json`](maehwa-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 57 |
| with damage | 41 |
| hits explained | 40 |
| hits not explained | 1 |
| with ways into other skills | 41 |
| starts | 63 |
| pairs "start of A into B" with a way in | 1539 |
| of them only with a condition that could not be judged | 67 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 225 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../maehwa-succession/skill-tooltips.json) (S04, 2026-12-22) | 112 of 112 |
| cooldowns | 112 of 112 |
| tooltip lines | 778 the same; 2 only in the game, 4 only in ours |
| key lines | 267 the same; 0 only in the game, 0 only in ours |
| skills with damage | 36 in both; 2 only here, 45 only in ours |
| hits against the tooltip | 28 same; 5 same, with a key held or pressed; 3 same, line by line, over all its pieces; 2 same, line by line, over all its versions; 1 each tooltip line alone; 1 within the tooltip's max; 1 not explained |
| the time rule against the lengths stored in the class's file | 4172 of 4176 directly, 4 more when counted in steps of 1/100 s; 90 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 227 of 253475: word 216 221, word 75 6 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 3734 | (Not in Use) Black Spirit: Petal Swirl III | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 3739 | (Not in Use) Black Spirit: Moonrise III | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 1512 | Slice X | damage only in ours | | replaced here by 3175 Absolute: Slice |
| 1518 | Whirlwind Cut IV | damage only in ours | | replaced here by 4185 Prime: Whirlwind Cut |
| 1525 | Retaliation III | damage only in ours | | replaced here by 3177 Absolute: Retaliation |
| 1527 | Upper Kick | damage only in ours | | replaced here by 3178 Absolute: Upper Kick |
| 1528 | Blunt Kick | damage only in ours | | replaced here by 3179 Absolute: Blunt Kick |
| 1529 | Sweep Kick | damage only in ours | | replaced here by 3180 Absolute: Sweep Kick |
| 1530 | Roundhouse Kick | damage only in ours | | replaced here by 3181 Absolute: Roundhouse Kick |
| 1531 | Ultimate: Upper Kick | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 1532 | Ultimate: Blunt Kick | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 1533 | Ultimate: Sweep Kick | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 1534 | Ultimate: Roundhouse Kick | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 1537 | Carver III | damage only in ours | | replaced here by 4677 Prime: Carver IV |
| 1540 | Stub Arrow II | damage only in ours | | replaced here by 3183 Absolute: Stub Arrow |
| 1543 | Charged Stub Arrow | damage only in ours | | replaced here by 4244 Prime: Charged Stub Arrow |
| 1544 | Charged Stub Arrow: Enhanced | damage only in ours | | no way in the class's file starts it; 10 attacks of other skills' pieces have its number |
| 1553 | Divider V | damage only in ours | | replaced here by 4682 Prime: Divider III |
| 1557 | Dragon Bite III | damage only in ours | | replaced here by 4177 Prime: Dragon Bite |
| 1558 | Dragon Claw | damage only in ours | | replaced here by 3186 Absolute: Dragon Claw |
| 1559 | Ultimate: Dragon Claw | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 1560 | Blooming | damage only in ours | | replaced here by 4674 Prime: Blooming III |
| 1563 | Blind Thrust III | damage only in ours | | replaced here by 4680 Prime: Blind Thrust IV |
| 1565 | Nemesis Slash II | damage only in ours | | replaced here by 3188 Absolute: Nemesis Slash |
| 1567 | Blooming: Phantom | damage only in ours | | no way in the class's file starts it; 22 attacks of other skills' pieces have its number |
| 1568 | Lunar Slash | damage only in ours | | replaced here by 3190 Absolute: Lunar Slash |
| 1574 | Chaos: Red Moon III | damage only in ours | | no way in the class's file starts it; 50 attacks of other skills' pieces have its number |
| 1578 | Cyclone Slash II | damage only in ours | | replaced here by 3192 Absolute: Cyclone Slash |
| 1580 | Blind Slash II | damage only in ours | | replaced here by 4181 Prime: Blind Slash |
| 1581 | Ultimate: Blind Slash | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 1586 | Maehwa: Decapitation V | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 1596 | Backstep Slash III | damage only in ours | | replaced here by 3195 Absolute: Backstep Slash |
| 2034 | Red: Blooming III | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 3176 | Absolute: Whirlwind Cut | damage only in ours | | replaced here by 4185 Prime: Whirlwind Cut |
| 3182 | Absolute: Carver | damage only in ours | | replaced here by 4677 Prime: Carver IV |
| 3184 | Absolute: Divider | damage only in ours | | replaced here by 4682 Prime: Divider III |
| 3185 | Absolute: Dragon Bite | damage only in ours | | replaced here by 4177 Prime: Dragon Bite |
| 3187 | Absolute: Blind Thrust | damage only in ours | | replaced here by 4680 Prime: Blind Thrust IV |
| 3189 | Absolute: Blooming | damage only in ours | | replaced here by 4674 Prime: Blooming III |
| 3191 | Absolute: Red Moon | damage only in ours | | replaced here by 4684 Prime: Red Moon III |
| 3193 | Absolute: Blind Slash | damage only in ours | | replaced here by 4181 Prime: Blind Slash |
| 3194 | Absolute: Decapitation | damage only in ours | | replaced here by 4687 Prime: Decapitation IV |
| 3231 | Absolute: Charged Stub Arrow | damage only in ours | | replaced here by 4244 Prime: Charged Stub Arrow |
| 6782 | Red: Carver IV | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 6785 | Red: Divider III | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 6788 | Red: Red Moon III | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 6792 | Red: Decapitation IV | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 2039 | Kerispear Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 4674 | Prime: Blooming III | hits | tooltip 6810% x1, 7208% x2; found 6810%: 2; 7208%: none | **unexplained** |

Left out of the table: 2 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(1545)` 59; `hit connected` 5; `buff(6556,0,0)` 3.

## Left out

78 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 41: replaced by a later version, or the form or a stronger version of a skill
- 18: Awakening only: asks for the awakening weapon or stands in its window
- 13: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3741 Black Spirit: Maehwa: Decapitation I, 3742 Black Spirit: Maehwa: Decapitation II, 3743 Black Spirit: Maehwa: Decapitation III, 3744 Black Spirit: Maehwa: Decapitation IV, 3745 Black Spirit: Maehwa: Decapitation V, 3746 Black Spirit: Absolute: Decapitation, 3747 Black Spirit: Chaos: Red Moon I, 3748 Black Spirit: Chaos: Red Moon II, 3749 Black Spirit: Chaos: Red Moon III, 3750 Black Spirit: Absolute: Red Moon, 4771 Black Spirit: Prime: Decapitation I, 4772 Black Spirit: Prime: Decapitation II, 4773 Black Spirit: Prime: Decapitation III, 4774 Black Spirit: Prime: Decapitation IV, 4775 Black Spirit: Prime: Red Moon I, 4776 Black Spirit: Prime: Red Moon II, 4777 Black Spirit: Prime: Red Moon III.

Attacks in the class's file whose number is no skill above: 10124 Charge (40).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 1520 | Ultimate: Whirlwind Cut | 7 | 3317% x4 | same | 198, 197 |
| 1521 | Whirlwind Cut: Cyclone | 0 | 2806% x1 | same | 218 |
| 1526 | Retaliation: Decapitation | 50 | 2438% x1 | same | 255 |
| 1538 | Carver: Typhoon | 6 | 5615% x2 | same | 398, 353 |
| 1545 | Razorblade Corolla | 7 | 2709% x2, 5417% x2 | same | 224, 203 |
| 1566 | Ultimate: Nemesis Slash | 20 | 682% x3, 957% x3 | same, line by line, over all its versions | 181 |
| 1571 | Arrow Grapple III | 6 | 2076% x2 | same | 122 |
| 1619 | Backstab | 6 | 3648% x2 | same | 58 |
| 2039 | Kerispear Training V | 0 | 1818% x1, 1818% x1, 1818% x1, 1818% x1 | same, with a key held or pressed | 153, 191 |
| 2746 | Chaos: Crimson Gust | 9 | 4370% x3 | same | 259 |
| 2821 | Blooming Stride | 15 | 3984% x3 | same | 104 |
| 2822 | Blooming Step | 15 | 3906% x3 | same | 99 |
| 3175 | Absolute: Slice | 0 | 2385% x1, 2385% x1, 2385% x1 | each tooltip line alone | 290, 212, 263, 268 |
| 3177 | Absolute: Retaliation | 15 | 2228% x1 | same | 270 |
| 3178 | Absolute: Upper Kick | 7 | 1276% x1 | same | 92, 80 |
| 3179 | Absolute: Blunt Kick | 7 | 1440% x1 | same | 94 |
| 3180 | Absolute: Sweep Kick | 7 | 1935% x1 | same | 88 |
| 3181 | Absolute: Roundhouse Kick | 7 | 3092% x1 | same | 86 |
| 3183 | Absolute: Stub Arrow | 14 | 1103% x2 | same | 97, 83, 77, 68 |
| 3186 | Absolute: Dragon Claw | 5 | 1926% x2, 1650% x2 | same, line by line, over all its pieces | 62 |
| 3188 | Absolute: Nemesis Slash | 13 | 918% x2 | same | 212 |
| 3190 | Absolute: Lunar Slash | 7 | 1878% x2, 1878% x2 | same, with a key held or pressed | 118 |
| 3192 | Absolute: Cyclone Slash | 9 | 954% x1, 1444% x2 | same | 230, 224, 181 |
| 3195 | Absolute: Backstep Slash | 5 | 1114% x2 | same | 119 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 506 |
| 4036 | Decapitating Dragon | 9 | 5066% x1, 6322% x2 | same | 285, 248 |
| 4037 | Decapitating Cyclone | 9 | 3787% x1, 3787% x1, 3274% x2 | same | 285, 254 |
| 4177 | Prime: Dragon Bite | 3 | 1843% x2, 1336% x1, 3323% x2 | same, line by line, over all its pieces | 91, 91 |
| 4181 | Prime: Blind Slash | 7 | 5514% x2 | same | 106 |
| 4185 | Prime: Whirlwind Cut | 5 | 1766% x2, 1766% x2, 1766% x1 | within the tooltip's max | 253 |
| 4243 | Prime: Blade of Maehwa | 180 | 422% x1 | same, line by line, over all its versions | 62 |
| 4244 | Prime: Charged Stub Arrow | 0 | 3194% x2 | same, with a key held or pressed | 106 |
| 4674 | Prime: Blooming III | 12 | 6810% x1, 7208% x2 | not explained | 153, 119 |
| 4677 | Prime: Carver IV | 6 | 2809% x2, 5615% x2 | same, with a key held or pressed | 116, 341 |
| 4680 | Prime: Blind Thrust IV | 6 | 2535% x2 | same | 146, 97 |
| 4682 | Prime: Divider III | 5 | 2015% x2, 2687% x2 | same, with a key held or pressed | 136 |
| 4684 | Prime: Red Moon III | 7 | 3317% x2, 3317% x2, 3317% x4, 3317% x2 | same, line by line, over all its pieces | 339 |
| 4687 | Prime: Decapitation IV | 7 | 2732% x2, 5464% x2 | same | 142, 247 |
| 4688 | Prime: Frostfeint | 4 | 2425% x2 | same | 222, 216 |
| 4689 | Prime: Petal Swirl | 7 | 5080% x2 | same | 395, 375 |
| 6124 | Elvia: Silent Blade's Light | 15 | 8050% x3 | same | 398 |
