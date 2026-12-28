# Sage Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`sage-succession.json`](sage-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 42 |
| with damage | 29 |
| hits explained | 29 |
| hits not explained | 0 |
| with ways into other skills | 29 |
| starts | 48 |
| pairs "start of A into B" with a way in | 1086 |
| of them only with a condition that could not be judged | 86 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 201 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../sage-succession/skill-tooltips.json) (S04, 2026-12-22) | 67 of 67 |
| cooldowns | 67 of 67 |
| tooltip lines | 476 the same; 0 only in the game, 0 only in ours |
| key lines | 139 the same; 0 only in the game, 0 only in ours |
| skills with damage | 24 in both; 2 only here, 23 only in ours |
| hits against the tooltip | 23 same; 1 each tooltip line alone; 1 within the tooltip's max, by its summon; 1 within the tooltip's max; 1 same, with every max used; 1 same, line by line, on one enemy; 1 same, with a key held or pressed |
| the time rule against the lengths stored in the class's file | 4276 of 4280 directly, 4 more when counted in steps of 1/100 s; 45 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 4323 of 59483: kind 21 3629, word 216 694 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 6152 | Kyve Mastery X | damage only in ours | | replaced here by 6153 Absolute: Kyve Mastery |
| 6159 | Spatial Collapse V | damage only in ours | | replaced here by 6295 Prime: Spatial Collapse IV |
| 6160 | Absolute: Spatial Collapse | damage only in ours | | replaced here by 6295 Prime: Spatial Collapse IV |
| 6165 | Illusion Expansion V | damage only in ours | | replaced here by 6297 Prime: Illusion Expansion |
| 6166 | Absolute: Illusion Expansion | damage only in ours | | replaced here by 6297 Prime: Illusion Expansion |
| 6171 | Void Gateways V | damage only in ours | | replaced here by 6296 Prime: Void Gateways |
| 6172 | Absolute: Void Gateways | damage only in ours | | replaced here by 6296 Prime: Void Gateways |
| 6176 | Ator's Fist IV | damage only in ours | | replaced here by 6277 Prime: Ator's Fist III |
| 6177 | Absolute: Ator's Fist | damage only in ours | | replaced here by 6277 Prime: Ator's Fist III |
| 6181 | Ator's Thorn IV | damage only in ours | | replaced here by 6182 Absolute: Ator's Thorn |
| 6186 | Illusion Compression IV | damage only in ours | | replaced here by 6187 Absolute: Illusion Compression |
| 6197 | Realm of Anguish IV | damage only in ours | | replaced here by 6198 Absolute: Realm of Anguish |
| 6202 | Ator's Mark IV | damage only in ours | | replaced here by 6283 Prime: Ator's Mark III |
| 6203 | Absolute: Ator's Mark | damage only in ours | | replaced here by 6283 Prime: Ator's Mark III |
| 6207 | Spatial Fissure IV | damage only in ours | | replaced here by 6280 Prime: Spatial Fissure III |
| 6208 | Absolute: Spatial Fissure | damage only in ours | | replaced here by 6280 Prime: Spatial Fissure III |
| 6212 | Ator's Energy IV | damage only in ours | | replaced here by 6291 Prime: Ator's Energy IV |
| 6213 | Absolute: Ator's Energy | damage only in ours | | replaced here by 6291 Prime: Ator's Energy IV |
| 6217 | Atomagia IV | damage only in ours | | replaced here by 6298 Prime: Atomagia |
| 6218 | Absolute: Atomagia | damage only in ours | | replaced here by 6298 Prime: Atomagia |
| 6222 | Gravity Rift IV | damage only in ours | | replaced here by 6223 Absolute: Gravity Rift |
| 6227 | Form Shift IV | damage only in ours | | replaced here by 6287 Prime: Form Shift IV |
| 6228 | Absolute: Form Shift | damage only in ours | | replaced here by 6287 Prime: Form Shift IV |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 6352 | Kibelius Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |

Conditions that could not be judged, by the pairs that need them: `not learned(6230)` 43; `buff(18388,0,0)` 43.

6274 Prime: Overdrive (no damage line) adds attacks to: Absolute: Illusion Compression, Flow: Finishing Touch, Flow: Illusion Detonation, Absolute: Realm of Anguish, Absolute: Gravity Rift, Flow: Form Recall, Dimensional Compression, Prime: Ator's Fist III, Prime: Spatial Fissure III, Prime: Ator's Mark III, Prime: Form Shift IV, Prime: Ator's Energy IV, Prime: Spatial Collapse IV, Prime: Void Gateways, Prime: Illusion Expansion, Prime: Atomagia, Ator's Illusion, Ator's Palm, Energized Thorn, Piercing Thorn, Void Eruption, Void Blast, Prime: Spear Bolt, Prime: Rift Storm.

## Left out

