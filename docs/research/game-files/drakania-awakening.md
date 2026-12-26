# Drakania Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`drakania-awakening.json`](drakania-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 68 |
| with damage | 52 |
| hits explained | 52 |
| hits not explained | 0 |
| with ways into other skills | 51 |
| starts | 148 |
| pairs "start of A into B" with a way in | 3612 |
| of them only with a condition that could not be judged | 884 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 239 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../drakania-awakening/skill-tooltips.json) (S04, 2026-12-21) | 85 of 85 |
| cooldowns | 85 of 85 |
| tooltip lines | 621 the same; 0 only in the game, 0 only in ours |
| key lines | 204 the same; 0 only in the game, 0 only in ours |
| skills with damage | 43 in both; 8 only here, 18 only in ours |
| hits against the tooltip | 34 same; 8 same, with a key held or pressed; 3 within the tooltip's max; 3 same, with every max used; 2 each tooltip line alone; 1 other hits than the tooltip's; 1 within the tooltip's max, by its summon |
| the time rule against the lengths stored in the class's file | 4547 of 4551 directly, 4 more when counted in steps of 1/100 s; 87 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 27264 of 159808: kind 21 26888, word 216 324, word 75 52 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 6810 | Slayer Training X | damage only in ours | | replaced here by 6811 Absolute: Slayer Training |
| 6818 | Soaring Assault III | damage only in ours | | replaced here by 6819 Absolute: Soaring Assault |
| 6824 | Brimbolt Strike V | damage only in ours | | replaced here by 6825 Absolute: Brimbolt Strike |
| 6830 | Eviscerate IV | damage only in ours | | replaced here by 6831 Absolute: Eviscerate |
| 6835 | Markthanan's Flourish IV | damage only in ours | | replaced here by 6836 Absolute: Markthanan's Flourish |
| 6842 | Flow: Markthanan's Claws II | damage only in ours | | replaced here by 6843 Absolute: Flow: Markthanan's Claws |
| 6848 | Markthanan's Scale V | damage only in ours | | replaced here by 6849 Absolute: Markthanan's Scale |
| 6853 | Brimbolt Raze IV | damage only in ours | | replaced here by 6854 Absolute: Brimbolt Raze |
| 6858 | Blazing Strike IV | damage only in ours | | replaced here by 6859 Absolute: Blazing Strike |
| 6862 | Omnislash III | damage only in ours | | replaced here by 6863 Absolute: Omnislash |
| 6867 | Skewer IV | damage only in ours | | replaced here by 6868 Absolute: Skewer |
| 6870 | Flow: Asphyxiate II | damage only in ours | | replaced here by 6871 Absolute: Flow: Asphyxiate |
| 6876 | Markthanan's Dominion V | damage only in ours | | replaced here by 6877 Absolute: Markthanan's Dominion |
| 6881 | Abyssal Fang IV | damage only in ours | | replaced here by 6882 Absolute: Abyssal Fang |
| 6885 | Embers III | damage only in ours | | replaced here by 6886 Absolute: Embers |
| 6890 | Dragon's Maw IV | damage only in ours | | replaced here by 6891 Absolute: Dragon's Maw |
| 6894 | Markthanan's Breath III | damage only in ours | | replaced here by 6895 Absolute: Markthanan's Breath |
| 6931 | Azure Onslaught III | damage only in ours | | replaced here by 6932 Absolute: Azure Onslaught |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 6992 | Tip of the Scale IV | damage only here | | one of two skills of this name; ours has only 7024 |
| 6996 | Spiteful Soul IV | damage only here | | one of two skills of this name; ours has only 7028 |
| 6999 | Savage Decree III | damage only here | | one of two skills of this name; ours has only 7031 |
| 7002 | Storm Piercer | damage only here | | one of two skills of this name; ours has only 7034 |
| 7008 | Crackling Flame | damage only here | | one of two skills of this name; ours has only 7035 |
| 7013 | Sundering Roar IV | damage only here | | one of two skills of this name; ours has only 7040 |
| 7036 | Tectonic Slam | damage only here | | one of two skills of this name; ours has only 7009 |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 479; `WhatForm == 1` 266; `WhatForm == 0` 74; `not learned(7046)` 65.

Leaps, taken to land on level ground: 6826 Flow: Brimbolt Wave, 6843 Absolute: Flow: Markthanan's Claws.

