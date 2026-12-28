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
| Grabs count 0 | the 17 of "Third round" | right: their attack comes only once an enemy is caught, and a monster never is (the owner, 2026-12-28) |
| Needs a resource | 1356 Shard Explosion | "Third round" |
| 4950 Prime: Blizzard: Storm | Witch and Wizard Succession | the second line (3223%) has no attack that was found, so Witch counts 43 506% and Wizard 101 520% |
| 4909 Prime: Blooming Nether Flower, 49 815% | Lahn Succession | the sheet has 85 167%, which adds up both ways of ending it |
| 2189 Fissure Wave, 26 052% | Witch Awakening | 3 attacks were found for 4 hits; they share the damage |
| Musa's blades count 4 hits | 2007, 2023, 2025, 2026 | the sheet counts 3 |
| Flows whose hits do not fit the tooltip | 2551, 2761, 2832, 5806, 6826, 7045 | the attacks found are more or fewer than "damage x N" |
| A state's higher percentage | 7341 Flow: Foxflare Encore, Spiritforged | the files have it, the tooltip of the flow does not: 14 860% is the plain one (sheet 14 860 and 18 575) |
| No start in the data | 9966 (a step since 2026-12-28), 3915, 2274, 8769, 6978, 2672, 5932, 3859, 1790, 4604, 1209, 2481, 5368 | buffs, moves and "Succession:" forms, with no attack of their own |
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
| 785 Flow: Sharp Counter (Valkyrie Succession) | only the older Just Counters lead to it; Prime: Just Counter does not. In Awakening it counts 2 hits, as before |
| 2481 Crouching Wolf (Striker) | the explosion is 2482, and it needs Martial Spirits: class mechanics |
| 5971 Prime: Icy Prison, 5990 Command: Opening (Nova) | the damage is that of a summon that must be out: class mechanics |

## Second round, 2026-12-27

Figures of the most one use counts, by `combo_compare.mjs` `list`, before and after. All 56 data files were built again; no skill
outside this table changed its damage or its critical hit rate.

| skill | before, % | now, % | cause | checked against |
|---|---|---|---|---|
| Nova Awakening 5910 Accel: Royal Fencing: Fleche | 4 125 | 37 125 | a "max N hits" was lost where the attacks have another skill's number | S71 |
| Nova Awakening 5911 Accel: Royal Fencing: Remise | 22 221 | 37 035 | the same | S71 |
| Nova Awakening 5917 Accel: Star's Ring | 5 690 | 11 380 | the same | tooltip and files |
| Guardian Succession 5204 Prime: Black Blood Circle | 22 112 | 33 168 | the lines were in the tooltip's order. Line 2 is the charge, 2 attacks in each of 7 rounds, the "max 14 hits" of 1216%. Let go at once it does 3 x 11056%; into 5063 it takes 1.48 s, the sheet 1.42 s | S71 |
| Scholar 8158 Infinite Power | 31 594 | 23 936 | the same rule: a charge that hits by itself is let go when that does the most for its time | S71 |
| Guardian Succession 5063 Flow: Black Blood Eruption | none | 33 168 | "Inflicts Black Blood Circle's damage" was not read as another skill's damage | S71 |
| Guardian Awakening 5063 | none | 7 410 | the same: 3 x 2470% | tooltip and files |
| Hashashin 5598 and 5667 Aal's Breath | 9 600 | 22 080 | the least level was counted; five twisters in one place always make the large one, 12 x 1840% | the owner; S71 |
| Wizard Awakening 2245 Bolide of Destruction | 20 404 | 22 942 | the part that comes while a Keeper is out is an event that asks for the Keeper's buff | S71 |
| Witch Awakening 3131 Absolute: Meteor Shower | 0 | 12 260 | the files have 3 and 1 attacks where the tooltip says 2 and 2, so the way was refused; the sum of the hits decides now | tooltip |
| Shai 4204 Go! | none | 59 355 | it starts with a key pressed during 3866, and the way names 3866 as the skill used | S71; Frame Atlas |
| Sorceress Succession 1500 Ultimate: Shadow Eruption | 2 484 | 10 036 | only its Succession form's tooltip (4604) says that it does the damage of 4568: 2 x 5018% without a shard | tooltip and files |
| Dark Knight Succession 3084 Absolute: Flow: Ravage Rake | 6 070 | 16 304 | the same (form 2274): 4 x 4076% | S71 |
| Berserker Succession 389 Ultimate: Frenzied Destroyer | 9 804 | 33 732 | the same (form 1813): 6 x 5622% | S71 |
| Ranger Succession 4193 Prime: Razor Wind | 81 085 | 92 521 | 12 of the 13 shots fire a second Spirit Arrow under a hidden number, 4119, with no damage in the files. The 953% is the class sheet's ([decision 0076](../../../specs/decisions/0076-figures-only-a-class-sheet-has.md)) | S71 only |

