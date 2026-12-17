# 0018: An icon is 4 x 4 grid cells, and the grid stretches with the spacing

Status: accepted
Date: 2026-12-16
Decided by: project owner

## Context

Rows and columns can be spaced out, which moved icons off a fixed grid. The
owner asked for a fix, saw the stretching grid in the mocks and approved it,
but found 2 x 2 cells for an icon too few.

## Decision

1. An icon covers 4 x 4 grid cells.
2. The grid stretches with the row and column spacing, and an icon stays
   centred in its cells, so snapping works at any spacing.
3. A position is saved with the spacing taken out.

The formulas are in [`../app-screens.md`](../app-screens.md).

## Alternatives considered

- 2 x 2 cells: too coarse (owner, 2026-12-16).
- A fixed grid: icons leave it as soon as there is spacing.

## Consequences

- A cell is 12.5 px at 50 px icons, so a saved position can end in .5 and
  is rounded when written to the game.
- Every position on the older 25 px grid is also on this one.
