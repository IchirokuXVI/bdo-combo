# 0029: React Router, with hash addresses

Status: proposed
Date: 2026-12-18
Decided by: project owner (answer of 2026-12-18; waiting for acceptance)

## Context

The navbar's pages (Browse, Library, Combo builder) need to open, and the
Browse filters need to survive Back and a reload. The app is served by
GitHub Pages under `/bdo-combo/`
([decision 0026](0026-main-and-production-branches.md)), which serves only
files: an address such as `/bdo-combo/library` has no file and gets the
site's 404 page.

## Decision

1. The app uses React Router (package `react-router`).
2. Addresses use the hash: `/bdo-combo/#/`, `/bdo-combo/#/library`,
   `/bdo-combo/#/builder`. The part after `#` is the page and its filters,
   such as `#/?show=layouts&class=Ninja&loops=1`.
3. An address the app does not know opens Browse.
4. Only the wrapper of a page reads the address. Pages and components take
   their values from outside and know no router.

## Alternatives considered

- Plain paths (`/bdo-combo/library`) with a copy of `index.html` as
  `404.html`: GitHub Pages answers such a page with status 404, and the
  trick does not work when the app is opened from a file.
- No router, only the app's own state: Back, a reload and a shared address
  would lose the page and the filters.

## Consequences

- Works on GitHub Pages and from a file with no server setting.
- Addresses carry a `#`. Moving to plain paths later means changing the
  router's history and keeping old `#` addresses working.
- `Navbar` links are the hash addresses; the navbar still renders plain
  links.
