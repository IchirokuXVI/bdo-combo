# Agent Awakening: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Soul Snatch (Wraith Scythe)

| field | value |
|---|---|
| kind | `state` |
| built by, how much | hits of 9147, 9162, 9164, 9166, 9169 and two Black Spirit skills raise the level by one. 9138 Gannicus's Burden (180 s) awakens at once |
| most, and how long | Lv. 1 and Lv. 2: 20 s; awakened: 30 s |
| what it changes | awakened: 9139 To the Gallows 8411% x2 in place of 1502% x2; 9144 Wraith Round fires fully charged at once; 9167 Wraithfire adds the Realm of the Dead; 9141 March of the Dead is ready again. The levels also give max HP +400, +800, +1500 (a plain buff) |
| used up or runs out | runs out; a new hit starts the time again. When the awakened scythe runs out it falls back to nothing, not to Lv. 2 (the owner): it takes three hits, or 9138, to awaken it again |
| when it does not work | the hit must connect. While already awakened, 9141 is not made ready again |
| what the app does today | always the plain version: 9144 counts one charge, and 9139 counts 0 |
| source of each value | tooltips of 9180, 9139, 9144, 9164, 9167; buffs 7518, 7523, 7524 in group 2418; the owner: a Soul Snatch skill always raises the level by one on a hit |

### Blink after Grim Reaper's Judgment

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | 9164 Grim Reaper's Judgment, then 9966 Blink (14 s) |
| most, and how long | once a use |
| what it changes | Blink does the damage of 9164 a second time, at the point where it hit |
| used up or runs out | used at once |
| when it does not work | Blink on cooldown |
| what the app does today | Blink has no damage and no time, so it can not be in a combo |
| source of each value | tooltip of 9164; the sheet counts 65 248% for the pair, twice 32 624% |

### Piercing Round or Explosive Round

| field | value |
|---|---|
| kind | `choice` |
| built by, how much | picked in the skill window: 9993 or 9994 |
| most, and how long | always on |
| what it changes | the pistol skills used from Succession; what it does is on the page of [Agent Succession](../agent-succession/mechanics.md) |
| used up or runs out | never |
| when it does not work | - |
| what the app does today | neither is counted |
| source of each value | tooltips of 9993 and 9994 |

## Combos

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | Menzies WIP Priority Combo, Awakened Scythe active | Menzies | S71, [sheet](https://docs.google.com/spreadsheets/d/1ivq1hc1d991tM8UjEHbIcyYisEdKiEDaM1QUcJlj6GY/edit), tab `17/12/26 Release`, row 9 | tab dated 17/12/26 | 8.57 s | 281 893% base | sure: the author wrote it in a note |
| **B** | Menzies Priority Combo, Pre-Awk Engage | Menzies | S71, [sheet](https://docs.google.com/spreadsheets/d/1ivq1hc1d991tM8UjEHbIcyYisEdKiEDaM1QUcJlj6GY/edit), tab `17/12/26 Release`, row 10 | tab dated 17/12/26 | 10.27 s | 311 975% base | sure: the author wrote it in a note |

**A**: 9167 Wraithfire, 9150 Violation III, 9154 Wraith Hunt IV, 9147 Wraith's Lament III, 9966 Blink, 9164 Grim Reaper's Judgment, 9164 Grim Reaper's Judgment, 9171 Death's Clutches, 9158 Death's Wake IV, 9150 Violation III.

**B**: 9936 Flow: Dash 'N Fire, 9906 Absolute: Last Words, 9928 Absolute: Death Ring, 9924 Absolute: Mayhem, 9169 Ashen Execution, 9158 Death's Wake IV, 9150 Violation III, 9966 Blink, 9164 Grim Reaper's Judgment, 9164 Grim Reaper's Judgment, 9154 Wraith Hunt IV, 9147 Wraith's Lament III, 9167 Wraithfire.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 9168 Reaper's Due, 9147 Wraith's Lament III, 9162 The Silent Acres IV, 9158 Death's Wake IV, 9164 Grim Reaper's Judgment, 9171 Death's Clutches, 9150 Violation III, 9167 Wraithfire, 9168 Reaper's Due, 9139 To the Gallows. 8.77 s, 777 196% damage, 88 634 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 9966 Blink: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 9164 Grim Reaper's Judgment: cannot follow Grim Reaper's Judgment (exit); put a wait before it | `mechanic` | it stands for Blink, which repeats this skill |
| B, 9936 Flow: Dash 'N Fire: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| 9167 Wraithfire, row "Aw: Wraithfire": sheet 37 228%, ours 28 180% | `mechanic` | 2 hits of 3942%, 4 hits of 3016% (at most 4), 4 hits of 4320%; the sheet counts the Realm of the Dead of the awakened scythe |
| A, time of a step: 5 of 7 within 10%; most apart: Violation pre- & postcancelled (fast) (sheet 0.83 s, ours 2.69 s), Violation pre- & postcancelled (fast) (sheet 0.83 s, ours 1.05 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 2. All are in the table of times of the overview |
| 9936 Flow: Dash 'N Fire, row "Dash N Fire": sheet 4 576%, ours 0% | `our data` | the tooltip gives its damage as a multiple of another skill's, which the app does not work out |
| 9906 Absolute: Last Words, row "Last Words (precancelled)": sheet 21 090%, ours 28 120% | `not known` | the sheet counts every hit of the tooltip; the app counts more than that |
| B, time of a step: 4 of 9 within 10%; most apart: Aw: Wraithfire (sheet 1.12 s, ours 3.20 s), Last Words (precancelled) (sheet 0.75 s, ours 1.20 s), Violation pre- & postcancelled (fast) (sheet 0.83 s, ours 1.05 s), Mayhem into Ashen Execution (sheet 0.73 s, ours 0.92 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 5. All are in the table of times of the overview |
| 9154 Wraith Hunt IV: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 6 s, 24 396% a use), and our three combos leave it out: the search ranks others higher |
| 9168 Reaper's Due: we repeat it, no player does | `our search` | cooldown 7 s, 10 192% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 9888 Absolute: Reaper's Barrage | 18 450 | 4 100 | `variant`: a different attack for each use |
| 9139 To the Gallows | 19 826 | 0 | `mechanic`: 8411% x2 needs the awakened scythe; that the plain 1502% x2 counts 0 too is `our data` |
| 9137 Wraith Scythe Mastery V | 24 336 | 1 872 | `variant`: basic attacks in several directions |

## Open questions

- 9139 To the Gallows: our three combos end with it though it counts 0. Its plain 1502% x2 is missing from the app.