## Left out

50 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 19: replaced by a later version, or the form or a stronger version of a skill
- 17: Succession only
- 8: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 6959 Black Spirit: Markthanan's Flourish I, 6960 Black Spirit: Markthanan's Flourish II, 6961 Black Spirit: Markthanan's Flourish III, 6962 Black Spirit: Markthanan's Flourish IV, 6963 Black Spirit: Absolute: Markthanan's Flourish, 6964 Black Spirit: Prime: Markthanan's Flourish I, 6965 Black Spirit: Prime: Markthanan's Flourish II, 6966 Black Spirit: Prime: Markthanan's Flourish III, 6967 Black Spirit: Prime: Markthanan's Flourish IV, 6968 Black Spirit: Blazing Strike I, 6969 Black Spirit: Blazing Strike II, 6970 Black Spirit: Blazing Strike III, 6971 Black Spirit: Blazing Strike IV, 6972 Black Spirit: Absolute: Blazing Strike, 6973 Black Spirit: Prime: Blazing Strike I, 6974 Black Spirit: Prime: Blazing Strike II, 6975 Black Spirit: Prime: Blazing Strike III, 7047 Black Spirit: Tectonic Slam, 7049 Black Spirit: Tectonic Slam III, 7050 Black Spirit: Doombringer, 7057 Black Spirit: Fate Beckons, 7061 Black Spirit: Tip of the Scale, 7062 Black Spirit: Storm Piercer, 7065 Black Spirit: Tectonic Slam II, 7066 Black Spirit: Tectonic Slam I.

Attacks in the class's file whose number is no skill above: 10124 Charge (36), 10127 Taunt (2).

## Notes

