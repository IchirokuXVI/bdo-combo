# Berserker Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`berserker-succession.json`](berserker-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 49 |
| with damage | 40 |
| hits explained | 39 |
| hits not explained | 1 |
| with ways into other skills | 39 |
| starts | 66 |
| pairs "start of A into B" with a way in | 1790 |
| of them only with a condition that could not be judged | 55 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 223 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../berserker-succession/skill-tooltips.json) (S04, 2026-12-22) | 82 of 82 |
| cooldowns | 82 of 82 |
| tooltip lines | 708 the same; 0 only in the game, 1 only in ours |
| key lines | 213 the same; 0 only in the game, 0 only in ours |
| skills with damage | 32 in both; 4 only here, 31 only in ours |
| hits against the tooltip | 21 same; 12 same, with a key held or pressed; 3 same, with every max used; 1 within the tooltip's max; 1 each tooltip line alone; 1 same, line by line, over all its pieces; 1 not explained |
| the time rule against the lengths stored in the class's file | 4186 of 4192 directly, 4 more when counted in steps of 1/100 s; 70 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 362 of 143029: word 216 256, word 11 101, kind 21 5 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 1391 | (Not in Use) Flow: Boulder Crash | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 107 | Elastic Force X | damage only in ours | | replaced here by 2899 Absolute: Elastic Force |
| 215 | Lava Piercer III | damage only in ours | | replaced here by 5441 Prime: Lava Piercer |
| 243 | Ultimate: Elastic Force | damage only in ours | | no way in the class's file starts it; 131 attacks of other skills' pieces have its number |
| 292 | Rock Smash III | damage only in ours | | replaced here by 2901 Absolute: Rock Smash |
| 295 | Extreme: Beastly Wind Slash | damage only in ours | | no way in the class's file starts it; 11 attacks of other skills' pieces have its number |
| 296 | Ultimate: Fierce Strike | damage only in ours | | no way in the class's file starts it; 39 attacks of other skills' pieces have its number |
| 300 | Weakling Hunt IV | damage only in ours | | replaced here by 5459 Succession: Weakling Hunt |
| 302 | Corpse Storm II | damage only in ours | | replaced here by 2903 Absolute: Corpse Storm |
| 317 | Beastly Wind Slash IV | damage only in ours | | replaced here by 5429 Prime: Beastly Wind Slash IV |
| 1150 | Fearsome Tyrant III | damage only in ours | | replaced here by 5435 Prime: Fearsome Tyrant III |
| 1152 | Storming Beast III | damage only in ours | | replaced here by 5439 Prime: Storming Beast |
| 1155 | Smack Down IV | damage only in ours | | replaced here by 2891 Absolute: Smack Down |
| 1158 | Undertaker III | damage only in ours | | replaced here by 2892 Absolute: Undertaker |
| 1161 | Tackling Rock III | damage only in ours | | replaced here by 5438 Prime: Tackling Rock III |
| 1166 | Fierce Strike V | damage only in ours | | replaced here by 5425 Prime: Fierce Strike IV |
| 1171 | Frenzied Destroyer VI | damage only in ours | | replaced here by 5421 Prime: Frenzied Destroyer IV |
| 1174 | Predatory Hunt IV | damage only in ours | | replaced here by 5440 Prime: Predatory Hunt |
| 1179 | Raging Thunder VI | damage only in ours | | replaced here by 5432 Prime: Raging Thunder III |
| 1292 | Headbutt IV | damage only in ours | | replaced here by 2893 Absolute: Headbutt |
| 1421 | Wrath of Beast III | damage only in ours | | replaced here by 2905 Absolute: Wrath of Beast |
| 1424 | Ire of Beast III | damage only in ours | | replaced here by 2906 Absolute: Ire of Beast |
| 1427 | Beast Roar III | damage only in ours | | replaced here by 2907 Absolute: Beast Roar |
| 2889 | Absolute: Fearsome Tyrant | damage only in ours | | replaced here by 5435 Prime: Fearsome Tyrant III |
| 2890 | Absolute: Storming Beast | damage only in ours | | replaced here by 5439 Prime: Storming Beast |
| 2894 | Absolute: Tackling Rock | damage only in ours | | replaced here by 5438 Prime: Tackling Rock III |
| 2895 | Absolute: Fierce Strike | damage only in ours | | replaced here by 5425 Prime: Fierce Strike IV |
| 2896 | Absolute: Frenzied Destroyer | damage only in ours | | replaced here by 5421 Prime: Frenzied Destroyer IV |
| 2897 | Absolute: Predatory Hunt | damage only in ours | | replaced here by 5440 Prime: Predatory Hunt |
| 2898 | Absolute: Raging Thunder | damage only in ours | | replaced here by 5432 Prime: Raging Thunder III |
| 2902 | Absolute: Weakling Hunt | damage only in ours | | replaced here by 5459 Succession: Weakling Hunt |
| 2904 | Absolute: Beastly Wind Slash | damage only in ours | | replaced here by 5429 Prime: Beastly Wind Slash IV |
| 1822 | Buster Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 1845 | Titan Step | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 1847 | Rooting | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 2901 | Absolute: Rock Smash | hits | tooltip 1751% x2, 560% x1; found 1751%: 1, 2, 5, 7; 560%: none | **unexplained** |
| | 2 pieces | time rule | largest: 2.4 of 30 per second | of the party skill or a film: no skill with damage uses them |

Conditions that could not be judged, by the pairs that need them: `not learned(1392)` 54; `word11?` 1.

