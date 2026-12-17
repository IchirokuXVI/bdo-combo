# 0021: The approved design is the target, kept as web pages in the repository

Status: accepted
Date: 2026-12-17
Decided by: project owner

## Context

The owner approved the screen designs. Building them takes several plans,
written by other agents, so the designs must be easy to find and read from
the repository.

## Decision

1. The approved design is the target for development, for now.
2. New screens and redesigns are made in Claude Design.
3. When a design is approved, its screens are saved as web pages in
   [`docs/design/`](../../docs/design/README.md) in the same piece of work.
   The saved page is the reference, not the Claude Design canvas.
4. Where a design and a spec disagree, the spec wins.

## Alternatives considered

- Pictures of each screen: rejected by the owner.
- A viewer page written for this project: rejected by the owner.
- Penpot: all 37 screens were moved to it on 2026-12-17, then dropped. Most
  layers lost their spacing rules and became fixed positions, changing many
  layers at once was slow, and the file was 14 MB against 2 MB of pages.
- Figma: the free plan allows agents only a few calls a month.

## Consequences

- A page opens in any browser with no tool installed, and agents read its
  layout rules as ordinary HTML and CSS.
- Designing needs the owner's Claude account. The saved pages do not.
- The pages are still: buttons do nothing. Specs say what they do.
