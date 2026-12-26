# Woosa Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`woosa-succession.json`](woosa-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 50 |
| with damage | 33 |
| hits explained | 33 |
| hits not explained | 0 |
| with ways into other skills | 33 |
| starts | 77 |
| pairs "start of A into B" with a way in | 2120 |
| of them only with a condition that could not be judged | 142 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 214 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../woosa-succession/skill-tooltips.json) (S04, 2026-12-22) | 82 of 82 |
| cooldowns | 82 of 82 |
| tooltip lines | 583 the same; 0 only in the game, 0 only in ours |
| key lines | 168 the same; 0 only in the game, 0 only in ours |
| skills with damage | 28 in both; 2 only here, 31 only in ours |
| hits against the tooltip | 16 same; 7 same, with every max used; 6 same, with a key held or pressed; 2 each tooltip line alone; 1 same, line by line, over all its pieces; 1 within the tooltip's max, over all its pieces |
| the time rule against the lengths stored in the class's file | 4412 of 4416 directly, 4 more when counted in steps of 1/100 s; 34 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 23455 of 134283: kind 21 22924, word 216 499, word 75 32 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 7516 | Fan Training X | damage only in ours | | replaced here by 7517 Absolute: Fan Training |
| 7520 | Kaleidoscope Swirl III | damage only in ours | | replaced here by 7611 Prime: Kaleidoscope Swirl |
| 7521 | Absolute: Kaleidoscope Swirl | damage only in ours | | replaced here by 7611 Prime: Kaleidoscope Swirl |
| 7525 | Sagoonja: Plum IV | damage only in ours | | replaced here by 7627 Prime: Sagoonja: Plum III |
| 7526 | Absolute: Sagoonja: Plum | damage only in ours | | replaced here by 7627 Prime: Sagoonja: Plum III |
| 7530 | Stormfall IV | damage only in ours | | replaced here by 7630 Prime: Stormfall III |
| 7531 | Absolute: Stormfall | damage only in ours | | replaced here by 7630 Prime: Stormfall III |
| 7535 | Sagoonja: Bamboo III | damage only in ours | | replaced here by 7607 Prime: Sagoonja: Bamboo |
| 7536 | Absolute: Sagoonja: Bamboo | damage only in ours | | replaced here by 7607 Prime: Sagoonja: Bamboo |
| 7539 | Silent Strike II | damage only in ours | | replaced here by 7540 Absolute: Silent Strike |
| 7544 | Cloudcarve IV | damage only in ours | | replaced here by 7609 Prime: Cloudcarve |
| 7545 | Absolute: Cloudcarve | damage only in ours | | replaced here by 7609 Prime: Cloudcarve |
| 7549 | Thunderstroke III | damage only in ours | | replaced here by 7610 Prime: Thunderstroke |
| 7550 | Absolute: Thunderstroke | damage only in ours | | replaced here by 7610 Prime: Thunderstroke |
| 7553 | Stave Strike III | damage only in ours | | replaced here by 7554 Absolute: Stave Strike |
| 7557 | Cloud Flower III | damage only in ours | | replaced here by 7558 Absolute: Cloud Flower |
| 7560 | Wingbeat II | damage only in ours | | replaced here by 7612 Prime: Wingbeat |
| 7561 | Absolute: Wingbeat | damage only in ours | | replaced here by 7612 Prime: Wingbeat |
| 7564 | Pummel III | damage only in ours | | replaced here by 7565 Absolute: Pummel |
| 7568 | Fandown III | damage only in ours | | replaced here by 7569 Absolute: Fandown |
| 7572 | Flutter Kick III | damage only in ours | | replaced here by 7620 Prime: Flutter Kick IV |
| 7573 | Absolute: Flutter Kick | damage only in ours | | replaced here by 7620 Prime: Flutter Kick IV |
| 7576 | Fan Kick III | damage only in ours | | replaced here by 7624 Prime: Fan Kick IV |
| 7577 | Absolute: Fan Kick | damage only in ours | | replaced here by 7624 Prime: Fan Kick IV |
| 7582 | Cloudrise V | damage only in ours | | replaced here by 7633 Prime: Cloudrise III |
| 7583 | Absolute: Cloudrise | damage only in ours | | replaced here by 7633 Prime: Cloudrise III |
| 7596 | Sagoonja: Chrysanth III | damage only in ours | | replaced here by 7608 Prime: Sagoonja: Chrysanth |
| 7597 | Absolute: Sagoonja: Chrysanth | damage only in ours | | replaced here by 7608 Prime: Sagoonja: Chrysanth |
| 7605 | Sagoonja: Orchid III | damage only in ours | | replaced here by 7616 Prime: Sagoonja: Orchid IV |
| 7606 | Absolute: Sagoonja: Orchid | damage only in ours | | replaced here by 7616 Prime: Sagoonja: Orchid IV |
| 7662 | Prime: Quiet Waters | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 7722 | Souldance V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |

Conditions that could not be judged, by the pairs that need them: `not learned(7665)` 71; `IsCloudRainActive == 1 and buff(28285,0,0) and summons out(60207,4,1)` 68; `hit connected` 2; `buff(28285,0,0) and summons out(60207,4,1)` 1.

7662 Prime: Quiet Waters (1120% x1) adds attacks to: Absolute: Cloud Flower.

## Left out

