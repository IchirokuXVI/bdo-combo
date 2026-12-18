# Plan 08: Combo and layout page, read-only

Written: 2026-12-18. This plan is disposable. Durable results go to
`specs/`. Read `AGENTS.md` first, then
[ui-workflow.md](../specs/ui-workflow.md),
[design-standard.md](../specs/design-standard.md),
[app-screens.md](../specs/app-screens.md),
[dps-method.md](../specs/dps-method.md),
[research-data-files.md](../specs/research-data-files.md) and decisions
[0013](../specs/decisions/0013-combo-and-layout-share-a-page.md),
[0014](../specs/decisions/0014-user-can-change-quickslot-keybinds.md),
[0015](../specs/decisions/0015-moving-icons-needs-a-saved-layout.md),
[0017](../specs/decisions/0017-screenshots-per-resolution.md),
[0018](../specs/decisions/0018-grid-and-spacing.md),
[0027](../specs/decisions/0027-combos-and-layouts-without-skill-data.md),
[0029](../specs/decisions/0029-react-router-with-hash-addresses.md) and
[0030](../specs/decisions/0030-layout-page-shows-every-slot.md).

## Goal

Opening a card on Browse opens the combo and layout page. The user sees the
layout with every slot, plays the combo on it, and reads the Combo tab
(figures, chart, steps) and the Layout tab (which slots are used). On a
phone the page has only the tabs, and the layout opens on the full screen.

Nothing on the page changes data. Saving, unlocking, changing the combo or
the layout, keys and screenshots belong to later plans. Their buttons are
shown "not available", as Save is on Browse.

Order of the plans (plan 07 has the version before this one):

| Order | Work | Screens |
|---|---|---|
| 1 | Foundation (plan 05, merged) | 27, the header |
| 2 | Browse (plan 06, merged) | 1, 11, 12, 15 |
| 3 | DPS method in the app; DPS, duration and "Order by" on Browse (plan 07, merged) | 1, 15 |
| 4 | Combo and layout page, read-only (this plan) | 2, 3, 13, 16, 25, 36, then 23, 26 |
| 5 | Library and saving | 4, 14, 6, 34, 35 |
| 6 | Building and editing a layout | 10, 18, 19, 29, 30, 31, 33, 37, 9, 17, 24 |
| 7 | Combo builder | 5, 20, 21, 22 |
| 8 | Applying a layout, importing keybinds | 7, 8, 28, 32 |

When this plan and a spec disagree, the spec wins. Stop and report.

## Rules for this work

- One branch and one pull request into `main`. Suggested branch:
  `feat/combo-page`. Suggested title: `feat: add the combo and layout page`.
- Step 1 needs the owner. Do not start step 3 before the owner has answered
  it. Step 9 also waits for an approved design (step 1, question 10).
- Before editing any file, invoke the skills `component-docs` and
  `write-stories`, as the Storybook section of `AGENTS.md` says. Reuse
  `Button`, `Navbar`, `PageHeader`, `Emblem`, `Tabs`, `SkillIcon`,
  `SelectField`, `Toggle` and `LayoutMiniature` before making anything new.
