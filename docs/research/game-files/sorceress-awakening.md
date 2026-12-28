# Sorceress Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`sorceress-awakening.json`](sorceress-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 71 |
| with damage | 49 |
| hits explained | 48 |
| hits not explained | 1 |
| with ways into other skills | 48 |
| starts | 68 |
| pairs "start of A into B" with a way in | 1634 |
| of them only with a condition that could not be judged | 83 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 223 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../sorceress-awakening/skill-tooltips.json) (S04, 2026-12-22) | 95 of 95 |
| cooldowns | 95 of 95 |
| tooltip lines | 637 the same; 4 only in the game, 4 only in ours |
| key lines | 236 the same; 0 only in the game, 0 only in ours |
| skills with damage | 47 in both; 1 only here, 18 only in ours |
| hits against the tooltip | 33 same; 7 same, with a key held or pressed; 3 same, with every max used; 2 same, line by line; 1 within the tooltip's max, by its summon; 1 within the tooltip's max; 1 no attack found; 1 same, line by line, over all its pieces |
| the time rule against the lengths stored in the class's file | 4419 of 4423 directly, 4 more when counted in steps of 1/100 s; 40 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 9548 of 141024: kind 21 4065, word 60 3661, word 82 1512, word 216 309, word 246 1 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 93 | Dream of Doom III | damage only in ours | | replaced here by 2873 Absolute: Dream of Doom |
| 120 | Dark Split X | damage only in ours | | replaced here by 2878 Absolute: Dark Split |
| 166 | Crow Flare III | damage only in ours | | replaced here by 2882 Absolute: Crow Flare |
| 168 | Beak Kick II | damage only in ours | | replaced here by 2883 Absolute: Beak Kick |
| 171 | Midnight Stinger II | damage only in ours | | replaced here by 2885 Absolute: Midnight Stinger |
| 199 | Shadow Kick | damage only in ours | | replaced here by 2881 Absolute: Shadow Kick |
| 348 | Bloody Calamity | damage only in ours | | replaced here by 2886 Absolute: Bloody Calamity |
| 581 | Sinister Energy V | damage only in ours | | replaced here by 2874 Absolute: Sinister Energy |
| 583 | Claws of Darkness IV | damage only in ours | | replaced here by 2876 Absolute: Claws of Darkness |
| 588 | Black Wave IV | damage only in ours | | replaced here by 2869 Absolute: Black Wave |
| 1187 | Signs of Agony IV | damage only in ours | | replaced here by 2870 Absolute: Signs of Agony |
| 1190 | Shadow Eruption IV | damage only in ours | | replaced here by 2871 Absolute: Shadow Eruption |
| 1194 | Mark of the Shadow V | damage only in ours | | replaced here by 2872 Absolute: Mark of the Shadow |
| 1200 | Abyssal Flame III | damage only in ours | | replaced here by 2875 Absolute: Abyssal Flame |
| 1205 | Dark Flame II | damage only in ours | | replaced here by 2877 Absolute: Dark Flame |
| 1362 | Darkness Released IV | damage only in ours | | replaced here by 2880 Absolute: Darkness Released |
| 1418 | Rushing Crow II | damage only in ours | | replaced here by 2887 Absolute: Rushing Crow |
| 1432 | Absolute Darkness III | damage only in ours | | replaced here by 2888 Absolute: Absolute Darkness |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 1801 | Flow: Cry of Darkness | hits | tooltip 1398% x2; found 1398%: none | **unexplained** |

