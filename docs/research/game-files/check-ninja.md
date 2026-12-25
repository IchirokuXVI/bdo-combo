# Game files against footage: Succession Ninja

Checked: 2026-12-23. Client 3554, EU install. The footage is from
2026-12-16 and 2026-12-18 (the owner's recordings S22 to S24 and later) and
2026 videos (S06, S12), so from older clients. Numbers come from
[`game_files_footage.py`](../../../scripts/research/game_files_footage.py).
Limit set by the plan: within 2 frames or 5% for at least 90% of the pairs.

## Result

**Newest: the owner's recordings pass (48 or 49 of 53), with one rule that a
separate recording confirmed; the videos do not (14 of 36).** See the last three
sections. What follows is in the order it was found.

First comparison, older footage only:

| compared | within 2 frames or 5% |
|---|---|
| 9 measured skills or stretches at up to 4 attack speeds, as the owner states the speed | 18 of 28 (64%) |
| the same with the +3% of the Succession passive, which our notes do not count | 21 of 28 (75%) |
| the same without Blade Spin, with one missing bonus fitted on the other skills | 23 of 24 (96%) |
| the same with Blade Spin | 23 of 28 (82%) |
| two video combos, pair by pair, at +57% and with the bonus | S06 9 of 20, S12 4 of 16 |
| the two combos in total | S06 525 frames for 538 measured; S12 470 for 464 |

## What the differences are

**A steady one: the character is faster than stated.** Every skill but Blade
Spin fits when attack speed is about 12 points higher and each piece costs 1
frame. The fit is not sharp: leaving one skill out moves it between +8 with
0.5 and +14 with 1.5. Fitted on seven skills, it predicts the eighth in 23 of
24 cases, so it is a real missing factor and not chance.

- 3 points of it are known: the passive Succession: Shadow of Darkness gives
  +3% in `buff.dbss`.
- The rest is unknown. It is not the level: the in-game tooltip confirms
  +15% for level 4 and +20% for level 5 ([`timing.md`](timing.md)). The game
  shows no total.

**Blade Spin into Fox Claw is not explained.** The files give 42 to 51 frames,
footage 33 to 44, in the owner's recording and in both videos. Its last piece
halves its speed from file frame 25 to 30. Leaving that out, or cutting the
piece at frame 28 in place of 32, comes close, but nothing in the files says
to do so. S28 is too slow there too.

**Longer than the files.** A measured pair can be longer, because a player
presses late. Shuriken Flight into Malice (41 and 42 for 29), Evasive Malice
into Blade Spin (29 and 30 for 24), Malice into Evasive Malice (8 and 9 for 1)
and one Decapitation into Moon Dive (57 for 48) may be that. It is not proven.

**Shorter than the files**, which a late press cannot explain, by 2 to 5
frames: Beheading's first hit into Malice, Fatal Blow into Shadow Slash and
Red Rain, Ghost Claw into Shuriken Flight (S12), Red Rain into Fox Claw (S12),
Fox Claw into its followers (S12), Cut Throat into Decapitation (S12),
Decapitation into Moon Dive (S12). The attack speed in the videos is not known.

## Adding or multiplying

Added 2026-12-23. The numbers above add all bonuses up. If the level
multiplies with the rest, less is missing. No missing bonus is used here;
only the frames per piece are fitted, on the other skills.

| rule | held-out skills | with Blade Spin |
|---|---|---|
| all added | 21 of 24 (88%), rms 2.6 frames | 21 of 28 (75%) |
| level × (100 + passives + buffs) | 21 of 24 (88%), rms 2.3 | 21 of 28 (75%) |
| passives × (100 + level + buffs) | 22 of 24 (92%), rms 2.2 | 22 of 28 (79%) |
| level × passives × buffs | 18 of 24 (75%), rms 2.7 | 18 of 28 (64%) |

Two ways of multiplying do slightly better than adding, but the differences
are too small, and four rules tried on the same 24 values cannot choose one.
The limit is still not passed with Blade Spin.

## The recording of 2026-12-23

Made to settle the two questions above
([`practice-game-files-2026-12-23.md`](../ninja-succession/practice-game-files-2026-12-23.md),
S36). Every number is fitted on the older recordings without Blade Spin and
then used on the new one, with 2 points less for the crystals taken out.
"Level × rest" = (100 + level) × (100 + passives + buffs).

| within 2 frames or 5% | bonuses added | level × rest |
|---|---|---|
| older recordings, as the files say | 24 of 28 | 23 of 28 |
| new recording, as the files say | 6 of 21 | 6 of 21 |
| both | 30 of 49 (61%) | 29 of 49 (59%) |
| older, Blade Spin's slow-down left out | 26 of 28 | 25 of 28 |
| new, the same | 16 of 21 | 18 of 21 |
| both, the same | 42 of 49 (86%) | 43 of 49 (88%) |

**Still not passed.** But the reasons are now few and known:

- **The time rule holds.** Red Rain (one piece) and Moon Dive (three pieces)
  are predicted within 1.4 frames in all three conditions.
- **Blade Spin: one speed change does not act.** The files halve the speed of
  its last piece from frame 25 to 30. Without that change, all four
  follow-ups fit in 10 (added) or 12 (level × rest) of 12 values. The ways out at frame 28 (Malice,
  Moon Dive) and 32 (Fox Claw, Red Rain) are real: Malice comes 3 to 6 frames
  earlier. Nothing in the record sets it apart from changes that do act in
  other skills, so **the reason is unknown** and it stays an exception made by
  hand. Other skills may have such a change too.
- **Shuriken Flight into Malice comes at frame 40, not 32.** The files allow
  it from 32 when Q is held and S is not. That was so in every try, yet it
  came at 44.9, 38.8 and 36.3; frame 40 gives 44.4, 39.5 and 36.8. The 41 and
  42 frames in the videos were therefore not a late press. Evasive Malice
  does use frame 32. Unknown why.
- **Level × rest** fits a little better than adding, on old and new data. It
  leaves about 5 points unexplained in place of about 9. Not proven.

## Looking for the reason

Both reasons were found later the same day: see the next section.

Client 3554, 2026-12-23. None of these explains the two pairs.
Counts without Shuriken Flight and without Blade Spin's slow-down; part 1c of
`game_files_footage.py`, the rest one-off checks.

| idea | result |
|---|---|
| lasting speed changes never act | no: without them Decapitation is 3 to 7 frames too long, as the files say it is within 2 |
| another piece is played for Blade Spin | no: skill 4707 has one first piece on foot, and one piece after it |
| the record of the slow-down is special | no: the same fields as 2,800 others |
| the extra frame counts per skill, not per piece | a little worse: 41 of 46 in place of 43 (level × rest), 40 in place of 42 (added) |
| no extra frame at all | 42 of 46 when bonuses are added, 38 of 46 with level × rest: not decided. The missing attack speed is 9 points (added, extra frame), 4 (level × rest, extra frame, or added, none) or 0 (level × rest, none, which fits worst) |

Ninja's pieces hold 39 lasting slow-downs to under 75% of the speed before.
In Succession only one has the shape of Blade Spin's (speed halved, a way out
2 or 3 frames later): Fatal Blow used in place, frame 26. Corrected: its way out
at 28 is for one skill Succession does not use here; all others leave at 25,
before the slow-down, so it cannot test this. In the videos, leaving out Blade Spin's
slow-down brings it from 9 or 10 frames off to 3 or 4; the number of pairs
within the limit stays 13 of 36.

