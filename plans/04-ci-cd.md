# Plan 04: Check pull requests and deploy to GitHub Pages

Written: 2026-12-17. This plan is disposable. Durable results go to
`AGENTS.md` and `specs/`. Read `AGENTS.md` first.

## Goal

Carry out [decision 0026](../specs/decisions/0026-main-and-production-branches.md)
(`accepted`) and add checks: every pull request is checked before it can
merge, and an update to `production` puts the site on GitHub Pages at
`https://ichirokuxvi.github.io/bdo-combo/`.

When this plan and the decision disagree, the decision wins. Stop and report.

## Rules for this work

- Steps 1 to 5 are one branch and one pull request into `main`. Suggested
  branch: `chore/ci-cd`.
- Steps 6 to 8 change GitHub's settings or publish the site. Ask the owner
  before each one, and do them only after the pull request is merged.
- Add no packages and no outside service.
- The decision covers the branches and the host. Squashing into `main`, the
  optional scope in titles and the ruleset values of step 6 are proposed
  here. Pull requests were merged with merge commits until now. Confirm them
  with the owner before step 5 writes them into `AGENTS.md`.
- Never loosen a check to make it pass. Report the failure.
- Pin every action to the full commit below, with its version in a comment.

## Inputs

Checked on 2026-12-17.

| Fact | Value |
|---|---|
| Repository | `IchirokuXVI/bdo-combo`, public, personal account |
| Settings now | default branch `main`; no rulesets, environments or Pages site; workflow token read-only by default |
| Checks on a clean copy of `d323901` (Windows, Node 22.17.1) | install, lint, build, story tests and Storybook build pass, in under 20 seconds in total |
| `research_data.py` | no problems found |
| The same checks in a Linux container with Node 26.14.0 | all pass, with `playwright install --with-deps chromium` and `research_data.py` |
| With `base: '/bdo-combo/'` in `vite.config.ts` | build, story tests and Storybook build still pass; built files load from `/bdo-combo/assets/` |

