# Warrior Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`warrior-succession.json`](warrior-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 59 |
| with damage | 41 |
| hits explained | 40 |
| hits not explained | 1 |
| with ways into other skills | 41 |
| starts | 72 |
| pairs "start of A into B" with a way in | 2063 |
| of them only with a condition that could not be judged | 66 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 223 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../warrior-succession/skill-tooltips.json) (S04, 2026-12-22) | 91 of 91 |
| cooldowns | 91 of 91 |
| tooltip lines | 582 the same; 0 only in the game, 0 only in ours |
| key lines | 224 the same; 0 only in the game, 0 only in ours |
| skills with damage | 35 in both; 2 only here, 32 only in ours |
| hits against the tooltip | 27 same; 8 same, with a key held or pressed; 2 other hits than the tooltip's; 2 same, with every max used; 1 not explained; 1 each tooltip line alone |
| the time rule against the lengths stored in the class's file | 4077 of 4081 directly, 4 more when counted in steps of 1/100 s; 36 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 13271 of 123937: kind 21 12872, word 216 398, word 75 1 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 113 | Slash X | damage only in ours | | replaced here by 2831 Absolute: Slash |
| 219 | Ground Roar IV | damage only in ours | | replaced here by 2851 Absolute: Ground Roar |
| 306 | Shield Charge II | damage only in ours | | replaced here by 2844 Absolute: Shield Charge |
| 353 | Counter III | damage only in ours | | replaced here by 4069 Prime: Counter |
| 385 | Scars of Dusk | damage only in ours | | replaced here by 4093 Prime: Scars of Dusk III |
| 589 | Frenzied Dash | damage only in ours | | replaced here by 2846 Absolute: Frenzied Dash |
| 590 | Piercing Spear | damage only in ours | | replaced here by 2845 Absolute: Piercing Spear |
| 705 | Forward Slash IV | damage only in ours | | replaced here by 4126 Prime: Forward Slash III |
| 1030 | Kick | damage only in ours | | replaced here by 2841 Absolute: Kick |
| 1079 | Deep Thrust III | damage only in ours | | replaced here by 2837 Absolute: Deep Thrust |
| 1082 | Take Down IV | damage only in ours | | replaced here by 4070 Prime: Take Down |
| 1085 | Heavy Strike IV | damage only in ours | | replaced here by 4128 Prime: Heavy Strike III |
| 1129 | Spinning Slash IV | damage only in ours | | replaced here by 4084 Prime: Spinning Slash IV |
| 1132 | Charging Thrust IV | damage only in ours | | replaced here by 2835 Absolute: Charging Thrust |
| 1135 | Ground Smash IV | damage only in ours | | replaced here by 4091 Prime: Ground Smash IV |
| 1137 | Shield Strike III | damage only in ours | | replaced here by 4077 Prime: Shield Strike |
| 1141 | Sideways Cut IV | damage only in ours | | replaced here by 2838 Absolute: Sideways Cut |
| 1143 | Charging Slash III | damage only in ours | | replaced here by 2839 Absolute: Charging Slash |
| 1145 | Chopping Kick III | damage only in ours | | replaced here by 2842 Absolute: Chopping Kick |
| 1442 | Ground Slash III | damage only in ours | | replaced here by 4088 Prime: Ground Slash IV |
| 1444 | Deep Ground Slash II | damage only in ours | | replaced here by 2850 Absolute: Deep Ground Slash |
| 2833 | Absolute: Heavy Strike | damage only in ours | | replaced here by 4128 Prime: Heavy Strike III |
| 2834 | Absolute: Spinning Slash | damage only in ours | | replaced here by 4084 Prime: Spinning Slash IV |
| 2836 | Absolute: Ground Smash | damage only in ours | | replaced here by 4091 Prime: Ground Smash IV |
| 2840 | Absolute: Shield Strike | damage only in ours | | replaced here by 4077 Prime: Shield Strike |
| 2843 | Absolute: Counter | damage only in ours | | replaced here by 4069 Prime: Counter |
| 2847 | Absolute: Forward Slash | damage only in ours | | replaced here by 4126 Prime: Forward Slash III |
| 2848 | Absolute: Scars of Dusk | damage only in ours | | replaced here by 4093 Prime: Scars of Dusk III |
| 2849 | Absolute: Ground Slash | damage only in ours | | replaced here by 4088 Prime: Ground Slash IV |
| 2852 | Absolute: Take Down | damage only in ours | | replaced here by 4070 Prime: Take Down |
| 4062 | Succession: Warrior's Spirit | damage only in ours | | in no skill window of the game, and no key starts it; 31 attacks of other skills' pieces have its number |
| 4831 | Succession: Charging Thrust | damage only in ours | | replaced here by 2835 Absolute: Charging Thrust |
| 1722 | Greatsword Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 2851 | Absolute: Ground Roar | hits | tooltip 476% x1; found 476%: 2 | **unexplained** |

Conditions that could not be judged, by the pairs that need them: `not learned(388)` 66.

## Succession forms

A "Succession: ..." skill that nothing starts: the skill of the same name does its damage.

| skill | name | becomes | damage | hits |
|---|---|---|---|---|
| 2835 | Absolute: Charging Thrust | 4831 Succession: Charging Thrust | 1409% x2 | same damage |

