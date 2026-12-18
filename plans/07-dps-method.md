# Plan 07: DPS method in the app, and DPS on Browse

Written: 2026-12-18. This plan is disposable. Durable results go to
`specs/`. Read `AGENTS.md` first, then
[dps-method.md](../specs/dps-method.md),
[ninja-succession-timings.md](../specs/ninja-succession-timings.md),
[research-data-files.md](../specs/research-data-files.md),
[app-screens.md](../specs/app-screens.md),
[ui-workflow.md](../specs/ui-workflow.md),
[design-standard.md](../specs/design-standard.md) and decisions
[0003](../specs/decisions/0003-combo-build-rules.md),
[0008](../specs/decisions/0008-one-file-for-combos-and-layouts.md),
[0027](../specs/decisions/0027-combos-and-layouts-without-skill-data.md) and
[0031](../specs/decisions/0031-dps-in-typescript-and-one-skill-data-file.md).

## Goal

The app works out a combo's damage, duration and DPS itself, in TypeScript,
from one skill data file that the Python scripts read too. Browse shows DPS
and duration on the cards that have them and gets its "Order by" field.

The method is written once, as plain functions with no screen, and returns
every figure the later pages need (start, length, damage, bonus and DPS so
far of each step), so the combo page and the combo builder add no formula
of their own.

Order of the plans (plan 06 has the version before this one):

| Order | Work | Screens |
|---|---|---|
| 1 | Foundation (plan 05, merged) | 27, the header |
| 2 | Browse (plan 06, merged) | 1, 11, 12, 15 |
| 3 | DPS method in the app; DPS, duration and "Order by" on Browse (this plan) | 1, 15 |
| 4 | Combo and layout page, read-only | 2, 3, 13, 16, 25, 36, then 23, 26 |
| 5 | Library and saving | 4, 14, 6, 34, 35 |
| 6 | Building and editing a layout | 10, 18, 19, 29, 30, 31, 33, 37, 9, 17, 24 |
| 7 | Combo builder | 5, 20, 21, 22 |
| 8 | Applying a layout, importing keybinds | 7, 8, 28, 32 |

When this plan and a spec disagree, the spec wins. Stop and report.

## Rules for this work

- One branch and one pull request into `main`. Suggested branch:
  `feat/dps-method`. Suggested title:
  `feat: compute DPS in the app and order Browse by it`.
- No game number from memory. Every number in `skills.json` is copied from
  the place step 2 names.
- No new dependency. The method needs none.
- Before editing any interface file (step 5), invoke the skills
  `component-docs` and `write-stories`, as the Storybook section of
  `AGENTS.md` says. Reuse `SelectField`, `Button`, `Card` and `Toggle`
  before making anything new.
- Never loosen the accessibility check.

## Inputs

Checked on 2026-12-18, on `2fad9e5`.

| Fact | Value |
|---|---|
| Game data | Patch of 2026-12-17 read: no Ninja change, no all-class combat change. Tooltips of the 18 combo skills read again: unchanged (`docs/research/ninja-succession/patches.md`, `skills.md`) |
| Specs | `dps-method.md`, `ninja-succession-timings.md` and decision 0031 were brought up to date and accepted by the owner on 2026-12-18. `research-data-files.md` and `app-screens.md` are `accepted` |
| Skill data now | Typed in `scripts/research/ninja_combo_search.py`: `DMG`, `CD`, `CDKEY`, `GEN`, `OVR`, `END`, `WHOLE`, `ENTRY`, `STRONG`, `WEAK`, `INPUT`, `BUFFS`, `BONUS`, `BUFF_KEY`. `ninja_loop_search.py`, `ninja_easy_search.py` and `build_combo_builder.py` import it. The research combo builder page has its own copy of the times |
| App now | `src/data/browse.ts` gives every combo card one number, "Skills". `Card` already takes any list of numbers. `BrowsePage` has no "Order by". The filters are kept in the address by `BrowseRoute.tsx` |
| Combos Browse lists | C1, B1, B2 (`combo`), B3, B4 (`loop`) |
| Mocks 1 and 15 | "Order by" is a field in the filter row, between Class and Loops only, showing "DPS, highest first". Card numbers: "104,670" over "DPS (%/s)", "9.62 s" over "Duration" |

