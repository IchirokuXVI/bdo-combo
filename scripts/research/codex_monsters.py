"""Download the monster list of BDO Codex: level, HP, DP, evasion (research only).

What it is for: the game's files name the monsters of each hunting zone but do
not hold their HP (docs/research/damage/zone-monsters.md). BDO Codex has an HP
for some of them, from about April 2022: for comparing with other sources, not for
the app (same page). This script asks for its list of monsters, one request, and
keeps the answer as it came.

Run, from any folder (standard library only):
    python scripts/research/codex_monsters.py

--out DIR     where the file goes; default .cache/codex-monsters in the
              repository (not committed)
--again       download the list again even when it is already there

When the site has no list by the name "monsters", the list of every character
is asked for instead, after a pause: two requests at most.

Files written to --out:
    monsters.json   the site's answer, unchanged
    index.json      the address, the time it was read, the number of rows
"""
import argparse
import datetime
import json
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ADDRESSES = [
    "https://bdocodex.com/query.php?a=npcs&type=monsters&l=us",
    "https://bdocodex.com/query.php?a=npcs&l=us",
]
USER_AGENT = "monster-list-reader/1.0 (run by hand, one request)"
PAUSE = 10
# Columns of a row: id, icon, name, level, HP, DP, evasion, XP, skill XP, karma
NAME, LEVEL, HP, DP, EVASION, XP = 2, 3, 4, 5, 6, 7
# Shown at the end, oldest zone first, with the month the zone opened. The newest
# one that has an HP tells how old the site's HP values can be.
EXAMPLES = {
    21917: "Olun's Valley, 2021",
    23403: "Jade Starlight Forest, 2022-04",
    20029: "Olun's Valley [Dehkia], 2023-07",
    21018: "City of the Dead, 2023-08",
    21025: "Darkseekers' Retreat, 2023-11",
    21792: "Yzrahid Highlands, 2024-01",
    28377: "Aetherion Castle, 2025",
    28717: "Event Horizon, 2026",
}


def read_rows(body):
    """The rows of an answer, or None when it is not a list."""
    try:
        rows = json.loads(body.decode("utf-8-sig"))["aaData"]
    except (ValueError, KeyError, TypeError):
        return None
    return rows if isinstance(rows, list) and rows else None


def number(cell):
    """The number of a cell such as 18,574,970 or {"display": ..., "sort_value": ...}."""
    if isinstance(cell, dict):
        cell = cell.get("sort_value", cell.get("display"))
    text = re.sub(r"<[^>]+>|[,\s]", "", str(cell))
    try:
        return float(text)
    except ValueError:
        return 0.0


def text_of(cell):
    return re.sub(r"<[^>]+>", "", str(cell)).strip()


def report(rows):
    with_hp = [row for row in rows if number(row[HP]) > 1]
    print(f"{len(rows)} rows, {len(with_hp)} with an HP above 1")
    by_id = {int(number(row[0])): row for row in rows}
    for monster, where in EXAMPLES.items():
        row = by_id.get(monster)
        if row is None:
            print(f"  {monster} ({where}): not in the list")
        else:
            print(f"  {monster} {text_of(row[NAME])} ({where}): HP {number(row[HP]):,.0f}, "
                  f"DP {number(row[DP]):,.0f}, evasion {number(row[EVASION]):,.0f}, XP {number(row[XP]):,.0f}")


def main():
    parser = argparse.ArgumentParser(description="Download the monster list of BDO Codex.")
    parser.add_argument("--out", type=Path, default=ROOT / ".cache" / "codex-monsters")
    parser.add_argument("--again", action="store_true")
    args = parser.parse_args()

    kept = args.out / "monsters.json"
    if kept.exists() and not args.again:
        print(f"Already there: {kept}")
        report(read_rows(kept.read_bytes()))
        return

    for attempt, address in enumerate(ADDRESSES):
        if attempt:
            time.sleep(PAUSE)
        print(f"Asking for {address}", flush=True)
        request = urllib.request.Request(address, headers={"User-Agent": USER_AGENT})
        try:
            with urllib.request.urlopen(request, timeout=120) as answer:
                body = answer.read()
        except (urllib.error.URLError, OSError) as error:
            sys.exit(f"The site could not be read: {error}. Nothing was kept.")
        rows = read_rows(body)
        if rows is None:
            print(f"  not a list ({len(body)} bytes)")
            continue
        args.out.mkdir(parents=True, exist_ok=True)
        kept.write_bytes(body)
        (args.out / "index.json").write_text(json.dumps({
            "address": address,
            "read": datetime.datetime.now().astimezone().isoformat(timespec="seconds"),
            "rows": len(rows),
        }, indent=2) + "\n", encoding="utf-8")
        print(f"Kept in {kept}")
        report(rows)
        return
    sys.exit("The site gave no list. Nothing was kept.")


if __name__ == "__main__":
    main()
