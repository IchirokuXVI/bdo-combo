# Succession Ninja: freestyle footage

Checked: 2026-12-14. Region: NA/EU. Mode: PvE.
Patch: footage published 2026-01-22 (S06), 2026-10-06 (S12) and 2025-12-28
(S13). S06 says its boss fight was recorded about six months before
publishing. S13 is recorded on the Korean client, not NA/EU.

Everything here is `measured` by us from video. Sources:
[`../sources.md`](../sources.md). Method and its limits are the tracker
method of [`frame-measurements.md`](frame-measurements.md).

## What the freestyle chapters contain

| source | chapter | time | content | measured |
|---|---|---|---|---|
| S06 | Freestyle, repositioning | 1:24 to 1:55 | Text over blurred footage: the author uses no set combo, freestyles by the priority list, and saves damaging repositioning skills (Cut Throat, Moon Dive, Decapitation) for when monsters turn | No; nothing to time |
| S06 | Pig | 1:55 to 3:45 | One continuous fight against Golden Pig King, 106.9 s of skill use | Yes, below |
| S13 | whole video | 0:09 to 2:17 | One continuous fight against Golden Pig King, 127.2 s of skill use | Yes, see "S13" below |
| S15 | whole video | 2:37 to 3:14 | A 37.5 s freestyle sequence at training dummies | Yes, see "S15" below |
| S12 | Freestyling | 24:36 to 25:53 | Talk at training dummies | See "S12" below |
| S12 | Strings | 25:53 to 28:36 | Talk with short demonstrations of the named strings | See "S12" below |

## S06: Golden Pig King fight

Read from the skill tracker at 30 samples per second, from the first skill
(video time 1:56.0) to the last (3:42.9). Times are seconds from the first
skill, to the nearest 0.03 s.

Limits:

- Decapitation has no tracker icon and is not in the sequence table. The
  quick slot bar at the bottom of the screen shows it: 4 uses, at 11.4,
  73.1, 89.2 and 107.6 s into the fight (sampled 10 times per second).
- Two tracker icons with a 7 s cooldown could not be named (candidates:
  Dark Frenzy, Ankle Cutter, Crescent Slash). They are used twice each.
- A skill used during its own cooldown is not seen. This affects Shadow
  Slash, Fox Claw and Fatal Blow, which the tooltip allows on cooldown.
- One fight, one player.

Totals: 177 tracked skill uses in 106.9 s, 1.66 per second.

### Which skills are used most, and which are used as soon as they are ready

`max_possible` is how many uses fit in the fight if the skill were pressed
the instant it came off cooldown. `idle` is the time a skill sat ready
before it was used again.

| skill | cooldown_s | uses | max_possible | reuses_within_1s | reuses_within_2s | reuses | median_idle_s |
|---|---|---|---|---|---|---|---|
| Shuriken Malice | 4 | 23 | 27 | 17 | 22 | 22 | 0.8 |
| Shadow Slash | 3 | 18 | 36 | 3 | 8 | 17 | 2.1 |
| Fatal Blow | 6 | 15 | 18 | 5 | 11 | 14 | 1.6 |
| Fox Claw | 6 | 14 | 18 | 5 | 8 | 13 | 1.8 |
| Cut Throat | 7 | 13 | 16 | 7 | 9 | 12 | 0.8 |
| Shuriken Flight | 7 | 11 | 16 | 1 | 7 | 10 | 1.8 |
| Evasive Shuriken Malice | 7 | 11 | 16 | 2 | 7 | 10 | 1.5 |
| Red Rain | 8 | 11 | 14 | 5 | 7 | 10 | 1.2 |
| Blade Spin | 10 | 10 | 11 | 3 | 8 | 9 | 1.2 |
| Black Moonlight | 10 | 10 | 11 | 3 | 6 | 9 | 1.4 |
| Beheading the Dead | 10 | 9 | 11 | 2 | 4 | 8 | 2.3 |
| Ghost Claw | 12 | 8 | 9 | 2 | 2 | 7 | 3.0 |
| Heart Aiming | 10 | 7 | 11 | 0 | 0 | 6 | 6.8 |
| Shadow Stomp | 6 | 5 | 18 | 0 | 0 | 4 | 8.9 |
| Smokescreen | 10 | 4 | 11 | 0 | 0 | 3 | 8.8 |
| Moon Dive | 12 | 4 | 9 | 0 | 0 | 3 | 12.8 |
| Unidentified 7 s skill A | 7 | 2 | 16 | 0 | 0 | 1 | 18.0 |
| Unidentified 7 s skill B | 7 | 2 | 16 | 0 | 0 | 1 | 14.1 |

Reading of the table:

| group | skills | evidence |
|---|---|---|
| Used as soon as ready | Shuriken Malice, Cut Throat | Median idle 0.8 s. Malice: 17 of 22 reuses within 1 s, all 22 within 2 s |
| Used nearly on cooldown | Blade Spin, Black Moonlight, Red Rain, Evasive Shuriken Malice, Fatal Blow, Fox Claw, Shuriken Flight | Median idle 1.2 to 1.8 s; 9 to 15 of the possible 11 to 18 uses |
| Used most of the time, with slack | Beheading the Dead, Ghost Claw | Median idle 2.3 to 3.0 s, but 8 or 9 of the possible 9 to 11 uses |
| Used when the situation calls for it | Heart Aiming, Shadow Stomp, Smokescreen, Moon Dive, the two unidentified skills | Never reused within 2 s of coming ready. These are the cancel, reposition and utility skills |
| Filler and setup | Shadow Slash | 18 uses of a possible 36. 7 of them directly before Heart Aiming, which needs it |

The four big 10 s skills (Blade Spin, Black Moonlight, Beheading the Dead,
Red Rain at 8 s) are each used 9 to 11 times: almost every cooldown.

### Which skills follow one another

Consecutive tracked uses. A pair is listed when it occurs at least 3 times.

| first | second | times | share_of_first | share_of_second |
|---|---|---|---|---|
| Shadow Slash | Heart Aiming | 7 | 7/18 | 7/7 |
| Shuriken Malice | Fatal Blow | 6 | 6/23 | 6/15 |
| Cut Throat | Shuriken Malice | 5 | 5/13 | 5/23 |
| Shadow Stomp | Cut Throat | 5 | 5/5 | 5/13 |
| Fox Claw | Beheading the Dead | 5 | 5/14 | 5/9 |
| Blade Spin | Fox Claw | 4 | 4/10 | 4/14 |
| Fox Claw | Black Moonlight | 4 | 4/14 | 4/10 |
| Red Rain | Fox Claw | 4 | 4/11 | 4/14 |
| Fatal Blow | Shadow Slash | 4 | 4/15 | 4/18 |
| Heart Aiming | Evasive Shuriken Malice | 4 | 4/7 | 4/11 |
| Evasive Shuriken Malice | Shadow Stomp | 4 | 4/11 | 4/5 |
| Fatal Blow | Blade Spin | 3 | 3/15 | 3/10 |
| Heart Aiming | Shuriken Malice | 3 | 3/7 | 3/23 |
| Shuriken Malice | Evasive Shuriken Malice | 3 | 3/23 | 3/11 |
| Blade Spin | Shuriken Flight | 3 | 3/10 | 3/11 |
| Shadow Slash | Black Moonlight | 3 | 3/18 | 3/10 |
| Black Moonlight | Shuriken Malice | 3 | 3/10 | 3/23 |
| Fatal Blow | Red Rain | 3 | 3/15 | 3/11 |
| Cut Throat | Shuriken Flight | 3 | 3/13 | 3/11 |
| Shuriken Malice | Blade Spin | 3 | 3/23 | 3/10 |
| Cut Throat | Ghost Claw | 3 | 3/13 | 3/8 |

