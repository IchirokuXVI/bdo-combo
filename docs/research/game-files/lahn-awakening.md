# Lahn Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`lahn-awakening.json`](lahn-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 69 |
| with damage | 51 |
| hits explained | 51 |
| hits not explained | 0 |
| with ways into other skills | 51 |
| starts | 85 |
| pairs "start of A into B" with a way in | 2111 |
| of them only with a condition that could not be judged | 105 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 241 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../lahn-awakening/skill-tooltips.json) (S04, 2026-12-22) | 96 of 96 |
| cooldowns | 96 of 96 |
| tooltip lines | 684 the same; 1 only in the game, 1 only in ours |
| key lines | 233 the same; 0 only in the game, 0 only in ours |
| skills with damage | 47 in both; 2 only here, 25 only in ours |
| hits against the tooltip | 33 same; 11 same, with a key held or pressed; 4 same, with every max used; 3 each tooltip line alone |
| the time rule against the lengths stored in the class's file | 4371 of 4376 directly, 4 more when counted in steps of 1/100 s; 63 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 43008 of 170944: kind 21 42681, word 216 314, word 75 13 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 2947 | Moondance X | damage only in ours | | replaced here by 3323 Absolute: Moondance |
| 2958 | Coax | damage only in ours | | replaced here by 3310 Absolute: Coax |
| 2959 | Salp'uri Purge | damage only in ours | | replaced here by 3311 Absolute: Salp'uri Purge |
| 2976 | Pendulum Kick III | damage only in ours | | replaced here by 3301 Absolute: Pendulum Kick |
| 2977 | Flow: Pendulum Kick II | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 2981 | Crescent Barrage V | damage only in ours | | replaced here by 3303 Absolute: Crescent Barrage |
| 2986 | Blooming Nether Flower VI | damage only in ours | | replaced here by 3305 Absolute: Blooming Nether Flower |
| 2989 | Berated Ghost IV | damage only in ours | | replaced here by 3306 Absolute: Berated Ghost |
| 2991 | Cymbidium III | damage only in ours | | replaced here by 3307 Absolute: Cymbidium |
| 2994 | Soul Ascent IV | damage only in ours | | replaced here by 3304 Absolute: Soul Ascent |
| 2995 | Three Point Stipple II | damage only in ours | | replaced here by 3308 Absolute: Three Point Stipple |
| 2997 | Deadly Restraint III | damage only in ours | | replaced here by 3309 Absolute: Deadly Restraint |
| 3002 | Fragrant Stigma IV | damage only in ours | | replaced here by 3312 Absolute: Fragrant Stigma |
| 3006 | Furious Chase III | damage only in ours | | replaced here by 3313 Absolute: Furious Chase |
| 3010 | Blade Dance V | damage only in ours | | replaced here by 3314 Absolute: Blade Dance |
| 3012 | Eye of the Phoenix III | damage only in ours | | replaced here by 3315 Absolute: Eye of the Phoenix |
| 3016 | Pendulum Cleaver V | damage only in ours | | replaced here by 3316 Absolute: Pendulum Cleaver |
| 3019 | Dismemberment IV | damage only in ours | | replaced here by 3317 Absolute: Dismemberment |
| 3021 | Catasetum III | damage only in ours | | replaced here by 3318 Absolute: Catasetum |
| 3024 | Wind Orchid IV | damage only in ours | | replaced here by 3319 Absolute: Wind Orchid |
| 3026 | Flow: Sacred Dance III | damage only in ours | | no way in the class's file starts it; 16 attacks of other skills' pieces have its number |
| 3149 | Spring Breeze III | damage only in ours | | replaced here by 3321 Absolute: Spring Breeze |
| 3152 | Ethereal Dance | damage only in ours | | replaced here by 3322 Absolute: Ethereal Dance |
| 3224 | Moon Slash IV | damage only in ours | | replaced here by 3300 Absolute: Moon Slash |
| 3266 | Crimson Glaives Training V | damage only in ours | | no way in the class's file starts it; 30 attacks of other skills' pieces have its number |
| 3301 | Absolute: Pendulum Kick | damage only here | | one of two skills of this name; ours has only 3302 |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| | 1 pieces | time rule | largest: 0.8 of 30 per second | of the party skill or a film: no skill with damage uses them |

Left out of the table: 1 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 53; `not learned(7154)` 52.

Leaps, taken to land on level ground: 3004 Morning Dew III, 3312 Absolute: Fragrant Stigma, 3321 Absolute: Spring Breeze, 3322 Absolute: Ethereal Dance, 3326 Cymbidium Trail.

## Left out

54 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 24: replaced by a later version, or the form or a stronger version of a skill
- 15: Succession only
- 9: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 4927 Black Spirit: Prime: Pendulum Kick IV.

