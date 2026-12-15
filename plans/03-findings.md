# Plan 03 findings: one data file each for combos and layouts

Done 2026-12-15. All changes are uncommitted on `main`.

## What changed

| Item | Now |
|---|---|
| Strings, combos, loops, community orders | `docs/research/ninja-succession/combos.json` |
| Layouts and combo–layout links | `docs/research/ui-layout/layouts.json` |
| Reading and checking both files | `scripts/research/research_data.py` (run it alone to check: prints problems, exit 1 if any) |
| Field reference | `specs/research-data-files.md` (new, in the index) |
| `ninja_combo_search.py` | Openers and strings from the file; `--table ID`, `--frames CODE=N`, `--strings` |
| `ninja_loop_search.py`, `ninja_easy_search.py` | `--check`, `--anneal`, `--rate`, `--start` take a combo id |
| `ui_layout_timeline.py` | Any combo id; loops with waits and single-pass combos |
| `ui_write_general.py`, `ui_write_slots.py` | `--layout ID` (and `--combo ID` for memos); slot tables removed |
| `bdo-layout-manager.src.html` + `build_layout_manager.py` | Built-in layouts generated from the files; old ids `n:*` and their saved positions migrate; saved designs are format v2 (v1 still loads) |
| `ninja-combo-builder.html` | Now built: source `ninja-combo-builder.src.html` + `build_combo_builder.py` |
| `ninja-ui-layout.html` | Deleted |
| Docs and specs | Position tables, slot lists and skill orders replaced by ids and pointers; prose and reasons kept |

## Conflicts

| Item | Found | Settled |
|---|---|---|
| C1: spec strings vs builder blocks vs script sequence | Different notation only; all three expand to the same codes | No conflict |
| Layout positions (E, A, C1, C4, E1, EL) in docs vs manager vs viewer vs `ui_write_general.py` | Identical | No conflict |

No conflict waits for the user.

## Choices the agent made (please check)

1. Layout A: Blade Spin on cooldown slot 3, Ghost Claw on cooldown slot 1 (the doc gave positions only).
2. Layout D: quickslot copies take QS 11–14 in step order; its empty cells are not slots, and the link puts those steps on the skill's cooldown slot.
3. Layouts E1 and EL, and their links, were added beyond the plan's list, because the manager already had them.
4. EL0 (the unadopted easy-loop variant from `ninja-el.md`) is in the file with `"adopted": false`; the builder hides it.
5. B3 and B4 are `kind: loop` but have no times; nothing times them.
6. Fields added beyond decision 0008's example: `skills.short`, `skills.of` (BH1 is a hit of BH), string `exit`, `source: "agent, <date>"`, `adopted`, layout `note`, link `note`, design `kind`. All listed in `specs/research-data-files.md`.
7. Layout names gained a letter: "L2: loop map (E)", "(A)", "(D)".
8. Files written with LF line endings (git warns about CRLF).

## Step 9 results

| Check | Result |
|---|---|
| `research_data.py` | No problems found; a test with 5 injected faults caught all 5 |
| `ninja_combo_search.py` default run | Same output as before |
| `--table C1`; `--frames DC=45` | Match the spec (9.412 s, 93297) |
| `ninja_loop_search.py` default run; `--check L1/L2/EL` by id | Same as before; EL0 checks at 12.203 s, 80014 |
| `ninja_easy_search.py --combo --lam 4000 --min 8`, `--loop`, `--rate E1/EL/C1` | Same as before |
| `ui_layout_timeline.py L2` (json and text) | Same; timelines for L2, C1, C4, E1, EL equal the manager's old built-in data |
| `ui_write_general.py` dry run (on copies of the game files) | Same; works for every layout |
| `ui_write_slots.py` dry run (on copies) | Same written content, memos and line count. The log now lists every slot of the layout, so 7 entries that change nothing (CD1 SS, CD3 ST, CD5 CT, CD6 HA, CD7 MD, CD8 DC, CD20 GG) appear. Every layout dry-runs |
| Manager built-in layouts vs before | Same data for the 5 old layouts (only the L2 name changed); 7 layouts load and play |
| Builder, all 10 ready combos | Same figures and step tables. Differences: C1/C1b chips show ST08/ST09/ST14 ids; strings list shows OP1–3 and ST01–ST17; shorter names |
| Saved design v1 → v2 → game entries (live account copy) | 45 other entries byte-identical; 0 moved slots. QS4's anchor changed RightTop → RightBottom at the same position |
| `ninja-ui-layout` mentions outside plans | None |
| Skill orders written out outside the data file | Only decision 0008's example and a usage example in `ninja_combo_search.py` |

The game files were never written; both UI writers ran only as dry runs on copies.

## Settled by the user afterwards

- ST16 and ST17, which were only in the old builder, are added to
  `combos.json` as strings with exit `any`, and to the spec's strings table
  (output of `--strings`). The default combo search output is unchanged.
  ST17's note says Dark Frenzy is entered by holding RMB after Red Rain,
  while the usual input table gives S + C; both are kept as written,
  `unverified`.
- Decision 0008 no longer names the deleted page (edit in wording only,
  at the user's request).

## Waiting for the user

- Several links per layout: the manager uses only the first link. Open question in `specs/research-data-files.md`.
- Known before this plan: the manager's play button label stays stale until toggled.
