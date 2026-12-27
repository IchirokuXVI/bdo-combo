"""Find attacks of a skill that our data does not count (research code, plan 28 step 1).

What it is for: two gaps of `game-skills.json`, listed in docs/research/class-data-figures.md.
  MORE   an attack of the same skill that comes after its own attack without a new use: with one more key press, a
         held key, or by itself. Shown only where the app counts less than the tooltip's lines add up to
  AGAIN  the skill leads from its own attack into another animation of itself, which uses the skill again and does the
         damage of its normal lines, not those of a use on cooldown (pieces with "Cool" in their name are left out)
One row for each skill: number, name, cooldown, kind, the attack it comes from and the first frame it can, the attack
it leads to with {tooltip line: hits}, what it asks for, and "app / tooltip" in %.

    node scripts/research/combo_compare.mjs list berserker-succession > <folder>/berserker-succession.txt
    python scripts/research/class_second_attacks.py <cache folder> <folder with those lists> <class-spec> [...]

The cache folder is that of game_files_read.py and game_files_tables.py (docs/research/game-files/access.md); it is
only read. A row is a place to look, not proof that the damage lands: some of the attacks are for a second target, for a
grab, or come only on a key that players do not press. About 10 seconds for each spec. Standard library only.
"""
import collections
import json
import pickle
import re
import sys
from pathlib import Path

import game_files_lib as lib

sys.stdout.reconfigure(encoding='utf-8')
CACHE, LISTS, SPECS = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3:]
RESEARCH = Path(__file__).resolve().parents[2] / 'docs/research'
CLASSES = ('warrior hashashin sage wukong ranger guardian scholar drakania sorceress nova corsair lahn berserker 13 14 maegu tamer shai '
           '18 striker musa maehwa 22 mystic valkyrie kunoichi ninja dark-knight wizard archer woosa witch seraph dosa deadeye agent').split()
NOISE = re.compile(r'\+? ?(learned|content open|uses skill|stamina|MP)\([^)]*\)')

tables = pickle.loads((CACHE / 'tables.pickle').read_bytes())
lib.VARIABLES.update(tables['variables'])
lib.TABLES.update({k: tables[k] for k in ('skills', 'buffs')})


def app_figures(spec):
    """{skill: (sum of the tooltip, most the app counts)} from the saved list."""
    out = {}
    for row in (LISTS / f'{spec}.txt').read_text(encoding='utf-8').splitlines():
        cells = row.split('\t')
        if len(cells) >= 5 and cells[0].isdigit():
            out[int(cells[0])] = tuple(float(v) if v.strip() not in ('', '-') else 0 for v in cells[3:5])
    return out


def after_the_end(chart, attacks, piece, skill):
    """The first piece from here on that attacks with the skill: the one a way leads to may hold none itself."""
    for _ in range(2):
        if piece not in chart.by_name or any(n == skill for n, _ in attacks[piece]):
            break
        following = [row[2] for row in lib.ways_out(chart.by_name[piece][0])[1] if lib.describe(row[3]).strip() == 'end']
        piece = following[0] if following else piece
    return piece


for spec in SPECS:
    chart = lib.Chart(CACHE, lib.CLASS_FILES[CLASSES.index(spec.rsplit('-', 1)[0])])
    game = json.loads((RESEARCH / spec / 'game-skills.json').read_text(encoding='utf-8'))['skills']
    app, starts, attacks, own = app_figures(spec), lib.start_pieces(chart), collections.defaultdict(collections.Counter), collections.defaultdict(list)
    for name, pieces in chart.by_name.items():
        attacks[name] = collections.Counter((h['skill'], h['line']) for h in lib.hits(pieces[0]) if lib.is_attack(h))
        for skill in {n for n, _ in attacks[name] if str(n) in game}:
            own[skill].append(name)
    for skill, pieces in sorted(own.items()):
        data = game[str(skill)]
        if not data.get('cooldown') or skill not in app:
            continue
        tooltip, ours = app[skill]
        shown = set()
        for name in pieces:
            for first, _, target, rest, _ in lib.ways_out(chart.by_name[name][0])[1]:
                used = lib.used_skill(rest)
                kind = 'AGAIN' if used else 'MORE'
                if kind in shown or target == name or 'Cool' in target or 'Cool' in name or (used and skill not in used):
                    continue
                if starts[skill][target] > len(pieces) * 2 + 4 if used else ours >= tooltip * 0.97:
                    continue  # a way in that other skills have too is a normal start; nothing is missing
                end = after_the_end(chart, attacks, target, skill)
                gained = {line: k for (n, line), k in attacks[end].items() if n == skill and line <= (len(data['damage']) or 1)}
                if gained:
                    shown.add(kind)
                    asks = NOISE.sub('', lib.describe(rest)).strip()[:70]
                    print(spec, skill, data['name'], f"{data['cooldown']:g} s", kind, f'{name}@{first:g} -> {end}', gained, '|', asks, '|', f'{ours:g} / {tooltip:g}')
