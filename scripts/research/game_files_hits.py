"""Count the attacks in the action files against the hits in the tooltips.

    python game_files_hits.py <cache folder> <class key of game_files_cancels.py>

For every skill of the class list it adds up the hits its tooltip promises
("x3" of each damage line; a "max" line counts its attack events once) and
the attack events on the skill's pieces that need no condition but being ready.
"""

import pickle
import re
import sys
from pathlib import Path

from game_files_cancels import CLASSES
from game_files_lib import Chart, landing, last_frame, plain, route, tooltip

cache = Path(sys.argv[1])
tables = pickle.loads((cache / "tables.pickle").read_bytes())
spec = CLASSES[sys.argv[2]]
chart = Chart(cache, spec["file"])
same = 0
for code, (number, first, _) in spec["skills"].items():
    lines = [x for x in tooltip(tables["skills"][number, 1]["script"], tables["lines"]) if re.search(r"\d% ?x ?\d", x)]
    # "Attacks 1, 2, and 3 damage 4174% x1" counts three times.
    promised = 0
    for x in lines:
        named = re.search(r"\battacks ([\d, and&]+?) ?damage", x, re.I)
        promised += int(re.search(r"% ?x ?(\d+)", x)[1]) * (len(re.findall(r"\d+", named[1])) if named else 1)
    found = sum(h["frame"] <= last_frame(p) for p in route(chart, first) for h in landing(p) if h["skill"] == number)
    same += promised == found
    print("same  " if promised == found else "DIFFER", code, number, plain(tables["text"][10, number, 0, 0, 0]), promised, found, "" if promised == found else lines)
print(f"{same} of {len(spec['skills'])} the same")
