"""Read the game's skill, buff, add-on and text tables, and keep them as
tables.pickle for the other game_files_*.py scripts.

Needs BDO PAZ Browser and files extracted with it; how to get both, and how to
run this in a container with no network: docs/research/game-files/access.md.

    python game_files_tables.py <PAZ-Parser folder> <extracted files> <cache folder>

The pickle holds game data: keep the cache folder out of the repository.

skills    {(skill no, level): dict}, all fields of skill.dbss we use
buffs     {buff id: dict}, as the program names them
types     {skill no: (kind, awakening type, icon path, Korean name, stances)} of skilltype.dbss. Stances: those the skill is
          allowed in, 0 no weapon out, 1 main weapon, 2 awakening weapon; empty = any (docs/research/game-files/skilltype.md)
commands  [dict] of skillcommand.dbss, with skill_no
addons    [dict] of skillawakeningability.dbss
windows   {(class number, "combat", "awakening" or "enhanced"): [(tab name, [skill no of each rank])]}
passives  {class number: its Succession passive}: the skill most of its Prime skills need
summons   {character number: (action file, AI script)} of everything a player's skill calls
ai        {AI script: {state: (action, [states that can follow])}} of those summons; needs their .ai files
variables {hash: name} of the variables the action files keep; needs shared.pickle of game_files_read.py
text      {(type, id1, id2, id3, id4): English text}: 5 buffs, 10 skills, 13 skill ranks, 21 classes
"""

import collections
import pickle
import re
import struct
import sys
from pathlib import Path

parser_dir, files, cache = (Path(a) for a in sys.argv[1:4])
sys.path[:0] = [str(parser_dir), str(parser_dir / "handlers")]

from _common.pabr_offset import parse_pabr_u32_offset_rows  # noqa: E402
from _bss.skillgroup.parser import parse_skillgroup_records  # noqa: E402
from _bss.skillfusionslotlist.parser import parse_skillfusionslotlist  # noqa: E402
from _bss.ui_skillgroup.parser import parse_ui_skillgroup  # noqa: E402
from _dbss.buff.parser import parse_buff_records  # noqa: E402
from _dbss.skillawakeningability.parser import parse_skillawakeningability_records  # noqa: E402
from _dbss.skillcommand.parser import parse_skillcommand_records  # noqa: E402
from _dbss.skilltype.parser import parse_skilltype_records  # noqa: E402
from _common.pabr_offset import parse_pabr_u32_offset_rows as offset_rows  # noqa: E402
from _common.string_hash import ascii_key_hash, key_hash  # noqa: E402
from loc_handler import _parse_all_loc_records  # noqa: E402

read = lambda name: (files / name).read_bytes()  # noqa: E731


def skill(data, offset, size):
    """One record of skill.dbss, layout 3 (client 3464 on)."""
    at = offset

    def take(fmt):
        nonlocal at
        values = struct.unpack_from("<" + fmt, data, at)
        at += struct.calcsize("<" + fmt)
        return values if len(values) > 1 else values[0]

    def text(wide):
        nonlocal at
        count = take("Q")
        raw = data[at : at + count * (2 if wide else 1)]
        at += len(raw)
        return raw.decode("utf-16-le" if wide else "latin-1")

    s = {"key": take("I")}
    s["no"], s["level"] = s["key"] >> 16, s["key"] & 0xFFFF
    take("I")
    s["is_attack"], s["action"], s["action_hash"] = take("B"), text(False), take("I")
    learning = take("BHIQIQHHHH")
    s["points"], s["char_level"] = learning[1:3]
    s["needs"] = [(learning[i + 1], learning[i]) for i in (6, 8) if learning[i + 1]]
    _, s["hp"], s["mp"], s["sub_cost"], s["sub_type"], s["stamina"] = take("BfIIBI")
    *_, s["reuse_group"], _, s["cooldown_ms"] = take("IQBIHHI")
    s["buffs"] = take("10I")
    s["description_kr"], s["script"] = text(True), text(True)
    s["usable_in_cooldown"] = take("B")
    _, _, _, s["developing"], s["fusion"], _, s["preview_hash"], *_ = take("BBHBBBI3f")
    s["black_skill"], s["adrenalin"], s["link_tooltip"] = take("III")
    s["next"] = [take("I") for _ in range(take("I"))]
    take("I")
    s["related_cooldown"] = [take("I") for _ in range(take("I"))]
    s["except_cooldown"] = take("fB2s")[1]
    if at != offset + size:
        raise ValueError(f"skill {s['no']}: read to {at}, record ends at {offset + size}")
    return s


