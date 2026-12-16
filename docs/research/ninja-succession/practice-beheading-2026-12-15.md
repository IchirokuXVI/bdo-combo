# Succession Ninja: the project owner's Beheading recording (S21)

Checked: 2026-12-15. Region: EU. Mode: PvE, four Scarecrows in the Battle
Arena. Patch: live on 2026-12-15, after the 2026-12-10 notes (S19).

Everything here is `measured` by us from S21 (see
[`../sources.md`](../sources.md)). Frame counts are at 60 frames per
second, start to start, as in [`frame-measurements.md`](frame-measurements.md).

## The recording

| item | value |
|---|---|
| File | The project owner's own recording, 2026-12-15 22:42, 7:06 long, 3440x1440 at 60 frames per second. Not published |
| Character | No buffs, no food or elixirs: attack speed level 4 (owner, 2026-12-15). No Shadow Slash before any try |
| Content | Prime: Beheading the Dead (Shift + E, not after Fox Claw) followed by Ghost Greeting or by Prime: Shuriken Malice pressed repeatedly; one Red Rain followed by Ghost Greeting |
| Marking | The owner pressed Boss Slaughter (Shift + F) about a second after each try to be checked. Only marked tries are used: 11 of them |
| On screen | Same key overlay and skill tracker as S20, same positions; the combat analyzer in one place with its hit list open until about 3:00, then closed |
| Read | Whole video for inputs (about half the frames); each marked try at every frame from 0.5 s before to 3 s after |

Method and code: `../../../scripts/research/local_video_server.py`,
`local-video-scan.js` and `video_key_events.py` in the same folder.

Starts: Beheading the Dead = first frame of E (its tracker icon went dark
on the same frame, ±2). Ghost Greeting and Shuriken Malice = first frame
their tracker icon went dark. The follower was pressed again and again, and
it started on a press frame each time (0 to 5 frames after it), so there
is no input buffer: a press that did not start the skill was too early.
That gives each try a range: later than the last refused press, no later
than the accepted one.

## 1. When the character can act again

| video time | first skill | follower | last refused press | started at | range |
|---|---|---|---|---|---|
| 0:45.10 | Beheading the Dead | Ghost Greeting | 72 | 86 | 73 to 86 |
| 1:07.47 | Beheading the Dead | Ghost Greeting | 77 | 91 | 78 to 91 |
| 1:20.13 | Beheading the Dead | Ghost Greeting | 79 | 92 | 80 to 92 |
| 1:32.18 | Beheading the Dead | Ghost Greeting | 80 | 90 | 81 to 90 |
| 1:56.42 | Beheading the Dead | Ghost Greeting | 81 | 90 | 82 to 90 |
| 2:22.13 | Beheading the Dead | Shuriken Malice | 11 | 21 | 12 to 21 (16 frames dropped in this scan) |
| 2:34.43 | Beheading the Dead | Shuriken Malice | 6 | 19 | 7 to 19 |
| 2:46.03 | Beheading the Dead | Shuriken Malice | 8 | 19 | 9 to 19 |
| 2:58.33 | Beheading the Dead | Shuriken Malice | 10 | 19 | 11 to 19 |
| 3:10.73 | Beheading the Dead | Shuriken Malice | 10 | 20 | 11 to 20 |
| 6:56.03 | Red Rain | Ghost Greeting | 86 | 97 | 87 to 97 |

Taking all tries of a pair together (the earliest allowed frame must sit in
every range):

| pair | earliest follow-up, attack speed 4, no buff |
|---|---|
| Beheading the Dead → Ghost Greeting | 82 to 86 frames |
| Beheading the Dead → Shuriken Malice | 12 to 19 frames |
| Red Rain → Ghost Greeting | 87 to 97 frames (one try) |

The Malice range contains the 14 to 15 frames measured in S06 and S12
(`frame-measurements.md`), so it neither confirms nor contradicts them.
The presses came too late to narrow it further.

## 2. Hits landed (combat analyzer hit list)

The hit list shows one row per hit per target, newest at the top, with
the skill name, the target and CRIT. Every Beheading the Dead hit was a
crit of 1,010.3 on screen (1,010.39 from 8,083.1 ÷ 8, used below); every Shuriken Malice hit a crit of 681.6; Boss Slaughter
hit for 118.6 and Ghost Greeting for 98.1. Totals below were read 3.2 s
after the try and split into hits.

| try | DMG Dealt | split | Beheading the Dead hits |
|---|---|---|---|
| 0:45.10, 1:07.47, 1:32.18 (→ Ghost Greeting) | 16,362.5 | 16 × 1,010.3 + 2 × 98.1 | 16 (4 per Scarecrow) |
| 1:56.42 (→ Ghost Greeting) | 16,774.9 | the same + Boss Slaughter 118.6 and 293.7 | 16 |
| 2:22.13 (→ Malice) | 10,127.9 | 8 × 1,010.3 + 3 × 681.6 | 8 (2 per Scarecrow) |
| 2:34.43 (→ Malice) | 12,172.8 | 8 × 1,010.3 + 6 × 681.6 | 8 |
| 2:58.33, 3:10.73 (→ Malice) | 12,410.2 | 8 × 1,010.3 + 6 × 681.6 + 2 × 118.6 | 8 |

At 2:46.03 the analyzer was paused, so that try has no damage. At 1:20.13
the total was 16,519.5, not split (Ghost Greeting hit for 70.4 there too).

At 2:34.43 the total went 0 → 8,083.1 (the 8 Beheading hits) → 10,127.9
→ 12,172.8 within about 0.4 s, so the Beheading hits all land before the
first Malice hit.

Result: a Beheading the Dead that Shuriken Malice cuts at 19 to 21 frames
keeps exactly half its hits, 2 of 4 per target. That is the "first hit"
of the combos, counted as half the skill (`combos.md`). The full skill
lands 4 per target when Ghost Greeting follows at 86 frames or more.

## 3. Analyzer reading

The hit list was sharp at native resolution once a value stopped changing.
For 1 to 3 frames after a new row arrives, the digits blur (video
compression); reading 0.2 s later fixes it.

## Limits

- Attack speed 4 and no buff, so every time here is slower than the
  baseline in `dps-method.md` by an unknown amount.
- One player; the follower was pressed about every 10 frames, so each try
  gives a range, not an exact frame.
- Beheading here is not after Fox Claw. Whether that makes it the slow
  cast (S17, `cancels.md`) is not shown by the footage.
- Hit counts assume all four Scarecrows were in range, which the
  analyzer's per-target rows confirm for Beheading.
