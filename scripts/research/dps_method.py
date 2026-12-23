"""Work out a combo with the rules of specs/dps-method.md: what each buff gives, not a fixed bonus (research only).

The figures of the worked examples in dps-method.md come from here, and the
app and the search scripts are compared with it. Everything is read from the
data files: skills.json, combos.json, damage/buffs.json, damage/zones.json.

    python scripts/research/dps_method.py C1                      # a combo of combos.json
    python scripts/research/dps_method.py "SS FB RR" --have AP=6  # a sequence; AP is up with 6 s left
    python scripts/research/dps_method.py --loop "~M FB SS ..."   # a loop, in its steady state
    python scripts/research/dps_method.py C1 --rage --classbuff   # the two toggles
    ... --always AS,DP    up for the whole combo      --nobuffs   no damage from buffs
    ... --ap 2400 --zone event-horizon --crit 0.7     --margin 1.05
    ... --replace         Rage's and the class buff's speed replace a skill's in place of adding to it
    ... --table           every step, as markdown

A combo with a skill that has no time is refused: the app leaves such a step
out, this does not. Succession Ninja only. Standard library only.
"""
import argparse
import json
from pathlib import Path

import research_data as D

RESEARCH = Path(__file__).resolve().parents[2] / 'docs/research'
SPEC = 'ninja-succession'
CRIT_DAMAGE, CRIT_RATE = 2.795, 0.63
BACK_SHARE, BACK_OWN = 0.75, 0.1
LEVEL, PASSIVES, MEASURED = 0.20, 0.20, 0.55  # attack speed: level 5; passives, Vell's Heart, crystals; the speed of our times
DATA = D.skill_data(SPEC)
SKILLS, EFFECTS = DATA['skills'], DATA['effects']
PARTS = {c: s['of'] for c, s in D.skills(SPEC).items() if 'of' in s}
TIMES = {(t['skill'], t['next']): t['frames'] for t in DATA['times']}
BUFFS = json.loads((RESEARCH / 'damage/buffs.json').read_text(encoding='utf-8'))
ZONES = json.loads((RESEARCH / 'damage/zones.json').read_text(encoding='utf-8'))
EPS = 1e-9


class Options:
    def __init__(self, **given):
        self.rage = self.classbuff = self.nobuffs = self.replace = False
        self.always, self.have = (), {}
        self.ap, self.zone, self.crit, self.margin = None, None, CRIT_RATE, 1.04
        self.__dict__.update(given)
        zones = {z['id']: z for z in ZONES['zones']}
        if self.zone:
            self.place = zones[self.zone]
        elif self.ap is None:
            self.place = zones[ZONES['default']]
        else:  # the zone whose recommended total is closest; the player's AP is then that total (decision 0053, point 4)
            self.place = min(ZONES['zones'], key=lambda z: abs(z['recommended_ap'] - self.ap))
            self.ap = None
        self.total = self.ap if self.ap is not None else self.place['recommended_ap']
        self.toggles = ([BUFFS['rage']['gives']] if self.rage else []) + ([BUFFS['class_buffs'][SPEC]['gives']] if self.classbuff else [])


def given(up, o, key):
    """One value from every buff that is up: the highest of the skills' buffs, plus each toggle's."""
    skill = max((e['gives'].get(key, 0) for e in EFFECTS if e['code'] in up), default=0)
    toggles = [t.get(key, 0) for t in o.toggles]
    if o.replace and key == 'attack_speed':
        return max([skill] + toggles)
    return skill + sum(toggles)


def net_ap(ap, place, shred=0):
    left = min(ap, place['cap']) + place['over_cap'] * max(0, ap - place['cap']) - (place['reduction'] - shred)
    if ap <= place['reduction'] - shred:
        raise SystemExit('too weak for this zone')
    return left


