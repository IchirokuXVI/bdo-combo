"""List the skills that take add-ons, for each class and spec (research only).

What it is for: the Parameters view lets the user give add-ons to skills
(decision 0059). The add-on planner (S56) names a skill by its own number,
mostly that of the first rank (Shadow Slash is 1662), and the app by the
number of the version a spec uses (4701). This script joins the two and
writes
    docs/research/damage/addon-skills.json   (shape: specs/research-data-files.md)

What it reads:
    docs/research/damage/parameters.json     addon_tiers: tier -> the
                                             planner's skill numbers
    docs/research/skill-classes.json         every skill's classes, ranks
                                             (top) and versions (base)
    docs/research/<class-spec>/footage-combos.json
                                             where there is one: the skill
                                             numbers (no) and the names
    docs/research/<class-spec>/skill-texts.json
                                             beside it: note_no
    the folders of docs/research             a class and spec is a folder
                                             named <class>-<spec>, such as
                                             dark-knight-succession

How it decides:
    Which skills a class and spec has: the rows the combo builder lists
    for it (specs/app-screens.md, "Which skills a class and spec has";
    the same steps as classSkills in src/data/skillVersions.ts), and every
    skill with a number in its footage-combos.json. A part of a skill (of) is not
    a skill here: it has the add-ons of its skill.

    A skill's planner number is the first of these that is in addon_tiers:
      1. its own number;
      2. a lower rank of it (top), lowest number first;
      3. the skills in its base, each followed by its lower ranks;
      4. its note_no in skill-texts.json;
      5. for a Prime that the Witch and the Wizard have under a number each,
         his (`twins` of skill-versions.json).
    When one step finds several planner numbers of one tier, the first is
    taken. When it finds two tiers, the skill is not settled: it is left
    out and printed, never guessed, unless SETTLED names its planner
    number from a reading in the game.

    name: with a footage-combos.json, the name there of the skill that has one of
    the numbers, else of the skill there with the same name once "Prime:",
    "Succession:", "Absolute:" and the rank are taken off. Otherwise the
    whole name in skill-classes.json, as the app shows it, of the version
    the spec uses first: Prime or Succession, else Absolute, else the
    other; the lowest number of those.

    no_tier: the listed skills named "Prime:" or "Succession:" that no
    step finds, with their name in skill-classes.json.

checked, region and patch are those of parameters.json, so running it
again gives the same file.

How to run (standard library only), from any folder:
    python scripts/research/addon_skills.py
It writes the file and prints the counts, the skills not settled and the
planner numbers no class and spec uses. research_data.py checks that the
file is what this script would write.
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RESEARCH = os.path.join(ROOT, 'docs', 'research')
OUT = os.path.join(RESEARCH, 'damage', 'addon-skills.json')
SOURCE = 'computed: scripts/research/addon_skills.py, from parameters.json (S56), skill-classes.json, footage-combos.json and skill-texts.json'
SPECS = ('Succession', 'Awakening', 'Ascension', 'Talent')
PRIME = ('Prime:', 'Succession:')
ABSOLUTE = 'Absolute:'
# A skill one step finds in two tiers, settled by what the game shows: (folder, skill) -> planner number.
# Savage Decree III: the owner read its add-ons in the game on 2026-12-24 (NA/EU): attack speed +10% and
# critical hit rate +30% for 7 s, monster DP -20 for 7 s, critical hit damage +5% for 5 s. Those are the
# lengths of tier 1 (addons of parameters.json), so it is 6997 and not 7029.
SETTLED = {('drakania-awakening', 7031): 6997}
RANK = re.compile(r'\s+(?:I{1,3}|IV|VI{0,3}|IX|X{1,3})$')


def _load(*parts):
    with open(os.path.join(RESEARCH, *parts), encoding='utf-8') as f:
        return json.load(f)


def folder_of(name, spec):
    return f'{name}-{spec}'.lower().replace(' ', '-')


def plain(name):
    """The name without its version's prefix and without its rank."""
    return RANK.sub('', re.sub(r'^(Prime:|Succession:|Absolute:)\s*', '', name))


def is_prime(entry):
    return entry['name'].startswith(PRIME)


def is_absolute(entry):
    return entry['name'].startswith(ABSOLUTE)


def class_skills(table, name, spec):
    """The rows the combo builder lists for a class and spec, as classSkills of skillVersions.ts."""
    succession = spec == 'Succession'
    own = [e for e in table if name in e['classes'] and 'top' not in e and not e['name'].startswith('Black Spirit:')]
    versions = [e for e in own if is_prime(e) or is_absolute(e)]
    bases = [e for e in own if not is_prime(e) and not is_absolute(e)]
    base_numbers = {e['no'] for e in bases}
    versions_of, alone = {}, []
    for version in versions:
        of = [no for no in version.get('base', []) if no in base_numbers]
        if not of:
            alone.append(version)
        for no in of:
            versions_of.setdefault(no, []).append(version)
    rows, used = [], set()

    def add(entry):
        if entry and entry['no'] not in used:
            used.add(entry['no'])
            rows.append(entry)

    for base in bases:
        mine = [e for e in versions_of.get(base['no'], []) if e['no'] not in used]
        prime = next((e for e in mine if is_prime(e)), None)
        absolute = next((e for e in mine if is_absolute(e)), None)
        awakening = base.get('spec') == 'Awakening'
        if succession:
            if prime:
                add(prime)
            elif not awakening:
                add(absolute or base)
        else:
            add(base if awakening else (absolute or base))
    for version in alone:
        if is_absolute(version) or succession:
            add(version)
    return [e for e in rows if name not in e.get('replaced', {}).get(spec, {})]


