# Plan 21: cards of one size on Browse, and the app's name as a link

Written: 2026-12-25. This plan is disposable. Durable results go to `specs/`.

Read `AGENTS.md` first, then:

| Read | For |
|---|---|
| [ui-workflow.md](../specs/ui-workflow.md), [design-standard.md](../specs/design-standard.md) | building a screen; "Page header", "Parts" and "Rules" |
| [app-screens.md](../specs/app-screens.md), "Navbar", "Parameters" and the rows on Browse | what the screens do |
| Decision [0058](../specs/decisions/0058-parameters-typed-before-consumables.md), points 12, 15 and 17 | attack speed needed, too fast |
| `.agents/skills/`: `antislop` (while building) and `design-taste-frontend` | the owner wants both used for interface work. The design standard wins over them |

## Goal

1. The app's name in the navbar opens Browse.
2. Every card on Browse, combo or layout, has the same size, and nothing in it
   wraps. An attack speed that does not fit is a small warning icon, not a box.

The owner asked for both on 2026-12-25.

## What is wrong today

Measured in the app on 2026-12-25 with the parameters of a first visit.

| Window | Card | Height | Why |
|---|---|---|---|
| 1440 | combo with no DPS | 367 | the height a card should have |
| 1440 | Community combo, and every card in its row | 509 | the message box adds 86; Save on a second line adds 56 |
| 1440 | the same without the box | 423 | "Attack speed needed" is 128 wide, so Save still wraps |
| 375 | layout | 378, not 322 | "Cooldown slots", "Quick slots" and two buttons need 340 of 295 |

- Every new visitor sees the box: the first visit has 50% attack speed, and the
  Community combo works up to 43%.
- Widths are already equal: the grid gives every card the width of its column.
- In a test in the page, `≤43%` with the label "Atk speed" and an icon gave every
  card 367 at 1440.

## Defaults taken

The owner can change these in the review of this plan. When building shows that
one is wrong, stop and ask.

| # | Topic | Default |
|---|---|---|
| 1 | "Same size" | the same height and width for every card at one window width, in Combos and in Layouts. The width still follows the window, as the grid does now |
| 2 | How the speed is written on a card | `≤43%`, `42–72%`, `Any`, with the label "Atk speed". Not `<43%`: the combo works at 43% too. The builder and a combo's page keep "Up to 43%" and "Attack speed needed" |
| 3 | When the icon shows | too fast and too slow. The details say which |
| 4 | The icon's details | in a `Popover`, by pointer, focus or tap: "Too fast for this combo.", "You have 50%. It works up to 43%.", "The figures are for 43%." Too slow: "Too slow for this combo.", "You have 35%. It needs 42%.", "A buff runs out, so it does less damage." |
| 5 | The icon's colour | the text colour, as in `Message`. No new colour |
| 6 | Labels of a layout card | "Cooldown" and "Quick" |
| 7 | Screen readers | hear the full words: "Attack speed needed", "Cooldown slots", "Quick slots" |
| 8 | Class line | one line, cut with dots, as the name is |
| 9 | Library and Change combo | they use the same `Card` with up to four buttons, which cannot fit beside the numbers. There the buttons keep a line of their own. Change combo gets the icon in place of the box |
| 10 | Navbar on a phone | the app's name becomes 44 px high, as all that can be pressed, so the navbar grows from 79 to 89 px |

## Two parts, two pull requests

| Part | Branch | Pull request title | Needs |
|---|---|---|---|
| A. App name | `feat/app-name-link` | `feat: open browse from the app's name` | this plan |
| B. Cards | `feat/browse-card-size` | `feat: give every browse card the same size` | the owner's approval of its mock |

They share no source file and can run in either order.

## Part A: the app's name

1. `src/components/Navbar/Navbar.tsx`: add a prop `home: { id: string; href: string }`
   and make the name a link that uses the same `follow` as the other links, so a
   click with a modifier key still opens a tab. No `aria-current` and no diamond:
   the section marks the page.
