# Figures of our data to put right

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
The figures of our data that are wrong, with the proof for each row. A row leaves the list when the data is put right.
"App" is the most that one use counts, by [`combo_compare.mjs`](../../scripts/research/combo_compare.mjs) `list`.
Compared with the tooltip, the action files of client 3561, the class sheets (S71) and Frame Atlas (S28, client 3444,
so an older patch).

**Correction.** The first version of this page, of the same day, listed 46 skills. It read a tooltip line such as
"7069% x1, max 15 hits" as one hit, and so called right figures wrong: 5432 Prime: Raging Thunder is
15 x 7069 + 2 x 3595 = 113 225%, as the app has it.

## Wrong, and why

| spec | skill | app | should be | cause and proof |
|---|---|---|---|---|
| Woosa Succession | 7612 Prime: Wingbeat | 10 848% | 32 542% with SPACE held | the extra attack, 2 x 10 847%, is in the files (`Throw_Fan_C_Flow_Power_End`); our data has no way into it |
| Corsair Awakening | 6695 Cap'n's Orders: Open Fire! | 19 394% | 45 256% with F held | the last attacks, 2 x 12 931%, are in the files (`Backstep_Up_Flow_Shoot`); our data has no way into them |
| Wukong | 9608 Tormenting Spike, empowered | 26 380% | 38 728% if all land | the 4 hits of 3087% of version 9638 are in no attack we found. The tooltip has them, the files do not say when |
| Witch Succession | 4950 Prime: Blizzard: Storm | 43 506% | up to 101 520% | the tooltip adds 18 hits of 3223%. The files show one line only, so which attacks they are is open |
| Sorceress Succession | 1500 Ultimate: Shadow Eruption (4604), with a shard | 10 036% | 21 076% with a shard | without a shard it is right: the files and the tooltip have 2 hits of 5018%. The version that spends a shard has 3 hits, and the sheet counts them x1.4. That a normal rotation always has a shard is a rule of [`class-mechanics.md`](../../specs/class-mechanics.md) (`proposed`) |
| Archer | 6763 Flow: Grand Bloom | 9 171% | open | the tooltip has a "max", which the app does not count, as it did not for Nova's 5910. But its attacks go in 7 directions, so how many reach one enemy is not known |

Put right on 2026-12-27, with the cause: [`fixed-damage.md`](game-files/fixed-damage.md), "Second round".

## Attacks that ask for one more key press

Found on 2026-12-27 in the action files by [`class_second_attacks.py`](../../scripts/research/class_second_attacks.py), for the 27 specs looked at a third time.
The skill has a second attack that comes with a held key or one more press, and the app counts the first one only (needs N18 and, for 5438, N21 of
[`class-mechanics.md`](../../specs/class-mechanics.md)). "Sheet": S71 counts it too, so players do use it.
Not proof for each row: some of these attacks are slow, and leaving after the first may be the better play.

