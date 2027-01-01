"""Write the tooltip data and the icons of each class and spec (research only).

What it is for: the app shows, for a class with no timings, what the tooltip
of each skill says: name, icon, damage lines, cooldown, command, effects and
protections. This script writes that data, one file per class and spec,
    docs/research/<class-spec>/skill-tooltips.json
and copies the icons those skills use to
    docs/research/ui-layout/icons/skills/<icon>.webp
Shape and rules: specs/research-data-files.md, "skill-tooltips.json". It
takes only what a kept page shows; it downloads nothing and computes no
total. A value the page does not give is left out. For an icon the site does
not have it gives an empty box: that is no icon, and a version then takes the
icon of the skill it is a version of. The game has no file for those icons
either (client 3561, 2026-12-27).

What it reads:
    docs/research/classes.md, docs/research/skill-classes.json
    <lists>/skill-tooltips.json   written by skill_tooltips.py
    <lists>/skill-<number>.html   only their dates (page-dates.json first)
    <lists>/icons/...             the pictures codex_skill_lists.py --icons kept

Which skills a file holds: the highest rank of every skill of the class
(no `top` in skill-classes.json), without `Black Spirit:` versions. A
Succession file leaves out Awakening skills; an Awakening file leaves out
`Prime:` and `Succession:` skills; a class with one spec gets them all.
The lower ranks are named in `ranks`, so a number a character file holds
can be found.
A skill with a "Succession: ..." version the game shows in its place (its
`versions` in skill-versions.json) has, in a Succession file, the tooltip of
that version under its own number and name (decision 0089). The version's
number is among its `ranks` there. `quickslot` is read from both pages:
the skill's own number is the one written into a slot, and the version's page
often leaves the line out because it starts by itself ("Auto-activated with
Ninjutsu: Concealment"). `input` of such a version is that of the skill's own
page, as the version's page names only keys for later.

Run, from any folder (standard library only):
    python -B scripts/research/class_skill_data.py --only Ninja,Kunoichi
    python -B scripts/research/class_skill_data.py            every class
    python -B scripts/research/class_skill_data.py --missing  numbers to fetch
    python -B scripts/research/class_skill_data.py --check    verify the files

--lists DIR   the kept files; default .cache/codex-skill-lists
--only A,B    only these classes
--missing     write nothing; print, per class, how many pages and icons are
              not kept, and write the page numbers to
              <lists>/class-pages-<class>.txt (last line, for --skill @FILE
              of codex_skill_lists.py) and the icon addresses of the pages
              already read to <lists>/class-icons-<class>.txt (for --icons
              --addresses FILE)
--check       write nothing; compare every committed file with what the
              kept pages give now and print the differences (needs the
              pages; research_data.py checks the shape without them)
--partial     write a class even when some of its pages are not kept; the
              skills without a page are listed in `no_page`
"""
import argparse
import datetime
import hashlib
import json
import os
import re
import shutil
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from codex_skill_lists import kept_as  # noqa: E402
from skill_classes import DEFAULT_LISTS, DEFAULT_OUT as SKILL_CLASSES, ROOT, SKILL_VERSIONS, classes_md  # noqa: E402

RESEARCH = os.path.join(ROOT, 'docs', 'research')
ICONS = os.path.join(RESEARCH, 'ui-layout', 'icons', 'skills')
FILE_NAME = 'skill-tooltips.json'
# The site's empty box, by its MD5.
EMPTY_BOX = 'f0dc39c58c77e2212f965e918c1c2023'
REGION = 'NA/EU'
SOURCE = 'S04'
SUCCESSION_NAMES = ('Prime:', 'Succession:')
BLACK_SPIRIT = 'Black Spirit:'

# The input rule of specs/research-data-files.md: the tooltip's key words in
# the form the specs print.
KEY_WORDS = {'SHIFT': 'Shift', 'SPACE': 'Space', 'TAB': 'Tab', 'CTRL': 'Ctrl', 'ALT': 'Alt',
             '\u2191': 'W', '\u2193': 'S', '\u2190': 'A', '\u2192': 'D'}