4062 Succession: Warrior's Spirit (3032% x1) adds attacks to: Absolute: Slash, Absolute: Deep Ground Slash, Prime: Forward Slash III.

## Left out

63 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 33: replaced by a later version, or the form or a stronger version of a skill
- 15: Awakening only: asks for the awakening weapon or stands in its window
- 9: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Succession versions still in the tables that no skill points to any more, so taken as removed from the game (`removed` in the data file): 6760 Succession: War Cry (no damage), 6761 Succession: Meditation (no damage).

Rage skills ("Black Spirit: ..."), not in this data: 3462 Black Spirit: Pulverize, 3466 Black Spirit: Merciless, 3467 Black Spirit: Slashing the Dead.

Attacks in the class's file whose number is no skill above: 10124 Charge (124), 10127 Taunt (3).

## Notes

- Ground Roar has 2 attacks at one moment for the tooltip's 1 hit. How many can reach one enemy is not found in the files, so their number of hits is `unverified`.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 198 | Shield Push | 0 | 2783% x1 | same | 80, 80 |
| 388 | Severing Thrust | 8 | 3586% x2, 6276% x2 | same | 195, 157, 180, 173 |
| 577 | Ultimate: Ground Smash | 30 | 2121% x3 | same | 201 |
| 715 | Apprehend | 0 | 1517% x1 | same | 73 |
| 1000 | Furious Blow | 9 | 6494% x4, 8119% x2 | other hits than the tooltip's | 157 |
| 1138 | Upper Shield Strike II | 3 | 1325% x2 | same | 89 |
| 1330 | Whirl Smash | 6 | 11971.2% x2 | other hits than the tooltip's | 128 |
| 1722 | Greatsword Training V | 0 | 1784% x1, 1572% x1 | same, with a key held or pressed | 415, 395 |
| 2733 | Seismic Strike | 13 | 9475% x2 | same | 197 |
| 2734 | Frenzied Spear | 12 | 1584% x1, 2775% x2 | same, with a key held or pressed | 120 |
| 2827 | Shield Tide | 13 | 1095% x2, 1648% x2 | same | 52 |
| 2828 | Shield Assault | 9 | 1721% x2, 2426% x2 | same | 166 |
| 2831 | Absolute: Slash | 0 | 1524% x1, 4572% x1 | same, with a key held or pressed | 134, 134 |
| 2832 | Absolute: Charge Counter | 6 | 1570% x2 | same | 20 |
| 2835 | Absolute: Charging Thrust | 6.5 | 1409% x2 | same, with a key held or pressed | 116, 120 |
| 2837 | Absolute: Deep Thrust | 0 | 1013% x2 | same | 158, 149, 85 |
| 2838 | Absolute: Sideways Cut | 0 | 1959% x1 | same | 111, 100 |
| 2839 | Absolute: Charging Slash | 0 | 4613% x1, 4613% x1 | same, with a key held or pressed | 150 |
| 2841 | Absolute: Kick | 5 | 1581% x1 | same | 92, 106, 70, 98 |
| 2842 | Absolute: Chopping Kick | 5 | 568% x2 | same | 89, 61 |
| 2844 | Absolute: Shield Charge | 3 | 1570% x1 | same | 27, 20 |
| 2845 | Absolute: Piercing Spear | 11 | 3214% x1 | same | 118 |
| 2846 | Absolute: Frenzied Dash | 12 | 3942% x2 | same | 96 |
| 2850 | Absolute: Deep Ground Slash | 0 | 3525% x2 | same | 104, 104 |
| 2851 | Absolute: Ground Roar | 0 | 476% x1 | not explained | 98 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 443 |
| 4054 | Dusk Slash | 13 | 2863% x2, 7874% x2 | same | 184, 114 |
| 4055 | Counter Slash | 13 | 2334% x2, 5658% x2 | same | 146, 110 |
| 4068 | Prime: Earth Tremor | 10 | 7315% x3 | same | 164, 139 |
| 4069 | Prime: Counter | 5 | 5343% x2, 5343% x2 | each tooltip line alone | 94, 100 |
| 4070 | Prime: Take Down | 15 | 3676% x1 | same, with a key held or pressed | 61 |
| 4077 | Prime: Shield Strike | 4 | 2783% x1, 2598% x2, 4547% x2 | same, with a key held or pressed | 118, 64, 106, 80 |
| 4078 | Prime: Solar Flare | 5 | 2816% x2 | same | 154 |
| 4079 | Prime: Pulverize | 8 | 2917% x3, 3373% x2 | same | 169 |
| 4084 | Prime: Spinning Slash IV | 5 | 9976% x2 | same | 125, 140, 128, 104 |
| 4088 | Prime: Ground Slash IV | 3 | 3125% x2, 3125% x1 | same, with every max used | 157 |
| 4091 | Prime: Ground Smash IV | 9 | 9643% x2 | same | 179 |
| 4093 | Prime: Scars of Dusk III | 9 | 5647% x2, 7060% x2 | same, with every max used | 196, 157 |
| 4126 | Prime: Forward Slash III | 0 | 5049% x1 | same | 112, 107, 76 |
| 4128 | Prime: Heavy Strike III | 7 | 4572% x2, 4065% x3 | same, with a key held or pressed | 119, 110, 45 |
| 6139 | Elvia: Divided Will | 15 | 7793% x3 | same | 370 |
