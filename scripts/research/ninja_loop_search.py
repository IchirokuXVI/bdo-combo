"""Succession Ninja loop search (research code, proof of concept).

Finds a combo that can repeat forever: the last skill links into the first,
and every cooldown is met across the wrap-around, so pass 2, 3, ... are
identical to pass 1. Uses the times, link rules and damage of
ninja_combo_search.py (specs/ninja-succession-timings.md, decision 0003):
strong pairs only, plus Smokescreen into anything. Beheading first hit is an
opener and is left out. Counted time is best frames x 1.04.

No loop without waits exists with the skills that have usable times (searched
at 3%, 4% and 5% margins, with and without weak pairs): their cooldowns allow
fewer casting frames than the loop lasts. So a step may wait: '~X' lets the
previous skill play in full (no cancel), waits until X is off cooldown, then
casts X. Skills that need a given skill just before them (Heart Aiming,
Beheading, Black Moonlight, Shadow Stomp) cannot start after a wait. Waits
count as time with zero damage (specs/dps-method.md, forced wait).

Search: beam search over skill chains of up to --max skills (and inside a
loop-time window, with optional limits on wait length and count, and
--buffcap: attack speed, AP and the DP debuff renewed often enough), every start
skill at once; each chain that can close into a loop is scored by
damage / loop time. The beam ranks chains by damage - lambda x frames and
lambda is raised to the best loop rate found (Dinkelbach), a few rounds.
The beam cannot find loops with only short waits (chains run out of
skills at about 20 s), so --anneal adds a local search: start from a valid
loop, swap, move, replace, insert or remove skills, place waits
automatically, and keep changes that raise DPS under the wait limits
(simulated annealing). A wait of 0 frames is a plain link after a skill
played in full.

Damage includes the buff damage bonus of ninja_combo_search.py (user,
2026-12-16; specs/dps-method.md): attack speed +7%, DP debuff +5%, melee AP
+4% for the skills that start while each is up. A loop is scored in its
steady state: each pass starts with the effects left from the pass before
(loop_dmg). The opening (front) starts from nothing up. The beam counts the
bonus from a cold start while it builds a chain and scores a closed loop in
its steady state. --nobonus leaves the bonus out.

Usage:
  python ninja_loop_search.py                  # search, max 41 skills
  python ninja_loop_search.py --max 30 --beam 20000
  python ninja_loop_search.py --tmin 13 --tmax 17          # loop time window
  python ninja_loop_search.py --max 100 --tmax 50 --maxwait 30 --maxwaits 3 --mu 3000
  python ninja_loop_search.py --anneal "BS SF M ..." --max 100 --tmax 50 --maxwait 30 --maxwaits 4
                               # local search from a loop; waits placed automatically
  python ninja_loop_search.py --anneal "..." --max 100 --tmin 20 --tmax 50 --maxwait 90 --ramp 0.2
                               # waits ramp: none in the first 20%, up to 90 frames at the end
  python ninja_loop_search.py --anneal "..." --front 1  # also reward a strong first ~10 s
  python ninja_loop_search.py --anneal C1 --lead "FB SS M EM" --fullpen 300  # keep an opener first, prefer cancels
  python ninja_loop_search.py --check "M EM ~BS ..."  # check one loop; ~X = wait for X
  python ninja_loop_search.py --check C1             # a combo or loop by its id in combos.json
  python ninja_loop_search.py --check "..." --rotate  # loop and opening DPS for every start point

--check and --anneal take a sequence or the id of a combo in
docs/research/ninja-succession/combos.json (C1, OP6 ...).
"""
import argparse
import ninja_combo_search as base
import research_data as D

