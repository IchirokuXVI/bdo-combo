"""Build the skill data of one class from the game's files alone.

    python game_files_class.py <cache folder> <class number> <output .json> [spec]

Kunoichi, both specs: 25 kunoichi.json. Agent Awakening only: 35 agent-awakening.json awakening.
A spec is succession or awakening; a class without Prime skills has one, called ascension (Shai: talent).
The cache needs the class's action file and those of its summons (game_files_read.py) and tables.pickle.

Skills are found, not listed by hand: the class's skill window, each skill at
its last rank, and the enhanced skills it can choose. A skill that needs the
succession passive belongs to Succession; one of the awakening window that
costs skill points, or called Absolute, to Awakening; the rest to both unless
a later version replaces it. The output holds our own numbers: costs, damage
lines, effects, the pieces of every start, hits, and for every other skill the
piece and frame it can first be cut at. Values that do not depend on attack
speed are stored; times are worked out from them.

A cut is [piece, frame, start of the other skill, attacks landed]; a fifth value
lists conditions that could not be judged, when no way without one exists.
Hits are checked line by line: line n of an attack is the n-th different
damage percentage of the tooltip (docs/research/game-files/effects.md).

"continues" holds the pieces of a skill that hits all or most it can only with a
key held or pressed, and "continues_cuts" the cuts out of those pieces.
"called" holds the skills with damage that no key starts: another skill's piece
gives them and their summon hits. "damage_without_hits" is a percentage whose
tooltip line gives no number of hits.
"""

import collections
import functools
import json
import pickle
import re
import struct
import sys
from pathlib import Path

import game_files_lib
from game_files_lib import (CLASS_FILES, LEARNED, PLAYER, Chart, asks_variables, buff_damage, buffs_on, change_variables, doubts, gated, goes_on, hits, is_attack, is_own, is_wait, landing, last_frame, next_skill, open_for, own_next, plain, route, states,
                            terms, time_to, tooltip, u32, unpack, used_skill, ways_out)

cache, CLASS, target = Path(sys.argv[1]), int(sys.argv[2]), Path(sys.argv[3])
ONLY = sys.argv[4] if len(sys.argv) > 4 else None
file_name = CLASS_FILES[CLASS]
tables = pickle.loads((cache / "tables.pickle").read_bytes())
PASSIVE = tables["passives"].get(CLASS)
game_files_lib.VARIABLES.update(tables["variables"])
game_files_lib.TABLES.update({k: tables[k] for k in ("skills", "buffs")})
PLAYER["class"] = CLASS
chart = Chart(cache, file_name)
S, LINES = tables["skills"], tables["lines"]
name_of = lambda n: plain(tables["text"].get((10, n, 0, 0, 0)))  # noqa: E731
base = lambda n: re.sub(r" [IVX]+$", "", name_of(n))  # noqa: E731

# 1. Which skills: the ways out that use them, by class condition.
begins = {}  # {skill: {variable or buff: value}} that every way into it asks for: the form of Drakania or Seraph
uses, starts, seen = collections.defaultdict(collections.Counter), collections.defaultdict(collections.Counter), set()
for piece in chart.pieces:
    for records in [piece.own_transitions()] + [f[3] for f in piece.functions()]:
        for index, t in records:
            if index in seen:
                continue
            seen.add(index)
            for s in t[2]:
                wanted = [v for op, v, _ in terms(s, 35) if op == 0]
                values = {(game_files_lib.VARIABLES.get(unpack(c)[1]), unpack(c)[3]) for c in s[1] if c[0] == 5 and unpack(c)[2] == 0 and unpack(c)[3]}
                values |= {(("buff", unpack(c)[1]), 1) for c in s[1] if c[0] == 30}
                for n in used_skill(s):
                    if piece.package == chart.main and CLASS in (wanted or [CLASS]):
                        begins[n] = begins[n] & values if n in begins else values
                    uses[n][wanted[0] if wanted else None] += 1
                    if not wanted or wanted[0] == CLASS:
                        starts[n][t[0]] += 1
# The class's own skill window says which skills it has; the last rank is the one in use.
WINDOW = {ranks[-1]: part for part in ("combat", "awakening", "enhanced") for _, ranks in tables["windows"][CLASS, part]}
RANKS = {ranks[-1]: ranks for part in ("combat", "awakening", "enhanced") for _, ranks in tables["windows"][CLASS, part]}
IN_WINDOWS = {n for rows in tables["windows"].values() for _, ranks in rows for n in ranks}
# A basic attack is not "used" by its ways in, they only lead to a piece that hits under its number.
basic = {n for n in WINDOW if (n, 1) in S and n not in uses and S[n, 1]["action"] not in chart.by_name}
on_foot = [piece for piece in chart.pieces if piece.package == chart.main]
for piece in on_foot:
    if found := {h["skill"] for h in hits(piece) if h["flags"] & 512 and h["line"] != 255} & basic if not piece.skill else ():
        game_files_lib.BASIC[piece.name] = found
