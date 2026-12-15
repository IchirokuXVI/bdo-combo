# Plan 03: Move combos and layouts into one data file each

Written: 2026-12-15. This plan is disposable. Durable results go to
`docs/research/` and `specs/`. Read `AGENTS.md` first.

## Goal

Carry out [decision 0008](../specs/decisions/0008-one-file-for-combos-and-layouts.md)
(`accepted`) for Succession Ninja: every string, combo, loop, layout and
combo–layout link is written once, in `combos.json` or `layouts.json`, and
every script, page and doc reads it from there or names it by id. Retire
`scripts/research/ninja-ui-layout.html`.

When this plan and decision 0008 or 0009 disagree, the decisions win. Stop
and report.

## Rules for this work

- Do not change any result. The same inputs must give the same times, DPS
  and positions after the move as before. Steps 1 and 9 check this.
- Do not settle a disagreement between two copies yourself. When two
  copies of a combo, string or layout differ, write both down under
  "Conflicts" in the report and ask the user which one is right. Until then
  the spec's copy is the one used.
- Standard library only. Python reads JSON with `json`; pages get the data
  embedded at build time.
- Skill data (damage, frames, cooldowns, link pairs, usual inputs, BDO Codex
  skill numbers) is out of scope. It stays where it is now, as decision 0008
  says.
- Do not write to the game files. `ui_write_general.py` and
  `ui_write_slots.py` are only run as dry runs.

## Inputs

| What | Where it is now |
|---|---|
| Openers OP1–OP3, strings ST01–ST15 | `specs/ninja-succession-strings.md` ("Openers", "Strings"); `ninja_combo_search.py` lines 128 and 143 (openers only); `ninja-combo-builder.html` `STR` (also ST16, ST17, which are not in the spec, and no ST08, ST09, ST14, ST15) |
| Combos C1, C1b, C2, C3, C4, E1 | `specs/ninja-succession-strings.md` ("C1", "Other combos found", "Easy on the fingers"); `ninja_combo_search.py` `show(...)`; `ninja_easy_search.py` line 172; `ninja-combo-builder.html` (C1 written with different string ids: see Conflicts) |
| Loops L1, L2, EL | `specs/ninja-succession-strings.md` ("Orders", "Easy on the fingers"); `ninja_loop_search.py`; `ninja_easy_search.py`; `ui_layout_timeline.py` (`L2`); `ninja-combo-builder.html` |
| Community combos B1–B4 | `docs/research/ninja-succession/combos.md`; B1 also in `ninja-combo-builder.html` with the player's measured times (`frame-measurements.md`) |
| Layout E for L2 | `docs/research/ui-layout/ninja-l2.md` ("Positions (layout E)", "Slot assignment for the game file"); `bdo-layout-manager.src.html` `BUILTIN` `n:l2`; `ui_write_general.py` `SLOTS`; `ui_write_slots.py` `COOLDOWN`, `QUICK`, `MEMOS` |
| Layouts for C1 and C4 | `docs/research/ui-layout/ninja-c1.md`, `ninja-c4.md` ("Positions", "Slot assignment for the game file"); `BUILTIN` `n:c1`, `n:c4` |
| Layouts A and D for L2 | `docs/research/ui-layout/ninja-l2.md` ("Layout A", "Layout D"); `ninja-ui-layout.html` `LAYOUTS`, `SEQROWS` only |
| Timelines | `bdo-layout-manager.src.html` `TL_L2`, `TL_C1`, `TL_C4` (pasted output of `ui_layout_timeline.py` and `ninja_combo_search.evaluate`) |

Known conflict, already found: the spec builds C1 from
`OP1, ST03, ST04, ST08, ST09, ST06 + ST07, ST10, ST01`; the builder from
`OP1 ST03 ST04 GC SF M ST ST07 ST10 ST01`. Expand both to codes and compare
with `BH1 M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM` (the
code sequence in `ninja_combo_search.py`). Report the result either way.

## Steps

### 1. Record the current results

Before changing anything, save to the scratchpad (not the repository):

- the full output of `python ninja_combo_search.py`,
  `python ninja_loop_search.py`, `python ninja_easy_search.py` with the
  arguments their headers list as the default runs, and
  `python ui_layout_timeline.py --json`;
