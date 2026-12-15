# UI layout for Succession Ninja loop EL

Checked: 2026-12-15. Region: NA/EU. Patch: live on that date; loop data as
in `../../../specs/ninja-succession-strings.md` ("Easy on the fingers", EL:
19 skills, 12.015 s, 0.020 s waiting, 23 key changes). Made by the agent
with the rules of C1 and E1 ([`ninja-c1.md`](ninja-c1.md),
[`ninja-e1.md`](ninja-e1.md)); nothing here is decided. Viewer:
`../../../scripts/research/bdo-layout-manager.html`, tab "EL: easy loop".

## Timeline (`computed`)

Start times as `ninja_loop_search.check` places them (4% margin): loop
12.015 s, 79561 `%/s`, matching the spec. The only wait is 0.020 s before
the second Fox Claw (step 18). Red Rain (step 19) flows into Dark Frenzy
(step 1) at the wrap.

Spare cooldown (shortest time between two uses round the loop, minus the
cooldown; method as `ui_layout_timeline.py`, which refuses loops with waits,
so the same sum was run inline):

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
| A | −450 | 1–7 | DF FB SS HA EM M SF | Shuriken Flight (S + Q) into Fox Claw (Shift + RMB) |
| B | −375 | 8–14 | FC BH BM DC MD SM GC | Ghost Claw (quick slot) into Cut Throat (F) |
| C | −300 | 15–19 | CT M BS FC RR | Red Rain flows into Dark Frenzy, back to A |

Malice and Fox Claw are used twice. Both can go on a quickslot, so their
second use is a quickslot copy in column C (QS10, QS11). No cell is empty
and there are no side cells.

Inputs on the slots: Beheading shows `RMB` (flow after Fox Claw), as in L2.
Black Moonlight follows Beheading, so it shows its own input. Dark Frenzy
shows its own input `S+C`, not the flow `hold S+RMB`: the loop starts on it
before any Red Rain has been used (user, 2026-12-15). From the second pass
on, holding S + RMB out of Red Rain also works. The memo is one per skill,
so writing EL sets Dark Frenzy's memo to `S+C` and writing L2 sets it back
to `hold S+RMB`.

## Positions

| kind | skill | dx | dy | steps |
|---|---|---|---|---|
| cooldown | DF | −450 | −175 | 1 |
| cooldown | FB | −450 | −125 | 2 |
| cooldown | SS | −450 | −75 | 3 |
| cooldown | HA | −450 | −25 | 4 |
| cooldown | EM | −450 | 25 | 5 |
| cooldown | M | −450 | 75 | 6 |
| cooldown | SF | −450 | 125 | 7 |
| cooldown | FC | −375 | −175 | 8 |
| cooldown | BH | −375 | −125 | 9 |
| cooldown | BM | −375 | −75 | 10 |
| cooldown | DC | −375 | −25 | 11 |
| cooldown | MD | −375 | 25 | 12 |
| cooldown | SM | −375 | 75 | 13 |
| quickslot 2 | GC | −375 | 125 | 14 |
| cooldown | CT | −300 | −175 | 15 |
| quickslot 10 | M | −300 | −125 | 16 |
| quickslot 1 | BS | −300 | −75 | 17 |
| quickslot 11 | FC | −300 | −25 | 18 |
| cooldown | RR | −300 | 25 | 19 |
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

18 cooldown slots and 11 quickslots.

## Slot assignment for the game file

Chosen by the agent (2026-12-15), not tried in game. Each cooldown skill
keeps its slot number from layout E (`ninja-l2.md`): CD1 SS, CD2 CS, CD5
CT, CD6 HA, CD7 MD, CD8 DC, CD9 FC, CD10 BM, CD11 SF, CD12 M, CD13 FB, CD14
EM, CD15 SM, CD16 BH, CD17 RR, CD18 DF, CD19 BO, CD20 GG; CD3 (Shadow
Stomp, not in EL) and CD4 hidden. Quick slots as in the Positions table;
QS10 and QS11 are the repeats in loop order. Written by
`../../../scripts/research/bdo-layout-manager.src.html` (rows +20%,
columns +24%, as E).

## Open questions

- Whether the jump from the bottom of column C (Red Rain) back to the top
  of column A (Dark Frenzy) reads in play.
- Four skills have 0.015 s or no spare: whether a player keeps the loop's
  pace closely enough for them to be ready.
