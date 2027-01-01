# 0096: The Library starts on all classes, and the app's name opens it

Status: accepted
Date: 2027-01-01
Decided by: points 1 and 2 by the project owner, 2027-01-01; points 3 to 5
proposed by the agent, accepted 2027-01-01

Changes [0069](0069-one-class-at-a-time.md), points 2 and 4, for the Library
only. Browse stays as it is.

## Context

The owner expects users to spend more time in their Library than on Browse.
The Library opened on the class shown last, so saved items of other classes
were out of sight until the class was changed.

## Decision

1. The app's name in the navbar opens the Library.
2. The Library opens on "All classes", not on the class shown last.
3. "All classes" is the first choice of the Library's Class field. A chosen
   class is in the address, so a reload, Back and "Back to Library" keep it;
   the navbar opens the Library with no class.
4. With "All classes" the Character field lists the characters of every
   class. Choosing a class keeps the character when it is of that class.
5. What needs one class takes the one shown last, on Browse or in the
   Library, while all are shown: New combo, New layout, saving a layout from
   the game, and Stats.

## Alternatives considered

- "All classes" on Browse too: not asked for, and a list of ready-made items
  of several classes is of little use (0069).
- Asking for the class before New combo: one more step, and the builder has
  the Class field in its header.

## Consequences

- Everything saved is seen at once, as "Library (4)" in the navbar counts it.
- The app's landing page, `#/`, is still Browse.