KEY = re.compile(r'(?<![A-Za-z])(SHIFT|SPACE|TAB|CTRL|ALT|LMB|RMB|[A-Z]|[\u2190-\u2193])(?![A-Za-z\'])')
QUICK_SLOT = re.compile(r'^Can be (?:added to|used via) a Quick Slot')
# The first command line of a version that starts by itself with its skill.
BY_ITSELF = re.compile(r'^(?:After Succession, )?(?:Auto-activated|Automatically activates)\b')
# "A + RMB or D + RMB", "A or D + RMB", and both with D first, at the start of an input.
EITHER_SIDE = re.compile(r'^(?=A\b.* or D\b|D\b.* or A\b)[AD](?: \+ (\w+))? or [AD] \+ ((?(1)\1|\w+))\b')
WEAPON_IN_HAND = re.compile(r'(?<=^RMB) (?:with your kunai equipped|after equipping a shuriken)$')
COOLDOWN = re.compile(r'^(?:(\d+)m)? ?(?:(\d+(?:\.\d+)?)s)?$')
CRIT = re.compile(r'^Critical Hit Rate \+(\d+(?:\.\d+)?)%(?: \(PvE only\))?$')
PROTECTION_WORDS = (('Super Armor', 'super armor'), ('Forward Guard', 'forward guard'),
                    ('Invincible', 'invincible'))
PROTECTION_LINE = re.compile(r'^(?:- )?(?:Super Armor|Forward Guard|Invincible)\b')
# A line after which the tooltip describes another skill ("Adds the following
# effect(s) to Wheel of Wrath III upon learning this skill:"). What follows
# is not this skill's own damage or protection, so it stays in `effects`.
# The heading of a block of a tooltip: "<Marni Rounds>", "<Heuklang Effect>".
HEADING = re.compile(r'^<([^<>]+)>$')
OTHER_SKILL = re.compile(r'^(?:Adds the following effect\(s\) to|Applies the following to) .+:$')


def folder_name(cls, spec):
    return (cls + '-' + spec).lower().replace(' ', '-')


def number(text):
    value = float(text.replace(',', ''))
    return int(value) if value == int(value) else value


def seconds(text):
    """'10s', '1m 30s', '2m', '0.5s' -> seconds; None when it is another form."""
    m = COOLDOWN.match(text.strip())
    if not m or not (m.group(1) or m.group(2)):
        return None
    return number(str(int(m.group(1) or 0) * 60 + float(m.group(2) or 0)))


def convert_keys(line):
    return KEY.sub(lambda m: KEY_WORDS.get(m.group(1), m.group(1)), line)


def short_form(line):
    """The input as the specs write it: 'A + RMB or D + RMB' and 'D or A + RMB'
    are 'A/D + RMB'; the words on having the kunai or a shuriken in hand go."""
    return WEAPON_IN_HAND.sub('', EITHER_SIDE.sub(r'A/D + \2', line))


def input_of(command):
    """The usual input: the first command line that names a key (not one
    that starts with "Can be"), in the
    specs' form; 'quick slot' when no line names a key and the skill can go
    in a quick slot; None otherwise (a passive skill, an automatic one)."""
    for i, line in enumerate(command):
        if line.startswith('Can be '):  # a quick slot line, or a sentence on when it can be used
            continue
        if KEY.search(line):
            if line.endswith(' or') and i + 1 < len(command):  # "← + SPACE or" / "→ + SPACE"
                line += ' ' + command[i + 1]
            return short_form(convert_keys(line))
    if fits_quick_slot({'command': command}):
        return 'quick slot'
    return None


def fits_quick_slot(tip):
    return any(QUICK_SLOT.match(line) for line in tip.get('command', []))


def starts_by_itself(tip):
    return bool(BY_ITSELF.match((tip.get('command') or [''])[0]))


