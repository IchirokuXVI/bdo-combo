# Dosa Succession: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Fog

| field | value |
|---|---|
| kind | `state` |
| built by, how much | one level for each last attack of Prime: Cloudspire, Fog Cleave, Cloudveil, Cloud General, Blade Waltz, Cloud Shield, Fogbloom and the chains (8745); 8711 Prime: Cloud Legion (180 s) gives level 4 at once |
| most, and how long | 4 levels: 3, 6, 10 and 20 s |
| what it changes | All AP +20 at every level; Critical Hit Rate +7, +12, +28, +42%. From level 2, three skills also lower Damage Reduction by 20, for 5 s, from level 4 for 10 s |
| used up or runs out | runs out; at level 4 every skill that gives fog starts the 20 s again. The lower levels are much shorter, so a combo that starts without fog must raise it quickly, in a precise order (the owner, from the game, 2026-12-26) |
| when it does not work | - |
| what the app does | the Critical Hit Rate of each level counts, for its seconds, from [`class-passives.json`](../damage/class-passives.json) (decision 0060, point 8). All AP +20 does not (point 1), and 8711 has no start in our data |
| source of each value | tooltips of 8745, 8714, 8719, 8725; buffs 10465 to 10468 in group 2348; the owner |

### Warriors of Fog

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 8713 Prime: Cloud General calls the general; more of them during 8711 |
| most, and how long | 30 s for 8711 |
| what it changes | more attacks of 973% of the general's |
| used up or runs out | runs out |
| when it does not work | few targets near: fewer hits |
| what the app does | not counted: 8711 has no start in our data, and how many warriors reach one enemy is not known |
| source of each value | tooltips of 8711 and 8713 |

## Combos

The class sheet has only Awakening. One player; a second (Antido, a video of 2025-12-09) writes only part of the combo in the text, so it is not used.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Dosa Succ PvE COMBO & ADDONS | Borsty | S109, [video](https://www.youtube.com/watch?v=NeyRMtFlm3A), description | 2025-09-17 | not given | not given | sure: written by the player |

**A**: 8618 Absolute: Downpour, 8713 Prime: Cloud General, 8656 Absolute: Fogbloom, 8714 Prime: Cloudveil, 8733 Prime: Summer Breeze IV, 8737 Prime: Taeguk IV, 8767 Prime: Four Seasons, 8714 Prime: Cloudveil, 8738 Prime: Autumnal Blitz, 8729 Prime: Winter Squall IV, 8714 Prime: Cloudveil, 8739 Prime: Spring Frost, 8631 Morning Fog.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. C and W+RMB only at the start, "for passive stacking". F from standing is 8618 Absolute: Downpour (tested by the owner, 2026-12-28, as the files say; this page had 8715 Prime: Flow: Blinding Slash). Which skill E is is `unverified`.

Tested by the owner, 2026-12-28: after 8656 Absolute: Fogbloom, RMB alone gives 8719 Prime: Flow: Rising Slash while it is unlocked and ready, not 8714 Prime: Cloudveil. Both have the same key there, and the files check Rising Slash first. Neither fits a Quick Slot. So the first RMB of A, written here as Cloudveil, is Rising Slash for a player who has it unlocked; which one the later two are depends on its cooldown of 4 s and is `unverified`.

**Ours**, the best of the generator at 16 s, "Most damage", default Parameters: 8722 Prime: Flow: Twin Slash III, 8737 Prime: Taeguk IV, 8767 Prime: Four Seasons, 8678 Absolute: Cloud Shield, 8722 Prime: Flow: Twin Slash III, 8719 Prime: Flow: Rising Slash III, 8729 Prime: Winter Squall IV, 8733 Prime: Summer Breeze IV, 8715 Prime: Flow: Blinding Slash, 8722 Prime: Flow: Twin Slash III, 8719 Prime: Flow: Rising Slash III, 8761 Dual Slash, 8714 Prime: Cloudveil, 8722 Prime: Flow: Twin Slash III, 8626 Chain: Ricochet, 8678 Absolute: Cloud Shield. 15.93 s, 1 185 979% damage, 74 452 %/s (made again on 2026-12-28: the game does not allow the start or a step of the earlier one, decision 0079).

## Differences

| what | reason | what was checked |
|---|---|---|
| 8656 Absolute: Fogbloom: in the combo, in none of our three | `mechanic` | it adds fog, which we do not count |
| 8738 Prime: Autumnal Blitz: in the combo, in none of our three | `our search` | it hits in our engine (cooldown 14 s, 37 564% a use), and our three combos leave it out: the search ranks others higher |
| 8631 Morning Fog: in the combo, in none of our three | `our search` | it hits in our engine (cooldown 10 s, 27 291% a use), and our three combos leave it out: the search ranks others higher |
| 8713 Prime: Cloud General: in the combo, in none of our three | `mechanic` | the warriors it calls are not counted |
| 8739 Prime: Spring Frost: in the combo, in none of our three | `our search` | it hits in our engine (cooldown 10 s, 32 695% a use), and our three combos leave it out: the search ranks others higher |
| 8678 Absolute: Cloud Shield: we repeat it, no player does | `our search` | cooldown 10 s, 15 204% a use: it is ready again within the combo, and the search takes it |
| 8722 Prime: Flow: Twin Slash III: we repeat it, no player does | `our search` | cooldown 3 s, 19 344% a use |
| 8719 Prime: Flow: Rising Slash III: we repeat it, no player does | `our search` | cooldown 4 s, 29 392% a use |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| Each hit that gives fog sets the next level, and at level 4 sets level 4 again: 20 s | files | buffs 10465 to 10468, group 2348, each with the condition that the level before is on |
| Two skills are used only at the start, to raise the fog | player | S109, 2025-09-17; the owner says that the order at the start matters |
| During 8711, 8713 calls two more: an archer (10469) and a spearman (10470) | files | effects of 8713 |

**B**, Borsty, S109, in keys: F, then C and W+RMB only at the start, RMB, Shift+RMB, Shift+Q, Shift+C, RMB, Shift+E, Shift+F, RMB, Shift+LMB, E, and again.

The combos of this page scored again with the app of 2026-12-27: A 19.05 s, 60 455 %/s; Ours, made again on 2026-12-28, 15.93 s, 74 452 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: nothing that changes damage in a loop.

**Buffs, 2026-12-29** (`computed`): the All AP +20 of each level of fog (8745) counts ([decision 0087](../../../specs/decisions/0087-ap-and-monster-dp-of-passives.md)). Combo A does 62 692 %/s, against 58 347 before. Best of the generator at 10 s: 70 757 %/s, against 66 428 before. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- Whether a weave raises the level by one each time.
- A second player with a full combo in text.
