# Drakania Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`drakania-succession.json`](drakania-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 47 |
| with damage | 31 |
| hits explained | 31 |
| hits not explained | 0 |
| with ways into other skills | 30 |
| starts | 88 |
| pairs "start of A into B" with a way in | 1998 |
| of them only with a condition that could not be judged | 327 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 239 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../drakania-succession/skill-tooltips.json) (S04, 2026-12-21) | 84 of 84 |
| cooldowns | 84 of 84 |
| tooltip lines | 686 the same; 0 only in the game, 0 only in ours |
| key lines | 195 the same; 0 only in the game, 0 only in ours |
| skills with damage | 27 in both; 3 only here, 32 only in ours |
| hits against the tooltip | 19 same; 3 same, line by line; 2 same, with a key held or pressed; 2 within the tooltip's max; 2 same, with every max used; 1 other hits than the tooltip's; 1 within the tooltip's max, by its summon; 1 each tooltip line alone |
| the time rule against the lengths stored in the class's file | 4547 of 4551 directly, 4 more when counted in steps of 1/100 s; 87 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 27264 of 159808: kind 21 26888, word 216 324, word 75 52 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 6810 | Slayer Training X | damage only in ours | | replaced here by 6811 Absolute: Slayer Training |
| 6818 | Soaring Assault III | damage only in ours | | replaced here by 6819 Absolute: Soaring Assault |
| 6824 | Brimbolt Strike V | damage only in ours | | replaced here by 6900 Prime: Brimbolt Strike IV |
| 6825 | Absolute: Brimbolt Strike | damage only in ours | | replaced here by 6900 Prime: Brimbolt Strike IV |
| 6830 | Eviscerate IV | damage only in ours | | replaced here by 6904 Prime: Eviscerate IV |
| 6831 | Absolute: Eviscerate | damage only in ours | | replaced here by 6904 Prime: Eviscerate IV |
| 6835 | Markthanan's Flourish IV | damage only in ours | | replaced here by 6908 Prime: Markthanan's Flourish IV |
| 6836 | Absolute: Markthanan's Flourish | damage only in ours | | replaced here by 6908 Prime: Markthanan's Flourish IV |
| 6842 | Flow: Markthanan's Claws II | damage only in ours | | replaced here by 6843 Absolute: Flow: Markthanan's Claws |
| 6848 | Markthanan's Scale V | damage only in ours | | replaced here by 6920 Prime: Markthanan's Scale |
| 6849 | Absolute: Markthanan's Scale | damage only in ours | | replaced here by 6920 Prime: Markthanan's Scale |
| 6853 | Brimbolt Raze IV | damage only in ours | | replaced here by 6911 Prime: Brimbolt Raze III |
| 6854 | Absolute: Brimbolt Raze | damage only in ours | | replaced here by 6911 Prime: Brimbolt Raze III |
| 6858 | Blazing Strike IV | damage only in ours | | replaced here by 6917 Prime: Blazing Strike III |
| 6859 | Absolute: Blazing Strike | damage only in ours | | replaced here by 6917 Prime: Blazing Strike III |
| 6862 | Omnislash III | damage only in ours | | replaced here by 6914 Prime: Omnislash III |
| 6863 | Absolute: Omnislash | damage only in ours | | replaced here by 6914 Prime: Omnislash III |
| 6867 | Skewer IV | damage only in ours | | replaced here by 6921 Prime: Skewer |
| 6868 | Absolute: Skewer | damage only in ours | | replaced here by 6921 Prime: Skewer |
| 6870 | Flow: Asphyxiate II | damage only in ours | | replaced here by 6871 Absolute: Flow: Asphyxiate |
| 6876 | Markthanan's Dominion V | damage only in ours | | replaced here by 6919 Prime: Markthanan's Dominion |
| 6877 | Absolute: Markthanan's Dominion | damage only in ours | | replaced here by 6919 Prime: Markthanan's Dominion |
| 6881 | Abyssal Fang IV | damage only in ours | | replaced here by 6923 Prime: Abyssal Fang |
| 6882 | Absolute: Abyssal Fang | damage only in ours | | replaced here by 6923 Prime: Abyssal Fang |
| 6885 | Embers III | damage only in ours | | replaced here by 6918 Prime: Embers |
| 6886 | Absolute: Embers | damage only in ours | | replaced here by 6918 Prime: Embers |
| 6890 | Dragon's Maw IV | damage only in ours | | replaced here by 6891 Absolute: Dragon's Maw |
| 6894 | Markthanan's Breath III | damage only in ours | | replaced here by 6895 Absolute: Markthanan's Breath |
| 6931 | Azure Onslaught III | damage only in ours | | replaced here by 6932 Absolute: Azure Onslaught |
| 6988 | Impale | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 7024 | Tip of the Scale IV | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 7067 | Succession: Azure Onslaught | damage only in ours | | replaced here by 6932 Absolute: Azure Onslaught |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 7007 | Trion Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 7064 | Elvia: Edict Unbound | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 248; `not learned(7046)` 79.

