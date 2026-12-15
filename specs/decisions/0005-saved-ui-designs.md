# 0005: Saved UI designs, and which game layout one replaces

Status: accepted
Date: 2026-12-15
Decided by: project owner

## Context

The game keeps only four layouts per account: the one in use ("general")
and Preset 1 to 3 (Interface Edit Mode, seen 2026-12-15:
[`format.md`](../../docs/research/ui-file/format.md), "In-game Interface
Edit Mode"). Players want more designs than that, for example one per class
or per combo, and to swap between them.

## Decision

1. The app stores any number of UI designs of its own. The user gives each
   one a label, a class and a spec.
2. Spec is one of Succession, Awakening, Ascension. Ascension is handled as
   Awakening wherever the app's rules differ by spec.
3. To use a design, the user picks which game layout it replaces: general,
   Preset 1, Preset 2 or Preset 3. General is the default. The app
   replaces that one only.
4. The app backs up the game's layout before every replace.

## Alternatives considered

- Always write the general layout: loses the presets as a place to keep
  designs, and the user could not keep their current layout while trying one.
- Keep designs only in the game's three presets: caps the user at three.

## Consequences

- The app needs a store for designs (label, class, spec, slot positions),
  and an import and export of designs.
- Writing a preset needs the mapping from `UISettingPreset0`, `1`, `2` to
  in-game Preset 1, 2, 3, which is still `unverified` (`format.md`). In the
  file, presets are written with the `LeftTop` anchor only.
- [Decision 0002](0002-ui-layout-editing.md) writes whichever of the four
  layouts the user picks, with the game closed.
- A design's positions are account-wide once written: the game applies a
  layout to every character on the account. Slot contents (which skill is in
  which slot) stay per character and are not part of this decision.
