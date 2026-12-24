# Hashashin Succession from the game's files

Checked: 2026-12-24. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`hashashin-succession.json`](hashashin-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 45 |
| with damage | 29 |
| hits explained | 29 |
| hits not explained | 0 |
| with ways into other skills | 29 |
| starts | 49 |
| pairs "start of A into B" with a way in | 1166 |
| of them only with a condition that could not be judged | 44 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 220 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../hashashin-succession/skill-tooltips.json) (S04, 2026-12-22) | 82 of 82 |
| cooldowns | 82 of 82 |
| tooltip lines | 593 the same; 0 only in the game, 0 only in ours |
| key lines | 157 the same; 0 only in the game, 0 only in ours |
| skills with damage | 27 in both; 2 only here, 31 only in ours |
| hits against the tooltip | 23 same; 3 same, with a key held or pressed; 1 same, with every max used; 1 each tooltip line alone; 1 within the tooltip's max, by its summon |
| the time rule against the lengths stored in the class's file | 4153 of 4157 directly, 4 more when counted in steps of 1/100 s; 44 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 24154 of 107219: kind 21 14287, kind 71 5080, word 317 2923, word 75 1068, word 316 979, word 216 885 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 5477 | Shamshir Training X | damage only in ours | | replaced here by 5478 Absolute: Shamshir Training |
| 5492 | Hourglass of Death V | damage only in ours | | replaced here by 5493 Absolute: Hourglass of Death |
| 5498 | Piercing Tornado V | damage only in ours | | replaced here by 5665 Prime: Piercing Tornado |
| 5499 | Absolute: Piercing Tornado | damage only in ours | | replaced here by 5665 Prime: Piercing Tornado |
| 5503 | Sand Slicer III | damage only in ours | | replaced here by 5676 Prime: Sand Slicer III |
| 5504 | Absolute: Sand Slicer | damage only in ours | | replaced here by 5676 Prime: Sand Slicer III |
| 5510 | Purge VI | damage only in ours | | replaced here by 5673 Prime: Purge III |
| 5511 | Absolute: Purge | damage only in ours | | replaced here by 5673 Prime: Purge III |
| 5515 | Haladie Throw IV | damage only in ours | | replaced here by 5516 Absolute: Haladie Throw |
| 5522 | Shadow Splitter IV | damage only in ours | | replaced here by 5523 Absolute: Shadow Splitter |
| 5527 | Ridge Reaver IV | damage only in ours | | replaced here by 5679 Prime: Ridge Reaver III |
| 5528 | Absolute: Ridge Reaver | damage only in ours | | replaced here by 5679 Prime: Ridge Reaver III |
| 5531 | Tail Cutter III | damage only in ours | | replaced here by 5532 Absolute: Tail Cutter |
| 5538 | Sand Divider V | damage only in ours | | replaced here by 5539 Absolute: Sand Divider |
| 5547 | Chosen Blade V | damage only in ours | | replaced here by 5683 Prime: Chosen Blade IV |
| 5548 | Absolute: Chosen Blade | damage only in ours | | replaced here by 5683 Prime: Chosen Blade IV |
| 5567 | Quicksand V | damage only in ours | | replaced here by 5687 Prime: Quicksand IV |
| 5568 | Absolute: Quicksand | damage only in ours | | replaced here by 5687 Prime: Quicksand IV |
| 5588 | Descent V | damage only in ours | | replaced here by 5691 Prime: Descent IV |
| 5589 | Absolute: Descent | damage only in ours | | replaced here by 5691 Prime: Descent IV |
| 5597 | Aal's Breath III | damage only in ours | | replaced here by 5667 Prime: Aal's Breath |
| 5598 | Absolute: Aal's Breath | damage only in ours | | replaced here by 5667 Prime: Aal's Breath |
| 5602 | Haladie Assault IV | damage only in ours | | replaced here by 5603 Absolute: Haladie Assault |
| 5608 | Aal's Dominion IV | damage only in ours | | replaced here by 5666 Prime: Aal's Dominion |
| 5609 | Absolute: Aal's Dominion | damage only in ours | | replaced here by 5666 Prime: Aal's Dominion |
| 5614 | Rupture III | damage only in ours | | replaced here by 5615 Absolute: Rupture |
| 5628 | Inquisition IV | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 5632 | Sin Splitter IV | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 5703 | Succession: Haladie Assault | damage only in ours | | replaced here by 5603 Absolute: Haladie Assault |
| 7151 | Succession: Hourglass of Defiance | damage only in ours | | replaced here by 5611 Hourglass of Defiance III |
| 7152 | Succession: Hourglass of Death | damage only in ours | | replaced here by 5493 Absolute: Hourglass of Death |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 5624 | Dual Glaives Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 5493 | Absolute: Hourglass of Death | hits of Succession: Hourglass of Death | tooltip 100% x2; found 100%: none | **unexplained**: no attack and no condition in the class's file names the Succession skill, and its tooltip says only 100%; the data keeps both damages |

Conditions that could not be judged, by the pairs that need them: `not learned(5487)` 44.

Leaps, taken to land on level ground: 5539 Absolute: Sand Divider.

## Succession forms

A "Succession: ..." skill that nothing starts: the skill of the same name does its damage.

