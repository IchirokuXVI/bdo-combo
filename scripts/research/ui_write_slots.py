"""Fill the Succession Ninja's cooldown slots and quickslots for a built-in UI layout (test).

What it is for: research, experiment "slot contents" in
docs/research/ui-file/edit-experiments.md. Sets which skill is in which cooldown
slot (`SkillCoolTimeSlot`) and quickslot (`QuickSlotData`) in the Ninja's
per-character file, to match the positions that ui_write_general.py writes.
Which skill is in which slot: the layout in docs/research/ui-layout/layouts.json
(default ninja-succession:c1). Every slot of the layout is written,
also those that already hold the skill.
Skill numbers: BDO Codex ids from docs/research/ninja-succession/skills.md and
skill-list.md (the Ninja's existing slots use the same numbers).

Also writes the input guide: the memo the game shows under a cooldown slot
(`SkillCoolTimeMemo`, keyed by skill, format.md). Text = the input pressed inside
the combo: the link's `inputs` for that combo and layout in layouts.json (default
combo C1; for a layout with no link, the layout's own `inputs`) when it names the
skill, otherwise the skill's usual input (USUAL below).
Shift is written "^": the Shift arrow shows garbled when written as UTF-8 and is
saved as "??" when typed in game (format.md). ASCII only. Other memos are kept.

Only the named slot lines and the memo block change; every other byte is kept.
Game must be closed.

How to run (standard library only):
    python scripts/research/ui_write_slots.py            # dry run
    python scripts/research/ui_write_slots.py --write    # back up, then write
Options: --layout ID, --combo ID (combo id in combos.json, for the memo text),
--file PATH, --backup-dir PATH, --keybinds-from PATH.
"""
import argparse
import datetime
import hashlib
import os
import re
import shutil
import subprocess
import sys

import research_data as D

DOCS = os.path.join(os.path.expanduser("~"), "Documents")
DEFAULT_FILE = os.path.join(DOCS, "Black Desert", "UserCache", "942020", "400",
                            "40000000016777253", "gameVariable.xml")  # the Ninja
DEFAULT_BACKUP = os.path.join(DOCS, "bdo-ui-backup")

# Skill data (decision 0008 leaves it in the scripts for now).
# Code -> SkillNo written into a slot: the maximum-rank BDO Codex id (decision 0006).
# CS is Absolute: Crescent Slash (3113). Succession: Crescent Slash (5321) only follows it
# and does not work in a cooldown slot (user, 2026-12-18).
COOLDOWN = {
    "SS": 4701, "CS": 3113, "ST": 3111, "CT": 2078, "HA": 6796, "MD": 2756, "DC": 2811,
    "FC": 4720, "BM": 4704, "SF": 4715, "M": 4711, "FB": 4721, "EM": 4723, "SM": 4722,
    "BH": 4719, "RR": 4724, "DF": 4725, "BO": 3129, "GG": 3117, "NS": 1684, "BS": 4707,
    "GC": 4038,
}
# Code -> SkillNo written into a quickslot. File Key = QS - 1 (confirmed by the
# in-game labels, 2026-12-15). Keybinds (KeyboardKey) and Memo are never written:
# they are kept from the slot's line, or from --keybinds-from (decision 0007).
QUICK = {
    "BS": 4707, "GC": 4038, "SC": 3116, "DD": 3107, "TK": 3105, "CC": 1701, "MC": 4691, "TC": 1670,
    "NS": 1684, "BJ": 700, "BH": 4719, "CT": 2078, "FC": 4720, "M": 4711, "FB": 4721, "SF": 4715, "ST": 3111,
}
# Code -> memo key. Memos are keyed by the game's base skill number, not the rank id
# used in slots: on exit (2026-12-15 17:16) the game re-keyed 12 memos written under
# rank ids to these numbers (edit-experiments.md). CS: the base number of Absolute:
# Crescent Slash is not known, so its rank id is written and the game re-keys it on exit.
MEMO_KEY = {
    "CT": 2078, "FC": 958, "BM": 1654, "SF": 1678, "M": 1675, "FB": 949, "SS": 1662,
    "HA": 977, "EM": 4723, "ST": 962, "RR": 4724, "DF": 4725, "DC": 2811, "MD": 2756,
    "SM": 980, "BH": 1698, "GG": 991, "BO": 1685, "CS": 3113,
}
# Code -> the skill's usual input (skills.md Table 1, BDO Codex tooltips, 2026-12-14),
# used for the memo when the link's `inputs` does not name the skill.
USUAL = {
    "CT": "F", "FC": "Shift+RMB", "BM": "Shift+C", "SF": "S+Q", "M": "Q", "FB": "W+LMB+RMB",
    "SS": "A/D+LMB", "HA": "LMB+RMB", "EM": "A/D+Q", "ST": "S+E", "RR": "S+RMB", "DF": "S+C",
    "DC": "Shift+Z", "MD": "Shift+X", "SM": "Space", "BH": "Shift+E", "GG": "Shift+W+LMB",
    "BO": "Shift+F", "CS": "S+LMB",
}
SH = "^"  # Shift (user, 2026-12-15)


