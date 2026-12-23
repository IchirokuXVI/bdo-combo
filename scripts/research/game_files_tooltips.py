"""Compare the skills in the game's files with our saved tooltips (S04).

    python game_files_tooltips.py <cache folder> <skill-tooltips.json> [-v]

The cache comes from game_files_tables.py. For every skill of the file it
compares the name, the cooldown and every tooltip line, both ways. With -v it
prints each difference.
"""

import collections
import json
import pickle
import sys
from pathlib import Path

from game_files_lib import plain, tooltip


def saved_lines(skill):
    out = [d["text"] for d in skill.get("damage", [])] + [d["text"] for d in skill.get("protections", [])]
    return out + skill.get("effects", []) + skill.get("pvp", [])


# Default keys, as S04 writes them.
KEYS = {"MoveFront": "↑", "MoveBack": "↓", "MoveLeft": "←", "MoveRight": "→", "Attack1": "LMB", "Attack2": "RMB", "Dash": "SHIFT", "Jump": "SPACE",
        "GrabOrGuard": "E", "Kick": "F", "CrouchOrSkill": "Q", "ServantOrder1": "Z", "ServantOrder2": "X", "ServantOrder3": "C", "ServantOrder4": "V"}


def key_lines(text):
    for name, shown in KEYS.items():
        text = text.replace("{KeyBind:%s}" % name, shown)
    return [plain(x) for x in text.split("\n") if plain(x)]


def key(line):
    return "".join(c for c in line.lower() if c.isalnum() or c in "%+-.→>")


def compare(tables, ours):
    """(Counter of what agrees and differs, [(skill number, name, what, difference)])."""
    count, notes = collections.Counter(), []
    for number, saved in ours.items():
        skill = tables["skills"].get((int(number), 1))
        if skill is None:
            count["skill not in the game's file"] += 1
            notes.append((number, saved["name"], "missing", ""))
            continue
        name = plain(tables["text"].get((10, int(number), 0, 0, 0)))
        count["name " + ("agrees" if key(name) == key(saved["name"]) else "differs")] += 1
        if key(name) != key(saved["name"]):
            notes.append((number, saved["name"], "name", name))
        cooldown = skill["cooldown_ms"] / 1000
        same = abs(cooldown - (saved.get("cooldown") or 0)) < 0.01
        count["cooldown " + ("agrees" if same else "differs")] += 1
        if not same:
            notes.append((number, saved["name"], "cooldown", f"ours {saved.get('cooldown')}, game {cooldown}"))
        game, mine = {key(x): x for x in tooltip(skill["script"], tables["lines"])}, {key(x): x for x in saved_lines(saved)}
        count["lines in both"] += len(game.keys() & mine.keys())
        for k in game.keys() - mine.keys():
            count["lines only in the game"] += 1
            notes.append((number, saved["name"], "only in the game", game[k]))
        for k in mine.keys() - game.keys():
            count["lines only in ours"] += 1
            notes.append((number, saved["name"], "only in ours", mine[k]))
        game, mine = {key(x) for x in key_lines(tables["keys"].get(int(number), ""))}, {key(x) for x in saved.get("command", [])}
        count["key lines in both"] += len(game & mine)
        count["key lines only in the game"] += len(game - mine)
        count["key lines only in ours"] += len(mine - game)
        if game != mine:
            notes.append((number, saved["name"], "keys", f"only game {sorted(game - mine)}, only ours {sorted(mine - game)}"))
    return count, notes


if __name__ == "__main__":
    count, notes = compare(pickle.loads((Path(sys.argv[1]) / "tables.pickle").read_bytes()), json.loads(Path(sys.argv[2]).read_text("utf-8"))["skills"])
    print(dict(sorted(count.items())))
    if "-v" in sys.argv:
        for n in notes:
            print(*n, sep=" | ")
