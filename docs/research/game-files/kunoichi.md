# Kunoichi from the game's files alone

Checked: 2026-12-23. Client 3554, EU install. Region: NA/EU client.
`computed` by
[`game_files_class.py`](../../../scripts/research/game_files_class.py); data
in [`kunoichi.json`](kunoichi.json). **Written before any other research on
Kunoichi was opened** (decision
[0047](../../../specs/decisions/0047-reading-the-game-files.md), point 7).
Where things are in the files: [`timing.md`](timing.md),
[`cancels.md`](cancels.md), [`effects.md`](effects.md).

No footage has tested these times. For Ninja the same reading was not good
enough yet ([`check-ninja.md`](check-ninja.md)), so read them as estimates.

## How her skills were found

Nothing is listed by hand. A skill is hers when a way out in her action file
uses it, or when its first piece is there and it can only start from a quick
slot. Only the highest rank counts. A skill that needs the passive
Succession: Lament of Silence is Succession; one that needs an awakening skill,
or is called Absolute, is Awakening; the others belong to both unless a newer
version replaces them.

## Coverage

| | Succession | Awakening |
|---|---|---|
| active skills found | 51 | 70 |
| of them with damage | 38 | 53 |
| hits in the action file as in the tooltip | 34 | 49 |
| not explained | 4 | 4 |
| with a time and ways out | 37 | 52 |
| starts found (slow, fast, other) | 51 | 72 |
| pairs "start of A into B" with a way in | 1369 | 2036 |

The hits that are "the same" in other ways than a plain count: skills that go
on when a key is held or pressed again; skills whose tooltip says "max n
hits"; and two skills whose hits belong to a shadow she summons. Those
shadows have action files of their own: `kunoichicut_normal` holds the 9 hits of
Sinew Cut and `kunoichialter_normal` the 2 of Assassin's Trail. The link is by
that count, not by a reference in the files. Attack speed does not change
either shadow.

Not explained:

| skill | files | tooltip | likely reason, `unverified` |
|---|---|---|---|
| Wind Slash, Sah Chakram Training | basic attack chains | adds up every variant | the tooltip lists attacks that never happen in one use |
| Hidden Dagger Jutsu | 3 attacks on the same frame | x2 | three blades side by side, two can hit |
| Prime: Danse Macabre, Prime: Wheel of Wrath | half the hits in each of two modes | normal and Ninjutsu Release added up | the two modes exclude each other |
| Flow: Pinwheel Fury | no damaging attack found | x8 | unknown |

## Succession: skills with damage

Frames at 60 per second with no attack speed bonus, each start played
to its end, with nothing cutting it.