## Frame Atlas, and the two reasons found

Checked 2026-12-23 against <https://atlas.marni.ac/> (S28), its build of
2026-09-13 for client 3444, Ninja and Kunoichi.

**It has the same data and the same gaps.** Compared at +42% attack speed: 15
pieces of the problem skills (8 of Ninja, 7 of Kunoichi: Blade Spin, Shuriken
Flight, Fatal Blow, Beheading, Fox Claw, Red Rain, Wheel of Wrath, Tendon
Cutter). Start, end, speed and speed changes are the same in all 15, and so are
all 21 times. Its page also makes Blade Spin too slow, and has no earlier way
out for Tendon Cutter or Wheel of Wrath. It gave two clues:

**1. Shuriken Flight into Malice: solved.** Frame Atlas lists a "disabled group"
for some ways out. We did not read that field. In Shuriken Flight it closes the
way at frame 32 for Malice and not for Evasive Malice, so Malice leaves at 40,
as measured. Now read ([`cancels.md`](cancels.md)).

**2. Blade Spin: a rule that fits.** Confirmed later the same day, see the next
section. Frame Atlas shows that some hits
freeze the attacker. Blade Spin's hit at frame 23 freezes for 0.10 s, and the
slow-down comes at frame 25, 0.04 s later. The rule tried: **a lasting speed
change that comes while a hit's freeze runs is lost.** It needs no exception
made by hand.

| within 2 frames or 5% | bonuses added | level × rest |
|---|---|---|
| all as in the files, Shuriken Flight corrected | 33 of 49 (67%) | 32 of 49 (65%) |
| with the rule, fitted on the older recordings without Blade Spin | **44 of 49 (90%)** | **45 of 49 (92%)** |
| the same, fitted on both recordings | 46 of 49 (94%) | 45 of 49 (92%) |

- The new recording alone: 18 and 20 of 21.
- Of the 139 pieces of Ninja's attack skills it changes 6 in the files. In
  Succession: Blade Spin (5 to 8 frames), Red Rain (2) and Smokescreen (2).
  Kunoichi: 5 of 163, none in the footage we have.
- Less attack speed is missing: with the 3 points of the passive and Shining
  Blade's 10 taken off, about 5 points (added) or 2 (level × rest) are left.
