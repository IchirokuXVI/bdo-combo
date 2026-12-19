# 0002: Edit the BDO UI layout through the settings file, game closed

Status: accepted
Date: 2026-12-15 (proposed 2026-12-14)
Decided by: project owner
Point 2 replaced by [0033](0033-game-folder-from-the-browser.md), 2026-12-19

## Context

The app is meant to generate or edit the BDO interface layout. We tested on
2026-12-14 (NA, 3440 x 1440, UI scale 1.00) whether a program can move UI
elements by editing a file on disk. Evidence:
[`format.md`](../../docs/research/ui-file/format.md) and
[`edit-experiments.md`](../../docs/research/ui-file/edit-experiments.md).
Result: **feasible with conditions.** An edit made with the game closed
moved 25 elements as intended on the next start. Five routes with the game
running all failed.

## Decision

1. The app changes the layout by editing
   `Documents\Black Desert\UserCache\<account>\gamevariable.xml`. The user
   picks which of the four layouts in that file is overwritten
   ([decision 0005](0005-saved-ui-designs.md)):

   | User picks | Entries written |
   |---|---|
   | General (the layout in use) | the live `UIData` entries |
   | Preset 1, 2 or 3 | the matching `UISettingPreset0`, `1` or `2` entries (mapping `unverified`, see `format.md`) |
2. The app writes that file **only when the game is not running**. It
   checks for the game process first and refuses otherwise.
3. The user does by hand: close the game before the edit, start it after.
   The app never sends input to the game, never touches the game process,
   the install folder or the `.bdcp` pack.
4. The app copies the file before every write and verifies the copy.
5. A write changes only the attributes it means to change and keeps every
   other byte: no root element, CRLF, tabs, attribute order, number format.
6. For each moved entry the app writes `PosX`, `PosY` and the matching
   `RelativePosX`, `RelativePosY` using the coordinate rule in `format.md`.
   Live entries use the anchor rule in `format.md`; preset entries are
   always `LeftTop`.
7. The app only writes positions the in-game Edit UI could also produce
   (on screen, same anchor types).
8. Layout is account-level. Slot **contents** (which skill is in which
   cooldown slot or quickslot) are per character, in
   `<account>\<n>\<character>\gameVariable.xml`. The app reads those to
   label slots. Writing them follows the same rules (game closed, backup,
   keep every other byte) and [decision 0007](0007-slot-contents-and-keybinds.md).

## Alternatives considered

- Edit while the game runs: not possible. The game reads the file only at
  start and later writes its in-memory layout over it.
- Edit a preset while the game runs and load it in game: not possible;
  presets are served from memory. Editing a preset with the game closed is
  allowed by this record but not yet tested.
- Write the general layout only: the user could not keep their current
  layout while trying a design (decision 0005).
- Setting Archive upload and download: not possible; upload sends the
  in-memory state and download overwrites every settings file.
- Edit the `.bdcp` pack: rejected. Binary, not understood, and it is what
  the game syncs to the server.
- Read or write game memory, or inject: rejected. Against the hard limits
  of the project and the game's rules on unauthorized programs.

## Consequences

- A layout change needs a game restart. No live preview in game; the app
  must show its own preview.
- Risks:
  - Overwrite by the game: any write made while the game runs is lost.
  - Server sync: the game stores settings on the server at a normal exit.
    On the tested start the server copy did not replace the offline edit.
    Not tested: a second PC, or "Redownload Last Saved Settings", which may
    bring back the old layout.
  - Format change: the format is undocumented and tied to block `Version`
    numbers (`UIData` 2). The app must check them and refuse on a mismatch.
  - Terms of service: not expressly forbidden, not expressly permitted
    (checked 2026-12-14). Distributing a tool that writes this file is a
    grey area. Unresolved without an answer from Pearl Abyss.
- Known gaps before this can be built on: only one resolution and UI scale
  tested; the `H + 1` in the relative-position rule is unexplained; most
  `Index` numbers have no name; the logged-in character cannot be told from
  file times; a preset written with the game closed has not been tested in
  game; which `UISettingPresetN` is which in-game preset is `unverified`.
