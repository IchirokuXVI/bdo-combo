# Succession Ninja: combos and DPS

Checked: 2026-12-14; A1 and A2 again 2026-12-25. Region: NA/EU. Mode: PvE.
Patch: live as of 2026-12-14 (newest Ninja entry in the Class Hub change log:
2026-11-12).

Method: [`../../../specs/dps-method.md`](../../../specs/dps-method.md).
Skill data and row ids (`T01`…): [`skills.md`](skills.md).
Sources (`S01`…): [`../sources.md`](../sources.md).

All figures are without Black Spirit's Rage unless a column says `bsr`.
Every combo here is a single pass, not a loop: the window is first skill to
end of last skill.

## Summary

Part A has a published DPS. Part B has none; we computed it.

| id | combo | source | type | time_s | dps_pct_s | confidence |
|---|---|---|---|---|---|---|
| A1 | Generic combo | S01, S03 | A | 8.683 | 92049.22 | `reproduced` (ours 92317.67, +0.29%); skills confirmed by the sheet, order `unverified` |
| A2 | Propaganda Combo | S01 | A | 10.783 | 87330.10 | `reproduced` (ours 87978.61, +0.74%); order `unverified` |
| B1 | Elmermol DPS combo, steps 2 to 21 | S02, S06 | B | 8.717 | 96376.22 | `estimated`; with times measured from footage: 9.067 s, 92655.82 |

| B2 | Leistar main damage combo, steps 2 to 22 | S12 | B | 9.217 | 95896.83 | `estimated`; the source's two lists disagree on two steps |
| B3 | AdoSGames loop combo | S14 | B | 9.217 first pass; about 10.6 per loop | 76036 first pass; about 64200 looped | `estimated`; times measured from footage |
| B4 | Recknin low-APM loop | S16 | B | about 13.6 per loop | about 61400 | `estimated`; slow by design, and the player may have a +25% attack speed buff |

Both B combos were also timed frame by frame from their videos; see
[`frame-measurements.md`](frame-measurements.md).

B1 and B2 are not comparable with A1 as a ranking: each leaves out its own
first step and rests on a judgement. See their notes. B2 is B1 adapted by a
second author, so the two are one combo family, not two independent combos.

## A1: Generic combo

Source: S01 tab `28/8/25`, row "Generic combo". S03 publishes the same row as
the Succession Ninja entry of its cross-class table and describes the class
as "High Burst/Great Repositioning".
Author's assumptions: crit damage 279.50%, crit rate 63%, attack speed as in
`dps-method.md`.

Published figures:

| | total_damage | frames | time_s | dps_pct_s |
|---|---|---|---|---|
| Non BSR | 799294.0508 | 521 | 8.683 | 92049.22 |
| BSR | 816121.0988 | 490 | 8.167 | 99933.20 |
| Non BSR, older tab `pre-28/8/25` | 720060.0176 | 524 | 8.733 | 82449.62 |

The list below is the sheet's own: the total of the row is a formula that
names each skill row it adds (read 2026-12-25 from the Excel export; the CSV
export and the web view do not show it, see
[`../community-dps-sheets.md`](../community-dps-sheets.md)). The 19 rows it
names add up to the four totals of the current tab. They are the same 19 that
we had reconstructed on 2026-12-14 from the totals alone.

The rows below are not in the sheet's order. The formula names them in this
one: T31, T09, T18, T22, T14, T03, T06, T35, T16, T10, T12, T11, T23, T01, T17,
T27, T07, T31, T02. Whether that is the order they are pressed in is
`unverified`: the sheet does not say.

