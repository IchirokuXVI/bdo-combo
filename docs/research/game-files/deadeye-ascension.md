# Deadeye Ascension from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`deadeye-ascension.json`](deadeye-ascension.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 47 |
| with damage | 34 |
| hits explained | 30 |
| hits not explained | 4 |
| with ways into other skills | 34 |
| starts | 79 |
| pairs "start of A into B" with a way in | 2171 |
| of them only with a condition that could not be judged | 280 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 150 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../deadeye-ascension/skill-tooltips.json) (S04, 2026-12-22) | 62 of 62 |
| cooldowns | 62 of 62 |
| tooltip lines | 643 the same; 0 only in the game, 0 only in ours |
| key lines | 105 the same; 0 only in the game, 0 only in ours |
| skills with damage | 31 in both; 1 only here, 16 only in ours |
| hits against the tooltip | 7 same; 7 within the tooltip's max; 5 same, line by line, over all its pieces; 5 same, line by line; 4 not explained; 3 within the tooltip's max, over all its pieces; 1 each tooltip line alone, over all its pieces; 1 same, with a key held or pressed; 1 within the tooltip's max, by its summon |
| the time rule against the lengths stored in the class's file | 4064 of 4068 directly, 4 more when counted in steps of 1/100 s; 19 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 53243 of 161108: kind 21 41027, kind 10 29272 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 8910 | Revolver Mastery X | damage only in ours | | replaced here by 8911 Absolute: Revolver Mastery |
| 8914 | Quick Draw III | damage only in ours | | replaced here by 8915 Absolute: Quick Draw |
| 8918 | Dust Devil III | damage only in ours | | replaced here by 8919 Absolute: Dust Devil |
| 8921 | Gunslinger's Entrance II | damage only in ours | | replaced here by 8922 Absolute: Gunslinger's Entrance |
| 8926 | Max Pain III | damage only in ours | | replaced here by 8927 Absolute: Max Pain |
| 8930 | Sunset Piercer III | damage only in ours | | replaced here by 8931 Absolute: Sunset Piercer |
| 8932 | Flow: Drop Cover I | damage only in ours | | no way in the class's file starts it; 18 attacks of other skills' pieces have its number |
| 8936 | Ol' Switcheroo III | damage only in ours | | replaced here by 8937 Absolute: Ol' Switcheroo |
| 8940 | Hell's Spread III | damage only in ours | | replaced here by 8941 Absolute: Hell's Spread |
| 8944 | Run 'N Gun III | damage only in ours | | replaced here by 8945 Absolute: Run 'N Gun |
| 8948 | Doom 'N Gloom III | damage only in ours | | replaced here by 8949 Absolute: Doom 'N Gloom |
| 8952 | Bulletstorm III | damage only in ours | | replaced here by 8953 Absolute: Bulletstorm |
| 8956 | Trailblaze III | damage only in ours | | replaced here by 8957 Absolute: Trailblaze |
| 8960 | Star-Spangled Barrage III | damage only in ours | | replaced here by 8961 Absolute: Star-Spangled Barrage |
| 8963 | Flow: Evasive Fire | damage only in ours | | replaced here by 8964 Absolute: Flow: Evasive Fire |
| 8967 | Mayhem III | damage only in ours | | replaced here by 8968 Absolute: Mayhem |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 8922 | Absolute: Gunslinger's Entrance | hits | tooltip 2546% x1, 8031% x1, 2292% x1, 12049% x1; found 2546%: 2, 5, 7; 8031%: 2; 2292%: 2, 7; 12049%: 1 | **unexplained** |
| 8941 | Absolute: Hell's Spread | hits | tooltip 5075% x1, 5075% x1, 6902% x1, 6902% x2; found 5075%: 2, 4, 6; 6902%: none | **unexplained** |
| 8964 | Absolute: Flow: Evasive Fire | hits | tooltip 5164% x1, 7747% x1; found 5164%: none; 7747%: 1 | **unexplained** |
| 9052 | Rainin' Bullets | hits | tooltip 2927% x1, 12309% x1, 2927% x1, 11078% x2; found 2927%: 1; 12309%: 2; 11078%: 2 | **unexplained** |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 207; `buff(12801,0,0)` 73.

Leaps, taken to land on level ground: 8957 Absolute: Trailblaze, 9000 Reach for the Sky V, 9020 Bombs Burstin' in Air V, 9048 Evasive Maneuver V.

## Left out

26 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 16: replaced by a later version, or the form or a stronger version of a skill
- 10: nothing starts it: a passive or not in use

Rage skills ("Black Spirit: ..."), not in this data: 9021 Black Spirit: Bulletstorm I, 9022 Black Spirit: Bulletstorm II, 9023 Black Spirit: Bulletstorm III, 9024 Black Spirit: Absolute: Bulletstorm, 9025 Black Spirit: Quick Draw I, 9026 Black Spirit: Quick Draw II, 9027 Black Spirit: Quick Draw III, 9028 Black Spirit: Absolute: Quick Draw, 9029 Black Spirit: Dead Eye Shot, 9030 Black Spirit: Beautiful Demolition, 9031 Black Spirit: Bombs Burstin' in Air.

