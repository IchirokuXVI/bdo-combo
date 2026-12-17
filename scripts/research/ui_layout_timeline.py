"""Timeline of a Succession Ninja loop or combo, for the UI layout research.

For each step: start time, and for each skill how much spare cooldown it
has (time between two uses minus the cooldown; for a loop across the
wrap-around). A skill with little spare is one the player must check before
pressing; a skill with a lot is always ready. Feeds
docs/research/ui-layout/ninja-c1.md and the timelines that
build_layout_manager.py embeds in bdo-layout-manager.html.

The combo is read by id from docs/research/ninja-succession/combos.json.
Loops are timed as ninja_loop_search.check times them (counted time = best
frames x 1.04; at a '~' wait the skill before plays in full, then the loop
waits until the next skill is ready). Combos (one pass) are timed as
ninja_combo_search.evaluate times them; their spare cooldown counts only
reuses inside the pass.

Run from this folder:
    python ui_layout_timeline.py               (combo C1)
    python ui_layout_timeline.py C1            (any combo or loop id)
    python ui_layout_timeline.py C1 --json     (one line)
"""
import json
import sys

import ninja_combo_search as base
import ninja_loop_search as L
import research_data as D


def timeline(cid):
    """{'loop_s', 'steps': [{'n', 'skill', 'start_s'}], 'slack_s', 'uses'}."""
    c = D.combo(cid)
    sec = lambda f: f * L.M / 60
    if c['kind'] == 'loop':
        items = L.parse(c['seq'].split())
        T, starts, last = 0.0, [], {}
        for i, (s, w) in enumerate(items):
            if i:
                a = items[i - 1][0]
                if w:
                    ready = last[L.K(s)] + L.need[s] if L.K(s) in last else 0
                    T = max(T + L.full(a), ready)
                else:
                    T += L.t(a, s)
            last[L.K(s)] = T
            starts.append(T)
        r = L.check(c['seq'].split())
        if not r:
            raise SystemExit(f'{cid} is not a valid loop')
        total = r[1]
    else:
        q = D.seq(cid, waits=False)
        r = base.evaluate(q)
        if not r:
            raise SystemExit(f'{cid} is not valid under the link rules')
        _, total, rows = r
        items = [(s, False) for s in q]
        starts = [st for _, st, _, _ in rows]
    uses = {}
    for (s, _), f in zip(items, starts):
        uses.setdefault(L.K(s), []).append(f)
    slack = {}
    for k, fs in uses.items():
        gaps = [b - a for a, b in zip(fs, fs[1:])]
        if c['kind'] == 'loop':
            gaps.append(fs[0] + total - fs[-1])
        if gaps:
            slack[k] = round(min(sec(g) - L.CD[k] for g in gaps), 3)
    steps = [{'n': i + 1, 'skill': s, 'start_s': round(sec(f), 3)}
             for i, ((s, _), f) in enumerate(zip(items, starts))]
    return {'loop_s': round(sec(total), 3), 'steps': steps, 'slack_s': slack,
            'uses': {k: len(v) for k, v in uses.items()}}


if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if a != '--json']
    r = timeline(args[0] if args else 'C1')
    if '--json' in sys.argv:
        print(json.dumps(r, separators=(',', ':')))
    else:
        print('loop_s', r['loop_s'])
        for st in r['steps']:
            print(f"{st['n']:>2} {st['skill']:<3} {st['start_s']:>7.3f}")
        print('skill uses cooldown_s min_spare_s')
        for k in sorted(r['slack_s'], key=r['slack_s'].get):
            print(f"{k:<4} {r['uses'][k]} {L.CD[k]:>4} {r['slack_s'][k]:>7.3f}")
