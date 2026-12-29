# Warrior Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Burning Moxie

| field | value |
|---|---|
| kind | `state` |
| built by, how much | hits of the Awakening skills with enemies near (1763, a passive) |
| most, and how long | 2 levels: 5 s with more than 1 enemy, 10 s with more than 5 |
| what it changes | Attack and Movement Speed +10% or +15% |
| used up or runs out | runs out |
| when it does not work | the skill is on cooldown; no enemy near; Executioner and some others |
| what the app does today | not counted; it depends on the number of enemies |
| source of each value | tooltip of 1763 |

### Executioner

| field | value |
|---|---|
| kind | `state` |
| built by, how much | the class's buff of 30 s (Attack Speed +30%) |
| most, and how long | 30 s |
| what it changes | 1758 Flow: Reckless Blow has its full charge at once: 12 601% x2 in place of 7604% x2 |
| used up or runs out | runs out |
| when it does not work | the 30 s are over |
| what the app does today | not counted: the app takes the charge that it finds best |
| source of each value | tooltip of 1758; buff 3277 in group 500 |

## Combos

Both are from videos, by two players. The class has no sheet of this spec in the list of S71.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Warrior Awakening PvE COMBO 🔥 | Sebasu | S134, [video](https://www.youtube.com/watch?v=PDHxmWFrO28), description | 2026-09-14 | not given | not given | sure: written by the player |
| **B** | 2026 Awakening Warrior PvE Guide - BDO Guide Combo & Addons | BiceptimusPrime | S135, [video](https://www.youtube.com/watch?v=xOPKEQ-l2ck), description | 2025-12-08 | not given | not given | sure: written by the player |

**A**: 4839 Frenzied Strikes III, 1736 Solar Flare IV, 1737 Flow: Overwhelm, 1748 Flow: Armor Break, 1728 Balance Strike III, 1729 Flow: Hilt Strike, 6463 Chain: Heaven's Cleave, 1758 Flow: Reckless Blow, 1755 Flow: Ankle Break, 1762 Grave Digging IV, 1738 Flow: Slashing the Dead, 1753 Pulverize III, 1754 Flow: Tempest, 1768 Merciless IV.
The player wrote the names.

**B**: 4839 Frenzied Strikes III, 1736 Solar Flare IV, 1737 Flow: Overwhelm, 1748 Flow: Armor Break, 1728 Balance Strike III, 1729 Flow: Hilt Strike, 6463 Chain: Heaven's Cleave, 1738 Flow: Slashing the Dead, 1758 Flow: Reckless Blow, 1762 Grave Digging IV.
The player wrote the names. The first half of a loop of two; the second half ends with Ankle Break (1755), Pulverize (1753) and Tempest (1754).

**Ours**, the best of the generator at 11 s, "Most damage", default Parameters: 1730 Flow: Knee Kick, 1748 Flow: Armor Break, 1728 Balance Strike III, 1729 Flow: Hilt Strike, 1722 Greatsword Training V, 1762 Grave Digging IV, 1738 Flow: Slashing the Dead, 1737 Flow: Overwhelm, 6463 Chain: Heaven's Cleave, 1753 Pulverize III, 1754 Flow: Tempest, 1755 Flow: Ankle Break, 1748 Flow: Armor Break, 1768 Merciless IV, 1736 Solar Flare IV, 1728 Balance Strike III, 1729 Flow: Hilt Strike, 4839 Frenzied Strikes III, 1738 Flow: Slashing the Dead, 1737 Flow: Overwhelm, 6463 Chain: Heaven's Cleave, 388 Severing Thrust, 2843 Absolute: Counter, 2844 Absolute: Shield Charge. 10.92 s, 1 098 042% damage, 100 527 %/s (made again on 2026-12-28, without Elvia skills, decision 0083).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 1738 Flow: Slashing the Dead: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 1754 Flow: Tempest: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 2843 Absolute: Counter | 7 612 | 2 872 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 1758 Flow: Reckless Blow | 40 410 | 25 202 | `charge`: the tooltip lists the damage before and after a full charge; one use has one of them |
| 1722 Greatsword Training V | 3 356 | 1 572 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2833 Absolute: Heavy Strike | 4 006 | 3 204 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2831 Absolute: Slash | 6 096 | 1 524 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2852 Absolute: Take Down | 2 931 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Burning Moxie comes from nearly every attack of the greatsword: +10% with more than 1 enemy hit, +10% for 10 s or +15% with more than 5 | files | `targets(4,1,0)` and `targets(4,5,0)` on the events of 1763; buffs 22669, 22670, 22677 |
| Its speed is in the group of the usual attack speed buffs (2027), so it does not add to another of them: the higher one counts | files | group 2027 |
| Four flows are held out of the skill before: Flow: Ankle Break, Flow: Overwhelm and two more | player | S193, 2025-09-26: 'hold for 2 skills' |

**C**, Borsty, S193, in keys: W+LMB, Space (held for 2 skills), W+RMB (held for 2), Shift+RMB, S+F, Shift+LMB, Shift+Q, LMB+RMB, S+LMB (held for 2).

The combos of this page scored again with the app of 2026-12-27: A 13.13 s, 52 464 %/s; B 10.17 s, 51 480 %/s; Ours 10.72 s, 94 131 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing that changes damage.

**Buffs, 2026-12-29** (`computed`): 6463 gives its All AP +32 for 10 s. Combo A does 53 284 %/s, against 50 028 before, and B 51 554, against 49 077. Best of the generator at 10 s: 97 237 %/s, against 95 510 before. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- Whether the app should count Burning Moxie as always on: with a pack of more than 5 it is.
