# Agent Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`agent-awakening.json`](agent-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 56 |
| with damage | 40 |
| hits explained | 40 |
| hits not explained | 0 |
| with ways into other skills | 40 |
| starts | 123 |
| pairs "start of A into B" with a way in | 2548 |
| of them only with a condition that could not be judged | 86 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 193 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../agent-awakening/skill-tooltips.json) (S04, 2026-12-22) | 79 of 79 |
| cooldowns | 79 of 79 |
| tooltip lines | 557 the same; 0 only in the game, 1 only in ours |
| key lines | 133 the same; 0 only in the game, 0 only in ours |
| skills with damage | 37 in both; 1 only here, 17 only in ours |
| hits against the tooltip | 22 same; 12 same, with every max used; 3 same, line by line; 2 same, with a key held or pressed; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 3952 of 3958 directly, 6 more when counted in steps of 1/100 s; 21 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 13386 of 101159: kind 21 12992, word 216 394 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 9158 | Death's Wake IV | only in ours | Recover 124 HP per last attack hit | **unexplained** |
| 9870 | Firearms Mastery X | damage only in ours | | replaced here by 9871 Absolute: Firearms Mastery |
| 9874 | Mozambique Drill III | damage only in ours | | replaced here by 9875 Absolute: Mozambique Drill |
| 9878 | Concealed Weapon III | damage only in ours | | replaced here by 9879 Absolute: Concealed Weapon |
| 9883 | Run 'N Gun III | damage only in ours | | replaced here by 9884 Absolute: Run 'N Gun |
| 9887 | Reaper's Barrage III | damage only in ours | | replaced here by 9888 Absolute: Reaper's Barrage |
| 9890 | Spin Kick II | damage only in ours | | replaced here by 9891 Absolute: Spin Kick |
| 9897 | Suppressive Shot III | damage only in ours | | replaced here by 9898 Absolute: Suppressive Shot |
| 9901 | Bulletstorm III | damage only in ours | | replaced here by 9902 Absolute: Bulletstorm |
| 9905 | Last Words III | damage only in ours | | replaced here by 9906 Absolute: Last Words |
| 9908 | Pistol Whip II | damage only in ours | | replaced here by 9909 Absolute: Pistol Whip |
| 9912 | Reaper's Mercy III | damage only in ours | | replaced here by 9913 Absolute: Reaper's Mercy |
| 9919 | Death Comes Spinnin' III | damage only in ours | | replaced here by 9920 Absolute: Death Comes Spinnin' |
| 9923 | Mayhem III | damage only in ours | | replaced here by 9924 Absolute: Mayhem |
| 9927 | Death Ring III | damage only in ours | | replaced here by 9928 Absolute: Death Ring |
| 9930 | Evasive Detonation II | damage only in ours | | replaced here by 9931 Absolute: Evasive Detonation |
| 9934 | Scatterin' Hell III | damage only in ours | | replaced here by 9935 Absolute: Scatterin' Hell |
| 9941 | Demolition Operation III | damage only in ours | | replaced here by 9942 Absolute: Demolition Operation |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `not learned(9166)` 43; `not learned(9169)` 42; `IsArousalCheck == 1` 1.

Leaps, taken to land on level ground: 9162 The Silent Acres IV, 9920 Absolute: Death Comes Spinnin', 9924 Absolute: Mayhem, 9942 Absolute: Demolition Operation.

## Left out

