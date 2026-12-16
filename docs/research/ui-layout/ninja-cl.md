# UI layout for Succession Ninja loop CL

Checked: 2026-12-16. Region: NA/EU. Patch: live on that date; loop data as
in `../../../specs/ninja-succession-strings.md` ("CL: cancel loop", 21
skills, 12.442 s, no waiting). Made by the agent with the rules of C1 and
EL ([`ninja-c1.md`](ninja-c1.md), [`ninja-el.md`](ninja-el.md)); nothing
here is decided. Viewer: `../../../scripts/research/bdo-layout-manager.html`,
tab "CL: cancel loop".

## Timeline (`computed`)

Start times from `python scripts/research/ui_layout_timeline.py CL` (4%
margin, +35% listed attack speed). The loop starts on opener OP3 (Fatal
Blow, Shadow Slash, Malice, Evasive Malice) and ends on Dark Frenzy, which
plays in full and links back to Fatal Blow.

| step | skill | start_s | step | skill | start_s |
|---|---|---|---|---|---|
| 1 | Fatal Blow | 0.000 | 12 | Moon Dive | 5.304 |
| 2 | Shadow Slash | 0.191 | 13 | Smokescreen | 5.963 |
| 3 | Shuriken Malice | 0.381 | 14 | Fatal Blow | 6.223 |
| 4 | Evasive Shuriken Malice | 0.433 | 15 | Shadow Slash | 6.413 |
| 5 | Shadow Stomp | 0.832 | 16 | Shuriken Malice | 6.604 |
| 6 | Cut Throat | 1.196 | 17 | Red Rain | 6.916 |
| 7 | Blade Spin | 1.491 | 18 | Fox Claw | 8.147 |
| 8 | Fox Claw | 2.063 | 19 | Black Moonlight | 8.667 |
| 9 | Beheading the Dead | 2.583 | 20 | Shuriken Flight | 9.273 |
| 10 | Ghost Claw | 3.484 | 21 | Dark Frenzy | 10.001 |
| 11 | Decapitation | 4.316 | | | |

Spare cooldown (shortest time between two uses round the loop, minus the
cooldown):

| skill | uses | spare_s |
|---|---|---|
| Fox Claw | 2 | 0.084 |
| Fatal Blow | 2 | 0.219 |
| Ghost Claw, Decapitation, Moon Dive | 1 | 0.442 |
| Shuriken Malice | 2 | 2.219 |
| all others | 1 or 2 | 2.442 or more |

Fox Claw (step 18) and Fatal Blow (step 1) come back just in time: a
player who is fast reaches them before they are ready. At +40% attack
speed the second Fox Claw is reached 0.2 s early, so Red Rain must play in
full before it (`strings` spec, CL).

## Placement

Steps 14 to 16 (Fatal Blow, Shadow Slash, Malice) repeat steps 1 to 3 in
the same order, so the top three cells of column A are read twice, as C4
reads its first column twice ([`ninja-c4.md`](ninja-c4.md)). Shadow Slash
cannot go on a quickslot (`ninja-l2.md`), so this is the only way to give
its two uses one cell without an empty one.

| block | x from centre | steps | cells, top to bottom | then |
|---|---|---|---|---|
| A | −450 | 1–7 | FB SS M EM ST CT BS | B |
| B | −375 | 8–13 | FC BH GC DC MD SM | top of A |
| A, top three | −450 | 14–16 | FB SS M | C |
| C | −300 | 17–21 | RR FC BM SF DF | top of A (loop) |

Reading order: A, B, back to the top of A for three cells, then C, then
back to the top of A. Fox Claw is used twice in different places, so its
second use is a quickslot copy in C (QS10). No cell is empty and there are
no side cells.

Inputs on the slots: Beheading shows `RMB` (flow after Fox Claw), Black
Moonlight `LMB` (flow after Fox Claw). Dark Frenzy shows its own input
(S + C): here it follows Shuriken Flight, not Red Rain.

## Positions

Layout `ninja-succession:cl` in [`layouts.json`](layouts.json): 18
cooldown slots and 11 quickslots. The link to `ninja-succession/CL` there
holds the step numbers each slot serves and the inputs that differ from a
skill's usual one.

## Slot assignment for the game file

Chosen by the agent (2026-12-16), not tried in game. Each cooldown skill
keeps its slot number from layout E (`ninja-l2.md`); CD3, CD5 (Heart
Aiming, not in CL) and the slots of other skills not in CL are hidden. QS10
is the Fox Claw repeat.

## Open questions

- Whether reading the top of column A twice, leaving it down the first
  time and right the second, is clear in play. Malice (step 3 or 16) is
  the cell where the path splits.
- Whether a player keeps the pace closely enough for Fox Claw and Fatal
  Blow (0.084 s and 0.219 s spare) to be ready.
