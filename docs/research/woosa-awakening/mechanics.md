# Woosa Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Sari Flowers

| field | value |
|---|---|
| kind | `mark` |
| built by, how much | 7686 Life Lure, 7689 Flow: Seocheon Field, 7685 Bloomburst, 7690 Bloom Deluge and 7688 Soul Cleanse plant them; Netherstrike, Perilous Waltz, Nether Blast and Mark of the Moon with 7692 |
| most, and how long | `unverified` |
| what it changes | each explodes by itself, after a time or when an enemy is near: 3005% x6 (Life Lure), 1537% x4 (Seocheon Field), 1537% x7 (Bloomburst), 1827% x6 (Bloom Deluge), Critical Hit Rate +40% (7692) |
| used up or runs out | the explosion; 7687 Perilous Waltz makes those of three skills explode at once |
| when it does not work | no enemy near |
| what the app does | counted as an attack of the skill that plants them: every hit for Life Lure, Bloomburst and Bloom Deluge; for Seocheon Field one flower where the sheet has two |
| source of each value | tooltips of 7685 to 7692 |

### Second Perilous Waltz

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | 7687 |
| most, and how long | 10 s |
| what it changes | it can be used once more |
| used up or runs out | the second use |
| when it does not work | the 10 s are over |
| what the app does | counted since 2026-12-28: within 10 s it can be used once more, on cooldown, for 3114% x2 |
| source of each value | tooltip of 7687; buffs 12381 and 12382 in groups 2335 and 2336 |

## Combos

