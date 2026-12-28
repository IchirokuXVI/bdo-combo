# Woosa Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Storm Clouds

| field | value |
|---|---|
| kind | `state` |
| built by, how much | Prime: Thunderstroke, Prime: Cloudcarve and Cloud Flower leave a cloud (7662, a passive) |
| most, and how long | 2 clouds, 15 s |
| what it changes | 6 skills set the clouds off: the four Prime: Sagoonja (Plum, Orchid, Chrysanth, Bamboo), Prime: Stormfall and Flow: Stormbolt |
| used up or runs out | a new cloud ends the effect of the one before |
| when it does not work | no cloud |
| what the app does | not counted, and Checks says so once a combo has a skill that sets clouds off. How much a cloud does with these skills is not in their tooltips (question 42). Flitting Step (7585, 7586) and Yangban Step (7588) are steps since 2026-12-28, with their time only |
| source of each value | tooltips of 7662, 7607, 7608, 7616, 7627, 7630 and 7546 |

### Cloud of Cloudrise

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 7633 Prime: Cloudrise, left early with Flitting Step, Yangban Step or Wingbeat |
| most, and how long | `unverified` |
| what it changes | the cloud goes on alone: 5202% x1, max 7 hits |
| used up or runs out | runs out |
| when it does not work | the whole skill is used |
| what the app does | counted since 2026-12-28: 7633 left before its first hit leaves 7 x 5202% behind, with critical hits certain. The step before the next skill then takes the least time of a use with no hit, 5 frames, or what the files give |
| source of each value | tooltip of 7633 |

### Rain's Thirst

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 7676 Prime: Rain's Thirst takes in 33% of the damage she gets |
| most, and how long | 8 s, at most her max HP |
| what it changes | the next skills give it back |
| used up or runs out | the next skill, or a CC on her |
| when it does not work | she is not hit |
| what the app does today | not counted: it depends on the enemy |
| source of each value | tooltip of 7676 |

## Combos

