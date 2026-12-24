# Valkyrie Succession from the game's files

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`valkyrie-succession.json`](valkyrie-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 67 |
| with damage | 39 |
| hits explained | 39 |
| hits not explained | 0 |
| with ways into other skills | 39 |
| starts | 75 |
| pairs "start of A into B" with a way in | 1997 |
| of them only with a condition that could not be judged | 66 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 239 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../valkyrie-succession/skill-tooltips.json) (S04, 2026-12-22) | 103 of 103 |
| cooldowns | 103 of 103 |
| tooltip lines | 666 the same; 0 only in the game, 0 only in ours |
| key lines | 220 the same; 0 only in the game, 0 only in ours |
| skills with damage | 36 in both; 3 only here, 31 only in ours |
| hits against the tooltip | 30 same; 4 same, with a key held or pressed; 3 same, with every max used; 1 each tooltip line alone; 1 same, line by line |
| the time rule against the lengths stored in the class's file | 4174 of 4178 directly, 4 more when counted in steps of 1/100 s; 50 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 6181 of 142193: kind 21 5861, word 216 320 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 722 | Just Counter III | damage only in ours | | replaced here by 4143 Prime: Just Counter |
| 725 | Flurry of Kicks III | damage only in ours | | replaced here by 3210 Absolute: Flurry of Kicks |
| 728 | Flying Kick II | damage only in ours | | replaced here by 3211 Absolute: Flying Kick |
| 731 | Shining Dash | damage only in ours | | replaced here by 4144 Prime: Shining Dash |
| 735 | Sword of Judgment IV | damage only in ours | | replaced here by 4220 Prime: Sword of Judgment IV |
| 742 | Divine Power IV | damage only in ours | | replaced here by 4226 Prime: Divine Power IV |
| 749 | Charging Slash III | damage only in ours | | replaced here by 3198 Absolute: Charging Slash |
| 756 | Skyward Strike III | damage only in ours | | replaced here by 3206 Absolute: Skyward Strike |
| 761 | Glaring Slash V | damage only in ours | | replaced here by 4223 Prime: Glaring Slash IV |
| 768 | Celestial Spear IV | damage only in ours | | replaced here by 4217 Prime: Celestial Spear III |
| 774 | Judgment of Light III | damage only in ours | | replaced here by 4215 Prime: Judgment of Light III |
| 779 | Punishment IV | damage only in ours | | replaced here by 3213 Absolute: Punishment |
| 1475 | Valkyrie Slash X | damage only in ours | | replaced here by 3196 Absolute: Valkyrie Slash |
| 1478 | Forward Slash III | damage only in ours | | replaced here by 3197 Absolute: Forward Slash |
| 1482 | Severing Light IV | damage only in ours | | replaced here by 7745 Prime: Severing Light |
| 1486 | Shield Throw II | damage only in ours | | replaced here by 4222 Prime: Shield Throw III |
| 1489 | Sideways Cut III | damage only in ours | | replaced here by 3199 Absolute: Sideways Cut |
| 1493 | Sharp Light IV | damage only in ours | | replaced here by 3209 Absolute: Sharp Light |
| 1496 | Counter III | damage only in ours | | replaced here by 4145 Prime: Counter |
| 1499 | Shield Strike III | damage only in ours | | replaced here by 3203 Absolute: Shield Strike |
| 3200 | Absolute: Severing Light | damage only in ours | | replaced here by 7745 Prime: Severing Light |
| 3202 | Absolute: Sword of Judgment | damage only in ours | | replaced here by 4220 Prime: Sword of Judgment IV |
| 3204 | Absolute: Shield Throw | damage only in ours | | replaced here by 4222 Prime: Shield Throw III |
| 3205 | Absolute: Just Counter | damage only in ours | | replaced here by 4143 Prime: Just Counter |
| 3207 | Absolute: Judgment of Light | damage only in ours | | replaced here by 4215 Prime: Judgment of Light III |
| 3208 | Absolute: Counter | damage only in ours | | replaced here by 4145 Prime: Counter |
| 3214 | Absolute: Divine Power | damage only in ours | | replaced here by 4226 Prime: Divine Power IV |
| 3217 | Absolute: Glaring Slash | damage only in ours | | replaced here by 4223 Prime: Glaring Slash IV |
| 3218 | Absolute: Celestial Spear | damage only in ours | | replaced here by 4217 Prime: Celestial Spear III |
| 3219 | Absolute: Shining Dash | damage only in ours | | replaced here by 4144 Prime: Shining Dash |
| 4857 | Succession: Ultimate Righteous Charge | damage only in ours | | replaced here by 3220 Absolute: Ultimate Righteous Charge |
| 1954 | Lancia Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 1962 | Vindicta | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `not learned(1984)` 66.

