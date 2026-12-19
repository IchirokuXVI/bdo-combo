# Succession Ninja: Dark Frenzy and what cancels it (S26)

Checked: 2026-12-18. Region: EU. Mode: PvE, Scarecrows in the Battle Arena.
Patch: live on 2026-12-18.

Frames are `measured` by us from S26 (see [`../sources.md`](../sources.md)),
at 60 frames per second. Code:
[`video_cells.py`](../../../scripts/research/video_cells.py) (ffmpeg reads
the key overlay, the cooldown slots and the buff icon on every frame) and
[`video_tries.py`](../../../scripts/research/video_tries.py) (finds the
marks and prints each try's timeline; `--sudden` for the slot frames below,
and `--only 36 --back 150 --sudden` for the 10:33 group).

## The recording

| item | value |
|---|---|
| File | The project owner's recording `2026-12-18 20-14-14.mp4`, 17:06 long, 3440x1440 at 60 frames per second. Not published |
| Input log | Lost: the 20-minute log was overwritten by a second run with the same file name. Inputs here come from the on-screen key overlay instead (a key is lit while held) |
| Character | Attack speed level 5 throughout (owner) |
| Marking | Throwing Kick (quick slot 5) after each try. 54 marks found from the moment its icon's gold frame goes dark for the cooldown; a 55th, at 17:00.7, is at the very end of the recording and holds no try |
| Buff | Read by eye from the buff column left of the character, on the frame Dark Frenzy starts. The attack speed buff (+15%, 10 s) is the icon with a red and yellow background and an almost white sword; it comes from Shadow Slash (D + LMB) or Ghost Claw, which refresh it and do not stack. The dark red icon with a sword is a different buff, +20 AP (owner, 2026-12-18) |

Rules from the owner (2026-12-18): Dark Frenzy can be cancelled once its
third attack is done, at any moment after that; the rest of its damage is
lost. Players often advise cancelling it early, at the earliest moment, for
example with Ghost Claw, even though that gives lower DPS.

## How a try is read

- **Start:** the frame S + C lights on the key overlay. Dark Frenzy's slot
  goes dark on the same frame in nearly every try. Its swirl shows on screen about 16 frames later.
- **Cancel input:** the first action key pressed after the start.
  Movement keys alone (W, A, S, D) are not counted.
- **Cancel starts:** the frame the cancelling skill's slot goes dark
  (its brightness falls below 85% of the 5 frames before). Only skills with
  a slot in the layout, and off cooldown, show this. In the table, `slot` is
  empty when it did not show. Checked against the animation in try 5 only:
  the explosion shows within 2 frames of Smokescreen's slot going dark.
- Frame counts are from the start of Dark Frenzy.

## Results

Frames to the cancelling skill's slot going dark. The cancel key was
pressed 7 to 20 frames into Dark Frenzy, except for Ghost Claw (key press not
visible) and the 10:33 group (10 to 34 frames), so each skill probably came
out at the first moment the game allowed it.

| cancelled by | input | attack speed buff | cancel starts at frame | tries |
|---|---|---|---|---|
| Smokescreen | Space | yes | 45, 45, 45, 46, 46, 46, 47 | 9, 10, 14, 16, 17, 42, 50 |
| Smokescreen | Space | no | 49, 50, 50, 50, 50 | 1, 5, 7, 20, 22 |
| Evasive Malice | D + Q | no | 47 | 31 |
| Moon Dive | Shift + X | no | 50 | 27 (marked at 6:35) |
| Decapitation | Shift + Z | no | 152 | 26 |
| Boss Slaughter | Shift + F | no | 128 | 39 |
| Shadow Slash | D + LMB | probably yes | 115 to 140, typically 128 to 137 | the 10:33 group below |
| Shadow Slash | D + LMB | no | 152 | 30 |
| Crescent Slash | S + LMB | yes | 136, 137, 137, 138, 138, 138 | 2 (2 s of buff left), 11, 13, 15, 18, 24 |
| Crescent Slash | S + LMB | no | 149, 150, 151, 151, 152 | 3a, 4, 6, 19, 21 |
| Red Rain | S + RMB | no | 151, 151 | 28, 41 |
| Fatal Blow | W + LMB + RMB | no | 138, 152 | 38, 35 |
| Ghost Claw | quick slot (not on the key overlay) | no | 140 | 33 |
| Shuriken Flight | S + Q | no | 150 | 29 |
| Black Moonlight | Shift + C | no | 156 | 32 |

What this suggests (`unverified`, our reading):

- Two groups. Smokescreen, Evasive Malice and Moon Dive cut Dark Frenzy at
  frame 45 to 47 with the attack speed buff and 47 to 50 without: right
  after its third attack, as the owner described.
