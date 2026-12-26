# Plan 25: research the mechanics of every class

Written: 2026-12-26. This plan is disposable. Durable results go to
`docs/research/` and `specs/`.
Status: accepted by the owner on 2026-12-26, with the answers under "Decided by the
owner".

Research only: no change in `src/`. How the mechanics are built is planned after
it, from its results.

Read `AGENTS.md` first (above all "Research rules"), then decision
[0065](../specs/decisions/0065-class-mechanics-in-a-combo.md),
[0060](../specs/decisions/0060-class-passives-in-a-combo.md),
[dps-method.md](../specs/dps-method.md) ("A class from the game's files"),
[community-dps-sheets.md](../docs/research/community-dps-sheets.md),
[class-passives.md](../docs/research/damage/class-passives.md) and
[effects.md](../docs/research/game-files/effects.md).

## Goal

For each of the 58 class and spec pairs:

1. its special mechanics, or "none", with the skills that build, use and end them;
2. two combos that players use, with their source;
3. what differs between those combos and ours, and why.

## What counts as a special mechanic

Something of the class itself that changes a skill's damage, time or cooldown, or
which skills can be used, and that depends on what was done before. Not a plain
buff (AP, critical rate, speed): those are in `game-skills.json` and
`class-passives.json`.

| kind | meaning | examples |
|---|---|---|
| `state` | skills build it, others use it, or it runs out | Kunoichi Succession's jutsu, Agent Awakening's Soul Snatch, Sorceress's Shards of Darkness |
| `form` | a mode that opens or changes skills | Seraph's Sacramentum and Purgatum, 60 s after absorbing 100% Black Spirit's Rage; Wukong's Fighting Buddha |
| `toggle` | the player switches it at will | Deadeye's ammo, with Switch 'N Load |
| `mark` | it is on the enemy, not on the player | Dark Knight's Imperious Command |
| `cooldown` | it resets or ignores a cooldown | Musa Succession's Serene Mind; Deadeye's Switch 'N Load |
| `choice` | made before the fight; only one can be had | Agent's Piercing Round or Explosive Round |

A mechanic can be of two kinds. The examples are read from tooltips, not checked in
the game. Named by the owner to look at: Kunoichi Succession, Agent Awakening (and
the choice in Succession), Deadeye, Sorceress (both, maybe less in Awakening),
Wukong and Seraph. Found in tooltips besides: Musa and Maehwa Succession, Mystic,
Striker, Drakania Succession, Dark Knight.

## Where the combos are

In this order. Stop as soon as there are two.

1. **The class sheets** of `community-dps-sheets.md`, which says how to read the
   combos in the formulas.
2. **The combos read from videos**, in
   [`dps-from-footage.md`](../docs/research/damage/dps-from-footage.md), "Combos in
   the videos", then the videos marked "not read" there.
3. **The web**: written guides, then videos with the combo in the description.

What the sheets give, counted from the table of that file on 2026-12-26:

| sheet has | specs | which |
|---|---|---|
| 2 combos or more | 33 | all not named below |
| 1, or a list to be read | 10 | Dark Knight S, Lahn S, Mystic A, Ninja A, Nova S, Sage A, Shai, Sorceress S, Tamer S, Wukong |
| a sheet, but no combo read | 3 | Kunoichi S (tested groups of 3 to 5 skills), Seraph (download turned off, opens in the browser), Sorceress A |
| no sheet | 12 | Archer, Berserker A, Dark Knight A, Dosa S, Guardian A, Musa S, Sage S, Striker A, Tamer A, Valkyrie A and S, Warrior A |

A is Awakening, S is Succession. So about 25 specs need a search.

**Limit: about 5 minutes of searching for each spec.** Then write "not found", with
what was searched, and go on. One combo is better than none.

A combo counts when it names skills (or keys that lead to one skill each), is for
PvE, and has a date. Prefer the newest, and two by different players. Write down
the patch: a combo from before a rework of the class is `old`, and a difference may
come from that alone.

## Steps

### Step 0: prepare, once

1. Worktree and branch `research/class-mechanics`, from `main`.
2. Extract the action files of all classes again, as in
   [`access.md`](../docs/research/game-files/access.md), into a folder outside the
   repository that is kept until the plan is done. The game must be closed. If it is
   open, do not close it: go on with the rest, try again later, and note which pages
   still need step 1.3.
3. A script that scores a list of skill numbers for a spec, and prints our three
   generated combos of the same length, with the app's own code
   (`scoreCombo`, `generateCombos`), run through Vite.
4. A first scan of all 58 specs, printed, not kept as a finding. It lists what is
   suspicious before anyone reads:
   - damage lines of the tooltip that no attack in the pieces ever does;
   - skills that do damage in the tooltip and 0 in the app;
   - marker buffs (type 34) and what points to them (type 16);
   - passives, and skills whose text names a state, a form, ammo or shards.

   On 2026-12-26 a one-off scan of the first kind found cases in every spec, but
   Godslayer: Force Palm (3559) is one of them in nearly every spec and is a false
   alarm: its damage is under helper numbers. Leave it out.

### Step 1: each class and spec