Left out of the table: 4 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(379)` 42; `summons out(60126,2,0)` 21; `guard gauge(2,100,0)` 20.

## Left out

48 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 18: replaced by a later version, or the form or a stronger version of a skill
- 16: Succession only
- 12: nothing starts it: a passive or not in use
- 2: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3500 Black Spirit: Bloody Calamity, 3501 Black Spirit: Absolute: Bloody Calamity, 3503 Black Spirit: Cartian's Nightmare I.

## Notes

- Flow: Cry of Darkness makes the summoned Blades of Darkness explode (1398% x2 for each). Those attacks are not found: neither in the class's file nor under a summon.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 94 | Ultimate: Dark Flame | 20 | 1571% x3 | same | 96 |
| 163 | Dark Backstep | 3 | 435% x2 | same | 74 |
| 347 | Sinister Omen | 20 | 328% x25, 7661% x1 | within the tooltip's max, by its summon | 166 |
| 379 | Dark Tendrils | 8 | 3621% x1, 5261% x2 | same, with every max used | 204, 128 |
| 582 | Storming Crow II | 0 | 1969% x1 | same | 90 |
| 1356 | Shard Explosion | 30 | 2805% x1, 6270% x1, 10395% x1, 15180% x1 | same, with a key held or pressed | 102 |
| 1412 | Swirling Darkness III | 8 | 6614% x2, 7143% x2 | same | 209 |
| 1413 | Flow of Darkness II | 0 | 1796% x1 | same | 87 |
| 1500 | Ultimate: Shadow Eruption | 9 | 1242% x2 | same | 114 |
| 1779 | Scythe Training V | 0 | 947% x1, 947% x1, 1421% x1, 947% x1, 947% x1, 1421% x1, 603% x2, 947% x1 | same, with a key held or pressed | 190 |
| 1782 | Turn-back Slash III | 5 | 2032% x2, 5082% x2 | same | 142, 106 |
| 1783 | Cartian's Protection | 6 | 2006% x2 | same | 246 |
| 1784 | Flow: Vile Plan | 5 | 2432% x2, 4863% x2 | same | 125, 156 |
| 1788 | Dead Hunt IV | 6 | 2561% x2, 2561% x2, 2561% x1, 2561% x2 | same, with a key held or pressed | 176, 169 |
| 1789 | Soul Harvest | 5 | 3602% x2, 4829% x2 | same | 150, 153 |
| 1791 | Wings of the Crow | 4 | 3767% x2 | same | 111 |
| 1796 | Grim Reaper's Judgment IV | 8 | 9020% x2, 10607% x3 | same, line by line | 268 |
| 1800 | Blade of Darkness | 8 | 5187% x2, 928% x12 | within the tooltip's max | 227, 177 |
| 1801 | Flow: Cry of Darkness | 2 | 1398% x2 | no attack found | 170 |
| 1804 | Violation III | 6 | 3644% x4, 4555% x2 | same | 214, 187 |
| 1805 | Nightmare | 20 | 553% x2 | same, with a key held or pressed | 397 |
| 1810 | Cartian's Nightmare IV | 15 | 5074% x7, 5074% x7 | same, with a key held or pressed | 313 |
| 2735 | Shadow Ignition | 8 | 4018% x2, 3194% x2 | same | 113 |
| 2736 | Crow Nightmare | 14 | 6725% x2 | same | 104 |
| 2813 | Engulfing Shadow | 7 | 7419% x2 | same | 120 |
| 2814 | Abyssal Blow | 7 | 4753% x2 | same | 69 |
| 2869 | Absolute: Black Wave | 10 | 2475% x2 | same | 72 |
| 2870 | Absolute: Signs of Agony | 8 | 697% x1 | same | 68 |
| 2871 | Absolute: Shadow Eruption | 7 | 2124% x2 | same | 73, 67 |
| 2872 | Absolute: Mark of the Shadow | 6 | 730% x1 | same | 88, 63 |
| 2873 | Absolute: Dream of Doom | 10 | 2766% x2 | same, with a key held or pressed | 295 |
| 2874 | Absolute: Sinister Energy | 0 | 644% x1 | same | 94, 117 |
| 2875 | Absolute: Abyssal Flame | 7 | 842% x1, 1263% x2 | same, line by line | 60, 130 |
| 2876 | Absolute: Claws of Darkness | 0 | 1260% x2 | same | 90 |
| 2877 | Absolute: Dark Flame | 6 | 1571% x3, 1571% x2 | same, with a key held or pressed | 86 |
| 2878 | Absolute: Dark Split | 0 | 1298% x1, 2596% x1, 3894% x1, 3894% x1 | same, with every max used | 68 |
| 2880 | Absolute: Darkness Released | 6 | 813% x2 | same | 70, 119, 134, 70 |
| 2881 | Absolute: Shadow Kick | 2 | 1216% x2 | same | 57 |
| 2882 | Absolute: Crow Flare | 5 | 1705% x2 | same | 113, 113, 117 |
| 2883 | Absolute: Beak Kick | 4 | 680% x2 | same | 59 |
| 2885 | Absolute: Midnight Stinger | 2 | 761% x2 | same | 59, 64, 10 |
| 2886 | Absolute: Bloody Calamity | 20 | 4188% x2, 3490% x2 | same, line by line, over all its pieces | 143 |
| 2887 | Absolute: Rushing Crow | 4 | 1310% x2 | same | 88 |
| 2888 | Absolute: Absolute Darkness | 0 | 2046% x1 | same | 135 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 514 |
| 4034 | Shadow Wave | 7 | 3779% x2 | same | 83, 74 |
| 4035 | Shadow Hellfire | 4 | 6440% x2 | same | 86 |
| 6136 | Elvia: Belated Awareness | 15 | 7455% x3 | same | 195 |
| 6452 | Flow: Soul Reaper | 7 | 4702% x1, 6269% x2 | same, with every max used | 238 |
