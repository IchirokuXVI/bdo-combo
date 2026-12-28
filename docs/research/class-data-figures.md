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
| Witch Succession | 4950 Prime: Blizzard: Storm | 43 506% | up to 101 520% | the tooltip adds 18 hits of 3223%. The files show one line only, so which attacks they are is open |
| Archer | 6763 Flow: Grand Bloom | 9 171% | open | the tooltip has a "max", which the app does not count, as it did not for Nova's 5910. But its attacks go in 7 directions, so how many reach one enemy is not known |

Put right on 2026-12-27, with the cause: [`fixed-damage.md`](game-files/fixed-damage.md), "Second round".

## Attacks that ask for one more key press

A skill can have a further attack that comes with a held key or one more press ([`class_second_attacks.py`](../../scripts/research/class_second_attacks.py)
lists them). Since 2026-12-28 the app has both ways of such a skill, each with its own times and ways out, and a combo asks for one by its number of
hits ([`dps-method.md`](../../specs/dps-method.md), "Both ways of a skill"). "Before" is what the app counted until then. The times are those
to the quickest way out at +20% attack speed, in frames of 1/60 s (`computed`).

| spec | skill | before | with the further attack |
|---|---|---|---|
| Berserker Succession | 5438 Prime: Tackling Rock | 12 580% | twice in a row, 25 160%: a second use with its normal damage |
| Berserker Succession | 5435 Prime: Fearsome Tyrant | 42 124% in 29 | 60 178% in 144 |
| Corsair Awakening | 6695 Cap'n's Orders: Open Fire! | 19 394% in 70 | 45 256% in 117 |
| Drakania Awakening | 7013 Sundering Roar (Hexeblood) | 14 664% in 37 | 29 328% in 70 |
| Drakania Awakening | 7035 Crackling Flame (Dragonblood) | 8 574% in 24 | 17 148% in 60 |
| Maehwa Succession | 4677 Prime: Carver | 11 230% in 35 | 16 848% in 43 |
| Mystic Succession | 5387 Prime: Sweeping Kick | 7 320% in 30 | 14 640% in 65 |
| Nova Awakening | 5901 Royal Fencing: Remise | 12 254% in 29 | 30 635% in 86 |
| Sorceress Succession | 4582 Prime: Black Wave | 10 416% in 20 | 40 176% in 108, and 20 832% in 61 |
| Striker Awakening | 2576 Spiral Cannon | 10 146% in 33 | 15 946% in 62 |
| Striker Succession | 5352 Prime: Fist Fury | 4 620% in 13 | 13 860% in 39, 23 100% in 85 |
| Woosa Succession | 7612 Prime: Wingbeat | 10 848% in 58 | 32 542% in 101 |
| Woosa Succession | 7620 Prime: Flutter Kick | 8 250% in 17 | 16 500% in 58 |

Also with both ways now: 5164 Searing Fang (30 382% held), 9158 Death's Wake (74 295%), 5308 Prime: Lightning (16 092%), 4226 Prime: Divine Power (38 880%).

Not in the app:

| spec | skill | app | tooltip | why |
|---|---|---|---|---|
| Maehwa Succession | 4177 Prime: Dragon Bite | 3 686% | 11 668% | the files have a way from its second attack, but none we read leads there from the way a player starts it. No sheet counts it |
| Musa Succession | 4748 Prime: Dragon Bite | 6 106% | 12 090% | the same; players leave it out |
| Nova Succession | 5950 Prime: Bitter Reign | 12 386% | 21 375% | LMB from frame 53 leads to an attack of its third line, with more hits than the tooltip gives that line on our count |
| Sorceress Succession | 4593 Prime: Bloody Calamity | 39 072% | 48 840% | a fifth hit that goes on by itself; not found on one enemy |

Right as they were, though the tooltip adds up more: 6323 Upsurge (the last attack is one of two, never both), 4042 Wolf's Explosive Fangs (without or with Martial
Spirit), 1926 and 2555 of Tamer Awakening (a line for each beast), 9618 Tusita's Gourd (more only with 9660 learned).

## Right, though they differ from the tooltip's sum

| why | skills |
|---|---|
| two ways of using it that exclude each other, tapped, held or charged; the app has both, and a use plays one | 5164 Searing Fang, 9158 Death's Wake, 5308 Prime: Lightning, 9829 Purga: Bursting Rancor (charged: 45 012%), 4226 Prime: Divine Power |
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
