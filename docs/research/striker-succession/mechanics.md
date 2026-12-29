# Striker Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Martial Spirit Shards

| field | value |
|---|---|
| kind | `state` |
| built by, how much | each hit gives 1 to 6 fragments, by the game's files ([`game_files_shards.py`](../../../scripts/research/game_files_shards.py)); the amounts are in [class-mechanics.md](../../../specs/class-mechanics.md) |
| most, and how long | 3 shards; the counter is 10 for a shard |
| what it changes | with 3, 5357 Prime: Roaring Tiger does 1.211 times as much, all 3 hits (measured, below) and 2481 Crouching Wolf turns into Prey Hunt |
| used up or runs out | 1 by Roaring Tiger, Savage Fang, Sweeping Kick and the charged Taebaek Kick; 3 by Prey Hunt |
| when it does not work | fewer than 3 |
| what the app does | counts them since 2026-12-29 |
| source of each value | tooltips of 2424, 5357, 2482; `sub resource(4,30,0)` in the ways in |

### Prey Hunt

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 2482, with 3 shards |
| most, and how long | 30 s |
| what it changes | 5358 Prime: Wolf's Fang and 5372 Heart and Soul are charged at once (5898% for 4213% a hit; 6528% x3), 4042 Wolf's Explosive Fangs 4214% for 3571% a hit; Critical Hit Rate +30% for 10 s on use (2546) |
| used up or runs out | runs out |
| when it does not work | fewer than 3 shards |
| what the app does | 4042 is counted with it since 2026-12-28, and so are 5358 and 5372. It is up at the start; 2482 gives it again |
| source of each value | tooltips of 2482, 2546, 5358, 5372, 4042; buff 9648 |

