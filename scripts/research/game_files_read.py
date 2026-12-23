"""Read the game's shared action file and class action files whole, and keep
the result as a pickle, so that the other game_files_*.py scripts start fast.

Needs BDO PAZ Browser and files extracted with it; how to get both, and how to
run this in a container with no network: docs/research/game-files/access.md.

    python game_files_read.py <PAZ-Parser folder> <extracted files> <cache folder> shared
    python game_files_read.py <PAZ-Parser folder> <extracted files> <cache folder> <class file name>...

The pickles hold game data: keep the cache folder out of the repository.

shared.pickle: strings, conditions, events, groups.
  condition = (target action, second name, sets, byte lists, extra, data)
  set       = (list of u16, list of 16-byte conditions)
  event     = (type, name, base 7 bytes, sets, fields)
  groups    = {key: [element]}; an element has name, animation, strings,
              records, items (three lists) and params (bytes)
<class>.pickle: animations {name: clip path}, packages [(path, [action])]
"""

import pickle
import struct
import sys
import time
from pathlib import Path

parser_dir, files, cache = (Path(a) for a in sys.argv[1:4])
sys.path[:0] = [str(parser_dir), str(parser_dir / "handlers")]

import _paac.events as ev  # noqa: E402
import _paac.packages as packages  # noqa: E402
import _paac.parser as parser  # noqa: E402
import _paac.sections as sections  # noqa: E402
from _paac.layouts import LAYOUT_5  # noqa: E402
from _paac.parser import parse_chart  # noqa: E402
from _paac.reader import ChartReader  # noqa: E402

SHARED = "pc_actionchartpackagepcraw.paac"


def condition_set(r):
    has_list, has_wide = r.u32(), r.u32()
    short = list(struct.unpack(f"<{(n := r.count())}H", r.raw(2 * n))) if has_list else []
    wide = [r.raw(16) for _ in range(r.count())] if has_wide else []
    return short, wide


def condition_record(r):
    lists = []
    if r.u8():
        for _ in range(2):
            lists.append(r.raw(r.count()) if r.u32() else b"")
    sets = [condition_set(r) for _ in range(r.u8())]
    target, second = r.string(), r.string()
    extra = r.raw(12) if r.u8() else b""
    return target, second, sets, lists, extra, r.block()


def read_field(r, kind):
    if kind == "string":
        return r.string()
    if kind == "u32":
        return r.raw(4)
    if kind == "u8":
        return r.u8()
    if kind == "u16":
        return r.u16()
    if kind == "block":
        return r.block()
    if kind.startswith("raw"):
        return r.raw(int(kind[3:]))
    if kind == "effect":
        name, second = r.string(), r.string()
        data = r.block()
        r.raw(56 * data[0x70])
        return name, second
    if kind == "names":
        return [r.string() for _ in range(r.u8())]
    if kind == "bytes":
        return r.raw(r.u8())
    if kind == "u16s":  # client 3554: 4 bytes a value, access.md
        return r.raw(4 * r.u16())
    if kind == "lists":
        return [r.raw(4 * r.count()) for _ in range(r.count())]
    raise ValueError(kind)


def event(r):
    kind = r.u8()
    fields = LAYOUT_5.event_types[kind]
    name, base = r.string(), r.block()
    sets = [condition_set(r) for _ in range(base[6])]
    return kind, name, base, sets, [read_field(r, f) for f in ev.KINDS[fields]]


def element(r):
    e = {"name": r.string(), "animation": r.string(), "strings": [r.string() for _ in range(12)]}
    e["records"] = [(r.string(), r.string(), condition_set(r), r.raw(r.u8())) for _ in range(r.count())]
    e["items"] = [[r.raw(size) for _ in range(r.short_count())] for size in LAYOUT_5.element_item_sizes]
    e["params"] = r.block()
    return e


def read_shared():
    r = ChartReader((files / SHARED).read_bytes(), SHARED)
    out = {"conditions": [condition_record(r) for _ in range(r.count())]}
    out["events"] = [event(r) for _ in range(r.short_count())]
    out["groups"] = {r.u32(): [element(r) for _ in range(r.count())] for _ in range(r.count())}
    if not r.at_end():
        raise ValueError(f"not at the end: {r.remaining()} bytes left")
    out["strings"] = r.strings
    return out


def read_class(name):
    # The program drops the package tables; keep them, they lead to common transitions.
    tables = []

    def keep(r):
        keys = {r.u32(): [r.raw(16) for _ in range(r.count())] for _ in range(r.count())}
        pairs = [(r.u32(), r.u32()) for _ in range(r.count())]
        branches = []
        for _ in range(r.count()):
            index = [r.i32() for _ in range(r.count())]
            branches.append((index, [r.raw(10) for _ in range(r.count())], r.string()))
        tables.append((keys, pairs, branches))

    # The charts of summoned things hold their own conditions, events and
    # elements; keep them whole too.
    own = {"conditions": [], "events": []}

    def keep_condition(r):
        own["conditions"].append(condition_record(r))
        return {}

    def keep_events(r, _):
        own["events"] = [event(r) for _ in range(r.short_count())]
        return len(own["events"])

    packages._skip_package_tables = keep
    packages.read_element = lambda r, _: element(r)
    sections.read_condition_record = keep_condition
    parser.skip_events = keep_events
    data = (files / name).read_bytes()
    chart = parse_chart(data, name)
    return {"packages": [(p.package_path, p.actions) for p in chart.packages], "tables": tables[-len(chart.packages):],
            "strings": chart.strings, "own": own if own["events"] else None}


for what in sys.argv[4:]:
    began = time.time()
    result = read_shared() if what == "shared" else read_class(what)
    with open(cache / (what.removesuffix(".paac") + ".pickle"), "wb") as out:
        pickle.dump(result, out, 5)
    counts = {k: len(v) for k, v in result.items() if hasattr(v, "__len__")}
    print(what, counts, f"{time.time() - began:.0f} s")
