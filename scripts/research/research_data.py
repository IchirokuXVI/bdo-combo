"""Load the research data files and check them (research code).

What it is for: the one place the Python research scripts read combos,
strings, loops, layouts and combo-layout links from (decision 0008), and
the skill data (damage, cooldowns, frames, link pairs, effects; decision
0031):
  docs/research/<class-spec>/combos.json
  docs/research/<class-spec>/footage-combos.json
  docs/research/<class-spec>/skill-texts.json
  docs/research/<class-spec>/skills.json
  docs/research/ui-layout/layouts.json
The app's files name a skill by its number. The scripts here know Succession
Ninja by skill codes (BH, FC), as its footage was written down: they get the
combos of footage-combos.json, and its layouts and links with the numbers
turned back into codes.
It also checks the tooltip data of every class, which the scripts here do
not read (class_skill_data.py writes it):
  docs/research/<class-spec>/skill-tooltips.json
and the buffs and zones of docs/research/damage/ (buffs.json,
class-passives.json, zones.json, parameters.json, monster-hp.json).
It checks the skills that take add-ons (addon_skills.py writes it):
  docs/research/damage/addon-skills.json
It checks our own values over the game's files, and what is written from them
(game_skills_build.py writes it):
  docs/research/game-files/overrides.json
  docs/research/damage/sheet-figures.json
  docs/research/damage/class-mechanics.json
  docs/research/<class-spec>/game-skills.json
Shapes: specs/research-data-files.md.

Run it on its own to check the files: every sequence uses known skills,
every combo of a footage-combos.json is the one of combos.json once its codes
are numbers, every string has at least 2 skills, every link names a combo and a layout that exist, every step
number of a link is a step of its combo whose skill is the slot's skill,
every skill says whether it fits a quickslot, quickslots hold only those that do,
every skill a layout holds has the number the game's files know it by,
and every skill of skills.json is a code of footage-combos.json with numbers where
numbers belong. Of each skill-tooltips.json: its head, its folder's name,
each field's kind, each icon's file being a picture, and each skill number being one that
skill-classes.json gives to the class.
Of overrides.json: its shape, and that no entry is one the game has passed
(decision 0056, point 5). Of each game-skills.json: its shape, and that it is
what game_skills_build.py would write today.
Of addon-skills.json: its shape, that every skill has the tier addon_tiers
gives its number, and that it is what addon_skills.py would write today.
It prints each problem and exits with 1 if there is any, 0 if none.

How to run (standard library only), from any folder:
    python scripts/research/research_data.py
In a script:
    import research_data as D
    D.seq('C1')                      # ['BH1', 'M', ...]; '~' marks kept
    D.combo('B3')['kind']            # 'loop'
    D.layout('ninja-succession:c1')
    D.slot_no('BS', 'qs')            # 4707, the SkillNo written into a slot
    D.link('ninja-succession/C1', 'ninja-succession:c1')
    D.skill_data()['skills']['BM']   # {'hits': [[2535, 1], ...], ...}
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RESEARCH = os.path.join(ROOT, 'docs', 'research')
LAYOUTS = os.path.join(RESEARCH, 'ui-layout', 'layouts.json')
DEFAULT_CLASS = 'ninja-succession'
FOOTAGE_COMBOS = 'footage-combos.json'
SKILL_TEXTS = 'skill-texts.json'

_cache = {}
_coded = {}


def _load(path):
    if path not in _cache:
        with open(path, encoding='utf-8') as fh:
            _cache[path] = json.load(fh)
    return _cache[path]


def _path(cls, name):
    return os.path.join(RESEARCH, cls, name)


def app_combos_file(cls=DEFAULT_CLASS):
    """The whole combos.json of a class and spec folder, as the app reads it: skill numbers."""
    return _load(_path(cls, 'combos.json'))


def has_codes(cls):
    """Whether the scripts know the skills of a class and spec by codes."""
    return os.path.isfile(_path(cls, FOOTAGE_COMBOS))


def combos_file(cls=DEFAULT_CLASS):
    """The combos of a class and spec folder as the scripts use them.

    footage-combos.json where there is one, each skill with its note_no and
    input of skill-texts.json; else combos.json.
    """
    if not has_codes(cls):
        return app_combos_file(cls)
    if cls not in _coded:
        f = _load(_path(cls, FOOTAGE_COMBOS))
        texts = _load(_path(cls, SKILL_TEXTS))['skills']
        _coded[cls] = {**f, 'skills': {code: {**s, **{k: texts[str(s['no'])][k] for k in ('note_no', 'input')
                                                     if k in texts.get(str(s.get('no')), {})}}
                                       for code, s in f['skills'].items()}}
    return _coded[cls]


def skill_data(cls=DEFAULT_CLASS):
    """The whole skills.json of a class and spec folder."""
    return _load(os.path.join(RESEARCH, cls, 'skills.json'))


def app_layouts_file():
    """The whole layouts.json, as the app reads it: skill numbers."""
    return _load(LAYOUTS)


def layouts_file():
    """layouts.json as the scripts use it: with codes for a class and spec that has them."""
    if 'layouts' not in _coded:
        f = app_layouts_file()

        def coded(one, cls):
            if not has_codes(cls):
                return one
            code_of = {str(s['no']): code for code, s in skills(cls).items() if 'no' in s}
            out = dict(one)
            for kind in ('cd', 'qs'):
                if kind in one:
                    out[kind] = [{**s, 'skill': code_of[s['skill']]} for s in one[kind]]
            if 'inputs' in one:
                out['inputs'] = {code_of[no]: text for no, text in one['inputs'].items()}
            return out
        _coded['layouts'] = {**f, 'layouts': [coded(lay, layout_class(lay['id'])) for lay in f['layouts']],
                             'links': [coded(k, split_ref(k['combo'])[0]) for k in f['links']]}
    return _coded['layouts']


def split_ref(ref, cls=DEFAULT_CLASS):
    """'ninja-succession/C1' or 'C1' -> ('ninja-succession', 'C1')."""
    return tuple(ref.split('/', 1)) if '/' in ref else (cls, ref)


def combo(ref, cls=DEFAULT_CLASS):
    """A combo, string or loop entry by id ('C1') or full ref ('ninja-succession/C1')."""
    cls, cid = split_ref(ref, cls)
    for c in combos_file(cls)['combos']:
        if c['id'] == cid:
            return c
    raise KeyError(f'no combo {cid!r} in the combos of {cls}')


def combos(kind=None, cls=DEFAULT_CLASS):
    return [c for c in combos_file(cls)['combos'] if kind is None or c['kind'] == kind]


def seq(ref, cls=DEFAULT_CLASS, waits=True):
    """The combo's skill codes as a list; waits=False drops the '~' marks."""
    s = combo(ref, cls)['seq'].split()
    return s if waits else [x.lstrip('~') for x in s]


def skills(cls=DEFAULT_CLASS):
    return combos_file(cls)['skills']


def slot_skill(code, cls=DEFAULT_CLASS):
    """The code a slot holds for this skill: a part of a skill ('of', such as
    Beheading's first hit) uses the whole skill's slot."""
    return skills(cls).get(code, {}).get('of', code)


def slot_no(code, kind='cd', cls=DEFAULT_CLASS):
    """The SkillNo the game's files hold for this skill in a cooldown slot
    ('cd') or a quickslot ('qs'): 'no', or 'quick_no' for a quickslot when
    the skill has one. KeyError when the skill has no number."""
    s = skills(cls)[code]
    return s['quick_no'] if kind == 'qs' and 'quick_no' in s else s['no']


def layout(lid):
    for lay in layouts_file()['layouts']:
        if lay['id'] == lid:
            return lay
    raise KeyError(f'no layout {lid!r} in layouts.json')


def links(combo_ref=None, layout_id=None):
    return [k for k in layouts_file()['links']
            if (combo_ref is None or k['combo'] == combo_ref) and (layout_id is None or k['layout'] == layout_id)]


def link(combo_ref, layout_id):
    hits = links(combo_ref, layout_id)
    if len(hits) != 1:
        raise KeyError(f'{len(hits)} links for {combo_ref} and {layout_id}')
    return hits[0]


def layout_class(lid):
    return lid.split(':', 1)[0]


