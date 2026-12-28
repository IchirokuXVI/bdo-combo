# Shai Talent: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### We're Gonna Win!

| field | value |
|---|---|
| kind | `toggle` |
| built by, how much | 6471 |
| most, and how long | 10 min |
| what it changes | her songs change: an area in front or at the aim; Forest's Echo, Earth's Tremble and Sun's Fury let her move |
| used up or runs out | using it again |
| when it does not work | - |
| what the app does | not counted; the damage is the same |
| source of each value | tooltip of 6471; buff 18483 in group 2186 |

### Go! repeats One-Two-Three

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | 4204 Go! after the first part of 3866 One-Two-Three |
| most, and how long | at once |
| what it changes | the 3rd attack of One-Two-Three again, max 9 hits, before the skill ends |
| used up or runs out | - |
| when it does not work | after another part |
| what the app does today | 4204 counts 9 x 6595% = 59 355%, out of 3866 only. The generator never starts a combo with it or puts it after a wait; the builder warns ([`dps-method.md`](../../../specs/dps-method.md), "What can start a combo") |
| source of each value | tooltip of 4204; notes of the sheet |

## Combos

A and B are from the class sheet (S71), by one author; C is from another player. In A and B "One-Two-Three Part 1 -> Go!" is used three times in a row; A's formula names it once.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Default Dehkia Olun Combo (With Tuck-and-Roll) | Resto | S71, [sheet](https://docs.google.com/spreadsheets/d/12-yER4G7AE9dXPWOweShstTw_2RB7AYeqHKxZfCaQmo/edit), tab `DPS`, row 10 | the tab has no date; read 2026-12-25 | 8.63 s | 815 335% with critical hits | sure: the author wrote it in a note |
| **B** | Dehkia Olun Combo for maximum usage of Self Buff | Resto | S71, [sheet](https://docs.google.com/spreadsheets/d/12-yER4G7AE9dXPWOweShstTw_2RB7AYeqHKxZfCaQmo/edit), tab `DPS`, row 11 | the tab has no date; read 2026-12-25 | 9.70 s | 947 643% with critical hits | sure: the author wrote it in a note |
| **C** | BDO Shai PvE COMBO & ADDONS | Borsty | S121, [video](https://www.youtube.com/watch?v=VTrUHvVUPiQ), description | 2025-10-12 | not given | not given | sure: written by the player |

**A**: 3859 Tuck-and-Roll, 3869 Hop-Three III, 3874 Kwik-Two V, 3866 One-Two-Three V, 4204 Go!.

**B**: 3859 Tuck-and-Roll, 3869 Hop-Three III, 3874 Kwik-Two V, 3866 One-Two-Three V, 4204 Go!, 3866 One-Two-Three V, 4204 Go!, 3866 One-Two-Three V, 4204 Go!, 3866 One-Two-Three V, 4616 Twirl-Boom!, 3884 Eat This! VI.

**C**: 3859 Tuck-and-Roll, 3869 Hop-Three III, 3874 Kwik-Two V, 6767 Try This!, 4616 Twirl-Boom!, 3884 Eat This! VI, 3866 One-Two-Three V, 3878 Twirl-Three IV.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. Which skill Shift+LMB is, is `unverified` (6767 taken).

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 4616 Twirl-Boom!, 3869 Hop-Three III, 3878 Twirl-Three IV, 3874 Kwik-Two V, 3869 Hop-Three III, 3878 Twirl-Three IV, 4616 Twirl-Boom!, 3889 Go Away III. 8.93 s, 564 383% damage, 63 201 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| "One-Two-Three Part 1 -> Go!", three times in a row, is the heart of both combos of the sheet; the app can do it once | `our engine` | after the first time 3866 is on cooldown, ready in 2.31 s, and the app did not use a skill on cooldown (N4). It does since 2026-12-28 |
| A, 3859 Tuck-and-Roll: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| B, 3866 One-Two-Three V: on cooldown, ready in 2.31 s; put a wait before it (three times) | `our engine` | the players use its first part three times in a row through Go! |
| A, time of a step: 0 of 2 within 10%; most apart: Kwik-Two (sheet 0.78 s, ours 1.09 s), Hop-Three (sheet 0.77 s, ours 0.96 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 2. All are in the table of times of the overview |
| B, time of a step: 0 of 4 within 10%; most apart: Eat This! (sheet 0.43 s, ours 2.97 s), Kwik-Two (sheet 0.78 s, ours 1.09 s), Hop-Three (sheet 0.77 s, ours 0.96 s), Twirl-Boom! (sheet 0.43 s, ours 0.56 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 4. All are in the table of times of the overview |
| 3866 One-Two-Three V: in all the combos, in none of our three | `our search` | it hits in our engine (cooldown 5 s, 21 574% a use), and our three combos leave it out: the search ranks others higher |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| 4204 used after the first throw of 3866 leads to pieces of their own (`QTE_`) that do the third attack, 6595%, up to 9 hits | files | attack line 3 of 3866 in the `QTE_` pieces |
| Those pieces also exist in a version for the use on cooldown, so Go! does not clear the cooldown of 3866 | files | `_Cool` pieces beside them |
| The first two throws can be repeated with W, LMB, RMB, without the wind-up and the third attack | player | S199, 2021-04-28, from before the change of 2021-05-26 that made the third attack much stronger: its author says it is then only for enemies in front. Likely out of date |
| Space gives an AP buff once there are 30 leaf stacks, in a fight | player | S121, 2025-10-12 |

**D**, Borsty, S121, in keys: W+F, S+LMB, S+RMB, Shift+LMB, Shift+Z, LMB+RMB, RMB (1 hit, then Q or E), Shift+RMB.

The combos of this page scored again with the app of 2026-12-27: A 7.57 s, 53 000 %/s (1 break); B 23.77 s, 42 827 %/s (4 breaks); C 10.47 s, 46 716 %/s (1 break); Ours 8.93 s, 63 201 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: the damage of a use of One-Two-Three on cooldown (question 31), and a time for 3859 in our data. The leaf stacks were not found in our data of the class: which skill Space is there is unverified.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| 4204 Go! 6595% x9 (59 355%), only during the first part of 3866 One-Two-Three, which does 3082% x7 by the sheet | sheet | S71 |
| One-Two-Three into Go! three times, in 388 to 405 frames, all three at full damage, though 3866 has 5 s of cooldown | sheet | S71. It answers question 31 as far as players go |
| With Eat This! locked, Go! can be repeated without any key to cancel; before, each needed one | player | S258, 2026-09-29 |
| Combo: Tuck-and-Roll, Hop-Three, Kwik-Two, then One-Two-Three into Go! as often as wanted | player | S258; the same in S71 |
| Another player has no fixed order: whatever is ready, and Tuck-and-Roll often for attack speed +20% | player | S259, 2026-07-28 |
| The songs' AP buff (+40) and Outta My Way! (+32 with 3 leaves) do not add up: the songs' one counts | player | S259 |
| Damage Reduction -20 of her skill does not add up with that of add-ons | player, after tests | S258 |
| At most 30 Florin's Leaves; songs and Sun's Fury every 60 s | official; player | S231; S232 |

**In the app**: since 2026-12-28 Go! has its damage, and One-Two-Three can be used again on cooldown at its full damage, as the sheet counts it. Out of Go! itself the files lead into its second throw only, so another skill comes between two of its first throws. Combo B gives 44 495 %/s, and the best of the generator at 10 s 79 494 against 69 931 (`computed`). The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: nothing that keeps it from being built. A check in the game that the second Go! has full damage would still be good (question 31).

## Open questions

- Whether Go! resets the cooldown of One-Two-Three.

For the game (a test by the owner):

- Shai: after One-Two-Three (part 1) and Go!, can you use One-Two-Three again at full damage, or does it do its cooldown damage?