| # | skill | input | row | damage_pct | time_s | skill_dps_pct_s | share |
|---|---|---|---|---|---|---|---|
| - | Prime: Smokescreen | Space | T23 | 11890.14 | 0.183 | 64855.33 | 1.48% |
| - | Absolute: Shadow Stomp | S + E | T27 | 19723.15 | 0.350 | 56351.85 | 2.46% |
| - | Prime: Fox Claw, used on cooldown | Shift + RMB | T35 | 20021.47 | 0.500 | 40042.93 | 2.50% |
| - | Prime: Shadow Slash, 1 hit | A/D + LMB | T31 | 7475.02 | 0.167 | 44850.13 | 0.93% |
| - | Prime: Shadow Slash, 1 hit | A/D + LMB | T31 | 7475.02 | 0.167 | 44850.13 | 0.93% |
| - | Prime: Shuriken Malice, cancelled by Evasive | Q | T01 | 25658.10 | 0.050 | 513162.00 | 3.20% |
| - | Prime: Evasive Shuriken Malice | A/D + Q | T17 | 25658.10 | 0.333 | 76974.30 | 3.20% |
| - | Prime: Heart Aiming, cancelled | LMB + RMB | T02 | 43803.24 | 0.183 | 238926.76 | 5.46% |
| - | Prime: Black Moonlight, flow from Fox Claw | Shift + C | T03 | 77930.19 | 0.483 | 161234.88 | 9.72% |
| - | Prime: Blade Spin | quick slot | T06 | 73899.80 | 0.550 | 134363.27 | 9.22% |
| - | Covert: Cut Throat | F | T07 | 35384.70 | 0.283 | 124887.18 | 4.41% |
| - | Prime: Fatal Blow | W + LMB + RMB | T09 | 20481.76 | 0.200 | 102408.80 | 2.56% |
| - | Prime: Shuriken Flight | S + Q, then LMB or RMB | T10 | 75990.46 | 0.783 | 97009.10 | 9.48% |
| - | Shuriken: Moon Dive, cancelled | Shift + X | T11 | 52171.47 | 0.567 | 92067.30 | 6.51% |
| - | Ninjutsu: Decapitation, cancelled | Shift + Z | T12 | 75185.50 | 0.833 | 90222.60 | 9.38% |
| - | Prime: Fox Claw | Shift + RMB | T14 | 43769.70 | 0.500 | 87539.40 | 5.46% |
| - | Prime: Beheading the Dead, flow | Shift + E | T16 | 76068.72 | 0.983 | 77358.02 | 9.49% |
| - | Prime: Shuriken Malice | Q | T18 | 25658.10 | 0.317 | 81025.58 | 3.20% |
| - | Prime: Red Rain | S + RMB | T22 | 83380.44 | 1.250 | 66704.35 | 10.40% |
| | **Total (ours)** | | | 801625.08 | 8.683 | 92317.67 | 100.00% |

Community number vs ours:

| | total_damage | time_s | dps_pct_s |
|---|---|---|---|
| Community (S01) | 799294.05 | 8.683 | 92049.22 |
| Ours | 801625.08 | 8.683 | 92317.67 |
| Delta | +2331.03 (+0.29%) | 0 | +268.45 (+0.29%) |

Cause of the delta: one row. The sheet's non-cancelled Shuriken Malice (T18)
still uses base 8346, the value from its older tab; the tooltip and the
sheet's other Malice rows give 9180. With the sheet's 8346 the totals match
to the last digit. The method was not changed to hide this.

Notes and unverified values:

- Skill order: `unverified`. The formula's order is above.
- Fox Claw appears twice within 8.683 s against a 6 s cooldown. One of the
  two uses is the reduced on-cooldown row T35.

## A2: Propaganda Combo

Source: S01 tab `28/8/25`, row "Propaganda Combo". The older tab labels it
"Armin Propaganda Combo"; S02 lists Armin as a Ninja arena player.

| | total_damage | frames | time_s | dps_pct_s |
|---|---|---|---|---|
| Non BSR | 941709.5437 | 647 | 10.783 | 87330.10 |
| BSR | 955237.7407 | 607 | 10.117 | 94422.18 |
| Non BSR, older tab | 847083.3950 | 650 | 10.833 | 78192.31 |

The skills, from the formula of the total as in A1, in the formula's order:
T31, T18, T09, T22, T14, T03, T06, T31, T02, T18, T10, T15, T17, T27, T09, T07,
T23, T16, T18, T37, T14, T12, T24. These 23 rows (`skills.md`, Table 2) add up
to the four totals of the current tab.

Community number vs ours:

| | total_damage | time_s | dps_pct_s |
|---|---|---|---|
| Community (S01) | 941709.54 | 10.783 | 87330.10 |
| Ours | 948702.63 | 10.783 | 87978.61 |
| Delta | +6993.09 (+0.74%) | 0 | +648.51 (+0.74%) |

Cause of the delta: the row of A1, T18, used three times.

Notes: whether the formula's order is the order of play is `unverified`.

## B1: Elmermol DPS combo

Skill order: entry `B1` in [`footage-combos.json`](footage-combos.json).