49 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 17: Succession only
- 17: replaced by a later version, or the form or a stronger version of a skill
- 10: nothing starts it: a passive or not in use
- 5: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 9181 Black Spirit: The Silent Acres I, 9182 Black Spirit: The Silent Acres II, 9183 Black Spirit: The Silent Acres III, 9184 Black Spirit: The Silent Acres IV, 9185 Black Spirit: Grim Reaper's Judgment, 9914 Black Spirit: Prime: Bulletstorm II, 9915 Black Spirit: Prime: Bulletstorm III, 9916 Black Spirit: Prime: Bulletstorm IV, 9972 Black Spirit: Last Words I, 9973 Black Spirit: Last Words II, 9974 Black Spirit: Last Words III, 9975 Black Spirit: Absolute: Last Words, 9976 Black Spirit: Prime: Last Words I, 9977 Black Spirit: Prime: Last Words II, 9978 Black Spirit: Prime: Last Words III, 9979 Black Spirit: Prime: Last Words IV, 9986 Black Spirit: Bulletstorm I, 9987 Black Spirit: Bulletstorm II, 9988 Black Spirit: Bulletstorm III, 9989 Black Spirit: Absolute: Bulletstorm, 9990 Black Spirit: Prime: Bulletstorm I.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 437 |
| 9137 | Wraith Scythe Mastery V | 0 | 1872% x1, 1872% x1, 1872% x1, 1872% x1, 1872% x1, 1872% x1, 1872% x2, 1872% x1, 1872% x1, 1872% x1, 1872% x2 | same, with a key held or pressed | 145, 162 |
| 9139 | To the Gallows | 15 | 1502% x2, 8411% x2 | same, line by line | 29, 29 |
| 9140 | Flow: Wraith Unbound | 6 | 10020% x2 | same | 348, 304 |
| 9144 | Wraith Round III | 9 | 1522% x1, 1522% x1, 3821% x4, 3821% x2 | same, line by line | 473, 440, 424, 424, 457, 440, 457, 392 |
| 9147 | Wraith's Lament III | 8 | 15023% x2 | same | 314, 287, 295, 292, 287 |
| 9150 | Violation III | 6 | 3026% x1, 3026% x1 | same, with every max used | 239, 304, 221, 221, 286, 221 |
| 9154 | Wraith Hunt IV | 6 | 1512% x1, 7662% x2 | same, with every max used | 226, 322, 310, 310, 208, 214, 214, 304 |
| 9158 | Death's Wake IV | 8 | 3589% x1, 3589% x1, 3589% x1, 3589% x1, 3589% x1, 10230% x2 | same, with every max used | 267, 251 |
| 9162 | The Silent Acres IV | 8 | 7582% x2, 10050% x2 | same | 380, 388, 363, 355, 355, 363 |
| 9164 | Grim Reaper's Judgment | 8 | 16312% x2 | same | 327, 309, 232, 250, 250, 232 |
| 9165 | Death Beckons | 6 | 2800% x1, 8698% x2 | same | 218, 309, 309, 213, 213 |
| 9166 | Reap | 5 | 6789% x2 | same | 345, 337 |
| 9167 | Wraithfire | 7 | 3942% x2, 3016% x4, 4320% x4 | within the tooltip's max | 257, 263, 273, 147, 247 |
| 9168 | Reaper's Due | 7 | 5096% x2 | same | 164, 243, 243 |
| 9169 | Ashen Execution | 8 | 8104% x2 | same | 192, 200, 166, 160 |
| 9170 | Vengeful Slash | 7 | 4484% x1, 7768% x2 | same | 246, 236, 221, 231, 246 |
| 9171 | Death's Clutches | 7 | 5108% x1, 8808% x2 | same | 224, 247, 240, 217, 224, 247, 217, 240 |
| 9871 | Absolute: Firearms Mastery | 0 | 3572% x1 | same | 99 |
| 9875 | Absolute: Mozambique Drill | 7 | 1286% x1, 5144% x2 | same, with every max used | 189, 189 |
| 9879 | Absolute: Concealed Weapon | 7 | 2060% x1 | same, with every max used | 179, 179, 179 |
| 9880 | Flow: Bullet of Truth | 15 | 3090% x2 | same | 200, 208 |
| 9884 | Absolute: Run 'N Gun | 5 | 2288% x1 | same | 104, 131 |
| 9888 | Absolute: Reaper's Barrage | 7 | 2050% x1, 2050% x1, 2050% x1, 2050% x1, 5125% x2 | same, line by line | 182, 182, 172 |
| 9891 | Absolute: Spin Kick | 3 | 4503% x1 | same, with every max used | 92 |
| 9898 | Absolute: Suppressive Shot | 8 | 6402% x2 | same | 296 |
| 9902 | Absolute: Bulletstorm | 9 | 3385% x1 | same, with every max used | 292, 277, 283 |
| 9906 | Absolute: Last Words | 9 | 7030% x1, 7030% x2 | same, with every max used | 202, 176 |
| 9909 | Absolute: Pistol Whip | 3 | 3803% x1 | same, with every max used | 127, 119 |
| 9913 | Absolute: Reaper's Mercy | 13 | 4620% x2 | same | 224, 160 |
| 9920 | Absolute: Death Comes Spinnin' | 7 | 3120% x1 | same, with every max used | 167, 145 |
| 9924 | Absolute: Mayhem | 7 | 5020% x1 | same, with every max used | 257, 247, 253 |
| 9928 | Absolute: Death Ring | 9 | 4016% x1 | same, with every max used | 277, 208, 268 |
| 9931 | Absolute: Evasive Detonation | 5 | 6422% x1 | same | 133 |
| 9935 | Absolute: Scatterin' Hell | 9 | 6026% x3 | same | 262 |
| 9936 | Flow: Dash 'N Fire | 3 | 4576% x1 | same | 104 |
| 9942 | Absolute: Demolition Operation | 9 | 5186% x2 | same | 179, 167 |
| 9970 | Sin | 7 | 3430% x1, 5030% x2 | same, with a key held or pressed | 198, 200 |
| 9971 | Penance | 8 | 3020% x1, 6206% x2 | same | 199 |
| 9991 | Nantusa | 8 | 5048% x1 | same | 115, 122, 86 |
