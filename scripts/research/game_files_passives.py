"""Find the passives that change a skill's percent, for every class and spec
(research only): critical hit rate and damage, back, down, air and all special
attack damage, attack speed and casting speed. AP and monster DP only of a
passive that lasts a time: the AP a player types has that of an always-on one
(decision 0087).

Used for docs/research/damage/class-passives.md. Which skills are passives, and
their ranks, comes from docs/research/<class-spec>/skill-tooltips.json, but for
those every class has (EVERY_CLASS); what
each rank gives comes from the game's tables, since the tooltip of the last
rank shows only what that rank adds. Ranks add up (owner, 2026-12-24). The
skills that set off a passive are named in its tooltip (BY, below) or call it
in game-skills.json.

    python game_files_passives.py <cache folder>            # print the rows
    python game_files_passives.py <cache folder> --write    # write docs/research/damage/class-passives.json
    python game_files_passives.py <cache folder> --check    # exit 1 when that file differs

The cache folder is that of game_files_tables.py; only tables.pickle is read
("skills" and "buffs"). Standard library only.
"""
import json
import pickle
import re
import sys
from pathlib import Path

RESEARCH = Path(__file__).resolve().parents[2] / 'docs/research'
OUT = RESEARCH / 'damage/class-passives.json'
HEAD = {'checked': '2026-12-29', 'region': 'NA/EU', 'patch': 'client 3561'}
# Kinds of buff type 93 (docs/research/game-files/effects.md, "What a buff type gives").
# Kinds of buff type 39 (AP) and the kind of 43 that lowers all damage reduction.
AP = {0: 'melee_ap', 1: 'ranged_ap', 2: 'magic_ap', 3: 'all_ap'}
SPECIAL = {0: 'special_damage', 1: 'back_damage', 2: 'down_damage', 3: 'air_damage', 4: 'crit_damage'}

ONE_HANDED = """Fierce Disdain, Merciless Kick, Frenzy, Strike Down, Flow: Low Blow, Rockslide, Axe Throw, Boulder Crush,
    Savage Hack, Avalanche Strike, Fervor, Juggernaut: Smite, Sturdy Step, Claw Reveal, Chokeslam, Black Blood Circle,
    Flow: Black Blood Eruption, Black Blood's Descent, Mountain's Echo, Sturdy Smite"""
TWO_HANDED = """Beast Demolisher, Mountain Slam, Omua's Objurgation, Torso Ripper, Mutilation, Black Blood Slaughter,
    Merciless Smash, Pulverization, Gate Crasher"""
JORDUN = """Jordun Training, Glorious Advance, Searing Fang, Flow: Suppress, Scornful Slash, God Incinerator, Cleansing Flame,
    Dragon's Maw, Flow: Howling Light, Flow: To Ashes, Infernal Steps, Fireborne Rupture, Scalding Thorn, Infernal Nemesis,
    Frigid Wind"""
MARTIAL_SPIRIT = """Fist of True Strength, Triple Flying Kick, Thunder Pound, Flow: Rib Crusher, Flow: Sky Rammer, Nature's Wrath,
    Thrashing Wolf, Cestus Training Lateral Attack, Tidal Burst, Rapid Stream, Dragon Strike, Spiral Torpedo"""
