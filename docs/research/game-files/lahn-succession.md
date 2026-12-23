# Lahn Succession from the game's files

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`lahn-succession.json`](lahn-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 55 |
| with damage | 36 |
| hits explained | 36 |
| hits not explained | 0 |
| with ways into other skills | 36 |
| starts | 55 |
| pairs "start of A into B" with a way in | 1390 |
| of them only with a condition that could not be judged | 103 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 241 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../lahn-succession/skill-tooltips.json) (S04, 2026-12-22) | 94 of 94 |
| cooldowns | 94 of 94 |
| tooltip lines | 679 the same; 1 only in the game, 1 only in ours |
| key lines | 227 the same; 0 only in the game, 0 only in ours |
| skills with damage | 35 in both; 1 only here, 35 only in ours |
| hits against the tooltip | 21 same; 8 same, with a key held or pressed; 3 each tooltip line alone; 3 same, with every max used; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 4317 of 4322 directly, 4 more when counted in steps of 1/100 s; 63 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 43008 of 170944: kind 21 42681, word 216 314, word 75 13 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 2959 | Salp'uri Purge | damage only in ours | | replaced here by 4914 Prime: Salp'uri Purge |
| 2976 | Pendulum Kick III | damage only in ours | | replaced here by 4913 Prime: Pendulum Kick IV |
| 2981 | Crescent Barrage V | damage only in ours | | replaced here by 4898 Prime: Crescent Barrage III |
| 2986 | Blooming Nether Flower VI | damage only in ours | | replaced here by 4909 Prime: Blooming Nether Flower IV |
| 2991 | Cymbidium III | damage only in ours | | replaced here by 4905 Prime: Cymbidium IV |
| 3006 | Furious Chase III | damage only in ours | | replaced here by 4916 Prime: Furious Chase |
| 3010 | Blade Dance V | damage only in ours | | replaced here by 4917 Prime: Blade Dance |
| 3016 | Pendulum Cleaver V | damage only in ours | | replaced here by 4895 Prime: Pendulum Cleaver III |
| 3149 | Spring Breeze III | damage only in ours | | replaced here by 4901 Prime: Spring Breeze III |
| 3266 | Crimson Glaives Training V | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 3296 | Bridled Despair IV | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 3300 | Absolute: Moon Slash | damage only in ours | | replaced here by 3224 Moon Slash IV |
| 3302 | Absolute: Pendulum Kick II | damage only in ours | | replaced here by 4913 Prime: Pendulum Kick IV |
| 3303 | Absolute: Crescent Barrage | damage only in ours | | replaced here by 4898 Prime: Crescent Barrage III |
| 3304 | Absolute: Soul Ascent | damage only in ours | | replaced here by 2994 Soul Ascent IV |
| 3305 | Absolute: Blooming Nether Flower | damage only in ours | | replaced here by 4909 Prime: Blooming Nether Flower IV |
| 3306 | Absolute: Berated Ghost | damage only in ours | | replaced here by 2989 Berated Ghost IV |
| 3307 | Absolute: Cymbidium | damage only in ours | | replaced here by 4905 Prime: Cymbidium IV |
| 3308 | Absolute: Three Point Stipple | damage only in ours | | replaced here by 2995 Three Point Stipple II |
| 3309 | Absolute: Deadly Restraint | damage only in ours | | replaced here by 2997 Deadly Restraint III |
| 3310 | Absolute: Coax | damage only in ours | | replaced here by 2958 Coax |
| 3311 | Absolute: Salp'uri Purge | damage only in ours | | replaced here by 4914 Prime: Salp'uri Purge |
| 3312 | Absolute: Fragrant Stigma | damage only in ours | | replaced here by 3002 Fragrant Stigma IV |
| 3313 | Absolute: Furious Chase | damage only in ours | | replaced here by 4916 Prime: Furious Chase |
| 3314 | Absolute: Blade Dance | damage only in ours | | replaced here by 4917 Prime: Blade Dance |
| 3315 | Absolute: Eye of the Phoenix | damage only in ours | | replaced here by 3012 Eye of the Phoenix III |
| 3316 | Absolute: Pendulum Cleaver | damage only in ours | | replaced here by 4895 Prime: Pendulum Cleaver III |
| 3317 | Absolute: Dismemberment | damage only in ours | | replaced here by 3019 Dismemberment IV |
| 3318 | Absolute: Catasetum | damage only in ours | | replaced here by 3021 Catasetum III |
| 3319 | Absolute: Wind Orchid | damage only in ours | | replaced here by 3024 Wind Orchid IV |
| 3320 | Absolute: Sacred Dance | damage only in ours | | an Absolute skill, which the data leaves out of Succession; it has the version before, 3026 Flow: Sacred Dance III |
| 3321 | Absolute: Spring Breeze | damage only in ours | | replaced here by 4901 Prime: Spring Breeze III |
| 3322 | Absolute: Ethereal Dance | damage only in ours | | replaced here by 3152 Ethereal Dance |
| 3323 | Absolute: Moondance | damage only in ours | | replaced here by 2947 Moondance X |
| 4928 | Succession: Flow: Pendulum Kick | damage only in ours | | replaced here by 2977 Flow: Pendulum Kick II |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| | 1 pieces | time rule | largest: 0.8 of 30 per second | of the party skill or a film: no skill with damage uses them |

