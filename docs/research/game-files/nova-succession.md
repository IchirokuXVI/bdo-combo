# Nova Succession from the game's files

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`nova-succession.json`](nova-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 59 |
| with damage | 36 |
| hits explained | 36 |
| hits not explained | 0 |
| with ways into other skills | 36 |
| starts | 79 |
| pairs "start of A into B" with a way in | 2478 |
| of them only with a condition that could not be judged | 74 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 242 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../nova-succession/skill-tooltips.json) (S04, 2026-12-21) | 89 of 90 |
| cooldowns | 90 of 90 |
| tooltip lines | 828 the same; 0 only in the game, 1 only in ours |
| key lines | 211 the same; 0 only in the game, 0 only in ours |
| skills with damage | 34 in both; 2 only here, 31 only in ours |
| hits against the tooltip | 14 same; 13 same, with every max used; 7 same, with a key held or pressed; 1 each tooltip line alone; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 4092 of 4096 directly, 4 more when counted in steps of 1/100 s; 32 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 46735 of 239717: kind 21 23157, kind 26 20144, word 47 2680, kind 10 426, word 216 328, word 82 16 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 5986 | 크라툼의 신성 | name |  | the skill is not in use: the game has no English name for it, and its text is the word UNKNOWN |
| 5986 | 크라툼의 신성 | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 5726 | Command: Passed Pawn VI | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 5727 | Absolute: Command: Passed Pawn | damage only in ours | | replaced here by 5726 Command: Passed Pawn VI |
| 5736 | Absolute: Command: Stamma's Mate | damage only in ours | | replaced here by 5735 Command: Stamma's Mate V |
| 5741 | Bitter Reign V | damage only in ours | | replaced here by 5950 Prime: Bitter Reign IV |
| 5742 | Absolute: Bitter Reign | damage only in ours | | replaced here by 5950 Prime: Bitter Reign IV |
| 5747 | Absolute: Chain Strike | damage only in ours | | replaced here by 5746 Chain Strike IV |
| 5758 | Absolute: Face the Darkness | damage only in ours | | replaced here by 5757 Face the Darkness VI |
| 5764 | Absolute: Vengeful Star | damage only in ours | | replaced here by 5763 Vengeful Star V |
| 5768 | Icy Thorns IV | damage only in ours | | replaced here by 5954 Prime: Icy Thorns IV |
| 5769 | Absolute: Icy Thorns | damage only in ours | | replaced here by 5954 Prime: Icy Thorns IV |
| 5775 | Absolute: Command: Frozen Earth | damage only in ours | | replaced here by 5774 Command: Frozen Earth V |
| 5780 | Absolute: Command: Blooming Icy Thorns | damage only in ours | | replaced here by 5779 Command: Blooming Icy Thorns IV |
| 5790 | Absolute: Affliction | damage only in ours | | replaced here by 5789 Affliction VI |
| 5796 | Absolute: Command: Fianchetto | damage only in ours | | replaced here by 5795 Command: Fianchetto V |
| 5802 | Absolute: Command: Frozen Darkness | damage only in ours | | replaced here by 5801 Command: Frozen Darkness V |
| 5808 | Storming Star III | damage only in ours | | replaced here by 5999 Prime: Storming Star |
| 5809 | Absolute: Storming Star | damage only in ours | | replaced here by 5999 Prime: Storming Star |
| 5813 | Absolute: Countergambit | damage only in ours | | replaced here by 5812 Countergambit III |
| 5829 | Absolute: Flowing Star | damage only in ours | | replaced here by 5828 Flowing Star X |
| 5830 | Absolute: Command: Rime Ice | damage only in ours | | replaced here by 5750 Command: Rime Ice III |
| 5833 | Absolute: Icy Kiss | damage only in ours | | replaced here by 5832 Icy Kiss II |
| 5835 | Quoratum's Ascension IV | damage only in ours | | replaced here by 5961 Prime: Quoratum's Ascension III |
| 5836 | Absolute: Quoratum's Ascension | damage only in ours | | replaced here by 5961 Prime: Quoratum's Ascension III |
| 5864 | Icy Prison III | damage only in ours | | replaced here by 5971 Prime: Icy Prison |
| 5865 | Absolute: Icy Prison | damage only in ours | | replaced here by 5971 Prime: Icy Prison |
| 5877 | Absolute: Punishing Trap | damage only in ours | | replaced here by 5876 Punishing Trap I |
| 5932 | Succession: Rime Ice | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 5968 | Succession: Face the Darkness | damage only in ours | | replaced here by 5757 Face the Darkness VI |
| 5972 | Succession: Affliction | damage only in ours | | replaced here by 5789 Affliction VI |
| 5988 | Prime: Passed Pawn III | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 5996 | Prime: King of the Dead | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 5886 | Royal Fencing: Attack V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |

