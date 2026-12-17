# 0014: Unused slots are hidden; only the user changes quickslot keybinds

Status: accepted
Date: 2026-12-16
Decided by: project owner

Supersedes [decision 0007](0007-slot-contents-and-keybinds.md), which never
let the app change a quickslot's keybind and left a keybind setting for a
later decision. This is that decision.

## Context

The owner wants users to set the key of each quickslot in the app, next to
the layout. Changing keys without being asked would still overwrite the
user's own bindings.

## Decision

1. When the app changes cooldown slots or quickslots, every cooldown slot
   and quickslot the design does not use is hidden (`IsShow="false"` on its
   layout entry). Unchanged from decision 0007.
2. The user can change the keybind of a quickslot in the app.
3. "Import my keybinds" on the Layout tab asks for a character and puts that
   character's quickslot keys on the quickslots of the layout.
4. The app changes a keybind in the game only when the user set or imported
   it in the app. Every other quickslot keeps its key and `Memo` unchanged.
5. The keys belong to the layout. They are written to the character when the
   layout is applied (confirmed by the owner, 2026-12-17).

## Alternatives considered

- Never change keybinds (decision 0007): the user would have to set every
  key again in the game.
- Bind each quickslot to a number key to match the design: overwrites
  bindings the user did not ask to change.

## Consequences

- Hiding acts on the layout, which is account-wide: a slot hidden for one
  character's design is hidden for every character on the account.
- Keybinds live in the character file, so writing one needs a character and
  follows [decision 0002](0002-ui-layout-editing.md) (game closed, backup).
- A layout's quickslot numbers are still slot numbers (QS1 to QS20), not keys.
- The real key is in the character file's `ShortcutKey` block, not in the
  quickslot's `KeyboardKey` ([`format.md`](../../docs/research/ui-file/format.md)).
  Reading it is confirmed for quickslots 1 to 10. Writing it has not been
  tested in game.