Fixed links (one skill always, or almost always, next to another):

| link | times | meaning |
|---|---|---|
| Heart Aiming is always preceded by Shadow Slash | 7 of 7 | The tooltip requires it |
| Heart Aiming is always followed by Evasive Malice or Malice | 7 of 7 (4 and 3) | The cancel that makes Heart Aiming worth using |
| Shadow Stomp is always followed by Cut Throat | 5 of 5 | A repositioning pair |
| Shadow Stomp is preceded by Evasive Malice | 4 of 5 | Same |
| Fox Claw is followed by Beheading the Dead or Black Moonlight | 9 of 14 (5 and 4) | Fox Claw's two flows. The two 10 s skills take turns behind the 6 s Fox Claw |
| Moon Dive is followed by Smokescreen | 2 of 4 | The end-lag cancel |

Longer chains that repeat:

| chain | times |
|---|---|
| Shadow Slash, Heart Aiming, Evasive Malice | 4 |
| Evasive Malice, Shadow Stomp, Cut Throat | 4 |
| Shadow Slash, Heart Aiming, Malice | 3 |
| Black Moonlight, Malice, Fatal Blow | 3 |
| Shadow Slash, Heart Aiming, Evasive Malice, Shadow Stomp, Cut Throat | 3 |
| the same five, then Malice | 2 |

Compared with the written burst combo (B1 in [`combos.md`](combos.md)):

- The fight opens with the burst combo's skills in a different order (first
  7.4 s: Shadow Slash, Cut Throat, Malice, Fatal Blow, Blade Spin, Fox Claw,
  Black Moonlight, Ghost Claw, Shuriken Flight, Shadow Slash, Heart Aiming,
  Malice, Evasive Malice, Smokescreen, Beheading, Moon Dive, Red Rain).
- Pieces of B1 survive as pairs: Blade Spin into Fox Claw into Black
  Moonlight, Shadow Slash into Heart Aiming into Evasive Malice, Shadow
  Stomp into Cut Throat, Moon Dive into Smokescreen.
- Malice into Evasive Malice, the DPS sheet's top entry, is rare here: 3 of
  23 Malice uses. Malice is most often followed by Fatal Blow (6).
- No sequence longer than five skills repeats. After the opening the fight
  is not a loop.

The full sequence is at the end of this file.

## S12: string demonstrations

The Freestyling chapter (24:36 to 25:53) is talk with no sustained skill use.
The Strings chapter has short demonstrations at training dummies. They were
found with a coarse pass (3 samples per second over 24:36 to 28:36) and then
read from the tracker at 60 frames per second. Frame counts are start to
start, ±1 frame. Decapitation, Moon Dive, Heart Aiming and Ghost Claw have no
icon on this player's tracker.

### Malice, Evasive Malice, Shadow Stomp, Cut Throat

Shown repeatedly between 25:42 and 26:58, in whole or in part. The author says
Malice has half the cooldown of "these other three skills", so a second
Malice fits before the three come back together. The footage shows which
three: Evasive Shuriken Malice (7 s), Shadow Stomp (6 s) and Cut Throat
(7 s). This is the same chain S06 uses in the boss fight above.

| video_time | malice_to_evasive | evasive_to_stomp | stomp_to_cut_throat |
|---|---|---|---|
| 25:42 | 12 | 27 | 26 |
| 26:16 | 8 | not shown | not shown |
| 26:30 | not read | not read (Malice to Shadow Stomp: 36) | 26 |
| 26:39 | 9 | 27 | 26 |
| 26:48 | 12 | 28 | 26 |
| 26:58 | 9 | 27 | 26 |

| skill and situation | measured_frames | sheet_frames | sheet_row | finding |
|---|---|---|---|---|
| Shuriken Malice, cancelled by Evasive | 8 to 12 | 3 | T01 | Same as in this player's combo clip (9) and in S06 (8). A third player, S13 below, does reach 3 |
| Evasive Shuriken Malice, followed by Shadow Stomp | 27 to 28 | 20 | T17 | Same as before Blade Spin (29 to 30). Evasive Malice takes about 27 to 30 frames whatever follows |
| Shadow Stomp, followed by Cut Throat | 26 | 21 | T27 | 5 frames slower than the sheet and than the combo clips (21 to 22). Unhurried demonstration |

### Smokescreen after Decapitation and Moon Dive

Shown at 27:37. Only Smokescreen and the Fatal Blow after it are tracked:
Smokescreen to Fatal Blow is 15 frames (S06 combo: 14; sheet: 11).

### Red Rain opener, then Beheading, Black Moonlight and Blade Spin

Shown from 27:53. The author's point: the three 10 s skills are used
together and come back together.

| # | skill | start_frame | frames_to_next | sheet_frames | sheet_row |
|---|---|---|---|---|---|
| 1 | Shadow Slash | 64 | 11 | 10 | T31 |
| 2 | Fatal Blow | 75 | 11 | 12 | T09 |
| 3 | Red Rain | 86 | 80 | 75 | T22 |
| 4 | Evasive Shuriken Malice | 166 | 33 | 20 | T17 |
| 5 | Blade Spin | 199 | 34 | 33 | T06 |
| 6 | Fox Claw | 233 | 33 | 30 | T14 |
| 7 | Beheading the Dead, flow from Fox Claw | 266 | 59 | 59 | T16 |
| 8 | Black Moonlight | 325 | not measurable | | |
| | (about 10 s of other skills, not readable: effects wash out the tracker) | | | | |
| 9 | Blade Spin | 975 | 42 | 33 | T06 |
| 10 | Fox Claw | 1017 | 35 | 30 | T14 |
| 11 | Beheading the Dead, flow from Fox Claw | 1052 | 52 | 59 | T16 |
| 12 | Black Moonlight | 1104 | not measurable | | |

Frames count from video time 27:52.5. Blade Spin is used again 776 frames
(12.9 s) after its first use, with Fox Claw, Beheading and Black Moonlight
behind it in the same order: the group does return together.

Steps 1 to 3 are opener O2 of [`combos.md`](combos.md).

## What S06 and S12 both do

| observation | S06 boss fight | S12 demonstrations |
|---|---|---|
| Evasive Malice, Shadow Stomp, Cut Throat as one chain | 4 times; Shadow Stomp is followed by Cut Throat 5 of 5 times | Shown 5 times as a named string |
| Malice used about twice per cycle of the 7 s skills | 23 uses against 11 to 13 of each 7 s skill | Stated by the author |
| Blade Spin into Fox Claw into a 10 s flow | Blade Spin into Fox Claw 4 times; Fox Claw into Beheading or Black Moonlight 9 of 14 | Shown twice |
| Shadow Slash, Fatal Blow at the start of a sequence | Fatal Blow and Shadow Slash adjacent 4 times | Opener of the Red Rain demonstration |

## S13 (Noc): Golden Pig King fight

Video published 2025-12-28, Korean client, 138 s. One continuous fight; the
skill tracker is visible from video time 0:09. Tracked skill use runs from
0:09.52 to 2:16.7 (127.2 s). The first 26.5 s were read at 60 frames per
second, the rest at 30 samples per second. Frame counts below are in 60ths
of a second throughout; in the 30-per-second part they are ±2.

This is a Korean-region recording from a year before the check date. Skill
numbers may differ from the NA/EU baseline; only order and timing are used.

### Which tracker icon is which skill

No key overlay and no captions. Icons are named from the cooldown they show
and from what they are used next to.

