"""The rows of the game's skill, skill type, buff and character tables, for the
other game_files_*.py scripts, which import it; it does nothing on its own.

Up to client 3561 a table was two files, such as buff.dbss and buffoffset.dbss,
which said where each row starts. Client 3569 has one, buff.bss: the same rows
with no offsets. Here a table is read from its first row to its last, which
works for both, and a layout that changed is an error, not a wrong row.

Standard library only. Where the files come from: docs/research/game-files/access.md.
"""

import struct
from pathlib import Path


class Reader:
    def __init__(self, data):
        self.data, self.at = data, 0

    def take(self, form):
        values = struct.unpack_from("<" + form, self.data, self.at)
        self.at += struct.calcsize("<" + form)
        return values if len(values) > 1 else values[0]

    def raw(self, count):
        if self.at + count > len(self.data):
            raise ValueError("a row runs past the end of the table")
        self.at += count
        return self.data[self.at - count : self.at].hex()

    def text(self, wide=True):
        count = self.take("Q") * (2 if wide else 1)
        return bytes.fromhex(self.raw(count)).decode("utf-16-le" if wide else "latin-1", "replace")

    def list(self, count, item):
        return [self.take(item) for _ in range(self.take(count))]


# Each of these reads one row as {field: value}. Fields we do not know are kept as "other ...", so that no change is lost when two
# versions are compared. Layouts of BDO PAZ Browser: skill.dbss 3, buff.dbss 3, skilltype.dbss 5, characterstatic.dbss 3 with
# the wider numbers of client 3561. What the fields mean: game_files_tables.py.


def skill_row(r):
    row = {"key": r.take("I"), "other 1": r.raw(4), "is attack": r.take("B"), "action": r.text(False), "action hash": r.take("I")}
    learn = r.take("BHIQIQHHHH")
    row |= {"points": learn[1], "level": learn[2], "needs": [f"{learn[i + 1]} rank {learn[i]}" for i in (6, 8) if learn[i + 1]],
            "other 2": (learn[0], *learn[3:6])}
    other, row["HP cost"], row["MP cost"], row["other cost"], row["other cost type"], row["stamina cost"] = r.take("BfIIBI")
    *more, row["cooldown group"], last, row["cooldown ms"] = r.take("IQBIHHI")
    row |= {"other 3": (other, *more, last), "buffs": r.take("10I"), "Korean description": r.text(), "script": r.text(),
            "usable in cooldown": r.take("B")}
    values = r.take("BBHBBBI3f")
    row |= {"in development": values[3], "fusion": values[4], "other 4": (*values[:3], values[5], *values[7:]), "preview": values[6]}
    row["black skill"], row["adrenalin"], row["link tooltip"] = r.take("III")
    row |= {"next": r.list("I", "I"), "other 5": r.take("I"), "linked cooldowns": r.list("I", "I"), "other 6": r.raw(7)}
    return row


def buff_row(r):
    row = {"key": r.take("I"), "Korean name": r.text()}
    block = r.take("133s")
    row |= {"level": struct.unpack_from("<I", block)[0], "group": struct.unpack_from("<H", block, 4)[0], "effect type": block[8],
            "values": struct.unpack_from("<10q", block, 0x13), "duration ms": struct.unpack_from("<I", block, 0x68)[0],
            "tick ms": struct.unpack_from("<I", block, 0x6C)[0], "other 1": (block[6:8] + block[9:0x13] + block[0x63:0x68] + block[0x70:]).hex()}
    row |= {"effect": r.text(), "icon": r.text(False), "is shown": r.take("B"), "apply rate": r.take("I"), "Korean description": r.text(),
            "other 2": r.raw(15), "ui effect": r.text(False), "in development": r.take("B"), "stacking": r.take("B"), "other 3": r.raw(2)}
    return row


def skilltype_row(r):
    row = {"key": r.take("I"), "Korean name": r.text(), "group name": r.text(), "kind": r.take("I"), "other 1": r.raw(2),
           "next ranks": r.list("I", "I"), "classes": r.take("Q"), "other 2": r.raw(17), "max level": r.take("H"), "owner type": r.take("I"),
           "first rank": r.take("I"), "icon": r.text(False), "other 3": r.text(), "Korean description": r.text(), "other 4": r.raw(5),
           "stances": r.list("Q", "I"), "awakening type": r.take("B"), "other 5": r.raw(3), "content groups": r.list("I", "I"),
           "exclusive skills": r.list("I", "H"), "other 6": r.raw(1), "key line": r.text(), "other 7": r.raw(10), "other 8": r.text()}
    return row


def character_row(r):
    row = {"key": r.take("I"), "other 1": r.raw(9), "script": r.text(), "condition": r.text(), "other 2": r.raw(305), "AI script": r.text(False),
           "action file": r.text(False), "Korean name": r.text(), "label": r.text(), "title": r.text(), "voice": r.text(False),
           "other 3": r.raw(14), "items": r.list("I", "I"), "other 4": r.raw(24), "content groups": r.list("I", "I"), "other 5": r.raw(24)}
    return row


# {table: (reader, where the row starts for an offset file)}. The key of every row but a buff's is written in front of it: for a
# skill and a skill type once more, for a character only there, so that its row starts after it.
TABLES = {"skill": (skill_row, 4), "skilltype": (skilltype_row, 4), "buff": (buff_row, 0), "characterstatic": (character_row, 4)}


def rows(name, data):
    """[(key, offset, size, row)] of a table, in its order. Offset and size are those an offset file has."""
    read, front = TABLES[name]
    r, found = Reader(data), []
    for _ in range(r.take("I")):
        start = r.at
        if name in ("skill", "skilltype"):
            key = r.take("I")
        row = read(r)
        if name in ("skill", "skilltype") and key != row["key"]:
            raise ValueError(f"{name}: row {row['key']} has key {key} in front: the layout changed")
        found.append((row["key"], start + front, r.at - start - front, row))
    if any(data[r.at :]):
        raise ValueError(f"{name}: {len(data) - r.at} bytes after the last row: the layout changed")
    return found


def offset_file(found):
    """What the offset file of a table held, for the program's readers, which need one."""
    size = 8 + 12 * len(found)
    return b"PABR" + struct.pack("<I", len(found)) + b"".join(struct.pack("<III", *row[:3]) for row in found) + struct.pack("<IQ", 0, size)


def read_table(folder, name):
    """The bytes of a table in a folder of extracted files, under the ending its client has."""
    found = [p for p in (Path(folder) / f"{name}.{ending}" for ending in ("bss", "dbss")) if p.exists()]
    if len(found) != 1:
        raise FileNotFoundError(f"{name}: one of .bss and .dbss is needed in {folder}, {len(found)} are there. Files of two clients do not mix")
    return found[0].read_bytes()
