"""Check where start, end and speed of a piece are stored, against Frame Atlas
(source S28), class by class file.

    python game_files_timing_check.py <cache folder> <Frame Atlas class file .json, or - for none> <class file name>

The cache comes from game_files_read.py. Frame Atlas's file is loaded by its
own page (skill-animations.md, section 8). Pieces are joined by the action's
hash in the class file, half of them (even hashes) used to find a place and
the other half to check it. Prints counts and differences only. The last line,
the time rule against the lengths the game stores, needs no Frame Atlas file.
"""

import collections
import json
import pickle
import struct
import sys
from pathlib import Path

from game_files_lib import Chart, f32, gated, time_to


def in_steps(piece, step=0.01):
    """The same rule counted the way the stored lengths are: in steps of 1/100 s, a speed change
    acting from the first step after it. In frames at 30 per second."""
    changes = sorted((max(at, piece.start), at, f32(fields[0]), f32(fields[1]))
                     for _, at, kind, sets, fields, _ in piece.events() if kind == 0x19 and not gated(sets))
    at, time, pace, until = float(piece.start), 0.0, piece.speed, None
    base = pace
    while at < piece.end - 1e-6 and time < 1000:
        while changes and changes[0][0] <= at + 1e-6:
            _, _, pace, seconds = changes.pop(0)
            until = time + seconds if seconds else None
            base = base if seconds else pace
        if until is not None and time >= until - 1e-9:
            pace, until = base, None
        at += pace * 30 * step
        time += step
    return time * 30


def stored_lengths(chart):
    """The time rule (time_to) against the length the game stores with each piece
    that has an end frame, at no attack speed bonus: (Counter, [name, rule, stored]).
    The game counts in steps of 1/100 s, which can add up over many speed changes: see in_steps."""
    lengths, seen, differ = collections.Counter(), set(), []
    for p in chart.pieces:
        key = (p.params, p.length, p.name)
        if p.end <= p.start or p.length <= 0 or key in seen:
            continue
        seen.add(key)
        if any(kind == 0x2B for _, _, kind, _, _, _ in p.events()):
            lengths["left out, slow motion"] += 1
            continue
        rule = time_to(p, p.end) / 2
        near = abs(rule - p.length) <= 0.75
        steps = abs(in_steps(p) - p.length)
        lengths["the same to 0.02 when counted in steps"] += steps < 0.02
        lengths["agree" if near else "agree only in steps" if steps < 0.31 else "differ"] += 1
        if not near and steps >= 0.31:
            differ.append((p.name, round(rule, 1), p.length))
    return lengths, differ


def against_atlas(cache, atlas, chart):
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


if __name__ == "__main__":
    cache, atlas, name = Path(sys.argv[1]), sys.argv[2], sys.argv[3]
    if atlas != "-":
        against_atlas(cache, Path(atlas), name)
    print("time rule against stored lengths:", dict(stored_lengths(Chart(cache, name))[0]))
