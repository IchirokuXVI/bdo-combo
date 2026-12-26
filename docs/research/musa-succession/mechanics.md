# Musa Succession: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Prime: Serene Mind

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | hits of 17 skills used off cooldown (Prime: Divider, Dragon Bite, Blind Slash, Backstep Slash, Retaliation, Carver, Flame Rush, Cyclone Slash, their Absolutes and Mountain Divide); also a few skills by use |
| most, and how long | 7 s |
| what it changes | 1465 Rising Storm: Blaze, 4755 Prime: Gale, 4767 Prime: Crust Crusher and 4758 Prime: Blooming can be used while on cooldown |
| used up or runs out | runs out, `unverified` whether one use ends it |
| when it does not work | the giving skill is itself on cooldown; the damage of the skill used this way is reduced (by how much: `unverified`) |
| what the app does today | not counted: those skills wait their full cooldown |
| source of each value | tooltips of 4740, 4755, 4758, 4767; buff 18627 in group 682 |

## Combos

One player only. Searched: "musa succession pve combo 2026", GottzBDO, Qube Corner, KIMO and Tholwaldor (2022): keys in the picture only, no text. The class sheet has no Succession.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Musa Succ PvE COMBO & ADDONS | Borsty | S105, [video](https://www.youtube.com/watch?v=iaboyBteL0o), description | 2025-09-17 | not given | not given | sure: written by the player |

**A**: 3165 Absolute: Blind Thrust, 4755 Prime: Gale III, 4758 Prime: Blooming, 4744 Prime: Divider IV, 4758 Prime: Blooming, 424 Mountain Divide, 4759 Prime: Blind Slash, 4752 Prime: Rising Storm IV, 4756 Prime: Carver, 4758 Prime: Blooming, 4748 Prime: Dragon Bite IV, 4758 Prime: Blooming, 4765 Prime: Backstep Slash III, 4752 Prime: Rising Storm IV.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. Which skill SPACE and Shift+F are is `unverified` (3165 and 424 taken).

**Ours**, the best of the generator at 16 s, "Most damage", default Parameters: 4744 Prime: Divider IV, 4752 Prime: Rising Storm IV, 4756 Prime: Carver, 4758 Prime: Blooming, 4755 Prime: Gale III, 4762 Prime: Cyclone Slash III, 3165 Absolute: Blind Thrust, 3153 Absolute: Slice, 4748 Prime: Dragon Bite IV, 4759 Prime: Blind Slash, 6122 Elvia: Immovable Path, 2817 Pouncing Dragon, 4028 Gale Slash, 4744 Prime: Divider IV, 4757 Prime: Retaliation, 424 Mountain Divide, 4029 Storm Slash, 2818 Quick Shot, 4756 Prime: Carver, 4752 Prime: Rising Storm IV, 4748 Prime: Dragon Bite IV, 3165 Absolute: Blind Thrust, 3166 Absolute: Nemesis Slash, 4759 Prime: Blind Slash, 4744 Prime: Divider IV, 4767 Prime: Crust Crusher, 4755 Prime: Gale III, 4762 Prime: Cyclone Slash III, 4758 Prime: Blooming, 4765 Prime: Backstep Slash III, 1454 Arrow Grapple III, 3153 Absolute: Slice, 2817 Pouncing Dragon, 4744 Prime: Divider IV, 4748 Prime: Dragon Bite IV, 4756 Prime: Carver, 3165 Absolute: Blind Thrust, 4752 Prime: Rising Storm IV. 15.72 s, 1 388 489% damage, 88 313 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 4758 Prime: Blooming: on cooldown, ready in 7.26 s; put a wait before it | `mechanic` | the player uses it again on cooldown through Prime: Serene Mind |
| 3153 Absolute: Slice: we repeat it, no player does | `our search` | cooldown 0 s, 2 385% a use: it is ready again within the combo, and the search takes it |
| 4029 Storm Slash: we repeat it, no player does | `our search` | cooldown 10 s, 15 284% a use: it is ready again within the combo, and the search takes it |
| 2817 Pouncing Dragon: we repeat it, no player does | `our search` | cooldown 8 s, 15 544% a use: it is ready again within the combo, and the search takes it |
| 4762 Prime: Cyclone Slash III: we repeat it, no player does | `our search` | cooldown 9 s, 12 784% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 4756 Prime: Carver | 12 120 | 6 060 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |
| 3230 Absolute: Charged Stub Arrow | 4 710 | 0 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 4748 Prime: Dragon Bite IV | 12 090 | 6 106 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3164 Absolute: Dragon Claw | 10 452 | 3 852 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 4768 Prime: Flame Rush | 2 004 | 0 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3168 Absolute: Lunar Slash | 7 512 | 3 756 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 4757 Prime: Retaliation | 15 772 | 7 886 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3153 Absolute: Slice | 10 335 | 2 385 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 1451 Ultimate: Nemesis Slash | 13 104 | 0 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |

## Open questions

- The damage lost when a skill is used on cooldown with Serene Mind: the tooltip says "reduced" and no amount.
- No second player was found.

For the game (a test by the owner):

- Musa Succession: with Serene Mind on, how much less does Prime: Blooming do on cooldown than off it?
- Musa Succession: can two skills be used on cooldown in one Serene Mind, or does the first end it?