DMG, CD, CDKEY, t, ok = base.DMG, base.CD, base.CDKEY, base.t, base.ok
M = 1.04         # counted time = best frames x M; cooldowns checked with it
SKILLS = [s for s in DMG if s != 'BH1']
GEN = base.GEN
full = base.full  # frames of a skill played in full (whole-skill time when measured)
# a skill that needs a given skill just before it cannot start after a wait
NEEDS_PRED = {s for s in base.ENTRY if not base._S[s].get('after_wait')}
need = {s: CD[s] * 60 / M for s in DMG}  # min best frames between uses
K = lambda s: CDKEY.get(s, s)
# share of time a skill can fill when used as often as its cooldown allows,
# at its longest strong-link time
FILL = {K(s): max([t(s, b) for b in SKILLS if ok(s, b)] + [full(s) or 0]) / need[s] for s in SKILLS}




def maxb():
    """Every effect up: the most the bonus can multiply damage by."""
    return 1 + sum(base.BONUS.values())


def bonus(T, ap):
    """Damage factor of a skill starting at T (best frames); ap = {effect: start of its last application}."""
    return 1 + sum(base.BONUS[e] for e, t0 in ap.items() if (T - t0) * M / 60 < base.BUFF_S - 1e-9)


def applies(s, T, ap):
    for e, src in base.BUFFS.items():
        if s in src:
            ap[e] = T
    return ap


def loop_dmg(skills, starts, L):
    """Damage of one pass in the steady state: the effects up at the start
    are those applied last in the pass before (start - L)."""
    ap = {}
    for s, T in zip(skills, starts):
        applies(s, T - L, ap)
    d = 0.0
    for s, T in zip(skills, starts):
        d += DMG[s] * bonus(T, ap); applies(s, T, ap)
    return d


def parse(seq):
    """'~X' means: let the previous skill finish, wait until X is ready, then X."""
    return [(x.lstrip('~'), x.startswith('~')) for x in seq]


def check(seq, verbose=False):
    """Time one loop. Returns (dmg, loop_frames, wait_frames) or None."""
    items = parse(seq)
    n = len(items)
    T, last, first, wait, starts = 0, {}, {}, 0, []
    for i, (s, w) in enumerate(items):
        if i:
            a = items[i - 1][0]
            if w:
                if full(a) is None or s in NEEDS_PRED:
                    if verbose: print('no wait allowed between', a, s)
                    return None
                ready = max([last[K(s)] + need[s]] if K(s) in last else [0])
                T2 = max(T + full(a), ready); wait += T2 - (T + full(a)); T = T2
            else:
                if not ok(a, s):
                    if verbose: print('bad link', a, s)
                    return None
                T += t(a, s)
        k = K(s)
        if k in last and T - last[k] < need[s] - 1e-9:
            if verbose: print('cooldown', s, 'at step', i + 1)
            return None
        last[k] = T; first.setdefault(k, T); starts.append(T)
    a, (f, w) = items[-1][0], items[0]
    req = max(last[k] + need[k] - first[k] for k in last)
    if not w and ok(a, f) and T + t(a, f) >= req - 1e-9:
        L = T + t(a, f)
    elif w and full(a) is not None and f not in NEEDS_PRED:
        L = max(T + full(a), req); wait += L - (T + full(a))
    else:
        if verbose: print('loop does not close', a, f)
        return None
    return loop_dmg([s for s, _ in items], starts, L), L, wait