- the dry-run output of `ui_write_general.py` and `ui_write_slots.py`;
- `TL_L2`, `TL_C1`, `TL_C4` and `BUILTIN` from
  `bdo-layout-manager.src.html`.

Run each script from `scripts/research/`. If a run takes more than a few
minutes, note which and use a shorter documented option for both the
before and after runs.

### 2. Write `docs/research/ninja-succession/combos.json`

Shape: decision 0008, points 1, 2 and 5. Top level:

```json
{
  "checked": "2026-12-15",
  "region": "NA/EU",
  "patch": "live as of 2026-12-15",
  "skills": {"BH1": {"name": "Prime: Beheading the Dead, first hit", "row": "T.."}},
  "combos": []
}
```

- `skills`: every code used in any sequence, with its name and its row id
  in `skills.md`. Codes as in `ninja_combo_search.py`.
- `combos`, in this order: openers and strings (`kind: "string"`), combos
  (`kind: "combo"`), loops (`kind: "loop"`), community combos.
- Every `seq` is skill codes only, `~` as in the strings spec. `strings`
  lists string ids for display only.
- ST16 and ST17 exist only in the builder. Do not add them to the file or
  the spec. List them in the report and ask the user.
- Community combos: B1–B4 get an entry if `combos.md` gives their order.
  A1's order is `unverified` and A2 has no skill list, so neither gets an
  entry; their tables stay in `combos.md`.
- B1's measured frame counts go in its `times` field, with
  `frame-measurements.md` as the source.
- No times, DPS or start times anywhere in the file (point 3). Published
  figures from a source go in `published`.

### 3. Write `docs/research/ui-layout/layouts.json`

Shape: decision 0008, points 6 and 7. Top level: `checked`, `region`,
`patch`, `layouts`, `links`.

| layout id | from | link to | notes |
|---|---|---|---|
| `ninja-succession:l2-e` | `BUILTIN` `n:l2`, checked against `ui_write_general.py` `SLOTS` and `ninja-l2.md` | `ninja-succession/L2` | the layout written to the game on 2026-12-15 |
| `ninja-succession:c1` | `BUILTIN` `n:c1`, checked against `ninja-c1.md` | `ninja-succession/C1` | |
| `ninja-succession:c4` | `BUILTIN` `n:c4`, checked against `ninja-c4.md` | `ninja-succession/C4` | |
| `ninja-succession:l2-a` | `ninja-ui-layout.html` `LAYOUTS.spare` and `ninja-l2.md` "Positions (layout A)" | `ninja-succession/L2` | needs slot numbers: reuse layout E's number for the same skill |
| `ninja-succession:l2-d` | `ninja-ui-layout.html` `SEQROWS` and `ninja-l2.md` "Layout D" | `ninja-succession/L2` | same slot rule; D's empty cells are not slots and are left out |

- A layout's slots hold `slot`, `skill`, `dx`, `dy` only.
- Each link holds `combo`, `layout`, `inputs` (from `BUILTIN` `ctx`) and
  `steps` (from the step lists in `BUILTIN`, keyed `cd<n>` / `qs<n>`).
- Every link's combo and layout must exist. Every step number must be a
  step of that combo whose skill matches the slot's skill.
- Positions that differ between the page, the script and the doc are
  conflicts (rules above).

### 4. One loader for Python

Add `scripts/research/research_data.py`: loads both files, checks the
cross-references in step 3 and the codes against `skills`, and returns
combos and layouts by id. Running it on its own prints every problem it
finds and exits non-zero if there are any. Header as `AGENTS.md` asks.

### 5. Make the Python scripts read the files

| Script | Change |
|---|---|
| `ninja_combo_search.py` | Openers and the combos it shows come from `combos.json`. `--seq` stays. Add `--table ID` that prints a combo's step table in the markdown format of the spec's C1 table, and `--strings` that prints the "Openers" and "Strings" tables |
| `ninja_loop_search.py` | Loops by id from the file |
| `ninja_easy_search.py` | Its default start sequences (C1, L2) by id from the file |
| `ui_layout_timeline.py` | Takes a combo id (default `L2`). Its header no longer names `ninja-ui-layout.html` |
| `ui_write_general.py` | `--layout ID` (default `ninja-succession:l2-e`); slots and positions from the file. `SLOTS` is removed |
| `ui_write_slots.py` | `--layout ID` and `--combo ID` (defaults: layout E, L2); which skill is in which slot from the layout. `COOLDOWN` and `QUICK` keep only the code → BDO Codex skill number map (skill data). Memo text: the link's `inputs` first, then the script's own usual-input table |

