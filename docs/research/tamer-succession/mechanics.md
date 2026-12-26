# Tamer Succession: mechanics and combos

Checked: 2026-12-26. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Heuklang

| field | value |
|---|---|
| kind | `state` |
| built by, how much | Summon Heuklang |
| most, and how long | 60 min |
| what it changes | attacks with some skills: 933% for each hit, at the highest level; 5 hits with Prime: Trample, 3 with Bolt Wave, 7 with Roaring, 3 and a last of x2 with Allround Spinner |
| used up or runs out | ends by himself |
| when it does not work | she is in water, or he is far |
| what the app does today | not counted: 7 hits of 4076% are all that Prime: Allround Spinner has in the app |
| source of each value | tooltips of 4486, 4490, 4500 and 4779; the 933% is from 1347 |

## Combos

Both are from videos, by two players. The class sheet (S71) has a third combo in a note (B10), without a total that names its rows.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Succession Tamer PVE COMBO & ADDONS/Buff DEMO | LeSigh | S126, [video](https://www.youtube.com/watch?v=O8mdoL6F-04), description | 2026-08-26 | not given | not given | sure: written by the player |
| **B** | BDO Tamer Succ PvE COMBO & ADDONS | Borsty | S127, [video](https://www.youtube.com/watch?v=e0S-tba7cuk), description | 2025-10-07 | not given | not given | sure: written by the player |

**A**: 4500 Prime: Trample III, 4486 Prime: Bolt Wave IV, 4507 Prime: Lightning of Earth, 4494 Prime: Upward Claw IV, 4503 Prime: Surging Tide III, 1306 Dark Gaoler, 4504 Prime: Throat-Burn, 4506 Prime: Fearful Trembling, 4490 Prime: Roaring IV, 4486 Prime: Bolt Wave IV, 4779 Prime: Allround Spinner.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**B**: 4486 Prime: Bolt Wave IV, 4507 Prime: Lightning of Earth, 4494 Prime: Upward Claw IV, 2921 Absolute: Flash, 1306 Dark Gaoler, 4503 Prime: Surging Tide III, 4504 Prime: Throat-Burn, 4506 Prime: Fearful Trembling, 4490 Prime: Roaring IV, 4486 Prime: Bolt Wave IV, 4779 Prime: Allround Spinner.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`.

**Ours**, the best of the generator at 9 s, "Most damage", default Parameters: 2922 Absolute: Flash Pole Thrust, 4486 Prime: Bolt Wave IV, 4500 Prime: Trample III, 4486 Prime: Bolt Wave IV, 2921 Absolute: Flash, 1306 Dark Gaoler, 4486 Prime: Bolt Wave IV, 4494 Prime: Upward Claw IV, 4490 Prime: Roaring IV, 4486 Prime: Bolt Wave IV, 4505 Prime: Jolt Wave, 2829 Jolt Stab, 4040 Breath Spike, 2923 Absolute: Flash Stance Shift, 4486 Prime: Bolt Wave IV, 4503 Prime: Surging Tide III, 4486 Prime: Bolt Wave IV, 4507 Prime: Lightning of Earth, 4486 Prime: Bolt Wave IV, 4504 Prime: Throat-Burn, 4486 Prime: Bolt Wave IV, 2921 Absolute: Flash, 4486 Prime: Bolt Wave IV, 4494 Prime: Upward Claw IV. 8.72 s, 814 163% damage, 93 392 %/s.

## Differences

| what | reason | what was checked |
|---|---|---|
| 4779 Prime: Allround Spinner: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 9 s, 28 532% a use), and our three combos leave it out: the search ranks others higher |
| 4506 Prime: Fearful Trembling: in both combos, in none of our three | `our search` | it hits in our engine (cooldown 10 s, 21 816% a use), and our three combos leave it out: the search ranks others higher |
| 2923 Absolute: Flash Stance Shift: we repeat it, no player does | `our search` | cooldown 0 s, 7 022% a use: it is ready again within the combo, and the search takes it |
| 2922 Absolute: Flash Pole Thrust: we repeat it, no player does | `our search` | cooldown 0 s, 6 768% a use: it is ready again within the combo, and the search takes it |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 6123 Elvia: Dizzying Frenzy | 11 845 | 8 817 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 2917 Absolute: Flurry of Kicks | 2 391 | 797 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 4505 Prime: Jolt Wave | 14 540 | 7 270 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2914 Absolute: Leaf Slash | 11 312 | 1 616 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2920 Absolute: Soaring Kick | 2 692 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 2934 Absolute: Stretch Kick | 4 077 | 1 383 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 4494 Prime: Upward Claw IV | 19 520 | 13 420 | `not known`: the tooltip adds up lines that may not come in one use; not looked at further |

## Open questions

- What 933% of his is worth against her own figures: he may use another attack value.
