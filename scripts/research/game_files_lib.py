"""Turns the cached action files (game_files_read.py) into readable pieces.
Imported by the other game_files_*.py scripts; it does nothing on its own.

What each field is and how it was found: docs/research/game-files/timing.md
and cancels.md. Client 3554.
"""

import collections
import functools
import pickle
import re
import struct
from pathlib import Path

OPERATORS = ("==", "!=", ">", "<", ">=", "<=")
NO_END = 999.0


def u32(b, at=0):
    return struct.unpack_from("<I", b, at)[0]


def f32(b, at=0):
    return struct.unpack_from("<f", b, at)[0]


class Chart:
    """One class action file with the shared tables it points into."""

    def __init__(self, cache, name):
        cache = Path(cache)
        self.data = pickle.loads((cache / f"{name}.pickle").read_bytes())
        self.shared = self.data.get("own") or pickle.loads((cache / "shared.pickle").read_bytes())
        self.pieces = []
        self.by_hash = collections.defaultdict(list)
        self.by_name = collections.defaultdict(list)
        for (path, actions), tables in zip(self.data["packages"], self.data["tables"]):
            for action in actions:
                piece = Piece(self, path, action, tables)
                self.pieces.append(piece)
                self.by_hash[action["action_hash"]].append(piece)
                self.by_name[piece.name].append(piece)
        # A name such as BT_WAIT is in several packages (on foot, on a horse,
        # with a rifle): the first one here is the one on foot with the class weapon.
        for same in self.by_name.values():
            same.sort(key=lambda piece: "_weaponmain_" not in piece.package)


def switched_off(transition, groups):
    """A way out lists group numbers in its last field; a target whose own group
    (byte 12 of the transition's last field) is in that list is not offered."""
    last = transition[-1]
    return isinstance(last, bytes) and len(last) > 12 and last[12] != 0 and last[12] in groups


class Piece:
    def __init__(self, chart, package, action, tables):
        self.chart, self.package, self.action, self.branches = chart, package, action, tables[2]
        e = self.element = action.get("element") or chart.shared["groups"][action["element_group_key"]][action["element_index"]]
        p = self.params = e["params"]
        self.name = e["name"]
        self.animation = e["animation"]
        self.hash = action["action_hash"]
        self.skill = struct.unpack_from("<H", p, 0x5C)[0]
        self.stamina = struct.unpack_from("<i", p, 0x62)[0]
        self.start, self.end = struct.unpack_from("<hh", p, 0x7C)
        self.speed = struct.unpack_from("<H", p, 0x9C)[0] / 100
        self.speed_kind = p[0xB4]
        self.length = action["frame_count"]  # at 30 per second, speed applied

    @functools.cache
    def functions(self):
        """(name, frame text, condition set, transition records, event indexes) in order."""
        return list(self._functions())

    def _functions(self):
        shared = self.chart.shared
        records = {}
        for r in self.element["records"]:
            records.setdefault(r[0], []).append(r)
        for row in self.action["unknown_sixth_rows"]:
            if row[0] < 0:
                continue
            conditions, rows, name = self.branches[row[0]]
            own = records.get(name)
            r = own.pop(0) if own else (name, "", ([], []), b"")
            targets = [(i, shared["conditions"][i]) for i in conditions]
            yield name, r[1], r[2], [t for t in targets if not switched_off(t[1], r[3])], [u32(x) for x in rows]

    def own_transitions(self):
        return [(i, self.chart.shared["conditions"][i]) for i in self.action["transition_indexes"]]

    @functools.cache
    def events(self):
        """(position, frame, type, condition sets, fields, function name or None)."""
        return list(self._events())

    def _events(self):
        events = self.chart.shared["events"]
        position = 0
        lists = [(None, self.action["unknown_second_values"])] + [(f[0], f[4]) for f in self.functions()]
        for function, indexes in lists:
            for i in indexes:
                kind, _, base, sets, fields = events[i]
                yield position, f32(base), kind, sets, fields, function
                position += 1


