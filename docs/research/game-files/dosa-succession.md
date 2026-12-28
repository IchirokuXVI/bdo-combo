# Dosa Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`dosa-succession.json`](dosa-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 48 |
| with damage | 37 |
| hits explained | 37 |
| hits not explained | 0 |
| with ways into other skills | 37 |
| starts | 75 |
| pairs "start of A into B" with a way in | 2220 |
| of them only with a condition that could not be judged | 451 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 205 the same class, 0 another class, 46 not in ours |
| names, against [`skill-tooltips.json`](../dosa-succession/skill-tooltips.json) (S04, 2026-12-22) | 83 of 83 |
| cooldowns | 83 of 83 |
| tooltip lines | 683 the same; 0 only in the game, 0 only in ours |
| key lines | 172 the same; 0 only in the game, 0 only in ours |
| skills with damage | 26 in both; 3 only here, 31 only in ours |
| hits against the tooltip | 21 same; 6 same, with a key held or pressed; 6 same, with every max used; 2 same, line by line; 1 same, line by line, by its summon; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 3987 of 3991 directly, 4 more when counted in steps of 1/100 s; 27 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 21673 of 78214: kind 21 21294, word 216 379 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 8610 | Taehak Way of Hwando X | damage only in ours | | replaced here by 8611 Absolute: Taehak Way of Hwando |
| 8614 | Cloudveil III | damage only in ours | | replaced here by 8714 Prime: Cloudveil |
| 8615 | Absolute: Cloudveil | damage only in ours | | replaced here by 8714 Prime: Cloudveil |
| 8617 | Downpour II | damage only in ours | | replaced here by 8618 Absolute: Downpour |
| 8620 | Flow: Blinding Slash II | damage only in ours | | replaced here by 8715 Prime: Flow: Blinding Slash |
| 8621 | Absolute: Flow: Blinding Slash | damage only in ours | | replaced here by 8715 Prime: Flow: Blinding Slash |
| 8624 | Flow: Rising Slash II | damage only in ours | | replaced here by 8719 Prime: Flow: Rising Slash III |
| 8625 | Absolute: Flow: Rising Slash | damage only in ours | | replaced here by 8719 Prime: Flow: Rising Slash III |
| 8628 | Flow: Twin Slash II | damage only in ours | | replaced here by 8722 Prime: Flow: Twin Slash III |
| 8629 | Absolute: Flow: Twin Slash | damage only in ours | | replaced here by 8722 Prime: Flow: Twin Slash III |
| 8634 | Fog Cleave III | damage only in ours | | replaced here by 8725 Prime: Fog Cleave III |
| 8635 | Absolute: Fog Cleave | damage only in ours | | replaced here by 8725 Prime: Fog Cleave III |
| 8637 | Deep Haze II | damage only in ours | | replaced here by 8638 Absolute: Deep Haze |
| 8641 | Blade Waltz II | damage only in ours | | replaced here by 8642 Absolute: Blade Waltz |
| 8646 | Winter Squall IV | damage only in ours | | replaced here by 8729 Prime: Winter Squall IV |
| 8647 | Absolute: Winter Squall | damage only in ours | | replaced here by 8729 Prime: Winter Squall IV |
| 8651 | Summer Breeze IV | damage only in ours | | replaced here by 8733 Prime: Summer Breeze IV |
| 8652 | Absolute: Summer Breeze | damage only in ours | | replaced here by 8733 Prime: Summer Breeze IV |
| 8655 | Fogbloom III | damage only in ours | | replaced here by 8656 Absolute: Fogbloom |
| 8660 | Autumnal Blitz IV | damage only in ours | | replaced here by 8738 Prime: Autumnal Blitz |
| 8661 | Absolute: Autumnal Blitz | damage only in ours | | replaced here by 8738 Prime: Autumnal Blitz |
| 8663 | Cloudspire II | damage only in ours | | replaced here by 8716 Prime: Cloudspire |
| 8664 | Absolute: Cloudspire | damage only in ours | | replaced here by 8716 Prime: Cloudspire |
| 8669 | Taeguk IV | damage only in ours | | replaced here by 8737 Prime: Taeguk IV |
| 8670 | Absolute: Taeguk | damage only in ours | | replaced here by 8737 Prime: Taeguk IV |
| 8673 | Spring Frost III | damage only in ours | | replaced here by 8739 Prime: Spring Frost |
| 8674 | Absolute: Spring Frost | damage only in ours | | replaced here by 8739 Prime: Spring Frost |
| 8677 | Cloud Shield III | damage only in ours | | replaced here by 8678 Absolute: Cloud Shield |
| 8685 | Airy Piercer II | damage only in ours | | replaced here by 8686 Absolute: Airy Piercer |
| 8785 | Wood: Bend IV | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 8831 | Succession: Airy Piercer | damage only in ours | | replaced here by 8686 Absolute: Airy Piercer |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 8775 | Enlightened Blade Mastery V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 8830 |  | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 380; `not learned(8631)` 71.

## Succession forms

A "Succession: ..." skill that nothing starts: the skill of the same name does its damage.

| skill | name | becomes | damage | hits |
|---|---|---|---|---|
| 8686 | Absolute: Airy Piercer | 8831 Succession: Airy Piercer | 8841% x2 | same |

8745 Prime: Unsa's Heir (no damage line) adds attacks to: Chain: Shade Slash, Chain: Ricochet, Flow: Fog Scatter, Absolute: Blade Waltz, Absolute: Fogbloom, Prime: Cloud General, Prime: Cloudspire, Prime: Flow: Rising Slash III.

## Left out

68 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 30: replaced by a later version, or the form or a stronger version of a skill
- 21: Awakening only: asks for the awakening weapon or stands in its window
- 10: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen
- 1: a passive that adds attacks to other skills: passives

