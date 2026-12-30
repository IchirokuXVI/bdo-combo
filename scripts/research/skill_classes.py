"""Build the table of the classes and spec of each skill number (research only).

What it is for: the app works out a character's class and spec from the
skill numbers placed in its file. This script builds the table it needs,
    docs/research/skill-classes.json   (shape: specs/research-data-files.md)
from the files codex_skill_lists.py kept in .cache/codex-skill-lists. It
downloads nothing.

What it reads:
    docs/research/classes.md        the classes and their specs
    <lists>/index.json              the files that were downloaded
    <lists>/<type>.json             a skill list: of one class, or of every
                                    class when the site did not know the
                                    type word. Each row names its class.
    <lists>/skill-<number>.html     skill pages, when there are any
    docs/research/game-files/*.json which skills are a last rank
How it decides (docs/research/skill-classes.md has the evidence):
    classes     every class whose list has the number
    left out    a skill of every class: its icon is in the common folder,
                or it is in every list read (used from 10 lists up)
    Succession  the name starts with "Prime:" or "Succession:"
    Awakening   the skill's page names, under "Requirements", the class's
                "Awakening: <weapon>" skill, or a skill that is Awakening
                itself. The other ranks of that skill (same name without
                the rank number, same classes) are Awakening too. Known
                only for skills with a page kept for one of their ranks.
                So are the skills that the game-file data leaves out of
                Succession as Awakening only, and the cores: Succession has
                no skill of the awakening window, free ones and passives
                too (specs/decisions/0088).
    neither     everything else, "Absolute:" included
Versions of a skill, for the combo builder (specs/app-screens.md, "Which
skills a class and spec has"):
    top         on a lower rank: the number of the highest rank of the
                skill (same name without the rank number, same classes).
                The highest rank is the one with the largest number
                after the name (I, II, ... X), except that a skill of the
                game-file data (docs/research/game-files) is never a lower
                rank: that data has each skill once, at its last rank. So
                two skills of one name and class (Wukong's forms, and
                Drakania's two halberd forms) stay apart. A lower rank of
                such a name goes with the skill whose numbers it follows
                on from, else with the highest one.
                A skill that a later version of another name replaces (Crush
                III of Wukong, by Crush to Bits!) has that one as its top,
                as the game-file data says it (`later_versions`).
    base        on the highest rank of a "Prime:", "Succession:" or
                "Absolute:" skill: the highest ranks of the skills it is a
                version of. A base is a skill with none of those prefixes
                (nor "Black Spirit:") that shares a class, and whose name
                without the rank is the version's name without prefix and
                rank, or ends with ": " and that name ("Ninjutsu: Black
                Moonlight" is the base of "Absolute: Black Moonlight").
                Left out when none is found: the version is then a skill
                of its own. The counts per class are printed.
    replaced    where another skill takes its place in a spec, as `left_out`
                of the game-file data says ("replaced by N"): {spec: {class: N}}.
                The app does not list it there (decision 0092).
    Names say too much and too little: docs/research/skill-versions.json
    (skill_versions_check.py, from the game's skill table) then corrects
    the two, and the classes (decision 0089): a "Succession: ..." number
    that the base points to gets the base as its `top`; `base` holds only
    the skill a version asks for; the Witch has her own four Primes.

Run, from any folder (standard library only):
    python scripts/research/skill_classes.py
    python scripts/research/skill_classes.py --candidates
    python scripts/research/skill_classes.py --characters "C:/Users/<you>/Documents/Black Desert/UserCache"

--lists DIR       the kept files; default .cache/codex-skill-lists
--out FILE        the table; default docs/research/skill-classes.json
--checked DATE    the date the lists were read, YYYY-MM-DD; default: the
                  latest date in index.json
--patch TEXT      default "live as of <checked>"
--candidates      also print how many skill pages would tell Awakening
                  apart, per class, and write their numbers to
                  <lists>/awakening-candidates.txt (for --skill of
                  codex_skill_lists.py). A candidate: a class with an
                  Awakening, not a skill of every class, level 56 or
                  higher, no "Prime:", "Succession:", "Absolute:",
                  "Black Spirit:" or "Awakening:" name, no page kept yet
                  for any of its ranks.
                  Two counts: every rank, and one page per skill name
                  (the name without its rank number).
--characters DIR  read only: print the class and spec the table gives each
                  character file under DIR (<account>/<n>/<character>/
                  gameVariable.xml). Only the skills in SkillCoolTimeSlot,
                  QuickSlotSkillData, SkillCommandLock and
                  BlackSpiritSkillBlock count, never SkillCoolTimeMemo.
--by-name         leave out the corrections of skill-versions.json: what
                  skill_versions_check.py --table reads
--no-write        do not write the table
"""
import argparse
import glob
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CLASSES_MD = os.path.join(ROOT, 'docs', 'research', 'classes.md')
DEFAULT_LISTS = os.path.join(ROOT, '.cache', 'codex-skill-lists')
SKILL_VERSIONS = os.path.join(ROOT, 'docs', 'research', 'skill-versions.json')
DEFAULT_OUT = os.path.join(ROOT, 'docs', 'research', 'skill-classes.json')
GAME_FILES = os.path.join(ROOT, 'docs', 'research', 'game-files')
COMMON_ICON = '/00_common/'
EVERY_LIST_FROM = 10  # "in every list read" means little with a few lists
SUCCESSION_NAMES = ('Prime:', 'Succession:')
AWAKENING_WEAPON = 'Awakening:'
NOT_CANDIDATE_NAMES = SUCCESSION_NAMES + ('Absolute:', 'Black Spirit:', AWAKENING_WEAPON)
CANDIDATE_LEVEL = 56
SKILL_SECTIONS = ('SkillCoolTimeSlot', 'QuickSlotSkillData', 'SkillCommandLock',
                  'BlackSpiritSkillBlock')
