# UI layout for Awakening Agent: combo rows and full kit

Checked: 2027-01-02. Region: NA/EU. Patch: client 3569. Layout
`agent-awakening:rows` in [`layouts.json`](layouts.json), for both loops of
[`combos.json`](../agent-awakening/combos.json): the main loop `L1` and CIVIL's
loop `L2`. The places and the choice of skills are the agent's.

## Where things are

| Zone | Skills, left to right |
|---|---|
| Left, row 1 | Reaper's Due, Wraith's Lament, Wraithfire, Flow: Wraith Unbound, Grim Reaper's Judgment |
| Left, row 2 | Blink, Death's Clutches, Death's Wake, The Silent Acres |
| Left, row 3 | extras: Vengeful Slash, Wraith Round, Sin, Letusa |
| Right, row 1 | the movement combo of BDO Class Hub (S232): Death's Shadow, Violation, Wraith Hunt, Death Beckons |
| Right, row 2 | more movement: Reap, Ashen Execution, March of the Dead |
| Right, row 3 | the class buff, Gannicus's Burden |

The main loop reads left to right, row 1 then row 2, and skips Blink in the
second pass. CIVIL's loop uses the same slots in another order, without
Reaper's Due.

## Choices

- **Cooldown slots first.** The game shows an input text only under a cooldown
  slot, so all 20 hold skills. The class buff is in a quick slot, with no text.
- **Any skill may go in a cooldown slot**, a follow-up such as Flow: Wraith
  Unbound too (the user, 2026-12-31).
- **Spacing 30% both ways**, as in the layouts of the other classes. Checked in
  the app: no input text reaches the next one, the nearest two are `SFT+WASD`
  and `W + RMB`, about 5 px apart.
- **Left out**: To the Gallows, a grab, which never catches a monster; the
  revolver skills, which neither loop uses; Penance and Nantusa: a
  character has only one of Sin and Penance, and one of Letusa and Nantusa.

## Open questions

- Sin (Shift + X) and Letusa (Shift + Z) do not go on cooldown in their cooldown
  slots in the game: [to-test.md](../game-files/to-test.md), "Cooldown slots that
  do not count down".
