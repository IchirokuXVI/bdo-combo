"""Compare the Succession Ninja times read from the game's files with footage.

    python game_files_footage.py <cache folder>

The cache comes from game_files_read.py (class file ninjawomenaction_noweaponmain_m).
Prints: (1) every measured skill of the owner's recordings S22, S23 and S24
against the files, as stated and with one missing attack speed bonus, which is
fitted on all skills but one and tested on that one, and with the bonuses
multiplied in place of added; (2) the two video combos
S06 and S12, pair by pair, with the exits found in the files. Times are
frames at 60 per second.
"""

import functools
import sys

from game_files_lib import Chart, last_frame, next_skill, route, time_at, time_to

NINJA = 26
chart = Chart(sys.argv[1], "ninjawomenaction_noweaponmain_m")

# Skill: its pieces with the frame each one is left at, and the measured
# median at each attack speed total the owner states (practice-*.md).
PRACTICE = {
    "Decapitation": ([("BT_Skill_Fusion_Ankle_Tie", 40), ("BT_Skill_Fusion_Ankle_Tie_01", 140), ("BT_Skill_Fusion_Ankle_Tie_02", 32)],
                     {27: 79.7, 32: 76.9, 47: 70.3, 57: 66.9}),
    "Moon Dive": ([("BT_Skill_Fusion_TKnifeThrow", 15), ("BT_Skill_Fusion_TKnifeThrow2", 35), ("BT_Skill_Fusion_TKnifeThrow3", 36)],
                  {27: 65.3, 32: 63.2, 47: 56.9, 57: 54.9}),
    "Red Rain": ([("BT_UP_Skill_UpgradeFusion1", 95)], {27: 91.6, 32: 87.6, 47: 79.6}),
    "Fox Claw": ([("BT_UP_Skill_XSwing_Lv1", 27), ("BT_UP_Skill_XSwing_Lv1_End", 38)], {27: 62.4, 32: 59.7, 47: 53.9, 57: 50.9}),
    "Blade Spin": ([("BT_UP_Skill_Tornado_TurnAtt_Lv3", 20), ("BT_UP_Skill_Tornado_TurnAtt_End_Lv3", 32)], {27: 43.9, 32: 41.5, 47: 35.2, 57: 32.8}),
    "Beheading": ([("BT_UP_Skill_Counter_Stand_Lv4", 40), ("BT_UP_Skill_Counter_M_Hide", 50), ("BT_UP_Skill_Counter_M_Att_Lv4", 59),
                   ("BT_UP_Skill_Counter_M_Att_Lv4_End", 30)], {27: 86.9, 32: 85.0, 47: 78.45}),
    "Black Moonlight": ([("BT_UP_Skill_Illimitable_Sword_Start_Lv3", 25), ("BT_UP_Skill_Illimitable_Sword_Att_Lv3", 21),
                         ("BT_UP_Skill_Illimitable_Sword_End_Lv3", 70)], {32: 60.4, 57: 55.4}),
    "Dark Frenzy": ([("BT_UP_Skill_UpgradeFusion2", 30), ("BT_UP_Skill_UpgradeFusion2_L_Att1", 30), ("BT_UP_Skill_UpgradeFusion2_End", 35),
                     ("BT_UP_Skill_UpgradeFusion2_End_1", 125)], {32: 150.3, 47: 136.6}),
    "Dark Frenzy, cut": ([("BT_UP_Skill_UpgradeFusion2", 30), ("BT_UP_Skill_UpgradeFusion2_L_Att1", 30), ("BT_UP_Skill_UpgradeFusion2_End", 22)],
                         {32: 50.0, 47: 45.7}),
}


def predict(skill, percent, bonus, wait):
    """`wait`: frames lost at each change of piece (a new piece starts on a game frame)."""
    pieces = PRACTICE[skill][0]
    return sum(time_to(chart.by_name[n][0], f, (percent + bonus) / 100) + wait for n, f in pieces)


def rows(skills, bonus, wait):
    return [(s, p, m, predict(s, p, bonus, wait)) for s in skills for p, m in PRACTICE[s][1].items()]


def error(found):
    return (sum((t - m) ** 2 for *_, m, t in found) / len(found)) ** 0.5