| Action | Version | Commit |
|---|---|---|
| `actions/checkout` | v7.0.1 | `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| `actions/setup-node` | v7.2.0 | `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` |
| `actions/configure-pages` | v6.0.0 | `45bfe0192ca1faeb007ade9deae92b16b8254a0d` |
| `actions/upload-pages-artifact` | v5.0.1 | `184611a949513b20f61dfa428290541c8711cfdf` |
| `actions/deploy-pages` | v5.0.1 | `368f82528645a54fb793d4d04e342629a3f51346` |

Sources: [Vite, GitHub Pages](https://vite.dev/guide/static-deploy),
[GitHub, custom Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages),
[GitHub, secure use](https://docs.github.com/en/actions/reference/security/secure-use),
[Playwright, CI](https://playwright.dev/docs/ci).

## Steps

### 1. Prepare the project

- `vite.config.ts`: add `base: '/bdo-combo/'`, with a comment saying it is
  the site's path on GitHub Pages and changes if the repository is renamed.
  The dev server's address then ends in `/bdo-combo/` too.
- `.nvmrc`: `26`, the newest long-term version, supported until
  2029-04-30. The workflows read it. The owner's computer had Node 22.17.1
  when this plan was written, so tell them to install Node 26 to match.
- `package.json`: set `engines.node` to `>=22.12.0`, which is what
  `AGENTS.md` says, so Node 22 keeps working on a computer. Run
  `npm install` so the lock file matches.

### 2. Write `.github/workflows/checks.yml`

| Part | Value |
|---|---|
| Runs on | `pull_request` into `main` or `production`; `push` to `main`; `workflow_call` |
| Permissions | `contents: read` only |
| Concurrency | group `checks-${{ github.event.pull_request.number || github.sha }}`; `cancel-in-progress` only when the event is `pull_request` |
| Job | one, id `checks`, no `name:`, `ubuntu-latest`, 15 minute limit |

The rulesets require the check by the exact name `checks`. A `name:` or a
matrix would change it, and pull requests would wait for ever. In a deploy
run the same job shows as `verify / checks`; that is expected. The group
uses the commit on `main` so that merging several pull requests in a row
does not cancel the runs still waiting.

Steps of the job, in order:

1. Checkout, with `persist-credentials: false`.
2. Set up Node, with `node-version-file: .nvmrc` and `cache: npm`.
3. `npm ci`
4. `npm run lint`
5. `npm run build` (includes the type check)
6. `npx playwright install --with-deps chromium`
7. `npm test`
8. `npm run build-storybook`
9. `python3 scripts/research/research_data.py`

Do not add path filters: a required check that is skipped by one stays
pending and blocks the merge. `[skip ci]` in a commit message does the same. Do not cache the browser: Playwright advises
against it. The run on `main` is there because two pull requests can each
pass and still break together.

### 3. Write `.github/workflows/pr-title.yml`

A separate file, so that editing a title does not run every check again.

- Runs on `pull_request`, types `opened`, `edited`, `reopened`,
  `synchronize`, into `main` or `production`.
- `permissions: {}`. One job, id `pr-title`, no `name:`, without a checkout.
- Concurrency group `pr-title-${{ github.event.pull_request.number }}`, with
  `cancel-in-progress: true`, so the latest title wins.
- Pass the title through `env`. Never put `${{ ... }}` with the title inside
  the script: a title could then run commands.
- Bash pattern. Keep it in a variable, set `LC_ALL=C` and test with
  `[[ $TITLE =~ $re ]]`:

```text
^(feat|fix|docs|refactor|test|chore)(\([a-z0-9-]+\))?!?: [a-z0-9].*[^. ]$
```

- It accepts the nine titles of pull requests 1 to 9. It refuses `Feat: x`,
  `feat(ninja) x`, `feat: ends.`, `feat: Add a thing`, `update stuff` and
  GitHub's own `Revert "..."`.
- On failure, print the expected form and point to `AGENTS.md`.

The scope is optional because pull request 8 was merged without one. Only
the first letter of the summary is checked for lower case, because titles
name combos such as C5 and EL.

### 4. Write `.github/workflows/deploy.yml`

Runs on `push` to `production` and `workflow_dispatch`. Concurrency group
`pages`, with `cancel-in-progress: false` so that a deploy is never cut off.
No permissions at the top level (`permissions: {}`).

| Job | Needs | Permissions | Does |
|---|---|---|---|
| `verify` | | `contents: read` | `uses: ./.github/workflows/checks.yml` |
| `build` | `verify` | `contents: read`, `pages: read` | checkout, Node without `cache`, `npm ci`, `npm run build`, `configure-pages`, `upload-pages-artifact` with `path: dist` |
| `deploy` | `build` | `pages: write`, `id-token: write` | `deploy-pages`, with environment `github-pages` and its `page_url` as the address |

`build` and `deploy` have `if: github.ref == 'refs/heads/production'`,
because `workflow_dispatch` can be started from any branch.

Only `dist` is published: no Storybook, specs, designs or research files.

### 5. Update `AGENTS.md`, check and open the pull request

In `AGENTS.md`:

- Folders: add `.github/`, the GitHub Actions workflows, permanent.
- Pull request titles: the scope is optional, and `release` is a scope.
- Branches: link decision 0026. Work branches start from `main`, except an
  urgent fix (decision 0026, point 5). Only the user merges into `main` or
  `production`. Pull requests into `main` are
  squashed, so the title becomes the commit; a release, or `production`
  merged back into `main`, uses a merge commit. Release title:
  `chore(release): <what it publishes>`.
- Branches: the commands for trying `main` before a release,
  `npm run build` and then `npm run preview`.
- Branches: the steps of "Undoing a release" below. This plan must not be
  their only home.

Leave the section between Storybook's markers alone, if the file has them.

Before opening the pull request (when the owner asks for it):

- run every command of step 2 on a clean copy;
- run `npm run preview` and open `/bdo-combo/`: the app shows, with no
  failed request;
- run `npm run storybook`: the stories open;
- try the title pattern on the examples in step 3.

After opening it, both `checks` and `pr-title` must pass on GitHub. Then
prove that they can fail, on the same branch (ask first, it needs pushes):
edit the title to a wrong one, and push a commit with a type error. Restore
both.

### 6. Protect `main` and set the merge options (ask first)

After the owner merges the pull request:

| Setting | Value |
|---|---|
| Squash commit title and message | pull request title and description |
| Ruleset `main`, target `main` | pull request required, 0 approvals; merge methods `squash` and `merge`; required checks `checks` and `pr-title`, from GitHub Actions; no deletion; no force push; nobody can bypass |
| Ruleset `production`, target `production` | the same, except that the only merge method is `merge` |

- Approvals are 0 because GitHub does not let you approve your own pull
  request.
- Do not require branches to be up to date. It would force an update of
  every open pull request after each merge, and of `main` at each release.
- Turn on the `production` ruleset in step 8, after the branch exists: its
  rules might otherwise block creating it (not verified).
- A pull request that is already open gets no checks until it is pushed to
  or reopened.

### 7. Turn on GitHub Pages (ask first)

- Settings, Pages: source "GitHub Actions".
- Environment `github-pages`: create it if it does not exist yet. Set its
  deployment branches to "selected branches", with `production` as the only
  one. Check this by reading the setting back. GitHub may have filled in the
  default branch, `main`, and the deploy would then be refused. This setting
  is what stops any other branch from publishing.

### 8. Make the first release (ask first)

This makes the site public. The app was only a heading when this plan was
written, so ask whether to publish now or wait for the first screen.
Steps 1 to 7 are useful without it.

1. Create `production` from the tip of `main` and push it. That starts the
   first deploy.
2. Turn on the `production` ruleset.
3. Open the site. The app shows, with no failed request in the browser.
4. At the next release, check the normal path: a pull request from `main` to
   `production`, both checks pass, merge commit, and the site updates.

## Undoing a release

1. On a branch from `production`, run `git revert -m 1 <release merge>`.
   Open a pull request into `production` and merge it. That deploys the
   version before the release. Title it like
   `fix(release): revert <what>`: GitHub's own `Revert "..."` title fails
   the title check.
2. Merge `production` back into `main`, with a merge commit. From here
   `main` no longer has the release's changes.
3. On the branch that fixes the problem, run `git revert <revert commit>`
   to bring the changes back, add the fix, and merge it into `main`.
   Merging `main` into `production` again without this step would not
   bring them back.

## Out of scope

- A preview site for each pull request: GitHub Pages has no public support
  for it, and another host would be an outside service.
- A staging site, version numbers, generated patch notes and automatic
  dependency updates.
- Opening a page's address directly. GitHub Pages answers 404 for addresses
  that exist only inside the app. Whoever adds the router has to handle it.

## Done when

- [ ] A pull request with a type error or a wrong title cannot be merged.
- [ ] Merging into `main` deploys nothing.
- [ ] `main` and `production` cannot be deleted, force-pushed or pushed to
      directly.
- [ ] After the first release, an update to `production` deploys the site,
      and only `production` can.
- [ ] `AGENTS.md` describes the branches and the workflows as they are.

Report what was checked and how, the links to the runs, and any step the
owner put off. No test is added: the workflows run the tests that exist.
