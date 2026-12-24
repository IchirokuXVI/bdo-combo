# Ranger Succession from the game's files

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`ranger-succession.json`](ranger-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 54 |
| with damage | 36 |
| hits explained | 34 |
| hits not explained | 2 |
| with ways into other skills | 36 |
| starts | 59 |
| pairs "start of A into B" with a way in | 1155 |
| of them only with a condition that could not be judged | 128 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 220 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../ranger-succession/skill-tooltips.json) (S04, 2026-12-22) | 79 of 79 |
| cooldowns | 79 of 79 |
| tooltip lines | 594 the same; 16 only in the game, 16 only in ours |
| key lines | 215 the same; 0 only in the game, 0 only in ours |
| skills with damage | 33 in both; 3 only here, 25 only in ours |
| hits against the tooltip | 15 same, with a key held or pressed; 12 same; 3 same, line by line; 3 same, with every max used; 2 not explained; 1 within the tooltip's max, over all its pieces |
| the time rule against the lengths stored in the class's file | 4212 of 4216 directly, 4 more when counted in steps of 1/100 s; 40 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 5534 of 141038: kind 21 4031, word 216 1501, word 246 2 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 101 | Bow Skill X | damage only in ours | | replaced here by 2853 Absolute: Bow Skill |
| 309 | Dagger of Protection III | damage only in ours | | replaced here by 2867 Absolute: Dagger of Protection |
| 318 | Razor Wind V | damage only in ours | | replaced here by 4193 Prime: Razor Wind IV |
| 324 | Pinpoint III | damage only in ours | | replaced here by 2868 Absolute: Pinpoint |
| 1088 | Dash Kick III | damage only in ours | | replaced here by 2854 Absolute: Dash Kick |
| 1093 | Charging Wind IV | damage only in ours | | replaced here by 4186 Prime: Charging Wind III |
| 1098 | Will of the Wind V | damage only in ours | | replaced here by 2857 Absolute: Will of the Wind |
| 1100 | Tearing Arrow III | damage only in ours | | replaced here by 4196 Prime: Tearing Arrow IV |
| 1105 | Penetrating Wind IV | damage only in ours | | replaced here by 4199 Prime: Penetrating Wind IV |
| 1126 | Blasting Gust III | damage only in ours | | replaced here by 4187 Prime: Blasting Gust III |
| 1251 | Round Kick IV | damage only in ours | | replaced here by 2864 Absolute: Round Kick |
| 1253 | Evasive Shot III | damage only in ours | | replaced here by 2860 Absolute: Evasive Shot |
| 1255 | Crescent Kick IV | damage only in ours | | replaced here by 2861 Absolute: Crescent Kick |
| 1257 | Evasive Explosion Shot III | damage only in ours | | replaced here by 4118 Prime: Evasive Explosion Shot |
| 1367 | Descending Current V | damage only in ours | | replaced here by 4190 Prime: Descending Current III |
| 1448 | Ultimate: Blasting Gust | damage only in ours | | replaced here by 4188 Prime: Ultimate: Blasting Gust |
| 2855 | Absolute: Charging Wind | damage only in ours | | replaced here by 4186 Prime: Charging Wind III |
| 2856 | Absolute: Extreme Charging Wind | damage only in ours | | replaced here by 4117 Prime: Extreme Charging Wind |
| 2858 | Absolute: Tearing Arrow | damage only in ours | | replaced here by 4196 Prime: Tearing Arrow IV |
| 2859 | Absolute: Penetrating Wind | damage only in ours | | replaced here by 4199 Prime: Penetrating Wind IV |
| 2862 | Absolute: Razor Wind | damage only in ours | | replaced here by 4193 Prime: Razor Wind IV |
| 2863 | Absolute: Evasive Explosion Shot | damage only in ours | | replaced here by 4118 Prime: Evasive Explosion Shot |
| 2865 | Absolute: Blasting Gust | damage only in ours | | replaced here by 4187 Prime: Blasting Gust III |
| 2866 | Absolute: Descending Current | damage only in ours | | replaced here by 4190 Prime: Descending Current III |
| 4107 | Succession: Feathers of Lemoria | damage only in ours | | in no skill window of the game, and no key starts it; 74 attacks of other skills' pieces have its number |
| 1871 | Kamasylven Sword Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 1872 | Spirit's Shackles | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 375 | Ultimate: Charging Wind | hits | tooltip 395% x1, 813% x2; found 395%: 20; 813%: 2 | **unexplained** |
| 4117 | Prime: Extreme Charging Wind | hits | tooltip 1238% x1, 1504% x3; found 1238%: 22; 1504%: 3 | **unexplained** |

Left out of the table: 16 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `rage points(4,10000,0)` 44; `endurance(0,2,0)` 40; `not learned(1895)` 39; `hit connected` 5.

