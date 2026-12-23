# Musa Succession from the game's files

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`musa-succession.json`](musa-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 65 |
| with damage | 46 |
| hits explained | 45 |
| hits not explained | 1 |
| with ways into other skills | 46 |
| starts | 75 |
| pairs "start of A into B" with a way in | 1902 |
| of them only with a condition that could not be judged | 124 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 223 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../musa-succession/skill-tooltips.json) (S04, 2026-12-22) | 102 of 102 |
| cooldowns | 102 of 102 |
| tooltip lines | 698 the same; 3 only in the game, 3 only in ours |
| key lines | 246 the same; 0 only in the game, 0 only in ours |
| skills with damage | 43 in both; 3 only here, 32 only in ours |
| hits against the tooltip | 32 same; 8 same, with a key held or pressed; 2 each tooltip line alone; 1 not explained; 1 same, line by line; 1 same, line by line, over all its versions; 1 same, with every max used |
| the time rule against the lengths stored in the class's file | 4068 of 4072 directly, 4 more when counted in steps of 1/100 s; 56 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 30565 of 197102: kind 21 30107, word 216 456, word 246 2 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 159 | Retaliation III | damage only in ours | | replaced here by 4757 Prime: Retaliation |
| 398 | Cyclone Slash II | damage only in ours | | replaced here by 4762 Prime: Cyclone Slash III |
| 400 | Blind Slash II | damage only in ours | | replaced here by 4759 Prime: Blind Slash |
| 416 | Gale V | damage only in ours | | replaced here by 4755 Prime: Gale III |
| 421 | Backstep Slash III | damage only in ours | | replaced here by 4765 Prime: Backstep Slash III |
| 425 | Divider V | damage only in ours | | replaced here by 4744 Prime: Divider IV |
| 1277 | Carver III | damage only in ours | | replaced here by 4756 Prime: Carver |
| 1298 | Dragon Bite III | damage only in ours | | replaced here by 4748 Prime: Dragon Bite IV |
| 1314 | Blooming | damage only in ours | | replaced here by 4758 Prime: Blooming |
| 1447 | Rising Storm III | damage only in ours | | replaced here by 4752 Prime: Rising Storm IV |
| 3153 | Absolute: Slice | damage only in ours | | replaced here by 414 Slice X |
| 3154 | Absolute: Whirlwind Cut | damage only in ours | | replaced here by 418 Whirlwind Cut IV |
| 3155 | Absolute: Retaliation | damage only in ours | | replaced here by 4757 Prime: Retaliation |
| 3156 | Absolute: Upper Kick | damage only in ours | | replaced here by 1271 Upper Kick |
| 3157 | Absolute: Blunt Kick | damage only in ours | | replaced here by 1272 Blunt Kick |
| 3158 | Absolute: Sweep Kick | damage only in ours | | replaced here by 1273 Sweep Kick |
| 3159 | Absolute: Roundhouse Kick | damage only in ours | | replaced here by 1274 Roundhouse Kick |
| 3160 | Absolute: Carver | damage only in ours | | replaced here by 4756 Prime: Carver |
| 3161 | Absolute: Stub Arrow | damage only in ours | | replaced here by 1280 Stub Arrow II |
| 3162 | Absolute: Divider | damage only in ours | | replaced here by 4744 Prime: Divider IV |
| 3163 | Absolute: Dragon Bite | damage only in ours | | replaced here by 4748 Prime: Dragon Bite IV |
| 3164 | Absolute: Dragon Claw | damage only in ours | | replaced here by 1299 Dragon Claw |
| 3165 | Absolute: Blind Thrust | damage only in ours | | replaced here by 1321 Blind Thrust III |
| 3166 | Absolute: Nemesis Slash | damage only in ours | | replaced here by 1450 Nemesis Slash II |
| 3167 | Absolute: Blooming | damage only in ours | | replaced here by 4758 Prime: Blooming |
| 3168 | Absolute: Lunar Slash | damage only in ours | | replaced here by 1324 Lunar Slash |
| 3169 | Absolute: Rising Storm | damage only in ours | | replaced here by 4752 Prime: Rising Storm IV |
| 3170 | Absolute: Cyclone Slash | damage only in ours | | replaced here by 4762 Prime: Cyclone Slash III |
| 3171 | Absolute: Blind Slash | damage only in ours | | replaced here by 4759 Prime: Blind Slash |
| 3172 | Absolute: Gale | damage only in ours | | replaced here by 4755 Prime: Gale III |
| 3174 | Absolute: Backstep Slash | damage only in ours | | replaced here by 4765 Prime: Backstep Slash III |
| 3230 | Absolute: Charged Stub Arrow | damage only in ours | | replaced here by 1283 Charged Stub Arrow |
| 1989 | Counter Assassination | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 1999 | Crescent Blade Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 1299 | Dragon Claw | hits | tooltip 1241% x2, 1878% x2; found 1241%: none; 1878%: 2 | **unexplained** |

