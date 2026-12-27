# Valkyrie Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

**None.** Looked at: every passive, every tooltip, and the buffs that a skill asks for in the client: only the buff of 30 s of 1944 Noble Spirit, which changes how she moves.

## Combos

Both are from videos, by two players. The class has no sheet of this spec in the list of S71.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Valkyrie Awakening PVE Combo Post-buff 9/4/2026 | Fadhli Dzikri | S130, [video](https://www.youtube.com/watch?v=uKyF_tPu5kM), description | 2026-04-10 | not given | not given | sure: written by the player |
| **B** | BDO Valkyrie Awakening PvE COMBO & ADDONS | Borsty | S131, [video](https://www.youtube.com/watch?v=43XF3AsGYKc), description | 2025-10-09 | not given | not given | sure: written by the player |

**A**: 1982 Flow: Divina Vult, 1985 Promptness, 1957 Purificatione III, 1961 Castigatio IV, 1983 Terra Sancta, 1966 Sacrum Ferit IV, 1981 Flow: Lucem Fluxum, 1978 Blitz Stab, 6459 Divina Inpulsa, 1971 Verdict: Lancia Iustitiae IV.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**B**: 1957 Purificatione III, 1978 Blitz Stab, 6459 Divina Inpulsa, 1966 Sacrum Ferit IV, 1981 Flow: Lucem Fluxum, 1961 Castigatio IV, 1983 Terra Sancta, 2815 Divine Slam, 1984 Gladius Gloriae, 1985 Promptness, 1971 Verdict: Lancia Iustitiae IV, 2748 Celestial Smite.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. It turns between Shift+Z, F and Shift+X, LMB.

**Ours**, the best of the generator at 7 s, "Most damage", default Parameters: 1979 Ultimate: Blitz Stab, 6459 Divina Inpulsa, 1966 Sacrum Ferit IV, 1985 Promptness, 1957 Purificatione III, 1961 Castigatio IV, 1983 Terra Sancta, 1978 Blitz Stab, 3218 Absolute: Celestial Spear, 2815 Divine Slam, 1984 Gladius Gloriae, 6138 Elvia: Torn Wing, 6459 Divina Inpulsa, 2748 Celestial Smite, 3211 Absolute: Flying Kick, 3212 Absolute: Double Flying Kick. 6.84 s, 653 018% damage, 95 431 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 1981 Flow: Lucem Fluxum: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| 1971 Verdict: Lancia Iustitiae IV: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 9 s, 53 698% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3198 Absolute: Charging Slash | 3 222 | 2 148 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3208 Absolute: Counter | 2 938 | 1 576 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1974 Hastiludium III | 29 330 | 8 346 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 1954 Lancia Training V | 5 605 | 1 121 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3213 Absolute: Punishment | 3 655 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 1966 Sacrum Ferit IV | 20 440 | 10 220 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 3202 Absolute: Sword of Judgment | 13 592 | 11 078 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3196 Absolute: Valkyrie Slash | 5 000 | 2 500 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Read again: no skill asks for a buff, a counter or a form | files | ways in and conditions of every attack |
| The combo names no state to build or keep | player | S229, 2026-10-16 |

**C**, Veilfeint, S229, 2026-10-16, by name: 1977 Sanctitas de Enslar, 1957 Purificatione, 1978 Blitz Stab, 1979 Ultimate: Blitz Stab, 1966 Sacrum Ferit, its flow, 1985 Promptness, 6459 Divina Inpulsa, 1971 Verdict: Lancia Iustitiae, 1961 Castigatio, 1983 Terra Sancta.

The combos of this page scored again with the app of 2026-12-27: A 10.62 s, 50 047 %/s (1 break); B 9.81 s, 67 790 %/s; Ours 6.84 s, 95 431 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing: still no mechanic.

## Open questions

None.
