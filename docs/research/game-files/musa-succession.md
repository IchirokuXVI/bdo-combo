# Musa Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`musa-succession.json`](musa-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 57 |
| with damage | 41 |
| hits explained | 41 |
| hits not explained | 0 |
| with ways into other skills | 41 |
| starts | 61 |
| pairs "start of A into B" with a way in | 1490 |
| of them only with a condition that could not be judged | 58 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 223 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../musa-succession/skill-tooltips.json) (S04, 2026-12-22) | 102 of 102 |
| cooldowns | 102 of 102 |
| tooltip lines | 698 the same; 3 only in the game, 3 only in ours |
| key lines | 246 the same; 0 only in the game, 0 only in ours |
| skills with damage | 35 in both; 3 only here, 40 only in ours |
| hits against the tooltip | 27 same; 4 same, with a key held or pressed; 3 each tooltip line alone; 3 same, line by line, over all its pieces; 1 same, line by line, over all its versions; 1 other hits than the tooltip's; 1 same, with every max used; 1 same, on one enemy |
| the time rule against the lengths stored in the class's file | 4122 of 4126 directly, 4 more when counted in steps of 1/100 s; 56 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 30565 of 197102: kind 21 30107, word 216 456, word 246 2 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 159 | Retaliation III | damage only in ours | | replaced here by 4757 Prime: Retaliation |
| 392 | Ultimate: Upper Kick | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 393 | Ultimate: Blunt Kick | damage only in ours | | no way in the class's file starts it; 16 attacks of other skills' pieces have its number |
| 394 | Ultimate: Sweep Kick | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 395 | Ultimate: Roundhouse Kick | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 398 | Cyclone Slash II | damage only in ours | | replaced here by 4762 Prime: Cyclone Slash III |
| 400 | Blind Slash II | damage only in ours | | replaced here by 4759 Prime: Blind Slash |
| 414 | Slice X | damage only in ours | | replaced here by 3153 Absolute: Slice |
| 416 | Gale V | damage only in ours | | replaced here by 4755 Prime: Gale III |
| 418 | Whirlwind Cut IV | damage only in ours | | replaced here by 3154 Absolute: Whirlwind Cut |
| 421 | Backstep Slash III | damage only in ours | | replaced here by 4765 Prime: Backstep Slash III |
| 425 | Divider V | damage only in ours | | replaced here by 4744 Prime: Divider IV |
| 1271 | Upper Kick | damage only in ours | | replaced here by 3156 Absolute: Upper Kick |
| 1272 | Blunt Kick | damage only in ours | | replaced here by 3157 Absolute: Blunt Kick |
| 1273 | Sweep Kick | damage only in ours | | replaced here by 3158 Absolute: Sweep Kick |
| 1274 | Roundhouse Kick | damage only in ours | | replaced here by 3159 Absolute: Roundhouse Kick |
| 1277 | Carver III | damage only in ours | | replaced here by 4756 Prime: Carver |
| 1280 | Stub Arrow II | damage only in ours | | replaced here by 3161 Absolute: Stub Arrow |
| 1283 | Charged Stub Arrow | damage only in ours | | replaced here by 3230 Absolute: Charged Stub Arrow |
| 1284 | Charged Stub Arrow: Enhanced | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 1298 | Dragon Bite III | damage only in ours | | replaced here by 4748 Prime: Dragon Bite IV |
| 1299 | Dragon Claw | damage only in ours | | replaced here by 3164 Absolute: Dragon Claw |
| 1300 | Ultimate: Dragon Claw | damage only in ours | | no way in the class's file starts it; 14 attacks of other skills' pieces have its number |
| 1314 | Blooming | damage only in ours | | replaced here by 4758 Prime: Blooming |
| 1321 | Blind Thrust III | damage only in ours | | replaced here by 3165 Absolute: Blind Thrust |
| 1323 | Blooming: Phantom | damage only in ours | | no way in the class's file starts it; 17 attacks of other skills' pieces have its number |
| 1324 | Lunar Slash | damage only in ours | | replaced here by 3168 Absolute: Lunar Slash |
| 1447 | Rising Storm III | damage only in ours | | replaced here by 4752 Prime: Rising Storm IV |
| 1450 | Nemesis Slash II | damage only in ours | | replaced here by 3166 Absolute: Nemesis Slash |
| 1459 | Ultimate: Blind Slash | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 3155 | Absolute: Retaliation | damage only in ours | | replaced here by 4757 Prime: Retaliation |
| 3160 | Absolute: Carver | damage only in ours | | replaced here by 4756 Prime: Carver |
| 3162 | Absolute: Divider | damage only in ours | | replaced here by 4744 Prime: Divider IV |
| 3163 | Absolute: Dragon Bite | damage only in ours | | replaced here by 4748 Prime: Dragon Bite IV |
| 3167 | Absolute: Blooming | damage only in ours | | replaced here by 4758 Prime: Blooming |
| 3169 | Absolute: Rising Storm | damage only in ours | | replaced here by 4752 Prime: Rising Storm IV |
| 3170 | Absolute: Cyclone Slash | damage only in ours | | replaced here by 4762 Prime: Cyclone Slash III |
| 3171 | Absolute: Blind Slash | damage only in ours | | replaced here by 4759 Prime: Blind Slash |
| 3172 | Absolute: Gale | damage only in ours | | replaced here by 4755 Prime: Gale III |
| 3174 | Absolute: Backstep Slash | damage only in ours | | replaced here by 4765 Prime: Backstep Slash III |
| 1989 | Counter Assassination | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 1999 | Crescent Blade Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Left out of the table: 3 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(424)` 56; `hit connected` 2.

4740 Prime: Serene Mind (no damage line) adds attacks to: Prime: Flame Rush.

## Left out

76 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 41: replaced by a later version, or the form or a stronger version of a skill
- 16: Awakening only: asks for the awakening weapon or stands in its window
- 12: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen
- 1: a passive that adds attacks to other skills: passives

Rage skills ("Black Spirit: ..."), not in this data: 3627 Black Spirit: Dragon Bite I, 3628 Black Spirit: Dragon Bite II, 3629 Black Spirit: Dragon Bite III, 3630 Black Spirit: Absolute: Dragon Bite, 3631 Black Spirit: Rising Storm I, 3632 Black Spirit: Rising Storm II, 3633 Black Spirit: Rising Storm III, 3634 Black Spirit: Absolute: Rising Storm, 4823 Black Spirit: Prim: Dragon Bite I, 4824 Black Spirit: Prime: Dragon Bite II, 4825 Black Spirit: Prime: Dragon Bite III, 4826 Black Spirit: Prime: Dragon Bite IV, 4827 Black Spirit: Prime: Rising Storm I, 4828 Black Spirit: Prime: Rising Storm II, 4829 Black Spirit: Prime: Rising Storm III, 4830 Black Spirit: Prime: Rising Storm IV.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 202 | Whirlwind Cut: Cyclone | 15 | 2015% x2 | same | 137 |
| 424 | Mountain Divide | 9 | 6846% x2 | same | 291, 179, 269 |
| 1270 | Retaliation: Decapitation | 50 | 1218% x2 | same | 195, 142 |
| 1278 | Carver: Typhoon | 8 | 3196% x2 | same | 119, 91 |
| 1451 | Ultimate: Nemesis Slash | 0 | 1248% x3, 3120% x3 | same, line by line, over all its versions | 98 |
| 1454 | Arrow Grapple III | 10 | 2074% x2 | same | 123 |
| 1462 | Stub Arrow: Evasive Shot | 8 | 1103% x2 | same | 98, 103 |
| 1465 | Rising Storm: Blaze | 9 | 5570% x4 | other hits than the tooltip's | 174 |
| 1989 | Counter Assassination | 7 | 722% x2, 722% x2 | same, with a key held or pressed | 246 |
| 1999 | Crescent Blade Training V | 0 | 1514% x1, 1514% x1, 1514% x1, 1514% x1, 1514% x1 | each tooltip line alone | 212, 272 |
| 2744 | Steel Gale | 15 | 1908% x4 | same | 108 |
| 2817 | Pouncing Dragon | 8 | 3886% x2, 3886% x2 | same | 101 |
| 2818 | Quick Shot | 15 | 2099% x1 | same, with every max used | 97 |
| 3153 | Absolute: Slice | 0 | 2385% x1, 2385% x1, 2385% x1, 3180% x1 | same, line by line, over all its pieces | 136, 157, 140, 174 |
| 3154 | Absolute: Whirlwind Cut | 0 | 1977% x1 | same | 104 |
| 3156 | Absolute: Upper Kick | 7 | 638% x2 | same | 92, 80 |
| 3157 | Absolute: Blunt Kick | 7 | 720% x2 | same | 94 |
| 3158 | Absolute: Sweep Kick | 7 | 968% x2 | same | 88 |
| 3159 | Absolute: Roundhouse Kick | 7 | 1544% x2 | same | 86 |
| 3161 | Absolute: Stub Arrow | 14 | 1103% x2 | same | 97, 83, 68 |
| 3164 | Absolute: Dragon Claw | 5 | 1926% x2, 3300% x2 | same, line by line, over all its pieces | 62 |
| 3165 | Absolute: Blind Thrust | 6 | 2350% x2 | same | 97, 140 |
| 3166 | Absolute: Nemesis Slash | 8 | 2562% x2 | same | 127 |
| 3168 | Absolute: Lunar Slash | 7 | 1878% x2, 1878% x2 | same, with a key held or pressed | 118 |
| 3230 | Absolute: Charged Stub Arrow | 6 | 2355% x2 | same, with a key held or pressed | 137 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 487 |
| 4028 | Gale Slash | 10 | 3051% x2, 3051% x2 | same, on one enemy | 219, 175 |
| 4029 | Storm Slash | 10 | 3821% x4 | same | 167 |
| 4744 | Prime: Divider IV | 4 | 2905% x2, 7547% x2 | same | 147 |
| 4748 | Prime: Dragon Bite IV | 3 | 3053% x2, 1088% x1, 1632% x3 | same, line by line, over all its pieces | 89, 89 |
| 4752 | Prime: Rising Storm IV | 7 | 5570% x3 | same | 109, 94, 80 |
| 4755 | Prime: Gale III | 9 | 8866% x2 | same | 159 |
| 4756 | Prime: Carver | 6 | 3030% x2, 3030% x2 | each tooltip line alone | 121 |
| 4757 | Prime: Retaliation | 10 | 3943% x2, 3943% x2 | each tooltip line alone | 175 |
| 4758 | Prime: Blooming | 9 | 2423% x2, 6540% x3 | same | 177 |
| 4759 | Prime: Blind Slash | 6 | 3647% x2 | same | 106 |
| 4762 | Prime: Cyclone Slash III | 9 | 3196% x2, 3196% x2 | same | 141, 100, 112 |
| 4765 | Prime: Backstep Slash III | 5 | 3909% x2 | same | 137 |
| 4767 | Prime: Crust Crusher | 14 | 7983% x2 | same | 203 |
| 4768 | Prime: Flame Rush | 5 | 1002% x2 | same, with a key held or pressed | 187, 174 |
| 6122 | Elvia: Immovable Path | 15 | 7830% x3 | same | 217 |
