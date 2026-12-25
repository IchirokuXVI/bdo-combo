"""Pairs of Succession Kunoichi in a practice recording with an input log (research only).

    python video_pairs_kunoichi.py scan VIDEO OUT_FOLDER     (about 20 seconds; ffmpeg on PATH)
    python video_pairs_kunoichi.py pairs INPUTS.csv OUT_FOLDER

The same method as video_pairs.py, with the screen of the two Kunoichi
recordings of 2026-12-23: every S + C (Wheel of Wrath) and W + Q (Tendon
Cutter) in the log is a try. Times are frames at 60 per second: from Shift + F
to Wheel's slot going dark, from there to the slot of Ankle Cutter or Crescent
Slash going dark, and from Q to the slot of Shadow Clone going dark. Each try
is printed with its second, to leave out by hand the ones that are not clean.
Standard library only.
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
SLOTS = {"WW": (2388, 432), "SE": (2388, 532), "AC": (2141, 511), "CS": (2193, 511), "SC": (2339, 484), "Smokescreen": (2339, 382)}
video_pairs.POINTS = {**KEYS, **SLOTS}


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

    def add(pair, start, time):
        found[pair].append((start / 60, time))

    def after(name, low, high):
        return next((f for f in dark[name] if low < f < high), None)

    downs = [(t + offset, k) for t, k in downs]
    for t, key in downs:
        if key == "C" and (wheel := after("WW", t - 3, t + 130)):
            explosion = [p for p, k in downs if k == "F" and t - 25 < p < t]
            if explosion:
                add("Shadow Explosion > Wheel of Wrath", t, wheel - explosion[-1])
            for name in ("AC", "CS"):
                if f := after(name, wheel + 20, wheel + 100):
                    add(f"Wheel of Wrath > {name}", t, f - wheel)
            space = next((p for p, k in downs if k == "SPACE" and t < p < t + 20), None)
            if space and (f := after("Smokescreen", space - 2, space + 30)):
                add("Wheel of Wrath > Smokescreen, from Space", t, f - space)
        elif key == "Q" and (f := after("SC", t + 60, t + 130)):
            last = max((p for p, k in downs if k == "R" and t < p <= f), default=t)
            add("Tendon Cutter > Shadow Clone", t, f - t)
            if last > f - 10:
                print(f"{t / 60:.1f} s: S + RMB pressed again {f - last:.0f} frames before Shadow Clone")
    for pair, times in found.items():
        print(f"{pair}: " + ", ".join(f"{x:.1f} ({t:.0f} s)" for t, x in times))


if __name__ == "__main__":
    if len(sys.argv) != 4 or sys.argv[1] not in ("scan", "pairs"):
        sys.exit(__doc__)
    {"scan": video_pairs.scan, "pairs": pairs}[sys.argv[1]](*sys.argv[2:])