def window(condition_set):
    """(first frame, last frame, the other conditions) of one condition set."""
    short, wide = condition_set
    start, end, rest = 0.0, NO_END, []
    for c in wide:
        if c[0] == 0:
            start, end = max(start, f32(c, 4)), min(end, f32(c, 8))
        else:
            rest.append(c)
    return start, end, (short, rest)


def unpack(c):
    return (c[0], *struct.unpack_from("<3I", c, 4))


def hit(fields):
    """Decodes the skill block of an attack event (types 1 and 3)."""
    first = next(f for f in fields if isinstance(f, bytes) and len(f) > 100)
    last = [f for f in fields if isinstance(f, bytes) and len(f) == 42][-1]
    return first, last


def gated(sets):
    return any(short or wide for short, wide in sets)


def hit_stop(fields):
    """Milliseconds the attacker, then the target, stands still at a hit."""
    block = next((f for f in fields if isinstance(f, bytes) and len(f) == 220), None)
    return struct.unpack_from("<HH", block, 192) if block else (0, 0)


@functools.cache
def lost_changes(piece, speed):
    """Frames of the lasting speed changes reached while the pause of a hit runs."""
    pauses = [(h["frame"], h["stop"][0] / 1000) for h in hits(piece) if h["stop"][0] and ready(h["sets"]) and h["frame"] >= piece.start]
    lost = set()
    for _, at, kind, sets, fields, _ in piece.events():
        if kind == 0x19 and not gated(sets) and at > piece.start and not f32(fields[1]):
            after = [((time_to(piece, at, speed) - time_to(piece, a, speed)) / 60, long) for a, long in pauses if a < at]
            if any(gap < long for gap, long in after):
                lost.add(at)
    return lost


@functools.cache
def time_to(piece, frame, speed=0.0, stops=False, lands=False):
    """Time in 60ths of a second from a piece's start to a file frame.

    `speed` is the attack speed bonus (0.32 = +32%). A speed change (event
    0x19: speed, seconds) replaces the piece's speed; 0 seconds means until the
    next one; its length shrinks with attack speed. Slow motion (event 0x2B:
    seconds, rate) multiplies it, in real time. A change placed before the
    start still counts. With `stops`, hits of type 1 that need no condition
    stop the attacker for the time stored in them. Changes that need a
    condition are left out. With `lands`, the attacks connect, and a lasting
    speed change reached while the pause of a hit runs is lost: `computed`, confirmed
    by footage of Blade Spin, not stated in the files (docs/research/game-files/check-ninja.md).
    """
    lost = lost_changes(piece, speed) if lands else ()
    bonus = 1 + speed if piece.speed_kind < 3 else 1.0
    changes = []
    for _, at, kind, sets, fields, _ in piece.events():
        if gated(sets) or (kind == 0x19 and at in lost):
            continue
        if kind == 0x19:
            changes.append((at, 0, f32(fields[0]), f32(fields[1])))
        elif kind == 0x2B:
            changes.append((at, 1, f32(fields[0], 4), f32(fields[0])))
        elif kind == 1 and stops and at >= piece.start:
            changes.append((at, 2, hit_stop(fields)[0] / 1000, 0))
    changes.sort(key=lambda c: (max(c[0], piece.start), c[0], c[1]))
    time, at = 0.0, float(piece.start)
    pace, pace_until, slow, slow_until, stopped = piece.speed, None, 1.0, None, {}
    i = 0
    while True:
        while i < len(changes) and changes[i][0] <= at + 1e-9:
            where, what, value, seconds = changes[i]
            if what == 0:
                pace, pace_until = value, time + seconds / bonus if seconds else None
            elif what == 1:
                slow, slow_until = value, time + seconds
            elif where < frame:  # several hits on one frame stop only once
                more = max(0, value - stopped.get(where, 0))
                stopped[where] = stopped.get(where, 0) + more
                time += more
            i += 1
        if at >= frame - 1e-9:
            return time * 60
        rate = pace * slow * bonus * 30
        goal = min(frame, changes[i][0] if i < len(changes) else frame)
        step = (goal - at) / rate if rate > 0 else 1e9
        ends = [u for u in (pace_until, slow_until) if u is not None and u < time + step - 1e-12]
        if ends:
            until = min(ends)
            at += (until - time) * rate
            time = until
        else:
            time += step
            at = goal
        if pace_until is not None and pace_until <= time + 1e-12:
            pace, pace_until = piece.speed, None
        if slow_until is not None and slow_until <= time + 1e-12:
            slow, slow_until = 1.0, None


