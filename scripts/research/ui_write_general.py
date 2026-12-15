"""Write UI layout E (loop map, Succession Ninja L2) into the game's general (live) layout.

What it is for: research. Moves the cooldown slots and quickslots used by layout E
(docs/research/ui-layout/ninja-l2.md, "Positions (layout E)") in the live `UIData`
entries of the account file. Presets (`UISettingPreset0/1/2`, `UISettingRevert`)
are never touched. Rules followed: decision 0005 (general replaced, backup first)
and the write rules of decision 0002 (game closed, keep every other byte).
Coordinate rule and slot Index mapping: docs/research/ui-file/format.md.

Which skill goes in which slot (contents are per character and set in game):
see SLOTS below and "Slot assignment for the game file" in ninja-l2.md.

How to run (standard library only), with the game closed:
    python scripts/research/ui_write_general.py            # dry run: print changes
    python scripts/research/ui_write_general.py --write    # back up, then write
Options: --file PATH (account gamevariable.xml), --backup-dir PATH.
"""
import argparse
import datetime
import hashlib
import os
import re
import shutil
import struct
import subprocess
import sys

DOCS = os.path.join(os.path.expanduser("~"), "Documents")
BD = os.path.join(DOCS, "Black Desert")
DEFAULT_FILE = os.path.join(BD, "UserCache", "942020", "gamevariable.xml")
DEFAULT_BACKUP = os.path.join(DOCS, "bdo-ui-backup")

CD_W, CD_H = 50, 50   # cooldown slot, px at UI scale 1.00 (format.md, fitted)
QS_W, QS_H = 50, 65   # quickslot
QS_LABEL_H = 15       # a quickslot draws its key label in the top 15 px and its 50 px
                      # icon below (user screenshot, 2026-12-15), so the box goes 15 px
                      # higher than the cell to put the icon on the 50 px grid
ROW_SPACING = 1.2     # input-guide spacing: every vertical offset from the centre x 1.2,
                      # a 10 px gap between touching rows for the memo text (user, 2026-12-15)
COL_SPACING = 1.24    # every horizontal offset from the centre x 1.24: touching columns
                      # (50 px pitch) get a 12 px gap so memo text does not overlap
                      # (user, 2026-12-15)
CD_INDEXES = list(range(128, 138)) + list(range(148, 158))
QS_INDEXES = list(range(91, 111))

# Layout E: (kind, number, skill code, dx, dy). dx, dy = top-left corner from the
# screen centre (ninja-l2.md, Positions (layout E)).
# kind "cd": number = SlotNo 0-19 (in game CD1-CD20 = SlotNo + 1, unverified).
#   SlotNo kept where the Ninja already has the skill (SS 0, ST 2, CT 4, HA 5,
#   MD 6, DC 7, GG 19); the rest fill empty slots 8-18, and slot 1 (now Block Jump).
#   Every slot not listed is hidden (IsShow false), as decision 0007 says.
# kind "qs": number = in-game quickslot 1-10 (QS1 = file Key 0; the labels shown in
#   game on 2026-12-15 confirmed Key k is QS k + 1). Keybinds are not written.
SLOTS = [
    ("cd", 4, "CT", -450, -275), ("cd", 8, "FC", -450, -225), ("cd", 9, "BM", -450, -175),
    ("cd", 10, "SF", -400, -175), ("cd", 11, "M", -400, -125), ("cd", 12, "FB", -400, -75),
    ("cd", 0, "SS", -350, -25), ("cd", 5, "HA", -450, 25), ("cd", 13, "EM", -400, 25),
    ("cd", 2, "ST", -400, 75), ("cd", 16, "RR", -400, 150), ("cd", 17, "DF", -400, 200),
    ("cd", 7, "DC", -300, -175), ("cd", 6, "MD", -300, -125), ("cd", 14, "SM", -300, -75),
    ("cd", 15, "BH", -300, 75), ("cd", 19, "GG", 250, -75), ("cd", 18, "BO", 250, -25),
    ("cd", 1, "CS", 325, -125),
    ("qs", 1, "BS", -300, -225), ("qs", 2, "GC", -300, 125), ("qs", 3, "SC", 325, -75),
    ("qs", 4, "DD", 325, 0), ("qs", 5, "TK", 325, 50), ("qs", 6, "CC", 250, 25),
    ("qs", 7, "MC", 200, -225), ("qs", 8, "NS", 250, -125), ("qs", 9, "BJ", 250, 75),
    ("qs", 10, "FC", -300, 25),
]


def ui_index(kind, n):
    if kind == "cd":  # format.md: Index = 128 + SlotNo (0-9), 138 + SlotNo (10-19)
        return 128 + n if n < 10 else 138 + n
    key = n - 1       # format.md: Key 0 = Index 100, Key k = 90 + k (1-9)
    return 100 if key == 0 else 90 + key


def f32(x):
    """Format like the game: float32 value, 10 significant digits, no trailing zeros."""
    v = struct.unpack("f", struct.pack("f", x))[0]
    s = "%.10g" % v
    return "0" if v == 0 else s