What each card shows after this plan
([dps-method.md](../specs/dps-method.md), "What is shown when data is
missing"):

| Combo | Card numbers | Why |
|---|---|---|
| C1 | DPS 104,670; Duration 9.62 s | damage and time for every step |
| B1 | Skills 21 | a community combo: timings off (owner, 2026-12-18) |
| B2 | Skills 22 | the same |
| B3 | Skills 14 | the same |
| B4 | Skills 15 | the same |

Left-overs in the script, found on 2026-12-18. Copy the script as it is in
step 2, so its results do not change, and report these again. (A third
one, Fox Claw not allowed after Dark Frenzy, was fixed on 2026-12-18 on
the owner's answer; the searches of the strings spec were run again and
gave the same figures.)

| Left-over | Where |
|---|---|
| The script has a time for Moon Dive before Cut Throat (38) that no allowed pair uses | `OVR` |
| `END` has times for Moon Dive (59) and Decapitation (95) that `WHOLE` always replaces | `END`, `WHOLE` |

## Steps

### 1. The owner's answers

Nothing to do here; read it before step 2. The owner accepted
[dps-method.md](../specs/dps-method.md),
[ninja-succession-timings.md](../specs/ninja-succession-timings.md) and
[decision 0031](../specs/decisions/0031-dps-in-typescript-and-one-skill-data-file.md)
on 2026-12-18, and gave these answers, which are written in the specs:

| Question | Answer | Written in |
|---|---|---|
| Where does the app read skill data from? | One JSON file per class and spec, read by the scripts and the app | decision 0031 |
| What does a combo show when data is missing? | Damage and time are separate. Both: DPS. Time only: duration. Damage only: no DPS; total damage and shares on the combo page. Neither: the skills | dps-method.md; app-screens.md |
| What does "Order by" offer? | DPS and Duration, with a button that turns the order round | app-screens.md |
| Can Fox Claw follow Dark Frenzy? | Yes, as a slow cast, not the fast one | timings spec; the script |
| What do B1 to B4 show? | Nothing about them changes. Each is a combo with its timings off: no DPS, no duration. Their own time values may come later, after the screens are built | dps-method.md; app-screens.md |
| Where does a combo with no figure go in the order? | As if the figure were 0 | app-screens.md |

No question is open. If one comes up, ask before building on a guess.

If the owner changes the missing-data rule or the file's shape, stop and
update the spec or the record first.

### 2. `skills.json`

`docs/research/ninja-succession/skills.json`, with the shape of decision
0031. Nothing is typed from memory:

| Field | Copied from |
|---|---|
| `hits`, `crit_bonus`, `cooldown` | `docs/research/ninja-succession/skills.md` Table 1 (tooltips, read again 2026-12-18). The hits the method counts are the ones whose sum is the `base_pct_total` of the skill's row in Table 2 (Fox Claw: attack 2 only, 15660; Shadow Slash: 1 hit; Ghost Claw: all three) |
| `input` | `INPUT` in the script |
| `frames`, `end`, `whole`, `times` | `GEN`, `END`, `WHOLE`, `OVR` in the script. Check each against the tables of the timings spec; report any that differ |
| `after`, `pairs` | `ENTRY`, `STRONG`, `WEAK` in the script, and Smokescreen in `any_after` |
| `effects` | `BUFFS`, `BONUS`, `BUFF_KEY` in the script |
| `checked`, `region`, `patch` | `2026-12-18`, `NA/EU`, `live as of 2026-12-18`, unless the data is checked again |

- Skills the listed combos use and the script does not know, Ankle Cutter
  and Crescent Slash: `hits` and `crit_bonus` from Table 1, `cooldown` and
  `frames` `null` (both `unverified`). Crescent Slash's crit bonus is on its
  extra attacks only; the sheet's row T33 counts it on every hit. Use the
  sheet's reading, so the number matches Table 2, and say so in the file's
  spec. If `hits` needs a crit bonus of its own for this, stop and ask.
- Beheading the Dead, first hit (`BH1`): its own `hits` (6804 x 2); its
  cooldown comes from `BH` through `of` in `combos.json`.
- Check: for every skill, `hits` and `crit_bonus` through the formula of
  `dps-method.md` give the value in `DMG` to the last digit. A one-off
  check; do not commit it.

Then make the scripts read it:

- `research_data.py`: load it, and check it with the other files: every
  code is a code of `combos.json`; every skill in `times`, `pairs`, `after`
  and `effects` has an entry; numbers are numbers. `research-data-files.md`
  gets a section for the file, with every field of decision 0031.
- `ninja_combo_search.py`: build `DMG`, `CD`, `GEN` and the rest from the
  file instead of typing them. The names stay, so the scripts that import
  it need no change.
- Before and after, save the output of `--table C1`, `--strings`,
  `--table C1 --have AS,AP,DP`, `--nobonus --table C1` and
  `python scripts/research/build_combo_builder.py`. None may change by one
  character, the built page included.
- The research combo builder page keeps its own copy of the times
  (decision 0031, Consequences). Do not edit it.

### 3. The method, in TypeScript

In `src/data/`: one file that reads `skills.json` (Vite's JSON import, the
file stays where it is, like `combos.json`) with types for its fields, and
one file with the method. Plain functions; no component, no router.

One entry point: a combo's sequence, the skill data and the options in,
the result out.

| Option | Default | From |
|---|---|---|
| margin | 1.04 | dps-method.md, Constants |
| buff bonus on or off | on | "Self-buffs and debuffs" |
| effects already up at the start, with the seconds left | none | the same section |
| timings on or off | on for a combo whose `source` starts with `computed` or `user`, off for the others | "What is shown when data is missing" |

| Result | When it is there |
|---|---|
| each step: skill, start, best frames, counted frames, bonus, damage, DPS, share, combo DPS so far | the parts that need time only when every step has a time; the parts that need damage only when every step has damage |
| total damage | every step has damage (with no times, or timings off: the plain sum, no bonus) |
| duration | timings are on, every step has a time and no use is inside its own cooldown |
| DPS | both |
| what is missing | the first step without a time, without damage, or inside its cooldown, so a page can say why |

Rules to follow, each from the spec, none from the script's code:

- Which time a use takes: the table of that name in dps-method.md.
- The bonus: the rules table of "Self-buffs and debuffs". Two that are easy
  to get wrong: the skill that applies an effect does not gain from it, and
  the 10 s are counted time, not best frames.
- A cooldown starts when the skill starts; a part of a skill shares its
  cooldown (`of`). A use inside its cooldown leaves the combo with no
  duration, as the scripts do; the on-cooldown damage of dps-method.md is
  not built here.
- A `loop` gets its damage and no duration: scoring a loop (waits, the
  steady state) is not in this plan.
- Link rules (`pairs`, `after`) are not applied when a listed combo is
  scored. They are for the combo builder's plan.
- `times` in `combos.json` is not read.
- Every constant is written once, with the spec's name for it.

### 4. Tests for the method

`AGENTS.md` asks for all four test conditions, so each test below is a
candidate: keep it only if you saw it fail for the mistake named. Expected
values come from the worked examples of
[dps-method.md](../specs/dps-method.md) and the C1 table of
[ninja-succession-strings.md](../specs/ninja-succession-strings.md), typed
into the test, never from running the TypeScript.

| Behaviour | Expected | Mistake it catches |
|---|---|---|
| C1 as a whole | 1006927.84 damage, 9.620 s, 104670 `%/s` | any wrong time, damage or rounding in the chain |
| The start of C1, steps 1 to 5 | bonus +0%, +5%, +5%, +9%, +16% | the applying skill gaining from its own effect |
| C1 with the bonus off | 878113.77, 91280 `%/s` | the bonus leaking into the plain sum |
| C1 with all three effects up at the start | 105885 `%/s` | effects at the start ignored or given to no step |
| The last skill of C1 | Evasive Shuriken Malice takes 24 frames, not 30 | the last skill timed as if another followed |
| A sequence with a step that has no time (your own, such as Heart Aiming then Fatal Blow) | its damage, no duration, no DPS | a missing time counted as 0, giving a DPS |
| B1, a community combo | damage 878113.77 (no bonus), no duration, no DPS | a combo with its timings off being timed because our tables can time it |
| An effect that runs out (a short sequence of your own, worked out by hand in the test's comment) | the skill starting 10 s or more after the effect gets no bonus | the 10 s measured in best frames, or never ending |

Two cases that take the same path are one test. No test for the file
reader, the types or the constants.

### 5. Browse

Invoke `component-docs` and `write-stories` first.

`src/data/browse.ts`:

- A combo's numbers, in the card's order: with a DPS, "DPS (%/s)" then
  "Duration"; with a duration only, "Duration"; with neither, "Skills", as
  now. Formats from mock 1: DPS as a whole number with thousands separators
  ("104,670"), duration with two decimals and the unit ("9.62 s").
- Each combo item also carries its DPS and duration as numbers, or nothing,
  for the order. The page orders; it does not compute.

`BrowsePage` and `BrowseRoute`:

- "Order by", from mocks 1 and 15: a `SelectField` with "DPS" and
  "Duration", and beside it a `Button` that turns the order round. Its
  label says the order now: "Highest first" or "Lowest first" for DPS,
  "Shortest first" or "Longest first" for duration. It starts on DPS,
  highest first. Shown only when browsing combos
  ([app-screens.md](../specs/app-screens.md)).
- The mock shows one field reading "DPS, highest first"; the owner's answer
  of 2026-12-18 splits it in two. Use the kinds of button the design
  standard has. If the pair needs a look the standard does not have, add
  the part to "Parts" first (rule 6) and name it in the report.
- A combo with no figure for the chosen order counts as 0: last with the
  highest first, first when turned round. Combos with the same figure keep
  the order of the file.
- The order is a filter like the others: kept in the address, written only
  when it differs from the start (`order=duration`, `dir=up` or the names
  you choose; say which in the report), and "Clear filters" does not
  change it unless the mock's empty state says so.
- At 390 px the filter row wraps; no sideways scroll, and choosing the
  longest and the shortest option moves no button.

Stories:

- `Card`: the story that shows made-up DPS numbers now uses C1's real ones;
  a story with a duration only.
- `BrowsePage`: the combos story shows C1 with its DPS and the others with
  their skill counts, ordered. One play function for what the parts do
  together: choosing "Duration" and turning the order round changes which
  card comes first. Use story data with at least three combos that have
  figures (say so in the story), because the real data has too few to show
  an order.

### 6. Specs to update in the same change

| File | Change |
|---|---|
| `specs/research-data-files.md` | a `skills.json` section with every field; the file in the table at the top; "Damage, frames, cooldowns, link pairs and usual inputs … stay in the scripts" rewritten |
| `specs/ninja-succession-timings.md` | "The table, both pair lists and the search are in `ninja_combo_search.py`" now names `skills.json` |
| `specs/ui-workflow.md` | nothing, unless a folder is added |
| `specs/design-standard.md` | a part, only if step 5 needed one |
| `docs/research/README.md` | a line for `skills.json` |
| `scripts/research/ninja_combo_search.py`, `research_data.py` | their opening text says where the data is now |
| `AGENTS.md` | nothing: `research_data.py` already runs in `checks` |

### 7. Check and report

- `npm run lint`, `npm run build`, `npm test`, `npm run build-storybook`
  and `python scripts/research/research_data.py` all pass.
- The script outputs of step 2 are identical before and after.
- Break `skills.json` on purpose (an unknown code, a missing skill) and see
  `research_data.py` name it; restore it.
- Every changed story at 1440 and 390 px: no sideways scroll; the cards and
  the filter row look like mocks 1 and 15.
- The checks of the design standard pass: no colour, size or spacing typed
  by hand in the new styles, no main button on the page, everything
  pressable at least 44 px high.
- `npm run build`, `npm run preview`, open the address ending in
  `/bdo-combo/`: C1 shows 104,670 and 9.62 s; B1 to B4 show their
  skill counts; the order changes with the field and the button; Back and a
  reload keep it; no failed request.
- Report: each test kept with the mistake it catches and that it was seen
  failing, each candidate dropped and why, the left-overs in the script (Inputs), the stories to look
  at, and any part added to the design standard. Tell the owner about the
  `ui-review` skill.

Mocks 1 and 15 stay in `docs/design/`: Save and the Library count are not
built yet.

## Out of scope

- Searching for combos, and scoring loops. The Python scripts keep both.
- The combo page, the combo builder, and checking link rules while
  building.
- Changing attack speed, Black Spirit's Rage, on-cooldown damage.
- Measuring the bonus values or any missing time. They are open questions
  of the specs.
- The research combo builder page.
- Moving the data files out of `docs/research/`.

## Known before the next plan (combo and layout page)

- The Combo tab of mock 2 needs, per step: start, length, damage, the
  change in combo DPS from the step before, and the combo DPS so far. The
  method of step 3 already returns them.
- A combo with damage and no times shows its total damage and shares there
  (owner, 2026-12-18); mock 2 has no such state, so it needs a design.
- The input shown for a step is the one pressed in that combo (Black
  Moonlight after Fox Claw: LMB). `links[].inputs` in `layouts.json` has
  them per layout; `skills.json` has the usual one.

## Done when

- [ ] `skills.json` exists, `research_data.py` checks it, and the scripts
      read it with their outputs unchanged.
- [ ] The app works out C1's damage, duration and DPS as the specs give
      them, and gives no duration or DPS to a combo with a missing time or
      with its timings off.
- [ ] Browse shows DPS and duration on the cards that have them, the
      number of skills on the others, and can be ordered by DPS or
      duration in both directions, with the order kept in the address.
- [ ] Every test kept was seen failing for its mistake; the page has one
      story that orders the cards and checks the result.
- [ ] Every command of step 7 passes.