Both are from the class sheet (S71), by its author; B is the one of the class's Discord. Both start by leaving Cloudrise at once, so that its cloud goes on alone. No second named player was found in text.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Example Combo | hadercy | S71, [sheet](https://docs.google.com/spreadsheets/d/1pib3pR-ky4W12o7SeADym6d-pbmxoGvS2Cay9hcgGiQ/edit), tab `8/10/26`, row 9 | tab dated 8/10/26 | 7.97 s | 664 263% with critical hits | `unverified`: read from the formula |
| **B** | Discord endgame combo | hadercy | S71, [sheet](https://docs.google.com/spreadsheets/d/1pib3pR-ky4W12o7SeADym6d-pbmxoGvS2Cay9hcgGiQ/edit), tab `8/10/26`, row 10 | tab dated 8/10/26 | 9.80 s | 760 937% with critical hits | `unverified`: read from the formula |

**A**: 7633 Prime: Cloudrise III, 7610 Prime: Thunderstroke, 7627 Prime: Sagoonja: Plum III, 7624 Prime: Fan Kick IV, 7532 Chain: Fan Kick, 7609 Prime: Cloudcarve, 7608 Prime: Sagoonja: Chrysanth, 7616 Prime: Sagoonja: Orchid IV, 7607 Prime: Sagoonja: Bamboo, 7600 Absolute: Bamboo-zled, 7684 Prime: Flurry, 7611 Prime: Kaleidoscope Swirl, 7620 Prime: Flutter Kick IV.

**B**: 7633 Prime: Cloudrise III, 7610 Prime: Thunderstroke, 7627 Prime: Sagoonja: Plum III, 7624 Prime: Fan Kick IV, 7532 Chain: Fan Kick, 7609 Prime: Cloudcarve, 7608 Prime: Sagoonja: Chrysanth, 7616 Prime: Sagoonja: Orchid IV, 7607 Prime: Sagoonja: Bamboo, 7600 Absolute: Bamboo-zled, 7684 Prime: Flurry, 7679 Prime: Inkwrath, 7612 Prime: Wingbeat, 7620 Prime: Flutter Kick IV, 7611 Prime: Kaleidoscope Swirl.

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 7569 Absolute: Fandown, 7620 Prime: Flutter Kick IV, 7624 Prime: Fan Kick IV, 7679 Prime: Inkwrath, 7608 Prime: Sagoonja: Chrysanth, 7616 Prime: Sagoonja: Orchid IV, 7684 Prime: Flurry, 7627 Prime: Sagoonja: Plum III, 7611 Prime: Kaleidoscope Swirl, 7607 Prime: Sagoonja: Bamboo, 7609 Prime: Cloudcarve, 7610 Prime: Thunderstroke, 7620 Prime: Flutter Kick IV. 7.73 s, 573 031% damage, 74 104 %/s (the same steps scored again on 2026-12-27).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 7532 Chain: Fan Kick: Fan Kick: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 7600 Absolute: Bamboo-zled: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| 7684 Prime: Flurry, row "Flurry (Attack 3)": sheet 8 580%, ours 20 020% | `cut short` | the sheet counts 2 of 2 hits of 2860%, 1 of 2 hits of 2860%: its row leaves the skill early |
| 7620 Prime: Flutter Kick IV, row "Flutter Kick (Full)": sheet 16 500%, ours 8 250% | `our data` | the sheet counts every hit of the tooltip; the app has fewer hits |
| A, time of a step: 6 of 10 within 10%; most apart: Cloudrise instant Dash (sheet 0.93 s, ours 2.31 s), Kaleidoscope Swirl (sheet 0.97 s, ours 1.53 s), Flutter Kick (Full) (sheet 0.80 s, ours 1.31 s), Fan Kick (Attack 2) (sheet 0.40 s, ours 0.36 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 4. All are in the table of times of the overview |
| 7612 Prime: Wingbeat, row "Wingbeat": sheet 32 542%, ours 10 848% | `our data` | the sheet counts every hit of the tooltip; the app has fewer hits |
| B, time of a step: 6 of 12 within 10%; most apart: Kaleidoscope Swirl (sheet 0.97 s, ours 2.72 s), Cloudrise instant Dash (sheet 0.93 s, ours 2.31 s), Wingbeat (sheet 1.70 s, ours 0.98 s), Flutter Kick (Attack 1) (sheet 0.40 s, ours 0.25 s) | `not known` | the order is `unverified`, and our time of a step depends on the next skill. The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 3 of the 6. All are in the table of times of the overview |
| 7633 Prime: Cloudrise III: in both combos, in none of our three | `mechanic` | the players leave it at once and its cloud goes on alone: 36 414% for the time of a dash. In the app the skill costs its whole time |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 7633 Prime: Cloudrise III | 41 618 | 36 416 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7517 Absolute: Fan Training | 8 224 | 4 112 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 7569 Absolute: Fandown | 8 614 | 5 742 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7620 Prime: Flutter Kick IV | 16 500 | 8 250 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7565 Absolute: Pummel | 8 768 | 4 384 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7612 Prime: Wingbeat | 32 542 | 10 848 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| What a cloud of 7662 does when it is set off: 1120% x1, at most 10 hits, monster DP -20 and AP -20 for 10 s | files | script of 7662 Prime: Quiet Waters |
| The skills that set it off carry `CLOUD_ATT_APPLY`: 7607, 7608, 7616, 7627, 7630, 7546 | files; tooltips | skill scripts |
| The cloud of 7633 Cloudrise left early: 5202% x1, at most 7 hits, with its own Critical Hit Rate of 100%. Add-ons do not apply | files; tooltip | 7633 |
| 7546 Flow: Stormbolt with Shift + RMB works while that cloud is out and for 3 s after Cloudrise (buff 28285) | files | ways into 7546, group 2199 |
| Players start with Cloudrise and leave it at once (Shift + A or D), so its cloud works while they go on | players | S179, 2026-05-20; S71 |
| The full animation of Souldance or Shift + Q is a loss | player | S179 |
| Never first: 7517, 7532 Chain: Fan Kick, 7537, 7600 Bamboo-zled, 7601 Flourish, 7612 Wingbeat, 7722 | files | `class_mechanics_facts.py`, FIRST |

**C**, YamBiYam, S178, by name (Korean, matched by the keys given beside them): 7633 Prime: Cloudrise, 7624 Prime: Fan Kick twice, 7610 Prime: Thunderstroke, 7627 Prime: Sagoonja: Plum, 7609 Prime: Cloudcarve and what follows it with F held, 7608 Prime: Sagoonja: Chrysanth, 7546 Flow: Stormbolt, 7624 again, 7607 Prime: Sagoonja: Bamboo and 7600, 7616 Prime: Sagoonja: Orchid, 7684 Prime: Flurry, 7679 Prime: Inkwrath, 7611 Prime: Kaleidoscope Swirl.

The combos of this page scored again with the app of 2026-12-27: A 10.39 s, 62 294 %/s; B 12.05 s, 59 486 %/s; Ours 7.73 s, 74 104 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: how many of the 10 hits of a cloud and of the 7 of Cloudrise land on one enemy, and whether a cloud can be set off more than once in its 15 s (question 42).

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| 7662's cloud: the sheet counts all 10 hits of 1120%, over about 310 frames (5.2 s), not faster with attack speed | sheet | S71, by hadercy |
| 7633's cloud: all 7 hits, 36 414%. It once hit up to 11 times by mistake, put right on 2026-10-08, so the makers mean every hit to land on one enemy | sheet; official | S71; S231 |
| A new cloud in the same place replaces the old one; before 2026-10-08 they could lie on each other. So one cloud a place, and the two of Cloud Flower are put apart | official | S231, 2026-10-08 and 2026-11-26 |
| The cloud: monster Damage Reduction -20 and AP -20. A debuff of 10 s, as others give | official | S231, 2026-04-30 |
| 7546 Flow: Stormbolt works until Cloudrise's cloud is gone, also after Wingbeat. Players use it only while Cloudrise is on cooldown | official; sheet | S231, 2026-10-15; S71 |
| Cloudrise's cloud attacks 20% faster when it is left by Flitting Step, Yangban Step or Wingbeat | official | S231, 2026-10-08 |
| 7612 Prime: Wingbeat: 5424% x2 + 10 847% x2 with SPACE; the app has the first pair | files; sheet | [class-data-figures.md](../class-data-figures.md) |
| Order: Cloudrise, Wingbeat, Thunderstroke, Plum, (Flurry), Fan Kick, Cloudcarve, Chrysanth, Bamboo, Orchid, Inkwrath, Kaleidoscope Swirl, Wingbeat, Stormfall | player | S232 |
| A combo is started with a skill that makes a cloud (S + E), for its AP buff and for the cloud's Damage Reduction -20 and AP -20 | player | S257, 2026-11-25 |
| The cloud of the passive is a summon, and its real share of the damage is said to be small; 7633's cloud is a skill of its own and does much more. A guide's claim against the sheet's, which counts both in full. No test of either is known; the size of one hit would settle it | player | S269, 2026-12-10, against S71 |
| Three clouds in one combo: one from 7633 and two from the passive. Each is set off once, by the next skill of the other kind (Butterfly then Plum, Thunderstroke then Orchid). Nobody tries to set one off twice | player | S269 |
| 7633 is left after its first hit, by a dodge or by Wingbeat with SPACE; done to its end it costs far too much time | player | S269 |
| The strong skill of over 80 000% (7630) takes long to land all its hits, so it is done from behind at the end | player | S269 |

**In the app**: the storm clouds count nothing: about 45 000% in a pass of the combo. The cloud of Cloudrise counts. The generator uses it only with "leave a skill with no hit" on: 84 297 %/s in place of 75 026 at 10 s (`computed`, 2026-12-28). The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: whether the same cloud can be set off a second time (question 42, now only its second half). Guess: no, since every guide puts a cloud skill before each skill that sets one off.

## Open questions

- What a storm cloud does was found in the files on 2026-12-27: 1120%, at most 10 hits. How many of the 10 land on one enemy is not known.
- No second player with a name was found.

For the game (a test by the owner):

- Woosa Succession: with a storm cloud out, how much more does Sagoonja: Plum do than without?
