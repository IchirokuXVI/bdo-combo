# 0048: Skill data from the game's files is stored as pieces, not as fixed times

Status: proposed
Date: 2026-12-23
Decided by: (waiting for the project owner)

## Context

Today a skill has one time per follower, measured at one attack speed. The
game's files hold more: the pieces of a skill, the frame each way out opens
and the frame each hit lands
([`timing.md`](../../docs/research/game-files/timing.md),
[`cancels.md`](../../docs/research/game-files/cancels.md),
[`effects.md`](../../docs/research/game-files/effects.md)). From these the app
can work out any pair at any attack speed. Decision
[0047](0047-reading-the-game-files.md) allows our own numbers only, in our own
shape.

## Decision

1. Each class and spec gets one new file, `game-skills.json`, beside its
   `skills.json`. It names the client version and holds only skills a combo
   can use.
2. A skill holds its number, name, cooldown, costs, damage lines, buffs,
   debuffs, crowd control and protections, and one or more **starts** (slow
   cast, fast cast, dash). A start is a list of pieces.
3. A piece holds `start`, `end` and speed changes in file frames, its speed,
   whether attack speed changes it, its hits and its ways out:

   | part | fields |
   |---|---|
   | hit | `frame`, `line` (which damage line), `buffs` (on monsters), `pvp` |
   | way out | `from`, `to` frame, `skill`, `start` (which start of it), `keys`, `needs` |

4. A value the files do not give is `null`, and a condition we cannot name
   goes into `unsure` on that way out, in words. The app shows "not sure" for
   it. It never calls the pair broken, and never fills the gap with a guess.
5. A cut skill counts only the hits that have landed by the frame it is cut.
6. Buffs keep value, length and stacking place. Which of them count in DPS
   stays with `dps-method.md`.
7. Skill codes do not change. The number of a skill links the new file to
   `combos.json`. A class that gets codes for the first time follows
   [`saved-data.md`](../saved-data.md), "Skill numbers in place of codes",
   before it ships.

Example (Fatal Blow, dash start; frames from client 3554):

```json
{
  "id": "dash",
  "pieces": [
    { "start": 0, "end": null, "speed": 2.0, "scales": true, "next_on_hit": true },
    { "start": 5, "end": 72, "speed": 1.5, "scales": true,
      "changes": [{ "frame": 6, "speed": 2.0, "seconds": 0.12 }],
      "hits": [{ "frame": 14, "line": 1 }, { "frame": 15, "line": 1 }],
      "out": [{ "from": 20, "skill": 4724, "start": "slow", "keys": "S + RMB" }] }
  ]
}
```

## Alternatives considered

- Fixed times per pair, worked out once: a small file, but only right at one
  attack speed, and it hides which hits land before a cut.
- Copying the files' own structure: against decision 0047, and full of values
  the app does not need.

## Consequences

`research-data-files.md` gets the full schema once this is accepted. The app
needs the time rule of `timing.md` in TypeScript, with the stored lengths as
its worked examples. The file is larger than `skills.json`.
