# Plan 06: Browse page

Written: 2026-12-18. This plan is disposable. Durable results go to
`specs/`. Read `AGENTS.md` first, then
[ui-workflow.md](../specs/ui-workflow.md),
[design-standard.md](../specs/design-standard.md),
[app-screens.md](../specs/app-screens.md),
[research-data-files.md](../specs/research-data-files.md) and decisions
[0011](../specs/decisions/0011-browse-page-and-cards.md),
[0012](../specs/decisions/0012-library-save-and-apply.md) and
[0027](../specs/decisions/0027-combos-and-layouts-without-skill-data.md).

## Goal

Build the landing page from mocks 1, 11, 12 and 15: the switch between
combos and layouts, the class filter, the loops-only filter, the cards with
their layout miniature, and the empty state. The cards list the real combos
and layouts from `combos.json` and `layouts.json`. The app gets its router,
so the navbar's pages can be opened.

The app has no skill timings or DPS in its own code yet. Decision 0027
already makes "no DPS" and "no timings" normal states of a combo (a combo of
a class the app has no data for shows neither), so the card is built for
them, not as a gap: no DPS shown, and the number of skills instead of the
duration. The next plan writes the DPS method in TypeScript; from then on a
Succession Ninja card shows its DPS and duration through the same card.

Updated order of the plans (plan 05 has the first version):

| Order | Work | Screens |
|---|---|---|
| 1 | Foundation (plan 05, merged) | 27, the header |
| 2 | Browse (this plan) | 1, 11, 12, 15 |
| 3 | DPS method in TypeScript; DPS, duration and "Order by" on Browse | 1, 15 |
| 4 | Combo and layout page, read-only | 2, 3, 13, 16, 25, 36, then 23, 26 |
| 5 | Library and saving | 4, 14, 6, 34, 35 |
| 6 | Building and editing a layout | 10, 18, 19, 29, 30, 31, 33, 37, 9, 17, 24 |
| 7 | Combo builder | 5, 20, 21, 22 |
| 8 | Applying a layout, importing keybinds | 7, 8, 28, 32 |

When this plan and a spec disagree, the spec wins. Stop and report.

## Rules for this work

- One branch and one pull request into `main`. Suggested branch:
  `feat/browse`. Suggested title: `feat: add the browse page`.
- Step 1 needs the owner. Do not start step 2 before the owner has accepted
  the decision record and the data spec.
- Before editing any file, invoke the skills `component-docs` and
  `write-stories`, as the Storybook section of `AGENTS.md` says. Reuse
  `Button`, `Navbar`, `Emblem`, `PageHeader` and `Tabs` before making
  anything new.
