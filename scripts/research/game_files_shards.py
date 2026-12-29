"""How many fragments of a Martial Spirit Shard each hit of Striker's and Mystic's skills gives, and which skills take a shard (research code).

What it is for: 10 fragments are a shard, and 30 the most. The tooltips name no amount; the game's files do, in one of two places:
  - the settings of an action piece: whole numbers of 2 bytes from 0x66, WP and then fragments for each hit, one that is
    none left out. The last one is the fragments: for a skill whose tooltip gives WP too, "Recover 80 WP per hit" is the first;
  - an event of type 88 after each attack: 4 bytes of amount, then the kind (0 HP, 1 WP, 3 fragments). An attack is there once
    for each level of the skill, and so are its events: only one of them counts.
What a skill takes is an attack event on the player himself with skill 2481 and its first buff (type 85, -10).
In Succession five skills go on into Prime: Discharge Energy (5330) by themselves, before another skill can cut them: its
fragments are counted with their last hit, as its attacks are `passive_hits` in our data, which fill no shards.
The owner's tests in the game (2026-12-29) agree: docs/research/striker-succession/mechanics.md, "Martial Spirit Shards".

Mystic has both places at once, and they add up: her tooltips say "Recovers additional Martial Spirits per attack when
comboing more than a certain number of times". The settings are what a hit always gives. The events ask for the variable
PowerUPskill to be 2 or more. Each Succession skill adds 1 to it as it begins, and a wait, a run or the end of a dodge sets
it to 0: so a skill gives the second amount too when one of these skills came before it with no wait since. We call that the row.
Outside Succession the events and the adding ask for Mystic's Force (5373), so only the settings count.
What she takes is an attack event on herself whose buff is of type 85: skill 2672 slot 0 (-10), 1 (-30) or 6 (-20), or the
skill's own (5404, 5406, 5408: -30). --check compares what her hits give; what she takes is only listed, as most of these
pieces name no skill: compare that with class-mechanics.json by eye.

How to run (standard library only), with the cache folder of game_files_tables.py:
    python scripts/research/game_files_shards.py <cache folder>            # the table
    python scripts/research/game_files_shards.py <cache folder> --check    # exit 1 when class-mechanics.json says otherwise
"""
import json
import re
import struct
import sys
from pathlib import Path

import game_files_lib as lib

RESEARCH = Path(__file__).resolve().parents[2] / 'docs/research'
MYSTIC, FORCE, ROW, SHARDS_OF_2672 = 23, 5373, 'PowerUPskill', {0: 10, 1: 30, 6: 20}
STRIKER, LEARNED_DISCHARGE, SHARD_SKILL, FRAGMENTS = 19, b'\x11\x00\x00\x00' + struct.pack('<I', 5330), 2481, 3


def packed(piece):
    """The fragments of each hit in the piece's settings, or None. A single number is them only where the piece has no WP."""
    found = [x for x in struct.unpack_from('<5h', piece.params, 0x66) if x]
    return found[-1] if found else None


def per_frame(piece):
    """{frame: fragments of one hit}"""
    out = {}
    for _, at, kind, _, fields, _ in piece.events():
        if kind == 88 and fields[0][4] == FRAGMENTS:
            out[round(at, 1)] = struct.unpack_from('<i', fields[0])[0]
    return out


def of_hit(piece, frame):
    return per_frame(piece).get(round(frame, 1), packed(piece) or 0)


def attack_frames(piece):
    """The frames of the attacks: one for each time, not for each level."""
    return sorted({round(h['frame'], 1) for h in lib.hits(piece) if lib.is_attack(h)})


def takes(piece):
    return any(h['skill'] == SHARD_SKILL and h['flags'] & 1 and 0 in h['slots'] for h in lib.hits(piece))


def discharge(piece, pieces):
    """The fragments of Discharge Energy, when the piece goes on into it."""
    for _, _, name, (short, wide), _ in lib.transitions(piece):
        if not short and len(wide) == 1 and wide[0].startswith(LEARNED_DISCHARGE) and name.endswith(('_Power', '_Power2')):
            return sum(of_hit(pieces[name], at) for at in attack_frames(pieces[name]))
    return 0


