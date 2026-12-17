# 0026: Work merges into main, and production is the live site

Status: accepted
Date: 2026-12-17
Decided by: project owner

## Context

Several pull requests are often reviewed and merged in one sitting. If every
merge deployed, the live site would change at each one. The owner wants a
branch with everything merged, to test it on their computer, and to choose
when to publish.

## Decision

1. `main` is the development branch and the default branch. Work branches
   start from it and come back to it through pull requests. An update to
   `main` deploys nothing.
2. `production` is the live version. It changes only through pull requests,
   normally from `main`. An update to `production` deploys the site.
3. The site is hosted on GitHub Pages for now.
4. A release goes from `main` to `production` with a merge commit, never a
   squash or a rebase.
5. A fix goes to `main` first, then to `production` with a release. When it
   is urgent and `main` is not ready to publish, it branches from
   `production`, merges there, and `production` is then merged back into
   `main` with a merge commit.

## Alternatives considered

- `main` only, deploying at every merge: simplest, but merging five pull
  requests changes the live site five times, before they are tried together.
- `dev` for development and `main` for the live site: the same flow, but the
  default branch and every agent's starting point would have to change, and
  a pull request opened against `main` by mistake could go live.
- `main` only, deploying with a button or a tag: no branch would show what
  is live, and there would be no release pull request to review.

This is the production branch variant of
[GitLab Flow](https://about.gitlab.com/topics/version-control/what-is-gitlab-flow/)
(read 2026-12-17).

## Consequences

- `production` always shows what is meant to be live, and each release pull
  request lists what it publishes.
- Squashing a release would make the two branches look different to Git and
  bring back the same conflicts at each release.
- GitHub Pages serves files only. Anything that needs a server needs a new
  decision, and so does moving to another host.
- Data stays on the user's computer, as in
  [decision 0010](0010-local-app-with-shipped-content.md).
