# Plan 13: The combo builder

Written: 2026-12-20, with the owner's answers of 2026-12-21. This plan is disposable. Durable results go to
`specs/`. Read `AGENTS.md` first, then
[ui-workflow.md](../specs/ui-workflow.md),
[design-standard.md](../specs/design-standard.md),
[app-screens.md](../specs/app-screens.md),
[dps-method.md](../specs/dps-method.md),
[ninja-succession-timings.md](../specs/ninja-succession-timings.md),
[research-data-files.md](../specs/research-data-files.md),
[saved-data.md](../specs/saved-data.md) and decisions
[0003](../specs/decisions/0003-combo-build-rules.md),
[0013](../specs/decisions/0013-combo-and-layout-share-a-page.md),
[0016](../specs/decisions/0016-combo-builder-editing.md),
[0027](../specs/decisions/0027-combos-and-layouts-without-skill-data.md) and
[0031](../specs/decisions/0031-dps-in-typescript-and-one-skill-data-file.md).

## Goal

The user builds a combo for any class from its skills, and for Succession
Ninja also from its strings. Where the app has data, they see at once whether
the combo works and what it deals; where it has none, they can still build,
save and share the combo, with no figures
([decision 0027](../specs/decisions/0027-combos-and-layouts-without-skill-data.md)).
They can open any combo again to change it.

Order of the plans (plan 10 has the version before this one):

| Order | Work | Screens |
|---|---|---|
| 1 to 6 | Foundation to layout editing (plans 05 to 10, merged) | |
| 7 | Quick slot keys (plan 11, merged) | 54 to 57 |
| 8 | The class of each character (plan 12: research merged, the app part not yet) | 58, 59 |
| 9 | Combo builder (this plan) | 5, 20, 21, 22 |
| 10 | Applying a layout, by the app or by hand; importing keybinds | 7, 8, 28, 32 |

This plan touches none of the files of plan 12, except `SaveDialog` in part
C. It can be built beside it. Plan 12's branch has decision 0038 and screens
58 and 59: take the next free numbers.

When this plan and a spec disagree, the spec wins. Stop and report. The
conflicts known today are rows 1 and 2 of "Decided by the owner": step 1
writes them into a decision record.

## Before starting

| Needed | For |
|---|---|
| The owner accepted the decision record of step 1 | steps 2 to 12 |
| The owner approved the mocks of step 6 | steps 7 to 12 |
| Part A is merged into `main` | part B |
| Part B is merged into `main` | part C |

If one is missing, stop and ask.

### Decided by the owner, 2026-12-21

Asked as questions by this plan. Rows 1 to 4, 6 and 8 were the plan's
proposals, accepted as written; rows 5, 7 and 9 are the owner's own.

| No. | Topic | Decision |
|---|---|---|
| 1 | Which skill can be added after another. Decision 0003, point 5, allows only pairs seen in footage; the research builder and mocks 5 and 22 allow more (Shadow Slash after Ghost Claw) | Any pair the entry and exit rules allow. A pair that is not `strong` takes the "anything else" time, as `dps-method.md` says, and Checks counts them: "2 links were not seen in footage. Their times are estimates." The search scripts keep to `strong` pairs |
| 2 | A skill still on cooldown, with "Allow waits" on. Mock 22 draws it as not available | It can be added. Its row says "Adds a wait of 0.9 s" and it is added with that wait |
| 3 | A loop that breaks at its restart | No skill turns grey. Checks says "Problem: loop" with the reason, the figures are those of one pass, and it cannot be saved while Loop is on |
| 4 | The combo being built | Kept in this browser, as the research builder does. So leaving never asks "Discard your changes?". Replacing it asks first when it has changes that are not saved |
| 5 | "Start from" | Offers only "Empty combo". To start from another combo, the user opens that combo's page and presses "Open in combo builder" |
| 6 | Phone. No mock shows it | The page works in one column: the combo, then the lists, then Checks and Buffs. Skills move with Earlier and Later; there is no dragging |
| 7 | Skills with no data, movement skills among them | Every skill can be used, also one with no data at all. What has no time or damage recorded is not taken into account for the times and the DPS |
| 8 | "Buff damage bonus" and "Already up when the combo starts" | Not saved with the combo. They are kept with the combo being built, in this browser. A card and the combo's page always show the figures with the bonus on and nothing up |

