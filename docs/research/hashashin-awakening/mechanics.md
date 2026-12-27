# Hashashin Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Sand Twisters

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 5598 Absolute: Aal's Breath leaves 5 twisters |
| most, and how long | 5 twisters, 10 s; 3 levels |
| what it changes | each attacks by itself: 800% x1, max 12 hits, at the lowest level, 1840% x1, max 12 hits, at the highest |
| used up or runs out | they move with Hourglass of Death, Purge and Arid Assault; those that meet become one of a higher level, which ends after its 12 hits |
| when it does not work | no enemy where they are |
| what the app does today | counted as one hit of each level (2 640% a use). The sheet of the Awakening counts 9600% for one twister at the lowest level with every hit, 28 800% for three; that of the Succession 22 080% (12 hits of the highest level) |
| source of each value | tooltip of 5598 |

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
| built by, how much | using 5604 Arid Assault |
| most, and how long | at once |
| what it changes | removes every buff of AP |
| used up or runs out | - |
| when it does not work | - |
| what the app does today | not counted; the skill is in no combo below |
| source of each value | tooltip of 5604 |

## Combos

Both are from the class sheet (S71), by its author; the second is named there after the class's Discord. No combo with an author of its own was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Short Standard DPS Combo with Double Dune | Doll / Menzies | S71, [sheet](https://docs.google.com/spreadsheets/d/1Ebaob8X7htLqGEHSjgxNdyM1v-zrEcxAjsY008mY6Kg/edit), tab `19/6/26 GL`, row 9 | tab dated 19/6/26 | 8.05 s | 247 654% base, 692 193% with critical hits | sure: the author wrote it in a note |
| **B** | Hash Discord Default Extended Combo | Doll / Menzies | S71, [sheet](https://docs.google.com/spreadsheets/d/1Ebaob8X7htLqGEHSjgxNdyM1v-zrEcxAjsY008mY6Kg/edit), tab `19/6/26 GL`, row 12 | tab dated 19/6/26 | 8.21 s | 235 700% base, 658 782% with critical hits | sure: the author wrote it in a note |

**A**: 5640 Dune Slash III, 5641 Flow: Dune Strike, 5644 Collapse III, 5649 Crown Kick, 6470 Silent Breach, 5650 Piercing Fang, 5647 Serpent's Coil III, 5637 Flow: Condemnation, 5710 Prophecy Blade, 5487 Aal's Command, 6470 Silent Breach, 5640 Dune Slash III, 5641 Flow: Dune Strike.

**B**: 6470 Silent Breach, 5649 Crown Kick, 5640 Dune Slash III, 5641 Flow: Dune Strike, 5644 Collapse III, 5650 Piercing Fang, 5647 Serpent's Coil III, 5637 Flow: Condemnation, 5636 Ensnaring Sands IV, 5710 Prophecy Blade, 5487 Aal's Command.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 5641 Flow: Dune Strike, 5644 Collapse III, 5649 Crown Kick, 5640 Dune Slash III, 5641 Flow: Dune Strike, 6470 Silent Breach, 5650 Piercing Fang, 5647 Serpent's Coil III, 5653 Flow: Voracity, 5636 Ensnaring Sands IV, 6470 Silent Breach, 6118 Sand Tornado. 10.41 s, 716 773% damage, 68 865 %/s (the same steps scored again on 2026-12-27) (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| Aal's Breath is in neither combo | `mechanic` | the author of the sheet calls the combo with every twister hit "theoretical" and the plain use of one twister useless since the change of the skill |
| 5647 Serpent's Coil III, row "Serpent's Coil Fast": sheet 64 970%, ours 50 175% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 5710 Prophecy Blade, row "Prophecy Blade Cancel": sheet 13 332%, ours 26 003% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 5487 Aal's Command, row "Aal's Command Short": sheet 13 032%, ours 24 616% | `cut short` | the sheet counts 2 of 2 hits of 6516%: its row leaves the skill early |
| A, time of a step: 5 of 13 within 10%; most apart: Flow: Dune Strike Fast (sheet 0.38 s, ours 2.27 s), Serpent's Coil Fast (sheet 2.30 s, ours 0.44 s), Prophecy Blade Cancel (sheet 0.36 s, ours 1.70 s), Aal's Command Short (sheet 0.46 s, ours 1.61 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 6 of the 8. All are in the table of times of the overview |
| 5636 Ensnaring Sands IV, row "Ensnaring Sands Short Fastest": sheet 32 348%, ours 39 160% | `cut short` | the sheet counts 2 of 2 hits of 3406%, 4 of 6 hits of 3406%, 2 of 2 hits of 5956%: its row leaves the skill early |
| B, time of a step: 3 of 11 within 10%; most apart: Aal's Command Short (sheet 0.46 s, ours 2.69 s), Serpent's Coil Fast (sheet 2.30 s, ours 0.44 s), Prophecy Blade Cancel (sheet 0.36 s, ours 1.70 s), Ensnaring Sands Short Fastest (sheet 1.35 s, ours 1.98 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 8. All are in the table of times of the overview |
| 5487 Aal's Command: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 7 s, 24 616% a use), and our three combos leave it out: the search ranks others higher |
| 5637 Flow: Condemnation: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 7 s, 18 810% a use), and our three combos leave it out: the search ranks others higher |
| 5710 Prophecy Blade: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 7 s, 26 003% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 5478 Absolute: Shamshir Training | 14 838 | 2 473 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| All five together: 12 hits of 1840% in 4.2 s | files | `sandstormsprit.ai`; the table on the page of the Succession |
| Aal's Breath is used whenever it is ready | player | S207, 2025-09-23 |

**C**, Borsty, S207, in keys: Aal's Breath whenever ready, S+RMB, S+F, Shift+F, Space (held for 2 skills), S+RMB, a dash, Shift+RMB, Shift+LMB, LMB, Q. To change weapon: Aal's Breath, LMB, C.

The combos of this page scored again with the app of 2026-12-27: A 11.09 s, 62 076 %/s; B 10.87 s, 60 031 %/s; Ours 10.41 s, 68 865 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing to ask. 5598 counts 9600% in the app (one small twister, 12 hits) for 22 080%.

## Open questions

- No second player with a name was found.
