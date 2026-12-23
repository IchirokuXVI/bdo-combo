"""Build the skill data of one class from the game's files alone.

    python game_files_class.py <cache folder> <class file> <class number> <succession passive> <output .json> [summon file=skill ...]

Example: kunoichi: ninjawomenaction_noweaponmain_w 25 4629 kunoichi.json kunoichicut_normal=2754 kunoichialter_normal=2809

Skills are found, not listed by hand: every skill that a way out of the class
file uses, or whose first piece is in the file, at its highest rank. A skill
that needs the succession passive belongs to Succession; one that needs an
Absolute or awakening weapon belongs to Awakening; the rest to both unless a
later version replaces it. The output holds our own numbers: costs, damage
lines, effects, the pieces of every start, hits, and for every other skill the
piece and frame it can first be cut at. Values that do not depend on attack
speed are stored; times are worked out from them.
"""

import collections
import json
import pickle
import re
import struct
import sys
from pathlib import Path

from game_files_lib import (LEARNED, Chart, gated, hits, is_wait, landing, last_frame, next_skill, own_next, plain, route, script_calls, terms, time_to,
                            tooltip, transitions, used_skill)

cache, file_name, CLASS, PASSIVE, target = Path(sys.argv[1]), sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), Path(sys.argv[5])
tables = pickle.loads((cache / "tables.pickle").read_bytes())
chart = Chart(cache, file_name)
S, LINES = tables["skills"], tables["lines"]
name_of = lambda n: plain(tables["text"].get((10, n, 0, 0, 0)))  # noqa: E731
base = lambda n: re.sub(r" [IVX]+$", "", name_of(n))  # noqa: E731
icon = lambda n: ((tables["types"].get(n) or (0, 0, ""))[2] or "").lower()  # noqa: E731

# 1. Which skills: the ways out that use them, by class condition.
uses, starts, seen = collections.defaultdict(collections.Counter), collections.defaultdict(collections.Counter), set()
for piece in chart.pieces:
    for records in [piece.own_transitions()] + [f[3] for f in piece.functions()]:
        for index, t in records:
            if index in seen:
                continue
            seen.add(index)
            for s in t[2]:
                wanted = [v for op, v, _ in terms(s, 35) if op == 0]
                for n in used_skill(s):
                    uses[n][wanted[0] if wanted else None] += 1
                    if not wanted or wanted[0] == CLASS:
                        starts[n][t[0]] += 1
hit_skills = {h["skill"] for p in chart.pieces for h in landing(p)}
icons = collections.Counter(icon(n).rsplit("/", 2)[-2] for n in uses if "01_pc_skill" in icon(n) and uses[n][CLASS])
FOLDER = icons.most_common(1)[0][0]
quick_only = {n for (n, rank), s in S.items() if rank == 1 and n not in uses and s["action"] in chart.by_name and FOLDER in icon(n) and n in hit_skills}
skills = {n for n in set(uses) | quick_only if (n, 1) in S and FOLDER in icon(n) and name_of(n) and not name_of(n).startswith("Black Spirit")
          and (n in quick_only or uses[n][CLASS] or uses[n][None])}


def ancestors(n, depth=0):
    """Every skill needed to learn this one, through the chain."""
    out = set()
    for need, _ in S.get((n, 1), {}).get("needs", []):
        if need != n and depth < 12:
            out |= {need} | ancestors(need, depth + 1)
    return out


key_to_no = {s["key"]: n for (n, rank), s in S.items() if rank == 1}
top_rank = lambda n: not any(k in key_to_no and base(key_to_no[k]) == base(n) for k in S[n, 1]["next"])  # noqa: E731
# Passives that change another skill's hits (such as Kunai: Paralysis): only their last rank is learned.
LEARNED.update(n for (n, rank), s in S.items() if rank == 1 and FOLDER in icon(n) and not s["action"] and n not in uses and top_rank(n))
SUMMONS = {}  # skill -> (file, attacks): summoned things of this class, matched by their number of attacks
for extra in sys.argv[6:]:
    name, number = extra.split("=")
    other = Chart(cache, name)
    SUMMONS[int(number)] = (name, sum(1 for p in other.pieces for h in hits(p) if h["frame"] <= last_frame(p)))

needs = {n: ancestors(n) for n in skills}
replaced_by = collections.defaultdict(set)  # skill -> later versions of it
for n in skills:
    for old in needs[n]:
        if re.sub(r"^(Prime|Absolute): ", "", base(n)) == re.sub(r"^(Prime|Absolute): ", "", base(old)).replace("Ninjutsu: ", "").replace("Shuriken: ", "Shuriken "):
            replaced_by[old].add(n)
        elif base(n) == base(old):
            replaced_by[old].add(n)
