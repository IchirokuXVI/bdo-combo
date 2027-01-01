# Shai Talent from the game's files

Checked: 2027-01-01. Client 3569, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`shai-talent.json`](shai-talent.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 49 |
| with damage | 21 |
| hits explained | 21 |
| hits not explained | 0 |
| with ways into other skills | 21 |
| starts | 42 |
| pairs "start of A into B" with a way in | 633 |
| of them only with a condition that could not be judged | 0 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 110 the same class, 0 another class, 44 not in ours |
| names, against [`skill-tooltips.json`](../shai-talent/skill-tooltips.json) (S04, 2026-12-22) | 49 of 49 |
| cooldowns | 49 of 49 |
| tooltip lines | 254 the same; 0 only in the game, 0 only in ours |
| key lines | 126 the same; 0 only in the game, 0 only in ours |
| skills with damage | 19 in both; 1 only here, 0 only in ours |
| hits against the tooltip | 14 same; 5 same, with every max used; 1 within the tooltip's max, over all its pieces; 1 same, line by line, by its summon |
| the time rule against the lengths stored in the class's file | 3900 of 3904 directly, 4 more when counted in steps of 1/100 s; 25 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 475 of 50038: word 216 475 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

## Left out

11 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 11: nothing starts it: a passive or not in use

Rage skills ("Black Spirit: ..."), not in this data: 3894 Black Spirit: One-Two-Three I, 3895 Black Spirit: One-Two-Three II, 3896 Black Spirit: One-Two-Three III, 3897 Black Spirit: One-Two-Three IV, 3898 Black Spirit: One-Two-Three V.

Attacks in the class's file whose number is no skill above: 10127 Taunt (27).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 492 |
| 3850 | Swing Swing X | 0 | 3326% x1 | same | 263 |
| 3854 | Twirl IV | 0 | 1989% x1, 2678% x1 | same, with every max used | 266, 254, 250, 254 |
| 3858 | Sprinkle-Sparkle IV | 0 | 4220% x1 | same | 169, 187, 169 |
| 3866 | One-Two-Three V | 5 | 3082% x1, 2232% x1, 6595% x1 | within the tooltip's max, over all its pieces | 344, 314, 345, 317, 326 |
| 3869 | Hop-Three III | 3 | 3637% x1 | same, with every max used | 268, 252, 276 |
| 3874 | Kwik-Two V | 4 | 3822% x1 | same, with every max used | 209, 211, 195 |
| 3878 | Twirl-Three IV | 3 | 2672% x3, 4453% x1 | same, with every max used | 322, 309, 294 |
| 3884 | Eat This! VI | 5 | 7550% x2 | same | 244, 215, 229 |
| 3889 | Go Away III | 6 | 2659% x2 | same | 103 |
| 4100 | Earth's Tremble | 15 | 10114% x2 | same | 191, 120 |
| 4101 | Forest's Echo | 6 | 2624% x8 | same | 325, 255 |
| 4204 | Go! | 0 | 6595% x9 | same | 356, 356 |
| 4229 | Sun's Fury | 8 | 12628% x2 | same | 209, 132 |
| 4613 | Over There! | 30 | 3852% x1 | same, line by line, by its summon | 253 |
| 4615 | Tumble Wumble! | 5 | 3405% x2 | same | 256 |
| 4616 | Twirl-Boom! | 5 | 7720% x2 | same | 203 |
| 4619 | Stick to Me! | 20 | 3503% x1 | same, with every max used | 306 |
| 6120 | Now! | 12 | 1601% x1 | same | 396 |
| 6135 | Elvia: Rascal | 15 | 5484% x5 | same | 219 |
| 6767 | Try This! | 7 | 7070% x3 | same | 326 |
