# Plan 10: Building and editing a layout

Written: 2026-12-19. This plan is disposable. Durable results go to
`specs/`. Read `AGENTS.md` first, then
[ui-workflow.md](../specs/ui-workflow.md),
[design-standard.md](../specs/design-standard.md),
[app-screens.md](../specs/app-screens.md),
[saved-data.md](../specs/saved-data.md) and decisions
[0009](../specs/decisions/0009-combos-and-layouts-many-to-many.md),
[0013](../specs/decisions/0013-combo-and-layout-share-a-page.md),
[0015](../specs/decisions/0015-moving-icons-needs-a-saved-layout.md),
[0017](../specs/decisions/0017-screenshots-per-resolution.md),
[0018](../specs/decisions/0018-grid-and-spacing.md),
[0020](../specs/decisions/0020-building-a-layout-in-place.md),
[0030](../specs/decisions/0030-layout-page-shows-every-slot.md) and
[0035](../specs/decisions/0035-arrow-keys-move-a-slot.md).

## Goal

The user unlocks a saved layout, moves its icons, adds and removes slots and
chooses their skills, then saves. They can also choose which layouts belong to
a combo and which combos to a layout, change the picture behind every layout,
and show on the picture what to press for each skill, or a note of their own.

Order of the plans (plan 09 has the version before this one):

| Order | Work | Screens |
|---|---|---|
| 1 to 4 | Foundation, Browse, DPS method, combo and layout page (plans 05 to 08, merged) | 27, 1, 11, 12, 15, 2, 3, 13, 16, 25, 36, 23, 26 |
| 5 | Library and saving (plan 09) | 4, 14, 6, 34, 35, 38 to 52 |
| 6 | Building and editing a layout (this plan) | 10, 18, 19, 29, 30, 31, 33, 37, 9, 17, 24 |
| 7 | Combo builder | 5, 20, 21, 22 |
| 8 | Applying a layout, by the app or by hand; setting and importing keybinds | 7, 8, 28, 32 |

When this plan and a spec disagree, the spec wins. Stop and report.

## Before starting

| Needed | For |
|---|---|
| Part B of plan 09 is merged into `main`: done, 2026-12-19 | part A |
| Part A is merged into `main` | part B |
| The owner answered questions 5 to 8 below | part B |
| The owner approved a mock of the inputs and notes (step 10) | step 10 |
| At least one screenshot with no game UI is in the repository (decision 0025) | the shipped screenshots of step 9; without it, only the user's own image is built |

If one is missing, stop and ask.

### Questions for the owner

Questions 1 to 4 were answered by the owner on 2026-12-19 and are in
`app-screens.md` and decision
[0035](../specs/decisions/0035-arrow-keys-move-a-slot.md): unsaved changes,
where unlocking a ready-made layout lands, arrow keys, and quickslot keys (left
to the last plan).

No spec or mock answers the rest. The suggestion is not a decision: write the
answer in `app-screens.md` before building it.

| No. | Question | Suggestion |
|---|---|---|
| 5 | What can be assigned on the page of a ready-made item? | Nothing: ready-made items never change. "Use this layout" and "Use this combo" work there, for that visit only; Unassign and Show on card need a saved item |
| 6 | How does a user assign one from "All Ninja layouts" or "All Ninja combos"? The mocks draw only the Assigned side | The same cards, with Assign where Unassign is |
| 7 | Which screenshot is picked when none has the user's resolution? | The same shape first (16:9 or 21:9, the nearest one), then the smallest that is at least as big as the screen, else the biggest. It is scaled to the user's screen |
| 8 | Does removing or changing the screenshot also change the small pictures on the cards? | Yes, the choice is for the whole app |

## Rules for this work