- Build from the mocks' values, not their markup. A value in a mock and not
  in the design standard is replaced by the nearest value in the standard
  and listed in the report (the owner's rule from plan 05).
- Every figure comes from `scoreCombo` in `src/data/dpsMethod.ts`. The page
  adds no formula of its own for damage, time or DPS.
- Never loosen the accessibility check.

## Inputs

Checked on 2026-12-18, on `b4b4e53`.

| Fact | Value |
|---|---|
| Components | `Button`, `Card`, `CurrentMarker`, `Emblem`, `LayoutMiniature`, `ListSwitch`, `Navbar`, `PageHeader`, `SelectField`, `SkillIcon`, `Tabs`, `Toggle` |
| Data code | `src/data/`: `browse.ts`, `dpsMethod.ts`, `miniatureView.ts`, `icons.ts`, `researchData.ts`, `skillData.ts`, `classes.ts` |
| Routes | `#/` Browse, `#/library`, `#/builder`; a card opens nothing yet |
| C1 | the only combo with times and a layout. `scoreCombo` gives 1,006,928% in 9.62 s, 104,670 `%/s`, 21 steps (the figures of mock 2) |
| B1, B2 | combos with damage and no times (timings off for community combos): total damage and shares, no DPS, duration or start times |
| B3, B4 | loops: damage only (`dps-method.md`) |
| B1 to B4 | no layout: the case of mock 13 |
| Freestyle layout | `ninja-succession:freestyle`, linked to no combo: the case of mock 36, read-only |
| The one link | C1 to `ninja-succession:c1`, with `steps` (which slot each step uses, `cd15: [1]` …) and `inputs` (`BM` is pressed with `LMB` on this layout; `skills.json` says `Shift + C`) |
| Skill data | `skills.json` has `input` and `cooldown` for the skills in combos. Ten skills in the layouts have no entry: `BJ`, `TK`, `NS`, `GG`, `SC`, `TC`, `BO`, `MC`, `DD`, `CC` |
| Quickslot skills | `input` is `quick slot` (Blade Spin, Ghost Claw) |
| Keys | no file holds quickslot keys; `qs.slot` is the quickslot number, not a key (`research-data-files.md`) |
| Combo text | no field holds the paragraph mocks 2 and 13 show under the figures; `note` is research text |
| Screenshot | none without game UI; cards draw a flat background (`app-screens.md`) |

What the mocks show, as text:

| Mock | Shows |
|---|---|
| 2 | header: combo name, actions Share (later), Open in combo builder, Save; back link; "Ninja, Succession. Combo". The layout with every icon; while playing, the current icon has an amber ring and used icons a dark sweep with the seconds left. Bar under it: Pause, position slider ("2.40 / 9.62 s"), Speed, Rows and Columns steppers (0%), "Now Fox Claw, press Shift + RMB", "Next Black Moonlight", Unlock, Full screen, options menu. Combo tab: DPS (40 px), Duration, Total damage, Skills; Change combo; a paragraph; the chart "Damage of each skill over time" with a popover on the bar under the pointer and a line at the play position; the steps table (Step, Skill, Press, Starts, Takes, Damage, Combo DPS so far, with the change from the step before) |
| 3 | the same page on the Layout tab: layout name, "18 cooldown slots, 13 quick slots", Change layout; Cooldown slots C1 to C20 (skill, input, cooldown, or "Not used, Hidden in game"); Quick slots Q1 to Q20 with a key button each, and Import my keybinds |
| 13 | a combo with no layout: a placeholder of the layout's size, "This combo has no layout yet.", Choose a layout, New layout |
| 16 | mock 2 at 390 px: no layout, no bar; the table has Step, Takes, DPS so far |
| 25 | mock 3 at 390 px: View full screen under the layout's name |
| 36 | a layout with no combo, Combo tab: "This layout has no combo yet", "Assign one to play it on the layout. A layout also works without one.", Choose a combo. Drawn unlocked; this plan builds it locked |
| 23 | full screen: the layout, Pause, position, Speed, Now, Close |
| 26 | mock 23 on a phone held sideways (844 x 390) |

## Steps

### 1. Ask the owner (before any code)

Ask each question with its suggestion, and write each answer where the
last column says. Rows added to "Details that come from the approved mocks"
in `app-screens.md` name the owner and the date, as the Browse rows do.

| # | Question | Suggestion | Goes in |
|---|---|---|---|
| 1 | Addresses of the page | `#/combo/ninja-succession/C1` for a combo, `#/layout/ninja-succession:c1` for a layout; `?tab=layout` keeps the tab, so Back and a reload keep it (decision 0029) | `app-screens.md` |
| 2 | Which layout a combo's page shows, and which combo a layout's page plays | the first link in `links`, as the card does. Picking another is "Change layout" (plan 6) | `app-screens.md` |
| 3 | Title of a layout's page | the layout's name, with the details "Layout for 1 combo" (the card's class line); a combo's page has the combo's name | `app-screens.md` |
| 4 | The paragraph under the figures | an optional `about` field in `combos.json`, written by the owner; no paragraph when it is missing. This changes a data shape: `research-data-files.md` and `research_data.py` in the same change | `research-data-files.md` |
| 5 | Playing a combo with no times (B1 to B4) | the play controls are "not available" and the bar says why ("No timings for this combo yet"); Now and Next show the first two skills | `app-screens.md` |
| 6 | Quickslot keys, before keys can be set | the key column is left out and "Import my keybinds" is "not available"; keys come with plan 6 or 8 (decision 0014) | `app-screens.md` |
| 7 | Smallest and largest spacing, and the step (an open question of `app-screens.md`) | 0% to 100%, in steps of 10% | `app-screens.md`, removing the open question |
| 8 | Play speeds | 0.25x, 0.5x, 1x; starts on 1x | `app-screens.md` |
| 9 | The options menu while nothing can be edited | View grid works (it changes only what is shown); Snap to grid, Change the screenshot and Remove the screenshot are "not available" | `app-screens.md` |
| 10 | The zoom and move controls and "+N outside" (decision 0030 says they need a design) | the owner draws them in Claude Design, in the bar under the layout; saved as `docs/design/screens/38-layout-zoom.html` | `docs/design/`, `app-screens.md` |
| 11 | The background of the layout and full screen until a screenshot with no game UI exists | the same flat background as the cards (Raised), over the whole view | the Browse row in `app-screens.md`, widened to every layout view |
| 12 | Full screen | a view over the whole window inside the app, closed with Close or Escape; not the browser's full screen mode | `app-screens.md` |

The mocks also show these details. Write them down as part of the target
(no question needed, unless the owner objects):

- The number on a used icon is its cooldown's seconds left, rounded up.
  Worked example from mock 2, at 2.40 s: Beheading the Dead started at
  0.00 s with a 10 s cooldown, so 7.60 s are left and the icon shows 8;
  Shuriken Malice started at 0.24 s with 4 s, 1.84 s left, shows 2.
- The change after each step's "Combo DPS so far" is
  `so_far(n) / so_far(n − 1) − 1`, one decimal, with its sign; step 1 has
  none. Mock 2: 117,143 / 156,735 − 1 = −25.3%.
- The Press column takes the link's `inputs` first, then the layout's
  `inputs`, then `input` from `skills.json` (`research-data-files.md`);
  `quick slot` is shown as "Quick slot".
- The slot a step uses comes from the link's `steps`. With no `steps`, it
  is the first slot that holds the skill or the skill it is a part of
  (`of`: `BH1` is in the slot of `BH`).
- A skill with no entry in `skills.json` shows its name only, with no input
  or cooldown (decision 0027).

### 2. Data for the page

In `src/data/`, worked out once, read by one wrapper (ui-workflow: pages
take their data from outside).

- **The view of decision 0030.** `miniatureView.ts` already does steps 1
  and 3 of the card's rule. Add an option that leaves no icon out, rather
  than a second copy of the rule. Its test gets the C1 and freestyle rows
  of `app-screens.md` with nothing left out; take the expected boxes by
  hand from the rule.
- **What the page shows** for a combo or a layout: name, class line, the
  shown layout and combo (answer 2), each step's skill, icon, press, slot,
  and the figures from `scoreCombo`, with the change in DPS described
  under step 1. `researchData.ts` has no type yet for a link's `steps` and
  `inputs` or a layout's `inputs`: add them, named as in the spec.
- **Playing.** Given the steps and a time: the current step, the next one,
  and each slot's cooldown seconds left. A step with no slot in the layout
  is still played; it lights no icon.
- **The slot lists** of the Layout tab: C1 to C20 and Q1 to Q20, each with
  its skill, input and cooldown, or "Not used".

Unit tests only where the test rules allow. Candidates, each with the
mistake it catches: the cooldown number (rounding down, or counting from
the step's end), the change in DPS (comparing with the wrong step), the
slot of a part skill (`BH1` lighting nothing). Expected values from the
worked examples above, never from the code's output.

### 3. Parts the design standard does not have yet

A part not in "Parts" of `design-standard.md` is added there first
(rule 6), from mock 27, or from mocks 2 and 3 where 27 does not draw it.
Expected: stepper, slider, figures row (main number and other numbers),
chart bar, table of steps, list of slots, placeholder of the layout. The
menu and popover are listed already, with no component.

### 4. Components

Each with its stories and its short description, in
`src/components/<Name>/`. Names are suggestions; reuse wins.

| Component | Shows | States in stories | Play function |
|---|---|---|---|
| `Menu` | the design standard's menu under its button | closed, open, an option not available | yes: opens, Escape closes, the toggle in it turns on |
| `Stepper` | label, minus, value in %, plus | 0%, a middle value, the largest | yes: plus and minus change the value and stop at the limits |
| `Popover` | the light box with an icon and lines of text | a skill's damage and time | no |
| `LayoutView` | every slot at its `dx`, `dy` with the spacing of `app-screens.md`, in the view of decision 0030; slot names on quickslots; the grid when on; the current slot's amber ring; the cooldown sweep and seconds | C1, freestyle, playing at 2.40 s, grid on with 20% spacing, a slot with no icon | no |
| `PlayBar` | play or pause, position slider, speed, Rows and Columns, Now and Next, Unlock (not available), Full screen, options | stopped, playing, no times (answer 5), no combo | yes: play starts the clock, the slider moves Now and Next |
| `ComboFigures` | DPS, duration, total damage, skills; the missing ones left out (dps-method, "What is shown when data is missing") | C1, B1 (no times), B3 (loop) | no |
| `DamageChart` | one bar per step, width its time, height its damage; the play line; a popover on the bar under the pointer or with focus | C1, at 2.40 s | yes: focusing a bar shows its popover |
| `StepTable` | the columns of mock 2, or of mock 16 on a phone; the current step marked while playing | C1, B1 (damage and shares only), phone | no |
| `SlotList` | one list of slots, with "Not used, Hidden in game" | cooldown slots of C1, quickslots of C1, a skill with no data | no |

- The play clock is the only moving part. Stories show a fixed time, never
  a running clock (ui-workflow: same result every time). The play function
  checks what changes after pressing play with a fake clock.
- The chart and table read the figures given to them. They work out none.

### 5. The page

`src/pages/Combo/`: the page, its styles and stories.

- Header: `PageHeader` with the title (answer 3), Share (later), Open in
  combo builder and Save, all "not available"; the back link to Browse,
  keeping Browse's filters; the class line. `Emblem` shows the combo's first
  three different skills, or the layout symbol for a layout with no combo.
- Computer: the layout (or the placeholder of mock 13, the same size), its
  `PlayBar`, then the tabs. Phone: only the tabs (decision 0013, point 9).
- Combo tab: `ComboFigures`, Change combo (not available), the paragraph
  (answer 4), `DamageChart`, `StepTable`. With no combo: the message of
  mock 36 and Choose a combo (not available).
- Layout tab: layout name, counts, Change layout (not available), View full
  screen on a phone, then the two `SlotList`s. With no layout: the
  placeholder's message, Choose a layout and New layout (not available).
- Stories, each with the real data: C1 on each tab, playing at 2.40 s, B1,
  B3, the freestyle layout, phone for each tab. One play function for what
  the parts do together: moving the position to a step lights its slot and
  marks its row.

### 6. Full screen

Mocks 23 and 26: the `LayoutView`, Pause, position, Speed, Now and Close,
over the whole window (answer 12). Opened from Full screen, and from View
full screen on a phone. Close and Escape return to the page with the same
time and speed. Stories at 1440 and at 844 x 390.

### 7. The router and Browse

- Routes of answer 1; an address with an unknown combo or layout goes to
  Browse.
- A card on Browse opens its page, with a real link (the mock's "Open …"),
  so it works with the keyboard and in a new tab. Update `Card` and its
  stories.
- One wrapper reads the address and the data and gives them to the page,
  as `BrowseRoute` does.

### 8. Specs to update in the same change

| File | Change |
|---|---|
| `app-screens.md` | the answers of step 1 and the details under it; remove the open question on the steppers |
| `research-data-files.md` | `about` (answer 4), if the owner wants it |
| `design-standard.md` | the parts of step 3 |
| `specs/README.md` | nothing, unless a decision record is added |

### 9. Zoom and move (after the design of question 10 is approved)

Decision 0030, points 2 to 4: zoom in and out, move the view, go back to
the view of point 1, and "+N outside" when slots leave the view. Zooming
never changes a slot's position. Build it in `LayoutView` and the bar, from
the approved page. A play function checks that zooming in shows "+N
outside" and that going back shows none.

If the design is not approved when steps 2 to 8 are done, stop and ask the
owner whether the pull request goes without it.

### 10. Check and report

- `npm run lint`, `npm run build`, `npm test`, `npm run build-storybook`
  and `python scripts/research/research_data.py` all pass.
- Every new story at 1440 and 390 px (full screen also at 844 x 390): no
  sideways scroll; it looks like the same part in mocks 2, 3, 13, 16, 23,
  25, 26 or 27.
- The checks of the design standard pass: no colour, size or spacing typed
  by hand, at most one main button per page, everything pressable at least
  44 px high (icons in the layout picture may be smaller).
- `npm run build`, `npm run preview`, open the address ending in
  `/bdo-combo/`: open C1 from Browse; it shows 104,670, 9.62 s and
  1,006,928%; play it to the end; every slot of C1 is in the view; B1, B3
  and the freestyle layout open with their missing parts left out; Back
  returns to Browse with its filters; no failed request.
- Report: the stories to look at, each test added with the mistake it
  catches (seen failing), each value replaced from a mock, the owner's
  answers, and which mocks leave `docs/design/` (only a mock whose every
  part now works; the others stay, with what is missing). Tell the owner
  about the `ui-review` skill.

## Out of scope

- Saving, the Library, Share.
- Unlocking, moving or adding slots, choosing a slot's skill (plan 6).
- Change combo, Change layout, Choose a layout or combo, New layout.
- Setting or importing quickslot keys; applying a layout.
- Taking, picking or changing screenshots.
- Opening the combo builder.
- Attack speed, Black Spirit's Rage, scoring loops.

## Done when

- [ ] The owner has answered step 1, and the answers are in the specs.
- [ ] A card on Browse opens the page; Back returns with the filters.
- [ ] C1 shows the figures, chart and steps of mock 2, plays on its
      layout, and every slot is in the view.
- [ ] B1 to B4 and the freestyle layout show what they have and leave out
      the rest (decision 0027, `dps-method.md`).
- [ ] The Layout tab lists C1 to C20 and Q1 to Q20.
- [ ] On a phone the page has only the tabs, and full screen works sideways.
- [ ] Zoom and move work from the approved design, or the owner agreed to
      leave them out of this pull request.
- [ ] Every interactive component has a story that uses it and checks the
      result; the others have none.
- [ ] Every command of step 10 passes.
