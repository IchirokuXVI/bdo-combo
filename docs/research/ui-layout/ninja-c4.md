# UI layout for Succession Ninja combo C4

Checked: 2026-12-15. Region: NA/EU. Patch: live on that date; combo data as
in `../../../specs/ninja-succession-strings.md` ("Other combos found", C4:
24 skills, 11.024 s, one pass, starts with Blade Spin). Made by the agent
with the rules of layout E ([`ninja-l2.md`](ninja-l2.md)) and C1
([`ninja-c1.md`](ninja-c1.md)); nothing here is decided. Viewer:
`../../../scripts/research/bdo-layout-manager.html`, tab "C4: combo map".

## Shape of C4

C4 plays one chain twice with a middle block between, like L2:

| block | steps | skills |
|---|---|---|
| Start | 1 | BS |
| Chain, 1st pass | 2–9 | SF FC FB SS **M** EM ST CT |
| Middle | 10–15 | DC MD SM BH BM GC |
| Chain, 2nd pass | 16–23 | SF FC FB SS **HA** EM ST CT |
| End | 24 | BS |

The two passes differ in one step only: Malice after Shadow Slash on the
1st pass, Heart Aiming on the 2nd.

Start times (`computed`, `ninja_combo_search.evaluate`, 4% margin): steps
2–9 at 0.589 to 3.016 s, middle 3.363 to 6.812 s, steps 16–23 at 7.644 to
10.157 s, Blade Spin again at 10.452 s.

## Placement

The chain is drawn once as a column (rule from E). Side cells follow E's
rule: "when you reach it, cast it if it is ready; otherwise skip it", on
the left before the skill, on the right after it.

| block | column dx | cells, top to bottom |
|---|---|---|
| Chain | −425 | SF FC FB SS (gap) EM ST CT |
| Blade Spin, start | −475, left of SF | QS1 |
| Blade Spin, end | −375, right of CT | QS10 copy |
| Gap row | −475 and −375 | Malice left (1st pass), Heart Aiming right (2nd pass) |
| Middle | −300, 25 px right of the side cells | DC MD SM BH BM, then Ghost Claw (QS2) |
| Right side | as E and C1 | buff, movement, fillers, PvP |

The two Blade Spin cells resolve by E's ready rule alone (`computed`):

| cell | reached at | Blade Spin last used | ready? | played |
|---|---|---|---|---|
| left of SF, 1st pass | 0 s | never | yes | cast (step 1) |
| right of CT, 1st pass | 3.3 s | 0 s, 10 s cooldown | no | skip |
| left of SF, 2nd pass | 7.6 s | 0 s | no | skip |
| right of CT, 2nd pass | 10.452 s | 0 s | yes, 0.45 s spare | cast (step 24) |

The gap row does not resolve by readiness: Malice (4 s) and Heart Aiming
(10 s) are both ready on both passes. It needs a rule of its own, the
agent's: **left = 1st pass, right = 2nd pass**, the same left-to-right order
as the reading of the blocks. Heart Aiming also sits next to the middle
column, which is read just before the 2nd pass.

Reading order: Blade Spin, chain down to Cut Throat, middle column, back
to the chain top, chain down, Blade Spin.

Inputs on the slots: no flows in C4 (Black Moonlight follows Beheading,
Beheading follows Smokescreen), so every slot shows the skill's own input.

## Positions

| kind | skill | dx | dy | steps |
|---|---|---|---|---|
| quickslot 1 | BS | −475 | −225 | 1 |
| cooldown | SF | −425 | −225 | 2, 16 |
| cooldown | FC | −425 | −175 | 3, 17 |
| cooldown | FB | −425 | −125 | 4, 18 |
| cooldown | SS | −425 | −75 | 5, 19 |
| cooldown | M | −475 | −25 | 6 |
| cooldown | HA | −375 | −25 | 20 |
| cooldown | EM | −425 | 25 | 7, 21 |
| cooldown | ST | −425 | 75 | 8, 22 |
| cooldown | CT | −425 | 125 | 9, 23 |
| quickslot 10 | BS | −375 | 125 | 24 |
| cooldown | DC | −300 | −225 | 10 |
| cooldown | MD | −300 | −175 | 11 |
| cooldown | SM | −300 | −125 | 12 |
| cooldown | BH | −300 | −75 | 13 |
| cooldown | BM | −300 | −25 | 14 |
| quickslot 2 | GC | −300 | 25 | 15 |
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

17 cooldown slots and 10 quickslots.

## Slot assignment for the game file

Chosen by the agent (2026-12-15), not tried in game. Each cooldown skill
keeps its slot number from layout E (`ninja-l2.md`): CD1 SS, CD2 CS, CD3 ST,
CD5 CT, CD6 HA, CD7 MD, CD8 DC, CD9 FC, CD10 BM, CD11 SF, CD12 M, CD13 FB,
CD14 EM, CD15 SM, CD16 BH, CD19 BO, CD20 GG; CD4, CD17 (Red Rain) and CD18
(Dark Frenzy) hidden, since C4 uses neither. Quick slots as in the
Positions table; QS10 is a second Blade Spin. Written by
`../../../scripts/research/bdo-layout-manager.src.html` (rows +20%,
columns +24%, as E).

The input guide is one memo per skill: C4 writes Beheading's own input
(`^+E`) and Black Moonlight's (`^+C`), where L2 shows the flow inputs.

## Open questions

- Whether the left/right rule for the gap row (Malice 1st pass, Heart
  Aiming 2nd) reads in play, or a player casts both.
- Blade Spin's end cell has 0.45 s spare: a player more than 0.45 s fast
  reaches it before it is ready and, by the ready rule, skips it.
