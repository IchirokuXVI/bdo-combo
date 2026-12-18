# Research data files: combos.json and layouts.json

Status: accepted
Last updated: 2026-12-18

The shape of the two data files that hold every string, combo, loop,
layout and combo–layout link, as
[decision 0008](decisions/0008-one-file-for-combos-and-layouts.md) asks.
The decision gives the rules and worked examples; this spec is the full,
current field list, including the fields added when the files were first
written (marked **added**). Links are many-to-many:
[decision 0009](decisions/0009-combos-and-layouts-many-to-many.md).

| File | Holds |
|---|---|
| [`../docs/research/ninja-succession/combos.json`](../docs/research/ninja-succession/combos.json) | Succession Ninja skill codes, strings, openers, combos, loops, community combos |
| [`../docs/research/ui-layout/layouts.json`](../docs/research/ui-layout/layouts.json) | Built-in UI layouts of every class, and the links between layouts and combos |

Python reads them through
[`../scripts/research/research_data.py`](../scripts/research/research_data.py),
which also checks them: `python scripts/research/research_data.py` prints
every problem and exits 1 if there is one. The page builds
(`build_layout_manager.py`, `build_combo_builder.py`) refuse to run while
it finds a problem.

## Both files

| field | required | values |
|---|---|---|
| `checked` | yes | date the data was checked, `YYYY-MM-DD` |
| `region` | yes | for example `NA/EU` |
| `patch` | yes | for example `live as of 2026-12-15` |

Inputs only: no times, DPS, start times or shares (decision 0008, point 3).
A figure a source published goes in `published`, with its source id.

## combos.json

### `skills`

An object: skill code → entry. Every code used in a sequence or a layout
of that class and spec must be here.

| field | required | values |
|---|---|---|
| `name` | yes | the skill's name as specs print it |
| `short` | no, **added** | shorter name used in tables ("Malice"); default `name` |
| `row` | yes | row id in `docs/research/<class-spec>/skills.md` Table 2 (`T18`), or `null` when the skill has no row |
| `of` | no, **added** | code of the skill this is a part of (`BH1`, Beheading's first hit, is `of` `BH`): it uses that skill's slot and cooldown |

Damage, frames, cooldowns, link pairs and usual inputs are skill data and
stay in the scripts and pages for now (decision 0008, Consequences).

### `combos`

A list, in this order: strings, combos, loops, community combos.

| field | required | values |
|---|---|---|
| `id` | yes | unique in the file. An opener is a string whose id starts with `OP` |
| `kind` | yes | `string`, `combo`, `loop` |
| `name` | yes | short label for people |
| `seq` | yes | skill codes separated by spaces; `~X` = a wait before X (may be 0 frames), on the first skill = the wait back to the start; waits only in loops |
| `strings` | no | string ids in order, display only. A combo may name only some of its strings; skills between them are single skills. When a string shares its first skill with the one before (ST06 + ST07 share Cut Throat), the skill is played once |
| `exit` | no, **added**, strings only | the follower the last skill's time is given for: a skill code, or text starting with `any` (`any`, `any but a flow`) for the skill's full time |
| `source` | yes | source ids from `docs/research/sources.md`, comma-separated (`S06, S12`); `computed: <script>`; `user, <date>`; or **added** `agent, <date>` for a choice the agent made that the user has not confirmed |
| `times` | no | `{frames: [one per step], source, note}`: frame counts as played that replace the usual ones (B1) |
| `published` | no | figures a source published, each with its source id |
| `adopted` | no, **added** | `false` for a result that was found and recorded but not taken up; default `true`. Pages do not offer it as a ready combo |
| `note` | no | free text, no results |

## layouts.json

### `layouts`

| field | required | values |
|---|---|---|
| `id` | yes | unique; `<class-spec>:<name>`, for example `ninja-succession:c1` |
| `name` | yes | label shown in the layout manager |
| `class`, `spec` | yes | `Ninja`, `Succession` |
| `note` | no, **added** | free text, usually where the reasoning is written |
| `inputs` | no, **added** | for a layout with no link: skill code → the input shown on its slot, when the layout's strings press it with another input than the usual one (Black Moonlight after Fox Claw is `LMB`). A link's own `inputs` are used instead when the layout is shown with a combo |
| `cd` | yes | cooldown slots: `{slot, skill, dx, dy}`, `slot` = `SlotNo` 0 to 19 |
| `qs` | yes | quickslots: `{slot, skill, dx, dy}`, `slot` = in-game quickslot 1 to 20 (QS1 …), not a key ([decision 0014](decisions/0014-user-can-change-quickslot-keybinds.md)) |

`dx`, `dy`: the slot icon's top-left corner from the screen centre, px at
UI scale 1.00 and touching spacing (`docs/research/ui-file/format.md`).
A quickslot's box sits 15 px higher than its icon. Slots not listed are
hidden. A listed slot that holds a skill is shown when the layout is
written to the game, even if the game had it hidden
([product.md](product.md)). A slot holds only these four fields.

### `links`

One entry per combo and layout pair.

| field | required | values |
|---|---|---|
| `combo` | yes | `<class-spec folder>/<combo id>`, for example `ninja-succession/C1` |
| `layout` | yes | a layout id in the same file |
| `inputs` | no | skill code → the input shown on its slot in this combo, when it differs from the usual one |
| `steps` | no | `cd<n>` or `qs<n>` → step numbers of the combo used at that slot; the step's skill must be the slot's skill (or a part `of` it) |
| `note` | no, **added** | free text |

The layout manager shows each layout with its first link. A combo's card
on Browse shows the layout of the combo's first link in `links`
([decision 0011](decisions/0011-browse-page-and-cards.md), Consequences). A layout with no
link (the freestyle layout) is allowed: it has no combo, so the page shows
it without Play.

## Saved designs: `bdo-layout-design` version 2

What the layout manager writes to `Documents/Black Desert/LayoutDesigns/`
(decision 0008, point 8; [decision 0005](decisions/0005-saved-ui-designs.md)):

| field | values |
|---|---|
| `format`, `version` | `bdo-layout-design`, `2` |
| `id` | the file name without `.json` |
| `name`, `class`, `spec` | as a layout |
| `cd`, `qs` | as a layout. `skill` is the code of the skill the selected character has in that slot when saved, or `null` when unknown (no character, a skill with no code, or a version 1 file) |
| `kind` | **added**: `general` or `preset`, the kind of game layout it was saved from |
| `savedAt`, `from`, `screen` | when, from which game layout and account, and `{width, height, uiScale}` |
| `other` | the game's entries for everything that is not a cooldown slot or quickslot, kept raw |

Hidden slots are left out. When a design is put back in the game, its
slots are written with the coordinate rule of `format.md` at its own
screen, which keeps every slot's position; a slot whose raw entry used
another anchor corner gets the nearest one. Version 1 files (raw entries
only) are read and converted when loaded.

## Open questions

- How the app shows a layout linked to several combos (a combo picker), and
  where links to saved designs are kept (decision 0008, point 8). Needs a
  design when the first shared layout exists.
