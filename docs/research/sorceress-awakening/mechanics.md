# Sorceress Awakening: mechanics and combos

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Tooltips: S04 and the installed client, by [`game_files_tables.py`](../../../scripts/research/game_files_tables.py).
Numbers of ours are `computed` by [`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) with the app's code.
How to read this page: [class-mechanics.md](../class-mechanics.md). The combos are for comparing, not for the app.

## Mechanics

### Fragments and Shards of Darkness

| field | value |
|---|---|
| kind | `state` |
| built by, how much | nearly every hit makes Fragments (each tooltip says how many); 1358 Spirit Absorption II adds 3 a hit; 1792 Grim Reaper gives 30 |
| most, and how long | 4 shards; the ways in ask for 10 of the counter, which looks like one shard: `unverified` |
| what it changes | 1796 Grim Reaper's Judgment gets an extra charge (10 607% x3 more), 1804 Violation one more spin, 1806 Flow: Requiem and 2883 Beak Kick are stronger. 1356 Shard Explosion does 2805, 6270, 10 395 or 15 180% for 1 to 4 shards. Shards used up by an absorption give All AP +10, +20, +30 for 20 s |
| used up or runs out | used up, one at a time, by the skill |
| when it does not work | no shard: the plain skill comes |
| what the app does today | shards are not known: plain versions only; 1796 and 1356 count 0 |
| source of each value | tooltips of 5705, 1046, 1356, 1796, 1804; `sub resource(4,10,0)` in the ways in; buffs 28711 to 28713 |

### Grim Reaper

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 1792 (180 s) |
| most, and how long | 30 s |
| what it changes | All AP +45; Scythe Training takes in shards; 1796 gets its extra charge without a shard |
| used up or runs out | runs out |
| when it does not work | on cooldown |
| what the app does today | not counted |
| source of each value | tooltip of 1792; buff 1092 in group 503 |

### Blades of Darkness

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 1800 calls 3 blades |
| most, and how long | 3, for 6 s (180 frames in the files) |
| what it changes | the blades hit 4 times on one enemy, 928% each. 1801 Flow: Cry of Darkness makes each explode: 6 hits of 1398% in all |
| used up or runs out | used by 1801: straight after 1800, before any of the 4 hits |
| when it does not work | no blade left |
| what the app does today | this, since 2026-12-28 |
| source of each value | the owner's test, 2026-12-28 ([`fixed-damage.md`](../game-files/fixed-damage.md), "The blades of Sorceress, measured"); files |

### Nightmare and Requiem

| field | value |
|---|---|
| kind | `state` |
| built by, how much | 1805 (20 s) and 1806 (60 s) |
| most, and how long | 5 s each |
| what it changes | opens the skills used from inside it; which gain damage is `unverified` |
| used up or runs out | runs out |
| when it does not work | - |
| what the app does today | both count 0 |
| source of each value | buffs 7698 (group 504) and 8745 (group 528) |

### Sinister Omen called sooner

| field | value |
|---|---|
| kind | `cooldown` |
| built by, how much | Dream of Doom, Bloody Calamity or Cartian's Nightmare while 347 Sinister Omen waits |
| most, and how long | once a use |
| what it changes | 347 goes off sooner |
| used up or runs out | at once |
| when it does not work | 347 not placed |
| what the app does today | not counted: 347 goes off at its own time |
| source of each value | tooltip of 347 |

## Combos

The class sheet (S71) has no combo. Both are from video descriptions; both are older than a year.

| | combo | player | source | date, patch | length | damage | order |
|---|---|---|---|---|---|---|---|
| **A** | BDO Sorc Awakening PvE COMBO & ADDONS | Borsty | S122, [video](https://www.youtube.com/watch?v=w4EonP4WfIQ), description | 2025-09-19 | not given | not given | sure: written by the player |
| **B** | BDO - Awakening Sorceress Low APM Combo for dsr big mobs - 날먹 뒤돌컷 | Math Dragon | S123, [video](https://www.youtube.com/watch?v=mLxTUF6DayI), description | 2025-05-03 | not given | not given | sure: written by the player |

**A**: 1791 Wings of the Crow, 1788 Dead Hunt IV, 1789 Soul Harvest, 1804 Violation III, 1782 Turn-back Slash III, 1796 Grim Reaper's Judgment IV, 6452 Flow: Soul Reaper, 1412 Swirling Darkness III, 1800 Blade of Darkness, 2735 Shadow Ignition, 2813 Engulfing Shadow, 4035 Shadow Hellfire.
The player wrote the names. It says to press Space on Grim Reaper's Judgment: the extra charge that uses a Shard of Darkness.

**B**: 1791 Wings of the Crow, 1790 Shadow Leap, 1782 Turn-back Slash III, 1789 Soul Harvest, 1784 Flow: Vile Plan, 1804 Violation III, 6452 Flow: Soul Reaper, 1800 Blade of Darkness, 1412 Swirling Darkness III, 1796 Grim Reaper's Judgment IV, 2813 Engulfing Shadow, 4035 Shadow Hellfire, 2735 Shadow Ignition.
The player wrote keys; the numbers are ours, from the keys of `game-skills.json`. "Space for extra charge" on Grim Reaper's Judgment.

**Ours**, the best of the generator at 10 s, "Most damage", default Parameters: 1791 Wings of the Crow, 1412 Swirling Darkness III, 1800 Blade of Darkness, 1789 Soul Harvest, 1784 Flow: Vile Plan, 6452 Flow: Soul Reaper, 1804 Violation III, 1801 Flow: Cry of Darkness, 1783 Cartian's Protection, 1782 Turn-back Slash III, 2736 Crow Nightmare, 2813 Engulfing Shadow, 4035 Shadow Hellfire, 1789 Soul Harvest, 1784 Flow: Vile Plan, 347 Sinister Omen, 1791 Wings of the Crow, 1412 Swirling Darkness III, 1800 Blade of Darkness, 2885 Absolute: Midnight Stinger. 9.95 s, 788 892% damage, 79 317 %/s (made again on 2026-12-28, with the blades as the owner measured them).

## Differences

| what | reason | what was checked |
|---|---|---|
| A, 6452 Flow: Soul Reaper: cannot follow Grim Reaper's Judgment IV (exit); put a wait before it | `our data` | its keys name Grim Reaper's Judgment as a skill it follows; our way in is missing |
| B, 1790 Shadow Leap: left out, no time in our data | `our data` | it has no time in `game-skills.json`: no attack or no start of its own was read, so no step can use it |
| B, 2813 Engulfing Shadow: cannot follow Grim Reaper's Judgment IV (exit); put a wait before it | `our data` | 1796 has no end in our data |
| 2885 Absolute: Midnight Stinger: we repeat it, no player does | `our search` | cooldown 2 s, 1522% a use: it fills time |

Skills whose largest use in the app is below the sum of their tooltip:

| skill | tooltip, % | app at most, % | why |
|---|---|---|---|
| 2875 Absolute: Abyssal Flame | 3 368 | 2 526 | `charge`: the tooltip lists the damage before and after a full charge; one use has one of them |
| 2886 Absolute: Bloody Calamity | 15 356 | 8 376 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 2878 Absolute: Dark Split | 11 682 | 9 086 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 1796 Grim Reaper's Judgment IV | 49 861 | 18 040 | `mechanic`: the attack is behind a charge and shards; none was read |
| 1779 Scythe Training V | 8 783 | 947 | `variant`: basic attacks |
| 1356 Shard Explosion | 34 650 | 0 | `mechanic`: it needs shards |

## Second look, 2026-12-27

For [plan 28](../../../plans/28-class-mechanics-solutions.md). "Files": the game's files, client 3561, by [`class_mechanics_facts.py`](../../../scripts/research/class_mechanics_facts.py) and one-off reads of the action file. "Player": what a player says, not tested by us.

| what | how sure | source |
|---|---|---|
| 1796 has two lines: the plain attack, and the extra charge that comes with a shard or during Grim Reaper | files | the pieces with `_AttackF` |
| 1801 asks for the blades (helper 60126) that 1800 calls; 1806 asks for a shard; 1804 gets one more spin with one | files | ways in |
| Players charge Grim Reaper's Judgment, so the charge is wanted at each use | player | S201, 2026-04-28 |
| The weapon is changed twice in a pass: Absolute: Darkness goes back to the talisman, and a dodge out of the first scythe skill saves its end | player | S201, 2026-04-28 |
| Stinger or Wings of the Crow comes once a pass for its critical hit buff | player | S201, 2026-04-28 |

**C**, Zakkary, S201, 2026-04-28, by name (numbers `unverified` where none is given): Stinger, Shadow Eruption, change to the scythe, Turn-back Slash cut by a dodge, 1800 Blade of Darkness cut short, Soul Harvest, a skill the transcript does not make out, 1804 Violation, 6452 Flow: Soul Reaper, 1 or 2 hits of 1788 Dead Hunt, a block to cut it, Absolute: Darkness, change to the scythe, Turn-back Slash, 1796 Grim Reaper's Judgment, Swirling Darkness, 1791 Wings of the Crow, 1804 Violation; if enemies are left: 2813 Engulfing Shadow, 2735 Shadow Ignition, 2886 Bloody Calamity and Imminent Doom, each cut by a dodge.

**D**, Borsty, S122, 2025-09-19, by name: 1791 Wings of the Crow, 1788 Dead Hunt, Soul Harvest, 1804 Violation, Turn-back Slash, 1796 Grim Reaper, 6452 Flow: Soul Reaper, Swirling Darkness, 1800 Blade of Darkness, 2735 Shadow Ignition, 2813 Engulfing Shadow, 4035 Shadow Hellfire.

The combos of this page scored again with the app of 2026-12-27: A 9.17 s, 63 179 %/s; B 8.85 s, 64 155 %/s (1 break); Ours, made again on 2026-12-28, 9.95 s, 79 317 %/s. Figures elsewhere on this page that name no date are of 2026-12-26.

Missing: how much 1806 gains from a shard. In our data 1796 counts 18 040% of 49 861% and that is the plain charge; 1810 and 2869 are right.

## Third look, 2026-12-27

The class sheets with their formulas and notes (S71), the official patch notes (S231), BDO Class Hub (S232) and guides. "Sheet" and "player" are claims of
players, not tested by us.

| what | how sure | source |
|---|---|---|
| 1796 Grim Reaper's Judgment 10 607% x3 for the extra charge; with it all 49 861% | sheet; official | S71, by Doll; S231 |
| 1810 Cartian's Nightmare 5074% x7 for each time it is held on, up to 3 | sheet | S71. 106 554% in the app is all three |
| The ghosts of 1800 Blade of Darkness, 1419% x12 three times, hit so rarely that the sheet counts a tenth | sheet | S71 |
| 1804 Violation 3644% x8 + 4555% x2: 38 262%, against 23 686% in the app | sheet | S71; the shard adds a spin |
| 1356 Shard Explosion 2805, 6270, 10 395 or 15 180% for 1 to 4 shards | official | S231, 2025-03-20 |
| Nothing on what 1806 Flow: Requiem gains from its shard | nothing found | S71, S231, S232, S253 |

**In the app**: a combo can be made; 1796 lacks 31 821% each time and 1804 about 14 500%. The table of every spec is in [class-mechanics-app.md](../class-mechanics-app.md).

Still missing: the shard attack of 1806. In no combo read.

**Buffs, 2026-12-29** (`computed`): the magic damage reduction of 1804 (-20) and 2887 (-15) counts ([decision 0086](../../../specs/decisions/0086-magic-damage-reduction.md)). Combo A does 61 263 %/s, against 58 071 before, B 62 130, against 59 079, C 28 740, against 27 132, and D 50 545, against 47 959. Best of the generator at 10 s: 80 225 %/s, against 75 684 before. [How it was found](../game-files/uncounted-buffs.md).

## Open questions

- That 10 of the counter are one shard.
- Both combos are from before the changes of 2026; no newer one was found in text.

For the game (a test by the owner):

- Sorceress: how many Fragments make one Shard (watch the counter while using one skill)?