def numbered_skills(class_name):
    """The skills of a class by number, as text, in the form of `skills` of a combos.json.

    From the class's skill-tooltips.json files, where a lower rank is under its highest.
    """
    out = {}
    for d in sorted(os.listdir(RESEARCH)):
        f = os.path.join(RESEARCH, d, TOOLTIPS)
        if not os.path.isfile(f) or _load(f)['class'] != class_name:
            continue
        for number, s in _load(f)['skills'].items():
            for no in [int(number)] + s.get('ranks', []):
                out[str(no)] = {'name': s['name'], 'quickslot': s['quickslot'], 'no': no}
    return out


def class_name(cls):
    """'guardian-succession' -> 'Guardian', as its skill-tooltips.json names it."""
    return _load(os.path.join(RESEARCH, cls, TOOLTIPS))['class']


def step_skill(step):
    """The skill of a step of a seq: '~5193:8' -> '5193'."""
    return step.lstrip('~').split(':')[0]


def in_numbers(seq, skills):
    """A seq with its codes as numbers, a part of a skill as its skill: '~M BH1' -> '~4711 4719'."""
    def number(code):
        s = skills.get(code, {})
        return str(s.get('no') or skills.get(s.get('of'), {}).get('no') or code)
    return ' '.join(re.sub(r'^(~?)([^:]+)', lambda m: m[1] + number(m[2]), step) for step in seq.split())


def footage_problems(cls):
    """Problems of a footage-combos.json and skill-texts.json beside a combos.json."""
    out = []
    coded = combos_file(cls)['skills']
    app = {c['id']: c for c in app_combos_file(cls)['combos']}
    for c in combos_file(cls)['combos']:
        # `times`, of one video, is in the footage file only.
        want = {k: v for k, v in c.items() if k != 'times'}
        for k in ('seq', 'exit'):
            if k in want:
                want[k] = in_numbers(want[k], coded)
        if app.get(c['id']) != want:
            have = app.get(c['id'], {})
            fields = sorted(k for k in {*want, *have} if want.get(k) != have.get(k))
            out.append(f"{cls}/{c['id']}: {FOOTAGE_COMBOS} and combos.json differ in {', '.join(fields)}")
    numbers = {str(s['no']) for s in coded.values() if 'no' in s}
    for no, s in _load(_path(cls, SKILL_TEXTS))['skills'].items():
        if no not in numbers:
            out.append(f'{cls}/{SKILL_TEXTS}: {no} is no skill of {FOOTAGE_COMBOS}')
        if not s or not set(s) <= {'input', 'note_no'}:
            out.append(f'{cls}/{SKILL_TEXTS}: {no} has fields {sorted(s)}, not input, note_no or both')
    for code, s in _load(_path(cls, FOOTAGE_COMBOS))['skills'].items():
        for k in ('input', 'note_no'):
            if k in s:
                out.append(f'{cls}/{FOOTAGE_COMBOS}: {code} has {k}, which belongs in {SKILL_TEXTS}')
    # The scripts turn the numbers of these layouts back into codes.
    for lay in app_layouts_file()['layouts']:
        if layout_class(lay['id']) == cls:
            held = [s['skill'] for kind in ('cd', 'qs') for s in lay.get(kind, [])] + list(lay.get('inputs', {}))
            out += [f"layout {lay['id']}: {no} has no code in {FOOTAGE_COMBOS}" for no in held if no not in numbers]
    return out


def problems():
    """Every problem found in the files, as text lines."""
    out = []
    classes = sorted(d for d in os.listdir(RESEARCH)
                     if os.path.isfile(os.path.join(RESEARCH, d, 'combos.json')))
    with_codes = [c for c in classes if has_codes(c)]
    for f in ([_path(c, 'combos.json') for c in classes] + [LAYOUTS]
              + [_path(c, name) for c in with_codes for name in (FOOTAGE_COMBOS, SKILL_TEXTS)]):
        d = _load(f)
        for k in ('checked', 'region', 'patch'):
            if k not in d:
                out.append(f'{os.path.relpath(f, ROOT)}: no {k!r}')
    for cls, f in [(c, app_combos_file(c)) for c in classes] + [(c, combos_file(c)) for c in with_codes]:
        # With no codes of its own, a file holds skill numbers.
        known = f['skills'] or numbered_skills(class_name(cls))
        strings = {c['id'] for c in f['combos'] if c.get('kind') == 'string'}
        for code, s in f['skills'].items():
            if 'of' in s:
                if 'quickslot' in s:
                    out.append(f'{cls}: {code} is a part of a skill and must not have quickslot')
            elif not isinstance(s.get('quickslot'), bool):
                out.append(f'{cls}: {code}: quickslot must be true or false')
            for k in ('no', 'quick_no', 'note_no'):
                if k in s and 'of' in s:
                    out.append(f'{cls}: {code} is a part of a skill and must not have {k}')
                elif k in s and (not isinstance(s[k], int) or isinstance(s[k], bool) or s[k] < 1):
                    out.append(f'{cls}: {code}: {k} must be a whole number above 0')
            if 'quick_no' in s and (s.get('quickslot') is not True or s.get('no') in (None, s['quick_no'])):
                out.append(f'{cls}: {code}: quick_no is only for a quickslot skill whose no differs')
            if 'note_no' in s and s.get('no') in (None, s['note_no']):
                out.append(f'{cls}: {code}: note_no is only for a skill whose no differs')
            if 'of' not in s and 'no' not in s:
                out.append(f'{cls}: {code}: no "no": the app knows a skill by its number')
            if 'input' in s and s['input'] != skill_data(cls)['skills'].get(code, {}).get('input'):
                out.append(f'{cls}: {code}: input is not the one of skills.json')
        ids = [c['id'] for c in f['combos']]
        for x in sorted({i for i in ids if ids.count(i) > 1}):
            out.append(f'{cls}: combo id {x} used twice')
        for c in f['combos']:
            where = f"{cls}/{c.get('id')}"
            for k in ('id', 'kind', 'name', 'seq', 'source'):
                if k not in c:
                    out.append(f'{where}: no {k!r}')
            if c.get('kind') not in ('string', 'combo', 'loop'):
                out.append(f"{where}: kind {c.get('kind')!r}")
            codes = c.get('seq', '').split()
            for x in codes:
                if step_skill(x) not in known:
                    out.append(f'{where}: unknown skill code {x}')
            if c.get('kind') != 'loop' and codes and codes[0].startswith('~'):
                out.append(f'{where}: a wait on the first skill is only for loops')
            if c.get('kind') == 'string' and len(codes) < 2:
                out.append(f'{where}: a string needs at least 2 skills, seq has {len(codes)}')
            for s in c.get('strings', []):
                if s not in strings:
                    out.append(f'{where}: strings lists {s}, which is not a string')
            ex = c.get('exit')
            if ex is not None and ex not in known and not ex.startswith('any'):
                out.append(f'{where}: exit {ex!r} is neither a skill code nor "any ..."')
            if c.get('adopted', True) not in (True, False):
                out.append(f'{where}: adopted must be true or false')
            if 'about' in c and not (isinstance(c['about'], str) and c['about'].strip()):
                out.append(f'{where}: about must be text')
            t = c.get('times')
            if t is not None and (len(t.get('frames', [])) != len(codes) or 'source' not in t):
                out.append(f'{where}: times needs one frame count per step and a source')
    for cls in classes:
        if os.path.isfile(os.path.join(RESEARCH, cls, 'skills.json')):
            out += skill_problems(cls)
    for cls in with_codes:
        out += footage_problems(cls)
    lf = app_layouts_file()
    lids = [x['id'] for x in lf['layouts']]
    for x in sorted({i for i in lids if lids.count(i) > 1}):
        out.append(f'layouts: id {x} used twice')
    for lay in lf['layouts']:
        cls = layout_class(lay['id'])
        known = numbered_skills(lay['class'])
        if cls in with_codes:
            # Its quickslot was settled by hand: Concealment has one though its tooltip does not say so.
            known.update({str(s['no']): s for s in skills(cls).values() if 'no' in s})
        if cls != f"{lay['class']}-{lay['spec']}".lower().replace(' ', '-'):
            out.append(f"layout {lay['id']}: is of {lay['class']}, {lay['spec']}")
        for kind, lo, hi in (('cd', 0, 19), ('qs', 1, 20)):
            nums = [s['slot'] for s in lay.get(kind, [])]
            for n in sorted({n for n in nums if nums.count(n) > 1}):
                out.append(f"layout {lay['id']}: {kind} slot {n} used twice")
            for s in lay.get(kind, []):
                if set(s) != {'slot', 'skill', 'dx', 'dy'}:
                    out.append(f"layout {lay['id']}: {kind} slot {s.get('slot')} has fields {sorted(s)}")
                if not lo <= s['slot'] <= hi:
                    out.append(f"layout {lay['id']}: {kind} slot {s['slot']} outside {lo} to {hi}")
                if s['skill'] not in known:
                    out.append(f"layout {lay['id']}: unknown skill {s['skill']}")
                elif kind == 'qs' and known[s['skill']].get('quickslot') is not True:
                    out.append(f"layout {lay['id']}: {s['skill']} in quickslot {s['slot']} does not fit one")
        held = {s['skill'] for kind in ('cd', 'qs') for s in lay.get(kind, [])}
        for x in lay.get('inputs', {}):
            if x not in held:
                out.append(f"layout {lay['id']}: inputs names {x}, which the layout does not hold")
    pairs = [(k['combo'], k['layout']) for k in lf['links']]
    for p in sorted({p for p in pairs if pairs.count(p) > 1}):
        out.append(f'link {p[0]} - {p[1]}: listed twice')
    for k in lf['links']:
        where = f"link {k.get('combo')} - {k.get('layout')}"
        cls, cid = split_ref(k['combo'])
        c = next((c for c in app_combos_file(cls)['combos'] if c['id'] == cid), None) if cls in classes else None
        if c is None:
            out.append(f'{where}: combo does not exist'); continue
        if k['layout'] not in lids:
            out.append(f'{where}: layout does not exist'); continue
        lay = next(x for x in lf['layouts'] if x['id'] == k['layout'])
        codes = [step_skill(x) for x in c['seq'].split()]
        slots = {f"{kind}{s['slot']}": s['skill'] for kind in ('cd', 'qs') for s in lay[kind]}
        for x in k.get('inputs', {}):
            if x not in codes:
                out.append(f'{where}: inputs names {x}, which the combo does not use')
        for slot, steps in k.get('steps', {}).items():
            if slot not in slots:
                out.append(f'{where}: steps name {slot}, which the layout does not have'); continue
            for n in steps:
                if not 1 <= n <= len(codes):
                    out.append(f'{where}: step {n} of {slot} is not a step of the combo')
                elif codes[n - 1] != slots[slot]:
                    out.append(f'{where}: step {n} is {codes[n - 1]}, slot {slot} holds {slots[slot]}')
    out += tooltip_problems() + damage_problems() + game_skill_problems()
    return out


