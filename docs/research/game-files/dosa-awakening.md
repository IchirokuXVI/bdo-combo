# Dosa Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`dosa-awakening.json`](dosa-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 65 |
| with damage | 52 |
| hits explained | 51 |
| hits not explained | 1 |
| with ways into other skills | 52 |
| starts | 107 |
| pairs "start of A into B" with a way in | 2903 |
| of them only with a condition that could not be judged | 610 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 205 the same class, 0 another class, 46 not in ours |
| names, against [`skill-tooltips.json`](../dosa-awakening/skill-tooltips.json) (S04, 2026-12-22) | 90 of 90 |
| cooldowns | 90 of 90 |
| tooltip lines | 682 the same; 0 only in the game, 0 only in ours |
| key lines | 177 the same; 0 only in the game, 0 only in ours |
| skills with damage | 39 in both; 2 only here, 19 only in ours |
| hits against the tooltip | 28 same; 11 same, with every max used; 7 same, with a key held or pressed; 3 same, line by line; 1 not explained; 1 same, line by line, by its summon; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 3987 of 3991 directly, 4 more when counted in steps of 1/100 s; 27 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 21673 of 78214: kind 21 21294, word 216 379 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 8610 | Taehak Way of Hwando X | damage only in ours | | replaced here by 8611 Absolute: Taehak Way of Hwando |
| 8614 | Cloudveil III | damage only in ours | | replaced here by 8615 Absolute: Cloudveil |
| 8617 | Downpour II | damage only in ours | | replaced here by 8618 Absolute: Downpour |
| 8620 | Flow: Blinding Slash II | damage only in ours | | replaced here by 8621 Absolute: Flow: Blinding Slash |
| 8624 | Flow: Rising Slash II | damage only in ours | | replaced here by 8625 Absolute: Flow: Rising Slash |
| 8628 | Flow: Twin Slash II | damage only in ours | | replaced here by 8629 Absolute: Flow: Twin Slash |
| 8634 | Fog Cleave III | damage only in ours | | replaced here by 8635 Absolute: Fog Cleave |
| 8637 | Deep Haze II | damage only in ours | | replaced here by 8638 Absolute: Deep Haze |
| 8641 | Blade Waltz II | damage only in ours | | replaced here by 8642 Absolute: Blade Waltz |
| 8646 | Winter Squall IV | damage only in ours | | replaced here by 8647 Absolute: Winter Squall |
| 8651 | Summer Breeze IV | damage only in ours | | replaced here by 8652 Absolute: Summer Breeze |
| 8655 | Fogbloom III | damage only in ours | | replaced here by 8656 Absolute: Fogbloom |
| 8660 | Autumnal Blitz IV | damage only in ours | | replaced here by 8661 Absolute: Autumnal Blitz |
| 8663 | Cloudspire II | damage only in ours | | replaced here by 8664 Absolute: Cloudspire |
| 8669 | Taeguk IV | damage only in ours | | replaced here by 8670 Absolute: Taeguk |
| 8673 | Spring Frost III | damage only in ours | | replaced here by 8674 Absolute: Spring Frost |
| 8677 | Cloud Shield III | damage only in ours | | replaced here by 8678 Absolute: Cloud Shield |
| 8685 | Airy Piercer II | damage only in ours | | replaced here by 8686 Absolute: Airy Piercer |
| 8769 | Elements: Generate | damage only in ours | | a passive; its damage (1945%) is done by what it summons at an Elemental Circle, when another elemental skill sets it off. No key starts it |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 8830 |  | damage only here | | in the awakening window, but without a name in the game; our list leaves it out |
| 8647 | Absolute: Winter Squall | hits | tooltip 2310% x4, 7722% x2, 1336% x2; found 2310%: 4; 7722%: 2; 1336%: 1, 3, 7 | **unexplained** |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 534; `not learned(8631)` 65; `kind21?(1,0,0) and not learned(8777)` 11.

## Left out

