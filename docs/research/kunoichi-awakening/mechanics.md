# Kunoichi Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

**None.** that changes a combo. Looked at: every passive, every tooltip, and the buffs that a skill asks for in the client. The three jutsu markers (Ghost, Soul, Spirit) are of the Succession. What is left: Concealment (buff group 531), which ends with the first attack, and the shadow clone of 2159 Flow: Pinwheel Fury, which is an ordinary attack of 3725% x8.

### Skills used on cooldown

Measured by the owner on a scarecrow (2026-12-26), damage of one hit in the combat analyzer. "Needs" is the share from which the use is worth its time against the best combo of the generator at 16 s on `main` with #118 (102 924 %/s), `computed`:

| skill | hits | critical off cooldown | critical on cooldown | normal off, on | ratio | needs | worth it |
|---|---|---|---|---|---|---|---|
| 2124 Sah Spree of Sonan IV, 3865%, without the last attack | 4 | 541.4 | 254.5 | 231.9, 109.0 | 0.47 | 0.77 | no; it also loses its +50% critical hit rate |
| 2124 the same, last attack, 6626% | 2 | 928.3 | 436.2 | 397.5, 186.8 | 0.47 | | no |
| 2127 Wheel of Wrath III, 5022% | 4 | 703.5 | 309.6 | | 0.44 | above 1 | no |
| 2128 Halo, 4585% | 2 | 642.3 | 256.9 | 275.0, 110.0 | 0.40 | 0.71 | no |
| 2151 Chain Crash: Sah Chakram, 5656% | 4 | 792.4 | 396.2 | | 0.50 | not in our best combos | no; it also loses its +100% critical hit rate |
| 2157 Half Moon Slash IV, 2781% | 1 into Halo | 389.6 | 389.6 | 166.8 off | 1 | | loses no damage, only its attack speed buff and WP |

