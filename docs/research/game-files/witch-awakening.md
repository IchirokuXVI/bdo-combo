# Witch Awakening from the game's files

Checked: 2026-12-24. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`witch-awakening.json`](witch-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 65 |
| with damage | 37 |
| hits explained | 33 |
| hits not explained | 4 |
| with ways into other skills | 37 |
| starts | 45 |
| pairs "start of A into B" with a way in | 847 |
| of them only with a condition that could not be judged | 46 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 265 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../witch-awakening/skill-tooltips.json) (S04, 2026-12-21) | 99 of 99 |
| cooldowns | 99 of 99 |
| tooltip lines | 565 the same; 0 only in the game, 3 only in ours |
| key lines | 212 the same; 0 only in the game, 0 only in ours |
| skills with damage | 36 in both; 1 only here, 24 only in ours |
| hits against the tooltip | 22 same; 5 same, with a key held or pressed; 5 each tooltip line alone; 4 not explained; 1 within the tooltip's max, by its summon |
| the time rule against the lengths stored in the class's file | 4294 of 4298 directly, 4 more when counted in steps of 1/100 s; 61 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 34319 of 134286: kind 21 33190, kind 26 800, word 216 329 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 3680 | (Not in Use) Black Spirit: Equilibrium Break III | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 3683 | (Not in Use) Black Spirit: Detonative Flow II | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 3686 | (Not in Use) Black Spirit: Thunder Storm II | only in ours | UNKNOWN | the skill is not in use, and its text in the game is the word UNKNOWN |
| 789 | Earthquake IV | damage only in ours | | replaced here by 3130 Absolute: Earthquake |
| 792 | Meteor Shower III | damage only in ours | | replaced here by 3131 Absolute: Meteor Shower |
| 821 | Fireball IV | damage only in ours | | replaced here by 3132 Absolute: Fireball |
| 826 | Lightning V | damage only in ours | | replaced here by 3133 Absolute: Lightning |
| 830 | Lightning Chain IV | damage only in ours | | replaced here by 3135 Absolute: Lightning Chain |
| 833 | Lightning Storm III | damage only in ours | | replaced here by 3136 Absolute: Lightning Storm |
| 838 | Freeze V | damage only in ours | | replaced here by 3137 Absolute: Freeze |
| 842 | Frigid Fog IV | damage only in ours | | replaced here by 3138 Absolute: Frigid Fog |
| 845 | Blizzard III | damage only in ours | | replaced here by 3139 Absolute: Blizzard |
| 846 | Ultimate: Blizzard | damage only in ours | | no way in the class's file starts it; 6 attacks of other skills' pieces have its number |
| 849 | Fireball Explosion III | damage only in ours | | replaced here by 3143 Absolute: Fireball Explosion |
| 855 | Multiple Magic Arrows | damage only in ours | | replaced here by 3140 Absolute: Multiple Magic Arrows |
| 859 | Residual Lightning IV | damage only in ours | | replaced here by 3134 Absolute: Residual Lightning |
| 886 | Staff Attack X | damage only in ours | | replaced here by 3232 Absolute: Staff Attack |
| 889 | Concentrated Magic Arrow III | damage only in ours | | replaced here by 3141 Absolute: Concentrated Magic Arrow |
| 897 | Dagger Stab V | damage only in ours | | replaced here by 3144 Absolute: Dagger Stab |
| 914 | Earth's Response III | damage only in ours | | replaced here by 3146 Absolute: Earth's Response |
| 2200 | Summon: Keeper Gorr | damage only in ours | | its tooltip line gives no number of hits; in the data as `damage_without_hits` |
| 2202 | Flow: Gorr Launch | damage only in ours | | in no skill window of the game; its damage is a line of Equilibrium Break IV here |
| 2203 | Flow: Gorr Roll | damage only in ours | | no key starts it: Yoke of Ordeal III does; in the data under `called`, hits within the tooltip's max |
| 2204 | Summon: Keeper Tett | damage only in ours | | its tooltip line gives no number of hits; in the data as `damage_without_hits` |
| 2206 | Flow: Voltaic Tett | damage only in ours | | no key starts it: Voltaic Pulse IV does; in the data under `called`, hits same |
| 2207 | Flow: Rage Tett | damage only in ours | | in no skill window of the game; its damage is a line of Thunder Storm III here |
| 6773 | Earth's Calling | damage only in ours | | no key starts it: Fissure Wave IV does; in the data under `called`, hits within the tooltip's max |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 2752 | Sage's Thunder | hits | tooltip 3217% x2; found 3217%: 7 | **unexplained** |
| 3134 | Absolute: Residual Lightning | hits | tooltip 3313% x2, 1325% x2; found 3313%: 5; 1325%: 2 | **unexplained** |
| 3140 | Absolute: Multiple Magic Arrows | hits | tooltip 4788% x2; found 4788%: 7 | **unexplained** |
| 4049 | Lightning Arrows | hits | tooltip 4036% x2; found 4036%: 7 | **unexplained** |

