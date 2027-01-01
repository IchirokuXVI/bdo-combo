"""Write the game-skills.json of every class and spec from the game-file data and our own values (research code).

What it is for: the app and the research scripts read one file per class and
spec, docs/research/<class-spec>/game-skills.json, and join nothing themselves
(decisions 0048 and 0056). This script makes those files from
  docs/research/game-files/<class>-<spec>.json   what the scripts read from the game (never edited)
  docs/research/game-files/overrides.json        our own values, written by hand
  docs/research/game-files/choices.json          skills of which only one can be learned (game_files_choices.py)
  docs/research/game-files/steps.json            when a skill can be a step, where the files do not say, written by hand
  docs/research/damage/sheet-figures.json        damage that only a class sheet gives, written by hand (decision 0076)
  docs/research/<class-spec>/skill-tooltips.json for the marks that a passive says the hits of other skills give, and the text of a Succession form
It keeps only what the app reads, gives the buffs it can name a `gives`, puts
our values in place of the game's with an entry in `changed`, and leaves an
ignored skill out of `skills` and out of everything that leads to it. A start
whose way with the key held is the better one (`held`, `better` in the data
file) is written as that way, marked `held`; the other way, with its own pieces and
ways out, is under `also`.
Fields: specs/research-data-files.md, "game-skills.json". How a buff gets its
`gives`: docs/research/game-files/effects.md, "What a buff type gives".

How to run (standard library only), from any folder:
    python scripts/research/game_skills_build.py            # write the 58 files
    python scripts/research/game_skills_build.py --check    # exit 1 when a file on disk is not what would be written
    python scripts/research/game_skills_build.py --buffs    # the counts of the table in effects.md
research_data.py calls override_problems(), step_problems(), sheet_problems() and stale() of this file.
"""
import collections
import json
import re
import sys
from pathlib import Path
from types import MappingProxyType

RESEARCH = Path(__file__).resolve().parents[2] / 'docs/research'
GAME = RESEARCH / 'game-files'
OVERRIDES = GAME / 'overrides.json'
CHOICES = GAME / 'choices.json'
STEPS = GAME / 'steps.json'
SHEET = RESEARCH / 'damage/sheet-figures.json'
NAME = 'game-skills.json'
TOOLTIPS = 'skill-tooltips.json'
NOT_DATA = ('choices', 'differences', 'overrides', 'steps')  # .json files of the folder that are not skill data
REGION = 'NA/EU'
KINDS = ('set', 'fill', 'ignore')
# The fields an entry may set or fill: whole fields of a skill, never a piece, a frame or a way out (0056, point 6).
FIELDS = ('name', 'cooldown', 'mp', 'stamina', 'hp', 'damage', 'crit', 'buffs')
NO_FILL = ('Kunoichi',)  # decision 0047, point 7

# What a buff type gives, in the words of specs/research-data-files.md, "What a buff gives".
# type -> (place of the kind in params or None, place of the value, {kind: (tooltip words, field)}, tooltip number = value / this,
#          '%' when the tooltip prints one, field value = value / this, the sign the value must have)
WHO = {0: 'Melee', 1: 'Ranged', 2: 'Magic', 3: 'All'}
TYPES = {
    39: (0, 1, {k: (f'{w} AP', f'{w.lower()}_ap') for k, w in WHO.items()}, 1, '', 1, 1),
    43: (0, 1, {2: ('Magic Damage Reduction', 'monster_magic_dp'), 3: ('All Damage Reduction', 'monster_dp')}, 1, '', 1, -1),
    40: (0, 1, {3: ('All Accuracy', 'accuracy')}, 1, '', 1, 1),
    30: (None, 0, {None: ('Critical Hit Rate', 'crit_rate')}, 10000, '%', 1000000, 1),
    10: (None, 0, {None: ('Attack Speed', 'attack_speed')}, 10000, '%', 1000000, 1),
    11: (None, 0, {None: ('Casting Speed', 'casting_speed')}, 10000, '%', 1000000, 1),
    93: (0, 1, {0: ('All Special Attack Extra Damage', 'special_damage'), 1: ('Back Attack Extra Damage', 'back_damage'),
                2: ('Down Attack Extra Damage', 'down_damage'), 3: ('Air Attack Extra Damage', 'air_damage'),
                4: ('Critical Hit Extra Damage', 'crit_damage')}, 10000, '%', 1000000, 1),
}
LINE = re.compile(r'^(?:- )?(.*?) ([+-])([\d.,]+)(%?) for (\d+) sec(.*)$')
# A passive whose text says that the hits of other skills give a mark, and what the mark is (Kunoichi's 4632 Prime: Shadow Brand):
# "Applies Assassin's Mark effect on target per [Prime: Shadow Stomp], ... hits." and "Assassin's Mark effect: All Damage Reduction ...".
MARK = re.compile(r'^(?:- )?Applies (.+? effect) on target per (.*\]) hits\b')
# The same for a kind of skill, with a value for each level of the passive (Deadeye's 8989 The Good, the Bad, the Ugly):
# "Shotgun skill hits apply All Damage Reduction -5/-15/-25 (per skill level) for 5 sec". The last level counts.
GROUP_MARK = re.compile(r'^(?:- )?\w+ skill hits apply (.+?) (?:[+-][\d.]+/)+([+-][\d.]+%?) \(per skill level\) (for \d+ sec)$')
RANK = re.compile(r' [IVX]+$')
# Tooltip lines that name several values at once.
SEVERAL = {'Attack/Casting Speed': ('Attack Speed', 'Casting Speed'),
           'Movement and Attack/Casting Speeds': ('Movement Speed', 'Attack Speed', 'Casting Speed'),
           'Movement Speed and Critical Hit Rate': ('Movement Speed', 'Critical Hit Rate'),
           'Critical Rate': ('Critical Hit Rate',)}


