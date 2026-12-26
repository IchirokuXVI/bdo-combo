# Dark Knight Succession from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`dark-knight-succession.json`](dark-knight-succession.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 56 |
| with damage | 40 |
| hits explained | 40 |
| hits not explained | 0 |
| with ways into other skills | 39 |
| starts | 64 |
| pairs "start of A into B" with a way in | 1611 |
| of them only with a condition that could not be judged | 57 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 224 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../dark-knight-succession/skill-tooltips.json) (S04, 2026-12-22) | 91 of 91 |
| cooldowns | 91 of 91 |
| tooltip lines | 603 the same; 2 only in the game, 2 only in ours |
| key lines | 190 the same; 0 only in the game, 0 only in ours |
| skills with damage | 34 in both; 2 only here, 34 only in ours |
| hits against the tooltip | 27 same; 5 same, with a key held or pressed; 2 same, line by line; 1 same, on one enemy; 1 same, line by line, by its summon; 1 same, line by line, over all its pieces; 1 each tooltip line alone; 1 same, with every max used; 1 within the tooltip's max |
| the time rule against the lengths stored in the class's file | 4309 of 4313 directly, 4 more when counted in steps of 1/100 s; 74 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 13192 of 94707: kind 21 12898, word 216 289, word 246 5 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 2256 | Air Strike III | damage only in ours | | replaced here by 4812 Prime: Air Strike |
| 2266 | Flow: Ravage Rake | damage only in ours | | replaced here by 3084 Absolute: Flow: Ravage Rake |
| 2273 | Wheel of Fortune V | damage only in ours | | replaced here by 4798 Prime: Wheel of Fortune IV |
| 2280 | Darkness Burst V | damage only in ours | | replaced here by 3078 Absolute: Darkness Burst |
| 2293 | Kriegsmesser Training X | damage only in ours | | replaced here by 3072 Absolute: Kriegsmesser Training |
| 2295 | Slanted Balance III | damage only in ours | | replaced here by 4809 Prime: Slanted Balance |
| 2301 | Scarring Slash III | damage only in ours | | replaced here by 3073 Absolute: Scarring Slash |
| 2304 | Sudden Attack III | damage only in ours | | replaced here by 3074 Absolute: Sudden Attack |
| 2305 | Nocturne | damage only in ours | | replaced here by 4811 Prime: Nocturne |
| 2332 | Pervasive Darkness III | damage only in ours | | replaced here by 4810 Prime: Pervasive Darkness |
| 2335 | Kamasylvia Slash IV | damage only in ours | | replaced here by 4801 Prime: Kamasylvia Slash III |
| 2337 | Split Second | damage only in ours | | replaced here by 3087 Absolute: Split Second |
| 2339 | Ultimate: Hidden Strike | damage only in ours | | no way in the class's file starts it; 4 attacks of other skills' pieces have its number |
| 2342 | Lunacy of Vedir | damage only in ours | | replaced here by 4808 Prime: Lunacy of Vedir III |
| 2347 | Enforcement IV | damage only in ours | | replaced here by 4794 Prime: Enforcement III |
| 2361 | Ravage Rake IV | damage only in ours | | replaced here by 4791 Prime: Ravage Rake IV |
| 2362 | Hidden Strike III | damage only in ours | | replaced here by 3076 Absolute: Hidden Strike |
| 2363 | Unveiled Dagger III | damage only in ours | | replaced here by 3075 Absolute: Unveiled Dagger |
| 2366 | Shadow Bullet II | damage only in ours | | replaced here by 3077 Absolute: Shadow Bullet |
| 2370 | Obsidian Ashes V | damage only in ours | | replaced here by 4805 Prime: Obsidian Ashes IV |
| 2374 | Corrupt Ground V | damage only in ours | | replaced here by 3091 Absolute: Corrupt Ground |
| 2375 | Succession: Absolute: Shadow Bullet | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 2376 | Succession: Phantasmal Snare | damage only in ours | | replaced here by 2377 Phantasmal Snare |
| 3079 | Absolute: Air Strike | damage only in ours | | replaced here by 4812 Prime: Air Strike |
| 3080 | Absolute: Lunacy of Vedir | damage only in ours | | replaced here by 4808 Prime: Lunacy of Vedir III |
| 3081 | Absolute: Slanted Balance | damage only in ours | | replaced here by 4809 Prime: Slanted Balance |
| 3082 | Absolute: Pervasive Darkness | damage only in ours | | replaced here by 4810 Prime: Pervasive Darkness |
| 3083 | Absolute: Ravage Rake | damage only in ours | | replaced here by 4791 Prime: Ravage Rake IV |
| 3086 | Absolute: Enforcement | damage only in ours | | replaced here by 4794 Prime: Enforcement III |
| 3088 | Absolute: Kamasylvia Slash | damage only in ours | | replaced here by 4801 Prime: Kamasylvia Slash III |
| 3089 | Absolute: Wheel of Fortune | damage only in ours | | replaced here by 4798 Prime: Wheel of Fortune IV |
| 3090 | Absolute: Obsidian Ashes | damage only in ours | | replaced here by 4805 Prime: Obsidian Ashes IV |
| 3092 | Absolute: Nocturne | damage only in ours | | replaced here by 4811 Prime: Nocturne |
| 4973 | Succession: Imperious Command | damage only in ours | | replaced here by 2378 Imperious Command |
| 2390 | Vediant Training V | damage only here | | in the awakening window and costs no skill points, so taken as given to every spec; our list leaves it out |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Left out of the table: 2 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(2415)` 57.

## Succession forms

A "Succession: ..." skill that nothing starts: the skill of the same name does its damage.

| skill | name | becomes | damage | hits |
|---|---|---|---|---|
| 2377 | Phantasmal Snare | 2376 Succession: Phantasmal Snare | 1562% x1 | same, by its summon |
| 2378 | Imperious Command | 4973 Succession: Imperious Command | 515% x1, 1029% x1 | same damage |
| 3077 | Absolute: Shadow Bullet | 2375 Succession: Absolute: Shadow Bullet | 1444% x1 | same damage |

## Left out

65 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 31: replaced by a later version, or the form or a stronger version of a skill
- 17: Awakening only: asks for the awakening weapon or stands in its window
- 11: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

## Notes

- Imperious Command has no way out of its piece: it ends in the waiting pose, from which any skill can start.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 2341 | Ultimate: Stinger | 25 | 1486% x2 | same | 126, 173, 118 |
| 2346 | Flow: Termination | 0 | 5353% x2 | same, on one enemy | 176 |
| 2348 | Ultimate: Enforcement | 5 | 5353% x2 | same | 206 |
| 2358 | Shadow Bullet: Air | 5 | 636% x1 | same | 134 |
| 2377 | Phantasmal Snare | 12 | 1524% x1 | same, line by line, by its summon | 163, 41, 172 |
| 2378 | Imperious Command | 0 | 515% x1, 1029% x1 | same, line by line, over all its pieces | 58 |
| 2390 | Vediant Training V | 0 | 1245% x1, 1245% x1, 1245% x1, 1245% x1, 1245% x1, 1245% x1 | same, with a key held or pressed | 310, 279 |
| 2415 | Blooming Black Rose | 8 | 4843% x2, 6779% x2 | same | 279, 187, 187 |
| 2757 | Shadow Strike | 15 | 3023% x2 | same | 172 |
| 2758 | Wrath of Vedir | 10 | 3140% x4 | same | 246 |
| 2908 | Unveiled Fate | 10 | 1575% x2, 5116% x2 | same | 243 |
| 2909 | Obsidian Blaze | 22 | 3823% x2 | same | 251 |
| 3072 | Absolute: Kriegsmesser Training | 0 | 2055% x1, 2055% x1, 2055% x1, 2055% x1 | each tooltip line alone | 226, 200, 212 |
| 3073 | Absolute: Scarring Slash | 0 | 1691% x1 | same | 135 |
| 3074 | Absolute: Sudden Attack | 2 | 2804% x1 | same | 188 |
| 3075 | Absolute: Unveiled Dagger | 3 | 1486% x1, 1486% x1 | same | 128, 175, 120 |
| 3076 | Absolute: Hidden Strike | 4 | 2276% x1 | same | 190, 196 |
| 3077 | Absolute: Shadow Bullet | 4 | 1444% x1 | same | 180 |
| 3078 | Absolute: Darkness Burst | 0 | 2444% x1 | same | 144, 211 |
| 3084 | Absolute: Flow: Ravage Rake | 7 | 1445% x2, 1590% x2 | same | 248, 248 |
| 3087 | Absolute: Split Second | 3 | 2322% x1 | same | 160 |
| 3091 | Absolute: Corrupt Ground | 20 | 5425% x2 | same | 283 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 482 |
| 4044 | Balanced Strike | 35 | 866% x2, 810% x2 | same | 254 |
| 4045 | Slanted Slash | 14 | 2710% x2, 1176% x2 | same | 229 |
| 4791 | Prime: Ravage Rake IV | 5 | 3057% x2, 4076% x2 | same, with a key held or pressed | 210, 180, 200 |
| 4794 | Prime: Enforcement III | 5 | 5353% x2 | same | 206 |
| 4798 | Prime: Wheel of Fortune IV | 6 | 11326% x2 | same | 253 |
| 4801 | Prime: Kamasylvia Slash III | 8 | 7661% x2, 15093% x2 | same, line by line | 161, 136 |
| 4805 | Prime: Obsidian Ashes IV | 13 | 6389% x2 | same | 264, 223 |
| 4808 | Prime: Lunacy of Vedir III | 8 | 13418% x2 | same | 263, 255 |
| 4809 | Prime: Slanted Balance | 5 | 5145% x2 | same | 157 |
| 4810 | Prime: Pervasive Darkness | 5 | 8786% x1, 8786% x1 | same, with a key held or pressed | 215, 196 |
| 4811 | Prime: Nocturne | 10 | 2793% x1 | same, with a key held or pressed | 132, 92 |
| 4812 | Prime: Air Strike | 7 | 3238% x2, 4317% x2 | same | 249 |
| 4820 | Prime: Twilight Dash | 9 | 2393% x3, 2154% x3 | same, with a key held or pressed | 138 |
| 4821 | Prime: Spirit Legacy | 8 | 8988% x2 | same | 227 |
| 6128 | Elvia: Scorched Faith | 15 | 4698% x1 | same, with every max used | 196 |
| 6768 | Flow: Vedir Strike | 0 | 4317% x4 | within the tooltip's max | 206 |
| 6769 | Flow: Dark Execution | 0 | 4326% x2, 1442% x2 | same, line by line | 203, 92, 60, 203 |
