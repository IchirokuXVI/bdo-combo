# 0088: Succession has no skill of the awakening window

Status: accepted
Date: 2026-12-29
Decided by: project owner, in chat on 2026-12-29; written by the agent

## Context

The game's files list a class's awakening skills in a window of their own, but do
not say that Succession cannot have them. Our data gave Succession those that cost no
skill points: the basic attack of the awakening weapon, the awakening class buff and a
few more. The app hid most of them by the skill table, but still offered some, such
as Pirate's Life For Me in combos of Succession Corsair.

## Decision

1. A Succession spec has no skill of the awakening window, whether or not it costs skill points.
2. That includes passives, cores and the awakening class buff.
3. The skills of Elvia are awakening skills, so Succession does not have them. That
   narrows point 3 of [0083](0083-elvia-skills-are-left-out.md): only the 27 specs that
   have the skill keep an `ignore` entry, and none of Succession.
4. A skill of the main weapon stays, also one that can be used with the awakening weapon.
5. Awakening keeps its main-weapon skills. What it cannot have are the `Prime:` and
   `Succession:` skills.

## Alternatives considered

- Hiding them in the app only: the figures of the data, and searches in it, would still count them.
- Taking out only the basic attacks: the owner's rule holds for all of them.

## Consequences

- 101 entries leave the `game-skills.json` files of Succession, 24 of them of Elvia, and 70 the tooltip files.
- In `skill-classes.json` 99 more numbers, lower ranks included, have `spec: Awakening`.
- A saved Succession combo with one still opens; the step counts as a skill the files do not know.
- Changed with it: `game_files_class.py`, `game_files_report.py`, `skill_classes.py`,
  [research-data-files.md](../research-data-files.md) and [classes.md](../../docs/research/game-files/classes.md).
