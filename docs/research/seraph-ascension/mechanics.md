# Seraph Ascension: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Sacramentum and Purgatum

| field | value |
|---|---|
| kind | `form` |
| built by, how much | 9769 (Sacramentum) or 9796 (Purgatum), after absorbing 100% of the Black Spirit's Rage |
| most, and how long | 60 s |
| what it changes | each form opens its own skills, "Sacra:" and "Purga:". In Sacramentum the normal skills still work, with their normal damage (the owner). No buff that stacks was found for either form: buffs 4568 and 4558 only mark the form, and the tooltips of 9769 and 9796 name only the skills and Black Spirit's Rage. The attack speed that stacks is Unshakable Will, below, which needs no form. For Purgatum the owner was not asked; combo B uses normal skills in it |
| used up or runs out | runs out, or ends on a mount or with another weapon; one ends the other |
| when it does not work | without 100% Black Spirit's Rage. Sacra: and Purga: skills never go together: Purgatum closes the Sacramentum skills (tooltip of 9796) |
| what the app does today | the skills of the three forms are all open at the same time, so our combos mix Sacra: with Purga: |
| source of each value | tooltips of 9769 and 9796; the owner, from the game, 2026-12-26; buffs 4568 (group 2410) and 4558 (group 2409) |

### Unshakable Will

| field | value |
|---|---|
| kind | `state` |
| built by, how much | starters: Line Breaker, Rising Slash, Oblique Rising Slash, Fling Kick, Twin Rising Slash, Mark of Judgment. Then each step opens the next |
| most, and how long | each step 5 s; attack speed up to +15%, 10 s |
| what it changes | Chain I opens 9703 Flow: Impelling Slash and 9712 Flow: Shouldersmite; Chain II opens 9707 Combo: Crushing Descent; Chain III opens 9708 Combo: Bone Breaker. The chain stays open while some other skills are used in between |
| used up or runs out | runs out, or used by the next step |
| when it does not work | the speed is not given while the skill is on cooldown |
| what the app does today | the steps follow only in the ways our engine knows; 9708 has no damage and no time |
| source of each value | tooltip of 9849; buffs 4588, 4598, 4603 (chains), 22669, 22670, 22677 (speed) |

### Sacra: Proclamatio

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 9847 (180 s) |
| most, and how long | 30 s |
| what it changes | `unverified`: the buff exists, what asks for it was not found |
| used up or runs out | runs out |
| when it does not work | - |
| what the app does today | not counted |
| source of each value | buff 4618 in group 2412 |

### Focus: Crossing Slash

| field | value |
|---|---|
| kind | `choice` |
| built by, how much | 9854, learned or not |
| most, and how long | always on |
| what it changes | changes 9727 Crossing Slash; how much is `unverified` |
| used up or runs out | never |
| when it does not work | - |
| what the app does today | not counted |
| source of each value | the list of skills |

## Combos

