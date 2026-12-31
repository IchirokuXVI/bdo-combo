# Plan 34: Stats, Characters and the flat navbar

Written: 2026-12-31. This plan is disposable. Durable results go to `specs/`.
Status: [decision 0094](../specs/decisions/0094-one-set-of-stats-and-a-flat-navbar.md) and screens 191 to 202 are accepted
(owner, 2026-12-31). 0094 got points 11 and 12 after that, and 189, 191, 194 and 201 were drawn again for them and approved the same day. The steps below are proposed. Nothing is built.

Read `AGENTS.md` first, then decision 0094, [app-screens.md](../specs/app-screens.md) ("Navbar", "Parameters", "The game's
folder, characters and backups", "Characters"), [saved-data.md](../specs/saved-data.md) ("A record", "Old formats"),
[design-standard.md](../specs/design-standard.md) and [ui-workflow.md](../specs/ui-workflow.md).

## Goal

The user sets their stats once, from any page, and always knows whose stats a figure uses. A saved combo remembers the stats it
was made with, and its page can show them for a moment.

## The two pull requests

| | Title | After it |
|---|---|---|
| A | `feat!: open stats and characters from a navbar with no menus` | screens 191, 195 to 198, 200 to 202 |
| B | `feat: keep the stats a combo was made with` | screens 192 to 194, 199 |

B starts when A is merged. [Plan 33](33-share.md) (Share) comes after both: its screens have this navbar and this line under the figures, and
both plans change `ComboPage.tsx`.

## Choices of this plan

| No. | Choice | Why |
|---|---|---|
| 1 | "Stats" is the word the user reads. The code keeps `Parameters`, `useParameters` and the key `bdo-combo:parameters-2` | another key would lose what is typed, and a rename would touch some 60 files with nothing gained |
| 2 | `App` keeps which dialog is open, and gives it to the pages through a context. **Each route draws the Stats dialog itself**; `App` draws Characters | the page already has its class, combo and figures. Handing them up to `App` would be a second copy to keep right |
| 3 | A change of address closes the dialog | Back would otherwise leave it over another page |
| 4 | "None set yet" is: the user's stats for the combo's class are the same as the defaults | nothing new is stored, and it stays true when a user puts everything back |
| 5 | Two sets of stats are the same when they count the same: `2,220` and `2220`, ticks in another order, an empty add-on row | else a combo says "made with other stats" for nothing |
| 6 | Stats opened while the combo's own are shown go back to the user's first | the figures in the dialog are always the user's, and the page behind it must not say another number |
| 7 | A layout's page that plays a combo has the line under the figures and the figures in the dialog, but not the message on the combo's stats | 0094, point 4: only the combo's page has it |
| 8 | Other stats alone are not a change to save: the builder still says "Saved" | the note says what the combo was made with. The next save of its steps writes the stats of that day |

## Pull request A: navbar and dialogs

Before editing a component, invoke the skills `component-docs` and `write-stories`, as `AGENTS.md` says.

### A1. Navbar

| Part | Change | Where |
|---|---|---|
| Links | `browse`, `saved` ("Library (4)"), `combo` ("Combo builder"), `skills`. The Generator tab's address marks Combo builder | `App.tsx` |
| Buttons | Characters and Stats at the right end. They are buttons, not links, and never marked | `Navbar.tsx` |
| Phone | one row, as screen 198: Browse, Library with no number, "Builder", and the button "More" with Skills, Characters and Stats. On Skills the diamond is under it | `Navbar.tsx`, `Navbar.module.scss` |
| What goes | sections with pages, opening by pointing and by focus, the arrow, the second row on a phone. More opens with a press, closes with Escape, a press outside or a choice | `Navbar.tsx` |
| The page's name | title "Library", "Back to Library" | `LibraryPage.tsx`, `ComboRoute.tsx` |

The narrowest phone is 360 px, with 8 px left over. Check it with the real fonts.

### A2. Characters

- Move `ConnectedCharacters`, with the question "Remove" and the connecting of the folder, out of `LibraryPage.tsx` into
  `src/components/CharactersDialog/ConnectedCharacters.tsx`, like `ApplyDialog/ConnectedApply.tsx`. `App` draws it.
- For the folder use `useConnectFolder`; it moves from `src/pages/Combo/` to `src/components/ConnectFolderDialog/`. Still one dialog at a time.
- The Library loses the button, the two dialogs, `onSaveCharacter` and `onRemoveCharacter`. Its Character filter and Backups stay. So does
  the return to Backups after a folder is chosen from it.

### A3. The Stats dialog

- `ParametersTab` becomes `StatsForm`, and `StatsDialog` is a tall `WideDialog` around it, both in `src/components/StatsDialog/`.
  Above the form: DPS (%/s), Duration and Attack speed needed, only with a combo.
- With no combo the end of each row is empty already. The sentence "The figure at the end of a row is what it adds to the damage per second."
  must go then too.
- In the dialog's width "Untick all" touches the paragraph over it: 12 px between them.

| Route | Class of the form | Combo |
|---|---|---|
| Browse, Library | the class of the page | none |
| Skills | the class of the page | none |
| Other sources | the class shown last (`shownClass`) | none |
| Combo page, ready-made and saved; layout page | that of the item | the one it plays, if any |
| Builder, both tabs | that of the builder | the one being built; none when it is empty |

- The combo of a combo page comes from `comboPage.ts`: the `input` and `data` that `comboSteps` scores with, given out beside the figures. Do not build them twice.
- The names and icons of the add-on skills need `useSkillInfo` and `useGameSkills` for that class. Browse and the Library load
  only the classes they show, so the dialog asks for its own.
- **Typing must stay quick over Browse and the Library.** Until now no page with cards was open while the user typed; every card
  is scored again at each key. Give their items `useDeferredValue(parameters)`, and measure typing in "Total AP" with every
  card shown.
- The builder loses the Parameters tab: two tabs. `#/builder/parameters` goes to `#/builder` (`Navigate`, `replace`).

### A4. The line under the figures

Screens 194 and 195. `ComboFigures` gets whose stats they are and a button:

| Whose | Line | Button |
|---|---|---|
| none set yet | With typical stats: Hermesia Castle, 2,220 AP | Set yours |
| the user's | With your stats: Hermesia Castle, 2,220 AP | Change |

- Both open the Stats dialog.
- **With none set yet there is no warning about attack speed**, "Too fast" or "Too slow" (0094, point 12). One function says whether the user has set stats for a class (choice 4), and the three
  places that make the warning ask it: `speedNote` in `browse.ts` (the icon on a card), `comboPage.ts` and `BuilderPage.tsx`. The figures do not change.
- The messages leave `ComboFigures` and get a row of their own, as wide as the page, on the combo page and in the builder. The figures, the line
  and "Change combo" are the row above. On a phone nothing passes the right edge.
- A combo with no DPS has no line, as now.

### A5. Texts that say Parameters

`generatorView.ts` (five: "Set your AP in Parameters" and the like become "in Stats"), `otherSources.ts` (`usedIn`), and the stories that name
them. Search for `Parameters` in quotes and in JSX; comments and type names stay (choice 1).

### A6. Specs, in the same pull request

| File | Change |
|---|---|
| `app-screens.md` | "Navbar" and "Parameters" (now "Stats") rewritten, with its row "Attack speed does not fit": not while the user has set no stats; in "Screens" the builder has two tabs; "Saved" as a page's name becomes "Library"; Characters is no longer a button of the Library; the row of 0094 in "Accepted, not built yet" keeps only the part of B |
| `design-standard.md` | "Page header": the navbar, its phone row, no menus; the width rows of Parameters |
| `saved-data.md`, `research-data-files.md` | "the parameters of the combo builder" becomes Stats |
| `docs/design/README.md` | which screens are built |

### Tests of A

| Test | The mistake it catches |
|---|---|
| story of `App`: on Browse open Stats, type an AP, close; a card shows another DPS | the dialog has a set of its own, or the cards do not follow it |
| story of `Navbar`: Stats and Characters call their function; on a phone More opens, Escape closes it and gives the focus back, Skills in it is a link | required for an interactive component. These replace the stories of the menus, which are removed |
| stories of `ConnectedCharacters`: those of the Library, moved | already seen to work; Remove must come back to the list |
| story of `StatsDialog` with no combo | no figure of a combo anywhere, and nothing at the end of a row |
| `typical` or `yours`, with add-ons of another class only: typical | choice 4 |
| a combo that works up to 46%, with the default stats: no warning on its card, its page and in the builder; with an AP typed: the warning on all three | a new user sees a warning on a speed they never set, or a user who set stats loses it |

The stories of the Parameters tab move to `StatsForm` and stay as they are. The one that checks that a tick changes the builder's panel opens the dialog first.

**A is done when** every page opens both dialogs, `#/builder/parameters` opens the builder with its combo, no text on a page says
Parameters or uses "Saved" as a page's name, and `npm test`, `npm run lint` and `npm run build` pass.

## Pull request B: the stats a combo was made with

### B1. The record

- `ComboData` gets an optional `stats`, beside `entry` and not in it: `entry` is written again at every save.
- What is in it: the `Parameters`, with `addOns` of the combo's own folder only. One function, `statsFor(parameters, folder)`; the
  comparison of choices 4 and 5 uses it too.
- Written by `saveBuilt` and `changeBuilt` (through `saveBuiltCombo`, which already reads the user's). `changeItem` keeps it. `saveShipped` writes none.
- Reading: split `readParameters(text)` so that a value can be read as well, and read `stats` with it, part by part. The check of a record only asks for an object:
  a zone that is gone must not make the whole combo unreadable.
- It goes along with export, import, the game's folder and the earlier versions, with no work of its own.

### B2. The page

Screens 192 to 194 and 199.

- `comboPageData` gets the stats to show and the user's. Figures, chart, steps and player use the first; the warning uses the second.
- `SavedPage` in `ComboRoute.tsx` keeps whether they are seen, as plain state: a reload or another page forgets it. Not in the address.
- Plan 33 uses the same for a link shared with stats, whose page starts with them seen (0094, point 11). So the stats to show, whether they are seen at the start and
  the texts of the message come from the route, not from the record inside the page.
- The message shows on the page of a saved combo whose `stats` differ from the user's:

| Seen | Title | Text | Button |
|---|---|---|---|
| the user's | This combo was made with other stats | Hermesia Castle, 2,413 AP and 40% attack speed. | See it with those stats |
| the combo's | You are seeing this combo's stats | the same | Back to my stats |

- The box has one size and place in both, and the button does not move. Seen: amber outline, and the line is "With this combo's stats: …" with no button.
- The warning while seen: "Too fast for this combo with your stats.", without "The figures are for 46%.", as those figures are not on the page.
  When the combo's own attack speed does not fit either, that sentence goes at the end of the box's text.
- With no stats set there is no warning here either, and the button back is "See typical stats" (0094, points 11 and 12; screen 194).
- Changing the view stops the player and puts it at 0: the duration changes.
- Stats changed until they are the same as the combo's: the message goes.

### B3. Specs

`saved-data.md`: the field, what is in it, and in "Old formats" that from now on a change in what Parameters mean also changes records.
`app-screens.md`: the message and the switch; the row of 0094 leaves "Accepted, not built yet". `docs/design/README.md`: built.

### Tests of B

| Test | The mistake it catches |
|---|---|
| a combo saved from the builder has the stats of that moment, with the add-ons of its own class only; giving it another name keeps them; saved again after a change it has the new ones | stats lost by Edit, or never written again |
| a record whose `stats` name a zone that is gone is still read, with the other parts | the user's combo disappears after an update of the data |
| choice 5: `2,220` and `2220`, ticks in another order | a message for nothing |
| the combo's stats fit and the user's 50%, with an AP typed, do not: figures of the combo's, warning with 50% | the warning follows the stats seen |
| story: See it with those stats changes DPS and line; Back to my stats brings them back; the button has not moved | required for an interactive component |

**B is done when**, in `npm run preview`: save a combo, change AP in Stats, open the combo: the message is there, the switch works both ways, and
after a reload the page shows the user's stats again; an exported file has the field; Browse, the Library and the builder never show the message.

## Checks for both

- 1440, 390 and 360 px wide: no sideways scroll, every button at least 44 px high, nothing moves when a dialog opens or a view changes.
- Keyboard: open, use and close each dialog; the focus goes back to what opened it. Dialog opened while a combo plays: as the other dialogs of the page do.
- Compare with the screens, then `/ui-review` for the owner. `npm run storybook:stop` at the end.

## To ask

The default is built unless the owner says otherwise.

1. **The two sets differ only in crystals, buffs or add-ons.** The message would then say the same zone, AP and attack speed as the user's.
   Default: add "Its crystals, buffs or add-ons are different." No screen draws it.
2. **A combo saved before the user sets any stats** keeps the typical ones, and says "made with other stats" once they set theirs. Default: yes, as 0094, point 10.
   The other option: keep nothing until the user has set stats.
