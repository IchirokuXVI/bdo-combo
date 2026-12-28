"""List what the game's files say about the mechanics of one class and spec (research code, plan 28 step 1).

What it is for: the first look at a class for specs/class-mechanics.md. For one folder of docs/research/ it prints
  SKILLS   each skill: number, name, cooldown, whether the game lets it be used on cooldown, keys, damage lines,
           tooltip lines that are not common to every class
  STATES   each buff group or variable that an attack or a way into a skill of the class asks for: who gives it,
           with its time, and who asks for it. "attack" = that hit only comes with (or without) it; "way" = the way
           into that skill needs it
  KEYS     skills with the same first key line: they can hide each other (need N16)
  HOLD     skills whose tooltip or ways in tell a tap from holding the keys (need N18)
  FIRST    skills with damage that nothing starts from standing: no way from the waiting pose and no Quick Slot (need N14)

    python scripts/research/class_mechanics_facts.py <cache folder> <class-spec folder> [SKILLS|STATES|KEYS|HOLD|FIRST ...]

The cache folder is that of game_files_read.py and game_files_tables.py (docs/research/game-files/access.md); it is
only read. A state counts as asked for when a condition names it, whoever the condition is for; nothing here says how
much damage it changes. Standard library only.
"""
import collections
import json
import pickle
import re
import sys
from pathlib import Path

import game_files_lib as lib
from game_files_lib import CLASS_FILES, Chart, describe, hits, is_attack, is_wait, plain, unpack, used_skill

sys.stdout.reconfigure(encoding='utf-8')
CACHE, FOLDER, PARTS = Path(sys.argv[1]), sys.argv[2], sys.argv[3:] or ['SKILLS', 'STATES', 'KEYS', 'HOLD', 'FIRST']
RESEARCH = Path(__file__).resolve().parents[2] / 'docs/research'
CLASSES = ('warrior hashashin sage wukong ranger guardian scholar drakania sorceress nova corsair lahn berserker 13 14 maegu tamer shai '
           '18 striker musa maehwa 22 mystic valkyrie kunoichi ninja dark-knight wizard archer woosa witch seraph dosa deadeye agent').split()
COMMON = re.compile(r'PvP|Maximum \d+ target|Super Armor|Forward Guard|Invincib|Recover \d|Down Attack|Air Attack|^Critical Hit Rate \+\d+%$|'
                    r'^(Attack \d|Attacks|Max|Hit|Damage).*\d% ?x ?\d|Knockdown|Knockback|Bound|Floating|Stiffness|Stun|Movement Speed|Evasion|cannot learn')

EVERYONE = {90, 91, 92, 3459, 3559, 10194, 10211, 10217}  # skills of every class

tables = pickle.loads((CACHE / 'tables.pickle').read_bytes())
lib.VARIABLES.update(tables['variables'])
lib.TABLES.update({k: tables[k] for k in ('skills', 'buffs')})
NUMBER = CLASSES.index(FOLDER.rsplit('-', 1)[0])
game = json.loads((RESEARCH / FOLDER / 'game-skills.json').read_text(encoding='utf-8'))['skills']
MINE = {int(n) for n in game}
name_of = lambda n: plain(tables['text'].get((10, n, 0, 0, 0))) or '?'  # noqa: E731
short = lambda numbers: ', '.join(f'{n} {name_of(n)}' for n in sorted(numbers))  # noqa: E731


def skills():
    print('== SKILLS (number, name, cooldown; CD = can be used on cooldown)')
    for n, skill in sorted(game.items(), key=lambda row: int(row[0])):
        if int(n) in EVERYONE:
            continue
        record = tables['skills'].get((int(n), 1), {})
        lines = [x for x in skill.get('tooltip', []) if not COMMON.search(x)]
        damage = ' + '.join(f'{p:g}x{h:g}' for p, h in skill['damage'])
        flags = ' CD' if record.get('usable_in_cooldown') else ''
        flags += '' if skill.get('starts') else ' no-start'
        related = {k & 0xFFFF for k in record.get('related_cooldown', [])}
        flags += f' shares-cooldown {sorted(related)}' if related else ''
        print(f"{n} {skill['name']} [{skill.get('cooldown')} s{flags}] {{{' / '.join(skill.get('keys', [])[:2])}}} {damage} | {'; '.join(lines)}")


