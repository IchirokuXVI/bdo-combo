# Ranger Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Seed of Nature

| field | value |
|---|---|
| kind | `mark` |
| built by, how much | 1897 Regeneration leaves a seed |
| most, and how long | `unverified` |
| what it changes | it grows and attacks, 3092% x2, max 2 hits, when one of 6 skills is used: Wailing Wind, Elven Rage, Nature's Tremble, Wind Blade, Vine Knot, Spirit's Haven |
| used up or runs out | the skill that makes it grow |
| when it does not work | the enemy is not where the seed is |
| what the app does today | half: the app counts 2 hits of the seed, the sheet 4 |
| source of each value | tooltip of 1897 |

## Combos

Both are from the class sheet (S71), by its author. The sheet has two more (rows 11 and 12): the same with a way in, and without Regeneration. No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Burst Combo | Netherax / Doll | S71, [sheet](https://docs.google.com/spreadsheets/d/1rJPVBi5ukSGs3ZX4iZo4BwTP-bhYvlglH3xDZTzyxWs/edit), tab `30/4/26`, row 9 | tab dated 30/4/26 | 5.85 s | 223 044% base, 614 334% with critical hits | sure: the author wrote it in a note |
| **B** | Full Combo without engage | Netherax / Doll | S71, [sheet](https://docs.google.com/spreadsheets/d/1rJPVBi5ukSGs3ZX4iZo4BwTP-bhYvlglH3xDZTzyxWs/edit), tab `30/4/26`, row 10 | tab dated 30/4/26 | 7.83 s | 275 638% base, 752 507% with critical hits | sure: the author wrote it in a note |

**A**: 1897 Regeneration, 1885 Breezy Blade III, 1893 Flow: Rushing Wind, 1860 Wailing Wind IV, 1861 Flow: Tempest, 6451 Wind Blade, 1892 Nature's Tremble III, 6758 Guardian Wind, 1882 Elven Rage IV, 1896 Flow: Disillusion, 2737 Squall Shot, 1895 Binding Arrow.

**B**: 1885 Breezy Blade III, 1893 Flow: Rushing Wind, 1860 Wailing Wind IV, 1861 Flow: Tempest, 2737 Squall Shot, 1895 Binding Arrow, 1897 Regeneration, 6758 Guardian Wind, 6451 Wind Blade, 1892 Nature's Tremble III, 1882 Elven Rage IV, 1896 Flow: Disillusion, 1878 Cold Blade IV, 1885 Breezy Blade III, 1893 Flow: Rushing Wind, 1889 Vine Knot, 1888 Waltz of Wind III.

**Ours**, the best of the generator at 6 s, "Most damage", default Parameters: 1893 Flow: Rushing Wind, 1860 Wailing Wind IV, 1861 Flow: Tempest, 1897 Regeneration, 6758 Guardian Wind, 1878 Cold Blade IV, 6451 Wind Blade, 1892 Nature's Tremble III, 1882 Elven Rage IV, 1896 Flow: Disillusion, 2737 Squall Shot. 5.70 s, 603 521% damage, 105 880 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| 1897 Regeneration, row "Regeneration": sheet 33 592%, ours 27 408% | `our data` | 2 hits of 10612%, 4 hits of 3092% (at most 4); the sheet counts 2 hits of 10 612% and 4 of 3092% (the seed); the app has 2 of the seed |
| A, time of a step: 9 of 12 within 10%; most apart: Binding Arrow into Quickslot (sheet 0.53 s, ours 1.87 s), Breezy Blade (postcancelled) (sheet 0.43 s, ours 0.51 s), Disillusion (sheet 0.42 s, ours 0.47 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 3. All are in the table of times of the overview |
| 1878 Cold Blade IV, row "Cold Blade (postcancelled)": sheet 19 890%, ours 6 630% | `our data` | the sheet counts 3 times the tooltip; the app has fewer hits |
| B, time of a step: 11 of 17 within 10%; most apart: Waltz of Wind (postcancelled) from Vine Knot (sheet 0.35 s, ours 1.85 s), Cold Blade (postcancelled) (sheet 0.67 s, ours 0.25 s), Breezy Blade (postcancelled) (sheet 0.43 s, ours 0.51 s), Binding Arrow into Quickslot (sheet 0.53 s, ours 0.60 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 6. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 2853 Absolute: Bow Skill | 16 986 | 3 708 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2855 Absolute: Charging Wind | 10 766 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2861 Absolute: Crescent Kick | 2 992 | 1 816 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2867 Absolute: Dagger of Protection | 5 208 | 2 180 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2854 Absolute: Dash Kick | 2 122 | 1 061 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2866 Absolute: Descending Current | 7 080 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2863 Absolute: Evasive Explosion Shot | 4 482 | 2 490 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2819 Fury Arrow | 2 961 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 1871 Kamasylven Sword Training V | 5 226 | 1 742 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2862 Absolute: Razor Wind | 2 096 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2864 Absolute: Round Kick | 3 615 | 2 410 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1872 Spirit's Shackles | 2 048 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2858 Absolute: Tearing Arrow | 3 922 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 1448 Ultimate: Blasting Gust | 1 638 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 4061 Will of Descending Wind | 6 310 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |

## Open questions

- How long the seed waits, and whether each of the 6 skills makes it attack again.
- No second player was found.

For the game (a test by the owner):

- Ranger Awakening: after Regeneration, does the seed attack once, or with each of Wailing Wind, Elven Rage and the others?