- Build from the mocks' values, not their markup. A value in a mock and not
  in the design standard is replaced by the nearest value in the standard
  and listed in the report (the owner's rule from plan 05).
- Never loosen the accessibility check.

## Inputs

Checked on 2026-12-18, on `ff4b168`.

| Fact | Value |
|---|---|
| Components | `Button` (main, other, pressed, not available, minor), `Navbar`, `Emblem`, `PageHeader`, `Tabs`, `CurrentMarker`; values in `src/styles/tokens.scss`; `phone` mixin in `src/styles/_mixins.scss` |
| App now | Navbar with Browse current and the header of mock 1; the other navbar links do nothing |
| `combos.json` | 5 entries Browse lists: C1, B1, B2 (`combo`), B3, B4 (`loop`); every other entry is a `string`. All Succession Ninja |
| `layouts.json` | 2 layouts: `ninja-succession:c1` (18 cooldown slots, 13 quickslots), `ninja-succession:freestyle` (20, 13); 1 link: C1 to `ninja-succession:c1` |
| Icons | 29 `.webp` files in `docs/research/ui-layout/icons/`, named by skill code |
| Screenshot | the only one in the repo when this was planned showed game UI, so the app must not use it; it was removed on 2026-12-22 ([decision 0025](../specs/decisions/0025-screenshots-without-game-ui.md)) |
| Specs | `research-data-files.md` is `draft`; application code needs an accepted spec |

What the mocks show, as text:

| Mock | Shows |
|---|---|
| 1 | header "Combos and layouts" with help text; filter row: Combos / Layouts switch, Class field, Order by field, Loops only; cards: miniature, name, "Ninja, Succession. Combo with 1 layout" (or "Combo", "Loop with 1 layout"), DPS (%/s), Duration, Save. A combo with no layout shows "No layout assigned" in the miniature |
| 11 | the same with Layouts chosen: no Order by, no Loops only; card line "Layout for 1 combo", numbers "Cooldown slots" and "Quick slots" |
| 12 | Class Warrior: "No combos for Warrior yet", a line saying Ninja is the only class with content so far, and "Clear filters" |
| 15 | mock 1 at 390 px |

## Steps

### 1. Record the owner's answers (before any code)

The owner was asked on 2026-12-18. Write each answer where the last column
says. The record is written as `proposed`; only the owner moves it, and the
data spec, to `accepted`.

| Question | Answer | Goes in |
|---|---|---|
| Which router, and how do addresses work on GitHub Pages? | React Router (package `react-router`, agreed by the owner), with hash addresses: `/bdo-combo/#/library`. No 404 trick, and it works from a file | new decision record `0029` |
| Is DPS or duration required on a card? | No. Decision 0027 already covers it: no DPS shown, the number of skills instead of the length | nothing new; cite 0027 |
| What does the miniature show until a screenshot with no UI is in `main`? | The icons on a flat background from the design standard. The screenshot is swapped in later | new row in "Details that come from the approved mocks" in `app-screens.md` |
| What do Save and the Library count show before saving exists? | Save is shown as "not available". The navbar shows "Library" with no count | the same table |

Also ask the owner to accept
[research-data-files.md](../specs/research-data-files.md), after adding to
its `links` section the rule the card needs (decision 0011,
Consequences): **a combo's card shows the layout of its first link in
`links`**. The layout manager already uses the first link, so this only
writes it down. If the owner wants a field instead, stop: that changes the
data shape and the Python checker.

### 2. A list of classes, with a source

Mock 12 filters by Warrior, which has no content, so the Class field lists
every class of the game, not only the classes in the data.

- Fetch the class list from the official Black Desert site (NA/EU). Write
  it to `docs/research/classes.md`, with the date, region and the link, as
  the research rules ask. Class names only; no specs.
- The app's list names that file in a comment. Do not write the list from
  memory.

### 3. Data for the app

New folder `src/data/` (inside `src/`, so the Folders table of `AGENTS.md`
does not change; add it to "Folders in `src/`" in `ui-workflow.md`).

- Read `combos.json` and `layouts.json` where they are, with Vite's JSON
  import. Do not copy or move them: the Python scripts read them there.
- Types for the fields the app reads, named as in `research-data-files.md`.
  Nothing the spec marks optional is required by the types.
- What Browse lists:

  | Item | Listed when |
  |---|---|
  | combo | `kind` is `combo` or `loop`, and `adopted` is not `false` |
  | layout | every layout in `layouts.json` |

- What a card needs, worked out once here and not in a component: class
  and spec, kind, number of skills (steps of `seq`, waits not counted), the
  layout on the card (first link), how many layouts a combo has and how many
  combos a layout has, the number of cooldown slots and quickslots.
- The class and spec of a combo come from its folder in the link
  (`ninja-succession`) or, with no link, from where `combos.json` is. Name
  this in the code; do not guess a class from a skill code.
- Icons: `import.meta.glob` over `docs/research/ui-layout/icons/*.webp`, so
  Vite bundles them and nothing is copied. A skill code with no icon gets
  none, and the component shows the code instead (decision 0027).

### 4. Components

Each with its stories and its short description, in
`src/components/<Name>/`. Look at mock 27 for the parts it draws. A part not
in "Parts" of the design standard is added there first (rule 6), from mock
27's values.

| Component | Shows | States in stories | Play function |
|---|---|---|---|
| `SkillIcon` | a skill's icon, or its code in a box of the same size | icon, no icon | no |
| `LayoutMiniature` | a layout's slots at their `dx`, `dy` on a flat 16:9 background; "No layout assigned" when there is none | the C1 layout, the freestyle layout, no layout, a slot with no icon | no |
| `ListSwitch` | two pressed-kind buttons side by side, one chosen (design standard: "the chosen side of a switch between two lists") | Combos chosen, Layouts chosen | yes: choosing the other side reports it and shows it pressed |
| `SelectField` | a labelled field with a list of options (Class) | all classes, one class, longest class name | yes: choosing an option reports it |
| `Toggle` | the design standard's toggle switch, with its label (Loops only) | off, on | yes: pressing it turns it on and reports it; it is a switch to assistive tech |
| `Card` | miniature, name, the class line, numbers, Save | combo with layout, combo with no layout, loop, layout, combo with DPS and duration, combo with neither (skill count), longest name | no; Save is not available, so nothing on it can be pressed yet |

- `Card` takes its numbers from outside as a list of `{value, label}`, so
  the combo card, the layout card and the next plan's DPS use the same
  part. The DPS story uses the numbers of mock 1 for C1 ("104,670", "9.62 s")
  as made-up story data, and says so in the story.
- The miniature's crop and scale: take them from mock 1's card and the
  `dx`, `dy` rule of `research-data-files.md` (from the screen centre, px at
  UI scale 1.00, quickslot box 15 px above its icon). If the mock's card does
  not match that rule, report it; do not invent a crop.
- The card is not a link yet: the combo page does not exist. The combo page
  plan makes it open the page, as the mock's "Open …" button does.
- Save is `Button` kind "not available", labelled "Save".

### 5. The page

`src/pages/Browse/`: `BrowsePage.tsx`, its styles and stories.

- `BrowsePage` takes its items, the classes and the filter values from
  outside, and reports changes. It reads no file
  (ui-workflow: "Pages take their data from outside").
- Filter row, from mocks 1 and 11: `ListSwitch`, `SelectField` (Class),
  `Toggle` (Loops only, combos only). No "Order by" field in this plan: there
  is nothing to order by until the DPS plan. Write that in the report.
- Text of the class line, as in the mocks: "Combo", "Combo with 1 layout",
  "Combo with N layouts", "Loop …", "Layout for 1 combo", "Layout for N
  combos". A layout with no combo: "Layout", the same pattern as a combo
  with no layout. Say so in the report.
- Empty state from mock 12. Its second line is built from the data
  ("Ninja is the only class with combos and layouts so far."), not typed.
  "Clear filters" sets the class to all and turns Loops only off.
- Cards in a grid, one column on a phone (mock 15).
- Stories: combos, layouts, empty, phone, each with the real data from
  step 3 (fixed files, so the result is the same every time). One play
  function for what the parts do together: choosing Warrior shows the empty
  state, and "Clear filters" brings the cards back.

### 6. The router and the app

- Add `react-router` (agreed by the owner). Hash addresses, as decision
  0029 says.
- Routes: `#/` Browse; `#/library` and `#/builder` show the navbar and the
  page header of mocks 4 and 5, nothing else; any other address goes to
  Browse.
- The filter values live in the address (`#/?show=layouts&class=Ninja&loops=1`),
  so Back and a reload keep them. One wrapper reads the address and the
  data and gives them to `BrowsePage`.
- `Navbar` gets the hash addresses as its links and the current page from
  the route. It still knows nothing about the router.
- The navbar shows "Library" with no count.
- Update `src/App.tsx` and `src/App.stories.tsx`.

### 7. Specs to update in the same change

| File | Change |
|---|---|
| `specs/decisions/0029-…md` | new, `proposed` (step 1) |
| `specs/README.md` | the new record |
| `research-data-files.md` | the first-link rule (step 1) |
| `app-screens.md` | the two rows of step 1; open question: where a combo with no DPS goes when ordering by DPS or duration |
| `design-standard.md` | any part added in step 4 |
| `ui-workflow.md` | `src/data/` in "Folders in `src/`" |

### 8. Check and report

- `npm run lint`, `npm run build`, `npm test`, `npm run build-storybook`
  and `python scripts/research/research_data.py` all pass.
- Every new story at 1440 and 390 px: no sideways scroll; it looks like the
  same part in mocks 1, 11, 12, 15 or 27.
- The checks of the design standard pass: no colour, size or spacing typed
  by hand (search the new files for `#` and `px`), no main button on the
  page, everything pressable at least 44 px high, and choosing the longest
  and shortest class moves no button.
- `npm run build`, `npm run preview`, open the address ending in
  `/bdo-combo/`: Browse lists C1, B1, B2, B3, B4 and both layouts; the
  navbar opens Library and Combo builder; Back returns with the filters
  kept; no failed request and no request to another site.
- Report: the stories to look at, each test added with the mistake it
  catches (seen failing), each value replaced from a mock, the owner's
  answers from step 1, and the source of the class list. Tell the owner
  about the `ui-review` skill.

Mocks 1, 11, 12 and 15 stay in `docs/design/` after this plan: DPS,
duration and Order by are not built yet.

## Out of scope

- DPS, duration and "Order by": the next plan.
- Opening a card, the combo page, the Library page and saving.
- Copying, moving or re-taking the screenshots and icons.
- Classes other than Succession Ninja in the data.
- The project name.

## Known before the next plan (DPS method)

- It needs [dps-method.md](../specs/dps-method.md) and
  [ninja-succession-timings.md](../specs/ninja-succession-timings.md)
  accepted, and a decision record for writing the method in TypeScript
  (decided by the owner on 2026-12-18). Skill damage and frames are in the
  Python scripts and pages, not in the data files (decision 0008,
  Consequences): where the app's copy lives is that plan's first question.
- The Python results are the expected values for its tests.
- The open question of step 7: where a combo with no DPS goes in the order.

## Done when

- [ ] Decision 0029 and `research-data-files.md` are accepted by the owner.
- [ ] The class list has a source in `docs/research/classes.md`.
- [ ] Browse shows the real combos and layouts, the filters work and are
      kept in the address, and the empty state shows for a class with no
      content.
- [ ] A card shows no DPS and the number of skills when it has no numbers
      (decision 0027), and the same card shows DPS and duration in its story.
- [ ] Save is "not available"; Library has no count.
- [ ] `ListSwitch`, `SelectField`, `Toggle` and the page each have a story
      that uses them and checks the result; the other stories have none.
- [ ] Every command of step 8 passes.
