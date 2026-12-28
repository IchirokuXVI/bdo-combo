# Maegu Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Spiritforged

| field | value |
|---|---|
| kind | `state` |
| built by, how much | going straight on from an Emberclaw skill: 7332 Torrent, 7336 Slash, 7344 Crush, 7350 Finale or 7366 Flow: Sweep (every rank), and also from 7354 Foxflare Charge and 7356 Hazy Path. There is no buff: from those actions the keys of a fan skill lead to a stronger version of it |
| most, and how long | no time: it holds as long as the next skill starts out of the action before it, its end included |
| what it changes | for 8 skills of the fans: more damage (Ambush, Cleave, Fleche, Encore, Rhapsody), faster (Ambush, Stroke, Foxflare, Encore) or a wider area; the sheet counts x1.4 for Fleche and Ambush, x1.45 for Cleave, x1.35 for Rhapsody and x1.25 for Encore (18 575% against 5 hits of 2972%), and x1 for the others; the tooltip has no figure |
| used up or runs out | not used up: a Spiritforged fan skill leads to the Spiritforged version of the next one. It is lost when the chain breaks (standing, walking, a dodge, a basic attack or a plain fan skill in between), until the next Emberclaw skill. Exception: a second Cleave right after a Spiritforged Cleave is a plain one |
| when it does not work | no Emberclaw skill, or a break, before the skill |
| what the app does | counted since 2026-12-28 for the five skills of which the sheet gives a factor. No state is kept: the files have a start of its own for the Spiritforged version, which the skills of the chain lead into |
| source of each value | tooltips of 7340, 7341, 7347, 7350, 7352, 7353, 7355, 7363, 7364 and 7365; passive 7322; start and end: the ways into 7347, 7352 and 7353 in `pkowaction_noweapon` of the installed client (2026-12-26); in every action that offers both versions the strong one is listed first. The files give the strong version a damage line of its own, but not its figure: the figures are those of the sheet |

### Twirling Crane

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 7351 (a passive): hits of the 8 fan skills while Spiritforged, and using Foxflare Ambush |
| most, and how long | 3 levels: 30 s, 20 s, 10 s |
| what it changes | Magic AP +4, +8, +12 |
| used up or runs out | runs out; a higher level lasts less |
| when it does not work | not Spiritforged |
| what the app does today | not counted |
| source of each value | tooltip of 7351; buffs 9707, 9708, 9709 in group 2343 |

### Foxspirit Conduit

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 7362 (180 s), then each Spiritforge |
| most, and how long | 30 s; each Spiritforge gives 5 s |
| what it changes | All Evasion +60, Air Attack Extra Damage +10% |
| used up or runs out | runs out |
| when it does not work | the 30 s are over |
| what the app does today | not counted |
| source of each value | tooltip of 7362; buff 14293 |

## Combos

Both are from the class sheet (S71), by its author; A is the longer, two rounds of nearly the same skills. In both, every skill of the fans is named "[Spiritforged]". No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Long Combo | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/15VdYHURgGFxA362i7KboJRaaU-qNLtmObP3j2MShM0w/edit), tab `12/2/26`, row 9 | tab dated 12/2/26 | 17.62 s | 473 884% base, 1 320 223% with critical hits | sure: the author wrote it in a note |
| **B** | Medium Combo | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/15VdYHURgGFxA362i7KboJRaaU-qNLtmObP3j2MShM0w/edit), tab `12/2/26`, row 10 | tab dated 12/2/26 | 8.23 s | 222 369% base, 619 379% with critical hits | sure: the author wrote it in a note |

**A**: 7365 Foxflare Ambush, 7353 Foxflare Fleche, 7363 Foxflare Stroke, 7336 Emberclaw Slash IV, 7366 Flow: Emberclaw Sweep, 7352 Foxflare Cleave, 7347 Twirling Rhapsody III, 7340 Twirling Foxflare IV, 7341 Flow: Foxflare Encore, 7350 Emberclaw Finale III, 7353 Foxflare Fleche, 7344 Emberclaw Crush III, 7355 Twirling Retreat, 7332 Emberclaw Torrent IV, 7352 Foxflare Cleave, 7365 Foxflare Ambush, 7353 Foxflare Fleche, 7363 Foxflare Stroke, 7347 Twirling Rhapsody III, 7336 Emberclaw Slash IV, 7366 Flow: Emberclaw Sweep, 7340 Twirling Foxflare IV, 7341 Flow: Foxflare Encore, 7352 Foxflare Cleave, 7350 Emberclaw Finale III, 7365 Foxflare Ambush, 7353 Foxflare Fleche, 7355 Twirling Retreat, 7332 Emberclaw Torrent IV, 7347 Twirling Rhapsody III, 7344 Emberclaw Crush III.

