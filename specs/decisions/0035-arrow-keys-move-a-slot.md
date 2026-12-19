# 0035: The arrow keys also move a selected slot

Status: accepted
Date: 2026-12-19
Decided by: project owner

## Context

[Decision 0020](0020-building-a-layout-in-place.md), point 1, lets slots be
moved only with drag and drop. That leaves out people who cannot drag, and
makes a small correction hard.

## Decision

1. While a layout is unlocked, the arrow keys move the selected slot, one
   grid line for each press.
2. This replaces "moved only with drag and drop" in point 1 of decision 0020.
   Its other points stay: new slots are still added by dragging.

## Alternatives considered

- Drag and drop only, as decision 0020 said: some people could not move a
  slot at all.

## Consequences

- A slot must be reachable and selectable with the keyboard while the layout
  is unlocked.
- Adding a slot still needs dragging.
