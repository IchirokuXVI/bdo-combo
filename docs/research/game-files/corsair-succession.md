# Corsair Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`corsair-succession.json`](corsair-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 51 |
| with damage | 37 |
| hits explained | 37 |
| hits not explained | 0 |
| with ways into other skills | 37 |
| starts | 74 |
| pairs "start of A into B" with a way in | 2090 |
| of them only with a condition that could not be judged | 268 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 237 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../corsair-succession/skill-tooltips.json) (S04, 2026-12-22) | 84 of 84 |
| cooldowns | 84 of 84 |
| tooltip lines | 642 the same; 0 only in the game, 0 only in ours |
| key lines | 203 the same; 0 only in the game, 0 only in ours |
| skills with damage | 31 in both; 3 only here, 33 only in ours |
| hits against the tooltip | 27 same; 6 same, with every max used; 3 same, with a key held or pressed; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 4319 of 4323 directly, 4 more when counted in steps of 1/100 s; 95 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 31394 of 137607: kind 21 31030, word 216 355, word 82 45 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 6486 | Splashin' Around X | damage only in ours | | replaced here by 6487 Absolute: Splashin' Around |
| 6495 | Wave Breaker III | damage only in ours | | replaced here by 6496 Absolute: Wave Breaker |
| 6501 | Whirlpool IV | damage only in ours | | replaced here by 6502 Absolute: Whirlpool |
| 6506 | Wave Lash IV | damage only in ours | | replaced here by 6629 Prime: Wave Lash IV |
| 6507 | Absolute: Wave Lash | damage only in ours | | replaced here by 6629 Prime: Wave Lash IV |
| 6511 | Storming Gale IV | damage only in ours | | replaced here by 6633 Prime: Storming Gale IV |
| 6512 | Absolute: Storming Gale | damage only in ours | | replaced here by 6633 Prime: Storming Gale IV |
| 6517 | Crashing Wave V | damage only in ours | | replaced here by 6518 Absolute: Crashing Wave |
| 6523 | Storm Surge V | damage only in ours | | replaced here by 6643 Prime: Storm Surge III |
| 6524 | Absolute: Storm Surge | damage only in ours | | replaced here by 6643 Prime: Storm Surge III |
| 6534 | Flow: Squall III | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 6544 | Tidal Slash IV | damage only in ours | | replaced here by 6545 Absolute: Tidal Slash |
| 6553 | Sea Prowler IV | damage only in ours | | replaced here by 6554 Absolute: Sea Prowler |
| 6558 | Ocean Melancholy IV | damage only in ours | | replaced here by 6637 Prime: Ocean Melancholy IV |
| 6559 | Absolute: Ocean Melancholy | damage only in ours | | replaced here by 6637 Prime: Ocean Melancholy IV |
| 6562 | Mareca: Jet Stream III | damage only in ours | | replaced here by 6649 Prime: Mareca: Jet Stream |
| 6563 | Absolute: Mareca: Jet Stream | damage only in ours | | replaced here by 6649 Prime: Mareca: Jet Stream |
| 6566 | Mareca: Whale Song III | damage only in ours | | replaced here by 6650 Prime: Mareca: Whale Song |
| 6567 | Absolute: Mareca: Whale Song | damage only in ours | | replaced here by 6650 Prime: Mareca: Whale Song |
| 6570 | Mareca: Sea Stroll III | damage only in ours | | replaced here by 6647 Prime: Mareca: Sea Stroll |
| 6571 | Absolute: Mareca: Sea Stroll | damage only in ours | | replaced here by 6647 Prime: Mareca: Sea Stroll |
| 6575 | Mareca: Spiral Soak IV | damage only in ours | | replaced here by 6648 Prime: Mareca: Spiral Soak |
| 6576 | Absolute: Mareca: Spiral Soak | damage only in ours | | replaced here by 6648 Prime: Mareca: Spiral Soak |
| 6580 | Wave Pout IV | damage only in ours | | replaced here by 6652 Prime: Wave Pout |
| 6581 | Absolute: Wave Pout | damage only in ours | | replaced here by 6652 Prime: Wave Pout |
| 6585 | Wipe Out IV | damage only in ours | | replaced here by 6640 Prime: Wipe Out III |
| 6586 | Absolute: Wipe Out | damage only in ours | | replaced here by 6640 Prime: Wipe Out III |
| 6590 | Ocean's Pearl IV | damage only in ours | | replaced here by 6646 Prime: Ocean's Pearl III |
| 6591 | Absolute: Ocean's Pearl | damage only in ours | | replaced here by 6646 Prime: Ocean's Pearl III |
| 6660 | Whirling Slash III | damage only in ours | | replaced here by 6651 Prime: Whirling Slash |
| 6661 | Absolute: Whirling Slash | damage only in ours | | replaced here by 6651 Prime: Whirling Slash |
| 6664 | Flow: Tide's Kiss III | damage only in ours | | no way in the class's file starts it; 10 attacks of other skills' pieces have its number |
| 6667 | Overflow III | damage only in ours | | replaced here by 6668 Absolute: Overflow |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 6674 | Close Quarters: Basic V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 6724 | Elvia: Dark Mists | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 202; `not learned(6736)` 66.

