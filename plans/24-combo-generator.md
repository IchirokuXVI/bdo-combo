# Plan 24: suggestions and the combo generator

Written: 2026-12-25. This plan is disposable. Durable results go to `specs/`.
Status, 2026-12-26: parts A, B and C are built, step 6a too. Part D (the margin)
waits for a recording by the owner. Screens 144 to 158 of
[docs/design](../docs/design/README.md) are approved; the generator's are 147 to 151
and 153 to 158 ("The generator's screens, designed again"). Decision
[0064](../specs/decisions/0064-suggestions-and-the-combo-generator.md) is accepted.

**Checked again on 2026-12-26**, against all that was merged since this was
written. What changed, and what it does to this plan:

| Since | Changed here |
|---|---|
| Skills that cannot be learned together ([0066](../specs/decisions/0066-skills-that-cannot-be-learned-together.md)) | the window of skills with the picks, "Skills to learn" in the results |
| Succession Ninja is scored from the game's files, by skill number ([0071](../specs/decisions/0071-ninja-from-the-game-files.md), proposed) | its choices are read as those of every class; it has no meaning of its own for "flow" and "cancel"; the times of every class are now estimates, so every result says so; C1 is 95,917 `%/s`, not 110,404. The figures of "What was measured", "What step 3 gave" and "What step 4 gave" are from before |
| Leaving a skill after some of its hits (0067, plan 26) | not built. When it is, the search needs it too, and this tab gets no setting for it |
| Suggestions for an empty combo (0068) | built |

Read `AGENTS.md` first, then [product.md](../specs/product.md),
[app-screens.md](../specs/app-screens.md) ("Combo builder"),
[dps-method.md](../specs/dps-method.md) and decisions
[0003](../specs/decisions/0003-combo-build-rules.md),
[0039](../specs/decisions/0039-how-the-combo-builder-checks-a-combo.md),
[0058](../specs/decisions/0058-parameters-typed-before-consumables.md) and
[0062](../specs/decisions/0062-no-time-margin.md).

## Goal

1. **Suggestions.** While the user builds a combo, the Combo tab shows up to
   5 skills or strings to add next, best first.
2. **Generator.** A third tab, after Combo and Parameters, makes a whole
   combo from a few settings.

Both use one search, one style and the figures of the builder. The stats,
monster, ticks and add-ons come from the Parameters tab and are not asked
again.

## Asked for, and what this plan does with it

| Asked for | In this plan |
|---|---|
| At most 5 suggestions | yes |
| Generator tab that reads the Parameters tab | yes |
| "Most optimal" | yes, named "Most damage": the search finds a very good combo, it cannot prove the best |
| "Flow sequences" | yes: as many flows and cancels as possible, no waits |
| "Low APM" | yes |
| Margin between attacks | yes, part D: larger on quick links ("The margin") |
| Exclude skills | yes |
| Duration | yes, the main setting |
| Total damage to meet | yes, as another way to say where the combo ends |
| DPS to meet | no: it is shown as a result |
| A combo for a grind spot | yes, as a third way to say where the combo ends: when a monster of the spot dies |

## Decided by the owner

2026-12-25, in chat:

- Style also on the Combo tab, if it fits the design. The approved mocks have it.
- A reason on each suggestion, where the search can give one.
- One suggestion is always the best next skill with no look ahead. Others can
  be the best for a scenario.
- Hovering a suggestion shows a popover with the sequence to follow. The user
  adds the one skill or string, or the whole sequence. "Do not suggest again"
  is there too.
- Excluded skills are never among the suggestions, but the user can see which
  of them could be used.
- "Start from the combo in the builder" is needed.
- Up to 3 generated combos, with Undo after using one.
- An option adds every skill with a cooldown of X or more to the list of
  excluded skills: on at first, 60 s. The user edits the list to bring one back.
- "Flow sequences" are combos that use Flow skills and cancels as much as
  possible: they look fluid, and some are also easier.
- The duration of "End" counts the whole combo; "Start from the combo in the
  builder" is not available while it has grey skills.
- The 3 generated combos must really differ.
- The user sets a duration or a total damage. DPS is a result.
- The margin is not the same everywhere: quick links, and skills late in the
  combo, should get more of it.