| skill | cooldown_shown_s | how named | confidence |
|---|---|---|---|
| Fatal Blow, Shadow Slash, Shuriken Malice, Fox Claw, Red Rain, Beheading the Dead, Black Moonlight, Blade Spin, Ghost Claw, Evasive Shuriken Malice, Shadow Stomp | 6, 3, 4, 6, 8, 10, 10, 10, 12, 7, 6 | Cooldown, and the same icon as in S06 or S12 | good |
| Shuriken Flight | 7 | Cooldown; follows Blade Spin after 34 frames | good |
| Dark Frenzy | 7 | Cooldown; follows Red Rain after 64 to 70 frames (the tooltip gives it as a flow from Red Rain) and then runs 116 to 129 frames, the sheet's length for Dark Frenzy | probable |
| Cut Throat | 7 | Cooldown; follows Shadow Stomp after 22 frames and a 12 s skill after 38, both as in S06; lasts 16 to 18 frames, the sheet's 17 | probable |
| Smokescreen | 10 | Cooldown; always directly after Cut Throat | probable |
| 12 s skill | 12 | Moon Dive or Decapitation. Only one of the two has an icon | not decided |
| Unidentified 7 s skill A and B | 7 | Candidates: Ankle Cutter, Crescent Slash | unknown |
| Unidentified 6 s, 9 s and 20 s skills | 6, 9, 20 | Used 2, 1 and 2 times | unknown |

First 26.5 s, mapping status (2026-12-15): not every skill is named.
Rows 14, 17, 19, 21 and 26 of the table below have gaps of 29 to 65
frames beyond the skill that likely hold an untracked skill; rows 1, 13
and 31 have 14 to 28 extra frames; unidentified skill A (rows 14, 30) and
the 12 s skill (row 16) are not named. They could be named only by
reading the character's animation frame by frame (no key overlay).

Not seen at all: Heart Aiming (no icon ever shows 10 s after Shadow Slash),
and whichever of Moon Dive and Decapitation has no icon. Several gaps in the
sequence are the size of one untracked skill.

### First combos: timings

Frames at 60 per second from video time 0:05.0. `delta` compares with the
sheet row for the skill in that situation.

| # | skill | start_frame | frames_to_next | sheet_frames | sheet_row | delta | note |
|---|---|---|---|---|---|---|---|
| 1 | Fatal Blow | 271 | 26 | 12 | T09 | +14 | Something untracked, or a pause |
| 2 | Beheading the Dead | 297 | 61 | 59 | T16 | +2 | Followed by Black Moonlight. Same 61 at step 18 |
| 3 | Black Moonlight | 358 | 39 | 29 | T03 | +10 | S06 and S12: 37 |
| 4 | Blade Spin | 397 | 34 | 33 | T06 | +1 | |
| 5 | Shuriken Flight | 431 | 48 | 47 | T10 | +1 | S06 and S12: 41 to 42 |
| 6 | Red Rain | 479 | 69 | 75 | T22 | -6 | Cut short by Dark Frenzy |
| 7 | Dark Frenzy | 548 | 122 | 126 | T32 | -4 | Full animation |
| 8 | Fox Claw | 670 | 37 | 30 | T14 | +7 | |
| 9 | Fatal Blow | 707 | 12 | 12 | T09 | 0 | |
| 10 | Shadow Slash | 719 | 11 | 10 | T31 | +1 | |
| 11 | Shuriken Malice, cancelled by Evasive | 730 | 3 | 3 | T01 | 0 | The sheet's value. S06 and S12: 8 to 12 |
| 12 | Evasive Shuriken Malice | 733 | 23 | 20 | T17 | +3 | S06 and S12: 27 to 30 |
| 13 | Shadow Stomp | 756 | 39 | 21 | T27 | +18 | Followed by unidentified skill A |
| 14 | Unidentified 7 s skill A | 795 | 95 | | | | Likely holds an untracked skill |
| 15 | Ghost Claw | 890 | 48 | 50 | T15 | -2 | |
| 16 | 12 s skill | 938 | 42 | 34 or 50 | T11 or T12 | | |
| 17 | Shuriken Flight | 980 | 78 | 47 | T10 | +31 | Likely holds an untracked skill |
| 18 | Beheading the Dead | 1058 | 61 | 59 | T16 | +2 | |
| 19 | Black Moonlight | 1119 | 94 | 29 | T03 | +65 | Likely holds an untracked skill |
| 20 | Blade Spin | 1213 | 34 | 33 | T06 | +1 | |
| 21 | Fox Claw | 1247 | 73 | 30 | T14 | +43 | Likely holds an untracked skill |
| 22 | Fatal Blow | 1320 | 16 | 12 | T09 | +4 | |
| 23 | Shadow Slash | 1336 | 8 | 10 | T31 | -2 | |
| 24 | Shuriken Malice | 1344 | 18 | 19 | T18 | -1 | |
| 25 | Red Rain | 1362 | 75 | 75 | T22 | 0 | |
| 26 | Shuriken Flight | 1437 | 76 | 47 | T10 | +29 | Likely holds an untracked skill |
| 27 | Dark Frenzy | 1513 | 129 | 126 | T32 | +3 | |
| 28 | Cut Throat | 1642 | 17 | 17 | T07 | 0 | |
| 29 | Smokescreen | 1659 | 15 | 11 | T23 | +4 | S06: 14 |
| 30 | Unidentified 7 s skill A | 1674 | 59 | | | | |
| 31 | Fox Claw | 1733 | 58 | 30 | T14 | +28 | |
| 32 | Shadow Slash | 1791 | | | | | End of the 60 frames per second part |

What the first combos show:

- Where one tracked skill follows another directly, this player is closer to
  the sheet than S06 and S12 are: Blade Spin, Shuriken Flight, Red Rain,
  Fatal Blow, Shadow Slash, Malice, Cut Throat and Ghost Claw are all within
  2 frames.
- Malice cancelled by Evasive Malice takes 3 frames here, exactly the
  sheet's value, and 2 to 4 frames on the other five occasions in the fight.
  S06 and S12 took 8 to 12. So the sheet's 3 frames is achievable; it needs
  the two inputs almost together.
- Evasive Malice before Shadow Stomp takes 23 to 24 frames here against 27
  to 28 for S12 and 20 on the sheet.
- Black Moonlight is 36 to 39 frames before Blade Spin, like S06 and S12
  (37), not the sheet's 29. Three players agree on this one.
- The opening is not B1: Fatal Blow, Beheading, Black Moonlight, Blade
  Spin, Shuriken Flight, Red Rain, Dark Frenzy.

### Which skills are used most, and which are used as soon as they are ready

152 tracked skill uses in 127.2 s (13 of them by unidentified skills):
1.20 per second (S06: 1.66).

| skill | cooldown_s | uses | max_possible | reuses_within_1s | reuses_within_2s | reuses | median_idle_s |
|---|---|---|---|---|---|---|---|
| Fox Claw | 6 | 14 | 22 | 2 | 6 | 13 | 2.1 |
| Shuriken Flight | 7 | 13 | 19 | 3 | 4 | 12 | 2.8 |
| Fatal Blow | 6 | 12 | 22 | 1 | 5 | 11 | 3.1 |
| Shuriken Malice | 4 | 12 | 32 | 2 | 4 | 11 | 4.5 |
| Red Rain | 8 | 11 | 16 | 2 | 4 | 10 | 5.8 |
| Beheading the Dead | 10 | 10 | 13 | 1 | 4 | 9 | 2.3 |
| Black Moonlight | 10 | 10 | 13 | 0 | 2 | 9 | 2.7 |
| Blade Spin | 10 | 10 | 13 | 2 | 4 | 9 | 2.9 |
| Dark Frenzy | 7 | 8 | 19 | 0 | 0 | 7 | 8.6 |
| Shadow Slash | 3 | 7 | 43 | 0 | 0 | 6 | 7.3 |
| Evasive Shuriken Malice | 7 | 7 | 19 | 0 | 1 | 6 | 8.1 |
| Unidentified 7 s skill A | 7 | 6 | 19 | 0 | 2 | 5 | 7.6 |
| Cut Throat | 7 | 6 | 19 | 1 | 1 | 5 | 8.0 |
| Shadow Stomp | 6 | 5 | 22 | 0 | 0 | 4 | 17.5 |
| Ghost Claw | 12 | 5 | 11 | 0 | 0 | 4 | 13.3 |
| Smokescreen | 10 | 5 | 13 | 0 | 0 | 4 | 13.4 |
| 12 s skill | 12 | 4 | 11 | 0 | 0 | 3 | 13.2 |
| Unidentified 6 s skill | 6 | 2 | 22 | 0 | 0 | 1 | 8.8 |
| Unidentified 20 s skill | 20 | 2 | 7 | 0 | 0 | 1 | 16.9 |
| Unidentified 7 s skill B | 7 | 2 | 19 | 0 | 0 | 1 | 8.5 |
| Unidentified 9 s skill | 9 | 1 | 15 | 0 | 0 | 0 | |

