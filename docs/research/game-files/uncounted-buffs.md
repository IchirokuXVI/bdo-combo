# Buffs that change damage and were not counted

Checked: 2026-12-29. Region: NA/EU. Client 3561. All 58 class and spec folders.
Nothing here was tested in the game: a verdict rests on the tooltips and on the
game's files. What each verdict changed is in
[`game_skills_build.py`](../../../scripts/research/game_skills_build.py),
[`overrides.json`](overrides.json), [`steps.json`](steps.json) and
[`class-passives.json`](../damage/class-passives.json).

**Method.** Three questions for each spec, by one-off scripts, not kept:

- a. which buffs that change damage have no `gives`, though a tooltip names them: the
  skill's own, a passive's, another skill's, or that of the skill it is a flow of;
- b. which tooltip lines name a value the skill's own list of buffs does not have. For each,
  every event of its pieces, of what it summons and of the pieces it is played with was read;
- c. which buffs with `gives` no use of the skill can ever give.

An event has a number of a skill and places in that skill's list of buffs. With flag 1 it
gives the buff to the player, with 0x200 to enemies, so a buff can come from the list of
another skill than the one used. Our reading took only the skill's own list.

**Columns.** Group and level: the stacking place. "On a hit": no means that using the skill is enough.
"On cooldown": the app gives no buff for a use on cooldown, also where the tooltip has no
"Nullified during cooldown".

## Fixed

| spec | skill | value | length | group, level | what gives it | on a hit | on cooldown | counted before | verdict |
|---|---|---|---|---|---|---|---|---|---|
| Deadeye | 8922, 8941, 8949, 8961, 8964, 9052, 9053 | monster DP -25 | 5 s | 2069, 141 | passive 8989: "Shotgun skill hits apply ...", its last level | yes, only the hits that list it: the last 2 of 8961, the held way of 8949 | no | no | fix: rule |
| Deadeye | 9033 Pocket Ace, 9035 Double Trouble | monster DP -25 | 5 s | 2069, 141 | the same passive; their hits carry the numbers 8937 and 8941 | yes | no | no | fix: rule |
| Tamer Awakening | 1937 | monster DP -25 | 10 s | 2069, 142 | its hits, from the list of 1916 | yes | no | no | fix: rule |
| Dark Knight, both | 6768 | monster DP -20 | 10 s | 2069, 135 | its hits, from 3079 or 4812 | yes | no | no | fix: rule |
| Striker, both | 2553 | monster DP -20 | 10 s | 2069, 135 | its hits, from 3051 or 5348 | yes | no | no | fix: rule |
| Striker, both | 2514 | monster DP -8 | 10 s | 2069, 51 | its hits, from 3043 | yes | no | no | fix: rule |
| Mystic, both | 2712 | monster DP -8 | 10 s | 2069, 51 | its hits, from 3068 | yes | no | no | fix: rule |
| Agent Awakening | 9966 Blink | monster DP -25 | 10 s | 2069, 142 | its hits, from 9164 | yes | no | no | fix: rule |
| Berserker Succession | 368 Flow: Windstorm | monster DP -20 | 10 s | 2069, 135 | its hits, from 5429 | yes | no | no | fix: rule |
| Maehwa Succession | 1538 Carver: Typhoon | monster DP -20 | 10 s | 2069, 135 | the first hit of its first start, from 4677 | yes | no | no | fix: rule |
| Nova Awakening | 5910 | monster DP -20 | 10 s | 2069, 135 | its hits, all with the number 5904 | yes; given with the use, as no piece says when they land | no | no | fix: rule |
| Nova Succession | 5830 | All AP +32 | 10 s | 2066, 131 | the text of 5932, its Succession form | no | no | no | fix: rule |
| Wukong | 9647 | All AP +22 | 10 s | 2066, 92 | its hits, from 9605 Fighting Buddha, as for 13 other skills | yes | no | no | fix: `lends` |
| Berserker Succession | 389 | Melee AP +32 | 10 s | 2001, 109 | event on the player, from 5421: "Applies Frenzied Destroyer's effects when used" | no | no | no | fix: by hand |
| Ninja Succession | 952 | Melee AP +20 | 10 s | 2001, 66 | event on the player, from 4721: "all effects" of Fatal Blow | no | no | no | fix: by hand |
| Valkyrie Succession | 1483 | Melee AP +36 | 10 s | 2001, 130 | event on the player, from 7745 | no | no | no | fix: by hand |
| Dark Knight, both | 2341 | attack speed +10% | 10 s | 2027, 10 | event on the player, from 2363 | no | no | no | fix: by hand |
| Warrior Succession | 1330 | critical rate +100% | 3 s | 312, 2 | event on the player, from 4064: "all of Spinning Slash's effects" | no | no | no | fix: by hand |
| Warrior Awakening | 6463 | All AP +32 | 10 s | 2066, 131 | event on the player, from 1722 Greatsword Training V | no | no | no | fix: by hand |
| Striker 2482 and Mystic 2673, all 4 specs | Flow: Prey Hunt | attack speed +20% | 20 s | 2027, 34 | event on the player, from 2423 or 2672; text of Crouching Wolf with 3 shards | no | no | no | fix: by hand |
| Valkyrie Awakening | 1967 | monster DP -20 | 10 s | 2069, 135 | the attack of what it summons (10100) | yes; given with the use | no | no | fix: by hand |
| Archer | 4851 | monster DP -15 | 10 s | 2069, 100 | the same (10097) | yes; given with the use | no | no | fix: by hand |
| Kunoichi, both | 2809 | monster DP -10 | 10 s | 2069, 65 | the same (10095) | yes; given with the use | no | no | fix: by hand |
| Nova Succession | 5859, 5958, 5964, 5967, 5969, 5970, 5974, 5975, 5999 | monster DP -20 | 10 s | 2069, 135 | each attack of the Thornwood Guards (10115), text of 5988; Axian's give the same (10118, text of 5996) | yes; given with the use | no | no; the hits themselves were | fix: by hand |
| Striker Awakening | 2573, 2582, 2643 | critical rate +30% | 10 s | 2031, 144 | passive 2546 Bloody Fang: a skill that uses up Martial Spirits ([dps-method.md](../../../specs/dps-method.md), "What a class adds") | no | no | no | fix: `by` |
| Striker Succession | 5357 | critical rate +30% | 10 s | 2031, 144 | the same | no | no | only from 2482 | fix: `by` |

