"""Which weapon is in hand, the main or the awakening one: what each skill begins with and what it leaves (research code).

Used by game_files_class.py; it is not run by itself. Rules: specs/research-data-files.md, "The weapon in hand". What the game's
files say of it: docs/research/game-files/skilltype.md.

The standing poses of the two weapons are apart (BT_WAIT..., BT_ARO_WAIT...), and each has the ways into the skills of its weapon.
The game keeps the weapon in a variable, IsArousalCheck (1: awakening): the awakening poses set it, and so do many skills. A route
that ends in a main weapon pose goes on to the awakening one when that is still 1, unless the pose sets it to 0 before it looks.
"""
import functools

from game_files_lib import COMPARE, VARIABLES, WORDS, gated, is_wait, last_frame, open_for, own_next, u32, unpack, used_skill, window

WEAPONS = ("main", "awakening")
STANCE = {"main": 1, "awakening": 2}  # the stances of skilltype.dbss, and of event 0x73
VARIABLE = "IsArousalCheck"
VALUE = {"main": 0, "awakening": 1}
WEARS = 13  # condition: something is in this slot. A player has both weapons
NO_WEAPON = "WAIT"  # the pose with no weapon out. Heuklang's skills end in it: taken as no change of weapon (unverified)
BACK = "back"  # a route that leaves the weapon it was used with

# By its name, as every piece made for the awakening weapon has ARO in it.
of_pose = of_piece = lambda name: "awakening" if "ARO" in name.upper() else "main"  # noqa: E731
is_ours = lambda c: c[0] == 5 and VARIABLES.get(unpack(c)[1]) == VARIABLE  # noqa: E731
holds = lambda c, weapon: not is_ours(c) or COMPARE[unpack(c)[2]](VALUE[weapon], unpack(c)[3])  # noqa: E731


def split(poses, into):
    """{weapon: its poses} of a spec with two weapons, or None: only one weapon has skills that begin from its poses, or both have
    the same ones with the same pieces. `into(pose)`: {(skill, piece)} that begin from it. A pose none begins from is left out (WAIT of
    Tamer). All poses of one weapon must lead to the same skills."""
    found = {weapon: {} for weapon in WEAPONS}
    for name in poses:
        if ways := into(name):
            found[of_pose(name)][name] = ways
    if not all(found.values()) or set.union(*map(set, found["main"].values())) == set.union(*map(set, found["awakening"].values())):
        return None
    for weapon, those in found.items():
        skills = {name: {skill for skill, _ in ways} for name, ways in those.items()}
        if any(x != y for x in skills.values() for y in skills.values()):
            raise ValueError(f"the {weapon} poses do not lead to the same skills: { {name: len(x) for name, x in skills.items()} }")
    return {weapon: list(those) for weapon, those in found.items()}


def allowed(stances):
    """The weapons a skill can be used with, by its list of stances. An empty list allows any."""
    return [weapon for weapon in WEAPONS if not stances or STANCE[weapon] in stances]


@functools.cache
def shown(piece):
    """[(frame, weapon)] of the events that change the weapon the character holds (0x73), in order of frame."""
    kinds = {number: weapon for weapon, number in STANCE.items()}
    return sorted((at, kinds[u32(fields[0])]) for _, at, kind, sets, fields, _ in piece.events() if kind == 0x73 and not gated(sets) and at >= piece.start and u32(fields[0]) in kinds)


def fits_from(pieces, index, frame, begun, stances):
    """The first frame, from this one on, at which the weapon out is one of these `stances`; None: not before the piece ends.
    `begun`: the weapons the route can begin with. The weapon out is that of the last event, or the one it began with."""
    fits = set(allowed(stances))
    before = [weapon for piece in pieces[:index] for at, weapon in shown(piece) if at <= last_frame(piece)]
    out = {before[-1]} if before else set(begun)
    for at, weapon in shown(pieces[index]):
        if at > frame and out & fits:
            break
        out, frame = {weapon}, max(frame, at)
    return frame if out & fits else None


