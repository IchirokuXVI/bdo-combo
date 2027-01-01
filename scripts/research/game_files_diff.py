"""Which game files did a patch change? Save each version of the game once, then
compare two saved versions, down to the rows of the skill and buff tables.

Needs BDO PAZ Browser and numpy, which that program uses; how to get it, and
how to work with this script: docs/research/game-files/access.md, "What a patch
changed".

    python game_files_diff.py <PAZ-Parser folder> <store> save <game folder>
    python game_files_diff.py <PAZ-Parser folder> <store> compare <old client> <new client>
    python game_files_diff.py <PAZ-Parser folder> <store> adopt <paz_browser.cache> <extracted files>

save     Run it after a patch, with the game closed, before the next one. It only reads the game folder.
compare  Writes <store>/<old>-<new>/report.md and files.tsv, the full list.
adopt    Makes a saved version out of what the program left from an older client. It has no fingerprints, so a file that
         kept its size in an archive that was written again can be "unknown".

The store holds game files: keep it out of the repository. One folder for each client:

files.tsv.gz     path, archive, offset, stored size, size, fingerprint of every file. The fingerprint is of the bytes as they
                 are stored, so nothing has to be unpacked. Archive -1 is a file outside the archives.
archives.tsv.gz  number, the game's own checksum, size, time of every archive
kept.zip         copies of the files we read (KEEP): stored/<path> as in the archive, plain/<path> unpacked
info.json        client, the time of its index, whether it was adopted
"""

import argparse
import collections
import concurrent.futures
import difflib
import gzip
import hashlib
import json
import os
import pickle
import re
import shutil
import struct
import subprocess
import sys
import time
import zipfile
from array import array
from pathlib import Path

from game_files_lib import CLASS_FILES

KEEP = re.compile(r"gamecommondata/binary/.*\.d?bss|character/aiscript/.*\.ai|character/pcaiscript/.*\.cl"
                  r"|character/binaryactionchart/(pc|pc_summon)/.*\.paac|ads/languagedata_en\.loc")
# Files outside the archives: the texts and the program. The rest of the folder is logs, settings and the launcher.
LOOSE = ("ads/*.loc", "bin64/*.exe", "bin64/*.dll", "bin64/*.pad", "bin64/*.dat")
TEXT = "ads/languagedata_en.loc"
REPOSITORY = Path(__file__).resolve().parents[2]

Row = collections.namedtuple("Row", "archive offset stored size print")


def fingerprint(data):
    return hashlib.blake2b(data, digest_size=16).hexdigest()


# --- A saved version ---------------------------------------------------------


class Version:
    def __init__(self, store, client):
        self.folder = store / str(client)
        if not (self.folder / "info.json").exists():
            sys.exit(f"client {client} is not saved in {store}")
        self.info = json.loads((self.folder / "info.json").read_text("utf-8"))
        self.client = self.info["client"]
        self.files = {}
        for line in self.lines("files"):
            path, archive, offset, stored, size, mark = line.split("\t")
            self.files[path] = Row(int(archive), int(offset), int(stored), int(size), mark)
        self.archives = {int(n): (int(check), int(size), int(at)) for n, check, size, at in (a.split("\t") for a in self.lines("archives"))}
        self.zip = zipfile.ZipFile(self.folder / "kept.zip")
        self.kept = {name.split("/", 1)[1]: name for name in self.zip.namelist()}

    def lines(self, name):
        with gzip.open(self.folder / f"{name}.tsv.gz", "rt", encoding="utf-8", newline="\n") as file:
            return file.read().split("\n")[:-1]

    def read(self, path):
        """The content of a kept file."""
        name = self.kept[path]
        data = self.zip.read(name)
        return unpack(path, self.files[path], data) if name.startswith("stored/") else data

    def table(self, name):
        """A table under either ending: client 3569 renamed every .dbss to .bss."""
        return next((self.read(p) for p in (f"gamecommondata/binary/{name}.{e}" for e in ("bss", "dbss")) if p in self.kept), None)


def unpack(path, row, data):
    from bdo_models import PazEntry
    from paz.bdo_decompress import bdo_decompress
    from paz.bdo_payload_reader import ice_decrypt_bytes, is_encrypted, needs_decompress

    entry = PazEntry("", path, row.offset, row.stored, row.size, 0, 0)
    data = ice_decrypt_bytes(data) if is_encrypted(entry) else data
    data = bdo_decompress(data, expected_size=row.size) if needs_decompress(entry, data) else data[: row.size]
    if len(data) != row.size:
        raise ValueError(f"{path}: {len(data)} bytes, not {row.size}")
    return data


