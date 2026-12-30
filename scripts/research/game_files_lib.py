"""Turns the cached action files (game_files_read.py) into readable pieces.
Imported by the other game_files_*.py scripts; it does nothing on its own.

What each field is and how it was found: docs/research/game-files/timing.md
and cancels.md. Client 3554.
"""

import collections
import copy
import functools
import operator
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


# The action file of each class number, found by game_files_which_class.py.
CLASS_FILES = {
    0: "fighteraction_noweapon", 1: "valenciafighteraction_noweapon", 2: "ppmaction_noweapon", 3: "pjkdaction_noweapon",
    4: "elfaction_noweapon", 5: "giantwomenaction_noweapon", 6: "pnywaction_noweapon", 7: "pqwaction_noweapon",
    8: "sorceressaction_noweapon", 9: "blackfighterwomenaction_noweapon", 10: "pfwaction_noweapon", 11: "chineseaction_noweapon",
    12: "giantaction_noweapon", 15: "pkowaction_noweapon", 16: "tameraction_noweapon", 17: "shytribeaction_noweaponmain_w",
    19: "combattantaction_noweapon", 20: "blademasteraction_noweapon", 21: "bladewomenaction_noweapon", 23: "combattantwomanaction_noweapon",
    24: "valkyrieaction_noweapon", 25: "ninjawomenaction_noweaponmain_w", 26: "ninjawomenaction_noweaponmain_m", 27: "darkelfaction_noweapon",
    28: "whitemageaction_noweaponmain_m", 29: "elfmanaction_noweapon", 30: "pmyfaction_noweapon", 31: "whitemageaction_noweaponmain_w",
    32: "pdklaction_noweapon", 33: "prsaaction_noweapon", 34: "pwgeaction_noweapon", 35: "pgmsaction_noweapon",
}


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
        # with a rifle): the first one here is the one on foot with the class
        # weapon, which is the largest package of every class file.
        self.main = max(self.data["packages"], key=lambda package: len(package[1]))[0]
        for same in self.by_name.values():
            same.sort(key=lambda piece: piece.package != self.main)
        self.by_name, self.to_skill = dict(self.by_name), {}

    def turn(self, buffs):
        """Read the file as if these buffs were always up: a piece that turns into another one at once while one of
        them is, and for no other reason, is that other piece, under its own name and skill."""
        for name, same in self.by_name.items():
            for n, piece in enumerate(same):
                onto = next((t[0] for _, t in piece.own_transitions() for s in t[2] if window(s)[0] == 0 and not s[0] and [
                    unpack(c)[:2] for c in window(s)[2][1]] in [[(30, buff)] for buff in buffs]), None)
                if onto in self.by_name and self.by_name[onto][0].package == piece.package:
                    turned = copy.copy(self.by_name[onto][0])
                    turned.name, turned.skill = name, piece.skill
                    self.pieces[self.pieces.index(piece)] = same[n] = turned

    def transition(self, i):
        """A way out by its number. A target called SKILL_n is no piece: n is the skill used, and the target is the
        piece its record starts with (TABLES has it), or, where the file lacks that piece, the record of the skill
        that the way itself uses."""
        t = self.shared["conditions"][i]
        if not str(t[0]).startswith("SKILL_") or t[0] in self.by_name or not TABLES:
            return t
        if i not in self.to_skill:
            number = t[0].removeprefix("SKILL_")
            action = TABLES["skills"].get((int(number), 1), {}).get("action") if number.isdigit() else None
            used = {TABLES["skills"].get((u32(c, 4), 1), {}).get("action") for s in t[2] for c in s[1] if c[0] == 25}
            action = action if action in self.by_name or len(used) != 1 else used.pop()
            self.to_skill[i] = (action, *t[1:]) if action in self.by_name else t
        return self.to_skill[i]


def switched_off(transition, groups):
    """A way out lists group numbers in its last field; a target whose own group
    (byte 12 of the transition's last field) is in that list is not offered."""
    last = transition[-1]
    return isinstance(last, bytes) and len(last) > 12 and last[12] != 0 and last[12] in groups