# Copies that our data does not read: films, those on a mount and those for a use on cooldown.
COPY = re.compile(r'movie|move_|jordine|party|_F?M(_|$)|_Cool', re.I)
# The version of a skill that takes a shard: another piece with the same frames.
WITH_SHARD = re.compile(r'_Full|_Jin', re.I)


def match(piece, pieces, own, prime):
    """The action pieces that a piece of our data can be: those with its frames, for a skill of `own`. Of a piece and its
    Prime version the one of the spec, and of a skill with a version that takes a shard the plain one."""
    frames = {round(h['frame'], 1) for h in piece['hits']}
    found = [p for n, p in pieces.items() if not COPY.search(n) and p.start == piece['start'] and abs(p.speed - piece['speed']) < 1e-6
             and frames <= {round(h['frame'], 1) for h in lib.hits(p) if lib.is_attack(h) and (h['skill'] in own or p.skill in own)}]
    found = [p for p in found if p.name.startswith('BT_UP_') == prime] or found
    return [p for p in found if not (WITH_SHARD.search(p.name) and takes_first(p, pieces))] or found


def takes_first(piece, pieces):
    """Whether the piece, or one that leads into it, takes a shard."""
    return takes(piece) or any(takes(p) and piece.name in {name for _, _, name, _, _ in lib.transitions(p)} for p in pieces.values())


def table(spec, pieces):
    """{skill: {start: fragments of each hit}}, and what could not be told."""
    skills = json.loads((RESEARCH / spec / 'game-skills.json').read_text('utf-8'))['skills']
    out, unclear = {}, []
    for number, skill in skills.items():
        # `also` is the other way a start can play, as with its key held.
        ways = [(start, way) for start, way in skill['starts'].items()]
        ways += [(f'{start} also', way['also']) for start, way in ways if 'also' in way]
        for start, way in ways:
            amounts, own = [], {int(number), *skill.get('damage_of', [])}
            for piece in way['pieces']:
                if not piece.get('hits'):
                    continue
                found = match(piece, pieces, own, spec.endswith('succession'))
                of = {(tuple(of_hit(p, h['frame']) for h in piece['hits']), discharge(p, pieces) if spec.endswith('succession') else 0) for p in found}
                if len(of) != 1:
                    unclear.append((number, skill['name'], start, sorted(p.name for p in found), sorted(of)))
                    continue
                [(hits, more)] = of
                amounts += [*hits[:-1], hits[-1] + more]
            if amounts:
                out.setdefault(number, {'name': skill['name']})[start] = amounts
    return out, unclear


# ---- Mystic

def always(piece, frame):
    """What a hit gives with no row: an event for each level of the skill counts once, and a lone setting above 10 is WP."""
    events = [(at, f[0]) for _, at, kind, sets, f, _ in piece.events() if kind == 88 and f[0][4] == FRAGMENTS and not asks_row(sets)]
    given = [struct.unpack_from('<i', f)[0] for at, f in events if round(at, 1) == frame]
    found = [x for x in struct.unpack_from('<5h', piece.params, 0x66) if x]
    return max(given) if given else found[-1] if len(found) > 1 or found and found[0] <= 10 else 0


def asks_row(sets):
    return any(c[0] == 5 and lib.unpack(c)[1] == ROW_HASH for _, wide in sets for c in wide)


def asks_force(sets):
    return any(c[0] == 17 and lib.unpack(c)[1] == FORCE for _, wide in sets for c in wide)


ROW_HASH = 3632488785  # PowerUPskill, by ascii_key_hash of BDO PAZ Browser


def in_row(piece, frame, prime):
    """What a hit gives more in a row: once for each level of the skill, so only one counts."""
    return max((struct.unpack_from('<i', f[0])[0] for _, at, kind, sets, f, _ in piece.events() if kind == 88 and f[0][4] == FRAGMENTS
                and round(at, 1) == frame and asks_row(sets) and (prime or not asks_force(sets))), default=0)


def adds(piece, prime):
    """The frames at which the piece adds 1 to the row."""
    return [at for _, at, kind, sets, f, _ in piece.events() if kind == 0x1C and f[0] == ROW and lib.u32(f[1]) == 1 and (prime or not asks_force(sets))]


