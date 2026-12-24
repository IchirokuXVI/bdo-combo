# Plan 19: the navbar with sections and menus

Written: 2026-12-24. This plan is disposable. Durable results go to `specs/`.
Read `AGENTS.md` first, then
[ui-workflow.md](../specs/ui-workflow.md),
[app-screens.md](../specs/app-screens.md) ("Navbar"),
[design-standard.md](../specs/design-standard.md) ("Page header") and decision
[0029](../specs/decisions/0029-react-router-with-hash-addresses.md).

## Goal

The navbar is the one of mocks 125 to 132: three sections at the left
(Library, Combo builder, Skills), small text menus, and a diamond with a glow
on the current section. The page of saved items is titled "Saved".

## Inputs

| What | Where |
|---|---|
| Every state | `docs/design/screens/125-navbar-states.html`; its `.nb` styles hold the exact values |
| On the pages | screens 126, 127, 128, 130, 131; phone 132. Only the bar and the title "Saved" are the target |
| Today's bar | `src/components/Navbar/`, filled by `src/App.tsx` |
| The diamond | `src/components/CurrentMarker/`, shared with `Tabs` |
| A box that opens under a button | `src/components/Menu/Menu.tsx`: the model for Escape and a press outside. It holds buttons and toggles, not links, so the navbar does not use it |
| What counts as touch | `onTouch` in `SelectField.tsx`, `phone` in `src/styles/_mixins.scss` |

### Defaults taken

The mocks do not say these. The owner can change them in the review of this
plan.

| No. | Topic | Default | Other option |
|---|---|---|---|
| 1 | "Back to Library" on the page of a saved item | "Back to Saved", because it opens the page with that title | keep it |
| 2 | Other texts with "Library": "Save to Library", "In your Library", "Already in your Library" | not changed: Saved is in the Library | "Save" and "Saved" |
| 3 | Combo builder while Parameters is not built | a single link with no arrow, as Skills: a menu with one page says nothing new | a menu with only Combo |

## Rules for this work

- One branch from `main`, `feat/navbar-sections`, one pull request:
  `feat: group the navbar into sections with menus`.
- Before editing any file of `src/components/` or `src/pages/`, invoke the
  skills `component-docs` and `write-stories`.
- No new package. Colours and sizes come from `src/styles/tokens.scss`.
- Do not build the Parameters page. Its mocks (98 to 103) are other work.
  Whichever of the two lands second adds the link (step 3).
- No change to addresses, saved data or the names of files and components:
  `LibraryPage` and `#/library` stay.

## Steps

### 1. `CurrentMarker` and the tokens

- `CurrentMarker` gets a small size: 8 px, a ring of 2 px, centred on the
  line. `Tabs` keeps the 12 px one and must look the same as before.
- `--height-navbar` becomes 56 px. Add tokens for the glow (112 x 44 px) and
  the narrowest menu (176 px).
- The glow of the navbar has a fixed size, so it does not use the
  `current-glow` mixin, which stretches with its box. `Tabs` still does.

### 2. `Navbar`

New props, in place of `pages`:

```ts
type NavbarLink = { id: string; label: string; href: string }
type NavbarSection = NavbarLink & {
  /** The section's pages. With fewer than two, the name is a single link. */
  pages?: readonly NavbarLink[]
}
type NavbarProps = {
  sections: readonly NavbarSection[]
  /** The id of the page being shown: one of a section's pages, or a section with none. */
  current: string
  onNavigate?: (id: string) => void
}
```

A section's own `id` and `href` are those of its first page.

