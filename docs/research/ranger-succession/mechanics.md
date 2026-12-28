# Ranger Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Spirit Arrows

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | always on (4107, the passive of the Succession) |
| most, and how long | - |
| what it changes | 4 skills fire extra arrows, 953% x2 each time, Critical Hit Rate +10%: Penetrating Wind, Tearing Arrow, Razor Wind, Blasting Gust |
| used up or runs out | - |
| when it does not work | the skill is on cooldown |
| what the app does today | counted as part of the four skills: 26 hits of 953% in Razor Wind, 10 in Tearing Arrow, 6 in Blasting Gust, 2 in Penetrating Wind. The damage of 12 of the 26 is from the sheet |
| source of each value | tooltip of 4107 |

### Spiritual Enhancement

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 1377 Call of the Earth (60 s) |
| most, and how long | 60 s |
| what it changes | "The spirits grant you extra hits": which hits is `unverified` |
| used up or runs out | runs out |
| when it does not work | - |
| what the app does today | not counted |
| source of each value | buff 18806 in group 2204 |

## Combos

Both are from the class sheet (S71), by its author: the same skills with and without the Spirit Arrows, which shows what they are worth: 99 606 against 83 084 %/s, but A also has all the hits of Extreme Charging Wind and B half. No second player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Medium Combo Priority Damage (with spirit arrows, | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1MyBXqTFjZbnlP8lNftKal7voThRUJbPRe9ymram9qA0/edit), tab `11/6/26`, row 9 | tab dated 11/6/26 | 7.67 s | 763 643% with critical hits | `unverified`: read from the formula |
| **B** | Medium Combo AoE Damage (no spirit arrows, shotgun | Netherax | S71, [sheet](https://docs.google.com/spreadsheets/d/1MyBXqTFjZbnlP8lNftKal7voThRUJbPRe9ymram9qA0/edit), tab `11/6/26`, row 11 | tab dated 11/6/26 | 7.67 s | 636 976% with critical hits | `unverified`: read from the formula |

**A**: 4236 Prime: Regeneration, 2857 Absolute: Will of the Wind, 4117 Prime: Extreme Charging Wind, 1895 Binding Arrow, 4199 Prime: Penetrating Wind IV, 4196 Prime: Tearing Arrow IV, 4193 Prime: Razor Wind IV, 2737 Squall Shot, 4188 Prime: Ultimate: Blasting Gust.

**B**: 4236 Prime: Regeneration, 2857 Absolute: Will of the Wind, 4117 Prime: Extreme Charging Wind, 1895 Binding Arrow, 4199 Prime: Penetrating Wind IV, 4196 Prime: Tearing Arrow IV, 4193 Prime: Razor Wind IV, 2737 Squall Shot, 4188 Prime: Ultimate: Blasting Gust.

The order of both is **wrong as written**: SPACE after 2857 Absolute: Will of the Wind makes the character jump, and 4117 does not come out (tested by the owner, 2026-12-28; the files have no such way either). The order was read from a formula. Will of the Wind, Regeneration, Extreme Charging Wind has both ways in the files.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 2857 Absolute: Will of the Wind, 4187 Prime: Blasting Gust III, 4117 Prime: Extreme Charging Wind, 1895 Binding Arrow, 4199 Prime: Penetrating Wind IV, 2737 Squall Shot, 4236 Prime: Regeneration, 4235 Prime: Nature's Tremble, 6134 Elvia: Distorted Commune, 2738 Tearing Shot, 4118 Prime: Evasive Explosion Shot, 4117 Prime: Extreme Charging Wind, 321 Evasive Landing Shot III, 2860 Absolute: Evasive Shot, 4196 Prime: Tearing Arrow IV, 2860 Absolute: Evasive Shot, 2868 Absolute: Pinpoint, 4187 Prime: Blasting Gust III. 10.34 s, 712 391% damage, 68 871 %/s (the same steps scored again on 2026-12-27) (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| 4193 Prime: Razor Wind, 4196 Prime: Tearing Arrow and 4188 Prime: Ultimate: Blasting Gust count 0 | `our data` | our combos do not use 4193 and 4188 for that reason (4196 is in the first, only as a way to the next skill); the sheet has all three in each combo |
| A, 4117 Prime: Extreme Charging Wind: cannot follow Absolute: Will of the Wind | the order was read wrong | tested by the owner, 2026-12-28: it does not come out |
| A, 4193 Prime: Razor Wind IV: cannot follow Prime: Tearing Arrow IV (exit); put a wait before it | `our data` | no damage and no way out was read for it |
| A, 2737 Squall Shot: cannot follow Prime: Razor Wind IV (exit); put a wait before it | `our data` | it comes after 4193 Prime: Razor Wind, which counts 0 in our data |
| 2857 Absolute: Will of the Wind, row "Will of the Wind (side, into shotgun)": sheet 10 225%, ours 8 470% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 4117 Prime: Extreme Charging Wind, row "Extreme Charging Wind (all hits, with extra) into Binding Arrow": sheet 13 856%, ours 18 130% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 4196 Prime: Tearing Arrow IV, row "Tearing Arrow (with spirit arrows)": sheet 35 765%, ours 35 765% | none any more | put right since the page was written (#118 to #128) |
| 4193 Prime: Razor Wind IV, row "Razor Wind (with spirit arrows)": sheet 92 521%, ours 92 521% | none any more | put right on 2026-12-27: the damage of 12 of its 26 arrows is the sheet's own, so this row is no check of them |
| 4188 Prime: Ultimate: Blasting Gust, row "Ultimate Blasting Gust (full, with spirit arrows)": sheet 44 296%, ours 44 296% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 2 of 9 within 10%; most apart: Razor Wind (with spirit arrows) (sheet 1.98 s, ours 0.63 s), Ultimate Blasting Gust (full, with spirit arrows) (sheet 1.63 s, ours 0.75 s), Will of the Wind (side, into shotgun) (sheet 0.25 s, ours 0.80 s), Regeneration (sheet 0.62 s, ours 0.96 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 7. All are in the table of times of the overview |
| 4117 Prime: Extreme Charging Wind, row "Extreme Charging Wind (half hits, no extra) into Binding Arrow": sheet 4 220%, ours 18 130% | `not known` | no whole number of the tooltip's hits gives the sheet's figure |
| 4196 Prime: Tearing Arrow IV, row "Tearing Arrow (no spirit arrows)": sheet 26 235%, ours 35 765% | `our data` | 5 hits of 5247% (at most 5); the sheet counts 5 hits of 5247%, and in A 10 hits of 953% of the Spirit Arrows; no damage of it was read for the app |
| 4193 Prime: Razor Wind IV, row "Razor Wind (no spirit arrows)": sheet 67 743%, ours 92 521% | `our data` | the sheet counts 13 hits of 5211%; ours always has the 26 hits of 953% of the Spirit Arrows |
| 4188 Prime: Ultimate: Blasting Gust, row "Ultimate Blasting Gust (full, no spirit arrows)": sheet 38 578%, ours 44 296% | `our data` | 6 hits of 4425% (at most 6), 2 hits of 6014%; the sheet counts 6 hits of 4425% and 2 of 6014%, and in A 6 hits of 953% of the Spirit Arrows; no damage of it was read for the app |
| B, time of a step: 2 of 9 within 10%; most apart: Razor Wind (no spirit arrows) (sheet 1.98 s, ours 0.63 s), Ultimate Blasting Gust (full, no spirit arrows) (sheet 1.63 s, ours 0.75 s), Will of the Wind (side, into shotgun) (sheet 0.25 s, ours 0.80 s), Regeneration (sheet 0.62 s, ours 0.96 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 4 of the 7. All are in the table of times of the overview |
| 4188 Prime: Ultimate: Blasting Gust: in both combos, in none of our three | `our data` | no damage of it was read: the app counts 0 |
| 4193 Prime: Razor Wind IV: in both combos, in none of our three | `our data` | no damage of it was read: the app counts 0 |
| 4187 Prime: Blasting Gust III: we repeat it, no player does | `our search` | cooldown 7 s, 6 390% a use: it is ready again within the combo, and the search takes it |
| 2860 Absolute: Evasive Shot: we repeat it, no player does | `our search` | cooldown 0 s, 1 755% a use: it is ready again within the combo, and the search takes it |
| 2868 Absolute: Pinpoint: we repeat it, no player does | `our search` | cooldown 0 s, 1 440% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 2853 Absolute: Bow Skill | 16 986 | 3 708 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 4186 Prime: Charging Wind III | 33 880 | 27 728 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2861 Absolute: Crescent Kick | 2 992 | 1 816 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2867 Absolute: Dagger of Protection | 5 208 | 3 028 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| The app counts all the arrows, the 26 of 4193 too | computed | 92 521 - 13 x 5211 = 26 x 953; `combo_compare.mjs list`, 2026-12-27 |
| The extra arrows are attacks of 4107 itself, on the pieces of the four skills: 13 times in Razor Wind (26 hits), once in Penetrating Wind (2 hits) | files | events of 4107; the 26 are the sheet's number |
| The pieces used on cooldown have none | files | no event of 4107 on the `_Cool` pieces; the tooltip says the same |
| Call of the Earth: its buff 18806 is asked for by no skill and no attack. It calls a helper (60097), so the extra hits that its tooltip promises can only be that helper's | files | effects of 1377; ways in and conditions of every attack of the class |

**C**, Borsty, S218, in keys: S+C, W+C, Space, F, Shift+RMB (held for 2 skills), E at the end of it, S+E, Shift+X, LMB.

The combos of this page scored again with the app of 2026-12-27: A 9.89 s, 79 207 %/s (1 break); B 9.89 s, 79 207 %/s (1 break); Ours 10.34 s, 68 871 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: what the helper of Call of the Earth does (question 26, narrowed): 60 s of cooldown, so little.

## Open questions

- How many extra arrows Penetrating Wind fires.
- No second player was found.

For the game (a test by the owner):

- Ranger Succession: with Call of the Earth on, do your skills show more hits? Which ones?
