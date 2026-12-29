# Sorceress Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Fragments and Shards of Darkness

| field | value |
|---|---|
| kind | `state` |
| built by, how much | nearly every hit makes Fragments (4568: 5 a hit); the passive 4591 adds 2; 4564 Prime: Abyssal Vanguard gives 30 |
| most, and how long | 4 shards; the ways in ask for 10 of the counter, which looks like one shard: `unverified` |
| what it changes | with a shard: 4568 Shadow Eruption 14 050% (1.4 times), 4604 Ultimate: Shadow Eruption 21 076% (2.1 times), 4595 Rushing Crow (1.4 times); 4603 Beak Kick and 4840 Ultimate: Dark Flame are stronger too. 1356 Shard Explosion does 2805 to 15 180% for 1 to 4 shards. Absorbed shards give All AP +10, +20, +30 for 20 s |
| used up or runs out | used up, one at a time |
| when it does not work | no shard: the plain skill comes |
| what the app does today | the plain versions; 4604 counts as 1500, 2 x 5018%; 4840 and 1356 are not counted |
| source of each value | tooltips of 5705, 1046, 1356, 4568, 4604; `sub resource(4,10,0)` in the ways in; buffs 28711 to 28713; the sheet for the factors |

### Grim Reaper / Abyssal Vanguard

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 4564 (180 s) |
| most, and how long | 30 s |
| what it changes | All AP +45, casting speed +20%, 30 Fragments |
| used up or runs out | runs out |
| when it does not work | on cooldown |
| what the app does today | not counted |
| source of each value | tooltip of 4564; buff group 672 |

### Sinister Omen called sooner

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | Dream of Doom, Bloody Calamity or Cartian's Nightmare while 347 Sinister Omen waits |
| most, and how long | once a use |
| what it changes | 347 goes off sooner |
| used up or runs out | at once |
| when it does not work | 347 not placed |
| what the app does today | not counted |
| source of each value | tooltip of 347 |

