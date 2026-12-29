"""Check one spec's data file and write its page.

    python game_files_report.py <cache folder> <repository> <class-spec> <output .md>

For example agent-awakening. Reads docs/research/game-files/<class-spec>.json
(game_files_class.py), compares it with the spec's skill-tooltips.json and
with skill-classes.json, tests the time rule on the class's file, and writes
the page that goes beside the data file. A difference has the reason found
for it in differences.json of the same folder, a reason this script knows (see
KNOWN), or "unexplained". Prints one row for the coverage table.
"""

import collections
import json
import pickle
import re
import sys
from pathlib import Path

import game_files_lib
from game_files_lib import CLASS_FILES, Chart, hits, is_attack, plain, ways_out
from game_files_timing_check import stored_lengths
from game_files_tooltips import compare, key

cache, repo, spec_name = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
folder = repo / "docs/research/game-files"
data = json.loads((Path(sys.argv[5]) if len(sys.argv) > 5 else folder / f"{spec_name}.json").read_text("utf-8"))
spec, skills = next(iter(data["specs"].items()))
called = data.get("called", {}).get(spec, {})
tables = pickle.loads((cache / "tables.pickle").read_bytes())
number = next(c for c, name in ((c, tables["text"].get((21, c, 0, 0, 0))) for c in CLASS_FILES) if name == data["class"])
known = json.loads((folder / "differences.json").read_text("utf-8")) if (folder / "differences.json").exists() else {}
name_of = lambda n: plain(tables["text"].get((10, int(n), 0, 0, 0)))  # noqa: E731
listed = {n for part in ("combat", "awakening", "enhanced") for _, ranks in tables["windows"].get((number, part), []) for n in ranks}
chart = Chart(cache, data["file"])
main = [p for p in chart.pieces if p.package == chart.main]
damaging = {n: d for n, d in skills.items() if d["tooltip_hits"]}


def reason(n, what, text=""):
    """Reason kept for a difference: by skill number and kind, or one that holds for every class."""
    twins = [m for m in {**skills, **ours} if n and m != n and re.sub(" [IVX]+$", "", name_of(m)) == re.sub(" [IVX]+$", "", name_of(n))]
    if what == "damage only here" and any(m in ours for m in twins):
        return f"one of two skills of this name; ours has only {', '.join(m for m in twins if m in ours)}"
    if what == "damage only here" and n in forms and forms[n] in ours:
        return f"ours has the tooltip of its Succession version, {forms[n]}"
    if what == "damage only in ours" and n in called:
        return "no key starts it: " + ", ".join(name_of(m) for m in called[n]["called_by"]) + " " + ("does" if len(called[n]["called_by"]) == 1 else "do") + "; in the data under `called`, hits " + called[n]["hits_check"].lower()
    if what == "damage only in ours" and "damage_without_hits" in skills.get(n, {}):
        return "its tooltip line gives no number of hits; in the data as `damage_without_hits`"
    if what == "damage only in ours" and f"{n} {what}" not in known.get(spec_name, {}):
        versions = [(m, v) for m, d in skills.items() for k, v in d.get("versions", {}).items() if k == n]
        if versions:
            m, v = versions[0]
            return f"the stronger version of {m} {name_of(m)}, in the data under its `versions`; hits found: " + ", ".join(f"{p}%: {' or '.join(map(str, x)) or 'none'}" for p, x in v["hits_found"].items())
        row, own = tables["skills"][int(n), 1], sum(h["skill"] == int(n) and is_attack(h) for p in main for h in hits(p))
        if int(n) not in listed:
            return "in no skill window of the game, and no key starts it; " + (f"{own} attacks of other skills' pieces have its number" if own else "no attack in the class's file has its number")
        if not row["action"] and n not in skills or not skills.get(n, {}).get("starts"):
            return "no way in the class's file starts it; " + (f"{own} attacks of other skills' pieces have its number" if own else "no attack there has its number, so only its tooltip is known")
    if what == "only in ours" and re.fullmatch("UNKNOWN", text):
        return "the skill is not in use, and its text in the game is the word UNKNOWN"
    return known.get(spec_name, {}).get(f"{n} {what}") or known.get("every class", {}).get(f"{n} {what}") or "**unexplained**"