RANK = re.compile(r'\s+[IVX]+$')
VERSION_NAMES = SUCCESSION_NAMES + ('Absolute:',)
NOT_BASE_NAMES = VERSION_NAMES + ('Black Spirit:',)
ROMAN = {'I': 1, 'V': 5, 'X': 10}


def rank_number(name):
    """The rank after a skill's name (III is 3), 0 with none."""
    m = RANK.search(name)
    if not m:
        return 0
    letters = [ROMAN[c] for c in m.group(0).strip()]
    return sum(-v if i + 1 < len(letters) and v < letters[i + 1] else v
               for i, v in enumerate(letters))


def last_ranks():
    """The numbers of the game-file data's skills: each is the last rank of a skill of its own."""
    out = set()
    for path in glob.glob(os.path.join(GAME_FILES, '*.json')):
        with open(path, encoding='utf-8') as fh:
            out |= {int(n) for skills in json.load(fh).get('specs', {}).values() for n in skills}
    return out


def awakening_only():
    """The skills that `left_out` of the game-file data keeps out of Succession: those of the awakening window, and cores."""
    out = set()
    for path in glob.glob(os.path.join(GAME_FILES, '*.json')):
        with open(path, encoding='utf-8') as fh:
            gone = json.load(fh).get('left_out', {}).get('succession', {})
        out |= {int(n) for n, row in gone.items() if row['why'].startswith(('Awakening only', 'a core:'))}
    return out


def later_versions():
    """{number: the skill that takes its place}, for the versions whose name does not say so: Crush III (9543) and
    Crush to Bits! (9544) of Wukong. From `left_out` of the game-file data, and the `ranks` of its stronger versions."""
    out = {}
    for path in glob.glob(os.path.join(GAME_FILES, '*.json')):
        with open(path, encoding='utf-8') as fh:
            data = json.load(fh)
        for gone in data.get('left_out', {}).values():
            for n, row in gone.items():
                m = re.match(r'replaced by (\d+) (.*)', row['why'])
                if m and not m.group(2).startswith(VERSION_NAMES):
                    out[int(n)] = int(m.group(1))
        for skills in data.get('specs', {}).values():
            for n, skill in skills.items():
                for version in skill.get('versions', {}).values():
                    out.update({rank: int(n) for rank in version.get('ranks', [])})
    return out


