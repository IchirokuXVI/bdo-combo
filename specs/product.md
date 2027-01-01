# Product

Status: draft
Last updated: 2026-12-24

## Purpose

A Black Desert Online app that helps a player build and optimize skill combos
and the game interface layout, then save and share them.

## Repository

This repository is the frontend: one plain app in React, TypeScript and Vite
([decision 0023](decisions/0023-react-for-the-interface.md)). There is no
backend for now
([decision 0024](decisions/0024-this-repository-is-the-frontend.md)). The
app is called "BDO Combo" (owner, 2027-01-01). It may still be renamed or moved
to a domain of its own, and breaking shared links then is fine.

## Scope now

- Research, screen design and the interface, built from the approved
  screens ([app-screens.md](app-screens.md)). Application code is in `src/`.
- One class and spec: Succession Ninja.
- First question to answer: how well can an LLM (a) research BDO combos,
  (b) build a combo, (c) generate or edit a BDO UI file. Work so far covers (a)
  and (b). For (c), a first feasibility test is done; see
  [decision 0002](decisions/0002-ui-layout-editing.md).
- A first set of strings, openers and combos for Succession Ninja is built:
  `ninja-succession-strings.md`, under
  [decision 0003](decisions/0003-combo-build-rules.md).

## Decided by the user

- A "freestyle" rotation is treated as one more combo. It is longer and more
  complex, not a separate concept.
- Freestyle is built from **strings**: short fixed sequences of skills.
- Strings are a **fixed list per class**, taken from the community. Decided
  2026-12-15.
- Two strings are **compatible** when one can follow the other. For now
  compatibility checks cooldowns and buff timing. Resources are not
  checked (they are rarely a limit); protection gaps may be added later.
  Cooldowns are checked on the timeline of the whole combo, since a
  cooldown started several strings back can still be running. Decided
  2026-12-15.
- A combo carries **phases**: opener, burst, filler. More phases may be
  added later. Decided 2026-12-15.
- Which skills a freestyle or filler uses follows from what the combo was
  built for: the most damage, or ease on the fingers. Decided 2026-12-15.
- The user picks the string that starts the combo. The combo is then built
  forward from that string.
- Every skill is shown with its input (keys and mouse buttons).
- A skill's input is shown as it is pressed in that combo: after a skill
  it flows from, the flow input (Dark Frenzy after Red Rain: hold S + RMB,
  not S + C). Picking which input to show per skill may come later.
  Decided 2026-12-15.
- A layout can show the inputs on its picture. With no combo, each skill
  shows its usual input, as if no skill came before it. The user can choose
  another input for a skill, or write a note instead. Decided 2026-12-19.
- Every combo shows its DPS (total damage / total time), its total damage
  and the DPS of each skill inside it. Decided 2026-12-15. The DPS of a
  combo's first 10 s is not shown: the page already draws the damage over
  time. Decided 2026-12-22.
- A skill's timing is stored per variant (the skill with what comes before
  and after it); variants mostly change the time, sometimes the damage or
  buffs. A skill may be used during its cooldown at its reduced damage:
  [decision 0003](decisions/0003-combo-build-rules.md). Decided 2026-12-15.
- Community combos that already publish per-skill DPS are analysed first.
  Combos with no published DPS are analysed second and we compute the numbers.

- Baseline region and patch: NA/EU live. Research is dated with the day it
  was checked (first pass: 2026-12-14).
- PvE only. PvP combos are out of scope for now.
- Animation times may be measured from video frames when no source publishes
  them. Such values are marked `measured` and carry lower confidence.
- Strings and combos are built for optimized play. A skill's time is the
  best time reliably seen in footage, with no margin added
  ([decision 0062](decisions/0062-no-time-margin.md)).
- Frame counts from the community DPS sheet are not used to build strings or
  combos, because they cannot be verified. They stay in the research as a
  reference to compare against. Decided 2026-12-14.
