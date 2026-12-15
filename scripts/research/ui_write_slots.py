"""Fill the Succession Ninja's cooldown slots and quickslots for UI layout E (test).

What it is for: research, experiment "slot contents" in
docs/research/ui-file/edit-experiments.md. Sets which skill is in which cooldown
slot (`SkillCoolTimeSlot`) and quickslot (`QuickSlotData`) in the Ninja's
per-character file, to match the positions that ui_write_general.py writes.
Slot plan: docs/research/ui-layout/ninja-l2.md, "Slot assignment for the game file".
Skill numbers: BDO Codex ids from docs/research/ninja-succession/skills.md and
skill-list.md (the Ninja's existing slots use the same numbers).

Also writes the input guide: the memo the game shows under a cooldown slot
(`SkillCoolTimeMemo`, keyed by skill, format.md). Text = the input pressed inside
loop L2 (ninja-l2.md, "Input shown on a slot"). Shift is written "^": the Shift
arrow shows garbled when written as UTF-8 and is saved as "??" when typed in
game (format.md). ASCII only. Other memos are kept.

Only the named slot lines and the memo block change; every other byte is kept.
Game must be closed.

How to run (standard library only):
    python scripts/research/ui_write_slots.py            # dry run
    python scripts/research/ui_write_slots.py --write    # back up, then write
"""
import argparse
import datetime
import hashlib
import os
import re
import shutil
import subprocess
import sys

DOCS = os.path.join(os.path.expanduser("~"), "Documents")
DEFAULT_FILE = os.path.join(DOCS, "Black Desert", "UserCache", "942020", "400",
                            "40000000016777253", "gameVariable.xml")  # the Ninja
DEFAULT_BACKUP = os.path.join(DOCS, "bdo-ui-backup")

# SlotNo -> (code, SkillNo). Only slots that change; 0, 2, 4-7, 19 already hold
# the right skill, slot 3 (Ninja Step) is not used by layout E and is kept.
COOLDOWN = {
    1: ("CS", 5321), 8: ("FC", 4720), 9: ("BM", 4704), 10: ("SF", 4715),
    11: ("M", 4711), 12: ("FB", 4721), 13: ("EM", 4723), 14: ("SM", 4722),
    15: ("BH", 4719), 16: ("RR", 4724), 17: ("DF", 4725), 18: ("BO", 3129),
}
# In-game quickslot QS1-QS10 -> (code, SkillNo). File Key = QS - 1 (confirmed by the
# in-game labels, 2026-12-15). Keybinds (KeyboardKey) and Memo are never written:
# they are kept from the slot's line, or from --keybinds-from (decision 0007).
QUICK = {
    1: ("BS", 4707), 2: ("GC", 4038), 3: ("SC", 3116), 4: ("DD", 3107), 5: ("TK", 3105),
    6: ("CC", 1701), 7: ("MC", 4691), 8: ("NS", 1684), 9: ("BJ", 700), 10: ("FC", 4720),
}


# Memo key -> input guide text. Inputs as in the viewer (scripts/research/ninja-ui-layout.html,
# SK and CTXS for L2); flow inputs for BM, BH, DF. Memos are keyed by the game's base
# skill number, not the rank id used in slots: on exit (2026-12-15 17:16) the game
# re-keyed 12 memos written under rank ids to these numbers (edit-experiments.md).
SH = "^"  # Shift (user, 2026-12-15)
MEMOS = {
    2078: "F",                 # Cut Throat (slot id 2078)
    958: SH + "+RMB",          # Fox Claw (4720)
    1654: "LMB",               # Black Moonlight (4704)
    1678: "S+Q",               # Shuriken Flight (4715)
    1675: "Q",                 # Shuriken Malice (4711)
    949: "W+LMB+RMB",          # Fatal Blow (4721)
    1662: "A/D+LMB",           # Shadow Slash (4701)
    977: "LMB+RMB",            # Heart Aiming (6796)
    4723: "A/D+Q",             # Evasive Shuriken Malice (4723)
    962: "S+E",                # Shadow Stomp (3111)
    4724: "S+RMB",             # Red Rain (4724)
    4725: "hold S+RMB",        # Dark Frenzy (4725)
    2811: SH + "+Z",           # Decapitation (2811)
    2756: SH + "+X",           # Moon Dive (2756)
    980: "Space",              # Smokescreen (4722)
    1698: "RMB",               # Beheading the Dead (4719)
    991: SH + "+W+LMB",        # Ghost Greeting (3117)
    1685: SH + "+F",           # Boss Slaughter (3129)
    5321: "S+LMB",             # Crescent Slash (5321)
}


