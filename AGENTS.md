# AGENTS.md

Instructions for any AI agent or person working in this repository.
This file is tool-neutral. Do not add model-specific files or folders
(`.claude/`, `CLAUDE.md`, `.cursor/`, and so on). If a tool needs its own
file, make it a one-line pointer to this one.

## Project

A Black Desert Online (BDO) app for building and optimizing skill combos and,
later, generating or editing the game UI layout. This repository is
the frontend, one plain app in React, TypeScript and Vite
([decision 0023](specs/decisions/0023-react-for-the-interface.md)). There is
no backend for now
([decision 0024](specs/decisions/0024-this-repository-is-the-frontend.md)).
The app is called "BDO Combo"; the name may still change. Current phase: building the interface from
the approved screens, starting with Succession Ninja. Application code is in
`src/`; research code is in `scripts/research/`.

## Folders

| Folder | Holds | Lifetime |
|---|---|---|
| `specs/` | Decisions needed to build the app: scope, rules, formulas, data shapes | Permanent, kept current |
| `plans/` | Step-by-step instructions for a model to do one piece of work | Disposable |
| `docs/research/` | Research findings: sourced game data, combos, analysis | Permanent, dated |
| `docs/design/` | Approved screens as web pages: the target for development | Until the screen is built and accepted |
| `src/` | Application code: React components, each with its stories beside it | Permanent |
| `.storybook/` | Storybook's configuration | Permanent |
| `scripts/build/` | Code that adds to the built app: the previews that chats show of links | Permanent |
| `scripts/research/` | Code written to do the research: measuring footage, computing and searching combos | Kept while useful; not application code |
| `.agents/skills/` | Reusable agent skills; `skills-lock.json` records where the installed ones came from | Permanent |
| `.github/` | GitHub Actions workflows: checks on pull requests, the deploy to GitHub Pages | Permanent |

Specs say what we decided. Research says what we found. A research file never
decides anything; when a finding forces a choice, the choice goes in `specs/`.

Application code is allowed (decided by the user, 2026-12-17). It lives in
`src/` and follows the accepted specs. Research code lives in
`scripts/research/`: each file starts with what it is for and how to run it,
and it uses no dependencies beyond the language's standard library unless
the user agrees. A number in a spec or research
file that a script produced names that script.

The app follows Vite's standard layout. Add a new top-level folder to the
table above in the same change.

## Commands

Needs Node 22.12 or newer. The workflows use the version in `.nvmrc` (26);
use the same one to match them. The app is served under `/bdo-combo/`, the
site's path on GitHub Pages, so the dev server's address ends in it too.

| Command | Does |
|---|---|
| `npm install` | installs the packages |
| `npx playwright install chromium` | installs the browser that the story tests and the previews use, once per computer |
| `npm run dev` | runs the app |
| `npm run storybook` | runs Storybook on port 6006 |
| `npm run storybook:stop` | stops the Storybook servers an agent started from this folder; one that is for the user keeps running |
| `npm test` | runs the unit tests (`src/**/*.test.ts`), those that need a browser (`src/**/*.browser.test.ts`) and every story as a test, with the accessibility check |
| `npm run lint` | checks the code with Oxlint |
| `npm run typecheck` | checks the types |
| `npm run build` | checks the types and builds the app into `dist/` |
| `npm run build:previews` | after `npm run build`: adds to `dist/` the pages that Share's links to ready-made items open, with their previews for chats. Without it, and in `npm run dev`, those links open Browse |
| `npm run preview` | serves the built `dist/`, as the live site would |
| `npm run build-storybook` | builds Storybook into `storybook-static/` |

## Installed skills

| Skill | Use it for |
|---|---|
| `component-docs`, `write-stories`, `test-stories`, `ui-review`, `storybook-upgrade`, `storybook-setup` | Storybook, from its makers |
| `vercel-react-best-practices` | how React code performs; skip its Next.js and server rules |
| `vercel-composition-patterns` | how to split and shape components |
| `vite`, `vitest` | configuring the build and the tests |
| `class-combo-layout` | combos and a layout for another class, as a file to import; written here, so not in `skills-lock.json` |

