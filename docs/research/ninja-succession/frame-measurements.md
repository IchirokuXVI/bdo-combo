# Succession Ninja: frame measurements from combo footage

Checked: 2026-12-14. Region: NA/EU. Mode: PvE.
Patch: footage published 2026-01-22 (S06) and 2026-10-06 (S12); the sheet it
is compared with is S01, tab `28/8/25`.

All frame counts in this file are `measured` by us. Sheet values are from
[`skills.md`](skills.md) Table 2 (rows `T01`…). Sources: [`../sources.md`](../sources.md).

## Method

The browser code used to step through footage and read trackers is in
`../../../scripts/research/video-frame-scan.js` (as written during the
session, not cleaned up).

| item | value |
|---|---|
| Footage | S06 from 0:33.5 to 0:46.5; S12 from 21:30.0 to 21:47.0. Both 1920x1080 at 60 frames per second |
| Time of a skill | Frames from its start to the start of the next skill. This is input to input and includes the player's own delay |
| How it was read | Every frame of each clip was stepped through in the browser; no duplicate frames were found |

Three kinds of evidence, in order of reliability. Each start frame below
names the one it rests on.

| basis | what it is | precision |
|---|---|---|
| `tracker` | Both players show a skill tracker next to the character: one icon per skill, which goes dark and shows its cooldown in seconds the moment the skill is used. Start = first dark frame. The icon is matched to a skill by the cooldown number it shows and the order of the written combo | S06 ±1 frame; S12 ±2 frames (playback may not have been paused during that scan) |
| `key` | S06 only: an on-screen overlay lights each key and mouse button while it is held. Where a skill has both, the key lights 0 to 2 frames before the tracker icon darkens, or up to 6 frames before when the key was pressed early | 0 to 2 frames late |
| `animation` | First frame of a visual effect that belongs to the skill. The effect starts some frames after the skill does: for Ghost Claw in S06, 9 frames after its tracker start | ±5 frames, and biased late unless corrected |

Limits:

- The key overlay in S06 never lights its Z key and shows no Shift press
  before Decapitation, so Decapitation (Shift + Z) is not visible on it.
  Quick slot keys are not on the overlay.
- A skill used during its cooldown does not change its tracker icon.
- The sheet does not say how its frames were counted (its source sheet is
  private), so a difference can be a real difference or a different way of
  counting.
- Each player's attack speed in the clip is not shown. It is assumed to be
  the baseline of `specs/dps-method.md`: attack speed level 5 plus the 15%
  Shadow Slash buff, nothing else. The buff is treated as always active. Whether the sheet's frames were recorded
  at the same attack speed is not known.
- One run per player. No repeat measurements.

## S06 (Elmermol): combo B1

Frames count from 0:33.5 of the video.

| # | skill | start_frame | basis | measured_frames | sheet_frames | sheet_row | delta |
|---|---|---|---|---|---|---|---|
| 1 | Beheading the Dead, first hit, cancelled by Malice | 117 | tracker, key | 14 | none | none | |
| 2 | Shuriken Malice | 131 | tracker | 18 | 19 | T18 | -1 |
| 3 | Fatal Blow | 149 | tracker | 10 to 12 | 12 | T09 | -2 to 0 |
| 4 | Shadow Slash | 159 to 161 | key (A + LMB lit at 159) | 7 to 9 | 10 | T31 | -3 to -1 |
| 5 | Heart Aiming, followed by Evasive Shuriken Malice | 168 | tracker, key | 11 | 11 | T02 (cancelled) | 0 |
| 6 | Evasive Shuriken Malice | 179 | tracker, key | 29 | 20 | T17 | +9 |
| 7 | Blade Spin | 208 | tracker | 32 | 33 | T06 | -1 |
| 8 | Fox Claw | 240 | tracker, key | 30 | 30 | T14 | 0 |
| 9 | Black Moonlight, flow from Fox Claw | 270 | tracker | 37 | 29 | T03 | +8 |
| 10 | Ghost Claw | 307 | tracker | 50 | 50 | T15 | 0 |
| 11 | Shuriken Flight | 357 | tracker, key | 41 | 47 | T10 | -6 |
| 12 | Shuriken Malice | 398 | tracker | 13 | 19 | T18 | -6 |
| 13 | Shadow Stomp | 411 | tracker | 22 | 21 | T27 | +1 |
| 14 | Cut Throat | 433 | tracker, key | 20 | 17 | T07 | +3 |
| 15 | Decapitation, cancelled by Moon Dive | 453 | quick slot bar (slot 3 goes dark and shows 12 s) | 57 | 50 | T12 | +7 |
| 16 | Moon Dive, cancelled by Smokescreen | 510 | tracker, key | 38 | 34 | T11 | +4 |
| 17 | Smokescreen | 548 | tracker, key | 14 | 11 | T23 | +3 |
| 18 | Fatal Blow | 562 | tracker, key | 10 | 12 | T09 | -2 |
| 19 | Red Rain | 572 | tracker, key | 75 | 75 | T22 | 0 |
| 20 | Shuriken Malice, cancelled by Evasive | 647 | tracker, key | 8 | 3 | T01 | +5 |
| 21 | Evasive Shuriken Malice | 655 | tracker, key | not measurable (last skill) | 20 | T17 | |

