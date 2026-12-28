# Plan 29: the generator makes loops

Written: 2026-12-27. This plan is disposable. Durable results go to `specs/`.
Status: accepted by the owner on 2026-12-27, with
[decision 0074](../specs/decisions/0074-generated-loops.md). Part A is built
(2026-12-27, step 9 tried and left out, see "What part A found"). Part B is built
the same day, from mocks 169 to 174, approved by the owner. Left: the owner
tries it in the app.

Read `AGENTS.md` first, then decision 0074,
[decision 0064](../specs/decisions/0064-suggestions-and-the-combo-generator.md),
[dps-method.md](../specs/dps-method.md) ("Window") and
[app-screens.md](../specs/app-screens.md) (the Generator tab, "Loops and buffs").

## Goal

A switch "Loop" in the generator makes up to 3 loops, from nothing or from the
combo in the builder. From nothing, the best is better than what the user gets
today by generating a combo and turning Loop on.

## What is there and what is missing

| Part | Today | Needed |
|---|---|---|
| Scoring a loop | `scoreCombo` repeats passes to the steady state, up to 50 | nothing |
| Goal of the search | damage of one pass (`makeCombos` in `comboSearch.ts`) | damage of the repeating pass over its duration |
| A combo while it grows | `Grown` keeps the last use of each skill (`growingCombo.ts`) | the first use of each skill too, and the first skill |
| The end | the last skill in full (`Grown.end`) | the last skill into the first one, in full before a wait, or left early |
| Later passes | `placeWaits` in `comboBuilder.ts` fixes one break after the first pass | fix them one after the other |
| Two results differ | `differs` compares place by place | compare them in every rotation |
| Buffs "Already up" | the page leaves them out only while Loop is on (`builderExtra`) | left out for generated loops too: `growerOf` would count them |

## Steps

Each part is one pull request into `main`.

### Part A: the search (no screen)

| No. | Step | Where |
|---|---|---|
| 1 | A grown combo gives what a loop needs: when each skill was first used, and the pass length if it starts again here. That is the later of two moments: when the last skill leads into the first one, and when every skill is ready again (last use + cooldown − first use). The steps it starts from count as any other: they are in every pass | `growingCombo.ts` |
| 2 | Fix breaks of later passes with waits, one step after the other, until the loop holds or a wait does not help. The builder uses the same function, so turning Loop on there gets better too | `comboBuilder.ts` (`placeWaits`) |
| 3 | A new end, `{ kind: 'loop'; seconds }`, for the switch: `seconds` is the longest pass. The search ranks combos as today, and rates each one it meets as a loop by an estimate: its damage from a cold start over the pass length. The best estimates are kept, then scored with `scoreBuilding` with Loop on, with step 2 when waits are allowed. Only that score decides | `comboSearch.ts` |
| 4 | With waits allowed, search with and without waits, and take the better loops of both. The search without waits has more room, and it won for Lahn, Drakania, Mystic and Ninja Awakening and for Striker Succession | `comboSearch.ts` |
| 5 | Styles, choices of skills (decision 0066), skills left early (0067) and the 85% rule work on the new value. The last skill may be left early for the first one | `comboSearch.ts` |
| 6 | Up to 3 loops, compared in every rotation. From the combo in the builder they all begin the same way, so they are compared as combos are | `comboSearch.ts` (`differs`) |
| 7 | From the combo in the builder: its skills and their order stay. Waits may be put on its steps, also the one back to the start, so the result is no longer those steps with others after them (`addSequence`) | `comboSearch.ts` |
| 8 | No loop: a new problem `no-loop`, never the nearest combo. A combo in the builder that already lasts longer than the longest pass: `already`, as today | `comboSearch.ts` |
| 9 | Try to steer the search: rank a combo by the damage it can still keep up over a whole pass, not only by the damage so far. Keep it only if the total over the 58 classes goes up and no class loses more than 1%; else leave it out and say so in the pull request | `comboSearch.ts` |

Step 3 is a filter on the search there is now; step 9 is what could make it
better. Do them in that order, so that step 9 is measured against step 3.

### Part B: the screens

