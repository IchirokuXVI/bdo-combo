# 0031: The app computes DPS in TypeScript, from one skill data file

Status: accepted
Date: 2026-12-18
Decided by: project owner

## Context

A card on Browse shows a combo's DPS and duration, and the combo page and
the combo builder will show more. `combos.json` holds inputs only
([decision 0008](0008-one-file-for-combos-and-layouts.md), point 3), so the
numbers must be computed. Today only the Python research scripts compute
them, and the skill data they use (damage, cooldowns, frame times, link
rules, buff values) is typed inside `ninja_combo_search.py` and again in
the research combo builder page. Decision 0008 left that copy problem "to a
later decision". The app has no backend
([decision 0024](0024-this-repository-is-the-frontend.md)), so it cannot
run Python.

## Decision

1. The app computes times, damage and DPS in its own TypeScript code,
   following [dps-method.md](../dps-method.md). The Python scripts stay as
   research tools.
2. The skill data of a class and spec is written once, in
   `docs/research/<class-spec>/skills.json`, beside its `combos.json`. The
   Python scripts and the app both read it. Neither holds skill data of its
   own.
3. The file holds inputs only, as decision 0008 asks: what a tooltip, a
   source, a measurement or the owner gave. Skill damage, counted frames and
   every combo result are computed from it.
4. `research_data.py` loads and checks it, like the other two files.
5. Its full field list goes in
   [research-data-files.md](../research-data-files.md) when the file is
   written. Worked example (part of Succession Ninja):

   ```json
   {
    "checked": "2026-12-18",
    "region": "NA/EU",
    "patch": "live as of 2026-12-18",
    "skills": {
     "BM": {"hits": [[2535, 1], [8449, 3]], "crit_bonus": 0.5, "cooldown": 10,
            "input": "Shift + C", "frames": 37, "whole": 57.4,
            "after": ["FC", "BH", "SS", "SM"]},
     "EM": {"hits": [[4590, 2]], "crit_bonus": 1, "cooldown": 7,
            "input": "A/D + Q", "frames": 30, "end": 24},
     "MD": {"hits": [[9333, 2]], "crit_bonus": 0.5, "cooldown": 12,
            "input": "Shift + X", "frames": null, "whole": 56.9}
    },
    "times": [
     {"skill": "M", "next": "EM", "frames": 3},
     {"skill": "MD", "next": "SM", "frames": 38}
    ],
    "pairs": {
     "strong": ["FC BM", "BM GC"],
     "weak": ["BM FC"],
     "any_after": ["SM"]
    },
    "effects": [
     {"code": "AS", "name": "Attack speed +15%", "by": ["SS", "GC"],
      "seconds": 10, "bonus": 0.07, "bonus_source": "user, 2026-12-16, unverified"}
    ]
   }
   ```

   | field | values |
   |---|---|
   | `skills` | skill code (a code of `combos.json`) → its data. A skill with no entry has no damage and no time |
   | `hits` | `[percent, count]` for each hit the method counts, PvE (Fox Claw: attack 2 only; Shadow Slash: 1 hit) |
   | `crit_bonus` | the skill's own Critical Hit Rate bonus, 0 to 1 |
   | `cooldown` | seconds, or `null` when unverified. A part of a skill (`of` in `combos.json`) uses that skill's cooldown |
   | `input` | the usual input, as specs print it |
   | `frames` | best frames before "anything else", or `null` when the skill has no such time |
   | `whole` | best frames of the skill played in full, when measured |
   | `end` | best frames as the last skill of a combo, when it differs and no `whole` is measured |
   | `after` | the skills it may directly follow; left out when any |
   | `times` | best frames of a skill before a named follower |
   | `pairs` | links seen in footage: `strong`, `weak`, and skills any skill may follow |
   | `effects` | the effects that carry a damage bonus: who applies each, how long, and the bonus |

   All frames are best frames at 60 per second, at the attack speed of
   `dps-method.md`. The margin is not in the file.

## Alternatives considered

- A TypeScript copy of the tables in `src/data/`, the scripts keeping
  theirs: less work now, but two copies of every number, and a time fixed in
  one would not reach the other. The Python results could no longer be
  trusted as a check on the app.
- Results computed by the Python scripts and stored in a file the app
  reads: the app could not compute a combo the user builds or edits, and
  decision 0008 keeps results out of the data files.
- Skill data inside the `skills` section of `combos.json`: one file would
  mix what a combo is with how long a skill takes, and every timing change
  would touch the combos file.
- Running the Python code in the browser: a large download for a few
  formulas.

## Consequences

- `ninja_combo_search.py` (and through it `ninja_loop_search.py`,
  `ninja_easy_search.py` and `build_combo_builder.py`) must be changed to
  read the file. Its output must not change: the tables in
  `ninja-succession-strings.md` are the check.
- The research combo builder page keeps its own copy of the times until
  the app's combo builder replaces it. It already takes the buff values
  from the script.
- A new class needs a `skills.json` before the app shows a DPS for it.
  Without one its combos still work, with no numbers
  ([decision 0027](0027-combos-and-layouts-without-skill-data.md)).
- The file sits in `docs/research/` with `combos.json`. Decision 0008 says
  the data files move into the app's data folder at some point; that move
  is not part of this decision.
- The code follows `dps-method.md` and `ninja-succession-timings.md`, both
  accepted by the owner on 2026-12-18.
