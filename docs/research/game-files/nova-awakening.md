# Nova Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`nova-awakening.json`](nova-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 70 |
| with damage | 50 |
| hits explained | 50 |
| hits not explained | 0 |
| with ways into other skills | 50 |
| starts | 100 |
| pairs "start of A into B" with a way in | 2878 |
| of them only with a condition that could not be judged | 297 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 242 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../nova-awakening/skill-tooltips.json) (S04, 2026-12-21) | 96 of 97 |
| cooldowns | 97 of 97 |
| tooltip lines | 806 the same; 0 only in the game, 1 only in ours |
| key lines | 204 the same; 0 only in the game, 0 only in ours |
| skills with damage | 48 in both; 1 only here, 21 only in ours |
| hits against the tooltip | 28 same; 11 same, with a key held or pressed; 10 same, with every max used; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 4146 of 4150 directly, 4 more when counted in steps of 1/100 s; 32 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 46735 of 239717: kind 21 23157, kind 26 20144, word 47 2680, kind 10 426, word 216 328, word 82 16 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 5986 | 크라툼의 신성 | name |  | the skill is not in use: the game has no English name for it, and its text is the word UNKNOWN |
| 5986 | 크라툼의 신성 | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 5726 | Command: Passed Pawn VI | damage only in ours | | replaced here by 5727 Absolute: Command: Passed Pawn |
| 5727 | Absolute: Command: Passed Pawn | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 5735 | Command: Stamma's Mate V | damage only in ours | | replaced here by 5736 Absolute: Command: Stamma's Mate |
| 5741 | Bitter Reign V | damage only in ours | | replaced here by 5742 Absolute: Bitter Reign |
| 5746 | Chain Strike IV | damage only in ours | | replaced here by 5747 Absolute: Chain Strike |
| 5750 | Command: Rime Ice III | damage only in ours | | replaced here by 5830 Absolute: Command: Rime Ice |
| 5757 | Face the Darkness VI | damage only in ours | | replaced here by 5758 Absolute: Face the Darkness |
| 5763 | Vengeful Star V | damage only in ours | | replaced here by 5764 Absolute: Vengeful Star |
| 5768 | Icy Thorns IV | damage only in ours | | replaced here by 5769 Absolute: Icy Thorns |
| 5774 | Command: Frozen Earth V | damage only in ours | | replaced here by 5775 Absolute: Command: Frozen Earth |
| 5779 | Command: Blooming Icy Thorns IV | damage only in ours | | replaced here by 5780 Absolute: Command: Blooming Icy Thorns |
| 5789 | Affliction VI | damage only in ours | | replaced here by 5790 Absolute: Affliction |
| 5795 | Command: Fianchetto V | damage only in ours | | replaced here by 5796 Absolute: Command: Fianchetto |
| 5801 | Command: Frozen Darkness V | damage only in ours | | replaced here by 5802 Absolute: Command: Frozen Darkness |
| 5808 | Storming Star III | damage only in ours | | replaced here by 5809 Absolute: Storming Star |
| 5812 | Countergambit III | damage only in ours | | replaced here by 5813 Absolute: Countergambit |
| 5828 | Flowing Star X | damage only in ours | | replaced here by 5829 Absolute: Flowing Star |
| 5832 | Icy Kiss II | damage only in ours | | replaced here by 5833 Absolute: Icy Kiss |
| 5835 | Quoratum's Ascension IV | damage only in ours | | replaced here by 5836 Absolute: Quoratum's Ascension |
| 5864 | Icy Prison III | damage only in ours | | replaced here by 5865 Absolute: Icy Prison |
| 5876 | Punishing Trap I | damage only in ours | | replaced here by 5877 Absolute: Punishing Trap |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `buff(18316,0,0)` 155; `not learned(5859)` 58; `not buff(18316,0,0)` 57; `sub resource(4,1000,0)` 27.

## Left out

54 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 22: replaced by a later version, or the form or a stronger version of a skill
- 17: Succession only
- 9: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 5866 Black Spirit: Icy Prison I, 5867 Black Spirit: Icy Prison II, 5868 Black Spirit: Icy Prison III, 5869 Black Spirit: Absolute: Icy Prison, 5870 Black Spirit: Command: Frozen Earth I, 5871 Black Spirit: Command: Frozen Earth II, 5872 Black Spirit: Command: Frozen Earth III, 5873 Black Spirit: Command: Frozen Earth IV, 5874 Black Spirit: Command: Frozen Earth V, 5875 Black Spirit: Absolute: Command: Frozen Earth, 5919 Black Spirit: Frozen Ring I, 5920 Black Spirit: Starfall I, 5926 Black Spirit: Royal Fencing: Remise, 5930 Black Spirit: Swooping Ring, 5978 Black Spirit: Prime: Icy Prison, 5979 Black Spirit: Prime: Frozen Earth, 5991 Black Spirit: Frozen Ring II, 5992 Black Spirit: Frozen Ring III, 5993 Black Spirit: Frozen Ring IV, 5994 Black Spirit: Starfall II, 5995 Black Spirit: Starfall III.

Attacks in the class's file whose number is no skill above: 10124 Charge (80).

## Notes

