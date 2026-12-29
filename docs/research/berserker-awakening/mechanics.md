# Berserker Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Titan Syndrome

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 1844 (180 s) |
| most, and how long | 30 s |
| what it changes | Melee AP +35; Flow: Ancient Power charges at once; 1852 Flow: Shooting Mobility and the crouch shot of Flame Buster get its effects; 1853 Flow: Split Shot loses no damage on cooldown |
| used up or runs out | runs out |
| when it does not work | - |
| what the app does today | not counted |
| source of each value | tooltip of 1844; buff 1097 in group 509 |

## Combos

The class sheet has only Succession. Both are from video descriptions.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Awakening Berserker PvE Combos & Addons - Black Desert | Minessota | S138, [video](https://www.youtube.com/watch?v=SNt_PNFORGg), description | 2025-11-25 | not given | not given | sure: written by the player |
| **B** | BDO Berserker Awakening PvE COMBO & ADDONS | Borsty | S139, [video](https://www.youtube.com/watch?v=jZ8T4rGi_QI), description | 2025-09-21 | not given | not given | sure: written by the player |

**A**: 1826 Blasting IV, 1848 Flame Pummel, 1829 Ground Lifting III, 1849 Flow: Earth Dividing, 1836 Seismic Blast III, 1850 Flow: Scatter Shot, 1846 Flow: Slugfest, 1851 Flow: Ancient Wave, 1840 Titan Blow IV, 2739 Feral Rage, 1848 Flame Pummel.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. The plain LMB presses between them are left out.

**B**: 1826 Blasting IV, 1829 Ground Lifting III, 1848 Flame Pummel, 1836 Seismic Blast III, 1850 Flow: Scatter Shot, 1846 Flow: Slugfest, 1851 Flow: Ancient Wave, 1840 Titan Blow IV.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**Ours**, the best of the generator at 12 s, "Most damage", default Parameters: 1843 Flame Buster III, 1822 Buster Training V, 1294 Shake Off IV, 1826 Blasting IV, 1836 Seismic Blast III, 1850 Flow: Scatter Shot, 1853 Flow: Split Shot, 1840 Titan Blow IV, 2808 Axe of Destruction, 2740 Feral Stampede, 4057 Frenzied Winds, 2893 Absolute: Headbutt, 1829 Ground Lifting III, 1833 Devastation IV, 1836 Seismic Blast III, 1850 Flow: Scatter Shot, 1853 Flow: Split Shot, 1840 Titan Blow IV, 4056 Frenzied Tyrant, 2899 Absolute: Elastic Force, 2898 Absolute: Raging Thunder. 11.67 s, 1 007 660% damage, 86 369 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 1849 Flow: Earth Dividing: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 1851 Flow: Ancient Wave: cannot follow Flow: Slugfest (exit); put a wait before it | `our data` | both players use it after 1846 Flow: Slugfest; our data has no such way in |
| A, 1840 Titan Blow IV: cannot follow Flow: Ancient Wave (exit); put a wait before it | `our data` | both players use it after 1851, whose end our data does not have |
| A, 1848 Flame Pummel: cannot follow Feral Rage (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 1851 Flow: Ancient Wave: in both combos, in none of our three | `our data` | it counts 0 in the app: its attacks were not read |
| 1848 Flame Pummel: in both combos, in none of our three | `our search` | 17 245% a use, cooldown 6 s: the search ranks others higher |
| 1853 Flow: Split Shot: we repeat it, no player does | `our search` | cooldown 6 s; on cooldown it only loses damage |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 2739 Feral Rage | 7 825 | 5 069 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 6465 Giant Leap | 7 000 | 4 200 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2901 Absolute: Rock Smash | 4 062 | 1 751 | `mechanic`: a grab, which never catches a monster (the owner, 2026-12-28). The attack it makes when nobody is caught counts (decision 0082) |
| 1847 Rooting | 3 686 | 1 843 | `mechanic`: a grab, which never catches a monster (the owner, 2026-12-28). The attack it makes when nobody is caught counts (decision 0082) |
| 2891 Absolute: Smack Down | 341 | 341 | `mechanic`: a grab, which never catches a monster (the owner, 2026-12-28). The attack it makes when nobody is caught counts (decision 0082) |
| 1845 Titan Step | 5 996 | 3 426 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Titan Syndrome is buff 1097, 30 s of 180. 1843 and 1853 have lines of their own that ask for it | files | attack line 3 of 1843 and 1853 |
| Two combos are used in turn: the second has Frenzied Tyrant in place of two skills on cooldown | player | S139, 2025-09-21 |

**C**, Borsty, S139, in keys: S+LMB, Space, Flame Pummel on the hotkey, S+Q, Shift+F, Shift+LMB, Shift+S+RMB, Shift+RMB.

**D**, the second pass: S+LMB, Space, Flame Pummel, S+Q, Shift+F, Shift+LMB, Frenzied Tyrant on the hotkey, Q, LMB.

The combos of this page scored again with the app of 2026-12-27: A 12.83 s, 52 306 %/s (2 breaks); B 7.53 s, 70 303 %/s; Ours 11.67 s, 86 369 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing. Combo A has two steps that the app does not let follow (1849 after 1829, 1848 after 2739).

**Buffs, 2026-12-29** (`computed`): the monster DP -20 that hits of 2895 set off (329) counts ([decision 0087](../../../specs/decisions/0087-ap-and-monster-dp-of-passives.md)). No combo of this page changes, nor the best of the generator, 103 090 %/s at 10 s. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- None of the mechanics.
