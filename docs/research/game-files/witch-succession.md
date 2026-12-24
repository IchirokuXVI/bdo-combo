# Witch Succession from the game's files

Checked: 2026-12-24. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`witch-succession.json`](witch-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 67 |
| with damage | 40 |
| hits explained | 36 |
| hits not explained | 4 |
| with ways into other skills | 40 |
| starts | 71 |
| pairs "start of A into B" with a way in | 2322 |
| of them only with a condition that could not be judged | 62 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 265 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../witch-succession/skill-tooltips.json) (S04, 2026-12-21) | 108 of 108 |
| cooldowns | 108 of 108 |
| tooltip lines | 670 the same; 1 only in the game, 4 only in ours |
| key lines | 272 the same; 0 only in the game, 0 only in ours |
| skills with damage | 38 in both; 2 only here, 36 only in ours |
| hits against the tooltip | 22 same; 9 same, with a key held or pressed; 4 not explained; 3 same, with every max used; 2 same, line by line |
| the time rule against the lengths stored in the class's file | 4294 of 4298 directly, 4 more when counted in steps of 1/100 s; 61 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 34319 of 134286: kind 21 33190, kind 26 800, word 216 329 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 3680 | (Not in Use) Black Spirit: Equilibrium Break III | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 3683 | (Not in Use) Black Spirit: Detonative Flow II | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 3686 | (Not in Use) Black Spirit: Thunder Storm II | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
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
| 855 | Multiple Magic Arrows | damage only in ours | | replaced here by 4978 Prime: Multiple Magic Arrows |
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
| 3140 | Absolute: Multiple Magic Arrows | damage only in ours | | replaced here by 4978 Prime: Multiple Magic Arrows |
| 3141 | Absolute: Concentrated Magic Arrow | damage only in ours | | no way in the class's file starts it; 6 attacks of other skills' pieces have its number |
| 3143 | Absolute: Fireball Explosion | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 3146 | Absolute: Earth's Response | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 4961 | Prime: Equilibrium Break | damage only in ours | | replaced here by 4962 Prime: Equilibrium Break |
| 4963 | Prime: Voltaic Pulse | damage only in ours | | replaced here by 4964 Prime: Voltaic Pulse |
| 4965 | Prime: Aqua Jail Explosion | damage only in ours | | replaced here by 4966 Prime: Aqua Jail Explosion |
| 4967 | Prime: Bolide of Destruction | damage only in ours | | replaced here by 4968 Prime: Bolide of Destruction |
| 2178 | Aad Sphera Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 2752 | Sage's Thunder | hits | tooltip 3217% x2; found 3217%: 7 | **unexplained** |
| 4049 | Lightning Arrows | hits | tooltip 4036% x2; found 4036%: 7 | **unexplained** |
| 4950 | Prime: Blizzard: Storm | hits | tooltip 4834% x1, 3223% x6; found 4834%: 3, 6, 12; 3223%: none | **unexplained** |
| 4968 | Prime: Bolide of Destruction | hits | tooltip 5796% x3; found 5796%: 4 | **unexplained** |