# 1. Tooltips saved for this spec.
saved_file = json.loads((repo / f"docs/research/{spec_name}/skill-tooltips.json").read_text("utf-8"))
# A skill with a Succession version has that one's tooltip there, under its own number and name (decision 0089).
forms = {str(v["of"]): n for n, v in json.loads((repo / "docs/research/skill-versions.json").read_text("utf-8"))["versions"].items() if "gone" not in v}
named = {str(s["no"]): s["name"] for s in json.loads((repo / "docs/research/skill-classes.json").read_text("utf-8"))["skills"]}
ours = {}
for n, skill in saved_file["skills"].items():
    form = forms[n] if spec == "succession" and int(forms.get(n, 0)) in skill.get("ranks", []) else n
    ours[form] = {**skill, "name": named[form]}
count, notes = compare(tables, ours)
differences, spaced = [], collections.Counter()
for n, name, what, text in notes:
    if what in ("only in ours", "only in the game"):
        same = (n, key(text).replace("x", ""))
        if any((n, key(t).replace("x", "")) == same for m, _, w, t in notes if m == n and w != what and w.startswith("only in")):
            spaced["an \"x\" the website dropped"] += what == "only in ours"
            continue
        if re.fullmatch(r"<[^>]+>|\[[^\]]+\]", text.strip()):
            spaced["a heading line, which our script removes"] += 1
            continue
    differences.append((n, name, what, text, reason(n, what, text)))

# 2. Skill lists.
classes = {s["no"]: s for s in json.loads((repo / "docs/research/skill-classes.json").read_text("utf-8"))["skills"]}
agree = {n for n in listed if n in classes and data["class"] in classes[n]["classes"]}
other = {n for n in listed if n in classes} - agree
in_ours = {n for n, s in ours.items() if any(d.get("percent") for d in s.get("damage", []))}
missing_here = sorted((n for n in in_ours if n not in damaging), key=int)
missing_there = [n for n in damaging if n not in ours]
later = {}
for n in missing_here:  # an earlier rank or version that this spec replaces
    same = [m for m in skills if re.sub(r"^(Prime|Absolute|Ascension|Core|Succession|Elvia): | [IVX]+$", "", name_of(m)) == re.sub(r"^(Prime|Absolute|Ascension|Core|Succession|Elvia): | [IVX]+$", "", name_of(n)) and m != n]
    later[n] = same[0] if same and not any(n in d.get("versions", {}) for d in skills.values()) else None

# 3. The time rule, and what the ways out hang on.
lengths, differ = stored_lengths(chart)
unnamed, ways = collections.Counter(), 0
for p in main:
    for row in ways_out(p)[1]:
        if not any(c[0] == 25 for c in row[3][1]):
            continue
        ways += 1
        odd = {f"kind {c[0]}" for c in row[3][1] if c[0] not in game_files_lib.KINDS} | {f"word {w}" for w in row[3][0] if w not in game_files_lib.WORDS}
        unnamed.update(odd | ({"any"} if odd else set()))
starts = [(n, k, v) for n, d in damaging.items() for k, v in d["starts"].items()]
pairs = sum(len(v["cuts"]) for _, _, v in starts)
unsure = collections.Counter()
for _, _, v in starts:
    for c in v["cuts"].values():
        if len(c["early"]) > 4:
            unsure[" and ".join(c["early"][4])] += 1
going = sum(any(v["cuts"] for v in d["starts"].values()) or bool(d.get("continues_cuts")) for d in damaging.values())
tally = collections.Counter(d["hits_check"] for d in damaging.values())
explained = sum(v for k, v in tally.items() if not k.startswith("NO"))


