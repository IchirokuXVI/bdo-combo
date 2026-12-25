"""First skill to follow-up times in a practice recording with an input log (research only).

    python video_pairs.py scan VIDEO OUT_FOLDER     (about a minute; ffmpeg on PATH)
    python video_pairs.py pairs INPUTS.csv OUT_FOLDER

`scan` splits the video in ten parts and reads the mean colour of a 24 pixel
patch on every key of the overlay and every cooldown slot, in every frame, all
parts at the same time. `pairs` matches the overlay to the log of
input_logger.py, takes each use of the first skills below, and gives the
frames (60 per second) from its key press to the first frame the follow-up's
slot goes dark. Buffs come from the log: Shadow Slash (A or D + LMB) up to
10.5 s before, Fatal Blow (its slot goes dark) up to 12 s before.
The points fit the two 3440x1440 recordings of 2026-12-23. Standard library only.
Used for docs/research/ninja-succession/practice-game-files-2026-12-23.md.
"""

import bisect
import collections
import csv
import statistics
import subprocess
import sys
from pathlib import Path

POINTS = {
    "TAB": (735, 83), "Q": (820, 83), "W": (910, 83), "E": (1050, 83), "A": (845, 148), "S": (910, 148), "D": (975, 148), "F": (1050, 148),
    "SHIFT": (722, 222), "Z": (830, 222), "X": (895, 222), "C": (960, 222), "SPACE": (1070, 222), "L": (1185, 90), "R": (1258, 90),
    "BH": (1296, 348), "M": (1345, 348), "FB": (1395, 348), "SS": (1445, 348), "BS": (1296, 503), "FC": (1346, 503), "BM": (1395, 503),
    "GC": (1445, 503), "BHc": (1395, 598), "HA": (1296, 690), "EM": (1345, 690), "CD4": (1395, 690), "SF": (1445, 690), "Mc": (1194, 847),
    "ST": (1244, 847), "CT": (1295, 847), "RR": (1395, 847), "DF": (1445, 847), "CTc": (1194, 942), "DC": (1244, 942), "MD": (1295, 942),
    "SM": (1345, 942), "CS": (1445, 942), "MC": (1945, 472), "TC": (1995, 472), "NS": (1994, 597), "SC": (2070, 597), "GG": (1994, 660),
    "DD": (2070, 692), "BO": (1994, 723), "TK": (2070, 775), "CC": (1994, 785), "BJ": (1994, 847),
}
KEYS = {"TAB", "Q", "W", "E", "A", "S", "D", "F", "SHIFT", "Z", "X", "C", "SPACE", "L", "R"}
PARTS, HALF = 10, 12
# Tries with another short buff on screen (a wing icon), read by eye.
LEFT_OUT = {998.8: "wing buff", 1010.1: "wing buff", 1557.4: "Moon Dive pressed late, again"}
FOLLOWERS = {"Blade Spin": ("FC", "RR", "M", "MD"), "Red Rain": ("NS",), "Moon Dive": ("NS",), "Shuriken Flight": ("M", "EM")}


def scan(video, folder):
    seconds = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", video],
                                   capture_output=True, text=True, check=True).stdout)
    length = int(seconds // PARTS) + 1
    n, chain = len(POINTS), []
    chain.append(f"[0:v]split={n}" + "".join(f"[s{i}]" for i in range(n)))
    for i, (x, y) in enumerate(POINTS.values()):
        chain.append(f"[s{i}]crop={2 * HALF}:{2 * HALF}:{x - HALF}:{y - HALF},scale=1:1:flags=area[p{i}]")
    chain.append("".join(f"[p{i}]" for i in range(n)) + f"hstack=inputs={n},format=rgb24[o]")
    Path(folder).mkdir(parents=True, exist_ok=True)
    running = []
    for part in range(PARTS):
        out = str(Path(folder) / f"part{part}.rgb")
        running.append(subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-ss", str(part * length), "-t", str(length), "-i", video, "-filter_complex",
                                         ";".join(chain), "-map", "[o]", "-f", "rawvideo", out]))
    sys.exit(max(p.wait() for p in running))


def pairs(log_file, folder):
    data = b"".join((Path(folder) / f"part{i}.rgb").read_bytes() for i in range(PARTS))
    column, n = {k: i for i, k in enumerate(POINTS)}, len(POINTS)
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

    log = [(float(r["ms"]) * 0.06, r["event"], r["key"]) for r in csv.DictReader(open(log_file)) if r["event"] in ("down", "up")]
    # Sync: the most common distance between a press in the log and a key lighting up.
    names = {"LMB": "L", "RMB": "R"}
    lit = {k: [f for f in range(1, frames) if held(f, k) and not held(f - 1, k)] for k in ("X", "Q", "A", "D", "SHIFT", "L", "R")}
    presses = [(t, lit[names.get(k, k)]) for t, e, k in log if e == "down" and names.get(k, k) in lit]
    count = collections.Counter(round(f - t) for t, on in presses for f in on[bisect.bisect(on, t - 1200):bisect.bisect(on, t + 1200)])
    near = count.most_common(1)[0][0]
    offset = statistics.median(f - t for t, on in presses for f in on[bisect.bisect(on, t + near - 2):bisect.bisect(on, t + near + 2)]) - 0.3
    print(f"{frames} frames; video frame = log frame {offset:+.2f}")

    dark = {k: goes_dark(k) for k in {x for f in FOLLOWERS.values() for x in f} | {"FB"}}
    slash, tries, down = [], [], set()
    for t, event, key in log:
        t += offset
        if event == "up":
            down.discard(key)
            continue
        down.add(key)
        if key == "LMB" and down & {"A", "D"} and not down & {"RMB", "S"}:
            slash.append(t)
        elif key == "1":
            tries.append((t, "Blade Spin"))
        elif key == "RMB" and "S" in down and not down & {"LMB", "SHIFT"}:
            tries.append((t, "Red Rain"))
        elif key == "X" and "SHIFT" in down:
            tries.append((t, "Moon Dive"))
        elif key == "Q" and "S" in down:
            tries.append((t, "Shuriken Flight"))
    found = collections.defaultdict(list)
    for t, skill in tries:
        after = [(f, k) for k in FOLLOWERS[skill] for f in dark[k] if t + 8 <= f <= t + 130]
        if t < 0 or not after:
            continue
        end, follower = min(after)
        buffs = [b for b, on in (("Shadow Slash", any(0 < t - s < 630 for s in slash)), ("Fatal Blow", any(0 < t - s < 720 for s in dark["FB"]))) if on]
        why = LEFT_OUT.get(round(t / 60, 1))
        if why:
            print(f"left out: {skill} at {t / 60:.1f} s, {end - t:.1f} frames: {why}")
            continue
        found[skill, follower, " + ".join(buffs) or "none"].append(end - t)
    for (skill, follower, buffs), times in sorted(found.items()):
        print(f"{skill} > {follower} | {buffs} | {statistics.median(times):.1f} | {len(times)} | {', '.join(f'{x:.1f}' for x in sorted(times))}")


if __name__ == "__main__":
    if len(sys.argv) != 4 or sys.argv[1] not in ("scan", "pairs"):
        sys.exit(__doc__)
    {"scan": scan, "pairs": pairs}[sys.argv[1]](*sys.argv[2:])
