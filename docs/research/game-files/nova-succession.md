# Nova Succession from the game's files

Checked: 2026-12-24. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`nova-succession.json`](nova-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 58 |
| with damage | 35 |
| hits explained | 35 |
| hits not explained | 0 |
| with ways into other skills | 35 |
| starts | 77 |
| pairs "start of A into B" with a way in | 2339 |
| of them only with a condition that could not be judged | 72 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 242 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../nova-succession/skill-tooltips.json) (S04, 2026-12-21) | 89 of 90 |
| cooldowns | 90 of 90 |
| tooltip lines | 828 the same; 0 only in the game, 1 only in ours |
| key lines | 211 the same; 0 only in the game, 0 only in ours |
| skills with damage | 33 in both; 2 only here, 32 only in ours |
| hits against the tooltip | 14 same; 12 same, with every max used; 7 same, with a key held or pressed; 1 each tooltip line alone; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 4092 of 4096 directly, 4 more when counted in steps of 1/100 s; 32 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 46735 of 239717: kind 21 23157, kind 26 20144, word 47 2680, kind 10 426, word 216 328, word 82 16 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 5986 | 크라툼의 신성 | name |  | the skill is not in use: the game has no English name for it, and its text is the word UNKNOWN |
| 5986 | 크라툼의 신성 | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 5726 | Command: Passed Pawn VI | damage only in ours | | replaced here by 5727 Absolute: Command: Passed Pawn |
| 5727 | Absolute: Command: Passed Pawn | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 5735 | Command: Stamma's Mate V | damage only in ours | | replaced here by 5736 Absolute: Command: Stamma's Mate |
| 5741 | Bitter Reign V | damage only in ours | | replaced here by 5950 Prime: Bitter Reign IV |
| 5742 | Absolute: Bitter Reign | damage only in ours | | replaced here by 5950 Prime: Bitter Reign IV |
| 5746 | Chain Strike IV | damage only in ours | | replaced here by 5747 Absolute: Chain Strike |
| 5750 | Command: Rime Ice III | damage only in ours | | replaced here by 5830 Absolute: Command: Rime Ice |
| 5757 | Face the Darkness VI | damage only in ours | | replaced here by 5758 Absolute: Face the Darkness |
| 5763 | Vengeful Star V | damage only in ours | | replaced here by 5973 Succession: Vengeful Star |
| 5764 | Absolute: Vengeful Star | damage only in ours | | replaced here by 5973 Succession: Vengeful Star |
| 5768 | Icy Thorns IV | damage only in ours | | replaced here by 5954 Prime: Icy Thorns IV |
| 5769 | Absolute: Icy Thorns | damage only in ours | | replaced here by 5954 Prime: Icy Thorns IV |
| 5774 | Command: Frozen Earth V | damage only in ours | | replaced here by 5775 Absolute: Command: Frozen Earth |
| 5779 | Command: Blooming Icy Thorns IV | damage only in ours | | replaced here by 5780 Absolute: Command: Blooming Icy Thorns |
| 5789 | Affliction VI | damage only in ours | | replaced here by 5790 Absolute: Affliction |
| 5795 | Command: Fianchetto V | damage only in ours | | replaced here by 5796 Absolute: Command: Fianchetto |
| 5801 | Command: Frozen Darkness V | damage only in ours | | replaced here by 5802 Absolute: Command: Frozen Darkness |
| 5808 | Storming Star III | damage only in ours | | replaced here by 5999 Prime: Storming Star |
| 5809 | Absolute: Storming Star | damage only in ours | | replaced here by 5999 Prime: Storming Star |
| 5812 | Countergambit III | damage only in ours | | replaced here by 5813 Absolute: Countergambit |
| 5828 | Flowing Star X | damage only in ours | | replaced here by 5829 Absolute: Flowing Star |
| 5832 | Icy Kiss II | damage only in ours | | replaced here by 5833 Absolute: Icy Kiss |
| 5835 | Quoratum's Ascension IV | damage only in ours | | replaced here by 5961 Prime: Quoratum's Ascension III |
| 5836 | Absolute: Quoratum's Ascension | damage only in ours | | replaced here by 5961 Prime: Quoratum's Ascension III |
| 5864 | Icy Prison III | damage only in ours | | replaced here by 5971 Prime: Icy Prison |
| 5865 | Absolute: Icy Prison | damage only in ours | | replaced here by 5971 Prime: Icy Prison |
| 5876 | Punishing Trap I | damage only in ours | | replaced here by 5877 Absolute: Punishing Trap |
| 5932 | Succession: Rime Ice | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 5968 | Succession: Face the Darkness | damage only in ours | | replaced here by 5758 Absolute: Face the Darkness |
| 5972 | Succession: Affliction | damage only in ours | | replaced here by 5790 Absolute: Affliction |
| 5988 | Prime: Passed Pawn III | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 5996 | Prime: King of the Dead | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 5886 | Royal Fencing: Attack V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 5758 | Absolute: Face the Darkness | hits of Succession: Face the Darkness | tooltip 986% x4; found 986%: none | **unexplained**: attacks with this skill's number and a line above its tooltip are only in the pieces of Mauling Star IV; whether they do this damage is not in the file. The data keeps both damages |

Conditions that could not be judged, by the pairs that need them: `not learned(5859)` 72.

## Succession forms

A "Succession: ..." skill that nothing starts: the skill of the same name does its damage.

| skill | name | becomes | damage | hits |
|---|---|---|---|---|
| 5758 | Absolute: Face the Darkness | 5968 Succession: Face the Darkness | 986% x4 | no attack found |
| 5790 | Absolute: Affliction | 5972 Succession: Affliction | 1681% x2 | same |

## Left out

