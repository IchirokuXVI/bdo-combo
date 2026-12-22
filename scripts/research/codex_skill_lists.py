"""Download the skill list of every class from BDO Codex (research only).

What it is for: the app works out a character's class from the skill numbers
in its file, so it needs to know which classes each skill number belongs to.
BDO Codex publishes one list per class:
    https://bdocodex.com/query.php?a=skills&type=<class>&l=us
This script downloads that list for each class of docs/research/classes.md,
one request per class with a pause between them, and keeps each answer as
it came, so the site is read once. It builds no table: that is a later step,
done from the kept files.

Run, from any folder (standard library only):
    python scripts/research/codex_skill_lists.py
    python scripts/research/codex_skill_lists.py --only Ninja,Kunoichi
    python scripts/research/codex_skill_lists.py --type "Dark Knight=dark_knight"
    python scripts/research/codex_skill_lists.py --icons
    python scripts/research/codex_skill_lists.py --icons --only Ninja,Kunoichi

--out DIR     where the files go; default .cache/codex-skill-lists in the
              repository (not committed)
--delay N     seconds between two requests; default 10
--only A,B    only these classes, by the names of classes.md
--type C=T    the word the site uses for class C, when it is not the name in
              lower case without spaces; may be given several times
--again       download a class again even when its file is already there
--skill A,B   download the pages of these skill numbers and no class list
              (skill-<number>.html). A page already there is skipped.
              @FILE reads the numbers from the last line of FILE, such as
              awakening-candidates.txt of skill_classes.py
--icons       download the icon picture of every skill in the kept lists and
              no class list. The ranks of a skill share one picture, so each
              distinct address is asked once. A picture goes to
              icons/<the path its address has>; one already there is
              skipped. With --only, only the pictures of those classes'
              skills (by the class each row names). With --addresses FILE,
              only the addresses in FILE (one per line, such as
              class-icons-<class>.txt of class_skill_data.py --missing).

A class whose file is already there is skipped, so after a failure the same
command only asks for what is missing. The script stops after three failures
in a row, in case the site is refusing it.

Files written to --out:
    <type>.json   the site's answer for one class, unchanged
    index.json    per class: the type used, the address, the time it was
                  read, the number of rows and the class names in them
    skill-<number>.html   a skill page, unchanged (--skill)
    icons/...     the icon pictures, unchanged (--icons)
A class is reported as a problem when its list is empty or its rows name
another class; its type word is then probably wrong (see --type).
"""
import argparse
import datetime
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
CLASSES_MD = os.path.join(ROOT, 'docs', 'research', 'classes.md')
DEFAULT_OUT = os.path.join(ROOT, '.cache', 'codex-skill-lists')
URL = 'https://bdocodex.com/query.php?a=skills&type={type}&l=us'
USER_AGENT = 'skill-list-reader/1.0 (run by hand, one request per class)'
SKILL_URL = 'https://bdocodex.com/us/skill/{id}/'
SITE = 'https://bdocodex.com'
ICON_COLUMN = 1
ICON_ADDRESS = re.compile(r'src="(/[^"?#]+)"')
CLASS_COLUMN = 4  # row: id, icon, name, level, class, flag
MAX_FAILURES_IN_A_ROW = 3


def class_names():
    """The class names of classes.md, in its order."""
    names = []
    with open(CLASSES_MD, encoding='utf-8') as fh:
        for line in fh:
            m = re.match(r'\|\s*\d+\s*\|\s*([^|]+?)\s*\|', line)
            if m:
                names.append(m.group(1))
    return names


def default_type(name):
    return name.lower().replace(' ', '')


def read_rows(path):
    """The rows of a kept answer, or None when the file is not a list."""
    try:
        with open(path, encoding='utf-8-sig') as fh:
            rows = json.load(fh)['aaData']
    except (OSError, ValueError, KeyError, TypeError):
        return None
    return rows if isinstance(rows, list) else None


def classes_in(rows):
    return sorted({str(r[CLASS_COLUMN]) for r in rows if len(r) > CLASS_COLUMN})