Rage skills ("Black Spirit: ..."), not in this data: 8746 Black Spirit: Spring Frost I, 8747 Black Spirit: Spring Frost II, 8748 Black Spirit: Spring Frost III, 8749 Black Spirit: Absolute: Spring Frost, 8750 Black Spirit: Prime: Spring Frost, 8751 Black Spirit: Taeguk I, 8752 Black Spirit: Taeguk II, 8753 Black Spirit: Taeguk III, 8754 Black Spirit: Taeguk IV, 8755 Black Spirit: Absolute: Taeguk, 8756 Black Spirit: Prime: Taeguk I, 8757 Black Spirit: Prime: Taeguk II, 8758 Black Spirit: Prime: Taeguk III, 8759 Black Spirit: Prime: Taeguk IV, 8811 Black Spirit: Sundering Sweep, 8815 Black Spirit: Earth: Till I, 8816 Black Spirit: Earth: Till II, 8817 Black Spirit: Earth: Till III, 8818 Black Spirit: Earth: Till IV, 8819 Black Spirit: Fire: Blaze, 8820 Black Spirit: Water: Current, 8821 Black Spirit: Wood: Bend.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 544 |
| 8611 | Absolute: Taehak Way of Hwando | 0 | 1904% x1, 1904% x1, 1904% x1, 1904% x1, 1904% x1 | same, with a key held or pressed | 302, 280, 258 |
| 8618 | Absolute: Downpour | 4 | 2005% x2 | same | 334 |
| 8622 | Chain: Shade Slash | 0 | 7160% x3 | same | 281 |
| 8626 | Chain: Ricochet | 0 | 7348% x3 | same | 356 |
| 8630 | Chain: Final Slash | 0 | 6448% x5 | same | 226 |
| 8631 | Morning Fog | 10 | 9097% x1 | same, with every max used | 275, 293 |
| 8638 | Absolute: Deep Haze | 5 | 2109% x1, 2109% x2 | same | 242, 226 |
| 8639 | Flow: Fog Scatter | 0 | 4218% x2 | same | 212 |
| 8642 | Absolute: Blade Waltz | 5 | 3117% x2, 3117% x2, 3117% x2 | same, with a key held or pressed | 340, 366 |
| 8656 | Absolute: Fogbloom | 7 | 4017% x1, 4017% x2 | same | 327, 304, 319 |
| 8665 | Flow: Virga Shaft | 6 | 648% x1 | same, line by line, by its summon | 440, 438 |
| 8678 | Absolute: Cloud Shield | 10 | 4852% x1, 4852% x2, 648% x1 | same, line by line | 178, 157 |
| 8679 | Stratus Shift | 2 | 1904% x1 | same | 290 |
| 8680 | Flow: Cloud Drift | 2 | 1904% x1 | same | 223, 221 |
| 8681 | Flow: Velum Slash | 3 | 1568% x2 | same | 392 |
| 8686 | Absolute: Airy Piercer | 0 | 5052% x2 | same | 210 |
| 8712 | Prime: Wind Shear | 2 | 1904% x1 | same | 190, 190, 190, 190 |
| 8713 | Prime: Cloud General | 6 | 3683% x2 | same | 304, 284 |
| 8714 | Prime: Cloudveil | 4 | 6616% x1, 6616% x2, 6616% x1, 6616% x2 | same, with a key held or pressed | 297, 268 |
| 8715 | Prime: Flow: Blinding Slash | 3 | 7160% x1, 7160% x2 | same | 258, 258, 254 |
| 8716 | Prime: Cloudspire | 7 | 3224% x1, 3224% x2, 648% x1 | same, line by line | 298, 283 |
| 8719 | Prime: Flow: Rising Slash III | 4 | 7348% x1 | same, with a key held or pressed | 384, 384 |
| 8722 | Prime: Flow: Twin Slash III | 3 | 6448% x1, 6448% x2 | same | 263, 263, 242 |
| 8725 | Prime: Fog Cleave III | 6 | 5957% x1, 5957% x2, 7593% x1 | same, with a key held or pressed | 309, 280, 297 |
| 8729 | Prime: Winter Squall IV | 14 | 2962% x4, 8783% x2, 6333% x3 | same | 370, 352, 358 |
| 8733 | Prime: Summer Breeze IV | 10 | 4140% x1, 4140% x2, 8174% x2 | same | 485, 395, 413 |
| 8737 | Prime: Taeguk IV | 14 | 4208% x1, 11210% x2 | same, with every max used | 506, 404, 422 |
| 8738 | Prime: Autumnal Blitz | 14 | 2188% x1, 11124% x2 | same, with every max used | 445, 409 |
| 8739 | Prime: Spring Frost | 10 | 3711% x1, 10781% x2 | same, with every max used | 350, 325 |
| 8760 | Flow: Oblique Cleave | 5 | 5957% x3 | within the tooltip's max | 323, 331 |
| 8761 | Dual Slash | 6 | 6733% x1, 6733% x2 | same | 366, 369 |
| 8762 | Fogfall | 8 | 5030% x1 | same, with every max used | 318, 306 |
| 8764 | Reverse: Blade Waltz | 6 | 6832% x1, 6832% x2 | same | 347, 338 |
| 8767 | Prime: Four Seasons | 14 | 2600% x1, 11289% x2 | same, with every max used | 623, 511, 494, 391 |
| 8775 | Enlightened Blade Mastery V | 0 | 1872% x1, 1872% x1, 1872% x1, 1872% x1 | same, with a key held or pressed | 202 |
| 8830 |  | 15 | 5376% x2, 5376% x2 | same | 353 |