for piece in on_foot if game_files_lib.BASIC else ():
    for row in ways_out(piece)[1]:
        for n in game_files_lib.BASIC.get(row[2], ()) if not used_skill(row[3]) else ():
            if n not in game_files_lib.BASIC.get(piece.name, ()):
                uses[n][CLASS] += 1
                starts[n][row[2]] += 1
# A few skills with damage are in no window, such as those of Seraph's two forms. Those the rage bar replaces, and
# the other numbers of Force Palm, are no skills of their own. (After the basic attacks: ways_out keeps its results.)
for n in list(uses):
    if n not in IN_WINDOWS and (n, 1) in S and uses[n][CLASS] + uses[n][None] and not re.match("Black Spirit|Godslayer|$", name_of(n)):
        if any(n in ways_out(p)[0] for p in chart.pieces if p.package == chart.main) and any(re.search(r"damage [\d.]+%", x) for x in tooltip(S[n, 1]["script"], LINES)):
            WINDOW[n], RANKS[n] = "none", [n]
uses, starts = dict(uses), dict(starts)  # so that a look-up adds nothing
begins = {n: dict(v) for n, v in begins.items() if v}
quick_only = {n for n in WINDOW if (n, 1) in S and n not in uses and S[n, 1]["action"] in chart.by_name}
skills = {n for n in WINDOW if (n, 1) in S and (n in quick_only or n in uses and (uses[n][CLASS] or uses[n][None]))}
# Skills no key starts: a piece of another skill gives them (an event with flag 1), and their summon does the damage.
CALLED = {h["skill"] for piece in on_foot for h in hits(piece) if h["flags"] == 1} & {n for n in WINDOW if (n, 1) in S} - skills


def ancestors(n, depth=0):
    """Every skill needed to learn this one, through the chain."""
    out = set()
    for need, _ in S.get((n, 1), {}).get("needs", []):
        if need != n and depth < 12:
            out |= {need} | ancestors(need, depth + 1)
    return out


# Passives that change another skill's hits (such as Kunai: Paralysis): only their last rank is learned.
LEARNED.update(n for n in WINDOW if (n, 1) in S and not S[n, 1]["action"] and n not in uses)
asked = [c for piece in chart.pieces for row in ways_out(piece)[1] for c in row[3][1]]
asked += [c for piece in chart.pieces for event in piece.events() for one in event[3] for c in one[1]]
SPEC_SKILLS = {n for n in {u32(c, 4) for c in asked if c[0] in (17, 19)} if name_of(n).startswith("Awakening:")}


@functools.cache
def numbers_of(n):
    """The numbers a skill hits under: its own, and helpers that no skill window shows,
    with the same name or with a damage buff of one of its tooltip's percentages."""
    found, helpers, percents = first_piece(n), set(), {float(x[0]) for x in damage_lines(n)}
    mine = route(chart, found) if found else []
    pieces = [p for _, other, _ in summons_of(n) for p in other.pieces] + mine
    for h in (h for piece in pieces for h in hits(piece)):
        if h["skill"] != n and h["skill"] not in IN_WINDOWS and (h["skill"], 1) in S and (name_of(h["skill"]) == name_of(n) or percents & set(buff_damage(h))):
            helpers.add(h["skill"])
    if any(h["skill"] in helpers for p in mine for h in hits(p)):
        return frozenset({n} | helpers)
    return frozenset({n} | helpers | {borrowed(n)} - {None})


@functools.cache
def borrowed(n):
    """The other skill whose number all attacks of a skill have, or None. Nova's Accel skills hit so: the pieces are
    theirs, the attacks have the number of the skill they are a version of."""
    attacks = lambda p: [h for h in hits(p) if is_attack(h) and h["line"] != 255]  # noqa: E731
    if not damage_lines(n) or any(h["skill"] == n for p in on_foot for h in attacks(p)):
        return None
    summoned = [h for _, other, _ in summons_of(n) for p in other.pieces for h in hits(p)]
    if any(h["skill"] == n for h in summoned) or {float(x[0]) for x in damage_lines(n)} <= {p for h in summoned for p in buff_damage(h)}:
        return None
    found = collections.Counter(h["skill"] for p in pieces_of(n) for h in attacks(p) if (h["skill"], 1) in S and h["skill"] not in CALLED)
    if any(m not in IN_WINDOWS and (name_of(m) == name_of(n) or set(damage_lines(m)) & set(damage_lines(n))) for m in found):
        return None  # helper numbers
    return max(found, key=lambda m: (m in WINDOW, found[m], m), default=None)