- Two branches and two pull requests into `main`, one after the other
  (owner, 2026-12-19):

  | Part | Steps | Branch | Title |
  |---|---|---|---|
  | A | 1 to 6 | `feat/layout-editing` | `feat!: add editing a layout` |
  | B | 7 to 11 | `feat/layout-links` | `feat!: add changing the combo, layout and screenshot` |

  The `!` is there because both change the shape of saved data (steps 1 and 7).
- Before editing any file, invoke the skills `component-docs` and
  `write-stories`. Extend `LayoutView`, `PlayBar`, `SlotList`, `Dialog`,
  `SaveDialog`, `Card` and `ListSwitch` before making anything new.
- Build from the mocks' values, not their markup. A value not in the design
  standard is replaced by the nearest one there and listed in the report.
- No new package: dragging uses pointer events, as `LayoutView` does now.
- Never loosen the accessibility check.

## Inputs

Checked on 2026-12-19, on `a4dcd0a`; the rows on saved data again on `f652624`,
with part B of plan 09 merged and released to `production`.

| Fact | Value |
|---|---|
| A slot with no skill | cannot be saved today: `isSlot` in `src/data/savedRecords.ts` refuses a slot whose `skill` is empty |
| Order of saved links | none: `savedStore.ts` reads local storage in the browser's own order, and the page shows "the first link" |
| Skills of a class | `skills` in `combos.json`, without the parts (`of`). Only Succession Ninja has any: 30 skills. New layout offers every class |
| Skills that fit a quickslot | only in [quickslot-skills.md](../docs/research/ninja-succession/quickslot-skills.md), in no data file. Not listed there as fitting: Evasive Shuriken Malice, Ghost Greeting, Heart Aiming, Shadow Slash; Ankle Cutter has no row |
| `skills.json` | has no entry for 10 of the 30 skills, so it cannot hold the quickslot fact for all of them |
| Layout view | `view` `null` means "fit every slot", worked out again at each render; dragging the background moves the view |
| Link `steps` | name slots (`cd15`), so they go stale when a slot is removed or gets another skill |
| Inputs | `skills.json` has the usual `input` of 20 of the 30 skills; the other 10 have none. The longest is "S + Q, then LMB or RMB", for an icon 50 px wide |
| Order of inputs today | `inputOf` in `src/data/comboPage.ts`: the link's, the layout's, the usual one. Step 10 changes it |
| Screenshots | the only ones in the repository show the game's UI and cannot be used |
| Buttons shown as "not available" | Unlock, Snap to grid, Change and Remove the screenshot (`PlayBar`); Change combo, Change layout, Choose a combo, Choose a layout, New layout (`ComboPage`) |

What the mocks show, as text:

| Mock | Shows |
|---|---|
| 10 | Layout options: View grid, Snap to grid, Change screenshot, Remove screenshot, "Picked for your screen: 3440 x 1440. A screenshot keeps its own resolution." |
| 18 | dialog "Save this layout to edit it": "Ready-made layouts stay as they are. You edit your own copy."; name; characters; Cancel, Save and unlock |
| 19 | unlocked: every slot has its name; a second row in the bar has "Cooldown slot 18 of 20", "Quick slot 13 of 20", "Drag a new slot onto the layout. Drag an icon to move it."; Unlock is now Lock, pressed; the header's main button is "Save changes" |
| 29 | a cooldown slot being dragged from its button |
| 37 | the box beside a slot: name, kind, "No skill yet", Choose skill, Remove |
| 30 | dialog "Cooldown slot C1": "Choose the skill this slot shows.", Search skills, Close, Remove slot, a map, every skill with "In slot C16" where it is used. In the list: "Press a slot to choose its skill.", "Choose a skill" |
| 33 | the same for "Quick slot Q10": "Only skills that work from a quick slot are listed." |
| 31 | "Red Rain is in cooldown slots C1 and C17. You can save this layout, but not apply it. Choose another skill for one of them, or remove it."; "2x" on both icons; "Also in slot C17" in the list |
| 9 | wide dialog "Change combo": Assigned to this layout (3) or All Ninja combos, Order by, Loops only; cards with "On screen now" or "Use this combo", and Unassign |
| 17 | wide dialog "Change layout": Assigned to this combo (2) or All Ninja layouts, New layout; cards with "On screen now" or "Use this layout", "Shown on card" or "Show on card" |
| 24 | dialog "Change screenshot": Automatic, Pick another resolution, My own image; Cancel, Use screenshot |

