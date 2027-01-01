# Agent Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app,
which has two loops of its own in [`combos.json`](combos.json) since 2027-01-02.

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
| what the app does | Blink is a step since 2026-12-28, with the two hits of 9164 when it comes straight after it |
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

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 9168 Reaper's Due, 9147 Wraith's Lament III, 9167 Wraithfire, 9150 Violation III, 9158 Death's Wake IV, 9164 Grim Reaper's Judgment, 9966 Blink, 9970 Sin, 9906 Absolute: Last Words, 9891 Absolute: Spin Kick. 8.67 s, 819 877% damage, 94 520 %/s (made again on 2026-12-28, without To the Gallows, whose time was put right).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 9966 Blink: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 9164 Grim Reaper's Judgment: cannot follow Grim Reaper's Judgment (exit); put a wait before it | `mechanic` | it stands for Blink, which repeats this skill |
| B, 9936 Flow: Dash 'N Fire: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| 9167 Wraithfire, row "Aw: Wraithfire": sheet 37 228%, ours 37 228% | none any more | put right since the page was written (#118 to #128) |
| A, time of a step: 5 of 7 within 10%; most apart: Violation pre- & postcancelled (fast) (sheet 0.83 s, ours 2.69 s), Violation pre- & postcancelled (fast) (sheet 0.83 s, ours 1.05 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 2 of the 2. All are in the table of times of the overview |
| 9936 Flow: Dash 'N Fire, row "Dash N Fire": sheet 4 576%, ours 4 576% | none any more | put right since the page was written (#118 to #128) |
| 9906 Absolute: Last Words, row "Last Words (precancelled)": sheet 21 090%, ours 28 120% until 2026-12-28 | `our data` | solved: it hits 3 times, measured by the owner; the files have a fourth attack that does not land ([corrections.md](../game-files/corrections.md)) |
| B, time of a step: 4 of 9 within 10%; most apart: Aw: Wraithfire (sheet 1.12 s, ours 3.20 s), Last Words (precancelled) (sheet 0.75 s, ours 1.20 s), Violation pre- & postcancelled (fast) (sheet 0.83 s, ours 1.05 s), Mayhem into Ashen Execution (sheet 0.73 s, ours 0.92 s) | `not known` | The sheet's row is for one named cancel; ours runs until the next skill may begin. The sheet is faster in 5 of the 5. All are in the table of times of the overview |
| 9154 Wraith Hunt IV: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 6 s, 24 396% a use), and our three combos leave it out: the search ranks others higher |
| 9168 Reaper's Due: we repeat it, no player does | `our search` | cooldown 7 s, 10 192% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 9139 To the Gallows | 19 826 | 0 | `mechanic`: a grab. Its 1502% x2, or 8411% x2 with the awakened scythe, comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Blink after 9164: Shift + E leads to a waiting piece only out of 9164's own pieces; LMB then plays a piece with the two hits of 9164 (16312% x2). So 9966 is worth 32 624% and must follow 9164 straight away | files | `BT_ARO_SKILL_TELEPORTATION_SA_START`, `_SA_SUS`, `_SA_SUS_ATT` |
| Its time at 37% attack speed: LMB at once 0 s, 0.34 s to the point, the hits 0.04 s later, the next skill from 0.69 s (Reaper's Due, Reap, To the Gallows) or 0.76 s (the others). The waiting piece lasts 1.43 s at most, and without LMB it ends with no hit | files, `computed` | the same pieces |
| Shift + E must be pressed at once after LMB + RMB, or the slash does not come | player | S157; agrees with the files |
| 9139 To the Gallows awakened: 2.33 s from its start until another skill can follow, for 16 822%: about 7 200 %/s, a fifth of the average of a combo. It is never worth a step | files, `computed` | `BT_ARO_SKILL_Grab_START`, `_POWER_ATT` |
| 9167 Wraithfire: the Realm of the Dead (7558, a summon) comes only with buff 7524, the awakened scythe; without it the attack has the same time | files | attack events of 9167 |
| 9138 Gannicus's Burden gives full Soul Snatch at once, and so do both Black Spirit's Rage skills | player | S158, S159; the tooltip says it for 9138 |
| Every combo of the three guides has 9147, 9162 and 9164, each a snatching skill, so the scythe is awakened after about three hits and stays so: 30 s against combos of 9 to 12 s | player, `computed` | S157, S158, S159 |
| Never first: 9137, 9140 Flow: Wraith Unbound, 9871, 9880. 9140 follows 9144, 9154, 9167 or 9169 with LMB | files; tooltip; player, S159 | `class_mechanics_facts.py`, FIRST |
| 9158 Death's Wake: its last attack (10 230% x2) needs Q or LMB held | tooltip; players | S157, S158, S159 |
| 26 Succession skills share keys with an Awakening skill: the weapon in hand decides (`IsCheckUpper`), so they do not hide each other | files | `class_mechanics_facts.py` |

**C**, Caarl MMO, S157, the first combo, matched by us: 9167 Wraithfire, 9140 Flow: Wraith Unbound, 9147 Wraith's Lament, 9164 Grim Reaper's Judgment, 9966 Blink, 9162 The Silent Acres, 9171 Death's Clutches, 9150 Violation, 9158 Death's Wake; to go round again 9144 Wraith Round and 9170 Vengeful Slash.

**D**, Bushido, S158: 9171 Death's Clutches, 9144 Wraith Round, 9167 Wraithfire, 9140 Flow: Wraith Unbound, 9147 Wraith's Lament, 9164 Grim Reaper's Judgment, 9158 Death's Wake, 9169 Ashen Execution, 9140 Flow: Wraith Unbound, then freely 9162 and 9150.

Scored with the app of 2026-12-28, which has Blink (`computed`, `combo_compare.mjs`): A 10.65 s, 81 016 %/s; B 13.37 s, 72 225 %/s; the best of
the generator at 10 s 99 526 %/s. The sheet writes "Blink, Grim, Grim"; in the files the first Grim Reaper's Judgment comes before Blink and the second is
Blink's own, so the order entered is 9164, 9966.

The combos of this page scored again with the app of 2026-12-27: A 19.00 s, 44 634 %/s (2 breaks); B 21.61 s, 44 675 %/s (2 breaks); Ours 8.77 s, 91 931 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: whether the level goes up once for each hit or once for each skill (9164 hits twice), which only moves the start by one skill; what Piercing Round is worth, see Agent Succession.

**Buffs, 2026-12-29** (`computed`): 9966 Blink gives the monster DP -25 of 9164, whose attack it is. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- 9139 To the Gallows: our three combos ended with it though it counts 0, until its time was put right on 2026-12-28. Its plain 1502% x2 comes only on a caught enemy.
