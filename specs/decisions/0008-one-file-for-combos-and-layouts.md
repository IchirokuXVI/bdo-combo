# 0008: One data file each for combos and layouts

Status: accepted
Date: 2026-12-15
Decided by: project owner

## Context

On 2026-12-15 the same combos and layouts were typed by hand in many places,
in different notations, with nothing to keep them in step:

| Data | Copies |
|---|---|
| Strings and openers (OP1, ST03 …) | `specs/ninja-succession-strings.md`; `ninja_combo_search.py` (lines 128, 143); `ninja-combo-builder.html` |
| Combos and loops (C1 … C4, E1, EL, L1, L2, B1) | `specs/ninja-succession-strings.md` (skill names, string ids and codes); `docs/research/ninja-succession/combos.md`; `ninja_combo_search.py`; `ninja_easy_search.py`; `ninja_loop_search.py`; `ui_layout_timeline.py`; `ninja-combo-builder.html`; `ninja-ui-layout.html` |
| Combo timelines | `bdo-layout-manager.src.html` (`TL_L2`, `TL_C1`, `TL_C4`, pasted output) |
| Layout slot positions (L2 layout E, C1, C4) | `docs/research/ui-layout/ninja-l2.md`, `ninja-c1.md`, `ninja-c4.md`; `bdo-layout-manager.src.html` (`BUILTIN`); `ninja-ui-layout.html` (`LAYOUTS`); `ui_write_general.py` (`SLOTS`); `ui_write_slots.py` (`COOLDOWN`, `QUICK`, `MEMOS`) |
| Saved layout designs | `Documents/Black Desert/LayoutDesigns/*.json`, format `bdo-layout-design` version 1: raw game entries, a third shape |

The copies have already drifted in notation: C1 is
`OP1, ST03, ST04, ST08, ST09, ST06 + ST07, ST10, ST01` in the spec and
`OP1 ST03 ST04 GC SF M ST ST07 ST10 ST01` in the combo builder. A fix in one
copy does not reach the others.

## Decision

1. **One file per kind of data.** Each combo, string and layout is written
   once, in one of these files:

   | File | Holds |
   |---|---|
   | `docs/research/<class-spec>/combos.json`, for example `docs/research/ninja-succession/combos.json` | The skill codes of that class and spec, its strings, combos and loops |
   | `docs/research/ui-layout/layouts.json` | Every built-in layout, all classes, and the links between layouts and combos |

   A string is a small combo used as a building block (project owner,
   2026-12-15). It is a combo entry with `kind: "string"` in the same
   `combos.json`. The rules about strings (what makes one, which ones are
   kept, why) stay in the class's strings spec, for example
   `specs/ninja-succession-strings.md`, which names strings by id and links
   to the file.

   Both are JSON, readable by Python's standard library and by the pages
   without extra code. Each file starts with `checked`, `region` and
   `patch`, as the research rules ask of every research file.

2. **One notation for a sequence.** A sequence is one string of skill codes
   separated by spaces, with the `~` mark as it is used now (a wait before
   the skill, which may be 0 frames; `~` on the first skill is the wait back
   to the start). A combo may also list the string ids it is made of, for
   display only; the code sequence is what counts.

