# Corsair Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`corsair-awakening.json`](corsair-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 66 |
| with damage | 51 |
| hits explained | 51 |
| hits not explained | 0 |
| with ways into other skills | 51 |
| starts | 107 |
| pairs "start of A into B" with a way in | 3106 |
| of them only with a condition that could not be judged | 278 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 237 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../corsair-awakening/skill-tooltips.json) (S04, 2026-12-22) | 93 of 93 |
| cooldowns | 93 of 93 |
| tooltip lines | 705 the same; 0 only in the game, 0 only in ours |
| key lines | 225 the same; 0 only in the game, 0 only in ours |
| skills with damage | 47 in both; 1 only here, 22 only in ours |
| hits against the tooltip | 34 same; 7 same, with a key held or pressed; 7 same, with every max used; 1 within the tooltip's max; 1 same, line by line, over all its pieces; 1 same, line by line |
| the time rule against the lengths stored in the class's file | 4319 of 4323 directly, 4 more when counted in steps of 1/100 s; 95 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 31394 of 137607: kind 21 31030, word 216 355, word 82 45 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 6486 | Splashin' Around X | damage only in ours | | replaced here by 6487 Absolute: Splashin' Around |
| 6495 | Wave Breaker III | damage only in ours | | replaced here by 6496 Absolute: Wave Breaker |
| 6501 | Whirlpool IV | damage only in ours | | replaced here by 6502 Absolute: Whirlpool |
| 6506 | Wave Lash IV | damage only in ours | | replaced here by 6507 Absolute: Wave Lash |
| 6511 | Storming Gale IV | damage only in ours | | replaced here by 6512 Absolute: Storming Gale |
| 6517 | Crashing Wave V | damage only in ours | | replaced here by 6518 Absolute: Crashing Wave |
| 6523 | Storm Surge V | damage only in ours | | replaced here by 6524 Absolute: Storm Surge |
| 6534 | Flow: Squall III | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 6544 | Tidal Slash IV | damage only in ours | | replaced here by 6545 Absolute: Tidal Slash |
| 6553 | Sea Prowler IV | damage only in ours | | replaced here by 6554 Absolute: Sea Prowler |
| 6558 | Ocean Melancholy IV | damage only in ours | | replaced here by 6559 Absolute: Ocean Melancholy |
| 6562 | Mareca: Jet Stream III | damage only in ours | | replaced here by 6563 Absolute: Mareca: Jet Stream |
| 6566 | Mareca: Whale Song III | damage only in ours | | replaced here by 6567 Absolute: Mareca: Whale Song |
| 6570 | Mareca: Sea Stroll III | damage only in ours | | replaced here by 6571 Absolute: Mareca: Sea Stroll |
| 6575 | Mareca: Spiral Soak IV | damage only in ours | | replaced here by 6576 Absolute: Mareca: Spiral Soak |
| 6580 | Wave Pout IV | damage only in ours | | replaced here by 6581 Absolute: Wave Pout |
| 6585 | Wipe Out IV | damage only in ours | | replaced here by 6586 Absolute: Wipe Out |
| 6590 | Ocean's Pearl IV | damage only in ours | | replaced here by 6591 Absolute: Ocean's Pearl |
| 6660 | Whirling Slash III | damage only in ours | | replaced here by 6661 Absolute: Whirling Slash |
| 6664 | Flow: Tide's Kiss III | damage only in ours | | no way in the class's file starts it; 10 attacks of other skills' pieces have its number |
| 6667 | Overflow III | damage only in ours | | replaced here by 6668 Absolute: Overflow |
| 6715 | Code of the Scallywags | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 207; `not learned(6736)` 61; `height(3,1202702336,0)` 10.

Leaps, taken to land on level ground: 6586 Absolute: Wipe Out, 6697 Wave-breaker Patraca, 7402 Tide-splitter Patraca.

## Left out

