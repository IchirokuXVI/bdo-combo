# 0039: How the combo builder checks, keeps and scores a combo

Status: accepted
Date: 2026-12-21
Point 5 replaced by [0040](0040-undo-and-reset-in-the-combo-builder.md), 2026-12-21
Decided by: project owner (answers of 2026-12-21 to the questions of the
plan for the combo builder; this record written by the agent)

## Context

The combo builder lets a user build a combo for any class
([decision 0013](0013-combo-and-layout-share-a-page.md),
[0016](0016-combo-builder-editing.md),
[0027](0027-combos-and-layouts-without-skill-data.md)). Building it raised
questions the earlier records leave open or answer in a way the approved
mocks do not follow: which pairs of skills may be joined
([decision 0003](0003-combo-build-rules.md), point 5, allows only pairs seen
in footage; mocks 5 and 22 put Shadow Slash after Ghost Claw), what a skill
still on cooldown does with waits allowed, how a broken loop is shown, where
the combo being built is kept, and what a skill with no data does to the
figures. On 2026-12-18 the owner set the rule "One step without it leaves
that quantity out for the whole combo" (`dps-method.md`, "What is shown when
data is missing"); point 7 below replaces it.

## Decision

1. **Which skill may follow another, in the builder.** Any pair the entry
   and exit rules of the data allow. A pair that is not `strong`, and whose
   first skill is not in `pairs.any_after`, takes the skill's "anything
   else" time (`dps-method.md`, "Which time a use takes"). Checks counts
   such pairs: "2 links were not seen in footage. Their times are
   estimates." Decision 0003 is not rewritten: its point 5 still holds for
   the combos the agent searches and ships, and the search scripts keep to
   `strong` pairs.
2. **A skill on cooldown, with "Allow waits" on.** It can be added. Its row
   in the lists says "Adds a wait of 0.9 s", and it is added with that wait.
   With waits off, its row says why it cannot be added ("Shadow Slash: ready
   in 2.5 s").
3. **A loop that breaks at its restart.** No skill turns grey. Checks says
   "Problem: loop" with the reason; the figures are those of one pass; the
   combo cannot be saved while Loop is on.
4. **The combo being built** is kept in this browser, as the research
   builder does. Leaving the page never asks "Discard your changes?".
   Replacing it asks first when it has changes that are not saved.
5. **"Start from"** offers only "Empty combo". To start from another combo,
   the user opens that combo's page and presses "Open in combo builder".
6. **Phone.** The page works in one column: the combo, then the lists, then
   Checks and Buffs. Skills move with Earlier and Later; there is no
   dragging on a phone.
7. **Skills with no data.** Every skill can be used, also one with no data
   at all, movement skills among them. What has no time or damage recorded
   is left out of the times and the DPS, step by step, not for the whole
   combo:

   | The step has | Time and rules | Damage |
   |---|---|---|
   | a time and damage | checked and timed as any skill | counted |
   | a time, no damage | checked and timed | adds none |
   | no time, whatever else it has | never a break and never grey; takes 0 s and has no cooldown; every check and every time is worked out as if it were not in the combo | adds none, also when it has hits: damage with no time would raise the DPS |
   | a time, no cooldown | its cooldown is never a break | counted |

   | The combo has | Shown |
   |---|---|
   | a time for every step | the figures |
   | a time for some steps | the figures of those steps, "Skills" counting every step, and the line "2 skills have no timings. They add no time and no damage." in Checks, on the combo's page and under the figures of its card |
   | a time for no step, or a class with no `skills.json` | the number of skills only; no Checks, no Buffs, no "Allow waits" |

   The rules the timings spec gives for movement skills (which skills each
   cuts short, the entries it opens) are not applied until those skills are
   measured. The builder no longer uses placeholder times for them.
8. **"Buff damage bonus" and "Already up when the combo starts"** are not
   saved with the combo. They are kept with the combo being built, in this
   browser. A card and a combo's page always show the figures with the bonus
   on and no effect up at the start.
9. **Classes with no research.** The builder works for every class, from
   the skills of `skill-classes.json`, by name. It cannot show damage or
   times there; the combo is still built, saved and shared.

## Alternatives considered

- Only pairs seen in footage (decision 0003, point 5, as written): most
  combos a player builds by hand would be refused, and the approved mocks
  already join pairs that were never timed.
- A skill on cooldown not available with waits allowed (as mock 22 draws
  it): the user would have to know to add the skill and let the wait come,
  which the list does not tell them.
- A broken loop grey from its first skill: every skill would turn grey for
  one problem at the restart, and the one pass still works.
- Asking "Discard your changes?" on leaving: the browser keeps the combo, so
  nothing is lost.
- "Start from" listing every combo: the combo's page already has "Open in
  combo builder", and the list would repeat the Browse page.
- One step with no data leaves the quantity out for the whole combo (the
  rule of 2026-12-18): one movement skill would hide the DPS of a combo
  whose other skills are all timed.
- Placeholder times for movement skills: they were never measured, and a
  guess would change the DPS.

## Consequences

- `dps-method.md`, "What is shown when data is missing", is rewritten to
  point 7; it also says how a broken combo and a loop are scored.
- `app-screens.md` gets a section "Combo builder" with these rules.
- `research-data-files.md`: a wait (`~X`) may stand in any combo the user
  saves, not only in a loop; the shipped files keep their rule.
- `ninja-succession-timings.md`, "Movement skills": the placeholder times go.
- A combo built from untimed pairs shows a DPS that rests on estimates;
  Checks says how many links those are.
- A combo with many skills with no time shows the DPS of the few that are
  timed; Checks, the page and the card say how many are left out.
- A ready-made combo keeps its figures: C1 has every time, and B1 to B4 have
  their timings off.