Left out of the table: 1 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(2169)` 62.

## Left out

65 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 32: replaced by a later version, or the form or a stronger version of a skill
- 15: Awakening only: asks for the awakening weapon or stands in its window
- 14: nothing starts it: a passive or not in use
- 4: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3681 Black Spirit: Equilibrium Break, 3684 Black Spirit: Detonative Flow, 3687 Black Spirit: Thunder Storm.

## Notes

- Sage's Thunder, Residual Lightning, Lightning Arrows and Prime: Bolide of Destruction launch 4 to 7 attacks where the tooltip promises 2 or 3 hits. How many can reach one enemy is not found in the files, so their number of hits is `unverified`.
- Prime: Blizzard: Storm: the 3223% of the tooltip (x6, 3 times) has no attack in the class's file.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 867 | Mana Absorption III | 7 | 1357% x1 | same, with a key held or pressed | 194 |
| 2169 | Earthen Eruption | 10 | 2452% x3, 3538% x4, 4046% x3 | same | 375, 347, 193 |
| 2178 | Aad Sphera Training V | 0 | 1302% x1 | same | 163 |
| 2752 | Sage's Thunder | 7 | 3217% x2 | not explained | 152 |
| 2825 | Swift Earthquake | 20 | 1280% x6 | same | 305 |
| 2826 | Trembling Thunder | 20 | 6342% x2 | same | 274 |
| 3144 | Absolute: Dagger Stab | 10 | 1525% x2 | same | 184, 140 |
| 3232 | Absolute: Staff Attack | 0 | 1889% x1, 1889% x1, 1889% x1 | same, with a key held or pressed | 166 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 540 |
| 4048 | Mana Arrows | 18 | 2592% x2, 1616% x2 | same | 92 |
| 4049 | Lightning Arrows | 20 | 4036% x2 | not explained | 210 |
| 4940 | Succession: Magic Arrow | 0 | 1543% x1, 1800% x1, 1800% x1 | same, with a key held or pressed | 43 |
| 4949 | Prime: Blizzard: Domain | 20 | 5621% x1 | same, with every max used | 434, 360 |
| 4950 | Prime: Blizzard: Storm | 60 | 4834% x1, 3223% x6 | not explained | 258, 237 |
| 4957 | Prime: Earth's Response: Flow | 3 | 3756% x2 | same | 201 |
| 4958 | Prime: Earth's Response: Destruction | 3 | 5675% x2 | same | 214 |
| 4962 | Prime: Equilibrium Break | 7 | 11582% x2 | same | 237, 195 |
| 4964 | Prime: Voltaic Pulse | 7 | 8910% x2 | same | 287, 224 |
| 4966 | Prime: Aqua Jail Explosion | 7 | 2891% x6, 8676% x2 | same, line by line | 348, 230 |
| 4968 | Prime: Bolide of Destruction | 7 | 5796% x3 | not explained | 290, 230 |
| 4978 | Prime: Multiple Magic Arrows | 3 | 5301% x2, 5301% x2, 10410% x2 | same, line by line | 192, 216, 185, 227, 227 |
| 4988 | Prime: Meteor Shower: Areal | 30 | 4194% x2, 8205% x2 | same, with a key held or pressed | 182, 146 |
| 4989 | Prime: Meteor Shower: Focus | 18 | 9196% x3 | same, with a key held or pressed | 286, 433 |
| 4991 | Prime: Fireball III | 3 | 6951% x2 | same | 226, 220 |
| 4993 | Prime: Fireball Explosion: Areal III | 7 | 6894% x2 | same | 294, 194 |
| 4995 | Prime: Fireball Explosion: Spread III | 7 | 8576% x2 | same | 359, 268 |
| 4996 | Prime: Lightning Storm: High Voltage | 7 | 8494% x2 | same, with a key held or pressed | 106 |
| 4997 | Prime: Lightning Storm: Strike | 7 | 6802% x2 | same | 316, 224 |
| 4998 | Prime: Voltaic Discharge: Focus | 30 | 5346% x1, 11378% x2 | same, with every max used | 309, 252 |
| 4999 | Prime: Voltaic Discharge: Diffuse | 30 | 13874% x1 | same, with every max used | 274, 221 |
| 5302 | Prime: Freeze III | 6 | 3265% x2, 4870% x2 | same, with a key held or pressed | 182, 169 |
| 5304 | Prime: Frigid Fog: Disrupt III | 7 | 5556% x2 | same | 243, 214 |
| 5306 | Prime: Frigid Fog: Control III | 7 | 8817% x2 | same | 248, 228, 228 |
| 5308 | Prime: Lightning III | 5 | 4023% x2, 4023% x2 | same, with a key held or pressed | 284, 275 |
| 5314 | Prime: Earth Arrow III | 3 | 5216% x2 | same | 298, 220 |
| 5315 | Prime: Earthquake: Evade | 12 | 6700% x2 | same | 359, 300 |
| 5316 | Prime: Earthquake: Destruction | 12 | 11381% x2 | same | 345, 288 |
| 5320 | Prime: Residual Lightning: Combo III | 7 | 2653% x2, 2835% x2, 2835% x2 | same, with a key held or pressed | 258, 212 |
| 5461 | Prime: Residual Lightning: High Voltage III | 7 | 5401% x3 | same | 277, 214 |
| 6140 | Elvia: Ruinous Light | 15 | 4590% x5 | same | 250 |
