"""Saves what footage_auto.js read from a video as a readings file, after checking it.

What it is for: every second of the analyzer is kept, so the HP and DPS can be worked out
again later. How: docs/research/damage/reading-footage.md.

Run:  python scripts/research/footage_save.py DUMP READINGS.txt [--video ID]
          [--title "Event Horizon, ..."]

DUMP: the text of `auto.dump()`, or the JSON file the browser tool saved it in. Each line:
`<seconds on the analyzer> <DPS> <second of the video> match <0 to 1> margin <0 to 1>`.
A dump of several videos has a line `== ID` before each: --video names the one to save.
READINGS.txt: written in the format of docs/research/damage/meter-readings/. Its lines that
start with # are kept when it is there already, so the loot notes are not lost.
Left out: seconds with no analyzer on screen, and a reading that cannot be right, because
the total would go down or jump and come back. They are listed.
Standard library only.
"""
import argparse
import json
import os

ask = argparse.ArgumentParser(description=__doc__.splitlines()[0])
ask.add_argument("dump")
ask.add_argument("readings")
ask.add_argument("--video", default="")
ask.add_argument("--title", default="")
ask.add_argument("--match", type=float, default=0.85, help="least likeness of the digits")
args = ask.parse_args()

text = open(args.dump, encoding="utf-8").read()
if text.lstrip().startswith("["):
    text = json.loads(text)[0]["text"].split("\n\n(captured")[0]
    text = json.loads(text)

if args.video:
    text = next(part.split("\n", 1)[1] for part in text.split("== ") if part.startswith(args.video + "\n"))
rows, left_out = [], []
for line in text.splitlines():
    if not line.strip():
        continue
    seconds, dps, video, _, match, _, margin = line.split()
    if "NaN" in (seconds, dps):
        left_out.append((0, 0.0, int(video), 0.0))
        continue
    row = (int(seconds), float(dps), int(video), int(seconds) * float(dps) / 1e6)
    (rows if float(match) >= args.match else left_out).append(row)

# A misread digit makes one total stand out from both of its neighbours.
good = []
for i, row in enumerate(rows):
    before = good[-1][3] if good else 0.0
    after = rows[i + 1][3] if i + 1 < len(rows) else row[3]
    slack = 0.05 + row[0] * 1e-6
    wrong = before <= after + slack and not before - slack <= row[3] <= after + slack
    (left_out if wrong else good).append(row)

notes = []
if os.path.exists(args.readings):
    notes = [line.rstrip("\n") for line in open(args.readings, encoding="utf-8") if line.startswith("#")]
if not notes:
    notes = [f"# {args.title}", "# Columns: seconds on the analyzer, DPS shown, second of the video."]
with open(args.readings, "w", encoding="utf-8", newline="\n") as out:
    out.write("\n".join(notes) + "\n")
    for seconds, dps, video, _ in good:
        out.write(f"{seconds} {dps:.1f} {video}\n")
print(f"{len(good)} readings kept, {len(left_out)} left out: video seconds {[r[2] for r in left_out][:60]}")
