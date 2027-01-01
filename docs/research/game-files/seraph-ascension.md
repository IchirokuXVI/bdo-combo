# Seraph Ascension from the game's files

Checked: 2027-01-01. Client 3569, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`seraph-ascension.json`](seraph-ascension.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 64 |
| with damage | 49 |
| hits explained | 49 |
| hits not explained | 0 |
| with ways into other skills | 49 |
| starts | 133 |
| pairs "start of A into B" with a way in | 5617 |
| of them only with a condition that could not be judged | 2906 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 186 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../seraph-ascension/skill-tooltips.json) (S04, 2026-12-22) | 82 of 82 |
| cooldowns | 82 of 82 |
| tooltip lines | 640 the same; 0 only in the game, 0 only in ours |
| key lines | 117 the same; 0 only in the game, 0 only in ours |
| skills with damage | 47 in both; 1 only here, 20 only in ours |
| hits against the tooltip | 42 same; 3 same, with a key held or pressed; 2 same, with every max used; 1 each tooltip line alone; 1 same, line by line |
| the time rule against the lengths stored in the class's file | 3943 of 3947 directly, 4 more when counted in steps of 1/100 s; 19 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 0 of 140952 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 9675 | Goyen's Greatsword Arts X | damage only in ours | | replaced here by 9676 Absolute: Goyen's Greatsword Arts |
| 9681 | Line Breaker II | damage only in ours | | replaced here by 9682 Absolute: Line Breaker |
| 9684 | Rising Slash II | damage only in ours | | replaced here by 9685 Absolute: Rising Slash |
| 9687 | Oblique Rising Slash II | damage only in ours | | replaced here by 9688 Absolute: Oblique Rising Slash |
| 9690 | Fling Kick II | damage only in ours | | replaced here by 9691 Absolute: Fling Kick |
| 9694 | Twin Rising Slash III | damage only in ours | | replaced here by 9695 Absolute: Twin Rising Slash |
| 9698 | Mark of Judgment III | damage only in ours | | replaced here by 9699 Absolute: Mark of Judgment |
| 9702 | Flow: Impelling Slash III | damage only in ours | | replaced here by 9703 Absolute: Flow: Impelling Slash |
| 9706 | Combo: Crushing Descent III | damage only in ours | | replaced here by 9707 Absolute: Combo: Crushing Descent |
| 9711 | Flow: Shouldersmite III | damage only in ours | | replaced here by 9712 Absolute: Flow: Shouldersmite |
| 9715 | Armor Crush II | damage only in ours | | replaced here by 9716 Absolute: Armor Crush |
| 9718 | Flow: Divine Opening II | damage only in ours | | replaced here by 9719 Absolute: Flow: Divine Opening |
| 9722 | Poena Divina III | damage only in ours | | replaced here by 9723 Absolute: Poena Divina |
| 9726 | Crossing Slash III | damage only in ours | | replaced here by 9727 Absolute: Crossing Slash |
| 9730 | Impelling Surge III | damage only in ours | | replaced here by 9731 Absolute: Impelling Surge |
| 9734 | Impelling Thrust III | damage only in ours | | replaced here by 9735 Absolute: Impelling Thrust |
| 9738 | Culling the Dead III | damage only in ours | | replaced here by 9739 Absolute: Culling the Dead |
| 9742 | Horizon Slash III | damage only in ours | | replaced here by 9743 Absolute: Horizon Slash |
| 9746 | Grave Sundering III | damage only in ours | | replaced here by 9747 Absolute: Grave Sundering |
| 9838 | Hand of Elion | damage only in ours | | a passive that no piece uses: only its tooltip is in the files |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `buff(4558,0,0)` 1267; `buff(4568,0,0)` 830; `not buff(4558,0,0)` 294; `buff(4588,0,0)` 136; `not buff(4568,0,0)` 126; `buff(4598,0,0)` 68; `buff(4603,0,0)` 68; `not learned(9784)` 33; `not buff(4568,0,0) and not usable(9796,0,0) and rage mode and rage points(4,10000,0) and rage skill usable(9723,0,0)` 30; `rage mode and rage points(4,20000,0) and rage skill usable(9747,0,0)` 26; `buff(4558,0,0) and rage mode and rage points(4,20000,0) and rage skill usable(9829,0,0)` 14; `buff(4568,0,0) and rage mode and rage points(4,10000,0) and rage skill usable(9723,0,0)` 7; 2 more.