def search(maxlen, beam, lam, tmin=0.0, tmax=1e9, maxwait=1e9, maxwaits=99, mu=0.0, buffcap=None):
    """Best loop by damage / loop time.

    tmin, tmax: loop time window in seconds (counted, x M).
    maxwait: frames (best) one wait may last; maxwaits: waits per loop,
    the wait back to the start included.
    mu: weight of wasted cooldown in the beam ranking. A skill that is off
    cooldown and not used wastes casting time it could have filled; with
    tight cooldowns a loop must waste little, so mu > 0 keeps chains that
    spread skills evenly instead of spending them all at the start.
    """
    lo, hi = tmin * 60 / M, tmax * 60 / M
    # state: seq, T (start of last skill), dmg, last{k:start}, first{k:start}, waits
    # dmg counts the buff bonus from a cold start; ap = {effect: start of its last use}
    states = [((s,), 0, DMG[s], {K(s): 0}, {K(s): 0}, 0, applies(s, 0, {})) for s in SKILLS]
    best = (0, None)
    for depth in range(maxlen):
        new = []
        for seq, T, dmg, last, first, nw, ap in states:
            a, f = seq[-1].lstrip('~'), seq[0]
            if len(seq) > 1:
                req = max(last[k] + need[k] - first[k] for k in last)
                if ok(a, f):
                    L = T + t(a, f)
                    if L >= req - 1e-9 and lo <= L <= hi and dmg * maxb() / L > best[0] and buff_ok(seq, buffcap):
                        r = check(seq)
                        if r and r[0] / r[1] > best[0]:
                            best = (r[0] / r[1], seq)
                if full(a) is not None and f not in NEEDS_PRED and nw < maxwaits:
                    L = max(T + full(a), req)
                    q = ('~' + f,) + seq[1:]
                    if L - (T + full(a)) <= maxwait and lo <= L <= hi and dmg * maxb() / L > best[0] \
                            and buff_ok(q, buffcap):
                        r = check(q)
                        if r and r[0] / r[1] > best[0]:
                            best = (r[0] / r[1], q)
            if len(seq) == maxlen:
                continue
            for b in SKILLS:
                k = K(b)
                if ok(a, b):
                    T2 = T + t(a, b)
                    if T2 < hi and (k not in last or T2 - last[k] >= need[b] - 1e-9):
                        new.append((seq + (b,), T2, dmg + DMG[b] * bonus(T2, ap), {**last, k: T2},
                                    first if k in first else {**first, k: T2}, nw, applies(b, T2, dict(ap))))
                        continue
                if nw < maxwaits and full(a) is not None and b not in NEEDS_PRED and k in last:
                    ready = last[k] + need[b]
                    if T + full(a) < ready <= T + full(a) + maxwait and ready < hi:
                        new.append((seq + ('~' + b,), ready, dmg + DMG[b] * bonus(ready, ap), {**last, k: ready}, first, nw + 1,
                                    applies(b, ready, dict(ap))))
        if mu:
            def waste(x):
                T, last = x[1], x[3]
                return sum(max(0.0, T - (last[k] + need[k] if k in last else 0)) * FILL[k] for k in FILL)
            new.sort(key=lambda x: -(x[2] - lam * x[1] - mu * waste(x)))
        else:
            new.sort(key=lambda x: -(x[2] - lam * x[1]))
        seen, states = set(), []
        for x in new:
            seq, T, _, last, first, nw, ap = x
            key = (seq[0], seq[-1].lstrip('~'), nw,
                   tuple(sorted((e, round(min(T - v, 600))) for e, v in ap.items())),
                   tuple(sorted((k, round(min(T - v, need[k]))) for k, v in last.items())),
                   tuple(sorted((k, round(min(v, need[k]))) for k, v in first.items())))
            if key in seen:
                continue
            seen.add(key); states.append(x)
            if len(states) >= beam:
                break
        if not states:
            break
    return best


def auto(seq, maxwait=1e9, ramp=None):
    """Time a plain skill list as a loop, placing waits where needed.

    A link is a cancel when the pair is allowed and the skill is off
    cooldown; otherwise the previous skill plays in full and the loop waits
    until the next skill is ready (possibly 0 frames). Returns
    (dmg, loop_frames, marked_seq, wait_list, excess, wait_starts) or None
    when a link is impossible. excess = frames of waits over the cap.
    Cap: maxwait everywhere, or with ramp = r0 (0 to 1) no wait in the first
    r0 of the loop, then a cap rising in a straight line to maxwait at the
    end, so waits grow as the loop goes on.
    """
    n = len(seq)
    T, last, first, out, waits, pos, starts = 0, {}, {}, [], [], [], []
    for i, s in enumerate(seq):
        k = K(s)
        if i:
            a = seq[i - 1]
            if ok(a, s) and (k not in last or T + t(a, s) - last[k] >= need[s] - 1e-9):
                T += t(a, s); out.append(s)
            elif full(a) is not None and s not in NEEDS_PRED:
                ready = last[k] + need[s] if k in last else 0
                w = max(0.0, ready - (T + full(a)))
                pos.append(T + full(a)); T += full(a) + w; out.append('~' + s); waits.append(w)
            else:
                return None
        else:
            out.append(s)
        last[k] = T; first.setdefault(k, T); starts.append(T)
    a, f = seq[-1], seq[0]
    req = max(last[k] + need[k] - first[k] for k in last)
    if ok(a, f) and T + t(a, f) >= req - 1e-9:
        L = T + t(a, f)
    elif full(a) is not None and f not in NEEDS_PRED:
        w = max(0.0, req - (T + full(a)))
        pos.append(T + full(a)); L = T + full(a) + w; out[0] = '~' + f; waits.append(w)
    else:
        return None

    def cap(p):
        if ramp is None:
            return maxwait
        return maxwait * min(1.0, max(0.0, (p / L - ramp) / (1 - ramp)))
    excess = sum(max(0.0, w - cap(p)) for w, p in zip(waits, pos))
    return loop_dmg(seq, starts, L), L, out, waits, excess, pos, starts