Both are from the class sheet (S71), by its author. The sheet has more (rows 11 to 14): one of the class's Discord, counted over two rounds, so its order cannot be read; and three with flowers planted before the fight, 5.3 to 6.1 s and up to 85 939 %/s. No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Example Combo (single target) | hadercy | S71, [sheet](https://docs.google.com/spreadsheets/d/10SvC7Xq93_VoX2mL5QjNNHvml1v2i08oAYgix1r65iM/edit), tab `PvE`, row 9 | the tab has no date; read 2026-12-25 | 8.27 s | 230 214% base | sure: the author wrote it in a note |
| **B** | Example Combo (Blooming Death) | hadercy | S71, [sheet](https://docs.google.com/spreadsheets/d/10SvC7Xq93_VoX2mL5QjNNHvml1v2i08oAYgix1r65iM/edit), tab `PvE`, row 10 | the tab has no date; read 2026-12-25 | 7.58 s | 188 479% base, 509 852% with critical hits | sure: the author wrote it in a note |

**A**: 7716 Sahee's Descent III, 7690 Bloom Deluge, 7685 Bloomburst, 7686 Life Lure, 7689 Flow: Seocheon Field, 7697 Flow: River's End, 7708 Soul Shower III, 7709 Flow: Soul Shock, 7680 Inkstroke, 7597 Absolute: Sagoonja: Chrysanth.

**B**: 7686 Life Lure, 7689 Flow: Seocheon Field, 7716 Sahee's Descent III, 7709 Flow: Soul Shock, 7690 Bloom Deluge, 7685 Bloomburst, 7696 Blooming Death IV, 7697 Flow: River's End.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 7688 Soul Cleanse, 7708 Soul Shower III, 7716 Sahee's Descent III, 7686 Life Lure, 7685 Bloomburst, 7680 Inkstroke, 7597 Absolute: Sagoonja: Chrysanth, 7573 Absolute: Flutter Kick. 9.04 s, 527 625% damage, 58 348 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| Flowers planted before the fight are worth 67 233 to 85 939 %/s | `mechanic` | rows 10 and 13 of the sheet: the same skills, with the first four outside the time |
| 7709 Flow: Soul Shock and 7697 Flow: River's End have no time in our data | `our data` | flows with a damage of their own in the tooltip of the skill before |
| A, 7697 Flow: River's End: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 7709 Flow: Soul Shock: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| 7690+7685+7686+7689 Bloom Deluge, row "Flower Chain reverse": sheet 77 564%, ours 62 325% | `our data` | the sheet counts the 6 hits of the flowers (1827%), the app 1 |
| 7697 Flow: River's End, row "Flow: River's End": sheet 21 534%, ours 21 534% | none any more | put right since the page was written (#118 to #128) |
| 7709 Flow: Soul Shock, row "Flow: Soul Shock": sheet 18 262%, ours 18 262% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 0 of 4 within 10%; most apart: A: Sagoonja: Chyrsanth (sheet 0.63 s, ours 4.06 s), Sahee's Descent (sheet 1.48 s, ours 2.07 s), Soul Shower (sheet 1.92 s, ours 2.11 s), Inkstroke (sheet 0.47 s, ours 0.59 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 4. All are in the table of times of the overview |
| 7689 Flow: Seocheon Field, row "Flow: Seocheon Field": sheet 19 020%, ours 12 872% | `mechanic` | 4 hits of 1681% (tooltip: 2) and 8 hits of 1537% (tooltip: 4); the sheet counts two flowers, 8 hits of 1537%; the app one |
| 7690 Bloom Deluge, row "Bloom Deluge": sheet 19 872%, ours 19 916% | none any more | put right since the page was written (#118 to #128) |
| 7696 Blooming Death IV, row "Blooming Death": sheet 33 495%, ours 43 065% | `cut short` | the sheet counts 3 hits of 4785% (at most 3), 4 hits of 4785% (at most 4): its row leaves the skill early |
| B, time of a step: 1 of 6 within 10%; most apart: Blooming Death (sheet 2.23 s, ours 4.06 s), Life Lure (medium) (sheet 0.93 s, ours 1.48 s), Sahee's Descent (sheet 1.48 s, ours 1.87 s), Flow: Seocheon Field (sheet 0.55 s, ours 0.73 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 5. All are in the table of times of the overview |
| 7689 Flow: Seocheon Field: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 7 s, 12 872% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 7517 Absolute: Fan Training | 8 224 | 4 112 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 7569 Absolute: Fandown | 8 614 | 5 742 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7573 Absolute: Flutter Kick | 7 864 | 3 932 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7565 Absolute: Pummel | 8 768 | 4 384 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7722 Souldance V | 14 540 | 2 908 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| No attack and no way into a skill asks whether a flower stands: flowers go off by themselves. So their damage belongs to the skill that plants them | files | attack events and ways of 7685 to 7690 |
| Flowers, hits and damage: 7686 3005% x6, 7689 1537% x4, 7685 1537% x7, 7690 1827% x6 | tooltip | 2026-12-24 |
| 7692 plants a flower of 1537% x4 with the 2nd attack of 7705, with 7687, with the 2nd attack of 7701 and with 7712, on use, when the skill is off cooldown | tooltip, files | summon 60207 |
| 7687 opens a second use for 10 s: 3114% x2, a line of its own. On cooldown it has a third, weaker one | files | buff 12381; lines 2 and 3 of 7687 |
| Sahee's Descent (Shift+RMB) opens, and Bloom Deluge and Bloomburst are each held or pressed twice in a row | player | S188, 2025-09-28 |

**C**, Borsty, S188, in keys: Shift+RMB, RMB, F, Shift+LMB, W+E (2), S+E (2), Shift+F, Space.

The combos of this page scored again with the app of 2026-12-27: A 12.83 s, 48 574 %/s; B 10.41 s, 51 359 %/s; Ours 9.04 s, 58 348 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: how many hits of a flower land on one enemy (the sheet counts all), and how long a flower waits with no enemy (question of plan 25).

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| Her damage depends on the flowers planted before the pull; they are 11 to 81% of the damage of a row | sheet | S71, by hadercy |
| 7687 Perilous Waltz sets off the flowers near it of 7686 Life Lure, 7689 Seocheon Field and 7685 Bloomburst | official | S231, 2025-08-28 |
| Flowers have critical rate +40% | official | S231, 2025-02-13 |
| 7696 Blooming Death loses its first 2 hits from close by; 7692 after 7712 Mark of the Moon used fast skips 2 hits | sheet | S71 |
| One skill (S + E) always counts as a back attack | player | S251, S252, both 2026 |
| The order is short and the same in three guides: Shift + RMB, RMB, E, W + RMB, RMB, W + E, E, S + E, Shift + E, Shift + LMB, Shift + F | player | S232; close to S251, S252 |

**In the app**: the flowers are counted with the skill that plants them, those of the Sari Flower too since 2026-12-28, and so is the second use of Perilous Waltz. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: nothing that keeps it from being built. How many flowers stand before a pull is the player's matter.

## Open questions

- How long a flower stays, and how many at once.
- No second player was found.

For the game (a test by the owner):

- Woosa Awakening: how long does a Sari Flower wait if no enemy comes, and is there a most?
