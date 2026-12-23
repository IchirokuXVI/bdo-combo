"""Find when each skill can be cut by each other skill, from the game's files.

    python game_files_cancels.py <cache folder> <class key> [attack speed %] > table

Class keys are at the end of CLASSES. For every pair it prints the earliest
way in (time from the start of the first skill, piece and frame, attacks
already landed, first piece of the next skill) and the earliest way in once
all attacks have landed. Times are frames at 60 per second at the attack
speed bonus given. A pair with no way in reads "none".
"""

import json
import sys

from game_files_lib import Chart, describe, follow_ups, last_frame, next_skill, route

CLASSES = {
    "ninja-succession": {
        "file": "ninjawomenaction_noweaponmain_m", "class": 26,
        # code: (skill number, first piece, starts from a quick slot)
        "skills": {
            "BH": (4719, "BT_UP_Skill_Counter_Stand_Lv4", False), "M": (4711, "BT_UP_Skill_Big_TKnifeThrow_Lv4", False),
            "EM": (4723, "BT_UP_Skill_TKnifeThrow_Left_Start", False), "HA": (6796, "BT_Skill_HeartLunge_UP", False),
            "BM": (4704, "BT_UP_Skill_Illimitable_Sword_Start_Lv3", False), "BS": (4707, "BT_UP_Skill_Tornado_TurnAtt_Lv3", True),
            "CT": (2078, "BT_Skill_AbyssOne_M_Start", False), "FB": (4721, "BT_UP_Skill_Lunge_Lv1", False),
            "SF": (4715, "BT_UP_Skill_Jump_TKnifeThrow_Lv4", False), "MD": (2756, "BT_Skill_Fusion_TKnifeThrow", False),
            "DC": (2811, "BT_Skill_Fusion_Ankle_Tie", False), "FC": (4720, "BT_UP_Skill_XSwing_Lv1", False),
            "GC": (4038, "BT_Skill_Fusion_UpperSwing", True), "RR": (4724, "BT_UP_Skill_UpgradeFusion1", False),
            "SM": (4722, "BT_UP_Skill_Smoke1", False), "ST": (3111, "BT_Skill_Conjuring5", False),
            "SS": (4701, "BT_UP_Skill_MoveSowrd_L1_Start_Lv3", False), "DF": (4725, "BT_UP_Skill_UpgradeFusion2", False),
        },
    },
}

if __name__ == "__main__":
    spec = CLASSES[sys.argv[2]]
    speed = float(sys.argv[3]) / 100 if len(sys.argv) > 3 else 0.0
    chart = Chart(sys.argv[1], spec["file"])
    skills = spec["skills"]
    print(json.dumps({"speed": speed, "pieces": {c: [[p.name, p.start, round(last_frame(p), 1)] for p in route(chart, s[1])] for c, s in skills.items()}}))
    for a, (_, first, _) in skills.items():
        pieces = route(chart, first)
        for b, (number, target, quick) in skills.items():
            if a == b:
                continue
            ways = [next_skill(chart, pieces, number, target if quick else None, spec["class"], speed, 0.0, n) for n in (0, None)]
            print(a, b, *["none" if w is None else f"{w[0]:.1f} {pieces[w[1]].name}@{w[2]:g} hits {w[4]} -> {w[3]}" for w in ways], sep="\t")
