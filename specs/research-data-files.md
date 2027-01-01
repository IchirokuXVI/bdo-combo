# Research data files: combos.json, footage-combos.json, skill-texts.json, skills.json, buffs.json, class-passives.json, class-mechanics.json, sheet-figures.json, zones.json, parameters.json, monster-hp.json, addon-skills.json, layouts.json, skill-classes.json, skill-versions.json and skill-tooltips.json

Status: accepted
Last updated: 2027-01-01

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
| [`../docs/research/ninja-succession/combos.json`](../docs/research/ninja-succession/combos.json) | Succession Ninja: strings, openers, combos, loops, community combos, in skill numbers |
| [`../docs/research/ninja-succession/footage-combos.json`](../docs/research/ninja-succession/footage-combos.json) | The same in skill codes, with the codes and the times of a video. For the scripts and the tests of the method; the app never reads it |
| [`../docs/research/ninja-succession/skill-texts.json`](../docs/research/ninja-succession/skill-texts.json) | Of some skills of Succession Ninja: our input, and the number the game keeps the input guide text under |
| [`../docs/research/guardian-succession/combos.json`](../docs/research/guardian-succession/combos.json) | Succession Guardian: a loop and a player's combo, in skill numbers |
| [`../docs/research/drakania-succession/combos.json`](../docs/research/drakania-succession/combos.json) | Succession Drakania: a loop and a player's combo, in skill numbers |
| [`../docs/research/agent-awakening/combos.json`](../docs/research/agent-awakening/combos.json) | Awakening Agent: a loop and a player's loop, in skill numbers |
| [`../docs/research/ninja-succession/skills.json`](../docs/research/ninja-succession/skills.json) | Succession Ninja skill data: hits, crit bonus, cooldowns, inputs, frames, link pairs, effects |
| [`../docs/research/damage/buffs.json`](../docs/research/damage/buffs.json) | Black Spirit's Rage and the class buff of each class and spec: what each gives |
| [`../docs/research/damage/class-passives.json`](../docs/research/damage/class-passives.json) | The passives of each class and spec that change a skill's percent: critical hits, special attack damage, attack and casting speed |
| [`../docs/research/damage/class-mechanics.json`](../docs/research/damage/class-mechanics.json) | What the mechanic of a class adds to a skill: helpers' hits, stronger versions ([decision 0080](decisions/0080-a-file-for-what-a-class-adds.md), `proposed`) |
| [`../docs/research/damage/sheet-figures.json`](../docs/research/damage/sheet-figures.json) | Damage that only a class sheet gives ([decision 0076](decisions/0076-figures-only-a-class-sheet-has.md)) |
| [`../docs/research/damage/zones.json`](../docs/research/damage/zones.json) | Zones: the monsters' damage reduction, the AP cap, the recommended total AP |
| [`../docs/research/damage/parameters.json`](../docs/research/damage/parameters.json) | What the Stats dialog counts: more zones, items, lightstone sets, add-ons, levels |
| [`../docs/research/damage/monster-hp.json`](../docs/research/damage/monster-hp.json) | The HP of monsters, measured from public videos and the owner's recordings |
| [`../docs/research/damage/addon-skills.json`](../docs/research/damage/addon-skills.json) | The skills that take add-ons, for each class and spec, with their tiers |
| [`../docs/research/ui-layout/layouts.json`](../docs/research/ui-layout/layouts.json) | Built-in UI layouts of every class, and the links between layouts and combos |
| [`../docs/research/game-files/overrides.json`](../docs/research/game-files/overrides.json) | Our own values, where the automatic reading did not work out how a skill behaves ([decision 0056](decisions/0056-our-own-values-over-the-game-files.md)) |
| `../docs/research/<class-spec>/game-skills.json` | The skills of one class and spec from the game's files, with our own values over them: pieces, hits, ways into other skills, buffs ([decision 0048](decisions/0048-one-skill-file-per-spec-from-the-game-files.md)) |
| [`../docs/research/skill-classes.json`](../docs/research/skill-classes.json) | The classes and spec of each skill number of the game, to tell a character's class from the skills in its file |
| [`../docs/research/skill-versions.json`](../docs/research/skill-versions.json) | What the game's files say of the numbers of one skill: which "Succession: ..." number is which skill, what a Prime or an Absolute is a version of ([decision 0089](decisions/0089-one-number-for-a-succession-skill.md)) |
| `../docs/research/<class-spec>/skill-tooltips.json` | What the tooltip of each skill of one class and spec says, by skill number: name, icon, cooldown, input, damage lines, effects, protections (`proposed` [decision 0044](decisions/0044-tooltip-data-for-every-class.md)) |

Python reads them through
[`../scripts/research/research_data.py`](../scripts/research/research_data.py),
which also checks them: `python scripts/research/research_data.py` prints
every problem and exits 1 if there is one. The page builds
(`build_layout_manager.py`, `build_combo_builder.py`) refuse to run while
it finds a problem.

The app reads them where they are, through `src/data/researchData.ts`.
`src/data/skillData.ts` has the shape of `skills.json`, for the tests. `src/data/skillNumbers.ts` gives the `no` of a
skill to the code that writes a layout into the game's files
([applying-a-layout.md](applying-a-layout.md)): the numbers are typed
nowhere in `src/`. It fetches `skill-classes.json` only when it
needs it, never with every page:

| When | Through | Uses |
|---|---|---|
| it reads the characters of the game's folder | `src/data/characterClass.ts` | `no`, `classes`, `spec` |
| the combo builder is shown | `src/data/skillVersions.ts` | every field |
| the page of a combo or layout is shown | `src/data/skillVersions.ts` | every field: the names of its skills, and the skills a slot of the layout can be given ([app-screens.md](app-screens.md), "Skills in a layout of a class with no research") |
| the Library has a layout with the same skill in two cooldown slots | `src/data/skillVersions.ts` | `no`, `name`, for the card's message |

## Every file

| field | required | values |
|---|---|---|
| `checked` | yes | date the data was checked, `YYYY-MM-DD` |
| `region` | yes | for example `NA/EU` |
| `patch` | yes | for example `live as of 2026-12-15` |

Inputs only: no times, DPS, start times or shares (decision 0008, point 3).
A figure a source published goes in `published`, with its source id.

## combos.json

The app knows every skill by its number, and so do its files: every skill of a
`combos.json` is a number of the class's `skill-tooltips.json` files, as text
([decision 0098](decisions/0098-version-2-of-saved-items.md), point 3). The
app reads the file as it is.

Succession Ninja has a second file, `footage-combos.json`, with the same
combos in skill codes (`BH`, `FC`), as its footage was written down. The
research scripts and the tests of the method read it.

| | `combos.json` | `footage-combos.json` |
|---|---|---|
| read by | the app | the scripts (`combos_file` of `research_data.py`) and tests |
| `skills` | `{}` | the codes, below |
| a skill in `seq` and `exit` | its number: `4719` | its code: `BH`, or `BH1` for a part of it |
| `times` | never | one combo, B1 |
| everything else of a combo | the same in both | the same in both |

A Ninja combo of the footage is changed in both files. `research_data.py` turns
the codes into numbers and checks that each combo of `footage-combos.json` is
the one of `combos.json`; a combo may be in `combos.json` only.

### `skills`

Of `footage-combos.json`. An object: skill code → entry. Every code used in a
sequence must be here, and every skill of a layout of that class and spec has
one with its number: the scripts turn the numbers of `layouts.json` back into codes.

