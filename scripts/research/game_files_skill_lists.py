"""Compare the skills of every class in the game's files with skill-classes.json.

    python game_files_skill_lists.py <cache folder> <docs/research/skill-classes.json>

The cache comes from game_files_tables.py. Our file was read from a skill
database (S27, S04), so the two are independent readings.
"""

import json
import pickle
import re
import sys
from pathlib import Path

tables = pickle.loads((Path(sys.argv[1]) / "tables.pickle").read_bytes())
ours = {s["no"]: s for s in json.loads(Path(sys.argv[2]).read_text(encoding="utf-8"))["skills"]}
name_of = lambda n: re.sub("<[^>]*>", "", tables["text"].get((10, n, 0, 0, 0)) or "?")  # noqa: E731
agree = missing = other = 0
classes = sorted({c for c, _ in tables["windows"]})
for number in classes:
    name = tables["text"].get((21, number, 0, 0, 0), "?")
    skills = {n for part in ("combat", "awakening", "enhanced") for _, ranks in tables["windows"].get((number, part), []) for n in ranks}
    good = {n for n in skills if n in ours and name in ours[n]["classes"]}
    absent = {n for n in skills if n not in ours}
    wrong = skills - good - absent
    only_ours = {n for n, s in ours.items() if name in s["classes"] and n not in skills}
    agree, missing, other = agree + len(good), missing + len(absent), other + len(wrong)
    print(f"{number} {name}: {len(skills)} skills, {len(good)} the same class in ours, {len(absent)} not in ours, {len(wrong)} another class in ours, "
          f"{len(only_ours)} only in ours")
    for label, group in (("another class", wrong), ("not in ours", absent)):
        if group:
            print("   ", label, [(n, name_of(n)) for n in sorted(group)][:5])
    if only_ours and "-v" in sys.argv:
        print("    only in ours", [(n, ours[n]["name"]) for n in sorted(only_ours)][:12])
print(f"{len(classes)} classes: {agree} the same, {missing} not in ours, {other} another class in ours")