Leaps, taken to land on level ground: 9739 Absolute: Culling the Dead, 9787 Sacra: Culling the Dead IV, 9833 Purga: Raining Curses IV, 9851 Horizon Cleave.

## Left out

29 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 19: replaced by a later version, or the form or a stronger version of a skill
- 10: nothing starts it: a passive or not in use

Rage skills ("Black Spirit: ..."), not in this data: 9839 Black Spirit: Poena Divina I, 9840 Black Spirit: Poena Divina II, 9841 Black Spirit: Poena Divina & Piercing Despair III, 9842 Black Spirit: Poena Divina & Piercing Despair IV, 9843 Black Spirit: Grave Sundering I, 9844 Black Spirit: Grave Sundering II, 9845 Black Spirit: Grave Sundering & Bursting Rancor III, 9846 Black Spirit: Grave Sundering & Bursting Rancor IV.

## Notes

- The two forms are buffs of 60 s: 4568 (given by Sacramentum) and 4558 (given by Purgatum). A skill whose every way in asks for one of them starts with it on: 9 with Sacramentum, 11 with Purgatum. A way that needs a form the skill does not start with, or needs it off, is kept and marked.
- Four skills of the two forms are in no skill window, but keys start them and our saved tooltips have them: Mark of Purification and Judgment of Justice, each for both forms.
- Hand of Elion's tooltip promises damage added to Grave Sundering. No event gives it, so how it is applied is `unverified`.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 524 |
| 9676 | Absolute: Goyen's Greatsword Arts | 0 | 1994% x1, 1994% x1, 1994% x1, 1994% x1 | same, with a key held or pressed | 253 |
| 9679 | Gallows Grip | 15 | 3420% x2 | same, with a key held or pressed | 118, 162 |
| 9682 | Absolute: Line Breaker | 8 | 5339% x1, 5339% x2 | same | 271 |
| 9685 | Absolute: Rising Slash | 8 | 6034% x2 | same | 238 |
| 9688 | Absolute: Oblique Rising Slash | 8 | 5094% x2 | same | 192 |
| 9691 | Absolute: Fling Kick | 8 | 4404% x2 | same | 113, 116 |
| 9695 | Absolute: Twin Rising Slash | 8 | 5060% x2, 5060% x2 | same | 279 |
| 9699 | Absolute: Mark of Judgment | 8 | 5120% x2, 5120% x2 | same | 276 |
| 9703 | Absolute: Flow: Impelling Slash | 0 | 6685% x2 | same | 222, 187, 236, 240, 250 |
| 9707 | Absolute: Combo: Crushing Descent | 0 | 9503% x2 | same | 273, 283, 273 |
| 9708 | Combo: Bone Breaker | 0 | 9503% x3 | same | 329, 281 |
| 9712 | Absolute: Flow: Shouldersmite | 0 | 2366% x1, 6774% x2 | same | 218, 247 |
| 9716 | Absolute: Armor Crush | 5 | 5433% x2 | same | 145, 140, 180, 185 |
| 9719 | Absolute: Flow: Divine Opening | 8 | 6073% x2 | same | 152 |
| 9723 | Absolute: Poena Divina | 9 | 15009% x2 | same | 325, 314, 482 |
| 9727 | Absolute: Crossing Slash | 8 | 7577% x1, 7577% x2 | same | 297, 115, 115 |
| 9731 | Absolute: Impelling Surge | 5 | 7593% x2 | same | 290 |
| 9735 | Absolute: Impelling Thrust | 5 | 5373% x2 | same | 266, 248, 266, 247, 170, 152, 152 |
| 9739 | Absolute: Culling the Dead | 9 | 11334% x2 | same | 292, 262, 275, 245 |
| 9743 | Absolute: Horizon Slash | 6 | 7115% x1, 7115% x2 | same | 223, 211, 257 |
| 9747 | Absolute: Grave Sundering | 9 | 5649% x2, 7810% x2 | same | 246, 246, 825 |
| 9773 | Sacra: Poena Divina IV | 7 | 2219% x3, 13997% x2 | same | 368, 358, 257, 247, 482 |
| 9776 | Sacra: Crossing Slash III | 7 | 8303% x1, 8303% x2 | same | 312, 115, 115, 115, 115 |
| 9780 | Sacra: Impelling Surge IV | 5 | 7593% x2 | same | 292, 292 |
| 9783 | Sacra: Impelling Thrust III | 5 | 2138% x1, 5656% x2 | same, with every max used | 285, 247, 285, 241, 247, 241 |
| 9787 | Sacra: Culling the Dead IV | 7 | 1783% x1, 12057% x2 | same | 258, 258 |
| 9791 | Sacra: Horizon Slash IV | 6 | 7796% x1, 7796% x2 | same | 242, 275, 248, 215 |
| 9795 | Sacra: Grave Sundering IV | 7 | 6190% x2, 8558% x2 | same | 297, 271, 297, 271 |
| 9800 | Purga: Enslar's Greatsword Arts III | 5 | 4482% x2, 4482% x2, 4482% x2, 4482% x2 | each tooltip line alone | 237, 245 |
| 9803 | Purga: Spreading Violence III | 6 | 4350% x2 | same | 201, 259, 209 |
| 9806 | Purga: Surging Fury III | 5 | 4303% x1, 4303% x1, 6440% x2 | same, with every max used | 280, 268 |
| 9809 | Purga: Perpetual Persecution III | 7 | 3843% x2, 3843% x2, 7323% x2 | same, with a key held or pressed | 312, 255, 300 |
| 9813 | Purga: Unveiled Enmity IV | 3 | 10023% x2 | same | 295, 300, 300 |
| 9817 | Purga: Whirling Wrath IV | 7 | 16663% x2 | same | 248, 226 |
| 9821 | Purga: Seething Hatred IV | 7 | 1919% x1, 15800% x2 | same | 277 |
| 9825 | Purga: Piercing Despair IV | 7 | 16777% x2 | same | 286, 269, 506 |
| 9829 | Purga: Bursting Rancor IV | 7 | 18128% x2, 22506% x2 | same, line by line | 201, 821 |
| 9833 | Purga: Raining Curses IV | 7 | 18060% x2 | same | 289, 265 |
| 9836 | Feinting Cleave | 4 | 4509% x2 | same | 231, 238 |
| 9850 | Horizon Whirl | 8 | 5204% x1, 6065% x2 | same | 312, 335, 269, 249, 348, 312 |
| 9851 | Horizon Cleave | 8 | 3220% x1, 10057% x2 | same | 276, 306, 348 |
| 9852 | Iudicium | 8 | 12230% x2 | same | 283, 326, 358, 310, 425, 310 |
| 9853 | Impelling Crush | 8 | 5033% x2 | same | 177, 425 |
| 9855 | Combo: Wrenching Impale | 0 | 7191% x2 | same | 168, 222 |
| 9856 | Sacra: Mark of Purification | 0 | 5204% x1, 6065% x2 | same | 312, 335, 249, 269 |
| 9857 | Purga: Mark of Purification | 0 | 14560% x2 | same | 348 |
| 9858 | Sacra: Judgment of Justice | 0 | 13589% x2 | same | 310, 310, 358 |
| 9859 | Purga: Judgment of Justice | 0 | 5039% x1, 14320% x2 | same | 425 |
