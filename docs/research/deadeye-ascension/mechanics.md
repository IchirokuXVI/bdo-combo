# Deadeye Ascension: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Regular Ammo or Marni Rounds

| field | value |
|---|---|
| kind | `toggle` |
| built by, how much | 8990 Switch 'N Load (5 s) puts Marni Rounds in |
| most, and how long | until switched back (the buff lasts 24 hours) |
| what it changes | nearly every skill has two lists of damage, one for each kind, and its own action |
| used up or runs out | 8990 again, or 8900 Evasion |
| when it does not work | - |
| what the app does | since 2026-12-28 every skill is counted with Regular Ammo, and as a share of it while Marni Rounds are loaded |
| source of each value | tooltips; buff 12801 in group 2401, ended by 8990 and 8900; the actions with `_Marni` in their name |

### Reset by Switch 'N Load

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | 8990 after Sunset Piercer, Bulletstorm, Mayhem, Run 'N Gun, Suppressing Fire, Perfect Storm or Dust Devil: Kaboom |
| most, and how long | the last skill used, and only if 8990 comes straight out of its action |
| what it changes | that skill is ready again: its cooldown goes down by 10 s (20 s for Sunset Piercer), more than it has. During 9043 all seven are ready again |
| used up or runs out | at once |
| when it does not work | 8990 on its own cooldown (5 s); 8990 used some time later or after another skill: that is a plain reload, which resets nothing (action files, 2026-12-26) |
| what the app does | counted since 2026-12-28. Each use of Switch 'N Load swaps the ammunition as well, also when it makes a skill ready again (files), so a reset costs about 10% on the skills after it |
| source of each value | tooltip of 8989 The Good, the Bad, the Ugly; the actions named `_Reloaded` in `pwgeaction_noweapon`: each can only be entered from the end of its own skill, and each lowers the cooldown of that skill |

### Gunslinger's Standoff

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 9043 (180 s); each reset by Switch 'N Load raises it |
| most, and how long | 30 s |
| what it changes | All AP +10, then +26, then +40 (10 s for the higher ones) |
| used up or runs out | runs out |
| when it does not work | - |
| what the app does today | not counted |
| source of each value | tooltip of 9043; buffs 12904, 27006, 27060, 27109 |

### Overcharge

| field | value |
|---|---|
| kind | `state` |
| built by, how much | lil' devil skills gather magic |
| most, and how long | `unverified` |
| what it changes | the rocket of 9037 Flow: Overcharge does 100% more |
| used up or runs out | used by the rocket |
| when it does not work | - |
| what the app does today | not counted |
| source of each value | tooltip of 9037 |

## Combos

