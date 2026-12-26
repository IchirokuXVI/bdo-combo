# Maehwa Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### General's Might

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 2065 (180 s) |
| most, and how long | 30 s |
| what it changes | 2063 Petal Bloom does its fully charged damage at once (12 164% x3 for 9570% x2); All AP +20, Attack Speed +20% |
| used up or runs out | runs out |
| when it does not work | - |
| what the app does today | not counted; 2063 counts 0 in the app |
| source of each value | tooltip of 2065 |

## Combos

A and B are from the class sheet (S71); C is a second player, from a video older than a year.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Medium Combo | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1MG8Ej3ECASx7SeBCg0bqOO_hXOvTBGjgNuZ5RSM0MR4/edit), tab `17/9/26`, row 9 | tab dated 17/9/26 | 9.07 s | 716 577% with critical hits | sure: the author wrote it in a note |
| **B** | Medium Combo (standing tenacious, no swap back) | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1MG8Ej3ECASx7SeBCg0bqOO_hXOvTBGjgNuZ5RSM0MR4/edit), tab `17/9/26`, row 11 | tab dated 17/9/26 | 7.53 s | 643 957% with critical hits | `unverified`: read from the formula |
| **C** | BDO Maehwa Awakening PvE COMBO & ADDONS | Borsty | S143, [video](https://www.youtube.com/watch?v=ShSfs8zb08U), description | 2025-09-29 | not given | not given | sure: written by the player |

**A**: 2060 Petal Drill III, 2064 Ice Fang, 2053 Petal Swirl IV, 2047 Moonrise IV, 2056 Frost Pillars III, 2057 Flow: Tip of an Iceberg, 2063 Petal Bloom III, 2068 Flow: Moonlight Dash, 2043 Tenacious Edge IV, 2746 Chaos: Crimson Gust, 4036 Decapitating Dragon, 1545 Razorblade Corolla, 2031 Chain: Moonrise.

**B**: 2060 Petal Drill III, 2064 Ice Fang, 2053 Petal Swirl IV, 2047 Moonrise IV, 2056 Frost Pillars III, 2057 Flow: Tip of an Iceberg, 2063 Petal Bloom III, 2068 Flow: Moonlight Dash, 2043 Tenacious Edge IV, 2746 Chaos: Crimson Gust, 4036 Decapitating Dragon, 1545 Razorblade Corolla.

**C**: 2049 Oppression, 2064 Ice Fang, 6461 Flow: Frostflower, 2056 Frost Pillars III, 2057 Flow: Tip of an Iceberg, 2053 Petal Swirl IV, 2047 Moonrise IV, 2063 Petal Bloom III, 1545 Razorblade Corolla, 2746 Chaos: Crimson Gust, 4036 Decapitating Dragon.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. A held LMB (two skills) after S+F has no sure number and is left out.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 2049 Oppression, 2064 Ice Fang, 2053 Petal Swirl IV, 6461 Flow: Frostflower, 2043 Tenacious Edge IV, 2746 Chaos: Crimson Gust, 4036 Decapitating Dragon, 1545 Razorblade Corolla, 6124 Elvia: Silent Blade's Light, 2047 Moonrise IV, 2056 Frost Pillars III, 2031 Chain: Moonrise, 2070 Flow: Cloud Stab, 2049 Oppression, 2064 Ice Fang, 2053 Petal Swirl IV, 2043 Tenacious Edge IV. 8.90 s, 857 490% damage, 96 393 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 2068 Flow: Moonlight Dash: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 2043 Tenacious Edge IV: cannot follow Petal Bloom III (exit); put a wait before it | `our data` | 2063 has no way out in our data; the player goes through 2068 Flow: Moonlight Dash |
| C, 1545 Razorblade Corolla: cannot follow Petal Bloom III (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 2057 Flow: Tip of an Iceberg, row "Flow: Tip of the Iceberg (full)": sheet 30 064%, ours 15 032% | `our data` | the sheet counts every hit of the tooltip; the app has fewer hits |
| 2063 Petal Bloom III, row "Petal Bloom (charged)": sheet 36 492%, ours 0% | `our data` | the sheet counts 3 of 3 hits of 12164%; the app has fewer hits |
| 2068 Flow: Moonlight Dash, row "Flow: Moonlight Dash": sheet 19 140%, ours 0% | `our data` | the tooltip gives it as twice Petal Bloom, which counts 0 |
| A, time of a step: 1 of 8 within 10%; most apart: Chain: Moonrise (full) (sheet 1.30 s, ours 3.46 s), Petal Bloom (charged) (sheet 1.18 s, ours 2.13 s), Petal Drill (from range) after forward chase (sheet 0.53 s, ours 1.37 s), Tenacious Edge (low stab) (sheet 0.80 s, ours 0.52 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 7. All are in the table of times of the overview |
| B, time of a step: 2 of 7 within 10%; most apart: Razorblade Corolla (sheet 1.08 s, ours 2.56 s), Petal Bloom (charged) (sheet 1.18 s, ours 2.13 s), Petal Drill (from range) after forward chase (sheet 0.53 s, ours 1.37 s), Flow: Tip of the Iceberg (full) (sheet 1.07 s, ours 0.80 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 5. All are in the table of times of the overview |
| 2057 Flow: Tip of an Iceberg: in all the combos, in none of our three | `our data` | only half of its tooltip is counted (15 032 of 30 064%) |
| 2063 Petal Bloom III: in all the combos, in none of our three | `our data` | it counts 0 in the app: the attacks of the charge were not read |
| 2070 Flow: Cloud Stab: we repeat it, no player does | `our search` | cooldown 0 s, 12 846% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3182 Absolute: Carver | 7 384 | 1 342 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3231 Absolute: Charged Stub Arrow | 4 710 | 0 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3184 Absolute: Divider | 6 552 | 2 502 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3185 Absolute: Dragon Bite | 10 990 | 1 768 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3186 Absolute: Dragon Claw | 7 152 | 3 852 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2057 Flow: Tip of an Iceberg | 30 064 | 15 032 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2039 Kerispear Training V | 7 272 | 1 818 | `variant`: basic attacks |
| 3190 Absolute: Lunar Slash | 7 512 | 3 756 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2063 Petal Bloom III | 55 632 | 0 | `our data`: the attacks of the charge were not read |
| 3175 Absolute: Slice | 7 155 | 2 385 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 1566 Ultimate: Nemesis Slash | 4 917 | 0 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3176 Absolute: Whirlwind Cut | 5 372 | 2 686 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Open questions

- Whether 2068 Flow: Moonlight Dash takes the charged damage of Petal Bloom under General's Might.

For the game (a test by the owner):

- Maehwa Awakening: under General's Might, does Flow: Moonlight Dash also hit harder?