Critical hit rate: "Applies all of Shield Charge's effects" on a line of its own now gives that skill's critical hit rate too, as
"damage and all effects" did. Warrior 1000, 1330 and 2832: 0 to +100% (1330 in Succession +200%); Berserker 368: 0 to +25% in Awakening and
+100% in Succession. 1500 and 3084 have none now: the tooltips of their Succession forms list none, though their own did, `unverified` in the game.

Known gap: Go! comes only out of One-Two-Three, but the app lets any skill be the first of a combo, so a combo of Shai may
start with Go!. N14 of [`class-mechanics.md`](../../../specs/class-mechanics.md) (`proposed`) is the rule against it.

## Third round, 2026-12-28: skills that counted 0

38 skills (58 entries, over the classes and specs) had damage in their tooltip and counted 0%. Client 3561. The figures are the most
one use counts, by `combo_compare.mjs` `list`. All data files were built again; no skill outside these tables changed its damage.

**Our reading missed the attack.**

| skill | spec | now, % | tooltip, % | cause |
|---|---|---|---|---|
| 3118 Absolute: Ground Thrust | Kunoichi and Ninja, both | 4 500 | 4 500 | the way to its landing also asks for the skill to be learned, and was refused |
| 1448 Ultimate: Blasting Gust | Ranger Awakening | 4 213 | 1 638 | it counts its own shots: 6 of 515%, then one of 1123%. The tooltip lists one shot of each |
| 3050 Absolute: Wolf's Hunger | Striker Awakening | 7 860 | 7 860 | it goes to an enemy first, and that way was not known. 5 hits on one enemy (the owner, 2026-12-28) |
| 2732 Wolf's Frenzy | Mystic, both | 8 265 | 1 653 | the same, 5 hits (the owner, 2026-12-28). The tooltip's "max 5 hits" is not in its sum |
| 3230, 3231 Absolute: Charged Stub Arrow | Musa, both; Maehwa Awakening | 4 710 | 4 710 | it is let go of only with arrows on the bow, which Stub Arrow puts there: `holds` of `steps.json`. It comes only out of Stub Arrow |
| 1451 Ultimate: Nemesis Slash | Musa, both | 9 360 | 13 104 | 3 x 3120%. It follows Absolute: Nemesis Slash (3166) with no key, and its attacks ask for that skill. The other line, 3 x 1248%, is for the rank before. Confirmed in the game, below |
| 1566 Ultimate: Nemesis Slash | Maehwa, both | 2 871 | 4 917 | the same after 3188: 3 x 957% |
| 1801 Flow: Cry of Darkness | Sorceress Awakening | 8 388 | 2 796 | it has no attack of its own: at frame 15 it orders the blades of 1800 to explode, 2 hits each. The tooltip has the hits of one blade. Without blades it counts 0. Confirmed in the game, below |
| 4244 Prime: Charged Stub Arrow | Maehwa Succession | 6 388 | 6 388 | the same as 3230: it needs an arrow on the bow. Its ways in name Stub Arrow as the skill used, so only one was known. 3 for each Stub Arrow (3183), which counts 6 388 in place of 2 206. Measured in the game, below |

