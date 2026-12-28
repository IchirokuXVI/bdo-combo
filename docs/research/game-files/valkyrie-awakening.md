# Valkyrie Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`valkyrie-awakening.json`](valkyrie-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 76 |
| with damage | 54 |
| hits explained | 54 |
| hits not explained | 0 |
| with ways into other skills | 54 |
| starts | 99 |
| pairs "start of A into B" with a way in | 2327 |
| of them only with a condition that could not be judged | 60 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 239 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../valkyrie-awakening/skill-tooltips.json) (S04, 2026-12-22) | 105 of 105 |
| cooldowns | 105 of 105 |
| tooltip lines | 670 the same; 0 only in the game, 0 only in ours |
| key lines | 229 the same; 0 only in the game, 0 only in ours |
| skills with damage | 47 in both; 1 only here, 22 only in ours |
| hits against the tooltip | 39 same; 6 same, with a key held or pressed; 3 same, with every max used; 1 within the tooltip's max, on one enemy; 1 within the tooltip's max; 1 each tooltip line alone; 1 same, line by line, by its summon; 1 same, line by line; 1 same, line by line, over all its versions |
| the time rule against the lengths stored in the class's file | 4228 of 4232 directly, 4 more when counted in steps of 1/100 s; 50 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 320 of 142193: word 216 320 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 722 | Just Counter III | damage only in ours | | replaced here by 3205 Absolute: Just Counter |
| 725 | Flurry of Kicks III | damage only in ours | | replaced here by 3210 Absolute: Flurry of Kicks |
| 728 | Flying Kick II | damage only in ours | | replaced here by 3211 Absolute: Flying Kick |
| 729 | Flow: Double Flying Kick | damage only in ours | | no way in the class's file starts it; 3 attacks of other skills' pieces have its number |
| 731 | Shining Dash | damage only in ours | | replaced here by 3219 Absolute: Shining Dash |
| 735 | Sword of Judgment IV | damage only in ours | | replaced here by 3202 Absolute: Sword of Judgment |
| 742 | Divine Power IV | damage only in ours | | replaced here by 3214 Absolute: Divine Power |
| 749 | Charging Slash III | damage only in ours | | replaced here by 3198 Absolute: Charging Slash |
| 752 | Righteous Charge III | damage only in ours | | no way in the class's file starts it; 1 attacks of other skills' pieces have its number |
| 756 | Skyward Strike III | damage only in ours | | replaced here by 3206 Absolute: Skyward Strike |
| 761 | Glaring Slash V | damage only in ours | | replaced here by 3217 Absolute: Glaring Slash |
| 768 | Celestial Spear IV | damage only in ours | | replaced here by 3218 Absolute: Celestial Spear |
| 774 | Judgment of Light III | damage only in ours | | replaced here by 3207 Absolute: Judgment of Light |
| 779 | Punishment IV | damage only in ours | | replaced here by 3213 Absolute: Punishment |
| 1475 | Valkyrie Slash X | damage only in ours | | replaced here by 3196 Absolute: Valkyrie Slash |
| 1478 | Forward Slash III | damage only in ours | | replaced here by 3197 Absolute: Forward Slash |
| 1482 | Severing Light IV | damage only in ours | | replaced here by 3200 Absolute: Severing Light |
| 1486 | Shield Throw II | damage only in ours | | replaced here by 3204 Absolute: Shield Throw |
| 1489 | Sideways Cut III | damage only in ours | | replaced here by 3199 Absolute: Sideways Cut |
| 1493 | Sharp Light IV | damage only in ours | | replaced here by 3209 Absolute: Sharp Light |
| 1496 | Counter III | damage only in ours | | replaced here by 3208 Absolute: Counter |
| 1499 | Shield Strike III | damage only in ours | | replaced here by 3203 Absolute: Shield Strike |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `not learned(1984)` 60.

Leaps, taken to land on level ground: 1977 Sanctitas de Enslar III.

## Left out