# The skills that set off a passive, from its tooltip: {steps up its levels: names}. Frost Strike is in both lists of
# Dragon's Calling: 1 step. Prime: Frigid Wind and Prime: Infernal Nemesis are one-handed in Succession.
BY = {
    2546: {1: 'Flow: Prey Hunt, Roaring Tiger, Savage Fang, Flow: Savage Fang, Sweeping Kick'},
    2622: {1: MARTIAL_SPIRIT},
    5053: {1: f'Frost Strike, {ONE_HANDED}', 2: f'{TWO_HANDED}, {JORDUN}'},
    5227: {1: f'Frost Strike, {ONE_HANDED}, Frigid Wind, Infernal Nemesis', 2: TWO_HANDED},
    5457: {1: MARTIAL_SPIRIT},
    5486: {1: """Purge, Ridge Reaver, Aal's Dominion, Dominion Slash, Collapse, Dune Slash, Flow: Dune Strike, Silent Breach,
        Piercing Fang"""},
    6274: {2: """Gravity Rift, Void Gateways, Flow: Finishing Touch, Spatial Collapse, Ator's Energy, Atomagia,
        Dimensional Compression, Spear Bolt, Rift Storm"""},
    329: {1: 'Fierce Strike'},
    361: {1: 'Flash Stance Shift'},
    423: {1: 'Gale'},
    4170: {1: 'Decapitation, Dragon Bite'},
    8769: {1: 'Wood: Bend, Wood: Stake, Fire: Blaze, Fire: Spread, Earth: Till, Earth: Reap, Metal: Temper, Metal: Pour, Water: Weave, Water: Current'},
    8745: {1: """Cloudspire, Fog Cleave, Cloudveil, Chain: Shade Slash, Chain: Ricochet, Chain: Final Slash, Flow: Fog Scatter,
        Blade Waltz, Cloud Shield, Cloud General, Fogbloom"""},
    9849: {1: """Line Breaker, Rising Slash, Oblique Rising Slash, Fling Kick, Twin Rising Slash, Mark of Judgment,
        Flow: Impelling Slash, Flow: Shouldersmite, Combo: Crushing Descent, Combo: Bone Breaker, Impelling Thrust,
        Impelling Slash"""},
    9985: {1: "Reaper's Mercy, Flow: Bullet of Truth"},
}
# The same where a spec has other skills. Bloody Fang: the skills that use Martial Spirits up for more damage, by their tooltips
# (`versions` of class-mechanics.json). In the game's files the pieces that use them up give the buff; Flow: Prey Hunt's only in Succession.
# Not Rock Smash: its tooltip says that it takes a shard, but in the game it takes none (tested by the owner, 2026-12-29).
BY_SPEC = {('striker-awakening', 2546): {1: 'Skull Crusher, Rampaging Predator, Fallout, Roaring Tiger, Flow: Savage Fang, Sweeping Kick'}}
# Only a use that uses up some of a state of the class (class-mechanics.json) sets it off.
SPENDS = {2546: 'shards'}
# Passives whose skills call them in game-skills.json too (`passive_hits` with `calls`): 1 step where BY names none.
CALLED = {6274, 8745}
# Burning Moxie: every attack of the awakening weapon but these.
MOXIE = 1763
NOT_MOXIE = 'Greatsword Training, Greatsword Defense, Head Chase'
# Each use climbs one or more of its levels; without this, the highest buff of a timed passive is what it gives.
STACKS = {5053, 5227, 6274, 8745, 9849}
# Up at the start of a fight. Red Blade: the tooltip of Prime: Blooming Stride (4176) says "All AP +24 during Red Blade", and the files
# have that buff here, given by the hits of Prime: Decapitation and Prime: Dragon Bite.
UP_AT_START = {4170}
# When a passive that is not always on works, in words.
WHEN = {
    329: 'on hits of Fierce Strike',
    361: 'on hits of Flash Stance Shift',
    423: 'using Gale',
    4170: 'during Red Blade, which a fight starts with and the listed skills start again',
    1763: 'awakening skill attacks with 5 or more enemies near; +10% with fewer',
    2546: 'using Flow: Prey Hunt in Succession, or a skill that uses up Martial Spirits for more damage',
    2622: 'using the listed skills',
    5053: 'on hits: 1 stack of +5% from one-handed skills, 2 from two-handed ones and the jordun, up to 10',
    5227: 'on hits: 1 stack of +5% from one-handed skills, 2 from two-handed ones, up to 10',
    5457: 'using the listed skills',
    5486: 'on hits of the listed skills',
    6274: 'using Succession skills: 1 or 2 stacks of +1%, up to 10',
    8769: 'using an elemental skill',
    8745: 'on the last attack of the listed skills: each weave of fog is one level higher',
    9849: 'using the listed skills, stacking',
    9985: "using Prime: Reaper's Mercy or Flow: Bullet of Truth",
}
# In the tooltip but not among the buffs of the skill: read by hand.
CRIT_10 = {'gives': {'crit_rate': 0.1}, 'seconds': 5}
BY_HAND = {2622: CRIT_10, 5457: CRIT_10, 8769: {'gives': {'special_damage': 0.02}, 'seconds': 10}}
# Never counted for a combo, and why.
NOT_COUNTED = {
    4135: 'Shield Chase (1483) has it as a buff of its own (overrides.json)',
    5989: 'game files only: its tooltip does not say it, and nothing says when it works',
    8769: 'a Fire skill near an Elemental Circle; the tooltip says "on nearby allies", so whether Dosa gets it is not known',
    4936: 'one of four such passives, for one element each: which one the player has is not known',
    4938: 'one of four such passives, for one element each: which one the player has is not known',
}
# Passives left out. By spec: one replaced in Succession.
REPLACED = {('guardian-succession', 5053), ('mystic-succession', 2622)}
SAME_AS = {4982, 4984}  # Wizard's older numbers of 4936 and 4938
CORES = {6025, 6036}  # a buff of Black Spirit's Rage in the files, not in the tooltip
# Set off by another skill, though their tooltip does not call them a passive.
SET_OFF = {423}
# Passives of every class, which no skill-tooltips.json has: number and name. Put after the others of each spec.
EVERY_CLASS = {4856: 'Unyielding Might'}
# Ranks that skill-tooltips.json joins by name, but that are another, active skill.
NOT_A_RANK = {5153}


