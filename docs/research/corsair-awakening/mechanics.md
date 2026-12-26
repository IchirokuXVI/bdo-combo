# Corsair Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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
| what the app does today | not counted |
| source of each value | tooltip of 6700 |

## Combos

Both are from the class sheet (S71), by two authors together. A second player was not found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Burst combo | Tyd / Sieg | S71, [sheet](https://docs.google.com/spreadsheets/d/1Ldnomp2_T3w2Fc7d2KvqsH-9v5qWBSam3V-Qk2aHkyc/edit), tab `27/8/26`, row 9 | tab dated 27/8/26 | 7.22 s | 211 027% base, 589 820% with critical hits | `unverified`: read from the formula |
| **B** | Long combo with full Engage | Tyd / Sieg | S71, [sheet](https://docs.google.com/spreadsheets/d/1Ldnomp2_T3w2Fc7d2KvqsH-9v5qWBSam3V-Qk2aHkyc/edit), tab `27/8/26`, row 10 | tab dated 27/8/26 | 11.13 s | 889 246% with critical hits | sure: the author wrote it in a note |

**A**: 6706 Close Quarters: Charge, 6692 Crow's Mark III, 6704 Pirate's Life For Me, 6698 Flow: Earth-render Patraca, 6702 Ocean's Allure, 6720 Wave Blast, 6736 Vigor Rush, 6701 Light 'Em Up, 6695 Cap'n's Orders: Open Fire! III, 6704 Pirate's Life For Me.

**B**: 6706 Close Quarters: Charge, 6678 Close Quarters: Suppress IV, 6704 Pirate's Life For Me, 6702 Ocean's Allure, 6695 Cap'n's Orders: Open Fire! III, 6692 Crow's Mark III, 6703 Wind-piercer Patraca, 6682 Surface-slicer Patraca, 6698 Flow: Earth-render Patraca, 6689 Sun-shielder Patraca III, 6681 Spare No Quarter! IV, 6704 Pirate's Life For Me, 6702 Ocean's Allure, 6720 Wave Blast, 6736 Vigor Rush, 6701 Light 'Em Up.

**Ours**, the best of the generator at 7 s, "Most damage", default Parameters: 6706 Close Quarters: Charge, 6704 Pirate's Life For Me, 6703 Wind-piercer Patraca, 6702 Ocean's Allure, 6692 Crow's Mark III, 6720 Wave Blast, 6736 Vigor Rush, 6518 Absolute: Crashing Wave, 6535 Absolute: Squall, 6581 Absolute: Wave Pout, 6665 Absolute: Tide's Kiss. 6.66 s, 521 574% damage, 78 273 %/s.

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
| 6678 Close Quarters: Suppress IV, row "Closer Quarter Supress ( First part only )": sheet 7 158%, ours 11 158% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 6703 Wind-piercer Patraca, row "Wind piercer patraca ( after crows )": sheet 21 970%, ours 18 046% | `mechanic` | the sheet counts every hit of the tooltip, and 3 924% of the scallywags |
| 6682 Surface-slicer Patraca, row "Surface slicer patraca ( after wind piercer )": sheet 18 968%, ours 15 044% | `mechanic` | the sheet counts every hit of the tooltip, and 3 924% of the scallywags |
| B, time of a step: 5 of 14 within 10%; most apart: Vigor Rush ( after wave blast swap ) (sheet 0.50 s, ours 2.19 s), Crows's Mark Standing (sheet 0.70 s, ours 1.50 s), Light them Up ( no canon dmg ) (sheet 0.50 s, ours 1.07 s), Cap's Orders with follow up (sheet 1.72 s, ours 1.38 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 7 of the 9. All are in the table of times of the overview |
| 6695 Cap'n's Orders: Open Fire! III: in both combos, in none of our three | `our data` | we count 19 394 of 45 256% |
| 6701 Light 'Em Up: in both combos, in none of our three | `mechanic` | most of its damage is of the scallywags it calls |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 6695 Cap'n's Orders: Open Fire! III | 45 256 | 19 394 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 6674 Close Quarters: Basic V | 14 721 | 2 103 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 6678 Close Quarters: Suppress IV | 18 596 | 11 158 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 6696 Heart-catcher Patraca | 1 664 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 6487 Absolute: Splashin' Around | 12 798 | 2 133 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Open questions

- Whether calling the Cannoneer Duo again while it fires starts its 6 shots again.
- No second player was found.