def specs():
    """(folder, data file name, the data file, spec key, its skills) for every spec of the game-file data."""
    for path in sorted(GAME.glob('*.json')):
        if path.stem in NOT_DATA:
            continue
        data = json.loads(path.read_text(encoding='utf-8'))
        for spec, skills in data['specs'].items():
            yield f"{data['class'].lower().replace(' ', '-')}-{spec}", path.name, data, spec, skills


def lands_more(skill):
    """Whether every start of the skill lands more attacks than its damage lines have hits."""
    landed = [sum(h['frame'] <= p['end'] for p in s['pieces'] for h in p.get('hits', [])) for s in skill.get('starts', {}).values()]
    return bool(landed) and min(landed) > sum(hits for _, hits in skill['damage'])


def overrides():
    return json.loads(OVERRIDES.read_text(encoding='utf-8')) if OVERRIDES.is_file() else {'overrides': []}


def whole(value):
    """Whole numbers as whole numbers (30.0 -> 30), everywhere: smaller files, the same values."""
    if isinstance(value, float) and value.is_integer():
        return int(value)
    if isinstance(value, list):
        return [whole(v) for v in value]
    if isinstance(value, dict):
        return {k: whole(v) for k, v in value.items()}
    return value


def reading(buff):
    """(tooltip words, tooltip number, '%' or '', field, field value) of a buff whose type is named, else None."""
    if buff['type'] not in TYPES:
        return None
    kind_at, value_at, kinds, shown, percent, scale, sign = TYPES[buff['type']]
    kind = None if kind_at is None else buff['params'][kind_at]
    value = buff['params'][value_at]
    if kind not in kinds or value * sign <= 0:
        return None
    words, field = kinds[kind]
    return words, value / shown, percent, field, round(value / scale, 6)


def said(tooltip):
    """{(words, number, '%' or '', seconds)} of the lines "<words> +<number> for <n> sec", without those for PvP only."""
    out = set()
    for line in tooltip:
        found = LINE.match(line)
        if not found or 'PvP only' in found[6]:
            continue
        number = float(found[3].replace(',', '')) * (1 if found[2] == '+' else -1)
        out |= {(words, number, found[4], int(found[5])) for words in SEVERAL.get(found[1], (found[1],))}
    return out


def marks(folder):
    """{skill name without its rank: the values, as said() has them, of the marks that a passive of the spec says its hits give}.
    Under None: those of a kind of skill the passive does not list. Under a number: what the text of that skill says."""
    out = collections.defaultdict(set)
    for number, skill in json.loads((RESEARCH / folder / TOOLTIPS).read_text(encoding='utf-8'))['skills'].items():
        lines = skill.get('effects', [])
        for one in (int(number), *skill.get('ranks', [])):  # the number of its Succession form is one of them
            out[one] = said(lines)
        if skill.get('command') != ['Passive']:
            continue
        for effect, names in (found.groups() for line in lines if (found := MARK.match(line))):
            values = said([line.split(': ', 1)[1] for line in lines if line.startswith(f'{effect}: ')])
            for name in re.findall(r'\[(.+?)\]', names):
                out[name] |= values
        out[None] |= said([' '.join(found.groups()) for line in lines if (found := GROUP_MARK.match(line))])
    return out


def has_line(buff, lines):
    """Whether one of these lines, as said() has them, is of the buff."""
    named = reading(buff)
    return bool(named and buff['ms']) and (*named[:3], buff['ms'] / 1000) in lines


def mark_lines(skill, given):
    """The marks that a passive says the hits of the skill give."""
    return given.get(RANK.sub('', skill['name']), set()) | given.get(None, set())


def of_mark(skill, given):
    """The places of the buffs of the skill that are such a mark: a hit gives the buff, with the value the passive says.
    And of those that only the text of its Succession form names."""
    listed = {i for s in skill['starts'].values() for p in s['pieces'] for h in p.get('hits', []) for i in h['buffs']}
    listed |= {i for s in skill['starts'].values() for p in s.get('held', {}).get('pieces', []) for h in p.get('hits', []) for i in h['buffs']}
    marked, form = mark_lines(skill, given), given.get(skill['form']['no'], ()) if skill.get('form') else ()
    return {i for i, b in enumerate(skill['buffs']) if i in listed and has_line(b, marked) or has_line(b, form)}


def buffs_out(buffs, tooltip, marked=()):
    """A skill's buffs as game-skills.json has them. `tooltip` None: our own value, named by its type alone.
    `marked`: the places of those that the tooltip of a passive names instead."""
    lines, out = said(tooltip or []), []
    for i, b in enumerate(buffs):
        row = {'type': b['type'], 'params': b['params'], 'seconds': b['ms'] / 1000, 'group': b['group'], 'level': b['level']}
        named = reading(b)
        if named and b['ms'] and (tooltip is None or i in marked or (named[0], named[1], named[2], b['ms'] / 1000) in lines):
            row['gives'] = {named[3]: named[4]}
        out.append(row)
    return out