def built():
    """The file as a value, and what to print: the skills not settled and the planner numbers not used."""
    parameters = _load('damage', 'parameters.json')
    tier = {no: int(t) for t, numbers in parameters['addon_tiers'].items() for no in numbers}
    file = _load('skill-classes.json')
    table = file['skills']
    by_no = {e['no']: e for e in table}
    lower = {}
    for e in table:
        if 'top' in e:
            lower.setdefault(e['top'], []).append(e['no'])

    def with_lower(no):
        return [no] + sorted(lower.get(no, []))

    # The Witch's own number of a Prime she shares with the Wizard -> his, under which the planner has it (decision 0089).
    twins = {name: {own: int(no) for no, own in rows.items()} for name, rows in _load('skill-versions.json')['twins'].items()}

    def steps(no, note_no, twin):
        ranks = with_lower(no)
        bases = [x for base in by_no.get(no, {}).get('base', []) for x in with_lower(base)]
        return [ranks[:1], ranks[1:], bases, [note_no] if note_no else [], [twin] if twin else []]

    classes, no_tier, unsettled = {}, {}, []
    for name in file['classes']:
        for spec in SPECS:
            folder = folder_of(name, spec)
            if not os.path.isdir(os.path.join(RESEARCH, folder)):
                continue
            listed = {e['no']: None for e in class_skills(table, name, spec)}
            codes = {}
            if os.path.isfile(os.path.join(RESEARCH, folder, 'footage-combos.json')):
                codes = {code: s for code, s in _load(folder, 'footage-combos.json')['skills'].items() if 'of' not in s}
                texts = _load(folder, 'skill-texts.json')['skills']
                for s in codes.values():
                    if 'no' in s:
                        listed[s['no']] = texts.get(str(s['no']), {}).get('note_no')
            found, none = {}, []
            for no, note_no in listed.items():
                hits = next((h for h in ([x for x in step if x in tier] for step in steps(no, note_no, twins.get(name, {}).get(no))) if h), None)
                if hits is None:
                    if no in by_no and is_prime(by_no[no]):
                        none.append({'no': no, 'name': by_no[no]['name']})
                elif (folder, no) in SETTLED and SETTLED[(folder, no)] in hits:
                    found.setdefault(SETTLED[(folder, no)], []).append(no)
                elif len({tier[x] for x in hits}) > 1:
                    unsettled.append((folder, no, by_no[no]['name'] if no in by_no else '', [(x, tier[x]) for x in hits]))
                else:
                    found.setdefault(hits[0], []).append(no)

            def shown(numbers):
                for s in codes.values():
                    if s.get('no') in numbers:
                        return s['name']
                plains = {plain(by_no[no]['name']) for no in numbers if no in by_no}
                for s in codes.values():
                    if s['name'] in plains:
                        return s['name']
                entries = [by_no[no] for no in numbers]
                first = min(entries, key=lambda e: (0 if is_prime(e) else 1 if is_absolute(e) else 2, e['no']))
                return first['name']

            classes[folder] = [{'no': no, 'skills': sorted(numbers), 'name': shown(numbers), 'tier': tier[no]}
                               for no, numbers in sorted(found.items())]
            if none:
                no_tier[folder] = sorted(none, key=lambda e: e['no'])
    used = {s['no'] for rows in classes.values() for s in rows}
    unused = sorted(no for no in tier if no not in used)
    data = {'checked': parameters['checked'], 'region': parameters['region'], 'patch': parameters['patch'],
            'source': SOURCE, 'classes': classes, 'no_tier': no_tier}
    return data, unsettled, [(no, tier[no], by_no[no]['name'] if no in by_no else '') for no in unused]


def text(data):
    """The file's text: one skill on each line."""
    dump = lambda value: json.dumps(value, ensure_ascii=False)  # noqa: E731
    lines = ['{'] + [f' {dump(k)}: {dump(data[k])},' for k in ('checked', 'region', 'patch', 'source')]
    for key in ('classes', 'no_tier'):
        lines.append(f' {dump(key)}: {{')
        folders = list(data[key].items())
        for i, (folder, rows) in enumerate(folders):
            lines.append(f'  {dump(folder)}: [')
            lines += [f"   {dump(row)}{',' if j < len(rows) - 1 else ''}" for j, row in enumerate(rows)]
            lines.append(f"  ]{',' if i < len(folders) - 1 else ''}")
        lines.append(' }' + (',' if key == 'classes' else ''))
    return '\n'.join(lines + ['}']) + '\n'


if __name__ == '__main__':
    data, unsettled, unused = built()
    with open(OUT, 'w', encoding='utf-8', newline='\n') as out:
        out.write(text(data))
    print(f'Wrote {os.path.relpath(OUT, ROOT)}')
    for folder, rows in data['classes'].items():
        print(f"  {folder}: {len(rows)} skills, {len(data['no_tier'].get(folder, []))} Prime with no tier")
    for folder, no, name, hits in unsettled:
        print(f'Not settled, left out: {folder} {no} {name}: ' + ', '.join(f'{x} is tier {t}' for x, t in hits))
    print(f'{len(unused)} planner numbers no class and spec uses:')
    for no, t, name in unused:
        print(f'  {no} tier {t} {name}')
