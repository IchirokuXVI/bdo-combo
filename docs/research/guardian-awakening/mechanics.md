# Guardian Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Flame of the Calling

| field | value |
|---|---|
| kind | `state` |
| built by, how much | hits of her skills off cooldown (5053) |
| most, and how long | 10 stacks, 20 s |
| what it changes | Critical Hit Rate +5% for each stack on the enemy; her own +1 (one-handed) or +2 (two-handed) for each hit, 20 s |
| used up or runs out | runs out |
| when it does not work | the skill is on cooldown |
| what the app does today | not counted, but with a high critical rate it changes little |
| source of each value | tooltip of 5053; buffs 18837 to 18844 and more in group 696 |

## Combos

The class sheet has only Succession. Both are from video descriptions.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Awakening Guardian PvE Combo (2026) | Garnier | S112, [video](https://www.youtube.com/watch?v=XNzYvXQihfs), description | 2026-04-18 | not given | not given | sure: written by the player |
| **B** | BDO - Guardian Awakening - PVE Combo Guide | | Daiquiri | S113, [video](https://www.youtube.com/watch?v=xNMkQSbarqE), description | 2025-11-25 | not given | not given | sure: written by the player |

**A**: 6457 Flow: To Ashes, 5157 Glorious Advance IV, 5179 Fireborne Rupture, 5167 God Incinerator III, 5172 Cleansing Flame IV, 5177 Dragon's Maw III, 5182 Flow: Howling Light, 5164 Searing Fang III, 5174 Flow: Suppress.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**B**: 6457 Flow: To Ashes, 5157 Glorious Advance IV, 5167 God Incinerator III, 5179 Fireborne Rupture, 5172 Cleansing Flame IV, 5177 Dragon's Maw III, 5164 Searing Fang III, 5161 Scornful Slash IV, 5180 Scalding Thorn.
The player wrote the names.

**Ours**, the best of the generator at 11 s, "Most damage", default Parameters: 6457 Flow: To Ashes, 5157 Glorious Advance IV, 5167 God Incinerator III, 5179 Fireborne Rupture, 6131 Elvia: Steadfast Corruption, 5161 Scornful Slash IV, 5172 Cleansing Flame IV, 5177 Dragon's Maw III, 5164 Searing Fang III, 5157 Glorious Advance IV, 5180 Scalding Thorn, 5179 Fireborne Rupture, 5167 God Incinerator III, 5099 Juggernaut III. 11.00 s, 861 172% damage, 78 297 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 5174 Flow: Suppress: cannot follow Searing Fang III (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 5050 Absolute: Avalanche Strike | 9 140 | 3 324 | `charge`: the tooltip lists the damage before and after a full charge; one use has one of them |
| 5081 Absolute: Beast Demolisher | 9 042 | 3 014 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5091 Absolute: Black Blood Circle | 7 410 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 5117 Absolute: Boulder Crush | 11 610 | 3 870 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5062 Absolute: Chokeslam | 980 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 5044 Absolute: Fervor | 7 320 | 1 464 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5040 Absolute: Frenzy | 3 476 | 1 738 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5010 Absolute: Frost Strike | 20 349 | 2 261 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5157 Glorious Advance IV | 29 178 | 9 726 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5151 Jordun Training V | 10 168 | 2 747 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5178 Neck Impaler | 1 194 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 5113 Absolute: Savage Hack | 8 240 | 4 120 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5161 Scornful Slash IV | 27 936 | 13 968 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5164 Searing Fang III | 30 382 | 19 834 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5108 Absolute: Strike Down | 4 464 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |

## Open questions

- How often the +1 and +2 stack for herself: the client text does not say.
