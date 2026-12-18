# Plan 05: Foundation of the interface

Written: 2026-12-18. This plan is disposable. Durable results go to
`specs/` and `AGENTS.md`. Read `AGENTS.md` first, then
[ui-workflow.md](../specs/ui-workflow.md),
[design-standard.md](../specs/design-standard.md) and
[docs/design/README.md](../docs/design/README.md).

## Goal

Put in place what every screen needs before the first page is built: the
shared values of the design standard, the fonts, Storybook set up for the
checks, the buttons and the page header. At the end the app shows the
header of the Browse page with nothing under it, and Storybook shows every
part in its states.

No page is built here. The pages follow in this order, one plan each:

| Order | Work | Screens | Why here |
|---|---|---|---|
| 1 | Foundation (this plan) | 27, and the header of every screen | every page uses it |
| 2 | Browse | 1, 11, 12, 15 | the landing page; read-only; brings the card, the layout miniature, the fields and the router |
| 3 | Combo and layout page, read-only | 2, 3, 13, 16, 25, 36, then 23, 26 | the main value of the app: the layout picture and playing a combo |
| 4 | Library and saving | 4, 14, 6, 34, 35 | needs a choice of where saved items are kept |
| 5 | Building and editing a layout | 10, 18, 19, 29, 30, 31, 33, 37, 9, 17, 24 | the heaviest dragging; reuses the layout picture of step 3 |
| 6 | Combo builder | 5, 20, 21, 22 | needs the DPS method in the app's own code |
| 7 | Applying a layout, importing keybinds | 7, 8, 28, 32 | waits for an open question: what reads and writes the game's files |

When this plan and a spec disagree, the spec wins. Stop and report.

## Rules for this work

- One branch and one pull request into `main`. Suggested branch:
  `feat/interface-foundation`. Suggested title:
  `feat: add the design values, buttons and page header`.
- Step 1 writes the owner's answers into a decision record. Do not start
  step 2 before the owner accepts it.
- Before editing any file, invoke the skills `component-docs` and
  `write-stories`, as the Storybook section of `AGENTS.md` says.
- Build from the mocks' values, not from their markup. The mocks have every
  style typed into each element; the app has each value once.
- A value that is in a mock and not in
  [design-standard.md](../specs/design-standard.md) (a gradient, a shadow,
  a gap) is reported. Add it to the standard in the same change only when it
  is made of the standard's colours and sizes, as the standard allows for
  gradients and shadows; otherwise ask.
- Never loosen the accessibility check. A contrast problem in the approved
  colours goes to the owner.

## Inputs

Checked on 2026-12-18, on `b30d1e5`.

| Fact | Value |
|---|---|
| App now | `src/App.tsx` is one heading; `src/index.css` only removes the body margin; one story |
| Storybook | 11, `react-vite`, with the a11y, docs and vitest addons; an accessibility problem fails the story's test |
| Mocks | 37 pages in `docs/design/screens/`, each one line of HTML with inline styles, no shared classes and no scripts |
| Fonts in the mocks | Barlow 400, 500, 600 and Barlow Condensed 600, loaded from Google Fonts |
| App name in the mocks | the text `[App name]`: the name is not decided |
| Skill icons | 29 `.webp` files in `docs/research/ui-layout/icons/`, named by skill code |
| Header to copy | mock 27 (every state of it), mock 1 (a page), mock 2 (a combo, with tabs), mock 15 (phone) |

## Steps

### 1. Record the owner's answers (before any code)

`AGENTS.md` does not let an agent decide these, so the owner was asked.
Write each answer where the last column says.

| Question | Answer | Goes in |
|---|---|---|
| Where do the fonts come from? | Decided by the owner, 2026-12-18: files served with the app, never requested from Google. Use the packages `@fontsource/barlow` and `@fontsource/barlow-condensed`, which the owner agreed to | a new decision record, and "Text" in design-standard.md |
| How are components styled? | Decided by the owner, 2026-12-18: SCSS, as CSS Modules (`<Name>.module.scss`), with the package `sass-embedded`, which the owner agreed to. The standard's values stay CSS custom properties, so they can be read in the browser; SCSS adds the mixins and the phone width, which a custom property cannot give to a media query | the same record |
| What does the navbar show as the name until there is one? | Decided by the owner, 2026-12-18: `[App name]`, kept in one constant | nothing |

The record is written by the agent as `proposed`; only the owner moves it
to `accepted`.

### 2. Shared values

- `src/styles/tokens.scss`: one custom property for every row of the
  Colours, Text and Sizes tables of the design standard, with names taken
  from the tables (`--color-page`, `--color-accent`, `--text-56`,
  `--space-16`, `--corner-panel`, `--width-page`). No value outside the
  standard.
- `src/styles/base.scss`: page background, text colour, Barlow 16 px,
  `color-scheme: dark`, the margin reset. Replaces `src/index.css`.
- `src/styles/_mixins.scss`: the phone width, once, as a mixin the
  components use for their phone styles. Take the width from the mocks and
  add it to "Sizes" in the design standard if it is not there.
- Load the fonts as step 1 decided, in the app and in
  `.storybook/preview.tsx`.
- One story, "Design standard", shows the colours, the text sizes and the
  spacing from these properties, as mock 27 does. It only shows something,
  so it gets no play function.

### 3. Storybook for the checks

In `.storybook/preview.tsx`:

- the two widths the checks use, 1440 and 390 px, as named viewports;
- the page colour as the background of every story;
- `layout: 'fullscreen'` for pages and the header, the default for parts.

