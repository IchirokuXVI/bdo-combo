# Berserker Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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

**Ours**, the best of the generator at 12 s, "Most damage", default Parameters: 1843 Flame Buster III, 1822 Buster Training V, 1294 Shake Off IV, 1826 Blasting IV, 1836 Seismic Blast III, 1850 Flow: Scatter Shot, 1853 Flow: Split Shot, 1840 Titan Blow IV, 2808 Axe of Destruction, 2740 Feral Stampede, 4057 Frenzied Winds, 2893 Absolute: Headbutt, 1829 Ground Lifting III, 1833 Devastation IV, 1836 Seismic Blast III, 1850 Flow: Scatter Shot, 1853 Flow: Split Shot, 1840 Titan Blow IV, 4056 Frenzied Tyrant, 2899 Absolute: Elastic Force, 2898 Absolute: Raging Thunder. 11.44 s, 992 379% damage, 86 728 %/s.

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
| 1826 Blasting IV | 11 304 | 3 768 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1822 Buster Training V | 1 924 | 962 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2899 Absolute: Elastic Force | 6 864 | 1 373 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2739 Feral Rage | 7 825 | 4 298 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2895 Absolute: Fierce Strike | 7 494 | 4 236 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1848 Flame Pummel | 24 143 | 17 245 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 1851 Flow: Ancient Wave | 29 352 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 1846 Flow: Slugfest | 31 218 | 13 340 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2896 Absolute: Frenzied Destroyer | 5 126 | 986 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 6465 Giant Leap | 7 000 | 4 200 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2897 Absolute: Predatory Hunt | 13 443 | 4 481 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2901 Absolute: Rock Smash | 4 062 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 1847 Rooting | 3 686 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2891 Absolute: Smack Down | 341 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2890 Absolute: Storming Beast | 3 617 | 2 193 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1840 Titan Blow IV | 22 074 | 13 466 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1845 Titan Step | 5 996 | 3 426 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Open questions

- None of the mechanics.
