# Guardian Succession: mechanics and combos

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
| source of each value | tooltips of 5053 and 5227; buffs 18837 to 18844 and more in group 696 |

## Combos

A and B are from the class sheet (S71), by two players; C is a third, from a video older than a year.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Delynth's Example Combo | Delynth | S71, [sheet](https://docs.google.com/spreadsheets/d/1dW2kFIVlQnjbhC_eV97kY5UkvL7QvEuhl2onR_aWfhA/edit), tab `20/8/26`, row 9 | tab dated 20/8/26 | 9.43 s | 261 553% base, 731 041% with critical hits | `unverified`: read from the formula |
| **B** | Doll's DPS Combo | Doll | S71, [sheet](https://docs.google.com/spreadsheets/d/1dW2kFIVlQnjbhC_eV97kY5UkvL7QvEuhl2onR_aWfhA/edit), tab `20/8/26`, row 10 | tab dated 20/8/26 | 9.88 s | 311 736% base, 871 302% with critical hits | `unverified`: read from the formula |
| **C** | BDO Guardian Succ PvE COMBO & ADDONS (Check Description) | Borsty | S146, [video](https://www.youtube.com/watch?v=4GLiaEz97-8), description | 2025-10-04 | not given | not given | sure: written by the player |

**A**: 5197 Prime: Mountain Slam IV, 5190 Prime: Avalanche Strike III, 5200 Prime: Mutilation III, 5210 Prime: Black Blood Slaughter, 5124 Gate Crasher, 5204 Prime: Black Blood Circle IV, 5063 Flow: Black Blood Eruption, 5212 Prime: Claw Reveal, 5208 Prime: Boulder Crush IV.

**B**: 5197 Prime: Mountain Slam IV, 5190 Prime: Avalanche Strike III, 5212 Prime: Claw Reveal, 5208 Prime: Boulder Crush IV, 5210 Prime: Black Blood Slaughter, 5124 Gate Crasher, 5204 Prime: Black Blood Circle IV, 5063 Flow: Black Blood Eruption, 5190 Prime: Avalanche Strike III, 5200 Prime: Mutilation III, 5210 Prime: Black Blood Slaughter, 5197 Prime: Mountain Slam IV.

**C**: 5212 Prime: Claw Reveal, 5197 Prime: Mountain Slam IV, 5200 Prime: Mutilation III, 5210 Prime: Black Blood Slaughter, 5190 Prime: Avalanche Strike III, 5208 Prime: Boulder Crush IV, 5193 Prime: Savage Hack III, 5124 Gate Crasher, 5204 Prime: Black Blood Circle IV.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. A/D+RMB has no skill in our data and is left out.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 5212 Prime: Claw Reveal, 5190 Prime: Avalanche Strike III, 5200 Prime: Mutilation III, 5210 Prime: Black Blood Slaughter, 5124 Gate Crasher, 5193 Prime: Savage Hack III, 5212 Prime: Claw Reveal, 5197 Prime: Mountain Slam IV, 5190 Prime: Avalanche Strike III, 5204 Prime: Black Blood Circle IV. 8.72 s, 683 852% damage, 78 445 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 5063 Flow: Black Blood Eruption: left out, no time in our data | `our data` | no attack of it was read; the sheet has it at 33 168% |
| A, 5212 Prime: Claw Reveal: cannot follow Prime: Black Blood Circle IV (exit); put a wait before it | `our data` | it comes after 5063 Flow: Black Blood Eruption, which our data has no time for |
| B, 5190 Prime: Avalanche Strike III: cannot follow Prime: Black Blood Circle IV (exit); put a wait before it | `our data` | it comes after 5063 Flow: Black Blood Eruption, which our data has no time for |
| 5204 Prime: Black Blood Circle IV, row "Black Blood Circle (Instant LMB) into Eruption": sheet 33 168%, ours 22 112% | `our data` | the sheet counts 3 of 3 hits of 11056%; the app has fewer hits |
| 5063 Flow: Black Blood Eruption, row "Flow: Black Blood Eruption slower": sheet 33 168%, ours 0% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 5208 Prime: Boulder Crush IV, row "Boulder Crush": sheet 44 760%, ours 44 760% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 4 of 8 within 10%; most apart: Mountain Slam fast (sheet 0.80 s, ours 1.32 s), Black Blood Circle (Instant LMB) into Eruption (sheet 1.42 s, ours 0.99 s), Gate Crasher fast with post cancel (sheet 0.93 s, ours 1.14 s), Claw Reveal faster (sheet 0.47 s, ours 0.60 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 4. All are in the table of times of the overview |
| B, time of a step: 2 of 11 within 10%; most apart: Mountain Slam fast (sheet 0.80 s, ours 3.65 s), Mountain Slam fast (sheet 0.80 s, ours 1.79 s), Gate Crasher fast with post cancel (sheet 0.93 s, ours 1.55 s), Avalanche Strike (sheet 0.85 s, ours 1.24 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 9 of the 9. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 5204 Prime: Black Blood Circle IV | 34 384 | 22 112 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5062 Absolute: Chokeslam | 980 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The stacks are those of Guardian Awakening, from 5227 with buffs of their own: ten levels, 20 s | files | 5227, buffs 19946 to 19955, group 750 |
| The passive reaches 50% critical, and the Succession passive gives All AP +12 | player | S171, 2026-02-11, for the patch of 2026-02-12 |
| Used on cooldown first: Mountain Slam (monster DP down), Black Blood Circle, Avalanche Strike. Then Claw Reveal, and Mutilation into Black Blood Slaughter. Boulder Crush and Savage Hack fill | player | S171 |
| Gate Crasher does much, but its long start is cut only after Mountain Slam, Fierce Disdain, Avalanche Strike or Black Blood Slaughter | player | S171; the tooltip of 5124 says it comes out at once after certain skills |
| A free order is better than a fixed loop | player | S171 |
| 5063 Flow: Black Blood Eruption repeats the damage of 5204 and has no time in our data, so combos A and B miss it | tooltip; our data | 5063 |
| Never first: 5015, 5044, 5102, 5141, 5210 Prime: Black Blood Slaughter | files | `class_mechanics_facts.py`, FIRST |

The combos of this page scored again with the app of 2026-12-27: A 10.48 s, 61 958 %/s (2 breaks); B 19.75 s, 43 888 %/s (3 breaks); C 10.49 s, 60 255 %/s; Ours 8.72 s, 78 445 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: the time and the damage of 5063 Flow: Black Blood Eruption; 5204 counts 22 112% of 34 384%.

## Open questions

None. (How often the stacks come was answered by the files on 2026-12-27: once for each attack that lands.)
