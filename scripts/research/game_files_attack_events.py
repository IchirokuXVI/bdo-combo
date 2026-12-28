"""List the attacks in the pieces of an action file: which skill each belongs to, its frame and
the damage its buffs do.

What it is for: attacks that a passive or a summoned character makes, which game_files_class.py
leaves out: the Corsair's scallywags (pfw_crio_normal) and the Dark Knight's Imperious Command
(darkelfaction_noweapon, --skill 2378). When a summoned character repeats a piece is in its AI
script (pfw_crio.ai), which is plain text.

Run:  python -I scripts/research/game_files_attack_events.py CACHE FILE [--skill NUMBER]
CACHE    folder with tables.pickle and FILE.pickle, made as in docs/research/game-files/access.md
FILE     name of an action file, without .paac
--skill  only the attacks of this skill, and first what each of its buffs does

Standard library only.
"""
import argparse
import pickle
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
sys.stdout.reconfigure(encoding="utf-8")
import game_files_lib as lib  # noqa: E402

parser = argparse.ArgumentParser()
parser.add_argument("cache", type=Path)
parser.add_argument("file")
parser.add_argument("--skill", type=int)
args = parser.parse_args()

lib.TABLES = pickle.loads((args.cache / "tables.pickle").read_bytes())
if args.skill:
    for place, number in enumerate(lib.TABLES["skills"][args.skill, 1]["buffs"]):
        buff = lib.TABLES["buffs"].get(number)
        if buff:
            print(f"buff {place}: {number} type {buff['effect_type']} params {buff['param_1']}, {buff['param_4']} "
                  f"{buff['duration_ms'] / 1000:g} s group {buff['group']} {buff['name']}")
for piece in lib.Chart(args.cache, args.file).pieces:
    found = [h for h in lib.hits(piece) if lib.is_attack(h) and args.skill in (None, h["skill"])]
    if found:
        print(piece.name, f"starts at frame {piece.start}, speed {piece.speed:g}:", "; ".join(
            f"{h['frame']:g} skill {h['skill']} buffs {h['slots']} {lib.buff_damage(h)}%" for h in found))
