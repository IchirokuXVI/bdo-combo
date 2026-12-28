# Musa Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`musa-awakening.json`](musa-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 70 |
| with damage | 55 |
| hits explained | 55 |
| hits not explained | 0 |
| with ways into other skills | 55 |
| starts | 93 |
| pairs "start of A into B" with a way in | 2169 |
| of them only with a condition that could not be judged | 52 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 223 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../musa-awakening/skill-tooltips.json) (S04, 2026-12-22) | 109 of 109 |
| cooldowns | 109 of 109 |
| tooltip lines | 744 the same; 4 only in the game, 4 only in ours |
| key lines | 248 the same; 0 only in the game, 0 only in ours |
| skills with damage | 50 in both; 1 only here, 30 only in ours |
| hits against the tooltip | 35 same; 8 same, with a key held or pressed; 3 within the tooltip's max; 3 same, line by line, over all its pieces; 2 each tooltip line alone; 2 same, with every max used; 1 same, line by line, over all its versions; 1 same, on one enemy |
| the time rule against the lengths stored in the class's file | 4122 of 4126 directly, 4 more when counted in steps of 1/100 s; 56 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 30565 of 197102: kind 21 30107, word 216 456, word 246 2 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 159 | Retaliation III | damage only in ours | | replaced here by 3155 Absolute: Retaliation |
| 392 | Ultimate: Upper Kick | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 393 | Ultimate: Blunt Kick | damage only in ours | | no way in the class's file starts it; 16 attacks of other skills' pieces have its number |
| 394 | Ultimate: Sweep Kick | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 395 | Ultimate: Roundhouse Kick | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 398 | Cyclone Slash II | damage only in ours | | replaced here by 3170 Absolute: Cyclone Slash |
| 400 | Blind Slash II | damage only in ours | | replaced here by 3171 Absolute: Blind Slash |
| 414 | Slice X | damage only in ours | | replaced here by 3153 Absolute: Slice |
| 416 | Gale V | damage only in ours | | replaced here by 3172 Absolute: Gale |
| 418 | Whirlwind Cut IV | damage only in ours | | replaced here by 3154 Absolute: Whirlwind Cut |
| 421 | Backstep Slash III | damage only in ours | | replaced here by 3174 Absolute: Backstep Slash |
| 425 | Divider V | damage only in ours | | replaced here by 3162 Absolute: Divider |
| 1271 | Upper Kick | damage only in ours | | replaced here by 3156 Absolute: Upper Kick |
| 1272 | Blunt Kick | damage only in ours | | replaced here by 3157 Absolute: Blunt Kick |
| 1273 | Sweep Kick | damage only in ours | | replaced here by 3158 Absolute: Sweep Kick |
| 1274 | Roundhouse Kick | damage only in ours | | replaced here by 3159 Absolute: Roundhouse Kick |
| 1277 | Carver III | damage only in ours | | replaced here by 3160 Absolute: Carver |
| 1280 | Stub Arrow II | damage only in ours | | replaced here by 3161 Absolute: Stub Arrow |
| 1283 | Charged Stub Arrow | damage only in ours | | replaced here by 3230 Absolute: Charged Stub Arrow |
| 1284 | Charged Stub Arrow: Enhanced | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 1298 | Dragon Bite III | damage only in ours | | replaced here by 3163 Absolute: Dragon Bite |
| 1299 | Dragon Claw | damage only in ours | | replaced here by 3164 Absolute: Dragon Claw |
| 1300 | Ultimate: Dragon Claw | damage only in ours | | no way in the class's file starts it; 14 attacks of other skills' pieces have its number |
| 1314 | Blooming | damage only in ours | | replaced here by 3167 Absolute: Blooming |
| 1321 | Blind Thrust III | damage only in ours | | replaced here by 3165 Absolute: Blind Thrust |
| 1323 | Blooming: Phantom | damage only in ours | | no way in the class's file starts it; 17 attacks of other skills' pieces have its number |
| 1324 | Lunar Slash | damage only in ours | | replaced here by 3168 Absolute: Lunar Slash |
| 1447 | Rising Storm III | damage only in ours | | replaced here by 3169 Absolute: Rising Storm |
| 1450 | Nemesis Slash II | damage only in ours | | replaced here by 3166 Absolute: Nemesis Slash |
| 1459 | Ultimate: Blind Slash | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Left out of the table: 4 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(424)` 51; `hit connected` 1.

## Left out

63 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 31: replaced by a later version, or the form or a stronger version of a skill
- 15: Succession only
- 11: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3627 Black Spirit: Dragon Bite I, 3628 Black Spirit: Dragon Bite II, 3629 Black Spirit: Dragon Bite III, 3630 Black Spirit: Absolute: Dragon Bite, 3631 Black Spirit: Rising Storm I, 3632 Black Spirit: Rising Storm II, 3633 Black Spirit: Rising Storm III, 3634 Black Spirit: Absolute: Rising Storm, 4823 Black Spirit: Prim: Dragon Bite I, 4824 Black Spirit: Prime: Dragon Bite II, 4825 Black Spirit: Prime: Dragon Bite III, 4826 Black Spirit: Prime: Dragon Bite IV, 4827 Black Spirit: Prime: Rising Storm I, 4828 Black Spirit: Prime: Rising Storm II, 4829 Black Spirit: Prime: Rising Storm III, 4830 Black Spirit: Prime: Rising Storm IV.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 202 | Whirlwind Cut: Cyclone | 15 | 2015% x2 | same | 137 |
| 424 | Mountain Divide | 9 | 6846% x2 | same | 291, 179, 205 |
| 1270 | Retaliation: Decapitation | 50 | 1218% x2 | same | 195 |
| 1278 | Carver: Typhoon | 8 | 1263% x2 | same | 119 |
| 1451 | Ultimate: Nemesis Slash | 0 | 1248% x3, 3120% x3 | same, line by line, over all its versions | 98 |
| 1454 | Arrow Grapple III | 10 | 2074% x2 | same | 123 |
| 1462 | Stub Arrow: Evasive Shot | 8 | 1103% x2 | same | 98, 103 |
| 1465 | Rising Storm: Blaze | 9 | 2114% x3 | same | 158 |
| 1987 | Flame Rush | 5 | 1041% x2 | same, with a key held or pressed | 191 |
| 1989 | Counter Assassination | 7 | 722% x2, 722% x2 | same, with a key held or pressed | 246, 229 |
| 1999 | Crescent Blade Training V | 0 | 1514% x1, 1514% x1, 1514% x1, 1514% x1, 1514% x1 | each tooltip line alone | 212, 272, 286, 286 |
| 2003 | Spinner IV | 5 | 2816% x2, 5660% x2, 2816% x2, 2816% x4 | same, with a key held or pressed | 280, 268, 335, 345, 250 |
| 2007 | Crosscut IV | 5 | 1336% x4, 3555% x2, 2802% x4 | same | 242, 233, 250 |
| 2011 | Crust Crusher IV | 12 | 10178% x2 | same | 277, 257 |
| 2014 | Searing Slam III | 6 | 7875% x2 | same | 229, 216 |
| 2017 | Projection III | 7 | 5386% x1, 5386% x1 | same, with every max used | 251, 241, 315 |
| 2020 | Pyrostorm III | 8 | 4477% x3, 4030% x2 | same | 248, 241, 306 |
| 2021 | Flow: Dash Slash | 5 | 6268% x2 | same | 239 |
| 2022 | Twister | 4 | 4688% x2 | same | 271, 253 |
| 2023 | One Step Back | 5 | 5119% x2, 2802% x4 | within the tooltip's max | 290, 277 |
| 2024 | Flow: Double Down | 10 | 5386% x3 | same | 334, 320 |
| 2025 | Flow: Backflow | 7 | 8010% x2, 2802% x4 | within the tooltip's max | 242, 257 |
| 2026 | Inferno Slash | 7 | 10172% x2, 2802% x4 | within the tooltip's max | 313, 322 |
| 2027 | Flow: Low Blow | 0 | 11729% x2 | same | 308 |
| 2028 | Musa's Resolve | 9 | 3758% x2 | same | 44 |
| 2744 | Steel Gale | 15 | 1908% x4 | same | 108 |
| 2817 | Pouncing Dragon | 8 | 3886% x2, 3886% x2 | same | 101 |
| 2818 | Quick Shot | 15 | 2099% x1 | same, with every max used | 97 |
| 3153 | Absolute: Slice | 0 | 2385% x1, 2385% x1, 2385% x1, 3180% x1 | same, line by line, over all its pieces | 136, 157, 140, 174 |
| 3154 | Absolute: Whirlwind Cut | 0 | 1977% x1 | same | 104 |
| 3155 | Absolute: Retaliation | 15 | 1113% x2 | same | 175 |
| 3156 | Absolute: Upper Kick | 7 | 638% x2 | same | 92, 80 |
| 3157 | Absolute: Blunt Kick | 7 | 720% x2 | same | 94 |
| 3158 | Absolute: Sweep Kick | 7 | 968% x2 | same | 88 |
| 3159 | Absolute: Roundhouse Kick | 7 | 1544% x2 | same | 86 |
| 3160 | Absolute: Carver | 6 | 1150% x2, 1150% x1 | each tooltip line alone | 124 |
| 3161 | Absolute: Stub Arrow | 14 | 1103% x2 | same | 97, 83, 68 |
| 3162 | Absolute: Divider | 0 | 2502% x1, 2025% x2 | same, line by line, over all its pieces | 100 |
| 3163 | Absolute: Dragon Bite | 3 | 884% x2, 1192% x1, 2235% x3 | same, with a key held or pressed | 91 |
| 3164 | Absolute: Dragon Claw | 5 | 1926% x2, 3300% x2 | same, line by line, over all its pieces | 62 |
| 3165 | Absolute: Blind Thrust | 6 | 2350% x2 | same | 97, 140 |
| 3166 | Absolute: Nemesis Slash | 8 | 2562% x2 | same | 127 |
| 3167 | Absolute: Blooming | 15 | 1875% x2, 1305% x4 | same | 209, 182 |
| 3168 | Absolute: Lunar Slash | 7 | 1878% x2, 1878% x2 | same, with a key held or pressed | 118 |
| 3169 | Absolute: Rising Storm | 8 | 2114% x3 | same | 109 |
| 3170 | Absolute: Cyclone Slash | 9 | 954% x1, 1444% x2 | same | 141, 108 |
| 3171 | Absolute: Blind Slash | 8 | 1435% x2 | same | 106 |
| 3172 | Absolute: Gale | 9 | 1478% x2, 2463% x2 | same, with a key held or pressed | 146, 139, 116 |
| 3174 | Absolute: Backstep Slash | 5 | 1113% x2 | same | 119, 119 |
| 3230 | Absolute: Charged Stub Arrow | 6 | 2355% x2 | same, with a key held or pressed | 137 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 487 |
| 4028 | Gale Slash | 10 | 3051% x2, 3051% x2 | same, on one enemy | 219, 175 |
| 4029 | Storm Slash | 10 | 3821% x4 | same | 167 |
| 6122 | Elvia: Immovable Path | 15 | 7830% x3 | same | 217 |
| 6468 | Eradicate | 7 | 4027% x2 | same, with a key held or pressed | 359, 402 |