def when_given(buffs, skill):
    """The buffs, with a mark on those that count but that no hit lists (specs/research-data-files.md, "A buff"). `on_hit`: the
    tooltip says "on hits", so any hit of the skill gives it. `unsure`: a hit gives it and the data does not say which. The tooltip
    names one attack ("on attack 2 and 3 hits"), or it is a debuff, which only a hit gives, of what the skill calls. The others are
    given when the skill is used. Not for a skill whose pieces do not say when its hits land."""
    if 'hits_under' in skill or skill.get('summons') or not skill['starts']:
        return buffs
    ways = [r for s in skill['starts'].values() for r in (s, s.get('held')) if r]
    landed = [[h for p in r['pieces'] for h in p.get('hits', []) if h['frame'] <= p['end']] for r in ways]
    listed = {i for hits in landed for h in hits if not h.get('percent') for k in ('buffs', 'pvp') for i in h.get(k, [])}
    for i, b in enumerate(buffs):
        named = reading({**b, 'ms': b['seconds'] * 1000})
        if 'gives' not in b or not named or i in listed:
            continue
        rests = [found[6] for line in skill['tooltip'] if (found := LINE.match(line)) and (*named[:3], b['seconds']) in said([line])]
        if all(landed) and any(rest.startswith(' on hits') for rest in rests):
            b['on_hit'] = True
        elif any(re.search(r'\bhits\b', rest) for rest in rests) or named[3] in ('monster_dp', 'monster_magic_dp'):
            b['unsure'] = True
    return buffs


def piece_out(piece, gone):
    out = {k: piece[k] for k in ('start', 'end', 'speed', 'scales')}
    changes = []
    for c in piece.get('changes', []):
        if c not in changes:  # the files repeat some; a repeated change changes nothing
            changes.append(c)
    hits = [{k: v for k, v in h.items() if v or k in ('frame', 'line')} for h in piece.get('hits', [])]
    added = [h for h in piece.get('passive_hits', []) if str(h['skill']) not in gone]
    shorter = [c for c in piece.get('cooldowns_cut', []) if str(c['skill']) not in gone]
    for key, rows in (('changes', changes), ('hits', hits), ('passive_hits', added), ('cooldowns_cut', shorter)):
        if rows:
            out[key] = rows
    if piece.get('lands'):
        out['lands'] = True
    return out


def route_out(pieces, cuts, gone, ends=None):
    """Pieces in playing order, and the cuts into each other skill. "between" stands between the two it lies between.
    `ends`: the weapon it leaves, in a spec with two."""
    out = {}
    for other, cut in cuts.items():
        if other in gone:
            continue
        out[other] = {'both': cut['early']} if cut.get('early') == cut.get('after_hits') else {k: cut[k] for k in ('early', 'between', 'after_hits') if k in cut}
        if behind := [n for n in cut.get('behind', []) if str(n) not in gone]:
            out[other]['behind'] = behind
    return {'pieces': [piece_out(p, gone) for p in pieces], 'cuts': out, **({'ends': ends} if ends else {})}


def from_out(begun, gone):
    """How a skill begins with one weapon in hand, without the ignored skills that would take its keys."""
    behind = [n for n in begun.get('behind', []) if str(n) not in gone]
    return {**{k: v for k, v in begun.items() if k != 'behind'}, **({'behind': behind} if behind else {})}


def begins_by_hand(skill, how):
    """The skill with what steps.json says of how it begins: `begins`, or in a spec with two weapons what stays of `from`."""
    if 'from' not in skill:
        skill['begins'] = how
    else:
        skill['from'] = {} if how == 'after' else {weapon: {'start': x['start'], 'moving': True} for weapon, x in skill['from'].items()}


def start_out(start, gone):
    """A start with both its ways: as it is best played, with its keys held or pressed on when that way is the better one,
    and under `also` the other one (decision 0057, point 2)."""
    held = start.get('held')
    if not held:
        return route_out(start['pieces'], start['cuts'], gone, start.get('ends'))
    best, other = (held, start) if held['better'] else (start, held)
    out = {**route_out(best['pieces'], best['cuts'], gone, best.get('ends')), **({'held': True} if held['better'] else {})}
    also = route_out(other['pieces'], other['cuts'], gone, other.get('ends'))
    return {**out, 'also': also} if also['cuts'] else out


def led_to(skills):
    """{(skill, start)} some skill goes to, or a skill begins with in one of two weapons."""
    routes = [r for s in skills.values() for v in s['starts'].values() for r in (v, v.get('held', {}))]
    routes += [{'cuts': s[k]} for s in skills.values() for k in ('continues_cuts',) if k in s] + [s.get('form', {}) for s in skills.values()]
    ways = lambda cut: [*(cut[key] for key in ('early', 'after_hits') if key in cut), *cut.get('between', [])]  # noqa: E731
    begun = {(number, x['start']) for number, s in skills.items() for x in s.get('from', {}).values()}
    return begun | {(other, way[2]) for r in routes for other, cut in r.get('cuts', {}).items() for way in ways(cut)}


