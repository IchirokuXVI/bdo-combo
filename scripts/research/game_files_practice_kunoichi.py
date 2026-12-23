"""The owner's Kunoichi recording against the times read from the game's files.

    python game_files_practice_kunoichi.py <cache folder>

The cache comes from game_files_read.py (class file ninjawomenaction_noweaponmain_w).
MEASURED comes from video_pairs_kunoichi.py. For each pair: the attack speed
total that gives exactly the measured time, as the files say, and with the
speed changes on the same frame as a hit left out.
"""

import statistics
import sys

import game_files_lib as lib

KUNOICHI = 25
SE, WW, AC, CS = 4662, 4664, 4661, 4660
MEASURED = [
    ("Shadow Explosion > Wheel of Wrath", SE, WW, [101.2, 103.0, 101.9, 102.0, 102.7, 101.0, 101.3, 102.6, 102.3]),
    ("Wheel of Wrath > Ankle Cutter", WW, AC, [64, 63, 64, 64, 64, 64, 63, 64, 63]),
    ("Wheel of Wrath > Crescent Slash", WW, CS, [64]),
    ("the same, Crescent Slash add-on (+10%) running", WW, CS, [58, 59]),
]
chart = lib.Chart(sys.argv[1], "ninjawomenaction_noweaponmain_w")
starts = lib.start_pieces(chart)
usual = lib.lost_changes


def with_same_frame(piece, speed):
    return usual(piece, speed) | {h["frame"] for h in lib.hits(piece) if h["stop"][0] and h["frame"] > piece.start}


for per_piece in (0, 0.5):
    print(f"\n{per_piece} extra frames per piece")
    for label, first, then, times in MEASURED:
        pieces = lib.route(chart, starts[first].most_common(1)[0][0])
        _, index, frame, *_ = lib.next_skill(chart, pieces, then, None, KUNOICHI, 0.15, per_piece, None, first)
        measured, needed = statistics.median(times), []
        for rule in (usual, with_same_frame):
            lib.lost_changes = rule
            lib.time_to.cache_clear()
            time = lambda p: lib.time_at(pieces, index, frame, p / 1000, per_piece, lands=True)  # noqa: B023, E731
            needed.append(min(range(-200, 801), key=lambda p: abs(time(p) - measured)) / 10)
            if rule is usual:
                shown = f"files at +10%: {time(100):.1f}, +15%: {time(150):.1f}, +25%: {time(250):.1f}"
        print(f"  {label}: measured {measured:.1f}; {shown}; total needed +{needed[0]:.1f}%, without the slow-down {needed[1]:+.1f}%")