- Speed: fewer suggestions are fine if needed. A whole combo may take up to 20
  or 30 s.

2026-12-26, in chat, with the mocks:

- The mocks are approved, with "When a monster dies" as a third choice of "End".
  This replaces the answer of the day before (no grind spot setting): the HP of
  monsters is now measured, from public videos with Marni's Combat Analyzer
  ([zone-monsters.md](../docs/research/damage/zone-monsters.md)).
- The figure of a suggestion is labelled just "DPS". In the popover, the DPS of
  the combo after the sequence is "Combo DPS (%/s) goes to".
- Skills left out by the user are "excluded", not "skipped".

## The settings

"Both" also changes the suggestions; the rest is for a whole combo only.

| Setting | Kind | Values | Default |
|---|---|---|---|
| Style | both | Most damage, Flow sequences, Low APM | Most damage |
| Excluded skills | both | one list for each class and spec, with "Add skills with a cooldown of [60] s or more" above it | that option on, 60 s |
| Margin (part D) | both | None, Small, Medium, Large, with the seconds it adds to this combo | None |
| Start from | whole combo | Nothing, The combo in the builder | Nothing |
| End | whole combo | After a time, At a total damage, When a monster dies | after 10 s |

- Style on the Combo tab, above the suggestions, is the same value, not a second
  one.
- There is one list. The option fills it; the user adds and removes skills in it.
  Only 12 of the 58 classes and specs have a skill of 60 s or more; 29 have one
  of 30 s.
- A skill the user took out stays out, also when the seconds change or the page
  is opened again. Turning the option off takes out only what it added.
  So what is kept is the option, its seconds, what the user added and what the
  user took out; the list is worked out from them.
- "Allow waits" of the builder is used by both. It is not repeated.
- "At a total damage" is there only when the user gave AP and monster, as every
  figure in hit points (decision 0058, point 11).
- "When a monster dies" needs the AP too. The user picks one monster of the
  grind zone chosen in Parameters, shown with its HP as "about" and where it was
  read. The combo ends at the first skill that brings its damage on one monster
  to that HP. The choice is not available, with the reason under it, when:
  - no zone is chosen, or none of its monsters has a measured HP;
  - the spot needs a blessing that the app does not count (Aresion Temple,
    Scales of Judgment, Event Horizon).
- A generated combo ends after 30 s at most. A monster or a damage that takes
  longer says about how long it would take.
- Settings are kept in the browser under their own key, not saved with a
  combo.

"Start from: the combo in the builder" keeps the rule of `product.md` that
the user picks the start and the combo is built forward from it:

- Its steps never change, also when one of them is an excluded skill.
- The duration or damage of "End" is that of the whole combo, not of what is
  added. Already past it: "This combo already lasts 12.4 s."
- Not available while the combo is empty or has grey skills; the reason is
  given.

## Left out on purpose

| Idea | Why not now |
|---|---|
| DPS to meet | the user cannot know a good number beforehand; too high gives nothing, too low gives a worse combo for no reason |
| Keep buffs up, or stay in the attack speed limits, as settings | the score already counts buffs and cooldowns at the user's attack speed |
| Weights and sliders of the search | nobody can tell what they do; the styles stand for them |
| More styles | three can be told apart in one line each |
| "Always use this skill" | "Start from" covers most of it |
| Generated loops | a loop needs its own search (`ninja_loop_search.py`) and often waits. While Loop is on, no suggestions and no Generate, with one line that says why. First candidate for later |
| Prefer Super Armor and Forward Guard | useful, and the tooltips have the data, but it needs times for each protection. Second candidate |
| Insert a skill in the middle | suggestions are for the end of the combo |

## What was measured

A throwaway prototype, 2026-12-25, not committed: it calls `scoreCombo` with
the default parameters, 10 s combos, one computer, in Node. `computed`, and
only good for choosing the design: write no figure of it into a spec.

**Looking at one skill only is not enough.** Taking the first suggestion each
time, as a share of the best combo any search found for that class:

| Class and spec | Best next skill | Looking 2 s ahead | Looking 4 s ahead |
|---|---|---|---|
| Ninja Succession | 87% | 96% | 96% |
| Hashashin Succession | 54% | 100% | 83% |
| Kunoichi Succession | 79% | 74% | 92% |
| Witch Awakening | 66% | 80% | 86% |
| Seraph Ascension | 72% | 83% | 85% |
| Warrior Succession | 61% | 93% | 91% |

