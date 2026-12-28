# Scholar Ascension from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`scholar-ascension.json`](scholar-ascension.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 52 |
| with damage | 40 |
| hits explained | 40 |
| hits not explained | 0 |
| with ways into other skills | 39 |
| starts | 101 |
| pairs "start of A into B" with a way in | 2974 |
| of them only with a condition that could not be judged | 98 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 170 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../scholar-ascension/skill-tooltips.json) (S04, 2026-12-22) | 70 of 70 |
| cooldowns | 70 of 70 |
| tooltip lines | 502 the same; 0 only in the game, 0 only in ours |
| key lines | 121 the same; 0 only in the game, 0 only in ours |
| skills with damage | 36 in both; 1 only here, 14 only in ours |
| hits against the tooltip | 28 same; 6 same, with every max used; 5 same, with a key held or pressed; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 4353 of 4357 directly, 4 more when counted in steps of 1/100 s; 34 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 5578 of 42881: kind 21 5494, word 216 59, word 78 25 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 8010 | Hammer Mastery X | damage only in ours | | replaced here by 8011 Absolute: Hammer Mastery |
| 8014 | Hammer Strike III | damage only in ours | | replaced here by 8015 Absolute: Hammer Strike |
| 8018 | Drop Kick III | damage only in ours | | replaced here by 8019 Absolute: Drop Kick |
| 8022 | Hammer Punch III | damage only in ours | | replaced here by 8023 Absolute: Hammer Punch |
| 8026 | One Small Step III | damage only in ours | | replaced here by 8027 Absolute: One Small Step |
| 8030 | Gravity Anchor II | damage only in ours | | replaced here by 8031 Absolute: Gravity Anchor |
| 8034 | Hammer in the Knee III | damage only in ours | | replaced here by 8035 Absolute: Hammer in the Knee |
| 8039 | Gravity Field IV | damage only in ours | | replaced here by 8040 Absolute: Gravity Field |
| 8049 | Home Run IV | damage only in ours | | replaced here by 8050 Absolute: Home Run |
| 8054 | Gravity Press IV | damage only in ours | | replaced here by 8055 Absolute: Gravity Press |
| 8059 | Attraction III | damage only in ours | | replaced here by 8065 Absolute: Attraction |
| 8062 | Hammerdown II | damage only in ours | | replaced here by 8063 Absolute: Hammerdown |
| 8070 | Potential Energy V | damage only in ours | | replaced here by 8071 Absolute: Potential Energy |
| 8076 | Hammer Throw III | damage only in ours | | replaced here by 8077 Absolute: Hammer Throw |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 98.

Leaps, taken to land on level ground: 8027 Absolute: One Small Step, 8056 Flow: Gravity Storm, 8057 Flow: Repulsion, 8168 One Giant Leap III, 8214 Flow: Gold Continuum.

## Left out

28 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 14: replaced by a later version, or the form or a stronger version of a skill
- 9: nothing starts it: a passive or not in use
- 5: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 8044 Black Spirit: Hammer Spin, 8073 Black Spirit: One Giant Leap, 8196 Black Spirit: Potential Energy I, 8197 Black Spirit: Potential Energy II, 8198 Black Spirit: Potential Energy III, 8199 Black Spirit: Potential Energy IV, 8200 Black Spirit: Potential Energy V, 8201 Black Spirit: Absolute: Potential Energy, 8202 Black Spirit: Gravity Field I, 8203 Black Spirit: Gravity Field II, 8204 Black Spirit: Gravity Field III, 8205 Black Spirit: Gravity Field IV, 8206 Black Spirit: Absolute: Gravity Field, 8207 Black Spirit: Hammer Smash.

