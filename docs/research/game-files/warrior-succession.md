# Warrior Succession from the game's files

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`warrior-succession.json`](warrior-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 61 |
| with damage | 37 |
| hits explained | 36 |
| hits not explained | 1 |
| with ways into other skills | 37 |
| starts | 68 |
| pairs "start of A into B" with a way in | 1931 |
| of them only with a condition that could not be judged | 62 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 223 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../warrior-succession/skill-tooltips.json) (S04, 2026-12-22) | 91 of 91 |
| cooldowns | 91 of 91 |
| tooltip lines | 582 the same; 0 only in the game, 0 only in ours |
| key lines | 224 the same; 0 only in the game, 0 only in ours |
| skills with damage | 35 in both; 2 only here, 32 only in ours |
| hits against the tooltip | 25 same; 8 same, with a key held or pressed; 2 same, with every max used; 1 not explained; 1 each tooltip line alone |
| the time rule against the lengths stored in the class's file | 4023 of 4027 directly, 4 more when counted in steps of 1/100 s; 36 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 13271 of 123937: kind 21 12872, word 216 398, word 75 1 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 353 | Counter III | damage only in ours | | replaced here by 4069 Prime: Counter |
| 385 | Scars of Dusk | damage only in ours | | replaced here by 4093 Prime: Scars of Dusk III |
| 705 | Forward Slash IV | damage only in ours | | replaced here by 4126 Prime: Forward Slash III |
| 1082 | Take Down IV | damage only in ours | | replaced here by 4070 Prime: Take Down |
| 1085 | Heavy Strike IV | damage only in ours | | replaced here by 4128 Prime: Heavy Strike III |
| 1129 | Spinning Slash IV | damage only in ours | | replaced here by 4084 Prime: Spinning Slash IV |
| 1135 | Ground Smash IV | damage only in ours | | replaced here by 4091 Prime: Ground Smash IV |
| 1137 | Shield Strike III | damage only in ours | | replaced here by 4077 Prime: Shield Strike |
| 1442 | Ground Slash III | damage only in ours | | replaced here by 4088 Prime: Ground Slash IV |
| 2831 | Absolute: Slash | damage only in ours | | replaced here by 113 Slash X |
| 2833 | Absolute: Heavy Strike | damage only in ours | | replaced here by 4128 Prime: Heavy Strike III |
| 2834 | Absolute: Spinning Slash | damage only in ours | | replaced here by 4084 Prime: Spinning Slash IV |
| 2835 | Absolute: Charging Thrust | damage only in ours | | replaced here by 1132 Charging Thrust IV |
| 2836 | Absolute: Ground Smash | damage only in ours | | replaced here by 4091 Prime: Ground Smash IV |
| 2837 | Absolute: Deep Thrust | damage only in ours | | replaced here by 1079 Deep Thrust III |
| 2838 | Absolute: Sideways Cut | damage only in ours | | replaced here by 1141 Sideways Cut IV |
| 2839 | Absolute: Charging Slash | damage only in ours | | replaced here by 1143 Charging Slash III |
| 2840 | Absolute: Shield Strike | damage only in ours | | replaced here by 4077 Prime: Shield Strike |
| 2841 | Absolute: Kick | damage only in ours | | replaced here by 1030 Kick |
| 2842 | Absolute: Chopping Kick | damage only in ours | | replaced here by 1145 Chopping Kick III |
| 2843 | Absolute: Counter | damage only in ours | | replaced here by 4069 Prime: Counter |
| 2844 | Absolute: Shield Charge | damage only in ours | | replaced here by 306 Shield Charge II |
| 2845 | Absolute: Piercing Spear | damage only in ours | | replaced here by 590 Piercing Spear |
| 2846 | Absolute: Frenzied Dash | damage only in ours | | replaced here by 589 Frenzied Dash |
| 2847 | Absolute: Forward Slash | damage only in ours | | replaced here by 4126 Prime: Forward Slash III |
| 2848 | Absolute: Scars of Dusk | damage only in ours | | replaced here by 4093 Prime: Scars of Dusk III |
| 2849 | Absolute: Ground Slash | damage only in ours | | replaced here by 4088 Prime: Ground Slash IV |
| 2850 | Absolute: Deep Ground Slash | damage only in ours | | replaced here by 1444 Deep Ground Slash II |
| 2851 | Absolute: Ground Roar | damage only in ours | | replaced here by 219 Ground Roar IV |
| 2852 | Absolute: Take Down | damage only in ours | | replaced here by 4070 Prime: Take Down |
| 4062 | Succession: Warrior's Spirit | damage only in ours | | in no skill window of the game, and no key starts it; 31 attacks of other skills' pieces have its number |
| 4831 | Succession: Charging Thrust | damage only in ours | | replaced here by 1132 Charging Thrust IV |
| 1722 | Greatsword Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 219 | Ground Roar IV | hits | tooltip 398% x1; found 398%: 2 | **unexplained** |