Left out of the table: 1 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 52; `not learned(7154)` 51.

Leaps, taken to land on level ground: 3002 Fragrant Stigma IV, 3004 Morning Dew III, 3152 Ethereal Dance, 3326 Cymbidium Trail, 4901 Prime: Spring Breeze III.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 2947 | Moondance X | 0 | 1214% x2, 1214% x2, 1214% x3, 1214% x1, 1214% x1, 1214% x1, 1214% x1 | each tooltip line alone | 257 |
| 2958 | Coax | 10 | 918% x2 | same | 148 |
| 2965 | Blade of Blood | 10 | 891% x2 | same | 364 |
| 2977 | Flow: Pendulum Kick II | 0 | 1310% x2 | same | 274 |
| 2989 | Berated Ghost IV | 0 | 543% x2 | same | 299, 209 |
| 2994 | Soul Ascent IV | 5 | 601% x1, 1202% x2 | same, with every max used | 227 |
| 2995 | Three Point Stipple II | 6 | 543% x2, 1086% x2 | same | 166 |
| 2997 | Deadly Restraint III | 10 | 583% x2, 875% x2 | same | 253 |
| 3002 | Fragrant Stigma IV | 7 | 728% x2 | same | 302, 302 |
| 3004 | Morning Dew III | 7 | 1379% x2 | same | 170 |
| 3012 | Eye of the Phoenix III | 2 | 1108% x2 | same | 260, 250 |
| 3019 | Dismemberment IV | 5 | 906% x2 | same | 240 |
| 3021 | Catasetum III | 7 | 561% x2 | same, with a key held or pressed | 209, 209 |
| 3024 | Wind Orchid IV | 5.5 | 678% x1, 1356% x1 | same | 406, 359, 370, 358 |
| 3026 | Flow: Sacred Dance III | 8 | 975% x1, 488% x2, 975% x3 | same | 458, 310 |
| 3152 | Ethereal Dance | 10 | 626% x2 | same | 308 |
| 3224 | Moon Slash IV | 0 | 1438% x2, 1438% x2, 1438% x3, 1605% x1, 1605% x1, 1605% x2 | each tooltip line alone | 194, 323, 184 |
| 3324 | Phoenix Chase | 10 | 2859% x2, 2859% x2 | same | 222 |
| 3325 | Eyes of Blood | 10 | 2748% x2, 2748% x2 | same | 222 |
| 3326 | Cymbidium Trail | 13 | 1133% x2, 1133% x2, 1133% x2 | same | 305 |
| 3327 | White Heron | 13 | 1535% x2, 1535% x2, 1535% x2 | same | 197 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 562 |
| 4032 | Sacred Dance of Souls | 17 | 1842% x2, 3108% x2 | same | 279 |
| 4033 | Blade of Souls | 17 | 1744% x1, 3108% x2 | same, with a key held or pressed | 375 |
| 4895 | Prime: Pendulum Cleaver III | 5 | 2044% x1, 2044% x1, 2044% x1 | within the tooltip's max | 247, 157 |
| 4898 | Prime: Crescent Barrage III | 6 | 4370% x2, 5098% x3 | same, with a key held or pressed | 275, 233 |
| 4901 | Prime: Spring Breeze III | 6 | 2818% x2, 2818% x1, 2818% x2 | each tooltip line alone | 326, 139 |
| 4905 | Prime: Cymbidium IV | 5 | 4578% x2, 4578% x2, 6409% x2 | same, with a key held or pressed | 191, 173, 175 |
| 4909 | Prime: Blooming Nether Flower IV | 7 | 4419% x1, 5535% x1 | same, with a key held or pressed | 78 |
| 4913 | Prime: Pendulum Kick IV | 4 | 4006% x2, 4006% x2, 4006% x3 | same, with a key held or pressed | 219, 243, 210 |
| 4914 | Prime: Salp'uri Purge | 16 | 4158% x3 | same | 337 |
| 4916 | Prime: Furious Chase | 7 | 1002% x2, 2505% x2 | same, with a key held or pressed | 268 |
| 4917 | Prime: Blade Dance | 5 | 3840% x2, 4480% x3 | same, with every max used | 225 |
| 4919 | Prime: Bleeding Hearts | 7 | 3664% x3, 2290% x3 | same | 188 |
| 6125 | Elvia: Hastened Expiration | 15 | 3020% x2, 3020% x2 | same, with every max used | 319 |
| 7154 | Fatal Attraction | 10 | 2756% x1, 4479% x1 | same, with a key held or pressed | 245, 233, 173 |
