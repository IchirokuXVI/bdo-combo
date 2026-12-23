# How much buffs and stats raise PvE damage

Checked: 2026-12-23. Region: NA/EU, with official notes from the Global Lab,
Asia and Korea where named. Patch: live as of 2026-12-22; the damage system
is the one of 2025-07-24, with the AP values of 2026-08-13.

**Re-check after the large update of 2026-12-31** (see the end).

Findings, not decisions. The choice they led to is
[decision 0053](../../../specs/decisions/0053-turning-buffs-into-damage.md).
Our numbers come from
[`damage_formula.py`](../../../scripts/research/damage_formula.py) (`check`,
`tables`, `inputs`, `example`) and are `computed`. S numbers are in
[`sources.md`](../sources.md).

Labels: **official**, **tested** (measured in the game, method known),
**repeated** (stated without a test), **disputed**, **owner** (what the project owner knows from
playing, told 2026-12-23, S58), **assumption** (ours),
**unknown**.

## Summary

- A hit does the skill's percent of **your AP minus the monster's damage
  reduction**. Critical hits and back, down or air attacks then multiply it.
- Each zone has an **AP cap**. AP over it counts for only 5%. So what AP +20
  is worth depends on where you stand: about **+8%** just under the cap, about
  **+0.4%** over it, and more than 8% for a player who is weak for the zone.
- **Monster DP -20** takes a flat 20 off the monster. The cap does not touch
  it: **+7 to 8%** in a zone that suits you, also over the cap.
- **Critical damage +10%** is about **+3.6%** on a skill that always crits.
- **Critical rate** is worth nothing on a skill that already reaches 100%, and
  about **+25%** for +30% on a skill with no bonus of its own.
- **Back attack damage +10%** is about **+5.2%** with 75% of the hits from
  behind. **Down and air damage** add almost nothing in PvE: those hits hardly
  ever happen outside a few zones, mainly Star's End.
- AP and monster DP add up with each other. That group, critical hits and
  back/down/air multiply.
- The largest unknown is not a multiplier. It is **whether the player is over
  the zone's cap**. AP and zone are the two inputs worth asking for.

How sure: the formula's shape is **tested** and we checked it again: 533 of
556 measured values within 1%. Those tests are from 2022 and 2023. The 2025
overhaul is **official** and kept the shape, but we found no public test made
after it.

## The formula

```
total AP = AP + extra AP against monsters + extra AP against the species
net AP   = min(total AP, cap) + 5% x (total AP over the cap)
           - (monster damage reduction - debuffs)
if total AP - (reduction - debuffs) < floor x total AP:
    net AP = floor x total AP                     (floor: 5% or 2%, disputed)

damage = net AP x skill percent
         x critical factor   (2.0 + critical damage + all special attack)
         x special factor    (1.5 back or down, 2.0 air + own bonus
                              + all special attack)
```

Averaged over many hits: critical factor = `1 + p x (critical damage - 1)`
with `p = min(1, your rate + the skill's own bonus)`; special factor =
`1 + share of such hits x (multiplier - 1)`.