Leaps, taken to land on level ground: 6826 Flow: Brimbolt Wave, 6843 Absolute: Flow: Markthanan's Claws.

## Succession forms

A "Succession: ..." skill that nothing starts: the skill of the same name does its damage.

| skill | name | becomes | damage | hits |
|---|---|---|---|---|
| 6932 | Absolute: Azure Onslaught | 7067 Succession: Azure Onslaught | 3032% x2 | same |

6922 Prime: Dragonborn Constitution (no damage line) adds attacks to: Flow: Brimbolt Wave, Prime: Brimbolt Strike IV, Prime: Eviscerate IV, Prime: Markthanan's Flourish IV, Prime: Brimbolt Raze III, Prime: Omnislash III, Prime: Blazing Strike III, Prime: Embers, Prime: Markthanan's Dominion, Prime: Markthanan's Scale, Prime: Skewer, Prime: Abyssal Fang, Prime: Sundering Claw, Prime: Ascent, Brimbolt Annihilation.

## Left out

71 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 30: replaced by a later version, or the form or a stronger version of a skill
- 24: Awakening only: asks for the awakening weapon or stands in its window
- 10: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen
- 1: a passive that adds attacks to other skills: passives

Rage skills ("Black Spirit: ..."), not in this data: 6959 Black Spirit: Markthanan's Flourish I, 6960 Black Spirit: Markthanan's Flourish II, 6961 Black Spirit: Markthanan's Flourish III, 6962 Black Spirit: Markthanan's Flourish IV, 6963 Black Spirit: Absolute: Markthanan's Flourish, 6964 Black Spirit: Prime: Markthanan's Flourish I, 6965 Black Spirit: Prime: Markthanan's Flourish II, 6966 Black Spirit: Prime: Markthanan's Flourish III, 6967 Black Spirit: Prime: Markthanan's Flourish IV, 6968 Black Spirit: Blazing Strike I, 6969 Black Spirit: Blazing Strike II, 6970 Black Spirit: Blazing Strike III, 6971 Black Spirit: Blazing Strike IV, 6972 Black Spirit: Absolute: Blazing Strike, 6973 Black Spirit: Prime: Blazing Strike I, 6974 Black Spirit: Prime: Blazing Strike II, 6975 Black Spirit: Prime: Blazing Strike III, 7047 Black Spirit: Tectonic Slam, 7049 Black Spirit: Tectonic Slam III, 7050 Black Spirit: Doombringer, 7057 Black Spirit: Fate Beckons, 7061 Black Spirit: Tip of the Scale, 7062 Black Spirit: Storm Piercer, 7065 Black Spirit: Tectonic Slam II, 7066 Black Spirit: Tectonic Slam I.