def front(r, win=10.0):
    """DPS of the opening of a loop, for players who stop early (user,
    2026-12-15). r is auto()'s result. The opening is the shortest run of
    whole skills from the start that lasts at least win seconds; its damage
    is divided by its time, so it compares with the combo C1. Timing
    from a cold start is the same as on every pass, so waits inside the
    opening count."""
    dmg_, L, out, waits, excess, pos, starts = r
    wf = win * 60 / M
    d = 0.0; ap = {}
    for i, x in enumerate(out):
        d += DMG[x.lstrip('~')] * bonus(starts[i], ap); applies(x.lstrip('~'), starts[i], ap)
        end = starts[i + 1] if i + 1 < len(starts) else L
        if end >= wf:
            return d / (end * M / 60), end * M / 60
    return d / (L * M / 60), L * M / 60


# Buffs and debuffs a loop must keep up (user, 2026-12-15). Sources and
# durations: docs/research/ninja-succession/skills.md Table 1 (tooltips).
BUFFS = {
    'attack speed +15%': ({'SS', 'GC'}, 10),
    'melee AP +20': ({'FB', 'MD'}, 10),
    'damage reduction -20 (DP debuff)': ({'BH', 'BH1', 'DC', 'RR'}, 10),
}


def buff_ok(marked, cap):
    """True if every buff in BUFFS is renewed at least every cap seconds
    (counted) around the loop. cap < 10 leaves room for imprecise play."""
    if cap is None:
        return True
    r = auto([x.lstrip('~') for x in marked])
    if not r:
        return False
    L = r[1]
    for src, _ in BUFFS.values():
        ts = [st for x, st in zip(r[2], r[6]) if x.lstrip('~') in src]
        if not ts:
            return False
        gaps = [b - a for a, b in zip(ts, ts[1:])] + [ts[0] + L - ts[-1]]
        if max(gaps) * M / 60 > cap + 1e-9:
            return False
    return True


def buff_excess(seq, starts, L, cap):
    """Seconds by which the longest gap between uses of each buff's skills
    exceeds cap, summed over the buffs."""
    tot = 0.0
    for src, _ in BUFFS.values():
        ts = [st for x, st in zip(seq, starts) if x.lstrip('~') in src]
        if not ts:
            tot += L * M / 60; continue
        gaps = [b - a for a, b in zip(ts, ts[1:])] + [ts[0] + L - ts[-1]]
        tot += max(0.0, max(gaps) * M / 60 - cap)
    return tot


def buff_gaps(seq, starts, L):
    """Longest time without each buff in a loop, counted seconds (x M).

    A buff starts when its skill starts and lasts its duration; the loop
    repeats, so the gap from the last use back to the first counts.
    Returns {name: longest uncovered stretch in s} (0 = always up).
    """
    out = {}
    for name, (src, dur) in BUFFS.items():
        ts = [st for x, st in zip(seq, starts) if x.lstrip('~') in src]
        if not ts:
            out[name] = L * M / 60; continue
        gaps = [b - a for a, b in zip(ts, ts[1:])] + [ts[0] + L - ts[-1]]
        out[name] = max(0.0, max(g * M / 60 for g in gaps) - dur)
    return out