| spec | skill | app | with it | how it comes | sheet |
|---|---|---|---|---|---|
| Berserker Succession | 5438 Prime: Tackling Rock | 12 580% | 25 160% | W + F again from frame 21: a second use with its **normal** damage; only a third one is a use on cooldown | yes, "2 use", 31 frames |
| Berserker Succession | 5435 Prime: Fearsome Tyrant | 42 124% | 60 178% | goes on by itself | not looked up |
| Corsair Awakening | 6695 Cap'n's Orders: Open Fire! | 19 394% | 45 256% | F held | yes |
| Drakania Awakening | 7013 Sundering Roar (Hexeblood) | 14 664% | 29 328% | F from frame 30, in Hexeblood only | yes, 7332% x4 |
| Drakania Awakening | 7035 Crackling Flame (Dragonblood) | 8 574% | 17 148% | F held | yes, 4287% x4 |
| Maehwa Succession | 4677 Prime: Carver | 11 230% | 16 848% | Shift + LMB from frame 18 | the Red one, yes |
| Maehwa Succession | 4177 Prime: Dragon Bite | 3 686% | 11 668% | LMB | no |
| Musa Succession | 4748 Prime: Dragon Bite | 6 106% | 12 090% | held | no: players leave it out |
| Mystic Succession | 5387 Prime: Sweeping Kick | 7 320% | 14 640% | S + F again from frame 21 | not looked up |
| Nova Awakening | 5901 Royal Fencing: Remise | 12 254% | 24 508% | LMB from frame 16 | yes, 6127% x5 |
| Nova Succession | 5950 Prime: Bitter Reign | 12 386% | 21 375% | LMB from frame 53 | not looked up |
| Sage Awakening | 6323 Upsurge | 31 167% | 51 945% | LMB | not looked up |
| Sorceress Succession | 4593 Prime: Bloody Calamity | 39 072% | 48 840% | goes on by itself | not looked up |
| Sorceress Succession | 4582 Prime: Black Wave | 10 416% | 19 344% | F | not looked up |
| Striker Awakening | 2576 Spiral Cannon | 10 146% | 15 946% | goes on by itself | no sheet |
| Striker, both | 4042 Wolf's Explosive Fangs | 14 284% | 31 140% | goes on by itself | 4214% x4 in Succession |
| Striker Succession | 5352 Prime: Fist Fury | 4 620% | 13 860% | S + RMB from frame 17 | not looked up |
| Tamer Awakening | 1926 Legendary Beast Dance | 17 944% | 52 042% | goes on by itself | no sheet |
| Tamer Awakening | 2555 Legendary Beast Dance: Echo | 16 152% | 32 302% | goes on by itself; the second half is for Heuklang in his dragon form, `unverified` | no sheet |
| Woosa Succession | 7612 Prime: Wingbeat | 10 848% | 32 542% | SPACE | yes, both attacks |
| Woosa Succession | 7620 Prime: Flutter Kick | 8 250% | 16 500% | RMB from frame 18 | not looked up |
| Wukong | 9618 Unleashed: Tusita's Gourd | 18 340% | 29 344% | only with a skill learned (9660) | the short one, 11 004% |

## Right, though they differ from the tooltip's sum

| why | skills |
|---|---|
| two ways of using it that exclude each other, tapped, held or charged; the app counts the one it plays (need N18 of [`class-mechanics.md`](../../specs/class-mechanics.md)) | 5164 Searing Fang (held: 30 382%), 9158 Death's Wake (held: 74 295%), 5308 Prime: Lightning (held: 16 092%), 9829 Purga: Bursting Rancor (charged: 45 012%), 4226 Prime: Divine Power |
| a mechanic of the class decides which line counts | 6917, 6981 (ions); 5404, 5406, 5408 (Martial Spirit, Mystic Succession); 2802, 2790 (the same, Awakening); 1796 (shard) |
| the tooltip writes one line for several attacks, "Attacks 1 and 2" | 4220 Prime: Sword of Judgment: 2 x 4219 + 2 x 9715 = 27 868% |
| two attacks in the files where the tooltip and the sheet have one | 7048 Legacy, only when it is entered from the two-spear stance (frames 9 and 14 of `LeftRightSpear`); 5119% otherwise |
| "max N hits" | 5432, 5904, 5208, 7630, 7608, 7696, 7712, 9150, 7967, 4999, 6309, 6333, 1755, 1768, 1810, 2869, 2394, 7340, 7365, 7388 |

## Not explained yet, found by the same scan

Their attacks do not fit their tooltip (`hits_check`: "NOT EXPLAINED"): 2901 Rock Smash (0%), 8647 Winter Squall, 3055 Triple
Flying Kick, 2843 Counter, 2851 Ground Roar. All are Absolute skills with little damage. For Deadeye's 8964, 8922, 8941 and
9052 see the class page: their lines are for two kinds of ammo.

## No time in our data, though a player's combo uses it

Looked up in the action files and Frame Atlas on 2026-12-27. 6329 (Sage) and 9708 (Seraph) were on this list and are right now.

| why | skills |
|---|---|
| the skill does no damage at all: right as it is | 2672 Crouching Wolf (Mystic), 2481 Crouching Wolf (Striker), 3859 (Shai), 1209 (Sorceress) |
| only its name is in the Succession; the game plays it under another number, which has a time. The combo should use that one | 2274 as 3084 (Dark Knight), 6978 as 6826 (Drakania), 5932 as 5830 (Nova), 5368 as 2490 (Striker), 4604 as 1500 and 4840 as 94, 4603 as 2883 (Sorceress) |

## Combos that the app allows and one player cannot do

| spec | what |
|---|---|
| Seraph | our best combo mixes the skills of its forms |
| Nova Awakening | it mixes plain and Accel versions |
| Wukong | it mixes rank III and final versions |
| Witch Succession | the combos of the page use 4963, the number of the Wizard; the Witch's is 4964 |