| no | skill | cooldown | damage | hits check | full time of each start |
|---|---|---|---|---|---|
| 699 | Ground Thrust IV | 10 | 1419% x2 | same, with a key held or pressed | 28 |
| 932 | Wind Slash X | 0 | 2230% x1, 2230% x1, 2230% x1, 2230% x2, 2230% x1, 2230% x1, 2230% x1 | not explained | 120, 142 |
| 935 | Kunai Throw III | 0 | 588% x1 | same | 85, 85, 60 |
| 939 | Shuriken Throw III | 0 | 674% x1 | same | 117, 75, 75 |
| 942 | Throwing Kick II | 5 | 635% x1, 635% x2 | same, with a key held or pressed | 79 |
| 944 | Floor Sweeping II | 5 | 880% x1 | same | 67 |
| 945 | Flow: Kick Down | 10 | 953% x1 | same | 95 |
| 948 | Death's Descent III | 15 | 1862% x1 | same, with a key held or pressed | 47 |
| 979 | Heart Aiming III | 30 | 1865% x2 | same | 76 |
| 998 | Ghost Greeting III | 9 | 1079% x2 | same | 112 |
| 1628 | Tragic Blade III | 10 | 595% x2, 1533% x2 | same | 158 |
| 1658 | Ninjutsu: Black Moonlight V | 22 | 4116% x2 | same | 136 |
| 1677 | Shuriken: Malice III | 4 | 1057% x2 | same | 30 |
| 1680 | Shuriken: Flight III | 8 | 744% x2, 1523% x2 | same | 127 |
| 1681 | Ninjutsu: Blade Spin | 15 | 1992% x2, 1046% x3 | same | 116 |
| 1687 | Boss Slaughter III | 10 | 740% x2 | same | 109 |
| 1700 | Beheading the Dead III | 20 | 2135% x2 | same, with a key held or pressed | 220 |
| 2078 | Covert: Cut Throat | 7 | 6330% x2 | same | 93 |
| 2079 | Hidden Dagger Jutsu | 15 | 5028% x2 | not explained | 159, 126 |
| 2754 | Ninjutsu: Sinew Cut | 30 | 839% x6, 1133% x3 | same, by its summon (kunoichicut_normal) | 111 |
| 2809 | Assassin's Trail | 20 | 1982% x2 | same, by its summon (kunoichialter_normal) | 85 |
| 2810 | Ninjutsu: Heart Snatch | 30 | 3112% x2 | same | 63 |
| 4030 | Shackle Target | 30 | 1988% x2 | same | 110 |
| 4031 | Ninjutsu: Ankle Splitter | 15 | 1560% x2, 3120% x2 | same | 143 |
| 4038 | Ghost Claw | 12 | 3140% x2, 4711% x2 | same | 258 |
| 4640 | Prime: Fox Claw III | 7 | 2460% x2, 4920% x2 | same | 111, 97 |
| 4643 | Prime: Fatal Blow III | 6 | 4565% x2 | same | 116 |
| 4646 | Prime: Tendon Cutter III | 9 | 2627% x2, 1840% x2, 1840% x2 | same, with a key held or pressed | 102, 87 |
| 4650 | Prime: Shadow Stomp IV | 6 | 8740% x2 | same | 136, 67 |
| 4654 | Prime: Shadow Clone IV | 8 | 7842% x2 | same | 92 |
| 4658 | Prime: Flash Slash IV | 12 | 6268% x2 | same, with a key held or pressed | 318 |
| 4659 | Prime: Shackles | 8 | 7774% x2 | same | 159, 119 |
| 4660 | Prime: Crescent Slash | 7 | 3611% x2 | same | 82, 67 |
| 4661 | Prime: Ankle Cutter | 7 | 2781% x2 | same | 112, 112 |
| 4662 | Prime: Shadow Explosion | 8 | 7030% x3 | same | 137 |
| 4663 | Prime: Danse Macabre | 11 | 5152% x2, 7484% x2 | not explained | 301, 301 |
| 4664 | Prime: Wheel of Wrath | 7 | 3368% x2, 3368% x2, 4032% x2, 10478% x2 | not explained | 141 |
| 6132 | Elvia: Melting Moon | 15 | 4699% x5 | same | 202 |

## Awakening: skills with damage

Frames at 60 per second with no attack speed bonus, each start played
to its end, with nothing cutting it.

