# Figures of our data to put right

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Nothing is changed in the data: this is the list, with the proof for each row.
"App" is the most that one use counts, by [`combo_compare.mjs`](../../scripts/research/combo_compare.mjs) `list`.
Compared with the tooltip, the action files of client 3561, the class sheets (S71) and Frame Atlas (S28, client 3444,
so an older patch).

**Correction.** The first version of this page, of the same day, listed 46 skills. It read a tooltip line such as
"7069% x1, max 15 hits" as one hit, and so called right figures wrong: 5432 Prime: Raging Thunder is
15 x 7069 + 2 x 3595 = 113 225%, as the app has it.

## Wrong, and why

| spec | skill | app | should be | cause and proof |
|---|---|---|---|---|
| Nova Awakening | 5910 Accel: Royal Fencing: Fleche | 4 125% | 37 125% | its 9 attacks carry the number of 5904, so the app takes the tooltip's line once and drops "max 9 hits". Files: 1 + 7 + 1 attacks; the sheet has 9 |
| Nova Awakening | 5911 Accel: Royal Fencing: Remise | 22 221% | 37 035% | the same cause, "max 3 hits". Files: 3 + 2 attacks; the sheet has 5 |
| Guardian Succession | 5204 Prime: Black Blood Circle | 22 112% | 33 168% with LMB at once; up to 50 192% held | the two lines are swapped: the last three attacks are the ones that float, which the tooltip says of attack 2 (11 056%). The app counts two charging turns at 11 056% and no last attack. The sheet has 33 168% |
| Ranger Succession | 4193 Prime: Razor Wind | 81 085% | 92 521% | 12 of the 13 shots fire a second Spirit Arrow under a hidden number, 4119, that our reading leaves out. 14 + 12 = 26 arrows, the sheet's figure. Files and Frame Atlas agree. That 4119 does the same 953% is taken from the sheet |
| Woosa Succession | 7612 Prime: Wingbeat | 10 848% | 32 542% with SPACE held | the extra attack, 2 x 10 847%, is in the files (`Throw_Fan_C_Flow_Power_End`); our data has no way into it |
| Corsair Awakening | 6695 Cap'n's Orders: Open Fire! | 19 394% | 45 256% with F held | the last attacks, 2 x 12 931%, are in the files (`Backstep_Up_Flow_Shoot`); our data has no way into them |
| Witch Awakening | 3131 Absolute: Meteor Shower | 0% | 12 260% | its 4 attacks are in pieces that come after the keys are held; the two pieces we have hold none |
| Hashashin, both | 5598, 5667 Aal's Breath | 9 600% | 22 080% | see the class pages: five twisters that meet grow to the large one, 12 x 1840% |
| Wukong | 9608 Tormenting Spike, empowered | 26 380% | 38 728% if all land | the 4 hits of 3087% of version 9638 are in no attack we found. The tooltip has them, the files do not say when |
| Wizard Awakening | 2245 Bolide of Destruction | 20 404% | 22 942% | the 3 hits of 846% on the ground are not among the attacks of its pieces; tooltip and sheet have them |
| Witch Succession | 4950 Prime: Blizzard: Storm | 43 506% | up to 101 520% | the tooltip adds 18 hits of 3223%. The files show one line only, so which attacks they are is open |
| Sorceress Succession | 4604 Ultimate: Shadow Eruption | 0% | twice 4568 Prime: Shadow Eruption | the tooltip gives its damage as another skill's, and no attack in the files has its number |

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

| spec | skills |
|---|---|
| Dark Knight Succession | 2274 |
| Drakania Succession | 6978 |
| Guardian Succession | 5063 |
| Mystic Awakening | 2672 |
| Nova Succession | 5932 |
| Sage Awakening | 6329 |
| Seraph | 9708 |
| Shai | 3859, 4204 |
| Sorceress Succession | 1209, 4604 |
| Striker Awakening | 2481 |
| Striker Succession | 5368 |

## Combos that the app allows and one player cannot do

| spec | what |
|---|---|
| Seraph | our best combo mixes the skills of its forms |
| Nova Awakening | it mixes plain and Accel versions |
| Wukong | it mixes rank III and final versions |
| Witch Succession | the combos of the page use 4963, the number of the Wizard; the Witch's is 4964 |
