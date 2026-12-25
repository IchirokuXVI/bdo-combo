"""Damage of each pack from the readings of Marni's Combat Analyzer in a video.

What it is for: the HP of a zone's monsters. The analyzer shows the average damage a second
and the whole seconds since it started, so one times the other is all the damage so far. It
stands still between packs, and the steps are the packs. How the readings are taken:
docs/research/damage/reading-footage.md.

Run:  python scripts/research/footage_packs.py READINGS.txt [--kills 9,9,9] [--other 8.5]
          [--least 20] [--still 2] [--totals]

READINGS.txt: one reading a line, `<seconds on the analyzer> <DPS> [<second of the video>]`;
a line that starts with # is a comment. Those of the videos read so far are in
docs/research/damage/meter-readings/.
--kills   monsters in each pack, in order, from the loot log: gives the HP of one
--other   million of each pack that is not the monsters, such as a flame that must be broken
--least   a pack is at least this many million (20)
--still   readings in a row with the same total that end a pack (2)
--totals  also print the total at each reading

A total that goes down is a misread digit, or the analyzer was started again: it is printed.
Standard library only.
"""
import argparse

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


def main():
    ask = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ask.add_argument("readings")
    ask.add_argument("--kills", default="")
    ask.add_argument("--other", type=float, default=0.0)
    ask.add_argument("--least", type=float, default=20.0)
    ask.add_argument("--still", type=int, default=2)
    ask.add_argument("--totals", action="store_true")
    args = ask.parse_args()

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
