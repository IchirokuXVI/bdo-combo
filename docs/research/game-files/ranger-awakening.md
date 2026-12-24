# Ranger Awakening from the game's files

Checked: 2026-12-24. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`ranger-awakening.json`](ranger-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 68 |
| with damage | 45 |
| hits explained | 43 |
| hits not explained | 2 |
| with ways into other skills | 45 |
| starts | 78 |
| pairs "start of A into B" with a way in | 1497 |
| of them only with a condition that could not be judged | 148 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 220 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../ranger-awakening/skill-tooltips.json) (S04, 2026-12-22) | 85 of 85 |
| cooldowns | 85 of 85 |
| tooltip lines | 605 the same; 15 only in the game, 15 only in ours |
| key lines | 213 the same; 0 only in the game, 0 only in ours |
| skills with damage | 44 in both; 1 only here, 18 only in ours |
| hits against the tooltip | 21 same; 12 same, with a key held or pressed; 4 same, line by line; 4 same, with every max used; 2 not explained; 1 same, line by line, over all its pieces; 1 within the tooltip's max, over all its pieces |
| the time rule against the lengths stored in the class's file | 4212 of 4216 directly, 4 more when counted in steps of 1/100 s; 40 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 5534 of 141038: kind 21 4031, word 216 1501, word 246 2 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 101 | Bow Skill X | damage only in ours | | replaced here by 2853 Absolute: Bow Skill |
| 309 | Dagger of Protection III | damage only in ours | | replaced here by 2867 Absolute: Dagger of Protection |
| 318 | Razor Wind V | damage only in ours | | replaced here by 2862 Absolute: Razor Wind |
| 324 | Pinpoint III | damage only in ours | | replaced here by 2868 Absolute: Pinpoint |
| 1088 | Dash Kick III | damage only in ours | | replaced here by 2854 Absolute: Dash Kick |
| 1093 | Charging Wind IV | damage only in ours | | replaced here by 2855 Absolute: Charging Wind |
| 1098 | Will of the Wind V | damage only in ours | | replaced here by 2857 Absolute: Will of the Wind |
| 1100 | Tearing Arrow III | damage only in ours | | replaced here by 2858 Absolute: Tearing Arrow |
| 1101 | Ultimate: Tearing Arrow | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 1102 | Extreme: Charging Wind | damage only in ours | | no way in the class's file starts it; 94 attacks of other skills' pieces have its number |
| 1105 | Penetrating Wind IV | damage only in ours | | replaced here by 2859 Absolute: Penetrating Wind |
| 1112 | Ultimate: Razor Wind | damage only in ours | | no way in the class's file starts it; 6 attacks of other skills' pieces have its number |
| 1126 | Blasting Gust III | damage only in ours | | replaced here by 2865 Absolute: Blasting Gust |
| 1251 | Round Kick IV | damage only in ours | | replaced here by 2864 Absolute: Round Kick |
| 1253 | Evasive Shot III | damage only in ours | | replaced here by 2860 Absolute: Evasive Shot |
| 1255 | Crescent Kick IV | damage only in ours | | replaced here by 2861 Absolute: Crescent Kick |
| 1257 | Evasive Explosion Shot III | damage only in ours | | replaced here by 2863 Absolute: Evasive Explosion Shot |
| 1367 | Descending Current V | damage only in ours | | replaced here by 2866 Absolute: Descending Current |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 375 | Ultimate: Charging Wind | hits | tooltip 395% x1, 813% x2; found 395%: 20; 813%: 2 | **unexplained** |
| 2866 | Absolute: Descending Current | hits | tooltip 2360% x2, 2360% x1; found 2360%: 19 | **unexplained** |

Left out of the table: 15 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `rage points(4,10000,0)` 66; `endurance(0,2,0)` 39; `not learned(1895)` 38; `hit connected` 5.

## Left out

43 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 18: replaced by a later version, or the form or a stronger version of a skill
- 15: Succession only
- 9: nothing starts it: a passive or not in use
- 1: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3527 Black Spirit: Waltz of Wind, 3531 Black Spirit: Elven Rage, 3532 Black Spirit: Regeneration.

Attacks in the class's file whose number is no skill above: 10124 Charge (15).

## Notes