def damage(code, up, o):
    s = SKILLS[code]
    base = sum(p * n for p, n in s['hits'])
    if o.nobuffs:
        return base * (1 + (CRIT_DAMAGE - 1) * min(1, s['crit_bonus'] + o.crit))
    p = min(1, s['crit_bonus'] + o.crit + given(up, o, 'crit_rate'))
    ap = given(up, o, 'all_ap') + given(up, o, s['type'] + '_ap')
    shred = -min((e['gives'].get('monster_dp', 0) for e in EFFECTS if e['code'] in up), default=0)
    own = 1.5 + BACK_OWN - 1
    back = (1 + BACK_SHARE * (own + given(up, o, 'back_damage'))) / (1 + BACK_SHARE * own)
    critical = 1 + (CRIT_DAMAGE + given(up, o, 'crit_damage') - 1) * p
    return base * critical * net_ap(o.total + ap, o.place, shred) / net_ap(o.total, o.place) * back


def speed(up, o):
    return LEVEL + PASSIVES + given(up, o, 'attack_speed')


def seconds(code, frames, up, o):
    fixed = SKILLS[code].get('fixed', 0)
    return (fixed + (frames - fixed) * (1 + MEASURED) / (1 + speed(up, o))) * o.margin / 60


def before(code, follower):
    return TIMES.get((code, follower), SKILLS[code]['frames'])


def in_full(code):
    return SKILLS[code].get('whole', SKILLS[code]['frames'])


def at_end(code):
    return SKILLS[code].get('whole', SKILLS[code].get('end', SKILLS[code]['frames']))


def entry_ok(code, prev, waited):
    after = SKILLS[code].get('after')
    if after is None:
        return True
    return SKILLS[code].get('after_wait', False) if waited and after else prev in after or PARTS.get(prev) in after


def walk(seq, o, started):
    """One pass: steps (code, start, up, wait, frames) and the reason it stops, or None. started: {effect: start}."""
    steps, last, first, now, why = [], {}, {}, 0.0, None
    for i, x in enumerate(seq):
        code, waited, wait = x.lstrip('~'), x.startswith('~') and i > 0, 0.0
        key = PARTS.get(code, code)
        if steps:
            prev = steps[-1]
            frames = in_full(prev['code']) if waited else before(prev['code'], code)
            if not entry_ok(code, prev['code'], waited) or frames is None:
                why = f'step {i + 1}: {code} cannot follow {prev["code"]}'
                break
            now = prev['start'] + seconds(prev['code'], frames, prev['up'], o)
            left = last[key] + SKILLS[key]['cooldown'] - now if key in last else 0
            if waited:
                wait = max(0.0, left)
            elif left > EPS:
                why = f'step {i + 1}: {code} ready in {left:.3f} s'
                break
            prev['frames'] = frames
            now += wait
        up = {e['code'] for e in EFFECTS if e['code'] in o.always
              or e['code'] in started and now - started[e['code']] < e['seconds'] - EPS}
        for e in EFFECTS:
            if code in e['by']:
                started[e['code']] = now
        last[key] = now
        first.setdefault(key, now)
        steps.append({'code': code, 'start': now, 'up': up, 'wait': wait, 'frames': None})
    return steps, why, last, first


