# Wizard Succession from the game's files

Checked: 2026-12-24. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`wizard-succession.json`](wizard-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 67 |
| with damage | 40 |
| hits explained | 39 |
| hits not explained | 1 |
| with ways into other skills | 40 |
| starts | 66 |
| pairs "start of A into B" with a way in | 2076 |
| of them only with a condition that could not be judged | 58 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 265 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../wizard-succession/skill-tooltips.json) (S04, 2026-12-21) | 105 of 105 |
| cooldowns | 105 of 105 |
| tooltip lines | 663 the same; 1 only in the game, 1 only in ours |
| key lines | 267 the same; 0 only in the game, 0 only in ours |
| skills with damage | 38 in both; 2 only here, 32 only in ours |
| hits against the tooltip | 24 same; 10 same, with a key held or pressed; 3 same, with every max used; 1 within the tooltip's max; 1 same, line by line; 1 not explained |
| the time rule against the lengths stored in the class's file | 4277 of 4281 directly, 4 more when counted in steps of 1/100 s; 64 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 31832 of 122373: kind 21 30425, kind 26 729, word 246 381, word 216 297 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 789 | Earthquake IV | damage only in ours | | no way in the class's file starts it; 6 attacks of other skills' pieces have its number |
| 792 | Meteor Shower III | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 821 | Fireball IV | damage only in ours | | replaced here by 4991 Prime: Fireball III |
| 826 | Lightning V | damage only in ours | | replaced here by 5308 Prime: Lightning III |
| 830 | Lightning Chain IV | damage only in ours | | no way in the class's file starts it; 9 attacks of other skills' pieces have its number |
| 833 | Lightning Storm III | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 838 | Freeze V | damage only in ours | | replaced here by 5302 Prime: Freeze III |
| 842 | Frigid Fog IV | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 845 | Blizzard III | damage only in ours | | no way in the class's file starts it; 22 attacks of other skills' pieces have its number |
| 846 | Ultimate: Blizzard | damage only in ours | | no way in the class's file starts it; 6 attacks of other skills' pieces have its number |
| 849 | Fireball Explosion III | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 854 | Magic Arrow V | damage only in ours | | replaced here by 4940 Succession: Magic Arrow |
| 855 | Multiple Magic Arrows | damage only in ours | | replaced here by 4972 Prime: Multiple Magic Arrows |
| 859 | Residual Lightning IV | damage only in ours | | no way in the class's file starts it; 7 attacks of other skills' pieces have its number |
| 886 | Staff Attack X | damage only in ours | | replaced here by 3232 Absolute: Staff Attack |
| 889 | Concentrated Magic Arrow III | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 897 | Dagger Stab V | damage only in ours | | replaced here by 3144 Absolute: Dagger Stab |
| 914 | Earth's Response III | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 3130 | Absolute: Earthquake | damage only in ours | | no way in the class's file starts it; 18 attacks of other skills' pieces have its number |
| 3131 | Absolute: Meteor Shower | damage only in ours | | no way in the class's file starts it; 24 attacks of other skills' pieces have its number |
| 3132 | Absolute: Fireball | damage only in ours | | replaced here by 4991 Prime: Fireball III |
| 3133 | Absolute: Lightning | damage only in ours | | replaced here by 5308 Prime: Lightning III |
| 3134 | Absolute: Residual Lightning | damage only in ours | | no way in the class's file starts it; 7 attacks of other skills' pieces have its number |
| 3135 | Absolute: Lightning Chain | damage only in ours | | no way in the class's file starts it; 9 attacks of other skills' pieces have its number |
| 3136 | Absolute: Lightning Storm | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 3137 | Absolute: Freeze | damage only in ours | | replaced here by 5302 Prime: Freeze III |
| 3138 | Absolute: Frigid Fog | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 3139 | Absolute: Blizzard | damage only in ours | | no way in the class's file starts it; 6 attacks of other skills' pieces have its number |
| 3140 | Absolute: Multiple Magic Arrows | damage only in ours | | replaced here by 4972 Prime: Multiple Magic Arrows |
| 3141 | Absolute: Concentrated Magic Arrow | damage only in ours | | no way in the class's file starts it; 6 attacks of other skills' pieces have its number |
| 3143 | Absolute: Fireball Explosion | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 3146 | Absolute: Earth's Response | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 2224 | Godr Sphera Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 4967 | Prime: Bolide of Destruction | hits | tooltip 5796% x3; found 5796%: 4 | **unexplained** |

