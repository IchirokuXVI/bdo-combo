# Plan 20: the Parameters view, and figures that follow it

Written: 2026-12-24. This plan is disposable. Durable results go to `specs/`.

It is for one orchestrating session that gives work to several agents. The
orchestrator reads all of it; an agent gets the brief of its own task.

Read `AGENTS.md` first, then:

| Read | For |
|---|---|
| Decisions [0058](../specs/decisions/0058-parameters-typed-before-consumables.md), [0059](../specs/decisions/0059-how-skill-add-ons-count.md), [0055](../specs/decisions/0055-what-each-buff-does-to-a-combo.md), [0053](../specs/decisions/0053-turning-buffs-into-damage.md) | the rules. 0058 and 0059 win over 0053 |
| [dps-method.md](../specs/dps-method.md), "Parameters" and "Window" | the method |
| [app-screens.md](../specs/app-screens.md), "Parameters", "Navbar" and "Combo builder" | the screens |
| [parameters.md](../docs/research/damage/parameters.md), [research-data-files.md](../specs/research-data-files.md), "parameters.json" | the values, and what is uncertain |
| [ui-workflow.md](../specs/ui-workflow.md), [design-standard.md](../specs/design-standard.md) | building screens |

## Goal

The user sets their stats, monster, add-ons, equipment and buffs once, in a
Parameters tab of the combo builder. Every combo figure in the app then follows
them. Each combo says which attack speeds it works at.

The target is screens 98 to 103 and 112 in `docs/design/screens/`.

## Where things are

| What | Where |
|---|---|
| The method | `src/data/dpsMethod.ts` (`scoreCombo`, `MethodOptions`, `playerOf`), `src/data/gameMethod.ts` |
| The same in Python | `scripts/research/dps_method.py` |
| Fixed stats today | `CRIT_RATE`, `CRIT_DAMAGE`, `BACK_SHARE`, `BACK_OWN`, `ATTACK_SPEED` (0.4) in `dpsMethod.ts`; `GAME_ATTACK_SPEED` (0.2) in `gameMethod.ts` |
| Callers of `scoreCombo` | `browse.ts` (cards, also those of the Library and Change combo), `comboPage.ts`, `comboBuilder.ts` |
| Saving rule | `saveProblem` in `comboBuilder.ts`, also called by `builtCombo.ts` |
| Builder page | `src/pages/Builder/BuilderPage.tsx`, `BuilderRoute.tsx`; texts in `builderView.ts` |
| Browser storage to copy | `builderKept.ts` (reading a kept entry), `savedStore.ts` (telling the pages of a change) |
| Values | `docs/research/damage/parameters.json`, `buffs.json`. Nothing in `src/` reads `parameters.json` yet |

### Facts that are easy to miss

1. **`addon_tiers` uses the planner's skill numbers**, mostly those of the first
   rank (Shadow Slash 1662), not the app's (`no` 4701). Looking up `no` alone
   finds 3 of the 21 Succession Ninja skills. See task A1.
2. **0.13 + 0.2 + 0.17 is not exactly 0.5** in floating point, and C1 works up to
   exactly 50%, the default. Add attack speed as whole percents, or allow for the
   rounding, or the default user is "too fast" for C1.
3. **B1 has the steps of C1, but its timings are off** (`timingsByDefault`), so
   it has no DPS. B2, B3 and B4 fail at every attack speed.
4. **Our data has no "too slow" example.** The "42% to 72%" row of screen 112
   is made up. Make that story with fixed figures.
5. `SelectField` has no option that is "not available", and `Tabs` keeps its own
   current tab. Both need an addition.
6. `parameters.json` gives a Vell's Heart and crystals their AP too. The ticks
   leave it out (0058, point 5).

## Defaults taken

The specs and mocks do not say these. The owner can change them in the review of
this plan. When building shows that one is wrong, stop and ask.

