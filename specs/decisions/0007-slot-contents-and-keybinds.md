# 0007: Unused slots are hidden; quickslot keybinds are never changed

Status: superseded by 0014
Date: 2026-12-15
Decided by: project owner

## Context

On 2026-12-15 the app's research scripts set which skill sits in each
cooldown slot and quickslot of a character, and moved the slots for UI
layout E ([`edit-experiments.md`](../../docs/research/ui-file/edit-experiments.md)).
In game, a cooldown slot the design did not use still showed an old skill
(a second Ninja Step), and the script had written a keybind into each
quickslot it filled.

## Decision

1. When the app changes cooldown slots or quickslots, every cooldown slot
   and quickslot the design does not use is hidden (`IsShow="false"` on its
   layout entry).
2. The app never changes a quickslot's keybind. Whatever the user has bound
   to each quickslot is kept. In the character file, the `KeyboardKey` and
   `Memo` of a quickslot line are copied unchanged when the app puts a skill
   in it.
3. Writing keybinds needs its own decision, for a keybind setting the app
   may offer later.

## Alternatives considered

- Leave unused slots where they are: they show leftover skills from an
  older layout inside the new one.
- Bind each quickslot to a number key to match the design: overwrites the
  user's own bindings, which the user did not ask the app to change.

## Consequences

- Hiding acts on the layout, which is account-wide: a slot hidden for one
  character's design is hidden for every character on the account.
- A design's quickslot numbers are slot numbers (QS1 to QS20), not keys. The
  key a player presses is their own binding.
- [Decision 0002](0002-ui-layout-editing.md), point 8, lets the app write
  slot contents under the same rules as positions.