Sources: S06 (video description, published 2026-01-22; the video has no
captions, so there is no transcript) and S02 (Class Hub
page, same author shown as expert, same 21 steps). These are one author, so
this counts as one independent source.
Author's assumptions: none stated. The author says not to stick to set
combos and to freestyle by the priority list (S02).
Add-ons the author uses (S02): Fatal Blow, Fox Claw, Shadow Slash, Shuriken
Malice, Beheading the Dead, Red Rain. Not modelled.

Step 1, the first hit of Beheading the Dead cancelled with Malice, has no
timing in any source. Its damage would be 6804% × 2 × 2.795 = 38034.36. It
is left out of the totals. Steps 2 to 21:

| # | skill | input | row | damage_pct | time_s | skill_dps_pct_s | share |
|---|---|---|---|---|---|---|---|
| 1 | Prime: Beheading the Dead, first hit | Shift + E | none | 38034.36 | unverified | unverified | excluded |
| 2 | Prime: Shuriken Malice | Q | T18 | 25658.10 | 0.317 | 81025.58 | 3.05% |
| 3 | Prime: Fatal Blow | W + LMB + RMB | T09 | 20481.76 | 0.200 | 102408.80 | 2.44% |
| 4 | Prime: Shadow Slash, 1 hit | A/D + LMB | T31 | 7475.02 | 0.167 | 44850.13 | 0.89% |
| 5 | Prime: Heart Aiming, cancelled by Evasive Malice | RMB (S02); tooltip: LMB + RMB | T02 | 43803.24 | 0.183 | 238926.76 | 5.21% |
| 6 | Prime: Evasive Shuriken Malice | W/A/D + Q | T17 | 25658.10 | 0.333 | 76974.30 | 3.05% |
| 7 | Prime: Blade Spin | quick slot | T06 | 73899.80 | 0.550 | 134363.27 | 8.80% |
| 8 | Prime: Fox Claw | Shift + RMB | T14 | 43769.70 | 0.500 | 87539.40 | 5.21% |
| 9 | Prime: Black Moonlight, flow from Fox Claw | Shift + C | T03 | 77930.19 | 0.483 | 161234.88 | 9.28% |
| 10 | Ghost Claw, full animation | quick slot | T15 | 70221.58 | 0.833 | 84265.90 | 8.36% |
| 11 | Prime: Shuriken Flight | S + Q, then LMB or RMB | T10 | 75990.46 | 0.783 | 97009.10 | 9.05% |
| 12 | Prime: Shuriken Malice | Q | T18 | 25658.10 | 0.317 | 81025.58 | 3.05% |
| 13 | Absolute: Shadow Stomp | S + E | T27 | 19723.15 | 0.350 | 56351.85 | 2.35% |
| 14 | Covert: Cut Throat | F | T07 | 35384.70 | 0.283 | 124887.18 | 4.21% |
| 15 | Ninjutsu: Decapitation, cancelled by Moon Dive | Shift + Z | T12 | 75185.50 | 0.833 | 90222.60 | 8.95% |
| 16 | Shuriken: Moon Dive, cancelled by Smokescreen | Shift + X | T11 | 52171.47 | 0.567 | 92067.30 | 6.21% |
| 17 | Prime: Smokescreen | Space | T23 | 11890.14 | 0.183 | 64855.33 | 1.42% |
| 18 | Prime: Fatal Blow | W + LMB + RMB | T09 | 20481.76 | 0.200 | 102408.80 | 2.44% |
| 19 | Prime: Red Rain | S + RMB | T22 | 83380.44 | 1.250 | 66704.35 | 9.93% |
| 20 | Prime: Shuriken Malice, cancelled by Evasive | Q | T01 | 25658.10 | 0.050 | 513162.00 | 3.05% |
| 21 | Prime: Evasive Shuriken Malice | W/A/D + Q | T17 | 25658.10 | 0.333 | 76974.30 | 3.05% |
| | **Total, steps 2 to 21** | | | 840079.41 | 8.717 | 96376.22 | 100.00% |

Notes and unverified values:

- Confidence `estimated`: step 1 is excluded, and the times are sheet times
  that the footage only partly confirms.
- Step 1 time: not in the sheet. Measured from the footage at 14 frames
  (0.233 s); with it, and all other times measured, the combo is 878113.77
  over 9.300 s = 94420.84 `%/s`. See `frame-measurements.md`.
- Step 5 variant: the sheet says Heart Aiming is cut short when Malice or
  Fatal Blow follows; here Evasive Shuriken Malice follows. The footage
  shows 11 frames, the cancelled row T02, so T02 is used. With the
  uncancelled row T08 the total would be 8.933 s and 94038.74 `%/s`.
