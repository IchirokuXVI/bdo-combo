# 0010: The app is local for now and ships with combos and layouts

Status: accepted
Date: 2026-12-16
Decided by: project owner

## Context

App design starts. The aim is a web page where players create, save and
share combos and layouts. Accounts and online storage are not designed yet.

## Decision

1. Users can create combos and layouts, save them, and share them.
2. For now everything is saved locally, on the user's computer.
3. The app comes with a set of ready-made combos and layouts.
4. Every combo and every layout belongs to exactly one class.

## Alternatives considered

None discussed. This records the owner's brief of 2026-12-16.

## Consequences

- Sharing is part of the product but cannot work online while everything is
  local. How it works is an open question in
  [`../app-screens.md`](../app-screens.md).
- A combo and a layout can only be linked ([decision 0009](0009-combos-and-layouts-many-to-many.md))
  when they are for the same class.
