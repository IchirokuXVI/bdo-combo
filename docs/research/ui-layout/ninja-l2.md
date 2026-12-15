# UI layout for Succession Ninja loop L2: three proposals

Checked: 2026-12-15. Region: NA/EU. Patch: live on that date; loop data as in
`../../../specs/ninja-succession-strings.md` (L2, 14.283 s, 26 skills).

Three layouts made by the agent for the user to refine: A groups skills by
spare cooldown, D shows the exact sequence of the loop, E maps the loop as a
shared chain with branches (user, 2026-12-15: most players do not read a
layout by timing; show the sequence; then, after D worked better than
expected, draw the twice-used chain once with Heart Aiming offset to one
side and Red Rain, Dark Frenzy to the other). Layouts B (by role) and C
(priority list) were tried and dropped by the user the same day. Nothing
here is decided.

Layout E (slots, skills, positions) is in [`layouts.json`](layouts.json) as
`ninja-succession:l2-e`, linked to combo `ninja-succession/L2`
([`../ninja-succession/combos.json`](../ninja-succession/combos.json)).
Layouts A and D were removed from `layouts.json` by the user on 2026-12-15;
their reasoning stays below. This file keeps the reasoning. Viewer:
`../../../scripts/research/bdo-layout-manager.html` (open in a browser; E is
its "L2" tab; drag slots, press Play to run the loop over the screenshot).

## Inputs

| input | value | source |
|---|---|---|
| Cooldown slots | 20, at most one per skill, each 50 × 50 px at UI scale 1.00 | user, 2026-12-15; size from `../ui-file/format.md` (`fitted`) |
| Quickslots | 15, any skill, each 50 × 65 px | user, 2026-12-15; size from `../ui-file/format.md` |
| Loop | L2 in `../ninja-succession/combos.json` (every wait is 0 frames) | `ninja-succession-strings.md` |
| Backdrop | `backdrop.png` (or `.jpg`) if present: the user's full-size screenshot. Otherwise `backdrop-3440x1440.webp`: the same screenshot of a 3440 × 1440 screen, shrunk to 2000 × 837 when it was pasted into the chat. The layout manager takes the screen size from the image's shape. `backdrop.jpg`: `backdrop.png` (3439 × 1439) saved as JPEG quality 90, embedded in `scripts/research/bdo-layout-manager.html` | user, 2026-12-15 |

### Input shown on a slot

A slot shows the input pressed **inside the combo** (user, 2026-12-15).
Where a skill follows one it flows from, that is the flow input, not the
skill's own. In L2 (inputs from the tooltips in
`../ninja-succession/skills.md`, BDO Codex, 2026-12-14):

| skill | own input | in L2 | why |
|---|---|---|---|
| Black Moonlight | Shift + C | LMB | follows Fox Claw (step 2), flow |
| Beheading the Dead | Shift + E | RMB | follows Fox Claw (step 16), flow |
| Dark Frenzy | S + C | hold S + RMB | follows Red Rain (step 25), flow |

All other L2 skills use their own input. The own input still works in
these three places; the page's hover text says so. Letting the user pick
which input a slot shows may come later.

## Spare cooldown per skill (`computed`)

Spare = the shortest time between two uses of the skill around the loop,
minus its cooldown. Little spare means the skill comes back just before it
is needed, so a player who is a little fast presses it while it is still on
cooldown. Produced by `../../../scripts/research/ui_layout_timeline.py`
(4% margin, as the loop search).

| skill | code | uses in L2 | cooldown_s | spare_s | group |
|---|---|---|---|---|---|
| Shuriken Flight | SF | 2 | 7 | 0.037 | tight |
| Evasive Shuriken Malice | EM | 2 | 7 | 0.107 | tight |
| Fox Claw | FC | 2 | 6 | 0.119 | tight |
| Shadow Slash | SS | 3 | 3 | 0.571 | tight |
| Fatal Blow | FB | 2 | 6 | 1.037 | medium |
| Shadow Stomp | ST | 2 | 6 | 1.107 | medium |
| Decapitation | DC | 1 | 12 | 2.283 | medium |
| Moon Dive | MD | 1 | 12 | 2.283 | medium |
| Ghost Claw | GC | 1 | 12 | 2.283 | medium |
| Shuriken Malice | M | 2 | 4 | 3.037 | loose |
| Black Moonlight | BM | 1 | 10 | 4.283 | loose |
| Heart Aiming | HA | 1 | 10 | 4.283 | loose |
| Blade Spin | BS | 1 | 10 | 4.283 | loose |
| Smokescreen | SM | 1 | 10 | 4.283 | loose |
| Beheading the Dead | BH | 1 | 10 | 4.283 | loose |
| Red Rain | RR | 1 | 8 | 6.283 | loose |
| Cut Throat | CT | 1 | 7 | 7.283 | loose |
| Dark Frenzy | DF | 1 | 7 | 7.283 | loose |

