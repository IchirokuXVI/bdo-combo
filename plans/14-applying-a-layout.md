# Plan 14: Applying a layout and importing keybinds

Written: 2026-12-22, by the agent that ran the rest of the planned work while
the owner was away. Nobody answered questions: every choice the plan needed
is in the table "Defaults taken", and step 1 writes them into a `proposed`
decision record. This plan is disposable. Durable results go to `specs/`.
Read `AGENTS.md` first, then
[ui-workflow.md](../specs/ui-workflow.md),
[design-standard.md](../specs/design-standard.md),
[app-screens.md](../specs/app-screens.md),
[saved-data.md](../specs/saved-data.md),
[research-data-files.md](../specs/research-data-files.md),
[format.md](../docs/research/ui-file/format.md),
[edit-experiments.md](../docs/research/ui-file/edit-experiments.md) and
decisions
[0002](../specs/decisions/0002-ui-layout-editing.md),
[0005](../specs/decisions/0005-saved-ui-designs.md),
[0012](../specs/decisions/0012-library-save-and-apply.md),
[0014](../specs/decisions/0014-user-can-change-quickslot-keybinds.md),
[0020](../specs/decisions/0020-building-a-layout-in-place.md),
[0027](../specs/decisions/0027-combos-and-layouts-without-skill-data.md),
[0033](../specs/decisions/0033-game-folder-from-the-browser.md),
[0034](../specs/decisions/0034-saved-once-for-several-characters.md) and
[0037](../specs/decisions/0037-quick-slot-keys.md).

## Goal

The user puts a saved layout into the game: its positions, and when asked the
skills of the slots and the keys of the quick slots of one character. With
the game's folder connected the app writes the files; without it the user
picks their own settings file and downloads the changed one
([decision 0033](../specs/decisions/0033-game-folder-from-the-browser.md)).
The user can also take the quick slot keys of a character into a layout.
No script is ever downloaded or run.

Order of the plans:

| Order | Work | Screens |
|---|---|---|
| 1 to 9 | Foundation to the combo builder (plans 05 to 13) | |
| 10 | Applying a layout, by the app or by hand; importing keybinds (this plan) | 7, 8, 28, 32 |
| 11 | Skills in a layout of a class with no research (plan 15) | 30, 33 |

## Before starting

| Needed | For |
|---|---|
| Plan 13 part C is built (its branch, merged or not) | every part: each branch starts from the one before it |

The owner was away when this was written. A missing approval is not a
reason to stop: build on the `proposed` record of step 1 and on the mocks of
step 6, and list both in the report.

### Defaults taken

Each is a choice no accepted spec makes. Step 1 writes them down as
`proposed`, with the other option.

