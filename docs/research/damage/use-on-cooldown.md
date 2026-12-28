# What a skill still does when it is used on cooldown

Checked: 2026-12-27. Region: NA/EU. Patch: 2026-12-24 (client 3561).
Need N4 of [`specs/class-mechanics.md`](../../../specs/class-mechanics.md): "Damage reduced during cooldown" in a tooltip
gives no figure. The figures below are the share that is **left**, for PvE.

## Where the figures come from

| Source | What it is | How sure |
|---|---|---|
| owner | the owner's tests, on the pages of Musa Succession, both Kunoichi and Striker Awakening | our own test: wins |
| S71 | the class sheets multiply the damage on cooldown by a figure | a player's claim; most do not say how it was measured |
| S231 | official patch notes, mostly 2025-02-13: "Reduced damage by X% when used during cooldown" | official, but it only gives **the most that can be left**, see below |

**What the notes' figure means.** It is taken from the damage on cooldown as it was before that patch, not from the full damage.
Proof: the notes take 37.9% from Prime: Rising Storm, which would leave 62.1%, and the owner measured 34%. So it did about 55% before
(0.621 x 0.55 = 0.34). Prime: Carver, the same way: 44.4% off on 2026-07-02, 40% measured. A skill can so be below `100 - X`, never above.

**The game's files do not have it.** In the skill scripts of client 3561 the call is `COOLTIME_DAM()`, 642 times, with no value: it only
prints "Damage reduced during cooldown". The attack of such a use is one of its own (pieces with `Cool` in their name, with a line number
after those of the tooltip), so the server knows its damage and the client does not. Only a test or a player's figure can give it.

## Shares

"At most" rows are from the notes alone. They are not safe to count with, but they are enough to say that a use on cooldown is **not** worth it.

| spec | skill | left | source |
|---|---|---|---|
| Agent Succession | 7988 Prime: Mozambique Drill | attack 1 100%, attack 2 30% | S71 (no crit on cooldown since 2026-08-06, S231) |
| Corsair, both | 6704 Pirate's Life For Me | 30% | S71 |
| Maegu Awakening | 7347 Twirling Rhapsody, 7353 Foxflare Fleche, 7365 Foxflare Ambush | 50% each | S71 |
| Maehwa Succession | 4677 Prime: Carver, 6782 Red: Carver | 33% | S71; at most 32.1% by S231 |
| Maehwa Succession | 4680 Prime: Blind Thrust | 47% | S71 |
| Maehwa Succession | 4687 Prime: Decapitation, 6792 Red: Decapitation | 37% | S71; at most 61% by S231. The normal damage went up on 2026-09-17 and the one on cooldown did not, so 34% if the 37% is older (computed) |
| Maehwa Succession | 4689 Prime: Petal Swirl | 30% | S71; at most 70.5% by S231. In the same way 27% if older (computed) |
| Musa Succession | 4758 Prime: Blooming | 42% | owner |
| Musa Succession | 1465 Rising Storm: Blaze, 4755 Prime: Gale | 60% | owner |
| Musa Succession | 4762 Prime: Cyclone Slash 58.5%, 4744 Prime: Divider 45%, 4756 Prime: Carver 40%, 4752 Prime: Rising Storm 34% | | owner |
| Ninja Succession | 4720 Prime: Fox Claw | 60% of the 4 hits that S71 counts: 9 396% | S71, S01 |
| Nova Awakening | 5913 Royal Fencing: Lunge | 40% | S71 |
| Ranger Awakening | 1885 Breezy Blade | 80% | S71 |
| Ranger Awakening | 1860 Wailing Wind, 1888 Waltz of Wind | 100%: "same DPS on CD" | S71, tab of 2026-04-30. The tooltip says "damage reduced", so doubtful |
| Sage Awakening | 6336 Shock Relay | 60% (a "40% penalty") | S71 |
| Sage Awakening | 6332 Lightning Surge | 70% | S71 |
| Tamer Succession | 4505 Prime: Jolt Wave | 55% | S71 |
| Berserker Succession | 5429 Prime: Beastly Wind Slash | at most 60% | S231 2025-02-13 |
| Berserker Succession | 5421 Prime: Frenzied Destroyer | no crit bonus; the damage is not known | S231 2025-02-13 |
| Berserker Awakening | 1826 Blasting 50%, 1829 Ground Lifting 69%, 1848 Flame Pummel 56% | at most | S231 2025-02-13 |
| Deadeye | 8918 Dust Devil | at most 48.6% | S231 |
| Dosa Succession | 8714 Prime: Cloudveil | at most 54% | S231 |
| Lahn Awakening | 3279 Furor 69.6%, 3289 Tailspin 79.1% | at most | S231 2025-02-13 |
| Sorceress Succession | 4594 Prime: Dark Flame | at most 62.6% | S231 2025-02-13 |
| Striker Awakening | 2579 Endless Explosion | 60% | owner (2026-12-28) |
| Striker Awakening | 2643 Fallout | at most 75.8% | S231 |
| Tamer Succession | 4497 Prime: Void Lightning | at most 41.7% | S231 2025-02-13 |
| Tamer Awakening | 2555 Echo 76.7%, 1916 Beast Rampage and 1937 Flow: Intimidation 58.7% | at most | S231 2025-02-13 |
| Valkyrie Awakening | 1957 Purificatione 84.1%, 1966 Sacrum Ferit 76.7% | at most | S231 2025-02-13 |
| Warrior Awakening | 1768 Merciless | at most 55.9% | S231 2025-02-13 |

## What is lost besides the damage

A tooltip marks it line by line with "(Nullified during cooldown)": buffs, debuffs, recovery, crit bonus, extra attacks, and for
Striker's Fallout the use of a Martial Spirit Shard. The app drops them too: buffs and extra attacks always, a critical bonus by the `crit` of the row in
[`class-mechanics.json`](class-mechanics.json), which `research_data.py` asks for.

**In the app** since 2026-12-28: every row above with a share of its own. Not the "at most" rows.

## No figure anywhere

The notes say "reduced" without a number, and no sheet has one: Kunoichi's Crescent Slash and Ankle Cutter (2025-04-17), Mystic's
Tidal Burst and Rapid Stream (2025-04-24), Striker's Prime: Knee Hammer, Prime: Somersault and Prime: Wolf's Fang (2025-04-30), Ranger's Rushing Wind
and Prime: Tearing Arrow, Witch's Prime: Multiple Magic Arrows, Woosa's Nether Blast, Tamer's Legendary Beast Dance and Skybound
Stab, Berserker's Prime: Fierce Strike in Beast Form. The app keeps its rule for these: a use on cooldown is not offered.