Notes:

- Steps 14 and 15 together are 77 frames against 67 on the sheet; that sum
  is exact. The split is not: Decapitation's first visible effect is at
  frame 461, and its real start is up to about 9 frames earlier.
- The tracked 12 s icon at frame 510 is Moon Dive: Shift + X lights on the
  overlay on the same frame.
- The run is played exactly as the written combo. No extra inputs.

Totals, steps 2 to 20 (start of Malice to start of the last skill):

| | frames | time_s |
|---|---|---|
| Measured | 524 | 8.733 |
| Sheet, same steps | 503 | 8.383 |
| Delta | +21 (+4.2%) | |

## S12 (Leistar): combo B2

Frames count from 21:30.0 of the video. There is no key overlay.

| skill | start_frame | basis | measured_frames | sheet_frames | sheet_row | delta |
|---|---|---|---|---|---|---|
| Unidentified tracker icon, shows 5 s | 47 | tracker | | | | |
| Shadow Slash | 150 | tracker | not comparable (pause before next skill) | | | |
| Beheading the Dead, first hit, cancelled by Malice | 260 | tracker | 15 | none | none | |
| Shuriken Malice, then probably Shadow Slash and Heart Aiming | 275 | tracker; animation for the rest | 30 for all three | 40 | T18 + T31 + T02 | -10 |
| Fatal Blow | 305 | tracker | 12 | 12 | T09 | 0 |
| Evasive Shuriken Malice | 317 | tracker | 30 | 20 | T17 | +10 |
| Blade Spin | 347 | tracker | 33 | 33 | T06 | 0 |
| Fox Claw | 380 | tracker | 29 | 30 | T14 | -1 |
| Black Moonlight, flow from Fox Claw | 409 | tracker | 37 | 29 | T03 | +8 |
| Ghost Claw | 446 | animation (claw effect first at 455, less the 9-frame lag seen in S06) | 47 | 50 | T15 | -3 |
| Shuriken Flight | 493 | tracker | 42 | 47 | T10 | -5 |
| Shuriken Malice | 535 | tracker | 13 | 19 | T18 | -6 |
| Shadow Stomp | 548 | tracker | 21 | 21 | T27 | 0 |
| Cut Throat | 569 | tracker | 18 | 17 | T07 | +1 |
| Decapitation, cancelled by Moon Dive | 587 | quick slot row beside the character (slot 2 goes dark and shows 12 s) | 45 | 50 | T12 | -5 |
| Moon Dive, cancelled by Smokescreen | 632 | animation (the view jumps to the landing spot between 631 and 632) | 16 | 34 | T11 | -18 |
| Smokescreen | 648 | tracker | 38 | 11 | T23 | +27 |
| Red Rain | 686 | tracker | 71 | 75 | T22 | -4 |
| Fox Claw | 757 | tracker | 29 | 30 | T14 | -1 |
| Fatal Blow | 786 | tracker | 13 | 12 | T09 | +1 |
| Shuriken Malice, cancelled by Evasive | 799 | tracker | 9 | 3 | T01 | +6 |
| Evasive Shuriken Malice | 808 | tracker | not measurable (last skill) | 20 | T17 | |