def anneal(start, iters, tmax, maxwait, maxwaits, maxlen, seed=0, temp0=20000.0, tmin=0.0, ramp=None, buffcap=None, wfront=0.0, win=10.0,
           lead=(), fullpen=0.0):
    """Local search from a starting loop. Score = dmg/s + wfront x the DPS
    of the opening (front()), minus penalties for waits longer than maxwait,
    more than maxwaits waits (a wait is > 1 frame) and a loop outside tmin
    to tmax seconds, and fullpen for each skill played in full before the
    next one (a '~' link, 0-frame waits included), so cancels are preferred.
    lead: skills that stay at the start of the loop, unchanged (an opener)."""
    import math, random
    rnd = random.Random(seed)
    hi, lo = tmax * 60 / M, tmin * 60 / M

    def score(seq):
        r = auto(seq, maxwait, ramp)
        if not r:
            return -1e12, None
        dmg, L, out, waits, excess, _, starts = r
        if buffcap is not None:
            excess += 60 * buff_excess(out, starts, L, buffcap)  # 1 s over = 60 frames of excess
        nw = sum(w > 1 for w in waits)
        nfull = sum(x.startswith('~') for x in out)
        pen = fullpen * nfull + 10000 * excess + 15000 * max(0, nw - maxwaits) + 300 * max(0.0, L - hi) + 3000 * max(0.0, lo - L)
        fr = wfront * front(r, win)[0] if wfront else 0.0
        return dmg / (L * M / 60) + fr - pen, r

    lead = list(lead)
    if lead:
        start = start[len(lead):] if list(start[:len(lead)]) == lead else start
        base_score = score
        score = lambda tail: base_score(lead + tail)
    cur = list(start); cs, _ = score(cur)
    best = (cs, list(cur))
    for it in range(iters):
        temp = temp0 * (1 - it / iters) + 1
        c = list(cur); m = rnd.randrange(5); i = rnd.randrange(len(c))
        if m == 0:
            j = rnd.randrange(len(c)); c[i], c[j] = c[j], c[i]
        elif m == 1:
            x = c.pop(i); c.insert(rnd.randrange(len(c) + 1), x)
        elif m == 2:
            c[i] = rnd.choice(SKILLS)
        elif m == 3 and len(c) < maxlen:
            c.insert(i, rnd.choice(SKILLS))
        elif m == 4 and len(c) > 3:
            c.pop(i)
        sc, _ = score(c)
        if sc >= cs or rnd.random() < math.exp((sc - cs) / temp):
            cur, cs = c, sc
            if sc > best[0]:
                best = (sc, list(c))
    return (best[0], lead + best[1]) if lead else best


def resolve(arg):
    """A sequence typed on the command line, or a combo id from combos.json."""
    q = arg.split()
    if len(q) == 1 and q[0] in {c['id'] for c in D.combos()}:
        return D.combo(q[0])['seq']
    return arg