class Piece:
    left = None  # the frame a copy of the piece is left at, when a key ends it early: `last_frame`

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
        records = {}
        for r in self.element["records"]:
            records.setdefault(r[0], []).append(r)
        for row in self.action["unknown_sixth_rows"]:
            if row[0] < 0:
                continue
            conditions, rows, name = self.branches[row[0]]
            own = records.get(name)
            r = own.pop(0) if own else (name, "", ([], []), b"")
            targets = [(i, self.chart.transition(i)) for i in conditions]
            yield name, r[1], r[2], [t for t in targets if not switched_off(t[1], r[3])], [u32(x) for x in rows]

    def own_transitions(self):
        return [(i, self.chart.transition(i)) for i in self.action["transition_indexes"]]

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
    0x19: speed, seconds) replaces the piece's speed; 0 seconds means from
    there on, also after a later change that lasts some seconds; its length shrinks with attack speed. Slow motion (event 0x2B:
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
    base = pace = piece.speed
    pace_until, slow, slow_until, stopped = None, 1.0, None, {}
    i = 0
    while True:
        while i < len(changes) and changes[i][0] <= at + 1e-9:
            where, what, value, seconds = changes[i]
            if what == 0:
                pace, pace_until = value, time + seconds / bonus if seconds else None
                base = base if seconds else value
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
            pace, pace_until = base, None
        if slow_until is not None and slow_until <= time + 1e-12:
            slow, slow_until = 1.0, None


# Names of the condition codes. They come from the text the game keeps next to
# most condition sets; those marked * have no text of their own and take the
# reading of Frame Atlas (S28).
WORDS = {
    1: "end", 2: "upper end", 8: "hit connected", 10: "blocked", 22: "A", 23: "D", 24: "Q", 25: "W", 26: "E",
    27: "R", 28: "autorun", 29: "S", 30: "F", 31: "Z", 32: "X", 33: "C", 34: "V", 36: "Tab", 37: "Shift", 39: "Space", 40: "LMB", 41: "RMB",
    7: "action failed", 11: "enemy caught", 13: "nobody caught", 16: "nobody held", 241: "enemy to go to", 45: "A twice", 46: "D twice", 48: "W twice", 52: "S twice", 69: "Q pressed", 71: "E pressed",
    83: "Space pressed", 84: "LMB pressed", 85: "RMB pressed",
    89: "not A", 90: "not D", 91: "not Q", 92: "not W", 93: "not E", 96: "not S", 97: "not F", 98: "not Z", 99: "not X", 100: "not C", 104: "not Shift",
    106: "not Space", 107: "not LMB", 108: "not RMB", 112: "low wall", 114: "mid wall", 116: "air", 117: "ground",
    174: "casting end", 239: "self", 263: "rage mode", 328: "pad", 329: "not pad",
}
KINDS = {
    0: "frame", 1: "loop", 3: "loop count", 5: "variable", 8: "HP rate", 9: "MP rate", 11: "MP", 12: "stamina",
    13: "wears slot", 14: "not wears slot", 17: "learned", 18: "usable", 19: "not learned", 20: "not usable", 21: "weight level", 24: "quick slot number",
    25: "uses skill", 27: "quick slot", 30: "buff", 31: "not buff", 35: "class", 37: "navi", 38: "not navi",
    44: "targets", 45: "rage points", 52: "mount MP", 55: "mount skill", 75: "weapon", 78: "sub resource", 87: "guard gauge", 111: "height",
    48: "mount cannon balls", 57: "mount type", 69: "endurance", 88: "summons out", 89: "common gauge", 97: "quest", 99: "mount action",
    103: "mount number", 104: "not mount number", 144: "ship cannon", 151: "cannon aim", 158: "instrument", 186: "life tool endurance",
    115: "locked", 116: "not locked", 127: "content open", 128: "item skill", 130: "rage skill usable",
    156: "group", 164: "mount group", 174: "black spirit ready", 183: "wears item",
}


VARIABLES = {}  # {hash: name}, from tables.pickle: a script may fill it


def describe(condition_set):
    """One condition set as text."""
    short, wide = condition_set
    out = [WORDS.get(w, f"word{w}?") for w in short]
    for c in wide:
        kind, a, b, d = unpack(c)
        name = KINDS.get(kind, f"kind{kind}?")
        if kind == 0:
            out.append(f"frame {f32(c, 4):g}-{f32(c, 8):g}")
        elif kind == 5:
            out.append(f"{VARIABLES.get(a, a)} {OPERATORS[b] if b < len(OPERATORS) else b} {d}")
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


BASIC = {}  # {piece name: skill numbers} of basic attacks, whose ways in name no skill: a script fills it first
TAKES = {}  # {piece name: the piece a tap of the key leaves it for, before its end}: a script fills it first, by hand
ADDS = {}  # {piece name: the passive that makes a skill go on into it by itself}: its attacks are the passive's, not the skill's. A script fills it, with TAKES
PRESSED = {}  # {piece name: skill} of a skill that is a key pressed during another one, which its ways in name instead: the same


NEVER_UP = set()  # buffs that the data is read without (steps.json): Marni Rounds of Deadeye
ALWAYS_UP = set()  # buffs that the data is read with (steps.json): Red Blade of Maehwa Succession
asks_never = lambda rest: any(c[0] == 30 and unpack(c)[1] in NEVER_UP or c[0] == 31 and unpack(c)[1] in ALWAYS_UP for c in rest[1])  # noqa: E731
FULL = {"most": 0}  # how much of a counter the data is read with (steps.json): the ions of Drakania Succession


def is_always(condition):
    """Is it met because the data is read with a buff up, or with a full counter? ("At least so much of the counter.")"""
    kind, first, value, _ = unpack(condition)
    return kind == 30 and first in ALWAYS_UP or kind == 78 and first == 4 and value <= FULL["most"]


asks_always = lambda rest: any(is_always(c) for c in rest[1])  # noqa: E731


@functools.cache
def ways_out(piece):
    """({skill used: rows of transitions()}, all rows), kept: the same pieces are asked for many skills."""
    rows, by_skill = [row for row in transitions(piece) if not asks_never(row[3])], collections.defaultdict(list)
    for row in rows:
        for skill in {PRESSED[row[2]]} if row[2] in PRESSED else set(used_skill(row[3])) or BASIC.get(row[2], ()):
            by_skill[skill].append(row)
    if ALWAYS_UP or FULL["most"]:  # a way that asks for such a buff, or for the counter, wins over the plain ways into the same skill that open no sooner
        for skill, ways in by_skill.items():
            first = min((row[0] for row in ways if asks_always(row[3])), default=None)
            if first is not None:
                by_skill[skill] = [row for row in ways if asks_always(row[3]) or row[0] < first]
    return dict(by_skill), rows


def terms(rest, kind):
    """First values of the 16-byte conditions of one kind."""
    return [unpack(c)[1:] for c in rest[1] if c[0] == kind]


def used_skill(rest):
    return [t[0] for t in terms(rest, 25)]


def own_next(piece):
    """The piece that follows when nothing is pressed: the first own transition on "end"."""
    for _, t in piece.own_transitions():
        if any(s[0] == [1] and not [c for c in s[1] if c[0] != 18 and not is_always(c)] for s in t[2]):
            return t[0]
    return None


def on_landing(piece):
    """The piece that follows once the character is back on the ground, or None. The way may ask for a rank of the skill (Absolute: Ground Thrust)."""
    for _, t in piece.own_transitions():
        for short, wide in t[2]:
            asked = [c for c in wide if c[0] == 17]
            if asked and all(_met(c, None) for c in asked):
                wide = [c for c in wide if c[0] != 17]
            if set(short) <= {1, 117} and (117 in short and not wide or wide and all(unpack(c)[:2] == (111, 5) for c in wide)):  # height at most
                return t[0]
    return None


def goes_on(piece):
    """The piece that follows when nothing is pressed, taking a leap to end on level ground.

    A leap ends in a piece that repeats until the ground is near. How long that
    is depends on the ground: it is taken as no time, or one round if the
    leap itself has no way to land."""
    after = own_next(piece)
    if after in piece.chart.by_name and not is_wait(after):
        loop = piece.chart.by_name[after][0]
        if own_next(loop) == after and (landed := on_landing(piece) or (loop is piece and on_landing(loop))):
            return landed
    return after


def is_wait(name):
    return "WAIT" in name or name in ("RUN", "BT_RUN")


def route(chart, name, limit=12):
    """The pieces of a skill in playing order, from its first one until waiting."""
    out = []
    while name and name in chart.by_name and len(out) < limit:
        piece = chart.by_name[name][0]
        if any(p is piece for p in out):
            break
        if name in TAKES:
            left = copy.copy(piece)
            left.left = min(a for a, _, target, _, _ in transitions(piece) if target == TAKES[name])
            out.append(left)
            name = TAKES[name]
            continue
        out.append(piece)
        if is_wait(name):  # the waiting pose: any skill can start from it
            break
        name = follows(piece)
    return out


def follows(piece):
    """The piece that follows when nothing is pressed. One enemy is in reach, and a grab catches nobody.

    A skill that goes from enemy to enemy (Wolf's Hunger) does all its attacks on that one (the owner, from the game, 2026-12-28)."""
    if after := goes_to_enemy(piece):
        return after
    return leaves_on_hit(piece) or (missed[0] if (missed := misses(piece)) else uses_at_end(piece) or goes_on(piece))


def uses_at_end(piece):
    """The piece that a first piece goes on to by using a skill the character has, or None. That of Soul Raid (Lahn) has no other
    way at its end. That of Hellfire (Wizard) waits otherwise, but uses the skill with the awakening weapon on (13)."""
    after = goes_on(piece)
    if after and not is_wait(after):
        return None
    asked = ({13, 25},) if after else ({25}, {13, 25})
    return next((t[0] for _, t in piece.own_transitions() if t[0] in piece.chart.by_name and any(
        s[0] == [1] and {c[0] for c in s[1]} in asked and all(c[0] == 13 or unpack(c)[1] in PLAYER["has"] for c in s[1]) for s in t[2])), None)


def goes_to_enemy(piece):
    """The piece that follows when there is an enemy to go to, or None."""
    return next((t[0] for _, t in piece.own_transitions() if t[0] in piece.chart.by_name and any(241 in s[0] and set(s[0]) <= {1, 241} for s in t[2])), None)


def leaves_on_hit(piece):
    """The piece that follows as soon as an attack connects, or None."""
    for _, t in piece.own_transitions():
        if any(s[0] == [8] and not s[1] for s in t[2]):
            return t[0]
    return None


@functools.cache
def misses(piece):
    """(the piece that follows a grab that caught nobody, the frame it is left at or None for its end), or None.

    A grab asks its catch for "enemy caught", and has a way of its own for "nobody caught". A monster is never caught (the owner,
    from the game, 2026-12-28), so the damage on a caught enemy never counts. A piece that only has
    the second way holds an enemy caught before."""
    if not any(11 in s[0] for _, t in piece.own_transitions() for s in t[2]):
        return None
    for _, t in piece.own_transitions():
        for s in t[2]:
            first, _, (short, wide) = window(s)
            if t[0] in piece.chart.by_name and set(short) & {13, 16} and set(short) <= {1, 13, 16, 117} and all(unpack(c)[:2] == (111, 5) for c in wide):
                return t[0], None if 1 in short else max(first, piece.start)
    return None


@functools.cache
def last_frame(piece):
    """The frame a piece ends at when nothing cuts it, also when the file says -1."""
    if piece.left is not None:
        return piece.left
    if leaves_on_hit(piece):
        first = [h["frame"] for h in hits(piece) if h["flags"] & 512]
        if first:
            return min(first)
    elif (missed := misses(piece)) and missed[1] is not None:
        return missed[1]
    if piece.end > piece.start:
        return piece.end
    low, high = piece.start, piece.start + 2000.0
    for _ in range(40):  # the stored length is the time; find the frame that gives it
        middle = (low + high) / 2
        low, high = (middle, high) if time_to(piece, middle) < piece.length * 2 else (low, middle)
    return high


ORDERED = {}  # {piece: attacks} its order sets off: those of what another skill has called. A script fills it before it asks for hits


def orders(piece):
    """The frames at which a piece sends what is called to the target."""
    return [at for _, at, kind, _, fields, _ in piece.events() if kind == 0x14 and fields and fields[0] == "HandleTakeTarget"]


@functools.cache
def hits(piece):
    """Attack events, kept and so never to be changed: dicts with frame, type, skill, line, flags, stop, slots (buffs used against
    monsters), pvp (against players), condition. A buff on the player himself is an event with flag 1.

    `extra`: bit 16 at the end of the block with the size and place of an attack. Of the skills that have such
    attacks many equal their tooltip only without them, and none only with them: Lightning Arrows fires 7, 5 of
    them extra, for 2 hits. `aimed`: one of many that each seek an enemy, such as Descending Current's 17
    ("prioritizes and targets max 17 targets"). What the two mean is read from the tooltips, not from a name."""
    out = []
    for position, at, kind, sets, fields, function in piece.events():
        if kind not in (1, 3):
            continue
        first, last = hit(fields)
        size = [f for f in fields if isinstance(f, bytes) and len(f) not in (220, 42)]
        way = next((f for f in fields if isinstance(f, bytes) and len(f) == 220), bytes(220))
        out.append({
            "extra": bool(size and size[-1] and size[-1][-1] & 16), "aimed": way[209] == 4,
            "frame": at, "type": kind, "skill": struct.unpack_from("<H", last, 6)[0], "line": last[32],
            "flags": u32(first), "stop": hit_stop(fields), "slots": [b for b in last[10:20] if b != 0xFF],
            "pvp": [b for b in last[21:31] if b != 0xFF], "sets": sets, "asks": sets, "function": function,
        })
    if piece.name in ORDERED:
        out += [{**h, "frame": at} for at in orders(piece) for h in ORDERED[piece.name]]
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
    conditions, function). Rows for another class are left out, and rows that
    need a skill the character cannot have, once PLAYER is filled in.
    """
    for index, piece in enumerate(pieces):
        by_skill, rows = ways_out(piece)
        for a, b, target, rest, function in rows if skill is None else by_skill.get(skill, ()):
            if class_no and any(op == 0 and value != class_no for op, value, _ in terms(rest, 35)):
                continue
            if PLAYER["knows"] is not None and not all(_met(c, None) or other_choice(c) for c in rest[1] if c[0] in (17, 19)):
                continue
            if quick_slot and not any(t[0] == 0 for t in terms(rest, 24)):
                continue
            yield index, max(a, piece.start), b, target, rest, function


def time_at(pieces, index, frame, speed=0.0, per_piece=0.0, lands=False):
    """Time in 60ths from the start of a route to a frame of one of its pieces."""
    done = sum(time_to(p, last_frame(p), speed, lands=lands) + per_piece for p in pieces[:index])
    return done + time_to(pieces[index], frame, speed, lands=lands) + per_piece


def next_skill(chart, pieces, skill, first_piece=None, class_no=None, speed=0.0, per_piece=0.0, wanted=None, own=None, doubt=None, later=None):
    """The earliest way from a route into a skill.

    `wanted` attacks land first (None = all). A skill used from a quick slot
    has no transition of its own: give its first piece in `first_piece`.
    `doubt(pieces up to there, conditions)` lists the conditions of a way that
    cannot be judged: a way without any is preferred, however late.
    `later(index, frame)` gives the first frame from this one on at which the skill can be used at all, or None.
    Returns (time in 60ths, piece index, frame, target piece, attacks landed) or
    None; with `doubt`, its list comes after them.
    """
    total = landed_before(pieces, len(pieces), 0, own)
    wanted = total if wanted is None else min(wanted, total)
    best = unsure = None
    for index, a, b, target, rest, _ in follow_ups(chart, pieces, None if first_piece else skill, class_no, bool(first_piece)):
        end = last_frame(pieces[index])
        frame = end if 1 in rest[0] else a
        need = [h["frame"] for h in landings(pieces, own)[index]]
        missing = wanted - landed_before(pieces, index, 0, own)
        if missing > len(need):
            continue
        if missing > 0:
            frame = max(frame, need[missing - 1] + 0.01)
        if later and (frame := later(index, frame)) is None:
            continue
        if frame > min(b, end) + 1e-6:
            continue
        time = time_at(pieces, index, frame, speed, per_piece)
        if best is None or time < best[0] - 1e-9:
            found = (time, index, frame, first_piece or target, landed_before(pieces, index, frame, own))
            why = doubt(pieces[: index + 1], rest) if doubt else None
            if not why:
                best = (*found, []) if doubt else found
            elif unsure is None or time < unsure[0] - 1e-9 or (time < unsure[0] + 1e-9 and len(why) < len(unsure[5])):
                unsure = (*found, why)
    return best or unsure


def ready(sets):
    """True when an event needs nothing, or only that its skill is off cooldown."""
    return not gated(sets) or any(not s[0] and s[1] and all(c[0] == 18 for c in s[1]) for s in sets)


LEARNED = set()  # passives at their highest rank: a script may fill it

# Who plays. "knows": every skill number the character has learned, None = not
# asked; "fixed": the skills that decide the spec; "class": the class number;
# "cores": skill cores, of which a player picks one, so none counts as learned;
# "buffed": are the buffs a condition asks for on? "any": does every condition count as met, but the own cooldown?
PLAYER = {"knows": None, "fixed": set(), "cores": set(), "class": None, "buffed": False, "one enemy": False, "variables": {}, "begins": {}, "has": set()}


def other_choice(condition):
    """Possible though not by default: "not learned" of a skill that may be left out, "learned" of a skill core."""
    kind, number = condition[0], unpack(condition)[1]
    return number not in PLAYER["fixed"] if kind == 19 else number in PLAYER["cores"]


def doubts(pieces, rest):
    """The conditions of a way out that hang on something the files do not settle, as text.

    Taken as true: keys, costs, skills off cooldown, passives and class (looked
    up in PLAYER), not carrying too much, content that is open, no buff on but those of the route. A variable counts as 0,
    or as what every way into the first skill asks for (PLAYER["begins"]),
    unless a piece of the route sets it.
    """
    out = [WORDS.get(w, f"word{w}?") for w in rest[0] if w not in WORDS or w in (7, 8, 10, 263)]
    for c in rest[1]:
        kind, first, op, value = unpack(c)
        if kind in (17, 19) and PLAYER["knows"] is not None and not _met(c, None):
            out.append(f"{KINDS[kind]}({first})")
            continue
        if kind in (0, 11, 12, 13, 17, 18, 19, 21, 24, 25, 27, 35, 116, 127, 128) or is_always(c):
            continue
        if kind in (30, 31) and PLAYER["knows"] is not None:
            on, off = buffs_on(tuple(pieces), tuple(PLAYER["begins"].items()))
            if (first in on) if kind == 30 else (first not in on or first in off):
                continue
        elif kind == 31:
            continue
        if kind == 5:
            if op < 6 and any(COMPARE[op](x, value) for x in {PLAYER["begins"].get(VARIABLES.get(first), 0)} | set_variables(tuple(pieces)).get(VARIABLES.get(first), set())):
                continue
        out.append(describe(([], [c])))
    return out


@functools.cache
def buffs_on(pieces, begins):
    """Buffs the player may have at the end of a route: those he starts with and those its pieces give, and of these
    the ones a later event may take away."""
    on, off = {k[1] for k, _ in begins if k[0] == "buff"} | ALWAYS_UP, set()
    for h in (h for piece in pieces for h in hits(piece) if h["flags"] == 1 and h["frame"] >= piece.start):
        for given_now, number in given(h) if open_for(h["sets"], h["skill"]) else ():
            group = TABLES["buffs"][number]["group"] if given_now else number
            off |= {b for b in on if group and b != number and TABLES["buffs"][b]["group"] == group}
            if given_now:
                on.add(number)
    return on, off


@functools.cache
def set_variables(pieces):
    """{variable: values the pieces give it}. Event 0x1C: name, then value (32-bit) and a way to combine it."""
    out = collections.defaultdict(set)
    for piece in pieces:
        for _, _, kind, _, fields, _ in piece.events():
            if kind == 0x1C:
                out[fields[0]].add(u32(fields[1]))
    return out


def is_own(number, own):
    """Is this one of the skill's own numbers? A skill can hit under helper numbers too: give a set."""
    return number in own if isinstance(own, (set, frozenset)) else number == own


