# Drakania Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Hexeblood and Dragonblood

| field | value |
|---|---|
| kind | `form` |
| built by, how much | 7048 Legacy (2 s) switches. 7009 Tectonic Slam, 7019 Extinction and 7063 Flow: Obliterate go into Hexeblood by themselves; 7036 Tectonic Slam and 7020 Doombringer into Dragonblood. A skill used from the quick slot goes into its own form |
| most, and how long | until switched |
| what it changes | seven skills have one version for each form, with its own number, damage and cooldown: Sundering Roar 7013 (7332% x4, 6 s) in Hexeblood, 7040 (9623% a hit, 10 s) in Dragonblood; also Tip of the Scale 6992 and 7024, Spiteful Soul 6996 and 7028, Savage Decree 6999 and 7031, Storm Piercer 7002 and 7034, Crackling Flame 7008 and 7035, Tectonic Slam 7009 and 7036. Going into a form gives All AP +18 and Attack Speed +15% |
| used up or runs out | another switch |
| when it does not work | a skill of the other form cannot be used; and not every skill exists in both forms (the owner). The two versions of a skill do not share a cooldown: each has its own (the owner) |
| what the app does | counted since 2026-12-28: a skill of the wrong form breaks the combo. Before, the form was not asked for |
| source of each value | keys in the tooltips ("in Hexeblood", "Switch to Dragonblood when performed"); the rows of the sheet; the owner, from the game, 2026-12-26; buffs of groups 2314, 2315, 2322 |

## Combos

