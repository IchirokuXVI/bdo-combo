# Striker Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Martial Spirit Shards

| field | value |
|---|---|
| kind | `state` |
| built by, how much | each hit gives 1 to 4 fragments, by the game's files ([`game_files_shards.py`](../../../scripts/research/game_files_shards.py)); the amounts are in [class-mechanics.md](../../../specs/class-mechanics.md) |
| most, and how long | 3 shards; the counter is 10 for a shard |
| what it changes | with 2 or more: 2643 Fallout, 2582 Rampaging Predator, 2573 Skull Crusher do more (by 24%, 30% and 20% in the order 2573, 2582, 2643: measured, below). With 3: 3048 Roaring Tiger, 2490 Savage Fang, 3047 Sweeping Kick, 3037 Taebaek Kick do more, and 2481 Crouching Wolf gives Attack Speed +20% for 20 s. Each of these also gives Critical Hit Rate +30% for 10 s (2546) |
| used up or runs out | 1 for each use, 3 by Prey Hunt. 3045 Rock Smash takes none, though its tooltip says 1 (tested by the owner in Succession, 2026-12-29) |
| when it does not work | too few shards |
| what the app does | counts them since 2026-12-29, on the own hits only: the Echo Spirit Effect gains nothing (measured by the owner) |
| source of each value | tooltips of 2424, 2546, 2573, 2582, 2643, 2481; `sub resource(4,20,0)` and `(4,30,0)` in the ways in; the +30% from S124 |

### Prey Hunt

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 2482, with 3 shards |
| most, and how long | 30 s |
| what it changes | 3040 Wolf's Fang 5381% x2 for 3690% x2, 4042 Wolf's Explosive Fangs 4214% for 3571% a hit, 3039 Rage Hammer 3672% for 3060%, 5372 Heart and Soul is charged at once (6528% x3) |
| used up or runs out | runs out |
| when it does not work | fewer than 3 shards |
| what the app does | a state of 30 s since 2026-12-28, which 2482 gives: 3040, 4042, 3039 and 5372 have their stronger version with it. A combo starts without it |
| source of each value | tooltips of 2482, 3039, 3040, 4042, 5372; buff 9648 in group 557 |

### Echo Spirit

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 2648 (12 s) calls it |
| most, and how long | `unverified` |
| what it changes | more hits on skills with an Echo Spirit Effect: 2582 1226% x5, 2573 1132% x3, 6458 943% x2 |
| used up or runs out | - |
| when it does not work | no spirit called |
| what the app does | its extra hits are counted always, as how long it stays is not known (question 34) |
| source of each value | tooltip of 2648 |

## Combos

