# 0041: How a layout is applied to the game, and how keys are imported

Status: accepted
Date: 2026-12-22
Decided by: project owner, 2026-12-22 (written by an agent while the owner
was away; the owner then answered some rows, which say so, and accepted the
record)

## Context

Decisions [0002](0002-ui-layout-editing.md), [0005](0005-saved-ui-designs.md),
[0012](0012-library-save-and-apply.md),
[0014](0014-user-can-change-quickslot-keybinds.md),
[0033](0033-game-folder-from-the-browser.md) and
[0037](0037-quick-slot-keys.md) say that the app applies a layout and imports
keys. They leave open the choices below. The work was planned and started
while the owner was away, so nobody answered questions. Each choice was taken
as a default, and this record holds them, with the other option, for the
owner to judge. The rules built on them are in
[applying-a-layout.md](../applying-a-layout.md).

## Decision

Each row was taken as a default while the work was done. The owner accepted
the record on 2026-12-22, with the rows that say "decided by the owner"
changed as the owner asked.

| No. | Topic | Default |
|---|---|---|
| 1 | The game's number of a skill | A field of `combos.json`, `skills`: `no`, the number written in a cooldown slot, and `quick_no`, the one written in a quick slot when it differs. Taken from `scripts/research/ui_write_slots.py`. `research_data.py` checks that every skill a ready-made layout uses has one. A step that is a skill number already ([decision 0027](0027-combos-and-layouts-without-skill-data.md)) is written as it is |
| 2 | A slot whose skill has no number | The two "Overwrite" choices (row 35) are "not available", with the reason under them: "The app does not know the game's number of Ghost Step." Positions can still be applied |
| 3 | The spacing that is written | The dialog has Rows and Columns steppers, 0% to 100% in steps of 5%. They start on what the layout view of the page had last in this tab, else 0%. Positions are written with that spacing |
| 4 | The screen | With the folder: `width`, `height` and `uiScale` of `GameOption.txt`, shown as text. By hand: three fields, which start on the browser's screen (`screen.width` and `height` times `devicePixelRatio`) and 100% |
| 5 | Only 3440 x 1440 at scale 1.00 was tried in the game | Every screen is allowed. The dialog says nothing about it (decided by the owner, 2026-12-22; the first version showed the line "Only 3440 x 1440 at 100% was tried in the game."). The fact stays in [applying-a-layout.md](../applying-a-layout.md), "Unverified" |
| 6 | Presets | General, Preset 1, 2 and 3 are offered, with `UISettingPreset0` as Preset 1. The dialog says nothing about it (decided by the owner, 2026-12-22; the first version showed the line "Writing a preset was not tried in the game yet."). The fact stays in `applying-a-layout.md`, "Unverified" |
| 7 | "The game is closed" (decision 0033, point 4) | A tick box, "Black Desert is closed", not ticked at the start. Apply layout is "not available" until it is ticked. Under it: "The game must be closed. While it is open, the new layout does not show, and the game writes its own settings over this change when it closes." (text asked for by the owner, 2026-12-22) |
| 8 | The copy before a write (decision 0002, point 4) | `bdo-combo-data\game-backups\<date and time>\`, with each game file about to be written, under its own name with `account` or `character` and its number in front. Read back and compared before the game file is written. The newest 10 folders are kept, the one of the write always among them. This adds to point 2 of decision 0033, which names only saved items and snapshots inside `bdo-combo-data`; it does not rewrite it |
| 9 | Putting a copy back | Not built. The message after applying names the folder of the copy |
| 10 | The input guide (`SkillCoolTimeMemo`), the notes under the cooldown slots | No note is written or changed. A note is only deleted, for an emptied cooldown slot (row 20) |
| 11 | Which keys are written (decision 0014, point 4) | Only those of the layout's `keys`, and only with "Overwrite the quick slots and their keys" (row 35). A quick slot of the layout with no key keeps the key the character has. Another quick slot of the character that has the same key keeps it too |
| 12 | Quick slots 11 to 20 | Written and read as [format.md](../../docs/research/ui-file/format.md) fits them; marked `unverified` |
| 13 | The character | Decided by the owner, 2026-12-22. One is picked ([decision 0034](0034-saved-once-for-several-characters.md)) from every character, listed as the other fields that select a character list them (the groups of the key picker), also when the layout is assigned to one or several characters. None is chosen at the start, unless there is a single valid one: exactly one character that has, for sure, the class and spec of the layout (the owner, asked on 2026-12-22 whether the class alone is enough: "Class and spec"). A character whose class the app is not sure of is never chosen for the user. Asked only when a contents choice is on. With no character at all, those choices are "not available". By hand, the file the user picks is the character |
| 14 | By hand | The same dialog. In place of the folder: "Choose your gamevariable.xml", and with an "Overwrite" choice (row 35), "Choose the character's gameVariable.xml". The app checks each file and says what is wrong. "Download" gives each changed file under its own name, then the steps of decision 0033, point 5, with where each file goes |
| 15 | Import my keybinds without the folder | "Choose the character's gameVariable.xml": the app reads the keys from the file and writes nothing |
| 16 | Import my keybinds while the layout is locked | The button shows only while the layout is unlocked. The import changes the layout; Save changes saves it |
| 17 | A `ShortcutKey` block of version 14 | Refused, for writing keys and for the import, as the key picker refuses it today |
| 18 | A layout with a slot that has no skill | The slot is hidden (`IsShow="false"`). Its contents follow row 20 (decided by the owner, 2026-12-22) |
| 19 | What Connect folder says | Changed to say that a game file is written only when the user applies a layout, after a copy |
| 20 | A slot of the character that the layout gives no skill, with its contents choice on | Decided by the owner, 2026-12-22. A quick slot is not altered: it keeps its skill or item, such as a potion. A cooldown slot is hidden, reset to empty, and its note is deleted; with the cooldown choice off it is only hidden, because the character's file is not written (the owner, 2026-12-22: "Fine"). How the files say that, and what of it was never tried in the game: `applying-a-layout.md`, "The skills of the slots" |
| 21 | Ankle Cutter, Ghost Step and Alert Stance | No number in `combos.json`. The research has a BDO Codex id for each (3112, 920, 6797), but none was ever written into a slot, and `ui_write_slots.py` has none |
| 22 | The account whose layout is written | With a character chosen, that character's account. Else the only account of the folder. With more than one account and no character, the dialog asks: a field lists the account numbers, those of the item's own characters first, with nothing chosen, and Apply layout is "not available" until one is chosen. The account's number is in the summary when there is more than one, in the message after applying, and in the name of the copy (`<account> gamevariable.xml`). Changed in review on 2026-12-22: the first version wrote the account played last |
| 23 | A character with a settings file under more than one server folder | Refused: "This character has 2 files in the game's folder. The app writes only when there is one." |
| 24 | By hand, the tick box of row 7 | None: the app writes nothing by hand. The steps start with "Close Black Desert." Each changed file is downloaded from its own button, in the step that says where it goes |
| 25 | When the files are read | The account files when the dialog opens, the character's when Apply layout is pressed. A write refuses when a file's bytes or time of change differ from what was read |
| 26 | `GameOption.txt` is missing or has no size | The dialog asks for the screen with the three fields of row 4 |
| 27 | Where the result shows | Applied: the dialog closes and a message above the Library's cards says what was applied and where the copies are. Not applied: a message in the dialog, which stays open |
| 28 | Which quick slots Import my keybinds covers | Every quick slot on the layout, with or without a skill. A quick slot that is not on the layout gets no key |
| 29 | A key the import leaves out: one a quick slot cannot have in the app, as the key picker refuses it | The slot ends with no key, and the dialog says which key was left out and why |
| 30 | The same key on two quick slots of the character, which row 11 can cause | The lower slot takes it. The higher one ends with no key, and the dialog says so |
| 31 | The character Import my keybinds starts on | The one the key picker showed last, while the folder has it; else the first of the list. The choice made in the import is not kept |
| 32 | Connecting the folder from Import my keybinds | Offered under the file button, as in the key picker: Connect folder, Allow access or Try again |
| 33 | Import my keybinds, a character with a settings file under more than one server folder | The first file found is read, as the key picker does |
| 34 | Which characters Import my keybinds lists. Point 5 of [decision 0037](0037-quick-slot-keys.md) lets a character with no name or no known class be picked in the key picker only | The same list as the key picker: every character of the folder, those with no name or no known class too, in the same groups |
| 35 | The labels of the two choices | "Overwrite the cooldown slots on my character" and "Overwrite the quick slots and their keys", with no "Also" in front (decided by the owner, 2026-12-22) |

Rows 1 to 19 were chosen when the work was planned, and rows 20 and 21 while
the rules of the files were built. Rows 22 to 27 were chosen while the dialog
and the write were built. Rows 18 and 20 were changed in review on
2026-12-22: the first version emptied such slots, which lost the user's
skills and items; the second kept every one. The owner then decided them,
on 2026-12-22: quick slots kept, cooldown slots emptied. Rows 28 to 33 were
chosen while Import my keybinds was built, and row 34 in its review. Row 35
is the owner's, 2026-12-22.

## Alternatives considered

| No. | Other option, and why it is not the default |
|---|---|
| 1 | A table in `src/`: breaks "no skill number typed into `src/`" |
| 2 | Skip that slot and say nothing: the user would find a wrong slot in the game |
| 3 | Always 0%: the icons then touch in the game, whatever spacing the user saw in the app. Or save the spacing with the layout: a change of the saved shape |
| 4 | Ask for `GameOption.txt` as a third file: one more file for three numbers |
| 5 | Refuse every other screen: almost nobody could apply a layout |
| 6 | Offer only General until a preset is tried: the user could not keep the layout in use (decision 0005) |
| 7 | A second dialog that asks: one more step for each apply |
| 8 | `Black Desert\LayoutBackups`, as the research layout manager: a second folder of the app in the game's folder |
| 9 | A list in Backups, with Restore: more to build before anything can be applied |
| 10 | Write it for the skills whose base number is known: the number that keys a memo is not known for most skills (`format.md`) |
| 11 | Take the key off the other quick slot: decision 0014, point 4, says every other quick slot keeps its key. Then the game has one key on two quick slots |
| 12 | Refuse a key on quick slots 11 to 20: a layout with more than 10 quick slots could not get its keys |
| 13 | Only the characters of the layout's class, the item's own first and the first one chosen at the start (the first version): the owner chose to list all, and to choose none for the user unless one alone fits |
| 14 | A page of its own: a second place to keep the same choices |
| 15 | Not available without the folder: Firefox and Safari users could never import |
| 16 | Unlock on import: a ready-made layout would be copied without the user asking |
| 17 | Treat it as version 15: its lines look the same, but nothing was tried on it |
| 18 | See row 20 |
| 19 | Leave it: the text would say something the app no longer does |
| 20 | Empty the quick slots too (`QuickEmpty`): a potion in a quick slot the layout does not use would be gone. Or keep the cooldown slots as well: the owner chose to empty them |
| 21 | Take the BDO Codex ids: the other numbers are Codex ids too, but each of those was seen in a slot or written into one |
| 22 | The account whose file changed last, which is the one played last: a guess the user never sees, into the wrong account's layouts when it is wrong |
| 23 | Write each of the files: the app would change a file it cannot tell the use of |
| 24 | The same tick box before Download: the download changes nothing by itself |
| 25 | Read everything when Apply layout is pressed: the check would only cover a moment. Or compare the bytes only: a file the game wrote again with the same bytes would pass |
| 26 | Not available without the size: the layout could not be applied with the folder connected |
| 27 | A message in the dialog with a Close button: the dialog would stay over the page after its work is done |
| 28 | Only the quick slots with a skill: the key picker sets a key on a slot with no skill yet, so the import would treat the two kinds of slot differently |
| 29 | Keep the key the layout had: the table would show a key the character does not have there, in an import that replaces the keys |
| 30 | Give the key to neither slot: the user would lose a key they do use. Or to the higher slot: no reason to prefer it |
| 31 | No character chosen at the start: one more step each time, and the table shows what would change before anything does |
| 32 | Only the file button: the user would have to close the dialog and go to the Library to connect |
| 33 | Refuse, as a write does (row 23): reading changes nothing, and the key picker already reads the first one |
| 34 | Only characters with a name and a class, as point 3 of [decision 0033](0033-game-folder-from-the-browser.md) says for every other list: a user who has not opened Characters yet could import from none. The import only reads the keys, and needs neither |

## Consequences

- Nothing here was tried in the game. The owner tries it on a copy of the
  game's folder first.
- A quick slot the layout does not use keeps its skill or item (row 20).
  It is hidden, but its key can still fire it.
- A cooldown slot the layout does not use loses its skill and its note
  when the cooldown slots are overwritten (row 20). The copy of the file
  (row 8) has them. A note the game keeps under another number than the
  slot's skill is not found, and stays.
- After a write the character can have one key on two quick slots (row 11).
- [saved-data.md](../saved-data.md), "Where it is kept", gets the folder of
  row 8. [research-data-files.md](../research-data-files.md) gets the fields
  of row 1.
- When the owner accepts or changes a row, `applying-a-layout.md` and the
  code that follows it change in the same piece of work.
- Mock 8 is drawn again with the tick box of row 7 (decision 0033).
