# 0011: The landing page lists combos and layouts

Status: accepted
Date: 2026-12-16
Decided by: project owner
Point 2 changed by [0069](0069-one-class-at-a-time.md), 2026-12-26: one class at a time, chosen in the page header

## Context

Players need one place to find a combo or a layout. A combo can have
several layouts ([decision 0009](0009-combos-and-layouts-many-to-many.md)),
but its card has room for one picture.

## Decision

1. The landing page shows combos and layouts.
2. It can be filtered by class, and to show loops only.
3. It can be ordered by DPS and by duration.
4. A combo's card shows a miniature of one of its layouts, never more.

## Alternatives considered

None discussed. This records the owner's brief of 2026-12-16.

## Consequences

- Each combo needs to record which of its layouts is the one on the card.
- A combo without a layout needs a placeholder on its card.