- With sheet times, step 20 starts 3.983 s after step 12 began, against
  Malice's 4 s cooldown: one frame short. In the footage the gap is 4.150 s,
  so the combo is legal as played; the sheet times are slightly too short
  in that stretch.- Malice rows use base 9180 (tooltip), not the sheet's stale 8346 in T18.
- Variation given by the author for Tenebraum (S02): Red Rain before Moon
  Dive, Decapitation at the end. Exact order not given; not computed.
- Author's notes (S02): do not put the Shift + Z and Shift + X skills on the
  quick slot, the quick slot versions cancel more slowly; let Ghost Claw's
  full animation play.

## B2: Leistar main damage combo

Skill order: entry `B2` in [`footage-combos.json`](footage-combos.json).

Source: S12 (video published 2026-10-06; description and auto-generated
transcript read, footage not watched). The author says the combo is copied
from Elmermol (B1) and adapted, and credits S01 for the DPS sheet.
Author's assumptions: none stated for DPS. Add-ons are stacked by the opener
(Beheading, Shadow Slash, Fatal Blow) before the main damage; not modelled.

The description gives the combo twice, as inputs and as skill names. **The
two lists disagree on two steps**:

| step | inputs list | names list |
|---|---|---|
| 11 | missing | Shuriken Flight |
| 19 | S + RMB (Red Rain) | missing |

The table uses the union of both lists (22 steps). Reason: with Red Rain in
place, the second Fox Claw starts 6.583 s after the first, just past its 6 s
cooldown; without it, Fox Claw would be on cooldown. The footage confirms
that both Shuriken Flight and Red Rain are used. It also shows the run in
the video is not played exactly as written: Fatal Blow comes after the
second Fox Claw, and Shadow Slash comes before Beheading. The table keeps
the written order. See `frame-measurements.md`.