| # | Topic | Default |
|---|---|---|
| 1 | Add-ons and classes | The six rows are kept for each class and spec, because skills belong to one. All other parameters are one set for every class |
| 2 | Where Parameters is | `#/builder/parameters`; the Combo tab stays `#/builder`. The tab and the navbar link open the same address, and changing tab keeps the combo and Undo |
| 3 | The class of the Parameters tab | the class of the combo in the builder. It gives the class buff its name, the passives and the skills with add-ons. A class with no Black Spirit's Rage has no tick for it |
| 4 | Combos with timings off | no DPS and no attack speed needed, as today. Damage is not shown either |
| 5 | Lists and waits in the builder | "Add a skill" rows and written waits use the attack speed of the figures shown: the user's, or the highest that works when that is too fast |
| 6 | A combo that works at no speed | as today: grey skills, the reason, no save |
| 7 | `%/s` and always-on add-ons | they count as buffs of the combo, like Black Spirit's Rage. The user's own AP and special damage, ticks included, stay out of `%/s`, as `net AP` and `own` do now |
| 8 | Ticks and add-ons with an empty builder | what each one adds is left empty, not +0.0% |
| 9 | AP not above the monster's DP | "Too weak for this monster." in place of the damage; `%/s` stays, with no gain from AP and monster DP, as now |
| 10 | Shares over 100% | back counts first, then down, then air, up to 100% together |
| 11 | Numbers that cannot be read | an empty or unreadable field uses the typical value; it is not changed while the user types |
| 12 | A loop that never settles | the last of 50 passes, as now (0059, "Open point") |

## How to run it

### Three parts, three pull requests

| Part | Branch | Pull request title | Needs |
|---|---|---|---|
| A. Method and data | `feat/parameters-method` | `feat: count stats, add-ons and attack speed limits in the dps method` | this plan merged |
| B. Components | `feat/parameters-components` | `feat: add the parts of the parameters view` | this plan merged |
| C. The view, and every figure | `feat/parameters-view` | `feat!: add the parameters view and score every combo with it` | A, B and plan 19 (navbar) merged |

A and B run at the same time. After A and B alone, the app looks and counts as
before: only C changes a figure. The navbar's branch already has
the Parameters link, by the owner's wish: it opens `#/builder/parameters`, which
shows the builder until C adds the tab. Check what is in `main` before C2 starts. If
plan 19 is not merged when C is ready, ask the owner to merge it first.

### Rules for the orchestrator

- **You own the part branch.** Each agent works in its own worktree, on its own
  branch from the part branch (`feat/parameters-method-a2`). You merge it in after
  checking it, then remove its worktree. Agent branches are not pushed.
- **One owner for each file.** The tables below say who. An agent that needs
  another file stops and tells you. You alone edit `specs/`, `docs/design/`,
  `src/styles/tokens.scss` and `src/styles/_mixins.scss`; agents send you the
  text or value they need.
- **First commit of each part: the shared types**, by you, before any agent starts.
- **At most three agents at once**, and one at a time running the full test suite
  or Storybook: they share one computer. Each uses its own Storybook port and
  stops it (`npm run storybook:stop`).
- **An agent's report is not proof.** Read its diff and run its checks yourself.
- A brief holds: the goal, the files it owns, the files to read, the rules by
  decision and point, the checks, and what it must not do. Say too: no new
  package, no commit outside its branch, no push, no invented numbers.
- Before C, stop and ask the owner to merge A and B. Never merge into `main`.
- Commit, push and open the three pull requests only if the owner asked for that
  when starting you; otherwise ask once per part.

## Part A: method and data

You first commit `src/data/parameters.ts` with the types and no logic:

| Type | Holds |
|---|---|
| `Parameters` | what the user set: typed stats as text, two levels, a zone's name or a custom DP or neither, tick ids, always-on add-ons, add-on rows by class and spec folder |
| `Stats` | what is used, as shares: AP, critical rate and damage, attack speed, own back, down, air and special damage, the three shares of hits, the monster (`reduction`, and `cap` and `over_cap` when it has a cap) |
| `AddOnSlot` | the planner's skill number, and up to two add-ons |

### Tasks

| Task | Owns | Does | Needs |
|---|---|---|---|
| A1 Skills with add-ons | `scripts/research/addon_skills.py` (new), `docs/research/damage/addon-skills.json` (new), `scripts/research/research_data.py` | the list below | types |
| A2 Python method | `scripts/research/dps_method.py` | stats, add-ons, attack speed limits, first pass | A1's shape, from you |
| A3 App method | `src/data/dpsMethod.ts`, `gameMethod.ts`, their tests | the same rules, **without seeing A2's code or figures** | types, A1's shape |
| A4 Parameters | `src/data/parameters.ts`, `parameterTicks.ts`, `parametersKept.ts` (new), their tests | from what the user set to `Stats`; keeping it | types |

A2 and A3 work from the specs apart from each other, so a difference shows a
mistake or an unclear rule. That is why they must not share results.

