# UI layout for Succession Ninja freestyle (no combo)

Checked: 2026-12-18. Region: NA/EU. Patch: live as of 2026-12-16 (data files).
Layout `ninja-succession:freestyle` in [`layouts.json`](layouts.json). It has
**no link to a combo**: there is no order to play, only strings to choose
from. The idea (strings as rows inside role zones), the skill set, what the
buffs row holds, where Red Rain goes, the filler rows and where the copies
go were chosen by the user on 2026-12-18; the cell positions are the
agent's. Not tried in game.

Sources: damage and cooldowns [`../ninja-succession/skills.md`](../ninja-succession/skills.md)
(Tables 1 and 2, S01 and S04); times and link rules
`specs/ninja-succession-timings.md`; strings `specs/ninja-succession-strings.md`;
what players do [`../ninja-succession/freestyle.md`](../ninja-succession/freestyle.md);
quickslot rules [`../ninja-succession/quickslot-skills.md`](../ninja-succession/quickslot-skills.md).

## How to read it

- **Zones by role**, left of the character, top to bottom: buffs and
  debuffs, main damage, fillers and reposition, with more space between
  zones than between rows. The right side is C1's.
- **A row is read left to right.** Start at any cell and play to the end of
  the string: the skill to the right is what makes the one before it fast.
- **An empty cell inside a row ends a string**; the next cell starts
  another one. The filler rows hold two strings each.
- **Empty cells at the start of a row stand for the skill above the last of
  them**: the row starts with that same skill (user, 2026-12-18). Fox Claw
  is shown once; it flows into Black Moonlight on its own row or into
  Beheading on the row below, which has no cell under Blade Spin or Fox
  Claw.
- Copies (quickslots 10 to 12, and cooldown slot 3) show a skill a second
  time so each string is whole. Pressing a quickslot copy works too. A
  quickslot-only skill (Blade Spin) can also be shown in a cooldown slot,
  but is pressed only from its quickslot (user, 2026-12-18).

Why strings: many skills lose most of their value played alone, so the
layout must show the follower next to each skill. `dps_pct_s` is the
community sheet's (`published`, S01 Table 2):

| skill | fast version | dps_pct_s | played alone | dps_pct_s | fast / alone |
|---|---|---|---|---|---|
| Shuriken Malice | cut by Evasive Malice (T01, 3 frames) | 513162 | T18, 19 frames | 73664 | 7.0 |
| Heart Aiming | cut by Malice or Fatal Blow (T02, 11) | 238927 | T08, 24 frames | 109508 | 2.2 |
| Black Moonlight | flow from Fox Claw (T03, 29) | 161235 | T13, 53 frames | 88223 | 1.8 |
| Decapitation | cut by Moon Dive (T12, 50) | 90223 | T30, 95 frames | 47486 | 1.9 |
| Moon Dive | cut by Smokescreen or Cut Throat (T11, 34) | 92067 | T24, 51 frames | 61378 | 1.5 |
| Beheading the Dead | flow from Fox Claw (T16, 59) | 77358 | T26, 75 frames | 57957 | 1.3 |
| Ghost Claw | played in full (T15, 50) | 84266 | cut early (T38, 33) | 31914 | 0.4: never cut |

## Which strings go where

String damage per second with our timings (`computed`, strings table of
`specs/ninja-succession-strings.md`); C1 as a whole is 104670 `%/s`:

| string | skills | dps_pct_s | zone |
|---|---|---|---|
| ST01 | Malice, Evasive Malice | 113867 | not shown as a row (see Open questions) |
| ST13 | Blade Spin, Shuriken Flight | 113783 | main |
| ST04 | Blade Spin, Fox Claw, Black Moonlight | 112846 | main |
| ST02 | Shadow Slash, Heart Aiming, Evasive Malice | 105682 | main, without its Shadow Slash |
| ST06 | Malice, Shadow Stomp, Cut Throat | 91364 | fillers |
| none (single skill) | Ghost Claw | 84401 | main |
| ST05 | Fox Claw, Beheading the Dead | 84314 | main |
| ST07 | Cut Throat, Decapitation, Moon Dive, Smokescreen | 77499 | fillers |
| ST10 | Fatal Blow, Red Rain | 73074 | not used |
| ST17 | Red Rain, Dark Frenzy | 49792 | fillers |

- **Heart Aiming and Evasive Malice are damage, not buffs** (user,
  2026-12-18: their buffs are not important). They open a main-damage row.
  Heart Aiming needs Shadow Slash just before it, which players know (the
  only other way is from Concealment, not used in PvE; user, 2026-12-18),
  so the row does not repeat Shadow Slash.
- **Red Rain and Dark Frenzy are fillers.** Fatal Blow into Red Rain is not
  a Red Rain string: Fatal Blow flows into most skills (sheet T09). Red
  Rain into Dark Frenzy is a real flow (hold S + RMB; S13, 3 times, cuts Red
  Rain by 5 to 11 frames), but both are slow per second. Red Rain is still
  worth casting when the 10 s skills are down: a big single hit, and it
  renews the DP debuff.

