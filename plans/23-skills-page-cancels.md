# Plan 23: the Skills page: a list that stays put, and timeline groups to press

Written: 2026-12-25. This plan is disposable. Durable results go to `specs/`.

Read `AGENTS.md` first, then:

| Read | For |
|---|---|
| [app-screens.md](../specs/app-screens.md), "Skills" | what the page shows |
| [design-standard.md](../specs/design-standard.md): "Skill list", "Cancel timeline", "Sizes", "Rules" | the look |
| [ui-workflow.md](../specs/ui-workflow.md) | changing a page |
| `.agents/skills/`: `antislop` (while building) and `design-taste-frontend` | the owner wants both used for interface work. The design standard wins over them |

## Goal

The owner asked for these on 2026-12-25:

1. The list of skills does not move while the page scrolls.
2. A skill with one start says "Start 1 of 1", not "Its only start".
3. Pressing a group in the timeline (Apprehend, frame 23) puts its skills first in the
   table under it and highlights them.

## Two parts, two pull requests

| Part | Branch | Pull request title | Needs |
|---|---|---|---|
| A. Fixes | `fix/skills-list-stays` | `fix: keep the skill list in place and name single starts` | this plan |
| B. Groups | `feat/timeline-groups` | `feat: list the skills of a timeline group first` | A merged, and the owner's approval of its mock |

## Part A: the fixes

### The list moves at the end of the page

Measured on Warrior Succession at 1440 x 900 on 2026-12-25:

| Scrolled to | Top of the list | Room under it |
|---|---|---|
| 250 px and on | 16 | 16 |
| the end of the page | -16 | 48 |

The list stays 16 px from the window's bottom, but the page ends with 48 px, so the
last 32 px of scrolling push it up. In `src/components/SkillList/SkillList.module.scss`
leave the page's bottom space under the list:
`max-height: calc(100vh - var(--space-16) - var(--space-48))`. Tried in the page: the
top stayed at 16 to the end, for four skills. This is the fix the owner proposed.

### The list drops when a skill is chosen

`SkillsRoute.tsx` scrolls to the very top for every new skill, so the list jumps
from 16 to 233. Scroll only as far as the skill needs:

| Case | Scroll to |
|---|---|
| Another skill, on a computer | the place where the skill's first panel is 16 px from the top (217 today), or where the page is when that is less |
| The page opens from another page | 0, as now |
| On a phone, where a skill is a page of its own | 0, as now |
| Back | where it was, as now |

Take the place from the element, not from a typed 217: the header's height can
change. A short skill under a filtered list can still move it: the page is then too
short to scroll that far. That is accepted.

### "Start 1 of 1"

| File | Change |
|---|---|
| `src/data/skillPage.ts`, `startOf` | "Start 1 of 1" for one start; the comments with the old words |
| `src/components/CancelList/CancelList.tsx` | remove `ONLY` and its special cases, so "Cancels from" and the phone rows say it too |
| `CancelList.stories.tsx`, `NotCounted` | the new words |

No skill can become "Start 0 of 1": in all 58 `game-skills.json` files every cancel
leads to a start its skill has (135,772 checked with a one-off script, 2026-12-25).

### Specs

- design-standard.md, "Skill list": as high as the window less 16 above and 48 under.
- app-screens.md, "Skills": how a start is named, and where the page is after a skill
  is chosen.

## Part B: groups to press

### Defaults taken

The owner can change these in the review of this plan or of the mock.

| # | Topic | Default |
|---|---|---|
| 1 | What can be pressed | each row of the timeline: a frame and its skills, whole row width, 44 px high as the design standard asks. The bar drawn in it stays 28. The timeline gets higher: 16 px more for each row |
| 2 | Pressing it | opens "Cancels into" if another tab is open, puts the group's skills first, in the order they had, then the others as usual |
| 3 | Pressing it again | back to the usual order. Pressing another group changes to that one. One group at a time |
| 4 | Over the table | "The 5 skills that can start at frame 23 come first." with a minor button "Usual order". For a bar with lost hits: "The 6 skills that can start at frame 109, losing hits, come first." |
| 5 | Highlight | the rows get the line colour, as the current row of the steps table; the pressed bar an amber outline of 2 px |
| 6 | Scrolling | the page moves only when the first of those rows is out of the window, and only as far as needed |
| 7 | When it ends by itself | another skill, another start, or another attack speed, since the frames change |
| 8 | Phone | the same, on the rows of the phone |

### Step 1: the mock

Something still becomes something to press, with new states, so it starts in Claude
Design. Look up `CancelTimeline`, `CancelList`, `FactTable` and `Tabs` in Storybook first.
Draw with the next free numbers: Apprehend with frame 23 pressed at 1440; the bar
under the pointer and with the focus; a skill that loses hits (Hashashin's Absolute:
Hourglass of Death, frame 109); the phone at 390.

**Stop: the owner approves**, above all the higher rows of default 1. Then save the
pages in `docs/design/screens/` and add them to `docs/design/README.md`.

### Step 2: the build

| File | Change |
|---|---|
| `src/data/skillPage.ts` | `TimelineRow` gets the numbers of its skills beside their names |
| `src/components/CancelTimeline/` | the rows become buttons with `aria-pressed`, the chosen row and a callback as props |
| `src/components/FactTable/` | a row can be marked |
| `src/components/CancelList/` | takes the group: its skills first, marked, with the line over them; on a phone too |
| `src/pages/Skills/SkillView.tsx` | keeps the chosen group and the open tab (`current` and `onChange` of `Tabs`) |

Easy to miss:

- **Match by skill, not by frame.** A skill that loses hits is in two bars, at its first
  frame and after all hits, but has one row in the table, with the first frame. In
  Warrior Succession this is 174 of 1,049 rows. A filter on `frame` misses them in the
  second bar.
- **Match by number, not by name.** A name is not a key.
- **The timeline is one picture to screen readers** (`role="img"`), which hides buttons
  inside it. Keep that role on the frames, pieces and hits only, and put the rows in a
  group beside it. A row's name: "Frame 23, 5 skills", with "hits are lost" when so.
- Two bars can have the same frame, one with lost hits: the key is both.
- The lines of the hits run down through the rows. They must not take the press.
- Groups are large: up to 29 skills in the five classes checked.

### Step 3: specs

- app-screens.md, "Skills": the rules of the defaults table, as approved.
- design-standard.md, "Cancel timeline": the rows to press and their states.

### Tests

| Test | Mistake it catches |
|---|---|
| Unit test in `skillPage.test.ts`: a skill that loses hits is in the group of its first frame and in the one after all hits | matching by frame. Expected frames by hand from [timing.md](../docs/research/game-files/timing.md) |
| Story of `SkillsPage`: from the tab "Pieces and buffs", press a group; "Cancels into" opens with its skills first; press it again and the usual order is back | the tab does not open, or the order is not restored |

## Done when

- [ ] Part A: the top of the list is 16 at every scroll position from where it sticks
      to the end, for a long skill, a short one and one with no frames, at 1440 x 900
      and 1440 x 700. Choosing a skill keeps it there. Put the numbers in the report.
- [ ] Part A: "Its only start", in any case, is nowhere in `src/`.
- [ ] Part B: works with the mouse, the keyboard and at 390, with Apprehend and with
      Absolute: Hourglass of Death. The accessibility check shows nothing new.
- [ ] Both: `npm run lint`, `npm test` and `npm run build` pass, Storybook is stopped,
      the specs are updated, and the report names the stories to look at and mentions
      `/ui-review`.

## Not in this plan

Groups in "Cancels from", a group kept in the address, and sorting by a column.
