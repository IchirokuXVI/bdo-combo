"""Succession Ninja: combos and loops that are easy on the fingers (research code).

"Easy" follows the user's Drakania layout (docs/research/ui-layout/
reference-layouts.md): neighbouring skills share keys, so the hand stays on
the same buttons. Measured here as key changes: for each skill, the number
of keys in its input that the skill before it did not use. A quick slot
skill counts 2 (the hand leaves W/A/S/D for a number key). Flows count the
key actually pressed: Black Moonlight after Fox Claw is LMB, Beheading after
Fox Claw is RMB, Dark Frenzy after Red Rain is holding S + RMB (0).
Inputs: specs/ninja-succession-timings.md and skills.md Table 1.

Timing, damage, link rules and waits come from ninja_combo_search.py and
ninja_loop_search.py unchanged. The search is simulated annealing; the score
is DPS - lam x key changes per second (lam in %/s per change/s), so a larger
lam trades damage for fewer key changes. Combos (single pass) must last at
least --min seconds and apply every buff in the first 3.5 s; loops must last at least --min seconds and keep every
buff renewed within --buffcap seconds, waits allowed up to --maxwait frames.

Combo C1 (the default start), and any id given to --rate or --start,
are read from docs/research/ninja-succession/combos.json.

Usage:
  python ninja_easy_search.py --rate "BH1 M FB ..."            # key changes of a sequence
  python ninja_easy_search.py --rate C1                        # a combo by its id
  python ninja_easy_search.py --combo --lam 4000 --min 8
  python ninja_easy_search.py --loop --lam 4000 --min 8 --maxwait 30 --maxwaits 2
"""
import argparse, math, random
import ninja_combo_search as base
import ninja_loop_search as L
import research_data as D

KEYS = {
    'BH1': {'Shift', 'E'}, 'BH': {'Shift', 'E'}, 'M': {'Q'}, 'EM': {'A/D', 'Q'}, 'HA': {'LMB', 'RMB'},
    'BM': {'Shift', 'C'}, 'BS': {'QS'}, 'CT': {'F'}, 'FB': {'W', 'LMB', 'RMB'}, 'SF': {'S', 'Q'},
    'MD': {'Shift', 'X'}, 'DC': {'Shift', 'Z'}, 'FC': {'Shift', 'RMB'}, 'GC': {'QS'}, 'RR': {'S', 'RMB'},
    'SM': {'Space'}, 'ST': {'S', 'E'}, 'SS': {'A/D', 'LMB'}, 'DF': {'S', 'C'},
}
FLOW = {('FC', 'BM'): {'LMB'}, ('FC', 'BH'): {'RMB'}, ('RR', 'DF'): set()}


def change(a, b):
    """Keys pressed for b that a did not use (quick slot = 2)."""
    k = FLOW.get((a, b), KEYS[b])
    new = k - (KEYS[a] if a else set())
    if b in ('BS', 'GC'):
        return 2
    return len(new)


def changes(seq, loop):
    s = [x.lstrip('~') for x in seq]
    n = sum(change(s[i - 1], s[i]) for i in range(1, len(s)))
    return n + (change(s[-1], s[0]) if loop else len(KEYS[s[0]]))


def pass_buffs(seq, first_by=3.5, cap=9.5):
    """Seconds by which a single pass misses its buffs: each buff of
    ninja_loop_search.BUFFS must start within first_by s and be renewed at
    least every cap s. Our times assume the attack speed buff is up
    (specs/dps-method.md), so a combo must apply it early."""
    r = base.evaluate(seq)
    if not r:
        return None
    tot, T, rows = r
    miss = 0.0
    for src, _ in L.BUFFS.values():
        ts = [st * base.M / 60 for s, st, f, d in rows if s in src]
        if not ts:
            miss += T * base.M / 60; continue
        miss += max(0.0, ts[0] - first_by)
        miss += sum(max(0.0, b - a - cap) for a, b in zip(ts, ts[1:]))
    return miss


def time_pass(seq):
    r = base.evaluate(seq)
    if not r:
        return None
    tot, T, _ = r
    return tot, T * base.M / 60


