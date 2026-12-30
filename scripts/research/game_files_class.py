"""Build the skill data of one class from the game's files alone.

    python game_files_class.py <cache folder> <class number> <output .json> [spec]

Kunoichi, both specs: 25 kunoichi.json. Agent Awakening only: 35 agent-awakening.json awakening.
A spec is succession or awakening; a class without Prime skills has one, called ascension (Shai: talent).
The cache needs the class's action file and those of its summons (game_files_read.py) and tables.pickle.

Skills are found, not listed by hand: the class's skill window, each skill at
its last rank, and the enhanced skills it can choose. A skill that needs the
succession passive belongs to Succession; one of the awakening window to
Awakening, free or not; the rest to both unless a later version
replaces it. So Succession has the Prime version of a skill, else the Absolute
one, else the skill itself, and Awakening the same without Prime. The output holds our own numbers: costs, damage
lines, effects, the pieces of every start, hits, and for every other skill the
piece and frame it can first be cut at. Values that do not depend on attack
speed are stored; times are worked out from them.

A cut is [piece, frame, start of the other skill, attacks landed]; a fifth value
lists conditions that could not be judged, when no way without one exists.
The cuts into a skill are "early", the first way out, "after_hits", the first after every attack has landed, and
"between", a list: the first one after each group of attacks in the middle (`groups_of`; decision 0067, point 8).
Hits are checked line by line: line n of an attack is the n-th different
damage percentage of the tooltip (docs/research/game-files/effects.md).

"begins" of a skill says how it begins when no skill leads into it, unless from standing, and "behind" of the cuts into a
skill, or of the skill itself, those that take its keys (game_files_starts.py). A skill with no damage has starts only when steps.json names it
as a step that moves.

"held" of a start is the way that does the most damage to one enemy by holding or
pressing the skill's keys, up to the tooltip's most hits (`held_route`): its pieces, each with the frame it is left
at, and its cuts. "better": true when the start alone hits nothing, or the held way does at least as much damage
for its time; game_skills_build.py then puts it in place of the start. "continues" holds the pieces of a skill
that loops until a key ends it and has no way out found otherwise, and "continues_cuts" the cuts out of them.
A skill whose tooltip gives its damage as another skill's ("applies Fan Kick's damage x3") has "damage_of", the
skills whose numbers its attacks carry; `damage` is then what those attacks add up to. One that also "applies all
effects" of the other skill has its critical hit rate.
In a spec with two weapons "weapon", "from" and "ends" take the place of "begins" and of the skill's own "behind": how it begins with
each weapon in hand, and the one a route leaves (game_files_weapon.py).
"called" holds the skills with damage that no key starts: another skill's piece
gives them and their summon hits. "form" of a Succession skill is the "Succession: ..."
skill it becomes, which nothing starts: its damage, and the pieces and cuts of the
attacks only it has. "passive_hits" of a piece are those a passive adds. "damage_without_hits" is a percentage whose
tooltip line gives no number of hits. "lines" and "line_elsewhere": `line_facts`. "part_of": `plays_with`.
"""

import collections
import copy
import functools
import heapq
import itertools
import json
import pickle
import re
import struct
import sys
from pathlib import Path

import game_files_lib
import game_files_starts
import game_files_weapon
from game_files_tooltips import key_lines
from game_files_lib import (CLASS_FILES, COMPARE, LEARNED, PLAYER, VARIABLES, Chart, _met, asks_variables, buff_damage, buffs_on, change_variables, describe, doubts, gated, follows, goes_on, hits, is_attack, is_own, is_wait, landing, last_frame, next_skill, open_for, own_next, plain, route, states,
                            terms, time_at, time_to, tooltip, u32, unpack, used_skill, ways_out, window)

cache, CLASS, target = Path(sys.argv[1]), int(sys.argv[2]), Path(sys.argv[3])
ONLY = sys.argv[4] if len(sys.argv) > 4 else None
file_name = CLASS_FILES[CLASS]
tables = pickle.loads((cache / "tables.pickle").read_bytes())
PASSIVE = tables["passives"].get(CLASS)
game_files_lib.VARIABLES.update(tables["variables"])
game_files_lib.TABLES.update({k: tables[k] for k in ("skills", "buffs")})
PLAYER["class"] = CLASS
chart = Chart(cache, file_name)
RESEARCH = Path(__file__).resolve().parents[2] / "docs/research/game-files"
BY_HAND = json.loads((RESEARCH / "steps.json").read_text(encoding="utf-8"))
CLASS_NAME = tables["text"][21, CLASS, 0, 0, 0].lower().replace(" ", "-")
game_files_lib.NEVER_UP.update(e["buff"] for e in BY_HAND["steps"] if e["kind"] == "never_up" and e["spec"].rsplit("-", 1)[0] == CLASS_NAME)
game_files_lib.ALWAYS_UP.update(e["buff"] for e in BY_HAND["steps"] if e["kind"] == "always_up" and e["spec"] == f"{CLASS_NAME}-{ONLY}")
game_files_lib.FULL["most"] = max((e["amount"] for e in BY_HAND["steps"] if e["kind"] == "always_full" and e["spec"] == f"{CLASS_NAME}-{ONLY}"), default=0)
chart.turn(game_files_lib.ALWAYS_UP)
of_spec = lambda kind: [e for e in BY_HAND["steps"] if e["kind"] == kind and e["spec"] == f"{CLASS_NAME}-{ONLY}"]  # noqa: E731
# A piece that a tap of the key leaves for one with another skill's attacks (the first shot of Stub Arrow is a charged one).
GOES_ON = {e["skill"]: e for e in of_spec("goes_on")}
game_files_lib.TAKES.update({e["from"]: e["to"] for e in GOES_ON.values()})
# Pieces that are a skill's own, though the ways into them name another skill as the one used.
game_files_lib.PRESSED.update({name: e["skill"] for e in of_spec("own_pieces") for name in e["pieces"]})
S, LINES = tables["skills"], tables["lines"]
name_of = lambda n: plain(tables["text"].get((10, n, 0, 0, 0)))  # noqa: E731
base = lambda n: re.sub(r" [IVX]+$", "", name_of(n))  # noqa: E731

# 1. Which skills: the ways out that use them, by class condition.
spends = {}  # {(skill, piece): does every way of the skill into the piece spend a resource, such as a Shard of Darkness}
begins = {}  # {skill: {variable or buff: value}} that every way into it asks for: the form of Drakania or Seraph
sent = collections.defaultdict(set)  # {piece: the characters that must be out for a way into it}
uses, starts, seen = collections.defaultdict(collections.Counter), collections.defaultdict(collections.Counter), set()
# Skills the game starts by itself out of another one, with no key: the way names it as the skill used, or only asks for it to be
# learned (Ultimate: Nemesis Slash of Musa). Their attacks may ask for the skill they come out of, whose use still goes on.
by_itself = lambda n: (n, 1) in S and bool(keys := key_lines(tables["keys"].get(n, ""))) and all(x.startswith("Auto-activated") for x in keys)  # noqa: E731
for piece in chart.pieces:
    for _, t in piece.own_transitions() if piece.package == chart.main else ():
        for s in t[2]:
            if set(s[0]) <= {1, 8} and t[0] in chart.by_name:
                learned = [unpack(c)[1] for c in s[1] if c[0] == 17]
                if not used_skill(s) and len(learned) == 1 and by_itself(learned[0]):
                    game_files_lib.PRESSED[t[0]] = learned[0]
                for n in {game_files_lib.PRESSED[t[0]]} if t[0] in game_files_lib.PRESSED else set(used_skill(s)):
                    if piece.skill and piece.skill != n and by_itself(n):
                        game_files_lib.AFTER.setdefault(n, set()).add(piece.skill)
for piece in chart.pieces:
    for records in [piece.own_transitions()] + [f[3] for f in piece.functions()]:
        for index, t in records:
            if index in seen:
                continue
            seen.add(index)
            for s in t[2]:
                if game_files_lib.asks_never(s):
                    continue
                sent[t[0]] |= {unpack(c)[1] for c in s[1] if c[0] == 88}
                # A key pressed during another skill (Shai's Go! during One-Two-Three): the way names that skill as the one used, asks
                # this one, which starts nothing by itself, to be usable, and leads to a piece that is this one's.
                if piece.package == chart.main and used_skill(s) and t[0] in chart.by_name:
                    own = chart.by_name[t[0]][0].skill
                    if own not in used_skill(s) and any(c[0] in (17, 18) and unpack(c)[1] == own for c in s[1]) and not S.get((own, 1), {"action": "-"})["action"]:
                        game_files_lib.PRESSED[t[0]] = own
                wanted = [v for op, v, _ in terms(s, 35) if op == 0]
                values = {(game_files_lib.VARIABLES.get(unpack(c)[1]), unpack(c)[3]) for c in s[1] if c[0] == 5 and unpack(c)[2] == 0 and unpack(c)[3]}
                values |= {(("buff", unpack(c)[1]), 1) for c in s[1] if c[0] == 30}
                for n in [game_files_lib.PRESSED[t[0]]] if t[0] in game_files_lib.PRESSED else used_skill(s):
                    if piece.package == chart.main and CLASS in (wanted or [CLASS]):
                        begins[n] = begins[n] & values if n in begins else values
                    uses[n][wanted[0] if wanted else None] += 1
                    if not wanted or wanted[0] == CLASS:
                        starts[n][t[0]] += 1
                        spends[n, t[0]] = spends.get((n, t[0]), True) and any(c[0] == 78 for c in s[1])
# An order to what another skill has called (Flow: Cry of Darkness) makes each of those that are out explode once.
calls = lambda n, k: sum(tables["buffs"].get(b, {}).get("effect_type") == 18 and tables["buffs"][b]["param_1"] == k for b in S[n, 1]["buffs"])  # noqa: E731
exploding = {}  # {piece: how many of them explode}
for piece in chart.pieces:
    if piece.package == chart.main and sent.get(piece.name) and game_files_lib.orders(piece):
        for k in sent[piece.name]:
            name, out = tables["summons"].get(k, ("",))[0], max(calls(n, k) for n, rank in S if rank == 1)
            if out and (cache / f"{name}.pickle").exists():
                game_files_lib.ORDERED[piece.name] = [h for p in Chart(cache, name).pieces if p.name == "ATTACK_BOMB" for h in hits(p)] * out
                exploding[piece.name] = out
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
# Used with a buff on that no way in asks for, as the skill all of them come out of gives it: steps.json, by hand.
for e in BY_HAND["steps"]:
    if e["kind"] == "holds" and e["spec"].rsplit("-", 1)[0] == CLASS_NAME and e["spec"].endswith(ONLY or ""):
        begins[e["skill"]] = begins.get(e["skill"], set()) | {(("buff", e["buff"]), 1)} | set(e.get("variables", {}).items())
begins = {n: dict(v) for n, v in begins.items() if v}
HOLDS = {e["skill"]: begins[e["skill"]] for e in of_spec("holds") if "variables" in e}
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


# {skill: the skills whose damage it does}, filled for each spec: "All damage applies Fan Kick's attack 2 damage x3".
LENT = {}
# {skill: the skill whose attacks it plays once more}, of steps.json, by hand, filled for each spec.
REPEATS = {}
LENDS = re.compile(r"damage (?:\()?x ?([\d.]+)(?: to x ?[\d.]+\))?(?: x ?(\d+))?(?:.*?max (\d+) (?:hits|times))?", re.I)


