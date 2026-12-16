# UI layout for Succession Ninja combo C5

Checked: 2026-12-16. Region: NA/EU. Patch: live on that date; combo data as
in `../../../specs/ninja-succession-strings.md` ("C5: cancel combo", 19
skills, 9.083 s, one pass). Made by the agent with the rules of C1
([`ninja-c1.md`](ninja-c1.md)); nothing here is decided. Viewer:
`../../../scripts/research/bdo-layout-manager.html`, tab "C5: cancel combo".

## Timeline (`computed`)

Start times from `python scripts/research/ui_layout_timeline.py C5` (4%
margin, +35% listed attack speed):

| step | skill | start_s | step | skill | start_s |
|---|---|---|---|---|---|
| 1 | Beheading the Dead, first hit | 0.000 | 11 | Smokescreen | 3.831 |
| 2 | Shuriken Malice | 0.243 | 12 | Blade Spin | 4.091 |
| 3 | Fatal Blow | 0.555 | 13 | Fox Claw | 4.663 |
| 4 | Shadow Slash | 0.745 | 14 | Black Moonlight | 5.183 |
| 5 | Heart Aiming | 0.884 | 15 | Ghost Claw | 5.824 |
| 6 | Evasive Shuriken Malice | 1.075 | 16 | Shuriken Flight | 6.656 |
| 7 | Shadow Stomp | 1.473 | 17 | Red Rain | 7.384 |
| 8 | Cut Throat | 1.837 | 18 | Shuriken Malice | 8.615 |
| 9 | Decapitation | 2.184 | 19 | Evasive Shuriken Malice | 8.667 |
| 10 | Moon Dive | 3.172 | | | |

Only two skills are used twice: Shuriken Malice (spare 4.372 s) and
Evasive Malice (spare 0.592 s). No skill needs a cooldown check in play.

## Placement

Same rules as C1: columns read top to bottom, left of the character, 25 px
between blocks, right side (buff, movement, fillers) unchanged.

| block | x from centre | steps | cells, top to bottom | break after |
|---|---|---|---|---|
| A: opener and buffs | −450 | 1–6 | BH M FB SS HA EM | Evasive Malice (A/D + Q) into Shadow Stomp (S + E) |
| B: reposition chain | −375 | 7–11 | ST CT DC MD SM | Smokescreen (Space) into Blade Spin (quick slot) |
| C: burst | −300 | 12–17 | BS FC BM GC SF RR | Red Rain into the ending |
| D: ending | −500, left of A's last cell | 18–19 | M, then A's EM | end |

Column A is the same six cells as C1's, so a player who knows C1 starts the
same way. The ending works as C1's: the Malice copy (QS10) sits directly
left of A's Evasive Malice, so step 19 is the cell on the right of step 18
and Evasive Malice keeps one cooldown slot for steps 6 and 19. Evasive
Malice cannot go on a quickslot (`ninja-c1.md`). No cell is empty.

Inputs on the slots: Black Moonlight shows `LMB` (flow after Fox Claw).

## Positions

Layout `ninja-succession:c5` in [`layouts.json`](layouts.json): 18 cooldown
slots and 11 quickslots. The link to `ninja-succession/C5` there holds the
step numbers each slot serves and the inputs that differ from a skill's
usual one.

## Slot assignment for the game file

Chosen by the agent (2026-12-16), not tried in game. Each cooldown skill
keeps its slot number from layout E (`ninja-l2.md`), as in C1; CD3, CD17
(Dark Frenzy) and the slots of skills not in C5 are hidden. QS10 is the
Malice repeat.

## Open questions

- Whether the single cell D on the far left reads as the end, not the
  start (same question as C1).
