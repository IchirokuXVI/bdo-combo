# Research data files: combos.json, skills.json, buffs.json, zones.json, layouts.json, skill-classes.json and skill-tooltips.json

Status: accepted
Last updated: 2026-12-24

The shape of the data files that hold every string, combo, loop, layout
and combo–layout link, as
[decision 0008](decisions/0008-one-file-for-combos-and-layouts.md) asks,
and the skill data the DPS method reads
([decision 0031](decisions/0031-dps-in-typescript-and-one-skill-data-file.md)).
The decision gives the rules and worked examples; this spec is the full,
current field list, including the fields added when the files were first
written (marked **added**). Links are many-to-many:
[decision 0009](decisions/0009-combos-and-layouts-many-to-many.md).

| File | Holds |
|---|---|
| [`../docs/research/ninja-succession/combos.json`](../docs/research/ninja-succession/combos.json) | Succession Ninja skill codes, strings, openers, combos, loops, community combos |
| [`../docs/research/ninja-succession/skills.json`](../docs/research/ninja-succession/skills.json) | Succession Ninja skill data: hits, crit bonus, cooldowns, inputs, frames, link pairs, effects |
| [`../docs/research/damage/buffs.json`](../docs/research/damage/buffs.json) | Black Spirit's Rage and the class buff of each class and spec: what each gives |
| [`../docs/research/damage/zones.json`](../docs/research/damage/zones.json) | Zones: the monsters' damage reduction, the AP cap, the recommended total AP |
| [`../docs/research/ui-layout/layouts.json`](../docs/research/ui-layout/layouts.json) | Built-in UI layouts of every class, and the links between layouts and combos |
| `../docs/research/game-files/overrides.json` | Our own values, where the game differs from its files ([decision 0056](decisions/0056-our-own-values-over-the-game-files.md)); no file yet |
| [`../docs/research/skill-classes.json`](../docs/research/skill-classes.json) | The classes and spec of each skill number of the game, to tell a character's class from the skills in its file |
| `../docs/research/<class-spec>/skill-tooltips.json` | What the tooltip of each skill of one class and spec says, by skill number: name, icon, cooldown, input, damage lines, effects, protections (`proposed` [decision 0044](decisions/0044-tooltip-data-for-every-class.md)) |

Python reads them through
[`../scripts/research/research_data.py`](../scripts/research/research_data.py),
which also checks them: `python scripts/research/research_data.py` prints
every problem and exits 1 if there is one. The page builds
(`build_layout_manager.py`, `build_combo_builder.py`) refuse to run while
it finds a problem.

The app reads them where they are, through `src/data/researchData.ts`
and `src/data/skillData.ts`. `src/data/skillNumbers.ts` gives the `no` of a
skill to the code that writes a layout into the game's files
([applying-a-layout.md](applying-a-layout.md)): the numbers are typed
nowhere in `src/`. It fetches `skill-classes.json` only when it
needs it, never with every page:

| When | Through | Uses |
|---|---|---|
| it reads the characters of the game's folder | `src/data/characterClass.ts` | `no`, `classes`, `spec` |
| the combo builder has a class with no `combos.json` | `src/data/skillVersions.ts` | every field |
| the page of a saved combo or layout of such a class is shown | `src/data/skillVersions.ts` | every field: the names of its skills, and the skills a slot of the layout can be given ([app-screens.md](app-screens.md), "Skills in a layout of a class with no research") |
| the Library has a layout of such a class with the same skill in two cooldown slots | `src/data/skillVersions.ts` | `no`, `name`, for the card's message |

