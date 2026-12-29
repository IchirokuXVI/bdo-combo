# Nova Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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
| what the app does | since 2026-12-28 a combo has either the Accel skills or their plain versions. The AP is still an effect of En Garde itself |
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

**Ours**, the best of the generator at 5 s, "Most damage", default Parameters: 5904 Royal Fencing: Fleche III, 5913 Royal Fencing: Lunge, 5907 Starfall III, 5921 Royal Fencing: Riposte, 5901 Royal Fencing: Remise III, 5894 Comet IV, 5912 Accel: Swooping Ring, 5911 Accel: Royal Fencing: Remise, 7401 Accel: Frozen Ring. 6.42 s, 577 833% damage, 89 995 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| B, 5913 Royal Fencing: Lunge: cannot follow Royal Fencing: Lunge (exit); put a wait before it | `our data` | the row is there twice, for the two attacks of a player who uses it again; our order has nothing between them |
| 5911 Accel: Royal Fencing: Remise, row "Accel: Remise": sheet 37 035%, ours 37 035% | none any more | put right on 2026-12-27 |
| A, time of a step: 1 of 7 within 10%; most apart: Riposte (Cancel) (sheet 0.32 s, ours 1.10 s), Accel: Remise (sheet 1.12 s, ours 0.66 s), Accel: Frozen Ring (sheet 1.15 s, ours 1.27 s), Accel: Star's Call (sheet 0.77 s, ours 0.86 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 6. All are in the table of times of the overview |
| 5910 Accel: Royal Fencing: Fleche, row "Accel: Fleche": sheet 37 125%, ours 37 125% | none any more | put right on 2026-12-27 |
| B, time of a step: 3 of 11 within 10%; most apart: Accel: Fleche (sheet 1.53 s, ours 3.21 s), Lunge (sheet 0.25 s, ours 1.64 s), Accel: Remise (sheet 1.12 s, ours 0.66 s), Accel: Frozen Ring (sheet 1.15 s, ours 1.27 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 6 of the 8. All are in the table of times of the overview |
| 5914 Accel: Star's Call: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 8 s, 21 664% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 5877 Absolute: Punishing Trap | 3 144 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |
| 5886 Royal Fencing: Attack V | 12 945 | 2 589 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 5901 Royal Fencing: Remise III | 24 508 | 12 254 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 5764 Absolute: Vengeful Star | 13 601 | 5 292 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Star's Breath for each hit, in %: Slicing Ring 3, Swooping Ring 4, Comet 1, Frozen Ring 4.8, Remise 2.6, Fleche 2, Starfall 4, Lunge 1.5, Star's Call 5, Riposte 2.8, Twisted Orbit 1, Brutal Ring 1.6, Royal Fencing 1.5. Combust Life gives 40 at once | files | `TRAN_ATT_RECOV` in the skill scripts, `USE_SKILL_SRP_RECOVER` of 5909 |
| The Accel versions (5910, 5911, 5912, 5914, 7401) give none | files | the same scripts have no such line |
| Accel is buff 18316, 30 s; En Garde has 30 s of cooldown. So Accel can be kept on if the bar is full again when it ends | files | buff 18316, group 2180 |
| An Accel version starts only with the buff, and the plain version of the same skill only without it: a combo never has both, unless Accel starts or ends in it | files | conditions on group 2180 in the ways |
| To fill the bar first: Frozen Ring, Brutal Ring, Slicing Ring, Star's Call, Combust Life; then the Accel combo | player | S189, 2025-09-30 |
| Our best combo has plain Fleche and Remise beside Accel skills: it cannot be played as written | computed | order of the combo above |

**C**, Borsty, S189, names by the player: Accel: Swooping Ring, Accel: Fleche, Lunge, Starfall, Accel: Remise, Riposte, Accel: Twisted Orbit, Accel: Star's Call, Accel: Frozen Ring, Frozen Ring, Brutal Ring, Slicing Ring. The plain Frozen Ring near the end is where Accel ends, or a second name for the same key: `unverified`.

The combos of this page scored again with the app of 2026-12-27: A 5.95 s, 79 201 %/s; B 15.02 s, 50 611 %/s (1 break); Ours 6.42 s, 89 995 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: whether a hit on 10 enemies gives Star's Breath once or 10 times. It decides whether Accel is always on (question 44).

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| Plain and Accel, as the sheet counts them: 5904 / 5910 Fleche 14 661 and 4125% x9; 5901 / 5911 Remise 6127% x5 and 7407% x5; 5918 / 5914 Star's Call 10 018% x3 and 10 832% x2; Frozen Ring 6847% x5 and 7225% x4; Swooping Ring 7770% x2 and 8710% x2 | sheet | S71, by hiLLo. On cooldown 40% |
| Star's Breath for each hit, in %: Star's Call 5, Starfall 4, Slicing Ring 3, Fleche 2, Brutal Ring 1.6, Twisted Orbit 1. 5923 Fuse Gravity gives 25 at once | official | S231, 2025-04-30 and 2026-06-25 |
| From under 15%, Star's Ring, Fuse Gravity, Star's Ring, 5909 Combust Life and Fuse Gravity fill it to about 90% | player | S232 |
| A loop that never leaves Accel for long is played | player | S250, 2026-07-08 |
| 5894 Comet and 5913 Lunge make 5880 Break Orbit ready again | official | S231, 2025-12-11 |
| 5901 Remise plain has a second set of attacks: 24 508% where the app has 12 254% | files; sheet | [class-data-figures.md](../class-data-figures.md) |

**In the app**: since 2026-12-28 no combo mixes Accel and plain versions. The best of the generator at 10 s is all in Accel, as those of the players: 98 858 %/s, against 98 580 for the one before, which mixed them. The search keeps only its best combos at each step, so leaving some out can also lead it to a better one (`computed`). Lunge can be used on cooldown, for 40%: the best loop of 14 s at most gives 100 779 %/s against 100 229, and no combo of 10 s gains (`computed`). The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): 5910 gives the monster DP -20 of 5904. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

Still missing: nothing that keeps it from being built.

## Open questions

- How much Star's Breath each hit gives.
- No second player was found.

For the game (a test by the owner):

- Nova Awakening: from empty, how many skills fill Star's Breath, and can Accel be kept on without a break?
