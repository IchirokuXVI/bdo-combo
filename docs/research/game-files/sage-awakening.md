# Sage Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`sage-awakening.json`](sage-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 56 |
| with damage | 43 |
| hits explained | 43 |
| hits not explained | 0 |
| with ways into other skills | 43 |
| starts | 100 |
| pairs "start of A into B" with a way in | 2314 |
| of them only with a condition that could not be judged | 83 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 201 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../sage-awakening/skill-tooltips.json) (S04, 2026-12-22) | 75 of 75 |
| cooldowns | 75 of 75 |
| tooltip lines | 540 the same; 0 only in the game, 0 only in ours |
| key lines | 165 the same; 0 only in the game, 0 only in ours |
| skills with damage | 38 in both; 1 only here, 14 only in ours |
| hits against the tooltip | 31 same; 3 same, with every max used; 2 each tooltip line alone; 2 same, line by line; 2 same, with a key held or pressed; 1 within the tooltip's max, by its summon; 1 within the tooltip's max; 1 same, line by line, by its summon |
| the time rule against the lengths stored in the class's file | 4276 of 4280 directly, 4 more when counted in steps of 1/100 s; 45 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 4323 of 59483: kind 21 3629, word 216 694 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 6152 | Kyve Mastery X | damage only in ours | | replaced here by 6153 Absolute: Kyve Mastery |
| 6159 | Spatial Collapse V | damage only in ours | | replaced here by 6160 Absolute: Spatial Collapse |
| 6165 | Illusion Expansion V | damage only in ours | | replaced here by 6166 Absolute: Illusion Expansion |
| 6171 | Void Gateways V | damage only in ours | | replaced here by 6172 Absolute: Void Gateways |
| 6176 | Ator's Fist IV | damage only in ours | | replaced here by 6177 Absolute: Ator's Fist |
| 6181 | Ator's Thorn IV | damage only in ours | | replaced here by 6182 Absolute: Ator's Thorn |
| 6186 | Illusion Compression IV | damage only in ours | | replaced here by 6187 Absolute: Illusion Compression |
| 6197 | Realm of Anguish IV | damage only in ours | | replaced here by 6198 Absolute: Realm of Anguish |
| 6202 | Ator's Mark IV | damage only in ours | | replaced here by 6203 Absolute: Ator's Mark |
| 6207 | Spatial Fissure IV | damage only in ours | | replaced here by 6208 Absolute: Spatial Fissure |
| 6212 | Ator's Energy IV | damage only in ours | | replaced here by 6213 Absolute: Ator's Energy |
| 6217 | Atomagia IV | damage only in ours | | replaced here by 6218 Absolute: Atomagia |
| 6222 | Gravity Rift IV | damage only in ours | | replaced here by 6223 Absolute: Gravity Rift |
| 6227 | Form Shift IV | damage only in ours | | replaced here by 6228 Absolute: Form Shift |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `not learned(6230)` 42; `buff(18388,0,0)` 41.

## Left out

