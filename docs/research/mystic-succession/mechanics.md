# Mystic Succession: mechanics and combos

Checked: 2026-12-29. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Martial Spirit Shards

| field | value |
|---|---|
| kind | `state` |
| built by, how much | each hit gives 0 to 5 fragments, and up to 8 when a Succession skill came before with no wait since, by the game's files ([`game_files_shards.py`](../../../scripts/research/game_files_shards.py)); the amounts are in [class-mechanics.md](../../../specs/class-mechanics.md#mystic-succession) |
| most, and how long | 3 shards; the counter is 10 fragments for a shard. A wait ends the row, not the shards |
| what it changes | with 3, 5406 Prime: Rage Hammer does 14 081% x2 for 6226% x2, 5404 Prime: Roaring Tiger 13 556% x2 for 6259% x2, 5408 Prime: Wave Orb 17 137% x2 for 6552% x2 and charges faster. 5465 Crouching Wolf gives Attack Speed +20% for 10 s in place of +10% |
| used up or runs out | all 3 at once by the three skills; 1 by 2671 Savage Fang with 3. Crouching Wolf with 3 becomes 2673 Flow: Prey Hunt, which takes none |
| when it does not work | fewer than 3: the plain skill |
| what the app does | counted by the fragments of each hit since 2026-12-29; a spender needs 30 and takes them. A combo starts with none |
| source of each value | tooltips of 5457, 5404, 5406, 5408, 5465; `sub resource(4,30,0)` in the ways in |

## Combos

