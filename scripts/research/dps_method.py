"""Work out a combo with the rules of specs/dps-method.md: what each buff gives, not a fixed bonus (research only).

Not kept up since 2027-01-01 (the owner): it is from the first research and lacks the rule of decision 0099, that a
skill gains from its own buffs. The app's figures come from src/data/dpsMethod.ts.

The figures of the worked examples in dps-method.md come from here, and the
app and the search scripts are compared with it. Everything is read from the
data files: skills.json, footage-combos.json, damage/buffs.json, damage/zones.json,
and for the parameters damage/parameters.json and damage/addon-skills.json.

    python scripts/research/dps_method.py C1                      # a combo of footage-combos.json
    python scripts/research/dps_method.py "SS FB RR" --have AP=6  # a sequence; AP is up with 6 s left
    python scripts/research/dps_method.py --loop "~M FB SS ..."   # a loop, in its steady state
    python scripts/research/dps_method.py C1 --rage --classbuff   # the two toggles
    ... --always AS,DP    up for the whole combo      --nobuffs   no damage from buffs
    ... --ap 2400 --zone event-horizon --crit 0.7
    ... --table           every step, as markdown

The parameters (decisions 0058, 0059 and 0084). With none of these flags the stats
are the fixed ones above and every figure is as before:

    ... --parameters      the default stats of 0084, with the add-ons attack speed +10% and critical hit rate +30% always on
    ... --stats '{"ap": 2110, "monster": {"reduction": 1900}}'   the user's stats, as shares, with the class's passives and all special attack damage in them; a key left out has its default
    ... --addon 1662:attack_speed,crit_rate   add-ons of a skill, by its number in addon-skills.json; may be repeated
    ... --alwayson attack_speed,crit_rate     add-ons that are up for the whole combo
    ... --used 50         the attack speed of "Used", a whole percent, in place of level, passives, toggles and always-on
    ... --limits          the attack speeds the combo works at, and why it breaks just above them
    ... --json            everything as one JSON object

A combo with a skill that has no time is refused: the app leaves such a step
out, this does not. Succession Ninja only. Standard library only.
"""
import argparse
import copy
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
PARAMETERS = json.loads((RESEARCH / 'damage/parameters.json').read_text(encoding='utf-8'))
ADDONS = {k: a for a in PARAMETERS['addons'] for k in a['gives'] if k != 'casting_speed'}  # by kind: the value it gives
ADDON_SKILLS = json.loads((RESEARCH / 'damage/addon-skills.json').read_text(encoding='utf-8'))['classes'][SPEC]
EPS = 1e-9
DEFAULT_STATS = {  # decision 0084, the column "Used", without the add-ons of DEFAULT_ALWAYSON: with them 48% critical hit rate, 50% attack speed
    # The class's always-on passives are in them (attack speed: Shining Blade 10%, Shadow of Darkness 3%), and all
    # special attack damage (30%) is in critical, back, down and air damage, as in the game's stats window (decision 0084, point 7).
    'ap': 2220, 'crit_rate': 0.18, 'crit_damage': 2.745, 'attack_speed': 0.40,
    'back_damage': 0.505, 'down_damage': 0.30, 'air_damage': 0.30, 'back_share': 0.75, 'down_share': 0, 'air_share': 0,
    'monster': next({k: z[k] for k in ('reduction', 'cap', 'over_cap')} for z in PARAMETERS['zones'] if z['name'] == 'Hermesia Castle'),
}
DEFAULT_ALWAYSON = ('attack_speed', 'crit_rate')


def addon_skill(code):
    """The entry of addon-skills.json for a step's code, or None: by skill number; with no number, by name."""
    s = D.skills(SPEC)[PARTS.get(code, code)]
    return next((a for a in ADDON_SKILLS if (s['no'] in a['skills'] if 'no' in s else s['name'] == a['name'])), None)