1. **Read** the tooltips of its passives and of every skill the scan listed.
2. **Describe** each mechanic with the table under "The page of a spec".
3. **Check in the game's files** what the tooltip leaves open: who gives the state,
   how long, what asks for it. For Kunoichi the tooltip of the skill said nothing
   and the files had the marker.
4. **Two combos**, as above.
5. **Compare**, as below.
6. **Write the page** and go to the next. Do not stop for a doubt: note it.

### Step 2: compare

Our combo is the best of the generator, "Most damage", with the same length as the
players' and default Parameters. Different is not wrong: we score one monster, and
players also want area, protection and movement. So these are the questions, most
telling first:

| check | look closer when |
|---|---|
| Can our engine play their combo? | a step "cannot follow", or is on cooldown |
| Does each of their skills do damage? | the tooltip has damage and we give 0 |
| Same damage? Only for sheets, which give a total | base damage more than 5% apart |
| Same time? Only for sheets and footage | more than 10% apart |
| Do we use the same skills? | a damage skill in both of theirs is in none of our three, or one we repeat is in neither of theirs |
| Can ours be played? | it uses skills of two forms, or a state never built |

The order of a sheet's combo is `unverified`: do not compare orders with it, and a
step that cannot follow there is a doubt, not an error.

Give each difference one reason: `mechanic`, `our data`, `area or protection`,
`old patch`, `their error`, `our search` (the engine can use the skill, the search ranks
others higher), `cut short` (the sheet's row leaves the skill early), `not known`. **`not known` after a second look goes on the
review list** with what was tried. Do not fix data here.

### Step 3: the order of the classes

- **Part A, a trial with the hardest**: Kunoichi Succession, Agent (both), Deadeye,
  Seraph, Sorceress (both). Then read the 7 pages again, side by side: does the page
  hold every mechanic found, and is a field always empty or missing? Change the shape
  now, in this plan and in the 7 pages, and go straight on with part B. No stop.
- **Part B, the rest**, both specs of a class together: Wukong, Musa, Maehwa, Mystic,
  Striker, Drakania, Dark Knight, then the others by name. One commit for each class.
  It can be stopped after any class and taken up by another session.
- **Part C, the overview** (step 4).

### Step 4: the overview

`docs/research/class-mechanics.md`: one row for each spec with its mechanics, their
kinds, how many combos were found, and how hard it looks:

| difficulty | meaning |
|---|---|
| `none` | nothing to build |
| `shared` | counters, levels, marks and times that several classes have |
| `own` | needs something no other class has: say what |
| `unknown` | on the review list |

Then the review list, and the **questions only the game can answer**, together, so
that the owner can test them in one go.

## The page of a spec

`docs/research/<class-spec>/mechanics.md`. It starts with date, region and patch.

1. **Mechanics**, one table each, or "None", with what was looked at:

   | field | example (Kunoichi Succession) |
   |---|---|
   | name, kind | Ninjutsu, `state` |
   | built by, how much | Ghost: 4650, 4660, 4661; Soul: 4640, 4654, 4659; Spirit: 4643, 4646, 4662 |
   | most, and how long | one of each; 30 s |
   | what it changes | 4663 and 4664: their release attacks |
   | used up or runs out | used up by 4663 and 4664 |
   | when it does not work | the skill is on cooldown |
   | what the app does today | the release attacks never count |
   | source of each value | tooltip of 4629; buff groups 690, 691, 692; the owner |

2. **Combos**: name, player, source id, link, date, patch, skill numbers in order,
   length, damage if given, and whether the order is sure.
3. **Differences**, one row each: what, reason, what was checked.
   Then a second table: the skills whose largest use in the app is below the sum of
   their tooltip, with why. It also uses `charge` and `variant` (the tooltip lists
   different ways to use the skill, and one use has one of them).
4. **Open questions.** Those that only the game can answer come last, on their own.

Changed after the trial (part A): the reasons `our search` and `cut short`, the second
table, and the questions for the game. The times of single skills that are more than 10%
apart are kept together in the overview, not in the pages.

Every value is from a source, or `unverified`. A new source gets an id in
`sources.md`; a video also a row in `videos.md`.

**Never write these combos into a `combos.json`.** The app reads that file, and the
first one of a class changes how saved items of that class are read
([`saved-data.md`](../specs/saved-data.md), "Skill numbers in place of codes").

## Decided by the owner

On 2026-12-26:

1. The trial (part A) comes first, but the work does not stop after it.
2. The script of step 0.3 may use Vite, which the project already has, so that it runs
   the app's own code. No new package.

## Done when

- All 58 specs have a page. Each has two combos, or says what was searched.
- The overview, the review list and the questions for the game are written.
- `community-dps-sheets.md` no longer says that none of its combos is copied: it
  points to the pages, and still says they are not imported into the app.
- `docs/research/README.md` lists the new files.
- `python scripts/research/research_data.py` passes, and nothing in `src/` changed.

## After this plan

A second plan, written from the overview: the shape of the data, the engine, the
parts of a class, the search. Its first question is whether points 2 and 3 of
decision 0065 still hold for the classes marked `own`.

The update of 2026-12-31 changes a few classes. Do not wait for it; pages of the
classes it touches are checked again and dated once it is live.
