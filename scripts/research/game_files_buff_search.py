"""Find buffs in the game's files by their English text, with what each does.

What it is for: whether a hunting zone has a buff of its own that changes the damage read
from a video (docs/research/damage/reading-footage.md, "Look for a buff of the zone").

Run:  python -I scripts/research/game_files_buff_search.py FILES LANGUAGE "TEXT" [--near 6]
FILES     folder with buff.dbss and buffoffset.dbss, taken out of the game as in
          docs/research/game-files/access.md. Never commit them.
LANGUAGE  languagedata_en.loc of the installed game (its `ads` folder); it is only read
TEXT      a regular expression, such as "Blessing of Voidreach" or "Event Horizon monsters"
--near    also print this many buffs before and after each match, with their Korean names:
          the buffs of one zone sit side by side

Type and parameters: docs/research/game-files/effects.md. Type 180 is "extra damage to the
monsters of entry N", and the list of those entries, with the sizes, is not in the game's
client: the size has to come from a player or from a video.
Layout of the tables: client 3464 and later. Standard library only.
"""
import argparse
import re
import struct
import sys
import zlib

sys.stdout.reconfigure(encoding="utf-8")


def buff_texts(path, pattern):
    """{buff id: English text} of the buffs (text type 5) whose text matches."""
    raw = open(path, "rb").read()
    data, at, found = zlib.decompress(raw[4:]), 0, {}
    while at + 16 <= len(data):
        size, kind, buff = struct.unpack_from("<III", data, at)
        text = data[at + 16:at + 16 + size * 2].decode("utf-16le", "replace")
        at += 16 + size * 2 + 4
        if kind == 5 and re.search(pattern, text, re.I):
            found[buff] = re.sub(r"<PA\w+>|\\n|\n", " ", text)
    return found


def main():
    ask = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ask.add_argument("files")
    ask.add_argument("language")
    ask.add_argument("text")
    ask.add_argument("--near", type=int, default=0)
    args = ask.parse_args()

    data = open(args.files + "/buff.dbss", "rb").read()
    index = open(args.files + "/buffoffset.dbss", "rb").read()
    count = struct.unpack_from("<I", index, 4)[0]
    rows = dict((i, at) for i, at, _ in struct.iter_unpack("<III", index[8:8 + 12 * count]))
    english = buff_texts(args.language, args.text)

    wanted = sorted({i + step for i in english for step in range(-args.near, args.near + 1)} & rows.keys())
    for buff in wanted:
        at = rows[buff] + 4
        length = struct.unpack_from("<Q", data, at)[0]
        name = data[at + 8:at + 8 + length * 2].decode("utf-16le", "replace")
        stats = at + 8 + length * 2
        values = [v for v in struct.unpack_from("<10q", data, stats + 0x13)]
        while values and values[-1] == 0:
            values.pop()
        seconds = struct.unpack_from("<I", data, stats + 0x68)[0] / 1000
        print(f"{buff} | type {data[stats + 8]} | {values} | {seconds:g} s | {name} | {english.get(buff, '')[:300]}")
    print(f"{len(english)} buffs match")


main()
