"""How many fragments of a Martial Spirit Shard each hit of Striker's skills gives, and which skills take a shard (research code).

What it is for: 10 fragments are a shard, and 30 the most. The tooltips name no amount; the game's files do, in one of two places:
  - the settings of an action piece: whole numbers of 2 bytes from 0x66, WP and then fragments for each hit, one that is
    none left out. The last one is the fragments: for a skill whose tooltip gives WP too, "Recover 80 WP per hit" is the first;
  - an event of type 88 after each attack: 4 bytes of amount, then the kind (0 HP, 1 WP, 3 fragments). An attack is there once
    for each level of the skill, and so are its events: only one of them counts.
What a skill takes is an attack event on the player himself with skill 2481 and its first buff (type 85, -10).
In Succession five skills go on into Prime: Discharge Energy (5330) by themselves, before another skill can cut them: its
fragments are counted with their last hit, as its attacks are `passive_hits` in our data, which fill no shards.
The owner's tests in the game (2026-12-29) agree: docs/research/striker-succession/mechanics.md, "Martial Spirit Shards".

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
    if '--check' in sys.argv:
        print('Something differs.' if wrong else 'class-mechanics.json has what the files say.')
        sys.exit(bool(wrong))
    print('## take a shard')
    for name, p in pieces.items():
        if takes(p):
            print(name, p.skill or '', attack_frames(p), sorted({h['skill'] for h in lib.hits(p) if lib.is_attack(h)}))


if __name__ == '__main__':
    main()