def write_version(store, client, info, files, archives, kept):
    """All or nothing: the folder gets its name when everything is in it. kept gives (name in the zip, bytes)."""
    part = store / f"{client}.part"
    if part.exists():
        shutil.rmtree(part)  # only this function makes it: a run that was cut short
    part.mkdir(parents=True)
    for name, rows in (("files", files), ("archives", archives)):
        with gzip.open(part / f"{name}.tsv.gz", "wt", encoding="utf-8", newline="\n", compresslevel=3) as file:
            file.writelines("\t".join(map(str, row)) + "\n" for row in rows)
    with zipfile.ZipFile(part / "kept.zip", "w") as out:
        for name, data in kept:
            # What comes from an archive is encrypted or packed already.
            out.writestr(name, data, zipfile.ZIP_STORED if name.startswith("stored/") else zipfile.ZIP_DEFLATED, 3)
    (part / "info.json").write_text(json.dumps({"client": client, **info}, indent=1), "utf-8")
    part.rename(store / str(client))
    size = sum(f.stat().st_size for f in (store / str(client)).iterdir())
    print(f"saved client {client}: {len(files)} files, {size / 1e6:.0f} MB in {store / str(client)}")


def saved_clients(store):
    return sorted(int(p.parent.name) for p in store.glob("*/info.json") if p.parent.name.isdigit())


# --- save --------------------------------------------------------------------


def save(store, game):
    from paz.bdo_meta_reader import read_bdo_meta, read_meta_entries

    if os.name == "nt" and "BlackDesert64.exe" in subprocess.run(["tasklist", "/FI", "IMAGENAME eq BlackDesert64.exe"], capture_output=True, text=True).stdout:
        sys.exit("the game is running: close it first")
    paz, index = game / "Paz", game / "Paz" / "pad00000.meta"
    before = index.read_bytes()
    meta = read_bdo_meta(index)
    client = meta.version
    if (store / str(client)).exists():
        sys.exit(f"client {client} is saved already")

    by_archive = collections.defaultdict(list)
    for e in read_meta_entries(index):
        by_archive[int(e.archive_name[3:8])].append((e.internal_path, e.offset, e.compressed_size, e.uncompressed_size))

    # An archive with the checksum and size it had in a version saved before holds the same bytes: take its fingerprints.
    known, same = {}, set()
    older = [c for c in saved_clients(store) if not json.loads((store / str(c) / "info.json").read_text("utf-8"))["adopted"]]
    if older:
        last = Version(store, older[-1])
        same = {t.paz_file_id for t in meta.paz_files if last.archives.get(t.paz_file_id, (0, 0))[:2] == (t.crc, t.size)}
        known = {(r.archive, r.offset, r.stored): r.print for r in last.files.values() if r.archive in same}
        print(f"{len(same)} of {len(meta.paz_files)} archives are as in client {last.client}")

    def read_archive(table):
        number, path = table.paz_file_id, paz / f"pad{table.paz_file_id:05d}.paz"
        rows = by_archive.get(number, [])
        found = [known.get((number, offset, stored)) for _, offset, stored, _ in rows]
        keep = [i for i, r in enumerate(rows) if KEEP.fullmatch(r[0])]
        with path.open("rb") as file:
            status = os.fstat(file.fileno())
            check, = struct.unpack("<I", file.read(4))
            # A patch that was cut short leaves an archive that is not the one in the index.
            if (check, status.st_size) != (table.crc, table.size):
                raise ValueError(f"{path.name} is not the archive the index lists: repair or update the game first")
            kept = []
            if None in found:
                file.seek(0)
                data = memoryview(file.read())
                found = [mark or fingerprint(data[o : o + n]) for mark, (_, o, n, _) in zip(found, rows)]
                kept = [("stored/" + rows[i][0], bytes(data[rows[i][1] : rows[i][1] + rows[i][2]])) for i in keep]
            else:
                for i in keep:
                    file.seek(rows[i][1])
                    kept.append(("stored/" + rows[i][0], file.read(rows[i][2])))
        files = [(name, number, offset, stored, size, mark) for (name, offset, stored, size), mark in zip(rows, found)]
        return files, (number, table.crc, table.size, status.st_mtime_ns), kept

    files, archives, kept = [], [], []
    with concurrent.futures.ThreadPoolExecutor(6) as pool:
        for part in pool.map(read_archive, meta.paz_files):
            files += part[0]
            archives.append(part[1])
            kept += part[2]
    for path in sorted(p for pattern in LOOSE for p in game.glob(pattern)):
        name, data = path.relative_to(game).as_posix(), path.read_bytes()
        files.append((name, -1, 0, len(data), len(data), fingerprint(data)))
        if KEEP.fullmatch(name):
            kept.append(("plain/" + name, data))
    if len({f[0] for f in files}) != len(files):
        raise ValueError("two files have the same path")
    if index.read_bytes() != before:
        sys.exit("the game was patched while it was read: run this again")
    write_version(store, client, {"index_time": index.stat().st_mtime_ns, "adopted": False}, files, archives, kept)