def given(h):
    """What an event on the player himself does to his buffs: [(True, buff number)] given, [(False, group)] taken away."""
    if h["flags"] != 1 or not TABLES:
        return []
    kept = TABLES["skills"].get((h["skill"], 1), {}).get("buffs", [])
    buffs = [(kept[b], TABLES["buffs"].get(kept[b])) for b in h["slots"] if b < len(kept)]
    return [(True, number) if b["effect_type"] != 16 else (False, b["param_1"]) for number, b in buffs if b]


EMPTIED = -99  # what an event takes from the class's counter to empty it


def change_variables(state, piece, own, until=None):
    """The game's variables and the player's buffs after a piece, or up to a frame of it: {name: value} and
    {("buff", number): 1}. Event 0x1C holds the name of a variable, a number and what to do with it: 0 set,
    1 add, 2 take away. One the state does not hold is 0. A buff replaces others of its group; how long it
    lasts is not looked at. Event 0x58 adds a signed number to the class's counter: "counter" is in the state once a piece has
    emptied it, so only a skill that counts its own shots is read so (Ultimate: Blasting Gust)."""
    state = dict(state)
    for _, at, kind, sets, fields, _ in piece.events():
        PLAYER["variables"] = state
        if kind == 0x1C and at >= piece.start and (until is None or at <= until) and open_for(sets, own):
            number, how = u32(fields[1]), fields[1][4]
            state[fields[0]] = number if not how else state.get(fields[0], 0) + (number if how == 1 else -number)
        if kind == 0x58 and at >= piece.start and (until is None or at <= until) and not gated(sets):
            number = struct.unpack_from("<i", fields[0])[0]
            if number <= EMPTIED or "counter" in state:
                state["counter"] = max(0, state.get("counter", 0) + number)
    for h in hits(piece):
        if h["flags"] == 1 and h["frame"] >= piece.start and (until is None or h["frame"] <= until):
            PLAYER["variables"] = state
            for on, number in given(h) if open_for(h["sets"], h["skill"]) else ():
                group = TABLES["buffs"][number]["group"] if on else number
                state = {k: v for k, v in state.items() if k[0] != "buff" or not group or TABLES["buffs"][k[1]]["group"] != group}
                if on:
                    state["buff", number] = 1
    return state


