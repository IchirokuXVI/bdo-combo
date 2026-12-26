# Dosa Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Elemental Circles

| field | value |
|---|---|
| kind | `state` |
| built by, how much | each elemental skill leaves a circle of its element (8769) |
| most, and how long | 2 circles, 10 s each; two close together leave only the newer one |
| what it changes | a skill makes the circle of the element it feeds "generate": wood sets off a fire circle, fire an earth one, earth a metal one, metal a water one, water a wood one. That is an attack of 1945%, max 5 hits, and an effect (wood into fire: All Special Attack Extra Damage +2%; metal into water: Damage Reduction Rate +10%). Every elemental skill also gives All AP +22 for 5 s |
| used up or runs out | by the files a circle generates once: it attacks for 2.0 s, then goes. A second skill of the right element during that time can start it again, see below |
| when it does not work | no enemy near the circle, or the wrong element |
| what the app does today | not counted: a combo gets no circle damage and no AP |
| source of each value | tooltip of 8769; order and end of a circle: `prsa_summon_awaken.ai` of the installed client |

**How often a circle generates**, by the files (2026-12-26):

- The attack is 5 hits spread over 2.0 s. After it the circle plays its end and is removed. Nothing in the script brings it back.
- The order "generate" does not check whether the circle is already generating. The forced version, from 8683 Wind Shear, does check it. So a second order during the attack can start it again from its first hit, and the hits not yet done are lost. The end of the circle plays for 3.4 s and has no check either, so an order may still work then. This is our reading of the script, `unverified` in the game.
- A new circle removes the others within 1200 units, but not one that is generating.

Players see the same: Aidex, one of the authors of combo A, reported it as a bug on 2025-10-08 (S154), with a window of about 1.5 to 2 s after the attack is gone. No official answer was found there. A Discord message of the same player (dated 10.02.25, sent by the owner) gives an order of skills with circles that fire twice, and says the timing is very strict. The owner thinks it is not meant to happen.

For a combo, count **one** attack for each circle. The second one is a trick with strict timing; the 14 "gens" of combo A may include it, `unverified`.

## Combos