The class sheet (S71) was not read: its author turned downloads off. A and C are from a public note of the players, B from a guide video.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Sacra Form Infinite Combo V1 | Louisasa, with Doll | S141, [note](https://hackmd.io/@louisasa-lab/H1cPX2tmZl) | 2026-01-17 | 8.86 s | 812 854% with critical hits | sure: written by the player |
| **B** | Purgatum Combo (Seraph Post Nerfs PvE guide) | Mangle | S140, [video](https://www.youtube.com/watch?v=J_yoiCYNy68), description | 2026-09-16 | not given | not given | sure: written by the player |
| **C** | Normal Form Infinite Combo V1 | Louisasa, with Doll | S141, [note](https://hackmd.io/@louisasa-lab/H1cPX2tmZl) | 2026-01-17 | 9.10 s | 748 340% with critical hits | sure: written by the player |

**A**: 9783 Sacra: Impelling Thrust III, 9776 Sacra: Crossing Slash III, 9773 Sacra: Poena Divina IV, 9691 Absolute: Fling Kick, 9719 Absolute: Flow: Divine Opening, 9712 Absolute: Flow: Shouldersmite, 9707 Absolute: Combo: Crushing Descent, 9708 Combo: Bone Breaker, 9795 Sacra: Grave Sundering IV, 9787 Sacra: Culling the Dead IV, 9685 Absolute: Rising Slash, 9712 Absolute: Flow: Shouldersmite, 9707 Absolute: Combo: Crushing Descent, 9708 Combo: Bone Breaker.
With 25% more attack speed from Black Spirit's Rage. The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**B**: 9859 Purga: Judgment of Justice, 9817 Purga: Whirling Wrath IV, 9735 Absolute: Impelling Thrust, 9855 Combo: Wrenching Impale, 9803 Purga: Spreading Violence III, 9800 Purga: Enslar's Greatsword Arts III, 9825 Purga: Piercing Despair IV, 9833 Purga: Raining Curses IV, 9829 Purga: Bursting Rancor IV, 9821 Purga: Seething Hatred IV.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. The combo for Purgatum. W+LMB held is Impelling Thrust, then Combo: Wrenching Impale.

**C**: 9735 Absolute: Impelling Thrust, 9727 Absolute: Crossing Slash, 9731 Absolute: Impelling Surge, 9691 Absolute: Fling Kick, 9719 Absolute: Flow: Divine Opening, 9712 Absolute: Flow: Shouldersmite, 9707 Absolute: Combo: Crushing Descent, 9708 Combo: Bone Breaker, 9747 Absolute: Grave Sundering, 9739 Absolute: Culling the Dead, 9685 Absolute: Rising Slash, 9712 Absolute: Flow: Shouldersmite, 9707 Absolute: Combo: Crushing Descent, 9708 Combo: Bone Breaker.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 9853 Impelling Crush, 9691 Absolute: Fling Kick, 9719 Absolute: Flow: Divine Opening, 9783 Sacra: Impelling Thrust III, 9855 Combo: Wrenching Impale, 9712 Absolute: Flow: Shouldersmite, 9707 Absolute: Combo: Crushing Descent, 9773 Sacra: Poena Divina IV, 9858 Sacra: Judgment of Justice, 9795 Sacra: Grave Sundering IV, 9858 Sacra: Judgment of Justice, 9783 Sacra: Impelling Thrust III, 9825 Purga: Piercing Despair IV, 9716 Absolute: Armor Crush. 8.88 s, 908 750% damage, 102 284 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| Our best combo uses 9853 (normal), 9783 (Sacramentum) and 9825 (Purgatum) together | `mechanic` | normal and Sacramentum skills go together (the owner), but not with a Purgatum skill, which needs the other form. Ours can not be played |
| A: 8.86 s and 812 854% in the note, B is not given; ours takes 12.85 s for A | `mechanic` | the players have 25% more attack speed from the Black Spirit's Rage, and the chain lets them go from one skill to the next sooner |
| A, 9773 Sacra: Poena Divina IV: cannot follow Sacra: Crossing Slash III (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| A, 9708 Combo: Bone Breaker: left out, no time in our data | `our data` | no time and no damage in `game-skills.json`; the players use it after every Crushing Descent |
| B, 9821 Purga: Seething Hatred IV: cannot follow Purga: Bursting Rancor IV (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| C, 9731 Absolute: Impelling Surge: cannot follow Absolute: Crossing Slash (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 9858 Sacra: Judgment of Justice: we repeat it, no player does | `our data` | its cooldown is not in our data (0 s), so the search may use it as often as it wants |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 9679 Gallows Grip | 6 840 | 0 | `our data`: no attack was read |
| 9676 Absolute: Goyen's Greatsword Arts | 7 976 | 1 994 | `variant`: basic attacks |
| 9829 Purga: Bursting Rancor IV | 81 268 | 0 | `mechanic`: a charge, and in Purgatum only |
| 9800 Purga: Enslar's Greatsword Arts III | 35 856 | 8 964 | `variant`: basic attacks |
| 9809 Purga: Perpetual Persecution III | 30 018 | 15 372 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Open questions

- The note counts critical hits and the back attack in its damage; it was not compared with our base damage.
- The cooldowns of 9858 and 9859.
- Whether normal skills keep their normal damage in Purgatum too.

For the game (a test by the owner):

- Seraph: the cooldown of Sacra: and Purga: Judgment of Justice.