COMPARE = (operator.eq, operator.ne, operator.gt, operator.lt, operator.ge, operator.le)


AFTER = {}  # {skill the game starts by itself: the skills it comes out of} (Ultimate: Nemesis Slash): a script fills it


def follows_by_itself(number, own):
    """Does a skill of `own` come out of this one with no key? The use of this one then still goes on, so what asks for it is met."""
    return own is not None and number in PLAYER["has"] and any(number in AFTER.get(n, ()) for n in (own if isinstance(own, (set, frozenset)) else (own,)))


def _met(condition, own):
    """Is one condition of an event true? Kinds that are not known count as not met."""
    kind = condition[0]
    op, value = unpack(condition)[1:3]
    if is_always(condition):
        return True
    if PLAYER.get("any"):
        return not (kind == 20 and is_own(op, own))
    if kind in (17, 18, 19, 20):
        number = op  # these four hold the skill number first
        if kind == 18:
            return is_own(number, own) or number in LEARNED or follows_by_itself(number, own)
        if kind == 20:
            return not is_own(number, own) and number not in LEARNED and not follows_by_itself(number, own)
        if PLAYER["knows"] is None:
            return kind == 17
        return (number in PLAYER["knows"]) == (kind == 17)
    if kind == 35 and PLAYER["class"] is not None:
        return {0: value == PLAYER["class"], 1: value != PLAYER["class"]}.get(op, False)
    if PLAYER["knows"] is not None and kind in (30, 31):
        return (PLAYER["buffed"] or ("buff", op) in PLAYER["variables"]) == (kind == 30)
    if PLAYER["knows"] is not None and kind == 5 and value < 6:
        op, value = value, unpack(condition)[3]
        return COMPARE[op](PLAYER["variables"].get(VARIABLES.get(unpack(condition)[1]), 0), value)
    return False