Reading of the table:

| group | skills | evidence |
|---|---|---|
| Used nearly every cooldown | Beheading the Dead, Black Moonlight, Blade Spin | 10 of a possible 13 each; median idle 2.3 to 2.9 s |
| Used often, with slack | Fox Claw, Shuriken Flight, Fatal Blow, Red Rain | 11 to 14 uses; median idle 2.1 to 5.8 s |
| Not used on cooldown | Shuriken Malice | 12 of a possible 32. In S06 it was the most on-cooldown skill (23 of 27) |
| Used as part of a fixed chain | Evasive Malice, Shadow Stomp, Cut Throat, Smokescreen, Ghost Claw, the 12 s skill, Dark Frenzy | Never reused within 1 s of coming ready, but each appears in the same place every time (next table) |

Nothing in this fight is pressed the instant it comes ready. The player
waits for groups of skills and uses them together.

### Which skills follow one another, and the cancels

Pairs that occur at least 3 times. `gap_frames` is start to start: the time
the first skill is given before the second begins.

| first | second | times | share_of_first | share_of_second | gap_frames median (range) | sheet_frames for first | reading |
|---|---|---|---|---|---|---|---|
| Black Moonlight | Blade Spin | 7 | 7/10 | 7/10 | 39 (36 to 94) | 29 | Fixed link |
| Blade Spin | Shuriken Flight | 7 | 7/10 | 7/13 | 34 (32 to 104) | 33 | Fixed link |
| Shuriken Malice | Evasive Shuriken Malice | 6 | 6/12 | 6/7 | 4 (2 to 4) | 3 | Cancel. Every Evasive Malice but one comes off a Malice |
| Cut Throat | Smokescreen | 5 | 5/6 | 5/5 | 16 (16 to 18) | 17 | Cancel of Cut Throat's end by Smokescreen |
| Fatal Blow | Shuriken Malice | 5 | 5/12 | 5/12 | 22 (20 to 50) | 12 | 8 to 10 frames longer than Fatal Blow alone: a Shadow Slash during its cooldown may sit between |
| Evasive Shuriken Malice | Shadow Stomp | 4 | 4/7 | 4/5 | 24 (23 to 24) | 20 | Fixed link |
| Ghost Claw | 12 s skill | 4 | 4/5 | 4/4 | 48 (46 to 48) | 50 | Fixed link. Ghost Claw is let run in full |
| Beheading the Dead | Black Moonlight | 3 | 3/10 | 3/10 | 61 (60 to 61) | 59 | Beheading run in full, then Black Moonlight |
| Red Rain | Dark Frenzy | 3 | 3/11 | 3/8 | 69 (64 to 70) | 75 | Dark Frenzy as a flow out of Red Rain, cutting 5 to 11 frames |
| Dark Frenzy | Fox Claw | 3 | 3/8 | 3/14 | 122 (116 to 122) | 110 or 126 | Dark Frenzy run nearly in full |
| Red Rain | Shuriken Flight | 3 | 3/11 | 3/13 | 75 (70 to 76) | 75 | No cancel |
| Shuriken Flight | Red Rain | 3 | 3/13 | 3/11 | 48 (48 to 82) | 47 | No cancel |
| Shuriken Flight | Fox Claw | 3 | 3/13 | 3/14 | 44 (42 to 52) | 47 | |
| Fatal Blow | Shadow Slash | 3 | 3/12 | 3/7 | 14 (12 to 16) | 12 | |
| Shadow Slash | Shuriken Malice | 3 | 3/7 | 3/12 | 11 (8 to 14) | 10 | |
| Smokescreen | Unidentified 7 s skill A | 3 | 3/5 | 3/6 | 15 (14 to 16) | 11 | |
| Unidentified 7 s skill A | Fox Claw | 3 | 3/6 | 3/14 | 62 (59 to 66) | | |

Chains that repeat:

| chain | times |
|---|---|
| Black Moonlight, Blade Spin, Shuriken Flight | 6 |
| Beheading the Dead, Black Moonlight, Blade Spin | 3 |
| Fatal Blow, Shadow Slash, Malice | 3 |
| Malice, Evasive Malice, Shadow Stomp | 3 |
| Cut Throat, Smokescreen, unidentified 7 s skill A | 3 |
| Fatal Blow, Shadow Slash, Malice, Evasive Malice, Shadow Stomp | 2 |
| Malice, Evasive Malice, Shadow Slash, Black Moonlight, Blade Spin, Shuriken Flight | 2 |

Cancels this player uses, with their measured length:

| cancel | times | frames | sheet_frames | sheet_row |
|---|---|---|---|---|
| Malice cut by Evasive Malice | 6 | 2 to 4 | 3 | T01 |
| Cut Throat cut by Smokescreen | 5 | 16 to 18 | 17 | T07 |
| Red Rain cut by Dark Frenzy | 3 | 64 to 70 | 75 | T22 |
| 12 s skill (Moon Dive or Decapitation) cut by Cut Throat | 1 | 38 | 34 (Moon Dive) | T11 |
| Shadow Stomp followed by Cut Throat | 1 | 22 | 21 | T27 |

Cancels the other two players use that are absent here: Shadow Slash into
Heart Aiming into Evasive Malice or Malice (no Heart Aiming icon), Fox Claw
into Black Moonlight or Beheading as a flow (Fox Claw is followed by either
only 4 of 14 times), and Moon Dive into Smokescreen.

## Three players compared

| question | S06 (Elmermol) | S13 (Noc) | S12 (Leistar, demonstrations) |
|---|---|---|---|
| Skill uses per second | 1.66 | 1.20 | |
| Malice | On cooldown: 23 uses, idle 0.8 s | Held for the cancel: 12 uses, idle 4.5 s | Says to use it twice per cycle |
| Malice into Evasive Malice | 3 of 23 Malice uses; 8 frames | 6 of 12; 2 to 4 frames | Named top string; 8 to 12 frames |
| Evasive Malice into Shadow Stomp | 4 of 5 Shadow Stomps | 4 of 5 Shadow Stomps; 23 to 24 frames | Named string; 27 to 28 frames |
| Shadow Stomp into Cut Throat | 5 of 5 | 1 of 5 | Named string |
| Cut Throat is cancelled by | Malice (5), Shuriken Flight (3), Ghost Claw (3) | Smokescreen (5 of 6) | |
| Black Moonlight is reached from | Fox Claw flow (4), Shadow Slash (3) | Beheading (3), Shadow Slash (2), Fox Claw (2) | Fox Claw flow |
| Black Moonlight is followed by | Malice (3), mixed | Blade Spin (7 of 10) | |
| Blade Spin is followed by | Fox Claw (4), Shuriken Flight (3) | Shuriken Flight (7 of 10) | Fox Claw |
| Heart Aiming | 7 uses, always Shadow Slash before and a Malice after | Not seen | Uses it in the burst combo |
| Dark Frenzy | Not identified (two unnamed 7 s skills, 2 uses each) | 8 uses, 3 as a flow from Red Rain | Mentions it for healing |
| Ghost Claw then a 12 s skill | 1 of 8 | 4 of 5 | |

