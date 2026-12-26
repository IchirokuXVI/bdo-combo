# Dark Knight Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`dark-knight-awakening.json`](dark-knight-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 74 |
| with damage | 55 |
| hits explained | 55 |
| hits not explained | 0 |
| with ways into other skills | 54 |
| starts | 81 |
| pairs "start of A into B" with a way in | 2088 |
| of them only with a condition that could not be judged | 46 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 224 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../dark-knight-awakening/skill-tooltips.json) (S04, 2026-12-22) | 95 of 95 |
| cooldowns | 95 of 95 |
| tooltip lines | 604 the same; 2 only in the game, 2 only in ours |
| key lines | 208 the same; 0 only in the game, 0 only in ours |
| skills with damage | 49 in both; 1 only here, 21 only in ours |
| hits against the tooltip | 39 same; 6 same, with a key held or pressed; 4 same, with every max used; 2 same, line by line, over all its pieces; 1 same, line by line, by its summon; 1 each tooltip line alone; 1 same, line by line; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 4309 of 4313 directly, 4 more when counted in steps of 1/100 s; 74 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 13192 of 94707: kind 21 12898, word 216 289, word 246 5 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 2256 | Air Strike III | damage only in ours | | replaced here by 3079 Absolute: Air Strike |
| 2266 | Flow: Ravage Rake | damage only in ours | | replaced here by 3084 Absolute: Flow: Ravage Rake |
| 2273 | Wheel of Fortune V | damage only in ours | | replaced here by 3089 Absolute: Wheel of Fortune |
| 2280 | Darkness Burst V | damage only in ours | | replaced here by 3078 Absolute: Darkness Burst |
| 2293 | Kriegsmesser Training X | damage only in ours | | replaced here by 3072 Absolute: Kriegsmesser Training |
| 2295 | Slanted Balance III | damage only in ours | | replaced here by 3081 Absolute: Slanted Balance |
| 2301 | Scarring Slash III | damage only in ours | | replaced here by 3073 Absolute: Scarring Slash |
| 2304 | Sudden Attack III | damage only in ours | | replaced here by 3074 Absolute: Sudden Attack |
| 2305 | Nocturne | damage only in ours | | replaced here by 3092 Absolute: Nocturne |
| 2332 | Pervasive Darkness III | damage only in ours | | replaced here by 3082 Absolute: Pervasive Darkness |
| 2335 | Kamasylvia Slash IV | damage only in ours | | replaced here by 3088 Absolute: Kamasylvia Slash |
| 2337 | Split Second | damage only in ours | | replaced here by 3087 Absolute: Split Second |
| 2339 | Ultimate: Hidden Strike | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 2342 | Lunacy of Vedir | damage only in ours | | replaced here by 3080 Absolute: Lunacy of Vedir |
| 2347 | Enforcement IV | damage only in ours | | replaced here by 3086 Absolute: Enforcement |
| 2361 | Ravage Rake IV | damage only in ours | | replaced here by 3083 Absolute: Ravage Rake |
| 2362 | Hidden Strike III | damage only in ours | | replaced here by 3076 Absolute: Hidden Strike |
| 2363 | Unveiled Dagger III | damage only in ours | | replaced here by 3075 Absolute: Unveiled Dagger |
| 2366 | Shadow Bullet II | damage only in ours | | replaced here by 3077 Absolute: Shadow Bullet |
| 2370 | Obsidian Ashes V | damage only in ours | | replaced here by 3090 Absolute: Obsidian Ashes |
| 2374 | Corrupt Ground V | damage only in ours | | replaced here by 3091 Absolute: Corrupt Ground |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Left out of the table: 2 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(2415)` 46.

## Left out

47 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 21: replaced by a later version, or the form or a stronger version of a skill
- 15: Succession only
- 9: nothing starts it: a passive or not in use
- 2: a core: one is chosen, and none is taken as chosen

## Notes

- Imperious Command has no way out of its piece: it ends in the waiting pose, from which any skill can start.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 2341 | Ultimate: Stinger | 25 | 1486% x2 | same | 126, 173, 118 |
| 2346 | Flow: Termination | 0 | 2704% x2 | same | 176 |
| 2348 | Ultimate: Enforcement | 5 | 2704% x2 | same | 212 |
| 2358 | Shadow Bullet: Air | 5 | 636% x1 | same | 134 |
| 2377 | Phantasmal Snare | 12 | 1524% x1 | same, line by line, by its summon | 163, 172 |
| 2378 | Imperious Command | 0 | 515% x1, 1029% x1 | same, line by line, over all its pieces | 58 |
| 2390 | Vediant Training V | 0 | 1245% x1, 1245% x1, 1245% x1, 1245% x1, 1245% x1, 1245% x1 | same, with a key held or pressed | 310, 279, 406 |
| 2394 | Touch of Exploitation IV | 6 | 3138% x2, 3923% x2 | same, with a key held or pressed | 164 |
| 2398 | Spirit Blaze IV | 5 | 2629% x2, 2629% x2 | same, with a key held or pressed | 388 |
| 2401 | Spirit Legacy III | 7 | 8186% x2 | same | 275 |
| 2402 | Seed of Catastrophe IV | 7 | 6774% x2 | same | 220 |
| 2405 | Spirit Hunt III | 3 | 4219% x2 | same | 353, 353 |
| 2408 | Shattering Darkness III | 7 | 4524% x2, 4716% x1 | same, with every max used | 437 |
| 2412 | Flow: Spirit Blaze | 5 | 7997% x2 | same | 372, 361 |
| 2413 | Flow: Bombardment | 7 | 4524% x2, 4391% x1 | same, with every max used | 165, 168 |
| 2414 | Flow: Root of Catastrophe | 7 | 6774% x2 | same | 274, 208 |
| 2415 | Blooming Black Rose | 8 | 4843% x2, 6779% x2 | same | 279, 187, 187 |
| 2416 | Hallucination Gap | 4 | 2214% x1 | same | 191 |
| 2417 | Twilight Dash | 9 | 2346% x3, 2112% x3 | same, with a key held or pressed | 150 |
| 2418 | Trap of Vedir | 7 | 2717% x2, 2717% x1 | same, with every max used | 280, 279 |
| 2419 | Soul Snatch | 6 | 4710% x2 | same | 265, 309 |
| 2420 | Cluster of Despair | 7 | 5679% x4 | same | 292, 225 |
| 2421 | Grip of Grudge | 7 | 8122% x2 | same | 338, 324 |
| 2757 | Shadow Strike | 15 | 3023% x2 | same | 172 |
| 2758 | Wrath of Vedir | 10 | 3140% x4 | same | 246 |
| 2908 | Unveiled Fate | 10 | 1575% x2, 5116% x2 | same | 243 |
| 2909 | Obsidian Blaze | 22 | 3823% x2 | same | 251 |
| 3072 | Absolute: Kriegsmesser Training | 0 | 2055% x1, 2055% x1, 2055% x1, 2055% x1 | each tooltip line alone | 226, 200 |
| 3073 | Absolute: Scarring Slash | 0 | 1691% x1 | same | 135 |
| 3074 | Absolute: Sudden Attack | 2 | 2804% x1 | same | 188 |
| 3075 | Absolute: Unveiled Dagger | 3 | 1486% x1, 1486% x1 | same | 128, 175, 120 |
| 3076 | Absolute: Hidden Strike | 4 | 2276% x1 | same | 190, 196 |
| 3077 | Absolute: Shadow Bullet | 4 | 1444% x1 | same | 180 |
| 3078 | Absolute: Darkness Burst | 0 | 2444% x1 | same | 144, 211 |
| 3079 | Absolute: Air Strike | 7 | 963% x2, 1284% x2 | same | 254 |
| 3080 | Absolute: Lunacy of Vedir | 15 | 3630% x2 | same | 263 |
| 3081 | Absolute: Slanted Balance | 5 | 2800% x2 | same | 157 |
| 3082 | Absolute: Pervasive Darkness | 5 | 2892% x1 | same | 223, 202 |
| 3083 | Absolute: Ravage Rake | 7 | 972.5% x2, 1459% x2 | same, with a key held or pressed | 210, 199 |
| 3084 | Absolute: Flow: Ravage Rake | 7 | 1445% x2, 1590% x2 | same | 248 |
| 3086 | Absolute: Enforcement | 5 | 2704% x2 | same | 212 |
| 3087 | Absolute: Split Second | 3 | 2322% x1 | same | 160 |
| 3088 | Absolute: Kamasylvia Slash | 10 | 3048% x2, 4572% x2 | same, line by line | 271 |
| 3089 | Absolute: Wheel of Fortune | 6 | 5400% x2 | same | 253 |
| 3090 | Absolute: Obsidian Ashes | 13 | 2952% x2 | same | 249 |
| 3091 | Absolute: Corrupt Ground | 20 | 5425% x2 | same | 283 |
| 3092 | Absolute: Nocturne | 12 | 2217% x1 | same, with a key held or pressed | 132 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 482 |
| 4044 | Balanced Strike | 35 | 866% x2, 810% x2 | same | 254 |
| 4045 | Slanted Slash | 14 | 2710% x2, 1176% x2 | same | 229 |
| 6128 | Elvia: Scorched Faith | 15 | 4698% x1 | same, with every max used | 196 |
| 6460 | Dark Nebula | 7 | 4271% x2, 6407% x2 | same | 326, 276 |
| 6768 | Flow: Vedir Strike | 0 | 1284% x4 | within the tooltip's max | 206 |
| 6769 | Flow: Dark Execution | 0 | 4326% x2, 1442% x2 | same, line by line, over all its pieces | 203, 92 |
| 6798 | Flow: Darkness Outpouring | 0 | 4524% x2 | same | 350, 350, 350 |