The four combos are from the class sheet (S71), by two players, each with and without Black Spirit's Rage. The sheet counts the circles as "gens": 14 in A, 11 in B.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Aidex Quadra (14 gens) | Aidex and Quadra | S71, [sheet](https://docs.google.com/spreadsheets/d/1qXwdDE1UqVciG2GisPARDNJdW2vaIhuQEhwMGEHF-yM/edit), tab `DPS (VS)`, row 9 | the tab has no date; read 2026-12-25 | 13.22 s | 262 670% base | sure: the author wrote it in a note |
| **B** | Sasa (11 gens) | Sasa | S71, [sheet](https://docs.google.com/spreadsheets/d/1qXwdDE1UqVciG2GisPARDNJdW2vaIhuQEhwMGEHF-yM/edit), tab `DPS (VS)`, row 10 | the tab has no date; read 2026-12-25 | 12.22 s | 233 834% base | sure: the author wrote it in a note |
| **C** | Aidex Quadra BSR (14 gens) | Aidex and Quadra | S71, [sheet](https://docs.google.com/spreadsheets/d/1qXwdDE1UqVciG2GisPARDNJdW2vaIhuQEhwMGEHF-yM/edit), tab `DPS (VS)`, row 11 | the tab has no date; read 2026-12-25 | 14.75 s | 290 623% base | sure: the author wrote it in a note |
| **D** | Sasa BSR (11 gens) | Sasa | S71, [sheet](https://docs.google.com/spreadsheets/d/1qXwdDE1UqVciG2GisPARDNJdW2vaIhuQEhwMGEHF-yM/edit), tab `DPS (VS)`, row 12 | the tab has no date; read 2026-12-25 | 14.40 s | 274 216% base | sure: the author wrote it in a note |

**A**: 8769 Elements: Generate, 8801 Water: Weave IV, 8803 Water: Flood, 8809 Metal: Pour, 8808 Earth: Reap, 8806 Fire: Spread, 8797 Metal: Temper IV, 8804 Metal: Alloy, 8793 Earth: Till IV, 8807 Nail Down, 8789 Fire: Blaze IV, 8785 Wood: Bend IV, 8806 Fire: Spread, 8805 Wood: Stake.

**B**: 8769 Elements: Generate, 8806 Fire: Spread, 8805 Wood: Stake, 8789 Fire: Blaze IV, 8785 Wood: Bend IV, 8776 Sundering Sweep, 8801 Water: Weave IV, 8803 Water: Flood, 8809 Metal: Pour, 8793 Earth: Till IV, 8797 Metal: Temper IV, 8804 Metal: Alloy, 8808 Earth: Reap.

**C**: 8769 Elements: Generate, 8801 Water: Weave IV, 8803 Water: Flood, 8809 Metal: Pour, 8808 Earth: Reap, 8806 Fire: Spread, 8797 Metal: Temper IV, 8804 Metal: Alloy, 8793 Earth: Till IV, 8807 Nail Down, 8789 Fire: Blaze IV, 8802 Fire: Burst, 8785 Wood: Bend IV, 8806 Fire: Spread, 8805 Wood: Stake.

**D**: 8769 Elements: Generate, 8806 Fire: Spread, 8805 Wood: Stake, 8789 Fire: Blaze IV, 8802 Fire: Burst, 8785 Wood: Bend IV, 8776 Sundering Sweep, 8801 Water: Weave IV, 8803 Water: Flood, 8809 Metal: Pour, 8793 Earth: Till IV, 8797 Metal: Temper IV, 8804 Metal: Alloy, 8808 Earth: Reap.

**Ours**, the best of the generator at 13 s, "Most damage", default Parameters: 8806 Fire: Spread, 8789 Fire: Blaze IV, 8801 Water: Weave IV, 8809 Metal: Pour, 8797 Metal: Temper IV, 8793 Earth: Till IV, 8776 Sundering Sweep, 8761 Dual Slash, 8631 Morning Fog, 8670 Absolute: Taeguk, 8656 Absolute: Fogbloom, 8764 Reverse: Blade Waltz, 8678 Absolute: Cloud Shield. 12.36 s, 680 450% damage, 55 049 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| The sheet adds 9725% for each circle that generates (14 in A); ours adds nothing | `mechanic` | 1945% x5 of the tooltip of 8769 is 9725% |
| 8803 Water: Flood, 8804 Metal: Alloy and 8802 Fire: Burst count 0 | `our data` | their tooltips give twice another skill's damage; they are held after it |
| A, 8769 Elements: Generate: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 8803 Water: Flood: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 8804 Metal: Alloy: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| C, 8802 Fire: Burst: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| 8769 Elements: Generate, row "Generate": sheet 9 725%, ours 0% | `mechanic` | 1945% x5: one circle that generates |
| 8801+8803 Water: Weave IV, row "Water: Weave -> Water: Flood": sheet 28 257%, ours 17 451% | `our data` | the sheet counts 3 times the tooltip; the app has fewer hits |
| 8809 Metal: Pour, row "Metal: Pour (Accel, skip 1st hit)": sheet 17 108%, ours 24 029% | `cut short` | the sheet counts 2 of 2 hits of 8554%: its row leaves the skill early |
| 8797+8804 Metal: Temper IV, row "Metal: Temper -> Metal: Alloy": sheet 34 444%, ours 17 222% | `our data` | the sheet counts 2 times the tooltip; the app has fewer hits |
| 8805 Wood: Stake, row "Wood: Stake - 2 Hit": sheet 19 639%, ours 7 210% | `our data` | the sheet counts 2 hits of 3605% (at most 2), 3 hits of 4143% (at most 3); the app has fewer hits |
| A, time of a step: 6 of 9 within 10%; most apart: Wood: Stake - 2 Hit (sheet 1.80 s, ours 3.37 s), Earth: Till into Nail Down (sheet 1.23 s, ours 1.54 s), Fire: Spread (sheet 0.55 s, ours 0.65 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 3. All are in the table of times of the overview |
| 8776 Sundering Sweep, row "Sundering Sweep - 1 Hit": sheet 5 252%, ours 7 197% | `cut short` | the sheet counts 1 of 1 hits of 5252%: its row leaves the skill early |
| B, time of a step: 5 of 8 within 10%; most apart: Earth: Reap (sheet 1.78 s, ours 4.10 s), Wood: Stake - 1 Hit (sheet 1.15 s, ours 1.00 s), Fire: Blaze (sheet 0.98 s, ours 0.87 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 1 of the 3. All are in the table of times of the overview |
| 8789+8802 Fire: Blaze IV, row "Fire: Blaze -> Fire: Burst": sheet 31 048%, ours 15 524% | `our data` | the sheet counts 2 times the tooltip; the app has fewer hits |
| 8805 Wood: Stake, row "Wood: Stake - Full Cast": sheet 32 068%, ours 7 210% | `our data` | the sheet counts 2 hits of 3605% (tooltip: 1) and 3 hits of 4143% (tooltip: 1) and 3 hits of 4143% (tooltip: 1); the app has fewer hits |
| C, time of a step: 5 of 8 within 10%; most apart: Wood: Stake - Full Cast (sheet 2.55 s, ours 3.37 s), Earth: Till into Nail Down (sheet 1.23 s, ours 1.54 s), Fire: Spread (sheet 0.55 s, ours 0.65 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 3. All are in the table of times of the overview |
| D, time of a step: 5 of 7 within 10%; most apart: Earth: Reap (sheet 1.78 s, ours 4.10 s), Wood: Stake - Full Cast (sheet 2.55 s, ours 1.00 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 1 of the 2. All are in the table of times of the overview |
| 8785 Wood: Bend IV: in all the combos, in none of our three | `mechanic` | the players put it where its element generates; we do not count that |
| 8805 Wood: Stake: in all the combos, in none of our three | `mechanic` | the players put it where its element generates; we count 7210 of 32 068% |
| 8808 Earth: Reap: in all the combos, in none of our three | `mechanic` | the players put it where its element generates |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 8642 Absolute: Blade Waltz | 18 702 | 12 468 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 8615 Absolute: Cloudveil | 9 048 | 4 524 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 8775 Enlightened Blade Mastery V | 7 488 | 1 872 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 8635 Absolute: Fog Cleave | 9 108 | 6 408 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 8611 Absolute: Taehak Way of Hwando | 9 520 | 1 904 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 8805 Wood: Stake | 11 891 | 7 210 | `our data`: only the first attack is counted |

## Open questions

- How many of the 14 circles of combo A are second attacks of the same circle.