| No. | Topic | Default | Other option |
|---|---|---|---|
| 1 | The game's number of a skill. The data files have none; only `scripts/research/ui_write_slots.py` (`COOLDOWN`, `QUICK`) and the layout manager do, and they disagree on Crescent Slash (5321 against 3113; the Python one is newer, with the reason in its comment) | A field in `combos.json`, `skills`: the number written in a cooldown slot and, when it differs, in a quick slot. Taken from `ui_write_slots.py`, with its sources. `research_data.py` checks that every skill a ready-made layout uses has one. A step that is already a skill number (decision 0027) is written as it is | Keep a table in `src/`: breaks "no skill number typed into `src/`" |
| 2 | A slot whose skill has no number | The two "Also overwrite" choices are "not available", with the reason under them: "The app does not know the game's number of Ghost Step." Positions can still be applied | Skip that slot silently |
| 3 | The spacing that is written. Rows and Columns are a view setting and are not saved | The dialog has Rows and Columns steppers, 0% to 100% in steps of 5%, starting on what the layout view of the page had last in this tab, else 0%. Positions are written with that spacing ([app-screens.md](../specs/app-screens.md), "Spacing and the grid") | Always 0%; or save the spacing with the layout |
| 4 | The screen. Positions need the width, the height and the interface scale | With the folder: read from `GameOption.txt` (`width`, `height`, `uiScale`) and shown as text. By hand: three fields, starting on the browser's screen (`screen.width` and `height` times `devicePixelRatio`) and 100% | Ask for `GameOption.txt` as a third file |
| 5 | Only 3440 x 1440 at scale 1.00 was tried in the game | Every screen is allowed. The coordinate rule and how the layout manager handles the scale are ported as they are. Another screen or scale shows one quiet line: "Only 3440 x 1440 at 100% was tried in the game." The spec marks the rest `unverified` | Refuse every other screen |
| 6 | Presets. Which `UISettingPresetN` is which preset, and whether a preset written with the game closed is read, are `unverified` | General, Preset 1, 2 and 3 are offered (decisions 0002, 0005), `UISettingPreset0` as Preset 1. With a preset chosen, one quiet line: "Writing a preset was not tried in the game yet." | Offer only General until it is tried |
| 7 | "The game is closed" (decision 0033, point 4; mock 8 must be drawn again) | A tick box, "Black Desert is closed", not ticked at the start. Apply layout is "not available" until it is ticked. Under it: "If the game is open, it writes its own layout over this one when it closes." | A second dialog that asks |
| 8 | The copy before a write (decision 0002, point 4). Decision 0033, point 2, names only saved items and snapshots inside `bdo-combo-data` | `bdo-combo-data\game-backups\<date and time>\`, with each game file about to be written, under its own name and with `account` or the character's number in front. Read back and compared before the game file is written. The newest 10 folders are kept. The record says this adds to decision 0033, point 2 | `Black Desert\LayoutBackups`, as the research layout manager: a second folder of the app in the game's folder |
| 9 | Putting a copy back | Not built. The message after applying names the folder of the copy. An open question in the spec | A list in Backups, with Restore |
| 10 | The input guide (`SkillCoolTimeMemo`). Mock 7 does not offer it, and the base number that keys a memo is not known for most skills | Not written | Write it for the skills whose base number is known |
| 11 | Which keys are written (decision 0014, point 4) | Only those of the layout's `keys`, and only with "Also overwrite the quick slots and their keys". A quick slot of the layout with no key keeps the key the character has. Another quick slot of the character that has the same key keeps it too: the decision says so. An open question says the game then has one key on two quick slots | Take the key off the other slot |
| 12 | Quick slots 11 to 20. `QuickSlot10` to `QuickSlot19` are fitted, not confirmed | Written and read as [format.md](../docs/research/ui-file/format.md) fits them; the spec says `unverified` | Refuse a key on slots 11 to 20 |
| 13 | The character | One is picked (decision 0034): the item's own characters first, then the other characters of the layout's class that can be picked. Asked only when an "Also overwrite" choice is ticked. With none to pick, those choices are "not available": "Name a character of this class first, in Characters." By hand, the file the user picks is the character | Every character, whatever its class |
| 14 | By hand | The same dialog. In place of the folder: "Choose your gamevariable.xml", and with an "Also overwrite" choice, "Choose the character's gameVariable.xml". The app checks each file (the blocks and versions of `format.md`) and says what is wrong. "Download" gives each changed file under its own name, then the steps of decision 0033, point 5, with where each file goes | A page of its own |
| 15 | Import my keybinds without the folder | "Choose the character's gameVariable.xml": the app reads the keys from the file and writes nothing | Not available without the folder |
| 16 | Import my keybinds while the layout is locked | The button shows only while the layout is unlocked, as the keys can only change then (decision 0037). The import changes the layout; Save changes saves it | Unlock on import |
| 17 | A `ShortcutKey` block of version 14 | Refused for writing and for the import, as the key picker refuses it today | Treat it as 15 |
| 18 | A layout with a slot that has no skill | The slot is hidden (`IsShow="false"`). With the contents choice it keeps what the character has, as every slot the layout does not use (changed in review, 2026-12-22) | Empty it on the character: loses the user's skills and items |
| 19 | What Connect folder says. Today: the app writes "only in a new folder of its own" | Changed to say that a game file is written only when the user applies a layout, after a copy | Leave it |

## Rules for this work

- Three branches, stacked, one pull request each:

  | Part | Steps | Branch | Title |
  |---|---|---|---|
  | A, the files | 1 to 5 | `feat/apply-layout-rules` | `feat: add the rules to write a layout into the game's files` |
  | B, applying | 6 to 9 | `feat/apply-layout` | `feat: apply a layout to the game` |
  | C, importing keys | 10 to 12 | `feat/import-keybinds` | `feat: import the quick slot keys of a character` |

  Part A has no screen and writes no file. Part B is complete without C.