Left out of the table: 1 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(2170)` 57; `buff(59493,0,0)` 1.

## Left out

65 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 32: replaced by a later version, or the form or a stronger version of a skill
- 15: Awakening only: asks for the awakening weapon or stands in its window
- 14: nothing starts it: a passive or not in use
- 4: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3662 Black Spirit: Hellfire, 3666 Black Spirit: Cataclysm, 3669 Black Spirit: Water Sphere.

## Notes

- Residual Lightning and Prime: Bolide of Destruction launch 5 and 4 attacks where the tooltip promises 2 and 3 hits. How many can reach one enemy is not found in the files, so their number of hits is `unverified`.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 867 | Mana Absorption III | 7 | 1357% x1 | same, with a key held or pressed | 194 |
| 2170 | Rain of Fire | 10 | 4367% x2, 4367% x4 | same | 374, 267 |
| 2224 | Godr Sphera Training V | 0 | 1333% x1 | same | 156 |
| 2750 | Sage's Rage | 7 | 2958% x2 | same | 154 |
| 2823 | Swift Earthquake | 20 | 1280% x6 | same | 305 |
| 2824 | Trembling Thunder | 20 | 6342% x2 | same | 274 |
| 3144 | Absolute: Dagger Stab | 10 | 1525% x2 | same | 184, 140 |
| 3232 | Absolute: Staff Attack | 0 | 1889% x1, 1889% x1, 1889% x1 | same, with a key held or pressed | 175 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 540 |
| 4046 | Mana Arrows | 18 | 2592% x2, 1616% x2 | same | 92 |
| 4047 | Lightning Spear | 20 | 10260% x2 | same | 209 |
| 4940 | Succession: Magic Arrow | 0 | 1543% x1, 1800% x1, 1800% x1 | same, with a key held or pressed | 43 |
| 4944 | Prime: Meteor Shower: Areal | 30 | 4576% x2, 8951% x2 | same, with a key held or pressed | 182, 163 |
| 4945 | Prime: Meteor Shower: Focus | 30 | 15008% x3 | same, with a key held or pressed | 286, 244 |
| 4949 | Prime: Blizzard: Domain | 20 | 5621% x1 | same, with every max used | 434, 360 |
| 4950 | Prime: Blizzard: Storm | 60 | 4834% x1, 3223% x6 | within the tooltip's max | 258, 237 |
| 4954 | Prime: Lightning Storm: High Voltage | 7 | 9266% x2 | same, with a key held or pressed | 125 |
| 4955 | Prime: Lightning Storm: Strike | 7 | 7792% x2 | same | 316, 224 |
| 4957 | Prime: Earth's Response: Flow | 3 | 3756% x2 | same | 201 |
| 4958 | Prime: Earth's Response: Destruction | 3 | 5675% x2 | same | 214 |
| 4959 | Prime: Earthquake: Evade | 20 | 10184% x2 | same | 359, 300 |
| 4960 | Prime: Earthquake: Destruction | 20 | 18164% x2 | same | 342, 285 |
| 4961 | Prime: Equilibrium Break | 7 | 11582% x2 | same | 237, 195 |
| 4963 | Prime: Voltaic Pulse | 7 | 8910% x2 | same | 278, 224 |
| 4965 | Prime: Aqua Jail Explosion | 7 | 2891% x6, 8676% x2 | same, line by line | 336, 218 |
| 4967 | Prime: Bolide of Destruction | 7 | 5796% x3 | not explained | 289, 254 |
| 4972 | Prime: Multiple Magic Arrows | 5 | 5115% x2, 5115% x2 | same, with a key held or pressed | 192 |
| 4991 | Prime: Fireball III | 3 | 6951% x2 | same | 226, 220 |
| 4993 | Prime: Fireball Explosion: Areal III | 7 | 6894% x2 | same | 294, 194 |
| 4995 | Prime: Fireball Explosion: Spread III | 7 | 8576% x2 | same | 359, 268 |
| 4998 | Prime: Voltaic Discharge: Focus | 30 | 5346% x1, 11378% x2 | same, with every max used | 309, 252 |
| 4999 | Prime: Voltaic Discharge: Diffuse | 30 | 13874% x1 | same, with every max used | 274, 221 |
| 5302 | Prime: Freeze III | 6 | 3265% x2, 4870% x2 | same, with a key held or pressed | 182, 169 |
| 5304 | Prime: Frigid Fog: Disrupt III | 7 | 5556% x2 | same | 243, 214 |
| 5306 | Prime: Frigid Fog: Control III | 7 | 8817% x2 | same | 248, 228, 228 |
| 5308 | Prime: Lightning III | 5 | 4023% x2, 4023% x2 | same, with a key held or pressed | 284, 275 |
| 5310 | Prime: Residual Lightning: Combo III | 7 | 2653% x2, 2835% x2, 2835% x2 | same, with a key held or pressed | 258, 212 |
| 5312 | Prime: Residual Lightning: High Voltage III | 7 | 5401% x3 | same | 289, 216 |
| 5314 | Prime: Earth Arrow III | 3 | 5216% x2 | same | 298, 220 |
| 6141 | Elvia: Unbalanced Eye | 15 | 3870% x2, 7740% x2 | same | 343 |
