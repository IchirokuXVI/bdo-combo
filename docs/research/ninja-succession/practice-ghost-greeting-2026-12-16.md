# Succession Ninja: full skill times before Ghost Greeting (S22)

Checked: 2026-12-16. Region: EU. Mode: PvE, four Scarecrows in the Battle
Arena. Patch: live on 2026-12-16, after the 2026-12-10 notes (S19).

Everything here is `measured` by us from S22 (see
[`../sources.md`](../sources.md)). Frame counts are at 60 frames per
second, start to start, as in [`frame-measurements.md`](frame-measurements.md).

## The recording

| item | value |
|---|---|
| File | The project owner's own recording, 2026-12-16 13:18, 13:13 long, 3440x1440 at 60 frames per second, and an input log of the same session (`inputs-1.csv`). Not published |
| Character | Attack speed level 4, no food or elixirs, no Shadow Slash buff (owner, typed in the log). Level 4 is +15% attack speed and level 5 is +20% (owner, 2026-12-16, `unverified` against a tooltip) |
| Content | One skill, then Ghost Greeting (Shift + W + LMB) pressed early and held until it started. Marked with Boss Slaughter (Shift + F) after each good try |
| Input log | `scripts/research/input_logger.py`, every key press and release to the millisecond. Synced to the video with 15 presses seen on the key overlay: video time = log time − 2.762 s, all within 1 frame |
| Read | Each marked try at every frame (no dropped frames), from 0.3 s before the first skill to 2.6 s after |

Code: `../../../scripts/research/input_logger.py`, `local-video-scan.js` and
`video_log_tries.py` (sync offset 2.762).

Method: the first skill's start is its key press in the log. Where its
tracker icon was read, it went dark within 1 frame of the press, except
two Decapitation tries (5 and 8 frames late); their Ghost Greeting times
from the press match the other five, so the press is used. Ghost Greeting's start is the first frame its tracker icon went
dark. All three Ghost Greeting keys were held at that frame on every try
used, so the game started it at the earliest frame it allowed.

## 1. When Ghost Greeting can start

Ghost Greeting gives +5% attack speed for 10 s when it hits (tooltip,
S04). Each follow-up Ghost Greeting can therefore speed up the next try.
`since_gg` is the time from the previous Ghost Greeting's start to this
try's press. A try with since_gg under 10.5 s is marked `gg+5%`; Ghost
Greeting hits a few frames after it starts, so the exact cut-off is not
known.

| first skill | input | clean tries (since_gg 11.3 s or more) | median | tries with gg+5% (since_gg) |
|---|---|---|---|---|
| Decapitation | Shift + Z | 79.2, 79.3, 79.7, 79.7, 79.8, 79.9, 81.4 | 79.7 | none |
| Moon Dive | Shift + X | 65.1, 65.2, 65.4, 65.8 | 65.3 | none |
| Prime: Beheading the Dead | Shift + E | 86.3, 87.5 | 86.9 | 85.9 (10.2 s), 85.6 (9.5 s) |
| Red Rain | S + RMB | 91.2, 92.0 | 91.6 | 86.6 (8.8 s), 88.8 (9.3 s), 89.2 (10.0 s), 86.4 (8.3 s), 87.0 (9.5 s) |
| Prime: Fox Claw | Shift + RMB | 61.8, 62.4, 62.8 | 62.4 | 62.0 (11.1 s after an unmarked Ghost Greeting was pressed; probably clean) |
| Prime: Fox Claw, fast version (Ghost Step, then Fox Claw) | Shift + W + F, then RMB | 45.3 from the RMB press | 45.3 | 44.4 (9.3 s), 44.8 (9.8 s) |
| Blade Spin (quick slot key 1; owner, 2026-12-16) | 1 | 43.3, 44.5 | 43.9 | 41.5 (10.0 s), 41.5 (10.5 s) |

Every try that followed a Ghost Greeting within about 10.5 s is faster
than every clean try of the same skill, by 2 to 5 frames. That fits +5%
attack speed. It also explains the Red Rain spread that the log could not
explain by how long RMB was held.

Fractions come from the log: the press is timed to the millisecond, the
start to the frame.

Not used: three Red Rain tries (5:56, 6:08 and 6:21 in the log) where Ghost
Greeting was pressed more than 2 s late, and the unmarked tries.

Notes:

- Ghost Greeting cannot cut Decapitation, Moon Dive or Beheading the Dead
  short (`cancels.md`), so those rows are the time of the whole skill at
  attack speed 4. Fox Claw "can be cancelled at any time" when fast cast
  (S17), so its rows may be cancel points, not whole skills.
- The fast Fox Claw is Ghost Step (Shift + W + F) followed by Fox Claw
  (owner, 2026-12-16). Ghost Greeting can start 17 frames sooner after it
  than after a plain Fox Claw.
- The key 1 skill is Blade Spin (owner, 2026-12-16). Its tracker icon
  (L32) is the one `video_key_events.py` labels Cut Throat for S20; that
  label is unchecked.

## 2. Compared with the earlier recordings

| first skill | S22, attack speed 4, no buff | S20, attack speed 4, no buff | S20, with Shadow Slash +15% | S21 |
|---|---|---|---|---|
| Decapitation | 79.7 (7 tries) | 76 (1 try) | 71 to 73 | |
| Moon Dive | 65.3 (4 tries) | 66 (1 try) | 57, 59 | |
| Beheading the Dead | 86.9 (2 clean tries) | | | 82 to 86 (tapped, a range) |
| Red Rain | 91.6 (2 clean tries) | | | 87 to 97 (1 try) |

Moon Dive agrees with S20. Decapitation took about 4 frames longer than the
single S20 try. With the S22 median, the Shadow Slash buff took
Decapitation from 79.7 to 71 to 73 (−9 to −11%) and Moon Dive from 65.3 to
57 to 59 (−10 to −13%), so both now look like the whole skill gets faster.
Before, Decapitation looked like the exception. The buffed values are
still only 2 to 3 tries from another session.

## 3. Combat analyzer

The analyzer was paused for the Red Rain and Blade Spin tries ("There is no
analysis"), and it was not reset between the other tries, so this video
gives no hit counts. Fox Claw hit for 581.3 (crit) and 234.9; Ghost
Greeting for 98.1.

## Limits

- Ghost Greeting was the follow-up, and its +5% buff touched the tries
  listed above. The owner stopped using it for timing after this video.
- Attack speed 4 only. There are no attack speed 5 tries and no buffed
  tries in this recording.
- One player, one session.