def is_middle(name, starts):
    """Is a start no skill goes to only the later part of another one? Metal: Alloy's record names the piece of its attack, on the frame it
    lands: the skill begins with the piece before it, where Metal: Temper leads to."""
    first = starts[name]['pieces'][0]
    return any(h['frame'] <= first['start'] for h in first.get('hits', [])) and any(
        all(p.get(k) == first.get(k) for k in ('start', 'end', 'speed', 'hits')) for other, s in starts.items() if other != name for p in s['pieces'][1:])


def as_version(skill):
    """The skill as the stronger version of it that is always on (`always_up` in steps.json): the damage, the critical hit
    rate and the text of that one, and its hits as the skill's own, so that they give the skill's buffs. A skill with no such version: as it is."""
    (version, found), = skill['versions'].items() if len(skill.get('versions', {})) == 1 else ((None, {}),)
    if 'tooltip' not in found:
        return skill
    lines = list(dict.fromkeys(percent for percent, _ in found['damage']))

    def turned(value):
        if isinstance(value, list):
            return [turned(v) for v in value]
        if not isinstance(value, dict):
            return value
        if 'frame' in value and 'line' in value:
            if value.get('version') != int(version):
                sys.exit(f"{skill['name']}: a hit is not of its stronger version, {version}")
            return {**{k: v for k, v in value.items() if k not in ('version', 'percent')}, 'line': lines.index(value['percent'][0]) + 1}
        return {k: turned(v) for k, v in value.items()}
    return {**{k: v for k, v in skill.items() if k not in ('versions', 'lines')}, 'starts': turned(skill['starts']), 'damage': found['damage'], 'crit': found['crit'],
            'tooltip': found['tooltip'], 'tooltip_hits': sum(hits for _, hits in found['damage'])}


def lent(skill, number, skills, entry):
    """The skill with what the state gives it (`lends` of an `always_up` entry): a buff of the state's own skill, on every hit
    of its own, and the line of that skill's tooltip that says so."""
    given = entry.get('lends', {})
    if int(number) not in given.get('skills', ()):
        return skill
    buff, = (b for b in skills[str(entry['skill'])]['buffs'] if b['type'] == given['type'])
    place = len(skill['buffs'])

    def marked(value):
        if isinstance(value, list):
            return [marked(v) for v in value]
        if not isinstance(value, dict):
            return value
        if 'frame' in value and 'line' in value:
            return {**value, 'buffs': [*value.get('buffs', []), place]}
        return {k: v if k in ('passive_hits', 'summons') else marked(v) for k, v in value.items()}
    return {**skill, **{k: marked(skill[k]) for k in ('starts', 'continues') if k in skill}, 'buffs': [*skill['buffs'], buff], 'tooltip': [*skill['tooltip'], given['line']]}


def of_base(skill, number, skills, given):
    """The skill with the buffs that its hits give from the list of another skill, whose number they carry (`damage_of`,
    `hits_under`): a flow that uses the attack of its base skill. Only buffs that count: that skill's own text, the text
    of this one, or a passive names them. The hits then are the skill's own, with the line of the damage they do.
    With `hits_under` no piece says when an attack lands, so the buff is given with the use: only one that every start's hits give."""
    bases = [skill['hits_under']] if 'hits_under' in skill else skill.get('damage_of', [])
    base = skills.get(str(bases[0])) if len(bases) == 1 and str(bases[0]) != number else None
    if not base:
        return skill
    lines = said(base['tooltip']) | said(skill['tooltip']) | mark_lines(base, given)
    has = {(reading(b), b['ms']) for b in skill['buffs'] if has_line(b, said(skill['tooltip']))}
    counts = [i for i, b in enumerate(base['buffs']) if has_line(b, lines) and (reading(b), b['ms']) not in has]
    routes = [r for s in skill['starts'].values() for r in (s, s.get('held')) if r]
    if 'hits_under' in skill:
        always = [i for i in counts if all(any(i in h['buffs'] and h['frame'] <= p['end'] for p in r['pieces'] for h in p.get('hits', [])) for r in routes)]
        if not always:
            return skill
        return {**skill, 'buffs': [*skill['buffs'], *(base['buffs'][i] for i in always)], 'said': said(base['tooltip']) | mark_lines(base, given)}
    theirs = [h for r in routes for p in r['pieces'] for h in p.get('hits', []) if h.get('percent') and h['line'] != 255]
    used = [i for i in counts if any(i in h['buffs'] for h in theirs)]
    if not used or any(len(h['percent']) != 1 for h in theirs):
        return skill
    own = list(dict.fromkeys(percent for percent, _ in skill['damage']))
    order = list(dict.fromkeys([*own, *(h['percent'][0] for h in theirs)]))
    place = {i: len(skill['buffs']) + n for n, i in enumerate(used)}

    def turned(value):
        if isinstance(value, list):
            return [turned(v) for v in value]
        if not isinstance(value, dict):
            return value
        if 'frame' in value and 'line' in value:
            if not value.get('percent') or value['line'] == 255:
                return value
            return {**{k: v for k, v in value.items() if k != 'percent'}, 'line': order.index(value['percent'][0]) + 1,
                    **{k: [place[i] for i in value[k] if i in place] for k in ('buffs', 'pvp') if k in value}}
        return {k: v if k in ('passive_hits', 'summons') else turned(v) for k, v in value.items()}
    return {**skill, **{k: turned(skill[k]) for k in ('starts', 'continues') if k in skill}, 'buffs': [*skill['buffs'], *(base['buffs'][i] for i in used)],
            **({'lines': order} if len(order) > 1 or order != own else {}), 'said': said(base['tooltip']) | mark_lines(base, given)}