# --- adopt -------------------------------------------------------------------


class PlainPickle(pickle.Unpickler):
    def find_class(self, module, name):
        raise pickle.UnpicklingError(f"{module}.{name} in a file list")


def adopt(store, cache, extracted):
    with cache.open("rb") as file:
        data = PlainPickle(file).load()
    client = data["version"]
    if (store / str(client)).exists():
        sys.exit(f"client {client} is saved already")
    columns = []
    for name in ("archive", "offset", "compressed", "uncompressed"):
        column = array("I")
        column.frombytes(data[name])
        columns.append(column)
    numbers = [int(a[3:8]) for a in data["archives"]]
    files = [(path, numbers[a], offset, stored, size, "") for path, a, offset, stored, size in zip(data["paths"], *columns)]
    # The program puts what it unpacks in one folder, without the path: only a name that is there once says which file it is.
    by_name = collections.defaultdict(list)
    for f in files:
        by_name[f[0].rsplit("/", 1)[-1].lower()].append(f)
    kept, left = [], 0
    for path in sorted(extracted.iterdir()):
        found = by_name.get(path.name.lower(), [])
        if path.name == TEXT.rsplit("/", 1)[-1]:
            content = path.read_bytes()
            files.append((TEXT, -1, 0, len(content), len(content), fingerprint(content)))
            kept.append(("plain/" + TEXT, content))
        elif len(found) == 1 and found[0][4] == path.stat().st_size:
            kept.append(("plain/" + found[0][0], path.read_bytes()))
        else:
            left += 1
    print(f"{len(kept)} unpacked files taken, {left} left out: the name is there twice or not at all, or the size differs")
    write_version(store, client, {"index_time": data["meta_stamp"][1], "adopted": True}, files, [], kept)


# --- The rows of the tables --------------------------------------------------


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


# Each reader gives a row as {field: value}. Fields we do not know are kept as "other ...", so no change is lost. They read one
# row after the other, without the offset files, which client 3569 no longer has. Layouts: skill.dbss 3, buff.dbss 3,
# skilltype.dbss 5 of BDO PAZ Browser; see game_files_tables.py for what the fields mean.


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


def rows(data, read, key_in_front):
    r = Reader(data)
    found = {}
    for _ in range(r.take("I")):
        front = r.take("I") if key_in_front else None
        row = read(r)
        if front not in (None, row["key"]):
            raise ValueError(f"row {row['key']} has key {front} in front: the layout changed")
        found[row["key"]] = row
    if any(data[r.at :]):
        raise ValueError(f"{len(data) - r.at} bytes after the last row: the layout changed")
    return found


def changes(old, new):
    """(keys only in new, keys only in old, {key: {field: (old, new)}})"""
    both = {k: {f: (old[k][f], new[k][f]) for f in new[k] if old[k][f] != new[k][f]} for k in new if k in old}
    return [k for k in new if k not in old], [k for k in old if k not in new], {k: f for k, f in both.items() if f}


def texts(version):
    from loc_handler import _parse_all_loc_records

    return {r[1:6]: r[6] for r in _parse_all_loc_records(version.read(TEXT)) if r[6] != "<null>"} if TEXT in version.kept else {}


# --- compare -----------------------------------------------------------------


def states(old, new):
    """{path: (state, old row, new row)} of every file that is not surely the same."""
    out = {}
    # An adopted version does not know the archives' checksums. An archive keeps the time it was made, so one that is not
    # newer than the old index was not written again.
    untouched = {n for n, (_, _, at) in new.archives.items() if at <= old.info["index_time"]}
    for path, b in new.files.items():
        a = old.files.get(path)
        if a is None:
            if not (b.archive == -1 and old.info["adopted"]):
                out[path] = ("added", None, b)
        elif a.print and b.print:
            if a.print != b.print:
                out[path] = ("changed", a, b)
        elif a[2:4] != b[2:4]:
            out[path] = ("changed", a, b)
        elif a[:4] == b[:4] and a.archive in untouched:
            continue
        elif path in old.kept and path in new.kept:
            if old.read(path) != new.read(path):
                out[path] = ("changed", a, b)
        else:
            out[path] = ("unknown", a, b)
    for path, a in old.files.items():
        if path not in new.files and not (a.archive == -1 and new.info["adopted"]):
            out[path] = ("removed", a, None)
    return out