**A1.** For each class and spec, the skills that take add-ons: planner number,
the app's skill numbers it stands for, name, tier. A skill's planner number is the
first of these that is in `addon_tiers`:

1. its own number;
2. a lower rank of it (`top` in `skill-classes.json`);
3. the skills in its `base`, and their lower ranks;
4. its `note_no` in `combos.json`. Shuriken Malice (1675) and Shuriken Flight
   (1678) are found only this way.

Three skills are found in two tiers. For Prime: Ocean's Allure and Crackling Flame
their own number settles it. Savage Decree III has two lower ranks, 6997 (tier 1)
and 7029 (tier 2): read which one on the planner (S56). List every `Prime:` skill
left with no tier; do not guess one from its name.

Succession Ninja must give these 21: tier 1 Shadow Slash, Shuriken Malice,
Floor Sweeping, Throwing Kick; tier 2 Fatal Blow, Red Rain, Shuriken Flight, Fox
Claw, Beheading the Dead, Black Moonlight, Ankle Cutter, Blade Spin, Crescent
Slash, Cut Throat, Dark Frenzy, Ghost Greeting, Ground Thrust, Shackles, Shadow
Clone, Shadow Stomp, Smokescreen. A part of a skill (`of`, such as the first hit
of Beheading the Dead) has the add-ons of its skill.

**A2 and A3.** Both add, with today's stats as the default so nothing changes yet:

- every stat of `Stats` in place of the constants, and a monster with no cap;
- special damage in both critical damage and back, down and air damage (0053,
  point 1);
- the class's own attack speed passives apart from the level and ticks: 13% for
  Succession Ninja, 0 for the others;
- add-ons: they start with the skill's use, count for the skills after it, are
  renewed and not doubled, add to a skill's own buff, and are carried in a loop
  (0059, points 4 to 7). An always-on one counts once;
- for a loop, the first pass beside the repeating one;
- damage: `%/s` turned into damage with the user's net AP and special damage;
- `attackSpeeds(combo)`: highest and lowest whole percent from 0 to 100 (0058,
  point 12), or none when no speed works. A loop must also be able to restart.
  Scan down from 100: do not assume that a slower speed always works.

The search scripts import nothing from `dps_method.py`; they stay as they are, and
no combo is searched again.

**A4.** Ticks are named by an id of ours and point to item numbers; every value
comes from `parameters.json` and `buffs.json`. Order, names and rules are those of
screen 98:

| Group | Rule | Items (`no`) |
|---|---|---|
| Black Spirit's Rage and class buff | any | from `buffs.json` |
| Meal | one | 9692, 9693 |
| Draught | one | 1399, 1407, 1403, 1401, 1405, 795, 1051 |
| Perfume | one | 1411, 734, 1413, 771 |
| Villa, church and furniture | any | 43706, 761879, and AP furniture (3013; the others give the same) |
| Alchemy stone | one | 45332, 761839, 761840, 761841 |
| Damage crystals | one pair | two of 15672, two of 15254 |
| Other crystals | any | two of 15279, two of 15691, two of 15298, one 15736 |
| Lightstone set | one | the five sets, `with_amplified` |
| Always on (in Skill add-ons) | any | the seven of `addons` |

- Consumables, villa, church and furniture give AP; the groups below them do not.
- A consumable's `levels` change nothing (0058, point 4). `fixed_damage` and
  accuracy are not counted.
- Zones: those with a cap over 1,000, and the three Dark Energy Floodlands as one:
  47 in all. The typical one is Hermesia Castle.
- Kept in local storage as `bdo-combo:parameters`, not a record. Each part that
  cannot be read, such as a zone that is gone, falls back alone to its default; the
  rest is kept. Pages hear of a change, also from another tab.

### Check of part A

You compare A2 and A3 with a one-off script that is not committed: the cases
below, then a few hundred made-up combos and loops with random stats and add-ons.
Explain every difference from the spec, then fix the side that is wrong. An
unclear rule goes to the owner.

Default stats: AP 2220, critical rate 63%, critical damage 260.5% + 19% special,
back 8% + 19% special, 75% back hits, Hermesia Castle, attack speed 50%.