def replaced():
    """{number: {spec: {class: the skill that replaces it there}}}, from `left_out` of the game-file data."""
    out = {}
    for path in sorted(glob.glob(os.path.join(GAME_FILES, '*.json'))):
        with open(path, encoding='utf-8') as fh:
            data = json.load(fh)
        for spec, gone in data.get('left_out', {}).items():
            for n, row in gone.items():
                if m := re.match(r'replaced by (\d+) ', row['why']):
                    out.setdefault(int(n), {}).setdefault(spec.capitalize(), {})[data['class']] = int(m.group(1))
    return out


def versions(kept, last=frozenset(), later=()):
    """({lower rank: highest rank}, {version: [bases]}, {class: [versions with no base]}).
    `last`: numbers that are never a lower rank. `later`: later_versions()."""
    groups = {}
    for n, s in kept.items():
        groups.setdefault((RANK.sub('', s['name']), tuple(s['classes'])), []).append(n)
    top = {}
    highest = []
    for numbers in groups.values():
        best = max(numbers, key=lambda n: (rank_number(kept[n]['name']), n))
        own = sorted(n for n in numbers if n in last)
        if own:
            best = max(own, key=lambda n: (rank_number(kept[n]['name']), n))
        highest += own or [best]
        for n in numbers:
            if n in own or n == best:
                continue
            # Ranks of one skill mostly have numbers in a row.
            row = [m for m in own if all(k in numbers for k in range(min(n, m), max(n, m)))]
            top[n] = min(row, key=lambda m: abs(m - n)) if row else best
    later = {n: m for n, m in dict(later).items() if n in kept and m in kept}
    top = {**{n: later.get(m, m) for n, m in top.items()}, **later}
    highest = [n for n in highest if n not in later]
    bases_by_name = {}
    for n in highest:
        name = RANK.sub('', kept[n]['name'])
        if not name.startswith(NOT_BASE_NAMES):
            bases_by_name.setdefault(name, []).append(n)
    base, unmatched = {}, {}
    for n in sorted(highest):
        name = RANK.sub('', kept[n]['name'])
        prefix = next((p for p in VERSION_NAMES if name.startswith(p)), None)
        if prefix is None:
            continue
        plain = name[len(prefix):].strip()
        found = sorted(b for key, numbers in bases_by_name.items()
                       if key == plain or key.endswith(': ' + plain)
                       for b in numbers
                       if set(kept[b]['classes']) & set(kept[n]['classes']))
        if found:
            base[n] = found
        else:
            for cls in kept[n]['classes']:
                unmatched.setdefault(cls, []).append(n)
    return top, base, unmatched


def correct(kept, top, base):
    """The corrections of skill-versions.json, put into the skills, `top` and `base`."""
    with open(SKILL_VERSIONS, encoding='utf-8') as fh:
        data = json.load(fh)
    forms = {int(n): v['of'] for n, v in data['versions'].items()}
    top.update({n: forms[m] for n, m in top.items() if m in forms})
    top.update(forms)
    base.update({int(n): numbers for n, numbers in data['base'].items()})
    for n in [n for n in base if n in forms or not base[n]]:
        del base[n]
    for cls, twins in data['twins'].items():
        for n in twins:
            kept[int(n)]['classes'].remove(cls)


def classes_md():
    """[(class, [spec, ...])] in the order of classes.md."""
    out = []
    with open(CLASSES_MD, encoding='utf-8') as fh:
        for line in fh:
            m = re.match(r'\|\s*\d+\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|', line)
            if m:
                out.append((m.group(1), [s.strip() for s in m.group(2).split(',')]))
    return out


def text(cell):
    return html.unescape(re.sub(r'<[^>]+>', '', str(cell))).strip()