def stances(data, row):
    """The stances a skill is allowed in: one list of a record of skilltype.dbss, layout 5 (client 2259 on), which the program
    reads past. The whole record is read, so that a new layout is an error and not a wrong list."""
    at = row.offset

    def take(fmt):
        nonlocal at
        value, = struct.unpack_from("<" + fmt, data, at)
        at += struct.calcsize("<" + fmt)
        return value

    def past(count, width):
        nonlocal at
        size = take(count) * width
        at += size

    at += 4  # the key
    past("Q", 2), past("Q", 2)  # name, group name
    at += 6  # kind
    past("I", 4)  # the next ranks
    at += 35
    past("Q", 1), past("Q", 2), past("Q", 2)  # icon path, a text, description
    at += 5
    allowed = tuple(take("I") for _ in range(take("Q")))
    at += 4  # awakening type and three flags
    past("I", 4), past("I", 2)  # content groups, exclusive skills
    at += 1
    past("Q", 2)  # the name of its key line
    at += 10
    past("Q", 2)
    if at != row.offset + row.size or not set(allowed) <= {0, 1, 2}:
        raise ValueError(f"skill type {row.entry_id >> 16}: read to {at}, record ends at {row.offset + row.size}, stances {allowed}")
    return allowed


raw = read("skill.dbss")
out = {"skills": {}}
for row in parse_pabr_u32_offset_rows(read("skilloffset.dbss")):
    s = skill(raw, row.offset, row.size)
    out["skills"][s["no"], s["level"]] = s
out["buffs"] = {b["buff_id"]: b for b in parse_buff_records(read("buff.dbss"), read("buffoffset.dbss"))}
raw = read("skilltype.dbss")
allowed_in = {row.entry_id >> 16: stances(raw, row) for row in parse_pabr_u32_offset_rows(read("skilltypeoffset.dbss"))}
out["types"] = {t.skill_no: (t.kind, t.awakening_type, t.icon_path, t.name_kr, allowed_in[t.skill_no]) for t in parse_skilltype_records(raw, read("skilltypeoffset.dbss"))}
out["commands"] = parse_skillcommand_records(read("skillcommand.dbss"))
out["addons"] = parse_skillawakeningability_records(read("skillawakeningability.dbss"))
records = _parse_all_loc_records(read("languagedata_en.loc"))
out["text"] = {r[1:6]: r[6] for r in records if r[1] in (5, 10, 13, 21)}
# The key line of a skill: text type 55, by the hash of the name in skilltype.dbss.
keys = {r[2]: r[6] for r in records if r[1] == 55 and r[5] == 0}
out["keys"] = {r.skill_no: keys[key_hash(r.pattern_control)] for r in parse_skilltype_records(read("skilltype.dbss"), read("skilltypeoffset.dbss"))
               if r.pattern_control and key_hash(r.pattern_control) in keys}
# The tooltip line behind each function of a skill's script: text type 46, by
# the hash of the function's name.
lines = {}
for r in records:
    if r[1] == 46:
        lines.setdefault(r[2], r[6])