| Case | `%/s` | Seconds | Source |
|---|---|---|---|
| Today's stats: every worked example of `dps-method.md` | unchanged | unchanged | the spec |
| `SS FB RR SF FC BH BM GC SS M`, default | 102,392 | 5.438 | `dps_method.py`, speed set to 50% |
| C1, default | 110,910 | 9.120 | same |
| C1, limits | up to 50%; at 51% step 20 is 0.02 s early; at 75% step 12 is not ready | | same |
| `~M FB SS HA EM BS FC BM GC SF M ST CT DC MD SM FB RR M EM`, loop, default | 65,081 | 14.64 | same |
| the same, first pass | 104,043 | 8.87 | same |
| Screen 98: the first combo, AP typed 2,110, critical damage typed 249.5%, back typed 5%, down and air 10%, the add-on rows drawn there | 116,531 | on the screen | the mock's own code: not checked by a second source |
| the same, damage | 447,911 a second | | the mock's own code |

The two rows from the mock are a comparison, not the truth: when both methods agree
with each other and not with them, tell the owner.

Then: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, and
`python scripts/research/research_data.py`. No figure in the app has changed.

### Tests of part A

Expected values come from the spec, the table above or a hand calculation.

| Test | Mistake it catches |
|---|---|
| The default ticks give the "Used" column of 0058, point 7 | a crystal's AP counted, a pair's bonus missed, a consumable's level added |
| C1 works up to 50%, and not at 51% | the rounding of fact 2; a limit one off |
| An add-on does not count for its own skill, and does for the next | counted from the wrong step |
| An add-on is carried into the next pass of a loop, not after a combo that ends | carried in the wrong case |
| A species draught adds AP in its zones and with a custom DP, not elsewhere | the custom DP forgotten |
| Kept parameters with a zone that is gone keep the rest | one bad entry loses everything the user typed |

Each must be seen failing once (`AGENTS.md`, "Tests").

### Specs of part A

`dps-method.md`: the new stats, worked examples at the default stats, and which
examples keep the older ones. `research-data-files.md`: `addon-skills.json`, and
that the app reads `parameters.json`. `saved-data.md`: `bdo-combo:parameters`.

## Part B: components

Every agent first uses the skills `component-docs` and `write-stories`, and reads
the taste and antislop skills in `.agents/skills/`. Components take plain props:
no file, storage or method inside. You first commit the prop types.

| Task | Owns (`src/components/`) | Is | Screens |
|---|---|---|---|
| B1 Monster | `MonsterField/` (new) | the field with its list and the line under it. A combobox the user types in, with the keys of `SelectField` | 98 to 100, 102, 103 |
| B2 Stats | `StatRows/`, `LevelPicker/` (new) | rows with "Yours", "Added", "Used"; a level from 0 to 5 | 98, 101, 103 |
| B3 Add-ons and ticks | `AddOnRows/`, `BuffTicks/` (new), `SelectField/` | six rows of a skill and two add-ons; tick groups with what each adds. `SelectField` gets options that are not available | 98, 103 |
| B4 Figures | `ComboFigures/`, `Card/`, `Tabs/` | damage, attack speed needed, first pass, the line under the figures, too fast and too slow; the same short message on `Card`; a `Tabs` whose current tab the page can set | 98, 101, 112 |

- Filtering the zones (words, monster type, the start of a number, the six nearest,
  "Use 1,900 as a custom DP") has several cases: a plain function,
  `src/data/zoneSearch.ts`, owned by B1. The rules are in `app-screens.md`,
  "Parameters". Its test takes its cases from there and screen 102.
- "One at a time" ticks can be cleared, so they are tick boxes, not radio buttons.
- Every skill field has the same width; the icon shows in the list too.
- A new prop is optional: today's uses of `Card`, `Tabs`, `ComboFigures` and
  `SelectField` look the same as before.
- Stories: every state of the screens, the longest name, 1440 and 390 px. Every
  interactive component has one test, and you can name the mistake it catches.

**Check of part B:** all tests and the accessibility check pass. You compare each
component with its screen at both widths, side by side, not from the agent's
report. A difference is fixed or brought to the owner.

## Part C: the view, and every figure

You first commit the props of `ParametersTab` and one function that both C2 and C3
call: a combo's figures with the kept parameters, its limits, and the speed the
figures are for. Results are remembered by combo and parameters, because limits can
take 101 scores for each combo.