- Crescent Slash is not a cancel: those tries are the owner's full Dark
  Frenzy (see below). The full skill lasts 136 to 138 frames with the buff
  and 149 to 152 without. Red Rain, Shuriken Flight, Black Moonlight,
  Decapitation and Shadow Slash without the buff (150 to 156) also start only when Dark
  Frenzy has ended.
- Boss Slaughter (128), without the buff, starts before the full length of
  149 to 152 frames, so it seems to cut it, but much later than the early
  group. One try.
- Fatal Blow is unclear: 138 in try 38 and 152 in try 35, both without the
  attack speed buff.
- Ghost Claw, the cancel players advise, started at frame 140 in its one
  try (33), without the buff: about 10 frames before the full length. It is
  on a quick slot, so the frame its key was pressed is not known; whether it can come earlier is not shown here.
- Tries 47, 48 and 49 have no follow-up before Throwing Kick, which came
  159 to 169 frames after the start, pressed by hand.

## Full Dark Frenzy

The owner's full Dark Frenzy tries (owner, 2026-12-19): Crescent Slash
pressed early and held, so it starts as soon as Dark Frenzy lets it.

| owner's note | Dark Frenzy starts (video) | attack speed buff | Crescent Slash starts at frame |
|---|---|---|---|
| 0:40, no buff | 0:35.97 (try 2) | 2 s left at the start, so gone after frame 120 | 136 |
| within 15 s, not marked | 0:47.90 (try 3a) | none | 149 |
| 1:06 | 1:02.52 (try 4) | none | 151 |
| 1:21 | 1:17.70 (try 6) | none | 151 |

Without the buff: 149 to 151 frames here (149 to 152 over all five tries), matching S24
(`practice-ninja-step-2026-12-16.md`: 150 frames with no buff). Try 2 ran at the with-buff length
(136, like tries 11 to 24) although the buff ran out during it, which
suggests the speed is set when Dark Frenzy starts (`unverified`, one try).

## Shadow Slash, Heart Aiming, Fatal Blow (8:31 to 10:33)

Each attempt: Dark Frenzy (S + C), Shadow Slash pressed at once (D + LMB),
then RMB for Heart Aiming and W for Fatal Blow. Frames are slot darkening;
`SS`, `HA`, `FB` are frames from Dark Frenzy's start. A Heart Aiming slot
that does not go dark means Fatal Blow followed Shadow Slash directly and
Heart Aiming was skipped. The Shadow Slash slot also flickers with light
effects, so its frame is less sure than the others.

| video time (s) | SS | HA | FB | SS to HA | HA to FB | RMB to W (frames) | Heart Aiming |
|---|---|---|---|---|---|---|---|
| 511.47 | 140 | | 169 | | | 0 | skipped |
| 524.10 | 137 | | 171 | | | 0 (together) | skipped |
| 545.15 | 130 | | 165 | | | 1 | skipped |
| 552.83 | 129 | 141 | none | 12 | | 11 | used; no Fatal Blow followed |
| 574.08 | 137 | | 150 | | | 0 (together) | skipped |
| 583.65 | 134 | | 141 | | | 1 | skipped |
| 591.15 | 115 | 158 | 171 | 43 | 13 | 20 | used |
| 598.78 | 128 | | 140 | | | 18 | skipped |
| 606.10 | unclear | 141 | 154 | | 13 | 17 | used |
| 621.12 | 137 | | 143 | | | 5 | skipped |
| 628.42 | 133 | 141 | 152 | 8 | 11 | 14 | used (marked, 10:33) |

In the attempts where Heart Aiming came out, W was pressed 11 to 20 frames
after RMB; in most where it was skipped, RMB and W came within 5 frames.
When it worked, Fatal Blow started 11 to 13 frames after Heart Aiming.
The marked success: Shadow Slash to Fatal Blow in 19 frames.

## Every try

`cancel key` = frames from the start to the cancel key; `slot` = frames to the
cancelling skill's slot going dark; `mark` = frames to Throwing Kick.

