# Lahn Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

**None.** Looked at: every passive, every tooltip, and the buffs that a skill asks for in the client: only the buff of 30 s of 4885 Prime: Crescent Charm, which lets the movement skills use no stamina. 4909 Prime: Blooming Nether Flower has an attack on the ground and one in the air: two ways to use it, not a state.

## Combos

A is from the class sheet (S71); B and C are from two other players.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Medium Combo | Smiley | S71, [sheet](https://docs.google.com/spreadsheets/d/1o3BRffhZRI-nGD97QjmPPw1c0P1Zr3M_LCRnbPAHJ7c/edit), tab `DPS`, row 9 | the tab has no date; read 2026-12-25 | 9.35 s | 260 801% base, 728 939% with critical hits | sure: the author wrote it in a note |
| **B** | Succession Lahn PvE Combos & Addons - Black desert | Minessota | S114, [video](https://www.youtube.com/watch?v=QGHJ1AEDP4g), description | 2026-02-15 | not given | not given | sure: written by the player |
| **C** | BDO Lahn Succ PvE COMBO & ADDONS | Borsty | S147, [video](https://www.youtube.com/watch?v=qxfOOx_nekU), description | 2025-10-05 | not given | not given | sure: written by the player |

**A**: 4914 Prime: Salp'uri Purge, 4913 Prime: Pendulum Kick IV, 4905 Prime: Cymbidium IV, 4909 Prime: Blooming Nether Flower IV, 4917 Prime: Blade Dance, 4898 Prime: Crescent Barrage III, 7154 Fatal Attraction.

**B**: 4919 Prime: Bleeding Hearts, 4913 Prime: Pendulum Kick IV, 4905 Prime: Cymbidium IV, 4909 Prime: Blooming Nether Flower IV, 4917 Prime: Blade Dance, 4898 Prime: Crescent Barrage III, 7154 Fatal Attraction.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. Fillers: Shift+Q, Shift+Z, Sacred Dance.

**C**: 4919 Prime: Bleeding Hearts, 4913 Prime: Pendulum Kick IV, 4905 Prime: Cymbidium IV, 4917 Prime: Blade Dance, 4909 Prime: Blooming Nether Flower IV, 4898 Prime: Crescent Barrage III, 7154 Fatal Attraction.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. A/D+RMB at the start is left out.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 4914 Prime: Salp'uri Purge, 4913 Prime: Pendulum Kick IV, 4905 Prime: Cymbidium IV, 3315 Absolute: Eye of the Phoenix, 3317 Absolute: Dismemberment, 7154 Fatal Attraction, 4909 Prime: Blooming Nether Flower IV, 6125 Elvia: Hastened Expiration, 3325 Eyes of Blood, 3324 Phoenix Chase, 4919 Prime: Bleeding Hearts, 4917 Prime: Blade Dance, 4913 Prime: Pendulum Kick IV, 4905 Prime: Cymbidium IV, 3310 Absolute: Coax. 15.36 s, 987 542% damage, 64 299 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 4917 Prime: Blade Dance: cannot follow Prime: Blooming Nether Flower IV (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| C, 4898 Prime: Crescent Barrage III: cannot follow Prime: Blooming Nether Flower IV (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 4905 Prime: Cymbidium IV, row "Prime Cymbidium (canceled from f)": sheet 40 286%, ours 53 104% | `our data` | the sheet counts 6 hits of 4578% (tooltip: 2) and 2 hits of 6409% (tooltip: 2); the app has fewer hits |
| 4909 Prime: Blooming Nether Flower IV, row "Prime: Blooming Nether Flower (w. Airborne spin)": sheet 85 167%, ours 49 815% | `our data` | the sheet counts 8 hits of 4419% (at most 8), 9 hits of 5535% (at most 9); the app has fewer hits |
| 4917 Prime: Blade Dance, row "Prime Blade Dance": sheet 49 920%, ours 49 920% | none any more | put right since the page was written (#118 to #128) |
| 4898 Prime: Crescent Barrage III, row "Prime: Crescent Barrage": sheet 41 514%, ours 41 514% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 0 of 7 within 10%; most apart: Prime Blade Dance (sheet 2.25 s, ours 0.49 s), Prime Cymbidium (canceled from f) (sheet 1.98 s, ours 0.83 s), Prime: Crescent Barrage (sheet 1.87 s, ours 0.76 s), Prime: Blooming Nether Flower (w. Airborne spin) (sheet 1.87 s, ours 0.78 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 7. All are in the table of times of the overview |
| 4898 Prime: Crescent Barrage III: in all the combos, in none of our three | `our search` | it hits in our engine (cooldown 6 s, 8 740% a use), and our three combos leave it out: the search ranks others higher |
| 3308 Absolute: Three Point Stipple: we repeat it, no player does | `our search` | cooldown 6 s, 4 816% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3300 Absolute: Moon Slash | 32 751 | 11 759 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3323 Absolute: Moondance | 14 201 | 1 291 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 4895 Prime: Pendulum Cleaver III | 6 132 | 4 088 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 4901 Prime: Spring Breeze III | 14 090 | 5 636 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Read again: no skill asks for a buff, a counter or a form | files | ways in and conditions of every attack |
| What the combo is built around is one skill that lowers Damage Reduction being up; there are four to choose from | player | S114, 2026-02-16: an ordinary debuff, which the app counts |

**C**, Minessota, S114, in keys: E (if wanted), C, F (first kick only), S+F held, LMB+RMB held, RMB held, S+LMB held, Shift+LMB. Filler: Shift+Q, Shift+Z, Sacred Dance.

The combos of this page scored again with the app of 2026-12-27: A 11.11 s, 68 505 %/s; B 11.68 s, 66 125 %/s; C 11.77 s, 65 286 %/s; Ours 15.36 s, 64 299 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing: still no mechanic. F is left after its first kick, which decision 0067 covers.

## Open questions

None.