@functools.cache
def lines_of(n):
    """The percentages the line numbers of a skill's attacks count: without those that only its summons' damage buffs have."""
    percents = list(dict.fromkeys(x[0] for x in damage_lines(n)))
    by_buff = {f"{p:g}" for _, other, _ in summons_of(n) for piece in other.pieces for h in hits(piece) if h["skill"] in numbers_of(n) for p in buff_damage(h)}
    return [p for p in percents if f"{float(p):g}" not in by_buff] or percents


def version_of(h):
    """The skill whose damage a hit does in place of its own, or None. Wukong's skills have a stronger version that
    starts nothing itself: the hit has a line more than the tooltip has, and asks for the version."""
    if h["line"] == 255 or (h["skill"], 1) not in S or not lines_of(h["skill"]) or h["line"] <= len(lines_of(h["skill"])):
        return None
    asked = {unpack(c)[1] for s in h["asks"] for c in s[1] if c[0] == 18} - {h["skill"]}
    return next((m for m in asked if (m, 1) in S and m in IN_WINDOWS and not S[m, 1]["action"] and lines_of(m)), None)


def percent_of(h, n):
    """The tooltip percentage a hit does, or None. Lines above the number of percentages repeat
    them, for the cooldown or another version of the skill."""
    if h["line"] == 255:
        return next((x[0] for x in damage_lines(n) if float(x[0]) in buff_damage(h)), None)
    lines = lines_of(version_of(h) or n)
    return lines[(h["line"] - 1) % len(lines)] if lines else None


@functools.cache
def summon_chart(name):
    return Chart(cache, name) if (cache / f"{name}.pickle").exists() else None


@functools.cache
def summons_of(n):
    """[(character number, its chart, its AI states)]: buffs of type 18 call a character. They are the
    skill's own, or those another skill, such as a passive, gives during its pieces."""
    out, buffs = {}, list(S[n, 1]["buffs"])
    for piece in pieces_of(n):
        for h in hits(piece):
            if h["flags"] == 1 and h["skill"] != n and (h["skill"], 1) in S and open_for(h["sets"], h["skill"]):
                kept = S[h["skill"], 1]["buffs"]
                buffs += [kept[i] for i in h["slots"] if i < len(kept)]
    for b in buffs:
        buff = tables["buffs"].get(b)
        if buff and buff["effect_type"] == 18 and buff["param_1"] in tables["summons"]:
            name, ai = tables["summons"][buff["param_1"]]
            if summon_chart(name):
                out[buff["param_1"]] = (summon_chart(name), tables["ai"].get(ai, {}))
    return [(k, *v) for k, v in out.items()]


CALLED = {n for n in CALLED if any(re.search(r"damage [\d.]+%", x) for x in tooltip(S[n, 1]["script"], LINES)) and any(tables["buffs"].get(b, {}).get("effect_type") == 18 for b in S[n, 1]["buffs"])}
CALLED -= {unpack(c)[1] for p in on_foot for h in hits(p) if is_attack(h) for s in h["sets"] for c in s[1] if c[0] == 18 and unpack(c)[1] != h["skill"]}  # see version_of
skills |= CALLED
needs = {n: ancestors(n) for n in skills}
replaced_by = collections.defaultdict(set)  # skill -> later versions of it
for n in skills:
    # A later version may ask for a rank before the last, as Guardian's Absolute: Frost Strike does.
    for old in needs[n] | {m for m in skills if m != n and needs[n] & set(RANKS[m])}:
        if re.sub(r"^(Prime|Absolute): ", "", base(n)) == re.sub(r"^(Prime|Absolute): ", "", base(old)).replace("Ninjutsu: ", "").replace("Shuriken: ", "Shuriken "):
            replaced_by[old].add(n)
        elif base(n) == base(old):
            replaced_by[old].add(n)
