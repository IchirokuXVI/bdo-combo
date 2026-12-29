# Witch Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Elemental arrows

| field | value |
|---|---|
| kind | `state` |
| built by, how much | the element of the Succession skill before 4978 Prime: Multiple Magic Arrows |
| most, and how long | the next skill |
| what it changes | another attack of 10 410% x2 and an effect by element: fire a wider area, lightning faster, ice and earth an effect on the enemy |
| used up or runs out | 4978 itself |
| when it does not work | 4978 is on cooldown, or the skill before is not a Succession skill |
| what the app does | right since 2026-12-27: the attack of the element out of a skill of an element, 21 204% for a use, where the sheet has 20 820%. The files have a start of its own for it, so no state is needed |
| source of each value | tooltips of 4935 and 4978 |

### Elemental Flow

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | a Succession skill after another (4935, a passive) |
| most, and how long | the next skill |
| what it changes | it starts faster; how much is not in the tooltip |
| used up or runs out | - |
| when it does not work | the skill is on cooldown |
| what the app does today | partly: by the ways from one skill into the next |
| source of each value | tooltip of 4935 |

### One Prime of each pair

| field | value |
|---|---|
| kind | `choice` |
| built by, how much | learned: one of two, for each of 11 pairs, all "Prime:" skills at their last rank: 4988 or 4989 Meteor Shower (Areal, Focus); 4949 or 4950 Blizzard (Domain, Storm); 4996 or 4997 Lightning Storm (High Voltage, Strike); 4957 or 4958 Earth's Response (Flow, Destruction); 5315 or 5316 Earthquake (Evade, Destruction); 4993 or 4995 Fireball Explosion (Areal, Spread); 4998 or 4999 Voltaic Discharge (Focus, Diffuse); 5304 or 5306 Frigid Fog (Disrupt, Control); 5320 or 5461 Residual Lightning (Combo, High Voltage); 4962 Equilibrium Break or 4966 Aqua Jail Explosion; 4964 Voltaic Pulse or 4968 Bolide of Destruction |
| most, and how long | always: a combo uses the same one of a pair from start to end |
| what it changes | which skills a combo may use. The other one of the pair is not learned, so it can not come even once |
| used up or runs out | never in a fight |
| when it does not work | - |
| what the app does today | the generator and the suggestions keep one skill of each choice, and Checks names a combo that has two ([decision 0066](../../../specs/decisions/0066-skills-that-cannot-be-learned-together.md), since #117). The combo of ours below was made before |
| source of each value | the files. The owner confirmed the same rule for the Wizard on 2026-12-26, not for the Witch; `not_with`, from the files ([classes.md](../game-files/classes.md), "Which version of a skill") |

## Combos

Both are from the class sheet (S71), by its author. The arrows come after an elemental skill three times in A and twice in B. No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Medium Combo assuming cast speed buff up | Resto (timings by Soul0) | S71, [sheet](https://docs.google.com/spreadsheets/d/17Ulip4j2E1L58VRd7STRLl4UPSHFax52DtIkcSDcQho/edit), tab `28/8/25`, row 9 | tab dated 28/8/25 | 8.37 s | 278 785% base, 766 203% with critical hits | sure: the author wrote it in a note |
| **B** | Infinite Combo Cycle 1 | Resto (timings by Soul0) | S71, [sheet](https://docs.google.com/spreadsheets/d/17Ulip4j2E1L58VRd7STRLl4UPSHFax52DtIkcSDcQho/edit), tab `28/8/25`, row 10 | tab dated 28/8/25 | 7.58 s | 245 553% base, 665 085% with critical hits | sure: the author wrote it in a note |

**A**: 5314 Prime: Earth Arrow III, 5306 Prime: Frigid Fog: Control III, 4978 Prime: Multiple Magic Arrows, 4999 Prime: Voltaic Discharge: Diffuse, 5308 Prime: Lightning III, 5461 Prime: Residual Lightning: High Voltage III, 4995 Prime: Fireball Explosion: Spread III, 4963 Prime: Voltaic Pulse, 4978 Prime: Multiple Magic Arrows, 4962 Prime: Equilibrium Break, 4991 Prime: Fireball III, 4989 Prime: Meteor Shower: Focus, 5316 Prime: Earthquake: Destruction, 4978 Prime: Multiple Magic Arrows.

**B**: 4963 Prime: Voltaic Pulse, 4978 Prime: Multiple Magic Arrows, 5314 Prime: Earth Arrow III, 4991 Prime: Fireball III, 4962 Prime: Equilibrium Break, 5308 Prime: Lightning III, 5461 Prime: Residual Lightning: High Voltage III, 4997 Prime: Lightning Storm: Strike, 5306 Prime: Frigid Fog: Control III, 4978 Prime: Multiple Magic Arrows, 5314 Prime: Earth Arrow III, 4991 Prime: Fireball III, 4995 Prime: Fireball Explosion: Spread III, 4999 Prime: Voltaic Discharge: Diffuse.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 4991 Prime: Fireball III, 4978 Prime: Multiple Magic Arrows, 4998 Prime: Voltaic Discharge: Focus, 3144 Absolute: Dagger Stab, 2752 Sage's Thunder, 5461 Prime: Residual Lightning: High Voltage III, 4993 Prime: Fireball Explosion: Areal III, 4978 Prime: Multiple Magic Arrows, 4995 Prime: Fireball Explosion: Spread III, 4999 Prime: Voltaic Discharge: Diffuse, 5308 Prime: Lightning III, 5306 Prime: Frigid Fog: Control III, 4978 Prime: Multiple Magic Arrows, 5302 Prime: Freeze III, 4940 Succession: Magic Arrow. 7.89 s, 695 442% damage, 88 131 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| Our best combo uses 4993 with 4995 Prime: Fireball Explosion, and 4998 with 4999 Prime: Voltaic Discharge | `mechanic` | only one of each pair can be learned. Ours can not be played, so its figure is too high to compare with; A and B keep to one of each pair |
| Our best has 131 180 %/s, the most of the specs compared | `our data` | 4978 Prime: Multiple Magic Arrows counts 63 036% every 3 s |
| A, 4963 Prime: Voltaic Pulse: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 5316 Prime: Earthquake: Destruction: cannot follow Prime: Meteor Shower: Focus (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 4978 Prime: Multiple Magic Arrows, row "MMA (Elemental)": sheet 20 820%, ours 21 204% | none any more | put right since the page was written (#118 to #128) |
| 4963 Prime: Voltaic Pulse, row "Voltaic Pulse (before MMA)": sheet 17 820%, ours 0% | `our data` | no damage of it was read for this spec |
| 4989 Prime: Meteor Shower: Focus, row "Meteor Shower: Focus (before MMA)": sheet 27 588%, ours 27 588% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 1 of 13 within 10%; most apart: Meteor Shower: Focus (before MMA) (sheet 0.97 s, ours 4.91 s), MMA (Elemental) (sheet 0.38 s, ours 2.45 s), Earth Arrow (sheet 0.49 s, ours 1.43 s), Earthquake: Destruction (sheet 1.05 s, ours 1.83 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 12 of the 12. All are in the table of times of the overview |
| B, time of a step: 3 of 13 within 10%; most apart: Voltaic Discharge: Diffuse (sheet 1.17 s, ours 2.50 s), MMA (Elemental) (sheet 0.38 s, ours 0.62 s), Equilibrium Break (sheet 0.88 s, ours 0.99 s), Residual Lightning: High Voltage (sheet 0.50 s, ours 0.61 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 10 of the 10. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 4966 Prime: Aqua Jail Explosion | 34 698 | 17 352 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5308 Prime: Lightning III | 16 092 | 8 046 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 3232 Absolute: Staff Attack | 5 667 | 1 889 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The arrows of an element come only from the actions of a skill of that element: each has its own way in (`..ADD_W_C_Fire`, `_Ice`, `_Lightning`, `_Earth`). From any other action the plain arrows start, and the extra attack comes only if the key is held | files | action chart, ways into 4978 |
| On cooldown 4978 still starts from inside other skills, with an attack line of its own and without the effect of the element | files, tooltip | line 3 of 4978; 3 s cooldown |
| The app now counts 21 204% for 4978, near the sheet's 20 820%. The 63 036% of the older rows on this page is out of date | computed | `combo_compare.mjs score`, 2026-12-27 |
| Multiple Magic Arrows is woven in several times a round because its cooldown is short; Speed Spell on cooldown; Blizzard: Domain only as filler; no fixed loop | player | S186, 2026-09-17 |
| 5308 Prime: Lightning is held for two casts | player | S187, 2025-10-11. The app counts one: 8046% of 16 092% |
| 4964 is the Witch's Prime: Voltaic Pulse, of the pair 4964 and 4968. 4963, which A and B on this page have, is the Wizard's number: that is why it has no time and no damage there | files | `not_with` of the two classes |

**C**, Borsty, S187, in keys: W+C, S+RMB, S+C, S+Q, S+E, S+F, F (held for 2), LMB+RMB, S+LMB, RMB, and last one of Shift+RMB, Shift+LMB+RMB, S+LMB+RMB and Shift+F in turn.

The combos of this page scored again with the app of 2026-12-27: A 11.94 s, 59 883 %/s (1 break); B 9.71 s, 63 216 %/s (1 break); Ours 7.89 s, 88 131 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing for the mechanic. The damage of 4989 Meteor Shower: Focus and 4950 Blizzard: Storm (the app counts 0), and the time of 4964.

**Buffs, 2026-12-29** (`computed`): the magic damage reduction of 4957, 4958, 4962, 4966 and 5314 (-20) counts ([decision 0086](../../../specs/decisions/0086-magic-damage-reduction.md)). Combo A does 62 751 %/s, against 58 194 before, and B 65 258, against 61 005. Best of the generator at 10 s: 86 399 %/s, against 82 303 before. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- Whether 4978 on cooldown is still used by the players: A has it three times in 8.4 s, and its cooldown is 3 s.
- No second player was found.