The class sheet has only Succession. Both are from video descriptions.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | 𝐁𝐃𝐎 𝐂𝐨𝐧𝐬𝐨𝐥𝐞 𝐀𝐰𝐚𝐤𝐞𝐧𝐢𝐧𝐠 𝐒𝐭𝐫𝐢𝐤𝐞𝐫 𝐏𝐕𝐄 𝐜𝐨𝐦𝐛𝐨 𝐠𝐮𝐢𝐝𝐞 𝐮𝐩𝐝𝐚𝐭𝐞𝐝 𝐉𝐮𝐥𝐲 𝟐𝟎𝟐𝟔 | divayn972 | S124, [video](https://www.youtube.com/watch?v=kPVYfvlQnHU), description | 2026-07-27 | not given | not given | sure: written by the player |
| **B** | BDO Striker Awakening PvE COMBO & ADDONS | Borsty | S125, [video](https://www.youtube.com/watch?v=DlEyvJNzP68), description | 2025-09-27 | not given | not given | sure: written by the player |

**A**: 2565 Ultimate Crush IV, 6458 Autumn Blaze, 3040 Absolute: Wolf's Fang, 4042 Wolf's Explosive Fangs, 5372 Heart and Soul, 2582 Rampaging Predator III, 2650 Flow: Bite Off, 2569 Infernal Destruction IV, 2649 Savage Somersault, 2643 Fallout, 2560 Endless Fight, 2579 Endless Explosion III, 2481 Crouching Wolf.
The player wrote the names. The first of three combos, for consoles. Battle Cry (hold) comes after Savage Somersault and has no number here.

**B**: 2565 Ultimate Crush IV, 6458 Autumn Blaze, 2481 Crouching Wolf, 2649 Savage Somersault, 2573 Skull Crusher IV, 2569 Infernal Destruction IV, 3040 Absolute: Wolf's Fang, 4042 Wolf's Explosive Fangs, 5372 Heart and Soul, 2582 Rampaging Predator III, 2650 Flow: Bite Off, 2648 Echo Spirit, 2579 Endless Explosion III, 2643 Fallout.
The player wrote the names.

**Ours**, the best of the generator at 16 s, "Most damage", default Parameters: 3041 Absolute: Somersault, 2569 Infernal Destruction IV, 3037 Absolute: Taebaek Kick, 2573 Skull Crusher IV, 3030 Absolute: Heavy Fist, 2576 Spiral Cannon III, 2644 Flow: Crosswind, 2649 Savage Somersault, 2579 Endless Explosion III, 2582 Rampaging Predator III, 2650 Flow: Bite Off, 2579 Endless Explosion III, 2565 Ultimate Crush IV, 2643 Fallout, 2560 Endless Fight, 2579 Endless Explosion III, 3041 Absolute: Somersault, 2569 Infernal Destruction IV, 3037 Absolute: Taebaek Kick, 2573 Skull Crusher IV, 3051 Absolute: Crimson Fang, 5372 Heart and Soul, 6458 Autumn Blaze, 2576 Spiral Cannon III, 2644 Flow: Crosswind, 2649 Savage Somersault, 2582 Rampaging Predator III, 2579 Endless Explosion III, 2645 Ferocious Assault. 15.52 s, 1 505 379% damage, 97 025 %/s (made again on 2026-12-28, without Elvia skills, decision 0083).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 6458 Autumn Blaze: cannot follow Ultimate Crush IV (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| A, 3040 Absolute: Wolf's Fang: cannot follow Autumn Blaze (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| A, 2481 Crouching Wolf: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| B, 3040 Absolute: Wolf's Fang: cannot follow Infernal Destruction IV (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 3040 Absolute: Wolf's Fang: in both combos, in none of our three | `mechanic` | its larger attack is for Prey Hunt, which we do not count |
| 4042 Wolf's Explosive Fangs: in both combos, in none of our three | `mechanic` | it does more in Prey Hunt, which we do not count |
| 3037 Absolute: Taebaek Kick: we repeat it, no player does | `our search` | cooldown 3 s, 6 188% a use: it is ready again within the combo, and the search takes it |
| 3041 Absolute: Somersault: we repeat it, no player does | `our search` | cooldown 8 s, 4 096% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3035 Absolute: Ankle Hook | 8 884 | 5 266 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3049 Absolute: Fist Fury | 7 440 | 4 960 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5372 Heart and Soul | 33 296 | 19 584 | `charge`: the tooltip lists the damage before and after a full charge; one use has one of them |
| 3030 Absolute: Heavy Fist | 6 680 | 1 670 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3042 Absolute: Massive Suppression | 4 215 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |
| 3039 Absolute: Rage Hammer | 13 464 | 6 120 | `mechanic`: one line is for Prey Hunt |
| 2576 Spiral Cannon III | 15 946 | 10 146 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 3047 Absolute: Sweeping Kick | 6 396 | 3 198 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3037 Absolute: Taebaek Kick | 12 376 | 6 188 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3032 Absolute: Triple Flying Kick | 3 655 | 1 783 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 4042 Wolf's Explosive Fangs | 31 140 | 14 284 | `mechanic`: two lines are for Prey Hunt |
| 3040 Absolute: Wolf's Fang | 21 832 | 11 070 | `mechanic`: one line is for Prey Hunt |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The skills that ask for 2 shards ask for 20 pieces, those that ask for 3 for 30 | files | `sub resource(4,20,0)` for 2643, 2582, 2573; `(4,30,0)` for 2481, 2482, 2490, 3037, 3047, 3048 |
| A shard adds about 20% to Skull Crusher, Rampaging Predator and Fallout, and Critical Hit Rate +30% for 10 s | player | S203, 2025-06-09. The page has another player's +30%; neither says how it was measured, so neither is used |
| How much a shard adds is in no file: the versions with a shard use another line, whose damage the client does not hold | files | no table of the damage of a line |
| The three skills that spend are used in every pass, and players say that the shards are there each time | player | S203, 2025-06-09 |
| The shards go first to Skull Crusher, then to Rampaging Predator, then to Fallout | player | S223, 2026-10-11 |
| Echo Spirit is mostly used to get behind the enemy, not in each pass | player | S223, 2026-10-11; combo C has it in each pass |
| Prey Hunt is buff 9648 (group 557), 30 s, and changes 4042, 5372, 3040 and 3039 | files | ways in |

**C**, Borsty, S125, 2025-09-27, by name: Ultimate Crush, Autumn Blaze, 2481 Crouching Wolf, Savage Somersault, 2573 Skull Crusher, Infernal Destruction, 3040 Absolute: Wolf's Fang, 4042 Wolf's Explosive Fangs, 5372 Heart and Soul, 2582 Rampaging Predator, Flow: Bite Off, 2648 Echo Spirit, Endless Explosion, 2643 Fallout.

**E**, divayn972, S203, 2025-06-09, by name: Gardbrace Training for AP, Ultimate Crush, Autumn Blaze, 3040 Wolf's Fang, 4042 Wolf's Explosive Fangs, 5372 Heart and Soul, 2582 Rampaging Predator, Flow: Bite Off, 2573 Skull Crusher, Savage Somersault, Infernal Destruction, Battle Cry, 2643 Fallout, Endless Explosion.

The combos of this page scored again with the app of 2026-12-27: A 16.07 s, 37 056 %/s (2 breaks); B 16.65 s, 44 836 %/s (2 breaks); Ours, made again on 2026-12-28, 15.31 s, 92 638 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: how long Echo Spirit stays (question 34). 2481 has no time in our data.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| A shard is taken by 2573 Skull Crusher, 2582 Rampaging Predator and 2643 Fallout, each only when 2 are held. In that order of worth | tooltip; player | S235, 2026-09-19; S223, 2026-10-11 |
| The amount is in no source: not in the tooltips, the official notes, the sheet, Frame Atlas or any guide read. The bonus was moved to these skills on 2025-04-24 | nothing found | S231, S71, S28, S235, S236, S253, S270 |
| Prey Hunt needs 3 shards: attack speed +20%, 20 s by S235 and 30 s by our data. In a loop it is kept up always | player | S235 |
| Under Prey Hunt the strongest are Wolf's Fang, Wolf's Explosive Fangs and Heart and Soul | player | S235 |
| 2560 Endless Fight takes no shard since 2026-07-16; it comes only out of Fallout or a quick slot. Fallout, Endless Fight, Autumn Blaze is a fixed chain | official; sheet | S231; S71 |
| 2576 Spiral Cannon has a second attack: 15 946% where the app has 10 146%; 4042 with its last blow 31 140%, app 14 284% | files; sheet | [class-data-figures.md](../class-data-figures.md) |

**D**, YuskeCodex, S236, 2026-12-20, keys: S + LMB, Shift + LMB, Shift + F, S + F, F, S + RMB, W + F, F, Shift + RMB, SPACE, S + LMB + RMB, LMB, S + F.

**In the app**: the shard and Prey Hunt versions count since 2026-12-28, and 2579 can be used on cooldown for 60%. 2481 has no start in our data, so the generator has no Crouching Wolf that becomes 2482 by itself. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): 2573, 2582 and 2643 set off Bloody Fang (Critical Hit Rate +30% for 10 s), 2482 gives Attack Speed +20% for 20 s, and 2514 and 2553 the monster DP of their base skills. Combo A does 40 340 %/s, against 39 317 before, and B 48 741, against 47 862. Best of the generator at 10 s: 112 495 %/s, against 94 438 before. The shards are counted since the same day, by the fragments of each hit ([class-mechanics.md](../../../specs/class-mechanics.md)): the best is then 105 776, and A, B, C and E stay as they were with the first count, when E went from 41 814 to 40 848. [How it was found](../game-files/uncounted-buffs.md).

How much a shard adds is measured (below).

## Measured by the owner

2026-12-28, client 3561, Marni's Combat Analyzer on a scarecrow, all critical; F not held where it does not say so.
Client 3569 raised these percents (2579: 3199% to 3349%); what a shard multiplies and the number of hits are taken as the same.

| what | too few shards | with shards | so |
|---|---|---|---|
| 2573 Skull Crusher, its 2 hits (5524%) | 808.7 | 1002.8 | x1.24: 6850% each |
| the same on another character, F held | 805.3 | 998.7 | x1.24 |
| its extra attack, F held, 2 hits (7164%) | 1044.5 | 1295.1 | x1.24: 8883% each |
| 2582 Rampaging Predator, 2 hits (6712%) | 978.6 | 1272.2 | x1.30: 8726% each |
| 2643 Fallout, 2 hits (6624%) | 965.7 | 1158.9 | x1.20: 7949% each |
| the Echo Spirit Effect of Skull Crusher (1132%) | 165.7, 1 hit | 165.7, 1 hit | no gain |

2579 Endless Explosion: 4 attacks of 2 hits, all of 3199% (468.3 critical, 191.9 normal); used again on cooldown, 60% of it (280.9 critical).

The hits of 30.0 that Rampaging Predator leaves every 3 s are its bleeding, not a use on cooldown. The tooltip gives the Echo Spirit Effect 3 hits.

4043 Explosive Jolt: 3 equal hits of 2606%, its tooltip is wrong ([corrections.md](../game-files/corrections.md)).

## Open questions

- How long Echo Spirit stays.

For the game (a test by the owner):

- Striker Awakening: how long does Echo Spirit stay?
