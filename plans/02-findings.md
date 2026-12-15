# Plan 02 findings: how the model performed

Written 2026-12-14. Disposable. Results are in `docs/research/ui-file/` and
`specs/decisions/0002-ui-layout-editing.md`.

## Worked out alone

- File locations, byte-level format, the list of position-bearing elements.
- The coordinate rule, fitted exactly on 80 values, including the odd
  `H + 1` divisor and that live layout equals preset 3.
- That `Index` 128 to 137 and 148 to 157 are the cooldown slots and 91 to
  110 the quickslots, by matching filled slot numbers in the character
  files against entry positions. The user's icon count (9 + 13) confirmed it.
- Skill names for slot contents, by looking up `SkillNo` on bdocodex.
- That the game overwrote each live edit, from file times and diffs.
- Reducing the plan's 15 percent move to 250 px, because 15 percent would
  have put the slots over the character.

## Needed the user

- Which character was logged in.
- Confirming the two clusters and that quickslots were part of them.
- Every in-game action and every "did it move" observation.
- The Setting Archive idea (experiment G was the user's suggestion; it
  failed as a route but showed that settings sync to a server and that the
  pack holds all the XML files).

## Wrong assumptions made

- "The most recently written character file is the logged-in character."
  Wrong: the user had switched from Ninja to Kunoichi and the Kunoichi file
  was four hours old. This produced a wrong skill list on the first try.
- First grouping of the right-hand cluster missed that it mixes cooldown
  slots and quickslots; it was offered as either/or.

## Deviations from the plan

- Experiment E edited only live `UIData`, and E and F were run as one start
  (the pack was left alone and checked afterwards).
- Added experiment G (Setting Archive).
- Terms were read through a summarizing fetch tool, not verbatim.