Why 8937 and 8957 of Deadeye hold the buff and no hit gives it: the attacks of 8937 name
other places of its list, and those of its flow Pocket Ace (hold the key) name this one.
For 8957 Trailblaze no event of the client names it. Both stay without a value.

A buff given with the use counts also when the skill is left before its first hit.

## Decided by the owner on 2026-12-29

| spec | skill | value | length | group, level | what gives it | on a hit | verdict |
|---|---|---|---|---|---|---|---|
| Sorceress Awakening | 1804 -20, 2887 -15 | magic damage reduction | 10 s | 2012, 136 and 101 | its hits, own text | yes | fixed: [0086](../../../specs/decisions/0086-magic-damage-reduction.md) |
| Sorceress Succession | 4595, 4597 | the same, -20 | 10 s | 2012, 136 | its hits, own text | yes | fixed: 0086 |
| Witch and Wizard Succession | 4957, 4958, 5314; 4962, 4966 (Witch); 4961, 4965 (Wizard) | the same, -20 | 10 s | 2012, 136 | its hits, own text | yes | fixed: 0086 |
| Witch, Wizard Awakening | 2182; 2242 | the same, -20 | 10 s | 2012, 136 | its hits, own text | yes | fixed: 0086 |
| Witch, Wizard Awakening | 2166; 2212 | the same, -20 | 5 s | not in its own list | own text | yes | fixed: 0086 |
| Berserker | passive 329 Claw Scar | monster DP -20 | 10 s | not kept | hits of 2895 (Awakening), 5425 (Succession) | yes | fixed: [0087](../../../specs/decisions/0087-ap-and-monster-dp-of-passives.md) |
| Musa | passive 423 Ultimate: Gale | All AP +20 | 10 s | not kept | 3172 (Awakening), 4755 (Succession) | no | fixed: 0087 |
| Dosa Awakening | passive 8769 | All AP +22 | 5 s | not kept | 8785, 8789, 8793, 8797, 8801, 8805, 8806, 8808, 8809, 8810 | no | fixed: 0087 |
| Dosa Awakening | passive 8769, Elemental Circle | monster DP -20 | not kept | not kept | the circle's hits | yes | leave: needs a buff tied to a state (0087, point 4) |
| Dosa Succession | passive 8745 | All AP +20 | 3, 6, 10, 20 s | not kept | each level of fog | yes | fixed: 0087 |
| Tamer | passive 361 Sharpening Claws | Magic AP +22 | 10 s | not kept | hits of 2923 | yes | fixed: 0087 |