So a suggestion must look ahead, and the narrow search tried here (15 combos
kept) is not steady enough yet: step 3 has to improve it.

A second prototype, the same day, looked 4 s ahead from every possible next
skill, for the same six (80 suggestions in all):

| Question | Answer | So |
|---|---|---|
| Is the best skill right now also the best over the next seconds? | 12 of 80 times | it earns its own row |
| Does the first skill of the best sequence lower the DPS so far? | 30 of 80 times | the figure of a row is the DPS over the look ahead, not of its first skill alone, and is not red |
| After adding only that skill, is the rest of its sequence still the first suggestion? | no, 44 times | the rest stays on offer (below) |
| Is adding the whole sequence each time worse than one skill at a time? | about the same: from 13% less to 6% more | both ways are fine to offer |
| How long does it take? | alone: Ninja 0.2 to 0.3 s, Kunoichi 0.3 to 1.8 s | see "Speed" |
| Are the 3 best generated combos different? | no: they share their first 5 to 20 skills | they need a rule (below) |

| Question | Answer |
|---|---|
| Cost of one score | 0.03 to 0.07 ms |
| One set of suggestions | 30 to 500 ms on average, 750 ms at worst: not on the page's own thread |
| A 10 s combo | 0.4 to 1.3 s with 30 combos kept, 4 to 15 s with 300 |
| Is it good? | Ninja: 109,212 `%/s`, where community combo C1 has 110,404 with the same settings |
| Is the best proven? | no: for Kunoichi and Seraph a narrower search found a better combo than the wide one |
| What does Low APM cost? | Ninja: 2 skills a second costs 4%, 1.5 costs 15%. Kunoichi: 1.5 a second costs nothing |
| What does a pause do? | a pause of 0.1 s in the search gives 13 to 18 skills in place of 14 to 23, and played with no pause those combos lose 3% at most |
| Are the links sure? | Ninja: about half the links of a generated combo were never seen in footage. They are allowed (decision 0039, point 1) and counted in Checks |

The pause and Low APM pull the same way: both make each press cost
something. That is why Low APM is built as a cost for each press.

## How the styles choose

One search for all three. It adds skills to the combo as the builder does
(`addSkills`, a wait where one is needed), scores with `scoreBuilding`, and
keeps the best few at each length. Only the value of a combo differs:

| Style | Value of a combo |
|---|---|
| Most damage | damage a second |
| Low APM | damage a second, less a cost for each skill used |
| Flow sequences | damage a second, with a gain for each flow and for the animation each cancel saves. No waits |

- The cost of Low APM is one constant, chosen in step 3 so that its combos
  keep about 90% of the damage of Most damage. The same for Flow sequences.
- What counts as a flow and a cancel is below.
- A press is one use of a skill. Keys held or pressed several times inside a
  skill are not known.
- The search stops after a fixed number of scores, never after a time: the
  same settings give the same result on every computer.
- Skills with no time are never suggested.

### Flows and cancels

| Word | Meaning, for every class |
|---|---|
| Flow | the next skill begins from another start than the one from standing (`start` of the way out is not `a`), or its name has "Flow:" |
| Cancel | the way out comes before the end of the animation. Its worth is the share of the animation saved, and 0 when a hit is lost |

"Has a cancel" alone would tell nothing: 96% of the pairs of the 58 files leave
before the end of the animation. So a cancel counts by how much it saves. 29%
of the pairs begin from another start.

Tried on the six classes (one search with 40 combos kept, 10 s combos):

| Class and spec | Flows, Most damage | Flows, Flow sequences | Damage |
|---|---|---|---|
| Ninja Succession | 4 of 22 links | 6 of 20 | -5% |
| Hashashin Succession | 8 of 13 | 9 of 12 | -8% |
| Kunoichi Succession | 7 of 21 | 9 of 22 | -6% |
| Witch Awakening | 2 of 11 | 3 of 10 | +5% (the first search missed a better one) |
| Seraph Ascension | 12 of 15 | 11 of 12 | -9% |
| Warrior Succession | 8 of 15 | 13 of 18 | -1% |