Notes:

- Between Malice (275) and Fatal Blow (305) the footage shows two effects
  that are not Malice: a dark streak at about 278 and a bright burst from
  280 to 296. Shadow Slash's icon cannot show a second use (it is on
  cooldown from frame 150) and Heart Aiming has no icon. That Shadow Slash
  and Heart Aiming are what is seen is our reading: `unverified`. If right,
  Malice here is cut to about 13 frames, as it is before Shadow Stomp.
- Moon Dive and Smokescreen: Leistar's Smokescreen icon darkens 16 frames
  into Moon Dive, S06's 38 frames into it, but Moon Dive plus Smokescreen
  together take 54 frames here and 52 in S06. Smokescreen seems to be
  pressed early here and to take effect at about the same point.
- Decapitation and Moon Dive are both present; none is skipped.

What this clip shows about the written combo in S12's description:

| question | finding |
|---|---|
| Is Shuriken Flight in the combo? (missing from the inputs list) | Yes. Its icon starts a 7 s cooldown at frame 493 |
| Is Red Rain in the combo? (missing from the names list) | Yes. Its icon starts an 8 s cooldown at frame 686 |
| Order at the end | Smokescreen, Red Rain, Fox Claw, Fatal Blow, Malice, Evasive Malice. Both written lists put Fatal Blow before Red Rain |
| Opener | Shadow Slash is used once 110 frames before Beheading. A second use after Malice, as written, is probable but not certain (see notes) |

Start of Malice to start of the last skill: 533 frames. The sheet gives 533
for the same skills.

## Skill by skill: both clips against the sheet

| skill and situation | S06_frames | S12_frames | sheet_frames | sheet_row | finding |
|---|---|---|---|---|---|
| Beheading the Dead, first hit, cancelled by Malice | 14 | 15 | none | none | New value. The sheet has no row for it |
| Shuriken Malice, followed by Fatal Blow | 18 | | 19 | T18 | Agrees |
| Shuriken Malice, followed by Shadow Stomp | 13 | 13 | 19 | T18 | 6 frames faster in both clips. Shadow Stomp seems to cut Malice short |
| Shuriken Malice, cancelled by Evasive | 8 | 9 | 3 | T01 | 5 to 6 frames slower in both clips |
| Shadow Slash, 1 hit | 7 to 9 | | 10 | T31 | Agrees or slightly faster |
| Heart Aiming, followed by Evasive Shuriken Malice | 11 | | 11 | T02 | Evasive Malice cancels it like Malice does. The sheet only names Malice and Fatal Blow |
| Fatal Blow | 10 to 12, 10 | 12, 13 | 12 | T09 | Agrees |
| Evasive Shuriken Malice, followed by Blade Spin | 29 | 30 | 20 | T17 | 9 to 10 frames slower in both clips |
| Blade Spin | 32 | 33 | 33 | T06 | Agrees |
| Fox Claw | 30 | 29, 29 | 30 | T14 | Agrees |
| Black Moonlight, flow from Fox Claw | 37 | 37 | 29 | T03 | 8 frames slower in both clips |
| Ghost Claw, full | 50 | 47 | 50 | T15 | Agrees |
| Shuriken Flight | 41 | 42 | 47 | T10 | 5 to 6 frames faster in both clips |
| Shadow Stomp | 22 | 21 | 21 | T27 | Agrees |
| Cut Throat | 20 | 18 | 17 | T07 | Agrees within 3 frames |
| Decapitation, cancelled by Moon Dive | 57 | 45 | 50 | T12 | Exact starts from the quick slot bars. S12's end (Moon Dive start) is read from the animation |
| Cut Throat + Decapitation | 77 | 63 | 67 | T07 + T12 | Exact sums. The two clips differ by 14 frames |
| Moon Dive + Smokescreen | 52 | 54 | 45 | T11 + T23 | 7 to 9 frames slower in both clips |
| Red Rain | 75 | 71 | 75 | T22 | Agrees |