Group limits are the agent's: tight under 0.6 s, medium under 2.5 s, loose
from 2.5 s.

## Layout A: by spare cooldown

### Placement rules used

User constraints (2026-12-15): do not pack the slots close to the
character; no bottom bar of skills; keep the buff apart from the skills;
show the cooldowns of the movement skills other than Ghost Step in a small
cluster of their own; a skill goes on a quickslot only if the game allows
casting it from one.

1. Distance from the crosshair follows the spare cooldown: tight and medium
   skills on the two inner columns, loose skills on the two outer columns.
2. The top row is at the height of the target marker (the crosshair).
3. Reading order: in a row, left before right; rows top to bottom; inner
   columns before outer. Within a group, skills are in the order they are
   first used in L2.
4. Two wings, one on each side of the character, starting 250 px from the
   screen centre (the agent's choice of distance). The farthest slot edge is
   350 px from the centre.
5. Quickslots only for skills with no key, and no bar. Blade Spin and Ghost
   Claw (no key; `skills.md` Table 1) get quickslots under the inner column
   of each wing.
6. The buff, Malicious Cut (W + C, 180 s, not in the loop), has a quickslot
   level with the top row, left of the left wing, 25 px apart from it so it
   does not read as one of the loop skills (user: close to the skills, with
   some offset).
7. Movement skills with a cooldown form one row centred above the
   character (user: above the character, row or square), ordered by
   cooldown: Ninja Step 6 s, Ghost
   Greeting 9 s, Block Jump 18 s, Concealment 20 s (`../ninja-succession/skill-list.md`).
   Ghost Step is left out (user); Alert Stance and Flow: Sky Stepping have
   no cooldown. Ghost Greeting takes a cooldown slot, the other three take
   quickslots (see the table below).
8. 9 quickslots and 1 cooldown slot are switched off.

### Positions (layout A)

Offsets of each slot's top-left corner from the screen centre, px at UI
scale 1.00. On 3440 × 1440 the top-left corner is at (1720 + dx, 720 + dy).
Cells touch, as in game (50 px apart). The cooldown grid has columns at
dx −350, −300, 250, 300 and rows at dy −125, −75, −25, 25, 75; quickslots
sit at dy 125, right under the grid.

Layout A is no longer in [`layouts.json`](layouts.json) (removed by the
user, 2026-12-15). Its slot numbers reused layout E's for the same skill;
Blade Spin and Ghost Claw also got a cooldown slot in A (slots 3 and 1, the
agent's pick: E has none for them).

## Which skills can go on a quickslot

From each skill's tooltip on BDO Codex (S04), read 2026-12-15: `yes` = the
page says "Can be added to a Quick Slot"; `not listed` = the line is
missing, which is not proof the game refuses it (`unverified`).

| skill | codex_id | quickslot |
|---|---|---|
| Blade Spin, Ghost Claw, Malicious Cut | 4707, 4038, 4691 | yes |
| Ninja Step, Block Jump | 1684, 700 | yes |
| Concealment | 1701 | yes. Succession: Ninjutsu: Concealment (2080) has no line, but it activates by itself with Concealment, so Concealment goes on the quickslot (user, 2026-12-15) |
| Ghost Greeting | 3117 | not listed |
| Shuriken Malice, Black Moonlight, Cut Throat, Fatal Blow, Shuriken Flight, Moon Dive, Decapitation, Fox Claw, Beheading the Dead, Red Rain, Smokescreen, Shadow Stomp, Dark Frenzy | | yes |
| Evasive Shuriken Malice, Heart Aiming, Shadow Slash | 4723, 6796, 4701 | not listed |

## Measured slot size (`measured`)

From the user's screenshots of a 3440 × 1440 screen at Interface Scale
100%, stored at 2000 × 837 (×1.72 back to screen pixels), 2026-12-15: the
Edit UI view of the Ninja, and the same Kunoichi layout in play and in
Edit UI.

| element | in the image, px | on screen, px | note |
|---|---|---|---|
| Cooldown slot cell (CD5) | 28.75 wide | 49.5 | `../ui-file/format.md` gives 50 × 50 |
| Quickslot cell (QS8) | 28.3 × 37.7 | 48.7 × 64.8 | `format.md` gives 50 × 65 |
| Skill icon in a cell | 22.5 | 38.7 | centred; about 5 px of the cell shows round it |
| Cell to cell, in a packed group | 29.5 | 50.7 | cells touch; no gap |

A quickslot's extra 15 px below the icon is only the area that can be
hovered to change its key (user, 2026-12-15). The icon sits at the top, the
key number on it; a row placed right below may cover the rest.

Whether the slots keep the same pixel size at other resolutions (so they
look larger on 1920 × 1080) is not checked; the layout manager assumes they do.

## Icons

`icons/<code>.webp`, 44 × 44 px, from BDO Codex (S04), fetched 2026-12-15.
The icon file is named by the page, not always by the skill's codex id:

| code | codex_id | icon file |
|---|---|---|
| M | 4711 | pnw_skill_4708 |
| EM | 4723 | pnw_skill_4723 |
| HA | 6796 | pnw_skill_6796 |
| BM | 4704 | pnw_skill_4702 |
| BS | 4707 | pnw_skill_4705 |
| CT | 2078 | pnw_skill_2078 |
| FB | 4721 | pnw_skill_4721 |
| SF | 4715 | pnw_skill_4712 |
| MD | 2756 | pnw_skill_2756 |
| DC | 2811 | pnw_skill_2811 |
| FC | 4720 | pnw_skill_4720 |
| GC | 4038 | pnw_skill_4039 |
| BH | 4719 | pnw_skill_4716 |
| RR | 4724 | pnw_skill_4724 |
| SM | 4722 | pnw_skill_4722 |
| ST | 3111 | pnw_skill_3111 |
| DF | 4725 | pnw_skill_4725 |
| SS | 4701 | pnw_skill_4699 |
| MC | 4691 | pnw_skill_4691 |
| NS | 1684 | pnw_skill_1682 |
| GG | 3117 | pnw_skill_3117 |
| BJ | 700 | pnw_skill_0700 |
| CC | 1701 (2080 uses the same icon) | pnw_skill_1701 |
| TC | 1670 | pnw_skill_1668 |

Address: `https://bdocodex.com/items/new_icon/04_pc_skill/01_pc_skill/13_pnw_skill/<icon file>.webp`.
The icons are the game's art (Pearl Abyss); kept for this research only.

## Layout D: combo sequence

Every one of the 26 steps has its own cell. Rows break where L2 lets a skill
play in full: steps 1–10, 11–15, 16–22, 23–26. Each row is shifted so a
repeated skill falls in the same column as its first use. Column c is at
dx = 250 + 50c; row r at dy = −125 + 50r.

| row | first column | steps of L2 | empty cells (repeats that cannot be quickslotted) |
|---|---|---|---|
| 1 | 0 | 1–10 | |
| 2 | 2 | 11–15 | step 15 (Shadow Slash) |
| 3 | 0 | 16–22 | step 22 (Shadow Slash) |
| 4 | 8 | 23–26 | step 23 (Evasive Malice) |

| cell kind | skills |
|---|---|
| Cooldown slot, first use | every step not listed below (16 skills) |
| Quickslot, keyless | Blade Spin (step 11), Ghost Claw (step 18) |
| Quickslot copy of a repeat | Fox Claw (16), Shuriken Flight (19), Malice (20), Fatal Blow (21), Shadow Stomp (24) |
| Empty cell, repeat that cannot be quickslotted | Shadow Slash (15, 22), Evasive Malice (23) |

Layout D is no longer in [`layouts.json`](layouts.json) (removed by the
user, 2026-12-15). Its empty cells were not slots; its link put their steps
on the skill's cooldown slot. Slot numbers reused layout E's; the quickslot
copies of repeats took quickslots 11 to 14 in step order (the agent's pick).

Fox Claw's repeat is the only one in a different column (column 0 under
column 1). With Ghost Greeting, Malicious Cut (175, −125) and the movement
row: 17 cooldown slots and 11 quickslots. The block is 600 px wide, so it
reaches 850 px right of the centre.

## Layout E: loop map

L2 runs one chain twice. Written as blocks:

| block | steps | skills | when |
|---|---|---|---|
| Opener | 1–3 | CT FC BM | once per loop |
| Chain, 1st pass | 4–10 | SF M FB SS **HA** EM ST | Heart Aiming ready |
| Middle | 11–18 | BS DC MD SM SS FC BH GC | once per loop |
| Chain, 2nd pass | 19–24 | SF M FB SS EM ST | Heart Aiming on cooldown (used 7.1 s earlier, 10 s cooldown) |
| Finisher | 25–26 | RR DF | once per loop |

Rules from the user (2026-12-15, after the first version of E):

- No flow arrows: a layout that needs arrows to be understood is not valid.
- Every block is a column read top to bottom; mixing rows and columns reads
  badly.
- A cell beside a column means "when you reach it, cast it if it is ready;
  otherwise skip it" (not "as soon as it is ready"; user, 2026-12-15). On
  the left of a skill: cast it before that skill. On the right: cast it
  after.

  At the loop's timing (`computed`, `ui_layout_timeline.py`): Heart Aiming
  is reached at 2.79 s (ready, cast) and at about 10.1 s (used 7.3 s
  earlier, 10 s cooldown: skipped). Shadow Slash is ready each of the three
  times it is reached (0.57 s spare at its tightest).
- Skills used only on the 2nd pass go under the chain after a gap.

- (Later the same day) The user rearranged E and pasted the positions;
  layout E uses them, snapped to a 25 px grid (moves of 2 to 12 px). The
  user's ranger UI (a vertical loop layout) was shown as a second example.
- Right of the character: movement (with Boss Slaughter), fillers
  (Crescent Slash, Shadow Clone) and PvP skills (grab, Throwing Kick).
- Quickslot key order: skills that need a quickslot first, then the class
  buff, then skills that only repeat one already in a cooldown slot.

Placement (the user's, with the left cluster moved 100 px further left at the user's request, 2026-12-15; the first drag was not exact):

| block | column dx | cells, top to bottom |
|---|---|---|
| Opener | −450 | CT FC BM (BM on the row where SF starts) |
| Chain | −400 | SF M FB (gap) EM ST; Heart Aiming at −450 left of EM |
| Shadow Slash | −350 | one cell in the row the chain and the middle column leave empty: after FB (steps 7, 22) and before FC in the middle (step 15) |
| 2nd pass only | −400, 25 px under the chain | RR DF |
| Middle | −300 | BS DC MD SM (gap) FC BH GC |
| Buff | 200 | Malicious Cut, up and left of the movement column; Target Chase right of it, above the movement column (user, 2026-12-15: next to the class buff) |
| Movement | 250 | NS GG BO CC BJ |
| Fillers, then PvP | 325 | CS SC, 25 px gap, DD TK |

Shadow Slash's cell removes the empty step-15 cell of the earlier E.

### New skills on the right (BDO Codex, read 2026-12-15)

All five pages carry "Can be added to a Quick Slot".

| code | skill | codex_id | input | cooldown_s | slot |
|---|---|---|---|---|---|
| BO | Absolute: Boss Slaughter | 3129 | Shift + F | 9 | cooldown |
| CS | Succession: Crescent Slash (cooldown from Absolute 3113) | 5321 | S + LMB | 7 | cooldown |
| SC | Absolute: Shadow Clone | 3116 | quick slot | 10 | quickslot |
| DD | Absolute: Death's Descent (the grab) | 3107 | E | 15 | quickslot (user: needs one) |
| TK | Absolute: Throwing Kick | 3105 | F | 5 | quickslot (user: needs one) |

Icons: `pnw_skill_<codex_id>.webp`, saved as `icons/<code>.webp`.

### Quickslot keys (layout E)

| key | skill | why |
|---|---|---|
| 1 | Blade Spin | needs a quickslot (no key), loop order |
| 2 | Ghost Claw | same |
| 3 | Shadow Clone | needs a quickslot |
| 4 | Death's Descent | needs a quickslot |
| 5 | Throwing Kick | needs a quickslot |
| 6 | Malicious Cut | class buff; on the user's F4 (user, 2026-12-15) |
| 7 | Target Chase | no Stamina while sprinting; on the user's F1 (user, 2026-12-15) |
| 8 | Ninja Step | has a key; on a quickslot to show its cooldown |
| 9 | Block Jump | same |
| 10 | Fox Claw | repeat of a skill in a cooldown slot |
| 13 | Concealment | needs its own quickslot: many players have it locked; rarely used in combat. Moved off 6 for the class buff; 13 is the first quickslot free in every layout (agent's pick, 2026-12-15) |

Ninja Step and Block Jump at 8 and 9 fit none of the user's three groups; placing
them between the buff and the repeat is the agent's pick.

The user binds quickslots 6 and 7 to F4 and F1
([`edit-experiments.md`](../ui-file/edit-experiments.md), 2026-12-15).
The app does not change keybinds ([decision 0007](../../../specs/decisions/0007-slot-contents-and-keybinds.md)),
so the class buff on F4 and Target Chase on F1 come from the slot each skill is put in.

Target Chase III ([BDO Codex 1670](https://bdocodex.com/us/skill/1670/), read 2026-12-15):
↓ + Q, cooldown 20 s, MP 30, no Stamina and Sprint speed +20% for 20 s, not
out of combat, can be added to a quickslot (Ninja: with the shortsword).
On PC ↓ is S, and S + Q is also Shuriken Flight in Succession, so the
quickslot is how it is used here; which one S + Q casts is `unverified`.

### Positions and slots (layout E)

Layout `ninja-succession:l2-e` in [`layouts.json`](layouts.json): 19
cooldown slots and 11 quickslots. The link to `ninja-succession/L2` there
holds the step numbers each slot serves and the inputs shown on BM, BH and
DF.

### Slot assignment for the game file (layout E)

Positions belong to slot numbers, not skills. Written on 2026-12-15 with the
game closed: positions to the general (live `UIData`) layout by
`../../../scripts/research/ui_write_general.py` (presets untouched), slot
contents to the Ninja's character file by
`../../../scripts/research/ui_write_slots.py`, both reading layout E from
`layouts.json`. Skill numbers are the maximum-rank BDO Codex ids (decision
0006), listed in `ui_write_slots.py`. Seen in game on 2026-12-15 (user
screenshot): every icon in its planned place, so `CDn` = `SlotNo` + 1 and
`QSn` = file `Key` n − 1 hold. The keys a player presses are their own
quickslot bindings, which the app keeps (decision 0007); the "key" numbers in
"Quickslot keys (layout E)" are slot numbers QS1 to QS13. Unused slots are
hidden (decision 0007), among them CD4 (Ninja Step, kept in the file). A
quickslot's box is 15 px taller than its icon (the key label sits on top),
so it is placed 15 px higher than its cell.

Before that write, the Ninja already had Shadow Slash, Shadow Stomp, Cut
Throat, Heart Aiming, Moon Dive, Decapitation and Ghost Greeting in the
slots E uses for them; CD2 held Block Jump; CD9 to CD19 and QS1 to QS10
were empty.

Input guide as written to the game (2026-12-15): the memo under each
cooldown slot is the input from "Input shown on a slot", with Shift written
`^` (user: `Shift` is too long, and the arrow shows garbled, see
`../ui-file/edit-experiments.md`). Rows use the +20% input-guide spacing
(the user's pick) and columns a 12 px gap (every horizontal offset × 1.24,
user 2026-12-15), so memos of side-by-side slots do not overlap. Quickslots get no memo: their key
label already shows the key.

## Input-guide spacing

Some players show an input guide on their slots. It always appears under
each slot, so the spacing is only vertical: columns stay touching, rows get
a gap (user, 2026-12-15, with a screenshot of their Drakania UI, where each
row of cooldown slots touches side by side and the inputs show under it).
The community method (user; `unverified` beyond that): raise the interface
scale by 20 to 25%, place the slots, then set the scale back.

The layout manager models it with a "Rows" setting (touching, +20%,
+25%): every vertical offset from the screen centre is multiplied by 1.2
or 1.25; slot sizes stay. At +25% the gap between rows is 12.5 px, at +20%
10 px. A "Columns" setting does the same for horizontal offsets (+24% gives
a 12 px gap). The positions in `layouts.json` stay at touching spacing.

Not known: about which point the game scales a slot's position when the
interface scale changes (screen centre, the slot's own corner or centre).
The layout manager assumes the screen centre.

## Backdrop

The user's character in `backdrop.png` is Noureo (family Ichiroku, guild
Shadow_Isekai), the nameplate at the centre. The nameplate left of the
character (Sakura11) is another player and does not limit placement
(user, 2026-12-15).

## Open questions

- Which of A, D and E reads better in game (user is testing), or a mix.
- In D, whether an empty cell under a column reads as "this skill again"
  in play.
- In E, the side-cell rule only reproduces L2 while the player stays near
  the loop's timing: 0.57 s faster and Shadow Slash is not ready yet when
  reached; about 2.7 s slower and Heart Aiming is ready on the 2nd pass.
- Whether Blade Spin and Ghost Claw need a cooldown slot at all, since their
  quickslots show the cooldown too. Dropping them would free two cooldown
  slots.
- The backdrop's UI scale is taken as 1.00 (the scale in the user's
  `GameOption.txt` on 2026-12-14, `../ui-file/format.md`).
- Whether the game keeps a centre cluster at the same offset from the
  centre when the resolution changes; the layout manager assumes it does.
- How far from the character is far enough: 250 px is the agent's pick.
- Row rather than square for the movement skills, and its height (top
  at 200 px above the centre, clear of the character's name in the
  backdrop), are the agent's pick.
