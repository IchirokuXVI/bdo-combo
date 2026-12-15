# Plan 01: Succession Ninja combo and DPS analysis

Written: 2026-12-14. This plan is disposable. Durable results go to `specs/`.
Read `AGENTS.md` and `specs/product.md` first.

## Goal

Produce a sourced document that lists Succession Ninja combos with their DPS
and, for each combo, the DPS of every skill in it. Along the way, record how
well an LLM handled the research, since that is the wider question the
project is testing.

## Out of scope

- Application code.
- Other classes, and Awakening Ninja.
- Generating or editing the BDO UI file. A first search found no public
  description of the file format; that needs its own plan.

## Ask the user before starting

Carry on with the stated default if there is no answer, and record the
assumption in `specs/product.md`.

1. Region and patch baseline. Default: NA/EU live on the day of research.
2. PvE only? Default: yes. Community DPS data is PvE.
3. Is it acceptable to measure animation times from video frames when no
   source publishes them? Default: yes, marked as `measured`, lower confidence.

## Outputs

| File | Content |
|---|---|
| `specs/glossary.md` | Terms: BSR, flow, core, add-on, SA/FG/iframe, cancel, `%/s`, string |
| `specs/dps-method.md` | The one formula and assumption set behind every number |
| `docs/research/sources.md` | Every source used: link, author, date or patch, reliability tier, what it gave us |
| `docs/research/ninja-succession/skills.md` | One row per skill |
| `docs/research/ninja-succession/combos.md` | The main deliverable |
| `docs/research/ninja-succession/strings.md` | Strings and their compatibility |
| `plans/01-findings.md` | Short note on LLM research capability (disposable) |

The method and glossary are decisions, so they are specs. The rest are
findings, so they are research. Update `specs/README.md` and
`docs/research/README.md` as each file is created.

This repository will become a backend, with the technology not yet chosen.
Keep tables regular (stable column names, one fact per cell, units in the
header) so they can be converted to structured data later. Do not choose a
data format or write code.

## Leads found while planning (not yet opened or verified)

- BDO Class Hub, Ninja Succession page: a numbered DPS combo with a repeating
  loop and a DPS priority list. It says the list is ranked using **Quiw's
  Succession Ninja DPS sheet**. Finding and reading that sheet is the first
  priority, as it is the likeliest source of per-skill DPS.
  https://bdoclasshub.com/classes/ninja/succession/index.html
- Black Desert Foundry Ninja class guide (general, may be dated).
  https://www.blackdesertfoundry.com/ninja-class-guide/
- YouTube: "Succession ninja Rework PVE DPS rotation" (`Oqk2I_aEXeo`) and
  "BDO Ninja - PVE DPS Rotation (UPDATED)" (`GoAYny4jbQU`). Check dates
  against the last Ninja rework.
- Format models from other classes: HackMD "infinite combo benchmark" guides
  for Succession Wizard and Awakening Witch. They report average DPS in
  `%/s`, a cycle time in seconds, a "Non BSR" baseline, and link a sheet.
  Use them to learn the community method, not for Ninja numbers.
  https://hackmd.io/@louisasa-lab/ByUQF0rjWx
- Still to look for: skill databases (bdocodex, Garmoth) for damage, hits and
  cooldowns; official patch notes for the latest Ninja changes; the Ninja
  class Discord's pinned resources; Korean Inven Ninja board.

## Steps

### 1. Source inventory

1. Open each lead. Search further for: `Quiw Succession Ninja DPS sheet`,
   `Succession Ninja infinite combo`, `Succession Ninja PvE rotation` plus the
   current year, and the Korean class name on Inven.
2. Find the date of the last patch that changed Succession Ninja skills.
   Anything older is `outdated` unless the skills it uses were untouched.
3. Write `docs/research/sources.md`. Tiers: A official, B skill database, C community
   sheet with a stated method, D written guide, E video, F forum post.
4. Note any source that could not be opened (login, Discord-only, deleted).

Done when: every source has a tier, a date and a one-line note on its use.

### 2. Skill table

For each Succession Ninja skill, including flows, cores and Black Spirit
Rage variants, record:

- Name, and the name used in the source if different.
- Input, exactly as the game shows it (for example `Shift + LMB`), and any
  alternative input from a previous skill.