### 4. Folders inside `src/`

| Folder | Holds |
|---|---|
| `src/styles/` | the shared values and the base styles |
| `src/components/<Name>/` | `<Name>.tsx`, `<Name>.module.scss`, `<Name>.stories.tsx` |
| `src/pages/` | pages, from the next plan on; empty folders are not committed |

These are inside `src/`, so the Folders table of `AGENTS.md` does not
change. Write the three rows into
[ui-workflow.md](../specs/ui-workflow.md), under "Rules for components and
stories", so the next agent finds them.

### 5. Button

From "Parts" in the design standard and "Buttons and fields" in mock 27.

| Kind | Look |
|---|---|
| main | amber fill |
| other | outline |
| pressed | light fill, with `aria-pressed` |
| not available | dashed outline, quiet text |
| minor | underlined text |

At least 44 px high. Stories: one per kind, and one with the longest label.
It is interactive, so one story presses it and checks the result. A button
that is not available cannot be pressed: check that too only if no type
already rules it out.

### 6. Page header

Each of these is its own component with its stories. Values from mock 27.

| Component | Shows | States in stories | Play function |
|---|---|---|---|
| `Navbar` | the name, the pages in the centre, the double line | current page, at 390 px (pages in a second row) | yes: the current page is announced as current, and choosing another page reports it |
| `Emblem` | three diamonds, 36, 50 and 36 px | a combo's first three skills, a page's own symbol, a layout with no combo | no |
| `PageHeader` | emblem, title, the title line with its end diamond, actions above the line, back link and details under it | title only, with actions, with back link and details, longest title (cut with dots), at 390 px (title wraps, 40 px) | no |
| `Tabs` | tabs with the amber glow and diamond under the current one | two tabs, at 390 px | yes: choosing a tab makes it the current one; arrow keys move between tabs |

- The amber diamond is one small shared piece, used by `Navbar` and `Tabs`
  and nowhere else.
- `Navbar` takes its pages and the current one from outside, and renders
  links. It knows nothing about a router; the Browse plan brings one.
- `PageHeader` takes its actions, back link and details as children or
  props; it does not know any page.
- `Emblem` takes its pictures from outside. Its stories use real icons from
  `docs/research/ui-layout/icons/` (the combo C1's first three different
  skills, from `combos.json`). Where the app keeps the icons is for the
  Browse plan.
- Each component gets the short description the workflow asks for: what it
  is for, and what to use instead.

### 7. The app

`src/App.tsx` shows `Navbar` with Browse as the current page and the
`PageHeader` of mock 1 ("Combos and layouts", with its line of help text).
Nothing else. Update `src/App.stories.tsx` to match.

### 8. Check and report

- `npm run lint`, `npm run build`, `npm test`, `npm run build-storybook`
  all pass.
- Open each story at 1440 and at 390 px: no sideways scroll, and it looks
  like the same part in mock 27, 1, 2 or 15.
- The checks of the design standard pass: every colour, text size, corner
  and spacing comes from `tokens.scss` (search the components for `#` and
  `px` values typed in by hand), one main button at most, everything
  pressable at least 44 px high.
- `npm run dev`, open the address ending in `/bdo-combo/`: the header
  shows, with no failed request and no request to another site.
- Report: the stories to look at, each test added with the mistake it
  catches, each value found in a mock and missing from the standard, and
  the owner's answers from step 1. Tell the owner about the `ui-review`
  skill.

Mock 27 stays in `docs/design/` after this plan: its fields, toggle, tick
box, choice row, message and menu are not built yet.

## Out of scope

- Any page, the router, and reading `combos.json` or `layouts.json`.
- The toggle, menu, tick box, choice row, message, popover, fields and slot
  box. Each is built with the first page that uses it, so none is built
  before its use is known.
- Moving the skill icons or the screenshots.
- The project name.

## Known before the next plan (Browse)

Not blockers here. Raise them with the owner when this plan is done.

- A card shows DPS and duration. `combos.json` holds inputs only, and the
  numbers come from the Python scripts in `scripts/research/`. The owner
  decided on 2026-12-18 that the method is written again in TypeScript,
  because the app will calculate DPS and more. This is its own plan, before
  or beside Browse, and it needs a decision record. It also needs
  [dps-method.md](../specs/dps-method.md),
  [ninja-succession-timings.md](../specs/ninja-succession-timings.md) and
  [research-data-files.md](../specs/research-data-files.md) accepted first:
  they are `draft`, and application code needs an accepted spec. The
  Python results are the expected values for its tests.
- The owner agreed to a router package on 2026-12-18. Which one is still to
  choose, and GitHub Pages answers 404 for an address that exists only
  inside the app.
- The layout miniature needs a screenshot with no game UI
  ([decision 0025](../specs/decisions/0025-screenshots-without-game-ui.md)).
  The owner took new ones, and another branch is adding them (2026-12-18).

## Done when

- [ ] The styling and font choices are in a decision record the owner
      accepted.
- [ ] No component has a colour, size or spacing typed in by hand.
- [ ] Storybook shows the design values, `Button`, `Navbar`, `Emblem`,
      `PageHeader` and `Tabs`, each in the states listed, at both widths.
- [ ] `Button`, `Navbar` and `Tabs` each have a story that uses them and
      checks the result; the other stories have no play function.
- [ ] The app shows the header of the Browse page.
- [ ] Every command of step 8 passes.