57 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 27: replaced by a later version, or the form or a stronger version of a skill
- 17: Succession only
- 7: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Attacks in the class's file whose number is no skill above: 10124 Charge (117), 10127 Taunt (20).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 719 | Shield Counter | 4 | 1187% x1 | same | 122 |
| 726 | Ultimate: Flurry of Kicks | 0 | 832% x1 | same | 93 |
| 730 | Shield Push | 0 | 1716% x1 | same | 124 |
| 743 | Ultimate: Divine Power | 16 | 2277% x4 | same | 146 |
| 753 | Ultimate: Righteous Charge | 8 | 5158% x1 | same | 140 |
| 775 | Ultimate: Celestial Spear | 15 | 1026% x2 | same | 64 |
| 784 | Flow: Spinning Shield | 0 | 1241% x4 | within the tooltip's max, on one enemy | 165, 224, 224 |
| 785 | Flow: Sharp Counter | 0 | 1340% x2 | within the tooltip's max | 115 |
| 1483 | Ultimate: Severing Light | 0 | 3501% x2 | same | 185 |
| 1954 | Lancia Training V | 0 | 1121% x1, 1121% x1, 1121% x1, 1121% x1, 1121% x1 | each tooltip line alone | 268, 255, 221, 201 |
| 1957 | Purificatione III | 6 | 5036% x1, 5036% x2 | same | 105, 82 |
| 1961 | Castigatio IV | 4 | 6559% x1 | same | 114, 87 |
| 1962 | Vindicta | 5 | 4140% x1 | same | 272 |
| 1966 | Sacrum Ferit IV | 5 | 5110% x1, 5110% x1, 5110% x2 | same, with a key held or pressed | 280, 256, 255, 248, 243 |
| 1967 | Wave of Light | 20 | 854% x4 | same, line by line, by its summon | 434 |
| 1971 | Verdict: Lancia Iustitiae IV | 9 | 5706% x6, 9731% x2 | same | 372 |
| 1974 | Hastiludium III | 7 | 2981% x2, 4173% x2, 7511% x2 | same, line by line | 279, 255 |
| 1977 | Sanctitas de Enslar III | 9 | 3767% x1, 9416% x2 | same | 407, 411, 407 |
| 1978 | Blitz Stab | 7 | 8568% x2 | same | 304, 308, 285 |
| 1979 | Ultimate: Blitz Stab | 7 | 8568% x2 | same | 182, 194 |
| 1981 | Flow: Lucem Fluxum | 8 | 6998% x2 | same | 221 |
| 1982 | Flow: Divina Vult | 0 | 9020% x2 | same | 115, 124 |
| 1983 | Terra Sancta | 9 | 12216% x2 | same | 139, 129 |
| 1984 | Gladius Gloriae | 8 | 7201% x3 | same | 259, 150, 150 |
| 1985 | Promptness | 4 | 2833% x2 | same | 260 |
| 2748 | Celestial Smite | 8 | 3285% x2 | same | 108 |
| 2815 | Divine Slam | 7 | 7607% x2 | same | 198 |
| 3196 | Absolute: Valkyrie Slash | 0 | 2500% x1, 2500% x1 | same, with a key held or pressed | 125, 128, 112 |
| 3197 | Absolute: Forward Slash | 0 | 2763% x1 | same | 112, 136 |
| 3198 | Absolute: Charging Slash | 0 | 2148% x1, 1074% x1 | same, with a key held or pressed | 165 |
| 3199 | Absolute: Sideways Cut | 0 | 2096% x1 | same | 89, 89 |
| 3200 | Absolute: Severing Light | 9 | 2334% x2 | same | 182 |
| 3202 | Absolute: Sword of Judgment | 0 | 2650% x1, 1522% x2, 3180% x1, 2359% x2 | same, line by line, over all its versions | 176, 194, 138 |
| 3203 | Absolute: Shield Strike | 0 | 1716% x1 | same | 162, 155, 149 |
| 3204 | Absolute: Shield Throw | 12 | 1241% x1 | same, with every max used | 165, 165, 127 |
| 3205 | Absolute: Just Counter | 4 | 1340% x1 | same | 116, 184, 158 |
| 3206 | Absolute: Skyward Strike | 4 | 807% x2 | same | 133, 130, 121 |
| 3207 | Absolute: Judgment of Light | 15 | 4547% x3 | same | 292 |
| 3208 | Absolute: Counter | 6 | 788% x2, 681% x2 | same, with a key held or pressed | 160 |
| 3209 | Absolute: Sharp Light | 9 | 1148% x2 | same | 129 |
| 3210 | Absolute: Flurry of Kicks | 6 | 1455% x1 | same | 102, 93, 126, 93 |
| 3211 | Absolute: Flying Kick | 5 | 1311% x2 | same | 140, 92 |
| 3212 | Absolute: Double Flying Kick | 7 | 1254% x2 | same | 53 |
| 3213 | Absolute: Punishment | 15 | 3655% x1 | same, with a key held or pressed | 103 |
| 3214 | Absolute: Divine Power | 9 | 1892% x2 | same | 119 |
| 3217 | Absolute: Glaring Slash | 0 | 1988% x2 | same | 125, 149 |
| 3218 | Absolute: Celestial Spear | 7 | 1026% x2 | same | 89, 77, 91 |
| 3219 | Absolute: Shining Dash | 10 | 1356% x2, 1356% x2 | same, with a key held or pressed | 79 |
| 3220 | Absolute: Ultimate Righteous Charge | 7 | 6068% x1 | same | 140 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 502 |
| 4052 | Shining Judgment of Light | 20 | 1810% x1, 3102% x2 | same, with every max used | 263, 215 |
| 4053 | Divine Judgment of Light | 22 | 5424% x2, 5424% x2 | same | 259, 234 |
| 6138 | Elvia: Torn Wing | 15 | 5623% x1 | same, with every max used | 296 |
| 6459 | Divina Inpulsa | 5 | 2026% x1, 4052% x2, 4052% x2 | same | 313, 264 |