The rules in this file and the specs win over a skill. Add a skill with
`npx skills add <repository> -s <skill> -a universal -p --copy`, which writes
only to `.agents/skills/`.

## Read order

1. This file.
2. `specs/README.md` (the index), then only the specs that touch your task.
3. The plan you were asked to run, if any.

When a plan and a spec disagree, the spec wins. Stop and report the conflict.

## Specs: rules

Specs describe the present state of what we decided. They are not a history
and not a to-do list.

- **One topic per file.** Keep each file short enough to read whole. Split
  when a file covers two topics.
- **Current text only.** Rewrite a spec in place when a decision changes.
  Do not keep "old approach" sections; version control is the changelog.
- **Decisions get a record.** A choice that is costly to reverse, or that
  someone may question later, gets a file in `specs/decisions/` using
  `specs/decisions/TEMPLATE.md`. Decision records are never rewritten in
  meaning: to change one, add a new record and set the old one to
  `superseded by NNNN`.
- **Status is binding.** `accepted` must be followed. `proposed` is not
  binding; do not build on it without asking. `superseded` is history only.
- **Only the user accepts.** An agent may write a `proposed` decision. Only
  the user moves it to `accepted`.
- **Update in the same change.** If your work changes a decided behaviour,
  data shape, formula or assumption, edit the spec in the same piece of work.
  Work is not done while a spec is stale.
- **Every claim has a source.** Game facts (damage, cooldowns, inputs) carry
  a link and the date or patch they were checked against. Mark anything
  without one as `unverified`. Mark our own results as `computed` and point
  to the method spec.
- **Open questions are visible.** Put unknowns in an `Open questions` section
  of the spec they block. Do not guess and move on.
- **Keep the index true.** Add, rename or remove the line in
  `specs/README.md` whenever you add, rename or remove a spec.
- **Checkable over prose.** Where a rule can be a table, a schema, a formula
  or a worked example with numbers, write that instead of a paragraph.

## Plans: rules

- A plan is a brief for one piece of work: goal, inputs, steps, the output
  and where it goes, and how to tell it is done.
- Name: `plans/NN-short-name.md`.
- A plan must not be the only home of a decision. Anything durable that a
  plan produces moves into `specs/` before the plan is finished.
- A finished plan may be deleted. Never cite a plan from a spec.

## Research rules

- Research files live in `docs/research/<topic>/`. Each starts with the date,
  region and patch it was checked against. Re-check and re-date a file rather
  than adding a second copy.
- Write tables with stable column names and one fact per cell, so the data
  can later be moved into whatever format the app uses.
- The ids of ready-made combos and layouts, of zones (`parameters.json`) and of
  ticks are in users' saved files. Before renaming or removing one, read
  [`specs/saved-data.md`](specs/saved-data.md), "Old formats".
- Saved items, the app and the files it reads know a skill by its number. The
  skill codes of Succession Ninja are in `footage-combos.json`, for the scripts
  only ([`specs/research-data-files.md`](specs/research-data-files.md), "combos.json").
- Do not state game numbers from model memory. BDO is patched often and
  memory is out of date. Fetch the source, or mark the value `unverified`.
- Record the region and patch date a value applies to.
- Prefer sources in this order: official patch notes and in-game tooltips,
  skill databases, community sheets with a stated method, written guides,
  videos, forum posts.
- When two sources disagree, record both and the reason you chose one.
- Quote sparingly; summarize and link.
- Record every video, used or only waiting, in
  [`docs/research/videos.md`](docs/research/videos.md) with its creator: a
  page will thank them. How to read one that shows the DPS meter:
  [`docs/research/damage/reading-footage.md`](docs/research/damage/reading-footage.md).

## Interface work

Storybook is mandatory for the app's interface. Before designing, building
or changing a screen or a component, read
[`specs/ui-workflow.md`](specs/ui-workflow.md).