Rows 65 and 66 of the sheet are by the same authors; C is a second player.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | DPS Summary | Ucazean/Truth758 | S71, [sheet](https://docs.google.com/spreadsheets/d/1U5QqG_3qP_9v9yb4hdPayKf_ZQDiGlaEryyK89DNiXU/edit), tab `25/6/26`, row 65 | tab dated 25/6/26 | 6.88 s | 202 207% base | sure: the author wrote it in a note |
| **B** | Regular Ammo Combo | Ucazean/Truth758 | S71, [sheet](https://docs.google.com/spreadsheets/d/1U5QqG_3qP_9v9yb4hdPayKf_ZQDiGlaEryyK89DNiXU/edit), tab `25/6/26`, row 66 | tab dated 25/6/26 | 9.42 s | 270 415% base | sure: the author wrote it in a note |
| **C** | BDO - Deadeye - PVE Combo Guide | Faeryx | S137, [video](https://www.youtube.com/watch?v=YmH23z8kHeE), description | 2026-06-03 | not given | not given | sure: written by the player |

**A**: 8941 Absolute: Hell's Spread, 8961 Absolute: Star-Spangled Barrage, 8937 Absolute: Ol' Switcheroo, 8915 Absolute: Quick Draw, 9050 Final Draw, 9052 Rainin' Bullets, 8953 Absolute: Bulletstorm.

**B**: 8941 Absolute: Hell's Spread, 8961 Absolute: Star-Spangled Barrage, 8937 Absolute: Ol' Switcheroo, 8915 Absolute: Quick Draw, 9050 Final Draw, 9052 Rainin' Bullets, 8953 Absolute: Bulletstorm, 9054 Perfect Storm.

**C**: 8922 Absolute: Gunslinger's Entrance, 8941 Absolute: Hell's Spread, 8961 Absolute: Star-Spangled Barrage, 8937 Absolute: Ol' Switcheroo, 8915 Absolute: Quick Draw, 9050 Final Draw, 9052 Rainin' Bullets, 8945 Absolute: Run 'N Gun, 8968 Absolute: Mayhem, 8953 Absolute: Bulletstorm, 9054 Perfect Storm, 9010 Beautiful Demolition V.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. The video shows the same combo with Marni rounds.

**Ours**, the best of the generator at 7 s, "Most damage", default Parameters: 8937 Absolute: Ol' Switcheroo, 8915 Absolute: Quick Draw, 8953 Absolute: Bulletstorm, 8961 Absolute: Star-Spangled Barrage, 8945 Absolute: Run 'N Gun. 6.93 s, 481 797% damage, 69 531 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, time of a step: 5 of 7 within 10%; most apart: Bulletstorm (sheet 1.78 s, ours 4.37 s), Hell's Spread (Melee Bonus) (sheet 0.40 s, ours 0.68 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 2. All are in the table of times of the overview |
| B, time of a step: 6 of 8 within 10%; most apart: Perfect Storm (sheet 2.53 s, ours 4.60 s), Hell's Spread (Melee Bonus) (sheet 0.40 s, ours 0.68 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 2. All are in the table of times of the overview |
| 8941 Absolute: Hell's Spread: in all the combos, in none of our three | `our search` | it hits in our engine (cooldown 7 s, 10 150% a use), and our three combos leave it out: the search ranks others higher |
| 9052 Rainin' Bullets: in all the combos, in none of our three | `our search` | it hits in our engine (cooldown 9 s, 27 545% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 9010 Beautiful Demolition V | 30 353 | 24 744 | `mechanic`: ammo: the tooltip lists both kinds |
| 9020 Bombs Burstin' in Air V | 46 528 | 24 618 | `mechanic`: ammo: the tooltip lists both kinds |
| 8949 Absolute: Doom 'N Gloom | 36 649 | 27 318 | `mechanic`: Regular Ammo and Marni Rounds have their own lists |
| 8933 Absolute: Drop Cover | 17 052 | 8 184 | `mechanic`: Regular Ammo and Marni Rounds have their own lists |
| 9050 Final Draw | 25 858 | 20 610 | `mechanic`: ammo: the tooltip lists both kinds |
| 8964 Absolute: Flow: Evasive Fire | 12 911 | 7 747 | `mechanic`: Regular Ammo and Marni Rounds have their own lists |
| 9056 From Canary with Love | 40 176 | 28 575 | `mechanic`: ammo: the tooltip lists both kinds |
| 8941 Absolute: Hell's Spread | 30 856 | 10 150 | `mechanic`: Regular Ammo and Marni Rounds have their own lists |
| 8927 Absolute: Max Pain | 32 628 | 8 632 | `mechanic`: Regular Ammo and Marni Rounds have their own lists |
| 8915 Absolute: Quick Draw | 46 512 | 24 729 | `mechanic`: Regular Ammo and Marni Rounds have their own lists |
| 9052 Rainin' Bullets | 40 319 | 27 545 | `mechanic`: ammo: the tooltip lists both kinds |
| 9000 Reach for the Sky V | 32 434 | 17 070 | `mechanic`: ammo: the tooltip lists both kinds |
| 8911 Absolute: Revolver Mastery | 18 766 | 1 706 | `mechanic`: Regular Ammo and Marni Rounds have their own lists |
| 8961 Absolute: Star-Spangled Barrage | 60 491 | 40 533 | `mechanic`: Regular Ammo and Marni Rounds have their own lists |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Which ammo is in is a buff of 24 h (12801, group 2401). For 8941 line 1 is regular, line 2 Marni, lines 3 and 4 the same on cooldown | files | attack lines of 8941 and the ways that ask for the buff |
| 8990 shortens a cooldown only straight out of one of 7 skills: by 10 s, or 20 s for 8931 | files | the `_Reloaded` versions of the seven |
| 9043 lasts 30 s: AP +10, +26, +40, a level for each reset | files | buff 12904 and the levels of 9043 |

**D**, Borsty, S197, in keys: W+RMB, RMB, Shift+RMB, S+LMB, S+F, Shift+X, Shift+Z, W+F, Shift+F, F.

The combos of this page scored again with the app of 2026-12-27: A 9.83 s, 57 499 %/s; B 11.87 s, 63 659 %/s; C 18.12 s, 58 686 %/s; Ours 6.93 s, 69 531 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: how much magic Overcharge needs (its tooltip gives no number), and which ammo each figure of our data is for: 63 096% against 10 033% for Bulletstorm shows that lines of several versions are added together.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| Regular against Marni: Bulletstorm 5258 / 4775% x12, Perfect Storm 5684 / 4952% x12, Run 'N Gun 3734 / 3361% x8, Hell's Spread 5075% x6 / 6902% x4 | sheet; official | S71, by Ucazean and Truth758; the same as S231, 2026-06-25 |
| Regular does the most on one enemy; Marni is for pulling and packs. The best combo of the sheet stays on Regular | player; sheet | S232; S71 |
| 8990 Switch 'N Load takes 10 s off the cooldown of the skill before it, which is all of it | sheet; Frame Atlas | S71; S28 |
| 9043 Gunslinger's Standoff: All AP +10, +26, +40, kept up by resets | sheet | S71 |
| The shotgun's hits lower All DP by 30 | sheet | S71 |

**D**, YamBiYam, S262, 2026-08-29, for one strong enemy, keys: RMB, Shift + RMB, S + LMB, S + F, Shift + X, W + F, Shift + F, F or C. For packs: RMB, Shift + RMB, F, Shift + F, F.

**In the app**: since 2026-12-28 a combo starts with Regular Ammo, and the same strong skill can come twice with Switch 'N Load between. The best of the generator at 10 s is 76 791 %/s, against 73 688 before: Switch 'N Load is now a step with its ways in, and its pieces are those of Regular Ammo (`computed`). The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

**Buffs, 2026-12-29** (`computed`): the shotgun debuff of 8989 (monster DP -25 for 5 s) counts for 8922, 8941, 8949, 8961, 8964, 9052, 9053 and the flows 9033 and 9035, on the hits that give it. Combo A does 61 696 %/s, against 56 246 before, B 68 235, against 62 135, and C 62 200, against 58 208. Best of the generator at 10 s: 80 231 %/s, against 74 891 before. [How it was found](../game-files/uncounted-buffs.md).

Still missing: nothing that keeps it from being built.

## Open questions

- Which kind of ammo our data took for each skill. The sheet's combos A and B are for Regular Ammo by their names; for A it is `unverified`.
- How much magic Overcharge needs.