specs = {"succession": [], "awakening": []}
AWAKENING = {n for n in skills if any("awakening:" in name_of(m).lower() for m in needs[n] | {n})}
OTHER_CLASS = {n for n in skills if any(re.search(r"^succession:", name_of(m), re.I) and m != PASSIVE for m in needs[n])
               or (uses[n] and not uses[n][CLASS] and sum(v for k, v in uses[n].items() if k not in (None, CLASS)) > 0 and uses[n][None] == 0)}
for n in sorted(skills - OTHER_CLASS):
    newer = replaced_by[n]
    prime = PASSIVE in needs[n] or name_of(n).startswith("Prime:")
    absolute = name_of(n).startswith("Absolute:")
    if not n in AWAKENING and not absolute and not any(PASSIVE in needs[m] or not name_of(m).startswith("Absolute:") for m in newer):
        specs["succession"].append(n)
    if not prime and not any(not (PASSIVE in needs[m]) for m in newer):
        specs["awakening"].append(n)


def first_piece(n):
    action = S[n, 1]["action"]
    if action in chart.by_name:
        return action
    return starts[n].most_common(1)[0][0] if starts[n] else None


def branches(piece):
    """Ways to go on inside the same skill that need a key, a hold or a hit."""
    out = []
    main = own_next(piece)
    for _, t in piece.own_transitions():
        if t[0] == main or is_wait(t[0]) or t[0] not in chart.by_name or any(used_skill(s) for s in t[2]):
            continue
        out.append(t[0])
    return sorted(set(out))


def piece_data(p, own):
    changes = []
    for _, at, kind, sets, fields, _ in p.events():
        if kind in (0x19, 0x2B) and not gated(sets):
            a, b = struct.unpack("<ff", (fields[0] + fields[1])[:8]) if kind == 0x19 else struct.unpack("<ff", fields[0][:8])
            changes.append({"frame": at, "speed" if kind == 0x19 else "slow_seconds": round(a, 3), "seconds" if kind == 0x19 else "slow_rate": round(b, 3)})
    out = {"start": p.start, "end": round(last_frame(p), 1), "speed": p.speed, "scales": p.speed_kind < 3}
    if changes:
        out["changes"] = changes
    found = [{"frame": h["frame"], "line": h["line"], "buffs": h["slots"], "pvp": h["pvp"]} for h in landing(p, own)]
    if found:
        out["hits"] = found
    more = branches(p)
    if more:
        out["branches"] = more
    return out


def tooltip_hits(n):
    total = 0
    for x in tooltip(S[n, 1]["script"], LINES):
        m = re.search(r"\d% ?x ?(\d+)", x)
        if m:
            named = re.search(r"\battacks ([\d, and&]+?) ?damage", x, re.I)
            total += int(m[1]) * (len(re.findall(r"\d+", named[1])) if named else 1)
    return total


def tooltip_most(n):
    """Hits when every "max n hits" is used in full."""
    total = 0
    for x in tooltip(S[n, 1]["script"], LINES):
        m = re.search(r"\d% ?x ?(\d+)(?:.*?max (\d+) hits)?", x)
        if m:
            total += int(m[1]) * int(m[2] or 1)
    return total


def reachable(name, own):
    """{number of hits: pieces} over every way to go on inside the skill by key, hold or hit."""
    best, waiting, steps = {}, [(name, (), 0)], 0
    while waiting and steps < 3000:
        name, path, total = waiting.pop()
        steps += 1
        piece = chart.by_name[name][0]
        total, path = total + sum(h["frame"] <= last_frame(piece) for h in landing(piece, own)), (*path, name)
        best.setdefault(total, path)
        if len(path) < 9:
            for after in [own_next(piece), *branches(piece)]:
                if after and after in chart.by_name and after not in path and not is_wait(after) and not re.search("Party|JUMP|WALL|STANCE", after):
                    waiting.append((after, path, total))
    return best


