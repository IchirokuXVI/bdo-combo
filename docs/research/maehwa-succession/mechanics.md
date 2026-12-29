# Maehwa Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Red Petals and Red Blade

| field | value |
|---|---|
| kind | `state` |
| built by, how much | one petal for each use of 4687 Prime: Decapitation and 4177 Prime: Dragon Bite; Chase gives up to 2 |
| most, and how long | 3 petals start Red Blade, 30 s |
| what it changes | with 3 petals, Prime: Carver, Divider, Decapitation, Red Moon or Blooming starts Red Blade, which counts as holding the Tiger Blade: those skills get their second set of attacks. All AP +24 while it is on (4176 Prime: Blooming Stride) |
| used up or runs out | runs out; 4687 and 4177 start its time again |
| when it does not work | Chase makes no petal with the Tiger Blade drawn |
| what the app does | not counted one by one: with Red Blade always on, nothing asks for them. The AP +24 is up when a fight starts and for 30 s after each 4687 or 4177 |
| source of each value | tooltips of 4687, 4177; buff 18634 in group 683; `sub resource(4,2,0)` in the ways in of 4687 |

### Tiger Blade

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 1554 (150 s) |
| most, and how long | 30 s |
| what it changes | the same second set of attacks, Attack Speed +23% |
| used up or runs out | runs out; 4684 Prime: Red Moon puts it away |
| when it does not work | - |
| what the app does | counted as always on since 2026-12-28: the files are read with the buff up, so 4674, 4682 and 4684 have their Red pieces, damage and times |
| source of each value | tooltip of 1554 |

### Prime: Blade of Maehwa

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 4243 (180 s) |
| most, and how long | 30 s |
| what it changes | All AP +35, Attack Speed +20%; six skills do 422% more |
| used up or runs out | runs out |
| when it does not work | the 422% not with the Tiger Blade drawn |
| what the app does today | not counted |
| source of each value | tooltip of 4243 |

### Arrows of the bow

| field | value |
|---|---|
| kind | `counter` |
| built by, how much | 3183 Absolute: Stub Arrow loads 3, and fires a charged shot that takes none |
| most, and how long | 3, for 150 s in the files (the tooltip says 180) |
| what it changes | 4244 Prime: Charged Stub Arrow comes out only with an arrow, 2 x 3194% |
| used up or runs out | one for each 4244. The last starts the 14 s cooldown of 3183, which cannot load before |
| when it does not work | the next charged shot begins only after the bow's end move |
| what the app does | counted since 2026-12-28; a combo starts with no arrow on the bow |
| source of each value | measured by the owner, 2026-12-28 ([fixed-damage.md](../game-files/fixed-damage.md), "Third round"); buffs 6556, 6552 and 6551 |

### Maehwa's Will

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | 6793 (12 s) |
| most, and how long | - |
| what it changes | gives the AP and accuracy of Red Blade again when it ends |
| used up or runs out | - |
| when it does not work | ready again when Red Blade starts |
| what the app does today | not counted |
| source of each value | tooltip of 6793 |

## Combos

