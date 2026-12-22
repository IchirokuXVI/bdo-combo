"""Turn the kept BDO Codex skill pages into plain tooltip data (research only).

What it is for: the skill pages that codex_skill_lists.py --skill kept hold
the whole tooltip of a skill. This script reads the tooltip of each page and
writes it as data, one entry per skill number. It takes only what the page
shows: no totals, no DPS, no values from memory. A value the page does not
give is left out of the entry and counted as missing.

What it reads (in --lists, default .cache/codex-skill-lists):
    index.json, <type>.json   the skill lists: classes and icon of each number
    skill-<number>.html       the pages. Only the first tooltip card of a page
                              counts. A page whose card has no skill name is
                              not a skill page: it is listed, not read.
What it writes (--out, default <lists>/skill-tooltips.json):
    {"pages", "not_skill_pages", "counts": {field: {"have", "missing"}},
     "skills": [entry, ...]}  sorted by number. Entry fields, each left out
    when the page does not give it:
    number, name, classes (the lists, classes.md order), page_class (only when
    the page's class text differs), level, required_points, icon (relative to
    the lists folder), description (lines: the sentence about the skill, and
    before it any "Preceding Skill: [name]" or "Black Spirit's Rage" line the
    page shows there), command (lines), cooldown,
    resources ([{label, value}], every cost row), other_rows, damage
    ([{text, attack, percent, hits, rest}]), pvp (lines), effects (lines),
    links ([{text, applies_to, skill, numbers, top, level, part, scale,
    times, bonus, rest}]),
    lines (the whole description in page order; damage, pvp, effects and
    links are the same lines sorted into four lists, so their order among
    each other is only in lines),
    requirements (text), required_skills ([{number, name}]), add_on_effects.
    Every line of the page's description lands in exactly one of damage, pvp,
    effects or links, text unchanged apart from the HTML. The script checks
    that. A damage line is "<attack> damage <percent>% <hits>...", with or
    without "- " in front (text keeps it, attack does not); a pvp line has
    "PvP" and "damage"; a link says that the skill applies another skill's
    damage; every other line is an effect.
    A link holds only what the line says, nothing is computed or merged:
    applies_to (the text before "applies"), skill (the other skill's name),
    numbers (the skill numbers of that name, in the lists, that share a class
    with the entry, by rank; top is the highest rank), level (true for
    "<name> level's" or "<name>'s level"), part (which damage), scale and
    times ("x1.5 x2"; with one factor only times), bonus ("+15%"), rest
    (what follows the amount). Every key but text is left out when the line
    or the lists do not give it.

Run, from any folder (standard library only, downloads nothing):
    python -B scripts/research/skill_tooltips.py
    python -B scripts/research/skill_tooltips.py --lists DIR --out FILE
"""
import argparse
import html
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from skill_classes import DEFAULT_LISTS, RANK, classes_md, rank_number, read_lists, text  # noqa: E402
from codex_skill_lists import ICON_ADDRESS  # noqa: E402

CARD = '<div class="card item_info'
CARD_ENDS = (CARD, '<div class="addon_info', '<video', '<script')
# The tags of the pages, by name: a tooltip prints the heading of a block in
# angle brackets too ("<Marni Rounds>", "<Heuklang Effect>"), and that is text.
TAG = re.compile(r'</?(?:a|b|body|br|button|div|em|font|footer|form|h5|head|hr|html|i|img|input|label|li|link'
                 r'|meta|nav|ol|p|script|small|source|span|strong|table|td|textarea|title|tr|u|ul|video)'
                 r'(?![A-Za-z0-9])[^>]*>')
ROW = re.compile(r'<tr><td>(.*?)</td><td>(.*?)</td></tr>', re.S)
# The attack may start with a count ("0 and 1 times charged attack"), never
# with a percent or a sign ("71.76% damage in PvP only", "-5% damage ...").
DAMAGE = re.compile(r'^(?:- )?(?P<attack>(?!\d[\d.,]*%)[^%+\-].*?) [Dd]amage (?P<percent>\d[\d.,]*%)'
                    r'(?: (?P<hits>x ?\d+|\d+))?(?P<rest>.*)$')
