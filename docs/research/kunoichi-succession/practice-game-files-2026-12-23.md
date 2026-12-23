# Succession Kunoichi: pairs recorded to test the game's files (S38, S39)

Checked: 2026-12-23. Region: EU, client 3554. Mode: PvE, Battle Arena. Times
are `measured` by us with
[`video_pairs_kunoichi.py`](../../../scripts/research/video_pairs_kunoichi.py),
in frames at 60 per second. Each time runs to the first frame the follow-up's
cooldown slot is dark: from the key press (input log) for Shadow Explosion and
Tendon Cutter, from its own slot going dark for Wheel of Wrath. What they say
about the game's files: [`../game-files/kunoichi.md`](../game-files/kunoichi.md),
"The owner's recordings".

## The recordings

| item | value |
|---|---|
| Files | The owner's `2026-12-23 15-50-58.mp4` (S38, 7:05) and `2026-12-23 16-01-59.mp4` (S39, 15:20), 3440x1440 at 60 frames per second, with their input logs. Not published |
| Attack speed, all stages | Passive Shining Blade +10%, Vell's Heart +5% (owner), level 0 |
| Stage "crystals" | S38 and S39 to 5:31: crystals with +2% (owner; the crystal window shows it) |
| Stage "no crystals" | S39 from 5:31 to about 11:30 |
| Stage "more, not told" | S39 from about 12:00: the owner put on more attack speed and asked us to find how much |
| Crescent Slash add-on | +10% attack speed (owner), in S38 only. It ran in the two tries of its own row |
| Hitting nothing | Tries away from the Scarecrows; seen on 11 of them |

## Results

| first skill | follow-up | stage | median | all |
|---|---|---|---|---|
| Prime: Shadow Explosion | Prime: Wheel of Wrath | crystals | 102.0 | 101.2, 103.0, 101.9, 102.0, 102.7, 101.0, 101.3, 102.6, 102.3 |
| Prime: Shadow Explosion | Prime: Wheel of Wrath | no crystals | 103.7 | 103.9, 103.3, 103.3, 103.7, 103.7 |
| Prime: Shadow Explosion | Prime: Wheel of Wrath | more | 91.9 | 91.5, 92.1, 91.9, 92.3, 91.8 |
| Prime: Wheel of Wrath | Prime: Ankle Cutter | crystals | 64 | 64, 63, 64, 64, 64, 64, 63, 64, 63 |
| Prime: Wheel of Wrath | Prime: Ankle Cutter | no crystals | 65 | 65, 65, 66, 65, 65 |
| Prime: Wheel of Wrath | Prime: Ankle Cutter | more | 57 | 57, 58, 57, 57, 58 |
| Prime: Wheel of Wrath, hitting nothing | Prime: Ankle Cutter | crystals | 64 | 64, 62, 64, 64 |
| Prime: Wheel of Wrath, hitting nothing | Prime: Ankle Cutter | no crystals | 65 | 65, 63, 65, 66 |
| Prime: Wheel of Wrath, hitting nothing | Prime: Ankle Cutter | more | 57 | 57, 58, 57, 57 |
| Prime: Wheel of Wrath | Prime: Crescent Slash | crystals | 64 | 64, 62, 64, 64, 64, 64, 63, 64, 64, 64, 64 |
| Prime: Wheel of Wrath | Prime: Crescent Slash | crystals, add-on | 58.5 | 58, 59 |
| Prime: Wheel of Wrath | Prime: Crescent Slash | no crystals | 65 | 65, 65, 65, 65, 63 |
| Prime: Wheel of Wrath | Prime: Crescent Slash | more | 57 | 57, 57, 57 |
| Prime: Tendon Cutter, W let go | Prime: Shadow Clone | crystals | 87.9 | 88.7, 87.7, 88.4, 87.7, 87.7, 88.1 |
| Prime: Tendon Cutter, W let go | Prime: Shadow Clone | no crystals | 92.8 | 91.1, 93.1, 91.9, 92.8, 94.0 |
| Prime: Tendon Cutter, W let go | Prime: Shadow Clone | more | 80.7 | 82.1, 80.7, 79.3, 80.7 |
| Prime: Tendon Cutter, from a sprint | Prime: Shadow Clone | no crystals | 78.1 | 78.1 |

The cancel of Wheel of Wrath, by pressing the next skill right after it:

| next skill | time from its key to its slot going dark | tries |
|---|---|---|
| Smokescreen (Space) | 0.1 to 0.9 | 4 |
| Prime: Tendon Cutter (W + Q) | 1 to 8, read by hand | 4 |

## Left out

| Recording, second | Why |
|---|---|
| S38 before 170 | Wheel of Wrath had no slot on screen |
| S38 at 393, S39 at 415 | Crescent Slash was not seen going on cooldown, or the slot flickered |
| S39 at 194 | The follow-up was pressed on the last frame |
| S39 at 272 | Ankle Cutter after 56 frames in place of 64, hitting nothing. **Not explained**: LMB was pressed before Shift |
| S39 at 348 and 763, the first pair only | Wheel's slot was misread behind the scenery |
| S39 at 780 | Wheel's slot was not seen going dark |
| S39 at 857 | An enemy was hit (the owner's note) |