**The blades of Sorceress, measured.** The owner, 2026-12-28, Marni's Combat Analyzer on one scarecrow. By the 5187% of Blade of Darkness (756.2, critical) a
normal hit is 0.0600 for each 1% and a critical one 0.1458.

| sequence | Blade of Darkness, 5187% | its blades, 928% | Cry of Darkness, 1398% |
|---|---|---|---|
| 1800 alone | 2 hits | **4 hits**, 55.6 each | - |
| 1800, at once 1801 | 2 hits | **none** | **6 hits**, 83.8 each |

In both a hit of 57 more is in the total that is in none of the pictures. So 1800 counts 10 374 + 4 x 928 = 14 086% (21 510% before, with the 12 hits of the
tooltip's "max 12"), and 10 374% when 1801 comes straight after. The class sheet counts a tenth of 36 hits, 3.6 (S71). The 4 hits are of one use at one distance.
Where another skill comes between 1800 and 1801 the app counts both, the 4 hits and the 6: how many of the 4 land before the blades explode is `unverified`.

**Nemesis Slash of Musa, measured.** The owner, 2026-12-28, Marni's Combat Analyzer on a scarecrow, no key after Nemesis Slash. All critical:
Absolute: Blind Thrust 328.5 twice, Absolute: Nemesis Slash 358.1 twice, Ultimate: Nemesis Slash 436.1 three times. By the 2562% of
Nemesis Slash they are 2350%, 2562% and 3120%, the percentages of the files. The total of 3 527.0
fits three of them. Maehwa's 1566 has the same pieces and is not measured.
A second Blind Thrust, 1 s later and on cooldown, hit for 328.5 twice again: **it loses no damage on cooldown**. The app does not count such a
use yet: it asks for a wait until the cooldown ends ([`dps-method.md`](../../../specs/dps-method.md), "Used on cooldown").

**The bow of Maehwa Succession, measured.** The owner, 2026-12-28, a recording of two runs with Marni's Combat Analyzer on one scarecrow: SHIFT + RMB, let go,
again and again until the cooldown. The rows of 40.0 are the bleed of the tooltip.

| run | hits of Prime: Charged Stub Arrow | shots | total | the shots come at |
|---|---|---|---|---|
| 1 | 8 of 467.6, critical | **4** | 3 940.8 = 8 x 467.6 + 5 x 40.0 | 0, 1.4, 2.4 and 4.4 s |
| 2 | 8 of 467.6, critical | **4** | 3 820.8 = 8 x 467.6 + 2 x 40.0 | 0, 1.3, 2.5 and 3.7 s |

- 467.6 / 0.1464 = 3194%, the tooltip's figure. A shot is 2 hits, 6 388%, and a whole use of the bow 25 552%.
- The first press loads three arrows and fires a charged shot that takes none of them: with 4244 learned, Stub Arrow's first piece goes on to that shot in place of
  its own 2 x 1103%. The icon of the buff shows 3 arrows after it, then 2, 1 and none.
- The cooldown of 14 s starts with the last arrow, not with the first shot. The tooltip of Stub Arrow says so too.
- A press 0.2 s after the first shot, held until 0.65 s (run 2) or 0.85 s (run 1) after it, did nothing and took no arrow. In the files the next charged shot
  begins only when the bow's end move is over, 1.13 s after a shot begins, less with Attack Speed. Other skills may follow after 0.33 s.

**Grabs that also attack when nobody is caught.** They count that attack
([decision 0082](../../../specs/decisions/0082-what-counts-when-nothing-is-caught.md), `proposed`).

| skill | spec | now, % | tooltip, % |
|---|---|---|---|
| 3107 Absolute: Death's Descent | Kunoichi and Ninja, both | 3 724 | 3 724 |
| 1847 Rooting | Berserker Awakening | 1 843 | 3 686 |
| 2095 Flash Bondage | Ninja Awakening | 1 794 | 3 588 |
| 2901 Absolute: Rock Smash | Berserker, both | 1 751 | 4 062 |
| 5178 Neck Impaler | Guardian Awakening | 1 194 | 1 194 |
| 2891 Absolute: Smack Down | Berserker, both | 341 | 341 |

**Grabs that do nothing when nobody is caught.** They stay at 0: 1872, 2210, 2852, 2920, 3042, 3213, 3261, 3292, 4070, 5062, 5877, 6334,
6696, 8169, 9139, 9579 and 9679. Each was checked in the files: its attacks are only in pieces that ask for a caught enemy, and a
monster is never caught (the owner, 2026-12-28), so 0 is right. Their time is now that of a miss.

**The rest stay at 0.**

| skill | why |
|---|---|
| 1278 Carver: Typhoon (Musa) | another skill's attack: Prime: Carver does it by itself, and counts it in Succession |
| 4243 Prime: Blade of Maehwa | a buff; its 422% comes with other skills |
| 3427 Breath of the Spirit (Archer) | its attacks come with Exhale (3431), which is no step in the app |
| 1356 Shard Explosion (Sorceress, both) | needs shards, which our draft rule keeps for other skills |
| 6129 Elvia: Resenting Arrow (Archer) | left out with every Elvia skill ([decision 0083](../../../specs/decisions/0083-elvia-skills-are-left-out.md), `proposed`): the files let it go on only with the Blessing of the Elvia Spirits |

**The same fault in another skill.** 775 Ultimate: Celestial Spear (Valkyrie, both) does the 2 hits of Celestial Spear once more, with no key,
every 15 s, and had no damage. It is a step now: 2 052% in Awakening. In Succession the data has it
with 4 596%, but the app does not offer it: its list of skills (`src/data/skillVersions.ts`) puts Absolute: Celestial Spear in its place.
The same happens to other skills with damage, such as 743 Ultimate: Divine Power, 2348 Ultimate: Enforcement of Dark Knight, 1520 Ultimate: Whirlwind
Cut of Maehwa, and 1237, 1302, 1303 and 1305 of Tamer. Not changed here. Every way with no key from one skill into
another's attacks was read for all classes; the others found either count as a step of their own or lose no attack.

**Starts that ended too soon.** Three first pieces only pass on to the skill's own first piece, and our reading stopped at them. So
a use took almost no time.

| skill | start | before | now |
|---|---|---|---|
| 2242 Hellfire IV (Wizard Awakening) | `b` | its whole damage in 0.03 to 0.04 s | the same damage in 0.85 to 1.15 s, in the combos below |
| 2185 Detonative Flow III (Witch Awakening) | `b` | 0.03 s, no damage | its 2 hits, with the time of its cast |
| 3292 Soul Raid (Lahn Awakening) | `b` | 0.07 s | the whole miss |

2212 Lava Field (Wizard Awakening), start `b`, still ends after 0.27 s: it is cast while walking, and the files give its end for the upper
body only. Not settled.

**The best combos of 10 s**, before the owner's answers of the same day (below), all 58 classes and specs, `computed` by `combo_compare.mjs generate all 10`. 53 are the same to the last digit.

| spec | before, %/s | now, %/s | why |
|---|---|---|---|
| Wizard Awakening | 84 728 | 72 444 | it used Hellfire twice in 0.03 s |
| Lahn Awakening | 94 258 | 82 618 | it ended on Soul Raid in 0.07 s, which cut Eyes of Blood short |
| Agent Awakening | 99 526 | 92 909 | it ended on To the Gallows, whose miss takes longer than the 0.49 s of before |
| Witch Awakening | 67 056 | 63 204 | it used Detonative Flow twice in 0.03 s, with no damage, to cut the skill before it short |
| Ranger Awakening | 109 969 | 108 847 | it ended on Spirit's Shackles, the same as Agent |

None of the skills that count now is in a best combo. The search takes as long as before: 6 specs, old and new data one after the other,
within 0.7 s of each other at 8 to 19 s each.

**After the owner's answers of 2026-12-28**: Elvia skills are left out
([decision 0083](../../../specs/decisions/0083-elvia-skills-are-left-out.md), `proposed`), and the two Wolf skills count 5 hits. 35 of the 58
best combos are the same; neither Wolf skill is in one. These changed:

| spec | with Elvia skills, %/s | without, %/s | change |
|---|---|---|---|
| Archer Ascension | 126 642 | 121 681 | -3.92% |
| Dark Knight Awakening | 76 276 | 74 803 | -1.93% |
| Dark Knight Succession | 79 572 | 78 445 | -1.42% |
| Guardian Awakening | 77 016 | 74 925 | -2.72% |
| Hashashin Awakening | 88 849 | 87 921 | -1.04% |
| Hashashin Succession | 98 531 | 97 290 | -1.26% |
| Kunoichi Awakening | 105 785 | 104 006 | -1.68% |
| Lahn Awakening | 82 618 | 82 020 | -0.72% |
| Maehwa Awakening | 105 029 | 103 605 | -1.36% |
| Maehwa Succession | 86 583 | 84 742 | -2.13% |
| Musa Awakening | 114 598 | 109 775 | -4.21% |
| Musa Succession | 90 747 | 89 465 | -1.41% |
| Mystic Awakening | 81 941 | 80 443 | -1.83% |
| Ranger Awakening | 108 847 | 104 705 | -3.81% |
| Ranger Succession | 98 677 | 97 706 | -0.98% |
| Sorceress Awakening | 88 554 | 82 251 | -7.12% |
| Sorceress Succession | 97 852 | 95 055 | -2.86% |
| Striker Awakening | 99 643 | 98 225 | -1.42% |
| Valkyrie Awakening | 99 285 | 94 932 | -4.38% |
| Valkyrie Succession | 86 234 | 82 008 | -4.90% |
| Warrior Awakening | 99 189 | 99 903 | +0.72% |
| Witch Awakening | 63 204 | 62 217 | -1.56% |
| Woosa Succession | 74 918 | 75 026 | +0.14% |

The best combos of Kunoichi Awakening, Warrior Awakening and Woosa Succession had no Elvia skill. The search does not try every combo: it keeps the 60
best at every moment, and with fewer skills it keeps others. The old combo of Kunoichi is still possible, so there the search now misses 1.7%.

**After the test of the blades, 2026-12-28**: only Sorceress Awakening changed, 82 251 to 79 317 %/s (-3.57%). Blade of Darkness counts 14 086% in place of 21 510%, twice
in the combo. Flow: Cry of Darkness was in it for 0 s and no damage; now it comes 2.7 s after the blades, takes 0.12 s and does its 8 388%.

**After the recording of the bow, 2026-12-28**: only Maehwa Succession changed, 84 742 to 85 098 %/s (+0.42%). Its best combo now has Stub Arrow and the three
arrows, each to fill a short gap between two stronger skills.

**Combos that end on a skill with no damage.** The way out is in the game's files, so the game allows it. But it is worth it only by the way
we count: the last skill counts with its whole time, so a short skill after it takes away the end of its animation. In a fight another
skill with damage does that. Now the best combos of Deadeye (8990), Kunoichi Succession (4976) and Lahn Awakening (3292) end so. With a rule that the last
skill must do damage, Deadeye would have 74 458 for 76 791 %/s and Kunoichi Succession 100 506 for 106 735; Lahn was not tried. The search is not
changed.