- The Accel skills hit with the number of the skill they are a version of, one line further: `hits_under` in the data.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 464 |
| 5736 | Absolute: Command: Stamma's Mate | 15 | 3000% x1 | same, with every max used | 185, 165, 144 |
| 5742 | Absolute: Bitter Reign | 6 | 1688% x2, 3375% x2, 451% x1 | same | 198, 136, 182, 173 |
| 5747 | Absolute: Chain Strike | 5 | 1865% x2, 1865% x2 | same, with a key held or pressed | 175, 163, 161, 168 |
| 5758 | Absolute: Face the Darkness | 4 | 3550% x2 | same | 137, 117 |
| 5764 | Absolute: Vengeful Star | 5 | 2191% x2, 2191% x2, 2191% x2, 455% x1 | same, with every max used | 161, 167, 141, 154, 199, 169, 229 |
| 5769 | Absolute: Icy Thorns | 5 | 3816% x1, 2544% x2 | same, with every max used | 173, 155, 159 |
| 5775 | Absolute: Command: Frozen Earth | 16 | 2503% x4 | same | 280 |
| 5780 | Absolute: Command: Blooming Icy Thorns | 10 | 2550% x2, 2550% x2 | same | 234, 216 |
| 5790 | Absolute: Affliction | 0 | 1239% x2 | same | 127, 117, 147 |
| 5796 | Absolute: Command: Fianchetto | 8 | 1350% x1, 1800% x2 | same, with every max used | 218, 206, 142 |
| 5802 | Absolute: Command: Frozen Darkness | 8 | 2796% x2, 932% x1 | same, with every max used | 225, 191, 211, 219 |
| 5806 | Mauling Star IV | 4 | 7100% x4 | within the tooltip's max | 208, 192, 193 |
| 5809 | Absolute: Storming Star | 14 | 1050% x1, 6615% x2 | same, with every max used | 270 |
| 5813 | Absolute: Countergambit | 7 | 1674% x2, 1674% x2 | same, with a key held or pressed | 159, 116 |
| 5829 | Absolute: Flowing Star | 0 | 2904% x1, 2904% x1, 2904% x1, 2904% x1, 2904% x1 | same, with a key held or pressed | 156 |
| 5830 | Absolute: Command: Rime Ice | 4 | 2807% x2, 2807% x2 | same | 139 |
| 5833 | Absolute: Icy Kiss | 3 | 1972% x2 | same | 106 |
| 5836 | Absolute: Quoratum's Ascension | 4 | 1582% x2, 1582% x2 | same, with a key held or pressed | 128, 121, 126 |
| 5859 | Queen's Gambit | 10 | 8308% x1, 8308% x2 | same, with a key held or pressed | 279, 267 |
| 5865 | Absolute: Icy Prison | 6 | 880% x2 | same | 150 |
| 5877 | Absolute: Punishing Trap | 17 | 1572% x2 | same, with a key held or pressed | 154, 135 |
| 5879 | Accel: Twisted Orbit | 3 | 7869% x1 | same | 119, 146 |
| 5881 | Slicing Ring | 8 | 7530% x3 | same | 164, 145 |
| 5886 | Royal Fencing: Attack V | 0 | 2589% x1, 2589% x1, 2589% x1, 2589% x1, 2589% x1 | same, with a key held or pressed | 166, 107 |
| 5890 | Swooping Ring IV | 7 | 7770% x2 | same | 166, 150 |
| 5894 | Comet IV | 5 | 7570% x2 | same | 94, 129 |
| 5898 | Frozen Ring IV | 6 | 6847% x1 | same, with a key held or pressed | 208, 188 |
| 5901 | Royal Fencing: Remise III | 6 | 6127% x1, 6127% x1, 6127% x2 | same, with a key held or pressed | 117 |
| 5904 | Royal Fencing: Fleche III | 6 | 4887% x1, 4887% x1, 4887% x1 | same, with every max used | 119 |
| 5907 | Starfall III | 8 | 10355% x2 | same | 206, 194 |
| 5910 | Accel: Royal Fencing: Fleche | 6 | 4125% x1 | same, with a key held or pressed | 293 |
| 5911 | Accel: Royal Fencing: Remise | 6 | 7407% x1, 7407% x2 | same | 152 |
| 5912 | Accel: Swooping Ring | 7 | 8710% x2 | same | 143, 125, 132, 143 |
| 5913 | Royal Fencing: Lunge | 5 | 5332% x2 | same | 135, 143 |
| 5914 | Accel: Star's Call | 8 | 10832% x2 | same | 90, 92 |
| 5916 | Star's Ring | 10 | 1128% x2, 1128% x2 | same | 118, 98 |
| 5917 | Accel: Star's Ring | 10 | 2845% x1, 2845% x1 | same | 118, 104 |
| 5918 | Star's Call | 8 | 10018% x2, 10018% x1 | same | 235, 171, 230 |
| 5921 | Royal Fencing: Riposte | 6 | 5892% x1, 5892% x1, 5732% x2 | same, with a key held or pressed | 100, 121 |
| 5922 | Twisted Orbit | 3 | 6595% x1 | same | 119, 146 |
| 5933 | Quoratum's Closing | 8 | 1011% x2 | same | 148 |
| 5934 | Frozen Chain | 8 | 1935% x1, 3868% x2 | same, with every max used | 178 |
| 5935 | Bitter Star | 6 | 3395% x2, 2830% x2, 1131% x1 | same, with every max used | 196 |
| 5936 | Binding Star | 30 | 4220% x2, 652% x1 | same, with every max used | 176 |
| 5937 | Enter the Darkness | 15 | 2603% x2, 2603% x2 | same | 245 |
| 5938 | Quoratum's Earth | 8 | 7231% x2 | same | 186 |
| 5998 | Elvia: Distorted Eternity | 15 | 7860% x3 | same | 173 |
| 6469 | Brutal Ring | 6 | 7278% x3 | same | 178 |
| 7401 | Accel: Frozen Ring | 6 | 7225% x4 | same | 145 |
