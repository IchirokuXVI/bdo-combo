# Sage Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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
| what the app does today | not counted: the time of a step is the plain one |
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

**Ours**, the best of the generator at 14 s, "Most damage", default Parameters: 6352 Kibelius Training V, 6336 Shock Relay, 6309 Spear Bolt III, 6332 Lightning Surge, 6312 Enlightening Bolt III, 6323 Upsurge IV, 6331 Ator's Spear, 6335 Chain Lightning, 6336 Shock Relay, 6337 Radiant Annihilation, 6340 Ator's Palm, 6230 Dimensional Compression, 6332 Lightning Surge, 6336 Shock Relay, 6331 Ator's Spear, 6327 Lightning Prison IV, 6323 Upsurge IV, 6336 Shock Relay, 6312 Enlightening Bolt III, 6337 Radiant Annihilation, 6339 Ator's Illusion, 6228 Absolute: Form Shift. 13.31 s, 1 114 147% damage, 83 700 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 6329 Flow: Interrogate: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 6352 Kibelius Training V | 4 912 | 1 228 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 6153 Absolute: Kyve Mastery | 16 050 | 2 675 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 6334 Seize | 2 196 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 6323 Upsurge IV | 51 945 | 31 167 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Open questions

- How much faster a skill is when Overcharged.
- What ends the state.

For the game (a test by the owner):

- Sage Awakening: which skills are visibly faster after Bolt, and does one skill use Overcharged up?
