# Corsair Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Scallywags

| field | value |
|---|---|
| kind | `state` |
| built by, how much | by using skills: 5 Patraca skills call the Actin' Cap'n, 6700 and 6695 the Cannoneer Duo, 6692 Crow's Mark, 6698 Flow: Earth-render Patraca and Entangling Vortex the Trio; 6701 Light 'Em Up all |
| most, and how long | 5 at once for the first and the third kind |
| what it changes | each adds its own attack: the Cap'n 1962% x2, the Trio 2632% x2, the Duo 1846% x2 a shot (max 6 hits) |
| used up or runs out | none attacks by itself: each waits for the order of a skill (the owner, and the files). A Cap'n or a Trio attacks once, 2 hits, and leaves. The Duo does **12 hits** for one order: 6 shots of 2 hits, one shot each 5 s, so 22 152% on one enemy over about 25 s (`computed`), or 27 696% with the bonus of the secret weapon. The owner measured 12 hits, in pairs 5 s apart, on a scarecrow (2026-12-26); `pfw_crio.ai` gives the same count: a first shot, four more, a last one. It stops early if she goes more than 2000 units away. The tooltip says max 6 hits, and the sheet counts one shot |
| when it does not work | more than 5: `unverified` |
| what the app does today | not counted: only her own attacks |
| source of each value | tooltip of 6715; the sheet counts 3924% (Cap'n), 5264% (Trio) and 3692% (Duo); the AI script `pfw_crio.ai` and the attacks of `pfw_crio_normal`, by [`game_files_attack_events.py`](../../../scripts/research/game_files_attack_events.py) |

### Secret weapon

| field | value |
|---|---|
| kind | `toggle` |
| built by, how much | 6700 No Mercy, Scallywags! (6 s) changes the weapon |
| most, and how long | `unverified` |
| what it changes | their attacks do 25% (Cap'n, Duo) or 30% (Trio) more |
| used up or runs out | 6700 again changes it |
| when it does not work | one time in four the weapon of the Trio or the Duo fails (the tooltip's "technical" issues): the attack comes later and without the bonus (`pfw_crio.ai`) |
| what the app does | counted since 2026-12-28: the first two shots, 4 x 1846%, with each call. A call within 10 s of the one before gives none. A fixed time of 25 s for all six shots would pay for shots that land after the combo is over |
| source of each value | tooltip of 6700 |

## Combos

Both are from the class sheet (S71), by two authors together. A second player was not found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Burst combo | Tyd / Sieg | S71, [sheet](https://docs.google.com/spreadsheets/d/1Ldnomp2_T3w2Fc7d2KvqsH-9v5qWBSam3V-Qk2aHkyc/edit), tab `27/8/26`, row 9 | tab dated 27/8/26 | 7.22 s | 211 027% base, 589 820% with critical hits | `unverified`: read from the formula |
| **B** | Long combo with full Engage | Tyd / Sieg | S71, [sheet](https://docs.google.com/spreadsheets/d/1Ldnomp2_T3w2Fc7d2KvqsH-9v5qWBSam3V-Qk2aHkyc/edit), tab `27/8/26`, row 10 | tab dated 27/8/26 | 11.13 s | 889 246% with critical hits | sure: the author wrote it in a note |

**A**: 6706 Close Quarters: Charge, 6692 Crow's Mark III, 6704 Pirate's Life For Me, 6698 Flow: Earth-render Patraca, 6702 Ocean's Allure, 6720 Wave Blast, 6736 Vigor Rush, 6701 Light 'Em Up, 6695 Cap'n's Orders: Open Fire! III, 6704 Pirate's Life For Me.

**B**: 6706 Close Quarters: Charge, 6678 Close Quarters: Suppress IV, 6704 Pirate's Life For Me, 6702 Ocean's Allure, 6695 Cap'n's Orders: Open Fire! III, 6692 Crow's Mark III, 6703 Wind-piercer Patraca, 6682 Surface-slicer Patraca, 6698 Flow: Earth-render Patraca, 6689 Sun-shielder Patraca III, 6681 Spare No Quarter! IV, 6704 Pirate's Life For Me, 6702 Ocean's Allure, 6720 Wave Blast, 6736 Vigor Rush, 6701 Light 'Em Up.

**Ours**, the best of the generator at 7 s, "Most damage", default Parameters: 6706 Close Quarters: Charge, 6704 Pirate's Life For Me, 6703 Wind-piercer Patraca, 6702 Ocean's Allure, 6692 Crow's Mark III, 6720 Wave Blast, 6736 Vigor Rush, 6518 Absolute: Crashing Wave, 6535 Absolute: Squall, 6581 Absolute: Wave Pout, 6665 Absolute: Tide's Kiss. 6.66 s, 521 574% damage, 78 273 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| The sheet's sums have the attacks of the scallywags (3924% for the Cap'n, 5264% for the Trio); ours have not | `mechanic` | the bonus column of the sheet against the tooltip of 6715 |
| A, 6701 Light 'Em Up: cannot follow Vigor Rush (exit); put a wait before it | `not known` | both combos go from Vigor Rush to it, by the order of the sheet's formula |
| 6692 Crow's Mark III, row "Crows's Mark Standing": sheet 23 036%, ours 17 772% | `mechanic` | the sheet counts every hit of the tooltip, and 5 264% of the scallywags |
| 6698 Flow: Earth-render Patraca, row "Flow: Earth Render": sheet 21 572%, ours 16 308% | `mechanic` | the sheet counts every hit of the tooltip, and 5 264% of the scallywags |
| 6720 Wave Blast, row "wave blast": sheet 15 414%, ours 17 262% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 6736 Vigor Rush, row "Vigor Rush ( after wave blast swap )": sheet 15 706%, ours 21 989% | `cut short` | the sheet counts 2 of 2 hits of 7853%: its row leaves the skill early |
| 6701 Light 'Em Up, row "Light them Up ( no canon dmg )": sheet 15 280%, ours 6 092% | `mechanic` | the sheet counts every hit of the tooltip, and 9 188% of the scallywags |
| 6695 Cap'n's Orders: Open Fire! III, row "Cap's Orders with follow up": sheet 48 948%, ours 19 394% | `mechanic` | the sheet counts every hit of the tooltip, and 3 692% of the scallywags |
| A, time of a step: 4 of 10 within 10%; most apart: Vigor Rush ( after wave blast swap ) (sheet 0.50 s, ours 2.19 s), pirate's life crouching 2 (sheet 0.70 s, ours 1.96 s), Cap's Orders with follow up (sheet 1.72 s, ours 1.04 s), Closer Quarter: charge (sheet 0.67 s, ours 0.50 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 6. All are in the table of times of the overview |
| 6678 Close Quarters: Suppress IV, row "Closer Quarter Supress ( First part only )": sheet 7 158%, ours 18 596% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 6703 Wind-piercer Patraca, row "Wind piercer patraca ( after crows )": sheet 21 970%, ours 18 046% | `mechanic` | the sheet counts every hit of the tooltip, and 3 924% of the scallywags |
| 6682 Surface-slicer Patraca, row "Surface slicer patraca ( after wind piercer )": sheet 18 968%, ours 15 044% | `mechanic` | the sheet counts every hit of the tooltip, and 3 924% of the scallywags |
| B, time of a step: 5 of 14 within 10%; most apart: Vigor Rush ( after wave blast swap ) (sheet 0.50 s, ours 2.19 s), Crows's Mark Standing (sheet 0.70 s, ours 1.50 s), Light them Up ( no canon dmg ) (sheet 0.50 s, ours 1.07 s), Cap's Orders with follow up (sheet 1.72 s, ours 1.38 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 7 of the 9. All are in the table of times of the overview |
| 6695 Cap'n's Orders: Open Fire! III: in both combos, in none of our three | `our data` | we count 19 394 of 45 256% |
| 6701 Light 'Em Up: in both combos, in none of our three | `mechanic` | most of its damage is of the scallywags it calls |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 6695 Cap'n's Orders: Open Fire! III | 45 256 | 19 394 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 6696 Heart-catcher Patraca | 1 664 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| 6700 changes the weapon: the text of the skill gives +25% for the Cap'n, +30% for the Trio, +25% for the Duo | files | CRIO_MODE in the text of 6700 |
| 6695 also calls an anchor (helper 60197) | files | effects of 6695 |
| 6704 (F) and 6706 are used twice in a pass | player | S214, 2025-09-20: F twice; the match with 6704 is by its key |

**C**, Borsty, S214, in keys: Shift+Z, RMB, a skill on the hotkey, Shift+E, S+LMB, Shift+F, F, Space, RMB, LMB, Shift+RMB, Shift+LMB, F, Space, and again.

The combos of this page scored again with the app of 2026-12-27: A 9.57 s, 53 301 %/s (1 break); B 14.29 s, 58 453 %/s (1 break); Ours 6.66 s, 78 273 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: whether calling the Duo again starts its 6 shots again (question 46). 6695 counts 19 394%; with F held it is 45 256%, a way our data does not have.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| One pirate with a bomb comes with Wave-breaker, Wind-piercer and Sun-shielder; three with handcannons with Light 'em Up, Crow's Mark and Earth-render; the Cannoneer Duo with Open Fire!, No Mercy and Light 'em Up | player | S234 |
| The Duo stays 60 s and attacks 5 times. A new call places it anew or turns its gun to the target | player | S234. The owner measured 12 hits, 6 pairs, on one call: we trust that |
| 1962% x2 and 2632% x2 for each skill that calls, 1846% x2 for each shot of the Duo | sheet | S71, by Tyd and Sieg |
| No Mercy, 6 s of cooldown, hands a secret weapon to one kind of helper at a time: bomb, then musket, then cannon, in turn | player | S267, 2026-10-27 |
| 6695 Open Fire! has a second attack: 9697% x2 + 12 931% x2, 45 256% where the app has 19 394% | files; sheet | [class-data-figures.md](../class-data-figures.md); S71 |
| Pirate's Life on cooldown does 30%, and a double use is not worth it | sheet; player | S71; S239 |
| Family's Honor and the attack speed of 100% Rage do not add up | player | S232 |
| Open Fire! 12 to 10 s, Suppress 5 to 6 s; Pirate's Life 5 to 4 s | official | S231, 2026-07-02 and 2025-09-18 |

**D**, KIMO, S267, 2026-10-27, keys from one frame: F, Shift + E, S + LMB, S + Q, Shift + F then F held, (A, S or D + F), Shift + RMB, RMB, Shift + LMB, LMB, SPACE, Shift + Q, W + RMB, Shift + Z, RMB, Q.

**In the app**: the Cap'n, the Trio and the Duo count since 2026-12-28, and Open Fire! has its second shot. The secret weapon is left out. Pirate's Life can be used on cooldown, for 30%: no combo of the search gains by it (`computed`). The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: whether calling the Duo again gives more shots (question 46). By S234 a call moves it, which speaks against it.

## Open questions

- Whether calling the Cannoneer Duo again while it fires starts its 6 shots again.
- No second player was found.