Never leave a Storybook server running after you finish with it: run
`npm run storybook:stop` before you end your turn, also when the work failed
or was cut short. The one exception is a server the user is to look at:
create a review on it, which keeps it for them for an hour. This wins over
the `ui-review` skill, which says to never stop the server. The details are
in [`specs/ui-workflow.md`](specs/ui-workflow.md#how-long-a-storybook-server-runs).

Every interactive component has a test in its stories (decided by the user,
2026-12-17). This is the one exception to the default of no new test; the
other test rules still apply, and they win over the Storybook skills: a story
that only shows something gets no play function.

## Tests: rules

The default is no new test. Finished work does not need a test; it needs to
be verified. Reasons and sources:
[`docs/research/testing/agent-written-tests.md`](docs/research/testing/agent-written-tests.md).

**Add a test only when all four are true:**

1. It protects one of these: a rule, formula, data shape or worked example in
   a spec; a bug that really happened; logic with several cases that are easy
   to get wrong; an action that can damage the user's files.
2. You can name a realistic mistake that would make it fail, and no existing
   test, type check or validator catches that mistake.
3. You saw it fail for that reason: run it before the fix, or break the code
   on purpose, then restore it.
4. It would still pass after a rewrite that keeps the behaviour.

**Do not write tests for:**

| Not worth a test | Example |
|---|---|
| Code with no decisions | getters, constants, plain pass-through, wiring |
| The language, a library or the framework | that JSON parsing works |
| How the code works inside | private functions, call order, that a mock was called |
| A copy of the code | expected value computed with the same formula as the code |
| Cases that cannot happen | a null the type or an earlier check already rules out |
| More of the same case | five inputs that take the same path |
| Coverage | there is no coverage target; never add a test to raise a number |
| Large snapshots | whole-page or whole-file output nobody will read in a diff |

**When you do write one:**

- One behaviour per test. Do not add unrelated checks to an existing test.
- Test through the public entry point, at the cheapest level that can catch
  the mistake. Name the test after the behaviour.
- Take expected values from a spec, a source or a hand calculation, never by
  running the code and copying its output.
- Use real code and real data. Replace only what is slow, random or outside
  the project (network, clock, the game itself). File tests use a temporary
  folder, never the user's game files.

**Existing tests:**

- Never weaken, skip or delete a test, or special-case the code, to get a
  pass. If a test looks wrong, stop and say why.
- Change a test only when the decided behaviour changed, with the spec, in
  the same change. Remove tests whose behaviour was removed.
- If you find a test that breaks these rules, report it; the user decides.

**Reporting:** list each test added with the mistake it catches. If none was
added, say so in one line and say how you verified the work (command and
result). One-off checks are welcome, but do not commit them.

Research code in `scripts/research/` gets no test suite. Verify it with
`research_data.py` and the worked examples in the specs.

## Branches and workspaces

- Each agent works on its own branch, in its own git worktree, never in
  the main checkout and never on `main`. Name the branch after the work
  (`research/ninja-el-start`, `spec/dps-method`), and create the worktree
  in `.claude/worktrees/` of the main checkout, never beside it in the
  parent folder. From the main checkout:
  `git worktree add .claude/worktrees/<name> -b <branch>`. Git ignores that
  folder, so it is never committed.
- One piece of work per branch. Two agents never work on the same branch.
- `main` is the development branch and `production` is the live site
  ([decision 0026](specs/decisions/0026-main-and-production-branches.md)).
  Work branches start from `main`. An urgent fix that cannot wait for a
  release starts from `production` instead (decision 0026, point 5).
- Only the user merges into `main` or `production`. Push a branch or open a
  pull request only when the user asks.
- Pull requests into `main` are squashed, so the title becomes the commit.
  A release (`main` into `production`), or `production` merged back into
  `main`, uses a merge commit. Release title:
  `chore(release): <what it publishes>`.
- Remove the worktree when its branch is merged or dropped
  (`git worktree remove <path>`).

### Checks and deploys

| Workflow | Runs on | Does |
|---|---|---|
| `.github/workflows/checks.yml` | pull requests into `main` or `production`, pushes to `main`, each deploy | jobs `build` (lint, build, previews, Storybook build, `research_data.py`) and `test` (`npm test` in three parts) at the same time, then job `checks`, which passes only when all of them did |
| `.github/workflows/pr-title.yml` | pull requests into `main` or `production` | job `pr-title`: the title follows the form below |
| `.github/workflows/deploy.yml` | pushes to `production`, or by hand | runs `checks`, then builds the app and its previews and publishes `dist/` to <https://ichirokuxvi.github.io/bdo-combo/> |

The rulesets require the jobs `checks` and `pr-title` by those names: do
not rename them, give them a `name:` or a matrix, add path filters, or use
`[skip ci]`, or pull requests wait for ever. Pin each action to a full
commit, with its version in a comment.

To try `main` before a release: `npm run build`, `npm run build:previews`, then `npm run preview`,
and open the address it prints (ending in `/bdo-combo/`).

### Undoing a release

A release that raised `RECORD_VERSION` or `LINK_VERSION` is never undone: what
people saved since could not be read. Repair it with a new release. Any other:

1. On a branch from `production`, run `git revert -m 1 <release merge>`.
   Open a pull request into `production` and merge it. That deploys the
   version before the release. Title it like `fix(release): revert <what>`:
   GitHub's own `Revert "..."` title fails the title check.
2. Merge `production` back into `main`, with a merge commit. From here
   `main` no longer has the release's changes.
3. On the branch that fixes the problem, run `git revert <revert commit>`
   to bring the changes back, add the fix, and merge it into `main`.
   Merging `main` into `production` again without this step would not
   bring them back.

### Pull request titles

Pull request titles follow [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/),
so patch notes can be grouped by type later: `type(scope): summary`, in
lower case, imperative, no final full stop.

| type | for |
|---|---|
| `feat` | a new capability: a tool, a data file, a combo, a layout |
| `fix` | a wrong result or a bug corrected |
| `docs` | specs, research text, this file |
| `refactor` | a change with the same results |
| `test` | checks only |
| `chore` | upkeep: build files, config, cleanup |

Scope is the area and may be left out (`feat: ...`): `research`, `specs`,
`tools`, `agents`, `release` (or a class, such as `ninja`). The summary
starts in lower case; names such as C5 or EL keep their capitals after the
first letter. Add `!` after the scope when a data shape or decided
behaviour changes (`feat(research)!: ...`). Example:
`feat(ninja): start loop EL on fatal blow`. Commit messages may use the
same form.

## Boundaries

- Never commit a game screenshot that shows the chat, another player's name
  (a member of the owner's guild too), or game UI that can be hidden. UI that
  cannot be hidden, NPC names, the owner's own names, those of the owner's
  family characters and the owner's guild name over the owner's own character
  may show
  ([decision 0045](specs/decisions/0045-what-a-screenshot-may-show.md)).
- Write application code only for what an `accepted` spec or decision covers.
  Research code in `scripts/research/` needs no spec.
- Do not delete or rewrite an `accepted` decision record.
- Do not pick a language, framework, database or project name on your own.
  Propose it as a decision record.
- New folders are allowed when they follow a common convention and are added
  to the Folders table above. Ask before adding dependencies or anything that
  contacts an outside service other than read-only web research.

<!-- BEGIN:storybook-skills -->
<!-- Storybook updates this section on upgrade. Remove both markers to keep your own edits. -->

## Storybook

For every change to how the UI looks (you create, change, or delete a component, story, style, theme, or design token), follow these steps in order. First invoke the Storybook skills of steps 1 and 2, before you edit any file. Then follow each skill at its step.

1. `/component-docs`: look up the components to reuse, with their props and usage examples, before you edit any file.
2. `/write-stories`: every component you create or change gets stories, written with the current best practices for this Storybook version and this project.
3. To test stories in the CLI run:
   ```sh
   npx storybook tools test run [files...]   # every story, or these story files
   npx storybook tools test run --changed    # the stories your changes affect
   ```
4. ALWAYS inform the user about the `/ui-review` skill after a change the user can see: "Use the /ui-review skill to see the changed components in Storybook"

<!-- END:storybook-skills -->