SOLE = "talent" if CLASS == 17 else "ascension"  # the one spec of a class without Prime skills, as our folders call it
specs = {"succession": [], "awakening": []} if PASSIVE else {SOLE: []}
AWAKENING = {n for n in skills if WINDOW[n] == "awakening"}
# Skills of the awakening window that cost no skill points are given, also to Succession.
FREE = {n for n in AWAKENING if not S[n, 1]["points"] and not name_of(n).startswith("Core: ")}
for n in sorted(skills):
    newer = replaced_by[n]
    if not PASSIVE:
        if not newer:
            specs[SOLE].append(n)
        continue
    prime = PASSIVE in needs[n] or name_of(n).startswith(("Prime:", "Succession:"))
    absolute = name_of(n).startswith("Absolute:")
    if n in FREE:
        specs["succession"].append(n)
    elif n not in AWAKENING and not absolute and not any(name_of(m).startswith("Awakening: ") for m in needs[n]) and not any(PASSIVE in needs[m] or not name_of(m).startswith("Absolute:") for m in newer):
        specs["succession"].append(n)
    if not prime and not any(not (PASSIVE in needs[m]) for m in newer):
        specs["awakening"].append(n)


@functools.cache
def first_piece(n):
    """The piece a skill starts with. The skill's own record names one, at times of an earlier rank, and so do
    the ways out that use it: the first of them whose pieces hit under this skill's number, or simply the first."""
    rows = [name for name, _ in starts.get(n, collections.Counter()).most_common()]
    # Pieces on a horse, or with another weapon, are in other packages of the file.
    rows.sort(key=lambda name: name not in chart.by_name or chart.by_name[name][0].package != chart.main)
    rows = [name for name in [S[n, 1]["action"], *rows] if name in chart.by_name]
    attack = lambda h: h["skill"] == n and h["flags"] & 512 and (h["line"] != 255 or buff_damage(h))  # noqa: E731
    return next((name for name in rows if any(attack(h) for p in route(chart, name) for h in hits(p))), rows[0] if rows else None)


def branches(piece):
    """Ways to go on inside the same skill that need a key, a hold or a hit."""
    out = []
    main = goes_on(piece)
    for _, t in piece.own_transitions():
        if t[0] == main or is_wait(t[0]) or t[0] not in chart.by_name or any(used_skill(s) for s in t[2]):
            continue
        out.append(t[0])
    return sorted(set(out))


def onward(piece, again=frozenset()):
    """The pieces that may come next inside the skill: the one that follows by itself, and those of `branches`.
    `again` = numbers whose ways count too: a skill in several presses uses its own number for each."""
    main = goes_on(piece)
    out = [main] if main and main in chart.by_name and not is_wait(main) and not re.search("Party|WALL|STANCE", main) else []
    out += [x for x in branches(piece) if not re.search("Party|JUMP|WALL|STANCE", x)]
    if again:
        rows = ways_out(piece)[0]
        out += sorted({row[2] for m in again for row in rows.get(m, ()) if row[2] in chart.by_name and row[2] not in out})
    # Running, sliding, whistling: ways out of every skill, no part of it.
    return [x for x in out if not re.search("(^|_)(RUN|SLIP|WHISTLE|HEAD_DOWN|RIDE_ON|BACKPACK)(_|$)", x) or any(is_attack(h) for h in hits(chart.by_name[x][0]))]


@functools.cache
def pieces_of(n):
    """The pieces of a skill, with those only a key, a hold or a hit leads to."""
    found = route(chart, first_piece(n)) if first_piece(n) else []
    for piece in found:
        if len(found) < 60 and not is_wait(piece.name):
            found += [p for name in onward(piece) if (p := chart.by_name[name][0]) not in found]
    return found


def piece_data(p, own, state=None):
    changes = []
    for _, at, kind, sets, fields, _ in p.events():
        if kind in (0x19, 0x2B) and not gated(sets):
            a, b = struct.unpack("<ff", (fields[0] + fields[1])[:8]) if kind == 0x19 else struct.unpack("<ff", fields[0][:8])
            changes.append({"frame": at, "speed" if kind == 0x19 else "slow_seconds": round(a, 3), "seconds" if kind == 0x19 else "slow_rate": round(b, 3)})
    out = {"start": p.start, "end": round(last_frame(p), 1), "speed": p.speed, "scales": p.speed_kind < 3}
    if changes:
        out["changes"] = changes
    shorter = [{"frame": at, "skill": struct.unpack_from("<H", fields[0], 4)[0], "seconds": struct.unpack_from("<I", fields[0])[0] / 1000}
               for _, at, kind, sets, fields, _ in p.events() if kind == 0xA6 and not gated(sets)]
    if shorter:
        out["cooldowns_cut"] = shorter
    found = [{"frame": h["frame"], "line": h["line"], **({"percent": buff_damage(h)} if h["line"] == 255 else {"percent": [float(percent_of(h, h["skill"]))], "version": m} if (m := version_of(h)) else {}), "buffs": h["slots"], "pvp": h["pvp"]} for h in landing(p, own, state)]
    if found:
        out["hits"] = found
    if goes_on(p) != own_next(p):
        out["lands"] = True
    more = branches(p)
    if more:
        out["branches"] = more
    return out


