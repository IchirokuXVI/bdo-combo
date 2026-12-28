# Tamer Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`tamer-awakening.json`](tamer-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 78 |
| with damage | 55 |
| hits explained | 54 |
| hits not explained | 1 |
| with ways into other skills | 55 |
| starts | 90 |
| pairs "start of A into B" with a way in | 1854 |
| of them only with a condition that could not be judged | 210 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 266 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../tamer-awakening/skill-tooltips.json) (S04, 2026-12-22) | 106 of 106 |
| cooldowns | 106 of 106 |
| tooltip lines | 863 the same; 1 only in the game, 2 only in ours |
| key lines | 227 the same; 0 only in the game, 0 only in ours |
| skills with damage | 53 in both; 1 only here, 22 only in ours |
| hits against the tooltip | 32 same; 7 same, with a key held or pressed; 6 same, line by line, over all its versions; 3 each tooltip line alone; 3 same, with every max used; 2 within the tooltip's max, over all its versions; 1 not explained; 1 same, line by line |
| the time rule against the lengths stored in the class's file | 4483 of 4487 directly, 4 more when counted in steps of 1/100 s; 64 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 18442 of 144012: kind 21 14710, word 60 1731, word 246 1680, word 216 321 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 1942 | Legendary Beast Dance: Assimilate | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 2555 | Legendary Beast Dance: Echo | only in the game | Vermillion Bird attack damage 4038% x4 | the website repeats the name of the second line: the damage and hits are equal |
| 2555 | Legendary Beast Dance: Echo | only in ours | Azure Dragon, White Tiger, and Black Turtle attack damage 4038% x4 | the website repeats the name of the second line: the damage and hits are equal |
| 14 | Bolt Wave IV | damage only in ours | | replaced here by 2915 Absolute: Bolt Wave |
| 17 | Jolt Wave III | damage only in ours | | replaced here by 2916 Absolute: Jolt Wave |
| 31 | Heuklang: Leaf Slash | damage only in ours | | no way in the class's file starts it; no attack there has its number, so only its tooltip is known |
| 42 | Flash: Stance Shift II | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 87 | Flash: Pole Thrust III | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 128 | Leaf Slash X | damage only in ours | | replaced here by 2914 Absolute: Leaf Slash |
| 135 | Soaring Kick III | damage only in ours | | replaced here by 2920 Absolute: Soaring Kick |
| 205 | Whiplash V | damage only in ours | | replaced here by 2930 Absolute: Whiplash |
| 212 | Upward Claw V | damage only in ours | | replaced here by 2931 Absolute: Upward Claw |
| 241 | Stretch Kick II | damage only in ours | | replaced here by 2934 Absolute: Stretch Kick |
| 1076 | Fearful Trembling VI | damage only in ours | | replaced here by 2933 Absolute: Fearful Trembling |
| 1219 | Flurry of Kicks IV | damage only in ours | | replaced here by 2917 Absolute: Flurry of Kicks |
| 1221 | Evasive Attack III | damage only in ours | | replaced here by 2918 Absolute: Evasive Attack |
| 1226 | Flash IV | damage only in ours | | replaced here by 2921 Absolute: Flash |
| 1229 | Void Lightning IV | damage only in ours | | replaced here by 2924 Absolute: Void Lightning |
| 1231 | Trample III | damage only in ours | | replaced here by 2925 Absolute: Trample |
| 1234 | Scratch IV | damage only in ours | | replaced here by 2926 Absolute: Scratch |
| 1236 | Throat-Burn III | damage only in ours | | replaced here by 2927 Absolute: Throat-Burn |
| 1245 | Roaring VI | damage only in ours | | replaced here by 2928 Absolute: Roaring |
| 1295 | Surging Tide VI | damage only in ours | | replaced here by 2929 Absolute: Surging Tide |
| 1311 | Lightning of Earth IV | damage only in ours | | replaced here by 2932 Absolute: Lightning of Earth |
| 1347 | Summon Heuklang XI | damage only in ours | | its tooltip line gives no number of hits; in the data as `damage_without_hits` |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 1238 | Heuklang: Lightning of Earth | hits | tooltip 1739% x2, 3618% x3; found 1739%: 3; 3618%: none | **unexplained** |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 92; `word216?` 48; `not learned(1306)` 40; `buff(8009,0,0)` 30.