## Part A: editing a layout

### 1. The data

- A slot's `skill` may be `null` in a saved layout: a slot with no skill yet.
  The app's types, its check and `saved-data.md` change together. A ready-made
  layout still needs a skill in every slot.
- This is a change of shape, and saving has been live since 2026-12-19. It
  needs the next `version`, a converter, a sample file of version 1 and its
  test (`saved-data.md`, "Old formats").
- Add `quickslot` (`true` or `false`) to every skill of `combos.json` that is
  not a part of another, from `quickslot-skills.md`. A skill with no "yes"
  there is `false`. Add the field to `research-data-files.md`, and to
  `research_data.py`: the field is there, and a quickslot of a ready-made
  layout holds only skills that are `true`.

### 2. The rules, with no screen

In `src/data/`, with no React: functions that take a layout and return a new one.

| Function | Rule |
|---|---|
| Place a slot | `dx = (drawn - 25 × s) / (1 + s)`, rounded to 12.5 with snap on (`app-screens.md`, "Spacing and the grid") |
| Add a slot | the lowest free number; none when all 20 are used |
| Move, remove, set the skill | changes that slot only |
| Duplicates | the cooldown slots with the same skill. A quickslot never counts, nor does a slot with no skill |
| Save the draft | writes `cd` and `qs` into the record as it is now, so a new name given in another tab is kept. A `steps` entry of a saved link to this layout is dropped when its slot is gone or holds another skill |

Test candidates, each with its mistake: the spacing left in a saved position
(use the worked example: 20%, drawn at -535, saved as -450); a quickslot
counted as a duplicate; a step lighting a slot that now holds another skill.

### 3. The layout view

- `LayoutView` gets an editing mode; locked, it behaves as today.
- A press on a slot, or very near it, drags the slot. A press elsewhere moves
  the view. A press that does not move selects the slot. Choose both distances
  in screen pixels, so they feel the same at any zoom, and write them in
  `app-screens.md`.
- Keep the view still while unlocked. With `view` at `null` the picture would
  fit itself again at every move and slide away under the pointer.
- Escape during a drag puts the slot back. A new slot dropped outside the
  picture is not added.
- The arrow keys move the selected slot by 12.5 px of its saved position, with
  snap on or off. A slot can be reached and selected with the keyboard. The
  keys do not scroll the page while a slot is selected.
- The two slot buttons work by dragging only (decision 0020). At 20 of 20, the
  button is "not available".
- The slot box opens on the side with room and stays inside the picture. It
  does not zoom with the layout.

### 4. Choosing a skill

- One dialog for both kinds of slot, opened from the slot box or the list.
  A quickslot lists only skills with `quickslot: true`.
- A class with no skills in the app: slots can be added and moved, and the
  dialog says "No skills for this class yet."
- A skill with no icon shows its code (Ankle Cutter has none).
- Nothing matches the search: say so, and keep the dialog's size.
- The map is the layout's miniature with the slot marked. It must hold the
  marked slot, also when the card's rule would leave that slot out.

### 5. Components and pages

| Component | Change | Play function |
|---|---|---|
| `LayoutView` | editing, names on every slot, the selected one amber, "2x" | yes: drag a slot and see it move; move one with an arrow key; press one and see its box; press Escape while dragging |
| `SlotBox` (new) | mock 37 | yes: both buttons |
| `SkillDialog` (new) | mocks 30 and 33 | yes: search, choose, remove the slot |
| `PlayBar` | Lock and Unlock, Snap to grid, the row of mock 19 | yes: unlock and lock |
| `SlotList` | rows that can be pressed while unlocked, "Choose a skill", "Also in slot C17" | yes: pressing a row |
| `SaveDialog` | mock 18 | covered by its own stories |
| `ComboPage` | the draft, Save changes, the duplicate Message, "Discard your changes?" | yes: unlock, add a slot, choose its skill, save |

