"""Tries marked with a skill, read from a video_cells.py CSV (research only).

What it is for: the owner marks each try in a practice recording by using a marker skill
(Throwing Kick, quick slot 5, on 2026-12-18). This script finds every use of the marker (the
gold frame of its icon stays dark for the cooldown), and for the seconds before each one prints the timeline: key overlay presses
(a key is lit while its patch is yellow), the frame each tracker icon goes dark, and whether
the buff icon is lit. Frames are counted at 60 per second from the start of the video.

Run:  python scripts/research/video_tries.py CELLS.csv [--mark TKf] [--back 9] [--only N,M] [--sudden]
--sudden also catches dim slots: an icon counts as dark when it falls below 85% of its darkest
value in the 5 frames before. It picks up light-effect flicker too, so check its output.
Standard library only. Used for docs/research/ninja-succession/practice-dark-frenzy-2026-12-18.md.
"""
import csv, sys

a = sys.argv[1:]
path = a[0]
MARK = a[a.index('--mark') + 1] if '--mark' in a else 'TKf'
BACK = float(a[a.index('--back') + 1]) if '--back' in a else 9.0
ONLY = {int(x) for x in a[a.index('--only') + 1].split(',')} if '--only' in a else None

KEYS = ['TAB', 'Q', 'W', 'E', 'A', 'S', 'D', 'F', 'SHIFT', 'Z', 'X', 'C', 'SPACE', 'L', 'R']

with open(path) as f:
    r = csv.reader(f)
    head = next(r)
    rows = [list(map(int, x[:1])) + [float(x[1])] + list(map(int, x[2:])) for x in r]
names = [h[:-2] for h in head[2::3]]
col = {n: 2 + 3 * i for i, n in enumerate(names)}
N = len(rows)


def rgb(i, n):
    c = col[n]
    return rows[i][c], rows[i][c + 1], rows[i][c + 2]


def lum(i, n):
    r_, g, b = rgb(i, n)
    return 0.3 * r_ + 0.59 * g + 0.11 * b


def lit(i, k):
    r_, g, b = rgb(i, k)
    return (r_ + g) / 2 - b > 40


SUDDEN = '--sudden' in a
ICONS = [n for n in names if n not in KEYS and n != 'BUFF']


def dark_starts(n, i0, i1, drop=0.6, look=20):
    """Frames where icon n falls below `drop` x its brightest value of the `look` frames before,
    and stays below for 20 frames."""
    out = []
    if SUDDEN:
        for i in range(max(i0, 5), i1):
            if lum(i, n) < 0.85 * min(lum(j, n) for j in range(i - 5, i)):
                if not out or i - out[-1] > 30:
                    out.append(i)
        return out
    for i in range(max(i0, look), min(i1, N - 20)):
        ref = max(lum(j, n) for j in range(i - look, i))
        if ref < 25:
            continue
        if lum(i, n) < drop * ref and all(lum(j, n) < drop * ref + 5 for j in range(i, i + 20)):
            if not out or i - out[-1] > 60:
                out.append(i)
    return out


def cooldown_runs(n, below=62, min_len=150):
    """First frame of every run of at least min_len frames with the point darker than `below`:
    the marker's gold frame goes dark for its whole cooldown."""
    out, s = [], None
    for i in range(N):
        if lum(i, n) < below:
            s = i if s is None else s
        else:
            if s is not None and i - s >= min_len:
                out.append(s)
            s = None
    return out


marks = cooldown_runs(MARK)


def chord(i):
    return {k for k in KEYS if lit(i, k)}


def presses(i0, i1):
    ev = []
    for i in range(max(1, i0), i1):
        now, before = chord(i), chord(i - 1)
        new = now - before
        if new:
            ev.append((i, sorted(new), sorted(now)))
    return ev


print(f'{len(marks)} marks of {MARK}:', ' '.join(f'{i / 60:.2f}' for i in marks))
for t, m in enumerate(marks, 1):
    if ONLY and t not in ONLY:
        continue
    i0 = max(0, int(m - BACK * 60), marks[t - 2] + 30 if t > 1 else 0)
    print(f'\n== try {t}: mark at frame {m} ({m / 60:.2f} s); window from {i0} ({i0 / 60:.2f} s)')
    b = lum(i0, 'BUFF'), lum(m, 'BUFF')
    print(f'   BUFF patch lum at window start {b[0]:.0f}, at mark {b[1]:.0f}')
    ev = [(i, 'key', '+'.join(new) + ' [' + '+'.join(now) + ']') for i, new, now in presses(i0, m + 1)]
    for n in ICONS:
        if n in (MARK, 'TK'):
            continue
        for i in dark_starts(n, i0, m + 1):
            ev.append((i, 'icon', n))
    for i, kind, s in sorted(ev):
        print(f'   {i:6d} {i - i0:5d}  {kind:4s} {s}')