@functools.cache
def damage_lines(n):
    """[(percent, hits, most hits, times the line counts)] of the tooltip."""
    out = []
    for x in tooltip(S[n, 1]["script"], LINES):
        m = re.search(r"([\d.]+)% ?x ?(\d+)(?:.*?max (\d+) hits)?|damage ([\d.]+)% (\d+)(?:, max (\d+) hits)?", x)
        if m:
            ways = int(aimed[1]) if (aimed := re.search(r"max (\d+) directions", x)) else 1
            m = m.groups() if m[1] else m.groups()[3:]
            named = re.search(r"\battacks ([\d, and&]+?) ?damage", x, re.I)
            out.append((m[0], int(m[1]), int(m[1]) * int(m[2] or 1) * ways, len(re.findall(r"\d+", named[1])) if named else 1))
    return out


tooltip_hits = lambda n: sum(hit * times for _, hit, _, times in damage_lines(n))  # noqa: E731
tooltip_most = lambda n: sum(most for _, _, most, _ in damage_lines(n))  # noqa: E731


AGAIN = []  # not empty: `reachable` also goes on by the ways that use the skill anew


def reachable(name, own, by_line=None):
    """{number of hits: pieces} over every way to go on inside the skill by key, hold or hit.
    With `by_line`, the skill's number, the number is a tuple of (percentage, hits)."""
    best, waiting, steps = {}, [(name, (), (), PLAYER["begins"])], 0
    while waiting and steps < 3000:
        name, path, total, state = waiting.pop()
        steps += 1
        piece = chart.by_name[name][0]
        total, path = total + tuple(percent_of(h, by_line) if by_line else 1 for h in landing(piece, own, state) if h["frame"] <= last_frame(piece)), (*path, name)
        best.setdefault(tuple(sorted(collections.Counter(total).items(), key=str)) if by_line else len(total), path)
        state = change_variables(state, piece, own)
        PLAYER["variables"] = {}
        if len(path) < 9:
            for after in onward(piece, own if AGAIN else frozenset()):
                if after not in path:
                    waiting.append((after, path, total, state))
    return best


def summon_ways(n):
    """What the skill's summons can land, as tuples of (percentage, hits): along their AI script, and all of it at once."""
    own, out = numbers_of(n), set()
    count = lambda lines: tuple(sorted(collections.Counter(lines).items(), key=str))  # noqa: E731
    for _, other, states in summons_of(n):
        lines = {p.name: tuple(percent_of(h, n) for h in landing(p, own) if h["frame"] <= last_frame(p)) for p in other.pieces}
        out |= {count(sum(lines.values(), ()))} | {count(v) for v in lines.values()}
        waiting, steps = [(state, (), ()) for state in list(states)[:1]], 0
        while waiting and steps < 3000:
            state, path, total = waiting.pop()
            steps += 1
            action, follow = states[state]
            path = (*path, state)
            for piece in route(other, action):
                total += lines[piece.name]
            out.add(count(total))
            waiting += [(s, path, total) for s in follow if s in states and s not in path and len(path) < 12]
    return {w for w in out if w}


def by_line(n, starts):
    """Does every damage percentage of the tooltip appear as often as promised? "sum", "max", "alone" or "no",
    with what was found for each. "alone" = each tooltip line is met, but not lines of the same percentage added up."""
    lines, own = damage_lines(n), numbers_of(n)
    percents = list(dict.fromkeys(x[0] for x in lines))
    from_class = {w for k in starts for w in reachable(k, own, n)}
    from_summon = summon_ways(n)
    ways = from_class | from_summon | {tuple(sorted((collections.Counter(dict(a)) + collections.Counter(dict(b))).items(), key=str)) for a in from_class for b in from_summon}
    verdict, seen = "sum", {}
    for percent in percents:
        found = {dict(w).get(percent, 0) for w in ways} - {0}
        seen[percent] = sorted(found)
        same = [x for x in lines if x[0] == percent]
        least, most = sum(x[1] * x[3] for x in same), sum(x[2] * x[3] for x in same)
        if least in found:
            continue
        if any(least < f <= most for f in found):
            verdict = "max" if verdict == "sum" else verdict
        elif len(same) > 1 and all(any(x[1] <= f <= x[2] for f in found) for x in same):
            verdict = "alone" if verdict != "no" else verdict
        else:
            verdict = "no"
    used_summon = bool(from_summon) and not any(from_class - {()})
    return verdict, seen, used_summon