def length_of(pieces):
    """Frames at 60 per second with no attack speed bonus, from the data file's own fields."""
    return round(sum(timed(p) for p in pieces))


def timed(p):
    """time_to for a piece of the data file: hits do not pause it, and no speed bonus."""
    at, time, pace, until, slow, slow_until = float(p["start"]), 0.0, p["speed"], None, 1.0, None
    changes = sorted(((max(c["frame"], at), c["frame"], "slow_rate" in c, c.get("speed", c.get("slow_rate")), c.get("seconds", c.get("slow_seconds"))) for c in p.get("changes", [])))
    end, i = p["end"], 0
    while at < end - 1e-9:
        while i < len(changes) and changes[i][0] <= at + 1e-9:
            _, _, is_slow, value, seconds = changes[i]
            if is_slow:
                slow, slow_until = value, time + seconds
            else:
                pace, until = value, time + seconds if seconds else None
            i += 1
        rate = pace * slow * 30
        goal = min(end, changes[i][0] if i < len(changes) else end)
        step = (goal - at) / rate if rate > 0 else 1e9
        stops = [u for u in (until, slow_until) if u is not None and u < time + step - 1e-12]
        if stops:
            at += (min(stops) - time) * rate
            time = min(stops)
        else:
            time, at = time + step, goal
        if until is not None and until <= time + 1e-12:
            pace, until = p["speed"], None
        if slow_until is not None and slow_until <= time + 1e-12:
            slow, slow_until = 1.0, None
    return time * 60


title = f"{data['class']} {spec.capitalize()}"
lines_differ = len([d for d in differences if d[2] != "keys"])
out = [f"# {title} from the game's files", "",
       f"Checked: {data['checked']}. Client {data['client']}, EU install. Region: NA/EU client. `computed` by",
       "[`game_files_class.py`](../../../scripts/research/game_files_class.py), checked and written by",
       "[`game_files_report.py`](../../../scripts/research/game_files_report.py). Data:",
       f"[`{spec_name}.json`]({spec_name}.json). How to read it, and what holds for every class: [`classes.md`](classes.md).", "",
       "**All times are `estimated`** (decision [0049](../../../specs/decisions/0049-times-from-the-game-files.md)): there is no footage of this spec.", "",
       "## Coverage", "", "| | |", "|---|---|",
       f"| active skills | {len(skills)} |", f"| with damage | {len(damaging)} |", f"| hits explained | {explained} |",
       f"| hits not explained | {len(damaging) - explained} |", f"| with ways into other skills | {going} |", f"| starts | {len(starts)} |",
       f"| pairs \"start of A into B\" with a way in | {pairs} |", f"| of them only with a condition that could not be judged | {sum(unsure.values())} |", "",
       "## Checks", "", "| check | result |", "|---|---|",
       f"| skills and ranks in the class's windows, against [`skill-classes.json`](../skill-classes.json) | {len(agree)} the same class, {len(other)} another class, {len(listed) - len(agree) - len(other)} not in ours |",
       f"| names, against [`skill-tooltips.json`](../{spec_name}/skill-tooltips.json) ({saved_file['source']}, {saved_file['checked']}) | {count['name agrees']} of {len(ours)} |",
       f"| cooldowns | {count['cooldown agrees']} of {len(ours)} |",
       f"| tooltip lines | {count['lines in both']} the same; {count['lines only in the game']} only in the game, {count['lines only in ours']} only in ours |",
       f"| key lines | {count['key lines in both']} the same; {count['key lines only in the game']} only in the game, {count['key lines only in ours']} only in ours |",
       f"| skills with damage | {len(set(damaging) & in_ours)} in both; {len(missing_there)} only here, {len(missing_here)} only in ours |",
       "| hits against the tooltip | " + "; ".join(f"{v} {k[0].lower() + k[1:] if not k.startswith('NO') else k.lower()}" for k, v in tally.most_common()) + " |",
       f"| the time rule against the lengths stored in the class's file | {lengths['agree']} of {lengths['agree'] + lengths['agree only in steps'] + lengths['differ']} directly, {lengths['agree only in steps']} more when counted in steps of 1/100 s; {lengths['left out, slow motion']} with slow motion left out |",
       f"| ways into a skill, on foot, with a condition that has no name | {unnamed['any']} of {ways}" + (": " + ", ".join(f"{k} {v}" for k, v in unnamed.most_common() if k != "any") if unnamed["any"] else "") + " |", "",
       "## Differences", ""]
