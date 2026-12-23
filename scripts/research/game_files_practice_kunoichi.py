"""The owner's Kunoichi recordings against the times read from the game's files.

    python game_files_practice_kunoichi.py <cache folder>

The cache comes from game_files_read.py (class file ninjawomenaction_noweaponmain_w).
MEASURED comes from video_pairs_kunoichi.py. The attack speed is not fitted:
it is the sum of the bonuses the owner names (KNOWN). One stage was recorded
without telling its total, and is used to find it; the owner then said it was
level 4 (+15%). Also printed: the times expected without Vell's Heart, which
were written down before that stage was recorded.
"""

import statistics
import sys

import game_files_lib as lib

KUNOICHI = 25
SE, WW, AC, CS, TN, SC = 4662, 4664, 4661, 4660, 4646, 4654
PAIRS = {  # label: first skill, its first piece, follow-up
    "Shadow Explosion > Wheel of Wrath": (SE, "BT_UP_Skill_GroundAtt_Start", WW),
    "Wheel of Wrath > Ankle Cutter": (WW, "BT_UP_Skill_UpperCombo_A", AC),
    "Wheel of Wrath > Crescent Slash": (WW, "BT_UP_Skill_UpperCombo_A", CS),
    "Wheel of Wrath > Ankle Cutter, hitting nothing": (WW, "BT_UP_Skill_UpperCombo_A", AC),
    "Tendon Cutter > Shadow Clone": (TN, "BT_UP_Skill_Tendon_Cut_Lv3", SC),
    "Tendon Cutter > Shadow Clone, sprinting": (TN, "BT_UP_Skill_Tendon_Cut_Lv3_C", SC),
}
_SE, _AC, _CS, _MISS, _TN, _RUN = PAIRS
SHINING_BLADE, VELL, CRYSTALS, ADD_ON = 10, 5, 2, 10
KNOWN = {
    "crystals": SHINING_BLADE + VELL + CRYSTALS,
    "crystals, Crescent Slash add-on running": SHINING_BLADE + VELL + CRYSTALS + ADD_ON,
    "no crystals": SHINING_BLADE + VELL,
    "no Vell's Heart": SHINING_BLADE,
}
MEASURED = [  # stage, pair, times
    ("crystals", _SE, [101.2, 103.0, 101.9, 102.0, 102.7, 101.0, 101.3, 102.6, 102.3]),
    ("crystals", _AC, [64, 63, 64, 64, 64, 64, 63, 64, 63]),
    ("crystals, Crescent Slash add-on running", _CS, [58, 59]),
    ("crystals", _CS, [64, 62, 64, 64, 64, 64, 63, 64, 64, 64, 64]),
    ("crystals", _MISS, [64, 62, 64, 64]),
    ("crystals", _TN, [88.7, 87.7, 88.4, 87.7, 87.7, 88.1]),
    ("no crystals", _SE, [103.9, 103.3, 103.3, 103.7, 103.7]),
    ("no crystals", _AC, [65, 65, 66, 65, 65]),
    ("no crystals", _CS, [65, 65, 65, 65, 63]),
    ("no crystals", _MISS, [65, 63, 65, 66]),
    ("no crystals", _TN, [91.1, 93.1, 91.9, 92.8, 94.0]),
    ("no crystals", _RUN, [78.1]),
    ("no Vell's Heart", _SE, [108.3, 109.1, 108.5, 108.2]),
    ("no Vell's Heart", _AC, [67, 68, 68, 66, 67, 67, 67]),
    ("no Vell's Heart", _CS, [68, 66, 63, 66, 67]),
    ("no Vell's Heart", _TN, [94.6, 94.4, 94.2, 93.8]),
    ("more, not told", _SE, [91.5, 92.1, 91.9, 92.3, 91.8]),
    ("more, not told", _AC, [57, 58, 57, 57, 58]),
    ("more, not told", _CS, [57, 57, 57]),
    ("more, not told", _MISS, [57, 58, 57, 57]),
    ("more, not told", _TN, [82.1, 80.7, 79.3, 80.7]),
]
chart = lib.Chart(sys.argv[1], "ninjawomenaction_noweaponmain_w")
WAYS = {}
for label, (skill, piece, then) in PAIRS.items():
    route = lib.route(chart, piece)
    WAYS[label] = (route, *lib.next_skill(chart, route, then, None, KUNOICHI, 0.15, 0, None, skill)[1:3])


def expected(pair, percent, per_piece):
    route, index, frame = WAYS[pair]
    if frame == 0:  # leaves on the first frame of the wait that follows: no piece of its own
        index, frame = index - 1, lib.last_frame(route[index - 1])
    return lib.time_at(route, index, frame, percent / 100, per_piece, lands=not pair.endswith("nothing"))


def good(measured, time):
    return abs(time - measured) <= max(2, 0.05 * measured)


for per_piece in (0, 0.25, 0.5, 0.75):
    rows = [(s, p, statistics.median(t), expected(p, KNOWN[s], per_piece)) for s, p, t in MEASURED if s in KNOWN]
    print(f"{per_piece} extra frames per piece, known bonuses only: {sum(good(m, t) for *_, m, t in rows)} of {len(rows)} within 2 frames or 5%")
    if per_piece == 0.5:
        for stage, pair, measured, time in rows:
            print(f"  {pair} | {stage}, +{KNOWN[stage]}% | {measured:.1f} | {time:.1f}")
    unknown = [(p, statistics.median(t)) for s, p, t in MEASURED if s not in KNOWN]
    best = min(range(100, 500), key=lambda b: sum((expected(p, b / 10, per_piece) - m) ** 2 for p, m in unknown)) / 10
    each = [min(range(100, 500), key=lambda b: abs(expected(p, b / 10, per_piece) - m)) / 10 for p, m in unknown]  # noqa: B023
    print(f"  the stage not told: +{best}% in all ({', '.join(f'{x:.1f}' for x in each)} by pair), so +{best - KNOWN['no crystals']:.1f} more than without crystals")
print("\nExpected without Vell's Heart, crystals or level (+10%), 0 and 0.5 extra frames per piece")
for pair in PAIRS:
    print(f"  {pair}: {expected(pair, 10, 0):.1f}, {expected(pair, 10, 0.5):.1f}")