class Options:
    def __init__(self, **given):
        self.rage = self.classbuff = self.nobuffs = False
        self.always, self.have = (), {}
        self.ap, self.zone, self.crit = None, None, CRIT_RATE
        self.stats, self.addons, self.alwayson, self.used = None, (), (), None
        self.__dict__.update(given)
        if self.stats is not None and (set(self.stats) != set(DEFAULT_STATS) or not {'reduction'} <= set(self.stats['monster']) <= {'reduction', 'cap', 'over_cap'}):
            raise ValueError('stats: exactly the keys of DEFAULT_STATS, and a monster with reduction, or with reduction, cap and over_cap')
        numbers = {a['no'] for a in ADDON_SKILLS}
        for no, kinds in self.addons:
            if no not in numbers or not set(kinds) <= set(ADDONS):
                raise ValueError(f'add-on {no} {kinds}: not a skill of addon-skills.json, or not a kind of parameters.json')
        if not set(self.alwayson) <= set(ADDONS) or self.used is not None and not 0 <= self.used <= 100:
            raise ValueError('alwayson: kinds of parameters.json; used: 0 to 100')
        self.new = self.stats is not None or bool(self.addons) or bool(self.alwayson) or self.used is not None
        zones = {z['id']: z for z in ZONES['zones']}
        if self.zone:
            self.place = zones[self.zone]
        elif self.ap is None:
            self.place = zones[ZONES['default']]
        else:  # the zone whose recommended total is closest; the player's AP is then that total (decision 0053, point 4)
            self.place = min(ZONES['zones'], key=lambda z: abs(z['recommended_ap'] - self.ap))
            self.ap = None
        self.total = self.ap if self.ap is not None else self.place['recommended_ap']
        self.class_gives = BUFFS['class_buffs'][SPEC]['gives'] if self.classbuff else {}
        self.toggles = ([BUFFS['rage']['gives']] if self.rage else []) + [self.class_gives]


def addon(up, key):
    """What the add-on of this kind gives, when it is up. `up` holds effect codes and add-on kinds."""
    return ADDONS[key]['gives'][key] if key in ADDONS and key in up else 0


def given(up, o, key):
    """One value from every buff that is up: the highest of the skills' buffs, plus the add-on's, plus each toggle's."""
    skill = skill_speed(up, o) if key == 'attack_speed' else max((e['gives'].get(key, 0) for e in EFFECTS if e['code'] in up), default=0)
    return skill + addon(up, key) + sum(t.get(key, 0) for t in o.toggles)


def skill_speed(up, o):
    """What a skill's attack speed buff gives over the class buff's: the two do not add up, the higher counts (decision 0072)."""
    skill = max((e['gives'].get('attack_speed', 0) for e in EFFECTS if e['code'] in up), default=0)
    return max(0, skill - o.class_gives.get('attack_speed', 0))


def net_ap(ap, place, shred=0):
    left = min(ap, place['cap']) + place['over_cap'] * max(0, ap - place['cap']) - (place['reduction'] - shred)
    if ap <= place['reduction'] - shred:
        raise SystemExit('too weak for this zone')
    return left


def net(total, monster, shred=0):
    """Net AP with the user's monster: a zone, or a custom DP with no cap (decision 0058, point 3)."""
    if 'cap' in monster:
        total = min(total, monster['cap']) + monster['over_cap'] * max(0, total - monster['cap'])
    return total - (monster['reduction'] - shred)


def special(st, back=0, down=0, air=0):
    """Back, down and air attacks with these buffs (decision 0053, point 1: multipliers 1.5, 1.5, 2.0)."""
    return (1 + st['back_share'] * (0.5 + st['back_damage'] + back)
            + st['down_share'] * (0.5 + st['down_damage'] + down)
            + st['air_share'] * (1.0 + st['air_damage'] + air))


def too_weak(o):
    return o.stats is not None and o.stats['ap'] <= o.stats['monster']['reduction']


def per_percent(o):
    """Damage for one skill percent: the user's net AP and special attacks, no buff. None with no stats or when too weak."""
    if o.stats is None or too_weak(o):
        return None
    return net(o.stats['ap'], o.stats['monster']) * special(o.stats) / 100


