# Research index

Findings, not decisions. Rules are in [`../../AGENTS.md`](../../AGENTS.md).
Every file states the date, region and patch it was checked against.

| File | Topic | Checked |
|---|---|---|
| [ui-file/format.md](ui-file/format.md) | BDO UI layout settings file: locations, structure, coordinate rule | 2026-12-14 |
| [ui-file/edit-experiments.md](ui-file/edit-experiments.md) | Terms check, backup, and each file-edit experiment with its result | 2026-12-14 |
| [ui-layout/layouts.json](ui-layout/layouts.json) | Data: every built-in UI layout (slots, skills, positions) and the links between layouts and combos. Shape: `specs/research-data-files.md` | 2026-12-16 |
| [ui-layout/ninja-c1.md](ui-layout/ninja-c1.md) | UI layout for the community combo C1 (one pass) with layout E's rules: blocks, the Evasive Malice trick | 2026-12-15 |
| [ui-layout/ninja-freestyle.md](ui-layout/ninja-freestyle.md) | UI layout for Succession Ninja freestyle, with no combo: one row per string, grouped by role (buffs and debuffs, main damage, fillers and reposition), with the evidence for each string and the slot numbers | 2026-12-18 |
| [ui-layout/reference-layouts.md](ui-layout/reference-layouts.md) | The user's own Drakania and Ranger UIs as examples: groups, loop order, shared keys, input memos, spacing | 2026-12-15 |
| [classes.md](classes.md) | Every class of the game, from the official site, for the app's Class field | 2026-12-18 |
| [skill-classes.md](skill-classes.md) | Which classes each skill number belongs to and whether it is Succession or Awakening, from the BDO Codex class lists: how it was read, counts, gaps | 2026-12-20 |
| [skill-classes.json](skill-classes.json) | Data: every skill number that is not of every class, with its classes and spec. Shape: `specs/research-data-files.md` | 2026-12-20 |
| [skill-versions.json](skill-versions.json) | Data: which numbers are one skill, from the game's skill table, put over what the names say. Shape: `specs/research-data-files.md` | 2026-12-29 |
| [class-data-review.md](class-data-review.md) | What the app lacks for each class and spec next to Succession Ninja, what BDO Codex gives for it, and the order the classes are built in | 2026-12-22 |
| `<class-spec>/skill-tooltips.json` | Data: what the tooltip of each skill of one class and spec says (name, icon, cooldown, input, damage lines, effects, protections), from the BDO Codex skill pages. One file for each class and spec read so far; the list is in class-data-review.md. Shape: `specs/research-data-files.md` | 2026-12-21 |
| [game-files/access.md](game-files/access.md) | How the game's installed files are opened, which hold skill data, and what is read right so far | 2026-12-23 |
| [game-files/client-3569.md](game-files/client-3569.md) | What the patch of 2026-12-31 changed in the game's files: counts, and the skills of Agent, Archer, Corsair, Striker and Tamer | 2027-01-01 |
| [game-files/timing.md](game-files/timing.md) | Where start, end and speed are stored, and the rule that turns them into a time | 2026-12-23 |
| [game-files/cancels.md](game-files/cancels.md) | How the files say which skill can cut which, with a table for Succession Ninja | 2026-12-23 |
| [game-files/effects.md](game-files/effects.md) | Where damage, effects, buffs, costs, cooldowns and keys are stored, checked on all 98 Ninja skills | 2026-12-23 |
| [game-files/skilltype.md](game-files/skilltype.md) | Which weapon, main or awakening, each skill can be used with and which one it leaves | 2026-12-30 |
| [game-files/fixed-damage.md](game-files/fixed-damage.md) | Skills that counted 0, too little or too much damage: the causes, what each fix changed in the best combos, what is still open and what to record | 2026-12-26 |
| [game-files/succession-numbers.md](game-files/succession-numbers.md) | Skills the app lists in Succession by a number with no data, or not at all: every pair, whether it is the same skill, the effect on the generator, and the damage of Flow: Bombardment | 2026-12-29 |
| [game-files/succession-numbers-review.md](game-files/succession-numbers-review.md) | Review of what decision 0089 left open: second attacks that are not counted, older tooltip files, old rows a Prime replaces, and the one test left for the game. The first is built | 2026-12-29 |
| [game-files/to-test.md](game-files/to-test.md) | Skills whose damage only a scarecrow test can settle, those left as they are with a known error, and the "Auto-activated" skills | 2026-12-26 |
| [game-files/check-ninja.md](game-files/check-ninja.md) | Times from the files against footage of Succession Ninja: the owner's recordings pass the limit (48 of 53), two videos do not | 2026-12-23 |
| [game-files/kunoichi.md](game-files/kunoichi.md) | Kunoichi, both specs, from the game's files: skills, times, hits, coverage, the comparison with our other research and with footage, what to record. Data: `kunoichi.json`, `ninja.json` beside it | 2026-12-23 |
| [game-files/classes.md](game-files/classes.md) | The other classes from the game's files, all times `estimated`: coverage, how to read a data file, which action file is whose. One page and one data file per spec beside it, such as `agent-awakening.md` | 2026-12-23 |
| [damage/damage-formula.md](damage/damage-formula.md) | The PvE damage formula with its evidence, what each buff is worth by AP and zone, how buffs combine, a typical player, tests to record. Data: `measurements.json` beside it | 2026-12-23 |
| [damage/class-buffs.md](damage/class-buffs.md) | Black Spirit's Rage and the class buff of every class and spec: values, which skill it is, whether they add up. Data: `buffs.json`; the Edania zones are in `zones.json` | 2026-12-23 |
| [damage/own-buffs.md](damage/own-buffs.md) | What skills gain from the buffs they give themselves: the best combo of every class and spec before and after, and the skills whose data does not say | 2027-01-01 |
| [damage/parameters.md](damage/parameters.md) | What the Parameters view counts: zones with their type of monster, consumables, crystals, Vell's Hearts, lightstone sets, add-ons with the tier of each skill, levels. Data: `parameters.json` beside it | 2026-12-24 |
| [damage/zone-monsters.md](damage/zone-monsters.md) | Which monsters each of the 112 hunting zones has, and which are bosses, from the game's files; why their HP is not there, where it can come from, the official changes of HP, the HP of Event Horizon, Magaia Temple and Aresion Temple from footage, and the damage blessing of three spots | 2026-12-27 |
| [damage/reading-footage.md](damage/reading-footage.md) | Guide, step by step: how to read monster HP and a player's DPS from a video that shows Marni's Combat Analyzer, with the scripts and the mistakes to avoid | 2026-12-27 |
| [damage/dps-from-footage.md](damage/dps-from-footage.md) | DPS of each class, spec, AP and spot read from footage, to compare with the app. Readings: `damage/meter-readings/` | 2026-12-27 |
| [videos.md](videos.md) | Every video used or waiting to be read, with its creator and channel, for a page of thanks | 2026-12-25 |
| [damage/class-passives.md](damage/class-passives.md) | The passives of every class and spec that change a skill's percent (critical hits, special attack damage, attack and casting speed): how much, and which skills set them off. Data: `class-passives.json` beside it | 2026-12-24 |
| [damage/use-on-cooldown.md](damage/use-on-cooldown.md) | How much of its damage a skill keeps when it is used on cooldown, for each skill with a figure, and which have none | 2026-12-27 |
| [class-mechanics.md](class-mechanics.md) | What each class builds up (states, forms, marks, cooldown rules), one row for each of the 58 specs, how hard it looks to build, the gaps found in our data, and the questions only the game can answer | 2026-12-26 |
| [class-mechanics-review.md](class-mechanics-review.md) | The differences of those pages whose reason is not known | 2026-12-26 |
| [class-data-figures.md](class-data-figures.md) | Figures of our data to put right: skills whose damage differs from the tooltip or the sheet, skills without a time, combos that cannot be played | 2026-12-27 |
| [class-mechanics-app.md](class-mechanics-app.md) | For each spec that is not ready to build: which of its mechanics the generator and the builder can count today, what is missing, and what was found about each missing thing | 2026-12-27 |
| [class-mechanics-times.md](class-mechanics-times.md) | Steps of the sheets' combos whose time is more than 10% apart from ours | 2026-12-26 |
| `<class-spec>/mechanics.md` | One page for each spec: its mechanics with their sources, combos of players in skill numbers, and why they differ from ours. Listed in `class-mechanics.md` | 2026-12-26 |
| [community-dps-sheets.md](community-dps-sheets.md) | The players' DPS sheets of 46 specs behind the DPS Summary: links, what each holds (combos, frames, cancels), how to read the combos in their formulas, and our times and damage against theirs. Reference only | 2026-12-25 |
| [skill-animations.md](skill-animations.md) | How skill animations are timed, for every class: length, cancel windows, attack speed, faster starts in strings, frame rate, and where to find each skill's times and where they come from | 2026-12-23 |
| [screen-resolutions.md](screen-resolutions.md) | Share of Steam PCs per screen resolution, to choose which game screenshots to take | 2026-12-16 |
| [storybook/agent-workflow.md](storybook/agent-workflow.md) | How agents are told to work with Storybook: steps, rules, order for building a page | 2026-12-17 |
| [testing/agent-written-tests.md](testing/agent-written-tests.md) | Which tests are worth having when agents write them: studies and established guidance. Not game data | 2026-12-17 |
| [sources.md](sources.md) | Source list with reliability tier and date checked | 2026-12-25 |
| [ninja-succession/skills.md](ninja-succession/skills.md) | Skill data: inputs, damage, cooldown, animation time; second sheet compared | 2026-12-18 |
| [ninja-succession/quickslot-skills.md](ninja-succession/quickslot-skills.md) | Which Succession skills can go in a quickslot, from the BDO Codex tooltips; the number the game's files know each skill by, and where the sources disagree | 2026-12-15 |
| [ui-layout/guardian-rows.md](ui-layout/guardian-rows.md) | UI layout for Succession Guardian, for the loop L1 and Delynth's combo C1, with fillers, movement skills and the class buff | 2026-12-31 |
| [guardian-succession/combos.json](guardian-succession/combos.json) | Data: two combos of Succession Guardian in skill numbers, a loop of the generator and Delynth's combo. Shape: `specs/research-data-files.md` | 2026-12-31 |
| [ui-layout/drakania-succession-rows.md](ui-layout/drakania-succession-rows.md) | UI layout for Succession Drakania, for the loop L1 and Menzies' combo C1, with fillers, movement skills and the class buff | 2026-12-31 |
| [drakania-succession/combos.json](drakania-succession/combos.json) | Data: two combos of Succession Drakania in skill numbers, a loop and Menzies' combo. Shape: `specs/research-data-files.md` | 2026-12-31 |
| [ui-layout/agent-awakening-rows.md](ui-layout/agent-awakening-rows.md) | UI layout for Awakening Agent, for the main loop L1 and CIVIL's loop L2, with extras, movement skills and the class buff | 2027-01-02 |
| [agent-awakening/combos.json](agent-awakening/combos.json) | Data: two loops of Awakening Agent in skill numbers, ours and CIVIL's. Shape: `specs/research-data-files.md` | 2027-01-02 |
| [ninja-succession/combos.json](ninja-succession/combos.json) | Data: Succession Ninja strings, openers, combos, loops and community combos in skill numbers (orders only, no results), read by the app. Shape: `specs/research-data-files.md` | 2026-12-18 |
| [ninja-succession/footage-combos.json](ninja-succession/footage-combos.json) | Data: the same combos in skill codes, with the codes and the times of one video, read by the scripts and the tests. Shape: `specs/research-data-files.md` | 2026-12-18 |
| [ninja-succession/skill-texts.json](ninja-succession/skill-texts.json) | Data: of some Succession Ninja skills, our input and the number of the input guide text. Shape: `specs/research-data-files.md` | 2026-12-18 |
| [ninja-succession/skills.json](ninja-succession/skills.json) | Data: Succession Ninja skill data (hits, crit bonus, cooldowns, inputs, frames, link pairs, effects and their bonus), read by the scripts and the app. Shape: `specs/research-data-files.md` | 2026-12-18 |
| [ninja-succession/combos.md](ninja-succession/combos.md) | Combos with total DPS and per-skill breakdown | 2026-12-25 |
| [ninja-succession/frame-measurements.md](ninja-succession/frame-measurements.md) | Skill timings measured frame by frame from two combo videos, compared with the DPS sheet | 2026-12-14 |
| [ninja-succession/footage-leistar-magaia-2026-08-28.md](ninja-succession/footage-leistar-magaia-2026-08-28.md) | Leistar's Magaia Temple combo (S25): order, start frames from the cooldown slots, his cooldown slot grid and quick slot bar | 2026-12-18 |
| [ninja-succession/practice-c1-2026-12-15.md](ninja-succession/practice-c1-2026-12-15.md) | The owner's practice recording (S20): Decapitation and Moon Dive times, hits lost to early cancels, how the combat analyzer computes DPS and per-hit damage | 2026-12-15 |
| [ninja-succession/practice-beheading-2026-12-15.md](ninja-succession/practice-beheading-2026-12-15.md) | The owner's Beheading recording (S21): Beheading the Dead before Ghost Greeting and Shuriken Malice, hits kept when cut short | 2026-12-15 |
| [ninja-succession/practice-ghost-greeting-2026-12-16.md](ninja-succession/practice-ghost-greeting-2026-12-16.md) | The owner's recording with an input log (S22): whole-skill times before Ghost Greeting at attack speed 4 | 2026-12-16 |
| [ninja-succession/practice-attack-speed-2026-12-16.md](ninja-succession/practice-attack-speed-2026-12-16.md) | Decapitation and Moon Dive at four attack speeds (S22, S23), and a fit of frames against attack speed | 2026-12-16 |
| [ninja-succession/practice-ninja-step-2026-12-16.md](ninja-succession/practice-ninja-step-2026-12-16.md) | The owner's recording with Ninja Step as follow-up (S24): skill times without and with attack speed buffs, how much each skill speeds up | 2026-12-16 |
| [ninja-succession/practice-dark-frenzy-2026-12-18.md](ninja-succession/practice-dark-frenzy-2026-12-18.md) | The owner's Dark Frenzy recording (S26): which skills cancel it and at which frame, with and without the Shadow Slash buff | 2026-12-18 |
| [ninja-succession/practice-game-files-2026-12-23.md](ninja-succession/practice-game-files-2026-12-23.md) | The owner's recording to test the game's files (S36, S37): seven pairs at three attack speeds, among them Blade Spin into four skills, and Blade Spin hitting nothing | 2026-12-23 |
| [kunoichi-succession/practice-game-files-2026-12-23.md](kunoichi-succession/practice-game-files-2026-12-23.md) | The owner's Kunoichi recordings to test the game's files (S38 to S40), at four attack speeds: Shadow Explosion, Wheel of Wrath, Ankle Cutter, Crescent Slash, Tendon Cutter, Shadow Clone | 2026-12-23 |
| [ninja-succession/freestyle.md](ninja-succession/freestyle.md) | Freestyle footage: two boss fights by different players (skill counts, pairs, cancels, cooldown use, downtime) and timed string demonstrations | 2026-12-15 |
| [ninja-succession/cancels.md](ninja-succession/cancels.md) | Cancels, fast casts and flows as stated by players, with measured frames where known | 2026-12-14 |
| [ninja-succession/strings.md](ninja-succession/strings.md) | Skill strings and which ones are compatible | 2026-12-14 |
| [ninja-succession/skill-list.md](ninja-succession/skill-list.md) | Every Ninja skill usable in Succession against the combos: damaging skills not used and why; movement skills with tooltips and cancels | 2026-12-15 |
| [ninja-succession/patches.md](ninja-succession/patches.md) | Official patches since 2025-06 that change Ninja damage, cooldowns or timings, and which data each makes stale | 2026-12-18 |
| [ninja-succession/footage-candidates.md](ninja-succession/footage-candidates.md) | Videos that could be timed for the filler skills, before and after the 2026-10-08 rework | 2026-12-15 |
