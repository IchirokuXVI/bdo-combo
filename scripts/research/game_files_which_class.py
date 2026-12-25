"""Find which action file belongs to which class.

    python game_files_which_class.py <cache folder> <class file name> [more names]

The cache needs those files and shared.pickle (game_files_read.py) and
tables.pickle (game_files_tables.py). For each file it prints the classes with
the largest share of their own skills in it: skills that only one class's
skill window shows, whose record names an animation piece. The result is
CLASS_FILES in game_files_lib.py.
"""

import collections
import pickle
import sys
from pathlib import Path

cache = Path(sys.argv[1])
tables, shared = (pickle.loads((cache / f"{n}.pickle").read_bytes()) for n in ("tables", "shared"))
skills, windows = tables["skills"], collections.defaultdict(set)
for (number, _), rows in tables["windows"].items():
    for _, ranks in rows:
        windows[number].update(ranks)
shown_by = collections.Counter(n for numbers in windows.values() for n in numbers)
own = {c: {n for n in numbers if shown_by[n] == 1 and (n, 1) in skills and skills[n, 1]["action"]} for c, numbers in windows.items()}
name_of = lambda c: tables["text"].get((21, c, 0, 0, 0), c)  # noqa: E731

for file in sys.argv[2:]:
    data = pickle.loads((cache / f"{file}.pickle").read_bytes())
    names, pieces = set(), 0
    for _, actions in data["packages"]:
        for a in actions:
            pieces += 1
            names.add((a.get("element") or shared["groups"][a["element_group_key"]][a["element_index"]])["name"])
    share = sorted(((sum(skills[n, 1]["action"] in names for n in numbers), len(numbers), c) for c, numbers in own.items()), key=lambda x: -x[0] / max(1, x[1]))
    print(f"{file}: {pieces} pieces | its skills:", ", ".join(f"{c} {name_of(c)} {a} of {b}" for a, b, c in share[:2]))