## Notes

- Skills have a form with Regular Ammo and one with Marni Rounds, each with its own damage and pieces. The data has both among the starts.
- With Regular Ammo four skills fire 2 shots at once for each hit of the tooltip: Gunslinger's Entrance, Hell's Spread, Evasive Fire and Rainin' Bullets. How many can reach one enemy is not found in the files, so their number of hits is `unverified`.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 517 |
| 8911 | Absolute: Revolver Mastery | 0 | 3412% x1, 3412% x1, 3412% x1, 3412% x1, 1706% x1, 1706% x1, 1706% x1 | each tooltip line alone, over all its pieces | 206, 170, 170 |
| 8915 | Absolute: Quick Draw | 7 | 8243% x3, 7261% x3 | same, line by line, over all its pieces | 272, 233 |
| 8919 | Absolute: Dust Devil | 6 | 4072% x3 | same | 234, 318, 280 |
| 8922 | Absolute: Gunslinger's Entrance | 6 | 2546% x1, 8031% x1, 2292% x1, 12049% x1 | not explained | 334, 334, 310 |
| 8927 | Absolute: Max Pain | 5 | 4316% x2, 4316% x2, 3841% x2, 3841% x2 | same, line by line, over all its pieces | 265, 167, 158 |
| 8931 | Absolute: Sunset Piercer | 13 | 7137% x1, 6477% x1 | same, line by line, over all its pieces | 184, 136 |
| 8933 | Absolute: Drop Cover | 3 | 4434% x2, 4092% x2 | same, line by line, over all its pieces | 179 |
| 8937 | Absolute: Ol' Switcheroo | 5 | 3886% x1, 3537% x1 | within the tooltip's max | 216, 214 |
| 8941 | Absolute: Hell's Spread | 7 | 5075% x1, 5075% x1, 6902% x1, 6902% x2 | not explained | 272, 251 |
| 8945 | Absolute: Run 'N Gun | 5 | 3734% x1, 3361% x1 | same, with a key held or pressed | 194, 206, 194 |
| 8949 | Absolute: Doom 'N Gloom | 7 | 5261% x1, 9331% x1, 5261% x1, 16796% x1 | same, line by line, over all its pieces | 303, 290 |
| 8953 | Absolute: Bulletstorm | 7 | 5258% x1, 4775% x1 | same, line by line | 424, 424, 359 |
| 8957 | Absolute: Trailblaze | 14 | 3146% x1, 2485% x1 | same | 416, 405, 386 |
| 8961 | Absolute: Star-Spangled Barrage | 7 | 13511% x1, 13511% x2, 9979% x2 | same, line by line | 265, 327, 300 |
| 8964 | Absolute: Flow: Evasive Fire | 0 | 5164% x1, 7747% x1 | not explained | 246 |
| 8968 | Absolute: Mayhem | 7 | 3910% x1, 3519% x1 | within the tooltip's max | 308, 308 |
| 8995 | Rocket's Red Glare V | 24 | 9798% x2 | within the tooltip's max | 278, 278, 247 |
| 9000 | Reach for the Sky V | 10 | 8535% x2, 7682% x2 | same, line by line | 347, 375, 358 |
| 9005 | Dead Eye Shot V | 20 | 13569% x2 | within the tooltip's max | 337, 337, 308 |
| 9010 | Beautiful Demolition V | 7 | 8248% x3, 5609% x1 | within the tooltip's max, over all its pieces | 376, 365 |
| 9015 | Light Up the Sky V | 30 | 3555% x7 | within the tooltip's max, by its summon | 259 |
| 9020 | Bombs Burstin' in Air V | 7 | 12309% x2, 10955% x2 | same, line by line | 361, 337 |
| 9033 | Flow: Pocket Ace | 0 | 13704% x1 | same | 216, 216 |
| 9035 | Flow: Double Trouble | 3 | 5075% x2 | same | 301, 271, 251, 255 |
| 9042 | Iron Blackjack V | 7 | 6588% x1, 10550% x2 | within the tooltip's max, over all its pieces | 379, 305, 319 |
| 9048 | Evasive Maneuver V | 10 | 8895% x2 | within the tooltip's max | 429 |
| 9050 | Final Draw | 7 | 6870% x1, 6870% x1, 6059% x1, 6059% x1 | same, line by line | 226, 216 |
| 9051 | Suppressing Fire | 7 | 3342% x1, 2974% x1 | within the tooltip's max | 314, 304 |
| 9052 | Rainin' Bullets | 9 | 2927% x1, 12309% x1, 2927% x1, 11078% x2 | not explained | 354, 344, 317 |
| 9053 | Dragon's Breath | 7 | 5863% x1, 9968% x1 | same | 244, 234 |
| 9054 | Perfect Storm | 10 | 5684% x1, 4952% x1 | within the tooltip's max | 378 |
| 9055 | Dust Devil: Kaboom | 6 | 4265% x3, 3758% x3 | same | 280, 318, 280, 240 |
| 9056 | From Canary with Love | 8 | 3603% x1, 8883% x2, 3171% x1, 7818% x2 | within the tooltip's max, over all its pieces | 491, 461 |
