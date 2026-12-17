# 0022: The app's interface is built with Storybook

Status: accepted
Date: 2026-12-17
Decided by: project owner

## Context

Several agents will build the screens. Each needs to see which parts already
exist, and the owner needs to check a part in every state without
reproducing that state in the app. [Storybook](https://storybook.js.org/docs)
shows the app's real components, each state as a saved example (a "story").

## Decision

1. Using Storybook is mandatory for the app's interface. Every component and
   every screen has stories.
2. Every interactive component has a test in its stories, as Storybook
   suggests. This is an exception to the rule in `AGENTS.md` that the
   default is no new test.

The steps are in [ui-workflow.md](../ui-workflow.md).

## Alternatives considered

- Checking only in the running app: rare states are hard to reach, and
  agents cannot list the parts that exist.
- The project's stricter test rules for components too: rejected by the
  owner in favour of Storybook's suggestion.

## Consequences

- The interface technology must be one Storybook supports.
  Its agent features work with React, Vue 3, Angular, Svelte, Web Components
  and SolidJS ([supported frameworks](https://storybook.js.org/docs/ai/connect#supported-frameworks),
  Storybook 11, read 2026-12-17).
- Storybook cannot start before the first component.
- Storybook [warns](https://storybook.js.org/docs/writing-tests/interaction-testing)
  that these tests are costly to keep when every component has them, so parts
  that only show something have none.
- A change to the interface is not finished while its stories are stale.
