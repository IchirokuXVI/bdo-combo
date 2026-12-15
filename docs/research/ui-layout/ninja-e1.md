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

| kind | skill | dx | dy | steps |
|---|---|---|---|---|
| cooldown | CT | −375 | −175 | 1 |
| cooldown | DC | −375 | −125 | 2 |
| cooldown | MD | −375 | −75 | 3 |
| cooldown | SM | −375 | −25 | 4 |
| quickslot 2 | GC | −375 | 25 | 5 |
| cooldown | SF | −375 | 75 | 6 |
| cooldown | M | −375 | 125 | 7 |
| cooldown | FB | −300 | −175 | 8 |
| cooldown | RR | −300 | −125 | 9 |
| cooldown | FC | −300 | −75 | 10 |
| cooldown | BH | −300 | −25 | 11 |
| cooldown | BM | −300 | 25 | 12 |
| quickslot 1 | BS | −300 | 75 | 13 |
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

14 cooldown slots and 9 quickslots.

## Slot assignment for the game file

Chosen by the agent (2026-12-15), not tried in game. Each cooldown skill
keeps its slot number from layout E (`ninja-l2.md`): CD2 CS, CD5 CT, CD7
MD, CD8 DC, CD9 FC, CD10 BM, CD11 SF, CD12 M, CD13 FB, CD15 SM, CD16 BH,
CD17 RR, CD19 BO, CD20 GG; CD1 (Shadow Slash), CD3 (Shadow Stomp), CD4,
CD6 (Heart Aiming), CD14 (Evasive Malice) and CD18 (Dark Frenzy) hidden,
since E1 uses none of them. Blade Spin and Ghost Claw keep QS1 and QS2, as
in the other layouts. Written by
`../../../scripts/research/bdo-layout-manager.src.html` (rows +20%,
columns +24%, as E).

## Open questions

- Whether two long columns (7 and 6 cells) read as easily as C1's shorter
  ones.