66 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 28: replaced by a later version, or the form or a stronger version of a skill
- 22: Awakening only: asks for the awakening weapon or stands in its window
- 10: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 5866 Black Spirit: Icy Prison I, 5867 Black Spirit: Icy Prison II, 5868 Black Spirit: Icy Prison III, 5869 Black Spirit: Absolute: Icy Prison, 5870 Black Spirit: Command: Frozen Earth I, 5871 Black Spirit: Command: Frozen Earth II, 5872 Black Spirit: Command: Frozen Earth III, 5873 Black Spirit: Command: Frozen Earth IV, 5874 Black Spirit: Command: Frozen Earth V, 5875 Black Spirit: Absolute: Command: Frozen Earth, 5919 Black Spirit: Frozen Ring I, 5920 Black Spirit: Starfall I, 5926 Black Spirit: Royal Fencing: Remise, 5930 Black Spirit: Swooping Ring, 5978 Black Spirit: Prime: Icy Prison, 5979 Black Spirit: Prime: Frozen Earth, 5991 Black Spirit: Frozen Ring II, 5992 Black Spirit: Frozen Ring III, 5993 Black Spirit: Frozen Ring IV, 5994 Black Spirit: Starfall II, 5995 Black Spirit: Starfall III.

Attacks in the class's file whose number is no skill above: 10124 Charge (80).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 464 |
| 5736 | Absolute: Command: Stamma's Mate | 15 | 3000% x1 | same, with every max used | 185, 165, 144 |
| 5747 | Absolute: Chain Strike | 5 | 1865% x2, 1865% x2 | same, with a key held or pressed | 175, 163, 168, 143 |
| 5758 | Absolute: Face the Darkness | 4 | 3550% x2 | same | 137, 112, 117 |
| 5775 | Absolute: Command: Frozen Earth | 16 | 2503% x4 | same | 280 |
| 5780 | Absolute: Command: Blooming Icy Thorns | 10 | 2550% x2, 2550% x2 | same | 234, 216 |
| 5790 | Absolute: Affliction | 0 | 1239% x2 | same | 127, 128, 117, 146 |
| 5796 | Absolute: Command: Fianchetto | 8 | 1350% x1, 1800% x2 | same, with every max used | 218, 206, 142, 192 |
| 5802 | Absolute: Command: Frozen Darkness | 8 | 2796% x2, 932% x1 | same, with every max used | 225, 191, 211, 219 |
| 5813 | Absolute: Countergambit | 7 | 1674% x2, 1674% x2 | same, with a key held or pressed | 159, 116 |
| 5829 | Absolute: Flowing Star | 0 | 2904% x1, 2904% x1, 2904% x1, 2904% x1, 2904% x1 | same, with a key held or pressed | 156 |
| 5830 | Absolute: Command: Rime Ice | 4 | 2807% x2, 2807% x2 | same | 139, 139 |
| 5833 | Absolute: Icy Kiss | 3 | 1972% x2 | same | 106 |
| 5859 | Queen's Gambit | 10 | 8308% x1, 8308% x2 | same, with a key held or pressed | 279, 267 |
| 5877 | Absolute: Punishing Trap | 17 | 1572% x2 | same, with a key held or pressed | 154, 122, 135, 93 |
| 5886 | Royal Fencing: Attack V | 0 | 2589% x1, 2589% x1, 2589% x1, 2589% x1, 2589% x1 | same, with a key held or pressed | 166 |
| 5933 | Quoratum's Closing | 8 | 1011% x2 | same | 148 |
| 5934 | Frozen Chain | 8 | 1935% x1, 3868% x2 | same, with every max used | 178 |
| 5935 | Bitter Star | 6 | 3395% x2, 2830% x2, 1131% x1 | same, with every max used | 196 |
| 5936 | Binding Star | 30 | 4220% x2, 652% x1 | same, with every max used | 176 |
| 5937 | Enter the Darkness | 15 | 2603% x2, 2603% x2 | same | 245 |
| 5938 | Quoratum's Earth | 8 | 7231% x2 | same | 186 |
| 5950 | Prime: Bitter Reign IV | 6 | 4114% x2, 6193% x2, 761% x1 | same | 163, 140, 157, 148 |
| 5954 | Prime: Icy Thorns IV | 5 | 7973% x1, 4329% x2 | same, with every max used | 170, 157, 146, 126 |
| 5958 | Prime: Stamma's Mate IV | 9 | 8960% x1 | same, with every max used | 185, 165, 144 |
| 5961 | Prime: Quoratum's Ascension III | 4 | 2926% x2, 2926% x2 | each tooltip line alone | 120, 112, 114 |
| 5964 | Prime: Fianchetto III | 7 | 2322% x1, 8360% x2 | same, with every max used | 218, 206, 142, 192 |
| 5967 | Prime: Entangling Icy Thorns III | 7 | 5034% x1, 9975% x2 | same, with every max used | 216, 158, 212 |
| 5969 | Prime: Frozen Darkness | 7 | 8397% x2, 1632% x1 | same, with every max used | 216, 184, 197, 202, 182 |
| 5970 | Prime: Frozen Earth | 10 | 7132% x5 | same | 280 |
| 5973 | Succession: Vengeful Star | 5 | 3314% x2, 3314% x2, 3314% x2, 689% x1 | within the tooltip's max | 153 |
| 5974 | Prime: Star's Call | 10 | 2509% x1 | same, with a key held or pressed | 136 |
| 5975 | Prime: Swooping Ring | 8 | 6787% x2 | same | 168 |
| 5998 | Elvia: Distorted Eternity | 15 | 7860% x3 | same | 173 |
| 5999 | Prime: Storming Star | 10 | 1877% x1, 14013% x2 | same, with every max used | 222 |
