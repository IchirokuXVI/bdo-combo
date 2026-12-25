"""Which monsters each hunting zone has, and whether the client holds their HP.

Reads two tables of the game that BDO PAZ Browser extracted (how:
docs/research/game-files/access.md) and the installed English texts, and
rewrites the table and the counts of docs/research/damage/zone-monsters.md.

Run, with the folder that holds charactersimply.bss and
dropuihuntinggroundinfo.bss, and the game's languagedata_en.loc:

    python -I scripts/research/game_files_zones.py FOLDER LOC

It stops when a table no longer has the layout of client 3561.
"""
import json
import re
import struct
import sys
import zlib
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PAGE = ROOT / "docs/research/damage/zone-monsters.md"
PARAMETERS = ROOT / "docs/research/damage/parameters.json"
START, END = "<!-- table:begin -->", "<!-- table:end -->"
RANKS = {0: "Normal", 1: "Elite", 2: "Hero", 3: "Legend", 4: "Boss", 5: "Assistant"}
ZONE_NAMES, CHARACTER_NAMES = 116, 6
MONSTER = 1
CHARACTER_ROW = 121

# Zones of parameters.json (Garmoth's names) whose name in the game is not
# found by the rules of game_name().
OTHER_NAMES = {
    "(Great Red Sea) Dark Energy Floodlands": "Dark Energy Floodlands (Great Red Spot)",
    "(Orbita) Dark Energy Floodlands": "Dark Energy Floodlands (Orbita)",
    "(Zephyros) Dark Energy Floodlands": "Dark Energy Floodlands (Zephyros)",
    "Aakman Temple": "Aakman",
    "Abandoned Monastery": "Abandoned Monastery (Restricted Territory)",
    "Altar Imp Habitat": "Altar Imps [Elvia]",
    "Darkseeker's Retreat": "Darkseekers' Retreat",
    "Gahaz Bandit's Lair": "Gahaz Bandits' Lair",
    "Gyfin Rhasia Temple": "Gyfin Rhasia Temple (Upper)",
    "Gyfin Rhasia Underground": "Gyfin Rhasia Temple (Underground)",
    "Hermesia Castle": "Hermesia Inner Castle",
    "Hexe Sanctuary": "Hexe Sanctuary [Elvia]",
    "Nymphamare Castle": "Nymphamaré Castle",
    "Rhutum Outstation": "Rhutum Outstation [Elvia]",
    "Sherekhan (Day)": "Sherekhan Necropolis (Day)",
    "Sherekhan (Night)": "Sherekhan Necropolis (Night)",
    "Swamp Fogan Habitat": "Swamp Fogans [Elvia]",
    "Swamp Naga Habitat": "Swamp Nagas [Elvia]",
    "Sycraia Abyssal Ruins (Lower)": "Sycraia Ruins Lower Zone",
    "Sycraia Abyssal Ruins (Upper)": "Sycraia Ruins Upper Zone",
    "Unlucky Golden Pig Cave": "Golden Pig Cave",
    "[Elvia] Orzekea": "Orzekea",
}


def table_end(data):
    if data[:4] != b"PABR":
        sys.exit("not a PABR table")
    return struct.unpack_from("<I", data, len(data) - 8)[0]


def read_texts(path):
    """Texts of the two kinds used here, by kind and id."""
    data = zlib.decompress(Path(path).read_bytes()[4:])
    texts, at = {ZONE_NAMES: {}, CHARACTER_NAMES: {}}, 0
    while at < len(data) - 16:
        length, kind, first, second, third, fourth = struct.unpack_from("<IIIHBB", data, at)
        at += 16
        if kind in texts and (second, third, fourth) == (0, 0, 0):
            text = data[at:at + 2 * length].decode("utf-16le", "replace")
            texts[kind][first] = " ".join(text.split())
        at += 2 * length + 4
    return texts


def read_characters(path):
    data = path.read_bytes()
    count = struct.unpack_from("<I", data, 4)[0]
    if (table_end(data) - 8) != count * CHARACTER_ROW:
        sys.exit("charactersimply.bss: the rows no longer have 121 bytes")
    characters = {}
    for at in range(8, 8 + count * CHARACTER_ROW, CHARACTER_ROW):
        if data[at + 0x5E] != 0x15:
            sys.exit("charactersimply.bss: the fixed byte 0x15 is not where it was")
        characters[struct.unpack_from("<I", data, at)[0]] = {
            "kind": data[at + 0x17],
            "hp": struct.unpack_from("<f", data, at + 0x21)[0],
            "rank": data[at + 0x4F],
        }
    return characters