def score(seq, o, loop=False):
    """{'steps', 'seconds', 'damage', 'dps', 'why', 'passes'}."""
    if not loop:
        started = {e['code']: o.have[e['code']] - e['seconds'] for e in EFFECTS if e['code'] in o.have}
        steps, why, *_ = walk(seq, o, started)
        while steps and at_end(steps[-1]['code']) is None:
            why = why or f'step {len(steps)}: {steps[-1]["code"]} cannot be last'
            steps.pop()
        steps[-1]['frames'] = at_end(steps[-1]['code'])
        end = steps[-1]['start'] + seconds(steps[-1]['code'], steps[-1]['frames'], steps[-1]['up'], o)
        passes = 1
    else:
        started, old = {}, None
        for passes in range(1, 51):
            steps, why, last, first = walk(seq, o, started)
            if why:
                return score(seq, o) | {'why': 'loop: ' + why}
            tail, head = steps[-1], steps[0]
            waited = seq[0].startswith('~')
            tail['frames'] = in_full(tail['code']) if waited else before(tail['code'], head['code'])
            if tail['frames'] is None or not entry_ok(head['code'], tail['code'], waited):
                return score(seq, o) | {'why': f'loop: {head["code"]} cannot follow {tail["code"]}'}
            end = tail['start'] + seconds(tail['code'], tail['frames'], tail['up'], o)
            needed = max(last[k] + SKILLS[k]['cooldown'] - first[k] for k in last)
            if not waited and end < needed - EPS:
                why = f'loop: restart {needed - end:.3f} s too early'
            head['wait'] = max(0.0, needed - end) if waited else 0.0
            end += head['wait']
            new = [(s['start'], sorted(s['up'])) for s in steps] + [end]
            if old == new:
                break
            old = new
            started = {k: v - end for k, v in started.items()}
        else:
            raise SystemExit('no steady state in 50 passes')
        if why:
            return score(seq, o) | {'why': why}
    for s in steps:
        s['seconds'] = seconds(s['code'], s['frames'], s['up'], o)
        s['speed'] = speed(s['up'], o)
        s['damage'] = damage(s['code'], s['up'], o)
        s['plain'] = damage(s['code'], s['up'], Options(nobuffs=True, crit=o.crit))
    total = sum(s['damage'] for s in steps)
    return {'steps': steps, 'seconds': end, 'damage': total, 'dps': total / end, 'why': why, 'passes': passes}


def table(result):
    out = ['| # | skill | start_s | attack speed | counted_frames | buffs up | gain | damage_pct | skill_dps_pct_s | share |', '|---|---|---|---|---|---|---|---|---|---|']
    for i, s in enumerate(result['steps'], 1):
        out.append(f"| {i} | {D.skills(SPEC)[s['code']]['name']} | {s['start']:.3f} | +{s['speed']:.0%} | {s['seconds'] * 60:.1f} | {', '.join(sorted(s['up'])) or 'none'} | "
                   f"+{s['damage'] / s['plain'] - 1:.1%} | {s['damage']:.2f} | {s['damage'] / s['seconds']:.0f} | {s['damage'] / result['damage']:.2%} |")
    return '\n'.join(out)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('combo')
    for flag in ('loop', 'rage', 'classbuff', 'nobuffs', 'replace', 'table'):
        ap.add_argument('--' + flag, action='store_true')
    ap.add_argument('--always', default='', type=lambda x: tuple(filter(None, x.split(','))))
    ap.add_argument('--have', default='', type=lambda x: {k: float(v) for k, v in (p.split('=') for p in x.split(',') if p)})
    ap.add_argument('--ap', type=float)
    ap.add_argument('--zone', choices=[z['id'] for z in ZONES['zones']])
    ap.add_argument('--crit', type=float, default=CRIT_RATE)
    ap.add_argument('--margin', type=float, default=1.04)
    a = vars(ap.parse_args())
    combo, loop, wide = a.pop('combo'), a.pop('loop'), a.pop('table')
    known = {c['id']: c for c in D.combos()}
    if combo in known:
        loop, combo = loop or known[combo]['kind'] == 'loop', known[combo]['seq']
    r = score(combo.split(), Options(**a), loop)
    if wide:
        print(table(r))
    waits = ', '.join(f"{s['code']} {s['wait']:.3f}" for s in r['steps'] if s['wait'] > EPS)
    print(f"{len(r['steps'])} of {len(combo.split())} skills, {r['seconds']:.3f} s, damage {r['damage']:.2f}, {r['dps']:.0f} %/s"
          + (f', waits: {waits}' if waits else '') + (f", BREAKS at {r['why']}" if r['why'] else '') + (f", {r['passes']} passes" if loop else ''))