def could_be(piece, pieces, own):
    """The action pieces that a piece of our data can be, those of a wait or a start with no hits included."""
    frames = {round(h['frame'], 1) for h in piece.get('hits', [])}
    return [n for n, p in pieces.items() if not COPY.search(n) and p.start == piece['start'] and abs(p.speed - piece['speed']) < 1e-6 and (
        not frames or frames <= {round(h['frame'], 1) for h in lib.hits(p) if lib.is_attack(h) and (h['skill'] in own or p.skill in own)})]


def routes(way, pieces, own):
    """The rows of action pieces that lead into one another and can be this way of a start."""
    first, *rest = [could_be(piece, pieces, own) for piece in way['pieces']]
    out = [[n] for n in [n for n in first if pieces[n].skill in own] or first]
    for names in rest:
        out = [[*r, n] for r in out for n in names if n in {t[2] for t in lib.transitions(pieces[r[-1]])}]
    return out


def played(way, route, pieces, prime):
    """(what each hit always gives, what it gives in a row, whether the use adds to the row).

    A use adds 1 as it begins, so the row is at 2 for its hits only when it was at 1 before."""
    plain, row, added = [], [], False
    for piece, name in zip(way['pieces'], route):
        p = pieces[name]
        for h in piece.get('hits', []):
            at = round(h['frame'], 1)
            begun = added or any(a <= h['frame'] for a in adds(p, prime))
            plain.append(always(p, at))
            row.append(always(p, at) + (in_row(p, at, prime) if begun else 0))
        added = added or bool(adds(p, prime))
    return tuple(plain), tuple(row), added


def mystic(spec, pieces):
    """{(skill, start): (always, in a row, adds to the row)}, the longer of the two ways of a start, and what could not be told:
    of that the least counts."""
    skills = json.loads((RESEARCH / spec / 'game-skills.json').read_text('utf-8'))['skills']
    prime, out, unclear = spec.endswith('succession'), {}, []
    for number, skill in skills.items():
        own = {int(number), *skill.get('damage_of', [])}
        for start, way in skill['starts'].items():
            ways = [w for w in (way, way.get('also')) if w and any(p.get('hits') for p in w['pieces'])]
            found = [routes(w, pieces, own) for w in ways]
            # Both ways of a start begin with the same piece, which tells the weapon.
            shared = set.intersection(*({r[0] for r in f} for f in found)) if found else set()
            results = []
            for w, all_routes in zip(ways, found):
                rs = [r for r in all_routes if r[0] in shared] or all_routes
                # Succession's own version of a skill, else the one with the main weapon; Awakening never has Succession's.
                rs = [r for r in rs if prime and all(n.startswith('BT_UP_') for n in r)] \
                    or [r for r in rs if not r[0].startswith(('BT_UP_', 'BT_ARO_') if prime else 'BT_UP_')] or rs
                if not rs:  # no row of pieces: each piece by itself, in the version of the spec
                    names = [could_be(p, pieces, own) for p in w['pieces']]
                    names = [[n for n in ns if n.startswith('BT_UP_') == prime and (pieces[n].skill in own or i)] or ns for i, ns in enumerate(names)]
                    rs = [[ns[i % len(ns)] for ns in names] for i in range(max(map(len, names)))] if all(names) else []
                results.append({played(w, r, pieces, prime) for r in rs})
            if not results:
                continue
            if any(len(r) != 1 for r in results):
                unclear.append((number, skill['name'], start, [sorted(r) for r in results]))
            results = [min(r) for r in results if r]
            if not results:
                continue
            best = max(results, key=lambda r: len(r[0]))
            if any(best[i][:len(r[i])] != r[i] for r in results for i in (0, 1)):
                unclear.append((number, skill['name'], start, 'the two ways differ', results))
            out[number, start] = best
    return out, unclear


def given_by_ours(spec_data, number, start, hits, row):
    """What class-mechanics.json gives for each of so many hits of this start."""
    out = [0] * hits
    for g in spec_data['gives']:
        if g['state'] != 'shards' or g.get('on') != 'each-hit' or int(number) not in g['skills'] or start not in g.get('starts', [start]):
            continue
        if row and 'row' in g.get('without', []) or not row and 'row' in g.get('with', {}):
            continue
        amount = g.get('amount', 1)
        out = [a + (amount if type(amount) is int else amount[min(i, len(amount) - 1)]) for i, a in enumerate(out)]
    return tuple(out)