def skill_out(number, skill, gone, led, given):
    """One skill with the game's values, as game-skills.json has it."""
    out = {k: skill[k] for k in ('name', 'cooldown', 'mp', 'stamina', 'hp', 'damage', 'crit') if k in skill}
    for k in ('part_of', 'lines', 'line_elsewhere', 'damage_without_hits', 'damage_of', 'tooltip_hits', 'quick_slot_only', 'usable_on_cooldown', 'begins'):
        if k in skill:
            out[k] = skill[k]
    if behind := [n for n in skill.get('behind', []) if str(n) not in gone]:
        out['behind'] = behind
    if 'from' in skill:
        out['weapon'], out['from'] = skill['weapon'], {weapon: from_out(x, gone) for weapon, x in skill['from'].items()}
    out['keys'], out['tooltip'] = skill['keys'], skill['tooltip']
    from_base = {i for i, b in enumerate(skill['buffs']) if has_line(b, skill.get('said', ()))}
    out['buffs'] = buffs_out(skill['buffs'], skill['tooltip'], of_mark(skill, given) | from_base)
    for k in ('hits_check', 'hits_under'):
        if k in skill and str(skill[k]) not in gone:
            out[k] = skill[k]
    versions = {n: {'name': v['name'], 'damage': v['damage']} for n, v in skill.get('versions', {}).items() if n not in gone}
    if versions:
        out['versions'] = versions
    out['starts'] = {name: start_out(s, gone) for name, s in skill['starts'].items() if (number, name) in led or not is_middle(name, skill['starts'])}
    # The key held on, of a skill no start of which is written so: the way with the most attacks.
    slower = [] if any('held' in s for s in out['starts'].values()) else [s['held'] for s in skill['starts'].values() if 'held' in s]
    if slower:
        most = max(slower, key=lambda r: sum(len(p.get('hits', [])) for p in r['pieces']))
        out['continues'] = route_out(most['pieces'], most['cuts'], gone, most.get('ends'))
    elif 'continues' in skill:
        out['continues'] = route_out(skill['continues'], skill['continues_cuts'], gone, skill.get('continues_ends'))
    form = skill.get('form')
    if form and str(form['no']) not in gone:
        out['form'] = {k: form[k] for k in ('no', 'name', 'damage', 'hits_check')}
        if 'pieces' in form:
            out['form'].update(route_out(form['pieces'], form['cuts'], gone, form.get('ends')))
    summons = [{'character': s['character'], 'pieces': [piece_out(p, gone) for p in s['pieces']]} for s in skill.get('summons', [])]
    if summons:
        out['summons'] = summons
    return out


def choices_out(choices, gone):
    """The choices of a class and spec, without the ignored skills. One skill left is no choice."""
    kept = [{**c, 'skills': [s for s in c['skills'] if str(s['no']) not in gone]} for c in choices]
    return [c for c in kept if len(c['skills']) > 1]


def add_sheet(skill, figure):
    """Put the attacks of a sheet figure on the pieces of a skill, and say on the skill that they are the sheet's."""
    count = lambda: whole([[p, n] for p, n in collections.Counter(  # noqa: E731
        sum(h['percent']) for p in skill['starts'][figure['start']]['pieces'] for h in p.get('passive_hits', []) if h['skill'] == figure['passive']).items()])
    game = count()
    for place in figure['pieces']:
        piece = skill['starts'][figure['start']]['pieces'][place]
        piece['passive_hits'] = piece['passive_hits'] + [{'frame': 0, 'skill': figure['passive'], 'percent': [figure['percent']]}]
    skill.setdefault('sheet', []).append({'game': game, 'damage': count(), **{k: figure[k] for k in ('what', 'why', 'source')}})