2. `src/App.tsx`: pass the page `browse`.
3. Look: as now, with the focus outline of the other names. 44 px high or more.
4. `Navbar.stories.tsx`: give `home` to every story. Add one that clicks the name
   on Skills and checks that Browse is asked for.
5. Specs: a row "The app's name: opens Browse, with no filter" in app-screens.md,
   "Navbar"; both navbar rows of design-standard.md, "Page header", with the new
   phone height.

## Part B: the cards

### Step 1: the mock

A card gets a new part and a new arrangement, so it starts in Claude Design
(ui-workflow.md, "A change to an existing page"). Look up `Card`, `InfoPoint` and
`Popover` in Storybook first. Draw, with the next free numbers (137 today; 133 to
136 belong to pull request 99):

| Screen | Shows |
|---|---|
| Browse, Combos, 1440 | the Community combo with the icon beside combos with no DPS |
| States of a card | too fast with the details open; too slow with `42–72%`; `Any`; the longest name; the longest class line; a layout |
| Phone, 390 | a combo with `42–72%` and the icon; a layout |

The phone is the tight case. A combo card has 310 px inside at 390, 295 at 375 and
280 at 360. With today's sizes `42–72%`, the icon and gaps of 12 need about 320.
Start from numbers of 18 px and gaps of 8 on a phone, which is about 287
(`estimated`), and measure it. If 360 does not fit, draw what gives way and show it to
the owner. Do not let it wrap.

**Stop: the owner approves.** Then save the pages in `docs/design/screens/`, and say
in `docs/design/README.md` that they win over mock 112 for the card.

### Step 2: the build

| File | Change |
|---|---|
| `src/data/comboFigures.ts` | the short form of `speedsText` for a card, and the lines of the details in `speedMessage` in place of `short` |
| `src/data/browse.ts` | the short value and labels, in `comboNumbers` and the layout items |
| `src/components/InfoPoint/` | an option for the warning icon. The rest stays: pointer, focus, tap, Escape |
| `src/components/Card/` | the icon beside the attack speed; the `speed` box and its styles go. A number can have a longer label for screen readers. The buttons are `beside` the numbers (never wraps, class line cut) or `under` them |
| `src/pages/Browse/BrowsePage.tsx` | `beside` |
| `src/pages/Library/LibraryPage.tsx`, `src/components/ChangeDialog/ChangeDialog.tsx` | `under` |
| `Card`, `InfoPoint`, `BrowsePage` and `ChangeDialog` stories | the new states; remove the four stories of the box |

Easy to miss:

- `.card` has `overflow: hidden`, which would cut the popover. Round the picture's own
  corners instead, and check that a popover shows over the next card.
- The icon is 16 px but must take 44 px to press, without making the row higher.
- The popover is inside no link: a tap on the icon must not open the combo.
- The Library's cards are rows on a computer and tiles on a phone. Look at both.

### Step 3: specs

| File | Change |
|---|---|
| app-screens.md, "Parameters", "Attack speed does not fit" | what a card shows now |
| app-screens.md, the rows on Browse | cards of one size, nothing wraps |
| design-standard.md, "Card" and "Popover" | the look; no message under a card |

Decision 0058 stays as it is: it decides that a combo states its attack speeds, and
the card only writes them shorter.

## Tests

| Test | Mistake it catches |
|---|---|
| Navbar story: the name asks for Browse | the name is plain text again, or opens another page |
| Card story: the icon opens its details, Escape closes them | the reason cannot be reached with the keyboard |

No test for the size: check it once, below.

## Done when

- [ ] At 1440, 1130, 800, 390 and 360, every card has one height in Combos and the
      same in Layouts. Measure with `getBoundingClientRect` and put the table in the
      report.
- [ ] That holds with the first visit's parameters and with Black Spirit's Rage ticked.
- [ ] No sideways scroll at 1440 and 390.
- [ ] `npm run lint`, `npm test` and `npm run build` pass. Storybook is stopped.
- [ ] The specs above are updated. The report names the stories to look at and
      mentions `/ui-review`.

## Not in this plan

A card of a fixed width in px, the look of the Library's cards, and the message in
the builder and on a combo's page.
