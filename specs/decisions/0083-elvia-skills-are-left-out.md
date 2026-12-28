# 0083: Elvia skills are left out

Status: proposed
Date: 2026-12-28
Decided by: project owner, in chat on 2026-12-28 (points 1 and 2); the agent
wrote the record, which waits for the owner to accept it

## Context

27 classes have a skill named "Elvia: ...", with a cooldown of 12 or 15 s and
much damage. It needs a buff that only Elvia gives, and that is not always up
there. The app counted these skills as always ready, so many of our best combos
had one.

## Decision

1. Every Elvia skill is ignored, for all classes: no combo, layout, suggestion
   or generated combo offers it.
2. This holds in Elvia too: the buff is not reliable.
3. It is done with an `ignore` entry for each class and spec in
   `overrides.json`, as [0056](0056-our-own-values-over-the-game-files.md) has
   it. So an `ignore` entry may also be for a skill that the game still has and
   that we leave out; its `why` says so.

## Alternatives considered

- A setting "in Elvia, with the buff": the buff comes and goes, so its figures
  would hold only part of the time.
- A rule by name in the app: the skills are named in one place already, and the
  Skills page can then say why each is left out.

## Consequences

- 51 entries, for 27 skills. A new class with an Elvia skill needs its own.
- Saved combos and layouts with one still open; the step counts as a skill the
  files do not know.
- The best combos that had one do less damage than before.
