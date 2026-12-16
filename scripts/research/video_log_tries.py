"""Skill start to follow-up skill start, from an input log plus per-try video scans (research only).

Used for docs/research/ninja-succession/practice-ghost-greeting-2026-12-16.md (S22),
practice-attack-speed-2026-12-16.md (S22, S23) and practice-ninja-step-2026-12-16.md (S24).
Inputs: the input_logger.py CSV, and one local-video-scan.js JSON per try named t_<log seconds>.json
(the scan of that try). OFFSET is the sync: video time = log time - OFFSET, found by matching
key-overlay onsets to logged presses. For each try it prints the first skill's key press (log, as
a video frame), when the follow-up's keys were all held, the first frame after that at which the
follow-up's tracker icon went dark, and the tracker icons that went dark near the first press.

Run in the folder holding the scans:
  python scripts/research/video_log_tries.py LOG.csv OFFSET [--icon R02] [--keys SHIFT,W,LMB] [--not KEY]
Defaults are Ghost Greeting (icon R02, keys Shift + W + LMB). Ninja Step: --icon R01 --keys W,RMB
--not LMB (LMB held as well would be Fatal Blow). Standard library only.
"""
import json, csv, glob, sys
OFF = float(sys.argv[2])
opt = dict(zip(sys.argv[3::2], sys.argv[4::2]))
ICON = opt.get('--icon', 'R02')
KEYS = opt.get('--keys', 'SHIFT,W,LMB').split(',')
NOT = opt.get('--not')
FIRST = {'Z': 'Decapitation', 'X': 'Moon Dive', 'RMB': 'RMB skill', 'E': 'Beheading', '1': 'key 1',
         'F': 'W+F skill', 'C': 'C skill'}
log = [(float(r['ms']) / 1000, r['event'], r['key']) for r in csv.DictReader(open(sys.argv[1])) if r['event'] in ('down', 'up')]
def fr(lt): return (lt - OFF) * 60
def held_at(key, lt):
    st = False
    for t, e, k in log:
        if t > lt: break
        if k == key: st = (e == 'down')
    return st
def chord_on(lt):
    return all(held_at(x, lt) for x in KEYS) and not (NOT and held_at(NOT, lt))
for f in sorted(glob.glob('t_*.json'), key=lambda f: float(f[2:-5])):
    lt0 = float(f[2:-5])
    d = json.load(open(f)); rows = d['rows']; inn = d['inn']
    F = [r['t'] * 60 for r in rows]
    gaps = sum(1 for a, b in zip(F, F[1:]) if round(b - a) != 1)
    lum = [[sum(p) / 3 for p in r['i']] for r in rows]
    def drops(name):
        j = inn.index(name); s = [l[j] for l in lum]
        # a drop: below 0.7 x the brightest of the 3 frames before, from a lit icon (> 60)
        out = []
        for k in range(3, len(s)):
            ref = max(s[k - 3:k])
            if ref > 60 and s[k] < 0.7 * ref and not (out and k - out[-1][0] <= 3):
                out.append((k, round(F[k])))
        return [x for _, x in out]
    cand = [(t, k) for t, e, k in log if e == 'down' and abs(t - lt0) < 0.05 and k in FIRST]
    t1, k1 = cand[0]
    p1 = fr(t1)
    chord = None
    for t, e, k in log:
        if t <= t1 or e != 'down' or k not in KEYS: continue
        if chord_on(t): chord = t; break
    after = [x for x in drops(ICON) if chord is not None and x >= fr(chord) - 1]
    fs = after[0] if after else None
    held_ok = fs is not None and chord_on(fs / 60 + OFF - 1 / 120)
    near = []
    for n in inn:
        ds = [x for x in drops(n) if -3 <= x - p1 <= 20 and n != ICON]
        if ds: near.append((ds[0] - p1, n))
    near = sorted(near, key=lambda x: abs(x[0]))[:3]
    print(f'{lt0:7.2f} {FIRST[k1]:13} press {p1:8.1f}  chord +{fr(chord) - p1 if chord else -1:5.1f}  '
          f'start +{(fs - p1) if fs else -1:5.1f}  held_at_start={held_ok} gaps={gaps} '
          f'first-icons {[(n, round(o, 1)) for o, n in near]}')