def show(seq):
    r = check(seq, True)
    if not r:
        print('INVALID'); return
    dmg, L, w = r
    nw = sum(x.startswith('~') for x in seq)
    print(f"loop: n={len(seq)} best_frames={L:.1f} waits={nw} wait_frames={w:.1f} time_s={L*M/60:.3f} "
          f"wait_s={w*M/60:.3f} dmg={dmg:.2f} dps={dmg/(L*M/60):.0f}")
    print('  ' + ' '.join(seq))
    r2 = auto([x.lstrip('~') for x in seq])
    if r2 and abs(r2[1] - L) < 1e-6:
        for name, (src, dur) in BUFFS.items():
            ts = [st for x, st in zip(r2[2], r2[6]) if x.lstrip('~') in src]
            g = max([b - a for a, b in zip(ts, ts[1:])] + [ts[0] + r2[1] - ts[-1]]) * M / 60 if ts else r2[1] * M / 60
            print(f'  {name}: renewed at least every {g:.2f} s' + ('' if g <= dur else f', DOWN {g - dur:.2f} s per loop'))
        fd, ft = front(r2)
        print(f'  opening: first {ft:.2f} s at {fd:.0f} %/s')


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--max', type=int, default=41, help='most skills in the loop')
    ap.add_argument('--beam', type=int, default=8000)
    ap.add_argument('--rounds', type=int, default=3)
    ap.add_argument('--tmin', type=float, default=0, help='shortest loop, seconds')
    ap.add_argument('--tmax', type=float, default=1e9, help='longest loop, seconds')
    ap.add_argument('--maxwait', type=float, default=1e9, help='longest single wait, best frames')
    ap.add_argument('--maxwaits', type=int, default=99, help='most waits per loop')
    ap.add_argument('--mu', type=float, default=0, help='weight of wasted cooldown in the ranking')
    ap.add_argument('--lam', type=float, default=1500, help='starting lambda')
    ap.add_argument('--anneal', help='plain skill list to start a local search from (waits are placed automatically)')
    ap.add_argument('--iters', type=int, default=200000)
    ap.add_argument('--seed', type=int, default=0)
    ap.add_argument('--ramp', type=float, help='no waits in this first share of the loop, then the wait cap rises to --maxwait at the end')
    ap.add_argument('--buffcap', type=float, help='each buff renewed at least every this many seconds (buff lasts 10 s)')
    ap.add_argument('--front', type=float, default=0, help='weight of the opening DPS (first ~10 s) in the local search score')
    ap.add_argument('--win', type=float, default=10, help='opening length for --front, seconds')
    ap.add_argument('--rotate', action='store_true', help='with --check: list every starting point of the loop')
    ap.add_argument('--check')
    ap.add_argument('--lead', default='', help='with --anneal: skills kept at the start of the loop (an opener)')
    ap.add_argument('--fullpen', type=float, default=0, help='with --anneal: score penalty (%%/s) per skill played in full')
    ap.add_argument('--margin', type=float, default=1.04, help='counted time = best frames x this (1.016: about +40%% attack speed)')
    ap.add_argument('--nobonus', action='store_true', help='leave the buff damage bonus out')
    a = ap.parse_args()
    if a.nobonus:
        base.nobonus()
    if a.margin != M:
        M = a.margin
        need = {s: CD[s] * 60 / M for s in DMG}
        FILL = {K(s): max([t(s, b) for b in SKILLS if ok(s, b)] + [full(s) or 0]) / need[s] for s in SKILLS}
    a.check = a.check and resolve(a.check)
    a.anneal = a.anneal and resolve(a.anneal)
    if a.check and a.rotate:
        q = a.check.replace('~', '').split()
        for i in range(len(q)):
            rq = q[i:] + q[:i]; r = auto(rq)
            if r:
                print(f'{i:3d} loop {r[0] / (r[1] * M / 60):6.0f}  opening {front(r, a.win)[0]:6.0f}  {" ".join(rq[:6])} ...')
    elif a.check:
        show(a.check.split())
    elif a.anneal:
        start = a.anneal.replace('~', '').split()
        sc, seq = anneal(start, a.iters, a.tmax, a.maxwait, a.maxwaits, a.max, a.seed, tmin=a.tmin, ramp=a.ramp, buffcap=a.buffcap, wfront=a.front, win=a.win, lead=a.lead.split(), fullpen=a.fullpen)
        r = auto(seq, a.maxwait, a.ramp)
        print('waits (frames at % of loop):', [f'{w:.1f}@{p / r[1] * 100:.0f}%' for w, p in zip(r[3], r[5]) if w > 1], 'excess', round(r[4], 1))
        show(r[2])
    else:
        lam = a.lam
        for i in range(a.rounds):
            r, seq = search(a.max, a.beam, lam, a.tmin, a.tmax, a.maxwait, a.maxwaits, a.mu, a.buffcap)
            print(f'round {i+1}, lambda {lam:.0f}:')
            if not seq:
                print('  no loop found'); break
            show(list(seq))
            lam = r