| Part | How |
|---|---|
| A name | always a link to the section's first page, also on a phone, so the page has one structure at every width. With a menu it also has `aria-expanded` and `aria-controls` |
| Open state | in React, not in CSS `:hover`: one open section or none. The bar stays on screen when the page changes, so a menu opened by CSS would stay open after a page is chosen |
| Pointer | opens on `pointerenter` and closes on `pointerleave` of the section, for a mouse only (`pointerType`). The menu is inside the section, and the pointer crosses the 1 px line between them without closing it |
| Tap | when the press came from touch, or the window has the phone width: the click opens or closes the menu and does not follow the link |
| Focus | opens when the name gets `:focus-visible`, closes when the focus leaves the section. Tab goes on into the menu's links. A press must not open it by focus and then close it by click |
| Escape | closes and puts the focus on the name, without opening it again |
| Choosing a page | closes, also while the pointer is still there; it opens again after the pointer left and came back |
| Current | the menu's link, or the single link, has `aria-current="page"`. The name of a section with a menu has `aria-current="true"`. The diamond and the glow hang on the word, not on the link |
| Modifier keys | a click with one still opens the link as the browser does, as today |
| Layers | the menu covers the page's own open lists (`--layer-list`) and stays under the full screen view, today at `--layer-list` plus 1: add a token between them and move the full screen up one. The diamond is above the menu |

Remove what the new bar no longer has: the gradient, the shadow, the double
line, the diamond before the app's name, the diamonds between pages, the grey
diamond under the pointer.

### 3. `App.tsx`

- Sections: Library (Browse `/`, Saved `/library`), Combo builder
  (`/builder`), Skills (`/skills`). When Parameters exists, Combo builder gets
  `pages`: Combo and Parameters.
- The number of saved items goes on Saved: "Saved (4)", "Saved" with none.
- `current` as now: `/saved/*` is Saved, `/skills/*` is Skills, `/combo/*` and
  `/layout/*` are Browse.
- Navigation still goes through the router, so leaving a layout with unsaved
  changes still asks.

### 4. The page of saved items

- The title of `LibraryPage` is "Saved".
- "Back to Library" becomes "Back to Saved" in `ComboRoute.tsx` and in the
  stories of `ComboPage`.

### 5. Stories

| Story of `Navbar` | Shows or checks |
|---|---|
| On Browse; on Saved; on Skills | the diamond and the glow. No play function |
| Menu with the mouse | points at Library, the menu shows, chooses Saved: `onNavigate` gets it and the menu is closed |
| Menu with the keyboard | Tab opens it, Tab reaches Browse, Escape closes it and the focus is on the name |
| Phone | a tap on Library opens the menu and `onNavigate` is not called; a second tap closes it |
| One page only | a section with one page is a single link with no menu |

| Test | Mistake it catches |
|---|---|
| Menu with the mouse | the menu stays open over the page that was chosen |
| Menu with the keyboard | the pages in a menu cannot be reached or left without a mouse |
| Phone | a tap leaves the page, so Saved can never be reached by touch |

Each must be seen failing once (`AGENTS.md`, "Tests"). Merge two of them when
they would catch the same mistake. Update the story of `CurrentMarker` and the
stories that name today's links.

### 6. Specs

- `app-screens.md`, "Navbar": take out "Not built yet", and write down what
  the build decided.
- `docs/design/README.md`: say that 125 to 132 are built.
- Fix the spec, with "Agent" and the date, where the build had to differ.

## Check

- `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` and
  `npm run build-storybook` pass.
- Compare the built bar with screen 125 at 1440, 768 and 390 px: no sideways
  scroll, and the middle of the diamond is the middle of the word.
- In the built app: open Saved from the menu with the mouse, with the keyboard
  and with touch emulation, also on a window wider than a phone; leave an
  unlocked layout with changes through a menu, and it asks first.
- Open a menu above Browse, the combo page and the builder: nothing of the
  page shows through it.
- Offer the owner `/ui-review`, then stop Storybook as `ui-workflow.md` says.

## Out of scope

- The Parameters page, and any change to the tabs inside the builder.
- Renaming "Library" elsewhere in the app (default 2).
- A page that explains the game's terms.

## Done when

- [ ] Every state of screen 125 exists in the app or in a story; "On
      Parameters" only in a story, until that page is built.
- [ ] Browse, Saved, the builder and Skills can be reached with a mouse, the
      keyboard and touch.
- [ ] `Tabs` look the same as before.
- [ ] The specs no longer say that the navbar is not built.
- [ ] Each test added is listed with the mistake it catches.
