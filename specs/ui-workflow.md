# UI workflow

Status: accepted
Last updated: 2026-12-19

How a screen is designed, built and changed. The owner decided that designs
are made in Claude Design and saved as web pages
([decision 0021](decisions/0021-designs-as-web-pages-in-the-repo.md)) and
that Storybook is mandatory
([decision 0022](decisions/0022-storybook-is-mandatory.md)). The interface
uses React, TypeScript and Vite
([decision 0023](decisions/0023-react-for-the-interface.md)). The owner
accepted the steps and rules below on 2026-12-17. They are based on
[agent-workflow.md](../docs/research/storybook/agent-workflow.md).

## Which one is the reference

| Stage | Made in | Reference |
|---|---|---|
| Idea | Claude Design | none yet |
| Approved by the owner, not built | page in `docs/design/` | the page and the specs |
| Built and accepted by the owner | app code, shown in Storybook | the code and the specs |

When a built screen is accepted, its page leaves `docs/design/` in the same
change, so there are never two references.

## A new page

1. Read [app-screens.md](app-screens.md), [design-standard.md](design-standard.md)
   and the decisions that touch the page. A missing rule is a question for
   the owner, not a guess.
2. Look up the components that exist, in Storybook.
3. Draw the page in Claude Design with those parts. Draw its other states
   too: empty, error, longest text, phone.
4. The owner approves. Save the pages in `docs/design/` and update the specs.
5. List the components the page needs: reuse, extend or new. Reuse first. Say
   why before making a new one.
6. Build from the smallest part up: each component with its stories, then the
   groups, then the page with made-up data, its normal state first.
7. Connect the page to real data last.
8. Check it (below) and show the owner the stories that changed.

## A change to an existing page

| Change | Start in |
|---|---|
| The page is not built yet | Claude Design, then save the page again |
| Text, a fix, or a new state made of existing parts | the code |
| New arrangement, new part or new look | Claude Design, approved, then the code |

In the code:

1. Find the component in Storybook and every page that uses it.
2. Change the component, not a copy of it and not one page's version of it.
3. Update its stories in the same change: add new states, remove dead ones.
4. Look at the stories of every page that uses it.
5. Update the spec if a rule, colour, size or part changed.

## Rules for components and stories

| Rule | Detail |
|---|---|
| Stories beside the component | one story file per component |
| One story, one idea | a state or a use, named for what the user sees |
| States to cover | normal, empty, loading, error, not available, selected, longest text; only those the part can reach |
| Same result every time | fixed data, no randomness, no clock, no network, no game files |
| Realistic data | real skill and combo names from the research files |
| Pages take their data from outside | reading files and state stays in one wrapper, so a page can be shown with made-up data |
| Values from the standard | colours, sizes and spacing come from the custom properties in `src/styles/tokens.scss`, never typed into a component ([decision 0028](decisions/0028-fonts-and-styling.md)) |
| Phone styles | through the `phone` mixin of `src/styles/_mixins.scss`, never a width of the component's own |
| Say when to use it | each component has a short description: what for, and what to use instead |
| Use only what is documented | never invent an option of a component; if one is missing, say so |

## Folders in `src/`

| Folder | Holds |
|---|---|
| `src/styles/` | the shared values (`tokens.scss`), the mixins (`_mixins.scss`), the base styles and fonts, and the "Design standard" story |
| `src/components/<Name>/` | `<Name>.tsx`, `<Name>.module.scss`, `<Name>.stories.tsx` |
| `src/pages/` | one folder per page, laid out like a component |
| `src/data/` | reads the research data files, the saved items and the game's folder, and works out what the pages show; no component |

Storybook's viewports `desktop` (1440 px) and `phone` (390 px) are the two
widths of the checks. A page or the header sets `layout: 'fullscreen'` in
its stories; a smaller part keeps the default.

## Tests

Every interactive component has at least one story that uses it as a person
would and checks the result (a "play function"). Decided by the owner on
2026-12-17 ([decision 0022](decisions/0022-storybook-is-mandatory.md)).

- Interactive means the user can press, type, drag or pick something in it.
- Find things by what the user sees, such as a button's name, and check what
  the user would notice, not how the code works inside.
- A component that only shows something gets stories and no such test.
- Pages get one only for what their parts together do.
- Logic with no screen, such as a rule in `src/data/`, is tested with a
  unit test beside it (`<name>.test.ts`), when the test rules allow one.
- Such logic that needs a browser, such as the copy in the game's folder, is
  tested in Chromium (`<name>.browser.test.ts`), on the browser's private
  folder and never on one of the disk's.
- The other test rules in [`AGENTS.md`](../AGENTS.md) still apply.

## Check before showing a change

- Every story of the changed parts, and of the pages that use them, opens
  without an error and its tests pass.
- The checks in [design-standard.md](design-standard.md) pass at 1440 and at
  390 px wide.
- The accessibility check shows no new problem. A problem in the approved
  colours goes to the owner; the check is never loosened.
- The report names the stories to look at.

## How long a Storybook server runs

A forgotten server costs memory and can cost a lot of CPU, so a server stops
itself. The owner decided on 2026-12-19 that agents leave none running, and
that one the owner asks for lives an hour.

| Server | Stops |
|---|---|
| Started by the user | 1 hour after it started |
| Started by an agent | 5 minutes after its last use: a page or file it sent, or a change to a file the stories use |
| Any, once a review is created on it | 1 hour after the review: it is now for the user |

- On a server that is for the user, a new review or a change to a file the
  stories use starts the hour again. Only looking at stories does not.
- An agent does not wait for the 5 minutes: it runs `npm run storybook:stop`
  when it is done. The limit is for work that fails or is interrupted.
- The user asks to see stories: the agent starts the server and creates a
  review on it.
- Restarting a stopped server takes a few seconds: `npm run storybook`.
- The rules are in `.storybook/lifetime.ts`, part of Storybook's
  configuration, so they hold for every way of starting the server.
  Storybook itself tells whether an agent started it.

## Storybook's agent files

| File | Rule |
|---|---|
| `.agents/skills/` | kept |
| `.claude/skills/` | not kept (decided by the owner, 2026-12-17). `.gitignore` leaves out `.claude/`, because an upgrade may write it again |
| Section in `AGENTS.md` between Storybook's markers | kept as Storybook writes it, so an upgrade can replace it. Our own rules go outside the markers |