| no | skill | cooldown | damage | hits check | full time of each start |
|---|---|---|---|---|---|
| 945 | Flow: Kick Down | 10 | 953% x1 | same | 95 |
| 2078 | Covert: Cut Throat | 7 | 6330% x2 | same | 93 |
| 2079 | Hidden Dagger Jutsu | 15 | 5028% x2 | not explained | 126, 159 |
| 2124 | Sah Spree of Sonan IV | 6 | 3865% x2, 3865% x2, 6626% x2 | same, with a key held or pressed | 276, 262 |
| 2127 | Wheel of Wrath III | 7 | 5022% x2 | same | 106 |
| 2128 | Halo | 7 | 4585% x2 | same | 197 |
| 2139 | Sah Chakram Training V | 0 | 2040% x1, 2040% x1, 2040% x1 | not explained | 282 |
| 2142 | Lunar Dash III | 4 | 2900% x1, 2900% x2 | same, with a key held or pressed | 264, 260, 2 |
| 2143 | Flow: Chakram Rise | 5 | 6306% x2 | same | 145 |
| 2144 | Danse Macabre | 6 | 2124% x2, 2124% x2 | same | 169 |
| 2148 | Lethal Spin Spree IV | 8 | 4246% x8 | same | 340, 363 |
| 2149 | Flow: Indignation | 8 | 8917% x2 | same | 255 |
| 2151 | Chain Crash: Sah Chakram | 8 | 5656% x4 | same | 175 |
| 2152 | Penumbral Blade | 6 | 3470% x2 | same | 210 |
| 2157 | Half Moon Slash IV | 3 | 2781% x1 | same, with every max used | 286 |
| 2158 | Lunatic Discus | 8 | 10055% x2 | same | 168 |
| 2159 | Flow: Pinwheel Fury | 8 | 3725% x8 | not explained | 284 |
| 2162 | Delighted Blast III | 6 | 1833% x2, 4067% x1, 4067% x1 | same, with a key held or pressed | 242 |
| 2754 | Ninjutsu: Sinew Cut | 30 | 839% x6, 1133% x3 | same, by its summon (kunoichicut_normal) | 111 |
| 2809 | Assassin's Trail | 20 | 1982% x2 | same, by its summon (kunoichialter_normal) | 85 |
| 2810 | Ninjutsu: Heart Snatch | 30 | 3112% x2 | same | 63 |
| 3101 | Absolute: Wind Slash | 0 | 2374% x1, 2374% x1, 2374% x1, 2374% x2, 2374% x1, 2374% x1, 2374% x1 | not explained | 140, 119 |
| 3103 | Absolute: Kunai Throw | 0 | 662% x1 | same | 50, 85, 50, 76 |
| 3104 | Absolute: Shuriken Throw | 0 | 822% x1 | same | 117, 75, 75 |
| 3105 | Absolute: Throwing Kick | 5 | 1080% x1, 1080% x2 | same, with a key held or pressed | 79 |
| 3106 | Absolute: Floor Sweeping | 5 | 1120% x1 | same | 67 |
| 3107 | Absolute: Death's Descent | 15 | 3724% x1 | same, with a key held or pressed | 47 |
| 3108 | Absolute: Fatal Blow | 6 | 3084% x1 | same | 140, 131 |
| 3109 | Absolute: Shadow Explosion | 12 | 2870% x1 | same, with every max used | 157 |
| 3110 | Absolute: Fox Claw | 7 | 509% x2, 3304% x2 | same | 107, 92 |
| 3111 | Absolute: Shadow Stomp | 6 | 4628% x2 | same | 136, 67 |
| 3112 | Absolute: Ankle Cutter | 7 | 864% x2 | same | 107, 97 |
| 3113 | Absolute: Crescent Slash | 7 | 825% x2 | same | 90, 68 |
| 3114 | Absolute: Heart Aiming | 20 | 2648% x2 | same | 76 |
| 3115 | Absolute: Flash Slash | 15 | 3116% x2 | same | 361, 361 |
| 3116 | Absolute: Shadow Clone | 10 | 3170% x2 | same | 92 |
| 3117 | Absolute: Ghost Greeting | 9 | 1635% x2 | same | 112 |
| 3118 | Absolute: Ground Thrust | 9 | 2250% x2 | same, with a key held or pressed | 28 |
| 3119 | Absolute: Shackles | 20 | 2224% x3 | same | 217 |
| 3120 | Absolute: Tragic Blade | 10 | 893% x2, 2300% x2 | same | 158 |
| 3121 | Absolute: Black Moonlight | 12 | 4746% x2 | same | 136 |
| 3123 | Absolute: Shadow Slash | 0 | 1648% x1 | same | 64 |
| 3124 | Absolute: Shuriken Malice | 4 | 2010% x2 | same | 30 |
| 3125 | Absolute: Shuriken Flight | 8 | 812% x2, 2100% x2 | same | 127 |
| 3126 | Absolute: Beheading the Dead | 18 | 2880% x2 | same | 220 |
| 3127 | Absolute: Tendon Cutter | 9 | 1431% x2, 1134% x2 | same, with a key held or pressed | 91, 103 |
| 3128 | Absolute: Blade Spin | 13 | 2912% x2, 1240% x3 | same | 116 |
| 3129 | Absolute: Boss Slaughter | 9 | 1978% x2 | same | 109 |
| 4030 | Shackle Target | 30 | 1988% x2 | same | 110 |
| 4031 | Ninjutsu: Ankle Splitter | 15 | 1560% x2, 3120% x2 | same | 143 |
| 4038 | Ghost Claw | 12 | 3140% x2, 4711% x2 | same | 258 |
| 6132 | Elvia: Melting Moon | 15 | 4699% x5 | same | 202 |
| 6453 | Moon Storm | 8 | 9919% x2 | same | 243, 239 |
