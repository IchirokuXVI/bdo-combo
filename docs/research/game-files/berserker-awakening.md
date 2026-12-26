# Berserker Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`berserker-awakening.json`](berserker-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 64 |
| with damage | 52 |
| hits explained | 51 |
| hits not explained | 1 |
| with ways into other skills | 50 |
| starts | 88 |
| pairs "start of A into B" with a way in | 2287 |
| of them only with a condition that could not be judged | 42 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 223 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../berserker-awakening/skill-tooltips.json) (S04, 2026-12-22) | 87 of 87 |
| cooldowns | 87 of 87 |
| tooltip lines | 700 the same; 0 only in the game, 1 only in ours |
| key lines | 228 the same; 0 only in the game, 0 only in ours |
| skills with damage | 45 in both; 1 only here, 21 only in ours |
| hits against the tooltip | 27 same; 16 same, with a key held or pressed; 2 same, line by line, over all its pieces; 2 same, with every max used; 1 within the tooltip's max; 1 each tooltip line alone; 1 same, line by line; 1 within the tooltip's max, on one enemy; 1 not explained |
| the time rule against the lengths stored in the class's file | 4186 of 4192 directly, 4 more when counted in steps of 1/100 s; 70 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 362 of 143029: word 216 256, word 11 101, kind 21 5 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 1391 | (Not in Use) Flow: Boulder Crash | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 107 | Elastic Force X | damage only in ours | | replaced here by 2899 Absolute: Elastic Force |
| 243 | Ultimate: Elastic Force | damage only in ours | | no way in the class's file starts it; 131 attacks of other skills' pieces have its number |
| 292 | Rock Smash III | damage only in ours | | replaced here by 2901 Absolute: Rock Smash |
| 295 | Extreme: Beastly Wind Slash | damage only in ours | | no way in the class's file starts it; 11 attacks of other skills' pieces have its number |
| 296 | Ultimate: Fierce Strike | damage only in ours | | no way in the class's file starts it; 39 attacks of other skills' pieces have its number |
| 300 | Weakling Hunt IV | damage only in ours | | replaced here by 2902 Absolute: Weakling Hunt |
| 302 | Corpse Storm II | damage only in ours | | replaced here by 2903 Absolute: Corpse Storm |
| 317 | Beastly Wind Slash IV | damage only in ours | | replaced here by 2904 Absolute: Beastly Wind Slash |
| 1150 | Fearsome Tyrant III | damage only in ours | | replaced here by 2889 Absolute: Fearsome Tyrant |
| 1152 | Storming Beast III | damage only in ours | | replaced here by 2890 Absolute: Storming Beast |
| 1155 | Smack Down IV | damage only in ours | | replaced here by 2891 Absolute: Smack Down |
| 1158 | Undertaker III | damage only in ours | | replaced here by 2892 Absolute: Undertaker |
| 1161 | Tackling Rock III | damage only in ours | | replaced here by 2894 Absolute: Tackling Rock |
| 1166 | Fierce Strike V | damage only in ours | | replaced here by 2895 Absolute: Fierce Strike |
| 1171 | Frenzied Destroyer VI | damage only in ours | | replaced here by 2896 Absolute: Frenzied Destroyer |
| 1174 | Predatory Hunt IV | damage only in ours | | replaced here by 2897 Absolute: Predatory Hunt |
| 1179 | Raging Thunder VI | damage only in ours | | replaced here by 2898 Absolute: Raging Thunder |
| 1292 | Headbutt IV | damage only in ours | | replaced here by 2893 Absolute: Headbutt |
| 1421 | Wrath of Beast III | damage only in ours | | replaced here by 2905 Absolute: Wrath of Beast |
| 1424 | Ire of Beast III | damage only in ours | | replaced here by 2906 Absolute: Ire of Beast |
| 1427 | Beast Roar III | damage only in ours | | replaced here by 2907 Absolute: Beast Roar |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 2901 | Absolute: Rock Smash | hits | tooltip 1751% x2, 560% x1; found 1751%: 1, 2, 5, 7; 560%: none | **unexplained** |
| | 2 pieces | time rule | largest: 2.4 of 30 per second | of the party skill or a film: no skill with damage uses them |

Conditions that could not be judged, by the pairs that need them: `not learned(1392)` 41; `word11?` 1.

Leaps, taken to land on level ground: 2897 Absolute: Predatory Hunt, 6465 Giant Leap.

## Left out

48 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 21: replaced by a later version, or the form or a stronger version of a skill
- 16: Succession only
- 9: nothing starts it: a passive or not in use
- 2: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3555 Black Spirit: Giant Leap, 5445 Black Spirit: Prime: Fearsome Tyrant I, 5446 Black Spirit: Prime: Fearsome Tyrant II, 5447 Black Spirit: Prime: Fearsome Tyrant III.

## Notes