def write_memos(text):
    """Return text with MEMOS merged into the SkillCoolTimeMemo block, sorted by SkillNo."""
    m = re.search(r'<SkillCoolTimeMemo Version="1"/>\r\n|<SkillCoolTimeMemo Version="1">\r\n'
                  r'((?:\t<SkillCoolTimeMemo [^\r\n]*/>\r\n)*)</SkillCoolTimeMemo>\r\n', text)
    if not m:
        sys.exit("Refusing: SkillCoolTimeMemo block not in the tested form")
    memos = {int(n): t for n, t in re.findall(r'SkillNo="(\d+)" Memo="([^"]*)"', m.group(1) or "")}
    for no, t in MEMOS.items():
        if not t.isascii() or '"' in t:
            sys.exit(f"Refusing: memo {t!r} is not plain ASCII")
        memos[no] = t
    lines = "".join(f'\t<SkillCoolTimeMemo SkillNo="{n}" Memo="{memos[n]}"/>\r\n' for n in sorted(memos))
    block = f'<SkillCoolTimeMemo Version="1">\r\n{lines}</SkillCoolTimeMemo>\r\n'
    return text[:m.start()] + block + text[m.end():]


def game_running():
    out = subprocess.run(["tasklist", "/FO", "CSV", "/NH"], capture_output=True, text=True).stdout
    return any("blackdesert" in line.lower() for line in out.splitlines())


def replace_once(text, pattern, new, what):
    hits = list(re.finditer(pattern, text, re.M))
    if len(hits) != 1:
        sys.exit(f"Refusing: {what} found {len(hits)} times")
    m = hits[0]
    return text[:m.start(1)] + new + text[m.end(1):], m.group(1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--file", default=DEFAULT_FILE)
    ap.add_argument("--backup-dir", default=DEFAULT_BACKUP)
    ap.add_argument("--write", action="store_true")
    ap.add_argument("--keybinds-from", help="copy of the file whose KeyboardKey and Memo to keep")
    a = ap.parse_args()
    if game_running():
        sys.exit("Refusing: the game is running. Close it first.")

    raw = open(a.file, "rb").read()
    text = raw.decode("utf-8")  # UTF-8 so a file holding the earlier arrow test still reads
    if text.count('<SkillCoolTimeSlot Version="2">') != 1 or text.count('<QuickSlotData Version="3">') != 1:
        sys.exit("Refusing: block versions differ from the tested file")

    src = open(a.keybinds_from, "rb").read().decode("ascii") if a.keybinds_from else text
    out, log = text, []
    for slot, (code, no) in COOLDOWN.items():
        new = f'<SkillCoolTimeSlot SlotNo="{slot}" SkillNo="{no}"/>'
        out, old = replace_once(out, r'^\t(<SkillCoolTimeSlot SlotNo="%d" SkillNo="\d+"/>)' % slot,
                                new, f"cooldown SlotNo {slot}")
        log.append((f"CD{slot + 1}", code, old, new))
    for qs, (code, no) in QUICK.items():
        key = qs - 1
        keep = re.findall(r'^\t<Quick\w+ Key="%d" [^\r\n]*?(Position="[^"]*" KeyboardKey="\d+"(?: Memo="[^"]*")?)/>'
                          % key, src, re.M)
        if len(keep) != 1:
            sys.exit(f"Refusing: keybind of quickslot Key {key} found {len(keep)} times")
        new = f'<QuickSlotSkillData Key="{key}" SkillNo="{no}" SkillLevel="1" {keep[0]}/>'
        out, old = replace_once(out, r'^\t(<Quick\w+ Key="%d" [^\r\n]*/>)' % key, new, f"quickslot Key {key}")
        log.append((f"QS{qs}", code, old, new))

    out = write_memos(out)
    for label, code, old, new in log:
        print(f"{label:10} {code:3}\n  - {old}\n  + {new}")
    import difflib
    diff = [d for d in difflib.unified_diff(text.splitlines(), out.splitlines(), lineterm="", n=0)
            if d[:1] in "+-" and d[:3] not in ("+++", "---")]
    print("\n".join(d for d in diff if "SkillCoolTimeMemo" in d).encode("ascii", "backslashreplace").decode())
    print(f"\n{len(diff)} lines added or removed.")
    if not a.write:
        print("Dry run. Pass --write to back up and write.")
        return

    stamp = datetime.datetime.now().strftime("%Y%m%d-%H%M%S")
    bdir = os.path.join(a.backup_dir, f"slots-ninja-pre-{stamp}")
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
