# Maegu Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`maegu-awakening.json`](maegu-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 58 |
| with damage | 44 |
| hits explained | 44 |
| hits not explained | 0 |
| with ways into other skills | 44 |
| starts | 138 |
| pairs "start of A into B" with a way in | 3050 |
| of them only with a condition that could not be judged | 340 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 204 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../maegu-awakening/skill-tooltips.json) (S04, 2026-12-22) | 81 of 81 |
| cooldowns | 81 of 81 |
| tooltip lines | 578 the same; 0 only in the game, 0 only in ours |
| key lines | 168 the same; 0 only in the game, 0 only in ours |
| skills with damage | 41 in both; 1 only here, 17 only in ours |
| hits against the tooltip | 24 same; 9 same, with a key held or pressed; 8 same, with every max used; 3 same, line by line |
| the time rule against the lengths stored in the class's file | 4542 of 4546 directly, 4 more when counted in steps of 1/100 s; 45 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 38405 of 136772: kind 21 37765, word 216 569, word 75 71 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 7165 | Charm Mastery X | damage only in ours | | replaced here by 7166 Absolute: Charm Mastery |
| 7169 | Bared Claws III | damage only in ours | | replaced here by 7170 Absolute: Bared Claws |
| 7173 | Soul Tear III | damage only in ours | | replaced here by 7174 Absolute: Soul Tear |
| 7177 | Petalblast III | damage only in ours | | replaced here by 7178 Absolute: Petalblast |
| 7181 | Petal Play III | damage only in ours | | replaced here by 7182 Absolute: Petal Play |
| 7185 | Foxspirit: Tag III | damage only in ours | | replaced here by 7186 Absolute: Foxspirit: Tag |
| 7190 | Foxflare IV | damage only in ours | | replaced here by 7191 Absolute: Foxflare |
| 7195 | Spirit Swirl IV | damage only in ours | | replaced here by 7196 Absolute: Spirit Swirl |
| 7200 | Flower Shroud IV | damage only in ours | | replaced here by 7201 Absolute: Flower Shroud |
| 7205 | Bristling Sparks IV | damage only in ours | | replaced here by 7206 Absolute: Bristling Sparks |
| 7210 | Spirited Away IV | damage only in ours | | replaced here by 7211 Absolute: Spirited Away |
| 7216 | Charmed | damage only in ours | | replaced here by 7217 Absolute: Charmed |
| 7221 | Lurking Claws IV | damage only in ours | | replaced here by 7222 Absolute: Lurking Claws |
| 7226 | Heavenward Dance IV | damage only in ours | | replaced here by 7227 Absolute: Heavenward Dance |
| 7233 | Soulflame III | damage only in ours | | replaced here by 7234 Absolute: Soulflame |
| 7237 | Soulsnare III | damage only in ours | | replaced here by 7238 Absolute: Soulsnare |
| 7242 | Ghost Bomb IV | damage only in ours | | replaced here by 7243 Absolute: Ghost Bomb |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 295; `not learned(7388)` 45.

## Left out

