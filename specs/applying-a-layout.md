# Applying a layout

Status: draft
Last updated: 2027-01-01

How a saved layout is put into the game's settings files, and how the quick
slot keys of a character are read. From decisions
[0002](decisions/0002-ui-layout-editing.md),
[0005](decisions/0005-saved-ui-designs.md),
[0012](decisions/0012-library-save-and-apply.md),
[0014](decisions/0014-user-can-change-quickslot-keybinds.md),
[0033](decisions/0033-game-folder-from-the-browser.md),
[0037](decisions/0037-quick-slot-keys.md) and
[0041](decisions/0041-applying-a-layout-and-importing-keys.md), which the
owner accepted on 2026-12-22, and from
[0050](decisions/0050-apply-writes-the-input-guide.md),
[0052](decisions/0052-apply-writes-short-inputs.md) and
[0097](decisions/0097-skill-inputs-are-a-choice.md).
Each rule that comes only from 0041 says so.
The rows the owner answered in person say "owner, 2026-12-22".

Every fact about the game's files is from
[format.md](../docs/research/ui-file/format.md) and
[edit-experiments.md](../docs/research/ui-file/edit-experiments.md). What was
never tried in the game is listed under "Unverified".

## What is built

The rules of the files, as functions that take the text of a file and give
the new text; the write; and the Apply layout dialog of the Library and of
the combo and layout page
([app-screens.md](app-screens.md), "Applying a layout"); and Import my
keybinds on the Layout tab ([app-screens.md](app-screens.md), "Import my
keybinds"), which only reads.

| Module | Does |
|---|---|
| `src/data/applyLayout.ts` | the new text of each file from the user's choices; what the dialog can offer; by hand, checking a picked file and downloading the changed ones |
| `src/data/applying.ts` | what both places that apply a layout give the dialog: the write, or the changed copies |
| `src/data/gameWrite.ts` | the only code that writes a game file: the copy, the write, reading back |
| `src/data/gameFolder.ts` | `readGame` and `applyToGame`: finds the files in the connected folder and runs the write. The folder's handle never leaves this module |
| `src/data/gameFileText.ts` | a file as text with one character for each byte; finding a block and an entry; changing one attribute |
| `src/data/accountFile.ts` | reading the screen, checking the account file, writing positions |
| `src/data/characterFile.ts` | checking a character's file, writing its cooldown slots, quick slots and keys, reading its keys |
| `src/data/skillNumbers.ts` | the number the game's files know a skill by |
| `src/data/importKeys.ts` | Import my keybinds: the keys of a character's file or the reason it is refused, and the layout with those keys. It writes no file |

The five modules of the rules take no folder and write no file. Each
function that changes a file gives the new text, or the reason it refuses.

A game file is written only by `applyToGame`, which only the Apply layout
button of the dialog calls, after the tick box "Black Desert is closed" and
after the copy is read back. Nothing else in the game's folder is written
outside `bdo-combo-data`.

## What is written where

| Choice of the user | File | What changes |
|---|---|---|
| always | `UserCache\<account>\gamevariable.xml` | the 40 slot entries of General or of one preset |
| Update the cooldown slots | the character's `gameVariable.xml` | the `SkillCoolTimeSlot` line of all 20 cooldown slots: the layout's skill, or empty for a slot the layout gives none; and the note (`SkillCoolTimeMemo` line) of an emptied slot's skill is deleted (owner, 2026-12-22) |
| Show skill inputs in-game, only with the choice above | the same file | the note of each skill in a cooldown slot that has a text (0097) |
| Update the quick slots and their keys | the same file | the `QuickSlotData` line of each quick slot the layout gives a skill, and the `ShortcutKey_Action_Key` line of each quick slot that has a key in the layout |

Nothing else is written: not the `.bdcp` pack, not `GameOption.txt` (decision
0002, point 3).

| The user picks | Block | Entries |
|---|---|---|
| General | `UIData` | `UIData` |
| Preset 1 | `UISettingPreset` | `UISettingPreset0` |
| Preset 2 | `UISettingPreset` | `UISettingPreset1` |
| Preset 3 | `UISettingPreset` | `UISettingPreset2` |

## Bytes

- A file is read as bytes, one character for each byte, and written back the
  same way (`fromBytes`, `toBytes`). Never as UTF-8, and never through an XML
  parser: the files have no root element.
- A change replaces the value of an attribute in its line, or one whole line
  of a quick slot. Every other byte stays: CRLF, tabs, the order of the
  attributes, the lines of every other block.
- The only entries added or removed are notes of cooldown slots ("The
  skills of the slots"); every other write keeps the number of lines.

## Checks before a write

The app writes only into a block it knows. Each write checks its own blocks
and refuses with the reason.

| File | Block | Version | Needed for |
|---|---|---|---|
| account | `UIData` | 2 | positions, of General or a preset |
| account | `UISettingPreset` | 1 | positions, of General or a preset |
| character | `SkillCoolTimeSlot` | 2 | cooldown slots |
| character | `SkillCoolTimeMemo` | 1 | cooldown slots: the notes |
| character | `QuickSlotData` | 3 | quick slots |
| character | `ShortcutKey` | 15 | keys, and reading the keys |

| Found | Reason given |
|---|---|
| no such block | "The file has no ShortcutKey block." |
| the block twice or more | "The file has 2 UIData blocks." |
| another version | "The UIData block is of version 3. The app knows only version 2." |
| an entry of the 40 is missing, or is there twice | "The file has no entry for Q11 (Index 110) in Preset 1." |
| an entry has no attribute the write needs | "The entry of C1 (Index 128) in General has no PosX." |
| a slot's box would not be whole on the screen | "Q3 would not be whole on the screen." (decision 0002, point 7) |
| the same skill in two cooldown slots | "The layout has the same skill in two cooldown slots." (decision 0012, point 6) |
| a skill with no number | "The app does not know the game's number of Ghost Step." |
| with the cooldown slots: one of the 20 `SkillCoolTimeSlot` lines, `SlotNo` 0 to 19, is missing or is there twice, also one the layout does not use | "The file has no line for C7 (SlotNo 6)." |
| with the cooldown slots: such a line has no `SkillNo` | "The line of C7 (SlotNo 6) has no SkillNo." |
| with the skill inputs: two notes under the number of a text | "The file has 2 notes for one skill (SkillNo 958)." |
| a slot number the game does not have: a cooldown slot outside 0 to 19, a quick slot outside 1 to 20 | "The layout has a quick slot (number 21) the game does not have." |
| the same slot twice in the layout | "The layout has Q3 twice." |
| a skill with `quickslot: false` in a quick slot | "Heart Aiming cannot go in a quick slot." A skill number of a class with no data has no such field and is allowed |
| two quick slots with the same key in `keys` (8 and ALT + 8 are two keys) | "Q3 and Q5 have the same key." |
| a key for a quick slot outside 1 to 20, or one not written as a plain number ("01") | "The layout has a key for a quick slot (number 21) the game does not have." |
| the width or height is not a whole number above 0, or the scale is not above 0 | "The size of the screen is not known." |
| a key the game does not let a quick slot have | "Q7 has a key the game does not accept." |

A `ShortcutKey` block of version 14 is refused, for writing keys and for
reading them (0041, row 17). The cooldown slots and quick slots of such a
file can still be written: they are other blocks.

When a write refuses, it gives no text, so nothing of that file is written.

## Positions

`applyPositions(text, layout, { target, spacing, screen })` in
`accountFile.ts`.

### Which entry is which slot

| Slot | `Index` |
|---|---|
| cooldown slot, `SlotNo` 0 to 9 (C1 to C10) | 128 + `SlotNo` |
| cooldown slot, `SlotNo` 10 to 19 (C11 to C20) | 138 + `SlotNo` |
| quick slot 1 (`Key` 0) | 100 |
| quick slot 2 to 10 (`Key` 1 to 9) | 90 + `Key` |
| quick slot 11 (`Key` 10) | 110 |
| quick slot 12 to 20 (`Key` 11 to 19) | 90 + `Key` |

### Which slots are shown

| Slot | Written |
|---|---|
| has a skill and a place in the layout | `IsShow="true"`, `PendingType`, `PosX`, `PosY`, `RelativePosX`, `RelativePosY` |
| has a skill and no place ([saved-data.md](saved-data.md), "Slots with no place") | `IsShow="false"` only. Its skill is written into the character's file like the others, when the choice of its kind is on |
| has no skill yet, or is not in the layout | `IsShow="false"` only; its place stays as it was (decision 0014, point 1) |

### Where a slot is

`W`, `H`: the screen in px. `u`: the interface scale, 1 for 100%. `dx`, `dy`:
the icon's place in the layout ([research-data-files.md](research-data-files.md)).

| Quantity | Formula |
|---|---|
| The icon from the screen centre, with spacing | `x = dx × (1 + s) + 25 × s`, the same for `y` with the rows' `s` ([app-screens.md](app-screens.md), "Spacing and the grid") |
| The box of a cooldown slot | 50 × 50, at the icon |
| The box of a quick slot | 50 × 65: its key is in the 15 px above the icon |
| `left` | `W / 2 + x × u`, rounded to a whole px |
| `top` | `H / 2 + (y − 15) × u` for a quick slot, `H / 2 + y × u` for a cooldown slot, rounded |
| width, height of the box | 50 × `u`, and 50 × `u` or 65 × `u` |
| `RelativePosX` | `(left + width / 2) / W` |
| `RelativePosY` | `(top + height / 2) / (H + 1)` |

| | General | A preset |
|---|---|---|
| `PendingType` | `Left` when `RelativePosX` < 0.5, else `Right`; `Top` when `RelativePosY` < 0.5, else `Bottom` | always `LeftTop` |
| `PosX` | `left` for `Left`, `W − left` for `Right` | `left` |
| `PosY` | `top` for `Top`, `H − top` for `Bottom` | `top` |
| Digits of the relative values | 10 | 6 |

A relative value is written as a 32-bit number with that many digits and no
zeros at the end. With 64 bits the last digits of the worked example come out
wrong (0.6078488372). The 32 bits are from
`scripts/research/bdo-layout-manager.src.html` (`f32`) and
`scripts/research/ui_write_general.py`; the game kept such values as written
(`edit-experiments.md`, follow-up of 2026-12-14).

### Worked examples

Screen 3440 × 1440, scale 1, spacing 0% unless said. The first is the worked
example of `format.md`.

| Slot | `dx`, `dy` | Target | Entry | Written |
|---|---|---|---|---|
| C1 (`SlotNo` 0) | 346, −259 | General | `UIData Index="128"` | `RightTop`, `PosX` 1374, `PosY` 461, `RelativePosX` 0.6078488231, `RelativePosY` 0.3372657895 |
| the same | | Preset 3 | `UISettingPreset2 Index="128"` | `LeftTop`, 2066, 461, 0.607849, 0.337266 |
| Q1 | −500, 100 | Preset 1 | `UISettingPreset0 Index="100"` | `PosX` 1220, `PosY` 805 (720 + 100 − 15) |
| Q11 | 200, −300 | Preset 1 | `UISettingPreset0 Index="110"` | `PosX` 1920, `PosY` 405 |
| C2, columns at 20% | −450, 0 | Preset 1 | `UISettingPreset0 Index="129"` | `PosX` 1185 (1720 − 535) |

## The screen

`readScreen(text)` reads `width`, `height` and `uiScale` from the `key =
value` lines of `GameOption.txt`. With no `uiScale` line the scale is 1, as
the research scripts take it. With no width or height it gives nothing.

Every screen and scale is allowed (0041, row 5). Only 3440 × 1440 at scale
1.00 was tried in the game.

## The skills of the slots

In `characterFile.ts`. `skills` is what `knownNotes` of `ownSkillTexts.ts` gives for the
layout's class and spec: skill number → its `note_no`.

| Function | Line | Written |
|---|---|---|
| `applyCooldownSlots(text, layout, skills)` | `SkillCoolTimeSlot SlotNo="n"` of all 20 cooldown slots | `SkillNo`: the skill's number, or `0` for a slot the layout gives no skill |
| the same | `SkillCoolTimeMemo SkillNo="s"` of a skill taken out of an emptied slot | the line is removed |
| the same | `SkillCoolTimeMemo SkillNo="n"` of each skill in a cooldown slot with a text in the `inputs` it is given; none without the choice "Show skill inputs in-game" | `Memo`: that text, with `?` for a character the game does not know. A line that is not there is added, in the order of `SkillNo` |
| `applyQuickSlots(text, layout, skills)` | `Quick… Key="k"` of each quick slot the layout gives a skill; quick slot n is `Key` n − 1 | `QuickSlotSkillData Key SkillNo SkillLevel="1" Position KeyboardKey [Memo]` |

A slot the layout gives no skill is one the layout does not have, or has
with no skill yet. The positions hide it (decision 0014, point 1). What
happens to its contents was decided by the owner on 2026-12-22 (0041, rows
18 and 20):

| Slot the layout gives no skill | With its choice on | With its choice off |
|---|---|---|
| quick slot | kept exactly as the character has it: a skill, or an item such as a potion | kept |
| cooldown slot | emptied: `SkillNo="0"`, the form of an empty slot in `format.md`. The note of the skill it held is deleted | kept, and only hidden: the character's file is not written (owner, 2026-12-22) |

- The note of a cooldown slot is the text the game shows under it. The game
  keeps it for the skill, not the slot (`format.md`, "Input guide text"). So
  a note is deleted only when its skill is in no cooldown slot after the
  write: a skill the layout puts in another slot keeps its note.
- A note is found only when its `SkillNo` is the number the emptied slot
  held. The game keeps most notes under another, base number
  (`format.md`), which the app does not know; such a note stays in the
  file. It shows nowhere while its skill is in no slot.
- A text is written as the picture draws it: "SFT+E" for the input
  "Shift + E", and the user's own note as it was written
  ([0052](decisions/0052-apply-writes-short-inputs.md)). `layoutById` in `savedItems.ts`
  gives the layout with the text of every skill in a cooldown slot: its own,
  else how the combo shown presses it, else its usual input (0097, point 6).
  `applyCooldownSlots` changes only the characters the game does not know:
  `?` for each one outside plain ASCII, and for `"`, `&`, `<`, `>` (0097,
  point 10). For a note the user wrote, the dialog warns (point 8).
- A text is written under the skill's `note_no` of `skill-texts.json`, else its
  own number ([research-data-files.md](research-data-files.md)). A text written
  under the number of the slot shows in the game, which moves it to the base
  number when it closes (`edit-experiments.md`, 2026-12-15 16:46 and 17:16).
- A skill with no text keeps the note the character has. With "Show skill
  inputs in-game" off, every skill in a slot does.
- When the last note is deleted, the block becomes
  `<SkillCoolTimeMemo Version="1"/>`, as the game writes a block with no
  note (`format.md`).
- A quick slot the layout gives a skill replaces what was there, an item
  too.
- `Position`, `KeyboardKey` and `Memo` of a written quick slot's line stay as
  they were. `KeyboardKey` is not the key the player presses (`format.md`).
  The line has a `Memo` only when it had one.

Worked example: the layout has a skill in Q3 and in C1 only. The character
has an item in Q5 (`QuickSlotItemData Key="4" …`), skill 333 in C6, and the
notes `SkillNo="333" Memo="S+F"` and `SkillNo="444" Memo="Q"`. After both
writes the line of `Key="4"` is the same bytes as before, C6 is
`SlotNo="5" SkillNo="0"`, the note of 333 is gone and the note of 444 is
there.

### The number of a skill

`slotSkillNumber(skill, kind, skills)` in `skillNumbers.ts`.

| The slot's `skill` | Number |
|---|---|
| only digits, as every skill of the app ([decision 0071](decisions/0071-ninja-from-the-game-files.md), `proposed`) | that number, as it is |
| anything else, such as a code the app does not know | none: the slot cannot be written (0041, row 2) |

No skill number is typed into `src/`. `skillsWithNoNumber(slots, kind,
skills)` lists the skills of a layout that stop a choice, and
`noNumberText(skill, skills)` gives the reason.

## Keys

The real key of a quick slot is its `ShortcutKey_Action_Key` line in the
character's `ShortcutKey` block.

| Quick slot | `InputType` |
|---|---|
| 1 to 9 | `QuickSlot1` to `QuickSlot9` |
| 10 | `QuickSlot0` |
| 11 to 19 | `QuickSlot11` to `QuickSlot19` |
| 20 | `QuickSlot10` |

`applyKeys(text, keys)`: for each entry of the layout's `keys`
([saved-data.md](saved-data.md), "The keys of quick slots"), `Alt` and
`keyCode` of that slot's line are written. `IgnoreFuncKey` stays.

- A quick slot with no key in the layout keeps the key the character has
  (decision 0014, point 4).
- Another quick slot of the character that has the same key keeps it too
  (0041, row 11).
- With no `keys`, the text comes back as it is, and the block is not checked.

Worked example: `keys` is `{"8": {"keyCode": 56, "alt": true}}`. Only the line
of `QuickSlot8` changes, to `Alt="true"` and `keyCode="56"`.

### Reading the keys

`readQuickSlotKeys(text)` gives the key of each quick slot, 1 to 20, in the
shape of `keys`. A slot with `keyCode` 0 has no entry. It gives nothing when
the file has no `ShortcutKey` block of version 15. A key the game's own
window does not offer is given as it is: what uses the keys decides.

`fileKeys(text)` of `src/data/importKeys.ts` gives the same keys, or the
reason the file is refused: no `ShortcutKey` block, or one of another version
than 15 (0041, row 17). Import my keybinds uses it for a character of the
folder (`gameSlotKeys` of `gameFolder.ts`) and for a file the user picked.
What the import does with the keys is in [app-screens.md](app-screens.md),
"Import my keybinds".

`shortcutLines(text)` is the one reader of the block. `characterKeys` of
`src/data/gameCharacters.ts`, for the key picker, uses it too.

## The write

With the folder connected. `readGame`, `applyToGame` in `gameFolder.ts`, and
`writeGameFiles` in `gameWrite.ts`.

| Step | What happens | When it goes wrong |
|---|---|---|
| 1 | When the dialog opens: every account's `gamevariable.xml` is read and kept, as bytes with its time of change, and the screen is read from `GameOption.txt` | no size in the file: the dialog asks for the screen. The folder cannot be read: the dialog says so and nothing can be applied |
| 2 | When Apply layout is pressed: the character's file is read, if a choice asks for it | no such file, or the character has a file under more than one server folder: refused, nothing written |
| 3 | Every new text is worked out with the functions above | one refuses: nothing is written, and the reason shows |
| 4 | Each file is read again and compared with step 1 or 2, bytes and time of change. A file with nothing to change is compared too | it differs: "The file changed since it was read." Nothing is written |
| 5 | The copies are written and read back (below) | "The copy could not be made." Nothing is written, and the folder of that copy is removed |
| 6 | Each game file is written, the account's first, then read back and compared | the write stops. The message names the file, says whether it was not written ("It is as it was.") or was written and could not be read back as meant ("written, but the app could not check it"), says which file was written before it, and names the folder of the copies |
| 7 | The oldest folders of copies are removed, so that 10 are left. The copy of this write is never removed, whatever its name sorts as: the computer's clock may have been set back | they stay; the write still counts |

- Which account: the character's. With no character, the only account of
  the folder. With several accounts and no character, the one the user
  chose in the dialog; the app never guesses (0041, row 22). `applyToGame`
  refuses with "Choose an account first." when none is given.
- The account's number is in the summary when the folder has more than one,
  in the message after applying, and in the name of the account file's copy.
- One write runs at a time, in every tab of the browser (a lock), and the
  folder of its copies is always a new one. So a copy that fails only ever
  removes a folder that this write made.
- A file whose new text is the same as its old one is not written and gets
  no copy. With nothing to write at all, the dialog says so, and with a
  choice off it also says what was not compared
  ([app-screens.md](app-screens.md), "Applying a layout").
- After each press of Apply layout, whatever came of it, the files are read
  anew for the next one.
- A browser writes a file through a temporary one and puts it in place when
  it is complete, so a write that fails part way leaves the old file.

### The copy before a write

The app copies each game file before it writes it (decision 0002, point 4).
Where the copy goes is from 0041, row 8, which adds to decision 0033,
point 2:

| Rule | Value |
|---|---|
| Where | `bdo-combo-data\game-backups\<date and time>\`, such as `2026-12-22 21-14-05`, in the computer's own time. A second later when that folder is there |
| What | each game file about to be written, as it was read in step 1 or 2, with what it is and its number in front of its own name: `account 1000001 gamevariable.xml`, `character 2000001 gameVariable.xml` |
| When | before the game file is written; read back and compared first |
| Kept | the newest 10 folders, the one of this write always among them. Any folder inside `game-backups` named as a date and time counts as a copy, and can be removed with the oldest; a folder with another name is never removed |

The app has no way to put a copy back (0041, row 9). The message after
applying names the folder; the user copies the file back by hand, under its
own name, without what is in front. The message for a file that was written
and could not be checked says which copy goes back where.

## By hand

Without the folder (decision 0033, point 5). `checkPicked` and
`changePicked` in `applyLayout.ts`.

| Step | What happens |
|---|---|
| 1 | The user picks their own `gamevariable.xml`, and the character's `gameVariable.xml` when a choice asks for it. Each is read in the browser, as bytes |
| 2 | A picked file must be named `gamevariable.xml`, in any case: the download and the steps use its name, so `gamevariable (1).xml` is refused with "Choose the file named gamevariable.xml. This one is named gamevariable (1).xml." The other option, always the game's own name whatever was picked, would hide that the user may have picked a wrong file |
| 3 | A picked file is checked at once: the account's for its two blocks, the character's for the blocks its choices write (`ShortcutKey` only when the layout has keys). A file that fails cannot be used |
| 4 | "Prepare the files" works out the new texts with the same functions as the write. One that refuses shows the reason, and no file can be downloaded. A picked file that can no longer be read: "The file could not be read. Choose it again." |
| 5 | Nothing is downloaded yet. The dialog shows the steps: close the game, keep a copy of your own files, then one step for each file, then start the game |
| 6 | Each file has its own button in its own step, named for what it is. Pressing it downloads that changed text, as bytes, under the picked file's own name. The step says where that file goes, and to give the download its right name first when the browser gave it another, such as one with "(1)" |

Nothing is written to the disk by the app, and no script is downloaded. The
two files have the same name but for one capital letter, and an older
download can have the name already, so a browser can add "(1)" to either.
That is why each file has its own button and its own step: the user tells
them apart by the button and the folder, never by "(1)". The app says
nothing about a download having happened: a browser can block one, and a
page cannot know. `changePicked` works the texts out and downloads nothing;
`checkPicked` results that come back out of order are dropped.

## Unverified

None of this was tried in the game. The app has written only made-up files:
in its tests, on the browser's private folder, and by hand once on the same
kind of folder (2026-12-22). The owner tries it on a copy of the game's
folder first.

The dialog does not say the first and third rows any more (owner,
2026-12-22); they stay facts here.

| What | Known |
|---|---|
| A preset written with the game closed | not tried (decision 0002) |
| A cooldown slot that holds a skill, written `SkillNo="0"` | `SkillNo="0"` is how the files show an empty slot (`format.md`, observed). Writing it over a skill was never tried: both research tools write only the layout's own slots |
| A note (`SkillCoolTimeMemo` line) removed from the file | not tried. The research only added notes and changed them (`edit-experiments.md`, 2026-12-15) |
| A block whose notes are all removed, written `<SkillCoolTimeMemo Version="1"/>` | that form is observed on characters with no note; writing it was not tried |
| A note is matched by its number only | when an emptied slot holds another number of a skill the layout still has in a slot, such as another rank, and a note is kept under that number, that note is deleted though the skill is still placed. Whether the game ever has two numbers of one skill this way is not known |
| The note of an emptied slot whose skill has another base number | not found, so not deleted. How to find the base number without the game is not known (`format.md`) |
| A new text for a skill whose base number is not known (no `note_no`, and the game uses another number than its own), when the character already has a note for it | both notes are in the file until the game closes. Which one the game shows and keeps is not known. After the game moved the note, applying the same layout writes it again |
| `UISettingPreset0`, `1`, `2` as Preset 1, 2, 3 | confirmed on the owner's file, 2026-12-23 (`format.md`, "Which preset is which"); writing one was not tried in the game |
| A screen other than 3440 × 1440, or a scale other than 1.00 | the rule was fitted on one screen and one scale. How the scale changes a box is taken from the research layout manager |
| Quick slots 11 to 20: `Index` 110 and 101 to 109, `QuickSlot10` to `QuickSlot19` | fitted by the order of the lines; not confirmed in game |
| A quick slot that holds something else than a skill, and gets a skill from the layout | only `QuickEmpty` and `QuickSlotSkillData` are in `format.md`. The app keeps `Position`, `KeyboardKey` and `Memo` of any `Quick…` line, and refuses a line without the first two |
| A skill number with no tooltip data, in a quick slot | the app does not know whether the game allows it there, and lets the user choose it ([decision 0042](decisions/0042-skills-in-a-layout-of-any-class.md), row 3). What the game does with a skill it does not allow there is not known |
| The numbers of Ankle Cutter (3112), Ghost Step (920) and Alert Stance (6797) | from the game's skill table; not seen written into a slot by the game yet ([quickslot-skills.md](../docs/research/ninja-succession/quickslot-skills.md), "The number written into a slot") |
| A tab that dies in the middle of a write | Chromium writes through a temporary file beside the target, `gamevariable.xml.crswap`, and can leave it there. Whether the game minds such a file in its folder is not known. The game file itself is then as it was |
| Whether the game reads `Pos*`, `RelativePos*` or both | open in `format.md`; the app writes both, in step |

## Open questions

Each has the default taken, from
[decision 0041](decisions/0041-applying-a-layout-and-importing-keys.md).
The owner accepted that record on 2026-12-22 without speaking of most of
these.

- Notes are only partly deleted. The note of an emptied cooldown slot is
  deleted only where the game keeps it under the slot's own skill number;
  one kept under a base number is not found and stays in the file. The
  owner, 2026-12-22: "No problem for now, record it so we don't forget
  about it". The way to fix it: `skill-texts.json` now has the base numbers
  (`note_no`); delete the notes under them too. A class with no such numbers keeps the limit.
- A cooldown slot the layout gives another skill keeps the note of the
  skill it held before. The other option deletes that note too.
- The open questions of Import my keybinds are in
  [app-screens.md](app-screens.md), "Open questions".
- Which account is chosen at the start, with several accounts and no
  character. Default: none; the accounts of the item's own characters are
  only listed first (row 22). The other option preselects that account.
- A character with a settings file under more than one server folder.
  Default: refused, nothing is written (row 23). The other option writes
  each of them.
- A layout with no skill in any slot can be applied: it hides all 40 slots.
  Default: allowed, and the summary says "the 0 with a skill are shown, the
  other 40 hidden". The other option makes its button "not available".
- By hand there is no tick box: the steps say to close the game first
  (row 24). The other option asks for the tick before Download too.
- The time of a file is compared as well as its bytes, so a file the game
  wrote again with the same bytes is refused. The other option compares
  only the bytes.
- Does the game read a preset written with the game closed? Default: presets
  are offered (row 6).
- One key on two quick slots. When the layout gives quick slot 3 the key the
  character has on quick slot 5, and quick slot 5 has no key in the layout,
  both lines have the key after the write. Which one the game then fires is
  not known. Default: both are kept (row 11).
- Putting a copy of a game file back. Default: the app has no way to; the
  user copies the file back by hand (row 9).
- How long a note can be. Some usual inputs are sentences of 100 characters
  or more; the longest note tried in the game is `W+LMB+RMB`. Default: they
  are written whole for now (owner, 2027-01-01).
- A `ShortcutKey` block of version 14. Default: refused (row 17).
- The terms of service (decision 0002) are still not settled.
