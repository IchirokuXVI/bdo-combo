# Lahn Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

**None.** Looked at: every passive, every tooltip, and the buffs that a skill asks for in the client: only two buffs of 30 s (3293 Annihilator, 4885 Prime: Crescent Charm), which let the movement skills use no stamina.

## Combos

Both are from videos of the last five months, by two players. The class sheet (S71) has notes on this spec but no combo of it with a total.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Lahn Awakening BDO: Guia PvE com o combo que voa e gira 🌹 | YuskeCodex | S148, [video](https://www.youtube.com/watch?v=VZKmbr6ZZSw), description | 2026-12-22 | not given | not given | sure: written by the player |
| **B** | Awakening Lahn PVE Combo (No Fatal Attraction Version) | SmileCat_Game | S149, [video](https://www.youtube.com/watch?v=7-3bkk-YtiY), description | 2026-08-08 | not given | not given | sure: written by the player |

**A**: 3286 Deadly Dance III, 6456 Binding Chains, 3294 Eradication III, 3281 Flailing Blades, 3297 Bleeding Hearts, 3274 Taunting Death IV, 3289 Tailspin III, 3291 Blood Moon Twist, 3296 Bridled Despair IV, 3279 Furor IV, 3270 Earthly Pain.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. Two plain presses (RMB, LMB) that go on with the skill before them are left out.

**B**: 3281 Flailing Blades, 3286 Deadly Dance III, 3270 Earthly Pain, 3291 Blood Moon Twist, 3275 Flow: Mangler, 3297 Bleeding Hearts, 3274 Taunting Death IV, 3296 Bridled Despair IV, 3289 Tailspin III, 6456 Binding Chains, 3294 Eradication III, 3279 Furor IV.
The player wrote keys and Korean names; the numbers are ours. Without Fatal Attraction. Two flows with no number of ours are left out.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 3297 Bleeding Hearts, 3281 Flailing Blades, 3294 Eradication III, 3289 Tailspin III, 3290 Flow: Vice, 3291 Blood Moon Twist, 6456 Binding Chains, 7154 Fatal Attraction, 6125 Elvia: Hastened Expiration, 3325 Eyes of Blood, 3296 Bridled Despair IV, 3275 Flow: Mangler, 3286 Deadly Dance III, 3297 Bleeding Hearts, 3274 Taunting Death IV, 3294 Eradication III, 3307 Absolute: Cymbidium. 10.49 s, 820 388% damage, 78 238 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| 3279 Furor IV: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 7 s, 7 526% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3296 Bridled Despair IV | 18 348 | 13 761 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3303 Absolute: Crescent Barrage | 8 316 | 4 158 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 3294 Eradication III | 21 626 | 9 594 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3300 Absolute: Moon Slash | 32 751 | 11 759 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3323 Absolute: Moondance | 14 201 | 1 291 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3292 Soul Raid | 4 258 | 0 | `our data`: a grab. Its damage comes only on a caught enemy, and the files do not say if a monster is caught (decision 0082) |
| 3321 Absolute: Spring Breeze | 6 675 | 4 005 | `our data`: no attack of it is counted: none was read, or none lands without something before it |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Read again: no skill asks for a buff, a counter or a form, but for stamina of the movement skills | files | ways in and conditions of every attack |
| The combo names no state to build or keep | player | S226, 2025-10-05 |

**C**, Borsty, S226, in keys: Q, Shift+F, S+LMB, F, LMB+RMB, W+RMB, S+RMB, RMB, Shift+LMB, LMB, W+F, Shift+RMB, RMB, Shift+Q, Shift+LMB.

The combos of this page scored again with the app of 2026-12-27: A 10.64 s, 54 151 %/s; B 9.41 s, 63 990 %/s; Ours 10.49 s, 78 238 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing: still no mechanic.

## Open questions

None.