| skill | name | becomes | damage | hits |
|---|---|---|---|---|
| 5493 | Absolute: Hourglass of Death | 7152 Succession: Hourglass of Death | 100% x2 | no attack found |
| 5603 | Absolute: Haladie Assault | 5703 Succession: Haladie Assault | 1828% x2, 1828% x2 | same damage |
| 5611 | Hourglass of Defiance III | 7151 Succession: Hourglass of Defiance | 2431% x2 | same |

## Left out

63 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 27: replaced by a later version, or the form or a stronger version of a skill
- 19: Awakening only: asks for the awakening weapon or stands in its window
- 11: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 5559 Black Spirit: Quicksand I, 5560 Black Spirit: Descent I, 5561 Black Spirit: Descent II, 5562 Black Spirit: Descent III, 5563 Black Spirit: Descent IV, 5564 Black Spirit: Descent V, 5565 Black Spirit: Absolute: Descent, 5591 Black Spirit: Quicksand II, 5592 Black Spirit: Quicksand III, 5593 Black Spirit: Quicksand IV, 5594 Black Spirit: Quicksand V, 5595 Black Spirit: Absolute: Quicksand, 5654 Black Spirit: Paradise Surge, 5655 Black Spirit: Serpent's Coil I, 5656 Black Spirit: Serpent's Coil II, 5657 Black Spirit: Serpent's Coil III, 5693 Black Spirit: Prime: Quicksand I, 5694 Black Spirit: Prime: Quicksand II, 5695 Black Spirit: Prime: Quicksand III, 5696 Black Spirit: Prime: Quicksand IV, 5697 Black Spirit: Prime: Descent I, 5698 Black Spirit: Prime: Descent II, 5699 Black Spirit: Prime: Descent III, 5700 Black Spirit: Prime: Descent IV, 5714 Black Spirit: Crown Kick, 5717 Black Spirit: Dune Slash, 5720 Black Spirit: Collapse.

Attacks in the class's file whose number is no skill above: 10124 Charge (52).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 515 |
| 5478 | Absolute: Shamshir Training | 0 | 2473% x1, 2473% x1, 2473% x1, 2473% x1, 2473% x1, 2473% x1 | same, with a key held or pressed | 150, 139 |
| 5487 | Aal's Command | 7 | 2896% x1, 2896% x2, 6516% x2 | same, with every max used | 249, 143 |
| 5493 | Absolute: Hourglass of Death | 10 | 6955% x2 | same | 325, 295, 227 |
| 5516 | Absolute: Haladie Throw | 4 | 2220% x1 | same | 89 |
| 5523 | Absolute: Shadow Splitter | 0 | 1500% x2 | same | 174, 174 |
| 5532 | Absolute: Tail Cutter | 5 | 2648% x2 | same | 190, 190 |
| 5539 | Absolute: Sand Divider | 3 | 2070% x2 | same | 225 |
| 5603 | Absolute: Haladie Assault | 6 | 1828% x2, 1828% x2 | same | 207 |
| 5615 | Absolute: Rupture | 5 | 3768% x2, 3894% x2 | same | 170, 174 |
| 5624 | Dual Glaives Training V | 0 | 1428% x1, 1428% x3, 1428% x1, 1428% x1, 1428% x3 | each tooltip line alone | 165, 163 |
| 5665 | Prime: Piercing Tornado | 8 | 4174% x1 | same, with a key held or pressed | 304, 300 |
| 5666 | Prime: Aal's Dominion | 6 | 7218% x2 | same | 138 |
| 5667 | Prime: Aal's Breath | 20 | 800% x1, 1840% x1 | within the tooltip's max, by its summon | 337 |
| 5669 | Prime: Dune Slash | 7 | 5089% x1, 5089% x1, 5320% x2 | same | 297, 124, 142 |
| 5670 | Prime: Binding Spirals | 10 | 3069% x1, 3069% x1, 3263% x2 | same | 219 |
| 5673 | Prime: Purge III | 7 | 8576% x2 | same | 127, 136, 97, 131 |
| 5676 | Prime: Sand Slicer III | 3 | 5429% x2 | same | 142 |
| 5679 | Prime: Ridge Reaver III | 7 | 9502% x2 | same | 220, 167, 220, 158 |
| 5683 | Prime: Chosen Blade IV | 7 | 4927% x7 | same | 280, 236, 245 |
| 5687 | Prime: Quicksand IV | 12 | 4320% x11 | same | 268 |
| 5691 | Prime: Descent IV | 12 | 10565% x2, 10565% x2 | same | 226, 208 |
| 5710 | Prophecy Blade | 7 | 4779% x3, 5833% x2 | same | 225 |
| 5711 | Dominion Slash | 7 | 5909% x2, 6450% x2 | same | 230 |
| 5712 | Aal's Mirage | 0 | 5427% x1 | same | 149 |
| 5713 | Mirage Assault | 20 | 7740% x2 | same | 143 |
| 6117 | Shadow Slicer | 16 | 2704% x1, 2704% x1 | same | 147 |
| 6118 | Sand Tornado | 16 | 2610% x2 | same, with a key held or pressed | 38 |
| 6137 | Elvia: Twisted Authority | 15 | 11790% x2 | same | 170 |
