# Plan 09: Library and saving

Written: 2026-12-19. This plan is disposable. Durable results go to
`specs/`. Read `AGENTS.md` first, then
[ui-workflow.md](../specs/ui-workflow.md),
[design-standard.md](../specs/design-standard.md),
[app-screens.md](../specs/app-screens.md),
[research-data-files.md](../specs/research-data-files.md) and decisions
[0009](../specs/decisions/0009-combos-and-layouts-many-to-many.md),
[0012](../specs/decisions/0012-library-save-and-apply.md),
[0015](../specs/decisions/0015-moving-icons-needs-a-saved-layout.md),
[0027](../specs/decisions/0027-combos-and-layouts-without-skill-data.md),
[0032](../specs/decisions/0032-saved-items-in-the-browser-and-a-folder.md),
[0033](../specs/decisions/0033-game-folder-from-the-browser.md) and
[0034](../specs/decisions/0034-saved-once-for-several-characters.md).

## Goal

The user saves combos and layouts from Browse and from the combo page, and
finds them in the Library, where they can be filtered, renamed, given to one
or more characters and removed. They are kept in the browser, and also in the game's
settings folder when the user allows it.

Order of the plans (plan 08 has the version before this one):

| Order | Work | Screens |
|---|---|---|
| 1 | Foundation (plan 05, merged) | 27, the header |
| 2 | Browse (plan 06, merged) | 1, 11, 12, 15 |
| 3 | DPS method in the app (plan 07, merged) | 1, 15 |
| 4 | Combo and layout page, read-only (plan 08) | 2, 3, 13, 16, 25, 36, 23, 26 |
| 5 | Library and saving (this plan) | 4, 14, 6, 34, 35 |
| 6 | Building and editing a layout | 10, 18, 19, 29, 30, 31, 33, 37, 9, 17, 24 |
| 7 | Combo builder | 5, 20, 21, 22 |
| 8 | Applying a layout, by the app or by hand; importing keybinds | 7, 8, 28, 32 |

When this plan and a spec disagree, the spec wins. Stop and report.

## Before starting

| Needed | For |
|---|---|
| Plan 08 is merged into `main`. This plan changes Browse and the combo page | both parts |
| The owner approved the designs of step 7 | part B |

If one is missing, stop and ask.

## Rules for this work

- Two branches and two pull requests into `main`, one after the other:

  | Part | Steps | Branch | Title |
  |---|---|---|---|
  | A | 1 to 6 | `feat/library` | `feat: add the library and saving` |
  | B | 7 to 11 | `feat/library-folder` | `feat: copy saved items to the game folder` |

- Before editing any file, invoke the skills `component-docs` and
  `write-stories`. Reuse `Card`, `ListSwitch`, `SelectField`, `Menu`,
  `LayoutMiniature`, `Button` and `PageHeader` before making anything new.
- Build from the mocks' values, not their markup. A value not in the design
  standard is replaced by the nearest one there and listed in the report.
- No test, story or check touches the real `Documents\Black Desert`. The
  owner tries that by hand (step 11).
- No new package. If TypeScript does not know the folder picker, declare the
  few types used instead of adding a types package.
- Never loosen the accessibility check.

## Inputs

Checked on 2026-12-19, on `f43e146` and on plan 08's uncommitted work in its
worktree. Check the plan 08 rows again once it is merged.

| Fact | Value |
|---|---|
| Library today | `#/library` shows only its header, from `src/App.tsx` |
| Save today | a button of kind `unavailable` on each card of `BrowsePage` and in the header of `ComboPage` |
| Navbar | shows "Library" with no count until saving exists (`app-screens.md`) |
| Browse's data | `browseItems(sources, layoutsFile)` in `src/data/browse.ts`, worked out once when the app starts |
| Combo page's data | `comboPageData`, `layoutPageData` and `findCombo` in `src/data/comboPage.ts`; they take the files to read as arguments |
| Card | `name`, `details`, `picture`, `numbers`, `actions`, `href`; no line for a character |
| Parts in the design standard with no component yet | Choice row, Message, Tick box. A dialog and a text field are in neither |
| Unit tests | run in Node, with no local storage; stories run in Chromium |
| Characters in the game's files | number and order, and a face picture `FaceTexture\<number>.bmp` (624 x 804, about 2 MB); no name, no class (`format.md`) |
| Folder code to learn from | `scripts/research/bdo-layout-manager.src.html`: picking, remembering and reconnecting the folder, the hint when `UserCache` is picked, backups, reading the characters. It is research code: rewrite, do not paste |

