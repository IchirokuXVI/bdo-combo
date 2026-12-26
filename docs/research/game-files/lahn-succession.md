# Lahn Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`lahn-succession.json`](lahn-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 55 |
| with damage | 37 |
| hits explained | 37 |
| hits not explained | 0 |
| with ways into other skills | 37 |
| starts | 57 |
| pairs "start of A into B" with a way in | 1445 |
| of them only with a condition that could not be judged | 107 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 241 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../lahn-succession/skill-tooltips.json) (S04, 2026-12-22) | 94 of 94 |
| cooldowns | 94 of 94 |
| tooltip lines | 679 the same; 1 only in the game, 1 only in ours |
| key lines | 227 the same; 0 only in the game, 0 only in ours |
| skills with damage | 35 in both; 1 only here, 35 only in ours |
| hits against the tooltip | 22 same; 8 same, with a key held or pressed; 3 each tooltip line alone; 3 same, with every max used; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 4371 of 4376 directly, 4 more when counted in steps of 1/100 s; 63 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 43008 of 170944: kind 21 42681, word 216 314, word 75 13 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 2947 | Moondance X | damage only in ours | | replaced here by 3323 Absolute: Moondance |
| 2958 | Coax | damage only in ours | | replaced here by 3310 Absolute: Coax |
| 2959 | Salp'uri Purge | damage only in ours | | replaced here by 4914 Prime: Salp'uri Purge |
| 2976 | Pendulum Kick III | damage only in ours | | replaced here by 3302 Absolute: Pendulum Kick II |
| 2977 | Flow: Pendulum Kick II | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 2981 | Crescent Barrage V | damage only in ours | | replaced here by 4898 Prime: Crescent Barrage III |
| 2986 | Blooming Nether Flower VI | damage only in ours | | replaced here by 4909 Prime: Blooming Nether Flower IV |
| 2989 | Berated Ghost IV | damage only in ours | | replaced here by 3306 Absolute: Berated Ghost |
| 2991 | Cymbidium III | damage only in ours | | replaced here by 4905 Prime: Cymbidium IV |
| 2994 | Soul Ascent IV | damage only in ours | | replaced here by 3304 Absolute: Soul Ascent |
| 2995 | Three Point Stipple II | damage only in ours | | replaced here by 3308 Absolute: Three Point Stipple |
| 2997 | Deadly Restraint III | damage only in ours | | replaced here by 3309 Absolute: Deadly Restraint |
| 3002 | Fragrant Stigma IV | damage only in ours | | replaced here by 3312 Absolute: Fragrant Stigma |
| 3006 | Furious Chase III | damage only in ours | | replaced here by 4916 Prime: Furious Chase |
| 3010 | Blade Dance V | damage only in ours | | replaced here by 4917 Prime: Blade Dance |
| 3012 | Eye of the Phoenix III | damage only in ours | | replaced here by 3315 Absolute: Eye of the Phoenix |
| 3016 | Pendulum Cleaver V | damage only in ours | | replaced here by 4895 Prime: Pendulum Cleaver III |
| 3019 | Dismemberment IV | damage only in ours | | replaced here by 3317 Absolute: Dismemberment |
| 3021 | Catasetum III | damage only in ours | | replaced here by 3318 Absolute: Catasetum |
| 3024 | Wind Orchid IV | damage only in ours | | replaced here by 3319 Absolute: Wind Orchid |
| 3026 | Flow: Sacred Dance III | damage only in ours | | no way in the class's file starts it; 16 attacks of other skills' pieces have its number |
| 3149 | Spring Breeze III | damage only in ours | | replaced here by 4901 Prime: Spring Breeze III |
| 3152 | Ethereal Dance | damage only in ours | | replaced here by 3322 Absolute: Ethereal Dance |
| 3224 | Moon Slash IV | damage only in ours | | replaced here by 3300 Absolute: Moon Slash |
| 3266 | Crimson Glaives Training V | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 3296 | Bridled Despair IV | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 3303 | Absolute: Crescent Barrage | damage only in ours | | replaced here by 4898 Prime: Crescent Barrage III |
| 3305 | Absolute: Blooming Nether Flower | damage only in ours | | replaced here by 4909 Prime: Blooming Nether Flower IV |
| 3307 | Absolute: Cymbidium | damage only in ours | | replaced here by 4905 Prime: Cymbidium IV |
| 3311 | Absolute: Salp'uri Purge | damage only in ours | | replaced here by 4914 Prime: Salp'uri Purge |
| 3313 | Absolute: Furious Chase | damage only in ours | | replaced here by 4916 Prime: Furious Chase |
| 3314 | Absolute: Blade Dance | damage only in ours | | replaced here by 4917 Prime: Blade Dance |
| 3316 | Absolute: Pendulum Cleaver | damage only in ours | | replaced here by 4895 Prime: Pendulum Cleaver III |
| 3321 | Absolute: Spring Breeze | damage only in ours | | replaced here by 4901 Prime: Spring Breeze III |
| 4928 | Succession: Flow: Pendulum Kick | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| | 1 pieces | time rule | largest: 0.8 of 30 per second | of the party skill or a film: no skill with damage uses them |