# "Applies Fatal Blow's damage and all effects": no number, so the attacks are as many as the other skill's.
LENDS_ALL = re.compile(r"^(?:applies|inflicts) (?:all of )?[^%\d]+'s damage(?: and (?:all )?(effects))?\.?$", re.I)
# "All damage applies One-Two-Three's attack 3 damage, max 9 hits, and effects": of one attack, whose line its attacks have.
LENDS_ONE = re.compile(r"applies .+'s attack \d+ damage, max (\d+) hits(?:,? and (?:all )?(effects))?", re.I)
# "Applies all of Shield Charge's effects.", "Applies Frenzied Destroyer's effects when used": the critical hit rate too.
LENDS_EFFECTS = re.compile(r"^Applies (?:all of )?[^%\d]+'s effects(?: when used)?\.?(?: |$)")
lends = lambda x: LENDS.search(x) or LENDS_ALL.search(x) or LENDS_ONE.search(x)  # noqa: E731
# {skill: the number the game uses for it in Succession}: its form, where that has no percentage of its own but does another
# skill's damage: Ultimate: Dark Flame (94) becomes 4840, which Prime: Dark Flame leads to. Filled for each spec.
PLAYED_AS = {}
as_played = lambda n: PLAYED_AS.get(n, n)  # noqa: E731
# {skill: its form}, where only the form's tooltip says that it does another skill's damage and nothing leads to the form: Ultimate:
# Shadow Eruption (1500) has 1242% of its own, but as 4604 it does the damage of Prime: Shadow Eruption. Filled for each spec.
TEXT_OF = {}
# {skill: its form}, where both do another skill's damage: how many times is what the form's tooltip says, as the game shows that
# one with Succession learned. Flow: Bombardment (2554) says x1.5, 5367 does not (decision 0089, point 6). Filled for each spec.
FACTOR_OF = {}
FORM_ATTACK = re.compile(r"All (?:(?:extra )?attack (?:\d+ )?|Discharge Energy )?damage applies (?!.*Discharge Energy damage)")
RANK_LINE = re.compile("<[IVX]+ - [IVX]+>")
by_rank = functools.cache(lambda n: any(RANK_LINE.fullmatch(x) for x in tooltip(S[n, 1]["script"], LINES)))
text_of = lambda n: at_last_rank(tooltip(S[TEXT_OF.get(n, as_played(n)), 1]["script"], LINES))  # noqa: E731


def at_last_rank(lines):
    """Tooltip lines without those of lower ranks of the skill whose damage it does: Light's Path (3942) has x1.8 under "<I - IV>",
    x2.25 under "<V - VIII>" and x3 under "<IX - X>", the ranks of Greatbow Training. "x3" is then written "x3.0": it is no 3 hits."""
    ranks = [i for i, x in enumerate(lines) if RANK_LINE.fullmatch(x)]
    return lines[:ranks[0]] + [re.sub(r"(damage x\d+)$", r"\1.0", x) for x in lines[ranks[-1] + 1:]] if ranks else lines


def lent_lines(n):
    """[(times the other skill's damage, hits, most hits)] of a tooltip that gives a skill's damage as another's."""
    if by_rank(n) and n in LENT:
        # One for a tap. With its key held it shoots on as the other skill does: Greatbow Training's attack 1, attack 2 "max 2 hits" and last attack.
        shots = [m for x in tooltip(S[min(LENT[n] - {n}), 1]["script"], LINES) if (m := re.match(r"(?:Attack \d+|Last attack) damage [\d.]+% x(\d+)(?:, max (\d+) hits)?", x))]
        return [(factor, count, max(most, sum(int(m[1]) * int(m[2] or 1) for m in shots))) for factor, count, most in lent_in(n, text_of(n))]
    if n not in FACTOR_OF:
        return lent_in(n, text_of(n))
    # How many times, and the attacks only the form names: the second of Ultimate: Severing Light (1483), with the key held, and
    # Rising Blast Combo's (2557) for Discharge Energy. One that does another skill's Discharge Energy damage is a passive's (`passive_hits`).
    says = tooltip(S[FACTOR_OF[n], 1]["script"], LINES)
    form, plain = lent_in(n, says), lent_in(n, text_of(n))
    more = lent_in(n, [x for x in says if FORM_ATTACK.match(x)])[len(plain):]
    return [(form[i][0] if i < len(form) else factor, *counts) for i, (factor, *counts) in enumerate(plain)] + more


def lent_in(n, text):
    """`lent_lines` of these lines."""
    out = []
    if n in REPEATS:  # Blink: its tooltip says nothing, and its attacks are those of the skill before it
        count = sum(hit * times for _, hit, _, times in damage_lines(REPEATS[n]))
        return [(1.0, count, count)]
    for x in text:
        if m := LENDS_ONE.search(x):
            out.append((1.0, int(m[1]), int(m[1])))
        elif LENDS_ALL.search(x):
            count = sum(hit * times for _, hit, _, times in damage_lines(min(LENT[n] - {n}))) if n in LENT else 1
            out.append((1.0, count, count))
        elif m := LENDS.search(x):
            factor, count = lent_times(m)
            out.append((factor, count, count * int(m[3] or 1)))
    return out


def lent_times(m):
    """(times the other skill's damage, hits) of a match of LENDS: "x1.5 x2", or "x2", which is 2 hits."""
    return (float(m[1]), int(m[2] or 1)) if m[2] is not None or "." in m[1] else (1.0, int(m[1]))


@functools.cache
def all_lines(n):
    """Every damage percentage of a skill's tooltip, also of a line without a number of hits: Twirling Foxflare names
    that of its flow so ("Flow: Foxflare Encore's damage 3715%"), and it is the skill's line 2."""
    return list(dict.fromkeys(m[1] for x in one_form(tooltip(S[n, 1]["script"], LINES)) if "PvP only" not in x and (m := re.search(r"damage ([\d.]+)%", x) or re.search(r"([\d.]+)% ?x ?\d", x))))


def lent_percent(h):
    """The percentage of an attack that does the damage of the skill whose number it has. A line past them all is that of
    a state (Foxflare Encore while Spiritforged): the last percentage then stands for it."""
    if not all_lines(h["skill"]):  # Flow: Moonlight Dash: its own number, and one line for each rank of the skill it asks for
        return next((lines_of(m)[0] for s in h["asks"] for c in s[1] if c[0] == 18 and (m := unpack(c)[1]) != h["skill"] and (m, 1) in S and lines_of(m)), None)
    lines, own = all_lines(h["skill"]), len(lines_of(h["skill"]))
    if h["line"] == 255 or version_of(h) or h["line"] <= own or len(lines) <= own:
        return percent_of(h, h["skill"])
    return lines[min(h["line"], len(lines)) - 1]


def lenders(n, known):
    """The skills of `known` whose numbers the attacks of a skill without damage lines carry: those of its first
    pieces, else those a key leads to."""
    if damage_lines(n) or not lent_lines(n):
        return frozenset()
    rows = [name for name in dict.fromkeys([S[as_played(n), 1]["action"], *starts.get(as_played(n), ())]) if name in chart.by_name and chart.by_name[name][0].package == chart.main]
    for pieces in ([p for name in rows for p in route(chart, name)], pieces_of(n)):
        if found := frozenset(h["skill"] for p in pieces for h in hits(p) if h["skill"] in known and h["skill"] != n and is_attack(h) and percent_of(h, h["skill"]) and open_for(h["sets"], h["skill"])):
            named = " ".join(x.lower() for x in text_of(n) if lends(x))
            bare = lambda m: re.sub(r"^(Prime|Absolute|Flow|Succession|Ninjutsu|Ultimate): ", "", base(m)).lower()  # noqa: E731
            return frozenset(m for m in found if bare(m) + "'" in named) or found
        asked = frozenset(unpack(c)[1] for p in pieces for h in hits(p) if h["skill"] == n and is_attack(h) and h["line"] != 255 for s in h["sets"] for c in s[1] if c[0] == 18 and unpack(c)[1] in known)
        if asked:
            return asked | {n}
    return frozenset()


@functools.cache
def numbers_of(n):
    """The numbers a skill hits under: its own, and helpers that no skill window shows,
    with the same name or with a damage buff of one of its tooltip's percentages."""
    if n in LENT:
        return LENT[n]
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
def line_use():
    """{skill: (the lines its attacks use off cooldown, those only its attacks on cooldown use)}."""
    off, cool = collections.defaultdict(set), collections.defaultdict(set)
    for p in on_foot:
        if re.search("^BT_Move_|MOVIE|Party", p.name, re.I):
            continue
        for h in hits(p):
            if is_attack(h) and h["line"] != 255:
                on = re.search("_Cool", p.name, re.I) or h["sets"] and all(any(c[0] == 20 and unpack(c)[1] == h["skill"] for c in s[1]) for s in h["sets"])
                (cool if on else off)[h["skill"]].add(h["line"])
    return {n: (sorted(off[n]), sorted(cool[n] - off[n])) for n in {*off, *cool}}


def between(n, count):
    """Do the lines for a use on cooldown stand between the others, so that lines 1, 3, 5 are the tooltip's percentages? Sah Spree
    of Sonan has 1 and 3 off cooldown, 2 and 4 on it: its last attack, line 3, is the second percentage."""
    off, cool = line_use().get(n, ((), ()))
    return list(off) == list(range(1, 2 * count, 2)) and list(cool) == list(range(2, 2 * count + 1, 2))


@functools.cache
def by_loops(n):
    """The percentages of a skill in the order of its line numbers, where a piece that repeats a counted number of times has more
    attacks of a line than the tooltip's order allows, and another order fits; else None. Prime: Black Blood Circle says "1216% x1, max 14
    hits" before "11056% x3", but line 2 is the attack of its charge: 2 in each of 7 rounds."""
    percents, allowed = list(dict.fromkeys(x[0] for x in damage_lines(n))), collections.Counter()
    if not 1 < len(percents) < 6:
        return None
    for percent, _, most, times in damage_lines(n):
        allowed[percent] += most * times
    counts = []
    for p in on_foot:
        lines = collections.Counter(h["line"] for h in hits(p) if h["skill"] == n and is_attack(h) and h["line"] != 255 and h["frame"] <= last_frame(p))
        rounds = [unpack(c)[2] for _, t in p.own_transitions() for s in t[2] for c in s[1] if c[0] == 3 and unpack(c)[1] == 4]
        if lines and own_next(p) == p.name and rounds and not re.search("_Cool|^BT_Move_|MOVIE|Party", p.name, re.I):
            counts.append({line: count * max(rounds) for line, count in lines.items()})
    fits = lambda order: all(c.get(i, 0) <= allowed[x] for c in counts for i, x in enumerate(order, 1))  # noqa: E731
    return None if fits(percents) else next((list(order) for order in itertools.permutations(percents) if fits(order)), None)


@functools.cache
def lines_of(n):
    """The percentages the line numbers of a skill's attacks count: without those that only its summons' damage buffs have."""
    percents = list(dict.fromkeys(x[0] for x in damage_lines(n)))
    if order := by_loops(n):
        return order
    if len(percents) > 1 and between(n, len(percents)):
        return [p for p in percents for _ in range(2)]
    by_buff = {f"{p:g}" for _, other, _ in summons_of(n) for piece in other.pieces for h in hits(piece) if h["skill"] in numbers_of(n) for p in buff_damage(h)}
    return [p for p in percents if f"{float(p):g}" not in by_buff] or percents


def version_of(h):
    """The skill whose damage a hit does in place of its own, or None. Wukong's skills have a stronger version that
    starts nothing itself: the hit has a line more than the tooltip has, and asks for the version."""
    if h["line"] == 255 or (h["skill"], 1) not in S or not lines_of(h["skill"]) or h["line"] <= len(lines_of(h["skill"])):
        return None
    return asks_version(h) or VERSION_OF_LINE.get((h["skill"], h["line"]))


def asks_version(h):
    asked = {unpack(c)[1] for s in h["asks"] for c in s[1] if c[0] == 18} - {h["skill"]}
    return next((m for m in asked if (m, 1) in S and m in IN_WINDOWS and not S[m, 1]["action"] and lines_of(m)), None)


# {(skill, line): the version}, for a file read with a buff always up: one piece of Pierce Through! does not ask for the
# version, though its hits have the same line as those of the other pieces that do.
VERSION_OF_LINE = {}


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
            of_keeper = with_keeper(n) and any(not s[0] and s[1] and all(c[0] == 30 and unpack(c)[1] in KEEPERS for c in s[1]) for s in h["sets"])
            if h["flags"] == 1 and h["skill"] != n and (h["skill"], 1) in S and (of_keeper or open_for(h["sets"], h["skill"])):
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
LAST = {n: last for last, ranks in RANKS.items() for n in ranks}
# An Absolute replaces the skill it asks for, whatever that is called: Absolute: Blind Slash asks for Ultimate: Blind
# Slash. All 55 with another name have the same damage lines as that skill, with higher percentages.
for n in skills:
    if name_of(n).startswith("Absolute:"):
        for m, _ in S[n, 1]["needs"]:
            if (old := LAST.get(m, m)) in skills and old != n and not name_of(old).startswith("Absolute:"):
                replaced_by[old].add(n)
