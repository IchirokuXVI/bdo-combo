# Dosa Succession: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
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
| what the app does today | not counted |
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
| what the app does today | not counted |
| source of each value | tooltips of 8711 and 8713 |

## Combos

The class sheet has only Awakening. One player; a second (Antido, a video of 2025-12-09) writes only part of the combo in the text, so it is not used.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Dosa Succ PvE COMBO & ADDONS | Borsty | S109, [video](https://www.youtube.com/watch?v=NeyRMtFlm3A), description | 2025-09-17 | not given | not given | sure: written by the player |

**A**: 8715 Prime: Flow: Blinding Slash, 8713 Prime: Cloud General, 8656 Absolute: Fogbloom, 8714 Prime: Cloudveil, 8733 Prime: Summer Breeze IV, 8737 Prime: Taeguk IV, 8767 Prime: Four Seasons, 8714 Prime: Cloudveil, 8738 Prime: Autumnal Blitz, 8729 Prime: Winter Squall IV, 8714 Prime: Cloudveil, 8739 Prime: Spring Frost, 8631 Morning Fog.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. C and W+RMB only at the start, "for passive stacking". Which skill F and E are is `unverified`.

**Ours**, the best of the generator at 16 s, "Most damage", default Parameters: 8686 Absolute: Airy Piercer, 8725 Prime: Fog Cleave III, 8733 Prime: Summer Breeze IV, 8722 Prime: Flow: Twin Slash III, 8719 Prime: Flow: Rising Slash III, 8678 Absolute: Cloud Shield, 8737 Prime: Taeguk IV, 8767 Prime: Four Seasons, 8722 Prime: Flow: Twin Slash III, 8725 Prime: Fog Cleave III, 8729 Prime: Winter Squall IV, 8722 Prime: Flow: Twin Slash III, 8761 Dual Slash, 8714 Prime: Cloudveil, 8733 Prime: Summer Breeze IV, 8722 Prime: Flow: Twin Slash III, 8719 Prime: Flow: Rising Slash III, 8678 Absolute: Cloud Shield. 15.91 s, 1 177 053% damage, 73 989 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| 8656 Absolute: Fogbloom: in the combo, in none of our three | `mechanic` | it adds fog, which we do not count |
| 8738 Prime: Autumnal Blitz: in the combo, in none of our three | `our search` | it hits in our engine (cooldown 14 s, 37 564% a use), and our three combos leave it out: the search ranks others higher |
| 8631 Morning Fog: in the combo, in none of our three | `our search` | it hits in our engine (cooldown 10 s, 27 291% a use), and our three combos leave it out: the search ranks others higher |
| 8713 Prime: Cloud General: in the combo, in none of our three | `mechanic` | the warriors it calls are not counted |
| 8739 Prime: Spring Frost: in the combo, in none of our three | `our search` | it hits in our engine (cooldown 10 s, 32 695% a use), and our three combos leave it out: the search ranks others higher |
| 8725 Prime: Fog Cleave III: we repeat it, no player does | `our search` | cooldown 6 s, 17 871% a use: it is ready again within the combo, and the search takes it |
| 8678 Absolute: Cloud Shield: we repeat it, no player does | `our search` | cooldown 10 s, 15 204% a use: it is ready again within the combo, and the search takes it |
| 8722 Prime: Flow: Twin Slash III: we repeat it, no player does | `our search` | cooldown 3 s, 19 344% a use |
| 8719 Prime: Flow: Rising Slash III: we repeat it, no player does | `our search` | cooldown 4 s, 29 392% a use |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 8642 Absolute: Blade Waltz | 18 702 | 12 468 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 8714 Prime: Cloudveil | 39 696 | 19 848 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 8725 Prime: Fog Cleave III | 25 464 | 17 871 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 8611 Absolute: Taehak Way of Hwando | 9 520 | 1 904 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |

## Open questions

- Whether a weave raises the level by one each time.
- A second player with a full combo in text.