A and B are from the class sheet (S71), C from a video description, for a combo of a second player. Its rows name a sequence for each form; we put the skills of a sequence in the order of its cells.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Mixed | schleumer | S71, [sheet](https://docs.google.com/spreadsheets/d/1Kl3qljLzFt9824XV9t0yEoGY9S2rRHWkjlN10Eedrxw/edit), tab `20/8/26`, row 11 | tab dated 20/8/26 | 8.47 s | 697 436% with critical hits | sure: the author wrote it in a note |
| **B** | Mixed | schleumer | S71, [sheet](https://docs.google.com/spreadsheets/d/1Kl3qljLzFt9824XV9t0yEoGY9S2rRHWkjlN10Eedrxw/edit), tab `20/8/26`, row 15 | tab dated 20/8/26 | 11.83 s | 899 601% with critical hits | sure: the author wrote it in a note |
| **C** | BDO Drakania Awakening PvE COMBO & ADDONS | Borsty | S145, [video](https://www.youtube.com/watch?v=8Jkl7dvLvSs), description | 2025-10-10 | not given | not given | sure: written by the player |

**A**: 7024 Tip of the Scale IV, 7036 Tectonic Slam, 7019 Extinction III, 7013 Sundering Roar IV, 7002 Storm Piercer, 6996 Spiteful Soul IV, 7008 Crackling Flame, 7014 Flow: Concealed Claw, 7063 Flow: Obliterate, 7020 Doombringer, 7040 Sundering Roar IV, 6983 Soaring Claw, 7046 Brimbolt Annihilation.

**B**: 7024 Tip of the Scale IV, 7036 Tectonic Slam, 7031 Savage Decree III, 7028 Spiteful Soul IV, 7041 Flow: Cloud's Strife, 7040 Sundering Roar IV, 7034 Storm Piercer III, 7048 Legacy, 7019 Extinction III, 7013 Sundering Roar IV, 7002 Storm Piercer, 6996 Spiteful Soul IV, 7008 Crackling Flame, 7014 Flow: Concealed Claw, 7063 Flow: Obliterate, 7020 Doombringer, 6983 Soaring Claw, 7046 Brimbolt Annihilation.

**C**: 7036 Tectonic Slam, 7031 Savage Decree III, 7040 Sundering Roar IV, 7034 Storm Piercer III, 7048 Legacy, 7013 Sundering Roar IV, 7008 Crackling Flame, 7019 Extinction III, 6996 Spiteful Soul IV, 7014 Flow: Concealed Claw, 7063 Flow: Obliterate, 7020 Doombringer, 7031 Savage Decree III, 7028 Spiteful Soul IV, 7024 Tip of the Scale IV, 7041 Flow: Cloud's Strife, 7040 Sundering Roar IV, 7034 Storm Piercer III, 7019 Extinction III, 6996 Spiteful Soul IV, 7014 Flow: Concealed Claw.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. The keys mean another number in each form; ours follow the form each step leaves her in. One LMB before Shift+E is left out. The text says the combo is by Quendya.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 7014 Flow: Concealed Claw, 7019 Extinction III, 7063 Flow: Obliterate, 7020 Doombringer, 7040 Sundering Roar IV, 7024 Tip of the Scale IV, 7041 Flow: Cloud's Strife, 7048 Legacy, 6983 Soaring Claw. 8.27 s, 561 326% damage, 67 855 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| 7002, 7013, 6996, 6999, 6992, 7008 and 7036 are not in the skills the generator may use | `our data` | `skill-classes.json` gives each a `top`, the number of the other form, as if they were lower ranks |
| A, 6983 Soaring Claw: cannot follow Sundering Roar IV (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| B, 7034 Storm Piercer III: cannot follow Sundering Roar IV (exit); put a wait before it | `our data` | our data asks for a way in; the tooltip says to hold F after Sundering Roar in Dragonblood |
| 7040 Sundering Roar IV, row "Sundering Roar (Dragon)": sheet 48 115%, ours 48 115% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 0 of 3 within 10%; most apart: Tip of the Scale after Refraction (Dragon) (sheet 0.57 s, ours 1.02 s), Sundering Roar (Dragon) (sheet 1.33 s, ours 0.96 s), Tectonic Slam (Dragon) (sheet 0.58 s, ours 0.68 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 3. All are in the table of times of the overview |
| 7048 Legacy, row "Legacy": sheet 5 119%, ours 10 238% | `not known` | the sheet counts every hit of the tooltip; the app counts more than that |
| B, time of a step: 1 of 2 within 10%; most apart: Tip of the Scale after Refraction (Dragon) (sheet 0.57 s, ours 1.02 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 1 of the 1. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 6825 Absolute: Brimbolt Strike | 18 650 | 13 258 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7035 Crackling Flame | 17 148 | 8 574 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 6831 Absolute: Eviscerate | 13 518 | 10 012 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 6988 Impale | 9 933 | 1 987 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7007 Trion Training V | 8 832 | 1 472 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The form is one variable of the client, `WhatForm`: 0 is Hexeblood, 1 is Dragonblood | files | ways into 6992 to 7041 |
| Skills that ask for Hexeblood: 6992, 6996, 6999, 7002, 7008, 7013, 7014. For Dragonblood: 7024, 7028, 7031, 7034, 7035, 7040, 7041 | files | the ways into each ask `WhatForm` |
| Skills that set Hexeblood: 7009, 7017, 7019, 7063 (and 7013, 7014, which need it already). Dragonblood: 7020, 7036, 7042 (and 7034, 7040). 7048 sets the other one | files | event that sets `WhatForm` |
| Drawing the trion with no weapon out sets Hexeblood, and so does standing with none (`WAIT`). A change from the main weapon (`STANCE_CHANGE_ARO`) leaves the form as it is | files; the owner, tested in the game 2026-12-29 | `STANCE_CHANGE_BASIC_ARO` |
| The two buffs of the form are given with every switch and last 3600 s: 12717 or 12718 attack speed, and AP by 12719 (Dragonblood) or 12723 (Hexeblood). So they are always on in a combo | files | buffs of 7048, groups 2314, 2315, 2322 |
| 7034 Storm Piercer follows 7040 Sundering Roar with F, but only from the end piece of 7040 (`BT_Aro_Skill_FlameStrike_Att_End_Dragon`); with S + RMB from 365 other pieces | files | ways into 7034 |
| 6988 Impale, 7007 and 7016 Fate Beckons work in both forms, with an attack of their own for each | files | attack events ask `WhatForm` |
| The combo starts in Dragonblood (called blue), and Legacy is put on a Quick Slot to change with one key | player | S163, 2026-09-17 |
| Sundering Roar in Dragonblood, then Tip of the Scale to get behind the enemy, then the Hexeblood half for back attacks | player | S164, 2025-09-04, before later changes to the class |
| 7041 Flow: Cloud's Strife is never first | files | `class_mechanics_facts.py`, FIRST |

**D**, Kthulupwns85, S163, from the transcript, matched by us in the form each step leaves her in (`unverified`): in Dragonblood 7024 Tip of the Scale, 7031 Savage Decree, 7019 Extinction (into Hexeblood), 7013 Sundering Roar, 6996 Spiteful Soul held, 7014 Flow: Concealed Claw, 7063 Flow: Obliterate, 7020 Doombringer (into Dragonblood), 7028 Spiteful Soul held, 7040 Sundering Roar, 7034 Storm Piercer.

The combos of this page scored again with the app of 2026-12-27: A 12.53 s, 62 336 %/s (1 break); B 16.46 s, 60 794 %/s (1 break); C 18.30 s, 64 614 %/s (2 breaks); Ours 8.27 s, 67 855 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: why 7048 counts twice the damage of the sheet; how many hits of 7040 reach one enemy (question 41).

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| 7040 Sundering Roar of Dragonblood: 9623% x5, all 5 on one enemy | sheet | S71. It answers question 41, as we guessed |
| 7013 Sundering Roar of Hexeblood: 7332% x4. The second pair comes with F held (the tooltip: "Hold F to perform attack 2"), from frame 30. The app has the first pair only: 14 664% of 29 328% | files; tooltip; sheet | `BT_Aro_Skill_FlameStrike_Flow`; S71 |
| 7035 Crackling Flame of Dragonblood: 4287% x4 with F held; the app has 8 574% | files; sheet | `class_second_attacks.py`; S71 |
| 7048 Legacy: 5119%, one attack. The 10 238% of the app only comes out of the two-spear stance | files; sheet | [class-data-figures.md](../class-data-figures.md) |
| Legacy 4 to 2 s (2026-05-14); 7040 12 to 10 s (2026-07-02); damage last changed on 2026-08-20, and our tooltips are from after it | official | S231 |
| Either form gives All AP +18 and attack speed +15% | official | S231, 2025-09-18 |
| 6992 Tip of the Scale of Hexeblood starts at its third attack after 7017 Storm Maul's first | official | S231, 2026-03-12 |
| The long combo with both forms does about 15% more than the short one | player | S232, by Quendya |
| The first attack of 7028 (Dragonblood) and of 7031 is skipped when they come out of another skill: the sheet counts 4919% x4 and 5639% x2 | sheet | S71, its notes "2nd hit on" |

**E**, TurcaoTTV, S242, keys from the description: S + E, S + LMB, S + F held, SPACE, S + F held, Shift + F, Shift + RMB held, S + LMB, Shift + E, Shift + Q with RMB held, Shift + LMB, RMB + LMB. In numbers (matched by us from the keys): 7036 Tectonic Slam (into Dragonblood), 7031 Savage Decree, 7040 Sundering Roar, 7034 Storm Piercer, 7048 Legacy (into Hexeblood), 7013 Sundering Roar with both attacks, 7019 Extinction, 6996 Spiteful Soul, 7014 Flow: Concealed Claw, 6999 Savage Decree, 7063 Flow: Obliterate, 7020 Doombringer (into Dragonblood), 7028 Spiteful Soul, 7024 Tip of the Scale, 7041 Flow: Cloud's Strife. No break by the rule of the draft.

**In the app**: since 2026-12-28 a skill comes out only in its form, and a loop ends in the form it starts in. The three combos of this page have no skill of the wrong form, so their figures stay. The best of the generator at 10 s is 79 696 %/s; the one before, 80 506 %/s, mixed the forms (`computed`). The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: nothing that keeps it from being built.

## Open questions

- Question 41 of [class-mechanics.md](../class-mechanics.md): does Dragonblood's Sundering Roar hit one enemy 5 times?