## Rows

`*` = a copy, `·` = an empty cell.

| zone | row, left to right | strings | evidence |
|---|---|---|---|
| Buffs and debuffs: open with it, come back when one drops | Beheading the Dead, Malice, Fatal Blow, Shadow Slash | OP4 | DP debuff, melee AP and attack speed in 0.75 s (strings spec). Shadow Slash is the most important buff (user, 2026-12-18) |
| Main damage: press the moment it is up | Blade Spin, Fox Claw, Black Moonlight, Ghost Claw | ST04, then Ghost Claw played in full | C1 steps 7 to 10. S12 demonstrates ST04; S06 Blade Spin into Fox Claw 4 times, Fox Claw into Black Moonlight 4 |
| | ·, ·, Beheading the Dead* | ST05: Fox Claw's other flow | S06 Fox Claw into Beheading 5 of 14; S12 demonstration |
| | Heart Aiming, Evasive Malice, Blade Spin* (cooldown slot 3), Shuriken Flight | ST02 without Shadow Slash, then ST13 | Evasive Malice into Blade Spin is OP6; S13 Blade Spin into Shuriken Flight 7 of 10. Heart Aiming is followed by Evasive Malice or Malice 7 of 7 times (S06) |
| Fillers and reposition | Malice*, Shadow Stomp, Cut Throat, ·, Red Rain, Dark Frenzy | ST06; ST17 | S06 Shadow Stomp into Cut Throat 5 of 5; S12 names the string |
| | Cut Throat*, Decapitation, Moon Dive, Smokescreen, ·, Crescent Slash | ST07; Crescent Slash alone, a 7 s filler | ST07 is the order seen in footage. Crescent Slash has no measured time |

The buffs and main rows end at the same inner edge, nearest the character;
the filler rows are six cells wide and start one cell further out.

## Slots

Every cooldown slot is used. Skills C1 has keep C1's slot number, so the
written file changes as little as possible.

| slot | skill | slot | skill | slot | skill | slot | skill |
|---|---|---|---|---|---|---|---|
| 0 | Shadow Slash | 5 | Heart Aiming | 10 | Shuriken Flight | 15 | Beheading the Dead |
| 1 | Crescent Slash | 6 | Moon Dive | 11 | Shuriken Malice | 16 | Red Rain |
| 2 | Shadow Stomp | 7 | Decapitation | 12 | Fatal Blow | 17 | Dark Frenzy |
| 3 | Blade Spin (copy) | 8 | Fox Claw | 13 | Evasive Malice | 18 | Boss Slaughter |
| 4 | Cut Throat | 9 | Black Moonlight | 14 | Smokescreen | 19 | Ghost Greeting |

Slot 3 was free in C1. It holds Blade Spin's second cell as a cooldown only:
Blade Spin is pressed from quickslot 1. The game accepts it there (user,
2026-12-18).

Quickslots 1 to 9 and 13 hold the same skills as in C1, so the user's keys
(1 to 5, F4, F1, 8, 9 on quickslots 1 to 9) do not move:

| QS | skill | why |
|---|---|---|
| 1 | Blade Spin | quickslot only |
| 2 | Ghost Claw | quickslot only |
| 3 | Shadow Clone | quickslot only |
| 4 | Death's Descent | as C1 |
| 5 | Throwing Kick | quickslot only once Cut Throat is learned |
| 6 | Malicious Cut | class buff, 180 s |
| 7 | Target Chase | as C1 |
| 8 | Ninja Step | movement, shown for its cooldown |
| 9 | Block Jump | movement, shown for its cooldown |
| 10 | Malice (copy) | first filler row, as C1's copy |
| 11 | Cut Throat (copy) | second filler row; was C1's Fatal Blow copy |
| 12 | Beheading the Dead (copy) | Fox Claw's Beheading branch; was C1's second Malice copy |
| 13 | Concealment | as C1 |

Cut Throat's skill number (2078) was added to the quickslot table of
`ui_write_slots.py`.

Input guide: the layout's own `inputs` show Black Moonlight as `LMB` (flow
from Fox Claw, as in C1) and Dark Frenzy as `hold S+RMB` (flow from Red
Rain). The memo is per skill, not per slot, so Beheading the Dead shows
`^+E`, the input of its cooldown slot in the buffs row.

Left out on purpose (user, 2026-12-18): Ankle Cutter, Godslayer: Force Palm
and Ghost Slash. Not in any Ninja layout: Illusion of Restraint, Shackles.

## Open questions

- **Can two cooldown slots hold the same skill?** Not known; the user will
  test it by writing a file with one skill in two cooldown slots and opening
  the game. If it works, Shadow Slash gets a second cell in front of Heart
  Aiming (user, 2026-12-18), and Evasive Malice could get one after the
  filler row's Malice, giving ST01, the best string, a place.
- Ghost Claw also gives attack speed +15%, like Shadow Slash. It sits with
  main damage because it is 8% of C1's damage.
- Not tried in game: positions, copies and the input guide.