def read_zones(path, names):
    data = path.read_bytes()
    at = 8

    def take(form):
        nonlocal at
        values = struct.unpack_from("<" + form, data, at)
        at += struct.calcsize("<" + form)
        return values

    def take_list(form):
        return take(f"{take('I')[0]}{form}")

    zones = []
    for _ in range(struct.unpack_from("<I", data, 4)[0]):
        key, _tab = take("II")
        take_list("I")  # filter categories
        take("I")  # Korean name
        monsters = take_list("I")
        for form in "IIIIHI":  # quests, sudden quests, drops, tags, regions, titles
            take_list(form)
        cap = take("3fffIffIIB")[8]
        level, name = re.fullmatch(r"Lv\. ?(\d+) (.*)", names[key]).groups()
        zones.append({"name": name, "level": int(level), "monsters": monsters, "cap": cap})
    if at != table_end(data):
        sys.exit("dropuihuntinggroundinfo.bss: the rows do not end where they should")
    return zones


def game_name(name, zones):
    dehkia = re.fullmatch(r"\[Dehkia( II)?\] (.*)", name)
    if dehkia:
        return f"{dehkia[2]} [Dehkia's Lantern{dehkia[1] or ''}]"
    for candidate in (OTHER_NAMES.get(name), name, f"{name} [Elvia]"):
        if candidate in zones:
            return candidate
    return None


def main():
    folder, loc = Path(sys.argv[1]), sys.argv[2]
    texts = read_texts(loc)
    characters = read_characters(folder / "charactersimply.bss")
    zones = read_zones(folder / "dropuihuntinggroundinfo.bss", texts[ZONE_NAMES])
    by_name = {zone["name"]: zone for zone in zones}

    app = json.loads(PARAMETERS.read_text(encoding="utf-8"))["zones"]
    in_app, other_cap, missing = {}, [], []
    for zone in app:
        name = game_name(zone["name"], by_name)
        if name is None:
            missing.append(zone["name"])
            continue
        in_app[name] = zone["name"]
        if by_name[name]["cap"] != zone["cap"]:
            other_cap.append(f"{zone['name']} ({zone['cap']}, game {by_name[name]['cap']})")

    lines = ["| zone in the game | level | zone in the app | rank | monsters |", "|---|---|---|---|---|"]
    for zone in sorted(zones, key=lambda zone: (-zone["level"], zone["name"])):
        ranks = {}
        for monster in zone["monsters"]:
            names = ranks.setdefault(characters[monster]["rank"], [])
            name = texts[CHARACTER_NAMES][monster]
            if name not in names:
                names.append(name)
        for rank in sorted(ranks):
            lines.append(f"| {zone['name']} | {zone['level']} | {in_app.get(zone['name'], '')} "
                         f"| {RANKS[rank]} | {'; '.join(ranks[rank])} |")
    page = PAGE.read_text(encoding="utf-8")
    before, rest = page.split(START)
    PAGE.write_text(before + START + "\n" + "\n".join(lines) + "\n" + END + rest.split(END)[1],
                    encoding="utf-8", newline="\n")

    used = {monster for zone in zones for monster in zone["monsters"]}
    monsters = [character for character in characters.values() if character["kind"] == MONSTER]
    print("characters", len(characters), "| monsters", len(monsters),
          "| with HP 1", sum(monster["hp"] == 1 for monster in monsters))
    print("zones", len(zones), "| their monsters", len(used),
          "| with an HP", sum(characters[monster]["hp"] != 1 for monster in used))
    print("ranks", {RANKS[rank]: count for rank, count in
                    Counter(characters[monster]["rank"] for monster in used).items()})
    print("zones with a boss", sum(any(characters[m]["rank"] == 4 for m in zone["monsters"]) for zone in zones))
    print("app zones", len(app), "| found", len(in_app), "| same cap", len(in_app) - len(other_cap))
    print("other cap:", "; ".join(other_cap))
    print("not found:", "; ".join(missing))


if __name__ == "__main__":
    main()