APPLIES = re.compile(r'^(?:(?P<to>.+?) )?[Aa]pplies (?P<tail>.+)$')
POSSESSIVE = re.compile(r"^(.+?)(?:'s|')(?= )")
LEVEL_OF = re.compile(r"^(.+?)(?= level's )")
AMOUNT = re.compile(r'^(?P<part>.*?) (?:(?P<first>x\d+(?:\.\d+)?)(?: (?P<second>x\d+(?:\.\d+)?))?'
                    r'|(?P<bonus>\+\d+(?:\.\d+)?%))(?P<rest>.*)$')
NO_AMOUNT = re.compile(r'^(?P<part>damage(?: and (?:all )?effects)?)(?P<rest>.*)$')
KNOWN_ROWS = ('Required Level', 'Required Points', 'Cooldown')
FIELDS = ('name', 'classes', 'page_class', 'level', 'required_points', 'icon',
          'description', 'command', 'cooldown', 'resources', 'other_rows',
          'lines', 'damage', 'pvp', 'effects', 'links', 'requirements',
          'required_skills', 'add_on_effects')


def plain(fragment):
    """The text of a piece of html: tags removed, entities unescaped, runs of
    white space (they come from removed tags) made one space, trimmed."""
    return re.sub(r'\s+', ' ', html.unescape(TAG.sub('', fragment))).strip()


def lines_of(fragment):
    """The non-empty text lines of a fragment whose lines end with <br>."""
    return [t for t in (plain(x) for x in re.split(r'<br\s*/?>', fragment)) if t]


def tooltip(page):
    """The html of the first tooltip card of a page ('' when there is none)."""
    start = page.find(CARD)
    if start < 0:
        return ''
    ends = [page.find(e, start + len(CARD)) for e in CARD_ENDS]
    return page[start:min([e for e in ends if e >= 0] + [len(page)])]


def span(card, tag):
    m = re.search(r'class="%s">(.*?)</span>' % tag, card, re.S)
    return plain(m.group(1)) if m else None


def parse_line(line):
    """('damage', part dict) | ('pvp', None) | ('effects', None)."""
    m = DAMAGE.match(line)
    if m:
        return 'damage', {k: v.strip() for k, v in m.groupdict().items() if v and v.strip()}
    if 'PvP' in line and 'damage' in line.lower():
        return 'pvp', None
    return 'effects', None


def parse_link(line, names):
    """The link of an effect line, without numbers and top, or None when the
    line does not apply another skill's damage. names: the skill names, rank
    numeral stripped, of the entry's classes."""
    if 'damage' not in line:
        return None
    body = line[2:] if line.startswith('- ') else line
    m = APPLIES.match(body)
    tail = m.group('tail') if m else body
    known = [n for n in names
             if tail.startswith(n) and tail[len(n):].startswith(("'s ", "' ", ' '))]
    if known:
        skill = max(known, key=len)
    else:
        # without "applies", only "<name> level's ..." names a skill for sure
        found = (POSSESSIVE if m else LEVEL_OF).match(tail)
        if not found:
            return None
        skill = found.group(1)
    if not m and not re.search(r'damage x\d', tail):
        return None
    after = re.sub(r"^(?:'s|')", '', tail[len(skill):])
    level = re.match(r" level(?:'s)? ", after)
    after = after[level.end():] if level else after.lstrip()
    amount = AMOUNT.match(after) or NO_AMOUNT.match(after)
    got = amount.groupdict() if amount else {'part': after}
    if 'damage' not in got['part']:
        return None
    rest = (got.get('rest') or '').strip()
    link = {'text': line, 'applies_to': m and m.group('to'), 'skill': skill,
            'level': bool(level), 'part': got['part'],
            'scale': got.get('first') if got.get('second') else None,
            'times': got.get('second') or got.get('first'), 'bonus': got.get('bonus'),
            'rest': None if rest == '.' else rest}
    return {k: v for k, v in link.items() if v}


