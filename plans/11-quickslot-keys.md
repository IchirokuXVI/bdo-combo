# Plan 11: Quick slot keys

Written: 2026-12-20. This plan is disposable. Durable results go to
`specs/`. Read `AGENTS.md` first, then
[ui-workflow.md](../specs/ui-workflow.md),
[design-standard.md](../specs/design-standard.md),
[app-screens.md](../specs/app-screens.md),
[saved-data.md](../specs/saved-data.md),
[format.md](../docs/research/ui-file/format.md) and decisions
[0002](../specs/decisions/0002-ui-layout-editing.md),
[0014](../specs/decisions/0014-user-can-change-quickslot-keybinds.md),
[0015](../specs/decisions/0015-moving-icons-needs-a-saved-layout.md),
[0033](../specs/decisions/0033-game-folder-from-the-browser.md) and
[0034](../specs/decisions/0034-saved-once-for-several-characters.md).

## Goal

A quick slot shows only its key, at the top of its icon, as in the game. The
user sets that key on a drawn keyboard, which shows the keys already in use by
the layout and, if they select one, by a character.

[Plan 12](12-character-classes.md) comes next: it finds the class of each
character. Until then the groups of Select character use the classes the user
set. Both come before the combo builder. "Import my keybinds" and writing keys to
the game stay in the plan for applying a layout.

When this plan and a spec disagree, the spec wins. Stop and report. The
conflicts known today are in step 2.

## Before starting

| Needed | For |
|---|---|
| Part B of plan 10 (`feat/layout-links`, PR 33) is merged into `main` | part A |
| The owner approved the mocks of step 1 | steps 3 to 8 |
| The owner accepted the decision record of step 2 | steps 3 to 8 |
| Part A is merged into `main` | part B |

If one is missing, stop and ask.

## Rules for this work

- Two branches and two pull requests into `main`, one after the other:

  | Part | Steps | Branch | Title |
  |---|---|---|---|
  | A, the keys | 1 to 6 | `feat/quickslot-keys` | `feat!: add quick slot keys` |
  | B, Select character | 7 and 8 | `feat/select-character` | `feat: show the keys a character uses` |

  The `!` is there because part A changes the shape of saved data. Part A is
  complete without part B: its picker shows the keys in use by the layout.
- Before editing any file, invoke the skills `component-docs` and
  `write-stories`. Extend `LayoutView`, `SlotBox`, `SlotList`, `SelectField`
  and `Dialog` before making anything new.
- The app only reads the game's files here. Nothing in this plan writes them.
- No new package. Never loosen the accessibility check.

## Inputs

### Decided by the owner, 2026-12-20

| Topic | Decision |
|---|---|
| Quick slot | No text below it, only its key, at the top |
| ALT | The app shows it, although the game does not |
| Picker | Like the game's "Set Hotkey" window, with "Not Set", without "Unregistered Key(s)" |
| ALT option | "Use ALT combination", or a similar text, with a disclaimer: the game does not officially support it, and the quick slot in the game will not show ALT |
| Character | "Select character" instead of "Import my keybinds", for now. "No character" is a choice: then red means only the keys of the layout's quick slots |
| Groups in the select | The matching class first, under its name, then "No known class", then "Other classes". Each character shows its class and spec when known |
| A red key | Can be chosen. If another quick slot of the layout uses it, the dialog says which one, and that slot is left with no key. If only the character uses it, a line says what it does there |
| Ready-made layouts | Their keys cannot be set. As with moving icons (decision 0015), the layout must be saved and unlocked |
| A quick slot with no key | Shows its name (Q7) while unlocked, nothing while locked |

### Tested in the game, 2026-12-20

EU, on the owner's Ninja, game closed for each write, by one-off scripts (not
kept). The original keys were put back. Step 2 moves this table to
`docs/research/ui-file/edit-experiments.md`.

| Written to `ShortcutKey_Action_Key` | In game | After a normal exit |
|---|---|---|
| `QuickSlot8`, `Alt="true"`, `keyCode="56"` (8) | ALT + 8 fires it, 8 alone does not. Label: "8" | kept |
| `QuickSlot7`, an added `Shift="true"`, `keyCode="55"` (7) | fires with 7, with or without Shift. Label: "7" | `Shift` removed, key kept |
| `QuickSlot7` on 8 and `QuickSlot8` on ALT + 8 | each fires its own skill | both kept |

- A keyboard line has four attributes: `InputType`, `Alt`, `IgnoreFuncKey`,
  `keyCode`. Nothing for Shift or Ctrl. `IgnoreFuncKey` is `false` everywhere;
  its meaning is `unverified`.
- `keyCode` 0 is no key. The other values seen are Windows virtual key codes:
  49 is 1, 112 is F1, 115 is F4.
- The tenth quick slot is `QuickSlot0`; `QuickSlot10` is read as the 20th
  (`format.md`).