TOOLTIPS = 'skill-tooltips.json'
SKILL_ICONS = os.path.join(RESEARCH, 'ui-layout', 'icons', 'skills')
PROTECTION_KINDS = ('super armor', 'forward guard', 'invincible')


def _texts(x):
    return isinstance(x, list) and x and all(isinstance(t, str) and t for t in x)


_pictures = {}


def _picture(path):
    """Whether the file is there and starts as a WebP or PNG picture does: the
    site has answered an icon's address with a web page before."""
    if path not in _pictures:
        try:
            with open(path, 'rb') as fh:
                head = fh.read(8)
        except OSError:
            head = b''
        _pictures[path] = head[:4] == b'RIFF' or head == b'\x89PNG\r\n\x1a\n'
    return _pictures[path]


def tooltip_problems():
    """Problems in every skill-tooltips.json (fields: specs/research-data-files.md)."""
    out = []
    folders = sorted(d for d in os.listdir(RESEARCH)
                     if os.path.isfile(os.path.join(RESEARCH, d, TOOLTIPS)))
    if not folders:
        return out
    table = _load(os.path.join(RESEARCH, 'skill-classes.json'))['skills']
    of_class = {}
    for row in table:
        for c in row['classes']:
            of_class.setdefault(c, set()).add(row['no'])
    for folder in folders:
        where = f'{folder}/{TOOLTIPS}'
        f = _load(os.path.join(RESEARCH, folder, TOOLTIPS))
        missing = [k for k in ('checked', 'region', 'patch', 'source', 'class', 'spec', 'skills') if k not in f]
        if missing:
            out.append(f'{where}: no {missing}'); continue
        if (f['class'] + '-' + f['spec']).lower().replace(' ', '-') != folder:
            out.append(f"{where}: class {f['class']!r} and spec {f['spec']!r} are not the folder's")
        numbers = of_class.get(f['class'], set())
        for no, s in f['skills'].items():
            w = f'{where}: {no}'
            if not no.isdigit() or int(no) not in numbers:
                out.append(f"{w}: not a skill number of {f['class']} in skill-classes.json")
            if not isinstance(s.get('name'), str) or not s['name']:
                out.append(f'{w}: no name')
            if not isinstance(s.get('quickslot'), bool):
                out.append(f'{w}: quickslot must be true or false')
            if 'icon' in s and not _picture(os.path.join(SKILL_ICONS, str(s['icon']) + '.webp')):
                out.append(f"{w}: icon {s['icon']} has no file, or its file is not a picture")
            if 'cooldown' in s and not (_num(s['cooldown']) and s['cooldown'] > 0):
                out.append(f'{w}: cooldown must be seconds above 0')
            if 'crit_bonus' in s and not _num(s['crit_bonus']):
                out.append(f'{w}: crit_bonus must be a number')
            if 'crit_bonus' in s and 'damage' not in s:
                out.append(f'{w}: crit_bonus without a damage line')
            if 'input' in s and (not isinstance(s['input'], str) or not s['input'] or 'command' not in s):
                out.append(f'{w}: input must be text, and only with command')
            for k in ('command', 'effects', 'pvp'):
                if k in s and not _texts(s[k]):
                    out.append(f'{w}: {k} must be a list of lines')
            if 'ranks' in s and not (isinstance(s['ranks'], list) and all(n in numbers for n in s['ranks'])):
                out.append(f"{w}: ranks must be skill numbers of {f['class']}")
            headings = {e[1:-1] for e in s.get('effects', []) if isinstance(e, str) and e[:1] == '<' and e[-1:] == '>'}
            for d in s.get('damage', []) + s.get('protections', []):
                if 'block' in d and d['block'] not in headings:
                    out.append(f"{w}: block {d['block']!r} is no heading among the effects")
            for d in s.get('damage', []):
                if not (isinstance(d.get('text'), str) and isinstance(d.get('attack'), str) and _num(d.get('percent'))):
                    out.append(f'{w}: a damage line needs text, attack and a percent')
                elif 'hits' in d and not (isinstance(d['hits'], int) and d['hits'] > 0):
                    out.append(f"{w}: hits of {d['text']!r} must be a whole number above 0")
                elif repr(d['percent']) + '%' not in d['text'].replace(',', ''):
                    out.append(f"{w}: {d['text']!r} does not print {d['percent']}%")
            for pr in s.get('protections', []):
                kinds = pr.get('kinds')
                if not isinstance(pr.get('text'), str) or not kinds or any(k not in PROTECTION_KINDS for k in kinds):
                    out.append(f'{w}: a protection needs text and kinds of {PROTECTION_KINDS}')
                elif any(k not in pr['text'].lower() for k in kinds):
                    out.append(f"{w}: {pr['text']!r} does not name {kinds}")
    return out



def _num(x, none_ok=False):
    return (x is None and none_ok) or (isinstance(x, (int, float)) and not isinstance(x, bool))


GIVES = ('all_ap', 'melee_ap', 'ranged_ap', 'magic_ap', 'monster_dp', 'monster_magic_dp', 'crit_rate', 'crit_damage', 'back_damage',
         'down_damage', 'air_damage', 'special_damage', 'attack_speed', 'casting_speed', 'accuracy')


def gives_problems(where, gives):
    """Problems in what a buff gives. Speeds, rates and damage are shares: 0.15, never 15."""
    if not isinstance(gives, dict) or not gives:
        return [f'{where}: gives must name at least one value']
    out = []
    for k, v in gives.items():
        below = k.endswith('_dp')
        points = k.endswith('_ap') or k == 'accuracy' or below
        if k not in GIVES:
            out.append(f'{where}: gives has an unknown field {k}')
        elif not _num(v) or (v >= 0 if below else v <= 0):
            out.append(f"{where}: {k} must be a number {'below' if below else 'above'} 0")
        elif not points and v > 1:
            out.append(f'{where}: {k} is a share, from 0 to 1')
    return out