- PvE damage: percent per hit, number of hits, extra hits, and the total.
- Cooldown. Animation time, with how it was obtained
  (`published`, `measured`, `unverified`).
- Critical rate bonus, back or down attack flags, add-on choices.
- Buffs and debuffs applied, with duration.
- Protection (super armor, forward guard, invincible) for later use.
- Resource cost and any requirement (stance, previous skill, target state).
- Source link and date.

Done when: every skill named in any combo from step 4 or 5 has a full row,
and each missing value is explicitly `unverified`.

### 3. DPS method

Write `specs/dps-method.md` **before** computing anything. It must state:

- Unit: skill damage percent per second (`%/s`), matching community sheets.
- Skill DPS inside a combo: that skill's total damage percent in the cycle
  divided by the time it occupies. Also give each skill's share of the combo
  total, which is what users will read.
- Combo DPS: sum of all skill damage in one full cycle divided by cycle time.
  For a combo that does not loop, state the window used.
- What counts as time: animation, cancels, forced waits for cooldowns.
- Assumptions, each one listed: no BSR baseline, attack and cast speed,
  critical hits, back attack, add-ons, self-buffs and debuffs, PvE hit and
  target caps, accuracy.
- One fully worked example with numbers.
- How to label confidence: `community`, `reproduced`, `computed`, `estimated`.

If the community sheet uses a different convention, adopt theirs and say so,
so the numbers stay comparable.

Done when: a second person could recompute any number from the skill table.

### 4. Part A: combos with published DPS

1. Collect every combo that comes with DPS numbers. Record the skill order,
   inputs, total DPS, per-skill DPS, cycle time, and the author's assumptions.
2. Recompute each one with our method and the step 2 table.
3. Report the difference. Under 5 percent: mark `reproduced`. Over: find
   the cause (different add-ons, speed, patch) and write it down. Do not
   silently adjust our method to make numbers match.

Done when: each Part A combo has the author's number, ours, and the delta.

### 5. Part B: combos without published DPS

1. Collect the most used combos from guides and videos that give no DPS.
   For videos, write out the skill order from the video itself.
2. Judge "most used" by how many independent sources show the same sequence,
   and say that this is the measure. There is no usage data.
3. Compute DPS with the method. Mark `computed`, or `estimated` when any
   input was `unverified` or `measured`.

Done when: each Part B combo has a total, a per-skill breakdown and a
confidence label.

### 6. Strings and compatibility

1. Cut the combos from steps 4 and 5 into strings: the short sequences that
   recur across combos or that a guide names as a unit.
2. For each string: skills, inputs, duration, damage, `%/s`, the cooldowns
   it starts, and whether it can open a combo.
3. Build the compatibility table. String B may follow string A when every
   skill B needs is off cooldown at the moment A ends. Record the blocking
   skill when it cannot.
4. Show the freestyle rotation as a chain of strings, to confirm the model
   in `specs/product.md` can express it. If it cannot, write what is missing
   under `Open questions` there.

Done when: at least one full freestyle rotation is expressed purely as
compatible strings, or the gap is documented.

### 7. Write the deliverable

`docs/research/ninja-succession/combos.md`, with this shape:

```
Summary table: combo | source | type (A/B) | cycle time | DPS %/s | confidence

Per combo:
  Source, date, patch, assumptions
  # | Skill | Input | Damage % | Time s | Skill %/s | Share of combo
  Total row
  Community number vs ours (Part A only)
  Notes and unverified values
```

Sort the summary by DPS. Part A first, then Part B.

### 8. Check and report

- Every number traces to a link or to the method plus the skill table.
- No value came from model memory. Spot-check ten random numbers against
  their sources.
- Skill names and inputs are consistent across all files.
- `specs/README.md` and `docs/research/README.md` list every new file.
- Write `plans/01-findings.md`: what the model found easily, what it could
  not reach, where it produced a wrong or unsupported value before checking,
  and how far computed numbers sat from community ones. Half a page.

## Known risks

- The key data may live in Google Sheets or Discord, which can be hard to
  read from a search tool. If a sheet cannot be read, ask the user to export
  it rather than reconstructing it from snippets.
- Search results for BDO are full of low-quality generated pages. Do not use
  a page that cites no author, date or data.
- Animation times are rarely published. This is the weakest input and the
  main driver of error in Part B.
- Guides go stale after each class rework. Date everything.