- The game's window shows 8 in red when only ALT + 8 is used. The app does
  not copy that: 8 and ALT + 8 are two different keys.

### The game's "Set Hotkey" window

Read from the owner's screenshots of the Kunoichi and the Ninja. Never commit
them (decision 0025).

| Colour | Means | Keys |
|---|---|---|
| Grey | cannot be assigned | Esc, `~`, `-`, `+`, Backspace, `[`, `]`, `\`, Caps Lock, `;`, `"`, Enter, `,`, `.`, right Shift, both Ctrl, both Windows, both Alt |
| Red | in use | depends on the character |
| White | free | depends on the character |

So the assignable keys are F1 to F12, 1 to 0, the 26 letters, Tab, left Shift,
Space and `/`. On both characters, every assignable key was red or white
exactly as the `ShortcutKey` block of the file says. A grey key can still have
an action: Enter opens the chat.

### The keyboard

Chrome and Edge give the character of each physical key with
`navigator.keyboard.getLayoutMap()`, with no permission; tried on the live app
on 2026-12-20. Firefox and Safari do not have it. It reports the characters,
not the shape of the keyboard, and the layout in use at that moment.

## Part A: the keys

### 1. Mocks

New parts, so they are drawn and approved first (`ui-workflow.md`). Number them
from 54.

| Mock | Shows |
|---|---|
| Quick slots on the layout | keys at the top, no text below; "ALT + 8" on one; locked and unlocked; one with no key; one with its cooldown running; Show skill inputs on |
| Key picker | the keyboard with free, in use and not available keys, Not Set, Select character, the ALT option with its disclaimer, the keyboard choice |
| Picker states | No character; a character selected; a key in use pressed; folder not connected; ALT on |
| Select character | the three groups, a character with no name, one shown as "Ninja/Kunoichi" |

Colour is never the only sign (design standard): a key in use also says what
uses it, on hover, on focus and to screen readers.

A key label can be wider than its icon ("ALT + Space"). Draw the longest one
on a 44 px icon, and two such slots side by side.

### 2. Specs

Write one decision record, `proposed`, and ask the owner to accept it. It holds
the decisions above and these two changes:

| Today | Change |
|---|---|
| Decision 0033, point 3: only characters with a name and a class can be picked elsewhere | Select character lists every character of the folder. Saving an item for a character still needs a name and a class |
| Decision 0014, point 3: Import my keybinds | Stays decided, built later with applying a layout. Until then its place has nothing |

In the same change:

- `app-screens.md`: the texts of quick slots, names on the picture, the key
  column of the list, the picker, and its open question on writing keys (the
  answer is yes).
- `edit-experiments.md` and `format.md`: the tests above and the `Alt`
  attribute. `decision 0014` says writing was not tested; it is not rewritten,
  the new record says it now is.

### 3. The data

- A layout gets an optional `keys`: quick slot number (1 to 20) to
  `{"keyCode": 56, "alt": true}`. `alt` is left out when false. A slot with no
  key has no entry. `keyCode` is the game's, so writing it later needs no
  translation.
- The key belongs to the slot, not to its skill: it stays when the skill
  changes, and goes when the slot is removed.
- Two slots never have the same `keyCode` and `alt`.
- The check of a saved layout refuses a `keyCode` that is not assignable, and
  the ALT combinations of step 5 that are not offered.
- `LayoutSlots` in `src/data/layoutEditing.ts` gets `keys`, so that Save
  changes, Discard and "back to what is saved" cover them.
- Ready-made layouts have no keys. Saving a copy copies them if there are any.
- Update `saved-data.md` and `research-data-files.md`.

### 4. Quick slots on the picture and in the list

- `LayoutView`: the tag of a quick slot moves from the bottom to the top of
  its icon and shows the key ("8", "ALT + 8"). With no key, its name while
  unlocked and nothing while locked.
  Cooldown slots do not change.
- A quick slot never has a text below, also with Show skill inputs on.
- The tag at the top right, "2x", is only for cooldown slots, so the two never
  meet.
- Screen readers hear the slot's name and its key: "Q8, Ghost Claw, ALT + 8".
- `SlotBox`: for a quick slot, the text button becomes the key button
  ("Set key" with none). The box keeps its size.
- `SlotList`: quick slots get the key at the right of the row, as in mock 3,
  a button while unlocked. They have no text of their own any more.
- A text a layout already sets for a skill that is only in quick slots is kept
  and not shown; it shows again if the skill goes to a cooldown slot.

### 5. The picker

- One table in `src/data/` has each key of the drawn keyboard: its physical
  code, its `keyCode`, its label, and whether it can be assigned. The shape is
  always the game's window.
- **Labels:** letters and symbols come from `getLayoutMap()` when there is one,
  else QWERTY. A letter's `keyCode` follows its character (on AZERTY, the key
  beside Tab is A, 65). The number row keeps 48 to 57 on every layout. `/` is
  191 on a US keyboard; its code on others is `unverified`, so on a layout where
  that key types something else it is not available.
