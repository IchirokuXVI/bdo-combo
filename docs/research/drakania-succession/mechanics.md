# Drakania Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Stored ions

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 9 by hits of 6921 Prime: Skewer and 6923 Prime: Abyssal Fang; 6 by 6919 Markthanan's Dominion and 7046 Brimbolt Annihilation; 3 by 7067 Azure Onslaught and 6911 Prime: Brimbolt Raze; 6976 Dragon's Fury (180 s) gives more for 30 s |
| most, and how long | 18 (the owner, from the game, 2026-12-26): 6 uses |
| what it changes | with 3 or more, 6 skills go at max ion output at once, without the charge: 6900 Brimbolt Strike 14 975% x2 for 7194% x2, 6917 Blazing Strike 14 226% x2 for 6844% x2, 6980 Sundering Claw 13 359% x2 for 7070% x2, 6904 Eviscerate, 6908 Markthanan's Flourish, 6981 Ascent |
| used up or runs out | 3 for each use |
| when it does not work | fewer than 3: the skill has to be charged; Skewer and Abyssal Fang store nothing on cooldown |
| what the app does today | not known: which of the two damages is counted differs by skill (13 688 of 42 140% for 6917, 36 114 of 47 420% for 6900) |
| source of each value | tooltips; `sub resource(4,3,0)` in the ways in |

## Combos

A and B are lists in the sheet of Menzies (S71), made on the Global Lab. C is a second player, from a video older than a year.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Arbitrary DPS Priority Combo | Menzies | S71, [sheet](https://docs.google.com/spreadsheets/d/1k8uLMvwibr9FJCWq5gyRDcdMyF87NxOICVIVsqwHugY/edit), tab `PvE Combo DPS GL 13/11/26`, cells A4 to A14 | tab dated 13/11/26 (Global Lab) | 8.58 s | 692 039% with critical hits | sure: a list, skill by skill |
| **B** | Arbitrary DPS Priority Combo v2 | Menzies | S71, [sheet](https://docs.google.com/spreadsheets/d/1k8uLMvwibr9FJCWq5gyRDcdMyF87NxOICVIVsqwHugY/edit), tab `PvE Combo DPS GL 13/11/26`, cells A20 to A30 | tab dated 13/11/26 (Global Lab) | 8.39 s | 673 366% with critical hits | sure: a list, skill by skill |
| **C** | BDO Drakania Succ PvE COMBO & ADDONS | Borsty | S144, [video](https://www.youtube.com/watch?v=Jl-07Bpjh0I), description | 2025-10-10 | not given | not given | sure: written by the player |

**A**: 6921 Prime: Skewer, 6911 Prime: Brimbolt Raze III, 6900 Prime: Brimbolt Strike IV, 6978 Succession: Flow: Brimbolt Wave, 6917 Prime: Blazing Strike III, 6980 Prime: Sundering Claw, 6983 Soaring Claw, 7046 Brimbolt Annihilation, 6921 Prime: Skewer, 6904 Prime: Eviscerate IV, 6908 Prime: Markthanan's Flourish IV, 6923 Prime: Abyssal Fang, 6911 Prime: Brimbolt Raze III.
Every charged skill at max ion output, from the stock. The author calls the page work in progress.

**B**: 6921 Prime: Skewer, 6911 Prime: Brimbolt Raze III, 6900 Prime: Brimbolt Strike IV, 6978 Succession: Flow: Brimbolt Wave, 6917 Prime: Blazing Strike III, 6980 Prime: Sundering Claw, 6983 Soaring Claw, 7046 Brimbolt Annihilation, 6921 Prime: Skewer, 6904 Prime: Eviscerate IV, 6908 Prime: Markthanan's Flourish IV, 6919 Prime: Markthanan's Dominion, 6923 Prime: Abyssal Fang.
Every charged skill at max ion output, from the stock.

**C**: 6921 Prime: Skewer, 6923 Prime: Abyssal Fang, 6911 Prime: Brimbolt Raze III, 6918 Prime: Embers, 6983 Soaring Claw, 7046 Brimbolt Annihilation, 6917 Prime: Blazing Strike III, 6980 Prime: Sundering Claw, 6900 Prime: Brimbolt Strike IV, 6921 Prime: Skewer, 6908 Prime: Markthanan's Flourish IV, 6981 Prime: Ascent, 6919 Prime: Markthanan's Dominion.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 6904 Prime: Eviscerate IV, 6918 Prime: Embers, 6911 Prime: Brimbolt Raze III, 7046 Brimbolt Annihilation, 6923 Prime: Abyssal Fang, 6919 Prime: Markthanan's Dominion, 6918 Prime: Embers, 6900 Prime: Brimbolt Strike IV, 6917 Prime: Blazing Strike III, 6982 Markthanan's Fang, 6983 Soaring Claw. 8.75 s, 524 807% damage, 59 989 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| The sheet has these combos at 8.4 to 8.6 s, ours needs 10.5 to 12.2 s for the same skills | `mechanic` | the players skip the charge with stored ions; our times are likely those with a charge, `unverified` |
| A, 6978 Succession: Flow: Brimbolt Wave: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| 6980 Prime: Sundering Claw: in all the combos, in none of our three | `mechanic` | ions are not known to us, and it takes its charge in our times |
| 6908 Prime: Markthanan's Flourish IV: in all the combos, in none of our three | `mechanic` | ions are not known to us, and it takes its charge in our times |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 6981 Prime: Ascent | 26 637 | 14 982 | `mechanic`: the tooltip adds the normal damage and the damage at max ion output; one use has one of them |
| 6917 Prime: Blazing Strike III | 42 140 | 13 688 | `mechanic`: the tooltip adds the normal damage and the damage at max ion output; one use has one of them |
| 6900 Prime: Brimbolt Strike IV | 47 420 | 36 114 | `mechanic`: the tooltip adds the normal damage and the damage at max ion output; one use has one of them |
| 6904 Prime: Eviscerate IV | 24 816 | 19 296 | `mechanic`: the tooltip adds the normal damage and the damage at max ion output; one use has one of them |
| 6908 Prime: Markthanan's Flourish IV | 50 300 | 31 984 | `mechanic`: the tooltip adds the normal damage and the damage at max ion output; one use has one of them |
| 6980 Prime: Sundering Claw | 40 858 | 26 718 | `mechanic`: the tooltip adds the normal damage and the damage at max ion output; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| With 3 ions the six skills go straight to the piece of the full charge, when they start out of another skill. From standing they begin the charge | files | `sub resource(4,3,0)` on the ways in |
| The full charge: 6900 14 975% x2 and a line of 3082%, 6917 14 226% x2, 6980 13 359% x2, 6908 6719% x2 + 9273% x2, 6981 one more line of 11 655% | files, tooltips | attack lines 2 to 4 of each |
| 6921 and 6923 give 9 ions off cooldown, 6919 and 7046 6, 7067 and 6911 3; each strong use takes 3 | files, tooltips | sub resource of each; 18 at most (the owner) |
| The ions are built before the fight | player | S210, 2025-06-01: a chapter of its own |

The combos of this page scored again with the app of 2026-12-27: A 10.52 s, 41 742 %/s (1 break); B 12.23 s, 38 984 %/s (1 break); C 12.90 s, 41 321 %/s; Ours 8.75 s, 59 989 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: a combo of 2026 by name: both videos have no text. 6978 has no time, and 6917 counts its plain line (13 688 of 28 452%) in our data.

## Open questions

- A and B are from the Global Lab: the numbers may have changed on the live server.