# Of two skills Absolute: Pendulum Kick, the second is the Absolute of Flow: Pendulum Kick, so that is its name here.
flows = {n for n in skills if name_of(n).startswith("Absolute:") and any(name_of(m).startswith("Flow: ") for m, _ in S[n, 1]["needs"])}
# A Prime's text names what it takes the place of: "Skills you cannot learn after learning this skill: [Absolute: ...]".
# Any other skill with such a line is one of a choice, not a replacement: two Primes (Wizard and Witch), the cores, and
# Seraph's Sacramentum and Purgatum: not_with.
not_with = collections.defaultdict(set)
for n in skills:
    for text in {plain(tables["text"].get((10, m, 0, 0, 1), "")) for m in RANKS.get(n, [n])}:
        for listed in re.findall(r"skills? you cannot learn after learning (?:this|the) skill: *(.+)", text, re.I):
            for wanted in re.findall(r"\[([^\]]+)\]", listed) or [listed.strip()]:
                same = {m for m in skills if name_of(m) == wanted} or {m for m in skills if base(m) == re.sub(" [IVX]+$", "", wanted)}
                for old in same - {n}:
                    (replaced_by if name_of(n).startswith("Prime:") and not name_of(old).startswith("Prime:") else not_with)[old].add(n)
for old, others in list(not_with.items()):
    for n in others:
        not_with[n] = not_with.get(n, set()) | {old}
for n in skills:
    # A later version may ask for a rank before the last, as Guardian's Absolute: Frost Strike does.
    for old in needs[n] | {m for m in skills if m != n and needs[n] & set(RANKS[m])}:
        if n in flows and not name_of(old).startswith("Flow: "):
            continue
        # Wukong's last versions have names of their own, not "Absolute: ...": Crush to Bits! is that of Crush III. The skill
        # table links the two, and they have the same preview and keys. No other class has such a pair.
        if any(k >> 16 == n for k in S[old, 1]["next"]) and S[n, 1]["preview_hash"] == S[old, 1]["preview_hash"] and key_lines(tables["keys"].get(n, "")) == key_lines(tables["keys"].get(old, "")):
            replaced_by[old].add(n)
        if re.sub(r"^(Prime|Absolute): ", "", base(n)) == re.sub(r"^(Prime|Absolute): ", "", base(old)).replace("Ninjutsu: ", "").replace("Shuriken: ", "Shuriken "):
            replaced_by[old].add(n)
        elif base(n) == base(old):
            replaced_by[old].add(n)
# Four orders of Nova that a Prime replaces, though the names differ by "Command: " and no text says it: read by hand, from their
# keys, texts and what the Prime asks for (decision 0089, point 5; docs/research/game-files/succession-numbers.md).
for old, prime in {5736: 5958, 5775: 5970, 5796: 5964, 5802: 5969}.items():
    if {old, prime} <= skills:
        replaced_by[old].add(prime)
# Dark Knight's Ultimate: Enforcement (2348) is no skill beside Enforcement: every way that uses it uses a rank of that one too, and its
# damage is that one's. So it is one more way to press it, and the versions of that name replace it (decision 0091).
used_with = collections.defaultdict(list)
for piece in on_foot:
    for row in ways_out(piece)[1]:
        for n in (used := set(used_skill(row[3]))) & skills:
            used_with[n].append(used - {n})
for n in (n for n in used_with if name_of(n).startswith("Ultimate: ") and any(map(lends, tooltip(S[n, 1]["script"], LINES)))):
    a_version = lambda m: re.sub("^(Prime|Absolute): ", "", base(m)) == base(n).removeprefix("Ultimate: ")  # noqa: E731,B023
    if all(any(map(a_version, others)) for others in used_with[n]):
        replaced_by[n] |= set(filter(a_version, skills))
        print("ALWAYS USED WITH A VERSION OF ITSELF", n, name_of(n), sorted(replaced_by[n]))
SOLE = "talent" if CLASS == 17 else "ascension"  # the one spec of a class without Prime skills, as our folders call it
specs = {"succession": [], "awakening": []} if PASSIVE else {SOLE: []}
AWAKENING = {n for n in skills if WINDOW[n] == "awakening"}
# Succession has no skill of the awakening window: free ones, passives and those of Elvia too (owner, 2026-12-29; decision 0088).
is_prime = lambda n: PASSIVE in needs[n] or name_of(n).startswith(("Prime:", "Succession:"))  # noqa: E731
# Some versions do not ask for the skill they replace, such as Prime: Red Moon III. Those of the main weapon go by name.
version = lambda n: 2 if is_prime(n) else name_of(n).startswith("Absolute:")  # noqa: E731
bare_name = lambda n: ("Flow: " if n in flows and "Flow: " not in base(n) else "") + re.sub(r"^(Prime|Absolute|Succession): ", "", base(n))  # noqa: E731
for n in skills - AWAKENING:
    for old in skills - AWAKENING:
        if version(n) > version(old) and bare_name(n) == bare_name(old):
            replaced_by[old].add(n)
# What Succession can have, before asking what replaces it.
main_weapon = lambda n: n not in AWAKENING and not any(name_of(m).startswith("Awakening: ") for m in needs[n])  # noqa: E731
for n in sorted(skills):
    newer = replaced_by[n]
    if not PASSIVE:
        if not newer:
            specs[SOLE].append(n)
        continue
    prime = is_prime(n)
    # An Absolute and a Prime version both replace the same skill: Prime wins.
    beaten = name_of(n).startswith("Absolute:") and any(is_prime(m) for later in replaced_by.values() if n in later for m in later)
    if main_weapon(n) and not beaten and not any(main_weapon(m) or not name_of(m).startswith("Absolute:") for m in newer):
        specs["succession"].append(n)
    if not prime and not any(not is_prime(m) for m in newer):
        specs["awakening"].append(n)


@functools.cache
def first_piece(n):
    """The piece a skill starts with. The skill's own record names one, at times of an earlier rank, and so do
    the ways out that use it: the first of them whose pieces hit under this skill's number, or simply the first."""
    if n in GOES_ON:
        return GOES_ON[n]["from"]
    rows = [name for name, _ in starts.get(as_played(n), collections.Counter()).most_common()]
    # Pieces on a horse, or with another weapon, are in other packages of the file.
    # Of a skill with its form's text (`TEXT_OF`), the version that spends a resource comes last: nothing says that the player has it.
    # Not in general: Wukong's Stretch Further! is the version that spends one.
    rows.sort(key=lambda name: (name not in chart.by_name or chart.by_name[name][0].package != chart.main, n in TEXT_OF and spends.get((n, name), False)))
    rows = [name for name in [S[as_played(n), 1]["action"], *rows] if name in chart.by_name]
    if VERSION_OF_LINE:  # with the buff of a stronger version always up, the piece that has it
        rows.sort(key=lambda name: not any((n, h["line"]) in VERSION_OF_LINE and h["skill"] == n for p in route(chart, name) for h in hits(p)))
    attack = lambda h: h["skill"] in (LENT.get(n, ()) if n in TEXT_OF else {n, *LENT.get(n, ())}) and h["flags"] & 512 and (h["line"] != 255 or buff_damage(h))  # noqa: E731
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


def critical(n):
    """The critical hit rate of a skill's attacks: its tooltip's, or the other skill's for one that applies all its effects."""
    lines = text_of(n)
    if n in REPEATS or n in LENT and any(LENDS_EFFECTS.search(x) or (m := LENDS_ALL.search(x) or LENDS_ONE.search(x)) and m[m.lastindex or 0] == "effects" for x in lines):
        lines = tooltip(S[min(LENT[n] - {n}), 1]["script"], LINES)
    return sum(int(m[1]) for x in lines if (m := re.match(r"Critical Hit Rate \+(\d+)%", x)))


def one_form(lines):
    """Tooltip lines without what another form of the skill takes the place of: Witch's and Wizard's "<Marg Effect> is
    empowered into <Marg's Rage> while Marg or Arne is summoned". The Keepers are always out, so only the stronger form comes."""
    gone = {m[1] or "" for x in lines if (m := re.match(r"(?:<([^>]+)>|The skill effect) is empowered into <", x))}
    # Aal's Breath leaves five twisters, which grow by level as they meet. All five in one place always give the highest level (the owner,
    # from the game; the class sheet counts so too), and then only the large one attacks.
    if "<Maximum Level Damage>" in lines:
        gone.add("Minimum Level Damage")
    out, section = [], ""
    for x in lines:
        if m := re.fullmatch(r"<([^>]+)>", x):
            section = m[1]
        if section not in gone:
            out.append(x)
    return out


# Bolide of Destruction: "<Marg Effect> is activated while Marg or Arne is summoned". The Keeper's part of it is an event that asks for his buff.
with_keeper = functools.cache(lambda n: any(re.search("(activated|empowered into <.*) while .* is summoned", x) for x in tooltip(S[n, 1]["script"], LINES)))
KEEPERS = {b for (n, _), s in S.items() if name_of(n).startswith("Summon: Keeper ") for b in s["buffs"]}
# Skills with such a form: a way that asks for a Keeper's buff is open to them.
has_forms = functools.cache(lambda n: any(" is empowered into <" in x for x in tooltip(S[n, 1]["script"], LINES)))


@functools.cache
def damage_lines(n):
    """[(percent, hits, most hits, times the line counts)] of the tooltip."""
    if n in TEXT_OF:
        return []
    out = []
    for x in one_form(tooltip(S[n, 1]["script"], LINES)):
        m = re.search(r"([\d.]+)% ?x ?(\d+)(?:.*?max (\d+) hits)?|damage ([\d.]+)% (\d+)(?:, max (\d+) hits)?", x)
        if m:
            ways = int(aimed[1]) if (aimed := re.search(r"max (\d+) directions", x)) else 1
            m = m.groups() if m[1] else m.groups()[3:]
            named = re.search(r"\battacks ([\d, and&]+?) ?damage", x, re.I)
            out.append((m[0], int(m[1]), int(m[1]) * int(m[2] or 1) * ways, len(re.findall(r"\d+", named[1])) if named else 1))
    return out


def hit_max(n):
    """The most hits of each damage line on one enemy: its "max", without the directions it is aimed in."""
    out = []
    for x in one_form(tooltip(S[n, 1]["script"], LINES)):
        if re.search(r"([\d.]+)% ?x ?(\d+)|damage ([\d.]+)% (\d+)", x):
            count = re.search(r"% ?x? ?(\d+)", x)
            most = re.search(r"max (\d+) hits", x)
            out.append(int(count[1]) * int(most[1] if most else 1))
    return out


def line_facts(n, skill, landed):
    """What the files say of the damage lines of a skill, where the tooltip alone misleads. `landed`: the attacks of each start as it is
    written.

    "lines": the percentage of each line number, where the tooltip's order gives a line more attacks in one use than its "max" allows and
    another order does not (the first such, so the one nearest the tooltip's). Bitter Reign: "3375% x2" comes before "451% x1, max 3 hits",
    but line 2 has three attacks, with the buffs of the second.
    Also where a piece that repeats says so (`by_loops`), and where the lines of a use on cooldown stand between the others (`between`): each percentage then twice.
    "line_elsewhere": true when a start has as many attacks as the tooltip has hits but none of some line, and another piece of the class
    does that line: a key, a form or an ammo of its own (Prime: Divider's extra attack)."""
    percents, out = list(dict.fromkeys(float(x[0]) for x in damage_lines(n))), {}
    if len(percents) < 2:
        return out
    if by_loops(n) or between(n, len(percents)):
        return {"lines": [float(x) for x in lines_of(n)]}
    routes = [r["pieces"] for v in skill["starts"].values() for r in (v, v["held"]) if r] + [list(skill.get("continues", {}).values())]
    counts = [collections.Counter(h["line"] for p in r for h in p.get("hits", []) if h["frame"] <= p["end"]) for r in routes]
    allowed = collections.Counter()
    for x, most in zip(damage_lines(n), hit_max(n), strict=True):
        allowed[float(x[0])] += most * x[3]
    fits = lambda order: all(c[i] <= allowed[x] for c in counts for i, x in enumerate(order, 1))  # noqa: E731
    if len(percents) < 6 and not fits(percents) and (order := next(filter(fits, itertools.permutations(percents)), None)):
        out["lines"] = list(order)
    promised = sum(hits for _, hits in skill["damage"])
    done = [{(h["line"] - 1) % len(percents) + 1 for h in x} for x in landed if len(x) == promised == skill["tooltip_hits"]]
    missing = {i for x in done for i in range(1, len(percents) + 1) if i not in x}
    if any(h["skill"] == n and h["line"] in missing and is_attack(h) for p in on_foot if not re.search("^BT_Move_|MOVIE|Party", p.name, re.I) for h in hits(p)):
        out["line_elsewhere"] = True
    return out