def build(folder, data, spec, skills, entries, choices, figures=(), steps=(), given=MappingProxyType({})):
    """The text of one game-skills.json."""
    mine = [e for e in entries if e['spec'] == folder]
    ignored = {}
    for e in mine:
        if e['kind'] == 'ignore':
            record = skills.get(str(e['skill'])) or data.get('removed', {}).get(str(e['skill']))
            # `attacks`: only a record of `removed` has it. The page Skills shows an ignored skill beside the one in use.
            ignored[str(e['skill'])] = {'name': record['name'], **({'use': e['use']} if 'use' in e else {}), 'why': e['why'], 'source': e['source'],
                                        **{k: record[k] for k in ('attacks', 'keys', 'tooltip') if k in record}}
    out, led = {}, led_to(skills)
    for number, skill in skills.items():
        if number in ignored:
            continue
        skill, changed = of_base(dict(as_version(skill)), number, skills, given), []
        for e in steps:
            if e['spec'] == folder and e['kind'] == 'always_up':
                skill = lent(skill, number, skills, e)
        for e in mine:
            if e['kind'] != 'ignore' and str(e['skill']) == number:
                game = skill[e['field']]
                skill[e['field']] = e['value']
                if e['field'] == 'buffs':
                    game = buffs_out(game, skill['tooltip'])
                changed.append({'field': e['field'], 'game': game, 'kind': e['kind'], 'why': e['why'], 'source': e['source']})
        out[number] = skill_out(number, skill, ignored, led, given)
        if any(c['field'] == 'damage' for c in changed) and ('on one enemy' in skill.get('hits_check', '') or lands_more(skill)):
            # Our damage is of a skill whose attacks were counted wrong (Descending Current, Last Words): it counts in full, not by them.
            out[number]['hits_under'] = int(number)
        if any(c['field'] == 'buffs' for c in changed):
            out[number]['buffs'] = buffs_out(skill['buffs'], None)
        when_given(out[number]['buffs'], skill)
        if changed:
            out[number]['changed'] = changed
        for e in steps:
            if e['spec'] == folder and str(e['skill']) == number and e['kind'] in STEP_KINDS:
                if e['kind'] == 'begins':
                    begins_by_hand(out[number], e['begins'])
                else:
                    out[number][e['kind']] = e[STEP_KINDS[e['kind']]]
        for figure in figures:
            if figure['spec'] == folder and str(figure['skill']) == number:
                add_sheet(out[number], figure)
    head = {'client': data['client'], 'checked': data['checked'], 'region': REGION, 'patch': f"client {data['client']}",
            'class': data['class'], 'spec': spec.capitalize(), 'ignored': ignored,
            'choices': choices_out(choices, ignored)}
    passives = {n: p for n, p in data.get('passives', {}).items() if n not in ignored and any(
        h['skill'] == int(n) for s in out.values() for r in [*s['starts'].values(), s.get('continues', {}), s.get('form', {})]
        for p in r.get('pieces', []) for h in p.get('passive_hits', []))}
    if passives:
        head['passives'] = passives
    called = {n: {k: c[k] for k in ('name', 'cooldown', 'damage', 'called_by', 'hits_check')}
              for n, c in data.get('called', {}).get(spec, {}).items() if n not in ignored}
    if called:
        head['called'] = called
    dump = lambda value: json.dumps(whole(value), separators=(',', ':'), ensure_ascii=False)  # noqa: E731
    # One skill a line, so a change shows in a diff.
    return dump(head)[:-1] + ',"skills":{\n' + ',\n'.join(f'"{n}":{dump(s)}' for n, s in out.items()) + '\n}}\n'


# The kinds of steps.json that are a field of the skill here, with their value; "move" and "again" are for game_files_class.py.
STEP_KINDS = {'begins': 'begins', 'needs': 'of', 'not_in': 'styles'}
STYLES = ('low-apm', 'high-apm', 'flow')


def steps_file():
    return json.loads(STEPS.read_text(encoding='utf-8'))


# What an entry of steps.json may have besides.
OPTIONAL = {'move': {'played_as', 'repeats'}, 'holds': {'variables'}, 'goes_on': {'from', 'repeats'}, 'always_up': {'lends'}}


def step_problems():
    """Every problem in steps.json: its shape, and entries about skills the data files do not have."""
    where = 'game-files/steps.json'
    try:
        file = steps_file()
    except (OSError, ValueError) as error:
        return [f'{where}: cannot be read ({error})']
    out = [f'{where}: no {k!r}' for k in ('checked', 'region', 'patch', 'steps') if k not in file]
    known, seen = {folder: skills for folder, _, _, _, skills in specs()}, set()
    for i, e in enumerate(file.get('steps', [])):
        w, kind = f"{where}: entry {i + 1} ({e.get('spec')} {e.get('skill')} {e.get('kind')})", e.get('kind')
        value = {'move': None, 'again': None, 'never_up': 'buff', 'always_up': 'buff', 'holds': 'buff', 'always_full': 'amount', 'own_pieces': 'pieces', 'goes_on': 'to', **STEP_KINDS}.get(kind, '')
        if value == '':
            out.append(f"{w}: kind must be one of {('move', 'again', 'never_up', 'always_up', 'holds', 'always_full', 'own_pieces', 'goes_on', *STEP_KINDS)}")
            continue
        needs = {'spec', 'skill', 'kind', 'why', 'source', *([value] if value else [])}
        if needs - set(e) or set(e) - needs - OPTIONAL.get(kind, set()):
            out.append(f'{w}: a {kind} entry needs {sorted(needs)}')
            continue
        if (e['spec'], e['skill'], kind) in seen:
            out.append(f'{w}: a second entry of this kind for the skill')
        seen.add((e['spec'], e['skill'], kind))
        skills = known.get(e['spec'], {})
        if missing := [n for n in (e['skill'], *e.get('of', []), *([e['repeats']] if 'repeats' in e else [])) if not skills.get(str(n), {}).get('starts')]:
            out.append(f'{w}: no skill with a start in the data file: {missing}')
        if 'lends' in e:
            given = e['lends']
            if set(given) != {'type', 'line', 'skills'} or [n for n in given['skills'] if not skills.get(str(n), {}).get('starts')]:
                out.append(f'{w}: lends needs type, line and skills with a start in the data file')
            elif sum(b['type'] == given['type'] for b in skills[str(e['skill'])]['buffs']) != 1 or not any(given['line'] in x for x in skills[str(e['skill'])]['tooltip']):
                out.append(f'{w}: lends names one buff of the skill, by its type, and what its tooltip says of it')
        if kind == 'begins' and e['begins'] not in ('moving', 'after') or kind == 'not_in' and not set(e['styles']) <= set(STYLES):
            out.append(f'{w}: {value} has a value that is not known')
    return out


