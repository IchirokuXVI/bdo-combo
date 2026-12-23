# Game files against footage: Succession Ninja

Checked: 2026-12-23. Client 3554, EU install. The footage is from
2026-12-16 and 2026-12-18 (the owner's recordings S22 to S24 and later) and
2026 videos (S06, S12), so from older clients. Numbers come from
[`game_files_footage.py`](../../../scripts/research/game_files_footage.py).
Limit set by the plan: within 2 frames or 5% for at least 90% of the pairs.

## Result: the limit is not passed

| compared | within 2 frames or 5% |
|---|---|
| 9 measured skills or stretches at up to 4 attack speeds, as the owner states the speed | 18 of 28 (64%) |
| the same with the +3% of the Succession passive, which our notes do not count | 21 of 28 (75%) |
| the same without Blade Spin, with one missing bonus fitted on the other skills | 23 of 24 (96%) |
| the same with Blade Spin | 23 of 28 (82%) |
| two video combos, pair by pair, at +57% and with the bonus | S06 9 of 20, S12 4 of 16 |
| the two combos in total | S06 525 frames for 538 measured; S12 470 for 464 |

## What the differences are

**A steady one: the character is faster than stated.** Every skill but Blade
Spin fits when attack speed is about 12 points higher and each piece costs 1
frame. The fit is not sharp: leaving one skill out moves it between +8 with
0.5 and +14 with 1.5. Fitted on seven skills, it predicts the eighth in 23 of
24 cases, so it is a real missing factor and not chance.

- 3 points of it are known: the passive Succession: Shadow of Darkness gives
  +3% in `buff.dbss`.
- The rest is unknown. The owner's figures for attack speed levels 4 and 5
  (+15% and +20%) were never checked, and the game shows no total.

**Blade Spin into Fox Claw is not explained.** The files give 42 to 51 frames,
footage 33 to 44, in the owner's recording and in both videos. Its last piece
halves its speed from file frame 25 to 30. Leaving that out, or cutting the
piece at frame 28 in place of 32, comes close, but nothing in the files says
to do so. S28 is too slow there too.

**Longer than the files.** A measured pair can be longer, because a player
presses late. Shuriken Flight into Malice (41 and 42 for 29), Evasive Malice
into Blade Spin (29 and 30 for 24), Malice into Evasive Malice (8 and 9 for 1)
and one Decapitation into Moon Dive (57 for 48) may be that. It is not proven.

**Shorter than the files**, which a late press cannot explain, by 2 to 5
frames: Beheading's first hit into Malice, Fatal Blow into Shadow Slash and
Red Rain, Ghost Claw into Shuriken Flight (S12), Red Rain into Fox Claw (S12),
Fox Claw into its followers (S12), Cut Throat into Decapitation (S12),
Decapitation into Moon Dive (S12). The attack speed in the videos is not known.

## What would settle it

1. The exact attack speed: one recording with **no** food, elixir, crystal or
   buff, and one with a single known change (+15% from Shadow Slash).
2. Blade Spin into Fox Claw and into three other skills, five tries each, in
   both of those conditions.
3. Shuriken Flight into Malice with Malice held early.
