# Dark Knight Awakening: mechanics and combos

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
| what the app does today | not counted |
| source of each value | tooltip of 2378; the owner, from the game, 2026-12-26; the attacks of 2378 in `darkelfaction_noweapon`, by [`game_files_attack_events.py`](../../../scripts/research/game_files_attack_events.py) |

## Combos

The class sheet has only Succession. Both are from video descriptions.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO - Dark Knight Awakening - PVE Combo Guide | Faeryx | S106, [video](https://www.youtube.com/watch?v=u9A6B5DPhBQ), description | 2026-05-16 | not given | not given | sure: written by the player |
| **B** | BDO - Dark Knight Awakening - PVE Combo Guide | Daiquiri | S107, [video](https://www.youtube.com/watch?v=zACq_kN_-90), description | 2025-09-26 | not given | not given | sure: written by the player |

**A**: 2908 Unveiled Fate, 2415 Blooming Black Rose, 2405 Spirit Hunt III, 6460 Dark Nebula, 2401 Spirit Legacy III, 2420 Cluster of Despair, 2417 Twilight Dash, 2408 Shattering Darkness III, 2413 Flow: Bombardment, 2402 Seed of Catastrophe IV, 2414 Flow: Root of Catastrophe, 2419 Soul Snatch, 2421 Grip of Grudge, 2394 Touch of Exploitation IV, 2398 Spirit Blaze IV.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. The flows 2413 and 2414 are from the list of skills in the same text ("Flows included").

**B**: 2405 Spirit Hunt III, 2401 Spirit Legacy III, 6460 Dark Nebula, 2420 Cluster of Despair, 2402 Seed of Catastrophe IV, 2414 Flow: Root of Catastrophe, 2408 Shattering Darkness III, 2413 Flow: Bombardment, 2419 Soul Snatch, 2421 Grip of Grudge, 2394 Touch of Exploitation IV, 2398 Spirit Blaze IV.
The player wrote the names. The last one only with Black Spirit's Rage on.

**Ours**, the best of the generator at 12 s, "Most damage", default Parameters: 2405 Spirit Hunt III, 2401 Spirit Legacy III, 6460 Dark Nebula, 2408 Shattering Darkness III, 2413 Flow: Bombardment, 6798 Flow: Darkness Outpouring, 2402 Seed of Catastrophe IV, 2414 Flow: Root of Catastrophe, 2419 Soul Snatch, 2421 Grip of Grudge, 2418 Trap of Vedir, 6798 Flow: Darkness Outpouring, 2420 Cluster of Despair, 2908 Unveiled Fate, 2415 Blooming Black Rose, 2401 Spirit Legacy III, 6460 Dark Nebula, 2408 Shattering Darkness III, 2413 Flow: Bombardment, 6798 Flow: Darkness Outpouring, 2417 Twilight Dash, 2419 Soul Snatch, 2757 Shadow Strike, 3075 Absolute: Unveiled Dagger. 11.97 s, 950 390% damage, 79 391 %/s (made again on 2026-12-28, without Elvia skills, decision 0083).

## Differences

| what | reason | what was checked |
|---|---|---|
| 2398 Spirit Blaze IV: in both combos, in none of our three | `our data` | we count half of its tooltip (5258 of 10 516%) |
| 2394 Touch of Exploitation IV: in both combos, in none of our three | `not known` | we count 6276 of 14 122% |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 6769 Flow: Dark Execution | 11 536 | 8 652 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3088 Absolute: Kamasylvia Slash | 15 240 | 9 144 | `charge`: the tooltip lists the damage before and after a full charge; one use has one of them |
| 3072 Absolute: Kriegsmesser Training | 8 220 | 2 055 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2390 Vediant Training V | 7 470 | 1 245 | `variant`: basic attacks |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Imperious Command is the same passive as in Succession (2378: 515% to mark, 1029% to explode) | files | skill 2378, one number for both specs |
| The skills that mark and explode are used with the kriegsmesser. None of combos A and B of this page has one | computed | the lists of the passive against the combos |
| Shift+Z for attack speed is no longer needed, since W+RMB gives it | player | S196, 2025-09-24 |

**C**, Borsty, S196, in keys: W+RMB, Shift+RMB, RMB, Shift+Q, Shift+LMB (held for 3 skills), Shift+E (held for 2), S+LMB, Space, Shift+F.

The combos of this page scored again with the app of 2026-12-27: A 12.57 s, 56 824 %/s; B 10.64 s, 54 837 %/s; Ours 12.00 s, 77 774 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing that changes damage.

**Buffs, 2026-12-29** (`computed`): 6768 gives the monster DP -20 of 3079, and 2341 Attack Speed +10%. The best of the generator at 10 s stays as it was. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

None.
