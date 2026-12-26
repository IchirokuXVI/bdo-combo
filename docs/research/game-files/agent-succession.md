# Agent Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`agent-succession.json`](agent-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 41 |
| with damage | 28 |
| hits explained | 28 |
| hits not explained | 0 |
| with ways into other skills | 28 |
| starts | 57 |
| pairs "start of A into B" with a way in | 1143 |
| of them only with a condition that could not be judged | 1 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 193 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../agent-succession/skill-tooltips.json) (S04, 2026-12-22) | 72 of 72 |
| cooldowns | 72 of 72 |
| tooltip lines | 510 the same; 0 only in the game, 0 only in ours |
| key lines | 117 the same; 0 only in the game, 0 only in ours |
| skills with damage | 24 in both; 2 only here, 30 only in ours |
| hits against the tooltip | 14 same; 8 same, with every max used; 3 same, with a key held or pressed; 1 same, line by line; 1 within the tooltip's max; 1 within the tooltip's max, by its summon |
| the time rule against the lengths stored in the class's file | 3952 of 3958 directly, 6 more when counted in steps of 1/100 s; 21 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 13386 of 101159: kind 21 12992, word 216 394 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 9870 | Firearms Mastery X | damage only in ours | | replaced here by 9871 Absolute: Firearms Mastery |
| 9874 | Mozambique Drill III | damage only in ours | | replaced here by 7988 Prime: Mozambique Drill |
| 9875 | Absolute: Mozambique Drill | damage only in ours | | replaced here by 7988 Prime: Mozambique Drill |
| 9878 | Concealed Weapon III | damage only in ours | | replaced here by 7986 Prime: Concealed Weapon |
| 9879 | Absolute: Concealed Weapon | damage only in ours | | replaced here by 7986 Prime: Concealed Weapon |
| 9883 | Run 'N Gun III | damage only in ours | | replaced here by 7987 Prime: Run 'N Gun |
| 9884 | Absolute: Run 'N Gun | damage only in ours | | replaced here by 7987 Prime: Run 'N Gun |
| 9887 | Reaper's Barrage III | damage only in ours | | replaced here by 7984 Prime: Reaper's Barrage III |
| 9888 | Absolute: Reaper's Barrage | damage only in ours | | replaced here by 7984 Prime: Reaper's Barrage III |
| 9890 | Spin Kick II | damage only in ours | | replaced here by 9891 Absolute: Spin Kick |
| 9897 | Suppressive Shot III | damage only in ours | | replaced here by 7985 Prime: Suppressive Shot |
| 9898 | Absolute: Suppressive Shot | damage only in ours | | replaced here by 7985 Prime: Suppressive Shot |
| 9901 | Bulletstorm III | damage only in ours | | replaced here by 7971 Prime: Bulletstorm IV |
| 9902 | Absolute: Bulletstorm | damage only in ours | | replaced here by 7971 Prime: Bulletstorm IV |
| 9905 | Last Words III | damage only in ours | | replaced here by 7967 Prime: Last Words IV |
| 9906 | Absolute: Last Words | damage only in ours | | replaced here by 7967 Prime: Last Words IV |
| 9908 | Pistol Whip II | damage only in ours | | replaced here by 9909 Absolute: Pistol Whip |
| 9912 | Reaper's Mercy III | damage only in ours | | replaced here by 7991 Prime: Reaper's Mercy |
| 9913 | Absolute: Reaper's Mercy | damage only in ours | | replaced here by 7991 Prime: Reaper's Mercy |
| 9919 | Death Comes Spinnin' III | damage only in ours | | replaced here by 7989 Prime: Death Comes Spinnin' |
| 9920 | Absolute: Death Comes Spinnin' | damage only in ours | | replaced here by 7989 Prime: Death Comes Spinnin' |
| 9923 | Mayhem III | damage only in ours | | replaced here by 9924 Absolute: Mayhem |
| 9927 | Death Ring III | damage only in ours | | replaced here by 7975 Prime: Death Ring IV |
| 9928 | Absolute: Death Ring | damage only in ours | | replaced here by 7975 Prime: Death Ring IV |
| 9930 | Evasive Detonation II | damage only in ours | | replaced here by 9931 Absolute: Evasive Detonation |
| 9934 | Scatterin' Hell III | damage only in ours | | replaced here by 7978 Prime: Scatterin' Hell III |
| 9935 | Absolute: Scatterin' Hell | damage only in ours | | replaced here by 7978 Prime: Scatterin' Hell III |
| 9941 | Demolition Operation III | damage only in ours | | replaced here by 7981 Prime: Demolition Operation III |
| 9942 | Absolute: Demolition Operation | damage only in ours | | replaced here by 7981 Prime: Demolition Operation III |
| 9985 | Prime: Hexround Reaper | damage only in ours | | no key starts it: Prime: Reaper's Barrage III, Prime: Suppressive Shot, Prime: Run 'N Gun, Prime: Mozambique Drill, Prime: Reaper's Mercy, Flow: Bullet of Truth, Flow: Dash 'N Fire, Sin, Penance do; in the data under `called`, hits not explained |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 9137 | Wraith Scythe Mastery V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |

Conditions that could not be judged, by the pairs that need them: `IsArousalCheck == 1` 1.

Leaps, taken to land on level ground: 7981 Prime: Demolition Operation III, 7989 Prime: Death Comes Spinnin', 9924 Absolute: Mayhem.

