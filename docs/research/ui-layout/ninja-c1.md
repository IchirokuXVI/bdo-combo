# UI layout for Succession Ninja combo C1

Checked: 2026-12-15. Region: NA/EU. Patch: live on that date; combo data as
in `../../../specs/ninja-succession-strings.md` ("C1: first combo", 21
skills, 9.620 s, one pass). Made by the agent with the rules the user gave
for layout E of loop L2 ([`ninja-l2.md`](ninja-l2.md)); nothing here is
decided. Viewer: `../../../scripts/research/ninja-ui-layout.html`, layout
"C1: combo map".

## Rules carried over from layout E

- Every block is a column read top to bottom; no rows. 25 px between blocks.
- The combo is left of the character, its inner edge 250 px from the
  centre. The right side (buff, movement, fillers, PvP) is the same as E.
- A cell beside a column is read with it: on the right of a skill, after
  it; on the left, before it.
- A skill has one cooldown slot. Repeats that can go on a quickslot get a
  quickslot copy.
- Quickslot keys: skills that need a quickslot, then Concealment (6), the
  class buff, movement shown for its cooldown, then repeats in combo order.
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

| kind | skill | dx | dy | steps |
|---|---|---|---|---|
| cooldown | BH | −450 | −175 | 1 |
| cooldown | M | −450 | −125 | 2 |
| cooldown | FB | −450 | −75 | 3 |
| cooldown | SS | −450 | −25 | 4 |
| cooldown | HA | −450 | 25 | 5 |
| cooldown | EM | −450 | 75 | 6, 21 |
| quickslot 1 | BS | −375 | −175 | 7 |
| cooldown | FC | −375 | −125 | 8 |
| cooldown | BM | −375 | −75 | 9 |
| quickslot 2 | GC | −375 | −25 | 10 |
| cooldown | SF | −375 | 25 | 11 |
| quickslot 10 | M | −300 | −175 | 12 |
| cooldown | ST | −300 | −125 | 13 |
| cooldown | CT | −300 | −75 | 14 |
| cooldown | DC | −300 | −25 | 15 |
| cooldown | MD | −300 | 25 | 16 |
| cooldown | SM | −300 | 75 | 17 |
| quickslot 11 | FB | −500 | −25 | 18 |
| cooldown | RR | −500 | 25 | 19 |
| quickslot 12 | M | −500 | 75 | 20 |
| quickslot 7 | MC | 200 | −225 | buff |
| quickslot 8 | NS | 250 | −125 |  |
| cooldown | GG | 250 | −75 |  |
| cooldown | BO | 250 | −25 |  |
| quickslot 6 | CC | 250 | 25 |  |
| quickslot 9 | BJ | 250 | 75 |  |
| cooldown | CS | 325 | −125 |  |
| quickslot 3 | SC | 325 | −75 |  |
| quickslot 4 | DD | 325 | 0 |  |
| quickslot 5 | TK | 325 | 50 |  |

18 cooldown slots and 12 quickslots.

## Slot assignment for the game file

Chosen by the agent (2026-12-15), not tried in game. Each cooldown skill keeps the slot number it has in layout E (`ninja-l2.md`, "Slot assignment for the game file"), so switching between L2 and C1 only moves slots and changes quick slots 10 to 12: CD1 SS, CD2 CS, CD3 ST, CD5 CT, CD6 HA, CD7 MD, CD8 DC, CD9 FC, CD10 BM, CD11 SF, CD12 M, CD13 FB, CD14 EM, CD15 SM, CD16 BH, CD17 RR, CD19 BO, CD20 GG; CD4 and CD18 hidden. Quick slots as in the Positions table. Written by `../../../scripts/research/bdo-layout-manager.src.html` (rows +20%, columns +24%, as layout E).

The input guide is one memo per skill, not per slot. C1 shows Beheading the Dead's own input (`^+E`), L2 its flow input after Fox Claw (`RMB`), so writing one layout changes that memo for the other.

## Open questions

- Whether a block on the far left that is read last (D) is clear in play,
  or reads as the start.
- Whether D's Fatal Blow copy beside A's Shadow Slash, and Red Rain beside
  A's Heart Aiming, read as side cells of A (cast before or after them),
  which they are not.