Summary:

- About half the skills agree with the sheet within 2 frames.
- Where the two clips can both be read from the tracker, they agree with
  each other within 1 frame, including where they disagree with the sheet.
  So those differences are not one player's execution.
- The differences go both ways and mostly cancel: S06's whole combo is 4.2%
  longer than the sheet says; S12's is the same length.
- The largest difference in ranking terms: the sheet's top entry, Malice
  cancelled by Evasive Malice, is 3 frames on the sheet and 8 to 9 in
  footage. At 8 frames its `%/s` is 192435.75, not 513162.00.
- Four situations are slower than the sheet in both clips (Evasive Malice
  before Blade Spin, Black Moonlight, Moon Dive + Smokescreen, cancelled
  Malice) and two are faster (Shuriken Flight, Malice before Shadow Stomp).

More timings of the same kind are in [`freestyle.md`](freestyle.md). String
demonstrations in S12 repeat two findings: Malice cancelled by Evasive
Malice takes 8 to 12 frames, and Evasive Malice takes 27 to 28 frames before
Shadow Stomp. A third player (S13) changes the picture for the first: that
player does the Malice cancel in 2 to 4 frames, six times, which is the
sheet's 3. So the sheet's value is achievable and the 8 to 12 frames of S06
and S12 is how those two players press it, not a limit of the game. S13 also
takes 23 to 24 frames for Evasive Malice before Shadow Stomp, and agrees
with S06 and S12 that Black Moonlight takes 36 to 39 frames, not 29.

A fourth player (S14) is timed in [`combos.md`](combos.md), combo B3. That
player also takes 34 to 36 frames for Black Moonlight, and does the Malice
cancel in 3 to 9 frames.

## Effect on combo DPS

Damage is unchanged (S01 values, see [`combos.md`](combos.md)); only time
changes. The last skill's time is taken from the sheet (20 frames).

| combo | basis | steps | frames | time_s | dps_pct_s |
|---|---|---|---|---|---|
| B1 | Sheet timings | 2 to 21 | 523 | 8.717 | 96376.22 |
| B1 | Measured (S06) | 2 to 21 | 544 | 9.067 | 92655.82 |
| B1 | Measured (S06), with step 1 | 1 to 21 | 558 | 9.300 | 94420.84 |
| B2 | Sheet timings | 2 to 22 | 553 | 9.217 | 95896.83 |
| B2 | Measured (S12) | 2 to 22 | 553 | 9.217 | 95896.83 |
| B2 | Measured (S12), with step 1 | 1 to 22 | 568 | 9.467 | 97382.06 |

The measured B2 rows assume the Shadow Slash and Heart Aiming of the written
combo are in the run (see the S12 notes).

Cooldowns in the measured runs: Malice is reused after 249 frames (4.150 s)
in S06 and after 260 and 264 frames in S12, so the one-frame shortfall that
the sheet timings give for B1's last Malice does not occur in practice.

## Open questions

- How S01 counts frames (first input to next input, or animation start to
  cancel point). Its source sheet could not be opened.
- Whether Evasive Shuriken Malice is really 29 to 30 frames before Blade
  Spin, or whether Blade Spin (a quick slot skill) adds an input delay.
- Why Decapitation before Moon Dive takes 57 frames in S06 and 45 in S12.
  Both starts are exact (quick slot bars); S12's Moon Dive start is from
  the animation, and S12's Ghost Claw start on its quick slot row is frame
  444.
- Whether Leistar's run has Shadow Slash and Heart Aiming after Malice.
- Whether the sheet's "Attack Speed Before BSR 65%" is the same setup as
  the assumed baseline (level 5 plus the 15% buff). If it is, the
  differences found here are not caused by attack speed.