- **Choice:** "Keyboard: Automatic, QWERTY, AZERTY, QWERTZ", kept in this
  browser. Automatic says what it found.
- **ALT option:** off at the start, on when the slot has an ALT key. With it on,
  the keys in use are those used together with ALT. F4, Tab, Space and left
  Shift are not available with ALT: Windows uses those combinations to close or
  switch windows, open the window's menu and change the keyboard language.
- **Keyboard use:** the drawn keys are buttons, reached with Tab and the arrow
  keys. Pressing a real key does not choose it, so Escape, Tab and Space keep
  their usual job.
- **Keys in use:** a pure function takes the layout's keys, the slot being set
  and the character's keys, and returns what uses each key.

### 6. Check part A

- `npm run lint`, `npm run build`, `npm test`, `npm run build-storybook` and
  `python scripts/research/research_data.py` pass.
- With the built app, on a saved copy of the Community combo map: set Q7 to 8
  and Q8 to ALT + 8, save, reload. Both are there, at the top of their icons.
- Turn Show skill inputs on: only cooldown slots have a text.

Tests worth adding, each seen to fail first:

| Test | Mistake it catches |
|---|---|
| 8 and ALT + 8 on two slots do not conflict | comparing only `keyCode` |
| On AZERTY, the key beside Tab is 65 | taking the code from the position |

## Part B: Select character

### 7. The character's keys

- `src/data/gameCharacters.ts` reads the `ShortcutKey` block of one character:
  every `ShortcutKey_Action_Key` and `ShortcutKey_UI_Key` with a `keyCode` other
  than 0. Its own quick slots are left out, because the layout's would replace
  them. Controller lines (`_Pad`) are ignored.
- Find the lines by their attributes, not by their position, and accept both
  spellings of the file name, as `childFile` does. A file without the block, or
  with another `Version` than 15, is "could not be read", not "no keys in use".
- The select starts on "No character". The last one selected is kept in this
  browser only.
- Groups and their order:

  | Group | Holds | Order in it |
  |---|---|---|
  | the layout's class, such as "Ninja" | that class, and from plan 12 "X/Y" with that class | the layout's spec, then no known spec, then the other spec; then the game's order |
  | No known class | no class set or found | the game's order |
  | Other classes | the rest | the game's order |

  An empty group is not shown. The class is the one the user set in
  Characters; plan 12 adds what the app finds, and "X/Y" with it. Build the
  groups so that a character can have two classes.
- A character with no name shows its picture and number.
- `SelectField` gets groups with a label. They follow the ARIA listbox pattern:
  `role="group"` named by its label, which the keys skip.
- With no folder connected, only "No character" can be chosen, with the
  button that connects it, as in Characters.
- Action names: the files have names such as `AlchemyStone`. Show the known
  ones in words, and "another action" for the rest; never the raw name.

### 8. Check part B

- The commands of step 6 pass.
- With a copy of the owner's game folder, never the real one, and the Ninja
  selected, on a layout with no keys. Expected from its file as it was on
  2026-12-20, its own quick slot keys left out:

  | Colour | Keys |
  |---|---|
  | Red | F2, F3, F5 to F9, every letter, Tab, left Shift, Space |
  | White | F1, F4, F10 to F12, 0 to 9, `/` |

- With No character, no key is red on that layout.
- Nothing in the copied folder changed, by hash.

Tests worth adding, each seen to fail first:

| Test | Mistake it catches |
|---|---|
| The character's own quick slot keys are not in use | marking the keys the layout replaces |
| A key with `Alt="true"` is in use only with ALT | comparing only `keyCode` |

## Known risks

| Risk | What the plan does |
|---|---|
| The game stops accepting `Alt` after a patch | the disclaimer; writing is not in this plan |
| The browser's layout is not the one used in the game | the keyboard choice |
| ALT + number saves map snapshots in the game (a guide, not tested) | none; the disclaimer says it is not officially supported |

## Out of scope

- Finding the class of a character: plan 12.
- Writing keys to the game, Import my keybinds and Apply layout: the plan for
  applying.
- Controller keys, Shift and Ctrl combinations, mouse buttons.
- Keys of anything that is not a quick slot.

## Done when

Part A:

- [ ] A quick slot shows only its key, at the top, with ALT when it has it.
- [ ] A key can be set, changed and removed, and is saved with the layout.
- [ ] The picker shows the keys in use by the layout's other quick slots.
- [ ] The keyboard's letters follow the user's layout where the browser tells it.

Part B:

- [ ] Every character of the folder can be selected, in its group.
- [ ] The picker shows the keys that character uses, and nothing was written.

Both: every interactive component has a story that uses it and checks the
result, and the specs say what was built.