result = {"client": 3554, "checked": "2026-12-23", "file": file_name, "class": tables["text"][21, CLASS, 0, 0, 0], "called": {}, "specs": {}}
for spec, numbers in specs.items():
    if ONLY and spec != ONLY:
        continue
    # Known: the ranks of both windows, without what belongs to the other spec.
    ranks = {n: ranks[-1] for part in ("combat", "awakening", "enhanced") for _, ranks in tables["windows"].get((CLASS, part), []) for n in ranks}
    of_succession = lambda n: n == PASSIVE or PASSIVE in ancestors(n)  # noqa: E731
    PLAYER["knows"] = {n for n, last in ranks.items() if spec == SOLE or (spec == "succession") == of_succession(n) or not (
        of_succession(n) or WINDOW.get(last) == "awakening" and last not in FREE or name_of(n).startswith("Absolute:"))}
    # The skill that starts each spec is in no window: "Succession: ..." (PASSIVE) or "Awakening: ...".
    PLAYER["cores"] = {n for n in ranks if name_of(n).startswith("Core: ")}
    PLAYER["knows"] -= PLAYER["cores"]
    PLAYER["fixed"] = ({PASSIVE} | ancestors(PASSIVE) if PASSIVE else set()) | SPEC_SKILLS
    PLAYER["knows"] |= {PASSIVE} | ancestors(PASSIVE) if spec == "succession" else SPEC_SKILLS
    # Has: the highest ranks, without those an "Absolute: ..." of the same name replaces.
    absolute = {name_of(n)[10:] for n in PLAYER["knows"] if name_of(n).startswith("Absolute: ")}
    PLAYER["has"] = {n for n in PLAYER["knows"] & set(RANKS) if re.sub(" [IVX]+$", "", name_of(n)) not in absolute}
    numbers_of.cache_clear()
    states.cache_clear()
    asks_variables.cache_clear()
    buffs_on.cache_clear()
    active = [n for n in numbers if first_piece(n) and n not in CALLED]
    damaging = [n for n in active if tooltip_hits(n)]
    data = {}
    for n in active:
        s = S[n, 1]
        kept = [tables["buffs"][b] for b in s["buffs"] if b]
        data[n] = {
            "name": name_of(n), "cooldown": s["cooldown_ms"] / 1000, "mp": s["mp"], "stamina": s["stamina"], "hp": s["hp"],
            "damage": [[float(x[0]), x[1]] for x in damage_lines(n)],
            "crit": sum(int(m[1]) for x in tooltip(s["script"], LINES) if (m := re.match(r"Critical Hit Rate \+(\d+)%", x))),
            **({"damage_without_hits": bare} if (bare := [float(m[1]) for x in tooltip(s["script"], LINES) if (m := re.search(r"attack damage ([\d.]+)%$", x))]) else {}),
            "tooltip_hits": tooltip_hits(n), "quick_slot_only": n in quick_only,
            "buffs": [{"type": b["effect_type"], "params": [b[f"param_{i}"] for i in range(1, 5)], "ms": b["duration_ms"], "group": b["group"], "level": b["level"]} for b in kept],
            "starts": {},
        }
    # 2. Pieces of every start that can be reached, and where each is cut.
    def cuts_of(n, pieces):
        PLAYER["begins"] = begins.get(n, {})
        own, cuts = numbers_of(n), {}
        for other in damaging:
            if other == n:
                continue
            for key, wanted in (("early", 0), ("after_hits", None)):
                way = next_skill(chart, pieces, other, first_piece(other) if other in quick_only else None, CLASS, 0.0, 0.0, wanted, own, doubts)
                if way:
                    cuts.setdefault(other, {})[key] = [way[1], round(way[2], 2), way[3], way[4]] + ([sorted(set(way[5]))] if way[5] else [])
                    if way[3] not in data[other]["starts"]:
                        data[other]["starts"][way[3]] = None
        return cuts

    def fill_starts():
        while waiting := [(n, first) for n in damaging for first, v in data[n]["starts"].items() if v is None]:
            for n, first in waiting:
                PLAYER["begins"] = begins.get(n, {})
                pieces = route(chart, first)
                data[n]["starts"][first] = {"pieces": [dict(name=p.name, **piece_data(p, numbers_of(n), state)) for p, state in zip(pieces, states(tuple(pieces), numbers_of(n))) if not is_wait(p.name)], "cuts": cuts_of(n, pieces)}

    def counts(n):
        """Hits of each start, and {number of hits: pieces} with keys held or pressed."""
        PLAYER["begins"] = begins.get(n, {})
        found, ways = {k: sum(len(p.get("hits", [])) for p in v["pieces"]) for k, v in data[n]["starts"].items()}, {}
        for k in data[n]["starts"]:
            ways.update({t: p for t, p in reachable(k, numbers_of(n)).items() if t not in ways})
        return found, ways

    for n in damaging:
        data[n]["starts"][first_piece(n)] = None
    fill_starts()
    # A skill that hits all it can only with a key held or pressed goes on over other pieces: the ways out of those.
    held = {}
    for n in damaging:
        found, ways = counts(n)
        path = ways.get(tooltip_hits(n), ways.get(tooltip_most(n), ways[max(ways)] if ways and max(ways) > max(found.values()) else None))
        if tooltip_hits(n) not in found.values() and path:
            path = tuple(chart.by_name[p][0] for p in path)
            path += tuple(p for p in route(chart, path[-1].name)[1:] if p not in path)
            held[n] = path, cuts_of(n, path)
            fill_starts()  # these ways may lead to starts not seen before
        # A skill that loops until a key ends it: the shortest way of its pieces that has a way out.
        if not cuts_of(n, route(chart, first_piece(n))) and not (n in held and held[n][1]):
            waiting = [(name,) for name in data[n]["starts"]]
            for path in waiting:
                pieces = tuple(chart.by_name[p][0] for p in path)
                pieces += tuple(p for p in route(chart, path[-1])[1:] if p not in pieces)
                if len(path) > 1 and (cuts := cuts_of(n, pieces)):
                    held[n] = pieces, cuts
                    fill_starts()
                    break
                if len(waiting) < 200:
                    waiting += [(*path, after) for after in branches(pieces[len(path) - 1]) if after not in path and not re.search("Party|JUMP|WALL|STANCE", after)]
    result["specs"][spec] = data
    by = collections.defaultdict(set)
    for n in active:
        for piece in {p.name: p for first in [first_piece(n), *data[n]["starts"]] for p in route(chart, first)}.values():
            for h in hits(piece):
                if h["flags"] == 1 and h["skill"] in CALLED and not is_wait(piece.name):
                    by[h["skill"]].add(n)
    result["called"][spec] = {}
    for n in numbers:
        if n in CALLED:
            PLAYER["begins"] = {}
            verdict, seen, _ = by_line(n, {})
            result["called"][spec][n] = {"name": name_of(n), "cooldown": S[n, 1]["cooldown_ms"] / 1000, "damage": [[float(x[0]), x[1]] for x in damage_lines(n)],
                                         "called_by": sorted(by[n]), "hits_found": seen, "hits_check": {"sum": "same", "max": "within the tooltip's max", "alone": "each tooltip line alone", "no": "NOT EXPLAINED"}[verdict]}
            print("   called", n, name_of(n), damage_lines(n), "by", [name_of(m) for m in sorted(by[n])], verdict, seen)
    stronger = set()
    tally = collections.Counter()
    if begins:
        print("begins with", {name_of(n): v for n, v in begins.items() if n in active})
    print(f"{spec}: {len(numbers)} skills, {len(active)} with a first piece, {len(damaging)} with damage")
    for n in damaging:
        found, ways = counts(n)
        full = {k: round(sum(time_to(chart.by_name[p["name"]][0], p["end"]) for p in v["pieces"])) for k, v in data[n]["starts"].items()}
        own = numbers_of(n)
        least, most = tooltip_hits(n), tooltip_most(n)
        verdict, seen, by_summon = by_line(n, data[n]["starts"])
        buffed = False
        if verdict == "no":  # once more, with the buffs a hit asks for
            PLAYER["buffed"] = buffed = True
            again = by_line(n, data[n]["starts"])
            PLAYER["buffed"] = False
            buffed = again[0] != "no"
            verdict, seen, by_summon = again if buffed else (verdict, seen, by_summon)
        # Then in any piece that hits under its number, and last as if every condition of an attack were met: a tooltip
        # may list two versions of the skill, of which this character has one.
        elsewhere, versions = False, False
        if verdict == "no":
            others = [*data[n]["starts"], *(x for x in starts.get(n, ()) if x in chart.by_name)]
            others += [p.name for p in on_foot if not re.search("^BT_Move_|MOVIE|Party", p.name, re.I) and any(h["skill"] in own and is_attack(h) for h in hits(p))]
            AGAIN.append(n)
            again = by_line(n, dict.fromkeys(others))
            elsewhere = again[0] != "no"
            if not elsewhere:
                PLAYER["any"] = True
                again = by_line(n, dict.fromkeys(others))
                PLAYER["any"] = False
                versions = again[0] != "no"
            AGAIN.clear()
            if elsewhere or versions or not any(seen.values()):
                verdict, seen, by_summon = again
        if least in found.values():
            how = "same"
        elif least in ways or most in ways:
            how = "same, with a key held or pressed" if least in ways else "same, with every max used"
        elif verdict != "no":
            how = {"sum": "same, line by line", "max": "within the tooltip's max", "alone": "each tooltip line alone"}[verdict]
            how += (", by its summon" if by_summon else "") + (", with a buff on" if buffed else ", over all its pieces" if elsewhere else ", over all its versions" if versions else "")
        else:
            how = "NOT EXPLAINED" if any(seen.values()) else "NO ATTACK FOUND"
        if n in held:
            path, cuts = held[n]
            data[n]["continues"], data[n]["continues_cuts"] = {p.name: piece_data(p, own, state) for p, state in zip(path, states(path, own)) if not is_wait(p.name)}, cuts
        summoned = [{"character": k, "pieces": [piece_data(p, own) for p in other.pieces if landing(p, own)]} for k, other, _ in summons_of(n)]
        if any(x["pieces"] for x in summoned):
            data[n]["summons"] = [x for x in summoned if x["pieces"]]
        if "NO" in how:
            data[n]["hits_found"] = seen
        data[n]["hits_check"] = how
        if borrowed(n) in own:
            data[n]["hits_under"] = borrowed(n)
        # Its stronger versions: how often each of their percentages is met in one piece.
        for m in sorted({m for p in on_foot for h in hits(p) if h["skill"] == n and is_attack(h) and (m := version_of(h))}):
            pieces = [collections.Counter(percent_of(h, n) for h in hits(p) if h["skill"] == n and is_attack(h) and version_of(h) == m) for p in on_foot]
            seen = {percent: sorted({c[percent] for c in pieces} - {0}) for percent in dict.fromkeys(x[0] for x in damage_lines(m))}
            stronger.add(m)
            data[n].setdefault("versions", {})[m] = {"name": name_of(m), "cooldown": S[m, 1]["cooldown_ms"] / 1000, "damage": [[float(x[0]), x[1]] for x in damage_lines(m)], "hits_found": seen}
        tally[how] += 1
        print("  ", n, name_of(n), "| tooltip", least, "| found", {k[3:]: (found[k], full[k]) for k in list(found)[:4]}, "|", how, seen if "NO" in how or "alone" in how else "")
    result["called"][spec] = {m: d for m, d in result["called"][spec].items() if m not in stronger}
    print(f"{spec}: {dict(tally)} of {len(damaging)}")