### 6. Build the pages from the files

- `build_layout_manager.py`: embed `layouts.json` and the combos the links
  name, and the timelines computed by the step 5 scripts at build time.
  `BUILTIN`, `TL_L2`, `TL_C1`, `TL_C4` are removed from
  `bdo-layout-manager.src.html`; the page builds its list from the embedded
  data. Old built-in ids saved in the browser (`n:l2`, `n:c1`, `n:c4`) are
  mapped to the new ids when read. Add layouts A and D to its list.
- The combo builder gets the same treatment: rename
  `ninja-combo-builder.html` to `ninja-combo-builder.src.html`, add
  `build_combo_builder.py`, and embed `combos.json`. `STR` and the ready
  combo list are removed from the page. Skill tables (`SK`, `GEN`, pairs)
  stay.
- Saved designs: the manager writes `bdo-layout-design` version 2
  (decision 0008, point 8) and still reads version 1.

### 7. Retire `ninja-ui-layout.html`

Delete it (git keeps its history). Remove or replace every mention:
`docs/research/ui-layout/ninja-l2.md` (line 14), `ninja-c1.md` (line 7),
`bdo-layout-manager.src.html` (lines 17 and 337),
`ui_layout_timeline.py` (line 7), `ui_write_slots.py` (line 54). The viewer
named in each doc becomes `bdo-layout-manager.html`. Check with a search
for `ninja-ui-layout` that only plans mention it.

### 8. Point the docs at the files

- `specs/ninja-succession-strings.md`: the "Openers" and "Strings" tables
  and the C1 step table are replaced by the output of
  `ninja_combo_search.py --strings` and `--table C1`, with the command named
  above each table. "Other combos found", "Easy on the fingers" and
  "Orders" name combos by id and link to `combos.json`; their result columns
  (time, DPS, key changes) stay, as script output. The rules about strings
  stay in the spec (decision 0008, point 1).
- `docs/research/ninja-succession/combos.md`: B1–B4 name their entry in
  `combos.json`. Their step tables with sourced numbers stay; A1 and A2 stay
  as they are.
- `docs/research/ui-layout/ninja-l2.md`, `ninja-c1.md`, `ninja-c4.md`:
  "Positions" and "Slot assignment for the game file" tables are replaced
  by the layout id, the link and a pointer to `layouts.json`. The reasoning
  (placement rules, blocks, open questions) stays.
- `docs/research/README.md`: list the two JSON files.
- `specs/product.md` and `specs/README.md`: change only if a line there is
  now wrong.

### 9. Check

1. `python research_data.py` reports no problems.
2. Rerun everything from step 1 and compare with the saved output. The only
   allowed differences are in text that names files or ids. Any change in a
   time, DPS, position or slot is a bug, or a conflict to report.
3. Rebuild both pages. Open each in the built-in browser:
   - Manager: layouts E, C1, C4, A and D load; Play runs L2 and C1.
   - Builder: every ready combo loads and shows the same time and DPS as
     before.
4. No hand-typed copy of a sequence is left. Search the repository for the
   C1 and L2 code sequences and for the openers' codes; only
   `combos.json`, plans and script output in docs may match.

## Output

| What | Where |
|---|---|
| `combos.json` | `docs/research/ninja-succession/` |
| `layouts.json` | `docs/research/ui-layout/` |
| `research_data.py`, `build_combo_builder.py`, `ninja-combo-builder.src.html` | `scripts/research/` |
| Changed scripts, pages and docs | as listed in steps 5 to 8 |
| Report | `plans/03-findings.md`: conflicts found and how each was settled (or that it waits for the user), the step 9 results, anything left undone |

## Done when

- Every check in step 9 passes.
- Every conflict is either settled by the user or listed as waiting in the
  report.
- `ninja-ui-layout.html` is gone and nothing but plans mentions it.
- No spec or research file is stale (`AGENTS.md`, "Update in the same
  change").