Left out of the table: 1 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 54; `not learned(7154)` 53.

Leaps, taken to land on level ground: 3004 Morning Dew III, 3312 Absolute: Fragrant Stigma, 3322 Absolute: Ethereal Dance, 3326 Cymbidium Trail, 4901 Prime: Spring Breeze III.

## Succession forms

A "Succession: ..." skill that nothing starts: the skill of the same name does its damage.

| skill | name | becomes | damage | hits |
|---|---|---|---|---|
| 3302 | Absolute: Pendulum Kick II | 4928 Succession: Flow: Pendulum Kick | 1848% x3 | same |

## Left out

68 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 34: replaced by a later version, or the form or a stronger version of a skill
- 17: Awakening only: asks for the awakening weapon or stands in its window
- 11: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Succession versions still in the tables that no skill points to any more, so taken as removed from the game (`removed` in the data file): 5452 Succession: Nimbus Stride (no damage).

Rage skills ("Black Spirit: ..."), not in this data: 4927 Black Spirit: Prime: Pendulum Kick IV.

Attacks in the class's file whose number is no skill above: 10127 Taunt (12).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 2956 | Flow: Four Point Splatter | 10 | 1605% x3 | same | 256 |
| 2965 | Blade of Blood | 10 | 891% x2 | same | 364 |
| 3004 | Morning Dew III | 7 | 1379% x2 | same | 170 |
| 3300 | Absolute: Moon Slash | 0 | 2857% x2, 2857% x2, 2857% x3, 3188% x1, 3188% x1, 3188% x2 | each tooltip line alone | 194, 184, 323 |
| 3302 | Absolute: Pendulum Kick II | 0 | 1848% x2 | same | 274, 290 |
| 3304 | Absolute: Soul Ascent | 5 | 993% x1, 1986% x2 | same, with every max used | 227 |
| 3306 | Absolute: Berated Ghost | 0 | 811% x2 | same | 299, 209 |
| 3308 | Absolute: Three Point Stipple | 6 | 803% x2, 1605% x2 | same | 166 |
| 3309 | Absolute: Deadly Restraint | 9 | 854% x2, 1281% x2 | same | 253 |
| 3310 | Absolute: Coax | 10 | 2055% x2 | same | 148 |
| 3312 | Absolute: Fragrant Stigma | 7 | 1464% x2 | same | 302, 302 |
| 3315 | Absolute: Eye of the Phoenix | 2 | 1764% x2 | same | 260, 250 |
| 3317 | Absolute: Dismemberment | 5 | 2010% x2 | same | 240 |
| 3318 | Absolute: Catasetum | 6 | 1161% x2 | same, with a key held or pressed | 209, 209 |
| 3319 | Absolute: Wind Orchid | 5.5 | 1052% x1, 2104% x1 | same | 406, 358, 359, 370 |
| 3320 | Absolute: Sacred Dance | 8 | 1750% x1, 700% x2, 1750% x3 | same | 458, 310 |
| 3322 | Absolute: Ethereal Dance | 10 | 1433% x2 | same | 308 |
| 3323 | Absolute: Moondance | 0 | 1291% x2, 1291% x2, 1291% x3, 1291% x1, 1291% x1, 1291% x1, 1291% x1 | each tooltip line alone | 257 |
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
| 7154 | Fatal Attraction | 10 | 2756% x1, 4479% x1 | same, with a key held or pressed | 245, 173, 233 |
