# Wukong Ascension: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Fighting Buddha

| field | value |
|---|---|
| kind | `form` |
| built by, how much | Do energy, filled by hits (9604), by Drain: Tusita's Gourd (25% an attack) and by 9618 Unleashed: Tusita's Gourd on C (10% a hit, 8 hits at most). The owner: C gives 50% or more while already in the state; outside it two uses of C fill it, three if some of the hits miss. 9605 (30 s) asks for 40 of the counter. 9659 Fighting Buddha: Incomplete (300 s) enters without it |
| most, and how long | the buff lasts until the Do energy is used up: from full, 20 skills or more (the owner's estimate). With a C now and then it is easy to keep on all the time (the owner) |
| what it changes | 11 skills get an empowered version with its own damage (9544 Crush to Bits! 8334% x2 becomes 9626 with 9667% x2; 9608 Tormenting Spike 10 551% x2 becomes 13 190% x2 and 3087% x4), All AP +22 for 10 s on their hits |
| used up or runs out | an empowered skill uses 2.5% of the Do energy (tooltips of all 14, read 2026-12-28), so about 40 skills from full (`computed`: 100 / 2.5); the way in asks for at least 1 |
| when it does not work | no Do energy left; 9605 also waits while the buff of 9659 is on |
| what the app does | since 2026-12-28 always on, for every start of every skill, with the AP +22; the Do energy is counted ([decision 0085](../../../specs/decisions/0085-a-state-that-may-never-run-out.md)). Until then only a start from standing had the empowered numbers, not one out of another skill |
| source of each value | tooltips of 9603, 9604, 9605, 9618, 9627, 9647, 9659; the owner, from the game, 2026-12-26; buff 12889; `sub resource(4,40,0)` and `(4,1,0)` in the ways in |

### Final version of a skill

| field | value |
|---|---|
| kind | `choice` |
| built by, how much | learned: one of two for each skill, such as 9572 Once Again! or another |
| most, and how long | always |
| what it changes | Crush to Bits!, Pierce Through!, It Ain't Over Yet! and others take the place of rank III and do up to 1.9 times as much (9552 Extend III 4802% x2, 9553 Extend Longer! 8981% x2); the gourd is Unleashed (9618) or Drain (9660) |
| used up or runs out | - |
| when it does not work | which ones exclude each other is `unverified` |
| what the app does | since 2026-12-28 only the final version is in the lists: the 15 skills with one of the same keys show it in their place |
| source of each value | tooltips; `combo_compare.mjs list` |

### Wukong's Hair

| field | value |
|---|---|
| kind | `state` |
| built by, how much | Tusita's Gourd or Impale in the Fighting Buddha state (9601) |
| most, and how long | 10 s |
| what it changes | some skills call a shadow; its damage is 3087% a hit on the skills that have a Shadow Effect |
| used up or runs out | runs out |
| when it does not work | outside the Fighting Buddha state |
| what the app does today | not counted |
| source of each value | tooltip of 9601, 9647; buff 12820 |

### Gourd after another skill

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 9618 used in a combo |
| most, and how long | at once |
| what it changes | 3668% x3 more |
| used up or runs out | - |
| when it does not work | as the first skill |
| what the app does today | at most the first five hits: 18 340 of 29 344% |
| source of each value | tooltip of 9618 |

## Combos

The sheet of Menzies (S71) lists its combos skill by skill. D is a second player.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Fighting Buddha Priority without Gourd | Menzies | S71, [sheet](https://docs.google.com/spreadsheets/d/1v31Ydgz07e0MzI7GyZyQpTRiH9Pv3r4rEaqiEUU_Dtc/edit), tab `PvE Combo 27/08/26`, cells A3 to A10 | tab dated 27/08/26 | 8.43 s | 762 735% with critical hits | sure: a list, skill by skill |
| **B** | No Fighting Buddha - Priority + Gourd | Menzies | S71, [sheet](https://docs.google.com/spreadsheets/d/1v31Ydgz07e0MzI7GyZyQpTRiH9Pv3r4rEaqiEUU_Dtc/edit), tab `PvE Combo 27/08/26`, cells A27 to A38 | tab dated 27/08/26 | 8.45 s | 576 171% with critical hits | sure: a list, skill by skill |
| **C** | Ender's Infinite Combo | Ender, in the sheet of Menzies | S71, [sheet](https://docs.google.com/spreadsheets/d/1v31Ydgz07e0MzI7GyZyQpTRiH9Pv3r4rEaqiEUU_Dtc/edit), tab `PvE Combo 27/08/26`, cells J3 to J10 | tab dated 27/08/26 | 8.56 s | 681 411% with critical hits | sure: a list, skill by skill |
| **D** | BDO Wukong PVE Combo | Matheus Henrique CS | S136, [video](https://www.youtube.com/watch?v=MlVJdHu4TOc), description | 2026-02-27 | not given | not given | sure: written by the player |

**A**: 9544 Crush to Bits!, 9568 It Ain't Over Yet!, 9572 Once Again!, 9656 Right Through You!, 9557 Scorch It All!, 9611 Upheaval III, 9608 Tormenting Spike III, 9647 Heaven's Pivot III, 9553 Extend Longer!, 9568 It Ain't Over Yet!.
All in the Fighting Buddha state, as in C.

**B**: 9536 Hold It Right There!, 9517 To Shreds You Say?!, 9540 Pierce Through!, 9572 Once Again!, 9656 Right Through You!, 9618 Unleashed: Tusita's Gourd, 9568 It Ain't Over Yet!, 9544 Crush to Bits!, 9557 Scorch It All!, 9553 Extend Longer!, 9517 To Shreds You Say?!, 9540 Pierce Through!, 9618 Unleashed: Tusita's Gourd.
Without the Fighting Buddha state.

**C**: 9611 Upheaval III, 9608 Tormenting Spike III, 9540 Pierce Through!, 9568 It Ain't Over Yet!, 9557 Scorch It All!, 9544 Crush to Bits!, 9545 Ignite!, 9618 Unleashed: Tusita's Gourd, 9522 Stretch Further!, 9553 Extend Longer!.
All in the Fighting Buddha state: the numbers here are of the plain skill, whose Fighting Buddha version has another number without a cooldown.

**D**: 9540 Pierce Through!, 9544 Crush to Bits!, 9553 Extend Longer!, 9568 It Ain't Over Yet!, 9522 Stretch Further!, 9557 Scorch It All!, 9549 Explode 'em All!, 9561 Impale Through!, 9572 Once Again!, 9647 Heaven's Pivot III, 9618 Unleashed: Tusita's Gourd, 9611 Upheaval III.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. S+C at the end has no skill in our data and is left out.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 9517 To Shreds You Say?!, 9539 Pierce III, 9572 Once Again!, 9618 Unleashed: Tusita's Gourd, 9656 Right Through You!, 9571 Again III, 9647 Heaven's Pivot III, 9572 Once Again!, 9656 Right Through You!, 9539 Pierce III, 9571 Again III, 9512 Move Outta My Way!. 7.82 s, 613 203% damage, 78 454 %/s (the same steps scored again on 2026-12-27) (the same steps scored again on 2026-12-27) (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| The sheet's combo A does 762 735% with critical hits and in the Fighting Buddha state; ours for the same skills is 657 717% | `mechanic` | we have no Fighting Buddha versions: for these skills they do 1.16 to 1.84 times as much (`versions` in `game-skills.json`) |
| Eight final versions and 9608, 9611, 9614 are not in the skills the generator may use | `our data` | `skill-classes.json` gives each a `top`, its Fighting Buddha number (9544 has 9626), so the app takes it for a lower rank and leaves it out |
| C, 9545 Ignite!: left out, no time in our data | `our data` | it has no time in `game-skills.json`: it is a follow-up of Crush to Bits! |
| 9571 Again III: we repeat it, no player does | `our data` | cooldown 3 s; the players use the final version 9572, which our list has as another skill, so ours uses both |
| 9539 Pierce III: we repeat it, no player does | `our data` | cooldown 5 s; the players use the final version 9540, which our list does not have |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 9578 Gotcha II | 8 806 | 0 | `our data`: no attack was read |
| 9579 Gotcha Now! | 12 366 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |
| 9564 Tusita's Gourd III | 15 400 | 11 000 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 9618 Unleashed: Tusita's Gourd | 29 344 | 18 340 | `mechanic`: the last hits come only when comboed |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The app counts the empowered versions now: 19 334% for 9544 and 26 380% for 9608 | computed | `combo_compare.mjs list`, 2026-12-27; the page's 'not used' is out of date |
| C, the gourd that fills the Do energy, is in each pass of Borsty's combo | player | S206, 2025-10-08; the owner says the same |

**E**, Borsty, S206, in keys: W+RMB, S+RMB, S+LMB, C, Space, S+F, Shift+F, Shift+LMB, Shift+Q.

The combos of this page scored again with the app of 2026-12-27: A 9.93 s, 71 321 %/s; B 11.61 s, 56 915 %/s; C 10.04 s, 53 729 %/s; D 13.66 s, 60 460 %/s; Ours 7.82 s, 78 454 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: which final versions exclude each other. Our best combo mixes rank III and final versions, which one player cannot have.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| 9618, the gourd (C): 3668% x3 and 30% Do energy when it follows another skill; 3668% x5 and 50% from standing or a quick slot. The app counts 5 hits, always | tooltip; footage | 9618 ("x3 when comboed with other skills"); S265, text on screen, 2026-05-05 |
| Its core Drain: Tusita's Gourd: 25% x2, 50% in any case, and from a distance too | player | S265; S264, 2026-05-12 |
| Two uses fill the energy; Fighting Buddha is entered with Q, a skill that hits and is invincible, and kept for the whole hunt with a C now and then | player | S264. The same as the owner's answer of 2026-12-26 |
| The energy goes only with empowered skills: 2.5% each | official; tooltip | S231 |
| The spear's shadow and other extras add 31 to 259% to a row of the sheet; all its rows are in Fighting Buddha | sheet | S71, by Menzies |
| Once Again! into Right Through You! every 3 s | player | S232 |
| Upheaval jumps over an enemy when it is started too close | player | S265 |

**D**, S265, 8 s, called its loop with the highest DPS, keys: W + C, S + C, C, SPACE, LMB held, S + RMB, S + LMB, Shift + LMB, Shift + C, LMB held, then a move to get behind (Shift + Q into W + RMB, Shift + Z or Shift + F). In numbers: 9611 Upheaval, 9608 Tormenting Spike, 9618, 9568 It Ain't Over Yet!, 9572 Once Again! and what follows it, 9540 Pierce Through!, 9553 Extend Longer!, 9544 Crush to Bits!, 9647 Heaven's Pivot, 9572.

**E**, S265, 10 to 12 s: the same with RMB held after the first LMB, Shift + LMB held, and Shift + F at the end.

**In the app**: since 2026-12-28 a combo has final versions only, and the gourd has 3 hits out of another skill, 5 from standing. The best of the generator at 10 s gives 93 232 %/s against 93 429 with the mix (`computed`). With Fighting Buddha always on (2026-12-28) the best of the generator at 15 s gives 98 699 %/s, and the best loop 105 610 %/s in 10.45 s, with one gourd in it (`computed`). The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): 9647 Heaven's Pivot gives the All AP +22 of Fighting Buddha: in the files its hits do, as those of the other 13. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

Still missing: nothing that keeps it from being built.

## Open questions

- How much Do energy a hit of a skill other than the gourd gives.
- Which final versions exclude each other.
- D is written for the plain skills; the video was not watched.