@functools.cache
def changes(piece, own):
    """[(frame, value)] the piece gives the variable, in order of frame. `own`: the numbers of the skill that is used."""
    return sorted((at, u32(fields[1])) for _, at, kind, sets, fields, _ in piece.events()
                  if kind == 0x1C and fields[0] == VARIABLE and at >= piece.start and open_for(sets, own))


def goes_by_weapon(piece, value, at_end):
    """(piece the way out leads to, its first frame), of the first way that asks for the variable as it is now and for nothing else but
    the weapon in its slot and, `at_end`, the end of the piece. The swap key's own number may be the skill it uses."""
    for _, t in piece.own_transitions():
        for s in t[2]:
            first, _, (short, wide) = window(s)
            ours = [c for c in wide if is_ours(c)]
            if ours and t[0] in piece.chart.by_name and list(short) == ([1] if at_end else []) and all(COMPARE[unpack(c)[2]](value, unpack(c)[3]) for c in ours) \
                    and all(is_ours(c) or c[0] in (WEARS, 25) for c in wide):
                return t[0], first
    return None


def let_go(piece, seen):
    """The piece that follows one that repeats until a key ends it, or whose end asks for a buff, without those already `seen`: by
    the way for its key let go, else one into a pose, else one at its end or after some rounds, else any. None: no way."""
    ways = [(t[0], *window(s)[2]) for _, t in piece.own_transitions() for s in t[2] if t[0] in piece.chart.by_name and t[0] not in seen and not used_skill(window(s)[2])]
    released = lambda name, short, wide: short and all(WORDS.get(w, "").startswith("not ") for w in short)  # noqa: E731
    ended = lambda name, short, wide: 1 in short or any(c[0] in (1, 3) for c in wide)  # noqa: E731
    return next((way[0] for fits in (released, lambda name, *_: is_wait(name), ended, lambda *_: True) for way in ways if fits(*way)), None)


def leaves_from(pieces, own, weapon):
    """The weapon in hand after a route that began with `weapon`. Where it leads to no pose (an animation of the upper body alone, a
    cannon that only a key puts away), the variable says it."""
    chart, value, waiting, seen = pieces[0].chart, VALUE[weapon], list(pieces), set()
    while waiting:
        piece = waiting.pop(0)
        if piece.name == NO_WEAPON:
            return weapon
        if is_wait(piece.name):
            return of_stance(piece, own, value)
        seen.add(piece.name)
        for at, new in changes(piece, own):
            if at <= last_frame(piece):
                value = new
        if way := goes_by_weapon(piece, value, True):
            waiting = [chart.by_name[way[0]][0]]
        elif not waiting:
            after = own_next(piece)
            after = after if after in chart.by_name and after not in seen else let_go(piece, seen)
            waiting = [chart.by_name[after][0]] if after else []
    return next(weapon for weapon in WEAPONS if VALUE[weapon] == value)


def of_stance(piece, own, value):
    """The weapon a pose turns out to be of. A main weapon pose goes on to the awakening one while the variable is 1; where it sets it
    on the frame that way opens, the way comes first."""
    seen = set()
    while of_pose(piece.name) == "main" and piece.name not in seen:
        seen.add(piece.name)
        sets = changes(piece, own)
        if (way := goes_by_weapon(piece, value, False)) and (not sets or way[1] <= sets[0][0]):
            piece = piece.chart.by_name[way[0]][0]
            continue
        value = sets[-1][1] if sets else value
        after = own_next(piece)
        if after not in piece.chart.by_name or not is_wait(after):
            break
        piece = piece.chart.by_name[after][0]
    return of_pose(piece.name)


def leaves(pieces, own):
    """`main`, `awakening` or `back` (the one it was used with) of a route."""
    found = {weapon: leaves_from(pieces, own, weapon) for weapon in WEAPONS}
    if found == {weapon: weapon for weapon in WEAPONS}:
        return BACK
    if len(set(found.values())) > 1:
        raise ValueError(f"{pieces[0].name}: leaves {found}")
    return found["main"]