58 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 25: replaced by a later version, or the form or a stronger version of a skill
- 17: Awakening only: asks for the awakening weapon or stands in its window
- 9: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen
- 1: a passive that adds attacks to other skills: passives

Rage skills ("Black Spirit: ..."), not in this data: 6253 Black Spirit: Ator's Mark I, 6258 Black Spirit: Ator's Energy I, 6259 Black Spirit: Ator's Energy II, 6260 Black Spirit: Ator's Energy III, 6261 Black Spirit: Ator's Energy IV, 6262 Black Spirit: Absolute: Ator's Energy, 6299 Black Spirit: Prime: Ator's Mark I, 6300 Black Spirit: Prime: Ator's Mark II, 6301 Black Spirit: Prime: Ator's Mark III, 6302 Black Spirit: Prime: Ator's Energy I, 6303 Black Spirit: Prime: Ator's Energy II, 6304 Black Spirit: Prime: Ator's Energy III, 6305 Black Spirit: Prime: Ator's Energy IV, 6353 Black Spirit: Rift Storm I, 6354 Black Spirit: Rift Storm II, 6355 Black Spirit: Rift Storm III, 6356 Black Spirit: Divine Executioner I, 6357 Black Spirit: Divine Executioner II, 6358 Black Spirit: Divine Executioner III, 6359 Black Spirit: Divine Executioner IV, 6367 Black Spirit: Impaling Flash, 6368 Black Spirit: Flow: Interrogate, 6369 Black Spirit: Ator's Spear.

## Notes

- Prime: Atomagia has 10 attacks that each seek an enemy; the tooltip promises 1 hit and at most 10 targets, so one is taken for one enemy (effects.md, "How many attacks reach one enemy"). Not tried in the game.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 443 |
| 6153 | Absolute: Kyve Mastery | 0 | 2675% x1, 2675% x1, 2675% x1, 2675% x1, 2675% x1, 2675% x1 | each tooltip line alone | 149 |
| 6182 | Absolute: Ator's Thorn | 0 | 1108% x1 | same | 238, 162, 178, 158 |
| 6187 | Absolute: Illusion Compression | 10 | 790% x1, 3160% x2 | same | 265, 224, 240 |
| 6191 | Flow: Finishing Touch | 10 | 15732% x2 | same | 166, 166 |
| 6192 | Flow: Illusion Detonation | 0 | 10030% x2 | same | 204, 204 |
| 6198 | Absolute: Realm of Anguish | 15 | 1041% x14 | within the tooltip's max, by its summon | 134, 140 |
| 6223 | Absolute: Gravity Rift | 10 | 7605% x2 | same | 257, 214 |
| 6229 | Flow: Form Recall | 8 | 3467% x6 | within the tooltip's max | 169 |
| 6230 | Dimensional Compression | 14 | 3833% x3, 3833% x4, 5532% x2 | same | 419, 383, 357 |
| 6277 | Prime: Ator's Fist III | 5 | 9422% x2 | same | 179, 179, 130, 130 |
| 6280 | Prime: Spatial Fissure III | 5 | 5887% x2, 8242% x2 | same | 204 |
| 6283 | Prime: Ator's Mark III | 8 | 12868% x2 | same | 246, 194, 182 |
| 6287 | Prime: Form Shift IV | 8 | 3467% x1 | same, with every max used | 160, 144 |
| 6291 | Prime: Ator's Energy IV | 10 | 14902% x2 | same | 230 |
| 6295 | Prime: Spatial Collapse IV | 10 | 15732% x2 | same | 236 |
| 6296 | Prime: Void Gateways | 8 | 18606% x2 | same | 224, 224 |
| 6297 | Prime: Illusion Expansion | 7 | 10030% x2 | same | 226, 241 |
| 6298 | Prime: Atomagia | 20 | 15720% x1 | same, line by line, on one enemy | 317 |
| 6339 | Ator's Illusion | 10 | 4022% x2 | same | 157 |
| 6340 | Ator's Palm | 8 | 7249% x2 | same | 160 |
| 6341 | Energized Thorn | 13 | 6619% x2 | same | 310 |
| 6342 | Piercing Thorn | 11 | 4154% x2 | same | 191 |
| 6343 | Void Eruption | 10 | 3304% x2 | same | 127 |
| 6344 | Void Blast | 8 | 8160% x2 | same | 213 |
| 6345 | Prime: Spear Bolt | 7 | 2162% x2 | same | 155 |
| 6346 | Prime: Rift Storm | 10 | 8728% x1, 5818% x3 | same | 256 |
| 6352 | Kibelius Training V | 0 | 1228% x1, 1228% x1, 1228% x1, 1228% x1 | same, with a key held or pressed | 133 |
| 6360 | Elvia: Malignant Charge | 15 | 3642% x4, 3642% x2 | same | 320 |