Both are from the class sheet (S71); the name of B names a second player, Doll. Order `unverified` where the table says so.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | 3x Spender Burst | Doll / McPero | S71, [sheet](https://docs.google.com/spreadsheets/d/1HXOxSNJH93ZSEWtHV6frETGr-v9Ocu9SR3Y6Ey3zAVg/edit), tab `DPS`, row 9 | the tab has no date; read 2026-12-25 | 5.93 s | 201 644% base, 563 595% with critical hits | sure: the author wrote it in a note |
| **B** | Doll 2x clout combo | Doll | S71, [sheet](https://docs.google.com/spreadsheets/d/1HXOxSNJH93ZSEWtHV6frETGr-v9Ocu9SR3Y6Ey3zAVg/edit), tab `DPS`, row 10 | the tab has no date; read 2026-12-25 | 8.90 s | 293 134% base, 818 054% with critical hits | sure: the author wrote it in a note |

**A**: 3064 Absolute: Elbow Edge, 5408 Prime: Wave Orb, 2787 Hurricane Kick, 5384 Prime: Tornado Kick III, 5404 Prime: Roaring Tiger, 5398 Prime: Fist Fury IV, 5402 Prime: Thunder Pound IV, 3063 Absolute: Death Clout, 5406 Prime: Rage Hammer.

**B**: 3064 Absolute: Elbow Edge, 5408 Prime: Wave Orb, 2787 Hurricane Kick, 3063 Absolute: Death Clout, 5404 Prime: Roaring Tiger, 5398 Prime: Fist Fury IV, 5402 Prime: Thunder Pound IV, 3063 Absolute: Death Clout, 5406 Prime: Rage Hammer, 5403 Prime: Somersault, 5384 Prime: Tornado Kick III, 5394 Prime: Hidden Claw IV, 5404 Prime: Roaring Tiger.

**Ours**, the best of the generator at 6 s, "Most damage", default Parameters: 5403 Prime: Somersault, 5394 Prime: Hidden Claw IV, 5404 Prime: Roaring Tiger, 2787 Hurricane Kick, 3063 Absolute: Death Clout, 3068 Absolute: Twisted Collision, 5407 Prime: Sea Burial, 5398 Prime: Fist Fury IV, 5408 Prime: Wave Orb, 5390 Prime: Soul Basher III. 6.28 s, 430 842% damage, 68 626 %/s (the same steps scored again on 2026-12-27) (the same steps scored again on 2026-12-27) (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| Since 2026-12-28, with the shards: A does 434 956% (sheet 563 595%), and its last skill starts at 5.91 s (sheet: 5.93 s in all) | `mechanic` | `computed` with the app's method, critical hits and buffs included. The sheet has all three spenders strong. By our rule 5408 has no shards at the start, and 5404 has two after 2787 and 5384: with 3063 and 3064 as fillers, or a start with all three, they would be (question 48) |
| A, 2787 Hurricane Kick: cannot follow Prime: Wave Orb (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 3064 Absolute: Elbow Edge, row "Elbow Edge": sheet 4 332%, ours 5 082% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 5408 Prime: Wave Orb, row "Wave Orb Cancel": sheet 34 274%, ours 34 274% | none any more | put right since the page was written (#118 to #128) |
| 5398 Prime: Fist Fury IV, row "Fist Fury Last 2 hits": sheet 15 384%, ours 26 922% | `our data` | the sheet counts 4 hits of 3846% (at most 5); the app has fewer hits |
| 5402 Prime: Thunder Pound IV, row "Thunderpound Short": sheet 14 434%, ours 18 558% | `cut short` | the sheet counts 7 of 7 hits of 2062%: its row leaves the skill early |
| 3063 Absolute: Death Clout, row "Death Clout Flow Full": sheet 39 744%, ours 13 248% | `our data` | the sheet counts 3 times the tooltip; the app has fewer hits |
| A, time of a step: 0 of 9 within 10%; most apart: Rage Hammer Cancel (sheet 0.65 s, ours 2.85 s), Wave Orb Cancel (sheet 0.48 s, ours 1.64 s), Thunderpound Short (sheet 0.70 s, ours 1.35 s), Death Clout Flow Full (sheet 1.10 s, ours 0.60 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 6 of the 9. All are in the table of times of the overview |
| 5394 Prime: Hidden Claw IV, row "Hidden Claw Short": sheet 14 640%, ours 21 960% | `cut short` | the sheet counts 4 hits of 3660% (at most 4): its row leaves the skill early |
| B, time of a step: 0 of 13 within 10%; most apart: Roaring Tiger Cancel (sheet 0.35 s, ours 4.02 s), Wave Orb Cancel (sheet 0.48 s, ours 1.66 s), Thunderpound Short (sheet 0.70 s, ours 1.37 s), Death Clout Flow Full (sheet 1.10 s, ours 0.60 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 8 of the 13. All are in the table of times of the overview |
| 3064 Absolute: Elbow Edge: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 5 s, 1 694% a use), and our three combos leave it out: the search ranks others higher |
| 5402 Prime: Thunder Pound IV: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 5 s, 18 558% a use), and our three combos leave it out: the search ranks others higher |
| 5384 Prime: Tornado Kick III: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 5 s, 14 578% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3261 Absolute: Binding Knee Strike | 3 301 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |
| 3054 Absolute: Fist of True Strength | 3 604 | 1 802 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5406 Prime: Rage Hammer | 40 614 | 12 452 | `mechanic`: the larger lines need 3 shards, and then the smaller ones do not come |
| 5404 Prime: Roaring Tiger | 39 630 | 12 518 | `mechanic`: the larger lines need 3 shards, and then the smaller ones do not come |
| 5390 Prime: Soul Basher III | 23 532 | 20 260 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5387 Prime: Sweeping Kick III | 14 640 | 7 320 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3055 Absolute: Triple Flying Kick | 3 368 | 1 774 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5408 Prime: Wave Orb | 47 378 | 34 274 | `mechanic`: the larger lines need 3 shards, and then the smaller ones do not come |
| 2732 Wolf's Frenzy | 1 653 | 8 265 | right: 5 hits on one enemy (the owner, 2026-12-28); the tooltip gives one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The app counted 5408 with 3 shards always, and 5404 and 5406 never, until 2026-12-28 | computed | 34 274, 12 518 and 12 452%, `combo_compare.mjs list`, 2026-12-27 |
| The three strong skills ask for 30 pieces and take all of them | files | `sub resource(4,30,0)` on 5406, 5404 and 5408 |
| 5406 14 081% x2 for 6226% x2; 5404 13 556% x2 for 6259% x2; 5408 17 137% x2 for 6552% x2 | tooltips | 2.26, 2.17 and 2.62 times the plain skill (computed) |
| From nothing, three skills in a row give 3 shards; right after a spender, two are enough, because hits that follow without a break give one more | player | S219, 2026-05-14. This answers questions 19 and 21, if the owner agrees |
| Every spender of a loop is used with 3 shards; Roaring Tiger comes every second time, Wave Orb and Rage Hammer take turns in between | player | S219, 2026-05-14; S220, 2025-09-16 and S221, 2025-05-08 build the same way |
| 5404 Roaring Tiger is the best for its time, 5408 Wave Orb hits hardest, 5406 Rage Hammer has the largest area | player | S219, 2026-05-14; the order of the damage agrees with the tooltips |
| The small combos that fill the shards: the somersault kick held into Hidden Claw; Hurricane Kick and what follows it; Thunder Pound and its three held attacks; Soul Basher | player | S219, S220. S220: Hurricane Kick alone fills two |
| Crouching Wolf with 3 shards gives Attack Speed +20%, once a loop. In S219 Roaring Tiger comes straight after it at full strength | player | S219; by the files Crouching Wolf takes 1 shard and Roaring Tiger asks for 3, so the two do not fit: see question 48 |
| A dodge, or a skill that gives no shard, breaks the row: Sea Burial (W+RMB) gives none | player | S219, S220 |

**C**, Borsty, S211, in keys: W+RMB, S+Q (held for 3 skills), Space, Shift+Q, RMB, LMB (held for 3), LMB+RMB, F (held for 2), S+F, S+C.

**D**, Pansy, S219, 2026-05-14, a loop in keys: S+Q (somersault kick), S+LMB (Hidden Claw), Space (Crouching Wolf), LMB+RMB (5404 Roaring Tiger); RMB (Hurricane Kick), F (Tornado Kick), S+C (5408 Wave Orb); Shift+RMB (Thunder Pound), LMB held (its three attacks), LMB+RMB (5404); F, F, S+RMB, Shift+Q (5406 Rage Hammer); and again. At the very start W+RMB (Sea Burial) to close in.

**E**, Rishn4, S220, 2025-09-16, in keys: Shift+RMB, S+Q held, Space, Shift+Q; Shift+RMB, RMB, LMB+RMB, W+RMB; Shift+RMB, LMB held, LMB+RMB.

The combos of this page scored again with the app of 2026-12-27: A 8.76 s, 44 248 %/s; B 13.02 s, 42 384 %/s; Ours 6.28 s, 68 626 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing. The pieces of each skill are read since 2026-12-29, and Crouching Wolf leaves enough for the next spender (question 48).

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| With full shards 5404 Roaring Tiger 13 556% x2, 5408 Wave Orb 17 137% x2, 5406 Rage Hammer 14 081% x2 | tooltip; sheet; official | S71, by Doll and McPero; the same lines in S231 (2025-04-03, lower then) |
| 5408 has the effect also when it is charged by holding, without shards. So it always counts in full | official | S231, 2025-04-03 |
| Soul Basher and Tornado Kick together fill 3 shards for Roaring Tiger | player | S232 |
| Raging Wolf gives 3 shards at once, every minute | official | S231 |
| Hidden Claw cannot be used on cooldown any more, and Thunder Pound has 5 s for 3 s | official | S231, 2026-05-21 |
| Nothing on whether Roaring Tiger right after Crouching Wolf is strong: one of Class Hub's orders has them so | nothing found | S71, S232, S253 |

**D**, Doll, S71, by name: Elbow Edge, Wave Orb (cut), Hurricane Kick, Death Clout, Roaring Tiger (cut), Fist Fury (last 2 hits), Thunder Pound (short), Death Clout, Rage Hammer (cut), Somersault, Tornado Kick, Hidden Claw (short), Roaring Tiger (cut).

**In the app**: right since 2026-12-29. The loop of Pansy has its four strong spenders when Hidden Claw lands all its hits before the first. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): 2712 gives the monster DP -8 of 3068, and 2673 Flow: Prey Hunt Attack Speed +20% for 20 s. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

**Fragments of each hit, 2026-12-29** (`computed`). The game's files (client 3561) have two amounts for a hit: one it always gives, and one more while a counter named `PowerUPskill` is at 2 or above. Each Succession skill adds 1 to it as it begins; waiting, running and the end of a dodge set it to 0. This is the "comboing more than a certain number of times" of the tooltips: from the second skill on. It agrees with the players: Hurricane Kick alone fills two shards in a row (4 x 6 = 24, S220), and two skills fill all three after a spender but not from nothing (S219). Soul Basher and Tornado Kick, played in full, give 27 + 12 in a row (S232: together they fill three).

| combo | before | with the fragments |
|---|---|---|
| best of the generator at 10 s | 89 192 %/s | 86 586 %/s: 5403, 5384, 5394, 5404, 2787, 3063, 2689, 2690, 3258, 5408, 5390, 5384, 5404, 3068, 5407, 5390 |
| the same steps as the best before | 89 192 %/s | 85 896 %/s |
| A | | 8.76 s, 53 199 %/s |
| B | | 12.95 s, 51 930 %/s |

Why less: a skill left early gave a whole shard before. Soul Basher left after 2 hits gives 7 fragments now. In A and B the first Wave Orb is weak, because a single combo starts with no shards; every other spender is strong.

## Open questions

- How much more 2671 Savage Fang does with 3 shards (question 45).

For the game (a test by the owner, on one scarecrow with every hit landing, from no shards and after standing still; look at the shards shown):

| what | keys | by the files | why |
|---|---|---|---|
| what a skill gives alone | RMB: 2787 Hurricane Kick | 12 fragments: 1 shard | the amounts are read, not seen |
| what it gives in a row | S + Q (5403 Somersault), RMB | 6 + 24 = 30: 3 shards. If the two amounts do not add up it is 18: 1 shard | whether the row comes on top |
| a wait keeps the shards | RMB, stand still for 3 s, S + Q, then F at once (5384 Tornado Kick) | 12, still there after the wait; + 6 = 18; + 12 in a row = 30: 3 shards | the app keeps fragments over a wait |
| 5408 Wave Orb charged by holding | RMB, stand still, hold S + C to the full charge | strong, and the shard is gone | the app takes what there is |
| 3055 Triple Flying Kick in a row | S + Q, then at once A + LMB; from no shards again with D + LMB | 6 + 2 = 8: no shard to the left; 6 + 4 = 10: 1 shard to the right | which one our data has |