def override_problems():
    """Every problem in overrides.json: its shape, and the entries the game has passed (decision 0056, point 5)."""
    if not OVERRIDES.is_file():
        return []
    where = 'game-files/overrides.json'
    try:
        file = overrides()
    except ValueError as error:
        return [f'{where}: not JSON ({error})']
    out = [f'{where}: no {k!r}' for k in ('checked', 'region', 'patch', 'overrides') if k not in file]
    if not isinstance(file.get('overrides'), list):
        return out
    known = {folder: (data, skills) for folder, _, data, _, skills in specs()}
    seen = set()
    for i, e in enumerate(file['overrides']):
        w = f"{where}: entry {i + 1} ({e.get('spec')} {e.get('skill')} {e.get('kind')}{' ' + str(e['field']) if 'field' in e else ''})"
        kind = e.get('kind')
        if kind not in KINDS:
            out.append(f'{w}: kind must be one of {KINDS}')
            continue
        needs = {'set': ('field', 'value', 'was'), 'fill': ('field', 'value'), 'ignore': ('was',)}[kind]
        allowed = {'spec', 'skill', 'kind', 'why', 'source', 'client', *needs, *(('use',) if kind == 'ignore' else ())}
        missing = [k for k in ('spec', 'skill', 'kind', 'why', 'source', 'client', *needs) if k not in e]
        if missing or set(e) - allowed:
            out.append(f'{w}: a {kind} entry needs {sorted(missing)} and may not have {sorted(set(e) - allowed)}')
            continue
        if not all(isinstance(e[k], str) and e[k] for k in ('why', 'source')) or type(e['client']) is not int or type(e['skill']) is not int:
            out.append(f'{w}: why and source must be text, skill and client whole numbers')
            continue
        key = (e['spec'], e['skill'], e.get('field'))
        if key in seen or (e['spec'], e['skill'], None) in seen or (kind == 'ignore' and any(k[:2] == key[:2] for k in seen)):
            out.append(f'{w}: a second entry for the same skill and field')
        seen.add(key)
        if e['spec'] not in known:
            out.append(f'{w}: the entry is about nothing: no data file has the class and spec {e["spec"]}')
            continue
        data, skills = known[e['spec']]
        number = str(e['skill'])
        if kind == 'ignore':
            record = skills.get(number) or data.get('removed', {}).get(number)
            if record is None:
                out.append(f'{w}: the entry is about nothing: the skill is not in the data file')
                continue
            game = {'damage': record['damage'], 'cooldown': record['cooldown']}
            if not isinstance(e['was'], dict) or e['was'] != game:
                out.append(f"{w}: was is not the files' value, {json.dumps(whole(game))}: a patch changed it; look again, then correct or remove the entry")
            if 'use' in e and (str(e['use']) not in skills or any(x['kind'] == 'ignore' and x.get('spec') == e['spec'] and x.get('skill') == e['use'] for x in file['overrides'])):
                out.append(f"{w}: use names {e['use']}, which is no skill of the spec that is kept")
            continue
        if e['field'] not in FIELDS:
            out.append(f'{w}: field must be one of {FIELDS}, whole')
            continue
        if number not in skills or e['field'] not in skills[number]:
            out.append(f'{w}: the entry is about nothing: the skill or the field is not in the data file')
            continue
        game = skills[number][e['field']]
        if kind == 'fill':
            if data['class'] in NO_FILL:
                out.append(f"{w}: {data['class']} gets no fill (decision 0047, point 7)")
            if game is not None:
                out.append(f'{w}: the files now give a value, {json.dumps(whole(game))}: the fill is not needed, or is a set')
        elif e['was'] != game:
            out.append(f"{w}: was is not the files' value, {json.dumps(whole(game))}: a patch changed it; look again, then correct or remove the entry")
        if e['field'] == 'buffs' and isinstance(e['value'], list) and isinstance(game, list) and len(e['value']) < len(game):
            out.append(f"{w}: buffs must keep the places of the game's list, which hits name: {len(game)} or more")
        if e['value'] == game:
            out.append(f"{w}: value equals the files' value: the entry is not needed")
        elif e['value'] is None or (game is not None and type(whole(e['value'])) is not type(whole(game)) and not (
                isinstance(e['value'], (int, float)) and isinstance(game, (int, float)))):
            out.append(f'{w}: value must have the shape the field has in the data file')
    return out


def sheet_figures():
    return json.loads(SHEET.read_text(encoding='utf-8'))['figures']