- Before editing any file of `src/components/` or `src/pages/`, invoke the
  skills `component-docs` and `write-stories`.
- No new package.
- **Never the owner's game folder.** Nothing in this plan is tried on
  `Documents\Black Desert`. Unit tests use made-up files written for the
  test; browser tests use the browser's private folder, as
  `folderCopy.browser.test.ts`. No file of a real account is committed: the
  made-up files follow `format.md` and hold only the lines a test needs,
  with invented numbers for the account and the character.
- A game file is read and written as bytes, one character for each byte, so
  that every byte the app does not mean to change stays (decision 0002,
  point 5). Never through an XML parser: the files have no root element.
- The model for the rules is `scripts/research/bdo-layout-manager.src.html`
  (`parseAccount`, `builtinEntries`, `copyLayout`, `editChar`, `replace`,
  `readScreenOptions`) and `ui_write_slots.py`. Port, do not import: the app
  never loads a research page.
- No game number from memory. Every index, version and attribute name comes
  from `format.md`; every skill number from the files named in row 1.

## Part A: the files

### 1. The decision record and the specs

Write one decision record, `proposed`, from the template, with the rows of
"Defaults taken" and their other options. It adds to decision 0033, point 2
(row 8) and does not rewrite it.

In the same change:

- A new spec, `specs/applying-a-layout.md`, status `draft`: what is written
  where (the tables of step 2 to 4), the checks before a write, the copy, the
  by-hand steps, what is `unverified`, and the open questions. Add it to
  `specs/README.md`.
- `research-data-files.md`: the new field of row 1.
- `saved-data.md`, "Where it is kept": the folder of row 8.
- `app-screens.md`: the rows that say applying and Import my keybinds are not
  built are rewritten in parts B and C, not here.

### 2. The numbers of the skills

Add the field of row 1 to `docs/research/ninja-succession/combos.json` from
`ui_write_slots.py`, and the check to `research_data.py`. Where the two
research sources disagree, record both in the research file that lists the
skills, with the reason for the one chosen (`AGENTS.md`, "Research rules").
The scripts keep working: change them only if they can read the field in
place of their own table without changing what they write.

### 3. Reading and changing the account file

Pure functions in `src/data/`, text in and text out. They take no folder.

| Function | Does |
|---|---|
| read the screen | `width`, `height`, `uiScale` from the text of `GameOption.txt` |
| check the account file | finds the `UIData` and `UISettingPreset` blocks and their versions (2 and 1); says which is missing or of another version |
| apply positions | for General or one preset: the 40 slot entries get `IsShow`, `PendingType`, `PosX`, `PosY`, `RelativePosX`, `RelativePosY` from the layout, the spacing and the screen. Nothing else changes, and the number of lines stays |

| Rule | From |
|---|---|
| Cooldown slot `SlotNo` n is `Index` 128 + n for 0 to 9, 138 + n for 10 to 19 | `format.md` |
| Quick slot n (1 to 20) is `Key` n − 1; `Key` 0 is `Index` 100, 10 is 110, else 90 + `Key` | `format.md` |
| A quick slot's box is 50 x 65 and sits 15 px above its icon | `format.md` |
| Where an icon is, from the screen centre, with spacing | `app-screens.md`, "Spacing and the grid" |
| `left`, `top`, the anchor by quadrant for General, `LeftTop` for a preset, `RelativePosX`, `RelativePosY` with `H + 1`, 10 digits for General and 6 for a preset | `format.md`, "Coordinate rule" |
| A slot with a skill is shown; every other slot of the 40 is hidden | decision 0014, point 1; `research-data-files.md` |
| The interface scale | as the layout manager does it; `unverified` beside 1.00 |
| An entry of the 40 that the file does not have | refused, with the entry named; nothing is added to the file |

