# Warrior Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`warrior-awakening.json`](warrior-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 77 |
| with damage | 54 |
| hits explained | 52 |
| hits not explained | 2 |
| with ways into other skills | 54 |
| starts | 91 |
| pairs "start of A into B" with a way in | 2325 |
| of them only with a condition that could not be judged | 59 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 223 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../warrior-awakening/skill-tooltips.json) (S04, 2026-12-22) | 97 of 97 |
| cooldowns | 97 of 97 |
| tooltip lines | 599 the same; 2 only in the game, 2 only in ours |
| key lines | 227 the same; 0 only in the game, 0 only in ours |
| skills with damage | 46 in both; 1 only here, 21 only in ours |
| hits against the tooltip | 40 same; 8 same, with a key held or pressed; 2 other hits than the tooltip's; 2 not explained; 1 same, line by line; 1 same, with every max used |
| the time rule against the lengths stored in the class's file | 4077 of 4081 directly, 4 more when counted in steps of 1/100 s; 36 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 13271 of 123937: kind 21 12872, word 216 398, word 75 1 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 113 | Slash X | damage only in ours | | replaced here by 2831 Absolute: Slash |
| 219 | Ground Roar IV | damage only in ours | | replaced here by 2851 Absolute: Ground Roar |
| 306 | Shield Charge II | damage only in ours | | replaced here by 2844 Absolute: Shield Charge |
| 353 | Counter III | damage only in ours | | replaced here by 2843 Absolute: Counter |
| 385 | Scars of Dusk | damage only in ours | | replaced here by 2848 Absolute: Scars of Dusk |
| 589 | Frenzied Dash | damage only in ours | | replaced here by 2846 Absolute: Frenzied Dash |
| 590 | Piercing Spear | damage only in ours | | replaced here by 2845 Absolute: Piercing Spear |
| 705 | Forward Slash IV | damage only in ours | | replaced here by 2847 Absolute: Forward Slash |
| 1030 | Kick | damage only in ours | | replaced here by 2841 Absolute: Kick |
| 1079 | Deep Thrust III | damage only in ours | | replaced here by 2837 Absolute: Deep Thrust |
| 1082 | Take Down IV | damage only in ours | | replaced here by 2852 Absolute: Take Down |
| 1085 | Heavy Strike IV | damage only in ours | | replaced here by 2833 Absolute: Heavy Strike |
| 1129 | Spinning Slash IV | damage only in ours | | replaced here by 2834 Absolute: Spinning Slash |
| 1132 | Charging Thrust IV | damage only in ours | | replaced here by 2835 Absolute: Charging Thrust |
| 1135 | Ground Smash IV | damage only in ours | | replaced here by 2836 Absolute: Ground Smash |
| 1137 | Shield Strike III | damage only in ours | | replaced here by 2840 Absolute: Shield Strike |
| 1141 | Sideways Cut IV | damage only in ours | | replaced here by 2838 Absolute: Sideways Cut |
| 1143 | Charging Slash III | damage only in ours | | replaced here by 2839 Absolute: Charging Slash |
| 1145 | Chopping Kick III | damage only in ours | | replaced here by 2842 Absolute: Chopping Kick |
| 1442 | Ground Slash III | damage only in ours | | replaced here by 2849 Absolute: Ground Slash |
| 1444 | Deep Ground Slash II | damage only in ours | | replaced here by 2850 Absolute: Deep Ground Slash |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 2843 | Absolute: Counter | hits | tooltip 1436% x2, 1436% x1, 1652% x2; found 1436%: 2; 1652%: 1 | **unexplained** |
| 2851 | Absolute: Ground Roar | hits | tooltip 476% x1; found 476%: 2 | **unexplained** |