4107 Succession: Feathers of Lemoria (953% x2) adds attacks to: Prime: Ultimate: Blasting Gust, Prime: Razor Wind IV, Prime: Tearing Arrow IV, Prime: Penetrating Wind IV.

## Notes

- Ultimate: Charging Wind and Prime: Extreme Charging Wind fire 20 and 22 arrows for 1 hit, 10 or 11 at most. How many can reach one enemy is not found in the files, so their number of hits is `unverified`.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 321 | Evasive Landing Shot III | 5 | 2436% x2 | same | 96 |
| 375 | Ultimate: Charging Wind | 5 | 395% x1, 813% x2 | not explained | 114 |
| 1101 | Ultimate: Tearing Arrow | 0 | 372% x1, 855% x1, 1637% x1 | same, line by line | 212, 198 |
| 1102 | Extreme: Charging Wind | 4 | 562% x1, 1000% x3 | within the tooltip's max, over all its pieces | 114 |
| 1112 | Ultimate: Razor Wind | 10 | 1512% x1 | same, with a key held or pressed | 56 |
| 1390 | Moving Shot III | 0 | 1072% x1 | same | 40 |
| 1871 | Kamasylven Sword Training V | 0 | 871% x1, 871% x1, 871% x1, 871% x1, 871% x1, 871% x1 | same, with a key held or pressed | 127, 247 |
| 1872 | Spirit's Shackles | 15 | 1024% x2 | same, with a key held or pressed | 29 |
| 1895 | Binding Arrow | 7 | 6413% x2, 2584% x2 | same, line by line | 201, 165 |
| 2737 | Squall Shot | 8 | 8346% x2 | same, with every max used | 96 |
| 2738 | Tearing Shot | 8 | 4719% x2 | same | 71 |
| 2819 | Fury Arrow | 10 | 2961% x1 | same, with a key held or pressed | 106 |
| 2820 | Roaring Arrow | 10 | 6248% x2 | same | 169 |
| 2853 | Absolute: Bow Skill | 0 | 1854% x1, 1854% x2, 5562% x2, 150% x2 | same, with a key held or pressed | 55 |
| 2854 | Absolute: Dash Kick | 0 | 1061% x1, 1061% x1 | same, with a key held or pressed | 91 |
| 2857 | Absolute: Will of the Wind | 8 | 4235% x2 | same | 71 |
| 2860 | Absolute: Evasive Shot | 0 | 1755% x1 | same | 74, 118, 74, 83 |
| 2861 | Absolute: Crescent Kick | 0 | 908% x2, 1176% x1 | same, with a key held or pressed | 88, 77 |
| 2864 | Absolute: Round Kick | 0 | 1205% x2, 1205% x1 | same, with a key held or pressed | 83, 84 |
| 2867 | Absolute: Dagger of Protection | 0 | 757% x1, 757% x2, 757% x1, 2180% x1 | same, with a key held or pressed | 97, 79, 100 |
| 2868 | Absolute: Pinpoint | 0 | 1440% x1 | same | 64 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 443 |
| 4060 | Wind Explosion Shot | 20 | 3306% x2, 2067% x1 | same, with every max used | 106, 69 |
| 4061 | Will of Descending Wind | 15 | 3155% x2 | same, with a key held or pressed | 140 |
| 4117 | Prime: Extreme Charging Wind | 3 | 1238% x1, 1504% x3 | not explained | 113 |
| 4118 | Prime: Evasive Explosion Shot | 7 | 1836% x2, 1836% x2, 1469% x2 | same, with a key held or pressed | 90, 136, 97, 88, 108 |
| 4186 | Prime: Charging Wind III | 5 | 3076% x2, 13864% x2 | same, line by line | 128 |
| 4187 | Prime: Blasting Gust III | 7 | 3195% x2 | same | 88, 61, 46 |
| 4188 | Prime: Ultimate: Blasting Gust | 8 | 4425% x1, 6014% x2 | same, with a key held or pressed | 64, 45 |
| 4190 | Prime: Descending Current III | 9 | 4018% x2 | same, with a key held or pressed | 143 |
| 4193 | Prime: Razor Wind IV | 7 | 5211% x1 | same, with a key held or pressed | 56 |
| 4196 | Prime: Tearing Arrow IV | 7 | 5247% x1 | same, with a key held or pressed | 116, 91 |
| 4199 | Prime: Penetrating Wind IV | 7 | 7161% x2 | same | 77, 77, 100, 77 |
| 4235 | Prime: Nature's Tremble | 7 | 6770% x2 | same | 206, 190 |
| 4236 | Prime: Regeneration | 7 | 8127% x2 | same | 191 |
| 6134 | Elvia: Distorted Commune | 15 | 3715% x1 | same, with every max used | 179 |
