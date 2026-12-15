# 0001: Plans are disposable, specs are the source of truth

Status: accepted
Date: 2026-12-14
Decided by: project owner

## Context

The project is built mostly by AI agents. They need stable facts to work from
and separate, throwaway instructions for each piece of work. Several models
may be used, so nothing can depend on one vendor's file format.

## Decision

- `specs/` holds the decisions and facts needed to build the app. It is kept
  current: living specs are rewritten in place, and choices that are costly
  to reverse are logged as numbered decision records with a status.
- `plans/` holds instructions for a model. A plan can be deleted once done.
  Durable results move into `specs/` first.
- `AGENTS.md` at the repository root is the single instruction file for all
  agents. No `.claude/`, `CLAUDE.md` or other model-specific formats.

## Alternatives considered

- A spec-driven framework (Spec Kit, OpenSpec, Kiro). Not chosen for now:
  they add tooling and are aimed at code changes; this phase is research.
- Decision records only. Not chosen: an agent would have to replay the whole
  history to learn the current state.
- Living specs only. Not chosen: the reason behind a choice gets lost, and
  agents then re-argue or silently undo it.

## Consequences

- Each task must update the affected spec, or the spec goes stale.
- When application code exists, acceptance criteria in specs should become
  tests, which is the most reliable guard against drift.
