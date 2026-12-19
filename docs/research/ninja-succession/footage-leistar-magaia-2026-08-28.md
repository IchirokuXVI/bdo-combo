# Succession Ninja: Leistar's Magaia Temple combo, from footage (S25)

Checked: 2026-12-18. Region: EU (the video's in-game clock and server list;
not stated by the author). Mode: PvE.
Patch: footage published 2026-08-28: after the 2026-08-06 attack speed
change, before the 2026-10-08 base stat rework
([`patches.md`](patches.md)). Timings may be stale for the live game.

Source: S25 in [`../sources.md`](../sources.md). Earlier measurements and
the method: [`frame-measurements.md`](frame-measurements.md).

## What the clip is

| item | value |
|---|---|
| Video | "BDO / Succession Ninja / Magaia Temple / EDANIA 2 PVE combo guide", Leistar, <https://www.youtube.com/watch?v=LjldTAspD4I> |
| Format | 2560x1440 at 60 frames per second (served as 1440p60, 2026-12-18) |
| Combo clip | 0:26.43 (first skill) to 0:39.87 (the video cuts away), at Scarecrows in Battle Arena |
| Breakdown | 0:40 to 1:25: each skill shown with its icon and input as a caption. Used here to name the icons |
| Attack speed | Level 5, with the Shadow Slash buff (+15%) up from the start (user, 2026-12-18). The tracker agrees: Shadow Slash was used at 0:24.45, before the combo. Ghost Claw's +15% for 10 s (tooltip, [`skills.md`](skills.md)) does not stack with Shadow Slash's: each refreshes the other (user, 2026-12-18). So attack speed stays at level 5 plus 15% for the whole clip |
| Author's note | Based on Elmermol's combo (B1, S06), adapted for the spot. Same author as S12 (combo B2) |

## Method

The same as [`frame-measurements.md`](frame-measurements.md), basis `tracker`:
start of a skill = first frame its cooldown slot goes dark.
Code: browser helpers in
[`../../../scripts/research/video-frame-scan.js`](../../../scripts/research/video-frame-scan.js)
(`playScan2` was written in this session and is not in that file). The video was
played at 0.25 speed and each decoded frame was compared with a template frame
taken before the combo. All 841 frames from 0:26.0 to 0:40.0 were captured,
with no frame skipped.

- Frames count from 0:26.433 (frame 0 = Red Rain).
- `measured_frames` = frames to the next skill's start, input to input.
  It includes the player's own delay.
- Quick slots light up when pressed 6 or 7 frames before they go dark
  (Blade Spin: lit 29.450, dark 29.550; Ghost Claw: lit 31.300, dark 31.417).
  The table uses the dark frame for every skill, so all rows are measured the
  same way.
- Heart Aiming, Moon Dive and Alert Stance have no slot on screen and
  were not timed. Their row shows the window they fall in.

## The combo as played

The author's written order (video description) matches what the trackers show,
step for step. `S12 B2` is the same step in Leistar's later video
([`frame-measurements.md`](frame-measurements.md)), for comparison.