### 4. Reading and changing a character file

| Function | Does |
|---|---|
| check the character file | finds `SkillCoolTimeSlot` (2), `QuickSlotData` (3) and `ShortcutKey` (15) |
| apply cooldown slots | the `SkillCoolTimeSlot` line of each slot the layout gives a skill gets its number; every other line stays |
| apply quick slots | the `Key` line of each slot the layout gives a skill becomes `QuickSlotSkillData` with the number and `SkillLevel` 1; `Position`, `KeyboardKey` and `Memo` stay as they were. Every other line stays, an item too |
| apply keys | for each entry of the layout's `keys`: `Alt` and `keyCode` of that slot's `ShortcutKey_Action_Key` line. No other line changes (row 11) |
| read quick slot keys | the key of each quick slot 1 to 20 from the `ShortcutKey` block, or none; for the import |

`gameCharacters.ts` already reads the `ShortcutKey` block for the key
picker. Use one reader for both; do not write a second.

### 5. Check part A

- `npm run lint`, `npm run build`, `npm test`, `npm run build-storybook` and
  `python scripts/research/research_data.py` pass.

Tests worth adding, each seen to fail first. Expected values come from
`format.md` and `app-screens.md`, never from running the code.

| Test | Mistake it catches |
|---|---|
| A slot at the place of the worked example of `format.md` (`Index` 128: left 2066, top 461 on 3440 x 1440) is written `RightTop`, `PosX` 1374, `PosY` 461, `RelativePosX` 0.6078488231, `RelativePosY` 0.3372657895 for General, and `LeftTop`, 2066, 461, 0.607849, 0.337266 for a preset | the wrong anchor, `H` in place of `H + 1`, the wrong number of digits |
| After applying, every line the layout does not touch is the same byte for byte, CRLF and the tabs included, and the file has as many lines | a parser that rewrites the file |
| Quick slot 1 goes to `Index` 100, quick slot 11 to `Index` 110, 15 px above its icon | the mapping bug the research script had on 2026-12-18 |
| With 20% spacing an icon at `dx` −450 is 535 px left of the centre | writing positions without the spacing |
| A slot the layout does not use is `IsShow="false"`, one with a skill `true` | leaving a hidden slot hidden |
| Applying the quick slots keeps `KeyboardKey` and `Memo` of each line | overwriting the user's memo |
| Applying keys changes only the lines of the layout's `keys`, and writes `Alt="true"` for ALT + 8 | writing every quick slot's key |
| A file with `UIData` of another version, or with no `ShortcutKey` block, is refused with the reason | writing into a format the app does not know |
| Reading the keys gives slot 10 from `QuickSlot0` | an off-by-one between slot and `InputType` |

## Part B: applying

### 6. Mocks

Mock 7 is approved; mock 8 must be drawn again (decision 0033). Look up the
components in Storybook, draw these in Claude Design on the canvas of the
app's design, and save them to `docs/design/screens/` with the next free
numbers. They are built from without waiting for approval; the report lists
them.