- Flow: Scatter Shot fires 15 pieces of shrapnel at once for the tooltip's 1 hit, 3 at most. The count for one enemy leaves out the attacks marked `extra` (effects.md, "How many attacks reach one enemy"): 3. Not tried in the game.
- Absolute: Rock Smash: no attack in the class's file has the second damage line (560%, the dash). The dash has 5 attacks, with the first line.
- Absolute: Raging Thunder repeats up to 20 rounds; no way out of it into another skill with damage is found.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 121 | Quaking Fury | 8 | 7533% x2 | same | 207 |
| 215 | Lava Piercer III | 7 | 139% x1 | within the tooltip's max | 117, 110 |
| 368 | Flow: Windstorm | 6 | 3058% x2 | same | 137 |
| 389 | Ultimate: Frenzied Destroyer | 6 | 2143% x2, 2759% x2 | same, with a key held or pressed | 183 |
| 1294 | Shake Off IV | 3 | 654% x1 | same | 75, 59, 69 |
| 1392 | Time to Rock | 10 | 8136% x2 | same | 187, 172 |
| 1822 | Buster Training V | 0 | 962% x1, 962% x1 | each tooltip line alone | 102, 96 |
| 1826 | Blasting IV | 4 | 1884% x2, 3768% x2 | same, with a key held or pressed | 143, 96 |
| 1829 | Ground Lifting III | 8 | 1941% x2, 2912% x2 | same | 133, 112, 115 |
| 1833 | Devastation IV | 10 | 7243% x2 | same, with a key held or pressed | 243 |
| 1836 | Seismic Blast III | 6 | 7347% x2 | same | 140, 94, 94 |
| 1840 | Titan Blow IV | 6 | 4304% x2, 6733% x2 | same, with a key held or pressed | 164, 212, 179, 179 |
| 1843 | Flame Buster III | 6 | 4069% x1 | same | 409, 347, 204 |
| 1844 | Titan Syndrome | 180 | 125% x1 | same | 351 |
| 1845 | Titan Step | 5 | 1285% x2, 1713% x2 | same, line by line | 133, 211 |
| 1846 | Flow: Slugfest | 6 | 2668% x9, 3603% x2 | same, line by line, over all its pieces | 74 |
| 1847 | Rooting | 35 | 1843% x2 | same, with a key held or pressed | 45 |
| 1848 | Flame Pummel | 6 | 3449% x1, 6898% x1, 6898% x2 | same | 370, 365, 337 |
| 1849 | Flow: Earth Dividing | 10 | 6256% x3 | same | 197 |
| 1850 | Flow: Scatter Shot | 6 | 7400% x2, 3510% x1 | within the tooltip's max, on one enemy | 242, 203, 203 |
| 1851 | Flow: Ancient Wave | 7 | 9784% x3 | same, with a key held or pressed | 146 |
| 1852 | Flow: Shooting Mobility | 5 | 4069% x2 | same | 164 |
| 1853 | Flow: Split Shot | 6 | 4695% x2 | same | 66, 78 |
| 1854 | Flow: Ancient Power | 6 | 6103.5% x2 | same | 334 |
| 2739 | Feral Rage | 22 | 771% x1, 2756% x2, 771% x2 | same, with a key held or pressed | 56 |
| 2740 | Feral Stampede | 8 | 5041% x3 | same | 84 |
| 2807 | Wailing Beast | 15 | 3842% x4, 6667% x2 | same | 290 |
| 2808 | Axe of Destruction | 10 | 5993% x2 | same, with every max used | 104 |
| 2889 | Absolute: Fearsome Tyrant | 45 | 1823% x5 | same | 225, 112 |
| 2890 | Absolute: Storming Beast | 0 | 2193% x1, 1424% x1 | same, with a key held or pressed | 80, 52, 56, 106 |
| 2891 | Absolute: Smack Down | 15 | 341% x1 | same, with a key held or pressed | 88 |
| 2892 | Absolute: Undertaker | 0 | 1878% x1 | same | 158 |
| 2893 | Absolute: Headbutt | 0 | 2252% x2, 4505% x1 | same | 86, 73 |
| 2894 | Absolute: Tackling Rock | 4 | 1756% x1 | same, with a key held or pressed | 69, 46 |
| 2895 | Absolute: Fierce Strike | 0 | 3258% x1, 2118% x2 | same, with a key held or pressed | 63, 64, 142 |
| 2896 | Absolute: Frenzied Destroyer | 0 | 986% x1, 2070% x2 | same, with a key held or pressed | 32, 32 |
| 2897 | Absolute: Predatory Hunt | 20 | 4481% x1, 4481% x2 | same, with a key held or pressed | 130, 101 |
| 2898 | Absolute: Raging Thunder | 14 | 1571% x1, 1571% x2 | same | 56, 36 |
| 2899 | Absolute: Elastic Force | 0 | 1373% x1, 1373% x1, 1373% x1, 2745% x1 | same, with a key held or pressed | 59, 56 |
| 2900 | Falling Rock IV | 0 | 4481% x2 | same | 122 |
| 2901 | Absolute: Rock Smash | 25 | 1751% x2, 560% x1 | not explained | 100 |
| 2902 | Absolute: Weakling Hunt | 5 | 2628% x2 | same | 113 |
| 2903 | Absolute: Corpse Storm | 20 | 2103% x1, 2103% x1, 1607% x2 | same | 215 |
| 2904 | Absolute: Beastly Wind Slash | 0 | 3058% x1, 3058% x2 | same | 161 |
| 2905 | Absolute: Wrath of Beast | 45 | 809% x4, 4493% x2 | same | 367 |
| 2906 | Absolute: Ire of Beast | 45 | 7533% x2 | same | 212 |
| 2907 | Absolute: Beast Roar | 45 | 2822% x1 | same | 125, 283 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 461 |
| 4056 | Frenzied Tyrant | 12 | 4072% x2, 7450% x2 | same, with a key held or pressed | 334 |
| 4057 | Frenzied Winds | 8 | 3199% x2, 3199% x2 | same, with a key held or pressed | 177 |
| 6130 | Elvia: Frenzied Delivery | 15 | 3742% x1, 3742% x3 | same, with every max used | 188 |
| 6465 | Giant Leap | 8 | 1400% x1, 1400% x2, 1400% x2 | same, line by line, over all its pieces | 318, 280, 312 |