- It works, but the best damage already uses many flows and cancels. For some
  classes the two styles will give nearly the same combo.
- That another start means a flow is our reading of the files. Before part B the
  owner looks at one generated Flow combo in the game and says whether it feels
  fluid.

## Speed

| Way | Help | Used |
|---|---|---|
| Score only what was added | the most: a score of 20 skills takes 14 times one of 1 skill, and today each try scores the whole combo again | first, step 3 |
| Several workers at once | each possible next skill is looked at on its own, so the work splits over the processor's cores | step 4: at most 4, fewer on a computer with few cores |
| Fewer suggestions | some, about a third less time with 3 rows (estimated): every next skill gets a first look anyway, and only the second look at the best 8 gets shorter | only if the two above are not enough: 3 rows |
| Hardware acceleration of the browser | none: it draws the page with the graphics card, and the search does not draw | no |
| The search on the graphics card (WebGPU) | unsure: every step depends on the one before, which suits it badly, and the scoring would be written a second time in another language | no |

"Best right now" needs no look ahead: it shows at once, before the other rows.

## The margin

The owner's idea: for 10% on a 10 s combo, 1 s more, with a bigger share for
quick links and for late skills. What was checked, 2026-12-25:

| Question | Answer |
|---|---|
| Do quick links lose more time? | yes, in the one clear case we have: Malice cancelled by Evasive Malice takes 3 frames at best, two players took 8 to 12, two others 2 to 9. Skills of 30 frames agree within a frame or so ([frame-measurements.md](../docs/research/ninja-succession/frame-measurements.md)) |
| Do late skills lose more? | not known: no recording of ours was read for it. Lateness adds up by itself: the 20th skill starts late by the sum of the 19 margins before it |
| Does sharing it differently change the DPS of a given combo? | no: with 10% in all, C1 has 100,367 `%/s` whether it is even, by time or weighted. The damage at half time differs by 2 to 3% |
| What does it change then? | which combo is chosen (many quick links cost more), which cooldowns and buffs are met, and how soon a monster is dead |

Rules:

1. The margin of a link depends on that link only: the shorter the time the
   skill before takes, the more. It is not a share of a fixed total: with a
   total, each skill added would change the margin of all the ones before it.
2. "Medium" is set so that C1 gets about 10%. A class with long skills gets
   less, since its links are easier.
3. A wait takes the margin in: a skill starts when it is ready or when the
   margin is over, whichever is later, never both added.
4. No extra for late skills until a recording shows it (choice 1).

The numbers come from step 9, not from a guess.

## Which suggestions are shown

Each skill or string that can come next gets its own look ahead. That gives
every row its own sequence, and ranks the excluded skills in the same pass.

| Row | What | When |
|---|---|---|
| 1 | the best over the next seconds. After one skill of a sequence was added: the rest of that sequence, unless the user adds something else | always |
| 2 | "Best right now": the most damage for its own time, with no look ahead | always |
| 3 | "Renews All AP +20": the best one that renews the buff that ends first | a buff of the combo ends within the look ahead |
| the rest | the next best, up to 5 rows | |

- A row that is two of these is shown once, with both labels.
- Scenarios are never a style: Low APM is not a row.
- A sequence is at most 4 skills, though the search looks further.
- "DPS" on a row is that of the combo over the look ahead (4 s), if the row's
  sequence is followed. Sequences differ in length, so their own end figures
  cannot be compared: "Best right now" would look better than row 1.
- A reason is a fact read from the score: a buff renewed, a wait added, a skill
  made faster. Never a guess at why the search chose it. No fact, no reason.

**Excluded skills.** An excluded skill is never in a row or in the sequence of a
row, nor is a string that holds one. No second search is needed: each excluded
skill that can come next was ranked too, followed only by skills that are not
excluded. Those that would be among the 5 are counted in one quiet line under
the rows, "2 excluded skills would be here". It opens a list with each one, its
cooldown, "Add", and "Suggest again", which takes it out of the list of excluded
skills. With none, no line. The look ahead does not
see the price of a long cooldown, so the line never says that an excluded
skill is better.

**The 3 generated combos** must differ: each has at least a third of its skills
in other places than the ones before it. Fewer than 3 such combos: fewer are
shown.

## The screens