Attacks in the class's file whose number is no skill above: 10124 Charge (14), 10127 Taunt (1), 10128 Normal Attack (20).

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 494 |
| 8011 | Absolute: Hammer Mastery | 0 | 1763% x1, 1763% x2, 1763% x1, 1763% x2, 1763% x1, 1763% x2 | same, with a key held or pressed | 161, 197 |
| 8015 | Absolute: Hammer Strike | 4 | 5053% x1 | same, with every max used | 146, 140, 146, 146 |
| 8019 | Absolute: Drop Kick | 6 | 6910% x2 | same | 171, 175, 163 |
| 8023 | Absolute: Hammer Punch | 5 | 6449% x1 | same, with every max used | 152, 159, 149 |
| 8027 | Absolute: One Small Step | 8 | 5195% x2 | same | 234, 234 |
| 8031 | Absolute: Gravity Anchor | 10 | 2878% x1 | same, with every max used | 149, 136, 136, 129, 136 |
| 8035 | Absolute: Hammer in the Knee | 6 | 3189% x2, 5314% x2 | same | 200, 190 |
| 8040 | Absolute: Gravity Field | 8 | 6625% x2, 6625% x2 | same, with a key held or pressed | 142, 126, 126, 142 |
| 8050 | Absolute: Home Run | 13 | 14047% x2 | same | 251, 220, 242 |
| 8055 | Absolute: Gravity Press | 20 | 7160% x2 | same, with a key held or pressed | 157 |
| 8056 | Flow: Gravity Storm | 5 | 5664% x2 | same | 196, 196 |
| 8057 | Flow: Repulsion | 5 | 5664% x2 | same | 262, 227 |
| 8063 | Absolute: Hammerdown | 6 | 2020% x1, 4535% x2 | same | 161, 161 |
| 8065 | Absolute: Attraction | 2 | 5664% x2 | same | 184, 184, 184 |
| 8071 | Absolute: Potential Energy | 10 | 7584% x2, 7584% x2 | same | 246, 236, 246, 236 |
| 8077 | Absolute: Hammer Throw | 7 | 6608% x2 | same | 224, 224, 224, 224 |
| 8131 | Core Fusion | 4 | 6004% x2 | same | 285, 224 |
| 8136 | Flow: Golden Trajectory V | 0 | 11376% x2 | same | 228 |
| 8141 | Flow: Golden Vines V | 6 | 9318% x2 | same | 242 |
| 8146 | Flow: Golden Pillar V | 4 | 8568% x2 | same | 222 |
| 8147 | Flow: Golden Thunder | 6 | 9649% x2 | same | 230, 230 |
| 8154 | Hammer Smash IV | 9 | 7140% x2, 12594% x2 | same | 318, 313, 293, 293, 318 |
| 8158 | Infinite Power IV | 8 | 11968% x2, 16829% x2, 3829% x1 | within the tooltip's max | 273, 140, 220, 146, 231, 231, 143 |
| 8162 | Hammer Spin IV | 10 | 6193% x2, 6193% x2, 8663% x2 | same | 307, 295, 307, 295, 307 |
| 8165 | Hammerfall III | 11 | 5922% x2, 5922% x2, 9333% x2 | same | 308, 293, 308, 293, 308 |
| 8168 | One Giant Leap III | 8 | 9649% x2 | same | 338, 338, 322 |
| 8169 | Gravity's Grip | 15 | 1886% x2 | same, with a key held or pressed | 274, 274 |
| 8174 | Flow: Golden Blockade V | 0 | 9767% x2 | same | 186 |
| 8179 | Flow: Golden Thorns V | 0 | 9115% x2 | same, with a key held or pressed | 157 |
| 8184 | Flow: Golden Wave V | 8 | 8234% x2, 8234% x2 | same | 374 |
| 8185 | Hammer Rush | 7 | 3611% x2 | same | 199, 199 |
| 8190 | Flow: Golden Skyfall V | 7 | 11843% x1, 11843% x1 | same, with every max used | 400 |
| 8208 | Gravity Rush | 6 | 4507% x2 | same | 162, 162 |
| 8209 | Gravity Crush | 10 | 5478% x1, 5478% x2 | same, with every max used | 265, 273 |
| 8210 | Gravity Distortion | 15 | 9241% x2 | same | 211 |
| 8212 | Flow: Golden Path | 12 | 2013% x1, 8386% x2 | same, with every max used | 197, 205, 197 |
| 8213 | Flow: Golden Barrier | 12 | 8536% x2 | same | 187, 187, 187 |
| 8214 | Flow: Gold Continuum | 13 | 5336% x2, 5336% x2, 14372% x2 | same | 388, 341 |
| 8215 | Elvia: Space Distortion | 12 | 8781% x2 | same | 177 |
