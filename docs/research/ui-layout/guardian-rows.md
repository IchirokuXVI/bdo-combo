# UI layout for Succession Guardian: combo rows and full kit

Checked: 2026-12-31. Region: NA/EU. Patch: client 3561. Layout
`guardian-succession:rows` in [`layouts.json`](layouts.json), for both combos
of [`combos.json`](../guardian-succession/combos.json): the loop `L1` and
Delynth's combo `C1`. The user asked for one layout to follow the combos that
also has the fillers, the movement skills and the class buff, with the input
of each skill, for a player new to the class. The places and the choice of
skills are the agent's. Not tried in game.

## Where things are

| Zone | Skills, left to right |
|---|---|
| Left, row 1 | the opening both combos share: Mountain Slam, Avalanche Strike, Mutilation, Black Blood Slaughter, Gate Crasher |
| Left, row 2 | Savage Hack (`L1` only), Black Blood Circle, Black Blood Eruption, Claw Reveal and Boulder Crush (`C1` only) |
| Left, rows 3 and 4 | fillers: Torso Ripper, Merciless Smash, Infernal Nemesis, Axe Throw; Omua's Flame, Frigid Wind |
| Right, rows 1 and 2 | movement: Sturdy Step, Fierce Disdain, Juggernaut; Omua's Objurgation, Black Blood's Descent, Sturdy Smite |
| Right, row 3 | the class buff, Omua's Aura |

Both combos read left to right, row 1 then row 2, and skip what they do not
use.

## Choices

- **Cooldown slots first.** The game shows an input text only under a
  cooldown slot, so all 20 hold skills. Three skills that did not fit are in
  quick slots, with no text: Omua's Flame (Shift + Z), Frigid Wind (W + C) and
  Sturdy Smite (LMB after Sturdy Step).
- **Spacing 50% both ways**, so that a text such as `SFT+RMB` does not reach
  the next one.
- **One of each pair that cannot be learned together**: Merciless Smash (not
  Pulverization), Omua's Flame (not Omua's Circle), Sturdy Smite (not
  Mountain's Echo).
- **Left out**: Beast Demolisher (hold RMB), a filler with no cooldown, and
  Evasion and Guard, which have none either. Whether the game takes a skill
  with no cooldown in a cooldown slot is `unverified`. Chokeslam: a grab never
  catches a monster.