Shared by all: the three 10 s damage skills are used on nearly every
cooldown; Evasive Malice is followed by Shadow Stomp; chains are short, and
the longest one that repeats is five or six skills.

Different: the two fights are organised differently. S06 keeps Malice and
Cut Throat on cooldown and fills around them. S13 moves in fixed blocks
(Beheading, Black Moonlight, Blade Spin, Shuriken Flight; then Fatal Blow,
Shadow Slash, Malice, Evasive Malice, Shadow Stomp; then Cut Throat,
Smokescreen) and uses fewer skills per second.

## S15 (iHayabuzah): freestyle sequence at training dummies

Video published 2026-08-29, 255 s. The author says there is no combo on
this class: start with Fatal Blow for the AP buff, chain the skills that
carry add-ons (Malice, Fox Claw, Beheading, Black Moonlight), then "go
crazy", with Blade Spin and Red Rain as the big damage once buffs and
debuffs are up. For repositioning the author uses the skills that also deal
damage (Decapitation, Cut Throat) and avoids Ghost Step, and suggests
Smokescreen to get behind the target.

The long sequence runs from video time 2:37.05 to about 3:14.5 (37.5 s),
without narration. Read from the tracker at 60 frames per second; frames
count from video time 2:30.0. Icons are named from the cooldown they show
and from the same icons on S14's labelled tracker.

Limits: no tracker icon for Ghost Claw, Decapitation or Moon Dive. The
quick slot bar shows Ghost Claw used once, about 1 s before the sequence
starts, and Decapitation not used at all in it; Moon Dive is on neither; four icons could not be named; skills used
during their own cooldown are not seen; the detection missed at least one
Shadow Slash that was restored by hand (frame 466). One take, at dummies
that do not move or die.

| n | start_frame | time_s | skill | frames_to_next |
|---|---|---|---|---|
| 1 | 423 | 0.00 | Shuriken Malice | 4 |
| 2 | 427 | 0.07 | Evasive Shuriken Malice | 39 |
| 3 | 466 | 0.72 | Shadow Slash | 9 |
| 4 | 475 | 0.87 | Heart Aiming | 30 |
| 5 | 505 | 1.37 | Beheading the Dead | 22 |
| 6 | 527 | 1.73 | Black Moonlight | 31 |
| 7 | 558 | 2.25 | Fox Claw | 30 |
| 8 | 588 | 2.75 | Fatal Blow | 22 |
| 9 | 610 | 3.12 | Cut Throat | 17 |
| 10 | 627 | 3.40 | Shadow Stomp | 23 |
| 11 | 650 | 3.78 | Blade Spin | 24 |
| 12 | 674 | 4.18 | Shadow Slash | 17 |
| 13 | 691 | 4.47 | Smokescreen | 21 |
| 14 | 712 | 4.82 | Shuriken Malice | 16 |
| 15 | 728 | 5.08 | Shuriken Flight | 59 |
| 16 | 787 | 6.07 | Unidentified 7 s skill | 77 |
| 17 | 864 | 7.35 | Red Rain | 52 |
| 18 | 916 | 8.22 | Shadow Slash | 44 |
| 19 | 960 | 8.95 | Fatal Blow | 22 |
| 20 | 982 | 9.32 | Fox Claw | 27 |
| 21 | 1009 | 9.77 | Shuriken Malice | 15 |
| 22 | 1024 | 10.02 | Evasive Shuriken Malice | 20 |
| 23 | 1044 | 10.35 | Unidentified 9 s skill | 15 |
| 24 | 1059 | 10.60 | Cut Throat | 17 |
| 25 | 1076 | 10.88 | Shadow Stomp | 78 |
| 26 | 1154 | 12.18 | Heart Aiming | 8 |
| 27 | 1162 | 12.32 | Unidentified 7 s skill | 0 |
| 28 | 1162 | 12.32 | Shadow Slash | 25 |
| 29 | 1187 | 12.73 | Beheading the Dead | 13 |
| 30 | 1200 | 12.95 | Black Moonlight | 50 |
| 31 | 1250 | 13.78 | Shuriken Flight | 42 |
| 32 | 1292 | 14.48 | Shuriken Malice | 24 |
| 33 | 1316 | 14.88 | Blade Spin | 32 |
| 34 | 1348 | 15.42 | Unidentified 18 s skill | 16 |
| 35 | 1364 | 15.68 | Smokescreen | 5 |
| 36 | 1369 | 15.77 | Shadow Slash | 28 |
| 37 | 1397 | 16.23 | Red Rain | 88 |
| 38 | 1485 | 17.70 | Fatal Blow | 22 |
| 39 | 1507 | 18.07 | Fox Claw | 34 |
| 40 | 1541 | 18.63 | Shuriken Malice | 3 |
| 41 | 1544 | 18.68 | Evasive Shuriken Malice | 61 |
| 42 | 1605 | 19.70 | Unidentified 7 s skill | 61 |
| 43 | 1666 | 20.72 | Cut Throat | 13 |
| 44 | 1679 | 20.93 | Shadow Slash | 10 |
| 45 | 1689 | 21.10 | Shadow Stomp | 38 |
| 46 | 1727 | 21.73 | Shuriken Flight | 174 |
| 47 | 1901 | 24.63 | Shadow Slash | 33 |
| 48 | 1934 | 25.18 | Fatal Blow | 21 |
| 49 | 1955 | 25.53 | Fox Claw | 43 |
| 50 | 1998 | 26.25 | Black Moonlight | 39 |
| 51 | 2037 | 26.90 | Beheading the Dead | 66 |
| 52 | 2103 | 28.00 | Blade Spin | 44 |
| 53 | 2147 | 28.73 | Shuriken Malice | 4 |
| 54 | 2151 | 28.80 | Evasive Shuriken Malice | 8 |
| 55 | 2159 | 28.93 | Shadow Slash | 37 |
| 56 | 2196 | 29.55 | Cut Throat | 53 |
| 57 | 2249 | 30.43 | Unidentified 9 s skill | 19 |
| 58 | 2268 | 30.75 | Shadow Stomp | 21 |
| 59 | 2289 | 31.10 | Red Rain | 103 |
| 60 | 2392 | 32.82 | Fox Claw | 45 |
| 61 | 2437 | 33.57 | Heart Aiming | 17 |
| 62 | 2454 | 33.85 | Shuriken Malice | 55 |
| 63 | 2509 | 34.77 | Unidentified 6 s skill | 46 |
| 64 | 2555 | 35.53 | Shadow Slash | 83 |
| 65 | 2638 | 36.92 | Blade Spin |  |

65 tracked uses in 37.5 s: 1.73 per second, the fastest of the players
measured.

| skill | uses |
|---|---|
| Shadow Slash | 9 |
| Shuriken Malice | 7 |
| Fox Claw | 5 |
| Evasive Shuriken Malice | 4 |
| Fatal Blow | 4 |
| Cut Throat | 4 |
| Shadow Stomp | 4 |
| Blade Spin | 4 |
| Heart Aiming | 3 |
| Beheading the Dead | 3 |
| Black Moonlight | 3 |
| Shuriken Flight | 3 |
| Unidentified 7 s skill | 3 |
| Red Rain | 3 |
| Smokescreen | 2 |
| Unidentified 9 s skill | 2 |
| Unidentified 18 s skill | 1 |
| Unidentified 6 s skill | 1 |

