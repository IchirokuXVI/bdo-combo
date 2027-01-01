# Wukong Ascension from the game's files

Checked: 2027-01-01. Client 3569, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`wukong-ascension.json`](wukong-ascension.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 44 |
| with damage | 31 |
| hits explained | 31 |
| hits not explained | 0 |
| with ways into other skills | 31 |
| starts | 118 |
| pairs "start of A into B" with a way in | 2970 |
| of them only with a condition that could not be judged | 0 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 149 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../wukong-ascension/skill-tooltips.json) (S04, 2026-12-22) | 65 of 65 |
| cooldowns | 65 of 65 |
| tooltip lines | 538 the same; 0 only in the game, 0 only in ours |
| key lines | 117 the same; 0 only in the game, 0 only in ours |
| skills with damage | 16 in both; 13 only here, 36 only in ours |
| hits against the tooltip | 24 same; 2 same, with a key held or pressed; 2 same, line by line, over all its pieces; 2 same, line by line; 1 each tooltip line alone |
| the time rule against the lengths stored in the class's file | 3843 of 3847 directly, 4 more when counted in steps of 1/100 s; 19 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 0 of 204237 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 9509 | Power Pole Mastery X | damage only in ours | | replaced here by 9510 Absolute: Power Pole Mastery |
| 9511 | Move | damage only in ours | | replaced by 9512 Move Outta My Way! |
| 9516 | To Shreds II | damage only in ours | | replaced by 9517 To Shreds You Say?! |
| 9521 | Stretch III | damage only in ours | | replaced by 9522 Stretch Further! |
| 9530 | Smash III | damage only in ours | | replaced by 9531 Smash 'em Flat! |
| 9535 | Hold It III | damage only in ours | | replaced by 9536 Hold It Right There! |
| 9539 | Pierce III | damage only in ours | | replaced by 9540 Pierce Through! |
| 9543 | Crush III | damage only in ours | | replaced by 9544 Crush to Bits! |
| 9548 | Explode III | damage only in ours | | replaced by 9549 Explode 'em All! |
| 9552 | Extend III | damage only in ours | | replaced by 9553 Extend Longer! |
| 9556 | Scorch III | damage only in ours | | replaced by 9557 Scorch It All! |
| 9560 | Impale III | damage only in ours | | replaced by 9561 Impale Through! |
| 9564 | Tusita's Gourd III | damage only in ours | | replaced by 9618 Unleashed: Tusita's Gourd |
| 9567 | It Ain't Over III | damage only in ours | | replaced by 9568 It Ain't Over Yet! |
| 9571 | Again III | damage only in ours | | replaced by 9572 Once Again! |
| 9578 | Gotcha II | damage only in ours | | replaced by 9579 Gotcha Now! |
| 9601 | Celestial Nectar | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 9619 | Stretch! | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 9620 | Stretch Further! | damage only in ours | | the stronger version of 9522 Stretch Further!, in the data under its `versions`; hits found: 11651%: 2 |
| 9621 | Hold It! | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 9622 | Hold It Right There! | damage only in ours | | the stronger version of 9536 Hold It Right There!, in the data under its `versions`; hits found: 8018%: 2 |
| 9623 | Pierce! | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 9624 | Pierce Through! | damage only in ours | | the stronger version of 9540 Pierce Through!, in the data under its `versions`; hits found: 9197%: 2 |
| 9625 | Crush! | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 9626 | Crush to Bits! | damage only in ours | | the stronger version of 9544 Crush to Bits!, in the data under its `versions`; hits found: 9667%: 2 or 3 |
| 9628 | Extend! | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 9629 | Extend Longer! | damage only in ours | | the stronger version of 9553 Extend Longer!, in the data under its `versions`; hits found: 10566%: 2 |
| 9630 | Scorch! | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 9631 | Scorch It All! | damage only in ours | | the stronger version of 9557 Scorch It All!, in the data under its `versions`; hits found: 5812%: 3 or 6, 8456%: 3 |
| 9632 | Impale! | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 9633 | Impale Through! | damage only in ours | | the stronger version of 9561 Impale Through!, in the data under its `versions`; hits found: 15753%: 2 |
| 9634 | It Ain't Over! | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 9635 | It Ain't Over Yet! | damage only in ours | | the stronger version of 9568 It Ain't Over Yet!, in the data under its `versions`; hits found: 10578%: 2 |
| 9638 | Tormenting Spike III | damage only in ours | | the stronger version of 9608 Tormenting Spike III, in the data under its `versions`; hits found: 13190%: 2, 3087%: none |
| 9641 | Upheaval III | damage only in ours | | the stronger version of 9611 Upheaval III, in the data under its `versions`; hits found: 10651%: 2, 3087%: none |
| 9644 | Buddha's Finger III | damage only in ours | | the stronger version of 9614 Buddha's Finger III, in the data under its `versions`; hits found: 8705%: 1 |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 9522 | Stretch Further! | damage only here | | one of two skills of this name; ours has only 9620 |
| 9536 | Hold It Right There! | damage only here | | one of two skills of this name; ours has only 9622 |
| 9540 | Pierce Through! | damage only here | | one of two skills of this name; ours has only 9624 |
| 9544 | Crush to Bits! | damage only here | | one of two skills of this name; ours has only 9626 |
| 9545 | Ignite! | damage only here | | one of two skills of this name; ours has only 9627 |
| 9553 | Extend Longer! | damage only here | | one of two skills of this name; ours has only 9629 |
| 9557 | Scorch It All! | damage only here | | one of two skills of this name; ours has only 9631 |
| 9561 | Impale Through! | damage only here | | one of two skills of this name; ours has only 9633 |
| 9568 | It Ain't Over Yet! | damage only here | | one of two skills of this name; ours has only 9635 |
| 9608 | Tormenting Spike III | damage only here | | one of two skills of this name; ours has only 9638 |
| 9611 | Upheaval III | damage only here | | one of two skills of this name; ours has only 9641 |
| 9614 | Buddha's Finger III | damage only here | | one of two skills of this name; ours has only 9644 |

