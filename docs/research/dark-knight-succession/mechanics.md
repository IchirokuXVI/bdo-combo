# Dark Knight Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

2258 Vedir's Dogma is a toggle whose damage counts only in PvP, so it is not in the table.

### Imperious Command

| field | value |
|---|---|
| kind | `mark` |
| built by, how much | hits of Unveiled Dagger, Ultimate: Stinger, Hidden Strike, Ravage Rake, Slanted Balance, Enforcement or Flow: Termination. The 515% comes once with each swing that marks, not with every hit of it |
| most, and how long | one mark, 10 s (buff 9289, group 551) |
| what it changes | Kamasylvia Slash, Wheel of Fortune or Lunacy of Vedir makes it explode: 1029% with Critical Hit Rate 100% |
| used up or runs out | by the explosion, which comes once: the next one needs a mark from another skill, never from the one that explodes it (the owner). Else it runs out |
| when it does not work | no mark on the enemy |
| what the app does | counted since 2026-12-28: 515% for each swing that marks, and 1029% for the explosion |
| source of each value | tooltips of 2378 and 4973; the owner, from the game, 2026-12-26; the attacks of 2378 in `darkelfaction_noweapon`, by [`game_files_attack_events.py`](../../../scripts/research/game_files_attack_events.py) |

## Combos

