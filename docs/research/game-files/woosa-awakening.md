# Woosa Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`woosa-awakening.json`](woosa-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 65 |
| with damage | 48 |
| hits explained | 48 |
| hits not explained | 0 |
| with ways into other skills | 48 |
| starts | 131 |
| pairs "start of A into B" with a way in | 3274 |
| of them only with a condition that could not be judged | 133 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 214 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../woosa-awakening/skill-tooltips.json) (S04, 2026-12-22) | 89 of 89 |
| cooldowns | 89 of 89 |
| tooltip lines | 623 the same; 0 only in the game, 0 only in ours |
| key lines | 190 the same; 0 only in the game, 0 only in ours |
| skills with damage | 41 in both; 1 only here, 18 only in ours |
| hits against the tooltip | 19 same; 12 same, with every max used; 8 same, with a key held or pressed; 3 same, line by line; 3 within the tooltip's max; 2 each tooltip line alone; 1 same, line by line, by its summon |
| the time rule against the lengths stored in the class's file | 4412 of 4416 directly, 4 more when counted in steps of 1/100 s; 34 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 23455 of 134283: kind 21 22924, word 216 499, word 75 32 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 7516 | Fan Training X | damage only in ours | | replaced here by 7517 Absolute: Fan Training |
| 7520 | Kaleidoscope Swirl III | damage only in ours | | replaced here by 7521 Absolute: Kaleidoscope Swirl |
| 7525 | Sagoonja: Plum IV | damage only in ours | | replaced here by 7526 Absolute: Sagoonja: Plum |
| 7530 | Stormfall IV | damage only in ours | | replaced here by 7531 Absolute: Stormfall |
| 7535 | Sagoonja: Bamboo III | damage only in ours | | replaced here by 7536 Absolute: Sagoonja: Bamboo |
| 7539 | Silent Strike II | damage only in ours | | replaced here by 7540 Absolute: Silent Strike |
| 7544 | Cloudcarve IV | damage only in ours | | replaced here by 7545 Absolute: Cloudcarve |
| 7549 | Thunderstroke III | damage only in ours | | replaced here by 7550 Absolute: Thunderstroke |
| 7553 | Stave Strike III | damage only in ours | | replaced here by 7554 Absolute: Stave Strike |
| 7557 | Cloud Flower III | damage only in ours | | replaced here by 7558 Absolute: Cloud Flower |
| 7560 | Wingbeat II | damage only in ours | | replaced here by 7561 Absolute: Wingbeat |
| 7564 | Pummel III | damage only in ours | | replaced here by 7565 Absolute: Pummel |
| 7568 | Fandown III | damage only in ours | | replaced here by 7569 Absolute: Fandown |
| 7572 | Flutter Kick III | damage only in ours | | replaced here by 7573 Absolute: Flutter Kick |
| 7576 | Fan Kick III | damage only in ours | | replaced here by 7577 Absolute: Fan Kick |
| 7582 | Cloudrise V | damage only in ours | | replaced here by 7583 Absolute: Cloudrise |
| 7596 | Sagoonja: Chrysanth III | damage only in ours | | replaced here by 7597 Absolute: Sagoonja: Chrysanth |
| 7605 | Sagoonja: Orchid III | damage only in ours | | replaced here by 7606 Absolute: Sagoonja: Orchid |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `not learned(7665)` 67; `IsCloudRainActive == 1 and buff(28285,0,0) and summons out(60207,4,1)` 64; `buff(28285,0,0) and summons out(60207,4,1)` 1; `hit connected` 1.

## Left out

