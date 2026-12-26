# Valkyrie Succession: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

**None.** None that changes a combo. Looked at: every passive, every tooltip, and the buffs that a skill asks for in the client. The passives 4141 and 4135 only heal allies and give Melee AP +36 with Shield Chase, a plain buff.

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

**Ours**, the best of the generator at 7 s, "Most damage", default Parameters: 7745 Prime: Severing Light, 4217 Prime: Celestial Spear III, 4222 Prime: Shield Throw III, 4152 Prime: Purificatione, 1984 Gladius Gloriae, 4223 Prime: Glaring Slash IV, 4220 Prime: Sword of Judgment IV, 4226 Prime: Divine Power IV, 6138 Elvia: Torn Wing, 2748 Celestial Smite, 2815 Divine Slam, 3211 Absolute: Flying Kick, 3212 Absolute: Double Flying Kick. 6.71 s, 616 167% damage, 91 824 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| 4145 Prime: Counter: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 6 s, 4 752% a use), and our three combos leave it out: the search ranks others higher |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3198 Absolute: Charging Slash | 3 222 | 2 148 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 4226 Prime: Divine Power IV | 46 670 | 38 880 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3213 Absolute: Punishment | 3 655 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 4220 Prime: Sword of Judgment IV | 23 649 | 19 430 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 3196 Absolute: Valkyrie Slash | 5 000 | 2 500 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Open questions

None.