- Half Moon Slash: its tooltip has no "damage reduced during cooldown", and the action files give the use on cooldown the same damage line. The critical 389.6 is of the use on cooldown and is 2781% in full; off cooldown only a normal hit was seen (166.8, also 2781% in full).
- Half Moon Slash gives its attack speed buff (+10%, 10 s) also when Halo cancels it before its first hit (the owner, in the game, 2026-12-26), as the files say: no attack gives that buff.
- Half Moon Slash straight into Halo does 1 hit, in both tests, as the class sheet counts. The app lets Halo begin only after both hits (frame 41 of `BT_ARO_ATTACK_L_4Lv`), 0.47 s; the files let it begin from frame 10, and the first hit is at frame 18. So the app has no way to play this cancel yet ([decision 0067](../../../specs/decisions/0067-leaving-a-skill-after-some-of-its-hits.md)).
- Wheel of Wrath does 4 hits, 20 088%, as the class sheet and the app (since #118) count.
- Sah Spree of Sonan: with S and LMB held to the end the last attack comes, 2 hits of 6626%, so the whole skill is 6 hits, 28 712%, the sum of its tooltip. The owner's test had one use off cooldown and three on cooldown in a row, all with it. A shorter press gives the first 4 hits only, 15 460%. The files start the last attack (`BT_ARO_Skill_Combo_E`) from frame 20 of the second while LMB is held, without Shift and RMB; the first skills can follow it from its frame 20. That is about 0.26 s more at +47% attack speed for about 43 700% more, near 165 000 %/s (`computed`), above the 102 924 %/s of our best combo at that time. The app counts the 6 hits since the second round of [`fixed-damage.md`](../game-files/fixed-damage.md).

## Combos

A and B are from the class sheet (S71), by one author; C is from another player.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Medium Combo | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/10CrFri30ct3hW5xl3NIWwlPzn05FmwqgtdJJsGjC66o/edit), tab `28/8/25`, row 9 | tab dated 28/8/25 | 7.93 s | 683 235% with critical hits | sure: the author wrote it in a note |
| **B** | Burst | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/10CrFri30ct3hW5xl3NIWwlPzn05FmwqgtdJJsGjC66o/edit), tab `28/8/25`, row 10 | tab dated 28/8/25 | 4.30 s | 153 589% base, 429 281% with critical hits | sure: the author wrote it in a note |
| **C** | [BDO] Awakening Kunoichi PVE Guide - 2026 | 0FkGiven | S151, [video](https://www.youtube.com/watch?v=uThLsdi9Zbg), description | 2026-09-11 | not given | not given | sure: written by the player |

**A**: 2157 Half Moon Slash IV, 2128 Halo, 6453 Moon Storm, 2158 Lunatic Discus, 2159 Flow: Pinwheel Fury, 2149 Flow: Indignation, 2127 Wheel of Wrath III, 2148 Lethal Spin Spree IV, 2124 Sah Spree of Sonan IV, 4031 Ninjutsu: Ankle Splitter, 2079 Hidden Dagger Jutsu, 2142 Lunar Dash III, 2143 Flow: Chakram Rise, 2151 Chain Crash: Sah Chakram.

**B**: 2157 Half Moon Slash IV, 2128 Halo, 6453 Moon Storm, 2158 Lunatic Discus, 2159 Flow: Pinwheel Fury, 2149 Flow: Indignation, 2127 Wheel of Wrath III, 2148 Lethal Spin Spree IV.

**C**: 2157 Half Moon Slash IV, 2128 Halo, 2158 Lunatic Discus, 2159 Flow: Pinwheel Fury, 2151 Chain Crash: Sah Chakram, 2124 Sah Spree of Sonan IV, 6453 Moon Storm, 2148 Lethal Spin Spree IV, 2149 Flow: Indignation, 2142 Lunar Dash III, 2143 Flow: Chakram Rise, 2127 Wheel of Wrath III.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 2139 Sah Chakram Training V, 2127 Wheel of Wrath III, 2128 Halo, 6453 Moon Storm, 2162 Delighted Blast III, 2159 Flow: Pinwheel Fury, 2158 Lunatic Discus, 2152 Penumbral Blade, 2143 Flow: Chakram Rise, 2124 Sah Spree of Sonan IV, 2148 Lethal Spin Spree IV, 2149 Flow: Indignation, 2810 Ninjutsu: Heart Snatch, 3116 Absolute: Shadow Clone, 2754 Ninjutsu: Sinew Cut, 4030 Shackle Target, 2079 Hidden Dagger Jutsu, 3117 Absolute: Ghost Greeting, 3111 Absolute: Shadow Stomp. 8.36 s, 819 911% damage, 98 031 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| 2157 Half Moon Slash IV, row "Half Moon Slash into Halo but more realistic": sheet 2 781%, ours 5 562% | `not known` | the sheet counts every hit of the tooltip; the app counts more than that |
| 2127 Wheel of Wrath III, row "Wheel of Wrath": sheet 20 088%, ours 20 088% | none any more | put right since the page was written (#118 to #128) |
| 2124 Sah Spree of Sonan IV, row "Sah Spree of Sonan": sheet 27 508%, ours 28 712% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| A, time of a step: 5 of 12 within 10%; most apart: Chain Crash (sheet 1.07 s, ours 1.87 s), Half Moon Slash into Halo but more realistic (sheet 0.08 s, ours 0.47 s), Wheel of Wrath (sheet 0.60 s, ours 0.25 s), Sah Spree of Sonan (sheet 1.00 s, ours 0.72 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 7. All are in the table of times of the overview |
| B, time of a step: 3 of 8 within 10%; most apart: Lethal Spin Spree (sheet 1.23 s, ours 3.61 s), Half Moon Slash into Halo but more realistic (sheet 0.08 s, ours 0.47 s), Wheel of Wrath (sheet 0.60 s, ours 0.25 s), Halo (sheet 0.35 s, ours 0.21 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 5. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3107 Absolute: Death's Descent | 3 724 | 3 724 | `mechanic`: a grab, which never catches a monster (the owner, 2026-12-28). The attack it makes when nobody is caught counts (decision 0082) |
| 3118 Absolute: Ground Thrust | 4 500 | 4 500 | counted in full since 2026-12-28 |
| 2139 Sah Chakram Training V | 6 120 | 2 040 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3101 Absolute: Wind Slash | 18 992 | 7 122 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Read again: only movement skills ask for a buff | files | groups 530 and 531, ways into 920 |
| Ghost Step is locked for PvE | player | S228, 2025-09-16. For the Succession the owner leaves it out of Low APM only |

**C**, Borsty, S228, in keys: A/D+LMB, Space, Shift+F, LMB, F, S+LMB, S+E, Shift+LMB, W+RMB, Shift+RMB.

The combos of this page scored again with the app of 2026-12-27: A 9.51 s, 84 847 %/s; B 7.08 s, 71 085 %/s; C 9.09 s, 81 758 %/s; Ours 8.36 s, 98 031 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing: still no mechanic.

**Buffs, 2026-12-29** (`computed`): 2809 gives its monster DP -10 for 10 s. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

None.