A and B are from the class sheet (S71); C is a second player, from a video older than a year.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Medium Combo (Prio damage) | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/14RzMwNcl-bTS_s8tSJC6g6BolCmAtue5Pc0_SSx7jWI/edit), tab `DPS`, row 9 | the tab has no date; read 2026-12-25 | 7.95 s | 235 195% base, 656 842% with critical hits | `unverified`: read from the formula |
| **B** | Hold LMB Combo | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/14RzMwNcl-bTS_s8tSJC6g6BolCmAtue5Pc0_SSx7jWI/edit), tab `DPS`, row 12 | the tab has no date; read 2026-12-25 | 3.15 s | 112 316% base, 313 923% with critical hits | `unverified`: read from the formula |
| **C** | BDO Maehwa Succ PvE COMBO & ADDONS | Borsty | S142, [video](https://www.youtube.com/watch?v=lJ5oDsiFEG4), description | 2025-09-29 | not given | not given | sure: written by the player |

**A**: 4677 Prime: Carver IV, 4680 Prime: Blind Thrust IV, 4181 Prime: Blind Slash, 4684 Prime: Red Moon III, 2746 Chaos: Crimson Gust, 4036 Decapitating Dragon, 4674 Prime: Blooming III, 4177 Prime: Dragon Bite, 4687 Prime: Decapitation IV, 4689 Prime: Petal Swirl, 1545 Razorblade Corolla, 4185 Prime: Whirlwind Cut, 4682 Prime: Divider III.

**B**: 4684 Prime: Red Moon III, 2746 Chaos: Crimson Gust, 4036 Decapitating Dragon, 4674 Prime: Blooming III, 4687 Prime: Decapitation IV, 4689 Prime: Petal Swirl.

**C**: 4677 Prime: Carver IV, 4680 Prime: Blind Thrust IV, 4687 Prime: Decapitation IV, 4177 Prime: Dragon Bite, 4684 Prime: Red Moon III, 2746 Chaos: Crimson Gust, 4036 Decapitating Dragon, 4185 Prime: Whirlwind Cut, 4682 Prime: Divider III, 1545 Razorblade Corolla.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. "Hold for 2 Skills" is taken as 4687 then 4177, and 4185 then 4682: `unverified`.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 4680 Prime: Blind Thrust IV, 1619 Backstab, 4181 Prime: Blind Slash, 4677 Prime: Carver IV, 4674 Prime: Blooming III, 3181 Absolute: Roundhouse Kick, 4684 Prime: Red Moon III, 2746 Chaos: Crimson Gust, 4036 Decapitating Dragon, 1545 Razorblade Corolla, 4177 Prime: Dragon Bite, 4687 Prime: Decapitation IV, 4689 Prime: Petal Swirl, 4682 Prime: Divider III, 4680 Prime: Blind Thrust IV, 1619 Backstab. 7.66 s, 648 296% damage, 84 582 %/s (made again on 2026-12-28, without Elvia skills, decision 0083).

## Differences

| what | reason | what was checked |
|---|---|---|
| 4677 Prime: Carver IV, row "Red: Carver + Extra (fast)": sheet 16 848%, ours 11 230% | `mechanic` | every hit of the tooltip; the row is the Red Blade version |
| 4680 Prime: Blind Thrust IV, row "Blind Thrust + Backstab": sheet 12 366%, ours 5 070% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 4036 Decapitating Dragon, row "Decapitating Dragon (2)": sheet 12 644%, ours 17 710% | `cut short` | the sheet counts 2 of 2 hits of 6322%: its row leaves the skill early |
| 4674 Prime: Blooming III, row "Red: Blooming": sheet 30 632%, ours 21 226% | `mechanic` | the row is the Red Blade version |
| 4687 Prime: Decapitation IV, row "Red: Decapitation (2)": sheet 10 928%, ours 16 392% | `mechanic` | 2 of 2 hits of 2732%, 1 of 2 hits of 5464%; the row is the Red Blade version |
| 1545 Razorblade Corolla, row "Razorblade Corolla (skip 1)": sheet 21 670%, ours 27 088% | `cut short` | the sheet counts 6 hits of 2709% (tooltip: 2) and 1 hits of 5417% (tooltip: 2): its row leaves the skill early |
| 4185 Prime: Whirlwind Cut, row "Whirlwind Cut (1+2+3+Ultimate)": sheet 29 162%, ours 10 596% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 4682 Prime: Divider III, row "Red: Divider (7)": sheet 28 119%, ours 17 464% | `mechanic` | the row is the Red Blade version |
| A, time of a step: 2 of 13 within 10%; most apart: Blind Thrust + Backstab (sheet 0.33 s, ours 1.78 s), Red: Divider (7) (sheet 1.50 s, ours 2.42 s), Red: Red Moon (sheet 0.72 s, ours 1.47 s), Whirlwind Cut (1+2+3+Ultimate) (sheet 1.12 s, ours 0.38 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 8 of the 11. All are in the table of times of the overview |
| B, time of a step: 1 of 6 within 10%; most apart: Petal Swirl (sheet 0.47 s, ours 4.56 s), Red: Red Moon (sheet 0.72 s, ours 1.52 s), Red: Blooming (no postcancel) (sheet 0.77 s, ours 0.53 s), Chaos: Crimson Gust (sheet 0.57 s, ours 0.65 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 5. All are in the table of times of the overview |
| 4684 Prime: Red Moon III: in all the combos, in none of our three | `our search` | it hits in our engine (cooldown 7 s, 33 170% a use), and our three combos leave it out: the search ranks others higher |
| 1619 Backstab: we repeat it, no player does | `our search` | cooldown 6 s; it follows Blind Thrust quickly |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 4243 Prime: Blade of Maehwa | 422 | 0 | `mechanic`: its 422% goes to other skills |
| 4677 Prime: Carver IV | 16 848 | 11 230 | `mechanic`: the second set of attacks needs Red Blade or the Tiger Blade |
| 4177 Prime: Dragon Bite | 11 668 | 3 686 | `mechanic`: two of its lines need the Tiger Blade |
| 3186 Absolute: Dragon Claw | 7 152 | 3 852 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3175 Absolute: Slice | 7 155 | 2 385 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 1566 Ultimate: Nemesis Slash | 4 917 | 2 871 | counted since 2026-12-28: its 3 attacks of 957%, right after Nemesis Slash |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Red Blade is buff 18634, group 683. The versions with it have pieces of their own | files | pieces with `TWO` that ask for the buff |
| 4687 with 2 petals or more goes to the version that starts Red Blade | files | `sub resource(4,2,0)`: the third petal is its own |
| 4674 Prime: Blooming ends its last attack at frame 27 to 29 with Red Blade, against 83 without | files | first frame of its third line |
| Two dashes and S+LMB start the passive before the fight | player | S142, 2025-09-29 |
| After Shift+Q, Shift+X and Shift+Z are used in turn, each with LMB | player | S142, 2025-09-29 |

**D**, Borsty, S142, in keys: Shift+LMB, Space, LMB+RMB (held for 2 skills), Shift+Q, Shift+X or Shift+Z in turn, LMB, A/D+LMB (held for 2), Shift+F.

The combos of this page scored again with the app of 2026-12-27: A 13.28 s, 41 244 %/s; B 7.97 s, 35 360 %/s; C 9.37 s, 44 814 %/s; Ours 7.62 s, 74 963 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

The damage of the second set of attacks is in tooltips of its own, "Red:" and the name of the skill: 2034 Blooming 15 316% x2, 6788 Red Moon 4977% x4 and 7467% x2, 6785 Divider 4017% a hit, 13 at most (read 2026-12-28). Carver and Decapitation do the same numbers as without it.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| Red Blade changes 4674 Blooming, Divider, Decapitation and Red Moon: a second set of attacks, a shorter time, more damage and more life back; its AP buff comes with it. Once on it never has to end | player | S268, 2026-10-22; it agrees with the owner |
| Before a hunt: Chase twice, then Divider | player | S268; S232 |
| In Red Blade: Blooming 15 316% x2; Divider 4017% a hit, up to 12; Carver 2809% x2 + 5615% x2; Red Moon 4977% x4 + 7467% x2; Decapitation 5464% x2 | sheet | S71, by Netherax |
| Red Moon, its follow-up and Decapitation run on with LMB held: about 91 000% in all, from behind when possible. Decapitation is used twice in a pass | player | S268 |
| On cooldown: Carver 33%, Decapitation 37%, Petal Swirl 30%, Blind Thrust 47% | sheet | S71 |
| Three loops on a DPS meter, 2026-09-16: two at 3500 to 3600 and one at 3900. The last is harder and did worse in a hunt; the creator plays the second | player | S261 |
| Blooming 15 to 12 s, and with LMB after Decapitating Dragon; Blind Slash 8 to 7 s; Crimson Gust 15 to 9 s | official | S231, 2026 |
| 4677 Carver and 4177 Dragon Bite have a second attack: 16 848 and 11 668%, app 11 230 and 3686% | files | [class-data-figures.md](../class-data-figures.md) |

**In the app**: since 2026-12-28 a combo is made of the skills as they are with Red Blade on: Blooming does 30 632% and its last hit lands at frame 29, not 91. The best of the generator at 10 s gives 86 583 %/s against 77 311 (`computed`). The four skills of the sheet can be used on cooldown for 30 to 47%. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): the first hit of 1538 Carver: Typhoon, from its first start, gives the monster DP -20 of 4677. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

**AP of Red Blade, 2026-12-29** (`computed`): All AP +24 counts, from passive 4170 of [`class-passives.json`](../damage/class-passives.json). The best of the generator at 10 s gives 91 300 %/s against 83 696, 9% more, with the same skills. In the files the hits of 4687 and 4177 give the buff (27055, 30 s, group 2066) together with Red Blade's own (18634).

Still missing: the times of the five skills in Red Blade as the app needs them; they are in the client's files, to be read when it is built.

## Open questions

- How the figures of the "Red" rows of the sheet are made: they are not always a whole number of the tooltip's hits.
- Whether starting Red Blade uses all three petals.