## Every file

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
| `quickslot` | yes, except for a part of a skill, **added** | `true` or `false`: whether the skill can be used from a quickslot. The app lists only `true` ones for a quickslot |
| `no` | no, never on a part of a skill, **added**, from [decision 0041](decisions/0041-applying-a-layout-and-importing-keys.md), row 1 | the number the game's files know the skill by (`SkillNo`), a whole number above 0: what is written in a cooldown slot or a quickslot that holds the skill. Left out when no number was ever written into a slot: the app then cannot put the skill in a slot. Every skill a layout of `layouts.json` holds has one. Sources: [quickslot-skills.md](../docs/research/ninja-succession/quickslot-skills.md), "The number written into a slot" |
| `quick_no` | no, **added**, from the same decision | the number written in a quickslot, only when it is not `no`, and only on a skill with `quickslot: true`. No skill has one today |
| `note_no` | no, **added**, from [decision 0050](decisions/0050-apply-writes-the-input-guide.md) | the base number the game keeps the skill's input guide text under (`SkillCoolTimeMemo`), only when it is known and is not `no`. Sources: [edit-experiments.md](../docs/research/ui-file/edit-experiments.md), 2026-12-15 17:16 and 2026-12-23. Not known for Blade Spin |

Damage, frames, cooldowns, link pairs and usual inputs are skill data and
are in `skills.json` (below). The research combo builder page keeps its own
copy of the times until the app's combo builder replaces it (decision 0031,
Consequences).

### `combos`

A list, in this order: strings, combos, loops, community combos.

| field | required | values |
|---|---|---|
| `id` | yes | unique in the file. An opener is a string whose id starts with `OP` |
| `kind` | yes | `string`, `combo`, `loop` |
| `name` | yes | short label for people |
| `seq` | yes | skill codes separated by spaces; a `string` has at least 2 (owner, 2026-12-22; `research_data.py` checks it); `~X` = a wait before X (may be 0 frames), on the first skill = the wait back to the start (in a combo the user saves, when the first skill has no time: on the first skill that has one, [dps-method.md](dps-method.md), "Window"). In `combos.json`, waits only in loops. In a combo the user saves ([saved-data.md](saved-data.md)), a wait may stand before any step, and a step may be a skill number of `skill-classes.json`, written as text, for a class with no `combos.json` ([decision 0039](decisions/0039-how-the-combo-builder-checks-a-combo.md)); codes and numbers are not mixed in one combo |
| `strings` | no | string ids in order, display only. A combo may name only some of its strings; skills between them are single skills. When a string shares its first skill with the one before (ST06 + ST07 share Cut Throat), the skill is played once |
| `exit` | no, **added**, strings only | the follower the last skill's time is given for: a skill code, or text starting with `any` (`any`, `any but a flow`) for the skill's full time |
| `source` | yes | source ids from `docs/research/sources.md`, comma-separated (`S06, S12`); `computed: <script>`; `user, <date>`; or **added** `agent, <date>` for a choice the agent made that the user has not confirmed |
| `times` | no | `{frames: [one per step], source, note}`: frame counts as played that replace the usual ones (B1) |
| `published` | no | figures a source published, each with its source id |
| `adopted` | no, **added** | `false` for a result that was found and recorded but not taken up; default `true`. Pages do not offer it as a ready combo |
| `note` | no | free text, no results |
| `about` | no | text, not empty: the paragraph shown under the figures on the combo's page, written by the owner; no paragraph when it is missing. Owner, 2026-12-18 |

## skills.json

One per class and spec, beside its `combos.json`; a class without one has
combos with no figures ([decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md)).
Inputs only: skill damage, counted frames and every combo result are worked
out from it with [dps-method.md](dps-method.md). All frames are best frames
at 60 per second, at the attack speed of `dps-method.md`; the margin is not
in the file. Field list of decision 0031:

