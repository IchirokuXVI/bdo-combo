# What a skill gains from its own buffs

Checked: 2027-01-01. Client 3569, EU install. Region: NA/EU. Skill data:
`game-skills.json` of every class and spec. For
[decision 0099](../../../specs/decisions/0099-a-skill-gains-from-its-own-buffs.md).

## Effect on the best combo of 10 s

`computed` with a one-off script that runs the app's generator ("Most damage", no waits,
the parameters of a first visit) before and after the rule. "Same combo" is the best combo
from before, scored again. "New search" is what the generator finds now; where it is lower
than the same combo, the search dropped a better combo on the way.

| class and spec | before, `%/s` | same combo | gain | new search |
|---|---|---|---|---|
| Dosa Succession | 70757 | 72894 | +2137, 3.02% | the same combo |
| Striker Succession | 91677 | 93436 | +1759, 1.92% | another, 92732 |
| Wizard Awakening | 72409 | 73776 | +1367, 1.89% | another, 74163 |
| Guardian Awakening | 73540 | 74780 | +1240, 1.69% | another, 74780 |
| Woosa Awakening | 70789 | 71754 | +964, 1.36% | another, 72559 |
| Berserker Succession | 96072 | 97276 | +1204, 1.25% | another, 97509 |
| Berserker Awakening | 103090 | 104114 | +1024, 0.99% | another, 100038 |
| Warrior Succession | 86286 | 87104 | +818, 0.95% | another, 87086 |
| Maegu Awakening | 78990 | 79729 | +739, 0.94% | the same combo |
| Guardian Succession | 76348 | 77048 | +701, 0.92% | the same combo |
| Corsair Succession | 92273 | 93114 | +841, 0.91% | another, 94235 |
| Nova Succession | 91347 | 92176 | +829, 0.91% | the same combo |
| Hashashin Awakening | 85452 | 86161 | +709, 0.83% | the same combo |
| Lahn Awakening | 78705 | 79345 | +641, 0.81% | the same combo |
| Mystic Succession | 88237 | 88954 | +717, 0.81% | the same combo |
| Maegu Succession | 80337 | 80973 | +636, 0.79% | another, 80973 |
| Corsair Awakening | 85327 | 85988 | +661, 0.77% | another, 86305 |
| Warrior Awakening | 97237 | 97937 | +700, 0.72% | the same combo |
| Shai Talent | 74702 | 75205 | +504, 0.67% | the same combo |
| Ranger Awakening | 102180 | 102848 | +668, 0.65% | another, 103312 |
| Dark Knight Awakening | 71265 | 71721 | +456, 0.64% | another, 71721 |
| Agent Awakening | 87325 | 87880 | +555, 0.64% | the same combo |
| Scholar Ascension | 82342 | 82847 | +504, 0.61% | the same combo |
| Ninja Succession | 110203 | 110864 | +661, 0.60% | another, 111982 |
| Musa Succession | 94374 | 94933 | +559, 0.59% | the same combo |
| Valkyrie Awakening | 96860 | 97424 | +564, 0.58% | the same combo |
| Tamer Awakening | 106091 | 106692 | +602, 0.57% | the same combo |
| Sorceress Awakening | 81005 | 81456 | +451, 0.56% | the same combo |
| Mystic Awakening | 84700 | 85142 | +442, 0.52% | the same combo |
| Hashashin Succession | 93768 | 94252 | +484, 0.52% | the same combo |
| Maehwa Awakening | 101177 | 101677 | +500, 0.49% | the same combo |
| Deadeye Ascension | 80231 | 80625 | +394, 0.49% | the same combo |
| Wukong Ascension | 93008 | 93463 | +455, 0.49% | the same combo |
| Kunoichi Awakening | 101222 | 101711 | +489, 0.48% | another, 101454 |
| Woosa Succession | 72064 | 72401 | +337, 0.47% | another, 72628 |
| Striker Awakening | 103603 | 104083 | +481, 0.46% | the same combo |
| Seraph Ascension | 97771 | 98221 | +450, 0.46% | the same combo |
| Sorceress Succession | 99434 | 99889 | +455, 0.46% | another, 99902 |
| Dark Knight Succession | 83472 | 83843 | +371, 0.44% | another, 83560 |
| Sage Succession | 69126 | 69422 | +295, 0.43% | the same combo |
| Archer Ascension | 123860 | 124344 | +485, 0.39% | the same combo |
| Valkyrie Succession | 90380 | 90731 | +351, 0.39% | the same combo |
| Drakania Succession | 77396 | 77696 | +300, 0.39% | another, 77837 |
| Musa Awakening | 106810 | 107161 | +351, 0.33% | the same combo |
| Dosa Awakening | 62770 | 62968 | +198, 0.32% | another, 63292 |
| Nova Awakening | 94400 | 94655 | +255, 0.27% | the same combo |
| Tamer Succession | 107598 | 107870 | +271, 0.25% | the same combo |
| Lahn Succession | 75405 | 75591 | +186, 0.25% | the same combo |
| Kunoichi Succession | 106691 | 106948 | +257, 0.24% | another, 106678 |
| Ninja Awakening | 101473 | 101711 | +239, 0.24% | another, 100840 |
| Ranger Succession | 92234 | 92439 | +205, 0.22% | the same combo |
| Sage Awakening | 90022 | 90203 | +182, 0.20% | another, 90203 |
| Drakania Awakening | 75960 | 76108 | +148, 0.19% | the same combo |
| Maehwa Succession | 91851 | 91980 | +129, 0.14% | the same combo |
| Agent Succession | 87041 | 87041 | +0, 0.00% | the same combo |
| Witch Awakening | 62064 | 62064 | +0, 0.00% | the same combo |
| Witch Succession | 91678 | 91678 | +0, 0.00% | the same combo |
| Wizard Succession | 89003 | 89003 | +0, 0.00% | another, 88920 |

