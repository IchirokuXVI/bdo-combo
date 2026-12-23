# Succession Kunoichi: pairs recorded to test the game's files (S38)

Checked: 2026-12-23. Region: EU, client 3554. Mode: PvE, Scarecrows in the
Battle Arena. Times are `measured` by us with
[`video_pairs_kunoichi.py`](../../../scripts/research/video_pairs_kunoichi.py),
in frames at 60 per second. Each time runs to the first frame the follow-up's
cooldown slot is dark: from the key press (input log) for Shadow Explosion,
from its own slot going dark for Wheel of Wrath.

## The recording

| item | value |
|---|---|
| File | The owner's recording `2026-12-23 15-50-58.mp4`, 7:05 long, 3440x1440 at 60 frames per second, and its input log. Not published |
| Character | Attack speed level 0 (owner). Passive Shining Blade, +10% |
| Add-on | Crescent Slash gives +10% attack speed (owner). Used only in the second chain, so all tries of the first are without it |
| Left out | The tries before 2:50: Wheel of Wrath had no slot on screen. One try at 6:33: Crescent Slash was not seen going on cooldown |
| Other buffs | The two 30 second icons are the marks of the jutsu. Tries with no buff icon at all before them (2:58, 4:47) take the same time |

## Results

| first skill | follow-up | attack speed buff | median | tries | all |
|---|---|---|---|---|---|
| Prime: Shadow Explosion | Prime: Wheel of Wrath | none | 102.0 | 9 | 101.2, 103.0, 101.9, 102.0, 102.7, 101.0, 101.3, 102.6, 102.3 |
| Prime: Wheel of Wrath | Prime: Ankle Cutter | none | 64 | 9 | 64, 63, 64, 64, 64, 64, 63, 64, 63 |
| Prime: Wheel of Wrath | Prime: Crescent Slash | none | 64 | 1 | 64 |
| Prime: Wheel of Wrath | Prime: Crescent Slash | Crescent Slash add-on | 58.5 | 2 | 58, 59 |

What they say about the game's files:
[`../game-files/kunoichi.md`](../game-files/kunoichi.md), "The owner's recording".