Left out of the table: 2 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(388)` 59.

## Left out

45 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 22: replaced by a later version, or the form or a stronger version of a skill
- 15: Succession only
- 8: nothing starts it: a passive or not in use

Rage skills ("Black Spirit: ..."), not in this data: 3462 Black Spirit: Pulverize, 3466 Black Spirit: Merciless, 3467 Black Spirit: Slashing the Dead.

Attacks in the class's file whose number is no skill above: 10124 Charge (124), 10127 Taunt (3).

## Notes

- Absolute: Ground Roar has 2 attacks at one moment for the tooltip's 1 hit. How many can reach one enemy is not found in the files, so their number of hits is `unverified`.
- Absolute: Counter: the Energy Counter has 1 attack in the file (1652%), 2 in the tooltip; the Spin Counter 2 in the file, 1 in the tooltip.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 198 | Shield Push | 0 | 882% x1 | same | 80, 80, 80 |
| 313 | Jump Slash | 0 | 2464% x2 | same | 151, 102 |
| 388 | Severing Thrust | 8 | 3586% x2, 6276% x2 | same | 195, 173, 157, 180 |
| 577 | Ultimate: Ground Smash | 30 | 2121% x3 | same | 201 |
| 715 | Apprehend | 0 | 1517% x1 | same | 73 |
| 1000 | Furious Blow | 9 | 1049.9% x4, 2439.1% x2 | other hits than the tooltip's | 154 |
| 1138 | Upper Shield Strike II | 3 | 1325% x2 | same | 89 |
| 1330 | Whirl Smash | 6 | 2956.8% x2 | other hits than the tooltip's | 154 |
| 1722 | Greatsword Training V | 0 | 1784% x1, 1572% x1 | same, with a key held or pressed | 415, 395, 415 |
| 1728 | Balance Strike III | 5 | 5063% x2 | same | 69 |
| 1729 | Flow: Hilt Strike | 0 | 4205% x2 | same | 207, 182 |
| 1730 | Flow: Knee Kick | 5 | 3905% x2 | same | 188, 209, 227 |
| 1736 | Solar Flare IV | 5 | 4700% x2 | same | 325 |
| 1737 | Flow: Overwhelm | 6 | 4614% x2 | same | 269 |
| 1738 | Flow: Slashing the Dead | 6 | 5601% x2, 9228% x2 | same | 360, 345 |
| 1748 | Flow: Armor Break | 5 | 4949% x2 | same | 266, 245 |
| 1753 | Pulverize III | 8 | 4366% x3 | same | 369, 368 |
| 1754 | Flow: Tempest | 8 | 4366% x3 | same | 337 |
| 1755 | Flow: Ankle Break | 7 | 5043% x2 | same | 445, 361 |
| 1758 | Flow: Reckless Blow | 10 | 7604% x2, 12601% x2 | same, line by line | 360, 357 |
| 1762 | Grave Digging IV | 8 | 5601% x2, 9228% x2 | same | 400, 386 |
| 1768 | Merciless IV | 5 | 5089% x2 | same | 339 |
| 2733 | Seismic Strike | 13 | 9475% x2 | same | 197 |
| 2734 | Frenzied Spear | 12 | 1584% x1, 2775% x2 | same, with a key held or pressed | 120 |
| 2827 | Shield Tide | 13 | 1095% x2, 1648% x2 | same | 52 |
| 2828 | Shield Assault | 9 | 1721% x2, 2426% x2 | same | 166 |
| 2831 | Absolute: Slash | 0 | 1524% x1, 4572% x1 | same, with a key held or pressed | 134 |
| 2832 | Absolute: Charge Counter | 6 | 1570% x2 | same | 20 |
| 2833 | Absolute: Heavy Strike | 0 | 801% x2, 1202% x2 | same, with a key held or pressed | 119, 110, 131 |
| 2834 | Absolute: Spinning Slash | 0 | 2464% x2 | same | 125, 95, 154 |
| 2835 | Absolute: Charging Thrust | 6.5 | 1409% x2 | same, with a key held or pressed | 116, 120 |
| 2836 | Absolute: Ground Smash | 10 | 2904% x2 | same | 179 |
| 2837 | Absolute: Deep Thrust | 0 | 1013% x2 | same | 158, 149, 85 |
| 2838 | Absolute: Sideways Cut | 0 | 1959% x1 | same | 111 |
| 2839 | Absolute: Charging Slash | 0 | 4613% x1, 4613% x1 | same, with a key held or pressed | 150 |
| 2840 | Absolute: Shield Strike | 0 | 882% x2, 1765% x1 | same, with a key held or pressed | 118, 68, 80 |
| 2841 | Absolute: Kick | 5 | 1581% x1 | same | 92, 106, 70, 98 |
| 2842 | Absolute: Chopping Kick | 5 | 568% x2 | same | 89, 61 |
| 2843 | Absolute: Counter | 9 | 1436% x2, 1436% x1, 1652% x2 | not explained | 89, 67 |
| 2844 | Absolute: Shield Charge | 3 | 1570% x1 | same | 27, 20 |
| 2845 | Absolute: Piercing Spear | 11 | 3214% x1 | same | 118 |
| 2846 | Absolute: Frenzied Dash | 12 | 3942% x2 | same | 96 |
| 2847 | Absolute: Forward Slash | 0 | 1356% x2 | same | 99, 112 |
| 2848 | Absolute: Scars of Dusk | 10 | 913% x2, 2121% x2 | same, with every max used | 213 |
| 2849 | Absolute: Ground Slash | 0 | 1578% x2 | same | 151 |
| 2850 | Absolute: Deep Ground Slash | 0 | 3525% x2 | same | 104 |
| 2851 | Absolute: Ground Roar | 0 | 476% x1 | not explained | 98 |
| 2852 | Absolute: Take Down | 15 | 2931% x1 | same, with a key held or pressed | 60, 62 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 443 |
| 4054 | Dusk Slash | 13 | 2863% x2, 7874% x2 | same | 184, 114 |
| 4055 | Counter Slash | 13 | 2334% x2, 5658% x2 | same | 146, 110 |
| 4839 | Frenzied Strikes III | 6 | 4052% x2, 4052% x2, 10434% x2 | same | 428 |
| 6139 | Elvia: Divided Will | 15 | 7793% x3 | same | 370 |
| 6463 | Chain: Heaven's Cleave | 5 | 5493% x1, 5493% x2 | same | 319, 319 |
