# Sorceress Succession from the game's files

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`sorceress-succession.json`](sorceress-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 55 |
| with damage | 38 |
| hits explained | 38 |
| hits not explained | 0 |
| with ways into other skills | 38 |
| starts | 58 |
| pairs "start of A into B" with a way in | 1493 |
| of them only with a condition that could not be judged | 53 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 223 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../sorceress-succession/skill-tooltips.json) (S04, 2026-12-22) | 95 of 95 |
| cooldowns | 95 of 95 |
| tooltip lines | 654 the same; 4 only in the game, 4 only in ours |
| key lines | 232 the same; 0 only in the game, 0 only in ours |
| skills with damage | 34 in both; 4 only here, 31 only in ours |
| hits against the tooltip | 28 same; 4 same, with a key held or pressed; 2 same, with every max used; 1 within the tooltip's max, by its summon; 1 same, line by line, over all its pieces; 1 same, line by line; 1 each tooltip line alone |
| the time rule against the lengths stored in the class's file | 4365 of 4369 directly, 4 more when counted in steps of 1/100 s; 40 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 9548 of 141024: kind 21 4065, word 60 3661, word 82 1512, word 216 309, word 246 1 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 93 | Dream of Doom III | damage only in ours | | replaced here by 4572 Prime: Dream of Doom IV |
| 166 | Crow Flare III | damage only in ours | | replaced here by 4585 Prime: Crow Flare III |
| 171 | Midnight Stinger II | damage only in ours | | replaced here by 4592 Prime: Midnight Stinger |
| 348 | Bloody Calamity | damage only in ours | | replaced here by 4593 Prime: Bloody Calamity |
| 583 | Claws of Darkness IV | damage only in ours | | replaced here by 4576 Prime: Claws of Darkness IV |
| 588 | Black Wave IV | damage only in ours | | replaced here by 4582 Prime: Black Wave III |
| 1190 | Shadow Eruption IV | damage only in ours | | replaced here by 4568 Prime: Shadow Eruption IV |
| 1200 | Abyssal Flame III | damage only in ours | | replaced here by 4579 Prime: Abyssal Flame III |
| 1205 | Dark Flame II | damage only in ours | | replaced here by 4594 Prime: Dark Flame |
| 1362 | Darkness Released IV | damage only in ours | | replaced here by 200 Prime: Darkness Released |
| 1418 | Rushing Crow II | damage only in ours | | replaced here by 4595 Prime: Rushing Crow |
| 2869 | Absolute: Black Wave | damage only in ours | | replaced here by 4582 Prime: Black Wave III |
| 2870 | Absolute: Signs of Agony | damage only in ours | | replaced here by 1187 Signs of Agony IV |
| 2871 | Absolute: Shadow Eruption | damage only in ours | | replaced here by 4568 Prime: Shadow Eruption IV |
| 2872 | Absolute: Mark of the Shadow | damage only in ours | | replaced here by 1194 Mark of the Shadow V |
| 2873 | Absolute: Dream of Doom | damage only in ours | | replaced here by 4572 Prime: Dream of Doom IV |
| 2874 | Absolute: Sinister Energy | damage only in ours | | replaced here by 581 Sinister Energy V |
| 2875 | Absolute: Abyssal Flame | damage only in ours | | replaced here by 4579 Prime: Abyssal Flame III |
| 2876 | Absolute: Claws of Darkness | damage only in ours | | replaced here by 4576 Prime: Claws of Darkness IV |
| 2877 | Absolute: Dark Flame | damage only in ours | | replaced here by 4594 Prime: Dark Flame |
| 2878 | Absolute: Dark Split | damage only in ours | | replaced here by 120 Dark Split X |
| 2880 | Absolute: Darkness Released | damage only in ours | | replaced here by 200 Prime: Darkness Released |
| 2881 | Absolute: Shadow Kick | damage only in ours | | replaced here by 199 Shadow Kick |
| 2882 | Absolute: Crow Flare | damage only in ours | | replaced here by 4585 Prime: Crow Flare III |
| 2883 | Absolute: Beak Kick | damage only in ours | | replaced here by 168 Beak Kick II |
| 2885 | Absolute: Midnight Stinger | damage only in ours | | replaced here by 4592 Prime: Midnight Stinger |
| 2886 | Absolute: Bloody Calamity | damage only in ours | | replaced here by 4593 Prime: Bloody Calamity |
| 2887 | Absolute: Rushing Crow | damage only in ours | | replaced here by 4595 Prime: Rushing Crow |
| 2888 | Absolute: Absolute Darkness | damage only in ours | | replaced here by 1432 Absolute Darkness III |
| 4603 | Succession: Beak Kick | damage only in ours | | replaced here by 168 Beak Kick II |
| 4862 | Succession: Signs of Agony | damage only in ours | | replaced here by 1187 Signs of Agony IV |
| 1779 | Scythe Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 1783 | Cartian's Protection | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 1789 | Soul Harvest | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Left out of the table: 4 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(379)` 50; `guard gauge(2,100,0)` 3.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 120 | Dark Split X | 0 | 1219% x1, 2438% x1, 3657% x1, 3657% x1 | same, with every max used | 68 |
| 163 | Dark Backstep | 3 | 435% x2 | same | 74, 74 |
| 168 | Beak Kick II | 4 | 585% x2 | same | 59 |
| 199 | Shadow Kick | 4 | 857% x2 | same | 57 |
| 200 | Prime: Darkness Released | 6 | 7349% x2 | same | 70, 131, 119 |
| 347 | Sinister Omen | 20 | 328% x1, 7661% x1 | within the tooltip's max, by its summon | 166 |
| 379 | Dark Tendrils | 8 | 3621% x1, 5261% x2 | same, with every max used | 204, 128 |
| 581 | Sinister Energy V | 0 | 388% x1 | same | 94, 117 |
| 582 | Storming Crow II | 0 | 1969% x1 | same | 90 |
| 1187 | Signs of Agony IV | 8 | 655% x1 | same | 68 |
| 1194 | Mark of the Shadow V | 6 | 444% x1 | same | 88, 63 |
| 1356 | Shard Explosion | 30 | 2805% x1, 6270% x1, 10395% x1, 15180% x1 | same, with a key held or pressed | 102 |
| 1413 | Flow of Darkness II | 0 | 1796% x1 | same | 87 |
| 1432 | Absolute Darkness III | 0 | 1854% x1 | same | 135 |
| 1500 | Ultimate: Shadow Eruption | 9 | 1242% x2 | same | 114, 126, 94 |
| 1779 | Scythe Training V | 0 | 947% x1, 947% x1, 1421% x1, 947% x1, 947% x1, 1421% x1, 603% x2, 947% x1 | same, with a key held or pressed | 190 |
| 1783 | Cartian's Protection | 6 | 2006% x2 | same | 246 |
| 1789 | Soul Harvest | 5 | 3602% x2, 4829% x2 | same | 150 |
| 2735 | Shadow Ignition | 8 | 4018% x2, 3194% x2 | same | 113 |
| 2736 | Crow Nightmare | 14 | 6725% x2 | same | 104 |
| 2813 | Engulfing Shadow | 7 | 7419% x2 | same | 120 |
| 2814 | Abyssal Blow | 7 | 4753% x2 | same | 69 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 514 |
| 4034 | Shadow Wave | 7 | 3779% x2 | same | 83, 74 |
| 4035 | Shadow Hellfire | 4 | 6440% x2 | same | 86 |
| 4568 | Prime: Shadow Eruption IV | 7 | 5018% x2 | same | 80, 67 |
| 4572 | Prime: Dream of Doom IV | 9 | 6323% x2, 10115% x2 | same, line by line, over all its pieces | 289, 118 |
| 4576 | Prime: Claws of Darkness IV | 5 | 4501% x2 | same | 90, 93 |
| 4579 | Prime: Abyssal Flame III | 7 | 5521% x2, 9237% x2 | same, line by line | 60, 421 |
| 4582 | Prime: Black Wave III | 8 | 5208% x2, 2976% x3 | same, with a key held or pressed | 72 |
| 4585 | Prime: Crow Flare III | 2 | 3510% x2 | same | 113, 113, 117 |
| 4592 | Prime: Midnight Stinger | 2 | 3279% x2 | same | 65, 65 |
| 4593 | Prime: Bloody Calamity | 16 | 9768% x2, 9768% x1, 9768% x2 | each tooltip line alone | 509, 38 |
| 4594 | Prime: Dark Flame | 8 | 2826% x2, 3768% x2 | same, with a key held or pressed | 76, 89 |
| 4595 | Prime: Rushing Crow | 4 | 1600% x2 | same | 103 |
| 4596 | Prime: Turn-back Slash | 5 | 1920% x2, 4510% x2 | same | 238, 201 |
| 4597 | Prime: Violation | 6 | 4044% x2, 5040% x2 | same | 203, 191 |
| 6136 | Elvia: Belated Awareness | 15 | 7455% x3 | same | 195 |