def within(found):
    good = sum(abs(t - m) <= max(2, 0.05 * m) for *_, m, t in found)
    return f"{good} of {len(found)} within 2 frames or 5% ({100 * good / len(found):.0f}%), rms {error(found):.1f} frames"


def fit(skills):
    return min(((error(rows(skills, b, w / 4)), b, w / 4) for b in range(0, 21) for w in range(0, 7)))


print("1. The owner's recordings")
print("as stated, nothing fitted:", within(rows(PRACTICE, 0, 0)))
print("Succession passive +3% added:", within(rows(PRACTICE, 3, 0)))
known = [s for s in PRACTICE if s != "Blade Spin"]
print("best fit without Blade Spin: rms %.2f, bonus +%d%%, %.2f frames per piece" % fit(known))
held_out = []
for skill in known:
    _, bonus, wait = fit([s for s in known if s != skill])
    out = rows([skill], bonus, wait)
    held_out += out
    print(f"  {skill}, fitted on the others (+{bonus}%, {wait}):", ", ".join(f"+{p}%: {t:.1f} for {m}" for _, p, m, t in out))
print("  held-out skills:", within(held_out))
_, BONUS, WAIT = fit(known)
blade = rows(["Blade Spin"], BONUS, WAIT)
print("  Blade Spin with the fit:", ", ".join(f"+{p}%: {t:.1f} for {m}" for _, p, m, t in blade))
print("  held-out skills and Blade Spin:", within(held_out + blade))

# Do the bonuses add up or multiply? Level (15 or 20), passives and crystals
# (10 + 3 + 2) and buffs (Shadow Slash 15, Fatal Blow 10) of each stated total.
PARTS = {27: (15, 0), 32: (20, 0), 47: (20, 15), 57: (20, 25)}
RULES = {
    "all added": lambda level, buffs: level + 15 + buffs,
    "level times the rest": lambda level, buffs: (100 + level) * (115 + buffs) / 100 - 100,
    "passives times the rest": lambda level, buffs: 115 * (100 + level + buffs) / 100 - 100,
    "level times passives times buffs": lambda level, buffs: (100 + level) * 1.15 * (100 + buffs) / 100 - 100,
}
print("the same without a missing bonus, only the frames per piece fitted on the other skills")
for rule, total in RULES.items():
    def compare(skills, wait):
        return [(s, p, m, predict(s, total(*PARTS[p]), 0, wait)) for s in skills for p, m in PRACTICE[s][1].items()]
    out = []
    for skill in known:
        others = [s for s in known if s != skill]
        out += compare([skill], min((error(compare(others, w / 4)), w / 4) for w in range(0, 7))[1])
    wait = min((error(compare(known, w / 4)), w / 4) for w in range(0, 7))[1]
    print(f"  {rule}: held-out skills {within(out)}; with Blade Spin {within(out + compare(['Blade Spin'], wait))}")

# The recording of 2026-12-23 (video_pairs.py): no crystals, level 5; medians
# without buffs, with Shadow Slash, and with Shadow Slash and Fatal Blow.
_SPIN, _FLIGHT = PRACTICE["Blade Spin"][0], "BT_UP_Skill_Jump_TKnifeThrow_Lv4"
NEW = {
    "Red Rain > Ninja Step": (PRACTICE["Red Rain"][0], (90.3, 80.2, 75.8)),
    "Moon Dive > Ninja Step": (PRACTICE["Moon Dive"][0], (65.0, 58.7, 55.0)),
    "Blade Spin > Fox Claw": (_SPIN, (42.2, 36.1, 34.3)),
    "Blade Spin > Red Rain": (_SPIN, (42.7, 36.2, 34.6)),
    "Blade Spin > Malice": ([_SPIN[0], (_SPIN[1][0], 28)], (36.7, 33.4, 31.5)),
    "Blade Spin > Moon Dive": ([_SPIN[0], (_SPIN[1][0], 28)], (39.1, 33.3, 30.7)),
    # 40, not 32: the early way out at 32 has Malice's group switched off (cancels.md)
    "Shuriken Flight > Malice": ([(_FLIGHT, 40)], (44.9, 38.8, 36.3)),
}

