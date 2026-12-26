# Maegu Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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
| what the app does today | not counted as a state: the app has one time and one damage for each skill |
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

**Ours**, the best of the generator at 16 s, "Most damage", default Parameters: 7366 Flow: Emberclaw Sweep, 7363 Foxflare Stroke, 7336 Emberclaw Slash IV, 7353 Foxflare Fleche, 7350 Emberclaw Finale III, 7364 Fan Kick, 7352 Foxflare Cleave, 7332 Emberclaw Torrent IV, 7347 Twirling Rhapsody III, 7344 Emberclaw Crush III, 7355 Twirling Retreat, 7363 Foxflare Stroke, 7387 Elvia: Twirling Bloom, 7340 Twirling Foxflare IV, 7353 Foxflare Fleche, 7364 Fan Kick, 7352 Foxflare Cleave, 7336 Emberclaw Slash IV, 7366 Flow: Emberclaw Sweep, 7332 Emberclaw Torrent IV, 7347 Twirling Rhapsody III, 7363 Foxflare Stroke, 7355 Twirling Retreat, 7350 Emberclaw Finale III, 7364 Fan Kick, 7353 Foxflare Fleche, 7245 Heavenly Return, 7196 Absolute: Spirit Swirl. 15.97 s, 1 182 720% damage, 74 082 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| The sheet counts every fan skill as Spiritforged, ours never | `mechanic` | its table "Spiritforge Damage Bonus" (x1.35 to x1.45) |
| 7353 Foxflare Fleche does a third of its damage after Emberclaw Torrent or Hazy Path | `not known` | a note of the sheet calls it a bug of the game; not looked for in the client |
| A, 7341 Flow: Foxflare Encore: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 7353 Foxflare Fleche: on cooldown, ready in 0.03 s; put a wait before it | `not known` | the cooldown of the tooltip, against our times of the steps before it; the player may be slower than our times |
| 7365 Foxflare Ambush, row "Foxflare Ambush [Spiritforged] (cancelled)": sheet 15 217%, ours 10 869% | `mechanic` | x1.4: Spiritforged |
| 7353 Foxflare Fleche, row "Foxflare Fleche [Spiritforged]": sheet 8 523%, ours 6 088% | `mechanic` | 1.4 times the tooltip; x1.4: Spiritforged |
| 7352 Foxflare Cleave, row "Foxflare Cleave [Spiritforged]": sheet 12 360%, ours 8 524% | `mechanic` | x1.45: Spiritforged |
| 7347 Twirling Rhapsody III, row "Twirling Rhapsody [Spiritforged]": sheet 14 106%, ours 10 449% | `mechanic` | x1.35: Spiritforged |
| 7340+7341 Twirling Foxflare IV, row "Twirling Foxflare + Encore [Spiritforged]": sheet 31 310%, ours 12 735% | `mechanic` | 12 735% of Twirling Foxflare, and 18 575% of Encore: 5 hits of 2972%, x1.25 for Spiritforged; the app has nothing for Encore |
| 7344 Emberclaw Crush III, row "Emberclaw Crush (2) from Fleche": sheet 16 520%, ours 22 026% | `cut short` | the sheet counts 2 of 2 hits of 8260%: its row leaves the skill early |
| 7332 Emberclaw Torrent IV, row "Emberclaw Torrent (3)": sheet 16 274%, ours 18 988% | `cut short` | the sheet counts 2 of 2 hits of 8137%: its row leaves the skill early |
| 7363 Foxflare Stroke, row "Foxflare Stroke [Spiritforged]": sheet 13 356%, ours 6 678% | `our data` | the sheet counts every hit of the tooltip; the app has fewer hits |
| A, time of a step: 12 of 23 within 10%; most apart: Emberclaw Crush (sheet 0.92 s, ours 3.08 s), Foxflare Ambush [Spiritforged] (cancelled) (sheet 0.62 s, ours 1.95 s), Foxflare Cleave [Spiritforged] (sheet 0.40 s, ours 0.62 s), Foxflare Stroke [Spiritforged] (sheet 0.55 s, ours 0.37 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 9 of the 11. All are in the table of times of the overview |
| B, time of a step: 7 of 11 within 10%; most apart: Foxflare Cleave [Spiritforged] (sheet 0.40 s, ours 1.80 s), Foxflare Ambush [Spiritforged] (cancelled) (sheet 0.62 s, ours 0.76 s), Foxflare Stroke (1) [Spiritforged] (sheet 0.30 s, ours 0.37 s), Foxflare Cleave [Spiritforged] (sheet 0.40 s, ours 0.46 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 4. All are in the table of times of the overview |
| 7364 Fan Kick: we repeat it, no player does | `our search` | cooldown 5 s, 6 848% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 7170 Absolute: Bared Claws | 2 952 | 1 476 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7166 Absolute: Charm Mastery | 7 310 | 2 088 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 7332 Emberclaw Torrent IV | 35 262 | 18 988 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7364 Fan Kick | 15 978 | 6 848 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7363 Foxflare Stroke | 13 356 | 6 678 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7361 Foxtail Fans Mastery V | 8 072 | 2 018 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 7222 Absolute: Lurking Claws | 7 770 | 2 590 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Open questions

- The added damage: only the sheet gives it (x1.45 for Cleave).
- No second player was found.

For the game (a test by the owner):

- Maegu Awakening: how much more damage does Foxflare Cleave do while Spiritforged?