def plays_with(n, data, own):
    """The skill of which this one is only a stronger version that the game plays by itself: its key lines all say "Auto-activated when
    using ...", and its pieces have the attacks of that skill beside its own (Carver: Typhoon). None for any other skill."""
    keys = key_lines(tables["keys"].get(n, ""))
    if not keys or not all(x.startswith("Auto-activated when using ") for x in keys):
        return None
    others = {h["skill"] for p in on_foot if p.skill == n for h in hits(p) if is_attack(h) and h["line"] != 255 and h["skill"] in data and h["skill"] not in own}
    return min(others) if len(others) == 1 else None


def in_one_use(n):
    """For each damage line, whether one use can have it beside the others: one kind of ammo, the last rank of the skill an
    effect goes by, and the full charge. For a skill whose summon counts in full: its attacks do not say which line came."""
    lines, out, section = one_form(tooltip(S[n, 1]["script"], LINES)), [], ""
    heads = [m[1] for x in lines if (m := re.fullmatch(r"<([^>]+)>", x))]
    ranked = [x for x in heads if re.search(r" [IVX]+$", x)]
    # The community sheet of Deadeye has the cluster bombs with Marni Rounds only (Dead Eye Shot, 27 138 or 24 424 + 4 355).
    out_of_use = {"Marni Rounds", "Cluster Bomb Effect"} if "Regular Ammo" in heads else set()
    out_of_use |= {x for x in ranked if any(x.rsplit(" ", 1)[0] == y.rsplit(" ", 1)[0] for y in ranked[ranked.index(x) + 1:])}
    charged = any("when fully charged" in x for x in lines)
    for x in lines:
        if m := re.fullmatch(r"<([^>]+)>", x):
            section = m[1]
        elif re.search(r"([\d.]+)% ?x ?(\d+)|damage ([\d.]+)% (\d+)", x):
            out.append(section not in out_of_use and not (charged and "before fully charged" in x))
    return out


MOVES = "(^|_)(RUN|SLIP|WHISTLE|HEAD_DOWN|RIDE_ON|BACKPACK|JUMP|WALL|STANCE)(_|$)|MOVIE|Party"
# {skill: its Succession form}: "Succession: Crescent Slash" is learned with the passive and starts nothing. The skill it
# belongs to (Absolute: Crescent Slash) does its damage, and points to it: the game shows its tooltip from there.
LINKED = collections.defaultdict(set)
for (n, _), s in S.items():
    if s["link_tooltip"]:
        LINKED[s["link_tooltip"] >> 16].add(n)
FORMS = {n: m for m, those in LINKED.items() for n in those if PASSIVE and n in specs.get("succession", ()) and name_of(m).startswith("Succession: ")}
# {number: the skill of its name}: Succession versions no skill points to any more. The patch notes of 2025-03-27 removed
# two of them, Hashashin's Hourglass of Death and Haladie Assault; their records are still in the tables.
REMOVED = {}
for m in sorted(m for m, rank in S if rank == 1 and PASSIVE and name_of(m).startswith("Succession: ") and m not in LINKED and m not in skills):
    for n in specs.get("succession", ()):
        # Not the class's own passive, or a skill of another class with the same name.
        others = set(tables["passives"].values()) - {PASSIVE}
        about = plain(tables["text"].get((10, m, 0, 0, 1), ""))
        if m != PASSIVE and bare_name(n) == re.sub("^Succession: ", "", base(m)) and not others & ancestors(m) and not any(f"[{name_of(x)}]" in about for x in others):
            REMOVED[m] = n
# Passives of Succession that attacks of other skills belong to or ask for.
ADDED = set()
for p in on_foot if PASSIVE else ():
    for h in hits(p):
        ADDED |= {m for m in {h["skill"]} | {unpack(c)[1] for s in h["sets"] for c in s[1] if c[0] in (17, 18)}
                  if (m, 1) in S and m not in FORMS.values() and m not in REMOVED and (PASSIVE in ancestors(m) or m == PASSIVE and any("damage" in x and "%" in x for x in tooltip(S[m, 1]["script"], LINES))) and not first_piece(m) and not name_of(m).startswith("Core: ")}
# Not Wizard's version of a Witch skill, or the other way round: they share the passive.
ADDED -= {m for m in ADDED if m not in specs["succession"] and name_of(m) in {name_of(n) for n in specs["succession"]}}


def form_percent(h, n):
    """The percentage a hit does in the Succession form of skill n: of the form's own lines, or for a line the skill's
    tooltip does not have, the one percentage only the form has."""
    m = FORMS[n]
    if h["skill"] == m or h["line"] == 255:
        return percent_of(h, m)
    if h["line"] <= len(lines_of(n)):
        return percent_of(h, n)
    only = [x for x in lines_of(m) if x not in lines_of(n)]
    return only[0] if len(only) == 1 else None


def form_paths(n, firsts):
    """[pieces from a start to a piece with an attack only the Succession form has]."""
    m, own, out = FORMS[n], numbers_of(n) | {FORMS[n]}, []
    new = lambda p: [h for h in landing(p, own) if h["skill"] == m or h["skill"] == n and h["line"] != 255 and h["line"] > len(lines_of(n))]  # noqa: E731
    firsts = [*firsts, *(p.name for p in on_foot if p.skill == n or p.name in starts.get(n, ()))]
    waiting, seen = [(x,) for x in dict.fromkeys(firsts) if x in chart.by_name], set()
    for path in waiting:
        piece = chart.by_name[path[-1]][0]
        if path[-1] in seen or piece.package != chart.main or re.search("_Cool|_Non$|^BT_Move_|" + MOVES, path[-1], re.I):
            continue
        seen.add(path[-1])
        if new(piece):
            out.append(tuple(chart.by_name[x][0] for x in path))
        for _, t in piece.own_transitions():
            if t[0] in chart.by_name and not is_wait(t[0]) and any(not set(used_skill(s)) - {n, m} for s in t[2]):
                waiting.append((*path, t[0]))
    # The way in is not in the files as a way out of another piece (Hourglass of Defiance: back to a saved place).
    return out or [(p,) for p in on_foot if p.package == chart.main and any(h["skill"] == m and h["line"] != 255 for h in landing(p, own))]


def adds_by_itself(numbers):
    """{piece: (the piece it goes on into by itself, the passive)}: a way with no key that asks only for a learned passive, into a piece
    with the attacks of another skill than its own. Striker's Prime: Discharge Energy after five skills. Where the attacks are the
    skill's own, as in Prime: Roaring Tiger, they are in its tooltip, and `held_route` finds them."""
    out = {}
    for piece in on_foot:
        for _, t in piece.own_transitions():
            for s in t[2]:
                first, _, (short, wide) = window(s)
                if short or len(wide) != 1 or wide[0][0] != 17 or first <= piece.start or t[0] not in chart.by_name:
                    continue
                passive, target = unpack(wide[0])[1], chart.by_name[t[0]][0]
                attacks = {h["skill"] for h in hits(target) if is_attack(h)} & numbers
                if passive in PLAYER["knows"] and key_lines(tables["keys"].get(passive, "")) == ["Passive"] and attacks and piece.skill not in attacks:
                    out[piece.name] = t[0], passive
    return out


def added_percent(h, passive, own):
    """What an attack of a piece in `ADDS` does after a skill with the numbers `own`: the line of the skill whose number it has, as many times
    as the tooltip of the form says: "All Discharge Energy damage applies Prime: Adamantine's Discharge Energy damage x1.5 x1"."""
    said = [m for n in sorted({FORMS.get(k, k) for k in own}) if (n, 1) in S for x in tooltip(S[n, 1]["script"], LINES) if x.startswith(f"All {name_of(passive).removeprefix('Prime: ')} damage applies") and (m := LENDS.search(x))]
    factor, count = lent_times(said[0]) if said else (1.0, None)
    print("   added after", sorted(own), "at", h["frame"], "tooltip:", factor, "x", count)
    return round(float(percent_of(h, h["skill"])) * factor, 1)


def passive_hits(p, own):
    """Attacks of a piece that a passive of Succession adds: (attack, passive, conditions that could not be judged)."""
    out = []
    if passive := game_files_lib.ADDS.get(p.name):
        # One attack for each rank of the skill whose number it has: that of the rank the player has.
        return [(h, passive, []) for h in hits(p) if is_attack(h) and h["skill"] in PLAYER["numbers"] and open_for(h["sets"], h["skill"])]
    for h in hits(p):
        asked = {unpack(c)[1] for s in h["sets"] for c in s[1] if c[0] in (17, 18)} | {h["skill"]}
        passive = min(asked & ADDED, default=None)
        if not passive or h["skill"] in own or not (is_attack(h) or h["flags"] == 1) or h["frame"] < p.start:
            continue
        mine, needs = frozenset(own | ADDED), []
        if not open_for(h["sets"], mine):
            # Open but for conditions on what the player has out or has on, such as Woosa's butterflies.
            known = lambda c: c[0] in (17, 18, 19, 20, 35)  # noqa: E731
            needs = [describe(((), [c for c in x[1] if not known(c)])) for x in h["sets"] if not x[0] and any(not known(c) for c in x[1]) and all(_met(c, mine) for c in x[1] if known(c))]
            if not needs:
                continue
        out.append((h, passive, needs[:1]))
    return out


def piece_data(p, own, state=None, form_of=None, lent=0.0):
    """`lent`: the attacks do other skills' damage, this many times."""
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
    done = lambda h: [float(x)] if form_of and (x := form_percent(h, form_of)) else []  # noqa: E731
    found = [{"frame": h["frame"], "line": h["line"], **({"percent": done(h)} if form_of else {"percent": [round(float(lent_percent(h)) * lent, 1)]} if lent else {"percent": buff_damage(h)} if h["line"] == 255 else {"percent": [float(percent_of(h, h["skill"]))], "version": m} if (m := version_of(h)) else {}), "buffs": h["slots"], "pvp": h["pvp"], **{k: True for k in ("extra", "aimed") if h[k]}} for h in landing(p, own, state)]
    if found:
        out["hits"] = found
    if PLAYER.get("succession") and (added := passive_hits(p, own)):
        out["passive_hits"] = [{"frame": h["frame"], "skill": m, "percent": buff_damage(h) if h["line"] == 255 else [added_percent(h, m, own)] if p.name in game_files_lib.ADDS else [float(x)] if (x := percent_of(h, m)) else [], **({"calls": True} if h["flags"] == 1 else {}), **({"needs": needs[0]} if needs else {})} for h, m, needs in added]
    if goes_on(p) != own_next(p):
        out["lands"] = True
    more = branches(p)
    if more:
        out["branches"] = more
    return out


tooltip_hits = lambda n: sum(hit * times for _, hit, _, times in damage_lines(n)) if n not in LENT else sum(count for _, count, _ in lent_lines(n))  # noqa: E731
tooltip_most = lambda n: sum(most for _, _, most, _ in damage_lines(n)) if n not in LENT else sum(most for _, _, most in lent_lines(n))  # noqa: E731


def groups_of(pieces, own):
    """The attacks landed after each group of a route, in order. Attacks at most 2 frames apart land together (decision 0067, point 3)."""
    at, out, before, count = 0.0, [], None, 0
    for p, state in zip(pieces, states(tuple(pieces), own)):
        for h in sorted(landing(p, own, state), key=lambda h: h["frame"]):
            if h["frame"] > last_frame(p):
                continue
            now = at + h["frame"] - p.start
            if before is not None and now - before > 2 + 1e-6:
                out.append(count)
            before, count = now, count + 1
        at += last_frame(p) - p.start
    return [*out, count] if count else []


