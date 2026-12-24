# Wizard Awakening from the game's files

Checked: 2026-12-24. Client 3554, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`wizard-awakening.json`](wizard-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 66 |
| with damage | 39 |
| hits explained | 36 |
| hits not explained | 3 |
| with ways into other skills | 39 |
| starts | 48 |
| pairs "start of A into B" with a way in | 857 |
| of them only with a condition that could not be judged | 60 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 265 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../wizard-awakening/skill-tooltips.json) (S04, 2026-12-21) | 99 of 99 |
| cooldowns | 99 of 99 |
| tooltip lines | 598 the same; 0 only in the game, 0 only in ours |
| key lines | 218 the same; 0 only in the game, 0 only in ours |
| skills with damage | 38 in both; 1 only here, 24 only in ours |
| hits against the tooltip | 25 same; 6 same, with a key held or pressed; 3 not explained; 2 each tooltip line alone; 1 within the tooltip's max, by its summon; 1 same, line by line; 1 same, with every max used |
| the time rule against the lengths stored in the class's file | 4277 of 4281 directly, 4 more when counted in steps of 1/100 s; 64 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 31832 of 122373: kind 21 30425, kind 26 729, word 246 381, word 216 297 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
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
| 2246 | Summon: Keeper Arne | damage only in ours | | its tooltip line gives no number of hits; in the data as `damage_without_hits` |
| 2248 | Flow: Arne's Guidance | damage only in ours | | no key starts it: Chilling Wave III does; in the data under `called`, hits within the tooltip's max |
| 2249 | Flow: Arne's Stream | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 2250 | Summon: Keeper Marg | damage only in ours | | its tooltip line gives no number of hits; in the data as `damage_without_hits` |
| 2252 | Flow: Fire Fist Marg | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 2253 | Flow: Fire Breath Marg | damage only in ours | | in no skill window of the game, and no key starts it; no attack in the class's file has its number |
| 6771 | Flame's Calling | damage only in ours | | no key starts it: Magma Bomb does; in the data under `called`, hits within the tooltip's max |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 2245 | Bolide of Destruction III | hits | tooltip 10202% x2, 846% x3; found 10202%: 2; 846%: none | **unexplained** |
| 3134 | Absolute: Residual Lightning | hits | tooltip 3313% x2, 1325% x2; found 3313%: 5; 1325%: 2 | **unexplained** |
| 3140 | Absolute: Multiple Magic Arrows | hits | tooltip 4788% x2; found 4788%: 7 | **unexplained** |

Conditions that could not be judged, by the pairs that need them: `not learned(2170)` 23; `buff(1001,0,0)` 20; `buff(59493,0,0)` 17.

Skills that no key starts, with the skills that start them: 2248 Flow: Arne's Guidance (1309% x1, 1309% x1; hits within the tooltip's max) by Chilling Wave III; 6771 Flame's Calling (4172% x1; hits within the tooltip's max) by Magma Bomb.

## Left out

64 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 34: Succession only
- 17: replaced by a later version, or the form or a stronger version of a skill
- 9: nothing starts it: a passive or not in use
- 4: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3662 Black Spirit: Hellfire, 3666 Black Spirit: Cataclysm, 3669 Black Spirit: Water Sphere.

## Notes

- Residual Lightning and Multiple Magic Arrows launch 5 and 7 attacks where the tooltip promises 2 hits. How many can reach one enemy is not found in the files, so their number of hits is `unverified`.
- Bolide of Destruction: the 846% x3 is Marg's, done only while Marg or Arne is summoned. It is not among the attacks of the skill's own pieces.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 854 | Magic Arrow V | 0 | 1543% x1 | same | 44, 35 |
| 867 | Mana Absorption III | 7 | 1357% x1 | same, with a key held or pressed | 194 |
| 2170 | Rain of Fire | 10 | 4367% x2, 4367% x4 | same | 374, 267 |
| 2210 | Flame Knot | 15 | 1649% x2 | same, with a key held or pressed | 84 |
| 2212 | Lava Field | 15 | 650% x1 | within the tooltip's max, by its summon | 137, 16 |
| 2224 | Godr Sphera Training V | 0 | 1333% x1 | same | 156 |
| 2228 | Aqua Jail Explosion IV | 6 | 3312% x6, 2094% x3, 2094% x3 | same, line by line | 220 |
| 2231 | Chilling Wave III | 11 | 4618% x2, 4618% x1, 4618% x2 | same, with every max used | 261 |
| 2235 | Cataclysm IV | 6 | 7906% x2, 2380% x2, 2380% x3 | each tooltip line alone | 225 |
| 2238 | Water Sphere III | 5 | 3714% x2 | same | 191 |
| 2242 | Hellfire IV | 6 | 4887% x3, 2380% x2, 2380% x2, 2380% x2 | each tooltip line alone | 231, 3 |
| 2245 | Bolide of Destruction III | 11 | 10202% x2, 846% x3 | not explained | 323, 282 |
| 2247 | Flow: Aqua Bomb | 5 | 5878% x2 | same | 155 |
| 2251 | Torrential Cascade | 6 | 6554% x2 | same | 373, 323 |
| 2750 | Sage's Rage | 7 | 2958% x2 | same | 154 |
| 2823 | Swift Earthquake | 20 | 1280% x6 | same | 305 |
| 2824 | Trembling Thunder | 20 | 6342% x2 | same | 274 |
| 3130 | Absolute: Earthquake | 20 | 2436% x6 | same | 429 |
| 3131 | Absolute: Meteor Shower | 30 | 2930% x2, 3200% x2 | same, with a key held or pressed | 190 |
| 3132 | Absolute: Fireball | 3 | 1838% x2 | same, with a key held or pressed | 182 |
| 3133 | Absolute: Lightning | 5 | 1731% x2 | same | 203 |
| 3134 | Absolute: Residual Lightning | 10 | 3313% x2, 1325% x2 | not explained | 238 |
| 3135 | Absolute: Lightning Chain | 0 | 860% x3 | same | 256 |
| 3136 | Absolute: Lightning Storm | 11 | 2413% x2 | same | 156 |
| 3137 | Absolute: Freeze | 6 | 1365% x2 | same | 182 |
| 3138 | Absolute: Frigid Fog | 12 | 1451% x2 | same | 148 |
| 3139 | Absolute: Blizzard | 60 | 3048% x6 | same | 179 |
| 3140 | Absolute: Multiple Magic Arrows | 3 | 4788% x2 | not explained | 200 |
| 3141 | Absolute: Concentrated Magic Arrow | 3 | 1450% x2 | same, with a key held or pressed | 123 |
| 3143 | Absolute: Fireball Explosion | 11 | 2980% x2 | same | 206 |
| 3144 | Absolute: Dagger Stab | 10 | 1525% x2 | same | 184, 140 |
| 3146 | Absolute: Earth's Response | 3 | 1280% x2 | same | 188 |
| 3232 | Absolute: Staff Attack | 0 | 1889% x1, 1889% x1, 1889% x1 | same, with a key held or pressed | 175 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 540 |
| 4046 | Mana Arrows | 18 | 2592% x2, 1616% x2 | same | 92 |
| 4047 | Lightning Spear | 20 | 10260% x2 | same | 209 |
| 6141 | Elvia: Unbalanced Eye | 15 | 3870% x2, 7740% x2 | same | 343 |
| 6464 | Magma Bomb | 7 | 6295% x2 | same | 214, 164, 164 |
| 6770 | Barrage of Water | 7 | 8994% x2 | same | 124 |