- Unlock on a ready-made layout opens mock 18 and then unlocks the copy.
  `app-screens.md` says on which page.
- New layout in the Library opens its page unlocked (decision 0012, point 7).
  Carry that in the navigation, not in the address: a reload opens it locked.
- Snap to grid is on at the start. Play keeps working while unlocked.
- A save the browser refuses, or a layout removed in another tab, keeps the
  draft and says why, as the dialogs of plan 09 do.
- On a phone there is no Unlock: the layout shows only on the full screen,
  which has no editing.

### 6. Check part A

- `npm run lint`, `npm run build`, `npm test`, `npm run build-storybook` and
  `python scripts/research/research_data.py` pass.
- With `npm run build` and `npm run preview`: unlock C1's layout, move one
  icon, add a quickslot, give it a skill, save, reload. Everything is where it
  was left, also at 20% spacing and zoomed in. Make a duplicate: it is named,
  and it can be saved.
- Create a new layout for a class with no data and place two slots.
- The ready-made layout is the same as before.
- Every new story at 1440 and 390 px has no sideways scroll and looks like
  its mock.
- Update the specs: `app-screens.md` (the rows that said "not available"),
  `design-standard.md`, `saved-data.md`, `research-data-files.md`.
- Run `npm run storybook:stop`, and tell the owner about the `ui-review` skill.

## Part B: changing the combo, the layout and the screenshot

### 7. Which link comes first

Give links an order that is saved, so "Shown on card" means the same layout
after a reload and in every browser. Suggested: an optional `card: true` on a
link, on at most one link of a combo. With none, use the link with the lowest
record id. This is also a change of shape: step 1 says what that needs.
Showing another layout on the card moves the mark and writes both links at once.

### 8. Change combo and Change layout

- One component for both, in the `WideDialog` of plan 09, built from the cards and filters of
  Browse (mocks 9 and 17). Both lists include ready-made and saved items of the
  same class and spec.
- Choose a combo, Choose a layout, Change combo and Change layout all open it.
- "Use this" changes what the page shows and is kept in the address. "Show on
  card" changes the saved link. They are separate.
- Assign makes a link record; Unassign removes one. Neither removes an item
  (decision 0009).
- New layout, here and where a combo has none, asks the same as Save, links
  the layout to the combo and opens it unlocked (`app-screens.md`).
- Unsaved changes in the layout: ask "Discard your changes?" before showing another.
- The filters on a phone follow mock 15; no mock shows this dialog there.

### 9. The screenshot

- One choice for the whole app (owner, 2026-12-19): Automatic, one of the
  shipped resolutions, the user's own image, or none. The choice is in local
  storage, the image in IndexedDB (decision 0032, point 9). Both names start
  with `bdo-combo`. They are not records: export and the folder leave them out.
- The picture sits behind `LayoutView` and `LayoutMiniature`, centred on the
  screen centre, and zooms and moves with the icons. Past its edge the view is
  black. Shapes other than 16:9 and 21:9 get black bars.
- The user's resolution is `screen.width` and `screen.height` times
  `devicePixelRatio`. Browser zoom changes that ratio: test at 100% and 125%.
- An own image that is not a picture, or that the browser has no room for,
  changes nothing and says why.
- Cards must not load the full picture: ship a small one for them.
- With no shipped screenshot yet, Automatic is the flat background and "Pick
  another resolution" is "not available".

### 10. Skill inputs and notes

