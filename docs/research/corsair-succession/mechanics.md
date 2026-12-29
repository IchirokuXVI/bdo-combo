# Corsair Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

**None.** Nothing that changes a combo was found: no buff, counter or form is asked for in the ways in. Looked at: all tooltips, passives, marker buffs and ways in of the client.
6700 No Mercy, Scallywags! and 6704 Pirate's Life For Me are Awakening skills, which Succession does not have ([decision 0088](../../../specs/decisions/0088-succession-has-no-awakening-skills.md)); the combos below that have 6704 were made before 2026-12-29.

## Combos

A and B are from the class sheet (S71); C is a second player, from a video older than a year.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Burst combo | Tyd / Resto | S71, [sheet](https://docs.google.com/spreadsheets/d/1rRm5LJ3HAAXcNsOslLMWbkyz1njnioJDMRBq568lvE8/edit), tab `29/10/26`, row 9 | tab dated 29/10/26 | 9.03 s | 776 907% with critical hits | sure: the author wrote it in a note |
| **B** | Main body combo ( then fill with rest ) | Tyd / Resto | S71, [sheet](https://docs.google.com/spreadsheets/d/1rRm5LJ3HAAXcNsOslLMWbkyz1njnioJDMRBq568lvE8/edit), tab `29/10/26`, row 10 | tab dated 29/10/26 | 5.92 s | 534 287% with critical hits | sure: the author wrote it in a note |
| **C** | BDO Corsair Succ PvE COMBO & ADDONS | Borsty | S153, [video](https://www.youtube.com/watch?v=GCvA7l5RqbU), description | 2025-09-20 | not given | not given | sure: written by the player |

**A**: 6668 Absolute: Overflow, 6731 Prime: Cap'n's Orders: Open Fire!, 6633 Prime: Storming Gale IV, 6518 Absolute: Crashing Wave, 6535 Absolute: Squall, 6736 Vigor Rush, 6652 Prime: Wave Pout, 6665 Absolute: Tide's Kiss, 6720 Wave Blast, 6629 Prime: Wave Lash IV, 6649 Prime: Mareca: Jet Stream, 6648 Prime: Mareca: Spiral Soak, 6722 Mareca: Spiral of Dreams.

**B**: 6668 Absolute: Overflow, 6731 Prime: Cap'n's Orders: Open Fire!, 6633 Prime: Storming Gale IV, 6518 Absolute: Crashing Wave, 6535 Absolute: Squall, 6736 Vigor Rush, 6652 Prime: Wave Pout, 6665 Absolute: Tide's Kiss, 6720 Wave Blast, 6629 Prime: Wave Lash IV.

**C**: 6633 Prime: Storming Gale IV, 6652 Prime: Wave Pout, 6651 Prime: Whirling Slash, 6646 Prime: Ocean's Pearl III, 6731 Prime: Cap'n's Orders: Open Fire!, 6651 Prime: Whirling Slash, 6629 Prime: Wave Lash IV, 6640 Prime: Wipe Out III, 6648 Prime: Mareca: Spiral Soak, 6651 Prime: Whirling Slash, 6650 Prime: Mareca: Whale Song.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. The first key, Q, has no sure skill and is left out.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 6704 Pirate's Life For Me, 6720 Wave Blast, 6652 Prime: Wave Pout, 6665 Absolute: Tide's Kiss, 6731 Prime: Cap'n's Orders: Open Fire!, 6629 Prime: Wave Lash IV, 6633 Prime: Storming Gale IV, 6646 Prime: Ocean's Pearl III, 6640 Prime: Wipe Out III, 6736 Vigor Rush, 6518 Absolute: Crashing Wave, 6535 Absolute: Squall, 6652 Prime: Wave Pout, 6665 Absolute: Tide's Kiss. 9.56 s, 840 182% damage, 87 870 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| C, 6651 Prime: Whirling Slash: on cooldown, ready in 2.13 s; put a wait before it | `not known` | the cooldown of the tooltip, against our times of the steps before it; the player may be slower than our times |
| 6736 Vigor Rush, row "vigor rush": sheet 15 706%, ours 21 989% | `cut short` | the sheet counts 2 of 2 hits of 7853%: its row leaves the skill early |
| 6629 Prime: Wave Lash IV, row "wave lash": sheet 31 086%, ours 31 086% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 5 of 7 within 10%; most apart: wave lash (sheet 0.73 s, ours 0.44 s), Prime cap'n orders (sheet 0.50 s, ours 0.57 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 1 of the 2. All are in the table of times of the overview |
| B, time of a step: 5 of 7 within 10%; most apart: wave lash (sheet 0.73 s, ours 2.17 s), Prime cap'n orders (sheet 0.50 s, ours 0.57 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 2. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Read again: no way in and no attack asks for a buff, a counter or a helper | files | ways in and conditions of every attack |
| Neither combo names helpers | player | S230, 2026-05-08; S153, 2025-09-20 |

**C**, Craftloveh, S230, 2026-05-08, in keys: S+C, RMB, Shift+LMB, S+LMB and its flow with LMB, Q, Shift+RMB, F, a skill on the hotkey, S+E, Shift+E, RMB, W+LMB, S+RMB.

**D**, Borsty, S153, in keys: Q, F, S+RMB, RMB, Shift+RMB, S+C, RMB, Shift+LMB, Shift+Q, S+E, RMB, Shift+E, and again.

The combos of this page scored again with the app of 2026-12-27: A 13.87 s, 63 240 %/s; B 7.84 s, 67 476 %/s; C 15.77 s, 46 569 %/s (1 break); Ours 9.56 s, 87 870 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing: still no mechanic. That 6700 and 6731 call helpers is not settled: neither guide uses them for that.

## Open questions

- Whether 6700 and 6731 call helpers whose damage our data does not count.
