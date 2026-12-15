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

Layout `ninja-succession:c4` in [`layouts.json`](layouts.json): 17 cooldown slots and 11 quickslots.
The link to `ninja-succession/C4` there holds the step numbers each slot
serves and the inputs that differ from a skill's usual one.

## Slot assignment for the game file

Chosen by the agent (2026-12-15), not tried in game. Each cooldown skill
keeps its slot number from layout E (`ninja-l2.md`); CD4, CD17 (Red Rain)
and CD18 (Dark Frenzy) are hidden, since C4 uses neither. QS10 is a second
Blade Spin. Slot numbers: layout `ninja-succession:c4` in `layouts.json`.
Written by
`../../../scripts/research/bdo-layout-manager.html`, which reads the layout
from `layouts.json` (rows +20%, columns +24%, as E).

The input guide is one memo per skill: C4 writes Beheading's own input
(`^+E`) and Black Moonlight's (`^+C`), where L2 shows the flow inputs.

## Open questions

- Whether the left/right rule for the gap row (Malice 1st pass, Heart
  Aiming 2nd) reads in play, or a player casts both.
- Blade Spin's end cell has 0.45 s spare: a player more than 0.45 s fast
  reaches it before it is ready and, by the ready rule, skips it.