Leaps, taken to land on level ground: 6640 Prime: Wipe Out III.

6624 Prime: Heirloom of the Crow (no damage line) adds attacks to: Absolute: Whirlpool, Absolute: Crashing Wave, Absolute: Squall, Absolute: Tidal Slash, Flow: Raging Torrent III, Absolute: Sea Prowler, Prime: Wave Lash IV, Prime: Storming Gale IV, Prime: Ocean Melancholy IV, Prime: Wipe Out III, Prime: Storm Surge III, Prime: Ocean's Pearl III, Prime: Whirling Slash, Prime: Wave Pout, Rising Whirlpool, Wave Blast, Prime: Cap'n's Orders: Open Fire!, Prime: Ocean's Allure, Vigor Rush.

## Left out

68 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 35: replaced by a later version, or the form or a stronger version of a skill
- 18: Awakening only: asks for the awakening weapon or stands in its window
- 8: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen
- 1: a passive that adds attacks to other skills: passives

Rage skills ("Black Spirit: ..."), not in this data: 6536 Black Spirit: Mareca: Sea Stroll I, 6537 Black Spirit: Mareca: Sea Stroll II, 6538 Black Spirit: Mareca: Sea Stroll III, 6539 Black Spirit: Absolute: Mareca: Sea Stroll, 6593 Black Spirit: Mareca: Whale Song I, 6594 Black Spirit: Mareca: Whale Song II, 6595 Black Spirit: Mareca: Whale Song III, 6596 Black Spirit: Absolute: Mareca: Whale Song, 6656 Black Spirit: Prime: Mareca: Sea Stroll, 6657 Black Spirit: Prime: Mareca: Whale Song, 6708 Black Spirit: Cap'n's Orders: Open Fire! I, 6709 Black Spirit: Cap'n's Orders: Open Fire! II, 6710 Black Spirit: Cap'n's Orders: Open Fire! III, 6711 Black Spirit: Crow's Mark I, 6716 Black Spirit: Crow's Mark II, 6717 Black Spirit: Crow's Mark III, 6734 Black Spirit: Ocean's Allure, 6735 Black Spirit: Close Quarters: Charge, 6739 Black Spirit: Close Quarters: Suppress.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 489 |
| 6487 | Absolute: Splashin' Around | 0 | 2133% x1, 2133% x1, 2133% x1, 2133% x1, 2133% x1, 2133% x1 | same, with a key held or pressed | 143 |
| 6496 | Absolute: Wave Breaker | 0 | 3000% x1 | same | 178, 146, 186 |
| 6502 | Absolute: Whirlpool | 7 | 2228% x1, 2228% x2 | same, with a key held or pressed | 158, 157, 144 |
| 6518 | Absolute: Crashing Wave | 8 | 4883% x1, 3807% x2, 7614% x1 | same | 238, 195, 232 |
| 6525 | Mareca Swing | 4 | 2133% x1 | same | 230, 202, 202, 220 |
| 6535 | Absolute: Squall | 5 | 5866% x2 | same | 115 |
| 6545 | Absolute: Tidal Slash | 5 | 2481% x2 | same | 163, 147 |
| 6548 | Flow: Raging Torrent III | 6 | 2481% x4 | same | 125, 98 |
| 6554 | Absolute: Sea Prowler | 5 | 3408% x1 | same | 150, 172 |
| 6629 | Prime: Wave Lash IV | 9 | 5181% x2, 5181% x1 | same | 146, 178, 163 |
| 6633 | Prime: Storming Gale IV | 7 | 4225% x2, 4225% x1 | same | 146, 130 |
| 6637 | Prime: Ocean Melancholy IV | 7 | 4067% x1 | same, with every max used | 149, 135 |
| 6640 | Prime: Wipe Out III | 9 | 7961% x1, 10612% x2 | same | 211, 209 |
| 6643 | Prime: Storm Surge III | 8 | 4058% x1, 4058% x2 | same, with every max used | 264, 256 |
| 6646 | Prime: Ocean's Pearl III | 8 | 12827% x2 | same | 182, 163 |
| 6647 | Prime: Mareca: Sea Stroll | 12 | 6048% x2, 4253% x2 | same | 334 |
| 6648 | Prime: Mareca: Spiral Soak | 10 | 9186% x1, 15310% x2 | same, with every max used | 188, 169, 160, 102 |
| 6649 | Prime: Mareca: Jet Stream | 20 | 3821% x5, 5411% x2, 5411% x2 | same | 277, 277 |
| 6650 | Prime: Mareca: Whale Song | 12 | 3903% x3, 9757% x2 | same | 203, 141 |
| 6651 | Prime: Whirling Slash | 5 | 1975% x2, 6568% x1 | same | 200, 177, 200, 210 |
| 6652 | Prime: Wave Pout | 6 | 9086% x2 | same | 118, 110, 104 |
| 6658 | Flow: After the Storm | 7 | 4058% x4 | within the tooltip's max | 187, 151 |
| 6665 | Absolute: Tide's Kiss | 6 | 7236% x2 | same | 77 |
| 6668 | Absolute: Overflow | 6 | 6372% x1 | same, with every max used | 155 |
| 6674 | Close Quarters: Basic V | 0 | 2103% x1, 2103% x1, 2103% x1, 2103% x1, 2103% x1, 2103% x1, 2103% x1 | same, with a key held or pressed | 115, 138 |
| 6704 | Pirate's Life For Me | 4 | 3881% x2, 5821% x2 | same | 161, 161 |
| 6718 | Tidal Surge | 10 | 3554% x2 | same | 149 |
| 6719 | Rising Whirlpool | 7 | 6899% x2 | same | 156 |
| 6720 | Wave Blast | 7 | 8631% x2 | same | 158 |
| 6721 | Pearl Blast | 10 | 1409% x1, 2817% x2 | same, with every max used | 145 |
| 6722 | Mareca: Spiral of Dreams | 10 | 3598% x1, 9354% x2 | same, with every max used | 251, 142 |
| 6723 | Mareca: Sea of Dreams | 45 | 2476% x2, 2476% x2 | same | 320 |
| 6724 | Elvia: Dark Mists | 15 | 11790% x1, 11790% x1 | same | 181 |
| 6731 | Prime: Cap'n's Orders: Open Fire! | 9 | 11517% x2 | same | 116, 78 |
| 6732 | Prime: Ocean's Allure | 9 | 1582% x2, 4218% x2 | same | 179, 166 |
| 6736 | Vigor Rush | 9 | 6283% x1, 7853% x2 | same | 225, 220, 180 |
