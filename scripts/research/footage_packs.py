"""Damage of each pack from the readings of Marni's Combat Analyzer in a video.

What it is for: the HP of a zone's monsters. The analyzer shows the average damage a second
and the whole seconds since it started, so one times the other is all the damage so far. It
stands still between packs, and the steps are the packs. How the readings are taken:
docs/research/damage/reading-footage.md.

Run:  python scripts/research/footage_packs.py READINGS.txt [--kills 9,9,9] [--other 8.5]
          [--least 20] [--still 2] [--totals] [--notes]

READINGS.txt: one reading a line, `<seconds on the analyzer> <DPS> [<second of the video>]`;
a line that starts with # is a comment. Those of the videos read so far are in
docs/research/damage/meter-readings/.
--kills   monsters in each pack, in order, from the loot log: gives the HP of one
--other   million of each pack that is not the monsters, such as a flame that must be broken
--least   a pack is at least this many million (20)
--still   readings in a row with the same total that end a pack (2)
--totals  also print the total at each reading
--notes   print a table with all that is needed to work it out again: the time between packs,
          the DPS shown when a pack starts and ends, the damage of each second, and the loot.
          The loot comes from lines of READINGS.txt like `# loot 47-63: 6 6 8 4 6 8`: the
          trash loot of each kill between two seconds of the video. `x3`: three kills counted
          without their loot. `2e`: two of them were elites. `?`: not counted. A word: a boss.
          Packs with no such line are found from the damage.

A total that goes down is a misread digit, or the analyzer was started again: it is printed.
Standard library only.
"""
import argparse

HIT = 0.3  # million a second: less than this is damage over time, not hits
SAME = 0.0015  # million: the analyzer rounds DPS to 0.1 or 0.5, so equal totals differ a little


def readings(path):
    rows = []
    for line in open(path, encoding="utf-8"):
        if line.strip() and not line.startswith("#"):
            seconds, dps, *video = line.split()
            rows.append((int(seconds), int(seconds) * float(dps) / 1e6, video[0] if video else "-"))
    return rows


def packs(rows, least, still):
    """(damage, first second it rose, second it stood still) of each pack, in million."""
    found, base, began, same = [], 0.0, None, 1
    for (_, before, _), (seconds, total, _) in zip(rows, rows[1:]):
        # The error of a total grows with the seconds: half a step of the last digit each.
        close = abs(total - before) < max(SAME, seconds * 0.5e-6)
        same = same + 1 if close else 1
        if not close and began is None:
            began = seconds
        if same == still and total - base >= least:
            found.append((total - base, began, seconds - still + 1))
            base, began = total, None
    return found


def loot(path):
    """(from, to, kills in words) of each `# loot` line; from and to are seconds of the video."""
    found = []
    for line in open(path, encoding="utf-8"):
        if line.startswith("# loot "):
            span, kills = line[7:].split(":", 1)
            begin, end = span.split("-")
            found.append((int(begin), int(end), kills.split()))
    return found


def count(kills):
    """Kills in the words of a loot line: a number is one kill, `x3` three, the rest none."""
    return sum(int(k[1:]) if k[0] == "x" else 1 for k in kills if k.lstrip("x").isdigit())


def spans(rows, noted, still):
    """The `# loot` lines, and between them the packs nobody counted: (from, to, no kills)."""
    found, began, quiet = list(noted), None, 0
    for (before, _, a), (video, _, b) in zip(rows, rows[1:]):
        inside = any(begin < video <= end for begin, end, _ in noted)
        if b - a > HIT and not inside:
            began, quiet = before if began is None else began, 0
            last = video
        elif began is not None:
            quiet += 1
            if quiet >= still or inside:
                found.append((began, last, []))
                began = None
    if began is not None:
        found.append((began, last, []))
    return sorted(found)


def notes(path, least, still):
    """Each pack with everything read in it."""
    rows = [(int(video), seconds, total) for seconds, total, video in readings(path)]
    at = {video: (seconds, total) for video, seconds, total in rows}
    print("| video, s | analyzer, s | wait before, s | hit for, s | DPS at start | DPS at end | damage, M | kills | M a kill | loot | damage of each second, M |")
    print("|---|---|---|---|---|---|---|---|---|---|---|")
    last_hit = None
    for begin, end, kills in spans(rows, loot(path), still):
        inside = [r for r in rows if begin <= r[0] <= end]
        steps = [(b[0], b[2] - a[2]) for a, b in zip(inside, inside[1:])]
        hits = [v for v, d in steps if d > HIT]
        if not hits:
            continue
        first, last = hits[0], hits[-1]
        damage = inside[-1][2] - inside[0][2]
        if not kills and damage < least:
            continue
        wait = "" if last_hit is None else first - last_hit - 1
        shown = [at[v][1] / at[v][0] for v in (first, last)]
        each = " ".join(f"{d:.1f}" for v, d in steps if first <= v <= last)
        n = count(kills)
        print(f"| {first} to {last} | {at[first][0]} to {at[last][0]} | {wait} | {last - first + 1} | {shown[0]:.2f} | {shown[1]:.2f} "
              f"| {damage:.2f} | {n or '-'} | {f'{damage / n:.2f}' if n else '-'} | {' '.join(kills) or '?'} | {each} |")
        last_hit = last


def main():
    ask = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ask.add_argument("readings")
    ask.add_argument("--kills", default="")
    ask.add_argument("--other", type=float, default=0.0)
    ask.add_argument("--least", type=float, default=20.0)
    ask.add_argument("--still", type=int, default=2)
    ask.add_argument("--totals", action="store_true")
    ask.add_argument("--notes", action="store_true")
    args = ask.parse_args()
    if args.notes:
        return notes(args.readings, args.least, args.still)

    rows = readings(args.readings)
    for (a, before, _), (b, total, video) in zip(rows, rows[1:]):
        if total < before - 0.05:
            print(f"CHECK: the total goes down by {before - total:.2f} M between {a} s and {b} s (video {video})")
    if args.totals:
        for seconds, total, video in rows:
            print(f"{seconds:5d} s  video {video:>6}  {total:9.3f} M")

    kills = [int(k) for k in args.kills.split(",") if k]
    for i, (damage, began, ended) in enumerate(packs(rows, args.least, args.still)):
        line = f"pack {i + 1:2d}: {damage:8.3f} M, {began} to {ended} s, {damage / max(1, ended - began + 1):6.2f} M/s"
        if i < len(kills):
            line += f", {kills[i]} kills: {(damage - args.other) / kills[i]:.3f} M each"
        print(line)
    seconds, total, _ = rows[-1]
    print(f"all: {total:.1f} M in {seconds} s, {total / seconds:.2f} M/s")


main()