Leaps, taken to land on level ground: 1938 Skyreach.

## Left out

55 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 21: replaced by a later version, or the form or a stronger version of a skill
- 16: Succession only
- 11: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen
- 1: nothing starts it, but its tooltip has damage; 32 attacks in the whole file have its number

With damage in the tooltip, but nothing starts them: 31 Heuklang: Leaf Slash (32 attacks in the whole file have its number).

Rage skills ("Black Spirit: ..."), not in this data: 3601 Black Spirit: Upward Claw I, 3602 Black Spirit: Upward Claw II, 3603 Black Spirit: Upward Claw III, 3604 Black Spirit: Upward Claw IV, 3605 Black Spirit: Upward Claw V, 3606 Black Spirit: Absolute: Upward Claw, 3607 Black Spirit: Roaring I, 3608 Black Spirit: Roaring II, 3609 Black Spirit: Roaring III, 3610 Black Spirit: Roaring IV, 3611 Black Spirit: Roaring V, 3612 Black Spirit: Roaring VI, 3613 Black Spirit: Absolute: Roaring, 3618 Black Spirit: Legendary Beast Dance I, 3619 Black Spirit: Legendary Beast Dance II, 3620 Black Spirit: Legendary Beast Dance III, 3621 Black Spirit: Legendary Beast Dance IV, 4508 Black Spirit: Prime: Roaring I, 4509 Black Spirit: Prime: Roaring II, 4510 Black Spirit: Prime: Roaring III, 4511 Black Spirit: Prime: Roaring IV, 4512 Black Spirit: Prime: Upward Claw I, 4513 Black Spirit: Prime: Upward Claw II, 4514 Black Spirit: Prime: Upward Claw III, 4515 Black Spirit: Prime: Upward Claw IV.

Attacks in the class's file whose number is no skill above: 10127 Taunt (58).

## Notes