# Names of the condition codes. They come from the text the game keeps next to
# most condition sets; those marked * have no text of their own and take the
# reading of Frame Atlas (S28).
WORDS = {
    1: "end", 2: "upper end", 8: "hit connected", 10: "blocked", 22: "A", 23: "D", 24: "Q", 25: "W", 26: "E",
    27: "R", 28: "autorun", 29: "S", 30: "F", 31: "Z", 32: "X", 33: "C", 34: "V", 36: "Tab", 37: "Shift", 39: "Space", 40: "LMB", 41: "RMB",
    45: "A twice", 46: "D twice", 48: "W twice", 52: "S twice", 69: "Q pressed", 71: "E pressed",
    83: "Space pressed", 84: "LMB pressed", 85: "RMB pressed",
    89: "not A", 90: "not D", 91: "not Q", 92: "not W", 93: "not E", 96: "not S", 97: "not F", 98: "not Z", 99: "not X", 100: "not C", 104: "not Shift",
    106: "not Space", 107: "not LMB", 108: "not RMB", 112: "low wall", 114: "mid wall", 116: "air", 117: "ground",
    174: "casting end", 239: "self", 263: "rage mode", 328: "pad", 329: "not pad",
}
KINDS = {
    0: "frame", 1: "loop", 3: "loop count", 5: "variable", 8: "HP rate", 9: "MP rate", 11: "MP", 12: "stamina",
    13: "wears slot", 14: "not wears slot", 17: "learned", 18: "usable", 19: "not learned", 20: "not usable", 24: "quick slot number",
    25: "uses skill", 27: "quick slot", 30: "buff", 31: "not buff", 35: "class", 37: "navi", 38: "not navi",
    44: "targets", 45: "rage points", 52: "mount MP", 55: "mount skill", 75: "weapon", 78: "sub resource", 87: "guard gauge", 111: "height",
    115: "locked", 116: "not locked", 127: "content open", 128: "item skill", 130: "rage skill usable",
    156: "group", 164: "mount group", 174: "black spirit ready", 183: "wears item",
}


def describe(condition_set):
    """One condition set as text."""
    short, wide = condition_set
    out = [WORDS.get(w, f"word{w}?") for w in short]
    for c in wide:
        kind, a, b, d = unpack(c)
        name = KINDS.get(kind, f"kind{kind}?")
        if kind == 0:
            out.append(f"frame {f32(c, 4):g}-{f32(c, 8):g}")
        else:
            out.append(f"{name}({a},{b},{d})")
    return " + ".join(out)


def transitions(piece):
    """(first frame, last frame, target name, other conditions, function or None).

    One row per condition set; the function's own window is already applied.
    """
    for _, t in piece.own_transitions():
        for s in t[2] or [([], [])]:
            a, b, rest = window(s)
            yield a, b, t[0], rest, None
    for name, _, gate, records, _ in piece.functions():
        a, b, (short, wide) = window(gate)
        for _, t in records:
            for s in t[2] or [([], [])]:
                c, d, rest = window(s)
                yield max(a, c), min(b, d), t[0], (short + rest[0], wide + rest[1]), name


def terms(rest, kind):
    """First values of the 16-byte conditions of one kind."""
    return [unpack(c)[1:] for c in rest[1] if c[0] == kind]