# The second recording of 2026-12-23: Blade Spin hits nothing, so no pause and no
# lost speed change. Medians without buffs and with Shadow Slash.
MISSES = {
    "Blade Spin > Fox Claw": (_SPIN, (51.4, 47.0)),
    "Blade Spin > Malice": ([_SPIN[0], (_SPIN[1][0], 28)], (42.4, 38.6)),
}


@functools.cache
def piece_time(name, frame, percent, lands):
    return time_to(chart.by_name[name][0], frame, percent / 100, lands=lands)


def length(pieces, percent, wait, lands):
    return sum(piece_time(n, f, round(percent, 2), lands) + wait for n, f in pieces)


print("\n1b. The recording of 2026-12-23, predicted from the older ones (fitted without Blade Spin)")
ADDED = lambda level, rest, buffs: level + rest + buffs  # noqa: E731
TIMES = lambda level, rest, buffs: (100 + level) * (100 + rest + buffs) / 100 - 100  # noqa: E731
for rule, total in (("all added", ADDED), ("level times the rest", TIMES)):
    def old(skills, rest, wait, lands):
        return [(s, p, m, length(PRACTICE[s][0], total(PARTS[p][0], rest, PARTS[p][1]), wait, lands)) for s in skills for p, m in PRACTICE[s][1].items()]
    for lands in (False, True):
        _, rest, wait = min((error(old(known, r, w / 4, lands)), r, w / 4) for r in range(10, 31) for w in range(0, 9))
        new = [(s, b, m, length(q, total(20, rest - 2, b), wait, lands)) for s, (q, ms) in NEW.items() for b, m in zip((0, 15, 25), ms)]
        print(f"{rule}, speed changes", "during a hit's pause lost:" if lands else "all as in the files:", f"passives and unknown +{rest}% with the crystals (+2%), {wait} frames per piece")
        print("    older recordings", within(old(PRACTICE, rest, wait, lands)))
        print("    new recording   ", within(new))
        print("    both            ", within(old(PRACTICE, rest, wait, lands) + new))
    for s, b, m, t in new:
        print(f"      {s}, buffs +{b}%: {t:.1f} for {m}")
    # `lands`, rest and wait are those of the rule; without a hit nothing is lost
    missed = [(s, b, m, length(q, total(20, rest - 2, b), wait, False)) for s, (q, ms) in MISSES.items() for b, m in zip((0, 15), ms)]
    print("    Blade Spin hitting nothing (same fit, predicted):", within(missed))
    for s, b, m, t in missed:
        print(f"      {s}, buffs +{b}%: {t:.1f} for {m}; if the change were lost here too {length(MISSES[s][0], total(20, rest - 2, b), wait, True):.1f}")
    print("    all recordings  ", within(old(PRACTICE, rest, wait, True) + new + missed))

print("\n1c. Is the extra time per piece or per skill? Both recordings, speed changes during a hit's pause lost")
CASES = [(s, q, *PARTS[p], 0, m) for s, (q, ms) in PRACTICE.items() for p, m in ms.items()]
CASES += [(s, q, 20, b, 2, m) for s, (q, ms) in NEW.items() for b, m in zip((0, 15, 25), ms)]
QUARTERS = [i / 4 for i in range(9)]
for rule, total in (("all added", ADDED), ("level times the rest", TIMES)):
    for label, per_piece, per_skill in (("per piece", QUARTERS, [0]), ("per skill", [0], QUARTERS), ("none", [0], [0])):
        def cases(skills, rest, piece, skill):
            return [(s, b, m, length(q, total(level, rest - crystals, b), piece, True) + skill) for s, q, level, b, crystals, m in CASES if s in skills]
        names = {c[0] for c in CASES}
        best = min((error(cases(names, r, w, k)), r, w, k) for r in range(13, 31) for w in per_piece for k in per_skill)
        print(f"  {rule}, extra {label}: {best[2] or best[3]} frames, passives and unknown +{best[1]}%: {within(cases(names, *best[1:]))}")

print("\n1d. Only the bonuses the owner names, none fitted: level, Shining Blade +10%, Shadow of Darkness +3%, Vell's Heart +5%, crystals, buffs")
for rule, total in (("all added", ADDED), ("level times the rest", TIMES)):
    for piece in (0, 0.25, 0.5, 0.75, 1):
        found = [(s, b, m, length(q, total(level, 20 - crystals, b), piece, True)) for s, q, level, b, crystals, m in CASES]
        found += [(s, b, m, length(q, total(20, 18, b), piece, False)) for s, (q, ms) in MISSES.items() for b, m in zip((0, 15), ms)]
        print(f"  {rule}, {piece} extra frames per piece: {within(found)}")