def factors(n):
    """How many times the lent damage each hit does, in the order of the tooltip's lines; {} when the skill has its own."""
    each = [f for f, count, _ in lent_lines(n) for _ in range(count)] if n in LENT else []
    return each if len(set(each)) > 1 else each[:1]


# Words of a way's conditions a player can meet: the end of the piece, keys held, pressed or let go, a hit that connects, the ground.
MEETS = {1, 8, 117, 328, 329, 369, *range(22, 54), 69, 71, 83, 84, 85, *range(89, 109)}


def can_go(rest, n, state, plays):
    """May the player take this way inside skill n? `plays` = times the piece has been played in a row."""
    if not set(rest[0]) <= MEETS:
        return False
    for c in rest[1]:
        kind, a, b, value = unpack(c)
        if kind == 1:  # so many loops of the piece
            good = plays - 1 >= a
        elif kind == 3:
            good = a < 6 and COMPARE[a](plays - 1, b)
        elif kind == 5:
            good = b < 6 and COMPARE[b](state.get(VARIABLES.get(a), 0), value)
        elif kind in (8, 9, 11, 12):  # health, MP and stamina are taken as full
            good = a in (1, 2, 4)
        elif kind in (17, 19, 35):
            good = _met(c, None)
        elif kind == 25:
            good = a == n
        elif kind in (30, 31):
            good = (("buff", a) in state or has_forms(n)) == (kind == 30)
        else:
            good = kind in (18, 24, 27, 44, 75, 115, 116, 127, 128) or kind == 78 and a < 6 and "counter" in state and COMPARE[a](state["counter"], b)
        if not good and not game_files_lib.is_always(c):
            return False
    return True


def part_of(piece, frame):
    """A copy of a piece that is left at a frame."""
    out = copy.copy(piece)
    out.left = frame
    return out


def on_one(found):
    """The attacks that reach one enemy: none of the extra ones, and one of those that each seek an enemy."""
    out, aimed = [], set()
    for h in found:
        if h["extra"] or h["aimed"] and (h["skill"], h["line"]) in aimed:
            continue
        if h["aimed"]:
            aimed.add((h["skill"], h["line"]))
        out.append(h)
    return out


percent_in = lambda h, n: lent_percent(h) if n in LENT else percent_of(h, n)  # noqa: E731


def most_of(n):
    """{percentage: the most hits the tooltip gives it}; of a lent damage {None: hits}."""
    most = collections.Counter()
    for percent, _, top, times in damage_lines(n):
        most[percent] += top * times
    return most or collections.Counter({None: sum(top for _, _, top in lent_lines(n))})


def worth(counts, most):
    """The damage of {percentage: hits}, and no more hits of a percentage than the tooltip's most."""
    return sum(float(p) * (min(c, most[p]) if p in most else c) for p, c in counts.items())


def too_many(counts, most):
    return sum(counts.values()) > most[None] if None in most else any(c > most[p] for p, c in counts.items())


def attacks_next(name, own):
    """Does this piece, or the one it goes on to, attack under one of these numbers?"""
    for _ in range(2):
        if name not in chart.by_name or is_wait(name):
            return False
        piece = chart.by_name[name][0]
        if any(is_attack(h) and h["skill"] in own for h in hits(piece)):
            return True
        name = own_next(piece)
    return False


def held_route(n, first, by_sum=False, ends=None, pressed=False):
    """The pieces of the way through a skill that does the most damage to one enemy, the quickest of those, or None.

    From a start's first piece, over every way that stays inside the skill: a key held or pressed (at the first
    frame it is offered, or after an attack), a charge, a loop as often as the file or the tooltip's "max" lets it.
    A way with more hits of a percentage than the tooltip's most is not taken. The quickest ways are looked at first.
    Of a skill with a form for when a Keeper is out, only a way that asks for the Keeper's buff will do.
    `by_sum`: only the hits of all lines together may not pass the tooltip's: Absolute: Meteor Shower has 3 attacks of one line and 1 of the
    other, where the tooltip says 2 and 2. `ends`, a list, gets every way that ends: (damage, time of its last hit, pieces).
    `pressed`: also the ways that ask for one more key press for a further attack, which the file keeps with those into other skills."""
    own, most = numbers_of(n), most_of(n)
    past = (lambda c: sum(c.values()) > sum(most.values())) if by_sum else lambda c: too_many(c, most)
    waiting, seen, best, order = [(0.0, 0, first, 1, (), (), PLAYER["begins"], 0.0)], set(), None, 0
    while waiting and len(seen) < 8000:
        time, _, name, plays, counts, path, state, done = heapq.heappop(waiting)
        key = (name, plays, counts, tuple(sorted(state.items(), key=str)))
        if key in seen:
            continue
        seen.add(key)
        piece = chart.by_name[name][0]
        last = last_frame(piece)
        found = [h for h in on_one(landing(piece, own, state)) if h["frame"] <= last]
        after = change_variables(state, piece, own)
        PLAYER["variables"] = {}
        natural = follows(piece)
        ways, forced, loops = [], False, False
        for _, t in piece.own_transitions():
            target = t[0]
            if target == name or target not in chart.by_name or re.search("Party|WALL|STANCE", target):
                continue
            if re.search("(^|_)(RUN|SLIP|WHISTLE|HEAD_DOWN|RIDE_ON|BACKPACK|JUMP)(_|$)", target) and target != natural and not any(is_attack(h) for h in hits(chart.by_name[target][0])):
                continue
            for s in t[2] or [([], [])]:
                a, b, rest = window(s)
                counted = any(c[0] in (1, 3) for c in rest[1])
                loops |= counted
                if target == natural and not counted or not can_go(rest, n, after, plays):
                    continue
                if by_rank(n) and (n in used_skill(rest) or 40 in rest[0] and "LMB" not in " ".join(key_lines(tables["keys"].get(n, "")))):
                    continue  # Light's Path (3942): its next use, or LMB, which shoots on with Greatbow Training's own arrows
                keeper = has_forms(n) and any(c[0] == 30 for c in rest[1])
                if 1 in rest[0]:
                    forced |= counted and rest[0] == [1]
                    ways.append((last, target, keeper))
                    continue
                a, b = max(a, piece.start), min(b, last)
                ways += [(f, target, keeper) for f in [a, *(h["frame"] + 0.01 for h in found if h["frame"] >= a)] if f <= b]
        for first_frame, last_frame_of, target, rest, shared in ways_out(piece)[1] if pressed else ():
            if shared is None or target == name or used_skill(rest) or re.search("_Cool|Party|WALL|STANCE", target) or not attacks_next(target, own) or not can_go(rest, n, after, plays):
                continue
            a, b = max(first_frame, piece.start), min(last_frame_of, last)
            ways += [(f, target, False) for f in [a, *(h["frame"] + 0.01 for h in found if h["frame"] >= a)] if f <= b]
        if natural != name:
            if not forced:
                ways.append((last, natural, False))
        elif not forced and plays < 40 and (loops or found):
            ways.append((last, name, False))
        ended = False
        for frame, target, keeper in ways:
            here = [h for h in found if h["frame"] <= frame]
            total = collections.Counter(dict(counts)) + collections.Counter(percent_in(h, n) for h in here)
            if past(total):
                ended |= target == name
                continue
            start = time + time_to(piece, frame)
            landed = time + time_to(piece, here[-1]["frame"]) if here else done
            onto = (*path, part_of(piece, frame)) if frame > piece.start or here else path
            if target not in chart.by_name or is_wait(target):
                if has_forms(n) and not state.get("keeper"):
                    continue
                value = worth(total, most)
                whole = (*onto, *(chart.by_name[target][:1] if target in chart.by_name else ()))
                if value and ends is not None:
                    ends.append((value, landed, whole))
                if value and (best is None or (value, -landed) > best[:2]):
                    best = value, -landed, whole
                continue
            order += 1
            heapq.heappush(waiting, (start, order, target, plays + 1 if target == name else 1, tuple(sorted(total.items())), onto, {**(after if frame >= last else change_variables(state, piece, own, frame)), **({"keeper": 1} if keeper else {})}, landed))
        if ended and counts and not has_forms(n) and (best is None or (worth(dict(counts), most), -done) > best[:2]):
            best = worth(dict(counts), most), -done, path  # a loop with no end of its own, held for the tooltip's most
    return best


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


def other_lines(n):
    """The tooltip without its damage lines: targets, protections, crowd control, PvP damage, buffs and debuffs."""
    return [x for x in tooltip(S[n, 1]["script"], LINES) if not re.search(r"damage [\d.]+% ?x? ?\d", x)]


def why_not(n, spec, data):
    """Why a skill of the class's windows is not in the data of a spec."""
    seen, newer = {n}, n
    while later := sorted(replaced_by.get(newer, set()) - seen, key=lambda m: (m not in data, -version(m), m)):
        # Of what replaces it, only what this spec can have counts.
        later = [m for m in later if spec != "awakening" or not is_prime(m)]
        if not later:
            break
        newer = later[0]
        seen.add(newer)
        if newer in data:
            return f"replaced by {newer} {name_of(newer)}"
    formed = [k for k, m in FORMS.items() if m == n and k in data]
    if spec == "succession" and formed:
        return f"what {formed[0]} {name_of(formed[0])} becomes: its form"
    if n in ADDED and spec == "succession":
        return "a passive that adds attacks to other skills: passives"
    if name_of(n).startswith("Core: "):
        return "a core: one is chosen, and none is taken as chosen"
    if spec == "awakening" and (PASSIVE in ancestors(n) or is_prime_name(n)):
        return "Succession only"
    if spec == "succession" and (n in AWAKENING or WINDOW.get(n) == "awakening" or any(name_of(m).startswith("Awakening: ") for m in ancestors(n))):
        return "Awakening only: asks for the awakening weapon or stands in its window"
    if n in skills and spec == "succession" and any(is_prime(m) for later in replaced_by.values() if n in later for m in later):
        return "a Prime replaces the same skill"
    if re.match("Black Spirit|Godslayer", name_of(n)):
        return "a rage skill"
    if n not in skills:
        if held := [k for k, d in data.items() if n in d.get("versions", {})]:
            return f"a stronger version of {held[0]} {name_of(held[0])}: its versions"
        if damage_lines(n):
            used = sum(h["skill"] == n and is_attack(h) for p in chart.pieces for h in hits(p))
            return "nothing starts it, but its tooltip has damage; " + (f"{used} attacks in the whole file have its number" if used else "no attack in the whole file has its number")
        return "nothing starts it: a passive or not in use"
    return "UNEXPLAINED"


is_prime_name = lambda n: name_of(n).startswith(("Prime:", "Succession:"))  # noqa: E731
CHOICES = json.loads((RESEARCH / "choices.json").read_text(encoding="utf-8"))["choices"]
if game_files_lib.ALWAYS_UP:
    VERSION_OF_LINE.update({(h["skill"], h["line"]): m for p in on_foot for h in hits(p) if is_attack(h) and (m := asks_version(h))})
    first_piece.cache_clear()