**B**: 7365 Foxflare Ambush, 7353 Foxflare Fleche, 7363 Foxflare Stroke, 7336 Emberclaw Slash IV, 7366 Flow: Emberclaw Sweep, 7352 Foxflare Cleave, 7347 Twirling Rhapsody III, 7340 Twirling Foxflare IV, 7341 Flow: Foxflare Encore, 7350 Emberclaw Finale III, 7353 Foxflare Fleche, 7344 Emberclaw Crush III, 7355 Twirling Retreat, 7332 Emberclaw Torrent IV, 7352 Foxflare Cleave.

**Ours**, the best of the generator at 16 s, "Most damage", default Parameters: 7350 Emberclaw Finale III, 7363 Foxflare Stroke, 7353 Foxflare Fleche, 7336 Emberclaw Slash IV, 7340 Twirling Foxflare IV, 7341 Flow: Foxflare Encore, 7364 Fan Kick, 7355 Twirling Retreat, 7365 Foxflare Ambush, 7347 Twirling Rhapsody III, 7344 Emberclaw Crush III, 7332 Emberclaw Torrent IV, 7363 Foxflare Stroke, 7353 Foxflare Fleche, 7352 Foxflare Cleave, 7364 Fan Kick, 7336 Emberclaw Slash IV, 7340 Twirling Foxflare IV, 7341 Flow: Foxflare Encore, 7355 Twirling Retreat, 7350 Emberclaw Finale III, 7347 Twirling Rhapsody III, 7363 Foxflare Stroke, 7353 Foxflare Fleche, 7245 Heavenly Return, 7196 Absolute: Spirit Swirl. 15.44 s, 1 175 298% damage, 76 111 %/s (made again on 2026-12-28: the game does not allow the start or a step of the earlier one, decision 0079).

## Differences