## Left out or unclear

| spec | skill | value | why | verdict |
|---|---|---|---|---|
| Guardian Awakening | 5050 | All AP +20, 10 s | the same buff as the one 5052 Evasion holds (group 2066, level 82). Given only at full charge, 3 loops of its piece or more, and the app plays fewer | unclear: test |
| Sage Awakening | 6330 | All AP +20 | the event asks for 6309 Spear Bolt to be ready, which gives the same +20 itself | unclear: test |
| Hashashin Awakening | 5533 | All AP +20 | only for a blocked attack; no event names the place in 5650 | leave: nothing attacks a combo |
| Hashashin Succession | 5533 | All AP +20 | the same; no list of a Succession skill has it | leave |
| Berserker Awakening | 389 | Melee AP +32 | its event names 5421, a Succession skill | unclear: test |
| Archer | 3942 | monster DP | only in later pieces of the way with the key held, which were Greatbow Training's own shots; not in our data since 2026-12-29 | leave |
| Maehwa | 1520 | monster DP | only for one who has not learned 1521 Cyclone | leave |
| Maehwa Succession | 4177, 4687 | All AP +24 | their hits give it, from 4170. The tooltip of the passive Prime: Blooming Stride (4176) says so: "All AP +24 during Red Blade" | fixed: a passive for a time, up at the start |
| Nova Awakening | 5912 | All AP | its event gives what 5908 En Garde gives | leave |
| Nova Succession | 5961 | monster DP -20 | its hits list it, no tooltip says so | leave |
| Nova Succession | 5758 | monster DP -20 | the guards attack from two of its three starts; an entry by hand holds for all three | leave |
| Striker | 3047, 3048, 2490 | critical rate +30% (2546) | they need 3 Martial Spirits. The shards are counted since 2026-12-29, by the fragments of each hit ([class-mechanics.md](../../../specs/class-mechanics.md), "Striker Succession") | fixed: `by` and `spends` |
| Striker | 3045 | the same | its tooltip says that it takes a shard; tested by the owner on 2026-12-29, it takes none | leave |
| Striker | 3037 | the same | for its charged kick only, which no start of our data is | leave |
| Drakania Awakening | 6886 | All AP +10 | no tooltip line | leave |
| Berserker Succession | 5411 | critical rate +30%, 10 s | a second copy; the tooltip's 30 s one counts | leave |
| Agent Awakening | 9875, 9879, 9884, 9935 | monster DP -25 | needs Piercing Round (9993), which is counted where it is learned | leave |
| Agent Succession | 7978, 7986, 7987, 7988 | the same | the same | leave |
| Dosa, Guardian, Hashashin, Mystic, Sage, Seraph | 8745, 5053 and 5227, 5486, 2622 and 5457, 6274, 9849 | critical rate, air attack, casting and attack speed | counted as passives | leave |
| Deadeye | 9037, 9043 | rocket +100%; All AP +26, +40 | no start in our data | leave |
| Woosa Succession | 7662 | clouds | no value and length of a buff | leave |
| Drakania | 7048 | attack speed +15%, All AP +18, 1 hour | a buff from outside the combo | leave |
| Tamer | 231, 232 | All AP, attack speed, critical rate | Absorb Heuklang ends what the class counts; the others are Black Spirit's Rage's | leave |
| Shai | 4095, 4096, 3886 | party buffs; a line for PvP only | no DPS combo; PvP | leave |
| all | accuracy (Striker 2423, Archer 3923, Ranger 1377 and 1878, Agent 9963, Valkyrie 3215) | accuracy | read this time, and has no known value in damage | leave |