A is from the class sheet (S71), B from a video description of a second player.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Combo V1 | Doll / Resto | S71, [sheet](https://docs.google.com/spreadsheets/d/1QySe7uklJxUIkTmhr79DkRC-Q7S0RuZKtoME0yqxj6Q/edit), tab `3/9/26`, row 9 | tab dated 3/9/26 | 8.98 s | 253 484% base, 705 527% with critical hits | `unverified`: read from the formula |
| **B** | BDO - Dark Knight Succession - PVE Combo Guide | | Daiquiri | S108, [video](https://www.youtube.com/watch?v=DURD1Wu1kBI), description | 2025-11-30 | not given | not given | sure: written by the player |

**A**: 4821 Prime: Spirit Legacy, 2415 Blooming Black Rose, 4798 Prime: Wheel of Fortune IV, 4808 Prime: Lunacy of Vedir III, 4809 Prime: Slanted Balance, 4810 Prime: Pervasive Darkness, 4812 Prime: Air Strike, 4794 Prime: Enforcement III, 2346 Flow: Termination, 4791 Prime: Ravage Rake IV, 2274 Succession: Flow: Ravage Rake, 2758 Wrath of Vedir, 4801 Prime: Kamasylvia Slash III, 3075 Absolute: Unveiled Dagger, 4809 Prime: Slanted Balance, 4810 Prime: Pervasive Darkness, 4821 Prime: Spirit Legacy.

**B**: 4809 Prime: Slanted Balance, 4810 Prime: Pervasive Darkness, 3075 Absolute: Unveiled Dagger, 4821 Prime: Spirit Legacy, 2415 Blooming Black Rose, 4794 Prime: Enforcement III, 2346 Flow: Termination, 4798 Prime: Wheel of Fortune IV, 4808 Prime: Lunacy of Vedir III, 4811 Prime: Nocturne, 4791 Prime: Ravage Rake IV, 2274 Succession: Flow: Ravage Rake, 4820 Prime: Twilight Dash, 4801 Prime: Kamasylvia Slash III, 4812 Prime: Air Strike, 6768 Flow: Vedir Strike.
The player wrote the names. Fillers: Obsidian Ashes, Corrupt Ground, Wrath of Vedir or Unveiled Fate.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 2908 Unveiled Fate, 4820 Prime: Twilight Dash, 4801 Prime: Kamasylvia Slash III, 4809 Prime: Slanted Balance, 4810 Prime: Pervasive Darkness, 4812 Prime: Air Strike, 6768 Flow: Vedir Strike, 4808 Prime: Lunacy of Vedir III, 4821 Prime: Spirit Legacy, 2415 Blooming Black Rose, 4791 Prime: Ravage Rake IV, 4798 Prime: Wheel of Fortune IV, 4809 Prime: Slanted Balance, 4810 Prime: Pervasive Darkness, 2757 Shadow Strike, 3075 Absolute: Unveiled Dagger. 8.95 s, 697 484% damage, 77 912 %/s (made again on 2026-12-28, without Elvia skills, decision 0083).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 2346 Flow: Termination: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 3075 Absolute: Unveiled Dagger: cannot follow Prime: Kamasylvia Slash III (exit); put a wait before it | `not known` | the order of the combo is `unverified`, so this is a doubt, not an error |
| B, 6768 Flow: Vedir Strike: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| 2415 Blooming Black Rose, row "Blooming Black Rose": sheet 13 558%, ours 23 244% | `cut short` | the sheet counts 2 of 2 hits of 6779%: its row leaves the skill early |
| 2346 Flow: Termination, row "Flow Termination fast": sheet 10 706%, ours 10 706% | none any more | put right since the page was written (#118 to #128) |
| 4791 Prime: Ravage Rake IV, row "Ravage Rake last 2 hits": sheet 16 304%, ours 22 418% | `our data` | the sheet counts 4 hits of 3057% (tooltip: 2) and 1 hits of 4076% (tooltip: 2); the app has fewer hits |
| 2274 Succession: Flow: Ravage Rake (3084 in our data), row "Flow Ravage Rake": sheet 16 304%, ours 16 304% | none any more | put right on 2026-12-27 |
| 4801 Prime: Kamasylvia Slash III, row "Kamasylvia Slash Charged": sheet 30 186%, ours 30 186% | none any more | put right since the page was written (#118 to #128) |
| 3075 Absolute: Unveiled Dagger, row "Ultimate Unveiled Dagger": sheet 4 458%, ours 2 972% | `our data` | the sheet counts 1.5 times the tooltip; the app has fewer hits |
| A, time of a step: 6 of 15 within 10%; most apart: Spirit Legacy (sheet 0.72 s, ours 2.57 s), Kamasylvia Slash Charged (sheet 1.27 s, ours 1.66 s), Enforcement fast (sheet 0.35 s, ours 0.73 s), Ultimate Unveiled Dagger (sheet 0.25 s, ours 0.60 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 7 of the 9. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 6769 Flow: Dark Execution | 11 536 | 8 652 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 4801 Prime: Kamasylvia Slash III | 45 508 | 30 186 | `charge`: one line before, one after the charge |
| 3072 Absolute: Kriegsmesser Training | 8 220 | 2 055 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 4810 Prime: Pervasive Darkness | 17 572 | 8 786 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The mark is one buff on the enemy, 9289, 10 s, with one level: a second mark only starts the 10 s again | files | group 551 |
| It costs nothing to keep: every combo read has a marking skill before each of the three that explode it | computed | combos A to C |
| Start with Pervasive Darkness (AP and attack speed), then Spirit Legacy or Unveiled Fate for monster DP; after that whatever is ready | player | S183, 2026-10-28; S184 says the same |
| 4801 Kamasylvia Slash is held to full charge | player | S185, 2025-09-24 |
| Never first: 2341, 2346, 2348, 2378, 3074, 3084, 3087, 4810 Prime: Pervasive Darkness, 6768, 6769 | files | `class_mechanics_facts.py`, FIRST |

**C**, Borsty, S185, keys matched by us: 3075 Absolute: Unveiled Dagger, 4812 Prime: Air Strike, 6768 Flow: Vedir Strike, 4809 Prime: Slanted Balance, 4810 Prime: Pervasive Darkness, 4821 Prime: Spirit Legacy, 2415 Blooming Black Rose, 4794 Prime: Enforcement, 4808 Prime: Lunacy of Vedir, 4798 Prime: Wheel of Fortune, 4801 Prime: Kamasylvia Slash charged, 4791 Prime: Ravage Rake (2).

The combos of this page scored again with the app of 2026-12-27: with 3084 for 2274, A 12.12 s, 62 089 %/s; B 10.53 s, 63 333 %/s; Ours 9.39 s, 76 051 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing for the mechanic. The time of 2274 Succession: Flow: Ravage Rake.

**Buffs, 2026-12-29** (`computed`): 6768 gives the monster DP -20 of 4812, and 2341 Attack Speed +10%. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

None.