51 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 18: replaced by a later version, or the form or a stronger version of a skill
- 17: Succession only
- 9: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen
- 1: nothing starts it, but its tooltip has damage; no attack in the whole file has its number

With damage in the tooltip, but nothing starts them: 8769 Elements: Generate (no attack in the whole file has its number).

Rage skills ("Black Spirit: ..."), not in this data: 8746 Black Spirit: Spring Frost I, 8747 Black Spirit: Spring Frost II, 8748 Black Spirit: Spring Frost III, 8749 Black Spirit: Absolute: Spring Frost, 8750 Black Spirit: Prime: Spring Frost, 8751 Black Spirit: Taeguk I, 8752 Black Spirit: Taeguk II, 8753 Black Spirit: Taeguk III, 8754 Black Spirit: Taeguk IV, 8755 Black Spirit: Absolute: Taeguk, 8756 Black Spirit: Prime: Taeguk I, 8757 Black Spirit: Prime: Taeguk II, 8758 Black Spirit: Prime: Taeguk III, 8759 Black Spirit: Prime: Taeguk IV, 8811 Black Spirit: Sundering Sweep, 8815 Black Spirit: Earth: Till I, 8816 Black Spirit: Earth: Till II, 8817 Black Spirit: Earth: Till III, 8818 Black Spirit: Earth: Till IV, 8819 Black Spirit: Fire: Blaze, 8820 Black Spirit: Water: Current, 8821 Black Spirit: Wood: Bend.

## Notes