| # | skill | input (author) | start_frame | video_time_s | measured_frames | basis | S12 B2 frames |
|---|---|---|---|---|---|---|---|
| 0 | Shadow Slash, before the combo, for its buff | A/D + LMB | -119 | 24.450 | | tracker | |
| 1 | Red Rain | S + RMB | 0 | 26.433 | 73 | tracker (cooldown slot and quick slot 2) | 71 |
| 2 | Shuriken Malice | Q | 73 | 27.650 | 17 | tracker | 30 for steps 2 to 4 |
| 3 | Shadow Slash | A/D + LMB | 90 | 27.933 | 40 for steps 3 and 4 | tracker (dark from 27.933, shows 3 s) | |
| 4 | Heart Aiming | RMB, pressed as Shadow Slash ends | between 90 and 130 | | | not timed: no slot | |
| 5 | Fatal Blow | LMB + RMB | 130 | 28.600 | 26 | tracker | 12 |
| 6 | Evasive Shuriken Malice | A/D + Q | 156 | 29.033 | 31 | tracker | 30 |
| 7 | Blade Spin | quick slot 1 | 187 | 29.550 | 32 | quick slot | 33 |
| 8 | Fox Claw | Shift + RMB | 219 | 30.083 | 29 | tracker | 29 |
| 9 | Beheading the Dead, flow from Fox Claw | hold RMB, Shift + E to cancel | 248 | 30.567 | 14 | tracker | not in B2 |
| 10 | Alert Stance | (part of the Beheading cancel) | between 248 and 262 | | | not timed: no slot | |
| 11 | Black Moonlight | Shift + C | 262 | 30.800 | 37 | tracker | 37 |
| 12 | Ghost Claw | quick slot (mouse button) | 299 | 31.417 | 48 | quick slot | 47 |
| 13 | Shuriken Flight, both parts | S + Q, then LMB or RMB for the second part | 347 | 32.217 | 41 | tracker | 42 |
| 14 | Shuriken Malice | Q | 388 | 32.900 | 12 | tracker | 13 |
| 15 | Shadow Stomp | E + S | 400 | 33.100 | 22 | tracker | 21 |
| 16 | Cut Throat | F | 422 | 33.467 | 18 | tracker | 18 |
| 17 | Decapitation | Shift + Z (also on a mouse-button quick slot) | 440 | 33.767 | 67 for steps 17 and 18 | quick slot | 61 for both |
| 18 | Moon Dive | Shift + X | between 440 and 507 | | | not timed: no slot | |
| 19 | Smokescreen | Space | 507 | 34.883 | 15 | tracker | |
| 20 | Ankle Cutter (filler), both parts | Shift + LMB, then RMB for the second part | 522 | 35.133 | 60 | tracker | |
| 21 | Crescent Slash (filler), both parts | S + LMB, then RMB for the second part | 582 | 36.133 | 65 | tracker | |
| 22 | Dark Frenzy (filler) | S + C | 647 | 37.217 | 159 to the cut; the end is not shown | tracker | |

Totals (`measured`):

| span | frames | time_s |
|---|---|---|
| Red Rain to Smokescreen's start (steps 1 to 19) | 507 | 8.450 |
| Red Rain to Dark Frenzy's start (steps 1 to 22) | 647 | 10.783 |

Notes:

- Two-part skills (user, 2026-12-18): Shuriken Flight, Ankle Cutter and
  Crescent Slash each have a second part pressed after the first. For Ankle
  Cutter and Crescent Slash the first part does almost no damage and the
  second part does most of it (tooltip: 864% x2 then 8732% x2, and 825% x2
  then 8808% x2, [`skills.md`](skills.md)). Each row runs from the skill's
  start to the next skill's start, so it covers both parts. Where the
  second part starts was not measured.
- Red Rain to Malice takes 73 frames. Red Rain is used in both videos at
  about the same length (71 in B2), so this is the skill, not a pause.
- Steps 2 to 4 take 57 frames here, against 30 in B2. Here Shadow Slash is
  clearly used (its slot goes dark at 90); in B2 that was only a reading
  of the effects.
- Fillers: the description says "FILLER" after Smokescreen. In this run
  they are Ankle Cutter, Crescent Slash and Dark Frenzy, in that order.
  The breakdown names the same three as clean-up skills.
- Shadow Slash came off cooldown again at 31.0 and was not used.
  The breakdown has an optional "Shadow Slash for repositioning" after
  Black Moonlight; it was not used in this run.

## Cooldown slot layout

Cooldown slots in a grid left of the character, centred about 280 px left
of and 200 px above the character on the 2560x1440 frame. Slots are about
50 px apart across and down, and touch (no gap). Icons named from the
breakdown captions and the icon set in
[`../ui-layout/icons/`](../ui-layout/icons/). The step numbers are from the
table above.

```
             col 1    col 2    col 3    col 4    col 5
row 0                          DD
row 1                 AC       CS       SF
row 1.5      SS
row 2                 BJ       M        EM       FB
row 2.5      NS
row 3                 GG       ST       BH       BM
row 4                 RR       SM       FC
row 5                 DF                CT
```

