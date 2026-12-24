"""List the class buff of every class and spec, and write it into buffs.json (research only).

Used for docs/research/damage/class-buffs.md. The class buff is the long buff
of about 30 s that a class casts every 3 minutes or so. Its values are read
from docs/research/<class-spec>/skill-tooltips.json; which skill it is, where
a spec has several, is the choice in CHOICE below, `unverified` until the
owner agrees.

    python scripts/research/class_buffs.py            # every candidate, as a table
    python scripts/research/class_buffs.py --write    # write class_buffs in docs/research/damage/buffs.json
    python scripts/research/class_buffs.py --check    # exit 1 when buffs.json differs from the tooltips

Standard library only.
"""
import json
import re
import sys
from pathlib import Path

RESEARCH = Path(__file__).resolve().parents[2] / 'docs/research'
BUFFS = RESEARCH / 'damage/buffs.json'
# The words of a tooltip line, and the field it becomes (specs/research-data-files.md, "buffs.json").
FIELDS = [('All Special Attack Extra Damage', 'special_damage'), ('Critical Hit Extra Damage', 'crit_damage'),
          ('Back Attack Extra Damage', 'back_damage'), ('Down Attack Extra Damage', 'down_damage'),
          ('Air Attack Extra Damage', 'air_damage'), ('Critical Hit Rate', 'crit_rate'), ('Attack Speed', 'attack_speed'),
          ('Casting Speed', 'casting_speed'), ('All AP', 'all_ap'), ('Melee AP', 'melee_ap'), ('Magic AP', 'magic_ap'),
          ('Ranged AP', 'ranged_ap'), ('All Accuracy', 'accuracy')]
# Specs whose buff the rule in chosen() does not find: the skill, or None when nothing fits.
CHOICE = {'tamer-awakening': '231', 'tamer-succession': '231', 'nova-awakening': '5908', 'wukong-ascension': None}
# Absorb Heuklang prints its values without a length: 60 s on the player.
UNTIMED = {'231': 60}


def tooltips():
    for path in sorted(RESEARCH.glob('*/skill-tooltips.json')):
        yield path.parent.name, json.loads(path.read_text(encoding='utf-8'))['skills']


def gives(no, skill):
    """({field: value}, seconds) of the timed buffs a skill gives the player."""
    out, seconds = {}, UNTIMED.get(no)
    for line in skill.get('effects', []):
        length = re.search(r'for (\d+) sec', line)
        if not length and no not in UNTIMED or length and int(length[1]) < 20:
            continue
        for words, field in FIELDS:
            found = re.search(re.escape(words) + r' \+([\d.]+)(%?)', line)
            if found and field not in out:
                value = float(found[1])
                out[field] = round(value / 100, 4) if found[2] else int(value)
                seconds = seconds or int(length[1])
    return out, seconds


def candidates(skills):
    """[(number, skill, gives, seconds)] with a cooldown of 100 s or more."""
    rows = []
    for no, skill in skills.items():
        given, seconds = gives(no, skill)
        if given and (skill.get('cooldown') or 0) >= 100:
            rows.append((no, skill, given, seconds))
    return rows


def chosen(spec, skills):
    """The number of the class buff: CHOICE, else the 180 s skill, a Prime one before any other."""
    if spec in CHOICE:
        return CHOICE[spec]
    rows = candidates(skills)
    long = [r for r in rows if r[1]['cooldown'] == 180] or rows
    prime = [r for r in long if r[1]['name'].startswith('Prime:')]
    return (prime or long)[0][0]


def class_buffs():
    out = {}
    for spec, skills in tooltips():
        no = chosen(spec, skills)
        if no is None:
            continue
        given, seconds = gives(no, skills[no])
        out[spec] = {'skill': int(no), 'name': skills[no]['name'], 'gives': given, 'seconds': seconds,
                     'cooldown': skills[no]['cooldown'], 'source': 'S04', 'choice': 'unverified'}
    return out


def words(given):
    return ', '.join(f"{field} +{value:.0%}" if isinstance(value, float) else f'{field} +{value}' for field, value in given.items())


if __name__ == '__main__':
    if sys.argv[1:] in (['--write'], ['--check']):
        data = json.loads(BUFFS.read_text(encoding='utf-8'))
        new = class_buffs()
        # A choice the owner agreed to stays agreed while it is the same skill.
        for spec, row in new.items():
            old = data['class_buffs'].get(spec, {})
            if old.get('skill') == row['skill']:
                row['choice'] = old['choice']
        if sys.argv[1] == '--check':
            print('buffs.json agrees with the tooltips' if data['class_buffs'] == new else 'buffs.json DIFFERS from the tooltips')
            sys.exit(data['class_buffs'] != new)
        rows = ',\n'.join(f'  {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)}' for k, v in new.items())
        head = json.dumps({k: v for k, v in data.items() if k != 'class_buffs'}, ensure_ascii=False, indent=1)
        BUFFS.write_text(head[:-2] + ',\n "class_buffs": {\n' + rows + '\n }\n}\n', encoding='utf-8', newline='\n')
        print(len(new), 'class buffs written')
    elif len(sys.argv) == 1:
        print('| class and spec | chosen | gives | other candidates |\n|---|---|---|---|')
        for spec, skills in tooltips():
            no = chosen(spec, skills)
            others = '; '.join(f"{s['name']} ({n}): {words(g)}" for n, s, g, _ in candidates(skills) if n != no)
            row = f"{skills[no]['name']} ({no}) | {words(gives(no, skills[no])[0])}" if no else 'none found | '
            print(f'| {spec} | {row} | {others} |')
    else:
        sys.exit(__doc__)