Screens 144 to 153 of [docs/design](../docs/design/README.md), desktop and
phone, approved on 2026-12-26. Where this section and a screen differ, the
screen wins.

**Combo tab.** A block "Suggestions" between the combo and the lists: Style,
then up to 5 rows, then the line of the excluded skills. The block
keeps its height while it works, so nothing jumps, and no row moves once it is
drawn. It can be closed, and stays closed.

| Part | Detail |
|---|---|
| A row | the icon and name of the skill or string, the icons of what follows, smaller and quieter, then its label or reason. A press adds the skill or string only |
| Opening the popover | the pointer on the row, after a short delay, but not on the button at its end; or a press of that button, for touch and for the keyboard |
| The popover | the sequence with each name, input and time; the time and damage it adds and "Combo DPS (%/s) goes to"; "Add Fatal Blow", "Add all 4", "Do not suggest again" |
| Closing | Escape, a press outside, or the pointer leaving both the row and the popover |
| Phone | the popover is a panel under the row. The DPS is in one place in every row, at the right and at mid height. The button is 56 px wide, its icon still 16 |

"Add all 4" is one change: one Undo takes it back. Today's `Popover` is a
tooltip and holds only text, so one with buttons is a new part.

**Generator tab.** The figures panel stays above, as on the other tabs. Then
the settings, "Generate combo", and up to 3 results, each with its icons, DPS,
duration, skills a second, "Details" and "Use this combo". Using one replaces the steps;
Undo brings the old ones back, so it asks nothing. A page has one main button:
here it is "Generate combo", and "Save combo" is an outlined one.

| State | Shown |
|---|---|
| Working | progress and Cancel |
| Low APM, Flow sequences | on each combo, about how much DPS it gives up against Most damage |
| No combo ends the way asked | the nearest one, and what stopped it |
| The monster cannot be used, or takes over 30 s | the reason |
| A class with no times yet, or an empty list of skills | why there is nothing |
| Loop on | the one line of "Left out on purpose" |
| Class from the game's files | the times are estimates, as Checks says |

The navbar menu "Combo builder" gets "Generator" (`#/builder/generator`).

### The generator's screens, designed again

2026-12-26: 147 to 151 and 153 to 158 of [docs/design](../docs/design/README.md).
The owner did not take the version with a column of settings: Wizard and
Witch have 14 choices of skills (decision 0066), one row for each would make the
column very high, and the page and small boxes must not change height while the
app is used. The owner left the design free.

| Part | Now |
|---|---|
| Settings | one bar over the whole width: Style, Start from, End the combo with its value beside it, and "Choose skills" with "4 excluded, 2 of 14 picked" under it. Every way to end has the same room |
| Skills | a window of their own (154). Left, "Learn one of each": a row for each choice, both skills side by side; pressing the picked one again takes the pick back, and "Clear picks" takes back all. Right, "Excluded": the cooldown option, a search field and every skill with a tick. A pick locks the other skill there. The window keeps its height; each list scrolls inside it |
| Skills, on a phone | the whole screen, with two tabs, "Learn (2 of 14)" and "Excluded (4)" (156, 157) |
| Messages | one place, left of "Generate combo", of one height: ready, progress with Cancel, what was found, and every problem. On a phone it is under the button, with "See the combos" once there are some; the page never scrolls by itself |
| Results | three places of one size, there before the first search. While a new search runs the old combos stay, dimmed. Icons in one line on a desktop and three on a phone; what does not fit is "+34" and in Details |
| Details | a window (155, 158) with the skills to learn and every skill in order with its time, and "Use this combo" |

Height of the whole page (`computed`, on the drawings): 1334 px at 1440 px wide, before a
search, with results, with each way to end and from the combo in the builder. A
result is 166 px, on a phone 352.

The owner's answers of the same day:

- The goal stays 20 s for a combo, but the text under "Generate combo" is "The search
  takes some time, usually less than 30 seconds.", in place of one that said 20.
- How much the 3 generated combos must differ stays as it is. Two of Wizard
  Succession's use the same skills in another order, and that is accepted for now.
- Suggestions also start an empty combo: decision 0068 (proposed), built in a
  pull request of its own, from the branch `feat/start-suggestions`.
- The rows of the suggestions change: step 6a.

Found while drawing:

