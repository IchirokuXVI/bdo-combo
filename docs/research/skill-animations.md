# How skill animations are timed

Checked: 2026-12-22, section 8 on 2026-12-23. Region: the game files' region is not stated by S28; the
patch notes are NA/EU, the frame rate tests are Korean. Patch: S28 was built
2026-09-13 (client 3444), before the 2026-10-08 stat rework and every later
class change.

General rules for every class: how long a skill takes, when it can be
cancelled, what attack speed does, and why some skills are faster after
others. Source ids: [`sources.md`](sources.md). Numbers marked `computed` come
from S28's timing engine through `../../scripts/research/frame-atlas-scan.js`
or, for single skills, from the same engine asked directly.

Times are frames at 60 per second, whatever the game's own frame rate.

## Summary

| question | answer | evidence |
|---|---|---|
| How long does a skill take? | It is a chain of animation pieces. Each has a start frame, an end frame and its own playback speed | S28, from the game's files |
| When can it be cancelled? | Each piece lists windows: from frame X, these skills are accepted. Specific skills often come before "anything" | S28 |
| What does attack speed do? | It divides the time: `time ÷ (1 + bonus)`. Pieces marked fixed speed and hit-stops do not change | S28; agrees with our own measurements (section 4) |
| Why is a skill faster in a string? | The previous skill can start it at a different piece, which skips the wind-up or plays faster | S28; Pearl Abyss's notes describe the same thing (S32) |
| Where are the times of each skill? | [Frame Atlas](https://atlas.marni.ac/) (S28): every class, with an attack speed slider | |

## 1. How long a skill takes

```
piece time = (end frame - start frame) × 2 ÷ piece speed ÷ (1 + attack speed) + hit-stops
skill time = sum of the pieces played before the next skill is accepted
```

The files count 30 frames per second, hence the × 2. This formula is
`computed`: we read it off the engine's answers, S28 does not print it. It
leaves out short speed changes inside a piece, which many pieces have.

Example, Ninjutsu: Decapitation (skill 2811) with no attack speed:

| piece | frames in the file | speed | time |
|---|---|---|---|
| 1 | 20 to 40 | 1.2 | 20 × 2 ÷ 1.2 = 33.3 |
| 2 | 126 to 140 | 1.2 | 14 × 2 ÷ 1.2 = 23.3 |
| 3 | 0 to 32, where any skill is accepted | 1.1 | 49.7 (58.2 without its speed changes) |
| total | | | 106.3 |

So the length of the animation file is not the length of the skill: pieces
start late, stop early and play faster or slower. A list of file lengths
(S29) cannot be used as skill times.

Over all 32 classes (`computed`):

| item | value |
|---|---|
| Damaging skills | 2297, of which 1940 could be timed |
| Time until free, no attack speed: 5% / 25% / median / 75% / 95% | 26 / 45 / 66 / 98 / 189 frames |
| Pieces with a speed other than 1 | 13401 of 20830 (64%); 90% lie between 0.9 and 2 |
| Pieces with a hit-stop or a short speed change | 9480 (46%) |

"Free" is our word: the first frame that accepts movement, any skill, or a
group of 10 or more skills. A skill nobody interrupts can play on longer.

## 2. When a skill can be cancelled

| rule | detail | source |
|---|---|---|
| Windows | From a given frame, a piece accepts a given list of skills. Three layers are common: some named skills first, then any skill, then movement | S28 |
| Emergency escape (V) | Accepted at any frame, except in pieces marked as locked | S28 |
| Damage happens at set frames | Cancel before a hit's frame and that hit does not happen | S28; our S20 lost hits this way |
| Windows scale too | Attack speed moves a window earlier by the same division | S28 |
| Conditions | Some windows also need a buff, stance, resource or learned skill | S28 |
| Pressing early | The next skill can be pressed before its window and comes out when it opens | S17, one Ninja guide; not checked for other classes |

| item (`computed`) | value |
|---|---|
| Skills with a named cancel before they are free | 1169 of 1940 (60%) |
| Frames that cancel saves, median | 15 |
| Of those, skills whose last hit is lost by cancelling at the first chance | 280 (24%) |

The last row is the trap for a combo builder: the earliest cancel is not
always the best one.

## 3. What attack speed does

| rule | detail | source |
|---|---|---|
| It divides | +50% attack speed makes a skill take 1 ÷ 1.5 = 67% of the time, not 50% | S28 |
| Three kinds | Each piece follows attack speed, casting speed or movement speed. Dosa, Maegu, Nova, Sage, Valkyrie, Witch, Wizard and Woosa use casting speed; Berserker, Maehwa, Musa, Sorceress and Tamer have both; the rest use attack speed | S28 |
| Some pieces ignore it | 2515 of 20830 pieces (12%) have a fixed speed | S28, `computed` |
| Hit-stops ignore it | Their length is in real time | S28 |
| Levels 1 to 5 | +5%, +9%, +12%, +15%, +20% | S30, 2022-05-31, a mirror of the notes; `unverified` since |
| Sources add up, to a cap | Buffs, levels and add-ons together give at most +150% (250% in all); slows at most -50% | S31: test server 2021-12, console 2021-05 and 2022-01; current PC cap `unverified` |

What +50% does to the 1940 timed skills (`computed`):

| effect | skills |
|---|---|
| Full gain | 1614 (83%) |
| Partial gain: a fixed piece or a hit-stop | 233 (12%) |
| No gain | 93 (5%) |

Each extra point is worth less than the one before: from +0% to +20% saves
17% of the time, from +40% to +60% saves 12.5%.

## 4. Check against our own measurements

The owner's recordings (S23, S24) measured the same skills without knowledge
of S28. S28's time to "any skill" at the owner's estimated totals (+32% with
no buff, +47% with Shadow Slash) against the measured medians:

| skill | S28 at +32% | measured | off | S28 at +47% | measured | off |
|---|---|---|---|---|---|---|
| Fox Claw | 61.2 | 59.7 | +2.5% | 54.9 | 53.9 | +1.9% |
| Moon Dive | 65.3 | 63.2 | +3.3% | 58.6 | 56.9 | +3.0% |
| Beheading the Dead | 87.9 | 85.0 | +3.4% | 81.9 | 78.5 | +4.3% |
| Decapitation | 80.5 | 76.9 | +4.7% | 72.3 | 70.3 | +2.8% |
| Dark Frenzy | 158.4 | 150.3 | +5.4% | 142.4 | 136.6 | +4.2% |
| Black Moonlight | 64.4 | 60.4 | +6.6% | 57.8 | none | |
| Red Rain | 95.7 | 87.6 | +9.2% | 85.9 | 79.6 | +7.9% |
| Blade Spin | 51.5 | 41.5 | +24% | 46.3 | 35.2 | +32% |

- Seven of eight skills are within 10%, five of them within 6%. In this table S28
  is always the slower one. The character having more attack speed than the owner's
  estimate would explain part of that; it is not proven.
- Blade Spin does not match and we do not know why. It was cast from a quick
  slot, which may start it at another piece. **Do not take S28's times as
  exact without a check in game.**
- It explains an open finding. Beheading the Dead gained less from Shadow
  Slash than division predicts (measured × 0.923, division × 0.898). S28
  marks its last piece as fixed speed, which gives × 0.932.

## 5. Skills that are faster after other skills

The files give one skill several starting pieces. Which one plays depends on
the skill before it, or on moving. There are three ways to gain time:

| way | example |
|---|---|
| Skip the wind-up: start the same animation later | Ankle Cutter normally starts at frame 10, but at frame 17 after Shadow Slash or Fatal Blow |
| Play a different, shorter piece | Shadow Stomp after Ghost Step: 37 frames instead of 105 |
| Cut the end of the first skill | Section 2: the first skill gets shorter, not the second |

Pearl Abyss describes the same system. On 2026-04-30 it removed from
Maehwa's Frostfeint "the combo that increases execution speed after certain
skills" and raised its base speed instead (S32). So these links are written
per skill and a patch can remove them.

`computed`, counting only entries that keep the same number of hits:

| item | value |
|---|---|
| Skills with a faster start after some other skill | 724 of 1940 (37%) |
| Frames saved: 25% / median / 75% | 10 / 18 / 32 |
| Share of the skill's time saved, median | 25% |

One or two of the largest per class, no attack speed. "After" names up to
three of the skills that lead there; S28 lists the rest. None was checked in
game. Same hit count does not prove same damage.

| class | skill | normal | faster | after |
|---|---|---|---|---|
| Agent | Prime: Obsidian Powder | 142 | 110 | Prime: Last Words, Prime: Bulletstorm, Prime: Death Ring |
| Archer | Spear of Sylvia | 117 | 60 | Uproot, Radiant Explosion, Piercing Light |
| Berserker | Prime: Fearsome Tyrant | 131 | 53 | Undertaker |
| Berserker | Seismic Blast | 80 | 34 | Time to Rock, Blasting, Ground Lifting |
| Corsair | Crow's Mark | 114 | 54 | Close Quarters: Basic, Close Quarters: Suppress, Surface-slicer Patraca |
| Dark Knight | Grip of Grudge | 63 | 49 | Soul Snatch, Cluster of Despair |
| Deadeye | Iron Blackjack | 202 | 127 | Gunslinger's Entrance, Doom 'N Gloom |
| Dosa | Fire: Blaze | 175 | 72 | Misty Steps, Wood: Bend, Wood: Stake |
| Drakania | Markthanan's Scale | 306 | 203 | Markthanan's Dominion |
| Guardian | Gate Crasher | 164 | 88 | Fierce Disdain, Avalanche Strike |
| Hashashin | Ridge Reaver | 155 | 49 | Sand Warp, Mirage, Aal's Dominion |
| Kunoichi, Ninja | Shadow Stomp | 105 | 37 | Ninja Evasion, Ghost Step, Kunai Throw |
| Lahn | Pendulum Kick | 78 | 38 | Flow: Pendulum Kick, Blooming Nether Flower, Berated Ghost |
| Maegu | Foxflare Fling | 216 | 63 | Flower Shroud, Spirited Away |
| Maehwa | Divider | 71 | 42 | Forward Roll, Slice |
| Musa | Mountain Divide | 157 | 45 | Retaliation, Backstep Slash, Ultimate: Gale |
| Mystic | Raging Wind | 98 | 45 | Dragon Strike |
| Nova | Command: Fianchetto | 130 | 54 | Vengeful Star, Command: Frozen Darkness |
| Ranger | Binding Arrow | 89 | 53 | Bow Skill, Evasive Explosion Shot, Squall Shot |
| Sage | Flow: Judgment | 218 | 122 | Electrify, Spear Bolt, Enlightening Bolt |
| Scholar | Home Run | 109 | 77 | Hammer Throw |
| Seraph | Sacra: Impelling Thrust | 75 | 31 | Bladewall, Vanguard Chase, Gallows Grip |
| Shai | Eat This! | 155 | 125 | Tuck-and-Roll, Hop, Try This! |
| Sorceress | Blade of Darkness | 95 | 45 | Swirling Darkness, Turn-back Slash, Soul Harvest |
| Striker | Wolf's Explosive Fangs | 102 | 49 | Wolf's Fang |
| Tamer | Dark Gaoler | 149 | 42 | Bolt Wave, Flash: Stance Shift, Soaring Kick |
| Valkyrie | Gladius Gloriae | 159 | 50 | Just Counter, Shining Dash, Breath of Elion |
| Warrior | Spinning Slash | 69 | 43 | Shield Push, Kick, Charging Thrust |
| Witch, Wizard | Prime: Lightning Storm: Strike | 159 | 67 | Lightning Chain, Mana Absorption |
| Woosa | Sagoonja: Orchid | 149 | 42 | Kaleidoscope Swirl, Stormfall |
| Wukong | Tormenting Spike | 136 | 77 | Upheaval, Buddha's Finger |

## 6. The game's own frame rate matters

One Korean player timed the same combos at several frame rates (S33). Less
time than at 60 FPS:

| class | date | 144 FPS | 240 FPS |
|---|---|---|---|
| Succession Musa | 2024-04-16 | 16.8% | 18.2% |
| Awakening Ranger | 2024-04-16 | 16.1% | 19.0% |
| Succession Valkyrie | 2024-04-17 | 4.1% | 4.9% |
| Succession Ninja | 2024-04 | 9.2% | 10.5% |
| Awakening Ninja | before the 2024-06 hit count patch | 17.5% | 18.6% |
| Awakening Ninja | after it | 3.4% | 3.7% |
| Succession Dark Knight | before | 17.5% | 21.1% |
| Succession Dark Knight | after | 1.4% | 2.4% |

On 2024-11-18 the same player found 3.6% at 120 FPS, 6.0% at 240 and 5.6% at
500: no gain above 240. The attack speed used is not stated. We found no
statement by Pearl Abyss on this, and no test from 2025 or 2026. S28 does not
model it, so its times may be a few percent off for a given computer.

## 7. Times per class

`computed`, no attack speed, frames until free. Divide by (1 + bonus) for
skills with no fixed piece. `fixed` is the share of the class's pieces that
ignore attack speed; `faster after` counts skills with a faster start
(section 5).

| class | damaging skills | timed | 25% | median | 75% | fixed | faster after |
|---|---|---|---|---|---|---|---|
| Agent | 51 | 43 | 62 | 76 | 92 | 5% | 17 |
| Archer | 58 | 54 | 50 | 72 | 94 | 11% | 10 |
| Berserker | 77 | 51 | 42 | 72 | 113 | 23% | 16 |
| Corsair | 81 | 69 | 49 | 77 | 113 | 23% | 39 |
| Dark Knight | 82 | 76 | 39 | 52 | 68 | 15% | 9 |
| Deadeye | 47 | 37 | 71 | 96 | 145 | 4% | 27 |
| Dosa | 70 | 67 | 73 | 102 | 162 | 5% | 39 |
| Drakania | 81 | 73 | 51 | 66 | 97 | 4% | 45 |
| Guardian | 80 | 68 | 70 | 79 | 126 | 11% | 31 |
| Hashashin | 67 | 60 | 55 | 95 | 155 | 15% | 25 |
| Kunoichi | 79 | 60 | 35 | 47 | 76 | 11% | 14 |
| Lahn | 78 | 67 | 47 | 66 | 87 | 12% | 13 |
| Maegu | 72 | 70 | 50 | 89 | 103 | 2% | 46 |
| Maehwa | 91 | 87 | 30 | 46 | 62 | 8% | 14 |
| Musa | 91 | 86 | 32 | 46 | 62 | 5% | 16 |
| Mystic | 82 | 70 | 36 | 50 | 68 | 5% | 21 |
| Ninja | 81 | 60 | 40 | 48 | 66 | 12% | 21 |
| Nova | 80 | 79 | 57 | 89 | 107 | 14% | 42 |
| Ranger | 72 | 41 | 52 | 58 | 72 | 9% | 15 |
| Sage | 62 | 60 | 81 | 118 | 183 | 8% | 27 |
| Scholar | 50 | 39 | 54 | 72 | 105 | 14% | 15 |
| Seraph | 62 | 55 | 45 | 80 | 98 | 10% | 23 |
| Shai | 16 | 13 | 76 | 124 | 155 | 10% | 5 |
| Sorceress | 78 | 56 | 40 | 54 | 65 | 9% | 10 |
| Striker | 84 | 73 | 37 | 47 | 63 | 10% | 12 |
| Tamer | 85 | 56 | 33 | 52 | 79 | 35% | 11 |
| Valkyrie | 82 | 73 | 42 | 50 | 83 | 27% | 23 |
| Warrior | 77 | 66 | 40 | 55 | 82 | 21% | 22 |
| Witch | 80 | 60 | 60 | 102 | 139 | 9% | 23 |
| Wizard | 82 | 60 | 52 | 91 | 137 | 11% | 21 |
| Woosa | 73 | 71 | 50 | 87 | 126 | 16% | 53 |
| Wukong | 46 | 40 | 52 | 73 | 135 | 8% | 19 |

A slow median does not mean a slow class: it counts every skill once,
Succession and Awakening together, at the start used from standing.

## 8. Frame Atlas itself, and getting the data ourselves

Checked 2026-12-23.

| question | finding | evidence |
|---|---|---|
| Open source? | No sign of it. No repository link, licence or author on the site; GitHub code and repository searches for its address and engine name find nothing. Its compiled engine can be downloaded, its source cannot | S28 |
| Widely used? | Unknown, no sign of it. Web and GitHub searches found no page that mentions it. Discord cannot be searched. The earliest certificate we found for the address is from 2026-09-01 | S28, crt.sh |
| Where is the data from? | The game client's `.paac` "action chart" files. Notes left in its engine describe decoding the condition codes from the shared player file and from the client's own condition code, on the clients of 2026-08-26 and 2026-09-02 | S28 |
| Only from files? | Mostly. A comment in its pages says some ends come from recordings, where the action measured longer | S28 |
| How does it work? | One data file per class (Ninja: 8 MB) lists each piece's start, end, speed, speed kind, hits, cancel windows and conditions. An engine written in Rust, run in the browser, turns that into times at the chosen attack speed | S28 |
| Current? | No. Built for client 3444; S34 already reads client 3537 | S28, S34 |

Can we read the same files?

| step | state | source |
|---|---|---|
| Open the game's `.paz` archives | Solved by several open tools | S34 |
| Read the `.paac` structure | Solved: 8,088 of 8,104 files of client 3537, the 33 class files among them, read to their last byte | S34 |
| Link actions to animations and skill numbers | Solved | S34 |
| Start frame, end frame and speed of a piece | **Not solved in the open.** Known for the old client 1784; S34 lists their place in current files as an open question | S34 |
| Cancel windows and their conditions | Structure read, most fields unnamed. S28 decoded nearly all conditions, but does not publish how | S34, S28 |
| Turn it into times | Section 1's formula, then the short speed changes | S28 |

So the data can be had, as S28 shows, but the timing fields would have to be
worked out by us. S28's published values could serve to check the result.

The NA/EU Operational Policy lists, among the acts punished with a permanent
restriction, "extracting information that has not been disclosed by the
Company" (S35, section 5, "Data Manipulation and Extraction"). It does not
say whether reading one's own installed files counts. We did not open the
game's files. Timing skills from recordings (S23, S24) does not read them.

## Limits

- Almost everything here rests on one site. S28 does not name its author or
  licence. Section 8 says where its data comes from. We link to it and did
  not copy its data.
- 357 of 2297 damaging skills have no time: our script could not follow them
  to a point where they are free.
- We only follow a skill's automatic path. Held keys, extra presses and
  Black Spirit's Rage are not covered.
- Frame sheets of other classes exist (S66, found 2026-12-25) and are not used
  here: [community-dps-sheets.md](community-dps-sheets.md). Searching for tests
  of attack speed levels on PC gave nothing usable beyond S01, S18 and S28.

## Open questions

- Why Blade Spin is a quarter to a third faster in the owner's recording than
  in S28.
- What the owner's real total attack speed is. A skill with no fixed piece,
  timed in game, would give it: S28's time at +0% divided by the measured one.
- Whether S28 will be rebuilt for the patches since 2026-09-13.
- Whether its author allows the data to be used in the app, and who to ask.
- Whether to read the game's files ourselves, given S35.
- How frame rate changes skill times today.
