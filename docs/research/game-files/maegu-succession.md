# Maegu Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`maegu-succession.json`](maegu-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 43 |
| with damage | 30 |
| hits explained | 30 |
| hits not explained | 0 |
| with ways into other skills | 30 |
| starts | 52 |
| pairs "start of A into B" with a way in | 1188 |
| of them only with a condition that could not be judged | 151 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 204 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../maegu-succession/skill-tooltips.json) (S04, 2026-12-22) | 78 of 78 |
| cooldowns | 78 of 78 |
| tooltip lines | 541 the same; 0 only in the game, 0 only in ours |
| key lines | 159 the same; 0 only in the game, 0 only in ours |
| skills with damage | 27 in both; 2 only here, 31 only in ours |
| hits against the tooltip | 16 same; 5 same, with a key held or pressed; 4 same, with every max used; 3 same, line by line; 1 within the tooltip's max, on one enemy; 1 each tooltip line alone |
| the time rule against the lengths stored in the class's file | 4542 of 4546 directly, 4 more when counted in steps of 1/100 s; 45 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 38405 of 136772: kind 21 37765, word 216 569, word 75 71 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 7165 | Charm Mastery X | damage only in ours | | replaced here by 7166 Absolute: Charm Mastery |
| 7169 | Bared Claws III | damage only in ours | | replaced here by 7281 Prime: Bared Claws |
| 7170 | Absolute: Bared Claws | damage only in ours | | replaced here by 7281 Prime: Bared Claws |
| 7173 | Soul Tear III | damage only in ours | | replaced here by 7300 Prime: Soul Tear III |
| 7174 | Absolute: Soul Tear | damage only in ours | | replaced here by 7300 Prime: Soul Tear III |
| 7177 | Petalblast III | damage only in ours | | replaced here by 7178 Absolute: Petalblast |
| 7181 | Petal Play III | damage only in ours | | replaced here by 7303 Prime: Petal Play III |
| 7182 | Absolute: Petal Play | damage only in ours | | replaced here by 7303 Prime: Petal Play III |
| 7185 | Foxspirit: Tag III | damage only in ours | | replaced here by 7284 Prime: Foxspirit: Tag |
| 7186 | Absolute: Foxspirit: Tag | damage only in ours | | replaced here by 7284 Prime: Foxspirit: Tag |
| 7190 | Foxflare IV | damage only in ours | | replaced here by 7293 Prime: Foxflare IV |
| 7191 | Absolute: Foxflare | damage only in ours | | replaced here by 7293 Prime: Foxflare IV |
| 7195 | Spirit Swirl IV | damage only in ours | | replaced here by 7306 Prime: Spirit Swirl III |
| 7196 | Absolute: Spirit Swirl | damage only in ours | | replaced here by 7306 Prime: Spirit Swirl III |
| 7200 | Flower Shroud IV | damage only in ours | | replaced here by 7297 Prime: Flower Shroud IV |
| 7201 | Absolute: Flower Shroud | damage only in ours | | replaced here by 7297 Prime: Flower Shroud IV |
| 7205 | Bristling Sparks IV | damage only in ours | | replaced here by 7289 Prime: Bristling Sparks IV |
| 7206 | Absolute: Bristling Sparks | damage only in ours | | replaced here by 7289 Prime: Bristling Sparks IV |
| 7210 | Spirited Away IV | damage only in ours | | replaced here by 7285 Prime: Spirited Away |
| 7211 | Absolute: Spirited Away | damage only in ours | | replaced here by 7285 Prime: Spirited Away |
| 7216 | Charmed | damage only in ours | | replaced here by 7217 Absolute: Charmed |
| 7221 | Lurking Claws IV | damage only in ours | | replaced here by 7282 Prime: Lurking Claws |
| 7222 | Absolute: Lurking Claws | damage only in ours | | replaced here by 7282 Prime: Lurking Claws |
| 7226 | Heavenward Dance IV | damage only in ours | | replaced here by 7280 Prime: Heavenward Dance |
| 7227 | Absolute: Heavenward Dance | damage only in ours | | replaced here by 7280 Prime: Heavenward Dance |
| 7233 | Soulflame III | damage only in ours | | replaced here by 7234 Absolute: Soulflame |
| 7237 | Soulsnare III | damage only in ours | | replaced here by 7238 Absolute: Soulsnare |
| 7242 | Ghost Bomb IV | damage only in ours | | replaced here by 7283 Prime: Ghost Bomb |
| 7243 | Absolute: Ghost Bomb | damage only in ours | | replaced here by 7283 Prime: Ghost Bomb |
| 7332 | Emberclaw Torrent IV | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 7340 | Twirling Foxflare IV | damage only in ours | | in the awakening window and costs skill points; the files do not say whether Succession can have it |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 7361 | Foxtail Fans Mastery V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |

Conditions that could not be judged, by the pairs that need them: `kind21?(1,0,0)` 104; `not learned(7388)` 47.

## Left out

