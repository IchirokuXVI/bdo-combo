# Guardian Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`guardian-succession.json`](guardian-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 51 |
| with damage | 36 |
| hits explained | 35 |
| hits not explained | 1 |
| with ways into other skills | 36 |
| starts | 67 |
| pairs "start of A into B" with a way in | 1644 |
| of them only with a condition that could not be judged | 251 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 222 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../guardian-succession/skill-tooltips.json) (S04, 2026-12-22) | 82 of 82 |
| cooldowns | 82 of 82 |
| tooltip lines | 668 the same; 0 only in the game, 0 only in ours |
| key lines | 218 the same; 0 only in the game, 0 only in ours |
| skills with damage | 32 in both; 2 only here, 32 only in ours |
| hits against the tooltip | 22 same; 9 same, with a key held or pressed; 2 each tooltip line alone; 1 other hits than the tooltip's; 1 not explained; 1 same, with every max used |
| the time rule against the lengths stored in the class's file | 4105 of 4109 directly, 4 more when counted in steps of 1/100 s; 85 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 22307 of 154360: kind 21 21819, word 216 488 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 5009 | Frost Strike X | damage only in ours | | replaced here by 5010 Absolute: Frost Strike |
| 5013 | Fierce Disdain III | damage only in ours | | replaced here by 5014 Absolute: Fierce Disdain |
| 5039 | Frenzy III | damage only in ours | | replaced here by 5040 Absolute: Frenzy |
| 5043 | Fervor III | damage only in ours | | replaced here by 5044 Absolute: Fervor |
| 5049 | Avalanche Strike V | damage only in ours | | replaced here by 5190 Prime: Avalanche Strike III |
| 5050 | Absolute: Avalanche Strike | damage only in ours | | replaced here by 5190 Prime: Avalanche Strike III |
| 5058 | Omua's Objurgation V | damage only in ours | | replaced here by 5059 Absolute: Omua's Objurgation |
| 5061 | Chokeslam II | damage only in ours | | replaced here by 5062 Absolute: Chokeslam |
| 5066 | Claw Reveal II | damage only in ours | | replaced here by 5212 Prime: Claw Reveal |
| 5067 | Absolute: Claw Reveal | damage only in ours | | replaced here by 5212 Prime: Claw Reveal |
| 5071 | Mountain Slam IV | damage only in ours | | replaced here by 5197 Prime: Mountain Slam IV |
| 5072 | Absolute: Mountain Slam | damage only in ours | | replaced here by 5197 Prime: Mountain Slam IV |
| 5076 | Torso Ripper IV | damage only in ours | | replaced here by 5077 Absolute: Torso Ripper |
| 5080 | Beast Demolisher III | damage only in ours | | replaced here by 5209 Prime: Beast Demolisher |
| 5081 | Absolute: Beast Demolisher | damage only in ours | | replaced here by 5209 Prime: Beast Demolisher |
| 5085 | Mutilation IV | damage only in ours | | replaced here by 5200 Prime: Mutilation III |
| 5086 | Absolute: Mutilation | damage only in ours | | replaced here by 5200 Prime: Mutilation III |
| 5090 | Black Blood Circle IV | damage only in ours | | replaced here by 5204 Prime: Black Blood Circle IV |
| 5091 | Absolute: Black Blood Circle | damage only in ours | | replaced here by 5204 Prime: Black Blood Circle IV |
| 5101 | Juggernaut: Smite II | damage only in ours | | replaced here by 5102 Absolute: Juggernaut: Smite |
| 5107 | Strike Down III | damage only in ours | | replaced here by 5108 Absolute: Strike Down |
| 5112 | Savage Hack III | damage only in ours | | replaced here by 5193 Prime: Savage Hack III |
| 5113 | Absolute: Savage Hack | damage only in ours | | replaced here by 5193 Prime: Savage Hack III |
| 5116 | Boulder Crush III | damage only in ours | | replaced here by 5208 Prime: Boulder Crush IV |
| 5117 | Absolute: Boulder Crush | damage only in ours | | replaced here by 5208 Prime: Boulder Crush IV |
| 5122 | Axe Throw III | damage only in ours | | replaced here by 5211 Prime: Axe Throw |
| 5123 | Absolute: Axe Throw | damage only in ours | | replaced here by 5211 Prime: Axe Throw |
| 5129 | Black Blood Slaughter III | damage only in ours | | replaced here by 5210 Prime: Black Blood Slaughter |
| 5130 | Absolute: Black Blood Slaughter | damage only in ours | | replaced here by 5210 Prime: Black Blood Slaughter |
| 5144 | Black Blood's Descent IV | damage only in ours | | replaced here by 5145 Absolute: Black Blood's Descent |
| 5173 | Awakening: Juggernaut | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 5240 | Succession: Juggernaut | damage only in ours | | replaced here by 5099 Juggernaut III |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 5151 | Jordun Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 5204 | Prime: Black Blood Circle IV | hits | tooltip 1216% x1, 11056% x3; found 1216%: 3; 11056%: 2 | **unexplained** |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 182; `not learned(5124)` 59; `loop count(4,1,0)` 6; `kind21?(1,0,0) and loop count(4,1,0)` 2; `buff(59493,0,0)` 2.

Leaps, taken to land on level ground: 5059 Absolute: Omua's Objurgation, 6115 Sturdy Smite.

## Succession forms

A "Succession: ..." skill that nothing starts: the skill of the same name does its damage.

| skill | name | becomes | damage | hits |
|---|---|---|---|---|
| 5099 | Juggernaut III | 5240 Succession: Juggernaut | 1342% x1 | same damage |

## Left out

