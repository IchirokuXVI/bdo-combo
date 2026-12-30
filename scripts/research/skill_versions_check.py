"""Find the skills the app leaves out of a class because its list has another number of the same skill.

What it is for: docs/research/game-files/succession-numbers.md and decision 0089. The app lists the skills of a class from
skill-classes.json (`classSkills` of src/data/skillVersions.ts), and can use a skill only when the game-skills.json of
the spec has its number. This prints, for every Succession spec, each skill with damage and a start that the app does not
list, with the number listed in its place and what the game's skill table says of the two. With --trial it also writes a
copy of skill-classes.json changed by the rule, for `combo_compare.mjs --table`. With --write it writes the changes themselves to
docs/research/skill-versions.json, which skill_classes.py applies to its table and the app reads for the old numbers in saved items.

    python scripts/research/skill_classes.py --by-name --out <by-name.json>
    python scripts/research/skill_versions_check.py <tables.pickle> --table <by-name.json> --write
    python scripts/research/skill_classes.py

--table is the table joined by names alone, before the rule. Without it the table of the project is read, where the lists are empty but for
the skills left out on purpose: that is the check that no usable skill is missing.
tables.pickle is made by game_files_tables.py. Standard library only. Takes a few seconds; skill_classes.py takes some minutes.
"""

import argparse
import copy
import json
import pickle
import re
import sys
from pathlib import Path

RESEARCH = Path(__file__).resolve().parents[2] / "docs/research"
PRIME, ABSOLUTE = ("Prime:", "Succession:"), "Absolute:"
FORCE_PALM = 3559  # of every class, so skill-classes.json leaves it out by its own rule
# Read by hand (succession-numbers.md, "Missing on purpose"): the app is right to leave these out.
ON_PURPOSE = {
    2378: "a passive: its marks come with other skills",
    5736: "replaced by 5958 Prime: Stamma's Mate IV, same keys and text",
    5775: "replaced by 5970 Prime: Frozen Earth, same text",
    5796: "replaced by 5964 Prime: Fianchetto III, same keys and text",
    5802: "replaced by 5969 Prime: Frozen Darkness, same keys",
}


def class_skills(table, name, succession):
    """The rows of `classSkills`, by number, in its order."""
    own = [e for e in table if name in e["classes"] and "top" not in e and not e["name"].startswith("Black Spirit:")]
    prime = lambda e: e["name"].startswith(PRIME)  # noqa: E731
    absolute = lambda e: e["name"].startswith(ABSOLUTE)  # noqa: E731
    bases = [e for e in own if not prime(e) and not absolute(e)]
    numbers, versions, alone = {e["no"] for e in bases}, {}, []
    for e in own:
        if prime(e) or absolute(e):
            of = [n for n in e.get("base", []) if n in numbers]
            for n in of:
                versions.setdefault(n, []).append(e)
            if not of:
                alone.append(e)
    rows = {}
    for e in bases:
        mine = [v for v in versions.get(e["no"], []) if v["no"] not in rows]
        first = next(filter(prime, mine), None)
        second = next(filter(absolute, mine), None)
        awakening = e.get("spec") == "Awakening"
        pick = (first or (None if awakening else second or e)) if succession else (e if awakening else second or e)
        if pick:
            rows.setdefault(pick["no"], pick)
    for e in alone:
        if absolute(e) or succession:
            rows.setdefault(e["no"], e)
    # Archer, Scholar, Shai and Wukong have one spec, and nothing listed there is replaced.
    return {n: e for n, e in rows.items() if name not in e.get("replaced", {}).get("Succession" if succession else "Awakening", {})}


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def listed(table, file, succession):
    """What the app offers: `class_skills` without the skills the file ignores."""
    rows = class_skills(table, file["class"], succession)
    return {file["ignored"][str(n)].get("use") if str(n) in file["ignored"] else n for n in rows} - {None}