def damage(code, up, o):
    s = SKILLS[code]
    base = sum(p * n for p, n in s['hits'])
    st = o.stats
    if st is not None:
        crit_damage = st['crit_damage']
        if o.nobuffs:
            return base * (1 + (crit_damage - 1) * min(1, s['crit_bonus'] + st['crit_rate']))
        p = min(1, s['crit_bonus'] + st['crit_rate'] + given(up, o, 'crit_rate'))
        critical = 1 + (crit_damage + given(up, o, 'crit_damage') - 1) * p
        gain = special(st, given(up, o, 'back_damage'), given(up, o, 'down_damage'), given(up, o, 'air_damage')) / special(st)
        if not too_weak(o):
            ap = given(up, o, 'all_ap') + given(up, o, s['type'] + '_ap')
            shred = -min((e['gives'].get('monster_dp', 0) for e in EFFECTS if e['code'] in up), default=0) - addon(up, 'monster_dp')
            gain *= net(st['ap'] + ap, st['monster'], shred) / net(st['ap'], st['monster'])
        return base * critical * gain
    if o.nobuffs:
        return base * (1 + (CRIT_DAMAGE - 1) * min(1, s['crit_bonus'] + o.crit))
    p = min(1, s['crit_bonus'] + o.crit + given(up, o, 'crit_rate'))
    ap = given(up, o, 'all_ap') + given(up, o, s['type'] + '_ap')
    shred = -min((e['gives'].get('monster_dp', 0) for e in EFFECTS if e['code'] in up), default=0) - addon(up, 'monster_dp')
    own = 1.5 + BACK_OWN - 1
    back = (1 + BACK_SHARE * (own + given(up, o, 'back_damage'))) / (1 + BACK_SHARE * own)
    critical = 1 + (CRIT_DAMAGE + given(up, o, 'crit_damage') - 1) * p
    return base * critical * net_ap(o.total + ap, o.place, shred) / net_ap(o.total, o.place) * back


def speed(up, o):
    """The attack speed of a use. With the new options it is rounded, since 0.13 + 0.2 + 0.17 is not exactly 0.5."""
    if o.used is not None:  # "Used" as given, and only what the combo's skills give on top: their buffs and their add-ons
        return round(o.used / 100 + skill_speed(up, o) + (0 if 'attack_speed' in o.alwayson else addon(up, 'attack_speed')), 9)
    if o.stats is None:
        return LEVEL + PASSIVES + given(up, o, 'attack_speed')
    return round(o.stats['attack_speed'] + given(up, o, 'attack_speed'), 9)


def used_speed(o):
    """The attack speed of "Used", a whole percent: without what the skills of the combo give (decision 0058, point 12)."""
    if o.used is not None:
        return o.used
    return round(100 * speed(set(o.alwayson), o))


def seconds(code, frames, up, o):
    fixed = SKILLS[code].get('fixed', 0)
    return (fixed + (frames - fixed) * (1 + MEASURED) / (1 + speed(up, o))) / 60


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


def worth(kind, o):
    """Whether an add-on can be worth something: down or air attack damage only when some hits are such attacks (decision 0070, point 2)."""
    share = {'down_damage': 'down_share', 'air_damage': 'air_share'}.get(kind)
    return share is None or o.stats is not None and o.stats[share] > 0


def walk(seq, o, started):
    """One pass: steps (code, start, up, wait, frames) and the reason it stops, or None.
    started: {effect: start, add-on kind: (start, seconds)}; up holds effect codes and add-on kinds."""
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
        up |= {k for k in ADDONS if worth(k, o) and (k in o.alwayson or k in started and now - started[k][0] < started[k][1] - EPS)}
        for e in EFFECTS:
            if code in e['by']:
                started[e['code']] = now
        # no time of a hit is known here: an add-on starts with the use, when the use has a hit (decision 0070, point 1)
        mine = addon_skill(code) if o.addons and SKILLS[code]['hits'] else None
        for no, kinds in o.addons:  # the same kind from a later skill renews the time, with the seconds of that skill's tier
            if mine and mine['no'] == no:
                for k in kinds:
                    started[k] = (now, ADDONS[k]['seconds'][mine['tier'] - 1])
        last[key] = now
        first.setdefault(key, now)
        steps.append({'code': code, 'start': now, 'up': up, 'wait': wait, 'frames': None})
    return steps, why, last, first