result = {"client": 3554, "checked": "2026-12-23", "file": file_name, "specs": {}}
for spec, numbers in specs.items():
    active = [n for n in numbers if first_piece(n)]
    damaging = [n for n in active if tooltip_hits(n)]
    data = {}
    for n in active:
        s = S[n, 1]
        kept = [tables["buffs"][b] for b in s["buffs"] if b]
        data[n] = {
            "name": name_of(n), "cooldown": s["cooldown_ms"] / 1000, "mp": s["mp"], "stamina": s["stamina"], "hp": s["hp"],
            "damage": [[float(m[1]), int(m[2])] for x in tooltip(s["script"], LINES) if (m := re.search(r"([\d.]+)% ?x ?(\d+)", x))],
            "crit": sum(int(m[1]) for x in tooltip(s["script"], LINES) if (m := re.match(r"Critical Hit Rate \+(\d+)%", x))),
            "tooltip_hits": tooltip_hits(n), "quick_slot_only": n in quick_only,
            "buffs": [{"type": b["effect_type"], "params": [b[f"param_{i}"] for i in range(1, 5)], "ms": b["duration_ms"], "group": b["group"], "level": b["level"]} for b in kept],
            "starts": {},
        }
    # 2. Pieces of every start that can be reached, and where each is cut.
    for n in damaging:
        waiting, done = [first_piece(n)], {}
        while waiting:
            first = waiting.pop()
            if first in done or first not in chart.by_name:
                continue
            pieces = route(chart, first)
            cuts = {}
            for other in damaging:
                if other == n:
                    continue
                for key, wanted in (("early", 0), ("after_hits", None)):
                    way = next_skill(chart, pieces, other, first_piece(other) if other in quick_only else None, CLASS, 0.0, 0.0, wanted, n)
                    if way:
                        cuts.setdefault(other, {})[key] = [way[1], round(way[2], 2), way[3], way[4]]
                        if way[3] not in data[other]["starts"]:
                            data[other]["starts"][way[3]] = None
            done[first] = {"pieces": [dict(name=p.name, **piece_data(p, n)) for p in pieces if not is_wait(p.name)], "cuts": cuts}
            waiting += [k for k, v in data[n]["starts"].items() if v is None and k not in done]
        data[n]["starts"].update(done)
    for n in damaging:  # starts found after the skill was done
        for first in [k for k, v in data[n]["starts"].items() if v is None]:
            pieces = route(chart, first)
            cuts = {}
            for other in damaging:
                if other != n:
                    for key, wanted in (("early", 0), ("after_hits", None)):
                        way = next_skill(chart, pieces, other, first_piece(other) if other in quick_only else None, CLASS, 0.0, 0.0, wanted, n)
                        if way:
                            cuts.setdefault(other, {})[key] = [way[1], round(way[2], 2), way[3], way[4]]
            data[n]["starts"][first] = {"pieces": [dict(name=p.name, **piece_data(p, n)) for p in pieces if not is_wait(p.name)], "cuts": cuts}
    result["specs"][spec] = data
    tally = collections.Counter()
    print(f"{spec}: {len(numbers)} skills, {len(active)} with a first piece, {len(damaging)} with damage")
    for n in damaging:
        found = {k: sum(len(p.get("hits", [])) for p in v["pieces"]) for k, v in data[n]["starts"].items()}
        full = {k: round(sum(time_to(chart.by_name[p["name"]][0], p["end"]) for p in v["pieces"])) for k, v in data[n]["starts"].items()}
        ways = {}
        for k in data[n]["starts"]:
            ways.update({t: p for t, p in reachable(k, n).items() if t not in ways})
        least, most = tooltip_hits(n), tooltip_most(n)
        if least in found.values():
            how = "same"
        elif least in ways or most in ways:
            how = "same, with a key held or pressed" if least in ways else "same, with every max used"
            data[n]["continues"] = {p: piece_data(chart.by_name[p][0], n) for p in ways.get(least, ways.get(most))}
        elif n in SUMMONS and SUMMONS[n][1] == least:
            how = f"same, by its summon ({SUMMONS[n][0]})"
        else:
            how = "NOT EXPLAINED"
        data[n]["hits_check"] = how
        tally[how.split(" (")[0]] += 1
        print("  ", n, name_of(n), "| tooltip", least, "| found", {k[3:]: (found[k], full[k]) for k in list(found)[:4]}, "|", how, "" if how[0] == "s" else sorted(ways))
    print(f"{spec}: {dict(tally)} of {len(damaging)}")


# Our own names in place of the file's: a skill's starts are a, b, c... and its
# pieces 1, 2, 3...
for data in result["specs"].values():
    letters = {(n, first): chr(97 + i) for n, d in data.items() for i, first in enumerate(d["starts"])}
    for n, d in data.items():
        ids = {}
        name_piece = lambda x: ids.setdefault(x, str(len(ids) + 1))  # noqa: E731
        shown = {}
        for first, start in d["starts"].items():
            for p in start["pieces"]:
                p["id"] = name_piece(p.pop("name"))
            cuts = {m: {k: [v[0], v[1], letters.get((m, v[2]), "a"), v[3]] for k, v in c.items()} for m, c in start["cuts"].items()}
            shown[letters[n, first]] = {"pieces": start["pieces"], "cuts": cuts}
        d["starts"] = shown
        if "continues" in d:
            d["continues"] = [dict(id=name_piece(k), **v) for k, v in d["continues"].items()]
        for p in [p for v in shown.values() for p in v["pieces"]] + d.get("continues", []):
            if "branches" in p:
                p["branches"] = sorted(ids[b] for b in p["branches"] if b in ids)
                if not p["branches"]:
                    del p["branches"]
with target.open("w", encoding="utf-8", newline="\n") as out:
    top = {k: v for k, v in result.items() if k != "specs"}
    out.write(json.dumps(top)[:-1] + ', "specs": {')
    for i, (spec, data) in enumerate(result["specs"].items()):
        out.write(("," if i else "") + f'\n"{spec}": {{\n' + ",\n".join(f'"{n}": ' + json.dumps(d, separators=(",", ":")) for n, d in data.items()) + "\n}")
    out.write("}}\n")