What the mocks show, as text:

| Mock | Shows |
|---|---|
| 4 | header "Library", main button "Create new", "The combos and layouts you saved. They are stored on this PC."; switch All, Combos, Layouts; fields Class and Character; cards with the name, class line, "For Sample Ninja A" or "No character", and Edit, Remove, Apply layout ("No layout to apply" for a combo with none). The navbar says "Library (4)" |
| 14 | the same with nothing saved: "Nothing saved yet", "Save a combo or a layout from Browse, or create a new one.", Go to Browse |
| 6 | dialog "Save combo" over Browse: the combo's name; "Name (optional)" with "Leave it empty to keep the name ..."; "Which character will use it?" as choice rows, No character first; "Only Ninja characters are listed, because this combo is for Ninja."; Cancel, Save to Library |
| 34 | "Create new" open: New layout, New combo |
| 35 | dialog "New layout": "Starts empty, with no combo assigned."; Class; "Name (optional)", "Leave it empty to call it "New layout"."; the character rows; Cancel, Create layout |

## Part A: saving in the browser

### 1. The owner's answers

The owner answered on 2026-12-19. The answers are in `app-screens.md`
("Details that come from the approved mocks") and decision 0034: what Edit,
Remove, New layout and New combo do, the address and the page of a saved
item, the order of the cards, and that an item is saved once for any number
of characters.

### 2. The records

In `src/data/`, with no React and no component:

- The types of decision 0032, point 3, and one check that turns unknown text
  into a record or says why it cannot (wrong shape, newer `version`). Every
  way in uses it: local storage, and in part B files and imports.
- The place for converters (decision 0032, point 10): the check reads
  `version`, runs the converters from there to the current one, then checks
  the shape. At version 1 the list is empty. Do not write a pretend
  converter or a test for one.
- Making records: from a ready-made combo (with its links) or layout, a new
  empty layout, a change, a removal (with its links).
- Comparing two sets of records (decision 0032, point 6): a plain function
  that gets both sides and returns what each must write and which versions
  lost. Part B uses it; write it here, with its tests, beside the rule for
  `updatedAt`.

Write `specs/saved-data.md` from decision 0032, with the full field list and
one example of each kind, and add it to the index. It also holds the rule
for old formats. Add a line to `AGENTS.md`, under "Research rules", that skill
codes and the ids of ready-made items are in users' files, with a link to
that rule.

Tests: candidates, each with the mistake it catches. A removed item coming
back when the other side has an older version; an empty side that removes
instead of being filled; a clock that went back making a new change lose; a
combo's links left behind when it is removed. Take the expected results from
the tables of decision 0032.

### 3. The store

- One local storage entry per record, named `bdo-combo:item:<id>`, so two
  tabs saving different items do not overwrite each other.