- A combo must keep up the attack speed buff (Shadow Slash or any skill
  that applies it), the AP buff (Fatal Blow or any other) and the DP
  debuff on the target. Add-ons are assigned to fit a combo; combos are
  not built around add-ons. Decided 2026-12-15.
- The Succession Ninja research is a proof of concept. Most of what it finds
  is specific to Ninja (its skills, cancels, and for example its 15% attack
  speed buff) and does not carry over to other classes. Only the method and
  the data shapes are meant to generalise.
- English only and PC inputs only, for now: [decision 0004](decisions/0004-english-and-pc-inputs.md).
  Decided 2026-12-15.
- The app keeps any number of UI designs, each with a label, a class and a
  spec (Succession, Awakening, Ascension; Ascension handled as Awakening).
  Using one replaces the game layout the user picks (general by default,
  or Preset 1 to 3), after a backup: [decision 0005](decisions/0005-saved-ui-designs.md).
  The app writes it into the account's `gamevariable.xml` with the game
  closed: [decision 0002](decisions/0002-ui-layout-editing.md). The page does
  this itself when the user gives it access to the game's folder, or the user
  puts the changed file in place by hand:
  [decision 0033](decisions/0033-game-folder-from-the-browser.md).
  Decided 2026-12-15.
- Slot spacing (the gap between rows and columns of a layout) is picked by
  each user when viewing a layout, as a % of the icon size. It is not stored
  in the UI design. Decided 2026-12-15, the % on 2026-12-16.
- Every skill is assumed at its maximum rank, on a character of level 60
  or higher: [decision 0006](decisions/0006-max-level-skills.md).
  Decided 2026-12-15.
- When the app changes cooldown slots or quickslots, unused ones are
  hidden. A quickslot's keybind changes only when the user sets it in the
  app: [decision 0014](decisions/0014-user-can-change-quickslot-keybinds.md).
  Decided 2026-12-16.
- When the app writes a layout to the game, every cooldown slot and
  quickslot that holds a skill in the layout is shown (`IsShow="true"` on
  its layout entry), even if the game had it hidden before. Visibility is
  part of the game's layout, so a slot left hidden would not appear.
  Decided 2026-12-18. Since 2026-12-31 a slot can have a skill and no place
  on the layout: that one stays hidden
  ([decision 0095](decisions/0095-several-slots-and-any-slot.md), row 18).
- Combos and UI layouts (UI designs) are independent: either can exist
  without the other. A combo can have any number of layouts assigned, and
  a layout can be assigned to any number of combos:
  [decision 0009](decisions/0009-combos-and-layouts-many-to-many.md).
  Decided 2026-12-15.
- The app is local for now, ships with ready-made combos and layouts, and
  ties each one to one class:
  [decision 0010](decisions/0010-local-app-with-shipped-content.md). Its screens are
  in [app-screens.md](app-screens.md). Decided 2026-12-16. Saved items are in
  the browser, and copied to a folder when the user allows it; old formats
  stay readable for ever:
  [decision 0032](decisions/0032-saved-items-in-the-browser-and-a-folder.md).
  Decided 2026-12-19.
- A combo or a layout can be saved for any class, even one the app has no
  skill data for (timings, DPS, names, icons). What is missing is left out
  and the skill's ID is shown in place of its name or icon. Custom timings
  and an option to ignore timings come in a later iteration:
  [decision 0027](decisions/0027-combos-and-layouts-without-skill-data.md).
  Decided 2026-12-18.

## Open questions

- In measured boss fights players play freestyle in two styles: skills
  pressed the moment they are ready, or fixed blocks of four or five
  skills (`docs/research/ninja-succession/freestyle.md`). The generator
  makes whole combos for a goal
  ([decision 0064](decisions/0064-suggestions-and-the-combo-generator.md)) and
  loops ([decision 0074](decisions/0074-generated-loops.md)); a
  filler phase that goes on for as long as a boss lives is not designed yet.