- Heuklang: Lightning of Earth: the file has 3 attacks both for the plain Heuklang and for the Prime one; the tooltip gives the plain one 2.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 32 | Heuklang: Void Lightning | 12 | 1776% x1, 3607% x1 | same, line by line, over all its versions | 265 |
| 33 | Heuklang: Scratch | 4 | 1775% x2, 3605% x2 | same, line by line, over all its versions | 51 |
| 1072 | Heuklang: Whiplash | 0 | 4092% x1, 5016% x1 | same, line by line, over all its versions | 83, 86 |
| 1237 | Heuklang: Throat-Burn | 6 | 3144% x2, 8607% x2 | same, line by line, over all its versions | 114 |
| 1238 | Heuklang: Lightning of Earth | 5 | 1739% x2, 3618% x3 | not explained | 88, 91, 73, 76 |
| 1239 | Heuklang: Surging Tide | 8 | 2030% x1, 2030% x1, 5581% x1, 5581% x1 | within the tooltip's max, over all its versions | 100 |
| 1240 | Heuklang: Roaring | 7 | 2153% x1, 5143% x1 | within the tooltip's max, over all its versions | 154 |
| 1302 | Heuklang: Fearful Trembling | 10 | 5566% x2 | same | 122 |
| 1303 | Heuklang: Trample | 12 | 2691% x2, 3722% x2 | same, line by line, over all its versions | 40, 23 |
| 1305 | Heuklang: Upward Claw | 9 | 2656% x2, 2656% x2, 4903% x2, 4903% x2 | same, line by line, over all its versions | 88, 86 |
| 1306 | Dark Gaoler | 12 | 7495% x2, 7495% x1 | same | 298, 191 |
| 1909 | Celestial Bo Staff Training V | 0 | 852% x2, 852% x1, 852% x1, 852% x2, 852% x2 | each tooltip line alone | 154, 187, 109, 126, 187 |
| 1912 | Skybound Stab III | 6 | 4165% x1, 4165% x2 | same | 166 |
| 1916 | Beast Rampage IV | 4 | 3871% x2, 3871% x2 | same | 223, 216 |
| 1921 | Allround Spinner IV | 7 | 5309% x4, 5309% x2 | same | 254, 246, 8 |
| 1926 | Legendary Beast Dance IV | 4 | 4486% x4, 4486% x4, 8077% x2 | each tooltip line alone | 249, 141, 236, 143 |
| 1927 | Cloud Stomping | 7 | 5665% x1, 3776% x1 | same, with a key held or pressed | 202, 171 |
| 1929 | Echo Pierce III | 6 | 5028% x2 | same | 131, 8 |
| 1932 | Moonlight Strike III | 4 | 4758% x2 | same | 114, 2 |
| 1934 | Flow: Ascension | 3 | 6576% x2 | same | 137 |
| 1935 | Heuklang: Howling | 10 | 531% x4, 6086% x2 | same | 171 |
| 1937 | Flow: Intimidation | 6 | 4516% x2 | same | 163 |
| 1938 | Skyreach | 9 | 2816% x1, 5632% x2 | same | 261 |
| 1939 | Flow: Soaring Strike | 7 | 10777% x2 | same | 230 |
| 1940 | Flow: Full Moon | 5 | 8668% x2 | same | 171 |
| 2555 | Legendary Beast Dance: Echo | 5 | 4038% x4, 8075% x2 | same, line by line | 213, 199 |
| 2741 | Horror Slam | 15 | 5679% x2 | same | 299 |
| 2742 | Resonance | 13 | 6627% x2 | same | 209 |
| 2829 | Jolt Stab | 7 | 3869% x2, 4638% x2 | same | 158 |
| 2830 | Legendary Beast's Claw | 8 | 2048% x2, 2843% x1 | same, with every max used | 141 |
| 2914 | Absolute: Leaf Slash | 0 | 1616% x1, 1616% x1, 1616% x1, 1616% x1, 1616% x1, 1616% x1, 1616% x1 | each tooltip line alone | 144, 131, 155 |
| 2915 | Absolute: Bolt Wave | 0 | 725% x2 | same | 229, 7 |
| 2916 | Absolute: Jolt Wave | 0 | 1770% x2 | same | 206 |
| 2917 | Absolute: Flurry of Kicks | 0 | 797% x1, 797% x2 | same, with a key held or pressed | 83 |
| 2918 | Absolute: Evasive Attack | 0 | 2125% x1 | same | 119 |
| 2920 | Absolute: Soaring Kick | 15 | 1346% x2 | same, with a key held or pressed | 66, 214 |
| 2921 | Absolute: Flash | 6 | 3030% x2 | same | 137 |
| 2922 | Absolute: Flash Pole Thrust | 0 | 3384% x2 | same | 135 |
| 2923 | Absolute: Flash Stance Shift | 0 | 3511% x2 | same | 114 |
| 2924 | Absolute: Void Lightning | 13 | 1509% x1, 1509% x2 | same, with every max used | 330 |
| 2925 | Absolute: Trample | 5 | 2153% x2 | same | 257, 259, 254 |
| 2926 | Absolute: Scratch | 6 | 1775% x2 | same | 98, 105 |
| 2927 | Absolute: Throat-Burn | 7 | 1572% x2, 1572% x2 | same | 200 |
| 2928 | Absolute: Roaring | 9 | 2153% x4, 1707% x2 | same | 74 |
| 2929 | Absolute: Surging Tide | 12 | 2842% x2 | same | 133 |
| 2930 | Absolute: Whiplash | 0 | 3069% x1 | same | 118, 116 |
| 2931 | Absolute: Upward Claw | 6 | 1449% x2, 1449% x2 | same, with a key held or pressed | 76, 59 |
| 2932 | Absolute: Lightning of Earth | 0 | 1739% x1, 1739% x1, 2957% x1 | same, with a key held or pressed | 138, 105, 116, 169, 124 |
| 2933 | Absolute: Fearful Trembling | 10 | 2441% x2 | same | 106 |
| 2934 | Absolute: Stretch Kick | 5 | 1383% x1, 1347% x2 | same, with a key held or pressed | 89 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 449 |
| 4040 | Breath Spike | 8 | 2412% x2, 4807% x2 | same | 198, 164 |
| 4041 | Lightning Burn | 16 | 3421% x2 | same | 104 |
| 6123 | Elvia: Dizzying Frenzy | 15 | 827% x1, 5509% x2 | same, with a key held or pressed | 275 |
| 6454 | Celestial Slam | 6 | 4762% x1, 4762% x2 | same, with every max used | 154 |