| 9 | Classes with no research | The builder works for every class. It cannot show the right damage or times there, and users still want to keep the combos of their class |

## Rules for this work

- Three branches and three pull requests into `main`, one after the other:

  | Part | Steps | Branch | Title |
  |---|---|---|---|
  | A, the rules | 1 to 5 | `feat/combo-rules` | `feat: add the rules of the combo builder` |
  | B, the page | 6 to 9 | `feat/combo-builder` | `feat: add the combo builder` |
  | C, saving and opening | 10 to 12 | `feat/combo-builder-saving` | `feat!: save and edit combos` |

  The `!` is there because part C changes what a saved combo may hold. Part A
  has no screen. Part B is complete without part C: the combo is built and kept
  in the browser, and "Save combo" is "not available".
- Before editing any file of `src/components/` or `src/pages/`, invoke the
  skills `component-docs` and `write-stories`.
- No new package. Dragging is written with pointer events, as `LayoutView`
  drags a slot. Never loosen the accessibility check.
- Every figure comes from `src/data/dpsMethod.ts`. The page and its components
  add no formula.
- The rules read the data files only. No skill code, name or number of a
  class is typed into `src/`, and nothing in `src/` asks whether the class is
  Ninja: it asks which files the class has.
- Start each branch from `main` as it is then. `skill-classes.json` came with
  PR 37.

## Inputs

### What exists

| Part | State |
|---|---|
| `src/data/dpsMethod.ts`, `scoreCombo` | scores one pass: times, waits written as `~X`, cooldowns, effects, effects up at the start. It does not score a loop, apply link rules or stop at a break |
| `src/data/skillData.ts`, `researchData.ts` | read `skills.json` and `combos.json` |
| `#/builder` in `src/App.tsx` | the header only |
| "Open in combo builder" on the combo page, "New combo" in the Library | "not available" |
| `scripts/research/ninja-combo-builder.src.html` | the research builder. Its `build` and `check` functions are the model for the rules. It has its own copy of the times (decision 0031) |
| `docs/research/skill-classes.json` (plan 12) | every skill number of the game with its name, classes and spec; each rank has its own number. The app does not read it yet on `main`; plan 12's app part will, only when it reads characters |
| `Toggle`, `TextField`, `SelectField`, `SkillIcon`, `ComboFigures`, `Message`, `PageHeader`, `SaveDialog`, `Button` | to reuse |

### The mocks

Read each page's HTML for the sizes and the texts.

| Mock | Shows |
|---|---|
| 5 | header: "Start from", "Save combo", "Ninja, Succession". Figures: DPS, Duration, Total damage, Skills; switches Loop and Allow waits. The bar of the selected skill: Earlier, Later, Remove, "7. Black Moonlight", "Takes 0.64 s, cut short by Ghost Claw (0.99 s in full)". The combo: one button for each skill, with its start. "Search strings and skills", Strings, Single skills. Checks: timing and one row for each buff. Buffs: "Buff damage bonus", "Already up when the combo starts" with the seconds left |
| 20 | a skill being dragged: a mark where it will land, and Remove reads "Drop here to remove" |
| 21 | waits off, broken at step 4: grey from there, "3 of 10" "Skills counted", and "The combo breaks at step 4. Shadow Slash: ready in 1.4 s. Move it later, or turn on "Allow waits". The grey skills are not counted." |
| 22 | waits on: "Wait 1.2 s" before step 4 with "Remove this wait", and "A wait was added before step 4. Remove it and the skills from there on turn grey." |