def used_skill(rest):
    return [t[0] for t in terms(rest, 25)]


def own_next(piece):
    """The piece that follows when nothing is pressed: the first own transition on "end"."""
    for _, t in piece.own_transitions():
        if any(s[0] == [1] and not [c for c in s[1] if c[0] != 18] for s in t[2]):
            return t[0]
    return None


def is_wait(name):
    return "WAIT" in name or name in ("RUN", "BT_RUN")


def route(chart, name, limit=12):
    """The pieces of a skill in playing order, from its first one until waiting."""
    out = []
    while name and name in chart.by_name and len(out) < limit:
        piece = chart.by_name[name][0]
        if any(p is piece for p in out):
            break
        out.append(piece)
        if is_wait(name):  # the waiting pose: any skill can start from it
            break
        name = leaves_on_hit(piece) or own_next(piece)
    return out


def leaves_on_hit(piece):
    """The piece that follows as soon as an attack connects, or None."""
    for _, t in piece.own_transitions():
        if any(s[0] == [8] and not s[1] for s in t[2]):
            return t[0]
    return None


@functools.cache
def last_frame(piece):
    """The frame a piece ends at when nothing cuts it, also when the file says -1."""
    if leaves_on_hit(piece):
        first = [h["frame"] for h in hits(piece) if h["flags"] & 512]
        if first:
            return min(first)
    if piece.end > piece.start:
        return piece.end
    low, high = piece.start, piece.start + 2000.0
    for _ in range(40):  # the stored length is the time; find the frame that gives it
        middle = (low + high) / 2
        low, high = (middle, high) if time_to(piece, middle) < piece.length * 2 else (low, middle)
    return high


def hits(piece):
    """Attack events: dicts with frame, type, skill, line, flags, stop, slots (buffs used against
    monsters), pvp (against players), condition. A buff on the player himself is an event with flag 1."""
    out = []
    for position, at, kind, sets, fields, function in piece.events():
        if kind not in (1, 3):
            continue
        first, last = hit(fields)
        out.append({
            "frame": at, "type": kind, "skill": struct.unpack_from("<H", last, 6)[0], "line": last[32],
            "flags": u32(first), "stop": hit_stop(fields), "slots": [b for b in last[10:20] if b != 0xFF],
            "pvp": [b for b in last[21:31] if b != 0xFF], "sets": sets, "function": function,
        })
    return out


def start_pieces(chart):
    """{skill: Counter of the pieces that transitions using it lead to}, all in one pass."""
    out, seen = collections.defaultdict(collections.Counter), {}
    for piece in chart.pieces:
        key = [piece.own_transitions()] + [f[3] for f in piece.functions()]
        for records in key:
            for index, t in records:
                if index not in seen:
                    seen[index] = {u32(c, 4) for s in t[2] for c in s[1] if c[0] == 25}
                for skill in seen[index]:
                    out[skill][t[0]] += 1
    return out


def follow_ups(chart, pieces, skill=None, class_no=None, quick_slot=False):
    """Every way from a route into another skill, or into a quick slot skill.

    Yields (index of the piece, first frame, last frame, target piece,
    conditions, function). Rows for another class are left out.
    """
    for index, piece in enumerate(pieces):
        for a, b, target, rest, function in transitions(piece):
            if class_no and any(op == 0 and value != class_no for op, value, _ in terms(rest, 35)):
                continue
            if quick_slot and not any(t[0] == 0 for t in terms(rest, 24)):
                continue
            if skill is not None and skill not in used_skill(rest):
                continue
            yield index, max(a, piece.start), b, target, rest, function


def time_at(pieces, index, frame, speed=0.0, per_piece=0.0, lands=False):
    """Time in 60ths from the start of a route to a frame of one of its pieces."""
    done = sum(time_to(p, last_frame(p), speed, lands=lands) + per_piece for p in pieces[:index])
    return done + time_to(pieces[index], frame, speed, lands=lands) + per_piece


