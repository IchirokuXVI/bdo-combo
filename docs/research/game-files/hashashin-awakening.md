# Hashashin Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`hashashin-awakening.json`](hashashin-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 63 |
| with damage | 45 |
| hits explained | 45 |
| hits not explained | 0 |
| with ways into other skills | 44 |
| starts | 99 |
| pairs "start of A into B" with a way in | 2612 |
| of them only with a condition that could not be judged | 243 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 220 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../hashashin-awakening/skill-tooltips.json) (S04, 2026-12-22) | 83 of 83 |
| cooldowns | 83 of 83 |
| tooltip lines | 589 the same; 0 only in the game, 0 only in ours |
| key lines | 166 the same; 0 only in the game, 0 only in ours |
| skills with damage | 41 in both; 1 only here, 17 only in ours |
| hits against the tooltip | 37 same; 3 same, with a key held or pressed; 3 same, with every max used; 1 within the tooltip's max, by its summon; 1 each tooltip line alone |
| the time rule against the lengths stored in the class's file | 4207 of 4211 directly, 4 more when counted in steps of 1/100 s; 44 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 24154 of 107219: kind 21 14287, kind 71 5080, word 317 2923, word 75 1068, word 316 979, word 216 885 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 5477 | Shamshir Training X | damage only in ours | | replaced here by 5478 Absolute: Shamshir Training |
| 5492 | Hourglass of Death V | damage only in ours | | replaced here by 5493 Absolute: Hourglass of Death |
| 5498 | Piercing Tornado V | damage only in ours | | replaced here by 5499 Absolute: Piercing Tornado |
| 5503 | Sand Slicer III | damage only in ours | | replaced here by 5504 Absolute: Sand Slicer |
| 5510 | Purge VI | damage only in ours | | replaced here by 5511 Absolute: Purge |
| 5515 | Haladie Throw IV | damage only in ours | | replaced here by 5516 Absolute: Haladie Throw |
| 5522 | Shadow Splitter IV | damage only in ours | | replaced here by 5523 Absolute: Shadow Splitter |
| 5527 | Ridge Reaver IV | damage only in ours | | replaced here by 5528 Absolute: Ridge Reaver |
| 5531 | Tail Cutter III | damage only in ours | | replaced here by 5532 Absolute: Tail Cutter |
| 5538 | Sand Divider V | damage only in ours | | replaced here by 5539 Absolute: Sand Divider |
| 5547 | Chosen Blade V | damage only in ours | | replaced here by 5548 Absolute: Chosen Blade |
| 5567 | Quicksand V | damage only in ours | | replaced here by 5568 Absolute: Quicksand |
| 5588 | Descent V | damage only in ours | | replaced here by 5589 Absolute: Descent |
| 5597 | Aal's Breath III | damage only in ours | | replaced here by 5598 Absolute: Aal's Breath |
| 5602 | Haladie Assault IV | damage only in ours | | replaced here by 5603 Absolute: Haladie Assault |
| 5608 | Aal's Dominion IV | damage only in ours | | replaced here by 5609 Absolute: Aal's Dominion |
| 5614 | Rupture III | damage only in ours | | replaced here by 5615 Absolute: Rupture |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `kind71?(2154,4,1)` 97; `kind21?(1,0,0)` 97; `not learned(5487)` 44; `blocked` 4; `blocked and guard gauge(4,100,0)` 1.

Leaps, taken to land on level ground: 5539 Absolute: Sand Divider, 5637 Flow: Condemnation.

## Left out

45 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 17: replaced by a later version, or the form or a stronger version of a skill
- 15: Succession only
- 10: nothing starts it: a passive or not in use
- 3: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 5559 Black Spirit: Quicksand I, 5560 Black Spirit: Descent I, 5561 Black Spirit: Descent II, 5562 Black Spirit: Descent III, 5563 Black Spirit: Descent IV, 5564 Black Spirit: Descent V, 5565 Black Spirit: Absolute: Descent, 5591 Black Spirit: Quicksand II, 5592 Black Spirit: Quicksand III, 5593 Black Spirit: Quicksand IV, 5594 Black Spirit: Quicksand V, 5595 Black Spirit: Absolute: Quicksand, 5654 Black Spirit: Paradise Surge, 5655 Black Spirit: Serpent's Coil I, 5656 Black Spirit: Serpent's Coil II, 5657 Black Spirit: Serpent's Coil III, 5693 Black Spirit: Prime: Quicksand I, 5694 Black Spirit: Prime: Quicksand II, 5695 Black Spirit: Prime: Quicksand III, 5696 Black Spirit: Prime: Quicksand IV, 5697 Black Spirit: Prime: Descent I, 5698 Black Spirit: Prime: Descent II, 5699 Black Spirit: Prime: Descent III, 5700 Black Spirit: Prime: Descent IV, 5714 Black Spirit: Crown Kick, 5717 Black Spirit: Dune Slash, 5720 Black Spirit: Collapse.

