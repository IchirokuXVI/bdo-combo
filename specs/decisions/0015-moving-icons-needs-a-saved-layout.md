# 0015: Moving icons needs a saved, unlocked layout

Status: accepted
Date: 2026-12-16
Decided by: project owner

## Context

Icons of a layout can be moved on the combo page. Without a guard, a user
could move one by accident, or change a ready-made layout.

## Decision

1. A layout opens locked: its icons cannot be moved.
2. An unlock button lets the user move them, and add slots and choose their
   skills ([decision 0020](0020-building-a-layout-in-place.md)).
3. Only a saved layout can be unlocked. For any other layout, the user has
   to save it first ([decision 0012](0012-library-save-and-apply.md)).

## Alternatives considered

- Icons can always be dragged: drawn as a hint in the first mocks; replaced
  by the owner with the unlock button.

## Consequences

- A ready-made layout never changes. The user edits the copy they saved.