- First a mock, approved by the owner: this is a new look
  ([ui-workflow.md](../specs/ui-workflow.md)). It must settle:
  - how a long input or note fits an icon, also zoomed out to every slot, and
    the longest note allowed;
  - where it goes beside the slot's name, the cooldown seconds and "2x";
  - where the text is chosen: suggested, the slot box (mock 37) and the dialog
    that chooses the skill (mocks 30 and 33);
  - whether the full screen has the switch too. It has no options menu, and a
    phone shows the layout only there.
- **Showing.** A toggle row in the layout options, under View grid. Suggested
  name: "Show skill inputs". Off at the start. Like View grid, it changes only
  what is shown, works while locked, and is not saved.
- **Choosing.** Only while unlocked. The user picks one of the known inputs of
  the skill or writes a note. The known ones are its usual input and every
  other one the data files give it in `inputs`. Clearing the choice goes back
  to the default. It is part of the draft, so "Save changes" saves it.
- **Storing.** The layout's `inputs`, already in the saved format: one text for
  each skill, not for each slot (owner, 2026-12-19). Choosing another skill for
  a slot, or removing the slot, drops the text of a skill no longer in the
  layout.
- The order of the texts is in `app-screens.md`. `inputOf` in
  `src/data/comboPage.ts` puts the link first, for everything: split it, one
  order for the picture and the list, another for the Press column and Now.
- A skill with no known input and no note shows none. A quickslot is pressed
  with its own key, which the app does not know until keys can be set: where
  the text is the default "Quick slot", a quickslot keeps only its name.
- `LayoutView` gets an optional text for each slot and says it to screen
  readers. `PlayBar` gets the toggle row. Play functions: turn the inputs on;
  choose an input; write a note and clear it.
- The cards' small pictures never show these texts.

### 11. Check part B

- The commands of step 6 pass.
- With the built app: assign two layouts to a saved combo, show the second on
  its card, reload. The Library's card and the page show the second. Unassign
  it: both items are still in the Library.
- On a ready-made combo, "Use this layout" survives a reload and changes no
  saved data.
- Turn the inputs on. C1's layout with C1 shows Black Moonlight as `LMB`. The
  freestyle layout shows `LMB` too, because it sets that itself, and `Shift + E`
  for Beheading the Dead, the default.
- On a saved copy, write a note for a skill, save, reload: the picture and the
  list show it, the Press column does not. Clear it: the default is back.
- Use an own image, reload, remove it: the same picture shows behind every
  layout, then none does.
- Update the specs: `app-screens.md` (also its open question on resolutions),
  `saved-data.md`, `design-standard.md`.

## Known risks

| Risk | What the plan does |
|---|---|
| The saved format changes twice (steps 1 and 7), and each change needs a converter | while part A is not on `production`, step 7 can use the same new version. Cheapest is to release after part B |
| A layout shared by several combos changes for all of them | decided (decision 0009) |
| Two tabs edit the same layout | the last save wins, for the slots only |
| `LayoutView` already handles wheel, drag and two fingers | the locked behaviour keeps its stories and their tests unchanged |

## Out of scope

- Writing anything to the game, and refusing to apply a layout with
  duplicates (mock 32): the plan for applying.
- Quickslot keys (owner, 2026-12-19: the last plan), undo, moving several slots at once, editing on
  a phone, the combo builder.

## Done when

Part A:

- [ ] A saved layout can be unlocked, changed, saved and reloaded.
- [ ] A ready-made layout asks to be saved first, and never changes.
- [ ] A new layout can be filled from empty.
- [ ] Duplicates are named in the picture, the list and the message.
- [ ] A slot with no skill can be saved.

Part B:

- [ ] Layouts and combos can be assigned and unassigned, both ways.
- [ ] The layout shown on a card is the user's choice and stays.
- [ ] The screenshot can be changed and removed for the whole app.
- [ ] The inputs can be shown on the picture, with and without a combo.
- [ ] The user can choose the input of a skill, or write a note instead.

Both: every interactive component has a story that uses it and checks the
result, and the commands of step 6 pass.