def open_for(sets, own):
    """Is an event played for a character who uses skill `own`, off cooldown, with every passive learned?

    True when one condition set holds. A condition of another kind makes the
    set count as not met. PLAYER says who the character is; without it every
    skill counts as learned. Another skill asked for beside the own one, such as
    the power it spends, is off cooldown too when the character has it at that rank (PLAYER["has"]).
    """
    with_own = lambda s: any(c[0] == 18 and is_own(unpack(c)[1], own) for c in s[1])  # noqa: E731
    return not gated(sets) or any(not s[0] and s[1] and all(_met(c, own) or c[0] == 18 and unpack(c)[1] in PLAYER["has"] and with_own(s) for c in s[1]) for s in sets)


TABLES = {}  # "skills" and "buffs" of tables.pickle: a script fills it, for damage that is stored as a buff


def buff_damage(h):
    """The damage percentages of a hit that come from its buffs instead of a damage line.

    Buff type 45 is damage: param_4 / 10000 is the percentage (docs/research/game-files/effects.md)."""
    kept = TABLES["skills"].get((h["skill"], 1), {}).get("buffs", []) if TABLES else []
    buffs = [TABLES["buffs"].get(kept[b]) for b in h["slots"] if b < len(kept)]
    return [b["param_4"] / 10000 for b in buffs if b and b["effect_type"] == 45]


