# Archer Ascension from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`archer-ascension.json`](archer-ascension.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 64 |
| with damage | 50 |
| hits explained | 50 |
| hits not explained | 0 |
| with ways into other skills | 49 |
| starts | 112 |
| pairs "start of A into B" with a way in | 3468 |
| of them only with a condition that could not be judged | 41 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 190 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../archer-ascension/skill-tooltips.json) (S04, 2026-12-22) | 87 of 87 |
| cooldowns | 87 of 87 |
| tooltip lines | 604 the same; 0 only in the game, 0 only in ours |
| key lines | 206 the same; 0 only in the game, 0 only in ours |
| skills with damage | 43 in both; 1 only here, 16 only in ours |
| hits against the tooltip | 27 same; 7 same, with every max used; 7 same, with a key held or pressed; 2 same, line by line, over all its pieces; 2 within the tooltip's max; 1 each tooltip line alone, over all its pieces; 1 same, line by line, over all its versions; 1 same, line by line, on one enemy; 1 same, line by line; 1 within the tooltip's max, by its summon |
| the time rule against the lengths stored in the class's file | 4178 of 4182 directly, 4 more when counted in steps of 1/100 s; 58 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 4 of 80501: word 75 4 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 3337 | Spirit Arrow X | damage only in ours | | replaced here by 3338 Absolute: Spirit Arrow |
| 3341 | Meteor Dive III | damage only in ours | | replaced here by 3342 Absolute: Meteor Dive |
| 3345 | Earth Kick III | damage only in ours | | replaced here by 3346 Absolute: Earth Kick |
| 3352 | Gaping Darkness IV | damage only in ours | | replaced here by 3353 Absolute: Gaping Darkness |
| 3355 | Flow: Shadow Hack II | damage only in ours | | no way in the class's file starts it; 2 attacks of other skills' pieces have its number |
| 3362 | Arrow Explosion VI | damage only in ours | | replaced here by 3363 Absolute: Arrow Explosion |
| 3371 | Earth Shatter V | damage only in ours | | replaced here by 3372 Absolute: Earth Shatter |
| 3375 | Flow: Volant Kick III | damage only in ours | | no way in the class's file starts it; 24 attacks of other skills' pieces have its number |
| 3408 | Flow: Ascending Spirit IV | damage only in ours | | no way in the class's file starts it; 10 attacks of other skills' pieces have its number |
| 3412 | Vine Cutter III | damage only in ours | | replaced here by 3413 Absolute: Vine Cutter |
| 3421 | Bolt of Radiance V | damage only in ours | | replaced here by 3422 Absolute: Bolt of Radiance |
| 3425 | Winged Strike III | damage only in ours | | replaced here by 3426 Absolute: Winged Strike |
| 3436 | Wrath of Nature V | damage only in ours | | replaced here by 3437 Absolute: Wrath of Nature |
| 3439 | Flow: Verdure Clout II | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 3446 | Covering Fire V | damage only in ours | | replaced here by 3457 Absolute: Covering Fire |
| 3452 | Storm of Light V | damage only in ours | | replaced here by 3453 Absolute: Storm of Light |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |

Conditions that could not be judged, by the pairs that need them: `not learned(3404)` 41.

## Left out

35 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 18: replaced by a later version, or the form or a stronger version of a skill
- 11: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3949 Black Spirit: Luthraghon's Call I, 3950 Black Spirit: Luthraghon's Call II, 3951 Black Spirit: Luthraghon's Call III, 3952 Black Spirit: Luthraghon's Call IV, 3953 Black Spirit: Radiant Explosion I, 3954 Black Spirit: Radiant Explosion II, 3955 Black Spirit: Radiant Explosion III, 3956 Black Spirit: Radiant Explosion IV, 3957 Black Spirit: Earth Shatter I, 3958 Black Spirit: Earth Shatter II, 3959 Black Spirit: Earth Shatter III, 3960 Black Spirit: Earth Shatter IV, 3961 Black Spirit: Earth Shatter V, 3962 Black Spirit: Absolute: Earth Shatter, 3985 Black Spirit: Full Bloom, 3986 Black Spirit: Righteous Smite, 3987 Black Spirit: Ultimate: Zephyr Leap.

## Notes