def write(table, changed, points_to, tables, checked, args):
    """The changes as skill-versions.json."""
    if not any("top" in changed[e["no"]] and "top" not in e for e in table):
        sys.exit("Nothing to write: give --table the table of skill_classes.py --by-name.")
    pointed = {points_to(n) for n, rank in tables["skills"] if rank == 1}
    versions, base, twins = {}, {}, {}
    for old in table:
        new = changed[old["no"]]
        if new.get("top") != old.get("top") and "top" not in old:
            versions[old["no"]] = {"of": new["top"], **({} if old["no"] in pointed else {"gone": True})}
        elif new.get("base") != old.get("base"):
            base[old["no"]] = new.get("base", [])
        for name in set(old["classes"]) - set(new["classes"]):
            twins.setdefault(name, {})[old["no"]] = next(e["no"] for e in table if e["name"] == old["name"] and e["no"] != old["no"] and name in e["classes"])
    lines = lambda rows: "{\n" + ",\n".join(f'  "{k}": {json.dumps(v)}' for k, v in rows.items()) + "\n }"  # noqa: E731
    head = {"checked": checked, "region": "NA/EU", "patch": "client 3561", "source": "computed: scripts/research/skill_versions_check.py, from the game's skill table (client 3561) and skill-classes.json"}
    text = "{\n" + "".join(f' "{k}": {json.dumps(v)},\n' for k, v in head.items())
    text += f' "versions": {lines(versions)},\n "base": {lines(base)},\n "twins": {lines(twins)}\n}}\n'
    (RESEARCH / "skill-versions.json").write_text(text, encoding="utf-8", newline="\n")
    print("wrote skill-versions.json:", len(versions), "versions,", len(base), "bases,", sum(map(len, twins.values())), "twins")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser()
    p.add_argument("tables")
    p.add_argument("--table", default=str(RESEARCH / "skill-classes.json"))
    p.add_argument("--trial")
    p.add_argument("--write", action="store_true")
    args = p.parse_args()
    tables = pickle.loads(Path(args.tables).read_bytes())
    game = tables["skills"]
    points_to = lambda n: game[n, 1]["link_tooltip"] >> 16 if (n, 1) in game else 0  # noqa: E731
    keys = lambda n: tables["keys"].get(n, "")  # noqa: E731
    whole = read(Path(args.table))
    table = whole["skills"]
    by_no = {e["no"]: e for e in table}
    trial = copy.deepcopy(whole)
    changed = {e["no"]: e for e in trial["skills"]}
    files = {f.parent.name: read(f) for f in sorted(RESEARCH.glob("*/game-skills.json"))}

    print("| spec | in the data | listed in its place | kind |\n|---|---|---|---|")
    count = {}
    for spec, file in files.items():
        if not spec.endswith("-succession"):
            continue
        rows, skills = listed(table, file, True), {int(n): s for n, s in file["skills"].items()}
        usable = {n for n, s in skills.items() if s["damage"] and s["starts"] and n in by_no}
        family = lambda n: {n, *by_no[n].get("base", [])}  # noqa: E731
        for n in sorted(set(skills) & set(by_no)):
            near = [m for m in rows if m not in skills and by_no[m]["name"].startswith(PRIME + (ABSOLUTE,))
                    and (m == points_to(n) or by_no[m]["name"] == by_no[n]["name"] or family(n) & set(by_no[m].get("base", [])))]
            if n not in ON_PURPOSE and points_to(n) in changed and by_no[points_to(n)]["name"].startswith("Succession:"):
                changed[points_to(n)]["top"] = n
                changed[points_to(n)].pop("base", None)
            named = [m for m in near if by_no[m]["name"].startswith("Succession:")]
            version = next((m for m in named if m == points_to(n)), None)
            gone = next((m for m in named if not any(points_to(k) == m for k in skills) and "Passive" not in keys(m)), None)
            passive = next((m for m in near if keys(m).strip() == "Passive"), None)
            twin = next((m for m in near if by_no[m]["name"] == by_no[n]["name"]), None)
            if n in ON_PURPOSE:
                if n not in rows:
                    other = points_to(n) if points_to(n) in rows else next((m for m in rows if by_no[m]["name"].startswith("Prime:") and set(by_no[m].get("base", [])) & family(n)), None)
                    kind = "on purpose: " + ON_PURPOSE[n]
                    print(f"| {spec} | {n} {skills[n]['name']} | {other} {by_no[other]['name']} | {kind} |")
                    count["on purpose"] = count.get("on purpose", 0) + 1
                continue
            if twin:
                kind, m = "the number of another class", twin
                changed[m]["classes"] = [c for c in changed[m]["classes"] if c != file["class"]]
            elif version or gone:
                kind, m = ("Succession version", version) if version else ("Succession version no longer in the game", gone)
                changed[m]["top"] = n
                changed[m].pop("base", None)
            elif n in usable - rows:
                kind, m = ("passive of the same name", passive) if passive else ("old Absolute of another skill", next(iter(near), None))
            else:
                continue
            if n not in rows:
                # No other version has this skill as its base, and one with several bases does not have the one this
                # skill asks for in the game.
                asked = {b for b in by_no[n].get("base", []) if any(b == k for k, _ in game[n, 1]["needs"])}
                if asked:
                    changed[n]["base"] = sorted(asked)
                for e in changed.values():
                    mine = {n} | (asked if len(e.get("base", [])) > 1 else set())
                    if e["no"] != n and mine & set(e.get("base", [])):
                        e["base"] = [b for b in e["base"] if b not in mine]
                        if not e["base"]:
                            del e["base"]
            use = "" if n in usable else ", no damage or no start"
            both = ", listed twice" if n in rows else ""
            print(f"| {spec} | {n} {skills[n]['name']} | {f'{m} ' + by_no[m]['name'] if m else '-'} | {kind}{use}{both} |")
            key = kind + (use or both)
            count[key] = count.get(key, 0) + 1
    print("\n", count)

    print("\nAfter the change:")
    for spec, file in files.items():
        succession = spec.endswith("-succession")
        before, after = listed(table, file, succession), listed(trial["skills"], file, succession)
        left = [n for n, s in file["skills"].items() if s["damage"] and s["starts"] and int(n) not in after and int(n) != FORCE_PALM]
        if succession and [n for n in left if int(n) not in ON_PURPOSE]:
            print("  STILL MISSING", spec, left)
        if lost := [n for n in before - after if str(n) in file["skills"]]:
            print("  LOST", spec, lost)
        if not succession and before != after:
            print("  not Succession, changed:", spec, "new", sorted(after - before), "gone", sorted(before - after))
        if not succession and left:
            print("  not Succession, still missing:", spec, left)
    if args.write:
        write(table, changed, points_to, tables, max(f["checked"] for f in files.values()), args)
    if args.trial:
        Path(args.trial).write_text(json.dumps(trial, ensure_ascii=False), encoding="utf-8")


main()
