# Mystic Awakening from the game's files

Checked: 2026-12-26. Client 3561, EU install. Region: NA/EU client. `computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by
[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:
[`mystic-awakening.json`](mystic-awakening.json). How to read it, and what holds for every class: [`classes.md`](classes.md).

**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.

## Coverage

| | |
|---|---|
| active skills | 76 |
| with damage | 62 |
| hits explained | 61 |
| hits not explained | 1 |
| with ways into other skills | 61 |
| starts | 164 |
| pairs "start of A into B" with a way in | 4874 |
| of them only with a condition that could not be judged | 245 |

## Checks

| check | result |
|---|---|
| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | 241 the same class, 0 another class, 45 not in ours |
| names, against [`skill-tooltips.json`](../mystic-awakening/skill-tooltips.json) (S04, 2026-12-22) | 102 of 102 |
| cooldowns | 102 of 102 |
| tooltip lines | 754 the same; 2 only in the game, 2 only in ours |
| key lines | 215 the same; 0 only in the game, 0 only in ours |
| skills with damage | 50 in both; 1 only here, 21 only in ours |
| hits against the tooltip | 41 same; 14 same, with a key held or pressed; 1 other hits than the tooltip's; 1 same, with every max used; 1 within the tooltip's max, by its summon; 1 same, line by line; 1 each tooltip line alone; 1 not explained; 1 same, line by line, over all its pieces |
| the time rule against the lengths stored in the class's file | 4698 of 4702 directly, 4 more when counted in steps of 1/100 s; 109 with slow motion left out |
| ways into a skill, on foot, with a condition that has no name | 45136 of 294038: kind 21 44265, word 246 468, word 216 403 |

## Differences

| skill | name | what | values | reason |
|---|---|---|---|---|
| 2621 | Heavy Fist X | damage only in ours | | replaced here by 3053 Absolute: Heavy Fist |
| 2625 | Fist of True Strength III | damage only in ours | | replaced here by 3054 Absolute: Fist of True Strength |
| 2630 | Triple Flying Kick V | damage only in ours | | replaced here by 3055 Absolute: Triple Flying Kick |
| 2639 | Adamantine III | damage only in ours | | replaced here by 3056 Absolute: Adamantine |
| 2651 | Flow: Mass Destruction | damage only in ours | | no way in the class's file starts it; 45 attacks of other skills' pieces have its number |
| 2655 | Sweeping Kick IV | damage only in ours | | replaced here by 3057 Absolute: Sweeping Kick |
| 2658 | Soul Basher III | damage only in ours | | replaced here by 3058 Absolute: Soul Basher |
| 2661 | Ankle Hook III | damage only in ours | | replaced here by 3059 Absolute: Ankle Hook |
| 2664 | Martial Deva III | damage only in ours | | replaced here by 3060 Absolute: Martial Deva |
| 2669 | Hidden Claw IV | damage only in ours | | replaced here by 3061 Absolute: Hidden Claw |
| 2677 | Thunder Pound IV | damage only in ours | | replaced here by 3062 Absolute: Thunder Pound |
| 2688 | Flow: Death Clout II | damage only in ours | | no way in the class's file starts it; 20 attacks of other skills' pieces have its number |
| 2693 | Elbow Edge III | damage only in ours | | replaced here by 3064 Absolute: Elbow Edge |
| 2696 | Flow: Rib Crusher III | damage only in ours | | no way in the class's file starts it; 6 attacks of other skills' pieces have its number |
| 2699 | Flow: Tornado Kick III | damage only in ours | | no way in the class's file starts it; 8 attacks of other skills' pieces have its number |
| 2700 | Binding Knee Strike | damage only in ours | | replaced here by 3261 Absolute: Binding Knee Strike |
| 2704 | Somersault IV | damage only in ours | | replaced here by 3067 Absolute: Somersault |
| 2709 | Twisted Collision IV | damage only in ours | | replaced here by 3068 Absolute: Twisted Collision |
| 2722 | Roaring Tiger V | damage only in ours | | replaced here by 3069 Absolute: Roaring Tiger |
| 2727 | Rage Hammer V | damage only in ours | | replaced here by 3070 Absolute: Rage Hammer |
| 2731 | Fist Fury IV | damage only in ours | | replaced here by 3071 Absolute: Fist Fury |
| 3559 | Godslayer: Force Palm | damage only here | | every class has this skill; our saved tooltips leave it out |
| 3055 | Absolute: Triple Flying Kick | hits | tooltip 1774% x1, 1594% x1; found 1774%: 1; 1594%: none | **unexplained** |

Left out of the table: 2 lines that differ by an "x" the website dropped.

Conditions that could not be judged, by the pairs that need them: `not learned(2787)` 101; `sub resource(4,20,0)` 91; `sub resource(4,30,0)` 53.

Leaps, taken to land on level ground: 2712 Flow: Fatal Smash III, 2713 Flow: Strikethrough, 2716 Flow: Landslide III, 3068 Absolute: Twisted Collision.

## Left out

52 skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:

- 21: replaced by a later version, or the form or a stronger version of a skill
- 15: Succession only
- 10: nothing starts it: a passive or not in use
- 6: a core: one is chosen, and none is taken as chosen

Rage skills ("Black Spirit: ..."), not in this data: 3811 Black Spirit: Rising Dragon I, 3812 Black Spirit: Rising Dragon II, 3813 Black Spirit: Rising Dragon III, 3814 Black Spirit: Rising Dragon IV, 3815 Black Spirit: Wave Orb I, 3816 Black Spirit: Wave Orb II, 3817 Black Spirit: Wave Orb III, 3818 Black Spirit: Hurricane Sweep, 3821 Black Spirit: Spiral Torpedo, 3824 Black Spirit: Sea Burial.

Attacks in the class's file whose number is no skill above: 10124 Charge (2), 10127 Taunt (29).

## Notes

- Absolute: Triple Flying Kick: the tooltip gives attack 3 a lower damage (1594%), but the attack in the file has the same line as attacks 1 and 2.

## Skills with damage

Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.

| skill | name | cooldown | damage | hits | frames of each start |
|---|---|---|---|---|---|
| 2670 | Flow: Deathstrike | 0 | 1015% x2 | same | 197 |
| 2671 | Flow: Savage Fang | 7 | 1551% x2 | same | 370, 372, 202 |
| 2673 | Flow: Prey Hunt | 0 | 967% x2 | same | 134 |
| 2679 | Flow: Blowdrive | 5 | 796% x2 | same | 189, 206, 189 |
| 2684 | Combo: Hurricane | 3 | 1298.8% x2 | same | 85, 44 |
| 2685 | Flow: Recoil Slam | 3 | 1146% x2 | same | 157, 255, 166 |
| 2686 | Flow: Bombardment | 3 | 1146% x2 | same | 266, 266 |
| 2689 | Combo: Splinter Thud | 3 | 6624% x2 | same | 265, 263 |
| 2690 | Combo: Bolster Thump | 3 | 6624% x2 | same | 206, 376 |
| 2705 | Dash Buster | 3 | 1994% x1 | same | 164, 183 |
| 2712 | Flow: Fatal Smash III | 5 | 1990% x2 | same | 245, 264 |
| 2713 | Flow: Strikethrough | 6 | 1990% x2 | same | 221 |
| 2716 | Flow: Landslide III | 5 | 1990% x3 | same | 481, 399 |
| 2717 | Flow: Sky Rammer | 7 | 1990% x2 | same | 299 |
| 2732 | Wolf's Frenzy | 24 | 1653% x1 | same, with a key held or pressed | 191, 177 |
| 2761 | Scissor Kick | 6 | 1222% x2 | other hits than the tooltip's | 244, 226 |
| 2772 | Cestus Training V | 0 | 1018% x2, 1018% x1, 1018% x1, 1018% x1, 1018% x1, 1018% x1 | same, with a key held or pressed | 222, 323 |
| 2774 | Unbridled Wrath | 10 | 5402% x2 | same | 229, 241 |
| 2775 | Nature's Wrath | 9 | 3484% x2 | same | 229, 241 |
| 2779 | Tidal Burst IV | 5 | 4801% x1, 4801% x2 | same | 329, 307, 232, 219, 274 |
| 2786 | Wave Orb III | 10 | 9698% x2, 7339% x2 | same | 244, 137, 137, 244, 244, 244 |
| 2787 | Hurricane Kick | 7 | 5906% x1, 5906% x2 | same, with every max used | 148, 144, 123, 139, 136, 136, 128, 128, 139, 124, 124, 119 |
| 2790 | Sea Burial III | 7 | 5038% x2, 5038% x2 | same, with a key held or pressed | 120, 179, 253, 181, 179, 181 |
| 2791 | Rapid Stream IV | 5 | 3504% x1, 3504% x2 | same, with a key held or pressed | 228, 228, 218, 247 |
| 2792 | Flow: Sea Burial | 0 | 5038% x2 | same | 233, 197 |
| 2795 | Spiral Torpedo III | 5 | 3015% x1 | same, with a key held or pressed | 267, 331 |
| 2797 | Dragon's Pit | 12 | 581% x8 | within the tooltip's max, by its summon | 355 |
| 2798 | Dragon Strike | 6 | 3825% x2 | same | 239, 167 |
| 2802 | Rising Dragon IV | 7 | 8723% x2, 12597% x1 | same, line by line | 286, 276 |
| 2803 | Hurricane Sweep | 6 | 4294% x2, 4294% x2, 4294% x2 | same, with a key held or pressed | 254, 189, 231, 222, 203, 231, 189 |
| 2804 | Dragon's Rip | 15 | 1204% x5, 4382% x2 | same | 268, 272, 257 |
| 2805 | Infinite Fortitude | 50 | 1569% x1, 895% x2 | same, with a key held or pressed | 115 |
| 2935 | Perfect Blow | 15 | 2498% x2 | same | 148 |
| 2936 | Iron Fist Fury | 15 | 3167% x2 | same | 238 |
| 3053 | Absolute: Heavy Fist | 0 | 1348% x1, 1348% x3, 1348% x1, 1348% x1, 1348% x1 | same, with a key held or pressed | 483, 538, 461, 372, 475, 436, 202, 336 |
| 3054 | Absolute: Fist of True Strength | 5 | 1802% x1, 1802% x1 | each tooltip line alone | 147 |
| 3055 | Absolute: Triple Flying Kick | 0 | 1774% x1, 1594% x1 | not explained | 152 |
| 3056 | Absolute: Adamantine | 4 | 1350% x2 | same | 290, 362, 367, 285 |
| 3057 | Absolute: Sweeping Kick | 5 | 1356% x2, 1356% x2 | same, with a key held or pressed | 307, 299 |
| 3058 | Absolute: Soul Basher | 0 | 1222% x1, 1833% x2 | same, with a key held or pressed | 129, 137 |
| 3059 | Absolute: Ankle Hook | 5 | 957% x1, 957% x2 | same | 324, 380 |
| 3060 | Absolute: Martial Deva | 5 | 915% x2 | same | 252, 345 |
| 3061 | Absolute: Hidden Claw | 4 | 1433% x1, 1076% x1 | same, line by line, over all its pieces | 348, 172, 165, 164, 171 |
| 3062 | Absolute: Thunder Pound | 3 | 1039% x4, 1039% x2 | same | 208, 298 |
| 3063 | Absolute: Death Clout | 3 | 6624% x2 | same | 181, 352 |
| 3064 | Absolute: Elbow Edge | 5 | 1694% x1, 1694% x2 | same, with a key held or pressed | 187, 169 |
| 3065 | Absolute: Rib Crusher | 0 | 2403% x1, 2403% x2 | same, with a key held or pressed | 286, 362 |
| 3066 | Absolute: Tornado Kick | 5 | 2885% x2 | same | 284, 396 |
| 3067 | Absolute: Somersault | 8 | 1994% x2 | same | 392, 398 |
| 3068 | Absolute: Twisted Collision | 5 | 1990% x2 | same | 238, 235 |
| 3069 | Absolute: Roaring Tiger | 5 | 3100% x2 | same | 335, 353 |
| 3070 | Absolute: Rage Hammer | 8 | 3060% x2 | same | 227, 239 |
| 3071 | Absolute: Fist Fury | 5 | 2067% x1, 2067% x1 | same | 318, 301, 319, 226, 279, 411, 295 |
| 3258 | Absolute: Mass Destruction | 5 | 4480% x1 | same | 182, 188, 188 |
| 3261 | Absolute: Binding Knee Strike | 15 | 3301% x1 | same, with a key held or pressed | 36, 185 |
| 3559 | Godslayer: Force Palm | 120 | 16889% x1, 16889% x2 | same | 483 |
| 4058 | Raging Wolf | 60 | 3467% x1 | same | 293 |
| 4059 | Thrashing Wolf | 15 | 4273% x1 | same, with a key held or pressed | 304 |
| 6127 | Elvia: Severed Fate | 15 | 11018% x2 | same | 389 |
| 6455 | Gushing Waters | 7 | 8122% x2 | same | 286, 296, 268, 268, 278, 250 |
| 6765 | Raging Wind | 6 | 3919% x2 | same | 378, 326, 326 |
| 6794 | Earth Splitter | 6 | 8349% x2 | same | 95, 95 |
