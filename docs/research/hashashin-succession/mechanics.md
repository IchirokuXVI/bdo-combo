# Hashashin Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Sand Twisters

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 5667 Prime: Aal's Breath leaves 5 twisters |
| most, and how long | 5 twisters, 10 s; 3 levels |
| what it changes | each attacks by itself: 800% x1, max 12 hits, at the lowest level, 1840% x1, max 12 hits, at the highest |
| used up or runs out | they move with Hourglass of Death, Purge and Arid Assault; those that meet become one of a higher level, which ends after its 12 hits |
| when it does not work | no enemy where they are |
| what the app does today | counted as one hit of each level (2 640% a use). The sheet of the Awakening counts 9600% for one twister at the lowest level with every hit, 28 800% for three; that of the Succession 22 080% (12 hits of the highest level) |
| source of each value | tooltip of 5667 |

**One big twister or five small ones** (2026-12-26). There are three levels, and all five in one place always give the highest (the owner, from the game). By `sandstormsprit.ai` and its attacks in the installed client, for the version with 5 twisters:

| | hits | damage on one enemy, `computed` |
|---|---|---|
| all five together | 12 of 1840% in 4.2 s, then it is gone | 22 080% |
| three or four together | 12 of 1200% | 14 400%, and what the others do |
| two together | 12 of 800% | 9600%, and what the others do |
| five apart | groups of 3 hits of 800%, with about 3 s of waiting and moving between groups: about 6 hits each in 10 s | about 24 000% if every group hits, which is unlikely: each moves 300 to 800 units in a random direction before it attacks |

So put all five together: about the same damage as the best case of five apart, in less than half the time and in one place. One use of Hourglass of Death, Purge or Arid Assault is enough: one twister is the main one, and the others run to it and disappear into it. The time between groups is our reading of the script, `unverified` in the game.

No guide that we read says which is better: the two pages of BDO Class Hub for Hashashin give no advice on it (read 2026-12-26). The sheet of the Succession counts the merged one, 22 080%.

### Way of Aal

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | using Paradise Surge (5701, a passive) |
| most, and how long | 8 s |
| what it changes | a second Paradise Surge on cooldown is not shorter, has Super Armor and is invincible; 300 stamina for each attack |
| used up or runs out | the second Paradise Surge |
| when it does not work | not learned |
| what the app does today | not counted; it gives movement and protection, no damage |
| source of each value | tooltip of 5701; buff 18100 in group 2171 |

### Arid Assault takes the AP away

| field | value |
|---|---|
| kind | `toggle` |
| built by, how much | using 5702 Succession: Arid Assault on cooldown |
| most, and how long | at once |
| what it changes | removes every buff of AP |
| used up or runs out | - |
| when it does not work | the skill is off cooldown |
| what the app does today | not counted; the skill is in no combo below |
| source of each value | tooltip of 5702 |

## Combos

Both are from the class sheet (S71), by its author. The sheet has a third with Aal's Breath (row 10), the only one that uses the twisters: 82 147 %/s against 80 948 of A.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Full Combo (Descent & Dominion Slash) | Alec | S71, [sheet](https://docs.google.com/spreadsheets/d/160JhRFpS_wMPwEw1vGQApThALkis4IOtcqY1NXBWRFw/edit), tab `Live 06-25-2026 DPS`, row 9 | tab dated 06-25-2026 | 8.05 s | 233 142% base, 651 632% with critical hits | sure: the author wrote it in a note |
| **B** | Burst Combo | Alec | S71, [sheet](https://docs.google.com/spreadsheets/d/160JhRFpS_wMPwEw1vGQApThALkis4IOtcqY1NXBWRFw/edit), tab `Live 06-25-2026 DPS`, row 12 | tab dated 06-25-2026 | 4.32 s | 146 808% base, 410 328% with critical hits | sure: the author wrote it in a note |

**A**: 5493 Absolute: Hourglass of Death, 5673 Prime: Purge III, 5676 Prime: Sand Slicer III, 5679 Prime: Ridge Reaver III, 5669 Prime: Dune Slash, 5666 Prime: Aal's Dominion, 5487 Aal's Command, 5683 Prime: Chosen Blade IV, 5676 Prime: Sand Slicer III, 5691 Prime: Descent IV, 5711 Dominion Slash, 5665 Prime: Piercing Tornado.

**B**: 5673 Prime: Purge III, 5676 Prime: Sand Slicer III, 5679 Prime: Ridge Reaver III, 5669 Prime: Dune Slash, 5666 Prime: Aal's Dominion, 5691 Prime: Descent IV, 5710 Prophecy Blade, 5487 Aal's Command.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 5666 Prime: Aal's Dominion, 5487 Aal's Command, 5676 Prime: Sand Slicer III, 5669 Prime: Dune Slash, 5679 Prime: Ridge Reaver III, 5673 Prime: Purge III, 5683 Prime: Chosen Blade IV, 5691 Prime: Descent IV, 5676 Prime: Sand Slicer III, 5665 Prime: Piercing Tornado, 5666 Prime: Aal's Dominion, 6137 Elvia: Twisted Authority, 6118 Sand Tornado. 10.35 s, 730 768% damage, 70 629 %/s (the same steps scored again on 2026-12-27) (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| 5669 Prime: Dune Slash, row "Duneslash (Cancelled)": sheet 15 729%, ours 20 818% | `cut short` | the sheet counts 1 of 1 hits of 5089%, 2 of 2 hits of 5320%: its row leaves the skill early |
| 5487 Aal's Command, row "Aal's Command (Last Hit)": sheet 13 032%, ours 24 616% | `cut short` | the sheet counts 2 of 2 hits of 6516%: its row leaves the skill early |
| A, time of a step: 7 of 12 within 10%; most apart: Piercing Tornado (sheet 0.78 s, ours 3.29 s), Hourglass of Death (Attack) (sheet 0.20 s, ours 2.05 s), Descent (sheet 1.37 s, ours 1.65 s), Duneslash (Cancelled) (sheet 0.50 s, ours 0.38 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 5. All are in the table of times of the overview |
| 5710 Prophecy Blade, row "Prophecy Blade (1st Hit)": sheet 14 337%, ours 26 003% | `cut short` | the sheet counts 3 of 3 hits of 4779%: its row leaves the skill early |
| B, time of a step: 2 of 8 within 10%; most apart: Aal's Command (Last Hit) (sheet 0.43 s, ours 2.69 s), Prophecy Blade (1st Hit) (sheet 0.42 s, ours 1.70 s), Purge (Fast Cast) (sheet 0.38 s, ours 0.84 s), Descent (sheet 1.37 s, ours 1.65 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 6. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 5478 Absolute: Shamshir Training | 14 838 | 2 473 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The twisters are those of the Awakening, with the same levels and times | files | 5667 and 5598 call the same helper |
| Aal's Breath opens the combo and is used whenever it is ready | player | S217, 2025-09-23 |

**C**, Borsty, S217, in keys: Aal's Breath, W+F, Shift+F, LMB, Shift+LMB, Shift+RMB, C, Space, S+RMB, Shift+Q, LMB, Shift+X, RMB, then Shift+C or Shift+E, one in each pass.

The combos of this page scored again with the app of 2026-12-27: A 12.59 s, 59 392 %/s; B 8.68 s, 58 809 %/s; Ours 10.35 s, 70 629 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing to ask.

## Open questions

- No second player was found.