- React reads it through one hook. A change in another tab shows at once
  (the browser's `storage` event).
- A refused write (storage full or turned off) must never look saved: the
  dialog stays open with a Message saying the item was not saved, and why.
- An entry the check refuses is kept as it is and counted, and the Library
  shows a Message: "1 saved item could not be read."

### 4. Showing saved items

- `browse.ts` and `comboPage.ts` work out cards and pages from the shipped
  files. Give them saved items through the same functions, not a copy of
  them. A saved combo's DPS is computed as any other.
- A link can point at a shipped or a saved item. When a shipped item no
  longer exists, the link is ignored.
- The miniature and the layout view must work with no slots at all (a new
  layout): they show the empty background, with no error.
- A skill with no name or icon shows its ID (decision 0027).

### 5. Components and pages

Each with its stories and short description. A part not in "Parts" of
`design-standard.md` is added there first, from mocks 6 and 35.

| Component | Shows | States in stories | Play function |
|---|---|---|---|
| `Dialog` | title, content, Cancel and the action bottom right; over a dimmed page | short, taller than the screen, phone | yes: focus goes in, Escape and Cancel close, focus returns to the button that opened it |
| `TextField` | label, box, help line | empty, filled, longest text, with help | yes: typing reports the text |
| `TickRows` | a question and one outlined row with a tick box per option | one row, many rows, none ticked, two ticked | yes: ticking and unticking rows with the keys and the pointer |
| `Message` | what happened in bold, then how to fix it | information, problem, with a button | no |
| `SaveDialog` | mock 6; Edit; mock 35, with the class field | combo, layout, no character to pick, one character (ticked), three characters (two ticked), edit, new layout, not saved | yes: an empty name keeps the old one; changing the class in New layout lists that class's characters |
| `Card` (changed) | adds the line "For <characters>" or "No character"; with more than two, "For <first>, <second> and 3 more" | a saved combo, for two characters, for five, with no layout | no |

- Use the browser's own `<dialog>` for `Dialog`: it keeps the focus inside
  and closes with Escape.
- Characters (decision 0012, point 2): none, one or more of the item's class.
  Until part B no character exists, so the app's dialogs leave the question
  out. The stories show the other cases with made-up names.
- `src/pages/Library/`: `LibraryPage` (data from outside), its stories (mock
  4, mock 14, filters that match nothing, phone), and `LibraryRoute`, which
  reads the store and the address. Filters are kept in the address, as on
  Browse. No mock shows the Library on a phone: use the arrangement of Browse
  at 390 px (mock 15).
- Apply layout is "not available" until its plan; a combo with no layout
  says "No layout to apply".
- Browse and the combo page: Save works. Once an item is saved, its button
  says "Saved" and opens the saved item (decision 0034, point 2), at the same
  width. The navbar shows the number of saved
  combos and layouts, "Library (4)", and "Library" when there are none.

### 6. Check part A

- `npm run lint`, `npm run build`, `npm test`, `npm run build-storybook` and
  `python scripts/research/research_data.py` pass.
- With `npm run build` and `npm run preview`, at the address ending in
  `/bdo-combo/`: save C1 and the freestyle layout, rename one, remove one,
  reload. The Library and the number in the navbar are right. With two tabs
  open, an item saved in one shows in the other. A saved C1 shows the same
  figures as the shipped one.
- Every new story at 1440 and 390 px: no sideways scroll, and it looks like
  its mock.
- Update the specs: `app-screens.md` (the rows that said Save
  and the count do not exist yet), `design-standard.md` (new parts).
- Report as plan 08's step 10 asks, and tell the owner about the `ui-review`
  skill.

## Part B: the folder, characters and backups

### 7. Designs first

These have no mock, and they are new arrangements, so they are drawn in
Claude Design and approved before they are built (`ui-workflow.md`, "A new
page"). Save them in `docs/design/screens/` from number 38 and add them to
its README.

| Screen | Must show |
|---|---|
| The folder, in the Library | not connected: what connecting gives, what the app will write and where, Choose folder; connected, with the time of the last copy; access needed again, with one button; a browser that cannot do it; a write that failed |
| Wrong folder picked | which folder to pick, with the path to copy |
| Characters | the face pictures in the game's order, each with a name field and a class; some not named yet; the longest name; about 30 characters |
| Export, import and snapshots | Export everything; Import; the list of snapshots, with Restore and what it will replace |
| The two sides differed | how many items came from the folder and how many went to it, and that the replaced versions are kept |

Ask with them: where Characters sits (suggestion: a button in the Library's
header, not a page in the navbar), and whether the folder part shows on a
phone (suggestion: only export and import).

### 8. The folder

- Picking, as in the prototype: start in Documents, accept `Black Desert`,
  explain when another folder is picked (`UserCache`, for example). A folder
  with no `UserCache` in it is refused.
- The handle is remembered in IndexedDB. On opening the app: access still
  given → compare; asked again → show the button. The browser allows asking
  only after a press.
- All writing goes through one module that is given the `bdo-combo-data`
  folder and nothing above it, so it cannot reach a game file (decision 0033,
  point 2).
- Saving writes the browser first, then the folder. A folder write that fails
  never loses the save: it shows the state and tries again at the next change
  or reconnect.
- The first write of a day makes the `day` snapshot before anything changes.
  Keep the newest 10 of each kind. Remove only files whose names match the
  app's own pattern.
- Comparing runs under the browser's lock (`navigator.locks`), so two tabs do
  not do it at once. It writes the `replaced` snapshot first, then the
  records, and reads each written file back.

### 9. Characters

- Read the account folders in `UserCache`, each character's number, and the
  order from `CharacterOrderList`, as `format.md` describes. Only read.
- Draw the face pictures small and one after another, when they come into
  view: each file is about 2 MB. Do not save them.
- A name and a class make the character's record. From then on it is offered
  in Save, Edit and New layout, and in the Library's Character field, also
  when the folder is not connected.
- A character gone from the game's files keeps its record until the user
  removes it. Removing it takes it off its items (decision 0034, point 6).

### 10. Export, import and snapshots

- Export downloads one file, `bdo-combo-data <date>.json`. It works in every
  browser, with or without the folder.
- Import and Restore follow decision 0032, point 8, and say before doing it
  how many items they add and how many they replace.

### 11. Check part B

- The commands of step 6 pass.
- The folder code is tested in Chromium on the browser's private folder
  (`navigator.storage.getDirectory()`), which gives the same kind of folder
  without touching the disk's real ones. Candidates: the folder and the
  browser each holding an item the other lacks; a file with a newer
  `version` left untouched; only the app's own old snapshots removed.
- By hand, on a **copy** of `Documents\Black Desert`: connect, save, close
  the browser, open it, clear the site's data, connect again: everything is
  back. Save one item in Chrome and another in Edge: both end up in both.
  Compare the copy before and after: nothing outside `bdo-combo-data`
  changed.
- In Firefox: saving and export work, and the folder part says why it is not
  there.
- The owner then tries it on the real folder. Do not do this for them.
- Update the specs: `saved-data.md` and `app-screens.md` (the new screens).

## Known risks

| Risk | What the plan does |
|---|---|
| Local storage is small: about 5 MB for the whole site (`unverified`), shared with the owner's other sites on the same address | only text records in it; a refused write is shown (step 3) |
| Safari [deletes a site's stored data after seven days without a visit](https://developer.mozilla.org/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria) when tracking prevention is on; that this covers local storage is `unverified` | Safari has no folder either: the Library suggests Export there |
| `npm run dev`, `npm run preview` and the live site have separate browser storage, but would share the real folder | develop against a copy of the folder |
| The live site gets saving with the next release, and from then on every format must stay readable | the owner checks `specs/saved-data.md` before that release; until then the shape may change freely |
| Documents may be synced by OneDrive, which can make copies of a file with another name | a file whose name is not the id inside it is ignored and reported |

## Out of scope

- Writing any game file, and the route by hand (decision 0033, points 4 and
  5): the plan for applying a layout.
- Unlocking and editing a layout; Change combo and Change layout.
- The combo builder; sharing; Google Drive; duplicating a saved item.
- Guessing a character's class from the skills in its slots.
- Reading the research layout manager's `LayoutDesigns`.

## Done when

Part A:

- [ ] Save works on Browse and on the combo page, for combos and layouts.
- [ ] The Library lists, filters, opens, renames and removes saved items, and
      has the empty state of mock 14.
- [ ] A ready-made item already in the Library shows "Saved" and opens it.
- [ ] A saved item is the same after a reload and in a second tab.
- [ ] A save the browser refuses is shown as not saved.
- [ ] `specs/saved-data.md` holds the field list.

Part B:

- [ ] Saved items are in `bdo-combo-data`, and come back after the site's
      data is cleared.
- [ ] Items saved in two browsers are both kept.
- [ ] Characters can be named and picked when saving.
- [ ] Export, import and restoring a snapshot work.
- [ ] Nothing outside `bdo-combo-data` is written.

Both: every interactive component has a story that uses it and checks the
result; every command of step 6 passes.