rows = [f"| {n} | {name} | {what} | {text.replace('|', '/')} | {why} |" for n, name, what, text, why in differences]
rows += [f"| {n} | {name_of(n)} | damage only in ours | | " + (f"replaced here by {later[n]} {name_of(later[n])}" if later[n] else (gone_why if (gone_why := data.get("left_out", {}).get(spec, {}).get(str(n), {}).get("why", "")).startswith("replaced by") else reason(n, "damage only in ours"))) + " |" for n in missing_here]
rows += [f"| {n} | {name_of(n)} | damage only here | | " + reason(n, "damage only here") + " |" for n in missing_there]
rows += [f"| {n} | {d['name']} | hits | tooltip " + ", ".join(f"{p:g}% x{h}" for p, h in d["damage"]) + "; found " + "; ".join(f"{p}%: {', '.join(map(str, v)) or 'none'}" for p, v in d.get("hits_found", {}).items()) + f" | {reason(n, 'hits')} |"
         for n, d in damaging.items() if d["hits_check"].startswith("NO")]
rows += [f"| {n} | {d['name']} | hits of {d['form']['name']} | tooltip " + ", ".join(f"{p:g}% x{h}" for p, h in d["form"]["damage"]) + "; found " + "; ".join(f"{p}%: {', '.join(map(str, v)) or 'none'}" for p, v in d["form"]["hits_found"].items()) + f" | {reason(n, 'form')} |"
         for n, d in skills.items() if d.get("form", {}).get("hits_check") in ("not explained", "no attack found")]
if differ:
    rows += [f"| | {len(differ)} pieces | time rule | largest: {max(abs(a - b) for _, a, b in differ):.1f} of 30 per second | {'of the party skill or a film: no skill with damage uses them' if all(re.search('Party|MOVIE', name) for name, _, _ in differ) else reason('', 'time rule')} |"]
out += (["| skill | name | what | values | reason |", "|---|---|---|---|---|", *rows, ""] if rows else ["None.", ""])
if spaced:
    out += ["Left out of the table: " + "; ".join(f"{v} lines that differ by {k}" for k, v in spaced.items() if v) + ".", ""]
if unsure:
    out += ["Conditions that could not be judged, by the pairs that need them: " + "; ".join(f"`{k}` {v}" for k, v in unsure.most_common(12)) + (f"; {len(unsure) - 12} more" if len(unsure) > 12 else "") + ".", ""]
leaps = [f"{n} {d['name']}" for n, d in damaging.items() if any(p.get("lands") for v in d["starts"].values() for p in v["pieces"])]
if leaps:
    out += ["Leaps, taken to land on level ground: " + ", ".join(leaps) + ".", ""]
if called:
    out += ["Skills that no key starts, with the skills that start them: " + "; ".join(f"{n} {d['name']} ({', '.join(f'{p:g}% x{h}' for p, h in d['damage'])}; hits {d['hits_check'].lower()}) by {', '.join(name_of(m) for m in d['called_by']) or 'none found'}" for n, d in called.items()) + ".", ""]