def read_lists(folder, names):
    """(rows per class read, classes not read with the reason, read dates,
    row counts of class names that classes.md does not have)."""
    try:
        with open(os.path.join(folder, 'index.json'), encoding='utf-8') as fh:
            index = json.load(fh)
    except (OSError, ValueError):
        sys.exit('No index.json in ' + folder + ': run codex_skill_lists.py first.')
    # A type word the site does not know gets the list of every class, one
    # row per skill and class. So rows are sorted by the class they name,
    # whichever file they are in.
    by_class, dates, seen = {}, [], set()
    for entry in index.values():
        if entry.get('type') in seen:
            continue
        seen.add(entry.get('type'))
        try:
            with open(os.path.join(folder, entry['type'] + '.json'), encoding='utf-8-sig') as fh:
                rows = json.load(fh)['aaData']
        except (OSError, ValueError, KeyError, TypeError):
            continue
        dates.append(entry.get('read', '')[:10])
        for r in rows:
            if isinstance(r, list) and len(r) >= 5:
                by_class.setdefault(str(r[4]), {}).setdefault(int(r[0]), r)
    lists = {n: list(by_class[n].values()) for n in names if n in by_class}
    unread = {n: 'in no kept list' for n in names if n not in by_class}
    other = {n: len(rows) for n, rows in by_class.items() if n not in names}
    return lists, unread, dates, other


def read_pages(folder):
    """{skill number: numbers its page names under "Requirements"}."""
    pages = {}
    for f in os.listdir(folder):
        m = re.fullmatch(r'skill-(\d+)\.html', f)
        if not m:
            continue
        with open(os.path.join(folder, f), encoding='utf-8', errors='replace') as fh:
            page = fh.read()
        if 'tag_required_class' not in page:
            continue  # not a skill page: an error page, or the site refused
        start = page.find('Requirements:')
        block = ''
        if start >= 0:
            end = page.find('</td>', start)
            block = page[start:end if end >= 0 else start + 4000]
        pages[int(m.group(1))] = {int(n) for n in re.findall(r'/skill/(\d+)/', block)}
    return pages


def build(lists, pages, order, not_succession=frozenset()):
    """({number: skill}, notes). A skill: name, names, level, classes,
    spec, and common (True for a skill of every class)."""
    skills = {}
    for cls in order:
        for r in lists.get(cls, []):
            s = skills.setdefault(int(r[0]), {'name': text(r[2]), 'level': 0, 'classes': [],
                                              'names': set(), 'icon': False})
            s['classes'].append(cls)
            s['names'].add(text(r[2]))
            s['icon'] = s['icon'] or COMMON_ICON in str(r[1])
            try:
                s['level'] = max(s['level'], int(r[3]))
            except (TypeError, ValueError):
                pass
    in_all = len(lists) >= EVERY_LIST_FROM
    for s in skills.values():
        s['everywhere'] = len(s['classes']) == len(lists)
        s['common'] = s['icon'] or (in_all and s['everywhere'])
        s['spec'] = 'Succession' if any(n.startswith(SUCCESSION_NAMES) for n in s['names']) else None

    weapons = {n for n, s in skills.items() if s['name'].startswith(AWAKENING_WEAPON)}
    awakening = set()
    changed = True
    ranks = {}  # the ranks of one skill: same name without the rank, same classes
    for n, s in skills.items():
        ranks.setdefault((RANK.sub('', s['name']), tuple(s['classes'])), []).append(n)
    for n in not_succession & set(skills):
        awakening.update(ranks[(RANK.sub('', skills[n]['name']), tuple(skills[n]['classes']))])
    while changed:  # a skill that requires an Awakening skill is one too
        changed = False
        for n, needs in pages.items():
            if n in skills and n not in awakening and needs & (weapons | awakening):
                s = skills[n]
                awakening.update(ranks[(RANK.sub('', s['name']), tuple(s['classes']))])
                changed = True
    both = []
    for n in awakening:
        if skills[n]['spec']:
            both.append(n)
        else:
            skills[n]['spec'] = 'Awakening'
    notes = {
        'icon_not_everywhere': sorted(n for n, s in skills.items() if s['icon'] and not s['everywhere']),
        'everywhere_no_icon': sorted(n for n, s in skills.items() if s['everywhere'] and not s['icon']),
        'two_names': sorted(n for n, s in skills.items() if len(s['names']) > 1),
        'both_specs': sorted(both),
    }
    return skills, notes