Column 1 is offset by half a row: Shadow Slash sits between rows 1 and 2,
Ninja Step between rows 2 and 3.

| slot | skill | step used |
|---|---|---|
| row 0, col 3 | Death's Descent | not used |
| row 1, col 2 | Absolute: Ankle Cutter (codex 3112) | 20 |
| row 1, col 3 | Absolute: Crescent Slash (codex 3113) | 21 |
| row 1, col 4 | Shuriken Flight | 13 |
| row 1.5, col 1 | Shadow Slash | 0, 3 |
| row 2, col 2 | Block Jump | not used |
| row 2, col 3 | Shuriken Malice | 2, 14 |
| row 2, col 4 | Evasive Shuriken Malice | 6 |
| row 2, col 5 | Fatal Blow | 5 |
| row 2.5, col 1 | Ninja Step | not used |
| row 3, col 2 | Ghost Greeting | not used |
| row 3, col 3 | Shadow Stomp | 15 |
| row 3, col 4 | Beheading the Dead | 9 |
| row 3, col 5 | Black Moonlight | 11 |
| row 4, col 2 | Red Rain | 1 |
| row 4, col 3 | Smokescreen | 19 |
| row 4, col 4 | Fox Claw | 8 |
| row 5, col 2 | Dark Frenzy | 22 |
| row 5, col 4 | Cut Throat | 16 |

19 cooldown slots. Not on the grid: Heart Aiming, Moon Dive, Blade Spin,
Ghost Claw, Decapitation.

How the grid is read (our reading; the author does not explain it): it is
not in combo order. The main loop runs down the middle: Malice, Evasive
Malice and Fatal Blow on row 2; Shadow Stomp, Beheading and Black Moonlight on
row 3; Red Rain, Smokescreen and Fox Claw on row 4. The fillers (Ankle
Cutter, Crescent Slash, Dark Frenzy) sit at the edges, and the movement
skills are in the left column.

Ankle Cutter and Crescent Slash are in their **Absolute** versions, with
gold frames: Absolute: Ankle Cutter (3112) and Absolute: Crescent Slash
(3113), [BDO Codex](https://bdocodex.com/us/skill/3113/), checked
2026-12-18. Both can go in a quick slot. Each also has a Succession version
with a red frame and a name that starts with "Succession: " (5322, 5321).
The Succession version cannot be used on its own: it runs by itself after
the Absolute skill, and a cooldown slot holding it does not work (user,
2026-12-18). In this clip both gold slots go dark the moment the skill is
used.

Icons that do not match our icon set exactly (`unverified`):

- Ankle Cutter: not in [`../ui-layout/icons/`](../ui-layout/icons/). Named
  from the breakdown caption, and the description lists it as a clean-up
  skill.
- Crescent Slash: our `CS` icon is the red-framed Succession version; this
  slot shows the gold-framed Absolute one. The picture is the same.
- Block Jump and Ghost Greeting: from the icon set only; never used, so no
  caption or tracker confirms them.

## Quick slot bar

The bar below the character, read at 0:26.0:

| key | item | used in combo |
|---|---|---|
| 1 | Blade Spin | step 7 |
| 2 | Red Rain | step 1 (its slot darkens with the cooldown slot) |
| 3 | Boss Slaughter | no |
| 4 | Target Chase | no |
| 5 | Malicious Cut | no |
| 6 to 8 | potions and food | no |
| mouse button | Decapitation | step 17 |
| mouse button | Ghost Claw | step 12 |
| no key shown | a pet or emote item, a potion | no |

The two slots after 8 have the key label "MouseFunction": they are bound
to mouse buttons. Which buttons cannot be read.

## Open questions

- Start frames of Heart Aiming, Moon Dive and Alert Stance. They have no
  slot on screen and show no key, so only the animation could tell
  (±5 frames, [`frame-measurements.md`](frame-measurements.md)).
- How long Dark Frenzy lasts here: the video cuts away before it ends.
- Whether these timings still hold after the 2026-10-08 patch.