chart = Chart(CACHE, CLASS_FILES[NUMBER])


def states():
    asks, gives = collections.defaultdict(lambda: collections.defaultdict(set)), collections.defaultdict(set)
    ours = [p for p in chart.pieces if p.package == chart.main]
    seen = set()

    def look(sets, what, who):
        for _, wide in sets:
            if any(c[0] == 35 and unpack(c)[1] == 0 and unpack(c)[2] != NUMBER for c in wide):
                continue
            for c in wide:
                kind, a, op, value = unpack(c)
                if kind in (30, 31):
                    group = f"group {tables['buffs'][a]['group']}" if a in tables['buffs'] else f'buff {a}'
                    asks[group][f"{what} {'with' if kind == 30 else 'without'}"].add(who)
                elif kind in (5, 78, 88, 89):
                    asks[describe(([], [c])).split(' ')[0].split('(')[0] + (f' {a}' if kind != 5 else '')][f'{what} {describe(([], [c]))}'].add(who)

    for piece in ours:
        for h in hits(piece):
            if h['skill'] in MINE and is_attack(h):
                look(h['sets'], 'attack', h['skill'])
        for _, _, target, rest, _ in lib.transitions(piece):
            for n in set(used_skill(rest)) & MINE:
                key = (n, tuple(rest[1]))
                if key not in seen:
                    seen.add(key)
                    look([rest], 'way', n)
    for (n, level), record in tables['skills'].items():
        if n not in MINE or level != 1:
            continue
        for b in record['buffs']:
            buff = tables['buffs'].get(b)
            if buff:
                gives[f"group {buff['group']}"].add((n, b, buff['effect_type'], buff['param_1'], buff['duration_ms'] / 1000, buff['level']))
                if buff['effect_type'] == 16:
                    asks[f"group {buff['param_1']}"]['ends'].add(n)
    print('== STATES')
    for state, rows in sorted(asks.items(), key=lambda row: str(row[0])):
        if state in NOISE:
            continue
        print(state)
        for n, b, kind, first, seconds, level in sorted(gives.get(state, ())):
            print(f"    given by {n} {name_of(n)}: buff {b} type {kind} level {level} {seconds:g} s, {plain(tables['buffs'][b]['name'])}")
        for what, who in sorted(rows.items()):
            print(f'    {what}: {short(who)}')


def keys():
    print('== KEYS (the same first key line)')
    groups = collections.defaultdict(list)
    for n, skill in game.items():
        for line in skill.get('keys', [])[:1]:
            if skill.get('starts') and 'Quick Slot' not in line:
                groups[line].append(int(n))
    for line, numbers in groups.items():
        if len(numbers) > 1:
            print(f"{line}: {', '.join(f'{n} {name_of(n)}' + (' CD' if tables['skills'][n, 1]['usable_in_cooldown'] else '') for n in numbers)}")


def hold():
    print('== HOLD')
    for n, skill in game.items():
        lines = [x for x in skill.get('keys', []) + skill.get('tooltip', []) if re.search(r'\bhold|charg|repeat|tap\b|continu', x, re.I)]
        if lines:
            print(f"{n} {skill['name']}: {'; '.join(lines)}")


def first():
    standing = set()
    for piece in chart.pieces:
        if piece.package == chart.main and is_wait(piece.name):
            for records in [piece.own_transitions()] + [f[3] for f in piece.functions()]:
                standing |= {n for _, t in records for s in t[2] for n in used_skill(s)}
    slot = lambda skill: any('Quick Slot' in x for x in skill.get('keys', []))  # noqa: E731
    print('== FIRST (never the first of a combo)')
    print(short(int(n) for n, skill in game.items() if skill.get('starts') and skill['damage'] and int(n) not in standing and not slot(skill)))


NOISE = {'group 403', 'group 523', 'group 7', 'group 6847', 'group 6848', 'group 6849'}  # Emergency Escape, Elvia skills
for part in PARTS:
    {'SKILLS': skills, 'STATES': states, 'KEYS': keys, 'HOLD': hold, 'FIRST': first}[part]()