def add_links(e, by_name, info, oddities):
    """Move the lines of e['effects'] that are links to e['links']."""
    mine = set(e.get('classes', []))
    shared = {}  # name -> numbers of that name that share a class with e
    for name, numbers in by_name.items():
        found = [n for n in numbers if mine & set(info[n][0])]
        if found:
            shared[name] = found
    effects, links = [], []
    for line in e.get('effects', []):
        link = parse_link(line, shared)
        if not link:
            effects.append(line)
            continue
        numbers = sorted(shared.get(link['skill'], []), key=lambda n: (by_name[link['skill']][n], n))
        if numbers:
            link.update(numbers=numbers, top=numbers[-1])
        else:
            oddities.setdefault('link to a skill not found', []).append('%d: %s' % (e['number'], line))
        if e['number'] in numbers:
            oddities.setdefault('link to the entry itself', []).append(e['number'])
        links.append(link)
    e.pop('effects', None)
    if effects:
        e['effects'] = effects
    if links:
        e['links'] = links


def parse_page(card):
    """The entry of one tooltip card, without number, classes and icon."""
    e = {}
    for field, tag in (('name', 'tag_skill_name'),
                       ('level', 'tag_required_level'), ('required_points', 'tag_required_skill_points'),
                       ('cooldown', 'tag_cooldown'), ('page_class', 'tag_required_class')):
        v = span(card, tag)
        if v:
            e[field] = v
    # the description has spans of its own ("Preceding Skill: [name]"), so it
    # is read up to the rule that follows it, not up to the first </span>
    m = re.search(r'<span class="tag_skill-description">(.*?)</span>\s*<hr', card, re.S)
    if m and lines_of(m.group(1)):
        e['description'] = lines_of(m.group(1))
    m = re.search(r'<span class="tag_control">(.*?)</span></td>', card, re.S)
    if m and lines_of(m.group(1)):
        e['command'] = lines_of(m.group(1))
    table = re.search(r'<table>\s*(<tr><td>Required Level.*?)</table>', card, re.S)
    for label, raw in ROW.findall(table.group(1)) if table else []:
        label, value = plain(label), plain(raw).lstrip(':').strip()
        if label in KNOWN_ROWS:
            continue
        tagged = re.search(r'class="tag_required_\w+">(.*?)</span>', raw, re.S)
        if label.lstrip('- ').startswith('Required'):
            e.setdefault('resources', []).append({'label': label, 'value': plain(tagged.group(1)) if tagged else value})
        else:
            e.setdefault('other_rows', []).append({'label': label, 'value': value})
    m = re.search(r'Requirements:(.*?)</td>', card, re.S)
    if m:
        e['requirements'] = ' | '.join(lines_of(m.group(1)))
        found = re.findall(r'href="/us/skill/(\d+)/"[^>]*><span class="tag_required_skill">(.*?)</a>', m.group(1), re.S)
        if found:
            e['required_skills'] = [{'number': int(n), 'name': plain(t)} for n, t in found]
    m = re.search(r'<div id="description">(.*?)</div>', card, re.S)
    if m and lines_of(m.group(1)):
        e['lines'] = lines_of(m.group(1))
    for line in e.get('lines', []):
        bucket, parts = parse_line(line)
        e.setdefault(bucket, []).append(dict(text=line, **parts) if parts else line)
    m = re.search(r'<div class="collapse" id="awakeningeffects_\d+">(.*?)</div>', card, re.S)
    if m and lines_of(m.group(1)):
        e['add_on_effects'] = lines_of(m.group(1))
    return e


def read_all(lists_dir):
    names = [c for c, _ in classes_md()]
    lists, _, _, _ = read_lists(lists_dir, names)
    info = {}  # number -> (classes, icon address)
    by_name = {}  # name without rank -> {number: rank}
    for cls in names:
        for r in lists.get(cls, []):
            classes, icon = info.setdefault(int(r[0]), ([], None))
            classes.append(cls)
            name = text(r[2])
            by_name.setdefault(RANK.sub('', name), {})[int(r[0])] = rank_number(name)
            found = ICON_ADDRESS.findall(str(r[1]))
            if icon is None and found:
                info[int(r[0])] = (classes, found[0])
    return info, by_name


