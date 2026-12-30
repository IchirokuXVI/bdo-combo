"""What can start a combo, and which of two skills with the same keys comes out (research code).

Used by game_files_class.py, which calls it once the pieces and ways out of a class and spec are known; it is
not run by itself. Rules: specs/dps-method.md, "What can start a combo" and "Skills that share their keys".

In a spec with two weapons each of the two is worked out for each weapon alone (game_files_weapon.py).

begins()   how a skill begins when no skill leads into it:
             (nothing)  from standing, or from a Quick Slot;
             "moving"   only out of a step, a run, a sprint, a jump, a dodge or a guard;
             "after"    only out of another skill, or when a guard blocks a hit.
behind     for each way into a skill, and for the skill from standing, the skills the game looks at first that have
           the same keys. Neither fits a Quick Slot: with one of them there, the other keeps its keys (the owner,
           2026-12-28).

The game goes through the ways out of a piece in the order of the file and takes the first whose conditions are
met (docs/research/game-files/cancels.md). The owner tested it with Dosa Succession: RMB after Fogbloom gives
Rising Slash, which stands before Cloudveil.
"""
import collections
import functools
import itertools
import re

import game_files_lib as lib
import game_files_weapon
from game_files_lib import PLAYER, _met, doubts, follow_ups, hits, is_attack, is_wait, other_choice, own_next, terms, transitions, unpack, used_skill

# Pieces that are no fight: a film, a mount, a rope. A step through one of them starts no skill.
NO_FIGHT = re.compile("MOVIE|Party|TUTORIAL|CAMERA|SOLARE|^BT_Move_|^M_W_|RIDE|HUNKER|FISH|SEQ_|PRODUCT|CLIMB|EMERGENCY|COLLECT|SWIM|GROGGY|LADDER", re.I)
STEPS = 5  # the most pieces of moving before a skill
QUICK = "Quick Slot"

# Keys by their word in a condition: held, "not held", and the first moment of a press. Twice: the key pressed two times.
HELD = range(22, 42)
NOT_HELD = {89: 22, 90: 23, 91: 24, 92: 25, 93: 26, 96: 29, 97: 30, 98: 31, 99: 32, 100: 33, 104: 37, 106: 39, 107: 40, 108: 41}
PRESS = {69: 24, 71: 26, 83: 39, 84: 40, 85: 41}
TWICE = {45, 46, 48, 52}
FREE = {117, 239, 329}  # on the ground, oneself, no pad
# Conditions that a player meets by himself or that are looked up elsewhere: frame, costs, weapon, learned, off cooldown, weight,
# quick slot, the skill itself, class, locked, content. Any other hangs on a state, or on the item in the second hand (128: kunai or
# shuriken): such a way does not take the keys for sure.
PLAIN = {0, 11, 12, 13, 17, 18, 19, 20, 21, 24, 25, 27, 35, 116, 127}


def fits_slot(skill):
    return any(QUICK in line for line in skill["keys"])


def used_by(target, rest):
    """The skills a way out uses: named by its conditions, or by the piece it leads to."""
    return [lib.PRESSED[target]] if target in lib.PRESSED else used_skill(rest) or list(lib.BASIC.get(target, ()))


def poses_of(chart, damaging, first_piece, route_of):
    """The poses the spec's own skills end in, and those these go on to: where a player stands."""
    poses = list(dict.fromkeys(r[-1].name for k in damaging if (r := route_of(chart, first_piece(k))) and is_wait(r[-1].name)))
    for name in poses:
        after = own_next(chart.by_name[name][0])
        if after in chart.by_name and is_wait(after) and after not in poses:
            poses.append(after)
    return poses