def parameters_problems():
    """Problems in damage/parameters.json (fields: specs/research-data-files.md)."""
    f = _load(os.path.join(RESEARCH, 'damage', 'parameters.json'))
    at = 'damage/parameters.json'
    out = [f'{at}: no {k!r}' for k in ('checked', 'region', 'patch', 'source') if not f.get(k)]
    known = {z['name'].replace('Inner ', '').replace('é', 'e'): z
             for z in _load(os.path.join(RESEARCH, 'damage', 'zones.json'))['zones']}
    ids = [z.get('id') for z in f['zones']]
    out += [f"{at}: {z['name']}: needs an id of its own, such as 'hermesia-castle'" for z in f['zones']
            if not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', z.get('id') or '') or ids.count(z['id']) > 1]
    for z in f['zones']:
        if z.get('monster_type') not in ('edania', 'human', 'demihuman', 'kamasylvia', 'none'):
            out.append(f"{at}: {z['name']}: unknown monster_type")
        if not (0 < z['reduction'] < z['cap'] and 0 <= z['over_cap'] < 1):
            out.append(f"{at}: {z['name']}: needs reduction < cap, and over_cap from 0 to 1")
        k = known.get(z['name'])
        if k and any(k[x] != z[x] for x in ('reduction', 'cap', 'over_cap')):
            out.append(f"{at}: {z['name']}: other numbers than in damage/zones.json")
    for what, rows in (('items', f['items']), ('zones', f['zones']), ('lightstone_sets', f['lightstone_sets']), ('gear', f['gear'])):
        names = [r['name'] for r in rows]
        if len(set(names)) != len(names):
            out.append(f'{at}: two {what} have one name')
    for i in f['items'] + f['lightstone_sets']:
        gives = {k: v for k, v in i['gives'].items() if k not in ('monster_ap', 'displayed_ap')}
        out += gives_problems(f"{at}: {i['name']}", gives) if gives else []
    for g in f['gear']:
        out += gives_problems(f"{at}: {g['name']}", g['gives'])
        if g['group'] not in ('weapon', 'ring', 'reforge stone') or not g.get('source'):
            out.append(f"{at}: {g['name']}: needs a source, and group weapon, ring or reforge stone")
        if g['count'] not in (1, 2, 3) or not set(g.get('levels', {})) <= {'attack_speed', 'casting_speed', 'crit_rate'}:
            out.append(f"{at}: {g['name']}: count is from 1 to 3, and levels are of attack speed, casting speed or critical rate")
    for a in f['addons']:
        out += gives_problems(f'{at}: add-on', a['gives'])
        if len(a['seconds']) != 3 or a['seconds'] != sorted(a['seconds']):
            out.append(f"{at}: add-on {a['gives']}: seconds are for tiers 1, 2 and 3, rising")
    numbers = [n for t in f['addon_tiers'].values() for n in t]
    if sorted(f['addon_tiers']) != ['1', '2', '3'] or len(set(numbers)) != len(numbers):
        out.append(f'{at}: addon_tiers has tiers 1, 2 and 3, and each skill once')
    if any(len(v) != 6 or v != sorted(v) for v in f['levels'].values()):
        out.append(f'{at}: levels has a share for each level from 0 to 5')
    return out


def monster_hp_problems():
    """Problems in damage/monster-hp.json (fields: specs/research-data-files.md)."""
    at = 'damage/monster-hp.json'
    f = _load(os.path.join(RESEARCH, 'damage', 'monster-hp.json'))
    out = [f'{at}: no {k!r}' for k in ('checked', 'region', 'patch', 'source') if not f.get(k)]
    zones = {z['name'] for z in _load(os.path.join(RESEARCH, 'damage', 'parameters.json'))['zones']}
    seen = set()
    for m in f['monsters']:
        pack, name = m.get('pack'), m.get('name', 'whole pack')
        where = f"{at}: {m['zone']}, {name}"
        if not m['hp'] > 0:
            out.append(f'{where}: needs an hp over 0')
        if pack:
            if 'name' in m or 'one' in m or bool(m.get('toughest')) == bool(m.get('average')):
                out.append(f'{where}: a pack has toughest or average, and no name nor one')
            if any(zone == m['zone'] for zone, _ in seen):
                out.append(f'{where}: a zone has one pack, before its other monsters')
        elif not m.get('name') or not m.get('one') or 'toughest' in m:
            out.append(f'{where}: a monster has name and one, and no toughest')
        # The page "Other sources" of the app shows them. A test in the game: "user, <date>".
        if not m.get('sources') or not all(re.match(r'^(https://\S+, by .+|user), \d{4}-\d\d-\d\d$', s) for s in m['sources']):
            out.append(f'{where}: needs sources, each "<link>, by <creator>, <date>" or "user, <date>"')
        if (m['zone'], name) in seen:
            out.append(f'{where}: there twice')
        seen.add((m['zone'], name))
    measured = {zone for zone, _ in seen}
    out += [f'{at}: {z}: not a zone of damage/parameters.json'
            for z in sorted((measured | set(f['blessing'])) - zones)]
    out += [f'{at}: {z}: needs a blessing, so its monsters are left out'
            for z in sorted(measured & set(f['blessing']))]
    return out


def addon_skills_problems():
    """Problems in damage/addon-skills.json (fields: specs/research-data-files.md)."""
    at = 'damage/addon-skills.json'
    path = os.path.join(RESEARCH, 'damage', 'addon-skills.json')
    if not os.path.isfile(path):
        return [f'{at}: missing; run scripts/research/addon_skills.py']
    f = _load(path)
    out = [f'{at}: no {k!r}' for k in ('checked', 'region', 'patch', 'source', 'classes', 'no_tier') if k not in f]
    if out:
        return out
    tiers = _load(os.path.join(RESEARCH, 'damage', 'parameters.json'))['addon_tiers']
    tier = {no: int(t) for t, numbers in tiers.items() for no in numbers}
    whole = lambda x: type(x) is int and x > 0  # noqa: E731
    for folder, rows in f['classes'].items():
        w = f'{at}: {folder}'
        if not os.path.isdir(os.path.join(RESEARCH, folder)):
            out.append(f'{w}: no such class and spec')
        numbers = [s.get('no') for s in rows]
        if len(set(numbers)) != len(numbers):
            out.append(f'{w}: a planner number is there twice')
        for s in rows:
            if set(s) != {'no', 'skills', 'name', 'tier'} or not isinstance(s['name'], str) or not s['name']:
                out.append(f"{w}: {s.get('no')}: a skill is no, skills, name and tier")
            elif tier.get(s['no']) != s['tier']:
                out.append(f"{w}: {s['no']} {s['name']}: tier {s['tier']} is not the one addon_tiers gives ({tier.get(s['no'])})")
            elif not s['skills'] or not all(whole(n) for n in s['skills']) or s['skills'] != sorted(set(s['skills'])):
                out.append(f"{w}: {s['no']} {s['name']}: skills are skill numbers, each once, rising")
    for folder, rows in f['no_tier'].items():
        w = f'{at}: no_tier: {folder}'
        if folder not in f['classes'] or not rows:
            out.append(f'{w}: must be a class and spec of classes, with at least one skill')
        for s in rows:
            if set(s) != {'no', 'name'} or not whole(s['no']) or not str(s['name']).startswith(('Prime:', 'Succession:')):
                out.append(f"{w}: {s.get('no')}: a skill is no and name, and is a Prime")
    if not out:
        sys.dont_write_bytecode = True  # a check leaves no file behind
        import addon_skills
        if addon_skills.built()[0] != f:
            out.append(f'{at}: not what scripts/research/addon_skills.py would write today; run it')
    return out


ASKS = ('with', 'without', 'on_cooldown')
MECHANIC_SOURCE = re.compile(r'^(https://\S+, by .+, read|user,) \d{4}-\d\d-\d\d$')
MECHANIC_SOURCE_IS = 'source must be the link of a sheet, ", by <author>" and ", read <date>", or "user, <date>"'


def class_states_problems(at, kinds, skills, tooltips):
    """Problems in what a class builds up: the lists states, gives and versions, its forms, and what an addition asks for."""
    states = {s.get('id'): s for s in kinds.get('states', [])}
    out = [f'{at}: a state is there twice'] if len(states) < len(kinds.get('states', [])) else []
    forms = {f.get('id'): f for f in kinds.get('forms', [])}
    if len(forms) < len(kinds.get('forms', [])) or len(forms) == 1 or set(forms) & set(states):
        out.append(f'{at}: forms: two or more, each once, and no name of a state')
    for i, f in forms.items():
        if {'id', 'name', 'why'} - set(f) or set(f) - {'id', 'name', 'why', 'start', 'only'} or f.get('start', True) is not True:
            out.append(f'{at}: form {i}: needs id, name and why; start is true')
    usable = lambda numbers: bool(numbers) and all(skills.get(str(n), {}).get('starts') for n in numbers)  # noqa: E731
    asking = [n for r in kinds.get('in_form', []) for n in r.get('skills', [])]
    leading = [n for r in kinds.get('to_form', []) for n in r.get('skills', [])]
    if len(set(asking)) < len(asking) or len(set(leading)) < len(leading):
        out.append(f'{at}: in_form, to_form: a skill is there twice')
    for r in kinds.get('in_form', []):
        if set(r) != {'forms', 'skills'} or not r['forms'] or set(r['forms']) - set(forms) or not usable(r['skills']):
            out.append(f"{at}: in_form {r.get('skills')}: needs forms of the class and skills that can be used")
    for r in kinds.get('to_form', []):
        if set(r) - {'form', 'skills'} or r.get('form', next(iter(forms), None)) not in forms or not usable(r.get('skills')):
            out.append(f"{at}: to_form {r.get('skills')}: needs skills that can be used, and a form of the class or none")
    for r in kinds.get('shortens', []):
        w = f"{at}: shortens {r.get('skill')}"
        if {'skill', 'of', 'seconds', 'why'} - set(r) or set(r) - {'skill', 'of', 'seconds', 'why', 'right_after', 'source'}:
            out.append(f'{w}: needs skill, of, seconds and why, and no unknown field'); continue
        if not usable([r['skill'], *r['of']]) or not _num(r['seconds']) or r['seconds'] <= 0 or r.get('right_after', True) is not True:
            out.append(f'{w}: skills that can be used, seconds above 0, and right_after is true')
        if 'source' in r and not MECHANIC_SOURCE.match(r['source']):
            out.append(f'{w}: {MECHANIC_SOURCE_IS}')
    for r in kinds.get('restarts', []):
        w = f"{at}: restarts {r.get('skill')}"
        if {'skill', 'of', 'why'} - set(r) or set(r) - {'skill', 'of', 'why', 'source'} or not usable([r['skill'], *r['of']]):
            out.append(f'{w}: needs skill, of and why, no unknown field, and skills that can be used'); continue
        if 'source' in r and not MECHANIC_SOURCE.match(r['source']):
            out.append(f'{w}: {MECHANIC_SOURCE_IS}')
    for i, s in states.items():
        if {'id', 'name', 'why'} - set(s) or set(s) - {'id', 'name', 'why', 'seconds', 'most', 'start', 'class_buff', 'wait_ends', 'worth', 'units', 'when_up', 'given_by', 'never_empty'}:
            out.append(f'{at}: state {i}: needs id, name and why, and no unknown field')
        if s.get('start', 0) > s.get('most', 1) or not all(_num(s.get(k, 1)) and s.get(k, 1) > 0 for k in ('seconds', 'most', 'start', 'worth')):
            out.append(f'{at}: state {i}: seconds, most, start and worth are above 0, and start is not above most')
        if 'never_empty' in s and (set(s['never_empty']) != {'spare'} or type(s['never_empty']['spare']) is not int or not 0 < s['never_empty']['spare'] < s.get('start', 0) or 'seconds' in s):
            out.append(f'{at}: state {i}: never_empty needs spare, a whole number above 0 and below start, in a state that has no seconds')
        if ('units' in s) != ('most' in s):
            out.append(f'{at}: state {i}: units goes with most')
    states = {**states, **{i: {} for i in forms}}  # a condition names either
    if sum('never_empty' in s for s in states.values()) > 1:
        out.append(f'{at}: only one state may have never_empty')
    used, costing = set(), [n for r in kinds.get('costs', []) for n in r.get('skills', [])]
    if len(set(costing)) < len(costing):
        out.append(f'{at}: costs: a skill is there twice')
    for r in kinds.get('costs', []):
        if set(r) - {'needed'} != {'state', 'skills', 'amount'} or r['state'] not in states or not usable(r['skills']) or type(r['amount']) is not int or not 0 <= r['amount'] <= states[r['state']].get('most', 1):
            out.append(f"{at}: costs {r.get('skills')}: needs a state of the class, skills that can be used, and amount, no more than there can be"); continue
        if r.get('needed', True) is not True and (type(r['needed']) is not int or not r['amount'] < r['needed'] <= states[r['state']].get('most', 1)) or not r['amount'] and r.get('needed', True) is True:
            out.append(f"{at}: costs {r['skills']}: needed is true, or more than amount and no more than there can be; amount is 0 only with such a number")
        used.add(r['state'])
    for kind in ('gives', 'versions', 'added'):
        rows = kinds.get(kind, [])
        for r in rows:
            numbers = r.get('skills') if kind == 'gives' else [r.get('skill')]
            w = f"{at}: {kind} {numbers}"
            asked = {**r.get('with', {}), **r.get('takes', {})}
            named = {*asked, *r.get('without', []), *([r.get('state')] if kind == 'gives' else [])}
            used |= named
            if named - set(states):
                out.append(f'{w}: no such state {sorted(map(str, named - set(states)))}'); continue
            if any(type(v) is not int or not 0 < v <= states[k].get('most', 1) for k, v in asked.items()):
                out.append(f'{w}: asks for more of a state than there can be')
            if r.get('on_cooldown', 'only') not in ('only', 'either'):
                out.append(f'{w}: on_cooldown is only or either')
            if not numbers or any(not skills.get(str(n), {}).get('starts') for n in numbers):
                out.append(f'{w}: no skill of the spec that can be used')
            if kind == 'gives' and (set(r) - {'state', 'skills', 'amount', 'on', 'starts', 'plain', *ASKS} or r.get('on', 'hit') not in ('hit', 'each-hit') or r.get('plain', True) is not True):
                out.append(f'{w}: an unknown field, or on is not hit or each-hit')
            amounts = r.get('amount', 1)
            if kind == 'gives' and (not amounts or isinstance(amounts, list) and r.get('on') != 'each-hit' or any(type(a) is not int or a < 0 for a in (amounts if isinstance(amounts, list) else [amounts])) or isinstance(amounts, list) and not any(amounts)):
                out.append(f'{w}: amount is a whole number above 0, or with each-hit a list with one of them')
            if kind == 'gives' and 'starts' in r and (not r['starts'] or any(set(r['starts']) - set(skills.get(str(n), {}).get('starts', {})) for n in numbers)):
                out.append(f'{w}: starts are those of each skill')
            if kind != 'versions':
                continue
            if {'skill', 'what', 'why'} - set(r) or set(r) - {'skill', 'what', 'why', 'source', 'tooltip', 'percents', 'by', 'crit', 'no_crit', 'takes', 'starts', *ASKS}:
                out.append(f'{w}: needs skill, what and why, and no unknown field')
            starts = [set(skills.get(str(n), {}).get('starts', {})) for n in numbers]
            if 'starts' in r and (not r['starts'] or set(r['starts']) - starts[0]):
                out.append(f'{w}: starts are those of the skill')
            before = any(o.get('skill') == r.get('skill') and set(o) & {*ASKS} for o in rows[:rows.index(r)])
            if 'percents' in r and 'by' in r or not (set(r) & {*ASKS} or before):
                out.append(f'{w}: has percents or by, not both, and asks for something, unless a version before it does')
            if 'tooltip' not in r and 'source' not in r:
                out.append(f'{w}: needs tooltip or source')
            if 'source' in r and not MECHANIC_SOURCE.match(r['source']):
                out.append(f'{w}: {MECHANIC_SOURCE_IS}')
            lines = [d['percent'] for d in tooltips.get(str(r.get('tooltip')), {}).get('damage', [])]
            if 'tooltip' in r and set(r.get('percents', [])) - {0, *lines}:  # 0: that attack does not come
                out.append(f"{w}: the tooltip of {r['tooltip']} does not have every one of {r['percents']}")
            # A skill that needs a state for it (Serene Mind) has no way in of its own on cooldown, nor has one that always may (Bolt).
            if r.get('on_cooldown') == 'only' and not r.get('with') and not all(skills[str(n)].get('usable_on_cooldown') for n in numbers):
                out.append(f'{w}: the game does not let it be used on cooldown')
            lost = any(e.startswith('Critical Hit Rate') and 'Nullified during cooldown' in e for n in numbers for e in tooltips.get(str(n), {}).get('effects', []))
            if kind == 'versions' and r.get('on_cooldown') == 'only' and lost and 'crit' not in r and not r.get('no_crit'):
                out.append(f'{w}: its tooltip takes a critical bonus away on cooldown: say in crit what is left')
    shown = kinds.get('shown')
    rows = forms or any(not s.get('class_buff') for s in states.values())
    if bool(shown) != bool(rows) or shown and (set(shown) - {'about', 'forms'} or not shown.get('about') or 'forms' in shown and not forms):
        out.append(f'{at}: shown: needs about, in a class and spec with states or forms, and only there; forms names their row')
    for r in kinds.get('learned', []):
        w = f"{at}: learned {r.get('skill')}"
        if {'skill', 'line', 'why'} - set(r) or set(r) - {'skill', 'line', 'why', 'source', 'form', 'gives', 'stronger', 'versions'}:
            out.append(f'{w}: needs skill, line and why, and no unknown field'); continue
        if str(r['skill']) not in tooltips or r.get('form', next(iter(forms), None)) not in {*forms, None}:
            out.append(f'{w}: no such skill of the spec, or no such form')
        if 'gives' in r and (set(r['gives']) != {'skills', 'seconds', 'gives'} or not usable(r['gives']['skills']) or not r['gives']['seconds'] > 0):
            out.append(f'{w}: gives needs skills that can be used, seconds above 0 and gives')
        for kind, value in (('stronger', 'by'), ('versions', 'percents')):
            for one in r.get(kind, []):
                if set(one) != {'skill', 'what', 'why', value} or not usable([one['skill']]):
                    out.append(f"{w}: {kind} {one.get('skill')}: needs skill, what, why and {value}")
    for g in kinds.get('groups', []):
        if set(g) != {'states', 'most', 'why'} or type(g['most']) is not int or not 0 < g['most'] < len(g['states']) or set(g['states']) - set(states):
            out.append(f"{at}: group {g.get('states')}: needs states of the class, why, and most, below their number")
    for r in kinds.get('left_out', []):
        if set(r) != {'skills', 'what', 'why'} or not usable(r['skills']):
            out.append(f"{at}: left_out {r.get('what')}: needs what, why, and skills that can be used")
    out += [f'{at}: nothing uses the state {i}' for i in sorted(set(states) - used - set(forms))]
    return out


def class_mechanics_problems():
    """Problems in damage/class-mechanics.json (fields: specs/research-data-files.md)."""
    at = 'damage/class-mechanics.json'
    f = _load(os.path.join(RESEARCH, 'damage', 'class-mechanics.json'))
    out = [f'{at}: no {k!r}' for k in ('checked', 'region', 'patch', 'specs') if not f.get(k)]
    for spec, kinds in f['specs'].items():
        if not os.path.isfile(os.path.join(RESEARCH, spec, 'game-skills.json')):
            out.append(f'{at}: {spec}: no such class and spec'); continue
        skills = _load(os.path.join(RESEARCH, spec, 'game-skills.json'))['skills']
        tooltips = _load(os.path.join(RESEARCH, spec, TOOLTIPS))['skills']
        out += [f'{at}: {spec}: unknown kind {k}' for k in set(kinds) - {'added', 'crits', 'stronger', 'states', 'gives', 'versions', 'forms', 'in_form', 'to_form', 'shortens', 'restarts', 'groups', 'costs', 'left_out', 'learned', 'shown'}]
        out += class_states_problems(f'{at}: {spec}', kinds, skills, tooltips)
        rows = kinds.get('crits', [])
        for r in rows:
            w = f"{at}: {spec} {r.get('skill')}: crits"
            if {'skill', 'what', 'why', 'percents', 'crit', 'tooltip'} ^ set(r):
                out.append(f'{w}: needs skill, what, why, percents, crit and tooltip, and no other field'); continue
            skill = skills.get(str(r['skill']), {})
            if [o.get('skill') for o in rows].count(r['skill']) > 1 or not _num(r['crit']) or not 0 <= r['crit'] <= 1:
                out.append(f'{w}: once for a skill, with crit a number from 0 to 1')
            # The share of these lines holds for a whole use only: not for a skill that can be left after some hits.
            if not skill.get('starts') or 'summons' not in skill and 'hits_under' not in skill:
                out.append(f'{w}: only for a skill that can be used and has all or none of its hits')
            for lines, whose in ((skill.get('damage', []), 'the skill'), ([[d['percent']] for d in tooltips.get(str(r['tooltip']), {}).get('damage', [])], 'the tooltip')):
                if not r['percents'] or set(r['percents']) - {line[0] for line in lines}:
                    out.append(f"{w}: {whose} does not have every one of {r['percents']}")
        for kind, values in (('added', {'percent', 'hits'}), ('stronger', {'by'})):
            rows = kinds.get(kind, [])
            keys = [(r.get('skill'), (r.get('what'), json.dumps([r.get('with'), r.get('without'), r.get('on_cooldown')])) if kind == 'added' else '') for r in rows]
            out += [f'{at}: {spec} {k[0]}: {kind} there twice' for k in sorted({k for k in keys if keys.count(k) > 1})]
            for r in rows:
                w = f"{at}: {spec} {r.get('skill')}, {r.get('what')}"
                needs = {'skill', 'what', 'why', *values}
                if needs - set(r) or set(r) - needs - {'source'} - ({'starts', 'tooltip', 'crit', 'takes', 'left_early', 'not_into', *ASKS} if kind == 'added' else {'starts'}):
                    out.append(f'{w}: needs {sorted(needs)}'); continue
                if not all(_num(r[v]) and r[v] > 0 for v in values) or type(r.get('hits', 1)) is not int:
                    out.append(f'{w}: {sorted(values)} must be numbers above 0, and hits a whole one')
                starts = skills.get(str(r['skill']), {}).get('starts', {})
                if not starts or 'starts' in r and not (r['starts'] and set(r['starts']) <= set(starts)):
                    out.append(f'{w}: no skill of the spec that can be used, or not its starts')
                if 'not_into' in r and not (r['not_into'] and all(str(s) in skills for s in r['not_into']) and not set(r) & set(ASKS)):
                    out.append(f'{w}: not_into names skills of the spec, on hits that ask for nothing')
                if 'source' in r and not MECHANIC_SOURCE.match(r['source']):
                    out.append(f'{w}: {MECHANIC_SOURCE_IS}')
                if 'tooltip' not in r and 'source' not in r:
                    out.append(f'{w}: needs tooltip or source')
                if 'tooltip' in r and r['percent'] not in [d['percent'] for d in tooltips.get(str(r['tooltip']), {}).get('damage', [])]:
                    out.append(f"{w}: the tooltip of {r['tooltip']} has no {r['percent']}%")
    return out


def damage_problems():
    """Problems in the files of docs/research/damage/."""
    out = parameters_problems() + monster_hp_problems() + addon_skills_problems() + class_mechanics_problems()
    names = ('buffs.json', 'zones.json', 'class-passives.json')
    buffs, zones, passives = files = [_load(os.path.join(RESEARCH, 'damage', f)) for f in names]
    for name, f in zip(names, files):
        out += [f'damage/{name}: no {k!r}' for k in ('checked', 'region', 'patch') if k not in f]
    folders = {d for d in os.listdir(RESEARCH) if os.path.isfile(os.path.join(RESEARCH, d, TOOLTIPS))}
    rows = {'rage': buffs['rage'], **buffs['class_buffs']}
    for key, b in rows.items():
        where = f'damage/buffs.json: {key}'
        if key != 'rage' and key not in folders:
            out.append(f'{where}: no such class and spec')
        out += [f'{where}: no {k!r}' for k in ('skill', 'name', 'seconds', 'source') if not b.get(k)]
        out += gives_problems(where, b.get('gives'))
    out += [f'damage/buffs.json: except names {x}, no such class and spec' for x in buffs['rage'].get('except', []) if x not in folders]
    if set(passives['specs']) != folders:
        out.append(f"damage/class-passives.json: specs differ from the folders: {sorted(set(passives['specs']) ^ folders)}")
    for spec, found in passives['specs'].items():
        for p in found:
            where = f"damage/class-passives.json: {spec} {p.get('skill')}"
            out += [f'{where}: no {k!r}' for k in ('skill', 'name', 'ranks') if not p.get(k)]
            if not isinstance(p.get('always'), bool) or p['always'] == bool(p.get('seconds')):
                out.append(f'{where}: needs always, and seconds only when it is false')
            if p.get('counted', True) and not p.get('always') and not p.get('by') or not p.get('counted', True) and not p.get('note'):
                out.append(f'{where}: needs by, or counted false with a note')
            for level in p.get('levels', []):
                out += gives_problems(where, level.get('gives'))
            if p.get('levels') and any(p['levels'][-1][k] != p[k] for k in ('gives', 'seconds')):
                out.append(f'{where}: gives and seconds must be those of the highest level')
            game = _load(os.path.join(RESEARCH, spec, 'game-skills.json'))['skills'] if p.get('by') else {}
            out += [f'{where}: by names {n}, not a skill of the spec' for n in p.get('by', {}) if n not in game]
            out += gives_problems(where, p.get('gives'))
    ids = [z['id'] for z in zones['zones']]
    if len(set(ids)) != len(ids) or zones.get('default') not in ids:
        out.append('damage/zones.json: ids must differ, and default must be one of them')
    for z in zones['zones']:
        where = f"damage/zones.json: {z['id']}"
        if not all(_num(z.get(k)) for k in ('reduction', 'cap', 'over_cap', 'recommended_ap')):
            out.append(f'{where}: reduction, cap, over_cap and recommended_ap must be numbers')
        elif not (z['reduction'] < z['recommended_ap'] <= z['cap'] and 0 <= z['over_cap'] < 1):
            out.append(f'{where}: needs reduction < recommended_ap <= cap, and over_cap from 0 to 1')
    return out


def skill_problems(cls):
    """Problems in one skills.json (fields: specs/research-data-files.md)."""
    out = []
    f = skill_data(cls)
    where = f'{cls}/skills.json'
    known = skills(cls)
    for k in ('checked', 'region', 'patch', 'skills'):
        if k not in f:
            out.append(f'{where}: no {k!r}')
    data = f.get('skills', {})

    def entry(code, what):
        if code not in data:
            out.append(f'{where}: {what} names {code}, which has no entry in skills')

    for code, s in data.items():
        w = f'{where}: {code}'
        if code not in known:
            out.append(f'{w}: not a skill code of footage-combos.json')
        hits = s.get('hits')
        if not isinstance(hits, list) or not hits or not all(
                isinstance(h, list) and len(h) == 2 and _num(h[0]) and _num(h[1]) for h in hits):
            out.append(f'{w}: hits must be a list of [percent, count]')
        if not _num(s.get('crit_bonus')) or not 0 <= s['crit_bonus'] <= 1:
            out.append(f'{w}: crit_bonus must be a number from 0 to 1')
        if 'cooldown' in s:
            if not _num(s['cooldown'], True):
                out.append(f'{w}: cooldown must be a number or null')
        elif 'of' not in known.get(code, {}):
            out.append(f'{w}: no cooldown (only a part of a skill, "of", may leave it out)')
        if not isinstance(s.get('input'), str):
            out.append(f'{w}: input must be text')
        if not _num(s.get('frames'), True):
            out.append(f'{w}: frames must be a number or null')
        if s.get('type') not in ('melee', 'ranged', 'magic'):
            out.append(f'{w}: type must be melee, ranged or magic')
        for k in ('whole', 'end', 'fixed'):
            if k in s and not _num(s[k]):
                out.append(f'{w}: {k} must be a number')
        for x in s.get('after', []):
            entry(x, f'{code} after')
        if 'after_wait' in s and (s['after_wait'] is not True or 'after' not in s):
            out.append(f'{w}: after_wait must be true, and only with after')
    for t in f.get('times', []):
        for k in ('skill', 'next'):
            entry(t.get(k), 'times')
        if not _num(t.get('frames')):
            out.append(f"{where}: times {t.get('skill')} {t.get('next')}: frames must be a number")
    pairs = f.get('pairs', {})
    for kind in ('strong', 'weak'):
        for p in pairs.get(kind, []):
            for x in p.split():
                entry(x, f'pairs {kind} {p!r}')
    for x in pairs.get('any_after', []):
        entry(x, 'pairs any_after')
    for e in f.get('effects', []):
        for x in e.get('by', []):
            entry(x, f"effect {e.get('code')}")
        if not _num(e.get('seconds')):
            out.append(f"{where}: effect {e.get('code')}: seconds must be a number")
        out += gives_problems(f"{where}: effect {e.get('code')}", e.get('gives'))
    return out


GAME_SKILLS = 'game-skills.json'


def _route_problems(w, route, skill, skills):
    """Problems in the pieces and cuts of one start (or of `continues`, or of `form`)."""
    out = []
    pieces, cuts = route.get('pieces'), route.get('cuts')
    if not isinstance(pieces, list) or not pieces or not isinstance(cuts, dict):
        return [f'{w}: needs pieces and cuts']
    for i, p in enumerate(pieces):
        wp = f'{w}, piece {i}'
        if not all(_num(p.get(k)) for k in ('start', 'end', 'speed')) or not isinstance(p.get('scales'), bool):
            out.append(f'{wp}: start, end and speed must be numbers, scales true or false')
        for c in p.get('changes', []):
            if not (set(c) in ({'frame', 'speed', 'seconds'}, {'frame', 'slow_seconds', 'slow_rate'}) and all(_num(v) for v in c.values())):
                out.append(f'{wp}: a change is frame, speed and seconds, or frame, slow_seconds and slow_rate, all numbers')
        for h in p.get('hits', []):
            if not _num(h.get('frame')) or type(h.get('line')) is not int or set(h) - {'frame', 'line', 'percent', 'version', 'buffs', 'pvp', 'extra', 'aimed'}:
                out.append(f'{wp}: a hit needs a frame and a line, and has no other field than percent, version, buffs, pvp, extra, aimed')
            elif any(type(n) is not int or n < 0 for k in ('buffs', 'pvp') for n in h.get(k, [])):
                out.append(f'{wp}: buffs and pvp of a hit are places in a list of buffs')
        for h in p.get('passive_hits', []):
            if not _num(h.get('frame')) or type(h.get('skill')) is not int or not isinstance(h.get('percent'), list):
                out.append(f'{wp}: a passive hit needs frame, skill and percent')
        for c in p.get('cooldowns_cut', []):
            if not (_num(c.get('frame')) and type(c.get('skill')) is int and _num(c.get('seconds'))):
                out.append(f'{wp}: cooldowns_cut needs frame, skill and seconds')
    for other, cut in cuts.items():
        wc = f'{w}, cut into {other}'
        if 'behind' in cut:
            if not _behind(cut['behind'], other, skills):
                out.append(f'{wc}: behind must be a list of other skills')
            cut = {k: v for k, v in cut.items() if k != 'behind'}
        if other not in skills:
            out.append(f'{wc}: no such skill in skills')
            continue
        if not cut or (set(cut) != {'both'} and set(cut) - {'early', 'between', 'after_hits'}):
            out.append(f'{wc}: needs both, or early, between and after_hits')
            continue
        between = cut.get('between', [])
        landed = [c[3] for c in [cut.get('early'), *between, cut.get('after_hits')] if c]
        if 'between' in cut and (not between or 'early' not in cut or landed != sorted(set(landed))):
            out.append(f'{wc}: between must hold cuts with more hits than early, each more than the one before, and fewer than after_hits')
        for key, c in [*((k, c) for k, c in cut.items() if k != 'between'), *(('between', c) for c in between)]:
            if not (isinstance(c, list) and len(c) in (4, 5) and type(c[0]) is int and 0 <= c[0] <= len(pieces) and _num(c[1])
                    and isinstance(c[2], str) and type(c[3]) is int and (len(c) == 4 or (c[4] and _texts(c[4])))):
                out.append(f'{wc}: {key} must be [piece, frame, start, hits] with a piece of this start, and may end with a list of texts')
            elif c[2] not in skills[other].get('starts', {}):
                out.append(f'{wc}: {key} names start {c[2]!r}, which {other} does not have')
    return out


def _behind(value, no, skills):
    return isinstance(value, list) and value and all(type(v) is int and str(v) in skills and str(v) != no for v in value)


def _weapon_problems(w, no, skill, skills, routes):
    """Problems in `weapon`, `from` and `ends`: all skills with a start of a spec have the first two, or none has any."""
    two = any('from' in s for s in skills.values())
    if not two or not skill['starts']:
        return [f'{w}: weapon, from and ends only with a start, in a spec with two weapons'] if {'weapon', 'from'} & set(skill) or any('ends' in r for r in routes) else []
    out = []
    if skill.get('weapon') not in ('main', 'awakening') or not isinstance(skill.get('from'), dict) or set(skill['from']) - {'main', 'awakening'}:
        return [f'{w}: needs weapon (main or awakening) and from, with an entry for main, awakening or both']
    if {'begins', 'behind'} & set(skill):
        out.append(f'{w}: from takes the place of begins and behind')
    for weapon, x in skill['from'].items():
        if set(x) - {'start', 'moving', 'slot', 'behind'} or x.get('start') not in skill['starts'] or x.get('moving', True) is not True or x.get('slot', True) is not True or {'moving', 'slot'} <= set(x):
            out.append(f'{w}: from {weapon} needs a start of the skill, and may have moving or slot (true) and behind')
        if 'behind' in x and ({'moving', 'slot'} & set(x) or not _behind(x['behind'], no, skills)):
            out.append(f'{w}: from {weapon}: behind must be a list of other skills, of a skill that begins from standing')
    if any(r.get('ends') not in ('main', 'awakening', 'back') for r in routes):
        out.append(f'{w}: each route needs ends: main, awakening or back')
    return out


def _texts(value):
    return isinstance(value, list) and all(isinstance(v, str) for v in value)


def game_skill_problems():
    """Problems in overrides.json, in sheet-figures.json and in every game-skills.json (fields: specs/research-data-files.md)."""
    sys.dont_write_bytecode = True  # a check leaves no file behind
    import game_skills_build as build
    out = build.override_problems() + build.sheet_problems() + build.step_problems()
    if out:
        return out  # the files below are written from it
    out = build.stale()
    with open(os.path.join(ROOT, 'src', 'data', 'client.ts'), encoding='utf-8') as f:
        app_client = int(re.search(r'CLIENT = (\d+)', f.read())[1])
    for folder in sorted(d for d in os.listdir(RESEARCH) if os.path.isfile(os.path.join(RESEARCH, d, GAME_SKILLS))):
        where = f'{folder}/{GAME_SKILLS}'
        f = _load(os.path.join(RESEARCH, folder, GAME_SKILLS))
        missing = [k for k in ('client', 'checked', 'region', 'patch', 'class', 'spec', 'ignored', 'choices', 'skills') if k not in f]
        if missing:
            out.append(f'{where}: no {missing}'); continue
        if (f['class'] + '-' + f['spec']).lower().replace(' ', '-') != folder:
            out.append(f"{where}: class {f['class']!r} and spec {f['spec']!r} are not the folder's")
        if type(f['client']) is not int:
            out.append(f'{where}: client must be a whole number')
        elif f['client'] != app_client:
            out.append(f"{where}: client {f['client']}, but src/data/client.ts has {app_client}")
        skills = f['skills']
        for no, g in f['ignored'].items():
            if no in skills:
                out.append(f'{where}: {no} is ignored and in skills')
            if not all(isinstance(g.get(k), str) and g[k] for k in ('name', 'why', 'source')) or set(g) - {'name', 'use', 'why', 'source', 'attacks', 'keys', 'tooltip'} or not _texts(g.get('keys')) or not _texts(g.get('tooltip')):
                out.append(f'{where}: ignored {no} needs name, why, source, keys and tooltip, and may have use and attacks')
            elif 'use' in g and str(g['use']) not in skills:
                out.append(f"{where}: ignored {no}: use names {g['use']}, which is not in skills")
        chosen = []
        for i, c in enumerate(f['choices']):
            rows = c.get('skills')
            if set(c) != {'kind', 'skills'} or c['kind'] not in ('rabam', 'prime', 'core', 'other') or not isinstance(rows, list) or len(rows) < 2 or not all(
                    set(r) == {'no', 'name'} and type(r['no']) is int and isinstance(r['name'], str) and r['name'] for r in rows):
                out.append(f'{where}: choice {i + 1} needs a kind (rabam, prime, core, other) and two or more skills, each with no and name'); continue
            chosen += [str(r['no']) for r in rows]
            # A passive is in no combo, so it is not in skills. The name must still be that of the skill.
            out += [f"{where}: choice {i + 1}: {r['no']} is {skills[str(r['no'])]['name']!r} in skills" for r in rows
                    if str(r['no']) in skills and skills[str(r['no'])]['name'] != r['name']]
        out += [f'{where}: {no} is in more than one choice' for no in sorted({n for n in chosen if chosen.count(n) > 1})]
        out += [f'{where}: {no} is ignored and in choices' for no in chosen if no in f['ignored']]
        for no, s in skills.items():
            w = f'{where}: {no}'
            if not no.isdigit() or not isinstance(s.get('name'), str):  # Dosa's 8830 has no name in the game: ''
                out.append(f'{w}: needs a skill number and a name')
            if not all(_num(s.get(k, 0), True) for k in ('cooldown', 'mp', 'stamina', 'hp', 'crit', 'tooltip_hits')) or 'cooldown' not in s:
                out.append(f'{w}: cooldown, mp, stamina, hp, crit and tooltip_hits must be numbers or null')
            if not isinstance(s.get('quick_slot_only'), bool):
                out.append(f'{w}: quick_slot_only must be true or false')
            if not _texts(s.get('keys')) or not _texts(s.get('tooltip')):
                out.append(f'{w}: keys and tooltip must be lists of texts')
            damage = s.get('damage')
            if damage is not None and not (isinstance(damage, list) and all(isinstance(h, list) and len(h) == 2 and _num(h[0]) and _num(h[1]) for h in damage)):
                out.append(f'{w}: damage must be a list of [percent, count]')
            if not isinstance(s.get('buffs'), list) or not isinstance(s.get('starts'), dict):
                out.append(f'{w}: needs buffs and starts'); continue
            for i, b in enumerate(s['buffs']):
                wb = f'{w}: buff {i}'
                if set(b) - {'gives', 'on_hit', 'unsure'} != {'type', 'params', 'seconds', 'group', 'level'} or not isinstance(b['params'], list) or not all(
                        _num(v) for v in [b['type'], b['seconds'], b['group'], b['level'], *b['params']]):
                    out.append(f'{wb}: needs type, params, seconds, group and level, all numbers, and may have gives, on_hit and unsure')
                elif any(b.get(k, True) is not True for k in ('on_hit', 'unsure')) or ('on_hit' in b) + ('unsure' in b) > ('gives' in b):
                    out.append(f'{wb}: on_hit or unsure, never both, is true and only on a buff with gives')
                elif 'gives' in b:
                    out += gives_problems(wb, b['gives'])
                    if b['seconds'] <= 0:
                        out.append(f'{wb}: gives only on a buff with a length')
            routes = [(f'{w}, start {k}', r) for k, r in s['starts'].items()]
            routes += [(f'{w}, start {k}, also', r['also']) for k, r in s['starts'].items() if 'also' in r]
            routes += [(f'{w}, {k}', s[k]) for k in ('continues', 'form') if k in s and (k != 'form' or 'pieces' in s[k])]
            for wr, route in routes:
                out += _route_problems(wr, route, s, skills)
            if s.get('begins', 'moving') not in ('moving', 'after') or s.get('usable_on_cooldown', True) is not True:
                out.append(f'{w}: begins must be moving or after, and usable_on_cooldown true')
            out += _weapon_problems(w, no, s, skills, [route for _, route in routes])
            for k in ('behind', 'needs'):
                if k in s and not _behind(s[k], no, skills):
                    out.append(f'{w}: {k} must be a list of other skills')
            if 'not_in' in s and not _texts(s['not_in']):
                out.append(f'{w}: not_in must be a list of texts')
            if 'form' in s and not (type(s['form'].get('no')) is int and isinstance(s['form'].get('name'), str) and isinstance(s['form'].get('damage'), list)):
                out.append(f'{w}: form needs no, name and damage')
            for f in s.get('sheet', []):
                if set(f) != {'game', 'damage', 'what', 'why', 'source'} or not all(isinstance(f[k], str) and f[k] for k in ('what', 'why', 'source')) or not all(
                        isinstance(f[k], list) and all(isinstance(h, list) and len(h) == 2 and _num(h[0]) and _num(h[1]) for h in f[k]) for k in ('game', 'damage')):
                    out.append(f'{w}: a sheet entry is game and damage (lists of [percent, count]), what, why and source')
            for c in s.get('changed', []):
                if set(c) != {'field', 'game', 'kind', 'why', 'source'} or c['field'] not in s or c['kind'] not in ('set', 'fill') or (
                        c['kind'] == 'fill' and c['game'] is not None) or not all(isinstance(c[k], str) and c[k] for k in ('why', 'source')):
                    out.append(f'{w}: a changed entry is field (one of the skill), game (null for a fill), kind (set or fill), why and source')
    return out


if __name__ == '__main__':
    found = problems()
    for p in found:
        print(p)
    print(f'{len(found)} problems' if found else 'No problems found.')
    sys.exit(1 if found else 0)
