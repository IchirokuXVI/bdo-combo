# Maehwa Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`maehwa-awakening.json`](maehwa-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 74 |
| with damage | 54 |
| hits explained | 54 |
| hits not explained | 0 |
| with ways into other skills | 53 |
| starts | 87 |
| pairs "start of A into B" with a way in | 1891 |
| of them only with a condition that could not be judged | 88 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 225 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../maehwa-awakening/skill-tooltips.json) (S04, 2026-12-22) | 120 of 120 |
| cooldowns | 120 of 120 |
| tooltip lines | 794 the same; 2 only in the game, 4 only in ours |
| key lines | 261 the same; 0 only in the game, 0 only in ours |
| skills with damage | 50 in both; 1 only here, 35 only in ours |
| hits against the tooltip | 41 same; 6 same, with a key held or pressed; 3 same, line by line, over all its pieces; 1 same, line by line, over all its versions; 1 same, with every max used; 1 same, line by line; 1 each tooltip line alone |
| the time rule against the lengths stored in the class's file | 4172 of 4176 directly, 4 more when counted in steps of 1/100 s; 90 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 35444 of 253475: kind 21 35217, word 216 221, word 75 6 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 3734 | (Not in Use) Black Spirit: Petal Swirl III | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 3739 | (Not in Use) Black Spirit: Moonrise III | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 1512 | Slice X | damage only in ours | | replaced here by 3175 Absolute: Slice |
| 1518 | Whirlwind Cut IV | damage only in ours | | replaced here by 3176 Absolute: Whirlwind Cut |
| 1525 | Retaliation III | damage only in ours | | replaced here by 3177 Absolute: Retaliation |
| 1527 | Upper Kick | damage only in ours | | replaced here by 3178 Absolute: Upper Kick |
| 1528 | Blunt Kick | damage only in ours | | replaced here by 3179 Absolute: Blunt Kick |
| 1529 | Sweep Kick | damage only in ours | | replaced here by 3180 Absolute: Sweep Kick |
| 1530 | Roundhouse Kick | damage only in ours | | replaced here by 3181 Absolute: Roundhouse Kick |
| 1531 | Ultimate: Upper Kick | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 1532 | Ultimate: Blunt Kick | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 1533 | Ultimate: Sweep Kick | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 1534 | Ultimate: Roundhouse Kick | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 1537 | Carver III | damage only in ours | | replaced here by 3182 Absolute: Carver |
| 1540 | Stub Arrow II | damage only in ours | | replaced here by 3183 Absolute: Stub Arrow |
| 1543 | Charged Stub Arrow | damage only in ours | | replaced here by 3231 Absolute: Charged Stub Arrow |
| 1544 | Charged Stub Arrow: Enhanced | damage only in ours | | no way in the class's file starts it; 10 attacks of other skills' pieces have its number |
| 1553 | Divider V | damage only in ours | | replaced here by 3184 Absolute: Divider |
| 1557 | Dragon Bite III | damage only in ours | | replaced here by 3185 Absolute: Dragon Bite |
| 1558 | Dragon Claw | damage only in ours | | replaced here by 3186 Absolute: Dragon Claw |
| 1559 | Ultimate: Dragon Claw | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 1560 | Blooming | damage only in ours | | replaced here by 3189 Absolute: Blooming |
| 1563 | Blind Thrust III | damage only in ours | | replaced here by 3187 Absolute: Blind Thrust |
| 1565 | Nemesis Slash II | damage only in ours | | replaced here by 3188 Absolute: Nemesis Slash |
| 1567 | Blooming: Phantom | damage only in ours | | no way in the class's file starts it; 22 attacks of other skills' pieces have its number |
| 1568 | Lunar Slash | damage only in ours | | replaced here by 3190 Absolute: Lunar Slash |
| 1574 | Chaos: Red Moon III | damage only in ours | | no way in the class's file starts it; 50 attacks of other skills' pieces have its number |
| 1578 | Cyclone Slash II | damage only in ours | | replaced here by 3192 Absolute: Cyclone Slash |
| 1580 | Blind Slash II | damage only in ours | | replaced here by 3193 Absolute: Blind Slash |
| 1581 | Ultimate: Blind Slash | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 1586 | Maehwa: Decapitation V | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 1596 | Backstep Slash III | damage only in ours | | replaced here by 3195 Absolute: Backstep Slash |
| 2034 | Red: Blooming III | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 6782 | Red: Carver IV | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 6785 | Red: Divider III | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 6788 | Red: Red Moon III | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 6792 | Red: Decapitation IV | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Left out of the table: 2 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(1545)` 55; `buff(6556,0,0)` 29; `hit connected` 4.

## Left out

61 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 31: replaced by a later version, or the form or a stronger version of a skill
- 15: Succession only
- 11: nothing starts it: a passive or not in use
- 4: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3741 Black Spirit: Maehwa: Decapitation I, 3742 Black Spirit: Maehwa: Decapitation II, 3743 Black Spirit: Maehwa: Decapitation III, 3744 Black Spirit: Maehwa: Decapitation IV, 3745 Black Spirit: Maehwa: Decapitation V, 3746 Black Spirit: Absolute: Decapitation, 3747 Black Spirit: Chaos: Red Moon I, 3748 Black Spirit: Chaos: Red Moon II, 3749 Black Spirit: Chaos: Red Moon III, 3750 Black Spirit: Absolute: Red Moon, 4771 Black Spirit: Prime: Decapitation I, 4772 Black Spirit: Prime: Decapitation II, 4773 Black Spirit: Prime: Decapitation III, 4774 Black Spirit: Prime: Decapitation IV, 4775 Black Spirit: Prime: Red Moon I, 4776 Black Spirit: Prime: Red Moon II, 4777 Black Spirit: Prime: Red Moon III.

Attacks in the class's file whose number is no skill above: 10124 Charge (40).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 1520 | Ultimate: Whirlwind Cut | 7 | 1723% x4 | same | 198, 197, 197 |
| 1521 | Whirlwind Cut: Cyclone | 0 | 2806% x1 | same | 218, 289 |
| 1526 | Retaliation: Decapitation | 50 | 2438% x1 | same | 255 |
| 1538 | Carver: Typhoon | 6 | 1679% x2 | same | 398 |
| 1545 | Razorblade Corolla | 7 | 2709% x2, 5417% x2 | same | 224, 203 |
| 1566 | Ultimate: Nemesis Slash | 20 | 682% x3, 957% x3 | same, line by line, over all its versions | 181 |
| 1571 | Arrow Grapple III | 6 | 2076% x2 | same | 122 |
| 1619 | Backstab | 6 | 3648% x2 | same | 58 |
| 2031 | Chain: Moonrise | 7 | 2152% x1, 2152% x1, 3613% x4, 3613% x2 | same | 306 |
| 2039 | Kerispear Training V | 0 | 1818% x1, 1818% x1, 1818% x1, 1818% x1 | same, with a key held or pressed | 153, 191, 200 |
| 2043 | Tenacious Edge IV | 5 | 6234% x1 | same, with every max used | 64 |
| 2047 | Moonrise IV | 7 | 5115% x2, 5115% x2 | same | 267 |
| 2049 | Oppression | 7 | 4164% x2 | same | 78 |
| 2053 | Petal Swirl IV | 7 | 8848% x2 | same | 212, 201, 212 |
| 2056 | Frost Pillars III | 7 | 7730% x2 | same | 233, 204, 233, 221 |
| 2057 | Flow: Tip of an Iceberg | 7 | 7516% x2, 7516% x2 | same, with a key held or pressed | 227, 232 |
| 2060 | Petal Drill III | 5 | 6278% x2 | same | 320, 320, 310 |
| 2063 | Petal Bloom III | 12 | 9570% x2, 12164% x3 | same, line by line | 188, 182 |
| 2064 | Ice Fang | 5 | 3492% x2 | same | 199 |
| 2067 | Moonbreak | 6 | 1233% x2 | same | 117 |
| 2068 | Flow: Moonlight Dash | 7 | 9570% x2 | same | 88 |
| 2069 | Frostfeint | 5 | 1704% x2 | same | 112 |
| 2070 | Flow: Cloud Stab | 0 | 4282% x3 | same | 73 |
| 2071 | Coldsnap | 8 | 3096% x2 | same | 181, 121 |
| 2746 | Chaos: Crimson Gust | 9 | 4370% x3 | same | 259 |
| 2821 | Blooming Stride | 15 | 3984% x3 | same | 104 |
| 2822 | Blooming Step | 15 | 3906% x3 | same | 99 |
| 3175 | Absolute: Slice | 0 | 2385% x1, 2385% x1, 2385% x1 | each tooltip line alone | 290, 212, 263, 268 |
| 3176 | Absolute: Whirlwind Cut | 0 | 1343% x2, 1343% x2 | same, with a key held or pressed | 253 |
| 3177 | Absolute: Retaliation | 15 | 2228% x1 | same | 270 |
| 3178 | Absolute: Upper Kick | 7 | 1276% x1 | same | 92, 80 |
| 3179 | Absolute: Blunt Kick | 7 | 1440% x1 | same | 94 |
| 3180 | Absolute: Sweep Kick | 7 | 1935% x1 | same | 88 |
| 3181 | Absolute: Roundhouse Kick | 7 | 3092% x1 | same | 86 |
| 3182 | Absolute: Carver | 6 | 671% x2, 1679% x2, 671% x4 | same, with a key held or pressed | 220 |
| 3183 | Absolute: Stub Arrow | 14 | 1103% x2 | same | 97, 83, 77, 68 |
| 3184 | Absolute: Divider | 0 | 1251% x2, 2025% x2 | same, line by line, over all its pieces | 206 |
| 3185 | Absolute: Dragon Bite | 3 | 884% x2, 1392% x1, 3915% x2 | same, line by line, over all its pieces | 91 |
| 3186 | Absolute: Dragon Claw | 5 | 1926% x2, 1650% x2 | same, line by line, over all its pieces | 62 |
| 3187 | Absolute: Blind Thrust | 6 | 578% x2 | same | 73, 144 |
| 3188 | Absolute: Nemesis Slash | 13 | 918% x2 | same | 212 |
| 3189 | Absolute: Blooming | 15 | 1875% x2, 1305% x4 | same | 373, 346, 351 |
| 3190 | Absolute: Lunar Slash | 7 | 1878% x2, 1878% x2 | same, with a key held or pressed | 118 |
| 3191 | Absolute: Red Moon | 7 | 1723% x2, 1723% x2, 1723% x4, 1723% x2 | same | 414, 415 |
| 3192 | Absolute: Cyclone Slash | 9 | 954% x1, 1444% x2 | same | 230, 224, 181 |
| 3193 | Absolute: Blind Slash | 8 | 1436% x2 | same | 106 |
| 3194 | Absolute: Decapitation | 9 | 1268% x2, 1541% x2 | same | 300, 300 |
| 3195 | Absolute: Backstep Slash | 5 | 1114% x2 | same | 119 |
| 3231 | Absolute: Charged Stub Arrow | 6 | 2355% x2 | same, with a key held or pressed | 137 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 506 |
| 4036 | Decapitating Dragon | 9 | 5066% x1, 6322% x2 | same | 285, 248 |
| 4037 | Decapitating Cyclone | 9 | 3787% x1, 3787% x1, 3274% x2 | same | 285, 254 |
| 6124 | Elvia: Silent Blade's Light | 15 | 8050% x3 | same | 398 |
| 6461 | Flow: Frostflower | 5 | 5090% x2 | same | 243, 236 |