def ways_to_begin(chart, class_no, data, damaging, as_played, poses, variables, hurts, before, weapon=None):
    """how(skill): (None from standing, "moving" or "after", the pieces it can begin with), by its keys alone.

    `hurts(skill)`: it does damage, also when the spec has a later one in its place. `before(skill)`: those whose piece it can begin with.
    `weapon`: the poses are those of one weapon only. The game's variable for it then has that value, and no step through a piece
    of the other one counts: a swap is no step, by its key or by a jump that begins with one weapon and lands with the other.
    how(skill, True) counts them all the same, for a skill that begins with neither weapon otherwise.
    """
    in_hand = {game_files_weapon.VARIABLE: game_files_weapon.VALUE[weapon]} if weapon else {}
    in_file = lambda name: chart.by_name[name][0]  # noqa: E731
    fights = {m for k in damaging if data[k]["damage"] for m in (k, as_played(k))}

    def unsettled(piece, rest):
        """Conditions the files do not settle. A guard gauge with something in it is the normal case."""
        return [d for d in doubts([piece], rest) if not d.startswith("guard gauge")]

    @functools.cache
    def reached(with_skills, own=frozenset(), swap=False):
        """The pieces reached from standing by keys alone or, `with_skills`, by skills that do no damage as well, and by those of `own`."""
        PLAYER["begins"] = in_hand
        seen, waiting = {}, [(name, 0) for name in poses]
        for name, steps in waiting:
            if name in seen or name not in chart.by_name:
                continue
            piece = in_file(name)
            if piece.package != chart.main or NO_FIGHT.search(name) or steps and any(map(is_attack, hits(piece))):
                continue
            if weapon and not swap and steps and (game_files_weapon.of_piece(name) != weapon or any(out != weapon for _, out in game_files_weapon.shown(piece))):
                continue
            seen[name] = True
            if steps == STEPS:
                continue
            for _, _, _, target, rest, _ in follow_ups(chart, [piece], None, class_no):
                used = {*used_skill(rest), *lib.BASIC.get(target, ()), *([lib.PRESSED[target]] if target in lib.PRESSED else [])}
                if not {u for u in used - own if u in fights or hurts(u)} and (with_skills or not used) and not unsettled(piece, rest):
                    waiting.append((target, steps + 1))
        return [in_file(name) for name in seen if name not in poses]

    def ways(pieces, k):
        """(conditions the files do not settle, the piece it leads to) for each way of these pieces into skill k."""
        PLAYER["begins"] = {**variables.get(k, {}), **in_hand}
        found = [(unsettled(piece, rest), target) for piece in pieces for _, _, _, target, rest, _ in follow_ups(chart, [piece], as_played(k), class_no)
                 if not weapon or all(game_files_weapon.holds(c, weapon) for c in rest[1])]
        PLAYER["begins"] = {}
        return found

    standing, moving = [in_file(name) for name in poses], [*reached(False), *reached(True)]
    # The ways with no condition left open come first.
    pieces_of = lambda found: list(dict.fromkeys(target for d, target in sorted(found, key=lambda way: bool(way[0]))))  # noqa: E731
    settled = lambda found: [way for way in found if not way[0]]  # noqa: E731

    def how(k, swap=False):
        # A way that hangs on a state (a full gauge, a form) is a way: the state is not counted here.
        if found := ways(standing, k):
            return None, pieces_of(found)
        # A charged shot begins with the piece of the plain one: that is its own beginning.
        if (found := settled(ways([*reached(False, swap=True), *reached(True, swap=True)] if swap else moving, k))) or (own := before(k)) and (found := settled(ways(reached(True, frozenset(own), swap), k))):
            return "moving", pieces_of(found)
        return "after", []
    return how


def begins(data, damaging, quick_only, how):
    """{skill: "moving" or "after"}, for those that begin neither from standing nor from a Quick Slot. `how`: of `ways_to_begin`."""
    return {k: found for k in damaging if k not in quick_only and not fits_slot(data[k]) and data[k]["starts"] and (found := how(k)[0])}


def held(keys):
    """Keys as held: one that is just pressed is held too."""
    return {PRESS.get(w, w) for w in keys}


def asked(short):
    """The keys a way asks for, and those it asks not to hold."""
    return {w for w in short if w in HELD or w in PRESS or w in TWICE}, {NOT_HELD[w] for w in short if w in NOT_HELD}


def met(short, keys):
    """Do these keys meet the key words of a way?"""
    down = held(keys)
    return all(NOT_HELD[w] not in down if w in NOT_HELD else w in keys if w in PRESS or w in TWICE else w in down if w in HELD else w in FREE for w in short)


