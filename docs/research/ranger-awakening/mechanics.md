# Ranger Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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
| what the app does | right: the 4 hits of the seed, 12 368%, count with 1897, as in the sheet |
| source of each value | tooltip of 1897 |

## Combos

Both are from the class sheet (S71), by its author. The sheet has two more (rows 11 and 12): the same with a way in, and without Regeneration. No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Burst Combo | Netherax / Doll | S71, [sheet](https://docs.google.com/spreadsheets/d/1rJPVBi5ukSGs3ZX4iZo4BwTP-bhYvlglH3xDZTzyxWs/edit), tab `30/4/26`, row 9 | tab dated 30/4/26 | 5.85 s | 223 044% base, 614 334% with critical hits | sure: the author wrote it in a note |
| **B** | Full Combo without engage | Netherax / Doll | S71, [sheet](https://docs.google.com/spreadsheets/d/1rJPVBi5ukSGs3ZX4iZo4BwTP-bhYvlglH3xDZTzyxWs/edit), tab `30/4/26`, row 10 | tab dated 30/4/26 | 7.83 s | 275 638% base, 752 507% with critical hits | sure: the author wrote it in a note |

**A**: 1897 Regeneration, 1885 Breezy Blade III, 1893 Flow: Rushing Wind, 1860 Wailing Wind IV, 1861 Flow: Tempest, 6451 Wind Blade, 1892 Nature's Tremble III, 6758 Guardian Wind, 1882 Elven Rage IV, 1896 Flow: Disillusion, 2737 Squall Shot, 1895 Binding Arrow.

**B**: 1885 Breezy Blade III, 1893 Flow: Rushing Wind, 1860 Wailing Wind IV, 1861 Flow: Tempest, 2737 Squall Shot, 1895 Binding Arrow, 1897 Regeneration, 6758 Guardian Wind, 6451 Wind Blade, 1892 Nature's Tremble III, 1882 Elven Rage IV, 1896 Flow: Disillusion, 1878 Cold Blade IV, 1885 Breezy Blade III, 1893 Flow: Rushing Wind, 1889 Vine Knot, 1888 Waltz of Wind III.

**Ours**, the best of the generator at 6 s, "Most damage", default Parameters: 1871 Kamasylven Sword Training V, 1897 Regeneration, 1885 Breezy Blade III, 1893 Flow: Rushing Wind, 1860 Wailing Wind IV, 1861 Flow: Tempest, 1878 Cold Blade IV (4 hits), 6451 Wind Blade, 1892 Nature's Tremble III, 1882 Elven Rage IV, 1896 Flow: Disillusion, 2737 Squall Shot. 5.85 s, 647 227% damage, 110 731 %/s (made again on 2026-12-28: the game does not allow the start or a step of the earlier one, decision 0079).

## Differences

| what | reason | what was checked |
|---|---|---|
| 1897 Regeneration, row "Regeneration": sheet 33 592%, ours 33 592% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 9 of 12 within 10%; most apart: Binding Arrow into Quickslot (sheet 0.53 s, ours 1.87 s), Breezy Blade (postcancelled) (sheet 0.43 s, ours 0.51 s), Disillusion (sheet 0.42 s, ours 0.47 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 3. All are in the table of times of the overview |
| 1878 Cold Blade IV, row "Cold Blade (postcancelled)": sheet 19 890%, ours 19 890% | none any more | put right since the page was written (#118 to #128) |
| B, time of a step: 11 of 17 within 10%; most apart: Waltz of Wind (postcancelled) from Vine Knot (sheet 0.35 s, ours 1.85 s), Cold Blade (postcancelled) (sheet 0.67 s, ours 0.25 s), Breezy Blade (postcancelled) (sheet 0.43 s, ours 0.51 s), Binding Arrow into Quickslot (sheet 0.53 s, ours 0.60 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 6. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 2853 Absolute: Bow Skill | 16 986 | 3 708 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2855 Absolute: Charging Wind | 10 766 | 5 144 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2861 Absolute: Crescent Kick | 2 992 | 1 816 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2867 Absolute: Dagger of Protection | 5 208 | 3 028 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1872 Spirit's Shackles | 2 048 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |
| 1448 Ultimate: Blasting Gust | 1 638 | 4 213 | counted since 2026-12-28 as its attacks come: 6 of 515% and 1123% |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The app counts 4 hits of the seed now, 33 592% for 1897 in all, the sheet's figure; the page's 'half' is out of date | computed | `combo_compare.mjs list`, 2026-12-27 |
| 1897 calls the seed as a helper (60196) of its own and sets buff 18807 | files | effects of 1897 |
| No way into a skill asks for the seed: a skill is never different because of it, only the vines come | files | ways in of all her skills |
| In every combo of this page, and in S198, one of the 6 skills follows 1897 | computed | the lists of the combos |

**C**, Borsty, S198, in keys: W+F or S+F, F, LMB, RMB, Q, Space, Shift+F, Shift+LMB, 1897 on the hotkey, Shift+RMB (held for 2 skills), Shift+E, Shift+Q.

The combos of this page scored again with the app of 2026-12-27: A 7.41 s, 90 256 %/s; B 9.68 s, 85 794 %/s; Ours, made again on 2026-12-28, 5.85 s, 110 731 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: whether the seed attacks once or with each of the 6 skills (question 25), and how long it waits.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| 1897 Regeneration: 10 612% x2 and the seed 3092% x4, counted once | sheet | S71, by Netherax and Doll. It answers question 25 as far as players go |
| On cooldown: 1885 Breezy Blade 80%; 1860 Wailing Wind and 1888 Waltz of Wind lose nothing for their time | sheet | S71 |
| Regeneration 11 to 7 s; Rushing Wind 4 to 3 s, not on cooldown any more; Elven Rage has all 3 hits | official | S231, 2026 |
| The long loop starts with Regeneration and has one of the six skills that open the seed right after it | player | S232 |
| A guide of 2026-10-27 in Korean could not be read: no usable transcript | nothing found | video mqwb47ZEVec |

**In the app**: right. Since 2026-12-28 1885, 1860 and 1888 can be used on cooldown, for the share the sheet gives. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: the exact share on cooldown of 1860 and 1888.

## Open questions

- How long the seed waits, and whether each of the 6 skills makes it attack again.
- No second player was found.

For the game (a test by the owner):

- Ranger Awakening: after Regeneration, does the seed attack once, or with each of Wailing Wind, Elven Rage and the others?
