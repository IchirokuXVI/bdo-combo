"""Pairs of Succession Kunoichi in a practice recording with an input log (research only).

    python video_pairs_kunoichi.py scan VIDEO OUT_FOLDER     (about 20 seconds; ffmpeg on PATH)
    python video_pairs_kunoichi.py pairs INPUTS.csv OUT_FOLDER

The same method as video_pairs.py, with the screen of 2026-12-23 15-50-58.mp4:
every S + C (Wheel of Wrath) in the log is a try. Times are frames at 60 per
second, from Shift + F to Wheel's slot going dark, and from there to the slot
of Ankle Cutter or Crescent Slash going dark. Standard library only.
Used for docs/research/kunoichi-succession/practice-game-files-2026-12-23.md.
"""

import bisect
import collections
import csv
import statistics
import sys
from pathlib import Path

import video_pairs

KEYS = {k: (x - 6, y + 37) for k, (x, y) in video_pairs.POINTS.items() if k in video_pairs.KEYS}
SLOTS = {"WW": (2388, 432), "SE": (2388, 532), "AC": (2141, 511), "CS": (2193, 511)}
video_pairs.POINTS = {**KEYS, **SLOTS}
FIRST_TRY = 170  # seconds: Wheel of Wrath has no slot on screen before


def pairs(log_file, folder):
    data = b"".join((Path(folder) / f"part{i}.rgb").read_bytes() for i in range(video_pairs.PARTS))
    column, n = {k: i for i, k in enumerate(video_pairs.POINTS)}, len(video_pairs.POINTS)
    frames = len(data) // 3 // n

    def rgb(frame, name):
        at = (frame * n + column[name]) * 3
        return data[at:at + 3]

    def light(frame, name):
        r, g, b = rgb(frame, name)
        return 0.3 * r + 0.59 * g + 0.11 * b

    def held(frame, name):
        r, g, b = rgb(frame, name)
        return (r + g) / 2 - b > 40

    def goes_dark(name):
        out = []
        for f in range(6, frames - 10):
            before = min(light(f - j, name) for j in (1, 2, 3))
            if before > 25 and light(f, name) < 0.72 * before and all(light(f + j, name) < 0.8 * before for j in (1, 2, 3, 6)):
                if not out or f - out[-1] > 12:
                    out.append(f)
        return out

    names = {"LMB": "L", "RMB": "R"}
    rows = csv.DictReader(open(log_file, encoding="utf-8-sig"))
    downs = [(float(r["ms"]) * 0.06, names.get(r["key"], r["key"])) for r in rows if r["event"] == "down"]
    lit = {k: [f for f in range(1, frames) if held(f, k) and not held(f - 1, k)] for k in KEYS}
    presses = [(t, lit[k]) for t, k in downs if k in lit]
    near = collections.Counter(round(f - t) for t, on in presses for f in on[bisect.bisect(on, t - 1200):bisect.bisect(on, t + 1200)]).most_common(1)[0][0]
    gaps = [f - t for t, on in presses for f in on if abs(f - t - near) < 2.5]
    offset = statistics.median(gaps) - 0.3
    print(f"{frames} frames; video frame = log frame {offset:+.2f}, from {len(gaps)} of {len(presses)} presses")

    dark = {k: goes_dark(k) for k in SLOTS}
    found = collections.defaultdict(list)
    for t in (t + offset for t, k in downs if k == "C"):
        wheel = next((f for f in dark["WW"] if t - 3 < f < t + 130), None)
        if t < FIRST_TRY * 60 or wheel is None:
            continue
        explosion = [p + offset for p, k in downs if k == "F" and t - 25 < p + offset < t]
        if explosion:
            found["Shadow Explosion > Wheel of Wrath"].append((t, wheel - explosion[-1]))
        nexts = [(f, k) for k in ("AC", "CS") for f in dark[k] if wheel + 20 < f < wheel + 100]
        print(f"{t / 60:6.1f} s", min(nexts, default="no follow-up seen"))
        if nexts:
            f, k = min(nexts)
            found[f"Wheel of Wrath > {k}"].append((t, f - wheel))
    for pair, times in found.items():
        print(f"{pair} | median {statistics.median(x for _, x in times):.1f} | {len(times)} | {', '.join(f'{x:.1f}' for _, x in times)}")


if __name__ == "__main__":
    if len(sys.argv) != 4 or sys.argv[1] not in ("scan", "pairs"):
        sys.exit(__doc__)
    {"scan": video_pairs.scan, "pairs": pairs}[sys.argv[1]](*sys.argv[2:])