def main():
    ap = argparse.ArgumentParser(description='Skill pages to plain tooltip data.')
    ap.add_argument('--lists', default=DEFAULT_LISTS)
    ap.add_argument('--out')
    args = ap.parse_args()
    out = args.out or os.path.join(args.lists, 'skill-tooltips.json')
    info, by_name = read_all(args.lists)
    files = sorted(int(m.group(1)) for f in os.listdir(args.lists)
                   for m in [re.fullmatch(r'skill-(\d+)\.html', f)] if m)
    skills, not_skill, oddities = [], [], {}
    lines_in = {'damage': 0, 'pvp': 0, 'effects': 0, 'links': 0}
    for n in files:
        with open(os.path.join(args.lists, 'skill-%d.html' % n), encoding='utf-8', errors='replace') as fh:
            page = fh.read()
        card = tooltip(page)
        if 'tag_skill_name' not in card:
            not_skill.append(n)
            continue
        e = {'number': n}
        e.update(parse_page(card))
        if n in info:
            e['classes'] = info[n][0]
            if info[n][1]:
                e['icon'] = 'icons' + info[n][1]
        else:
            oddities.setdefault('page in no list', []).append(n)
        if e.get('page_class') and {x.strip() for x in e['page_class'].split(',')} == set(e.get('classes', [])):
            del e['page_class']
        add_links(e, by_name, info, oddities)
        header = re.search(r'ID: (\d+)', card)
        if not header or int(header.group(1)) != n:
            oddities.setdefault('card id differs from file name', []).append(n)
        # every description line lands in exactly one bucket, text unchanged
        m = re.search(r'<div id="description">(.*?)</div>', card, re.S)
        want = lines_of(m.group(1)) if m else []
        got = [x['text'] if isinstance(x, dict) else x for k in lines_in for x in e.get(k, [])]
        if sorted(want) != sorted(got):
            sys.exit('line check failed for skill %d' % n)
        for k in lines_in:
            lines_in[k] += len(e.get(k, []))
        if e.get('icon') and not os.path.isfile(os.path.join(args.lists, *e['icon'].split('/'))):
            oddities.setdefault('icon file not kept', []).append(n)
        skills.append(e)
    counts = {f: {'have': sum(1 for s in skills if f in s), 'missing': sum(1 for s in skills if f not in s)}
              for f in ('number',) + FIELDS}
    data = {'pages': len(skills), 'not_skill_pages': not_skill, 'counts': counts, 'skills': skills}
    with open(out, 'w', encoding='utf-8', newline='\n') as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1)
        fh.write('\n')

    print('pages read: %d; not skill pages: %d %s' % (len(skills), len(not_skill), not_skill))
    print('description lines: ' + ', '.join('%s %d' % kv for kv in lines_in.items()))
    for f, c in counts.items():
        print('  %-16s have %5d  missing %5d' % (f, c['have'], c['missing']))
    links = [(s['number'], x) for s in skills for x in s.get('links', [])]
    several = [n for n, x in links if len({tuple(info[i][0]) for i in x.get('numbers', [])}) > 1]
    print('links: %d, in %d entries; without numbers: %d; numbers of more than one class set: %d %s'
          % (len(links), len({n for n, _ in links}), sum(1 for _, x in links if 'numbers' not in x),
             len(several), sorted(set(several))[:10]))
    shapes = {}  # damage-with-number lines left in effects, by shape
    labels = set()
    for s in skills:
        for x in s.get('effects', []):
            if re.search(r'damage \d[\d.,]*%|damage x\d', x):
                shapes.setdefault(re.sub(r'\d+(\.\d+)?', '#', x), x)
        labels.update(r['label'] for r in s.get('other_rows', []))
    print('oddities:')
    for k, v in oddities.items():
        if k == 'link to a skill not found':  # every one, to be resolved by hand
            print('  %s: %d' % (k, len(v)))
            for x in v:
                print('    ' + x)
        else:
            print('  %s: %d %s' % (k, len(v), v[:10]))
    print('  unknown table row labels: %s' % (sorted(labels) or 'none'))
    print('  damage lines with a number that stayed in effects: %d shapes (first 40):' % len(shapes))
    for shape in sorted(shapes)[:40]:
        print('    ' + shape)


if __name__ == '__main__':
    main()
