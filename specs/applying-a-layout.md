# Applying a layout

Status: draft
Last updated: 2026-12-22

How a saved layout is put into the game's settings files, and how the quick
slot keys of a character are read. From decisions
[0002](decisions/0002-ui-layout-editing.md),
[0005](decisions/0005-saved-ui-designs.md),
[0012](decisions/0012-library-save-and-apply.md),
[0014](decisions/0014-user-can-change-quickslot-keybinds.md),
[0033](decisions/0033-game-folder-from-the-browser.md) and
[0037](decisions/0037-quick-slot-keys.md), which are accepted, and from
[0041](decisions/0041-applying-a-layout-and-importing-keys.md), which is
`proposed`: the owner was away when this was written. Each rule that comes
only from 0041 says so.

Every fact about the game's files is from
[format.md](../docs/research/ui-file/format.md) and
[edit-experiments.md](../docs/research/ui-file/edit-experiments.md). What was
never tried in the game is listed under "Unverified".

## What is built

The rules of the files, as functions that take the text of a file and give
the new text. The app has no screen that uses them yet, and writes no game
file.

| Module | Does |
|---|---|
| `src/data/gameFileText.ts` | a file as text with one character for each byte; finding a block and an entry; changing one attribute |
| `src/data/accountFile.ts` | reading the screen, checking the account file, writing positions |
| `src/data/characterFile.ts` | checking a character's file, writing its cooldown slots, quick slots and keys, reading its keys |
| `src/data/skillNumbers.ts` | the number the game's files know a skill by |

No function takes a folder or writes a file. Each one that changes a file
gives the new text, or the reason it refuses.

## What is written where

| Choice of the user | File | What changes |
|---|---|---|
| always | `UserCache\<account>\gamevariable.xml` | the 40 slot entries of General or of one preset |
| Also overwrite the cooldown slots | the character's `gameVariable.xml` | the `SkillCoolTimeSlot` line of each cooldown slot the layout gives a skill |
| Also overwrite the quick slots and their keys | the same file | the `QuickSlotData` line of each quick slot the layout gives a skill, and the `ShortcutKey_Action_Key` line of each quick slot that has a key in the layout |

Nothing else is written: not `SkillCoolTimeMemo` (the input guide), not the
`.bdcp` pack, not `GameOption.txt` (0041, row 10; decision 0002, point 3).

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
- The number of lines never changes. No entry is added and none is removed.

## Checks before a write

The app writes only into a block it knows. Each write checks its own blocks
and refuses with the reason.

| File | Block | Version | Needed for |
|---|---|---|---|
| account | `UIData` | 2 | positions, of General or a preset |
| account | `UISettingPreset` | 1 | positions, of General or a preset |
| character | `SkillCoolTimeSlot` | 2 | cooldown slots |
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
| a slot number the game does not have: a cooldown slot outside 0 to 19, a quick slot outside 1 to 20 | "The layout has a quick slot (number 21) the game does not have." |
| the same slot twice in the layout | "The layout has Q3 twice." |
| a skill with `quickslot: false` in a quick slot | "Heart Aiming cannot go in a quick slot." A skill number of a class with no data has no such field and is allowed |
| two quick slots with the same key in `keys` (8 and ALT + 8 are two keys) | "Q3 and Q5 have the same key." |
| a key for a quick slot outside 1 to 20 | "The layout has a key for a quick slot (number 21) the game does not have." |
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
| has a skill in the layout | `IsShow="true"`, `PendingType`, `PosX`, `PosY`, `RelativePosX`, `RelativePosY` |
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

In `characterFile.ts`. `skills` is the `skills` of the layout's `combos.json`.

| Function | Line | Written |
|---|---|---|
| `applyCooldownSlots(text, layout, skills)` | `SkillCoolTimeSlot SlotNo="n"` of each cooldown slot the layout gives a skill | `SkillNo`: the skill's number |
| `applyQuickSlots(text, layout, skills)` | `Quick… Key="k"` of each quick slot the layout gives a skill; quick slot n is `Key` n − 1 | `QuickSlotSkillData Key SkillNo SkillLevel="1" Position KeyboardKey [Memo]` |