| field | required | values |
|---|---|---|
| `name` | yes | the skill's name as specs print it |
| `short` | no, **added** | shorter name used in tables ("Malice"); default `name` |
| `row` | yes | row id in `docs/research/<class-spec>/skills.md` Table 2 (`T18`), or `null` when the skill has no row |
| `of` | no, **added** | code of the skill this is a part of (`BH1`, Beheading's first hit, is `of` `BH`): it uses that skill's slot and cooldown |
| `quickslot` | yes, except for a part of a skill, **added** | `true` or `false`: whether the skill can be used from a quickslot. The app lists only `true` ones for a quickslot |
| `no` | no, never on a part of a skill, **added**, from [decision 0041](decisions/0041-applying-a-layout-and-importing-keys.md), row 1 | the number the game's files know the skill by (`SkillNo`), a whole number above 0: what is written in a cooldown slot or a quickslot that holds the skill. Every skill that is not a part of another has one. Sources: [quickslot-skills.md](../docs/research/ninja-succession/quickslot-skills.md), "The number written into a slot" |
| `quick_no` | no, **added**, from the same decision | the number written in a quickslot, only when it is not `no`, and only on a skill with `quickslot: true`. No skill has one today |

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
| `seq` | yes | skills separated by spaces; a `string` has at least 2 (owner, 2026-12-22; `research_data.py` checks it); `~X` = a wait before X (may be 0 frames), on the first skill = the wait back to the start (in a combo the user saves, when the first skill has no time: on the first skill that has one, [dps-method.md](dps-method.md), "Window"). In `combos.json`, waits only in loops. `X:8` is X left after 8 of its hits ([decision 0067](decisions/0067-leaving-a-skill-after-some-of-its-hits.md)). In a combo the user saves ([saved-data.md](saved-data.md)), a wait may stand before any step, and a step may be a skill number of `skill-classes.json`, written as text, ([decision 0039](decisions/0039-how-the-combo-builder-checks-a-combo.md)) |
| `strings` | no | string ids in order, display only. A combo may name only some of its strings; skills between them are single skills. When a string shares its first skill with the one before (ST06 + ST07 share Cut Throat), the skill is played once |
| `exit` | no, **added**, strings only | the follower the last skill's time is given for: a skill, or text starting with `any` (`any`, `any but a flow`) for the skill's full time |
| `source` | yes | source ids from `docs/research/sources.md`, comma-separated (`S06, S12`); `computed: <script>`; `user, <date>`; or **added** `agent, <date>` for a choice the agent made that the user has not confirmed |
| `times` | no, in `footage-combos.json` only | `{frames: [one per step], source, note}`: frame counts as played that replace the usual ones (B1) |
| `published` | no | figures a source published, each with its source id |
| `adopted` | no, **added** | `false` for a result that was found and recorded but not taken up; default `true`. Pages do not offer it as a ready combo |
| `note` | no | free text, no results |
| `about` | no | text, not empty: the paragraph shown under the figures on the combo's page, written by the owner; no paragraph when it is missing. Owner, 2026-12-18 |

## skill-texts.json

Two things typed in for some skills of Succession Ninja, beside its
`combos.json`. `skills` is skill number, as text → an entry with one or both:

| field | values |
|---|---|
| `note_no` | from [decision 0050](decisions/0050-apply-writes-the-input-guide.md): the base number the game keeps the skill's input guide text under (`SkillCoolTimeMemo`), only when it is known and is not the skill's number. Sources: [edit-experiments.md](../docs/research/ui-file/edit-experiments.md), 2026-12-15 17:16 and 2026-12-23. Not known for Blade Spin |
| `input` | how the skill is pressed, written over the first line of its tooltip where that is a sentence or leaves a part out ([decision 0071](decisions/0071-ninja-from-the-game-files.md), `proposed`). The same text as `input` in `skills.json`. Six skills: Evasive Shuriken Malice, Heart Aiming, Fatal Blow, Shuriken Flight, Smokescreen, Shadow Slash |

`research_data.py` checks that each number is a skill of `footage-combos.json`
and that each `input` is the one of `skills.json`.

## skills.json

What footage and tooltips gave for Succession Ninja, beside its
`footage-combos.json`. The research scripts and the tests of the method read it; the
app does not ([decision 0071](decisions/0071-ninja-from-the-game-files.md),
`proposed`): it scores every class from `game-skills.json`.
Inputs only: skill damage, times and every combo result are worked
out from it with [dps-method.md](dps-method.md). All frames are best frames
at 60 per second, at the attack speed of `dps-method.md`. Field list of decision 0031:

| field | required | values |
|---|---|---|
| `skills` | yes | skill code (a code of `footage-combos.json`) → its entry, below. A skill with no entry has no damage and no time |
| `times` | yes | `{skill, next, frames}`: best frames of `skill` before the follower `next` |
| `pairs` | yes | links seen in footage: `strong` and `weak`, each a list of `"FIRST SECOND"` (`"FC BM"`); `any_after`, the skills any skill may follow (Smokescreen) |
| `effects` | yes | `{code, name, by, seconds, gives}`: a buff or debuff that skills apply: its code (`AS`; saved builders use it), the skills that apply it, how long it is up, and what it gives (below, "What a buff gives") |

An entry of `skills`:

| field | required | values |
|---|---|---|
| `hits` | yes | `[percent, count]` for each hit the method counts, PvE; their sum is `base_pct_total` of the skill's row in `skills.md` Table 2 (Fox Claw: attack 2 only; Shadow Slash: 1 hit; Ghost Claw: all three attacks) |
| `crit_bonus` | yes | the skill's own Critical Hit Rate bonus, 0 to 1. Crescent Slash's bonus is on its extra attacks only; the file counts it on every hit, as the sheet's row T33 does, so its damage matches Table 2 |
| `type` | yes, **added**, from [decision 0053](decisions/0053-turning-buffs-into-damage.md) | `melee`, `ranged` or `magic`: which AP buff counts for it, besides All AP. `melee` for every skill of Ninja, a melee class (S61); for the single skills `unverified` |
| `cooldown` | yes, except for a part of a skill | seconds, or `null` when unverified (Ankle Cutter, Crescent Slash). A part (`of` in `footage-combos.json`, such as `BH1`) has none and uses its skill's |
| `input` | yes | the usual input, as specs print it |
| `frames` | yes | best frames before "anything else", or `null` when the skill has no such time |
| `whole` | no | best frames of the skill played in full, when measured |
| `end` | no | best frames as the last skill of a combo, when it differs and no `whole` is measured. Moon Dive's and Decapitation's are kept for reference: their `whole` always wins |
| `fixed` | no, **added** | the frames, of each of its times, that attack speed does not change (Beheading the Dead: 29.2). Left out: 0 |
| `after` | no | the skills it may directly follow; left out when any. `[]`: it only starts a combo (`BH1`) |
| `after_wait` | no, **added** | `true` when the skill may start after a wait though it has `after`: its `after` lists the skills it may follow, not one it needs just before it (Fox Claw). Left out: a skill with `after` does not start after a wait ([decision 0003](decisions/0003-combo-build-rules.md), point 6) |

`research_data.py` checks that every code is a code of `footage-combos.json`, that
every skill named in `times`, `pairs`, `after` and `effects` has an entry,
that `after_wait` is `true` and only beside `after`,
that `type` is one of the three and `gives` has only the fields below,
and that numbers are numbers.

### What a buff gives

An object, used by `effects` here, by `buffs.json` and by `class-passives.json`. Only what the buff has.

| field | values |
|---|---|
| `all_ap`, `melee_ap`, `ranged_ap`, `magic_ap` | AP: 20 is +20 |
| `monster_dp`, `monster_magic_dp` | the target's damage reduction, and its magic damage reduction, below 0: -20 |
| `crit_rate`, `crit_damage` | shares: 0.3 is +30% |
| `back_damage`, `down_damage`, `air_damage`, `special_damage` | shares; `special_damage` is All Special Attack |
| `attack_speed`, `casting_speed` | shares: 0.15 is +15% |
| `accuracy` | points. No known value in damage |

## buffs.json

From [decision 0055](decisions/0055-what-each-buff-does-to-a-combo.md). Research and sources:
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

## class-passives.json

Research and sources:
[class-passives.md](../docs/research/damage/class-passives.md). Written by
[`game_files_passives.py`](../scripts/research/game_files_passives.py)
(`--write`; `--check` compares it again), not by hand. The app reads it
through `src/data/classPassives.ts`; how it counts them is
[decision 0060](decisions/0060-class-passives-in-a-combo.md) and
[dps-method.md](dps-method.md), "Passives". A passive for a time with no `by`
counts for nothing.

`specs`: every class and spec folder → a list of its passives that change a
skill's percent. Each has at least Unyielding Might (4856), which every class has and
the script adds last. What else a passive gives is not in it. AP and
monster DP are in it for a passive for a time only ([decision 0087](decisions/0087-ap-and-monster-dp-of-passives.md)).

| field | required | values |
|---|---|---|
| `skill`, `name` | yes | the number and name of its last rank |
| `ranks` | yes | how many ranks it has |
| `gives` | yes | what all its ranks give together, at the most |
| `always` | yes | `true`: always on. `false`: for a time |
| `seconds` | when not `always` | how long it lasts, at the highest level |
| `levels` | when uses of its skills stack | each level, lowest first: `gives`, `seconds` |
| `by` | when not `always`, unless `counted` is `false` | skill number → how many levels a use climbs (1 with no `levels`) |
| `spends` | no | a state of `class-mechanics.json`: only a use that uses up some of it sets the passive off |
| `start` | no | `true`: up when a combo begins, at its highest level |
| `counted` | no | `false`: no figure counts it; `note` says why |
| `when` | no | when it works, in words |
| `note` | with `counted` | the reason |

## class-mechanics.json

[`class-mechanics.json`](../docs/research/damage/class-mechanics.json), written by
hand: what the mechanic of a class adds to a skill
([decision 0080](decisions/0080-a-file-for-what-a-class-adds.md)), and what a class builds up and uses
([decision 0081](decisions/0081-what-a-class-builds-up.md)), both `proposed`. The rule
of each class is in [class-mechanics.md](class-mechanics.md); how it counts is in
[dps-method.md](dps-method.md), "What a class adds". The app reads it in
`src/data/classMechanics.ts`. Head: `checked`, `region`, `patch`. `specs`: class and spec
folder → its lists. A folder with nothing is left out.

| list | field | required | values |
|---|---|---|---|
| both | `skill` | yes | the number of a skill with a start in `game-skills.json` |
| both | `what` | yes | whose attack it is, or what makes the skill stronger: "Heuklang" |
| both | `why` | yes | the reason, for a user |
| both | `source` | when `tooltip` is missing, or gives only a part of the value | the link of the class sheet, then ", by <author>, read <date>"; or `user, <date>` |
| `added` | `percent`, `hits` | yes | the damage of one added hit, final, and how many of them |
| `added` | `tooltip` | no | the skill whose tooltip has `percent` |
| `added` | `starts` | no | the starts of the skill that bring them. Left out: every one |
| `added` | `left_early` | no | `true`: the hits come when the skill is left before its first own hit, and only then |
| `added` | `not_into` | no | the hits are lost when one of these skills comes straight after. Only for hits that ask for nothing up |
| `stronger` | `by` | yes | the factor on each of the skill's own hits: 1.4 |
| `stronger` | `starts` | no | as for `added` |
| `crits` | `skill`, `what`, `why`, `tooltip` | yes | as above: a skill whose tooltip gives its critical bonus to some of its hits only. Only for a skill that has all or none of its hits, and once for each |
| `crits` | `percents`, `crit` | yes | the damage of the hits without that bonus, as in the tooltip; their own critical hit bonus, 0 to 1 |
| `left_out` | `skills`, `what`, `why` | yes | what these skills do that is not counted, for the user to read in Checks |

A skill is in `stronger` once, and in `added` once for each `what`.

What a class builds up:

| list | field | required | values |
|---|---|---|---|
| `states` | `id`, `name`, `why` | yes | the name the other lists use; the name and the reason for a user |
| `states` | `seconds` | no | how long it lasts from the last time it was given. Left out: it never runs out |
| `states` | `most` | no | the most there can be of it. Left out: 1 |
| `states` | `start` | no | how much there is at the first step of a combo. Left out: none |
| `states` | `class_buff` | no | `true`: it is up while the class buff is, and only then |
| `states` | `wait_ends` | no | `true`: a wait ends it |
| `states` | `never_empty` | no | it may never run out: a combo in which it does is not valid. `spare`: how much of it the generator and the suggestions leave. One state of a class at most, with a `start` and no `seconds` |
| `groups` | `states`, `most`, `why` | yes | states of which only `most` can be up at once: one more ends the oldest |
| `gives` | `state`, `skills` | yes | the state, and the numbers of the skills that give it |
| `gives` | `amount` | no | how much each use gives. Left out: 1. With `each-hit` it may be a list: that of each hit in playing order, the last one for any more |
| `gives` | `on` | no | `hit`: once a hit has landed. `each-hit`: `amount` for every hit that lands. Left out: when the skill is used |
| `gives` | `starts` | no | the starts of the skills that give it. Left out: every one |
| `gives` | `plain` | no | `true`: only while none of the skill's `versions` counts |
| `costs` | `state`, `skills`, `amount` | yes | how much of the state each use of these skills takes. A skill is there once |
| `costs` | `needed` | no | `true`: with less than `amount` the skill cannot come out. A number, above `amount`: with less than that. `amount` may then be 0: it asks for them and takes none |
| `versions` | `skill`, `what`, `why`, `source`, `tooltip` | as above | `tooltip` has every one of `percents` |
| `versions` | `percents` or `by` | no | the damage of each attack in playing order (a start with fewer has the last ones), or a factor on each. Neither: the usual damage. The first version that fits counts, so one after a version that asks for something may ask for nothing: it is what the skill does without |
| `versions` | `starts` | no | the starts of the skill that have it. Left out: every one |
| `versions` | `crit`, `no_crit` | no | its own critical hit bonus, 0 to 1, in place of the skill's; `true`: never a critical hit. A version on cooldown needs one of the two when the tooltip takes a critical bonus away on cooldown |
| `versions`, `added` | `takes` | no | state → how much of it is used up once a hit has landed |
| `added` | `crit` | no | the critical hit bonus of those hits, in place of the skill's |
| `forms` | `id`, `name`, `why` | yes | as for `states`; two or more, in the order `to_form` goes through them |
| `forms` | `start` | no | `true`: every combo starts in it |
| `in_form` | `forms`, `skills` | yes | the skills that come out only in one of these forms |
| `to_form` | `skills`, `form` | `skills` | the skills that lead into the form; `form` left out: into the next one of the list |
| `shortens` | `skill`, `of`, `seconds`, `why` | yes | the cooldowns that a use of `skill` ends sooner, and by how much |
| `shortens` | `right_after` | no | `true`: only that of the skill it comes straight after |
| `restarts` | `skill`, `of`, `why` | yes | the cooldowns that start again with a use of `skill`: that of the skill that loaded the arrows, by each arrow |
| `gives`, `versions`, `added` | `with` | no | state → the least there must be of it; or a form → 1 |
| `gives`, `versions`, `added` | `without` | no | states of which none may be up |
| `gives`, `versions`, `added` | `on_cooldown` | no | `only`: when the skill is used on cooldown. `either`: then too, and nobody waits for the cooldown. Left out: only off cooldown |

What a learned skill changes, and what the screens say:

| list | field | required | values |
|---|---|---|---|
| `learned` | `skill`, `line`, `why` | yes | the number of a skill of `choices` in `game-skills.json`; what it does, for the window of skills |
| `learned` | `form` | no | the form a combo starts in with it |
| `learned` | `gives` | no | `skills`, `seconds`, `gives`: a buff that these skills then give on a hit |
| `learned` | `stronger`, `versions` | no | as the lists above, only with it |
| `shown` | `about` | with a state or a form | one line over the rows of the Timeline. It is no list but one object |
| `shown` | `forms` | no | the name of the row of the forms. Left out: "Form" |
| `states` | `units` | with `most` | what is counted: "ions" |
| `states` | `worth` | no | how many one of it stands for: 3 for a level of 3 ions. Left out: 1 |
| `states` | `when_up` | no | why a skill does less while it is up: "Carver: Typhoon is on cooldown" |
| `states` | `given_by` | no | what gives it, in place of the names of the skills |
| `forms` | `only` | no | what to say of a skill that only this form has |

Of the versions of a skill the first that fits counts.
`research_data.py` checks the shape, that the skill and its starts are there, and
that the named tooltip still has the percentage.

## sheet-figures.json

[`sheet-figures.json`](../docs/research/damage/sheet-figures.json), written by
hand: attacks whose damage only a class sheet gives
([decision 0076](decisions/0076-figures-only-a-class-sheet-has.md)).
`game_skills_build.py` puts them in `passive_hits` of `game-skills.json`, at frame 0
of each piece, and an entry in `sheet` of the skill. Head: `checked`, `region`,
`patch`. `figures`: a list, every field required.

| field | values |
|---|---|
| `spec`, `skill`, `start` | the class and spec folder, the skill number, and the start (`a`) of its `game-skills.json` |
| `pieces` | the places of the pieces that get one attack more, from 0 |
| `passive` | the skill number the attacks count under |
| `had` | how many attacks of `passive` the files give each of those pieces. Another number is an error: a patch, or a better reading, changed them |
| `percent` | the damage of one attack |
| `what` | what they are: "Spirit Arrows" |
| `why` | the text of the note, for a user |
| `source` | the link of the sheet, then ", by <author>, read <date>" |
| `client` | the client version it was checked against |

## zones.json

| field | required | values |
|---|---|---|
| `source` | yes | where each kind of number comes from |
| `default` | yes | the `id` used when the user enters neither AP nor zone |
| `zones` | yes | a list, by recommended AP: `id`, `name`, `reduction` (the monsters' damage reduction), `cap` (AP cap), `over_cap` (the share of AP over the cap that counts), `recommended_ap` (official recommended total) |

Zones and buffs are data, so a patch that changes them changes these files and no
code. `research_data.py` checks the shape of these files.

## parameters.json

For decisions [0058](decisions/0058-parameters-typed-before-consumables.md) and
[0059](decisions/0059-how-skill-add-ons-count.md). Research and sources:
[parameters.md](../docs/research/damage/parameters.md). The app reads it in
`src/data/parameterTicks.ts`, for the Stats dialog and
every figure. `zones.json`, which alone has recommended AP, is read only where a
combo is scored without the parameters: `dps_method.py` and the app's tests.

| field | values |
|---|---|
| `zones` | `id`, `name`, `monster_type` (`edania`, `human`, `demihuman`, `kamasylvia`, `none`), `reduction`, `cap`, `over_cap`, as in `zones.json`. Saved items name a zone by its `id`: `hermesia-castle`. It was made from the name once, and is never renamed or used for another zone, also when the name changes. It is not the `id` of `zones.json` |
| `items` | `no` (the item's number), `name`, `group`, `gives` (as "What a buff gives", and `monster_ap`, `displayed_ap`), and when it has them `levels` (levels, not shares: `attack_speed`, `casting_speed`, `crit_rate`), `species_ap` (monster type → AP), `fixed_damage`, `pair` (what two of it give on top), `max` (how many at once), `seconds` |
| `lightstone_sets` | `name`, `stones` (item numbers), `gives` (the set alone), `with_amplified` (the set and its amplified stones, without AP) |
| `gear` | weapons, rings and reforge stones ([decision 0084](decisions/0084-gear-as-ticks.md)): `name`, `group` (`weapon`, `ring`, `reforge stone`), `count` (how many are worn), `gives` and `levels` of one piece, `source`. AP, accuracy and defence are left out |
| `addons` | `gives`, and `seconds` on a skill of tier 1, 2 and 3 |
| `addon_tiers` | tier → skill numbers |
| `levels` | the share that levels 0 to 5 give: `attack_speed`, `crit_rate` |

`research_data.py` checks its shape, and that a zone which is in `zones.json` too
has the same numbers there.

## monster-hp.json

For "When a monster dies" of the combo generator
([decision 0064](decisions/0064-suggestions-and-the-combo-generator.md), point 3, and
[decision 0077](decisions/0077-whole-pack-in-the-generator.md)).
Typed by hand from the table "From the analyzer" of
[zone-monsters.md](../docs/research/damage/zone-monsters.md), which says how each
HP was read and how sure it is. A range there is its middle here. The app reads it
in `src/data/monsters.ts`, which adds the 10% of decision 0077: the HP here is the
one measured.

| field | required | values |
|---|---|---|
| `monsters` | yes | a pack or one other monster each: `zone` (its name in `parameters.json`) and `hp`, with the fields below |
| `pack` | for a pack | `true`: monsters that always come together. The app lists it as "Whole pack". One for each zone, before its other monsters |
| `name`, `one` | for all but a pack | as listed, and in a sentence: "Manticore", "a Manticore" |
| `toughest` | for a pack whose toughest monster is known | the name of that monster: `hp` is its HP |
| `average` | when several monsters share the HP, and for every pack with no `toughest` | what `hp` is the average of: "the pack", "both", "everything" |
| `less_sure` | no | `true` when the research says so |
| `sources` | yes | the videos the HP was read from, each `<link>, by <creator>, <date it was published>` as in [`videos.md`](../docs/research/videos.md), or `user, <date>` for a recording or test of the owner. "Other sources" shows them |
| `blessing` | yes | the zones that need a blessing no figure counts. Their monsters are left out: the time would be about 4 times too long |

`research_data.py` checks its shape and that every zone is in `parameters.json`.

An average of everything in a zone, elites or towers too, is not a pack.

## addon-skills.json

The skills that take add-ons, for each class and spec
([decision 0059](decisions/0059-how-skill-add-ons-count.md), point 2). Written by
[`../scripts/research/addon_skills.py`](../scripts/research/addon_skills.py),
never by hand, from `addon_tiers` of `parameters.json`, `skill-classes.json`,
and the `footage-combos.json` and `skill-texts.json` of Succession Ninja; its header has the rule. `computed`.

| field | values |
|---|---|
| `source` | the script and the files it read |
| `classes` | class and spec folder → its skills that take add-ons, by `no` ascending |
| `no_tier` | class and spec folder → the `Prime:` and `Succession:` skills it lists that no step finds: `no`, `name` of `skill-classes.json`. A folder with none is left out |

An entry of `classes`:

| field | values |
|---|---|
| `no` | the planner's skill number, the one in `addon_tiers`; once for a class and spec |
| `skills` | the app's skill numbers it stands for, ascending: `no` of `footage-combos.json` or of `skill-classes.json` |
| `name` | with a `footage-combos.json`, the name there; otherwise the whole name in `skill-classes.json` of the version the spec uses |
| `tier` | 1, 2 or 3, as `addon_tiers` gives `no` |

A skill's planner number is the first of these that is in `addon_tiers`: its own
number; a lower rank (`top`); the skills in its `base` and their lower ranks; its
`note_no` in `skill-texts.json`; for the Witch, the Wizard's number of a Prime they share (`twins` of
`skill-versions.json`). A step that finds two tiers settles nothing: the skill is left out, and
the script prints it, unless the script's `SETTLED` names its planner number from a
reading in the game. Savage Decree III (7031) of Drakania Awakening is 6997,
tier 1: the planner (S56) has two skills named "Savage Decree I", of tier 1 and
tier 2, and in the game its add-ons last 7 s and 5 s, the lengths of tier 1
(owner, 2026-12-24, NA/EU). A part of a skill (`of`) is not listed: it has the add-ons
of its skill.

`research_data.py` checks its shape, that each `no` has the tier `addon_tiers`
gives it, and that it is what the script would write today.

## layouts.json

### `layouts`

| field | required | values |
|---|---|---|
| `id` | yes | unique; `<class-spec>:<name>`, for example `ninja-succession:c1` |
| `name` | yes | label shown in the layout manager |
| `class`, `spec` | yes | `Ninja`, `Succession` |
| `note` | no, **added** | free text, usually where the reasoning is written |
| `inputs` | no, **added** | skill number → the text the layout shows for that skill: an input other than the usual one (Black Moonlight after Fox Claw is `LMB`), or any note. It is shown before a link's `inputs` and the usual input ([app-screens.md](app-screens.md)) |
| `spacing` | no | `{rows, columns}`, the spacing the layout is drawn with, as in a saved one ([saved-data.md](saved-data.md)): `guardian-succession:rows` |
| `cd` | yes | cooldown slots: `{slot, skill, dx, dy}`, `slot` = `SlotNo` 0 to 19, `skill` = a skill number, as text (`"7036"`) |
| `qs` | yes | quickslots: `{slot, skill, dx, dy}`, `slot` = in-game quickslot 1 to 20 (QS1 …), not a key ([decision 0014](decisions/0014-user-can-change-quickslot-keybinds.md)). These layouts have no keys; a saved one can ([saved-data.md](saved-data.md), "The keys of quick slots") |

The skill numbers, in `skill` and in `inputs`, must be numbers of the class's
`skill-tooltips.json` files, lower ranks included, which also say what a
quickslot takes; for Succession Ninja `quickslot` of `footage-combos.json` says
it (Concealment goes in one, though its tooltip does not say so). In these files every
slot has a skill, and a quickslot only one that fits it; `research_data.py`
checks both. A saved layout may have a slot with none
([saved-data.md](saved-data.md)). A layout taken from the game keeps its places
in whole px, off the grid. Example: `drakania-awakening:rows`.

`dx`, `dy`: the slot icon's top-left corner from the screen centre, px at
UI scale 1.00 and touching spacing (`docs/research/ui-file/format.md`).
A quickslot's box sits 15 px higher than its icon. Slots not listed are
hidden. A listed slot that holds a skill is shown when the layout is
written to the game, even if the game had it hidden
([product.md](product.md)). A slot holds only these four fields, all of them;
a saved layout can leave out `dx` and `dy` ([saved-data.md](saved-data.md),
"Slots with no place").

### `links`

One entry per combo and layout pair.

| field | required | values |
|---|---|---|
| `combo` | yes | `<class-spec folder>/<combo id>`, for example `ninja-succession/C1` |
| `layout` | yes | a layout id in the same file |
| `inputs` | no | skill number → the input shown on its slot in this combo, when it differs from the usual one |
| `steps` | no | `cd<n>` or `qs<n>` → step numbers of the combo used at that slot; the step's skill must be the slot's skill |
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
| `spec` | no | `Succession` or `Awakening`: every skill of the awakening window of a class with a Succession, free ones, passives and cores too ([decision 0088](decisions/0088-succession-has-no-awakening-skills.md)). Left out: neither, or not known |
| `top` | no | on a lower rank of a skill: the `no` of its highest rank (same name without the rank number, same classes). Left out on the highest rank, and on every skill of the game-file data: each is a last rank, also when two skills share a name (Drakania's two halberd forms). A skill that a later version with another name replaces has that one: Crush III (9543) of Wukong has Crush to Bits! (9544), and so has its empowered version (9625). A "Succession: ..." skill of `versions` in `skill-versions.json` has its base: 5368 has 2490 |
| `base` | no | on the highest rank of a `Prime:`, `Succession:` or `Absolute:` skill: the `no` of the highest ranks of the skills it is a version of, ascending: of several with a fitting name only the one it asks for in the game, where `base` of `skill-versions.json` says so. Left out when none is found: it is a skill of its own. How they are found: [skill-classes.md](../docs/research/skill-classes.md), "Versions of a skill" |
| `replaced` | no | spec → class → the `no` of the skill that takes this one's place there, from `left_out` of the game-file data: 3139 has `{"Succession": {"Witch": 4949, "Wizard": 4949}}`. The app does not list it in that spec ([decision 0092](decisions/0092-replaced-skills-are-not-listed.md)). Also where `base` already says so. Not on a skill with a `top` |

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

## skill-versions.json

Where the names of `skill-classes.json` say too much or too little of which numbers are one skill
([decision 0089](decisions/0089-one-number-for-a-succession-skill.md)). Written by
[`../scripts/research/skill_versions_check.py`](../scripts/research/skill_versions_check.py) `--write` from the game's skill table, never by
hand. `skill_classes.py` puts it into `top`, `base` and `classes`, `class_skill_data.py` takes the tooltips by it, and the app reads the
old numbers of saved items with it ([saved-data.md](saved-data.md), "Old formats").

| Field | Values |
|---|---|
| `checked`, `region`, `patch`, `source` | as in the other files |
| `versions` | number of a "Succession: ..." skill → `of`, the number the skill is listed, saved and put into a slot by. `gone`: `true` when no skill of the game points to it any more: its tooltip is then not used |
| `base` | number of a Prime or an Absolute → what its `base` is in `skill-classes.json`, in place of what the names give; `[]`: none |
| `twins` | class → a number that another class has for a skill → the class's own |

Example: `"5368": {"of": 2490}`; `"3176": [1518]` (not 1520 too); `"Witch": {"4963": 4964}`.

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
class with one spec has them all. In a Succession file, a skill with a
"Succession: ..." version has that version's tooltip, under its own number
and name: 2490 has the text of 5368, which is among its `ranks`. So a number
can have one entry in the file of Succession and another in that of
Awakening; the app takes that of the spec it shows. A version that is `gone`
in `skill-versions.json` gives nothing.

`skills`: skill number, as text → an entry. Every value is what the page
prints; a field the page does not give is left out.

| Field | Required | Meaning |
|---|---|---|
| `name` | yes | as the tooltip prints it, with its rank (`Smokescreen V`) |
| `ranks` | no | the numbers of the lower ranks of the same skill; they show this entry |
| `icon` | no | the icon's file name without `.webp`, in `docs/research/ui-layout/icons/skills/`, as BDO Codex names it (`pnw_skill_2095`). Ranks and versions that share a picture share the file. Left out when Codex has only an empty box for it; a version then takes the icon of the skill it is a version of (4976 Prime: Ghost Step III has that of 920) |
| `cooldown` | no | seconds (`1m 30s` → 90) |
| `command` | no | the tooltip's key command, line by line, word for word |
| `input` | no, only with `command` | the usual input, by the rule below |
| `quickslot` | yes | `true` when a command line starts with "Can be added to a Quick Slot" or "Can be used via a Quick Slot". For a skill shown with the tooltip of its "Succession: ..." version, the line may also be on the page of its own number, the one written into a slot: 1701 is `true` by its own page, though that of 2080 has no such line |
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
`quick slot` when `command` has a quick slot line, else no `input`.

Two things are then written shorter (owner, 2027-01-01). `command` keeps the
tooltip's words.

| The line | `input` |
|---|---|
| starts with the same key for A and for D, in either order: `A + RMB or D + RMB`, `D or A + RMB` | `A/D + RMB`, and what follows is kept ("A/D + LMB during Take Cover") |
| `RMB with your kunai equipped`, `RMB after equipping a shuriken` (935, 939, 3103, 3104) | `RMB` |

A skill shown with the tooltip of its "Succession: ..." version follows the
rule on the `command` of its own page when that version starts by itself: its
first command line starts with "Auto-activated" or "Automatically activates",
also after "After Succession, ". When its own page starts so too, it has no
`input` (785, 1483). `command` stays that of the version, so `input` may be
in none of its lines.

Worked examples (S04, read 2026-12-21):

| Skill | `command` | `input` |
|---|---|---|
| 2810 Ninjutsu: Heart Snatch | `SHIFT + Z`, `Can be added to a Quick Slot` | `Shift + Z` |
| 921 Flow: Sky Stepping (Ninja and Kunoichi) | `Can be used with your sah chakram`, `← + SPACE or`, `→ + SPACE`, … | `A/D + Space` |
| 984 Smokescreen V | `Can be added to a Quick Slot`, `Can be used with SPACE during other skills, but unavailable for certain skills`, … | `quick slot` |
| 3113 Absolute: Crescent Slash, in Succession | of 5321: `Auto-activated when using Absolute: Crescent Slash for Ninja only`, `RMB to perform extra attacks`, …; its own page: `↓ + LMB`, `Can be added to a Quick Slot` | `S + LMB` |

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
addresses only when a page shows a skill of the class: the combo builder,
Browse, the page of a combo or layout, and the Library.
A fetch that failed is tried again by the next page that needs the class;
until then the skills show what they show with no tooltip data, and no
message says so. For Succession Ninja the six `input` of `skill-texts.json` are put over
the tooltip's (`src/data/ownSkillTexts.ts`).

## game-skills.json

One per class and spec, `docs/research/<class-spec>/game-skills.json`: 58
files. Our own numbers read from the game's files
([decision 0048](decisions/0048-one-skill-file-per-spec-from-the-game-files.md)),
with our own values over them
([decision 0056](decisions/0056-our-own-values-over-the-game-files.md)).

[`game_skills_build.py`](../scripts/research/game_skills_build.py) writes
them, never a hand. It reads `docs/research/game-files/<class>-<spec>.json`
(`ninja.json` and `kunoichi.json` hold two specs each), `overrides.json`,
`choices.json` and `steps.json`.
`--check` exits 1 when a file is not what it would write; `research_data.py`
runs that check and checks the shape. The app and the research scripts join
nothing themselves. The check compares the lines, so a checkout that turns
the line ends into CRLF passes.

The app reads these files through `src/data/gameSkills.ts`, one class and
spec at a time, and never with the first page: the Skills page fetches the
file of the class and spec it shows, "Other sources" those of the specs named in
`overrides.json` and `sheet-figures.json`, the combo builder that of the class and spec it shows, the page of a saved combo or layout that
of its item, the Library those of the saved combos, and the page of a
ready-made layout that of the combo it plays. `src/data/gameTimes.ts` works
out the times from the pieces and `src/data/gameMethod.ts` gives the DPS
method its times, hits, cooldowns, links and buffs
([dps-method.md](dps-method.md), "A class from the game's files"). A fetch that
failed is tried again by the next page that needs the file. Until then a combo
shows the number of skills only, and no message says so; the Skills page says
that the skills could not be loaded. Browse fetches the file of every class and
spec with ready-made combos.

| rule | |
|---|---|
| times | follow [decision 0049](decisions/0049-times-and-links-from-the-game-files.md): `estimated`. The rule and worked examples: [`timing.md`](../docs/research/game-files/timing.md) |
| frames | file frames, 30 a second |
| a value the files do not give | `null` |
| whole numbers | written whole: `30`, not `30.0` |
| a field marked "no" | left out when it has nothing |
| not in the file | the skills left out by the reading and the reasons, the names of pieces. They stay in `docs/research/game-files/`. Crowd control is a buff of type 14 |

### The file

| field | required | values |
|---|---|---|
| `client` | yes | the client version the files were read from: 3569 |
| `checked`, `region`, `patch` | yes | as every file; `patch` names the client |
| `class`, `spec` | yes | `Hashashin`, `Succession`; in lower case with `-` they give the folder |
| `ignored` | yes | skill number → `name`, `use` (the skill the game uses in its place; may be missing), `why`, `source`, from the `ignore` entries of `overrides.json`; `attacks` (how many the data file has for it; missing: not looked for), `keys` and `tooltip`, from the data file. May be empty |
| `choices` | yes | the skills of which a character can learn only one ([decision 0066](decisions/0066-skills-that-cannot-be-learned-together.md)): a list of `kind` (`rabam`, `prime`, `core`, `other`) and `skills`, two or more, each with `no` and `name`. A skill is in one choice at most. One that is not in `skills` is a passive, which no combo uses |
| `passives` | no | skill number → `name`, `damage`: the Succession passives that the `passive_hits` of this file name |
| `called` | no | skill number → `name`, `cooldown`, `damage`, `called_by` (skill numbers), `hits_check`: skills no key starts; another skill gives them and their summon hits. No pieces |
| `skills` | yes | skill number, as text → a skill, below. One a line |

An ignored skill is not in `skills`. No cut leads to it, and no `choices`,
`hits_under`, `versions`, `form`, `passive_hits` or `cooldowns_cut` names it.
No combo or layout offers it; the Skills page shows it, with why
([app-screens.md](app-screens.md), "Skills").

### A skill

| field | required | values |
|---|---|---|
| `name` | yes | as the game prints it. `""` when the game has none (Dosa, 8830) |
| `cooldown` | yes | seconds |
| `mp`, `stamina`, `hp` | yes | what a use costs |
| `damage` | yes | `[percent, hits]` for each damage line of the tooltip, in its order, without a line that another form of the skill takes the place of (Witch and Wizard). For a skill with `summons`, and one with `hits_under` that has as many attacks, the most hits of a line with a "max". With `damage_of`, what its attacks add up to. `[]`: no damage |
| `lines` | no | the percentage of each line number of the attacks, line 1 first, where the tooltip's order gives a line more attacks than its "max" allows and another order does not, or where the lines used on cooldown stand between the others (each percentage then twice), or where hits taken from another skill ("A hit", below) do a percentage `damage` does not have |
| `line_elsewhere` | no | `true`: a start has as many attacks as `tooltip_hits` but none of some damage line, and another piece of the class does that line: another key, form or ammo |
| `part_of` | no | the skill the game plays this one with, by itself: its keys all say "Auto-activated when using ...", and its pieces hold that skill's attacks too. Never a step of a combo |
| `damage_of` | no | skill numbers: the tooltip gives this skill's damage as theirs, and its attacks have their numbers. Each attack then has its `percent`. In Succession, how many times that damage and how many attacks are what the "Succession: ..." version says. Where the tooltip gives how many times by the other skill's ranks, the last ones count, and a held key goes on for as many attacks as the other skill's: Light's Path, 4 arrows |
| `crit` | yes | the skill's own Critical Hit Rate bonus in points: 100 is +100%. For a skill that applies "all effects" of another one, in one sentence with the damage or on a line of its own (`damage_of`), that skill's |
| `damage_without_hits` | no | percentages of tooltip lines that give no number of hits |
| `tooltip_hits` | yes | the hits the tooltip promises. A line the tooltip repeats counts each time, so for 70 skills it is more than the sum over `damage` |
| `quick_slot_only` | yes | `true`: no key starts it |
| `keys` | yes | the key lines of the tooltip, in its order. May be empty |
| `tooltip` | yes | the other lines of the tooltip, in its order, protections among them; no damage line. May be empty |
| `buffs` | yes | a list of buffs, below. A hit names a buff by its place in this list, from 0 |
| `hits_check` | no, on a skill with damage | how the attacks in the pieces compare with the tooltip, in the words of [`classes.md`](../docs/research/game-files/classes.md). One that starts with `NO` is not explained: the app counts the hits the pieces give and says "estimated" |
| `hits_under` | no | the skill whose number, and so whose damage and buffs, every attack of this one carries. Its own number: `damage` is our value, of a skill counted "on one enemy" or one whose every start lands more attacks than our value has hits (Absolute: Last Words), and counts in full in place of the attacks |
| `versions` | no | skill number → `name`, `damage` of a stronger version that does the damage of the hits with `version`. No skill has it today: Wukong's are always the stronger one (`always_up`, below) |
| `starts` | yes | start (`a`, `b`, …, after `z` `aa`, `ab`, …) → a route, below: the ways the skill can begin. `{}`: a skill with no damage, which has no time |
| `continues` | no | a route: the pieces when a key is held or pressed on, for a skill that does more damage so and no start of which is `held` |
| `form` | no | what the skill becomes in Succession: `no`, `name`, `damage`, `hits_check`, and a route (`pieces`, `cuts`) when it has attacks of its own. Its damage counts in place of the skill's |
| `begins` | no | `moving`: only out of a step, a run, a sprint, a jump, a dodge or a guard. `after`: only out of another skill. Missing: from standing or from a Quick Slot ([dps-method.md](dps-method.md), "What can start a combo") |
| `needs` | no | skill numbers: one of them must have been used before, from `steps.json` |
| `behind` | no | skill numbers: skills with the same keys that the game looks at first from standing ([dps-method.md](dps-method.md), "Skills that share their keys"). Only pairs in which neither fits a Quick Slot |
| `weapon` | in a spec with two weapons, on a skill with a start | `main` or `awakening`: the skill's own weapon, by its awakening type in `skilltype.dbss` |
| `from` | the same | how it begins with each weapon in hand, below. In place of `begins` and `behind` |
| `usable_on_cooldown` | no | `true`: the game lets it be used on cooldown (`usable_in_cooldown` of its table). The damage it then does is not in the files |
| `not_in` | no | the styles that never use it, from `steps.json`: `low-apm` |
| `summons` | no | `{character, pieces}`: attacks of what the skill calls. A piece as below; frames count from when it appears |
| `changed` | no | one entry for each field we changed, below |
| `sheet` | no | attacks whose damage only a class sheet gives: `what` they are, `game` (the damage of those the files give, `[percent, hits]`), `damage` (the same with the sheet's), `why`, `source`, from `sheet-figures.json`. They are already in `passive_hits`; this says where they are from |

### The weapon in hand

A spec has two weapons when skills begin from the standing poses of both and
the two do not give the same skills with the same pieces: the 26 Awakening
specs, Archer, Scholar and Shai. Only their files have `weapon`, `from` and
`ends`; a spec has them on every skill with a start, or on none. The script is
[`game_files_weapon.py`](../scripts/research/game_files_weapon.py), and what
the game's files say is in
[`skilltype.md`](../docs/research/game-files/skilltype.md). How the app
follows the weapon through a combo: [dps-method.md](dps-method.md), "The
weapon in hand".

`from`: `main` and `awakening`, each only when the skill can begin with that
weapon. `{}`: only out of another skill. An entry has

| field | required | values |
|---|---|---|
| `start` | yes | the start it then plays |
| `moving` | no | `true`: only out of a step, a run, a sprint, a jump, a dodge or a guard with that weapon. A piece of the other weapon is no such step, except for a skill that begins with neither weapon otherwise: Flow: Recoil Slam (2685) and Absolute: Death Clout (3063) of Mystic Awakening come out of the swap to their weapon |
| `slot` | no | `true`: only from a Quick Slot. The list of stances of the skill allows the weapon, and its keys do not work with it from standing |
| `behind` | no | from standing with that weapon: skills with the same keys that the game looks at first |

Where the piece the game plays is in no start of the file, `start` is `a`, as
the app plays it today; the script prints each of these.

`ends` of a route: the weapon it leaves, `main`, `awakening`, or `back` for the
one it was used with (Godslayer: Force Palm).

### A buff

| field | required | values |
|---|---|---|
| `type` | yes | the game's number for what the buff does |
| `params` | yes | its four numbers |
| `seconds` | yes | its length; 0: none stated |
| `group`, `level` | yes | its stacking place: buffs of one group share one place, and the higher level stays (not tested in the game) |
| `gives` | no | what it gives, with the fields of "What a buff gives" above, one field |
| `on_hit` | no, only with `gives` | `true`: no hit lists the buff, but the tooltip says "on hits", so every hit of the skill gives it. Dosa Succession's 8714 Prime: Cloudveil |
| `unsure` | no, only with `gives` | `true`: a hit gives the buff and the data does not say which: the tooltip names one attack ("on attack 2 and 3 hits"), or it is a debuff of what the skill calls. It is taken as given with the use, and the use does not gain from it |

A buff has `gives` only when its type is one the research names, it has a
length, and a line of the skill's own tooltip says the same value and length.
Another text can say it too:

| whose text | when | today |
|---|---|---|
| a passive (`command` is `Passive` in `skill-tooltips.json`) that names the skills in brackets, and gives the effect of their hits this value and length | a hit gives the buff | Kunoichi's 4632 Prime: Shadow Brand |
| a passive that names a kind of skill: "Shotgun skill hits apply ... -5/-15/-25 (per skill level) for 5 sec". Its last level counts | a hit gives the buff | Deadeye's 8989 The Good, the Bad, the Ugly |
| the skill's Succession form (`form`) | always | Nova Succession's 5830 |
| the skill whose number the hits carry (`damage_of`, `hits_under`), or a passive that names that one | the buff is copied from that skill's list: "A hit", below | Tamer's 1937 and 10 more |

A passive that says it in other words, such as Agent's Piercing Round (9993), gives nothing here.
A buff that the game gives by an event, or through a summon, from the list of another skill is written by hand in
`overrides.json` (`field`: `buffs`): the game's list with that buff added at its end. No hit names it, so it is given with the use.
The buffs that stay without a value, and why: [`uncounted-buffs.md`](../docs/research/game-files/uncounted-buffs.md).
The types, the method and the counts:
[`effects.md`](../docs/research/game-files/effects.md), "What a buff type
gives". A buff without `gives` counts for nothing in DPS. A skill's list also
holds buffs its tooltip does not name, such as those of Black Spirit's Rage.

A buff that a hit names is given by that hit. A buff no hit names is taken as
given when the skill is used, but for `on_hit`. A skill with `hits_under` or
`summons` has neither mark.

### A route

| field | required | values |
|---|---|---|
| `pieces` | yes | the pieces in playing order, below |
| `cuts` | yes | skill number → the ways out into that skill, below. A skill that is not here cannot follow. The skill itself is here only when it can be used twice in a row at full damage (`again` of `steps.json`) |
| `also` | no | on a start with a way with its keys held, or pressed once more, and one without: the one that is not the start's own, as a route with its own pieces and ways out. A combo asks for it by its number of hits: [`dps-method.md`](dps-method.md), "Both ways of a skill" |
| `ends` | in a spec with two weapons | the weapon it leaves: "The weapon in hand", above |
| `held` | no | `true` on a start that is written with its keys held or pressed on: [`dps-method.md`](dps-method.md), "A key held or pressed on". A piece may then come several times, and `end` is the frame the key ends it at |

### A piece

| field | required | values |
|---|---|---|
| `start`, `end` | yes | the frames it plays from and to |
| `speed` | yes | its speed: 1.4 is 1.4 times |
| `scales` | yes | `true`: attack speed changes it |
| `changes` | no | in frame order: `{frame, speed, seconds}`, a speed change, 0 seconds for one that lasts; or `{frame, slow_seconds, slow_rate}`, slow motion |
| `hits` | no | the attacks, below |
| `passive_hits` | no | attacks a Succession passive adds, on top: `frame`, `skill` (the passive), `percent` (a list; the damage of another skill, times the factor its tooltip gives, where the attack carries that skill's number: Striker's Prime: Discharge Energy), `calls` (`true`: it starts something that attacks or gives a buff), `needs` (a condition that could not be judged) |
| `cooldowns_cut` | no | `{frame, skill, seconds}`: seconds taken off that skill's cooldown at that frame. Not checked in the game |
| `lands` | no | `true`: it leaps, and what follows is taken as on level ground |

### A hit

| field | required | values |
|---|---|---|
| `frame` | yes | the frame it lands. After the `end` of its piece: it never lands, and no way out counts it (6 skills, such as Lunar Dash) |
| `line` | yes | which damage line: n is the n-th different percentage of `damage`. 255: none; it does the damage of `percent`, or only gives a buff |
| `percent` | no | a list: damage the attack carries itself, in place of a line |
| `version` | no | the skill number of `versions` whose damage it does |
| `buffs` | no | places in the list of buffs of the skill whose number the attack has, given to monsters. That is this skill's `buffs`, except for a hit with `percent` and in a skill with `hits_under`: their numbers are not in the file. When such a hit gives a buff that counts, the script copies the buff into this skill's `buffs`. The hits then are the skill's own, with a `line` and no `percent`; with `hits_under` no hit names the copy, and it is given with the use, only if the hits of every start give it. A place past the end of the list names nothing here |
| `pvp` | no | the same, given to players |
| `extra`, `aimed` | no | `true`: marks for how many attacks reach one enemy ([`effects.md`](../docs/research/game-files/effects.md)) |

### A way out

`cuts` of a route: skill number → one of

| shape | meaning |
|---|---|
| `{"both": cut}` | the first way out is also the first after every attack has landed |
| `{"early": cut, "after_hits": cut}` | the first way out, and the first after every attack has landed |
| `{"early": cut}` | no way out after every attack |
| `"between": [cut, ...]`, beside `early` | the ways out after more hits than `early` and fewer than all: one for each number of hits, in order. Left out when there is none |
| `"behind": [number, ...]`, beside any of them | skills with the same keys that the game looks at first there, as `behind` of a skill |

A way out stays open once it is open, so a skill can also be left after any
number of hits from `early` on (owner, 2026-12-26;
[decision 0067](decisions/0067-leaving-a-skill-after-some-of-its-hits.md)).
Attacks at most 2 frames apart land together and have one way out. The 58 files
hold 19,131 cuts in `between` (`computed` with `game_skills_build.py`).

A cut is a list, not named fields, to keep 170,000 of them small:

| place | name in decision 0048 | values |
|---|---|---|
| 0 | | the piece it leaves, counted from 0. The number of pieces: after the last piece, from the waiting pose |
| 1 | `from` | the frame of that piece from which it is open. In the waiting pose: a frame of that pose, which is not in the file (0 for all but 39 cuts) |
| 2 | `start` | the start of the other skill it leads to |
| 3 | | the attacks landed by then; only they count ([decision 0048](decisions/0048-one-skill-file-per-spec-from-the-game-files.md), point 5) |
| 4 | `unsure` | only when every way needs a condition that could not be judged: those conditions, as texts. The app says "not sure" |

`to`, `keys` and `needs` of decision 0048 are not in the research data, so
they are not written.

Example (Hashashin Succession, 5493 Absolute: Hourglass of Death, client
3554; all but two cuts left out):

```json
"5493": {"name": "Absolute: Hourglass of Death", "cooldown": 10, "mp": 80, "stamina": 0, "hp": 0,
  "damage": [[6955, 2]], "crit": 100, "tooltip_hits": 2, "quick_slot_only": false,
  "keys": ["SHIFT + F", "Can be added to a Quick Slot"],
  "tooltip": ["Critical Hit Rate +100%", "Maximum 10 targets",
    "All AP +20 for 10 sec when using the skill",
    "Super Armor -> Invincible -> Super Armor during the skill", "Bound on hits (PvE only)",
    "Down Attack", "42.77% damage in PvP only"],
  "buffs": [
    {"type": 39, "params": [3, 20, 0, 0], "seconds": 10, "group": 2066, "level": 82, "gives": {"all_ap": 20}},
    {"type": 14, "params": [7, 1500, 0, 1], "seconds": 0, "group": 0, "level": 1},
    {"type": 31, "params": [0, 0, 0, 0], "seconds": 0, "group": 479, "level": 1}],
  "hits_check": "same",
  "starts": {"a": {
    "pieces": [
      {"start": 0, "end": 28.1, "speed": 1.2, "scales": true},
      {"start": 0, "end": 31.2, "speed": 1, "scales": true},
      {"start": 0, "end": 27.3, "speed": 1.2, "scales": true, "changes": [{"frame": 18, "speed": 1.35, "seconds": 0}]},
      {"start": 0, "end": 91.9, "speed": 2, "scales": true,
        "changes": [{"frame": 10, "speed": 1.2, "seconds": 0}, {"frame": 15, "speed": 1, "seconds": 0}],
        "hits": [{"frame": 10, "line": 1, "buffs": [1], "pvp": [2]}, {"frame": 12, "line": 1}]}],
    "cuts": {
      "5523": {"both": [3, 18, "a", 2]},
      "5665": {"early": [2, 0, "b", 0], "after_hits": [3, 12.01, "b", 2]}}}}}
```

At attack speed +20% the cut into 5523 comes after 147.787 sixtieths of a
second and the end after 270.954 (`timing.md`, "Worked examples from
game-skills.json").

### `changed` and `ignored`

The script joins the game's values with `overrides.json` (below) and `sheet-figures.json` (above).

| part | fields |
|---|---|
| `changed`, on a skill | one entry for each field we changed: `field`, `game` (the files' value, `null` for a `fill`), `kind` (`set` or `fill`), `why`, `source`. The field itself holds our value. `game` has the shape the field has in this file |
| `ignored`, on the file | above |

A `buffs` we set gets its `gives` from the type alone: the value is ours, so
no tooltip line is asked for.

Four entries are a `set` today: Absolute: Descending Current of Ranger Awakening (2866), Explosive Jolt of both Striker specs (4043) and Endless Explosion III of Striker Awakening (2579).

## choices.json

[`docs/research/game-files/choices.json`](../docs/research/game-files/choices.json),
written by
[`game_files_choices.py`](../scripts/research/game_files_choices.py) from the
game's files, never by hand: `client`, `checked`, `region`, and `choices`, the
folder of each class and spec → its `choices` as in `game-skills.json`. The Rabam
skills come from the game's own table, the others from the tooltips that name each
other. Client 3554: 225 choices for the 58 classes and specs.

## steps.json

[`docs/research/game-files/steps.json`](../docs/research/game-files/steps.json),
written by hand: what the files do not say about how a skill can be a step.
Head: `checked`, `region`, `patch`. `steps`: a list of entries with `spec`,
`skill`, `kind`, `why`, `source`, and the value of the kind:

| `kind` | value | meaning |
|---|---|---|
| `move` | `played_as`, if it differs; `repeats`, if it attacks | a movement skill with no damage that is a step, with its time and its ways in and out. `played_as`: the skill number its pieces use (4976 of Kunoichi Succession plays 920). `repeats`: the skill whose attacks it does once more (Blink, 9966 of Agent Awakening: 9164; the second spear of Celestial Spear, 775 of Valkyrie) |
| `never_up` | `buff` | the class file is read as if this buff were never on: no way in and no piece that asks for it. Deadeye is read with Regular Ammo |
| `always_up` | `buff` | the file of this spec is read as if this buff were always on: a piece that turns into another one at its first frame with it is that one, and no way in or out that the buff rules out is left. Maehwa Succession is read with Red Blade. Wukong is read with Fighting Buddha: a skill with a stronger version then has the damage, the critical hit bonus and the text of that one. `lends`, if the state gives its skills a buff: `type`, the one buff of `skill` that it is; `line`, what the tooltip of `skill` says of it; `skills`, those that give it on a hit |
| `always_full` | `amount` | the file of this spec is read as if so much of the class's counter were always there: the ways and pieces that ask for it are taken. Drakania Succession (18 ions), Wukong (40 of the Do energy) and Mystic Succession (30 pieces of shards); what they do without is a version in `class-mechanics.json` |
| `holds` | `buff`; `variables`, if its ways ask for one | this skill is read as used with the buff on, as the skill all its ways in come out of gives it: Charged Stub Arrow, with the arrows of Stub Arrow. With `variables` (name → value) the ways into it from any skill count as met: whether the player has it is then a rule of `class-mechanics.json` |
| `own_pieces` | `pieces` | these pieces are the skill's own, though the ways into them name another skill: the shot of the last arrow |
| `goes_on` | `from`, `to`, `repeats` | the skill begins with the piece `from`, and a tap of its key leaves that one for `to`, which has the attacks of the skill `repeats`: the first shot of Stub Arrow. The skill then has that one's damage and critical hit bonus, and `damage_of` names it |
| `begins` | `begins` | `moving` or `after`, over what the script read. In a spec with two weapons `after` empties `from`, and `moving` is put on each entry of it |
| `needs` | `of` | one of these skills must have been used before |
| `not_in` | `styles` | styles that never use it: `low-apm` |
| `again` | none | used a second time right after itself it does its full damage, and only the use after that is one on cooldown. The skill then has a way out into itself, to a start of its own that has none. One that also `holds` `variables` can go on for as long as it has them |

`game_files_class.py` reads the `move`, `again`, `never_up`, `always_up`, `holds`, `own_pieces`, `goes_on` and `always_full` entries, `game_skills_build.py` the
others. `research_data.py` checks the shape and that each skill has a start.

## overrides.json

[`docs/research/game-files/overrides.json`](../docs/research/game-files/overrides.json),
written by hand: our own values, where the automatic reading did not work out how a skill behaves
([decision 0056](decisions/0056-our-own-values-over-the-game-files.md)). The data files read from the game are
never edited. The evidence for an entry is in
`docs/research/game-files/corrections.md`.

The app reads this file too, through `src/data/ourChanges.ts`: "Other sources"
lists its entries.

Head: `checked`, `region`, `patch`. `overrides`: a list of entries.

| field | required | values |
|---|---|---|
| `spec` | yes | the class and spec it is about, as its folder is named (`hashashin-succession`, `ninja-succession`). For every class but Ninja and Kunoichi that is the data file's name without `.json` |
| `skill` | yes | the skill number. For `ignore`: a skill of the spec, or one in `removed` of the data file |
| `kind` | yes | `set`: our value replaces the game's. `fill`: the files give none (`null`), we give one. `ignore`: the app leaves the skill out: it cannot be used anymore, another version takes its place, or it needs a buff nobody can count on ([decision 0083](decisions/0083-elvia-skills-are-left-out.md), `proposed`) |
| `field` | `set`, `fill` | a field of the skill, whole: `name`, `cooldown`, `mp`, `stamina`, `hp`, `damage`, `crit`, `buffs`. Never one place inside a list, and never a piece, a frame or a way out (decision 0056, point 6) |
| `value` | `set`, `fill` | our value, in the shape the field has in the data file. `buffs` keeps the places of the game's list, since hits name them: as many buffs or more |
| `was` | `set`, `ignore` | the game's value when the entry was written: the field's for `set`; `damage` and `cooldown` of the skill for `ignore` |
| `use` | no, `ignore` only | the number of the skill the game uses in its place: a skill of the spec that is not ignored |
| `why` | yes | one or two sentences a user can read. For a skill that cannot be used anymore: exactly "This skill is still present in the game files but it cannot be used anymore." |
| `source` | yes | a link with the date it was read, or `user, <date>` for the owner's test in the game |
| `client` | yes | the client version it was checked against |

Kunoichi gets no `fill`
([decision 0047](decisions/0047-reading-the-game-files.md), point 7).

One entry for each skill and field, and no other entry for an ignored skill.

`research_data.py` fails, and names the entry, when its shape is wrong, or
when the game has passed it:

| case | meaning |
|---|---|
| `was` is not the files' value | a patch changed it: look again, then correct or remove the entry |
| a `fill` whose field is no longer `null` | the files now give a value |
| the skill or the field is not in the data file, or no data file has the class and spec | the entry is about nothing |
| `value` equals the files' value | the entry is not needed |

Among its entries: three `ignore` the Succession versions of
`corrections.md` that cannot be used anymore. One sets the `damage` of
Ranger's Descending Current to the 5 hits the owner measured, one that of
Agent's Absolute: Last Words to its 3. Their pieces stay
as the files give them (decision 0056, point 6). Two set the `damage` of Striker's Explosive Jolt, in each spec, to the 3 equal
hits the owner measured: its tooltip is wrong. One sets that of Striker's Endless Explosion to its 8 hits.

Example (client 3554, owner's test of 2026-12-24):

```json
{ "spec": "hashashin-succession", "skill": 7152, "kind": "ignore",
  "was": { "damage": [[100.0, 2]], "cooldown": 13.0 }, "use": 5493,
  "why": "This skill is still present in the game files but it cannot be used anymore.",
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