What follows what:

| link | times | frames | reading |
|---|---|---|---|
| Malice, then Evasive Malice | 4 of 7 Malice uses | 4, 15, 3, 4 | The fast cancel, like S13 |
| Fatal Blow, then Fox Claw | 3 (and once reversed) | 22 each time | Fatal Blow with a short hold, then Fox Claw |
| Beheading and Black Moonlight next to each other | 3 | 22, 13, 39 | Either order. Both are flows; the first is cut very short |
| Heart Aiming, then Beheading (twice) or Malice (once) | 3 Heart Aiming uses | 30 and 33 before Beheading, 17 before Malice | A Shadow Slash is read next to it twice; the third may be one used during its cooldown |
| Cut Throat, then Shadow Stomp | 2 directly, 1 more with a Shadow Slash between, of 4 | 17 | The reverse order of S06 (Shadow Stomp, then Cut Throat) |
| Blade Spin, then Shadow Slash, then Smokescreen | 1 | 24, 17 | |
| Shuriken Flight, then an unidentified 7 s skill, then Red Rain | 1 | 59, 77 | |

No block of skills repeats in the same order. The sequence follows the
author's description: buffs and add-on skills first, then whatever is ready.

Estimated DPS, same method as the two fights below:

| basis | time_s | damage_pct | dps_pct_s |
|---|---|---|---|
| Named skills, plus the 7 s skill at 53745 and the 9 s skill as Ghost Slash | 37.47 | 2458295 | 65613 |
| Named skills only | 37.47 | 2261620 | 60363 |

The quick slot bar shows neither Ghost Claw nor Decapitation is used inside
the sequence, so they do not raise this figure. Moon Dive is not visible
anywhere; the gaps of 59 to 174 frames may hold it.

## Estimated DPS of the two fights

`estimated`: each tracked use is given the damage of its row in S01 (the
method of `specs/dps-method.md`), summed and divided by the time from first
to last skill. Unidentified 7 s skills are given 53745, the mean of Ankle
Cutter and Crescent Slash; S06's second unidentified skill is taken as Dark
Frenzy; the unidentified 6 s, 9 s and 20 s skills count as zero.

| fight | time_s | uses | damage_pct | dps_pct_s | named skills only |
|---|---|---|---|---|---|
| S06 (Elmermol) | 106.9 | 177 + 4 Decapitation | 8149429 | 76234 | 73591 |
| S13 (Noc) | 127.2 | 152 | 7642609 | 60083 | 56703 |

S06 includes 4 Decapitation uses read from the quick slot bar (300742).
S13 is about 21% lower. The total damage of the two fights is within 3%,
which fits two kills of the same boss; the difference is the 20 s.

Not in these numbers: for S13, Decapitation or Moon Dive (whichever has no
icon; at most about 6400 `%/s` if used every cooldown; S13's bottom bar
holds only consumables); for both,
skills used during their own cooldown, hits that missed, back attack and
add-ons. S13 also has no Heart Aiming icon. Gear is unknown, so this compares
what was pressed, not the damage the boss took.

For scale: the burst combos reach 92000 to 96000 `%/s` over 9 s.

## Downtime: what fills the time between skills

Added 2026-12-15. `computed` by `scripts/research/fight_downtime.py`:
downtime is the time from one tracked use to the next beyond the first
skill's own full length (S01 plain frames; unidentified skills 60 frames).
It holds untracked skills, skills used during their own cooldown, movement
and pauses; the tracker cannot tell them apart.

| fight | time_s | downtime_s | share | gaps over 0.5 s | their total_s | gaps over 1.5 s | longest_s |
|---|---|---|---|---|---|---|---|
| S06 (Elmermol) | 106.9 | 23.6 | 22% | 11 | 12.8 | 1 | 2.3 |
| S13 (Noc) | 127.2 | 30.0 | 24% | 25 | 21.8 | 4 | 2.3 |

What is known to sit in that time:

| filler | S06 | S13 |
|---|---|---|
| Decapitation (no tracker icon) | 4 uses, about 6 s, read from the quick slot bar | whichever of Decapitation and Moon Dive has no icon |
| Skills used during their own cooldown (Shadow Slash, Fox Claw, Fatal Blow; not tracked) | likely: Fatal Blow into Malice takes 8 to 10 frames longer than Fatal Blow alone | same sign in S13 |
| 7 s fillers (Dark Frenzy, Ankle Cutter, Crescent Slash) | 2 unidentified skills, 2 uses each | Dark Frenzy 8 uses, unidentified A 6, B 2, plus 6 s, 9 s and 20 s skills (5 uses) |
| Heart Aiming | 7 uses, tracked | never seen |
| Movement | not visible on the tracker | not visible |

Reading:

- Neither player stops for long. The longest gap is 2.3 s in both fights,
  and S06 has only one gap over 1.5 s. Downtime is spread as many short
  gaps of 0.5 to 1.5 s, not as pauses to wait for cooldowns.
- S06 fills cooldowns with the short skills: Malice on cooldown (23 of 27
  possible uses), Cut Throat, and Shadow Slash and Fox Claw, which the
  tooltip allows during their cooldown. It barely uses the 7 s fillers.
- S13 fills with Dark Frenzy and the other 7 s skills (21 uses in all), and
  waits for groups of skills to come back to use them together.
- Repositioning: S06's guide says the player keeps the damaging movement
  skills (Cut Throat, Moon Dive, Decapitation) for when the boss turns,
  so movement is done with skills that also deal damage. Whether a gap is
  a walk or an untracked skill cannot be told from the tracker.

## S06 Golden Pig King fight: full sequence

Every tracked skill use, in order. `time_s` counts from the first skill.