def candidates(skills, specs, pages):
    """{class: numbers whose page would say whether the skill is Awakening}.
    A skill of several classes is counted once, under its first such class."""
    per_class = {}
    read = {(RANK.sub('', skills[n]['name']), tuple(skills[n]['classes'])) for n in pages if n in skills}
    for n, s in sorted(skills.items()):
        if s['common'] or s['spec'] or s['level'] < CANDIDATE_LEVEL:
            continue
        if (RANK.sub('', s['name']), tuple(s['classes'])) in read:
            continue  # a page of one of its ranks was read
        if any(x.startswith(NOT_CANDIDATE_NAMES) for x in s['names']):
            continue
        with_awakening = [c for c in s['classes'] if 'Awakening' in specs[c]]
        if with_awakening:
            per_class.setdefault(with_awakening[0], []).append(n)
    return per_class


def find(numbers, skills, specs):
    """(classes, spec) of a character with these skill numbers placed: the
    classes that all its known skills have in common, and a spec only when
    that is one class."""
    known = [skills[n] for n in numbers if n in skills and not skills[n]['common']]
    if not known:
        return [], None
    common = [c for c in known[0]['classes'] if all(c in s['classes'] for s in known)]
    if len(common) != 1:
        return common, None
    fixed = specs[common[0]]
    if len(fixed) == 1:
        return common, fixed[0]
    found = {s['spec'] for s in known if s['spec']}
    return common, found.pop() if len(found) == 1 else None


def character_files(folder):
    for base, _dirs, files in os.walk(folder):
        depth = os.path.relpath(base, folder).count(os.sep)
        for f in files:
            if f.lower() == 'gamevariable.xml' and depth == 2:
                yield os.path.join(base, f)


def placed_skills(path):
    with open(path, encoding='utf-8', errors='replace') as fh:
        body = fh.read()
    pattern = r'<(?:%s)\b[^>]*\bSkillNo="(\d+)"' % '|'.join(SKILL_SECTIONS)
    return sorted({int(n) for n in re.findall(pattern, body)} - {0})


