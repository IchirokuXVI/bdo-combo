# Mystic Awakening: mechanics and combos

Checked: 2026-12-29. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Martial Spirit Shards

| field | value |
|---|---|
| kind | `state` |
| built by, how much | each hit gives 0 to 10 fragments, by the game's files ([`game_files_shards.py`](../../../scripts/research/game_files_shards.py)); the amounts are in [class-mechanics.md](../../../specs/class-mechanics.md#mystic-awakening). 2806 Tranquility (40 s) fills them; 2786 Wave Orb charged in full needs none |
| most, and how long | 3 shards; the counter is 10 fragments for a shard; they stay until used, as far as the tooltips say |
| what it changes | with 1: the Sea Dragon effect on 2802 Rising Dragon (12 597% more, Damage Reduction -20) and 2790 Sea Burial (5038% x2 more). With 2: Wave Orb's Sea Dragon (7339% x2) without the charge. With 3: 3069 Roaring Tiger, 2671 Savage Fang, 3058 Soul Basher, 3057 Sweeping Kick do more (how much: `unverified`), and 2672 Crouching Wolf gives Attack Speed +20% for 20 s in place of +10% for 10 s |
| used up or runs out | 1 for each use, 2 for Wave Orb without a charge |
| when it does not work | too few shards: the plain skill comes |
| what the app does today | counted by the fragments of each hit since 2026-12-29, from 3 shards at the start. 2802, 2790 and 2786 take theirs, and do their plain damage without |
| source of each value | tooltips of 2622, 2802, 2790, 2786, 2672; `sub resource(4,10 to 30,0)` in the ways in |

### Prey Hunt

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 2673 Flow: Prey Hunt |
| most, and how long | 30 s |
| what it changes | Thunder Pound and Rage Hammer hit harder, over a larger area |
| used up or runs out | runs out |
| when it does not work | - |
| what the app does today | not counted |
| source of each value | tooltip of 2673; buff 9741 |

## Combos