def renamed(found):
    """{old path: new path} of files that only got another ending, such as buff.dbss, now buff.bss."""
    gone = {p.rsplit(".", 1)[0]: p for p, s in found.items() if s[0] == "removed"}
    return {gone[p.rsplit(".", 1)[0]]: p for p, s in found.items() if s[0] == "added" and p.rsplit(".", 1)[0] in gone}


def short(value):
    text = re.sub(r"<PA(Color\w+|OldColor)>", "", " ".join(str(value).split())).replace("|", "/").replace("<", "&lt;")
    return text if len(text) <= 70 else text[:67] + "..."


def script_difference(pair):
    """A skill's script is a list of calls, such as DAM_ATT_2(2178,2): only those that differ."""
    a, b = ([call.strip() for call in text.split(";") if call.strip()] for text in pair)
    parts = [(a[i:j], b[k:m]) for what, i, j, k, m in difflib.SequenceMatcher(None, a, b, False).get_opcodes() if what != "equal"]
    return ", ".join(f"{' '.join(x) or 'nothing'} -> {' '.join(y) or 'nothing'}" for x, y in parts) or "only spaces"


def difference(pair):
    """Both values. Of two long ones only the part that differs, so that a change at the end of a text can be seen."""
    a, b = ("nothing" if v in ("", [], ()) else str(v) for v in pair)
    if max(len(a), len(b)) > 70:
        start = len(os.path.commonprefix([a, b]))
        end = len(os.path.commonprefix([a[start:][::-1], b[start:][::-1]]))
        cut = max(0, start - 12)
        a, b = (("..." if cut else "") + t[cut : len(t) - max(0, end - 12)] + ("..." if end > 12 else "") for t in (a, b))
    return f"{short(a)} -> {short(b)}"