Conditions that could not be judged, by the pairs that need them: `not learned(5859)` 74.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 464 |
| 5735 | Command: Stamma's Mate V | 15 | 2747% x1 | same, with every max used | 185, 165, 144 |
| 5746 | Chain Strike IV | 5 | 1688% x2, 1688% x2 | same, with a key held or pressed | 175, 163, 168, 143 |
| 5750 | Command: Rime Ice III | 5 | 1330% x2, 1330% x2 | same | 139 |
| 5757 | Face the Darkness VI | 5 | 1586% x2 | same | 137, 117 |
| 5763 | Vengeful Star V | 5 | 2071% x2, 2071% x2, 2071% x2, 431% x1 | same, with every max used | 161, 167, 141, 154, 199, 169, 229 |
| 5774 | Command: Frozen Earth V | 17 | 2248% x4 | same | 280 |
| 5779 | Command: Blooming Icy Thorns IV | 11 | 2406% x2, 2406% x2 | same | 234, 216 |
| 5789 | Affliction VI | 0 | 1113% x2 | same | 127, 117, 147 |
| 5795 | Command: Fianchetto V | 8 | 1212% x1, 1616% x2 | same, with every max used | 218, 206, 142, 192 |
| 5801 | Command: Frozen Darkness V | 9 | 2463% x2, 822% x1 | same, with every max used | 225, 191, 211, 219 |
| 5812 | Countergambit III | 8 | 1197% x2, 1197% x2 | same, with a key held or pressed | 159, 116 |
| 5828 | Flowing Star X | 0 | 2625% x1, 2625% x1, 2625% x1, 2625% x1, 2625% x1 | same, with a key held or pressed | 156 |
| 5832 | Icy Kiss II | 4 | 1304% x2 | same | 106 |
| 5859 | Queen's Gambit | 10 | 8308% x1, 8308% x2 | same, with a key held or pressed | 279, 267 |
| 5876 | Punishing Trap I | 17 | 966% x2 | same, with a key held or pressed | 154, 135 |
| 5886 | Royal Fencing: Attack V | 0 | 2589% x1, 2589% x1, 2589% x1, 2589% x1, 2589% x1 | same, with a key held or pressed | 166 |
| 5933 | Quoratum's Closing | 8 | 1011% x2 | same | 148 |
| 5934 | Frozen Chain | 8 | 1935% x1, 3868% x2 | same, with every max used | 178 |
| 5935 | Bitter Star | 6 | 3395% x2, 2830% x2, 1131% x1 | same, with every max used | 196 |
| 5936 | Binding Star | 30 | 4220% x2, 652% x1 | same, with every max used | 176 |
| 5937 | Enter the Darkness | 15 | 2603% x2, 2603% x2 | same | 245 |
| 5938 | Quoratum's Earth | 8 | 7231% x2 | same | 186 |
| 5950 | Prime: Bitter Reign IV | 6 | 4114% x2, 6193% x2, 761% x1 | same | 163, 140, 157, 148 |
| 5954 | Prime: Icy Thorns IV | 5 | 7973% x1, 4329% x2 | same, with every max used | 170, 157, 126, 146 |
| 5958 | Prime: Stamma's Mate IV | 9 | 8960% x1 | same, with every max used | 185, 165, 144 |
| 5961 | Prime: Quoratum's Ascension III | 4 | 2926% x2, 2926% x2 | each tooltip line alone | 120, 112, 114 |
| 5964 | Prime: Fianchetto III | 7 | 2322% x1, 8360% x2 | same, with every max used | 218, 206, 142, 192 |
| 5967 | Prime: Entangling Icy Thorns III | 7 | 5034% x1, 9975% x2 | same, with every max used | 216, 212, 158 |
| 5969 | Prime: Frozen Darkness | 7 | 8397% x2, 1632% x1 | same, with every max used | 216, 184, 197, 202, 182 |
| 5970 | Prime: Frozen Earth | 10 | 7132% x5 | same | 280 |
| 5973 | Succession: Vengeful Star | 5 | 3314% x2, 3314% x2, 3314% x2, 689% x1 | within the tooltip's max | 153 |
| 5974 | Prime: Star's Call | 10 | 2509% x1 | same, with a key held or pressed | 136 |
| 5975 | Prime: Swooping Ring | 8 | 6787% x2 | same | 168 |
| 5998 | Elvia: Distorted Eternity | 15 | 7860% x3 | same | 173 |
| 5999 | Prime: Storming Star | 10 | 1877% x1, 14013% x2 | same, with every max used | 222 |
