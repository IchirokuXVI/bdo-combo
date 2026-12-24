"""Worked examples of the time rule, from the pieces of game-skills.json (research code).

What it is for: the table "Worked examples from game-skills.json" of
docs/research/game-files/timing.md. The app works out the same times in
TypeScript; its port of the rule is tested against these figures.

The rule is `time_to` of game_files_lib.py, read through the JSON pieces as
attack_speed_scaling.py does. The variant is the plain rule of timing.md:
  - no hit freeze (`stops` off): hits do not lengthen a skill;
  - `lands` off: no speed change is lost to a hit's freeze, since
    game-skills.json does not hold the freeze times that would say which;
  - nothing added per piece (the half frame of check-ninja.md is not in it).
Time to a cut [piece, frame, ...] = every piece before `piece` played to its
`end`, then that piece from its `start` to `frame`. A cut whose piece is the
number of pieces is made after the last piece: the time to the end. Time to the
end = every piece played to its `end`. All in 60ths of a second.

How to run (standard library only), from any folder:
    python scripts/research/game_skills_times.py
    python scripts/research/game_skills_times.py hashashin-succession 5493 a 5523   # one start into one skill
"""
import json
import sys
from pathlib import Path

sys.dont_write_bytecode = True  # leaves no file behind
import game_files_lib as lib  # noqa: E402

RESEARCH = Path(__file__).resolve().parents[2] / 'docs/research'
# The JSON already holds plain numbers and no conditions.
lib.f32 = lambda value, at=0: value[at] if isinstance(value, dict) else value
lib.gated = lambda sets: False
SPEEDS = (0, 20, 55)  # attack speed bonus, percent
# class and spec, skill, start, the skill it is cut into
EXAMPLES = [('hashashin-succession', '5493', 'a', '5523'),
            ('dark-knight-awakening', '2402', 'a', '2377'),
            ('valkyrie-awakening', '1971', 'a', '1954'),
            ('warrior-awakening', '1762', 'a', '1138')]


class Piece:
    """What time_to needs of a piece of game-skills.json."""

    def __init__(self, piece):
        self.start, self.speed, self.speed_kind = piece['start'], piece['speed'], 0 if piece['scales'] else 3
        events = []
        for c in piece.get('changes', []):
            if 'speed' in c:
                events.append((0, c['frame'], 0x19, 0, {0: c['speed'], 1: c['seconds']}, 0))
            else:
                events.append((0, c['frame'], 0x2B, 0, {0: {0: c['slow_seconds'], 4: c['slow_rate']}}, 0))
        self.events = lambda: events


def time_at(pieces, index, frame, percent):
    """60ths of a second from the start of a route to `frame` of piece `index`; index = len(pieces): to the end."""
    done = sum(lib.time_to(Piece(p), p['end'], percent / 100) for p in pieces[:index])
    return done + (lib.time_to(Piece(pieces[index]), frame, percent / 100) if index < len(pieces) else 0.0)


def example(folder, number, start, other):
    file = json.loads((RESEARCH / folder / 'game-skills.json').read_text(encoding='utf-8'))
    skill, into = file['skills'][number], file['skills'][other]
    route = skill['starts'][start]
    cut = route['cuts'][other]
    cut = cut.get('both') or cut.get('after_hits') or cut['early']
    marks = sorted({w for p in route['pieces'] for w, on in (
        ('a piece attack speed does not change', not p['scales']),
        ('a speed change', any('speed' in c for c in p.get('changes', []))),
        ('slow motion', any('slow_rate' in c for c in p.get('changes', [])))) if on})
    title = f"{file['class']} {file['spec']}, {number} {skill['name']}, start `{start}`"
    rows = [(f"cut into {other} {into['name']}: piece {cut[0]}, frame {cut[1]}", [time_at(route['pieces'], cut[0], cut[1], s) for s in SPEEDS]),
            ('its end', [time_at(route['pieces'], len(route['pieces']), 0, s) for s in SPEEDS])]
    return title, len(route['pieces']), marks, rows, file['client']


if __name__ == '__main__':
    wanted = [tuple(sys.argv[1:5])] if len(sys.argv) > 4 else EXAMPLES
    print('| skill | pieces | has | to | ' + ' | '.join(f'+{s}%' for s in SPEEDS) + ' |')
    print('|---|---|---|---|' + '---|' * len(SPEEDS))
    clients = set()
    for row in wanted:
        title, count, marks, rows, client = example(*row)
        clients.add(client)
        for to, times in rows:
            print(f"| {title} | {count} | {', '.join(marks)} | {to} | " + ' | '.join(f'{t:.3f}' for t in times) + ' |')
    print(f"\nClient {', '.join(map(str, sorted(clients)))}. 60ths of a second. Plain rule: no hit freeze, no lost speed change, nothing added per piece.")