def plain(name):
    """A skill's name without its rank and without Prime, Absolute, Ultimate or Succession in front."""
    name = re.sub(r' [IVX]+$', '', ' '.join(name.split()))
    return re.sub(r'^((Prime|Absolute|Ultimate|Succession): )+', '', name).lower()


def value(buff):
    """(field, share or points) of a buff that gives the player one of the values looked for."""
    kind, first, second = buff['effect_type'], buff['param_1'], buff['param_2']
    if buff['duration_ms'] and kind == 39 and first in AP and second > 0:
        return AP[first], second
    if buff['duration_ms'] and kind == 43 and first == 3 and second < 0:
        return 'monster_dp', second
    field, amount = {10: ('attack_speed', first), 11: ('casting_speed', first), 30: ('crit_rate', first),
                     93: (SPECIAL.get(first), second)}.get(kind, (None, 0))
    return (field, amount / 1_000_000) if field and amount > 0 else None


def gives(ranks, tables):
    """(always on, levels): what the ranks give together with no length, and each timed buff, lowest level first."""
    always, levels = {}, []
    for rank in ranks:
        for number in tables['skills'][rank, 1]['buffs']:
            buff = tables['buffs'].get(number)
            found = buff and value(buff)
            if not found:
                continue
            if buff['duration_ms']:
                levels.append((buff['level'], found[0], round(found[1], 4), buff['duration_ms'] // 1000))
            else:
                always[found[0]] = round(always.get(found[0], 0) + found[1], 4)
    # Two ranks of one passive can hold the same levels.
    rows = []
    for _, field, amount, seconds in sorted(set(levels)):
        # One level can give two values: AP and critical rate (8745).
        same = next((r for r in rows if r['seconds'] == seconds and field not in r['gives']), None)
        if same:
            same['gives'][field] = amount
        else:
            rows.append({'gives': {field: amount}, 'seconds': seconds})
    return always, sorted(rows, key=lambda r: r['seconds'])


def triggers(number, spec, game):
    """{skill number: steps} of the skills of the spec that set the passive off."""
    skills = {no: s for no, s in game['skills'].items()}
    out = {}
    if number == MOXIE:
        spec_of = {s['no']: s.get('spec') for s in json.loads((RESEARCH / 'skill-classes.json').read_text(encoding='utf-8'))['skills']}
        no_moxie = {plain(n) for n in NOT_MOXIE.split(',')}
        return {no: 1 for no, s in skills.items() if spec_of.get(int(no)) == 'Awakening' and plain(s['name']) not in no_moxie
                and any(p.get('hits') for r in s['starts'].values() for p in r['pieces'])}
    if number in CALLED:
        for no, skill in skills.items():
            if f'"skill": {number},' in json.dumps(skill):
                out[no] = 1
    for steps, names in BY_SPEC.get((spec, number), BY.get(number, {})).items():
        wanted = {plain(n) for n in names.split(',')}
        out.update({no: steps for no, s in skills.items() if plain(s['name']) in wanted})
    return dict(sorted(out.items(), key=lambda x: int(x[0])))


def rows(tables):
    specs = {}
    for path in sorted(RESEARCH.glob('*/skill-tooltips.json')):
        spec = path.parent.name
        found = specs[spec] = []
        game = json.loads((path.parent / 'game-skills.json').read_text(encoding='utf-8'))
        for number, skill in json.loads(path.read_text(encoding='utf-8'))['skills'].items():
            number = int(number)
            if ('Passive' not in skill.get('command', []) and number not in SET_OFF) or number in SAME_AS | CORES or (spec, number) in REPLACED:
                continue
            ranks = [r for r in [*skill.get('ranks', []), number] if r not in NOT_A_RANK]
            row = {'skill': number, 'name': skill['name'], 'ranks': len(ranks)}
            always, levels = gives(ranks, tables)
            no = {'counted': False, 'note': NOT_COUNTED[number]} if number in NOT_COUNTED else {}
            if always:
                found.append({**row, 'gives': always, 'always': True, **no})
            # Dosa's 8769 has both: the AP the files give and, by hand, what an Elemental Circle gives.
            hand = [BY_HAND[number]] if number in BY_HAND else []
            for levels, why in ((levels, {} if hand else no), (hand, no)):
                if not levels:
                    continue
                by = triggers(number, spec, game) if not why else {}
                if not by and not why:
                    why = {'counted': False, 'note': 'which skills set it off is not known'}
                found.append({**row, **levels[-1], 'always': False, **({'levels': levels} if number in STACKS else {}),
                              **({'when': WHEN[number]} if number in WHEN and by else {}), **({'by': by} if by else {}),
                              **({'spends': SPENDS[number]} if number in SPENDS and by else {}),
                              **({'start': True} if number in UP_AT_START and by else {}), **why})
        for number, name in EVERY_CLASS.items():
            always, _ = gives([number], tables)
            found.append({'skill': number, 'name': name, 'ranks': 1, 'gives': always, 'always': True})
    return specs


def text(specs):
    lines = [f' {json.dumps(k)}: {json.dumps(v)},' for k, v in HEAD.items()]
    body = []
    for spec, found in specs.items():
        inner = ',\n'.join('   ' + json.dumps(r, ensure_ascii=False) for r in found)
        body.append(f'  "{spec}": [' + (f'\n{inner}\n  ]' if found else ']'))
    return '{\n' + '\n'.join(lines) + '\n "specs": {\n' + ',\n'.join(body) + '\n }\n}\n'


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    specs = rows(pickle.loads((Path(sys.argv[1]) / 'tables.pickle').read_bytes()))
    if '--write' in sys.argv:
        OUT.write_text(text(specs), encoding='utf-8', newline='\n')
    elif '--check' in sys.argv:
        if OUT.read_text(encoding='utf-8') != text(specs):
            sys.exit('class-passives.json differs from the game tables')
        print('class-passives.json is up to date')
    else:
        for spec, found in specs.items():
            print(spec, *(f"{r['name']} ({r['skill']}): {r['gives']}{'' if r['always'] else ' timed'}{'' if r.get('counted', True) else ', not counted'}" for r in found), sep='\n    ')