- Only the slots the layout gives a skill are written. A slot the layout
  does not have, and one it has with no skill yet, keeps what the character
  has in it: a skill, or an item of a quick slot. The positions hide such a
  slot (decision 0014, point 1), and a write changes only what it means to
  change (decision 0002, point 5; 0041, rows 18 and 20).
- `Position`, `KeyboardKey` and `Memo` of a written quick slot's line stay as
  they were. `KeyboardKey` is not the key the player presses (`format.md`).
  The line has a `Memo` only when it had one.

Worked example: the layout has a skill in Q3 only, and the character has an
item in Q5 (`QuickSlotItemData Key="4" …`) and skill 333 in C6. After both
writes the line of `Key="4"` and the line `SlotNo="5" SkillNo="333"` are the
same bytes as before.

### The number of a skill

`slotSkillNumber(skill, kind, skills)` in `skillNumbers.ts`.

| The slot's `skill` | Number |
|---|---|
| a code of `combos.json` | its `no`; in a quick slot its `quick_no` when it has one ([research-data-files.md](research-data-files.md)) |
| only digits (a class with no data, [decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md)) | that number, as it is |
| a code with no `no` | none: the slot cannot be written (0041, row 2) |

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

`shortcutLines(text)` is the one reader of the block. `characterKeys` of
`src/data/gameCharacters.ts`, for the key picker, uses it too.

## The copy before a write

The app copies each game file before it writes it (decision 0002, point 4).
Where the copy goes is from 0041, row 8, which adds to decision 0033,
point 2:

| Rule | Value |
|---|---|
| Where | `bdo-combo-data\game-backups\<date and time>\` |
| What | each game file about to be written, with `account` or the character's number in front of its own name |
| When | before the game file is written; read back and compared first |
| Kept | the newest 10 folders |

## Unverified

None of this was tried in the game. The app has written no game file yet.

| What | Known |
|---|---|
| A preset written with the game closed | not tried (decision 0002) |
| `UISettingPreset0`, `1`, `2` as Preset 1, 2, 3 | fitted by the order only (`format.md`) |
| A screen other than 3440 × 1440, or a scale other than 1.00 | the rule was fitted on one screen and one scale. How the scale changes a box is taken from the research layout manager |
| Quick slots 11 to 20: `Index` 110 and 101 to 109, `QuickSlot10` to `QuickSlot19` | fitted by the order of the lines; not confirmed in game |
| A quick slot that holds something else than a skill, and gets a skill from the layout | only `QuickEmpty` and `QuickSlotSkillData` are in `format.md`. The app keeps `Position`, `KeyboardKey` and `Memo` of any `Quick…` line, and refuses a line without the first two |
| The numbers of Ankle Cutter, Ghost Step and Alert Stance | not in `combos.json`: [quickslot-skills.md](../docs/research/ninja-succession/quickslot-skills.md), "The number written into a slot" |
| Whether the game reads `Pos*`, `RelativePos*` or both | open in `format.md`; the app writes both, in step |

## Open questions

Each has the default taken, from
[decision 0041](decisions/0041-applying-a-layout-and-importing-keys.md),
which the owner has not accepted.

- Is all of decision 0041 accepted? Default: built on as written.
- Does the game read a preset written with the game closed, and is
  `UISettingPreset0` Preset 1? Default: presets are offered, with a line that
  says it was not tried (row 6).
- One key on two quick slots. When the layout gives quick slot 3 the key the
  character has on quick slot 5, and quick slot 5 has no key in the layout,
  both lines have the key after the write. Which one the game then fires is
  not known. Default: both are kept (row 11).
- A slot the layout does not use keeps its skill or item on the character.
  It is hidden, but a quick slot's key can still fire it. Default: kept
  (rows 18 and 20). The other option empties it, and loses what the user had
  there.
- Putting a copy of a game file back. Default: the app has no way to; the
  user copies the file back by hand (row 9).
- The input guide (`SkillCoolTimeMemo`). Default: not written (row 10).
- A `ShortcutKey` block of version 14. Default: refused (row 17).
- The terms of service (decision 0002) are still not settled.