Attacks in the class's file whose number is no skill above: 10124 Charge (52).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 515 |
| 5478 | Absolute: Shamshir Training | 0 | 2473% x1, 2473% x1, 2473% x1, 2473% x1, 2473% x1, 2473% x1 | same, with a key held or pressed | 150, 139 |
| 5487 | Aal's Command | 7 | 2896% x1, 2896% x2, 6516% x2 | same, with every max used | 249, 143 |
| 5493 | Absolute: Hourglass of Death | 10 | 6955% x2 | same | 325, 227, 295 |
| 5499 | Absolute: Piercing Tornado | 8 | 1694% x1 | same, with a key held or pressed | 304, 300 |
| 5504 | Absolute: Sand Slicer | 3 | 1740% x2 | same | 143, 151 |
| 5511 | Absolute: Purge | 8 | 3192% x2 | same | 167, 127, 137 |
| 5516 | Absolute: Haladie Throw | 4 | 2220% x1 | same | 89 |
| 5523 | Absolute: Shadow Splitter | 0 | 1500% x2 | same | 174, 174 |
| 5528 | Absolute: Ridge Reaver | 8 | 3308% x2 | same | 265, 167, 238, 158 |
| 5532 | Absolute: Tail Cutter | 5 | 2648% x2 | same | 190, 190 |
| 5533 | Mirage | 5 | 5427% x1 | same | 149, 125 |
| 5539 | Absolute: Sand Divider | 3 | 2070% x2 | same | 225 |
| 5548 | Absolute: Chosen Blade | 13 | 1757% x7 | same | 280, 236, 245 |
| 5568 | Absolute: Quicksand | 12 | 1073% x11 | same | 322 |
| 5589 | Absolute: Descent | 12 | 3090% x2, 3090% x2 | same | 221 |
| 5598 | Absolute: Aal's Breath | 20 | 1840% x12 | within the tooltip's max, by its summon | 305 |
| 5603 | Absolute: Haladie Assault | 6 | 1828% x2, 1828% x2 | same | 207 |
| 5604 | Arid Assault | 13 | 1233% x3 | same | 255 |
| 5609 | Absolute: Aal's Dominion | 6 | 2585% x2 | same | 144, 142 |
| 5615 | Absolute: Rupture | 5 | 3768% x2, 3894% x2 | same | 170, 174 |
| 5617 | Flow: Sand Warp | 1.5 | 1428% x1 | same | 163 |
| 5618 | Constriction | 18 | 1023% x3, 1023% x1 | same | 232, 140, 195 |
| 5624 | Dual Glaives Training V | 0 | 1428% x1, 1428% x3, 1428% x1, 1428% x1, 1428% x3 | each tooltip line alone | 165, 163, 157 |
| 5628 | Inquisition IV | 4 | 6204% x1 | same | 166, 178 |
| 5632 | Sin Splitter IV | 6 | 5111% x1 | same, with every max used | 205, 208, 185, 199, 191 |
| 5636 | Ensnaring Sands IV | 7 | 3406% x2, 3406% x6, 5956% x2 | same | 488, 485, 429 |
| 5637 | Flow: Condemnation | 7 | 9405% x2 | same | 234, 225 |
| 5640 | Dune Slash III | 6 | 3938% x2, 3938% x2 | same | 228, 187 |
| 5641 | Flow: Dune Strike | 0 | 8277% x2 | same | 209, 197 |
| 5644 | Collapse III | 6 | 4498% x2, 7496% x2 | same | 244, 205, 212, 174, 139 |
| 5647 | Serpent's Coil III | 10 | 5575% x1, 5575% x1 | same, with every max used | 340, 319, 324, 303 |
| 5649 | Crown Kick | 6 | 4667% x2, 4667% x2 | same | 147, 134, 162, 176 |
| 5650 | Piercing Fang | 5 | 3125% x2 | same | 165, 177, 208, 152, 199, 146 |
| 5651 | Retribution | 5 | 2762% x5, 5606% x2 | same | 274, 282 |
| 5652 | Paradise Surge | 18 | 1816% x2 | same | 273, 277, 224 |
| 5653 | Flow: Voracity | 0 | 10185% x2 | same | 319, 319 |
| 5710 | Prophecy Blade | 7 | 4779% x3, 5833% x2 | same | 225 |
| 5711 | Dominion Slash | 7 | 5909% x2, 6450% x2 | same | 230 |
| 5712 | Aal's Mirage | 0 | 5427% x1 | same | 149, 149 |
| 5713 | Mirage Assault | 20 | 7740% x2 | same | 143 |
| 6117 | Shadow Slicer | 16 | 2704% x1, 2704% x1 | same | 147 |
| 6118 | Sand Tornado | 16 | 2610% x2 | same, with a key held or pressed | 38 |
| 6137 | Elvia: Twisted Authority | 15 | 11790% x2 | same | 170 |
| 6470 | Silent Breach | 4 | 5998% x2 | same | 129, 137, 142 |
