# UI layout for Succession Drakania: combo rows and full kit

Checked: 2026-12-31. Region: NA/EU. Patch: client 3561. Layout
`drakania-succession:rows` in [`layouts.json`](layouts.json), for both combos
of [`combos.json`](../drakania-succession/combos.json): the loop `L1` and
Menzies' combo `C1`. The user asked for a mix of combo and freestyle with most
of the skills, in an order that shows what is ready. The places and the choice
of skills are the agent's. Not tried in game.

## Where things are

| Zone | Skills, left to right |
|---|---|
| Left, row 1 | use on cooldown: Brimbolt Raze, Brimbolt Strike, Blazing Strike, Sundering Claw, Soaring Claw, Brimbolt Annihilation, then Skewer for ions |
| Left, row 2 | while row 1 comes back: Eviscerate, Embers, Markthanan's Flourish, Ascent, Markthanan's Dominion, Abyssal Fang |
| Left, row 3 | extras: Omnislash, Markthanan's Scale (heal), Markthanan's Breath, Dragon's Assault |
| Right, rows 1 and 2 | movement: Refraction, Dragon's Advance, Markthanan's Wings; Dragonwalk, Azure Onslaught |
| Right, row 3 | the class buff, Dragon's Fury, and Abyssal Advance |

The loop reads left to right, row 1 then row 2, and skips Skewer and Dominion.
Menzies' combo starts on Skewer and comes back to it before row 2.

## Choices

- **Cooldown slots first.** The game shows an input text only under a cooldown
  slot, so all 20 hold skills. In quick slots, with no text: Dragon's Fury,
  Abyssal Advance, Markthanan's Breath and Dragon's Assault.
- **Flow: Brimbolt Wave has no slot**: it is `RMB` right after Brimbolt Strike.
- **Spacing 30% both ways** (the user, 2026-12-31). Checked in the app: no
  input text reaches the next one, the nearest two are about 12 px apart.
- **Soaring Claw, Dragon's Assault and Abyssal Advance must be learned.**

## Open questions

- Which order of the movement skills covers ground fastest: the app has no
  times for four of the five.
