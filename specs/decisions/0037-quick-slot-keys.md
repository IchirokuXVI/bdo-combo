# 0037: A quick slot shows only its key, set on a drawn keyboard

Status: accepted
Date: 2026-12-20
Decided by: project owner

## Context

[Decision 0014](0014-user-can-change-quickslot-keybinds.md) lets the user set
the key of a quick slot in the app, and left how open. It also said that
writing a key had not been tested in game. It now is:
[`edit-experiments.md`](../../docs/research/ui-file/edit-experiments.md),
2026-12-20. The game keeps a key with ALT, which its own window does not
offer, and its quick slot does not show the ALT.

## Decision

1. **On the picture** a quick slot shows its key at the top of its icon and
   never a text below it. The app shows ALT ("ALT + 8"), although the game
   does not. With no key, it shows its name (Q7) while the layout is unlocked
   and nothing while it is locked.
2. **The picker** is a drawn keyboard like the game's "Set Hotkey" window,
   with Not set, and without the game's list of unregistered keys.
3. **ALT** is an option of the picker, "Use ALT combination", with the message
   "Not officially supported by the game". An info icon beside it tells the
   rest: the game does not let the user set such a key; its quick slot does not
   show ALT; and the game removes ALT + 8 when the user sets 8 for another
   quick slot in the game. In the app, 8 and ALT + 8 are two different keys.
4. **A key in use** is red and can be chosen. If another quick slot of the
   layout has it, the picker says which one, and that slot is left with no
   key. If only the selected character uses it, the picker says what it does
   there.
5. **Select character** shows the keys one character uses. "No character" is a
   choice: then red means only the keys of the layout's other quick slots. It
   lists every character of the game's folder, in groups: the layout's class,
   "No known class", "Other classes". This replaces, for this list only, "Only
   characters with a name and a class can be picked elsewhere" in point 3 of
   [decision 0033](0033-game-folder-from-the-browser.md). Saving an item for a
   character still needs both.
6. **Ready-made layouts** have no keys that can be set. As with moving icons
   ([decision 0015](0015-moving-icons-needs-a-saved-layout.md)), the layout
   must be saved and unlocked.
7. **Import my keybinds** (decision 0014, point 3) stays decided. It is built
   later, with applying a layout. Until then its place has nothing.

## Alternatives considered

- Keep the slot's name on the icon and the key as a text below: the game
  shows only the key, so the picture would not look like the game.
- Press the real key to choose it: Escape, Tab and Space would stop doing
  their usual job in the dialog, and the browser keeps some keys for itself.
- Refuse a key in use: the user would first have to find and clear the other
  slot.
- Leave ALT out because the game does not offer it: it works, and it doubles
  the number of keys.

## Consequences

- The design standard gets one colour, In use, and a wide dialog that asks
  something.
- A layout gets an optional `keys` in its saved record.
- A patch of the game can stop accepting ALT. The picker's text says it is
  not supported; nothing in the app depends on it.
- Picking a character only reads the game's files.
