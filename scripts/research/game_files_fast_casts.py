"""Compare fast casts found in the game's files with the lists of a player's
guide (S17, in ninja-succession/cancels.md).

    python game_files_fast_casts.py <table made by game_files_cancels.py ninja-succession>

A cast is fast when the way in leads to a first piece that skips the
wind-up (its name ends in _C, _C_Lv1 or _Start_C).
"""

import re
import sys

NAMES = {"M": "Malice", "EM": "Evasive Malice", "SF": "Shuriken Flight", "CT": "Cut Throat", "SM": "Smokescreen", "FB": "Fatal Blow",
         "SS": "Shadow Slash", "FC": "Fox Claw", "MD": "Moon Dive", "DC": "Decapitation", "BH": "Beheading", "HA": "Heart Aiming"}
# S17: skill -> (named as fast after, named as not fast after)
GUIDE = {
    "ST": ({"M", "EM", "SF", "CT", "SM", "FB"}, set()),
    "BM": ({"SS", "FC", "SM", "MD", "DC", "BH"}, set()),
    "BH": ({"SS", "SM", "FC", "MD"}, set()),
    "FC": (set(), {"CT", "SF", "FB", "HA", "M", "EM"}),
}
fast = {}
for line in open(sys.argv[1], encoding="utf-8"):
    cells = line.rstrip("\n").split("\t")
    if len(cells) == 4 and cells[3] != "none":
        fast.setdefault(cells[1], {})[cells[0]] = bool(re.search(r"_C(_Lv\d+)?$", cells[3].split("-> ")[1]))
agree = total = 0
for skill, (yes, no) in GUIDE.items():
    for before in sorted(yes | no):
        found = fast[skill].get(before)
        total += 1
        agree += found == (before in yes)
        if found != (before in yes):
            print(f"differs: {skill} after {NAMES[before]}: files {found}, guide {before in yes}")
    print(f"{skill}: fast in the files after", sorted(b for b, f in fast[skill].items() if f))
print(f"{agree} of {total} statements agree")
only = [a for a, line in ((c[0], c) for c in (x.split("\t") for x in open(sys.argv[1], encoding="utf-8")) if len(c) == 4 and c[1] == "HA") if "none" not in line[2]]
print("Heart Aiming can follow:", only)
