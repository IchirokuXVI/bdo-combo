"""Write docs/research/game-files/choices.json: the skills of which a character can learn only one (research code).

What it is for: decision 0066. The game's files say it in two places:
  the table of the Rabam skills (skillfusionslotlist.bss): three slots of two skills for each class
  the tooltip line "Skills you cannot learn after learning this skill: [...]"
A Prime or Absolute that names the skill it replaces is no choice, so only skills of one kind count:
two Primes, two "Core:" skills, or two others (Seraph's Sacramentum and Purgatum).
game_skills_build.py puts the choices of each class and spec into its game-skills.json.

How to run, with the cache folder of game_files_tables.py (it holds tables.pickle):
    python scripts/research/game_files_choices.py <cache folder>
"""
import json
import pickle
import re
import sys
from pathlib import Path

from game_skills_build import GAME, specs

tables = pickle.loads((Path(sys.argv[1]) / 'tables.pickle').read_bytes())
TEXT, SKILLS = tables['text'], tables['skills']
LINE = re.compile(r'skills? you cannot learn after learning (?:this|the) skill: *\n?(.+)', re.I)


def plain(text):
    return re.sub(r'<[^>]+>', '', text or '').strip()


def name(number):
    return plain(TEXT.get((10, number, 0, 0, 0)))


def bare(text):
    """The name without its rank: the lines give no rank, or that of the first one."""
    return re.sub(' [IVX]+$', '', plain(text))


def kind(text):
    return next((k for k, start in (('prime', 'Prime: '), ('core', 'Core: '), ('absolute', 'Absolute: ')) if text.startswith(start)), 'other')


def rabam(number):
    """The three slots of a class. The table lists them in order, two skills each, and each slot opens at one level."""
    listed = [ranks[-1] for _, ranks in tables['windows'][number, 'enhanced']]
    slots = [listed[i:i + 2] for i in range(0, len(listed), 2)]
    if len(slots) != 3 or any(len(s) != 2 or SKILLS[s[0], 1]['char_level'] != SKILLS[s[1], 1]['char_level'] for s in slots):
        raise SystemExit(f'class {number}: the Rabam skills are not three slots of two')
    return [('rabam', s) for s in slots]


def stated(number):
    """The choices the tooltips state: skills of one kind that name each other, joined."""
    last, named = {}, {}
    for part in ('combat', 'awakening'):
        for _, ranks in tables['windows'].get((number, part), []):
            last[bare(name(ranks[-1]))] = ranks[-1]
            for n in ranks:
                for k in range(4):
                    for line in LINE.findall(plain(TEXT.get((10, n, 0, 0, k)))):
                        named.setdefault(bare(name(n)), set()).update(bare(x) for x in re.findall(r'\[([^\]]+)\]', line))
    pairs = {frozenset((a, b)) for a, others in named.items() for b in others if a != b and b in last and kind(a) == kind(b) != 'absolute'}
    out = []
    while pairs:
        group = set(pairs.pop())
        while more := {p for p in pairs if p & group}:
            group |= set().union(*more)
            pairs -= more
        out.append((kind(next(iter(group))), sorted(last[g] for g in group)))
    return sorted(out, key=lambda c: c[1])


numbers = {TEXT.get((21, c, 0, 0, 0)): c for c, part in tables['windows'] if part == 'enhanced'}
made, clients, checked = {}, set(), set()
for folder, _, data, spec, _ in specs():
    clients.add(data['client'])
    checked.add(data['checked'])
    number = numbers[data['class']]
    # A Prime is learned in Succession only, a core never there.
    kept = [(k, s) for k, s in stated(number) if k == 'other' or (k == 'prime') == (spec == 'succession')]
    made[folder] = [{'kind': k, 'skills': [{'no': n, 'name': name(n)} for n in s]} for k, s in [*rabam(number), *kept]]
if len(clients) != 1:
    raise SystemExit(f'the data files are of more than one client: {sorted(clients)}')
rows = ',\n'.join(f'{json.dumps(f)}:{json.dumps(c, ensure_ascii=False, separators=(",", ":"))}' for f, c in sorted(made.items()))
head = json.dumps({'client': clients.pop(), 'checked': max(checked), 'region': 'NA/EU'})[:-1]
(GAME / 'choices.json').write_text(f'{head}, "choices": {{\n{rows}\n}}}}\n', encoding='utf-8', newline='\n')
print(f'{len(made)} classes and specs, {sum(map(len, made.values()))} choices')
