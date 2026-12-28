# Scholar Ascension: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Alchemic circle

| field | value |
|---|---|
| kind | `state` |
| built by, how much | her sledgehammer skills leave a circle (8122, a passive) |
| most, and how long | `unverified`; its effect lasts 10 s |
| what it changes | for her: Defense Nullifying Damage +30 on critical hits, 10 s; more for allies and enemies |
| used up or runs out | runs out |
| when it does not work | she is not in the circle: `unverified` |
| what the app does today | not counted, but a combo has the sledgehammer in half its skills, so it is on nearly always |
| source of each value | tooltip of 8122 |

### Two weapons

| field | value |
|---|---|
| kind | `form` |
| built by, how much | a flow goes from the hammers to the sledgehammer and back |
| most, and how long | until the next change |
| what it changes | which skills can follow |
| used up or runs out | - |
| when it does not work | - |
| what the app does today | by the way out of one skill into the next, as for any skill |
| source of each value | tooltips of 8122 and 8131 |

## Combos

Both are from the class sheet (S71), whose author took A from an older sheet and B from the player Loony.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Infinite Combo of the old Scholar sheet Cycle 1 | the old Scholar sheet | S71, [sheet](https://docs.google.com/spreadsheets/d/1p-PucM6GKwj0qsYX6It-sDQ0bt05G59LtoHkkBNBrPo/edit), tab `10/12/26`, row 10 | tab dated 10/12/26 | 9.53 s | 734 293% with critical hits | sure: the author wrote it in a note |
| **B** | Loony Infinite Combo | Loony | S71, [sheet](https://docs.google.com/spreadsheets/d/1p-PucM6GKwj0qsYX6It-sDQ0bt05G59LtoHkkBNBrPo/edit), tab `10/12/26`, row 12 | tab dated 10/12/26 | 12.20 s | 972 703% with critical hits | sure: the author wrote it in a note |
| **C** | Loony DSR Small Mob Combo | Loony | S71, [sheet](https://docs.google.com/spreadsheets/d/1p-PucM6GKwj0qsYX6It-sDQ0bt05G59LtoHkkBNBrPo/edit), tab `10/12/26`, row 14 | tab dated 10/12/26 | 13.63 s | 1 023 620% with critical hits | `unverified`: read from the formula |

**A**: 8023 Absolute: Hammer Punch, 8035 Absolute: Hammer in the Knee, 8019 Absolute: Drop Kick, 8141 Flow: Golden Vines V, 8165 Hammerfall III, 8212 Flow: Golden Path, 8077 Absolute: Hammer Throw, 8190 Flow: Golden Skyfall V, 8147 Flow: Golden Thunder, 8040 Absolute: Gravity Field, 8015 Absolute: Hammer Strike, 8146 Flow: Golden Pillar V.

**B**: 8023 Absolute: Hammer Punch, 8019 Absolute: Drop Kick, 8141 Flow: Golden Vines V, 8035 Absolute: Hammer in the Knee, 8174 Flow: Golden Blockade V, 8165 Hammerfall III, 8040 Absolute: Gravity Field, 8184 Flow: Golden Wave V, 8158 Infinite Power IV, 8077 Absolute: Hammer Throw, 8190 Flow: Golden Skyfall V, 8154 Hammer Smash IV, 8162 Hammer Spin IV.

**C**: 8027 Absolute: One Small Step, 8035 Absolute: Hammer in the Knee, 8174 Flow: Golden Blockade V, 8023 Absolute: Hammer Punch, 8019 Absolute: Drop Kick, 8141 Flow: Golden Vines V, 8154 Hammer Smash IV, 8077 Absolute: Hammer Throw, 8190 Flow: Golden Skyfall V, 8165 Hammerfall III, 8162 Hammer Spin IV, 8071 Absolute: Potential Energy, 8147 Flow: Golden Thunder, 8035 Absolute: Hammer in the Knee, 8174 Flow: Golden Blockade V.

**Ours**, the best of the generator at 10 s, "Most damage", default Parameters: 8023 Absolute: Hammer Punch, 8035 Absolute: Hammer in the Knee, 8174 Flow: Golden Blockade V, 8154 Hammer Smash IV (2 hits), 8131 Core Fusion, 8158 Infinite Power IV, 8077 Absolute: Hammer Throw, 8190 Flow: Golden Skyfall V, 8165 Hammerfall III, 8023 Absolute: Hammer Punch, 8019 Absolute: Drop Kick, 8141 Flow: Golden Vines V, 8015 Absolute: Hammer Strike, 8040 Absolute: Gravity Field. 9.97 s, 866 610% damage, 86 900 %/s (made again on 2026-12-28: the game does not allow the start or a step of the earlier one, decision 0079).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 8147 Flow: Golden Thunder: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| B, 8184 Flow: Golden Wave V: cannot follow Absolute: Gravity Field (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 8147 Flow: Golden Thunder, row "Golden Thunder (30% Bonus)": sheet 19 298%, ours 19 298% | none any more | put right since the page was written (#118 to #128) |
| 8040 Absolute: Gravity Field, row "Gravity Field": sheet 26 500%, ours 26 500% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 4 of 5 within 10%; most apart: Gravity Field (sheet 1.03 s, ours 0.56 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 0 of the 1. All are in the table of times of the overview |
| 8158 Infinite Power IV, row "Infinite Power (after skills)": sheet 23 936%, ours 23 936% | none any more | put right on 2026-12-27 |
| B, time of a step: 2 of 5 within 10%; most apart: Hammer Spin (sheet 1.48 s, ours 3.41 s), Hammer Smash (sheet 1.72 s, ours 1.53 s), Hammer Punch (sheet 0.35 s, ours 0.39 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 3. All are in the table of times of the overview |
| C, time of a step: 3 of 6 within 10%; most apart: One Small Step (sheet 0.73 s, ours 1.12 s), Hammer Spin (sheet 1.48 s, ours 1.74 s), Hammer Smash (sheet 1.72 s, ours 1.50 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 3. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 8169 Gravity's Grip | 3 772 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The circle's +30 is a fixed amount of damage (buff type 1, -30 health) on a critical hit, 10 s: a number, not a share of the hit | files | 8122, group 2237. This answers what it is; whether the game shows it as a number of its own is still question 28 |
| Against hits of hundreds in the combat analyzer it adds little | computed | one hit of the owner's Kunoichi was 254 to 928 |

**D**, Borsty, S208, in keys: E, W+E, F (held for 2 skills), Shift+LMB, Shift+F, Space, S+RMB (held for 2), Shift+RMB, Shift+C.

The combos of this page scored again with the app of 2026-12-27: A 11.02 s, 73 963 %/s; B 14.22 s, 79 912 %/s; C 15.10 s, 75 385 %/s; Ours, made again on 2026-12-28, 9.97 s, 86 900 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing that changes a combo.

## Open questions

- What the circle gives in damage: "Defense Nullifying Damage" is a kind of damage we have no formula for.

For the game (a test by the owner):

- Scholar: does Defense Nullifying Damage +30 show as a number in the fight, and once for each hit?
