# Maegu Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Illusory double

| field | value |
|---|---|
| kind | `state` |
| built by, how much | Bared Claws, Soul Tear, or Flower Shroud forward (passive 7312) |
| most, and how long | 1 at a time; how long: `unverified` |
| what it changes | nothing in damage: a key changes places with the double |
| used up or runs out | changing places |
| when it does not work | at the start of Soul Tear and Foxflare |
| what the app does today | not counted; no damage |
| source of each value | tooltip of 7312 |

## Combos

Both are from the class sheet (S71), by its author. The sheet has a third for Black Spirit's Rage (row 11). No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Long Combo | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1F6D6zCWd7w0hgTnKrtvrPxVEqMj5qT2-sXdbXvXc1UQ/edit), tab `25/6/26`, row 9 | tab dated 25/6/26 | 16.67 s | 420 180% base, 1 166 175% with critical hits | sure: the author wrote it in a note |
| **B** | Medium Combo | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1F6D6zCWd7w0hgTnKrtvrPxVEqMj5qT2-sXdbXvXc1UQ/edit), tab `25/6/26`, row 10 | tab dated 25/6/26 | 8.22 s | 219 752% base, 612 548% with critical hits | sure: the author wrote it in a note |

**A**: 7252 Prime: Nukduri Dance, 7297 Prime: Flower Shroud IV, 7284 Prime: Foxspirit: Tag, 7285 Prime: Spirited Away, 7303 Prime: Petal Play III, 7245 Heavenly Return, 7280 Prime: Heavenward Dance, 7306 Prime: Spirit Swirl III, 7293 Prime: Foxflare IV, 7297 Prime: Flower Shroud IV, 7284 Prime: Foxspirit: Tag, 7217 Absolute: Charmed, 7285 Prime: Spirited Away, 7303 Prime: Petal Play III, 7245 Heavenly Return, 7280 Prime: Heavenward Dance, 7289 Prime: Bristling Sparks IV.

**B**: 7297 Prime: Flower Shroud IV, 7284 Prime: Foxspirit: Tag, 7252 Prime: Nukduri Dance, 7285 Prime: Spirited Away, 7303 Prime: Petal Play III, 7280 Prime: Heavenward Dance, 7306 Prime: Spirit Swirl III, 7293 Prime: Foxflare IV.

**Ours**, the best of the generator at 16 s, "Most damage", default Parameters: 7252 Prime: Nukduri Dance, 7284 Prime: Foxspirit: Tag, 7306 Prime: Spirit Swirl III, 7280 Prime: Heavenward Dance, 7285 Prime: Spirited Away, 7303 Prime: Petal Play III, 7281 Prime: Bared Claws, 7284 Prime: Foxspirit: Tag, 7289 Prime: Bristling Sparks IV, 7217 Absolute: Charmed, 7293 Prime: Foxflare IV, 7280 Prime: Heavenward Dance, 7285 Prime: Spirited Away, 7303 Prime: Petal Play III, 7297 Prime: Flower Shroud IV, 7306 Prime: Spirit Swirl III. 16.39 s, 1 331 763% damage, 81 265 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 7293 Prime: Foxflare IV: cannot follow Prime: Spirit Swirl III (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 7297 Prime: Flower Shroud IV, row "Flower Shroud (1) Forward": sheet 9 768%, ours 22 790% | `cut short` | the sheet counts 1 of 1 hits of 3256%, 1 of 2 hits of 6511%: its row leaves the skill early |
| 7306 Prime: Spirit Swirl III, row "Spirit Swirl": sheet 56 772%, ours 56 772% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 10 of 17 within 10%; most apart: Bristling Sparks (sheet 2.33 s, ours 5.91 s), Spirit Swirl (sheet 2.15 s, ours 1.08 s), Flower Shroud (1) Forward (sheet 0.45 s, ours 1.07 s), Foxflare (sheet 0.92 s, ours 1.17 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 6 of the 7. All are in the table of times of the overview |
| B, time of a step: 4 of 8 within 10%; most apart: Foxflare (sheet 0.92 s, ours 2.35 s), Spirit Swirl (sheet 2.15 s, ours 1.08 s), Flower Shroud (1) Forward (sheet 0.45 s, ours 1.07 s), Foxspirit Tag (Cancelled) (sheet 0.50 s, ours 0.78 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 4. All are in the table of times of the overview |
| 7281 Prime: Bared Claws: we repeat it, no player does | `our search` | cooldown 4 s, 4 116% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 7166 Absolute: Charm Mastery | 7 310 | 2 088 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| No skill, way or attack asks for the double | files | `class_mechanics_facts.py`, STATES: none |
| The double is only a way to change places, behind the enemy | player | S169, 2026-09-16; agrees with the tooltip of 7312 |
| 7293 Prime: Foxflare can not follow 7306 Prime: Spirit Swirl at once: our data has no way from its pieces, while combos A and B do it | files | the score of A and B; their players may wait for the end |
| Never first: 7166, 7215 Flow: Nether River, 7228 Flow: Hanpuri, 7361 | files | `class_mechanics_facts.py`, FIRST |

The combos of this page scored again with the app of 2026-12-27: A 21.28 s, 62 554 %/s (1 break); B 9.50 s, 67 975 %/s (1 break); Ours 16.39 s, 81 265 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing for the mechanic.

## Open questions

- No second player was found.
