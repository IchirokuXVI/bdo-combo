# Sage Succession: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Overdrive

| field | value |
|---|---|
| kind | `state` |
| built by, how much | each skill of a list in 6274 gives 2 stacks, the skills of the Black Spirit 4 |
| most, and how long | 10 stacks, 10 s |
| what it changes | Casting Speed +1% for each stack |
| used up or runs out | runs out |
| when it does not work | Kyve Mastery and Ator's Thorn |
| what the app does today | not counted; it is full after 5 skills, and then worth the same always |
| source of each value | tooltip of 6274; buffs 18391 and more in group 2189 |

### Overdrive shortens Reset

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | each time she gains Overdrive over 10 stacks |
| most, and how long | - |
| what it changes | the cooldown of 6307 Reset (600 s) is 3 s shorter |
| used up or runs out | - |
| when it does not work | Reset is not learned |
| what the app does today | not counted: Reset itself is not |
| source of each value | tooltip of 6274 |

### Dimensional Power

| field | value |
|---|---|
| kind | `state` |
| built by, how much | using Form Shift (6229) |
| most, and how long | 5 s |
| what it changes | 6229 Flow: Form Recall can be used again and again |
| used up or runs out | runs out |
| when it does not work | - |
| what the app does today | not counted |
| source of each value | tooltip of 6229; buff 18388 in group 2190 |

## Combos

Both are from videos, by two players. The class has no sheet of this spec in the list of S71.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO - Sage Succession - Orbita Castle - 14.6k/h - 5 Titans + 3 Pillars | Briexdon | S118, [video](https://www.youtube.com/watch?v=OyqbZiNAys4), description | 2026-04-07 | not given | not given | sure: written by the player |
| **B** | BDO Sage Succ PvE COMBO & ADDONS | Borsty | S119, [video](https://www.youtube.com/watch?v=K7QXzM8trBw), description | 2025-09-25 | not given | not given | sure: written by the player |

**A**: 6295 Prime: Spatial Collapse IV, 6191 Flow: Finishing Touch, 6297 Prime: Illusion Expansion, 6277 Prime: Ator's Fist III, 6192 Flow: Illusion Detonation, 6296 Prime: Void Gateways, 6283 Prime: Ator's Mark III, 6340 Ator's Palm, 6344 Void Blast, 6346 Prime: Rift Storm, 6280 Prime: Spatial Fissure III.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**B**: 6297 Prime: Illusion Expansion, 6277 Prime: Ator's Fist III, 6295 Prime: Spatial Collapse IV, 6191 Flow: Finishing Touch, 6283 Prime: Ator's Mark III, 6296 Prime: Void Gateways, 6230 Dimensional Compression, 6346 Prime: Rift Storm, 6287 Prime: Form Shift IV, 6229 Flow: Form Recall.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**Ours**, the best of the generator at 11 s, "Most damage", default Parameters: 6297 Prime: Illusion Expansion, 6277 Prime: Ator's Fist III, 6287 Prime: Form Shift IV, 6280 Prime: Spatial Fissure III, 6283 Prime: Ator's Mark III, 6296 Prime: Void Gateways, 6295 Prime: Spatial Collapse IV, 6280 Prime: Spatial Fissure III, 6297 Prime: Illusion Expansion, 6277 Prime: Ator's Fist III. 10.75 s, 768 282% damage, 71 476 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 6191 Flow: Finishing Touch: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 6192 Flow: Illusion Detonation: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| B, 6229 Flow: Form Recall: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| 6346 Prime: Rift Storm: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 10 s, 26 182% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 6153 Absolute: Kyve Mastery | 16 050 | 2 675 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Open questions

- Whether players use Form Recall many times within the 5 s.