def with_input(entry, usual):
    """The entry with this `input`, in its usual place: after `command`."""
    out = {}
    for field, value in entry.items():
        out[field] = value
        if field == 'command':
            out['input'] = usual
    return out


def protection(line):
    """{'text', 'kinds'} for a line that states a protection, else None. The
    kinds are in the order the line names them ('Invincible -> Super Armor')."""
    if not PROTECTION_LINE.match(line):
        return None
    found = sorted((line.find(word), kind) for word, kind in PROTECTION_WORDS if word in line)
    return {'text': line, 'kinds': [kind for _, kind in found]}


def entry_of(tip, ranks, icon):
    """The entry of one skill, from its page's data."""
    e = {'name': tip['name']}
    if ranks:
        e['ranks'] = ranks
    if icon:
        e['icon'] = icon
    if 'cooldown' in tip:
        cd = seconds(tip['cooldown'])
        if cd is None:
            sys.exit('cooldown not understood: %s %r' % (tip['number'], tip['cooldown']))
        e['cooldown'] = cd
    command = tip.get('command', [])
    if command:
        e['command'] = command
    usual = input_of(command)
    if usual:
        e['input'] = usual
    e['quickslot'] = fits_quick_slot(tip)
    damage = {d['text']: d for d in tip.get('damage', [])}
    pvp = set(tip.get('pvp', []))
    other = False
    block = None
    for line in tip.get('lines', []):
        heading = HEADING.match(line)
        if heading:
            block = heading.group(1)
            e.setdefault('effects', []).append(line)
        elif other or OTHER_SKILL.match(line):
            other = True
            e.setdefault('effects', []).append(line)
        elif line in damage:
            d = damage[line]
            row = {'text': line, 'attack': d['attack'], 'percent': number(d['percent'].rstrip('%'))}
            hits = re.fullmatch(r'x? ?(\d+)', d.get('hits', ''))
            if hits:
                row['hits'] = int(hits.group(1))
            if d.get('rest'):
                row['rest'] = d['rest']
            if block:
                row['block'] = block
            e.setdefault('damage', []).append(row)
        elif line in pvp:
            e.setdefault('pvp', []).append(line)
        elif protection(line):
            e.setdefault('protections', []).append(dict(protection(line), block=block) if block else protection(line))
        else:
            crit = CRIT.match(line)
            if crit and 'crit_bonus' not in e:
                e['crit_bonus'] = number(crit.group(1)) / 100
            e.setdefault('effects', []).append(line)
    if 'damage' not in e:  # a critical hit bonus is only read with a damage line
        e.pop('crit_bonus', None)
    return e


def page_dates(lists):
    """number -> the date its page was read, from page-dates.json. A page
    the file does not name yet gets its file's own date, which is written
    into page-dates.json at once: a later copy of the folder changes the
    files' dates and must not change when a page was read."""
    path = os.path.join(lists, 'page-dates.json')
    kept = {}
    if os.path.isfile(path):
        with open(path, encoding='utf-8') as fh:
            kept = {int(k): v for k, v in json.load(fh).items()}
    added = False
    for name in os.listdir(lists):
        m = re.fullmatch(r'skill-(\d+)\.html', name)
        if m and int(m.group(1)) not in kept and kept_as(os.path.join(lists, name), 'page'):
            stamp = os.path.getmtime(os.path.join(lists, name))
            kept[int(m.group(1))] = datetime.date.fromtimestamp(stamp).isoformat()
            added = True
    if added:
        with open(path, 'w', encoding='utf-8', newline='\n') as fh:
            json.dump({str(n): kept[n] for n in sorted(kept)}, fh, indent=0)
    return kept.__getitem__


