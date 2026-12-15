# UI layout for Succession Ninja loop EL

Checked: 2026-12-15. Region: NA/EU. Patch: live on that date; loop data as
in `../../../specs/ninja-succession-strings.md` ("Easy on the fingers", EL:
19 skills, 12.015 s, 0.020 s waiting, 23 key changes). Made by the agent
with the rules of C1 and E1 ([`ninja-c1.md`](ninja-c1.md),
[`ninja-e1.md`](ninja-e1.md)); nothing here is decided. Viewer:
`../../../scripts/research/bdo-layout-manager.html`, tab "EL: easy loop".

## Timeline (`computed`)

Start times as `ninja_loop_search.check` places them (4% margin): loop
12.015 s, 79561 `%/s`, matching the spec. The loop starts on Fatal Blow
(W + LMB + RMB) and ends Red Rain (step 18) into Dark Frenzy (step 19),
which links back to Fatal Blow (user, 2026-12-15). The only wait is 0.020 s
before the second Fox Claw (step 17).

Spare cooldown (shortest time between two uses round the loop, minus the
cooldown; `python scripts/research/ui_layout_timeline.py EL`):

| skill | uses | spare_s |
|---|---|---|
| Fox Claw | 2 | 0.000 (the wait) |
| Decapitation, Moon Dive, Ghost Claw | 1 | 0.015 |
| Shuriken Malice | 2 | 1.879 |
| Heart Aiming, Beheading, Black Moonlight, Smokescreen, Blade Spin | 1 | 2.015 |
| all others | 1 | 4.015 or more |

Fox Claw, Decapitation, Moon Dive and Ghost Claw come back just in time on
every loop: a player who is a little fast reaches them before they are
ready.

## Placement

Three columns read top to bottom, left to right, then back to the top of
the first. The columns break where two neighbours share no key (the
agent's pick, as in E1):

| column | x from centre | steps | cells, top to bottom | break after |
|---|---|---|---|---|
| A | −450 | 1–6 | FB SS HA EM M SF | Shuriken Flight (S + Q) into Fox Claw (Shift + RMB) |
| B | −375 | 7–13 | FC BH BM DC MD SM GC | Ghost Claw (quick slot) into Cut Throat (F) |
| C | −300 | 14–19 | CT M BS FC RR DF | Dark Frenzy into Fatal Blow, back to A |

Malice and Fox Claw are used twice. Both can go on a quickslot, so their
second use is a quickslot copy in column C (QS10, QS11). No cell is empty
and there are no side cells.

Inputs on the slots: Beheading shows `RMB` (flow after Fox Claw), as in L2.
Black Moonlight follows Beheading, so it shows its own input. Dark Frenzy
always follows Red Rain, so it shows the flow `hold S+RMB`, as in L2.

## Positions

Layout `ninja-succession:el` in [`layouts.json`](layouts.json): 18 cooldown slots and 12 quickslots.
The link to `ninja-succession/EL` there holds the step numbers each slot
serves and the inputs that differ from a skill's usual one.

## Slot assignment for the game file

Chosen by the agent (2026-12-15), not tried in game. Each cooldown skill
keeps its slot number from layout E (`ninja-l2.md`); CD3 (Shadow Stomp,
not in EL) and CD4 are hidden. QS10 and QS11 are the repeats in loop order.
Slot numbers: layout `ninja-succession:el` in `layouts.json`. Written by
`../../../scripts/research/bdo-layout-manager.html`, which reads the layout
from `layouts.json` (rows +20%, columns +24%, as E).

## Open questions

- Whether the jump from the bottom of column C (Dark Frenzy) back to the
  top of column A (Fatal Blow) reads in play.
- Four skills have 0.015 s or no spare: whether a player keeps the loop's
  pace closely enough for them to be ready.