| what | reason | what was checked |
|---|---|---|
| The sheet counts every fan skill as Spiritforged, ours never | `mechanic` | its table "Spiritforge Damage Bonus" (x1.35 to x1.45) |
| 7353 Foxflare Fleche does a third of its damage after Emberclaw Torrent or Hazy Path | `not known` | a note of the sheet calls it a bug of the game; not looked for in the client |
| A, 7341 Flow: Foxflare Encore: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 7353 Foxflare Fleche: on cooldown, ready in 0.03 s; put a wait before it | `not known` | the cooldown of the tooltip, against our times of the steps before it; the player may be slower than our times. Since 2026-12-28 the app takes it as a use on cooldown, with no wait |
| 7365 Foxflare Ambush, row "Foxflare Ambush [Spiritforged] (cancelled)": sheet 15 217%, ours 10 869% | `mechanic` | x1.4: Spiritforged |
| 7353 Foxflare Fleche, row "Foxflare Fleche [Spiritforged]": sheet 8 523%, ours 6 088% | `mechanic` | 1.4 times the tooltip; x1.4: Spiritforged |
| 7352 Foxflare Cleave, row "Foxflare Cleave [Spiritforged]": sheet 12 360%, ours 8 524% | `mechanic` | x1.45: Spiritforged |
| 7347 Twirling Rhapsody III, row "Twirling Rhapsody [Spiritforged]": sheet 14 106%, ours 10 449% | `mechanic` | x1.35: Spiritforged |
| 7340+7341 Twirling Foxflare IV, row "Twirling Foxflare + Encore [Spiritforged]": sheet 31 310%, ours 12 735% | `mechanic` | 12 735% of Twirling Foxflare, and 18 575% of Encore: 5 hits of 2972%, x1.25 for Spiritforged; the app has nothing for Encore |
| 7344 Emberclaw Crush III, row "Emberclaw Crush (2) from Fleche": sheet 16 520%, ours 22 026% | `cut short` | the sheet counts 2 of 2 hits of 8260%: its row leaves the skill early |
| 7332 Emberclaw Torrent IV, row "Emberclaw Torrent (3)": sheet 16 274%, ours 35 262% | `cut short` | the sheet counts 2 of 2 hits of 8137%: its row leaves the skill early |
| 7363 Foxflare Stroke, row "Foxflare Stroke [Spiritforged]": sheet 13 356%, ours 13 356% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 12 of 23 within 10%; most apart: Emberclaw Crush (sheet 0.92 s, ours 3.08 s), Foxflare Ambush [Spiritforged] (cancelled) (sheet 0.62 s, ours 1.95 s), Foxflare Cleave [Spiritforged] (sheet 0.40 s, ours 0.62 s), Foxflare Stroke [Spiritforged] (sheet 0.55 s, ours 0.37 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 9 of the 11. All are in the table of times of the overview |
| B, time of a step: 7 of 11 within 10%; most apart: Foxflare Cleave [Spiritforged] (sheet 0.40 s, ours 1.80 s), Foxflare Ambush [Spiritforged] (cancelled) (sheet 0.62 s, ours 0.76 s), Foxflare Stroke (1) [Spiritforged] (sheet 0.30 s, ours 0.37 s), Foxflare Cleave [Spiritforged] (sheet 0.40 s, ours 0.46 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 4. All are in the table of times of the overview |
| 7364 Fan Kick: we repeat it, no player does | `our search` | cooldown 5 s, 6 848% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 7166 Absolute: Charm Mastery | 7 310 | 2 088 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| There is no table of the damage of a line in the client, so the added damage can only come from the sheet or from a test | files | checked for client 3561 |
| Borsty's combo goes from an Emberclaw skill to a fan skill and back in the same pass | player | S204, 2025-10-06 |

**C**, Borsty, S204, in keys: W+RMB, RMB, S+RMB, Q, LMB, S+F, Shift+Q, Shift+F, A/D+RMB, Shift+RMB, S+E, and again.

The combos of this page scored again with the app of 2026-12-27: A 23.93 s, 56 153 %/s (1 break); B 11.39 s, 56 203 %/s; Ours, made again on 2026-12-28, 15.44 s, 76 111 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: the factors, by a test (question 14).

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| Spiritforged damage: Cleave x1.45, Fleche and Ambush x1.4, Rhapsody x1.35, Encore x1.25; the same damage for Stroke, Fan Kick, Retreat and Twirling Foxflare | sheet | S71, by Netherax. It answers question 14 as far as players go |
| It comes from Hazy Path, Foxflare Charge and the five Emberclaw skills; it is lost by a dash, by waiting and by changing weapon, and kept through skills on cooldown | player | S232; it agrees with our rule |
| Each Spiritforged skill gives Magic AP, three times at most | player | S232 |
| A fault of the game: Spiritforged Fleche does a third of its damage after Emberclaw Torrent or Hazy Path. Ambush cannot cut Encore short: 2 s more | sheet | S71 |
| On cooldown Fleche, Rhapsody and Ambush do 50% | sheet | S71 |
| Emberclaw Crush skips its first attack after many skills | sheet | S71 |
| One fan skill with a slow start comes out at once after RMB | player | S266, 2026-08-25; the skill's name was unclear in the captions |

**In the app**: since 2026-12-28 the fan skills count with Spiritforging, by the starts of the files and the factors of the sheet. Combo A gives 61 479 %/s against 56 153, B 61 110 against 56 203, and the best of the generator at 10 s 78 570 against 73 985 (`computed`). Later the same day Fleche, Rhapsody and Ambush could also be used on cooldown, for 50%: the best at 10 s gives 80 828 %/s against 78 570, with Fleche five times, and combo A, whose third Fleche needed a wait before, 57 763 against 54 134 (`computed`). The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: nothing that keeps it from being built.

## Open questions

- The added damage: only the sheet gives it (x1.45 for Cleave).
- No second player was found.

For the game (a test by the owner):

- Maegu Awakening: how much more damage does Foxflare Cleave do while Spiritforged?