65 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 32: replaced by a later version, or the form or a stronger version of a skill
- 17: Awakening only: asks for the awakening weapon or stands in its window
- 10: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 5131 Black Spirit: Claw Reveal I, 5132 Black Spirit: Claw Reveal II, 5133 Black Spirit: Absolute: Claw Reveal, 5134 Black Spirit: Black Blood Circle I, 5135 Black Spirit: Black Blood Circle II, 5136 Black Spirit: Black Blood Circle III, 5137 Black Spirit: Black Blood Circle IV, 5138 Black Spirit: Absolute: Black Blood Circle, 5184 Black Spirit: Infernal Nemesis, 5185 Black Spirit: Fireborne Rupture, 5222 Black Spirit: Prime: Black Blood Circle I, 5223 Black Spirit: Prime: Black Blood Circle II, 5224 Black Spirit: Prime: Black Blood Circle III, 5225 Black Spirit: Prime: Black Blood Circle IV, 5226 Black Spirit: Prime: Claw Reveal, 5231 Black Spirit: Cleansing Flame, 5234 Black Spirit: God Incinerator, 5235 Black Spirit: Scalding Thorn.

Attacks in the class's file whose number is no skill above: 10124 Charge (11), 10125 Pull (16).

## Notes

- Prime: Black Blood Circle: the line numbers seem the other way round. The attacks repeated while the key is held have line 2 and the 3 last ones line 1, while the tooltip gives the repeated attack first (1216%, 14 at most) and then 11056% x3. The data keeps the file's numbers, so the percentages of this skill are `unverified`.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 537 |
| 5010 | Absolute: Frost Strike | 0 | 2261% x1, 2261% x1, 2261% x1, 2261% x1, 2261% x1, 2261% x1, 2261% x1, 2261% x1, 2261% x1 | each tooltip line alone | 115 |
| 5014 | Absolute: Fierce Disdain | 3 | 2733% x1 | same | 121, 137 |
| 5015 | Merciless Kick | 6 | 2733% x1 | same | 115, 104 |
| 5040 | Absolute: Frenzy | 5 | 869% x2, 869% x2 | same, with a key held or pressed | 110 |
| 5044 | Absolute: Fervor | 5 | 1464% x1, 1464% x1, 1464% x1, 1464% x2 | same, with a key held or pressed | 98 |
| 5059 | Absolute: Omua's Objurgation | 7 | 4524% x2 | same | 192, 274, 180, 176, 274, 156, 179 |
| 5062 | Absolute: Chokeslam | 15 | 490% x2 | same, with a key held or pressed | 121 |
| 5077 | Absolute: Torso Ripper | 7 | 3211% x1 | same, with a key held or pressed | 323, 296, 343 |
| 5099 | Juggernaut III | 12 | 1342% x1 | same | 83, 83, 10 |
| 5102 | Absolute: Juggernaut: Smite | 0 | 1624% x1 | same | 187 |
| 5108 | Absolute: Strike Down | 5 | 1116% x2, 1116% x2 | same, with a key held or pressed | 137 |
| 5109 | Flow: Low Blow | 5 | 1116% x2 | other hits than the tooltip's | 127 |
| 5124 | Gate Crasher | 9 | 7935% x2, 7935% x2 | same | 207, 132, 162 |
| 5141 | Rockslide III | 0 | 1030% x2 | same | 181 |
| 5145 | Absolute: Black Blood's Descent | 7 | 3618% x2 | same | 211, 208, 206 |
| 5151 | Jordun Training V | 0 | 1353% x1, 1353% x1, 1353% x1, 1353% x1, 1353% x1, 1353% x1, 1353% x1, 697% x1 | each tooltip line alone | 257, 162 |
| 5190 | Prime: Avalanche Strike III | 6 | 15427% x2 | same | 155 |
| 5193 | Prime: Savage Hack III | 7 | 4438% x2, 4438% x2 | same, with a key held or pressed | 179, 149, 236 |
| 5197 | Prime: Mountain Slam IV | 7 | 11069% x3 | same | 236, 215 |
| 5200 | Prime: Mutilation III | 7 | 9873% x2 | same | 232, 208 |
| 5204 | Prime: Black Blood Circle IV | 9 | 1216% x1, 11056% x3 | not explained | 81 |
| 5208 | Prime: Boulder Crush IV | 6 | 5595% x2 | same | 185, 236, 194 |
| 5209 | Prime: Beast Demolisher | 0 | 2275% x2, 2275% x2, 2275% x2 | same, with a key held or pressed | 223, 199, 180, 172 |
| 5210 | Prime: Black Blood Slaughter | 6 | 9846% x2 | same | 141 |
| 5211 | Prime: Axe Throw | 13 | 2668% x1 | same | 159, 154 |
| 5212 | Prime: Claw Reveal | 4 | 7609% x2 | same | 126, 251, 148, 243 |
| 5214 | Prime: Frigid Wind | 8 | 1867% x2 | same, with a key held or pressed | 124 |
| 5215 | Prime: Infernal Nemesis | 15 | 3490% x2 | same, with a key held or pressed | 361, 320 |
| 5236 | Merciless Smash | 14 | 2508% x4 | same | 289 |
| 5237 | Pulverization | 9 | 3475% x1 | same, with every max used | 194 |
| 5238 | Omua's Flame | 9 | 1710% x2, 1710% x2 | same | 228 |
| 5239 | Omua's Circle | 50 | 3731% x1 | same | 121 |
| 6115 | Sturdy Smite | 9 | 3481% x2 | same | 225 |
| 6116 | Mountain's Echo | 22 | 4452% x2 | same | 164 |
| 6131 | Elvia: Steadfast Corruption | 15 | 5016% x5 | same | 193 |