66 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 32: replaced by a later version, or the form or a stronger version of a skill
- 19: Awakening only: asks for the awakening weapon or stands in its window
- 9: nothing starts it: a passive or not in use
- 5: a core: one is chosen, and none is taken as chosen
- 1: a passive that adds attacks to other skills: passives

Rage skills ("Black Spirit: ..."), not in this data: 7663 Black Spirit: Wingbeat I, 7664 Black Spirit: Wingbeat II, 7666 Black Spirit: Absolute: Wingbeat, 7667 Black Spirit: Stormfall I, 7668 Black Spirit: Stormfall II, 7669 Black Spirit: Stormfall III, 7670 Black Spirit: Stormfall IV, 7671 Black Spirit: Absolute: Stormfall, 7672 Black Spirit: Prime: Wingbeat, 7673 Black Spirit: Prime: Stormfall I, 7674 Black Spirit: Prime: Stormfall II, 7675 Black Spirit: Prime: Stormfall III, 7723 Black Spirit: Sahee's Descent I, 7724 Black Spirit: Sahee's Descent II, 7725 Black Spirit: Sahee's Descent III, 7726 Black Spirit: Mark of the Moon I, 7727 Black Spirit: Mark of the Moon II, 7728 Black Spirit: Mark of the Moon III, 7737 Black Spirit: Moonlit Blast, 7738 Black Spirit: Flow: River's End, 7743 Black Spirit: Soul Shower.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 491 |
| 7517 | Absolute: Fan Training | 0 | 2056% x1, 2056% x1, 2056% x1, 2056% x1 | same, with a key held or pressed | 150, 135 |
| 7532 | Chain: Fan Kick | 0 | 3756% x3 | same | 146 |
| 7537 | Tigerfly | 5 | 1184% x2 | same | 239 |
| 7540 | Absolute: Silent Strike | 5 | 2440% x2 | same | 125 |
| 7546 | Flow: Stormbolt | 10 | 5202% x2 | same | 251, 256 |
| 7554 | Absolute: Stave Strike | 4 | 1413% x2, 2826% x2 | same, with a key held or pressed | 175, 157 |
| 7558 | Absolute: Cloud Flower | 6 | 2980% x1 | same | 230 |
| 7565 | Absolute: Pummel | 3 | 2192% x2, 2192% x2 | each tooltip line alone | 116, 146, 104, 116 |
| 7569 | Absolute: Fandown | 5 | 1436% x2, 2871% x2 | same, with a key held or pressed | 126, 116, 126, 194 |
| 7600 | Absolute: Bamboo-zled | 0 | 3506% x3 | same | 134 |
| 7601 | Flourish | 5 | 1661% x2 | same | 172 |
| 7607 | Prime: Sagoonja: Bamboo | 7 | 4090% x3 | same | 369, 323, 369, 349 |
| 7608 | Prime: Sagoonja: Chrysanth | 9 | 10848% x1 | same, with every max used | 398, 398, 340, 340 |
| 7609 | Prime: Cloudcarve | 6 | 3884% x2, 4855% x2 | same | 277, 266, 277, 277 |
| 7610 | Prime: Thunderstroke | 7 | 6262% x2 | same | 363, 301, 301, 363 |
| 7611 | Prime: Kaleidoscope Swirl | 9 | 4440% x1, 4440% x3 | same, with every max used | 244, 206, 223 |
| 7612 | Prime: Wingbeat | 5 | 5424% x2, 10847% x2 | same, line by line, over all its pieces | 227 |
| 7616 | Prime: Sagoonja: Orchid IV | 9 | 5616% x3 | same | 416, 363, 310, 356 |
| 7620 | Prime: Flutter Kick IV | 5 | 4125% x2, 4125% x2 | same, with a key held or pressed | 108, 90, 108 |
| 7624 | Prime: Fan Kick IV | 5 | 3756% x2, 3756% x2 | same, with a key held or pressed | 164, 154, 214, 232, 164 |
| 7627 | Prime: Sagoonja: Plum III | 7 | 5497% x3 | same | 228, 218, 214 |
| 7630 | Prime: Stormfall III | 13 | 5679% x1, 5679% x1, 6270% x2 | same, with a key held or pressed | 533, 432, 426, 426, 503 |
| 7633 | Prime: Cloudrise III | 10 | 4370% x5, 7283% x2, 5202% x1 | within the tooltip's max, over all its pieces | 342, 325, 319, 319 |
| 7665 | Thundercall | 10 | 3807% x1 | same, with every max used | 204 |
| 7677 | Kaleidoscope Flower | 9 | 2164% x1, 2705% x4 | same, with every max used | 284, 239 |
| 7678 | Chrysanth Swirl | 7 | 3096% x1 | same, with every max used | 225 |
| 7679 | Prime: Inkwrath | 8 | 3432% x3 | same | 331, 267 |
| 7680 | Inkstroke | 10 | 3168% x1 | same, with every max used | 164 |
| 7681 | Cloudburst | 8 | 2960% x2 | same | 264 |
| 7684 | Prime: Flurry | 7 | 2860% x2, 2860% x2, 4290% x2 | same | 312, 233 |
| 7722 | Souldance V | 0 | 1454% x1, 1454% x2, 1454% x1, 1454% x2, 1454% x1, 1454% x3 | each tooltip line alone | 140 |
| 7744 | Elvia: Purging Flame | 15 | 5376% x1, 5376% x2 | same, with every max used | 252 |