| Mock | Shows |
|---|---|
| Apply layout, with the folder | mock 7 with the Rows and Columns steppers, the screen read from the game, the tick box "Black Desert is closed" (in place of mock 8's message), the lines of rows 5 and 6 |
| Apply layout, by hand | the two file buttons with a chosen file and one refused, the screen fields, Download, then the steps with where each file goes |
| Apply layout, states | no character to pick; a skill with no number; the file changed since it was read; applied, with what was written and where the copy is; the write failed |
| Phone | the dialog at 390 px. A phone has no folder, so by hand only |

Mock 32 is approved and built as drawn.

### 7. Writing

In `src/data/`, beside `gameFolder.ts`. The folder handle stays inside that
module.

1. Read the files, and keep each one's text and time of change.
2. Work out every new text with the functions of part A. If one refuses,
   nothing is written.
3. Just before writing, read each file again; if it differs from step 1,
   refuse: "The file changed since it was read. Close the game and try
   again."
4. Write the copies (row 8), read them back and compare.
5. Write each game file, read it back and compare. If the second of two
   files fails, the message says which one was written and where the copy is.

The app writes nowhere else in the game's folder. The browser test of this
step runs on the browser's private folder, with made-up files.

By hand: steps 1 and 2 on the files the user picked, then a download of each
changed text, as bytes, under the file's own name.

### 8. The dialog and the Library

- A component `ApplyDialog`, from `Dialog`, `ChoiceRows`, `TickRows`,
  `Stepper`, `SelectField`, `Message` and `Button`. Confirm each in Storybook
  first; say why before making a new part.
- The summary line of mock 7 names exactly what will be written: the game
  layout, and the cooldown slots, quick slots and keys of the character when
  ticked.
- "Overwriting cooldown slots starts off" (`app-screens.md`); so does the
  quick slot choice.
- Library: "Apply layout" opens the dialog for the item's layout; for a
  combo, the layout on its card. A layout with the same skill in two
  cooldown slots shows the message of mock 32, and its button is "not
  available" (decision 0012, point 6).
- After applying: "Applied to Preset 1. Start the game to see it.", with the
  folder of the copy.
- Connect folder: the text of row 19.

### 9. Check part B

- The commands of step 5 pass.
- In the built app, with made-up files in a temporary folder chosen as the
  game's folder (never the real one): apply a saved copy of the C1 layout to
  General with both choices and a character; the three files change only in
  the lines of part A, and `game-backups` has the two files as they were.
- By hand, with the same made-up files: the two downloads are the same bytes
  as the files the folder route wrote.

| Test | Mistake it catches |
|---|---|
| A file that changes between reading and writing is not written | losing what the game wrote meanwhile |
| The copy holds the bytes of the file before the write | a copy made after the write |
| `ApplyDialog`: Apply layout is not available until the tick box is ticked | writing with the game open |

## Part C: importing keys

### 10. Mock

Mock 28 is approved. Draw only what it lacks: no folder (the file button), a
file that cannot be read, and the phone.

### 11. The dialog

- "Import my keybinds" on the Layout tab, above the list of quick slots,
  while the layout is unlocked (row 16). It lists every character, whatever
  its class (`app-screens.md`), grouped as in the key picker.
- The table shows each quick slot the layout uses, its key now and its key
  after. A slot with no key on the character ends with no key.
- "Import keybinds" replaces the keys of those slots in the layout. Slots
  the layout does not use get none. The rules of `quickSlotKeys.ts` hold: a
  key the game does not let a quick slot have is left out, and the table
  says so.
- Nothing is written to the game's files.

### 12. Check part C

- The commands of step 5 pass.
- `app-screens.md`: the row "Import my keybinds is not built yet" goes, and
  the rules of this part are written in its place.

| Test | Mistake it catches |
|---|---|
| A slot with a key in the layout and none on the character ends with no key | keeping the old key |
| The import story: choosing a character and pressing Import keybinds shows the new keys in the list | the dialog not changing the layout |

## Known risks

| Risk | What the plan does |
|---|---|
| A write damages the user's settings | bytes kept, versions checked, a copy first, read back after, the tick box, and no test on the real folder |
| Nothing here was tried in the game | the report says so. The owner tries it on a copy of the folder first |
| Presets, other screens, scales, slots 11 to 20 | allowed with a line that says they were not tried; `unverified` in the spec |
| One key on two quick slots after applying | open question (row 11) |
| The terms of service (decision 0002) | unchanged by this plan; still open |

## Out of scope

- Putting a copy of a game file back (row 9). The input guide (row 10).
- Seeing whether the game runs: a page cannot.
- Elements other than the 40 slots; the game's own presets as layouts in the
  app; reading a layout from the game into the app.
- Applying from Browse or from the combo and layout page.

## Done when

Part A:

- [ ] The functions give the worked example of `format.md`, byte for byte.
- [ ] Nothing but the lines a layout means to change differs.

Part B:

- [ ] A layout is applied to a made-up folder, with a copy first.
- [ ] The same is done by hand, with a download and the steps.
- [ ] A layout with a duplicate cannot be applied, and says why.

Part C:

- [ ] The keys of a character, from the folder or a picked file, are put on a
      layout.

All: every interactive component has a story that uses it and checks the
result, and the specs say what was built.