def sheet_problems():
    """Every problem in sheet-figures.json: its shape, and the figures the game's files have passed (decision 0076, point 4)."""
    where = 'damage/sheet-figures.json'
    try:
        file = json.loads(SHEET.read_text(encoding='utf-8'))
    except (OSError, ValueError) as error:
        return [f'{where}: cannot be read ({error})']
    out = [f'{where}: no {k!r}' for k in ('checked', 'region', 'patch', 'figures') if k not in file]
    known = {folder: skills for folder, _, _, _, skills in specs()}
    kinds = {'spec': str, 'skill': int, 'start': str, 'pieces': list, 'passive': int, 'had': int, 'percent': (int, float),
             'what': str, 'why': str, 'source': str, 'client': int}
    seen = set()
    for i, f in enumerate(file.get('figures', [])):
        w = f"{where}: figure {i + 1} ({f.get('spec')} {f.get('skill')})"
        if set(f) != set(kinds) or not all(isinstance(f[k], kind) and f[k] for k, kind in kinds.items()) or not all(type(p) is int for p in f['pieces']):
            out.append(f'{w}: needs {sorted(kinds)}, each with a value of its kind')
            continue
        if not re.match(r'^https://\S+, by .+, read \d{4}-\d\d-\d\d$', f['source']):
            out.append(f'{w}: source must be the link of the sheet, ", by <author>" and ", read <date>"')
        start = known.get(f['spec'], {}).get(str(f['skill']), {}).get('starts', {}).get(f['start'])
        if start is None:
            out.append(f'{w}: the figure is about nothing: the class and spec, the skill or the start is not in the data files')
            continue
        pieces = start_out(start, ())['pieces']
        for place in f['pieces']:
            key = (f['spec'], f['skill'], f['start'], place)
            found = [h for h in pieces[place].get('passive_hits', []) if h['skill'] == f['passive']] if 0 <= place < len(pieces) else []
            if key in seen or len(found) != f['had']:
                out.append(f"{w}: piece {place} has {len(found)} attacks of {f['passive']} in the files, not {f['had']}, or is there twice: look again, then correct or remove the figure")
            seen.add(key)
    return out


def texts():
    """{folder: the text its game-skills.json must have}."""
    entries, figures, steps = overrides()['overrides'], sheet_figures(), steps_file()['steps']
    choices = json.loads(CHOICES.read_text(encoding='utf-8'))['choices']
    return {folder: build(folder, data, spec, skills, entries, choices[folder], figures, steps, marks(folder)) for folder, _, data, spec, skills in specs()}


def stale():
    """The files that are not what this script would write, and those no spec writes any more."""
    wanted, out = texts(), []
    for folder, text in wanted.items():
        path = RESEARCH / folder / NAME
        # A checkout on Windows may turn the line ends into CRLF.
        if not path.is_file() or path.read_bytes().replace(b'\r\n', b'\n') != text.encode('utf-8'):
            out.append(f'{folder}/{NAME}: not what game_skills_build.py writes; run it again')
    out += [f'{p.parent.name}/{NAME}: no spec of the game-file data writes it' for p in sorted(RESEARCH.glob(f'*/{NAME}')) if p.parent.name not in wanted]
    return out


def buff_counts():
    """The counts of effects.md, "What a buff type gives": each skill number once."""
    seen, rows, others, clients = set(), collections.defaultdict(collections.Counter), collections.Counter(), set()
    used, by_mark = collections.Counter(), []
    for folder, _, data, _, skills in specs():
        clients.add(data['client'])
        given = marks(folder)
        for number, skill in skills.items():
            if number in seen:
                continue
            seen.add(number)
            lines = said(skill['tooltip'])
            got = set()
            listed = {i for s in skill['starts'].values() for p in s['pieces'] for h in p.get('hits', []) for i in h['buffs']}
            by_mark += [number for _ in of_mark(skill, given)]
            for i, b in enumerate(skill['buffs']):
                named = reading(b)
                if not named:
                    others[b['type']] += 1
                    continue
                row = rows[named[3]]
                row['buffs'] += 1
                if not b['ms']:
                    row['no length'] += 1
                elif (named[0], named[1], named[2], b['ms'] / 1000) in lines:
                    row['line says the same'] += 1
                    got.add((named[0], named[1], named[2], b['ms'] / 1000))
                    used['on a hit' if i in listed else 'on no hit'] += 1
                elif any(line[0] == named[0] for line in lines):
                    row['line with other numbers'] += 1
                else:
                    row['no such line'] += 1
            for line in lines:
                field = next((f for t in TYPES.values() for w, f in t[2].values() if w == line[0] and (line[1] < 0) == f.endswith('_dp')), None)
                if field:
                    rows[field]['lines'] += 1
                    rows[field]['lines with their buff'] += line in got
    print(f"client {sorted(clients)}, {len(seen)} skill numbers")
    print('| gives | buffs | line says the same | line with other numbers | no such line | no length | lines | lines with their buff |')
    for field, row in rows.items():
        print(f"| `{field}` | " + ' | '.join(str(row[k]) for k in ('buffs', 'line says the same', 'line with other numbers', 'no such line', 'no length', 'lines', 'lines with their buff')) + ' |')
    print('buffs with gives:', dict(used))
    print('and by the tooltip of a passive, in "no such line" above:', ', '.join(by_mark))
    print('other types:', ', '.join(f'{t} ({n})' for t, n in sorted(others.items(), key=lambda x: -x[1])))


if __name__ == '__main__':
    if '--buffs' in sys.argv:
        buff_counts()
        sys.exit(0)
    found = override_problems() + step_problems() + sheet_problems()
    if not found and '--check' in sys.argv:
        found = stale()
    for line in found:
        print(line)
    if found or '--check' in sys.argv:
        print(f'{len(found)} problems' if found else f'Every {NAME} is what this script writes.')
        sys.exit(1 if found else 0)
    size, written = 0, texts()
    for folder, text in written.items():
        (RESEARCH / folder).mkdir(exist_ok=True)
        with open(RESEARCH / folder / NAME, 'w', encoding='utf-8', newline='\n') as out:
            out.write(text)
        size += len(text.encode('utf-8'))
    print(f'{len(written)} files written, {size} bytes')