The skill's percent multiplies everything, so **a buff raises every skill by
the same share**, apart from critical rate (depends on the skill's own bonus)
and back, down and air (depend on the hit).

## Evidence, part by part

| Part | Finding | Label | Who and how | Who disagrees |
|---|---|---|---|---|
| Skill percent | Damage is proportional to it; 100% is the same for every class | tested | S41: many skills on the Global Lab with damage numbers on. Independent: S20, tooltip percent against the combat analyzer | nobody found |
| AP minus reduction | 1 AP = 1 point before the skill's percent | tested | S41 and S42: lowest and highest hit at each AP, 23 zones and Turos. S43 has the same model | S47 leaves the reduction out. Its author calls the threshold an assumption, and the measurements contradict it (below) |
| Hidden AP | Not a separate kind. Displayed, bracket, buff and gear AP all count the same | tested | S41 | older guides that weigh it differently, which S41 tested and rejected |
| AP brackets | Displayed AP decides two bonuses: bonus AP, and extra AP against monsters (+8 for each AP from 310, **+16 from 401**) | official | S50 (2025), S51 (2026-08-13) | nobody |
| Do AP buffs move the bracket? | No: the displayed AP stays, the total rises | tested before 2025; owner for today | S41, S58 | nobody |
| Extra AP against monsters | Plain AP, counts under the cap | tested; official that the caps are for total AP | S41, S50 | nobody |
| Extra AP against species | Since 2025-07-24 it applies in full; before, a random part was lost | official | S49. The older test (S41) found 70% to 100% of it; the note says "up to 20%" was lost | the loss was 15% on average by the test; it no longer matters |
| Is species AP capped? | Announced for the overhaul: yes | disputed | Announced (S52), used by S46 and S54 | S55 still says it ignores the cap, which was right before 2025 (S41). We follow the announcement |
| Monster reduction | A flat number, called DP in tooltips; from 1560 to 2325 in the zones used here | tested, and used by S46 | S41: values in the game's data matched blind tests in two zones | current values come from S46 alone; no public test |
| AP cap | A limit for each zone; the official table lists 46 | official | S50 | nobody |
| Over the cap | 5% of the excess counts, 50% for some named monsters and bosses | official | S50, S49 | older guides say 0%, 30% or 70%, true for their time (S41, S43) |
| Least damage | Under the reduction, a hit does a small share of the AP | disputed | **5%** tested (S41, S43, and our check). **2%** in S46 and S47 | we found no source for 2%. It may have changed in 2025. It only matters in a zone too strong for the player |
| Critical hit | x2.0, plus critical damage | official, tested | S48; S41 with nine values of critical damage | nobody |
| Back, down | x1.5, plus their own bonus | official, tested | S48, S41 | nobody |
| Air, counter | x2.0 | official | S48 | nobody |
| Speed attack | x1.5 | official | S48 | nobody |
| Critical with back/down/air | Multiply | tested | S41; also in S46 and S47 | nobody |
| Back with down or air | Only one applies to a hit | tested, old | S41 | S47 allows both in the mix but not over 100% together |
| Damage roll | A few AP up or down on each hit | tested | S41; species AP no longer rolls (S49) | S20 saw no spread at all on training dummies |
| Accuracy | Accuracy rate is gone: 1% became 4 accuracy. What a point is worth in PvE is **unknown** | official for the change | S49 | S46 has a formula for it, switched off. No PvE test after 2025 found |

**How many sources is this really?** Two tests: S41 with S42 (one team), and
S43 (another author, same model; we cannot rule out that they shared data).
S54, S55 and the copies of S41 on Scribd repeat them. S46 and S47 use the same
thresholds, so they count as one source for zone values. S45 worked out the
PvP formula separately and found the same shape with other multipliers.

### Our check against measurements

From `damage_formula.py check`, on
[`measurements.json`](measurements.json) (Global Lab, 2022 to early 2023).

| Test | Values | Within 1 point | Within 1% | Worst miss |
|---|---|---|---|---|
| Turos, damage at 33 AP values, 280 to 668 | 66 | 61 | 64 | 4.7% |
| Turos, monster DP -35, nothing adjusted | 54 | 49 | 50 | 5.4% |
| 23 zones, each value predicted from the zone's other rows | 556 | 497 | 533 | 13.6% |
| Critical damage, nine bonuses on seven hits | 63 | 63 | 63 | under 0.1% |

- In the third test the zone's reduction and cap are worked out without the
  value being predicted. In the first, they were found by the testers on that
  same data; the second then uses them unchanged.
- The 23 misses are in 7 zones, 11 of them in one (Giants in Elvia). Some sit
  at the edge of a zone's range, where no other row shows the cap. We did not
  find the cause of the rest.
- **Subtracted or not:** from 422 to 453 AP at Turos the measured damage rose
  78%. Subtracting the reduction gives 77%; not subtracting it gives 7%.
- **The two calculators:** both agree on critical, back and down, and on caps.
  They disagree on AP +20 for a median player at Hermesia: +8.2% (S46) against
  +0.9% (S47). The measurements side with S46. Both formulas were read from
  the public page code, which is exact; we did not record a series of outputs.

## What each buff is worth

Total AP is what the official recommendations pair with the displayed AP
(S51): 380 with 1770, 405 with 2220, 420 with 2570. "Too weak" means the
player is under the monster's reduction and does only the least damage.

**AP +20**, melee or all AP (typed AP counts only for skills of its type):

| Player | Orbita (cap 1800) | Zephyros (2010) | Hermesia (2250) | Event Horizon (2600) |
|---|---|---|---|---|
| low (380), 1770 | +9.5% | too weak | too weak | too weak |
| median (405), 2220 | +0.4% | +0.4% | **+8.2%** | too weak |
| high (420), 2570 | +0.4% | +0.4% | +0.3% | +8.2% |

**Monster DP -20:**

| Player | Orbita (cap 1800) | Zephyros (2010) | Hermesia (2250) | Event Horizon (2600) |
|---|---|---|---|---|
| low (380), 1770 | +9.5% | too weak | too weak | too weak |
| median (405), 2220 | +7.7% | +8.0% | **+8.2%** | too weak |
| high (420), 2570 | +7.2% | +7.5% | +6.9% | +8.2% |

**AP +20 and monster DP -20 together:**

| Player | Orbita (cap 1800) | Zephyros (2010) | Hermesia (2250) | Event Horizon (2600) |
|---|---|---|---|---|
| low (380), 1770 | +19.0% | too weak | too weak | too weak |
| median (405), 2220 | +8.0% | +8.4% | **+16.3%** | too weak |
| high (420), 2570 | +7.5% | +7.8% | +7.2% | +16.3% |

The recommended AP is 30 under the cap. So in the zone meant for a player,
only the first 30 AP of buffs count in full: a second AP +20 adds about 4%.

**Critical**, with a rate of 63% and critical damage of 279.5%. This does not
depend on AP or zone.

| Buff | Skill with no bonus of its own | Own +25% | Own +50% or more |
|---|---|---|---|
| Critical rate +10% | +8.4% | +7.0% | 0% |
| Critical rate +20% | +16.8% | +8.4% | 0% |
| Critical rate +30% | +25.3% | +8.4% | 0% |
| Critical damage +5% | +1.5% | +1.7% | +1.8% |
| Critical damage +10% | +3.0% | +3.4% | +3.6% |
| Critical damage +20% | +5.9% | +6.8% | +7.2% |

Rate over 100% is lost. Of the 3705 skills with damage in our tooltip files
(32 classes, every spec), 48% have +50% or more of their own.

**Back, down and air**, with +10% already on the gear:

| Buff | On a hit of that kind | With 75% back hits |
|---|---|---|
| Back +5% | +3.1% | +2.6% |
| Back +10% | +6.2% | +5.2% |
| Back +15% | +9.4% | +7.8% |
| Down +5% | +3.1% | - |
| Down +10% | +6.2% | - |
| Down +15% | +9.4% | - |
| Air +5% | +2.4% | - |
| Air +10% | +4.8% | - |
| Air +15% | +7.1% | - |
| All special attack +2%, always critical | | +1.8% |

How often they apply in PvE:

- **Back: very common** (owner). No measured share was found, in English or
  Korean (searched 2026-12-23). The only number is the **80%** that the
  calculator of S47 starts with, its author's choice. S59 says that in most
  zones you can keep landing them by positioning. The owner chose
  **75%**, and finds it a bit high. It depends on the class and the zone: not
  all are as easy to hit from behind.
- **Down and air: almost never** (owner), except in a few zones, mainly
  Star's End, where the monsters are knocked down after certain steps. We use
  0%, and show the gain "on such a hit" for those zones.
- The rules (S41): back needs a standing target hit from behind; down and air
  need the skill to say so and the target to be down or in the air.

### Default for a user who enters nothing

A median player in the zone recommended for them (Hermesia):

| Buff | Default |
|---|---|
| AP +20 | +8% |
| Monster DP -20 | +8% |
| Critical damage +10% | +3.0% to +3.6%, by the skill's own rate |
| Critical rate +30% | +25%, +8% or 0%, by the skill's own rate |
| Back +10% | +5.2% (assumes 75% of the hits) |
| Down or air +10% | 0%; in a zone where they happen, +6.2% or +4.8% on such a hit |

## How they combine

| Together | Rule | Label |
|---|---|---|
| AP buffs, species AP, monster DP debuffs | Add up. AP stops at the cap, debuffs do not | tested |
| That group x critical x back/down/air | Multiply | tested |
| Critical damage from gear, a skill and an add-on | Add up inside the critical factor | official |
| Critical damage +10% and +15%, both from skills | Only the higher applies | official (S49) |
| Back damage from a skill and from an add-on | Both apply | official (S49) |
| All special attack with one kind | Both apply | official (S49) |
| Monster DP: two skills with the same "All DP" debuff | Do not stack | tested, old (S42); owner for today |
| Monster DP: a skill's and an add-on's | Stack | tested, old (S42); owner for today. S55 says they do not; we follow the test and the owner |
| Monster DP: "all" and "magic" or "melee" | Stack | tested, old (S42) |
| The same add-on effect on two skills | Only renews the time | official (S53) |

**Worked example.** Median player, 2220 AP, Hermesia (reduction 1975, cap
2250), a skill that always crits, 75% of the hits from behind:

```
AP +20 and monster DP -20     (2240 - 1955) / (2220 - 1975) = 285 / 245 = 1.163
critical damage +20%          2.995 / 2.795                             = 1.072
back attack damage +10%       (1 + 0.75 x 0.7) / (1 + 0.75 x 0.6)       = 1.052
all of them                   1.163 x 1.072 x 1.052                     = 1.311
```

So +31%. Adding the four single gains gives +29%; treating AP and DP as two
multipliers gives +32%.

**Attack speed** is not in this formula. It changes how many hits fit in a
second, so it would multiply with everything here. Our times already get
shorter with it: a damage bonus for attack speed would count it twice.

## Buffs and debuffs that exist

Skills, from the `skill-tooltips.json` files (32 classes, every spec). The
number is how many tooltip lines say it; the same skill counts once in each
spec that has it.

| Effect | Usual values | Lines | In the formula |
|---|---|---|---|
| All AP, for some seconds | +10 to +32, most often +20 | 186 | net AP |
| Melee, magic or ranged AP, for some seconds | +6 to +35, most often +20 | 42 | net AP, that type only |
| Monster damage reduction | -20 most often; -5 to -25 | 353 | net AP |
| Monster magic damage reduction | -20, -15 | 24 | net AP, magic skills only |
| Critical rate, for some seconds | +20% to +100%, most often +30% | 152 | critical |
| Critical damage | +10%, +15%, +20% | 7 | critical |
| Down attack damage | +5%, +10%, +15%; one +70% for 1 s | 27 | down |
| Air attack damage | +2.5% to +15% | 10 | air |
| Back attack damage | +10%, +15% | 4 | back |
| All special attack damage | +2% | 6 | critical and special |
| Skill damage | +10% | 2 | multiplies, for the named skill |
| Attack or casting speed | +5% to +30% | about 200 | our times |
| Accuracy | +20 to +80 | 53 | unknown |
| Bleeding, burning, poison, pain | fixed amounts over time | not counted | separate from this formula; not studied |

Add-ons that touch damage (S56): critical rate +30%, critical damage +5%,
back, down and air damage +5%, monster DP -20, attack speed +10%, accuracy
+20, monster evasion -20, 100 bleeding damage. **No add-on gives AP** now; the
ones for AP against monsters were removed in 2025 (S50).

Gear, food, crystals and elixirs give the same stats and enter the same places.

## Which inputs matter

How much a buff's value moves when one input goes over a realistic range
(`damage_formula.py inputs`):

| Rank | Input | Range | Effect |
|---|---|---|---|
| 1 | Total AP against the zone's cap | 2100 to 2400 at Hermesia | AP +20: from +16% to +0.4%. Monster DP -20: from +16% to +7% |
| 2 | Critical rate | 40% to 100% | Critical rate +30%: from +31% to 0%. Critical damage +10%: from +2.3% to +3.6% |
| 3 | Share of back hits | 0% to 100% | Back +10%: from 0% to +6.2% |
| 4 | Zone, at its recommended AP | Orbita to Event Horizon | AP +20: +9.5% to +8.2% |
| 5 | Critical damage | 230% to 330% | Critical damage +10%: +4.3% to +3.0% |
| 6 | Own back damage | +0% to +40% | Back +10%: +6.7% to +5.3% |

**Fewest fields: total AP and zone.** They only work as a pair. Critical rate
is a fair third, for skills with no bonus of their own. The rest can stay at
the default.

## A typical player

| Input | Value | Label and source |
|---|---|---|
| Displayed AP | 405 | Median, S44, 2026-12-23 |
| Displayed DP | 480 | Median, S44; not used for damage |
| Total AP against monsters | 2220 | **Assumption**: the total that S51 pairs with 405. The game's brackets give 1466 of it (405 + 253 + 808); the rest is gear, crystals and buffs |
| Zone | Hermesia, reduction 1975, cap 2250 | **Assumption**: the zone S51 recommends for 405 |
| Critical rate | 63% | **Assumption**: S01, one community sheet; no median found |
| Critical damage | 279.5% | **Assumption**: S01 and S03; no median found |
| Own back, down, air damage | +10% | **Assumption** |
| Back hits | 75% | **Assumption**, chosen by the owner on 2026-12-23; S47 starts with 80% |
| Down and air hits | 0%, except in zones such as Star's End | Owner |

What the medians are: AP and DP as shown on the character, from **76,067
logged grinding sessions** over four full weeks on Garmoth. Sessions are
counted, not players, so who grinds more counts more. The people who log there
chose to, so the true median of all players is probably lower. How much is
unknown.

## Unknown

- Any public in-game test of the formula since 2025-07-24.
- The least damage: 5% or 2%.
- What accuracy is worth in PvE.
- The exact share of back hits, and of down hits at Star's End.
- Medians for critical rate, critical damage and total AP.
- Whether typed and general monster DP debuffs still stack since 2025.

## Tests to record in the game

**None is planned.** The owner decided on 2026-12-23 to use the current values
and not record: it takes long and is not needed. Test 2 may be done after the
update of 2026-12-31. The list stays for anyone who wants to do it.

**Answered by the owner on 2026-12-23, no recording needed:** 1 (AP buffs do
not move the displayed AP), 3 (over the cap AP +20 still adds a little, but
next to nothing), 4 (monster DP from a skill and from an add-on stack, from two
skills they do not), 7 (hard to test; the official 1.5 and 2.0 are kept) and
most of 10. Their rows stay out of the table; the numbers of the others are
unchanged.

Damage numbers or the combat analyzer on, chat and other names hidden. Use one
skill with a single hit and one monster type for all, and write down total AP,
zone and active buffs. A roll moves a hit by a few AP, so 20 hits are enough.

| # | Question | Do this | Tries | Expected |
|---|---|---|---|---|
| 2 | AP under the cap | A zone where total AP is 30 to 100 under the cap; normal hits from the front, without and with AP +20 | 20 each | +20 / (AP - reduction), about +8% |
| 5 | Critical damage | Normal and critical hits, without and with a critical damage buff | 20 each | critical / normal = 2 + your bonus |
| 6 | Do critical and back multiply? | Normal, critical, back, critical and back, on a standing target | 10 each | the last = the two factors multiplied |
| 8 | Least damage | A monster whose reduction is over your total AP | 10 | 5% or 2% of AP x skill percent |
| 9 | Accuracy | A hard zone, without and with accuracy +60; count misses or weak hits | 200 each | unknown |
| 10 | Exact share of back hits | Normal grinding, one class, three runs of two minutes with back attack text or the combat analyzer visible | 3 | unknown; differs by class and zone |

Do 2 first: it is the one check of AP after the 2025 overhaul, and monster DP
uses the same subtraction. Then 10. The others change little.

## After the update of 2026-12-31

Check these again in the patch notes and the calculators, and date this file
anew:

- monster reduction, AP cap and recommended AP of each zone, and new zones;
- the bonus AP and extra AP tables;
- the 5% over the cap, and the multipliers of critical, back, down and air;
- the values of skill buffs, debuffs and add-ons;
- the medians on Garmoth, once players have settled.

## Not read

- Class Discord servers, where newer tests may be: they need an account.
- Videos: none with a stated method was found.