- The awakening window has two parts, for the two forms Hexeblood and Dragonblood. Seven skills exist in both under one name, with other damage. The data has both; our saved tooltips have one of each.
- The variable `WhatForm` holds the form: 0 Hexeblood, 1 Dragonblood (the seven skills whose every way in asks for 1 are the Dragonblood ones of our tooltips, and pieces that change to the dragon set it to 1). Those seven start with 1, all others with 0. A way that needs the other form is kept and marked.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 484 |
| 6811 | Absolute: Slayer Training | 0 | 1686% x1, 1686% x1, 1686% x1, 1686% x1, 1686% x1, 1686% x1 | same, with a key held or pressed | 167, 180, 229, 204, 193, 259 |
| 6819 | Absolute: Soaring Assault | 0 | 1550% x2, 1550% x2 | same | 236 |
| 6825 | Absolute: Brimbolt Strike | 13 | 3643% x2, 4735% x2, 1894% x1 | within the tooltip's max | 222, 164, 226 |
| 6826 | Flow: Brimbolt Wave | 0 | 3643% x2, 1894% x2 | other hits than the tooltip's | 256, 243, 249 |
| 6831 | Absolute: Eviscerate | 10 | 2003% x1, 2003% x2, 2503% x1, 2503% x2 | within the tooltip's max | 186, 220, 173, 202 |
| 6836 | Absolute: Markthanan's Flourish | 10 | 1034% x2, 3879% x2 | same | 323, 206, 318, 182 |
| 6843 | Absolute: Flow: Markthanan's Claws | 5 | 2583% x2 | same | 259 |
| 6849 | Absolute: Markthanan's Scale | 80 | 3940% x1 | same | 232, 130 |
| 6854 | Absolute: Brimbolt Raze | 7 | 2710% x2 | same | 243, 207, 202, 217, 183, 201 |
| 6859 | Absolute: Blazing Strike | 9 | 3066% x2 | same | 408, 352, 364 |
| 6863 | Absolute: Omnislash | 6 | 1433% x2, 1910% x1, 1910% x2 | same, with a key held or pressed | 214, 202, 263, 182, 236, 230, 197 |
| 6868 | Absolute: Skewer | 4 | 1463% x2 | same | 225, 208, 244, 232, 208 |
| 6871 | Absolute: Flow: Asphyxiate | 4 | 2204% x2 | same | 220, 233 |
| 6877 | Absolute: Markthanan's Dominion | 11 | 2349% x3, 3171% x2 | same | 403, 374, 343 |
| 6882 | Absolute: Abyssal Fang | 5 | 1064% x2 | same | 210, 303, 195 |
| 6886 | Absolute: Embers | 3 | 2046% x1, 2046% x1 | same | 211, 212, 212 |
| 6891 | Absolute: Dragon's Maw | 8 | 2296% x2, 2296% x2 | same | 243, 229 |
| 6895 | Absolute: Markthanan's Breath | 7 | 2430% x3 | within the tooltip's max, by its summon | 228, 199 |
| 6932 | Absolute: Azure Onslaught | 4 | 2132% x2 | same | 241, 225 |
| 6982 | Markthanan's Fang | 7 | 8034% x1, 8034% x1 | same | 262 |
| 6983 | Soaring Claw | 7 | 7746% x2 | same | 122, 194 |
| 6984 | Dragon's Assault | 15 | 4231% x2 | same | 330 |
| 6985 | Eviscerating Wings | 15 | 1397% x1 | same, with every max used | 137 |
| 6986 | Abyssal Dominion | 35 | 3060% x2 | same | 344 |
| 6988 | Impale | 15 | 1987% x1, 7946% x1 | same, with a key held or pressed | 217, 191 |
| 6992 | Tip of the Scale IV | 6 | 3019% x2, 3019% x2, 3019% x2, 4529% x2, 4529% x2 | same, with a key held or pressed | 164, 235, 151, 187, 222, 167, 167 |
| 6996 | Spiteful Soul IV | 6 | 6270% x1, 6270% x1, 5226% x2 | same, with every max used | 205, 156, 156, 205 |
| 6999 | Savage Decree III | 5 | 3950% x2, 3950% x2, 5568% x2 | same, with a key held or pressed | 172, 160, 162, 193 |
| 7002 | Storm Piercer | 8 | 4915% x2, 4915% x1, 4109% x2 | same, with every max used | 167, 167, 166, 167, 155, 156 |
| 7007 | Trion Training V | 0 | 1472% x1, 1472% x1, 1472% x1, 1472% x1, 1472% x1, 1472% x1 | each tooltip line alone | 152 |
| 7008 | Crackling Flame | 4 | 5577% x2 | same | 242, 232 |
| 7009 | Tectonic Slam III | 6 | 3415% x2 | same | 195, 176, 196 |
| 7013 | Sundering Roar IV | 6 | 7332% x2, 7332% x2 | each tooltip line alone | 216, 160, 147 |
| 7014 | Flow: Concealed Claw | 6 | 9866% x2 | same | 185, 168 |
| 7016 | Fate Beckons | 5 | 3515% x2 | same | 196, 188 |
| 7017 | Storm Maul | 7 | 1340% x2, 3350% x2 | same | 190 |
| 7019 | Extinction III | 7 | 7646% x2 | same | 227, 210, 219 |
| 7020 | Doombringer | 10 | 5071% x3, 5071% x3 | same | 268, 253, 247, 253 |
| 7024 | Tip of the Scale IV | 7 | 8013% x2 | same | 240, 215 |
| 7028 | Spiteful Soul IV | 9 | 2682% x2, 4919% x2, 4919% x2 | same, with a key held or pressed | 170, 251, 251 |
| 7031 | Savage Decree III | 6 | 1888% x2, 5639% x2 | same, with a key held or pressed | 167, 213, 200 |
| 7034 | Storm Piercer III | 8 | 8536% x2 | same | 212 |
| 7035 | Crackling Flame | 6 | 4287% x2, 4287% x2 | same, with a key held or pressed | 145, 133 |
| 7036 | Tectonic Slam | 8 | 7808% x2 | same | 195, 190 |
| 7040 | Sundering Roar IV | 10 | 9623% x1 | within the tooltip's max | 154, 79, 79, 118 |
| 7041 | Flow: Cloud's Strife | 9 | 9593% x2 | same | 177 |
| 7042 | Aerial Burst | 10 | 4709% x2 | same | 256 |
| 7046 | Brimbolt Annihilation | 8 | 5024% x2, 5024% x2 | same | 267, 199, 254, 217, 242, 249 |
| 7048 | Legacy | 2 | 5119% x1 | same | 187, 122, 159, 168, 122, 159, 188, 161 |
| 7063 | Flow: Obliterate | 10 | 9783% x2 | same | 232 |
| 7064 | Elvia: Edict Unbound | 15 | 13205% x1, 13205% x1 | same | 277 |
