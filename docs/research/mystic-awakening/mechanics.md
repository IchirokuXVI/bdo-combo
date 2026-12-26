# Mystic Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Martial Spirit Shards

| field | value |
|---|---|
| kind | `state` |
| built by, how much | certain skill hits (2622 names no amount for each); 2806 Tranquility (40 s) fills them; 2786 Wave Orb charged in full needs none |
| most, and how long | 3 shards; the counter is 10 for a shard; they stay until used, as far as the tooltips say |
| what it changes | with 1: the Sea Dragon effect on 2802 Rising Dragon (12 597% more, Damage Reduction -20) and 2790 Sea Burial (5038% x2 more). With 2: Wave Orb's Sea Dragon (7339% x2) without the charge. With 3: 3069 Roaring Tiger, 2671 Savage Fang, 3058 Soul Basher, 3057 Sweeping Kick do more (how much: `unverified`), and 2672 Crouching Wolf gives Attack Speed +20% for 20 s in place of +10% for 10 s |
| used up or runs out | 1 for each use, 2 for Wave Orb without a charge |
| when it does not work | too few shards: the plain skill comes |
| what the app does today | the plain skill is counted: 17 446 of 30 043% for 2802, 10 076 of 20 152% for 2790 |
| source of each value | tooltips of 2622, 2802, 2790, 2786, 2672; `sub resource(4,10 to 30,0)` in the ways in |

### Prey Hunt

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 2673 Flow: Prey Hunt |
| most, and how long | 30 s |
| what it changes | Thunder Pound and Rage Hammer hit harder, over a larger area |
| used up or runs out | runs out |
| when it does not work | - |
| what the app does today | not counted |
| source of each value | tooltip of 2673; buff 9741 |

## Combos

