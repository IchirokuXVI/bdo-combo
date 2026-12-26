# Archer Ascension: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Watcher

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 3915 (180 s) |
| most, and how long | 30 s |
| what it changes | 3941 Piercing Light goes at once with its full charge (11 304% x2 for 7972% x2), and 3932 Luthraghon's Call too (7438% x2, max 4 hits, for 6053% x2, max 3 hits); All AP +20 |
| used up or runs out | runs out |
| when it does not work | - |
| what the app does today | not counted; both skills count 0 in the app |
| source of each value | tooltip of 3915; buff 12772 |

### Breath of the Spirit

| field | value |
|---|---|
| kind | `choice` |
| built by, how much | 3447 Steady Breath or 3431 Exhale, then a direction key after 3427 |
| most, and how long | until changed, `unverified` |
| what it changes | which bonus the ra'ghon gives; no damage line of its own was found |
| used up or runs out | - |
| when it does not work | the two share a cooldown (5 s) |
| what the app does today | not known |
| source of each value | tooltips of 3427, 3431, 3447 |

## Combos

The class sheet of the community has no Archer. Both are from video descriptions.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Simple PvE Guide - Archer | BDO Lite | S110, [video](https://www.youtube.com/watch?v=QbrTG0RJ3_U), description | 2026-02-17 | not given | not given | sure: written by the player |
| **B** | BDO Archer PvE COMBO & ADDONS | Borsty | S111, [video](https://www.youtube.com/watch?v=swQ-ymXeHg0), description | 2025-10-04 | not given | not given | sure: written by the player |

**A**: 3915 Watcher, 3353 Absolute: Gaping Darkness, 3457 Absolute: Covering Fire, 3372 Absolute: Earth Shatter, 3947 Glissade, 3946 Full Bloom III, 3926 Uproot III, 3937 Radiant Explosion IV, 6762 Marked Bloom, 3919 Spear of Sylvia IV, 3932 Luthraghon's Call IV, 3922 Flow: Echoes of the Call, 3927 Flow: Light's Trail, 3948 Righteous Smite.
The player wrote the names. "RMB hold: 2x Flows & Righteous Smite (when available)".

**B**: 3947 Glissade, 3353 Absolute: Gaping Darkness, 3457 Absolute: Covering Fire, 3946 Full Bloom III, 3926 Uproot III, 3937 Radiant Explosion IV, 6762 Marked Bloom, 3919 Spear of Sylvia IV, 3932 Luthraghon's Call IV, 3922 Flow: Echoes of the Call, 3927 Flow: Light's Trail, 3946 Full Bloom III.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**Ours**, the best of the generator at 15 s, "Most damage", default Parameters: 3353 Absolute: Gaping Darkness, 3947 Glissade, 3926 Uproot III, 3937 Radiant Explosion IV, 3946 Full Bloom III, 3457 Absolute: Covering Fire, 3422 Absolute: Bolt of Radiance, 3372 Absolute: Earth Shatter, 6762 Marked Bloom, 3919 Spear of Sylvia IV, 3947 Glissade, 3937 Radiant Explosion IV, 3342 Absolute: Meteor Dive, 3926 Uproot III, 3946 Full Bloom III, 3353 Absolute: Gaping Darkness, 3372 Absolute: Earth Shatter, 6762 Marked Bloom, 3919 Spear of Sylvia IV, 3947 Glissade, 3457 Absolute: Covering Fire, 6129 Elvia: Resenting Arrow. 14.35 s, 1 369 495% damage, 95 430 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 3915 Watcher: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 3922 Flow: Echoes of the Call: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 3927 Flow: Light's Trail: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| A, 3948 Righteous Smite: cannot follow Luthraghon's Call IV (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| B, 3946 Full Bloom III: cannot follow Absolute: Covering Fire (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| B, 3946 Full Bloom III: cannot follow Luthraghon's Call IV (exit); put a wait before it | `not known` | ways into the skill in the action files; the player may press something in between |
| 3932 Luthraghon's Call IV: in both combos, in none of our three | `our data` | it counts 0 in the app: its attacks, behind a charge, were not read |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 3427 Breath of the Spirit | 4 000 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 6129 Elvia: Resenting Arrow | 17 976 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3914 Greatbow Training X | 6 718 | 2 033 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3932 Luthraghon's Call IV | 26 982 | 0 | `our data`: the attacks behind the charge were not read |
| 3941 Piercing Light III | 38 552 | 0 | `our data`: the attacks behind the charge were not read |
| 3938 Shadebound Beam | 5 822 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3338 Absolute: Spirit Arrow | 18 148 | 1 396 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3453 Absolute: Storm of Light | 7 756 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3926 Uproot III | 22 422 | 14 268 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3440 Absolute: Verdure Clout | 15 448 | 5 150 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3426 Absolute: Winged Strike | 11 052 | 5 526 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 3437 Absolute: Wrath of Nature | 15 952 | 10 634 | `charge`: the tooltip lists the damage before and after a full charge; one use has one of them |

## Open questions

- What each direction of Breath of the Spirit gives.
