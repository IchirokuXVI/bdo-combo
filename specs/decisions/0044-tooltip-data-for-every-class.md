# 0044: Tooltip data and icons for every class, by skill number

Status: proposed
Date: 2026-12-22
Decided by: not decided yet. Written by an agent while the owner was away;
the app is built on it, and the owner accepts it or changes it.

## Context

The app has skill data for Succession Ninja only: `combos.json` and
`skills.json`, by skill code, with timings measured from footage
([decision 0031](0031-dps-in-typescript-and-one-skill-data-file.md)). For
every other class it knows the name of each skill number
(`skill-classes.json`) and nothing else, so a skill shows as its name or
its number ([decision 0027](0027-combos-and-layouts-without-skill-data.md)).
The owner asked (2026-12-22) for the other classes to get what a tooltip
gives: name, icon, damage, cooldown, input, effects and protections, read
from BDO Codex. Timings need footage and are not part of it.

## Decision

1. **A second kind of skill file.** Each class and spec gets
   `docs/research/<class-spec>/skill-tooltips.json`, written only by
   `scripts/research/class_skill_data.py` from the kept BDO Codex pages. A
   skill is its number, as text (decision 0027, point 3). Field list:
   [research-data-files.md](../research-data-files.md), "skill-tooltips.json".
2. **It is not a `skills.json`.** It has no frames, pairs or bonus, and the
   DPS method does not read it. A class has timings, checks and DPS only
   with a `skills.json`; with only tooltips it shows names, icons, inputs,
   cooldowns and the tooltip's lines, and still no time and no DPS
   (decision 0027; [decision 0039](0039-how-the-combo-builder-checks-a-combo.md), point 7).
3. **Which skills.** The highest rank of each skill
   ([decision 0006](0006-max-level-skills.md)), without `Black Spirit:`
   versions. A Succession file leaves out Awakening skills; an Awakening
   file leaves out `Prime:` and `Succession:` skills. The lower ranks are
   named in `ranks` and show the highest rank's data.
4. **Only what the page says.** Every line of the tooltip is kept as text.
   Numbers are taken out of it (percent, hits, cooldown in seconds), never
   computed. A value the page does not give is left out.
5. **Inputs.** `command` keeps the tooltip's lines. `input` is the first
   line that names a key and does not start with "Can be", with the key
   words in the form the specs print: `SHIFT` → `Shift`, `SPACE` → `Space`,
   `↑ ↓ ← →` → `W S A D`. A skill with no such line that can go in a quick
   slot has `quick slot`. The other ways to press a skill stay in `command`.
6. **Protections** are the tooltip lines that start with `Super Armor`,
   `Forward Guard` or `Invincible`, with their kinds in the line's order.
   Lines after "Adds the following effect(s) to … upon learning this
   skill:" or "Applies the following to …:" describe another skill: they
   stay in `effects`, and are no damage and no protection of this skill.
7. **Icons.** One picture per skill, the file BDO Codex serves (WebP, about
   1.4 kB each in the first 173, measured 2026-12-22), unchanged, in `docs/research/ui-layout/icons/skills/`, named as
   on the site (`pnw_skill_4702.webp`); the ranks and versions that share a
   picture share the file. An estimate for all classes, from the first two: about 3,000 files, 4 to 5 MB.
   The coded icons of Succession Ninja stay where they are.
8. **Loading.** The app fetches a class's files and the list of icon
   addresses only when a skill of that class is shown; the pictures are
   files of their own, never inside the script.
9. **What the app shows** for a class with tooltips and no `combos.json`,
   with the parts the screens already have and no new one: the icon
   wherever a skill is drawn; the input and the cooldown in the list of
   slots, on a slot and in a combo's steps, as for Succession Ninja; the
   input under a skill's name in the combo builder's list; and for the
   selected skill of the builder, after "No timings for this class yet.",
   its cooldown, damage lines, protections, effects and PvP lines as the
   tooltip prints them. No screen draws effects, protections or damage
   lines for Succession Ninja either; a part made for them needs a mock.
10. **A quick slot** of such a class lists only the skills whose tooltip
    says "Can be added to a Quick Slot" or "Can be used via a Quick Slot",
    as [decision 0020](0020-building-a-layout-in-place.md), point 3, asks.
    This replaces row 3 of `proposed`
    [decision 0042](0042-skills-in-a-layout-of-any-class.md) for the
    classes with tooltips; a skill with no tooltip data is still listed.
    It also replaces "No input and no cooldown" in its row 4.
11. **No cooldown check without timings.** The builder knows the cooldown
    of such a skill and not how long anything takes, so it cannot say that
    a skill is used again too soon (decision 0039, point 7). It reports no
    break for such a class.
12. **Succession Ninja** keeps its codes, `combos.json` and `skills.json`.
   Its `skill-tooltips.json` is written like any other and the app does not
   read it yet.

## Alternatives considered

- A `skills.json` for each class with `frames: null`: the builder would
  show Checks, Buffs and "Allow waits" for a class with no time at all,
  against decision 0039, point 7, and `hits` would have to say which lines
  a rotation counts, which no page gives.
- One file for the whole game: about 5 MB fetched to show one class.
- One file per class, for both specs: fewer files and no skill twice, but
  the research folders are per class and spec, and a later `combos.json`
  and `skills.json` go there.
- Every rank of every skill: about 7,500 pages to read in place of about
  3,600 (the rows of `skill-classes.json` with and without `top`, an
  estimate),
  for data decision 0006 says the app does not use.
- One picture sheet per class: fewer requests, but a build step and a
  format of our own; Ninja's icons are single files.
- Point 11, flag every second use of a skill that has a cooldown: wrong
  for every combo longer than the cooldown, and the app cannot tell which.
- Icons loaded from BDO Codex by the app: the app would depend on an
  outside service, against AGENTS.md.

## Consequences

- `research_data.py` checks every `skill-tooltips.json`.
- The repository grows by about 3,000 small pictures and 58 data files.
- A patch makes the files stale: the pages are read again and the script
  run again; nothing is edited by hand.
- A skill of a Succession character that is an Awakening skill (or the
  other way round) is looked up in the class's other file.
- The first skill of such a class a page shows costs one fetch of the
  list of icon addresses (about 0.1 kB for each icon of every class).
- When a class gets a `combos.json` with skill codes, its codes need the
  numbers of this file; how is left to that work.
