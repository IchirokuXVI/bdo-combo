# Game files against footage: Succession Ninja

Checked: 2026-12-23. Client 3554, EU install. The footage is from
2026-12-16 and 2026-12-18 (the owner's recordings S22 to S24 and later) and
2026 videos (S06, S12), so from older clients. Numbers come from
[`game_files_footage.py`](../../../scripts/research/game_files_footage.py).
Limit set by the plan: within 2 frames or 5% for at least 90% of the pairs.

## Result: the limit is not passed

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

## What to record

The owner's level cannot go below 4 and is 5 with food (owner, 2026-12-23).
That is fine: level 5 is a known +20%. The crystals are out, so the known
total is level 20, Shining Blade 10, Shadow of Darkness 3.

Setup as in S24: 60 FPS in game, input log, key overlay and skill icons
visible, Shift + F after each good try, the follow-up held early.

Two parts:

- **A, no buff.** Nothing from Shadow Slash, Ghost Claw or Ghost Greeting in
  the last 11 s, or from Fatal Blow in the last 13 s. No Z buff.
- **B, Shadow Slash** used just before each try, and nothing else.

| # | first skill | follow-up | tries in A and in B | what it shows |
|---|---|---|---|---|
| 1 | Red Rain (tap RMB) | Ninja Step | 5 | the real attack speed: one single piece |
| 2 | Moon Dive | Ninja Step | 5 | the same, with three pieces |
| 3 | Blade Spin | Fox Claw | 5 | the pair that does not fit |
| 4 | Blade Spin | Red Rain | 5 | the files give the same moment as Fox Claw |
| 5 | Blade Spin | Shuriken Malice | 5 | the files give about 9 frames **earlier** than Fox Claw |
| 6 | Blade Spin | Moon Dive | 5 | the same as Malice |
| 7 | Shuriken Flight | Malice, held early | 5 | whether the 41 frames in the videos were a late press |

If rows 3 to 6 all take the same time, the way out or the slow-down at frame
25 is read wrong. If 5 and 6 are faster, only the speed is wrong.

Also write down the names of the food, the guild and other buffs, and the
gear worn: an attack speed bonus on one of them can be looked up in the files.