A is from the class sheet (S71), B a second player.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Rising Dragon Combo | Doll / Lolzy | S71, [sheet](https://docs.google.com/spreadsheets/d/1OwxCOUCSuUYejQkiy-GHWYMD5Xtds30gzkjehW4WYm8/edit), tab `DPS`, row 9 | the tab has no date; read 2026-12-25 | 9.20 s | 298 301% base, 832 236% with critical hits | `unverified`: read from the formula |
| **B** | BDO - Awakening Mystic PVE Infinite Combo | Zenkins | S115, [video](https://www.youtube.com/watch?v=tAhIoaRIinY), description | 2026-08-07 | not given | not given | sure: written by the player |

**A**: 2802 Rising Dragon IV, 6455 Gushing Waters, 2786 Wave Orb III, 6794 Earth Splitter, 3063 Absolute: Death Clout, 2689 Combo: Splinter Thud, 2690 Combo: Bolster Thump, 2787 Hurricane Kick, 2790 Sea Burial III, 2798 Dragon Strike, 6765 Raging Wind, 3063 Absolute: Death Clout, 2690 Combo: Bolster Thump, 2795 Spiral Torpedo III, 6455 Gushing Waters, 2802 Rising Dragon IV.

**B**: 2791 Rapid Stream IV, 2779 Tidal Burst IV, 2672 Crouching Wolf, 2797 Dragon's Pit, 2795 Spiral Torpedo III, 2790 Sea Burial III, 2802 Rising Dragon IV, 2798 Dragon Strike, 6765 Raging Wind, 6455 Gushing Waters, 6794 Earth Splitter, 2786 Wave Orb III, 2797 Dragon's Pit, 2787 Hurricane Kick, 3063 Absolute: Death Clout, 2689 Combo: Splinter Thud, 2690 Combo: Bolster Thump.
The player wrote the names.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 2786 Wave Orb III, 2795 Spiral Torpedo III, 6455 Gushing Waters, 2802 Rising Dragon IV, 2936 Iron Fist Fury, 2787 Hurricane Kick, 3063 Absolute: Death Clout, 2689 Combo: Splinter Thud, 2690 Combo: Bolster Thump, 3068 Absolute: Twisted Collision, 2790 Sea Burial III, 2792 Flow: Sea Burial, 2803 Hurricane Sweep, 6794 Earth Splitter. 8.61 s, 689 653% damage, 80 145 %/s (made again on 2026-12-28, without Elvia skills, decision 0083).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 3063 Absolute: Death Clout: cannot follow Earth Splitter | the order was read wrong | tested by the owner, 2026-12-28: LMB after Earth Splitter, with Gushing Waters on cooldown, gives normal attacks and no skill. The files have no way either: Death Clout follows Thunder Pound, Adamantine, Hurricane Kick and Flow: Bombardment, and comes out of S + C (2762, the change to the main weapon, no damage), then LMB. The order was read from a formula, which has no S + C, so that is probably what is missing (`unverified`; S255 below writes it as S + C, LMB, LMB). In the app Death Clout has an automatic wait there (decision 0079) |
| A, 2689 Combo: Splinter Thud: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 2690 Combo: Bolster Thump: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 3063 Absolute: Death Clout: cannot follow Raging Wind | the order was read wrong | not tested; the same as after Earth Splitter in the files |
| B, 2672 Crouching Wolf: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| B, 2797 Dragon's Pit: on cooldown, ready in 5.70 s; put a wait before it | `not known` | the cooldown of the tooltip, against our times of the steps before it; the player may be slower than our times |
| B, 2787 Hurricane Kick: cannot follow Dragon's Pit (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 2802 Rising Dragon IV, row "Rising Dragon Cancel": sheet 30 043%, ours 17 446% | `mechanic` | every hit of the tooltip; the row counts the Sea Dragon effect |
| 2786 Wave Orb III, row "Wave Orb -> Earthsplitter Cancel": sheet 26 735%, ours 34 074% | `mechanic` | 2 of 2 hits of 9698%, 1 of 2 hits of 7339%; the row counts the Sea Dragon effect |
| 2689 Combo: Splinter Thud, row "Combo: Splinter Thud": sheet 13 248%, ours 13 248% | none any more | put right since the page was written (#118 to #128) |
| 2690 Combo: Bolster Thump, row "Combo: Bolster Thump": sheet 13 248%, ours 13 248% | none any more | put right since the page was written (#118 to #128) |
| 2790 Sea Burial III, row "Sea Burial": sheet 30 228%, ours 10 076% | `mechanic` | 1.5 times the tooltip; the row counts the Sea Dragon effect |
| 3063 Absolute: Death Clout, row "Death Clout -> Splinter Thud": sheet 26 496%, ours 13 248% | `our data` | the sheet counts 2 times the tooltip; the app has fewer hits |
| A, time of a step: 2 of 13 within 10%; most apart: Raging Wind (sheet 0.38 s, ours 3.96 s), Rising Dragon (sheet 0.73 s, ours 3.48 s), Earthsplitter Cancel (sheet 0.62 s, ours 1.16 s), Sea Burial (sheet 0.95 s, ours 1.26 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 10 of the 11. All are in the table of times of the overview |
| 2790 Sea Burial III: in both combos, in none of our three | `mechanic` | we count half of it: the other half is the Sea Dragon effect |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3261 Absolute: Binding Knee Strike | 3 301 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |
| 3054 Absolute: Fist of True Strength | 3 604 | 1 802 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2802 Rising Dragon IV | 30 043 | 17 446 | `mechanic`: the rest is the Sea Dragon effect, which needs 1 shard |
| 2790 Sea Burial III | 20 152 | 10 076 | `mechanic`: the rest is the Sea Dragon effect, which needs 1 shard |
| 3057 Absolute: Sweeping Kick | 5 424 | 2 712 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3055 Absolute: Triple Flying Kick | 3 368 | 1 774 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2732 Wolf's Frenzy | 1 653 | 8 265 | right: 5 hits on one enemy (the owner, 2026-12-28); the tooltip gives one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| In 2017 Soul Basher did 70 to 80% more with a shard, and three small combos filled all three shards | player, out of date | S225, 2017-12-12: many patches old, so not used. That a shard is 10 pieces and that a dodge on cooldown costs 10 agrees with the files |
| How many pieces of a shard each hit gives is in the tooltips: 2779 1 (4 hits) and 10 on the last, 2791 3, 2792 3, 2795 3, 2798 2, 2803 3, 2805 1, 6455 1 (4 hits), 6765 2, 6794 4; 2806 and 4058 give 30 at once. The page said that no tooltip gives it | tooltips | skill text, client 3561 |
| 10 pieces are one shard | files | `sub resource(4,10,0)`; 2806 'fills' and gives 30, for 3 shards |
| With 1 shard: 2802 gets a second line, 12 597%, and 2790 a third, 5038% x2 | files | attack lines of the versions that ask for the counter |
| With 2 shards 2786 does the full charge (7339% x2) at once, and takes 20 | files | `sub resource(4,20)` |
| 2671, 3069, 3057 and 3058 use line 2 with 3 shards and take 1. How much more it does is in no file and no tooltip | files | the damage of a line is not in the client's tables |
| 2672 takes 1 shard; with 3 it gives Attack Speed +20% for 20 s | files | skill text of 2672 |
| Crouching Wolf with 3 shards gives Attack Speed +20%, and is part of the start of each fight; the attack speed buffs of draughts and of the Black Spirit take its place, they do not add up | player | S224, 2025-10-21 |
| In order of damage: Wave Orb, Rising Dragon, the Death Clout flow, Sea Burial, Earth Splitter. The first two and Sea Burial are those that a shard changes | player | S224, 2025-10-21 |
| The Death Clout flow is a main weapon skill and one of the best, so an Awakening combo leaves its weapon for it | player | S224, 2025-10-21 |
| Start of a pack with Shift+RMB, Space only for its attack speed | player | S195, 2025-09-22 |

**C**, Borsty, S195, in keys: W+RMB, Shift+Q, RMB (held for 2 skills), LMB, S+RMB, LMB+RMB, a skill on the hotkey, LMB (held for 3), Space. W+F when AP +20 is wanted.

**D**, Travesty, S224, 2025-10-21, by name: Rapid Stream (2 hits), Tidal Burst, Crouching Wolf; 2802 Rising Dragon, Spiral Torpedo; Flow: Gushing Water, Earth Splitter, 2786 Wave Orb, a Hurricane Kick on the hotkey, the Death Clout flow, 2790 Sea Burial; Spiral Torpedo, Tidal Burst, Flow: Dragon Strike, Flow: Raging Wind, the Death Clout flow, Hurricane Sweep; and again. Skills without a number are `unverified`.

The combos of this page scored again with the app of 2026-12-27: A 18.66 s, 36 055 %/s (3 breaks); B 23.99 s, 29 569 %/s (3 breaks); Ours 9.63 s, 67 091 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: what 2671, 3069, 3057 and 3058 do with 3 shards (question 45). 2672 has no time in our data.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| Crouching Wolf with 3 shards gives attack speed +20%. Combos fill 3 shards for it before the pull, with Rapid Stream left after 1 hit and one more skill; when 3 are there already, those two are left out | player | S232; S255, 2026-12-07; S256, 2026-09-20 |
| 2786 Wave Orb 34 074% and 2802 Rising Dragon 30 043%, both with the shard. 2790 Sea Burial 30 228%: 6 hits of 5038%, where the tooltip has 4 | sheet | S71. For 2790 we would trust the tooltip |
| Thunder Pound into 3063 Death Clout, from behind, is the strongest part of the combo | player | S238 |
| Hurricane Kick is used for All AP +32; Death Clout is cast as S + C, LMB, LMB, or as three LMB after Hurricane Kick | player | S255 |
| Earth Splitter right after Wave Orb loses a hit | player | S232 |
| No source gives the damage with 3 shards of 2671, 3069, 3057 and 3058. No combo read has any of the four | nothing found | S71, S231, S232, S238, S253, S255, S256 |

**D**, S255, keys: W + RMB, Shift + Q, S + RMB, (S + C, LMB, LMB), W + F, LMB, LMB + RMB, Hurricane Kick from a quick slot, (LMB, LMB, LMB), F.

**E**, S256, keys: Shift + LMB (1 hit), Shift + RMB, SPACE with 3 shards, Shift + Q, (W + F), LMB, S + RMB, LMB + RMB, S + C, LMB, LMB, W + RMB, RMB, RMB, Hurricane Kick from a quick slot, LMB, LMB, LMB.

**In the app**: right since 2026-12-29: the shards of 2802, 2790 and 2786 are counted. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): 2712 gives the monster DP -8 of 3068, and 2673 Flow: Prey Hunt Attack Speed +20% for 20 s. No skill does less: the steps of the old best score the same before and after, but the search no longer finds that combo, so its figure is a little lower. Best of the generator at 10 s: 77 504 %/s, against 77 852 before. [How it was found](../game-files/uncounted-buffs.md).

**Fragments of each hit, 2026-12-29** (`computed`). Before, 2802, 2790 and 2786 always had their shards. Now each hit fills them and each use takes them.

| combo | before | with the fragments |
|---|---|---|
| best of the generator at 10 s | 77 504 %/s | 84 700 %/s: 2802, 2795, 6455, 2786, 6794, 2798, 2936, 2787, 3063, 2689, 2690, 3068, 2790, 2792, 2802, 6794 |
| the same steps as the best before | 77 504 %/s | 77 504 %/s: it never runs out |
| the steps of the best now | 79 183 %/s | 84 700 %/s |

Why more: straight after Gushing Waters, Wave Orb came out with 9698% x2 only. The files give it the Sea Dragon there too, with 2 shards: 7339% x2 more. The rest is the search, which now finds steps it did not reach.

A row of skills, which gives more in Succession, counts nothing here: the files ask for Mystic's Force (5373).

Still missing: the shard version of four pre-awakening skills (question 45). Since no player uses them in Awakening, it matters little here.

## Open questions

- Hurricane Kick (2787) is the one skill whose row does not ask for Mystic's Force in the files, and waiting with the gauntlets does not end it. So a second one may give 6 a hit. 3 are counted.

For the game (a test by the owner):

From no shards, on one scarecrow with every hit landing; look at the shards shown:

| what | keys | by the files | why |
|---|---|---|---|
| 2805 Infinite Fortitude | its quick slot, once | 3 + 3 + 3 + 2 + 2 = 13: 1 shard | the tooltip says 1 a hit: 5, no shard |
| 2779 Tidal Burst, begun at its third attack | Shift + RMB, RMB held, out of a skill that leads into it there | 5, then 10 for each last hit | the tooltip says 4 |
| Hurricane Kick twice | 2787 from its quick slot, wait out its cooldown with the gauntlets in hand, 2787 again | 12 + 12 = 24: 2 shards. With the row 12 + 24: 3 shards | see the first open question |
| 2786 Wave Orb | with 2 shards LMB + RMB, let go at once; again with 0 or 1, held to the full charge | first: the Sea Dragon, 2 shards less. Held: the Sea Dragon, no shard less, and a longer charge | how much longer the charge is without shards |

- Mystic Awakening: do shards fade when you stop fighting?