def rate(seq, loop):
    if loop:
        r = L.auto([x.lstrip('~') for x in seq])
        if not r:
            return None
        dmg, Lf, out, waits, *_ = r
        secs = Lf * L.M / 60
    else:
        r = time_pass(seq)
        if not r:
            return None
        dmg, secs = r
        out = seq
    c = changes(out, loop)
    return dmg, secs, c, out


def anneal(start, loop, lam, tmin, tmax, iters, seed, maxwait, maxwaits, buffcap, maxlen=40):
    rnd = random.Random(seed)
    skills = [s for s in base.DMG if s != 'BH1']

    def score(seq):
        if loop:
            r = L.auto(seq, maxwait)
            if not r:
                return -1e12
            dmg, Lf, out, waits, excess, _, starts = r
            secs = Lf * L.M / 60
            pen = 10000 * excess + 15000 * max(0, sum(w > 1 for w in waits) - maxwaits)
            if buffcap is not None:
                pen += 600000 * L.buff_excess(out, starts, Lf, buffcap)
        else:
            if 'BH1' in seq[1:]:
                return -1e12
            r = time_pass(seq)
            if not r:
                return -1e12
            dmg, secs = r
            out, pen = seq, 30000 * pass_buffs(seq)
        pen += 30000 * max(0.0, tmin - secs) + 30000 * max(0.0, secs - tmax)
        return dmg / secs - lam * changes(out, loop) / secs - pen

    cur = list(start); cs = score(cur); best = (cs, list(cur))
    for it in range(iters):
        temp = 20000 * (1 - it / iters) + 1
        c = list(cur); m = rnd.randrange(5); i = rnd.randrange(len(c))
        if m == 0:
            j = rnd.randrange(len(c)); c[i], c[j] = c[j], c[i]
        elif m == 1:
            x = c.pop(i); c.insert(rnd.randrange(len(c) + 1), x)
        elif m == 2:
            c[i] = rnd.choice(skills)
        elif m == 3 and len(c) < maxlen:
            c.insert(i, rnd.choice(skills))
        elif m == 4 and len(c) > 3:
            c.pop(i)
        sc = score(c)
        if sc >= cs or rnd.random() < math.exp((sc - cs) / temp):
            cur, cs = c, sc
            if sc > best[0]:
                best = (sc, list(c))
    return best


def report(name, seq, loop):
    r = rate(seq, loop)
    if not r:
        print(name, 'INVALID'); return
    dmg, secs, c, out = r
    print(f'{name}: n={len(out)} time_s={secs:.3f} dps={dmg / secs:.0f} key_changes={c} per_s={c / secs:.2f} per_skill={c / len(out):.2f}')
    print('  ' + ' '.join(out))
    if not loop:
        print('  buffs missed by (s):', round(pass_buffs(out), 2))
    if loop:
        r2 = L.auto([x.lstrip('~') for x in out])
        print('  buff gaps (s):', {k: round(v, 2) for k, v in L.buff_gaps(r2[2], r2[6], r2[1]).items()},
              ' opening:', round(L.front(r2)[0]))


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--rate'); ap.add_argument('--combo', action='store_true'); ap.add_argument('--loop', action='store_true')
    ap.add_argument('--lam', type=float, default=4000); ap.add_argument('--min', type=float, default=8)
    ap.add_argument('--max', type=float, default=30); ap.add_argument('--iters', type=int, default=150000)
    ap.add_argument('--seeds', type=int, default=4); ap.add_argument('--maxwait', type=float, default=30)
    ap.add_argument('--maxwaits', type=int, default=2); ap.add_argument('--buffcap', type=float, default=9.5)
    ap.add_argument('--start')
    ap.add_argument('--nobonus', action='store_true', help='leave the buff damage bonus out')
    a = ap.parse_args()
    if a.nobonus:
        base.nobonus()
    if a.rate:
        q = L.resolve(a.rate).split()
        report('as loop' if a.loop else 'as combo', q, a.loop)
    else:
        loop = a.loop
        start = L.resolve(a.start or 'C1').replace('~', '').split()
        res = [anneal(start, loop, a.lam, a.min, a.max, a.iters, s, a.maxwait, a.maxwaits, a.buffcap if loop else None) for s in range(a.seeds)]
        sc, seq = max(res)
        report(f'easiest at lam {a.lam:.0f}', seq, loop)