51 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 20: replaced by a later version, or the form or a stronger version of a skill
- 18: Succession only
- 8: nothing starts it: a passive or not in use
- 5: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 7663 Black Spirit: Wingbeat I, 7664 Black Spirit: Wingbeat II, 7666 Black Spirit: Absolute: Wingbeat, 7667 Black Spirit: Stormfall I, 7668 Black Spirit: Stormfall II, 7669 Black Spirit: Stormfall III, 7670 Black Spirit: Stormfall IV, 7671 Black Spirit: Absolute: Stormfall, 7672 Black Spirit: Prime: Wingbeat, 7673 Black Spirit: Prime: Stormfall I, 7674 Black Spirit: Prime: Stormfall II, 7675 Black Spirit: Prime: Stormfall III, 7723 Black Spirit: Sahee's Descent I, 7724 Black Spirit: Sahee's Descent II, 7725 Black Spirit: Sahee's Descent III, 7726 Black Spirit: Mark of the Moon I, 7727 Black Spirit: Mark of the Moon II, 7728 Black Spirit: Mark of the Moon III, 7737 Black Spirit: Moonlit Blast, 7738 Black Spirit: Flow: River's End, 7743 Black Spirit: Soul Shower.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 491 |
| 7517 | Absolute: Fan Training | 0 | 2056% x1, 2056% x1, 2056% x1, 2056% x1 | same, with a key held or pressed | 150, 135 |
| 7521 | Absolute: Kaleidoscope Swirl | 9 | 2698% x1, 4497% x3 | same, with every max used | 244, 206, 223 |
| 7526 | Absolute: Sagoonja: Plum | 8 | 2795% x2 | same | 228, 218, 214 |
| 7531 | Absolute: Stormfall | 15 | 3267% x1, 3183% x1 | same, with every max used | 561, 460, 454, 454, 531 |
| 7532 | Chain: Fan Kick | 0 | 1952% x3 | same | 146 |
| 7536 | Absolute: Sagoonja: Bamboo | 7 | 2374% x3 | same | 367, 325, 347, 367 |
| 7537 | Tigerfly | 5 | 1184% x2 | same | 239 |
| 7540 | Absolute: Silent Strike | 5 | 2440% x2 | same | 125 |
| 7545 | Absolute: Cloudcarve | 8 | 2280% x2, 2850% x2 | same | 298, 274, 298, 284 |
| 7546 | Flow: Stormbolt | 10 | 2453% x2 | same | 251, 256 |
| 7550 | Absolute: Thunderstroke | 8 | 2910% x2 | same | 367, 306, 306, 367 |
| 7554 | Absolute: Stave Strike | 4 | 1413% x2, 2826% x2 | same, with a key held or pressed | 175, 157 |
| 7558 | Absolute: Cloud Flower | 6 | 2980% x1 | same | 230 |
| 7561 | Absolute: Wingbeat | 7 | 3824% x2 | same | 227 |
| 7565 | Absolute: Pummel | 3 | 2192% x2, 2192% x2 | each tooltip line alone | 116, 146, 104, 116 |
| 7569 | Absolute: Fandown | 5 | 1436% x2, 2871% x2 | same, with a key held or pressed | 126, 126, 116, 194 |
| 7573 | Absolute: Flutter Kick | 5 | 1966% x2, 1966% x2 | same, with a key held or pressed | 108, 108, 90 |
| 7577 | Absolute: Fan Kick | 5 | 1464% x2, 1952% x2 | same, with a key held or pressed | 164, 164, 214, 232, 154 |
| 7583 | Absolute: Cloudrise | 12 | 2453% x5, 4089% x2 | same | 350, 322, 322, 330 |
| 7597 | Absolute: Sagoonja: Chrysanth | 9 | 7994% x1 | same, with every max used | 392, 334, 392, 334 |
| 7600 | Absolute: Bamboo-zled | 0 | 2374% x3 | same | 134 |
| 7601 | Flourish | 5 | 1661% x2 | same | 172 |
| 7606 | Absolute: Sagoonja: Orchid | 9 | 4383% x2 | same | 416, 310, 363, 358 |
| 7665 | Thundercall | 10 | 3807% x1 | same, with every max used | 204 |
| 7677 | Kaleidoscope Flower | 9 | 2164% x1, 2705% x4 | same, with every max used | 284, 239 |
| 7678 | Chrysanth Swirl | 7 | 3096% x1 | same, with every max used | 225 |
| 7680 | Inkstroke | 10 | 3168% x1 | same, with every max used | 164 |
| 7681 | Cloudburst | 8 | 2960% x2 | same | 264 |
| 7685 | Bloomburst | 7 | 4359% x1, 1537% x7 | same, line by line | 349, 242, 269, 349, 309, 269 |
| 7686 | Life Lure | 7 | 2762% x2, 3005% x6 | same, line by line | 279, 232, 247, 212 |
| 7687 | Perilous Waltz | 10 | 2768% x1, 3114% x2 | same | 302, 182 |
| 7688 | Soul Cleanse | 5 | 1587% x2, 1587% x1, 1587% x2, 2381% x2, 1827% x3 | within the tooltip's max | 178, 217, 217 |
| 7689 | Flow: Seocheon Field | 7 | 1681% x2, 1681% x2, 1537% x4 | same, line by line | 251, 234 |
| 7690 | Bloom Deluge | 7 | 4477% x2, 1827% x6 | within the tooltip's max | 311, 245, 234, 299, 306 |
| 7691 | Moonlit Blast | 9 | 4049% x1, 4049% x1, 5062% x2 | same, with every max used | 354, 346 |
| 7692 | Flow: Bloom | 0 | 1537% x4 | same, line by line, by its summon | 158, 280, 158, 185 |
| 7696 | Blooming Death IV | 10 | 4785% x1, 4785% x1, 4785% x2 | same, with every max used | 364, 334, 334, 308, 364 |
| 7697 | Flow: River's End | 7 | 7178% x3 | within the tooltip's max | 209, 209 |
| 7701 | Nether Blast IV | 7 | 2826% x2, 4710% x2 | same, with a key held or pressed | 202, 187, 251 |
| 7705 | Netherstrike IV | 5 | 2346% x2, 3909% x2 | same, with a key held or pressed | 211, 190, 190 |
| 7708 | Soul Shower III | 10 | 5218% x1, 5218% x1, 5218% x2 | same, with every max used | 328, 323, 328, 308 |
| 7709 | Flow: Soul Shock | 7 | 9131% x2 | same | 198, 198 |
| 7712 | Mark of the Moon III | 10 | 4949% x1, 3713% x1, 4949% x1 | same, with every max used | 327, 283, 327, 239, 283 |
| 7713 | Flow: Death's Proclamation | 0 | 8662% x2 | same | 294, 334 |
| 7716 | Sahee's Descent III | 9 | 5972% x1, 5972% x1, 6868% x2 | same, with a key held or pressed | 284, 267, 267, 245 |
| 7722 | Souldance V | 0 | 1454% x1, 1454% x2, 1454% x1, 1454% x2, 1454% x1, 1454% x3 | each tooltip line alone | 140 |
| 7744 | Elvia: Purging Flame | 15 | 5376% x1, 5376% x2 | same, with every max used | 252 |
