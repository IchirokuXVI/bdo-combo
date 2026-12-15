# UI layout for Succession Ninja combo E1

Checked: 2026-12-15. Region: NA/EU. Patch: live on that date; combo data as
in `../../../specs/ninja-succession-strings.md` ("Easy on the fingers", E1:
13 skills, 8.181 s, one pass, 17 key changes). Made by the agent with the
rules of C1 ([`ninja-c1.md`](ninja-c1.md)); nothing here is decided.
Viewer: `../../../scripts/research/bdo-layout-manager.html`, tab "E1: easy
combo".

## Shape of E1

Every skill is used once, so there are no repeats, no quickslot copies and
no side cells. Start times (`computed`, `ninja_combo_search.evaluate`, 4%
margin) match the spec: 8.181 s, 88254 `%/s`.

E1 was found for its shared keys, so the column break goes where the hand
changes group (the agent's pick):

| block | steps | skills | keys the run shares | column dx |
|---|---|---|---|---|
| A | 1–7 | CT DC MD SM GC SF M | Shift (DC, MD), Q (SF, M) | −375 |
| B | 8–13 | FB RR FC BH BM BS | RMB (FB, RR, FC, BH), Shift (BH, BM) | −300 |

Malice (Q) into Fatal Blow (W + LMB + RMB) shares no key, so it is the
natural break. Two columns, 25 px apart as in C1, the inner edge 250 px
left of the centre. The right side (buff, movement, fillers, PvP) is the
same as E, C1 and C4.

Inputs on the slots: Beheading follows Fox Claw, so it shows the flow input
`RMB` (as in L2). Black Moonlight follows Beheading, not Fox Claw, so it
shows its own input.

## Positions

Layout `ninja-succession:e1` in [`layouts.json`](layouts.json): 14 cooldown slots and 10 quickslots.
The link to `ninja-succession/E1` there holds the step numbers each slot
serves and the inputs that differ from a skill's usual one.

## Slot assignment for the game file

Chosen by the agent (2026-12-15), not tried in game. Each cooldown skill
keeps its slot number from layout E (`ninja-l2.md`); CD1 (Shadow Slash),
CD3 (Shadow Stomp), CD4, CD6 (Heart Aiming), CD14 (Evasive Malice) and CD18
(Dark Frenzy) are hidden, since E1 uses none of them. Blade Spin and Ghost
Claw keep QS1 and QS2, as in the other layouts. Slot numbers: layout
`ninja-succession:e1` in `layouts.json`. Written by
`../../../scripts/research/bdo-layout-manager.html`, which reads the layout
from `layouts.json` (rows +20%, columns +24%, as E).

## Open questions

- Whether two long columns (7 and 6 cells) read as easily as C1's shorter
  ones.