result = {"client": 3561, "checked": "2026-12-26", "file": file_name, "class": tables["text"][21, CLASS, 0, 0, 0], "called": {}, "specs": {}}
for spec, numbers in specs.items():
    if ONLY and spec != ONLY:
        continue
    # Known: the ranks of both windows, without what belongs to the other spec.
    ranks = {n: ranks[-1] for part in ("combat", "awakening", "enhanced") for _, ranks in tables["windows"].get((CLASS, part), []) for n in ranks}
    of_succession = lambda n: n == PASSIVE or PASSIVE in ancestors(n)  # noqa: E731
    PLAYER["knows"] = {n for n, last in ranks.items() if spec == SOLE or (spec == "succession") == of_succession(n) or not (
        of_succession(n) or WINDOW.get(last) == "awakening" or name_of(n).startswith("Absolute:") and last not in numbers)}
    # The skill that starts each spec is in no window: "Succession: ..." (PASSIVE) or "Awakening: ...".
    PLAYER["cores"] = {n for n in ranks if name_of(n).startswith("Core: ")}
    PLAYER["knows"] -= PLAYER["cores"]
    PLAYER["fixed"] = ({PASSIVE} | ancestors(PASSIVE) if PASSIVE else set()) | SPEC_SKILLS
    PLAYER["knows"] |= {PASSIVE} | ancestors(PASSIVE) if spec == "succession" else SPEC_SKILLS
    # Has: the highest ranks, without those an "Absolute: ..." of the same name replaces.
    absolute = {name_of(n)[10:] for n in PLAYER["knows"] if name_of(n).startswith("Absolute: ")}
    PLAYER["has"] = {n for n in PLAYER["knows"] & set(RANKS) if re.sub(" [IVX]+$", "", name_of(n)) not in absolute}
    PLAYER["succession"] = spec == "succession"
    PLAYER["numbers"] = set(numbers)
    game_files_lib.TAKES.clear()
    game_files_lib.TAKES.update({e["from"]: e["to"] for e in GOES_ON.values()})
    on_into = adds_by_itself(PLAYER["numbers"]) if spec == "succession" else {}
    game_files_lib.TAKES.update({name: to for name, (to, _) in on_into.items()})
    game_files_lib.ADDS.clear()
    game_files_lib.ADDS.update(dict(on_into.values()))
    if on_into:
        PLAYER["fixed"] = PLAYER["fixed"] | set(game_files_lib.ADDS.values())  # read with it learned: a way that asks for it not to be is closed
        print("goes on by itself, for a passive", on_into)
    PLAYER["knows"] |= {*FORMS.values(), *ADDED} if spec == "succession" else set()
    # What every way into a skill of the spec asks to have learned, the player has: "Succession: Vengeful Star" asks for
    # the Absolute it replaces.
    asked_of = collections.defaultdict(list)
    for piece in chart.pieces:
        if piece.package == chart.main:
            for n, ways in ways_out(piece)[0].items():
                if n in numbers:
                    asked_of[n] += [{unpack(c)[1] for c in rest[1] if c[0] == 17} for _, _, _, rest, _ in ways if not any(op == 0 and v != CLASS for op, v, _ in terms(rest, 35))]
    also_known = {m: n for n, asked in asked_of.items() if asked for m in set.intersection(*asked) - PLAYER["knows"] - PLAYER["cores"] if m in ranks}
    print("known, as every way into another skill asks for it", {f"{m} {name_of(m)}": f"{n} {name_of(n)}" for m, n in also_known.items()})
    PLAYER["knows"] |= set(also_known)
    # The passive of Succession counts as usable too: Drakania's Azure Onslaught then hits with another line.
    (LEARNED.add if spec == "succession" and PASSIVE else LEARNED.discard)(PASSIVE)
    numbers_of.cache_clear()
    states.cache_clear()
    game_files_lib._landings.cache_clear()
    asks_variables.cache_clear()
    buffs_on.cache_clear()
    LENT.clear()
    PLAYED_AS.clear()
    # Skills with no damage that are steps of a combo: steps.json, by hand. One may be played under the number of another.
    moves = {e["skill"]: e.get("played_as", e["skill"]) for e in BY_HAND["steps"] if e["kind"] == "move" and e["spec"] == f"{result['class'].lower().replace(' ', '-')}-{spec}"}
    again = {e["skill"]: set() for e in BY_HAND["steps"] if e["kind"] == "again" and e["spec"] == f"{result['class'].lower().replace(' ', '-')}-{spec}"}
    numbers = [*numbers, *(n for n in moves if n not in numbers)]
    PLAYED_AS.update({n: m for n, m in moves.items() if n != m})
    REPEATS.clear()
    REPEATS.update({e["skill"]: e["repeats"] for e in BY_HAND["steps"] if "repeats" in e and e["spec"] == f"{result['class'].lower().replace(' ', '-')}-{spec}"})
    if spec == "succession":
        PLAYED_AS.update({n: m for n, m in FORMS.items() if not damage_lines(n) and not damage_lines(m) and m in starts and any(lends(x) for x in tooltip(S[m, 1]["script"], LINES))})
    first_piece.cache_clear()
    pieces_of.cache_clear()
    damage_lines.cache_clear()
    TEXT_OF.clear()
    FACTOR_OF.clear()
    if spec == "succession":
        TEXT_OF.update({n: m for n, m in FORMS.items() if damage_lines(n) and not damage_lines(m) and any(lends(x) for x in tooltip(S[m, 1]["script"], LINES))})
    damage_lines.cache_clear()
    for n in list(TEXT_OF):
        if not lenders(n, set(numbers)):  # its attacks have its own number: its own lines count
            del TEXT_OF[n]
            damage_lines.cache_clear()
    print("does the damage its form's tooltip says", {f"{n} {name_of(n)}": text_of(n)[0] for n in TEXT_OF})
    lines_of.cache_clear()
    if spec == "succession":
        says = lambda m: any(lends(x) for x in tooltip(S[m, 1]["script"], LINES))  # noqa: E731
        FACTOR_OF.update({n: m for n, m in FORMS.items() if n not in TEXT_OF and as_played(n) == n and not damage_lines(n) and not damage_lines(m) and says(n) and says(m)})
    print("does another skill's damage as many times as its form says", {f"{n} {name_of(n)}": m for n, m in FACTOR_OF.items()})
    LENT.update({n: found for n in numbers if (found := lenders(n, set(numbers)))})
    LENT.update({n: frozenset({n, m}) for n, m in REPEATS.items()})
    first_piece.cache_clear()
    pieces_of.cache_clear()
    numbers_of.cache_clear()
    active = [n for n in numbers if first_piece(n) and n not in CALLED]
    damaging = [n for n in active if tooltip_hits(n) or n in LENT or n in moves]
    data = {}
    for n in active:
        s = S[as_played(n), 1]
        kept = [tables["buffs"][b] for b in s["buffs"] if b]
        data[n] = {
            "name": name_of(n), "cooldown": s["cooldown_ms"] / 1000, "mp": s["mp"], "stamina": s["stamina"], "hp": s["hp"],
            "damage": [[float(x[0]), x[1]] for x in damage_lines(n)],
            "crit": critical(n),
            **({"damage_without_hits": bare} if (bare := [float(m[1]) for x in tooltip(s["script"], LINES) if (m := re.search(r"attack damage ([\d.]+)%$", x))]) else {}),
            "tooltip_hits": tooltip_hits(n), "quick_slot_only": n in quick_only,
            **({"usable_on_cooldown": True} if s["usable_in_cooldown"] else {}),
            "buffs": [{"type": b["effect_type"], "params": [b[f"param_{i}"] for i in range(1, 5)], "ms": b["duration_ms"], "group": b["group"], "level": b["level"]} for b in kept],
            "keys": key_lines(tables["keys"].get(as_played(n), "")), "tooltip": other_lines(as_played(n)),
            **({"not_with": sorted(not_with[n] & set(numbers))} if not_with.get(n, set()) & set(numbers) else {}),
            **({"damage_of": sorted(LENT[n] - {n})} if n in LENT else {}),
            "starts": {},
        }
    # Which weapon is in hand: only where two have skills of their own. Succession has no awakening weapon.
    allowed_in = {n: tables["types"][as_played(n)][4] for n in damaging}
    poses = game_files_starts.poses_of(chart, damaging, first_piece, route)
    if spec == "succession":
        poses = [name for name in poses if game_files_weapon.of_pose(name) == "main"]
    into = lambda pose: frozenset((n, way[3]) for n in damaging for way in game_files_lib.follow_ups(chart, [chart.by_name[pose][0]], as_played(n), CLASS))  # noqa: E731
    by_weapon = None if spec == "succession" else game_files_weapon.split(poses, into)
    print("poses", {name: len({n for n, _ in into(name)}) for name in poses}, "two weapons" if by_weapon else "one weapon")
    # Whose piece a skill can begin with: one it replaces, or the one it charges (Charged Stub Arrow: Stub Arrow).
    its_own = lambda n: {m for m in skills if n in replaced_by.get(m, ()) or bare_name(n) == "Charged " + bare_name(m)}  # noqa: E731
    how_with = {weapon: game_files_starts.ways_to_begin(chart, CLASS, data, damaging, as_played, those, begins, lambda n: (n, 1) in S and bool(damage_lines(n)), its_own, weapon)
                for weapon, those in (by_weapon or {None: poses}).items()}

    @functools.cache
    def begins_with(n):
        """{weapon: {"how": None from standing, "moving" or "slot", "pieces": those it can begin with, the first choice first}} of a spec
        with two weapons: each only if the skill can begin with it."""
        out, slot = {}, n in quick_only or game_files_starts.fits_slot(data[n])
        # Death Clout and Recoil Slam of Mystic, alone, come out of nothing but the swap to their weapon: only then a swap counts as a step.
        for swap in (False, True):
            for weapon, how in how_with.items():
                if swap and weapon == game_files_weapon.of_piece(first_piece(n)):
                    continue
                kind, pieces = how(n, swap)
                if kind and slot and weapon in game_files_weapon.allowed(allowed_in[n]):
                    kind, pieces = "slot", [first_piece(n)]
                if kind != "after":
                    out[weapon] = {"how": kind, "pieces": sorted(pieces, key=lambda name: name != first_piece(n)), "swap": swap}
            if out:
                break
        return out

    swaps = lambda n: any(x["swap"] for x in begins_with(n).values())  # noqa: E731

    def begun_with(n, first):
        """The weapons a skill can have in hand as it begins with this piece. For one that only another skill leads to: those it may be used with."""
        if swaps(n):
            return [game_files_weapon.of_piece(first)]
        found = [weapon for weapon, x in begins_with(n).items() if first in x["pieces"]]
        return found or game_files_weapon.allowed(allowed_in[n])

    # 2. Pieces of every start that can be reached, and where each is cut.
    def as_cut(way):
        return [way[1], round(way[2], 2), way[3], way[4]] + ([sorted(set(way[5]))] if way[5] else [])

    def cuts_of(n, pieces, own=None):
        PLAYER["begins"] = begins.get(n, {})
        own, cuts = own or numbers_of(n), {}
        groups, begun = groups_of(pieces, own), begun_with(n, pieces[0].name) if by_weapon else None
        for other in damaging:
            # Into itself: only a second use at full damage, and not out of that second use.
            if other == n and (n not in again or pieces[0].name in again[n] and n not in HOLDS):
                continue
            # A skill used with something the one before may not give: whether it is there is a rule of the app, not of the way.
            PLAYER["begins"] = {**begins.get(n, {}), **HOLDS.get(other, {})}
            # A Quick Slot gives a skill only while a weapon is out that its list of stances allows.
            later = (lambda index, frame: game_files_weapon.fits_from(pieces, index, frame, begun, allowed_in[other])) if by_weapon and other in quick_only else None  # noqa: B023
            way_into = lambda wanted: next_skill(chart, pieces, as_played(other), first_piece(other) if other in quick_only else None, CLASS, 0.0, 0.0, wanted, own, doubts, later)  # noqa: E731,B023
            ways = {key: way for key, wanted in (("early", None if REPEATS.get(n) == other else 0), ("after_hits", None)) if (way := way_into(wanted))}
            if not ways:
                continue
            cuts[other] = {key: as_cut(way) for key, way in ways.items()}
            # Left after some of its attacks: only at the end of a group, and each number once.
            landed, between = {way[4] for way in ways.values()}, []
            for wanted in groups[:-1]:
                if wanted > ways["early"][4] and (way := way_into(wanted)) and way[4] in groups and way[4] not in landed:
                    landed.add(way[4])
                    between.append(way)
            if between:
                cuts[other]["between"] = [as_cut(way) for way in between]
            if other == n:
                again[n] |= {way[3] for way in ways.values()}
            for way in (*ways.values(), *between):
                if way[3] not in data[other]["starts"]:
                    data[other]["starts"][way[3]] = None
        return cuts

    def weapon_left(n, pieces, own=None):
        """{"ends": the weapon a route leaves}, in a spec with two weapons."""
        if not by_weapon:
            return {}
        PLAYER["begins"] = begins.get(n, {})
        own = own or numbers_of(n)
        return {"ends": game_files_weapon.leaves_from(pieces, own, game_files_weapon.of_piece(pieces[0].name)) if swaps(n) else game_files_weapon.leaves(pieces, own)}

    def pieces_data(n, pieces):
        """A route's pieces as stored, with the damage of each attack where it is another skill's."""
        out, each = [], factors(n)
        for p, state in zip(pieces, states(tuple(pieces), numbers_of(n))):
            if not is_wait(p.name):
                out.append(dict(name=p.name, **piece_data(p, numbers_of(n), state, lent=1.0 if each else 0.0)))
        landed = [h for p in out for h in p.get("hits", []) if h["frame"] <= p["end"] and not h.get("extra")] if each else []
        if len(landed) > tooltip_most(n) and all(m[2] or "." not in m[1] for x in text_of(n) if (m := LENDS.search(x))):
            # Flow: Termination has each attack twice, on one frame, for "Enforcement's damage x2": the second is no hit of its own.
            once = set()
            for h in landed:
                if (h["frame"], h["line"]) in once:
                    h["extra"] = True
                once.add((h["frame"], h["line"]))
        return out

    def fill_factors():
        """How many times the other skill's damage each attack of every start does, once all the starts are known."""
        for n in damaging:
            each = factors(n)
            ways = [[h for p in way["pieces"] for h in p.get("hits", [])] for v in data[n]["starts"].values() for way in (v, v["held"]) if way]
            # Combo: Hurricane (2551) can begin at its second attack: a way with every attack says which line does how many times the damage.
            of_line = collections.defaultdict(set)
            for way in ways:
                if len(way) == len(each):
                    for h, times in zip(way, each, strict=True):
                        of_line[h["line"]].add(times)
            for way in ways if each else []:
                for i, h in enumerate(way):
                    times = min(of_line[h["line"]]) if len(of_line[h["line"]]) == 1 else each[min(i, len(each) - 1)]
                    h["percent"] = [round(x * times, 1) for x in h["percent"]]

    def fill_starts():
        while waiting := [(n, first) for n in damaging for first, v in data[n]["starts"].items() if v is None]:
            for n, first in waiting:
                PLAYER["begins"] = begins.get(n, {})
                pieces = route(chart, first)
                data[n]["starts"][first] = {"pieces": pieces_data(n, pieces), "cuts": cuts_of(n, pieces), **weapon_left(n, pieces)}

    def left_at(pieces, cuts):
        """{next skill: the time of a use} to its way out after every attack has landed; None: to its end."""
        times = {m: time_at(pieces, way[0], way[1]) for m, c in cuts.items() if (way := c.get("after_hits"))}
        return times or {None: time_at(pieces, len(pieces) - 1, last_frame(pieces[-1]))}

    def as_fast(more, held, less, plain):
        """Does the held way do at least as much damage for its time as the start, before most of the skills both lead to?"""
        both = held.keys() & plain.keys()
        if not both:
            return more / min(held.values()) >= less / min(plain.values())
        return 2 * sum(more * plain[m] >= less * held[m] for m in both) >= len(both)

    def fill_held():
        """The held way of every start that has one with more damage than the start alone."""
        for n in damaging:
            for first, v in list(data[n]["starts"].items()):
                if v is None or "held" in v:
                    continue
                PLAYER["begins"] = begins.get(n, {})
                own, most = numbers_of(n), most_of(n)
                pieces = route(chart, first)
                counts = collections.Counter(percent_in(h, n) for p, state in zip(pieces, states(tuple(pieces), own)) for h in on_one(landing(p, own, state)) if h["frame"] <= last_frame(p))
                v["held"], plain_worth, ends = None, worth(counts, most), []
                found = held_route(n, first, ends=ends)
                if not found and not plain_worth and all("max" not in x for x in tooltip(S[n, 1]["script"], LINES) if re.search(r"damage [\d.]+%", x)):
                    found = held_route(n, first, by_sum=True)
                    if found and sum(len(on_one(landing(p, own, s))) for p, s in zip(found[2], states(tuple(found[2]), own))) != tooltip_hits(n):
                        found = None
                if by_loops(n) and ends:
                    # A charge that hits by itself: the way with the most damage for its time, which may be to let go of it at once.
                    value, landed, path = max(ends, key=lambda x: (x[0] / max(x[1], 1), x[0]))
                    found = value, -landed, path
                # One more key press for a further attack. It is never the way a use is played unless asked for: that would change
                # what a combo made before means. So it is looked at only where the start alone is played.
                asked = False
                if not has_forms(n) and not by_loops(n) and not (found and found[0] > plain_worth + 0.5 and (not plain_worth or as_fast(found[0], left_at(found[2], cuts_of(n, tuple(found[2]))), plain_worth, left_at(pieces, v["cuts"])))):
                    more = held_route(n, first, pressed=True)
                    if more and more[0] > max(plain_worth, found[0] if found else 0) + 0.5:
                        found, asked = more, True
                if not found and has_forms(n) and not summons_of(n):  # the form has the pieces of the plain skill
                    found = plain_worth, 0, tuple(pieces)
                if not found or not has_forms(n) and (too_many(counts, most) or found[0] <= plain_worth + 0.5):
                    continue
                path = tuple(found[2])
                cuts = cuts_of(n, path)
                if v["cuts"] and not cuts:
                    continue
                PLAYER["begins"] = begins.get(n, {})
                better = not plain_worth or not asked and (has_forms(n) or bool(summons_of(n)) or as_fast(found[0], left_at(path, cuts), plain_worth, left_at(pieces, v["cuts"])))
                v["held"] = {"pieces": pieces_data(n, path), "cuts": cuts, **weapon_left(n, path), "better": better}
                hit = [h for p in v["held"]["pieces"] for h in p.get("hits", [])]
                if has_forms(n) and not summons_of(n) and 0 < len(hit) < tooltip_hits(n):
                    # Fissure Wave: the form's pieces have fewer attacks than its tooltip promises. They share its damage.
                    share = sum(float(x[0]) * x[1] for x in damage_lines(n)) / len(hit)
                    for h in hit:
                        h["percent"] = [round(share, 1)]
                    v["held"]["shared"] = True
        fill_starts()

    def weapon_fields():
        """`weapon`, `from` and `ends` of each skill, and what does not agree (game_files_weapon.py)."""
        behind = {weapon: game_files_starts.behind_standing(chart, CLASS, data, damaging, as_played, those, choices, begins, [
            n for n in damaging if n not in quick_only and not game_files_starts.fits_slot(data[n]) and weapon in begins_with(n) and not begins_with(n)[weapon]["how"]], weapon)
            for weapon, those in by_weapon.items()}
        for n in damaging:
            data[n]["weapon"] = game_files_weapon.WEAPONS[tables["types"][as_played(n)][1]]
            data[n]["from"] = {}
            for weapon, x in begins_with(n).items():
                known = [name for name in x["pieces"] if name in data[n]["starts"]]
                if not known:
                    print("   A START THAT IS NOT IN THE DATA", n, name_of(n), weapon, x)
                data[n]["from"][weapon] = {"start": (known or [first_piece(n)])[0], **({x["how"]: True} if x["how"] else {}), **({"behind": behind[weapon][n]} if n in behind[weapon] else {})}

    def print_weapons():
        """What the files say twice and does not agree, and how many pairs of skills with a wait between them cannot be used."""
        count, pairs, own = collections.Counter(), collections.Counter(), [n for n in damaging if plays_with(n, data, numbers_of(n)) is None]
        left = lambda n, weapon: weapon if (end := data[n]["starts"][data[n]["from"][weapon]["start"]].get("ends", "back")) == "back" else end  # noqa: E731
        for n in own:
            those = data[n]["from"]
            count["both" if len(those) == 2 else f"{next(iter(those))} only" if those else "after another skill only"] += 1
            count["both, thanks to a Quick Slot"] += len(those) == 2 and any("slot" in x for x in those.values())
            for weapon, x in those.items():
                count[f"{weapon} moving"] += "moving" in x
                if "moving" not in x and "slot" not in x and weapon not in game_files_weapon.allowed(allowed_in[n]):
                    print("   ITS KEYS WORK WITH A WEAPON ITS LIST FORBIDS", n, name_of(n), weapon, allowed_in[n])
            for weapon in {left(n, weapon) for weapon in those}:
                for m in own:
                    if data[m]["from"]:
                        pairs["all"] += 1
                        pairs["wrong"] += weapon not in data[m]["from"]
                        pairs["wrong, though it fits a Quick Slot"] += weapon not in data[m]["from"] and (m in quick_only or game_files_starts.fits_slot(data[m]))
        for n in damaging:
            PLAYER["begins"] = begins.get(n, {})
            for first, v in data[n]["starts"].items():
                pieces = [p for p in route(chart, first) if not is_wait(p.name)]
                out = [weapon for p in pieces for at, weapon in game_files_weapon.shown(p) if at <= last_frame(p)]
                if out and v.get("ends") and v["ends"] != out[-1] and v["ends"] != "back":
                    print("   THE WEAPON SHOWN IS NOT THAT OF THE POSE", n, name_of(n), first, "shown", out[-1], "pose", v["ends"])
        print("weapons", dict(count), "| pairs with a wait", dict(pairs))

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
    # Ways that ask for keys held or pressed; their ways out may lead to starts not seen before.
    while any(v is None or "held" not in v for n in damaging for v in data[n]["starts"].values()):
        fill_held()
    held = {}
    for n in damaging:
        # A skill that loops until a key ends it: the shortest way of its pieces that has a way out.
        if not cuts_of(n, route(chart, first_piece(n))) and not any(v["held"] for v in data[n]["starts"].values()):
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
    while any(v is None or "held" not in v for n in damaging for v in data[n]["starts"].values()):
        fill_held()
    # The Succession form of a skill: its damage, and the way to each attack only it has.
    for n, m in FORMS.items() if spec == "succession" else ():
        if n not in data or not damage_lines(m):
            continue
        PLAYER["begins"] = begins.get(n, {})
        own, promised = numbers_of(n) | {m}, collections.Counter()
        for percent, hit, _, times in damage_lines(m):
            promised[percent] += hit * times
        same = [x[:2] for x in damage_lines(m)] == [x[:2] for x in damage_lines(n)]
        count = lambda path: collections.Counter(x for p in path for h in landing(p, own) if h["frame"] <= last_frame(p) and (x := form_percent(h, n)))  # noqa: E731
        inside = {x[0] for x in damage_lines(m)} <= {x[0] for x in damage_lines(n)}
        # Phantasmal Snare: the attacks are those of what it calls, with a version for each spec.
        called = [collections.Counter(f"{x:g}" for h in hits(p) for x in buff_damage(h)) for _, other, _ in [*summons_of(n), *summons_of(m)] for p in other.pieces] if not (same or inside) else []
        by_summon = any(all(c[f"{float(x):g}"] == k for x, k in promised.items()) for c in called)
        paths = [] if same or inside or by_summon else form_paths(n, data[n]["starts"])
        if inside and not same:
            # The same percentages, another number of hits: a piece of its own (Lahn's Flow: Pendulum Kick, 3 in place of 2).
            paths = [(p,) for p in on_foot if p.package == chart.main and not re.search("_Cool|" + MOVES, p.name, re.I) and count((p,)) == promised]
        met = {percent: sorted({c for path in paths if (c := count(path)[percent])} or {c[f"{float(percent):g}"] for c in called} - {0}) for percent in promised}
        data[n]["form"] = {"no": m, "name": name_of(m), "damage": [[float(x[0]), x[1]] for x in damage_lines(m)], "keys": key_lines(tables["keys"].get(m, "")), "tooltip": other_lines(m), "hits_found": met,
                           "hits_check": "same damage" if same else "same, by its summon" if by_summon else "attacks of the skill itself" if inside and not paths else "same" if any(count(path) == promised for path in paths) else "same, line by line" if all(promised[p] in met[p] for p in promised) else "not explained" if paths else "no attack found"}
        if data[n]["form"]["hits_check"].startswith("same") and data[n].get("hits_check", "").startswith("NO"):
            data[n]["hits_check"] = "as its Succession form"
        print("   form", n, name_of(n), "->", m, name_of(m), damage_lines(m), data[n]["form"]["hits_check"], met)
        if paths:
            path = min(paths, key=lambda path: (count(path) != promised, len(path)))
            path = path[:-1] + tuple(p for p in route(chart, path[-1].name) if p not in path[:-1])
            data[n]["form"].update(pieces=[dict(name=p.name, **piece_data(p, own, state, n)) for p, state in zip(path, states(path, own)) if not is_wait(p.name)], cuts=cuts_of(n, path, own), **weapon_left(n, path, own))
            fill_starts()
    while any(v is None or "held" not in v for n in damaging for v in data[n]["starts"].values()):
        fill_held()
    fill_factors()
    choices = [[s["no"] for s in c["skills"]] for c in CHOICES.get(f"{result['class'].lower().replace(' ', '-')}-{spec}", [])]
    print("shared keys", game_files_starts.add_behind(chart, CLASS, data, damaging, as_played, quick_only, choices, begins))
    if by_weapon:
        weapon_fields()
        print_weapons()
    else:
        for n, how in game_files_starts.begins(data, damaging, quick_only, how_with[None]).items():
            data[n]["begins"] = how
        standing = [n for n in damaging if n not in quick_only and not game_files_starts.fits_slot(data[n]) and "begins" not in data[n]]
        for n, those in game_files_starts.behind_standing(chart, CLASS, data, damaging, as_played, poses, choices, begins, standing).items():
            data[n]["behind"] = those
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
        elsewhere, versions, single = False, False, False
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
            single = False
            if not elsewhere and not versions:  # last, what one enemy can be hit by
                PLAYER["one enemy"] = True
                for ways_in in (data[n]["starts"], dict.fromkeys(others)):
                    alone = by_line(n, ways_in)
                    if alone[0] != "no":
                        again, single = alone, True
                        break
                PLAYER["one enemy"] = False
            AGAIN.clear()
            if single:
                verdict, seen, by_summon = again
            elif elsewhere or versions or not any(seen.values()):
                verdict, seen, by_summon = again
        if least in found.values():
            how = "same"
        elif least in ways or most in ways:
            how = "same, with a key held or pressed" if least in ways else "same, with every max used"
        elif verdict != "no":
            how = {"sum": "same, line by line", "max": "within the tooltip's max", "alone": "each tooltip line alone"}[verdict]
            how += (", by its summon" if by_summon else "") + (", with a buff on" if buffed else ", over all its pieces" if elsewhere else ", over all its versions" if versions else ", on one enemy" if single else "")
        else:
            how = "NOT EXPLAINED" if any(seen.values()) else "NO ATTACK FOUND"
        shown = [x["held"] if x["held"] and x["held"]["better"] else x for x in data[n]["starts"].values()]
        landed = [[h for p in x["pieces"] for h in p.get("hits", []) if h["frame"] <= p["end"]] for x in shown]
        if n in LENT:
            totals = {len([h for h in x if not h.get("extra")]) for x in landed}
            how = "same" if least in totals else "within the tooltip's max" if any(least < x <= most for x in totals) else "other hits than the tooltip's"
            data[n]["damage"] = [[x, count] for x, count in collections.Counter(h["percent"][0] for h in landed[0] if not h.get("extra")).items()]
            data[n]["tooltip_hits"] = sum(x[1] for x in data[n]["damage"])
        out = max((exploding.get(p["name"], 0) for x in shown for p in x["pieces"]), default=0)
        if out and least * out in map(len, landed):  # the tooltip has the hits of one: "x2 per Blade of Darkness"
            how, data[n]["damage"] = "same", [[float(x[0]), x[1] * x[3] * out] for x in damage_lines(n)]
        if any(h.get("extra") for x in landed for h in x) and "on one enemy" not in how and "NO" not in how:
            how += ", on one enemy"  # extra attacks never reach the enemy the others hit
        if n in held:
            path, cuts = held[n]
            if left := weapon_left(n, path):
                data[n]["continues_ends"] = left["ends"]
            data[n]["continues"], data[n]["continues_cuts"] = {p.name: piece_data(p, own, state) for p, state in zip(path, states(path, own)) if not is_wait(p.name)}, cuts
        summoned = [{"character": k, "pieces": [piece_data(p, own) for p in other.pieces if landing(p, own)]} for k, other, _ in summons_of(n)]
        if any(x["pieces"] for x in summoned):
            data[n]["summons"] = [x for x in summoned if x["pieces"]]
            # What a summon does counts in full, so a line with a "max" counts at its most (Toxic Flood: x1, max 23 hits).
            data[n]["damage"] = [[float(x[0]), top] for x, top, use in zip(damage_lines(n), hit_max(n), in_one_use(n), strict=True) if use]
        elif borrowed(n) in own and n not in LENT and "directions" not in " ".join(tooltip(S[n, 1]["script"], LINES)) and least < sum(top * x[3] for x, top in zip(damage_lines(n), hit_max(n), strict=True)) == max(map(len, landed)):
            # The attacks have another skill's number, so the damage counts by the tooltip, in full. All of them land: a line with a "max"
            # counts at its most (Accel: Royal Fencing: Fleche: 4125% x1, max 9 hits, and 9 attacks).
            data[n]["damage"] = [[float(x[0]), top] for x, top in zip(damage_lines(n), hit_max(n), strict=True)]
        if "NO" in how:
            data[n]["hits_found"] = seen
        data[n]["hits_check"] = how
        if n not in LENT and "summons" not in data[n] and borrowed(n) not in own and "NO" not in how and "on one enemy" not in how:
            data[n].update(line_facts(n, data[n], landed))
        if parent := plays_with(n, data, own):
            data[n]["part_of"] = parent
        if borrowed(n) in own:
            data[n]["hits_under"] = borrowed(n)
        # Its stronger versions: how often each of their percentages is met in one piece.
        for m in sorted({m for p in on_foot for h in hits(p) if h["skill"] == n and is_attack(h) and (m := version_of(h))}):
            pieces = [collections.Counter(percent_of(h, n) for h in hits(p) if h["skill"] == n and is_attack(h) and version_of(h) == m) for p in on_foot]
            seen = {percent: sorted({c[percent] for c in pieces} - {0}) for percent in dict.fromkeys(x[0] for x in damage_lines(m))}
            stronger.add(m)
            data[n].setdefault("versions", {})[m] = {"name": name_of(m), "cooldown": S[m, 1]["cooldown_ms"] / 1000, "damage": [[float(x[0]), x[1]] for x in damage_lines(m)], "hits_found": seen,
                                                     **({"crit": critical(m), "tooltip": other_lines(m), "ranks": sorted(set(RANKS.get(m, [])) - {m} - {k for d in data for k in RANKS.get(d, [d])})} if game_files_lib.ALWAYS_UP else {})}
        tally[how] += 1
        print("  ", n, name_of(n), "| tooltip", least, "| found", {k[3:]: (found[k], full[k]) for k in list(found)[:4]}, "|", how, seen if "NO" in how or "alone" in how else "")
    result["called"][spec] = {m: d for m, d in result["called"][spec].items() if m not in stronger}
    # Nothing is left out without a word: every skill of the windows that is not in the data, with the reason, and every
    # number the class's attacks have that no skill of the class accounts for.
    gone = {n: why_not(n, spec, data) for n in sorted(WINDOW) if (n, 1) in S and n not in data and n not in result["called"][spec]}
    result.setdefault("left_out", {})[spec] = {n: {"name": name_of(n), "why": why, **({"damage": True} if damage_lines(n) else {})} for n, why in gone.items()}
    counted = {k for n in data for k in numbers_of(n)} | set(LAST) | {h for d in data.values() for h in d.get("versions", {})} | set(FORMS.values()) | ADDED | set(result["called"][spec])
    strange = collections.Counter(h["skill"] for p in on_foot if not re.search("MOVIE|Party", p.name, re.I) for h in hits(p) if is_attack(h) and h["line"] != 255 and h["skill"] not in counted)
    result.setdefault("attacks_without_skill", {})[spec] = {n: {"name": name_of(n) if (n, 1) in S else None, "attacks": k, **({"other_class": True} if n in IN_WINDOWS and n not in LAST else {})} for n, k in sorted(strange.items())}
    print(f"left out: {dict(collections.Counter(re.sub(' [0-9].*', '', x) for x in gone.values()))}; attacks without a skill: {[(n, x['name'], x['attacks']) for n, x in result['attacks_without_skill'][spec].items() if 'other_class' not in x]}")
    if spec == "succession":
        result["removed"] = {m: {"name": name_of(m), "of": n, "why": "no skill points to it", "damage": [[float(x[0]), x[1]] for x in damage_lines(m)], "cooldown": S[m, 1]["cooldown_ms"] / 1000,
                                 "attacks": sum(h["skill"] == m and is_attack(h) for p in chart.pieces for h in hits(p)), "keys": key_lines(tables["keys"].get(m, "")), "tooltip": other_lines(m)} for m, n in REMOVED.items()}
        print("REMOVED FROM THE GAME, by their missing link", [(m, x["name"], x["damage"], x["attacks"]) for m, x in result["removed"].items()])
    print("IN NO WINDOW, AND NO SKILL POINTS TO IT", [(n, name_of(n)) for n in data if n not in IN_WINDOWS and n not in LINKED])
    print("LEFT OUT WITHOUT A REASON", [(n, name_of(n)) for n, why in gone.items() if why == "UNEXPLAINED"])
    print(f"{spec}: {dict(tally)} of {len(damaging)}")