def total(steps, o):
    for s in steps:
        s['seconds'] = seconds(s['code'], s['frames'], s['up'], o)
        s['speed'] = speed(s['up'], o)
        s['damage'] = damage(s['code'], s['up'], o)
        s['plain'] = damage(s['code'], s['up'], Options(nobuffs=True, crit=o.crit, stats=o.stats))
    return sum(s['damage'] for s in steps)


def first_pass(seq, o):
    """The first pass of a loop (decision 0059, point 8): nothing up at its start, and no wait to start again.
    It is the sequence as a combo that does not loop, so its last skill ends as the last skill of a combo."""
    o2 = copy.copy(o)
    o2.have = {}
    r = scored(seq, o2)
    return {k: r[k] for k in ('seconds', 'damage', 'dps', 'steps')}


def score(seq, o, loop=False):
    """{'steps', 'seconds', 'damage', 'dps', 'why', 'passes', 'damage_per_second', 'pass_damage'}; a loop also 'first_pass'."""
    r = scored(seq, o, loop)
    unit = per_percent(o)
    r['damage_per_second'], r['pass_damage'] = (None, None) if unit is None else (r['dps'] * unit, r['damage'] * unit)
    if loop:
        r['first_pass'] = None if r['why'] else first_pass(seq, o)
    return r


def scored(seq, o, loop=False):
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
                return scored(seq, o) | {'why': 'loop: ' + why}
            tail, head = steps[-1], steps[0]
            waited = seq[0].startswith('~')
            tail['frames'] = in_full(tail['code']) if waited else before(tail['code'], head['code'])
            if tail['frames'] is None or not entry_ok(head['code'], tail['code'], waited):
                return scored(seq, o) | {'why': f'loop: {head["code"]} cannot follow {tail["code"]}'}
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
            started = {k: (v[0] - end, v[1]) if k in ADDONS else v - end for k, v in started.items()}
        else:
            if not o.new:
                raise SystemExit('no steady state in 50 passes')
            # with the parameters the last pass counts (dps-method.md, "Window"), so that the attack speeds can be scanned
        if why:
            return scored(seq, o) | {'why': why}
    worth = total(steps, o)
    return {'steps': steps, 'seconds': end, 'damage': worth, 'dps': worth / end, 'why': why, 'passes': passes}


def attack_speeds(seq, o, loop=False):
    """(lowest or None, highest), whole percents of "Used" from 0 to 100, or None when no speed works (decision 0058, point 12).
    Highest: the highest speed with no break. Lowest: down from there, as long as nothing breaks and every buff
    of the combo's skills is up at each step where it is up at the highest; down to 0 there is no lowest."""
    def at(used):
        o2 = copy.copy(o)
        o2.used = used
        r = score(seq, o2, loop)
        return None if r['why'] else [s['up'] for s in r['steps']]
    highest = next((u for u in range(100, -1, -1) if at(u) is not None), None)
    if highest is None:
        return None
    ups, lowest = at(highest), highest
    while lowest > 0:
        slower = at(lowest - 1)
        if slower is None or any(not a <= b for a, b in zip(ups, slower)):
            break
        lowest -= 1
    return (lowest or None, highest)


def limits(seq, o, loop=False):
    """The range of attack_speeds, and for the first percent above the highest, where the combo breaks."""
    found = attack_speeds(seq, o, loop)
    if found is None:
        return None
    out = {'lowest': found[0], 'highest': found[1], 'above': None}
    if found[1] < 100:
        o2 = copy.copy(o)
        o2.used = found[1] + 1
        out['above'] = {'used': o2.used, 'why': score(seq, o2, loop)['why']}
    return out


def table(result):
    out = ['| # | skill | start_s | attack speed | frames | buffs up | gain | damage_pct | skill_dps_pct_s | share |', '|---|---|---|---|---|---|---|---|---|---|']
    for i, s in enumerate(result['steps'], 1):
        out.append(f"| {i} | {D.skills(SPEC)[s['code']]['name']} | {s['start']:.3f} | +{s['speed']:.0%} | {s['seconds'] * 60:.1f} | {', '.join(sorted(s['up'])) or 'none'} | "
                   f"+{s['damage'] / s['plain'] - 1:.1%} | {s['damage']:.2f} | {s['damage'] / s['seconds']:.0f} | {s['damage'] / result['damage']:.2%} |")
    return '\n'.join(out)


