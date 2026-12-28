# Agent Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Prime: Gannicus's Gambit

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 9968 (180 s) |
| most, and how long | 30 s |
| what it changes | 9967 Prime: Hexround: Engage attacks 3 more times while it is on (tooltip): 30 hits in place of 15 on one scarecrow, from one use. They come in groups of 5 in the same second, so an attack is likely 5 hits, and 3 attacks become 6 (the owner, from the game, 2026-12-26, Marni's Combat Analyzer: 2 490.2 damage in hits of 109.0 and critical hits of 251.4, which only 9 and 6 of them make; with the critical rate of the buff, 7 542.8 in critical hits of 251.4, so 30). A hit did the same damage with and without the buff, though the buff gives All AP +30: not explained |
| used up or runs out | runs out |
| when it does not work | on cooldown |
| what the app does | 15 hits, 27 270%, and 30 with the class buff ticked, since 2026-12-28 |
| source of each value | tooltip of 9968; buff 4798 |

### Hexround Reaper

| field | value |
|---|---|
| kind | `state` |
| built by, how much | the hexround of 9967 is in the air; other skills then make it fire |
| most, and how long | as long as the hexround is out: `unverified` |
| what it changes | some skills give the hexround an extra attack (passive 9985) |
| used up or runs out | the hexround ends |
| when it does not work | the skill that triggers it is on cooldown |
| what the app does today | not counted |
| source of each value | tooltip of 9985; the sheet gives 27 270% (15 x 1818%) to 9967 |

### Piercing Round or Explosive Round

| field | value |
|---|---|
| kind | `choice` |
| built by, how much | picked in the skill window: 9993 or 9994 |
| most, and how long | always on |
| what it changes | Piercing: all Damage Reduction -25 on hits, and it changes Run 'N Gun, Dash 'N Fire, Mozambique Drill and Concealed Weapon. Explosive: skill damage +10% on Suppressive Shot and Reaper's Barrage; attack 4 has no bullet damage |
| used up or runs out | never |
| when it does not work | - |
| what the app does today | neither is counted |
| source of each value | tooltips of 9993 and 9994; decision 0065 |

## Combos

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Menzies Combo | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1aXRP-lma2jCV_EC_lciF_V78UG5PZYEfJX1pXUwBxKA/edit), tab `Release`, row 9 | the tab has no date; read 2026-12-25 | 9.30 s | 297 290% base | `unverified`: read from the formula |
| **B** | Slay's New Combo | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1aXRP-lma2jCV_EC_lciF_V78UG5PZYEfJX1pXUwBxKA/edit), tab `Release`, row 11 | the tab has no date; read 2026-12-25 | 9.97 s | 270 449% base | `unverified`: read from the formula |

**A**: 9967 Prime: Hexround: Engage, 7988 Prime: Mozambique Drill, 7967 Prime: Last Words IV, 7975 Prime: Death Ring IV, 7987 Prime: Run 'N Gun, 7989 Prime: Death Comes Spinnin', 7971 Prime: Bulletstorm IV, 7978 Prime: Scatterin' Hell III, 9970 Sin, 7988 Prime: Mozambique Drill, 7967 Prime: Last Words IV.

