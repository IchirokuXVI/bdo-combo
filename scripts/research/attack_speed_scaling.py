"""Turn a skill time measured at one attack speed into its time at another (research only).

Used for docs/research/ninja-succession/practice-attack-speed-2026-12-16.md, section 4. Takes the medians
of the owner's recordings (S22 to S24, S36, S37), keeps the one with Shadow Slash's buff for each skill
(or the slowest where there is none), and predicts the others with three rules:

  files    measured x (time from the game's files at the new speed / at the measured speed)
  divide   measured x (1 + measured speed) / (1 + new speed)
  fixed    the same, but the part that ignores attack speed keeps its length

Speeds are full totals: level, Shining Blade 10, Shadow of Darkness 3, Vell's Heart 5, crystals 2, buffs.
Run:  python scripts/research/attack_speed_scaling.py
Reads docs/research/game-files/ninja.json. Standard library only.
"""
import json
from pathlib import Path

import game_files_lib as lib

SKILLS = json.loads((Path(__file__).parents[2] / 'docs/research/game-files/ninja.json').read_text(encoding='utf-8'))['specs']['succession']
# The json already holds plain numbers and no conditions.
lib.f32 = lambda value, at=0: value[at] if isinstance(value, dict) else value
lib.gated = lambda sets: False
PER_PIECE = 0.5  # frames, timing.md
BLADE_SPIN = '4707'


class Piece:
    """What time_to needs of a piece."""

    def __init__(self, piece, events):
        self.start, self.speed, self.speed_kind = piece['start'], piece['speed'], 0 if piece['scales'] else 3
        self.events = lambda: events


def pieces(skill, cut, lands):
    """The first start's pieces, each with the frame it is left at. `lands`: the slow-down lost to the hit's freeze is left out."""
    for piece, frame in zip(SKILLS[skill]['starts']['a']['pieces'], cut):
        events = []
        for c in piece.get('changes', []):
            if lands and skill == BLADE_SPIN and c['frame'] == 25:
                continue
            if 'speed' in c:
                events.append((0, c['frame'], 0x19, 0, {0: c['speed'], 1: c['seconds']}, 0))
            else:
                events.append((0, c['frame'], 0x2B, 0, {0: {0: c['slow_seconds'], 4: c['slow_rate']}}, 0))
        yield Piece(piece, events), frame


def files(skill, cut, percent, lands):
    return sum(lib.time_to(p, f, percent / 100) + PER_PIECE for p, f in pieces(skill, cut, lands))


def fixed(skill, cut, lands):
    return sum(lib.time_to(p, f) for p, f in pieces(skill, cut, lands) if p.speed_kind == 3)


SPIN_FOX, SPIN_MALICE = (20, 32), (20, 28)
NEW = (38, 53, 63)  # no crystals: no buff, Shadow Slash, and Fatal Blow's add-on
CASES = [  # name, skill, frame each piece is left at, {total attack speed: median}, attacks land
    ('Decapitation', '2811', (40, 140, 32), {35: 79.7, 40: 76.9, 55: 70.3, 65: 66.9}, True),
    ('Moon Dive', '2756', (15, 35, 36), {35: 65.3, 40: 63.2, 55: 56.9, 65: 54.9}, True),
    ('Red Rain', '4724', (95,), {35: 91.6, 40: 87.6, 55: 79.6}, True),
    ('Fox Claw', '4720', (27, 38), {35: 62.4, 40: 59.7, 55: 53.9, 65: 50.9}, True),
    ('Blade Spin', BLADE_SPIN, SPIN_FOX, {35: 43.9, 40: 41.5, 55: 35.2, 65: 32.8}, True),
    ('Beheading the Dead', '4719', (40, 50, 59, 30), {35: 86.9, 40: 85.0, 55: 78.45}, True),
    ('Black Moonlight', '4704', (25, 21, 70), {40: 60.4, 65: 55.4}, True),
    ('Dark Frenzy', '4725', (30, 30, 35, 125), {40: 150.3, 55: 136.6}, True),
    ('Dark Frenzy, cut', '4725', (30, 30, 22), {40: 50.0, 55: 45.7}, True),
    ('Red Rain, S36', '4724', (95,), dict(zip(NEW, (90.3, 80.2, 75.8))), True),
    ('Moon Dive, S36', '2756', (15, 35, 36), dict(zip(NEW, (65.0, 58.7, 55.0))), True),
    ('Blade Spin > Fox Claw', BLADE_SPIN, SPIN_FOX, dict(zip(NEW, (42.2, 36.1, 34.3))), True),
    ('Blade Spin > Red Rain', BLADE_SPIN, SPIN_FOX, dict(zip(NEW, (42.7, 36.2, 34.6))), True),
    ('Blade Spin > Malice', BLADE_SPIN, SPIN_MALICE, dict(zip(NEW, (36.7, 33.4, 31.5))), True),
    ('Blade Spin > Moon Dive', BLADE_SPIN, SPIN_MALICE, dict(zip(NEW, (39.1, 33.3, 30.7))), True),
    ('Shuriken Flight > Malice', '4715', (40,), dict(zip(NEW, (44.9, 38.8, 36.3))), True),
    ('Blade Spin > Fox Claw, no hit', BLADE_SPIN, SPIN_FOX, {38: 51.4, 53: 47.0}, False),
    ('Blade Spin > Malice, no hit', BLADE_SPIN, SPIN_MALICE, {38: 42.4, 53: 38.6}, False),
]


def good(measured, found):
    return abs(found - measured) <= max(2, 0.05 * measured)


def summary(rows):
    off = [abs(t / m - 1) * 100 for m, t in rows]
    return f'{sum(good(m, t) for m, t in rows)} of {len(rows)} within 2 frames or 5%, mean miss {sum(off) / len(off):.1f}%, worst {max(off):.1f}%'


everything = [(m, files(skill, cut, p, lands)) for _, skill, cut, times, lands in CASES for p, m in times.items()]
print('Check of this script: the files alone,', summary(everything), '(check-ninja.md says 48 of 53)')
rules = {'files': [], 'divide': [], 'fixed': []}
other = {'files': [], 'divide': [], 'fixed': []}
print('skill: from > to, measured | files, divide, fixed')
for name, skill, cut, times, lands in CASES:
    base = next(p for p in (55, 53, 40) if p in times)
    still = fixed(skill, cut, lands)
    for percent, measured in times.items():
        if percent == base:
            continue
        factor = (100 + base) / (100 + percent)
        found = (times[base] * files(skill, cut, percent, lands) / files(skill, cut, base, lands), times[base] * factor, still + (times[base] - still) * factor)
        for rule, value in zip(rules, found):
            rules[rule].append((measured, value))
            if skill != BLADE_SPIN:
                other[rule].append((measured, value))
        marks = ', '.join(f"{v:.1f}{'' if good(measured, v) else ' (off)'}" for v in found)
        print(f'  {name}: +{base}% > +{percent}%, {measured} | {marks}')
for rule in rules:
    print(f'{rule}: {summary(rules[rule])}; without Blade Spin {summary(other[rule])}')
print('Skills with a piece that ignores attack speed:', ', '.join(sorted({s['name'] for s in SKILLS.values() for v in s['starts'].values() for p in v['pieces'] if not p['scales']})))
print(f"Beheading the Dead: {fixed('4719', (40, 50, 59, 30), True):.1f} fixed frames")
