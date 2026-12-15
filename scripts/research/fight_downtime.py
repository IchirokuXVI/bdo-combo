"""Downtime in the two Golden Pig King fights (research code).

Reads the full skill sequences of S06 and S13 from
docs/research/ninja-succession/freestyle.md. For each tracked use, the time
to the next use beyond the skill's own full length (S01 sheet frames, plain
version) is downtime: time spent on untracked skills, skills used during
their own cooldown, movement, or nothing. Unidentified skills are given
60 frames.

Run from the repository root:
  python scripts/research/fight_downtime.py
"""
import re

NOM = {'Shadow Slash': 10, 'Cut Throat': 17, 'Shuriken Malice': 19, 'Fatal Blow': 12, 'Blade Spin': 33,
       'Fox Claw': 30, 'Black Moonlight': 37, 'Ghost Claw': 50, 'Shuriken Flight': 47, 'Heart Aiming': 24,
       'Evasive Shuriken Malice': 20, 'Smokescreen': 15, 'Beheading the Dead': 75, 'Moon Dive': 51,
       'Red Rain': 75, 'Shadow Stomp': 21, 'Dark Frenzy': 126, '12 s skill': 51}

s = open('docs/research/ninja-succession/freestyle.md', encoding='utf-8').read()
for name, head in (('S06', '## S06 Golden Pig King fight: full sequence'),
                   ('S13', '## S13 Golden Pig King fight: full sequence')):
    part = s[s.index(head):]
    j = part.find('\n## ', 5)
    part = part if j < 0 else part[:j]
    seq = [(float(t), k.strip()) for _, t, k in re.findall(r'^\| (\d+) \| ([\d.]+) \| ([^|]+?) \|', part, re.M)]
    tot = seq[-1][0]
    busy, gaps = 0.0, []
    for (t0, k), (t1, _) in zip(seq, seq[1:]):
        n = NOM.get(re.sub(r' \(.*\)', '', k), 60) / 60
        busy += min(t1 - t0, n)
        if t1 - t0 - n > 0.5:
            gaps.append((t0, k, t1 - t0 - n))
    print(f'{name}: {tot:.1f} s, {len(seq)} tracked uses')
    print(f'  downtime: {tot - busy:.1f} s ({(tot - busy) / tot * 100:.0f}%)')
    print(f'  gaps over 0.5 s: {len(gaps)}, {sum(g[2] for g in gaps):.1f} s; '
          f'over 1.5 s: {sum(g[2] >= 1.5 for g in gaps)}; longest {max(g[2] for g in gaps):.2f} s')