- Absolute: Covering Fire has 10 attacks for the tooltip's 2 hits. The count for one enemy leaves out the attacks marked `extra` (effects.md, "How many attacks reach one enemy"). Not tried in the game.
- Breath of the Spirit repeats until a direction key is pressed or the weapon changes; no way straight into another skill is found.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 3338 | Absolute: Spirit Arrow | 0 | 1396% x1, 1396% x2, 1396% x1, 1396% x1, 1396% x2, 1396% x1, 1396% x1, 1396% x1, 1396% x2, 1396% x1 | each tooltip line alone, over all its pieces | 410 |
| 3342 | Absolute: Meteor Dive | 5 | 2296% x1 | same, with every max used | 286, 286, 300 |
| 3346 | Absolute: Earth Kick | 3 | 1659% x2 | same | 124, 118, 118 |
| 3353 | Absolute: Gaping Darkness | 5 | 4723% x2 | same | 248, 243 |
| 3356 | Absolute: Shadow Hack | 5 | 5228% x2 | same | 354 |
| 3363 | Absolute: Arrow Explosion | 11 | 9943% x2 | same | 203 |
| 3366 | Ensnare III | 6 | 712% x2, 1069% x2 | same | 350 |
| 3372 | Absolute: Earth Shatter | 5 | 6829% x3 | same | 400, 390 |
| 3376 | Absolute: Volant Kick | 3 | 1485% x2 | same | 286 |
| 3380 | Absolute: Purging Shot | 3 | 2475% x2 | same | 396, 390 |
| 3404 | Double Tap | 10 | 2345% x2, 7815% x2 | same | 495 |
| 3409 | Absolute: Ascending Spirit | 6 | 2113% x1 | same, with every max used | 384 |
| 3413 | Absolute: Vine Cutter | 6 | 1133% x2 | same | 254 |
| 3422 | Absolute: Bolt of Radiance | 13 | 9936% x2 | same | 168 |
| 3426 | Absolute: Winged Strike | 5 | 2763% x2, 2763% x2 | same, with a key held or pressed | 240, 238, 63, 71, 66 |
| 3427 | Breath of the Spirit | 3 | 600% x2, 400% x2, 1000% x2 | same, line by line, over all its versions | 289 |
| 3437 | Absolute: Wrath of Nature | 8 | 2659% x2, 5317% x2 | same, line by line, over all its pieces | 455 |
| 3440 | Absolute: Verdure Clout | 5 | 2575% x2, 5149% x2 | same, with a key held or pressed | 276 |
| 3441 | Zephyr Leap | 6 | 112% x2 | same | 236 |
| 3453 | Absolute: Storm of Light | 60 | 3878% x2 | same, line by line, over all its pieces | 284 |
| 3457 | Absolute: Covering Fire | 5 | 7032% x2 | same, line by line, on one enemy | 231, 183 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 438 |
| 3914 | Greatbow Training X | 0 | 884% x1, 884% x1, 1149% x1, 884% x2, 1149% x1, 884% x1 | same, with a key held or pressed | 112, 142, 172, 112, 140, 127, 108, 64, 108, 64 |
| 3919 | Spear of Sylvia IV | 6 | 10568% x2 | same | 156, 117, 99 |
| 3922 | Flow: Echoes of the Call | 0 | 7438% x8 | within the tooltip's max | 236 |
| 3923 | Righteous Fire | 0 | 743% x1 | same | 52, 381, 207, 52, 196, 329, 202, 365, 111, 119, 502, 138, 72, 141, 205, 42, 427, 104, 104, 62, 44, 108, 113, 226, 328, 106, 119 |
| 3926 | Uproot III | 7 | 7134% x2, 4077% x2 | same, with a key held or pressed | 380 |
| 3927 | Flow: Light's Trail | 8 | 10513% x2 | same | 366 |
| 3928 | Low Sweep | 3 | 4077% x2 | same | 346 |
| 3932 | Luthraghon's Call IV | 7 | 6053% x2, 7438% x2 | within the tooltip's max | 199, 162, 131, 104 |
| 3933 | Ultimate: Zephyr Leap | 6 | 3591% x2 | same | 407, 287 |
| 3937 | Radiant Explosion IV | 6 | 10513% x2 | same | 146, 161 |
| 3938 | Shadebound Beam | 90 | 2911% x2 | same, with a key held or pressed | 115 |
| 3941 | Piercing Light III | 15 | 7972% x2, 11304% x2 | same, line by line | 142 |
| 3942 | Light's Path | 0 | 1591.2% x1 | same | 124, 99, 99, 136 |
| 3943 | Tactical Strike | 9 | 2214% x2 | same | 122, 112, 113 |
| 3946 | Full Bloom III | 7 | 6802% x2, 1545% x1 | same, with every max used | 169 |
| 3947 | Glissade | 6 | 4287% x2, 4287% x1 | same, with every max used | 134 |
| 3948 | Righteous Smite | 20 | 16024% x2 | same | 486, 460 |
| 3969 | Radiant Storm | 14 | 4773% x1 | same, with a key held or pressed | 359 |
| 3970 | Deadly Explosion | 19 | 2233% x1 | same, with every max used | 332 |
| 3981 | Ultimate: Verdure Clout | 13 | 2689% x2, 4034% x2 | same | 193 |
| 3982 | Radiant Ensnare | 12 | 1352% x2, 2072% x2 | same | 201 |
| 4050 | Nature Shattering Arrow | 20 | 3689% x1, 3597% x2 | same, with every max used | 411 |
| 4051 | Earth's Judgment | 12 | 3141% x2 | same | 347 |
| 4851 | Sunfall | 10 | 3205% x6 | within the tooltip's max, by its summon | 352, 390 |
| 6129 | Elvia: Resenting Arrow | 15 | 1498% x2, 1498% x2, 5992% x2 | same, with a key held or pressed | 26 |
| 6466 | Mountain Breeze | 8 | 4597% x2 | same | 177 |
| 6762 | Marked Bloom | 6 | 10591% x2 | same | 136 |
| 6763 | Flow: Grand Bloom | 0 | 1545% x1, 3813% x2 | same, with every max used | 169, 146 |
