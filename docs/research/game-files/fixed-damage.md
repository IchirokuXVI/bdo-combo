# Skill damage put right, and what it changed

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU. Patch: 2026-12-24.
Everything here is `computed`: by [`game_files_class.py`](../../../scripts/research/game_files_class.py),
[`game_skills_build.py`](../../../scripts/research/game_skills_build.py) and
[`skill_classes.py`](../../../scripts/research/skill_classes.py), and compared with
[`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) before and after. "Sheet" is the
sheet of the class ([`community-dps-sheets.md`](../community-dps-sheets.md), S71).
The rules are in [`classes.md`](classes.md), "How to read a data file", and in
[`dps-method.md`](../../../specs/dps-method.md).

## Causes

| what was wrong | cause | rule now |
|---|---|---|
| Skills of another form dropped as lower ranks (Drakania Awakening, Wukong, Lahn Awakening) | ranks were joined by name only | a number the game's files list as a skill of its own is never a lower rank |
| 4978 Prime: Multiple Magic Arrows 63 036% | attacks marked `extra` counted beside the aimed ones | they count 0 on one enemy: 20 820% from an elemental start, 10 602% from the plain one, as in the sheet |
| Plain and Keeper form added up | both tooltip sections were read as one | only the "empowered into" form |
| Flows with no time or 0 damage | a tooltip with no percentage, and attacks under another skill's number | `damage_of`: the other skill's percentage, times the hits |
| Charges, arrows and meteors at 0; first hits only | only the way with no key held was read | `held`: the way with the keys held or pressed, up to the tooltip's most hits |
| "x1, max N hits" of a summon counted once | the "max" was not kept | a summon's line counts at its max, with one kind of ammo, one rank and one charge |
| 2866 Absolute: Descending Current counted 3 hits | the owner measured 5 on one enemy; neither the files nor the tooltip say so | our own value in `overrides.json`: 11 800% |

## How many

The figures below are from before 2866 was put right and before skills that cannot be
learned together were kept apart (decision 0066).

Skills whose highest counted damage changed in the app, by number, over the 58 specs:

| change | skills | specs |
|---|---|---|
| counted 0, now has damage | 155 | 55 |
| counts more | 239 | 57 |
| counts less | 15 | 8 |
| newly in the app's list | 24 | 11 |

Skills with a damage in their tooltip that count 0: 87 before, 40 now.
Of the fixed skills with a row of their name in a sheet (166), 101 give the
sheet's figure within 1.5%. Most of the others are rows that join two skills, stand for
part of a skill or include a state. No row was found for 386 skill and spec pairs.

## Best combos that moved by about 5% or more

The best of the generated combos of each spec, damage per second in %.

| spec | before | after | change | why |
|---|---|---|---|---|
| Ranger Succession | 73872 | 98967 | +34.0% | 4193 Prime: Razor Wind and 4196 Prime: Tearing Arrow counted 0 |
| Witch Succession | 121699 | 87910 | −27.8% | 4978 Prime: Multiple Magic Arrows, used 3 times, counted three times too much |
| Striker Awakening | 107709 | 77962 | −27.6% | 2573 Skull Crusher and 2569 Infernal Destruction gave their whole damage in 0.10 s; they now take 1.06 and 1.22 s. 2650 Flow: Bite Off added three ranks of one effect |
| Archer Ascension | 95322 | 121296 | +27.2% | 3932 Luthraghon's Call and 3922 Flow: Echoes of the Call counted 0; there is no sheet to check them |
| Wukong Ascension | 75348 | 93429 | +24.0% | 9 skills of the combo were dropped as lower ranks, such as 9540 Pierce Through! |
| Lahn Succession | 61674 | 74397 | +20.6% | 4905 Prime: Cymbidium, 4909 Prime: Blooming Nether Flower and 4913 Prime: Pendulum Kick counted their first hits |
| Musa Awakening | 97873 | 114598 | +17.1% | the blades of 2007, 2023, 2025 and 2026 counted once of 4; 2024 Flow: Double Down counted 0 |
| Drakania Awakening | 67181 | 76149 | +13.3% | 7 skills of the other form were dropped as lower ranks; 7040 Sundering Roar counted part of its hits |
| Berserker Awakening | 91610 | 103199 | +12.7% | 1851 Flow: Ancient Wave and 1849 Flow: Earth Dividing counted 0; 1846 Flow: Slugfest its first hits |
| Wizard Succession | 81456 | 90920 | +11.6% | 4945 Prime: Meteor Shower: Focus counted 0 |
| Sorceress Succession | 89141 | 97277 | +9.1% | 4593 Prime: Bloody Calamity counted half, 4572 Prime: Dream of Doom 0 |
| Woosa Awakening | 66464 | 72254 | +8.7% | 7713 Flow: Death's Proclamation counted 0; the flowers of 7688 and 7690 once |
| Hashashin Awakening | 92625 | 85858 | −7.3% | the old combo ended on 6118 Sand Tornado, 0 damage in 0.42 s; it is now played with its hits and takes 2.95 s |
| Mystic Awakening | 68976 | 73884 | +7.1% | 2689, 2690 and 2792, all flows, counted 0 |
| Agent Succession | 91422 | 85161 | −6.8% | 7984 Prime: Reaper's Barrage gave its whole damage in 0.97 s; it now takes 2.35 s (sheet 2.13 to 2.38) |
| Ranger Awakening | 103592 | 110670 | +6.8% | 1897 Regeneration counted half of its summon |
| Dark Knight Succession | 73198 | 77815 | +6.3% | 6768 Flow: Vedir Strike counted 0; 4791 Prime: Ravage Rake its first hits |
| Berserker Succession | 87195 | 92374 | +5.9% | 5432 Prime: Raging Thunder counted 14 259 of 113 225% (the sheet's figure) |
| Tamer Awakening | 105364 | 100057 | −5.0% | the old combo ended on 2915 Absolute: Bolt Wave with 0 damage in 0.12 s; it is now played with its hit |
| Mystic Succession | 71775 | 75340 | +5.0% | 5398 Prime: Fist Fury, 5394 Prime: Hidden Claw and 5408 Prime: Wave Orb counted part of their hits |

## Still wrong or not settled

All `unverified`.

| what | skills | why |
|---|---|---|
| Grabs count 0 | about 25, such as 5062 Absolute: Chokeslam, 9679 Gallows Grip | their attack comes only once an enemy is caught; the files cannot say when a monster is |
| Need a state, a resource or a buff | 9139 To the Gallows, 1356 Shard Explosion, 3230 and 3231 Absolute: Charged Stub Arrow, among others | class mechanics, not part of this work |
| 3131 Absolute: Meteor Shower counts 0 | Witch and Wizard Awakening | the files have 3 attacks of the first line, the tooltip 2, so the way is refused |
| 4950 Prime: Blizzard: Storm | Witch and Wizard Succession | the second line (3223%) has no attack that was found, so Witch counts 43 506% and Wizard 101 520% |
| 4909 Prime: Blooming Nether Flower, 49 815% | Lahn Succession | the sheet has 85 167%, which adds up both ways of ending it |
| 2189 Fissure Wave, 26 052% | Witch Awakening | 3 attacks were found for 4 hits; they share the damage |
| Musa's blades count 4 hits | 2007, 2023, 2025, 2026 | the sheet counts 3 |
| Flows whose hits do not fit the tooltip | 2551, 2761, 2832, 5806, 6826, 7045 | the attacks found are more or fewer than "damage x N" |
| A state's higher percentage | 7341 Flow: Foxflare Encore, Spiritforged | the files have it, the tooltip of the flow does not: 14 860% is the plain one (sheet 14 860 and 18 575) |
| No start in the data | 9966, 3915, 2274, 8769, 6978, 5063, 2672, 5932, 3859, 4204, 1790, 4604, 1209, 2481, 5368 | buffs, moves and "Succession:" forms, with no attack of their own |
| 3302 Absolute: Pendulum Kick II is not in Lahn Succession's list | Lahn Succession | joined to its base by name; a different cause |

## To record in the game

One use on a scarecrow, with the hits visible, answers each.

| skill | question |
|---|---|
| 3932 Luthraghon's Call and 3922 Flow: Echoes of the Call (Archer) | 8 hits of 7438% on one enemy? How long is the full charge? |
| 2573 Skull Crusher, 2569 Infernal Destruction (Striker Awakening) | when can the next skill start? |
| 4909 Prime: Blooming Nether Flower (Lahn Succession) | how many hits, held to the end? |
| 4950 Prime: Blizzard: Storm (Witch and Wizard Succession) | how many hits of each size? |
| 2007 Crosscut (Musa Awakening) | 3 or 4 blades on one enemy? |
| 2189 Fissure Wave with a Keeper out (Witch Awakening) | 3 or 4 hits, and of what size? |
| 4978 Prime: Multiple Magic Arrows (Witch Succession) | 2 hits on one enemy, near and far? |
| 3131 Absolute: Meteor Shower (Witch or Wizard Awakening) | how many hits before the fall, and in it? |
| 2551 Combo: Hurricane (Striker), 2761 Scissor Kick (Mystic), 2832 Absolute: Charge Counter (Warrior), 5806 Mauling Star (Nova) | how many hits? |

## Second round, 2026-12-26

Found by the owner's tests of Kunoichi on a scarecrow. The figures are the most damage a use counts in the app, `computed` by
[`combo_compare.mjs`](../../../scripts/research/combo_compare.mjs) `list` before and after.

| skill | spec | before | after |
|---|---|---|---|
| 952 Flow: Fatal Blow Combo | Kunoichi Succession | 0 | 9130 (2 × 4565) |
| 952 Flow: Fatal Blow Combo | Kunoichi Awakening, Ninja Awakening | 0 | 3084 |
| 952 Flow: Fatal Blow Combo | Ninja Succession | 0 | 7328 (2 × 3664), in the data only: the app scores this spec from `skills.json` |
| 2124 Sah Spree of Sonan IV | Kunoichi Awakening | 15460 | 28712 |
| 313 Jump Slash | Warrior Awakening | 0 | 4928 |
| 2341 Ultimate: Stinger | Dark Knight, both | 0 | 2972 |
| 2348 Ultimate: Enforcement | Dark Knight Awakening | 0 | 5408 |
| 2348 Ultimate: Enforcement | Dark Knight Succession | 0 | 10706, in the data only: the app's list of the spec does not have it |
| 94 Ultimate: Dark Flame | Sorceress Succession | 0 | 16956 (2 × 2826 + 3 × 3768), cooldown 20 s → 8 s; in the data only, as above |
| 1826 Blasting IV | Berserker Awakening | 3768 | 11304 |
| 1848 Flame Pummel | Berserker Awakening | 17245 | 27592: the tooltip repeats 3449%, so 5 hits |
| 2394 Touch of Exploitation IV | Dark Knight Awakening | 18828 | 26674 |
| 7281 Prime: Bared Claws | Maegu Succession | 4116 | 12348 |
| 2091 Sudden Decapitation IV | Ninja Awakening | most: unchanged | only its start `b` changes: 4 attacks of 4450%, not 6103% |

| what was wrong | cause | rule now |
|---|---|---|
| 952 Flow: Fatal Blow Combo, 313 Jump Slash, 2341 Ultimate: Stinger, 2348 Ultimate: Enforcement and 94 Ultimate: Dark Flame (Succession) had no start and no damage | "Applies Fatal Blow's damage and all effects" gives no number of hits, and the rule for another skill's damage asked for one. The Succession form of Dark Flame, 4840, does another skill's damage too, and forms were read only with a percentage of their own | the attacks count as the pieces have them; "all effects" gives the critical hit rate too; the entry of 94 is what 4840 does |
| 2124 Sah Spree of Sonan IV did not have its last attack | the lines used on cooldown stand between the others: 1 and 3 off cooldown, 2 and 4 on it. Line 3 was read as line 1 again, so the held way had six hits of 3865%, more than the tooltip's four, and was refused | such lines are the tooltip's percentages in order (`lines`). Six skills have them: 2124, 1826 Blasting IV, 1848 Flame Pummel, 2091 Sudden Decapitation IV, 2394 Touch of Exploitation IV, 7281 Prime: Bared Claws |

Looked at and left as they are:

| skill | why |
|---|---|
| 5063 Flow: Black Blood Eruption (Guardian) | nothing in the class's file starts it: no way in, no piece, no attack |
| 785 Flow: Sharp Counter (Valkyrie Succession) | only the older Just Counters lead to it; Prime: Just Counter does not. In Awakening it counts 2 hits, as before |
| 2481 Crouching Wolf (Striker) | the explosion is 2482, and it needs Martial Spirits: class mechanics |
| 5971 Prime: Icy Prison, 5990 Command: Opening (Nova) | the damage is that of a summon that must be out: class mechanics |