Conditions that could not be judged, by the pairs that need them: `not learned(2169)` 24; `buff(1001,0,0)` 22.

Skills that no key starts, with the skills that start them: 2203 Flow: Gorr Roll (2210% x1; hits within the tooltip's max) by Yoke of Ordeal III; 2206 Flow: Voltaic Tett (2136% x3; hits same) by Voltaic Pulse IV; 6773 Earth's Calling (1722% x1; hits within the tooltip's max) by Fissure Wave IV.

## Left out

64 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 34: Succession only
- 17: replaced by a later version, or the form or a stronger version of a skill
- 9: nothing starts it: a passive or not in use
- 4: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3681 Black Spirit: Equilibrium Break, 3684 Black Spirit: Detonative Flow, 3687 Black Spirit: Thunder Storm.

## Notes

- Four skills throw or drop 5 to 7 attacks where the tooltip promises 2 hits: Sage's Thunder, Residual Lightning, Multiple Magic Arrows, Lightning Arrows. The magic arrows start at different places. How many can reach one enemy is not found in the files, so their number of hits is `unverified`.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 854 | Magic Arrow V | 0 | 1543% x1 | same | 44, 35 |
| 867 | Mana Absorption III | 7 | 1357% x1 | same, with a key held or pressed | 194 |
| 2164 | Thorns of Denial | 8 | 3686% x4, 4836% x2 | same | 283, 254 |
| 2166 | Toxic Flood | 15 | 635% x1 | within the tooltip's max, by its summon | 62 |
| 2169 | Earthen Eruption | 10 | 2452% x3, 3538% x4, 4046% x3 | same | 375, 347, 193 |
| 2178 | Aad Sphera Training V | 0 | 1302% x1 | same | 163 |
| 2182 | Equilibrium Break IV | 6 | 7714% x2, 7714% x1, 7714% x2, 2652% x2 | each tooltip line alone | 347 |
| 2185 | Detonative Flow III | 5 | 4285% x2 | same | 159, 3 |
| 2189 | Fissure Wave IV | 6 | 4934% x1, 4934% x2, 6513% x2, 6513% x2 | each tooltip line alone | 214 |
| 2192 | Thunder Storm III | 6 | 8283% x2, 2563% x2, 2563% x4 | each tooltip line alone | 353 |
| 2196 | Voltaic Pulse IV | 6 | 5859% x2, 5859% x2, 5859% x2 | each tooltip line alone | 291 |
| 2199 | Yoke of Ordeal III | 11 | 5025% x1, 5025% x1, 5025% x4, 5025% x4 | each tooltip line alone | 312, 302 |
| 2752 | Sage's Thunder | 7 | 3217% x2 | not explained | 152 |
| 2825 | Swift Earthquake | 20 | 1280% x6 | same | 305 |
| 2826 | Trembling Thunder | 20 | 6342% x2 | same | 274 |
| 3130 | Absolute: Earthquake | 20 | 2436% x6 | same | 429 |
| 3131 | Absolute: Meteor Shower | 30 | 2930% x2, 3200% x2 | same, with a key held or pressed | 190 |
| 3132 | Absolute: Fireball | 3 | 1838% x2 | same, with a key held or pressed | 182 |
| 3133 | Absolute: Lightning | 5 | 1731% x2 | same | 203 |
| 3134 | Absolute: Residual Lightning | 10 | 3313% x2, 1325% x2 | not explained | 238 |
| 3135 | Absolute: Lightning Chain | 0 | 860% x3 | same | 256 |
| 3136 | Absolute: Lightning Storm | 11 | 2413% x2 | same | 146 |
| 3137 | Absolute: Freeze | 6 | 1365% x2 | same | 182 |
| 3138 | Absolute: Frigid Fog | 12 | 1451% x2 | same | 148 |
| 3139 | Absolute: Blizzard | 60 | 3048% x6 | same | 179 |
| 3140 | Absolute: Multiple Magic Arrows | 3 | 4788% x2 | not explained | 200 |
| 3141 | Absolute: Concentrated Magic Arrow | 3 | 1450% x2 | same, with a key held or pressed | 123 |
| 3143 | Absolute: Fireball Explosion | 11 | 2980% x2 | same | 206 |
| 3144 | Absolute: Dagger Stab | 10 | 1525% x2 | same | 184, 140 |
| 3146 | Absolute: Earth's Response | 3 | 1280% x2 | same | 188 |
| 3232 | Absolute: Staff Attack | 0 | 1889% x1, 1889% x1, 1889% x1 | same, with a key held or pressed | 166 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 540 |
| 4048 | Mana Arrows | 18 | 2592% x2, 1616% x2 | same | 92 |
| 4049 | Lightning Arrows | 20 | 4036% x2 | not explained | 210 |
| 6140 | Elvia: Ruinous Light | 15 | 4590% x5 | same | 250 |
| 6462 | Lightning Blast | 7 | 8802% x2 | same | 192, 185 |
| 6774 | Barrage of Lightning | 11 | 10080% x2 | same | 228 |