64 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 30: replaced by a later version, or the form or a stronger version of a skill
- 18: Awakening only: asks for the awakening weapon or stands in its window
- 10: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 7313 Black Spirit: Heavenward Dance I, 7314 Black Spirit: Heavenward Dance II, 7315 Black Spirit: Heavenward Dance III, 7316 Black Spirit: Heavenward Dance IV, 7317 Black Spirit: Absolute: Heavenward Dance, 7318 Black Spirit: Spirit Swirl I, 7319 Black Spirit: Spirit Swirl II, 7320 Black Spirit: Spirit Swirl III, 7321 Black Spirit: Spirit Swirl IV, 7323 Black Spirit: Absolute: Spirit Swirl, 7324 Black Spirit: Prime: Heavenward Dance, 7325 Black Spirit: Prime: Spirit Swirl I, 7326 Black Spirit: Prime: Spirit Swirl II, 7327 Black Spirit: Prime: Spirit Swirl III, 7373 Black Spirit: Emberclaw Finale I, 7374 Black Spirit: Emberclaw Finale II, 7375 Black Spirit: Emberclaw Finale III, 7376 Black Spirit: Emberclaw Torrent I, 7377 Black Spirit: Emberclaw Torrent II, 7378 Black Spirit: Emberclaw Torrent III, 7379 Black Spirit: Emberclaw Torrent IV, 7382 Black Spirit: Twirling Rhapsody, 7383 Black Spirit: Twirling Retreat, 7386 Black Spirit: Emberclaw Crush.

## Notes

- Prime: Fan of Flames has 5 attacks at one moment for the tooltip's 1 hit, 3 at most. The count for one enemy leaves out the attacks marked `extra` (effects.md, "How many attacks reach one enemy"): 3. Not tried in the game.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 479 |
| 7166 | Absolute: Charm Mastery | 0 | 1044% x1, 2089% x1, 1044% x1, 1044% x1, 2089% x1 | same, with a key held or pressed | 136 |
| 7178 | Absolute: Petalblast | 6 | 3118% x2 | same | 232 |
| 7215 | Flow: Nether River | 5 | 3033% x2 | same | 258, 254 |
| 7217 | Absolute: Charmed | 7 | 3696% x2 | same | 327, 268, 268 |
| 7228 | Flow: Hanpuri | 6 | 3966% x2 | same | 286, 281 |
| 7234 | Absolute: Soulflame | 4 | 1983% x2, 2149% x2 | same, line by line | 275 |
| 7238 | Absolute: Soulsnare | 5 | 1649% x2, 2686% x2 | same, line by line | 212, 197, 190 |
| 7245 | Heavenly Return | 7 | 5486% x2 | same | 256 |
| 7246 | Spirit Parade | 7 | 4557% x2 | same | 231 |
| 7247 | Petal Snare | 9 | 3201% x4, 3201% x2, 2686% x4 | same | 271 |
| 7248 | Constricting Charm | 15 | 4969% x2, 4969% x2 | same | 285 |
| 7249 | Spirit Sparks | 15 | 1682% x2, 4206% x2, 5888% x2 | same | 319, 242 |
| 7251 | Prime: Fan of Flames | 8 | 2019% x1 | within the tooltip's max, on one enemy | 215 |
| 7252 | Prime: Nukduri Dance | 12 | 7370% x3 | same | 266 |
| 7280 | Prime: Heavenward Dance | 7 | 4002% x1, 6003% x2 | same, with every max used | 308, 296 |
| 7281 | Prime: Bared Claws | 4 | 2058% x2, 4116% x1 | same, with every max used | 138, 129 |
| 7282 | Prime: Lurking Claws | 9 | 2159% x2, 2159% x2, 4315% x2 | same, with a key held or pressed | 152, 141 |
| 7283 | Prime: Ghost Bomb | 5 | 4246% x2, 2686% x2 | same, line by line | 248, 248, 243 |
| 7284 | Prime: Foxspirit: Tag | 5 | 6603% x2 | same | 188, 179, 161 |
| 7285 | Prime: Spirited Away | 7 | 5778% x1, 4815% x2 | same, with a key held or pressed | 321 |
| 7289 | Prime: Bristling Sparks IV | 11 | 7378% x1, 7378% x1, 8731% x2 | same, with every max used | 518, 486 |
| 7293 | Prime: Foxflare IV | 8 | 12065% x2 | same | 193, 173 |
| 7297 | Prime: Flower Shroud IV | 6.5 | 3256% x1, 6511% x2 | same, with a key held or pressed | 247 |
| 7300 | Prime: Soul Tear III | 5 | 7083% x2 | same | 296, 290 |
| 7303 | Prime: Petal Play III | 7 | 11615% x2 | same | 303, 263, 289 |
| 7306 | Prime: Spirit Swirl III | 13 | 7434% x1, 6084% x2 | same, with a key held or pressed | 155, 89 |
| 7361 | Foxtail Fans Mastery V | 0 | 2018% x1, 2018% x1, 2018% x1, 2018% x1 | each tooltip line alone | 201 |
| 7387 | Elvia: Twirling Bloom | 15 | 9060% x2 | same | 242 |
| 7388 | Foxflare Fling | 7 | 4757% x1 | same, with every max used | 396, 255, 243 |