def download(url, kind=None):
    """The answer's bytes. kind 'page' or 'icon': an answer that is not one
    is an error, so it is never kept. The site sometimes answers any address
    with a small page that checks whether the reader is a robot (13,602
    bytes, no title); that is a refusal: the caller stops after three and
    the download is tried again later, never worked around."""
    req = urllib.request.Request(url, headers={'User-Agent': USER_AGENT})
    with urllib.request.urlopen(req, timeout=60) as res:
        body = res.read()
    if kind and not is_kind(body, kind):
        raise OSError('the site did not answer with the %s (%d bytes); not kept' % (kind, len(body)))
    return body


def is_kind(body, kind):
    """Whether bytes are a picture ('icon': WebP or PNG) or a page with a
    title ('page')."""
    if kind == 'icon':
        return body[:4] == b'RIFF' or body[:8] == b'\x89PNG\r\n\x1a\n'
    return b'<title' in body


def kept_as(path, kind):
    """Whether the file is there and is what it should be: a file that
    holds a refusal of the site is read again."""
    try:
        with open(path, 'rb') as fh:
            return is_kind(fh.read(), kind)
    except OSError:
        return False


def icon_addresses(folder, only):
    """The distinct icon addresses in the kept lists, sorted. only: the
    class names whose rows count, or empty for every row."""
    try:
        with open(os.path.join(folder, 'index.json'), encoding='utf-8') as fh:
            index = json.load(fh)
    except (OSError, ValueError):
        sys.exit('No index.json in ' + folder + ': download the lists first.')
    found = set()
    for word in sorted({e.get('type') for e in index.values() if e.get('type')}):
        for r in read_rows(os.path.join(folder, word + '.json')) or []:
            if len(r) <= CLASS_COLUMN or (only and str(r[CLASS_COLUMN]) not in only):
                continue
            found.update(ICON_ADDRESS.findall(str(r[ICON_COLUMN])))
    return sorted(found)


def icon_path(folder, address):
    """Where the picture of this address is kept, or None for an address
    that would leave the icons folder."""
    parts = address.strip('/').split('/')
    if not parts or any(x in ('', '.', '..') or ':' in x or '\\' in x for x in parts):
        return None
    return os.path.join(folder, 'icons', *parts)


def download_icons(args):
    only = [n.strip() for n in args.only.split(',')] if args.only else []
    if args.addresses:
        with open(args.addresses.lstrip('@'), encoding='utf-8') as fh:
            addresses = sorted({a.strip() for a in fh.read().split() if a.strip()})
    else:
        addresses = icon_addresses(args.out, only)
    if not addresses:
        sys.exit('No icon address found in the lists of ' + args.out)
    failures = 0
    asked = False
    saved = skipped = failed = 0
    for i, address in enumerate(addresses, 1):
        path = icon_path(args.out, address)
        if path is None:
            print(f'{i}/{len(addresses)} icon {address}: FAILED, not a usable path', flush=True)
            failed += 1
            continue
        if kept_as(path, 'icon') and not args.again:
            skipped += 1
            continue
        if asked:
            time.sleep(args.delay)
        asked = True
        try:
            body = download(SITE + urllib.parse.quote(address), 'icon')
        except (urllib.error.URLError, OSError) as err:
            print(f'{i}/{len(addresses)} icon {address}: FAILED, {err}', flush=True)
            failed += 1
            failures += 1
            if failures >= MAX_FAILURES_IN_A_ROW:
                sys.exit('Three failures in a row: stopping.')
            continue
        failures = 0
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, 'wb') as fh:
            fh.write(body)
        saved += 1
        print(f'{i}/{len(addresses)} icon {address}: downloaded, {len(body)} bytes', flush=True)
    print(f'{len(addresses)} icons: {saved} saved, {skipped} already there, {failed} failed', flush=True)