# Our own names in place of the file's: a skill's starts are a, b, c... and its
# pieces 1, 2, 3...
for data in result["specs"].values():
    letters = {(n, first): chr(97 + i) if i < 26 else "a" + chr(71 + i) for n, d in data.items() for i, first in enumerate(d["starts"])}
    for n, d in data.items():
        ids = {}
        name_piece = lambda x: ids.setdefault(x, str(len(ids) + 1))  # noqa: E731
        shown = {}
        named = lambda m, v: [v[0], v[1], letters.get((m, v[2]), "a"), *v[3:]]  # noqa: E731
        letter = lambda all_cuts: {m: {k: v if k == "behind" else [named(m, x) for x in v] if k == "between" else named(m, v) for k, v in c.items()} for m, c in all_cuts.items()}  # noqa: E731,B023
        for first, start in d["starts"].items():
            for p in start["pieces"]:
                p["id"] = name_piece(p.pop("name"))
            shown[letters[n, first]] = {**start, "cuts": letter(start["cuts"])}
            shown[letters[n, first]].pop("held", None)
            if held := start.get("held"):
                for p in held["pieces"]:
                    p["id"] = name_piece(p.pop("name"))
                shown[letters[n, first]]["held"] = {**held, "cuts": letter(held["cuts"])}
        d["starts"] = shown
        for x in d.get("from", {}).values():
            x["start"] = letters[n, x["start"]]
        if "continues" in d:
            d["continues_cuts"] = letter(d["continues_cuts"])
            d["continues"] = [dict(id=name_piece(k), **v) for k, v in d["continues"].items()]
        if "pieces" in d.get("form", {}):
            d["form"]["cuts"] = letter(d["form"]["cuts"])
            d["form"]["pieces"] = [dict(id=name_piece(p.pop("name")), **p) for p in d["form"]["pieces"]]
        for p in [p for v in shown.values() for p in v["pieces"] + v.get("held", {}).get("pieces", [])] + d.get("continues", []) + d.get("form", {}).get("pieces", []):
            if "branches" in p:
                p["branches"] = sorted(ids[b] for b in p["branches"] if b in ids)
                if not p["branches"]:
                    del p["branches"]
with target.open("w", encoding="utf-8", newline="\n") as out:
    used = {h["skill"] for data in result["specs"].values() for d in data.values() for p in [p for s in d["starts"].values() for p in s["pieces"] + s.get("held", {}).get("pieces", [])] + d.get("continues", []) + d.get("form", {}).get("pieces", []) for h in p.get("passive_hits", [])}
    if used:
        result["passives"] = {m: {"name": name_of(m), "damage": [[float(x[0]), x[1]] for x in damage_lines(m)]} for m in sorted(used)}
    top = {k: v for k, v in result.items() if k != "specs" and (k != "called" or any(v.values()))}
    out.write(json.dumps(top)[:-1] + ', "specs": {')
    for i, (spec, data) in enumerate(result["specs"].items()):
        out.write(("," if i else "") + f'\n"{spec}": {{\n' + ",\n".join(f'"{n}": ' + json.dumps(d, separators=(",", ":")) for n, d in data.items()) + "\n}")
    out.write("}}\n")