| n | time_s | skill |
|---|---|---|
| 1 | 0.0 | Shadow Slash |
| 2 | 0.2 | Cut Throat |
| 3 | 0.5 | Shuriken Malice |
| 4 | 0.8 | Fatal Blow |
| 5 | 1.3 | Blade Spin |
| 6 | 1.8 | Fox Claw |
| 7 | 2.4 | Black Moonlight |
| 8 | 2.9 | Ghost Claw |
| 9 | 3.9 | Shuriken Flight |
| 10 | 4.7 | Shadow Slash |
| 11 | 4.8 | Heart Aiming |
| 12 | 4.9 | Shuriken Malice |
| 13 | 5.0 | Evasive Shuriken Malice |
| 14 | 5.4 | Smokescreen |
| 15 | 5.6 | Beheading the Dead |
| 16 | 6.5 | Moon Dive |
| 17 | 7.4 | Red Rain |
| 18 | 8.6 | Fox Claw |
| 19 | 9.3 | Fatal Blow |
| 20 | 9.5 | Shadow Slash |
| 21 | 9.8 | Shuriken Malice |
| 22 | 10.0 | Shadow Stomp |
| 23 | 10.4 | Cut Throat |
| 24 | 11.9 | Blade Spin |
| 25 | 12.5 | Shuriken Flight |
| 26 | 13.3 | Evasive Shuriken Malice |
| 27 | 14.6 | Shadow Slash |
| 28 | 15.2 | Black Moonlight |
| 29 | 15.7 | Shuriken Malice |
| 30 | 16.0 | Fatal Blow |
| 31 | 16.2 | Red Rain |
| 32 | 17.5 | Fox Claw |
| 33 | 18.0 | Beheading the Dead |
| 34 | 19.1 | Ghost Claw |
| 35 | 20.0 | Shadow Slash |
| 36 | 20.1 | Heart Aiming |
| 37 | 20.3 | Shuriken Malice |
| 38 | 20.6 | Cut Throat |
| 39 | 20.9 | Shuriken Flight |
| 40 | 21.6 | Evasive Shuriken Malice |
| 41 | 22.2 | Blade Spin |
| 42 | 23.3 | Fatal Blow |
| 43 | 23.6 | Moon Dive |
| 44 | 24.2 | Smokescreen |
| 45 | 24.5 | Shuriken Malice |
| 46 | 24.8 | Red Rain |
| 47 | 26.1 | Fox Claw |
| 48 | 26.6 | Black Moonlight |
| 49 | 27.2 | Shadow Slash |
| 50 | 27.7 | Cut Throat |
| 51 | 28.6 | Shuriken Malice |
| 52 | 29.4 | Evasive Shuriken Malice |
| 53 | 31.0 | Fatal Blow |
| 54 | 31.3 | Shadow Slash |
| 55 | 31.4 | Beheading the Dead |
| 56 | 33.1 | Fox Claw |
| 57 | 33.4 | Shuriken Malice |
| 58 | 33.8 | Blade Spin |
| 59 | 34.4 | Shuriken Flight |
| 60 | 35.2 | Cut Throat |
| 61 | 35.5 | Ghost Claw |
| 62 | 36.4 | Red Rain |
| 63 | 37.9 | Black Moonlight |
| 64 | 38.4 | Shuriken Malice |
| 65 | 38.7 | Fatal Blow |
| 66 | 38.9 | Shadow Slash |
| 67 | 39.1 | Heart Aiming |
| 68 | 39.3 | Evasive Shuriken Malice |
| 69 | 41.0 | Fox Claw |
| 70 | 41.6 | Beheading the Dead |
| 71 | 42.6 | Cut Throat |
| 72 | 42.9 | Shuriken Malice |
| 73 | 43.2 | Shuriken Flight |
| 74 | 46.3 | Fatal Blow |
| 75 | 46.5 | Blade Spin |
| 76 | 47.1 | Fox Claw |
| 77 | 47.4 | Shuriken Malice |
| 78 | 47.5 | Evasive Shuriken Malice |
| 79 | 48.3 | Shadow Slash |
| 80 | 48.5 | Black Moonlight |
| 81 | 49.1 | Red Rain |
| 82 | 50.4 | Cut Throat |
| 83 | 50.7 | Ghost Claw |
| 84 | 51.6 | Shadow Slash |
| 85 | 51.8 | Heart Aiming |
| 86 | 51.9 | Shuriken Malice |
| 87 | 52.2 | Shuriken Flight |
| 88 | 53.0 | Fatal Blow |
| 89 | 53.4 | Fox Claw |
| 90 | 53.9 | Beheading the Dead |
| 91 | 54.6 | Shadow Slash |
| 92 | 54.8 | Evasive Shuriken Malice |
| 93 | 56.2 | Shuriken Malice |
| 94 | 56.8 | Blade Spin |
| 95 | 57.4 | Red Rain |
| 96 | 58.9 | Shadow Slash |
| 97 | 59.2 | Black Moonlight |
| 98 | 59.8 | Fatal Blow |
| 99 | 60.4 | Shuriken Malice |
| 100 | 61.9 | Cut Throat |
| 101 | 62.2 | Shuriken Flight |
| 102 | 62.9 | Fox Claw |
| 103 | 63.6 | Ghost Claw |
| 104 | 64.6 | Moon Dive |
| 105 | 65.3 | Beheading the Dead |
| 106 | 66.2 | Shuriken Malice |
| 107 | 66.5 | Fatal Blow |
| 108 | 66.6 | Red Rain |
| 109 | 68.0 | Blade Spin |
| 110 | 68.6 | Shadow Slash |
| 111 | 68.8 | Heart Aiming |
| 112 | 68.9 | Evasive Shuriken Malice |
| 113 | 69.3 | Shadow Stomp |
| 114 | 69.6 | Cut Throat |
| 115 | 69.9 | Shuriken Flight |
| 116 | 70.7 | Fox Claw |
| 117 | 71.2 | Black Moonlight |
| 118 | 71.8 | Shadow Slash |
| 119 | 72.1 | Shuriken Malice |
| 120 | 73.3 | Smokescreen |
| 121 | 73.8 | Unidentified 7 s skill A |
| 122 | 74.8 | Fatal Blow |
| 123 | 74.9 | Red Rain |
| 124 | 76.2 | Unidentified 7 s skill B |
| 125 | 76.9 | Shuriken Malice |
| 126 | 77.2 | Shadow Slash |
| 127 | 77.4 | Evasive Shuriken Malice |
| 128 | 77.8 | Shadow Stomp |
| 129 | 78.2 | Cut Throat |
| 130 | 78.6 | Ghost Claw |
| 131 | 79.2 | Blade Spin |
| 132 | 79.8 | Fox Claw |
| 133 | 80.3 | Beheading the Dead |
| 134 | 81.8 | Shuriken Malice |
| 135 | 82.1 | Fatal Blow |
| 136 | 82.3 | Shuriken Flight |
| 137 | 83.5 | Black Moonlight |
| 138 | 84.1 | Red Rain |
| 139 | 85.5 | Shadow Slash |
| 140 | 85.6 | Heart Aiming |
| 141 | 85.9 | Evasive Shuriken Malice |
| 142 | 86.3 | Shadow Stomp |
| 143 | 86.7 | Cut Throat |
| 144 | 87.0 | Shuriken Malice |
| 145 | 87.5 | Fox Claw |
| 146 | 89.4 | Moon Dive |
| 147 | 90.0 | Smokescreen |
| 148 | 90.2 | Fatal Blow |
| 149 | 90.5 | Blade Spin |
| 150 | 91.0 | Shuriken Flight |
| 151 | 91.8 | Shuriken Malice |
| 152 | 92.3 | Beheading the Dead |
| 153 | 93.3 | Ghost Claw |
| 154 | 94.3 | Cut Throat |
| 155 | 94.6 | Red Rain |
| 156 | 95.8 | Fox Claw |
| 157 | 96.3 | Black Moonlight |
| 158 | 96.9 | Shuriken Malice |
| 159 | 97.2 | Fatal Blow |
| 160 | 97.3 | Unidentified 7 s skill B |
| 161 | 98.8 | Unidentified 7 s skill A |
| 162 | 99.7 | Shuriken Flight |
| 163 | 100.5 | Shadow Slash |
| 164 | 100.7 | Heart Aiming |
| 165 | 100.8 | Evasive Shuriken Malice |
| 166 | 101.2 | Shadow Stomp |
| 167 | 101.6 | Cut Throat |
| 168 | 101.9 | Shuriken Malice |
| 169 | 102.2 | Blade Spin |
| 170 | 102.7 | Fox Claw |
| 171 | 103.3 | Beheading the Dead |
| 172 | 103.6 | Red Rain |
| 173 | 104.9 | Fatal Blow |
| 174 | 105.1 | Shadow Slash |
| 175 | 105.5 | Ghost Claw |
| 176 | 106.4 | Shuriken Malice |
| 177 | 106.9 | Black Moonlight |

## S13 Golden Pig King fight: full sequence

Every tracked skill use, in order. `time_s` counts from the first skill
(video time 0:09.52). Names marked probable or unidentified are explained in
the S13 section.