- Absolute: Winter Squall's own attacks are as many as the tooltip says. Its fog warriors do the 1336%, in series of 1, 3 or 7 attacks; the tooltip says 2.
- 8830 stands in the awakening window without any name; the game's text has none. Its 4 attacks agree with its tooltip.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 544 |
| 8611 | Absolute: Taehak Way of Hwando | 0 | 1904% x1, 1904% x1, 1904% x1, 1904% x1, 1904% x1 | same, with a key held or pressed | 302, 280, 258 |
| 8615 | Absolute: Cloudveil | 4 | 1508% x1, 1508% x2, 1508% x1, 1508% x2 | same, with a key held or pressed | 297, 268 |
| 8618 | Absolute: Downpour | 4 | 2005% x2 | same | 334 |
| 8621 | Absolute: Flow: Blinding Slash | 3 | 1458% x1, 1458% x2 | same | 258, 258, 254 |
| 8622 | Chain: Shade Slash | 0 | 1458% x3 | same | 281 |
| 8625 | Absolute: Flow: Rising Slash | 4 | 3004% x1 | same, with a key held or pressed | 384, 384 |
| 8626 | Chain: Ricochet | 0 | 3004% x3 | same | 356 |
| 8629 | Absolute: Flow: Twin Slash | 3 | 1822% x1, 1822% x2 | same | 263, 263, 242 |
| 8630 | Chain: Final Slash | 0 | 1822% x5 | same | 226 |
| 8631 | Morning Fog | 10 | 9097% x1 | same, with every max used | 275, 293 |
| 8635 | Absolute: Fog Cleave | 7 | 2136% x1, 2136% x2, 2700% x1 | same, with a key held or pressed | 309, 280, 297 |
| 8638 | Absolute: Deep Haze | 5 | 2109% x1, 2109% x2 | same | 242, 226 |
| 8639 | Flow: Fog Scatter | 0 | 4218% x2 | same | 212 |
| 8642 | Absolute: Blade Waltz | 5 | 3117% x2, 3117% x2, 3117% x2 | same, with a key held or pressed | 340, 366 |
| 8647 | Absolute: Winter Squall | 16 | 2310% x4, 7722% x2, 1336% x2 | not explained | 374, 356, 363 |
| 8652 | Absolute: Summer Breeze | 12 | 3010% x1, 3010% x2, 5202% x2 | same | 485, 395, 413 |
| 8656 | Absolute: Fogbloom | 7 | 4017% x1, 4017% x2 | same | 327, 304, 319 |
| 8661 | Absolute: Autumnal Blitz | 16 | 1402% x1, 8709% x2 | same, with every max used | 468, 431 |
| 8664 | Absolute: Cloudspire | 7 | 1912% x1, 1912% x2, 648% x1 | same, line by line | 298, 283 |
| 8665 | Flow: Virga Shaft | 6 | 648% x1 | same, line by line, by its summon | 440, 438 |
| 8670 | Absolute: Taeguk | 20 | 2520% x1, 9631% x2 | same, with every max used | 506, 404, 422 |
| 8674 | Absolute: Spring Frost | 13 | 2020% x1, 6831% x2 | same, with every max used | 348, 322 |
| 8678 | Absolute: Cloud Shield | 10 | 4852% x1, 4852% x2, 648% x1 | same, line by line | 178, 157 |
| 8679 | Stratus Shift | 2 | 1904% x1 | same | 290 |
| 8680 | Flow: Cloud Drift | 2 | 1904% x1 | same | 223, 221 |
| 8681 | Flow: Velum Slash | 3 | 1568% x2 | same | 392, 281 |
| 8683 | Wind Shear | 2 | 1904% x1 | same | 190, 190, 190, 190, 142, 133 |
| 8686 | Absolute: Airy Piercer | 0 | 5052% x2 | same | 210 |
| 8760 | Flow: Oblique Cleave | 5 | 2136% x3 | within the tooltip's max | 331, 323 |
| 8761 | Dual Slash | 6 | 6733% x1, 6733% x2 | same | 366, 369 |
| 8762 | Fogfall | 8 | 5030% x1 | same, with every max used | 318, 306 |
| 8764 | Reverse: Blade Waltz | 6 | 6832% x1, 6832% x2 | same | 347, 338 |
| 8775 | Enlightened Blade Mastery V | 0 | 1872% x1, 1872% x1, 1872% x1, 1872% x1 | same, with a key held or pressed | 202 |
| 8776 | Sundering Sweep | 7 | 5252% x3, 1945% x1 | same, with a key held or pressed | 230, 218, 242 |
| 8777 | Winged Kick | 6 | 2176% x1, 2176% x1 | same, with every max used | 337 |
| 8781 | Enlightened Haze III | 5 | 3271% x3, 4065% x2, 1945% x1 | same | 293, 279 |
| 8785 | Wood: Bend IV | 12 | 4292% x1, 4292% x6 | same | 407, 375, 343 |
| 8789 | Fire: Blaze IV | 12 | 7762% x2 | same | 399, 307, 294 |
| 8793 | Earth: Till IV | 12 | 7569% x2, 7569% x1 | same, with every max used | 351 |
| 8797 | Metal: Temper IV | 12 | 8611% x2 | same | 389, 300, 278 |
| 8801 | Water: Weave IV | 12 | 4016% x1, 5403% x1 | same, with every max used | 303, 276 |
| 8802 | Fire: Burst | 0 | 7762% x2 | same | 278 |
| 8803 | Water: Flood | 0 | 5403% x2 | same | 322 |
| 8804 | Metal: Alloy | 0 | 8611% x2 | same | 240, 314 |
| 8805 | Wood: Stake | 6 | 3605% x1, 4143% x1, 4143% x1 | same, with every max used | 277, 220 |
| 8806 | Fire: Spread | 6 | 5764% x2 | same | 325, 325 |
| 8807 | Nail Down | 8 | 4093% x2, 1945% x1 | same, line by line | 303 |
| 8808 | Earth: Reap | 10 | 4054% x1, 4529% x2 | same, with every max used | 337, 337 |
| 8809 | Metal: Pour | 10 | 2307% x1, 8554% x2 | same | 406, 338, 313, 297 |
| 8810 | Water: Current | 6 | 2649% x1, 2649% x1 | same, with every max used | 318, 303 |
| 8830 |  | 15 | 5376% x2, 5376% x2 | same | 353 |
