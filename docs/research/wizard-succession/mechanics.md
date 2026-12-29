# Wizard Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Quickened Spell

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | using a skill of the same element while a skill of tier 3 is on cooldown (4981 to 4985, passives) |
| most, and how long | at once |
| what it changes | the cooldown is shorter. Fire (Meteor Shower): -4 s for Fireball, -6 s for Fireball Explosion, Bolide or Rain of Fire. Lightning (Voltaic Discharge): -4 s for Lightning, -6 s for Lightning Storm, Residual Lightning or Voltaic Pulse. Earth (Earthquake): -3 s for Earth Arrow or Earth's Response, -6 s for Equilibrium Break. Ice (Blizzard): -2 s for Freezing, -5 s for Frigid Fog or Aqua Jail Explosion |
| used up or runs out | - |
| when it does not work | the skill of tier 3 is ready |
| what the app does | counted since 2026-12-28, also from one pass of a loop to the next. Combo A gives 65 591 %/s against 24 652 before: 4999 comes again after 8 s in place of 30 |
| source of each value | tooltips of 4981, 4982, 4983, 4984 and 4985 |

### One Prime of each pair

| field | value |
|---|---|
| kind | `choice` |
| built by, how much | learned: one of two, for each of 11 pairs, all "Prime:" skills at their last rank: 4944 or 4945 Meteor Shower (Areal, Focus); 4949 or 4950 Blizzard (Domain, Storm); 4954 or 4955 Lightning Storm (High Voltage, Strike); 4957 or 4958 Earth's Response (Flow, Destruction); 4959 or 4960 Earthquake (Evade, Destruction); 4993 or 4995 Fireball Explosion (Areal, Spread); 4998 or 4999 Voltaic Discharge (Focus, Diffuse); 5304 or 5306 Frigid Fog (Disrupt, Control); 5310 or 5312 Residual Lightning (Combo, High Voltage); 4961 Equilibrium Break or 4965 Aqua Jail Explosion; 4963 Voltaic Pulse or 4967 Bolide of Destruction |
| most, and how long | always: a combo uses the same one of a pair from start to end |
| what it changes | which skills a combo may use. The other one of the pair is not learned, so it can not come even once |
| used up or runs out | never in a fight |
| when it does not work | - |
| what the app does today | the generator and the suggestions keep one skill of each choice, and Checks names a combo that has two ([decision 0066](../../../specs/decisions/0066-skills-that-cannot-be-learned-together.md), since #117). The combo of ours below was made before |
| source of each value | the owner, from the game, 2026-12-26 (the rule, with Fireball Explosion as the example); `not_with`, from the files ([classes.md](../game-files/classes.md), "Which version of a skill") |

## Combos

Both are from the class sheet (S71): its author names A "with Discharge reset", that is with this mechanic, and gives B to another player.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Medium Earth/lightning Combo with Discharge reset | Tyd | S71, [sheet](https://docs.google.com/spreadsheets/d/1eBCLYu-hR0bZDCmtyEMx30_5iv-HZFzTL3LSdymWBKY/edit), tab `28/8/25`, row 9 | tab dated 28/8/25 | 9.77 s | 320 303% base, 882 246% with critical hits | sure: the author wrote it in a note |
| **B** | Louisasa Infinite Combo (Non BSR) | Louisasa | S71, [sheet](https://docs.google.com/spreadsheets/d/1eBCLYu-hR0bZDCmtyEMx30_5iv-HZFzTL3LSdymWBKY/edit), tab `28/8/25`, row 13 | tab dated 28/8/25 | 9.97 s | 313 447% base, 854 849% with critical hits | `unverified`: read from the formula |

**A**: 4961 Prime: Equilibrium Break, 4960 Prime: Earthquake: Destruction, 4999 Prime: Voltaic Discharge: Diffuse, 4945 Prime: Meteor Shower: Focus, 4963 Prime: Voltaic Pulse, 5306 Prime: Frigid Fog: Control III, 5308 Prime: Lightning III, 4955 Prime: Lightning Storm: Strike, 5312 Prime: Residual Lightning: High Voltage III, 4995 Prime: Fireball Explosion: Spread III, 4991 Prime: Fireball III, 2170 Rain of Fire, 4999 Prime: Voltaic Discharge: Diffuse.

**B**: 4963 Prime: Voltaic Pulse, 4960 Prime: Earthquake: Destruction, 4961 Prime: Equilibrium Break, 4945 Prime: Meteor Shower: Focus, 5314 Prime: Earth Arrow III, 4991 Prime: Fireball III, 4995 Prime: Fireball Explosion: Spread III, 5306 Prime: Frigid Fog: Control III, 4999 Prime: Voltaic Discharge: Diffuse, 5308 Prime: Lightning III, 4955 Prime: Lightning Storm: Strike, 5312 Prime: Residual Lightning: High Voltage III, 5314 Prime: Earth Arrow III, 4991 Prime: Fireball III, 2170 Rain of Fire.

**Ours**, the best of the generator at 10 s, "Most damage", default Parameters: 4047 Lightning Spear, 4940 Succession: Magic Arrow, 2750 Sage's Rage, 4993 Prime: Fireball Explosion: Areal III, 5306 Prime: Frigid Fog: Control III, 4998 Prime: Voltaic Discharge: Focus, 4960 Prime: Earthquake: Destruction, 4999 Prime: Voltaic Discharge: Diffuse, 4963 Prime: Voltaic Pulse, 4995 Prime: Fireball Explosion: Spread III, 4961 Prime: Equilibrium Break, 4993 Prime: Fireball Explosion: Areal III, 5306 Prime: Frigid Fog: Control III, 2750 Sage's Rage, 4940 Succession: Magic Arrow. 9.79 s, 797 261% damage, 81 456 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| Our best combo uses 4993 with 4995 Prime: Fireball Explosion, and 4998 with 4999 Prime: Voltaic Discharge | `mechanic` | only one of each pair can be learned. Ours can not be played, so its figure is too high to compare with; A and B keep to one of each pair |
| A uses 4999 Prime: Voltaic Discharge twice in 9.8 s | `mechanic` | 30 s less 4 + 6 + 6 + 6 s for the four skills between; the rest is the time of the combo |
| A, 4963 Prime: Voltaic Pulse: cannot follow Prime: Meteor Shower: Focus (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| A, 4999 Prime: Voltaic Discharge: Diffuse: on cooldown, ready in 20.44 s; put a wait before it | `mechanic` | its second use rests on the shorter cooldown: Voltaic Pulse, Lightning, Lightning Storm and Residual Lightning come between, 4 skills of its element: 22 of its 30 s |
| B, 5314 Prime: Earth Arrow III: cannot follow Prime: Meteor Shower: Focus (exit); put a wait before it | `not known` | the order of the combo is `unverified`, so this is a doubt, not an error |
| 4945 Prime: Meteor Shower: Focus, row "Prime Meteor": sheet 45 024%, ours 45 024% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 5 of 13 within 10%; most apart: Prime Voltaic Discharge Diffuse (sheet 1.17 s, ours 3.10 s), Prime Meteor (sheet 0.85 s, ours 2.77 s), Rain of fire (sheet 1.13 s, ours 2.67 s), Prime Voltaic Pulse (sheet 0.72 s, ours 1.37 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 8 of the 8. All are in the table of times of the overview |
| B, time of a step: 8 of 15 within 10%; most apart: Rain of fire (sheet 1.13 s, ours 3.03 s), Prime Meteor (sheet 0.85 s, ours 2.44 s), Prime Earth Arrow (sheet 0.47 s, ours 1.26 s), Prime Voltaic Pulse (sheet 0.72 s, ours 1.37 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 7 of the 7. All are in the table of times of the overview |
| 4955 Prime: Lightning Storm: Strike: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 7 s, 15 584% a use), and our three combos leave it out: the search ranks others higher |
| 4945 Prime: Meteor Shower: Focus: in both combos, in none of our three | `our data` | it counts 0: the hits of the meteors were not read |
| 2170 Rain of Fire: in both combos, in none of our three | `our search` | it hits in our engine, and our three combos leave it out |
| 4991 Prime: Fireball III: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 3 s, 13 902% a use), and our three combos leave it out: the search ranks others higher |
| 4993 Prime: Fireball Explosion: Areal III: we repeat it, no player does | `our search` | cooldown 7 s, 13 788% a use: it is ready again within the combo, and the search takes it |
| 4940 Succession: Magic Arrow: we repeat it, no player does | `our search` | cooldown 0 s, 5 143% a use: it is ready again within the combo, and the search takes it |
| 2750 Sage's Rage: we repeat it, no player does | `our search` | cooldown 7 s, 5 916% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 4965 Prime: Aqua Jail Explosion | 34 698 | 17 352 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5308 Prime: Lightning III | 16 092 | 8 046 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 4972 Prime: Multiple Magic Arrows | 20 460 | 10 230 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The seconds are arguments of the passives: fire 4 and 6, ice 2 and 5, lightning 4 and 6, earth 3 and 6 | files | `SUCCESSION_MAGE_ELEMENT_FIRE2(4,6)` and the like in 4982 to 4985: they agree with the tooltips |
| The endless combo is ordered so that Meteor Shower, Earthquake and Voltaic Discharge keep coming back | player | S192, 2026-03-12 |
| The first hit of Fireball Explosion is cancelled to save time | player | S192, 2026-03-12: S+F |
| With the Black Spirit's Rage, Blizzard and Lightning Spear take turns | player | S192, 2026-03-12 |

**C**, Louisasa, S192, in keys: W+C, Shift+F, S+C, S+LMB+RMB, LMB+RMB, S+LMB, RMB, S+Q, Shift+RMB, S+F (first hit cancelled), RMB, RMB, LMB+RMB, S+LMB, F.
**D**, Borsty, S191, in keys: W+C, S+C, S+LMB+RMB, Shift+F, Shift+RMB, Shift+LMB+RMB, S+F, RMB (2), S+Q, S+LMB, RMB, F, LMB+RMB, A or D+LMB; Shift+RMB and Shift+LMB+RMB take turns.

The combos of this page scored again with the app of 2026-12-27: A 35.72 s, 24 652 %/s (1 break); B 12.37 s, 68 886 %/s; Ours 9.79 s, 81 456 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing.

**Buffs, 2026-12-29** (`computed`): the magic damage reduction of 4957, 4958, 4961, 4965 and 5314 (-20) counts ([decision 0086](../../../specs/decisions/0086-magic-damage-reduction.md)). Combo A does 67 993 %/s, against 63 861 before, and B 70 757, against 66 704. Best of the generator at 10 s: 89 003 %/s, against 84 878 before. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- Whether a skill used on cooldown makes the other shorter too. Taken as no for now, `unverified`: the owner's judgement on 2026-12-26, to be tested later. Trying the class that day, the owner could not use skills on cooldown. The tooltip of Fireball (4991) has no line about a use on cooldown, which agrees; those of Lightning (5308) and Earth's Response: Flow (4957) say "Damage reduced during cooldown", so the question is left for these two.

For the game (a test by the owner):

- Wizard Succession: can Lightning (S+F) be used again within its 5 s? If it can, does that use still take 4 s off Voltaic Discharge?
