# Kunoichi Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

**None.** None that changes a combo. Looked at: every passive, every tooltip, and the buffs that a skill asks for in the client. The three jutsu markers (Ghost, Soul, Spirit) are of the Succession. What is left: Concealment (buff group 531), which ends with the first attack, and the shadow clone of 2159 Flow: Pinwheel Fury, which is an ordinary attack of 3725% x8.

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

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 2139 Sah Chakram Training V, 2127 Wheel of Wrath III, 2128 Halo, 6453 Moon Storm, 2162 Delighted Blast III, 2159 Flow: Pinwheel Fury, 2158 Lunatic Discus, 2152 Penumbral Blade, 2143 Flow: Chakram Rise, 2124 Sah Spree of Sonan IV, 2148 Lethal Spin Spree IV, 2149 Flow: Indignation, 2810 Ninjutsu: Heart Snatch, 3116 Absolute: Shadow Clone, 2754 Ninjutsu: Sinew Cut, 4030 Shackle Target, 2079 Hidden Dagger Jutsu, 3117 Absolute: Ghost Greeting, 3111 Absolute: Shadow Stomp. 7.63 s, 748 146% damage, 97 995 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| 2157 Half Moon Slash IV, row "Half Moon Slash into Halo but more realistic": sheet 2 781%, ours 5 562% | `not known` | the sheet counts every hit of the tooltip; the app counts more than that |
| 2127 Wheel of Wrath III, row "Wheel of Wrath": sheet 20 088%, ours 10 044% | `our data` | the sheet counts 2 times the tooltip; the app has fewer hits |
| 2124 Sah Spree of Sonan IV, row "Sah Spree of Sonan": sheet 27 508%, ours 15 460% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| A, time of a step: 5 of 12 within 10%; most apart: Chain Crash (sheet 1.07 s, ours 1.87 s), Half Moon Slash into Halo but more realistic (sheet 0.08 s, ours 0.47 s), Wheel of Wrath (sheet 0.60 s, ours 0.25 s), Sah Spree of Sonan (sheet 1.00 s, ours 0.72 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 7. All are in the table of times of the overview |
| B, time of a step: 3 of 8 within 10%; most apart: Lethal Spin Spree (sheet 1.23 s, ours 3.61 s), Half Moon Slash into Halo but more realistic (sheet 0.08 s, ours 0.47 s), Wheel of Wrath (sheet 0.60 s, ours 0.25 s), Halo (sheet 0.35 s, ours 0.21 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 5. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3107 Absolute: Death's Descent | 3 724 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3118 Absolute: Ground Thrust | 4 500 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2139 Sah Chakram Training V | 6 120 | 2 040 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2124 Sah Spree of Sonan IV | 28 712 | 15 460 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3105 Absolute: Throwing Kick | 3 240 | 1 080 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3101 Absolute: Wind Slash | 18 992 | 7 122 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Open questions

None.
