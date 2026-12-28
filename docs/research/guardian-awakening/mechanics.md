# Guardian Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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

**Ours**, the best of the generator at 11 s, "Most damage", default Parameters: 6457 Flow: To Ashes, 5157 Glorious Advance IV, 5179 Fireborne Rupture, 5172 Cleansing Flame IV, 5177 Dragon's Maw III, 5180 Scalding Thorn, 5167 God Incinerator III, 5179 Fireborne Rupture, 5161 Scornful Slash IV, 5164 Searing Fang III, 5172 Cleansing Flame IV, 6457 Flow: To Ashes, 5157 Glorious Advance IV, 5099 Juggernaut III. 10.97 s, 806 453% damage, 73 526 %/s (made again on 2026-12-28, without Elvia skills, decision 0083).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 5174 Flow: Suppress: cannot follow Searing Fang III (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 5050 Absolute: Avalanche Strike | 9 140 | 3 324 | `charge`: the tooltip lists the damage before and after a full charge; one use has one of them |
| 5117 Absolute: Boulder Crush | 11 610 | 3 870 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5062 Absolute: Chokeslam | 980 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |
| 5151 Jordun Training V | 10 168 | 2 747 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5178 Neck Impaler | 1 194 | 1 194 | `mechanic`: a grab, which never catches a monster (the owner, 2026-12-28). The attack it makes when nobody is caught counts (decision 0082) |
| 5164 Searing Fang III | 30 382 | 19 834 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The stacks are her own Critical Hit Rate: ten levels of one buff, +5% to +50%, 20 s each time | files | 5053, buffs 18837 to 18846, group 696 |
| Each attack that lands gives the stacks once, however many hits it has: +1 level with the battle axe, +2 with the jordun. At level 10 it only starts the 20 s again | files | one event in each piece of an attack, on a hit |
| So five attacks with the jordun give the full +50%, within the first 5 s of a combo, and it never ends in a fight | computed | from the two rows above |
| With it nearly every skill has 100%; Scornful Slash is the exception | player | S170, 2026-04-29 |
| Glorious Advance (attack speed +20%) and Fireborne Rupture (All AP +20) are renewed each time round | player | S170 |
| 6457 Flow: To Ashes replaces the first hit of Glorious Advance; Glorious Advance and Fireborne Rupture take away the start of God Incinerator; Cleansing Flame into Dragon's Maw takes away its charge | player | S170 |
| 5182 Howling Light is cut only by Searing Fang, Frigid Wind or Cleansing Flame | player | S170 |
| Slow, to avoid: Fireborne Rupture into Frigid Wind; Suppress or Glorious Advance into Scornful Slash | player | S170 |
| Never first: 5015, 5044, 5067, 5102, 5130, 5141, 5174 Flow: Suppress, 5182 Flow: Howling Light | files | `class_mechanics_facts.py`, FIRST |

The combos of this page scored again with the app of 2026-12-27: A 11.22 s, 49 682 %/s (1 break); B 9.24 s, 59 395 %/s; Ours 11.57 s, 78 364 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing for the mechanic. 5174 Flow: Suppress after 5164 Searing Fang is a way our data does not have (combo A).

## Open questions

None. (How often the stacks come was answered by the files on 2026-12-27: once for each attack that lands.)