Conditions that could not be judged, by the pairs that need them: `not learned(388)` 62.

## Notes

- Ground Roar has 2 attacks at one moment for the tooltip's 1 hit. How many can reach one enemy is not found in the files, so their number of hits is `unverified`.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 113 | Slash X | 0 | 1432% x1, 4297% x1 | same, with a key held or pressed | 134, 134 |
| 219 | Ground Roar IV | 0 | 398% x1 | not explained | 98 |
| 306 | Shield Charge II | 3 | 1032% x1 | same | 27, 20 |
| 388 | Severing Thrust | 8 | 3586% x2, 6276% x2 | same | 195, 173, 180, 157 |
| 577 | Ultimate: Ground Smash | 30 | 2121% x3 | same | 201 |
| 589 | Frenzied Dash | 12 | 2190% x2 | same | 96 |
| 590 | Piercing Spear | 11 | 2318% x1 | same | 118 |
| 715 | Apprehend | 0 | 1517% x1 | same | 73, 73 |
| 1030 | Kick | 5 | 1313% x1 | same | 92, 106, 70, 98 |
| 1079 | Deep Thrust III | 0 | 514% x2 | same | 158, 149, 85 |
| 1132 | Charging Thrust IV | 6.5 | 1019% x2 | same, with a key held or pressed | 116, 120 |
| 1138 | Upper Shield Strike II | 3 | 1325% x2 | same | 89 |
| 1141 | Sideways Cut IV | 0 | 1242% x1 | same | 111, 100 |
| 1143 | Charging Slash III | 0 | 2388% x1, 2388% x1 | same, with a key held or pressed | 150 |
| 1145 | Chopping Kick III | 5 | 536% x2 | same | 89, 61 |
| 1444 | Deep Ground Slash II | 0 | 2282% x2 | same | 104, 104 |
| 1722 | Greatsword Training V | 0 | 1784% x1, 1572% x1 | same, with a key held or pressed | 415, 395 |
| 2733 | Seismic Strike | 13 | 9475% x2 | same | 197 |
| 2734 | Frenzied Spear | 12 | 1584% x1, 2775% x2 | same, with a key held or pressed | 120 |
| 2827 | Shield Tide | 13 | 1095% x2, 1648% x2 | same | 52 |
| 2828 | Shield Assault | 9 | 1721% x2, 2426% x2 | same | 166 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 443 |
| 4054 | Dusk Slash | 13 | 2863% x2, 7874% x2 | same | 184, 114 |
| 4055 | Counter Slash | 13 | 2334% x2, 5658% x2 | same | 146, 110 |
| 4068 | Prime: Earth Tremor | 10 | 7315% x3 | same | 164, 139 |
| 4069 | Prime: Counter | 5 | 5343% x2, 5343% x2 | each tooltip line alone | 94, 100 |
| 4070 | Prime: Take Down | 15 | 3676% x1 | same, with a key held or pressed | 61 |
| 4077 | Prime: Shield Strike | 4 | 2783% x1, 2598% x2, 4547% x2 | same, with a key held or pressed | 118, 80, 64, 106 |
| 4078 | Prime: Solar Flare | 5 | 2816% x2 | same | 154 |
| 4079 | Prime: Pulverize | 8 | 2917% x3, 3373% x2 | same | 169 |
| 4084 | Prime: Spinning Slash IV | 5 | 9976% x2 | same | 125, 140, 128, 104 |
| 4088 | Prime: Ground Slash IV | 3 | 3125% x2, 3125% x1 | same, with every max used | 157 |
| 4091 | Prime: Ground Smash IV | 9 | 9643% x2 | same | 179 |
| 4093 | Prime: Scars of Dusk III | 9 | 5647% x2, 7060% x2 | same, with every max used | 196, 157 |
| 4126 | Prime: Forward Slash III | 0 | 5049% x1 | same | 112, 107, 76 |
| 4128 | Prime: Heavy Strike III | 7 | 4572% x2, 4065% x3 | same, with a key held or pressed | 119, 45, 110 |
| 6139 | Elvia: Divided Will | 15 | 7793% x3 | same | 370 |