The app's scorer and the generator's gave the same damage and length on 1651 combos: the best
of before and after, and their skills in random orders.

The generator's time, one search at a time, the faster of two runs: Dosa Succession 8.4 s before and 6.4 s
after, Berserker Awakening 12.7 and 13.7, Kunoichi Succession 12.8 and 16.2, Agent Succession 7.4 and 8.1.

## Effect on how fast a combo must be

A debuff that each hit gives now lasts from the last of them, about 1.1 s longer for Prime: Beheading the Dead. The loop of
Succession Ninja in [dps-method.md](../../../specs/dps-method.md), "Succession Ninja", kept its debuff only from 45% to 46%
attack speed, with 0.026 s to spare at step 8; now from 17% to 46%.

## Skills that gain nothing from their own buffs

The data does not say which of their hits does what, or which hit gives the buff.

| why | skills that give a damage buff |
|---|---|
| `summons` | 9167 Wraithfire (Agent Awakening); 4851 Sunfall (Archer Ascension); 2162 Delighted Blast III (Kunoichi Awakening); 2809 Assassin's Trail (Kunoichi Awakening, Kunoichi Succession); 6198 Absolute: Realm of Anguish (Sage Awakening, Sage Succession); 6312 Enlightening Bolt III (Sage Awakening); 2565 Ultimate Crush IV (Striker Awakening); 6458 Autumn Blaze (Striker Awakening); 1967 Wave of Light (Valkyrie Awakening); 2166 Toxic Flood (Witch Awakening); 2182 Equilibrium Break IV (Witch Awakening); 2212 Lava Field (Wizard Awakening); 2242 Hellfire IV (Wizard Awakening); 7688 Soul Cleanse (Woosa Awakening); 9647 Heaven's Pivot III (Wukong Ascension) |
| `hits_under` | 5910 Accel: Royal Fencing: Fleche (Nova Awakening); 7401 Accel: Frozen Ring (Nova Awakening); 1238 Heuklang: Lightning of Earth (Tamer Awakening, Tamer Succession); 1303 Heuklang: Trample (Tamer Awakening, Tamer Succession); 9603 Strike 'Em! (Wukong Ascension) |
| `hits_check` is "NOT EXPLAINED" | 8922 Absolute: Gunslinger's Entrance (Deadeye Ascension); 8941 Absolute: Hell's Spread (Deadeye Ascension); 9052 Rainin' Bullets (Deadeye Ascension) |
| a buff marked `unsure`; their other buffs count | 2896 Absolute: Frenzied Destroyer (Berserker Awakening); 2802 Rising Dragon IV (Mystic Awakening); 3061 Absolute: Hidden Claw (Mystic Awakening); 5886 Royal Fencing: Attack V (Nova Awakening); 5859 Queen's Gambit (Nova Succession); 5958 Prime: Stamma's Mate IV (Nova Succession); 5964 Prime: Fianchetto III (Nova Succession); 5967 Prime: Entangling Icy Thorns III (Nova Succession); 5969 Prime: Frozen Darkness (Nova Succession); 5970 Prime: Frozen Earth (Nova Succession); 5974 Prime: Star's Call (Nova Succession); 5975 Prime: Swooping Ring (Nova Succession); 5999 Prime: Storming Star (Nova Succession); 1871 Kamasylven Sword Training V (Ranger Awakening); 1722 Greatsword Training V (Warrior Awakening); 4070 Prime: Take Down (Warrior Succession) |

## Buffs the tooltip gives "on hits" and no hit lists

Marked `on_hit`; before, they counted as given with the use. Dosa Succession 8714, 8715, 8719, 8722 and 8725;
Hashashin 5516; Kunoichi and Ninja 3117; Maehwa Succession 4181; Tamer Awakening 2555; Wukong 9512, 9517, 9572 and 9627.