## Buffs no use can give (question c)

No skill with a start in our data has a counted buff that none of its uses gives. The
buffs of skills with no start never apply, as such a skill cannot be a step: class buffs
(ticks in "Parameters"), 3459 Black Spirit's Rage, 2672 Crouching Wolf, 5908 En Garde, and 700, 1122,
1289, 1554, 1744, 1806, 1944, 2108, 2153, 2743, 2745, 2747, 2816, 3201, 3215, 3227, 3447, 4610, 4622, 5500 and
6987. Verdict: leave. A time for them has to come first.

## Every buff that still has no value

`computed` on 2026-12-29 from the 58 `game-skills.json` files: each buff of a type that changes
damage or accuracy, with a length, and with no line of the skill's tooltip that says so. "Leftover": no
tooltip explains it, or it is on an Evasion or a roll skill (mostly Black Spirit's Rage). Every one is left.

| skill | name | value | length | group, level | a hit lists it | spec | why |
|---|---|---|---|---|---|---|---|
| 9875 | Absolute: Mozambique Drill | All Damage Reduction -25 | 10 s | 2069, 142 | no | agent-awakening | needs Piercing Round (9993); counted where it is learned |
| 9879 | Absolute: Concealed Weapon | All Damage Reduction -25 | 10 s | 2069, 142 | yes | agent-awakening | needs Piercing Round (9993); counted where it is learned |
| 9884 | Absolute: Run 'N Gun | All Damage Reduction -25 | 10 s | 2069, 142 | no | agent-awakening | needs Piercing Round (9993); counted where it is learned |
| 9935 | Absolute: Scatterin' Hell | All Damage Reduction -25 | 10 s | 2069, 142 | no | agent-awakening | needs Piercing Round (9993); counted where it is learned |
| 7978 | Prime: Scatterin' Hell III | All Damage Reduction -25 | 10 s | 2069, 142 | no | agent-succession | needs Piercing Round (9993); counted where it is learned |
| 7986 | Prime: Concealed Weapon | All Damage Reduction -25 | 10 s | 2069, 142 | yes | agent-succession | needs Piercing Round (9993); counted where it is learned |
| 7987 | Prime: Run 'N Gun | All Damage Reduction -25 | 10 s | 2069, 142 | no | agent-succession | needs Piercing Round (9993); counted where it is learned |
| 7988 | Prime: Mozambique Drill | All Damage Reduction -25 | 10 s | 2069, 142 | no | agent-succession | needs Piercing Round (9993); counted where it is learned |
| 3347 | Evasion | Critical Hit Rate +35% | 60 s | 2162, 5 | no | archer-ascension | leftover |
| 371 | Evasion | Critical Hit Rate +45% | 60 s | 2162, 3 | no | berserker-awakening, berserker-succession | leftover |
| 371 | Evasion | Critical Hit Rate +80% | 60 s | 2162, 6 | no | berserker-awakening, berserker-succession | leftover |
| 371 | Evasion | Attack Speed +25% | 60 s | 2027, 53 | no | berserker-awakening, berserker-succession | leftover |
| 5411 | Prime: Berserk Form | Critical Hit Rate +30% | 10 s | 2031, 144 | no | berserker-succession | a copy of the 30 s one, which counts |
| 6554 | Absolute: Sea Prowler | All AP +20 | 10 s | 2066, 82 | no | corsair-awakening, corsair-succession | leftover |
| 6658 | Flow: After the Storm | All Damage Reduction -20 | 10 s | 2069, 135 | no | corsair-awakening, corsair-succession | leftover |
| 6682 | Surface-slicer Patraca | Critical Hit Rate +24% | 10 s | 2031, 121 | no | corsair-awakening | leftover |
| 3079 | Absolute: Air Strike | All Damage Reduction -20 | 10 s | 2069, 135 | no | dark-knight-awakening | given by the hits of its flow 6768 |
| 4812 | Prime: Air Strike | All Damage Reduction -20 | 10 s | 2069, 135 | no | dark-knight-succession | given by the hits of its flow 6768 |
| 8937 | Absolute: Ol' Switcheroo | All Damage Reduction -25 | 5 s | 2069, 141 | no | deadeye-ascension | given by the hits of its flow 9033, where it counts |
| 8957 | Absolute: Trailblaze | All Damage Reduction -25 | 5 s | 2069, 141 | no | deadeye-ascension | no event names it |
| 9043 | Gunslinger's Standoff | All AP +26 | 10 s | 2066, 107 | no | deadeye-ascension | grows with resets; no start |
| 9043 | Gunslinger's Standoff | All AP +40 | 10 s | 2066, 168 | no | deadeye-ascension | grows with resets; no start |
| 6886 | Absolute: Embers | All AP +10 | 10 s | 2066, 32 | no | drakania-awakening | no tooltip line |
| 7002 | Storm Piercer | Attack Speed +10% | 10 s | 2027, 10 | no | drakania-awakening | leftover |
| 7008 | Crackling Flame | Critical Hit Rate +12% | 10 s | 2031, 76 | no | drakania-awakening | leftover |
| 7044 | Burning Resolve | Critical Hit Extra Damage +15% | 30 s | 2161, 7 | no | drakania-awakening, drakania-succession | leftover |
| 7048 | Legacy | Attack Speed +15% | 3600 s | 2314, 1 | no | drakania-awakening, drakania-succession | from outside the combo |
| 7048 | Legacy | All AP +18 | 3600 s | 2315, 1 | no | drakania-awakening, drakania-succession | from outside the combo |
| 7048 | Legacy | All AP +18 | 3600 s | 2322, 1 | no | drakania-awakening, drakania-succession | from outside the combo |
| 5052 | Evasion | All AP +20 | 10 s | 2066, 82 | no | guardian-awakening, guardian-succession | given by 5050 at full charge: test |
| 5096 | Sturdy Step III | All Damage Reduction -20 | 10 s | 2069, 135 | no | guardian-awakening, guardian-succession | leftover |
| 5236 | Merciless Smash | All Damage Reduction -20 | 10 s | 2069, 135 | no | guardian-awakening, guardian-succession | leftover |
| 5528 | Absolute: Ridge Reaver | Critical Hit Rate +30% | 10 s | 2031, 144 | no | hashashin-awakening | leftover |
| 5640 | Dune Slash III | All AP +10 | 20 s | 2154, 1 | no | hashashin-awakening | leftover |
| 5650 | Piercing Fang | All AP +20 | 10 s | 2066, 82 | no | hashashin-awakening | no event names it |
| 921 | Flow: Sky Stepping | All AP +30 | 60 s | 2154, 12 | no | kunoichi-awakening, kunoichi-succession, ninja-awakening, ninja-succession | leftover |
| 921 | Flow: Sky Stepping | All AP +55 | 60 s | 2154, 18 | no | kunoichi-awakening, kunoichi-succession, ninja-awakening, ninja-succession | leftover |
| 921 | Flow: Sky Stepping | Critical Hit Rate +45% | 60 s | 2162, 4 | no | kunoichi-awakening, kunoichi-succession, ninja-awakening, ninja-succession | leftover |
| 2937 | Evasion | All AP +30 | 60 s | 2154, 12 | no | lahn-awakening, lahn-succession | leftover |
| 2937 | Evasion | Critical Hit Rate +30% | 60 s | 2162, 2 | no | lahn-awakening, lahn-succession | leftover |
| 2937 | Evasion | All AP +55 | 60 s | 2154, 18 | no | lahn-awakening, lahn-succession | leftover |
| 2937 | Evasion | Critical Hit Rate +45% | 60 s | 2162, 4 | no | lahn-awakening, lahn-succession | leftover |
| 7155 | Evasion | All AP +20 | 10 s | 2066, 82 | no | maegu-awakening, maegu-succession | leftover |
| 7201 | Absolute: Flower Shroud | All AP +20 | 10 s | 2066, 82 | no | maegu-awakening | leftover |
| 7351 | Twirling Crane | Magic AP +4 | 30 s | 2343, 1 | no | maegu-awakening | magic AP of a state; decision 0060, point 1 |
| 7351 | Twirling Crane | Magic AP +8 | 20 s | 2343, 2 | no | maegu-awakening | magic AP of a state; decision 0060, point 1 |
| 7351 | Twirling Crane | Magic AP +12 | 10 s | 2343, 3 | no | maegu-awakening | magic AP of a state; decision 0060, point 1 |
| 7297 | Prime: Flower Shroud IV | All AP +20 | 10 s | 2066, 82 | no | maegu-succession | leftover |
| 1501 | Forward Roll | Attack Speed +25% | 60 s | 2027, 53 | no | maehwa-awakening, maehwa-succession | leftover |
| 1501 | Forward Roll | Attack Speed +40% | 60 s | 2027, 81 | no | maehwa-awakening, maehwa-succession | leftover |
| 1501 | Forward Roll | Critical Hit Rate +35% | 60 s | 2162, 5 | no | maehwa-awakening, maehwa-succession | leftover |
| 4036 | Decapitating Dragon | Attack Speed +5% | 10 s | 2027, 3 | no | maehwa-awakening, maehwa-succession | leftover |
| 1258 | Forward Roll | Attack Speed +25% | 60 s | 2027, 53 | no | musa-awakening, musa-succession | leftover |
| 1258 | Forward Roll | Attack Speed +40% | 60 s | 2027, 81 | no | musa-awakening, musa-succession | leftover |
| 1258 | Forward Roll | Critical Hit Rate +35% | 60 s | 2162, 5 | no | musa-awakening, musa-succession | leftover |
| 1987 | Flame Rush | All AP +10 | 20 s | 2154, 1 | no | musa-awakening | leftover |
| 2591 | Evasion | All AP +30 | 60 s | 2154, 12 | no | mystic-awakening, mystic-succession | leftover |
| 2591 | Evasion | All AP +55 | 60 s | 2154, 18 | no | mystic-awakening, mystic-succession | leftover |
| 2591 | Evasion | Critical Hit Rate +10% | 5 s | 566, 1 | no | mystic-awakening, mystic-succession | leftover |
| 3068 | Absolute: Twisted Collision | All Damage Reduction -8 | 10 s | 2069, 51 | no | mystic-awakening, mystic-succession | given by the hits of its flow 2712 |
| 2087 | Sura Katana Training V | Attack Speed +10% | 10 s | 2027, 10 | no | ninja-awakening, ninja-succession | leftover |
| 5830 | Absolute: Command: Rime Ice | All AP +32 | 10 s | 2066, 131 | no | nova-awakening | the skill of Awakening; the text of its Succession form does not apply |
| 5961 | Prime: Quoratum's Ascension III | All Damage Reduction -20 | 10 s | 2069, 135 | yes | nova-succession | its hits list it, no tooltip says so |
| 1004 | Evasion | Critical Hit Rate +5% | 5 s | 2031, 30 | no | ranger-awakening, ranger-succession | leftover |
| 1004 | Evasion | Critical Hit Rate +10% | 5 s | 2031, 67 | no | ranger-awakening, ranger-succession | leftover |
| 1004 | Evasion | Critical Hit Rate +20% | 5 s | 2031, 105 | no | ranger-awakening, ranger-succession | leftover |
| 1004 | Evasion | Critical Hit Rate +35% | 60 s | 2162, 5 | no | ranger-awakening, ranger-succession | leftover |
| 6182 | Absolute: Ator's Thorn | Critical Hit Rate +20% | 10 s | 2031, 106 | no | sage-awakening, sage-succession | leftover |
| 6319 | Divine Executioner IV | All Damage Reduction -20 | 10 s | 2069, 135 | no | sage-awakening | leftover |
| 6287 | Prime: Form Shift IV | Magic AP +16 | 10 s | 2005, 52 | no | sage-succession | leftover |
| 6345 | Prime: Spear Bolt | Magic AP +16 | 10 s | 2005, 52 | no | sage-succession | leftover |
| 8040 | Absolute: Gravity Field | Down Attack Extra Damage +10% | 10 s | 2159, 4 | no | scholar-ascension | leftover |
| 8077 | Absolute: Hammer Throw | All Damage Reduction -20 | 10 s | 2069, 135 | no | scholar-ascension | leftover |
| 8168 | One Giant Leap III | All AP +10 | 20 s | 2154, 1 | no | scholar-ascension | leftover |
| 3840 | Evasion | Critical Hit Rate +50% | 60 s | 2162, 9 | no | shai-talent | leftover |
| 3840 | Evasion | Critical Hit Rate +100% | 60 s | 2162, 10 | no | shai-talent | leftover |
| 3840 | Evasion | Critical Hit Rate +50% | 30 s | 2162, 7 | no | shai-talent | leftover |
| 3840 | Evasion | Critical Hit Rate +100% | 30 s | 2162, 8 | no | shai-talent | leftover |
| 3840 | Evasion | All AP +10 | 60 s | 2066, 39 | no | shai-talent | leftover |
| 3840 | Evasion | All AP +20 | 60 s | 2066, 90 | no | shai-talent | leftover |
| 3840 | Evasion | All AP +32 | 60 s | 2066, 137 | no | shai-talent | leftover |
| 3840 | Evasion | All AP +10 | 30 s | 2066, 36 | no | shai-talent | leftover |
| 3840 | Evasion | All AP +20 | 30 s | 2066, 87 | no | shai-talent | leftover |
| 3840 | Evasion | All AP +32 | 30 s | 2066, 133 | no | shai-talent | leftover |
| 3886 | Come Out, Come Out | All Damage Reduction -10 | 30 s | 2069, 67 | no | shai-talent | the line is for PvP only |
| 161 | Dark Trade III | Magic AP +20 | 15 s | 2005, 67 | no | sorceress-awakening, sorceress-succession | leftover |
| 1046 | Evasion | All AP +10 | 20 s | 2066, 33 | no | sorceress-awakening, sorceress-succession | leftover |
| 1046 | Evasion | All AP +20 | 20 s | 2066, 83 | no | sorceress-awakening, sorceress-succession | leftover |
| 1046 | Evasion | All AP +30 | 20 s | 2066, 124 | no | sorceress-awakening, sorceress-succession | leftover |
| 1797 | Flow: Night Crow | Critical Hit Rate +100% | 30 s | 2031, 216 | no | sorceress-awakening | leftover |
| 1804 | Violation III | All AP +10 | 20 s | 2154, 1 | no | sorceress-awakening | leftover |
| 2423 | Evasion | All Accuracy +24 | 5 s | 2072, 15 | no | striker-awakening, striker-succession | leftover |
| 2423 | Evasion | All AP +30 | 60 s | 2154, 12 | no | striker-awakening, striker-succession | leftover |
| 2423 | Evasion | All AP +55 | 60 s | 2154, 18 | no | striker-awakening, striker-succession | leftover |
| 2423 | Evasion | Attack Speed +10% | 10 s | 2027, 10 | no | striker-awakening, striker-succession | leftover |
| 2423 | Evasion | Attack Speed +20% | 20 s | 2027, 34 | no | striker-awakening, striker-succession | leftover |
| 3043 | Absolute: Twisted Collision | All Damage Reduction -8 | 10 s | 2069, 51 | no | striker-awakening, striker-succession | given by the hits of its flow 2514 |
| 3051 | Absolute: Crimson Fang | All Damage Reduction -20 | 10 s | 2069, 135 | no | striker-awakening | given by the hits of its flow 2553 |
| 5348 | Prime: Crimson Fang IV | All Damage Reduction -20 | 10 s | 2069, 135 | no | striker-succession | given by the hits of its flow 2553 |
| 231 | Absorb Heuklang VI | All AP +10 | 60 s | 2066, 39 | no | tamer-awakening, tamer-succession | Absorb Heuklang |
| 231 | Absorb Heuklang VI | Attack Speed +20% | 60 s | 2027, 38 | no | tamer-awakening, tamer-succession | Absorb Heuklang |
| 231 | Absorb Heuklang VI | Critical Hit Rate +60% | 60 s | 2031, 188 | no | tamer-awakening, tamer-succession | Absorb Heuklang |
| 231 | Absorb Heuklang VI | All AP +10 | 30 s | 2066, 36 | no | tamer-awakening, tamer-succession | Absorb Heuklang |
| 231 | Absorb Heuklang VI | Attack Speed +20% | 30 s | 2027, 37 | no | tamer-awakening, tamer-succession | Absorb Heuklang |
| 231 | Absorb Heuklang VI | Critical Hit Rate +60% | 30 s | 2031, 187 | no | tamer-awakening, tamer-succession | Absorb Heuklang |
| 232 | Command: Guard | All AP +30 | 60 s | 2154, 12 | no | tamer-awakening, tamer-succession | leftover |
| 232 | Command: Guard | All AP +55 | 60 s | 2154, 18 | no | tamer-awakening, tamer-succession | leftover |
| 232 | Command: Guard | Critical Hit Rate +35% | 60 s | 2162, 5 | no | tamer-awakening, tamer-succession | leftover |
| 1916 | Beast Rampage IV | All Damage Reduction -25 | 10 s | 2069, 142 | no | tamer-awakening | given by the hits of its flow 1937 |
| 2829 | Jolt Stab | All Damage Reduction -10 | 5 s | 2069, 64 | no | tamer-awakening, tamer-succession | leftover |
| 2932 | Absolute: Lightning of Earth | All Damage Reduction -20 | 10 s | 2069, 135 | no | tamer-awakening | leftover |
| 784 | Flow: Spinning Shield | Critical Hit Rate +100% | 1 s | 312, 1 | no | valkyrie-awakening, valkyrie-succession | leftover |
| 1484 | Evasion | Critical Hit Rate +35% | 60 s | 2162, 5 | no | valkyrie-awakening, valkyrie-succession | leftover |
| 1983 | Terra Sancta | All AP +10 | 20 s | 2154, 1 | no | valkyrie-awakening | leftover |
| 3215 | Absolute: Heaven's Echo | All Accuracy +40 | 60 s | 2072, 33 | no | valkyrie-awakening, valkyrie-succession | accuracy; no start |
| 1017 | Evasion | Critical Hit Rate +100% | 1 s | 312, 1 | no | warrior-awakening | leftover |
| 1017 | Evasion | Critical Hit Rate +35% | 60 s | 2162, 5 | no | warrior-awakening | leftover |
| 1763 | Burning Moxie | Attack Speed +10% | 5 s | 2027, 9 | no | warrior-awakening, warrior-succession | counted as a passive |
| 1763 | Burning Moxie | Attack Speed +10% | 10 s | 2027, 10 | no | warrior-awakening, warrior-succession | counted as a passive |
| 1763 | Burning Moxie | Attack Speed +15% | 10 s | 2027, 21 | no | warrior-awakening, warrior-succession | counted as a passive |
| 1768 | Merciless IV | All AP +10 | 20 s | 2154, 1 | no | warrior-awakening | leftover |
| 876 | Magical Evasion V | Casting Speed +30% | 10 s | 2029, 48 | no | witch-awakening, witch-succession, wizard-awakening, wizard-succession | leftover |
| 2242 | Hellfire IV | Magic AP +10 | 10 s | 2005, 31 | no | wizard-awakening | leftover |
| 7550 | Absolute: Thunderstroke | All AP +20 | 10 s | 2066, 82 | no | woosa-awakening | leftover |
| 7701 | Nether Blast IV | All Damage Reduction -20 | 10 s | 2069, 135 | no | woosa-awakening | leftover |
| 9605 | Fighting Buddha | All AP +22 | 10 s | 2066, 92 | no | wukong-ascension | lent to 14 skills, where it counts |