| try | video time (s) | buff | cancel input | cancel key | slot | mark |
|---|---|---|---|---|---|---|
| 1 | 15.78 | none | Smokescreen | 9 | 49 | 96 |
| 2 | 35.97 | attack speed, 2 s left | Crescent Slash | 15 | 136 | 177 |
| 3a | 47.90 | none | Crescent Slash (not marked) | 18 | 149 | |
| 3 | 55.23 | none | Smokescreen | 10 | | 79 |
| 4 | 62.52 | none | Crescent Slash | 18 | 151 | 192 |
| 5 | 70.28 | none | Smokescreen | 11 | 50 | 84 |
| 6 | 77.70 | none | Crescent Slash | 13 | 151 | 190 |
| 7 | 85.50 | none | Smokescreen | 10 | 50 | 85 |
| 8 | 111.70 | none | Smokescreen | 10 | | 81 |
| 9 | 130.80 | attack speed | Smokescreen | 17 | 45 | 103 |
| 10 | 169.58 | attack speed | Smokescreen | 15 | 46 | 69 |
| 11 | 177.08 | attack speed | Crescent Slash | 14 | 137 | 170 |
| 12 | 184.52 | attack speed | Smokescreen | 42 | 45 | 105 |
| 13 | 192.02 | attack speed | Crescent Slash | 10 | 138 | 177 |
| 14 | 200.57 | attack speed | Smokescreen | 17 | 47 | 69 |
| 15 | 208.17 | attack speed | Crescent Slash | 11 | 138 | 174 |
| 16 | 216.30 | attack speed | Smokescreen | 20 | 46 | 97 |
| 17 | 228.62 | attack speed | Smokescreen | 8 | 45 | 89 |
| 18 | 237.12 | attack speed | Crescent Slash | 13 | 137 | 180 |
| 19 | 247.38 | none | Crescent Slash | 14 | 152 | 252 |
| 20 | 261.53 | none | Crescent Slash, then Space (Smokescreen came out) | 20 | 50 | 71 |
| 21 | 269.32 | none | Crescent Slash | 8 | 150 | 188 |
| 22 | 278.35 | none | Smokescreen | 12 | 50 | 87 |
| 24 | 297.48 | attack speed | Crescent Slash | 8 | 138 | 172 |
| 25 | 368.03 | none | Malice | 10 | | 99 |
| 26 | 383.47 | none | Shift + Z (Decapitation) | 11 | 152 | 321 |
| 27 | 392.83 | none | Shift + X (Moon Dive) | 10 | 50 | 136 |
| 28 | 401.35 | none (+20 AP buff, 3 s left) | Red Rain | 13 | 151 | 260 |
| 29 | 408.78 | none | S + Q (Shuriken Flight) | 15 | 150 | 205 |
| 30 | 425.90 | none (white figure buff) | Shadow Slash, then LMB + RMB | 14 | 152 | 341 |
| 31 | 443.22 | none | Evasive Malice | 18 | 47 | 103 |
| 32 | 456.30 | none | Shift + C (Black Moonlight) | 7 | 156 | 214 |
| 33 | 463.52 | none (red claw buff) | Ghost Claw (quick slot), Space later | | 140 | 322 |
| 34 | 471.32 | none (red claw buff) | Shift + RMB (Fox Claw) | 8 | | 200 |
| 35 | 489.78 | none (purple buff) | W + LMB + RMB (Fatal Blow) | 15 | 152 | 230 |
| 36 | 628.42 | attack speed, +20 AP | Shadow Slash, Heart Aiming, Fatal Blow (see above) | 16 | 133 | 266 |
| 37 | 669.60 | attack speed | none | | | 147 |
| 38 | 707.82 | none | W + LMB + RMB (Fatal Blow), repeated | 12 | 138 | 249 |
| 39 | 719.62 | none (shield buff) | Shift + F (Boss Slaughter) | 8 | 128 | 190 |
| 40 | 727.00 | attack speed | Shift + Q | 16 | | 213 |
| 41 | 736.47 | none (+20 AP buff, 3 s left) | Red Rain | 12 | 151 | 251 |
| 42 | 744.32 | attack speed | Smokescreen | 10 | 46 | 144 |
| 43 | 754.37 | attack speed | F (Cut Throat) | 13 | | 124 |
| 44 | 762.20 | attack speed | Malice | 122 | | 147 |
| 45 | 771.73 | attack speed | Malice | 126 | | 170 |
| 46 | 780.10 | attack speed | Malice | 110 | | 141 |
| 47 | 789.23 | none | none | | | 169 |
| 48 | 797.13 | none | none | | | 159 |
| 49 | 807.53 | none | none | | | 169 |
| 50 | 817.10 | attack speed | Smokescreen | 19 | 45 | 88 |
| 51 | 824.38 | attack speed | Malice | 18 | | 97 |
| 52 | 831.72 | attack speed | Smokescreen | 125 | 125 | 152 |
| 53 | 847.28 | attack speed | Malice | 122 | | 142 |

Try 23 (284.08 s) and try 54 (879.82 s) have no Dark Frenzy: try 23 is a
screen change (every slot darkens at once); try 54 is Shadow Slash and
Crescent Slash.

## Open questions

- **Malice, Cut Throat, Fox Claw and Shift + Q** (tries 25, 34, 40, 43, 44
  to 46, 51, 53): their slots were already dark (on cooldown) or did not
  change, so when they cut Dark Frenzy is not measured. Reading it needs
  the animation, frame by frame.
- **Ghost Claw earlier than frame 140.** One try, and its key press cannot
  be seen. A try with the quick slot pressed as Dark Frenzy starts would
  show whether it belongs to the early group.
- **The other buffs** (white figure, red claw, shield, purple): which
  skill gave them.