53 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 23: replaced by a later version, or the form or a stronger version of a skill
- 17: Succession only
- 7: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 6536 Black Spirit: Mareca: Sea Stroll I, 6537 Black Spirit: Mareca: Sea Stroll II, 6538 Black Spirit: Mareca: Sea Stroll III, 6539 Black Spirit: Absolute: Mareca: Sea Stroll, 6593 Black Spirit: Mareca: Whale Song I, 6594 Black Spirit: Mareca: Whale Song II, 6595 Black Spirit: Mareca: Whale Song III, 6596 Black Spirit: Absolute: Mareca: Whale Song, 6656 Black Spirit: Prime: Mareca: Sea Stroll, 6657 Black Spirit: Prime: Mareca: Whale Song, 6708 Black Spirit: Cap'n's Orders: Open Fire! I, 6709 Black Spirit: Cap'n's Orders: Open Fire! II, 6710 Black Spirit: Cap'n's Orders: Open Fire! III, 6711 Black Spirit: Crow's Mark I, 6716 Black Spirit: Crow's Mark II, 6717 Black Spirit: Crow's Mark III, 6734 Black Spirit: Ocean's Allure, 6735 Black Spirit: Close Quarters: Charge, 6739 Black Spirit: Close Quarters: Suppress.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 489 |
| 6487 | Absolute: Splashin' Around | 0 | 2133% x1, 2133% x1, 2133% x1, 2133% x1, 2133% x1, 2133% x1 | same, with a key held or pressed | 143 |
| 6496 | Absolute: Wave Breaker | 0 | 3000% x1 | same | 178, 146, 186 |
| 6502 | Absolute: Whirlpool | 7 | 2228% x1, 2228% x2 | same, with a key held or pressed | 158, 144, 157 |
| 6507 | Absolute: Wave Lash | 12 | 2253% x2 | same | 146, 178, 163 |
| 6512 | Absolute: Storming Gale | 8 | 1718% x2 | same | 146, 119 |
| 6518 | Absolute: Crashing Wave | 8 | 4883% x1, 3807% x2, 7614% x1 | same | 238, 195, 232 |
| 6524 | Absolute: Storm Surge | 9 | 2111% x1, 2111% x2 | same, with every max used | 264 |
| 6525 | Mareca Swing | 4 | 2133% x1 | same | 230, 202, 202, 220 |
| 6535 | Absolute: Squall | 5 | 5866% x2 | same | 115 |
| 6545 | Absolute: Tidal Slash | 5 | 2481% x2 | same | 163, 147 |
| 6548 | Flow: Raging Torrent III | 6 | 2481% x4 | same | 125, 98 |
| 6554 | Absolute: Sea Prowler | 5 | 3408% x1 | same | 150, 172 |
| 6559 | Absolute: Ocean Melancholy | 8 | 2528% x1 | same, with every max used | 149, 135 |
| 6563 | Absolute: Mareca: Jet Stream | 24 | 3443% x2, 3443% x2 | same | 290 |
| 6567 | Absolute: Mareca: Whale Song | 20 | 2104% x3, 5260% x2 | same | 203, 141, 188 |
| 6571 | Absolute: Mareca: Sea Stroll | 20 | 2027% x1, 1802% x2, 2590% x1 | same, with a key held or pressed | 308 |
| 6576 | Absolute: Mareca: Spiral Soak | 16 | 3033% x1, 5055% x2 | same, with every max used | 188, 169, 102, 160 |
| 6581 | Absolute: Wave Pout | 6 | 1308% x2 | same | 118, 110, 104 |
| 6586 | Absolute: Wipe Out | 10 | 3006% x1, 3507% x2 | same | 297, 292 |
| 6591 | Absolute: Ocean's Pearl | 8 | 2934% x1, 2934% x2 | same | 182, 163 |
| 6658 | Flow: After the Storm | 7 | 2111% x4 | within the tooltip's max | 187, 151 |
| 6661 | Absolute: Whirling Slash | 5 | 1616% x2, 5050% x1 | same | 210, 201, 176, 208 |
| 6665 | Absolute: Tide's Kiss | 6 | 7236% x2 | same | 77 |
| 6668 | Absolute: Overflow | 6 | 6372% x1 | same, with every max used | 155 |
| 6674 | Close Quarters: Basic V | 0 | 2103% x1, 2103% x1, 2103% x1, 2103% x1, 2103% x1, 2103% x1, 2103% x1 | same, with a key held or pressed | 115, 138 |
| 6678 | Close Quarters: Suppress IV | 6 | 3719% x2, 5579% x2 | same, with a key held or pressed | 142, 144 |
| 6681 | Spare No Quarter! IV | 8 | 4568% x1, 6850% x2 | same, with every max used | 263, 207 |
| 6682 | Surface-slicer Patraca | 6 | 7522% x2 | same | 180, 166 |
| 6686 | Sea Mist IV | 8 | 2165% x1 | same, with a key held or pressed | 203, 203, 175 |
| 6689 | Sun-shielder Patraca III | 8 | 8884% x2 | same | 246, 246, 227 |
| 6692 | Crow's Mark III | 7 | 8886% x2 | same | 219, 158, 138 |
| 6695 | Cap'n's Orders: Open Fire! III | 10 | 9697% x2, 12931% x2 | same, line by line, over all its pieces | 175, 147 |
| 6696 | Heart-catcher Patraca | 17 | 1664% x1 | same, with a key held or pressed | 127, 127 |
| 6697 | Wave-breaker Patraca | 5 | 2714% x2 | same | 101, 101, 101, 109, 102 |
| 6698 | Flow: Earth-render Patraca | 6 | 8154% x2 | same | 140 |
| 6701 | Light 'Em Up | 9 | 3046% x2 | same | 88 |
| 6702 | Ocean's Allure | 4 | 5616% x2, 1091% x3 | same, line by line | 142 |
| 6703 | Wind-piercer Patraca | 6 | 9023% x2 | same | 166, 155 |
| 6704 | Pirate's Life For Me | 4 | 3881% x2, 5821% x2 | same | 161, 161, 146, 166, 154 |
| 6706 | Close Quarters: Charge | 7 | 8879% x2 | same | 147, 147 |
| 6707 | Entangling Vortex | 6 | 7521% x2 | same | 163 |
| 6718 | Tidal Surge | 10 | 3554% x2 | same | 149 |
| 6719 | Rising Whirlpool | 7 | 6899% x2 | same | 156 |
| 6720 | Wave Blast | 7 | 8631% x2 | same | 158 |
| 6721 | Pearl Blast | 10 | 1409% x1, 2817% x2 | same, with every max used | 145 |
| 6722 | Mareca: Spiral of Dreams | 10 | 3598% x1, 9354% x2 | same, with every max used | 251, 142 |
| 6723 | Mareca: Sea of Dreams | 45 | 2476% x2, 2476% x2 | same | 320 |
| 6724 | Elvia: Dark Mists | 15 | 11790% x1, 11790% x1 | same | 181 |
| 6736 | Vigor Rush | 9 | 6283% x1, 7853% x2 | same | 225, 220, 180 |
| 7402 | Tide-splitter Patraca | 9 | 4865% x2 | same | 149, 149, 139 |
