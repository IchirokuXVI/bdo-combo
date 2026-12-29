# Nova Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Thornwood Guard

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 5988 Prime: Passed Pawn (3 s); how many at once: `unverified` |
| most, and how long | 30 s, and each command makes it longer, up to 2 min |
| what it changes | 13 skills give an order to the guards: each guard adds its own attack, 774% (Passed Pawn's damage), x2 for some skills, up to 3 hits for others |
| used up or runs out | ends by itself |
| when it does not work | no guard is out |
| what the app does today | their hits count since 2026-12-28 and their All Damage Reduction -20 for 10 s since 2026-12-29. The sheet has a column for the guards: 1548% for most skills, up to 9288% for Entangling Icy Thorns, Frozen Darkness and Queen's Gambit |
| source of each value | tooltips of 5988, 5932, 5967, 5958, 5964, 5969, 5970, 5971, 5974, 5975, 5999 and 5859 |

### Axian

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 5996 Prime: King of the Dead (5 s), or 5971 Prime: Icy Prison |
| most, and how long | 1 hour |
| what it changes | attacks with 9 of the same skills; each command takes 80 SP |
| used up or runs out | ends by itself |
| when it does not work | Nova's health is below 40%: he attacks by himself |
| what the app does today | counted, 2604% for each command as in the sheet; his All Damage Reduction -20 for 10 s is the guards', and counts once |
| source of each value | tooltip of 5996 |

### Quoratum's Protection with guards

| field | value |
|---|---|
| kind | `state` |
| built by, how much | guards are out and 5976 is used |
| most, and how long | 10 s |
| what it changes | All Damage Reduction +50 |
| used up or runs out | runs out |
| when it does not work | no guard is out |
| what the app does today | not counted; no damage |
| source of each value | tooltip of 5976 |

## Combos

A is from the class sheet (S71), whose player is named in the row; B is from another player.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Strega Combo | Vollkornbeet | S71, [sheet](https://docs.google.com/spreadsheets/d/1szPUxJEWCS9EO1lReNvPuYlb20xTsEL9bp1vEwZ-3hE/edit), tab `15/10/26`, row 9 | tab dated 15/10/26 | 9.17 s | 219 896% base, 792 405% with critical hits | sure: the author wrote it in a note |
| **B** | BDO Nova Succ PvE COMBO & ADDONS | Borsty | S117, [video](https://www.youtube.com/watch?v=DW_vwCNSD0w), description | 2025-09-30 | not given | not given | sure: written by the player |

**A**: 5932 Succession: Rime Ice, 5954 Prime: Icy Thorns IV, 5758 Absolute: Face the Darkness, 5967 Prime: Entangling Icy Thorns III, 5958 Prime: Stamma's Mate IV, 5969 Prime: Frozen Darkness, 5964 Prime: Fianchetto III, 5999 Prime: Storming Star, 5961 Prime: Quoratum's Ascension III, 5954 Prime: Icy Thorns IV, 5859 Queen's Gambit.

**B**: 5954 Prime: Icy Thorns IV, 5961 Prime: Quoratum's Ascension III, 5758 Absolute: Face the Darkness, 5935 Bitter Star, 5969 Prime: Frozen Darkness, 5964 Prime: Fianchetto III, 5958 Prime: Stamma's Mate IV, 5970 Prime: Frozen Earth.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. It says the skills locked at the start of the video must be locked.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 5973 Succession: Vengeful Star, 5969 Prime: Frozen Darkness, 5964 Prime: Fianchetto III, 5954 Prime: Icy Thorns IV, 5859 Queen's Gambit, 5950 Prime: Bitter Reign IV, 5967 Prime: Entangling Icy Thorns III, 5958 Prime: Stamma's Mate IV, 5999 Prime: Storming Star. 8.84 s, 636 761% damage, 72 061 %/s (the same steps scored again on 2026-12-27) (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| The sheet adds the guards and Axian to 10 of the 11 rows; ours has neither | `mechanic` | the columns "Guards" and "Axian" of the sheet |
| A, 5932 Succession: Rime Ice: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 5758 Absolute: Face the Darkness: cannot follow Prime: Icy Thorns IV (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| B, 5758 Absolute: Face the Darkness: cannot follow Prime: Quoratum's Ascension III (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 5932 Succession: Rime Ice, row "Rime Ice": sheet 11 228%, ours 0% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 5954 Prime: Icy Thorns IV, row "Icy Thorns after Rime Ice": sheet 8 658%, ours 15 946% | `cut short` | the sheet counts 2 of 2 hits of 4329%: its row leaves the skill early |
| 5967 Prime: Entangling Icy Thorns III, row "Entangling Icy Thorns (24)": sheet 19 950%, ours 30 018% | `cut short` | the sheet counts 2 of 2 hits of 9975%: its row leaves the skill early |
| 5969 Prime: Frozen Darkness, row "Frozen Darkness, 1st Speedup": sheet 18 426%, ours 20 058% | `not known` | the sheet counts every hit of the tooltip; the app counts more than that |
| 5964 Prime: Fianchetto III, row "Fianchetto after Frozen Darkness": sheet 16 720%, ours 21 364% | `cut short` | the sheet counts 2 of 2 hits of 8360%: its row leaves the skill early |
| A, time of a step: 3 of 10 within 10%; most apart: Icy Thorns after Rime Ice (sheet 0.50 s, ours 2.00 s), Queens Gambit (sheet 2.17 s, ours 2.93 s), Face the Darkness (sheet 0.42 s, ours 0.64 s), Quoratum's Ascension 1st hit (sheet 0.75 s, ours 0.56 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 7. All are in the table of times of the overview |
| 5961 Prime: Quoratum's Ascension III: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 4 s, 5 852% a use), and our three combos leave it out: the search ranks others higher |
| 5758 Absolute: Face the Darkness: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 4 s, 7 100% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 5877 Absolute: Punishing Trap | 3 144 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| There are two guards. 5988 has four effects: two that call the guards (60192, first and second), and two that make the first and the second one attack. A skill that gives an order fires both, and only if the guards are out | files | effects 18354, 18355, 8097 and 8098; the condition `summons out(60192)` on her attacks |
| Two guards x 774% = 1548%, the sheet's figure for one order | computed | agrees with the sheet |
| Axian does 868% a hit, up to 10 targets. The sheet's 2604% is 3 hits of it | files, computed | text of 5996: `SUCCESSION_ACIAN_DAM(868)`; 3 x 868 = 2604 |
| Calling Axian needs guards that are out; the same keys send him away | files | ways into 5996 |
| The fight opens with the buff of critical hits and casting speed, then seven skills in any order. The guards are not named | player | S200, 2026-03-02 |

The combos of this page scored again with the app of 2026-12-27: A 11.36 s, 55 653 %/s (2 breaks); B 9.51 s, 43 861 %/s; Ours 8.84 s, 72 061 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: whether all 3 hits of Axian land on one enemy, and the combo of S222 in frames. The combos of S200 are in console keys, not matched to numbers. 5932 has no time in our data.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| The guards 774% a hit, Axian 868%. What each skill gives: Entangling Icy Thorns 774% x12 and Axian x3; Icy Prison x8 and x6; Queen's Gambit x12; Star's Call x6; Fianchetto x6; Storming Star x5; Stamma's Mate x3; Frozen Earth x2; Face the Darkness x2 | sheet | S71, by Vollkornbeet |
| Part of the guards' damage was moved to her own skills; Frozen Earth, Queen's Gambit and Storming Star 11 to 10 s | official | S231, 2026-10-15 |
| The guards cost no divine power and slow; Axian costs it, hits harder and has a crowd control | player | S253, 2022, perhaps out of date |
| With much attack speed, three Star skills lose hits | sheet | S71 |
| 5950 Prime: Bitter Reign has a second attack: 21 375% where the app has 12 386% | files | [class-data-figures.md](../class-data-figures.md) |

**D**, "Strega", S71, by name: Rime Ice, Icy Thorns, Face the Darkness, Entangling Icy Thorns, Stamma's Mate, Frozen Darkness, Fianchetto, Storming Star, Quoratum's Ascension, Icy Thorns, Queen's Gambit.

**In the app**: right since 2026-12-28: the guards' and Axian's hits count, the guards' by the tooltip. The sheet gives other numbers of hits for some. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): nine skills that give an order give monster DP -20 for 10 s, and 5830 All AP +32. Combo A does 71 570 %/s, against 67 593 before. Best of the generator at 10 s: 91 347 %/s, against 86 145 before. [How it was found](../game-files/uncounted-buffs.md).

Still missing: nothing that keeps it from being built.

## Open questions

- Answered by the files on 2026-12-27: two guards, both attack at each order.

For the game (a test by the owner):

- Nova Succession: how many Thornwood Guards can be out at once, and do they all attack with each command?
- Nova Succession: does Axian do damage of his own, and how much against one of your skills?