def class_rows(table, cls):
    """The highest ranks of the class without Black Spirit versions, and
    the lower ranks of each."""
    mine = [s for s in table['skills'] if cls in s['classes']]
    ranks = {}
    for s in mine:
        if 'top' in s:
            ranks.setdefault(s['top'], []).append(s['no'])
    tops = [s for s in mine if 'top' not in s and not s['name'].startswith(BLACK_SPIRIT)]
    return tops, ranks


def in_spec(skill, spec, specs):
    if len(specs) == 1:
        return True
    if spec == 'Succession':
        return skill.get('spec') != 'Awakening'
    return not skill['name'].startswith(SUCCESSION_NAMES)


def icon_stem(tip):
    return os.path.splitext(os.path.basename(tip['icon']))[0] if tip.get('icon') else None


def is_empty_box(path):
    """Whether the picture is the empty box the site gives for an icon it does not have."""
    with open(path, 'rb') as fh:
        return hashlib.md5(fh.read()).hexdigest() == EMPTY_BOX


def icon_of(skill, tips, lists):
    """(stem, source path) of the skill's icon, or of the one it is a version of; (None, None) with none."""
    for no in [skill['no']] + skill.get('base', []):
        tip = tips.get(no)
        stem = icon_stem(tip) if tip else None
        source = os.path.join(lists, *tip['icon'].split('/')) if stem else None
        if source and kept_as(source, 'icon') and not is_empty_box(source):
            return stem, source
    return None, None


def forms_of(table, cls):
    """{skill: its Succession version} of a class, for those the game shows in its place."""
    with open(SKILL_VERSIONS, encoding='utf-8') as fh:
        versions = json.load(fh)['versions']
    mine = {s['no'] for s in table['skills'] if cls in s['classes']}
    return {v['of']: int(no) for no, v in versions.items() if int(no) in mine and 'gone' not in v}


def build_class(cls, specs, table, tips, lists, date, partial):
    """{spec: file data}, the icons used {stem: source path}, pages not kept."""
    tops, ranks = class_rows(table, cls)
    forms = forms_of(table, cls)
    succession = {s['no'] for s in table['skills'] if s.get('spec') == 'Succession'}
    missing = [no for s in tops for no in (s['no'], forms.get(s['no'])) if no and no not in tips]
    if missing and not partial:
        return None, {}, missing
    files, icons = {}, {}
    for spec in specs:
        skills, dates, no_page = {}, [], []
        for s in tops:
            if not in_spec(s, spec, specs):
                continue
            shown = forms.get(s['no'], s['no']) if spec == 'Succession' else s['no']
            tip = tips.get(shown)
            if not tip:
                no_page.append(s['no'])
                continue
            stem, source = icon_of({'no': shown, 'base': [s['no']] + s.get('base', [])}, tips, lists)
            if stem and icons.setdefault(stem, source) != source:
                sys.exit('two icons named %s' % stem)
            lower = [n for n in sorted(ranks.get(s['no'], [])) if spec == 'Succession' or n not in succession]
            own = tips[s['no']] if shown != s['no'] else tip
            entry = entry_of(dict(tip, name=own['name']), lower, stem)
            if own is not tip and starts_by_itself(tip):
                usual = None if starts_by_itself(own) else input_of(own.get('command', []))
                entry.pop('input', None)
                if usual:
                    entry = with_input(entry, usual)
            entry['quickslot'] = entry['quickslot'] or fits_quick_slot(own)
            skills[str(s['no'])] = entry
            dates.append(date(shown))
        checked = max(dates) if dates else None
        data = {'checked': checked, 'region': REGION, 'patch': 'live as of %s' % checked,
                'source': SOURCE, 'class': cls, 'spec': spec}
        if no_page:
            data['no_page'] = no_page
        data['skills'] = skills
        files[spec] = data
    return files, icons, missing


def dump(data):
    """One skill per line: readable in a diff, and small."""
    head = {k: v for k, v in data.items() if k != 'skills'}
    out = json.dumps(head, ensure_ascii=False, indent=1)[:-2] + ',\n "skills": {\n'
    rows = ['  %s: %s' % (json.dumps(k), json.dumps(v, ensure_ascii=False))
            for k, v in data['skills'].items()]
    return out + ',\n'.join(rows) + '\n }\n}\n'