## Succession forms

A "Succession: ..." skill that nothing starts: the skill of the same name does its damage.

| skill | name | becomes | damage | hits |
|---|---|---|---|---|
| 3220 | Absolute: Ultimate Righteous Charge | 4857 Succession: Ultimate Righteous Charge | 6068% x1 | same damage |

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 719 | Shield Counter | 4 | 1187% x1 | same | 122 |
| 726 | Ultimate: Flurry of Kicks | 0 | 832% x1 | same | 93 |
| 729 | Flow: Double Flying Kick | 7 | 765% x2 | same | 53 |
| 743 | Ultimate: Divine Power | 16 | 2277% x4 | same | 146, 211, 276 |
| 752 | Righteous Charge III | 8 | 3611% x1 | same | 140 |
| 753 | Ultimate: Righteous Charge | 8 | 5158% x1 | same | 140 |
| 1954 | Lancia Training V | 0 | 1121% x1, 1121% x1, 1121% x1, 1121% x1, 1121% x1 | each tooltip line alone | 268, 221, 255 |
| 1962 | Vindicta | 5 | 4140% x1 | same | 272 |
| 1984 | Gladius Gloriae | 8 | 7201% x3 | same | 259, 150, 150 |
| 2748 | Celestial Smite | 8 | 3285% x2 | same | 108 |
| 2815 | Divine Slam | 7 | 7607% x2 | same | 198 |
| 3196 | Absolute: Valkyrie Slash | 0 | 2500% x1, 2500% x1 | same, with a key held or pressed | 125, 128, 112 |
| 3197 | Absolute: Forward Slash | 0 | 2763% x1 | same | 112, 136 |
| 3198 | Absolute: Charging Slash | 0 | 2148% x1, 1074% x1 | same, with a key held or pressed | 165 |
| 3199 | Absolute: Sideways Cut | 0 | 2096% x1 | same | 89, 89 |
| 3203 | Absolute: Shield Strike | 0 | 1716% x1 | same | 162, 149, 155 |
| 3206 | Absolute: Skyward Strike | 4 | 807% x2 | same | 133, 130, 121 |
| 3209 | Absolute: Sharp Light | 9 | 1148% x2 | same | 129 |
| 3210 | Absolute: Flurry of Kicks | 6 | 1455% x1 | same | 102, 93, 126, 93 |
| 3211 | Absolute: Flying Kick | 5 | 1311% x2 | same | 140, 92 |
| 3212 | Absolute: Double Flying Kick | 7 | 1254% x2 | same | 53 |
| 3213 | Absolute: Punishment | 15 | 3655% x1 | same, with a key held or pressed | 94 |
| 3220 | Absolute: Ultimate Righteous Charge | 7 | 6068% x1 | same | 140, 140 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 502 |
| 4052 | Shining Judgment of Light | 20 | 1810% x1, 3102% x2 | same, with every max used | 263, 215 |
| 4053 | Divine Judgment of Light | 22 | 5424% x2, 5424% x2 | same | 259, 234 |
| 4143 | Prime: Just Counter | 4 | 1422% x1 | same | 116, 184, 158 |
| 4144 | Prime: Shining Dash | 8 | 5005% x1, 5005% x2 | same | 222 |
| 4145 | Prime: Counter | 6 | 2376% x2 | same | 160, 134 |
| 4152 | Prime: Purificatione | 6 | 4022% x1, 4022% x2 | same | 89, 75 |
| 4153 | Prime: Sanctitas de Enslar | 9 | 2435% x1, 6089% x2 | same | 253, 260 |
| 4215 | Prime: Judgment of Light III | 13 | 8753% x2, 8753% x2 | same | 299, 260, 269 |
| 4217 | Prime: Celestial Spear III | 7 | 2298% x2 | same | 89, 77 |
| 4220 | Prime: Sword of Judgment IV | 6 | 4219% x1, 9715% x2 | same, with a key held or pressed | 176, 138, 225, 205 |
| 4222 | Prime: Shield Throw III | 7 | 5385% x1 | same, with every max used | 167, 167, 140, 160 |
| 4223 | Prime: Glaring Slash IV | 6 | 6134% x3 | same | 159 |
| 4226 | Prime: Divine Power IV | 10 | 3895% x2, 9720% x4 | same, line by line | 138, 211 |
| 6138 | Elvia: Torn Wing | 15 | 5623% x1 | same, with every max used | 296 |
| 7745 | Prime: Severing Light | 7 | 3626% x2 | same | 185 |