Leaps, taken to land on level ground: 9614 Buddha's Finger III, 9658 Soaring Nimbus.

## Left out

37 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 28: replaced by a later version, or the form or a stronger version of a skill
- 8: nothing starts it: a passive or not in use
- 1: nothing starts it, but its tooltip has damage; no attack in the whole file has its number

With damage in the tooltip, but nothing starts them: 9601 Celestial Nectar (no attack in the whole file has its number).

Rage skills ("Black Spirit: ..."), not in this data: 9648 Black Spirit: Tormenting Spike I, 9649 Black Spirit: Tormenting Spike II, 9650 Black Spirit: Tormenting Spike III, 9651 Black Spirit: Monkey See, Monkey Do, 9652 Black Spirit: Buddha's Finger, 9653 Black Spirit: Scorch It All!, 9654 Black Spirit: Upheaval.

## Notes

- The file is read with Fighting Buddha always on (steps.json). 11 skills have a stronger version in the second skill window, which starts nothing itself: the data has it under `versions`, and all their hits are marked `version`.
- Buddha's Finger's version has 1 attack in a piece; the tooltip's 2 come in two pieces.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 504 |
| 9510 | Absolute: Power Pole Mastery | 0 | 1670% x1, 1670% x1, 1670% x1 | same, with a key held or pressed | 143, 137 |
| 9512 | Move Outta My Way! | 3 | 4488% x1, 4488% x1 | same | 167, 131, 131 |
| 9517 | To Shreds You Say?! | 5 | 5551% x1, 5551% x1 | same | 185, 159 |
| 9522 | Stretch Further! | 7 | 6758% x1, 6758% x2 | same, line by line, over all its pieces | 256, 232, 249, 235 |
| 9531 | Smash 'em Flat! | 7 | 4246% x2 | same | 245, 250, 288, 230, 288 |
| 9532 | Burn to Ash! | 7 | 4246% x3 | same | 208, 170 |
| 9536 | Hold It Right There! | 6 | 5212% x2 | same | 205, 215, 209, 209, 215, 211, 202 |
| 9540 | Pierce Through! | 5 | 8040% x2 | same | 313, 324, 326, 295, 308 |
| 9544 | Crush to Bits! | 8 | 8334% x2 | same | 158, 196, 167, 167, 167, 158, 167 |
| 9545 | Ignite! | 0 | 8334% x3 | same | 212, 212 |
| 9549 | Explode 'em All! | 8 | 4208% x5, 5330% x2 | same | 403, 397, 403, 386 |
| 9553 | Extend Longer! | 6 | 8981% x2 | same | 222, 235, 215, 235, 242, 215, 223 |
| 9557 | Scorch It All! | 10 | 4940% x5, 7019% x1 | same | 268, 287, 272, 272, 276, 264, 287, 276, 291 |
| 9561 | Impale Through! | 8 | 13390% x2 | same | 295, 301, 283, 298, 281, 298, 301, 298, 287, 277 |
| 9568 | It Ain't Over Yet! | 5 | 8039% x2 | same | 230, 197 |
| 9572 | Once Again! | 3 | 6192% x3 | same | 209, 187, 187, 209 |
| 9579 | Gotcha Now! | 15 | 2324% x1, 5021% x2 | same, with a key held or pressed | 162, 166, 162, 166 |
| 9603 | Strike 'Em! | 0 | 8306% x2, 2161% x1 | same, line by line | 240 |
| 9605 | Fighting Buddha | 30 | 5233% x5 | same, line by line, over all its pieces | 180 |
| 9608 | Tormenting Spike III | 8 | 10551% x2 | same | 310, 310, 410, 238, 410, 338 |
| 9611 | Upheaval III | 8 | 9053% x2 | same | 341, 322, 341, 322 |
| 9614 | Buddha's Finger III | 5 | 7400% x1, 7400% x1 | same | 275 |
| 9618 | Unleashed: Tusita's Gourd | 5 | 3668% x5, 3668% x3 | each tooltip line alone | 296, 222, 230, 209, 238, 239, 247 |
| 9627 | Ignite! | 0 | 9667% x3 | same | 230, 230, 230, 230 |
| 9647 | Heaven's Pivot III | 8 | 12758% x2, 3087% x6 | same, line by line | 304, 273, 263 |
| 9655 | Taste This! | 7 | 4137% x2, 4137% x1, 4137% x2 | same | 226, 217, 226 |
| 9656 | Right Through You! | 3 | 3762% x5 | same | 169, 180, 169, 180 |
| 9657 | Behind You! | 7 | 4087% x2 | same | 222, 228 |
| 9658 | Soaring Nimbus | 21 | 7665% x3 | same | 485 |
| 9659 | Fighting Buddha: Incomplete | 300 | 5008% x4 | same | 284 |