def entry(kind, n, dx, dy, W, H):
    w, h = (CD_W, CD_H) if kind == "cd" else (QS_W, QS_H)
    left = W // 2 + round(dx * COL_SPACING)
    top = H // 2 + round(dy * ROW_SPACING) - (QS_LABEL_H if kind == "qs" else 0)
    cx, cy = left + w / 2, top + h / 2
    horiz = "Left" if cx < W / 2 else "Right"
    vert = "Top" if cy <= H / 2 else "Bottom"   # nearest corner, as the game's live entries
    px = left if horiz == "Left" else W - left
    py = top if vert == "Top" else H - top
    return {"PendingType": horiz + vert, "PosX": str(px), "PosY": str(py),
            "RelativePosX": f32(cx / W), "RelativePosY": f32(cy / (H + 1))}


def screen():
    opts = {}
    with open(os.path.join(BD, "GameOption.txt"), encoding="ascii", errors="replace") as fh:
        for line in fh:
            if "=" in line:
                k, v = line.split("=", 1)
                opts[k.strip().lower()] = v.strip()
    return int(opts["width"]), int(opts["height"]), float(opts.get("uiscale", "1"))


def game_running():
    out = subprocess.run(["tasklist", "/FO", "CSV", "/NH"], capture_output=True, text=True).stdout
    return any("blackdesert" in line.lower() for line in out.splitlines())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--file", default=DEFAULT_FILE)
    ap.add_argument("--backup-dir", default=DEFAULT_BACKUP)
    ap.add_argument("--write", action="store_true")
    a = ap.parse_args()

    W, H, scale = screen()
    if (W, H, scale) != (3440, 1440, 1.0):
        sys.exit(f"Refusing: tested only on 3440 x 1440 at UI scale 1.00, found {W} x {H} at {scale}")
    if game_running():
        sys.exit("Refusing: the game is running. Close it first (decision 0002).")

    raw = open(a.file, "rb").read()
    text = raw.decode("ascii")
    start = text.index('<UIData Version="2">')
    # The live block ends at the first top-level "</UIData>" after start.
    m_end = re.compile(r"^</UIData>\r$", re.M).search(text, start)
    block = text[start:m_end.end()]

    new_block, changes = block, []
    for kind, n, code, dx, dy in SLOTS:
        idx = ui_index(kind, n)
        pat = re.compile(r'^(\t<UIData Index="%d" [^\r\n]*/>)\r$' % idx, re.M)
        hits = pat.findall(new_block)
        if len(hits) != 1:
            sys.exit(f"Refusing: Index {idx} found {len(hits)} times in the live UIData block")
        old = hits[0]
        vals = entry(kind, n, dx, dy, W, H)
        if kind == "qs":
            vals["IsShow"] = "true"
        line = old
        for k, v in vals.items():
            line, c = re.subn(r'\b%s="[^"]*"' % k, f'{k}="{v}"', line)
            if c != 1:
                sys.exit(f"Refusing: attribute {k} not found once on Index {idx}")
        new_block = new_block.replace(old, line)
        changes.append((kind, n, code, idx, old.strip(), line.strip()))

    used = {ui_index(kind, n) for kind, n, *_ in SLOTS}
    for idx in CD_INDEXES + QS_INDEXES:
        if idx in used:
            continue
        pat = re.compile(r'^(\t<UIData Index="%d" [^\r\n]*/>)\r$' % idx, re.M)
        hits = pat.findall(new_block)
        if len(hits) != 1:
            sys.exit(f"Refusing: Index {idx} found {len(hits)} times in the live UIData block")
        line = re.sub(r'IsShow="[^"]*"', 'IsShow="false"', hits[0])
        if line != hits[0]:
            new_block = new_block.replace(hits[0], line)
            changes.append(("hide", idx, "-", idx, hits[0].strip(), line.strip()))

    for kind, n, code, idx, old, new in changes:
        label = {"cd": f"CD{n + 1}", "qs": f"QS{n}"}.get(kind, "unused")
        print(f"{code:3} {label:10} Index {idx}\n  - {old}\n  + {new}")
    out = text[:start] + new_block + text[m_end.end():]
    diff = sum(1 for x, y in zip(text.split("\r\n"), out.split("\r\n")) if x != y)
    print(f"\n{diff} lines changed, all in the live UIData block; presets untouched.")
    if not a.write:
        print("Dry run. Pass --write to back up and write.")
        return

    stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
    bdir = os.path.join(a.backup_dir, f"layoutE-general-pre-{stamp}")
    os.makedirs(bdir)
    bfile = os.path.join(bdir, os.path.basename(a.file))
    shutil.copy2(a.file, bfile)
    if hashlib.sha256(open(bfile, "rb").read()).digest() != hashlib.sha256(raw).digest():
        sys.exit("Backup does not match the original. Nothing written.")
    if game_running():
        sys.exit("Game started meanwhile. Nothing written.")
    open(a.file, "wb").write(out.encode("ascii"))
    print(f"Backup: {bfile}\nWritten: {a.file}")


if __name__ == "__main__":
    main()
