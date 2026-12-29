# Valkyrie Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

**None.** that changes a combo. Looked at: every passive, every tooltip, and the buffs that a skill asks for in the client. The passives 4141 and 4135 only heal allies and give Melee AP +36 with Shield Chase, a plain buff.

## Combos

Both are from videos, by two players. The class has no sheet of this spec in the list of S71.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Valkyrie Succession New PVE Combo Guide | Still | S132, [video](https://www.youtube.com/watch?v=yDwr1OG_SNY), description | 2026-08-03 | not given | not given | sure: written by the player |
| **B** | BDO Valkyrie Succ PvE COMBO & ADDONS | Borsty | S133, [video](https://www.youtube.com/watch?v=tqNF3VHNf1Q), description | 2025-10-09 | not given | not given | sure: written by the player |

**A**: 4152 Prime: Purificatione, 4217 Prime: Celestial Spear III, 4223 Prime: Glaring Slash IV, 4220 Prime: Sword of Judgment IV, 7745 Prime: Severing Light, 2815 Divine Slam, 1984 Gladius Gloriae, 4226 Prime: Divine Power IV, 4145 Prime: Counter, 4222 Prime: Shield Throw III.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**B**: 4145 Prime: Counter, 4222 Prime: Shield Throw III, 4217 Prime: Celestial Spear III, 4152 Prime: Purificatione, 4220 Prime: Sword of Judgment IV, 7745 Prime: Severing Light, 4223 Prime: Glaring Slash IV, 4215 Prime: Judgment of Light III, 2748 Celestial Smite, 1984 Gladius Gloriae, 2815 Divine Slam, 4226 Prime: Divine Power IV.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**Ours**, the best of the generator at 7 s, "Most damage", default Parameters: 7745 Prime: Severing Light, 2748 Celestial Smite, 4152 Prime: Purificatione, 1984 Gladius Gloriae, 4223 Prime: Glaring Slash IV, 4220 Prime: Sword of Judgment IV, 4226 Prime: Divine Power IV, 3199 Absolute: Sideways Cut, 4217 Prime: Celestial Spear III, 4222 Prime: Shield Throw III, 2815 Divine Slam, 4145 Prime: Counter, 3199 Absolute: Sideways Cut, 3211 Absolute: Flying Kick, 3212 Absolute: Double Flying Kick. 6.66 s, 573 762% damage, 86 171 %/s (made again on 2026-12-28, without Elvia skills, decision 0083).

## Differences

| what | reason | what was checked |
|---|---|---|
| 4145 Prime: Counter: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 6 s, 4 752% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3198 Absolute: Charging Slash | 3 222 | 2 148 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 4226 Prime: Divine Power IV | 46 670 | 38 880 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3213 Absolute: Punishment | 3 655 | 0 | `mechanic`: a grab. Its damage comes only on a caught enemy, and a monster is never caught (the owner, 2026-12-28; decision 0082) |
| 3196 Absolute: Valkyrie Slash | 5 000 | 2 500 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Read again: no skill asks for a buff, a counter or a form | files | ways in and conditions of every attack |
| The whole combo hangs on Critical Hit Rate +80% for 5 s, from 2748 Celestial Smite and 4217 Prime: Celestial Spear: the strong skills must fall in those 5 s, twice a loop | player, tooltip | S132; tooltips of 2748 and 4217. An ordinary buff, which the app counts by time |
| The cooldown of 4220 Prime: Sword of Judgment went from 4 to 6 s on 2026-07-09, so only one full use fits in one buff; combos from before are out of date | player, files | S132; our data has the 6 s |
| On cooldown 4220 does less, and players used it so before | player, tooltip | S132 |

**C**, Still, S132, 2026, two loops in keys: W+C, S+E, S+LMB+RMB, S+RMB, LMB+RMB, Shift+Z, F, Shift+F, S+LMB, S+Q; and W+C, S+E, S+LMB+RMB, S+RMB, LMB+RMB, Shift+Z, Shift+C held, S+RMB, S+Q.

**D**, Borsty, S133, 2025-10-09, in keys: S+LMB, S+Q, S+E, W+C, S+RMB, LMB+RMB, S+LMB+RMB, Shift+C (held for 2 skills), Shift+X, F, or Shift+Z, Shift+F in the next pass.

The combos of this page scored again with the app of 2026-12-27: A 7.17 s, 69 920 %/s; B 11.92 s, 53 669 %/s; Ours 6.71 s, 91 824 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing: still no mechanic.

**Buffs, 2026-12-29** (`computed`): 1483 gives the Melee AP +36 of 7745. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

**Second attack of 1483, 2026-12-29** (`computed`): Ultimate: Severing Light does 5439% x4 with LMB held, where the app had x2. The best of the generator
goes from 89 984 to 90 380 %/s at 10 s, and from 91 687 to 91 569 at 7 s. [How it was found](../game-files/succession-numbers-review.md#1-attacks-that-were-not-counted).

## Open questions

None.
