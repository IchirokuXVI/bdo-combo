# Plan 16: Read the game's files for the data a combo builder needs

Written: 2026-12-23. This plan is disposable. Durable results go to
`docs/research/` and `specs/`. Read `AGENTS.md` first, then
[product.md](../specs/product.md), [dps-method.md](../specs/dps-method.md),
[research-data-files.md](../specs/research-data-files.md),
[ninja-succession-timings.md](../specs/ninja-succession-timings.md),
decisions [0002](../specs/decisions/0002-ui-layout-editing.md),
[0003](../specs/decisions/0003-combo-build-rules.md),
[0039](../specs/decisions/0039-how-the-combo-builder-checks-a-combo.md) and
[0044](../specs/decisions/0044-tooltip-data-for-every-class.md), and
`docs/research/skill-animations.md` (pull request 70; merge it first).

**Nothing here may start before the owner answers the questions of "Before
starting". Row 1 is a risk to the owner's game account.**

## Goal

Answer with evidence: **can we read, from the game's own files, everything
the combo builder needs for every class, and is it right?**

Today only Succession Ninja has times, measured by hand from footage. The
other classes have what a tooltip says and no times, so the builder shows
them no DPS and checks nothing about which skill can follow which.

The work is done one class first (Ninja, the only one we can check against
our own measurements), then for all.

## What a complete combo builder needs

"State" is what is known on 2026-12-23 from the documents of BDO PAZ Browser
(below), not from opening the files. Every row is to be confirmed in part B.

| Need | Today | Where it is in the game's files | State |
|---|---|---|---|
| Skill numbers, names, ranks | BDO Codex, all classes | `skill.dbss`, `skilltype.dbss`, `skillsimply.dbss`, `languagedata_en.loc` | documented |
| Icons | BDO Codex, all classes | icon path in `skilltype.dbss` | documented |
| Cooldown | BDO Codex | `skill.dbss`, `cooldown_ms` | documented |
| Usable during its cooldown | text only | `skill.dbss`, `is_usable_while_in_cool_time` | documented; the reduced damage is not in it |
| Skills that share a cooldown | not known | `skill.dbss`, `reuse_group`, `related_cool_time_skill_keys` | documented |
| Cost in MP, WP, stamina | not used | `skill.dbss`, `resource_cost`, `stamina_cost` | documented |
| Damage percent and hit count | tooltip text | the same tooltip text, in `languagedata_en.loc` | no number field found; look for one |
| Keys to press | tooltip text | `skillcommand.dbss`, `commandtooltip.dbss`; key conditions in the action charts | first two documented |
| Buffs and debuffs: value, length, stacking | three for Ninja, values estimated | `buff.dbss`, through `buff_ids` of `skill.dbss` | documented; each effect type must be understood |
| Add-ons | not modelled | `skillawakeningability.dbss` | documented |
| The game's own combos | none | `skillcomboguide.bss`, `character/pcaiscript/*.cl` | documented |
| Pieces a skill is made of, and their order | not known | action charts, `.paac` | structure read; fields unnamed |
| **Start frame, end frame, speed of a piece** | footage, Ninja only | `.paac`, Element | **place unknown** in current files |
| Which speed applies: attack, cast, move, none | not known | `.paac`, `apply_speed_buff_type` | documented |
| Frame of each hit | not known | `.paac`, Frame Events of the attack types | structure read; which field is the frame is open |
| Hit-stops and short speed changes | not known | `.paac`, Frame Events (`SlowMotion` and others) | structure read; values unnamed |
| **When a skill can be cancelled, and into what** | footage, Ninja only | `.paac`, Branches, Element Records and the shared condition table | structure read; conditions are coded |
| Faster start after certain skills | footage, some of Ninja | `.paac`, Branches: another starting piece | as the row above |
| Protections, and during which frames | tooltip text, no frames | `.paac`, Frame Events | unknown |

Not in the client, so no file can give it. These stay as they are or need
tests in game:

| Need | Why |
|---|---|
| Real damage of a hit on a monster | worked out by the server; the app's unit is tooltip percent |
| What a buff is worth in damage | the owner measures it in game (`dps-method.md`, "Open questions") |
| Effect of frame rate and ping on a combo | depends on the player's computer and connection |
| Which combos are good | community, or our search once the data is right |

## What already exists