| field | required | values |
|---|---|---|
| `skills` | yes | skill code (a code of `combos.json`) → its entry, below. A skill with no entry has no damage and no time |
| `times` | yes | `{skill, next, frames}`: best frames of `skill` before the follower `next` |
| `pairs` | yes | links seen in footage: `strong` and `weak`, each a list of `"FIRST SECOND"` (`"FC BM"`); `any_after`, the skills any skill may follow (Smokescreen) |
| `effects` | yes | `{code, name, by, seconds, gives}`: a buff or debuff that skills apply: its code (`AS`; saved builders use it), the skills that apply it, how long it is up, and what it gives (below, "What a buff gives"). `bonus` and `bonus_source`, the older fixed bonus, stay in the file until the app and the search scripts no longer read them |

An entry of `skills`:

| field | required | values |
|---|---|---|
| `hits` | yes | `[percent, count]` for each hit the method counts, PvE; their sum is `base_pct_total` of the skill's row in `skills.md` Table 2 (Fox Claw: attack 2 only; Shadow Slash: 1 hit; Ghost Claw: all three attacks) |
| `crit_bonus` | yes | the skill's own Critical Hit Rate bonus, 0 to 1. Crescent Slash's bonus is on its extra attacks only; the file counts it on every hit, as the sheet's row T33 does, so its damage matches Table 2 |
| `type` | yes, **added**, from [decision 0053](decisions/0053-turning-buffs-into-damage.md) | `melee`, `ranged` or `magic`: which AP buff counts for it, besides All AP. `melee` for every skill of Ninja, a melee class (S61); for the single skills `unverified` |
| `cooldown` | yes, except for a part of a skill | seconds, or `null` when unverified (Ankle Cutter, Crescent Slash). A part (`of` in `combos.json`, such as `BH1`) has none and uses its skill's |
| `input` | yes | the usual input, as specs print it |
| `frames` | yes | best frames before "anything else", or `null` when the skill has no such time |
| `whole` | no | best frames of the skill played in full, when measured |
| `end` | no | best frames as the last skill of a combo, when it differs and no `whole` is measured. Moon Dive's and Decapitation's are kept for reference: their `whole` always wins |
| `fixed` | no, **added** | the frames, of each of its times, that attack speed does not change (Beheading the Dead: 29.2). Left out: 0 |
| `after` | no | the skills it may directly follow; left out when any. `[]`: it only starts a combo (`BH1`) |
| `after_wait` | no, **added** | `true` when the skill may start after a wait though it has `after`: its `after` lists the skills it may follow, not one it needs just before it (Fox Claw). Left out: a skill with `after` does not start after a wait ([decision 0003](decisions/0003-combo-build-rules.md), point 6) |

`research_data.py` checks that every code is a code of `combos.json`, that
every skill named in `times`, `pairs`, `after` and `effects` has an entry,
that `after_wait` is `true` and only beside `after`,
that `type` is one of the three and `gives` has only the fields below,
and that numbers are numbers.

### What a buff gives

An object, used by `effects` here and by `buffs.json`. Only what the buff has.

| field | values |
|---|---|
| `all_ap`, `melee_ap`, `ranged_ap`, `magic_ap` | AP: 20 is +20 |
| `monster_dp` | the target's damage reduction, below 0: -20 |
| `crit_rate`, `crit_damage` | shares: 0.3 is +30% |
| `back_damage`, `down_damage`, `air_damage`, `special_damage` | shares; `special_damage` is All Special Attack |
| `attack_speed`, `casting_speed` | shares: 0.15 is +15% |
| `accuracy` | points. No known value in damage |

## buffs.json

From [decision 0055](decisions/0055-what-each-buff-does-to-a-combo.md)
(`proposed`). Research and sources:
[class-buffs.md](../docs/research/damage/class-buffs.md).

| field | required | values |
|---|---|---|
| `rage` | yes | Black Spirit's Rage at 100%: `skill`, `name`, `gives`, `seconds`, `except` (class and spec folders with no such toggle) and `source` |
| `class_buffs` | yes | class and spec folder (`ninja-succession`) → its class buff. One with no known buff is left out |

A class buff, written by
[`class_buffs.py`](../scripts/research/class_buffs.py) from the
`skill-tooltips.json` files (`--write`; `--check` compares them again):