### Prime: Discharge Energy

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | after 11 skills, such as Prime: Hidden Claw and Prime: Roaring Tiger |
| most, and how long | at once |
| what it changes | 1 to 3 more attacks, and Wolf's Fang can start at once after it |
| used up or runs out | - |
| when it does not work | the skill before it is on cooldown |
| what the app does | counts all of them since 2026-12-29. Six skills had them in their own tooltip; five go on into them by themselves ([below](#the-attacks-of-discharge-energy)) |
| source of each value | tooltip of 5330 |

## Combos

Both combos are from the class sheet (S71), whose names give the players.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Eskmag Combo | Eskmag | S71, [sheet](https://docs.google.com/spreadsheets/d/1ESqTiIHmLivIe_fmHqfrqNPtzmuMe-GdH2_gaddD1w4/edit), tab `DPS`, row 9 | the tab has no date; read 2026-12-25 | 8.63 s | 255 184% base, 713 240% with critical hits | `unverified`: read from the formula |
| **B** | Sim Combo | Sim | S71, [sheet](https://docs.google.com/spreadsheets/d/1ESqTiIHmLivIe_fmHqfrqNPtzmuMe-GdH2_gaddD1w4/edit), tab `DPS`, row 10 | the tab has no date; read 2026-12-25 | 7.63 s | 257 263% base, 719 051% with critical hits | `unverified`: read from the formula |

**A**: 5362 Prime: Skull Crusher, 5348 Prime: Crimson Fang IV, 2553 Flow: Deathstrike, 2549 Combo: Venom Fang, 5357 Prime: Roaring Tiger, 5358 Prime: Wolf's Fang, 4042 Wolf's Explosive Fangs, 5372 Heart and Soul, 5359 Prime: Rage Hammer, 5356 Prime: Adamantine IV, 2553 Flow: Deathstrike, 2549 Combo: Venom Fang, 5341 Prime: Somersault III, 5357 Prime: Roaring Tiger.

The order of A is **wrong as written**: after 2553 Flow: Deathstrike, LMB gives 3052 Absolute: Explosive Blow, and only the next LMB gives 2549 Combo: Venom Fang. The combo does not work without it (tested by the owner, 2026-12-28; the files say the same). Put 3052 between them, both times. B goes from 2553 to 2549 once too.

**B**: 5356 Prime: Adamantine IV, 5348 Prime: Crimson Fang IV, 2553 Flow: Deathstrike, 5357 Prime: Roaring Tiger, 5358 Prime: Wolf's Fang, 4042 Wolf's Explosive Fangs, 5372 Heart and Soul, 5338 Prime: Knee Hammer III, 5359 Prime: Rage Hammer, 5356 Prime: Adamantine IV, 5368 Succession: Flow: Savage Fang, 5348 Prime: Crimson Fang IV, 2553 Flow: Deathstrike, 2549 Combo: Venom Fang, 5357 Prime: Roaring Tiger.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 5338 Prime: Knee Hammer III, 5344 Prime: Hidden Claw III, 5358 Prime: Wolf's Fang, 4042 Wolf's Explosive Fangs, 5372 Heart and Soul, 5356 Prime: Adamantine IV, 5348 Prime: Crimson Fang IV, 2553 Flow: Deathstrike, 3052 Absolute: Explosive Blow, 2549 Combo: Venom Fang, 5352 Prime: Fist Fury IV, 5357 Prime: Roaring Tiger, 5338 Prime: Knee Hammer III, 5359 Prime: Rage Hammer, 5356 Prime: Adamantine IV, 5348 Prime: Crimson Fang IV, 2553 Flow: Deathstrike, 2482 Flow: Prey Hunt. 8.63 s, 662 414% damage, 76 747 %/s (made again on 2026-12-28, without Elvia skills, decision 0083).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 2553 Flow: Deathstrike: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 2549 Combo: Venom Fang: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 4042 Wolf's Explosive Fangs: cannot follow Prime: Wolf's Fang (exit); put a wait before it | `not known` | both players go from Prime: Wolf's Fang to it; the way in may be through Discharge Energy |
| B, 5368 Succession: Flow: Savage Fang: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| 2553 Flow: Deathstrike, row "Deathstrike Flow fast": sheet 21 728%, ours 6 518% | `our data` | the tooltip gives its damage as a multiple of another skill's, which the app does not work out |
| 2549 Combo: Venom Fang, row "Venom Fang Flow fast": sheet 19 220%, ours 6 316% | `our data` | the tooltip gives its damage as a multiple of another skill's, which the app does not work out |
| 5357 Prime: Roaring Tiger, row "Roaring Tiger fast": sheet 22 867%, ours 20 203% | `our data` | the sheet has 3 shards, x1.211 on the first two hits; measured, the third has it too: 24 466% |
| 4042 Wolf's Explosive Fangs, row "Wolf Explosive Fangs faster": sheet 16 856%, ours 14 284% | `our data` | the sheet counts 2 of 2 hits of 4214%, 2 of 2 hits of 4214%; the app has fewer hits |
| 5341 Prime: Somersault III, row "Somersault+Rising": sheet 19 535%, ours 7 814% | `our data` | the sheet counts 5 hits of 3907% (tooltip: 2); the app has fewer hits |
| A, time of a step: 0 of 10 within 10%; most apart: Roaring Tiger fast (sheet 0.53 s, ours 3.96 s), Wolf Fang fast (sheet 0.37 s, ours 1.45 s), Wolf Explosive Fangs faster (sheet 0.32 s, ours 1.11 s), Roaring Tiger fast (sheet 0.53 s, ours 0.84 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 8 of the 10. All are in the table of times of the overview |
| 5368 Succession: Flow: Savage Fang, row "Savage Fang": sheet 20 423%, ours 0% | `our data` | the tooltip gives its damage as a multiple of another skill's, which the app does not work out |
| B, time of a step: 3 of 11 within 10%; most apart: Roaring Tiger fast (sheet 0.53 s, ours 3.96 s), Wolf Fang fast (sheet 0.37 s, ours 1.45 s), Wolf Explosive Fangs fast (sheet 0.38 s, ours 1.11 s), Roaring Tiger fast (sheet 0.53 s, ours 0.84 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 7 of the 8. All are in the table of times of the overview |
| 3034 Absolute: Mass Destruction: we repeat it, no player does | `our data` | 0% in ours: it is used only to reach the next skill |
| 5344 Prime: Hidden Claw III: we repeat it, no player does | `our search` | cooldown 4 s, 9 117% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 5352 Prime: Fist Fury IV | 13 860 | 4 620 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5372 Heart and Soul | 33 296 | 19 584 | `charge`: the tooltip lists the damage before and after a full charge; one use has one of them |
| 3030 Absolute: Heavy Fist | 6 680 | 1 670 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3042 Absolute: Massive Suppression | 4 215 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |
| 3047 Absolute: Sweeping Kick | 6 396 | 3 198 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3032 Absolute: Triple Flying Kick | 3 655 | 1 783 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 4042 Wolf's Explosive Fangs | 31 140 | 14 284 | `mechanic`: two lines are for Prey Hunt |
| 5358 Prime: Wolf's Fang | 20 222 | 11 796 | `charge`: one line is before, one after the full charge |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Prey Hunt lasts 30 s, and Crouching Wolf, which turns into it with 3 shards, is in each pass of Borsty's combo | files, player | buff 9648; S205, 2025-09-27 |
| Its versions: 5358 5898% for 4213% a hit, 5372 6528% x3, 4042 4214% for 3571% a hit | files | ways in that ask for the buff |
| Flow: Bombardment stands between Flow: Deathstrike and Combo: Venom Fang | player | S205, 2025-09-27 |

**C**, Borsty, S205, 2025-09-27, by name: Prime: Crimson Fang, Flow: Deathstrike, Flow: Bombardment, Combo: Venom Fang, Combo: Final Blow, 5357 Prime: Roaring Tiger, 5358 Prime: Wolf's Fang, 4042 Wolf's Explosive Fangs, Prime: Rampaging Predator, 5372 Heart and Soul, Prime: Rage Hammer, Prime: Adamantine, Flow: Savage Fang, Prime: Crimson Fang, Flow: Deathstrike, Flow: Bombardment, Combo: Venom Fang, Combo: Final Blow, Prime: Somersault, Prime: Skull Crusher, 2481 Crouching Wolf, and again.

The combos of this page scored again with the app of 2026-12-27: A 15.18 s, 34 311 %/s (2 breaks); B 11.98 s, 43 224 %/s (2 breaks); Ours 15.18 s, 45 150 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: what Roaring Tiger gains with 3 shards (question 45). 5368 has no time in our data.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| 5357 Prime: Roaring Tiger with 3 shards: 6313% x2 at x1.211, and 7577%: 22 867% where the app has 20 203% | sheet | S71, by Doll. It answers question 45 for this spec as far as players go |
| Succession: Flow: Savage Fang with a shard: 3647% x2 at x1.3, and 3647% x3: 20 423%. It takes 10 pieces, which must be there again before Roaring Tiger | sheet | S71 |
| Roaring Tiger is done only with full shards | player | S237, 2026-07-17 |
| Crouching Wolf with 3 shards for the attack speed; Infernal Destruction is left after 2 spins; Skull Crusher is not worth its time | player | S232 |

**In the app**: right since 2026-12-28: Roaring Tiger has its shards, x1.211 on all 3 hits, and 4042 its version of Prey Hunt. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): 5357 sets off Bloody Fang (Critical Hit Rate +30% for 10 s), 2482 gives Attack Speed +20% for 20 s, and 2514 and 2553 the monster DP of their base skills. Combo A does 37 811 %/s, against 34 778 before, and B 50 246, against 43 679. Best of the generator at 10 s: 82 142 %/s, against 71 080 before. The shards are counted since the same day, by the fragments of each hit ([class-mechanics.md](../../../specs/class-mechanics.md)): the best is then 75 915, and A, B and C stay as they were. The best combo of the first count, which held one shard for each skill, does 77 992 now, but at 36% attack speed, below the 37% the generator is asked for. [How it was found](../game-files/uncounted-buffs.md).

Still missing: nothing that keeps it from being built. The factor 1.211 is measured (below).

## The attacks of Discharge Energy

2026-12-29, client 3561. 5357, 5356, 5348, 2557, 5344 and 5359 have the attack in their own tooltip, and our data had it. In five more skills the
piece goes on by itself into a second one, `..._Power`, and our data left its attacks out. "Files": the action file, by
[`game_files_class.py`](../../../scripts/research/game_files_class.py) (`adds_by_itself`). The tooltip is that of the skill's "Succession: ..." version.

| skill | goes on at frame | attacks at frame | whose number they carry | % each | tooltip (S04) |
|---|---|---|---|---|---|
| 2490 Flow: Savage Fang | 27 | 30, 31, 32 | 5344 Prime: Hidden Claw | 3647 | 5368: "Prime: Hidden Claw's Discharge Energy damage x3" |
| 2554 Flow: Bombardment | 19 | 27, 28 | 5348 Prime: Crimson Fang | 4346 | 5367: "Crimson Fang's Discharge Energy damage x2" |
| 2550 Combo: Final Blow | 25 | 30, 31 | 5348 Prime: Crimson Fang | 4346 | 5369: "Crimson Fang's Discharge Energy damage x2" |
| 3035 Absolute: Ankle Hook | 33 | 35 | 5356 Prime: Adamantine | 6316.5 | 5365: "Prime: Adamantine's Discharge Energy damage x1.5 x1", of 4211% |
| 3036 Absolute: Martial Deva | 25 | 27 | 5356 Prime: Adamantine | 6316.5 | 5366: the same |

| question | answer | how sure |
|---|---|---|
| must a key be pressed? | no: the way asks only for 5330 to be learned | files |
| can another skill cut the piece before? | no: the way opens before every other one, and those of the new piece open after its last attack | files |
| does a use on cooldown have them? | each attack asks that the skill whose number it carries can be used, as the skill's own attacks do. The tooltip of 5330 says "Nullified if the skill is on cooldown". The app uses none of the five on cooldown | files, tooltip |
| do they land in the game? | for 2490, yes: 1 shard a use is 2 + 2 + 3 x 2 = 10 fragments (measured, below) | measured |
| for the other four | the class sheet (S71) counts 2 for 2554 and 2 for 2550, at 4346%. 3035 and 3036 are `unverified` in the game | sheet |

The factor 1.5 is only in the tooltip: the files name the line, 4211%, and no factor. It is read as every "x1.5" of a borrowed damage is.

**By hand**, 2490: 2 x 3647 + 3 x 3647 = 7294 + 10 941 = 18 235%, against 7294% before. The app says 18 235. The others: 2554 9777 + 2 x 4346 = 18 469;
2550 6316 + 2 x 4346 = 15 008; 3035 5266 + 6316.5 = 11 582.5; 3036 3474 + 6316.5 = 9790.5.

| `computed` | before | after |
|---|---|---|
| A (has none of the five) | 52 661 %/s | 52 661 |
| C (2490, and 2554 and 2550 twice) | 58 354 %/s | 72 175 |
| best of the generator at 10 s | 75 915 %/s | 75 915 |
| the same, if it could use the five skills | - | 87 676 |

**The app does not offer these skills yet.** Its skill list has them by their "Succession: ..." numbers, 5365 to 5369, for which the files have no
start, so the generator and the builder cannot use them: that is why the best combo stays the same. 2551 (listed as 2586) and 2557 (as 2587) are the
same case, and other Succession classes have some too. Not solved here.

**Also seen, not changed**

| what | how sure |
|---|---|
| The first two hits of 2554 count 1.5 x 3259%, from the tooltip of 2554. That of 5367 and the class sheet say 3259%: 9777% may be 6518% in Succession | not settled |
| "Discharge Energy Critical Hit Rate +100%" of 3035 and 3036: the app gives the added attack the skill's own rate, 0 and 60% | our data has no rate for one attack of `passive_hits` |
| 2490 in two of its three starts has 2735% for its first two hits, and 3647% in the third. The tooltip of 5344 says "Flow: Savage Fang's damage 3647%" | not settled |

## Measured by the owner

2026-12-28, Marni's Combat Analyzer on a scarecrow.

| what | without 3 shards | with 3 | so |
|---|---|---|---|
| 5357 Prime: Roaring Tiger, hits 1 and 2 (6313%) | 924.2 critical | 1119.5 critical, 458.8 normal | x1.211: 7647% each |
| the same, hit 3 (7577%) | 454.6 normal | 550.5 normal | x1.211: 9175% |

24 466% with 3 shards, against 20 203%. The sheet (S71) gives it to the first two hits only, 22 867%.

4043 Explosive Jolt: 3 equal hits of 2606%, its tooltip is wrong ([corrections.md](../game-files/corrections.md)).

### Martial Spirit Shards

2026-12-29, on one scarecrow, off cooldown, from 0 shards. The game shows only whole shards.

| what | shards after each use | fragments of a use, by the files |
|---|---|---|
| 5356 Prime: Adamantine | 0, 1, 1, 2, 3 | 6 |
| 5348 Prime: Crimson Fang | 0, 1, 2, 3 | 9 |
| 5352 Prime: Fist Fury, tapped | 0, 1, 1, 2, 3 | 6 |
| the same, held | 3 | 30 |
| 5341 Prime: Somersault | 1, 3 | 15, with the rest of 2557 |
| 5356, 5341, 5356, 5356 | 0, 2, 2, 3 | 6, 15, 6, 6 |
| 5372 Heart and Soul | 0, 1, 2, 3 | 9 |
| 2490 Flow: Savage Fang | 1 each time; with 3 it takes one and gives one back | 10 |
| 5338, 5344, 5358, 5359, 5360 | none | 0 |
| 3045 Absolute: Rock Smash with 3 | 3: it takes none, though its tooltip says 1 | takes none on the way we read |

More targets fill no faster. 5356 on cooldown gives less (2 hits, 4 by the files).

## Open questions


For the game (a test by the owner):

- Striker Succession: can Prey Hunt be kept on all the time in a normal rotation?