- **Limits of this result:** the rule was found by looking at Blade Spin, and
  only Blade Spin shows it clearly. Applying it to short speed changes as well is
  neither better nor worse at the exact hit frame, and worse with the freeze
  one display frame later, as Frame Atlas draws it (38 of 49).
- The two Ninja videos: 14 of 36, in place of 13. Blade Spin into Fox Claw is
  still 3 to 4 frames long there.

Counts: `game_files_footage.py`; the comparison with Frame Atlas and the list
of pieces were one-off checks.

## Blade Spin hitting nothing: the rule is confirmed

A second recording of 2026-12-23 (S37,
[`practice-game-files-2026-12-23.md`](../ninja-succession/practice-game-files-2026-12-23.md)).
Without a hit there is no freeze, so the slow-down should act. The two values
without buffs were predicted here before the recording was made; those with
Shadow Slash come from the same fit.

| Blade Spin into | buffs | when it hits | predicted without a hit | measured without a hit |
|---|---|---|---|---|
| Fox Claw | none | 42.2 | 50.3 to 50.8 | **51.4** |
| Fox Claw | Shadow Slash | 36.1 | 45.1 to 45.5 | **47.0** |
| Shuriken Malice | none | 36.7 | 41.6 to 42.1 | **42.4** |
| Shuriken Malice | Shadow Slash | 33.4 | 37.4 to 37.6 | **38.6** (one try) |

All four are within 2 frames or 5%. If the slow-down never acted, they would
have stayed at the times of the first column. So a skill can take **longer when it misses**:
the times of a combo depend on whether its attacks connect.

**All of the owner's recordings together: 48 of 53 (91%, added) and 49 of 53
(92%, level × rest). The limit is passed**, with no exception made by hand.

Still only shown with Blade Spin: no other measured skill has a lost change
worth more than 2 frames.

## The missing attack speed: Vell's Heart

2026-12-23: the owner wears Vell's Heart, +5% attack speed, on both
characters. With it every bonus is known (level, Shining Blade 10, Shadow of
Darkness 3, Vell's Heart 5, crystals, buffs) and none has to be fitted. That
they wore it in the older recordings (S22 to S24) is assumed.
All 53 times, with the pause rule; part 1d of `game_files_footage.py`:

| extra frames per piece | bonuses added | level × rest |
|---|---|---|
| 0 | 48 of 53, rms 1.7 | 26, rms 3.4 |
| 0.25 | 48, rms 1.4 | 33, rms 2.9 |
| **0.5** | **48 (91%), rms 1.3** | 41, rms 2.4 |
| 0.75 | 48, rms 1.5 | 46, rms 2.0 |
| 1 | 43, rms 1.9 | 48, rms 1.7 |

**The bonuses add up**, and no attack speed is missing. The sections above were
written before this was known: their "missing" points are this item.

**The five that still miss are all Blade Spin**, by 2 to 3 frames: four are
faster in the game than in the files, one (into Moon Dive, no buff) slower. So
attack speed alone cannot explain them, and the pause rule may not be exact.
The recordings of 2026-12-23 alone are at 22 of 25 (88%).

## The two videos with a Shining Vell's Heart

2026-12-23. The players of S06 and S12 have end-game gear, and the owner says a
Shining Vell's Heart gives +10% (`unverified`). Assumed for both: level 5 (20),
Shining Blade 10, Shadow of Darkness 3, crystals 2, Shadow Slash 15 and the
Fatal Blow add-on 10, all active the whole time; 0.5 extra frames per piece.
Part 2 of `game_files_footage.py`; the last column is a one-off run over totals
from +50% to +90%.

| video | Vell's Heart +5 (+65% in all) | Shining, +10 (+70% in all) | best at any total |
|---|---|---|---|
| S06 | 10 of 20 | 11 of 20 | 12 of 20 |
| S12 | 4 of 16 | **11 of 16** | 12 of 16, from about +71% |

It fits S12 much better and S06 hardly. Neither passes at any attack speed.
Four pairs are slower than the files in **both** videos, by almost the same
amount, and more attack speed only widens that:

| pair | files at +70% | S06, S12 |
|---|---|---|
| Evasive Malice, Blade Spin | 22.9 | 29, 30 |
| Shuriken Malice, Evasive Malice | 3.1 | 8, 9 |
| Black Moonlight, Ghost Claw | 33.4 | 37, 37 |
| Shuriken Flight, Shuriken Malice | 36.4 | 41, 42 |

Late presses, or a delay we do not read: not known. Blade Spin and Ghost Claw
are assumed to be cast from the quick slot. The last pair fits in the owner's
own recording, so there late presses are likely. To settle the first three: a
recording with the input log, 5 tries each, the follow-up pressed early.

## What is still open

- The two videos: 22 of 36 at best with a Shining Vell's Heart. Their gear,
  buffs and key presses are not known.
- Blade Spin: right to about 3 frames only.
- The extra time per piece: 0 to 0.75 frames fit equally often, 0.5 fits closest.
- Awakening has no footage.