SKILLS = {
    "Beheading, first hit": 4719, "Shuriken Malice": 4711, "Evasive Malice": 4723, "Heart Aiming": 6796, "Black Moonlight": 4704,
    "Cut Throat": 2078, "Fatal Blow": 4721, "Shuriken Flight": 4715, "Moon Dive": 2756, "Decapitation": 2811, "Fox Claw": 4720,
    "Red Rain": 4724, "Smokescreen": 4722, "Shadow Stomp": 3111, "Shadow Slash": 4701, "Blade Spin": 4707, "Ghost Claw": 4038,
}
QUICK_SLOT = {"Blade Spin": "BT_UP_Skill_Tornado_TurnAtt_Lv3", "Ghost Claw": "BT_Skill_Fusion_UpperSwing"}
# Start-to-start times from frame-measurements.md; None = not measured.
COMBOS = {
    "S06": [("Beheading, first hit", 14), ("Shuriken Malice", 18), ("Fatal Blow", 11), ("Shadow Slash", 8), ("Heart Aiming", 11), ("Evasive Malice", 29),
            ("Blade Spin", 32), ("Fox Claw", 30), ("Black Moonlight", 37), ("Ghost Claw", 50), ("Shuriken Flight", 41), ("Shuriken Malice", 13),
            ("Shadow Stomp", 22), ("Cut Throat", 20), ("Decapitation", 57), ("Moon Dive", 38), ("Smokescreen", 14), ("Fatal Blow", 10), ("Red Rain", 75),
            ("Shuriken Malice", 8), ("Evasive Malice", None)],
    "S12": [("Beheading, first hit", 15), ("Shuriken Malice", None), ("Fatal Blow", 12), ("Evasive Malice", 30), ("Blade Spin", 33), ("Fox Claw", 29),
            ("Black Moonlight", 37), ("Ghost Claw", 47), ("Shuriken Flight", 42), ("Shuriken Malice", 13), ("Shadow Stomp", 21), ("Cut Throat", 18),
            ("Decapitation", 45), ("Moon Dive", None), ("Smokescreen", None), ("Red Rain", 71), ("Fox Claw", 29), ("Fatal Blow", 13),
            ("Shuriken Malice", 9), ("Evasive Malice", None)],
}
# +47%: level 5, Shining Blade, crystals (+2%), Shadow Slash. +57%: and the Fatal Blow add-on. The last two
# rows add Shadow of Darkness (+3%) and Vell's Heart (+5%, or +10% for the Shining one), nothing fitted.
print("\n2. The two video combos (+47%, and +57% with the Fatal Blow add-on)")
for name, steps in COMBOS.items():
    for percent, extra, wait in ((47, BONUS, WAIT), (57, BONUS, WAIT), (57, 8, 0.5), (57, 13, 0.5)):
        piece, found = "BT_UP_Skill_Counter_Stand_Lv4", []
        for (skill, measured), (after, _) in zip(steps, steps[1:]):
            speed = (percent + extra) / 100
            pieces = route(chart, piece)
            # All attacks land first, except where the combo cuts the skill on purpose.
            wanted = 2 if skill.startswith("Beheading") else 0 if (skill, after) == ("Shuriken Malice", "Evasive Malice") else None
            way = next_skill(chart, pieces, SKILLS[after], QUICK_SLOT.get(after), NINJA, speed, wait, wanted)
            if way is None:
                print(f"  {name}: no way found from {skill} into {after}")
                piece = QUICK_SLOT.get(after)
                continue
            if measured:
                found.append((skill, after, measured, time_at(pieces, way[1], way[2], speed, wait, lands=True)))
            piece = way[3]
        print(f"{name} at +{percent}% and {extra} more, {wait} extra frames per piece: {sum(t for *_, t in found):.0f} frames for {sum(f[2] for f in found)} measured; {within(found)}")
        if percent == 57:
            for skill, after, m, t in found:
                if abs(t - m) > max(2, 0.05 * m):
                    print(f"    differs: {skill} into {after}, {t:.1f} for {m}")