if __name__ == '__main__':
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('combo')
    for flag in ('loop', 'rage', 'classbuff', 'nobuffs', 'table'):
        ap.add_argument('--' + flag, action='store_true')
    ap.add_argument('--always', default='', type=lambda x: tuple(filter(None, x.split(','))))
    ap.add_argument('--have', default='', type=lambda x: {k: float(v) for k, v in (p.split('=') for p in x.split(',') if p)})
    ap.add_argument('--ap', type=float)
    ap.add_argument('--zone', choices=[z['id'] for z in ZONES['zones']])
    ap.add_argument('--crit', type=float, default=CRIT_RATE)
    ap.add_argument('--parameters', action='store_true')
    ap.add_argument('--stats', type=json.loads)
    ap.add_argument('--addon', action='append', default=[], type=lambda x: (int(x.split(':')[0]), [k for k in x.split(':')[1].split(',') if k]))
    ap.add_argument('--alwayson', default='', type=lambda x: tuple(filter(None, x.split(','))))
    ap.add_argument('--used', type=int)
    ap.add_argument('--limits', action='store_true')
    ap.add_argument('--json', action='store_true')
    a = vars(ap.parse_args())
    combo, loop, wide = a.pop('combo'), a.pop('loop'), a.pop('table')
    parameters, stats, show_limits, as_json = a.pop('parameters'), a.pop('stats'), a.pop('limits'), a.pop('json')
    a['addons'] = a.pop('addon')
    if parameters or stats is not None:
        a['stats'] = DEFAULT_STATS | (stats or {})
    if parameters:
        a['alwayson'] += tuple(k for k in DEFAULT_ALWAYSON if k not in a['alwayson'])
    known = {c['id']: c for c in D.combos()}
    if combo in known:
        loop, combo = loop or known[combo]['kind'] == 'loop', known[combo]['seq']
    o = Options(**a)
    r = score(combo.split(), o, loop)
    found = limits(combo.split(), o, loop) if show_limits or as_json else None
    if as_json:
        first = r.get('first_pass')
        print(json.dumps({
            'dps': r['dps'], 'seconds': r['seconds'], 'damage': r['damage'], 'damage_per_second': r['damage_per_second'],
            'pass_damage': r['pass_damage'], 'first_pass': first and {k: first[k] for k in ('seconds', 'damage', 'dps')},
            'why': r['why'], 'used': used_speed(o), 'limits': found, 'too_weak': too_weak(o),
            'steps': [{'code': s['code'], 'start': s['start'], 'seconds': s['seconds'], 'speed': s['speed'],
                       'damage': s['damage'], 'up': sorted(s['up'])} for s in r['steps']]}))
        raise SystemExit
    if wide:
        print(table(r))
    waits = ', '.join(f"{s['code']} {s['wait']:.3f}" for s in r['steps'] if s['wait'] > EPS)
    print(f"{len(r['steps'])} of {len(combo.split())} skills, {r['seconds']:.3f} s, damage {r['damage']:.2f}, {r['dps']:.0f} %/s"
          + (f', waits: {waits}' if waits else '') + (f", BREAKS at {r['why']}" if r['why'] else '') + (f", {r['passes']} passes" if loop else ''))
    if o.new:
        print(f'attack speed "Used" {used_speed(o)}%' + (', too weak for this monster: no gain from AP and monster DP, no damage' if too_weak(o) else '')
              + (f", {r['damage_per_second']:.0f} damage a second, {r['pass_damage']:.0f} damage" if r['damage_per_second'] is not None else ''))
        first = r.get('first_pass')
        if first:
            print(f"first pass: {first['seconds']:.3f} s, damage {first['damage']:.2f}, {first['dps']:.0f} %/s")
    if show_limits:
        if found is None:
            print('works at no attack speed')
        else:
            low, high = found['lowest'], found['highest']
            print('attack speed needed: ' + ('any' if low is None and high == 100 else f'up to {high}%' if low is None else f'{low}% to {high}%')
                  + (f"; at {found['above']['used']}%: {found['above']['why']}" if found['above'] else ''))