Left out of the table: 3 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(424)` 120; `hit connected` 4.

## Notes

- Dragon Claw: its record starts with a piece that is not in the class's file. Only its Tiger Blade form (1878% x2) is found.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 202 | Whirlwind Cut: Cyclone | 15 | 2015% x2 | same | 137 |
| 392 | Ultimate: Upper Kick | 7 | 433% x2 | same | 92, 80 |
| 393 | Ultimate: Blunt Kick | 7 | 452% x2 | same | 94 |
| 394 | Ultimate: Sweep Kick | 7 | 555% x2 | same | 88 |
| 395 | Ultimate: Roundhouse Kick | 7 | 973% x2 | same | 86 |
| 414 | Slice X | 0 | 2241% x1, 2241% x1, 2241% x1, 2988% x1 | same, with a key held or pressed | 136, 157, 140, 137, 174, 102 |
| 418 | Whirlwind Cut IV | 0 | 1784% x1 | same | 104, 107 |
| 424 | Mountain Divide | 9 | 6846% x2 | same | 291, 179 |
| 1270 | Retaliation: Decapitation | 50 | 1218% x2 | same | 195, 142 |
| 1271 | Upper Kick | 7 | 302% x2 | same | 92, 80 |
| 1272 | Blunt Kick | 7 | 338% x2 | same | 116 |
| 1273 | Sweep Kick | 7 | 432% x2 | same | 100 |
| 1274 | Roundhouse Kick | 7 | 595% x2 | same | 84 |
| 1280 | Stub Arrow II | 15 | 846% x2 | same | 97, 83, 68, 97 |
| 1283 | Charged Stub Arrow | 8 | 1058% x2 | same, with a key held or pressed | 137 |
| 1284 | Charged Stub Arrow: Enhanced | 7 | 1680% x2 | same, with a key held or pressed | 137 |
| 1299 | Dragon Claw | 6 | 1241% x2, 1878% x2 | not explained | 99, 62 |
| 1300 | Ultimate: Dragon Claw | 5 | 1670% x2, 2165% x2 | same, line by line | 62, 99 |
| 1321 | Blind Thrust III | 6 | 1645% x2 | same | 97, 140 |
| 1323 | Blooming: Phantom | 15 | 1227% x2, 948% x4 | same | 209 |
| 1324 | Lunar Slash | 8 | 875% x2, 875% x2 | same, with a key held or pressed | 118 |
| 1450 | Nemesis Slash II | 13 | 1537% x2 | same | 127 |
| 1451 | Ultimate: Nemesis Slash | 0 | 1248% x3, 3120% x3 | same, line by line, over all its versions | 98 |
| 1454 | Arrow Grapple III | 10 | 2074% x2 | same | 123 |
| 1459 | Ultimate: Blind Slash | 10 | 1222% x2 | same | 106 |
| 1989 | Counter Assassination | 7 | 722% x2, 722% x2 | same, with a key held or pressed | 246 |
| 1999 | Crescent Blade Training V | 0 | 1514% x1, 1514% x1, 1514% x1, 1514% x1, 1514% x1 | each tooltip line alone | 212, 272 |
| 2744 | Steel Gale | 15 | 1908% x4 | same | 108 |
| 2817 | Pouncing Dragon | 8 | 3886% x2, 3886% x2 | same | 101 |
| 2818 | Quick Shot | 15 | 2099% x1 | same, with every max used | 97 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 487 |
| 4028 | Gale Slash | 10 | 3051% x2, 3051% x2 | same | 219, 175 |
| 4029 | Storm Slash | 10 | 3821% x4 | same | 167 |
| 4744 | Prime: Divider IV | 4 | 2905% x2, 7547% x2 | same | 147, 107 |
| 4748 | Prime: Dragon Bite IV | 3 | 3053% x2, 1088% x1, 1632% x3 | same, with a key held or pressed | 89, 136, 89 |
| 4752 | Prime: Rising Storm IV | 7 | 5570% x3 | same | 109, 218, 94, 80 |
| 4755 | Prime: Gale III | 9 | 8866% x2 | same | 159, 233 |
| 4756 | Prime: Carver | 6 | 3030% x2, 3030% x2 | same, with a key held or pressed | 121, 122 |
| 4757 | Prime: Retaliation | 10 | 3943% x2, 3943% x2 | each tooltip line alone | 175 |
| 4758 | Prime: Blooming | 9 | 2423% x2, 6540% x3 | same | 177 |
| 4759 | Prime: Blind Slash | 6 | 3647% x2 | same | 106, 135 |
| 4762 | Prime: Cyclone Slash III | 9 | 3196% x2, 3196% x2 | same | 141, 100, 112 |
| 4765 | Prime: Backstep Slash III | 5 | 3909% x2 | same | 137 |
| 4767 | Prime: Crust Crusher | 14 | 7983% x2 | same | 203 |
| 4768 | Prime: Flame Rush | 5 | 1002% x2 | same, with a key held or pressed | 187 |
| 6122 | Elvia: Immovable Path | 15 | 7830% x3 | same | 217 |