| Source | Use | Limit |
|---|---|---|
| [BDO PAZ Browser](https://github.com/iSayZes/BDO-PAZ-Browser) (MIT), documents read at commit `0878655`, client 3537 | opens the archives, reads the tables above, documents each format. Its CLI writes the records of a file as JSON | needs Python 3.14 (this computer has 3.13) or its unsigned `.exe`; it goes online on start unless turned off; its `actionchart_paac.md` lists the timing fields as an open question |
| [Frame Atlas](https://atlas.marni.ac/) | proves the action charts are enough. Gives, for each piece, start, end, speed, hits and windows: the answers to check ours against | client 3444, no licence or author stated. Compare with it; do not copy its data into the repository |
| Our footage of Ninja | independent check | one class, one attack speed at a time |
| [bdo-data-extractor](https://github.com/iDevelopThings/bdo-data-extractor) | second reader for the tables, if a value looks wrong | its licence allows non-commercial use only; no action charts |

## Before starting

The owner answers these. The answers to rows 1 to 4 go into a decision
record, `proposed` until the owner accepts it: decision 0002, point 3, says
the app never touches the install folder, and plan 02 forbade unpacking it.

| No. | Question | Proposed answer | Other options |
|---|---|---|---|
| 1 | May we read the game's archives at all? The NA/EU [Operational Policy](https://www.naeu.playblackdesert.com/en-us/Policy?policyNo=77), section 5, lists "extracting information that has not been disclosed by the Company" under permanent restriction. It does not say whether reading one's own files counts, and we found no case of either | the owner's choice; no proposal. Asking Pearl Abyss support first is possible | stop here and use "If the answer is no" |
| 2 | May what we read be published? The repository and the site are public | only numbers and names we worked out, in our own shape; never a file of the game or a copy of a table | keep it all on this computer |
| 3 | May the client program be taken apart to learn what a code means? | no. Compare values instead, and mark what stays unknown | yes: faster for conditions, and a larger risk under row 1 |
| 4 | Which program opens the archives | BDO PAZ Browser, one fixed version, kept outside the repository, updates off. The agent names the file, its source and size and waits for a yes before downloading | write our own reader in Python: the format is described, but needs a cipher and a decompressor |
| 5 | Which class first | Ninja, both specs | |

### If the answer to row 1 is no

Close this plan and write a new one for: asking the author of Frame Atlas
for permission (no contact is known), and measuring more skills from
footage with the tools of `scripts/research/`. Both leave most classes
without times for a long time.

## Hard limits

Stop and report if the task seems to need more.

- Read only. Never write, rename or delete anything in the install folder.
  Work on **copies** of the few archives that are needed.
- The game and its launcher are closed while files are copied. Ask the owner
  to close them; never do it yourself.
- Never read the game's memory, attach to its process, look at its network
  traffic or touch its anti-cheat.
- No leaked server files, private servers or old clients from elsewhere,
  also when a document we read was made with them. Say so when a fact of
  such a document is used.
- Extracted files stay in `.cache/game-files/<client version>/`, which git
  ignores. Before each commit, check that none is staged.
- No account, family or character name in any file of the repository.
- Our scripts use Python's standard library only and read the extracted
  files; the program of row 4 is not a dependency of the repository.

## Parts

One branch and one pull request for each part. Each ends with a report to
the owner. A part does not start before the one above it is accepted.

| Part | Branch | Answers |
|---|---|---|
| A | `research/game-files-access` | Can we open the archives and list the files? |
| B | `research/game-files-tables` | Do the skill tables agree with what we have? |
| C | `research/action-chart-timing` | Where are start, end and speed? |
| D | `research/action-chart-cancels` | When can a skill be cancelled, and into what? |
| E | `research/ninja-timing-check` | Do the results match the game? |
| F | `spec/skill-timing-data` | What does the app store, and what changes in the method? |
| G | `research/timing-all-classes` | Every class, and how to update after a patch |

### A. Access

1. Write the decision record from the answers above. Stop until it is
   accepted.
2. Get the program of row 4 after the owner's yes; check its published
   SHA-256.
3. With the game closed, find the client version and the archives that hold
   the files of the first table. Copy only those.
4. List the files found, with size and what each is for.

Done when: `skill.dbss` and the Ninja action charts can be read, and a
second run gives the same bytes.

### B. Skill tables

1. Read number, name, cooldown, costs, buffs, keys and add-ons of every
   Ninja skill.
2. Compare name, cooldown and keys with
   `docs/research/ninja-*/skill-tooltips.json` and `skills.json`. List every
   difference; for each, say which is right and why. A newer patch is a
   possible reason.
3. Search for a number field for damage percent and hits. If there is none,
   say so: the tooltip text stays the source.
4. Follow the buffs of Shadow Slash, Beheading the Dead and Fatal Blow to
   their value and length: +15% attack speed, DP -20 and AP +20, 10 s each
   (`dps-method.md`). They are the test that buffs are read right.

Done when: every row of the first table marked "documented" is confirmed,
or its problem is written down.

### C. Start, end and speed

The central unknown. The old layout (client 1784) kept start frame, end
frame and speed side by side in each Element. In current files those bytes
hold the same value everywhere, so the fields moved.

1. Join our Elements with Frame Atlas's pieces by action name. Its Ninja
   file has 728 pieces with start, end and speed.
2. Search each Element, its item lists first, for a place whose values equal
   the known ones. The Element Float Items, a pair of numbers with a type in
   front, are the lead named by `actionchart_paac.md`.
3. Accept a place only when it matches at least 99% of the pieces that have
   a value other than the default, on Ninja **and** on two classes not used
   to find it. List the misses: a skill changed since client 3444 is a fair
   reason, "unknown" is not.
4. Do the same for the frame of each hit, the hit-stops and the short speed
   changes.
5. Work out skill times with the formula of `skill-animations.md`.

If no place is found: write down what was tried, and stop. Do not guess a
field from a few examples.

Done when: start, end and speed of a piece are read from the file with no
help from Frame Atlas.

### D. Cancels and faster starts

1. Read the Branches and Element Records of each piece: from which frame,
   which skill or group, under which condition, to which starting piece.
2. Decode the conditions a combo needs first: a given skill was used, a key
   is held, a skill is learned, a buff is up, a skill is off cooldown, the
   animation ended. Mark all others `unknown`; never drop them silently.
3. Test on what our footage already shows: the pairs of `skills.json`, and
   Heart Aiming only after Shadow Slash, Beheading the Dead's first hit only
   as an opener, Fox Claw's slow start after Fatal Blow.
4. For each pair, note which hits come before the cancel. This answers the
   open question of `dps-method.md` about hits lost when a skill is cut
   short.

Done when: every pair in `skills.json` is found in the files or explained,
and the share of unknown conditions is given.

### E. Check against the game

Agreeing with Frame Atlas is not enough: both read the same files, so both
can be wrong in the same way.

1. Compare with every measured time of `ninja-succession-timings.md` and of
   the practice recordings, at the attack speed of each.
2. Explain Blade Spin, a quarter to a third faster in the recording than in
   Frame Atlas.
3. Ask the owner for one new recording, made for this: about ten skills
   with different traits (full gain, fixed piece, hit-stop, faster after
   another skill), each alone and in a pair, at 60 FPS with a known attack
   speed. Predict the times **before** measuring them, and commit the
   prediction first.
4. Find the owner's real total attack speed from a skill with no fixed
   piece.

| Result | Then |
|---|---|
| within 2 frames or 5% on at least 90% of the pairs | go on to F |
| a steady difference on all | look for a missing factor (attack speed, frame rate), correct it, and test it on other skills |
| larger differences with no pattern | stop; the data is a reference only |

These limits are a proposal. The owner may change them before E starts.

### F. Data shape and specs

Write as `proposed`; the owner accepts.

| Topic | What to decide |
|---|---|
| Data file | Today a skill has fixed frames per follower at one attack speed. File data gives pieces, windows and conditions, for any attack speed. New file beside `skills.json`, or a new version of it |
| Where times come from | Decision 0003 asks for times and pairs seen in footage. File data would replace that rule, so it needs a new record |
| Margin | 1.04 covers a player's delay on footage times. Is it still right on exact ones? |
| Attack speed | the player's own, in place of the fixed +35% |
| Damage of a cut skill | only the hits that land, in place of all |
| Checks | cancel rules for every class; conditions we could not read are shown as "not sure", not as a break |
| Skill codes | other classes use skill numbers (decision 0027); users' saved files must still open (`saved-data.md`) |

Then write the plan that builds it in `src/`. That is not part of this one.

### G. Every class

1. Run B to D for all classes. For each: skills with a time, without one,
   and the share of unknown conditions.
2. Check at least three classes against footage, one of them with casting
   speed.
3. Write how to update after a patch: which files changed, what to run, and
   which differences to read. Run it once on a real patch.

Done when: each class is marked complete, partial or missing, with reasons.

## Outputs

| File | Content |
|---|---|
| `specs/decisions/NNNN-reading-the-game-files.md` | part A: the owner's answers |
| `docs/research/game-files/access.md` | client version, files, how they are opened |
| `docs/research/game-files/tables.md` | skill tables: fields used, differences found |
| `docs/research/game-files/action-charts.md` | timing, hits, cancels: each field, how it was found, how many values match |
| `docs/research/game-files/check.md` | part E: predicted and measured times |
| `docs/research/game-files/updating.md` | part G: after a patch |
| `scripts/research/game_files_*.py` | our readers and comparisons |
| `specs/`, by part F | data shape and method, `proposed` |

Update `docs/research/README.md`, `docs/research/sources.md` and
`specs/README.md` in the same change.

## Risks

| Risk | What we do |
|---|---|
| The owner's account is restricted | row 1; closed game, copies, read only. This lowers the risk, it does not remove it |
| The place of start, end and speed is not found | part C stops there; tables from B are still useful |
| A patch changes the format | keep the client version with every result; the counts of part C show a break at once |
| Conditions stay partly unknown | shown as unknown; footage settles the ones that matter |
| Too large for one session | seven parts, each useful alone; B needs none of the hard ones |

## Out of scope

- Any change in `src/`.
- Models, textures, sounds, maps, items and gear.
- PvP damage and monster stats.
- A tool for users that reads their game files.

## Done when

- [ ] The owner's answers are in an accepted decision.
- [ ] Each row of "What a complete combo builder needs" is marked found,
      not found or not needed, with its source.
- [ ] Ninja's times are checked against a recording predicted beforehand.
- [ ] Every class has data, or a written reason why not.
- [ ] Part F's specs are proposed, and the plan for the app is written.