# Our own names in place of the file's: a skill's starts are a, b, c... and its
# pieces 1, 2, 3...
for data in result["specs"].values():
    letters = {(n, first): chr(97 + i) for n, d in data.items() for i, first in enumerate(d["starts"])}
    for n, d in data.items():
        ids = {}
        name_piece = lambda x: ids.setdefault(x, str(len(ids) + 1))  # noqa: E731
        shown = {}
        letter = lambda all_cuts: {m: {k: [v[0], v[1], letters.get((m, v[2]), "a"), *v[3:]] for k, v in c.items()} for m, c in all_cuts.items()}  # noqa: E731
        for first, start in d["starts"].items():
            for p in start["pieces"]:
                p["id"] = name_piece(p.pop("name"))
            shown[letters[n, first]] = {"pieces": start["pieces"], "cuts": letter(start["cuts"])}
        d["starts"] = shown
        if "continues" in d:
            d["continues_cuts"] = letter(d["continues_cuts"])
            d["continues"] = [dict(id=name_piece(k), **v) for k, v in d["continues"].items()]
        for p in [p for v in shown.values() for p in v["pieces"]] + d.get("continues", []):
            if "branches" in p:
                p["branches"] = sorted(ids[b] for b in p["branches"] if b in ids)
                if not p["branches"]:
                    del p["branches"]
with target.open("w", encoding="utf-8", newline="\n") as out:
    top = {k: v for k, v in result.items() if k != "specs" and (k != "called" or any(v.values()))}
    out.write(json.dumps(top)[:-1] + ', "specs": {')
    for i, (spec, data) in enumerate(result["specs"].items()):
        out.write(("," if i else "") + f'\n"{spec}": {{\n' + ",\n".join(f'"{n}": ' + json.dumps(d, separators=(",", ":")) for n, d in data.items()) + "\n}")
    out.write("}}\n")