def main():
    ap = argparse.ArgumentParser(description='Tooltip data and icons per class and spec.')
    ap.add_argument('--lists', default=DEFAULT_LISTS)
    ap.add_argument('--only', default='')
    ap.add_argument('--missing', action='store_true')
    ap.add_argument('--check', action='store_true')
    ap.add_argument('--partial', action='store_true')
    args = ap.parse_args()
    with open(SKILL_CLASSES, encoding='utf-8') as fh:
        table = json.load(fh)
    with open(os.path.join(args.lists, 'skill-tooltips.json'), encoding='utf-8') as fh:
        tips = {t['number']: t for t in json.load(fh)['skills']}
    date = page_dates(args.lists)
    only = [x.strip() for x in args.only.split(',') if x.strip()]
    differences = 0
    for cls, specs in classes_md():
        if only and cls not in only:
            continue
        if args.missing:
            tops, _ = class_rows(table, cls)
            pages = [s['no'] for s in tops if s['no'] not in tips
                     and not kept_as(os.path.join(args.lists, 'skill-%d.html' % s['no']), 'page')]
            unread = [s['no'] for s in tops if s['no'] not in tips and s['no'] not in pages]
            no_icon = [s['no'] for s in tops if s['no'] in tips and not (
                tips[s['no']].get('icon') and kept_as(os.path.join(args.lists, *tips[s['no']]['icon'].split('/')), 'icon'))]
            print('%-12s skills %4d  pages to fetch %4d  kept but not in skill-tooltips.json %4d  icons not kept %4d'
                  % (cls, len(tops), len(pages), len(unread), len(no_icon)))
            word = cls.lower().replace(' ', '')
            with open(os.path.join(args.lists, 'class-pages-%s.txt' % word), 'w', encoding='utf-8') as fh:
                fh.write(','.join(map(str, pages)) + '\n')
            with open(os.path.join(args.lists, 'class-icons-%s.txt' % word), 'w', encoding='utf-8') as fh:
                fh.write(''.join(sorted({tips[n]['icon'][len('icons'):] + '\n' for n in no_icon if tips[n].get('icon')})))
            continue
        files, icons, missing = build_class(cls, specs, table, tips, args.lists, date, args.partial or args.check)
        if files is None:
            print('%-12s not written: %d pages not kept (run --missing)' % (cls, len(missing)))
            continue
        for spec, data in files.items():
            path = os.path.join(RESEARCH, folder_name(cls, spec), FILE_NAME)
            text = dump(data)
            if args.check:
                if not os.path.isfile(path):
                    continue
                with open(path, encoding='utf-8') as fh:
                    if fh.read() != text:
                        differences += 1
                        print('differs from the kept pages: ' + os.path.relpath(path, ROOT))
                continue
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, 'w', encoding='utf-8', newline='\n') as fh:
                fh.write(text)
            count = lambda field: sum(1 for e in data['skills'].values() if field in e)  # noqa: E731
            print('%-22s %3d skills: icon %3d, cooldown %3d, input %3d, damage %3d, effects %3d, protections %3d, pvp %3d%s'
                  % (folder_name(cls, spec), len(data['skills']), count('icon'), count('cooldown'), count('input'),
                     count('damage'), count('effects'), count('protections'), count('pvp'),
                     ', no page %d' % len(data['no_page']) if data.get('no_page') else ''))
        if not args.check:
            os.makedirs(ICONS, exist_ok=True)
            for stem, source in icons.items():
                target = os.path.join(ICONS, stem + '.webp')
                if not os.path.isfile(target):
                    shutil.copyfile(source, target)
    if args.check:
        print('%d files differ' % differences)
        sys.exit(1 if differences else 0)


if __name__ == '__main__':
    main()