def order_of(chart, class_no, data, damaging, as_played, choices):
    """behind(pieces, index, frame, skill): the skills that come out in place of `skill` at that frame, by its keys."""
    known = {as_played(k): k for k in damaging} | {k: k for k in damaging}
    apart = [set(choice) for choice in choices]

    @functools.cache
    def rows(name):
        """The ways out of a piece in the file's order, without those the character cannot have."""
        piece, out = chart.by_name[name][0], []
        for a, b, target, rest, _ in transitions(piece):
            if any(op == 0 and v != class_no for op, v, _ in terms(rest, 35)) or not all(_met(c, None) or other_choice(c) for c in rest[1] if c[0] in (17, 19)):
                continue
            out.append((max(a, piece.start), b, rest, [known.get(x, x) for x in used_by(target, rest)]))
        return out

    def together(a, b):
        """Can a character have both, and use both by their keys?"""
        return b not in data[a].get("not_with", ()) and a not in data[b].get("not_with", ()) and not any(a in c and b in c for c in apart)

    def takes(row, frame, keys, skill, current, pieces):
        """The skill this way uses in place of `skill` with these keys, or None."""
        a, b, rest, used = row
        if not used or not rest[0] or skill in used or not a <= frame <= b or not met(rest[0], keys) or any(c[0] not in PLAIN for c in rest[1]):
            return None
        first = used[0]
        # "Not usable": the way of a use on cooldown.
        if first not in data or first == current or any(c[0] == 20 and known.get(unpack(c)[1], unpack(c)[1]) in used for c in rest[1]):
            return None
        return first if together(skill, first) and not fits_slot(data[first]) and not doubts(pieces, rest) else None

    def behind(pieces, index, frame, skill, current=None):
        name, best = pieces[index].name, None
        for i, (a, b, rest, used) in enumerate(rows(name)):
            if skill not in used or not a - 1e-6 <= frame <= b + 1e-6:
                continue
            if any(c[0] == 24 for c in rest[1]):
                return []
            keys, without = asked(rest[0])
            before = rows(name)[:i]
            # A key more can shut an earlier way and leave this one open.
            more = {NOT_HELD[w] for row in before for w in row[2][0] if w in NOT_HELD} - without - held(keys)
            for add in itertools.chain([()], itertools.combinations(more, 1), itertools.combinations(more, 2)):
                found = {first for row in before if held(asked(row[2][0])[0]) == held(keys)
                         and (first := takes(row, frame, keys | set(add), skill, current, pieces[:index + 1]))}
                if not found:
                    return []
                if best is None or len(found) < len(best):
                    best = found
        return sorted(best or [])

    return behind


def add_behind(chart, class_no, data, damaging, as_played, quick_only, choices, variables):
    """Put `behind` on the ways into each skill that others take the keys of, in every route of the spec."""
    behind = order_of(chart, class_no, data, damaging, as_played, choices)
    count = collections.Counter()
    for k in damaging:
        routes = [r for start in data[k]["starts"].values() for r in (start, start.get("held")) if r]
        if "pieces" in data[k].get("form", {}):
            routes.append(data[k]["form"])
        for r in routes:
            pieces = [chart.by_name[p["name"]][0] for p in r["pieces"]]
            for m, cut in r["cuts"].items():
                if m in quick_only or fits_slot(data[m]):
                    continue
                PLAYER["begins"] = variables.get(k, {})
                sets = [set(behind(pieces, way[0], way[1], m, k)) if way[0] < len(pieces) else set()
                        for key, value in cut.items() for way in (value if key == "between" else [value])]
                count["ways into a skill"] += 1
                if all(sets):
                    # The skills that take it whenever it is left, or those of the way with the fewest.
                    cut["behind"] = sorted(set.intersection(*sets) or min(sets, key=len))
                    count["behind another"] += 1
    PLAYER["begins"] = {}
    return dict(count)


def behind_standing(chart, class_no, data, damaging, as_played, poses, choices, variables, skills, weapon=None):
    """{skill: those that take its keys from standing}, of these `skills`, which begin from these poses by their keys alone."""
    behind, out = order_of(chart, class_no, data, damaging, as_played, choices), {}
    for m in skills:
        PLAYER["begins"] = {**variables.get(m, {}), **({game_files_weapon.VARIABLE: game_files_weapon.VALUE[weapon]} if weapon else {})}
        sets = []
        for pose in (chart.by_name[name][0] for name in poses):
            for _, a, _, _, rest, _ in follow_ups(chart, [pose], as_played(m), class_no):
                if not doubts([pose], rest):
                    sets.append(set(behind([pose], 0, a, m)))
        if sets and all(sets):
            out[m] = sorted(set.intersection(*sets) or min(sets, key=len))
    PLAYER["begins"] = {}
    return out