Step 1 is the first hit of Beheading the Dead, cancelled with Malice ("slow
cast" in the source). As in B1, its time is `unverified` and it is left out.

| # | skill | input (S12) | row | damage_pct | time_s | skill_dps_pct_s | share |
|---|---|---|---|---|---|---|---|
| 1 | Prime: Beheading the Dead, first hit | Shift + E | none | 38034.36 | unverified | unverified | excluded |
| 2 | Prime: Shuriken Malice | Q | T18 | 25658.10 | 0.317 | 81025.58 | 2.90% |
| 3 | Prime: Shadow Slash, 1 hit | A/D + LMB | T31 | 7475.02 | 0.167 | 44850.13 | 0.85% |
| 4 | Prime: Heart Aiming, cancelled by Fatal Blow | RMB during Shadow Slash | T02 | 43803.24 | 0.183 | 238926.76 | 4.96% |
| 5 | Prime: Fatal Blow | W + LMB + RMB | T09 | 20481.76 | 0.200 | 102408.80 | 2.32% |
| 6 | Prime: Evasive Shuriken Malice | A/D + Q | T17 | 25658.10 | 0.333 | 76974.30 | 2.90% |
| 7 | Prime: Blade Spin | quick slot | T06 | 73899.80 | 0.550 | 134363.27 | 8.36% |
| 8 | Prime: Fox Claw | Shift + RMB | T14 | 43769.70 | 0.500 | 87539.40 | 4.95% |
| 9 | Prime: Black Moonlight, flow from Fox Claw | keep RMB held | T03 | 77930.19 | 0.483 | 161234.88 | 8.82% |
| 10 | Ghost Claw, full animation | quick slot | T15 | 70221.58 | 0.833 | 84265.90 | 7.94% |
| 11 | Prime: Shuriken Flight | not in inputs list | T10 | 75990.46 | 0.783 | 97009.10 | 8.60% |
| 12 | Prime: Shuriken Malice | Q | T18 | 25658.10 | 0.317 | 81025.58 | 2.90% |
| 13 | Absolute: Shadow Stomp | S + E | T27 | 19723.15 | 0.350 | 56351.85 | 2.23% |
| 14 | Covert: Cut Throat, turned 180° | F | T07 | 35384.70 | 0.283 | 124887.18 | 4.00% |
| 15 | Ninjutsu: Decapitation, cancelled by Moon Dive | Shift + Z | T12 | 75185.50 | 0.833 | 90222.60 | 8.51% |
| 16 | Shuriken: Moon Dive, cancelled by Smokescreen | Shift + X | T11 | 52171.47 | 0.567 | 92067.30 | 5.90% |
| 17 | Prime: Smokescreen | Space | T23 | 11890.14 | 0.183 | 64855.33 | 1.35% |
| 18 | Prime: Fatal Blow | W + LMB + RMB | T09 | 20481.76 | 0.200 | 102408.80 | 2.32% |
| 19 | Prime: Red Rain | S + RMB; not in names list | T22 | 83380.44 | 1.250 | 66704.35 | 9.43% |
| 20 | Prime: Fox Claw | Shift + RMB | T14 | 43769.70 | 0.500 | 87539.40 | 4.95% |
| 21 | Prime: Shuriken Malice, cancelled by Evasive | Q | T01 | 25658.10 | 0.050 | 513162.00 | 2.90% |
| 22 | Prime: Evasive Shuriken Malice | A/D + Q | T17 | 25658.10 | 0.333 | 76974.30 | 2.90% |
| | **Total, steps 2 to 22** | | | 883849.11 | 9.217 | 95896.83 | 100.00% |

Differences from B1:

| | B1 (S06) | B2 (S12) |
|---|---|---|
| Steps 3 to 5 | Fatal Blow, Shadow Slash, Heart Aiming | Shadow Slash, Heart Aiming, Fatal Blow |
| Heart Aiming followed by | Evasive Shuriken Malice (cancelled row T02, confirmed in footage) | Fatal Blow (cancelled row T02 applies, per S01 and S12) |
| Black Moonlight input | Shift + C | hold RMB after Fox Claw |
| After Red Rain | Malice | Fox Claw, then Malice |
| Cut Throat | plain | turned 180° |

Notes and unverified values:

- Confidence `estimated`: step 1 excluded; steps 11 and 19 rest on the union
  reading.
- Other readings: names list only (no Red Rain, second Fox Claw on cooldown,
  row T35) gives 776720.44 over 7.967 s = 97496.29 `%/s`; inputs list only
  (no Shuriken Flight) gives 807858.65 over 8.433 s = 95793.52 `%/s`.
- Cooldown checks on the union reading, all pass: Fatal Blow 6.217 s (6 s),
  second Malice 4.350 s and third Malice 4.483 s (4 s), Evasive Malice
  8.017 s (7 s), Fox Claw 6.583 s (6 s).
- The author says the combo is changed per grind spot, mainly in when the
  repositioning skills are used, and that at spots opened with Red Rain,
  Beheading the Dead moves to just before Black Moonlight.

## B3: AdoSGames loop combo

Skill order: entry `B3` in [`footage-combos.json`](footage-combos.json).

Source: S14 (Spanish video guide published 2026-05-29; description,
auto-generated transcript and footage read). The combo is written on screen
and the player's skill tracker carries a key label under every icon, so
each skill is identified from the source, not inferred.
Author's assumptions: none for DPS. The author calls it a combo to learn the
class with, usable "more or less infinitely", and says it is "not the
correct way" to play the class, which works by priority.

Written combo (on-screen text, 6:55):

| # | skill | input (S14) |
|---|---|---|
| 1 | Ghost Claw | quick slot (4) |
| 2 | Shuriken Malice | Q |
| 3 | Evasive Shuriken Malice | W + Q |
| 4 | Fatal Blow | LMB + RMB |
| 5 | Shadow Stomp | S + E |
| 6 | Red Rain, then hold RMB | S + RMB, keep RMB held (this flows into Dark Frenzy and keeps a frontal guard) |
| 7 | Cut Throat | F |
| 8 | Blade Spin | quick slot (2) |
| 9 | Fox Claw | Shift + RMB |
| 10 | Black Moonlight | Shift + C (in the icon row; missing from the text line) |
| 11 | Shuriken Flight | S + Q, then LMB or RMB |
| 12 | Fox Claw, then Beheading the Dead | Shift + RMB, Shift + E |
| loop | back to step 2 | Ghost Claw is added again when its 12 s cooldown allows |

In the footage Shadow Slash (A or D + LMB) is also used every loop between
Evasive Malice and Fatal Blow, to keep the attack speed buff up when Ghost
Claw is not available. The author says so at 6:04.

Measured timings. Frames at 60 per second, start to start, read from the
tracker. "Fast" is the single pass at 6:55; "loop" is the continuous run
from 7:16 (four to five loops).

| skill, then what follows | fast_frames | loop_frames | sheet_frames | sheet_row | note |
|---|---|---|---|---|---|
| Ghost Claw, then Malice or Evasive Malice | 40 | 36 to 54 | 50 | T15 | Sometimes cut short |
| Shuriken Malice, then Evasive Malice | (reversed) | 9, 3, 4 | 3 | T01 | In the fast pass Evasive Malice comes first and Malice 17 to 20 frames later |
| Evasive Shuriken Malice, then Shadow Slash | | 24 to 28 | 20 | T17 | |
| Shadow Slash, then Fatal Blow | 23, 10 | 22 to 30 | 10 | T31 | Lets Shadow Slash run longer than one hit |
| Fatal Blow, then Shadow Stomp | 33, 54 | 29 to 30 (twice 52 to 62) | 12, or 29 with its flow | T09, T09 + T19 | 29 frames is Fatal Blow plus the Fatal Blow Combo flow |
| Shadow Stomp, then Red Rain | 23 | 23 to 29 | 21 | T27 | |
| Red Rain plus held Dark Frenzy, then Cut Throat | 117 | 135 to 171 | 75 + up to 126 | T22 + T32 | Dark Frenzy has no icon; its share is the time beyond about 70 frames |
| Cut Throat, then Blade Spin | 24 | 22 to 28 | 17 | T07 | |
| Blade Spin, then Fox Claw | 35 | 34 to 35 | 33 | T06 | |
| Fox Claw, then Black Moonlight | 32 | 32 to 33 | 30 | T14 | |
| Black Moonlight, then Shuriken Flight | 36 | 34 to 36 | 29 | T03 | Fourth player to take 34 to 39 frames here |
| Shuriken Flight plus Fox Claw on cooldown, then Beheading | 79 | 81 to 87 | 47 + 30 | T10 + T35 | The second Fox Claw is inside its cooldown, so it is not seen |
| Beheading the Dead (flow from Fox Claw), then next | 55 | 52 to 53 | 59 | T16 | |

Loop length, measured between successive uses of the same skill:

| skill | cooldown_s | gaps_s |
|---|---|---|
| Blade Spin | 10 | 11.1, 10.7, 10.6, 11.3 |
| Red Rain | 8 | 8.9, 10.4, 11.3, 9.9 |
| Malice plus Evasive Malice | 7 | 8.3, 11.0, 10.3 |

The first pass takes 9.2 s. After that the loop settles at about 10.6 s,
because Blade Spin, Black Moonlight and Beheading each have a 10 s cooldown.
The author says the same: time has to be made for cooldowns, and
Decapitation or Moon Dive can be added to fill it.

DPS, `estimated` (damage from S01, time measured):

| span | time_s | damage_pct | dps_pct_s | what is assumed |
|---|---|---|---|---|
| First pass, Ghost Claw to end of Beheading | 9.217 | 700801 | 76036 | Dark Frenzy held for 65 frames, counted as 52% of its damage; second Fox Claw at the on-cooldown value |
| Loop, 46.72 s from one Ghost Claw to the fourth | 46.72 | 2998173 | 64173 | Dark Frenzy counted in proportion to the time held (3.9 full uses over 5); 3 on-cooldown Fox Claws; one Beheading may be missed by the reading |
| Same loop, no Dark Frenzy damage at all | 46.72 | 2656901 | 56869 | Lower bound |
| Same loop, full Dark Frenzy every time | 46.72 | 3094430 | 66234 | Upper bound |

Uses counted in the loop span: Malice 7, Fatal Blow 5, Shadow Stomp 5, Red
Rain 5, Evasive Malice 4, Shadow Slash 4, Cut Throat 4, Blade Spin 4, Fox
Claw 4, Black Moonlight 4, Shuriken Flight 4, Ghost Claw 3, Beheading 3.

For comparison: B1 measured over one burst is 92656; the two boss fights in
[`freestyle.md`](freestyle.md) are 73421 and 60083 sustained.

How the author links skills (transcript):

| rule | detail |
|---|---|
| Priority skills | Fatal Blow, Fox Claw, Black Moonlight, Shuriken Flight, Fox Claw into Beheading: use as soon as they are off cooldown |
| Shortening Black Moonlight | Enter it from Fox Claw, from Fatal Blow, from Malice or from Evasive Malice instead of using it alone |
| Fillers and repositioning | Moon Dive (Shift + X), Decapitation (Shift + Z) and Cut Throat (F) put the player behind the monsters; the first two are "not priority" but fill gaps |
| Buff upkeep | Fatal Blow for +20 AP; Ghost Claw for +15% attack speed, or Shadow Slash when Ghost Claw is down |
| Red Rain | Keep RMB held after it for the frontal guard (Dark Frenzy) |
| Locked skills | Rage transfer and the grab |

Notes and unverified values:

- Dark Frenzy's damage share is the largest uncertainty; see the bounds.
- Moon Dive, Decapitation, Heart Aiming and Smokescreen have no icon on this
  tracker. None is part of the written combo.
- The description links a cheat-sheet image; it was not opened.
- The author compares the result with other players' numbers on a tracking
  site, without figures.

Quick slot bar in S14 (checked 2026-12-14): four slots at the bottom of the
screen hold Blade Spin and Ghost Claw, both already on the tracker, and two
more skills. One of the two shows a cooldown at 7:26, so a filler is used at
least once in the loop footage and is not in the DPS above. The bar is
partly covered by the on-screen text and was not scanned.

## B4: Recknin low-APM loop

Skill order: entry `B4` in [`footage-combos.json`](footage-combos.json).

Source: S16 (video published 2026-03-26; description, auto-generated
transcript and footage read). The author's aim is a combo that is easy on
the hands and keeps every buff up, not the highest DPS.
Author's assumptions: Malicious Cut and "rage absorption" are used as
pre-buffs; the author states rage absorption gives +25% attack speed. That
is outside this project's baseline, so these timings must not be used for
optimized strings.

Written combo (description):

| part | skills |
|---|---|
| 1 | Moon Dive, Ghost Claw, Red Rain, hold into Dark Frenzy, Blade Spin, Cut Throat, Shadow Slash |
| 2 | Evasive Malice, Shadow Stomp, Shuriken Flight, Fox Claw, Black Moonlight (Shift + C, or LMB after Fox Claw), Beheading, Ankle Cutter |
| fillers | Crescent Slash, Decapitation, when the main skills are on cooldown |

The author gives a reason for each step, all about buffs: Moon Dive for
+20 AP, Ghost Claw and Shadow Slash for attack speed, Red Rain and Fox Claw
for crit rate, Blade Spin for down attack damage, Cut Throat to get behind.

Measured from the tracker and the quick slot bar, second (looped) run at
9:03, frames at 60 per second:

| skill, then what follows | frames | note |
|---|---|---|
| Ghost Claw, then Red Rain | 40 | |
| Red Rain, then Dark Frenzy | 80 | |
| Dark Frenzy, then Blade Spin | 150 | Run in full |
| Blade Spin, then Cut Throat | 43 | |
| Cut Throat plus Shadow Slash, then Evasive Malice | 39 | Shadow Slash has no icon |
| Evasive Malice, then Shadow Stomp | 27 | |
| Shadow Stomp, then Shuriken Flight | 26 | |
| Shuriken Flight plus Fox Claw, then Black Moonlight | 98 | Fox Claw has no icon |
| Black Moonlight, then Beheading | 41 | |
| Beheading, then Ankle Cutter | 65 | |
| Ankle Cutter, then Crescent Slash | 60 | |
| Crescent Slash, then Moon Dive | 89 | Moon Dive read from the quick slot bar |
| Moon Dive, then Ghost Claw | 59 (also 70 and 76 in two other passes) | Not cancelled; Ghost Claw simply follows |

Loop length, Ghost Claw to Ghost Claw: 817 frames, 13.6 s.

What this video settles:

| finding | detail |
|---|---|
| The tracker icon read as "probable Dark Frenzy" elsewhere is Dark Frenzy | It follows Red Rain where the author names Dark Frenzy, and shows 7 s |
| Ankle Cutter and Crescent Slash | Both show a 7 s cooldown on the tracker. These are the two "unidentified 7 s skills" of other players |
| Moon Dive and Decapitation | Not on the skill tracker, but on the quick slot bar at the bottom right (Z = Moon Dive, X = Decapitation, R = Ghost Claw), which shows each cooldown starting. Moon Dive is used at the start of every pass. Decapitation is used once in the whole video (8:14.5), alone, with nothing after it for 21 s, so its length cannot be timed |
| Fox Claw and Shadow Slash | No icon in either place |

DPS, `estimated`: the 15 skills of one written loop (both parts plus
Crescent Slash) total 836669 in S01; over 13.62 s that is 61430 `%/s`.
Decapitation as a second filler is not counted.

## Combo structure and openers (S12)

S12 says the class has no loopable combo. A pull is three parts: an opener
that applies the defence debuff and stacks add-ons and the AP buff, the main
damage combo (B2), then freestyle if anything is still alive. The author
says most current spots die to the burst and need no freestyle.

Openers named in S12. None has a DPS figure; they are not computed because
each starts with or contains a skill whose cancelled time is not in S01.

| id | opener | sequence | note from S12 |
|---|---|---|---|
| O1 | Beheading opener | Beheading the Dead first hit, Malice, Shadow Slash, Fatal Blow | The author's usual start. Steps 1 to 5 of B2 without Heart Aiming |
| O2 | Red Rain opener | Shadow Slash, Fatal Blow, Red Rain | Malice is kept for the main damage. Used where Red Rain is needed first |
| O3 | Ghost Greeting opener | Ghost Greeting, Fox Claw cancelled with Malice, Fatal Blow; optional Smokescreen | The author no longer uses it: Ghost Greeting does no real damage and Smokescreen is wanted later as a cancel |

Other rules stated in S12, relevant to building combos:

| rule | detail |
|---|---|
| Fatal Blow input | Use the W + LMB + RMB version; it cancels the previous skill faster than the standing RMB version |
| Ghost Claw | Can be interrupted after the second hit; let the third hit land |
| Decapitation end lag | Cancel with Cut Throat, Malice or Moon Dive |
| Moon Dive end lag | Cancel with Smokescreen or Cut Throat |
| Dark Frenzy | Stop it before the final explosion with Cut Throat, Malice or Smokescreen |
| Heart Aiming | Worth its rank only when cancelled with Malice or Fatal Blow |
| Freestyle floor | The author tries not to use anything ranked below Ankle Cutter in S01 |
| Repositioning while dealing damage | Evasive Shuriken Malice sideways (forward has collision), Cut Throat, Shadow Stomp backwards, Shuriken Flight RMB flow (LMB has collision), Decapitation, Moon Dive |
| Avoid in a pull | Skills that do no damage: Ghost Step, Ninja Step, Block Jump, Concealment |
| Black Spirit's Rage | Do not use the 100% skill; absorb only |

These come from an auto-generated transcript, so skill names were matched by
ear ("mattis" = Malice, "mundive" = Moon Dive). Buff sizes spoken in the
video were not copied here; tooltip values are in `skills.md`.

## How "most used" was judged

There is no usage data. The measure was the number of independent sources
showing the same sequence. One combo family was found: B1 from its author in
two places (S02, S06), and B2, a second author's adaptation of it (S12) that
keeps all 21 skill uses, reorders three and adds one Fox Claw. That is two authors for one family; S12 calls B1's
author the source of "the main burst combo". The two older videos found were
treated as `outdated` and not transcribed.

## DPS priority list

From S02, which says it is ranked by `%/s` in S01. It matches Table 2 of
`skills.md` sorted by `dps_pct_s`, taking each skill's best listed variant.

| rank | skill | input | note from S02 |
|---|---|---|---|
| 1 | Malice | Q | Cancelled with Evasive Shuriken Malice |
| 2 | Heart Aiming | LMB + RMB | Cancelled from Malice or Fatal Blow |
| 3 | Black Moonlight | Shift + C | Flow from Fox Claw or cancel from Malice |
| 4 | Blade Spin | quick slot | |
| 5 | Cut Throat | F | |
| 6 | Fatal Blow | W + LMB + RMB | Flows into most skills |
| 7 | Shuriken Flight | S + Q | |
| 8 | Moon Dive | Shift + X | Cancel from Smokescreen or Cut Throat |
| 9 | Ninjutsu: Decapitation | Shift + Z | Cancel from Moon Dive, Malice, Cut Throat or Smokescreen |
| 10 | Fox Claw | Shift + RMB | |
| 11 | Ghost Claw | quick slot | Let the full animation play |
| 12 | Beheading the Dead | Shift + E | Flow from Fox Claw, Moon Dive or Decapitation |
| 13 | Evasive Shuriken Malice | A/D + Q | |
| 14 | Red Rain | S + RMB | |
| 15 | Smokescreen | Space | |
| 16 | Ankle Cutter | Shift + LMB | |
| 17 | Shadow Stomp | S + E | |
| 18 | Ghost Slash | quick slot | |
| 19 | Dark Frenzy | S + C | |
| 20 | Shadow Slash | A/D + LMB | 1 hit |
| 21 | Crescent Slash | S + LMB | |
