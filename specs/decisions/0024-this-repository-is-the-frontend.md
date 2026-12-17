# 0024: This repository is the frontend, with no backend for now

Status: accepted
Date: 2026-12-17
Decided by: project owner

## Context

The specs called this repository the future backend and left open where the
interface code goes. The app is local and ships with its own content
([decision 0010](0010-local-app-with-shipped-content.md)), so nothing in it
needs a server yet.

## Decision

This repository holds the frontend: one plain React and Vite app
([decision 0023](0023-react-for-the-interface.md)). There is no backend for
now. Do not add a server, an API or monorepo tooling.

## Alternatives considered

- A monorepo with Nx from the start: the owner may move to it at some point.
  Not for now.
- The interface in its own repository: not needed while there is no backend.

## Consequences

- The designs, specs, combo data and app code are in one repository.
- The app follows Vite's standard layout. A move to Nx later would move its
  folders.
- Applying a layout still needs something that checks the game is closed
  and writes its files ([decision 0002](0002-ui-layout-editing.md)). A page
  in a browser cannot see whether the game is running. This stays open in
  [app-screens.md](../app-screens.md).