A is from the class sheet (S71), B a second player.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Rising Dragon Combo | Doll / Lolzy | S71, [sheet](https://docs.google.com/spreadsheets/d/1OwxCOUCSuUYejQkiy-GHWYMD5Xtds30gzkjehW4WYm8/edit), tab `DPS`, row 9 | the tab has no date; read 2026-12-25 | 9.20 s | 298 301% base, 832 236% with critical hits | `unverified`: read from the formula |
| **B** | BDO - Awakening Mystic PVE Infinite Combo | Zenkins | S115, [video](https://www.youtube.com/watch?v=tAhIoaRIinY), description | 2026-08-07 | not given | not given | sure: written by the player |

**A**: 2802 Rising Dragon IV, 6455 Gushing Waters, 2786 Wave Orb III, 6794 Earth Splitter, 3063 Absolute: Death Clout, 2689 Combo: Splinter Thud, 2690 Combo: Bolster Thump, 2787 Hurricane Kick, 2790 Sea Burial III, 2798 Dragon Strike, 6765 Raging Wind, 3063 Absolute: Death Clout, 2690 Combo: Bolster Thump, 2795 Spiral Torpedo III, 6455 Gushing Waters, 2802 Rising Dragon IV.

**B**: 2791 Rapid Stream IV, 2779 Tidal Burst IV, 2672 Crouching Wolf, 2797 Dragon's Pit, 2795 Spiral Torpedo III, 2790 Sea Burial III, 2802 Rising Dragon IV, 2798 Dragon Strike, 6765 Raging Wind, 6455 Gushing Waters, 6794 Earth Splitter, 2786 Wave Orb III, 2797 Dragon's Pit, 2787 Hurricane Kick, 3063 Absolute: Death Clout, 2689 Combo: Splinter Thud, 2690 Combo: Bolster Thump.
The player wrote the names.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 2786 Wave Orb III, 2802 Rising Dragon IV, 2795 Spiral Torpedo III, 6455 Gushing Waters, 2803 Hurricane Sweep, 2936 Iron Fist Fury, 2787 Hurricane Kick, 3063 Absolute: Death Clout, 6127 Elvia: Severed Fate, 2798 Dragon Strike, 6765 Raging Wind, 6794 Earth Splitter. 8.65 s, 588 072% damage, 68 003 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 3063 Absolute: Death Clout: cannot follow Earth Splitter (exit); put a wait before it | `not known` | the order of the combo is `unverified`, so this is a doubt, not an error |
| A, 2689 Combo: Splinter Thud: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 2690 Combo: Bolster Thump: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 3063 Absolute: Death Clout: cannot follow Raging Wind (exit); put a wait before it | `not known` | the order of the combo is `unverified`, so this is a doubt, not an error |
| B, 2672 Crouching Wolf: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| B, 2797 Dragon's Pit: on cooldown, ready in 5.70 s; put a wait before it | `not known` | the cooldown of the tooltip, against our times of the steps before it; the player may be slower than our times |
| B, 2787 Hurricane Kick: cannot follow Dragon's Pit (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 2802 Rising Dragon IV, row "Rising Dragon Cancel": sheet 30 043%, ours 17 446% | `mechanic` | every hit of the tooltip; the row counts the Sea Dragon effect |
| 2786 Wave Orb III, row "Wave Orb -> Earthsplitter Cancel": sheet 26 735%, ours 34 074% | `mechanic` | 2 of 2 hits of 9698%, 1 of 2 hits of 7339%; the row counts the Sea Dragon effect |
| 2689 Combo: Splinter Thud, row "Combo: Splinter Thud": sheet 13 248%, ours 0% | `our data` | the tooltip gives its damage as a multiple of another skill's, which the app does not work out |
| 2690 Combo: Bolster Thump, row "Combo: Bolster Thump": sheet 13 248%, ours 0% | `our data` | the tooltip gives its damage as a multiple of another skill's, which the app does not work out |
| 2790 Sea Burial III, row "Sea Burial": sheet 30 228%, ours 10 076% | `mechanic` | 1.5 times the tooltip; the row counts the Sea Dragon effect |
| 3063 Absolute: Death Clout, row "Death Clout -> Splinter Thud": sheet 26 496%, ours 13 248% | `our data` | the sheet counts 2 times the tooltip; the app has fewer hits |
| A, time of a step: 2 of 13 within 10%; most apart: Raging Wind (sheet 0.38 s, ours 3.96 s), Rising Dragon (sheet 0.73 s, ours 3.48 s), Earthsplitter Cancel (sheet 0.62 s, ours 1.16 s), Sea Burial (sheet 0.95 s, ours 1.26 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 10 of the 11. All are in the table of times of the overview |
| 2790 Sea Burial III: in both combos, in none of our three | `mechanic` | we count half of it: the other half is the Sea Dragon effect |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3261 Absolute: Binding Knee Strike | 3 301 | 0 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2772 Cestus Training V | 7 126 | 1 018 | `variant`: basic attacks |
| 3064 Absolute: Elbow Edge | 5 082 | 1 694 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3054 Absolute: Fist of True Strength | 3 604 | 1 802 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3053 Absolute: Heavy Fist | 9 436 | 4 044 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2803 Hurricane Sweep | 25 764 | 8 588 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2805 Infinite Fortitude | 3 359 | 1 569 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2791 Rapid Stream IV | 10 512 | 7 008 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 3065 Absolute: Rib Crusher | 7 209 | 2 403 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2802 Rising Dragon IV | 30 043 | 17 446 | `mechanic`: the rest is the Sea Dragon effect, which needs 1 shard |
| 2790 Sea Burial III | 20 152 | 10 076 | `mechanic`: the rest is the Sea Dragon effect, which needs 1 shard |
| 3058 Absolute: Soul Basher | 4 888 | 1 222 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3057 Absolute: Sweeping Kick | 5 424 | 2 712 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3055 Absolute: Triple Flying Kick | 3 368 | 1 774 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2732 Wolf's Frenzy | 1 653 | 0 | `our data`: no attack was read |

## Open questions

- How many shards each skill gives: the tooltips name the skills that spend, not how much the others give.

For the game (a test by the owner):

- Mystic: from no shards, how many skills does it take to have 3?
- Mystic Awakening: do shards fade when you stop fighting?