| Task | Owns | Does | Needs |
|---|---|---|---|
| C1 The tab | `src/pages/Builder/ParametersTab.tsx` with styles and stories, `src/data/parametersView.ts` | puts part B together; works out what each tick and add-on adds, as damage per second with it over without it | commit above |
| C2 The builder | `BuilderPage.tsx`, `BuilderRoute.tsx`, their stories and styles, `comboBuilder.ts`, `builderView.ts`, `builtCombo.ts`, `App.tsx` | two tabs under one panel that stays in view on a wide window; the address, and that the navbar link opens the tab; the saving rule | C1's props |
| C3 Other pages | `browse.ts`, `savedItems.ts`, `changeLists.ts`, `comboPage.ts`, the Browse, Library and Combo pages and stories | every card, order, chart and steps table follows the parameters; damage on a combo's own page | commit above |
| C4 Review | nothing: a fresh agent, no part in the building | reads the whole diff against 0058, 0059 and `app-screens.md`, point by point, and tries to break the app | C1 to C3 merged |

Where each figure shows (0058, points 11, 15 and 17):

| Place | `%/s` | Damage | Attack speed needed |
|---|---|---|---|
| Panel of the builder, a combo's own page | yes | when AP and monster are both given | yes, with the full message |
| Cards | yes | never | yes, with the short message |
| Order by DPS, damage chart, steps table | yes | never | no |

- The builder's saved state (`bdo-combo:builder`) keeps its shape: a combo kept by
  today's app must still open.
- "Buff damage bonus" and the buffs already up at the start stay in the Combo tab.
- The texts that name a fixed attack speed ("at attack speed +20%") say the user's.
- Once nothing uses them, remove the old constants, `playerOf`'s guesses from
  0053 and `zones.json` from the app. The Python side and the research keep it.
- Stories of pages take their parameters from outside, never from the browser's
  storage, so one story cannot change another.

**Tests of part C**, each seen failing once: a tick in Parameters changes the
panel's figure; changing tab keeps the combo and Undo; a combo that is too fast for
the user can be saved, and one that works at no speed cannot.

**Check of part C**, in the built app (`npm run build`, `npm run preview`), by you:

1. First visit: every default tick on, `102,392 %/s` for the first combo of the
   table above, no damage shown.
2. Type AP and pick a zone: damage shows in the panel and on the combo's page, and
   on no card.
3. Tick Black Spirit's Rage: C1 is too fast at 75%, on its page, its card and in
   the builder, with figures for 50%. It can still be saved.
4. Reload: everything typed and ticked is still there. A second tab follows.
5. Put an older `bdo-combo:builder` entry in place: it opens.
6. Change to Ranger: the class buff has another name, the add-on rows are those of
   Ranger; back on Ninja, its rows are still there.
7. Only the keyboard, then 390 px wide, then a long list: nothing is cut off or out
   of reach.
8. Type quickly in a stat with a 20-step loop in the builder: no visible delay.

**Specs of part C:** take out "Not built" in `app-screens.md` and
`dps-method.md`, and write down what the build decided, the defaults above too. A
default that is a real choice becomes a `proposed` decision. Update
`docs/design/README.md`; the screens stay until the owner accepts the build.

## Stop and ask the owner when

- a rule can be read in two ways, or a default above turns out wrong;
- A2, A3 and the mock do not agree and the spec does not settle it;
- something needs a new package, a new game number or a change to an accepted
  decision;
- a test that is there today would have to be weakened;
- you get to the passives of other classes (A2, "Your stats") and
  [decision 0060](../specs/decisions/0060-class-passives-in-a-combo.md) is still
  `proposed`. Their data is in
  [`class-passives.json`](../docs/research/damage/class-passives.json).

## Not in this plan

- Importing from Garmoth.
- Counting and showing the passives of other classes, until decision 0060 is
  `accepted`: their "Used" is too low until then. Say so where the app already says
  that times are estimates. The owner wants them shown in the Parameters tab; no
  mock has them.
- Searching for new combos at 50%.
- An average for loops that never settle.
- Reading the values again after the update of 2026-12-31. It does not hold this
  work back; the list of what to check is in `parameters.md`.

## Done when

- [ ] Every state of screens 98 to 103 and 112 is in the app or a story.
- [ ] The app and `dps_method.py` agree on every case of part A.
- [ ] Every place in the table of part C shows what it says, and no other.
- [ ] The eight checks of part C were done in the built app.
- [ ] C4's findings are fixed or listed for the owner.
- [ ] No spec says that Parameters is not built.
- [ ] Each pull request lists its tests with the mistake each catches, and the
      stories to look at. The owner is offered `/ui-review`.
- [ ] No Storybook server and no worktree of an agent is left.