def compare(store, old, new):
    old, new = Version(store, old), Version(store, new)
    found = states(old, new)
    moved_name = renamed(found)
    for a, b in moved_name.items():
        before, after = found.pop(a)[1], found[b][2]
        if a in old.kept and b in new.kept:
            state = "renamed, same content" if old.read(a) == new.read(b) else "renamed and changed"
        else:
            state = "renamed and changed" if before.size != after.size else "renamed, content unknown"
        found[b] = (state, before, after)
    count = collections.Counter(s[0] for s in found.values())

    out = [f"# Client {old.client} to {new.client}", "", "Made by `game_files_diff.py`.", "", "## Files", "", "| State | Files |", "|---|---|"]
    out += [f"| {state} | {number} |" for state, number in count.most_common()]
    out += [f"| same | {len(new.files.keys() & old.files.keys()) - count['changed'] - count['unknown']} |", ""]
    if count["unknown"]:
        out += ["`unknown`: same size, in an archive that was written again, and no fingerprint or copy of the old file.", ""]
    out += ["The full list is `files.tsv`.", "", "### Where", "", "| Folder | Ending | " + " | ".join(count) + " |", "|---" * (2 + len(count)) + "|"]
    where = collections.defaultdict(collections.Counter)
    for path, (state, *_) in found.items():
        folder = path.split("/")[:-1]
        where["/".join(folder[:3] if "binaryactionchart" in folder else folder[:2]) or "-", path.rsplit("/", 1)[-1].rpartition(".")[2]][state] += 1
    for (folder, ending), states_of in sorted(where.items(), key=lambda w: (-(sum(w[1].values()) - w[1]["unknown"]), w[0])):
        if set(states_of) != {"unknown"}:
            out.append(f"| {folder} | {ending} | " + " | ".join(str(states_of[s] or "") for s in count) + " |")

    def listed(title, pattern):
        names = sorted(p.rsplit("/", 1)[-1] + ("" if s[0] == "changed" else f" ({s[0]})") for p, s in found.items()
                       if s[0] in ("changed", "added", "removed", "renamed and changed") and re.fullmatch(pattern, p))
        out.extend(["", f"### {title}: {len(names)}", "", ", ".join(names) or "none"])

    listed("Action files of the classes and their summons", r"character/binaryactionchart/(pc|pc_summon)/.*\.paac")
    listed("Tables", r"gamecommondata/binary/.*\.d?bss")

    words_old, words = texts(old), texts(new)
    # Only the classes that can be played: the game has spare ones, such as "Temp Maehwa", that share a skill list.
    classes = {n: words.get((21, n, 0, 0, 0), str(n)) for n in CLASS_FILES}
    tables = {}
    for name, read, front in (("skilltype", skilltype_row, True), ("skill", skill_row, True), ("buff", buff_row, False)):
        a, b = old.table(name), new.table(name)
        tables[name] = (rows(a, read, front), rows(b, read, front)) if a and b else None
    types = {k >> 16: row for side in (tables["skilltype"] or ()) for k, row in side.items()}

    def skill_name(no):
        return next((w[10, no, 0, 0, 0] for w in (words, words_old) if w.get((10, no, 0, 0, 0))), "") or types.get(no, {}).get("Korean name", "")

    def class_names(no):
        mask = types.get(no, {}).get("classes", 0)
        names = [name for n, name in classes.items() if mask >> n & 1]
        return ", ".join(names) if 0 < len(names) <= 3 else "no class of its own"

    def section(title, name, describe, group=None):
        out.extend(["", f"## {title}", ""])
        if not tables[name]:
            out.append("One of the two versions has no copy of this table.")
            return
        added, gone, changed = changes(*tables[name])
        out.extend([f"{len(added)} added, {len(gone)} removed, {len(changed)} changed.", ""])
        lines = collections.defaultdict(list)
        for kind, keys in (("added", added), ("removed", gone), ("changed", changed)):
            for key in keys:
                fields = "; ".join(f"{f}: {(script_difference if f == 'script' else difference)(pair)}" for f, pair in changed[key].items()) if kind == "changed" else ""
                lines[group(key) if group else ""].append((key, f"| {describe(key)} | {kind} | {fields} |"))
        for head in sorted(lines):
            out.extend([f"### {head}", ""] if head else [])
            out.extend(["| Row | What | Fields |", "|---|---|---|", *(line for _, line in sorted(lines[head])), ""])

    section("Skills", "skill", lambda k: f"{k >> 16} rank {k & 0xFFFF} {short(skill_name(k >> 16))}", lambda k: class_names(k >> 16))
    section("How skills are shown and learned", "skilltype", lambda k: f"{k >> 16} {short(skill_name(k >> 16))}", lambda k: class_names(k >> 16))
    section("Buffs", "buff", lambda k: f"{k} {short(words.get((5, k, 0, 0, 0)) or words_old.get((5, k, 0, 0, 0)) or '')}")

    # Skill texts hold the damage lines of the tooltips: types 10 (skills) and 13 (skill ranks).
    out += ["", "## English texts of skills", ""]
    if words_old and words:
        differ = [k for k in words.keys() | words_old.keys() if words.get(k) != words_old.get(k)]
        keys = sorted(k for k in differ if k[0] in (10, 13) and (10, k[1], 0, 0, 0) in words_old)
        out += [f"{len(keys)} texts of skills that had a name before differ. Of all the game's texts, {len(differ)} differ.", "",
                "| Class | Skill | Text |", "|---|---|---|"]
        out += [f"| {class_names(k[1])} | {k[1]} {short(skill_name(k[1]))} | {difference((words_old.get(k, ''), words.get(k, '')))} |" for k in keys]
    else:
        out.append("One of the two versions has no copy of the texts.")

    folder = store / f"{old.client}-{new.client}"
    folder.mkdir(exist_ok=True)
    (folder / "report.md").write_text("\n".join(out) + "\n", "utf-8")
    with (folder / "files.tsv").open("w", encoding="utf-8", newline="\n") as file:
        file.write("state\tpath\told size\tnew size\n")
        for path, (state, a, b) in sorted(found.items(), key=lambda f: (f[1][0], f[0])):
            file.write(f"{state}\t{path}\t{a.size if a else ''}\t{b.size if b else ''}\n")
    print("\n".join(out[6 : 8 + len(count) + 1]))
    print(f"report: {folder / 'report.md'}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("program", type=Path)
    parser.add_argument("store", type=Path)
    commands = parser.add_subparsers(dest="command", required=True)
    commands.add_parser("save").add_argument("game", type=Path)
    two = commands.add_parser("compare")
    two.add_argument("old", type=int)
    two.add_argument("new", type=int)
    one = commands.add_parser("adopt")
    one.add_argument("cache", type=Path)
    one.add_argument("extracted", type=Path)
    given = parser.parse_args()
    if given.store.resolve().is_relative_to(REPOSITORY):
        sys.exit("the store holds game files: keep it out of the repository")
    sys.path[:0] = [str(given.program), str(given.program / "handlers")]
    started = time.time()
    if given.command == "save":
        save(given.store, given.game)
    elif given.command == "adopt":
        adopt(given.store, given.cache, given.extracted)
    else:
        compare(given.store, given.old, given.new)
    print(f"{time.time() - started:.0f} s")