| No. | Step | Where |
|---|---|---|
| 10 | Draw the changes and get them approved: the switch "Loop" first and "Cancels before the first hit" after it, "End the combo" while it is on, a result that is a loop (two figures, the wait back to the start), its details, and the messages below. Computer and phone | Claude Design, then `docs/design/` |
| 11 | The switch is kept in the browser. The longest pass has its own value, so the 10 s of a combo stay. While Loop is on the other two ends cannot be used, and the user's own choice is kept, as for other choices that cannot be used now | `generatorKept.ts`, `generatorView.ts` |
| 12 | The tab: score the results as loops, leave out "Already up", take away "Not available with Loop on." The combo in the builder can be the start whether its own Loop switch is on or off | `GeneratorTab.tsx` |
| 13 | "Use this combo" sets the Loop switch of the Combo tab, in one Undo with the steps. "In the builder" is said only when the switch is the same too | `BuilderPage.tsx` (`takeGenerated`), `GeneratorTab.tsx` |
| 14 | Specs: `app-screens.md`, `saved-data.md`, `product.md`, `glossary.md` | `specs/` |

Messages, to be approved with the mocks:

| When | Text |
|---|---|
| Under the switch | "The last skill leads back into the first." |
| "At a total damage" and "When a monster dies", with Loop on | "A loop has no end" |
| No loop from the combo in the builder | the messages below, with "or start from nothing" in place of "or exclude fewer skills" |
| That combo is longer than the longest pass | "Your combo already lasts 12.4 s.", "Set a longer time, or start from nothing.", as today |
| No loop, Allow waits off | "No loop without waits found.", "Turn on Allow waits on the Combo tab, or exclude fewer skills." |
| No loop, Flow sequences | "No loop without waits found.", "Flow sequences never waits. Choose another style, or exclude fewer skills." |
| No loop, waits allowed | "No loop within 40 s found.", "Set a longer time, or exclude fewer skills." At 40 s, without "Set a longer time" |

## Left out on purpose

| Left out | Why |
|---|---|
| An opener played once, before the loop | owner, 2026-12-27: an opener is in the loop too. The app has no way to save one that is not |
| Suggestions with Loop on | they add to the end of a combo, and a loop has none |
| New class mechanics | plan 28. It changes the figures, not this search |

## What was measured

A throwaway prototype, 2026-12-27, not committed: steps 1 to 4 on the code of
`main` at `fa3f7bf`, for Most damage, from nothing, default parameters, skills with a cooldown
of 60 s or more excluded, and no skill left early. DPS in `%/s`, `computed`.

"Today" is the best combo of the generator after 10, 15, 20 and 30 s, with Loop
turned on and a wait back to the start:

| Class | Today | Loop, 30 s | Loop, 40 s | Loop, 40 s, no waits |
|---|---|---|---|---|
| Ninja Succession | 89,407 | 97,049 | 98,244 | none |
| Kunoichi Succession | 65,132 (a pass of 33.6 s) | 48,788 | 72,337 | none |
| Witch Awakening | 52,911 | 65,973 | 66,294 | 66,139 |
| Lahn Succession | 74,170 | 83,275 | 83,275 | 83,275 |
| Musa Succession | 71,064 (30 s not tried) | 73,860 | 75,493 | none |
| Warrior Succession | 86,041 (10 and 20 s not tried) | 96,637 | 96,637 | 92,974 |

- All 58 classes and specs, 30 s: a loop for each with waits. Without waits none
  for Agent, Kunoichi, Musa and Ninja Succession and Valkyrie Awakening, and
  only poor ones for Warrior Awakening (5,238 against 99,512), Wizard Succession
  (19,997 against 69,374) and Witch Succession (32,664 against 84,018).
- Later passes: all 301 loops kept for Ninja Succession broke on a later pass,
  since attack speed is already up. Up to 4 waits fixed every one. Its best loop
  waits 0.6 s in all.
- Not tried: a loop from the combo in the builder. Its skills are fixed, so a loop
  without waits will be rarer there.
- Time, on one thread: about 5 to 11 s for one search with waits when little else
  ran, and up to 34 s with 17 searches at once.

## What part A found

2026-12-27, `computed` by throwaway scripts on the built search, with the
settings of the table above. DPS in `%/s`.

| Class | Loop, 40 s, prototype | Built | Built / prototype |
|---|---|---|---|
| Ninja Succession | 98,244 | 104,112 | 106.0% |
| Kunoichi Succession | 72,337 | 75,208 | 104.0% |
| Witch Awakening | 66,294 | 66,278 | 100.0% |
| Lahn Succession | 83,275 | 87,540 | 105.1% |
| Musa Succession | 75,493 | 74,391 | 98.5%, under the 99% asked for |
| Warrior Succession | 96,637 | 95,979 | 99.3% |