## Combos

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Gameru General Combo (With BC) | Gameru, in the sheet of Doll | S71, [sheet](https://docs.google.com/spreadsheets/d/1O7LeCvIbPpzyrf8vIlteJwKlz_vtrYqjBHNIDGhVsrU/edit), tab `14/4/26`, row 10 | tab dated 14/4/26 | 6.05 s | 215 020% base | `unverified`: read from the formula |
| **B** | Doll Sim Combo (Violation first) | Doll | S71, [sheet](https://docs.google.com/spreadsheets/d/1O7LeCvIbPpzyrf8vIlteJwKlz_vtrYqjBHNIDGhVsrU/edit), tab `14/4/26`, row 12 | tab dated 14/4/26 | 8.43 s | 306 586% base | sure: the author wrote it in a note |

**A**: 4576 Prime: Claws of Darkness IV, 4597 Prime: Violation, 4593 Prime: Bloody Calamity, 4592 Prime: Midnight Stinger, 4568 Prime: Shadow Eruption IV, 200 Prime: Darkness Released, 4585 Prime: Crow Flare III, 4596 Prime: Turn-back Slash, 4579 Prime: Abyssal Flame III, 4582 Prime: Black Wave III, 4604 Succession: Ultimate: Shadow Eruption, 2735 Shadow Ignition, 4592 Prime: Midnight Stinger, 4035 Shadow Hellfire.

**B**: 4597 Prime: Violation, 4593 Prime: Bloody Calamity, 1209 Imminent Doom, 4592 Prime: Midnight Stinger, 4568 Prime: Shadow Eruption IV, 2735 Shadow Ignition, 4596 Prime: Turn-back Slash, 4579 Prime: Abyssal Flame III, 200 Prime: Darkness Released, 4585 Prime: Crow Flare III, 4604 Succession: Ultimate: Shadow Eruption, 2813 Engulfing Shadow, 4592 Prime: Midnight Stinger, 4576 Prime: Claws of Darkness IV, 4594 Prime: Dark Flame, 4840 Succession: Ultimate: Dark Flame, 4585 Prime: Crow Flare III, 4592 Prime: Midnight Stinger, 4035 Shadow Hellfire, 4582 Prime: Black Wave III, 4585 Prime: Crow Flare III, 4592 Prime: Midnight Stinger.

**Ours**, the best of the generator at 6 s, "Most damage", default Parameters: 4579 Prime: Abyssal Flame III, 200 Prime: Darkness Released, 4592 Prime: Midnight Stinger, 4576 Prime: Claws of Darkness IV, 2813 Engulfing Shadow, 4597 Prime: Violation, 4593 Prime: Bloody Calamity, 2735 Shadow Ignition, 4596 Prime: Turn-back Slash, 4568 Prime: Shadow Eruption IV, 2736 Crow Nightmare, 4585 Prime: Crow Flare III, 4592 Prime: Midnight Stinger, 4035 Shadow Hellfire, 4582 Prime: Black Wave III, 2814 Abyssal Blow. 6.22 s, 595 299% damage, 95 676 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| B, 1209 Imminent Doom: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| B, 4840 Succession: Ultimate: Dark Flame: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| B, 4592 Prime: Midnight Stinger: on cooldown, ready in 0.37 s; put a wait before it | `not known` | the cooldown of the tooltip, against our times of the steps before it; the player may be slower than our times |
| 4593 Prime: Bloody Calamity, row "Bloody Calamity faster": sheet 29 304%, ours 39 072% | `our data` | the sheet counts 2 of 2 hits of 9768%, 1 of 1 hits of 9768%; the app has fewer hits |
| 4568 Prime: Shadow Eruption IV, row "Shadow Eruption precancelled": sheet 14 050%, ours 10 036% | `mechanic` | 1.4 times the tooltip; the sheet counts it with a shard |
| 4596 Prime: Turn-back Slash, row "Turn Back Slash Last Hit faster": sheet 9 020%, ours 12 860% | `cut short` | the sheet counts 2 of 2 hits of 4510%: its row leaves the skill early |
| 4582 Prime: Black Wave III, row "Black Wave fast": sheet 40 176%, ours 10 416% | `our data` | the sheet counts 6 hits of 5208% (at most 6), 3 hits of 2976%; the app has fewer hits |
| 4604 Succession: Ultimate: Shadow Eruption (1500 in our data), row "Ultimate Shadow Eruption fast cancelled": sheet 21 076%, ours 10 036% | `mechanic` | the sheet counts it with a shard: 3 hits in place of 2, x1.4 |
| 2735 Shadow Ignition, row "Shadow Ignition 1 Hit base": sheet 8 036%, ours 14 424% | `cut short` | the sheet counts 2 of 2 hits of 4018%: its row leaves the skill early |
| A, time of a step: 6 of 13 within 10%; most apart: Black Wave fast (sheet 1.63 s, ours 0.28 s), Shadow Hellfire (sheet 0.57 s, ours 0.96 s), Bloody Calamity faster (sheet 0.50 s, ours 0.18 s), Shadow Ignition 1 Hit base (sheet 0.15 s, ours 0.44 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 7. All are in the table of times of the overview |
| 4594+4840 Prime: Dark Flame, row "Dark Flame + Ultimate DF fast": sheet 36 926%, ours 7 536% | `our data` | the sheet counts 2.8 times the tooltip; the app has fewer hits |
| B, time of a step: 2 of 18 within 10%; most apart: Crow Flare faster (sheet 0.18 s, ours 1.55 s), Black Wave faster (sheet 1.53 s, ours 0.34 s), Midnight Stinger postcancelled (sheet 0.18 s, ours 0.94 s), Shadow Ignition 1 Hit base (sheet 0.15 s, ours 0.63 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 12 of the 16. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 4579 Prime: Abyssal Flame III | 29 516 | 18 474 | `charge`: the tooltip lists the damage before and after a full charge; one use has one of them |
| 4582 Prime: Black Wave III | 19 344 | 10 416 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 4593 Prime: Bloody Calamity | 48 840 | 39 072 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2878 Absolute: Dark Split | 11 682 | 9 086 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 4572 Prime: Dream of Doom IV | 32 876 | 20 230 | `charge`: its attack is behind a charge; ours reads 0, which is `our data` too |
| 1356 Shard Explosion | 34 650 | 0 | `mechanic`: it needs shards |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| One shard is 10 of the counter: the strong versions ask for 10 and take 10 (4568, 4595, 4604) | files | `sub resource(4,10,0)` on the ways in; S194 says the same of Ultimate: Dark Flame, which takes 10 |
| The strong versions are lines of their own: 4568 Shadow Eruption 14 050% (1.4 times the plain one), 4604 Ultimate: Shadow Eruption 21 076% (2.1 times), 4595 Rushing Crow 1.4 times | files for the version, sheet for the factor | action pieces with `_P`; the sheet |
| 4568 earns 5 for each hit and 4603 and 4595 earn 2 each; 4572 gives 13 or 20, 1789 gives 5, 200 gives 4 (tooltips). The passive 4591 adds 2 for each absorption | files, tooltips | ATT_COUNT_FRAGMENTS in the skill text |
| 4568 does 2 hits, so it earns 10: the shard it spends comes back | computed | 2 x 5 = 10 |
| Out of stamina, a dodge spends 10 fragments by itself | player | S194, 2025-09-21 |
| Dark Trade from a quick slot gives 40 fragments: a fight can start with 4 shards | player | S194, 2025-09-21 |
| Skills that give fragments back: Shadow Eruption, Bloody Calamity, Hellfire, Darkness Released, Engulfing Shadow, Ignition, Abyssal Flame, Dream of Doom | player | S194, 2025-09-21 |

The combos of this page scored again with the app of 2026-12-27: with 1500 for 4604 and 94 for 4840, A 7.01 s, 78 397 %/s; B 9.84 s, 72 997 %/s (2 breaks); Ours 6.22 s, 95 676 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: the damage of 4603 and 4840 with a shard. In our data 4840 and 1209 have no time or count nothing, and 4579, 4593, 4576, 4572 and 1356 differ from their tooltip: to check.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| With a shard x1.4: 4568 Prime: Shadow Eruption 5018% x2, 4604 5018% x3, Ultimate: Dark Flame 2826% x2 + 3768% x3, Rushing Crow 1600% x2 | sheet | S71, by Doll. Damage and number of hits rise with a shard by S231 (2024-08-08, 2024-11-14) |
| Midnight Stinger does not use shards any more; its critical rate +40% is why it is used three times in a pass | official; player | S231; S232 |
| 4576 Claws of Darkness is left after 1 hit; 4579, 4593 and 4582 have a second attack with a key | player; files | S232; [class-data-figures.md](../class-data-figures.md) |
| 4572 Dream of Doom and 4593 Bloody Calamity take turns | player | S232 |

**D**, Doll, S71, by name: Violation, Bloody Calamity, Imminent Doom, Midnight Stinger, Shadow Eruption, Shadow Ignition (1 hit), Turn-back Slash (last hit), Abyssal Flame, Darkness Released, Crow Flare, Ultimate: Shadow Eruption, Engulfing Shadow, Midnight Stinger, Claws of Darkness (last hit), Dark Flame with its Ultimate, Crow Flare, Midnight Stinger, Shadow Hellfire, Black Wave, Crow Flare, Midnight Stinger.

**In the app**: the strong skills count with their shard since 2026-12-28, but for 4603, whose shard has no figure. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: nothing that keeps it from being built.

**Buffs, 2026-12-29** (`computed`): the magic damage reduction of 4595 and 4597 (-20) counts ([decision 0086](../../../specs/decisions/0086-magic-damage-reduction.md)). Combo A does 81 285 %/s, against 76 190 before, and B 62 264, against 57 855. Best of the generator at 10 s: 96 270 %/s, against 91 165 before. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- How much stronger 4603 and 4840 are with a shard.
- That 10 of the counter are one shard.