formed = {n: d["form"] for n, d in skills.items() if "form" in d}
if formed:
    out += ["## Succession forms", "", "A \"Succession: ...\" skill that nothing starts: the skill of the same name does its damage.", "",
            "| skill | name | becomes | damage | hits |", "|---|---|---|---|---|",
            *[f"| {n} | {skills[n]['name']} | {f['no']} {f['name']} | " + ", ".join(f"{p:g}% x{h}" for p, h in f["damage"]) + f" | {f['hits_check']} |" for n, f in formed.items()], ""]
for m, x in data.get("passives", {}).items():
    on = [d["name"] for d in skills.values() if any(h["skill"] == int(m) for p in [p for v in d["starts"].values() for p in v["pieces"]] + d.get("continues", []) + d.get("form", {}).get("pieces", []) for h in p.get("passive_hits", []))]
    out += [f"{m} {x['name']} (" + (", ".join(f"{p:g}% x{h}" for p, h in x["damage"]) or "no damage line") + ") adds attacks to: " + ", ".join(on) + ".", ""]
gone, strange = data.get("left_out", {}).get(spec, {}), data.get("attacks_without_skill", {}).get(spec, {})
if gone:
    why = collections.Counter(re.sub(r"^(replaced by|what|a stronger version of) \d.*", "replaced by a later version, or the form or a stronger version of a skill", x["why"]) for x in gone.values())
    out += ["## Left out", "", f"{len(gone)} skills of the class's windows are not used here. All are in `left_out` of the data file, with the reason:", "",
            *[f"- {v}: {k}" for k, v in why.most_common()], ""]
    idle = [f"{n} {x['name']} ({x['why'].split('; ')[-1]})" for n, x in gone.items() if x.get("damage") and x["why"].startswith("nothing starts it")]
    if idle:
        out += ["With damage in the tooltip, but nothing starts them: " + ", ".join(idle) + ".", ""]
if spec == "succession" and data.get("removed"):
    lines = lambda x: ", ".join(f"{p:g}% x{k}" for p, k in x["damage"]) or "no damage"  # noqa: E731
    out += ["Succession versions still in the tables that no skill points to any more, so taken as removed from the game (`removed` in the data file): "
            + ", ".join(f"{m} {x['name']} ({lines(x)})" for m, x in data["removed"].items()) + ".", ""]
rage = [f"{n} {x['name']}" for n, x in strange.items() if x["name"] and x["name"].startswith("Black Spirit")]
strange = {n: x for n, x in strange.items() if f"{n} {x['name']}" not in rage and "other_class" not in x}
if rage:
    out += ["Rage skills (\"Black Spirit: ...\"), not in this data: " + ", ".join(rage) + ".", ""]
if strange:
    out += ["Attacks in the class's file whose number is no skill above: " + ", ".join(f"{n} {x['name']} ({x['attacks']})" for n, x in strange.items()) + ".", ""]
extra = known.get(spec_name, {}).get("notes")
if extra:
    out += ["## Notes", "", *[f"- {x}" for x in extra], ""]
out += ["## Skills with damage", "", "Frames: all pieces of a start played to the end, 60 per second, no attack speed bonus.", "",
        "| skill | name | cooldown | damage | hits | frames of each start |", "|---|---|---|---|---|---|"]
for n, d in damaging.items():
    out.append(f"| {n} | {d['name']} | {d['cooldown']:g} | " + ", ".join(f"{p:g}% x{h}" for p, h in d["damage"]) + f" | {d['hits_check'].lower()} | " + ", ".join(str(length_of(v["pieces"])) for v in d["starts"].values()) + " |")
Path(sys.argv[4]).write_text("\n".join(out) + "\n", encoding="utf-8", newline="\n")
print(f"| [{title}]({spec_name}.md) | {len(skills)} | {len(damaging)} | {explained} | {going} | {pairs} | {sum(unsure.values())} |")
print("unexplained:", sum("**unexplained**" in r for r in rows), "of", len(rows), "differences")
for r in rows:
    if "**unexplained**" in r:
        print("  ", r[:300])