- Musa: other widths of the search gave 72,300 to 74,700, up and down with no
  pattern. No width was picked to pass this one check.
- All 58 classes and specs, 40 s, waits allowed: 3 loops or fewer for each, all
  hold, and no pass, the first included, is over 40 s.
- 40 s, no waits: a loop for all 58 too, unlike the prototype (Ninja Succession
  103,945, Musa Succession 74,386, Kunoichi Succession 71,727, Agent Succession
  85,163). Poor ones: Valkyrie Awakening, 2 skills over and over (20,909 against
  99,029 with waits), and Tamer Succession (72,257 against 93,784). So "No loop
  without waits found." is rare, and the check for it needs a short pass or many
  skills excluded.
- When no loop holds, the search runs again with half the longest pass, down to
  5 s. Without it Agent Succession had none at 40 s, though one of 8.27 s fits:
  300 longer ones were rated better, and all broke on a later pass.
- 5 classes at 15 s with Flow sequences, Low APM, cancels before the first hit,
  no waits, and from 3 skills: all hold, and those from the 3 skills begin with
  them. Witch Awakening has none from its 3 skills at 15 s.
- The same settings twice gave the same loops on these 5 classes.
- Step 9, steering: six ways to rank were tried on 15 classes. Each lowered the
  total, and 8 to 13 classes lost more than 1%. Left out.
- Time on one thread, against a combo of 30 s with the same settings: 1.6 to 2.3
  times (Ninja 2.33, Warrior 2.06). To be measured in the app in part B, where
  the work is shared between workers. The line "usually less than 30 seconds"
  has to be true for loops too, or change.
- Not caught by a test: the shorter search above (a test would take seconds),
  and a loop checked on its first pass only, inside the
  search. The test of `placeWaits` covers the waits of later passes.

## What part B found

2026-12-27, `computed` in the built app, on one computer of 24 threads, one
search at a time, default parameters:

| Class, style | Combo, 30 s | Loop, 40 s | Times as long |
|---|---|---|---|
| Ninja Succession, Most damage | 7.0 s | 18.2 s | 2.6, over the 2 asked for |
| Warrior Succession, Most damage | 8.5 s | 16.7 s | 2.0 |
| Musa Succession, Low APM | 7.5 s | 13.7 s | 1.8 |

- Before two changes the first two took 23.8 and 21.3 s. The search scores no
  more loops once 80 of them hold (40 in the narrower searches) instead of 300
  in all, and the search without waits leaves no skill early.
- All 58 classes and specs after them, 40 s, waits allowed: 3 loops each, all
  hold, none over 40 s, 99.97% of the DPS of before on average. Lower: Wizard
  Awakening 99.2%, Woosa Awakening 99.5%.
- "Usually less than 30 seconds" is true for these. The app uses at most 4
  workers, so a computer with fewer cores takes longer; not measured.

## Done when

| Check | Pass |
|---|---|
| Every generated loop, all 58 classes, scored with `scoreBuilding` and Loop on | no break and no loop problem, and no pass over the longest allowed |
| The six classes above, 40 s, waits allowed | each at least 99% of its "Loop, 40 s" |
| Allow waits off, and no loop fits (a short pass) | the message of point 5, and no combo |
| From a combo in the builder | every loop begins with its skills in their order, and its figures count them in every pass |
| The same settings twice | the same loops |
| "Use this combo", then Undo | the old steps and the old Loop switch |
| A combo that ends after a time | the same combos as before this plan |
| Time of a search | no more than twice that of a combo of 30 s with the same settings, in the app |

Tests, by the rules of `AGENTS.md`; see each one fail first:

| Test | Mistake it catches |
|---|---|
| A loop whose second pass is faster gets a wait where that pass breaks, and holds | a loop checked on its first pass only |
| A generated loop has the figures the builder shows with Loop on | the estimate shown in place of the score |
| No waits allowed and no loop: `no-loop`, and no combo | falling back to the nearest combo |
| The same loop from another skill is not a second result | comparing place by place |
| Story of the tab: "Use this combo" with a loop turns Loop on, and one Undo takes both back | the switch left out of the undo step |

Keep each search in the tests small (few skills, a short pass): one search over
a whole class takes seconds.