3. **Inputs only, no results.** The files hold what a person or a source
   decided: sequences, positions, sources, notes. Times, DPS, start times
   and per-skill shares are results. Scripts compute them from the file;
   they are not stored in it. A number a source published (for example a
   community combo's DPS) is a source fact and may be stored, with its
   source id.

4. **Everything else reads the file.**
   - Python scripts load the file. They hold no combo, string or layout of
     their own. A sequence given on the command line (`--seq`) is still
     allowed for trying things out.
   - Pages that must be one self-contained file (the layout manager, which
     is also a claude.ai artifact) get the data embedded by a build script,
     the way `build_layout_manager.py` already embeds the icons. The combo
     builder and the UI layout viewer get the same build step.
   - Specs and research files name a combo or layout by its id and link to
     the file. A table of steps may appear in a doc only as the output of a
     script that read the file, and must name that script. Hand-typed
     sequences and position tables in docs are removed.

5. **Combo entry.** Worked example (C1):

   ```json
   {
     "id": "C1",
     "kind": "combo",
     "name": "First combo, Beheading opener",
     "strings": ["OP1", "ST03", "ST04", "ST08", "ST09", "ST06", "ST07", "ST10", "ST01"],
     "seq": "BH1 M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM",
     "source": "computed: scripts/research/ninja_combo_search.py",
     "note": "Same order as the community combo B1"
   }
   ```

   | field | required | values |
   |---|---|---|
   | `id` | yes | unique in the file |
   | `kind` | yes | `string`, `combo`, `loop` |
   | `name` | yes | short label for people |
   | `seq` | yes | codes as in point 2 |
   | `strings` | no | string ids, display only |
   | `source` | yes | a source id from `docs/research/sources.md` (`S06`), or `computed: <script>`, or `user, <date>` |
   | `times` | no | per-step frame counts that replace the usual ones, with their source (B1 as played) |
   | `published` | no | figures a source published, each with its source id |
   | `note` | no | free text |

   The file's `skills` section maps each code to the skill's name and its
   row id in `docs/research/<class-spec>/skills.md`. Damage and frame data
   stay where they are now (see Consequences).

6. **Layout entry.** A layout holds no combo. Worked example (part of L2
   layout E):

   ```json
   {
     "id": "ninja-succession:l2-e",
     "name": "Loop map E",
     "class": "Ninja",
     "spec": "Succession",
     "cd": [{"slot": 4, "skill": "CT", "dx": -450, "dy": -275}],
     "qs": [{"slot": 1, "skill": "BS", "dx": -300, "dy": -225}]
   }
   ```

   | field | values |
   |---|---|
   | `id` | unique in the file; starts with `<class-spec>:` |
   | `cd[].slot` | cooldown slot number 0 to 19 (`SlotNo`) |
   | `qs[].slot` | in-game quickslot number 1 to 20 (QS1 …), not a key ([decision 0007](0007-slot-contents-and-keybinds.md)) |
   | `dx`, `dy` | top-left corner from the screen centre, px at UI scale 1.00, as in `docs/research/ui-file/format.md` |

7. **Link entry.** A combo and a layout are linked many-to-many
   ([decision 0009](0009-combos-and-layouts-many-to-many.md)). Each link is
   its own entry in the `links` list of `layouts.json`, one per combo and
   layout pair. What depends on the combo played lives on the link, not on
   the layout. Worked example:

   ```json
   {
     "combo": "ninja-succession/L2",
     "layout": "ninja-succession:l2-e",
     "inputs": {"BM": "LMB", "BH": "RMB", "DF": "hold S+RMB"},
     "steps": {"cd4": [1], "qs1": [11]}
   }
   ```

   | field | required | values |
   |---|---|---|
   | `combo` | yes | `<class-spec folder>/<combo id>` |
   | `layout` | yes | a layout id in the same file |
   | `inputs` | no | the input shown on a slot when it differs from the skill's usual one in this combo |
   | `steps` | no | slot (`cd<n>` or `qs<n>`) to the step numbers of this combo it is used at; slots not used by the combo are left out |

   Removing a combo or a layout removes its links and nothing else.

8. **Saved designs use the same layout shape.** A design the user saves
   ([decision 0005](0005-saved-ui-designs.md)) is a layout entry plus
   `savedAt`, `from`, `screen`, and `other`: the game's entries for
   everything that is not a cooldown slot or quickslot, kept raw. Its
   format name stays `bdo-layout-design` with `version` 2. Version 1 files
   are still read and are converted when loaded. A saved design holds no
   links; links to saved designs are kept in the app's own store, which is
   not decided yet.

## Alternatives considered

- Markdown tables as the single source: readable in the repo, but scripts
  would have to parse them, and a layout (slots with step lists) does not
  fit one table cell per fact.
- CSV: no nesting, so a layout needs several files that must agree with
  each other.
- A `data/` folder at the root: not allowed until a technology is chosen
  (`AGENTS.md`).
- Strings in their own spec or file: a string is a small combo, so a
  second file adds cross-file ids for no gain, and a markdown spec cannot
  be read by the scripts that need the sequences.
- A `combo` field inside each layout: allows one combo per layout and ties
  the link to the layout, which decision 0009 rules out.
- Store results (time, DPS) next to the inputs: two places for one fact
  again, and stale whenever a timing rule changes.
- Leave it as is and check copies by hand: the C1 drift shows this already
  fails.

## Consequences

- Every script and page listed under Context must be changed to read the
  files, and the doc tables listed there replaced by ids and links. This is
  one piece of work, best done by a plan.
- The combo builder and the UI layout viewer need a build step, like the
  layout manager. Their `.html` files become build output.
- The skill data the scripts use (damage, frames, cooldowns, link pairs) is
  still written in `ninja_combo_search.py` and in the pages. It is the same
  problem one level down and is left to a later decision.
- When the app's technology is chosen, these files move into its data
  folder. Their shape is the starting point for the app's own data, not a
  promise about it.
- Decision 0005's "store for designs" gets its format from point 8.
- One layout written to the game shows one input memo per skill. When a
  layout is linked to several combos whose `inputs` differ, the memo comes
  from the link the user picks when writing.
- Each layout and link file must be checked for dangling ids (a link to a
  combo or layout that no longer exists). The scripts that read the files
  report them.

## Open questions

- Resolved (project owner, 2026-12-15): `ninja-ui-layout.html` is retired,
  not rewired. `bdo-layout-manager.html` is the one layout viewer.