@functools.cache
def asks_variables(piece):
    return PLAYER["knows"] is not None and any(c[0] in (5, 30, 31) for h in hits(piece) for s in h["sets"] for c in s[1])


@functools.cache
def states(pieces, own):
    """The game's variables before each piece of a route."""
    out, state = [], PLAYER["begins"]
    asked = any(asks_variables(p) for p in pieces)
    for piece in pieces:
        out.append(state)
        state = change_variables(state, piece, own) if asked else state
    PLAYER["variables"] = {}
    return out


def is_attack(h):
    """Is an attack event one that hits an enemy? 0x80300080 is the twin of 16 and does not count."""
    return bool(h["flags"] & 0x212) and h["flags"] != 0x80300080


def landing(piece, own=None, state=None):
    """The attacks of a piece that land while the skill is off cooldown, in order.

    With `own` only the attacks of that skill number (or set of numbers) are
    counted; without it every attack is. Flag 512 = hits enemies, 16 = one enemy only (0x90 too),
    2 = the enemy held in a grab; line 255 =
    no damage line: an attack only if one of its buffs is damage. Attacks with flag 16 have a twin
    with flag 0x80300080 for other targets; where a third set, with flag 512, has the same line,
    only those with flag 16 count. `state` = the game's variables before the piece.
    """
    if piece.name in ADDS:
        return []
    found = hits(piece)
    if own is not None and asks_variables(piece):
        kept = []
        for h in found:
            PLAYER["variables"] = change_variables(PLAYER["begins"] if state is None else state, piece, own, h["frame"])
            if open_for(h["sets"], own):
                kept.append(h)
        found, PLAYER["variables"] = kept, {}
        found = [{**h, "sets": []} for h in found]
    of = lambda flag: {(h["skill"], h["line"]) for h in found if h["flags"] == flag}  # noqa: E731
    thrice = of(16) & of(0x80300080) & of(512)
    found = [h for h in found if not (h["flags"] & 512 and (h["skill"], h["line"]) in thrice) and is_attack(h) and (h["line"] != 255 or buff_damage(h)) and h["frame"] >= piece.start
             and (ready(h["sets"]) if own is None else is_own(h["skill"], own) and open_for(h["sets"], own))]
    if PLAYER["one enemy"]:  # without the extra attacks, and one of those that each seek an enemy
        aimed = {}
        for h in found:
            if h["aimed"]:
                aimed.setdefault((h["skill"], h["line"]), id(h))
        found = [h for h in found if not h["extra"] and (not h["aimed"] or aimed[h["skill"], h["line"]] == id(h))]
    return found


