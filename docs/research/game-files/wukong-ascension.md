# Wukong Ascension from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`wukong-ascension.json`](wukong-ascension.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 59 |
| with damage | 46 |
| hits explained | 46 |
| hits not explained | 0 |
| with ways into other skills | 46 |
| starts | 209 |
| pairs "start of A into B" with a way in | 8563 |
| of them only with a condition that could not be judged | 414 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 149 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../wukong-ascension/skill-tooltips.json) (S04, 2026-12-22) | 65 of 65 |
| cooldowns | 65 of 65 |
| tooltip lines | 538 the same; 0 only in the game, 0 only in ours |
| key lines | 117 the same; 0 only in the game, 0 only in ours |
| skills with damage | 31 in both; 13 only here, 21 only in ours |
| hits against the tooltip | 39 same; 3 same, with a key held or pressed; 2 each tooltip line alone; 2 same, line by line |
| the time rule against the lengths stored in the class's file | 3843 of 3847 directly, 4 more when counted in steps of 1/100 s; 19 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 16521 of 204237: kind 21 16521 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 9509 | Power Pole Mastery X | damage only in ours | | replaced here by 9510 Absolute: Power Pole Mastery |
| 9601 | Celestial Nectar | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 9619 | Stretch! | damage only in ours | | the stronger version of 9521 Stretch III, in the data under its `versions`; hits found: 10095%: 2 |
| 9620 | Stretch Further! | damage only in ours | | the stronger version of 9522 Stretch Further!, in the data under its `versions`; hits found: 11651%: 2 |
| 9621 | Hold It! | damage only in ours | | the stronger version of 9535 Hold It III, in the data under its `versions`; hits found: 6905%: 2 |
| 9622 | Hold It Right There! | damage only in ours | | the stronger version of 9536 Hold It Right There!, in the data under its `versions`; hits found: 8018%: 2 |
| 9623 | Pierce! | damage only in ours | | the stronger version of 9539 Pierce III, in the data under its `versions`; hits found: 7557%: 2 |
| 9624 | Pierce Through! | damage only in ours | | the stronger version of 9540 Pierce Through!, in the data under its `versions`; hits found: 9197%: 2 |
| 9625 | Crush! | damage only in ours | | the stronger version of 9543 Crush III, in the data under its `versions`; hits found: 9001%: 2 or 3 |
| 9626 | Crush to Bits! | damage only in ours | | the stronger version of 9544 Crush to Bits!, in the data under its `versions`; hits found: 9667%: 2 or 3 |
| 9628 | Extend! | damage only in ours | | the stronger version of 9552 Extend III, in the data under its `versions`; hits found: 9206%: 2 |
| 9629 | Extend Longer! | damage only in ours | | the stronger version of 9553 Extend Longer!, in the data under its `versions`; hits found: 10566%: 2 |
| 9630 | Scorch! | damage only in ours | | the stronger version of 9556 Scorch III, in the data under its `versions`; hits found: 5142%: 3, 7805%: 3 |
| 9631 | Scorch It All! | damage only in ours | | the stronger version of 9557 Scorch It All!, in the data under its `versions`; hits found: 5812%: 3, 8456%: 3 |
| 9632 | Impale! | damage only in ours | | the stronger version of 9560 Impale III, in the data under its `versions`; hits found: 13705%: 2 |
| 9633 | Impale Through! | damage only in ours | | the stronger version of 9561 Impale Through!, in the data under its `versions`; hits found: 15753%: 2 |
| 9634 | It Ain't Over! | damage only in ours | | the stronger version of 9567 It Ain't Over III, in the data under its `versions`; hits found: 8463%: 2 |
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

Conditions that could not be judged, by the pairs that need them: `sub resource(4,40,0)` 204; `buff(12889,0,0) and sub resource(4,1,0)` 204; `not buff(12889,0,0) and sub resource(4,40,0)` 3; `sub resource(4,1,0)` 2; `not buff(12889,0,0) and not buff(13262,0,0) and sub resource(4,40,0)` 1.

Leaps, taken to land on level ground: 9614 Buddha's Finger III, 9658 Soaring Nimbus.

## Left out

22 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 13: replaced by a later version, or the form or a stronger version of a skill
- 8: nothing starts it: a passive or not in use
- 1: nothing starts it, but its tooltip has damage; no attack in the whole file has its number

With damage in the tooltip, but nothing starts them: 9601 Celestial Nectar (no attack in the whole file has its number).

Rage skills ("Black Spirit: ..."), not in this data: 9648 Black Spirit: Tormenting Spike I, 9649 Black Spirit: Tormenting Spike II, 9650 Black Spirit: Tormenting Spike III, 9651 Black Spirit: Monkey See, Monkey Do, 9652 Black Spirit: Buddha's Finger, 9653 Black Spirit: Scorch It All!, 9654 Black Spirit: Upheaval.

## Notes