def main():
    p = argparse.ArgumentParser(description='Download the skill list of every class from BDO Codex.')
    p.add_argument('--out', default=DEFAULT_OUT)
    p.add_argument('--delay', type=float, default=10.0)
    p.add_argument('--only', default='')
    p.add_argument('--type', action='append', default=[], metavar='CLASS=TYPE')
    p.add_argument('--again', action='store_true')
    p.add_argument('--skill', default='')
    p.add_argument('--icons', action='store_true')
    p.add_argument('--addresses', default='')
    args = p.parse_args()

    if args.icons:
        download_icons(args)
        return

    if args.skill:
        os.makedirs(args.out, exist_ok=True)
        text = args.skill
        if text.startswith('@'):
            with open(text[1:], encoding='utf-8') as fh:
                text = fh.read().strip().splitlines()[-1]
        numbers = [n.strip() for n in text.split(',')]
        for number in numbers:
            if not number.isdigit():
                sys.exit('--skill needs skill numbers, got: ' + number)
        failures = 0
        asked = False
        for i, number in enumerate(numbers, 1):
            path = os.path.join(args.out, f'skill-{number}.html')
            if kept_as(path, 'page') and not args.again:
                continue
            if asked:
                time.sleep(args.delay)
            asked = True
            try:
                body = download(SKILL_URL.format(id=number), 'page')
            except (urllib.error.URLError, OSError) as err:
                print(f'{i}/{len(numbers)} skill {number}: FAILED, {err}', flush=True)
                failures += 1
                if failures >= MAX_FAILURES_IN_A_ROW:
                    sys.exit('Three failures in a row: stopping.')
                continue
            failures = 0
            with open(path, 'wb') as fh:
                fh.write(body)
            print(f'{i}/{len(numbers)} skill {number}: downloaded, {len(body)} bytes', flush=True)
        return

    names = class_names()
    if not names:
        sys.exit('No class found in ' + CLASSES_MD)
    types = {n: default_type(n) for n in names}
    for pair in args.type:
        cls, _, word = pair.partition('=')
        if cls not in types or not word:
            sys.exit('--type needs CLASS=TYPE with a class of classes.md, got: ' + pair)
        types[cls] = word
    if args.only:
        wanted = [n.strip() for n in args.only.split(',')]
        unknown = [n for n in wanted if n not in types]
        if unknown:
            sys.exit('Not a class of classes.md: ' + ', '.join(unknown))
        names = [n for n in names if n in wanted]

    os.makedirs(args.out, exist_ok=True)
    index_path = os.path.join(args.out, 'index.json')
    try:
        with open(index_path, encoding='utf-8') as fh:
            index = json.load(fh)
    except (OSError, ValueError):
        index = {}

    problems = []
    failures = 0
    asked = False
    for name in names:
        word = types[name]
        path = os.path.join(args.out, word + '.json')
        url = URL.format(type=urllib.parse.quote(word))
        rows = None if args.again else read_rows(path)
        if rows:
            print(f'{name}: already there, {len(rows)} rows')
        else:
            if asked:
                time.sleep(args.delay)
            asked = True
            try:
                body = download(url)
            except (urllib.error.URLError, OSError) as err:
                print(f'{name}: FAILED, {err}')
                problems.append(f'{name}: not downloaded ({err})')
                failures += 1
                if failures >= MAX_FAILURES_IN_A_ROW:
                    print('Three failures in a row: stopping.')
                    break
                continue
            failures = 0
            with open(path, 'wb') as fh:
                fh.write(body)
            rows = read_rows(path)
            index[name] = {
                'type': word,
                'url': url,
                'read': datetime.datetime.now().astimezone().isoformat(timespec='seconds'),
                'bytes': len(body),
            }
            print(f'{name}: downloaded, {len(body)} bytes')

        entry = index.setdefault(name, {'type': word, 'url': url})
        entry['rows'] = len(rows) if rows is not None else None
        entry['classes'] = classes_in(rows) if rows else []
        if rows is None:
            problems.append(f'{name}: the answer is not a skill list (type "{word}")')
        elif not rows:
            problems.append(f'{name}: the list is empty (type "{word}")')
        elif entry['classes'] != [name]:
            problems.append(f'{name}: the rows name {entry["classes"]} (type "{word}")')

        with open(index_path, 'w', encoding='utf-8') as fh:
            json.dump(index, fh, indent=1)

    print()
    print(f'Files are in {args.out}')
    if problems:
        print(f'{len(problems)} problem(s):')
        for line in problems:
            print('  ' + line)
        sys.exit(1)
    print('No problem found.')


if __name__ == '__main__':
    main()