Skills that no key starts, with the skills that start them: 9985 Prime: Hexround Reaper (1818% x1, 2836% x1, 4545% x1; hits not explained) by Prime: Reaper's Barrage III, Prime: Suppressive Shot, Prime: Run 'N Gun, Prime: Mozambique Drill, Prime: Reaper's Mercy, Flow: Bullet of Truth, Flow: Dash 'N Fire, Sin, Penance.

9985 Prime: Hexround Reaper (1818% x1, 2836% x1, 4545% x1) adds attacks to: Prime: Reaper's Barrage III, Prime: Suppressive Shot, Prime: Run 'N Gun, Prime: Mozambique Drill, Prime: Reaper's Mercy, Flow: Bullet of Truth, Flow: Dash 'N Fire, Sin, Penance.

## Left out

63 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 29: replaced by a later version, or the form or a stronger version of a skill
- 19: Awakening only: asks for the awakening weapon or stands in its window
- 10: nothing starts it: a passive or not in use
- 5: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 9181 Black Spirit: The Silent Acres I, 9182 Black Spirit: The Silent Acres II, 9183 Black Spirit: The Silent Acres III, 9184 Black Spirit: The Silent Acres IV, 9185 Black Spirit: Grim Reaper's Judgment, 9914 Black Spirit: Prime: Bulletstorm II, 9915 Black Spirit: Prime: Bulletstorm III, 9916 Black Spirit: Prime: Bulletstorm IV, 9972 Black Spirit: Last Words I, 9973 Black Spirit: Last Words II, 9974 Black Spirit: Last Words III, 9975 Black Spirit: Absolute: Last Words, 9976 Black Spirit: Prime: Last Words I, 9977 Black Spirit: Prime: Last Words II, 9978 Black Spirit: Prime: Last Words III, 9979 Black Spirit: Prime: Last Words IV, 9986 Black Spirit: Bulletstorm I, 9987 Black Spirit: Bulletstorm II, 9988 Black Spirit: Bulletstorm III, 9989 Black Spirit: Absolute: Bulletstorm, 9990 Black Spirit: Prime: Bulletstorm I.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 437 |
| 7967 | Prime: Last Words IV | 8 | 10920% x1, 10920% x2 | same, with every max used | 202, 176 |
| 7971 | Prime: Bulletstorm IV | 8 | 5001% x1 | same, with every max used | 292, 283, 277 |
| 7975 | Prime: Death Ring IV | 8 | 5049% x1 | same, with every max used | 277, 208, 268 |
| 7978 | Prime: Scatterin' Hell III | 8 | 8402% x3 | same | 262 |
| 7981 | Prime: Demolition Operation III | 8 | 7506% x2 | same | 184, 171 |
| 7984 | Prime: Reaper's Barrage III | 7 | 3120% x1, 3120% x1, 3120% x1, 3120% x2, 10048% x2, 1818% x2, 4545% x1 | same, with a key held or pressed | 182, 182, 182 |
| 7985 | Prime: Suppressive Shot | 7 | 8030% x2, 4545% x1 | same, line by line | 296 |
| 7986 | Prime: Concealed Weapon | 7 | 3185% x1 | same, with every max used | 179, 179, 179 |
| 7987 | Prime: Run 'N Gun | 3 | 4208% x2, 1818% x1 | same | 104, 131 |
| 7988 | Prime: Mozambique Drill | 7 | 2538% x2, 10152% x2, 2836% x1, 4545% x1 | within the tooltip's max | 189, 189 |
| 7989 | Prime: Death Comes Spinnin' | 7 | 4020% x1 | same, with every max used | 167, 146 |
| 7990 | Prime: Obsidian Powder | 8 | 5020% x1, 12687% x2 | same | 212, 192 |
| 7991 | Prime: Reaper's Mercy | 15 | 6380% x2 | same | 224, 160 |
| 9137 | Wraith Scythe Mastery V | 0 | 1872% x1, 1872% x1, 1872% x1, 1872% x1, 1872% x1, 1872% x1, 1872% x2, 1872% x1, 1872% x1, 1872% x1, 1872% x2 | same, with a key held or pressed | 145, 162 |
| 9164 | Grim Reaper's Judgment | 8 | 16312% x2 | same | 327, 309, 250 |
| 9171 | Death's Clutches | 7 | 5108% x1, 8808% x2 | same | 224, 247, 240, 217 |
| 9871 | Absolute: Firearms Mastery | 0 | 3572% x1 | same | 99 |
| 9880 | Flow: Bullet of Truth | 15 | 7628% x2 | same | 208, 200 |
| 9891 | Absolute: Spin Kick | 3 | 4503% x1 | same, with every max used | 92 |
| 9909 | Absolute: Pistol Whip | 3 | 3803% x1 | same, with every max used | 127, 119 |
| 9924 | Absolute: Mayhem | 7 | 5020% x1 | same, with every max used | 257, 247, 253 |
| 9931 | Absolute: Evasive Detonation | 5 | 6422% x1 | same | 133 |
| 9936 | Flow: Dash 'N Fire | 3 | 3636% x1 | same | 104 |
| 9967 | Prime: Hexround: Engage | 10 | 1818% x15 | within the tooltip's max, by its summon | 98, 32 |
| 9970 | Sin | 7 | 3430% x1, 5030% x2 | same, with a key held or pressed | 198, 200 |
| 9971 | Penance | 8 | 3020% x1, 6206% x2 | same | 199 |
| 9991 | Nantusa | 8 | 5048% x1 | same | 115, 86, 122 |
