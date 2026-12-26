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
| used up or runs out | one skill used under the buff ends it (tooltip of 4740), so one use on cooldown for each Serene Mind; or runs out after 7 s |
| when it does not work | the giving skill is itself on cooldown; with the Tiger Blade drawn; the damage of the skill used this way is reduced. The files have a version of its own for the use on cooldown, with the same number of hits and its own damage lines, but not the figures. Measured by the owner on a scarecrow (2026-12-26): **42%** of the normal damage for 4758 Prime: Blooming (10 276% for 24 466%, `computed`) and **60%** for 1465 Rising Storm: Blaze (13 368% for 22 280%, `computed`) and for 4755 Prime: Gale (10 639% for 17 732%, `computed`) |
| what the app does today | not counted: those skills wait their full cooldown |
| source of each value | tooltips of 4740, 4755, 4758, 4767; buff 18627 in group 682 |

How the 42% was measured: Prime: Blooming, Dragon Bite, then Blooming again on cooldown, within 4 s. Damage of one critical hit in the game's combat analyzer:

| hit | off cooldown | on cooldown | ratio |
|---|---|---|---|
| attack, 2423% | 346.0 | 145.3 | 0.420 |
| extra attack, 6540% | 933.9 | 392.2 | 0.420 |

An earlier try with Carver and Cyclone Slash in between gave the same damage for every hit.

Rising Storm and Blaze, the same way: 4752 Prime: Rising Storm, 1465 Blaze, Dragon Bite, Dragon Claw, then both again on cooldown.

| skill | hits | critical hit off cooldown | on cooldown | ratio |
|---|---|---|---|---|
| 4752 Prime: Rising Storm IV, 5570% | 3 | 795.3 | 270.4 | 0.340 |
| 1465 Rising Storm: Blaze, 5570% | 4 | 795.3 | 477.2 | 0.600 |
| 4755 Prime: Gale III, 8866% (with Dragon Bite between; tried twice) | 2 | 1239.4 | 743.7 | 0.600 |
| 4762 Prime: Cyclone Slash III, 3196% (Gale, Cyclone Slash, Blooming, then the last two again) | 4 | 446.8 | 261.4 | 0.585 |
| 4756 Prime: Carver, 3030% | 2 | 423.5 | 169.4 | 0.400 |
| 4744 Prime: Divider IV, 2905%, without the extra attack | 4 | 406.1 | 182.7 | 0.450 |

Cyclone Slash does 7 479% on cooldown for 12 784% (`computed`), and needs no Serene Mind. In that test its first use, off cooldown, gave the Serene Mind that let Blooming come out again on cooldown, with no Dragon Bite; Blooming did 42% there too. Critical hits were 2.33 times a normal hit in that test and 2.38 in the first ones, so shares are only taken inside one test.

Carver does 2 424% on cooldown for 6 060% (`computed`), and needs no Serene Mind. Its first use also did 2 hits of Prime: Cyclone Slash (446.8 each): the passive 1278 Carver: Typhoon, 2 hits of 3196%, so 12 452% in all. The action files start that version of Carver (`BT_skill_Up_DashAttack1_Att_Flow`) whenever 1278 is ready, with no key of its own, so the player cannot leave it out. 1278 has its own cooldown of 8 s against 6 s for Carver: a Carver used 6 to 8 s after the last one comes without the 2 hits, as the second use of the test did. The app counts 6 060% for every Carver and does not offer 1278 as a step (since #119); counting Typhoon when it is ready waits for the engine of [decision 0065](../../../specs/decisions/0065-class-mechanics-in-a-combo.md).

Prime: Divider without its extra attack is 4 hits of 2905%, 11 620% (5 229% on cooldown, `computed`): the owner's test shows four equal hits, 406.1 for a critical one and 174.2 for a normal one. The extra attack, 7547% x2, needs one more press. The app counts 11 620% too since #119, 20 904% before. Frame Atlas (S28) has 11 620% too.

Rising Storm can be used on cooldown without Serene Mind; its 34% is the plain "Damage reduced during cooldown" of its tooltip. The analyzer shows Blaze under the name of Rising Storm. Blaze does 4 hits, though its tooltip says "x3": 4 in the action files too (`BT_skill_Up_TornadoSwing_Tornado`), where each of the two skills has a damage line of its own on cooldown.

Is the use on cooldown worth its time? `computed` from our best combo below (88 313 %/s), with its times and damage:

| skill on cooldown | damage | time | %/s | worth it |
|---|---|---|---|---|
| 4758 Prime: Blooming | 31 065% | 0.24 to 0.29 s | 107 000 to 129 000 | yes: above the average of the combo |
| 4762 Prime: Cyclone Slash | 22 609% | 0.24 s | 94 000 | just: a little above the average |
| 4762 Cyclone Slash, then 4758 Blooming, both on cooldown | 53 674% | 0.53 s | 101 000 | yes |
| 4744 Prime: Divider, 4 hits | about 15 800% | 0.49 s | 32 000 | no |
| 4756 Prime: Carver | 7 328% | 0.15 s | 49 000 | no |
| 4755 Prime: Gale | 32 164% | 0.43 s | 75 000 | below the average, but better than the weakest skills of the combo |
| 4752 Prime: Rising Storm | at most 17 176% | 0.41 s | at most 42 000 | no |
| 1465 Rising Storm: Blaze | about 40 000% | about 1.0 to 1.3 s, `unverified` | about 30 000 to 42 000 | no |

The combo below was made before #118 and #119. With both, the best one of the generator at 16 s does 79 871 %/s; no answer in the table changes with it.

So the time of the skill decides, not only the share that is lost. Blooming is worth it only when it is cut that early: followed by nothing that cuts it, it takes 1.25 s. The player of combo A uses Blooming four times.

A use on cooldown does not start the cooldown again (the owner, 2026-12-26): the next full use comes when it would have come without it.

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
| 3230 Absolute: Charged Stub Arrow | 4 710 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 4748 Prime: Dragon Bite IV | 12 090 | 6 106 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 3164 Absolute: Dragon Claw | 10 452 | 3 852 | `not known`: lines of the tooltip that no attack we read does, or that come in another way of using it |
| 4768 Prime: Flame Rush | 2 004 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |
| 3168 Absolute: Lunar Slash | 7 512 | 3 756 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 4757 Prime: Retaliation | 15 772 | 7 886 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 3153 Absolute: Slice | 10 335 | 2 385 | `variant`: the tooltip lists the damage of different ways to use it; one use has one of them |
| 1451 Ultimate: Nemesis Slash | 13 104 | 0 | `our data`: no attack of it is counted: none was read, or none lands without something before it |

## Open questions

- How much Prime: Crust Crusher does on cooldown with Serene Mind. Not worth a test: even its full damage is below the average of our combo.
- How much the extra attack of Prime: Divider (7547%) does on cooldown: only its first 4 hits were measured. It has a damage line of its own.
- No second player was found.