@functools.cache
def _landings(pieces, own, begins, how):
    """`landings`, kept. `begins` and `how`, what PLAYER says that may change between two looks at one spec, are only its key."""
    return [landing(p, own, state) for p, state in zip(pieces, states(pieces, own))]


def landings(pieces, own):
    """The attacks that land in each piece of a route: a route is asked for once for every skill it may lead to."""
    return _landings(tuple(pieces), own, tuple(sorted(PLAYER["begins"].items(), key=str)), (PLAYER.get("any"), PLAYER["buffed"], PLAYER["one enemy"]))


def landed_before(pieces, index, frame, own=None):
    found = landings(pieces, own)
    count = sum(1 for p, landed in zip(pieces[:index], found) for h in landed if h["frame"] <= last_frame(p))
    return count + (sum(1 for h in found[index] if h["frame"] < frame) if index < len(pieces) else 0)


def plain(text):
    """Game text without its colour codes. Other words in <> are text, such as <Gorr's Blessing>."""
    return re.sub(r"\s+", " ", re.sub(r"<(PA[^>]*|null)>", "", text or "")).strip()


def script_calls(script):
    """A skill's script as lines of (function, arguments)."""
    return [[(n, [a.strip() for a in args.split(",") if a.strip()]) for n, args in re.findall(r"([^\s();]+)\(([^)]*)\)", line)]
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
