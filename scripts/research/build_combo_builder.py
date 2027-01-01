"""Build scripts/research/ninja-combo-builder.html from ninja-combo-builder.src.html.

What it is for: research. The combo builder is one self-contained page, so
this embeds docs/research/ninja-succession/footage-combos.json (strings, openers,
combos and loops; decision 0008) in place of the __COMBOS__ marker, and the
buff damage bonus values of ninja_combo_search.py (BONUS) in place of
__BONUS__, so they are written in one place. It checks the data files first
(research_data.py) and stops if they have a problem.

How to run (standard library only), from the repository root:
    python scripts/research/build_combo_builder.py
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import research_data as D  # noqa: E402
import ninja_combo_search as base  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "ninja-combo-builder.src.html")
OUT = os.path.join(HERE, "ninja-combo-builder.html")


def main():
    found = D.problems()
    if found:
        raise SystemExit("Data files have problems (python scripts/research/research_data.py):\n" + "\n".join(found))
    with open(SRC, encoding="utf-8") as fh:
        page = fh.read()
    if page.count("__COMBOS__") != 1:
        raise SystemExit("__COMBOS__ must appear once in the source")
    data = D.combos_file()
    page = page.replace("__COMBOS__", json.dumps(data, ensure_ascii=False, separators=(",", ":")))
    if page.count("__BONUS__") != 1:
        raise SystemExit("__BONUS__ must appear once in the source")
    bonus = {k: base.BONUS[e] for k, e in base.BUFF_KEY.items()}
    page = page.replace("__BONUS__", json.dumps(bonus, separators=(",", ":")))
    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(page)
    print(f"{OUT}: {len(page)} characters, {len(data['combos'])} combos")


if __name__ == "__main__":
    main()
