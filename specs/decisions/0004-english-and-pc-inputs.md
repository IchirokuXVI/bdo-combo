# 0004: English only and PC inputs only, for now

Status: accepted
Date: 2026-12-15
Decided by: project owner

## Context

Skill names, inputs and UI labels differ by game language and by platform
(PC keyboard and mouse, console controller). Supporting several of either
multiplies the data to collect and check before anything else works.

## Decision

1. The app and its data use English only: skill names, UI element names and
   the app's own text. Skill names follow the NA/EU English client (BDO
   Codex `us` locale).
2. Inputs are PC inputs only: keyboard keys and mouse buttons, written as in
   the research (`Shift + RMB`, `S + Q`, quick slot). No controller inputs.

## Alternatives considered

- Several languages from the start: more data to fetch and keep in step,
  with no user asking for it yet.
- Console inputs as well: a second input table per skill, and console UI
  files were not researched.

## Consequences

- One name and one input per skill in every table.
- Adding a language or console later means a new record that supersedes
  this one, plus a name or input column per language or platform.
