"""Check where start, end and speed of a piece are stored, against Frame Atlas
(source S28), class by class file.

    python game_files_timing_check.py <cache folder> <Frame Atlas class file .json> <class file name>

The cache comes from game_files_read.py. Frame Atlas's file is loaded by its
own page (skill-animations.md, section 8). Pieces are joined by the action's
hash in the class file, half of them (even hashes) used to find a place and
the other half to check it. Prints counts and differences only.
"""

import collections
import json
import pickle
import struct
import sys
from pathlib import Path

cache, atlas, chart = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
shared = pickle.loads((cache / "shared.pickle").read_bytes())
packages = pickle.loads((cache / f"{chart}.pickle").read_bytes())["packages"]

linked = collections.defaultdict(list)
for path, actions in packages:
    for a in actions:
        e = shared["groups"][a["element_group_key"]][a["element_index"]]
        linked[a["action_hash"]].append((e, a))
pieces = [s for k in json.loads(atlas.read_text("utf-8"))["skills"] for s in k["stages"]]
pieces = list({(s["action"], s["chart_key"]): s for s in pieces}.values())
found = [(s, linked[s["chart_key"]]) for s in pieces if linked.get(s["chart_key"])]
print(f"{len(pieces)} pieces, {len(found)} in the class file, "
      f"{sum(len({e['params'] for e, _ in x}) == 1 for _, x in found)} with one set of parameters")

DEFAULT = {"start_frame": 0, "end_frame": -1, "speed": 1.0, "speed_kind": None}
READ = {"start_frame": (0x7C, "h", 1), "end_frame": (0x7E, "h", 1), "speed": (0x9C, "H", 100), "speed_kind": (0xB4, "B", 1)}


def matches(params, known, place):
    offset, kind, scale = place
    return abs(struct.unpack_from("<" + kind, params, offset)[0] / scale - known) < 1e-3


for field, place in READ.items():
    for half in (0, 1):
        test = [(s, x) for s, x in found if s["chart_key"] % 2 == half]
        special = [(s, x) for s, x in test if s[field] != DEFAULT[field]]
        ok = [any(matches(e["params"], s[field], place) for e, _ in x) for s, x in test]
        good = [any(matches(e["params"], s[field], place) for e, _ in x) for s, x in special]
        line = f"{field} half {half}: {sum(ok)} of {len(ok)} agree; not default {sum(good)} of {len(good)}"
        if half == 0 and special:  # does any other place do as well?
            tries = collections.Counter()
            for offset in range(246):
                for kind in "bBhH":
                    if offset + struct.calcsize(kind) <= 247:
                        p = (offset, kind, place[2])
                        tries[offset, kind] = sum(any(matches(e["params"], s[field], p) for e, _ in x) for s, x in special)
            line += "; best places " + ", ".join(f"0x{o:02X} {k} {n}" for (o, k), n in tries.most_common(5))
        print(line)
    for s, x in found:
        if not any(matches(e["params"], s[field], place) for e, _ in x):
            o, k, d = place
            print("   differs:", field, s["action"], "S28", s[field], "file", {struct.unpack_from("<" + k, e["params"], o)[0] / d for e, _ in x})

# The time rule (time_to) against the length the game stores with each piece
# that has an end frame, at no attack speed bonus.
from game_files_lib import Chart, gated, time_to  # noqa: E402

lengths, seen = collections.Counter(), set()
for p in Chart(cache, chart).pieces:
    key = (p.params, p.length, p.name)
    if p.end <= p.start or p.length <= 0 or key in seen:
        continue
    seen.add(key)
    if any(kind == 0x2B and not gated(sets) for _, _, kind, sets, _, _ in p.events()):
        lengths["left out, slow motion"] += 1
    else:
        lengths["agree" if abs(time_to(p, p.end) / 2 - p.length) <= 0.75 else "differ"] += 1
print("time rule against stored lengths:", dict(lengths))
