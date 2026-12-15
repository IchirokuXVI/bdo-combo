"""Skill inputs from a local-video-scan.js JSON (research only).

Lists every skill input read from the key overlay (a key turns yellow while held) and checks it
against the skill tracker (the icon goes dark on the frame the skill starts). Used for
docs/research/ninja-succession/practice-c1-2026-12-15.md.

Run:  python scripts/research/video_key_events.py scan.json [t0 t1]
Output per input: video time, frame (time x 60), frames since the previous input, skill, keys
held, and trk+N = the tracker icon went dark N frames after the key lit (trk-none = it did not).
Inputs that are a lone mouse button are printed as "?" (clicks on the UI or basic attacks).
Standard library only.
"""
import json, sys
d = json.load(open(sys.argv[1]))
t0 = float(sys.argv[2]) if len(sys.argv) > 2 else 0
t1 = float(sys.argv[3]) if len(sys.argv) > 3 else 1e9
rows = []
for r in d['rows']:
    if rows and r['t'] <= rows[-1]['t'] + 1e-3:
        continue
    rows.append(r)
kn = d['kn']; inn = d['inn']
F = [round(r['t'] * 60) for r in rows]
lit = [{kn[i] for i, k in enumerate(r['k']) if (k[0] + k[1]) / 2 - k[2] > 40} for r in rows]
lum = [[sum(px) / 3 for px in r['i']] for r in rows]
ref = [sorted(l[j] for l in lum)[int(len(lum) * 0.9)] for j in range(len(inn))]
ICON = {'Decapitation': 'L33', 'Moon Dive': 'L34', 'Smokescreen': 'L35', 'Cut Throat': 'L32',
        'Shadow Stomp': 'L31', 'Malice': 'L11', 'Evasive Malice': 'L15', 'Shuriken Flight': 'L24',
        'Beheading': 'L10', 'Fox Claw': 'L21', 'Fatal Blow': 'L12', 'Shadow Slash': 'L13',
        'Heart Aiming': 'L14', 'Red Rain': 'L04', 'Ghost Greeting': 'R02'}
def name(ch, key):
    s = ch
    if key == 'Z' and 'SHIFT' in s: return 'Decapitation'
    if key == 'X' and 'SHIFT' in s: return 'Moon Dive'
    if key == 'C' and 'SHIFT' in s: return 'Black Moonlight'
    if key == 'E' and 'SHIFT' in s: return 'Beheading'
    if key == 'E' and 'S' in s: return 'Shadow Stomp'
    if key == 'SPACE': return 'Smokescreen'
    if key == 'F' and 'SHIFT' in s: return 'Boss Slaughter'
    if key == 'F': return 'Cut Throat'
    if key == 'Q' and 'S' in s: return 'Shuriken Flight'
    if key == 'Q' and ('A' in s or 'D' in s): return 'Evasive Malice'
    if key == 'Q': return 'Malice'
    if key in 'LR':
        if 'L' in s and 'SHIFT' in s and 'W' in s and 'R' not in s: return 'Ghost Greeting'
        if 'L' in s and 'R' in s and 'W' in s: return 'Fatal Blow'
        if 'SHIFT' in s and 'R' in s: return 'Fox Claw'
        if 'S' in s and 'R' in s and 'L' not in s: return 'Red Rain'
        if 'L' in s and 'R' in s: return 'Heart Aiming'
        if 'L' in s and ('A' in s or 'D' in s): return 'Shadow Slash'
    return '?'
ACTION = ['Z', 'X', 'C', 'E', 'Q', 'F', 'SPACE', 'L', 'R']
evs = []
for n in range(1, len(rows)):
    for k in ACTION:
        if k in lit[n] and k not in lit[n - 1]:
            ch = set()
            for m in range(max(0, n - 4), min(len(rows), n + 5)):
                ch |= lit[m]
            evs.append((n, k, ch))
# merge L/R presses that belong to the same chord (within 4 frames)
merged = []
for n, k, ch in evs:
    if merged and k in 'LR' and merged[-1][1] in 'LR' and n - merged[-1][0] <= 4:
        continue
    merged.append((n, k, ch))
prev = None
for n, k, ch in merged:
    if not (t0 <= rows[n]['t'] <= t1):
        continue
    nm = name(ch, k)
    conf = ''
    ic = ICON.get(nm)
    if ic:
        j = inn.index(ic)
        hit = [F[m] - F[n] for m in range(max(1, n - 3), min(len(rows), n + 4))
               if lum[m][j] < 0.8 * ref[j] and lum[m - 1][j] >= 0.8 * ref[j]]
        conf = f'trk{hit[0]:+d}' if hit else 'trk-none'
    gap = '' if prev is None else f'{F[n] - prev:4d}'
    print(f'{rows[n]["t"]:9.3f} f{F[n]:6d} {gap:>5}  {nm:16s} {"+".join(sorted(ch)):22s} {conf}')
    prev = F[n]
