# 0023: The interface is built with React, TypeScript and Vite

Status: accepted
Date: 2026-12-17
Decided by: project owner

## Context

Storybook is mandatory, with a test for every interactive component
([decision 0022](0022-storybook-is-mandatory.md)). The screens have a lot of
dragging, dialogs and playback. Agents write most of the code. The app runs
on the user's computer for now, and the aim is a web page
([decision 0010](0010-local-app-with-shipped-content.md)).

## Decision

The interface is built with React and TypeScript, with Vite as the build
tool and Storybook's `react-vite` framework. This does not decide how the
app is packaged or what reads and writes the game's files.

## Alternatives considered

- Angular: the owner already uses it in larger projects. Storybook's Vite
  version for it, the one that runs story tests with the Vitest addon, is
  still [marked as preview](https://storybook.js.org/docs/get-started/frameworks/angular-vite):
  its options may change (read 2026-12-17). Better if the owner plans to
  read and change much of the code in person.
- Vue 3: well supported by Storybook, but no reason found to prefer it here.
- Svelte, Web Components, SolidJS: Storybook's agent-led setup does not
  cover them ([supported frameworks](https://storybook.js.org/docs/ai/connect#supported-frameworks)).

## Consequences

- The approved pages are HTML and CSS, so their layout carries over.
- The same interface works in a browser and inside a desktop app, so
  packaging can be decided later.
- A browser page alone cannot see whether the game is running, which
  [decision 0002](0002-ui-layout-editing.md) requires before writing. Some
  local program is needed, and needs its own decision.
