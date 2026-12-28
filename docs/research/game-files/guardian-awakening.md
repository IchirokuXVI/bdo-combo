# Guardian Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`guardian-awakening.json`](guardian-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 68 |
| with damage | 51 |
| hits explained | 51 |
| hits not explained | 0 |
| with ways into other skills | 50 |
| starts | 105 |
| pairs "start of A into B" with a way in | 2624 |
| of them only with a condition that could not be judged | 421 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 222 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../guardian-awakening/skill-tooltips.json) (S04, 2026-12-22) | 87 of 87 |
| cooldowns | 87 of 87 |
| tooltip lines | 682 the same; 1 only in the game, 1 only in ours |
| key lines | 222 the same; 0 only in the game, 0 only in ours |
| skills with damage | 47 in both; 1 only here, 20 only in ours |
| hits against the tooltip | 29 same; 14 same, with a key held or pressed; 3 same, with every max used; 2 each tooltip line alone; 1 same, line by line; 1 other hits than the tooltip's; 1 within the tooltip's max, by its summon |
| the time rule against the lengths stored in the class's file | 4105 of 4109 directly, 4 more when counted in steps of 1/100 s; 85 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 22307 of 154360: kind 21 21819, word 216 488 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 5009 | Frost Strike X | damage only in ours | | replaced here by 5010 Absolute: Frost Strike |
| 5013 | Fierce Disdain III | damage only in ours | | replaced here by 5014 Absolute: Fierce Disdain |
| 5039 | Frenzy III | damage only in ours | | replaced here by 5040 Absolute: Frenzy |
| 5043 | Fervor III | damage only in ours | | replaced here by 5044 Absolute: Fervor |
| 5049 | Avalanche Strike V | damage only in ours | | replaced here by 5050 Absolute: Avalanche Strike |
| 5058 | Omua's Objurgation V | damage only in ours | | replaced here by 5059 Absolute: Omua's Objurgation |
| 5061 | Chokeslam II | damage only in ours | | replaced here by 5062 Absolute: Chokeslam |
| 5066 | Claw Reveal II | damage only in ours | | replaced here by 5067 Absolute: Claw Reveal |
| 5071 | Mountain Slam IV | damage only in ours | | replaced here by 5072 Absolute: Mountain Slam |
| 5076 | Torso Ripper IV | damage only in ours | | replaced here by 5077 Absolute: Torso Ripper |
| 5080 | Beast Demolisher III | damage only in ours | | replaced here by 5081 Absolute: Beast Demolisher |
| 5085 | Mutilation IV | damage only in ours | | replaced here by 5086 Absolute: Mutilation |
| 5090 | Black Blood Circle IV | damage only in ours | | replaced here by 5091 Absolute: Black Blood Circle |
| 5101 | Juggernaut: Smite II | damage only in ours | | replaced here by 5102 Absolute: Juggernaut: Smite |
| 5107 | Strike Down III | damage only in ours | | replaced here by 5108 Absolute: Strike Down |
| 5112 | Savage Hack III | damage only in ours | | replaced here by 5113 Absolute: Savage Hack |
| 5116 | Boulder Crush III | damage only in ours | | replaced here by 5117 Absolute: Boulder Crush |
| 5122 | Axe Throw III | damage only in ours | | replaced here by 5123 Absolute: Axe Throw |
| 5129 | Black Blood Slaughter III | damage only in ours | | replaced here by 5130 Absolute: Black Blood Slaughter |
| 5144 | Black Blood's Descent IV | damage only in ours | | replaced here by 5145 Absolute: Black Blood's Descent |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Left out of the table: 1 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 298; `not learned(5124)` 54; `buff(59493,0,0)` 44; `loop count(4,1,0)` 22; `kind21?(1,0,0) and loop count(4,1,0)` 2; `buff(59493,0,0) and loop count(4,1,0)` 1.

Leaps, taken to land on level ground: 5059 Absolute: Omua's Objurgation, 6115 Sturdy Smite.

## Left out

48 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 22: replaced by a later version, or the form or a stronger version of a skill
- 15: Succession only
- 8: nothing starts it: a passive or not in use
- 3: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 5131 Black Spirit: Claw Reveal I, 5132 Black Spirit: Claw Reveal II, 5133 Black Spirit: Absolute: Claw Reveal, 5134 Black Spirit: Black Blood Circle I, 5135 Black Spirit: Black Blood Circle II, 5136 Black Spirit: Black Blood Circle III, 5137 Black Spirit: Black Blood Circle IV, 5138 Black Spirit: Absolute: Black Blood Circle, 5184 Black Spirit: Infernal Nemesis, 5185 Black Spirit: Fireborne Rupture, 5222 Black Spirit: Prime: Black Blood Circle I, 5223 Black Spirit: Prime: Black Blood Circle II, 5224 Black Spirit: Prime: Black Blood Circle III, 5225 Black Spirit: Prime: Black Blood Circle IV, 5226 Black Spirit: Prime: Claw Reveal, 5231 Black Spirit: Cleansing Flame, 5234 Black Spirit: God Incinerator, 5235 Black Spirit: Scalding Thorn.