49 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 18: replaced by a later version, or the form or a stronger version of a skill
- 17: Succession only
- 8: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 7313 Black Spirit: Heavenward Dance I, 7314 Black Spirit: Heavenward Dance II, 7315 Black Spirit: Heavenward Dance III, 7316 Black Spirit: Heavenward Dance IV, 7317 Black Spirit: Absolute: Heavenward Dance, 7318 Black Spirit: Spirit Swirl I, 7319 Black Spirit: Spirit Swirl II, 7320 Black Spirit: Spirit Swirl III, 7321 Black Spirit: Spirit Swirl IV, 7323 Black Spirit: Absolute: Spirit Swirl, 7324 Black Spirit: Prime: Heavenward Dance, 7325 Black Spirit: Prime: Spirit Swirl I, 7326 Black Spirit: Prime: Spirit Swirl II, 7327 Black Spirit: Prime: Spirit Swirl III, 7373 Black Spirit: Emberclaw Finale I, 7374 Black Spirit: Emberclaw Finale II, 7375 Black Spirit: Emberclaw Finale III, 7376 Black Spirit: Emberclaw Torrent I, 7377 Black Spirit: Emberclaw Torrent II, 7378 Black Spirit: Emberclaw Torrent III, 7379 Black Spirit: Emberclaw Torrent IV, 7382 Black Spirit: Twirling Rhapsody, 7383 Black Spirit: Twirling Retreat, 7386 Black Spirit: Emberclaw Crush.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 479 |
| 7166 | Absolute: Charm Mastery | 0 | 1044% x1, 2089% x1, 1044% x1, 1044% x1, 2089% x1 | same, with a key held or pressed | 136 |
| 7170 | Absolute: Bared Claws | 4 | 738% x2, 1476% x1 | same, with every max used | 138, 129 |
| 7174 | Absolute: Soul Tear | 5 | 1862% x2 | same | 296, 290 |
| 7178 | Absolute: Petalblast | 6 | 3118% x2 | same | 232 |
| 7182 | Absolute: Petal Play | 7 | 3660% x2 | same | 303, 263, 289 |
| 7186 | Absolute: Foxspirit: Tag | 5 | 2998% x2 | same | 189, 161, 179 |
| 7191 | Absolute: Foxflare | 8 | 2938% x2 | same | 193, 193 |
| 7196 | Absolute: Spirit Swirl | 13 | 2941% x1, 2406% x2 | same, with a key held or pressed | 155, 89 |
| 7201 | Absolute: Flower Shroud | 6.5 | 1796% x1, 1796% x2 | same, with a key held or pressed | 247 |
| 7206 | Absolute: Bristling Sparks | 11 | 2535% x1, 2535% x1, 1690% x2 | same, with every max used | 526, 486 |
| 7211 | Absolute: Spirited Away | 8 | 1606% x1, 2230% x2 | same, with a key held or pressed | 323 |
| 7215 | Flow: Nether River | 5 | 3033% x2 | same | 258, 254 |
| 7217 | Absolute: Charmed | 7 | 3696% x2 | same | 327, 268, 268 |
| 7222 | Absolute: Lurking Claws | 9 | 1295% x2, 1295% x2, 1295% x2 | same, with a key held or pressed | 152, 141 |
| 7227 | Absolute: Heavenward Dance | 9 | 1538% x1, 1538% x2 | same, with every max used | 308, 296 |
| 7228 | Flow: Hanpuri | 6 | 3966% x2 | same | 286, 281 |
| 7234 | Absolute: Soulflame | 4 | 1983% x2, 2149% x2 | same, line by line | 275 |
| 7238 | Absolute: Soulsnare | 5 | 1649% x2, 2686% x2 | same, line by line | 212, 197, 190 |
| 7243 | Absolute: Ghost Bomb | 5 | 1950% x2, 2686% x2 | same, line by line | 248, 248, 243 |
| 7245 | Heavenly Return | 7 | 5486% x2 | same | 256 |
| 7246 | Spirit Parade | 7 | 4557% x2 | same | 231 |
| 7247 | Petal Snare | 9 | 3201% x4, 3201% x2, 2686% x4 | same | 271 |
| 7248 | Constricting Charm | 15 | 4969% x2, 4969% x2 | same | 285 |
| 7249 | Spirit Sparks | 15 | 1682% x2, 4206% x2, 5888% x2 | same | 319, 242 |
| 7332 | Emberclaw Torrent IV | 7 | 4747% x2, 4747% x2, 8137% x2 | same, with a key held or pressed | 280, 260, 266, 246, 252, 240, 286, 252 |
| 7336 | Emberclaw Slash IV | 7 | 5241% x3 | same | 191, 161, 209, 143, 189, 171 |
| 7340 | Twirling Foxflare IV | 6 | 4245% x1 | same, with every max used | 284, 277, 259, 277, 284, 259, 266, 266 |
| 7341 | Flow: Foxflare Encore | 0 | 2972% x5 | same | 274, 239, 269, 286 |
| 7344 | Emberclaw Crush III | 7 | 2753% x2, 8260% x2 | same | 269, 245, 245, 251, 251, 224, 237, 269, 224, 237 |
| 7347 | Twirling Rhapsody III | 5 | 3483% x1 | same, with every max used | 220, 220, 220, 220, 206, 220, 206 |
| 7350 | Emberclaw Finale III | 9 | 9445% x3 | same | 222 |
| 7352 | Foxflare Cleave | 5 | 4262% x2 | same | 268, 174, 147, 252, 252, 268 |
| 7353 | Foxflare Fleche | 5 | 3044% x2 | same | 223, 212, 217, 218 |
| 7354 | Foxflare Charge | 10 | 3578% x2 | same | 283, 283, 265 |
| 7355 | Twirling Retreat | 6 | 3714% x1, 3342% x2 | same, with every max used | 313, 301, 295, 307, 307, 301, 295, 313 |
| 7356 | Hazy Path | 4 | 3781% x2 | same | 301, 275 |
| 7361 | Foxtail Fans Mastery V | 0 | 2018% x1, 2018% x1, 2018% x1, 2018% x1 | same, with a key held or pressed | 201, 170 |
| 7363 | Foxflare Stroke | 5 | 3339% x2, 3339% x2 | same, with a key held or pressed | 254, 202, 240, 242, 200, 212, 256 |
| 7364 | Fan Kick | 5 | 3424% x2, 4565% x2 | same, with a key held or pressed | 273, 260, 260, 260, 260, 273, 273 |
| 7365 | Foxflare Ambush | 6 | 3623% x1 | same, with every max used | 182, 182, 159, 182 |
| 7366 | Flow: Emberclaw Sweep | 0 | 9307% x2 | same | 284, 284 |
| 7387 | Elvia: Twirling Bloom | 15 | 9060% x2 | same | 242 |
| 7388 | Foxflare Fling | 7 | 4757% x1 | same, with every max used | 396, 255, 243 |
