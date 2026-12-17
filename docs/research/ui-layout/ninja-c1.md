# UI layout for Succession Ninja combo C1 (community combo)

Checked: 2026-12-15. Region: NA/EU. Patch: live on that date; combo data as
in `../../../specs/ninja-succession-strings.md` ("C1: community combo", 21
skills, 9.620 s, one pass). Made by the agent with the rules the user gave
for layout E of loop L2 (loop and layout removed 2026-12-16; the note
`ninja-l2.md` is in git history); nothing here is decided. Viewer: `../../../scripts/research/bdo-layout-manager.html`, tab
"C1, community combo: combo map".

## Rules carried over from layout E

- Every block is a column read top to bottom; no rows. 25 px between blocks.
- The combo is left of the character, its inner edge 250 px from the
  centre. The right side (buff, movement, fillers, PvP) is the same as E.
- A cell beside a column is read with it: on the right of a skill, after
  it; on the left, before it.
- A skill has one cooldown slot. Repeats that can go on a quickslot get a
  quickslot copy.
- Quickslot keys: skills that need a quickslot, the class buff (6),
  Target Chase (7), movement shown for its cooldown, repeats in combo order,
  then Concealment (13).
- Slots show the input pressed in the combo: Black Moonlight after Fox
  Claw is `LMB` (flow).

## Blocks

| block | steps | skills | column dx |
|---|---|---|---|
| A: opener and buffs | 1–6 | BH M FB SS HA EM | −450 |
| B | 7–11 | BS FC BM GC SF | −375 |
| C | 12–17 | M ST CT DC MD SM | −300 |
| D: ending | 18–21 | FB RR M, then EM | −500, beside A's lower half |

Repeats: Malice 3 times (steps 2, 12, 20), Fatal Blow twice (3, 18),
Evasive Malice twice (6, 21). Malice and Fatal Blow can be quickslotted, so
their repeats are copies. Evasive Malice cannot (BDO Codex tooltip has no
"Can be added to a Quick Slot"), and a second cell for it would be empty
in game. The ending D hangs on the left of A, so its last cell (Malice,
step 20) sits directly left of A's Evasive Malice: step 21 is the cell on
the right of step 20, and Evasive Malice keeps one cooldown slot for steps
6 and 21. No cell is empty.

Reading order: A, B, C left to right from the top, then D on the far left,
ending on A's Evasive Malice. A's top (Beheading) is the top-left cell, so
the start is the first cell read.

## Positions

Layout `ninja-succession:c1` in [`layouts.json`](layouts.json): 18 cooldown slots and 13 quickslots.
The link to `ninja-succession/C1` there holds the step numbers each slot
serves and the inputs that differ from a skill's usual one.

## Slot assignment for the game file

Chosen by the agent (2026-12-15), not tried in game. Each cooldown skill kept the slot number it had in layout E of loop L2 (removed 2026-12-16), so the two layouts differed only in positions and quick slots 10 to 12; CD4 and CD18 (Dark Frenzy, not in C1) are hidden. Slot numbers: layout `ninja-succession:c1` in `layouts.json`. Written by `../../../scripts/research/bdo-layout-manager.html`, which reads the layout from `layouts.json` (rows +20%, columns +24%, as layout E).

The input guide is one memo per skill, not per slot. C1 shows Beheading the Dead's own input (`^+E`); a layout whose combo uses the flow after Fox Claw would show `RMB`, so writing one layout changes that memo for the other.

## Open questions

- Whether a block on the far left that is read last (D) is clear in play,
  or reads as the start.
- Whether D's Fatal Blow copy beside A's Shadow Slash, and Red Rain beside
  A's Heart Aiming, read as side cells of A (cast before or after them),
  which they are not.
