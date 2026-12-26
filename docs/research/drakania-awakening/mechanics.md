# Drakania Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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
| when it does not work | a skill of the other form cannot be used; whether the two share a cooldown is `unverified` |
| what the app does today | the list of skills has one of each two (the Dragonblood one, but the Hexeblood Tectonic Slam), and does not ask for the form |
| source of each value | keys in the tooltips ("in Hexeblood", "Switch to Dragonblood when performed"); the rows of the sheet; buffs of groups 2314, 2315, 2322 |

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

**Ours**, the best of the generator at 8 s, "Most damage", default Parameters: 7014 Flow: Concealed Claw, 7019 Extinction III, 7063 Flow: Obliterate, 7020 Doombringer, 7040 Sundering Roar IV, 7024 Tip of the Scale IV, 7041 Flow: Cloud's Strife, 7048 Legacy, 6983 Soaring Claw. 7.75 s, 503 142% damage, 64 948 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| 7002, 7013, 6996, 6999, 6992, 7008 and 7036 are not in the skills the generator may use | `our data` | `skill-classes.json` gives each a `top`, the number of the other form, as if they were lower ranks |
| A, 6983 Soaring Claw: cannot follow Sundering Roar IV (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| B, 7034 Storm Piercer III: cannot follow Sundering Roar IV (exit); put a wait before it | `our data` | our data asks for a way in; the tooltip says to hold F after Sundering Roar in Dragonblood |
| 7040 Sundering Roar IV, row "Sundering Roar (Dragon)": sheet 48 115%, ours 28 869% | `our data` | the sheet counts 5 hits of 9623% (at most 5); the app has fewer hits |
| A, time of a step: 0 of 3 within 10%; most apart: Tip of the Scale after Refraction (Dragon) (sheet 0.57 s, ours 1.02 s), Sundering Roar (Dragon) (sheet 1.33 s, ours 0.96 s), Tectonic Slam (Dragon) (sheet 0.58 s, ours 0.68 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 3. All are in the table of times of the overview |
| 7048 Legacy, row "Legacy": sheet 5 119%, ours 10 238% | `not known` | the sheet counts every hit of the tooltip; the app counts more than that |
| B, time of a step: 1 of 2 within 10%; most apart: Tip of the Scale after Refraction (Dragon) (sheet 0.57 s, ours 1.02 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 1 of the 1. All are in the table of times of the overview |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 6825 Absolute: Brimbolt Strike | 18 650 | 7 286 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7035 Crackling Flame | 17 148 | 8 574 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 6831 Absolute: Eviscerate | 13 518 | 8 012 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 6985 Eviscerating Wings | 1 397 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 6988 Impale | 9 933 | 1 987 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 6863 Absolute: Omnislash | 8 596 | 5 730 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7031 Savage Decree III | 15 054 | 11 278 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 6811 Absolute: Slayer Training | 10 116 | 1 686 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 7028 Spiteful Soul IV | 25 040 | 19 676 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 7007 Trion Training V | 8 832 | 1 472 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Open questions

- Whether the two versions of a skill share a cooldown.

For the game (a test by the owner):

- Drakania Awakening: use Sundering Roar in Hexeblood, switch with Legacy, and use it again: is it on cooldown?