Leaps, taken to land on level ground: 5440 Prime: Predatory Hunt.

## Left out

63 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 31: replaced by a later version, or the form or a stronger version of a skill
- 15: Awakening only: asks for the awakening weapon or stands in its window
- 11: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Succession versions still in the tables that no skill points to any more, so taken as removed from the game (`removed` in the data file): 1814 Succession: Flow: Windstorm (no damage), 1815 Succession: Falling Rock (no damage).

Rage skills ("Black Spirit: ..."), not in this data: 3555 Black Spirit: Giant Leap, 5445 Black Spirit: Prime: Fearsome Tyrant I, 5446 Black Spirit: Prime: Fearsome Tyrant II, 5447 Black Spirit: Prime: Fearsome Tyrant III.

## Notes

- Absolute: Rock Smash: no attack in the class's file has the second damage line (560%, the dash). The dash has 5 attacks, with the first line.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 121 | Quaking Fury | 8 | 7533% x2 | same | 207 |
| 368 | Flow: Windstorm | 6 | 8089% x2 | same | 136 |
| 389 | Ultimate: Frenzied Destroyer | 6 | 5622% x6 | within the tooltip's max | 183 |
| 1294 | Shake Off IV | 3 | 654% x1 | same | 75, 69, 59 |
| 1392 | Time to Rock | 10 | 8136% x2 | same | 187, 172 |
| 1822 | Buster Training V | 0 | 962% x1, 962% x1 | each tooltip line alone | 102, 96 |
| 1844 | Titan Syndrome | 180 | 125% x1 | same | 351 |
| 1845 | Titan Step | 5 | 1285% x2, 1713% x2 | same, line by line, over all its pieces | 133 |
| 1847 | Rooting | 35 | 1843% x2 | same, with a key held or pressed | 45 |
| 2739 | Feral Rage | 22 | 771% x1, 2756% x2, 771% x2 | same, with a key held or pressed | 56 |
| 2740 | Feral Stampede | 8 | 5041% x3 | same | 84 |
| 2807 | Wailing Beast | 15 | 3842% x4, 6667% x2 | same | 290 |
| 2808 | Axe of Destruction | 10 | 5993% x2 | same, with every max used | 104 |
| 2891 | Absolute: Smack Down | 15 | 341% x1 | same, with a key held or pressed | 88 |
| 2892 | Absolute: Undertaker | 0 | 1878% x1 | same | 158 |
| 2893 | Absolute: Headbutt | 0 | 2252% x2, 4505% x1 | same | 86, 73 |
| 2899 | Absolute: Elastic Force | 0 | 1373% x1, 1373% x1, 1373% x1, 2745% x1 | same, with a key held or pressed | 59, 56 |
| 2900 | Falling Rock IV | 0 | 6036% x2 | same | 122 |
| 2901 | Absolute: Rock Smash | 25 | 1751% x2, 560% x1 | not explained | 100 |
| 2903 | Absolute: Corpse Storm | 20 | 2103% x1, 2103% x1, 1607% x2 | same | 215 |
| 2905 | Absolute: Wrath of Beast | 45 | 809% x4, 4493% x2 | same | 367 |
| 2906 | Absolute: Ire of Beast | 45 | 7533% x2 | same | 212 |
| 2907 | Absolute: Beast Roar | 45 | 2822% x1 | same | 125, 283 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 461 |
| 4056 | Frenzied Tyrant | 12 | 4072% x2, 7450% x2 | same, with a key held or pressed | 334 |
| 4057 | Frenzied Winds | 8 | 3199% x2, 3199% x2 | same, with a key held or pressed | 177 |
| 5411 | Prime: Berserk Form | 180 | 10531% x1 | same | 122 |
| 5421 | Prime: Frenzied Destroyer IV | 6 | 4900% x1, 5622% x2 | same, with a key held or pressed | 52 |
| 5425 | Prime: Fierce Strike IV | 6 | 6383% x1, 6383% x2, 4539% x2 | same, with a key held or pressed | 64, 41, 145, 62 |
| 5429 | Prime: Beastly Wind Slash IV | 6 | 8089% x1, 8089% x2 | same | 152, 107 |
| 5432 | Prime: Raging Thunder III | 14 | 7069% x1, 3595% x2 | same | 48, 74, 74, 49 |
| 5435 | Prime: Fearsome Tyrant III | 20 | 10531% x4, 9027% x2 | same, with a key held or pressed | 225, 103 |
| 5438 | Prime: Tackling Rock III | 6 | 2096% x1, 5242% x2 | same, with a key held or pressed | 44, 46 |
| 5439 | Prime: Storming Beast | 0 | 5469% x1, 4088% x2 | same, with a key held or pressed | 77, 45, 103, 50 |
| 5440 | Prime: Predatory Hunt | 13 | 6036% x1, 10152% x2 | same, with a key held or pressed | 145, 145 |
| 5441 | Prime: Lava Piercer | 10 | 212% x1 | same, with every max used | 167, 119 |
| 5443 | Prime: Ancient Wave | 15 | 10348% x2 | same | 178, 81, 170 |
| 5444 | Prime: Devastation | 10 | 10159% x3 | same | 254, 238 |
| 5459 | Succession: Weakling Hunt | 5 | 4368% x2 | same | 113, 91, 116 |
| 6130 | Elvia: Frenzied Delivery | 15 | 3742% x1, 3742% x3 | same, with every max used | 188 |
