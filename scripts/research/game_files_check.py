"""Check that the game's skill tables and action files can be read, and compare
the cooldowns with our own data.

Needs BDO PAZ Browser (https://github.com/iSayZes/BDO-PAZ-Browser) and files
extracted with it. How to get both, and how to run this in a container with no
network: docs/research/game-files/access.md.

    python game_files_check.py <PAZ-Parser folder> <extracted files> <repository>

It only reads. It prints counts and differences, never the content of a file.
"""

import json
import sys
from pathlib import Path

parser_dir, files, repo = (Path(a) for a in sys.argv[1:4])
sys.path[:0] = [str(parser_dir), str(parser_dir / "handlers")]

import _paac.events as events  # noqa: E402
from _dbss.skill.parser import parse_skill_records  # noqa: E402
from _paac.parser import parse_chart, parse_shared_tables  # noqa: E402
from _paac.records import chart_records  # noqa: E402

from game_files_rows import offset_file, read_table, rows  # noqa: E402

# Client 3554: the values of an "order" event take 4 bytes, not 2. The program
# does not know this yet (commit in access.md), and fails without it.
_read = events._skip_read


def _skip_read(reader, read):
    if read == "u16s":
        reader.raw(4 * reader.u16())
    else:
        _read(reader, read)


events._skip_read = _skip_read


def cooldowns():
    data = read_table(files, "skill")
    records = parse_skill_records(data, offset_file(rows("skill", data)))
    by_no = {}
    for record in records:
        by_no.setdefault(record.skill_no, record)
    print(f"skill table: {len(records)} records")

    def compare(label, pairs):
        missing = [no for no, _ in pairs if no not in by_no]
        known = [(no, cd) for no, cd in pairs if no in by_no and cd is not None]
        wrong = [(no, cd, by_no[no].cooldown_ms / 1000) for no, cd in known if abs(cd * 1000 - by_no[no].cooldown_ms) > 1]
        print(f"{label}: {len(pairs)} skills, {len(missing)} not in the file, {len(known)} cooldowns compared, {len(wrong)} differ {wrong}")

    research = repo / "docs" / "research"
    for spec in ("ninja-awakening", "kunoichi-succession", "kunoichi-awakening"):
        skills = json.loads((research / spec / "skill-tooltips.json").read_text("utf-8"))["skills"]
        compare(spec, [(int(no), entry.get("cooldown")) for no, entry in skills.items()])
    ninja = research / "ninja-succession"
    numbers = json.loads((ninja / "footage-combos.json").read_text("utf-8"))["skills"]
    skills = json.loads((ninja / "skills.json").read_text("utf-8"))["skills"]
    compare("ninja-succession", [(numbers[c]["no"], e.get("cooldown")) for c, e in skills.items() if numbers[c].get("no")])


def action_files():
    # Both parsers raise an error unless they reach the last byte of the file.
    shared = parse_shared_tables((files / "pc_actionchartpackagepcraw.paac").read_bytes())
    print(f"shared action file: {sum(len(g.elements) for g in shared.groups)} elements, {shared.event_count} events, {shared.condition_count} condition records")
    groups = {g.key: g.elements for g in shared.groups}
    for label, end in (("Ninja", "m"), ("Kunoichi", "w")):
        name = f"ninjawomenaction_noweaponmain_{end}.paac"
        actions = chart_records(parse_chart((files / name).read_bytes(), name), shared.strings, groups)
        numbers = {a["skill_no"] for a in actions if a.get("skill_no")}
        print(f"{label}: {len(actions)} actions, {sum(bool(a['action_name']) for a in actions)} with a name, {len(numbers)} skill numbers")


cooldowns()
action_files()