| n | time_s | skill |
|---|---|---|
| 1 | 0.00 | Fatal Blow |
| 2 | 0.43 | Beheading the Dead |
| 3 | 1.45 | Black Moonlight |
| 4 | 2.10 | Blade Spin |
| 5 | 2.66 | Shuriken Flight |
| 6 | 3.46 | Red Rain |
| 7 | 4.61 | Dark Frenzy (probable) |
| 8 | 6.65 | Fox Claw |
| 9 | 7.26 | Fatal Blow |
| 10 | 7.46 | Shadow Slash |
| 11 | 7.65 | Shuriken Malice |
| 12 | 7.70 | Evasive Shuriken Malice |
| 13 | 8.08 | Shadow Stomp |
| 14 | 8.73 | Unidentified 7 s skill A |
| 15 | 10.31 | Ghost Claw |
| 16 | 11.11 | 12 s skill (Moon Dive or Decapitation) |
| 17 | 11.81 | Shuriken Flight |
| 18 | 13.11 | Beheading the Dead |
| 19 | 14.13 | Black Moonlight |
| 20 | 15.70 | Blade Spin |
| 21 | 16.26 | Fox Claw |
| 22 | 17.48 | Fatal Blow |
| 23 | 17.75 | Shadow Slash |
| 24 | 17.88 | Shuriken Malice |
| 25 | 18.18 | Red Rain |
| 26 | 19.43 | Shuriken Flight |
| 27 | 20.70 | Dark Frenzy (probable) |
| 28 | 22.85 | Cut Throat (probable) |
| 29 | 23.13 | Smokescreen (probable) |
| 30 | 23.38 | Unidentified 7 s skill A |
| 31 | 24.36 | Fox Claw |
| 32 | 25.33 | Shadow Slash |
| 33 | 27.05 | Beheading the Dead |
| 34 | 28.05 | Black Moonlight |
| 35 | 28.65 | Blade Spin |
| 36 | 29.18 | Shuriken Flight |
| 37 | 30.81 | Fatal Blow |
| 38 | 31.15 | Shuriken Malice |
| 39 | 31.18 | Evasive Shuriken Malice |
| 40 | 31.58 | Shadow Stomp |
| 41 | 31.95 | Red Rain |
| 42 | 33.01 | Dark Frenzy (probable) |
| 43 | 35.05 | Fox Claw |
| 44 | 35.58 | Ghost Claw |
| 45 | 36.35 | 12 s skill (Moon Dive or Decapitation) |
| 46 | 36.98 | Cut Throat (probable) |
| 47 | 37.25 | Smokescreen (probable) |
| 48 | 38.08 | Unidentified 6 s skill |
| 49 | 38.75 | Unidentified 20 s skill |
| 50 | 39.65 | Shuriken Malice |
| 51 | 39.71 | Evasive Shuriken Malice |
| 52 | 40.35 | Shadow Slash |
| 53 | 42.25 | Black Moonlight |
| 54 | 43.05 | Blade Spin |
| 55 | 43.65 | Shuriken Flight |
| 56 | 44.38 | Cut Throat (probable) |
| 57 | 44.68 | Fatal Blow |
| 58 | 45.51 | Shuriken Malice |
| 59 | 45.85 | Shadow Slash |
| 60 | 46.01 | Fox Claw |
| 61 | 46.55 | Red Rain |
| 62 | 47.71 | Dark Frenzy (probable) |
| 63 | 50.35 | Shuriken Malice |
| 64 | 50.95 | Beheading the Dead |
| 65 | 52.15 | Fatal Blow |
| 66 | 52.85 | Unidentified 6 s skill |
| 67 | 54.78 | Shuriken Malice |
| 68 | 54.85 | Evasive Shuriken Malice |
| 69 | 55.51 | Shadow Slash |
| 70 | 55.65 | Black Moonlight |
| 71 | 56.28 | Blade Spin |
| 72 | 58.01 | Shuriken Flight |
| 73 | 58.75 | Fox Claw |
| 74 | 59.35 | Cut Throat (probable) |
| 75 | 59.61 | Smokescreen (probable) |
| 76 | 59.95 | Fatal Blow |
| 77 | 60.28 | Shuriken Malice |
| 78 | 60.55 | Red Rain |
| 79 | 62.35 | Beheading the Dead |
| 80 | 63.35 | Dark Frenzy (probable) |
| 81 | 65.41 | Ghost Claw |
| 82 | 66.18 | 12 s skill (Moon Dive or Decapitation) |
| 83 | 66.95 | Black Moonlight |
| 84 | 67.65 | Blade Spin |
| 85 | 68.18 | Shuriken Flight |
| 86 | 69.05 | Fox Claw |
| 87 | 69.55 | Red Rain |
| 88 | 71.48 | Fatal Blow |
| 89 | 71.85 | Shuriken Malice |
| 90 | 72.81 | Beheading the Dead |
| 91 | 75.65 | Unidentified 20 s skill |
| 92 | 76.91 | Unidentified 9 s skill |
| 93 | 78.58 | Fatal Blow |
| 94 | 79.05 | Black Moonlight |
| 95 | 80.31 | Red Rain |
| 96 | 81.58 | Shuriken Flight |
| 97 | 82.28 | Fox Claw |
| 98 | 82.78 | Ghost Claw |
| 99 | 83.58 | 12 s skill (Moon Dive or Decapitation) |
| 100 | 84.35 | Beheading the Dead |
| 101 | 85.51 | Fatal Blow |
| 102 | 85.75 | Shadow Slash |
| 103 | 85.98 | Shuriken Malice |
| 104 | 86.01 | Evasive Shuriken Malice |
| 105 | 86.41 | Shadow Stomp |
| 106 | 86.78 | Cut Throat (probable) |
| 107 | 87.08 | Smokescreen (probable) |
| 108 | 87.31 | Unidentified 7 s skill A |
| 109 | 88.41 | Fox Claw |
| 110 | 88.91 | Shuriken Flight |
| 111 | 89.71 | Red Rain |
| 112 | 91.48 | Black Moonlight |
| 113 | 92.08 | Unidentified 7 s skill B |
| 114 | 93.05 | Blade Spin |
| 115 | 93.65 | Dark Frenzy (probable) |
| 116 | 95.58 | Fox Claw |
| 117 | 96.11 | Beheading the Dead |
| 118 | 97.15 | Shuriken Flight |
| 119 | 98.51 | Red Rain |
| 120 | 99.95 | Fatal Blow |
| 121 | 100.35 | Evasive Shuriken Malice |
| 122 | 100.75 | Shadow Stomp |
| 123 | 101.25 | Shuriken Malice |
| 124 | 101.91 | Unidentified 7 s skill A |
| 125 | 102.95 | Fox Claw |
| 126 | 103.45 | Black Moonlight |
| 127 | 104.08 | Blade Spin |
| 128 | 104.85 | Shuriken Flight |
| 129 | 106.11 | Ghost Claw |
| 130 | 107.61 | Unidentified 7 s skill B |
| 131 | 109.05 | Fatal Blow |
| 132 | 109.41 | Shuriken Malice |
| 133 | 109.48 | Evasive Shuriken Malice |
| 134 | 110.11 | Fox Claw |
| 135 | 110.25 | Cut Throat (probable) |
| 136 | 110.51 | Smokescreen (probable) |
| 137 | 110.78 | Unidentified 7 s skill A |
| 138 | 112.35 | Beheading the Dead |
| 139 | 113.38 | Red Rain |
| 140 | 114.55 | Shuriken Flight |
| 141 | 115.38 | Blade Spin |
| 142 | 115.95 | Dark Frenzy (probable) |
| 143 | 116.51 | Shadow Stomp |
| 144 | 117.98 | Fox Claw |
| 145 | 118.48 | Black Moonlight |
| 146 | 119.58 | Unidentified 7 s skill A |
| 147 | 122.88 | Red Rain |
| 148 | 124.11 | Fox Claw |
| 149 | 124.65 | Beheading the Dead |
| 150 | 125.81 | Blade Spin |
| 151 | 126.38 | Shuriken Flight |
| 152 | 127.18 | Dark Frenzy (probable) |