def check_mystic(spec, pieces):
    """The number of starts for which class-mechanics.json does not have what the files say."""
    ours, wrong = json.loads((RESEARCH / 'damage/class-mechanics.json').read_text('utf-8'))['specs'][spec], 0
    prime, rows = spec.endswith('succession'), mystic(spec, pieces)[0]
    for (number, start), (plain, row, more) in rows.items():
        theirs = [('always', plain, given_by_ours(ours, number, start, len(plain), False))]
        if prime:
            adding = any(g['state'] == 'row' and int(number) in g['skills'] and start in g.get('starts', [start]) for g in ours['gives'])
            theirs += [('in a row', row, given_by_ours(ours, number, start, len(row), True)), ('adds to the row', more, adding)]
        for what, files, app in theirs:
            if files != app:
                wrong += 1
                print(f'{spec} {number} {start}, {what}: class-mechanics.json has {app}, the files {files}')
    return wrong


def taken(piece):
    """How many fragments the piece takes."""
    own = {n: 30 for n in (5404, 5406, 5407, 5408)}
    return max([SHARDS_OF_2672.get(slot, 0) for h in lib.hits(piece) if h['skill'] == 2672 and h['flags'] & 1 for slot in h['slots']]
               + [own.get(h['skill'], 0) for h in lib.hits(piece) if h['flags'] & 1 and {5404: 3}.get(h['skill'], 2) in h['slots']], default=0)


def main_mystic(cache, check):
    chart = lib.Chart(cache, lib.CLASS_FILES[MYSTIC])
    pieces = {}
    for p in chart.pieces:
        if p.package == chart.main:
            pieces.setdefault(p.name, p)
    if check:
        return sum(check_mystic(spec, pieces) for spec in ('mystic-succession', 'mystic-awakening'))
    for spec in ('mystic-succession', 'mystic-awakening'):
        rows, unclear = mystic(spec, pieces)
        print(f'## {spec}: always | in a row | adds to the row')
        for (number, start), (plain, row, more) in rows.items():
            print(number, start, *plain, '|', *row, '|', 'yes' if more else 'no')
        for one in unclear:
            print('UNCLEAR', *one)
    print('## Mystic: take fragments')
    for name, p in pieces.items():
        if taken(p) and not COPY.search(name):
            print(name, p.skill or '', taken(p))
    return 0


def as_amount(starts):
    """What the hits of a skill give, for `amount` of class-mechanics.json: one number, or a list where they differ."""
    lists = sorted((v for k, v in starts.items() if k != 'name'), key=len)
    longest = lists[-1]
    if any(one != longest[:len(one)] for one in lists):
        return {k: v for k, v in starts.items() if k != 'name'}
    return longest[0] if len(set(longest)) == 1 else longest


def main():
    cache = Path(sys.argv[1])
    chart = lib.Chart(cache, lib.CLASS_FILES[STRIKER])
    pieces = {}
    for p in chart.pieces:
        if p.package == chart.main:
            pieces.setdefault(p.name, p)
    wrong = 0
    for spec in ('striker-succession', 'striker-awakening'):
        rows, unclear = table(spec, pieces)
        gives = json.loads((RESEARCH / 'damage/class-mechanics.json').read_text('utf-8'))['specs'][spec]['gives']
        ours = {str(n): g['amount'] for g in gives if g['state'] == 'shards' and g.get('on') == 'each-hit' for n in g['skills']}
        theirs = {n: a for n, row in rows.items() if (a := as_amount(row))}
        if '--check' in sys.argv:
            for n in sorted({*ours, *theirs}):
                if ours.get(n) != theirs.get(n):
                    wrong += 1
                    print(f'{spec} {n}: class-mechanics.json has {ours.get(n)}, the files {theirs.get(n)}')
            continue
        print(f'## {spec}')
        for number, row in rows.items():
            print(number, row['name'], {k: v for k, v in row.items() if k != 'name'})
        for one in unclear:
            print('UNCLEAR', *one)
    wrong += main_mystic(cache, '--check' in sys.argv)
    if '--check' in sys.argv:
        print('Something differs.' if wrong else 'class-mechanics.json has what the files say.')
        sys.exit(bool(wrong))
    print('## Striker: take a shard')
    for name, p in pieces.items():
        if takes(p):
            print(name, p.skill or '', attack_frames(p), sorted({h['skill'] for h in lib.hits(p) if lib.is_attack(h)}))


if __name__ == '__main__':
    main()