Attacks in the class's file whose number is no skill above: 10127 Taunt (12).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 2956 | Flow: Four Point Splatter | 10 | 1605% x3 | same | 256 |
| 2965 | Blade of Blood | 10 | 891% x2 | same | 364 |
| 3004 | Morning Dew III | 7 | 1379% x2 | same | 170, 199 |
| 3270 | Earthly Pain | 7 | 3070% x2, 4092% x2 | same, with a key held or pressed | 272, 292 |
| 3274 | Taunting Death IV | 7 | 3016% x6 | same | 414, 388 |
| 3275 | Flow: Mangler | 7 | 3358% x6 | same | 426 |
| 3279 | Furor IV | 7 | 3763% x2 | same | 257 |
| 3280 | Flow: Dancing with Death | 7 | 3763% x4 | same | 268 |
| 3281 | Flailing Blades | 5 | 4132% x1 | same, with every max used | 264, 258 |
| 3286 | Deadly Dance III | 8 | 4074% x1 | same, with every max used | 244, 7, 240 |
| 3289 | Tailspin III | 10 | 6265% x1, 6265% x3 | same, with a key held or pressed | 165, 435 |
| 3290 | Flow: Vice | 10 | 7748% x2 | same | 265 |
| 3291 | Blood Moon Twist | 7 | 7518% x2 | same | 323, 291 |
| 3292 | Soul Raid | 15 | 2129% x2 | same, with a key held or pressed | 110, 7, 110 |
| 3294 | Eradication III | 5 | 4797% x2, 6016% x2 | same, with a key held or pressed | 290, 290 |
| 3296 | Bridled Despair IV | 7 | 4587% x3, 4587% x1 | same, with a key held or pressed | 366, 366, 7 |
| 3297 | Bleeding Hearts | 7 | 4515% x3, 4233% x2 | same | 277, 270 |
| 3300 | Absolute: Moon Slash | 0 | 2857% x2, 2857% x2, 2857% x3, 3188% x1, 3188% x1, 3188% x2 | each tooltip line alone | 194, 184, 323 |
| 3301 | Absolute: Pendulum Kick | 4 | 1266% x2 | same | 254, 278 |
| 3302 | Absolute: Pendulum Kick II | 0 | 1848% x2 | same | 274, 274 |
| 3303 | Absolute: Crescent Barrage | 5.5 | 2079% x2, 2079% x1, 2079% x1 | same, with a key held or pressed | 270, 233 |
| 3304 | Absolute: Soul Ascent | 5 | 993% x1, 1986% x2 | same, with every max used | 227, 203 |
| 3305 | Absolute: Blooming Nether Flower | 7 | 2801% x1 | same, with a key held or pressed | 397 |
| 3306 | Absolute: Berated Ghost | 0 | 811% x2 | same | 299, 209 |
| 3307 | Absolute: Cymbidium | 5 | 1064% x2, 1064% x2 | same | 191, 173, 7 |
| 3308 | Absolute: Three Point Stipple | 6 | 803% x2, 1605% x2 | same | 166 |
| 3309 | Absolute: Deadly Restraint | 9 | 854% x2, 1281% x2 | same | 253 |
| 3310 | Absolute: Coax | 10 | 2055% x2 | same | 148 |
| 3311 | Absolute: Salp'uri Purge | 23 | 2875% x2 | same | 367 |
| 3312 | Absolute: Fragrant Stigma | 7 | 1464% x2 | same | 302 |
| 3313 | Absolute: Furious Chase | 7 | 911% x2 | same | 262 |
| 3314 | Absolute: Blade Dance | 0 | 2163% x1, 2163% x1, 2163% x1 | same, with a key held or pressed | 227 |
| 3315 | Absolute: Eye of the Phoenix | 2 | 1764% x2 | same | 260, 250 |
| 3316 | Absolute: Pendulum Cleaver | 5 | 1296% x1, 1296% x1 | same | 247, 157, 216 |
| 3317 | Absolute: Dismemberment | 5 | 2010% x2 | same | 240 |
| 3318 | Absolute: Catasetum | 6 | 1161% x2 | same, with a key held or pressed | 209, 209 |
| 3319 | Absolute: Wind Orchid | 5.5 | 1052% x1, 2104% x1 | same | 406, 358, 359, 370 |
| 3320 | Absolute: Sacred Dance | 8 | 1750% x1, 700% x2, 1750% x3 | same | 458, 310 |
| 3321 | Absolute: Spring Breeze | 6 | 1335% x2, 1335% x1, 1335% x2 | each tooltip line alone | 127 |
| 3322 | Absolute: Ethereal Dance | 10 | 1433% x2 | same | 308 |
| 3323 | Absolute: Moondance | 0 | 1291% x2, 1291% x2, 1291% x3, 1291% x1, 1291% x1, 1291% x1, 1291% x1 | each tooltip line alone | 257 |
| 3324 | Phoenix Chase | 10 | 2859% x2, 2859% x2 | same | 222 |
| 3325 | Eyes of Blood | 10 | 2748% x2, 2748% x2 | same | 222 |
| 3326 | Cymbidium Trail | 13 | 1133% x2, 1133% x2, 1133% x2 | same | 305 |
| 3327 | White Heron | 13 | 1535% x2, 1535% x2, 1535% x2 | same | 197 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 562 |
| 4032 | Sacred Dance of Souls | 17 | 1842% x2, 3108% x2 | same | 279 |
| 4033 | Blade of Souls | 17 | 1744% x1, 3108% x2 | same, with a key held or pressed | 375 |
| 6125 | Elvia: Hastened Expiration | 15 | 3020% x2, 3020% x2 | same, with every max used | 319 |
| 6456 | Binding Chains | 7 | 3108% x1, 4022% x2 | same | 313, 412 |
| 7154 | Fatal Attraction | 10 | 2756% x1, 4479% x1 | same, with a key held or pressed | 245, 173, 233 |