def next_skill(chart, pieces, skill, first_piece=None, class_no=None, speed=0.0, per_piece=0.0, wanted=None, own=None):
    """The earliest way from a route into a skill.

    `wanted` attacks land first (None = all). A skill used from a quick slot
    has no transition of its own: give its first piece in `first_piece`.
    Returns (time in 60ths, piece index, frame, target piece, attacks landed) or None.
    """
    total = landed_before(pieces, len(pieces), 0, own)
    wanted = total if wanted is None else min(wanted, total)
    best = None
    for index, a, b, target, rest, _ in follow_ups(chart, pieces, None if first_piece else skill, class_no, bool(first_piece)):
        end = last_frame(pieces[index])
        frame = end if 1 in rest[0] else a
        need = [h["frame"] for h in landing(pieces[index], own)]
        missing = wanted - landed_before(pieces, index, 0, own)
        if missing > len(need):
            continue
        if missing > 0:
            frame = max(frame, need[missing - 1] + 0.01)
        if frame > min(b, end) + 1e-6:
            continue
        time = time_at(pieces, index, frame, speed, per_piece)
        if best is None or time < best[0] - 1e-9:
            best = (time, index, frame, first_piece or target, landed_before(pieces, index, frame, own))
    return best


def ready(sets):
    """True when an event needs nothing, or only that its skill is off cooldown."""
    return not gated(sets) or any(not s[0] and s[1] and all(c[0] == 18 for c in s[1]) for s in sets)


LEARNED = set()  # passives at their highest rank: a script may fill it


def open_for(sets, own):
    """Is an event played for a character who uses skill `own`, off cooldown, with every passive learned?

    True when one condition set holds. A condition of another kind makes the
    set count as not met.
    """
    def met(kind, op, value):
        return {17: True, 18: value == own or value in LEARNED, 19: False, 20: value != own}.get(kind, False)

    return not gated(sets) or any(not s[0] and s[1] and all(met(c[0], *_first(c)) for c in s[1]) for s in sets)


def _first(condition):
    kind = condition[0]
    a, b, _ = unpack(condition)[1:]
    return (b, a) if kind in (17, 18, 19, 20) else (a, b)


def landing(piece, own=None):
    """The attacks of a piece that land while the skill is off cooldown, in order.

    With `own` only the attacks of that skill number are counted; without it
    every attack is. Flag 512 = hits enemies, 16 = one enemy only; line 255 =
    a buff, no damage.
    """
    return [h for h in hits(piece) if (h["flags"] & 512 or h["flags"] == 16) and h["line"] != 255 and h["frame"] >= piece.start
            and (ready(h["sets"]) if own is None else h["skill"] == own and open_for(h["sets"], own))]


def landed_before(pieces, index, frame, own=None):
    count = sum(1 for p in pieces[:index] for h in landing(p, own) if h["frame"] <= last_frame(p))
    return count + (sum(1 for h in landing(pieces[index], own) if h["frame"] < frame) if index < len(pieces) else 0)


def plain(text):
    """Game text without its colour codes and icons."""
    return re.sub(r"\s+", " ", re.sub(r"<[^>]*>", "", text or "")).strip()


def script_calls(script):
    """A skill's script as lines of (function, arguments)."""
    return [[(n, [a.strip() for a in args.split(",") if a.strip()]) for n, args in re.findall(r"(\w+)\(([^)]*)\)", line)]
            for line in (script or "").split("\n") if line.strip()]


def tooltip(script, lines):
    """The tooltip lines of a script, in the game's own words. Unknown functions stay as code."""
    out = []
    for calls in script_calls(script):
        words = []
        for name, args in calls:
            text = lines.get(name)
            if text is None:
                words.append(f"[{name}({','.join(args)})]")
                continue
            for i, a in enumerate(args):
                text = text.replace("{p%d}" % i, a)
            words.append(text)
        out += [plain(x) for x in " ".join(words).split("\n") if plain(x)]
    return out