def main():
    p = argparse.ArgumentParser(description='Build docs/research/skill-classes.json.')
    p.add_argument('--lists', default=DEFAULT_LISTS)
    p.add_argument('--out', default=DEFAULT_OUT)
    p.add_argument('--checked', default='')
    p.add_argument('--patch', default='')
    p.add_argument('--candidates', action='store_true')
    p.add_argument('--characters', default='')
    p.add_argument('--by-name', action='store_true')
    p.add_argument('--no-write', action='store_true')
    args = p.parse_args()

    table = classes_md()
    order = [c for c, _ in table]
    specs = dict(table)
    lists, unread, dates, other = read_lists(args.lists, order)
    if not lists:
        sys.exit('No class list could be read in ' + args.lists)
    pages = read_pages(args.lists)
    skills, notes = build(lists, pages, order, awakening_only())
    kept = {n: s for n, s in skills.items() if not s['common']}
    checked = args.checked or max(dates)

    def count(spec):
        return sum(1 for s in kept.values() if s['spec'] == spec)

    print(f'{len(lists)} of {len(order)} classes read, {len(pages)} skill pages')
    for cls, why in unread.items():
        print(f'  not read: {cls} ({why})')
    for cls, rows in sorted(other.items()):
        print(f'  not a class of classes.md, ignored: "{cls}" ({rows} rows)')
    print(f'{len(skills)} skill numbers, {len(skills) - len(kept)} of every class left out, '
          f'{len(kept)} kept: {count("Succession")} Succession, {count("Awakening")} Awakening, '
          f'{count(None)} neither; '
          f'{sum(1 for s in kept.values() if len(s["classes"]) > 1)} of several classes')
    labels = {
        'icon_not_everywhere': 'common icon but not in every list read (left out)',
        'everywhere_no_icon': 'in every list read without the common icon'
                              + (' (left out)' if len(lists) >= EVERY_LIST_FROM
                                 else ' (kept: too few lists to tell)'),
        'two_names': 'named differently in two lists (first name used)',
        'both_specs': 'Succession by name and Awakening by page (Succession used)',
    }
    for key, label in labels.items():
        if notes[key]:
            shown = ', '.join(f'{n} {skills[n]["name"]}' for n in notes[key][:12])
            print(f'  {len(notes[key])} {label}: {shown}{" ..." if len(notes[key]) > 12 else ""}')

    top, base, unmatched = versions(kept, last_ranks(), later_versions())
    print(f'{len(top)} lower ranks; {len(base)} versions with a base; with none, per class '
          f'(Prime or Succession / Absolute):')
    for cls in order:
        numbers = unmatched.get(cls, [])
        if numbers:
            prime = sum(1 for n in numbers if kept[n]['name'].startswith(SUCCESSION_NAMES))
            shown = ', '.join(f'{n} {kept[n]["name"]}' for n in numbers[:6])
            print(f'  {cls}: {prime} / {len(numbers) - prime}: {shown}{" ..." if len(numbers) > 6 else ""}')

    if not args.by_name:
        correct(kept, top, base)
    if not args.no_write:
        gone = {} if args.by_name else replaced()
        lines = []
        for n in sorted(kept):
            s = kept[n]
            entry = {'no': n, 'name': s['name'], 'classes': s['classes']}
            if s['spec']:
                entry['spec'] = s['spec']
            if n in top:
                entry['top'] = top[n]
            if n in base:
                entry['base'] = base[n]
            if n in gone and n not in top:
                entry['replaced'] = gone[n]
            lines.append('  ' + json.dumps(entry, ensure_ascii=False))
        head = {
            'checked': checked,
            'region': 'NA/EU',
            'patch': args.patch or f'live as of {checked}',
            'source': 'S27, S04',
            'classes': [c for c in order if c in lists],
            'unread': [c for c in order if c in unread],
            'pages': len([n for n in pages if n in kept]),
        }
        body = json.dumps(head, ensure_ascii=False, indent=1)[:-2]
        with open(args.out, 'w', encoding='utf-8', newline='\n') as fh:
            fh.write(body + ',\n "skills": [\n' + ',\n'.join(lines) + '\n ]\n}\n')
        print('wrote ' + args.out)

    if args.candidates:
        per_class = candidates(skills, specs, pages)
        print()
        print('Pages that would tell Awakening apart (class: every rank / one per skill name):')
        every, one = [], []
        for c in order:
            numbers = per_class.get(c, [])
            if not numbers:
                continue
            stems = {}
            for n in numbers:
                stems.setdefault(RANK.sub('', skills[n]['name']), n)
            every += numbers
            one += sorted(stems.values())
            print(f'  {c}: {len(numbers)} / {len(stems)}')
        print(f'  all: {len(every)} / {len(one)}')
        path = os.path.join(args.lists, 'awakening-candidates.txt')
        with open(path, 'w', encoding='utf-8') as fh:
            fh.write('every rank\n' + ','.join(map(str, every)) + '\n'
                     + 'one per skill name\n' + ','.join(map(str, one)) + '\n')
        print('numbers written to ' + path)

    if args.characters:
        print()
        print('Characters (folder: classes, spec; known skills of those placed):')
        for path in sorted(character_files(args.characters)):
            numbers = placed_skills(path)
            classes, spec = find(numbers, skills, specs)
            known = [n for n in numbers if n in kept]
            marks = [sum(1 for n in known if kept[n]['spec'] == s) for s in ('Succession', 'Awakening')]
            print(f'  {os.path.basename(os.path.dirname(path))}: '
                  f'{"/".join(classes) if classes else "not known"}, {spec or "no spec"}; '
                  f'{len(known)} of {len(numbers)} known, {marks[0]} Succession, {marks[1]} Awakening')


if __name__ == '__main__':
    main()