names = {n for s in out["skills"].values() for n in re.findall(r"([^\s();]+)\(", s["script"] or "")}
out["lines"] = {n: lines[key_hash(n)] for n in names if key_hash(n) in lines}
# The skill window: which skills a class has, each with its ranks in order.
ranks = {g.group_no: [k >> 16 for k in g.skill_keys if k] for g in parse_skillgroup_records(read("skillgroup.bss"))}
out["windows"] = {}
for part in ("combat", "awakening"):
    window = parse_ui_skillgroup(read(f"ui_skillgroup_{part}.bss"))
    for grid in window.grids:
        tabs = {t.subgroup: t.key for t in window.tabs[grid.class_type]}
        out["windows"][grid.class_type, part] = [(tabs.get(c.subgroup), ranks[c.group_no]) for c in grid.cells if c.group_no in ranks]
# The enhanced skills a class chooses from (Ghost Claw and so on) have a table of their own.
for row in parse_skillfusionslotlist(read("skillfusionslotlist.bss")):
    if (row["class_type"], "combat") in out["windows"]:
        out["windows"].setdefault((row["class_type"], "enhanced"), []).extend((None, [k >> 16]) for k in row["skill_fusion_keys"])

# The Succession passive: what the first rank of most Prime skills of a class needs.
out["passives"] = {}
for number in {c for c, _ in out["windows"]}:
    needed = collections.Counter(
        need for (c, _), rows in out["windows"].items() if c == number for _, chain in rows
        if "Prime:" in out["text"].get((10, chain[-1], 0, 0, 0), "") for need, _ in out["skills"].get((chain[0], 1), {}).get("needs", []))
    if needed and needed.most_common(1)[0][1] > 5:
        out["passives"][number] = needed.most_common(1)[0][0]


def summoned(data, row):
    """(AI script, model path) of one record of characterstatic.dbss. The
    program does not read client 3554's version (numbers are 4 bytes now), so
    only these two texts are taken: 305 bytes after the two scripts in front
    in client 3561 (289 in client 3554)."""
    at = row.offset + 9
    for width in (2, 2):
        at += 8 + width * struct.unpack_from("<Q", data, at)[0]
    at, texts = at + 305, []
    for _ in range(2):
        count = struct.unpack_from("<Q", data, at)[0]
        if count > 300 or at + 8 + count > row.offset + row.size:
            return None
        texts.append(data[at + 8 : at + 8 + count].decode("ascii"))
        at += 8 + count
    return texts


raw, out["summons"], unread = read("characterstatic.dbss"), {}, 0
for row in offset_rows(read("characterstaticoffset.dbss")):
    texts = summoned(raw, row)
    unread += texts is None
    if texts and texts[1].lower().startswith("pc_summon/"):
        out["summons"][row.entry_id] = (texts[1].lower().split("/")[-1], texts[0].lower())
print(f"{unread} characters not read, {len(out['summons'])} are called by players")
out["ai"] = {}
for script in {ai for _, ai in out["summons"].values()}:
    if not (files / f"{script}.ai").exists():
        continue
    text, states = re.sub(r"<!--.*?-->", "", (files / f"{script}.ai").read_bytes().decode("utf-8", "replace"), flags=re.S), {}
    for head, body in re.findall(r"<state\s([^>]*?)(?:/>|>(.*?)</state>)", text, flags=re.S):
        has = dict(re.findall(r'(\w+)\s*=\s*"([^"]*)"', head))
        follow = [has[k] for k in ("exit", "complete") if k in has] + re.findall(r'<changeState\s[^>]*?state\s*=\s*"([^"]*)"', body)
        states[has.get("name", "")] = (has.get("action", ""), follow)
    out["ai"][script] = states
shared = pickle.loads((cache / "shared.pickle").read_bytes())
used = {struct.unpack_from("<I", c, 4)[0] for r in shared["conditions"] for s in r[2] for c in s[1] if c[0] == 5}
out["variables"] = {ascii_key_hash(n): n for n in shared["strings"] if n.isascii() and ascii_key_hash(n) in used}
print(f"{len(out['variables'])} of {len(used)} variables have a name")
print(f"{len(out['lines'])} of {len(names)} script functions have a tooltip line")
(cache / "tables.pickle").write_bytes(pickle.dumps(out, 5))
print({k: len(v) for k, v in out.items()})