- Ultimate: Charging Wind fires 20 arrows for 1 hit, 10 at most, and Absolute: Descending Current 19 for 3. How many can reach one enemy is not found in the files, so their number of hits is `unverified`.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 321 | Evasive Landing Shot III | 5 | 2436% x2 | same | 96 |
| 375 | Ultimate: Charging Wind | 5 | 395% x1, 813% x2 | not explained | 114 |
| 1390 | Moving Shot III | 0 | 1072% x1 | same | 40 |
| 1448 | Ultimate: Blasting Gust | 0 | 515% x1, 1123% x1 | same, line by line | 45 |
| 1860 | Wailing Wind IV | 7 | 6100% x2 | same | 149, 130, 128, 151 |
| 1861 | Flow: Tempest | 7 | 6824% x4 | same | 170 |
| 1871 | Kamasylven Sword Training V | 0 | 871% x1, 871% x1, 871% x1, 871% x1, 871% x1, 871% x1 | same, with a key held or pressed | 127, 247 |
| 1872 | Spirit's Shackles | 15 | 1024% x2 | same, with a key held or pressed | 29 |
| 1878 | Cold Blade IV | 5 | 3315% x2 | same, with a key held or pressed | 107, 147 |
| 1882 | Elven Rage IV | 7 | 5382% x3 | same | 96 |
| 1885 | Breezy Blade III | 4 | 3248% x2 | same | 172 |
| 1888 | Waltz of Wind III | 5 | 4519% x2 | same | 174, 161, 163 |
| 1889 | Vine Knot | 6 | 3138% x1, 3138% x1 | same | 212, 200 |
| 1892 | Nature's Tremble III | 7 | 9675% x2 | same | 182, 163 |
| 1893 | Flow: Rushing Wind | 3 | 5447% x2 | same | 165 |
| 1895 | Binding Arrow | 7 | 6413% x2, 2584% x2 | same, line by line | 201, 165 |
| 1896 | Flow: Disillusion | 0 | 9844% x2 | same | 94 |
| 1897 | Regeneration | 7 | 10612% x2, 3092% x2 | same, line by line | 173 |
| 2737 | Squall Shot | 8 | 8346% x2 | same, with every max used | 96 |
| 2738 | Tearing Shot | 8 | 4719% x2 | same | 71 |
| 2819 | Fury Arrow | 10 | 2961% x1 | same, with a key held or pressed | 106 |
| 2820 | Roaring Arrow | 10 | 6248% x2 | same | 169 |
| 2853 | Absolute: Bow Skill | 0 | 1854% x1, 1854% x2, 5562% x2, 150% x2 | same, with a key held or pressed | 55 |
| 2854 | Absolute: Dash Kick | 0 | 1061% x1, 1061% x1 | same, with a key held or pressed | 91 |
| 2855 | Absolute: Charging Wind | 6 | 721% x2, 831% x2, 1259% x2, 2572% x2 | same, line by line, over all its pieces | 105 |
| 2856 | Absolute: Extreme Charging Wind | 3 | 844% x1, 1524% x3 | within the tooltip's max, over all its pieces | 114 |
| 2857 | Absolute: Will of the Wind | 8 | 4235% x2 | same | 71 |
| 2858 | Absolute: Tearing Arrow | 0 | 688% x1, 1170% x1, 2064% x1 | same, line by line | 212, 198 |
| 2859 | Absolute: Penetrating Wind | 6 | 2776% x2 | same | 77, 77, 100, 77 |
| 2860 | Absolute: Evasive Shot | 0 | 1755% x1 | same | 74, 118, 74, 83 |
| 2861 | Absolute: Crescent Kick | 0 | 908% x2, 1176% x1 | same, with a key held or pressed | 88, 77 |
| 2862 | Absolute: Razor Wind | 10 | 2096% x1 | same, with a key held or pressed | 56 |
| 2863 | Absolute: Evasive Explosion Shot | 9 | 1245% x2, 996% x2 | same, with a key held or pressed | 90, 97, 136, 97, 91, 108, 94 |
| 2864 | Absolute: Round Kick | 0 | 1205% x2, 1205% x1 | same, with a key held or pressed | 83, 84 |
| 2865 | Absolute: Blasting Gust | 7 | 907% x2 | same | 88, 44, 74, 92, 46 |
| 2866 | Absolute: Descending Current | 7 | 2360% x2, 2360% x1 | not explained | 140 |
| 2867 | Absolute: Dagger of Protection | 0 | 757% x1, 757% x2, 757% x1, 2180% x1 | same, with a key held or pressed | 97, 79, 100 |
| 2868 | Absolute: Pinpoint | 0 | 1440% x1 | same | 64 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 443 |
| 4060 | Wind Explosion Shot | 20 | 3306% x2, 2067% x1 | same, with every max used | 106, 69 |
| 4061 | Will of Descending Wind | 15 | 3155% x2 | same, with a key held or pressed | 140 |
| 6134 | Elvia: Distorted Commune | 15 | 3715% x1 | same, with every max used | 179 |
| 6451 | Wind Blade | 7 | 7710% x1 | same, with every max used | 166, 143 |
| 6757 | Spirit's Haven | 8 | 5022% x2 | same | 265 |
| 6758 | Guardian Wind | 8 | 5292% x2 | same | 179 |