- 25 skills have a stronger version in the second skill window, which starts nothing itself: the data has it under `versions`, and its hits are marked `version`.
- Buddha's Finger's version has 1 attack in a piece; the tooltip's 2 come in two pieces.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 504 |
| 9510 | Absolute: Power Pole Mastery | 0 | 1670% x1, 1670% x1, 1670% x1 | same, with a key held or pressed | 143, 137 |
| 9511 | Move | 3 | 1346% x1, 1346% x1 | same | 167, 131, 131 |
| 9512 | Move Outta My Way! | 3 | 4488% x1, 4488% x1 | same | 167, 131, 131 |
| 9516 | To Shreds II | 5 | 2776% x1, 2776% x1 | same | 185, 159 |
| 9517 | To Shreds You Say?! | 5 | 5551% x1, 5551% x1 | same | 185, 159 |
| 9521 | Stretch III | 8 | 4055% x1, 4055% x2 | same | 256, 243, 229, 210, 229, 225, 225, 243 |
| 9522 | Stretch Further! | 7 | 6758% x1, 6758% x2 | same | 256, 243, 229, 210, 229, 225, 225, 243 |
| 9530 | Smash III | 7 | 2826% x2 | same | 245, 250, 288, 230, 288 |
| 9531 | Smash 'em Flat! | 7 | 4246% x2 | same | 245, 250, 288, 230, 288 |
| 9532 | Burn to Ash! | 7 | 2826% x3 | same | 208, 170 |
| 9535 | Hold It III | 6 | 3127% x2 | same | 205, 203, 199, 199, 203, 198 |
| 9536 | Hold It Right There! | 6 | 5212% x2 | same | 205, 203, 199, 199, 203, 198 |
| 9539 | Pierce III | 5 | 4824% x2 | same | 313, 288, 306, 260, 288, 278, 272, 290 |
| 9540 | Pierce Through! | 5 | 8040% x2 | same | 313, 288, 306, 260, 288, 278, 272, 290 |
| 9543 | Crush III | 9 | 5833% x2 | same | 158, 184, 155, 155, 155, 155 |
| 9544 | Crush to Bits! | 8 | 8334% x2 | same | 158, 184, 155, 155, 155, 155 |
| 9545 | Ignite! | 0 | 5833% x3 | same | 212, 212 |
| 9548 | Explode III | 9 | 2945% x5, 3731% x2 | same | 403, 397, 403, 386 |
| 9549 | Explode 'em All! | 8 | 4208% x5, 5330% x2 | same | 403, 397, 403, 386 |
| 9552 | Extend III | 6 | 4802% x2 | same | 222, 235, 215, 235, 215, 223 |
| 9553 | Extend Longer! | 6 | 8981% x2 | same | 222, 235, 215, 235, 215, 223 |
| 9556 | Scorch III | 10 | 3459% x5, 4913% x1 | same | 268, 251, 239, 239, 243, 251, 243, 255 |
| 9557 | Scorch It All! | 10 | 4940% x5, 7019% x1 | same | 268, 251, 239, 239, 243, 251, 243, 255 |
| 9560 | Impale III | 9 | 8034% x2 | same | 295, 283, 265, 279, 263, 269, 283, 279, 259 |
| 9561 | Impale Through! | 8 | 13390% x2 | same | 295, 283, 265, 279, 263, 269, 283, 279, 259 |
| 9564 | Tusita's Gourd III | 5 | 2200% x5, 2200% x2 | each tooltip line alone | 296, 222, 230, 180, 238, 239, 247 |
| 9567 | It Ain't Over III | 5 | 4823% x2 | same | 193, 225, 225, 193, 225, 193 |
| 9568 | It Ain't Over Yet! | 5 | 8039% x2 | same | 193, 225, 225, 193, 225, 193 |
| 9571 | Again III | 3 | 4334% x3 | same | 209, 187, 187, 209 |
| 9572 | Once Again! | 3 | 6192% x3 | same | 209, 187, 187, 209 |
| 9578 | Gotcha II | 16 | 1776% x1, 3515% x2 | same, with a key held or pressed | 173, 177, 173, 177 |
| 9579 | Gotcha Now! | 15 | 2324% x1, 5021% x2 | same, with a key held or pressed | 173, 177, 173, 177 |
| 9603 | Strike 'Em! | 0 | 8306% x2, 2161% x1 | same, line by line | 240 |
| 9605 | Fighting Buddha | 30 | 5233% x5 | same | 509 |
| 9608 | Tormenting Spike III | 8 | 10551% x2 | same | 310, 302, 302, 403, 243, 403, 343 |
| 9611 | Upheaval III | 8 | 9053% x2 | same | 341, 334, 315, 335, 315 |
| 9614 | Buddha's Finger III | 5 | 7400% x1, 7400% x1 | same | 272 |
| 9618 | Unleashed: Tusita's Gourd | 5 | 3668% x5, 3668% x3 | each tooltip line alone | 296, 222, 230, 209, 238, 239, 247 |
| 9627 | Ignite! | 0 | 9667% x3 | same | 230 |
| 9647 | Heaven's Pivot III | 8 | 12758% x2, 3087% x6 | same, line by line | 304, 273, 263 |
| 9655 | Taste This! | 7 | 4137% x2, 4137% x1, 4137% x2 | same | 226, 217, 226 |
| 9656 | Right Through You! | 3 | 3762% x5 | same | 169, 180, 169, 180 |
| 9657 | Behind You! | 7 | 4087% x2 | same | 222, 228 |
| 9658 | Soaring Nimbus | 21 | 7665% x3 | same | 485 |
| 9659 | Fighting Buddha: Incomplete | 300 | 5008% x4 | same | 284 |
