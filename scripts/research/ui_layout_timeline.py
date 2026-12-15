"""Timeline of a Succession Ninja loop, for the UI layout research.

For each step of a loop: start time, and for each skill how much spare
cooldown it has (time between two uses minus the cooldown, across the
wrap-around). A skill with little spare is one the player must check before
pressing; a skill with a lot is always ready. Feeds
scripts/research/ninja-ui-layout.html and docs/research/ui-layout/ninja-l2.md.

Times follow ninja_loop_search.check (counted time = best frames x 1.04).
Run from this folder:
    python ui_layout_timeline.py "CT ~FC BM ..."     (default: loop L2)
    python ui_layout_timeline.py --json              (one line, for the page)
"""
import json
import sys

import ninja_loop_search as L

L2 = 'CT ~FC BM SF M FB SS HA EM ST ~BS ~DC MD SM SS ~FC BH GC SF M FB SS ~EM ST RR DF'


def timeline(seq):
    items = L.parse(seq)
    T, starts = 0.0, []
    for i, (s, w) in enumerate(items):
        if i:
            a = items[i - 1][0]
            T += L.GEN[a] if w else L.t(a, s)   # L2 waits are 0 frames
        starts.append(T)
    _, loop_f, wait_f = L.check(seq)
    if wait_f > 1e-9:
        raise SystemExit('loop has real waits; this script does not place them')
    sec = lambda f: f * L.M / 60
    uses = {}
    for (s, _), f in zip(items, starts):
        uses.setdefault(L.K(s), []).append(f)
    slack = {}
    for k, fs in uses.items():
        gaps = [b - a for a, b in zip(fs, fs[1:])] + [fs[0] + loop_f - fs[-1]]
        slack[k] = round(min(sec(g) - L.CD[k] for g in gaps), 3)
    steps = [{'n': i + 1, 'skill': s, 'start_s': round(sec(f), 3)}
             for i, ((s, _), f) in enumerate(zip(items, starts))]
    return {'loop_s': round(sec(loop_f), 3), 'steps': steps, 'slack_s': slack,
            'uses': {k: len(v) for k, v in uses.items()}}


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if a != '--json']
    r = timeline((args[0] if args else L2).split())
    if '--json' in sys.argv:
        print(json.dumps(r, separators=(',', ':')))
    else:
        print('loop_s', r['loop_s'])
        for st in r['steps']:
            print(f"{st['n']:>2} {st['skill']:<3} {st['start_s']:>7.3f}")
        print('skill uses cooldown_s min_spare_s')
        for k in sorted(r['slack_s'], key=r['slack_s'].get):
            print(f"{k:<4} {r['uses'][k]} {L.CD[k]:>4} {r['slack_s'][k]:>7.3f}")