| field | values |
|---|---|
| `skill`, `name` | the skill number and its name |
| `gives` | what it gives |
| `seconds`, `cooldown` | in the game. For the text only: the toggle has no length |
| `source` | source ids |
| `choice` | `unverified` until the owner agrees that this is the class buff, then `owner, <date>`. Edited by hand; `--write` keeps it |

## zones.json

| field | required | values |
|---|---|---|
| `source` | yes | where each kind of number comes from |
| `default` | yes | the `id` used when the user enters neither AP nor zone |
| `zones` | yes | a list, by recommended AP: `id`, `name`, `reduction` (the monsters' damage reduction), `cap` (AP cap), `over_cap` (the share of AP over the cap that counts), `recommended_ap` (official recommended total) |

Zones and buffs are data, so a patch that changes them changes these files and no
code. `research_data.py` checks the shape of both.

## layouts.json

### `layouts`

| field | required | values |
|---|---|---|
| `id` | yes | unique; `<class-spec>:<name>`, for example `ninja-succession:c1` |
| `name` | yes | label shown in the layout manager |
| `class`, `spec` | yes | `Ninja`, `Succession` |
| `note` | no, **added** | free text, usually where the reasoning is written |
| `inputs` | no, **added** | skill code → the text the layout shows for that skill: an input other than the usual one (Black Moonlight after Fox Claw is `LMB`), or any note. It is shown before a link's `inputs` and the usual input ([app-screens.md](app-screens.md)) |
| `cd` | yes | cooldown slots: `{slot, skill, dx, dy}`, `slot` = `SlotNo` 0 to 19, `skill` = a skill code of the class's `combos.json`, or a skill number when it has none |
| `qs` | yes | quickslots: `{slot, skill, dx, dy}`, `slot` = in-game quickslot 1 to 20 (QS1 …), not a key ([decision 0014](decisions/0014-user-can-change-quickslot-keybinds.md)). These layouts have no keys; a saved one can ([saved-data.md](saved-data.md), "The keys of quick slots") |

A class with no `combos.json` has no codes: its layouts hold skill numbers, as
text (`"7036"`), in `skill` and in `inputs`. They must be numbers of the
class's `skill-tooltips.json` files, lower ranks included, which also say what
a quickslot takes. A layout taken from the game keeps its places in whole px,
off the grid. Example: `drakania-awakening:rows`.

In these files every slot has a skill with a `no`, and a quickslot only one with
`quickslot: true`; `research_data.py` checks all three. A saved layout may have a slot
with none, and the `skill` of its slots may be a skill number of
`skill-classes.json`, written as text, for a class with no `combos.json`
([saved-data.md](saved-data.md)); codes and numbers are not mixed in one
layout.

A new `combos.json` for a class that had none must not break the combos and
layouts users saved with skill numbers. Before it ships, such items are
converted to its codes or still open as they are (owner, 2026-12-22;
[saved-data.md](saved-data.md), "Old formats"). Not built yet.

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

## skill-classes.json

Written by
[`../scripts/research/skill_classes.py`](../scripts/research/skill_classes.py),
never by hand; `research_data.py` does not read it. How it was read, and
its gaps:
[`../docs/research/skill-classes.md`](../docs/research/skill-classes.md).

| field | required | values |
|---|---|---|
| `source` | yes | source ids from `docs/research/sources.md` |
| `classes` | yes | the classes whose skills were read, with the names and in the order of `docs/research/classes.md` |
| `unread` | yes | the classes of `classes.md` that could not be read; none of their skills is in the file |
| `pages` | yes | how many skills of the file had their own page read. `Awakening` is known only for those |
| `skills` | yes | a list, by `no` ascending, of the entries below |

An entry of `skills`:

| field | required | values |
|---|---|---|
| `no` | yes | the skill number (`SkillNo` in the game's files); unique. Each rank of a skill has its own |
| `name` | yes | the skill's name in the source, rank included |
| `classes` | yes | one or more names of `classes`, in that order: every class that has the skill |
| `spec` | no | `Succession` or `Awakening`. Left out: neither, or not known |
| `top` | no | on a lower rank of a skill: the `no` of its highest rank (same name without the rank number, same classes). Left out on the highest rank |
| `base` | no | on the highest rank of a `Prime:`, `Succession:` or `Absolute:` skill: the `no` of the highest ranks of the skills it is a version of, ascending. Left out when none is found: it is a skill of its own. How they are found: [skill-classes.md](../docs/research/skill-classes.md), "Versions of a skill" |

A skill of every class (evasion, the Black Spirit's Rage transfer) is not in
the file. A skill of several classes is. A number that is not in the file
says nothing about a character.

Worked example:

| `no` | `name` | `classes` | `spec` |
|---|---|---|---|
| 700 | Ninjutsu: Block Jump | Kunoichi, Ninja | |
| 4707 | Prime: Blade Spin III | Ninja | Succession |
| 3107 | Absolute: Death's Descent | Kunoichi, Ninja | |
| 2124 | Sah Spree of Sonan IV | Kunoichi | Awakening |

With the versions of a skill:

| `no` | `name` | `top` | `base` |
|---|---|---|---|
| 1654 | Ninjutsu: Black Moonlight I | 1658 | |
| 1658 | Ninjutsu: Black Moonlight V | | |
| 3121 | Absolute: Black Moonlight | | [1658] |
| 4703 | Prime: Black Moonlight II | 4704 | |
| 4704 | Prime: Black Moonlight III | | [1658] |

## skill-tooltips.json

From `proposed`
[decision 0044](decisions/0044-tooltip-data-for-every-class.md): not
binding until the owner accepts it. One file for each class and spec that
has been read, in `docs/research/<class-spec>/` (`ninja-awakening`,
`dark-knight-succession`). Written by
[`../scripts/research/class_skill_data.py`](../scripts/research/class_skill_data.py)
from the kept BDO Codex pages, never by hand; `--check` compares the files
with the pages again, and `research_data.py` checks their shape. Which
classes are read, and what is missing:
[`../docs/research/class-data-review.md`](../docs/research/class-data-review.md).

The file has no animation time. A class with this file and no `skills.json`
has no times, no checks and no DPS
([decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md)).

Head: `checked` (the date the pages were read), `region`, `patch`,
`source` (`S04`), `class`, `spec`, and `no_page` (only when a skill's page
was not kept: the numbers left out).

**Which skills.** The highest rank of each skill of the class in
`skill-classes.json` (no `top`), without the skills whose name starts
with `Black Spirit:`. A
Succession file leaves out the skills with `spec: Awakening`; an Awakening
file leaves out the names that start with `Prime:` or `Succession:`. A
class with one spec has them all.

`skills`: skill number, as text → an entry. Every value is what the page
prints; a field the page does not give is left out.

| Field | Required | Meaning |
|---|---|---|
| `name` | yes | as the tooltip prints it, with its rank (`Smokescreen V`) |
| `ranks` | no | the numbers of the lower ranks of the same skill; they show this entry |
| `icon` | no | the icon's file name without `.webp`, in `docs/research/ui-layout/icons/skills/`, as BDO Codex names it (`pnw_skill_2095`). Ranks and versions that share a picture share the file |
| `cooldown` | no | seconds (`1m 30s` → 90) |
| `command` | no | the tooltip's key command, line by line, word for word |
| `input` | no, only with `command` | the usual input, by the rule below |
| `quickslot` | yes | `true` when a command line starts with "Can be added to a Quick Slot" or "Can be used via a Quick Slot" |
| `damage` | no | one entry for each damage line that prints a percent: `text` (the line), `attack` (what the line calls it: `Attack`, `Last attack`, `Extra attack`), `percent`, `hits` (from `x3`; "x 2" with a space counts, skill 9800), `rest` (what follows the hits, such as `max 3 hits`), `block` (the heading the line stands under, when it has one; see below). "Damage" with a capital counts too ("Dash attack Damage 1514% x1", skill 1999). The name of the attack may start with a count ("0 and 1 times charged attack damage 456% 1, max 7 hits", skill 1100). A damage line with no percent stays in `effects` |
| `crit_bonus` | no, only with `damage` | 0.5 for a line "Critical Hit Rate +50%", also with "(PvE only)". A conditional line ("… on jump attacks") gives none. The line stays in `effects` |
| `effects` | no | every other line of the tooltip's effects, in order: buffs, debuffs, crowd control, target counts, resource recovery |
| `protections` | no | `{text, kinds}` for each line that starts with `Super Armor`, `Forward Guard` or `Invincible` (after `- `): `kinds` are `super armor`, `forward guard`, `invincible`, in the line's order, and `block` as for a damage line. A line that names one in passing ("Damage Reduction +35% during Super Armor.") stays in `effects` |
| `pvp` | no | the lines that name both PvP and damage ("71.76% damage in PvP only"). Another line about PvP ("Knockback on hits (PvP only)") stays in `effects` |

**The input rule.** `input` is the first line of `command` that names a
key and does not start with "Can be". A line that ends with " or" is
joined with the next one. The key words are written as the specs print
them: `SHIFT` → `Shift`, `SPACE` → `Space`, `TAB` → `Tab`, `CTRL` → `Ctrl`,
`ALT` → `Alt`, `↑` → `W`, `↓` → `S`, `←` → `A`, `→` → `D`; everything else
is kept ("Hold S + RMB during Beastly Wind Slash"). With no such line,
`quick slot` when `quickslot` is true, else no `input`. Worked examples
(S04, read 2026-12-21):

| Skill | `command` | `input` |
|---|---|---|
| 2810 Ninjutsu: Heart Snatch | `SHIFT + Z`, `Can be added to a Quick Slot` | `Shift + Z` |
| 921 Flow: Sky Stepping (Ninja and Kunoichi) | `Can be used with your sah chakram`, `← + SPACE or`, `→ + SPACE`, … | `A + Space or D + Space` |
| 984 Smokescreen V | `Can be added to a Quick Slot`, `Can be used with SPACE during other skills, but unavailable for certain skills`, … | `quick slot` |

**Blocks.** A tooltip may print a heading in angle brackets before a part
of its lines: "<Regular Ammo>" and "<Marni Rounds>" (Deadeye 8936),
"<Heuklang Effect>" (Tamer), "<Iron Tiger Effect>" (Dosa 8776). The
heading is a line of `effects`, as printed, and every damage line and
protection after it, up to the next heading, has `block` with the
heading's words without the brackets. Lines before the first heading have
no `block`. Example, Dosa 8776 Sundering Sweep (S04, read 2026-12-22):
damage `Attack` with no block, then `Attack` with `block` "Iron Tiger
Effect". A PvP line has no such mark: it is told by its order.

**Another skill's lines.** After a line "Adds the following effect(s) to
… upon learning this skill:" or "Applies the following to …:", the rest
of the tooltip describes that other skill: every line stays in `effects`,
and none is a damage line or a protection of this skill (6070 Core: Wheel
of Wrath: "Forward Guard during the skill (Nullified during cooldown)").

The app reads these files through `src/data/skillInfo.ts`, and the icons
through `src/data/skillIconUrls.ts`. It fetches the files of a class (all
its specs, so a skill of the other spec is found) and the list of icon
addresses only when a page shows a skill of a class with no `combos.json`:
the combo builder, the page of a saved combo or layout, and the Library.
A fetch that failed is tried again by the next page that needs the class;
until then the skills show what they show with no tooltip data, and no
message says so. The Succession Ninja file is written like the others and not read by the
app, which knows that spec's skills by their codes.

## game-skills.json

Decided, no file exists yet
([decision 0048](decisions/0048-one-skill-file-per-spec-from-the-game-files.md)).
One per class and spec, beside its `skills.json`, with our own numbers read
from the game's files. The decision has the reasons and an example.

| part | fields |
|---|---|
| file | the client version; only skills a combo can use |
| skill | number, name, cooldown, costs, damage lines, buffs, debuffs, crowd control, protections, one or more starts |
| start | which one (slow cast, fast cast, dash) and its pieces in order |
| piece | `start`, `end` and speed changes in file frames, its speed, whether attack speed changes it, its hits, its ways out |
| hit | `frame`, `line` (which damage line), `buffs` (on monsters), `pvp` |
| way out | `from`, `to` frame, `skill`, `start` (which start of it), `keys`, `needs`, and `unsure` for a condition we cannot name |

A value the files do not give is `null`. Exact field names of the skill level
are fixed when the first file is written. Times from it follow
[decision 0049](decisions/0049-times-and-links-from-the-game-files.md).

The script that writes it joins the game's values with `overrides.json`
(below). The app and the research scripts join nothing themselves.

| part | fields |
|---|---|
| `changed`, on a skill | one entry for each field we changed: `field`, `game` (the files' value, `null` for a `fill`), `kind`, `why`, `source`. The field itself holds our value |
| `ignored`, on the file | skill number → `name`, `use`, `why`, `source`. An ignored skill is not in `skills`, and the app offers it nowhere |

## overrides.json

Decided, no file exists yet
([decision 0056](decisions/0056-our-own-values-over-the-game-files.md)).
`docs/research/game-files/overrides.json`, written by hand: our own values,
where the game differs from its files. The data files read from the game are
never edited. The evidence for an entry is in
`docs/research/game-files/corrections.md`.

Head: `checked`, `region`, `patch`. `overrides`: a list of entries.

| field | required | values |
|---|---|---|
| `spec` | yes | the data file it is about, without `.json` (`hashashin-succession`) |
| `skill` | yes | the skill number |
| `kind` | yes | `set`: our value replaces the game's. `fill`: the files give none (`null`), we give one. `ignore`: the skill is not in the game |
| `field` | `set`, `fill` | a field of the skill, whole: `cooldown`, `damage`, `crit`, `name`, a cost, `buffs`. Never one place inside a list, and never a piece, a frame or a way out (decision 0049, point 3) |
| `value` | `set`, `fill` | our value, in the shape the field has in the data file |
| `was` | `set`, `ignore` | the game's value when the entry was written: the field's for `set`; `damage` and `cooldown` of the skill for `ignore` |
| `use` | no, `ignore` only | the number of the skill the game uses in its place |
| `why` | yes | one sentence a user can read |
| `source` | yes | a link with the date it was read, or `user, <date>` for the owner's test in the game |
| `client` | yes | the client version it was checked against |

Kunoichi gets no `fill`
([decision 0047](decisions/0047-reading-the-game-files.md), point 7).

`research_data.py` fails, and names the entry, when:

| case | meaning |
|---|---|
| `was` is not the files' value | a patch changed it: look again, then correct or remove the entry |
| a `fill` whose field is no longer `null` | the files now give a value |
| the skill or the field is not in the data file | the entry is about nothing |
| `value` equals the files' value | the entry is not needed |

Example (client 3554, owner's test of 2026-12-24):

```json
{ "spec": "hashashin-succession", "skill": 7152, "kind": "ignore",
  "was": { "damage": [[100.0, 2]], "cooldown": 13.0 }, "use": 5493,
  "why": "The Succession version was removed; the game uses the Absolute.",
  "source": "user, 2026-12-24", "client": 3554 }
```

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
