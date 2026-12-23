# Succession Ninja: pairs recorded to test the game's files (S36, S37)

Checked: 2026-12-23. Region: EU, client 3554. Mode: PvE, Scarecrows in the
Battle Arena. Times are `measured` by us with
[`video_pairs.py`](../../../scripts/research/video_pairs.py), in frames at 60
per second, from the first skill's key press (input log) to the first frame
the follow-up's cooldown slot is dark. What they say about the game's files:
[`../game-files/check-ninja.md`](../game-files/check-ninja.md).

## The recording

| item | value |
|---|---|
| File | The owner's recording `2026-12-23 12-24-51.mp4`, 27:37 long, 3440x1440 at 60 frames per second, and `inputs-2026-12-23.csv`. Not published |
| Sync | One fixed distance between log and video for the whole recording; the key overlay follows the log within 1 frame |
| Character | Attack speed level 5 with food; no crystals (owner). Two more long buffs show on screen, a swirl and a white sword: probably damage or critical hit buffs, not attack speed (owner). The owner knows of no attack speed buff besides Shadow Slash (+15%) and the Fatal Blow add-on (+10%) |
| Marking | Throwing Kick, but the tries were found from the log |
| Buffs | Shadow Slash and Fatal Blow from the log. Checked by eye on 12 tries only |

## Results

| first skill | follow-up | buffs | median | tries | all |
|---|---|---|---|---|---|
| Blade Spin | Prime: Fox Claw | Shadow Slash | 36.1 | 6 | 35.5, 35.8, 35.9, 36.3, 36.5, 36.6 |
| Blade Spin | Prime: Fox Claw | Shadow Slash + Fatal Blow | 34.3 | 6 | 33.7, 33.8, 34.3, 34.3, 34.4, 34.9 |
| Blade Spin | Prime: Fox Claw | none | 42.2 | 5 | 42.0, 42.1, 42.2, 42.3, 42.3 |
| Blade Spin | Shuriken Malice | Shadow Slash | 33.4 | 5 | 32.9, 33.3, 33.4, 33.5, 33.9 |
| Blade Spin | Shuriken Malice | Shadow Slash + Fatal Blow | 31.5 | 4 | 30.9, 31.1, 31.8, 32.1 |
| Blade Spin | Shuriken Malice | none | 36.7 | 6 | 36.5, 36.6, 36.7, 36.8, 36.9, 36.9 |
| Blade Spin | Moon Dive | Shadow Slash | 33.3 | 5 | 32.9, 33.2, 33.3, 33.4, 33.5 |
| Blade Spin | Moon Dive | Shadow Slash + Fatal Blow | 30.7 | 1 | 30.7 |
| Blade Spin | Moon Dive | none | 39.1 | 3 | 36.7, 39.1, 39.4 |
| Blade Spin | Prime: Red Rain | Shadow Slash | 36.2 | 4 | 35.8, 36.0, 36.3, 36.4 |
| Blade Spin | Prime: Red Rain | Shadow Slash + Fatal Blow | 34.6 | 4 | 34.1, 34.5, 34.7, 35.6 |
| Blade Spin | Prime: Red Rain | none | 42.7 | 6 | 41.5, 41.6, 42.5, 42.9, 43.0, 43.0 |
| Moon Dive | Ninja Step | Fatal Blow | 55.1 | 1 | 55.1 |
| Moon Dive | Ninja Step | Shadow Slash | 58.7 | 7 | 58.1, 58.2, 58.2, 58.7, 58.9, 59.1, 59.2 |
| Moon Dive | Ninja Step | Shadow Slash + Fatal Blow | 55.0 | 3 | 54.6, 55.0, 55.5 |
| Moon Dive | Ninja Step | none | 65.0 | 6 | 64.7, 64.9, 65.0, 65.0, 65.8, 65.9 |
| Red Rain | Ninja Step | Shadow Slash | 80.2 | 6 | 78.9, 79.4, 80.1, 80.3, 80.9, 81.2 |
| Red Rain | Ninja Step | Shadow Slash + Fatal Blow | 75.8 | 7 | 74.8, 75.3, 75.4, 75.8, 76.1, 76.6, 77.3 |
| Red Rain | Ninja Step | none | 90.3 | 8 | 89.1, 89.2, 89.6, 90.3, 90.4, 90.4, 90.6, 90.7 |
| Shuriken Flight | Evasive Malice | Shadow Slash | 37.1 | 2 | 36.8, 37.5 |
| Shuriken Flight | Evasive Malice | none | 36.8 | 4 | 33.1, 34.0, 39.7, 42.9 |
| Shuriken Flight | Shuriken Malice | Shadow Slash | 38.8 | 4 | 38.5, 38.6, 38.9, 39.5 |
| Shuriken Flight | Shuriken Malice | Shadow Slash + Fatal Blow | 36.3 | 1 | 36.3 |
| Shuriken Flight | Shuriken Malice | none | 44.9 | 5 | 43.6, 44.5, 44.9, 45.4, 50.0 |

Left out: two Blade Spin into Fox Claw tries (37.9 and 38.6) with a buff
with a wing icon, and one Blade Spin into Moon Dive (48.2) where Moon Dive was
pressed again late. In the four slow Evasive Malice tries D was pressed late
(at 36 to 43 frames) and the skill came within 1 frame of it; with D held in
time it came at 33.1 and 34.0.

## Second recording: Blade Spin hitting nothing (S37)

`2026-12-23 14-10-16.mp4`, 2:58 long, same place and settings, no target near.
Its log has the same file name as the first one and replaced it in the owner's
folder. Eight tries were looked at: nothing is hit in them.

| first skill | follow-up | buffs | median | tries | all |
|---|---|---|---|---|---|
| Blade Spin | Prime: Fox Claw | none | 51.4 | 4 | 50.9, 51.4, 51.5, 51.6 |
| Blade Spin | Prime: Fox Claw | Shadow Slash | 47.0 | 2 | 46.6, 47.4 |
| Blade Spin | Shuriken Malice | none | 42.4 | 5 | 42.3, 42.4, 42.4, 42.6, 42.8 |
| Blade Spin | Shuriken Malice | Shadow Slash | 38.6 | 1 | 38.6 |
| Shuriken Flight | Shuriken Malice | none | 45.0 | 1 | 45.0; Q let go and pressed again 19 frames after the start |

## Limits

- One player, one session. One try only for Blade Spin into Moon Dive and
  Shuriken Flight into Malice with both buffs.
- The Moon Dive try with Fatal Blow alone is as fast as with both buffs:
  Shadow Slash was 10.7 s before it and was probably still up.