**B**: 9967 Prime: Hexround: Engage, 7987 Prime: Run 'N Gun, 7975 Prime: Death Ring IV, 7971 Prime: Bulletstorm IV, 7978 Prime: Scatterin' Hell III, 9970 Sin, 7987 Prime: Run 'N Gun, 7967 Prime: Last Words IV, 7990 Prime: Obsidian Powder, 7987 Prime: Run 'N Gun, 7988 Prime: Mozambique Drill, 7985 Prime: Suppressive Shot.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 7984 Prime: Reaper's Barrage III, 7988 Prime: Mozambique Drill, 7967 Prime: Last Words IV, 7975 Prime: Death Ring IV, 7971 Prime: Bulletstorm IV, 7978 Prime: Scatterin' Hell III, 7990 Prime: Obsidian Powder, 7984 Prime: Reaper's Barrage III, 9967 Prime: Hexround: Engage. 11.36 s, 889 134% damage, 78 254 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| 9967 Prime: Hexround: Engage, row "Hexround: Engage": sheet 27 270%, ours 27 270% | none any more | put right since the page was written (#118 to #128) |
| 7988 Prime: Mozambique Drill, row "Mozambique Drill (fast)": sheet 32 761%, ours 32 761% | none any more | put right since the page was written (#118 to #128) |
| 7967 Prime: Last Words IV, row "Last Words (precancelled)": sheet 32 760%, ours 43 680% | `not known` | the sheet counts every hit of the tooltip; the app counts more than that |
| 7987 Prime: Run 'N Gun, row "Dash N Fire (fast)": sheet 10 234%, ours 10 234% | none any more | put right since the page was written (#118 to #128) |
| 9970 Sin, row "Sin (fastest)": sheet 23 186%, ours 20 350% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| A, time of a step: 6 of 11 within 10%; most apart: Last Words (precancelled) (sheet 0.75 s, ours 2.24 s), Last Words (precancelled) (sheet 0.75 s, ours 0.92 s), Sin (fastest) (sheet 0.97 s, ours 1.12 s), Scatterin' Hell (sheet 0.92 s, ours 1.06 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 5. All are in the table of times of the overview |
| 7990 Prime: Obsidian Powder, row "Obsidian Powder (precancelled, skip last hit)": sheet 17 707%, ours 30 394% | `cut short` | the sheet counts 1 of 1 hits of 5020%, 1 of 2 hits of 12687%: its row leaves the skill early |
| B, time of a step: 2 of 12 within 10%; most apart: Suppressive Shot (sheet 1.00 s, ours 3.92 s), Last Words (precancelled, fast) (sheet 0.67 s, ours 0.95 s), Obsidian Powder (precancelled, skip last hit) (sheet 1.33 s, ours 1.56 s), Sin (fastest) (sheet 0.97 s, ours 1.17 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 9 of the 10. All are in the table of times of the overview |
| 9970 Sin: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 7 s, 20 350% a use), and our three combos leave it out: the search ranks others higher |
| 7987 Prime: Run 'N Gun: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 3 s, 6 026% a use), and our three combos leave it out: the search ranks others higher |
| 7984 Prime: Reaper's Barrage III: we repeat it, no player does | `our search` | cooldown 7 s, 38 939% a use: it is ready again within the combo, and the search takes it |
| 9871 Absolute: Firearms Mastery: we repeat it, no player does | `our search` | cooldown 0 s, 3 572% a use: it is ready again within the combo, and the search takes it |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| 9985 Prime: Hexround Reaper is a passive: the hexround's extra attacks come with Reaper's Barrage, Run 'N Gun, Suppressive Shot, Mozambique Drill, Penance, Sin and the basic attack, off cooldown. Nothing says that 9967 must be out | tooltip | 9985 |
| No attack of these skills, and no way into them, asks for a buff or a variable of the hexround | files | `class_mechanics_facts.py`, STATES: only the weapon in hand |
| 9985 also gives Down Attack Extra Damage +70% for 1 s with 7991 Reaper's Mercy and 9880 Bullet of Truth | tooltip | 9985 |
| The hexround of 9967 attacks only when enemies are near and ends when it moves too far away | tooltip | 9967 |
| The makers describe two uses: it fires with the player's skills, and it can be sent after a target (9967) | official video | S161, 2026-08-07 |
| Piercing Round is the one taken for PvE in the guides read, for both specs | player | S162; the guide S158 of agent-awakening |
| Run 'N Gun is repeated in PvE for its add-ons, two in a row from one spot to the next, not for its damage | player | S162, 2026-08-06 |
| 9880 Bullet of Truth, 9137 and 9871 are never first | files | `class_mechanics_facts.py`, FIRST |

**C**, Qube Corner, S160, from the description: 9936 Flow: Dash 'N Fire (written "W+E (Engage)": more likely 7981 Demolition Operation), 7967 Last Words, 7975 Death Ring, 7971 Bulletstorm, 7990 Obsidian Powder, 7978 Scatterin' Hell, 7988 Mozambique Drill, 7984 Reaper's Barrage, 7989 Death Comes Spinnin', 9970 Sin or 9971 Penance, 9991 or 9992, 7985 Suppressive Shot, 7986 Concealed Weapon, 7991 Reaper's Mercy; 9967 only when it suits.

The combos of this page scored again with the app of 2026-12-27: A 11.65 s, 78 957 %/s; B 14.17 s, 60 829 %/s; Ours 11.36 s, 78 254 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: why a hit of the hexround was the same with and without All AP +30 in the owner's test; what Piercing Round's monster DP -25 is worth beside Death Ring's.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| 7988 Prime: Mozambique Drill on cooldown: 2538% x2 and 10 152% x2 at 30%, 11 167% in all, without critical hits since 2026-08-06 | sheet; official | S71; S231 |
| 7967 Prime: Last Words: the sheet counts 3 hits (32 760%) and notes that one of the tooltip's 4 does not come. The files have 4 attacks, at frames 30, 34, 35 and 36 | sheet against files | S71: question 49 |
| Down Attack Extra Damage +70% of 9985 applies to 9985's own attacks, 9880 Bullet of Truth and 7991 Reaper's Mercy only. Bullet of Truth has 15 s of cooldown | official | S231, 2026-08-20 |
| Piercing Round also works with 7986 Concealed Weapon. The skills of the Awakening's Rage do not fill the class gauge any more | official | S231, 2026-08-20 and 2026-12-24 |
| Damage Reduction -25 of Piercing Round, 7975 Death Ring and 7981 are the same debuff. Combos have 7975 every 8 s and it lasts 10 s, so Piercing Round adds nothing: Explosive Round (+10% on two skills) would be worth more on one enemy, yet every guide takes Piercing | computed; player | tooltips; S162, S232 |
| Players keep the debuff up with C, then W + E, RMB, W + LMB, S + F, S + E, Shift + F, A or D + LMB, Shift + LMB, Shift + C, Shift + X, S + LMB. A stored Death Ring is let go before the dash | player | S232 |

**In the app**: right since 2026-12-28, also for the class buff's 30 hits and the use of 7988 on cooldown. The pick of Piercing or Explosive Round is not built. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: whether Last Words hits 3 or 4 times (question 49).

## Open questions

- How long the hexround of 9967 stays out. How often 9985 attacks no longer depends on it ("Second look").
- The footage has two more combos of this spec, in [dps-from-footage.md](../damage/dps-from-footage.md), "Combos in the videos". They were not needed here.