44 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 15: replaced by a later version, or the form or a stronger version of a skill
- 15: Succession only
- 8: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 6253 Black Spirit: Ator's Mark I, 6258 Black Spirit: Ator's Energy I, 6259 Black Spirit: Ator's Energy II, 6260 Black Spirit: Ator's Energy III, 6261 Black Spirit: Ator's Energy IV, 6262 Black Spirit: Absolute: Ator's Energy, 6299 Black Spirit: Prime: Ator's Mark I, 6300 Black Spirit: Prime: Ator's Mark II, 6301 Black Spirit: Prime: Ator's Mark III, 6302 Black Spirit: Prime: Ator's Energy I, 6303 Black Spirit: Prime: Ator's Energy II, 6304 Black Spirit: Prime: Ator's Energy III, 6305 Black Spirit: Prime: Ator's Energy IV, 6353 Black Spirit: Rift Storm I, 6354 Black Spirit: Rift Storm II, 6355 Black Spirit: Rift Storm III, 6356 Black Spirit: Divine Executioner I, 6357 Black Spirit: Divine Executioner II, 6358 Black Spirit: Divine Executioner III, 6359 Black Spirit: Divine Executioner IV, 6367 Black Spirit: Impaling Flash, 6368 Black Spirit: Flow: Interrogate, 6369 Black Spirit: Ator's Spear.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 443 |
| 6153 | Absolute: Kyve Mastery | 0 | 2675% x1, 2675% x1, 2675% x1, 2675% x1, 2675% x1, 2675% x1 | each tooltip line alone | 149 |
| 6160 | Absolute: Spatial Collapse | 12 | 4480% x2 | same | 272, 236 |
| 6166 | Absolute: Illusion Expansion | 7 | 5155% x2 | same | 226, 241 |
| 6172 | Absolute: Void Gateways | 8 | 4456% x2 | same | 260, 224 |
| 6177 | Absolute: Ator's Fist | 5 | 3864% x2 | same | 179, 179, 142, 142 |
| 6182 | Absolute: Ator's Thorn | 0 | 1108% x1 | same | 238, 162, 178, 158 |
| 6187 | Absolute: Illusion Compression | 10 | 790% x1, 3160% x2 | same | 265, 224, 240 |
| 6191 | Flow: Finishing Touch | 10 | 4480% x2 | same | 166, 166 |
| 6192 | Flow: Illusion Detonation | 0 | 5155% x2 | same | 204, 204 |
| 6198 | Absolute: Realm of Anguish | 15 | 1041% x14 | within the tooltip's max, by its summon | 134, 140 |
| 6203 | Absolute: Ator's Mark | 8 | 3447% x2 | same | 253, 239 |
| 6208 | Absolute: Spatial Fissure | 5 | 2393% x2, 3350% x2 | same | 204 |
| 6213 | Absolute: Ator's Energy | 12 | 5915% x2 | same | 257 |
| 6218 | Absolute: Atomagia | 20 | 3310% x1 | same, with every max used | 317 |
| 6223 | Absolute: Gravity Rift | 10 | 7605% x2 | same | 257, 214 |
| 6228 | Absolute: Form Shift | 8 | 2387% x1 | same, with every max used | 160, 144, 169 |
| 6229 | Flow: Form Recall | 8 | 2387% x6 | within the tooltip's max | 169 |
| 6230 | Dimensional Compression | 14 | 3833% x3, 3833% x4, 5532% x2 | same | 419, 383, 357 |
| 6309 | Spear Bolt III | 7 | 2699% x2, 2699% x1 | same | 198, 173, 172, 190, 200, 138 |
| 6312 | Enlightening Bolt III | 7 | 4260% x3, 4314% x2 | same, line by line | 271, 257, 257 |
| 6315 | Rift Storm III | 10 | 5655% x3, 5655% x2 | same | 333, 327, 327, 311 |
| 6319 | Divine Executioner IV | 12 | 3564% x2, 8941% x2 | same | 377, 362, 341, 291, 253 |
| 6323 | Upsurge IV | 7 | 3463% x3, 10389% x2, 10389% x2 | each tooltip line alone | 313, 261, 184, 248, 248, 261 |
| 6327 | Lightning Prison IV | 10 | 6062% x2, 6666% x2, 4888% x3 | same | 417, 380, 338, 380 |
| 6328 | Flow: Judgment | 10 | 7213% x1, 7213% x2, 3968% x1 | same | 346, 261, 251, 261, 129 |
| 6329 | Flow: Interrogate | 9 | 4888% x5 | same | 287 |
| 6330 | Flow: Aftershock | 7 | 2478% x2 | same, line by line, by its summon | 142, 171 |
| 6331 | Ator's Spear | 5 | 6287% x2 | same | 183, 158, 158 |
| 6332 | Lightning Surge | 5 | 5184% x2 | same | 181, 155, 155 |
| 6333 | Impaling Flash | 8 | 4225% x1 | same, with every max used | 233 |
| 6334 | Seize | 18 | 1098% x2 | same, with a key held or pressed | 182, 182, 182, 182 |
| 6335 | Chain Lightning | 7 | 4271% x3 | same | 221, 213, 199 |
| 6336 | Shock Relay | 3 | 5369% x2 | same | 194 |
| 6337 | Radiant Annihilation | 7 | 4350% x1, 2665% x3, 3465% x2 | same, line by line | 116, 106 |
| 6339 | Ator's Illusion | 10 | 4022% x2 | same | 157 |
| 6340 | Ator's Palm | 8 | 7249% x2 | same | 160 |
| 6341 | Energized Thorn | 13 | 6619% x2 | same | 310 |
| 6342 | Piercing Thorn | 11 | 4154% x2 | same | 191 |
| 6343 | Void Eruption | 10 | 3304% x2 | same | 127 |
| 6344 | Void Blast | 8 | 8160% x2 | same | 213 |
| 6352 | Kibelius Training V | 0 | 1228% x1, 1228% x1, 1228% x1, 1228% x1 | same, with a key held or pressed | 133 |
| 6360 | Elvia: Malignant Charge | 15 | 3642% x4, 3642% x2 | same | 320 |
