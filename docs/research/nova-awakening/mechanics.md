# Nova Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Accel

| field | value |
|---|---|
| kind | `form` |
| built by, how much | each Awakening skill gives Star's Breath for each hit; when it is full, 5908 En Garde (30 s) enters it |
| most, and how long | 30 s |
| what it changes | All AP +40, Casting Speed +15%, and 7 skills become their Accel version: Break Orbit, Twisted Orbit, Remise, Fleche, Swooping Ring, Star's Ring, Star's Call |
| used up or runs out | runs out |
| when it does not work | Star's Breath is not full (the client asks for 1000 of the class counter), or En Garde is on cooldown |
| what the app does today | not checked: the app lets an Accel skill be used at any time, and the AP is an effect of En Garde itself |
| source of each value | tooltip of 5908; buff 18316 in group 2180; `sub resource(4,1000,0)` of 5908 |

### Stars

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 5916 Star's Ring leaves 1 star for each attack |
| most, and how long | `unverified` |
| what it changes | two that fuse pull enemies in |
| used up or runs out | when they fuse |
| when it does not work | the skill is on cooldown |
| what the app does today | not counted; no damage in the tooltip |
| source of each value | tooltip of 5916 |

### Lunge resets two skills

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | hits of 5913 Royal Fencing: Lunge |
| most, and how long | at once |
| what it changes | Break Orbit and Accel: Break Orbit are ready |
| used up or runs out | - |
| when it does not work | Lunge is on cooldown |
| what the app does today | not counted; both are movement |
| source of each value | tooltip of 5913 |

## Combos

Both are from the class sheet (S71), by its author. Both are all in Accel. No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Burst | hiLLo | S71, [sheet](https://docs.google.com/spreadsheets/d/1zex7GRixYp50rnSsM4WQmBSRgZiY934bJS4KpXB5OFI/edit), tab `20/8/26`, row 9 | tab dated 20/8/26 | 4.32 s | 147 857% base, 413 260% with critical hits | sure: the author wrote it in a note |
| **B** | Arbitrary High DPS Accel Combo | hiLLo | S71, [sheet](https://docs.google.com/spreadsheets/d/1zex7GRixYp50rnSsM4WQmBSRgZiY934bJS4KpXB5OFI/edit), tab `20/8/26`, row 10 | tab dated 20/8/26 | 7.88 s | 240 070% base, 670 996% with critical hits | sure: the author wrote it in a note |

**A**: 5914 Accel: Star's Call, 7401 Accel: Frozen Ring, 5912 Accel: Swooping Ring, 5913 Royal Fencing: Lunge, 5907 Starfall III, 5911 Accel: Royal Fencing: Remise, 5921 Royal Fencing: Riposte.

**B**: 5914 Accel: Star's Call, 7401 Accel: Frozen Ring, 5912 Accel: Swooping Ring, 5913 Royal Fencing: Lunge, 5913 Royal Fencing: Lunge, 5907 Starfall III, 5911 Accel: Royal Fencing: Remise, 5921 Royal Fencing: Riposte, 6469 Brutal Ring, 5881 Slicing Ring, 5910 Accel: Royal Fencing: Fleche.

**Ours**, the best of the generator at 5 s, "Most damage", default Parameters: 5904 Royal Fencing: Fleche III, 5913 Royal Fencing: Lunge, 5907 Starfall III, 5921 Royal Fencing: Riposte, 5901 Royal Fencing: Remise III, 5894 Comet IV, 5912 Accel: Swooping Ring, 5911 Accel: Royal Fencing: Remise, 7401 Accel: Frozen Ring. 4.77 s, 466 635% damage, 97 917 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| B, 5913 Royal Fencing: Lunge: cannot follow Royal Fencing: Lunge (exit); put a wait before it | `our data` | the row is there twice, for the two attacks of a player who uses it again; our order has nothing between them |
| 5911 Accel: Royal Fencing: Remise, row "Accel: Remise": sheet 37 035%, ours 22 221% | `our data` | the sheet counts 3 hits of 7407% (at most 3), 2 hits of 7407%; the app has fewer hits |
| A, time of a step: 1 of 7 within 10%; most apart: Riposte (Cancel) (sheet 0.32 s, ours 1.10 s), Accel: Remise (sheet 1.12 s, ours 0.66 s), Accel: Frozen Ring (sheet 1.15 s, ours 1.27 s), Accel: Star's Call (sheet 0.77 s, ours 0.86 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 6. All are in the table of times of the overview |
| 5910 Accel: Royal Fencing: Fleche, row "Accel: Fleche": sheet 37 125%, ours 4 125% | `our data` | the sheet counts 9 hits of 4125% (at most 9); the app has fewer hits |
| B, time of a step: 3 of 11 within 10%; most apart: Accel: Fleche (sheet 1.53 s, ours 3.21 s), Lunge (sheet 0.25 s, ours 1.64 s), Accel: Remise (sheet 1.12 s, ours 0.66 s), Accel: Frozen Ring (sheet 1.15 s, ours 1.27 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 6 of the 8. All are in the table of times of the overview |
| 5914 Accel: Star's Call: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 8 s, 21 664% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 5747 Absolute: Chain Strike | 7 460 | 3 730 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5813 Absolute: Countergambit | 6 696 | 3 348 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5829 Absolute: Flowing Star | 14 520 | 2 904 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5877 Absolute: Punishing Trap | 3 144 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 5836 Absolute: Quoratum's Ascension | 6 328 | 3 164 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 5886 Royal Fencing: Attack V | 12 945 | 2 589 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5904 Royal Fencing: Fleche III | 14 661 | 9 774 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 5901 Royal Fencing: Remise III | 24 508 | 12 254 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 5921 Royal Fencing: Riposte | 23 248 | 11 464 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5764 Absolute: Vengeful Star | 13 601 | 5 292 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Open questions

- How much Star's Breath each hit gives.
- No second player was found.

For the game (a test by the owner):

- Nova Awakening: from empty, how many skills fill Star's Breath, and can Accel be kept on without a break?
