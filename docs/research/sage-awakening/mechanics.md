# Sage Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Overcharged

| field | value |
|---|---|
| kind | `state` |
| built by, how much | using a skill after another ("comboing", 6269), but not one that is on cooldown |
| most, and how long | until the next Bolt or Lightning Surge: `unverified` |
| what it changes | 6338 Bolt can be used on cooldown; skills after Bolt or 6332 Lightning Surge are faster; how much faster is not in the tooltip |
| used up or runs out | `unverified` |
| when it does not work | 6336 Shock Relay and 6332 Lightning Surge used on cooldown |
| what the app does | the damage is right: it is the same. The time of a step is the one of the way in from the skill before |
| source of each value | tooltips of 6269, 6332, 6336 and 6338 |

### Reset

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | 6307 Reset (600 s) |
| most, and how long | at once |
| what it changes | every cooldown is over |
| used up or runs out | - |
| when it does not work | - |
| what the app does today | not counted: once in 10 minutes |
| source of each value | tooltip of 6307 |

## Combos

Both are from videos, by two players. The class sheet (S71) has the combo of a third in a note (row 62) but no total for it.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Sage Awakening PvE COMBO & ADDONS | Borsty | S120, [video](https://www.youtube.com/watch?v=xkITni3fBHs), description | 2025-09-25 | not given | not given | sure: written by the player |
| **B** | Black Desert Online: Sage Awakening PvE COMBO | Zjester00 | S152, [video](https://www.youtube.com/watch?v=ERd67Hbo-4s), description | 2026-02-27 | not given | not given | sure: written by the player |

**A**: 6336 Shock Relay, 6335 Chain Lightning, 6337 Radiant Annihilation, 6331 Ator's Spear, 6312 Enlightening Bolt III, 6336 Shock Relay, 6309 Spear Bolt III, 6332 Lightning Surge, 6323 Upsurge IV, 6315 Rift Storm III, 6328 Flow: Judgment, 6327 Lightning Prison IV, 6329 Flow: Interrogate.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. The text also has the names for consoles, in another order.

**B**: 6336 Shock Relay, 6337 Radiant Annihilation, 6335 Chain Lightning, 6327 Lightning Prison IV, 6329 Flow: Interrogate, 6309 Spear Bolt III, 6312 Enlightening Bolt III, 6323 Upsurge IV, 6331 Ator's Spear.
The player wrote the names.

**Ours**, the best of the generator at 14 s, "Most damage", default Parameters: 6352 Kibelius Training V, 6336 Shock Relay, 6309 Spear Bolt III, 6332 Lightning Surge, 6312 Enlightening Bolt III, 6323 Upsurge IV, 6331 Ator's Spear, 6335 Chain Lightning, 6336 Shock Relay, 6337 Radiant Annihilation, 6340 Ator's Palm, 6230 Dimensional Compression, 6332 Lightning Surge, 6336 Shock Relay, 6331 Ator's Spear, 6327 Lightning Prison IV, 6323 Upsurge IV, 6336 Shock Relay, 6312 Enlightening Bolt III, 6337 Radiant Annihilation, 6339 Ator's Illusion, 6228 Absolute: Form Shift. 13.31 s, 1 114 147% damage, 83 700 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 6329 Flow: Interrogate: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 6352 Kibelius Training V | 4 912 | 1 228 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 6153 Absolute: Kyve Mastery | 16 050 | 2 675 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 6334 Seize | 2 196 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |
| 6323 Upsurge IV | 51 945 | 31 167 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| No buff and no counter of the client stands for Overcharged. What is there: the ways out of some actions lead to other starts of the next skill (`_C`, `_NoSpear`), whose first attack comes at the same frame in those we looked at | files | ways into 6331, 6335, 6337 and 6338 |
| 6338 Bolt starts from inside other skills whether it is on cooldown or not. In the app it is a step since 2026-12-28, on cooldown too | files | `usable_in_cooldown` of 6338 |
| Shock Relay comes twice in a round, between two groups of skills | player | S120 (combo A), 2025-09-25; S190, 2025-11-26, starts with Shift+E and Space instead |
| The 2nd and 3rd attacks of 6330 take the damage of Spear Bolt | tooltip | 2026-12-24 |

**C**, Minessota, S190, in keys: Shift+E, Space, RMB, S+RMB, S+LMB, F, S+F, W+F, W+Q, RMB, Shift+RMB, Shift+LMB, Shift+F, Shift+X, LMB, Shift+Q.

The combos of this page scored again with the app of 2026-12-27: A 15.09 s, 50 330 %/s; B 9.38 s, 54 815 %/s; Ours 13.31 s, 83 700 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: how much faster a skill is after Bolt or Lightning Surge: the files show no number for it and no source gives one (old question 27).

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| Overcharged comes from using 6338 Bolt or Impaling Flash right after a lightning skill. The next skill comes out faster, with an extra effect, and uses it up; the next link gives it again | player | S253, in Japanese. It fits the tooltip of 6338 ("Using this skill after other skills will Overcharge it") |
| Shock Relay (RMB) between two skills cuts the slow start of most skills that follow. It may be used all the time, on cooldown too; the critical rate +30% comes only off cooldown | player | S263, 2026-06-30, in Korean |
| No source says how much faster | nothing found | S231, S71, S232, S243, S246, S247, S253 read for it |
| Skills comboed out of a skill used on cooldown do not get Overcharged | tooltip; files | 6336; `SAGE_AWAKEN_MECHANISM_COOL` |
| On cooldown: 6336 Shock Relay 60%, 6332 Lightning Surge (5184% x2) 70% | sheet | S71, by diego77b |
| 6309 Spear Bolt and 6330 Aftershock: 2699% a hit, x1.15 and x1.3 with what stands before them | sheet | S71 |
| Critical rate +30% and +50% of two skills do not add up; nor All AP +20 and +30. The highest counts | sheet | S71 |
| 6323 Upsurge goes on into a second set of attacks: 51 945% where the app has 31 167% | files | [class-data-figures.md](../class-data-figures.md) |
| 6307 Reset makes all skills ready; each of many skills takes 3 or 6 s off its 600 s | player; Frame Atlas | S246; S28 |

**F**, patek, S254, 2026-02-08, keys: RMB, W + F, SPACE, S + F, S + RMB held, F, S + LMB, Shift + X held, Shift + RMB held, W + F, SPACE, RMB, Shift + F, and again.

**In the app**: right in damage. Since 2026-12-28 Bolt can be used on cooldown, and so can Shock Relay at 60% and Lightning Surge at 70%, as the sheet counts them: the best of the generator at 10 s gives 92 355 %/s against 86 212 (`computed`). The time of a step after Bolt may be a little long. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: how much faster a skill is when Overcharged (question 27). It can only be read from footage frame by frame or tested.

## Open questions

- How much faster a skill is when Overcharged.
- What ends the state.

For the game (a test by the owner):

- Sage Awakening: which skills are visibly faster after Bolt, and does one skill use Overcharged up?