The row of a string or a skill has its icons, its name, one line under it, and
its time. The line is the reason it cannot be added ("Shadow Slash: ready in
2.5 s", "Fox Claw cannot follow Shuriken Malice", "Only works as the first
skill"); else "4 skills" for a string, or the input for a skill, with "Faster
after Shuriken Malice" when it is.

### Worked examples

`computed` by hand from `skills.json` on 2026-12-20, with the formulas of
`dps-method.md`. They are the figures of mocks 5, 21 and 22. Melee AP +20 is
up at the start with 6 s left; margin 1.04.

| Combo | Counted | Damage | Duration | DPS |
|---|---|---|---|---|
| `SS FB RR SF FC BH BM GC SS M` | 10 | 560513 | 5.737 s (331 frames) | 97696 |
| `SS FB RR SS SF FC BH BM GC M`, waits off | 3 of 10: Shadow Slash is ready in 1.39 s at step 4 (3 s − 93 × 1.04 / 60) | 123061 | 1.761 s: Red Rain is now the last skill and plays in full, 79.6 frames | 69879 |
| `SS FB RR ~SS SF FC BH BM GC M` | 10, with a wait of 1.239 s (3 s − 1.761 s) | 560513 | 7.125 s | 78665 |

The time in a row of the lists:

| Row | Rule | Example |
|---|---|---|
| A single skill | its "anything else" time; with none, the shortest time it has before any follower | Shuriken Flight 42 frames, 0.73 s. Heart Aiming 11, 0.19 s |
| A single skill that cuts the last skill of the combo short | its time, less what the last skill loses; the usual time is shown struck through | Evasive Malice after Malice: 30 − (18 − 3) = 15 frames, 0.26 s, usual 0.52 s. Shadow Stomp after Malice: 21 − (18 − 13) = 16, 0.28 s, usual 0.36 s |
| A string | the times of its skills joined, the last one at its "anything else" time (decision 0016, point 5) | Reposition chain: 20 + 57 + 38 + 15 = 130 frames, 2.25 s |

Every time is frames × 1.04 / 60.

## Part A: the rules

### 1. The decision record and the specs

Write one decision record, `proposed`, with the nine decisions above, and
ask the owner to accept it. Row 1 changes how decision 0003, point 5, is used
in the builder; 0003 is not rewritten. Row 7 replaces a rule the owner set on
2026-12-18 in `dps-method.md`, "One step without it leaves that quantity out
for the whole combo": name that in the record, with the table of step 2.

In the same change:

- `dps-method.md`: how a loop is scored (step 4), what is counted when a combo
  breaks (step 2), and the worked examples above. Take the loop out of the
  list of what the app does not score.
- `app-screens.md`: a section "Combo builder" with the rules of steps 2 to 4
  as tables, and its open question on loops answered.
- `dps-method.md`, "What is shown when data is missing": rewritten to the
  table "A step with no data" of step 2.
- `research-data-files.md`: a `~X` is allowed in any combo of a saved record,
  not only in loops; the ready-made files keep their rule. A step of `seq` may
  be a skill number of `skill-classes.json`. The new codes of step 3.
- `ninja-succession-timings.md`, "Movement skills": the builder no longer uses
  placeholder times.
- `app-screens.md`: "New combo" and the builder's Class field (step 8).

### 2. May it follow, and where does the combo break

Pure functions in `src/data/`, beside `dpsMethod.ts`. They take the skill data
as an argument, so another class works with its own file.

| Check, in this order | Fails when | Words |
|---|---|---|
| First skill | a skill with `after: []` is not the first | "Only works as the first skill" |
| Entry | the skill has `after` and the skill before is not in it. A part counts as its skill (`BH1` as `BH`) where the list names the skill | "Fox Claw cannot follow Shuriken Malice" |
| Exit | the skill before has no time before this one: no `times` entry for the pair and no `frames`. Today the first hit of Beheading, Heart Aiming, Decapitation and Moon Dive | "Red Rain cannot follow Decapitation" |
| After a wait | the skill before has neither `whole` nor `frames`, so it cannot play in full. Today the first hit of Beheading and Heart Aiming | "Cannot wait after Heart Aiming" |
| Last skill | the last skill has no time when nothing follows it: no `whole`, `end` or `frames`. It is grey until a skill follows it | "Heart Aiming cannot be the last skill" |
| Cooldown | the skill, or the skill it is a part of, started less than its cooldown ago, in counted seconds | "Shadow Slash: ready in 1.4 s" |

- The first step that fails is the break. That step and every step after it are
  grey: they have no start, deal nothing and apply no effect.
- The figures are those of the steps before the break, scored as a combo that
  ends there: the last counted skill plays in full.
- A wait fixes a cooldown (decision 0016). It also fixes the exit check when
  the skill before has a `whole` time: Decapitation and Moon Dive may be
  followed by any skill after a full cast, a wait of 0 s (timings spec, "Link
  rules"). It never fixes an entry rule: a skill whose `after` names the skill
  before it does not start after a wait (decision 0003, point 6).
- A pair that is not in `pairs.strong`, and whose first skill is not in
  `pairs.any_after`, is counted as "not seen in footage" (row 1).

#### A step with no data

Row 7. A skill has a time when `skills.json` gives it one before some
follower, in full, or at the end; it has damage when it has `hits`.

| The step has | Time and rules | Damage |
|---|---|---|
| a time and damage | as above | counted |
| a time, no damage | as above | adds none |
| no time, whatever else it has | it is never a break and never grey. It takes 0 s and has no cooldown. Every check and every time is worked out as if it were not in the combo: in `M NS EM`, Malice is cut short by Evasive Malice, 3 frames | adds none, also when it has `hits`: damage with no time would raise the DPS |
| a time, no cooldown (`null`) | its cooldown is never a break | counted |

| The combo has | Shown |
|---|---|
| a time for every step | the figures |
| a time for some steps | the figures of those steps, "Skills" counting every step, and one line in Checks, on the combo's page and under the figures of its card: "2 skills have no timings. They add no time and no damage." |
| a time for no step, or a class with no `skills.json` | the number of skills only. No Checks, no Buffs, no "Allow waits" |

- This holds wherever `scoreCombo` is used, so a saved combo shows the same
  figures on its page as in the builder. The ready-made combos do not change:
  C1 has every time, and B1 to B4 have their timings off, where damage stays
  the plain sum of every step.
- The rules the timings spec gives for movement skills (which skills each cuts
  short, the entries they open) are not applied until they are measured. Say
  so in the decision record.
- A use inside its own cooldown is a break. The reduced damage of Fox Claw
  (decision 0003, point 7) is not built here.

Extend `scoreCombo` so that it returns the break and its reason; do not write
a second walk over the combo. What the combo page shows for the ready-made
combos must not change: its tests are the check.

### 3. Changing a combo

The combo being built is a list of steps, each a skill code and whether a wait
comes before it. A string is added as its skills; it is not kept as a string.

| Change | Result |
|---|---|
| Add a string or a skill | at the end |
| Earlier, Later, or a drop | the skill moves one place, or to where it is dropped. A wait before it does not move with it |
| Remove a skill | the wait before it goes too |
| Remove a wait | only that wait |
| Turn "Allow waits" off | every wait goes |

After each change except "Remove a wait", with "Allow waits" on: a wait is
written before every step that a wait fixes (step 2), from the first step to
the last, and a wait of 0 s that no longer fixes anything is taken away.
After "Remove a wait" nothing is added, so the combo turns grey there
(decision 0016, point 4) until the next change.

The lists: one function returns, for each string and each single skill, whether
it can be added now, the reason if not, the wait it would add, its time and
its usual time. It tries the combo with the row added and reads the result of
step 2; a string is refused for the first of its skills that breaks.

| List | Holds |
|---|---|
| Strings | every entry of the class's `combos.json` with `kind` `string`, in the file's order. No list for a class without the file |
| Single skills | every skill of the class and spec, below. One with no time says "No timings" in place of its time, and can always be added |

Which skills a class and spec has:

| The class has | Skills | A step is saved as |
|---|---|---|
| a `combos.json` (Succession Ninja) | every skill code of the file, in its order: the 19 with a time, then the others. Ghost Step and Alert Stance get a code, so all seven movement skills of the timings spec are there; take `GS` and `AS` from the research builder unless a code is already in use. No entry is added to `skills.json` for them: an entry there means the skill has data | its code |
| none | from `skill-classes.json`, by the rule "Which version of a skill" below. By name | its skill number, as text (decision 0027, point 3) |

#### Which version of a skill

Decided by the owner, 2026-12-21. A skill is one name without its rank number
and without `Prime:`, `Succession:` or `Absolute:` in front. It has up to three
versions; the list has one row for each skill, with the first version that
exists, at its highest rank (decision 0006):

| The combo's spec | Main weapon skills (`spec` left out, and Succession ones) | Awakening skills (`spec` Awakening) |
|---|---|---|
| Succession | Prime (`Prime:` or `Succession:`), else Absolute, else base | not listed |
| Awakening | Absolute, else base. Never Prime | the highest rank |
| Ascension, Talent | as Awakening: these classes have neither Prime nor Awakening skills in the table | none exist |

Skills whose name starts with `Black Spirit:` are left out: each is another
version of a skill that is listed.

Worked example, Ninja, from the table as read on 2026-12-20:

| Skill | Versions in the table | Succession | Awakening |
|---|---|---|---|
| Black Moonlight | Ninjutsu: Black Moonlight I to V (1654 to 1658), Absolute: Black Moonlight (3121), Prime: Black Moonlight I and II (4702, 4703) | 4703 | 3121 |
| Ninja Step | Ninja Step I to III (1682 to 1684) | 1684 | 1684 |

- Which rank is the highest, and which base skill an Absolute or Prime
  belongs to, is worked out once, by `skill_classes.py`, and written to the
  table; the app does not work it out from names. The script already groups
  the ranks of a skill to find the Awakening ones: read it first. The new
  fields go in `research-data-files.md`, and how they were found in
  `skill-classes.md`.
- A base skill may have a prefix the others lack: "Ninjutsu: Black Moonlight"
  is the base of "Absolute: Black Moonlight". Match a base whose name is the
  skill's name, or ends with `: ` and that name.
- Tried on 2026-12-21 with that rule: every Absolute of Kunoichi (23) and
  Warrior (22) finds its base. Ninja has two that do not, Shuriken Flight and
  Shuriken Malice, whose base is written another way. Such a skill is listed
  twice, once as its Absolute and once as its base. The script counts them
  for each class in `skill-classes.md`; do not add a list of exceptions by
  hand without asking.
- A Prime with no base (Prime: Red Rain) is a skill of its own, listed for
  Succession only.
- The table is large (7,550 skills). The app loads it only when a class
  without a `combos.json` is chosen, or when a combo of skill numbers is
  shown, never with every page.
- A skill number shows its name from the table wherever the app shows the
  skill: the builder, the combo's page, a card. With no name, its number. It
  has no icon; the fallback of `SkillIcon` is used (decision 0027).
- A Ninja Succession combo may only hold codes, another class only numbers.
  The two are not mixed.

Search matches the name of a string, and the names of its skills.

### 4. Loops and buffs

- **Loop on:** the last skill must be allowed before the first, by the checks
  of step 2, and every cooldown must be met on every pass. With waits allowed,
  a wait back to the start is written on the first step (`~` on the first
  skill, as `combos.json` does).
- **Scoring:** one pass in its steady state, each pass starting with the
  effects left from the pass before (`dps-method.md`, "Self-buffs and
  debuffs"). "Already up when the combo starts" is not used and is "not
  available" while Loop is on.
- **Checks, one row for each effect of `skills.json`:** the longest time
  between two skills that apply it, counting the time from the start with the
  seconds left, and for a loop the time round the restart.

  | State | When | Words |
  |---|---|---|
  | OK | at most the effect's `seconds` | "Longest time without renewing it: 4.4 s. It lasts 10 s." |
  | Problem | longer | the same line; the row says "Problem" |
  | Problem | never applied, and not up at the start | "Never applied." |

  A buff that drops does not turn skills grey and does not stop Save: the
  DPS already shows it.
- The first 10 s of a loop are not shown here. `dps-method.md` keeps the rule.

Check the loop scoring against `python scripts/research/ninja_loop_search.py
--check "<seq>"` on two loops, one with a wait, and put one in `dps-method.md`
as a worked example. If the two differ, stop and report: do not adjust either.

### 5. Check part A

- `npm run lint`, `npm run build`, `npm test`, `npm run build-storybook` and
  `python scripts/research/research_data.py` pass.
- C1 still gives 104670 `%/s` and 9.620 s.

Tests worth adding, each seen to fail first. Expected values are the worked
examples above.

| Test | Mistake it catches |
|---|---|
| A combo broken at step 4 counts 3 skills, 1.761 s | scoring the grey skills, or leaving Red Rain cut short |
| The same combo with a wait: 1.239 s, 7.125 s | measuring the wait from the cut time of the skill before |
| Black Moonlight does not start after a wait | checking its entry rule against the skill before the wait |
| `M NS EM` lasts as long as `M EM`, and Fox Claw still cannot follow `M NS` | timing or checking against a skill with no time |
| A combo with Ankle Cutter in it has the damage of the same combo without it | counting damage that has no time |
| Black Moonlight for an unresearched class with Ninja's rows: 4703 for Succession, 3121 for Awakening, each once | one row for each rank, or Prime offered to Awakening |
| A combo that ends in Heart Aiming counts the skills before it | giving the last skill a time of 0 |
| Evasive Malice after Malice shows 0.26 s, usual 0.52 s | showing the skill's own time |
| A loop whose first skill is on cooldown at the restart is a problem | checking one pass only |

## Part B: the page

### 6. Mocks

Mocks 5 and 20 to 22 are approved. Draw the states they lack, in Claude
Design, from the components in Storybook, with the next free numbers:

| Mock | Shows |
|---|---|
| Empty combo | no skill yet: what the combo area and the figures say, the bar of the selected skill with nothing selected |
| Loop | Loop on: the mark back to the start, a wait at the restart, "Problem: loop", "Already up" not available |
| Waits on | a row that says "Adds a wait of 0.9 s"; "links not seen in footage" in Checks |
| Longest | 40 skills: how the combo wraps, and the longest skill name in the bar without moving its buttons |
| Skills with no timings | Ninja: a skill with "No timings" in the list, the same skill in the combo with no start of its own, its text in the bar, and the line in Checks |
| A class with no data | the Class field; a Kunoichi combo: skills by name with no icon, no Strings, no figures but "Skills", no Checks or Buffs. The longest skill name of the table in a row and in the bar |
| Phone | the page in one column (row 6) |

### 7. Components

Reuse first. The new ones this plan expects, and why. Confirm each in
Storybook with `component-docs` before making it; extend an existing one where
that is enough.

| Component | Does | Why new |
|---|---|---|
| `ComboStrip` | the combo: a button for each skill with its start, grey ones, wait chips, the drop mark; selecting, dragging | `StepTable` only shows |
| `SelectedSkillBar` | Earlier, Later, Remove and the text of the selected skill | fixed places (decision 0016, point 1) |
| `PickList` | the rows of strings and skills, with the reason, the time and the struck time | `ChoiceRows` and `TickRows` choose, they do not add |
| `CheckList` | the rows of Checks | `Message` is one message |
| `EffectsUp` | the tick boxes with the seconds left | nothing has a number beside a tick box |

- `ComboFigures` gets "3 of 10" and "Skills counted". `Toggle`, `TextField`
  and `SelectField` are used as they are.
- **The bar:** its buttons never move and the text never pushes them. With
  nothing selected the buttons are "not available". A text too long is cut
  with dots. Its text: "Takes 0.19 s"; when cut short, "Takes 0.64 s, cut short
  by Ghost Claw (0.99 s in full)".
- **Dragging:** a press that moves less than 4 px selects. A drop on Remove
  removes the skill. Escape puts it back. Everything a drag does, Earlier,
  Later and Remove do too, so the keyboard and the phone lose nothing.
- **Colour is never the only sign:** a grey skill is named "4. Shadow Slash,
  not counted", a row that cannot be added says why, and Checks says "OK" or
  "Problem" in words.
- A change is told to screen readers in the status line: "Fatal Blow added",
  "A wait was added before step 4".

### 8. The page

`src/pages/Builder/`, with its data from outside, as the other pages.

- **Class.** A field with every class and its specs, as "Ninja, Succession",
  the same as in New layout. It starts on "Ninja, Succession". Changing it
  empties the combo, after the question of step 9 when there is something to
  lose. A combo opened from its page sets it.
- For a class with no `skills.json` the page is the same, with less on it:
  the table of step 2. Loop still works: it only says what kind of combo it
  is.
- The messages under the combo are those of mocks 21 and 22. Only the first
  break is named.
- Rows that cannot be added stay in their place in the lists; they are not
  moved to the end.

### 9. The combo being built

- Kept in local storage as `bdo-combo:builder`: the class and spec, the steps,
  Loop, Allow waits,
  Buff damage bonus, the effects up, and which combo it was opened from. It is
  not a record, so neither export nor the folder has it. Add it to the table
  "Where it is kept" of `saved-data.md`.
- An entry that cannot be read, or that names a skill the files no longer
  have, starts an empty combo.
- "Start from" has "Empty combo" only (row 5). Choosing it empties the combo;
  it asks "Replace the combo you are building?" first when the combo has
  changes that are not saved. With no part C yet, that is any combo that is
  not empty.
- "Save combo" is "not available" until part C.

Check part B: the commands of step 5 pass. With the built app, build the first
worked example by pressing rows, with Melee AP up for 6 s: the page shows
97,696, 5.74 s and 560,513%. Move the second Shadow Slash to step 4: 69,879,
1.76 s, "3 of 10". Turn Allow waits on: "Wait 1.2 s", 78,665, 7.13 s. Reload:
the combo is still there.

## Part C: saving and opening

### 10. Saving

- **Save combo** opens `SaveDialog`. It writes a combo record with the class
  and spec of the builder, whose `entry` is
  `kind` (`combo`, or `loop` with Loop on), `seq` with its `~`, and `source`
  `user, <date>`, so its timings are on. A combo opened from a ready-made one
  keeps `from`. No `strings`.
- "Not available", with the reason beside it, while the combo is empty, has
  grey skills, or is a loop with a problem.
- **A saved combo opened in the builder:** the button is "Save changes" and
  writes the same record, keeping its name and characters. In its saved links,
  the `steps` of a slot are dropped where the step no longer holds that slot's
  skill, as Save changes of a layout does. Add both rows to "Changing" in
  `saved-data.md`.
- After saving, the builder keeps the combo and says "Saved" until the next
  change.
- "Changes that are not saved", for the question "Replace the combo you are
  building?": the steps differ from the combo it was opened from, or from
  empty when it was opened from none.
- `scoreCombo` scores a loop from step 4, so a saved loop shows its DPS on its
  card and its page. B3 and B4 keep their timings off.

### 11. Opening

| From | Does |
|---|---|
| "Open in combo builder" on a combo's page, ready-made or saved | opens `#/builder` with that combo, after the question of step 10. It is the only way to start from another combo (row 5). One our times cannot follow, such as B2, opens with its grey part |
| "New combo" in the Library | opens `#/builder` with an empty combo, after the same question. Its class is the one the Library is filtered by, else "Ninja, Succession" |
| A combo whose steps are neither codes nor numbers the files know | opens all the same: such a step shows what is saved, and can be moved or removed |

The research builder page stays in `scripts/research/` for now. Removing it,
and its own copy of the times, is a separate change once the owner has used
the app's builder.

### 12. Check part C

- The commands of step 5 pass.
- Build the first worked example, save it as "Test combo", open it from the
  Library: its page shows the same duration, and the DPS with nothing up
  (97,501, from 559,395%).
- Open it in the builder, remove the last skill, Save changes, reload: the
  Library has one "Test combo", with 9 skills.
- Open C1 from Browse in the builder and save it: the Library has a copy, and
  C1 on Browse is unchanged.
- Choose "Kunoichi, Awakening", add five skills, turn Loop on, save, reload:
  the Library has it, its page lists the five by name, with no figures.

Tests worth adding, each seen to fail first:

| Test | Mistake it catches |
|---|---|
| Saving a changed combo drops the `steps` of a slot whose step now holds another skill | a layout lighting the wrong slot |
| A combo with a grey skill is refused by the save function, not only by the button | saving through "Start from" or a second tab |

## Known risks

| Risk | What the plan does |
|---|---|
| The loop scoring differs from the Python search | step 4 compares two loops and stops if they differ |
| Extending `scoreCombo` changes a figure on Browse or the combo page | the worked examples of `dps-method.md` are tests already |
| Users can build combos on times that were never measured (row 1) | Checks counts those links |
| A skill with no time placed between two skills hides that the link is not possible in the game, and a combo with many such skills shows a DPS of the few that are timed | Checks, the page and the card say how many skills are left out |
| The list of a class with no research has passive skills in it, and a few skills twice where the names of the versions do not match | the script counts the unmatched ones; the mock of step 6 shows the list to the owner before it is built; search finds a skill by name |
| The table of every class slows the first page | loaded only when needed (step 3) |
| Two tabs build at once | the last change wins; it is one entry in local storage |
| Dragging by pointer events on a touch screen | Earlier and Later do the same |

## Out of scope

- Custom times and "ignore timings" (decision 0027, points 5 to 7). Strings,
  icons, inputs and times for a class with no research.
- Choosing skills by number in a layout of such a class: `SkillDialog` keeps
  what it lists today.
- Times and rules for movement skills, the reduced damage of a use during its
  cooldown, Black Spirit's Rage, the time margin as a choice, the first 10 s of a loop.
- A search that proposes the best combo, phases (opener, burst, filler), and
  the filler question of `product.md`.
- Undo, "Copy as text", Share.
- Assigning a layout from the builder: the combo's page does it.

## Done when

Part A:

- [ ] The rules say where any combo breaks and why, from the data files alone.
- [ ] A step with no time changes neither the times nor the damage.
- [ ] The three worked examples come out as written.
- [ ] A loop is scored, and agrees with the research script.

Part B:

- [ ] A combo can be built, reordered by dragging and by buttons, and emptied.
- [ ] A broken combo is grey from the break, or gets a wait, as decision 0016.
- [ ] The lists say why a row cannot be added, and what it would take.
- [ ] A skill with no time can be added anywhere and changes no figure.
- [ ] A combo can be built for a class with no research, from its skills by
      name.
- [ ] The page works at 1440 and 390 px, with the keyboard alone.

Part C:

- [ ] A combo can be saved, opened again, changed and saved again.
- [ ] Any combo of the class opens in the builder, and a ready-made one never
      changes.

All: every interactive component has a story that uses it and checks the
result, and the specs say what was built.