- What a Low APM combo gives up is measured against the first search of the
  style, not the best combo that a Most damage run shows (123,797 against 124,150
  for Ninja). So the text says "about".
- A story measures that the height of the settings and of the results is the same
  before, during and after a search, at 1440 and 390 px.

## Steps

Each part is one pull request into `main`, opened when the owner asks.
The timeline of the combo (branch `claude/combo-builder-timeline-53b394`)
changes `BuilderPage` too: merge it before part B.
Plan 22 (the side column of the builder) changes the same page: do not build both
at once.

### Part A: decisions, mocks and the search

1. Done on 2026-12-26, accepted: one decision record (next free number) with the owner's
   answers, the settings and the three styles. It says that generated combos
   may use every link the builder allows, which decision 0003, point 5, does
   not let the agent's own shipped combos do. The owner accepts it.
2. Done on 2026-12-26: the screens, 144 to 158. Those of the generator were
   designed again and approved the same day.
3. Done on 2026-12-26 ("What step 3 gave"): `src/data/comboSearch.ts`, a pure function from the steps, the class's
   data, the options and the settings to a ranked list. No React, no worker.
   Improve the look ahead until the checks of quality and speed below pass.
   Start with "Score only what was added" of "Speed", inside `dpsMethod.ts`, so
   that there is still one method and its figures do not change. If speed still
   fails, stop and tell the owner before part B.
4. Done on 2026-12-26 ("What step 4 gave"): `src/data/searchWorkers.ts`, web
   workers around it ("Speed"). A new request drops the old one, and a late
   answer for an older combo is not used.

### Part B: suggestions

5. Done on 2026-12-26. `component-docs`, then the row and the block with their stories, then the
   Combo tab. Settings kept in the browser.
6. Done on 2026-12-26. Update `app-screens.md` and `saved-data.md`.

   6a. Done on 2026-12-26. Asked by the owner the same day, drawn in 144, 145, 146
   and 152. In `SuggestionRow.tsx` and its styles:

   | Change | As it was |
   |---|---|
   | The details open with the pointer on the row, not on the button at its end. Open already, they stay while the pointer crosses the button to reach them | the button is part of the row, so the pointer on it opens them too |
   | On a phone the button is 56 px wide; its icon stays 16 | 44 px |
   | On a phone the DPS is in one place in every row | already so: only the drawing of a string had it at the bottom |

   A story covers the first: the pointer on the button alone opens nothing.

### Part C: the generator

7. Done on 2026-12-26 ("What step 7 gave"). The HP of the monsters as data the app reads, from the table of
   `zone-monsters.md`, with its source. Then the tab, its route, the navbar
   entry, the skills to learn (decision 0066, point 5), the results, and "Use
   this combo" with Undo.
8. Done on 2026-12-26. Update `app-screens.md`, `product.md` (its open question on filler) and
   `glossary.md` (APM, style, suggestion).

### Part D: the margin

9. The owner records C1, or a combo they know well, 10 times or more with
   `scripts/research/input_logger.py` running. Read how late each link is, by
   its length and by its place. This gives the numbers of the margin and says
   whether late skills need more.
10. A second decision record, as decision 0062 asks, replacing its points 1 and 2
    where the margin is on: counted in every figure of the builder while it is
    set. Not saved with the combo: cards and pages show no margin, as with
    "Buff damage bonus" (decision 0039, point 8).
11. `scoreCombo` and `dps_method.py` take it, with a worked example in
    `dps-method.md`; then the setting, and "with a medium margin" beside the
    figures.

## What step 3 gave

`computed` on one computer, 2026-12-26, with the default parameters, by one-off
scripts that were not kept. One thread. Generated combos end after 10 s.

| Class and spec | Most damage | Low APM: DPS, skills a second | Flow: DPS, flows of links | First suggestion each time: mean, worst | One set of suggestions, average |
|---|---|---|---|---|---|
| Ninja Succession | 118,612 | −12%, 1.6 (was 2.3) | −4%, 7 of 21 (was 4 of 21) | 94%, 90% | 0.05 s |
| Hashashin Succession | 97,719 | −1%, 1.7 (1.8) | −3%, 12 of 18 (10 of 17) | 92%, 85% | 0.5 s |
| Kunoichi Succession | 78,188 | −4%, 1.9 (2.5) | −10%, 18 of 31 (13 of 23) | 101%, 94% | 0.3 s |
| Witch Awakening | 64,653 | −1%, 1.0 (1.3) | −3%, 3 of 14 (2 of 12) | **88%, 82%** | 0.3 s |
| Seraph Ascension | 106,818 | −1%, 1.5 (1.6) | −4%, 16 of 18 (13 of 15) | 99%, 99% | **1.5 s** |
| Warrior Succession | 89,028 | −5%, 1.6 (2.2) | −11%, 26 of 30 (13 of 20) | 97%, 92% | 0.5 s |