def memos(layout, inputs):
    """Memo key -> input guide text for every cooldown slot of the layout."""
    out = {}
    for s in layout["cd"]:
        code = s["skill"]
        if code in MEMO_KEY:
            out[MEMO_KEY[code]] = inputs.get(code, USUAL[code]).replace("Shift", SH)
    return out


def write_memos(text, MEMOS):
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
    ap.add_argument("--layout", default="ninja-succession:c1", help="layout id in layouts.json")
    ap.add_argument("--combo", default="C1", help="combo id in combos.json whose link gives the memo inputs")
    a = ap.parse_args()
    layout = D.layout(a.layout)
    # A layout with no link to a combo (the freestyle one) takes the inputs of its own strings.
    hits = D.links(D.layout_class(a.layout) + "/" + a.combo, a.layout)
    inputs = hits[0].get("inputs", {}) if hits else layout.get("inputs", {})
    if game_running():
        sys.exit("Refusing: the game is running. Close it first.")

    raw = open(a.file, "rb").read()
    text = raw.decode("utf-8")  # UTF-8 so a file holding the earlier arrow test still reads
    if text.count('<SkillCoolTimeSlot Version="2">') != 1 or text.count('<QuickSlotData Version="3">') != 1:
        sys.exit("Refusing: block versions differ from the tested file")

    src = open(a.keybinds_from, "rb").read().decode("ascii") if a.keybinds_from else text
    out, log = text, []
    for s in layout["cd"]:
        slot, code = s["slot"], s["skill"]
        no = COOLDOWN[code]
        new = f'<SkillCoolTimeSlot SlotNo="{slot}" SkillNo="{no}"/>'
        out, old = replace_once(out, r'^\t(<SkillCoolTimeSlot SlotNo="%d" SkillNo="\d+"/>)' % slot,
                                new, f"cooldown SlotNo {slot}")
        log.append((f"CD{slot + 1}", code, old, new))
    for s in layout["qs"]:
        qs, code = s["slot"], s["skill"]
        no = QUICK[code]
        key = qs - 1
        keep = re.findall(r'^\t<Quick\w+ Key="%d" [^\r\n]*?(Position="[^"]*" KeyboardKey="\d+"(?: Memo="[^"]*")?)/>'
                          % key, src, re.M)
        if len(keep) != 1:
            sys.exit(f"Refusing: keybind of quickslot Key {key} found {len(keep)} times")
        new = f'<QuickSlotSkillData Key="{key}" SkillNo="{no}" SkillLevel="1" {keep[0]}/>'
        out, old = replace_once(out, r'^\t(<Quick\w+ Key="%d" [^\r\n]*/>)' % key, new, f"quickslot Key {key}")
        log.append((f"QS{qs}", code, old, new))

    out = write_memos(out, memos(layout, inputs))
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