Attacks in the class's file whose number is no skill above: 10124 Charge (11), 10125 Pull (16).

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
| 5050 | Absolute: Avalanche Strike | 9 | 1662% x2, 1454% x4 | same, line by line | 168, 185, 153 |
| 5059 | Absolute: Omua's Objurgation | 7 | 4524% x2 | same | 192, 274, 180, 274, 176, 156, 179 |
| 5062 | Absolute: Chokeslam | 15 | 490% x2 | same, with a key held or pressed | 121 |
| 5063 | Flow: Black Blood Eruption | 9 | 2470% x3 | same | 207 |
| 5067 | Absolute: Claw Reveal | 4 | 942% x2 | same | 138, 262, 154, 254 |
| 5072 | Absolute: Mountain Slam | 13 | 2178% x3 | same | 255, 240 |
| 5077 | Absolute: Torso Ripper | 7 | 3211% x1 | same, with a key held or pressed | 323, 296, 343 |
| 5081 | Absolute: Beast Demolisher | 0 | 1507% x2, 1507% x2, 1507% x2 | same, with a key held or pressed | 260, 199, 198 |
| 5086 | Absolute: Mutilation | 7 | 1622% x2 | same, with every max used | 210, 235 |
| 5091 | Absolute: Black Blood Circle | 9 | 2470% x3 | same, with a key held or pressed | 86 |
| 5099 | Juggernaut III | 12 | 1342% x1 | same | 83, 10 |
| 5102 | Absolute: Juggernaut: Smite | 0 | 1624% x1 | same | 187 |
| 5108 | Absolute: Strike Down | 5 | 1116% x2, 1116% x2 | same, with a key held or pressed | 137 |
| 5109 | Flow: Low Blow | 5 | 1116% x2 | other hits than the tooltip's | 127 |
| 5113 | Absolute: Savage Hack | 5 | 2060% x1, 2060% x1, 2060% x2 | same, with a key held or pressed | 246, 199 |
| 5117 | Absolute: Boulder Crush | 6 | 1935% x2, 1935% x2, 1935% x2 | same, with a key held or pressed | 249 |
| 5123 | Absolute: Axe Throw | 16 | 1548% x1 | same | 166, 160 |
| 5124 | Gate Crasher | 9 | 7935% x2, 7935% x2 | same | 207, 132, 162 |
| 5130 | Absolute: Black Blood Slaughter | 6 | 4408% x1 | same, with every max used | 156 |
| 5141 | Rockslide III | 0 | 1030% x2 | same | 181 |
| 5145 | Absolute: Black Blood's Descent | 7 | 3618% x2 | same | 211, 208, 206 |
| 5151 | Jordun Training V | 0 | 1353% x1, 1353% x1, 1353% x1, 1353% x1, 1353% x1, 1353% x1, 1353% x1, 697% x1 | each tooltip line alone | 257, 162 |
| 5157 | Glorious Advance IV | 5 | 4863% x2, 4863% x2, 4863% x2 | same, with a key held or pressed | 186, 169 |
| 5161 | Scornful Slash IV | 5 | 6984% x2, 6984% x2 | same, with a key held or pressed | 176, 248, 176 |
| 5164 | Searing Fang III | 7 | 5274% x2, 4643% x2, 5274% x2 | same, with a key held or pressed | 230, 219, 230 |
| 5167 | God Incinerator III | 8 | 6745% x7 | same | 295, 253, 278, 289 |
| 5168 | Infernal Steps | 7 | 1847% x2 | same | 178, 137, 178 |
| 5172 | Cleansing Flame IV | 6 | 11004% x2 | same | 201, 201 |
| 5173 | Awakening: Juggernaut | 7 | 2754% x1 | same, with a key held or pressed | 109 |
| 5174 | Flow: Suppress | 0 | 9609% x2 | same | 249 |
| 5177 | Dragon's Maw III | 10 | 14056% x2 | same | 203, 184, 199, 160 |
| 5178 | Neck Impaler | 15 | 597% x2 | same, with a key held or pressed | 140, 139, 140, 140 |
| 5179 | Fireborne Rupture | 4 | 6370% x2 | same | 210, 177, 189, 189 |
| 5180 | Scalding Thorn | 5 | 4599% x2 | same | 199, 191, 191, 199 |
| 5181 | Infernal Nemesis | 18 | 3308% x2 | same | 560, 566, 488 |
| 5182 | Flow: Howling Light | 0 | 703% x6 | within the tooltip's max, by its summon | 171 |
| 5183 | Frigid Wind | 8 | 1777% x2, 2375% x1 | same | 149, 131, 256 |
| 5236 | Merciless Smash | 14 | 2508% x4 | same | 289 |
| 5237 | Pulverization | 9 | 3475% x1 | same, with every max used | 194 |
| 5238 | Omua's Flame | 9 | 1710% x2, 1710% x2 | same | 228 |
| 5239 | Omua's Circle | 50 | 3731% x1 | same | 121 |
| 6115 | Sturdy Smite | 9 | 3481% x2 | same | 225 |
| 6116 | Mountain's Echo | 22 | 4452% x2 | same | 164 |
| 6131 | Elvia: Steadfast Corruption | 15 | 5016% x5 | same | 193 |
| 6457 | Flow: To Ashes | 7 | 8637% x2 | same | 173 |