- The first suggestion each time is followed with its sequence, as the screen
  keeps it first. It was tried from 5 first skills (2 for Seraph), each against
  the generator from the same one, taking the best moment to stop from 8.5 to
  11.5 s.
- Ninja at 43% attack speed: 113,799 `%/s`, where C1 has 110,404.
- A 30 s combo with waits took 5 to 19 s, Seraph the longest; Low APM for
  Seraph 15 s after the last change.
- Not met yet: Witch is under 90%.

## What step 4 gave

`computed` the same way, in Chromium with 4 workers on a computer of 24 threads,
for combos of 1 to 25 skills, Most damage and Low APM in turn.

| Class and spec | One set of suggestions, longest | "Best right now", longest |
|---|---|---|
| Ninja Succession | 0.08 s | 0.003 s |
| Hashashin Succession | 0.14 s | 0.007 s |
| Kunoichi Succession | 0.09 s | 0.005 s |
| Witch Awakening | 0.09 s | 0.005 s |
| Seraph Ascension | 0.52 s, 0.39 s on average | 0.022 s |
| Warrior Succession | 0.13 s | 0.006 s |

## What step 7 gave

`computed` on 2026-12-26 with today's data, the default parameters, 2,220 AP and
Magaia Temple, by a one-off script that was not kept: one thread, 10 s combos.
Every class gave 3 combos for each style, and the builder's figures of each were those
of the search.

| Class and spec | Most damage | Low APM | Flow |
|---|---|---|---|
| Ninja Succession | 111,429 | 113,211 | 97,000, −13% |
| Hashashin Succession | 94,806 | 92,482 | 90,375 |
| Kunoichi Succession | 79,067 | 79,112 | 73,730 |
| Witch Awakening | 67,547 | 67,156 | 62,224 |
| Seraph Ascension | 108,912 | 107,349 | 104,551 |
| Warrior Succession | 89,450 | 85,980 | 81,100 |

- C1 has 95,917 at the same settings, so Ninja passes. Low APM never has more skills
  a second than Most damage, and Flow always has a larger share of flows.
- For Ninja and Kunoichi a Low APM combo is a little better than the best of Most
  damage: the search finds a very good combo, not the best. Decision 0064, point 8,
  says so. Left as it is.
- In the app, with its workers on the same computer: 4 s for a 10 s combo of
  Ninja, 7 s for one of 30 s, and 7 s for Seraph's.
- The quality of the suggestions was not measured again after 0071.

## Done when

| Check | Pass |
|---|---|
| Quality of suggestions | taking the first one each time for 10 s gives at least 90% of the generator's combo, for the six classes and specs above |
| Quality of the generator | Ninja: at least 98% of C1 at the same settings |
| Speed | suggestions within 0.5 s for a combo of up to 25 skills, with "Best right now" at once; the generator within 20 s for a combo of up to 30 s, with progress and Cancel; the page never stops answering |
| Truth | the figures of a result are those the builder shows after "Use this combo" |
| Low APM | fewer skills a second than Most damage, or the same combo, for the six |
| Flow sequences | a larger share of flows than Most damage, or the same combo, for the six; no waits; at least 85% of its damage |
| Specs | current, and the index too |

Tests: the "Truth" rule, an excluded skill that never appears (also inside a
string or a sequence), a skill taken out of the list that stays out, and an old
answer that is dropped. Interactive components get their
story tests. The quality and speed checks are run once and reported, not
committed.

## Choices for the owner

Each has a default, used unless the owner says otherwise.

| No. | Choice | Default | Other option |
|---|---|---|---|
| 1 | More margin for late skills | decided by the recording of step 9 | a fixed extra from the start, as a guess |
