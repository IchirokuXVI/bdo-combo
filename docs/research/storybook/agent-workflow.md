# How agents are told to work with Storybook

Checked: 2026-12-17, Storybook 11.0.7 (the newest release on
[npm](https://www.npmjs.com/package/storybook) that day). Not about the
game, so no region or patch.

Storybook publishes its own workflow for agents. It is the main source here
because it ships with the tool. The numbers on how well it works come from
its maker and are not repeated.

## Storybook's steps for every UI change

| Step | What the agent does | Source |
|---|---|---|
| 1 | Looks up the existing components and their options before editing any file | [AGENTS.md section](https://storybook.js.org/docs/ai/agents-md) |
| 2 | Writes stories for every component it creates or changes | same |
| 3 | Can run the story tests, for all stories or only those the change affects | same |
| 4 | Tells the user how to get a review of the changed components | same |

## Common rules

| Rule | Source |
|---|---|
| One story for each state a component can reach, with realistic data | [Write stories](https://storybook.js.org/docs/ai/skills/write-stories) |
| A story never calls a real service | same |
| Interactive components get a play function that checks the result | same |
| A story shows one concept, and its description says why to use it | [Best practices](https://storybook.js.org/docs/ai/best-practices) |
| Describe each component and say when to use another one | same |
| Use only documented options | [Component docs](https://storybook.js.org/docs/ai/skills/component-docs) |
| Fix only the accessibility problems the change caused, ask before changing a visual one, never lower the check | [Test stories](https://storybook.js.org/docs/ai/skills/test-stories) |
| Show a change from the component up to the pages that use it | [UI review](https://storybook.js.org/docs/ai/skills/ui-review) |
| Stories beside the component, same result every time, no routing or calls | [a public project's agent skill](https://github.com/riehlegroup/idolbust/blob/main/.agents/skills/storybook/SKILL.md) (one project's practice) |

## Order for building a page

[Component Driven User Interfaces](https://www.componentdriven.org/) gives
the order: one component at a time, combine components, assemble pages with
made-up data, then connect real data.

Storybook's [page guide](https://storybook.js.org/docs/writing-stories/build-pages-with-storybook)
describes pages that only receive data, with the connected logic in one
wrapper, and says the BBC, The Guardian and Storybook's own team build this
way.

## What installing it adds

| Item | Where | Source |
|---|---|---|
| Agent instructions | `.agents/skills/` and `.claude/skills/` | [Connect your agent](https://storybook.js.org/docs/ai/connect) |
| A section in `AGENTS.md`, rewritten on upgrade while its markers stay | `AGENTS.md` | same |
| Version record | `skills-lock.json` | same |

## What was not found

Storybook's pages cover building and changing components. None of the pages
read covers inventing a new design or getting it approved. Those steps in
[ui-workflow.md](../../../specs/ui-workflow.md) are our own.