Attacks in the class's file whose number is no skill above: 10124 Charge (36), 10127 Taunt (2).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 484 |
| 6811 | Absolute: Slayer Training | 0 | 1686% x1, 1686% x1, 1686% x1, 1686% x1, 1686% x1, 1686% x1 | same, with a key held or pressed | 167, 180, 229, 204, 193, 259 |
| 6819 | Absolute: Soaring Assault | 0 | 1550% x2, 1550% x2 | same | 236 |
| 6826 | Flow: Brimbolt Wave | 0 | 7194% x2, 3082% x2 | other hits than the tooltip's | 256, 246, 243 |
| 6843 | Absolute: Flow: Markthanan's Claws | 5 | 2583% x2 | same | 259 |
| 6871 | Absolute: Flow: Asphyxiate | 4 | 2204% x2 | same | 220, 233 |
| 6891 | Absolute: Dragon's Maw | 8 | 2296% x2, 2296% x2 | same | 243, 229 |
| 6895 | Absolute: Markthanan's Breath | 7 | 2430% x3 | within the tooltip's max, by its summon | 228, 199 |
| 6900 | Prime: Brimbolt Strike IV | 10 | 7194% x2, 14975% x2, 3082% x1 | within the tooltip's max | 372, 225, 243, 222, 239 |
| 6904 | Prime: Eviscerate IV | 8 | 3448% x1, 3448% x2, 4824% x1, 4824% x2 | within the tooltip's max | 142, 301, 189, 207, 282 |
| 6908 | Prime: Markthanan's Flourish IV | 8 | 2289% x2, 6869% x2, 6719% x2, 9273% x2 | same, line by line | 535, 319, 326, 511 |
| 6911 | Prime: Brimbolt Raze III | 6 | 7087% x2 | same | 243, 207, 202, 217, 189, 201 |
| 6914 | Prime: Omnislash III | 5 | 3090% x2, 4120% x1, 4120% x2 | same, with a key held or pressed | 214, 202, 250, 182, 224, 236, 197 |
| 6917 | Prime: Blazing Strike III | 8 | 6844% x2, 14226% x2 | same, line by line | 387, 341, 354 |
| 6918 | Prime: Embers | 3 | 5979% x1, 5979% x1 | same | 212, 212, 212 |
| 6919 | Prime: Markthanan's Dominion | 9 | 7493% x3, 2099% x2 | same | 418, 390, 352 |
| 6920 | Prime: Markthanan's Scale | 40 | 4290% x1 | same | 232, 134 |
| 6921 | Prime: Skewer | 4 | 2894% x2 | same | 226, 208, 244, 208, 232, 232 |
| 6923 | Prime: Abyssal Fang | 4 | 3457% x2 | same | 210, 303, 195 |
| 6932 | Absolute: Azure Onslaught | 4 | 2132% x2 | same | 241, 225 |
| 6980 | Prime: Sundering Claw | 8 | 7070% x2, 13359% x2 | same, line by line | 380, 237, 237 |
| 6981 | Prime: Ascent | 10 | 7491% x2, 11655% x1 | same, with every max used | 328, 277 |
| 6982 | Markthanan's Fang | 7 | 8034% x1, 8034% x1 | same | 262 |
| 6983 | Soaring Claw | 7 | 7746% x2 | same | 122, 194 |
| 6984 | Dragon's Assault | 15 | 4231% x2 | same | 330 |
| 6985 | Eviscerating Wings | 15 | 1397% x1 | same, with every max used | 137 |
| 6986 | Abyssal Dominion | 35 | 3060% x2 | same | 344 |
| 7007 | Trion Training V | 0 | 1472% x1, 1472% x1, 1472% x1, 1472% x1, 1472% x1, 1472% x1 | each tooltip line alone | 152 |
| 7046 | Brimbolt Annihilation | 8 | 5024% x2, 5024% x2 | same | 267, 254, 199, 217, 242, 249 |
| 7048 | Legacy | 2 | 5119% x1 | same | 187, 122 |
| 7064 | Elvia: Edict Unbound | 15 | 13205% x1, 13205% x1 | same | 277 |
